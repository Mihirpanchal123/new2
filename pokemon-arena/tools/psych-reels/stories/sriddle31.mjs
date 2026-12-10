// सात पुल की मन्नत: "एक मौका" #31 (scripts/riddles-ek-mauka-s4.md), the Season 3 flow (shared parts: s3kit.mjs).
// Riddle (Euler, Königsberg 1736): a river with 2 islands and 7 bridges. Chacha's mannat: cross every bridge exactly once,
// start and end anywhere. Where should he start? Trap: A) the temple island. Answer: D) impossible.
// The layout is the real Königsberg graph: the temple island has 5 bridges (2 to the market bank, 2 to the ghat bank,
// 1 to the garden island); the garden island has 3 (1 to each bank, 1 to the temple island); each bank has 3.
// All four pieces of land are odd, and a walk has only 2 ends. The two acted tries are real 6-bridge trails (the
// longest possible), checked in scratchpad pul/check.mjs:
//   act1, from the temple island: b1 b2 b3 b4 b5 b6 → ends on the market bank; b7 (garden ↔ ghat) is left over.
//   act2, from the market bank:   b6 b7 b3 b1 b2 b4 → ends on the ghat bank; b5 (temple ↔ garden) is left over.
// One location: a top-down village map (market bank on top, ghat bank below), Chacha walking it like a game piece.
// HUD: PUL 0/7. The honest clue: the faint bridge-count badges (5 / 3 / 3 / 3) on every piece of land from f1 on.
// Voice: ONE natural take (s3kit TAKE: aligned cuts). Make it:  node make.mjs --reel=riddle31
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, qMarks, KK, tint, stars, TAKE,
  tag, topTag, flipC, redStamp, confetti, NAV, GOLD, EN, PAPER } from '../s3kit.mjs';

const WINNER = WINNERS[31];
// ---------------------------------------------------------------- the script (inside a line only commas: one take)
const { LINES, K } = s3Lines({
  winner: WINNER, take: true,
  setup: [
    { id: 'f1', text: 'नदी के बीच दो टापू, और इन्हें जोड़ते हैं, सात पुल।', gap: 0.2 },
    { id: 'hero', text: 'चाचा की मन्नत, सातों पुल पार करने हैं, पर हर पुल, बस एक बार!', gap: 0.2 },
    { id: 'f2', text: 'शुरू कहीं से भी करो, ख़त्म कहीं भी।', gap: 0.25 },
  ],
  act: [
    { id: 'act1', text: 'पहली कोशिश, मंदिर वाले टापू से, छह पुल पार, और सातवाँ, उल्टी तरफ़ छूट गया!', gap: 0.4,
      wordTimes: [0.17, 0.49, 1.05, 1.38, 1.64, 1.88, 2.23, 2.44, 2.66, 3.13, 3.32, 4.08, 4.35, 4.6, 4.8] },
    { id: 'act2', text: 'दूसरी कोशिश, बाज़ार वाले किनारे से, फिर छह पुल पार, और फिर अटके!', gap: 0.4,
      wordTimes: [0.09, 0.42, 1.22, 1.55, 1.77, 2.1, 2.66, 2.85, 3.27, 3.5, 4.15, 4.4, 4.55] },
  ],
  q: { id: 'q', text: 'तो बताओ, चाचा कहाँ से शुरू करें, कि सातों पुल, एक-एक बार पार हों?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— मंदिर टापू, बी— बाज़ार, सी— घाट, डी— नामुमकिन।', gap: 0.2,
      wordTimes: [0.2, 0.95, 1.3, 1.94, 2.51, 3.26, 3.99, 4.74, 5.35] },
  twist: { id: 'twist', text: 'पर जल्दी मत करना, इस सवाल में, यूरोप का एक पूरा शहर, सालों तक फँसा रहा!', gap: 0.15,
      wordTimes: [0.23, 0.4, 0.62, 0.72, 1.31, 1.47, 1.8, 2.07, 2.3, 2.45, 2.71, 2.95, 3.3, 3.5, 3.62, 3.85] },
  ans: [
    { id: 'ans1', text: 'नियम देखो, किसी ज़मीन पर आए, तो जाने को दूसरा पुल चाहिए, यानी पुल, जोड़ी में लगते हैं।', gap: 0.15,
      wordTimes: [0.08, 0.33, 0.83, 1.06, 1.36, 1.5, 2.04, 2.18, 2.42, 2.55, 2.88, 3.05, 3.51, 3.75, 4.17, 4.65, 4.85, 5.26] },
    { id: 'ans2', text: 'जिस ज़मीन के पुल ऑड हों, वहीं से शुरू, या वहीं ख़त्म, और यहाँ चारों ऑड हैं, पाँच, तीन, तीन, तीन!', gap: 0.15,
      wordTimes: [0.09, 0.3, 0.75, 1.06, 1.25, 1.42, 1.96, 2.25, 2.4, 3, 3.15, 3.38, 4.39, 4.6, 4.92, 5.25, 5.45, 5.92, 6.37, 6.75, 7.16] },
    { id: 'ans3', text: 'शुरू और ख़त्म, बस दो जगह हो सकते हैं, चार नहीं, जवाब है डी, नामुमकिन!', gap: 0.1,
      wordTimes: [0.04, 0.47, 0.65, 1.33, 1.55, 1.72, 2, 2.15, 2.37, 2.91, 3.15, 3.72, 4.15, 4.53, 4.97] },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the map (world = screen at z 1)
const NB = 342, SB = 700;                                  // the north (market) and south (ghat) bank edges
const TI = { x: 175, y: 525, rx: 120, ry: 95 }, GI = { x: 440, y: 525, rx: 78, ry: 88 };
// the 7 bridges: a/b = the two lands, pa/pb = the ends (pa on land a)
const BR = {
  b1: { n: 1, a: 'T', b: 'M', pa: [110, 450], pb: [110, NB - 4] },
  b2: { n: 2, a: 'T', b: 'M', pa: [235, 448], pb: [235, NB - 4] },
  b3: { n: 3, a: 'T', b: 'H', pa: [110, 600], pb: [110, SB + 4] },
  b4: { n: 4, a: 'T', b: 'H', pa: [235, 602], pb: [235, SB + 4] },
  b5: { n: 5, a: 'T', b: 'G', pa: [288, 525], pb: [368, 525] },
  b6: { n: 6, a: 'G', b: 'M', pa: [440, 442], pb: [440, NB - 4] },
  b7: { n: 7, a: 'G', b: 'H', pa: [440, 608], pb: [440, SB + 4] },
};
const BIDS = Object.keys(BR);
// where Chacha stands on a piece of land after crossing (islands: a fixed spot; banks: just past the bridge)
const ANCH = { T: [175, 565], G: [440, 528] };
const anchor = (land, x) => ANCH[land] || [x, land === 'M' ? 322 : 740];
// a walk = a polyline; each crossing is counted when Chacha reaches the far end of its bridge
function trail(start, startPt, seq) {
  const pts = [startPt], cross = []; let at = start;
  for (const id of seq) {
    const b = BR[id], fromA = b.a === at, near = fromA ? b.pa : b.pb, far = fromA ? b.pb : b.pa, dest = fromA ? b.b : b.a;
    pts.push(near, far); cross.push({ id, i: pts.length - 1 }); pts.push(anchor(dest, far[0])); at = dest;
  }
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, L, len: L[L.length - 1], cross: cross.map(c => ({ id: c.id, d: L[c.i] })) };
}
function along(tr, d) {
  d = clamp(d, 0, tr.len); let i = 1; while (i < tr.L.length - 1 && tr.L[i] < d) i++;
  const [ax, ay] = tr.pts[i - 1], [bx, by] = tr.pts[i], k = (d - tr.L[i - 1]) / (tr.L[i] - tr.L[i - 1] || 1);
  return [lerp(ax, bx, k), lerp(ay, by, k)];
}
const TR1 = trail('T', ANCH.T, ['b1', 'b2', 'b3', 'b4', 'b5', 'b6']);             // → the market bank; b7 left over
const TR2 = trail('M', [330, 322], ['b6', 'b7', 'b3', 'b1', 'b2', 'b4']);         // → the ghat bank; b5 left over
const TR3 = trail('M', [440, 322], ['b6', 'b7']);                                  // the answer: in by one, out by another
const DEG = { T: 5, G: 3, M: 3, H: 3 };
const BADGE = { T: [92, 520], G: [488, 470], M: [492, 296], H: [60, 752] };       // where each land's bridge count sits

// ---------------------------------------------------------------- Chacha (front view, standing on the map; feet at 0,0, ~84 tall)
const SK = '#c98c62';
function chacha(c, t, x, y, o = {}) {
  const s = o.s || 0.62, f = o.face || 'calm', ph = o.walk ?? null, sit = o.sit;
  c.save(); c.translate(x, y); c.scale(s, s);
  const lw = 2.2, bob = ph != null ? Math.abs(Math.sin(ph)) * 2.5 : Math.sin(t * 2.2) * 0.8;
  ell(c, 0, 0, 20, 5); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fill();
  if (sit) c.translate(0, 18);
  // legs: white pyjama + brown juttis
  const leg = (sd) => {
    const sw = ph != null ? Math.sin(ph) * sd : 0, lift = ph != null ? Math.max(0, Math.sin(ph) * sd) * 5 : 0;
    const hip = [sd * 6, -30 - bob], foot = sit ? [sd * 12, -4] : [sd * 7 + sw * 4, -4 - lift];
    cel(c, () => capsule(c, hip, foot, 6.5, 5.5), '#ece6d6', '#cfc7b2', [-1, 1], lw);
    cel(c, () => ell(c, foot[0] + sd * 1.5, foot[1] + 2, 7, 3.6), '#6a3e22', '#4a2a16', [0, 0], lw * 0.8);
  };
  leg(-1); leg(1);
  c.translate(0, -bob);
  // the kurta + a brown Nehru vest
  cel(c, () => { c.beginPath(); c.moveTo(-14, -60); c.quadraticCurveTo(-18, -44, -20, -24); c.lineTo(20, -24); c.quadraticCurveTo(18, -44, 14, -60); c.quadraticCurveTo(0, -64, -14, -60); c.closePath(); }, '#f3e7c9', '#d9c9a0', [-2, 1], lw);
  cel(c, () => { c.beginPath(); c.moveTo(-13, -59); c.lineTo(-3, -58); c.lineTo(-3, -34); c.lineTo(-15, -34); c.quadraticCurveTo(-15, -48, -13, -59); c.closePath(); }, '#7a5a3a', '#5a3e24', [0, 1], lw * 0.8);
  cel(c, () => { c.beginPath(); c.moveTo(13, -59); c.lineTo(3, -58); c.lineTo(3, -34); c.lineTo(15, -34); c.quadraticCurveTo(15, -48, 13, -59); c.closePath(); }, '#7a5a3a', '#5a3e24', [0, 1], lw * 0.8);
  c.fillStyle = GOLD; for (const by of [-52, -45, -38]) { circ(c, 2, by, 1.1); c.fill(); }
  // arms: the left one holds the puja thali, the right one hangs or points up
  const arm = (sh, hd) => { cel(c, () => capsule(c, sh, hd, 5, 4.2), '#f3e7c9', '#d9c9a0', [-1, 1], lw); cel(c, () => circ(c, hd[0], hd[1], 4.3), SK, S(SK, 0.2), [0, 0], lw * 0.8); };
  if (o.thali !== false) {
    arm([-14, -56], [-12, -38]);
    cel(c, () => ell(c, -12, -41, 14, 4.6), '#e5b443', '#b8861e', [0, 1], lw * 0.8);
    for (const [fx, fc] of [[-19, '#ff8a1a'], [-6, '#e53935'], [-15, '#ffd54f']]) { circ(c, fx, -43, 2.4); c.fillStyle = fc; c.fill(); }
    cel(c, () => ell(c, -11, -44, 3.6, 1.8), '#c0703a', '#8a4a20', [0, 0], 0.8);
    const fl = 1 + Math.sin(t * 13) * 0.15; c.save(); c.translate(-11, -46); c.scale(1, fl); glow(c, 0, -3, 9, '#ffd27a', 0.7);
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(2.6, -3, 0, -7); c.quadraticCurveTo(-2.6, -3, 0, 0); c.fillStyle = '#ffb020'; c.fill(); c.restore();
  } else arm([-14, -56], [-17, -34]);
  if (o.finger) { arm([14, -56], [17, -80]); c.strokeStyle = SK; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(17, -83); c.lineTo(17.5, -90); c.stroke(); }
  else if (o.scratch) { const sc = Math.sin(t * 16) * 2; arm([14, -56], [10 + sc, -84]); }
  else arm([14, -56], [17, -34]);
  // the head
  const hy = -72;
  cel(c, () => rr(c, -4, -66, 8, 6, 2), SK, S(SK, 0.2), [0, 0], lw * 0.8);
  cel(c, () => circ(c, 0, hy, 12.5), SK, S(SK, 0.2), [-1.5, 1.5], lw);
  for (const sd of [-1, 1]) cel(c, () => ell(c, sd * 12.5, hy + 1, 2.6, 3.4), SK, S(SK, 0.2), [0, 0], lw * 0.7);
  // the white Gandhi cap
  cel(c, () => { c.beginPath(); c.moveTo(-12, hy - 4); c.lineTo(-10, hy - 13); c.quadraticCurveTo(0, hy - 16, 10, hy - 13); c.lineTo(12, hy - 4); c.quadraticCurveTo(0, hy - 7, -12, hy - 4); c.closePath(); }, '#f6f3ea', '#d8d2c2', [0, 1], lw * 0.9);
  // round glasses + eyes
  c.strokeStyle = '#1f1a2b'; c.lineWidth = 1.1;
  for (const sd of [-1, 1]) { circ(c, sd * 5, hy, 3.8); c.stroke(); }
  c.beginPath(); c.moveTo(-1.2, hy); c.lineTo(1.2, hy); c.stroke();
  for (const sd of [-1, 1]) {
    if (f === 'happy' || (t % 3.7) < 0.12) { c.beginPath(); c.arc(sd * 5, hy + 1, 2, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); continue; }
    circ(c, sd * 5, hy + 0.2, f === 'shock' ? 1.6 : 1.1); c.fillStyle = '#1f1a2b'; c.fill();
  }
  // brows
  c.lineWidth = 1.5; c.strokeStyle = '#d8d2c2';
  for (const sd of [-1, 1]) { const tl = f === 'stern' ? 1.6 : f === 'sad' ? -1.6 : f === 'shock' ? -0.5 : 0, up = f === 'shock' ? -1.5 : 0;
    c.beginPath(); c.moveTo(sd * 2.5, hy - 5 + up + (f === 'stern' ? 0.8 : f === 'sad' ? -0.6 : 0)); c.lineTo(sd * 8, hy - 5.5 + up - tl * 0.5 * (sd > 0 ? 1 : 1)); c.stroke(); }
  // the white moustache + the mouth
  c.fillStyle = '#eeeae0'; ell(c, -3, hy + 6, 4, 1.7); c.fill(); ell(c, 3, hy + 6, 4, 1.7); c.fill();
  c.strokeStyle = '#5a1e1e'; c.lineWidth = 1.3; c.fillStyle = '#5a1e1e';
  if (f === 'shock') { ell(c, 0, hy + 9.5, 2, 2.4); c.fill(); }
  else if (f === 'sad') { c.beginPath(); c.moveTo(-3, hy + 10.5); c.quadraticCurveTo(0, hy + 8.5, 3, hy + 10.5); c.stroke(); }
  else if (f === 'stern') { c.beginPath(); c.moveTo(-2.5, hy + 9.5); c.lineTo(2.5, hy + 9.5); c.stroke(); }
  else { c.beginPath(); c.moveTo(-3, hy + 8.8); c.quadraticCurveTo(0, hy + 11, 3, hy + 8.8); c.stroke(); }
  c.fillStyle = 'rgba(240,110,90,0.25)'; for (const sd of [-1, 1]) { ell(c, sd * 8.5, hy + 4.5, 2.4, 1.5); c.fill(); }
  if (o.sweat) { c.fillStyle = '#9fd8ff'; c.beginPath(); c.moveTo(13, hy - 6); c.quadraticCurveTo(16, hy - 1, 13, hy + 1); c.quadraticCurveTo(10, hy - 1, 13, hy - 6); c.fill(); }
  c.restore();
}

// ---------------------------------------------------------------- #17's temple (absolute coords around x 270, plinth bottom y 328)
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
function templeAt(c, t, x, y, s, lit) { c.save(); c.translate(x, y); c.scale(s, s); c.translate(-270, -328); temple(c, t, lit); c.restore(); }

// ---------------------------------------------------------------- the set
function tree(c, x, y, s, col = '#3f9a4a') {
  cel(c, () => rr(c, x - 2.5 * s, y - 12 * s, 5 * s, 12 * s, 2), '#7a4a2b', '#5a321c', [1, 0], 1.4);
  cel(c, () => { c.beginPath(); circ(c, x - 7 * s, y - 16 * s, 8 * s); circ(c, x + 7 * s, y - 16 * s, 8 * s); circ(c, x, y - 25 * s, 10 * s); }, col, S(col, 0.25), [2, 2], 1.4);
}
function shop(c, x, y, col, i) {
  cel(c, () => rr(c, x - 30, y - 40, 60, 40, 2), '#f2dcb4', '#d6bc8c', [2, 0], 1.6);
  rr(c, x - 22, y - 30, 44, 30, 2); c.fillStyle = '#5a3a2a'; c.fill();
  const r = rng(i * 17 + 3); for (let k = 0; k < 5; k++) { circ(c, x - 16 + k * 8, y - 8, 3.4); c.fillStyle = ['#ff8a1a', '#e53935', '#ffd54f', '#81c784', '#ba68c8'][(k + i) % 5]; c.fill(); }
  // the striped awning
  c.save(); poly(c, [[x - 36, y - 40], [x + 36, y - 40], [x + 32, y - 52], [x - 32, y - 52]]); c.clip();
  for (let k = -4; k < 6; k++) { c.fillStyle = k % 2 ? col : '#ffffff'; c.fillRect(x - 36 + k * 12, y - 54, 12, 16); } c.restore();
  c.strokeStyle = S(col, 0.4); c.lineWidth = 1.4; poly(c, [[x - 36, y - 40], [x + 36, y - 40], [x + 32, y - 52], [x - 32, y - 52]]); c.stroke();
  void r;
}
function chhatri(c, x, y, col) {   // a ghat umbrella
  c.strokeStyle = '#5a3a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 30); c.stroke();
  cel(c, () => { c.beginPath(); c.moveTo(x - 24, y - 26); c.quadraticCurveTo(x, y - 46, x + 24, y - 26); c.closePath(); }, col, S(col, 0.25), [0, 1], 1.4);
  c.fillStyle = '#ffffff'; for (let k = -2; k <= 2; k++) { circ(c, x + k * 10, y - 26, 1.6); c.fill(); }
}
function boat(c, x, y, s, man) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (man) { cel(c, () => capsule(c, [6, -10], [6, -26], 5, 4.5), '#4f7ac9', '#365a9a', [0, 1], 1.2); cel(c, () => circ(c, 6, -31, 5), SK, S(SK, 0.2), [0, 0], 1.2);
    c.strokeStyle = '#8b5a2b'; c.lineWidth = 2; c.beginPath(); c.moveTo(12, -26); c.lineTo(26, 6); c.stroke(); }
  cel(c, () => { c.beginPath(); c.moveTo(-30, -10); c.lineTo(30, -10); c.quadraticCurveTo(26, 4, 16, 6); c.lineTo(-16, 6); c.quadraticCurveTo(-26, 4, -30, -10); c.closePath(); }, '#b4733e', '#8a5226', [0, 2], 1.6);
  c.fillStyle = '#e53935'; c.fillRect(-28, -10, 56, 3);
  c.restore();
}
function island(c, I, grass) {
  cel(c, () => ell(c, I.x, I.y + 6, I.rx + 6, I.ry + 6), '#d9c08a', '#b89e66', [0, 3], 2);
  cel(c, () => ell(c, I.x, I.y, I.rx - 4, I.ry - 6), grass, S(grass, 0.15), [0, 0], 0);
}
function bridge(c, t, id, k, st) {
  if (k <= 0) return; const b = BR[id], [ax, ay] = b.pa, [bx, by] = b.pb, ang = Math.atan2(by - ay, bx - ax), len = Math.hypot(bx - ax, by - ay);
  c.save(); c.translate((ax + bx) / 2, (ay + by) / 2); c.rotate(ang); const sc = ease.back(clamp(k)); c.scale(lerp(0.3, 1, clamp(sc)), sc);
  c.fillStyle = 'rgba(10,40,60,0.28)'; rr(c, -len / 2, -12, len, 30, 6); c.fill();                       // the shadow on the water
  cel(c, () => rr(c, -len / 2 - 4, -15, len + 8, 30, 5), '#c9b49a', '#a8937a', [0, 2], 2);
  c.strokeStyle = 'rgba(90,60,40,0.35)'; c.lineWidth = 1; for (let x = -len / 2 + 6; x < len / 2; x += 9) { c.beginPath(); c.moveTo(x, -11); c.lineTo(x, 11); c.stroke(); }
  for (const sd of [-1, 1]) { c.fillStyle = '#7a5a3a'; c.fillRect(-len / 2 - 4, sd * 14 - 2.5, len + 8, 5); for (let x = -len / 2; x <= len / 2; x += 16) { circ(c, x, sd * 14, 3.2); c.fill(); } }
  const lit = st.lit[id] || 0, miss = st.miss === id ? st.missK : 0;
  if (lit > 0) { c.globalAlpha = lit * 0.8; rr(c, -len / 2 - 4, -15, len + 8, 30, 5); c.fillStyle = st.trCol; c.fill(); c.globalAlpha = 1; }
  if (miss > 0) { const p = 0.55 + 0.45 * Math.sin(t * 10); c.globalAlpha = miss * p; rr(c, -len / 2 - 6, -17, len + 12, 34, 6); c.lineWidth = 5; c.strokeStyle = '#ff3b30'; c.stroke(); c.globalAlpha = 1; }
  if (st.pair && st.pair.includes(id)) { const p = st.pairK * (0.5 + 0.5 * Math.sin(t * 9)); c.globalAlpha = p; rr(c, -len / 2 - 6, -17, len + 12, 34, 6); c.lineWidth = 5; c.strokeStyle = '#7CFC9A'; c.stroke(); c.globalAlpha = 1; }
  if (st.lamps > 0) for (const x of [-len / 2 + 2, len / 2 - 2]) for (const sd of [-1, 1]) { glow(c, x, sd * 14, 14, '#ffcf6a', st.lamps); circ(c, x, sd * 14, 2.2); c.fillStyle = `rgba(255,224,140,${st.lamps})`; c.fill(); }
  c.restore();
  // the number plaque (upright)
  const pk = clamp(k * 1.4 - 0.4) * st.plaque; if (pk > 0) { const [mx, my] = [(ax + bx) / 2, (ay + by) / 2];
    c.save(); c.translate(mx, my); c.scale(ease.back(clamp(pk)), ease.back(clamp(pk))); circ(c, 0, 0, 11); c.fillStyle = miss > 0 ? '#c62828' : PAPER; c.fill(); c.lineWidth = 2; c.strokeStyle = NAV; c.stroke();
    c.font = `900 13px ${EN}`; c.fillStyle = miss > 0 ? '#ffffff' : NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(b.n), 0, 1); c.restore(); }
}
function badge(c, t, land, k, big, odd) {
  if (k <= 0) return; const [x, y] = BADGE[land], s = big ? lerp(1, 1.7, big) : 1;
  c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha *= clamp(k);
  circ(c, 0, 0, 14); c.fillStyle = odd > 0 ? '#c62828' : 'rgba(28,42,77,0.85)'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#ffffff'; c.stroke();
  c.font = `900 15px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(DEG[land]), 0, 1);
  if (odd > 0) { c.globalAlpha *= clamp(odd); c.font = `900 9px ${EN}`; rr(c, -15, 15, 30, 13, 4); c.fillStyle = '#ffffff'; c.fill(); c.fillStyle = '#c62828'; c.fillText('ODD', 0, 22); }
  c.restore();
}
function flag(c, x, y, txt, col, k) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = 1.5 * ease.back(clamp(k)); c.scale(s, s);
  c.strokeStyle = '#3a2a1a'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -46); c.stroke();
  c.font = `900 13px ${EN}`; const w = c.measureText(txt).width + 16; cel(c, () => { c.beginPath(); c.moveTo(0, -46); c.lineTo(w, -46); c.lineTo(w - 6, -36); c.lineTo(w, -26); c.lineTo(0, -26); c.closePath(); }, col, S(col, 0.3), [0, 1], 1.4);
  c.fillStyle = '#ffffff'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(txt, 6, -35.5); c.restore();
}
function cross(c, x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.strokeStyle = '#ff3b30'; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-14, -14); c.lineTo(14, 14); c.moveTo(14, -14); c.lineTo(-14, 14); c.stroke(); c.restore(); }
// footprints along a walk (paired dots every 13 px)
function steps(c, tr, d, col, k) {
  if (k <= 0 || d <= 0) return; c.save(); c.globalAlpha *= k; c.fillStyle = col;
  for (let s = 6, i = 0; s < d; s += 13, i++) { const [x, y] = along(tr, s), [x2, y2] = along(tr, s + 1), an = Math.atan2(y2 - y, x2 - x), sd = i % 2 ? 1 : -1;
    ell(c, x + Math.cos(an + Math.PI / 2) * 3.5 * sd, y + Math.sin(an + Math.PI / 2) * 3.5 * sd, 2.6, 2.6); c.fill(); }
  c.restore();
}
function world(c, t, cm, T, st) {
  const v = view(cm);
  // the river
  c.fillStyle = lin(c, 0, NB, 0, SB, [[0, '#3f93b8'], [0.5, '#4aa3c6'], [1, '#3a8bb0']]); c.fillRect(v.x0, NB - 40, v.x1 - v.x0, SB - NB + 80);
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.6; c.lineCap = 'round';
  for (let i = 0; i < 34; i++) { const r = rng(i * 11 + 2), y = NB + 14 + r() * (SB - NB - 28), x = ((r() * 640 + t * (14 + r() * 10)) % 640) - 50; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8, y - 3, x + 16, y); c.stroke(); }
  // the gag boat (under the bridges)
  if (st.boat > 0 && st.boat < 1) { const bx = lerp(600, -80, st.boat); boat(c, bx, 662 + Math.sin(t * 3) * 2, 0.9, true); }
  boat(c, 26, 676, 0.7, false); boat(c, 516, 382, 0.7, false);
  // the market bank (north)
  cel(c, () => { c.beginPath(); c.moveTo(v.x0, v.y0); c.lineTo(v.x1, v.y0); c.lineTo(v.x1, NB); for (let x = 560; x >= -20; x -= 20) c.lineTo(x, NB + Math.sin(x * 0.07) * 3); c.closePath(); }, '#9ccf6e', '#86b95a', [0, 3], 2);
  c.fillStyle = '#d9c08a'; c.beginPath(); c.moveTo(-40, NB - 12); for (let x = -40; x <= 580; x += 20) c.lineTo(x, NB + Math.sin(x * 0.07) * 3 - 12 + 4); c.lineTo(580, NB + 3); c.lineTo(-40, NB + 3); c.closePath(); c.fill();
  [[-10, 160, 1.3], [40, 120, 1.1], [500, 130, 1.2], [550, 180, 1.3], [180, 90, 1.0], [360, 100, 1.1], [270, 60, 0.9]].forEach(([x, y, s]) => tree(c, x, y, s));
  [[60, 288, '#e53935'], [150, 288, '#1e88e5'], [325, 288, '#43a047'], [400, 278, '#fb8c00']].forEach(([x, y, col], i) => shop(c, x, y, col, i));
  // bunting over the market
  c.strokeStyle = '#5a3a2a'; c.lineWidth = 1; c.beginPath(); c.moveTo(20, 226); c.quadraticCurveTo(240, 250, 470, 222); c.stroke();
  for (let i = 0; i < 16; i++) { const u = (i + 0.5) / 16, x = lerp(20, 470, u), y = lerp(226, 222, u) + Math.sin(Math.PI * u) * 12;
    poly(c, [[x - 6, y], [x + 6, y], [x, y + 11]]); c.fillStyle = ['#ff8a1a', '#ffd54f', '#e53935', '#43a047'][i % 4]; c.fill(); }
  // the ghat bank (south): stone steps, umbrellas, a pipal tree
  cel(c, () => { c.beginPath(); c.moveTo(-20, SB + Math.sin(-20 * 0.05) * 3); for (let x = -20; x <= 560; x += 20) c.lineTo(x, SB + Math.sin(x * 0.05) * 3); c.lineTo(v.x1, v.y1); c.lineTo(v.x0, v.y1); c.lineTo(v.x0, SB); c.closePath(); }, '#d8cbb0', '#b8a888', [0, 3], 2);
  for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#cbbd9f' : '#e2d6bc'; c.fillRect(v.x0, SB + 6 + i * 13, v.x1 - v.x0, 13); c.fillStyle = 'rgba(90,70,40,0.25)'; c.fillRect(v.x0, SB + 18 + i * 13, v.x1 - v.x0, 1.5); }
  c.fillStyle = '#d9c39a'; c.fillRect(v.x0, SB + 71, v.x1 - v.x0, v.y1 - SB - 71);
  [[90, 830, '#e53935'], [200, 860, '#ff8a1a'], [380, 840, '#43a047'], [500, 870, '#ffd54f']].forEach(([x, y, col]) => chhatri(c, x, y, col));
  tree(c, 300, 930, 1.6, '#2f8a3c'); tree(c, 30, 950, 1.3); tree(c, 520, 950, 1.2);
  // the islands
  island(c, TI, '#86c35e'); island(c, GI, '#79bd58');
  [[90, 500, 0.8], [252, 590, 0.75], [95, 585, 0.7]].forEach(([x, y, s]) => tree(c, x, y, s));
  [[410, 470, 0.9, '#2f8a3c'], [470, 500, 0.8], [415, 590, 0.85], [478, 585, 0.8, '#5aa83a']].forEach(([x, y, s, col]) => tree(c, x, y, s, col));
  for (let i = 0; i < 14; i++) { const r = rng(i * 5 + 9), a = r() * 6.28, rr0 = r() * 0.7; circ(c, GI.x + Math.cos(a) * GI.rx * rr0, GI.y + Math.sin(a) * GI.ry * rr0, 2.2); c.fillStyle = ['#ff7aa8', '#ffd54f', '#ffffff'][i % 3]; c.fill(); }
  templeAt(c, t, 175, 512, 0.62, st.tlit);
  // the bridges (they pop in during f1)
  BIDS.forEach(id => bridge(c, t, id, st.bk[id], st));
  // the badges (the honest clue), flags, crosses
  for (const land of ['T', 'G', 'M', 'H']) badge(c, t, land, st.badgeK, st.big[land] || 0, st.odd[land] || 0);
  flag(c, 300, 334, 'START', '#2e8b57', st.fStart); flag(c, 150, 752, 'END', '#c62828', st.fEnd);
  cross(c, 175, 470, st.xT); cross(c, 440, 476, st.xG);
  // the footprints + Chacha
  if (st.tr) steps(c, st.tr, st.d, st.trCol, st.stepK);
  chacha(c, t, st.cx, st.cy, { face: st.face, finger: st.finger, walk: st.walk, sit: st.sit, scratch: st.scratch, sweat: st.sweat, s: st.cs });
  if (st.poof > 0 && st.poof < 1) { c.save(); for (let i = 0; i < 7; i++) { const a = i * 0.9; c.globalAlpha = (1 - st.poof) * 0.8; circ(c, st.cx + Math.cos(a) * 22 * st.poof, st.cy - 22 + Math.sin(a) * 14 * st.poof, 7 + 6 * st.poof); c.fillStyle = '#ffffff'; c.fill(); } c.restore(); }
}

// ---------------------------------------------------------------- the twist art: an old European city with 7 bridges (generic)
function cityArt(c, t, k) {
  if (k <= 0) return; c.save(); c.translate(W / 2, 600); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  circ(c, 0, 0, 140); c.fillStyle = 'rgba(241,229,200,0.96)'; c.fill(); c.lineWidth = 4; c.strokeStyle = NAV; c.stroke();
  c.save(); circ(c, 0, 0, 136); c.clip();
  c.fillStyle = '#e8b88a'; c.fillRect(-140, -140, 280, 280);
  // the skyline: spires and gables
  c.fillStyle = '#5a4a6a';
  [[-120, 40, 30, 60], [-92, 20, 26, 80], [-64, 34, 30, 66], [-30, -10, 24, 110], [0, 26, 34, 74], [36, 6, 26, 94], [66, 30, 30, 70], [98, 18, 30, 82]].forEach(([x, y, w, h]) => {
    c.fillRect(x, -y, w, h + y); poly(c, [[x - 2, -y], [x + w / 2, -y - (w > 25 ? 34 : 20)], [x + w + 2, -y]]); c.fill(); });
  c.fillStyle = '#ffe7a0'; for (let i = 0; i < 18; i++) { const r = rng(i * 3 + 1); c.fillRect(-118 + r() * 230, -20 + r() * 50, 4, 6); }
  // the river + bridges
  c.fillStyle = '#4aa3c6'; c.fillRect(-140, 60, 280, 80);
  c.strokeStyle = '#8a7a68'; c.lineWidth = 6; for (let i = 0; i < 7; i++) { const x = -105 + i * 35; c.beginPath(); c.arc(x, 82, 14, Math.PI, 0); c.stroke(); }
  c.restore();
  // a generic wigged mathematician silhouette, bottom right
  c.save(); c.translate(92, 92); c.fillStyle = '#26324f';
  c.beginPath(); c.moveTo(-34, 50); c.quadraticCurveTo(-32, 6, 0, 4); c.quadraticCurveTo(32, 6, 34, 50); c.closePath(); c.fill();
  circ(c, 0, -16, 18); c.fill(); for (const sd of [-1, 1]) { circ(c, sd * 16, -6, 9); c.fill(); circ(c, sd * 15, 6, 8); c.fill(); }
  c.restore();
  c.font = `900 40px ${EN}`; c.fillStyle = '#c62828'; c.textAlign = 'center'; c.textBaseline = 'middle';
  [[-112, -100], [118, -96]].forEach(([x, y], i) => c.fillText('?', x, y + Math.sin(t * 4 + i) * 4));
  c.restore();
}

// ---------------------------------------------------------------- the timeline
function times(L) {
  const T = s3Times(L, LINES), { A, B } = T;
  const Wi = (id, i, f) => { const ws = L.words(id); return ws[i] ? A(id) + ws[i].t : A(id) + (B(id) - A(id)) * f; };
  T.Wi = Wi;
  T.isl = Wi('f1', 3, 0.3) - 0.05; T.br0 = Wi('f1', 5, 0.5) - 0.05; T.sat = Wi('f1', 9, 0.85) - 0.05;
  T.rule = Wi('hero', 8, 0.55) - 0.05; T.fing = Wi('hero', 11, 0.8) - 0.05;
  T.s1 = Wi('act1', 2, 0.15) + 0.05; T.e1 = Wi('act1', 9, 0.6) - 0.05; T.sev1 = Wi('act1', 10, 0.68) - 0.05;
  T.s2 = Wi('act2', 2, 0.15) + 0.05; T.e2 = Wi('act2', 10, 0.75) - 0.05;
  T.td = Wi('twist', 4, 0.22) - 0.2; T.miss = Wi('twist', 10, 0.6) - 0.1; T.yr = Wi('twist', 7, 0.45) - 0.05;
  T.aana0 = Wi('ans1', 2, 0.15); T.aana1 = Wi('ans1', 6, 0.4) - 0.1; T.jaana1 = Wi('ans1', 12, 0.7) - 0.15; T.jodi = Wi('ans1', 12, 0.7) - 0.05;
  T.st = Wi('ans2', 6, 0.35) - 0.05; T.chaaron = Wi('ans2', 12, 0.6) - 0.05;
  T.n5 = Wi('ans2', 17, 0.8) - 0.05; T.n3a = Wi('ans2', 18, 0.86) - 0.05; T.n3b = Wi('ans2', 19, 0.92) - 0.05; T.n3c = Wi('ans2', 20, 0.96) - 0.05;
  T.fS = Wi('ans3', 0, 0.02); T.fE = Wi('ans3', 2, 0.12) - 0.05; T.char = Wi('ans3', 9, 0.6) - 0.05; T.jw = Wi('ans3', 11, 0.75) - 0.05;
  return T;
}
const TRCOL1 = 'rgba(255,150,40,0.95)', TRCOL2 = 'rgba(40,200,255,0.95)', TRCOL3 = 'rgba(124,252,154,0.95)';
function walkD(tr, t, a, b) { const k = seg(t, a, b); return tr.len * (k < 0.08 ? ease.in(k / 0.08) * 0.08 : k); }
function state(t, T) {
  const { A, B } = T, o = { lit: {}, bk: {}, big: {}, odd: {}, plaque: 1, miss: null, missK: 0, pair: null, pairK: 0, lamps: 0, tlit: 0, boat: 0,
    face: 'calm', finger: false, walk: null, sit: false, scratch: false, sweat: false, cs: 0.62, poof: 0, tr: null, d: 0, trCol: TRCOL1, stepK: 1,
    fStart: 0, fEnd: 0, xT: 0, xG: 0, count: 0, chg: 0 };
  // the bridges pop in one by one during f1
  BIDS.forEach((id, i) => { const a = T.br0 + i * (T.sat - T.br0 + 0.3) / 7; o.bk[id] = seg(t, a, a + 0.35); });
  o.badgeK = 0.75 * seg(t, T.sat + 0.4, T.sat + 0.9);
  // Chacha: where, which walk
  let pos = ANCH.T;
  const useTrail = (tr, a, b, col, missId, missAt, endAt) => {
    o.tr = tr; o.trCol = col; o.d = walkD(tr, t, a, b); pos = along(tr, o.d);
    const moving = t > a && t < b; if (moving) o.walk = o.d * 0.22;
    tr.cross.forEach(cr => { if (o.d >= cr.d) { o.lit[cr.id] = 1; o.count++; } });
    o.chg = t - (o.count ? a + (b - a) * tr.cross[o.count - 1].d / tr.len : 0);
    if (missId && t >= missAt) { o.miss = missId; o.missK = seg(t, missAt, missAt + 0.2); }
    return moving;
  };
  if (t >= A('act1') - 0.1 && t < A('act2') - 0.05) {
    useTrail(TR1, T.s1, T.e1, TRCOL1, 'b7', T.sev1);
    if (t >= T.e1) { o.face = 'shock'; o.sweat = t >= T.sev1; }
  } else if (t >= A('act2') - 0.05 && t < A('ans1') - 0.1) {
    useTrail(TR2, T.s2, T.e2, TRCOL2, 'b5', T.e2 + 0.2);
    o.poof = seg(t, A('act2') - 0.05, A('act2') + 0.4);
    if (t >= T.e2) { o.face = 'shock'; o.sweat = true; }
    if (t >= A('q')) { o.face = 'sad'; o.scratch = true; o.sweat = false; o.missK *= 1 - seg(t, A('q'), A('q') + 0.4); o.stepK = 1 - 0.5 * seg(t, A('q'), A('q') + 0.4); }
    if (t >= T.td && t < A('cmt')) { o.face = 'shock'; o.scratch = false; }
  } else if (t >= A('ans1') - 0.1) {
    // the answer: in by bridge 6, out by bridge 7 (the pair), then he gives up on the ghat steps
    useTrail(TR3, T.aana0, T.jaana1, TRCOL3, null, 0);
    o.poof = seg(t, A('ans1') - 0.1, A('ans1') + 0.3);
    o.pair = ['b6', 'b7']; o.pairK = seg(t, T.jodi, T.jodi + 0.3) * (1 - seg(t, A('ans2') - 0.1, A('ans2') + 0.2));
    o.stepK = 1 - seg(t, A('ans2') - 0.1, A('ans2') + 0.3);
    if (t >= A('ans2')) { o.lit = {}; o.count = 7; o.tr = null; }
    if (t >= T.jw) { o.sit = true; o.face = 'sad'; }
    if (t >= A('outro') - 0.1) { o.face = 'calm'; }
  }
  if (t < A('act1') - 0.1) {
    if (t >= A('hero') && t < A('listen')) o.face = 'stern';
    o.finger = t >= T.fing && t < B('f2') + 0.1;
  }
  [o.cx, o.cy] = pos;
  // the answer: badges grow red one by one, then START/END flags, then the crosses
  if (t >= A('ans2') - 0.1) {
    o.badgeK = 1;
    const pops = { T: T.n5, M: T.n3a, H: T.n3b, G: T.n3c };
    for (const land in pops) { o.big[land] = seg(t, pops[land], pops[land] + 0.3) * (1 - seg(t, A('win') - 0.3, A('win'))); o.odd[land] = seg(t, pops[land], pops[land] + 0.2) * (1 - seg(t, A('win') - 0.3, A('win'))); }
    o.fStart = seg(t, T.fS, T.fS + 0.35) * (1 - seg(t, A('win') - 0.3, A('win'))); o.fEnd = seg(t, T.fE, T.fE + 0.35) * (1 - seg(t, A('win') - 0.3, A('win')));
    o.xT = seg(t, T.char, T.char + 0.3) * (1 - seg(t, A('win') - 0.3, A('win'))); o.xG = seg(t, T.char + 0.15, T.char + 0.45) * (1 - seg(t, A('win') - 0.3, A('win')));
  }
  o.boat = seg(t, T.jw + 0.15, T.jw + 2.9);
  o.evening = seg(t, A('act2'), A('q') + 1) * (1 - seg(t, A('ans1') - 0.4, A('ans1')));
  o.night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  o.lamps = o.night; o.tlit = o.night;
  return o;
}
const WIDE = { x: 270, y: 480, z: 1 }, MAP = { x: 270, y: 520, z: 1.0 }, DIVE = { x: 270, y: 515, z: 1.22 }, GARDEN = { x: 410, y: 520, z: 1.55 };
function camAt(t, T, st) {
  const { A, B } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const HERO = { x: 175, y: 520, z: 2.7 };
  let cm;
  if (t < A('hero') - 0.1) cm = mixCam(WIDE, MAP, k(A('f1'), B('f1')));
  else if (t < A('f2') - 0.1) cm = mixCam(MAP, HERO, k(A('hero') - 0.1, A('hero') + 0.6));
  else if (t < T.td) cm = mixCam(HERO, MAP, k(A('f2') - 0.1, A('f2') + 0.7));
  else if (t < A('cmt') - 0.1) cm = mixCam(MAP, DIVE, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(DIVE, MAP, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < A('ans2') - 0.1) cm = mixCam(MAP, GARDEN, k(A('ans1') - 0.15, A('ans1') + 0.5));
  else if (t < A('outro') - 0.1) cm = mixCam(GARDEN, MAP, k(A('ans2') - 0.1, A('ans2') + 0.5));
  else cm = mixCam(MAP, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}

// ---------------------------------------------------------------- the one scene
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T, st);
  inWorld(c, cm, () => world(c, t, cm, T, st));
  tint(c, '#ffb478', 0.22 * st.evening * (1 - st.night)); tint(c, '#24347a', 0.75 * st.night); stars(c, t, st.night, 300, 30);
  if (st.night > 0) { const [x, y] = toS(cm, 175, 470); glow(c, x, y, 80 * cm.z, '#ffd27a', 0.5 * st.night); }
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.jw, 0.35);
  const ats = (x, y) => toS(cm, x, y), hk = hudK(t, T) * (1 - seg(t, A('ans1') - 0.3, A('ans1')));   // the counter is for the tries only
  // HUD: the bridge counter
  const stuck = (t >= T.e1 && t < A('act2')) || (t >= T.e2 && t < A('q'));
  flipC(c, W / 2, 205, 'PUL', `${st.count}/7`, hk, { chg: st.chg, col: stuck ? '#ff8a7a' : t >= A('ans1') ? '#7CFC9A' : '#ffffff' });
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  topTag(c, ['NADI KE BEECH', '2 TAPU'], KK(t, A('f1'), T.br0), { size: 26 });
  topTag(c, '7 PUL', KK(t, T.br0, A('hero')), { kind: 'tape', size: 36 });
  topTag(c, 'CHACHA KI MANNAT', KK(t, A('hero'), T.rule), { size: 28 });
  topTag(c, ['HAR PUL', 'SIRF 1 BAAR!'], KK(t, T.rule, A('f2')), { kind: 'red', size: 28 });
  topTag(c, ['SHURU: KAHIN SE BHI', 'KHATAM: KAHIN BHI'], KK(t, A('f2'), A('listen')), { kind: 'tape', size: 24 });
  // the land names (f2 → listen, and again with the options)
  const nk = Math.max(KK(t, A('f2') + 0.3, A('listen') + 0.3), KK(t, T.o[0] - 0.1, T.td));
  for (const [land, x, y, txt] of [['T', 175, 640, 'MANDIR TAPU'], ['G', 440, 634, 'BAGICHA TAPU'], ['M', 270, 318, 'BAZAAR KINARA'], ['H', 215, 806, 'GHAT KINARA']]) {
    const [sx, sy] = ats(x, y); tag(c, sx, sy, txt, nk, { kind: 'white', size: 15 }); void land; }
  // the letter pins with the options (A temple island · B market · C ghat)
  [[175, 440, 'A'], [270, 268, 'B'], [345, 800, 'C']].forEach(([x, y, l], i) => { const [sx, sy] = ats(x, y); tag(c, sx, sy, l, seg(t, T.o[i] - 0.1, T.o[i] + 0.15) * (1 - seg(t, T.td - 0.2, T.td)), { kind: 'tape', size: 22 }); });
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, ['PEHLI KOSHISH:', 'MANDIR TAPU SE'], KK(t, A('act1'), T.e1), { kind: 'tape', size: 26 });
  topTag(c, ['6 PUL PAAR…', 'PUL 7 CHHOOT GAYA!'], KK(t, T.e1, A('act2')), { kind: 'red', size: 26 });
  topTag(c, ['DOOSRI KOSHISH:', 'BAZAAR SE'], KK(t, A('act2'), T.e2), { kind: 'tape', size: 26 });
  topTag(c, ['PHIR 6 PE ATKE!', 'PUL 5 BACHA'], KK(t, T.e2, A('q')), { kind: 'red', size: 26 });
  // the question
  topTag(c, ['KAHAN SE SHURU KAREIN', 'KI SAATON PUL 1-1 BAAR?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 23 });
  { const qk = seg(t, A('q') + 0.5, A('q') + 1.1) * (1 - seg(t, T.o[0] - 0.3, T.o[0])), [x, y] = ats(st.cx, st.cy - 60); qMarks(c, t, x, y - 10, qk, 18); }
  // the shared beats (with the Königsberg twist)
  s3Overlay(c, t, T, { opts: ['A) MANDIR TAPU', 'B) BAZAAR', 'C) GHAT', 'D) NAMUMKIN'], winner: WINNER, twistArt: cityArt, missTag: 'PURA SHEHER PHANSA THA!', optY: [872, 922], optSize: 19 });
  tag(c, W / 2, 788, 'KÖNIGSBERG · 1736', KK(t, T.yr, A('cmt')), { kind: 'tape', size: 20 });
  // the answer
  topTag(c, ['AAYE EK PUL SE,', 'GAYE DOOSRE SE'], KK(t, A('ans1'), T.jodi), { kind: 'tape', size: 26 });
  topTag(c, 'AANA + JAANA = JODI', KK(t, T.jodi, A('ans2')), { kind: 'green', size: 28 });
  { const [x1, y1] = ats(486, 395); tag(c, x1, y1, 'AANA', KK(t, T.aana0 + 0.3, A('ans2')), { kind: 'green', size: 16 });
    const [x2, y2] = ats(486, 655); tag(c, x2, y2, 'JAANA', KK(t, T.aana1 + 0.2, A('ans2')), { kind: 'green', size: 16 }); }
  topTag(c, ['ODD PUL WALI ZAMEEN =', 'SIRF START YA END'], KK(t, A('ans2'), T.chaaron), { kind: 'tape', size: 23 });
  topTag(c, 'YAHAN CHAARON ODD!', KK(t, T.chaaron, A('ans3')), { kind: 'red', size: 28 });
  topTag(c, ['START + END =', 'SIRF 2 JAGAH'], KK(t, A('ans3'), T.char), { kind: 'tape', size: 26 });
  topTag(c, 'ODD ZAMEEN: 4!', KK(t, T.char, T.jw), { kind: 'red', size: 30 });
  answerTag(c, t, T, ['ANSWER:', 'D) NAMUMKIN'], T.jw, 318);
  tag(c, W / 2, 402, 'EULER, 1736', seg(t, T.jw + 0.3, T.jw + 0.55) * (1 - seg(t, A('win') - 0.2, A('win'))), { kind: 'white', size: 18 });
  { const bx = lerp(600, -80, st.boat), [x, y] = ats(bx, 612); tag(c, x, y, 'NAAV LE LO!', st.boat > 0.12 && st.boat < 0.9 ? seg(st.boat, 0.12, 0.2) * (1 - seg(st.boat, 0.8, 0.9)) * (1 - seg(t, A('win') - 0.2, A('win'))) : 0, { kind: 'white', size: 16, rot: -0.05 }); }
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const atL = (s, id) => s.lines[K[id]].a, TS = s => times(LS(K, s));
const crossAt = (s, tr, a, b, i) => { const T = TS(s); return T[a] + (T[b] - T[a]) * tr.cross[i].d / tr.len; };
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-31-pul', bg: '#4aa3c6', cover: 33.1,   // the cover: the whole map + all four options
  ambience: tl => [{ type: 'river', from: 0, to: tl.total, gain: 0.35 }, { type: 'birds', from: 0, to: tl.total, gain: 0.4 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES, oneTake: TAKE,
    sfx: [
      ...s3Sfx(K, TS),
      [s => TS(s).isl, 'splash', { gain: 0.3 }],
      ...BIDS.map((_, i) => [s => { const T = TS(s); return T.br0 + i * (T.sat - T.br0 + 0.3) / 7; }, 'pop', { f: 420 + i * 45, gain: 0.25 }]),
      [s => TS(s).sat + 0.4, 'bell', { f: 660, gain: 0.35 }],
      [s => TS(s).fing, 'knock', { gain: 0.35 }],
      // the walks: footsteps + a tick per bridge, the stuck buzz
      [s => TS(s).s1, 'run', { n: 12, gain: 0.25 }], ...[0, 1, 2, 3, 4, 5].map(i => [s => crossAt(s, TR1, 's1', 'e1', i), 'pop', { f: 500 + i * 60, gain: 0.25 }]),
      [s => TS(s).sev1, 'impact', { gain: 0.45 }],
      [s => atL(s, 'act2'), 'swish', { gain: 0.3 }],
      [s => TS(s).s2, 'run', { n: 12, gain: 0.25 }], ...[0, 1, 2, 3, 4, 5].map(i => [s => crossAt(s, TR2, 's2', 'e2', i), 'pop', { f: 500 + i * 60, gain: 0.25 }]),
      [s => TS(s).e2 + 0.2, 'impact', { gain: 0.45 }],
      [s => TS(s).yr, 'sparkle', { gain: 0.5 }],
      // the answer
      [s => atL(s, 'ans1'), 'swish', { gain: 0.25 }], [s => TS(s).aana0, 'steps', { n: 8, gap: 0.3, gain: 0.25 }], [s => TS(s).jodi, 'chime', { notes: [72, 76], gain: 0.4 }],
      ...['n5', 'n3a', 'n3b', 'n3c'].map((n, i) => [s => TS(s)[n], 'pop', { f: 520 + i * 70, gain: 0.3 }]),
      [s => TS(s).fS, 'pop', { f: 640, gain: 0.25 }], [s => TS(s).fE, 'pop', { f: 700, gain: 0.25 }], [s => TS(s).char, 'impact', { gain: 0.4 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }], [s => TS(s).jw + 0.6, 'splash', { gain: 0.25 }],
      [s => atL(s, 'outro') + 0.3, 'bell', { f: 660, gain: 0.35 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
