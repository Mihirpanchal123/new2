// लल्लू हलवाई की पहेली: "एक मौका" #20 (scripts/riddles-ek-mauka-types.md, T1), the Season 3 flow (shared parts: s3kit.mjs).
// Riddle (emoji maths): 3 plates of 4 laddus = 24 · 2 samosa pairs + 1 plate = 20 · 1 chai + 2 samosa pairs = 16.
// Question: a plate of 3 laddus + ONE samosa × chai = ?  Trap: A) 32 (missed both count changes: 8 + 6 × 4).
// Answer: B) 18. Laddu 2, samosa 3, chai 4 → 3 laddus = 6, and multiply first: 6 + 3 × 4 = 18.
// (C) 56 = both mistakes, D) 36 = right counts but left to right.)
// One location: Lalloo's mithai shop. The puzzle is chalked on his slate row by row; the HUD is a TOTAL counter
// (the row sums 24 / 20 / 16, then ?? until the answer, then 18).
// Make it:  node make.mjs --reel=riddle20
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { FONT } from '../engine.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS, chalk } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, KK, tint, stars,
  tag, topTag, flipC, confetti, NAV, GOLD, EN } from '../s3kit.mjs';

const WINNER = WINNERS[20];
// ---------------------------------------------------------------- the script
const { LINES, K } = s3Lines({
  winner: WINNER,
  setup: [
    { id: 'hero', text: 'ये हैं लल्लू हलवाई… और ये है इनकी आज की पहेली— हर मिठाई का एक नंबर!', gap: 0.2,
      wordTimes: [0.0, 0.24, 0.42, 0.86, 2.13, 2.4, 2.58, 2.75, 3.02, 3.34, 3.47, 4.31, 4.48, 4.9, 5.05, 5.3] },
  ],
  act: [
    { id: 'act1', text: 'पहली लाइन— लड्डू की तीन प्लेटें… बराबर चौबीस।', gap: 0.35 },
    { id: 'act2', text: 'दूसरी— समोसे की दो जोड़ी, और लड्डू की एक प्लेट… बराबर बीस।', gap: 0.35, wordTimes: [0.04, 0.51, 0.97, 1.14, 1.31, 1.93, 2.12, 2.45, 2.66, 2.91, 3.72, 4.26] },
    { id: 'act3', text: 'तीसरी— एक चाय, और समोसे की दो जोड़ी… बराबर सोलह।', gap: 0.4, wordTimes: [0.04, 0.68, 0.93, 1.55, 1.72, 2.0, 2.15, 2.32, 3.19, 4.02] },
  ],
  q: { id: 'q', text: 'अब आख़िरी लाइन— प्लेट, प्लस समोसा, गुणा चाय… बराबर कितना?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— बत्तीस। बी— अठारह। सी— छप्पन। डी— छत्तीस।', gap: 0.2, wordTimes: [0.04, 0.59, 1.49, 2.18, 2.75, 3.33, 3.96, 4.59] },
  ans: [
    { id: 'ans1', text: 'ध्यान से देखो— इस प्लेट में चार नहीं, सिर्फ़ तीन लड्डू हैं… और समोसा भी अकेला!', gap: 0.15 },
    { id: 'ans2', text: 'तीन प्लेट चौबीस, तो एक लड्डू दो का। समोसा तीन का, और चाय चार की।', gap: 0.15 },
    { id: 'ans3', text: 'तो तीन लड्डू छह… और गुणा पहले— तीन गुणा चार बारह, प्लस छह… जवाब है बी— अठारह!', gap: 0.1,
      wordTimes: [0.03, 0.23, 0.5, 1.15, 1.89, 2.1, 2.35, 2.95, 3.25, 3.5, 4.15, 4.85, 5.59, 6.42, 6.8, 7.45, 8.21] },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the set (world = screen at z 1)
const CT = 800;                                   // the counter top
const LX = 456;                                   // Lalloo's x
const SL = { x0: 24, x1: 372, y0: 290, y1: 770 }; // the slate
const ROWY = [385, 465, 545, 640], DIVY = 594, WORKY = 716;
const IX = [75, 157, 239], SYMX = [116, 198], EQX = 281, NX = 322;
// the rows: 3 icons, 2 signs, the result
const ROWS = [
  { icons: ['plate4', 'plate4', 'plate4'], syms: ['+', '+'], num: '24' },
  { icons: ['pair', 'pair', 'plate4'], syms: ['+', '+'], num: '20' },
  { icons: ['chai', 'pair', 'pair'], syms: ['+', '+'], num: '16' },
  { icons: ['plate3', 'one', 'chai'], syms: ['+', '×'], num: '?' },
];

// ---------------------------------------------------------------- the sweets (drawn at an icon centre, about 58 px wide)
function laddu(c, x, y, r) {
  cel(c, () => circ(c, x, y, r), '#f6a426', '#d27d10', [-r * 0.25, r * 0.22], 1.2);
  const g = rng(Math.round(x * 7 + y * 3));
  c.fillStyle = 'rgba(255,236,190,0.75)'; for (let i = 0; i < 6; i++) { const a = g() * 6.28, d = g() * r * 0.7; circ(c, x + Math.cos(a) * d, y + Math.sin(a) * d, 1.1); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,0.45)'; ell(c, x - r * 0.35, y - r * 0.4, r * 0.28, r * 0.18, -0.5); c.fill();
}
function plate(c, x, y, n) {
  cel(c, () => ell(c, x, y + 15, 29, 8.5), '#f7f7f2', '#cfcfc6', [0, 2], 1.3);
  ell(c, x, y + 14, 20, 5); c.fillStyle = '#e6e6de'; c.fill();
  const r = 8.6, bot = n === 4 ? [-17.2, 0, 17.2] : [-9, 9];
  for (const dx of bot) laddu(c, x + dx, y + 5, r);
  laddu(c, x, y - 9.5, r);
}
function samosa(c, x, y) {
  cel(c, () => { c.beginPath(); c.moveTo(x, y - 15); c.quadraticCurveTo(x + 3, y - 13, x + 15, y + 10); c.quadraticCurveTo(x, y + 14, x - 15, y + 10); c.quadraticCurveTo(x - 3, y - 13, x, y - 15); c.closePath(); }, '#eab452', '#c88a2c', [-3, 2], 1.3);
  c.strokeStyle = 'rgba(140,80,20,0.55)'; c.lineWidth = 1; for (let i = 0; i < 5; i++) { const px = x - 11 + i * 5.5; c.beginPath(); c.moveTo(px, y + 9.5); c.lineTo(px + 1.5, y + 6); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,0.4)'; ell(c, x - 4, y - 4, 2.2, 6, 0.3); c.fill();
}
function chai(c, x, y, t) {
  c.save(); c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 1.6; c.lineCap = 'round';
  for (const sd of [-1, 1]) { c.beginPath(); for (let i = 0; i <= 10; i++) { const yy = y - 15 - i * 1.6, xx = x + sd * 5 + Math.sin(i * 0.8 + t * 4 + sd) * 2.5; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); }
  c.restore();
  cel(c, () => { c.beginPath(); c.moveTo(x - 15, y - 10); c.lineTo(x + 15, y - 10); c.lineTo(x + 10, y + 16); c.quadraticCurveTo(x, y + 19, x - 10, y + 16); c.closePath(); }, '#c2643a', '#984424', [-3, 1], 1.3);
  ell(c, x, y - 10, 15, 4); c.fillStyle = '#c98a52'; c.fill(); c.lineWidth = 1.3; c.strokeStyle = '#5a2a14'; c.stroke();
  c.strokeStyle = 'rgba(255,220,190,0.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - 13, y - 3); c.lineTo(x + 12, y - 3); c.stroke();
}
function icon(c, kind, x, y, t) {
  if (kind === 'plate4') plate(c, x, y, 4);
  else if (kind === 'plate3') plate(c, x, y, 3);
  else if (kind === 'pair') { samosa(c, x - 13, y + 2); samosa(c, x + 13, y + 2); }
  else if (kind === 'one') samosa(c, x, y + 2);
  else if (kind === 'chai') chai(c, x, y + 2, t);
}

// ---------------------------------------------------------------- Lalloo halwai (front view, behind the counter; y = the counter top)
const SKIN = '#b9784f';
function lalloo(c, t, x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const lw = 2.4, sk = S(SKIN, 0.22), pose = o.pose || 'rest', ex = o.expr || 'smile', bob = Math.sin(t * 2.2) * 1.2;
  // the belly in a white vest
  cel(c, () => ell(c, 0, -50 + bob, 58, 68), '#f7f4ea', '#d8d2c0', [-5, 2], lw);
  c.fillStyle = SKIN; c.beginPath(); c.moveTo(-20, -110 + bob); c.quadraticCurveTo(0, -84 + bob, 20, -110 + bob); c.closePath(); c.fill();
  c.strokeStyle = '#d8d2c0'; c.lineWidth = 1.2; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 30, -112 + bob); c.quadraticCurveTo(sd * 46, -70 + bob, sd * 40, -20 + bob); c.stroke(); }
  // the red-check gamchha over his shoulder
  c.save(); c.translate(-36, -104 + bob); c.rotate(0.16);
  cel(c, () => rr(c, -11, -12, 22, 86, 6), '#d84343', '#a82e2e', [-1, 1], lw);
  c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 1.4; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-10, -4 + i * 11); c.lineTo(10, -4 + i * 11); c.stroke(); }
  c.beginPath(); c.moveTo(0, -11); c.lineTo(0, 72); c.stroke();
  c.restore();
  // the arms (bare: a sleeveless vest)
  const arm = (sd, el, hd, extra) => {
    const sh = [sd * 47, -100 + bob];
    cel(c, () => capsule(c, sh, el, 13, 11.5), SKIN, sk, [-1, 1], lw);
    cel(c, () => capsule(c, el, hd, 11.5, 10), SKIN, sk, [-1, 1], lw);
    if (extra === 'finger') { const d = [hd[0] - el[0], hd[1] - el[1]], n = Math.hypot(d[0], d[1]); cel(c, () => capsule(c, hd, [hd[0] + d[0] / n * 15, hd[1] + d[1] / n * 15], 4.2, 3.6), SKIN, sk, [0, 0], lw); }
    if (extra === 'thumb') cel(c, () => capsule(c, [hd[0], hd[1] - 4], [hd[0] + 1, hd[1] - 19], 4.6, 4), SKIN, sk, [0, 0], lw);
    cel(c, () => circ(c, hd[0], hd[1], 10.5), SKIN, sk, [-1, 1], lw);
  };
  const wave = Math.sin(t * 9) * 7;
  const R = { rest: [[62, -52], [50, -10]], wave: [[80, -122], [88 + wave, -162]], thumb: [[74, -108], [72, -146], 'thumb'], chin: [[54, -66], [22, -112]], cheeks: [[66, -96], [50, -140]] };
  const Lp = { rest: [[-62, -52], [-50, -10]], point: [[-84, -112], [-114, -134], 'finger'], cheeks: [[-66, -96], [-50, -140]] };
  const r = R[pose] || R.rest, l = Lp[pose] || Lp.rest;
  arm(-1, l[0], l[1], l[2]); arm(1, r[0], r[1], r[2]);
  // the head
  const hy = -150 + bob;
  for (const sd of [-1, 1]) cel(c, () => ell(c, sd * 33, hy + 4, 7, 9), SKIN, sk, [0, 0], lw);
  cel(c, () => circ(c, 0, hy, 34), SKIN, S(SKIN, 0.18), [-4, 3], lw);
  c.fillStyle = '#3a3232'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * 28, hy + 1, 7, 15, sd * 0.25, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,0.32)'; c.beginPath(); c.ellipse(-11, hy - 24, 11, 5, -0.35, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#d32f2f'; rr(c, -2.2, hy - 25, 4.4, 11, 2); c.fill();   // the tilak
  // brows
  const raise = ex === 'shock' ? -6 : ex === 'think' ? -2 : 0;
  c.strokeStyle = '#231b1b'; c.lineWidth = 4.5; c.lineCap = 'round';
  for (const sd of [-1, 1]) { const up = ex === 'think' && sd === 1 ? -4 : 0; c.beginPath(); c.moveTo(sd * 5, hy - 13 + raise + up); c.quadraticCurveTo(sd * 12, hy - 18 + raise + up, sd * 20, hy - 14 + raise + up); c.stroke(); }
  // eyes
  const blink = (t % 3.7) < 0.12 && ex !== 'shock';
  for (const sd of [-1, 1]) {
    const ex0 = sd * 12, ey = hy - 4;
    if (ex === 'grin' || blink || (ex === 'wink' && sd === 1)) { c.strokeStyle = '#231b1b'; c.lineWidth = 2.6; c.beginPath(); c.arc(ex0, ey + 2, 4.5, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); continue; }
    if (ex === 'shock') { circ(c, ex0, ey, 6.5); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = '#231b1b'; c.stroke(); circ(c, ex0, ey, 2.6); c.fillStyle = '#231b1b'; c.fill(); continue; }
    const lx = ex === 'think' ? -2 : 0, ly = ex === 'think' ? -2 : 0;
    ell(c, ex0 + lx, ey + ly, 3.6, 4.4); c.fillStyle = '#231b1b'; c.fill(); circ(c, ex0 + lx + 1, ey + ly - 1.5, 1.1); c.fillStyle = '#ffffff'; c.fill();
  }
  // the nose
  cel(c, () => ell(c, 0, hy + 6, 6.5, 5.5), S(SKIN, -0.05), S(SKIN, 0.2), [0, 1], 1.6);
  // the mouth (under the moustache)
  c.fillStyle = '#5a1e1e'; c.strokeStyle = '#231b1b'; c.lineWidth = 2;
  if (ex === 'shock') { ell(c, 0, hy + 24, 6, 7.5); c.fill(); c.stroke(); }
  else if (ex === 'grin' || ex === 'wink') { c.beginPath(); c.moveTo(-12, hy + 18); c.quadraticCurveTo(0, hy + 34, 12, hy + 18); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#e57373'; ell(c, 0, hy + 26, 5, 3); c.fill(); }
  else if (ex === 'think') { c.beginPath(); c.moveTo(-4, hy + 22); c.lineTo(7, hy + 20); c.stroke(); }
  else { c.beginPath(); c.moveTo(-10, hy + 19); c.quadraticCurveTo(0, hy + 27, 10, hy + 19); c.stroke(); }
  // the moustache: a thick curled handlebar
  c.fillStyle = '#231b1b';
  for (const sd of [-1, 1]) {
    c.beginPath(); c.moveTo(0, hy + 11);
    c.bezierCurveTo(sd * 10, hy + 7, sd * 20, hy + 9, sd * 25, hy + 14);
    c.bezierCurveTo(sd * 30, hy + 18, sd * 34, hy + 11, sd * 31, hy + 5);
    c.bezierCurveTo(sd * 37, hy + 12, sd * 31, hy + 23, sd * 20, hy + 20);
    c.bezierCurveTo(sd * 12, hy + 18, sd * 5, hy + 17, 0, hy + 17); c.closePath(); c.fill();
  }
  c.restore();
}

// ---------------------------------------------------------------- the shop
function shelf(c, t) {
  cel(c, () => rr(c, 392, 356, 140, 10, 2), '#8b5a2b', '#6b4020', [0, 2], 1.6);
  [['#e53935', 412], ['#43a047', 452], ['#fdd835', 492]].forEach(([col, x], i) => {
    cel(c, () => rr(c, x - 13, 320, 26, 36, 6), 'rgba(220,240,255,0.55)', 'rgba(160,190,210,0.55)', [0, 1], 1.4);
    const g = rng(i * 5 + 2); for (let k = 0; k < 9; k++) { circ(c, x - 8 + g() * 16, 336 + g() * 16, 3.2); c.fillStyle = k % 2 ? col : S(col, -0.25); c.fill(); }
    cel(c, () => rr(c, x - 15, 314, 30, 8, 3), '#c62828', '#8e1c1c', [0, 1], 1.4);
  });
  // a round wall clock
  cel(c, () => circ(c, 462, 448, 20), '#ffffff', '#d8d8d8', [-2, 1], 2);
  c.strokeStyle = NAV; c.lineWidth = 2.5; c.lineCap = 'round'; const a = t * 0.4;
  c.beginPath(); c.moveTo(462, 448); c.lineTo(462 + Math.cos(a - 1.57) * 13, 448 + Math.sin(a - 1.57) * 13); c.stroke();
  c.beginPath(); c.moveTo(462, 448); c.lineTo(462 + Math.cos(-0.7) * 9, 448 + Math.sin(-0.7) * 9); c.stroke();
}
function toran(c, t, y) {
  c.strokeStyle = '#6a4a20'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-40, y); for (let x = -40; x <= 580; x += 20) c.lineTo(x, y + Math.sin(x * 0.03) * 3); c.stroke();
  for (let i = 0; i < 31; i++) { const x = -30 + i * 20, yy = y + Math.sin(x * 0.03) * 3; if (i % 2) { c.fillStyle = '#3f9a4a'; poly(c, [[x - 6, yy], [x + 6, yy], [x, yy + 14 + Math.sin(t * 2 + i) * 1.5]]); c.fill(); }
    else { for (let k = 0; k < 3; k++) { circ(c, x, yy + 4 + k * 8, 5); c.fillStyle = k % 2 ? '#ffb300' : '#ff7a00'; c.fill(); } } }
}
function slate(c, t, T, st) {
  // the board
  cel(c, () => rr(c, SL.x0, SL.y0, SL.x1 - SL.x0, SL.y1 - SL.y0, 10), '#7a4826', '#5a3218', [5, 0], 3);
  rr(c, SL.x0 + 12, SL.y0 + 12, SL.x1 - SL.x0 - 24, SL.y1 - SL.y0 - 24, 6); c.fillStyle = '#26372f'; c.fill();
  for (let i = 0; i < 12; i++) { const r = rng(i * 17 + 2); c.fillStyle = 'rgba(255,255,255,0.03)'; ell(c, 50 + r() * 300, 320 + r() * 420, 30 + r() * 40, 10 + r() * 16); c.fill(); }
  chalk(c, 'AAJ KI PAHELI', 198, 326, 22, 1, { col: GOLD });
  c.strokeStyle = 'rgba(247,201,59,0.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(110, 344); c.lineTo(286, 344); c.stroke();
  // ans2: the row being used glows
  for (const [r, a, b] of st.hl) { const k = KK(t, a, b); if (k > 0) { rr(c, 34, ROWY[r] - 34, 330, 68, 10); c.fillStyle = `rgba(247,201,59,${0.22 * k})`; c.fill(); c.lineWidth = 2.5; c.strokeStyle = `rgba(247,201,59,${0.7 * k})`; c.stroke(); } }
  // the divider before the question row
  { const k = seg(t, T.r[3].i[0] - 0.4, T.r[3].i[0]); if (k > 0) { c.save(); c.setLineDash([10, 8]); c.strokeStyle = 'rgba(244,241,232,0.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(44, DIVY); c.lineTo(lerp(44, 352, k), DIVY); c.stroke(); c.restore(); } }
  // the rows
  ROWS.forEach((row, r) => {
    const R = T.r[r], y = ROWY[r];
    row.icons.forEach((kind, i) => { const k = seg(t, R.i[i], R.i[i] + 0.32); if (k <= 0) return; c.save(); c.translate(IX[i], y); const s = ease.back(clamp(k)); c.scale(s, s); icon(c, kind, 0, 0, t); c.restore(); });
    row.syms.forEach((sym, j) => chalk(c, sym, SYMX[j], y + 2, 30, seg(t, R.s[j], R.s[j] + 0.2)));
    chalk(c, '=', EQX, y + 2, 30, seg(t, R.eq, R.eq + 0.2));
    if (r < 3) chalk(c, row.num, NX, y + 3, 34, seg(t, R.n, R.n + 0.35));
    else {
      const qk = seg(t, R.n, R.n + 0.3) * (1 - seg(t, T.jw - 0.05, T.jw + 0.1));
      if (qk > 0) chalk(c, '?', NX, y + 3, 40, 1, { col: `rgba(247,201,59,${qk})` });
      chalk(c, '18', NX, y + 3, 34, seg(t, T.jw, T.jw + 0.35), { col: '#7CFC9A' });
    }
  });
  { const dk = seg(t, A_(T, 'ans1'), A_(T, 'ans1') + 0.4) * (1 - seg(t, A_(T, 'ans2') - 0.2, A_(T, 'ans2'))); if (dk > 0) { rr(c, 34, 352, 330, DIVY - 358, 8); c.fillStyle = `rgba(16,26,22,${0.62 * dk})`; c.fill(); } }
  // ans1: chalk rings round the plate of 3 and the lone samosa
  ring(c, IX[0], ROWY[3] - 2, 36, seg(t, T.ring1, T.ring1 + 0.45) * (1 - seg(t, A_(T, 'ans2') - 0.2, A_(T, 'ans2'))));
  ring(c, IX[1], ROWY[3] + 2, 30, seg(t, T.ring2, T.ring2 + 0.4) * (1 - seg(t, A_(T, 'ans2') - 0.2, A_(T, 'ans2'))));
  // ans3: the values under the question row, then the working
  const vk = (a) => seg(t, a, a + 0.3) * (1 - seg(t, A_(T, 'win') - 0.2, A_(T, 'win')));
  chalk(c, '6', IX[0], ROWY[3] + 38, 22, vk(T.chh), { col: '#7CFC9A' });
  chalk(c, '3', IX[1], ROWY[3] + 38, 22, vk(T.gun), { col: '#7CFC9A' });
  chalk(c, '4', IX[2], ROWY[3] + 38, 22, vk(T.gun + 0.15), { col: '#7CFC9A' });
  chalk(c, '= 6 + 12', 150, WORKY, 30, vk(T.b12), { col: '#f4f1e8' });
  chalk(c, '= 18', 292, WORKY, 30, vk(T.jw), { col: '#7CFC9A' });
}
function ring(c, x, y, r, k) {
  if (k <= 0) return; c.save(); c.strokeStyle = '#ff6b6b'; c.lineWidth = 4; c.lineCap = 'round';
  c.beginPath(); c.ellipse(x, y, r * 1.12, r * 0.92, -0.15, -1.2, -1.2 + Math.PI * 2.1 * ease.out(clamp(k))); c.stroke(); c.restore();
}
const A_ = (T, id) => T.A(id);
function counter(c, t) {
  cel(c, () => rr(c, -30, CT - 10, W + 60, 20, 4), '#9a6238', '#7a4826', [0, 3], 2.2);
  c.fillStyle = '#5a3218'; c.fillRect(-30, CT + 10, W + 60, H + 200);
  rr(c, 14, CT + 24, W - 28, 150, 8); c.fillStyle = '#e9f3f2'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#3a2210'; c.stroke();
  // the trays: laddus, jalebis, barfi
  for (const [x, kind] of [[100, 'laddu'], [270, 'jalebi'], [440, 'barfi']]) {
    cel(c, () => ell(c, x, CT + 140, 70, 14), '#c0c0c0', '#9a9a9a', [0, 2], 1.6);
    if (kind === 'laddu') { [[-30, 0], [-10, 0], [10, 0], [30, 0], [-20, -16], [0, -16], [20, -16], [-10, -32], [10, -32]].forEach(([dx, dy]) => laddu(c, x + dx, CT + 126 + dy, 10)); }
    if (kind === 'jalebi') for (let i = 0; i < 5; i++) { const jx = x - 40 + i * 20, jy = CT + 122 - (i % 2) * 12; c.strokeStyle = '#f39c12'; c.lineWidth = 5; c.beginPath(); for (let a = 0; a < 12; a += 0.3) { const rr2 = 2 + a * 0.9; a ? c.lineTo(jx + Math.cos(a) * rr2, jy + Math.sin(a) * rr2) : c.moveTo(jx, jy); } c.stroke(); }
    if (kind === 'barfi') for (let i = 0; i < 6; i++) { const bx = x - 42 + (i % 3) * 28, by = CT + 112 + Math.floor(i / 3) * 16; cel(c, () => rr(c, bx - 12, by - 6, 24, 13, 2), '#f5ecd0', '#d8c9a0', [0, 2], 1.3); c.fillStyle = '#cfd8dc'; c.fillRect(bx - 12, by - 6, 24, 3); }
  }
  c.fillStyle = 'rgba(255,255,255,0.35)'; poly(c, [[60, CT + 30], [110, CT + 30], [60, CT + 160]]); c.fill(); poly(c, [[330, CT + 30], [350, CT + 30], [300, CT + 160], [280, CT + 160]]); c.fill();
}
function awning(c, t, night) {
  // the shop sign
  cel(c, () => rr(c, 18, 92, W - 36, 54, 6), '#1f5e3a', '#164a2c', [0, 3], 2.4);
  c.lineWidth = 2.5; c.strokeStyle = GOLD; rr(c, 26, 99, W - 52, 40, 4); c.stroke();
  c.font = `900 26px ${FONT}`; c.fillStyle = GOLD; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('लल्लू मिष्ठान भंडार', W / 2, 121);
  // the striped awning with a scalloped edge
  for (let i = 0; i < 12; i++) { const x = -20 + i * 50; c.fillStyle = i % 2 ? '#ffffff' : '#d32f2f'; poly(c, [[x, 146], [x + 50, 146], [x + 54, 186], [x - 4, 186]]); c.fill();
    c.beginPath(); c.arc(x + 25, 186, 29, 0, Math.PI); c.fill(); }
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-20, 146); c.lineTo(W + 20, 146); c.stroke();
  // the string of bulbs
  for (let i = 0; i < 14; i++) { const x = 10 + i * 40, y = 198 + Math.sin(i * 1.3) * 3; c.fillStyle = ['#ffd54f', '#ff8a65', '#81d4fa', '#aed581'][i % 4]; circ(c, x, y, 4.5); c.fill(); if (night > 0) glow(c, x, y, 26, c.fillStyle, 0.55 * night * (0.8 + 0.2 * Math.sin(t * 5 + i))); }
}
function world(c, t, cm, T, st) {
  const v = view(cm);
  // the sky above the awning, with drifting clouds and a kite
  c.fillStyle = lin(c, 0, -200, 0, 200, [[0, '#59b4f0'], [1, '#cfeefe']]); c.fillRect(v.x0, v.y0, v.x1 - v.x0, 230 - v.y0);
  for (let i = 0; i < 4; i++) { const x = ((i * 170 + t * 8) % 760) - 110; c.fillStyle = 'rgba(255,255,255,0.92)'; for (const [dx, dy, r] of [[-14, 2, 10], [0, -4, 13], [15, 2, 9]]) { circ(c, x + dx, 22 + i * 16 + dy, r); c.fill(); } }
  { const kx = 410 + Math.sin(t * 0.7) * 14, ky = 44 + Math.cos(t * 0.9) * 6; c.save(); c.translate(kx, ky); c.rotate(0.2 + Math.sin(t * 1.3) * 0.1);
    poly(c, [[0, -16], [13, 0], [0, 16], [-13, 0]]); c.fillStyle = '#ec407a'; c.fill(); c.fillStyle = '#ffeb3b'; poly(c, [[0, -16], [13, 0], [0, 0]]); c.fill();
    c.strokeStyle = '#555'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(0, 16); c.quadraticCurveTo(-30, 60, -60, 120); c.stroke(); c.restore(); }
  // the wall
  c.fillStyle = '#f0c983'; c.fillRect(v.x0, 214, v.x1 - v.x0, CT - 214);
  c.fillStyle = 'rgba(160,90,30,0.06)'; for (let x = -40; x < 600; x += 46) c.fillRect(x, 214, 23, CT - 214);
  toran(c, t, 276);
  shelf(c, t);
  slate(c, t, T, st);
  lalloo(c, t, LX, CT, 1, { pose: st.pose, expr: st.expr });
  counter(c, t);
  awning(c, t, st.night);
}

// ---------------------------------------------------------------- the timeline
function times(L) {
  const T = s3Times(L, LINES), { A, B, Wd } = T;
  T.lal = Wd('hero', 'लल्लू', 0.12) - 0.05; T.pz = Wd('hero', 'पहेली', 0.5) - 0.1; T.num = Wd('hero', 'मिठाई', 0.75) - 0.1;
  // the rows: icons (i), signs (s), '=' (eq), the result (n)
  const row = (id, ic, eqW, nW, nF) => { const i = ic, s = [(i[0] + i[1]) / 2 + 0.05, (i[1] + i[2]) / 2 + 0.05], eq = Wd(id, eqW, nF - 0.12) - 0.05, n = Wd(id, nW, nF) - 0.02; return { i, s, eq, n }; };
  { const p = Wd('act1', 'प्लेट', 0.55) - 0.1; T.r = [row('act1', [p, p + 0.2, p + 0.4], 'बराबर', 'चौबीस', 0.85)]; }
  T.r.push(row('act2', [Wd('act2', 'समोसे', 0.22) - 0.05, Wd('act2', 'जोड़ी', 0.38) - 0.05, Wd('act2', 'प्लेट', 0.65) - 0.05], 'बराबर', 'बीस', 0.9));
  T.r.push(row('act3', [Wd('act3', 'चाय', 0.25) - 0.05, Wd('act3', 'समोसे', 0.45) - 0.05, Wd('act3', 'जोड़ी', 0.6) - 0.05], 'बराबर', 'सोलह', 0.9));
  { const q = { i: [Wd('q', 'प्लेट', 0.35) - 0.05, Wd('q', 'समोसा', 0.55) - 0.05, Wd('q', 'चाय', 0.72) - 0.05] };
    q.s = [Wd('q', 'प्लस', 0.45) - 0.05, Wd('q', 'गुणा', 0.65) - 0.05]; q.eq = Wd('q', 'बराबर', 0.82) - 0.05; q.n = Wd('q', 'कितना', 0.9) - 0.05; T.r.push(q); }
  // the answer
  T.ring1 = Wd('ans1', 'तीन', 0.5) - 0.1; T.ring2 = Wd('ans1', 'समोसा', 0.82) - 0.1;
  T.do2 = Wd('ans2', 'दो', 0.35) - 0.05; T.sam2 = Wd('ans2', 'समोसा', 0.55) - 0.05; T.chai2 = Wd('ans2', 'चाय', 0.8) - 0.05;
  T.chh = Wd('ans3', 'छह', 0.12) - 0.05; T.gun = Wd('ans3', 'गुणा', 0.3) - 0.05; T.b12 = Wd('ans3', 'बारह', 0.5) - 0.05;
  T.jw = Wd('ans3', 'अठारह', 0.92) - 0.05;
  return T;
}
function state(t, T) {
  const { A, B } = T, o = { pose: 'rest', expr: 'smile' };
  if (t >= A('hero') - 0.1 && t < T.pz) o.pose = 'wave';
  if (t >= T.lal + 0.4 && t < T.lal + 1.1) o.expr = 'wink';
  if (t >= T.pz && t < A('listen')) o.pose = 'point';
  if (t >= A('q') && t < A('ans1')) { o.pose = 'chin'; o.expr = 'think'; }
  if (t >= T.td && t < A('cmt')) { o.pose = 'cheeks'; o.expr = 'shock'; }
  if (t >= T.jw) { o.pose = 'thumb'; o.expr = 'grin'; }
  if (t >= A('outro') - 0.1) { o.pose = 'wave'; o.expr = 'smile'; }
  o.night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  // ans2: the row in use glows
  o.hl = [[0, A('ans2'), T.sam2], [1, T.sam2, T.chai2], [2, T.chai2, A('ans3')]];
  // the TOTAL counter
  const R = T.r;
  if (t < A('ans1') - 0.2) { o.tot = t < R[0].n ? '00' : t < R[1].n ? '24' : t < R[2].n ? '20' : '16'; o.chg = t - (t < R[0].n ? 0 : t < R[1].n ? R[0].n : t < R[2].n ? R[1].n : R[2].n); }
  else { o.tot = t < T.jw ? '??' : '18'; o.chg = t < T.jw ? t - A('ans1') : t - T.jw; o.fin = t >= T.jw; }
  return o;
}
function camAt(t, T) {
  const { A } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const WIDE = { x: 270, y: 480, z: 1 }, HERO = { x: 440, y: 640, z: 2.0 }, ZOOM = { x: 198, y: 470, z: 1.3 }, DIVE = { x: 198, y: 520, z: 1.42 };
  const QCAM = { x: 196, y: 616, z: 1.7 }, ANSC = { x: 300, y: 510, z: 1.06 };
  let cm;
  if (t < A('hero') - 0.1) cm = WIDE;
  else if (t < T.pz - 0.1) cm = mixCam(WIDE, HERO, k(A('hero') - 0.1, A('hero') + 0.6));
  else if (t < T.td) cm = mixCam(HERO, ZOOM, k(T.pz - 0.1, T.pz + 0.8));
  else if (t < A('cmt') - 0.1) cm = mixCam(ZOOM, DIVE, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(DIVE, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < A('ans2') - 0.1) cm = mixCam(WIDE, QCAM, k(A('ans1') - 0.15, A('ans1') + 0.45));
  else if (t < T.jw - 0.1) cm = mixCam(QCAM, ZOOM, k(A('ans2') - 0.1, A('ans2') + 0.5));
  else if (t < T.jw - 0.1) cm = ZOOM;
  else if (t < A('outro') - 0.1) cm = mixCam(ZOOM, ANSC, k(T.jw - 0.1, T.jw + 0.6));
  else cm = mixCam(ANSC, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}

// ---------------------------------------------------------------- the one scene
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T);
  inWorld(c, cm, () => world(c, t, cm, T, st));
  tint(c, '#24347a', 0.72 * st.night); stars(c, t, st.night, Math.max(0, toS(cm, 0, 150)[1]));
  if (st.night > 0) { const [x, y] = toS(cm, 198, 520); glow(c, x, y, 260 * cm.z, '#ffe0a0', 0.18 * st.night); }
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.jw, 0.35);
  const ats = (x, y) => toS(cm, x, y), hk = hudK(t, T) * (1 - seg(t, A('ans1') - 0.25, A('ans1') - 0.05) * (1 - seg(t, A('ans2') + 0.1, A('ans2') + 0.4)));
  // HUD: the TOTAL counter
  flipC(c, W / 2, 205, 'TOTAL', st.tot, hk, { chg: st.chg, col: st.fin ? '#7CFC9A' : '#ffffff' });
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  { const [x, y] = ats(LX, CT - 214); tag(c, x, y, 'LALLOO HALWAI', KK(t, T.lal, T.pz + 0.2), { kind: 'white', cols: ['#c62828'], size: 24 }); }
  topTag(c, ['HAR MITHAI =', 'EK NUMBER'], KK(t, T.num, A('listen')), { kind: 'tape', size: 28 });
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, 'PEHLI LINE', KK(t, A('act1'), A('act2')), { kind: 'tape', size: 30 });
  topTag(c, 'DOOSRI LINE', KK(t, A('act2'), A('act3')), { kind: 'tape', size: 30 });
  topTag(c, 'TEESRI LINE', KK(t, A('act3'), A('q')), { kind: 'tape', size: 30 });
  // the question
  topTag(c, ['AAKHIRI LINE', 'KITNA HOGA?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 26 });
  s3Overlay(c, t, T, { opts: ['A) 32', 'B) 18', 'C) 56', 'D) 36'], winner: WINNER, optY: [836, 900] });
  // the answer
  topTag(c, 'DHYAAN SE DEKHO!', KK(t, A('ans1'), T.ring1), { kind: 'green', size: 28 });
  { const [x, y] = ats(IX[0], ROWY[3] - 58); tag(c, clamp(x, 118, 422), y, ['4 NAHI,', 'SIRF 3!'], KK(t, T.ring1 + 0.2, A('ans2')), { kind: 'red', size: 20 }); }
  { const [x, y] = ats(IX[1] + 30, ROWY[3] + 62); tag(c, clamp(x, 118, 422), y, 'SAMOSA SIRF 1!', KK(t, T.ring2 + 0.2, A('ans2')), { kind: 'red', size: 20 }); }
  topTag(c, 'LADDU = 2', KK(t, T.do2, T.sam2), { kind: 'tape', size: 30 });
  topTag(c, 'SAMOSA = 3', KK(t, T.sam2, T.chai2), { kind: 'tape', size: 30 });
  topTag(c, 'CHAI = 4', KK(t, T.chai2, A('ans3')), { kind: 'tape', size: 30 });
  topTag(c, '3 LADDU = 6', KK(t, A('ans3'), T.gun), { kind: 'tape', size: 30 });
  topTag(c, ['GUNA PEHLE!', '3 × 4 = 12'], KK(t, T.gun, T.jw), { kind: 'tape', size: 26 });
  answerTag(c, t, T, ['ANSWER:', 'B) 18'], T.jw, 400);
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-20-mithai', bg: '#59b4f0', cover: 31.8,
  ambience: tl => [{ type: 'room', from: 0, to: tl.total, gain: 0.1 }, { type: 'birds', from: 0, to: tl.total, gain: 0.3 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES,
    sfx: [
      ...s3Sfx(K, TS),
      [s => TS(s).lal, 'bell', { gain: 0.3 }], [s => TS(s).lal + 0.45, 'pop', { f: 700, gain: 0.2 }],
      [s => TS(s).num, 'sparkle', { gain: 0.4 }],
      // the rows: a pop per sweet, chalk for the signs and results, the till for each total
      ...[0, 1, 2, 3].flatMap(r => [0, 1, 2].map(i => [s => TS(s).r[r].i[i], 'pop', { f: 420 + i * 80 + r * 20, gain: 0.26 }])),
      ...[0, 1, 2, 3].map(r => [s => TS(s).r[r].eq, 'scribble', { n: 3, gain: 0.1 }]),
      ...[0, 1, 2].map(r => [s => TS(s).r[r].n, 'coins', { gain: 0.22 }]),
      [s => TS(s).r[3].n, 'sparkle', { gain: 0.5 }],
      // the answer
      [s => TS(s).ring1, 'scribble', { n: 4, gain: 0.12 }], [s => TS(s).ring1 + 0.2, 'impact', { gain: 0.3 }],
      [s => TS(s).ring2, 'scribble', { n: 4, gain: 0.12 }], [s => TS(s).ring2 + 0.2, 'impact', { gain: 0.25 }],
      [s => TS(s).do2, 'pop', { f: 520, gain: 0.25 }], [s => TS(s).sam2, 'pop', { f: 580, gain: 0.25 }], [s => TS(s).chai2, 'pop', { f: 640, gain: 0.25 }],
      [s => TS(s).chh, 'scribble', { n: 2, gain: 0.1 }], [s => TS(s).gun, 'pop', { f: 700, gain: 0.25 }], [s => TS(s).b12, 'scribble', { n: 4, gain: 0.1 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }], [s => TS(s).jw + 0.1, 'coins', { gain: 0.3 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
