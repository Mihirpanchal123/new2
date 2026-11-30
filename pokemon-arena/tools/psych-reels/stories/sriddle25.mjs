// जुगाड़ू जग्गू की मशीन: "एक मौका" #25 (scripts/riddles-ek-mauka-types.md, T6), the Season 3 flow (shared parts: s3kit.mjs).
// Riddle (gears + a crossed belt): Gear 1 (with the handle) is turned clockwise → Gear 2 → Gear 3. A small wheel on Gear 3's
// axle (same direction) drives a big wheel through a CROSSED belt. The big wheel's drum holds the rope, which leaves the
// drum on its RIGHT side and hangs down to the bucket. Does the bucket go up or down?
// G1 ↻ → G2 ↺ → G3 ↻ → small wheel ↻ (same axle) → crossed belt flips it → big wheel ↺ → drum ↺: its right side moves UP,
// the rope winds in → the bucket goes UP. Trap: A) neeche (the crossed belt read as a straight one). Answer: C) upar.
// One location: Jaggu's well-side contraption; the machine is built part by part as the voice names it.
// Voice: ONE natural take (s3Lines take: true + shot.oneTake TAKE, cut by alignment). Make it:  node make.mjs --reel=riddle25
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, qMarks, KK, tint, stars, TAKE, arrow,
  tag, topTag, confetti, NAV, GOLD, EN, PAPER } from '../s3kit.mjs';

const WINNER = WINNERS[25];
// ---------------------------------------------------------------- the script (one take: commas inside a line, a stop only at its end)
const { LINES, K } = s3Lines({
  winner: WINNER, take: true,
  setup: [
    { id: 'hero', text: 'ये है जुगाड़ू जग्गू, और ये है उसकी पानी खींचने वाली मशीन।', gap: 0.2 },
    { id: 'f1', text: 'हैंडल से गियर एक, उससे गियर दो, और उससे गियर तीन।', gap: 0.2, wordTimes: [0.13, 0.45, 0.55, 0.88, 1.37, 1.65, 1.85, 2.35, 2.5, 2.75, 3] },
    { id: 'f2', text: 'गियर तीन की धुरी पर एक छोटा पहिया, जिससे क्रॉस बेल्ट, बड़े पहिये तक जाती है।', gap: 0.2, wordTimes: [0.11, 0.51, 0.84, 0.95, 1.2, 1.44, 1.66, 1.95, 2.52, 2.94, 3.2, 3.66, 3.9, 4.2, 4.4, 4.63] },
    { id: 'f3', text: 'बड़े पहिये के ड्रम पर रस्सी, दायीं तरफ़ से नीचे, बाल्टी तक।', gap: 0.2, wordTimes: [0.12, 0.52, 0.8, 0.9, 1.15, 1.35, 1.9, 2.15, 2.45, 2.6, 3.18, 3.45] },
  ],
  act: [
    { id: 'act1', text: 'जग्गू ने हैंडल घुमाया, सीधा, घड़ी की दिशा में।', gap: 0.3, wordTimes: [0.13, 0.5, 0.65, 1.05, 1.77, 2.44, 2.7, 2.82, 3] },
    { id: 'act2', text: 'गियर एक सीधा, तो गियर दो घूमा, उल्टी दिशा में।', gap: 0.35, wordTimes: [0.26, 0.63, 0.85, 1.61, 1.75, 2.05, 2.25, 2.68, 2.9, 3.05] },
  ],
  q: { id: 'q', text: 'अब आगे तुम सोचो, बाल्टी ऊपर जाएगी, या नीचे?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— नीचे, बी— हिलेगी ही नहीं, सी— ऊपर, डी— पहले ऊपर फिर नीचे।', gap: 0.2, wordTimes: [0.22, 0.75, 1.41, 2.12, 2.4, 2.6, 3.22, 3.93, 4.67, 5.64, 5.95, 6.42, 6.62] },
  ans: [
    { id: 'ans1', text: 'गियर दो उल्टा, तो गियर तीन सीधा, और उसी धुरी वाला पहिया भी सीधा।', gap: 0.15, wordTimes: [0.11, 0.45, 0.8, 1.36, 1.55, 1.91, 2.15, 2.77, 3, 3.3, 3.55, 3.8, 4.05, 4.15] },
    { id: 'ans2', text: 'पर क्रॉस बेल्ट दिशा पलट देती है, तो बड़ा पहिया घूमा, उल्टा।', gap: 0.15, wordTimes: [0.15, 0.7, 0.95, 1.33, 1.6, 1.8, 2, 2.46, 2.6, 2.85, 3.15, 3.84] },
    { id: 'ans3', text: 'उल्टा घूमता ड्रम, दायीं तरफ़ से रस्सी लपेटता है, तो बाल्टी ऊपर, जवाब है सी!', gap: 0.1, wordTimes: [0.09, 0.45, 0.95, 1.25, 1.6, 1.8, 1.95, 2.3, 2.75, 2.9, 3.1, 3.57, 4.11, 4.45, 5] },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the machine (world = screen at z 1)
const GY = 866;                                                   // the ground
const G1 = { x: 108, y: 745, r: 38, n: 12, col: '#f2a33a' };
const G2 = { x: 158.5, y: 699.5, r: 30, n: 9, col: '#26a69a' };
const G3 = { x: 220.1, y: 670.8, r: 38, n: 12, col: '#7e57c2' };
const PUL = { x: G3.x, y: G3.y, r: 28 };                           // the small wheel on Gear 3's axle
const BIG = { x: 430, y: 480, r: 46 };                            // the big wheel (+ the drum on its axle)
const DRUM = 17, ROPEX = BIG.x + DRUM + 4;                         // the rope leaves the drum on its RIGHT side
const CRANK = 20, JX = 56, JY = 822, JS = 1.4;                     // the handle; Jaggu's feet + scale
const W1 = 2.2, W2 = -W1 * G1.r / G2.r, W3 = W1 * G1.r / G3.r, WB = -W3 * PUL.r / BIG.r;   // rad/s (clockwise > 0)
// the crossed belt: inner tangents between the small wheel and the big wheel
const BELT = (() => {
  const rp = PUL.r + 1, rb = BIG.r + 1, dx = BIG.x - PUL.x, dy = BIG.y - PUL.y, d = Math.hypot(dx, dy), ph = Math.atan2(dy, dx), al = Math.acos((rp + rb) / d);
  const on = (o, r, a) => [o.x + Math.cos(a) * r, o.y + Math.sin(a) * r];
  return { rp, rb, ph, al, a1: on(PUL, rp, ph + al), b1: on(BIG, rb, ph + al + Math.PI), a2: on(PUL, rp, ph - al), b2: on(BIG, rb, ph - al + Math.PI),
    x: [PUL.x + Math.cos(ph) * d * rp / (rp + rb), PUL.y + Math.sin(ph) * d * rp / (rp + rb)] };
})();

function gear(c, g, ang, k = 1) {
  if (k <= 0) return; c.save(); c.translate(g.x, g.y); const s = ease.back(clamp(k)); c.scale(s, s); c.rotate(ang);
  const n = g.n, pitch = Math.PI * 2 / n, tw = pitch * 0.42, ro = g.r + 6, ri = g.r - 1, P = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];
  cel(c, () => { c.beginPath(); for (let i = 0; i < n; i++) { const a = i * pitch, pts = [P(ri, a - pitch / 2), P(ri, a - tw / 2 - 0.06), P(ro, a - tw / 2 + 0.05), P(ro, a + tw / 2 - 0.05), P(ri, a + tw / 2 + 0.06)]; pts.forEach(([x, y], j) => (i === 0 && j === 0) ? c.moveTo(x, y) : c.lineTo(x, y)); } c.closePath(); }, g.col, S(g.col, 0.28), [-2, 2], 2);
  c.lineWidth = 2; c.strokeStyle = S(g.col, 0.45); circ(c, 0, 0, g.r * 0.66); c.stroke();
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; circ(c, Math.cos(a) * g.r * 0.42, Math.sin(a) * g.r * 0.42, g.r * 0.15); c.fillStyle = S(g.col, 0.35); c.fill(); }
  c.restore();
}
function hubNum(c, g, num, k) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); circ(c, g.x, g.y, g.r * 0.3); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 2; c.strokeStyle = NAV; c.stroke(); c.font = `900 ${Math.round(g.r * 0.42)}px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(num, g.x, g.y + 1); c.restore(); }
function crank(c, ang, k) {
  if (k <= 0) return; const kx = G1.x + Math.cos(ang + Math.PI) * CRANK, ky = G1.y + Math.sin(ang + Math.PI) * CRANK;
  c.save(); c.globalAlpha *= clamp(k * 2); c.lineCap = 'round'; c.strokeStyle = '#3a2a20'; c.lineWidth = 6; c.beginPath(); c.moveTo(G1.x, G1.y); c.lineTo(kx, ky); c.stroke();
  cel(c, () => circ(c, kx, ky, 6.5), '#d32f2f', '#a01f1f', [0, 1], 1.6); c.restore();
  return [kx, ky];
}
function pulley(c, ang, k) {
  if (k <= 0) return; c.save(); c.translate(PUL.x, PUL.y); const s = ease.back(clamp(k)); c.scale(s, s); c.rotate(ang);
  cel(c, () => circ(c, 0, 0, PUL.r), '#b0bac6', '#8a95a3', [-1, 1], 2);
  c.lineWidth = 2; c.strokeStyle = '#5c6672'; circ(c, 0, 0, PUL.r - 4); c.stroke();
  for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * (PUL.r - 4), Math.sin(a) * (PUL.r - 4)); c.stroke(); }
  circ(c, 0, 0, 3.5); c.fillStyle = '#3a3f46'; c.fill(); c.restore();
}
function bigWheel(c, ang, k) {
  if (k <= 0) return; c.save(); c.translate(BIG.x, BIG.y); const s = ease.back(clamp(k)); c.scale(s, s); c.rotate(ang);
  c.lineWidth = 9; c.strokeStyle = '#2a1a10'; circ(c, 0, 0, BIG.r - 2); c.stroke(); c.lineWidth = 6; c.strokeStyle = '#9a6238'; circ(c, 0, 0, BIG.r - 2); c.stroke();
  c.lineWidth = 2; c.strokeStyle = 'rgba(0,0,0,0.35)'; circ(c, 0, 0, BIG.r + 1.5); c.stroke();
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; c.strokeStyle = '#2a1a10'; c.lineWidth = 6; c.beginPath(); c.moveTo(Math.cos(a) * 18, Math.sin(a) * 18); c.lineTo(Math.cos(a) * (BIG.r - 5), Math.sin(a) * (BIG.r - 5)); c.stroke();
    c.strokeStyle = '#b07848'; c.lineWidth = 3.5; c.stroke(); }
  c.restore();
}
// the drum on the big wheel's axle, end-on, with the rope coiled round it (thicker while more rope is wound)
function drum(c, ang, k, wound) {
  if (k <= 0) return; c.save(); c.translate(BIG.x, BIG.y); const s = ease.back(clamp(k)); c.scale(s, s);
  cel(c, () => circ(c, 0, 0, DRUM + 2 + wound * 2), '#d9b26a', '#b89048', [0, 1], 2);
  c.save(); c.rotate(ang); c.strokeStyle = 'rgba(120,80,30,0.7)'; c.lineWidth = 1.4; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; c.beginPath(); c.arc(0, 0, DRUM + 0.5 + wound, a, a + 0.35); c.stroke(); }
  cel(c, () => circ(c, 0, 0, DRUM - 3), '#a0673a', '#7a4a26', [0, 0], 1.6);
  c.strokeStyle = '#5a3418'; c.lineWidth = 2; c.beginPath(); c.moveTo(-DRUM + 4, 0); c.lineTo(DRUM - 4, 0); c.stroke(); c.restore();
  circ(c, 0, 0, 4); c.fillStyle = '#2a1a10'; c.fill(); c.restore();
}
function belt(c, t, k, flowT) {
  if (k <= 0) return; const B = BELT;
  const path = () => { c.beginPath(); c.moveTo(...B.a1); c.lineTo(...B.b1); c.arc(BIG.x, BIG.y, B.rb, B.ph + B.al - Math.PI, B.ph - B.al + Math.PI, false); c.lineTo(...B.a2); c.arc(PUL.x, PUL.y, B.rp, B.ph - B.al, B.ph + B.al, true); };
  c.save(); c.globalAlpha *= clamp(k * 2);
  // draw-on: the belt grows from the small wheel
  if (k < 1) { c.setLineDash([2000]); c.lineDashOffset = 2000 * (1 - ease.inOut(clamp(k))); }
  path(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#1e140e'; c.lineWidth = 10; c.stroke();
  path(); c.strokeStyle = '#7a5434'; c.lineWidth = 6.5; c.stroke();
  if (k >= 1) {   // the strand that crosses on top: lighter, with a gap round it
    c.setLineDash([]); c.beginPath(); c.moveTo(...B.a1); c.lineTo(...B.b1); c.strokeStyle = '#f6efe2'; c.lineWidth = 14; c.stroke(); c.strokeStyle = '#1e140e'; c.lineWidth = 10; c.stroke(); c.strokeStyle = '#c08a52'; c.lineWidth = 6.5; c.stroke();
  }
  if (flowT > 0 && k >= 1) { path(); c.setLineDash([7, 9]); c.lineDashOffset = -flowT * 60; c.strokeStyle = 'rgba(255,236,190,0.85)'; c.lineWidth = 2; c.stroke(); }
  c.restore();
}
function rope(c, by, k) {
  if (k <= 0) return; const y1 = lerp(BIG.y, by - 10, clamp(k));
  c.save(); c.lineCap = 'round'; c.strokeStyle = '#5a4020'; c.lineWidth = 4; c.beginPath(); c.moveTo(ROPEX, BIG.y); c.lineTo(ROPEX, y1); c.stroke();
  c.strokeStyle = '#d9b26a'; c.lineWidth = 2.2; c.stroke(); c.restore();
}
function bucket(c, t, x, y, k, slosh) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s);
  c.strokeStyle = '#3a3f46'; c.lineWidth = 2.5; c.beginPath(); c.arc(0, 6, 19, Math.PI * 1.05, Math.PI * 1.95); c.stroke();   // the handle
  cel(c, () => { c.beginPath(); c.moveTo(-20, 4); c.lineTo(20, 4); c.lineTo(15, 40); c.quadraticCurveTo(0, 44, -15, 40); c.closePath(); }, '#9aa7b4', '#6f7c89', [-3, 1], 2);
  c.save(); c.beginPath(); c.moveTo(-19, 8); c.lineTo(19, 8); c.lineTo(15, 40); c.lineTo(-15, 40); c.closePath(); c.clip();
  const wv = slosh * 4; c.fillStyle = '#4fa3e0'; c.beginPath(); c.moveTo(-22, 12 + Math.sin(t * 9) * wv); c.quadraticCurveTo(0, 12 - Math.sin(t * 9) * wv * 1.4, 22, 12 + Math.sin(t * 9 + 1) * wv); c.lineTo(22, 44); c.lineTo(-22, 44); c.closePath(); c.fill(); c.restore();
  ell(c, 0, 4, 20, 4.5); c.fillStyle = '#2f6fa8'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#3a3f46'; c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-12, 14); c.lineTo(-10, 34); c.stroke();
  if (slosh > 0.3) for (let i = 0; i < 3; i++) { const p = (t * 1.6 + i / 3) % 1; c.fillStyle = `rgba(79,163,224,${0.8 * (1 - p)})`; circ(c, -14 + i * 14 + Math.sin(i + t) * 3, 6 + p * 30, 2.2); c.fill(); }
  c.restore();
}
// a curved direction arrow around a part: dir +1 clockwise, -1 anticlockwise
function spinArrow(c, x, y, r, dir, k, t) {
  if (k <= 0) return; const col = dir > 0 ? '#2e8b57' : '#d84315', a0 = -Math.PI * 0.95 + Math.sin(t * 3) * 0.06, span = Math.PI * 0.9 * ease.out(clamp(k * 1.4));
  c.save(); c.globalAlpha *= clamp(k * 3); c.lineCap = 'round';
  const a1 = a0 + span * dir, draw = (w, cl) => { c.strokeStyle = cl; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, a0, a1, dir < 0); c.stroke(); };
  draw(9, '#ffffff'); draw(5.5, col);
  const hx = x + Math.cos(a1) * r, hy = y + Math.sin(a1) * r, tg = a1 + dir * Math.PI / 2;
  c.fillStyle = col; c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(hx + Math.cos(tg) * 11, hy + Math.sin(tg) * 11); c.lineTo(hx + Math.cos(tg + 2.4) * 10, hy + Math.sin(tg + 2.4) * 10); c.lineTo(hx + Math.cos(tg - 2.4) * 10, hy + Math.sin(tg - 2.4) * 10); c.closePath(); c.stroke(); c.fill();
  c.restore();
}
function upArrow(c, x, y0, y1, k, t) {
  if (k <= 0) return; const off = (t * 40) % 30; c.save(); c.globalAlpha *= clamp(k * 2); c.fillStyle = '#2e8b57'; c.strokeStyle = '#ffffff'; c.lineWidth = 2;
  for (let y = y1 + off; y < y0; y += 30) { c.beginPath(); c.moveTo(x, y - 9); c.lineTo(x + 9, y + 3); c.lineTo(x - 9, y + 3); c.closePath(); c.stroke(); c.fill(); }
  c.restore();
}
function ringPulse(c, x, y, r, k, t, col = '#e53935') { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2) * (0.75 + 0.25 * Math.sin(t * 8)); c.strokeStyle = col; c.lineWidth = 4; circ(c, x, y, r * (1 + 0.06 * Math.sin(t * 8))); c.stroke(); c.restore(); }

// ---------------------------------------------------------------- Jaggu (a chibi kid inventor, front view; y = his feet)
const SKIN = '#c98c62';
function ik(sh, hd, l1, l2, down = 1) {
  const dx = hd[0] - sh[0], dy = hd[1] - sh[1], d = Math.min(l1 + l2 - 0.01, Math.max(1, Math.hypot(dx, dy))), base = Math.atan2(dy, dx);
  const a = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const e1 = [sh[0] + Math.cos(base + a) * l1, sh[1] + Math.sin(base + a) * l1], e2 = [sh[0] + Math.cos(base - a) * l1, sh[1] + Math.sin(base - a) * l1];
  const el = (e1[1] > e2[1]) === (down > 0) ? e1 : e2;
  const ha = Math.atan2(hd[1] - el[1], hd[0] - el[0]);
  return [el, [el[0] + Math.cos(ha) * l2, el[1] + Math.sin(ha) * l2]];
}
function jaggu(c, t, o) {
  const s = JS; c.save(); c.translate(JX, JY); c.scale(s, s);
  const lw = 2.2 / s * 1.4, sk = S(SKIN, 0.25), ex = o.expr || 'smile', left = o.left || 'rest', bob = o.cheer ? -Math.abs(Math.sin(t * 8)) * 4 : 0;
  ell(c, 0, 0, 22, 5); c.fillStyle = 'rgba(20,10,0,0.25)'; c.fill();
  for (const sd of [-1, 1]) { cel(c, () => capsule(c, [sd * 7, -32 + bob], [sd * 8, -3], 9, 8), SKIN, sk, [-1, 1], lw); cel(c, () => ell(c, sd * 9, -2, 8.5, 4.8), '#3a2a20', '#241810', [0, 1], lw); }
  cel(c, () => rr(c, -14, -44 + bob, 28, 15, 4), '#34507a', '#25395a', [-1, 1], lw);
  cel(c, () => rr(c, -16, -68 + bob, 32, 30, 8), '#f0a030', '#c97f18', [-3, 1], lw);
  rr(c, -9, -60 + bob, 9, 8, 2); c.fillStyle = '#c97f18'; c.fill();   // the pocket + a spanner
  c.strokeStyle = '#8a96a3'; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-6, -60 + bob); c.lineTo(-3, -70 + bob); c.stroke();
  // arms: the right hand on the crank knob (or cheering), the left by pose
  const toL = ([x, y]) => [(x - JX) / s, (y - JY) / s];
  const shR = [16, -62 + bob], shL = [-16, -62 + bob];
  const hR = o.cheer ? [26, -122] : toL(o.knob || [G1.x - CRANK, G1.y]);
  const hL = { rest: [-24, -34], wave: [-28 + Math.sin(t * 9) * 4, -116], point: [-30, -96], think: [-3, -80], shock: [-19, -98], cheer: [-26, -122] }[o.cheer ? 'cheer' : left];
  for (const [sh, hd, dn] of [[shL, hL, left === 'rest' ? 1 : -1], [shR, hR, o.cheer ? -1 : 1]]) {
    const [el, h2] = ik(sh, hd, 20, 20, dn);
    cel(c, () => capsule(c, sh, el, 8.5, 7.5), SKIN, sk, [-1, 1], lw); cel(c, () => capsule(c, el, h2, 7.5, 7), SKIN, sk, [-1, 1], lw);
    cel(c, () => circ(c, h2[0], h2[1], 5.4), SKIN, sk, [-1, 1], lw);
    cel(c, () => capsule(c, sh, [lerp(sh[0], el[0], 0.5), lerp(sh[1], el[1], 0.5)], 10.5, 9.5), '#f0a030', '#c97f18', [-1, 1], lw);
  }
  // the head
  const hy = -90 + bob;
  for (const sd of [-1, 1]) cel(c, () => circ(c, sd * 24, hy + 2, 5.5), SKIN, sk, [-1, 1], lw);
  cel(c, () => circ(c, 0, hy, 24), SKIN, S(SKIN, 0.2), [-3, 2], lw);
  c.fillStyle = '#1f1610'; c.beginPath(); c.moveTo(-23, hy - 4); c.quadraticCurveTo(-24, hy - 26, -6, hy - 25); for (let i = 0; i < 5; i++) { c.lineTo(-10 + i * 7, hy - 33 + (i % 2) * 5); } c.quadraticCurveTo(25, hy - 24, 23, hy - 4); c.quadraticCurveTo(10, hy - 16, -23, hy - 4); c.fill();
  // goggles on the forehead
  c.strokeStyle = '#3a2a20'; c.lineWidth = 3; c.beginPath(); c.moveTo(-23, hy - 12); c.lineTo(23, hy - 12); c.stroke();
  for (const sd of [-1, 1]) { circ(c, sd * 8.5, hy - 13, 6.8); c.fillStyle = '#8a6a3a'; c.fill(); circ(c, sd * 8.5, hy - 13, 4.6); c.fillStyle = '#7fd3f0'; c.fill(); c.fillStyle = 'rgba(255,255,255,0.7)'; circ(c, sd * 8.5 - 1.5, hy - 14.5, 1.4); c.fill(); }
  // face
  const blink = (t % 3.3) < 0.12 && ex !== 'shock';
  for (const sd of [-1, 1]) {
    if (blink || ex === 'grin') { c.strokeStyle = '#1f1610'; c.lineWidth = 2.2; c.beginPath(); c.arc(sd * 8, hy + 1, 3.6, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); continue; }
    const big = ex === 'shock' ? 1.35 : 1, lx = ex === 'think' ? 1.5 : 0, ly = ex === 'think' ? -1.5 : 0;
    circ(c, sd * 8, hy, 4.4 * big); c.fillStyle = '#ffffff'; c.fill(); circ(c, sd * 8 + lx, hy + ly, 2.6 * big); c.fillStyle = '#1f1610'; c.fill();
  }
  c.strokeStyle = '#1f1610'; c.lineWidth = 2.2; c.lineCap = 'round';
  for (const sd of [-1, 1]) { const up = ex === 'shock' ? -3 : ex === 'focus' ? 1.5 : 0; c.beginPath(); c.moveTo(sd * 4, hy - 6 + up + (ex === 'focus' ? sd * -0 : 0)); c.lineTo(sd * 12, hy - 7 + up - (ex === 'focus' ? 1.5 : 0)); c.stroke(); }
  c.fillStyle = 'rgba(230,110,100,0.35)'; for (const sd of [-1, 1]) { ell(c, sd * 14, hy + 7, 4, 2.4); c.fill(); }
  c.fillStyle = '#7a2a20';
  if (ex === 'shock') { ell(c, 0, hy + 12, 4, 5); c.fill(); }
  else if (ex === 'grin') { c.beginPath(); c.moveTo(-8, hy + 8); c.quadraticCurveTo(0, hy + 19, 8, hy + 8); c.closePath(); c.fill(); }
  else if (ex === 'think') { c.beginPath(); c.moveTo(-4, hy + 11); c.lineTo(5, hy + 10); c.stroke(); }
  else if (ex === 'focus') { c.beginPath(); c.moveTo(-5, hy + 11); c.quadraticCurveTo(0, hy + 9, 5, hy + 11); c.stroke(); }
  else { c.beginPath(); c.arc(0, hy + 7, 6, 0.2, Math.PI - 0.2); c.stroke(); }
  c.restore();
}

// ---------------------------------------------------------------- the place
function backdrop(c, t, v, night) {
  c.fillStyle = lin(c, 0, -200, 0, 620, [[0, '#4aa8ec'], [1, '#cfeefe']]); c.fillRect(v.x0, v.y0, v.x1 - v.x0, 640 - v.y0);
  circ(c, 470, 250, 26); c.fillStyle = '#fff3b0'; c.fill(); glow(c, 470, 250, 110, '#fff6c0', 0.5 * (1 - night));
  for (let i = 0; i < 4; i++) { const x = ((i * 180 + t * 7) % 780) - 120; c.fillStyle = 'rgba(255,255,255,0.92)'; for (const [dx, dy, r] of [[-15, 2, 11], [0, -5, 14], [16, 2, 10]]) { circ(c, x + dx, 300 + i * 34 + dy, r); c.fill(); } }
  c.fillStyle = '#8fbfa8'; c.beginPath(); c.moveTo(v.x0, 640); for (let x = Math.floor(v.x0 / 20) * 20; x <= v.x1 + 20; x += 20) c.lineTo(x, 575 - 40 * Math.sin(x * 0.008) - 18 * Math.sin(x * 0.023)); c.lineTo(v.x1, 640); c.closePath(); c.fill();
  c.fillStyle = '#b5d36a'; c.fillRect(v.x0, 610, v.x1 - v.x0, GY - 610);
  c.strokeStyle = 'rgba(90,130,40,0.35)'; c.lineWidth = 2; for (let y = 628; y < GY; y += 18) { c.beginPath(); c.moveTo(v.x0, y); c.lineTo(v.x1, y); c.stroke(); }
  // the ground
  c.fillStyle = '#7fb84e'; c.fillRect(v.x0, GY, v.x1 - v.x0, v.y1 - GY); c.fillStyle = '#6aa63e'; c.fillRect(v.x0, GY, v.x1 - v.x0, 5);
  for (let i = 0; i < 26; i++) { const r = rng(i * 7 + 3), x = r() * 560 - 10, y = GY + 10 + r() * 80; c.strokeStyle = '#4f8a2e'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 2, y - 6); c.stroke(); }
}
function posts(c, k) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2);
  const post = (x0, y0, x1, y1, w = 9) => cel(c, () => capsule(c, [x0, y0], [x1, y1], w, w), '#8b5a2b', '#6b4020', [1, 0], 1.6);
  post(BIG.x - 40, GY + 2, BIG.x, BIG.y - 4, 11); post(BIG.x + 76, GY + 2, BIG.x, BIG.y - 4, 11); post(BIG.x - 26, 700, BIG.x + 60, 700, 7);
  c.restore();
}
function gearPosts(c, ks) { [[G1, ks[0]], [G2, ks[1]], [G3, ks[2]]].forEach(([g, k]) => { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); cel(c, () => rr(c, g.x - 5, g.y, 10, GY - g.y + 2, 2), '#8b5a2b', '#6b4020', [1, 0], 1.6); c.restore(); }); }
function well(c, back) {
  const x = ROPEX, w = 60;
  if (back) { ell(c, x, GY - 12, w, 14); c.fillStyle = '#26303a'; c.fill(); return; }
  c.fillStyle = '#9e9486'; c.beginPath(); c.moveTo(x - w, GY - 12); c.lineTo(x - w, H + 60); c.lineTo(x + w, H + 60); c.lineTo(x + w, GY - 12); c.ellipse(x, GY - 12, w, 14, 0, 0, Math.PI); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(60,50,40,0.45)'; c.lineWidth = 1.5; for (let r2 = 0; r2 < 5; r2++) for (let i = 0; i < 6; i++) { const yy = GY - 2 + r2 * 18, xx = x - w + 4 + i * 20 + (r2 % 2) * 10; if (xx > x + w - 6) continue; c.strokeRect(xx, yy, 18, 16); }
  c.lineWidth = 6; c.strokeStyle = '#b8ad9c'; c.beginPath(); c.ellipse(x, GY - 12, w, 14, 0, 0, Math.PI * 2); c.stroke(); c.lineWidth = 2; c.strokeStyle = '#6d6458'; c.stroke();
}
function crate(c) { cel(c, () => rr(c, JX - 34, JY, 68, GY - JY + 2, 3), '#b07848', '#8b5a2b', [2, 1], 1.8); c.strokeStyle = '#6b4020'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(JX - 34, JY + 22); c.lineTo(JX + 34, JY + 22); c.moveTo(JX - 30, JY + 4); c.lineTo(JX + 30, JY + 40); c.stroke(); }

// ---------------------------------------------------------------- the timeline
function times(L) {
  const T = s3Times(L, LINES), { A, B, Wd } = T;
  const lastW = id => { const w = L.words(id); return w.length ? A(id) + w[w.length - 1].t : B(id) - 0.4; };
  T.jag = Wd('hero', 'जग्गू', 0.2) - 0.05; T.mach = Wd('hero', 'मशीन', 0.8) - 0.1;
  T.g1 = Wd('f1', 'एक', 0.3) - 0.05; T.g2 = Wd('f1', 'दो', 0.6) - 0.05; T.g3 = Wd('f1', 'तीन', 0.88) - 0.05;
  T.pul = Wd('f2', 'पहिया', 0.35) - 0.05; T.belt = Wd('f2', 'क्रॉस', 0.55) - 0.05; T.big = Wd('f2', 'बड़े', 0.8) - 0.05;
  T.drum = Wd('f3', 'ड्रम', 0.25) - 0.05; T.rope = Wd('f3', 'रस्सी', 0.4) - 0.05; T.right = Wd('f3', 'दायीं', 0.6) - 0.05; T.bucket = Wd('f3', 'बाल्टी', 0.85) - 0.05;
  T.turn = Wd('act1', 'घुमाया', 0.35) - 0.05; T.cw = Wd('act1', 'घड़ी', 0.7) - 0.05;
  T.g2a = Wd('act2', 'दो', 0.5) - 0.05; T.ccw = Wd('act2', 'उल्टी', 0.8) - 0.05; T.stop = B('act2') + 0.15;
  T.a3 = Wd('ans1', 'तीन', 0.35) - 0.05; T.axle = Wd('ans1', 'धुरी', 0.65) - 0.05; T.pul2 = Wd('ans1', 'पहिया', 0.82) - 0.05;
  T.cross = Wd('ans2', 'क्रॉस', 0.1) - 0.05; T.flip = Wd('ans2', 'पलट', 0.45) - 0.05; T.big2 = Wd('ans2', 'बड़ा', 0.7) - 0.05; T.ulta = Wd('ans2', 'उल्टा', 0.92) - 0.05;
  T.drum2 = Wd('ans3', 'ड्रम', 0.2) - 0.05; T.lap = Wd('ans3', 'लपेटता', 0.45) - 0.05; T.up = Wd('ans3', 'ऊपर', 0.72) - 0.05; T.jw = lastW('ans3') - 0.05;
  return T;
}
const run = (t, a, b = 1e9) => clamp(t - a, 0, b - a);
function state(t, T) {
  const { A, B } = T, o = { left: 'rest', expr: 'smile', cheer: false };
  // the angles (clockwise > 0): the handle turns G1 + G2 in the act, then everything runs in the answer, part by part
  const a12 = run(t, T.turn, T.stop) + run(t, A('ans1'));
  o.a1 = W1 * a12; o.a2 = W2 * a12 + Math.PI / G2.n;
  o.a3 = W3 * run(t, T.a3); o.ab = WB * run(t, T.cross);
  o.flow = run(t, T.cross);
  // the bucket: hangs at 780, rises while the rope winds in (ans3)
  o.by = lerp(780, 552, ease.inOut(seg(t, T.lap, T.jw + 1.2))); o.slosh = seg(t, T.lap, T.lap + 0.4) * (1 - seg(t, T.jw + 1.2, T.jw + 2.4)) + 0.25;
  o.wound = seg(t, T.lap, T.jw + 1.2);
  // Jaggu
  if (t >= A('hero') - 0.1 && t < A('f1')) { o.left = 'wave'; o.expr = 'grin'; }
  if (t >= A('f1') && t < A('listen')) o.left = 'point';
  if (t >= A('act1') && t < A('q')) o.expr = 'focus';
  if (t >= A('q') && t < A('ans1')) { o.left = 'think'; o.expr = 'think'; }
  if (t >= T.td && t < A('cmt')) { o.left = 'shock'; o.expr = 'shock'; }
  if (t >= A('ans1') && t < T.jw) o.expr = 'focus';
  if (t >= T.jw && t < A('outro') - 0.1) { o.cheer = true; o.expr = 'grin'; }
  if (t >= A('outro') - 0.1) { o.left = 'wave'; o.expr = 'smile'; }
  o.night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  // the HUD chip: which part, which way
  o.hud = t < A('act2') ? ['GEAR 1', 1] : t < A('q') ? ['GEAR 2', -1] : t < T.a3 ? ['GEAR 2', -1] : t < T.pul2 ? ['GEAR 3', 1] : t < T.ulta ? ['CHHOTA PAHIYA', 1] : t < T.drum2 ? ['BADA PAHIYA', -1] : t < T.up ? ['DRUM', -1] : ['BALTI', 0];
  o.hudChg = [A('act1'), A('act2'), T.a3, T.pul2, T.ulta, T.drum2, T.up].filter(x => x <= t).pop() ?? 0;
  return o;
}
function camAt(t, T) {
  const { A } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const MAIN = { x: 270, y: 560, z: 1.08 }, WIDE = { x: 270, y: 500, z: 1.0 }, HEROC = { x: 92, y: 740, z: 2.3 }, GEARS = { x: 168, y: 712, z: 1.8 };
  const BELTC = { x: 330, y: 575, z: 1.35 }, ROPEC = { x: 410, y: 650, z: 1.35 }, ACT1 = { x: 108, y: 735, z: 2.2 }, ACT2 = { x: 150, y: 712, z: 2.0 };
  const DIVE = { x: 420, y: 770, z: 1.5 }, ANS1 = { x: 196, y: 690, z: 1.9 }, ANS2 = BELTC, ANS3 = { x: 410, y: 640, z: 1.3 };
  let cm;
  if (t < A('hero') - 0.1) cm = MAIN;
  else if (t < A('f1') - 0.1) cm = mixCam(MAIN, HEROC, k(A('hero') - 0.1, A('hero') + 0.6));
  else if (t < A('f2') - 0.1) cm = mixCam(HEROC, GEARS, k(A('f1') - 0.1, A('f1') + 0.6));
  else if (t < A('f3') - 0.1) cm = mixCam(GEARS, BELTC, k(A('f2') - 0.1, A('f2') + 0.6));
  else if (t < A('listen') - 0.1) cm = mixCam(BELTC, ROPEC, k(A('f3') - 0.1, A('f3') + 0.6));
  else if (t < A('act1') - 0.1) cm = mixCam(ROPEC, MAIN, k(A('listen') - 0.1, A('listen') + 0.6));
  else if (t < A('act2') - 0.1) cm = mixCam(MAIN, ACT1, k(A('act1') - 0.1, A('act1') + 0.6));
  else if (t < A('q') - 0.1) cm = mixCam(ACT1, ACT2, k(A('act2') - 0.1, A('act2') + 0.5));
  else if (t < T.td) cm = mixCam(ACT2, MAIN, k(A('q') - 0.1, A('q') + 0.7));
  else if (t < A('cmt') - 0.1) cm = mixCam(MAIN, DIVE, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(DIVE, MAIN, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < A('ans2') - 0.1) cm = mixCam(MAIN, ANS1, k(A('ans1') - 0.15, A('ans1') + 0.45));
  else if (t < A('ans3') - 0.1) cm = mixCam(ANS1, ANS2, k(A('ans2') - 0.1, A('ans2') + 0.5));
  else if (t < T.jw - 0.1) cm = mixCam(ANS2, ANS3, k(A('ans3') - 0.1, A('ans3') + 0.5));
  else if (t < A('outro') - 0.1) cm = mixCam(ANS3, MAIN, k(T.jw - 0.1, T.jw + 0.7));
  else cm = mixCam(MAIN, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}

// ---------------------------------------------------------------- the HUD chip: "GEAR 2  ↺ ULTA"
function hudChip(c, t, name, dir, k, chg) {
  if (k <= 0) return; c.save(); c.translate(W / 2, 205); const s = ease.back(clamp(k)) * (1 + 0.12 * (1 - clamp(chg / 0.25))); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  const word = dir > 0 ? 'SEEDHA' : dir < 0 ? 'ULTA' : 'UPAR!', col = dir > 0 ? '#2e8b57' : dir < 0 ? '#d84315' : '#2e8b57';
  c.font = `900 20px ${EN}`; const w1 = c.measureText(name).width, w2 = c.measureText(word).width, w = w1 + w2 + 92;
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 4; c.shadowBlur = 7; rr(c, -w / 2, -27, w, 54, 12); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = NAV; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(name, -w / 2 + 14, 1);
  const ix = -w / 2 + 14 + w1 + 30;
  if (dir) { c.strokeStyle = col; c.lineWidth = 4.5; c.lineCap = 'round'; const a0 = -Math.PI * 0.9 + t * 3 * dir, a1 = a0 + dir * Math.PI * 1.4; c.beginPath(); c.arc(ix, 0, 13, a0, a1, dir < 0); c.stroke();
    const hx = ix + Math.cos(a1) * 13, hy = Math.sin(a1) * 13, tg = a1 + dir * Math.PI / 2; c.fillStyle = col; c.beginPath(); c.moveTo(hx + Math.cos(tg) * 8, hy + Math.sin(tg) * 8); c.lineTo(hx + Math.cos(tg + 2.3) * 7, hy + Math.sin(tg + 2.3) * 7); c.lineTo(hx + Math.cos(tg - 2.3) * 7, hy + Math.sin(tg - 2.3) * 7); c.closePath(); c.fill(); }
  else { c.fillStyle = col; c.beginPath(); c.moveTo(ix, -14); c.lineTo(ix + 12, 4); c.lineTo(ix + 4, 4); c.lineTo(ix + 4, 14); c.lineTo(ix - 4, 14); c.lineTo(ix - 4, 4); c.lineTo(ix - 12, 4); c.closePath(); c.fill(); }
  c.fillStyle = col; c.fillText(word, ix + 26, 1); c.restore();
}

// ---------------------------------------------------------------- the one scene
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T);
  const built = id => seg(t, T[id], T[id] + 0.35);
  inWorld(c, cm, () => {
    const v = view(cm);
    backdrop(c, t, v, st.night);
    well(c, true); posts(c, built('big')); gearPosts(c, [built('g1'), built('g2'), built('g3')]);
    gear(c, G1, st.a1, built('g1')); hubNum(c, G1, '1', built('g1')); const knob = built('g1') > 0 ? crank(c, st.a1, built('g1')) : null;
    gear(c, G2, st.a2, built('g2')); hubNum(c, G2, '2', built('g2'));
    gear(c, G3, st.a3, built('g3'));
    bigWheel(c, st.ab, built('big'));
    belt(c, t, seg(t, T.belt, T.belt + 0.8), st.flow);
    pulley(c, st.a3, built('pul'));
    if (built('pul') <= 0) hubNum(c, G3, '3', built('g3'));
    drum(c, st.ab, built('drum'), st.wound);
    rope(c, st.by, seg(t, T.rope, T.rope + 0.6));
    bucket(c, t, ROPEX, st.by, built('bucket'), st.slosh);
    well(c, false);
    crate(c);
    jaggu(c, t, { knob, left: st.left, expr: st.expr, cheer: st.cheer });
    // the act hides Gear 3 onwards behind a "?" (the viewer must carry on from Gear 2)
    { const vk = seg(t, T.turn - 0.25, T.turn + 0.05) * (1 - seg(t, A('q') - 0.1, A('q') + 0.3)); if (vk > 0) { c.save(); c.globalAlpha *= vk; circ(c, G3.x, G3.y, G3.r + 9); c.fillStyle = 'rgba(255,255,255,0.82)'; c.fill(); c.font = `900 40px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', G3.x, G3.y + 2); c.restore(); } }
    // direction arrows
    const ak = (a, b) => KK(t, a, b);
    spinArrow(c, G1.x, G1.y, G1.r + 13, 1, ak(T.cw, A('twist')) + ak(A('ans1'), A('win')), t);
    spinArrow(c, G2.x, G2.y, G2.r + 13, -1, ak(T.ccw, A('q')) + ak(A('ans1'), A('win')), t);
    spinArrow(c, G3.x, G3.y, G3.r + 13, 1, ak(T.a3, A('win')), t);
    spinArrow(c, BIG.x, BIG.y, BIG.r + 14, -1, ak(T.ulta, A('win')), t);
    ringPulse(c, ...BELT.x, 15, ak(T.belt + 0.6, A('f3')) + ak(T.cross, T.ulta + 0.6), t);
    ringPulse(c, ROPEX, BIG.y + 4, 11, ak(T.right, A('listen')) + ak(T.drum2, T.up), t);
    upArrow(c, ROPEX + 16, st.by - 6, BIG.y + 30, ak(T.lap, A('win')), t);
    arrow(c, ROPEX - 56, BIG.y + 190, ROPEX - 2, BIG.y + 22, '#e53935', ak(T.right + 0.2, A('listen')) + ak(A('q') + 0.6, T.td), 4);
  });
  tint(c, '#24347a', 0.72 * st.night); stars(c, t, st.night, Math.max(0, toS(cm, 0, 560)[1]));
  if (st.night > 0) { const [x, y] = toS(cm, BIG.x - 40, 700); glow(c, x, y, 120 * cm.z, '#ffd27a', 0.45 * st.night); }
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.jw, 0.35);
  const ats = (x, y) => toS(cm, x, y);
  hudChip(c, t, st.hud[0], st.hud[1], hudK(t, T) * (t < A('ans1') - 0.2 ? seg(t, T.cw - 0.1, T.cw + 0.15) : 1), t - (t < A('act2') ? T.cw : st.hudChg));
  // open + the machine, part by part (labels pinned to the parts)
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  { const [x, y] = ats(JX, JY - 168); tag(c, clamp(x, 110, 430), y, 'JUGAADU JAGGU', KK(t, T.jag, A('f1')), { kind: 'white', cols: ['#c62828'], size: 24 }); }
  topTag(c, ['PAANI KHEENCHNE', 'WALI MACHINE'], KK(t, T.mach, A('f1')), { kind: 'tape', size: 26 });
  const lab = (txt, wx, wy, a, b, o = {}) => { const [x, y] = ats(wx, wy); tag(c, clamp(x, 80, 460), y, txt, KK(t, a, b), { size: o.size || 17, kind: o.kind || 'paper' }); };
  lab('GEAR 1', G1.x - 4, G1.y + 66, T.g1 + 0.1, A('listen')); lab('GEAR 2', G2.x + 6, G2.y - 54, T.g2 + 0.1, A('listen')); lab('GEAR 3', G3.x + 26, G3.y + 62, T.g3 + 0.1, A('listen'));
  lab(['CHHOTA PAHIYA:', 'SAME AXLE'], G3.x - 6, G3.y - 74, T.pul + 0.1, A('f3'), { size: 15 });
  lab('CROSS BELT', BELT.x[0] + 58, BELT.x[1] + 34, T.belt + 0.3, A('listen'), { kind: 'tape', size: 17 });
  lab('BADA PAHIYA', BIG.x - 92, BIG.y - 40, T.big + 0.1, A('f3'));
  lab('DRUM', BIG.x - 70, BIG.y + 34, T.drum + 0.1, A('listen'));
  lab(['RASSI:', 'DAAYIN TARAF'], ROPEX - 80, BIG.y + 214, T.right + 0.1, A('listen'), { kind: 'red', size: 16 });
  lab('BALTI', ROPEX - 72, st.by + 22, T.bucket + 0.1, A('listen'));
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, ['HANDLE:', 'GHADI KI DISHA'], KK(t, A('act1'), A('act2')), { kind: 'tape', size: 26 });
  topTag(c, ['GEAR 1 SEEDHA', 'TO GEAR 2 ULTA'], KK(t, A('act2'), T.stop + 0.3), { kind: 'tape', size: 24 });
  topTag(c, 'AAGE TUM SOCHO!', KK(t, T.stop + 0.3, A('q')), { kind: 'white', size: 26 });
  // the question: the whole machine, the two key labels, ??? at the bucket
  topTag(c, ['BALTI UPAR', 'YA NEECHE?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 28 });
  lab('CROSS BELT', BELT.x[0] + 58, BELT.x[1] + 34, A('q') + 0.3, T.td, { kind: 'tape', size: 17 });
  lab(['RASSI:', 'DAAYIN TARAF'], ROPEX - 80, BIG.y + 214, A('q') + 0.5, T.td, { kind: 'red', size: 16 });
  { const qk = seg(t, A('q') + 0.6, A('q') + 1.1) * (1 - seg(t, T.td, T.td + 0.15)), [x, y] = ats(ROPEX, st.by - 30); qMarks(c, t, x, y, qk, 16); }
  s3Overlay(c, t, T, { opts: ['A) NEECHE', 'B) HILEGI NAHI', 'C) UPAR', 'D) UPAR, PHIR NEECHE'], winner: WINNER, optY: [248, 304], optSize: 19 });
  // the answer, part by part
  topTag(c, ['GEAR 2 ULTA', 'TO GEAR 3 SEEDHA'], KK(t, A('ans1'), T.axle), { kind: 'tape', size: 24 });
  topTag(c, ['SAME AXLE =', 'SAME DISHA'], KK(t, T.axle, A('ans2')), { kind: 'green', size: 26 });
  topTag(c, ['CROSS BELT =', 'DISHA ULTI!'], KK(t, T.cross, T.ulta), { kind: 'red', size: 26 });
  topTag(c, ['BADA PAHIYA:', 'ULTA'], KK(t, T.ulta, A('ans3')), { kind: 'tape', size: 26 });
  topTag(c, ['ULTA DRUM: DAAYIN', 'TARAF SE RASSI LIPTI'], KK(t, A('ans3'), T.up), { kind: 'tape', size: 21 });
  topTag(c, 'BALTI UPAR!', KK(t, T.up, A('win')), { kind: 'green', size: 30 });
  answerTag(c, t, T, ['ANSWER:', 'C) UPAR'], T.jw, 400);
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-25-balti', bg: '#4aa8ec', cover: 36.8,
  ambience: tl => [{ type: 'wind', from: 0, to: tl.total, gain: 0.14 }, { type: 'birds', from: 0, to: tl.total, gain: 0.45 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES, oneTake: TAKE,
    sfx: [
      ...s3Sfx(K, TS),
      [s => TS(s).jag, 'pop', { f: 700, gain: 0.25 }],
      ...['g1', 'g2', 'g3', 'pul', 'big', 'drum', 'bucket'].map((id, i) => [s => TS(s)[id], 'pop', { f: 380 + i * 50, gain: 0.26 }]),
      [s => TS(s).belt, 'swish', { gain: 0.3 }], [s => TS(s).rope, 'swish', { gain: 0.2 }], [s => TS(s).right, 'pop', { f: 820, gain: 0.25 }],
      // the act: the handle creaks, the gears click
      [s => TS(s).turn, 'creak', { gain: 0.35 }], [s => TS(s).turn, 'tick', { n: 10, gap: 0.22, gain: 0.16 }], [s => TS(s).g2a, 'clank', { n: 2, gap: 0.3, gain: 0.25 }],
      [s => TS(s).stop, 'thud', { gain: 0.3 }],
      // the answer: the machine runs part by part, the bucket rises
      [s => s.lines[K.ans1].a, 'creak', { gain: 0.3 }], [s => s.lines[K.ans1].a, 'tick', { n: 30, gap: 0.2, gain: 0.14 }],
      [s => TS(s).axle, 'sparkle', { gain: 0.4 }], [s => TS(s).cross, 'stinger', { gain: 0.35 }], [s => TS(s).flip, 'whoosh', { dur: 0.4, gain: 0.2 }],
      [s => TS(s).lap, 'splash', { gain: 0.3 }], [s => TS(s).lap, 'riser', { dur: 2.4, gain: 0.15 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }], [s => TS(s).jw + 0.3, 'splash', { gain: 0.3 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
