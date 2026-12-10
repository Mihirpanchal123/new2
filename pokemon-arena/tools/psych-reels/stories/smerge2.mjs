// Creature merge reel V3 "ONE EGG. ONE FINAL DRAGON." (60 s seamless loop, no voice). The cinematic upgrade of
// smerge1 (V2 stays as it was): the same 8 original pixel creatures (creaturekit.mjs) fall from a swaying portal into a
// cracked glass egg and merge two-of-a-kind into the next tier - but now:
//  - a HOOK: the hero egg is shot out of the portal and slams down (hit-stop, shake, shell chips), gold light leaks from
//    a crack, the dragon's giant golden silhouette flickers inside the glass, the title types in behind the creatures;
//    the hero egg's line is the one that becomes the dragon (marked by a gold glint all the way - for rewatchers)
//  - every merge in 5 phases: the pair notices (eyes, lean), winds up (squash, eggs tremble), an energy thread links
//    them, IMPACT (parents sucked in white-hot, hit-stop for tiers 5-7, ring, sparks, shake, local light), the child
//    pops out elastic and does its own first move (looks around / hops / wiggles / flutters / roars)
//  - softer gravity with bounce per weight (eggs bounce, drakes thud), squash & stretch that recovers slower for heavy
//    creatures, leans, tails that swing and trail, wings that flap in the air, idle hops, faces that react to merges
//    and near-misses, contact shadows, dust motes, rim flashes, nest dust, merge light
//  - the SUMMON: the two red drakes leave the pile, fold their wings and orbit faster and closer in slow motion (rings,
//    sparks, ruby motes, the camera leans in, the music strips down), wind back, a beat of silence, SLAM
//  - the REVEAL: a golden silhouette, the dragon is uncovered head first, wings unfold, the ruby gem lights, eyes open,
//    wings spread + roar + a golden pulse that throws everyone up; then it hovers alive (async wings, tail, breathing,
//    blinking, eyes that follow the hops, sparks, aura, one big wing beat) until everything bursts and the egg is empty
//    again = frame 0
// Physics: mergesim.mjs with its V3 options (deterministic; seed picked by a search for the timeline below).
// Clock: mergesim v3clock() (hit-stops + the summon's slow motion) maps video time <-> sim time.
// Build: node make.mjs --reel=merge2 --fps=60 --watchdog=900
import { W, H, clamp, lerp, seg, ease, rng } from '../engine.mjs';
import { simulate, bodiesAt, portalX, RADII, EGG, PORTAL, eggPt, V3, v3clock } from '../mergesim.mjs';
import { PXL, AW, SPEC, tierCols, sprite, icon, silhouette, drawSprite, world, fxLayer, blit, STARS, QMARK, FONT57, textW } from '../creaturekit.mjs';

const TAU = Math.PI * 2;
// ---------------------------------------------------------------- the game and its clock
export const SEED = { seed: 42, every: 0.26, p2: 0.08 };
const SIM = simulate({ ...V3, ...SEED, tEnd: 60, rec: 120 });
if (SIM.dragonAt == null) throw new Error('merge sim: no dragon (seed/params changed?)');
const CLK = v3clock(SIM), tau = CLK.tau, vid = CLK.vid, O = V3.orbit;
const EV = SIM.events;
const MERGES = EV.filter(e => e.type === 'merge').map(e => ({ ...e, v: vid(e.t + 0.035) }));
const DROPS = EV.filter(e => e.type === 'drop');
const BUMPS = EV.filter(e => e.type === 'bump');
const HOPS = EV.filter(e => e.type === 'hop');
const PULSE = EV.find(e => e.type === 'pulse');
const SUMMON = EV.find(e => e.type === 'summon');
const DRAGON = MERGES.find(e => e.tier === 8);
const TS = vid(SIM.summonAt), VD = vid(SIM.dragonAt), PT = PULSE ? vid(PULSE.t) : VD + 2.2;   // summon, dragon, pulse (video)
const TB = 57.8;                                                                                 // everything bursts
const FIRST = SIM.firstAt.map(s => s == null ? null : vid(s));
const LAND = BUMPS.find(e => e.wall);                                                            // the hero egg lands
const TL = LAND ? vid(LAND.t) : 0.7;
// who merges with whom: id -> its merge (as a parent)
const PARENT = new Map(); for (const e of MERGES) { PARENT.set(e.aid, e); PARENT.set(e.bid, e); }
// near-misses that did NOT end in a merge soon after
const NEARS = EV.filter(e => e.type === 'near' && ![e.aid, e.bid].some(id => { const m = PARENT.get(id); return m && m.t - e.t < 1.2; }));
const NEARBY = new Map(); for (const n of NEARS) { NEARBY.set(n.aid, n); NEARBY.set(n.bid, n); }
const HOPBY = new Map(); for (const h of HOPS) { if (!HOPBY.has(h.id)) HOPBY.set(h.id, []); HOPBY.get(h.id).push(h.t); }
// the hero line: the egg shot out first, then whatever it merges into
const HERO = []; { let id = 1, from = 0; for (const e of MERGES) if (e.aid === id || e.bid === id) { HERO.push([id, from, e.t]); id = e.id; from = e.t; } HERO.push([id, from, 99]); }
const heroId = s => { for (const [id, a, b] of HERO) if (s >= a && s < b) return id; return -1; };
const HERO_IS_DRAGON = HERO[HERO.length - 1][0] === DRAGON.id;
if (typeof document !== 'undefined') console.log('[reel] merge2 sim: summon ' + SIM.summonAt + ' dragon ' + SIM.dragonAt + ' merges ' + MERGES.length + ' first7 ' + SIM.firstAt[7]);

// ---------------------------------------------------------------- helpers
let FXB = null, FXF = null, SH = null, TXT = null;                  // pixel layers (made in the page, never at import)
const GOLD = '#f4c542', GOLDL = '#ffe58a', GOLDD = '#c8902a', RUBY = '#e0483e';
const AT = n => n * PXL;
const pulse01 = (a, up, down) => a < 0 ? 0 : a < up ? a / up : Math.max(0, 1 - (a - up) / down);
const sgn = v => v > 0 ? 1 : v < 0 ? -1 : 0;
const q3 = v => v > 0.33 ? 1 : v < -0.33 ? -1 : 0;
function glow(c, x, y, r, col, a) {
  if (a <= 0.004) return;
  c.save(); c.globalCompositeOperation = 'lighter';
  const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a.toFixed(3))); g.addColorStop(1, col.replace('A', '0'));
  c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore();
}
function star(L, x, y, col, big, a = 1) { L.px(x, y, col, 1, a); if (big) { L.px(x - 3, y, col, 1, a); L.px(x + 3, y, col, 1, a); L.px(x, y - 3, col, 1, a); L.px(x, y + 3, col, 1, a); } }
// merges happening near sim time s (for reactions)
function recentMerges(s, back, fwd = 0) { const out = []; for (const e of MERGES) { if (e.t > s + fwd) break; if (e.t >= s - back) out.push(e); } return out; }

// ---------------------------------------------------------------- one creature
const POP_IN = 0.07;
const WIN = p => p <= 2 ? 0.13 : p <= 4 ? 0.22 : 0.32;              // how early a pair "notices" each other (sim s)
function drawBody(c, b, s, T, ctx) {
  const age = s - b.born, tier = b.tier, ha = s - b.hitT, flip = b.id % 2 === 1, R0 = RADII[tier - 1];
  if (b.merged && age < POP_IN) return;
  const rnd = rng(b.id * 7 + 3);
  let eyes = 'open', look = 0, wf = 0, tf = 0, rot = 0, jx = 0, jy = 0, sx = 1, sy = 1, extra = 1, white = 0, tint = null;
  // where it is looking: the way it moves / a merge nearby / its partner
  if (Math.abs(b.vx) > 70) look = sgn(b.vx);
  let react = null;
  for (const e of ctx.recent) { if (e.id === b.id || e.aid === b.id || e.bid === b.id) continue; const dx = e.x - b.x, dy = e.y - b.y; if (dx * dx + dy * dy < 170 * 170 && s - e.t < 0.5) { react = e; break; } }
  if (react) { look = sgn(react.x - b.x); if (react.tier > tier && s - react.t < 0.35) eyes = 'wow'; }
  // phases A-C: it notices its partner, leans in and winds up (eggs tremble)
  const pm = PARENT.get(b.id);
  if (pm && s < pm.t) {
    const w = WIN(tier), k = seg(s, pm.t - w, pm.t);
    if (k > 0) {
      const px = pm.aid === b.id ? pm.bx : pm.ax, py = pm.aid === b.id ? pm.by : pm.ay, d = Math.hypot(px - b.x, py - b.y) || 1;
      look = sgn(px - b.x); eyes = tier <= 2 ? 'open' : k > 0.55 ? 'joy' : 'wow';
      jx += (px - b.x) / d * 4 * k * k; jy += (py - b.y) / d * 4 * k * k;
      sx += 0.13 * k; sy -= 0.11 * k;
      if (tier === 1) { jx += Math.sin(s * 95 + b.id) * 1.5 * k; rot += Math.sin(s * 70 + b.id) * 0.12 * k; }
    }
  }
  // a near-miss: both look at each other, wide-eyed
  const nm = NEARBY.get(b.id);
  if (nm && s >= nm.t && s < nm.t + 0.5) { const other = nm.aid === b.id ? nm.bid : nm.aid, o = ctx.byId.get(other); if (o) look = sgn(o.x - b.x); eyes = s < nm.t + 0.3 ? 'wow' : 'blink'; }
  // hard bumps: > < ; falling fast: O O
  if (b.hitV > 430 && ha >= 0 && ha < 0.3 && !(b.merged && age < 0.5)) eyes = 'hurt';
  else if (b.vy > 430 && tier < 7 && eyes === 'open') eyes = 'wow';
  if (eyes === 'open' && ((s + b.id * 0.618) % 3.3) < 0.11) eyes = 'blink';
  // phase E: born from a merge - elastic pop (bigger overshoot for big tiers), a white flash, its own first move
  let pop = 1;
  if (b.merged) {
    const pa = clamp((age - POP_IN) / (tier >= 6 ? 0.5 : 0.4));
    pop = (tier >= 6 ? 0.25 : 0.35) + (tier >= 6 ? 0.75 : 0.65) * ease.elastic(pa);
    white = 1 - clamp((age - POP_IN) / 0.1);
    const a = age - POP_IN, pick = Math.floor(rnd() * 2);
    if (a < 0.9) {
      if (tier === 2) look = a < 0.3 ? -1 : a < 0.6 ? 1 : 0;
      else if (tier === 3 || (tier === 4 && pick)) { jy -= Math.sin(Math.PI * clamp((a - 0.12) / 0.32)) * (tier === 3 ? 9 : 7); eyes = 'joy'; }
      else if (tier === 4) { rot += 0.16 * Math.sin(a * 26) * Math.exp(-a * 4); eyes = 'joy'; }
      else if (tier === 5) { if (a > 0.08 && a < 0.6) wf = Math.floor(a / 0.05) % 2; eyes = a < 0.5 ? 'joy' : eyes; }
      else if (tier === 6) { if (a > 0.1 && a < 0.5) { eyes = 'roar'; jx += Math.sin(a * 90) * 1.5; } }
      else if (tier === 7) { if (a > 0.08 && a < 0.75) { eyes = 'roar'; wf = 3; } }
    }
  } else if (age < 0.12) pop = 0.4 + 0.6 * ease.out(age / 0.12);
  // squash & stretch: a damped wobble after a bump (heavier = slower, deeper), stretch when falling, breathing
  if (ha >= 0 && ha < 0.7) {
    const dec = 14 - tier, fr = 34 - 2.4 * tier, amp = 0.24 + 0.015 * tier;
    const k = clamp((b.hitV - 120) / (650 + 40 * tier)) * Math.exp(-ha * dec) * Math.cos(ha * fr);
    sx += amp * k; sy -= amp * k;
  }
  if (b.vy > 150 && tier < 8) { const k = clamp((b.vy - 150) / 1100) * 0.16; sy += k; sx -= k * 0.6; }
  if (b.vy < -200 && tier < 8) { const k = clamp((-b.vy - 200) / 900) * 0.08; sy += k; sx -= k * 0.5; }
  const br = 0.022 * Math.sin(TAU * (s / (1.1 + 0.08 * tier) + b.id * 0.37)); sy += br; sx -= br;
  // lean with the motion; eggs at rest sometimes wobble; small ones hop on the spot now and then
  if (tier < 8) rot += clamp(b.vx / 2400, -0.12, 0.12);
  const still = Math.abs(b.vx) < 30 && Math.abs(b.vy) < 30 && !(pm && s > pm.t - 0.5);
  if (still && tier === 1) { const ph = (s + b.id * 1.37) % 4.1; if (ph < 0.35) rot += 0.13 * Math.sin(ph * 40) * (1 - ph / 0.35); }
  if (still && tier >= 2 && tier <= 4 && age > 1.5) {
    const per = 3.6 + (b.id % 5) * 0.55, ph = (s + b.id * 0.71) % per;
    if (ph < 0.08) { const k = ph / 0.08; sy -= 0.12 * k; sx += 0.1 * k; }                                     // crouch
    else if (ph < 0.38) { const u = (ph - 0.08) / 0.3; jy -= Math.sin(Math.PI * u) * 8; sy += 0.08 * Math.sin(Math.PI * u); eyes = eyes === 'open' ? 'joy' : eyes; }
    else if (ph < 0.5) { const k = 1 - (ph - 0.38) / 0.12; sy -= 0.1 * k; sx += 0.08 * k; }                     // land
  }
  // celebration hops after the pulse: crouch before each hop (anticipation)
  const hops = HOPBY.get(b.id);
  if (hops) for (const ht of hops) { const d = ht - s; if (d > 0 && d < 0.1) { const k = 1 - d / 0.1; sy -= 0.14 * k; sx += 0.12 * k; eyes = 'joy'; break; } if (d <= 0 && d > -0.35) { eyes = 'joy'; break; } }
  // tails swing with a slow wag and trail the motion; wings flap in the air
  if (SPEC[tier].tail) tf = q3(0.75 * Math.sin(TAU * (s / (1.2 + 0.1 * tier) + b.id * 0.3)) - b.vy / 600 + (flip ? 1 : -1) * b.vx / 700);
  if (SPEC[tier].wings && tier < 8 && wf === 0) {
    const air = Math.abs(b.vy) > 140 || b.y < EGG.cy - 120;
    const per = tier === 5 ? 0.08 : tier === 6 ? 0.095 : 0.12;
    if (air) wf = [0, 2, 1, 2][Math.floor(s / per + b.id) % 4];
    else { const ph = (s + b.id * 0.9) % 4.4; wf = ph < 0.15 ? 2 : ph < 0.3 ? 1 : ph < 0.45 ? 2 : 0; }
  }
  // drakes (7): heavier - deeper squash already; red sparks on landing are FX (below)
  const sc = (R0 ? b.r / R0 : 1) * pop * extra;
  const lk = flip ? -look : look;
  drawSprite(c, sprite(tier, eyes, wf, null, eyes === 'open' || eyes === 'wow' ? lk : 0, tf), b.x + jx, b.y + jy, sc, flip, 1, sx, sy, b.r * 0.95, white, rot, tint);
}

// the two parents of a merge sucked into the meeting point, white-hot (the hit-stop freezes this mid-way)
function ghosts(c, s) {
  for (const e of MERGES) {
    if (e.t > s) break;
    const a = s - e.t; if (a >= POP_IN || e.tier === 8) continue;
    const k = ease.inOut(a / POP_IN), sp = sprite(e.tier - 1, 'joy', 0), sc = 1 - 0.4 * k;
    for (const [px, py, id] of [[e.ax, e.ay, e.aid], [e.bx, e.by, e.bid]]) drawSprite(c, sp, lerp(px, e.x, k), lerp(py, e.y, k), sc, id % 2 === 1, 1, 1 + 0.2 * k, 1 - 0.2 * k, 0, 0.35 + 0.65 * k);
  }
}

// ---------------------------------------------------------------- the dragon (tier 8): reveal + alive
const GEM_Y = -0.56 * RADII[7] * 1.02;                                 // the ruby gem, logical px above the body centre
function dragonState(T, s, d, list) {
  const a = T - VD;
  let eyes = 'open', wf = [0, 0], look = 0, clipK = 1, silK = 0, scale = 1, jy = 0;
  if (a < 0.45) { silK = 1; scale = 0.55 + 0.45 * ease.elastic(clamp(a / 0.45)); wf = [4, 4]; eyes = 'blink'; }
  else if (a < 1.05) { clipK = ease.inOut(seg(a, 0.45, 1.05)); silK = 1; wf = [4, 4]; eyes = 'blink'; }
  else if (a < 1.6) { const u = seg(a, 1.05, 1.55); wf = u < 0.3 ? [4, 5] : u < 0.55 ? [5, 5] : u < 0.8 ? [5, 2] : [2, 2]; eyes = 'blink'; }
  else if (T < PT) { wf = [2, 2]; eyes = a < 1.85 ? 'blink' : 'open'; if (a > 1.85 && a < 2.0) eyes = 'wow'; }
  else if (T < PT + 1.0) { wf = [3, 3]; eyes = 'roar'; jy = -4 * Math.sin(Math.PI * clamp((T - PT) / 1.0)); }
  else {
    // alive: async flaps, blinking, eyes follow the hops below, one big wing beat
    const f = [0, 2, 1, 2]; wf = [f[Math.floor(T / 0.3) % 4], f[Math.floor((T - 0.15) / 0.3 + 1) % 4]];
    if (((T + 0.4) % 3.1) < 0.12) eyes = 'blink';
    let sx = 0, n = 0; for (const h of HOPS) { if (h.t > s) break; if (s - h.t < 0.6) { const q = list.find(o => o.id === h.id); if (q) { sx += q.x; n++; } } }
    if (n) look = q3((sx / n - d.x) / 60);
    const wb = T - (VD + 3.7); if (wb >= 0 && wb < 0.55) { wf = wb < 0.12 ? [3, 3] : wb < 0.3 ? [1, 1] : [2, 2]; jy = -10 * Math.sin(Math.PI * clamp(wb / 0.55)); if (wb > 0.1 && wb < 0.45) eyes = 'roar'; }
  }
  return { eyes, wf, look, clipK, silK, scale, jy };
}
function drawDragon(c, d, T, s, list, alpha = 1) {
  const st = dragonState(T, s, d, list), flip = false;
  const bob = Math.sin(TAU * T / 1.6) * 4, br = 0.03 * Math.sin(TAU * T / 1.6 + 1.2);
  const tf = q3(Math.sin(TAU * T / 1.3));
  const sp = sprite(8, st.eyes, st.wf, null, st.look, tf), sc = (d.r / RADII[7]) * st.scale;
  const x = d.x, y = d.y + bob + st.jy;
  const h = sp.cv.height * PXL * sc, top = y - sp.oy * PXL * sc;
  c.save(); c.globalAlpha *= alpha;
  if (st.clipK < 1) {      // uncovered head first: real sprite above the line, the gold silhouette below it
    const ly = top + h * st.clipK;
    c.save(); c.beginPath(); c.rect(-50, -50, W + 100, ly + 50); c.clip(); drawSprite(c, sp, x, y, sc, flip, 1, 1 - br, 1 + br, d.r, 0); c.restore();
    c.save(); c.beginPath(); c.rect(-50, ly, W + 100, H); c.clip(); drawSprite(c, sp, x, y, sc, flip, 1, 1 - br, 1 + br, d.r, 1, 0, GOLDL); c.restore();
    // the bright reveal line
    c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,240,180,0.55)'; c.fillRect(x - 150, Math.round(ly / PXL) * PXL - PXL, 300, PXL * 2); c.restore();
  } else drawSprite(c, sp, x, y, sc, flip, 1, 1 - br, 1 + br, d.r, st.silK, 0, GOLDL);
  c.restore();
  return { x, y, sc };
}

// ---------------------------------------------------------------- the portal
function portal(L, T, s) {
  let open = 1, x = portalX(s);
  if (T >= TS) { open = 1 - ease.inOut(seg(T, TS, TS + 0.45)); x = portalX(SIM.summonAt); }
  if (T >= 59.2) { open = ease.back(seg(T, 59.2, 59.75)); x = portalX(T); }
  if (open <= 0.01) return;
  const g = L.g, cx = x / PXL, cy = PORTAL.y / PXL, rx = 11 * open, ry = 3.6 * open;
  g.fillStyle = '#0b1428'; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.fill();
  g.strokeStyle = '#2a9d8f'; g.lineWidth = 1; g.beginPath(); g.ellipse(cx, cy, Math.max(0.5, rx - 1.5), Math.max(0.5, ry - 0.8), 0, 0, TAU); g.stroke();
  const cols = ['#69c6b8', '#f4a940', '#ef6f5e', '#c9a8f0'];
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + TAU * T / 2, px = cx + Math.cos(a) * rx, py = cy + Math.sin(a) * ry; g.fillStyle = cols[i % 4]; g.fillRect(Math.round(px), Math.round(py), 1, 1); }
  for (const e of DROPS) { const a = s - e.t; if (a < 0 || a > (e.hero ? 0.35 : 0.18)) continue; const n = e.hero ? 8 : 4; for (let k = 0; k < n; k++) { const an = k * TAU / n + 0.6, d = 2 + a * (e.hero ? 45 : 30); g.fillStyle = e.hero ? GOLDL : '#fbf6ea'; g.fillRect(Math.round(e.x / PXL + Math.cos(an) * d), Math.round(cy + 1 + Math.sin(an) * d * 0.6), 1, 1); } }
}

// ---------------------------------------------------------------- the camera: small zooms on big moments, impact shake
function camera(T) {
  let z = 1, fx = W / 2, fy = EGG.cy, sh = 0;
  const shk = (t0, amp, dur) => { const a = T - t0; if (a >= 0 && a < dur) sh = Math.max(sh, amp * (1 - a / dur) * (1 - a / dur)); };
  shk(TL, 6, 0.35);
  for (const e of MERGES) { if (e.v > T) break; if (e.tier >= 5 && e.tier < 8) shk(e.v, e.tier === 5 ? 2.5 : e.tier === 6 ? 4.5 : 7, 0.3 + 0.05 * e.tier); }
  for (const e of MERGES) { if (e.tier < 6 || e.tier === 8 || e.v > T || T - e.v > 0.7) continue; const k = pulse01(T - e.v, 0.08, 0.6) * (e.tier === 6 ? 0.025 : 0.045); if (k > z - 1) { z = 1 + k; fx = e.x; fy = e.y; } }
  if (T >= TS && T < VD) { const k = ease.inOut(seg(T, TS + 0.2, VD - 0.3)); z = 1 + 0.055 * k; fx = O.cx; fy = O.cy; }
  if (T >= VD && T < VD + 3) { z = 1 + 0.07 * (1 - ease.inOut(seg(T, VD + 0.2, VD + 3))); fx = O.cx; fy = O.hover; }
  shk(VD, 11, 0.8); shk(PT, 5, 0.5); shk(VD + 3.75, 4, 0.35); shk(TB, 6, 0.4);
  const sx = sh ? Math.sin(T * 91) * sh : 0, sy = sh ? Math.cos(T * 73) * sh : 0;
  return { z, fx, fy, sx, sy };
}

// ---------------------------------------------------------------- the title (behind the creatures, inside the glass)
// a 5x7 glyph at art px (x, y), each font pixel sc x sc art px (rows: only the first `rows` rows, for a highlight)
function glyph(g, ch, x, y, sc, col, rows = 7) { const R = (FONT57[ch] || FONT57[' ']).split(' '); g.fillStyle = col; R.slice(0, rows).forEach((row, ry) => [...row].forEach((v, rx) => { if (v === '1') g.fillRect(x + rx * sc, y + ry * sc, sc, sc); })); }
const LINES = [{ s: 'ONE EGG.', sc: 2, col: '#fbf6ea', y: 112, t: 0.85 }, { s: 'ONE FINAL', sc: 1, col: '#c4cbd7', y: 133, t: 1.3 }, { s: 'DRAGON.', sc: 2, col: GOLD, y: 143, t: 1.55 }];
function titleText(L, T) {
  if (T < 0.8 || T > 3.3) return;
  const g = L.g;
  for (const ln of LINES) {
    const n = ln.s.length, w = textW(ln.s) * ln.sc, x0 = Math.round(AW / 2 - w / 2);
    for (let i = 0; i < n; i++) {
      const ti = ln.t + i * 0.035, a = T - ti; if (a < 0) continue;
      const out = T - (2.8 + i * 0.025 + (ln.sc === 1 ? 0.1 : 0)); if (out > 0.3) continue;
      const dy = -Math.round(4 * Math.max(0, 1 - a / 0.12) * Math.sin(Math.PI * clamp(a / 0.12))) + (out > 0 ? Math.round(out * 30) : 0);
      const alpha = out > 0 ? 1 - out / 0.3 : 1, ch = ln.s[i], x = x0 + i * 6 * ln.sc, y = ln.y + dy;
      g.globalAlpha = alpha;
      for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [0, 2], [1, 2], [-1, 1]]) glyph(g, ch, x + ox, y + oy, ln.sc, '#0b1428');
      glyph(g, ch, x, y, ln.sc, ln.col);
      if (ln.col === GOLD) glyph(g, ch, x, y, ln.sc, GOLDL, 1);
      g.globalAlpha = 1;
    }
  }
}

// ---------------------------------------------------------------- the frame
let burstList = null;
function draw(c, T) {
  FXB ||= fxLayer(); FXF ||= fxLayer(); SH ||= fxLayer(); TXT ||= fxLayer();
  const s = tau(T), Wd = world();
  const list = T < TB ? bodiesAt(SIM, s).sort((a, b) => b.tier - a.tier || a.id - b.id) : [];
  const byId = new Map(list.map(b => [b.id, b]));
  const dragon = list.find(b => b.tier === 8);
  const ctx = { byId, recent: recentMerges(s, 0.5) };
  const summon = T >= TS && T < VD, sevens = summon ? list.filter(q => q.tier === 7) : [];
  const hid = heroId(s);

  const cam = camera(T);
  c.save();
  c.translate(cam.fx, cam.fy); c.scale(cam.z, cam.z); c.translate(-cam.fx, -cam.fy);
  c.translate(Math.round(cam.sx / PXL) * PXL, Math.round(cam.sy / PXL) * PXL);
  blit(c, Wd.bg);

  // ---- behind: twinkles, fireflies, clouds, shooting stars, the portal, the dragon's rays
  FXB.clear(); const gb = FXB.g;
  STARS.forEach(([x, y, b], i) => { if (b < 0.45) return; const per = 60 / (6 + (i % 7) * 2), v = Math.sin(TAU * (T / per + b * 7)); if (v > 0.55) { gb.fillStyle = v > 0.9 ? '#ffffff' : '#c4cbd7'; gb.fillRect(x, y, 1, 1); } });
  for (let i = 0; i < 10; i++) {
    const side = i % 2 ? 1 : -1, x0 = 90 + side * (76 + (i % 3) * 5), y0 = 70 + i * 17;
    const x = x0 + 4 * Math.sin(TAU * T / (60 / 7) + i), y = y0 + 3 * Math.sin(TAU * T / (60 / 9) + i * 2), v = Math.sin(TAU * T / (60 / 12) + i * 1.3);
    if (v > -0.2) { gb.globalAlpha = 0.5 + 0.5 * v; gb.fillStyle = '#fbd08c'; gb.fillRect(Math.round(x), Math.round(y), 1, 1); gb.globalAlpha = 1; }
  }
  for (const [x0, y0, w, sp, col, al] of [[20, 24, 26, 1, '#2a3d63', 0.55], [110, 46, 34, 1, '#2a3d63', 0.55], [70, 14, 20, 2, '#2a3d63', 0.5], [140, 62, 40, 1, '#1f2f52', 0.45]]) {
    const L = AW + 80, x = ((x0 + T * sp * L / 60) % L) - 40;
    gb.globalAlpha = al; gb.fillStyle = col;
    for (const [dx, dy, rx, ry] of [[0, 0, w * 0.5, 4], [-w * 0.28, 2, w * 0.3, 3], [w * 0.3, 2, w * 0.3, 3], [w * 0.05, -3, w * 0.25, 3]]) { gb.beginPath(); gb.ellipse(Math.round(x + dx), Math.round(y0 + dy), rx, ry, 0, 0, TAU); gb.fill(); }
    gb.globalAlpha = 1;
  }
  for (let j = 0; j < 8; j++) {
    const a = T - (j * 7.5 + 4.3); if (a < 0 || a > 0.55) continue;
    const r = rng(300 + j), x0 = 20 + r() * 120, y0 = 10 + r() * 50, dir = r() < 0.5 ? 1 : -1, hx = x0 + dir * a * 90, hy = y0 + a * 45;
    for (let k = 0; k < 7; k++) { gb.globalAlpha = (1 - k / 7) * (1 - a / 0.55); gb.fillStyle = k ? '#c4cbd7' : '#ffffff'; gb.fillRect(Math.round(hx - dir * k * 2), Math.round(hy - k), 1, 1); }
    gb.globalAlpha = 1;
  }
  portal(FXB, T, s);
  const sunK = dragon && T >= PT - 0.1 ? ease.out(seg(T, PT - 0.1, PT + 0.4)) * (1 - seg(T, TB - 0.1, TB + 0.1)) : 0;
  if (sunK > 0) {
    const cx = dragon.x / PXL, cy = (dragon.y - 20) / PXL;
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * TAU + T * 0.18, w = 0.085, L = 110;
      gb.globalAlpha = sunK * (i % 2 ? 0.12 : 0.22); gb.fillStyle = i % 2 ? GOLDL : GOLD;
      gb.beginPath(); gb.moveTo(cx, cy); gb.lineTo(cx + Math.cos(a - w) * L, cy + Math.sin(a - w) * L); gb.lineTo(cx + Math.cos(a + w) * L, cy + Math.sin(a + w) * L); gb.closePath(); gb.fill();
    }
    gb.globalAlpha = 1;
  }
  blit(c, FXB.cv);
  // the world lights up during the summon and the reveal
  const lightK = summon ? 0.18 * ease.in(seg(T, TS, VD)) : T >= VD && T < TB ? 0.3 * Math.exp(-(T - VD) * 0.8) + 0.07 * sunK : 0;
  glow(c, O.cx, O.cy, 420, 'rgba(255,190,80,A)', lightK);
  blit(c, Wd.nestBack);

  // ---- the glass: a faint tint inside
  c.save(); c.beginPath(); for (let i = 0; i <= 96; i++) { const [x, y] = eggPt(i / 96 * TAU); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.closePath();
  const tg = c.createLinearGradient(0, EGG.cy - EGG.B, 0, EGG.cy + EGG.B); tg.addColorStop(0, 'rgba(191,230,242,0.04)'); tg.addColorStop(1, 'rgba(105,198,184,0.13)');
  c.fillStyle = tg; c.fill(); c.restore();

  // ---- the hook: the dragon's giant golden silhouette flickers inside the glass
  if (T > 0.9 && T < 2.2) {
    const k = pulse01(T - 0.9, 0.18, 1.1) * (0.75 + 0.25 * Math.sin(T * 38));
    const sp = sprite(8, 'roar', [3, 3]), sc = 0.85, cy = O.hover + 45;
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.3 * k; c.imageSmoothingEnabled = false;
    const w = sp.cv.width * PXL * sc, h = sp.cv.height * PXL * sc;
    c.drawImage(silhouette(sp, GOLDD), Math.round(O.cx - sp.ox * PXL * sc), Math.round(cy - sp.oy * PXL * sc), w, h); c.restore();
    glow(c, O.cx, cy + GEM_Y * sc, 26, 'rgba(255,80,60,A)', 0.6 * k);
  }
  // ---- the title, behind the creatures
  TXT.clear(); titleText(TXT, T); blit(c, TXT.cv);
  // ---- dust motes drifting up inside the glass (one lap per 60/n s, so the loop is seamless)
  FXF.clear();
  for (let i = 0; i < 16; i++) {
    const r = rng(700 + i), x0 = EGG.cx + (r() - 0.5) * 300, laps = 1 + (i % 3), y = EGG.cy + EGG.B - 40 - (((r() * 500) + T * laps * 500 / 60) % 500), x = x0 + 8 * Math.sin(TAU * T / 12 + i);
    const tw = 0.35 + 0.35 * Math.sin(TAU * T / 6 + i * 2.1); FXF.px(x, y, i % 3 ? '#8fd3e6' : '#fbf6ea', 1, tw * 0.6);
  }
  blit(c, FXF.cv); FXF.clear();

  // ---- contact shadows (a little occlusion under everything)
  SH.clear(); const gs = SH.g; gs.fillStyle = '#04060f';
  for (const b of list) { if (b.tier === 8 || (b.merged && s - b.born < POP_IN) || (summon && b.tier === 7)) continue; gs.beginPath(); gs.ellipse(Math.round(b.x / PXL), Math.round((b.y + b.r * 0.82) / PXL), Math.max(1, b.r * 0.68 / PXL), Math.max(1, b.r * 0.2 / PXL), 0, 0, TAU); gs.fill(); }
  blit(c, SH.cv, 0.28);

  // ---- the creatures (the dragon: behind the others once revealed, on top while it is being revealed)
  const revealTop = dragon && T < PT + 1.2;
  if (dragon && (!revealTop || T > PT + 0.8)) {
    glow(c, dragon.x, dragon.y - 10, 230, 'rgba(255,214,110,A)', 0.16 + 0.06 * Math.sin(TAU * T / 1.6));
    drawDragon(c, dragon, T, s, list);
  }
  for (const b of list) if (b.tier !== 8 && !(summon && b.tier === 7)) drawBody(c, b, s, T, ctx);
  ghosts(c, s);
  if (summon) {
    const k = ease.out(seg(T, TS, TS + 0.35));
    c.fillStyle = `rgba(5,8,20,${0.6 * k})`; c.fillRect(-20, -20, W + 40, H + 40);
    // the two drakes: glowing, wings folded, orbiting (the back one drawn first)
    const pul = 0.6 + 0.4 * Math.sin(T * 26), ch = seg(T, TS, VD);
    for (const b of [...sevens].sort((p, q) => p.y - q.y)) {
      glow(c, b.x, b.y, b.r * (1.9 + ch), 'rgba(255,170,60,A)', (0.35 + 0.4 * ch) * k * pul);
      const other = sevens.find(q => q !== b), wind = T > vid(SIM.summonAt + O.charge);
      const look = other ? sgn(other.x - b.x) : 0, flip = b.id % 2 === 1;
      const j = 1 + 2.5 * ch, jx = Math.round(Math.sin(T * 83 + b.id) * j), jy = Math.round(Math.cos(T * 67 + b.id) * j);
      const tang = other ? Math.atan2(b.y - O.cy, b.x - O.cx) : 0;
      const wfold = s - SIM.summonAt < 0.25 ? [5, 5] : [4, 4];
      drawSprite(c, sprite(7, wind ? 'roar' : 'open', wfold, null, flip ? -look : look, q3(Math.sin(T * 9 + b.id))), b.x + jx, b.y + jy, 1, flip, 1, 1, 1, b.r * 0.95, 0.25 * ch * pul, 0.12 * Math.cos(tang), GOLDL);
    }
  }
  if (dragon && revealTop) {
    const k = T > PT + 0.8 ? 1 - seg(T, PT + 0.8, PT + 1.2) : 1;      // fades into the copy drawn behind the others
    glow(c, dragon.x, dragon.y - 10, 260, 'rgba(255,214,110,A)', (0.35 + 0.2) * k);
    drawDragon(c, dragon, T, s, list, k);
  }

  // ---- in front: threads, merge bursts, the hero's glow, the summon's energy, the reveal, the final burst
  const ga = FXF.g;
  // phase C: an energy thread between partners about to merge
  for (const e of MERGES) {
    if (e.t < s) continue; if (e.t > s + 0.35) break;
    const w = WIN(e.tier - 1); if (e.t - s > w * 0.65 || e.tier < 3) continue;
    const A = byId.get(e.aid), B = byId.get(e.bid); if (!A || !B) continue;
    const k = 1 - (e.t - s) / (w * 0.65), col = SPEC[e.tier].light || '#ffffff', n = Math.max(3, Math.round(Math.hypot(B.x - A.x, B.y - A.y) / 9));
    for (let i = 0; i <= n; i++) { const u = i / n; if ((i + Math.floor(T * 30)) % 2) continue; FXF.px(lerp(A.x, B.x, u), lerp(A.y, B.y, u) - Math.sin(Math.PI * u) * 6 * k, col, 1, 0.4 + 0.6 * k); }
  }
  MERGES.forEach((e, i) => {
    const a = s - e.t; if (a < 0 || a > 0.7 || e.tier === 8) return;
    const r = rng(i * 13 + 1), cols = [...tierCols(e.tier), '#ffffff'], n = 4 + e.tier * 3, R0 = RADII[e.tier - 1], style = Math.floor(r() * 3);
    for (let k = 0; k < n; k++) {
      const an = r() * TAU, sp = (60 + r() * 170) * (0.7 + e.tier * 0.09), life = 0.3 + r() * 0.3, col = cols[Math.floor(r() * cols.length)];
      if (a < life) FXF.px(e.x + Math.cos(an) * (R0 * 0.6 + sp * a), e.y + Math.sin(an) * (R0 * 0.6 + sp * a) + 260 * a * a, col, a < 0.12 && e.tier >= 5 ? 2 : 1);
    }
    if (a < 0.24) {                                             // the shockwave: a ring, a star burst or a diamond
      const rr = R0 * (0.9 + a * (4 + e.tier * 0.4)), col = e.tier >= 6 ? GOLDL : (SPEC[e.tier].light || '#ffffff'), m = 16 + e.tier * 3;
      for (let k = 0; k < m; k++) {
        const th = k / m * TAU; let px = Math.cos(th) * rr, py = Math.sin(th) * rr;
        if (style === 1 && k % 2) { px *= 0.6; py *= 0.6; }
        if (style === 2) { const q = Math.abs(Math.cos(th)) + Math.abs(Math.sin(th)); px /= q; py /= q; }
        FXF.px(e.x + px, e.y + py, a < 0.08 ? '#ffffff' : col, e.tier >= 6 && a < 0.1 ? 2 : 1, 1 - a / 0.24);
      }
    }
    if (FIRST[e.tier] != null && Math.abs(SIM.firstAt[e.tier] - e.t) < 1e-6 && a < 0.65) {   // a brand new tier: gold twinkles
      for (let k = 0; k < 8; k++) { const an = k / 8 * TAU + a * 2, d = R0 * 1.4 + a * 50; if (Math.sin(a * 40 + k) > -0.3) star(FXF, e.x + Math.cos(an) * d, e.y + Math.sin(an) * d, GOLDL, true); }
    }
    if (e.tier === 7 && a < 0.6) for (let k = 0; k < 14; k++) { const an = r() * TAU, sp = 140 + r() * 200; FXF.px(e.x + Math.cos(an) * sp * a, e.y + Math.sin(an) * sp * a - 40 * a, k % 2 ? '#f4a940' : RUBY, 1, 1 - a / 0.6); }
  });
  // impacts: shell chips from eggs, red-orange sparks from drakes, nest dust, a flash on the glass
  for (const e of BUMPS) {
    if (e.t > s) break; const a = s - e.t; if (a > 0.5 || e.v < 380) continue;
    const r = rng(Math.floor(e.t * 1000) + e.tier), cx = e.wall ? e.x - e.nx * RADII[e.tier - 1] : e.x, cy = e.wall ? e.y - e.ny * RADII[e.tier - 1] : e.y;
    if (e.tier <= 2 && e.v > 450 && a < 0.35) for (let k = 0; k < 5; k++) { const an = -Math.PI / 2 + (r() - 0.5) * 2.4, sp = 80 + r() * 120; FXF.px(cx + Math.cos(an) * sp * a, cy + Math.sin(an) * sp * a + 500 * a * a, k % 2 ? '#f3e9d2' : '#69c6b8', 1, 1 - a / 0.35); }
    if (e.tier === 7 && a < 0.4) for (let k = 0; k < 9; k++) { const an = -Math.PI / 2 + (r() - 0.5) * 2.8, sp = 90 + r() * 160; FXF.px(cx + Math.cos(an) * sp * a, cy + Math.sin(an) * sp * a + 400 * a * a, k % 3 ? '#f4a940' : RUBY, 1, 1 - a / 0.4); }
    if (e.wall && e.tier >= 5 && e.y > EGG.cy + EGG.B - 140 && a < 0.5) for (let k = 0; k < 8; k++) { const dir = k % 2 ? 1 : -1, sp = 40 + r() * 70; FXF.px(cx + dir * sp * a * 1.5, cy - 4 - 30 * a + 60 * a * a, k % 3 ? '#8a5f35' : '#dfcfae', 1, 0.8 * (1 - a / 0.5)); }
    if (e.wall && e.v > 480 && a < 0.25) { const tx = -e.ny, ty = e.nx; for (let k = -4; k <= 4; k++) FXF.px(cx + tx * k * 4 - e.nx * 6, cy + ty * k * 4 - e.ny * 6, '#ffffff', 1, (1 - a / 0.25) * (1 - Math.abs(k) / 5)); }
  }
  // the hero line: the gold crack + glow on the egg, then a gold glint that follows it
  const hero = byId.get(hid);
  if (hero && T < TB && !(summon && hero.tier === 7) && hero.tier < 8) {
    if (hero.tier <= 2) {
      const on = T > TL ? clamp((T - TL) / 0.25) : 0;
      if (on > 0) for (const [dx, dy] of [[-2, -1], [-1, 0], [0, -1], [1, 0], [2, -1]]) FXF.px(hero.x + dx * PXL, hero.y + dy * PXL - 3, dx === 0 ? '#ffffff' : GOLDL, 1, on);
    } else { const ph = (T % 2.2) / 2.2, an = ph * TAU; if (ph < 0.3) star(FXF, hero.x + Math.cos(an) * hero.r * 0.85, hero.y - hero.r * 0.6 + Math.sin(an) * hero.r * 0.3, GOLDL, ph < 0.15, 1 - ph / 0.3); }
  }
  // a rare lucky gold sparkle drifting across the glass
  for (const t0 of [9.3, 21.7, 33.1, 44.6]) { const a = T - t0; if (a < 0 || a > 1.4) continue; const x = 120 + a * 230, y = 300 + Math.sin(a * 5) * 40 - a * 60; star(FXF, x, y, GOLDL, Math.sin(a * 30) > 0, 1 - a / 1.4); for (let k = 1; k < 5; k++) FXF.px(x - k * 9, y + Math.sin((a - k * 0.04) * 5) * 40 + k * 3, GOLD, 1, (1 - k / 5) * (1 - a / 1.4)); }
  // the summon: rings closing in, sparks spiralling in, ruby motes brightening, a thread between the drakes
  if (summon) {
    const u = T - TS, ch = seg(T, TS, VD);
    for (let j = 0; j < 3; j++) { const ph = ((u * 0.9 + j / 3) % 1), rr = (1 - ph) * 210 + 30, m = 40; for (let k = 0; k < m; k++) if ((k + j) % 2) FXF.px(O.cx + Math.cos(k / m * TAU + u) * rr, O.cy + Math.sin(k / m * TAU + u) * rr, j % 2 ? GOLDL : '#ffffff', 1, 0.25 + 0.5 * ph * ch + 0.2); }
    for (let k = 0; k < 30; k++) { const ph = (k / 30 + u * 0.8) % 1, d = (1 - ph) * 190, an = k * 2.4 + ph * 4; FXF.px(O.cx + Math.cos(an) * d, O.cy + Math.sin(an) * d, k % 3 ? GOLDL : '#ffffff', 1, ph); }
    for (let k = 0; k < 10; k++) { const an = k / 10 * TAU - u * 1.6, d = 120 + 14 * Math.sin(u * 3 + k); FXF.px(O.cx + Math.cos(an) * d, O.cy + Math.sin(an) * d * 0.9, RUBY, 1 + (ch > 0.6 && k % 2 ? 1 : 0), 0.3 + 0.7 * ch); }
    if (sevens.length >= 2) { const [A, B] = sevens, n = 20; for (let i = 0; i <= n; i++) { const t2 = i / n; if ((i + Math.floor(T * 24)) % 3 === 0) continue; FXF.px(lerp(A.x, B.x, t2) + Math.sin(T * 40 + i) * 3, lerp(A.y, B.y, t2) + Math.cos(T * 37 + i) * 3, i % 2 ? GOLDL : '#ffffff', 1, 0.4 + 0.6 * ch); } }
  }
  // the dragon: explosion of gold, two shockwaves, the golden pulse, orbiting stars and sparks from its body
  if (T >= VD && T < TB) {
    const a = T - VD, D = DRAGON, r = rng(999);
    for (let k = 0; k < 100; k++) {
      const an = r() * TAU, sp = 120 + r() * 340, life = 0.9 + r() * 0.8, col = [GOLD, GOLDL, '#2fbf71', '#8ee8b4', '#ffffff', RUBY][Math.floor(r() * 6)];
      if (a < life) FXF.px(D.x + Math.cos(an) * sp * a, D.y + Math.sin(an) * sp * a + 380 * a * a, col, a < 0.3 ? 2 : 1);
    }
    for (const [d0, v, col] of [[30, 760, '#ffffff'], [10, 600, GOLDL]]) { const rr = d0 + a * v; if (a < 0.55) for (let k = 0; k < 60; k++) FXF.px(D.x + Math.cos(k / 60 * TAU) * rr, D.y + Math.sin(k / 60 * TAU) * rr, col, 2); }
    const pa = T - PT; if (dragon && pa >= 0 && pa < 0.8) { const rr = 60 + pa * 700; for (let k = 0; k < 72; k++) FXF.px(dragon.x + Math.cos(k / 72 * TAU) * rr, dragon.y + Math.sin(k / 72 * TAU) * rr * 0.85, k % 2 ? GOLD : GOLDL, 2, 1 - pa / 0.8); }
    if (dragon) {
      const gemA = T - (VD + 1.6); if (gemA > 0) { const k = pulse01(gemA, 0.1, 0.5); for (let q = 0; q < 6; q++) { const an = q / 6 * TAU + gemA * 3, d = 10 + gemA * 40; if (gemA < 0.6) FXF.px(dragon.x + Math.cos(an) * d, dragon.y + GEM_Y + Math.sin(an) * d, '#ffd0c8', 1, 1 - gemA / 0.6); } glow(c, dragon.x, dragon.y + GEM_Y, 40, 'rgba(255,90,70,A)', 0.5 * k + (T > PT ? 0.18 : 0.1)); }
      if (T > PT) {
        for (let k = 0; k < 12; k++) { const an = T * 0.8 + k / 12 * TAU, d = 165 + 10 * Math.sin(T * 3 + k); if (Math.sin(T * 9 + k * 1.7) > -0.2) star(FXF, dragon.x + Math.cos(an) * d, dragon.y - 10 + Math.sin(an) * d * 0.9, k % 2 ? GOLDL : '#ffffff', k % 3 === 0, 0.85); }
        const r2 = rng(Math.floor(T * 6) + 77); for (let k = 0; k < 3; k++) { const an = r2() * TAU, d = 60 + r2() * 60, age = (T * 6) % 1; FXF.px(dragon.x + Math.cos(an) * d, dragon.y + Math.sin(an) * d * 0.8 - age * 30, k ? GOLDL : '#ffffff', 1, 1 - age); }
      }
    }
  }
  if (T >= TB && T < TB + 1) {
    burstList ||= bodiesAt(SIM, tau(TB) - 1e-4);
    const a = T - TB;
    burstList.forEach(b => {
      const r = rng(5000 + b.id), cols = [...tierCols(b.tier), '#ffffff'], n = b.tier === 8 ? 160 : 6 + b.tier * 3, out = Math.atan2(b.y - EGG.cy, b.x - EGG.cx);
      for (let k = 0; k < n; k++) {
        const an = b.tier === 8 ? r() * TAU : out + (r() - 0.5) * 2.6, sp = b.tier === 8 ? 100 + r() * 460 : 80 + r() * 260, life = 0.35 + r() * 0.45, d0 = r() * b.r * 0.8;
        if (a < life) FXF.px(b.x + Math.cos(an) * (d0 + sp * a), b.y + Math.sin(an) * (d0 + sp * a) + 300 * a * a, cols[Math.floor(r() * cols.length)], b.tier === 8 && a < 0.2 ? 2 : 1);
      }
    });
    const D = burstList.find(b => b.tier === 8); if (D && a < 0.4) { const rr = 40 + a * 900; for (let k = 0; k < 60; k++) FXF.px(D.x + Math.cos(k / 60 * TAU) * rr, D.y + Math.sin(k / 60 * TAU) * rr, '#ffffff', 2); }
  }
  blit(c, FXF.cv);
  // merge light (big tiers) and the hero egg's glow, added on top
  for (const e of MERGES) { if (e.v > T) break; const a = T - e.v; if (e.tier < 5 || e.tier === 8 || a > 0.6) continue; glow(c, e.x, e.y, 60 + 25 * e.tier, e.tier >= 6 ? 'rgba(255,214,110,A)' : 'rgba(150,200,255,A)', 0.4 * (1 - a / 0.6)); }
  if (hero && hero.tier <= 2 && T > TL && T < TB) glow(c, hero.x, hero.y, 34, 'rgba(255,210,90,A)', (T < 3 ? 0.55 : 0.25) * (0.7 + 0.3 * Math.sin(T * 7)) * clamp((T - TL) / 0.2));
  if (T > TL && T < TL + 0.3) glow(c, hero ? hero.x : W / 2, EGG.cy + EGG.B - 20, 90, 'rgba(255,240,200,A)', 0.5 * (1 - (T - TL) / 0.3));

  // ---- the glass rim over everything inside, the nest's front, a shine
  blit(c, Wd.rim); blit(c, Wd.nestFront); blit(c, Wd.shine, 0.35);
  c.restore();

  ladder(c, T);
  // flashes: the dragon (big), the pulse, big merges, the final burst
  let fl = Math.max(T >= VD ? 1 - (T - VD) / 0.5 : 0, T >= TB ? 0.55 * (1 - (T - TB) / 0.3) : 0, T >= PT ? 0.25 * (1 - (T - PT) / 0.25) : 0);
  for (const e of MERGES) { if (e.v > T) break; if (e.tier >= 6 && e.tier < 8 && T - e.v < 0.15) fl = Math.max(fl, (e.tier === 7 ? 0.32 : 0.16) * (1 - (T - e.v) / 0.15)); }
  if (fl > 0) { c.fillStyle = `rgba(255,250,235,${clamp(fl)})`; c.fillRect(0, 0, W, H); }
}

// ---------------------------------------------------------------- the level ladder (8 slots under the egg)
function ladder(c, T) {
  const reset = seg(T, TB, TB + 0.5);
  let cur = 0; for (let i = 1; i <= 8; i++) if (FIRST[i] != null && T >= FIRST[i]) cur = i;
  if (reset >= 1) cur = 0;
  for (let i = 0; i < 8; i++) {
    const tier = i + 1, x = AT(23 + i * 17), y = AT(256), S = AT(15), u = FIRST[tier];
    const got = u != null && T >= u ? 1 - reset : 0, a = u != null ? T - u : -1;
    // the bridge to the next slot fills in when that level is reached
    if (i < 7) { const v = FIRST[tier + 1], on = v != null && T >= v ? 1 - reset : 0; c.fillStyle = on > 0.5 ? SPEC[tier + 1].body : '#22345a'; c.fillRect(x + S, y + S / 2 - PXL, AT(2), PXL * 2); }
    const pop = got && a < 0.35 ? 1 + 0.45 * (1 - ease.out(a / 0.35)) : 1;
    c.save(); c.translate(x + S / 2, y + S / 2); c.scale(pop, pop);
    // a gold halo when a level is new
    if (got && a < 1.3) { const k = 1 - a / 1.3; c.fillStyle = `rgba(255,229,138,${0.75 * k})`; c.fillRect(-S / 2 - PXL * 2, -S / 2 - PXL * 2, S + PXL * 4, S + PXL * 4); }
    c.fillStyle = 'rgba(11,20,40,0.9)'; c.fillRect(-S / 2, -S / 2, S, S);
    let border = '#2a3d63';
    if (got > 0.5) border = tier === cur ? (Math.sin(T * 6) > 0 ? '#ffffff' : SPEC[tier].light) : SPEC[tier].body;
    else if (tier === 8) border = Math.sin(T * 5) > 0 ? GOLD : '#8a6a20';
    c.fillStyle = border; for (const [bx, by, bw, bh] of [[-S / 2, -S / 2, S, PXL], [-S / 2, S / 2 - PXL, S, PXL], [-S / 2, -S / 2, PXL, S], [S / 2 - PXL, -S / 2, PXL, S]]) c.fillRect(bx, by, bw, bh);
    const ic = icon(tier), w = ic.cv.width * PXL, h = ic.cv.height * PXL;
    c.imageSmoothingEnabled = false;
    const ox = Math.round((-w / 2) / PXL) * PXL, oy = Math.round((-h / 2) / PXL) * PXL;
    if (got < 1) { c.globalAlpha = 1; c.drawImage(silhouette(ic), ox, oy, w, h); const qc = tier === 8 ? GOLDL : '#c4cbd7'; c.fillStyle = qc; QMARK.forEach((row, ry) => [...row].forEach((v, rx) => { if (v === '1') c.fillRect(AT(rx - 1) - PXL / 2, AT(ry - 2.5), PXL, PXL); })); }
    if (got > 0) { c.globalAlpha = got; c.drawImage(ic.cv, ox, oy, w, h); c.globalAlpha = 1; }
    if (got && a < 0.25) { c.fillStyle = `rgba(255,255,255,${1 - a / 0.25})`; c.fillRect(-S / 2, -S / 2, S, S); }
    c.restore();
    // the current level: a little bobbing marker above its slot
    if (tier === cur && cur > 0) { const by = y - AT(4) + (Math.sin(T * 5) > 0 ? 0 : PXL); c.fillStyle = SPEC[tier].light || '#ffffff'; c.fillRect(x + S / 2 - PXL * 1.5, by, PXL * 3, PXL); c.fillRect(x + S / 2 - PXL / 2, by + PXL, PXL, PXL); }
  }
}

// ---------------------------------------------------------------- sound
const hz = n => 440 * Math.pow(2, (n - 69) / 12);
const PENT = [0, 2, 4, 7, 9], note = i => 72 + PENT[i % 5] + 12 * Math.floor(i / 5);
const pan = x => clamp((x - EGG.cx) / EGG.A, -1, 1) * 0.6;
const SFX = [];
// the hook: the portal spits the hero egg, it slams down, gold light, a far-away roar from the silhouette
SFX.push([0.04, 'whoosh', { dur: 0.25, f: 600, f2: 2600, gain: 0.12 }], [0.05, 'plip', { f: 1200, gain: 0.08 }]);
SFX.push([TL, 'thud', { gain: 0.75 }], [TL, 'crack', { gain: 0.35, n: 3 }], [TL, 'bonk', { f: 180, gain: 0.12 }]);
SFX.push([0.95, 'shimmer', { dur: 0.9, gain: 1.3 }], [1.0, 'roar', { dur: 0.9, gain: 0.35 }], [1.0, 'boom', { dur: 1.2, gain: 0.12 }]);
for (const ln of LINES) SFX.push([ln.t, 'blip', { f: ln.col === GOLD ? 1760 : 1320, gain: 0.03 }]);
{ const r = rng(31); for (const e of DROPS) if (!e.hero) SFX.push([vid(e.t), 'plip', { f: (e.tier === 1 ? 950 : 720) * (0.92 + r() * 0.16), gain: 0.045, pan: pan(e.x) }]); }
// merges: three weights, pitched in key (combos climb), at the impact moment (the hit-stop)
for (const e of MERGES) if (e.tier < 8) SFX.push([e.v, 'merge3', { f: hz(note(Math.min(11, e.tier - 2 + e.chain))), tier: e.tier, chain: e.chain, gain: 0.26 + 0.035 * e.tier, pan: pan(e.x) }]);
for (let tier = 3; tier <= 7; tier++) { const t = FIRST[tier]; if (t == null) continue; if (tier < 5) SFX.push([t + 0.12, 'levelup', { root: 72 + [0, 2, 4, 5, 7, 9, 11][tier - 2], gain: 1 }]); else SFX.push([t + 0.14, 'fanfare', { root: [0, 0, 0, 0, 0, 72, 74, 76][tier], gain: 1 }]); SFX.push([t + 0.1, 'sparkle', { gain: 0.5 }]); }
// collisions: ticks for small ones, bonks for big ones (pitch + level from the speed)
{ let last = -1; for (const e of BUMPS) { if (e.v < 400 || e.t >= SIM.summonAt || e.t < (LAND ? LAND.t + 0.05 : 0)) continue; const t = vid(e.t); if (t - last < 0.07) continue; last = t; const k = clamp((e.v - 400) / 1400);
  if (e.tier <= 3) SFX.push([t, 'tick', { f: 650 + e.v * 0.35 - e.tier * 60, gain: 0.025 + 0.05 * k, pan: pan(e.x) }]); else SFX.push([t, 'bonk', { f: 320 - e.tier * 24 + e.v * 0.04, gain: 0.04 + 0.1 * k, pan: pan(e.x) }]); } }
for (const n of NEARS) SFX.push([vid(n.t), 'chime', { notes: [86, 81], gap: 0.07, gain: 0.22 }]);
// the summon: a riser, a heartbeat, shimmer; then silence; then the reveal
SFX.push([TS, 'whoosh', { dur: 0.5, f: 300, f2: 1800, gain: 0.25 }], [TS, 'riser', { dur: VD - 0.35 - TS, gain: 0.26 }], [TS + 0.3, 'heartbeat', { n: 4, gap: (VD - 0.6 - TS) / 4, gain: 0.4 }], [TS + 0.6, 'shimmer', { dur: 1.5, gain: 1 }], [TS + 2.2, 'shimmer', { dur: 1.5, gain: 1.2 }]);
SFX.push([VD, 'impact', { gain: 0.55 }], [VD, 'boom', { gain: 0.32 }], [VD, 'gong', { f: 98, gain: 0.25 }], [VD + 0.05, 'reveal', { root: 62, gain: 1 }], [VD + 0.1, 'sparkle', { gain: 1 }]);
SFX.push([VD + 1.1, 'wingflap', { n: 2, gap: 0.22, gain: 0.3 }], [VD + 1.6, 'bell', { f: 1568, gain: 0.45 }], [VD + 1.62, 'shimmer', { dur: 0.5, gain: 0.8 }]);
SFX.push([PT, 'roar', { dur: 1.1, gain: 1 }], [PT, 'boom', { gain: 0.2 }], [PT, 'whoosh', { dur: 0.5, gain: 0.25 }], [PT + 0.2, 'chime', { notes: [86, 90, 93, 98], gap: 0.08, gain: 0.9 }]);
SFX.push([VD + 3.7, 'wingflap', { n: 1, gain: 0.5 }], [VD + 3.75, 'impact', { gain: 0.18 }]);
{ let last = -1; const r = rng(55); for (const h of HOPS) { const t = vid(h.t); if (t >= TB || t - last < 0.09) continue; last = t; SFX.push([t, 'plip', { f: 1100 + r() * 500, gain: 0.025 }]); } }
// the end: everything bursts, a pickup back into the start
SFX.push([TB - 0.3, 'whoosh', { dur: 0.35, gain: 0.3 }], [TB, 'shatter', {}], [TB, 'sparkle', { gain: 0.8 }]);
[0, 2, 4, 7, 9].forEach((n, i) => SFX.push([TB + i * 0.035, 'mpop', { f: hz(86 + n), gain: 0.16, pan: (i - 2) * 0.25 }]));
SFX.push([58.95, 'chime', { notes: [79, 84, 88], gap: 0.14, gain: 0.5 }]);

export default {
  slug: 'creature-merge',
  bg: '#0b1428', vignette: 0.22, grain: 0, noFadeIn: true, endCard: false,
  coverPlain: true, cover: PT + 0.35,
  music: {
    style: 'chip', root: 60, scale: 'major', prog: [0, 4, 5, 3], bpm: 120, level: 0.88, attack: 0.03, end: false,
    sections: [
      { from: 0, to: 2, prog: [0], drums: 0, arp: 0.6, bass: 0.5, pad: 1 },                       // the hook
      { from: 2, to: 16, drumsFrom: 2, pad: 1 },                                                     // playful
      { from: 16, to: 28, pad: 1, lead: 1 },                                                         // + the tune
      { from: 28, to: 40, hats16: true, pad: 1, lead: 1, melodySeed: 17 },                           // a new phrase
      { from: 40, to: TS, hats16: true, pad: 1.1, lead: 1.1, drums: 1.1, shift: 2 },                 // a key lift
      { from: TS, to: VD - 0.35, prog: [5, 3], arp: 0.45, bass: 0, drums: 0, pad: 1.7, shift: 2 },    // the summon: stripped
      { from: VD, to: TB + 0.05, prog: [0, 3, 4, 0], hats16: true, drums: 1.2, pad: 1.3, lead: 1.4, shift: 2 },   // the payoff
      { from: TB + 0.2, to: TB + 0.3, prog: [0], arp: 0, bass: 0, drums: 0, pad: 0.8 },              // a soft chord home
    ],
    dyn: [[TS, 0.85, 0.3], [VD - 0.36, 0.0001, 0.03], [VD - 0.02, 1, 0.01], [TB, 0.6, 0.15]],
    ceiling: -5.5, outFade: [59.35, 59.97],                                                         // true-peak headroom; a silent seam
  },
  sfx: SFX,
  shots: [{ min: 60, tail: 0, tr: 'cut', noSubs: true, draw: (c, t) => draw(c, t) }],
  // for checking: the beats on the video clock
  beats: { firstTier: FIRST.map(x => x == null ? null : +x.toFixed(2)), land: TL, summon: TS, dragon: VD, pulse: PT, burst: TB, heroIsDragon: HERO_IS_DRAGON, nears: NEARS.length, merges: MERGES.length },
};
