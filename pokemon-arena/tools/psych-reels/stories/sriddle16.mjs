// कालू कीड़ा: "एक मौका" Season 3 #16 (scripts/riddles-ek-mauka-s3.md), the newww.mp4 flow (like #15, shared parts in s3kit.mjs).
// Riddle: three volumes (भाग 1, 2, 3) stand in order on a shelf, spines facing us. Each is 5 cm thick, including two
// 0.5 cm covers. A bookworm eats from the FIRST page of भाग 1 to the LAST page of भाग 3. How far? Trap: 15 cm.
// Answer: C) 6 cm. On a shelf a book's first page is on its RIGHT (next to भाग 2) and its last page on its LEFT, so the
// worm goes through one cover of भाग 1, all of भाग 2 and one cover of भाग 3: 0.5 + 5 + 0.5.
// One location: dadi's almirah at night under a warm lamp. 1 cm = 6 world px.
// Make it:  node make.mjs --reel=riddle16
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { DEVA, RIDDLE_BASE, shotBase, makeDraw, LS } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, qMarks, KK, tint, stars, chip,
  tag, topTag, flipC, redStamp, confetti, NAV, GOLD, EN, two } from '../s3kit.mjs';

const WINNER = WINNERS[16];
// ---------------------------------------------------------------- the script
const { LINES, K } = s3Lines({
  winner: WINNER,
  setup: [
    { id: 'f1', text: 'दादी की अलमारी में, तीन मोटी किताबें, क्रम से रखी हैं— भाग एक, दो और तीन।', gap: 0.2 },
    { id: 'f2', text: 'हर किताब पाँच सेंटीमीटर मोटी— जिसमें आगे-पीछे का कवर, आधा-आधा सेंटीमीटर।', gap: 0.2 },
    { id: 'hero', text: 'और ये है कालू कीड़ा— किताबें खाने का शौक़ीन!', gap: 0.2 },
  ],
  act: [
    { id: 'act1', text: 'कालू, भाग एक के पहले पन्ने से खाना शुरू करता है…', gap: 0.2 },
    { id: 'act2', text: 'और सीधा छेद करता हुआ, भाग तीन के आख़िरी पन्ने तक पहुँचता है।', gap: 0.2 },
  ],
  q: { id: 'q', text: 'तो बताओ, कालू ने कुल कितने सेंटीमीटर का छेद किया?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— पंद्रह। बी— चौदह। सी— छह। डी— पाँच सेंटीमीटर।', gap: 0.2, wordTimes: [0.04, 0.72, 1.48, 2.28, 3.05, 3.75, 4.3, 4.91, 5.3] },
  ans: [
    { id: 'ans1', text: 'एक किताब उठाकर देखो— शेल्फ़ पर उसका पहला पन्ना कहाँ होता है? दाईं तरफ़!', gap: 0.15 },
    { id: 'ans2', text: 'और भाग तीन का आख़िरी पन्ना— उसकी बाईं तरफ़।', gap: 0.15 },
    { id: 'ans3', text: 'यानी भाग एक और तीन के पन्ने, कालू ने छुए ही नहीं! बस एक कवर, पूरा भाग दो, और एक कवर…', gap: 0.1 },
    { id: 'ans4', text: 'जवाब है सी— छह सेंटीमीटर!', gap: 0.1 },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the world (z = 1 is the wide shot of the room)
const CM = 6, BW = 5 * CM, CV = 0.5 * CM, BT = 410, BB = 530, BX = [225, 255, 285], DEPTH = 14 * CM;   // books: x0 of each, top, bottom
const RY = 543;                                   // the ruler's top edge (under the shelf board)
const P1 = BX[0] + BW - CV, PL = BX[2] + CV;      // page 1 of भाग 1 (x 252) and the last page of भाग 3 (x 288)
const WIDE = { x: 270, y: 480, z: 1 };

// ---------------------------------------------------------------- Kaalu Keeda: a chubby green worm with tiny spectacles
// o: arch (0..1, the inch-worm hump), face 'happy' | 'munch' | 'think' | 'shock' | 'burp' | 'sleep', dir (+1 looks right), t
function kaalu(c, x, y, s, o = {}) {
  const t = o.t || 0, dir = o.dir || 1, n = 5, arch = o.arch || 0, lw = 1.5;
  c.save(); c.translate(x, y); c.scale(s * dir, s);
  ell(c, 0, 1, 22, 3); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fill();
  const segs = []; for (let i = n; i >= 1; i--) { const u = i / n; segs.push([-i * 6.2, -6 - arch * 9 * Math.sin(Math.PI * u) - Math.sin(t * 6 + i) * 0.6, 6.4 - i * 0.35]); }
  for (const [sx, sy, r] of segs) { cel(c, () => circ(c, sx, sy, r), '#7cc04a', '#4f8f2c', [-1.5, 1.2], lw); c.strokeStyle = 'rgba(40,80,20,0.4)'; c.lineWidth = 1; c.beginPath(); c.arc(sx, sy, r * 0.55, 0.3, Math.PI - 0.3); c.stroke(); }
  // the head
  const hy = -10 + Math.sin(t * 3) * 0.6;
  for (const sd of [-1, 1]) { c.strokeStyle = '#3c6b22'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(1 + sd * 2.5, hy - 7); c.quadraticCurveTo(2 + sd * 5, hy - 14, 3 + sd * 6, hy - 15); c.stroke(); circ(c, 3 + sd * 6, hy - 15, 1.8); c.fillStyle = '#f2c94c'; c.fill(); }
  cel(c, () => circ(c, 2, hy, 8.4), '#8fd05a', '#5a9a34', [-1.5, 1.5], lw);
  circ(c, -2, hy + 4, 2.2); c.fillStyle = 'rgba(240,110,110,0.45)'; c.fill(); circ(c, 8.5, hy + 4, 2); c.fill();
  // spectacles + eyes
  const f = o.face || 'happy', blink = f !== 'sleep' && ((t + 0.7) % 3.1) < 0.12;
  for (const ex of [-0.8, 6.2]) {
    circ(c, ex, hy - 1.5, 3.4); c.fillStyle = 'rgba(220,240,255,0.55)'; c.fill(); c.lineWidth = 1.1; c.strokeStyle = '#3a2a20'; c.stroke();
    if (f === 'sleep' || blink || f === 'burp') { c.beginPath(); c.moveTo(ex - 1.8, hy - 1.2); c.lineTo(ex + 1.8, hy - 1.2); c.lineWidth = 1.1; c.stroke(); }
    else { circ(c, ex + 0.6 + (f === 'think' ? 0.6 : 0), hy - 1.6 - (f === 'think' ? 0.8 : 0), f === 'shock' ? 1.9 : 1.4); c.fillStyle = '#1f1a2b'; c.fill(); }
  }
  c.strokeStyle = '#3a2a20'; c.lineWidth = 1; c.beginPath(); c.moveTo(1.8, hy - 1.8); c.lineTo(3, hy - 1.8); c.stroke();
  // the mouth
  c.lineWidth = 1.2; c.strokeStyle = '#2a1a10';
  if (f === 'munch') { const m = Math.abs(Math.sin(t * 14)); ell(c, 4, hy + 4.2, 2.4, 0.6 + m * 1.8); c.fillStyle = '#5a1a1a'; c.fill(); c.stroke(); }
  else if (f === 'shock' || f === 'burp') { ell(c, 4, hy + 4.4, 1.8, 2.4); c.fillStyle = '#5a1a1a'; c.fill(); c.stroke(); }
  else if (f === 'think') { c.beginPath(); c.moveTo(2, hy + 4.4); c.lineTo(6, hy + 3.8); c.stroke(); }
  else { c.beginPath(); c.arc(3.5, hy + 2.6, 2.8, 0.2 * Math.PI, 0.85 * Math.PI); c.stroke(); }
  c.restore();
}

// ---------------------------------------------------------------- the books
// the spine face (what the shelf shows): x0..x0+w
function spine(c, x0, w, n, o = {}) {
  const h = BB - BT, y = BT;
  cel(c, () => rr(c, x0, y, w, h, 1.5), o.col || '#a8322a', '#7e2019', [-1.5, 0], 1.1);
  if (w < 4) return;
  c.save(); c.beginPath(); c.rect(x0, y, w, h); c.clip();
  c.fillStyle = 'rgba(0,0,0,0.22)'; c.fillRect(x0, y, Math.min(w, CV * w / BW), h); c.fillRect(x0 + w - CV * w / BW, y, CV * w / BW, h);   // the covers' edges
  c.fillStyle = GOLD; for (const yy of [y + 7, y + 11, y + h - 13, y + h - 9]) c.fillRect(x0 + 1.5, yy, w - 3, 1.6);
  rr(c, x0 + w * 0.16, y + 26, w * 0.68, 36, 2); c.fillStyle = '#5a1410'; c.fill(); c.lineWidth = 0.8; c.strokeStyle = GOLD; c.stroke();
  c.translate(x0 + w / 2, 0); c.scale(w / BW, 1);
  c.fillStyle = GOLD; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = `700 7.5px ${DEVA}`; c.fillText('भाग', 0, y + 34); c.font = `900 15px ${EN}`; c.fillText(n, 0, y + 50);
  c.restore();
}
// the front cover (seen when a book is turned): x0..x0+w
function frontCover(c, x0, w, n) {
  if (w < 1) return; const h = BB - BT, y = BT;
  cel(c, () => rr(c, x0, y, w, h, 2), '#b83a30', '#8a261e', [1.5, 0], 1.1);
  c.save(); c.beginPath(); c.rect(x0, y, w, h); c.clip(); c.translate(x0 + w / 2, 0); c.scale(w / DEPTH, 1);
  c.lineWidth = 1.4; c.strokeStyle = GOLD; rr(c, -DEPTH / 2 + 6, y + 6, DEPTH - 12, h - 12, 2); c.stroke();
  c.fillStyle = GOLD; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `800 12px ${DEVA}`; c.fillText('पहेली कोश', 0, y + 30);
  c.font = `900 20px ${DEVA}`; c.fillText('भाग ' + n, 0, y + 62);
  circ(c, 0, y + 92, 9); c.lineWidth = 1.2; c.stroke(); circ(c, 0, y + 92, 3); c.fill();
  c.restore();
}
// a book turned by th (0 = spine facing us, 1 = front cover facing us): the right side swings towards us
function turnedBook(c, cx, th, n) {
  const a = th * Math.PI / 2, ws = BW * Math.cos(a), wc = DEPTH * Math.sin(a), x0 = cx - (ws + wc) / 2;
  spine(c, x0, ws, n, { col: th > 0.05 ? '#962b24' : undefined }); frontCover(c, x0 + ws, wc, n);
}

// ---------------------------------------------------------------- the room
function room(c, t, T, st, cm) {
  const v = view(cm);
  // wall + wainscot + floor
  c.fillStyle = lin(c, 0, 0, 0, 780, [[0, '#4a3446'], [1, '#6a4a58']]); c.fillRect(v.x0, v.y0, v.x1 - v.x0, 780 - v.y0);
  c.fillStyle = 'rgba(255,255,255,0.035)'; for (let x = -40; x < 600; x += 46) c.fillRect(x, 0, 2, 780);
  c.fillStyle = '#5a3a2a'; c.fillRect(v.x0, 780, v.x1 - v.x0, v.y1 - 780); c.fillStyle = 'rgba(0,0,0,0.15)'; for (let y = 800; y < 1000; y += 34) c.fillRect(v.x0, y, v.x1 - v.x0, 2);
  c.fillStyle = '#3a2418'; c.fillRect(v.x0, 772, v.x1 - v.x0, 10);
  // the window: the moon, stars, curtains
  if (v.x0 < 160 && v.y0 < 340) {
    rr(c, 26, 160, 116, 170, 4); c.fillStyle = lin(c, 0, 160, 0, 330, [[0, '#14244a'], [1, '#2a3f72']]); c.fill(); c.lineWidth = 5; c.strokeStyle = '#7a5236'; c.stroke();
    circ(c, 104, 200, 15); c.fillStyle = '#fff3c4'; c.fill(); glow(c, 104, 200, 50, '#fff3c4', 0.3);
    for (let i = 0; i < 9; i++) { const r = rng(i * 3 + 1); circ(c, 34 + r() * 100, 170 + r() * 140, 0.9); c.fillStyle = 'rgba(255,255,255,0.8)'; c.fill(); }
    c.fillStyle = '#7a5236'; c.fillRect(82, 160, 4, 170); c.fillRect(26, 243, 116, 4);
    for (const sd of [0, 1]) cel(c, () => { const x = sd ? 132 : 14; c.beginPath(); c.moveTo(x, 150); c.lineTo(x + 22, 150); c.quadraticCurveTo(x + 14 + Math.sin(t) * 2, 250, x + 22, 346); c.lineTo(x, 346); c.closePath(); }, '#c0563f', '#93402e', [2, 0], 1.6);
  }
  // a calendar
  if (v.x1 > 420 && v.y0 < 300) { rr(c, 428, 180, 64, 82, 3); c.fillStyle = '#f3ead2'; c.fill(); c.fillStyle = '#c62828'; c.fillRect(428, 180, 64, 18);
    c.fillStyle = 'rgba(0,0,0,0.35)'; for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) c.fillRect(434 + q * 11.5, 206 + r * 13, 7, 7); }
  // the almirah: doors open, three shelves
  cel(c, () => rr(c, 156, 228, 228, 548, 4), '#7a4a2b', '#5a321c', [5, 0], 2.2);
  cel(c, () => rr(c, 146, 218, 248, 20, 3), '#8a5a34', '#6a4024', [2, 2], 2);
  rr(c, 170, 246, 200, 516, 2); c.fillStyle = '#3a2216'; c.fill();
  c.fillStyle = 'rgba(255,255,255,0.03)'; for (let x = 176; x < 370; x += 12) c.fillRect(x, 246, 1, 516);
  for (const sd of [-1, 1]) cel(c, () => { const xa = sd < 0 ? 156 : 384, xb = xa + sd * 34; poly(c, [[xa, 236], [xb, 222], [xb, 790], [xa, 772]]); }, '#8a5a34', '#6a4024', [sd * 2, 0], 2);
  for (const sd of [-1, 1]) { circ(c, sd < 0 ? 130 : 410, 500, 3); c.fillStyle = GOLD; c.fill(); }
  for (const y of [380, BB, 680]) { cel(c, () => rr(c, 166, y, 208, 12, 1.5), '#9a6a40', '#7a4a2b', [0, 2], 1.6); }
  // the top shelf: a stack of old books, a brass lota; the bottom shelf: a tin box, folded clothes
  [[176, 330, 30, 50, '#2f5f8a'], [208, 318, 18, 62, '#6b4a8a'], [228, 336, 22, 44, '#3a7a52']].forEach(([x, y, w, h, col]) => { cel(c, () => rr(c, x, y, w, h, 1.5), col, S(col, 0.3), [-1, 0], 1.2); c.fillStyle = 'rgba(255,220,150,0.6)'; c.fillRect(x + 2, y + 6, w - 4, 1.5); c.fillRect(x + 2, y + h - 8, w - 4, 1.5); });
  for (let i = 0; i < 4; i++) cel(c, () => rr(c, 262 - i * 2, 370 - i * 9, 64 + i * 4, 9, 1.5), ['#c9b48a', '#8a6a4a', '#a83a2a', '#5a7a9a'][i], S(['#c9b48a', '#8a6a4a', '#a83a2a', '#5a7a9a'][i], 0.3), [0, 1], 1.1);
  cel(c, () => { c.beginPath(); c.moveTo(338, 380); c.quadraticCurveTo(326, 356, 338, 344); c.lineTo(354, 344); c.quadraticCurveTo(366, 356, 354, 380); c.closePath(); }, '#d4a63a', '#a87a20', [2, 0], 1.4);
  cel(c, () => rr(c, 180, 636, 70, 44, 3), '#5a8aa8', '#3a6a88', [2, 0], 1.6); c.fillStyle = '#f7c93b'; c.fillRect(186, 644, 58, 6);
  [['#e8c9a0', 0], ['#c0563f', 1], ['#6a9a6a', 2]].forEach(([col, i]) => cel(c, () => rr(c, 266, 668 - i * 11, 90, 12, 4), col, S(col, 0.3), [0, 1], 1.2));
  // the middle shelf: two plain books + the three volumes
  [[178, 452, 18, 78, '#4a6a3a'], [198, 440, 22, 90, '#7a5a3a'], [322, 446, 20, 84, '#3a4a7a'], [344, 458, 18, 72, '#8a3a5a']].forEach(([x, y, w, h, col]) => cel(c, () => rr(c, x, y, w, h, 1.5), col, S(col, 0.3), [-1, 0], 1.2));
  // the ruler pinned under the shelf (0..15 cm)
  ruler(c, t, T, st);
  // the three volumes (भाग 1 may be pulled out and turned)
  if (st.pull > 0) { rr(c, BX[0], BT, BW, BB - BT, 1); c.fillStyle = '#1e120b'; c.fill(); }
  else spine(c, BX[0], BW, '1');
  spine(c, BX[1], BW, '2'); spine(c, BX[2], BW, '3');
  // f2: one book's size, its two covers lit
  if (st.f2 > 0) { c.save(); c.globalAlpha *= st.f2; c.lineWidth = 1.6; c.strokeStyle = GOLD; rr(c, BX[1] - 1, BT - 1, BW + 2, BB - BT + 2, 2); c.stroke();
    c.fillStyle = `rgba(80,220,255,${0.75 * st.cov})`; c.fillRect(BX[1], BT, CV, BB - BT); c.fillRect(BX[1] + BW - CV, BT, CV, BB - BT); c.restore(); }
  // the tunnel (the answer)
  if (st.tun > 0) {
    const xa = P1, xb = lerp(P1, PL, st.tun), y = 466;
    c.fillStyle = '#1a0c06'; rr(c, xa, y, xb - xa, 9, 4); c.fill();
    c.save(); c.globalAlpha *= st.tunGlow; c.lineWidth = 1.4; c.strokeStyle = GOLD; rr(c, xa - 1, y - 1, PL - P1 + 2, 11, 5); c.stroke(); c.restore();
    for (let i = 0; i < 10; i++) { const r = rng(i * 9 + 4), cx = xa + r() * (xb - xa); circ(c, cx, y + 12 + r() * 4, 0.9); c.fillStyle = '#c9a36a'; c.fill(); }
  }
  // the page glows (the answer): page 1 of भाग 1, the last page of भाग 3
  for (const [x, k] of [[P1, st.g1], [PL, st.g3]]) if (k > 0) { glow(c, x, (BT + BB) / 2, 34, '#fff1a8', 0.7 * k); c.fillStyle = `rgba(255,241,168,${k})`; c.fillRect(x - 0.8, BT + 2, 1.6, BB - BT - 4); }
  // the lamp on its stool (right)
  lampSet(c, t, st.lamp);
  // Kaalu
  if (st.kk > 0) { c.save(); const s = 0.62 * ease.back(clamp(st.kk)); kaalu(c, st.kx, st.ky, s, { t, face: st.face, arch: st.arch, dir: st.dir }); c.restore(); }
  // भाग 1 pulled out, in front of everything
  if (st.pull > 0) {
    const p = ease.inOut(st.pull), cx = lerp(BX[0] + BW / 2, 262, p), cy = lerp((BT + BB) / 2, 478, p), s = lerp(1, 1.25, p);
    c.save(); c.translate(cx, cy); c.scale(s, s); c.translate(-cx, -(BT + BB) / 2); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 14 * p; c.shadowOffsetY = 6 * p;
    turnedBook(c, cx, st.turn, '1'); c.restore();
  }
}
function ruler(c, t, T, st) {
  const x0 = BX[0], x1 = BX[2] + BW;
  cel(c, () => rr(c, x0 - 4, RY, x1 - x0 + 8, 15, 1), '#f2d78a', '#d9bb66', [0, 1], 1);
  for (const x of [x0 - 1, x1 + 1]) { circ(c, x, RY + 3, 1.3); c.fillStyle = '#8a8a8a'; c.fill(); }
  for (let i = 0; i <= 15; i++) {
    const x = x0 + i * CM, big = i % 5 === 0, lit = st.rul >= i ? 1 : 0;
    c.fillStyle = '#3a2a20'; c.fillRect(x - 0.3, RY, 0.6, big ? 7 : 4);
    if (big) { c.font = `900 5.5px ${EN}`; c.fillStyle = lit && st.rulGlow > 0 ? '#c62828' : '#3a2a20'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(i), x, RY + 11); }
  }
  if (st.rulGlow > 0) { c.save(); c.globalAlpha *= st.rulGlow; c.fillStyle = 'rgba(198,40,40,0.35)'; c.fillRect(x0, RY + 14, (x1 - x0) * clamp(st.rul / 15), 2); c.restore(); }
  // the answer's segments: 0.5 + 5 + 0.5 lit on the ruler
  [[P1, BX[1], st.sg[0], '#f7c93b'], [BX[1], BX[2], st.sg[1], '#7CFC9A'], [BX[2], PL, st.sg[2], '#f7c93b']].forEach(([a, b, k, col]) => { if (k > 0) { c.fillStyle = col; c.globalAlpha = k; c.fillRect(a, RY - 1, (b - a) * ease.out(clamp(k)), 3); c.globalAlpha = 1; } });
}
function lampSet(c, t, on) {
  cel(c, () => rr(c, 430, 640, 76, 10, 2), '#8a5a34', '#6a4024', [0, 2], 1.6);
  for (const x of [438, 494]) cel(c, () => rr(c, x, 650, 6, 124, 1), '#7a4a2b', '#5a321c', [1, 0], 1.4);
  cel(c, () => ell(c, 470, 636, 22, 5), '#3a3f4a', '#22262e', [0, 1], 1.6);
  c.strokeStyle = '#3a3f4a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(470, 634); c.lineTo(478, 586); c.lineTo(446, 556); c.stroke();
  cel(c, () => poly(c, [[452, 538], [420, 552], [432, 580], [462, 562]]), '#2e7d6a', '#1e5a4a', [1, 1], 1.6);
  if (on > 0) { circ(c, 436, 568, 4); c.fillStyle = `rgba(255,240,190,${on})`; c.fill(); }
}

// ---------------------------------------------------------------- the timeline
function times(L) {
  const T = s3Times(L, LINES), { A, B, Wd } = T;
  T.kaalu = Wd('hero', 'कालू', 0.25) - 0.05;
  T.cov = Wd('f2', 'कवर', 0.6) - 0.1;
  T.crawl0 = A('act2') + 0.1; T.crawl1 = B('act2') - 0.3;
  T.lift = A('ans1') + 0.1; T.turn0 = Wd('ans1', 'कहाँ', 0.6) - 0.1; T.daayen = Wd('ans1', 'दाईं', 0.85) - 0.05;
  T.back = B('ans1') - 0.1; T.baayen = Wd('ans2', 'बाईं', 0.8) - 0.05;
  T.chhue = Wd('ans3', 'छुए', 0.4) - 0.1; T.s1 = Wd('ans3', 'बस', 0.55) - 0.05; T.s2 = Wd('ans3', 'पूरा', 0.7) - 0.05; T.s3 = T.s2 + (B('ans3') - T.s2) * 0.55;
  T.jw = Wd('ans4', 'जवाब', 0.05) - 0.05; T.six = Wd('ans4', 'छह', 0.55) - 0.05;
  return T;
}
function state(t, T) {
  const { A, B } = T, o = { kk: 0, kx: BX[0] + 17, ky: BT, face: 'happy', arch: 0, dir: 1, pull: 0, turn: 0, f2: 0, cov: 0, tun: 0, tunGlow: 0, g1: 0, g3: 0, rul: -1, rulGlow: 0, sg: [0, 0, 0], lamp: 1 };
  o.f2 = seg(t, A('f2'), A('f2') + 0.3) * (1 - seg(t, A('hero') - 0.1, A('hero') + 0.15)); o.cov = seg(t, T.cov, T.cov + 0.3);
  o.kk = seg(t, T.kaalu, T.kaalu + 0.35);
  if (t < A('act1')) o.face = t < T.kaalu + 0.6 ? 'shock' : 'happy';
  else if (t < A('act2')) o.face = 'munch';
  else if (t < T.crawl1) { const u = seg(t, T.crawl0, T.crawl1); o.kx = lerp(BX[0] + 17, BX[2] + 19, u); o.arch = Math.max(0, Math.sin(u * Math.PI * 7)); o.face = 'munch'; }
  else { o.kx = BX[2] + 19; o.face = t < A('q') ? 'happy' : t < A('ans1') ? 'think' : 'happy'; }
  // ruler pan during act2 (0..15 lights up as the camera passes)
  o.rul = 15 * seg(t, A('act2') + 0.2, B('act2') - 0.2); o.rulGlow = seg(t, A('act2'), A('act2') + 0.2) * (1 - seg(t, A('q') + 0.5, A('q') + 0.9));
  if (t < A('act2')) o.rul = -1;
  // the answer: lift + turn भाग 1, back, page glows, the tunnel
  o.pull = seg(t, T.lift, T.lift + 0.55) * (1 - seg(t, T.back, T.back + 0.5));
  o.turn = ease.inOut(seg(t, T.turn0, T.turn0 + 0.7)) * (1 - ease.inOut(seg(t, T.back - 0.45, T.back + 0.05)));
  o.g1 = seg(t, T.back + 0.3, T.back + 0.6) * (1 - seg(t, A('ans4') + 0.3, A('ans4') + 0.8)); o.g3 = seg(t, T.baayen, T.baayen + 0.3) * (1 - seg(t, A('ans4') + 0.3, A('ans4') + 0.8));
  if (t >= A('ans1') - 0.2) o.face = t < A('ans3') ? 'think' : o.face;
  if (t >= T.s1) {   // through the tunnel: one cover, all of भाग 2, one cover
    const p = t < T.s2 ? seg(t, T.s1, T.s1 + 0.4) * (CV / (PL - P1)) : t < T.s3 ? lerp(CV, BW + CV, seg(t, T.s2, T.s3 - 0.1)) / (PL - P1) : lerp(BW + CV, BW + 2 * CV, seg(t, T.s3, T.s3 + 0.4)) / (PL - P1);
    o.tun = clamp(p); o.kx = lerp(P1, PL, o.tun) + 9; o.ky = 476; o.face = t < T.jw ? 'munch' : t < T.six + 0.5 ? 'happy' : 'burp';
    if (t > B('ans4') + 0.4) o.face = 'happy';
  } else if (t >= T.chhue - 0.3 && t >= A('ans3')) { o.kx = BX[2] + 19; }
  o.tunGlow = seg(t, T.jw, T.jw + 0.3);
  o.sg = [seg(t, T.s1, T.s1 + 0.3), seg(t, T.s2, T.s2 + 0.5), seg(t, T.s3, T.s3 + 0.3)].map(k => k * (1 - seg(t, A('win') - 0.2, A('win'))));
  if (t >= A('outro') + 0.4) { o.lamp = 0; o.face = 'sleep'; }
  return o;
}
function camAt(t, T) {
  const { A, B } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const SHELF = { x: 270, y: 470, z: 3.0 }, BOOK2 = { x: 270, y: 468, z: 3.3 }, KAAL = { x: 250, y: 430, z: 3.6 }, ACT1 = { x: 252, y: 455, z: 3.2 };
  const PANA = { x: 250, y: 478, z: 3.0 }, PANB = { x: 290, y: 478, z: 3.0 }, MID = { x: 270, y: 480, z: 1.7 }, DIVE = { x: 282, y: 452, z: 3.5 };
  let cm;
  if (t < A('f1') - 0.1) cm = WIDE;
  else if (t < A('f2') - 0.1) cm = mixCam(WIDE, SHELF, k(A('f1') - 0.1, A('f1') + 1.0));
  else if (t < A('hero') - 0.1) cm = mixCam(SHELF, BOOK2, k(A('f2') - 0.1, A('f2') + 0.5));
  else if (t < A('act1') - 0.1) cm = mixCam(BOOK2, KAAL, k(A('hero') - 0.1, A('hero') + 0.5));
  else if (t < A('act2') - 0.05) cm = mixCam(KAAL, ACT1, k(A('act1') - 0.1, A('act1') + 0.5));
  else if (t < A('q') - 0.1) cm = mixCam(mixCam(ACT1, PANA, k(A('act2') - 0.05, A('act2') + 0.3)), PANB, k(A('act2') + 0.3, B('act2')));
  else if (t < T.td) cm = mixCam(PANB, MID, k(A('q') - 0.1, A('q') + 0.7));
  else if (t < A('cmt') - 0.1) cm = mixCam(MID, DIVE, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(DIVE, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < A('outro') - 0.1) cm = mixCam(WIDE, SHELF, k(A('ans1') - 0.15, A('ans1') + 0.45));
  else cm = mixCam(SHELF, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}
// the lamp's warm light + dust motes (screen space)
function light(c, t, cm, on) {
  const [x, y] = toS(cm, 300, 470); glow(c, x, y, 170 * cm.z, '#ffd9a0', 0.32 * on); const [lx, ly] = toS(cm, 436, 568); glow(c, lx, ly, 40 * cm.z, '#fff1c0', 0.7 * on);
  if (on <= 0) return; c.save(); c.fillStyle = '#fff1c8';
  for (let i = 0; i < 26; i++) { const r = rng(i * 11 + 3), px = (r() * 300 + 160 + Math.sin(t * 0.4 + i) * 12), py = (r() * 400 + 300 - t * (4 + r() * 6)) % 400 + 300;
    const [sx, sy] = toS(cm, px, py); c.globalAlpha = on * 0.5 * (0.4 + 0.6 * Math.abs(Math.sin(t + i))); circ(c, sx, sy, 0.8 + cm.z * 0.25); c.fill(); }
  c.restore();
}

// ---------------------------------------------------------------- the one scene
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T);
  inWorld(c, cm, () => room(c, t, T, st, cm));
  light(c, t, cm, st.lamp);
  tint(c, '#2a3a7a', 0.72 * seg(t, A('outro') + 0.4, A('outro') + 0.9)); stars(c, t, 0);
  if (t > A('outro') + 0.4) { const [mx, my] = toS(cm, 104, 200); glow(c, mx, my, 140 * cm.z, '#bcd0ff', 0.35 * seg(t, A('outro') + 0.4, A('outro') + 1)); }
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.jw, 0.35);
  const at = (x, y) => toS(cm, x, y);
  // HUD: the distance, unknown until the answer
  const chg = t >= T.six ? t - T.six : null;
  flipC(c, W / 2, 205, 'DOORI CM', t < T.six ? '??' : '06', hudK(t, T), { col: t < T.six ? '#ffd3a6' : '#7CFC9A', chg });
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  topTag(c, ['DADI KI ALMARI:', 'BHAAG 1 · 2 · 3'], KK(t, A('f1'), A('f2')), { size: 26 });
  topTag(c, 'HAR KITAAB 5 CM', KK(t, A('f2'), T.cov), { kind: 'tape', size: 28 });
  topTag(c, ['HAR KITAAB 5 CM', 'COVER 0.5 CM + 0.5 CM'], KK(t, T.cov, A('hero')), { kind: 'tape', size: 24, cols: [NAV, '#0a6a8a'] });
  { const [x, y] = at(BX[1] + BW / 2, BB + 2), [xa] = at(BX[1], 0), [xb] = at(BX[1] + BW, 0), k = KK(t, A('f2') + 0.2, A('hero'));
    if (k > 0) { c.save(); c.globalAlpha *= k; c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.moveTo(xa, y + 26); c.lineTo(xb, y + 26); c.moveTo(xa, y + 18); c.lineTo(xa, y + 34); c.moveTo(xb, y + 18); c.lineTo(xb, y + 34); c.stroke(); c.restore(); }
    tag(c, x, y + 60, '5 CM', k, { kind: 'tape', size: 20 }); }
  { const [x, y] = at(st.kx, st.ky - 28); tag(c, x, y - 14, 'KAALU KEEDA', KK(t, T.kaalu + 0.1, A('listen')), { kind: 'white', cols: ['#3c7a22'], size: 22 }); }
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, ['START: BHAAG 1', 'PEHLA PANNA'], KK(t, A('act1'), A('act2')), { kind: 'tape', size: 25 });
  topTag(c, ['END: BHAAG 3', 'AAKHRI PANNA'], KK(t, A('act2'), A('q')), { kind: 'red', size: 25 });
  // the question
  topTag(c, ['KITNE CM KA', 'CHHED?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 30 });
  { const qk = seg(t, A('q') + 0.5, A('q') + 1.1) * (1 - seg(t, T.td, T.td + 0.15)), [x, y] = at(st.kx, st.ky - 20), qs = clamp(8 + 4 * cm.z, 13, 24); qMarks(c, t, x, y - qs * 0.6, qk, qs); }
  // the shared beats
  s3Overlay(c, t, T, { opts: ['A) 15 CM', 'B) 14 CM', 'C) 6 CM', 'D) 5 CM'], winner: WINNER });
  // the answer
  topTag(c, 'EK KITAAB UTHAAO…', KK(t, A('ans1'), T.daayen), { size: 28 });
  topTag(c, ['PEHLA PANNA =', 'DAAYEN!'], KK(t, T.daayen, A('ans2')), { kind: 'green', size: 28 });
  { const k = seg(t, T.daayen, T.daayen + 0.3) * (1 - seg(t, T.back - 0.4, T.back - 0.2)), [x, y] = at(262 + 52, 478); tag(c, x + 20, y + 200, 'PAGE 1 YAHAN!', k, { kind: 'white', size: 20 }); }
  topTag(c, ['AAKHRI PANNA =', 'BAAYEN!'], KK(t, A('ans2') + 0.1, A('ans3')), { kind: 'green', size: 28 });
  { const k1 = st.g1 * (1 - seg(t, A('ans3'), A('ans3') + 0.2)), k3 = st.g3 * (1 - seg(t, A('ans3'), A('ans3') + 0.2)), [x1, y1] = at(P1, BT), [x3] = at(PL, BT);
    tag(c, x1 - 40, y1 - 40, 'PAGE 1', k1, { kind: 'white', size: 19 }); tag(c, x3 + 46, y1 - 40, 'LAST PAGE', k3, { kind: 'white', size: 19 }); }
  topTag(c, ['BHAAG 1 AUR 3 KE PANNE?', 'CHHUE HI NAHI!'], KK(t, A('ans3'), T.s1), { kind: 'red', size: 24 });
  topTag(c, '0.5 + 5 + 0.5', KK(t, T.s1, T.jw), { kind: 'tape', size: 34 });
  { const [, y] = at(0, RY + 16), [xa] = at(P1, 0), [xb] = at(BX[1], 0), [xc] = at(BX[2], 0), [xd] = at(PL, 0), w = A('win');
    tag(c, xa - 26, y + 30, '0.5', seg(t, T.s1, T.s1 + 0.3) * (1 - seg(t, w - 0.2, w)), { kind: 'tape', size: 17 });
    tag(c, (xb + xc) / 2, y + 30, '5', seg(t, T.s2, T.s2 + 0.3) * (1 - seg(t, w - 0.2, w)), { kind: 'green', size: 20 });
    tag(c, xd + 26, y + 30, '0.5', seg(t, T.s3, T.s3 + 0.3) * (1 - seg(t, w - 0.2, w)), { kind: 'tape', size: 17 }); }
  answerTag(c, t, T, ['ANSWER:', 'C) 6 CM'], T.jw, 300); confetti(c, t, T.jw);
  { const [x, y] = at(st.kx + 6, st.ky - 24); tag(c, x + 30, y - 10, 'BURP!', seg(t, T.six + 0.5, T.six + 0.7) * (1 - seg(t, T.six + 1.5, T.six + 1.7)), { kind: 'white', size: 18, rot: 0.1 }); }
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const at = (s, id) => s.lines[K[id]].a, bt = (s, id) => s.lines[K[id]].b, TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-16-bookworm', bg: '#4a3446', cover: 0.3,
  ambience: tl => [{ type: 'room', from: 0, to: tl.total, gain: 0.12 }, { type: 'night', from: 0, to: tl.total, gain: 0.5 }, { type: 'clock', from: 0, to: tl.total, gain: 0.25 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES,
    sfx: [
      ...s3Sfx(K, TS),
      [s => at(s, 'f1') + 0.1, 'whoosh', { dur: 0.8, gain: 0.15 }], [s => at(s, 'f1') + 1.2, 'paper', { n: 6, gain: 0.2 }],
      [s => TS(s).cov, 'pop', { f: 700, gain: 0.25 }], [s => TS(s).kaalu, 'pop', { f: 820, gain: 0.35 }], [s => TS(s).kaalu + 0.1, 'sparkle', { gain: 0.4 }],
      [s => at(s, 'act1') + 0.2, 'scribble', { n: 12, gain: 0.1 }], [s => TS(s).crawl0, 'scribble', { n: 18, gain: 0.08 }], [s => at(s, 'act2') + 0.2, 'tick', { n: 15, gap: 0.16, gain: 0.15 }],
      [s => TS(s).lift, 'paper', { gain: 0.35 }], [s => TS(s).turn0, 'swish', { gain: 0.3 }], [s => TS(s).daayen, 'pop', { f: 700, gain: 0.3 }], [s => TS(s).back, 'thud', { gain: 0.3 }],
      [s => TS(s).baayen, 'pop', { f: 760, gain: 0.3 }], [s => TS(s).s1, 'scribble', { n: 5, gain: 0.12 }], [s => TS(s).s2, 'scribble', { n: 14, gain: 0.12 }], [s => TS(s).s3, 'scribble', { n: 5, gain: 0.12 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }], [s => TS(s).six + 0.5, 'thud', { gain: 0.25 }],
      [s => at(s, 'outro') + 0.4, 'tap', { f: 1800, gain: 0.5 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
