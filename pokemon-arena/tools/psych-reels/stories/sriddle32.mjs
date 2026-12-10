// रामानुजन वाली गली: "एक मौका" #32 (scripts/riddles-ek-mauka-s4.md, Season 4), the Season 3 flow (shared parts: s3kit.mjs).
// Riddle (Dudeney's Strand puzzle, the one Mahalanobis read to Ramanujan while he was cooking; the date differs between
// sources, so the voice gives none, and "कहते हैं"): a gali of 288 houses, numbered 1..288. At the friend's house, the sum
// of all the house numbers before it = the sum of all the house numbers after it. Which house? Trap: A) 144 (the middle).
// Answer: C) 204 (1+..+203 = 20,706 = 205+..+288). The numbers are checked below, at load time.
// One location: a long old-city gali; Chacha (the #17 hero: cream topi, white moustache) hunts for the house, a hanging
// shop tarazu is the HUD (BAAYAN JOD / DAAYAN JOD), the camera whips along the gali. Ramanujan is never drawn: the twist
// shows only a kadhai and a ladle. Voice: ONE natural take (s3kit TAKE: aligned cuts).
// Make it:  node make.mjs --reel=riddle32
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S, person, walk, joints, handAt } from '../paw.mjs';
import { accent } from '../adult.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS, DEVA } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, qMarks, KK, tint, stars, TAKE,
  tag, topTag, redStamp, confetti, NAV, GOLD, EN, PAPER } from '../s3kit.mjs';

const WINNER = WINNERS[32];

// ---------------------------------------------------------------- the numbers (checked when the story loads)
const N = 288, SUM = n => n * (n + 1) / 2, TOTAL = SUM(N);
const LEFT = h => SUM(h - 1), RIGHT = h => TOTAL - SUM(h);
[[TOTAL, 41616], [LEFT(100), 4950], [RIGHT(100), 36566], [LEFT(250), 31125], [RIGHT(250), 10241], [LEFT(204), 20706], [RIGHT(204), 20706],
  [LEFT(144), 10296], [RIGHT(144), 31176], [LEFT(175), 15225], [RIGHT(175), 26216], [LEFT(230), 26335], [RIGHT(230), 15051]]
  .forEach(([a, b], i) => { if (a !== b) throw new Error(`sriddle32: number check ${i} failed (${a} != ${b})`); });
{ const eq = []; for (let h = 1; h <= N; h++) if (LEFT(h) === RIGHT(h)) eq.push(h); if (eq.join() !== '204') throw new Error('sriddle32: the balance house is not unique 204: ' + eq); }

// ---------------------------------------------------------------- the script (inside a line only commas: one take)
const { LINES, K } = s3Lines({
  winner: WINNER, take: true,
  setup: [
    { id: 'f1', text: 'चाचा ढूँढ रहे हैं, पुराने दोस्त का घर, गली में हैं, पूरे दो सौ अठासी घर!', gap: 0.2 },
    { id: 'hero', text: 'दोस्त की चिट्ठी में, बस एक सुराग़ है।', gap: 0.2 },
    { id: 'f2', text: 'मेरे घर से पहले के सारे नंबरों का जोड़, बाद वाले सारे नंबरों के जोड़ के बराबर है!', gap: 0.2 },
  ],
  act: [
    { id: 'act1', text: 'चाचा पहुँचे घर नंबर सौ पर, बायाँ जोड़, पाँच हज़ार से कम, दायाँ, छत्तीस हज़ार से ऊपर!', gap: 0.3 },
    { id: 'act2', text: 'फिर भागे ढाई सौ पर, अब बायाँ, इकतीस हज़ार, और दायाँ, सिर्फ़ दस हज़ार!', gap: 0.3 },
  ],
  q: { id: 'q', text: 'तो बताओ, दोस्त का घर नंबर क्या है?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— एक सौ चौवालीस, बी— एक सौ पचहत्तर, सी— दो सौ चार, डी— दो सौ तीस।', gap: 0.2 },
  twist: { id: 'twist', text: 'पर जल्दी मत करना, कहते हैं, रामानुजन ने ये सवाल, खाना बनाते बनाते हल कर दिया था, तुम कितनी देर लगाओगे?', gap: 0.15 },
  ans: [
    // (the "दाईं तरफ़ के नंबर बड़े हैं" reason is on screen only: the voice ran past 78 s with it)
    { id: 'ans1', text: 'बीच वाला घर, एक सौ चौवालीस, कभी बराबर नहीं होगा।', gap: 0.15 },
    { id: 'ans2', text: 'घर दो सौ चार पर, बायाँ जोड़, बीस हज़ार सात सौ छह।', gap: 0.15 },
    { id: 'ans3', text: 'और दायाँ भी, बीस हज़ार सात सौ छह, जवाब है सी, दो सौ चार!', gap: 0.1 },
  ],
  hold: 1.0,
});
// measured word starts (scratchpad vid/onsets.mjs speech runs + sttcut.mjs slices on the cut take; the spread estimates
// were up to 0.5 s off on the option letters and the act numbers)
const WT = {
  f1: [0.16, 0.45, 0.72, 0.9, 1.22, 1.81, 2.35, 2.6, 3.22, 3.45, 3.6, 3.8, 4.0, 4.15, 4.3, 4.55],
  act1: [0.09, 0.33, 0.7, 0.9, 1.2, 1.33, 1.7, 1.97, 2.44, 2.7, 2.95, 3.17, 3.52, 4.07, 4.4, 4.68, 4.81],
  act2: [0.08, 0.28, 0.53, 0.75, 0.89, 1.21, 1.42, 2.18, 2.45, 3.02, 3.25, 3.83, 4.07, 4.26],
  opts: [0.13, 0.49, 0.72, 0.85, 1.56, 2.2, 2.4, 2.55, 3.26, 3.83, 4.05, 4.25, 4.76, 5.29, 5.48, 5.82],
  twist: [0.09, 0.26, 0.54, 0.72, 1.18, 1.45, 1.92, 2.45, 2.56, 2.67, 3.16, 3.4, 3.7, 3.95, 4.1, 4.25, 4.45, 5.02, 5.2, 5.4, 5.55],
  cmt2: [0.1, 0.41, 0.61, 0.9, 1.22, 1.54, 2.28, 2.55, 2.75, 3.0, 3.3, 3.42],
  ans1: [0.1, 0.35, 0.64, 1.13, 1.3, 1.52, 2.36, 2.6, 3.04, 3.3],
  ans3: [0.19, 0.4, 0.62, 1.11, 1.39, 1.75, 2.0, 2.15, 2.62, 2.95, 3.15, 3.77, 3.9, 4.02],
  win: [0.14, 0.49, 0.83, 0.95, 1.56, 1.72, 2.34, 2.6],
};
LINES.forEach(l => { if (WT[l.id]) { if (WT[l.id].length !== l.text.split(/\s+/).length) throw new Error(`sriddle32: wordTimes count for ${l.id}`); l.wordTimes = WT[l.id]; } });

// ---------------------------------------------------------------- the gali (world: z = 1 is a medium shot)
const HW = 124, GY = 790;                          // house width; the street level (door bottoms)
const hx = i => (i - 0.5) * HW;                    // the centre of house i
const WALLS = ['#e8a87c', '#f2d388', '#9cc9b5', '#c9a0dc', '#f4b6b6', '#a8c8e8', '#e9c46a', '#b5d99c', '#f0c9a0', '#d4b8e8'];
const DOORS = ['#2f6f9f', '#8b3a3a', '#3f7a4a', '#7a4a8a', '#a0622a', '#2a5a6a'];
const fmt = n => n == null ? '?' : Math.round(n).toLocaleString('en-US');

function sky(c, v) {
  c.fillStyle = lin(c, 0, v.y0, 0, 420, [[0, '#7ec3e8'], [1, '#d9eef5']]); c.fillRect(v.x0, v.y0, v.x1 - v.x0, 430 - v.y0);
}
function house(c, t, i, o) {
  const r = rng(i * 31 + 7), x = hx(i), wall = WALLS[i % WALLS.length], top = GY - 330 - Math.floor(r() * 3) * 60, x0 = x - HW / 2, lw = 2;
  const doorCol = DOORS[(i * 7) % DOORS.length];
  // the wall + a darker plinth
  cel(c, () => rr(c, x0 + 1, top, HW - 2, GY - top, 2), wall, S(wall, 0.18), [4, 0], lw);
  c.fillStyle = S(wall, 0.3); c.fillRect(x0 + 2, GY - 22, HW - 4, 20);
  // the roof parapet + a water tank on some
  c.fillStyle = S(wall, 0.12); c.fillRect(x0 - 2, top - 10, HW + 4, 12);
  if (r() < 0.45) { const tx = x0 + 18 + r() * 60; cel(c, () => rr(c, tx, top - 44, 34, 36, 6), '#2d2d2d', '#151515', [3, 0], 1.6); c.fillStyle = '#4a4a4a'; c.fillRect(tx + 4, top - 40, 26, 4); }
  if (r() < 0.25) { c.strokeStyle = '#555'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0 + HW - 26, top - 10); c.lineTo(x0 + HW - 26, top - 36); c.stroke(); ell(c, x0 + HW - 26, top - 40, 13, 9, -0.4); c.fillStyle = '#e8e8e8'; c.fill(); c.stroke(); }
  // upper floors: windows with shutters / a balcony grill
  for (let fy = GY - 250; fy > top + 30; fy -= 120) {
    const bal = r() < 0.4;
    cel(c, () => rr(c, x - 30, fy - 46, 60, 62, 4), '#3a3f55', '#2a2e40', [0, 0], 1.6);
    c.fillStyle = 'rgba(255,240,200,0.18)'; c.fillRect(x - 26, fy - 42, 52, 26);
    for (const sd of [-1, 1]) cel(c, () => rr(c, x + sd * 30 - (sd < 0 ? 14 : 0), fy - 46, 14, 62, 2), doorCol, S(doorCol, 0.25), [0, 0], 1.4);
    if (bal) { c.strokeStyle = '#2a2a2a'; c.lineWidth = 2; c.strokeRect(x - 44, fy + 2, 88, 22); for (let k = -40; k <= 40; k += 10) { c.beginPath(); c.moveTo(x + k, fy + 2); c.lineTo(x + k, fy + 24); c.stroke(); }
      if (r() < 0.6) { const pc = ['#e53935', '#43a047', '#fdd835'][Math.floor(r() * 3)]; c.fillStyle = '#8b5a2b'; c.fillRect(x + 22, fy - 8, 14, 10); c.fillStyle = pc; circ(c, x + 29, fy - 12, 8); c.fill(); } }
    else { c.fillStyle = S(wall, 0.25); c.fillRect(x - 36, fy + 16, 72, 6); }
  }
  // a laundry line on some
  if (r() < 0.3) { const ly = GY - 205; c.strokeStyle = '#555'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x0 + 8, ly); c.quadraticCurveTo(x, ly + 12, x0 + HW - 8, ly); c.stroke();
    ['#e53935', '#1e88e5', '#fdd835'].forEach((col, k) => { const cx = x0 + 26 + k * 32; c.fillStyle = col; rr(c, cx - 9, ly + 4 + (k === 1 ? 3 : 1), 18, 22, 3); c.fill(); }); }
  // the door (o.open 0..1 swings it in; o.lit glows it)
  const dw = 62, dh = 160, dx = x - dw / 2, dy = GY - dh;
  if (o.lit > 0) glow(c, x, dy + dh / 2, 150, '#ffd27a', 0.55 * o.lit);
  cel(c, () => rr(c, dx - 7, dy - 9, dw + 14, dh + 9, 4), S(wall, 0.35), S(wall, 0.45), [0, 0], lw);
  rr(c, dx, dy, dw, dh, 3); c.fillStyle = o.open > 0 ? '#ffe2a0' : '#1b1b1b'; c.fill();
  const dk = 1 - 0.85 * (o.open || 0);
  c.save(); c.translate(dx, dy); c.scale(dk, 1);
  cel(c, () => rr(c, 0, 0, dw, dh, 3), doorCol, S(doorCol, 0.25), [3, 0], lw);
  c.strokeStyle = S(doorCol, 0.35); c.lineWidth = 2; c.strokeRect(8, 12, dw - 16, 60); c.strokeRect(8, 84, dw - 16, 64);
  circ(c, dw - 10, 84, 3.5); c.fillStyle = GOLD; c.fill();
  c.restore();
  // a toran of mango leaves over some doors
  if (r() < 0.5) { c.strokeStyle = '#6a4a2a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(dx - 6, dy - 12); c.lineTo(dx + dw + 6, dy - 12); c.stroke();
    for (let k = 0; k < 6; k++) { const lx = dx - 2 + k * (dw + 4) / 5; c.fillStyle = k % 2 ? '#2e7d32' : '#43a047'; ell(c, lx, dy - 4, 3.5, 7); c.fill(); } }
  // the house-number plate (blue enamel)
  const py = dy - 34, hl = o.hl || 0;
  if (hl > 0) glow(c, x, py, 70, o.hlCol || '#fff3a0', 0.8 * hl);
  c.save(); c.translate(x, py); const ps = 1 + 0.25 * hl; c.scale(ps, ps);
  cel(c, () => rr(c, -30, -15, 60, 30, 6), o.hlCol && hl > 0.5 ? '#1e7a46' : '#1d4e9e', '#143a78', [0, 2], 2);
  c.strokeStyle = '#ffffff'; c.lineWidth = 1.5; rr(c, -26, -11, 52, 22, 4); c.stroke();
  c.font = `900 19px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(i), 0, 1);
  c.restore();
  // a drain pipe on the right edge
  c.fillStyle = '#8a8a8a'; c.fillRect(x0 + HW - 7, top + 4, 5, GY - top - 8);
}
// overhead wires between poles every 5 houses
function wires(c, v) {
  const p0 = Math.floor(v.x0 / (HW * 5)) - 1, p1 = Math.ceil(v.x1 / (HW * 5)) + 1;
  for (let p = p0; p <= p1; p++) {
    const xa = p * HW * 5, xb = xa + HW * 5;
    c.strokeStyle = '#2a2a2a'; c.lineWidth = 1.6;
    for (const [y, sag] of [[300, 26], [312, 34], [326, 22]]) { c.beginPath(); c.moveTo(xa, y); c.quadraticCurveTo((xa + xb) / 2, y + sag * 2, xb, y); c.stroke(); }
    cel(c, () => rr(c, xa - 4, 280, 8, GY - 280, 2), '#7a7a7a', '#5a5a5a', [1, 0], 1.6);
    c.fillStyle = '#5a5a5a'; c.fillRect(xa - 16, 292, 32, 5);
    // a street lamp on every pole (lit at night)
    cel(c, () => rr(c, xa + 2, 380, 22, 8, 3), '#5a5a5a', '#3a3a3a', [0, 0], 1.4);
  }
}
function street(c, t, v) {
  c.fillStyle = '#9a8f84'; c.fillRect(v.x0, GY, v.x1 - v.x0, v.y1 - GY);
  c.fillStyle = '#3a3a3a'; c.fillRect(v.x0, GY + 2, v.x1 - v.x0, 10);   // the open drain
  c.fillStyle = '#b5aa9e'; c.fillRect(v.x0, GY + 12, v.x1 - v.x0, 6);
  // paving bricks
  c.strokeStyle = 'rgba(60,50,40,0.18)'; c.lineWidth = 1.2;
  for (let y = GY + 40, row = 0; y < v.y1; y += 34, row++) { c.beginPath(); c.moveTo(v.x0, y); c.lineTo(v.x1, y); c.stroke();
    const off = row % 2 ? 0 : 40; for (let x = Math.floor((v.x0 - off) / 80) * 80 + off; x < v.x1; x += 80) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 34); c.stroke(); } }
}
// street props by house index: scooty, cycle, a cow-free chai tapri at house 3
function props(c, t, i) {
  const x = hx(i), r = rng(i * 17 + 3);
  if (i === 3) { // the chai tapri
    cel(c, () => rr(c, x - 50, GY - 70, 100, 70, 4), '#c0392b', '#962d22', [3, 0], 2); c.fillStyle = '#f4d03f'; c.fillRect(x - 54, GY - 92, 108, 22);
    c.font = `900 14px ${EN}`; c.fillStyle = '#8b2a1a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CHAI ₹10', x, GY - 81);
    for (let k = 0; k < 3; k++) { const a = (t * 0.7 + k / 3) % 1; c.fillStyle = `rgba(255,255,255,${0.5 * (1 - a)})`; circ(c, x + 20 + Math.sin(a * 6 + k) * 5, GY - 100 - a * 50, 5 + a * 8); c.fill(); }
    return;
  }
  if (i % 7 === 4) { // flower pots by the plinth
    [[-50, '#e53935'], [-36, '#fdd835']].forEach(([dx, col]) => { cel(c, () => rr(c, x + dx - 7, GY - 16, 14, 16, 2), '#b5651d', '#8b4513', [1, 0], 1.4); c.fillStyle = '#2e7d32'; circ(c, x + dx, GY - 22, 8); c.fill(); c.fillStyle = col; circ(c, x + dx + 2, GY - 25, 3.5); c.fill(); });
  } else if (i % 11 === 6) { // a cycle leaning on the wall
    const sx = x + 44; c.strokeStyle = '#2a2a2a'; c.lineWidth = 2.5;
    for (const wx of [sx - 18, sx + 18]) { circ(c, wx, GY - 14, 14); c.stroke(); }
    c.beginPath(); c.moveTo(sx - 18, GY - 14); c.lineTo(sx - 2, GY - 34); c.lineTo(sx + 14, GY - 34); c.lineTo(sx + 18, GY - 14); c.moveTo(sx - 2, GY - 34); c.lineTo(sx + 2, GY - 14); c.stroke();
  }
}
// the gali gate (before house 1) and the dead end (after house 288)
function gate(c) {
  const x = -70;
  for (const sd of [-1, 1]) cel(c, () => rr(c, x + sd * 46 - 12, 380, 24, GY - 380, 3), '#c9b49a', '#a8937a', [3, 0], 2);
  cel(c, () => { c.beginPath(); c.moveTo(x - 64, 390); c.quadraticCurveTo(x, 330, x + 64, 390); c.lineTo(x + 64, 410); c.quadraticCurveTo(x, 352, x - 64, 410); c.closePath(); }, '#c9b49a', '#a8937a', [0, 3], 2);
  cel(c, () => rr(c, x - 70, 300, 140, 56, 6), '#1d4e9e', '#143a78', [0, 3], 2.2);
  c.font = `900 17px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('PURANI GALI', x, 318); c.font = `900 14px ${EN}`; c.fillStyle = GOLD; c.fillText('GHAR 1 – 288', x, 340);
  // the wall of the main road beyond the gate, with posters
  cel(c, () => rr(c, -900, 520, 776, GY - 520, 2), '#d8c8a8', '#b8a888', [0, 0], 2);
  [['#e53935', -820], ['#1e88e5', -700], ['#fdd835', -560], ['#43a047', -420], ['#8e24aa', -300]].forEach(([col, px], k) => { c.save(); c.translate(px, 620 + (k % 2) * 30); c.rotate((k % 3 - 1) * 0.05); c.fillStyle = col; c.fillRect(-36, -44, 72, 88); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(-28, -34, 56, 10); c.fillRect(-28, -16, 40, 6); c.restore(); });
}
function deadEnd(c) {
  const x0 = N * HW;
  cel(c, () => rr(c, x0, 420, 700, GY - 420, 2), '#cbb79a', '#ab977a', [0, 0], 2);
  cel(c, () => rr(c, x0 + 40, 500, 150, 56, 6), '#c62828', '#962020', [0, 3], 2);
  c.font = `900 19px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('GALI KHATAM', x0 + 115, 528);
}

// ---------------------------------------------------------------- Chacha (the #17 hero: cream topi, white moustache, kurta + brown jacket)
const CH = { skin: '#c98c62', hair: '#e0dad0', hairStyle: 'neat', top: '#f4efe2', jacket: '#8a5a3a', kurta: true, pants: '#e8e1cf', shoes: '#4a3424', sole: '#2a1c14' };
const DOST = { skin: '#b58058', hair: '#d8d4cc', hairStyle: 'bald', top: '#f4f1e8', jacket: '#3f6a8a', kurta: true, pants: '#e3dccb', shoes: '#3a2a20', sole: '#2a1c14', glasses: true };
function headSpace(c, P, fn) {
  const J = joints(P), hu = 16 * J.u, f = P.flip ?? 1, L = Math.max(1.7, 2.7 * P.h / 500) / hu;
  c.save(); c.globalAlpha *= P.alpha ?? 1; c.translate(P.x, P.y); if (f < 0) c.scale(-1, 1); c.translate(J.head[0], J.head[1]); c.rotate(J.lean + (P.pose?.headTilt || 0)); c.scale(hu, hu);
  fn(L); c.restore();
}
function topi(c, P) {
  headSpace(c, P, L => {
    cel(c, () => { c.beginPath(); c.moveTo(-0.46, -0.26); c.lineTo(0.4, -0.34); c.quadraticCurveTo(0.36, -0.58, 0.18, -0.66); c.lineTo(-0.36, -0.6); c.quadraticCurveTo(-0.5, -0.5, -0.46, -0.26); c.closePath(); }, '#f6f2e6', '#d8d0bc', [0.04, 0.04], L);
    c.strokeStyle = '#cfc6b0'; c.lineWidth = L * 0.8; c.beginPath(); c.moveTo(-0.44, -0.34); c.lineTo(0.38, -0.41); c.stroke();
  });
}
function moustache(c, P) {
  headSpace(c, P, L => { cel(c, () => { c.beginPath(); c.moveTo(0.18, 0.2); c.quadraticCurveTo(0.34, 0.12, 0.5, 0.2); c.quadraticCurveTo(0.44, 0.27, 0.34, 0.23); c.quadraticCurveTo(0.26, 0.28, 0.18, 0.2); c.closePath(); }, '#efebe2', '#cfc8ba', [0, 0.02], L * 0.8); });
}
// one person: o = { walk (0..1), speed, flip, expr, pose, alpha, letter }
function man(c, t, style, x, y, h, o = {}) {
  const wk = o.walk || 0, wp = wk > 0 ? walk(t * (o.speed || 7) + (o.ph || 0), wk) : {};
  const pose = { ...wp, ...(o.pose || {}) };
  const P = { x, y, h, t, flip: o.flip ?? 1, pose, face: { expr: o.expr || 'neutral', look: o.look || [1, 0.1] }, alpha: o.alpha ?? 1, seed: style === CH ? 3 : 9, style };
  person(c, P);
  if (style === CH) { moustache(c, P); topi(c, P); }
  if (o.letter) { const [lx, ly] = handAt(P, 'F'); c.save(); c.translate(lx + 4 * (P.flip ?? 1), ly - 10); c.rotate(-0.15); cel(c, () => rr(c, -12, -16, 24, 30, 2), '#fbf6ea', '#dcd2bc', [1, 0], 1.6); c.strokeStyle = 'rgba(40,60,120,0.6)'; c.lineWidth = 1; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-8, -9 + k * 6); c.lineTo(8, -9 + k * 6); c.stroke(); } c.restore(); }
  return P;
}

// ---------------------------------------------------------------- the HUD: a hanging shop tarazu (screen space)
function tarazu(c, t, k, L, R, ang, fin) {
  if (k <= 0) return;
  c.save(); c.globalAlpha *= clamp(k * 2); const s = ease.back(clamp(k)); c.translate(W / 2, 192); c.scale(s, s);
  // the hook + the handle
  c.strokeStyle = '#5a4a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -30); c.lineTo(0, -6); c.stroke(); c.beginPath(); c.arc(0, -34, 6, 0, Math.PI * 2); c.stroke();
  c.save(); c.rotate(ang);
  cel(c, () => rr(c, -170, -5, 340, 10, 5), '#b8862b', '#8a6418', [0, 2], 2);
  cel(c, () => circ(c, 0, 0, 9), '#d9a520', '#b8860b', [0, 1], 2);
  c.restore();
  // the needle
  c.save(); c.rotate(ang); c.strokeStyle = '#c62828'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -4); c.lineTo(0, -26); c.stroke(); c.restore();
  // the two pans (number plates) hang straight down from the beam ends
  [[-1, 'BAAYAN JOD', L], [1, 'DAAYAN JOD', R]].forEach(([sd, lbl, v]) => {
    const ex = sd * 165 * Math.cos(ang), ey = sd * 165 * Math.sin(ang);
    c.strokeStyle = '#5a4a3a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex - 50, ey + 30); c.moveTo(ex, ey); c.lineTo(ex + 50, ey + 30); c.stroke();
    c.save(); c.translate(ex, ey + 62);
    c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 4; c.shadowBlur = 7; rr(c, -84, -32, 168, 68, 10); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
    c.font = `900 12px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(lbl, 0, -20);
    rr(c, -74, -9, 148, 38, 6); c.fillStyle = '#151515'; c.fill();
    c.font = `900 27px ${EN}`; c.fillStyle = fin ? '#7CFC9A' : '#ffffff'; c.fillText(fmt(v), 0, 11);
    c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(-74, 9, 148, 2);
    c.restore();
  });
  c.restore();
}

// ---------------------------------------------------------------- the letter (screen space)
function letter(c, t, T, k) {
  if (k <= 0) return;
  // upper right, so Chacha (lower left) stays in view under it
  c.save(); c.globalAlpha *= clamp(k * 2); const s = ease.back(clamp(k)); c.translate(330, 440); c.rotate(-0.025); c.scale(s, s);
  c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowOffsetY = 8; c.shadowBlur = 14; rr(c, -180, -140, 360, 280, 6); c.fillStyle = '#fbf6ea'; c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(80,110,180,0.25)'; c.lineWidth = 1; for (let y = -92; y < 130; y += 32) { c.beginPath(); c.moveTo(-164, y); c.lineTo(164, y); c.stroke(); }
  c.strokeStyle = 'rgba(200,60,60,0.35)'; c.beginPath(); c.moveTo(-146, -140); c.lineTo(-146, 140); c.stroke();
  const ink = '#1a3a8a', ln = (txt, y, a, size = 22, col = ink) => { const p = seg(t, a, a + 0.35); if (p <= 0) return; c.save(); c.globalAlpha *= p; c.font = `700 ${size}px ${DEVA}`; c.fillStyle = col; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText(txt, -134, y); c.restore(); };
  ln('प्यारे दोस्त,', -102, T.chi + 0.2, 23);
  ln('मेरे घर से पहले के सारे नंबरों', -60, T.lt1, 21);
  ln('का जोड़  =', -28, T.lt1 + 0.5, 22, '#c62828');
  ln('बाद वाले सारे नंबरों का जोड़!', 4, T.lt2, 21);
  ln('ढूँढ लो, अगर दिमाग है!', 52, T.lt3, 20, '#5a5a5a');
  ln('— तुम्हारा दोस्त', 96, T.lt3 + 0.3, 19, '#5a5a5a');
  c.restore();
}

// ---------------------------------------------------------------- the twist art: a kadhai on a stove, a ladle stirring, sums in the steam
function kadhai(c, t, k) {
  if (k <= 0) return;
  c.save(); c.globalAlpha *= clamp(k * 2); const s = ease.back(clamp(k)); c.translate(W / 2, 560); c.scale(s, s);
  rr(c, -160, -140, 320, 250, 22); c.fillStyle = 'rgba(28,42,77,0.78)'; c.fill();
  // the stove + flames
  cel(c, () => rr(c, -110, 60, 220, 26, 6), '#6a6a6a', '#4a4a4a', [0, 2], 2);
  for (let i = 0; i < 7; i++) { const fx = -60 + i * 20, fh = 14 + Math.abs(Math.sin(t * 9 + i)) * 10; c.fillStyle = i % 2 ? '#ffb300' : '#ff7043'; c.beginPath(); c.moveTo(fx - 6, 60); c.quadraticCurveTo(fx, 60 - fh * 1.6, fx + 6, 60); c.closePath(); c.fill(); }
  // the kadhai
  cel(c, () => { c.beginPath(); c.moveTo(-110, 0); c.quadraticCurveTo(0, 90, 110, 0); c.closePath(); }, '#3a3a3a', '#222', [0, 3], 2.4);
  for (const sd of [-1, 1]) { c.strokeStyle = '#3a3a3a'; c.lineWidth = 6; c.beginPath(); c.arc(sd * 120, 4, 12, sd < 0 ? Math.PI * 0.4 : -Math.PI * 0.6, sd < 0 ? Math.PI * 1.6 : Math.PI * 0.6); c.stroke(); }
  ell(c, 0, 0, 108, 14); c.fillStyle = '#d9a03a'; c.fill();   // the sabzi
  c.fillStyle = '#4caf50'; for (let i = 0; i < 6; i++) { circ(c, -70 + i * 28, -2 + Math.sin(i * 2 + t * 3) * 3, 5); c.fill(); }
  // the ladle, stirring in a circle
  const a = t * 4.2, lx = Math.cos(a) * 46, ly = Math.sin(a) * 6;
  c.strokeStyle = '#b0b0b0'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(lx, ly - 4); c.lineTo(lx + 60, ly - 96); c.stroke();
  c.fillStyle = '#8b5a2b'; c.save(); c.translate(lx + 60, ly - 96); c.rotate(-1.0); rr(c, -6, -26, 12, 34, 5); c.fill(); c.restore();
  ell(c, lx, ly, 14, 6); c.fillStyle = '#c0c0c0'; c.fill();
  // steam carrying sums
  ['1+2+3…', '∑', '= ?', '+', '…+288'].forEach((txt, i) => { const p = ((t * 0.45 + i / 5) % 1); c.save(); c.globalAlpha *= (1 - p) * 0.9; c.font = `900 ${18 + i % 2 * 6}px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.fillText(txt, -70 + i * 36 + Math.sin(p * 6 + i) * 10, -24 - p * 80); c.restore(); });
  c.restore();
}

// ---------------------------------------------------------------- the timeline
function times(L) {
  const T = s3Times(L, LINES), { A, B, Wd } = T;
  // the twist has its own text: the stamp after "पर जल्दी मत करना", the small tag on "खाना"
  T.td = Wd('twist', 'कहते', 0.25) - 0.25; T.miss = Wd('twist', 'खाना', 0.6) - 0.1;
  T.gali = Wd('f1', 'गली', 0.5) - 0.1; T.pan1 = B('f1') + 0.05;
  T.chi = Wd('hero', 'चिट्ठी', 0.3) - 0.15;
  T.lt1 = A('f2') - 0.05; T.lt2 = Wd('f2', 'बाद', 0.5) - 0.1; T.lt3 = Wd('f2', 'बराबर', 0.9) - 0.1;
  T.w1 = A('act1') - 0.12; T.l1 = Wd('act1', 'बायाँ', 0.4) - 0.05; T.r1 = Wd('act1', 'दायाँ', 0.75) - 0.05;
  T.w2 = A('act2') - 0.12; T.l2 = Wd('act2', 'बायाँ', 0.4) - 0.05; T.r2 = Wd('act2', 'दायाँ', 0.75) - 0.05;
  T.qm = Wd('q', 'नंबर', 0.6) - 0.1;
  T.w3 = A('ans1') - 0.12; T.big = A('ans1') + 0.15; T.m144 = Wd('ans1', 'चौवालीस', 0.6) - 0.1; T.nahi = Wd('ans1', 'कभी', 0.8) - 0.1;
  T.w4 = A('ans2') - 0.12; T.l3 = Wd('ans2', 'बायाँ', 0.45) - 0.05;
  T.r3 = Wd('ans3', 'दायाँ', 0.1) - 0.05; T.eq = T.r3 + 0.85; T.jw = Wd('ans3', 'चार', 0.92) - 0.05;
  return T;
}
// the HUD values: each event sets one side; the shown number rolls to it
function hudVals(t, T) {
  const EV = [
    // null = "?" (not counted yet); the beam stays level until both sides have a number
    [-1, null, null], [T.l1, 4950, undefined], [T.r1, undefined, 36566],
    [T.w2 + 0.3, null, null], [T.l2, 31125, undefined], [T.r2, undefined, 10241],
    [T.w3 + 0.2, null, null], [T.m144, 10296, 31176],
    [T.w4 + 0.2, null, null], [T.l3, 20706, undefined], [T.r3, undefined, 20706],
  ];
  let L = 0, R = 0, cL = -9, cR = -9, pL = 0, pR = 0;
  for (const [a, l, r] of EV) { if (t < a) break; if (l !== undefined) { pL = L; L = l; cL = a; } if (r !== undefined) { pR = R; R = r; cR = a; } }
  const roll = (from, to, a) => (to == null ? null : lerp(from || 0, to, ease.out(seg(t, a, a + 0.8))));
  return { L: roll(pL, L, cL), R: roll(pR, R, cR), rolling: t - Math.max(cL, cR) < 0.8 };
}
// where Chacha is (house) and what he does
function chachaAt(t, T) {
  const { A } = T;
  const arr = (h, a, from = 170) => { const p = seg(t, a, a + 0.65); return { x: hx(h) - 66 - from * (1 - ease.out(p)), walk: p < 1 ? 1 - p * 0.6 : 0, speed: 11 }; };
  if (t < T.w1 + 0.25) { // the gali entrance: walks in, reads the letter
    const p = seg(t, 0.2, A('hero')); return { x: lerp(-170, hx(1) - 66, ease.inOut(p)), walk: p > 0 && p < 1 ? 0.8 : 0, speed: 6.5, letter: t > T.chi - 0.1 };
  }
  if (t < T.w2 + 0.25) return arr(100, T.w1 + 0.3);
  if (t < T.w3 + 0.2) return arr(250, T.w2 + 0.3);
  if (t < T.w4 + 0.2) return arr(144, T.w3 + 0.3);
  return arr(204, T.w4 + 0.3);
}
function camAt(t, T) {
  const { A } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const C = (h, z, y = 600, dx = 0) => ({ x: hx(h) + dx, y, z });
  // (the street level GY lands near screen y 780 in every medium shot, so the houses fill the frame and the options sit on the street)
  const OPEN = { x: -40, y: 470, z: 0.78 }, END = { x: hx(N) + 140, y: 470, z: 0.82 }, HERO = { x: hx(1) + 70, y: 560, z: 1.35 }, MID = { x: hx(1) + 10, y: 530, z: 1.2 };
  const P100 = C(100, 1.2, 530, -30), P250 = C(250, 1.2, 530, -30), Q250 = C(250, 0.85, 440, -30);
  const P144 = C(144, 1.2, 530, -30), P204 = C(204, 1.2, 530, -20), DOOR = C(204, 1.4, 580, -20), NIGHT = C(204, 0.85, 440, 0);
  let cm;
  if (t < T.gali) cm = OPEN;
  else if (t < A('hero') - 0.2) cm = mixCam(OPEN, END, k(T.gali, T.pan1));
  else if (t < A('listen') - 0.1) cm = mixCam(END, HERO, k(A('hero') - 0.2, A('hero') + 0.35));
  else if (t < T.w1) cm = mixCam(HERO, MID, k(A('listen') - 0.1, A('listen') + 0.5));
  else if (t < T.w2) cm = mixCam(MID, P100, k(T.w1, T.w1 + 0.55));
  else if (t < A('q') - 0.1) cm = mixCam(P100, P250, k(T.w2, T.w2 + 0.55));
  else if (t < T.w3) cm = mixCam(P250, Q250, k(A('q') - 0.1, A('q') + 0.6));
  else if (t < T.w4) cm = mixCam(Q250, P144, k(T.w3, T.w3 + 0.55));
  else if (t < T.jw - 0.2) cm = mixCam(P144, P204, k(T.w4, T.w4 + 0.55));
  else if (t < A('outro') - 0.1) cm = mixCam(P204, DOOR, k(T.jw - 0.2, T.jw + 0.6));
  else cm = mixCam(DOOR, NIGHT, k(A('outro') - 0.1, A('outro') + 1.2));
  return cm;
}

// ---------------------------------------------------------------- the one scene
function world(c, t, cm, T, st) {
  const v = view(cm), { A } = T;
  sky(c, v);
  // a far skyline of roofs
  c.fillStyle = '#b9c9d6'; for (let x = Math.floor(v.x0 / 90) * 90; x < v.x1; x += 90) { const r = rng(Math.floor(x / 90) * 13 + 5); c.fillRect(x, 330 - r() * 90, 84, 200); }
  if (v.x0 < 0) gate(c);
  const i0 = Math.max(1, Math.floor(v.x0 / HW)), i1 = Math.min(N, Math.ceil(v.x1 / HW) + 1);
  for (let i = i0; i <= i1; i++) {
    const o = { open: 0, lit: 0, hl: 0 };
    if (i === 204) { o.open = seg(t, T.jw + 0.1, T.jw + 0.6); o.lit = Math.max(seg(t, T.jw, T.jw + 0.5) * 0.6, st.night); o.hl = seg(t, T.eq, T.eq + 0.3); o.hlCol = '#9cf7b8'; }
    if (i === st.hlHouse) { o.hl = Math.max(o.hl, st.hlK); if (i !== 204) o.hlCol = null; }
    house(c, t, i, o);
  }
  if (v.x1 > N * HW) deadEnd(c);
  wires(c, v);
  street(c, t, v);
  for (let i = Math.max(1, i0 - 1); i <= i1; i++) props(c, t, i);
  // street lamps glow at night
  if (st.night > 0) { const p0 = Math.floor(v.x0 / (HW * 5)), p1 = Math.ceil(v.x1 / (HW * 5)); for (let p = p0; p <= p1; p++) glow(c, p * HW * 5 + 13, 392, 140, '#ffe9a8', 0.5 * st.night); }
  // the friend, at house 204 after the door opens
  const fk = seg(t, T.jw + 0.35, T.jw + 0.8);
  if (fk > 0) man(c, t, DOST, hx(204) + 18 - 14 * ease.out(fk), GY, 196, { flip: -1, expr: 'happy', alpha: fk, pose: { armF: [1.5, -0.3], armB: [1.3, -0.2] } });
  // Chacha
  man(c, t, CH, st.cx, GY, 200, { walk: st.walk, speed: st.speed, flip: st.flip, expr: st.expr, letter: st.letter, pose: st.pose });
  if (st.sweat > 0) accent(c, 'sweat', st.cx + 30, GY - 205, 9, t, { k: st.sweat });
  // world tags: "BEECH" over house 144, the arrow to the bigger numbers
  { const k = KK(t, T.big, A('ans2')); if (k > 0) { tag(c, hx(144), GY - 248, 'BEECH', k, { kind: 'white', size: 20 });
    c.save(); c.globalAlpha *= k; c.strokeStyle = '#c62828'; c.fillStyle = '#c62828'; c.lineWidth = 6; c.beginPath(); c.moveTo(hx(144) + 50, GY - 300); c.lineTo(hx(144) + 140, GY - 300); c.stroke();
      poly(c, [[hx(144) + 158, GY - 300], [hx(144) + 136, GY - 314], [hx(144) + 136, GY - 286]]); c.fill(); c.restore();
    tag(c, hx(144) + 100, GY - 346, ['DAAYEN', 'BADE NUMBER'], k, { kind: 'red', size: 16 }); } }
}
function state(t, T) {
  const { A } = T, ch = chachaAt(t, T), o = { cx: ch.x, walk: ch.walk, speed: ch.speed, flip: 1, expr: 'confident', letter: ch.letter, pose: {}, sweat: 0 };
  if (ch.letter && t < T.w1) { o.pose = { armF: [1.25, -0.9], headTilt: 0.12 }; o.expr = t > T.lt3 ? 'surprised' : 'neutral'; }
  if (t > T.l1 && t < T.w2) o.expr = 'annoyed';
  if (t > T.l2 && t < A('q')) { o.expr = 'tired'; o.sweat = seg(t, T.l2, T.l2 + 0.3); o.pose = { lean: 0.08, headTilt: 0.1 }; }
  if (t >= A('q') && t < T.w3) { o.expr = 'surprised'; o.pose = { armF: [2.6, 0.9] }; }
  if (t > T.m144 && t < T.w4) o.expr = 'annoyed';
  if (t > T.eq) { o.expr = 'happy'; o.pose = { armF: [1.6, -0.2], armB: [1.4, -0.2] }; o.cx += 24 * ease.out(seg(t, T.jw + 0.5, T.jw + 1)); }
  o.night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  o.eve = seg(t, A('q'), A('ans3')) * 0.22;
  // the highlighted house plate
  if (t > T.w1 + 0.4 && t < T.w2) { o.hlHouse = 100; o.hlK = seg(t, T.w1 + 0.5, T.w1 + 0.8); }
  else if (t > T.w2 + 0.4 && t < T.w3) { o.hlHouse = 250; o.hlK = seg(t, T.w2 + 0.5, T.w2 + 0.8); }
  else if (t > T.w3 + 0.4 && t < T.w4) { o.hlHouse = 144; o.hlK = seg(t, T.w3 + 0.5, T.w3 + 0.8); }
  else if (t > T.w4 + 0.4) { o.hlHouse = 204; o.hlK = seg(t, T.w4 + 0.5, T.w4 + 0.8); }
  return o;
}
// speed streaks while the camera whips along the gali
function streaks(c, t, v) {
  const k = clamp((v - 25) / 160); if (k <= 0) return;
  c.save(); c.globalAlpha = 0.5 * k; c.strokeStyle = '#ffffff'; c.lineCap = 'round';
  for (let i = 0; i < 22; i++) { const r = rng(i * 19 + Math.floor(t * 20)), y = 200 + r() * 700, x = r() * W, l = 80 + r() * 220; c.lineWidth = 1.5 + r() * 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y); c.stroke(); }
  c.restore();
}
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm0 = camAt(t, T), cm = breathe(cm0, t);
  inWorld(c, cm, () => world(c, t, cm, T, st));
  tint(c, '#f0a060', st.eve * (1 - st.night));
  tint(c, '#24347a', 0.7 * st.night);
  if (st.night > 0) stars(c, t, st.night, H * 0.25);
  { const p = camAt(t - 1 / 60, T); streaks(c, t, Math.abs(cm0.x - p.x) * cm0.z); }
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.eq, 0.3);
  // the house-number counter while the camera runs down the gali
  { const k = seg(t, T.gali, T.gali + 0.2) * (1 - seg(t, A('hero') - 0.3, A('hero') - 0.1)); if (k > 0) { const n = clamp(Math.round(cm0.x / HW + 0.5), 1, N);
    c.save(); c.globalAlpha *= k; c.translate(W / 2, 300); cel(c, () => rr(c, -90, -40, 180, 80, 12), '#1d4e9e', '#143a78', [0, 3], 3); c.strokeStyle = '#fff'; c.lineWidth = 2.5; rr(c, -82, -32, 164, 64, 8); c.stroke();
      c.font = `900 46px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(n), 0, 3); c.restore(); } }
  // the HUD tarazu
  const hk = hudK(t, T), hv = hudVals(t, T);
  { const l = hv.L, r = hv.R, fin = t > T.eq;
    const ang = l == null || r == null ? 0.015 * Math.sin(t * 3) : 0.17 * clamp((r - l) / Math.max(l, r, 1), -1, 1) + 0.012 * Math.sin(t * 5) * (fin ? 0 : 1);
    tarazu(c, t, hk, hv.L, hv.R, fin ? 0 : ang, fin); }
  const ats = (x, y) => toS(cm, x, y);
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  topTag(c, '288 GHAR!', KK(t, T.gali, A('hero')), { kind: 'tape', size: 32 });
  topTag(c, 'CHITTHI KA SURAAG', KK(t, A('hero'), A('f2')), { kind: 'white', size: 26 });
  topTag(c, ['PEHLE KA JOD', '= BAAD KA JOD'], KK(t, A('f2'), A('listen')), { kind: 'tape', size: 26 });
  letter(c, t, T, seg(t, T.chi, T.chi + 0.3) * (1 - seg(t, A('listen') - 0.15, A('listen') + 0.1)));
  { const [x, y] = ats(st.cx, GY - 250); tag(c, clamp(x, 90, 450), y, 'CHACHA', KK(t, A('f1') + 0.1, T.gali), { kind: 'white', cols: ['#c62828'], size: 22 }); }
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, 'GHAR 100?', KK(t, A('act1'), A('act2')), { kind: 'tape', size: 30 });
  topTag(c, 'GHAR 250?', KK(t, A('act2'), A('q')), { kind: 'tape', size: 30 });
  tag(c, W / 2, 354, 'DAAYAN BHARI! ✗', KK(t, T.r1 + 0.6, A('act2')), { kind: 'red', size: 20 });
  tag(c, W / 2, 354, 'AB BAAYAN BHARI! ✗', KK(t, T.r2 + 0.6, A('q')), { kind: 'red', size: 20 });
  // the question
  topTag(c, ['DOST KA', 'GHAR NUMBER?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 28 });
  { const [x, y] = ats(st.cx + 10, GY - 230); qMarks(c, t, x, y, seg(t, T.qm, T.qm + 0.4) * (1 - seg(t, A('twist') - 0.2, A('twist'))), 22); }
  s3Overlay(c, t, T, { opts: ['A) 144', 'B) 175', 'C) 204', 'D) 230'], winner: WINNER, optY: [810, 880], twistArt: kadhai, missTag: 'RAMANUJAN NE KHANA BANATE SOLVE KIYA!' });
  // the answer
  topTag(c, ['DAAYEN NUMBER BADE', '→ BEECH WALA 144?'], KK(t, A('ans1'), T.nahi), { kind: 'tape', size: 23 });
  topTag(c, '144: KABHI NAHI!', KK(t, T.nahi, A('ans2')), { kind: 'red', size: 30 });
  topTag(c, 'GHAR 204', KK(t, A('ans2'), T.eq), { kind: 'tape', size: 32 });
  topTag(c, '20,706 = 20,706', KK(t, T.eq, A('win')), { kind: 'green', size: 32 });
  answerTag(c, t, T, ['ANSWER:', 'C) 204'], T.jw, 372);
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-32-gali', bg: '#d9eef5', cover: 34,
  ambience: tl => [{ type: 'city', from: 0, to: tl.total, gain: 0.12 }, { type: 'birds', from: 0, to: tl.total, gain: 0.15 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES, oneTake: TAKE,
    sfx: [
      ...s3Sfx(K, TS),
      [s => TS(s).gali, 'whoosh', { dur: 1.2, gain: 0.3 }], [s => TS(s).gali + 0.1, 'tick', { n: 14, gap: 0.1, gain: 0.12 }],
      [s => TS(s).chi, 'paper', { gain: 0.35 }], [s => TS(s).lt1, 'scribble', { n: 6, gain: 0.08 }], [s => TS(s).lt2, 'scribble', { n: 6, gain: 0.08 }],
      ...['w1', 'w2', 'w3', 'w4'].map(w => [s => TS(s)[w], 'whoosh', { dur: 0.55, gain: 0.3 }]),
      ...['w1', 'w2', 'w3', 'w4'].map(w => [s => TS(s)[w] + 0.42, 'run', { n: 4, gain: 0.3 }]),
      ...['l1', 'r1', 'l2', 'r2', 'l3', 'r3'].map(w => [s => TS(s)[w], 'tick', { n: 8, gap: 0.08, gain: 0.16 }]),
      [s => TS(s).m144, 'tick', { n: 8, gap: 0.08, gain: 0.16 }],
      [s => TS(s).r1 + 0.75, 'clank', { n: 1, gain: 0.4 }], [s => TS(s).r2 + 0.75, 'clank', { n: 1, gain: 0.4 }], [s => TS(s).m144 + 0.75, 'thud', { gain: 0.5 }],
      [s => TS(s).nahi, 'pop', { f: 300, gain: 0.3 }],
      [s => TS(s).eq, 'chime', { gain: 0.8 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }], [s => TS(s).jw + 0.1, 'knock', { gain: 0.4 }], [s => TS(s).jw + 0.15, 'applause', { dur: 1.6, gain: 0.08 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
