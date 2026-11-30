// पिंकी के कागज़ के छेद: "एक मौका" #26 (scripts/riddles-ek-mauka-types.md, T7), the Season 3 flow (shared parts: s3kit.mjs).
// Riddle (paper folding): a square sheet is folded in half 3 times (left over right, top over bottom, in half again),
// then 2 holes are punched, away from the folds. How many holes when it is opened? Trap: A) 6 (3 folds × 2 holes).
// Answer: B) 16. Each fold doubles the layers 2 → 4 → 8; each hole goes through all 8 layers: 2 × 8 = 16.
// (C) 8 = one hole's worth, D) 12.) Checked in scratchpad types/verify.mjs (16 separate holes after unfolding).
// The holes sit at the middle of the folded packet's cells, so the opened sheet shows a perfect 4 × 4 grid.
// One location: a classroom art-and-craft table; Pinky behind it. HUD: FOLD + CHHED during the act, CHHED 02→04→08→16 in the answer.
// Voice: ONE take (s3kit TAKE, cut by alignment). Make it:  node make.mjs --reel=riddle26
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS } from '../riddlekit.mjs';
import { WINNERS, TAKE, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, KK, tint, stars,
  tag, topTag, flipC, confetti, NAV, GOLD, EN, two } from '../s3kit.mjs';

const WINNER = WINNERS[26];
// ---------------------------------------------------------------- the script (one take: commas inside a line, a stop only at its end)
const { LINES, K } = s3Lines({
  winner: WINNER, take: true,
  setup: [
    { id: 'hero', text: 'ये है पिंकी, और ये है उसका रंगीन कागज़, बिल्कुल चौकोर।', gap: 0.2, wordTimes: [0.13, 0.35, 0.86, 1.37, 1.55, 1.7, 1.85, 2.3, 2.65, 3.39, 3.75] },
    { id: 'f1', text: 'पिंकी इसे तीन बार आधा मोड़ेगी, और फिर इसमें दो छेद करेगी।', gap: 0.2 },
  ],
  act: [
    { id: 'act1', text: 'पहली बार, बाएँ से दाएँ, आधा मोड़ा।', gap: 0.3, wordTimes: [0.1, 0.4, 0.92, 1.25, 1.45, 2.16, 2.42] },
    { id: 'act2', text: 'दूसरी बार, ऊपर से नीचे, फिर आधा।', gap: 0.3, wordTimes: [0.09, 0.45, 1.03, 1.36, 1.5, 2.12, 2.33] },
    { id: 'act3', text: 'और तीसरी बार, एक बार और आधा, और इस छोटे से कागज़ में, पंच से दो छेद!', gap: 0.35, wordTimes: [0.08, 0.25, 0.5, 0.95, 1.2, 1.57, 1.77, 2.56, 2.88, 3.05, 3.3, 3.42, 3.6, 4.11, 4.35, 4.6, 4.85] },
  ],
  q: { id: 'q', text: 'तो बताओ, कागज़ पूरा खोलने पर, कुल कितने छेद दिखेंगे?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— छह, बी— सोलह, सी— आठ, डी— बारह।', gap: 0.2, wordTimes: [0.11, 0.73, 1.47, 2.01, 2.74, 3.46, 4.23, 4.96] },
  ans: [
    { id: 'ans1', text: 'ग़ौर करो, हर मोड़ पर कागज़ की परतें दुगनी होती हैं, दो, चार, आठ।', gap: 0.15, wordTimes: [0.18, 0.43, 0.99, 1.17, 1.42, 1.69, 1.98, 2.1, 2.45, 2.75, 2.9, 3.23, 3.91, 4.58] },
    { id: 'ans2', text: 'यानी पंच के वक़्त, कागज़ की आठ परतें थीं, और हर छेद, आठों परतों के पार गया।', gap: 0.15 },
    { id: 'ans3', text: 'अब खोलो, दो के चार, चार के आठ, आठ के सोलह, जवाब है बी, सोलह छेद!', gap: 0.1, wordTimes: [0.14, 0.67, 1.28, 1.45, 1.62, 2.26, 2.45, 2.62, 3.45, 3.62, 3.8, 4.53, 4.85, 5.35, 5.98, 6.3] },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the sheet: u, v in 0..1 → world
const S0 = 280, PX = 130, PY = 610;
const P = (u, v) => [PX + u * S0, PY + v * S0];
const R = [[0, 1, 0, 1], [0.5, 1, 0, 1], [0.5, 1, 0.5, 1], [0.5, 0.75, 0.5, 1]];          // [u0, u1, v0, v1] after n folds
const FOLDS = [null, { ax: 'u', at: 0.5 }, { ax: 'v', at: 0.5 }, { ax: 'u', at: 0.75 }]; // fold n: the line it folds on
const H0 = [[0.625, 0.625], [0.625, 0.875]];                                             // the two punches (in the packet)
const mir = (pts, f) => pts.map(([u, v]) => f.ax === 'u' ? [2 * f.at - u, v] : [u, 2 * f.at - v]);
const HL = []; HL[3] = H0; HL[2] = [...HL[3], ...mir(HL[3], FOLDS[3])]; HL[1] = [...HL[2], ...mir(HL[2], FOLDS[2])]; HL[0] = [...HL[1], ...mir(HL[1], FOLDS[1])];
const FRONT = '#ff6fa8', BACK = '#ffb3d0', EDGE = '#b0175a';
const inR = (r, u, v) => u > r[0] - 1e-6 && u < r[1] + 1e-6 && v > r[2] - 1e-6 && v < r[3] + 1e-6;

function shade(col, d) { return S(col, d); }
function rectUV(c, u0, u1, v0, v1, col) {
  const [x0, y0] = P(Math.min(u0, u1), Math.min(v0, v1)), [x1, y1] = P(Math.max(u0, u1), Math.max(v0, v1));
  c.fillStyle = col; c.fillRect(x0, y0, x1 - x0, y1 - y0); c.lineWidth = 1.6; c.strokeStyle = EDGE; c.strokeRect(x0, y0, x1 - x0, y1 - y0);
  return [x0, y0, x1, y1];
}
function holeAt(c, u, v, sx = 1, sy = 1, lit = 0) {
  const [x, y] = P(u, v); c.save(); c.translate(x, y); c.scale(Math.max(0.02, sx), Math.max(0.02, sy));
  circ(c, 0, 0, 8.5); c.fillStyle = '#8a5a30'; c.fill(); c.lineWidth = 2.2; c.strokeStyle = '#7a1040'; c.stroke();
  if (lit > 0) { c.lineWidth = 3; c.strokeStyle = `rgba(124,252,154,${lit})`; circ(c, 0, 0, 12); c.stroke(); }
  c.restore();
}
// the paper with `lvl` folds done and fold lvl+1 at progress k (0 open … 1 folded); nh holes punched (0, 1, 2 = all)
function paper(c, t, st) {
  const { lvl, k, nh } = st, sh = R[lvl];
  const topCol = l => l === 0 ? FRONT : BACK;
  const holesOf = l => nh <= 0 ? [] : l === 3 && nh < 2 ? H0.slice(0, nh) : HL[l];
  // the sheet's shadow on the table
  { const r = k > 0 && lvl < 3 ? R[lvl + 1] : sh, [x0, y0] = P(r[0], r[2]), [x1, y1] = P(r[1], r[3]); c.fillStyle = 'rgba(70,40,20,0.22)'; rr(c, x0 + 5, y0 + 7, x1 - x0, y1 - y0, 3); c.fill(); }
  const crease = (l) => { if (!st.creases) return; c.save(); c.setLineDash([6, 6]); c.strokeStyle = 'rgba(150,20,80,0.45)'; c.lineWidth = 1.4;
    const lines = l === 0 ? [['u', 0.25], ['u', 0.5], ['u', 0.75], ['v', 0.5]] : l === 1 ? [['u', 0.75], ['v', 0.5]] : l === 2 ? [['u', 0.75]] : [];
    const r = R[l]; for (const [ax, a] of lines) { c.beginPath(); if (ax === 'u') { const [x, ya] = P(a, r[2]), [, yb] = P(a, r[3]); c.moveTo(x, ya); c.lineTo(x, yb); } else { const [xa, y] = P(r[0], a), [xb] = P(r[1], a); c.moveTo(xa, y); c.lineTo(xb, y); } c.stroke(); }
    c.restore(); };
  if (lvl >= 3 || k <= 0) {
    const [x0, y0, x1, y1] = rectUV(c, sh[0], sh[1], sh[2], sh[3], topCol(lvl));
    // the folded edges show the layers
    const n = Math.min(4, lvl); for (let i = 1; i <= n; i++) { c.strokeStyle = shade(BACK, 0.12 * i); c.lineWidth = 1.2; c.beginPath(); c.moveTo(x0 + i * 1.6, y1 + i * 1.6); c.lineTo(x1 + i * 1.6, y1 + i * 1.6); c.lineTo(x1 + i * 1.6, y0 + i * 1.6); c.stroke(); }
    crease(lvl);
    for (const [u, v] of holesOf(lvl)) holeAt(c, u, v, 1, 1, st.lit || 0);
    return;
  }
  // fold lvl+1 in motion: the part that stays + the flap turning over the fold line
  const f = FOLDS[lvl + 1], stay = R[lvl + 1], cc = Math.cos(Math.PI * k);
  rectUV(c, stay[0], stay[1], stay[2], stay[3], topCol(lvl));
  crease(lvl + 1);
  const hs = holesOf(lvl);
  for (const [u, v] of hs) if (inR(stay, u, v)) holeAt(c, u, v, 1, 1, st.lit || 0);
  // the flap's shadow on the part that stays
  { const sk = Math.sin(Math.PI * k) * 0.16; if (sk > 0.01) { c.save(); const [x0, y0] = P(stay[0], stay[2]), [x1, y1] = P(stay[1], stay[3]); c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip(); c.fillStyle = `rgba(60,10,40,${sk})`; c.fillRect(x0, y0, x1 - x0, y1 - y0); c.restore(); } }
  let fl; if (f.ax === 'u') fl = stay[0] > sh[0] + 1e-6 ? [sh[0], stay[0], sh[2], sh[3]] : [stay[1], sh[1], sh[2], sh[3]];
  else fl = stay[2] > sh[2] + 1e-6 ? [sh[0], sh[1], sh[2], stay[2]] : [sh[0], sh[1], stay[3], sh[3]];
  const tr = a => f.at + (a - f.at) * cc;
  const col = cc > 0 ? topCol(lvl) : BACK, dk = (1 - Math.abs(cc)) * 0.22;
  // the lifted flap's own soft shadow (it rises off the table as it turns)
  { const lift = Math.sin(Math.PI * k), fr = f.ax === 'u' ? [tr(fl[0]), tr(fl[1]), fl[2], fl[3]] : [fl[0], fl[1], tr(fl[2]), tr(fl[3])];
    const [xa, ya] = P(Math.min(fr[0], fr[1]), Math.min(fr[2], fr[3])), [xb, yb] = P(Math.max(fr[0], fr[1]), Math.max(fr[2], fr[3]));
    c.fillStyle = `rgba(70,40,20,${0.2 * (1 - 0.4 * lift)})`; rr(c, xa + 5 + 10 * lift, ya + 7 + 12 * lift, xb - xa, yb - ya, 3); c.fill(); }
  if (f.ax === 'u') rectUV(c, tr(fl[0]), tr(fl[1]), fl[2], fl[3], shade(col, dk)); else rectUV(c, fl[0], fl[1], tr(fl[2]), tr(fl[3]), shade(col, dk));
  for (const [u, v] of hs) if (!inR(stay, u, v)) { if (f.ax === 'u') holeAt(c, tr(u), v, Math.abs(cc), 1, st.lit || 0); else holeAt(c, u, tr(v), 1, Math.abs(cc), st.lit || 0); }
}
// the hand punch: comes down on (u, v), p = 0..1 (down at 0.45..0.6)
function punch(c, u, v, p) {
  if (p <= 0 || p >= 1) return; const [x, y] = P(u, v);
  const d = p < 0.45 ? ease.in(p / 0.45) : p < 0.6 ? 1 : 1 - ease.out((p - 0.6) / 0.4), lift = (1 - d) * 120, a = clamp(p * 6) * clamp((1 - p) * 6);
  c.save(); c.globalAlpha *= a; c.translate(x, y - lift);
  c.fillStyle = 'rgba(0,0,0,0.18)'; ell(c, 3, lift + 4, 16 * (0.6 + 0.4 * d), 5); c.fill();
  cel(c, () => rr(c, -4, -30, 8, 30, 2), '#b0b7c3', '#7f8897', [1, 0], 1.6);           // the shaft
  cel(c, () => rr(c, -22, -58, 44, 30, 8), '#e53935', '#b71c1c', [-2, 2], 2);         // the body
  cel(c, () => rr(c, -30, -70 + d * 8, 60, 12, 6), '#424a59', '#2a303b', [0, 2], 2);  // the lever
  c.fillStyle = 'rgba(255,255,255,0.4)'; rr(c, -18, -54, 10, 22, 4); c.fill();
  if (p > 0.45 && p < 0.65) { c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; for (let i = 0; i < 6; i++) { const an = i * Math.PI / 3; c.beginPath(); c.moveTo(Math.cos(an) * 14, Math.sin(an) * 14 + 2); c.lineTo(Math.cos(an) * 24, Math.sin(an) * 24 + 2); c.stroke(); } }
  c.restore();
}
// ans1/ans2: the layers seen side on (n sheets), and the punch going through all of them
function stack(c, t, n, k, thr) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 3);
  const x = 200, y0 = 886, w = 96, hh = 6, gp = 3.2;
  c.fillStyle = 'rgba(255,255,255,0.75)'; rr(c, x - w / 2 - 14, y0 - 8 * (hh + gp) - 40, w + 28, 8 * (hh + gp) + 52, 10); c.fill();
  c.font = `900 13px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('PARTEIN', x, y0 - 8 * (hh + gp) - 26);
  for (let i = 0; i < 8; i++) {
    const p = clamp((n - i) * 1.0); if (p <= 0) continue; const y = y0 - i * (hh + gp) - hh;
    c.save(); c.globalAlpha *= p; c.translate(x, y + (1 - p) * -10);
    rr(c, -w / 2, 0, w, hh, 2); c.fillStyle = i % 2 ? BACK : FRONT; c.fill(); c.lineWidth = 1; c.strokeStyle = EDGE; c.stroke();
    if (thr > 0) { const s = clamp(thr * 8 - i * 0.6); if (s > 0) { c.fillStyle = '#ffffff'; c.fillRect(-5 * s, -1, 10 * s, hh + 2); } }
    c.restore();
  }
  if (thr > 0) { const yt = y0 - 8 * (hh + gp) - 12, yb = y0 + 10, yy = lerp(yt, yb, ease.out(clamp(thr * 1.3)));
    c.strokeStyle = '#e53935'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, yt); c.lineTo(x, yy); c.stroke();
    c.fillStyle = '#e53935'; poly(c, [[x - 8, yy - 6], [x + 8, yy - 6], [x, yy + 6]]); c.fill(); }
  c.font = `900 20px ${EN}`; c.fillStyle = '#c2185b'; c.textAlign = 'center'; c.fillText(`× ${Math.max(1, Math.round(n))}`, x + w / 2 + 2, y0 + 22);
  c.restore();
}

// ---------------------------------------------------------------- Pinky (front view, behind the table; y = the table edge)
const SK = '#e9b48c', HAIR = '#2a1c1c';
function pinky(c, t, x, y, o = {}) {
  c.save(); c.translate(x, y);
  const lw = 2.4, sk = S(SK, 0.2), pose = o.pose || 'rest', ex = o.expr || 'smile', bob = Math.sin(t * 2.4) * 1.3;
  // the torso: white shirt, navy pinafore, red tie
  cel(c, () => rr(c, -46, -80 + bob, 92, 96, 24), '#f7f7f7', '#d8d8d8', [-3, 1], lw);
  cel(c, () => rr(c, -36, -56 + bob, 72, 72, 14), '#2f4b8a', '#233a6c', [-3, 1], lw);
  c.fillStyle = '#d32f2f'; poly(c, [[-5, -80 + bob], [5, -80 + bob], [3.5, -58 + bob], [0, -50 + bob], [-3.5, -58 + bob]]); c.fill();
  // the arms (white sleeves, skin forearms)
  const wave = Math.sin(t * 9) * 7;
  const A = { rest: [[54, -40], [40, -4]], wave: [[64, -100], [68 + wave, -142]], chin: [[44, -50], [14, -92]], cheeks: [[56, -92], [36, -118]], cheer: [[60, -112], [56 + Math.sin(t * 8) * 4, -158]], thumb: [[62, -96], [60, -128], 'thumb'] };
  const Lft = { rest: [[-54, -40], [-40, -4]], cheeks: [[-56, -92], [-36, -118]], cheer: [[-60, -112], [-56 - Math.sin(t * 8) * 4, -158]] };
  const arm = (sd, el, hd, extra) => { const sh = [sd * 40, -70 + bob];
    cel(c, () => capsule(c, sh, el, 11, 10), '#f7f7f7', '#d8d8d8', [-1, 1], lw);
    cel(c, () => capsule(c, el, hd, 8.5, 7.5), SK, sk, [-1, 1], lw);
    if (extra === 'thumb') cel(c, () => capsule(c, [hd[0], hd[1] - 3], [hd[0] + 1, hd[1] - 16], 3.8, 3.2), SK, sk, [0, 0], lw);
    cel(c, () => circ(c, hd[0], hd[1], 8.5), SK, sk, [-1, 1], lw); };
  const r = A[pose] || A.rest, l = Lft[pose] || Lft.rest; arm(-1, l[0], l[1], l[2]); arm(1, r[0], r[1], r[2]);
  // the head: two pigtails with pink bows
  const hy = -124 + bob;
  for (const sd of [-1, 1]) { const sw = Math.sin(t * 3 + sd) * 0.08; cel(c, () => ell(c, sd * 44, hy + 14, 12, 22, sd * (0.35 + sw)), HAIR, '#140c0c', [0, 2], lw);
    cel(c, () => { c.beginPath(); c.moveTo(sd * 34, hy - 6); c.lineTo(sd * 48, hy - 16); c.lineTo(sd * 48, hy + 2); c.closePath(); c.moveTo(sd * 34, hy - 6); c.lineTo(sd * 22, hy - 18); c.lineTo(sd * 22, hy + 2); c.closePath(); }, '#ff4f9a', '#c2185b', [0, 1], 1.6); }
  cel(c, () => circ(c, 0, hy, 36), SK, S(SK, 0.16), [-4, 3], lw);
  // the hair cap + bangs
  c.fillStyle = HAIR; c.beginPath(); c.arc(0, hy, 37.5, Math.PI * 1.02, Math.PI * 1.98); c.lineTo(30, hy - 14);
  for (let i = 0; i <= 6; i++) { const bx = 30 - i * 10, by = hy - 14 + (i % 2 ? 7 : 0); c.lineTo(bx, by); } c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.18)'; ell(c, -12, hy - 28, 10, 4, -0.3); c.fill();
  // cheeks
  c.fillStyle = 'rgba(255,120,140,0.35)'; for (const sd of [-1, 1]) { ell(c, sd * 20, hy + 12, 7, 4); c.fill(); }
  // brows + eyes
  const raise = ex === 'shock' ? -5 : 0; c.strokeStyle = HAIR; c.lineWidth = 2.6; c.lineCap = 'round';
  for (const sd of [-1, 1]) { const up = ex === 'think' && sd === 1 ? -3 : 0; c.beginPath(); c.moveTo(sd * 8, hy - 8 + raise + up); c.quadraticCurveTo(sd * 14, hy - 11 + raise + up, sd * 20, hy - 8 + raise + up); c.stroke(); }
  const blink = (t % 3.4) < 0.12 && ex !== 'shock';
  for (const sd of [-1, 1]) {
    const ex0 = sd * 14, ey = hy + 2;
    if (ex === 'grin' || blink || (ex === 'wink' && sd === 1)) { c.strokeStyle = HAIR; c.lineWidth = 2.6; c.beginPath(); c.arc(ex0, ey + 2, 5, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); continue; }
    const big = ex === 'shock' ? 1.25 : 1, lx = ex === 'think' ? -2 : 0, ly = ex === 'think' ? -2 : 0;
    ell(c, ex0 + lx, ey + ly, 5.2 * big, 6.4 * big); c.fillStyle = '#2a1a14'; c.fill();
    circ(c, ex0 + lx + 1.8, ey + ly - 2.2, 1.8); c.fillStyle = '#ffffff'; c.fill(); circ(c, ex0 + lx - 1.5, ey + ly + 2, 0.9); c.fill();
  }
  // mouth
  c.strokeStyle = '#6a2a24'; c.lineWidth = 2.2; c.fillStyle = '#9a3030';
  if (ex === 'shock') { ell(c, 0, hy + 22, 5, 6.5); c.fill(); c.stroke(); }
  else if (ex === 'grin' || ex === 'wink') { c.beginPath(); c.moveTo(-10, hy + 17); c.quadraticCurveTo(0, hy + 31, 10, hy + 17); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#ff8a9a'; ell(c, 0, hy + 25, 4.5, 2.5); c.fill(); }
  else if (ex === 'think') { c.beginPath(); c.moveTo(-3, hy + 21); c.quadraticCurveTo(3, hy + 19, 7, hy + 21); c.stroke(); }
  else { c.beginPath(); c.moveTo(-8, hy + 18); c.quadraticCurveTo(0, hy + 25, 8, hy + 18); c.stroke(); }
  c.restore();
}

// ---------------------------------------------------------------- the classroom craft corner
const TY = 470;   // the table edge
function room(c, t, cm, st) {
  const v = view(cm);
  c.fillStyle = '#cfe7e2'; c.fillRect(v.x0, v.y0, v.x1 - v.x0, TY - v.y0);
  c.fillStyle = 'rgba(40,100,90,0.05)'; for (let y = 60; y < TY; y += 40) c.fillRect(v.x0, y, v.x1 - v.x0, 2);
  // the window (day → night)
  cel(c, () => rr(c, 22, 150, 150, 170, 6), '#ffffff', '#d8e4e4', [0, 2], 2.4);
  const sky = c.createLinearGradient(0, 160, 0, 310); sky.addColorStop(0, st.night > 0.5 ? '#14204a' : '#5fb6ef'); sky.addColorStop(1, st.night > 0.5 ? '#2a3a78' : '#cfeefe'); c.fillStyle = sky; c.fillRect(32, 160, 130, 150);
  if (st.night > 0.5) { circ(c, 130, 190, 12); c.fillStyle = '#fff3c0'; c.fill(); glow(c, 130, 190, 50, '#fff3c0', 0.5); for (let i = 0; i < 8; i++) { const r = rng(i * 9 + 1); circ(c, 40 + r() * 110, 170 + r() * 120, 1.2); c.fillStyle = '#ffffff'; c.fill(); } }
  else { c.fillStyle = 'rgba(255,255,255,0.95)'; for (const [dx, dy, r] of [[-12, 2, 9], [0, -4, 12], [13, 2, 8]]) { circ(c, 80 + dx + Math.sin(t * 0.3) * 8, 205 + dy, r); c.fill(); } }
  c.fillStyle = '#ffffff'; c.fillRect(94, 160, 5, 150); c.fillRect(32, 232, 130, 5);
  // the chart on the wall
  cel(c, () => rr(c, 360, 140, 150, 150, 6), '#fff7e0', '#e8dcc0', [0, 2], 2);
  c.font = `900 17px ${EN}`; c.fillStyle = '#c2185b'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ART & CRAFT', 435, 164);
  c.fillStyle = '#42a5f5'; poly(c, [[395, 260], [420, 210], [445, 260]]); c.fill(); c.fillStyle = '#ffca28'; circ(c, 470, 232, 20); c.fill(); c.fillStyle = '#66bb6a'; c.fillRect(380, 190, 30, 30);
  // paper bunting
  c.strokeStyle = '#7a6a5a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-20, 92); c.quadraticCurveTo(270, 128, 560, 92); c.stroke();
  for (let i = 0; i < 12; i++) { const x = 10 + i * 46, y = 92 + Math.sin(i / 11 * Math.PI) * 18; c.fillStyle = ['#ff6fa8', '#ffca28', '#42a5f5', '#66bb6a'][i % 4]; poly(c, [[x - 12, y], [x + 12, y], [x, y + 24 + Math.sin(t * 2 + i) * 1.5]]); c.fill(); }
  // Pinky
  pinky(c, t, 270, TY, { pose: st.pose, expr: st.expr });
  // the table
  c.fillStyle = '#d49a5e'; c.fillRect(v.x0, TY, v.x1 - v.x0, v.y1 - TY);
  c.fillStyle = '#b97f45'; c.fillRect(v.x0, TY, v.x1 - v.x0, 10);
  c.strokeStyle = 'rgba(120,70,30,0.18)'; c.lineWidth = 2; for (let y = TY + 70; y < v.y1; y += 110) { c.beginPath(); c.moveTo(v.x0, y); c.lineTo(v.x1, y); c.stroke(); }
  // craft bits: a crayon cup, scissors, a glue stick
  cel(c, () => rr(c, 34, 500, 40, 46, 6), '#42a5f5', '#1e88e5', [0, 2], 2);
  ['#e53935', '#ffca28', '#66bb6a', '#8e24aa'].forEach((col, i) => { c.fillStyle = col; c.fillRect(38 + i * 9, 486 - (i % 2) * 6, 6, 18); });
  c.save(); c.translate(478, 532); c.rotate(-0.5); c.strokeStyle = '#e53935'; c.lineWidth = 5; circ(c, -10, 10, 8); c.stroke(); circ(c, 10, 10, 8); c.stroke(); c.strokeStyle = '#9aa3ad'; c.lineWidth = 4; c.beginPath(); c.moveTo(-6, 3); c.lineTo(14, -34); c.moveTo(6, 3); c.lineTo(-14, -34); c.stroke(); c.restore();
  cel(c, () => rr(c, 440, 880, 52, 18, 8), '#fff176', '#fbc02d', [0, 2], 2); cel(c, () => rr(c, 488, 882, 12, 14, 3), '#7e57c2', '#5e35b1', [0, 1], 1.6);
  // the sheet + the punch + the layer stack
  paper(c, t, st);
  for (const [i, p] of st.pp.entries()) punch(c, H0[i][0], H0[i][1], p);
  stack(c, t, st.layers, st.stackK, st.thr);
  // ans3: the holes counted
  if (st.count > 0) { const n = Math.min(16, Math.floor(st.count * 16 + 1e-6)); const order = [...HL[0]].sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    for (let i = 0; i < n; i++) { const [x, y] = P(order[i][0], order[i][1]); c.font = `900 12px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(i + 1), x, y + 1); } }
}

// ---------------------------------------------------------------- the timeline
function times(L) {
  const T = s3Times(L, LINES), { A, B, Wd } = T;
  T.pk = Wd('hero', 'पिंकी', 0.1) - 0.05; T.kg = Wd('hero', 'कागज़', 0.6) - 0.1;
  T.f1 = Wd('act1', 'आधा', 0.6) - 0.15; T.f2 = Wd('act2', 'आधा', 0.6) - 0.15; T.f3 = Wd('act3', 'आधा', 0.3) - 0.15;
  T.p1 = Wd('act3', 'पंच', 0.7) - 0.25; T.p2 = Math.max(T.p1 + 0.6, Wd('act3', 'छेद', 0.92) - 0.3);
  T.l2 = Wd('ans1', 'दो', 0.72) - 0.05; T.l4 = Wd('ans1', 'चार', 0.82) - 0.05; T.l8 = Wd('ans1', 'आठ', 0.92) - 0.05;
  T.thr = Wd('ans2', 'छेद', 0.65) - 0.1;
  T.u3 = Wd('ans3', 'चार', 0.25) - 0.25; T.u2 = Wd('ans3', 'आठ', 0.45) - 0.25; T.u1 = Wd('ans3', 'सोलह', 0.62) - 0.25;
  T.jw = Wd('ans3', 'जवाब', 0.75) - 0.05;
  return T;
}
const FD = 0.9, UD = 0.7;   // a fold, an unfold
function state(t, T) {
  const { A } = T, o = { pose: 'rest', expr: 'smile', pp: [], layers: 0, stackK: 0, thr: 0, lit: 0, count: 0 };
  // the folds (act) and the unfolds (answer)
  const fk = a => ease.inOut(seg(t, a, a + FD)), uk = a => 1 - ease.inOut(seg(t, a, a + UD));
  if (t < A('ans3') || t < T.u3) {
    if (t < T.f2) { o.lvl = 0; o.k = fk(T.f1); } else if (t < T.f3) { o.lvl = 1; o.k = fk(T.f2); } else if (t < T.f3 + FD) { o.lvl = 2; o.k = fk(T.f3); } else { o.lvl = 3; o.k = 0; }
  } else if (t < T.u2) { o.lvl = 2; o.k = uk(T.u3); o.creases = true; }
  else if (t < T.u1) { o.lvl = 1; o.k = uk(T.u2); o.creases = true; }
  else { o.lvl = 0; o.k = uk(T.u1); o.creases = true; }
  if (o.k >= 1 && o.lvl < 3) { o.lvl += 1; o.k = 0; }
  o.nh = t < T.p1 + 0.45 * 0.55 ? 0 : t < T.p2 + 0.45 * 0.55 ? 1 : 2;
  o.pp = [seg(t, T.p1, T.p1 + 0.55), seg(t, T.p2, T.p2 + 0.55)];
  o.lit = seg(t, T.jw - 0.1, T.jw + 0.2) * (1 - seg(t, A('win') - 0.3, A('win')));
  o.count = seg(t, T.jw + 0.3, T.jw + 1.3) * (1 - seg(t, A('win') - 0.3, A('win')));
  // the layer stack (ans1, ans2)
  o.stackK = seg(t, A('ans1'), A('ans1') + 0.3) * (1 - seg(t, A('ans3') - 0.2, A('ans3') + 0.1));
  o.layers = t < T.l2 ? 1 : t < T.l4 ? lerp(1, 2, seg(t, T.l2, T.l2 + 0.25)) : t < T.l8 ? lerp(2, 4, seg(t, T.l4, T.l4 + 0.3)) : lerp(4, 8, seg(t, T.l8, T.l8 + 0.4));
  o.thr = seg(t, T.thr, T.thr + 0.8);
  // Pinky
  if (t >= A('hero') - 0.1 && t < T.kg) o.pose = 'wave';
  if (t >= T.pk + 0.4 && t < T.pk + 1.1) o.expr = 'wink';
  if (t >= A('q') && t < A('ans1')) { o.pose = 'chin'; o.expr = 'think'; }
  if (t >= T.td && t < A('cmt')) { o.pose = 'cheeks'; o.expr = 'shock'; }
  if (t >= T.jw) { o.pose = 'cheer'; o.expr = 'grin'; }
  if (t >= A('outro') - 0.1) { o.pose = 'wave'; o.expr = 'smile'; }
  o.night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  return o;
}
// the camera: each fold level has its own framing (the packet shrinks and moves to the bottom right)
const LC = [{ x: 270, y: 752, z: 1.3 }, { x: 340, y: 752, z: 1.55 }, { x: 340, y: 822, z: 2.05 }, { x: 305, y: 822, z: 2.5 }];
const foldCam = st => st.lvl >= 3 ? LC[3] : mixCam(LC[st.lvl], LC[st.lvl + 1], st.k);
function camAt(t, T, st) {
  const { A } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const WIDE = { x: 270, y: 480, z: 1 }, HERO = { x: 270, y: 390, z: 1.9 }, QC = { x: 305, y: 812, z: 2.2 }, DIVE = { x: 305, y: 812, z: 2.8 };
  const ANS1 = { x: 252, y: 818, z: 1.9 }, ANSC = { x: 270, y: 540, z: 1.0 }, OUT = { x: 270, y: 560, z: 1.0 };
  let cm;
  if (t < A('hero') - 0.1) cm = WIDE;
  else if (t < T.kg - 0.1) cm = mixCam(WIDE, HERO, k(A('hero') - 0.1, A('hero') + 0.6));
  else if (t < A('q') - 0.1) cm = mixCam(HERO, foldCam(st), k(T.kg - 0.1, T.kg + 0.8));
  else if (t < T.td) cm = mixCam(LC[3], QC, k(A('q') - 0.1, A('q') + 0.6));
  else if (t < A('cmt') - 0.1) cm = mixCam(QC, DIVE, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(DIVE, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < A('ans3') - 0.1) cm = mixCam(WIDE, ANS1, k(A('ans1') - 0.15, A('ans1') + 0.45));
  else if (t < T.jw - 0.1) cm = mixCam(ANS1, foldCam(st), k(A('ans3') - 0.1, A('ans3') + 0.4));
  else if (t < A('outro') - 0.1) cm = mixCam(LC[0], ANSC, k(T.jw - 0.1, T.jw + 0.6));
  else cm = mixCam(ANSC, OUT, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}

// ---------------------------------------------------------------- the one scene
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T, st);
  inWorld(c, cm, () => room(c, t, cm, st));
  tint(c, '#24347a', 0.68 * st.night);
  if (st.night > 0) { const [x, y] = toS(cm, 270, 700); glow(c, x, y, 220 * cm.z, '#ffe0a0', 0.22 * st.night); }
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.jw, 0.35);
  const ats = (x, y) => toS(cm, x, y), hk = hudK(t, T);
  // HUD: FOLD (+ CHHED after the punch) in the act; CHHED 02 → 04 → 08 → 16 in the answer
  const nf = st.lvl + (st.k >= 0.98 ? 1 : 0), inAns = t >= A('ans1') - 0.2;
  if (!inAns) {
    const two2 = st.nh > 0; flipC(c, two2 ? W / 2 - 95 : W / 2, 205, 'FOLD', String(Math.min(3, nf)), hk, { chg: t - [0, T.f1 + FD, T.f2 + FD, T.f3 + FD][Math.min(3, nf)] });
    if (two2) flipC(c, W / 2 + 95, 205, 'CHHED', two(st.nh), hk * seg(t, T.p1 + 0.2, T.p1 + 0.45), { chg: t - (st.nh > 1 ? T.p2 + 0.25 : T.p1 + 0.25) });
  } else {
    const h = t < T.u3 + 0.35 ? 2 : t < T.u2 + 0.35 ? 4 : t < T.u1 + 0.35 ? 8 : 16, at = h === 2 ? A('ans1') : h === 4 ? T.u3 + 0.35 : h === 8 ? T.u2 + 0.35 : T.u1 + 0.35;
    flipC(c, W / 2, 205, 'CHHED', two(h), hk, { chg: t - at, col: h === 16 ? '#7CFC9A' : '#ffffff' });
  }
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  { const [x, y] = ats(270, 298); tag(c, x, y, 'PINKY', KK(t, T.pk, T.kg + 0.2), { kind: 'white', cols: ['#c2185b'], size: 26 }); }
  topTag(c, ['RANGEEN KAGAZ,', 'BILKUL CHAUKOR'], KK(t, T.kg, A('f1')), { kind: 'tape', size: 26 });
  topTag(c, ['3 BAAR AADHA MODO', '+ 2 CHHED'], KK(t, A('f1'), A('listen')), { kind: 'tape', size: 25 });
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, 'PEHLA FOLD', KK(t, A('act1'), A('act2')), { kind: 'tape', size: 30 });
  topTag(c, 'DOOSRA FOLD', KK(t, A('act2'), A('act3')), { kind: 'tape', size: 30 });
  topTag(c, 'TEESRA FOLD', KK(t, A('act3'), T.p1), { kind: 'tape', size: 30 });
  topTag(c, 'PUNCH! PUNCH!', KK(t, T.p1, A('q')), { kind: 'red', size: 30 });
  // the question
  topTag(c, ['KHOLNE PAR', 'KITNE CHHED?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 26 });
  tag(c, W / 2, 300, ['3 BAAR MODA,', '2 CHHED KIYE'], KK(t, A('q') + 0.4, T.td), { kind: 'white', size: 20 });
  s3Overlay(c, t, T, { opts: ['A) 6', 'B) 16', 'C) 8', 'D) 12'], winner: WINNER, optY: [836, 900] });
  // the answer
  topTag(c, 'HAR FOLD = DUGNA!', KK(t, A('ans1'), T.l2), { kind: 'green', size: 28 });
  topTag(c, 'PARTEIN: 2', KK(t, T.l2, T.l4), { kind: 'tape', size: 30 });
  topTag(c, 'PARTEIN: 4', KK(t, T.l4, T.l8), { kind: 'tape', size: 30 });
  topTag(c, 'PARTEIN: 8', KK(t, T.l8, A('ans2')), { kind: 'tape', size: 30 });
  topTag(c, ['HAR CHHED', '8 PARTON KE PAAR'], KK(t, A('ans2'), T.thr + 0.3), { kind: 'tape', size: 25 });
  topTag(c, '8 PARTEIN × 2 = 16', KK(t, T.thr + 0.3, A('ans3')), { kind: 'green', size: 27 });
  { const [x, y] = ats(305, 740); tag(c, clamp(x, 110, 430), y, '3 × 2 = 6? NAHI!', KK(t, A('ans1') + 0.1, T.l4), { kind: 'red', size: 18 }); }
  topTag(c, 'AB KHOLO!', KK(t, A('ans3'), T.jw), { kind: 'tape', size: 30 });
  answerTag(c, t, T, ['ANSWER:', 'B) 16'], T.jw, 888);
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-26-kagaz', bg: '#cfe7e2', cover: 31.0,
  ambience: tl => [{ type: 'room', from: 0, to: tl.total, gain: 0.1 }, { type: 'birds', from: 0, to: tl.total, gain: 0.2 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES, oneTake: TAKE,
    sfx: [
      ...s3Sfx(K, TS),
      [s => TS(s).pk, 'pop', { f: 700, gain: 0.22 }], [s => TS(s).kg, 'paper', { gain: 0.35 }],
      ...['f1', 'f2', 'f3'].flatMap(f => [[s => TS(s)[f], 'swish', { gain: 0.35 }], [s => TS(s)[f] + FD * 0.85, 'paper', { gain: 0.35 }], [s => TS(s)[f] + FD, 'tick', { n: 1, gain: 0.3 }]]),
      ...['p1', 'p2'].flatMap(p => [[s => TS(s)[p] + 0.24, 'clank', { n: 1, gain: 0.35 }], [s => TS(s)[p] + 0.26, 'pop', { f: 260, gain: 0.35 }]]),
      [s => TS(s).l2, 'pop', { f: 520, gain: 0.25 }], [s => TS(s).l4, 'pop', { f: 600, gain: 0.25 }], [s => TS(s).l8, 'pop', { f: 680, gain: 0.25 }],
      [s => TS(s).thr, 'whoosh', { dur: 0.6, gain: 0.25 }], [s => TS(s).thr + 0.3, 'impact', { gain: 0.3 }],
      ...['u3', 'u2', 'u1'].flatMap(u => [[s => TS(s)[u], 'swish', { gain: 0.3 }], [s => TS(s)[u] + 0.35, 'pop', { f: 640, gain: 0.25 }]]),
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }], [s => TS(s).jw + 0.3, 'tick', { n: 16, gap: 0.06, gain: 0.18 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
