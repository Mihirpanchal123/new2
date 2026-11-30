// शर्मा सर का समोसा: "एक मौका" #24 (scripts/riddles-ek-mauka-types.md, T5), the Season 3 flow (shared parts: s3kit.mjs).
// Riddle (counting): a big triangle (a samosa) with 3 lines from the top corner to the base and 2 lines across, parallel
// to the base. How many triangles? Trap: A) 12 (the pieces). Answer: D) 30. Every triangle has its point at the top
// corner: pick any 2 of the 5 slanted lines (2 sides + 3 inside) = 10 pairs, times 3 flat lines (2 across + the base)
// = 30 (brute-force count in scratchpad types/verify.mjs).
// One location: Sharma Sir's classroom; he draws the samosa on the blackboard line by line. HUD: TRIANGLE (the examples
// shown, then 10 / 20 / 30 in the answer). Voice: ONE natural take (s3kit TAKE: aligned cuts).
// Make it:  node make.mjs --reel=riddle24
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS, chalk } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, KK, tint, stars, TAKE,
  tag, topTag, flipC, confetti, NAV, GOLD, EN } from '../s3kit.mjs';

const WINNER = WINNERS[24];
// ---------------------------------------------------------------- the script (inside a line only commas: one take)
const { LINES, K } = s3Lines({
  winner: WINNER, take: true,
  setup: [
    { id: 'hero', text: 'ये हैं शर्मा सर, और आज इन्होंने बोर्ड पर बनाया है, एक बड़ा सा समोसा!', gap: 0.2, wordTimes: [0.23, 0.36, 0.5, 0.85, 1.22, 1.51, 1.7, 2.24, 2.45, 2.6, 3, 3.37, 3.55, 3.92, 4.05] },
  ],
  act: [
    { id: 'act1', text: 'पहले, ऊपर वाले कोने से, नीचे तक, तीन लाइनें खींचीं।', gap: 0.3 },
    { id: 'act2', text: 'फिर, दो लाइनें आड़ी खींचीं, बिल्कुल नीचे वाली लाइन के बराबर।', gap: 0.3, wordTimes: [0.11, 0.35, 0.5, 1.09, 1.35, 1.99, 2.4, 2.65, 2.9, 3.2, 3.3] },
    { id: 'act3', text: 'ये छोटा सा भी त्रिकोण है, और ये बड़ा वाला भी त्रिकोण है।', gap: 0.35, wordTimes: [0.1, 0.64, 0.9, 1.02, 1.15, 1.45, 2.02, 2.25, 2.35, 2.55, 2.75, 2.87, 3.1] },
  ],
  q: { id: 'q', text: 'तो बताओ, इस समोसे में, कुल कितने त्रिकोण हैं?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— बारह, बी— अठारह, सी— चौबीस, डी— तीस।', gap: 0.2, wordTimes: [0.12, 0.66, 1.36, 2.03, 2.74, 3.4, 4.03, 4.59] },
  ans: [
    { id: 'ans1', text: 'हर त्रिकोण की चोटी, ऊपर वाला कोना ही है, और वहाँ से निकलती हैं, पाँच तिरछी लाइनें।', gap: 0.15, wordTimes: [0.17, 0.32, 0.75, 0.85, 1.41, 1.7, 1.95, 2.2, 2.3, 2.68, 2.85, 3.1, 3.2, 3.55, 4.04, 4.39, 4.62] },
    { id: 'ans2', text: 'इनमें से कोई भी दो चुनो, और नीचे कोई एक आड़ी लाइन, बस बन गया त्रिकोण!', gap: 0.15, wordTimes: [0.34, 0.55, 0.77, 1.02, 1.28, 1.42, 2.03, 2.25, 2.61, 2.78, 2.92, 3.1, 3.74, 3.86, 3.98, 4.12] },
    { id: 'ans3', text: 'पाँच में से दो, यानी दस जोड़ियाँ, और आड़ी लाइनें तीन, तो दस गुणा तीन, जवाब है डी, तीस!', gap: 0.1, wordTimes: [0.11, 0.42, 0.58, 0.72, 1.06, 1.42, 1.62, 2.46, 2.73, 3, 3.49, 4.03, 4.2, 4.42, 4.89, 5.49, 5.85, 6.45, 7.04] },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the figure (world = screen at z 1)
const AP = [230, 300], BY = 680, BX = [60, 145, 230, 315, 400];   // the top corner; the base; where the 5 slanted lines meet it
const FLATS = [300 + 380 / 3, 300 + 760 / 3, BY];                 // the 2 lines across + the base
const px = (k, y) => AP[0] + (BX[k] - AP[0]) * (y - AP[1]) / (BY - AP[1]);
const TRI = (i, j, f) => [AP, [px(i, FLATS[f]), FLATS[f]], [px(j, FLATS[f]), FLATS[f]]];
const PAIRS = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) PAIRS.push([i, j]);
const BOARD = { x0: 22, x1: 518, y0: 228, y1: 728 };
const COLS = ['#ff6b6b', '#4dd0e1', '#ffd54f', '#81c784', '#ba68c8', '#ff8a65', '#64b5f6', '#f06292', '#aed581', '#ffb74d'];

function chalkLine(c, a, b, p, o = {}) {
  if (p <= 0) return; const q = ease.out(clamp(p)), x = lerp(a[0], b[0], q), y = lerp(a[1], b[1], q);
  c.save(); c.lineCap = 'round';
  if (o.glow) { c.strokeStyle = o.glow; c.globalAlpha *= 0.35; c.lineWidth = (o.w || 4.5) + 9; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(x, y); c.stroke(); c.globalAlpha /= 0.35; }
  c.strokeStyle = o.col || 'rgba(246,243,232,0.95)'; c.lineWidth = o.w || 4.5; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(x, y); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(a[0] + 1.5, a[1] - 1); c.lineTo(x + 1.5, y - 1); c.stroke();
  c.restore();
}
function fillTri(c, pts, col, k, o = {}) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k);
  poly(c, pts); c.fillStyle = col; c.globalAlpha *= o.a ?? 0.55; c.fill(); c.globalAlpha /= o.a ?? 0.55;
  c.lineWidth = o.w || 5; c.strokeStyle = o.stroke || col; c.lineJoin = 'round'; poly(c, pts); c.stroke(); c.restore();
}
// the samosa itself: a golden triangle with crimped edges, drawn as the outline appears
function samosa(c, t, T) {
  const L = [AP, [BX[0], BY]], R = [AP, [BX[4], BY]], B0 = [[BX[0], BY], [BX[4], BY]];
  const k1 = seg(t, T.o0, T.o0 + 0.5), k2 = seg(t, T.o0 + 0.45, T.o0 + 0.95), k3 = seg(t, T.o0 + 0.9, T.o0 + 1.4), fk = seg(t, T.sam - 0.1, T.sam + 0.5);
  if (fk > 0) {
    c.save(); c.globalAlpha *= fk;
    poly(c, [AP, [BX[0], BY], [BX[4], BY]]); c.fillStyle = lin(c, 0, AP[1], 0, BY, [[0, '#f2c160'], [1, '#c98a2c']]); c.fill();
    const g = rng(5); c.fillStyle = 'rgba(120,70,20,0.35)'; for (let i = 0; i < 26; i++) { const yy = AP[1] + 40 + g() * (BY - AP[1] - 60), hw = (yy - AP[1]) / (BY - AP[1]) * 170 * 0.85; circ(c, AP[0] + (g() * 2 - 1) * hw, yy, 1.5 + g() * 2.5); c.fill(); }
    // the crimped edges
    c.fillStyle = '#d99a3a'; for (const side of [0, 4]) for (let i = 1; i < 12; i++) { const u = i / 12, x = lerp(AP[0], BX[side], u), y = lerp(AP[1], BY, u); circ(c, x, y, 6); c.fill(); }
    c.restore();
  }
  chalkLine(c, L[0], L[1], k1, { w: 6 }); chalkLine(c, R[0], R[1], k2, { w: 6 }); chalkLine(c, B0[0], B0[1], k3, { w: 6 });
}

// ---------------------------------------------------------------- Sharma Sir (front view; x, y = his waist)
const SKIN = '#c68d64';
function sharma(c, t, x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const lw = 2.4, sk = S(SKIN, 0.22), pose = o.pose || 'rest', ex = o.expr || 'smile', bob = Math.sin(t * 2) * 1;
  // legs + shoes
  for (const sd of [-1, 1]) cel(c, () => rr(c, sd * 4 - (sd < 0 ? 26 : 0), 0, 26, 210, 8), '#4a4a5a', '#36364a', [-1, 1], lw);
  // the shirt + the sweater vest
  cel(c, () => rr(c, -44, -150 + bob, 88, 160, 20), '#cfe0f5', '#a9c1e0', [-3, 1], lw);
  cel(c, () => { c.beginPath(); c.moveTo(-40, -136 + bob); c.lineTo(-14, -136 + bob); c.lineTo(0, -98 + bob); c.lineTo(14, -136 + bob); c.lineTo(40, -136 + bob); c.lineTo(42, 4 + bob); c.lineTo(-42, 4 + bob); c.closePath(); }, '#8a5a3a', '#6a4028', [-3, 1], lw);
  c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 1.5; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-38, -100 + i * 18 + bob); c.lineTo(38, -100 + i * 18 + bob); c.stroke(); }
  // the pen in his shirt pocket
  c.fillStyle = '#1565c0'; rr(c, 22, -128 + bob, 3, 14, 1); c.fill();
  // arms
  const arm = (sd, el, hd, extra) => {
    const sh = [sd * 40, -138 + bob];
    cel(c, () => capsule(c, sh, el, 12, 10.5), '#cfe0f5', '#a9c1e0', [-1, 1], lw);
    cel(c, () => capsule(c, el, hd, 10.5, 9), '#cfe0f5', '#a9c1e0', [-1, 1], lw);
    if (extra === 'stick') { c.save(); c.strokeStyle = '#8b5a2b'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(hd[0], hd[1]); c.lineTo(o.tip[0] - x, o.tip[1] - y); c.stroke(); c.restore(); }
    if (extra === 'chalk') { c.save(); c.translate(hd[0] - 6, hd[1] - 8); c.rotate(-0.6); c.fillStyle = '#f6f3e8'; c.fillRect(-3, -9, 6, 14); c.restore(); }
    if (extra === 'thumb') cel(c, () => capsule(c, [hd[0], hd[1] - 4], [hd[0] + 1, hd[1] - 18], 4.4, 3.8), SKIN, sk, [0, 0], lw);
    cel(c, () => circ(c, hd[0], hd[1], 9.5), SKIN, sk, [-1, 1], lw);
  };
  const R = { rest: [[54, -80], [50, -36]], thumb: [[62, -150], [62, -186], 'thumb'], chin: [[48, -100], [16, -178]], cheeks: [[58, -140], [40, -190]], wave: [[66, -160], [74 + Math.sin(t * 9) * 6, -204]] };
  const Lp = { rest: [[-54, -80], [-50, -36]], point: [[-72, -150], [-100, -176], 'stick'], chalk: [[-74, -164], [-104, -206], 'chalk'], cheeks: [[-58, -140], [-40, -190]] };
  const r = R[pose] || R.rest, l = Lp[pose] || Lp.rest;
  arm(-1, l[0], l[1], l[2]); arm(1, r[0], r[1], r[2]);
  // the head
  const hy = -188 + bob;
  cel(c, () => rr(c, -9, -162 + bob, 18, 14, 4), SKIN, sk, [0, 0], lw);   // neck
  for (const sd of [-1, 1]) cel(c, () => ell(c, sd * 29, hy + 4, 6, 8), SKIN, sk, [0, 0], lw);
  cel(c, () => ell(c, 0, hy, 30, 33), SKIN, S(SKIN, 0.18), [-4, 3], lw);
  // hair: neat, side-parted, grey at the temples
  c.fillStyle = '#2b2b2e'; c.beginPath(); c.moveTo(-30, hy - 2); c.quadraticCurveTo(-32, hy - 36, 0, hy - 36); c.quadraticCurveTo(30, hy - 36, 31, hy - 4); c.quadraticCurveTo(26, hy - 22, 6, hy - 24); c.quadraticCurveTo(-14, hy - 26, -22, hy - 14); c.quadraticCurveTo(-27, hy - 8, -30, hy - 2); c.fill();
  c.fillStyle = '#9a9aa2'; for (const sd of [-1, 1]) { ell(c, sd * 28, hy - 4, 3.5, 9); c.fill(); }
  c.strokeStyle = '#55555c'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-8, hy - 34); c.quadraticCurveTo(-6, hy - 26, -12, hy - 20); c.stroke();
  // brows
  const raise = ex === 'shock' ? -6 : ex === 'think' ? -2 : 0;
  c.strokeStyle = '#2b2b2e'; c.lineWidth = 3.4; c.lineCap = 'round';
  for (const sd of [-1, 1]) { const up = ex === 'think' && sd === 1 ? -4 : 0; c.beginPath(); c.moveTo(sd * 5, hy - 14 + raise + up); c.quadraticCurveTo(sd * 11, hy - 18 + raise + up, sd * 18, hy - 15 + raise + up); c.stroke(); }
  // eyes (behind the glasses)
  const blink = (t % 4.1) < 0.12 && ex !== 'shock';
  for (const sd of [-1, 1]) {
    const ex0 = sd * 11, ey = hy - 4;
    if (ex === 'grin' || blink || (ex === 'wink' && sd === 1)) { c.strokeStyle = '#231b1b'; c.lineWidth = 2.4; c.beginPath(); c.arc(ex0, ey + 2, 4, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); continue; }
    if (ex === 'shock') { circ(c, ex0, ey, 5.5); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.4; c.strokeStyle = '#231b1b'; c.stroke(); circ(c, ex0, ey, 2.2); c.fillStyle = '#231b1b'; c.fill(); continue; }
    const lx = ex === 'think' ? -2 : 0, ly = ex === 'think' ? -2 : 0;
    ell(c, ex0 + lx, ey + ly, 3.2, 3.9); c.fillStyle = '#231b1b'; c.fill(); circ(c, ex0 + lx + 1, ey + ly - 1.3, 1); c.fillStyle = '#ffffff'; c.fill();
  }
  // round spectacles
  c.strokeStyle = '#3a2a1a'; c.lineWidth = 2.2; for (const sd of [-1, 1]) { circ(c, sd * 11, hy - 4, 9); c.stroke(); }
  c.beginPath(); c.moveTo(-2, hy - 5); c.quadraticCurveTo(0, hy - 7, 2, hy - 5); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.25)'; for (const sd of [-1, 1]) { ell(c, sd * 11 - 3, hy - 8, 3, 2, -0.5); c.fill(); }
  // nose + a neat moustache + mouth
  cel(c, () => ell(c, 0, hy + 7, 5, 4.5), S(SKIN, -0.05), S(SKIN, 0.2), [0, 1], 1.4);
  c.fillStyle = '#2b2b2e'; c.beginPath(); c.moveTo(-12, hy + 15); c.quadraticCurveTo(0, hy + 10, 12, hy + 15); c.quadraticCurveTo(0, hy + 14, -12, hy + 15); c.fill();
  c.fillStyle = '#5a1e1e'; c.strokeStyle = '#231b1b'; c.lineWidth = 1.8;
  if (ex === 'shock') { ell(c, 0, hy + 22, 5, 6.5); c.fill(); c.stroke(); }
  else if (ex === 'grin' || ex === 'wink') { c.beginPath(); c.moveTo(-10, hy + 18); c.quadraticCurveTo(0, hy + 30, 10, hy + 18); c.closePath(); c.fill(); c.stroke(); }
  else if (ex === 'think') { c.beginPath(); c.moveTo(-4, hy + 21); c.lineTo(6, hy + 19); c.stroke(); }
  else { c.beginPath(); c.moveTo(-8, hy + 19); c.quadraticCurveTo(0, hy + 25, 8, hy + 19); c.stroke(); }
  c.restore();
}
// the class: three kids seen from behind, at their desks
function kids(c, t, k) {
  cel(c, () => rr(c, -30, 852, W + 60, 20, 4), '#a0683a', '#7a4826', [0, 3], 2.2);
  c.fillStyle = '#6a3c22'; c.fillRect(-30, 872, W + 60, 120);
  [[96, '#1f1a1a', 'plaits'], [262, '#2a201a', 'short'], [430, '#1a1414', 'ribbon']].forEach(([x, hair, st], i) => {
    const bob = Math.sin(t * 2 + i * 1.7) * 1.5 + (k > 0 ? -Math.abs(Math.sin(t * 9 + i)) * 4 * k : 0);
    cel(c, () => rr(c, x - 44, 880 + bob, 88, 90, 24), '#ffffff', '#d8d8d8', [-2, 1], 2.2);
    cel(c, () => circ(c, x, 846 + bob, 33), hair, S(hair, -0.2), [0, 0], 2.2);
    for (const sd of [-1, 1]) cel(c, () => ell(c, x + sd * 32, 850 + bob, 6, 8), '#c68d64', S('#c68d64', 0.2), [0, 0], 2);
    if (st === 'plaits') for (const sd of [-1, 1]) { cel(c, () => capsule(c, [x + sd * 22, 860 + bob], [x + sd * 26, 900 + bob], 8, 6), hair, hair, [0, 0], 2); c.fillStyle = '#e53935'; circ(c, x + sd * 26, 902 + bob, 5); c.fill(); }
    if (st === 'ribbon') { c.fillStyle = '#e53935'; poly(c, [[x - 4, 818 + bob], [x - 22, 808 + bob], [x - 20, 828 + bob]]); c.fill(); poly(c, [[x + 4, 818 + bob], [x + 22, 808 + bob], [x + 20, 828 + bob]]); c.fill(); circ(c, x, 818 + bob, 5); c.fill(); }
  });
}
function room(c, t, cm, st) {
  const v = view(cm);
  c.fillStyle = '#e9ddc2'; c.fillRect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0);
  c.fillStyle = '#9fc5c0'; c.fillRect(v.x0, v.y0, v.x1 - v.x0, 150 - v.y0);
  c.fillStyle = '#7fa9a4'; c.fillRect(v.x0, 146, v.x1 - v.x0, 8);
  c.fillStyle = 'rgba(120,90,50,0.06)'; for (let x = -40; x < 600; x += 40) c.fillRect(x, 154, 20, 700);
  // the clock + the "SILENCE PLEASE" chart above the board
  { const cx = 478, cy = 92; cel(c, () => circ(c, cx, cy, 22), '#ffffff', '#d8d8d8', [-2, 1], 2.2);
    c.strokeStyle = NAV; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(t * 0.5 - 1.57) * 14, cy + Math.sin(t * 0.5 - 1.57) * 14); c.stroke(); c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + 8, cy + 6); c.stroke(); }
  cel(c, () => rr(c, 28, 176, 92, 34, 4), '#fff59d', '#e6d77a', [0, 2], 2);
  c.font = `900 11px ${EN}`; c.fillStyle = '#c62828'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SILENCE', 74, 187); c.fillText('PLEASE', 74, 200);
  cel(c, () => rr(c, 420, 176, 92, 34, 4), '#b3e5fc', '#8cc8e6', [0, 2], 2);
  c.font = `900 13px ${EN}`; c.fillStyle = NAV; c.fillText('CLASS 5-B', 466, 194);
  // the blackboard
  cel(c, () => rr(c, BOARD.x0, BOARD.y0, BOARD.x1 - BOARD.x0, BOARD.y1 - BOARD.y0, 8), '#7a4826', '#5a3218', [5, 0], 3);
  rr(c, BOARD.x0 + 12, BOARD.y0 + 12, BOARD.x1 - BOARD.x0 - 24, BOARD.y1 - BOARD.y0 - 24, 5); c.fillStyle = '#26372f'; c.fill();
  for (let i = 0; i < 12; i++) { const r = rng(i * 13 + 4); c.fillStyle = 'rgba(255,255,255,0.03)'; ell(c, 60 + r() * 420, 270 + r() * 420, 30 + r() * 50, 10 + r() * 18); c.fill(); }
  chalk(c, 'DATE: 30/11', 92, 258, 15, 1, { col: 'rgba(246,243,232,0.7)' });
  // chalk + duster on the ledge
  cel(c, () => rr(c, BOARD.x0 + 6, BOARD.y1 - 10, BOARD.x1 - BOARD.x0 - 12, 10, 3), '#8b5a2b', '#6b4020', [0, 2], 1.6);
  c.fillStyle = '#f6f3e8'; c.fillRect(120, BOARD.y1 - 16, 18, 6); c.fillStyle = '#ffd54f'; c.fillRect(146, BOARD.y1 - 16, 14, 6);
  cel(c, () => rr(c, 380, BOARD.y1 - 22, 46, 14, 3), '#5d4037', '#3e2723', [0, 1], 1.6);
}
function board(c, t, T, st) {
  samosa(c, t, T);
  // act1: 3 lines from the top corner; act2: 2 lines across
  for (let k = 1; k <= 3; k++) chalkLine(c, AP, [BX[k], BY], seg(t, T.l[k - 1], T.l[k - 1] + 0.45));
  for (let f = 0; f < 2; f++) { const y = FLATS[f]; chalkLine(c, [px(0, y), y], [px(4, y), y], seg(t, T.f[f], T.f[f] + 0.45)); }
  // act3: two examples (a small one, a bigger one)
  const ek = (a) => seg(t, a, a + 0.25) * (1 - seg(t, A_(T, 'q') - 0.2, A_(T, 'q')));
  fillTri(c, TRI(0, 1, 0), '#ff6b6b', ek(T.small));
  fillTri(c, TRI(0, 2, 2), '#4dd0e1', ek(T.big), { a: 0.4 });
  // ans1: the 5 slanted lines glow, numbered at the base
  const gk = seg(t, T.five - 0.1, T.five + 0.3) * (1 - seg(t, A_(T, 'win') - 0.2, A_(T, 'win')));
  if (gk > 0) for (let k = 0; k < 5; k++) { const kk = gk * seg(t, T.five + k * 0.12, T.five + k * 0.12 + 0.2); chalkLine(c, AP, [BX[k], BY], kk, { col: GOLD, w: 5.5, glow: GOLD });
    if (kk > 0) { c.save(); c.globalAlpha *= kk; circ(c, BX[k], BY + 26, 13); c.fillStyle = GOLD; c.fill(); c.font = `900 15px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(k + 1), BX[k], BY + 27); c.restore(); } }
  // ans2: two worked examples (2 slanted + 1 flat)
  const xk = (a, b) => seg(t, a, a + 0.25) * (1 - seg(t, b - 0.15, b));
  { const k = xk(T.ex1, T.ex2); if (k > 0) { fillTri(c, TRI(1, 3, 1), '#ff8a65', k); chalkLine(c, [px(0, FLATS[1]), FLATS[1]], [px(4, FLATS[1]), FLATS[1]], k, { col: '#7CFC9A', w: 6, glow: '#7CFC9A' }); } }
  { const k = xk(T.ex2, A_(T, 'ans3')); if (k > 0) { fillTri(c, TRI(0, 4, 2), '#ba68c8', k, { a: 0.4 }); chalkLine(c, [BX[0], BY], [BX[4], BY], k, { col: '#7CFC9A', w: 6, glow: '#7CFC9A' }); } }
  // ans3: the 10 pairs flash on each flat line in turn (the counter runs 10 / 20 / 30)
  for (let f = 0; f < 3; f++) {
    const a = T.grp[f], b = f < 2 ? T.grp[f + 1] : T.tees; if (t < a || t > b + 0.1) continue;
    const u = clamp((t - a) / Math.max(0.3, (b - a) * 0.85)), n = Math.min(10, Math.floor(u * 10) + 1);
    for (let p = 0; p < n; p++) { const [i, j] = PAIRS[p], age = (t - a) - p * (b - a) * 0.085; fillTri(c, TRI(i, j, f), COLS[p], clamp(1 - age * 1.6) * 0.9 + 0.1, { a: 0.28, w: 3 }); }
    chalkLine(c, [px(0, FLATS[f]), FLATS[f]], [px(4, FLATS[f]), FLATS[f]], 1, { col: '#7CFC9A', w: 6, glow: '#7CFC9A' });
  }
  // at the answer: all three flat lines glow, "× 3"
  { const k = seg(t, T.tees, T.tees + 0.3) * (1 - seg(t, A_(T, 'win') - 0.2, A_(T, 'win'))); if (k > 0) for (let f = 0; f < 3; f++) chalkLine(c, [px(0, FLATS[f]), FLATS[f]], [px(4, FLATS[f]), FLATS[f]], k, { col: '#7CFC9A', w: 6, glow: '#7CFC9A' }); }
  // the question mark on the board
  { const qk = seg(t, T.qm, T.qm + 0.3) * (1 - seg(t, A_(T, 'ans1') - 0.2, A_(T, 'ans1'))); if (qk > 0) chalk(c, '?', 384, 410, 64, 1, { col: `rgba(247,201,59,${qk})` }); }
}
const A_ = (T, id) => T.A(id);
function world(c, t, cm, T, st) {
  room(c, t, cm, st);
  board(c, t, T, st);
  sharma(c, t, 466, 700, 1, { pose: st.pose, expr: st.expr, tip: st.tip });
  kids(c, t, st.cheer);
}

// ---------------------------------------------------------------- the timeline
function times(L) {
  const T = s3Times(L, LINES), { A, B, Wd } = T;
  T.sir = Wd('hero', 'शर्मा', 0.12) - 0.05; T.o0 = Wd('hero', 'बनाया', 0.55) - 0.1; T.sam = Wd('hero', 'समोसा', 0.85) - 0.1;
  { const a = Wd('act1', 'तीन', 0.7) - 0.15; T.l = [a, a + 0.4, a + 0.8]; }
  { const a = Wd('act2', 'आड़ी', 0.4) - 0.2; T.f = [a, a + 0.5]; }
  T.small = Wd('act3', 'छोटा', 0.2) - 0.1; T.big = Wd('act3', 'बड़ा', 0.6) - 0.1;
  T.qm = Wd('q', 'कितने', 0.75) - 0.05;
  T.five = Wd('ans1', 'पाँच', 0.75) - 0.1;
  T.ex1 = Wd('ans2', 'दो', 0.3) - 0.1; T.ex2 = Wd('ans2', 'त्रिकोण', 0.85) - 0.3;
  T.das = Wd('ans3', 'दस', 0.2) - 0.1; T.aadi = Wd('ans3', 'आड़ी', 0.4) - 0.1; T.gun = Wd('ans3', 'गुणा', 0.65) - 0.1;
  T.jw = Wd('ans3', 'तीस', 0.92) - 0.05; T.tees = T.jw;
  T.grp = [T.das, T.aadi + 0.1, T.gun + 0.1];
  return T;
}
function state(t, T) {
  const { A } = T, o = { pose: 'rest', expr: 'smile', cheer: 0 };
  if (t >= A('hero') - 0.1 && t < T.o0 - 0.2) { o.pose = 'wave'; }
  if (t >= T.sir + 0.4 && t < T.sir + 1.1) o.expr = 'wink';
  if (t >= T.o0 - 0.2 && t < A('q')) o.pose = 'chalk';
  if (t >= T.small - 0.2 && t < A('q')) { o.pose = 'point'; o.tip = t < T.big - 0.1 ? [208, 388] : [150, 600]; }
  if (t >= A('q') && t < A('ans1')) { o.pose = 'chin'; o.expr = 'think'; }
  if (t >= T.td && t < A('cmt')) { o.pose = 'cheeks'; o.expr = 'shock'; }
  if (t >= A('ans1') && t < T.jw) { o.pose = 'point'; o.tip = t < A('ans2') ? [AP[0] + 4, AP[1] + 8] : t < A('ans3') ? [300, 560] : [330, FLATS[2]]; }
  if (t >= T.jw) { o.pose = 'thumb'; o.expr = 'grin'; o.cheer = seg(t, T.jw, T.jw + 0.3) * (1 - seg(t, A('win') - 0.3, A('win'))); }
  if (t >= A('outro') - 0.1) { o.pose = 'wave'; o.expr = 'smile'; o.cheer = 0; }
  o.night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  // the TRIANGLE counter: the examples in the act, 10 / 20 / 30 in the answer
  if (t < A('ans1') - 0.2) { o.tot = t < T.small ? '00' : t < T.big ? '01' : '02'; o.chg = t - (t < T.small ? 0 : t < T.big ? T.small : T.big); }
  else { const g = T.grp, n = t < g[0] ? 0 : t < g[1] ? 10 : t < g[2] ? 20 : 30;
    o.tot = String(n).padStart(2, '0'); o.chg = t - (n === 0 ? A('ans1') : g[n / 10 - 1]); o.fin = t >= T.jw; }
  return o;
}
function camAt(t, T) {
  const { A } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const WIDE = { x: 270, y: 480, z: 1 }, HERO = { x: 455, y: 520, z: 2.1 }, BRD = { x: 236, y: 478, z: 1.24 }, DIVE = { x: 236, y: 500, z: 1.38 };
  const TOP = { x: 240, y: 470, z: 1.3 }, ANSC = { x: 300, y: 500, z: 1.04 };
  let cm;
  if (t < A('hero') - 0.1) cm = WIDE;
  else if (t < T.o0 - 0.3) cm = mixCam(WIDE, HERO, k(A('hero') - 0.1, A('hero') + 0.6));
  else if (t < T.td) cm = mixCam(HERO, BRD, k(T.o0 - 0.3, T.o0 + 0.5));
  else if (t < A('cmt') - 0.1) cm = mixCam(BRD, DIVE, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(DIVE, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < T.jw - 0.1) cm = mixCam(WIDE, TOP, k(A('ans1') - 0.15, A('ans1') + 0.5));
  else if (t < A('outro') - 0.1) cm = mixCam(TOP, ANSC, k(T.jw - 0.1, T.jw + 0.6));
  else cm = mixCam(ANSC, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}

// ---------------------------------------------------------------- the one scene
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T);
  inWorld(c, cm, () => world(c, t, cm, T, st));
  tint(c, '#24347a', 0.7 * st.night);
  if (st.night > 0) { const [x, y] = toS(cm, 270, 60); glow(c, x, y, 300 * cm.z, '#fff3c0', 0.22 * st.night); }
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.jw, 0.35);
  const ats = (x, y) => toS(cm, x, y), hk = hudK(t, T);
  flipC(c, W / 2, 205, 'TRIANGLE', st.tot, hk, { chg: st.chg, col: st.fin ? '#7CFC9A' : '#ffffff' });
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  { const [x, y] = ats(466, 452); tag(c, x, y, 'SHARMA SIR', KK(t, T.sir, T.o0), { kind: 'white', cols: ['#c62828'], size: 24 }); }
  topTag(c, ['BOARD PAR', 'EK SAMOSA!'], KK(t, T.sam - 0.1, A('listen')), { kind: 'tape', size: 28 });
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, ['UPAR SE', '3 LINE'], KK(t, A('act1'), A('act2')), { kind: 'tape', size: 28 });
  topTag(c, ['2 AADI', 'LINE'], KK(t, A('act2'), A('act3')), { kind: 'tape', size: 28 });
  { const [x, y] = ats(112, 372); tag(c, clamp(x, 80, 460), y, 'CHHOTA ✓', KK(t, T.small + 0.15, A('q')), { kind: 'red', size: 18 }); }
  { const [x, y] = ats(150, BY + 28); tag(c, clamp(x, 80, 460), y, 'BADA BHI ✓', KK(t, T.big + 0.15, A('q')), { kind: 'green', size: 18 }); }
  // the question
  topTag(c, ['KULL KITNE', 'TRIANGLE?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 28 });
  s3Overlay(c, t, T, { opts: ['A) 12', 'B) 18', 'C) 24', 'D) 30'], winner: WINNER, optY: [836, 900] });
  // the answer
  topTag(c, ['HAR TRIANGLE KI', 'CHOTI = UPAR KA KONA'], KK(t, A('ans1'), T.five), { kind: 'green', size: 22 });
  topTag(c, '5 TIRCHHI LINE', KK(t, T.five, A('ans2')), { kind: 'tape', size: 30 });
  topTag(c, ['KOI 2 TIRCHHI', '+ 1 AADI LINE'], KK(t, A('ans2'), A('ans3')), { kind: 'tape', size: 26 });
  topTag(c, '5 MEIN SE 2 = 10', KK(t, T.das, T.gun), { kind: 'tape', size: 30 });
  topTag(c, '10 × 3 = 30', KK(t, T.gun, A('win')), { kind: 'green', size: 32 });
  answerTag(c, t, T, ['ANSWER:', 'D) 30'], T.jw, 400);
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-24-samosa', bg: '#e9ddc2', cover: 27.6,
  ambience: tl => [{ type: 'room', from: 0, to: tl.total, gain: 0.1 }, { type: 'birds', from: 0, to: tl.total, gain: 0.25 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES, oneTake: TAKE,
    sfx: [
      ...s3Sfx(K, TS),
      [s => TS(s).sir, 'bell', { gain: 0.3 }], [s => TS(s).sir + 0.45, 'pop', { f: 700, gain: 0.2 }],
      [s => TS(s).o0, 'scribble', { n: 6, gain: 0.14 }], [s => TS(s).sam, 'sparkle', { gain: 0.45 }],
      ...[0, 1, 2].map(i => [s => TS(s).l[i], 'scribble', { n: 3, gain: 0.13 }]),
      ...[0, 1].map(i => [s => TS(s).f[i], 'scribble', { n: 3, gain: 0.13 }]),
      [s => TS(s).small, 'pop', { f: 520, gain: 0.28 }], [s => TS(s).big, 'pop', { f: 620, gain: 0.28 }],
      [s => TS(s).qm, 'sparkle', { gain: 0.45 }],
      [s => TS(s).five, 'riser', { dur: 0.8, gain: 0.12 }], ...[0, 1, 2, 3, 4].map(k => [s => TS(s).five + k * 0.12, 'pop', { f: 400 + k * 70, gain: 0.22 }]),
      [s => TS(s).ex1, 'pop', { f: 560, gain: 0.25 }], [s => TS(s).ex2, 'pop', { f: 640, gain: 0.25 }],
      ...[0, 1, 2].map(f => [s => TS(s).grp[f], 'tick', { n: 10, gap: 0.07, gain: 0.18 }]),
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }], [s => TS(s).jw + 0.1, 'applause', { dur: 1.6, gain: 0.08 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
