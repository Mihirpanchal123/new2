// सुनार की चेन: "एक मौका" #30 (scripts/riddles-ek-mauka-s4.md), the Season 3 flow (shared parts: s3kit.mjs).
// Riddle (the crown test): Chacha's 20 g gold chain balances Chachi's 20 g pure gold coin on a brass tarazu. Both pans
// are lowered into a bucket of water. If the chain has silver mixed in, which pan goes down? Trap: A) it stays level
// (same weight). Answer: C) the coin pan. Silver is less dense than gold, so the alloyed chain takes up more room for the
// same weight; water pushes up harder on what takes more room, so the chain pan rises and the coin pan sinks.
// The balance-in-water version is Galileo's 1586 reconstruction (La Bilancetta); Vitruvius's story is the displaced
// water, hence "कहते हैं" in the voice.
// One location: Chacha's aangan, the tarazu hanging from a hook over a steel balti. HUD: a kaanta needle + 20 G / 20 G.
// The honest clue: on the pans, the chain is a visibly bulkier lump than the coin. Voice: ONE natural take (s3kit TAKE).
// Make it:  node make.mjs --reel=riddle30
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, qMarks, KK, tint, stars, TAKE,
  tag, topTag, redStamp, confetti, NAV, GOLD, EN, PAPER } from '../s3kit.mjs';

const WINNER = WINNERS[30];
// ---------------------------------------------------------------- the script (inside a line only commas: one take)
const { LINES, K } = s3Lines({
  winner: WINNER, take: true,
  setup: [
    { id: 'f1', text: 'चाचा सुनार से लाए, बीस ग्राम की सोने की चेन!', gap: 0.2 },
    { id: 'hero', text: 'पर चाची को शक है, मिलावट तो नहीं?', gap: 0.25 },
  ],
  act: [
    { id: 'act1', text: 'तराज़ू पर, एक तरफ़ चेन, दूसरी तरफ़ चाची का, बीस ग्राम का शुद्ध सोने का सिक्का, बराबर!', gap: 0.3 },
    { id: 'act2', text: 'अब चाची ने, पूरा तराज़ू, पानी की बाल्टी में उतार दिया।', gap: 0.3 },
  ],
  q: { id: 'q', text: 'अगर चेन में चाँदी मिली है, तो पानी में, कौन सा पलड़ा नीचे जाएगा?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— बराबर रहेगा, बी— चेन वाला, सी— सिक्के वाला, डी— दोनों ऊपर।', gap: 0.2 },
  twist: { id: 'twist', text: 'पर जल्दी मत करना, कहते हैं, इसी ट्रिक से आर्किमिडीज़ ने, राजा के ताज की मिलावट पकड़ी थी, और चिल्लाए थे, यूरेका!', gap: 0.15 },
  ans: [
    { id: 'ans1', text: 'चाँदी, सोने से हल्की धातु है, तो उतने ही वज़न के लिए, ज़्यादा जगह घेरती है।', gap: 0.15 },
    { id: 'ans2', text: 'और पानी, हर चीज़ को ऊपर धकेलता है, जो ज़्यादा जगह घेरे, उसे ज़्यादा!', gap: 0.15 },
    { id: 'ans3', text: 'चेन ऊपर उठी, सिक्का नीचे गया, सुनार पकड़ा गया, जवाब है सी, सिक्के वाला!', gap: 0.1 },
  ],
  hold: 1.0,
});
// measured word starts (s from the line start) in the one take: speech runs (scratchpad vid/onsets.mjs) + STT of slices
// (vid/sttcut.mjs); the voice's own word times were up to 0.7 s off (act1 "बराबर", the opts letters, the twist)
const WT = {
  f1: [0.14, 0.45, 0.78, 0.92, 1.51, 1.75, 2.1, 2.25, 2.62, 2.91],
  hero: [0.13, 0.35, 0.62, 0.75, 0.95, 1.43, 1.86, 1.98],
  act1: [0.13, 0.5, 1.06, 1.3, 1.9, 2.58, 2.95, 3.58, 3.85, 4.0, 4.22, 4.5, 4.62, 4.95, 5.2, 5.35, 6.16],
  act2: [0.14, 0.35, 0.6, 1.06, 1.31, 1.69, 1.95, 2.08, 2.33, 2.46, 2.71],
  opts: [0.1, 0.63, 0.98, 1.54, 2.14, 2.36, 2.8, 3.34, 3.56, 4.1, 4.65, 5.0],
  twist: [0.07, 0.22, 0.5, 0.62, 1.09, 1.3, 1.9, 2.15, 2.42, 2.55, 2.95, 3.31, 3.6, 3.93, 4.15, 4.28, 4.7, 4.92, 5.5, 5.74, 6.2, 6.6],
  cmt2: [0.12, 0.4, 0.6, 0.85, 1.1, 1.35, 1.85, 2.12, 2.39, 2.65, 2.98, 3.1],
  ans1: [0.08, 0.35, 0.6, 0.72, 1.05, 1.53, 1.92, 2.08, 2.4, 2.55, 2.85, 2.98, 3.15, 3.45, 3.62, 3.93],
  ans2: [0.09, 0.36, 0.97, 1.28, 1.55, 1.79, 2.1, 2.45, 2.87, 3.0, 3.3, 3.5, 4.07, 4.3],
  ans3: [0.09, 0.47, 0.68, 1.14, 1.5, 1.78, 2.22, 2.72, 2.98, 3.39, 3.8, 4.22, 4.79, 5.04],
  win: [0.09, 0.4, 0.72, 0.85, 1.32, 1.5, 2.05, 2.35],
  outro: [0.18, 0.4, 0.52, 0.87, 1.12, 1.37, 1.64, 2.11, 2.24, 2.46, 2.72, 3.26, 3.48, 3.8, 4.26, 4.58, 4.85, 5.08],
};
LINES.forEach(l => { if (WT[l.id]) { if (WT[l.id].length !== l.text.split(/\s+/).length) throw new Error(`sriddle30: wordTimes count for ${l.id}`); l.wordTimes = WT[l.id]; } });

// ---------------------------------------------------------------- the set (world = screen at z 1)
const HOOK = [270, 296];                  // the iron hook in the ceiling beam
const BL = 80, STR = 130;                 // half the tarazu beam; the pan strings
const PY0 = 380, PY_TOUCH = 450, PY_DEEP = 492;
const BK = { cx: 270, rim: 575, bot: 715, rx: 138, brx: 112, water: 598 };   // the steel balti
const CH = { x: 78, y: 770, s: 0.92 }, CI = { x: 462, y: 770, s: 0.92 };     // Chacha, Chachi (their waists)

function aangan(c, t, cm) {
  const v = view(cm);
  // the sky over the courtyard, the tiled roof edge
  c.fillStyle = lin(c, 0, v.y0, 0, 170, [[0, '#8fc6e8'], [1, '#cfe7f3']]); c.fillRect(v.x0, v.y0, v.x1 - v.x0, 170 - v.y0);
  c.fillStyle = '#e8c98f'; c.fillRect(v.x0, 160, v.x1 - v.x0, 500);
  c.fillStyle = 'rgba(150,100,40,0.06)'; for (let i = 0; i < 16; i++) { const r = rng(i * 11 + 3); ell(c, r() * 540, 200 + r() * 380, 20 + r() * 40, 8 + r() * 14); c.fill(); }
  c.fillStyle = '#a5442e'; c.fillRect(v.x0, 130, v.x1 - v.x0, 22);
  for (let x = -20; x < 580; x += 26) { cel(c, () => { c.beginPath(); c.arc(x + 13, 152, 13, 0, Math.PI); c.closePath(); }, '#c25a3c', '#9a3c26', [0, 2], 1.6); }
  // the red-oxide dado + the floor
  c.fillStyle = '#b5654a'; c.fillRect(v.x0, 580, v.x1 - v.x0, 72); c.fillStyle = '#8e4a34'; c.fillRect(v.x0, 576, v.x1 - v.x0, 5);
  c.fillStyle = '#cdb08a'; c.fillRect(v.x0, 652, v.x1 - v.x0, v.y1 - 652);
  c.strokeStyle = 'rgba(110,80,50,0.25)'; c.lineWidth = 1.5;
  for (let y = 680; y < 1000; y += 46) { c.beginPath(); c.moveTo(v.x0, y); c.lineTo(v.x1, y); c.stroke(); }
  for (let x = -40; x < 600; x += 70) { c.beginPath(); c.moveTo(x, 652); c.lineTo(x + (x - 270) * 0.6, 1000); c.stroke(); }
  // the blue door (left), the window with a grill (right), a niche with a diya
  cel(c, () => rr(c, 8, 330, 104, 322, 6), '#3f6fa8', '#2f5788', [4, 0], 2.4);
  c.strokeStyle = 'rgba(20,40,80,0.4)'; c.lineWidth = 2; for (const y of [380, 470, 560]) { rr(c, 20, y - 36, 80, 72, 4); c.stroke(); }
  c.fillStyle = '#d9a520'; circ(c, 96, 500, 5); c.fill();
  cel(c, () => rr(c, 414, 290, 112, 120, 6), '#6b4a30', '#4e3420', [3, 0], 2.2);
  c.fillStyle = '#d6ecf4'; c.fillRect(424, 300, 92, 100); c.strokeStyle = '#3a3a3a'; c.lineWidth = 3; for (let x = 436; x < 516; x += 16) { c.beginPath(); c.moveTo(x, 300); c.lineTo(x, 400); c.stroke(); }
  cel(c, () => { c.beginPath(); c.moveTo(390, 520); c.lineTo(390, 480); c.quadraticCurveTo(410, 456, 430, 480); c.lineTo(430, 520); c.closePath(); }, '#7a5a3a', '#5a3e26', [0, 2], 1.8);
  c.fillStyle = '#c0792a'; ell(c, 410, 514, 10, 4); c.fill(); glow(c, 410, 504, 18, '#ffd27a', 0.5); c.fillStyle = '#ffb02e'; ell(c, 410, 506, 2.5, 5); c.fill();
  // the ceiling beam + the iron hook
  cel(c, () => rr(c, v.x0 - 10, 278, v.x1 - v.x0 + 20, 16, 2), '#7a4a2b', '#5a321c', [0, 3], 2.2);
  c.strokeStyle = '#3a3a3a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(270, 292); c.lineTo(270, 300); c.arc(266, 303, 4, 0, Math.PI, false); c.stroke();
}

// ---------------------------------------------------------------- the balti (steel), drawn in 2 layers around the tarazu
function baltiBack(c) {
  const { cx, rim, bot, rx, brx } = BK;
  ell(c, cx, bot + 8, brx + 26, 12); c.fillStyle = 'rgba(60,40,20,0.25)'; c.fill();
  // the inside back wall + the water back surface
  ell(c, cx, rim, rx, 15); c.fillStyle = '#6f7a84'; c.fill();
  ell(c, cx, BK.water, rx - 4, 13); c.fillStyle = '#4f86b8'; c.fill();
}
function baltiFront(c, xa) {
  const { cx, rim, bot, rx, brx, water } = BK, wx = rx - 4;
  // the water body (seen through the cut-away wall) + the surface
  c.save(); c.globalAlpha *= 0.32; c.beginPath(); c.moveTo(cx - wx, water); c.lineTo(cx - brx + 2, bot); c.lineTo(cx + brx - 2, bot); c.lineTo(cx + wx, water); c.closePath(); c.fillStyle = '#3d7fc0'; c.fill(); c.restore();
  c.save(); c.globalAlpha *= 0.55; ell(c, cx, water, wx, 13); c.fillStyle = '#8fc3ea'; c.fill(); c.restore();
  c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(cx, water, wx, 13, 0, 0.1, Math.PI - 0.1); c.stroke();
  // the front wall: solid steel, or a cartoon cut-away once the pans go in (xa < 1)
  const wall = () => { c.beginPath(); c.moveTo(cx - rx, rim); c.lineTo(cx - brx, bot); c.ellipse(cx, bot, brx, 11, 0, Math.PI, 0, true); c.lineTo(cx + rx, rim); c.ellipse(cx, rim, rx, 15, 0, 0, Math.PI, false); c.closePath(); };
  c.save(); c.globalAlpha *= xa; wall(); c.fillStyle = lin(c, cx - rx, 0, cx + rx, 0, [[0, '#8e99a3'], [0.3, '#dfe5ea'], [0.45, '#f4f7f9'], [0.7, '#b9c3cb'], [1, '#7e8992']]); c.fill(); c.restore();
  wall(); c.lineWidth = 2.6; c.strokeStyle = '#1a1222'; c.stroke();
  // the rings + the rim
  c.strokeStyle = 'rgba(60,70,80,0.45)'; c.lineWidth = 2; for (const y of [rim + 40, bot - 30]) { const k = (y - rim) / (bot - rim), r = lerp(rx, brx, k); c.beginPath(); c.ellipse(cx, y, r, 13, 0, 0.05, Math.PI - 0.05); c.stroke(); }
  c.lineWidth = 5; c.strokeStyle = '#c9d1d8'; c.beginPath(); c.ellipse(cx, rim, rx, 15, 0, 0, Math.PI * 2); c.stroke();
  c.lineWidth = 1.6; c.strokeStyle = '#1a1222'; c.beginPath(); c.ellipse(cx, rim, rx + 2.5, 17, 0, 0, Math.PI * 2); c.stroke();
  // the handle, resting on the side
  c.strokeStyle = '#6f7a84'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx - rx + 4, rim + 10); c.quadraticCurveTo(cx - rx - 40, rim + 70, cx - rx + 14, rim + 96); c.stroke();
}
// the water ripples where the strings / pans cut the surface
function ripples(c, t, xs, k) {
  if (k <= 0) return; c.save(); c.globalAlpha *= k; c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 1.4;
  for (const x of xs) for (let i = 0; i < 2; i++) { const p = (t * 0.8 + i * 0.5) % 1; c.globalAlpha = k * (1 - p); c.beginPath(); c.ellipse(x, BK.water, 20 + p * 30, 3 + p * 4, 0, 0, Math.PI * 2); c.stroke(); }
  c.restore();
}

// ---------------------------------------------------------------- the gold: the chain (a bulky lump of links), the coin
function chainLump(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  ell(c, 0, 0, 32, 11); c.fillStyle = '#a8761a'; c.fill();
  cel(c, () => { c.beginPath(); c.moveTo(-32, 0); c.quadraticCurveTo(-30, -22, 0, -26); c.quadraticCurveTo(30, -22, 32, 0); c.ellipse(0, 0, 32, 10, 0, 0, Math.PI, false); c.closePath(); }, '#e2ae3a', '#b9861f', [4, -2], 1.6);
  const g = rng(17);
  for (let i = 0; i < 26; i++) {
    const a = g() * Math.PI, rr_ = g(), lx = Math.cos(a) * 28 * rr_, ly = -Math.sin(a) * 22 * rr_ - 2, silver = o.silver && i % 5 === 2;
    c.save(); c.translate(lx, ly); c.rotate(g() * 3);
    c.strokeStyle = silver ? '#c9ced4' : (i % 2 ? '#f7cf5c' : '#c99224'); c.lineWidth = 2.4; c.beginPath(); c.ellipse(0, 0, 5, 3.2, 0, 0, Math.PI * 2); c.stroke(); c.restore();
  }
  // the pendant on top
  cel(c, () => { c.beginPath(); c.moveTo(6, -30); c.quadraticCurveTo(16, -22, 6, -12); c.quadraticCurveTo(-4, -22, 6, -30); c.closePath(); }, '#f2c14e', '#c99224', [1, 0], 1.2);
  c.fillStyle = '#c62828'; circ(c, 6, -21, 2.6); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, -12, -16, 6, 2.5, -0.3); c.fill();
  c.restore();
}
function coin(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  ell(c, 0, 1.5, 14, 4.6); c.fillStyle = '#a8761a'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#1a1222'; c.stroke();
  ell(c, 0, -1, 14, 4.4); c.fillStyle = '#f2c14e'; c.fill(); c.stroke();
  c.strokeStyle = '#c99224'; c.lineWidth = 1; ell(c, 0, -1, 10, 3); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.7)'; ell(c, -5, -2, 3, 1); c.fill();
  c.restore();
}
// the chain dangling from Chacha's hand (a U of links + the pendant), swaying
function chainHang(c, t, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * 2.2) * 0.12);
  for (let i = 0; i <= 22; i++) { const u = i / 22, px = -12 * Math.cos(Math.PI * u), py = 62 * Math.pow(Math.sin(Math.PI * u), 0.75);
    c.save(); c.translate(px, py); c.rotate(i % 2 ? 0.6 : -0.6); c.strokeStyle = i % 2 ? '#f7cf5c' : '#c99224'; c.lineWidth = 2.4; c.beginPath(); c.ellipse(0, 0, 4.2, 2.6, 0, 0, Math.PI * 2); c.stroke(); c.restore(); }
  cel(c, () => { c.beginPath(); c.moveTo(0, 64); c.quadraticCurveTo(11, 74, 0, 88); c.quadraticCurveTo(-11, 74, 0, 64); c.closePath(); }, '#f2c14e', '#c99224', [1, 0], 1.4);
  c.fillStyle = '#c62828'; circ(c, 0, 76, 3.4); c.fill();
  c.restore();
}

// ---------------------------------------------------------------- the tarazu (th > 0: the right / coin pan goes down)
function tarazu(c, t, py, th, has) {
  const ex = BL * Math.cos(th), ey = BL * Math.sin(th), L = [270 - ex, py - ey], R = [270 + ex, py + ey];
  // the rope from the hook
  c.strokeStyle = '#8a6a44'; c.lineWidth = 3; c.beginPath(); c.moveTo(HOOK[0], HOOK[1] + 6); c.lineTo(270, py - 30); c.stroke();
  // the strings
  c.strokeStyle = '#5a4630'; c.lineWidth = 1.5;
  for (const [x, y] of [L, R]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x - 40, y + STR); c.moveTo(x, y); c.lineTo(x + 40, y + STR); c.moveTo(x, y); c.lineTo(x, y + STR - 5); c.stroke(); }
  // the beam + the kaanta (the needle on top)
  c.save(); c.translate(270, py); c.rotate(th);
  cel(c, () => rr(c, -BL - 6, -5, BL * 2 + 12, 10, 5), '#d4a24a', '#a8792a', [0, 2], 1.8);
  for (const sd of [-1, 1]) { c.fillStyle = '#a8792a'; circ(c, sd * BL, 0, 5); c.fill(); }
  cel(c, () => { c.beginPath(); c.moveTo(-3, -4); c.lineTo(0, -34); c.lineTo(3, -4); c.closePath(); }, '#e5b85c', '#a8792a', [0, 0], 1.2);
  c.restore();
  // the needle's frame (it hangs from the rope, stays upright)
  c.strokeStyle = '#a8792a'; c.lineWidth = 3; c.beginPath(); c.moveTo(262, py + 4); c.lineTo(262, py - 30); c.lineTo(278, py - 30); c.lineTo(278, py + 4); c.stroke();
  c.fillStyle = '#5a4630'; circ(c, 270, py, 3.2); c.fill();
  // the pans + what's on them
  pan(c, L[0], L[1] + STR, has.chain ? (k => chainLump(c, L[0], L[1] + STR + 2 - 34 * (1 - k), 0.9)) : null, has.chain);
  pan(c, R[0], R[1] + STR, has.coin ? (k => coin(c, R[0], R[1] + STR - 2 - 34 * (1 - k), 0.95)) : null, has.coin);
}
function pan(c, x, y, content, k) {
  // the bowl, the inside, the content, the front lip
  cel(c, () => { c.beginPath(); c.moveTo(x - 42, y); c.quadraticCurveTo(x, y + 36, x + 42, y); c.closePath(); }, '#d4a24a', '#a8792a', [3, -2], 1.8);
  ell(c, x, y, 42, 6); c.fillStyle = '#8a5f1e'; c.fill();
  if (content && k > 0) content(ease.out(clamp(k)));
  c.strokeStyle = '#e8c070'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(x, y, 42, 6, 0, 0.1, Math.PI - 0.1); c.stroke();
  c.strokeStyle = '#1a1222'; c.lineWidth = 1.4; c.beginPath(); c.ellipse(x, y, 43, 7, 0, 0, Math.PI * 2); c.stroke();
}
// the upward push in the water (ans2): big arrows under the chain, small ones under the coin
function pushArrows(c, t, xL, yL, xR, yR, k) {
  if (k <= 0) return;
  const up = (x, y, len, w, i) => { const p = 0.5 + 0.5 * Math.sin(t * 6 + i), l = len * (0.85 + 0.15 * p);
    c.save(); c.globalAlpha *= k * (0.75 + 0.25 * p); c.fillStyle = '#ffffff'; c.strokeStyle = '#1565c0'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y - l + w); c.lineTo(x - w, y - l + w); c.lineTo(x, y - l); c.lineTo(x + w, y - l + w); c.lineTo(x + w / 2, y - l + w); c.lineTo(x + w / 2, y); c.closePath(); c.fill(); c.stroke(); c.restore(); };
  [-22, 0, 22].forEach((dx, i) => up(xL + dx, yL + 66, 52, 12, i));
  up(xR, yR + 46, 22, 8, 4);
}

// ---------------------------------------------------------------- the people (front view; x, y = the waist)
const SK_CH = '#c98c62', SK_CI = '#b9805a';
function armP(c, sh, el, hd, sleeve, skin, lw, o = {}) {
  cel(c, () => capsule(c, sh, el, 12, 10.5), sleeve[0], sleeve[1], [-1, 1], lw);
  if (o.full) cel(c, () => capsule(c, el, hd, 10.5, 9), sleeve[0], sleeve[1], [-1, 1], lw);
  else cel(c, () => capsule(c, el, hd, 8.5, 7.5), skin, S(skin, 0.22), [-1, 1], lw);
  if (o.bangles) for (const [u, col] of [[0.72, '#c62828'], [0.8, '#e2b23a'], [0.88, '#c62828']]) { const x = lerp(el[0], hd[0], u), y = lerp(el[1], hd[1], u), a = Math.atan2(hd[1] - el[1], hd[0] - el[0]);
    c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; rr(c, -2, -9.5, 4, 19, 2); c.fill(); c.restore(); }
  if (o.finger) cel(c, () => capsule(c, [hd[0], hd[1] - 4], [hd[0] + 1, hd[1] - 20], 4.2, 3.6), skin, S(skin, 0.22), [0, 0], lw);
  cel(c, () => circ(c, hd[0], hd[1], 9.5), skin, S(skin, 0.22), [-1, 1], lw);
}
function eyesP(c, t, hy, ex, o = {}) {
  const blink = (t % (o.bp || 4.1)) < 0.12 && ex !== 'shock' && ex !== 'sweat';
  for (const sd of [-1, 1]) {
    const x = sd * 11, y = hy - 4;
    if (ex === 'grin' || ex === 'proud' || blink) { c.strokeStyle = '#231b1b'; c.lineWidth = 2.4; c.beginPath(); c.arc(x, y + 2, 4, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); continue; }
    if (ex === 'shock' || ex === 'sweat') { circ(c, x, y, 5.5); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.4; c.strokeStyle = '#231b1b'; c.stroke(); circ(c, x, y, 2.2); c.fillStyle = '#231b1b'; c.fill(); continue; }
    ell(c, x, y, 3.2, 3.9); c.fillStyle = '#231b1b'; c.fill(); circ(c, x + 1, y - 1.3, 1); c.fillStyle = '#ffffff'; c.fill();
    if (ex === 'sus' || ex === 'smug') { c.fillStyle = o.skin; rr(c, x - 6, y - 7, 12, 6.5, 2); c.fill(); c.strokeStyle = '#231b1b'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 5.5, y - 0.8); c.lineTo(x + 5.5, y - 0.8); c.stroke(); }
    if (o.lash) { c.strokeStyle = '#231b1b'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x + sd * 4, y - 3); c.lineTo(x + sd * 7, y - 5); c.stroke(); }
  }
}
function chacha(c, t, x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const lw = 2.4, pose = o.pose || 'rest', ex = o.expr || 'smile', bob = Math.sin(t * 2) * 1, KUR = ['#f4f1e8', '#d8d2c2'];
  for (const sd of [-1, 1]) cel(c, () => rr(c, sd * 4 - (sd < 0 ? 26 : 0), 20, 26, 190, 8), '#efe9dc', '#cfc7b6', [-1, 1], lw);
  // the long kurta + the Nehru jacket
  cel(c, () => rr(c, -46, -152 + bob, 92, 196, 20), KUR[0], KUR[1], [-3, 1], lw);
  cel(c, () => { c.beginPath(); c.moveTo(-42, -138 + bob); c.lineTo(-12, -138 + bob); c.lineTo(0, -104 + bob); c.lineTo(12, -138 + bob); c.lineTo(42, -138 + bob); c.lineTo(44, 10 + bob); c.lineTo(-44, 10 + bob); c.closePath(); }, '#5b7a64', '#45604d', [-3, 1], lw);
  c.fillStyle = '#d9a520'; for (let i = 0; i < 4; i++) { circ(c, 0, -92 + i * 26 + bob, 3); c.fill(); }
  c.fillStyle = '#ffffff'; poly(c, [[24, -120 + bob], [34, -120 + bob], [32, -112 + bob], [26, -112 + bob]]); c.fill();   // a hanky in the pocket
  const arms = { rest: [[[54, -80], [50, -36]], [[-54, -80], [-50, -36]]], show: [[[70, -150], [72, -206]], [[-54, -80], [-50, -36]]],
    finger: [[[64, -140], [60, -192], 'finger'], [[-54, -80], [-50, -36]]], hips: [[[66, -96], [40, -50]], [[-66, -96], [-40, -50]]],
    cheeks: [[[58, -140], [40, -190]], [[-58, -140], [-40, -190]]], wipe: [[[56, -150], [14, -208]], [[-54, -80], [-50, -36]]] }[pose] || [];
  const [r, l] = arms;
  armP(c, [-40, -138 + bob], l[0], l[1], KUR, SK_CH, lw, { full: true });
  armP(c, [40, -138 + bob], r[0], r[1], KUR, SK_CH, lw, { full: true, finger: r[2] === 'finger' });
  if (pose === 'show' && o.chain) chainHang(c, t, r[1][0], r[1][1] + 4, 1);
  // the head
  const hy = -188 + bob;
  cel(c, () => rr(c, -9, -162 + bob, 18, 14, 4), SK_CH, S(SK_CH, 0.22), [0, 0], lw);
  for (const sd of [-1, 1]) cel(c, () => ell(c, sd * 29, hy + 4, 6, 8), SK_CH, S(SK_CH, 0.22), [0, 0], lw);
  cel(c, () => ell(c, 0, hy, 30, 33), SK_CH, S(SK_CH, 0.18), [-4, 3], lw);
  c.fillStyle = '#d9d4cc'; for (const sd of [-1, 1]) { ell(c, sd * 27, hy - 6, 5, 11); c.fill(); }
  // the Gandhi cap
  cel(c, () => { c.beginPath(); c.moveTo(-32, hy - 12); c.lineTo(-25, hy - 40); c.quadraticCurveTo(0, hy - 47, 25, hy - 40); c.lineTo(32, hy - 12); c.quadraticCurveTo(0, hy - 19, -32, hy - 12); c.closePath(); }, '#f4f1e8', '#d8d2c2', [-2, 2], lw);
  c.strokeStyle = 'rgba(120,110,95,0.6)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-22, hy - 38); c.quadraticCurveTo(0, hy - 44, 22, hy - 38); c.stroke();
  // bushy grey brows
  const raise = ex === 'shock' || ex === 'sweat' ? -5 : 0, stern = ex === 'stern' ? 3 : 0;
  c.strokeStyle = '#bdb6aa'; c.lineWidth = 5; c.lineCap = 'round';
  for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 4, hy - 13 + raise + stern); c.quadraticCurveTo(sd * 11, hy - 18 + raise, sd * 19, hy - 15 + raise - stern * 0.4); c.stroke(); }
  eyesP(c, t, hy, ex, { bp: 4.3 });
  cel(c, () => ell(c, 0, hy + 7, 6, 5.5), S(SK_CH, -0.05), S(SK_CH, 0.2), [0, 1], 1.4);
  // the mouth, then the big white moustache over it
  c.fillStyle = '#5a1e1e'; c.strokeStyle = '#231b1b'; c.lineWidth = 1.8;
  if (ex === 'shock' || ex === 'sweat') { ell(c, 0, hy + 23, 5, 6.5); c.fill(); c.stroke(); }
  else if (ex === 'grin' || ex === 'proud') { c.beginPath(); c.moveTo(-10, hy + 19); c.quadraticCurveTo(0, hy + 31, 10, hy + 19); c.closePath(); c.fill(); c.stroke(); }
  else if (ex === 'stern') { c.beginPath(); c.moveTo(-6, hy + 22); c.lineTo(6, hy + 22); c.stroke(); }
  else { c.beginPath(); c.moveTo(-8, hy + 20); c.quadraticCurveTo(0, hy + 26, 8, hy + 20); c.stroke(); }
  for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(0, hy + 11); c.quadraticCurveTo(sd * 14, hy + 7, sd * 25, hy + 15); c.quadraticCurveTo(sd * 28, hy + 21, sd * 20, hy + 19); c.quadraticCurveTo(sd * 10, hy + 19, 0, hy + 16); c.closePath(); c.fillStyle = '#f1ede4'; c.fill(); c.lineWidth = 1.4; c.strokeStyle = '#8a8478'; c.stroke(); }
  if (ex === 'sweat') for (const [dx, dy, ph] of [[33, -22, 0], [-36, -10, 0.5]]) { const p = (t * 1.3 + ph) % 1; c.save(); c.globalAlpha *= 1 - p; c.translate(dx, hy + dy + p * 16);
    c.beginPath(); c.moveTo(0, -7); c.quadraticCurveTo(6, 2, 0, 5); c.quadraticCurveTo(-6, 2, 0, -7); c.fillStyle = '#7fc8f8'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#1565c0'; c.stroke(); c.restore(); }
  c.restore();
}
function chachi(c, t, x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const lw = 2.4, pose = o.pose || 'rest', ex = o.expr || 'smile', bob = Math.sin(t * 2 + 1.3) * 1, SAR = '#9c2541', BOR = '#e2b23a', BLO = ['#2e7d5b', '#215c43'];
  // the saree skirt (to the floor), the pleats, the gold border
  cel(c, () => { c.beginPath(); c.moveTo(-46, -12 + bob); c.lineTo(-62, 214); c.lineTo(62, 214); c.lineTo(46, -12 + bob); c.closePath(); }, SAR, S(SAR, 0.25), [-3, 1], lw);
  c.strokeStyle = 'rgba(226,178,58,0.7)'; c.lineWidth = 1.6; for (const dx of [-8, 0, 8, 16]) { c.beginPath(); c.moveTo(dx, 10); c.lineTo(dx * 1.3, 206); c.stroke(); }
  c.fillStyle = BOR; c.beginPath(); c.moveTo(-61, 198); c.lineTo(61, 198); c.lineTo(62, 212); c.lineTo(-62, 212); c.closePath(); c.fill();
  // the blouse, then the pallu across the body over her left shoulder (screen right)
  cel(c, () => rr(c, -42, -152 + bob, 84, 146, 20), BLO[0], BLO[1], [-3, 1], lw);
  c.fillStyle = S(SK_CI, 0.05); rr(c, -30, -46 + bob, 60, 30, 6); c.fill();
  cel(c, () => { c.beginPath(); c.moveTo(14, -154 + bob); c.lineTo(44, -150 + bob); c.lineTo(48, -8 + bob); c.lineTo(-46, -6 + bob); c.lineTo(-46, -30 + bob); c.closePath(); }, SAR, S(SAR, 0.25), [-3, 1], lw);
  c.strokeStyle = BOR; c.lineWidth = 4; c.beginPath(); c.moveTo(16, -152 + bob); c.lineTo(-44, -28 + bob); c.stroke();
  c.fillStyle = 'rgba(226,178,58,0.55)'; for (let i = 0; i < 5; i++) { circ(c, 22 - i * 10, -110 + i * 18 + bob, 2.2); c.fill(); }
  const arms = { rest: [[[54, -80], [50, -36]], [[-54, -80], [-50, -36]]], point: [[[54, -80], [50, -36]], [[-74, -140], [-110, -168]]],
    lower: [[[60, -110], [36, -82]], [[-66, -112], [-96, -92]]], hips: [[[66, -96], [40, -50]], [[-66, -96], [-40, -50]]],
    cheeks: [[[58, -140], [40, -190]], [[-58, -140], [-40, -190]]] }[pose];
  const BL_ = { bangles: true };
  if (pose === 'cross') {
    for (const sd of [-1, 1]) cel(c, () => capsule(c, [sd * 40, -138 + bob], [sd * 52, -92 + bob], 12, 10.5), BLO[0], BLO[1], [-1, 1], lw);
    cel(c, () => capsule(c, [-52, -92 + bob], [24, -100 + bob], 8.5, 7.5), SK_CI, S(SK_CI, 0.22), [-1, 1], lw);
    cel(c, () => capsule(c, [52, -86 + bob], [-24, -94 + bob], 8.5, 7.5), SK_CI, S(SK_CI, 0.22), [-1, 1], lw);
    for (const [bx, by] of [[-30, -98], [30, -92]]) for (const [dx, col] of [[0, '#c62828'], [5, BOR]]) { c.fillStyle = col; rr(c, bx + dx - 2, by - 9 + bob, 4, 18, 2); c.fill(); }
  } else {
    const [r, l] = arms;
    armP(c, [-40, -138 + bob], l[0], l[1], BLO, SK_CI, lw, BL_);
    armP(c, [40, -138 + bob], r[0], r[1], BLO, SK_CI, lw, BL_);
  }
  // the head: the bun behind, the face, the hair with the parting + sindoor, the bindi
  const hy = -188 + bob;
  cel(c, () => circ(c, 0, hy - 30, 15), '#1e1616', '#120c0c', [0, 0], lw);
  c.fillStyle = '#e2b23a'; circ(c, 9, hy - 40, 3); c.fill();   // a hair pin
  cel(c, () => rr(c, -9, -162 + bob, 18, 14, 4), SK_CI, S(SK_CI, 0.22), [0, 0], lw);
  for (const sd of [-1, 1]) cel(c, () => ell(c, sd * 28, hy + 4, 5.5, 7.5), SK_CI, S(SK_CI, 0.22), [0, 0], lw);
  cel(c, () => ell(c, 0, hy, 28, 32), SK_CI, S(SK_CI, 0.18), [-4, 3], lw);
  c.fillStyle = '#1e1616'; c.beginPath(); c.moveTo(-29, hy + 4); c.quadraticCurveTo(-32, hy - 34, 0, hy - 34); c.quadraticCurveTo(32, hy - 34, 29, hy + 4); c.quadraticCurveTo(24, hy - 20, 2, hy - 24); c.lineTo(-2, hy - 24); c.quadraticCurveTo(-24, hy - 20, -29, hy + 4); c.fill();
  c.strokeStyle = '#9a948c'; c.lineWidth = 3; c.beginPath(); c.moveTo(-6, hy - 31); c.quadraticCurveTo(-18, hy - 24, -26, hy - 8); c.stroke();
  c.strokeStyle = '#d32f2f'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(0, hy - 33); c.lineTo(0, hy - 23); c.stroke();
  // the earrings
  for (const sd of [-1, 1]) { c.fillStyle = BOR; circ(c, sd * 28, hy + 14, 3.6); c.fill(); poly(c, [[sd * 28 - 4, hy + 17], [sd * 28 + 4, hy + 17], [sd * 28, hy + 24]]); c.fill(); }
  // brows (one up when she's suspicious)
  const raise = ex === 'shock' ? -5 : 0;
  c.strokeStyle = '#1e1616'; c.lineWidth = 2.8; c.lineCap = 'round';
  for (const sd of [-1, 1]) { const up = (ex === 'sus' || ex === 'smug') && sd === 1 ? -5 : 0, dn = ex === 'sus' && sd === -1 ? 2 : 0;
    c.beginPath(); c.moveTo(sd * 5, hy - 13 + raise + up + dn); c.quadraticCurveTo(sd * 11, hy - 17 + raise + up, sd * 18, hy - 14 + raise + up); c.stroke(); }
  eyesP(c, t, hy, ex, { bp: 3.7, skin: SK_CI, lash: true });
  c.fillStyle = '#d32f2f'; circ(c, 0, hy - 14, 3.6); c.fill();   // the bindi
  cel(c, () => ell(c, 0, hy + 6, 4.5, 4.5), S(SK_CI, -0.05), S(SK_CI, 0.2), [0, 1], 1.3);
  c.fillStyle = BOR; circ(c, 5, hy + 7, 1.6); c.fill();       // the nose stud
  c.fillStyle = '#a8343c'; c.strokeStyle = '#231b1b'; c.lineWidth = 1.6;
  if (ex === 'shock') { ell(c, 0, hy + 19, 4.5, 6); c.fill(); c.stroke(); }
  else if (ex === 'grin') { c.beginPath(); c.moveTo(-9, hy + 15); c.quadraticCurveTo(0, hy + 26, 9, hy + 15); c.closePath(); c.fill(); c.stroke(); }
  else if (ex === 'smug') { c.beginPath(); c.moveTo(-8, hy + 17); c.quadraticCurveTo(2, hy + 22, 10, hy + 14); c.stroke(); }
  else if (ex === 'sus') { c.beginPath(); c.moveTo(-7, hy + 18); c.quadraticCurveTo(0, hy + 16, 7, hy + 18); c.stroke(); }
  else { c.beginPath(); c.moveTo(-7, hy + 16); c.quadraticCurveTo(0, hy + 21, 7, hy + 16); c.stroke(); }
  c.restore();
}

// ---------------------------------------------------------------- the twist: a generic Greek scholar (silhouette, no likeness) with a crown
function scholar(c, t, k) {
  if (k <= 0) return; c.save(); c.translate(W / 2, 640); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  circ(c, 0, -10, 130); c.fillStyle = 'rgba(241,229,200,0.94)'; c.fill(); c.lineWidth = 4; c.strokeStyle = NAV; c.stroke();
  c.fillStyle = '#26324f';
  c.beginPath(); c.moveTo(-64, 110); c.quadraticCurveTo(-62, 14, -26, 4); c.lineTo(26, 4); c.quadraticCurveTo(62, 14, 64, 110); c.closePath(); c.fill();   // the toga
  c.strokeStyle = 'rgba(241,229,200,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-26, 8); c.quadraticCurveTo(10, 50, 50, 104); c.stroke();            // a drape fold
  circ(c, 0, -36, 32); c.fill();                                                                                                                          // the head
  c.beginPath(); c.moveTo(-24, -24); c.quadraticCurveTo(-20, 18, 0, 22); c.quadraticCurveTo(20, 18, 24, -24); c.closePath(); c.fill();                    // the beard
  // the raised arm holding a crown
  const sw = Math.sin(t * 5) * 4; c.lineWidth = 15; c.lineCap = 'round'; c.strokeStyle = '#26324f'; c.beginPath(); c.moveTo(42, 22); c.lineTo(70, -20); c.lineTo(78 + sw * 0.3, -64); c.stroke();
  c.save(); c.translate(80 + sw * 0.3, -86); c.rotate(0.15);
  cel(c, () => { c.beginPath(); c.moveTo(-24, 12); c.lineTo(-26, -10); c.lineTo(-13, 2); c.lineTo(0, -16); c.lineTo(13, 2); c.lineTo(26, -10); c.lineTo(24, 12); c.closePath(); }, '#f2c14e', '#c99224', [2, 0], 2);
  c.fillStyle = '#c62828'; circ(c, 0, 4, 3.5); c.fill(); c.restore();
  // water drops + "!"
  c.font = `900 40px ${EN}`; c.fillStyle = '#c62828'; c.textAlign = 'center'; c.textBaseline = 'middle';
  [[-88, -70], [-104, -4]].forEach(([x, y], i) => { const b = Math.sin(t * 4 + i) * 4; c.fillText('!', x, y + b); });
  for (let i = 0; i < 5; i++) { const p = (t * 0.9 + i / 5) % 1; c.save(); c.globalAlpha *= 1 - p; c.translate(-60 + i * 28, -80 + p * 60); c.beginPath(); c.moveTo(0, -6); c.quadraticCurveTo(5, 2, 0, 4); c.quadraticCurveTo(-5, 2, 0, -6); c.fillStyle = '#4f86b8'; c.fill(); c.restore(); }
  c.restore();
}
// ans1: the cut-away card: same 20 g, but the chain takes far more room
function roomCard(c, t, k, sk) {
  if (k <= 0) return; c.save(); c.translate(W / 2, 640); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 6; c.shadowBlur = 12; rr(c, -220, -120, 440, 250, 18); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 3; c.strokeStyle = NAV; c.stroke();
  // the "room" each one takes (dashed)
  c.setLineDash([8, 6]); c.lineWidth = 3; c.strokeStyle = '#1565c0';
  const rb = lerp(40, 82, ease.out(clamp(sk))); circ(c, -100, 6, rb); c.stroke(); circ(c, 110, 6, 40); c.stroke(); c.setLineDash([]);
  chainLump(c, -100, 24, 1.9, { silver: true });
  coin(c, 110, 12, 2);
  c.font = `900 20px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText('CHEN · 20 G', -100, -100); c.fillText('SIKKA · 20 G', 110, -100);
  c.font = `900 16px ${EN}`; c.fillStyle = '#7a7f86'; c.fillText('+ CHANDI', -100, 104);
  c.fillStyle = '#c99224'; c.fillText('SHUDDH SONA', 110, 104);
  c.restore();
}

// ---------------------------------------------------------------- the timeline
function times(L) {
  const T = s3Times(L, LINES), { A, B, Wd } = T;
  T.td = Wd('twist', 'कहते', 0.18) - 0.2; T.miss = Wd('twist', 'यूरेका', 0.92) - 0.15; T.arch = Wd('twist', 'आर्किमिडीज़', 0.4) - 0.1;
  T.chain = Wd('f1', 'चेन', 0.85) - 0.15; T.sunar = Wd('f1', 'सुनार', 0.15) - 0.05;
  T.chachi = Wd('hero', 'चाची', 0.12) - 0.05; T.mil = Wd('hero', 'मिलावट', 0.62) - 0.1;
  T.putC = Wd('act1', 'चेन', 0.28) - 0.1; T.putS = Wd('act1', 'सिक्का', 0.8) - 0.15; T.bar = Wd('act1', 'बराबर', 0.93) - 0.1;
  T.low0 = Wd('act2', 'पूरा', 0.3) - 0.05; T.touch = Math.max(Wd('act2', 'उतार', 0.8) + 0.15, T.low0 + 1.4);
  T.qm = A('q') + 0.4;
  T.jagah = Wd('ans1', 'ज़्यादा', 0.75) - 0.05;
  T.deep = A('ans2') + 0.05; T.dh = Wd('ans2', 'धकेलता', 0.4) - 0.15; T.more = Wd('ans2', 'उसे', 0.85) - 0.1;
  T.uthi = Wd('ans3', 'उठी', 0.12) - 0.2; T.sunarC = Wd('ans3', 'सुनार', 0.45) - 0.1; T.jw = Wd('ans3', 'सी', 0.8) - 0.05;
  return T;
}
// a damped spring through a list of [time, target] events
function springAt(ev, t) {
  let from = 0, to = 0, a0 = -1e3; const val = tt => to + (from - to) * Math.exp(-3.4 * (tt - a0)) * Math.cos(8 * (tt - a0));
  for (const [a, target] of ev) { if (t < a) break; from = val(a); to = target; a0 = a; }
  return val(t);
}
function state(t, T) {
  const { A } = T, o = {};
  o.th = springAt([[T.putC + 0.2, -0.22], [T.putS + 0.2, 0], [T.uthi, 0.24]], t) + (t > A('win') - 0.3 ? 0.015 * Math.sin(t * 1.6) : 0);
  o.py = lerp(PY0, PY_TOUCH, ease.inOut(seg(t, T.low0, T.touch))) + (PY_DEEP - PY_TOUCH) * ease.inOut(seg(t, T.deep, T.deep + 0.9));
  o.has = { chain: seg(t, T.putC, T.putC + 0.28), coin: seg(t, T.putS, T.putS + 0.28) };
  o.xa = 1 - 0.8 * seg(t, T.low0, T.low0 + 0.5);
  o.sub = seg(t, T.touch - 0.3, T.touch + 0.3);   // the pans are in the water: redraw them over it (half see-through)
  // Chacha
  o.ch = { pose: 'rest', expr: 'smile' };
  if (t >= A('f1') - 0.1 && t < A('hero')) o.ch = { pose: 'show', expr: 'proud', chain: true };
  if (t >= A('hero') && t < A('listen')) o.ch = { pose: 'finger', expr: 'stern' };
  if (t >= A('q') && t < T.td) o.ch.expr = 'smile';
  if (t >= T.td && t < A('cmt')) o.ch = { pose: 'cheeks', expr: 'shock' };
  if (t >= A('ans1') && t < T.uthi) o.ch = { pose: 'rest', expr: 'shock' };
  if (t >= T.uthi && t < A('outro') - 0.1) o.ch = { pose: 'wipe', expr: 'sweat' };
  // Chachi
  o.ci = { pose: 'rest', expr: 'smile' };
  if (t >= A('f1') - 0.1 && t < A('listen')) o.ci = { pose: 'cross', expr: 'sus' };
  if (t >= A('act1') && t < A('act2')) o.ci = { pose: 'point', expr: 'sus' };
  if (t >= A('act2') && t < A('q')) o.ci = { pose: 'lower', expr: 'smile' };
  if (t >= A('q') && t < T.td) o.ci = { pose: 'cross', expr: 'sus' };
  if (t >= T.td && t < A('cmt')) o.ci = { pose: 'cheeks', expr: 'shock' };
  if (t >= A('ans1') && t < T.uthi) o.ci = { pose: 'point', expr: 'smile' };
  if (t >= T.uthi && t < A('outro') - 0.1) o.ci = { pose: 'hips', expr: 'smug' };
  if (t >= T.jw && t < A('win')) o.ci.expr = 'grin';
  o.night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  return o;
}
function camAt(t, T) {
  const { A } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const WIDE = { x: 270, y: 480, z: 1 }, HC = { x: 120, y: 600, z: 1.9 }, HD = { x: 425, y: 600, z: 1.9 }, TZ = { x: 270, y: 450, z: 1.45 };
  const BKT = { x: 270, y: 545, z: 1.5 }, Q = { x: 270, y: 520, z: 1.2 }, DIVE = { x: 270, y: 470, z: 1.3 }, ANS = { x: 270, y: 575, z: 1.6 }, ANSC = { x: 270, y: 540, z: 1.2 };
  let cm;
  if (t < A('f1') - 0.1) cm = WIDE;
  else if (t < A('hero') - 0.1) cm = mixCam(WIDE, HC, k(A('f1') - 0.1, A('f1') + 0.6));
  else if (t < A('listen') - 0.1) cm = mixCam(HC, HD, k(A('hero') - 0.1, A('hero') + 0.6));
  else if (t < A('act2')) cm = mixCam(HD, TZ, k(A('listen') - 0.1, A('listen') + 0.6));
  else if (t < A('q') - 0.1) cm = mixCam(TZ, BKT, k(A('act2'), A('act2') + 1.2));
  else if (t < T.td) cm = mixCam(BKT, Q, k(A('q') - 0.1, A('q') + 0.7));
  else if (t < A('cmt') - 0.1) cm = mixCam(Q, DIVE, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(DIVE, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < A('ans2') - 0.1) cm = mixCam(WIDE, TZ, k(A('ans1') - 0.15, A('ans1') + 0.5));
  else if (t < T.jw - 0.1) cm = mixCam(TZ, ANS, k(A('ans2') - 0.1, A('ans2') + 0.6));
  else if (t < A('outro') - 0.1) cm = mixCam(ANS, ANSC, k(T.jw - 0.1, T.jw + 0.6));
  else cm = mixCam(ANSC, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}

// ---------------------------------------------------------------- the HUD: the kaanta + the weights
function hud(c, t, k, th, sunk) {
  if (k <= 0) return; c.save(); c.translate(W / 2, 205); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 4; c.shadowBlur = 8; rr(c, -175, -34, 350, 68, 14); c.fillStyle = 'rgba(19,41,90,0.94)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2.5; c.strokeStyle = GOLD; c.stroke();
  c.textAlign = 'center'; c.textBaseline = 'middle';
  const side = (x, name, up) => { c.font = `900 14px ${EN}`; c.fillStyle = '#cfd8e8'; c.fillText(name, x, -12); c.font = `900 22px ${EN}`; c.fillStyle = sunk ? (up ? '#ff8a80' : '#7CFC9A') : '#ffffff'; c.fillText(sunk ? (up ? '20 G ↑' : '20 G ↓') : '20 G', x, 12); };
  side(-110, 'CHEN', true); side(110, 'SIKKA', false);
  // the dial
  c.lineWidth = 3; c.strokeStyle = '#ffffff'; c.beginPath(); c.arc(0, 20, 34, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  for (let i = -2; i <= 2; i++) { const a = -Math.PI / 2 + i * 0.28; c.lineWidth = i ? 1.6 : 3; c.strokeStyle = i ? '#9fb0cc' : '#7CFC9A'; c.beginPath(); c.moveTo(Math.cos(a) * 28, 20 + Math.sin(a) * 28); c.lineTo(Math.cos(a) * 36, 20 + Math.sin(a) * 36); c.stroke(); }
  const a = -Math.PI / 2 + clamp(th * 2.6, -0.62, 0.62); c.lineWidth = 3.5; c.strokeStyle = Math.abs(th) < 0.03 ? '#7CFC9A' : '#ffcf40'; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, 20); c.lineTo(Math.cos(a) * 30, 20 + Math.sin(a) * 30); c.stroke(); c.fillStyle = GOLD; circ(c, 0, 20, 4); c.fill();
  c.restore();
}

// ---------------------------------------------------------------- the one scene
function world(c, t, cm, T, st) {
  aangan(c, t, cm);
  baltiBack(c);
  tarazu(c, t, st.py, st.th, st.has);
  baltiFront(c, st.xa);
  if (st.sub > 0) { const ex = BL * Math.cos(st.th), ey = BL * Math.sin(st.th); c.save(); c.globalAlpha *= 0.62 * st.sub;
    pan(c, 270 - ex, st.py - ey + STR, k => chainLump(c, 270 - ex, st.py - ey + STR + 2, 0.9), 1);
    pan(c, 270 + ex, st.py + ey + STR, k => coin(c, 270 + ex, st.py + ey + STR - 2, 0.95), 1); c.restore(); }
  ripples(c, t, [270 - BL * Math.cos(st.th), 270 + BL * Math.cos(st.th)], seg(t, T.touch - 0.2, T.touch + 0.2));
  const ex = BL * Math.cos(st.th), ey = BL * Math.sin(st.th);
  pushArrows(c, t, 270 - ex, st.py - ey + STR, 270 + ex, st.py + ey + STR, seg(t, T.dh, T.dh + 0.3) * (1 - seg(t, T.jw + 0.8, T.jw + 1.2)));
  chacha(c, t, CH.x, CH.y, CH.s, st.ch);
  chachi(c, t, CI.x, CI.y, CI.s, st.ci);
}
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T);
  inWorld(c, cm, () => world(c, t, cm, T, st));
  tint(c, '#24347a', 0.7 * st.night); stars(c, t, st.night, H * 0.14);
  if (st.night > 0) { const [x, y] = toS(cm, 410, 504); glow(c, x, y, 90 * cm.z, '#ffd27a', 0.35 * st.night); }
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.jw, 0.35);
  const ats = (x, y) => toS(cm, x, y);
  hud(c, t, hudK(t, T), st.th, t >= T.uthi);
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  { const [x, y] = ats(CH.x + 10, 520); tag(c, clamp(x, 90, 450), y, 'CHACHA', KK(t, A('f1') + 0.1, T.chain), { kind: 'white', cols: ['#c62828'], size: 22 }); }
  topTag(c, ['20 G SONE KI', 'CHEN!'], KK(t, T.chain - 0.05, A('hero')), { kind: 'tape', size: 28 });
  { const [x, y] = ats(CI.x - 10, 520); tag(c, clamp(x, 90, 450), y, 'CHACHI', KK(t, T.chachi, T.mil), { kind: 'white', cols: ['#c62828'], size: 22 }); }
  topTag(c, 'MILAWAT?', KK(t, T.mil, A('listen')), { kind: 'red', size: 34 });
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, ['EK TARAF CHEN', 'EK TARAF SIKKA'], KK(t, A('act1') + 0.1, T.bar), { kind: 'tape', size: 25 });
  topTag(c, 'VAZAN BARABAR ✓', KK(t, T.bar, A('act2')), { kind: 'green', size: 28 });
  topTag(c, 'AB PAANI MEIN!', KK(t, A('act2'), A('q')), { kind: 'tape', size: 30 });
  // the question
  topTag(c, ['AGAR CHANDI MILI HAI…', 'KAUN SA NEECHE?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 24 });
  { const qk = seg(t, T.qm, T.qm + 0.5) * (1 - seg(t, T.td, T.td + 0.15)), [x, y] = ats(270, st.py - 60), qs = clamp(8 + 6 * cm.z, 13, 24); qMarks(c, t, x, y - qs * 0.6, qk, qs); }
  s3Overlay(c, t, T, { opts: ['A) BARABAR', 'B) CHEN', 'C) SIKKA', 'D) DONO UPAR'], winner: WINNER, optY: [836, 900], twistArt: scholar, missTag: 'EUREKA!' });
  // the answer
  roomCard(c, t, seg(t, A('ans1') + 0.15, A('ans1') + 0.5) * (1 - seg(t, A('ans2') - 0.25, A('ans2') - 0.05)), seg(t, T.jagah - 0.2, T.jagah + 0.5));
  topTag(c, ['CHANDI = SONE SE HALKI', 'CHEN = ZYADA JAGAH'], KK(t, A('ans1'), A('ans2')), { kind: 'tape', size: 23 });
  topTag(c, ['PAANI UPAR DHAKELTA HAI', 'ZYADA JAGAH = ZYADA DHAKKA'], KK(t, A('ans2'), A('ans3')), { kind: 'tape', size: 21 });
  topTag(c, ['CHEN UPAR ↑', 'SIKKA NEECHE ↓'], KK(t, A('ans3'), A('win')), { kind: 'green', size: 26 });
  redStamp(c, W / 2, 790, 'SUNAR PAKDA GAYA!', seg(t, T.sunarC, T.sunarC + 0.3) * (1 - seg(t, T.jw - 0.25, T.jw - 0.05)), { size: 34 });
  answerTag(c, t, T, ['ANSWER:', 'C) SIKKA NEECHE'], T.jw, 790);
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-30-chain', bg: '#e8c98f', cover: 27.6,
  ambience: tl => [{ type: 'room', from: 0, to: tl.total, gain: 0.1 }, { type: 'birds', from: 0, to: tl.total, gain: 0.25 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES, oneTake: TAKE,
    sfx: [
      ...s3Sfx(K, TS),
      [s => TS(s).chain, 'sparkle', { gain: 0.7 }], [s => TS(s).chain + 0.1, 'coins', { n: 6 }],
      [s => TS(s).mil, 'pop', { f: 220, gain: 0.35 }],
      [s => TS(s).putC + 0.25, 'coins', { n: 8 }], [s => TS(s).putC + 0.3, 'creak', { dur: 0.5, gain: 0.25 }],
      [s => TS(s).putS + 0.25, 'metal', { gain: 0.1, len: 0.4, pitch: 1.6 }], [s => TS(s).putS + 0.3, 'creak', { dur: 0.5, gain: 0.2 }],
      [s => TS(s).bar, 'chime', { notes: [79, 84], gain: 0.5 }],
      [s => TS(s).low0, 'creak', { dur: 1.2, gain: 0.25 }], [s => TS(s).touch - 0.1, 'splash', { gain: 0.25 }],
      [s => TS(s).qm, 'sparkle', { gain: 0.4 }],
      [s => TS(s).arch, 'splash', { gain: 0.2 }],
      [s => TS(s).jagah, 'pop', { f: 520, gain: 0.25 }],
      [s => TS(s).deep, 'splash', { gain: 0.3 }], [s => TS(s).dh, 'riser', { dur: 1.2, gain: 0.12 }],
      [s => TS(s).uthi, 'creak', { dur: 0.8, gain: 0.35 }], [s => TS(s).uthi + 0.1, 'splash', { gain: 0.3 }],
      [s => TS(s).sunarC, 'impact', { gain: 0.5 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }], [s => TS(s).jw + 0.1, 'applause', { dur: 1.6, gain: 0.08 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
