// पप्पू की टैक्सी: "एक मौका" Season 3 #18 (scripts/riddles-ek-mauka-s3.md), the newww.mp4 flow (shared parts: s3kit.mjs).
// Riddle: a taxi has 4 tyres + 1 spare (स्टेपनी). On a 20,000 km trip the driver rotates them so all 5 do equal work.
// How many km does each tyre run? Trap: 20,000. Answer: B) 16,000 km. Only 4 tyres touch the road at any moment;
// swapping every 4,000 km, each tyre rests for exactly one 4,000 km stretch: 20,000 − 4,000 = 16,000 (= 20,000 × 4 ÷ 5).
// One location: a highway across fields, seen from the side; the taxi stays put and the world scrolls past.
// HUD: the odometer + 5 tyre chips (T1–T5) with their own km; the resting tyre says ZZZ.
// Make it:  node make.mjs --reel=riddle18
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, qMarks, KK, tint, stars, chip,
  tag, topTag, flipC, redStamp, confetti, NAV, GOLD, EN, PAPER } from '../s3kit.mjs';

const WINNER = WINNERS[18];
// ---------------------------------------------------------------- the script
const { LINES, K } = s3Lines({
  winner: WINNER,
  setup: [
    { id: 'hero', text: 'ये है पप्पू ड्राइवर, और उसकी टैक्सी!', gap: 0.2 },
    { id: 'f1', text: 'पप्पू को, पूरे बीस हज़ार किलोमीटर चलना है।', gap: 0.2 },
    { id: 'f2', text: 'टैक्सी में चार टायर, और एक स्टेपनी… और पप्पू चाहता है, पाँचों टायर बराबर घिसें।', gap: 0.2 },
  ],
  act: [
    { id: 'act1', text: 'पहले चार हज़ार किलोमीटर, चार टायर चले… स्टेपनी आराम करती रही।', gap: 0.5 },
    { id: 'act2', text: 'फिर ढाबे पर टायर बदला— स्टेपनी अंदर, एक टायर बाहर… और ऐसे ही हर चार हज़ार पर बदलते रहे।', gap: 0.4 },
  ],
  q: { id: 'q', text: 'तो बीस हज़ार किलोमीटर के बाद, हर टायर कितना चला?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— बीस हज़ार। बी— सोलह हज़ार। सी— पाँच हज़ार। डी— चार हज़ार किलोमीटर।', gap: 0.2, wordTimes: [0.04, 0.54, 0.8, 1.31, 1.86, 2.1, 2.68, 3.28, 3.5, 3.95, 4.58, 4.8, 5.0] },
  ans: [
    { id: 'ans1', text: 'देखो— सड़क पर हर वक़्त, सिर्फ़ चार टायर होते हैं। एक हमेशा आराम पर।', gap: 0.15 },
    { id: 'ans2', text: 'पाँच बार बदला, और हर टायर ने ठीक एक बार, चार हज़ार का आराम किया।', gap: 0.15 },
    { id: 'ans3', text: 'बीस हज़ार में से चार हज़ार आराम… जवाब है बी— सोलह हज़ार किलोमीटर!', gap: 0.1 },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the riddle's numbers
const REST = [4, 0, 1, 2, 3];   // which tyre rests in each 4,000 km stretch (T5 = the spare first)
const kmOf = (i, d) => { let s = 0; for (let k = 0; k < 5; k++) if (REST[k] !== i) s += clamp(d - k * 4000, 0, 4000); return s; };
const fmt = n => Math.round(n).toLocaleString('en-IN');
const pad5 = n => String(Math.round(n)).padStart(5, '0');

// ---------------------------------------------------------------- the world (side view; the taxi sits at x 270, the world scrolls)
const RY = 690, TX = 270;   // the road line the wheels sit on; the taxi's x
const WIDE = { x: 270, y: 560, z: 1.25 };
function taxi(c, t, o = {}) {
  const roll = o.roll || 0, lw = 1.5, Y = '#f6c419', Yd = '#d9a50e';
  ell(c, 0, 1, 46, 3.5); c.fillStyle = 'rgba(0,0,0,0.28)'; c.fill();
  // the spare on the boot (behind the body)
  if (o.spare !== false) wheel(c, -46, -20, 8.5, roll * 0, o.spareLbl, o.spareCol);
  // body: the Ambassador hump
  cel(c, () => { c.beginPath(); c.moveTo(-42, -8); c.lineTo(-43, -18); c.quadraticCurveTo(-42, -25, -32, -26); c.lineTo(-22, -27); c.lineTo(-16, -40); c.quadraticCurveTo(0, -43, 14, -40);
    c.lineTo(22, -28); c.lineTo(34, -26); c.quadraticCurveTo(44, -24, 44, -14); c.lineTo(44, -8); c.closePath(); }, Y, Yd, [-2, 1.5], lw);
  c.fillStyle = '#1d1d1d'; c.fillRect(-42.5, -15, 86, 7); c.strokeStyle = '#151515'; c.lineWidth = 1; c.strokeRect(-42.5, -15, 86, 7);
  // windows + Pappu
  for (const [a, b] of [[-19, -3], [0, 18]]) { c.beginPath(); c.moveTo(a, -27); c.lineTo(a + (a < 0 ? 4.5 : 0), -38.5); c.lineTo(b - (b > 5 ? 4 : 0), -38.5); c.lineTo(b, -27); c.closePath(); c.fillStyle = '#bfe6ef'; c.fill(); c.lineWidth = 1; c.strokeStyle = '#2a3a40'; c.stroke(); }
  pappu(c, t, o);
  c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(-1, -27); c.lineTo(-1, -15); c.stroke();
  rr(c, -5, -48, 14, 7, 1.5); c.fillStyle = '#ffe36a'; c.fill(); c.lineWidth = 0.9; c.strokeStyle = '#3a2a10'; c.stroke(); c.font = `900 5px ${EN}`; c.fillStyle = '#1d1d1d'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TAXI', 2, -44.3);
  circ(c, 42, -20, 3.2); c.fillStyle = '#fff3c0'; c.fill(); c.lineWidth = 0.9; c.strokeStyle = '#555'; c.stroke();
  c.fillStyle = '#d0d0d0'; c.fillRect(-45, -9, 6, 3); c.fillRect(40, -9, 6, 3); c.fillStyle = '#e53935'; c.fillRect(-43.5, -22, 2, 4);
  // the wheels on the road (the swap: the rear one rolls off and the spare takes its place)
  wheel(c, o.rearX ?? -25, -8.5 + (o.rearDy || 0), 8.5, roll, o.rearLbl, o.rearCol);
  wheel(c, 25, -8.5, 8.5, roll, o.frontLbl, o.frontCol);
  if (o.lights > 0) { glow(c, 70, -16, 60, '#fff3c0', 0.6 * o.lights); }
}
function wheel(c, x, y, r, roll, lbl, col) {
  cel(c, () => circ(c, x, y, r), '#262626', '#141414', [0, 0], 1.4);
  circ(c, x, y, r * 0.5); c.fillStyle = '#b8b8b8'; c.fill();
  c.strokeStyle = '#6a6a6a'; c.lineWidth = 0.9; for (let k = 0; k < 3; k++) { const a = roll / r + k * Math.PI / 3; c.beginPath(); c.moveTo(x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85); c.lineTo(x - Math.cos(a) * r * 0.85, y - Math.sin(a) * r * 0.85); c.stroke(); }
  if (col) { c.save(); c.lineWidth = 2.2; c.strokeStyle = col; circ(c, x, y, r + 1.6); c.stroke(); c.restore(); }
}
function pappu(c, t, o) {
  const hx = 9, hy = -31, sk = '#b87c56';
  c.save(); c.translate(hx, hy);
  cel(c, () => circ(c, 0, 0, 5.6), sk, S(sk, 0.2), [-0.7, 0.7], 0.9);
  cel(c, () => { c.beginPath(); c.arc(0, -0.5, 5.8, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); }, '#d32f2f', '#a82020', [0, 0.6], 0.9);   // the bandana
  c.fillStyle = '#d32f2f'; poly(c, [[-5.4, -1.5], [-9, 1 + Math.sin(t * 9)], [-8, -3]]); c.fill();
  c.fillStyle = '#1f1a2b';
  const wink = o.wink; circ(c, 1.2, -0.2, 0.75); c.fill();
  if (wink) { c.strokeStyle = '#1f1a2b'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(3.2, -0.2); c.lineTo(5, -0.6); c.stroke(); } else { circ(c, 4, -0.2, 0.75); c.fill(); }
  c.fillStyle = '#1f1a2b'; c.beginPath(); c.moveTo(0, 2.2); c.quadraticCurveTo(2.6, 1, 5.6, 2.4); c.quadraticCurveTo(3, 3.4, 0, 2.2); c.fill();   // the moustache
  c.restore();
  if (o.thumb) { c.strokeStyle = sk; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(16, -27); c.lineTo(24, -36); c.stroke(); circ(c, 24.5, -37, 2.6); c.fillStyle = sk; c.fill(); c.lineWidth = 1.6; c.beginPath(); c.moveTo(24.5, -38); c.lineTo(24.5, -43); c.stroke(); }
}
function treeS(c, x, y, s) { cel(c, () => rr(c, x - 2 * s, y - 10 * s, 4 * s, 10 * s, 1), '#7a4a2b', '#5a321c', [1, 0], 1.2); cel(c, () => { c.beginPath(); circ(c, x, y - 16 * s, 9 * s); circ(c, x - 6 * s, y - 11 * s, 6 * s); circ(c, x + 6 * s, y - 11 * s, 6 * s); }, '#3f9a4a', '#2c7a38', [2, 2], 1.2); }
function milestone(c, x, y, txt) {
  cel(c, () => { c.beginPath(); c.moveTo(x - 10, y); c.lineTo(x - 10, y - 20); c.quadraticCurveTo(x, y - 32, x + 10, y - 20); c.lineTo(x + 10, y); c.closePath(); }, '#f4f1e8', '#d0c9b8', [1.5, 0], 1.3);
  c.save(); c.beginPath(); c.moveTo(x - 10, y - 20); c.quadraticCurveTo(x, y - 32, x + 10, y - 20); c.closePath(); c.fillStyle = '#f2b51a'; c.fill(); c.restore();
  if (txt) { c.font = `900 4.2px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y - 11); c.font = `900 3.2px ${EN}`; c.fillText('KM', x, y - 6); }
}
function dhaba(c, x, y, t) {
  cel(c, () => rr(c, x - 50, y - 46, 100, 46, 2), '#e8c48a', '#c9a066', [3, 0], 1.6);
  cel(c, () => poly(c, [[x - 58, y - 44], [x - 50, y - 62], [x + 50, y - 62], [x + 58, y - 44]]), '#c0563f', '#93402e', [2, 0], 1.6);
  rr(c, x - 34, y - 60, 68, 12, 2); c.fillStyle = '#2e7d32'; c.fill(); c.font = `900 7px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('PAPPU DHABA', x, y - 53.5);
  cel(c, () => rr(c, x - 14, y - 30, 16, 30, 1), '#7a4a2b', '#5a321c', [1, 0], 1.2);
  for (const bx of [x + 22, x + 38]) { cel(c, () => rr(c, bx - 6, y - 10, 12, 4, 1), '#8a5a34', '#6a4024', [0, 1], 1); c.fillStyle = '#6a4024'; c.fillRect(bx - 5, y - 6, 1.5, 6); c.fillRect(bx + 3.5, y - 6, 1.5, 6); }
  for (let i = 0; i < 3; i++) { const a = (t * 0.5 + i / 3) % 1; c.save(); c.globalAlpha = 0.5 * (1 - a); circ(c, x - 36 + Math.sin(i * 2 + t) * 2, y - 66 - a * 20, 3 + a * 5); c.fillStyle = '#e0e0e0'; c.fill(); c.restore(); }
  for (let i = 0; i < 5; i++) { circ(c, x - 40 + i * 20, y - 44, 1.6); c.fillStyle = '#ffe08a'; c.fill(); }
}
function world(c, t, cm, T, st) {
  const v = view(cm), sc = st.scroll;
  // sky + sun/moon
  c.fillStyle = lin(c, 0, -300, 0, 560, [[0, '#59b4f0'], [1, '#d4f0ff']]); c.fillRect(v.x0, v.y0, v.x1 - v.x0, 580 - v.y0);
  circ(c, 440, 150, 20); c.fillStyle = '#fff3b0'; c.fill(); glow(c, 440, 150, 90, '#fff6c0', 0.5);
  for (let i = 0; i < 4; i++) { const x = ((i * 190 - sc * 0.05 + 4000) % 760) - 110; c.fillStyle = 'rgba(255,255,255,0.9)'; for (const [dx, dy, r] of [[-14, 2, 10], [0, -4, 13], [15, 2, 9]]) { circ(c, x + dx, 90 + i * 30 + dy, r); c.fill(); } }
  // far hills (slow), fields (mid), the road (1:1)
  c.fillStyle = '#8fbfa8'; c.beginPath(); c.moveTo(v.x0, 580); for (let x = Math.floor(v.x0 / 20) * 20; x <= v.x1 + 20; x += 20) { const wx = x + sc * 0.1; c.lineTo(x, 470 - 70 * Math.sin(wx * 0.006) - 26 * Math.sin(wx * 0.017)); } c.lineTo(v.x1, 580); c.closePath(); c.fill();
  c.fillStyle = '#a8cdb8'; c.beginPath(); c.moveTo(v.x0, 580); for (let x = Math.floor(v.x0 / 20) * 20; x <= v.x1 + 20; x += 20) { const wx = x + sc * 0.2; c.lineTo(x, 540 - 30 * Math.sin(wx * 0.011 + 1) - 12 * Math.sin(wx * 0.03)); } c.lineTo(v.x1, 580); c.closePath(); c.fill();
  c.fillStyle = '#9ccf5f'; c.fillRect(v.x0, 560, v.x1 - v.x0, 80);
  c.fillStyle = 'rgba(0,0,0,0.06)'; for (let i = -2; i < 14; i++) { const x = ((i * 70 - sc * 0.4) % 980 + 980) % 980 - 200; c.fillRect(x, 560, 34, 80); }
  for (let i = 0; i < 10; i++) { const r = rng(i * 7 + 3), x = ((i * 110 + 40 - sc * 0.4) % 1100 + 1100) % 1100 - 280; treeS(c, x, 600 + r() * 30, 1.2 + r() * 0.5); }
  // electric poles + wires along the far verge
  { const px = i => ((i * 170 - sc * 0.85) % 1190 + 1190) % 1190 - 250, pts = []; for (let i = 0; i < 7; i++) pts.push(px(i)); pts.sort((a, b) => a - b);
    c.strokeStyle = '#3a3a3a'; c.lineWidth = 0.8; for (let i = 0; i + 1 < pts.length; i++) if (pts[i + 1] - pts[i] < 200) for (const dy of [0, 6]) { c.beginPath(); c.moveTo(pts[i], 560 + dy); c.quadraticCurveTo((pts[i] + pts[i + 1]) / 2, 572 + dy, pts[i + 1], 560 + dy); c.stroke(); }
    for (const x of pts) { c.fillStyle = '#6a5a4a'; c.fillRect(x - 1.5, 556, 3, 86); c.fillRect(x - 10, 558, 20, 2.5); } }
  // the dhaba (where Pappu swaps the tyre) + km stones, on the far verge
  dhaba(c, st.dhabaX - sc, 640, t);
  for (let k = -2; k < 8; k++) { const x0 = ((k * 260 - sc) % 1820 + 1820) % 1820 - 300; milestone(c, x0, 646, ''); }
  if (st.stone > 0) { c.save(); const x = st.stoneX - sc; c.translate(x, 646); const s = 1 + 0.6 * ease.back(clamp(st.stone)); c.scale(s, s); milestone(c, 0, 0, '20,000'); c.restore(); }
  // the road
  c.fillStyle = '#4a4a52'; c.fillRect(v.x0, 646, v.x1 - v.x0, 64); c.fillStyle = '#5a5a62'; c.fillRect(v.x0, 646, v.x1 - v.x0, 4);
  c.fillStyle = '#f4f1e8'; for (let i = -2; i < 14; i++) { const x = ((i * 60 - sc) % 840 + 840) % 840 - 150; c.fillRect(x, 676, 30, 3); }
  c.fillStyle = '#8cc56a'; c.fillRect(v.x0, 710, v.x1 - v.x0, v.y1 - 710);
  for (let i = 0; i < 30; i++) { const r = rng(i * 5 + 1), x = ((r() * 1000 - sc * 1.4) % 1000 + 1000) % 1000 - 230; c.strokeStyle = '#5fa046'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, 760 + r() * 180); c.lineTo(x + 3, 750 + r() * 180); c.stroke(); }
  for (let i = 0; i < 6; i++) { const r = rng(i * 17 + 9), x = ((i * 190 - sc * 1.6) % 1140 + 1140) % 1140 - 300; treeS(c, x, 860 + r() * 60, 2.2 + r() * 0.6); }
  // the taxi
  c.save(); c.translate(st.taxiX, RY + st.bump); c.scale(1.15, 1.15);
  taxi(c, t, { roll: sc * 1.1, wink: st.wink, thumb: st.thumb, lights: st.lights, rearX: st.rearX, rearDy: st.rearDy, spare: st.spare, rearCol: st.rearCol, frontCol: st.frontCol });
  c.restore();
  // the tyre that came off rolls aside during the swap
  if (st.loose > 0 && st.loose < 1) { const u = st.loose, x = st.taxiX - 30 - u * 30, y = RY - 10 - Math.sin(u * Math.PI) * 10; wheel(c, x, y, 9.8, -u * 60, null, null); }
}

// ---------------------------------------------------------------- the HUD: the odometer + the 5 tyre chips
function chips(c, t, d, rest, k, o = {}) {
  if (k <= 0) return;
  for (let i = 0; i < 5; i++) {
    const x = 270 + (i - 2) * 102, y = 290, p = seg(k, i * 0.08, i * 0.08 + 0.5); if (p <= 0) continue;
    c.save(); c.translate(x, y); const s = ease.back(clamp(p)); c.scale(s, s); c.globalAlpha *= clamp(p * 3);
    const zz = i === rest;
    c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 3; c.shadowBlur = 6; rr(c, -48, -32, 96, 64, 9); c.fillStyle = zz ? '#d6dde8' : PAPER; c.fill(); c.shadowColor = 'transparent';
    if (o.glowAll) { c.lineWidth = 3; c.strokeStyle = '#2e8b57'; rr(c, -48, -32, 96, 64, 9); c.stroke(); }
    circ(c, -26, -6, 13); c.fillStyle = '#262626'; c.fill(); circ(c, -26, -6, 6); c.fillStyle = '#b8b8b8'; c.fill();
    c.font = `900 15px ${EN}`; c.fillStyle = NAV; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(i === 4 ? 'T5' : 'T' + (i + 1), -8, -14);
    c.font = `800 9px ${EN}`; c.fillStyle = '#6a6a6a'; c.fillText(i === 4 ? 'STEPNEY' : 'TYRE', -8, 1);
    c.font = `900 17px ${EN}`; c.fillStyle = o.final ? '#2e8b57' : NAV; c.textAlign = 'center'; c.fillText(fmt(kmOf(i, d)), 0, 20);
    if (zz) { c.font = `900 13px ${EN}`; c.fillStyle = '#3a6ad0'; c.textAlign = 'center'; c.fillText('Z', -26 + Math.sin(t * 3) * 2, -22 - ((t * 0.8) % 1) * 6); c.fillText('ZZ', -14, -28); }
    if (o.rests) { const n = Math.min(1, o.rests[i]); if (n > 0) { circ(c, 40, -26, 11); c.fillStyle = GOLD; c.fill(); c.lineWidth = 1.5; c.strokeStyle = NAV; c.stroke(); c.font = `900 10px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.fillText('1×', 40, -25.5); } }
    c.restore();
  }
}
// the 5 tyres lined up (f2)
function lineup(c, t, k5, k4) {
  for (let i = 0; i < 5; i++) {
    const p = seg(k5, i * 0.12, i * 0.12 + 0.4); if (p <= 0) continue; const x = 270 + (i - 2) * 92, y = 330;
    c.save(); c.translate(x, y); const s = ease.back(clamp(p)) * (1 + 0.04 * Math.sin(t * 5 + i)); c.scale(s, s);
    if (k4 > 0) { glow(c, 0, 0, 56, i < 4 ? '#7CFC9A' : GOLD, 0.5 * k4); }
    circ(c, 0, 0, 34); c.fillStyle = '#262626'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#111'; c.stroke();
    for (let j = 0; j < 12; j++) { const a = j * Math.PI / 6; c.fillStyle = '#3a3a3a'; c.fillRect(Math.cos(a) * 28 - 2, Math.sin(a) * 28 - 2, 4, 4); }
    circ(c, 0, 0, 15); c.fillStyle = '#c8c8c8'; c.fill(); c.font = `900 15px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(i === 4 ? 'T5' : 'T' + (i + 1), 0, 1);
    c.restore();
  }
}
// the top view (ans1): 4 tyres on the road, 1 resting
function topView(c, t, k) {
  if (k <= 0) return; c.save(); c.translate(W / 2, 360); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 4; c.shadowBlur = 8; rr(c, -200, -92, 400, 184, 14); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#4a4a52'; c.fillRect(-190, -70, 380, 140); c.fillStyle = '#f4f1e8'; for (let i = 0; i < 7; i++) c.fillRect(-190 + ((i * 60 - t * 160) % 420 + 420) % 420, -1.5, 28, 3);
  for (const [x, y] of [[-70, -54], [60, -54], [-70, 54], [60, 54]]) { glow(c, x, y, 30, '#7CFC9A', 0.7); rr(c, x - 18, y - 9, 36, 18, 5); c.fillStyle = '#262626'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#7CFC9A'; c.stroke(); }
  cel(c, () => rr(c, -110, -48, 220, 96, 22), '#f6c419', '#d9a50e', [0, 3], 2);
  rr(c, -28, -40, 70, 80, 10); c.fillStyle = '#bfe6ef'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#2a3a40'; c.stroke();
  circ(c, -130, 0, 20); c.fillStyle = '#262626'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#7a8aa8'; c.stroke();
  c.font = `900 14px ${EN}`; c.fillStyle = '#3a6ad0'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ZZZ', -130, -32 - Math.sin(t * 3) * 2);
  c.restore();
}

// ---------------------------------------------------------------- the timeline
function times(L) {
  const T = s3Times(L, LINES), { A, B, Wd } = T;
  T.honk = Wd('hero', 'टैक्सी', 0.7) - 0.1; T.pappu = Wd('hero', 'पप्पू', 0.15) - 0.05;
  T.stone = Wd('f1', 'बीस', 0.4) - 0.1;
  T.step = Wd('f2', 'स्टेपनी', 0.35) - 0.1; T.eq = Wd('f2', 'पाँचों', 0.7) - 0.1;
  T.d0 = A('act1') + 0.15; T.d1 = B('act1') + 0.25;                     // drive 1 (0 → 4,000)
  T.sw = A('act2') + 0.1; T.swEnd = Wd('act2', 'ऐसे', 0.6) - 0.1;          // the swap at the dhaba
  T.e0 = T.swEnd; T.e1 = B('act2') + 0.1;                                // drive 2 (4,000 → 8,000)
  T.ff0 = A('ans2') + 0.05; T.ff1 = B('ans2') - 0.1;                     // fast forward (0 → 20,000)
  T.minus = A('ans3'); T.jw = Wd('ans3', 'जवाब', 0.5) - 0.05;
  T.off = A('outro') + 0.6;
  return T;
}
const SC1 = 1300, SC2 = 1300, SC3 = 4200;   // scroll (world px) of each drive
function state(t, T) {
  const { A, B } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const o = { wink: false, thumb: false, lights: 0, bump: 0, spare: true, loose: 0, rearX: -25, rearDy: 0, taxiX: TX, stone: 0, stoneX: 0 };
  const s1 = SC1 * k(T.d0, T.d1), s2 = SC2 * k(T.e0, T.e1), s3 = SC3 * k(T.ff0, T.ff1);
  o.scroll = s1 + s2 + s3 + (t > T.off ? 0 : 0);
  o.dhabaX = SC1 + TX + 52;
  o.stoneX = TX + 70; o.stone = seg(t, T.stone, T.stone + 0.4) * (1 - seg(t, A('f2'), A('f2') + 0.3));
  const moving = (t > T.d0 && t < T.d1) || (t > T.e0 && t < T.e1) || (t > T.ff0 && t < T.ff1) || t > T.off;
  o.bump = moving ? Math.sin(t * 40) * 0.5 : 0;
  o.wink = t > T.honk && t < T.honk + 0.8;
  // the odometer: act1 0 → 4,000, act2 4,000 → 8,000; the answer replays 0 → 20,000
  if (t < A('ans1') - 0.2) o.d = 4000 * k(T.d0, T.d1) + 4000 * k(T.e0, T.e1);
  else o.d = 20000 * k(T.ff0, T.ff1);
  o.rest = REST[Math.max(0, Math.min(4, Math.ceil(o.d / 4000 - 1e-6) - 1))];
  if (t >= T.sw + 0.9 && t < A('ans1') - 0.2) o.rest = Math.max(o.rest, 0) === 4 ? 0 : o.rest;
  if (o.d >= 19999) o.rest = -1;
  // the swap: the rear wheel rolls off, the spare drops into its place
  if (t >= T.sw && t < T.swEnd) { const u = seg(t, T.sw, T.swEnd); o.loose = seg(u, 0, 0.5); o.rearDy = u < 0.5 ? 0 : 0; o.rearX = u < 0.45 ? -25 - 30 * seg(u, 0, 0.3) * 0 : -25; o.spare = u < 0.45;
    o.rearCol = u > 0.45 && u < 0.9 ? GOLD : null; o.rearDy = u < 0.45 ? 0 : -14 * (1 - seg(u, 0.45, 0.7)); }
  // day/night: one full cycle during drive 1, fast flicker during the fast forward, night in the outro
  o.night = Math.pow(Math.sin(Math.PI * seg(t, T.d0, T.d1)), 2) * 0.85 + 0.45 * Math.pow(Math.sin(Math.PI * 5 * seg(t, T.ff0, T.ff1)), 2) + seg(t, A('outro') - 0.2, A('outro') + 0.7);
  o.night = clamp(o.night); o.lights = clamp((o.night - 0.3) * 2);
  o.thumb = t >= T.jw && t < A('win');
  if (t > T.off) o.taxiX = TX + 420 * ease.in(seg(t, T.off, T.off + 2.6));
  return o;
}
function camAt(t, T, st) {
  const { A, B } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const TAXI = { x: 270, y: 640, z: 2.6 }, HERO = { x: 276, y: 650, z: 3.4 }, STONE = { x: 300, y: 648, z: 3.0 }, F2 = { x: 270, y: 610, z: 2.1 }, DRIVE = { x: 262, y: 632, z: 2.3 };
  const DIVE = { x: 270, y: 630, z: 3.0 }, ANS = { x: 270, y: 610, z: 2.0 };
  let cm;
  if (t < A('hero') - 0.1) cm = WIDE;
  else if (t < A('f1') - 0.1) cm = mixCam(WIDE, HERO, k(A('hero') - 0.1, A('hero') + 0.6));
  else if (t < A('f2') - 0.1) cm = mixCam(HERO, STONE, k(A('f1') - 0.1, A('f1') + 0.5));
  else if (t < A('act1') - 0.1) cm = mixCam(STONE, F2, k(A('f2') - 0.1, A('f2') + 0.5));
  else if (t < A('q') - 0.1) cm = mixCam(F2, DRIVE, k(A('act1') - 0.1, A('act1') + 0.5));
  else if (t < T.td) cm = mixCam(DRIVE, WIDE, k(A('q') - 0.1, A('q') + 0.7));
  else if (t < A('cmt') - 0.1) cm = mixCam(WIDE, DIVE, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(DIVE, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < A('outro') - 0.1) cm = mixCam(WIDE, ANS, k(A('ans1') - 0.15, A('ans1') + 0.45));
  else cm = mixCam(ANS, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}
function speedLines(c, t, k) {
  if (k <= 0) return; c.save(); c.strokeStyle = `rgba(255,255,255,${0.45 * k})`; c.lineCap = 'round';
  for (let i = 0; i < 16; i++) { const r = rng(i * 13 + 3), y = 420 + r() * 480, len = 60 + r() * 100, sp = 1500 * (0.6 + r() * 0.7), x = W + 100 - ((r() * (W + 200) + t * sp) % (W + 200));
    c.lineWidth = 1.5 + r() * 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + len, y); c.stroke(); }
  c.restore();
}

// ---------------------------------------------------------------- the one scene
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T, st);
  inWorld(c, cm, () => world(c, t, cm, T, st));
  tint(c, '#24347a', 0.78 * st.night); stars(c, t, st.night, toS(cm, 0, 520)[1]);
  if (st.lights > 0) { const [x, y] = toS(cm, st.taxiX + 62, RY - 20); glow(c, x, y, 90 * cm.z, '#fff1b0', 0.55 * st.lights); }
  speedLines(c, t, seg(t, T.ff0 + 0.2, T.ff0 + 0.5) * (1 - seg(t, T.ff1 - 0.2, T.ff1)));
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.jw, 0.35);
  const ats = (x, y) => toS(cm, x, y), hk = hudK(t, T);
  // HUD: odometer + chips
  flipC(c, W / 2, 205, 'ODOMETER KM', pad5(Math.floor(st.d + 1e-6)), hk, { col: st.d >= 19999 ? '#7CFC9A' : '#ffffff' });
  const rests = t >= A('ans2') ? [0, 1, 2, 3, 4].map(i => { const kidx = REST.indexOf(i); return st.d >= kidx * 4000 + 2000 ? 1 : 0; }) : null;
  chips(c, t, st.d, t < A('listen') ? -1 : st.rest, hk * (t >= A('ans1') && t < A('ans2') - 0.1 ? 1 - seg(t, A('ans1') - 0.2, A('ans1') + 0.1) : 1), { rests, final: st.d >= 19999 });
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  { const [x, y] = ats(st.taxiX + 10, RY - 60); tag(c, x, y - 30, 'PAPPU DRIVER', KK(t, T.pappu, A('f1')), { kind: 'white', cols: ['#c62828'], size: 24 });
    tag(c, x + 90, y + 30, 'POM POM!', seg(t, T.honk, T.honk + 0.15) * (1 - seg(t, T.honk + 0.7, T.honk + 0.85)), { kind: 'tape', size: 18, rot: -0.12 }); }
  topTag(c, ['TRIP:', '20,000 KM'], KK(t, A('f1'), A('f2')), { kind: 'tape', size: 30 });
  topTag(c, ['4 TYRE', '+ 1 STEPNEY'], KK(t, A('f2'), T.eq), { size: 28 });
  topTag(c, ['PAANCHON TYRE', 'BARABAR GHISEIN'], KK(t, T.eq, A('listen')), { kind: 'tape', size: 26 });
  lineup(c, t, seg(t, A('f2') + 0.1, T.step + 0.5) * (1 - seg(t, A('listen') - 0.2, A('listen'))), seg(t, T.eq, T.eq + 0.3));
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, 'PEHLE 4,000 KM', KK(t, A('act1'), A('act2')), { kind: 'tape', size: 30 });
  topTag(c, ['DHABE PE:', 'STEPNEY ANDAR!'], KK(t, A('act2'), T.swEnd), { kind: 'green', size: 26 });
  topTag(c, 'HAR 4,000 PE BADLO', KK(t, T.swEnd, A('q')), { kind: 'tape', size: 28 });
  // the question
  topTag(c, ['20,000 KM KE BAAD', 'HAR TYRE KITNA CHALA?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 24 });
  { const qk = seg(t, A('q') + 0.5, A('q') + 1.1) * (1 - seg(t, T.td, T.td + 0.15)), [x, y] = ats(st.taxiX, RY - 60), qs = clamp(8 + 4 * cm.z, 13, 24); qMarks(c, t, x, y - qs * 0.4, qk, qs); }
  s3Overlay(c, t, T, { opts: ['A) 20,000', 'B) 16,000', 'C) 5,000', 'D) 4,000'], winner: WINNER });
  // the answer
  topTag(c, 'HAR WAQT SIRF 4!', KK(t, A('ans1'), A('ans2')), { kind: 'green', size: 30 });
  topView(c, t, seg(t, A('ans1') + 0.2, A('ans1') + 0.6) * (1 - seg(t, A('ans2') - 0.2, A('ans2'))));
  chip(c, t, 'FAST FORWARD ▸▸', seg(t, T.ff0, T.ff0 + 0.2) * (1 - seg(t, T.ff1, T.ff1 + 0.2)), 376);
  topTag(c, ['HAR TYRE:', '1 BAAR AARAAM'], KK(t, A('ans2'), A('ans3')), { kind: 'tape', size: 26 });
  topTag(c, '20,000 − 4,000 = 16,000', KK(t, A('ans3'), A('win')), { kind: 'green', size: 26 });
  answerTag(c, t, T, ['ANSWER:', 'B) 16,000 KM'], T.jw, 400);
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const atL = (s, id) => s.lines[K[id]].a, TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-18-taxi', bg: '#59b4f0', cover: 0.3,
  ambience: tl => [{ type: 'wind', from: 0, to: tl.total, gain: 0.18 }, { type: 'birds', from: 0, to: tl.total, gain: 0.5 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES,
    sfx: [
      ...s3Sfx(K, TS),
      [s => TS(s).honk, 'vibrate', { n: 2, gap: 0.22, len: 0.16 }], [s => TS(s).honk, 'knock', { f: 420, gain: 0.25 }], [s => TS(s).honk + 0.22, 'knock', { f: 420, gain: 0.25 }],
      [s => TS(s).stone, 'pop', { f: 560, gain: 0.3 }],
      ...[0, 1, 2, 3, 4].map(i => [s => atL(s, 'f2') + 0.1 + i * 0.12 * (TS(s).step + 0.5 - atL(s, 'f2') - 0.1), 'pop', { f: 300 + i * 60, gain: 0.25 }]),
      [s => TS(s).eq, 'sparkle', { gain: 0.5 }],
      [s => TS(s).d0, 'drone', { dur: 3.4, gain: 0.05 }], [s => TS(s).d0, 'whoosh', { dur: 1.2, f: 200, f2: 900, gain: 0.15 }], [s => TS(s).d0, 'tick', { n: 12, gap: 0.25, gain: 0.18 }],
      [s => TS(s).sw, 'clank', { n: 3, gap: 0.35 }], [s => TS(s).sw + 0.5, 'thud', { gain: 0.35 }],
      [s => TS(s).e0, 'drone', { dur: 2.2, gain: 0.05 }], [s => TS(s).e0, 'tick', { n: 8, gap: 0.25, gain: 0.18 }],
      [s => TS(s).ff0, 'riser', { dur: 2.6, gain: 0.2 }], [s => TS(s).ff0, 'tick', { n: 20, gap: 0.12, gain: 0.2 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }],
      [s => TS(s).off, 'whoosh', { dur: 1.4, f: 250, f2: 900, gain: 0.18 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
