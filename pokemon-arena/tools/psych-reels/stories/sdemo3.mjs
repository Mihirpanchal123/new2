// DEMO 3/5 · लाइनअप + पोल: a story-type riddle animation demo (~20 s, no voice). A police suspect lineup: the lights clank
// on, a spotlight whip-pans to each suspect (each one's alibi + a hidden clue), an Instagram-style poll sticker, then
// Chacha turns to camera: "the poll is wrong, the clue is in the shoes" → comment CTA. Loops back into the dark lineup.
// Clues: Bunty has a coin peeking from his pocket; Pappu says he was in the field since morning but his shoes are clean.
// Make it:  node make.mjs --reel=demo3
import { W, H, clamp, lerp, seg, ease, rng, rr, ell, circ, poly, glow, cel, S, lin, rad, rgba, BASE } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { FONT } from '../engine.mjs';
import { CAST, dude, htag, stamp, txt, EN, NAV, GOLD, RED, GRN, PAPER } from '../castkit.mjs';

// ---------------------------------------------------------------- timing
const T = {
  clank: 0.3, on: 1.0, hook1: 0.62, hook2: 1.0,
  A: 1.8, B: 4.4, C: 7.0, wide: 9.6,
  poll: 10.1, tap: 11.4, bars: 11.55, barsEnd: 13.5, pollOut: 15.6,
  end: 16.0, e1: 16.35, e2: 17.15, ring: 17.55, cta: 18.4, loop: 19.6, total: 20,
};
const E2 = (t, a, b) => ease.inOut(seg(t, a, b));
const POP = (t, a, d = 0.35) => ease.back(seg(t, a, a + d));

// ---------------------------------------------------------------- the people (feet on the lineup floor)
const FLOOR = 640, SC = 1.55;
const BUNTY = { ...CAST.bunty, pockets: false };
const PAPPU = { ...CAST.pappu, mud: false };          // the lie: "in the field since morning" ... with spotless shoes
const DINKY = CAST.dinky;
const SUS = [
  { key: 'A', x: 140, P: BUNTY, name: 'बंटी', line: 'मैं तो सो रहा था!', at: T.A, expr: 'nervous' },
  { key: 'B', x: 270, P: PAPPU, name: 'पप्पू', line: ['मैं खेत में था,', 'सुबह से!'], at: T.B, expr: 'sure' },
  { key: 'C', x: 400, P: DINKY, name: 'डिंकी', line: ['मैंने तो फ़ोटो', 'खींची बस!'], at: T.C, expr: 'grin' },
];

// ---------------------------------------------------------------- the camera: world (= screen at x 270, y 480, z 1)
function camAt(t) {
  const wide = { x: 270, y: 480, z: 1 };
  const on = s => ({ x: s.x, y: 500, z: 1.75 });
  const keys = [[0, { x: 270, y: 470, z: 1.06 }], [T.on, { x: 270, y: 480, z: 1 }], [T.A - 0.05, wide]];
  for (const s of SUS) { keys.push([s.at, on(s)]); keys.push([s.at + 2.35, { ...on(s), z: 1.85 }]); }
  keys.push([T.wide + 0.35, { x: 270, y: 470, z: 1.02 }]);
  keys.push([T.end, { x: 270, y: 480, z: 1 }]);
  keys.push([T.ring, { x: 270, y: 520, z: 1.12 }]);
  keys.push([T.loop, { x: 270, y: 515, z: 1.12 }]);
  keys.push([T.total, { x: 270, y: 470, z: 1.06 }]);
  let i = 0; while (i + 1 < keys.length && t >= keys[i + 1][0]) i++;
  if (i + 1 >= keys.length) return keys[keys.length - 1][1];
  const [ta, A] = keys[i], [tb, B] = keys[i + 1];
  // whip pans: the moves onto a suspect take 0.28 s (a fast ease), the rest drift slowly
  const whip = SUS.some(s => Math.abs(tb - s.at) < 1e-6) || Math.abs(tb - (T.wide + 0.35)) < 1e-6;
  const k = whip ? ease.inOut(seg(t, tb - 0.28, tb)) : E2(t, ta, tb);
  return { x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), whip: whip ? Math.sin(Math.PI * seg(t, tb - 0.28, tb)) * Math.sign(B.x - A.x || 1) : 0 };
}
const toScreen = (cm, x, y) => [W / 2 + (x - cm.x) * cm.z, H / 2 + (y - cm.y) * cm.z];

// impacts: a short decaying shake
function shakeAt(t) {
  let a = 0;
  for (const [t0, amp] of [[T.hook1, 7], [T.A, 5], [T.B, 5], [T.C, 5], [T.e2, 5], [T.tap, 3]]) { const d = t - t0; if (d >= 0 && d < 0.35) a = Math.max(a, amp * (1 - d / 0.35)); }
  return [Math.sin(t * 91) * a, Math.cos(t * 77) * a];
}

// ---------------------------------------------------------------- lights: off at t 0, a flicker, on
function lightK(t) {
  if (t < T.clank + 0.05) return 0;
  if (t < T.on) { const pat = [1, 0, 0.9, 0.15, 1, 0.5, 1, 0.8]; return pat[Math.floor((t - T.clank) / ((T.on - T.clank) / pat.length)) % pat.length]; }
  if (t > T.loop) return 1 - E2(t, T.loop, T.total);   // the loop: back to the dark lineup of frame 0
  return 1;
}

// ---------------------------------------------------------------- the set (world coords)
function wall(c, t, lk) {
  c.fillStyle = lin(c, 0, -200, 0, FLOOR, [[0, '#3c4760'], [1, '#6a7894']]); c.fillRect(-400, -300, W + 800, FLOOR + 300);
  // the height chart: a line every 10 cm, labels every 20
  const yOf = cm => FLOOR - cm * 1.45;
  c.save(); c.textBaseline = 'middle';
  for (let cm = 60; cm <= 200; cm += 10) {
    const y = yOf(cm), big = cm % 20 === 0;
    c.strokeStyle = `rgba(235,240,250,${big ? 0.55 : 0.25})`; c.lineWidth = big ? 2.2 : 1.2;
    c.beginPath(); c.moveTo(-200, y); c.lineTo(W + 200, y); c.stroke();
    if (big) { c.font = `900 15px ${EN}`; c.fillStyle = 'rgba(240,244,252,0.8)'; c.textAlign = 'left'; c.fillText(String(cm), 8, y - 9); c.textAlign = 'right'; c.fillText(String(cm), W - 8, y - 9); }
  }
  c.restore();
  // the ceiling tubes
  for (const x of [90, 270, 450]) {
    rr(c, x - 70, -38, 140, 12, 6); c.fillStyle = lk > 0.5 ? '#f4f8ff' : '#6a7080'; c.fill();
    if (lk > 0) glow(c, x, -30, 220, '#dfe9ff', 0.35 * lk);
  }
  // the placards above the heads
  for (const s of SUS) {
    c.save(); c.translate(s.x, 378);
    c.strokeStyle = '#2a2a30'; c.lineWidth = 2; c.beginPath(); c.moveTo(-18, -26); c.lineTo(0, -44); c.lineTo(18, -26); c.stroke();
    cel(c, () => rr(c, -30, -27, 60, 50, 6), '#16181f', '#0b0c10', [0, 2], 2.4);
    c.font = `900 34px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s.key, 0, 0);
    c.restore();
  }
}
function floor(c) {
  c.fillStyle = lin(c, 0, FLOOR, 0, H + 200, [[0, '#2c2f3c'], [1, '#14161e']]); c.fillRect(-400, FLOOR, W + 800, H + 400);
  c.strokeStyle = 'rgba(255,255,255,0.06)'; c.lineWidth = 1.5;
  for (let i = -8; i <= 16; i++) { c.beginPath(); c.moveTo(270 + (i - 4) * 40, FLOOR); c.lineTo(270 + (i - 4) * 140, H + 300); c.stroke(); }
  for (let y = FLOOR + 30, g = 30; y < H + 300; g *= 1.35, y += g) { c.beginPath(); c.moveTo(-400, y); c.lineTo(W + 400, y); c.stroke(); }
  c.fillStyle = '#e8c84a'; c.fillRect(-400, FLOOR + 2, W + 800, 4);   // the yellow stand-here line
}
// the broken gullak on the floor in front (the crime)
function gullak(c, t, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  ell(c, 0, 4, 70, 10); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fill();
  // the bottom half, still standing
  cel(c, () => { c.beginPath(); c.moveTo(-34, -10); c.quadraticCurveTo(-40, 6, -22, 4); c.lineTo(22, 4); c.quadraticCurveTo(40, 6, 34, -10); c.lineTo(22, -18); c.lineTo(10, -8); c.lineTo(0, -20); c.lineTo(-12, -9); c.lineTo(-24, -19); c.closePath(); }, '#c8692e', '#9a4a1c', [-3, 1], 2.2);
  // shards
  const sh = [[-56, 0, 0.4], [50, -2, -0.6], [-20, 8, 1.2], [64, 6, 2.2]];
  for (const [sx, sy, a] of sh) { c.save(); c.translate(sx, sy); c.rotate(a); cel(c, () => poly(c, [[-9, -5], [8, -7], [11, 4], [-6, 6]]), '#c8692e', '#9a4a1c', [0, 1], 1.8); c.restore(); }
  // coins, some glinting
  const r = rng(7);
  for (let i = 0; i < 9; i++) {
    const cx = (r() - 0.5) * 120, cy = (r() - 0.3) * 14;
    cel(c, () => ell(c, cx, cy, 7, 3.2), GOLD, '#c99a20', [0, 1], 1.3);
    const g = 0.5 + 0.5 * Math.sin(t * 5 + i * 1.7); if (g > 0.85) glow(c, cx - 2, cy - 1, 12, '#fff6c8', (g - 0.85) * 5);
  }
  c.restore();
}
// Bunty's own pocket with a coin peeking out (the clue), in dude units
function buntyPocket(c, x, y, s, t, hot) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const px = 27, py = -36;
  cel(c, () => ell(c, px, py, 9, 7), S(BUNTY.top, 0.12), S(BUNTY.top, 0.3), [0, 1], 1.6);
  // the coin sticks out over the pocket's top edge
  c.save(); c.translate(px + 1, py - 7); c.rotate(-0.25);
  cel(c, () => ell(c, 0, 0, 6.5, 6.5), GOLD, '#c99a20', [-1, 1], 1.4);
  c.strokeStyle = '#b8861a'; c.lineWidth = 1; circ(c, 0, 0, 4); c.stroke(); c.restore();
  const g = hot * (0.6 + 0.4 * Math.sin(t * 9));
  if (g > 0) { glow(c, px, py - 8, 34, '#fff3b0', 1.0 * g); sparkle(c, px + 5, py - 13, 11 * g, t); }
  c.restore();
}
// Pappu's spotless shoes: a shine (the clue)
function shoeShine(c, x, y, s, t, hot) {
  if (hot <= 0) return;
  c.save(); c.translate(x, y); c.scale(s, s);
  for (const sd of [-1, 1]) { const fx = sd * 11.5; c.fillStyle = `rgba(255,255,255,${0.75 * hot})`; ell(c, fx - 2, -4, 5, 1.8, -0.3); c.fill(); glow(c, fx, -4, 18, '#ffffff', 0.5 * hot); sparkle(c, fx + 4, -7, 10 * hot * (0.7 + 0.3 * Math.sin(t * 8 + sd)), t); }
  c.restore();
}
function sparkle(c, x, y, r, t) {
  if (r <= 0.3) return;
  c.save(); c.translate(x, y); c.rotate(t * 2); c.fillStyle = '#fffbe6';
  c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr2 = i % 2 ? r * 0.22 : r; c.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } c.closePath(); c.fill();
  c.restore();
}

// which suspect is in the spotlight, and how hard
const spotOf = t => { let cur = -1; SUS.forEach((s, i) => { if (t >= s.at - 0.12 && t < s.at + 2.6) cur = i; }); return cur; };
const talking = (t, s) => (t > s.at + 0.45 && t < s.at + 2.0) ? 0.45 + 0.45 * Math.abs(Math.sin((t - s.at) * 13)) : 0;

function lineup(c, t) {
  const sp = spotOf(t);
  SUS.forEach((s, i) => {
    // the landing pop: squash + stretch at the spotlight hit
    const d = t - s.at, pop = d > 0 && d < 0.45 ? Math.sin(d / 0.45 * Math.PI) * (1 - d / 0.45) : 0;
    const end = t >= T.end;
    let expr = 'neutral', look = [0, 0.1], pose = 'stand', item = null;
    if (i === sp) { expr = s.expr; look = [0, 0]; }
    else if (sp >= 0) { expr = 'worry'; look = [Math.sign(SUS[sp].x - s.x) * 0.7, 0]; }
    if (s.key === 'A') { pose = i === sp ? 'face' : 'stand'; if (end) { expr = 'nervous'; } }
    if (s.key === 'B') { pose = i === sp ? 'fold' : 'fold'; if (end) { expr = t > T.ring ? 'nervous' : 'smug'; } }
    if (s.key === 'C') { pose = 'hold'; item = 'camera'; if (end) expr = 'smile'; }
    if (t < T.on) expr = 'shock';
    c.save(); c.translate(s.x, FLOOR); c.scale(1 - pop * 0.07, 1 + pop * 0.1); c.translate(-s.x, -FLOOR);
    dude(c, s.x, FLOOR, SC, s.P, { t: t + i, expr, look, pose, item, talk: talking(t, s), seed: i * 3 });
    if (s.key === 'A') buntyPocket(c, s.x, FLOOR, SC, t, i === sp ? E2(t, s.at + 1.1, s.at + 1.4) * (1 - E2(t, s.at + 2.3, s.at + 2.6)) : 0);
    if (s.key === 'B') shoeShine(c, s.x, FLOOR, SC, t, Math.max(i === sp ? E2(t, s.at + 1.4, s.at + 1.7) * (1 - E2(t, s.at + 2.3, s.at + 2.6)) : 0, E2(t, T.ring, T.ring + 0.3) * (1 - E2(t, T.loop, T.loop + 0.3))));
    c.restore();
  });
}

// ---------------------------------------------------------------- screen-space pieces
function pill(c) {
  c.save(); c.font = `800 17px ${FONT}`; const s = 'डेमो 3/5 · लाइनअप + पोल', w = c.measureText(s).width + 28;
  rr(c, 16, 16, w, 34, 17); c.fillStyle = 'rgba(16,22,44,0.78)'; c.fill(); c.strokeStyle = 'rgba(247,201,59,0.85)'; c.lineWidth = 1.6; c.stroke();
  c.fillStyle = '#ffffff'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(s, 30, 34); c.restore();
}
// a speech bubble with a tail to (tx, ty)
function bubble(c, x, y, lines, k, tx, ty, o = {}) {
  if (k <= 0) return; lines = [].concat(lines);
  const size = o.size || 27;
  c.save(); c.font = `900 ${size}px ${FONT}`;
  const w = Math.max(...lines.map(l => c.measureText(l).width)) + size * 1.1, h = lines.length * size * 1.3 + size * 0.75;
  const s = ease.back(clamp(k)); c.translate(x, y); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowOffsetY = 6; c.shadowBlur = 10;
  c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 18);
  c.fillStyle = o.bg || '#ffffff'; c.fill(); c.shadowColor = 'transparent';
  // the tail
  const ax = clamp(tx - x, -w / 2 + 26, w / 2 - 26), dir = Math.sign(ty - y) || 1;
  c.beginPath(); c.moveTo(ax - 13, dir * h / 2 - dir * 2); c.lineTo((tx - x) * 0.55 / s, (ty - y) * 0.55 / s); c.lineTo(ax + 13, dir * h / 2 - dir * 2); c.closePath(); c.fill();
  c.lineWidth = 3; c.strokeStyle = '#1a1222'; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 18); c.stroke();
  c.fillStyle = o.fg || NAV; c.textAlign = 'center'; c.textBaseline = 'middle';
  lines.forEach((l, i) => c.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.3 + size * 0.06));
  c.restore();
}
// the spotlight: everything dark except an elliptical pool + a cone from the top
function spotlight(c, x, y, rx, ry, a) {
  if (a <= 0) return;
  c.save(); c.translate(x, y); c.scale(1, ry / rx);
  c.fillStyle = rad(c, 0, 0, rx * 0.55, rx * 1.05, [[0, 'rgba(4,6,14,0)'], [1, `rgba(4,6,14,${0.86 * a})`]]);
  c.fillRect(-W * 3, -H * 3 * rx / ry, W * 6, H * 6 * rx / ry);
  c.restore();
  c.save(); c.globalCompositeOperation = 'screen';
  c.fillStyle = lin(c, 0, 0, 0, y + ry, [[0, `rgba(255,244,205,${0.22 * a})`], [1, `rgba(255,244,205,${0.06 * a})`]]);
  c.beginPath(); c.moveTo(x - 26, 0); c.lineTo(x + 26, 0); c.lineTo(x + rx * 0.8, y + ry * 0.9); c.lineTo(x - rx * 0.8, y + ry * 0.9); c.closePath(); c.fill();
  c.restore();
  // the pool of light on the floor
  c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = rad(c, x, y + ry * 0.92, 4, rx * 0.8, [[0, `rgba(255,240,200,${0.25 * a})`], [1, 'rgba(255,240,200,0)']]); c.fillRect(x - rx, y, rx * 2, ry * 2); c.restore();
}
// Instagram-story-style poll sticker
const POLL = [{ k: 'A', name: 'बंटी', p: 41 }, { k: 'B', name: 'पप्पू', p: 22 }, { k: 'C', name: 'डिंकी', p: 37 }];
function poll(c, t) {
  const kin = ease.back(seg(t, T.poll, T.poll + 0.45)), kout = E2(t, T.pollOut, T.pollOut + 0.35);
  if (kin <= 0 || kout >= 1) return;
  const cx = W / 2, cy = 590 + (1 - kin) * 520 + kout * 600, w = 420;
  c.save(); c.translate(cx, cy); c.rotate(-0.02 * (1 - kin));
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowOffsetY = 10; c.shadowBlur = 22;
  rr(c, -w / 2, -178, w, 356, 26); c.fillStyle = '#ffffff'; c.fill(); c.shadowColor = 'transparent';
  // the header (a gradient band)
  c.save(); rr(c, -w / 2, -178, w, 92, 26); c.clip(); c.fillStyle = lin(c, -w / 2, 0, w / 2, 0, [[0, '#833ab4'], [0.5, '#fd1d1d'], [1, '#fcb045']]); c.fillRect(-w / 2, -178, w, 92); c.restore();
  txt(c, 'चोर कौन?', 0, -134, 42, '#ffffff', { ol: 'rgba(0,0,0,0.25)' });
  const vk = E2(t, T.bars, T.barsEnd), voted = t >= T.tap;
  POLL.forEach((o, i) => {
    const y = -50 + i * 74, x0 = -w / 2 + 22, bw = w - 44;
    rr(c, x0, y - 28, bw, 56, 28); c.fillStyle = '#eef0f5'; c.fill();
    if (vk > 0) { const f = bw * o.p / 100 * vk; c.save(); rr(c, x0, y - 28, bw, 56, 28); c.clip(); c.fillStyle = i === 0 ? lin(c, x0, 0, x0 + bw, 0, [[0, '#fcb045'], [1, '#fd1d1d']]) : '#c7cbe0'; c.fillRect(x0, y - 28, Math.max(0, f), 56); c.restore(); }
    if (voted && i === 0) { c.lineWidth = 3.5; c.strokeStyle = '#3b82f6'; rr(c, x0, y - 28, bw, 56, 28); c.stroke(); }
    // the letter disc + the name
    circ(c, x0 + 30, y, 19); c.fillStyle = NAV; c.fill();
    c.font = `900 20px ${EN}`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.k, x0 + 30, y + 1);
    c.font = `900 27px ${FONT}`; c.fillStyle = '#1a1a2a'; c.textAlign = 'left'; c.fillText(o.name, x0 + 60, y + 2);
    if (vk > 0) { c.font = `900 26px ${EN}`; c.textAlign = 'right'; c.fillStyle = '#1a1a2a'; c.fillText(`${Math.round(o.p * vk)}%`, x0 + bw - 18, y + 1); }
  });
  const votes = Math.round(12480 * E2(t, T.bars, T.barsEnd + 0.3));
  if (t > T.bars) { c.font = `800 19px ${FONT}`; c.fillStyle = '#6a6f85'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`${votes.toLocaleString('en-IN')} वोट`, 0, 158); }
  c.restore();
  // the finger that votes A
  const fk = E2(t, T.poll + 0.5, T.tap), fo = E2(t, T.tap + 0.25, T.tap + 0.8);
  if (fk > 0 && fo < 1) {
    const tx = cx - 60, ty = cy - 50, press = t > T.tap - 0.08 && t < T.tap + 0.15 ? 6 : 0;
    const fx = lerp(W + 80, tx, fk) + fo * 260, fy = lerp(H + 60, ty, fk) + fo * 380 + press;
    finger(c, fx, fy);
  }
  // the tap ripple
  const rp = seg(t, T.tap, T.tap + 0.55);
  if (rp > 0 && rp < 1) { c.save(); c.strokeStyle = `rgba(59,130,246,${1 - rp})`; c.lineWidth = 4; circ(c, cx - 60, cy - 50, 10 + rp * 70); c.stroke(); c.restore(); }
}
function finger(c, x, y) {
  const sk = '#d9a27a';
  c.save(); c.translate(x, y); c.rotate(-0.5);
  cel(c, () => capsule(c, [0, 30], [0, 260], 26, 34), sk, S(sk, 0.25), [-3, 1], 3);
  cel(c, () => rr(c, -26, 22, 52, 62, 22), sk, S(sk, 0.25), [-3, 1], 3);
  cel(c, () => capsule(c, [0, 30], [0, -6], 10, 10), sk, S(sk, 0.25), [-2, 1], 3);
  c.fillStyle = 'rgba(255,255,255,0.55)'; ell(c, 0, -2, 5, 3.5); c.fill();
  c.restore();
}

// the comment CTA card
function ctaCard(c, t, x, y) {
  const k = POP(t, T.cta, 0.4); if (k <= 0) return;
  const b = 1 + 0.03 * Math.sin((t - T.cta) * 7);
  c.save(); c.translate(x, y); c.scale(k * b, k * b);
  c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowOffsetY = 8; c.shadowBlur = 16;
  rr(c, -150, -66, 300, 132, 24); c.fillStyle = GOLD; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 3.5; c.strokeStyle = '#1a1222'; c.stroke();
  txt(c, 'आपका जवाब?', 0, -26, 34, NAV);
  txt(c, 'कमेंट करो 👇', 0, 24, 34, RED);
  c.restore();
}

// ---------------------------------------------------------------- the frame
function scene(c, t) {
  const cm = camAt(t), [sx, sy] = shakeAt(t), lk = lightK(t);
  c.save(); c.translate(sx, sy);
  c.save(); c.translate(W / 2, H / 2); c.scale(cm.z, cm.z); c.translate(-cm.x, -cm.y);
  wall(c, t, lk); floor(c); lineup(c, t);
  gullak(c, t, 270, 790, 1.15);
  c.restore();

  // whip-pan motion streaks
  if (Math.abs(cm.whip) > 0.05) {
    const r = rng(Math.floor(t * 60)); c.save(); c.globalAlpha = Math.abs(cm.whip) * 0.55; c.strokeStyle = '#e8eefc'; c.lineCap = 'round';
    for (let i = 0; i < 26; i++) { const y = r() * H, x = r() * W, l = 80 + r() * 200; c.lineWidth = 1 + r() * 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x - l * cm.whip, y); c.stroke(); }
    c.restore();
  }

  // the lights: dark before the clank / during the flicker
  if (lk < 1) { c.fillStyle = `rgba(3,5,12,${0.9 * (1 - lk)})`; c.fillRect(-20, -20, W + 40, H + 40); }

  // the spotlight phase
  const sp = spotOf(t), spIn = E2(t, T.A - 0.3, T.A), spOut = 1 - E2(t, T.wide, T.wide + 0.4);
  if (t > T.A - 0.3 && t < T.wide + 0.4) {
    const s = sp >= 0 ? SUS[sp] : SUS[0];
    const [px, py] = toScreen(cm, s.x, FLOOR - 95);
    spotlight(c, px, py, 175 * cm.z / 1.75, 270 * cm.z / 1.75, spIn * spOut);
  }
  // the poll phase: the room dims
  const pd = E2(t, T.poll - 0.1, T.poll + 0.3) * (1 - E2(t, T.pollOut, T.pollOut + 0.4));
  if (pd > 0) { c.fillStyle = `rgba(6,8,20,${0.55 * pd})`; c.fillRect(-20, -20, W + 40, H + 40); }
  // the ending: a soft spotlight on Pappu's shoes
  const ek = E2(t, T.ring - 0.2, T.ring + 0.3) * (1 - E2(t, T.loop, T.loop + 0.3));
  if (ek > 0) { const [px, py] = toScreen(cm, 270, FLOOR - 70); spotlight(c, px, py, 200, 300, ek * 0.75); }

  // Chacha, foreground (screen space): the detective in the hook, back at the end turning to camera
  const inA = 1 - E2(t, T.A - 0.5, T.A - 0.15), inB = E2(t, T.end, T.end + 0.45) * (1 - E2(t, T.loop, T.total - 0.05));
  const chOn = Math.max(t < T.A ? inA : 0, inB);
  if (chOn > 0) {
    const endPhase = t >= T.end - 0.01;
    const x = endPhase ? lerp(-140, 104, inB) : lerp(-160, 88, ease.out(Math.min(1, chOn))), y = H + 118;
    const turn = endPhase ? E2(t, T.end + 0.2, T.end + 0.55) : 0;
    const look = endPhase ? [lerp(0.8, 0, turn), lerp(-0.6, 0.05, turn)] : [0.75, -0.65];
    const expr = endPhase ? (t > T.e2 ? 'sly' : 'smug') : (t < T.on ? 'shock' : 'think');
    const pose = endPhase && t > T.e2 && t < T.cta ? 'point' : 'hold';
    const talkK = (t > T.e1 && t < T.e1 + 0.8) || (t > T.e2 && t < T.e2 + 1.0) ? 0.45 + 0.45 * Math.abs(Math.sin(t * 13)) : 0;
    const lit = t < T.on ? 0.35 + 0.65 * lk : 1;
    c.save(); c.globalAlpha = Math.min(1, chOn * 1.3);
    if (lit < 1) c.filter = `brightness(${lit})`;
    dude(c, x, y, 3.0, CAST.chacha, { t, expr, look, pose, item: endPhase ? (pose === 'hold' ? 'notes' : null) : 'torch', talk: talkK });
    c.filter = 'none';
    c.restore();
    if (!endPhase && lk > 0.3) { // the torch beam from Chacha's hand towards the lineup
      c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.5 * chOn * lk;
      const hx = x + 66, hy = y - 245;
      c.fillStyle = lin(c, hx, hy, 300, 420, [[0, 'rgba(255,240,190,0.6)'], [1, 'rgba(255,240,190,0)']]);
      c.beginPath(); c.moveTo(hx, hy - 6); c.lineTo(420, 330); c.lineTo(250, 520); c.lineTo(hx, hy + 6); c.closePath(); c.fill(); c.restore();
    }
  }
  c.restore();

  // ---------------- text (screen space, no shake)
  // the hook
  const h1 = POP(t, T.hook1, 0.3) * (1 - E2(t, T.A - 0.45, T.A - 0.2)), h2 = POP(t, T.hook2, 0.35) * (1 - E2(t, T.A - 0.45, T.A - 0.2));
  if (h1 > 0) {
    c.save(); c.translate(W / 2, 150); const sq = t - T.hook1 < 0.2 ? 1 + 0.25 * (1 - (t - T.hook1) / 0.2) : 1; c.scale(h1 * sq, h1 / sq); c.rotate(-0.03);
    txt(c, 'गुल्लक टूटी!', 0, 0, 62, GOLD, { ol: '#1a1222' }); c.restore();
  }
  if (h2 > 0) { c.save(); c.translate(W / 2, 228); c.scale(h2, h2); htag(c, 0, 0, 'चोर इन तीनों में है', 1, { kind: 'red', size: 32 }); c.restore(); }

  // the alibis
  if (sp >= 0) {
    const s = SUS[sp], bk = seg(t, s.at + 0.3, s.at + 0.62) * (1 - seg(t, s.at + 2.25, s.at + 2.45));
    const [hx, hy] = toScreen(cm, s.x, FLOOR - 128 * SC);
    bubble(c, clamp(hx, 170, 370), 252, s.line, bk, hx, hy - 20, { size: 30 });
    // the name tag under the bubble
    const nk = seg(t, s.at + 0.1, s.at + 0.4) * (1 - seg(t, s.at + 2.25, s.at + 2.45));
    if (nk > 0) htag(c, W / 2, 860, `${s.key} · ${s.name}`, nk, { kind: 'navy', size: 28 });
  }

  // the poll
  if (t > T.poll - 0.2 && t < T.pollOut + 0.5) {
    const qk = POP(t, T.poll + 0.25, 0.35) * (1 - E2(t, T.pollOut - 0.2, T.pollOut + 0.1));
    if (qk > 0) { c.save(); c.translate(W / 2, 160); c.scale(qk, qk); txt(c, 'आप किसे पकड़ोगे?', 0, 0, 40, '#ffffff', { ol: '#1a1222' }); c.restore(); }
    poll(c, t);
    if (t > T.barsEnd) stamp(c, W / 2 + 120, 360, '41%', seg(t, T.barsEnd, T.barsEnd + 0.4) * (1 - E2(t, T.pollOut - 0.2, T.pollOut)), { size: 34, rot: 0.12, en: true, col: '#ff4d4d' });
  }

  // the ending
  const k1 = POP(t, T.e1, 0.35) * (1 - E2(t, T.loop, T.loop + 0.25)), k2 = POP(t, T.e2, 0.3) * (1 - E2(t, T.loop, T.loop + 0.25));
  if (k1 > 0) { c.save(); c.translate(W / 2 + 40, 140); c.scale(k1, k1); txt(c, 'पोल गलत है…', 0, 0, 44, '#ffffff', { ol: '#1a1222' }); c.restore(); }
  if (k2 > 0) { c.save(); c.translate(W / 2 + 40, 214); const sq = t - T.e2 < 0.18 ? 1.2 - (t - T.e2) : 1; c.scale(k2 * sq, k2 / sq); htag(c, 0, 0, 'सुराग़ जूतों में है!', 1, { kind: 'tape', size: 34 }); c.restore(); }
  // the ring drawn around the shoes
  const rk = E2(t, T.ring, T.ring + 0.45) * (1 - E2(t, T.loop, T.loop + 0.25));
  if (rk > 0) {
    const [px, py] = toScreen(cm, 270, FLOOR - 8);
    c.save(); c.strokeStyle = '#ff3b3b'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); for (let a = 0; a <= rk * Math.PI * 2.15; a += 0.08) { const r = 1 + 0.04 * Math.sin(a * 3); c.lineTo(px + Math.cos(a - 2.4) * 58 * r, py + Math.sin(a - 2.4) * 30 * r); } c.stroke();
    c.restore();
    const qk = POP(t, T.ring + 0.35, 0.3) * (1 - E2(t, T.loop, T.loop + 0.25));
    if (qk > 0) { c.save(); c.translate(px + 96, py - 40); c.scale(qk, qk); txt(c, '?', 0, 0, 56, '#ff3b3b', { ol: '#ffffff', en: true }); c.restore(); }
  }
  if (t > T.cta && t < T.loop + 0.3) { c.save(); c.globalAlpha = 1 - E2(t, T.loop, T.loop + 0.3); ctaCard(c, t, 370, 860); c.restore(); }
}

function draw(c, t) {
  scene(c, t);
  // the loop: the last 0.4 s dissolve into the frame-0 look (the dark lineup)
  const lk = E2(t, T.total - 0.4, T.total - 1 / 60);
  if (lk > 0) { c.save(); c.globalAlpha = lk; scene(c, 0); c.restore(); }
  pill(c);
}

// ---------------------------------------------------------------- the story
const story = {
  ...BASE,
  slug: 'demo-3-lineup', bg: '#14161e', endCard: false, handle: false, title: '', overlay: null,
  vignette: 0.25, grain: 0.03, grade: null, cover: 1.45, coverPlain: true, noFadeIn: true,
  music: { root: 45, scale: 'minor', prog: [0, 5, 3, 4], chord: 2.5, level: 0.05, bells: true, pulse: true, warmth: 1200, duck: 0.45, attack: 0.3 },
  ambience: tl => [{ type: 'room', from: 0, to: tl.total, gain: 0.12 }, { type: 'clock', from: 10, to: 16, gain: 0.08 }],
  shots: [{
    id: 'd', min: T.total, lead: 0, tail: 0, noSubs: true, noHandle: true,
    sfx: [
      [T.clank, 'clank', { n: 1, gain: 0.55 }], [T.clank, 'thud', { gain: 0.5 }], [T.clank + 0.1, 'hum', { dur: 1.4, gain: 0.04 }],
      [T.clank + 0.15, 'glitch', { gain: 0.6 }], [0.5, 'tap', { gain: 0.25 }], [0.68, 'tap', { gain: 0.2 }], [0.86, 'tap', { gain: 0.25 }],
      [T.hook1, 'impact', { gain: 0.6 }], [T.hook2, 'pop', { f: 420, gain: 0.35 }],
      ...SUS.flatMap(s => [
        [s.at - 0.3, 'whoosh', { dur: 0.35, gain: 0.4, f: 500, f2: 3000 }], [s.at, 'thud', { gain: 0.55 }], [s.at + 0.02, 'clank', { n: 1, gain: 0.18 }],
        [s.at + 0.32, 'pop', { f: 520, gain: 0.3 }],
      ]),
      [T.A + 1.15, 'sparkle', { gain: 0.9 }], [T.B + 1.45, 'sparkle', { gain: 0.7 }], [T.C + 1.3, 'camera', { gain: 0.5 }],
      [T.wide, 'whoosh', { dur: 0.5, gain: 0.3 }],
      [T.poll, 'swish', { gain: 0.4 }], [T.poll + 0.25, 'pop', { f: 360, gain: 0.35 }],
      [T.tap, 'tap', { gain: 0.6 }], [T.tap + 0.02, 'pop', { f: 700, gain: 0.3 }],
      [T.bars, 'tick', { n: 16, gap: 0.12, gain: 0.18 }], [T.barsEnd, 'chime', { gain: 0.7 }], [T.barsEnd + 0.05, 'impact', { gain: 0.3 }],
      [T.pollOut, 'swish', { gain: 0.35 }],
      [T.end, 'whoosh', { dur: 0.5, gain: 0.3 }], [T.e1, 'pop', { f: 300, gain: 0.3 }], [T.e2, 'hit', { gain: 0.6 }],
      [T.ring, 'scribble', { n: 6, gain: 0.12 }], [T.ring + 0.35, 'pop', { f: 600, gain: 0.3 }],
      [T.cta, 'pop', { f: 480, gain: 0.35 }], [T.cta + 0.15, 'notif', { gain: 1 }],
      [T.loop, 'whoosh', { dur: 0.4, gain: 0.15 }],
    ],
    draw(c, t) { draw(c, t); },
  }],
};
export default story;
