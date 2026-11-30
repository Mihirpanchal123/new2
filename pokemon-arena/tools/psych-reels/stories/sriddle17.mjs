// आइंस्टीन वाली पहाड़ी: "एक मौका" Season 3 #17 (scripts/riddles-ek-mauka-s3.md), the newww.mp4 flow (shared parts: s3kit.mjs).
// Riddle (Wertheimer → Einstein, 1934; the accounts are second-hand, hence "कहते हैं"): a temple road, 1 km up and 1 km
// down. Chacha's old car climbs at only 15 km/h. How fast must it come down so the whole trip averages 30 km/h?
// Trap: 45. Answer: D) impossible. 2 km at 30 km/h = 4 minutes in all; the climb alone (1 km at 15 km/h) took 4 minutes.
// One location: a hill with a hairpin road up the left, the temple on top, the road down the right. The HUD (a
// speedometer + a clock) is the honest clue: the clock shows 4:00 at the top.
// Make it:  node make.mjs --reel=riddle17
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, qMarks, KK, tint, stars, floatTag,
  tag, topTag, flipC, redStamp, confetti, NAV, GOLD, EN, PAPER } from '../s3kit.mjs';

const WINNER = WINNERS[17];
// ---------------------------------------------------------------- the script
const { LINES, K } = s3Lines({
  winner: WINNER,
  setup: [
    { id: 'f1', text: 'मंदिर तक पहाड़ी रास्ता— एक किलोमीटर चढ़ाई, और एक किलोमीटर उतराई।', gap: 0.2 },
    { id: 'hero', text: 'और ये है चाचा की खटारा गाड़ी!', gap: 0.2 },
    { id: 'f2', text: 'चाचा की शर्त— पूरे सफ़र की औसत स्पीड, तीस होनी चाहिए।', gap: 0.2 },
  ],
  act: [
    { id: 'act1', text: 'पर खटारा, चढ़ाई पर बस पंद्रह की स्पीड से चढ़ पाई…', gap: 2.0 },   // the climb finishes in this gap
    { id: 'act2', text: 'और अब, चोटी पर पहुँच गई। उतराई बाक़ी है।', gap: 0.2 },
  ],
  q: { id: 'q', text: 'तो बताओ, नीचे कितनी स्पीड से उतरें, कि औसत तीस हो जाए?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— पैंतालीस। बी— साठ। सी— तीस। डी— नामुमकिन।', gap: 0.2, wordTimes: [0.04, 0.61, 1.43, 2.01, 2.8, 3.51, 4.27, 4.96] },
  twist: { id: 'twist', text: 'पर जल्दी मत करना… कहते हैं, उन्नीस सौ चौंतीस में ये सवाल आइंस्टीन को भेजा गया था— और पहली बार में वो भी फँस गए!', gap: 0.15 },
  ans: [
    { id: 'ans1', text: 'सोचो— तीस की स्पीड से, दो किलोमीटर में कितना टाइम लगता है? सिर्फ़ चार मिनट।', gap: 0.15 },
    { id: 'ans2', text: 'और खटारा ने, सिर्फ़ चढ़ाई में ही, पूरे चार मिनट लगा दिए।', gap: 0.15 },
    { id: 'ans3', text: 'उतरने के लिए बचा— ज़ीरो सेकंड! रॉकेट भी नहीं कर सकता… जवाब है डी— नामुमकिन!', gap: 0.1 },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the world: the hill (z = 1 is the wide shot)
const UP = [[70, 820], [235, 760], [100, 680], [230, 600], [120, 520], [240, 450], [150, 385], [255, 330]];
const DN = UP.map(([x, y]) => [540 - x, y]).reverse();
function path(P) { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { P, L, len: L[L.length - 1] }; }
const PU = path(UP), PD = path(DN);
// a point on a path at u (0..1): position + direction
function at(pa, u) {
  const d = clamp(u) * pa.len; let i = 1; while (i < pa.L.length - 1 && pa.L[i] < d) i++;
  const [ax, ay] = pa.P[i - 1], [bx, by] = pa.P[i], k = (d - pa.L[i - 1]) / (pa.L[i] - pa.L[i - 1] || 1);
  return { x: lerp(ax, bx, k), y: lerp(ay, by, k), dx: bx - ax, dy: by - ay };
}
const WIDE = { x: 270, y: 480, z: 1 };
const TOP = { x: 270, y: 312 };
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// ---------------------------------------------------------------- Chacha's khatara (side view, facing +x, wheels on y = 0)
function car(c, t, o = {}) {
  const sh = o.shake || 0, bob = Math.sin(t * 31) * 0.5 * sh, lw = 1.3, col = '#4f9a94';
  c.save(); c.translate(0, bob);
  ell(c, 0, 0.5, 21, 2.2); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fill();
  // the roof rack + bundle
  c.fillStyle = '#5a4030'; c.fillRect(-9, -27, 17, 1.6);
  cel(c, () => rr(c, -8, -33, 14, 6, 2.5), '#c9a36a', '#a07a44', [0, 1], 1);
  c.strokeStyle = '#7a3a2a'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(-4, -33); c.lineTo(-4, -27); c.moveTo(2, -33); c.lineTo(2, -27); c.stroke();
  // the cabin + body
  cel(c, () => { c.beginPath(); c.moveTo(-13, -14); c.lineTo(-10, -25); c.quadraticCurveTo(0, -27, 9, -25); c.lineTo(14, -14); c.closePath(); }, col, S(col, 0.3), [-1, 1], lw);
  for (const [a, b] of [[-10.5, -1.5], [0.5, 10.5]]) { c.beginPath(); c.moveTo(a, -15); c.lineTo(a + (a < 0 ? 2.2 : 0), -23.5); c.lineTo(b - (b > 5 ? 2.5 : 0), -23.5); c.lineTo(b + (b > 5 ? 1.5 : 0), -15); c.closePath(); c.fillStyle = '#bfe6ef'; c.fill(); c.lineWidth = 0.9; c.strokeStyle = '#2a3a40'; c.stroke(); }
  // Chacha in the front window
  chacha(c, t, o);
  cel(c, () => rr(c, -21, -15, 43, 11, 4), col, S(col, 0.3), [-1, 1.5], lw);
  c.fillStyle = 'rgba(120,70,40,0.55)'; ell(c, -14, -8, 3, 1.8); c.fill(); ell(c, 8, -6, 2.2, 1.2); c.fill();   // rust
  c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(-3, -13); c.quadraticCurveTo(-1, -9, -4, -6); c.stroke();      // the dent
  c.fillStyle = '#d8d8d8'; c.fillRect(-22, -7, 3, 3); c.fillRect(20, -7, 3, 3);                                                               // bumpers
  circ(c, 20, -11, 1.8); c.fillStyle = '#ffe9a0'; c.fill(); c.fillStyle = '#e53935'; c.fillRect(-21.5, -12, 1.6, 2.5);
  c.fillStyle = '#6a6a6a'; c.fillRect(-25, -5, 4, 1.6);                                                                                         // the exhaust
  // wheels
  for (const wx of [-12, 12]) { cel(c, () => circ(c, wx, -4.5, 4.6), '#2a2a2a', '#151515', [0, 0], lw); circ(c, wx, -4.5, 2); c.fillStyle = '#b0b0b0'; c.fill();
    const a = (o.roll || 0) / 4.6; c.strokeStyle = '#6a6a6a'; c.lineWidth = 0.7; c.beginPath(); c.moveTo(wx + Math.cos(a) * 3.8, -4.5 + Math.sin(a) * 3.8); c.lineTo(wx - Math.cos(a) * 3.8, -4.5 - Math.sin(a) * 3.8); c.stroke(); }
  c.restore();
}
function chacha(c, t, o) {
  const hx = 6, hy = -19.5, f = o.face || 'calm', sk = '#c98c62';
  if (o.finger) { c.strokeStyle = sk; c.lineWidth = 2.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(11, -15); c.lineTo(14, -24); c.stroke(); c.lineWidth = 1.2; c.beginPath(); c.moveTo(14, -24); c.lineTo(14.5, -28.5); c.stroke(); }
  c.save(); c.translate(hx, hy); if (f === 'faint') c.rotate(0.5);
  cel(c, () => circ(c, 0, 0, 4.4), sk, S(sk, 0.2), [-0.6, 0.6], 0.9);
  cel(c, () => { c.beginPath(); c.moveTo(-4.2, -2); c.lineTo(-3.4, -6); c.lineTo(3.4, -6); c.lineTo(4.2, -2); c.closePath(); }, '#f4f1e8', '#d8d2c2', [0, 0.5], 0.8);   // the cap
  c.strokeStyle = '#1f1a2b'; c.lineWidth = 0.7;
  if (f === 'faint') { for (const ex of [0.2, 2.8]) { c.beginPath(); c.moveTo(ex - 0.9, -0.9); c.lineTo(ex + 0.9, 0.9); c.moveTo(ex + 0.9, -0.9); c.lineTo(ex - 0.9, 0.9); c.stroke(); } }
  else { for (const ex of [0.2, 2.8]) { circ(c, ex, -0.4, f === 'shock' ? 0.9 : 0.6); c.fillStyle = '#1f1a2b'; c.fill(); }
    c.beginPath(); c.moveTo(-0.6, -1.8 + (f === 'stern' ? 0.5 : 0)); c.lineTo(1, -1.5); c.moveTo(2, -1.5); c.lineTo(3.6, -1.8 + (f === 'stern' ? 0.5 : 0)); c.stroke(); }
  c.fillStyle = '#e8e4dc'; ell(c, 1.6, 1.8, 2.6, 0.9); c.fill();   // the moustache
  circ(c, 4.4, 0.4, 0.9); c.fillStyle = S(sk, 0.25); c.fill();
  c.restore();
}
// smoke puffs behind the car: pos(t) gives the exhaust position in the world at any time
function smoke(c, t, pos, k = 1, big = 0) {
  if (k <= 0) return;
  for (let i = 0; i < 9; i++) { const age = ((t * (1.6 + big) + i / 9) % 1), p = pos(t - age * 0.6), r = (2 + age * (7 + big * 10)) * (1 + big * 0.5);
    c.save(); c.globalAlpha = k * (1 - age) * 0.7; circ(c, p.x - age * 4 + Math.sin(i) * 2, p.y - age * (16 + big * 20), r); c.fillStyle = big ? '#6a6a6a' : '#cfcfcf'; c.fill(); c.restore(); }
}

// ---------------------------------------------------------------- the set
function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,0.9)'; for (const [dx, dy, r] of [[-14, 2, 10], [0, -4, 13], [15, 2, 9], [5, 5, 10]]) { circ(c, x + dx * s, y + dy * s, r * s); c.fill(); } }
function tree(c, x, y, s) {
  cel(c, () => rr(c, x - 2.5 * s, y - 12 * s, 5 * s, 12 * s, 2), '#7a4a2b', '#5a321c', [1, 0], 1.4);
  cel(c, () => { c.beginPath(); circ(c, x - 7 * s, y - 16 * s, 8 * s); circ(c, x + 7 * s, y - 16 * s, 8 * s); circ(c, x, y - 25 * s, 10 * s); }, '#3f9a4a', '#2c7a38', [2, 2], 1.4);
}
function roadStroke(c, P, w, col) { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath(); P.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); }
// a partial path (0..u) for the lit-up roads
function roadPart(c, pa, u, w, col) { if (u <= 0) return; const pts = []; for (let i = 0; i < pa.P.length; i++) { if (pa.L[i] / pa.len <= u) pts.push(pa.P[i]); else break; } const e = at(pa, u); pts.push([e.x, e.y]); roadStroke(c, pts, w, col); }
function temple(c, t, lit) {
  cel(c, () => rr(c, 236, 318, 68, 10, 2), '#d8cbb0', '#b8a888', [0, 2], 1.6);
  cel(c, () => rr(c, 246, 280, 48, 40, 2), '#f6ead2', '#d9c9a8', [3, 0], 1.6);
  cel(c, () => { c.beginPath(); c.moveTo(244, 282); c.quadraticCurveTo(250, 250, 270, 226); c.quadraticCurveTo(290, 250, 296, 282); c.closePath(); }, '#f2a33a', '#d0802a', [3, 0], 1.6);
  for (let i = 0; i < 4; i++) { c.strokeStyle = 'rgba(120,60,10,0.4)'; c.lineWidth = 1; c.beginPath(); c.moveTo(250 + i * 2, 276 - i * 12); c.lineTo(290 - i * 2, 276 - i * 12); c.stroke(); }
  cel(c, () => circ(c, 270, 223, 4), GOLD, '#c99a20', [0, 1], 1.2);
  c.strokeStyle = '#5a3a2a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(270, 220); c.lineTo(270, 196); c.stroke();
  const fl = Math.sin(t * 5) * 2; cel(c, () => { c.beginPath(); c.moveTo(270, 197); c.quadraticCurveTo(281, 199 + fl, 290, 203 + fl); c.quadraticCurveTo(280, 206, 270, 210); c.closePath(); }, '#ff7a1a', '#d85a10', [0, 1], 1.1);
  cel(c, () => rr(c, 262, 296, 16, 24, 7), '#7a3a2a', '#5a2a1a', [0, 0], 1.4);
  if (lit > 0) { glow(c, 270, 300, 60, '#ffd27a', 0.7 * lit); for (const x of [242, 298]) { circ(c, x, 314, 2); c.fillStyle = `rgba(255,220,120,${lit})`; c.fill(); glow(c, x, 314, 12, '#ffcf6a', lit); } }
}
function world(c, t, cm, T, st) {
  const v = view(cm), sun = st.sunset, night = st.night;
  // sky: afternoon → sunset
  const top = sun > 0 ? '#e88a5a' : '#6cb8ea', top2 = '#5aaee6';
  c.fillStyle = lin(c, 0, -200, 0, 640, [[0, sun > 0 ? mixC('#5aaee6', '#d96a4a', sun) : top2], [1, sun > 0 ? mixC('#cfeeff', '#ffd08a', sun) : '#cfeeff']]); c.fillRect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0);
  const sy = lerp(120, 300, sun); glow(c, 430, sy, 120, sun > 0 ? '#ffb060' : '#fff6c0', 0.6); circ(c, 430, sy, 22); c.fillStyle = mixC('#fff2b0', '#ff9a50', sun); c.fill();
  [[60, 120, 1], [400, 70, 0.8], [520, 150, 0.9], [-40, 60, 0.7]].forEach(([x, y, s], i) => cloud(c, ((x + t * (3 + i)) % 700) - 80, y, s));
  // far hills
  c.fillStyle = '#7fb6a0'; c.beginPath(); c.moveTo(-200, 700); c.quadraticCurveTo(-40, 380, 120, 520); c.quadraticCurveTo(230, 440, 330, 520); c.quadraticCurveTo(470, 360, 740, 700); c.closePath(); c.fill();
  // the hill
  cel(c, () => { c.beginPath(); c.moveTo(-200, 900); c.bezierCurveTo(60, 820, 170, 300, 270, 300); c.bezierCurveTo(370, 300, 480, 820, 740, 900); c.lineTo(740, 1200); c.lineTo(-200, 1200); c.closePath(); }, '#6fbf5a', '#57a547', [4, 0], 2.2);
  c.fillStyle = 'rgba(0,0,0,0.05)'; for (let i = 0; i < 26; i++) { const r = rng(i * 13 + 5), x = r() * 540, y = 380 + r() * 460; ell(c, x, y, 14 + r() * 20, 4); c.fill(); }
  // ground at the foot, a few huts
  c.fillStyle = '#8cc56a'; c.fillRect(v.x0, 840, v.x1 - v.x0, v.y1 - 840);
  for (const [x, col] of [[20, '#e8b06a'], [520, '#d98a6a']]) { cel(c, () => rr(c, x - 18, 836, 36, 26, 2), col, S(col, 0.3), [2, 0], 1.6); cel(c, () => poly(c, [[x - 24, 838], [x, 818], [x + 24, 838]]), '#9a5a3a', '#7a4028', [2, 0], 1.6); }
  // trees
  [[30, 740, 1.1], [52, 600, 1], [170, 820, 1], [372, 820, 1], [488, 600, 1], [510, 740, 1.1], [110, 860, 0.9], [430, 860, 0.9], [-20, 820, 1.3], [560, 820, 1.3]].forEach(([x, y, s]) => tree(c, x, y, s));
  // the roads (lit up during f1: orange up, blue down)
  for (const pa of [PU, PD]) { roadStroke(c, pa.P, 15, '#6b5a4a'); roadStroke(c, pa.P, 12, '#8a7a68'); }
  roadPart(c, PU, st.litU, 12, 'rgba(255,150,40,0.85)'); roadPart(c, PD, st.litD, 12, 'rgba(60,160,255,0.85)');
  for (const pa of [PU, PD]) { c.save(); c.setLineDash([4, 5]); roadStroke(c, pa.P, 1, 'rgba(255,255,255,0.75)'); c.restore(); }
  temple(c, t, st.tlit);
  // the car + its smoke
  const pos = st.carPos; smoke(c, t, tt => { const p = st.exAt(tt); return p; }, st.smoke, st.bigSmoke);
  c.save(); c.translate(pos.x, pos.y); if (pos.dx < 0) { c.scale(-1, 1); c.rotate(Math.atan2(pos.dy, -pos.dx) * 0.85); } else c.rotate(Math.atan2(pos.dy, pos.dx) * 0.85);
  c.scale(1.05, 1.05); car(c, t, { shake: st.shake, face: st.face, finger: st.finger, roll: st.roll }); c.restore();
  // the rocket gag (the answer)
  if (st.rocket > 0 && st.rocket < 1) { const u = ease.in(st.rocket), p = at(PD, u); c.save(); c.translate(p.x, p.y - 14); c.rotate(Math.atan2(p.dy, p.dx));
    for (let i = 0; i < 6; i++) { circ(c, -14 - i * 5, Math.sin(t * 40 + i) * 1.5, 3 + i); c.fillStyle = `rgba(255,${160 - i * 20},40,${0.8 - i * 0.12})`; c.fill(); }
    cel(c, () => { c.beginPath(); c.moveTo(-12, -4); c.lineTo(6, -4); c.quadraticCurveTo(14, 0, 6, 4); c.lineTo(-12, 4); c.closePath(); }, '#e8e8e8', '#b8b8b8', [0, 1], 1);
    c.fillStyle = '#e53935'; poly(c, [[-12, -4], [-16, -8], [-8, -4]]); c.fill(); poly(c, [[-12, 4], [-16, 8], [-8, 4]]); c.fill(); c.restore(); }
}
function mixC(a, b, k) { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), ch = s => Math.round(lerp((pa >> s) & 255, (pb >> s) & 255, clamp(k))); return `rgb(${ch(16)},${ch(8)},${ch(0)})`; }

// ---------------------------------------------------------------- HUD: the speedometer
function gauge(c, x, y, v, k) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 4; c.shadowBlur = 7; rr(c, -70, -36, 140, 72, 10); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
  c.beginPath(); c.arc(-22, 18, 40, Math.PI, 0); c.closePath(); c.fillStyle = '#151515'; c.fill();
  for (let i = 0; i <= 6; i++) { const a = Math.PI + (i / 6) * Math.PI; c.strokeStyle = i === 3 ? '#ff6b5e' : '#ffffff'; c.lineWidth = 2; c.beginPath(); c.moveTo(-22 + Math.cos(a) * 31, 18 + Math.sin(a) * 31); c.lineTo(-22 + Math.cos(a) * 37, 18 + Math.sin(a) * 37); c.stroke(); }
  const a = Math.PI + clamp(v / 60) * Math.PI; c.strokeStyle = '#f7c93b'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(-22, 18); c.lineTo(-22 + Math.cos(a) * 30, 18 + Math.sin(a) * 30); c.stroke();
  circ(c, -22, 18, 4); c.fillStyle = '#f7c93b'; c.fill();
  c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `900 30px ${EN}`; c.fillText(String(Math.round(v)).padStart(2, '0'), 40, -4); c.font = `900 12px ${EN}`; c.fillText('KM/H', 40, 20);
  c.restore();
}
// the time budget (the answer): a bar that drains
function budget(c, t, x, y, frac, k, flashEmpty) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 4; c.shadowBlur = 8; rr(c, -190, -40, 380, 80, 12); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
  c.font = `900 15px ${EN}`; c.fillStyle = NAV; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('TIME BUDGET (POORA SAFAR)', -172, -22);
  rr(c, -172, -6, 344, 32, 8); c.fillStyle = '#2a2a2a'; c.fill();
  if (frac > 0.002) { rr(c, -172, -6, 344 * frac, 32, 8); c.fillStyle = frac > 0.3 ? '#2e8b57' : '#e0a020'; c.fill(); }
  const sec = 240 * frac, empty = frac <= 0.002;
  c.font = `900 22px ${EN}`; c.textAlign = 'center'; c.fillStyle = empty ? (flashEmpty && Math.floor(t * 4) % 2 ? '#ff5a4a' : '#ffffff') : '#ffffff'; c.fillText(empty ? '0:00 BACHA!' : mmss(sec), 0, 11);
  c.restore();
}
// the twist: a generic cartoon scientist (silhouette, no likeness) scratching his head
function scientist(c, t, k) {
  if (k <= 0) return; c.save(); c.translate(W / 2, 640); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  circ(c, 0, -10, 130); c.fillStyle = 'rgba(241,229,200,0.94)'; c.fill(); c.lineWidth = 4; c.strokeStyle = NAV; c.stroke();
  c.fillStyle = '#26324f';
  c.beginPath(); c.moveTo(-62, 110); c.quadraticCurveTo(-60, 20, -30, 8); c.lineTo(30, 8); c.quadraticCurveTo(60, 20, 62, 110); c.closePath(); c.fill();   // the coat
  circ(c, 0, -34, 34); c.fill();                                                                                                                          // the head
  for (let i = 0; i < 11; i++) { const a = Math.PI * (0.95 + i * 0.11), r = 40 + (i % 2) * 10 + Math.sin(t * 6 + i) * 2; c.beginPath(); c.moveTo(Math.cos(a - 0.12) * 26, -38 + Math.sin(a - 0.12) * 26); c.lineTo(Math.cos(a) * r, -38 + Math.sin(a) * r); c.lineTo(Math.cos(a + 0.12) * 26, -38 + Math.sin(a + 0.12) * 26); c.fill(); }   // wild hair
  const sc = Math.sin(t * 14) * 4; c.lineWidth = 15; c.lineCap = 'round'; c.strokeStyle = '#26324f'; c.beginPath(); c.moveTo(40, 26); c.lineTo(58, -18); c.lineTo(30 + sc, -62); c.stroke();   // the arm
  c.font = `900 40px ${EN}`; c.fillStyle = '#c62828'; c.textAlign = 'center'; c.textBaseline = 'middle';
  [[-82, -70], [-100, -10], [82, -96]].forEach(([x, y], i) => { const b = Math.sin(t * 4 + i) * 4; c.fillText('?', x, y + b); });
  c.restore();
}

// ---------------------------------------------------------------- the timeline
function times(L) {
  const T = s3Times(L, LINES), { A, B, Wd } = T;
  T.td = Wd('twist', 'कहते', 0.22) - 0.2; T.miss = Wd('twist', 'फँस', 0.85) - 0.35; T.ein = Wd('twist', 'आइंस्टीन', 0.5) - 0.1;
  T.up = Wd('f1', 'चढ़ाई', 0.45) - 0.1; T.dn = Wd('f1', 'उतराई', 0.85) - 0.1;
  T.bang = Wd('hero', 'खटारा', 0.6); T.avg = Wd('f2', 'औसत', 0.5) - 0.1;
  T.c0 = A('act1') + 0.35; T.c1 = B('act1') + 1.05;           // the climb
  T.peak = A('act2'); T.dnLook = Wd('act2', 'उतराई', 0.65) - 0.2;
  T.four = Wd('ans1', 'सिर्फ़', 0.8) - 0.05;
  T.r0 = A('ans2') + 0.1; T.r1 = B('ans2') - 0.1;           // the replay of the climb (the budget drains)
  T.zero = A('ans3') + 0.1; T.rk = Wd('ans3', 'रॉकेट', 0.4) - 0.1; T.jw = Wd('ans3', 'जवाब', 0.62) - 0.05;
  return T;
}
function state(t, T) {
  const { A, B } = T, o = { litU: 0, litD: 0, tlit: 0, sunset: 0, night: 0, smoke: 0.7, bigSmoke: 0, shake: 1, face: 'calm', finger: false, roll: 0, rocket: 0 };
  o.litU = seg(t, T.up, T.up + 0.8) * (1 - seg(t, A('hero') + 0.3, A('hero') + 0.7)); o.litD = seg(t, T.dn, T.dn + 0.8) * (1 - seg(t, A('hero') + 0.3, A('hero') + 0.7));
  if (o.litU > 0 && o.litU < 1) o.litU = ease.out(o.litU); if (o.litD > 0 && o.litD < 1) o.litD = ease.out(o.litD);
  // where the car is: u along the climb (1 = the top); the replay in ans2
  const climbU = tt => tt < A('ans1') - 0.15 ? seg(tt, T.c0, T.c1) : seg(tt, T.r0, T.r1);
  const posAt = tt => at(PU, climbU(tt));
  o.u = climbU(t); o.carPos = posAt(t); o.roll = t * (o.u > 0 && o.u < 1 ? 60 : 4);
  o.exAt = tt => { const p = posAt(tt), dir = p.dx < 0 ? -1 : 1; return { x: p.x - dir * 24, y: p.y - 6 }; };
  const moving = o.u > 0 && o.u < 1;
  o.speed = moving ? 15 + Math.sin(t * 9) * 0.4 : 0; o.clock = 240 * o.u;
  if (t < A('listen')) { o.speed = 0; o.clock = 0; }
  if (t >= A('f2') && t < A('listen')) { o.finger = t >= T.avg; o.face = 'stern'; }
  if (t >= T.bang && t < T.bang + 0.6) o.bigSmoke = 0.6;
  o.sunset = seg(t, A('act2') - 0.5, A('act2') + 1.2) * (1 - seg(t, A('ans1') - 0.4, A('ans1'))) + seg(t, A('ans3') - 0.2, A('ans3') + 0.6) * (1 - seg(t, A('outro') - 0.2, A('outro')));
  o.sunset = clamp(o.sunset);
  o.tlit = seg(t, A('outro') - 0.2, A('outro') + 0.6);
  if (t >= T.zero && t < A('win')) { o.face = t >= T.jw - 0.3 ? 'faint' : 'shock'; o.bigSmoke = t >= T.jw - 0.3 ? 1 : 0.3; o.shake = 2; }
  o.rocket = seg(t, T.rk, T.rk + 1.1);
  return o;
}
function camAt(t, T, st) {
  const { A, B } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const p = st.carPos, CAR = { x: p.x, y: p.y - 26, z: 3.0 }, HERO = { x: at(PU, 0).x + 20, y: at(PU, 0).y - 40, z: 3.4 }, CLOSE = { x: at(PU, 0).x + 26, y: at(PU, 0).y - 42, z: 5.5 };
  const PEAK = { x: 270, y: 300, z: 3.0 }, DOWN = { x: 360, y: 560, z: 1.6 }, MID = { x: 270, y: 530, z: 1.15 }, DIVE = { x: 268, y: 236, z: 2.9 }, TOPC = { x: 270, y: 300, z: 2.6 };
  let cm;
  if (t < A('hero') - 0.1) cm = mixCam(WIDE, { x: 270, y: 500, z: 1.08 }, k(A('f1'), B('f1')));
  else if (t < A('f2') - 0.1) cm = mixCam({ x: 270, y: 500, z: 1.08 }, HERO, k(A('hero') - 0.1, A('hero') + 0.6));
  else if (t < A('listen') - 0.1) cm = mixCam(HERO, CLOSE, k(A('f2') - 0.1, A('f2') + 0.5));
  else if (t < A('act2') - 0.2) cm = mixCam(t < T.c0 ? mixCam(CLOSE, HERO, k(A('listen') - 0.1, A('listen') + 0.4)) : HERO, CAR, k(T.c0 - 0.3, T.c0 + 0.6));
  else if (t < A('q') - 0.1) cm = mixCam(mixCam(CAR, PEAK, k(A('act2') - 0.2, A('act2') + 0.4)), DOWN, k(T.dnLook, T.dnLook + 1.1));
  else if (t < T.td) cm = mixCam(DOWN, WIDE, k(A('q') - 0.1, A('q') + 0.7));
  else if (t < A('cmt') - 0.1) cm = mixCam(WIDE, DIVE, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(DIVE, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < A('ans2')) cm = mixCam(WIDE, MID, k(A('ans1') - 0.15, A('ans1') + 0.5));
  else if (t < A('ans3') - 0.1) cm = mixCam(MID, { ...CAR, z: 2.2 }, k(A('ans2') - 0.1, A('ans2') + 0.5));
  else if (t < A('outro') - 0.1) cm = mixCam({ ...CAR, z: 2.2 }, TOPC, k(A('ans3') - 0.1, A('ans3') + 0.5));
  else cm = mixCam(TOPC, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}

// ---------------------------------------------------------------- the one scene
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T, st);
  inWorld(c, cm, () => world(c, t, cm, T, st));
  const night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  tint(c, '#ffb478', 0.3 * st.sunset * (1 - night)); tint(c, '#24347a', 0.8 * night); stars(c, t, night, toS(cm, 0, 300)[1]);
  if (night > 0) { const [x, y] = toS(cm, 270, 300); glow(c, x, y, 70 * cm.z, '#ffd27a', 0.6 * night); }
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.c1, 0.3); flash(c, t, T.jw, 0.35);
  const ats = (x, y) => toS(cm, x, y), hk = hudK(t, T);
  // HUD: speedometer + clock
  gauge(c, 140, 205, st.speed, hk);
  flipC(c, 385, 205, 'TIME', st.clock >= 239.5 ? '4:00' : mmss(st.clock), hk, { col: st.clock >= 239.5 ? '#ff8a7a' : '#ffffff' });
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  topTag(c, 'MANDIR KA RAASTA', KK(t, A('f1'), T.up), { size: 28 });
  topTag(c, ['1 KM UPAR', '1 KM NEECHE'], KK(t, T.up, A('hero')), { size: 26, cols: ['#d0601a', '#1a6ad0'] });
  { const pu = at(PU, 0.5), pd = at(PD, 0.5), [x1, y1] = ats(pu.x - 60, pu.y), [x2, y2] = ats(pd.x + 60, pd.y);
    tag(c, x1, y1, '1 KM ↑', KK(t, T.up + 0.2, A('hero')), { kind: 'tape', size: 20 }); tag(c, x2, y2, '1 KM ↓', KK(t, T.dn + 0.2, A('hero')), { kind: 'white', size: 20, cols: ['#1a6ad0'] }); }
  { const [x, y] = ats(st.carPos.x, st.carPos.y - 40); tag(c, x, y - 30, 'CHACHA KI KHATARA', KK(t, A('hero') + 0.4, A('f2')), { kind: 'white', size: 22 });
    tag(c, x + 70, y + 20, 'BANG!', seg(t, T.bang, T.bang + 0.15) * (1 - seg(t, T.bang + 0.6, T.bang + 0.75)), { kind: 'red', size: 20, rot: -0.15 }); }
  topTag(c, 'CHACHA KI SHART:', KK(t, A('f2'), T.avg), { size: 26 });
  topTag(c, ['POORE SAFAR KA', 'AVERAGE: 30 KM/H'], KK(t, T.avg, A('listen')), { kind: 'tape', size: 26 });
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, 'UPAR: SIRF 15 KM/H', KK(t, A('act1'), A('act2')), { kind: 'tape', size: 28 });
  topTag(c, 'CHOTI PE!', KK(t, A('act2'), T.dnLook), { kind: 'green', size: 30 });
  topTag(c, 'AB NEECHE?', KK(t, T.dnLook, A('q')), { kind: 'tape', size: 32 });
  // the question
  topTag(c, ['NEECHE KITNI SPEED', 'KI AVERAGE 30 HO?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 24 });
  { const qk = seg(t, A('q') + 0.5, A('q') + 1.1) * (1 - seg(t, T.td, T.td + 0.15)), [x, y] = ats(st.carPos.x, st.carPos.y - 34), qs = clamp(8 + 4 * cm.z, 13, 24); qMarks(c, t, x, y - qs * 0.6, qk, qs); }
  // the shared beats (with the Einstein twist)
  s3Overlay(c, t, T, { opts: ['A) 45', 'B) 60', 'C) 30', 'D) NAMUMKIN'], winner: WINNER, twistArt: scientist, missTag: 'EINSTEIN BHI PHANSE!' });
  // the answer
  topTag(c, ['30 KM/H PE 2 KM =', '?'], KK(t, A('ans1'), T.four), { kind: 'tape', size: 26 });
  topTag(c, 'POORA SAFAR = 4 MIN', KK(t, T.four, A('ans2')), { kind: 'green', size: 28 });
  topTag(c, 'CHADHAI = 4 MIN', KK(t, A('ans2'), A('ans3')), { kind: 'red', size: 30 });
  { const fr = t < A('ans2') ? 1 : 1 - seg(t, T.r0, T.r1), bk = seg(t, T.four - 0.1, T.four + 0.3) * (1 - seg(t, A('win') - 0.2, A('win')));
    budget(c, t, W / 2, 330, fr, bk, t > T.r1); }
  topTag(c, 'UTARNE KO: 0 SEC!', KK(t, A('ans3'), T.jw), { kind: 'red', size: 30 });
  { const [x, y] = ats(270, 330); tag(c, x, y + 160, 'ROCKET BHI NAHI!', seg(t, T.rk + 0.2, T.rk + 0.4) * (1 - seg(t, T.jw - 0.2, T.jw)), { kind: 'white', size: 22, rot: 0.06 }); }
  answerTag(c, t, T, ['ANSWER:', 'D) NAMUMKIN'], T.jw, 440);
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const atL = (s, id) => s.lines[K[id]].a, bt = (s, id) => s.lines[K[id]].b, TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-17-einstein-hill', bg: '#6cb8ea', cover: 0.3,
  ambience: tl => [{ type: 'wind', from: 0, to: tl.total, gain: 0.25 }, { type: 'birds', from: 0, to: tl.total, gain: 0.5 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES,
    sfx: [
      ...s3Sfx(K, TS),
      [s => TS(s).up, 'whoosh', { dur: 0.8, f: 300, f2: 1400, gain: 0.18 }], [s => TS(s).dn, 'whoosh', { dur: 0.8, f: 1400, f2: 300, gain: 0.18 }],
      [s => TS(s).bang, 'impact', { gain: 0.5 }], [s => TS(s).bang + 0.05, 'pop', { f: 180, gain: 0.4 }], [s => atL(s, 'hero') + 0.2, 'drone', { dur: 1.2, gain: 0.05 }],
      [s => TS(s).avg, 'knock', { gain: 0.4 }],
      [s => TS(s).c0, 'drone', { dur: 3.6, gain: 0.06 }], [s => TS(s).c0, 'clank', { n: 4, gap: 0.8 }], [s => TS(s).c0, 'tick', { n: 8, gap: 0.42, gain: 0.25 }],
      [s => TS(s).c1, 'bell', { f: 880, gain: 0.5 }], [s => TS(s).c1 + 0.05, 'chime', { gain: 0.5 }],
      [s => TS(s).dnLook, 'whoosh', { dur: 1.0, gain: 0.15 }],
      [s => TS(s).ein, 'sparkle', { gain: 0.5 }],
      [s => TS(s).four, 'pop', { f: 700, gain: 0.3 }], [s => TS(s).r0, 'tick', { n: 10, gap: 0.3, gain: 0.3 }], [s => TS(s).r0, 'drone', { dur: 2.6, gain: 0.05 }],
      [s => TS(s).zero, 'impact', { gain: 0.5 }], [s => TS(s).rk, 'riser', { dur: 1.1, gain: 0.3 }], [s => TS(s).rk + 1.0, 'boom', { dur: 1.0, gain: 0.35 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }],
      [s => atL(s, 'outro') + 0.3, 'bell', { f: 660, gain: 0.35 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
