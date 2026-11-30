// लड्डू चोर कौन?: "एक मौका" #22 (scripts/riddles-ek-mauka-types.md, T3), the Season 3 flow (shared parts: s3kit.mjs).
// Riddle (liar logic): Dadi's laddus are gone; 4 kids, 1 thief, and ONLY ONE of them tells the truth.
//   Pappu: "मैंने नहीं खाए" · Golu: "चिंटू ने खाए" · Chintu: "गोलू ने खाए" · Bunty: "गोलू सच बोल रहा है".
// Answer: C) Bunty. Bunty backs Golu → both true or both false → only one truth → both lie → Chintu is innocent.
// If Chintu were truthful (Golu the thief), Pappu's "मैंने नहीं खाए" would be true too → 2 truths → no. So Pappu is the
// one truth-teller: not Pappu, not Golu, not Chintu → Bunty. (Brute-forced: the only consistent thief.) Trap: A) Golu.
// One location: Dadi's aangan. The four statements stay on the wall as speech-bubble rows (the reference "board");
// the kids stand in a row below, Dadi with the empty dabba on the left. HUD: SACH (truth-tellers) "?" → "1".
// Voice: ONE natural take (s3kit TAKE), cut by alignment. Make it:  node make.mjs --reel=riddle22
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { FONT } from '../engine.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, KK, tint, stars, TAKE,
  tag, topTag, flipC, redStamp, confetti, NAV, GOLD, EN, PAPER } from '../s3kit.mjs';

const WINNER = WINNERS[22];
// ---------------------------------------------------------------- the script (one take: commas inside a line, a stop only at its end)
const { LINES, K } = s3Lines({
  winner: WINNER, take: true,
  setup: [
    { id: 'hero', text: 'दादी के डब्बे से सारे लड्डू ग़ायब हैं, घर में चार बच्चे, और चोर सिर्फ़ एक!', gap: 0.2 },
    { id: 'f1', text: 'और दादी जानती हैं, इन चारों में से, सच सिर्फ़ एक बोल रहा है।', gap: 0.2, wordTimes: [0.13, 0.33, 0.6, 0.88, 1.42, 1.69, 1.98, 2.12, 2.65, 3.12, 3.54, 3.7, 3.9, 4.05] },
  ],
  act: [
    { id: 'act1', text: 'पप्पू कहता है, मैंने नहीं खाए, और गोलू कहता है, चिंटू ने खाए।', gap: 0.3 },
    { id: 'act2', text: 'चिंटू कहता है, गोलू ने खाए, और बंटी कहता है, गोलू सच बोल रहा है।', gap: 0.35, wordTimes: [0.08, 0.38, 0.6, 1.0, 1.42, 1.62, 2.4, 2.58, 2.88, 3.25, 3.78, 4.15, 4.5, 4.8, 5.1] },
  ],
  q: { id: 'q', text: 'तो बताओ, लड्डू चोर कौन है?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— गोलू, बी— पप्पू, सी— बंटी, डी— चिंटू।', gap: 0.2, wordTimes: [0.14, 0.62, 1.25, 1.74, 2.37, 2.83, 3.41, 3.97] },
  ans: [
    { id: 'ans1', text: 'देखो, बंटी गोलू को सच्चा बता रहा है, तो ये दोनों, या साथ में सच्चे, या साथ में झूठे।', gap: 0.15 },
    { id: 'ans2', text: 'पर सच सिर्फ़ एक बोल रहा है, तो दोनों झूठे, यानी चिंटू ने नहीं खाए।', gap: 0.15, wordTimes: [0.09, 0.3, 0.45, 0.82, 1.31, 1.6, 1.8, 2.24, 2.4, 2.75, 3.5, 3.92, 4.2, 4.35, 4.5] },
    { id: 'ans3', text: 'अब अगर चिंटू सच्चा होता, तो पप्पू भी सच्चा होता, दो सच, नहीं चलेगा, तो सच्चा है पप्पू।', gap: 0.15, wordTimes: [0.1, 0.28, 0.55, 1.07, 1.25, 1.72, 1.9, 2.2, 2.32, 2.5, 3.04, 3.35, 4.11, 4.3, 4.89, 5.02, 5.2, 5.3] },
    { id: 'ans4', text: 'मतलब गोलू नहीं, चिंटू नहीं, पप्पू भी नहीं, तो बचा कौन, जवाब है सी, बंटी!', gap: 0.1, wordTimes: [0.21, 1.11, 1.5, 1.96, 2.35, 2.8, 3.05, 3.15, 3.75, 3.92, 4.15, 4.78, 5.05, 5.54, 6.2] },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the cast
const SKIN = '#e2a97b', INKF = '#1f1a2b';
const KIDS = [
  { name: 'PAPPU', hi: 'पप्पू', say: 'मैंने नहीं खाए!', shirt: '#2f7fd8', shorts: '#1f2f5a', hair: '#24180f', style: 'spiky', shoe: '#f6f6f6', x: 178 },
  { name: 'GOLU', hi: 'गोलू', say: 'चिंटू ने खाए!', shirt: '#f08a2c', shorts: '#4b2a1a', hair: '#3a2416', style: 'round', shoe: '#e53935', fat: 1.28, x: 284 },
  { name: 'CHINTU', hi: 'चिंटू', say: 'गोलू ने खाए!', shirt: '#3fae5a', shorts: '#2f3a5a', hair: '#1a1210', style: 'side', shoe: '#ffd54f', glasses: true, x: 386 },
  { name: 'BUNTY', hi: 'बंटी', say: 'गोलू सच बोल रहा है!', shirt: '#d84343', shorts: '#2a2a3a', hair: '#2c1b12', style: 'curly', shoe: '#42a5f5', x: 484 },
];
const FEET = 905, DADI_X = 72;
const ROWY = [280, 362, 444, 526], RULEY = 604;
const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

function hair(c, KD, hy, lw) {
  const hc = KD.hair, sh = S(hc, 0.3);
  if (KD.style === 'spiky') {
    const P = [[-25, 3], [-27, -9], [-32, -15], [-21, -18], [-24, -29], [-11, -24], [-7, -35], [2, -26], [11, -35], [13, -24], [25, -29], [21, -17], [31, -13], [25, -4], [25, 3],
      [18, -8], [8, -12], [-3, -9], [-13, -12], [-21, -5]];
    cel(c, () => poly(c, P.map(([x, y]) => [x, hy + y])), hc, sh, [-2, 2], lw);
  } else if (KD.style === 'round') {
    cel(c, () => { c.beginPath(); c.moveTo(-25, hy + 3); c.bezierCurveTo(-31, hy - 32, 31, hy - 32, 25, hy + 3); c.quadraticCurveTo(21, hy - 10, 11, hy - 9);
      c.quadraticCurveTo(1, hy - 15, -8, hy - 8); c.quadraticCurveTo(-18, hy - 13, -25, hy + 3); c.closePath(); }, hc, sh, [-2, 2], lw);
    c.strokeStyle = hc; c.lineWidth = 3.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(2, hy - 23); c.quadraticCurveTo(6, hy - 35, 13, hy - 30); c.stroke();
  } else if (KD.style === 'side') {
    cel(c, () => { c.beginPath(); c.moveTo(-25, hy + 4); c.bezierCurveTo(-30, hy - 30, 28, hy - 34, 26, hy + 2); c.quadraticCurveTo(22, hy - 14, 4, hy - 14);
      c.quadraticCurveTo(-8, hy - 6, -18, hy - 12); c.quadraticCurveTo(-23, hy - 4, -25, hy + 4); c.closePath(); }, hc, sh, [-2, 2], lw);
    c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-6, hy - 22); c.quadraticCurveTo(4, hy - 25, 14, hy - 20); c.stroke();
  } else {   // curly
    const P = [[-22, -4], [-24, -16], [-16, -25], [-5, -29], [7, -28], [17, -24], [23, -14], [22, -3]];
    cel(c, () => { c.beginPath(); for (const [x, y] of P) { c.moveTo(x + 9, hy + y); c.arc(x, hy + y, 9, 0, Math.PI * 2); } }, hc, sh, [-2, 2], lw);
  }
}
const EXP = {
  neutral: { br: 0, eye: 1, m: 'smile' }, smug: { br: -0.15, eye: 0.78, m: 'smirk' }, happy: { br: 0.25, eye: 'arc', m: 'grin' },
  nervous: { br: 0.45, eye: 1, m: 'wavy', sweat: true }, shock: { br: 0.5, eye: 1.3, m: 'o', pupil: 0.6 }, sad: { br: 0.5, eye: 0.85, m: 'frown' },
  angry: { br: -0.6, eye: 1, m: 'shout' }, think: { br: 0.3, eye: 1, m: 'side', look: [0.6, -0.7] }, talk: { br: 0.1, eye: 1, m: 'talk' },
};
function face(c, hy, ex, t, seed, glasses) {
  const E = EXP[ex] || EXP.neutral, ink = INKF, blink = E.eye !== 'arc' && ((t + seed) % 3.4) < 0.11;
  c.lineCap = 'round'; c.lineJoin = 'round';
  for (const sd of [-1, 1]) { circ(c, sd * 14, hy + 8, 4.5); c.fillStyle = 'rgba(240,110,110,0.35)'; c.fill(); }
  for (const sd of [-1, 1]) {
    const ex0 = sd * 9, ey = hy + 1;
    if (E.eye === 'arc') { c.strokeStyle = ink; c.lineWidth = 2.6; c.beginPath(); c.arc(ex0, ey + 2, 5, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
    else if (blink) { c.strokeStyle = ink; c.lineWidth = 2.4; c.beginPath(); c.moveTo(ex0 - 5, ey); c.lineTo(ex0 + 5, ey); c.stroke(); }
    else { const e = E.eye; ell(c, ex0, ey, 5.2 * e, 6.4 * e); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = ink; c.stroke();
      const lk = E.look || [0, 0.1]; circ(c, ex0 + lk[0] * 2, ey + lk[1] * 2, 3.1 * (E.pupil || 1)); c.fillStyle = ink; c.fill();
      circ(c, ex0 + lk[0] * 2 - 1, ey + lk[1] * 2 - 1.2, 1); c.fillStyle = '#ffffff'; c.fill(); }
    if (glasses) { c.strokeStyle = '#222'; c.lineWidth = 2; circ(c, ex0, ey, 8); c.stroke(); }
  }
  if (glasses) { c.beginPath(); c.moveTo(-1, hy + 1); c.lineTo(1, hy + 1); c.stroke(); }
  c.strokeStyle = ink; c.lineWidth = 2.6;
  for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 4, hy - 10 - E.br * 5); c.lineTo(sd * 14, hy - 10 + E.br * 2.5); c.stroke(); }
  const my = hy + 12; c.lineWidth = 2.2;
  if (E.m === 'smile') { c.beginPath(); c.arc(0, my - 3, 5.5, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke(); }
  else if (E.m === 'smirk') { c.beginPath(); c.moveTo(-5, my + 1); c.quadraticCurveTo(2, my + 3, 8, my - 3); c.stroke(); }
  else if (E.m === 'grin') { c.beginPath(); c.moveTo(-9, my - 3); c.quadraticCurveTo(0, my + 12, 9, my - 3); c.closePath(); c.fillStyle = '#7a2424'; c.fill();
    c.save(); c.clip(); ell(c, 0, my + 6, 5, 3.5); c.fillStyle = '#f08a8a'; c.fill(); c.fillStyle = '#ffffff'; c.fillRect(-9, my - 4, 18, 3); c.restore(); c.stroke(); }
  else if (E.m === 'talk') { const o = 2 + Math.abs(Math.sin(t * 13)) * 4; ell(c, 0, my, 5, o); c.fillStyle = '#7a2424'; c.fill(); c.stroke(); }
  else if (E.m === 'wavy') { c.beginPath(); c.moveTo(-6, my); for (let i = 1; i <= 4; i++) c.lineTo(-6 + i * 3, my + (i % 2 ? -2 : 1)); c.stroke(); }
  else if (E.m === 'o') { ell(c, 0, my + 1, 4, 5.5); c.fillStyle = '#5a1a1a'; c.fill(); c.stroke(); }
  else if (E.m === 'frown') { c.beginPath(); c.arc(0, my + 5, 5.5, 1.2 * Math.PI, 1.8 * Math.PI); c.stroke(); }
  else if (E.m === 'shout') { ell(c, 0, my + 1, 6.5, 6); c.fillStyle = '#7a2424'; c.fill(); c.stroke(); c.fillStyle = '#ffffff'; c.fillRect(-4.5, my - 4, 9, 2.5); }
  else if (E.m === 'side') { c.beginPath(); c.moveTo(-2, my + 1); c.lineTo(7, my - 1); c.stroke(); }
  if (E.sweat) { c.save(); c.translate(23, hy - 15); c.beginPath(); c.moveTo(0, -6); c.quadraticCurveTo(5, 2, 0, 5); c.quadraticCurveTo(-5, 2, 0, -6); c.fillStyle = '#8fd3ff'; c.fill(); c.lineWidth = 1.4; c.strokeStyle = ink; c.stroke(); c.restore(); }
}
function head(c, KD, hy, ex, t, seed, lw) {
  for (const sd of [-1, 1]) cel(c, () => circ(c, sd * 24, hy + 2, 5.5), SKIN, S(SKIN, 0.25), [-1, 1], lw);
  cel(c, () => circ(c, 0, hy, 24), SKIN, S(SKIN, 0.2), [-3, 2], lw);
  hair(c, KD, hy, lw);
  face(c, hy, ex, t, seed, KD.glasses);
}
// a standing kid; y = feet. o.pose 'stand' | 'wave' | 'point' | 'hands' | 'shrug'; o.expr; o.crumbs
function kid(c, x, y, s, KD, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const t = o.t || 0, pose = o.pose || 'stand', fat = KD.fat || 1, lw = 2.6, sk = S(SKIN, 0.25), bob = Math.sin(t * 2.4 + KD.x) * 1.2 + (o.hop ? -Math.abs(Math.sin(t * 9)) * 5 : 0);
  ell(c, 0, 0, 25 * fat, 6); c.fillStyle = 'rgba(20,10,0,0.28)'; c.fill();
  for (const sd of [-1, 1]) {
    const hip = [sd * 8 * fat, -30 + bob], foot = [sd * 9 * fat, 0], knee = lerp2(hip, foot, 0.5);
    cel(c, () => capsule(c, hip, knee, 9.5, 8.5), SKIN, sk, [-1, 1], lw);
    cel(c, () => capsule(c, knee, foot, 8.5, 7.5), SKIN, sk, [-1, 1], lw);
    cel(c, () => ell(c, foot[0] + sd * 1.5, -1, 8.5, 5), KD.shoe, S(KD.shoe, 0.3), [0, 1.5], lw);
  }
  cel(c, () => rr(c, -15 * fat, -41 + bob, 30 * fat, 14, 4), KD.shorts, S(KD.shorts, 0.3), [-2, 1], lw);
  cel(c, () => rr(c, -17 * fat, -65 + bob, 34 * fat, 31, 8 * fat), KD.shirt, S(KD.shirt, 0.28), [-3, 1], lw);
  if (o.crumbs > 0) { c.save(); c.globalAlpha *= o.crumbs; const g = rng(9); for (let i = 0; i < 9; i++) { circ(c, -12 + g() * 24, -60 + g() * 22 + bob, 1.8 + g() * 1.4); c.fillStyle = i % 2 ? '#f6a426' : '#ffcc66'; c.fill(); } c.restore(); }
  const shY = -60 + bob, wv = Math.sin(t * 9) * 6;
  for (const sd of [-1, 1]) {
    const sh = [sd * 15 * fat, shY]; let el, hd;
    if (pose === 'wave' && sd === 1) { el = [26 * fat, shY - 14]; hd = [30 * fat + wv * 0.4, shY - 32]; }
    else if (pose === 'point' && sd === -1) { el = [-29, shY - 8]; hd = [-42, shY - 20]; }
    else if (pose === 'hands') { el = [sd * 24 * fat, shY - 10]; hd = [sd * 22 * fat, shY - 28]; }
    else if (pose === 'shrug') { el = [sd * 27 * fat, shY + 6]; hd = [sd * 33 * fat, shY - 6]; }
    else { el = [sd * 21 * fat, shY + 13]; hd = [sd * 22 * fat, shY + 27]; }
    cel(c, () => capsule(c, sh, el, 8.5, 7.5), SKIN, sk, [-1, 1], lw);
    cel(c, () => capsule(c, el, hd, 7.5, 7), SKIN, sk, [-1, 1], lw);
    cel(c, () => circ(c, hd[0], hd[1], 5.3), SKIN, sk, [-1, 1], lw);
    cel(c, () => capsule(c, sh, lerp2(sh, el, 0.55), 11, 10), KD.shirt, S(KD.shirt, 0.28), [-1, 1], lw);
  }
  head(c, KD, -86 + bob, o.expr || 'neutral', t, KD.x * 0.01, lw);
  if (o.crumbs > 0) { c.save(); c.globalAlpha *= o.crumbs; circ(c, 8, -72 + bob, 1.8); c.fillStyle = '#f6a426'; c.fill(); circ(c, 11, -70 + bob, 1.3); c.fill(); c.restore(); }
  c.restore();
}
// Dadi: grey bun, round glasses, a cream saree with a maroon border, the empty steel dabba in her hands. y = feet
function dadi(c, x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const t = o.t || 0, lw = 2.6, sk = '#d9a37a', skS = S(sk, 0.22), bob = Math.sin(t * 1.8) * 1;
  ell(c, 0, 0, 34, 7); c.fillStyle = 'rgba(20,10,0,0.28)'; c.fill();
  // the saree (a long A-line) + the pallu over the shoulder
  cel(c, () => { c.beginPath(); c.moveTo(-20, -100 + bob); c.lineTo(20, -100 + bob); c.quadraticCurveTo(34, -40, 32, -2); c.lineTo(-32, -2); c.quadraticCurveTo(-34, -40, -20, -100 + bob); c.closePath(); }, '#f3ead6', '#d8ccb0', [-3, 1], lw);
  c.fillStyle = '#8e2430'; c.fillRect(-32, -12, 64, 9);
  cel(c, () => { c.beginPath(); c.moveTo(-20, -100 + bob); c.lineTo(6, -100 + bob); c.lineTo(28, -30); c.lineTo(14, -26); c.closePath(); }, '#e9dcc0', '#cdbf9e', [0, 0], lw);
  c.strokeStyle = '#8e2430'; c.lineWidth = 3; c.beginPath(); c.moveTo(6, -100 + bob); c.lineTo(28, -31); c.stroke();
  // arms + the dabba
  const jy = -64 + bob + (o.shake ? Math.sin(t * 20) * 2 : 0);
  for (const sd of [-1, 1]) { const sh = [sd * 18, -96 + bob], el = [sd * 26, -74 + bob], hd = [sd * 15, jy + 4];
    cel(c, () => capsule(c, sh, el, 8, 7), '#f3ead6', '#d8ccb0', [-1, 1], lw); cel(c, () => capsule(c, el, hd, 7, 6.5), sk, skS, [-1, 1], lw); }
  cel(c, () => rr(c, -15, jy - 14, 30, 34, 5), '#c9d1d8', '#9aa4ad', [-3, 1], lw);
  ell(c, 0, jy - 14, 15, 4); c.fillStyle = '#5a646d'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INKF; c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(-10, jy - 8, 4, 24);
  for (const sd of [-1, 1]) cel(c, () => circ(c, sd * 15, jy + 4, 5.5), sk, skS, [-1, 1], lw);
  if (o.empty > 0) { c.save(); c.globalAlpha *= o.empty; c.font = `900 10px ${EN}`; c.fillStyle = '#7a8aa0'; c.textAlign = 'center'; c.fillText('KHAALI', 0, jy + 10); c.restore(); }
  // the head
  const hy = -122 + bob;
  cel(c, () => circ(c, 0, hy - 24, 10), '#d9d9d9', '#b8b8b8', [-1, 1], lw);   // the bun
  for (const sd of [-1, 1]) cel(c, () => circ(c, sd * 22, hy + 2, 5), sk, skS, [-1, 1], lw);
  cel(c, () => circ(c, 0, hy, 22), sk, S(sk, 0.18), [-3, 2], lw);
  cel(c, () => { c.beginPath(); c.moveTo(-23, hy + 2); c.bezierCurveTo(-26, hy - 28, 26, hy - 28, 23, hy + 2); c.quadraticCurveTo(14, hy - 12, 0, hy - 14); c.quadraticCurveTo(-14, hy - 12, -23, hy + 2); c.closePath(); }, '#e0e0e0', '#bdbdbd', [-1, 1], lw);
  c.fillStyle = '#c62828'; circ(c, 0, hy - 9, 2.2); c.fill();
  const ex = o.expr || 'angry';
  for (const sd of [-1, 1]) { const ex0 = sd * 8, ey = hy + 1;
    if (ex === 'happy') { c.strokeStyle = INKF; c.lineWidth = 2.2; c.beginPath(); c.arc(ex0, ey + 2, 3.5, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
    else { circ(c, ex0, ey, ex === 'shock' ? 3.2 : 2.4); c.fillStyle = INKF; c.fill(); }
    c.strokeStyle = '#6a4a2a'; c.lineWidth = 1.8; circ(c, ex0, ey, 7); c.stroke(); }
  c.beginPath(); c.moveTo(-1, hy + 1); c.lineTo(1, hy + 1); c.stroke();
  c.strokeStyle = INKF; c.lineWidth = 2.2;
  if (ex === 'angry') { for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 3, hy - 6); c.lineTo(sd * 13, hy - 10); c.stroke(); } c.beginPath(); c.arc(0, hy + 15, 5, 1.2 * Math.PI, 1.8 * Math.PI); c.stroke(); }
  else if (ex === 'shock') { ell(c, 0, hy + 12, 3.5, 4.5); c.fillStyle = '#5a1a1a'; c.fill(); c.stroke(); }
  else { c.beginPath(); c.arc(0, hy + 8, 5, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke(); }
  c.restore();
}

// ---------------------------------------------------------------- the set
function room(c, t, cm) {
  const v = view(cm);
  c.fillStyle = '#ecd3ae'; c.fillRect(v.x0, v.y0, v.x1 - v.x0, 700 - v.y0);
  c.fillStyle = 'rgba(160,100,50,0.05)'; for (let x = -40; x < 600; x += 44) c.fillRect(x, -200, 22, 900);
  // a window with a grill (top right) and a hanging calendar (top left)
  cel(c, () => rr(c, 410, 26, 108, 128, 6), '#7a4a2b', '#5a321c', [3, 0], 2.4);
  c.fillStyle = lin(c, 0, 34, 0, 146, [[0, '#7cc6f2'], [1, '#cdeefe']]); c.fillRect(420, 36, 88, 108);
  c.strokeStyle = '#3a2a1a'; c.lineWidth = 2; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(420 + i * 22, 36); c.lineTo(420 + i * 22, 144); c.stroke(); } c.beginPath(); c.moveTo(420, 90); c.lineTo(508, 90); c.stroke();
  cel(c, () => rr(c, 22, 132, 62, 82, 3), '#fff8e8', '#e6dcc4', [2, 0], 2);
  c.fillStyle = '#c62828'; c.fillRect(22, 132, 62, 16); c.font = `900 9px ${EN}`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('2026', 53, 140);
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 1; for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) { c.strokeRect(26 + q * 10.8, 154 + r * 14, 10.8, 14); }
  // the lower wall + the floor
  c.fillStyle = '#c8885a'; c.fillRect(v.x0, 700, v.x1 - v.x0, 180); c.fillStyle = '#b07548'; c.fillRect(v.x0, 696, v.x1 - v.x0, 8);
  c.fillStyle = '#a4473a'; c.fillRect(v.x0, 860, v.x1 - v.x0, v.y1 - 860);
  c.strokeStyle = 'rgba(0,0,0,0.15)'; c.lineWidth = 1.5; for (let x = -60; x < 620; x += 60) { c.beginPath(); c.moveTo(x, 860); c.lineTo(x - 40, v.y1); c.stroke(); } for (let y = 890; y < v.y1; y += 34) { c.beginPath(); c.moveTo(v.x0, y); c.lineTo(v.x1, y); c.stroke(); }
}
// a statement row: the kid's face + name, then a speech bubble with the words (typed in by p)
function row(c, t, i, k, p, st) {
  if (k <= 0) return; const KD = KIDS[i], y = ROWY[i];
  c.save(); c.globalAlpha *= clamp(k * 3); const sc = ease.back(clamp(k)); c.translate(270, y); c.scale(sc, sc); c.translate(-270, -y);
  // highlight of the row being spoken / pointed at
  if (st.hl[i] > 0) { glow(c, 300, y, 220, GOLD, 0.35 * st.hl[i]); }
  // the face
  c.save(); c.translate(64, y + 6); c.scale(0.82, 0.82); head(c, KD, 0, st.expr[i] || 'neutral', t, i, 2.4); c.restore();
  tag(c, 64, y + 34, KD.name, 1, { kind: 'white', size: 11, rot: 0 });
  // the bubble
  c.save(); c.shadowColor = 'rgba(0,0,0,0.25)'; c.shadowOffsetY = 4; c.shadowBlur = 8;
  rr(c, 112, y - 30, 404, 60, 16); c.fillStyle = '#ffffff'; c.fill(); c.shadowColor = 'transparent';
  c.beginPath(); c.moveTo(114, y - 6); c.lineTo(98, y + 2); c.lineTo(114, y + 10); c.fill();
  c.lineWidth = 2.5; c.strokeStyle = st.hl[i] > 0.5 ? GOLD : 'rgba(28,42,77,0.25)'; rr(c, 112, y - 30, 404, 60, 16); c.stroke(); c.restore();
  // the words, typed in
  c.save(); c.font = `800 28px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; const w = c.measureText(KD.say).width;
  c.beginPath(); c.rect(130, y - 30, (w + 10) * clamp(p), 60); c.clip(); c.fillStyle = NAV; c.fillText(KD.say, 132, y + 2); c.restore();
  // the verdict marks (answer)
  if (st.no[i] > 0) { c.save(); c.globalAlpha *= clamp(st.no[i] * 2); c.strokeStyle = 'rgba(211,47,47,0.85)'; c.lineWidth = 4; c.beginPath(); c.moveTo(130, y + 2); c.lineTo(130 + (w + 6) * ease.out(clamp(st.no[i])), y + 2); c.stroke(); c.restore();
    redStamp(c, 462, y, 'JHOOTH', st.no[i], { size: 20, rot: -0.15 }); }
  if (st.yes[i] > 0) redStamp(c, 462, y, 'SACH ✓', st.yes[i], { size: 20, rot: -0.12, col: '#2e8b57' });
  c.restore();
}

// ---------------------------------------------------------------- the timeline
function times(L) {
  const T = s3Times(L, LINES), { A, B, Wd } = T;
  const Wl = (id, w, fb) => { const ws = L.words(id); for (let i = ws.length - 1; i >= 0; i--) if (ws[i].w.includes(w)) return A(id) + ws[i].t; return A(id) + (B(id) - A(id)) * fb; };
  T.Wl = Wl;
  T.dabba = Wd('hero', 'डब्बे', 0.15) - 0.05; T.gayab = Wd('hero', 'ग़ायब', 0.35) - 0.05; T.ch4 = Wd('hero', 'चार', 0.6) - 0.05; T.chor = Wd('hero', 'चोर', 0.82) - 0.05;
  T.rule = Wd('f1', 'सच', 0.7) - 0.05;
  // the rows: each pops on its speaker's name and types in until the next name
  T.rp = [Wd('act1', 'पप्पू', 0.02) - 0.05, Wd('act1', 'गोलू', 0.55) - 0.05, Wd('act2', 'चिंटू', 0.02) - 0.05, Wd('act2', 'बंटी', 0.55) - 0.05];
  T.re = [Wd('act1', 'और', 0.45) - 0.1, B('act1'), Wd('act2', 'और', 0.45) - 0.1, B('act2')];
  T.team = Wd('ans1', 'दोनों', 0.55) - 0.1; T.jh = Wd('ans2', 'झूठे', 0.5) - 0.05; T.chin = Wd('ans2', 'चिंटू', 0.8) - 0.05;
  T.do2 = Wd('ans3', 'दो', 0.5) - 0.05; T.nahi = Wd('ans3', 'चलेगा', 0.65) - 0.05; T.pap = Wl('ans3', 'पप्पू', 0.92) - 0.05;
  T.x = [Wd('ans4', 'पप्पू', 0.4) - 0.05, Wd('ans4', 'गोलू', 0.08) - 0.05, Wd('ans4', 'चिंटू', 0.24) - 0.05];   // crossed out in the order spoken: Golu, Chintu, Pappu
  T.bacha = Wd('ans4', 'बचा', 0.5) - 0.05; T.jw = Wl('ans4', 'बंटी', 0.92) - 0.05;
  return T;
}
function state(t, T) {
  const { A, B } = T, k = (a, d = 0.3) => seg(t, a, a + d);
  const o = { hl: [0, 0, 0, 0], expr: ['neutral', 'neutral', 'neutral', 'neutral'], no: [0, 0, 0, 0], yes: [0, 0, 0, 0], pose: ['stand', 'stand', 'stand', 'stand'], kexpr: ['neutral', 'smug', 'think', 'neutral'], gone: [0, 0, 0, 0] };
  // who is speaking (act): highlight + talking
  for (let i = 0; i < 4; i++) if (t >= T.rp[i] && t < T.re[i] + 0.15) { o.hl[i] = 1; o.expr[i] = 'talk'; o.kexpr[i] = 'talk'; o.pose[i] = 'wave'; }
  if (t >= A('q') && t < A('ans1')) o.kexpr = ['nervous', 'smug', 'think', 'neutral'];
  if (t >= T.td && t < A('cmt')) o.kexpr = ['shock', 'shock', 'shock', 'shock'];
  // the answer
  if (t >= A('ans1') && t < T.jh) { o.hl[1] = o.hl[3] = KK(t, A('ans1'), T.jh); }
  o.no[1] = o.no[3] = k(T.jh, 0.35); o.no[2] = k(T.nahi, 0.35); o.yes[0] = k(T.pap, 0.35);
  if (t >= T.jh) { o.expr[1] = o.expr[3] = 'nervous'; }
  if (t >= T.chin) { o.kexpr[2] = 'happy'; }
  if (t >= T.pap) { o.expr[0] = 'happy'; o.kexpr[0] = 'smug'; }
  for (let i = 0; i < 3; i++) o.gone[i] = k(T.x[i], 0.3) * (1 - seg(t, T.jw + 0.6, T.jw + 1.0));
  o.crumbs = k(T.bacha + 0.3, 0.4);
  if (t >= T.bacha) { o.kexpr[3] = 'nervous'; o.pose[3] = 'shrug'; }
  if (t >= T.jw) { o.kexpr = ['happy', 'happy', 'happy', 'nervous']; o.pose = ['point', 'point', 'point', 'shrug']; }
  o.dexpr = t < T.jw ? (t >= T.td && t < A('cmt') ? 'shock' : 'angry') : 'happy';
  o.night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  o.spot = seg(t, T.bacha, T.bacha + 0.4) * (1 - seg(t, A('win') - 0.2, A('win')));
  o.sach = t < T.pap ? '?' : '1';
  return o;
}
function camAt(t, T) {
  const { A } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const WIDE = { x: 270, y: 480, z: 1 }, DADI = { x: 110, y: 790, z: 2.3 }, KIDSC = { x: 330, y: 820, z: 1.35 }, BOARD = { x: 280, y: 470, z: 1.06 };
  const DIVE = { x: 330, y: 840, z: 1.45 }, TEAM = { x: 272, y: 420, z: 1.12 }, BUNTY = { x: 470, y: 820, z: 2.1 }, ANSC = { x: 300, y: 560, z: 1.05 };
  let cm;
  if (t < A('hero') - 0.1) cm = WIDE;
  else if (t < T.ch4 - 0.1) cm = mixCam(WIDE, DADI, k(A('hero') - 0.1, A('hero') + 0.6));
  else if (t < A('f1') - 0.1) cm = mixCam(DADI, KIDSC, k(T.ch4 - 0.1, T.ch4 + 0.6));
  else if (t < T.td) cm = mixCam(KIDSC, BOARD, k(A('f1') - 0.1, A('f1') + 0.8));
  else if (t < A('cmt') - 0.1) cm = mixCam(BOARD, DIVE, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(DIVE, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < A('ans3') - 0.1) cm = mixCam(WIDE, TEAM, k(A('ans1') - 0.15, A('ans1') + 0.45));
  else if (t < T.bacha - 0.1) cm = mixCam(TEAM, BOARD, k(A('ans3') - 0.1, A('ans3') + 0.5));
  else if (t < T.jw + 0.5) cm = mixCam(BOARD, BUNTY, k(T.bacha - 0.1, T.bacha + 0.45));
  else if (t < A('outro') - 0.1) cm = mixCam(BUNTY, ANSC, k(T.jw + 0.5, T.jw + 1.1));
  else cm = mixCam(ANSC, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}
// the Golu + Bunty bracket ("EK TEAM")
function teamBracket(c, k) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); const p = ease.out(clamp(k)), x = 526, y1 = ROWY[1], y3 = ROWY[3];
  c.strokeStyle = GOLD; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 10, y1); c.lineTo(x, y1); c.lineTo(x, lerp(y1, y3, p)); if (p > 0.98) c.lineTo(x - 10, y3); c.stroke();
  c.restore();
}

// ---------------------------------------------------------------- the one scene
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T);
  inWorld(c, cm, () => {
    room(c, t, cm);
    // the rule strip under the board
    tag(c, 300, RULEY, 'SIRF 1 SACH BOL RAHA HAI', seg(t, T.rule, T.rule + 0.35) * (1 - st.spot), { kind: 'red', size: 22, rot: -0.01 });
    for (let i = 0; i < 4; i++) row(c, t, i, seg(t, T.rp[i], T.rp[i] + 0.3), seg(t, T.rp[i] + 0.25, T.re[i]), st);
    teamBracket(c, seg(t, T.team, T.team + 0.5) * (1 - seg(t, A('ans3') - 0.2, A('ans3'))));
    // the people
    dadi(c, DADI_X, FEET, 1.05, { t, expr: st.dexpr, empty: seg(t, T.dabba + 0.3, T.dabba + 0.6) * (1 - seg(t, A('f1'), A('f1') + 0.3)), shake: t > T.gayab && t < T.gayab + 0.6 });
    if (st.spot > 0) { c.save(); c.globalAlpha = st.spot; c.fillStyle = 'rgba(10,14,30,0.45)'; c.fillRect(-200, 660, 940, 500); c.restore(); }
    KIDS.forEach((KD, i) => {
      kid(c, KD.x, FEET, 0.98, KD, { t, pose: st.pose[i], expr: st.kexpr[i], crumbs: i === 3 ? st.crumbs : 0, hop: i === 3 && t > T.jw && t < A('win') });
      if (i === 3 && st.spot > 0) glow(c, KD.x, FEET - 60, 110, '#fff3c0', 0.6 * st.spot);
      if (st.gone[i] > 0 && i < 3) { c.save(); c.globalAlpha *= st.gone[i]; c.strokeStyle = 'rgba(211,47,47,0.9)'; c.lineWidth = 6; c.lineCap = 'round';
        const s2 = ease.back(clamp(st.gone[i])) * 22; c.beginPath(); c.moveTo(KD.x - s2, FEET - 110 - s2); c.lineTo(KD.x + s2, FEET - 110 + s2); c.moveTo(KD.x + s2, FEET - 110 - s2); c.lineTo(KD.x - s2, FEET - 110 + s2); c.stroke(); c.restore(); }
    });
  });
  tint(c, '#24347a', 0.72 * st.night); stars(c, t, st.night * 0.6, 160);
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.jw, 0.35);
  const ats = (x, y) => toS(cm, x, y), hk = hudK(t, T);
  flipC(c, W / 2, 205, 'SACH BOLNE WALE', st.sach, hk, { chg: t < T.pap ? t - A('listen') : t - T.pap, col: st.sach === '1' ? '#7CFC9A' : '#ffffff' });
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  topTag(c, ['DADI KE LADDU', 'GAYAB!'], KK(t, T.dabba, T.ch4), { kind: 'red', size: 26 });
  topTag(c, ['4 BACHCHE,', '1 CHOR!'], KK(t, T.ch4, A('f1')), { kind: 'tape', size: 28 });
  { const [x, y] = ats(DADI_X, FEET - 175); tag(c, x + 20, y, 'DADI', KK(t, A('hero') + 0.3, T.ch4), { kind: 'white', cols: ['#c62828'], size: 20 }); }
  KIDS.forEach((KD, i) => { const [x, y] = ats(KD.x, FEET - 130); tag(c, x, y, KD.name, KK(t, T.ch4 + 0.15 + i * 0.12, A('f1') + 0.2), { kind: 'white', size: 15 }); });
  topTag(c, ['SACH SIRF', 'EK BOL RAHA HAI!'], KK(t, T.rule - 0.4, A('listen')), { kind: 'tape', size: 26 });
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  // the question
  topTag(c, ['LADDU CHOR', 'KAUN HAI?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 28 });
  s3Overlay(c, t, T, { opts: ['A) GOLU', 'B) PAPPU', 'C) BUNTY', 'D) CHINTU'], winner: WINNER, optY: [700, 762] });
  // the answer
  topTag(c, ['GOLU + BUNTY = EK TEAM', 'SAATH SACH, YA SAATH JHOOTH'], KK(t, T.team + 0.2, T.jh - 0.1), { kind: 'tape', size: 20 });
  topTag(c, ['SACH SIRF EK,', 'TO DONO JHOOTHE!'], KK(t, T.jh - 0.1, T.chin), { kind: 'red', size: 24 });
  topTag(c, ['CHINTU', 'BEKASOOR ✓'], KK(t, T.chin, A('ans3')), { kind: 'green', size: 26 });
  topTag(c, ['CHINTU SACHCHA?', 'TO PAPPU BHI = 2 SACH ✗'], KK(t, T.do2 - 0.6, T.pap), { kind: 'red', size: 20 });
  topTag(c, ['SACHCHA SIRF', 'PAPPU ✓'], KK(t, T.pap, A('ans4')), { kind: 'green', size: 26 });
  topTag(c, 'BACHA KAUN?', KK(t, T.bacha - 0.3, T.jw), { kind: 'tape', size: 30 });
  answerTag(c, t, T, ['ANSWER:', 'C) BUNTY'], T.jw, 300);
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-22-laddu-chor', bg: '#ecd3ae', cover: 27.9,
  ambience: tl => [{ type: 'room', from: 0, to: tl.total, gain: 0.1 }, { type: 'birds', from: 0, to: tl.total, gain: 0.25 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES, oneTake: TAKE,
    sfx: [
      ...s3Sfx(K, TS),
      [s => TS(s).dabba, 'clank', { n: 2, gap: 0.18 }], [s => TS(s).gayab, 'stinger', { gain: 0.25 }],
      ...[0, 1, 2, 3].map(i => [s => TS(s).ch4 + 0.15 + i * 0.12, 'pop', { f: 420 + i * 70, gain: 0.22 }]),
      [s => TS(s).rule, 'impact', { gain: 0.3 }],
      ...[0, 1, 2, 3].map(i => [s => TS(s).rp[i], 'pop', { f: 500 + i * 60, gain: 0.26 }]),
      ...[0, 1, 2, 3].map(i => [s => TS(s).rp[i] + 0.25, 'typing', { n: 4, gain: 0.1 }]),
      [s => TS(s).team, 'paper', { gain: 0.3 }], [s => TS(s).jh, 'impact', { gain: 0.45 }], [s => TS(s).chin, 'chime', { notes: [72, 76], gain: 0.5 }],
      [s => TS(s).nahi, 'impact', { gain: 0.4 }], [s => TS(s).pap, 'chime', { gain: 0.7 }],
      ...[0, 1, 2].map(i => [s => TS(s).x[i], 'tap', { gain: 0.35 }]),
      [s => TS(s).bacha, 'whoosh', { dur: 0.5, gain: 0.2 }], [s => TS(s).bacha + 0.1, 'stinger', { gain: 0.3 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
