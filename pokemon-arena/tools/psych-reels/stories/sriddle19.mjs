// मिंटू मक्खी: "एक मौका" Season 3 #19 (scripts/riddles-ek-mauka-s3.md), the newww.mp4 flow (shared parts: s3kit.mjs).
// Riddle: Raju and Bablu are 20 km apart and cycle towards each other, each at 10 km/h. A fly at 15 km/h shuttles
// nose to nose between them until they meet. How far does the fly fly? Trap: infinite (endless trips) / 20.
// Answer: C) 15 km. Don't count the trips, count the time: they close at 20 km/h → meet in 1 hour → 15 km/h × 1 h.
// One location: a village road through mustard fields, seen from the side. 1 km = 20 world px.
// HUD: GAP (km) + MINTU (km): the real arithmetic (12.0 after leg 1, 14.4 after leg 2), then "??.?" during the blur.
// (The optional von Neumann line is cut to keep the reel short.)
// Make it:  node make.mjs --reel=riddle19
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, qMarks, KK, tint, stars, floatTag, arrow,
  tag, topTag, flipC, redStamp, confetti, NAV, GOLD, EN, PAPER } from '../s3kit.mjs';

const WINNER = WINNERS[19];
// ---------------------------------------------------------------- the script
const { LINES, K } = s3Lines({
  winner: WINNER,
  setup: [
    { id: 'f1', text: 'राजू और बबलू, बीस किलोमीटर दूर से, एक-दूसरे की तरफ़ साइकिल चला रहे हैं।', gap: 0.2 },
    { id: 'f2', text: 'दोनों की स्पीड, दस किलोमीटर प्रति घंटा।', gap: 0.2 },
    { id: 'hero', text: 'और राजू की नाक पर बैठी है… मिंटू मक्खी! जो पंद्रह की स्पीड से उड़ती है।', gap: 0.2 },
  ],
  act: [
    { id: 'act1', text: 'मिंटू उड़कर, सीधा बबलू की नाक तक जाती है…', gap: 0.4 },
    { id: 'act2', text: 'उसे छूकर पलटती है, और वापस राजू तक। और ऐसे ही, दोनों के मिलने तक, आगे-पीछे!', gap: 0.3 },
  ],
  q: { id: 'q', text: 'तो बताओ, तब तक मिंटू कुल कितना उड़ी?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— अनगिनत। बी— बीस किलोमीटर। सी— पंद्रह किलोमीटर। डी— दस किलोमीटर।', gap: 0.2, wordTimes: [0.04, 0.72, 1.55, 2.3, 2.6, 3.64, 4.21, 4.55, 5.39, 6.04, 6.3] },
  ans: [
    { id: 'ans1', text: 'चक्कर मत गिनो, घड़ी देखो! दोनों साइकिल मिलकर, हर घंटे बीस किलोमीटर पास आती हैं।', gap: 0.15 },
    { id: 'ans2', text: 'बीस किलोमीटर की दूरी, यानी ठीक एक घंटे में मुलाक़ात।', gap: 0.15 },
    { id: 'ans3', text: 'और मिंटू पूरे एक घंटे, पंद्रह की स्पीड से उड़ी… जवाब है सी— पंद्रह किलोमीटर!', gap: 0.1 },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the riddle's motion (tau = hours, 0..1)
const KM = 20, X0 = 70, RY = 640;                 // 1 km = 20 px; Raju starts at x 70; the road line
const rajuX = tau => X0 + KM * 10 * tau, babluX = tau => X0 + KM * (20 - 10 * tau);
// the fly's legs: [tau at the start, km position, direction]
const LEGS = (() => { const L = []; let tau = 0, x = 0, d = 1; while (tau < 0.99999 && L.length < 60) { L.push([tau, x, d]); const t2 = d > 0 ? (20 - x + 15 * tau) / 25 : (x + 15 * tau) / 25; x = x + d * 15 * (t2 - tau); tau = t2; d = -d; } L.push([1, 10, 1]); return L; })();
function flyKm(tau) { let i = 0; while (i + 1 < LEGS.length && LEGS[i + 1][0] <= tau) i++; const [t0, x0, d] = LEGS[i]; return clamp(x0 + d * 15 * (tau - t0), 0, 20); }
const NOSE = 47;   // the nose height above the road

// ---------------------------------------------------------------- the cyclists (side view; dir +1 rides right)
const RAJU = { shirt: '#3fae5a', bike: '#2e8b57', hair: '#24180f', skin: '#c98c62', pants: '#2f3a5a' };
const BABLU = { shirt: '#f08a2c', bike: '#d32f2f', hair: '#3a2416', skin: '#e2a97b', pants: '#4b2a1a' };
function cyclist(c, x, dir, KD, t, o = {}) {
  const lw = 1.4, ph = o.pedal || 0, sk = S(KD.skin, 0.25);
  c.save(); c.translate(x, RY); c.scale(dir, 1);
  ell(c, 0, 1, 20, 2.5); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fill();
  // the far leg, the bike, then the near leg
  const crank = [1, -8], cr = 4.5, hip = [-4, -24];
  const leg = (a, col) => { const ft = [crank[0] + Math.cos(a) * cr, crank[1] + Math.sin(a) * cr], mid = [(hip[0] + ft[0]) / 2 + 6, (hip[1] + ft[1]) / 2 - 2];
    cel(c, () => capsule(c, hip, mid, 3.6, 3.2), col, S(col, 0.3), [0, 0], lw); cel(c, () => capsule(c, mid, ft, 3.2, 2.6), col, S(col, 0.3), [0, 0], lw); ell(c, ft[0] + 1.5, ft[1] + 0.5, 3.2, 1.8); c.fillStyle = '#2a2a2a'; c.fill(); };
  leg(ph + Math.PI, S(KD.pants, 0.25));
  for (const wx of [-11, 12]) { c.strokeStyle = '#222'; c.lineWidth = 1.8; circ(c, wx, -7, 7); c.stroke(); c.lineWidth = 0.5; c.strokeStyle = '#888'; for (let k = 0; k < 4; k++) { const a = ph * 1.4 + k * Math.PI / 4; c.beginPath(); c.moveTo(wx + Math.cos(a) * 6.5, -7 + Math.sin(a) * 6.5); c.lineTo(wx - Math.cos(a) * 6.5, -7 - Math.sin(a) * 6.5); c.stroke(); } }
  c.strokeStyle = KD.bike; c.lineWidth = 2; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-11, -7); c.lineTo(-4, -20); c.lineTo(8, -21); c.lineTo(12, -7); c.moveTo(-11, -7); c.lineTo(1, -8); c.lineTo(-4, -20); c.moveTo(1, -8); c.lineTo(8, -21); c.stroke();
  c.lineWidth = 1.6; c.strokeStyle = '#333'; c.beginPath(); c.moveTo(8, -21); c.lineTo(9, -26); c.lineTo(12, -26); c.stroke(); rr(c, -8, -22.5, 8, 2.5, 1.2); c.fillStyle = '#2a2a2a'; c.fill();
  // body
  const sh = [2, -39];
  cel(c, () => capsule(c, hip, sh, 6.5, 6), KD.shirt, S(KD.shirt, 0.28), [-1, 0], lw);
  leg(ph, KD.pants);
  // the arm: to the handlebar, or up for the high-five
  const hd = o.five ? [12, -56] : o.salute ? [9, -48] : [11, -26.5];
  const el = o.five ? [9, -48] : [8, -32];
  cel(c, () => capsule(c, sh, el, 2.8, 2.6), KD.shirt, S(KD.shirt, 0.28), [0, 0], lw); cel(c, () => capsule(c, el, hd, 2.6, 2.3), KD.skin, sk, [0, 0], lw); cel(c, () => circ(c, hd[0], hd[1], 2.4), KD.skin, sk, [0, 0], lw);
  // the head (profile, facing the way it rides): a big nose for Mintu
  const hy = -47;
  cel(c, () => circ(c, 4, hy, 7.5), KD.skin, S(KD.skin, 0.2), [-1, 0.6], lw);
  cel(c, () => ell(c, 11.2, hy + 1, 2.6, 2.1), KD.skin, S(KD.skin, 0.2), [0, 0.4], 1.1);
  cel(c, () => { c.beginPath(); c.moveTo(-3.6, hy + 1); c.quadraticCurveTo(-4, hy - 9, 4, hy - 8.5); c.quadraticCurveTo(10, hy - 8, 11, hy - 3.5); c.quadraticCurveTo(5, hy - 5.5, 1, hy - 4); c.quadraticCurveTo(-1, hy - 1, -3.6, hy + 1); c.closePath(); }, KD.hair, S(KD.hair, 0.3), [0, 0], 1.1);
  const e = o.expr || 'happy';
  circ(c, 7.5, hy - 1, e === 'shock' ? 1.4 : 1); c.fillStyle = '#1f1a2b'; c.fill();
  c.strokeStyle = '#1f1a2b'; c.lineWidth = 0.9; c.beginPath(); if (e === 'shock') ell(c, 8.5, hy + 4.5, 1.2, 1.5); else c.arc(8, hy + 3, 2, 0.1 * Math.PI, 0.7 * Math.PI); c.stroke();
  circ(c, 5, hy + 2.5, 1.6); c.fillStyle = 'rgba(240,110,110,0.4)'; c.fill();
  c.restore();
}
// Mintu Makkhi, in SCREEN space (always readable): s = body size in px, o.salute, o.dir, o.blur
function mintu(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale((o.dir || 1) * s / 20, s / 20);
  const fl = Math.sin(t * 70);
  for (const sd of [-1, 1]) { c.save(); c.translate(-2, -8); c.rotate(sd * 0.5 + fl * 0.35 * sd - 0.3); ell(c, 0, -10, 6, 12); c.fillStyle = 'rgba(210,235,255,0.65)'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = 'rgba(60,80,110,0.8)'; c.stroke(); c.restore(); }
  cel(c, () => ell(c, -4, 0, 12, 8.5), '#3a4560', '#262e44', [-1, 1.5], 1.8);
  c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 1.5; for (const dx of [-9, -4]) { c.beginPath(); c.moveTo(dx, -7); c.lineTo(dx, 7); c.stroke(); }
  c.strokeStyle = '#1f1a2b'; c.lineWidth = 1.4; for (const dx of [-6, -1, 4]) { c.beginPath(); c.moveTo(dx, 7); c.lineTo(dx - 2, 12); c.stroke(); }
  cel(c, () => circ(c, 9, -2, 8), '#4a5878', '#323c58', [-1, 1], 1.8);
  for (const [ex, ey] of [[8, -4], [14, -3]]) { circ(c, ex, ey, 4.2); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1; c.strokeStyle = '#1f1a2b'; c.stroke(); circ(c, ex + 1.2, ey + 0.4, 2.1); c.fillStyle = '#1f1a2b'; c.fill(); circ(c, ex + 0.6, ey - 0.6, 0.7); c.fillStyle = '#fff'; c.fill(); }
  cel(c, () => { c.beginPath(); c.arc(9, -6, 8.5, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); }, '#e53935', '#b71c1c', [0, 1], 1.6);   // the helmet
  c.fillStyle = '#ffffff'; c.fillRect(7.5, -14.5, 3, 1.6);
  c.strokeStyle = '#1f1a2b'; c.lineWidth = 1.2; c.beginPath(); c.arc(12, 3, 2.4, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
  if (o.salute) { c.strokeStyle = '#1f1a2b'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(6, 6); c.lineTo(13, 0); c.lineTo(15, -10); c.stroke(); }
  c.restore();
}

// ---------------------------------------------------------------- the set: a village road
function hut(c, x, y, s, col) { cel(c, () => rr(c, x - 16 * s, y - 22 * s, 32 * s, 22 * s, 2), col, S(col, 0.3), [2, 0], 1.4); cel(c, () => poly(c, [[x - 22 * s, y - 20 * s], [x, y - 38 * s], [x + 22 * s, y - 20 * s]]), '#b8823a', '#8a5a24', [2, 0], 1.4); cel(c, () => rr(c, x - 4 * s, y - 13 * s, 8 * s, 13 * s, 1), '#6a3c22', '#4a2814', [0, 0], 1.1); }
function tree(c, x, y, s) { cel(c, () => rr(c, x - 2.5 * s, y - 14 * s, 5 * s, 14 * s, 1.5), '#7a4a2b', '#5a321c', [1, 0], 1.3); cel(c, () => { c.beginPath(); circ(c, x, y - 22 * s, 11 * s); circ(c, x - 8 * s, y - 16 * s, 8 * s); circ(c, x + 8 * s, y - 16 * s, 8 * s); }, '#3f9a4a', '#2c7a38', [2, 2], 1.3); }
function world(c, t, cm, T, st) {
  const v = view(cm);
  c.fillStyle = lin(c, 0, 200, 0, 590, [[0, '#59b4f0'], [1, '#d4f0ff']]); c.fillRect(v.x0, v.y0, v.x1 - v.x0, 600 - v.y0);
  circ(c, 430, 300, 18); c.fillStyle = '#fff3b0'; c.fill(); glow(c, 430, 300, 80, '#fff6c0', 0.5);
  for (let i = 0; i < 4; i++) { const x = ((i * 170 + t * 4) % 700) - 80; c.fillStyle = 'rgba(255,255,255,0.9)'; for (const [dx, dy, r] of [[-12, 2, 8], [0, -3, 11], [13, 2, 8]]) { circ(c, x + dx, 340 + (i % 2) * 40 + dy, r); c.fill(); } }
  c.fillStyle = '#8fbfa8'; c.beginPath(); c.moveTo(-200, 600); for (let x = -200; x <= 760; x += 20) c.lineTo(x, 560 - 26 * Math.sin(x * 0.012) - 10 * Math.sin(x * 0.04)); c.lineTo(760, 600); c.closePath(); c.fill();
  // mustard fields behind the road
  c.fillStyle = '#e9c93a'; c.fillRect(v.x0, 582, v.x1 - v.x0, 48); for (let i = 0; i < 120; i++) { const r = rng(i * 3 + 7); circ(c, r() * 760 - 110, 584 + r() * 44, 1.2 + r()); c.fillStyle = r() < 0.5 ? '#f7dd55' : '#c9a52a'; c.fill(); }
  // the two villages
  hut(c, -6, 632, 1.1, '#e8b06a'); hut(c, -44, 628, 0.9, '#d9926a'); tree(c, 18, 628, 1.1);
  hut(c, 546, 632, 1.1, '#e8a0a0'); hut(c, 584, 628, 0.9, '#e8c48a'); tree(c, 522, 628, 1.1);
  [[150, 628, 1], [250, 626, 0.9], [330, 628, 1.05], [410, 627, 0.95]].forEach(([x, y, s]) => tree(c, x, y, s));
  // the road + the ground in front
  c.fillStyle = '#c9a77a'; c.fillRect(v.x0, 630, v.x1 - v.x0, 22); c.fillStyle = 'rgba(0,0,0,0.08)'; for (let i = 0; i < 40; i++) { const r = rng(i * 11 + 2); ell(c, r() * 700 - 80, 634 + r() * 14, 3 + r() * 4, 1); c.fill(); }
  c.fillStyle = '#8cc56a'; c.fillRect(v.x0, 652, v.x1 - v.x0, v.y1 - 652);
  // the foreground: a mustard field, a pond, haystacks, a few big trees
  c.fillStyle = '#e2c23a'; c.fillRect(v.x0, 700, v.x1 - v.x0, 90); for (let i = 0; i < 160; i++) { const r = rng(i * 5 + 3); circ(c, r() * 760 - 110, 702 + r() * 86, 1.6 + r() * 1.4); c.fillStyle = r() < 0.5 ? '#f7dd55' : '#b89a22'; c.fill(); }
  c.fillStyle = 'rgba(80,140,60,0.5)'; for (let i = 0; i < 14; i++) c.fillRect(-100 + i * 60, 700, 2, 90);
  ell(c, 400, 860, 90, 26); c.fillStyle = '#5aa6d8'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#3f7fa8'; c.stroke(); ell(c, 380, 852, 40, 6); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fill();
  for (const [x, y] of [[110, 840], [170, 870]]) cel(c, () => { c.beginPath(); c.moveTo(x - 26, y); c.quadraticCurveTo(x - 24, y - 40, x, y - 46); c.quadraticCurveTo(x + 24, y - 40, x + 26, y); c.closePath(); }, '#d9b04a', '#b08a2a', [3, 0], 1.6);
  [[30, 940, 2.4], [520, 950, 2.6], [250, 960, 2.0]].forEach(([x, y, s]) => tree(c, x, y, s));
  // distance marks along the road (f1: 0 → 20 km)
  if (st.marks > 0) for (let km = 0; km <= 20; km += 5) { const k = seg(st.marks, km / 25, km / 25 + 0.3); if (k <= 0) continue; const x = X0 + km * KM;
    c.save(); c.globalAlpha *= k; c.fillStyle = '#ffffff'; c.fillRect(x - 0.6, 652, 1.2, 8); c.font = `900 6px ${EN}`; c.textAlign = 'center'; c.textBaseline = 'top'; c.fillStyle = NAV; c.fillText(km + ' KM', x, 662); c.restore(); }
  // the cyclists
  cyclist(c, st.rx, 1, RAJU, t, { pedal: st.pedal, five: st.five, expr: st.eR });
  cyclist(c, st.bx, -1, BABLU, t, { pedal: st.pedal + 1, five: st.five, expr: st.eB });
}

// ---------------------------------------------------------------- the timeline
function times(L) {
  const T = s3Times(L, LINES), { A, B, Wd } = T;
  T.km20 = Wd('f1', 'बीस', 0.25) - 0.1;
  T.mintu = Wd('hero', 'मिंटू', 0.42) - 0.1; T.fif = Wd('hero', 'पंद्रह', 0.75) - 0.1;
  T.l1a = A('act1') + 0.15; T.l1b = B('act1') + 0.2;                       // leg 1: Raju → Bablu (tau 0 → 0.8)
  T.l2a = A('act2') + 0.2; T.l2b = Wd('act2', 'राजू', 0.4) + 0.25;           // leg 2: Bablu → Raju (0.8 → 0.96)
  T.zz0 = Wd('act2', 'ऐसे', 0.55) - 0.1; T.zz1 = B('act2') + 0.1;            // the blur of zig-zags (0.96 → 0.995)
  T.clock = A('ans1') + 0.1; T.paas = Wd('ans1', 'दोनों', 0.4) - 0.1;
  T.m0 = A('ans2') + 0.1; T.m1 = B('ans2') - 0.1;                           // the replay: 0 → 1 hour, they meet
  T.fly15 = Wd('ans3', 'पंद्रह', 0.5) - 0.1; T.jw = Wd('ans3', 'जवाब', 0.6) - 0.05;
  return T;
}
function tauAt(t, T) {
  const { A } = T;
  if (t < A('ans1') - 0.15) {
    if (t < T.l1a) return 0;
    if (t < T.l2a) return 0.8 * seg(t, T.l1a, T.l1b);
    if (t < T.zz0) return lerp(0.8, 0.96, seg(t, T.l2a, T.l2b));
    return lerp(0.96, 0.995, ease.out(seg(t, T.zz0, T.zz1)));
  }
  return seg(t, T.m0, T.m1);
}
function state(t, T) {
  const { A } = T, tau = tauAt(t, T);
  const o = { tau, rx: rajuX(tau) - 20, bx: babluX(tau) + 20, fx: clamp(X0 + KM * flyKm(tau), rajuX(tau) - 9, babluX(tau) + 9), marks: seg(t, T.km20, T.km20 + 1.2) * (1 - seg(t, A('hero'), A('hero') + 0.3)), five: false, eR: 'happy', eB: 'happy' };
  const moving = (t > T.l1a && t < T.zz1) || (t > T.m0 && t < T.m1) || (t < T.l1a && t > A('f1'));
  o.pedal = t * (moving ? 9 : 0.5) + (moving ? 0 : 0);
  if (tau >= 0.999 && t > T.m1 - 0.05) { o.five = t < A('win'); }
  if (t > T.zz0 && t < A('ans1') - 0.15) { o.eR = o.eB = 'shock'; }
  // the fly's height: at nose level, a little bob; lands on the high-five
  o.fy = RY - NOSE - 2 + Math.sin(t * 9) * 1.2;
  if (o.five) { o.fx = 270; o.fy = RY - 58; }
  return o;
}
function camAt(t, T, st) {
  const { A, B } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const WIDE = { x: 270, y: 600, z: 1 }, PANA = { x: 140, y: 610, z: 2.2 }, PANB = { x: 400, y: 610, z: 2.2 }, MIDR = { x: 270, y: 600, z: 1.35 };
  const NOSEC = { x: rajuX(0) + 8, y: RY - NOSE - 4, z: 6.5 }, MEET = { x: 270, y: 600, z: 3.8 };
  const track = { x: (st.rx + st.bx) / 2 * 0.4 + st.fx * 0.6, y: 606, z: clamp(380 / (st.bx - st.rx + 90), 1.6, 3.8) };
  let cm;
  if (t < A('f1') + 0.2) cm = WIDE;
  else if (t < A('f2') - 0.1) cm = mixCam(mixCam(WIDE, PANA, k(A('f1') + 0.2, A('f1') + 1.0)), PANB, k(A('f1') + 1.2, B('f1')));
  else if (t < A('hero') - 0.1) cm = mixCam(PANB, MIDR, k(A('f2') - 0.1, A('f2') + 0.6));
  else if (t < A('listen') - 0.1) cm = mixCam(MIDR, NOSEC, k(A('hero') - 0.1, A('hero') + 0.8));
  else if (t < A('q') - 0.1) cm = mixCam(NOSEC, track, k(A('listen') - 0.1, A('listen') + 0.9));
  else if (t < T.td) cm = mixCam(track, { x: 270, y: 590, z: 1.6 }, k(A('q') - 0.1, A('q') + 0.7));
  else if (t < A('cmt') - 0.1) cm = mixCam({ x: 270, y: 590, z: 1.6 }, MEET, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(MEET, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < A('outro') - 0.1) { const tr = { x: 270, y: 604, z: clamp(380 / (st.bx - st.rx + 90), 0.95, 3.8) }; cm = mixCam(WIDE, tr, k(A('ans1') - 0.15, A('ans1') + 0.45)); }
  else cm = mixCam({ x: 270, y: 604, z: 3.8 }, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}
const k1 = n => n.toFixed(1).padStart(4, '0');

// ---------------------------------------------------------------- the one scene
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T, st);
  inWorld(c, cm, () => world(c, t, cm, T, st));
  const eve = seg(t, A('opts'), A('cmt')) * (1 - seg(t, A('outro') - 0.2, A('outro') + 0.6)), night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  tint(c, '#ffba78', 0.3 * eve); tint(c, '#24347a', 0.8 * night); stars(c, t, night, toS(cm, 0, 560)[1]);
  if (night > 0) for (let i = 0; i < 24; i++) { const r = rng(i * 23 + 1), x = (r() * W + Math.sin(t * 0.7 + i) * 20), y = 560 + r() * 360 + Math.cos(t * 0.9 + i) * 14; glow(c, x, y, 10, '#d8ff7a', night * (0.4 + 0.6 * Math.abs(Math.sin(t * 2.3 + i)))); }
  // Mintu (screen space), with a trail during the blur of zig-zags
  const [mx, my] = toS(cm, st.fx, st.fy), ms = clamp(cm.z * 4.2, 13, 34);
  const blur = seg(t, T.zz0, T.zz0 + 0.2) * (1 - seg(t, T.zz1 - 0.1, T.zz1 + 0.2));
  if (blur > 0) { c.save(); c.globalAlpha = blur * 0.8; c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.beginPath();
    for (let j = 0; j <= 40; j++) { const tt = t - j * 0.01, tau = tauAt(tt, T), [px, py] = toS(cm, X0 + KM * flyKm(tau), RY - NOSE - 2 + Math.sin(j * 1.7) * 3); j ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); c.restore(); }
  const dir = st.tau < 1 && LEGS.find((l, i) => LEGS[i + 1] && LEGS[i + 1][0] > st.tau)?.[2] || 1;
  mintu(c, mx, my - ms * 0.3, ms, t, { dir, salute: t > T.mintu + 0.3 && t < T.mintu + 1.6 });
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.jw, 0.35);
  const ats = (x, y) => toS(cm, x, y), hk = hudK(t, T);
  // HUD: GAP + MINTU (the clock replaces MINTU in the answer, then MINTU comes back as 15.0)
  const gap = 20 - 20 * st.tau, mkm = 15 * st.tau, inBlur = t > T.zz0 + 0.1 && t < A('ans1') - 0.15;
  flipC(c, 138, 205, 'GAP', k1(Math.max(0, gap)), hk, { col: '#bfe0ff' });
  const clockOn = t >= A('ans1') - 0.15 && t < T.fly15;
  if (!clockOn) flipC(c, 400, 205, 'MINTU', inBlur ? '??.?' : k1(t >= T.fly15 ? 15 : mkm), hk, { col: t >= T.fly15 ? '#7CFC9A' : '#ffd3a6', chg: t >= T.fly15 ? t - T.fly15 : null });
  else { const mins = Math.round(60 * st.tau); flipC(c, 400, 205, 'GHADI', `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`, hk, { col: '#ffffff' }); }
  // floats: +12 KM, +2.4 KM
  { const [bx, by] = ats(babluX(0.8), RY - 70); floatTag(c, t, bx, by, '+12 KM', T.l1b - 0.1); const [rx, ry] = ats(rajuX(0.96), RY - 70); floatTag(c, t, rx, ry, '+2.4 KM', T.l2b - 0.1); }
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  { const k = KK(t, A('f1'), A('f2')), [x1, y1] = ats(st.rx, RY - 60), [x2] = ats(st.bx, 0);
    tag(c, x1, y1 - 24, 'RAJU', seg(t, A('f1') + 0.2, A('f1') + 0.5) * (1 - seg(t, A('hero') - 0.2, A('hero'))), { kind: 'white', cols: ['#2e8b57'], size: 20 });
    tag(c, x2, y1 - 24, 'BABLU', seg(t, A('f1') + 1.2, A('f1') + 1.5) * (1 - seg(t, A('hero') - 0.2, A('hero'))), { kind: 'white', cols: ['#c62828'], size: 20 }); }
  topTag(c, '20 KM DOOR', KK(t, A('f1'), A('f2')), { kind: 'tape', size: 32 });
  topTag(c, 'DONO: 10 KM/H', KK(t, A('f2'), A('hero')), { kind: 'tape', size: 30 });
  { const k = KK(t, A('f2') + 0.3, A('hero')), [x1, y1] = ats(st.rx, RY + 14), [x2] = ats(st.bx, 0); tag(c, x1, y1 + 20, '10 KM/H →', k, { kind: 'white', size: 17 }); tag(c, x2, y1 + 20, '← 10 KM/H', k, { kind: 'white', size: 17 }); }
  topTag(c, 'MINTU MAKKHI', KK(t, T.mintu, T.fif), { kind: 'white', cols: ['#3a4560'], size: 30 });
  topTag(c, ['MINTU MAKKHI:', '15 KM/H'], KK(t, T.fif, A('listen')), { kind: 'tape', size: 28 });
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, 'RAJU → BABLU', KK(t, A('act1'), A('act2')), { kind: 'tape', size: 30 });
  topTag(c, 'BABLU → RAJU', KK(t, A('act2'), T.zz0), { kind: 'tape', size: 30 });
  topTag(c, ['MILNE TAK', 'AAGE-PEECHE!'], KK(t, T.zz0, A('q')), { kind: 'red', size: 28 });
  // the question
  topTag(c, ['MINTU KUL', 'KITNA UDI?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 30 });
  { const qk = seg(t, A('q') + 0.5, A('q') + 1.1) * (1 - seg(t, T.td, T.td + 0.15)), qs = clamp(8 + 4 * cm.z, 13, 24); qMarks(c, t, mx, my - ms - qs * 0.6, qk, qs); }
  s3Overlay(c, t, T, { opts: ['A) ANGINAT', 'B) 20 KM', 'C) 15 KM', 'D) 10 KM'], winner: WINNER });
  // the answer
  topTag(c, ['CHAKKAR NAHI,', 'GHADI DEKHO!'], KK(t, A('ans1'), T.paas), { kind: 'red', size: 28 });
  topTag(c, ['10 + 10 =', '20 KM HAR GHANTE PAAS'], KK(t, T.paas, A('ans2')), { kind: 'tape', size: 24 });
  { const k = KK(t, T.paas + 0.2, A('ans2')), [x1, y1] = ats(st.rx, RY + 14), [x2] = ats(st.bx, 0); arrow(c, x1, y1 + 30, x1 + 60, y1 + 30, '#2e8b57', k, 5); arrow(c, x2, y1 + 30, x2 - 60, y1 + 30, '#c62828', k, 5); }
  topTag(c, ['20 KM →', '1 GHANTE MEIN MILE!'], KK(t, A('ans2'), A('ans3')), { kind: 'green', size: 26 });
  topTag(c, ['15 KM/H × 1 GHANTA', '= 15 KM'], KK(t, A('ans3'), A('win')), { kind: 'tape', size: 26 });
  answerTag(c, t, T, ['ANSWER:', 'C) 15 KM'], T.jw, 330);
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const atL = (s, id) => s.lines[K[id]].a, TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-19-fly', bg: '#59b4f0', cover: 0.3,
  ambience: tl => [{ type: 'birds', from: 0, to: tl.total, gain: 0.6 }, { type: 'wind', from: 0, to: tl.total, gain: 0.12 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES,
    sfx: [
      ...s3Sfx(K, TS),
      [s => atL(s, 'f1') + 0.3, 'whoosh', { dur: 1.4, gain: 0.12 }], [s => TS(s).km20, 'tick', { n: 5, gap: 0.24, gain: 0.25 }],
      [s => TS(s).mintu, 'whisper', { dur: 0.6, gain: 0.05 }], [s => TS(s).mintu, 'pop', { f: 900, gain: 0.3 }], [s => TS(s).fif, 'sparkle', { gain: 0.5 }],
      [s => TS(s).l1a, 'swish', { gain: 0.3 }], [s => TS(s).l1b - 0.1, 'pop', { f: 760, gain: 0.3 }], [s => TS(s).l1b - 0.05, 'chime', { notes: [79, 84], gain: 0.5 }],
      [s => TS(s).l2a, 'swish', { gain: 0.3 }], [s => TS(s).l2b - 0.1, 'pop', { f: 820, gain: 0.3 }],
      [s => TS(s).zz0, 'whoosh', { dur: 1.4, f: 800, f2: 3000, gain: 0.2 }], [s => TS(s).zz0, 'tick', { n: 14, gap: 0.09, gain: 0.2 }],
      [s => TS(s).clock, 'clank', { n: 1 }], [s => TS(s).m0, 'tick', { n: 10, gap: 0.3, gain: 0.3 }],
      [s => TS(s).m1, 'slap', { gain: 0.6 }], [s => TS(s).m1 + 0.05, 'cheer', { dur: 1.6, gain: 0.08 }],
      [s => TS(s).fly15, 'pop', { f: 700, gain: 0.3 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
