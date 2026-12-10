// लाल-नीला पासा: "एक मौका" #29 (scripts/riddles-ek-mauka-s4.md), the Season 3 flow (shared parts: s3kit.mjs).
// Riddle (Leibniz's error: in his Opera Omnia, 1768, he wrote that with two dice a 12 is as likely as an 11, "each in
// only one way"): saanp-seedhi with two dice thrown together. Chacha on 88 needs exactly 12, Bua on 89 needs exactly 11.
// Who is likelier to win on the next throw? Trap: A) equal. Answer: C) Bua. 12 = red 6 + blue 6 only (1 of 36);
// 11 = red 5 + blue 6 OR red 6 + blue 5 (2 of 36), so Bua's chance is twice Chacha's.
// The honest clue: the two dice are different colours (red and blue), said aloud in f1 and kept that way throughout.
// One location: a terrace on Diwali night (fireworks, diyas, fairy lights); the board lies on a charpai, Chacha sits
// behind it on the left, Bua on the right, and the dice land in a brass thali in front.
// HUD: CHACHA 12 · BUA 11 (what each needs), then the count of ways (TARIKA / TARIKE) 01 · 02 in the answer.
// Voice: ONE natural take (s3kit TAKE: the whole script in one request, cut by aligning it with each line read alone).
// Make it:  node make.mjs --reel=riddle29
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, qMarks, KK, tint, stars, TAKE,
  tag, topTag, flipC, confetti, NAV, GOLD, EN, PAPER } from '../s3kit.mjs';

const WINNER = WINNERS[29];
// ---------------------------------------------------------------- the script (one take: commas inside a line, a stop only at its end)
const { LINES, K } = s3Lines({
  winner: WINNER, take: true,
  setup: [
    { id: 'f1', text: 'दिवाली की रात, साँप सीढ़ी का खेल, और दो पासे एक साथ, एक लाल, एक नीला।', gap: 0.2,
      wordTimes: [0.12, 0.47, 0.58, 1.02, 1.3, 1.62, 1.75, 2.36, 2.55, 2.7, 3.07, 3.2, 3.77, 3.97, 4.7, 4.88] },
    { id: 'hero', text: 'चाचा हैं अट्ठासी पर, जीतने के लिए चाहिए, पूरे बारह।', gap: 0.2, wordTimes: [0.12, 0.42, 0.69, 0.95, 1.33, 1.62, 1.74, 1.95, 2.63, 2.88] },
    { id: 'f2', text: 'और बुआ हैं नवासी पर, उन्हें चाहिए, ग्यारह।', gap: 0.2, wordTimes: [0.1, 0.25, 0.48, 0.62, 0.95, 1.38, 1.62, 2.02] },
  ],
  act: [
    { id: 'act1', text: 'चाचा ने फेंका, लाल छह, नीला चार, यानी दस, गया!', gap: 0.3, wordTimes: [0.15, 0.45, 0.58, 1.19, 1.5, 2.2, 2.45, 3.04, 3.65, 4.31] },
    { id: 'act2', text: 'बुआ ने फेंका, लाल पाँच, नीला पाँच, फिर दस, गई!', gap: 0.3, wordTimes: [0.1, 0.38, 0.69, 1.3, 1.86, 2.6, 3.08, 3.81, 4.02, 4.69] },
  ],
  q: { id: 'q', text: 'तो बताओ, अगली चाल में, किसके जीतने का चांस ज़्यादा है?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— दोनों बराबर, बी— चाचा, सी— बुआ, डी— जिसकी बारी पहले।', gap: 0.2, wordTimes: [0.1, 0.67, 0.98, 1.68, 2.24, 2.89, 3.45, 4.08, 4.77, 5.2, 5.71] },
  twist: { id: 'twist', text: 'पर जल्दी मत करना, कैलकुलस खोजने वाले, बड़े गणितज्ञ लाइबनिज़ ने भी, लिख दिया था कि दोनों बराबर हैं!', gap: 0.15,
    wordTimes: [0.13, 0.3, 0.5, 0.75, 1.34, 1.79, 2.1, 2.58, 2.85, 3.34, 3.85, 3.98, 4.12, 4.35, 4.6, 5.09, 5.25, 5.55, 5.9] },
  ans: [
    // (two takes skipped ans2's first half: the TTS jumped from ans1's "नीला छह" to the same words in ans2. So no
    //  phrase may repeat across ans1/ans2: "दोनों पासों पर छह" here, and the swap said differently in ans2.)
    { id: 'ans1', text: 'देखो, बारह आने का बस एक ही तरीका है, दोनों पासों पर छह।', gap: 0.15, wordTimes: [0.13, 0.75, 1.08, 1.38, 1.7, 1.88, 2.05, 2.15, 2.32, 2.62, 3.04, 3.3, 3.45] },
    { id: 'ans2', text: 'पर ग्यारह के दो तरीके हैं, लाल पाँच और नीला छह, या फिर उल्टा, लाल पर छह, नीले पर पाँच!', gap: 0.15,
      wordTimes: [0.14, 0.35, 0.7, 0.82, 0.95, 1.15, 1.48, 1.89, 2.51, 2.66, 2.92, 3.52, 3.68, 3.85, 4.47, 4.75, 5.08, 5.66, 5.92, 6.1] },
    { id: 'ans3', text: 'यानी बुआ का चांस, चाचा से दोगुना, जवाब है सी, बुआ!', gap: 0.1, wordTimes: [0.09, 0.4, 0.68, 0.8, 1.27, 1.55, 1.68, 2.22, 2.55, 2.97, 3.57] },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the set (world = screen at z 1)
const CX = 270;
const BF = { y: 574, hw: 150 }, BN = { y: 690, hw: 184 };   // the board: far + near edge (a little perspective)
const FF = { y: 558, hw: 188 }, FN = { y: 708, hw: 228 };   // the charpai frame
const CHX = 104, BUX = 436, SEAT = 590;                     // Chacha (left) and Bua (right) sit behind the charpai
const HAND = { c: [CHX + 50, SEAT - 136], b: [BUX - 50, SEAT - 136] };   // the throwing hand (pose 'roll')
const REST = { r: [226, 772], b: [314, 772] }, DS = 44;     // the dice in the thali; DS = the front face size
const TOK = { c: '#2e9e4f', b: '#f39c12' };                 // the tokens: Chacha green, Bua orange
const RED = { f: '#d8322c', t: '#f07468', s: '#a01f1a' }, BLUE = { f: '#2a68d6', t: '#7aa4f0', s: '#1a4598' };

const bp = (u, v) => { const hw = lerp(BF.hw, BN.hw, v); return [CX + (u - 0.5) * 2 * hw, lerp(BF.y, BN.y, v)]; };
const fp = (u, v) => { const hw = lerp(FF.hw, FN.hw, v); return [CX + (u - 0.5) * 2 * hw, lerp(FF.y, FN.y, v)]; };
// square n (1..100) → board (u, v) of its centre. Row 0 is the far row (91–100); the numbers snake (boustrophedon).
function cellUV(n) { const rb = Math.floor((n - 1) / 10), k = (n - 1) % 10, col = rb % 2 ? 9 - k : k, row = 9 - rb; return [(col + 0.5) / 10, (row + 0.5) / 10]; }
const cellXY = n => bp(...cellUV(n));
const numAt = (row, col) => { const rb = 9 - row; return rb * 10 + (rb % 2 ? 10 - col : col + 1); };

// ---------------------------------------------------------------- the dice (a front face with pips + a top and side sliver)
const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
function die(c, x, y, s, v, P, o = {}) {
  c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); if (o.sq) c.scale(1 + o.sq, 1 - o.sq);
  const h = s / 2, d = s * 0.26, lw = Math.max(1.4, s * 0.05);
  if (o.glow > 0) glow(c, 0, 0, s * 1.5, '#fff3a0', 0.85 * o.glow);
  c.lineJoin = 'round'; c.strokeStyle = '#1f1a2b'; c.lineWidth = lw;
  // top + right slivers
  c.beginPath(); c.moveTo(-h, -h); c.lineTo(-h + d, -h - d); c.lineTo(h + d, -h - d); c.lineTo(h, -h); c.closePath(); c.fillStyle = P.t; c.fill(); c.stroke();
  c.beginPath(); c.moveTo(h, -h); c.lineTo(h + d, -h - d); c.lineTo(h + d, h - d); c.lineTo(h, h); c.closePath(); c.fillStyle = P.s; c.fill(); c.stroke();
  // the front face
  rr(c, -h, -h, s, s, s * 0.16); c.fillStyle = P.f; c.fill(); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.18)'; rr(c, -h + s * 0.08, -h + s * 0.08, s * 0.84, s * 0.2, s * 0.08); c.fill();
  if (o.blank) { c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = s * 0.07; c.lineCap = 'round'; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(-h * 0.6, i * s * 0.24); c.lineTo(h * 0.6, i * s * 0.24); c.stroke(); } }
  else for (const [px, py] of PIPS[v]) { circ(c, px * s * 0.27, py * s * 0.27, s * 0.095); c.fillStyle = '#ffffff'; c.fill(); }
  c.restore();
}

// ---------------------------------------------------------------- Chacha + Bua (front view, seated behind the charpai)
// part 'body' = the torso (drawn before the charpai), part 'top' = the arms + head (drawn after, so the hands rest on it)
function person(c, t, x, y, o, part) {
  const ch = o.who === 'chacha', SK = ch ? '#c98c62' : '#d9a07a', sk = S(SK, 0.22), lw = 2.4, s = ch ? 1 : -1;   // s: the side facing the board
  const pose = o.pose || 'rest', ex = o.expr || 'smile';
  const bob = Math.sin(t * 2.2 + (ch ? 0 : 1.7)) * 1.2 + (pose === 'cheer' ? -Math.abs(Math.sin(t * 8)) * 4 : 0);
  const TOP = ch ? '#efe6d2' : '#8e3b8f', TOPD = ch ? '#cfc3a8' : '#6c2a6e';
  c.save(); c.translate(x, y + (o.tilt ? o.tilt * 30 : 0)); if (o.tilt) c.rotate(-s * o.tilt);
  if (part === 'body') {
    cel(c, () => rr(c, -40, -98 + bob, 80, 124, 18), TOP, TOPD, [-4, 2], lw);
    if (ch) {
      c.strokeStyle = '#b8ab90'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -94 + bob); c.lineTo(0, -48 + bob); c.stroke();
      for (let i = 0; i < 3; i++) { circ(c, 3, -86 + i * 12 + bob, 2); c.fillStyle = '#8a7a5a'; c.fill(); }
      for (const sd of [-1, 1]) cel(c, () => { c.beginPath(); c.moveTo(sd * 40, -82 + bob); c.quadraticCurveTo(sd * 32, -98 + bob, sd * 17, -98 + bob); c.lineTo(sd * 9, -30 + bob); c.lineTo(sd * 10, 26); c.lineTo(sd * 40, 26); c.closePath(); }, '#7a5a3a', '#5e4228', [0, 1], lw);
    } else {
      c.strokeStyle = GOLD; c.lineWidth = 6; c.beginPath(); c.moveTo(-36 * s, -92 + bob); c.quadraticCurveTo(0, -40 + bob, 34 * s, 24); c.stroke();
      c.strokeStyle = '#c0392b'; c.lineWidth = 2; c.beginPath(); c.moveTo(-36 * s, -84 + bob); c.quadraticCurveTo(2 * s, -32 + bob, 30 * s, 26); c.stroke();
    }
    c.restore(); return;
  }
  // ---- arms (points written for the inner side = +x; mirrored by s)
  const wave = Math.sin(t * 9) * 6, shake = Math.sin(t * 30) * 4;
  const OUT = [[-46, -40], [-50, -4]];
  const P = {
    rest: [[[46, -40], [52, -4]], OUT], roll: [[[60, -104], [50 + shake, -136]], OUT], throw: [[[62, -66], [94, -46]], OUT],
    finger: [[[58, -96], [56, -130], 'finger'], OUT], chin: [[[44, -60], [16, -100]], OUT],
    cheeks: [[[52, -88], [40, -124]], [[-52, -88], [-40, -124]]], cheer: [[[54, -116], [60, -150]], [[-54, -116], [-60, -150]]],
    wave: [[[60, -108], [66 + wave, -142]], OUT], faint: [[[46, -30], [58, 6]], [[-46, -30], [-56, 6]]],
  };
  const M = p => [p[0] * s, p[1] + bob];
  const arm = (sd, el, hd, extra) => {
    const sh = [sd * 33, -86 + bob];
    cel(c, () => capsule(c, sh, el, 10, 9), SK, sk, [-1, 1], lw);
    cel(c, () => capsule(c, el, hd, 9, 8), SK, sk, [-1, 1], lw);
    if (extra === 'finger') { const dd = [hd[0] - el[0], hd[1] - el[1]], n = Math.hypot(dd[0], dd[1]); cel(c, () => capsule(c, hd, [hd[0] + dd[0] / n * 13, hd[1] + dd[1] / n * 13], 3.6, 3), SK, sk, [0, 0], lw); }
    cel(c, () => circ(c, hd[0], hd[1], 8.5), SK, sk, [-1, 1], lw);
    if (!ch) { c.strokeStyle = '#e8b13a'; c.lineWidth = 3; c.beginPath(); const bx = lerp(el[0], hd[0], 0.78), by = lerp(el[1], hd[1], 0.78); c.arc(bx, by, 8, 0, Math.PI * 2); c.stroke(); }   // bangles
    cel(c, () => capsule(c, sh, [lerp(sh[0], el[0], 0.5), lerp(sh[1], el[1], 0.5)], 12, 11), TOP, TOPD, [-1, 1], lw);
  };
  const [pi, po] = P[pose] || P.rest;
  arm(-s, M(po[0]), M(po[1]), po[2]); arm(s, M(pi[0]), M(pi[1]), pi[2]);
  // ---- the head
  const hy = -134 + bob;
  if (!ch) cel(c, () => circ(c, 0, hy - 30, 15), '#4a4a52', '#38383e', [0, 0], lw);   // the bun
  for (const sd of [-1, 1]) cel(c, () => ell(c, sd * 30, hy + 3, 6, 8), SK, sk, [0, 0], lw);
  cel(c, () => circ(c, 0, hy, 31), SK, S(SK, 0.18), [-4, 3], lw);
  if (ch) {
    c.fillStyle = '#ddd8cf'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * 27, hy - 2, 6, 11, sd * 0.3, 0, Math.PI * 2); c.fill(); }
    cel(c, () => { c.beginPath(); c.moveTo(-31, hy - 13); c.lineTo(-25, hy - 35); c.quadraticCurveTo(0, hy - 44, 25, hy - 35); c.lineTo(31, hy - 13); c.quadraticCurveTo(0, hy - 21, -31, hy - 13); c.closePath(); }, '#f7f4ec', '#d9d3c2', [0, 1], lw);   // the white topi
    c.strokeStyle = '#d9d3c2'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, hy - 41); c.lineTo(0, hy - 19); c.stroke();
  } else {
    cel(c, () => { c.beginPath(); c.arc(0, hy, 33, Math.PI, 0); c.lineTo(31, hy - 4); c.quadraticCurveTo(16, hy - 20, 0, hy - 25); c.quadraticCurveTo(-16, hy - 20, -31, hy - 4); c.closePath(); }, '#3c3c44', '#2a2a30', [0, 1], lw);
    c.strokeStyle = '#d0021b'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, hy - 33); c.lineTo(0, hy - 25); c.stroke();   // sindoor in the parting
    circ(c, 0, hy - 13, 4.8); c.fillStyle = '#d0021b'; c.fill();                                                           // the big bindi
    for (const sd of [-1, 1]) { circ(c, sd * 31, hy + 11, 3.6); c.fillStyle = GOLD; c.fill(); }                            // earrings
  }
  // brows + eyes
  const raise = ex === 'shock' ? -5 : ex === 'think' ? -2 : 0, brow = ch ? '#bdb6aa' : '#2a1d14';
  c.strokeStyle = brow; c.lineWidth = ch ? 4 : 3; c.lineCap = 'round';
  for (const sd of [-1, 1]) {
    const up = ex === 'think' && sd === 1 ? -3 : 0, st = ex === 'stern' ? 3 * (sd === 1 ? 1 : 1) : 0;
    c.beginPath(); c.moveTo(sd * 5, hy - 10 + raise + up + st); c.quadraticCurveTo(sd * 11, hy - 14 + raise + up, sd * 17, hy - 11 + raise + up - st * 0.5); c.stroke();
  }
  const blink = ((t + (ch ? 0 : 1.1)) % 3.3) < 0.12 && ex !== 'shock' && ex !== 'faint';
  for (const sd of [-1, 1]) {
    const ex0 = sd * 11, ey = hy - 1;
    if (ex === 'faint') { c.strokeStyle = '#2a1d14'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(ex0 - 4, ey - 4); c.lineTo(ex0 + 4, ey + 4); c.moveTo(ex0 + 4, ey - 4); c.lineTo(ex0 - 4, ey + 4); c.stroke(); continue; }
    if (ex === 'grin' || blink || (ex === 'wink' && sd === s)) { c.strokeStyle = '#2a1d14'; c.lineWidth = 2.4; c.beginPath(); c.arc(ex0, ey + 2, 4, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); continue; }
    if (ex === 'shock') { circ(c, ex0, ey, 6); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#2a1d14'; c.stroke(); circ(c, ex0, ey, 2.4); c.fillStyle = '#2a1d14'; c.fill(); continue; }
    const lx = ex === 'think' ? -2 : s * 1.2, ly = ex === 'think' ? -2 : 0;
    ell(c, ex0 + lx, ey + ly, 3.4, 4.2); c.fillStyle = '#2a1d14'; c.fill(); circ(c, ex0 + lx + 1, ey + ly - 1.4, 1); c.fillStyle = '#ffffff'; c.fill();
  }
  c.fillStyle = 'rgba(230,110,90,0.3)'; for (const sd of [-1, 1]) { ell(c, sd * 19, hy + 9, 5, 3); c.fill(); }
  // the mouth (+ Chacha's white moustache over it)
  c.fillStyle = '#6a1e1e'; c.strokeStyle = '#2a1d14'; c.lineWidth = 2;
  if (ex === 'shock' || ex === 'faint') { ell(c, 0, hy + 16, 5, 6.5); c.fill(); c.stroke(); }
  else if (ex === 'grin' || ex === 'wink') { c.beginPath(); c.moveTo(-10, hy + 11); c.quadraticCurveTo(0, hy + 25, 10, hy + 11); c.closePath(); c.fill(); c.stroke(); }
  else if (ex === 'think' || ex === 'stern') { c.beginPath(); c.moveTo(-6, hy + 15); c.lineTo(6, hy + 14); c.stroke(); }
  else { c.beginPath(); c.moveTo(-8, hy + 12); c.quadraticCurveTo(0, hy + 19, 8, hy + 12); c.stroke(); }
  if (ch) { c.fillStyle = '#efebe3'; c.strokeStyle = '#bdb6aa'; c.lineWidth = 1.2; for (const sd of [-1, 1]) { c.save(); c.translate(sd * 8, hy + 8); c.rotate(sd * 0.25); ell(c, 0, 0, 10, 4.6); c.fill(); c.stroke(); c.restore(); } }
  c.restore();
}

// ---------------------------------------------------------------- the terrace
const FW = []; { const r = rng(2929); let tt = 0.3; while (tt < 95) { FW.push({ t: tt, x: 40 + r() * 460, y: 50 + r() * 180, col: ['#ffd54f', '#ff6b6b', '#4dd0e1', '#81c784', '#ba68c8', '#ffb74d'][Math.floor(r() * 6)], n: 12 + Math.floor(r() * 6) }); tt += 1.5 + r() * 1.7; } }
function fireworks(c, t, amt) {
  for (const f of FW) {
    const u = t - f.t; if (u < -0.5 || u > 1.6) continue;
    if (u < 0) { const p = (u + 0.5) / 0.5; c.save(); c.globalAlpha = amt; circ(c, f.x, lerp(320, f.y, p), 1.8); c.fillStyle = '#ffe6b4'; c.fill(); c.restore(); continue; }
    const p = u / 1.6, R = 46 * ease.out(Math.min(1, u / 0.8));
    c.save(); c.globalAlpha = amt * (1 - p);
    glow(c, f.x, f.y, R * 1.3, f.col, 0.22 * (1 - p));
    for (let i = 0; i < f.n; i++) { const a = i / f.n * Math.PI * 2, x = f.x + Math.cos(a) * R, y = f.y + Math.sin(a) * R + 30 * p * p; circ(c, x, y, 2.3 * (1 - p * 0.5)); c.fillStyle = f.col; c.fill(); }
    c.restore();
  }
}
function terrace(c, t, cm, st) {
  const v = view(cm);
  // the dusk sky
  c.fillStyle = lin(c, 0, -200, 0, 340, [[0, '#141a44'], [0.55, '#3d2f6e'], [0.85, '#8a4a7a'], [1, '#e07a5f']]); c.fillRect(v.x0, v.y0, v.x1 - v.x0, 345 - v.y0);
  { const r = rng(5); c.fillStyle = '#ffffff'; for (let i = 0; i < 30; i++) { const x = r() * 540, y = r() * 200 - 40; c.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(t * 1.5 + i)); circ(c, x, y, 0.9); c.fill(); } c.globalAlpha = 1; }
  circ(c, 470, 70, 16); c.fillStyle = '#f4ecd2'; c.fill(); circ(c, 476, 66, 14); c.fillStyle = '#2a2458'; c.fill();   // a thin moon
  fireworks(c, t, 0.75 + 0.25 * st.night);
  // far rooftops with lit windows + lights
  const roofs = [[-40, 300, 90], [44, 284, 70], [108, 306, 80], [182, 292, 66], [244, 310, 74], [312, 288, 86], [392, 302, 70], [458, 280, 100]];
  for (const [x, y, w] of roofs) { c.fillStyle = '#2a2342'; c.fillRect(x, y, w, 360 - y); const r = rng(x + 99); for (let i = 0; i < 4; i++) { if (r() < 0.45) continue; c.fillStyle = r() < 0.5 ? '#ffd27a' : '#ffb35c'; c.fillRect(x + 8 + i * (w - 16) / 4, y + 12 + (i % 2) * 14, 8, 9); } }
  for (const [x, y, w] of roofs) for (let i = 0; i < 6; i++) { const on = Math.sin(t * 3 + i * 1.7 + x) > -0.2; circ(c, x + 6 + i * (w - 12) / 5, y - 2, 1.8); c.fillStyle = on ? ['#ffd54f', '#ff6b6b', '#4dd0e1'][i % 3] : '#555'; c.fill(); }
  // the parapet with its diyas
  c.fillStyle = '#d6c3a0'; c.fillRect(v.x0, 346, v.x1 - v.x0, 90); c.fillStyle = '#bfa97f'; c.fillRect(v.x0, 420, v.x1 - v.x0, 16);
  cel(c, () => rr(c, -30, 336, 600, 14, 3), '#ebe0c8', '#cbbd9e', [0, 2], 2);
  for (let i = 0; i < 10; i++) { const x = 25 + i * 55; diya(c, t, x, 336, i); }
  // the fairy-light string across the top
  c.strokeStyle = '#3a3a3a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-20, 250); c.quadraticCurveTo(270, 310, 560, 250); c.stroke();
  for (let i = 0; i <= 22; i++) { const u = i / 22, x = lerp(-20, 560, u), y = (1 - u) * (1 - u) * 250 + 2 * u * (1 - u) * 310 + u * u * 250 + 5; const on = Math.sin(t * 4 + i * 1.3) > -0.3, col = ['#ffd54f', '#ff6b6b', '#4dd0e1', '#81c784'][i % 4];
    if (on) glow(c, x, y, 10, col, 0.6); circ(c, x, y, 3); c.fillStyle = on ? col : '#5a5a5a'; c.fill(); }
  // the terrace floor + a rangoli
  c.fillStyle = '#b89f78'; c.fillRect(v.x0, 436, v.x1 - v.x0, v.y1 - 436);
  c.strokeStyle = 'rgba(90,60,30,0.2)'; c.lineWidth = 1.5; for (let y = 470; y < v.y1; y += 52) { c.beginPath(); c.moveTo(v.x0, y); c.lineTo(v.x1, y); c.stroke(); }
  for (let x = -60; x < 640; x += 76) { c.beginPath(); c.moveTo(x, 436); c.lineTo(x + (x - 270) * 0.9, v.y1); c.stroke(); }
  rangoli(c, t, 270, 890);
}
function diya(c, t, x, y, i) {
  const fl = 1 + 0.15 * Math.sin(t * 13 + i * 2.1);
  glow(c, x, y - 10, 26 * fl, '#ffb347', 0.55);
  cel(c, () => { c.beginPath(); c.moveTo(x - 11, y - 6); c.quadraticCurveTo(x, y + 6, x + 11, y - 6); c.closePath(); }, '#c0582a', '#9a4020', [0, 1], 1.4);
  c.save(); c.translate(x, y - 8); c.scale(1, fl); c.beginPath(); c.moveTo(0, -12); c.quadraticCurveTo(5, -3, 0, 2); c.quadraticCurveTo(-5, -3, 0, -12); c.fillStyle = '#ffcf4a'; c.fill(); c.beginPath(); c.moveTo(0, -7); c.quadraticCurveTo(2.5, -2, 0, 1); c.quadraticCurveTo(-2.5, -2, 0, -7); c.fillStyle = '#fff6d0'; c.fill(); c.restore();
}
function rangoli(c, t, x, y) {
  c.save(); c.translate(x, y); c.scale(1, 0.42);
  const cols = ['#e53935', '#fdd835', '#43a047', '#1e88e5', '#8e24aa'];
  circ(c, 0, 0, 120); c.fillStyle = '#f8f1e0'; c.fill();
  for (let ring = 0; ring < 4; ring++) { const R = 110 - ring * 26, n = 8 + ring * 0; for (let i = 0; i < n; i++) { c.save(); c.rotate(i / n * Math.PI * 2 + ring * 0.2); c.beginPath(); c.ellipse(0, -R * 0.6, R * 0.16, R * 0.38, 0, 0, Math.PI * 2); c.fillStyle = cols[(ring + i) % 5]; c.fill(); c.restore(); } }
  circ(c, 0, 0, 16); c.fillStyle = '#fdd835'; c.fill();
  c.restore();
}
function charpai(c) {
  for (const sd of [-1, 1]) cel(c, () => rr(c, CX + sd * (FN.hw - 10) - 8, FN.y - 8, 16, 66, 3), '#8a5a30', '#6a4020', [2, 0], 2);
  cel(c, () => poly(c, [fp(0, 0), fp(1, 0), fp(1, 1), fp(0, 1)]), '#9a6638', '#7a4a26', [0, 3], 2.2);
  const ip = (u, v) => fp(lerp(0.045, 0.955, u), lerp(0.09, 0.91, v));
  c.save(); poly(c, [ip(0, 0), ip(1, 0), ip(1, 1), ip(0, 1)]); c.fillStyle = '#e4d09a'; c.fill(); c.clip();
  c.strokeStyle = '#c3aa6c'; c.lineWidth = 2; for (let k = -320; k < 320; k += 11) { c.beginPath(); c.moveTo(CX + k - 150, FF.y); c.lineTo(CX + k + 150, FN.y); c.stroke(); c.beginPath(); c.moveTo(CX + k + 150, FF.y); c.lineTo(CX + k - 150, FN.y); c.stroke(); }
  c.restore();
}
const CELLC = ['#fff3c4', '#ffd6a5', '#cdeac0', '#bde0fe', '#ffc8dd'];
function board(c, t, st) {
  cel(c, () => poly(c, [bp(-0.035, -0.045), bp(1.035, -0.045), bp(1.035, 1.045), bp(-0.035, 1.045)]), '#1f6f4a', '#16523a', [0, 2], 2);
  for (let row = 0; row < 10; row++) for (let col = 0; col < 10; col++) {
    poly(c, [bp(col / 10, row / 10), bp((col + 1) / 10, row / 10), bp((col + 1) / 10, (row + 1) / 10), bp(col / 10, (row + 1) / 10)]);
    const n = numAt(row, col); c.fillStyle = n === 100 ? '#ffe066' : CELLC[(row * 3 + col) % 5]; c.fill(); c.strokeStyle = 'rgba(40,60,50,0.35)'; c.lineWidth = 0.8; c.stroke();
    const [x, y] = bp((col + 0.5) / 10, (row + 0.5) / 10); c.save(); c.translate(x, y + 0.5); c.scale(1, 0.78);
    c.font = `900 ${n === 100 ? 9 : 8.5}px ${EN}`; c.fillStyle = 'rgba(28,42,77,0.85)'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(n), 0, 0); c.restore();
  }
  // the ladder 13 → 54, the snake 87 → 36 (its mouth right next to Chacha's 88)
  { const [a, b] = [cellXY(13), cellXY(54)], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy), px = -dy / n * 6, py = dx / n * 6;
    c.strokeStyle = '#8a5a2a'; c.lineWidth = 2.4; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(a[0] + px * sd, a[1] + py * sd); c.lineTo(b[0] + px * sd, b[1] + py * sd); c.stroke(); }
    for (let i = 1; i < 7; i++) { const u = i / 7, x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u); c.beginPath(); c.moveTo(x - px, y - py); c.lineTo(x + px, y + py); c.stroke(); } }
  { const [hx, hy] = cellXY(87), [tx, ty] = cellXY(36), pts = [];
    for (let i = 0; i <= 24; i++) { const u = i / 24, x = lerp(hx, tx, u), y = lerp(hy, ty, u), w = Math.sin(u * Math.PI * 3 + t * 2) * 7 * (1 - u * 0.4); pts.push([x + w, y]); }
    for (const [col, w] of [['#1f4a1f', 7.5], ['#7cc242', 5]]) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); }
    c.fillStyle = '#e8d24a'; for (let i = 2; i < 23; i += 3) { circ(c, pts[i][0], pts[i][1], 1.4); c.fill(); }
    cel(c, () => ell(c, pts[0][0], pts[0][1] - 1, 7, 5), '#7cc242', '#4f8a24', [0, 1], 1.4);
    circ(c, pts[0][0] - 2.5, pts[0][1] - 3, 1.3); circ(c, pts[0][0] + 2.5, pts[0][1] - 3, 1.3); c.fillStyle = '#1f1a2b'; c.fill();
    c.strokeStyle = '#e53935'; c.lineWidth = 1.2; const fl = Math.sin(t * 9) > 0 ? 1 : 0.4; c.beginPath(); c.moveTo(pts[0][0], pts[0][1] + 3); c.lineTo(pts[0][0] + 2, pts[0][1] + 3 + 6 * fl); c.stroke(); }
  // the 100 star
  { const [x, y] = cellXY(100); glow(c, x, y, 26, GOLD, 0.35 + 0.15 * Math.sin(t * 3)); }
}
function path100(c, n, col, k) {
  if (k <= 0) return; const pts = []; for (let i = n; i <= 100; i++) pts.push(cellXY(i));
  const m = Math.max(1, Math.round((pts.length - 1) * clamp(k)));
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha *= clamp(k * 3);
  const trace = () => { c.beginPath(); for (let i = 0; i <= m; i++) i ? c.lineTo(pts[i][0], pts[i][1] - 3) : c.moveTo(pts[i][0], pts[i][1] - 3); c.stroke(); };
  c.strokeStyle = '#ffffff'; c.lineWidth = 6.5; trace();
  c.setLineDash([6, 4]); c.strokeStyle = col; c.lineWidth = 4; trace();
  const e = pts[m]; c.setLineDash([]); circ(c, e[0], e[1] - 3, 4.5); c.fillStyle = col; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#ffffff'; c.stroke();
  c.restore();
}
function pawn(c, x, y, col, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  ell(c, 0, 1, 9, 3.5); c.fillStyle = 'rgba(0,0,0,0.3)'; c.fill();
  cel(c, () => { c.beginPath(); c.moveTo(-8, 0); c.quadraticCurveTo(-7, -4, -3.5, -8); c.lineTo(-3, -15); c.lineTo(3, -15); c.lineTo(3.5, -8); c.quadraticCurveTo(7, -4, 8, 0); c.closePath(); }, col, S(col, 0.3), [-1, 0], 1.3);
  cel(c, () => circ(c, 0, -19, 5.5), col, S(col, 0.3), [-1, 1], 1.3);
  c.fillStyle = 'rgba(255,255,255,0.55)'; circ(c, -1.8, -20.5, 1.6); c.fill();
  c.restore();
}
function thali(c) {
  ell(c, CX, 796, 126, 30); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fill();
  cel(c, () => ell(c, CX, 790, 124, 30), '#d9a441', '#b07d24', [0, 2], 2);
  ell(c, CX, 790, 104, 22); c.fillStyle = '#e8bd5c'; c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 2; c.beginPath(); c.ellipse(CX, 790, 112, 26, 0, Math.PI * 1.1, Math.PI * 1.45); c.stroke();
}

// ---------------------------------------------------------------- the twist: a generic 17th-century mathematician (silhouette, no likeness)
function sage(c, t, k) {
  if (k <= 0) return; c.save(); c.translate(W / 2, 640); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  circ(c, 0, -10, 130); c.fillStyle = 'rgba(241,229,200,0.95)'; c.fill(); c.lineWidth = 4; c.strokeStyle = NAV; c.stroke();
  c.fillStyle = '#26324f';
  c.beginPath(); c.moveTo(-64, 110); c.quadraticCurveTo(-62, 24, -32, 10); c.lineTo(32, 10); c.quadraticCurveTo(62, 24, 64, 110); c.closePath(); c.fill();   // the coat
  for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) { circ(c, sd * (30 + (i % 2) * 6), -54 + i * 13, 14); c.fill(); }                                   // the long curly wig
  circ(c, 0, -42, 30); c.fill();
  for (let i = 0; i < 5; i++) { circ(c, -24 + i * 12, -72 + Math.abs(i - 2) * 3, 13); c.fill(); }
  c.lineWidth = 14; c.lineCap = 'round'; c.strokeStyle = '#26324f'; c.beginPath(); c.moveTo(-40, 30); c.lineTo(-68, -6); c.lineTo(-60, -38); c.stroke();   // the arm
  c.save(); c.translate(-60, -42); c.rotate(-0.45 + Math.sin(t * 5) * 0.1); c.beginPath(); c.moveTo(0, 4); c.quadraticCurveTo(-12, -30, 4, -62); c.quadraticCurveTo(12, -30, 0, 4); c.fillStyle = '#f5f0e6'; c.fill(); c.strokeStyle = NAV; c.lineWidth = 1.5; c.stroke(); c.restore();   // the quill
  c.save(); c.translate(70, -26); c.rotate(0.1); c.shadowColor = 'rgba(0,0,0,0.25)'; c.shadowOffsetY = 3; c.shadowBlur = 5; rr(c, -48, -34, 96, 68, 4); c.fillStyle = '#fffdf6'; c.fill(); c.shadowColor = 'transparent'; c.lineWidth = 2; c.strokeStyle = NAV; c.stroke();
  c.font = `900 20px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('11 vs 12', 0, -12); c.fillStyle = '#c62828'; c.font = `900 17px ${EN}`; c.fillText('BARABAR!', 0, 14); c.restore();
  c.restore();
}

// ---------------------------------------------------------------- the answer card (screen space): the ways to make 12 and 11
function waysCard(c, t, T) {
  const { A } = T, k = seg(t, A('ans1') - 0.05, A('ans1') + 0.3) * (1 - seg(t, T.jw - 0.3, T.jw - 0.05));
  if (k <= 0) return;
  c.save(); c.globalAlpha *= clamp(k * 2); const s = 0.9 + 0.1 * ease.back(clamp(k)); c.translate(W / 2, 404); c.scale(s, s); c.translate(-W / 2, -404);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 6; c.shadowBlur = 12; rr(c, 150, 286, 240, 236, 14); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 4; c.strokeStyle = GOLD; rr(c, 157, 293, 226, 222, 10); c.stroke();
  const rows = [
    { y: 340, n: '12', col: TOK.c, at: T.a12, dice: [[6, T.a1r], [6, T.a1b]] },
    { y: 416, n: '11', col: TOK.b, at: T.a11, dice: [[5, T.b1r], [6, T.b1b]] },
    { y: 484, n: '11', col: TOK.b, at: T.ya, dice: [[6, T.b2r], [5, T.b2b]] },
  ];
  // the divider between 12 and 11
  c.strokeStyle = 'rgba(28,42,77,0.25)'; c.lineWidth = 2; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(170, 378); c.lineTo(370, 378); c.stroke(); c.setLineDash([]);
  for (const r of rows) {
    const bk = seg(t, r.at - 0.05, r.at + 0.25); if (bk <= 0) continue;
    c.save(); c.translate(192, r.y); const bs = ease.back(clamp(bk)); c.scale(bs, bs);
    circ(c, 0, 0, 22); c.fillStyle = r.col; c.fill(); c.lineWidth = 3; c.strokeStyle = NAV; c.stroke();
    c.font = `900 22px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(r.n, 0, 1); c.restore();
    c.font = `900 24px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.globalAlpha *= 1; c.fillText('=', 226, r.y + 1);
    r.dice.forEach(([v, a], j) => { const dk = seg(t, a - 0.08, a + 0.22); if (dk <= 0) return; const x = j ? 334 : 266;
      die(c, x, r.y + 4, 40 * ease.back(clamp(dk)), v, j ? BLUE : RED, { glow: seg(t, a, a + 0.15) * (1 - seg(t, a + 0.6, a + 1.0)) }); });
    if (seg(t, r.dice[0][1], r.dice[0][1] + 0.2) > 0) { c.font = `900 22px ${EN}`; c.fillStyle = NAV; c.fillText('+', 300, r.y + 3); }
  }
  c.restore();
}

// ---------------------------------------------------------------- the timeline
const clean = w => w.replace(/[^ऀ-ॿ\w]/g, '');
// the n-th word of a line that equals `word` exactly (several words repeat: छह, पाँच, लाल, बुआ…)
const wX = (L, id, word, n, fb) => { const ws = L.words(id); let k = 0; for (let i = 0; i < ws.length; i++) if (clean(ws[i].w) === word && ++k === n) return L.a(id) + ws[i].t; return L.a(id) + fb; };
function times(L) {
  const T = s3Times(L, LINES), { A, B, Wd } = T, d = id => B(id) - A(id);
  T.td = Wd('twist', 'कैलकुलस', 0.2) - 0.2; T.miss = Wd('twist', 'लाइबनिज़', 0.55) - 0.1;
  T.paase = Wd('f1', 'पासे', 0.5) - 0.1; T.lal = wX(L, 'f1', 'लाल', 1, d('f1') * 0.8) - 0.05; T.neela = wX(L, 'f1', 'नीला', 1, d('f1') * 0.92) - 0.05;
  T.c88 = Wd('hero', 'अट्ठासी', 0.25) - 0.1; T.c12 = Wd('hero', 'बारह', 0.85) - 0.1;
  T.b89 = Wd('f2', 'नवासी', 0.35) - 0.1; T.b11 = Wd('f2', 'ग्यारह', 0.85) - 0.1;
  // the throws (0 = Chacha, 1 = Bua): in the hand from the line start, released on "फेंका", landed on the first "लाल"
  ['act1', 'act2'].forEach((id, k) => {
    T['h' + k] = A(id) - 0.15; T['r' + k] = Wd(id, 'फेंका', d(id) * 0.2) + 0.05;
    T['l' + k] = Math.max(T['r' + k] + 0.45, wX(L, id, 'लाल', 1, d(id) * 0.33) - 0.06);
    T['va' + k] = wX(L, id, k ? 'पाँच' : 'छह', 1, d(id) * 0.42) - 0.05; T['vb' + k] = wX(L, id, k ? 'पाँच' : 'चार', k ? 2 : 1, d(id) * 0.6) - 0.05;
    T['dus' + k] = wX(L, id, 'दस', 1, d(id) * 0.8) - 0.05; T['gaya' + k] = wX(L, id, k ? 'गई' : 'गया', 1, d(id) * 0.93) - 0.05;
  });
  // the answer
  T.a12 = wX(L, 'ans1', 'बारह', 1, d('ans1') * 0.12) - 0.05; T.a1 = wX(L, 'ans1', 'एक', 1, d('ans1') * 0.42) - 0.05;
  T.a1r = wX(L, 'ans1', 'दोनों', 1, d('ans1') * 0.7) - 0.05; T.a1b = wX(L, 'ans1', 'छह', 1, d('ans1') * 0.9) - 0.05;
  T.a11 = wX(L, 'ans2', 'ग्यारह', 1, d('ans2') * 0.08) - 0.05;
  T.b1r = wX(L, 'ans2', 'लाल', 1, d('ans2') * 0.3) - 0.05; T.b1b = wX(L, 'ans2', 'नीला', 1, d('ans2') * 0.42) - 0.05;
  T.ya = wX(L, 'ans2', 'उल्टा', 1, d('ans2') * 0.6) - 0.05;
  T.b2r = wX(L, 'ans2', 'लाल', 2, d('ans2') * 0.7) - 0.05; T.b2b = wX(L, 'ans2', 'नीले', 1, d('ans2') * 0.86) - 0.05;
  T.dogun = wX(L, 'ans3', 'दोगुना', 1, d('ans3') * 0.5) - 0.05; T.jw = wX(L, 'ans3', 'बुआ', 2, d('ans3') * 0.92) - 0.05;
  T.hop = T.jw + 0.25;
  return T;
}
function state(t, T) {
  const { A } = T;
  let C = { who: 'chacha', pose: 'rest', expr: 'smile' }, B = { who: 'bua', pose: 'rest', expr: 'smile' };
  if (t >= A('hero') - 0.1 && t < A('f2') - 0.1) { C.pose = 'finger'; C.expr = 'grin'; }
  if (t >= A('f2') - 0.1 && t < A('listen')) { B.pose = 'finger'; B.expr = 'wink'; C.expr = 'stern'; }
  if (t >= T.h0 && t < T.r0) { C.pose = 'roll'; C.expr = 'grin'; }
  if (t >= T.r0 && t < T.r0 + 0.5) { C.pose = 'throw'; C.expr = 'grin'; }
  if (t >= T.gaya0 && t < A('act2')) { C.pose = 'cheeks'; C.expr = 'shock'; B.expr = 'grin'; }
  if (t >= T.h1 && t < T.r1) { B.pose = 'roll'; B.expr = 'grin'; }
  if (t >= T.r1 && t < T.r1 + 0.5) { B.pose = 'throw'; B.expr = 'grin'; }
  if (t >= T.gaya1 && t < A('q')) { B.pose = 'cheeks'; B.expr = 'shock'; C.expr = 'grin'; }
  if (t >= A('q') + 0.4 && t < A('cmt')) { C.pose = 'chin'; C.expr = 'think'; B.pose = 'chin'; B.expr = 'think'; }
  if (t >= T.td && t < A('cmt')) { C.pose = 'finger'; C.expr = 'stern'; }
  if (t >= T.a1 && t < A('ans2')) { C.pose = 'finger'; C.expr = 'smile'; }
  if (t >= T.b2b && t < T.dogun) { B.pose = 'finger'; B.expr = 'grin'; }
  if (t >= T.dogun && t < T.jw) { C.pose = 'cheeks'; C.expr = 'shock'; B.pose = 'roll'; B.expr = 'grin'; }
  if (t >= T.jw && t < A('win')) { B.pose = 'cheer'; B.expr = 'grin'; C.pose = 'faint'; C.expr = 'faint'; C.tilt = ease.out(seg(t, T.jw, T.jw + 0.5)) * 0.3; }
  if (t >= A('outro') - 0.1) { C.pose = 'wave'; B.pose = 'wave'; C.expr = B.expr = 'smile'; }
  const night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  // the dice
  const D = { r: { x: REST.r[0], y: REST.r[1], s: DS, v: 3, rot: 0, blank: false, sq: 0, glow: 0 }, b: { x: REST.b[0], y: REST.b[1], s: DS, v: 2, rot: 0, blank: false, sq: 0, glow: 0 } };
  const V = [[6, 4], [5, 5]];
  for (let k = 0; k < 2; k++) {
    const h = k ? HAND.b : HAND.c, hA = T['h' + k], rA = T['r' + k], lA = T['l' + k];
    if (t >= lA) { D.r.v = V[k][0]; D.b.v = V[k][1]; }
    [['r', D.r, -1], ['b', D.b, 1]].forEach(([key, dd, j]) => {
      if (t >= hA && t < rA) { dd.x = h[0] + j * 9 + Math.sin(t * 30 + j) * 3; dd.y = h[1] - 4 + Math.cos(t * 27 + j) * 3; dd.s = 20; dd.rot = Math.sin(t * 25 + j) * 0.6; }
      else if (t >= rA && t < lA) { const u = seg(t, rA, lA), R = REST[key]; dd.x = lerp(h[0] + j * 9, R[0], u); dd.y = lerp(h[1], R[1], u) - Math.sin(Math.PI * u) * 110; dd.s = lerp(20, DS, u); dd.rot = (1 - u) * Math.PI * 3 * j * (k ? -1 : 1); dd.blank = u < 0.9; }
    });
    const u2 = t - lA; if (u2 >= 0 && u2 < 0.25) D.r.sq = D.b.sq = Math.sin(u2 / 0.25 * Math.PI) * 0.12;
  }
  // Bua's winning throw (the answer): a hop in place, landing red 6 + blue 5 on the last "बुआ!"
  if (t >= T.dogun && t < T.jw) { const u = seg(t, T.dogun, T.jw); [[D.r, -1], [D.b, 1]].forEach(([dd, j]) => { dd.y -= Math.sin(Math.PI * u) * 70; dd.rot = (1 - u) * Math.PI * 2 * j; dd.blank = u > 0.08 && u < 0.92; }); }
  if (t >= T.jw) { D.r.v = 6; D.b.v = 5; const u2 = t - T.jw; if (u2 < 0.25) D.r.sq = D.b.sq = Math.sin(u2 / 0.25 * Math.PI) * 0.12; }
  // glows: the colour words in f1, the values in the throws, the winning dice
  const g = (a, len = 1.1) => seg(t, a, a + 0.15) * (1 - seg(t, a + len, a + len + 0.3));
  D.r.glow = Math.max(g(T.lal), g(T.va0), g(T.va1), g(T.jw, 1.6)); D.b.glow = Math.max(g(T.neela), g(T.vb0), g(T.vb1), g(T.jw, 1.6));
  // the tokens: Chacha on 88; Bua on 89, then hops to 100 after the answer
  const bu = seg(t, T.hop, T.hop + 0.6), [x89, y89] = cellXY(89), [x100, y100] = cellXY(100);
  const tokB = bu <= 0 || t >= A('outro') + 1e9 ? [x89, y89] : [lerp(x89, x100, ease.inOut(bu)), lerp(y89, y100, ease.inOut(bu)) - Math.sin(Math.PI * bu) * 40];
  return { C, B, D, night, tokB, bu };
}
function camAt(t, T) {
  const { A } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const WIDE = { x: 270, y: 480, z: 1 }, W2 = { x: 270, y: 520, z: 1.08 }, DICE = { x: 270, y: 740, z: 2.1 };
  const BRD1 = { x: 255, y: 560, z: 1.45 }, BRD2 = { x: 285, y: 560, z: 1.45 }, ACT = { x: 270, y: 610, z: 1.3 }, DIVE = { x: 270, y: 440, z: 1.2 };
  const ANSC = { x: 270, y: 520, z: 1.06 };
  let cm;
  if (t < T.paase - 0.2) cm = mixCam(WIDE, W2, k(A('f1'), T.paase - 0.2));
  else if (t < A('hero') - 0.1) cm = mixCam(W2, DICE, k(T.paase - 0.2, T.paase + 0.6));
  else if (t < A('f2') - 0.1) cm = mixCam(DICE, BRD1, k(A('hero') - 0.1, A('hero') + 0.6));
  else if (t < A('listen') - 0.1) cm = mixCam(BRD1, BRD2, k(A('f2') - 0.1, A('f2') + 0.6));
  else if (t < A('q') - 0.1) cm = mixCam(BRD2, ACT, k(A('listen') - 0.1, A('listen') + 0.5));
  else if (t < T.td) cm = mixCam(ACT, WIDE, k(A('q') - 0.1, A('q') + 0.7));
  else if (t < A('cmt') - 0.1) cm = mixCam(WIDE, DIVE, k(T.td, T.td + 0.5));
  else if (t < T.jw - 0.1) cm = mixCam(DIVE, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < A('outro') - 0.1) cm = mixCam(WIDE, ANSC, k(T.jw - 0.1, T.jw + 0.6));
  else cm = mixCam(ANSC, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}

// ---------------------------------------------------------------- the one scene
function world(c, t, cm, T, st) {
  const { A } = T;
  terrace(c, t, cm, st);
  person(c, t, CHX, SEAT, st.C, 'body'); person(c, t, BUX, SEAT, st.B, 'body');
  charpai(c); board(c, t, st);
  // hero / f2: each one's path to 100
  path100(c, 88, TOK.c, seg(t, T.c12 - 0.3, T.c12 + 0.6) * (1 - seg(t, A('f2') - 0.2, A('f2'))));
  path100(c, 89, '#e67e00', seg(t, T.b11 - 0.3, T.b11 + 0.6) * (1 - seg(t, A('listen') - 0.2, A('listen'))));
  { const [x, y] = cellXY(88), gk = seg(t, T.c88, T.c88 + 0.2) * (1 - seg(t, A('f2') - 0.2, A('f2'))); if (gk > 0) glow(c, x, y - 6, 22, '#7CFC9A', 0.9 * gk); }
  { const [x, y] = cellXY(89), gk = seg(t, T.b89, T.b89 + 0.2) * (1 - seg(t, A('listen') - 0.2, A('listen'))); if (gk > 0) glow(c, x, y - 6, 22, '#ffd27a', 0.9 * gk); }
  const [x88, y88] = cellXY(88); pawn(c, x88, y88 + 2, TOK.c, 0.95);
  pawn(c, st.tokB[0], st.tokB[1] + 2, TOK.b, 0.95);
  if (st.bu >= 1 && t < A('win')) { const [x, y] = cellXY(100); glow(c, x, y - 10, 34, GOLD, 0.8); }
  person(c, t, CHX, SEAT, st.C, 'top'); person(c, t, BUX, SEAT, st.B, 'top');
  thali(c);
  for (const [dd, P] of [[st.D.r, RED], [st.D.b, BLUE]]) { if (!(dd.s > 30)) continue; die(c, dd.x, dd.y, dd.s, dd.v, P, { rot: dd.rot, blank: dd.blank, sq: dd.sq, glow: dd.glow }); }
  // the dice in a hand are small and drawn over the hand
  for (const [dd, P] of [[st.D.r, RED], [st.D.b, BLUE]]) { if (dd.s > 30) continue; die(c, dd.x, dd.y, dd.s, dd.v, P, { rot: dd.rot, blank: dd.blank }); }
}
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T);
  inWorld(c, cm, () => world(c, t, cm, T, st));
  tint(c, '#24347a', 0.55 * st.night); stars(c, t, st.night, Math.max(0, toS(cm, 0, 300)[1]));
  if (st.night > 0) inWorld(c, cm, () => fireworks(c, t + 0.8, st.night));
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.jw, 0.35);
  const ats = (x, y) => toS(cm, x, y), hk = hudK(t, T);
  // HUD: what each one needs (the set-up and the throws), then the number of ways (the answer)
  const inAns = t >= A('ans1') - 0.1;
  const cN = !inAns ? '12' : t >= T.a1b ? '01' : '00', bN = !inAns ? '11' : t >= T.b2b ? '02' : t >= T.b1b ? '01' : '00';
  // chg = seconds since the value last changed (1 = settled: no flip before the first change)
  const cChg = !inAns ? t - A('listen') : t >= T.a1b ? t - T.a1b : 1, bChg = !inAns ? t - A('listen') : t >= T.b2b ? t - T.b2b : t >= T.b1b ? t - T.b1b : 1;
  flipC(c, 140, 205, 'CHACHA', cN, hk, { chg: Math.max(0, cChg) });
  flipC(c, 400, 205, 'BUA', bN, hk, { chg: Math.max(0, bChg), col: inAns && t >= T.b2b ? '#7CFC9A' : '#ffffff' });
  tag(c, 140, 254, inAns ? 'TARIKA' : 'CHAHIYE', hk, { kind: 'white', size: 13 });
  tag(c, 400, 254, inAns ? 'TARIKE' : 'CHAHIYE', hk, { kind: 'white', size: 13 });
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  topTag(c, ['DIWALI KI RAAT', 'SAANP-SEEDHI!'], KK(t, A('f1'), T.paase), { size: 27 });
  topTag(c, ['2 PAASE', 'EK SAATH'], KK(t, T.paase, T.lal), { kind: 'tape', size: 27 });
  topTag(c, ['LAAL +', 'NEELA'], KK(t, T.lal, A('hero')), { kind: 'white', size: 28, cols: ['#c62828', '#2a68d6'] });
  { const kk = KK(t, T.lal, A('hero')), [xr, yr] = ats(REST.r[0], REST.r[1] - 52), [xb, yb] = ats(REST.b[0], REST.b[1] - 52);
    tag(c, xr - 10, yr, 'LAAL', seg(t, T.lal, T.lal + 0.25) * kk, { kind: 'red', size: 22 }); tag(c, xb + 10, yb, 'NEELA', seg(t, T.neela, T.neela + 0.25) * kk, { kind: 'white', size: 22, cols: ['#2a68d6'] }); }
  topTag(c, ['CHACHA: 88', '12 CHAHIYE'], KK(t, A('hero'), A('f2')), { size: 27, cols: [NAV, '#2e8b57'] });
  topTag(c, ['BUA: 89', '11 CHAHIYE'], KK(t, A('f2'), A('listen')), { size: 27, cols: [NAV, '#d35400'] });
  { const [x, y] = ats(x88(), y88() - 32); tag(c, x, y, '88', KK(t, T.c88, A('f2')), { kind: 'green', size: 16 }); }
  { const [x, y] = ats(cellXY(89)[0], cellXY(89)[1] - 32); tag(c, x, y, '89', KK(t, T.b89, A('listen')), { kind: 'tape', size: 16 }); }
  { const [x, y] = ats(cellXY(100)[0], cellXY(100)[1] - 34); tag(c, x, y, '+12', KK(t, T.c12, A('f2')), { kind: 'green', size: 16 }); tag(c, x, y, '+11', KK(t, T.b11, A('listen')), { kind: 'tape', size: 16 }); }
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, 'CHACHA KI CHAAL', KK(t, A('act1'), A('act2')), { kind: 'tape', size: 28, cols: ['#1f7a3a'] });
  topTag(c, 'BUA KI CHAAL', KK(t, A('act2'), A('q')), { kind: 'tape', size: 28, cols: ['#b34700'] });
  for (let k = 0; k < 2; k++) {
    const end = k ? A('q') : A('act2'), [xr, yr] = ats(REST.r[0], REST.r[1] - 50), [xb, yb] = ats(REST.b[0], REST.b[1] - 50), [xm, ym] = ats(CX, REST.r[1] + 4);
    const V = [['6', '4'], ['5', '5']][k];
    tag(c, xr, yr, V[0], KK(t, T['va' + k], end), { kind: 'red', size: 22 });
    tag(c, xb, yb, V[1], KK(t, T['vb' + k], end), { kind: 'white', size: 22, cols: ['#2a68d6'] });
    tag(c, xm, ym - 96, '= 10', KK(t, T['dus' + k], end), { kind: 'paper', size: 26 });
    tag(c, xm, ym + 70, k ? 'GAYI!' : 'GAYA!', KK(t, T['gaya' + k], end), { kind: 'red', size: 24, rot: -0.08 });
  }
  // the question + the options
  topTag(c, ['AGLI CHAAL MEIN', 'KISKA CHANCE ZYADA?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 25 });
  { const qk = seg(t, A('q') + 0.5, A('q') + 1.1) * (1 - seg(t, T.td, T.td + 0.15)), [x, y] = ats(CX, 470); qMarks(c, t, x, y, qk, 26); }
  s3Overlay(c, t, T, { opts: ['A) BARABAR', 'B) CHACHA', 'C) BUA', ['D) JISKI', 'BAARI PEHLE']], winner: WINNER, optY: [836, 902], optSize: 24, twistArt: sage, missTag: 'LEIBNIZ BHI PHANSE!' });
  // the answer
  waysCard(c, t, T);
  topTag(c, ['12 BANANE KA', 'SIRF 1 TARIKA'], KK(t, A('ans1'), A('ans2')), { kind: 'tape', size: 26 });
  topTag(c, ['11 BANANE KE', '2 TARIKE!'], KK(t, A('ans2'), A('ans3')), { kind: 'green', size: 26 });
  topTag(c, ['BUA KA CHANCE', 'DOGUNA!'], KK(t, A('ans3'), T.jw), { kind: 'tape', size: 26 });
  answerTag(c, t, T, ['ANSWER:', 'C) BUA (2x)'], T.jw, 330);
  tag(c, W / 2, 426, '1/36  vs  2/36', seg(t, T.jw + 0.3, T.jw + 0.55) * (1 - seg(t, A('win') - 0.2, A('win'))), { kind: 'white', size: 20 });
  confetti(c, t, T.jw);
}
const x88 = () => cellXY(88)[0], y88 = () => cellXY(88)[1];
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const TS = s => times(LS(K, s));
const atL = (s, id) => s.lines[K[id]].a;
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-29-paasa', bg: '#141a44', cover: 34.2,   // cover = the question + all four options
  ambience: tl => [{ type: 'night', from: 0, to: tl.total, gain: 0.35 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES, oneTake: TAKE,
    sfx: [
      ...s3Sfx(K, TS),
      // distant fireworks (soft, under the voice)
      ...FW.filter((f, i) => f.t < 85 && i % 2 === 0).map(f => [f.t, 'crack', { n: 5, gain: 0.06 }]),
      ...FW.filter((f, i) => f.t < 85 && i % 4 === 1).map(f => [f.t, 'boom', { dur: 1.0, gain: 0.07 }]),
      [s => TS(s).lal, 'pop', { f: 520, gain: 0.25 }], [s => TS(s).neela, 'pop', { f: 640, gain: 0.25 }],
      [s => TS(s).c88, 'pop', { f: 600, gain: 0.25 }], [s => TS(s).c12, 'sparkle', { gain: 0.4 }],
      [s => TS(s).b89, 'pop', { f: 700, gain: 0.25 }], [s => TS(s).b11, 'sparkle', { gain: 0.4 }],
      // the throws: the rattle in the hand, the whoosh, the clatter in the thali, the values, "gaya"
      ...[0, 1].flatMap(k => [
        [s => TS(s)['h' + k] + 0.05, 'knock', { n: 1, f: 900, gain: 0.12 }], [s => TS(s)['h' + k] + 0.2, 'tick', { n: 4, gap: 0.07, gain: 0.25 }],
        [s => TS(s)['r' + k], 'whoosh', { dur: 0.4, gain: 0.2 }],
        [s => TS(s)['l' + k], 'knock', { f: 700, gain: 0.35 }], [s => TS(s)['l' + k] + 0.09, 'knock', { f: 820, gain: 0.25 }], [s => TS(s)['l' + k] + 0.17, 'tap', { gain: 0.3 }],
        [s => TS(s)['va' + k], 'pop', { f: 560, gain: 0.25 }], [s => TS(s)['vb' + k], 'pop', { f: 680, gain: 0.25 }],
        [s => TS(s)['dus' + k], 'impact', { gain: 0.3 }], [s => TS(s)['gaya' + k], 'thud', { gain: 0.45 }], [s => TS(s)['gaya' + k] + 0.05, 'pop', { f: 160, gain: 0.3 }],
      ]),
      [s => TS(s).miss, 'sparkle', { gain: 0.5 }],
      // the answer
      [s => TS(s).a12, 'pop', { f: 520, gain: 0.26 }], [s => TS(s).a1r, 'pop', { f: 600, gain: 0.24 }], [s => TS(s).a1b, 'pop', { f: 700, gain: 0.24 }],
      [s => TS(s).a11, 'pop', { f: 540, gain: 0.26 }], [s => TS(s).b1r, 'pop', { f: 620, gain: 0.24 }], [s => TS(s).b1b, 'pop', { f: 720, gain: 0.24 }],
      [s => TS(s).ya, 'swish', { gain: 0.3 }], [s => TS(s).b2r, 'pop', { f: 640, gain: 0.24 }], [s => TS(s).b2b, 'chime', { notes: [79, 83], gain: 0.6 }],
      [s => TS(s).dogun, 'tick', { n: 6, gap: 0.08, gain: 0.25 }], [s => TS(s).jw, 'knock', { f: 760, gain: 0.35 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }], [s => TS(s).hop + 0.55, 'pop', { f: 880, gain: 0.3 }],
      [s => atL(s, 'outro') + 0.2, 'boom', { dur: 1.4, gain: 0.25 }], [s => atL(s, 'outro') + 0.25, 'crack', { n: 6, gain: 0.25 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
