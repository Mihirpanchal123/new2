// The physics of the creature merge reel (stories/smerge1.mjs): a Suika-style merge game in a glass egg.
// Pure JS (no DOM), so the same code runs in Node (to search for a seed that puts the dragon at ~52 s)
// and in the reel page. Everything is deterministic for a given seed + params.
//
// Creatures fall from a swaying portal into the egg. Two of the same tier that touch merge into the next tier.
// Tier 8 (the dragon) is made from two tier 7s: when the SECOND tier 7 is born, the "summon" starts: spawning stops
// and the two tier 7s are pulled together (the reel plays that part in slow motion). After the dragon is born it
// floats up to the upper middle of the egg and the others hop and cheer below it.
//
// Units: the reel's logical frame (540 x 960 px), seconds of SIMULATION time (the reel maps video time to sim time).

export const RADII = [12.5, 17, 22.5, 30, 40, 54, 71, 125];      // tier 1..8 collision radii
export const EGG = { cx: 270, cy: 455, A: 200, B: 280, narrow: 0.12, open: 30 * Math.PI / 180 };
export const PORTAL = { x: 270, y: 88, sway: 65, period: 3 };   // the dropper: x = x + sway * sin(2π t / period)

// a point on the egg's inner surface; t = 0 is the top, increasing clockwise
export function eggPt(t, E = EGG) { return [E.cx + E.A * Math.sin(t) * (1 - E.narrow * Math.cos(t)), E.cy - E.B * Math.cos(t)]; }
export const portalX = t => PORTAL.x + PORTAL.sway * Math.sin(2 * Math.PI * t / PORTAL.period);

// Engine-exact trig (v3, opts.exact): Chrome and Node round Math.sin / cos / atan2 differently in the last bit, and the
// game is chaotic, so the page played a different game than the seed search. These use only + - * / sqrt and floor,
// which IEEE 754 makes identical everywhere. (Accurate to ~1e-15; only sameness matters.)
export function dsin(x) {
  x -= 6.283185307179586 * Math.floor(x / 6.283185307179586 + 0.5);
  if (x > 1.5707963267948966) x = 3.141592653589793 - x; else if (x < -1.5707963267948966) x = -3.141592653589793 - x;
  const q = x * x;
  return x * (1 + q * (-1 / 6 + q * (1 / 120 + q * (-1 / 5040 + q * (1 / 362880 + q * (-1 / 39916800 + q * (1 / 6227020800 + q * (-1 / 1307674368000))))))));
}
export const dcos = x => dsin(x + 1.5707963267948966);
function datan(z) {
  let sg = 1, inv = false; if (z < 0) { z = -z; sg = -1; } if (z > 1) { z = 1 / z; inv = true; }
  z = z / (1 + Math.sqrt(1 + z * z)); z = z / (1 + Math.sqrt(1 + z * z));
  const q = z * z; let r = 4 * z * (1 - q * (1 / 3 - q * (1 / 5 - q * (1 / 7 - q * (1 / 9 - q * (1 / 11 - q * (1 / 13 - q / 15)))))));
  if (inv) r = 1.5707963267948966 - r; return sg * r;
}
export function datan2(y, x) { if (x > 0) return datan(y / x); if (x < 0) return y >= 0 ? datan(y / x) + Math.PI : datan(y / x) - Math.PI; return y > 0 ? Math.PI / 2 : y < 0 ? -Math.PI / 2 : 0; }

function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// the walls: the egg's inner surface minus the opening at the top, plus two invisible walls going up from the opening
function walls(exact = false) {
  const pt = exact ? (t => [EGG.cx + EGG.A * dsin(t) * (1 - EGG.narrow * dcos(t)), EGG.cy - EGG.B * dcos(t)]) : (t => eggPt(t));
  const segs = [], N = 120, o = EGG.open;
  let prev = null;
  for (let i = 0; i <= N; i++) {
    const t = o + (2 * Math.PI - 2 * o) * i / N, p = pt(t);
    if (prev) segs.push([prev[0], prev[1], p[0], p[1]]);
    prev = p;
  }
  const [lx, ly] = pt(-o), [rx, ry] = pt(o);
  segs.push([lx, ly, lx, -400], [rx, ry, rx, -400]);
  return segs.map(([x1, y1, x2, y2]) => {
    const dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy, L = Math.sqrt(L2);
    // the inward normal: perpendicular, pointing to the egg's centre (the vertical walls: horizontally to the centre)
    let nx = -dy / L, ny = dx / L;
    if (dx === 0) { nx = Math.sign(EGG.cx - x1); ny = 0; }
    else if (nx * (EGG.cx - (x1 + x2) / 2) + ny * (EGG.cy - (y1 + y2) / 2) < 0) { nx = -nx; ny = -ny; }
    return { x1, y1, dx, dy, L2, nx, ny };
  });
}
export const OPEN_Y = eggPt(EGG.open)[1];

/**
 * Run the whole game.
 * opts: seed, every (s between drops), jitter, p2/p3 (chance a drop is tier 2/3), tEnd (sim seconds), rec (snapshots per s)
 * v3 options (all off by default, so older reels replay exactly):
 *   eT / ewT: restitution per tier (light creatures bounce more; a pair uses the lighter one's mostly)
 *   rest: extra damping for slow bodies (calmer settling)
 *   first: { at, vy } a "hero" egg shot out of the portal first, the normal drops start at startAt
 *   orbit: { cx, cy, r0, r1, rw, rise, charge, wind, spin, k, hover, push } the summon: the two tier 7s leave the pile
 *          (no collisions), rise to a ring round (cx, cy), orbit faster and closer for `charge` s, wind back out for
 *          `wind` s and slam together; the dragon then hovers at y = hover and never collides
 *   pulse: { at, v } `at` s after the dragon is born a golden pulse throws everyone up (then they hop and cheer)
 *   near: true -> 'near' events when two of a kind almost touch
 * returns { snaps: [{t, b: Float32Array [id,x,y,r,tier,born,merged,hitT,hitV]*n}], events, firstAt[tier], summonAt, dragonAt, overflow }
 */
export function simulate(o = {}) {
  const P = { seed: 1, every: 0.27, jitter: 0.08, p2: 0.12, p3: 0.0, tEnd: 60, rec: 120, charge: 0.6, g: 760, e: 0.62, ew: 0.7, mu: 0.06, eT: null, ewT: null, rest: 0, first: null, startAt: 0.15, orbit: null, pulse: null, near: false, ...o };
  const O = P.orbit, CH = O ? O.charge + O.wind : P.charge, TAU = 2 * Math.PI;
  const openY = P.exact ? EGG.cy - EGG.B * dcos(EGG.open) : OPEN_Y;
  const HYP = P.exact ? (x, y) => Math.sqrt(x * x + y * y) : Math.hypot, SIN = P.exact ? dsin : Math.sin, COS = P.exact ? dcos : Math.cos, ATAN2 = P.exact ? datan2 : Math.atan2;
  const dropX = t => PORTAL.x + PORTAL.sway * SIN(2 * Math.PI * t / PORTAL.period);
  const R = rng(P.seed), W = walls(!!P.exact), SUB = 4, dt = 1 / 60 / SUB;
  const bodies = [], events = [], snaps = [], firstAt = Array(9).fill(null);
  let escaped = 0, nextId = 1, t = 0, nextDrop = P.first ? P.startAt : 0.15, heroDone = !P.first, pair = null, pulsed = false, summonAt = null, dragonAt = null, dragon = null, overflow = 0, overT = 0, lastMerge = -9;
  const add = (x, y, tier, born, vx = 0, vy = 0, r0 = null) => {
    const b = { id: nextId++, x, y, vx, vy, tier, r: r0 ?? RADII[tier - 1], rT: RADII[tier - 1], r0: r0 ?? RADII[tier - 1], born, grow: tier === 8 ? 0.3 : 0.12, dead: false, chain: 0, merged: 0, hitT: -9, hitV: 0, e: P.eT ? P.eT[tier - 1] : P.e, ew: P.ewT ? P.ewT[tier - 1] : P.ew };
    b.m = b.rT * b.rT; bodies.push(b);
    if (firstAt[tier] == null) { firstAt[tier] = born; events.push({ t: born, type: 'first', tier, x, y }); }
    return b;
  };
  const hit = (q, v) => { if (v < 140) return; if (t - q.hitT > 0.15) { q.hitT = t; q.hitV = v; } else if (v > q.hitV) q.hitV = v; };
  const recEvery = 1 / P.rec; let nextRec = 0;
  const steps = Math.round(P.tEnd * 60 * SUB);
  for (let s = 0; s <= steps; s++) {
    t = s * dt;
    // ---- drops (v3: the hero egg first)
    if (!heroDone && t >= P.first.at) {
      heroDone = true; const x = dropX(t); add(x, PORTAL.y + 8, 1, t, 0, P.first.vy);
      events.push({ t, type: 'drop', tier: 1, x, hero: true });
    }
    if (summonAt == null && t >= nextDrop) {
      const u = R(), tier = u < P.p3 ? 3 : u < P.p3 + P.p2 ? 2 : 1, x = dropX(t);
      add(x, PORTAL.y + 8, tier, t, (R() - 0.5) * 40, 90);
      events.push({ t, type: 'drop', tier, x });
      nextDrop = t + P.every + (R() - 0.5) * 2 * P.jitter;
    }
    // ---- forces + integrate
    const after = dragonAt == null ? -1 : t - dragonAt;
    let sevens = null;
    if (summonAt != null && dragonAt == null) { sevens = bodies.filter(b => !b.dead && b.tier === 7); }
    for (const b of bodies) {
      if (b.r < b.rT) b.r = Math.min(b.rT, b.r0 + (b.rT - b.r0) * ((t - b.born) / b.grow));
      let ax = 0, ay = P.g;
      if (after >= 0) {
        if (b === dragon) { // float up to the egg's centre and hover
          const k = O ? 1 : Math.min(1, after / 0.8); ay = P.g * (1 - k);
          ax += k * (40 * (EGG.cx - b.x) - 7 * b.vx); ay += k * (40 * ((O ? O.hover : EGG.cy - 70) - b.y) - 7 * b.vy);
        } else if (dragon && (!P.pulse || after >= P.pulse.at + 0.35)) { // the others celebrate below it: little hops, each on its own beat
          if (b.nextHop == null) b.nextHop = t + 0.5 + (b.id % 7) * 0.09;
          if (t >= b.nextHop && Math.abs(b.vy) < 70) { b.vy = -(240 + (b.id % 5) * 35); b.vx += ((b.id % 3) - 1) * 35; b.nextHop = t + 0.5 + (b.id % 4) * 0.12; events.push({ t, type: 'hop', id: b.id, tier: b.tier }); }
        }
      } else if (O && b.summon) {      // v3 summon: rise to a ring, orbit faster and closer, wind back, slam
        const u = t - summonAt, other = pair[0] === b ? pair[1] : pair[0];
        if (u < CH) {
          const uc = Math.max(0, Math.min(1, (u - O.rise) / (O.charge - O.rise))), sm = uc * uc * (3 - 2 * uc);
          let rho = O.r0 + (O.r1 - O.r0) * sm, th = b.th0 + O.spin * TAU * (0.3 * uc + 0.7 * uc * uc);
          if (u >= O.charge) { const w = Math.min(1, (u - O.charge) / O.wind); rho = O.r1 + (O.rw - O.r1) * (1 - (1 - w) * (1 - w)); th = b.th0 + O.spin * TAU * (1 + 1.7 * (u - O.charge) / (O.charge - O.rise)); }
          const ru = Math.min(1, u / O.rise), k = O.k * ru * ru * (3 - 2 * ru), c = 2 * Math.sqrt(k);
          ax = k * (O.cx + rho * COS(th) - b.x) - c * b.vx; ay = k * (O.cy + rho * SIN(th) - b.y) - c * b.vy;
        } else { const dx = other.x - b.x, dy = other.y - b.y, d = HYP(dx, dy) || 1; ax = 9000 * dx / d - 2 * b.vx; ay = 9000 * dy / d - 2 * b.vy; }
      } else if (!O && sevens && sevens.length >= 2 && b.tier === 7) { // the summon: the two tier 7s are pulled together
        const other = sevens.find(x => x !== b), dx = other.x - b.x, dy = other.y - b.y, d = HYP(dx, dy) || 1;
        ax = 5200 * dx / d - 3 * b.vx; ay = 5200 * dy / d - 3 * b.vy;
      }
      b.vx += ax * dt; b.vy += ay * dt;
      b.vx *= 1 - 0.08 * dt; b.vy *= 1 - 0.08 * dt;
      if (P.rest && b.vx * b.vx + b.vy * b.vy < 3600) { b.vx *= 1 - P.rest * dt; b.vy *= 1 - P.rest * dt; }
      const sp = HYP(b.vx, b.vy); if (sp > 1500) { b.vx *= 1500 / sp; b.vy *= 1500 / sp; }
      b.x += b.vx * dt; b.y += b.vy * dt;
    }
    if (P.pulse && dragon && !pulsed && after >= P.pulse.at) {
      pulsed = true; events.push({ t, type: 'pulse', x: dragon.x, y: dragon.y });
      for (const q of bodies) if (!q.dead && q !== dragon) { const dx = q.x - dragon.x, dy = q.y - dragon.y, d = HYP(dx, dy) || 1, f = P.pulse.v * (0.6 + 0.4 * Math.max(0, 1 - d / 500)); q.vx += 0.45 * f * dx / d; q.vy = Math.min(q.vy, -f); }
    }
    // ---- collisions (sweep on x), 2 iterations
    const live = bodies.filter(b => !b.dead).sort((a, c) => (a.x - a.r) - (c.x - c.r));
    const merges = [];
    for (let it = 0; it < 2; it++) {
      for (let i = 0; i < live.length; i++) {
        const a = live[i]; const ax2 = a.x + a.r;
        for (let j = i + 1; j < live.length; j++) {
          const b = live[j]; if (b.x - b.r > ax2 + 120) break;   // radii grow within a step, keep a margin
          const dx = b.x - a.x, dy = b.y - a.y, Rr = a.r + b.r, d2 = dx * dx + dy * dy;
          if (P.near && it === 0 && a.tier === b.tier && a.tier >= 3 && a.tier < 7 && d2 < (Rr + 10) * (Rr + 10) && d2 >= (Rr + 0.6) * (Rr + 0.6) && t - (a.nearT ?? -9) > 1.5 && t - (b.nearT ?? -9) > 1.5) { a.nearT = b.nearT = t; events.push({ t, type: 'near', tier: a.tier, aid: a.id, bid: b.id, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }); }
          if (d2 >= (Rr + 0.6) * (Rr + 0.6)) continue;
          if (dragon && (a === dragon || b === dragon) && (O || t - dragonAt > 0.5)) continue;   // after the roar the dragon hovers, the others pass behind it
          if ((a.summon || b.summon) && !(a.summon && b.summon && t >= summonAt + CH)) continue;   // v3: the summoned pair flies free
          const d = Math.sqrt(d2) || 1e-6, nx = dx / d, ny = dy / d;
          if (it === 0 && a.tier === b.tier && a.tier < 8 && (a.tier < 7 || (summonAt != null && t >= summonAt + CH)) && !a.dead && !b.dead && t - a.born > 0.03 && t - b.born > 0.03 && !a.merging && !b.merging) { a.merging = b.merging = true; merges.push([a, b]); continue; }
          if (d2 >= Rr * Rr) continue;
          const ia = 1 / a.m, ib = 1 / b.m, pen = Rr - d, corr = pen / (ia + ib) * 0.85;
          a.x -= nx * corr * ia; a.y -= ny * corr * ia; b.x += nx * corr * ib; b.y += ny * corr * ib;
          const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (rv < 0) {
            const jn = -(1 + (P.eT ? (a.e * ia + b.e * ib) / (ia + ib) : P.e)) * rv / (ia + ib);
            a.vx -= jn * nx * ia; a.vy -= jn * ny * ia; b.vx += jn * nx * ib; b.vy += jn * ny * ib;
            const tx = -ny, ty = nx, vt = (b.vx - a.vx) * tx + (b.vy - a.vy) * ty, jt = -vt / (ia + ib) * P.mu;
            a.vx -= jt * tx * ia; a.vy -= jt * ty * ia; b.vx += jt * tx * ib; b.vy += jt * ty * ib;
            if (it === 0) { hit(a, -rv); hit(b, -rv); }
            if (it === 0 && -rv > 260) events.push({ t, type: 'bump', x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, v: -rv, tier: Math.max(a.tier, b.tier), aid: a.id, bid: b.id });
          }
        }
      }
      // walls
      for (const b of live) {
        if (b.summon) continue;
        for (const w of W) {
          let k = ((b.x - w.x1) * w.dx + (b.y - w.y1) * w.dy) / w.L2; k = k < 0 ? 0 : k > 1 ? 1 : k;
          const px = w.x1 + w.dx * k, py = w.y1 + w.dy * k, dx = b.x - px, dy = b.y - py, d2 = dx * dx + dy * dy;
          const side = dx * w.nx + dy * w.ny;   // > 0: the centre is on the inside
          const tunnel = side <= 0 && k > 0 && k < 1 && side > -b.r;   // the centre slipped just past the wall
          if (!tunnel && d2 >= b.r * b.r) continue;
          let nx, ny, pen;
          if (tunnel) { nx = w.nx; ny = w.ny; pen = b.r - side; }
          else { const d = Math.sqrt(d2) || 1e-6; nx = dx / d; ny = dy / d; pen = b.r - d; if (side < 0 && k > 0 && k < 1) continue; }
          b.x += nx * pen; b.y += ny * pen;
          const vn = b.vx * nx + b.vy * ny;
          if (vn < 0) {
            b.vx -= (1 + b.ew) * vn * nx; b.vy -= (1 + b.ew) * vn * ny;
            const tx = -ny, ty = nx, vt = b.vx * tx + b.vy * ty; b.vx -= vt * tx * P.mu * 0.5; b.vy -= vt * ty * P.mu * 0.5;
            if (it === 0) hit(b, -vn);
            if (it === 0 && -vn > 320) events.push({ t, type: 'bump', x: b.x, y: b.y, v: -vn, tier: b.tier, wall: true, id: b.id, nx, ny });
          }
        }
      }
    }
    // ---- merges
    for (const [a, b] of merges) {
      a.dead = b.dead = true;
      const tier = a.tier + 1, x = (a.x + b.x) / 2, y = (a.y + b.y) / 2;
      const recent = Math.max(t - a.born < 0.7 ? a.chain : -1, t - b.born < 0.7 ? b.chain : -1);
      const nb = add(x, y, tier, t, (a.vx + b.vx) / 2, (a.vy + b.vy) / 2 - (tier === 8 ? 0 : 110), Math.max(a.r, b.r));
      nb.merged = 1; nb.chain = recent >= 0 && (a.born > 0.2 && b.born > 0.2) ? recent + 1 : 0;
      events.push({ t, type: 'merge', tier, x, y, chain: nb.chain, id: nb.id, ax: a.x, ay: a.y, bx: b.x, by: b.y, aid: a.id, bid: b.id });
      lastMerge = t;
      if (tier === 7 && summonAt == null && bodies.filter(q => !q.dead && q.tier === 7).length >= 2) {
        summonAt = t; events.push({ t, type: 'summon' });
        if (O) { pair = bodies.filter(q => !q.dead && q.tier === 7).slice(0, 2); const an = ATAN2(pair[0].y - pair[1].y, pair[0].x - pair[1].x); pair[0].th0 = an; pair[1].th0 = an + Math.PI; pair[0].summon = pair[1].summon = 1; events[events.length - 1].ids = [pair[0].id, pair[1].id]; }
      }
      if (tier === 8 && dragonAt == null) {
        dragonAt = t; dragon = nb; events.push({ t, type: 'dragon', x, y });
        const push = O ? (O.push ?? 750) : 750;
        for (const q of bodies) if (!q.dead && q !== nb) { const dx = q.x - x, dy = q.y - y, d = HYP(dx, dy) || 1; q.vx += push * dx / d; q.vy += push * dy / d; }
      }
    }
    for (let i = bodies.length - 1; i >= 0; i--) { const q = bodies[i]; q.merging = false; if (q.y > 1000 || q.y < -450 || q.x < -60 || q.x > 600) { q.dead = true; escaped++; } if (q.dead) bodies.splice(i, 1); }
    // ---- overflow: anything resting above the opening for long
    if (dragonAt == null) {
      const stuck = bodies.some(b => t - b.born > 2.5 && b.y - b.r < openY - 6 && Math.abs(b.vy) < 120);
      overT = stuck ? overT + dt : 0; if (overT > 0.6) overflow++;
    }
    // ---- record
    if (t >= nextRec - 1e-9) {
      const arr = new Float32Array(bodies.length * ST);
      bodies.forEach((b, i) => { arr.set([b.id, b.x, b.y, b.r, b.tier, b.born, b.merged, b.hitT, b.hitV], i * ST); });
      snaps.push({ t, b: arr }); nextRec += recEvery;
    }
  }
  return { snaps, events, firstAt, summonAt, dragonAt, overflow, escaped, params: P, count: bodies.length };
}

const ST = 9;   // floats per body in a snapshot: id, x, y, r, tier, born, merged, hitT, hitV
// the bodies at sim time t, interpolated between snapshots: [{id, x, y, r, tier, born, merged}]
export function bodiesAt(sim, t) {
  const S = sim.snaps, rate = sim.params.rec;
  const i = Math.max(0, Math.min(S.length - 1, Math.floor(t * rate))), j = Math.min(S.length - 1, i + 1);
  const A = S[i].b, B = S[j].b, k = S[j].t > S[i].t ? Math.max(0, Math.min(1, (t - S[i].t) / (S[j].t - S[i].t))) : 0;
  const nb = new Map(); for (let q = 0; q < B.length; q += ST) nb.set(B[q], q);
  const out = [];
  for (let q = 0; q < A.length; q += ST) {
    const id = A[q], o = { id, x: A[q + 1], y: A[q + 2], r: A[q + 3], tier: A[q + 4], born: A[q + 5], merged: A[q + 6], hitT: A[q + 7], hitV: A[q + 8], vx: 0, vy: 0 };
    const p = nb.get(id);
    if (p != null) { o.vx = (B[p + 1] - o.x) * rate; o.vy = (B[p + 2] - o.y) * rate; o.x += (B[p + 1] - o.x) * k; o.y += (B[p + 2] - o.y) * k; o.r += (B[p + 3] - o.r) * k; o.hitT = B[p + 7]; o.hitV = B[p + 8]; }
    else if (k > 0.5) continue;   // merged away between the two snapshots
    out.push(o);
  }
  // bodies born between the snapshots
  if (k > 0.5) { const have = new Set(out.map(o => o.id)); for (let q = 0; q < B.length; q += ST) if (!have.has(B[q])) out.push({ id: B[q], x: B[q + 1], y: B[q + 2], r: B[q + 3], tier: B[q + 4], born: B[q + 5], merged: B[q + 6], hitT: B[q + 7], hitV: B[q + 8], vx: 0, vy: 0 }); }
  return out;
}

// v3: the video clock. warps (in sim time, sorted or not): { at, hold } freezes the sim for `hold` s of video (a hit-stop),
// { at, to, rate } plays [at, to] at `rate` (slow motion). Returns { tau: video -> sim, vid: sim -> video }.
export function clock(warps) {
  const P = [[0, 0]]; let T = 0, S = 0;
  for (const w of [...warps].sort((a, b) => a.at - b.at)) {
    if (w.at < S - 1e-9) continue;
    T += w.at - S; S = w.at; P.push([T, S]);
    if (w.hold) { T += w.hold; P.push([T, S]); } else { T += (w.to - w.at) / w.rate; S = w.to; P.push([T, S]); }
  }
  const tau = v => { for (let i = P.length - 1; i >= 0; i--) if (v >= P[i][0]) { if (i === P.length - 1) return P[i][1] + (v - P[i][0]); const [T0, S0] = P[i], [T1, S1] = P[i + 1]; return T1 > T0 ? S0 + (S1 - S0) * (v - T0) / (T1 - T0) : S0; } return v; };
  const vid = s => { for (let i = 0; i < P.length - 1; i++) { const [T0, S0] = P[i], [T1, S1] = P[i + 1]; if (s <= S1 && S1 > S0 && s >= S0) return T0 + (T1 - T0) * (s - S0) / (S1 - S0); if (s < S0) return T0; } const [TL, SL] = P[P.length - 1]; return TL + (s - SL); };
  return { tau, vid, points: P };
}

// v3 (stories/smerge2.mjs): the physics settings and the presentation clock, shared with the seed search
export const V3 = {
  g: 900, mu: 0.08, rest: 1.2,
  eT: [0.55, 0.56, 0.54, 0.5, 0.45, 0.4, 0.34, 0.3], ewT: [0.56, 0.6, 0.58, 0.54, 0.5, 0.44, 0.38, 0.34],
  first: { at: 0.05, vy: 450 }, startAt: 1.0,
  orbit: { cx: 270, cy: 385, r0: 100, r1: 82, rw: 120, rise: 0.45, charge: 1.6, wind: 0.16, spin: 1.1, k: 900, hover: 350, push: 430 },
  pulse: { at: 2.1, v: 430 }, near: true, exact: true,
};
export const HOLD = { 5: 0.035, 6: 0.06, 7: 0.1 };   // hit-stop (s of video) when a tier this big is made
export function v3clock(sim) {
  const O = sim.params.orbit, S = sim.summonAt, D = sim.dragonAt, ev = sim.events, warps = [];
  const land = ev.find(e => e.type === 'bump' && e.wall); if (land && land.t < 1.2) warps.push({ at: land.t, hold: 0.09 });
  for (const e of ev) if (e.type === 'merge' && HOLD[e.tier] && (S == null || e.t < S)) warps.push({ at: e.t + 0.035, hold: HOLD[e.tier] });
  if (S != null && D != null && O) {
    warps.push({ at: S + O.rise, to: S + O.charge, rate: 0.36 }, { at: S + O.charge, to: S + O.charge + O.wind, rate: 0.28 }, { at: S + O.charge + O.wind, to: D, rate: 0.5 }, { at: D, hold: 0.14 });
  }
  return clock(warps);
}
