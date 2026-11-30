// डब्बू का डाइस: "एक मौका" #23 (scripts/riddles-ek-mauka-types.md, T4), the Season 3 flow (shared parts: s3kit.mjs).
// Riddle (dice views): three photos of the SAME die, each (top, front, right): (1, 4, 2) · (2, 3, 5) · (6, 1, 5).
// It is NOT a normal die (opposite sides don't add to 7; the real die is 1↔3, 2↔6, 4↔5, checked with scratchpad types/dice3.mjs).
// Question: what is on the opposite side of 1?  Trap: A) 6 (the normal-dice habit, 7 − 1) — but photo 3 shows 6 right
// next to 1.  Answer: B) 3. Photo 1: 1 touches 4 and 2; photo 3: 1 touches 6 and 5 → 1 touches 2, 4, 5, 6 → only 3 is left.
// One location: Dabbu's courtyard. Each roll of the big die is "photographed" and the photo pins onto a string (the clue
// rows); the question is a ghost face "1 KA ULTA = ?". HUD: PHOTO 01–03, then PADOSI 00–04 in the answer.
// Voice: ONE natural take (s3kit TAKE: the whole script in one request, cut by aligning it with each line read alone).
// Make it:  node make.mjs --reel=riddle23
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, KK, tint, stars, TAKE,
  tag, topTag, flipC, confetti, NAV, GOLD, EN, PAPER } from '../s3kit.mjs';

const WINNER = WINNERS[23];
// ---------------------------------------------------------------- the script (one take: commas inside a line, a stop only at its end)
const { LINES, K } = s3Lines({
  winner: WINNER, take: true,
  setup: [
    { id: 'hero', text: 'ये है डब्बू, गली का लूडो चैंपियन, और ये है उसका बड़ा सा डाइस।', gap: 0.2, wordTimes: [0.11, 0.27, 0.45, 1.3, 1.52, 1.62, 1.9, 2.65, 2.85, 3.0, 3.15, 3.6, 3.85, 3.98] },
    { id: 'f1', text: 'पर ध्यान रहे, ये नॉर्मल डाइस नहीं है, इसमें आमने सामने के नंबर जोड़कर सात नहीं बनते।', gap: 0.2 },
  ],
  act: [
    { id: 'act1', text: 'डब्बू ने डाइस घुमाया, पहली बार दिखा, ऊपर एक, सामने चार, और दाईं तरफ़ दो।', gap: 0.3, wordTimes: [0.17, 0.45, 0.58, 0.82, 1.42, 1.72, 1.95, 2.64, 3.04, 3.38, 3.74, 4.25, 4.42, 4.62, 5.3] },
    { id: 'act2', text: 'दूसरी बार, ऊपर दो, सामने तीन, और दाईं तरफ़ पाँच।', gap: 0.3, wordTimes: [0.08, 0.35, 0.99, 1.27, 1.89, 2.36, 2.82, 3.0, 3.2, 3.48] },
    { id: 'act3', text: 'और तीसरी बार, ऊपर छह, सामने एक, और दाईं तरफ़ पाँच।', gap: 0.35, wordTimes: [0.14, 0.54, 0.82, 1.3, 1.67, 2.3, 2.83, 3.33, 3.5, 3.72, 4.06] },
  ],
  q: { id: 'q', text: 'तो बताओ, एक के ठीक उलटी तरफ़, कौन सा नंबर है?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— छह, बी— तीन, सी— पाँच, डी— दो।', gap: 0.2, wordTimes: [0.18, 0.75, 1.26, 1.92, 2.45, 3.14, 3.87, 4.48] },
  ans: [
    { id: 'ans1', text: 'नियम सीधा है, जो नंबर एक को छूता है, वो उसकी उलटी तरफ़ नहीं हो सकता।', gap: 0.15 },
    { id: 'ans2', text: 'पहली बार, एक के पड़ोसी थे चार और दो, तीसरी बार, छह और पाँच, यानी छह तो एक के बगल में ही है!', gap: 0.15,
      wordTimes: [0.09, 0.36, 0.78, 0.98, 1.1, 1.5, 1.96, 2.2, 2.45, 3.01, 3.3, 3.77, 3.98, 4.15, 4.75, 5.0, 5.2, 5.35, 5.5, 5.62, 5.9, 6.0, 6.1] },
    { id: 'ans3', text: 'यानी एक को छूते हैं दो, चार, पाँच और छह, बचा सिर्फ़ तीन, जवाब है बी, तीन!', gap: 0.1, wordTimes: [0.07, 0.58, 0.82, 0.95, 1.15, 1.61, 2.07, 2.5, 3.05, 3.2, 3.62, 3.85, 4.26, 4.67, 5.0, 5.58, 6.51] },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the set (world = screen at z 1)
const CT = 700;                                    // the table top
const DX = 230, DA = 62, DY = CT - DA;             // the big die: centre (= the corner where its 3 faces meet), edge
const BX = 420;                                    // Dabbu
const VIEWS = [[1, 4, 2], [2, 3, 5], [6, 1, 5]];   // (top, front, right)
const CX = [96, 270, 444], CTOP = 262, CW = 144, CH = 178, CA = 50;   // the photo cards on the string
const cardCube = i => [CX[i], CTOP + 8 + 66];      // the cube centre inside photo i
const GX = 98, GY = 642;                           // the ghost face "1 KA ULTA = ?"
const ROWY = 494, ROWX = n => 125 + (n - 1) * 58;  // the 1–6 chip row (answer)

// ---------------------------------------------------------------- the die: an isometric cube with big numerals
// (x, y) = the centre corner where top, front (left) and right faces meet; a = edge. o.hl = [k top, k front, k right] glow;
// o.ring = [k top, k front, k right] a red ring on that face; o.blank = no numerals (tumbling)
// the top numeral stays upright (just squashed): a sheared "1" on the top face read as a "7"
const FACE_E = { top: [[1, 0], [0, 0.62]], front: [[0.866, 0.5], [0, 1]], right: [[0.866, -0.5], [0, 1]] };
function cube(c, x, y, a, nums, o = {}) {
  const k = a * 0.866, h = a / 2, lw = Math.max(1.6, a * 0.05);
  const top = [[x - k, y - h], [x, y - a], [x + k, y - h], [x, y]], front = [[x - k, y - h], [x, y], [x, y + a], [x - k, y - h + a]], right = [[x, y], [x + k, y - h], [x + k, y - h + a], [x, y + a]];
  const ctr = { top: [x, y - h], front: [x - k / 2, y + h / 2], right: [x + k / 2, y + h / 2] };
  const fill = (pts, col) => { c.beginPath(); pts.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.closePath(); c.fillStyle = col; c.fill(); };
  [['top', top, '#ffffff'], ['front', front, '#ece6da'], ['right', right, '#d9d1c2']].forEach(([nm, pts, col], i) => {
    fill(pts, col);
    if (o.hl?.[i] > 0) { c.save(); c.globalAlpha *= 0.55 * o.hl[i]; fill(pts, GOLD); c.restore(); }
    if (!o.blank && nums) {
      const [e1, e2] = FACE_E[nm], [cx, cy] = ctr[nm];
      c.save(); c.transform(e1[0], e1[1], e2[0], e2[1], cx, cy);
      c.font = `900 ${a * 0.62}px ${EN}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = o.numCol?.[i] || NAV; c.fillText(String(nums[i]), 0, a * 0.04);
      if (o.ring?.[i] > 0) { c.strokeStyle = '#e53935'; c.lineWidth = a * 0.07; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, a * 0.42, -1.6, -1.6 + Math.PI * 2.05 * ease.out(clamp(o.ring[i]))); c.stroke(); }
      c.restore();
    }
  });
  c.strokeStyle = '#1f1a2b'; c.lineWidth = lw; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(x - k, y - h); c.lineTo(x, y - a); c.lineTo(x + k, y - h); c.lineTo(x + k, y - h + a); c.lineTo(x, y + a); c.lineTo(x - k, y - h + a); c.closePath(); c.stroke();
  c.beginPath(); c.moveTo(x - k, y - h); c.lineTo(x, y); c.lineTo(x + k, y - h); c.moveTo(x, y); c.lineTo(x, y + a); c.stroke();
  return ctr;
}
// a photo on the string (k = 0..1 pop-in)
function photo(c, t, i, k, o = {}) {
  if (k <= 0) return;
  const x = CX[i], sw = Math.sin(t * 1.6 + i * 1.7) * 0.025 * (1 - (o.still || 0));
  c.save(); c.translate(x, CTOP - 6); c.rotate(sw + (1 - ease.out(clamp(k))) * 0.5 * (i % 2 ? -1 : 1)); const s = ease.back(clamp(k)); c.scale(s, s); c.translate(-x, -(CTOP - 6));
  c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowOffsetY = 5; c.shadowBlur = 8; rr(c, x - CW / 2, CTOP, CW, CH, 4); c.fillStyle = '#fdfbf5'; c.fill(); c.shadowColor = 'transparent';
  rr(c, x - CW / 2 + 7, CTOP + 7, CW - 14, CW - 12, 3); c.fillStyle = lin(c, 0, CTOP, 0, CTOP + CW, [[0, '#cfe8f2'], [1, '#e9f4ea']]); c.fill();
  const [cx, cy] = cardCube(i);
  ell(c, cx, cy + CA + 3, CA * 0.9, 6); c.fillStyle = 'rgba(0,0,0,0.12)'; c.fill();
  o.ctr = cube(c, cx, cy, CA, VIEWS[i], { hl: o.hl, ring: o.ring });
  c.font = `900 15px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`PHOTO ${i + 1}`, x, CTOP + CH - 17);
  // the clothes peg
  cel(c, () => rr(c, x - 6, CTOP - 16, 12, 26, 3), '#c9853a', '#9a5e22', [0, 1], 1.4);
  c.restore();
}

// ---------------------------------------------------------------- Dabbu (front view, behind the table; y = the table top)
const SKIN = '#c98c62';
function dabbu(c, t, x, y, o = {}) {
  c.save(); c.translate(x, y);
  const lw = 2.4, sk = S(SKIN, 0.22), pose = o.pose || 'rest', ex = o.expr || 'smile', bob = Math.sin(t * 2.4) * 1.2 + (pose === 'cheer' ? -Math.abs(Math.sin(t * 8)) * 4 : 0);
  // the t-shirt
  cel(c, () => rr(c, -38, -96 + bob, 76, 110, 16), '#f08a2c', '#c86a18', [-4, 2], lw);
  c.fillStyle = '#ffffff'; c.font = `900 15px ${EN}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LUDO', 0, -52 + bob); c.fillText('KING', 0, -36 + bob);
  // arms
  const arm = (sd, el, hd, extra) => {
    const sh = [sd * 33, -86 + bob];
    cel(c, () => capsule(c, sh, el, 10, 9), SKIN, sk, [-1, 1], lw);
    cel(c, () => capsule(c, el, hd, 9, 8), SKIN, sk, [-1, 1], lw);
    if (extra === 'finger') { const d = [hd[0] - el[0], hd[1] - el[1]], n = Math.hypot(d[0], d[1]); cel(c, () => capsule(c, hd, [hd[0] + d[0] / n * 13, hd[1] + d[1] / n * 13], 3.6, 3), SKIN, sk, [0, 0], lw); }
    if (extra === 'thumb') cel(c, () => capsule(c, [hd[0], hd[1] - 3], [hd[0] + 1, hd[1] - 16], 4, 3.4), SKIN, sk, [0, 0], lw);
    cel(c, () => circ(c, hd[0], hd[1], 8.5), SKIN, sk, [-1, 1], lw);
    cel(c, () => capsule(c, sh, lerp2(sh, el, 0.5), 12, 11), '#f08a2c', '#c86a18', [-1, 1], lw);
  };
  const wave = Math.sin(t * 9) * 6;
  const R = { rest: [[48, -46], [40, -8]], wave: [[60, -108], [66 + wave, -142]], thumb: [[56, -98], [56, -130], 'thumb'], chin: [[44, -60], [16, -98]], cheeks: [[52, -88], [40, -124]], roll: [[56, -112], [44 + Math.sin(t * 22) * 5, -138]], cheer: [[54, -116], [60, -150]] };
  const Lp = { rest: [[-48, -46], [-40, -8]], point: [[-62, -110], [-88, -140], 'finger'], cheeks: [[-52, -88], [-40, -124]], cheer: [[-54, -116], [-60, -150]] };
  const r = R[pose] || R.rest, l = Lp[pose] || Lp.rest;
  arm(-1, l[0], l[1], l[2]); arm(1, r[0], r[1], r[2]);
  // the head
  const hy = -132 + bob;
  for (const sd of [-1, 1]) cel(c, () => ell(c, sd * 30, hy + 3, 6, 8), SKIN, sk, [0, 0], lw);
  cel(c, () => circ(c, 0, hy, 31), SKIN, S(SKIN, 0.18), [-4, 3], lw);
  // hair + a backwards cap
  cel(c, () => { c.beginPath(); c.arc(0, hy - 2, 31, Math.PI * 1.05, Math.PI * 1.95); c.quadraticCurveTo(0, hy - 18, -31 * 0.99, hy - 2 - 31 * 0.15); c.closePath(); }, '#1f6fd1', '#1756a8', [0, 1], lw);
  cel(c, () => rr(c, -36, hy - 22, 18, 9, 4), '#1f6fd1', '#1756a8', [0, 1], lw);
  c.fillStyle = '#2a1d14'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * 24, hy - 4, 6, 9, sd * 0.3, 0, Math.PI * 2); c.fill(); }
  // brows + eyes
  const raise = ex === 'shock' ? -5 : ex === 'think' ? -2 : 0;
  c.strokeStyle = '#2a1d14'; c.lineWidth = 3.4; c.lineCap = 'round';
  for (const sd of [-1, 1]) { const up = ex === 'think' && sd === 1 ? -3 : 0; c.beginPath(); c.moveTo(sd * 5, hy - 10 + raise + up); c.quadraticCurveTo(sd * 11, hy - 14 + raise + up, sd * 17, hy - 11 + raise + up); c.stroke(); }
  const blink = (t % 3.3) < 0.12 && ex !== 'shock';
  for (const sd of [-1, 1]) {
    const ex0 = sd * 11, ey = hy - 1;
    if (ex === 'grin' || blink || (ex === 'wink' && sd === 1)) { c.strokeStyle = '#2a1d14'; c.lineWidth = 2.4; c.beginPath(); c.arc(ex0, ey + 2, 4, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); continue; }
    if (ex === 'shock') { circ(c, ex0, ey, 6); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#2a1d14'; c.stroke(); circ(c, ex0, ey, 2.4); c.fillStyle = '#2a1d14'; c.fill(); continue; }
    const lx = ex === 'think' ? -2 : 0, ly = ex === 'think' ? -2 : 0;
    ell(c, ex0 + lx, ey + ly, 3.4, 4.2); c.fillStyle = '#2a1d14'; c.fill(); circ(c, ex0 + lx + 1, ey + ly - 1.4, 1); c.fillStyle = '#ffffff'; c.fill();
  }
  c.fillStyle = 'rgba(230,110,90,0.35)'; for (const sd of [-1, 1]) { ell(c, sd * 19, hy + 9, 5, 3); c.fill(); }
  // the mouth
  c.fillStyle = '#6a1e1e'; c.strokeStyle = '#2a1d14'; c.lineWidth = 2;
  if (ex === 'shock') { ell(c, 0, hy + 15, 5, 6.5); c.fill(); c.stroke(); }
  else if (ex === 'grin' || ex === 'wink') { c.beginPath(); c.moveTo(-10, hy + 10); c.quadraticCurveTo(0, hy + 24, 10, hy + 10); c.closePath(); c.fill(); c.stroke(); }
  else if (ex === 'think') { c.beginPath(); c.moveTo(-4, hy + 14); c.lineTo(6, hy + 12); c.stroke(); }
  else { c.beginPath(); c.moveTo(-8, hy + 11); c.quadraticCurveTo(0, hy + 18, 8, hy + 11); c.stroke(); }
  c.restore();
}
const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

// ---------------------------------------------------------------- the courtyard
function courtyard(c, t, cm, st) {
  const v = view(cm);
  c.fillStyle = lin(c, 0, -200, 0, 160, [[0, '#59b4f0'], [1, '#cfeefe']]); c.fillRect(v.x0, v.y0, v.x1 - v.x0, 160 - v.y0);
  for (let i = 0; i < 3; i++) { const x = ((i * 210 + t * 7) % 760) - 110; c.fillStyle = 'rgba(255,255,255,0.9)'; for (const [dx, dy, r] of [[-14, 2, 10], [0, -4, 13], [15, 2, 9]]) { circ(c, x + dx, 40 + i * 26 + dy, r); c.fill(); } }
  // the neem branch (top right)
  c.strokeStyle = '#5a3a22'; c.lineWidth = 6; c.beginPath(); c.moveTo(560, 20); c.quadraticCurveTo(470, 60, 400, 70); c.stroke();
  for (let i = 0; i < 14; i++) { const r = rng(i * 9 + 4), x = 400 + r() * 150, y = 40 + r() * 70; c.save(); c.translate(x, y); c.rotate(r() * 6 + Math.sin(t * 1.5 + i) * 0.1); ell(c, 0, 0, 11, 4); c.fillStyle = i % 3 ? '#4f9a3e' : '#3e8a30'; c.fill(); c.restore(); }
  // the wall: lime-washed blue above, an ochre band below
  c.fillStyle = '#bfe3e6'; c.fillRect(v.x0, 150, v.x1 - v.x0, 610 - 150);
  c.fillStyle = 'rgba(255,255,255,0.18)'; for (let i = 0; i < 10; i++) { const r = rng(i * 13 + 1); ell(c, r() * 540, 180 + r() * 400, 40 + r() * 50, 12 + r() * 14); c.fill(); }
  c.fillStyle = '#e3b04b'; c.fillRect(v.x0, 600, v.x1 - v.x0, 170); c.fillStyle = '#c98f2e'; c.fillRect(v.x0, 596, v.x1 - v.x0, 6);
  cel(c, () => rr(c, -20, 142, W + 40, 14, 2), '#e8e2d4', '#c9c1ae', [0, 2], 2);   // the parapet edge
  // the wall bulb (lit at night)
  c.strokeStyle = '#3a3a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(270, 156); c.lineTo(270, 172); c.stroke();
  circ(c, 270, 180, 8); c.fillStyle = st.night > 0 ? '#fff3c0' : '#f4f1e8'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#555'; c.stroke();
  // the floor
  c.fillStyle = '#d6b089'; c.fillRect(v.x0, 770, v.x1 - v.x0, v.y1 - 770);
  c.strokeStyle = 'rgba(120,80,40,0.25)'; c.lineWidth = 1.5; for (let y = 800; y < v.y1; y += 46) { c.beginPath(); c.moveTo(v.x0, y); c.lineTo(v.x1, y); c.stroke(); } for (let x = -40; x < 600; x += 70) { c.beginPath(); c.moveTo(x, 770); c.lineTo(x - 30, v.y1); c.stroke(); }
  // the string with the photos
  c.strokeStyle = '#6a5a4a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-20, 248); c.quadraticCurveTo(270, 262, 560, 248); c.stroke();
}
function table(c) {
  cel(c, () => rr(c, 40, CT - 4, 460, 18, 4), '#9a6238', '#7a4826', [0, 3], 2.2);
  cel(c, () => rr(c, 52, CT + 14, 436, 24, 3), '#8a5530', '#6a3c20', [0, 2], 2);
  for (const x of [64, 460]) cel(c, () => rr(c, x, CT + 36, 16, 60, 3), '#7a4826', '#5a3218', [2, 0], 2);
}
// the ghost face: "1 KA ULTA" and a dashed square with ? (→ 3 at the answer)
function ghost(c, t, k, ans) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2);
  // the dashed arrow from the die's top face
  c.setLineDash([7, 6]); c.strokeStyle = 'rgba(28,42,77,0.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(DX - 18, DY - DA * 0.55); c.quadraticCurveTo(GX + 10, DY - 70, GX + 4, GY - 40); c.stroke(); c.setLineDash([]);
  const s = ease.back(clamp(k)); c.translate(GX, GY); c.scale(s, s);
  rr(c, -30, -30, 60, 60, 8); c.fillStyle = ans > 0 ? `rgba(46,139,87,${0.25 * ans})` : 'rgba(255,255,255,0.6)'; c.fill();
  c.setLineDash([8, 6]); c.lineWidth = 3.5; c.strokeStyle = ans > 0 ? '#2e8b57' : NAV; rr(c, -30, -30, 60, 60, 8); c.stroke(); c.setLineDash([]);
  c.font = `900 40px ${EN}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  if (ans < 1) { c.fillStyle = `rgba(214,160,20,${1 - ans})`; c.fillText('?', 0, 2); }
  if (ans > 0) { c.fillStyle = `rgba(46,139,87,${ans})`; c.fillText('3', 0, 2); }
  c.restore();
  tag(c, GX, GY - 56, '1 KA ULTA', k, { kind: 'tape', size: 15 });
}
// the answer chip row 1–6: 1 gold, the neighbours crossed out, 3 glows
function chipRow(c, t, k, T) {
  if (k <= 0) return;
  for (let n = 1; n <= 6; n++) {
    const p = seg(k, (n - 1) * 0.08, (n - 1) * 0.08 + 0.4); if (p <= 0) continue; const x = ROWX(n);
    c.save(); c.translate(x, ROWY); const s = ease.back(clamp(p)); c.scale(s, s);
    const win = n === 3 ? seg(t, T.bacha, T.bacha + 0.3) : 0;
    if (win > 0) glow(c, 0, 0, 46, '#7CFC9A', 0.8 * win);
    circ(c, 0, 0, 21); c.fillStyle = n === 1 ? GOLD : win > 0 ? '#c8f7d4' : '#ffffff'; c.fill(); c.lineWidth = 3; c.strokeStyle = win > 0 ? '#2e8b57' : NAV; c.stroke();
    c.font = `900 24px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(n), 0, 1);
    const xk = { 2: T.x2, 4: T.x4, 5: T.x5, 6: T.x6 }[n];
    if (xk != null) { const q = seg(t, xk, xk + 0.2); if (q > 0) { c.strokeStyle = '#e53935'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-15, -15); c.lineTo(lerp(-15, 15, q), lerp(-15, 15, q)); c.stroke(); if (q > 0.5) { c.beginPath(); c.moveTo(15, -15); c.lineTo(lerp(15, -15, (q - 0.5) * 2), lerp(-15, 15, (q - 0.5) * 2)); c.stroke(); } } }
    c.restore();
  }
}

// ---------------------------------------------------------------- the timeline
// the last word of a line that contains `word` (the answer "तीन" comes twice in ans3)
const wLast = (L, id, word, fb) => { const ws = L.words(id); for (let i = ws.length - 1; i >= 0; i--) if (ws[i].w.replace(/[^ऀ-ॿ\w]/g, '').includes(word)) return L.a(id) + ws[i].t; return L.a(id) + fb; };
function times(L) {
  const T = s3Times(L, LINES), { A, B, Wd } = T;
  T.dab = Wd('hero', 'डब्बू', 0.1) - 0.05; T.die = Wd('hero', 'डाइस', 0.85) - 0.1;
  T.nrm = Wd('f1', 'नॉर्मल', 0.3) - 0.1; T.saat = Wd('f1', 'सात', 0.85) - 0.15;
  // the rolls: the die tumbles, lands showing view i on "ऊपर", the photo pins up
  T.snap = [Wd('act1', 'ऊपर', 0.45) - 0.2, Wd('act2', 'ऊपर', 0.2) - 0.2, Wd('act3', 'ऊपर', 0.3) - 0.2];
  T.roll = [Wd('act1', 'घुमाया', 0.15) - 0.25, A('act2') - 0.1, A('act3') - 0.1, A('q') + 0.1];
  T.land = [Math.min(T.snap[0] - 0.1, T.roll[0] + 0.8), T.snap[1], T.snap[2], A('q') + 0.55];
  for (let i = 0; i < 4; i++) T.land[i] = Math.max(T.land[i], T.roll[i] + 0.45);
  const NUMW = [['एक', 'चार', 'दो'], ['दो', 'तीन', 'पाँच'], ['छह', 'एक', 'पाँच']];
  T.fx = ['act1', 'act2', 'act3'].map((id, i) => NUMW[i].map((w, j) => Wd(id, w, 0.5 + j * 0.15) - 0.05));
  T.ghost = Wd('q', 'उलटी', 0.5) - 0.1;
  T.r1 = Wd('ans2', 'पहली', 0.03) - 0.05; T.n4 = Wd('ans2', 'चार', 0.28) - 0.05; T.n2 = Wd('ans2', 'दो', 0.38) - 0.05;
  T.r3 = Wd('ans2', 'तीसरी', 0.48) - 0.05; T.n6 = Wd('ans2', 'छह', 0.58) - 0.05; T.n5 = Wd('ans2', 'पाँच', 0.66) - 0.05; T.bagal = Wd('ans2', 'यानी', 0.75) - 0.05;
  T.x2 = Wd('ans3', 'दो', 0.25) - 0.05; T.x4 = Wd('ans3', 'चार', 0.32) - 0.05; T.x5 = Wd('ans3', 'पाँच', 0.4) - 0.05; T.x6 = Wd('ans3', 'छह', 0.48) - 0.05;
  T.bacha = Wd('ans3', 'बचा', 0.6) - 0.05; T.jw = wLast(L, 'ans3', 'तीन', (B('ans3') - A('ans3')) * 0.92) - 0.05;
  return T;
}
function state(t, T) {
  const { A } = T, o = { pose: 'rest', expr: 'smile' };
  if (t >= A('hero') - 0.1 && t < T.nrm) o.pose = 'wave';
  if (t >= T.dab + 0.4 && t < T.dab + 1.1) o.expr = 'wink';
  if (t >= T.nrm && t < A('listen')) { o.pose = 'point'; o.expr = 'smile'; }
  for (let i = 0; i < 4; i++) if (t >= T.roll[i] - 0.3 && t < T.land[i]) { o.pose = 'roll'; o.expr = 'grin'; }
  if (t >= A('q') + 0.6 && t < A('ans1')) { o.pose = 'chin'; o.expr = 'think'; }
  if (t >= T.td && t < A('cmt')) { o.pose = 'cheeks'; o.expr = 'shock'; }
  if (t >= T.bagal && t < T.bagal + 1.2) { o.pose = 'cheeks'; o.expr = 'shock'; }
  if (t >= T.jw) { o.pose = 'cheer'; o.expr = 'grin'; }
  if (t >= A('win')) { o.pose = 'thumb'; o.expr = 'grin'; }
  if (t >= A('outro') - 0.1) { o.pose = 'wave'; o.expr = 'smile'; }
  o.night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  // the big die: which view it shows, and the tumble
  o.view = 0; o.hop = 0; o.spin = 0; o.blank = false;
  for (let i = 0; i < 4; i++) {
    if (t >= T.land[i]) o.view = i < 3 ? i : 0;
    if (t >= T.roll[i] && t < T.land[i]) { const u = seg(t, T.roll[i], T.land[i]); o.hop = Math.sin(Math.PI * u) * 70; o.spin = ease.inOut(u) * Math.PI * 2 * (i % 2 ? -1 : 1); o.blank = u > 0.12 && u < 0.88; o.view = i < 3 ? i : 0; }
  }
  o.squash = 0; for (let i = 0; i < 4; i++) { const u = t - T.land[i]; if (u >= 0 && u < 0.25) o.squash = Math.sin(u / 0.25 * Math.PI) * 0.08; }
  // HUD
  if (t < A('ans1') - 0.2) { const n = T.snap.filter(x => t >= x).length; o.hl = 'PHOTO'; o.tot = '0' + n; o.chg = t - (n ? T.snap[n - 1] : 0); }
  else { const ns = [T.n4, T.n2, T.n6, T.n5], n = ns.filter(x => t >= x + 0.1).length; o.hl = 'PADOSI'; o.tot = '0' + n; o.chg = n ? t - ns[n - 1] - 0.1 : t; o.fin = n === 4; }
  return o;
}
function camAt(t, T) {
  const { A } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const WIDE = { x: 270, y: 480, z: 1 }, HERO = { x: 350, y: 600, z: 1.7 }, ACT = { x: 270, y: 470, z: 1.05 }, DIVE = { x: 270, y: 420, z: 1.22 };
  const ANS = { x: 270, y: 452, z: 1.08 }, ANSC = { x: 270, y: 500, z: 1.0 };
  let cm;
  if (t < A('hero') - 0.1) cm = WIDE;
  else if (t < T.nrm - 0.1) cm = mixCam(WIDE, HERO, k(A('hero') - 0.1, A('hero') + 0.6));
  else if (t < T.td) cm = mixCam(HERO, ACT, k(T.nrm - 0.1, T.nrm + 0.8));
  else if (t < A('cmt') - 0.1) cm = mixCam(ACT, DIVE, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(DIVE, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < T.jw - 0.1) cm = mixCam(WIDE, ANS, k(A('ans1') - 0.15, A('ans1') + 0.45));
  else if (t < A('outro') - 0.1) cm = mixCam(ANS, ANSC, k(T.jw - 0.1, T.jw + 0.6));
  else cm = mixCam(ANSC, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}

// ---------------------------------------------------------------- the one scene
function world(c, t, cm, T, st) {
  const { A } = T;
  courtyard(c, t, cm, st);
  // the photos (they stay up, like the clue rows); the answer rings + PADOSI chips sit on them
  const ansOn = t >= A('ans1') - 0.2 && t < A('win');
  for (let i = 0; i < 3; i++) {
    const k = seg(t, T.snap[i] + 0.05, T.snap[i] + 0.45);
    const hl = t < A('q') ? T.fx[i].map(a => seg(t, a, a + 0.15) * (1 - seg(t, a + 0.7, a + 1.0))) : null;
    const ring = ansOn && i === 0 ? [seg(t, T.r1, T.r1 + 0.4), 0, 0] : ansOn && i === 2 ? [0, seg(t, T.r3, T.r3 + 0.4), 0] : null;
    photo(c, t, i, k, { hl, ring, still: ansOn ? 1 : 0 });
  }
  if (ansOn) {
    // the neighbours of 1, as green PADOSI chips next to their faces
    const [x1, y1] = cardCube(0), [x3, y3] = cardCube(2), kk = a => seg(t, a, a + 0.25) * (1 - seg(t, A('win') - 0.25, A('win')));
    tag(c, x1 - 40, y1 + 52, 'PADOSI 4', kk(T.n4), { kind: 'green', size: 13 });
    tag(c, x1 + 40, y1 + 52, 'PADOSI 2', kk(T.n2), { kind: 'green', size: 13 });
    tag(c, x3, y3 - 66, 'PADOSI 6', kk(T.n6), { kind: 'green', size: 13 });
    tag(c, x3 + 34, y3 + 52, 'PADOSI 5', kk(T.n5), { kind: 'green', size: 13 });
  }
  // Dabbu, the table, the big die
  dabbu(c, t, BX, CT, { pose: st.pose, expr: st.expr });
  table(c);
  ell(c, DX, CT + 2, DA * 0.95 * (1 - st.hop / 200), 9); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fill();
  c.save(); c.translate(DX, DY - st.hop); c.rotate(st.spin); c.scale(1 + st.squash, 1 - st.squash);
  cube(c, 0, 0, DA, VIEWS[st.view], { blank: st.blank, hl: t >= T.dab && t < T.die + 0.8 ? [0, 0, 0] : null, ring: t >= A('ans1') && t < T.r1 ? [seg(t, A('ans1') + 0.3, A('ans1') + 0.7), 0, 0] : null });
  c.restore();
  if (st.blank) { c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 3; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(DX, DY - st.hop, DA * 1.3 + i * 6, st.spin + i, st.spin + i + 0.7); c.stroke(); } }
  // the question: 1's opposite face
  ghost(c, t, seg(t, T.ghost, T.ghost + 0.4) * (1 - seg(t, A('win') - 0.25, A('win'))), seg(t, T.jw, T.jw + 0.35));
  // the answer chip row
  chipRow(c, t, seg(t, A('ans3') - 0.1, A('ans3') + 0.5) * (1 - seg(t, A('win') - 0.25, A('win'))), T);
}
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T);
  inWorld(c, cm, () => world(c, t, cm, T, st));
  tint(c, '#24347a', 0.72 * st.night); stars(c, t, st.night, Math.max(0, toS(cm, 0, 150)[1]));
  if (st.night > 0) { const [x, y] = toS(cm, 270, 180); glow(c, x, y, 220 * cm.z, '#ffe6a8', 0.5 * st.night); }
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.jw, 0.35);
  for (let i = 0; i < 3; i++) flash(c, t, T.snap[i] + 0.02, 0.45);   // the photo flash
  const ats = (x, y) => toS(cm, x, y), hk = hudK(t, T);
  flipC(c, W / 2, 205, st.hl, st.tot, hk, { chg: st.chg, col: st.fin ? '#7CFC9A' : '#ffffff' });
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  { const [x, y] = ats(BX, CT - 196); tag(c, x, y, 'DABBU', KK(t, T.dab, T.nrm), { kind: 'white', cols: ['#c62828'], size: 26 }); tag(c, x, y + 40, 'GALI KA LUDO CHAMPION', KK(t, T.dab + 0.4, T.nrm), { kind: 'tape', size: 14 }); }
  topTag(c, ['NORMAL DICE', 'NAHI HAI!'], KK(t, T.nrm, T.saat), { kind: 'red', size: 28 });
  topTag(c, ['AAMNE-SAAMNE KA', 'JOD 7 NAHI!'], KK(t, T.saat, A('listen')), { kind: 'tape', size: 26 });
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, 'PEHLI BAAR', KK(t, A('act1'), A('act2')), { kind: 'tape', size: 30 });
  topTag(c, 'DOOSRI BAAR', KK(t, A('act2'), A('act3')), { kind: 'tape', size: 30 });
  topTag(c, 'TEESRI BAAR', KK(t, A('act3'), A('q')), { kind: 'tape', size: 30 });
  // the question + options
  topTag(c, ['1 KE ULTI TARAF', 'KAUN SA NUMBER?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 25 });
  s3Overlay(c, t, T, { opts: ['A) 6', 'B) 3', 'C) 5', 'D) 2'], winner: WINNER, optY: [836, 900], optSize: 26 });
  // the answer
  topTag(c, ['JO CHHOOTA HAI,', 'WO ULTA NAHI!'], KK(t, A('ans1'), A('ans2')), { kind: 'green', size: 26 });
  topTag(c, 'PADOSI DHOONDHO!', KK(t, A('ans2'), T.bagal), { kind: 'tape', size: 28 });
  { const [x3, y3] = cardCube(2), [x, y] = ats(x3 - 20, y3 + 128); tag(c, clamp(x, 130, 410), y, ['6 TOH BAGAL', 'MEIN HAI!'], KK(t, T.bagal, A('ans3')), { kind: 'red', size: 20 }); }
  topTag(c, ['BACHA SIRF', 'EK NUMBER!'], KK(t, T.bacha, T.jw), { kind: 'tape', size: 26 });
  answerTag(c, t, T, ['ANSWER:', 'B) 3'], T.jw, 600);
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-23-dice', bg: '#59b4f0', cover: 34.6,
  ambience: tl => [{ type: 'wind', from: 0, to: tl.total, gain: 0.12 }, { type: 'birds', from: 0, to: tl.total, gain: 0.4 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES, oneTake: TAKE,
    sfx: [
      ...s3Sfx(K, TS),
      [s => TS(s).dab, 'pop', { f: 640, gain: 0.25 }], [s => TS(s).dab + 0.45, 'pop', { f: 760, gain: 0.18 }],
      [s => TS(s).nrm, 'impact', { gain: 0.3 }], [s => TS(s).saat, 'pop', { f: 500, gain: 0.25 }],
      // the rolls: rattle, land, the camera click as the photo pins up
      ...[0, 1, 2, 3].flatMap(i => [[s => TS(s).roll[i], 'knock', { n: 4, gap: 0.09, f: 520, gain: 0.22 }], [s => TS(s).land[i], 'thud', { gain: 0.4 }]]),
      ...[0, 1, 2].map(i => [s => TS(s).snap[i] + 0.03, 'camera', { gain: 0.45 }]),
      ...[0, 1, 2].flatMap(i => [0, 1, 2].map(j => [s => TS(s).fx[i][j], 'pop', { f: 480 + j * 90, gain: 0.2 }])),
      [s => TS(s).ghost, 'sparkle', { gain: 0.5 }],
      // the answer
      [s => TS(s).r1, 'scribble', { n: 3, gain: 0.12 }], [s => TS(s).r3, 'scribble', { n: 3, gain: 0.12 }],
      ...['n4', 'n2', 'n6', 'n5'].map((id, j) => [s => TS(s)[id], 'pop', { f: 560 + j * 60, gain: 0.26 }]),
      [s => TS(s).bagal, 'impact', { gain: 0.35 }],
      ...['x2', 'x4', 'x5', 'x6'].map(id => [s => TS(s)[id], 'tap', { gain: 0.3 }]),
      [s => TS(s).bacha, 'sparkle', { gain: 0.7 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
