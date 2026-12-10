// Creature merge reel #1 "egg -> dragon" (60 s loop, no voice, no text). Our own take on the viral Suika-style merge
// videos (reference: Downloads/yooo.mp4, the samurai flask): ORIGINAL pixel-art creatures (creaturekit.mjs) fall from a
// swaying portal into a cracked glass egg; two of a kind merge into the next. 8 tiers: egg, peeking egg, hatchling,
// pup, kid, teen, drake, golden-crowned dragon.
// Beats: tier 7 first at ~21 s; the second tier 7 at ~50.2 s starts the SUMMON (spawning stops, the two drakes glow
// and are pulled together in slow motion while the music drops out and a riser builds); the DRAGON lands at ~51.9 s
// (flash, shake, shockwave, sunburst, roar, the music comes back on the beat); it hovers while the others hop and cheer
// below; at 58.6 s
// everything bursts into pixels and the egg is empty from ~59.3 s - the same frame as 0 s, so the reel loops.
// The physics (mergesim.mjs) is deterministic (soft gravity, bouncy): seed 44 was picked by a search for those timings.
// v2 (user: merge sound too basic, more bounce, better animation): layered merge sound, pad + catchy lead in the music;
// squash & stretch on every bump, breathing, falling stretch; faces react (O O falling, > < after a hard bump, ^ ^
// when born); merges suck the two parents in, then the child pops out elastic with a white flash; drifting clouds,
// shooting stars.
// Sound: chiptune (audio.mjs style 'chip' with pad + lead), a water-drop plip per drop, a layered merge sound pitched by
// tier (+ combo steps) in the music's key and panned by position, a chip level-up for each new tier, bonks for bumps.
// Build: node make.mjs --reel=merge1 --fps=60
import { W, H, clamp, lerp, seg, ease, rng } from '../engine.mjs';
import { simulate, bodiesAt, portalX, RADII, EGG, PORTAL, eggPt } from '../mergesim.mjs';
import { PXL, AW, SPEC, tierCols, sprite, icon, silhouette, drawSprite, world, fxLayer, blit, STARS, QMARK } from '../creaturekit.mjs';

const TAU = Math.PI * 2;
// ---------------------------------------------------------------- the game and its clock
const SIM = simulate({ seed: 44, every: 0.24, p2: 0.18, tEnd: 60, rec: 120, g: 950, e: 0.45, ew: 0.52, mu: 0.1 });   // v2 physics, pinned
if (SIM.dragonAt == null) throw new Error('merge sim: no dragon (seed/params changed?)');
const TS = SIM.summonAt, TD = SIM.dragonAt, K = 0.35;             // the summon is played at 0.35x
const VD = TS + (TD - TS) / K, SHIFT = VD - TD;                      // the dragon's moment on the video
const TB = 58.6;                                                     // everything bursts
const tau = T => T < TS ? T : T < VD ? TS + (T - TS) * K : T - SHIFT; // video time -> sim time
const vid = s => s < TS ? s : s < TD ? TS + (s - TS) / K : s + SHIFT; // sim time -> video time
const EV = SIM.events, MERGES = EV.filter(e => e.type === 'merge'), DROPS = EV.filter(e => e.type === 'drop');
const FIRST = SIM.firstAt.map(s => s == null ? null : vid(s));      // when each tier first appears (video time)
const DRAGON = MERGES.find(e => e.tier === 8);

// ---------------------------------------------------------------- drawing
let FXB = null, FXF = null;                                          // pixel FX behind / in front of the creatures (made in the page)
const GOLD = '#f4c542', GOLDL = '#ffe58a';
let burstList = null;
const AT = n => n * PXL;                                             // art px -> logical px

const POP_IN = 0.07;                                                 // a merged child appears after its parents are sucked in
function drawBody(c, b, s, jx = 0, jy = 0) {
  const age = s - b.born, tier = b.tier, ha = s - b.hitT;
  if (b.merged && age < POP_IN) return;
  // the face
  let eyes = 'open';
  if (b.merged && age < 0.5) eyes = tier === 8 ? 'roar' : 'joy';
  else if (tier === 8 && age < 1.8) eyes = 'roar';
  else if (b.hitV > 420 && ha >= 0 && ha < 0.3) eyes = 'hurt';
  else if (b.vy > 420 && tier < 8) eyes = 'wow';
  else if (((s + b.id * 0.618) % 3.3) < 0.11) eyes = 'blink';
  const wf = tier >= 5 ? Math.floor(s / (tier === 8 ? 0.3 : 0.17) + b.id) % 2 : 0;
  // size: growing collider x an elastic pop when born (merged) / a quick scale-in when it drops out of the portal
  let pop = 1;
  if (b.merged) pop = 0.35 + 0.65 * ease.elastic(clamp((age - POP_IN) / 0.4));
  else if (age < 0.12) pop = 0.4 + 0.6 * ease.out(age / 0.12);
  const sc = (b.r / RADII[tier - 1]) * pop;
  // squash & stretch: a damped wobble after every bump, a stretch while falling fast, gentle breathing
  let sx = 1, sy = 1;
  if (ha >= 0 && ha < 0.5) { const k = clamp((b.hitV - 120) / 700) * Math.exp(-ha * 11) * Math.cos(ha * 30); sx += 0.26 * k; sy -= 0.26 * k; }
  if (b.vy > 150) { const k = clamp((b.vy - 150) / 1100) * 0.14; sy += k; sx -= k * 0.6; }
  const br = (tier === 8 ? 0.035 : 0.022) * Math.sin(TAU * (s / (tier === 8 ? 1.6 : 1.3) + b.id * 0.37)); sy += br; sx -= br;
  const bob = tier === 8 && age > 1 ? Math.sin(TAU * s / 1.6) * 4 : 0;
  const white = b.merged ? 1 - clamp((age - POP_IN) / 0.09) : 0;
  drawSprite(c, sprite(tier, eyes, wf), b.x + jx, b.y + jy + bob, sc, b.id % 2 === 1, 1, sx, sy, b.r * 0.95, white);
}
// the two parents of a merge being sucked into the meeting point (white-hot), before the child pops out
function ghosts(c, s) {
  for (const e of MERGES) {
    const a = s - e.t; if (a < 0 || a >= POP_IN) continue;
    const k = ease.in(a / POP_IN), sp = sprite(e.tier - 1, 'joy', 0), sc = 1 - 0.45 * k;
    for (const [px, py, id] of [[e.ax, e.ay, e.aid], [e.bx, e.by, e.bid]]) drawSprite(c, sp, lerp(px, e.x, k), lerp(py, e.y, k), sc, id % 2 === 1, 1, 1 + 0.15 * k, 1 - 0.15 * k, 0, 0.3 + 0.7 * k);
  }
}
// a few art pixels in a plus shape (a twinkle)
function star(L, x, y, col, big) { L.px(x, y, col); if (big) { L.px(x - 3, y, col); L.px(x + 3, y, col); L.px(x, y - 3, col); L.px(x, y + 3, col); } }

function portal(L, T, s) {
  let open = 1, x = portalX(s);
  if (T >= TS) { open = 1 - ease.inOut(seg(T, TS, TS + 0.45)); x = portalX(TS); }
  if (T >= 59.2) { open = ease.back(seg(T, 59.2, 59.75)); x = portalX(T); }
  if (open <= 0.01) return;
  const g = L.g, cx = x / PXL, cy = PORTAL.y / PXL, rx = 11 * open, ry = 3.6 * open;
  g.fillStyle = '#0b1428'; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.fill();
  g.strokeStyle = '#2a9d8f'; g.lineWidth = 1; g.beginPath(); g.ellipse(cx, cy, Math.max(0.5, rx - 1.5), Math.max(0.5, ry - 0.8), 0, 0, TAU); g.stroke();
  const cols = ['#69c6b8', '#f4a940', '#ef6f5e', '#c9a8f0'];
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + TAU * T / 2, px = cx + Math.cos(a) * rx, py = cy + Math.sin(a) * ry; g.fillStyle = cols[i % 4]; g.fillRect(Math.round(px), Math.round(py), 1, 1); }
  // a spark where each egg pops out
  for (const e of DROPS) { const a = s - e.t; if (a < 0 || a > 0.18) continue; for (let k = 0; k < 4; k++) { const an = k * TAU / 4 + 0.6, d = 2 + a * 30; g.fillStyle = '#fbf6ea'; g.fillRect(Math.round(e.x / PXL + Math.cos(an) * d), Math.round(cy + 1 + Math.sin(an) * d * 0.6), 1, 1); } }
}

function draw(c, T) {
  FXB ||= fxLayer(); FXF ||= fxLayer();
  const s = tau(T), Wd = world();
  const list = T < TB ? bodiesAt(SIM, s).sort((a, b) => b.tier - a.tier || a.id - b.id) : [];
  const dragon = list.find(b => b.tier === 8);
  // screen shake (in whole art pixels so the pixel grid stays crisp)
  let sx = 0, sy = 0;
  if (T >= VD && T < VD + 0.75) { const k = 1 - (T - VD) / 0.75, a = 8 * k * k; sx = Math.sin(T * 91) * a; sy = Math.cos(T * 73) * a; }
  if (T >= TB && T < TB + 0.35) { const a = 5 * (1 - (T - TB) / 0.35); sx += Math.sin(T * 97) * a; sy += Math.cos(T * 71) * a; }
  c.save(); c.translate(Math.round(sx / PXL) * PXL, Math.round(sy / PXL) * PXL);
  blit(c, Wd.bg);

  // ---- behind the creatures: twinkling stars, fireflies, the portal, the dragon's sunburst
  FXB.clear(); const gb = FXB.g;
  STARS.forEach(([x, y, b], i) => { if (b < 0.45) return; const per = 60 / (6 + (i % 7) * 2), v = Math.sin(TAU * (T / per + b * 7)); if (v > 0.55) { gb.fillStyle = v > 0.9 ? '#ffffff' : '#c4cbd7'; gb.fillRect(x, y, 1, 1); } });
  for (let i = 0; i < 10; i++) {
    const side = i % 2 ? 1 : -1, x0 = 90 + side * (76 + (i % 3) * 5), y0 = 70 + i * 17;
    const x = x0 + 4 * Math.sin(TAU * T / (60 / 7) + i), y = y0 + 3 * Math.sin(TAU * T / (60 / 9) + i * 2), v = Math.sin(TAU * T / (60 / 12) + i * 1.3);
    if (v > -0.2) { gb.globalAlpha = 0.5 + 0.5 * v; gb.fillStyle = '#fbd08c'; gb.fillRect(Math.round(x), Math.round(y), 1, 1); gb.globalAlpha = 1; }
  }
  // drifting clouds (one lap per minute, so the loop is seamless) and a shooting star every 7.5 s
  for (const [x0, y0, w, sp] of [[20, 24, 26, 1], [110, 46, 34, 1], [70, 14, 20, 2]]) {
    const L = AW + 80, x = ((x0 + T * sp * L / 60) % L) - 40;
    gb.globalAlpha = 0.55; gb.fillStyle = '#2a3d63';
    for (const [dx, dy, rx, ry] of [[0, 0, w * 0.5, 4], [-w * 0.28, 2, w * 0.3, 3], [w * 0.3, 2, w * 0.3, 3], [w * 0.05, -3, w * 0.25, 3]]) { gb.beginPath(); gb.ellipse(Math.round(x + dx), Math.round(y0 + dy), rx, ry, 0, 0, TAU); gb.fill(); }
    gb.globalAlpha = 1;
  }
  for (let j = 0; j < 8; j++) {
    const a = T - (j * 7.5 + 2.3); if (a < 0 || a > 0.55) continue;
    const r = rng(300 + j), x0 = 20 + r() * 120, y0 = 10 + r() * 50, dir = r() < 0.5 ? 1 : -1, hx = x0 + dir * a * 90, hy = y0 + a * 45;
    for (let k = 0; k < 7; k++) { gb.globalAlpha = (1 - k / 7) * (1 - a / 0.55); gb.fillStyle = k ? '#c4cbd7' : '#ffffff'; gb.fillRect(Math.round(hx - dir * k * 2), Math.round(hy - k), 1, 1); }
    gb.globalAlpha = 1;
  }
  portal(FXB, T, s);
  const sunK = dragon ? ease.out(seg(T, VD, VD + 0.4)) * (1 - seg(T, TB - 0.1, TB + 0.1)) : 0;
  if (sunK > 0) {
    const cx = dragon.x / PXL, cy = dragon.y / PXL;
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * TAU + s * 0.25, w = 0.1, L = 100;
      gb.globalAlpha = sunK * (i % 2 ? 0.16 : 0.26); gb.fillStyle = i % 2 ? GOLDL : GOLD;
      gb.beginPath(); gb.moveTo(cx, cy); gb.lineTo(cx + Math.cos(a - w) * L, cy + Math.sin(a - w) * L); gb.lineTo(cx + Math.cos(a + w) * L, cy + Math.sin(a + w) * L); gb.closePath(); gb.fill();
    }
    gb.globalAlpha = 1;
  }
  blit(c, FXB.cv);
  blit(c, Wd.nestBack);

  // ---- the glass: a faint tint inside, brighter at the bottom
  c.save(); c.beginPath(); for (let i = 0; i <= 96; i++) { const [x, y] = eggPt(i / 96 * TAU); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.closePath();
  const tg = c.createLinearGradient(0, EGG.cy - EGG.B, 0, EGG.cy + EGG.B); tg.addColorStop(0, 'rgba(191,230,242,0.04)'); tg.addColorStop(1, 'rgba(105,198,184,0.13)');
  c.fillStyle = tg; c.fill(); c.restore();

  // ---- the creatures (during the summon: the scene darkens, the two drakes glow and shake on top)
  const summon = T >= TS && T < VD;
  for (const b of list) if (!(summon && b.tier === 7)) drawBody(c, b, s);
  ghosts(c, s);
  if (summon) {
    const k = ease.out(seg(T, TS, TS + 0.35));
    c.fillStyle = `rgba(5,8,20,${0.55 * k})`; c.fillRect(-20, -20, W + 40, H + 40);
    const pulse = 0.6 + 0.4 * Math.sin(T * 26);
    for (const b of list.filter(q => q.tier === 7)) {
      c.save(); c.globalCompositeOperation = 'lighter';
      const gr = c.createRadialGradient(b.x, b.y, b.r * 0.3, b.x, b.y, b.r * 1.9); gr.addColorStop(0, `rgba(255,200,80,${0.55 * k * pulse})`); gr.addColorStop(1, 'rgba(255,120,40,0)');
      c.fillStyle = gr; c.fillRect(b.x - b.r * 2, b.y - b.r * 2, b.r * 4, b.r * 4); c.restore();
      const j = 1.5 + 2.5 * seg(T, TS, VD); drawBody(c, b, s, Math.round(Math.sin(T * 83 + b.id) * j), Math.round(Math.cos(T * 67 + b.id) * j));
    }
  }

  // ---- in front: merge bursts, the summon's energy, the dragon's confetti and rings, the final burst
  FXF.clear();
  MERGES.forEach((e, i) => {
    const a = s - e.t; if (a < 0 || a > 0.65 || e.tier === 8) return;
    const r = rng(i * 13 + 1), cols = [...tierCols(e.tier), '#ffffff'], n = 6 + e.tier * 2, R0 = RADII[e.tier - 1];
    for (let k = 0; k < n; k++) {
      const an = r() * TAU, sp = (60 + r() * 170) * (0.7 + e.tier * 0.08), life = 0.3 + r() * 0.3, col = cols[Math.floor(r() * cols.length)];
      if (a < life) FXF.px(e.x + Math.cos(an) * (R0 * 0.6 + sp * a), e.y + Math.sin(an) * (R0 * 0.6 + sp * a) + 260 * a * a, col, a < 0.12 && e.tier >= 6 ? 2 : 1);
    }
    if (a < 0.22) { const rr = R0 * (0.9 + a * 5); for (let k = 0; k < 22; k++) FXF.px(e.x + Math.cos(k / 22 * TAU) * rr, e.y + Math.sin(k / 22 * TAU) * rr, '#ffffff'); }
    if (FIRST[e.tier] != null && Math.abs(SIM.firstAt[e.tier] - e.t) < 1e-6 && a < 0.6) {      // a brand new tier: gold twinkles
      for (let k = 0; k < 6; k++) { const an = k / 6 * TAU + a * 2, d = R0 * 1.5 + a * 40; if (Math.sin(a * 40 + k) > -0.3) star(FXF, e.x + Math.cos(an) * d, e.y + Math.sin(an) * d, GOLDL, true); }
    }
  });
  if (summon) {
    const sev = list.filter(q => q.tier === 7);
    if (sev.length >= 2) { const mx = (sev[0].x + sev[1].x) / 2, my = (sev[0].y + sev[1].y) / 2;
      for (let k = 0; k < 26; k++) { const ph = (k / 26 + (T - TS) * 1.3) % 1, d = (1 - ph) * 170, an = k * 2.4 + ph * 3; FXF.px(mx + Math.cos(an) * d, my + Math.sin(an) * d, k % 3 ? GOLDL : '#ffffff', ph > 0.7 ? 1 : 1); } }
  }
  if (T >= VD && T < TB) {
    const a = T - VD, D = DRAGON, r = rng(999);
    for (let k = 0; k < 90; k++) {
      const an = r() * TAU, sp = 120 + r() * 330, life = 0.9 + r() * 0.8, col = [GOLD, GOLDL, '#2fbf71', '#8ee8b4', '#ffffff', '#e0483e'][Math.floor(r() * 6)];
      if (a < life) FXF.px(D.x + Math.cos(an) * sp * a, D.y + Math.sin(an) * sp * a + 380 * a * a, col, a < 0.3 ? 2 : 1);
    }
    for (const [d0, v, col] of [[30, 760, '#ffffff'], [10, 600, GOLDL]]) { const rr = d0 + a * v; if (a < 0.55) for (let k = 0; k < 56; k++) FXF.px(D.x + Math.cos(k / 56 * TAU) * rr, D.y + Math.sin(k / 56 * TAU) * rr, col, 2); }
    if (dragon) for (let k = 0; k < 12; k++) { const an = s * 0.9 + k / 12 * TAU, d = 150 + 10 * Math.sin(s * 3 + k); if (Math.sin(T * 9 + k * 1.7) > -0.2) star(FXF, dragon.x + Math.cos(an) * d, dragon.y + Math.sin(an) * d * 0.95, k % 2 ? GOLDL : '#ffffff', k % 3 === 0); }
  }
  if (T >= TB && T < TB + 1) {
    burstList ||= bodiesAt(SIM, tau(TB) - 1e-4);
    const a = T - TB;
    burstList.forEach((b, i) => {
      const r = rng(5000 + b.id), cols = [...tierCols(b.tier), '#ffffff'], n = b.tier === 8 ? 150 : 6 + b.tier * 3, out = Math.atan2(b.y - EGG.cy, b.x - EGG.cx);
      for (let k = 0; k < n; k++) {
        const an = b.tier === 8 ? r() * TAU : out + (r() - 0.5) * 2.6, sp = b.tier === 8 ? 100 + r() * 460 : 80 + r() * 260, life = 0.35 + r() * 0.45, d0 = r() * b.r * 0.8;
        if (a < life) FXF.px(b.x + Math.cos(an) * (d0 + sp * a), b.y + Math.sin(an) * (d0 + sp * a) + 300 * a * a, cols[Math.floor(r() * cols.length)], b.tier === 8 && a < 0.2 ? 2 : 1);
      }
    });
    const D = burstList.find(b => b.tier === 8); if (D && a < 0.4) { const rr = 40 + a * 900; for (let k = 0; k < 60; k++) FXF.px(D.x + Math.cos(k / 60 * TAU) * rr, D.y + Math.sin(k / 60 * TAU) * rr, '#ffffff', 2); }
  }
  blit(c, FXF.cv);

  // ---- the glass rim over everything inside, the front of the nest, a shine
  blit(c, Wd.rim); blit(c, Wd.nestFront); blit(c, Wd.shine, 0.35);
  c.restore();

  ladder(c, T);
  // flashes
  const fl = Math.max(T >= VD ? 1 - (T - VD) / 0.45 : 0, T >= TB ? 0.55 * (1 - (T - TB) / 0.3) : 0);
  if (fl > 0) { c.fillStyle = `rgba(255,250,235,${clamp(fl)})`; c.fillRect(0, 0, W, H); }
}

// ---------------------------------------------------------------- the level ladder (8 slots under the egg)
function ladder(c, T) {
  const reset = seg(T, TB, TB + 0.5);
  for (let i = 0; i < 8; i++) {
    const tier = i + 1, x = AT(23 + i * 17), y = AT(256), S = AT(15), u = FIRST[tier];
    const got = u != null && T >= u ? 1 - reset : 0, a = u != null ? T - u : -1;
    const pop = got && a < 0.35 ? 1 + 0.45 * (1 - ease.out(a / 0.35)) : 1;
    c.save(); c.translate(x + S / 2, y + S / 2); c.scale(pop, pop);
    c.fillStyle = 'rgba(11,20,40,0.88)'; c.fillRect(-S / 2, -S / 2, S, S);
    let border = '#2a3d63';
    if (got > 0.5) border = SPEC[tier].body;
    else if (tier === 8) border = Math.sin(T * 5) > 0 ? GOLD : '#8a6a20';
    c.fillStyle = border; for (const [bx, by, bw, bh] of [[-S / 2, -S / 2, S, PXL], [-S / 2, S / 2 - PXL, S, PXL], [-S / 2, -S / 2, PXL, S], [S / 2 - PXL, -S / 2, PXL, S]]) c.fillRect(bx, by, bw, bh);
    const ic = icon(tier), w = ic.cv.width * PXL, h = ic.cv.height * PXL;
    c.imageSmoothingEnabled = false;
    const ox = Math.round((-w / 2) / PXL) * PXL, oy = Math.round((-h / 2) / PXL) * PXL;
    if (got < 1) { c.globalAlpha = 1; c.drawImage(silhouette(ic), ox, oy, w, h); const qc = tier === 8 ? GOLDL : '#c4cbd7'; c.fillStyle = qc; QMARK.forEach((row, ry) => [...row].forEach((v, rx) => { if (v === '1') c.fillRect(AT(rx - 1) - PXL / 2, AT(ry - 2.5), PXL, PXL); })); }
    if (got > 0) { c.globalAlpha = got; c.drawImage(ic.cv, ox, oy, w, h); c.globalAlpha = 1; }
    if (got && a < 0.25) { c.fillStyle = `rgba(255,255,255,${1 - a / 0.25})`; c.fillRect(-S / 2, -S / 2, S, S); }
    c.restore();
  }
}

// ---------------------------------------------------------------- sound
const hz = n => 440 * Math.pow(2, (n - 69) / 12);
const PENT = [0, 2, 4, 7, 9], note = i => 72 + PENT[i % 5] + 12 * Math.floor(i / 5);
const pan = x => clamp((x - EGG.cx) / EGG.A, -1, 1) * 0.6;
const SFX = [];
for (const e of DROPS) SFX.push([vid(e.t), 'plip', { f: e.tier === 1 ? 950 : 700, gain: 0.05, pan: pan(e.x) }]);
for (const e of MERGES) if (e.tier < 8) SFX.push([vid(e.t) + POP_IN * 0.6, 'merge', { f: hz(note(Math.min(11, e.tier - 2 + e.chain))), tier: e.tier, chain: e.chain, gain: 0.26 + 0.03 * e.tier, pan: pan(e.x) }]);
for (let tier = 3; tier <= 7; tier++) { const t = FIRST[tier]; if (t == null) continue; SFX.push([t + 0.12, 'levelup', { root: 72 + [0, 2, 4, 5, 7, 9, 11][tier - 2], gain: 1 }], [t + 0.1, 'sparkle', { gain: 0.5 }]); }
{ let last = -1; for (const e of EV) { if (e.type !== 'bump' || e.v < 420 || e.t >= TS) continue; const t = vid(e.t); if (t - last < 0.11) continue; last = t; SFX.push([t, 'bonk', { f: 300 - e.tier * 25, gain: 0.03 + 0.09 * clamp((e.v - 400) / 1600), pan: pan(e.x) }]); } }
SFX.push([TS, 'riser', { dur: VD - TS, gain: 0.22 }], [TS, 'heartbeat', { n: 3, gap: (VD - TS) / 3, gain: 0.35 }]);
SFX.push([VD, 'impact', { gain: 0.5 }], [VD, 'boom', { gain: 0.3 }], [VD, 'gong', { f: 98, gain: 0.3 }], [VD + 0.12, 'growl', { dur: 1.4 }], [VD + 0.3, 'chime', { notes: [84, 88, 91, 96], gap: 0.08, gain: 1.1 }], [VD + 0.25, 'sparkle', { gain: 1 }]);
SFX.push([TB - 0.3, 'whoosh', { dur: 0.35, gain: 0.3 }], [TB, 'shatter', {}], [TB, 'sparkle', { gain: 0.8 }]);
[0, 2, 4, 7, 9].forEach((n, i) => SFX.push([TB + i * 0.035, 'mpop', { f: hz(84 + n), gain: 0.16, pan: (i - 2) * 0.25 }]));

export default {
  slug: 'creature-merge',
  bg: '#0b1428', vignette: 0.22, grain: 0, noFadeIn: true, endCard: false,
  coverPlain: true, cover: VD + 1.4,
  music: {
    style: 'chip', root: 60, scale: 'major', prog: [0, 4, 5, 3], bpm: 120, level: 0.95, attack: 0.03, end: false,
    sections: [{ from: 0, to: 16, drumsFrom: 1, pad: 1 }, { from: 16, to: 32, pad: 1, lead: 1 }, { from: 32, to: TS, hats16: true, pad: 1, lead: 1 }, { from: VD, to: TB + 0.05, prog: [3, 4, 0, 0], hats16: true, drums: 1.15, pad: 1.3, lead: 1.4 }],
    dyn: [[TB, 0.0001, 0.12]],
  },
  sfx: SFX,
  shots: [{ min: 60, tail: 0, tr: 'cut', noSubs: true, draw: (c, t) => draw(c, t) }],
  // for checking: the beats on the video clock
  beats: { firstTier7: FIRST[7], summon: TS, dragon: VD, burst: TB },
};
