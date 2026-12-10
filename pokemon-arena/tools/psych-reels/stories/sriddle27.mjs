// चाचा vs कछुआ: "एक मौका" #27 (scripts/riddles-ek-mauka-s4.md), the Season 3 flow (shared parts: s3kit.mjs).
// Riddle (Zeno's Achilles and the tortoise, ~2,500 years old): the tortoise starts 90 m ahead, Chacha is 10× faster.
// Where does he catch it? Trap: A) never (Zeno's argument, acted out: Chacha runs 90, the tortoise is 9 ahead; Chacha runs
// 9, the tortoise is 0.9 ahead…). Answer: C) 100 m: when Chacha has run 100 m, the tortoise has crawled 10 m: 90 + 10 = 100.
// (9 + 0.9 + 0.09 + … converges: 90 + 9 + 0.9 + … = 100.)
// One location: a village kachchi road running DOWN the screen (start at the top, the ghat at the bottom), the pond on the
// left, villagers on the right; front-view chibi characters run towards the camera (like #15). HUD: CHACHA (metres run)
// + GAP (metres to the tortoise). Voice: ONE natural take (s3kit TAKE: aligned cuts).
// Make it:  node make.mjs --reel=riddle27
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS, person2 } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, hopCam, toS, breathe, inWorld, view, flash, qMarks, KK, stars, chip, floatTag, TAKE,
  tag, topTag, redStamp, confetti, NAV, GOLD, EN, PAPER, CROWD_COLS } from '../s3kit.mjs';

const WINNER = WINNERS[27];
// ---------------------------------------------------------------- the script (inside a line only commas: one take)
const { LINES, K } = s3Lines({
  winner: WINNER, take: true,
  setup: [
    { id: 'f1', text: 'गाँव में आज रेस है, चाचा बनाम कछुआ!', gap: 0.2, wordTimes: [0.15, 0.38, 0.5, 0.66, 1.0, 1.62, 1.95, 2.39] },
    { id: 'hero', text: 'कछुए को मिली, नब्बे मीटर की छूट।', gap: 0.2, wordTimes: [0.15, 0.45, 0.58, 1.02, 1.36, 1.66, 1.89] },
    { id: 'f2', text: 'और चाचा, कछुए से पूरे दस गुना तेज़!', gap: 0.2, wordTimes: [0.22, 0.44, 1.11, 1.45, 1.68, 2.0, 2.25, 2.68] },
  ],
  act: [
    { id: 'act1', text: 'सीटी बजी, चाचा नब्बे मीटर दौड़े, पर तब तक, कछुआ नौ मीटर आगे निकल गया।', gap: 0.3,
      wordTimes: [0.11, 0.38, 0.87, 1.12, 1.37, 1.55, 2.21, 2.47, 2.67, 2.88, 3.25, 3.42, 3.7, 3.95, 4.2] },
    { id: 'act2', text: 'चाचा नौ मीटर और दौड़े, कछुआ फिर, ज़रा सा आगे!', gap: 0.35, wordTimes: [0.09, 0.7, 0.92, 1.16, 1.38, 2.11, 2.54, 2.85, 3.08, 3.2] },
  ],
  q: { id: 'q', text: 'तो बताओ, चाचा कछुए को, कितने मीटर पर पकड़ेंगे?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— कभी नहीं, बी— नब्बे, सी— सौ, डी— निन्यानवे।', gap: 0.2, wordTimes: [0.1, 0.83, 1.05, 1.64, 2.1, 2.97, 3.48, 4.13, 4.66] },
  twist: { id: 'twist', text: 'पर जल्दी मत करना, कहते हैं, ढाई हज़ार साल पहले, एक फ़िलॉसफ़र ने साबित कर दिया था, कि कभी नहीं पकड़ पाएगा!', gap: 0.15,
    wordTimes: [0.09, 0.28, 0.55, 0.7, 1.06, 1.35, 1.6, 1.85, 2.2, 2.45, 3.19, 3.38, 3.9, 4.05, 4.4, 4.55, 4.7, 5.13, 5.69, 5.95, 6.2, 6.4] },
  ans: [
    { id: 'ans1', text: 'टुकड़े अनगिनत हैं, पर टाइम नहीं, सीधा हिसाब करो।', gap: 0.15, wordTimes: [0.11, 0.5, 0.85, 1.29, 1.46, 1.65, 2.04, 2.35, 2.72] },
    { id: 'ans2', text: 'जब चाचा सौ मीटर दौड़ेंगे, कछुआ दस गुना कम, यानी दस मीटर, नब्बे जमा दस, सौ!', gap: 0.15,
      wordTimes: [0.08, 0.3, 0.62, 0.82, 1.05, 1.77, 2.39, 2.65, 3.03, 3.49, 4.12, 4.35, 4.9, 5.72, 6.0, 6.57] },
    { id: 'ans3', text: 'सौ मीटर पर दोनों बराबर, और फिर चाचा आगे, जवाब है सी, सौ मीटर!', gap: 0.1,
      wordTimes: [0.1, 0.3, 0.55, 0.85, 1.1, 1.87, 2.05, 2.32, 2.6, 3.2, 3.5, 4.02, 4.57, 4.8] },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the world (z = 1 is the wide shot: world = screen)
const PXM = 5.8, Y0 = 232, ym = m => Y0 + m * PXM;      // a road mark (metres) → world y (100 m = 812)
const RX0 = 218, RX1 = 324;                             // the road edges
const LANE_C = 252, LANE_T = 294;                       // Chacha's lane, the tortoise's lane
const FIN = 116;                                        // the finish (the ghat) in metres
const SC = 0.42;                                        // character scale (designs are ~110 units tall)
const WIDE = { x: 270, y: 480, z: 1 };
const accel = u => { const u0 = 0.14; u = clamp(u); return (u < u0 ? u * u / (2 * u0) : u - u0 / 2) / (1 - u0 / 2); };
const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

// ---------------------------------------------------------------- Chacha (front view, runs towards the camera; feet at y 0)
// #17's Chacha: white Gandhi topi, white moustache, kurta; here a brown sadri over the cream kurta and a walking stick.
const SKIN = '#c98c62', KURTA = '#f4ecd8', SADRI = '#8a4f2a', PAJ = '#ecebe4', JUTI = '#6b3a1e';
const EXP = {
  neutral: { br: 0, eye: 1, m: 'smile' }, smug: { br: -0.2, eye: 0.75, m: 'smirk' }, happy: { br: 0.25, eye: 'arc', m: 'grin' },
  grit: { br: -0.45, eye: 0.85, m: 'teeth' }, shock: { br: 0.5, eye: 1.3, m: 'o', pupil: 0.6 }, pant: { br: 0.45, eye: 0.9, m: 'o', sweat: true },
  think: { br: 0.3, eye: 1, m: 'side', look: [0.6, -0.7] }, angry: { br: -0.6, eye: 1, m: 'shout', sweat: true }, sleep: { br: 0.1, eye: 'shut', m: 'smile' },
};
// o: run (phase, rad) | null, amt, pose 'stand' | 'finger' | 'stretch' | 'crouch' | 'pant' | 'cheer', expr, t, medal
function chacha(c, x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const ph = o.run ?? 0, ra = o.run != null ? (o.amt ?? 1) : 0, t = o.t || 0, pose = o.pose || 'stand', cr = pose === 'crouch' ? 1 : 0, pt = pose === 'pant' ? 1 : 0;
  const bob = -Math.abs(Math.sin(ph)) * 5 * ra + cr * 12 + pt * 8 + (pose === 'cheer' ? -Math.abs(Math.sin(t * 7)) * 6 : 0);
  const lw = 2.6, sk = S(SKIN, 0.25);
  ell(c, 0, 0, 30, 7); c.fillStyle = 'rgba(20,10,0,0.28)'; c.fill();
  // the stick (behind the body when standing: held in the right hand, the tip on the ground)
  const stickDown = !['cheer', 'stretch'].includes(pose) && ra === 0;
  // legs: white pajama + jutis
  for (const sd of [-1, 1]) {
    const lift = ra * Math.max(0, Math.sin(ph) * sd) * 15;
    const hip = [sd * 9, -36 + bob], foot = [sd * (10 + cr * 9 + pt * 4), -lift];
    const knee = [lerp(hip[0], foot[0], 0.5) + sd * (cr * 11 + pt * 6 + lift * 0.15), lerp(hip[1], foot[1], 0.5) - cr * 3];
    cel(c, () => capsule(c, hip, knee, 10.5, 9.5), PAJ, S(PAJ, 0.2), [-1, 1], lw);
    cel(c, () => capsule(c, knee, foot, 9.5, 8.5), PAJ, S(PAJ, 0.2), [-1, 1], lw);
    const z = 1 + lift / 45;
    cel(c, () => { c.beginPath(); c.ellipse(foot[0] + sd * 1.5, foot[1] - 1, 9.5 * z, 5.2 * z, 0, 0, Math.PI * 2); }, JUTI, S(JUTI, 0.3), [0, 1.5], lw);
  }
  // the kurta (a little belly), the sadri over it
  cel(c, () => { c.beginPath(); c.moveTo(-19, -78 + bob); c.lineTo(19, -78 + bob); c.quadraticCurveTo(27, -52 + bob, 24, -28 + bob); c.lineTo(-24, -28 + bob); c.quadraticCurveTo(-27, -52 + bob, -19, -78 + bob); c.closePath(); }, KURTA, S(KURTA, 0.18), [-3, 1], lw);
  for (const sd of [-1, 1]) cel(c, () => { c.beginPath(); c.moveTo(sd * 4, -78 + bob); c.lineTo(sd * 19, -78 + bob); c.quadraticCurveTo(sd * 25, -60 + bob, sd * 22, -44 + bob); c.lineTo(sd * 6, -44 + bob); c.closePath(); }, SADRI, S(SADRI, 0.3), [-2, 1], lw);
  c.fillStyle = '#c9a43a'; for (let i = 0; i < 3; i++) { circ(c, 6.5, -72 + i * 9 + bob, 1.5); c.fill(); }   // the buttons
  if (o.medal) {   // the gold medal on a red-white ribbon
    c.strokeStyle = '#d32f2f'; c.lineWidth = 3; c.beginPath(); c.moveTo(-9, -80 + bob); c.lineTo(0, -58 + bob); c.lineTo(9, -80 + bob); c.stroke();
    glow(c, 0, -52 + bob, 18, GOLD, 0.5); cel(c, () => circ(c, 0, -52 + bob, 7), GOLD, '#c99a20', [0, 1], 1.8);
    c.font = `900 7px ${EN}`; c.fillStyle = '#8a5a10'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1', 0, -51.5 + bob);
  }
  // arms (kurta sleeves) + the stick
  const shY = -72 + bob;
  for (const sd of [-1, 1]) {
    const sh = [sd * 19, shY], sw = ra * Math.sin(ph) * sd;
    let el, hd;
    if (pose === 'cheer') { el = [sd * 30, shY - 16]; hd = [sd * 32, shY - 36]; }
    else if (pose === 'stretch') { el = [sd * 25, shY - 20]; hd = [sd * 10, shY - 48]; }
    else if (pose === 'finger' && sd === 1) { el = [31, shY - 4]; hd = [34, shY - 26]; }
    else if (pose === 'crouch') { el = [sd * 25, shY + 18]; hd = [sd * 20, -6]; }
    else if (pose === 'pant') { el = [sd * 26, shY + 20]; hd = [sd * 16, -20 + bob * 0.2]; }
    else if (ra > 0) { el = [sd * 28, shY + 12 - sw * 6]; hd = [sd * (24 - sw * 4), shY + 24 - sw * 17]; }
    else { el = [sd * 26, shY + 15]; hd = [sd * 27, shY + 31]; }
    if (sd === 1 && stickDown) { c.strokeStyle = '#6b3a1e'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(hd[0] + 2, hd[1] - 8); c.lineTo(hd[0] + 6, -1); c.stroke();
      c.beginPath(); c.arc(hd[0] - 3, hd[1] - 8, 5, Math.PI * 0.1, Math.PI * 1.1, true); c.stroke(); }
    cel(c, () => capsule(c, sh, el, 10, 9), KURTA, S(KURTA, 0.18), [-1, 1], lw);
    cel(c, () => capsule(c, el, hd, 9, 8), KURTA, S(KURTA, 0.18), [-1, 1], lw);
    cel(c, () => circ(c, hd[0], hd[1], 6), SKIN, sk, [-1, 1], lw);
    if (pose === 'finger' && sd === 1) cel(c, () => capsule(c, [hd[0], hd[1] - 4], [hd[0] + 1, hd[1] - 15], 3.4, 3), SKIN, sk, [0, 0], 2);
    if (sd === 1 && pose === 'cheer') { c.strokeStyle = '#6b3a1e'; c.lineWidth = 4; c.lineCap = 'round'; const a = Math.sin(t * 7) * 0.3; c.beginPath(); c.moveTo(hd[0] - Math.sin(a) * 22, hd[1] + Math.cos(a) * 14); c.lineTo(hd[0] + Math.sin(a) * 22, hd[1] - Math.cos(a) * 30); c.stroke(); }
    if (sd === 1 && ra > 0 && pose !== 'cheer') { c.strokeStyle = '#6b3a1e'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(hd[0] - 14, hd[1] + 10); c.lineTo(hd[0] + 14, hd[1] - 12); c.stroke(); }
  }
  // the head
  const hy = -100 + bob + cr * 4 + pt * 4;
  cel(c, () => rr(c, -7, hy + 14, 14, 12, 4), SKIN, sk, [0, 0], lw);
  for (const sd of [-1, 1]) cel(c, () => circ(c, sd * 23, hy + 2, 5.5), SKIN, sk, [-1, 1], lw);
  cel(c, () => circ(c, 0, hy, 23), SKIN, S(SKIN, 0.2), [-3, 2], lw);
  // grey side hair
  c.fillStyle = '#d8d4cc'; for (const sd of [-1, 1]) { ell(c, sd * 20, hy - 6, 4, 8); c.fill(); }
  // the topi (a white Gandhi cap)
  cel(c, () => { c.beginPath(); c.moveTo(-22, hy - 8); c.lineTo(-18, hy - 26); c.quadraticCurveTo(0, hy - 31, 18, hy - 26); c.lineTo(22, hy - 8); c.quadraticCurveTo(0, hy - 13, -22, hy - 8); c.closePath(); }, '#f6f3ea', '#d8d2c2', [0, 2], lw);
  c.strokeStyle = 'rgba(150,140,120,0.6)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, hy - 29); c.lineTo(0, hy - 11); c.stroke();
  face(c, hy, o.expr || 'neutral', t);
  c.restore();
}
function face(c, hy, ex, t) {
  const E = EXP[ex] || EXP.neutral, ink = '#1f1a2b', blink = E.eye !== 'arc' && E.eye !== 'shut' && (t % 3.6) < 0.11;
  c.lineCap = 'round'; c.lineJoin = 'round';
  for (const sd of [-1, 1]) { circ(c, sd * 14, hy + 7, 4.5); c.fillStyle = 'rgba(240,110,110,0.3)'; c.fill(); }
  for (const sd of [-1, 1]) {
    const ex0 = sd * 9, ey = hy - 1;
    if (E.eye === 'arc') { c.strokeStyle = ink; c.lineWidth = 2.6; c.beginPath(); c.arc(ex0, ey + 2, 5, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); continue; }
    if (blink || E.eye === 'shut') { c.strokeStyle = ink; c.lineWidth = 2.4; c.beginPath(); c.arc(ex0, ey - 1, 4.5, Math.PI * 0.15, Math.PI * 0.85); c.stroke(); continue; }
    const e = E.eye; ell(c, ex0, ey, 5 * e, 6 * e); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = ink; c.stroke();
    const lk = E.look || [0, 0.1]; circ(c, ex0 + lk[0] * 2, ey + lk[1] * 2, 2.9 * (E.pupil || 1)); c.fillStyle = ink; c.fill();
    circ(c, ex0 + lk[0] * 2 - 1, ey + lk[1] * 2 - 1.2, 0.9); c.fillStyle = '#ffffff'; c.fill();
  }
  // bushy white brows
  c.strokeStyle = '#e8e4dc'; c.lineWidth = 4;
  for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 4, hy - 11 - E.br * 5); c.lineTo(sd * 15, hy - 11 + E.br * 2.5); c.stroke(); }
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 1; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 4, hy - 9.5 - E.br * 5); c.lineTo(sd * 15, hy - 9.5 + E.br * 2.5); c.stroke(); }
  // the mouth (under the moustache)
  const my = hy + 14; c.strokeStyle = ink; c.lineWidth = 2.2;
  if (E.m === 'smile') { c.beginPath(); c.arc(0, my - 3, 5, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke(); }
  else if (E.m === 'smirk') { c.beginPath(); c.moveTo(-5, my + 1); c.quadraticCurveTo(2, my + 3, 8, my - 2); c.stroke(); }
  else if (E.m === 'grin') { c.beginPath(); c.moveTo(-9, my - 2); c.quadraticCurveTo(0, my + 11, 9, my - 2); c.closePath(); c.fillStyle = '#7a2424'; c.fill(); c.stroke(); }
  else if (E.m === 'o') { ell(c, 0, my + 2, 4, 5); c.fillStyle = '#5a1a1a'; c.fill(); c.stroke(); }
  else if (E.m === 'teeth') { rr(c, -8, my - 2, 16, 7, 3); c.fillStyle = '#ffffff'; c.fill(); c.stroke(); }
  else if (E.m === 'shout') { ell(c, 0, my + 2, 6.5, 6); c.fillStyle = '#7a2424'; c.fill(); c.stroke(); }
  else if (E.m === 'side') { c.beginPath(); c.moveTo(-2, my + 1); c.lineTo(7, my - 1); c.stroke(); }
  // the white moustache
  cel(c, () => { c.beginPath(); c.moveTo(0, hy + 7); c.quadraticCurveTo(-8, hy + 4, -15, hy + 12); c.quadraticCurveTo(-9, hy + 13, -4, hy + 11); c.quadraticCurveTo(0, hy + 12, 4, hy + 11); c.quadraticCurveTo(9, hy + 13, 15, hy + 12); c.quadraticCurveTo(8, hy + 4, 0, hy + 7); c.closePath(); }, '#f2efe8', '#cfc9bc', [0, 1], 1.4);
  c.strokeStyle = S(SKIN, 0.35); c.lineWidth = 1.8; c.beginPath(); c.moveTo(-1.5, hy + 2); c.quadraticCurveTo(2, hy + 5, -1.5, hy + 6); c.stroke();
  if (E.sweat) { for (const [dx, dy] of [[24, -16], [-25, -10]]) { c.save(); c.translate(dx, hy + dy + (t * 20) % 6); c.beginPath(); c.moveTo(0, -6); c.quadraticCurveTo(5, 2, 0, 5); c.quadraticCurveTo(-5, 2, 0, -6); c.fillStyle = '#8fd3ff'; c.fill(); c.lineWidth = 1.3; c.strokeStyle = ink; c.stroke(); c.restore(); } }
}

// ---------------------------------------------------------------- the tortoise (front 3/4 view, crawls towards the camera; feet at y 0)
// o: crawl (phase) | null, expr 'smug' | 'grin' | 'shock' | 'dizzy', flip (0..1 = on its back), t
function kachhua(c, x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const t = o.t || 0, cr = o.crawl, fl = clamp(o.flip || 0), lw = 2.4, SH = '#5f8a34', SKN = '#9cc55a';
  ell(c, 0, 0, 32, 7); c.fillStyle = 'rgba(20,10,0,0.25)'; c.fill();
  if (fl > 0.5) {   // on its back: the belly plate up, legs wiggling, the head to the side
    c.save(); c.translate(0, -14);
    for (const [lx, ly, i] of [[-24, -8, 0], [24, -8, 1], [-15, -18, 2], [15, -18, 3]]) { const w = Math.sin(t * 16 + i * 1.7) * 5; cel(c, () => capsule(c, [lx * 0.6, ly * 0.5], [lx + w, ly - 8], 5.5, 4.5), SKN, S(SKN, 0.25), [0, 0], lw); }
    cel(c, () => ell(c, 0, 4, 33, 15), SH, S(SH, 0.3), [0, 2], lw);
    cel(c, () => ell(c, 0, 0, 27, 11), '#e8d48a', '#c9b264', [0, 1], lw);
    c.strokeStyle = 'rgba(120,90,30,0.5)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, -10); c.lineTo(0, 10); c.moveTo(-24, 0); c.lineTo(24, 0); c.stroke();
    c.restore();
    c.save(); c.translate(34, -8); c.rotate(0.5);
    cel(c, () => circ(c, 0, 0, 10), SKN, S(SKN, 0.25), [-1, 1], lw);
    c.strokeStyle = '#1f1a2b'; c.lineWidth = 1.8; for (const ex of [-4, 4]) { c.beginPath(); c.moveTo(ex - 2.5, -3.5); c.lineTo(ex + 2.5, 1.5); c.moveTo(ex + 2.5, -3.5); c.lineTo(ex - 2.5, 1.5); c.stroke(); }
    c.restore();
    // the stars over its head
    for (let i = 0; i < 3; i++) { const a = t * 4 + i * 2.1; c.fillStyle = GOLD; c.font = `900 12px ${EN}`; c.textAlign = 'center'; c.fillText('★', 34 + Math.cos(a) * 14, -26 + Math.sin(a) * 5); }
    c.restore(); return;
  }
  const sq = fl > 0 ? 1 - fl * 0.6 : 1; c.scale(1, sq);
  // legs: front two in front of the shell, they paddle when crawling
  const legs = [[-27, -4, 0], [27, -4, 1]];
  // the shell
  cel(c, () => { c.beginPath(); c.ellipse(0, -16, 32, 19, 0, Math.PI, 0); c.quadraticCurveTo(32, -6, 0, -4); c.quadraticCurveTo(-32, -6, -32, -16); c.closePath(); }, SH, S(SH, 0.3), [-3, 2], lw);
  c.strokeStyle = 'rgba(40,60,20,0.55)'; c.lineWidth = 1.6;
  c.beginPath(); poly(c, [[-9, -30], [9, -30], [14, -19], [0, -11], [-14, -19]]); c.stroke();
  c.beginPath(); c.moveTo(-9, -30); c.lineTo(-20, -28); c.moveTo(9, -30); c.lineTo(20, -28); c.moveTo(-14, -19); c.lineTo(-29, -15); c.moveTo(14, -19); c.lineTo(29, -15); c.moveTo(0, -11); c.lineTo(0, -5); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.18)'; ell(c, -10, -27, 8, 3.5); c.fill();
  cel(c, () => { c.beginPath(); c.ellipse(0, -6, 31, 5, 0, 0, Math.PI); c.closePath(); }, '#a8b85a', '#8a9a40', [0, 0], 1.6);   // the rim
  for (const [lx, ly, i] of legs) { const p = cr != null ? Math.sin(cr + i * Math.PI) : 0; cel(c, () => ell(c, lx + p * 2, ly - Math.max(0, p) * 4, 8, 6), SKN, S(SKN, 0.25), [-1, 1], lw);
    c.strokeStyle = '#2a3a14'; c.lineWidth = 1; for (const d of [-3, 0, 3]) { c.beginPath(); c.moveTo(lx + p * 2 + d, ly + 2 - Math.max(0, p) * 4); c.lineTo(lx + p * 2 + d, ly + 4.5 - Math.max(0, p) * 4); c.stroke(); } }
  // the head (sticks out towards us) + the red headband
  const hb = cr != null ? Math.sin(cr * 2) * 1.2 : Math.sin(t * 2) * 0.8, hx = 0, hy = -6 + hb;
  cel(c, () => capsule(c, [0, -12], [hx, hy], 9, 10), SKN, S(SKN, 0.25), [0, 0], lw);
  cel(c, () => ell(c, hx, hy, 13, 11.5), SKN, S(SKN, 0.22), [-2, 1], lw);
  // headband with two tails flying back
  c.save(); c.beginPath(); c.ellipse(hx, hy, 13, 11.5, 0, 0, Math.PI * 2); c.clip(); c.fillStyle = '#e53935'; c.fillRect(hx - 14, hy - 9, 28, 5); c.restore();
  const wv = Math.sin(t * 9) * 2.5; c.fillStyle = '#e53935'; c.strokeStyle = '#8a1a1a'; c.lineWidth = 1;
  for (const [dx, d2] of [[9, 14], [11, 18]]) { c.beginPath(); c.moveTo(hx + dx, hy - 8); c.quadraticCurveTo(hx + dx + 8, hy - 14 + wv, hx + d2 + 6, hy - 18 + wv); c.lineTo(hx + d2 + 4, hy - 13 + wv); c.quadraticCurveTo(hx + dx + 6, hy - 9, hx + dx, hy - 4); c.closePath(); c.fill(); c.stroke(); }
  // eyes + mouth
  const ex = o.expr || 'smug', ink = '#1f1a2b';
  for (const sd of [-1, 1]) {
    const exx = hx + sd * 5, ey = hy - 1;
    if (ex === 'grin') { c.strokeStyle = ink; c.lineWidth = 1.8; c.beginPath(); c.arc(exx, ey + 1, 2.8, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); continue; }
    const big = ex === 'shock' ? 1.3 : 1; ell(c, exx, ey, 3.4 * big, 3.8 * big); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = ink; c.stroke();
    circ(c, exx + (ex === 'smug' ? 0.5 : 0), ey + 0.5, 1.9 * (ex === 'shock' ? 0.7 : 1)); c.fillStyle = ink; c.fill();
    if (ex === 'smug') { c.fillStyle = SKN; c.fillRect(exx - 3.6, ey - 4.2, 7.2, 2.6); c.strokeStyle = ink; c.lineWidth = 1.2; c.beginPath(); c.moveTo(exx - 3.4, ey - 1.6); c.lineTo(exx + 3.4, ey - 1.6); c.stroke(); }
  }
  c.strokeStyle = ink; c.lineWidth = 1.6; const my = hy + 5;
  if (ex === 'shock') { ell(c, hx, my + 1, 2.4, 3); c.fillStyle = '#5a1a1a'; c.fill(); c.stroke(); }
  else if (ex === 'grin') { c.beginPath(); c.moveTo(hx - 6, my - 1); c.quadraticCurveTo(hx, my + 6, hx + 6, my - 1); c.closePath(); c.fillStyle = '#7a2424'; c.fill(); c.stroke(); }
  else { c.beginPath(); c.moveTo(hx - 5, my); c.quadraticCurveTo(hx + 1, my + 3, hx + 6, my - 2); c.stroke(); }
  c.restore();
}

// ---------------------------------------------------------------- the set
function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,0.92)'; for (const [dx, dy, r] of [[-14, 2, 10], [0, -4, 13], [15, 2, 9], [5, 5, 10]]) { circ(c, x + dx * s, y + dy * s, r * s); c.fill(); } }
function tree(c, x, y, s) {
  cel(c, () => rr(c, x - 3 * s, y - 16 * s, 6 * s, 16 * s, 2), '#7a4a2b', '#5a321c', [1, 0], 1.6);
  cel(c, () => { c.beginPath(); circ(c, x - 9 * s, y - 22 * s, 11 * s); circ(c, x + 9 * s, y - 22 * s, 11 * s); circ(c, x, y - 33 * s, 13 * s); }, '#4fa84e', '#35803c', [3, 3], 1.6);
}
function hut(c, x, y, s, col) {
  cel(c, () => rr(c, x - 20 * s, y - 24 * s, 40 * s, 24 * s, 2), col, S(col, 0.25), [2, 0], 1.6);
  cel(c, () => poly(c, [[x - 27 * s, y - 22 * s], [x, y - 44 * s], [x + 27 * s, y - 22 * s]]), '#b8823e', '#8f6028', [2, 0], 1.6);
  rr(c, x - 5 * s, y - 15 * s, 10 * s, 15 * s, 2); c.fillStyle = '#6b3a1e'; c.fill();
}
function board(c, x, y, txt, k, o = {}) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s);
  c.font = `900 ${o.size || 8}px ${EN}`; const w = Math.max(18, c.measureText(txt).width + 8), h = (o.size || 8) + 5;
  if (o.glow) glow(c, 0, 0, 26, GOLD, 0.7 * o.glow);
  c.strokeStyle = '#5a3a20'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, h / 2); c.lineTo(0, h / 2 + 7); c.stroke();
  rr(c, -w / 2, -h / 2, w, h, 2.5); c.fillStyle = o.bg || '#f7efd8'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#3a2a20'; c.stroke();
  c.fillStyle = o.fg || NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 0.5); c.restore();
}
function bunting(c, x0, x1, y, t) {
  c.strokeStyle = '#3a2a20'; c.lineWidth = 1; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo((x0 + x1) / 2, y + 14, x1, y); c.stroke();
  const n = Math.round((x1 - x0) / 14);
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = lerp(x0, x1, u), yy = y + 4 * 14 * u * (1 - u), sw = Math.sin(t * 3 + i) * 1.2;
    c.fillStyle = CROWD_COLS[i % 6]; poly(c, [[x - 5, yy], [x + 5, yy], [x + sw, yy + 10]]); c.fill(); }
}
function lotus(c, x, y, s, t) {
  c.fillStyle = '#3f9a54'; ell(c, x, y, 9 * s, 4 * s); c.fill(); c.strokeStyle = '#2c7a3c'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 8 * s, y - 1 * s); c.stroke();
  if (s > 0.9) { c.fillStyle = '#f48fb1'; for (const a of [-0.6, 0, 0.6]) { c.save(); c.translate(x - 2, y - 2); c.rotate(a); ell(c, 0, -3 * s, 2 * s, 4 * s); c.fill(); c.restore(); } }
}
// the ghat: stone steps down into the water across the bottom, a little shrine, the saffron finish flag
function ghat(c, t, lit) {
  const yf = ym(FIN);
  for (let i = 0; i < 4; i++) { const y = yf + 8 + i * 12; cel(c, () => rr(c, 120 + i * 4, y, 300 - i * 8, 12, 1.5), i % 2 ? '#d6c7a6' : '#e3d6b8', '#b8a888', [0, 2], 1.4); }
  c.fillStyle = lin(c, 0, yf + 56, 0, yf + 140, [[0, '#4aa3c8'], [1, '#2e7fa6']]); c.fillRect(-200, yf + 56, 940, 300);
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.4; for (let i = 0; i < 9; i++) { const r = rng(i * 7 + 3), x = r() * 540, y = yf + 66 + r() * 60, w = 14 + r() * 18, d = Math.sin(t * 1.5 + i) * 3; c.beginPath(); c.moveTo(x - w + d, y); c.quadraticCurveTo(x + d, y - 3, x + w + d, y); c.stroke(); }
  // the shrine (right)
  cel(c, () => rr(c, 360, yf - 30, 34, 34, 2), '#f6ead2', '#d9c9a8', [2, 0], 1.6);
  cel(c, () => { c.beginPath(); c.moveTo(356, yf - 28); c.quadraticCurveTo(364, yf - 50, 377, yf - 62); c.quadraticCurveTo(390, yf - 50, 398, yf - 28); c.closePath(); }, '#f2a33a', '#d0802a', [2, 0], 1.6);
  rr(c, 371, yf - 18, 12, 22, 5); c.fillStyle = '#7a3a2a'; c.fill();
  // the finish: two bamboo poles, a banner across the road, the saffron flag
  for (const x of [RX0 - 6, RX1 + 3]) cel(c, () => rr(c, x, yf - 46, 4, 46, 1), '#d9b86a', '#b8964a', [1, 0], 1.2);
  const wv = Math.sin(t * 4) * 1.5; cel(c, () => { c.beginPath(); c.moveTo(RX0 - 4, yf - 44); c.quadraticCurveTo(270, yf - 38 + wv, RX1 + 5, yf - 44); c.lineTo(RX1 + 5, yf - 32); c.quadraticCurveTo(270, yf - 26 + wv, RX0 - 4, yf - 32); c.closePath(); }, '#d32f2f', '#9e1f1f', [0, 1], 1.2);
  c.font = `900 9px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('GHAT · FINISH', 270, yf - 34 + wv);
  c.strokeStyle = '#5a3a2a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(377, yf - 62); c.lineTo(377, yf - 86); c.stroke();
  const fl = Math.sin(t * 5) * 2; cel(c, () => { c.beginPath(); c.moveTo(377, yf - 86); c.quadraticCurveTo(388, yf - 84 + fl, 397, yf - 80 + fl); c.quadraticCurveTo(387, yf - 77, 377, yf - 73); c.closePath(); }, '#ff7a1a', '#d85a10', [0, 1], 1.1);
  // diyas on the steps (they glow at night)
  for (const x of [140, 180, 360, 400]) { cel(c, () => { c.beginPath(); c.ellipse(x, yf + 6, 5, 2.5, 0, 0, Math.PI); c.closePath(); }, '#c2703a', '#8a4a20', [0, 0], 1); if (lit > 0) { glow(c, x, yf + 1, 16, '#ffcf6a', lit); circ(c, x, yf + 1, 1.8); c.fillStyle = `rgba(255,230,140,${lit})`; c.fill(); } }
}
function world(c, t, cm, T, st) {
  const { A } = T, v = view(cm);
  // the sky and the village at the top
  if (v.y0 < 150) {
    c.fillStyle = lin(c, 0, -300, 0, 150, [[0, '#59b4f0'], [1, '#d6f0ff']]); c.fillRect(v.x0, v.y0, v.x1 - v.x0, 150 - v.y0);
    glow(c, 450, 60, 90, '#fff6c0', 0.6); circ(c, 450, 60, 18); c.fillStyle = '#fff2b0'; c.fill();
    [[60, 40, 1], [400, 24, 0.8], [520, 70, 0.9], [-40, 60, 0.7]].forEach(([x, y, s], i) => cloud(c, ((x + t * (4 + i)) % 700) - 80, y, s));
    c.fillStyle = '#86c06a'; c.beginPath(); c.moveTo(-200, 150); c.quadraticCurveTo(80, 96, 270, 132); c.quadraticCurveTo(450, 92, 740, 150); c.closePath(); c.fill();
  }
  // ground
  c.fillStyle = '#6dbb52'; c.fillRect(v.x0, Math.max(v.y0, 140), v.x1 - v.x0, v.y1 - Math.max(v.y0, 140));
  c.fillStyle = 'rgba(255,255,255,0.06)'; for (let y = 160; y < 1000; y += 54) if (y + 27 > v.y0 && y < v.y1) c.fillRect(RX1, y, v.x1 - RX1, 27);
  // the pond on the left (all the way down to the ghat)
  c.fillStyle = lin(c, 0, 180, 0, 900, [[0, '#5ab4d8'], [1, '#3a92bc']]);
  c.beginPath(); c.moveTo(-200, 190); c.quadraticCurveTo(120, 170, 160, 260); c.quadraticCurveTo(196, 380, 170, 520); c.quadraticCurveTo(150, 660, 190, 780); c.quadraticCurveTo(205, 860, 160, 960); c.lineTo(-200, 960); c.closePath(); c.fill();
  c.lineWidth = 3; c.strokeStyle = '#8a7a50'; c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.3)'; c.lineWidth = 1.2; for (let i = 0; i < 12; i++) { const r = rng(i * 11 + 4), x = 20 + r() * 120, y = 240 + r() * 620, d = Math.sin(t * 1.4 + i) * 3; c.beginPath(); c.moveTo(x - 10 + d, y); c.quadraticCurveTo(x + d, y - 2, x + 10 + d, y); c.stroke(); }
  for (let i = 0; i < 10; i++) { const r = rng(i * 17 + 9); lotus(c, 30 + r() * 110, 250 + r() * 600, 0.8 + r() * 0.4, t); }
  // reeds along the bank
  c.strokeStyle = '#3d8a3a'; c.lineWidth = 1.4; for (let i = 0; i < 16; i++) { const r = rng(i * 5 + 1), y = 220 + i * 44 + r() * 10, x = 168 + Math.sin(y * 0.02) * 14 + r() * 6; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 3, y - 10, x - 6 + Math.sin(t * 2 + i) * 2, y - 18); c.stroke(); }
  // the village at the top: huts, a banyan, the START banner
  if (v.y0 < 260) {
    hut(c, 70, 186, 1.1, '#e8b06a'); hut(c, 470, 190, 1.2, '#d98a6a'); hut(c, 410, 172, 0.9, '#e8c06a');
    tree(c, 140, 196, 1.6); tree(c, 520, 220, 1.4); tree(c, 360, 180, 1.2);
  }
  // trees and huts down the right side
  for (let i = 0; i < 8; i++) { const y = 300 + i * 82, r = rng(i * 5 + 2); if (y > v.y0 - 50 && y - 50 < v.y1) tree(c, 506 - r() * 20, y, 1 + r() * 0.25); }
  // the kachchi road
  c.fillStyle = '#d9b27a'; c.fillRect(RX0, 170, RX1 - RX0, ym(FIN) - 170 + 10);
  c.fillStyle = 'rgba(120,80,30,0.12)'; for (let i = 0; i < 40; i++) { const r = rng(i * 13 + 7), y = 180 + r() * 680; if (y > v.y0 && y < v.y1) { ell(c, RX0 + 10 + r() * (RX1 - RX0 - 20), y, 6 + r() * 8, 2); c.fill(); } }
  c.strokeStyle = 'rgba(140,100,50,0.35)'; c.lineWidth = 2; for (const x of [RX0 + 2, RX1 - 2]) { c.beginPath(); c.moveTo(x, 170); c.lineTo(x, ym(FIN)); c.stroke(); }
  // the distance marks: a chalk line across + a board on the right (they pop in while the camera pans in 'hero')
  const glow100 = seg(t, A('ans2') + 0.2, A('ans2') + 0.6) * (1 - seg(t, A('win') - 0.3, A('win')));
  for (let m = 10; m <= 110; m += 10) {
    const y = ym(m); if (y < v.y0 - 20 || y > v.y1 + 20) continue;
    const k = m <= 90 ? seg(t, T.mk0 + (m / 90) * (T.mk1 - T.mk0), T.mk0 + (m / 90) * (T.mk1 - T.mk0) + 0.25) : seg(t, T.mk0 + (T.mk1 - T.mk0), T.mk1 + 0.3);
    if (k <= 0) continue;
    c.save(); c.globalAlpha *= clamp(k * 2); c.strokeStyle = m === 100 && glow100 > 0 ? `rgba(247,201,59,${0.6 + 0.4 * glow100})` : 'rgba(255,255,255,0.75)'; c.lineWidth = m === 100 ? 1.2 + glow100 * 2 : 1.1;
    c.setLineDash([5, 4]); c.beginPath(); c.moveTo(RX0 + 3, y); c.lineTo(RX1 - 3, y); c.stroke(); c.restore();
    board(c, RX1 + 15, y - 7, m + ' M', k, { glow: m === 100 ? glow100 : m === 90 ? st.g90 : 0, bg: m === 100 && glow100 > 0 ? GOLD : '#f7efd8' });
  }
  // the start line + banner
  c.fillStyle = '#ffffff'; c.fillRect(RX0 + 2, ym(0) - 1.5, RX1 - RX0 - 4, 3);
  for (const x of [RX0 - 6, RX1 + 3]) cel(c, () => rr(c, x, ym(0) - 80, 4, 80, 1), '#d9b86a', '#b8964a', [1, 0], 1.2);
  cel(c, () => rr(c, RX0 - 4, ym(0) - 80, RX1 - RX0 + 11, 13, 2), '#2e7d32', '#1b5e20', [0, 1], 1.2);
  c.font = `900 8.5px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('GAON KI RACE · START', 271, ym(0) - 73);
  bunting(c, RX0 - 30, RX1 + 34, ym(0) - 112, t);
  ghat(c, t, st.night);
  // the villagers on the right bank (they jump when the race is on)
  const people = [];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 20; j++) {
    const r = rng(i * 97 + j * 13 + 1); if (r() < 0.3) continue;
    const x = [362, 398][i] + (r() - 0.5) * 10, y = 250 + j * 31 + (r() - 0.5) * 10;
    if (y > ym(FIN) - 40 || y < v.y0 - 30 || y > v.y1 + 30) continue;
    people.push([x, y - Math.abs(Math.sin(t * 11 + i * 3 + j)) * 5 * st.cheer, CROWD_COLS[(i * 5 + j) % 6]]);
  }
  for (const [x, y, col] of people) person2(c, x, y - 15, 0.5, col);
  // the racers, back to front
  const ppl = [[LANE_C, st.ch, 'c'], [LANE_T, st.tt, 't']].sort((a, b) => a[1] - b[1]);
  for (const [x, m, who] of ppl) {
    if (who === 'c') chacha(c, x, ym(m), SC, { run: st.run, amt: st.amt, pose: st.pose, expr: st.expr, t, medal: st.medal });
    else kachhua(c, x, ym(m), SC * 0.95, { crawl: st.crawl, expr: st.texpr, flip: st.flip, t });
  }
}

// ---------------------------------------------------------------- the philosopher (the twist): a generic toga-and-scroll silhouette, no likeness
function philosopher(c, t, k, T) {
  if (k <= 0) return; c.save(); c.translate(W / 2, 700); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  circ(c, 0, -10, 120); c.fillStyle = 'rgba(241,229,200,0.95)'; c.fill(); c.lineWidth = 4; c.strokeStyle = NAV; c.stroke();
  c.save(); circ(c, 0, -10, 117); c.clip();
  c.fillStyle = '#26324f';
  c.beginPath(); c.moveTo(-70, 120); c.quadraticCurveTo(-66, 10, -30, 0); c.lineTo(30, 0); c.quadraticCurveTo(66, 10, 70, 120); c.closePath(); c.fill();   // the toga
  c.strokeStyle = 'rgba(241,229,200,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-28, 4); c.quadraticCurveTo(10, 50, 48, 110); c.stroke();     // the toga's fold
  circ(c, 0, -40, 30); c.fill();                                                                                                                  // the head
  c.beginPath(); c.moveTo(-22, -22); c.quadraticCurveTo(0, 14, 22, -22); c.closePath(); c.fill();                                                 // the beard
  // the laurel
  c.fillStyle = '#6a8a3a'; for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) { const a = Math.PI * (1.1 + i * 0.13); c.save(); c.translate(sd * Math.cos(a) * 32, -44 + Math.sin(a) * 30); c.rotate(sd * (a + 0.6)); ell(c, 0, 0, 7, 3); c.fill(); c.restore(); }
  // the scroll in the raised hand
  const wv = Math.sin(t * 5) * 3; c.lineWidth = 15; c.lineCap = 'round'; c.strokeStyle = '#26324f'; c.beginPath(); c.moveTo(-44, 30); c.lineTo(-62, -14); c.lineTo(-50 + wv, -48); c.stroke();
  cel(c, () => rr(c, -74 + wv, -86, 44, 32, 4), '#f3e3b6', '#d4be86', [0, 1], 1.8);
  c.font = `900 9px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('∞', -52 + wv, -76); c.fillText('½+¼+⅛…', -52 + wv, -62);
  c.restore();
  // the speech bubble: "KABHI NAHI!"
  const bk = seg(t, T.never - 0.1, T.never + 0.2);
  if (bk > 0) { c.save(); c.translate(70, -150); const bs = ease.back(clamp(bk)); c.scale(bs, bs);
    c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowOffsetY = 4; c.shadowBlur = 6; rr(c, -84, -26, 168, 52, 14); c.fillStyle = '#ffffff'; c.fill(); c.shadowColor = 'transparent';
    c.beginPath(); c.moveTo(-40, 24); c.lineTo(-60, 46); c.lineTo(-20, 24); c.fill();
    c.font = `900 22px ${EN}`; c.fillStyle = '#c62828'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('KABHI NAHI!', 0, 2); c.restore(); }
  c.restore();
}

// ---------------------------------------------------------------- the HUD: CHACHA (metres) + GAP (metres)
function hudPanel(c, x, y, chStr, gapStr, k, o = {}) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 4; c.shadowBlur = 7; rr(c, -232, -38, 464, 76, 12); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(28,42,77,0.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -28); c.lineTo(0, 28); c.stroke();
  const half = (x0, label, str, col, chg) => {
    c.font = `900 14px ${EN}`; c.fillStyle = NAV; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(label, x0, -19);
    rr(c, x0, -6, 196, 36, 7); c.fillStyle = '#151515'; c.fill();
    const fl = chg != null ? clamp(chg / 0.16) : 1;
    c.save(); c.translate(x0 + 98, 12); c.scale(1, 0.3 + 0.7 * fl); c.font = `900 28px ${EN}`; c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(str + ' M', 0, 1); c.restore();
  };
  half(-220, 'CHACHA NE DAUDA', chStr, '#ffffff', o.chgA);
  half(16, 'KACHHUA KITNA AAGE?', gapStr, o.gapCol || '#ff8a7a', o.chgB);
  c.restore();
}
// a number with the given decimals, but whole numbers stay whole
const fmt = (v, d) => { v = Math.max(0, v); if (d === 0) return String(Math.round(v)); const s = v.toFixed(d); return /\.0+$/.test(s) ? String(Math.round(v)) : s; };

// ---------------------------------------------------------------- the timeline (from the voice)
function times(L) {
  const T = s3Times(L, LINES), { A, B } = T;
  // a word's start by its index in the line (no spelling lookups: nukta forms differ)
  const Wi = (id, i, f) => { const ws = L.words(id); return ws[i] ? A(id) + ws[i].t : A(id) + (B(id) - A(id)) * f; };
  T.Wi = Wi;
  T.cha = Wi('f1', 5, 0.62) - 0.05; T.kach = Wi('f1', 7, 0.85) - 0.05;
  T.n90 = Wi('hero', 3, 0.45) - 0.05; T.mk0 = A('hero') + 0.15; T.mk1 = Wi('hero', 5, 0.7);
  T.x10 = Wi('f2', 5, 0.62) - 0.05;
  T.wh = A('act1') + 0.05; T.r1a = Wi('act1', 2, 0.15) - 0.05; T.r1b = Wi('act1', 6, 0.42); T.g9 = Wi('act1', 10, 0.7) - 0.05;
  T.r2a = A('act2') + 0.05; T.r2b = Wi('act2', 5, 0.5); T.phir = Wi('act2', 6, 0.62) - 0.05; T.zara = Wi('act2', 7, 0.7) - 0.05; T.zb = B('act2') + 0.15;
  T.td = Wi('twist', 4, 0.2) - 0.2; T.miss = Wi('twist', 6, 0.3) - 0.1; T.never = Wi('twist', 18, 0.82) - 0.05;
  T.rw0 = A('ans1') + 0.05; T.rw1 = A('ans1') + 0.85;
  T.time = Wi('ans1', 3, 0.4) - 0.05; T.seedha = Wi('ans1', 6, 0.7) - 0.05;
  T.r3a = A('ans2') + 0.05; T.ten = Wi('ans2', 10, 0.62) - 0.05; T.sum = Wi('ans2', 12, 0.78) - 0.05; T.r3b = Wi('ans2', 15, 0.93);
  T.bar = Wi('ans3', 4, 0.3) - 0.05; T.ahead = Wi('ans3', 6, 0.45) - 0.05; T.flip = Wi('ans3', 8, 0.58) - 0.05; T.jw = Wi('ans3', 9, 0.62) - 0.05;
  return T;
}
// where the racers are, how they move and look
function state(t, T) {
  const { A } = T, PH = 20;
  const o = { ch: 0, tt: 90, run: null, amt: 1, pose: 'stand', expr: 'smug', crawl: null, texpr: 'smug', flip: 0, medal: false, cheer: 0, decA: 0, decB: 0, g90: 0, chgA: null, chgB: null };
  const crawl = tt => tt * 7;
  if (t < T.r1a) {
    if (t >= A('f1') && t < A('hero')) o.pose = t >= T.cha ? 'stretch' : 'stand';
    if (t >= A('f2') - 0.05) { o.pose = t >= T.x10 ? 'finger' : 'stand'; o.expr = 'smug'; }
    if (t >= A('listen') - 0.05) { o.pose = 'crouch'; o.expr = 'grit'; }
    if (t >= A('hero') && t < A('f2')) o.texpr = t >= T.n90 ? 'grin' : 'smug';
  } else if (t < T.r1b + 0.02) {   // act1: Chacha 0 → 90, the tortoise 90 → 99 (both at once: 10 : 1)
    const u = accel(seg(t, T.r1a, T.r1b)); o.ch = 90 * u; o.tt = 90 + 9 * u; o.run = (t - T.r1a) * PH; o.expr = 'grit'; o.crawl = crawl(t); o.cheer = 1;
  } else if (t < T.r2a) {
    o.ch = 90; o.tt = 99; o.pose = 'pant'; o.expr = t >= T.g9 ? 'shock' : 'pant'; o.texpr = 'smug'; o.g90 = 1;
  } else if (t < T.r2b + 0.02) {   // act2: 90 → 99, 99 → 99.9
    const u = accel(seg(t, T.r2a, T.r2b)); o.ch = 90 + 9 * u; o.tt = 99 + 0.9 * u; o.run = (t - T.r2a) * PH; o.expr = 'grit'; o.crawl = crawl(t); o.cheer = 0.6; o.decB = 1;
  } else if (t < A('ans1')) {
    // and again a hair: 99 → 99.9, 99.9 → 99.99 (the "har baar" feel), then frozen through the question and the gate
    const u = ease.inOut(seg(t, T.zara, T.zb)); o.ch = 99 + 0.9 * u; o.tt = 99.9 + 0.09 * u; o.decA = u > 0 ? 1 : 0; o.decB = u > 0 ? 2 : 1;
    if (u > 0 && u < 1) { o.run = t * PH * 0.6; o.amt = 0.5; o.crawl = crawl(t); }
    o.pose = u >= 1 || u === 0 ? 'pant' : 'stand'; o.expr = t >= T.phir ? 'angry' : 'pant'; o.texpr = 'grin';
    if (t >= A('q')) { o.expr = 'think'; o.texpr = 'smug'; }
    if (t >= T.td && t < A('cmt')) { o.expr = 'shock'; o.texpr = 'grin'; }
  } else if (t < T.r3a) {   // ans1: rewind to the start
    const k = ease.inOut(seg(t, T.rw0, T.rw1)); o.ch = lerp(99.9, 0, k); o.tt = lerp(99.99, 90, k); o.decA = k < 1 ? 1 : 0; o.decB = 0;
    if (k > 0 && k < 1) { o.run = -t * PH; o.amt = 0.6; } else o.pose = k >= 1 ? 'crouch' : 'pant';
    o.expr = k >= 1 ? 'grit' : 'neutral';
  } else if (t < T.r3b + 0.02) {   // ans2: one continuous run, 0 → 100 and 90 → 100
    const u = accel(seg(t, T.r3a, T.r3b)); o.ch = 100 * u; o.tt = 90 + 10 * u; o.run = (t - T.r3a) * PH * 0.8; o.expr = 'grit'; o.crawl = crawl(t); o.cheer = 1; o.texpr = u > 0.7 ? 'shock' : 'smug';
  } else if (t < T.ahead) {   // level at 100 m
    o.ch = 100; o.tt = 100; o.pose = 'stand'; o.expr = 'happy'; o.texpr = 'shock'; o.cheer = 1;
  } else if (t < A('win') - 0.2) {   // Chacha surges past; the tortoise flips onto its back
    const u = ease.out(seg(t, T.ahead, T.ahead + 1.5)); o.ch = 100 + 21 * u; o.tt = 100;
    if (u < 1) { o.run = (t - T.ahead) * PH; o.expr = 'grit'; } else { o.pose = 'cheer'; o.expr = 'happy'; }
    o.flip = seg(t, T.flip, T.flip + 0.25); o.texpr = 'shock'; o.cheer = 1;
  } else {   // the winner card, the outro: the medal; the tortoise back on its feet beside him
    o.ch = 121; o.tt = lerp(100, 108, ease.inOut(seg(t, A('win') - 0.2, A('outro') + 0.6))); o.crawl = t < A('outro') + 0.6 ? crawl(t) : null;
    o.pose = t < A('outro') ? 'cheer' : 'stand'; o.expr = t < A('outro') ? 'happy' : 'sleep'; o.medal = true; o.texpr = 'grin';
  }
  o.night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  o.chgA = t - (t < T.r1b ? -9 : t < T.r2b ? T.r1b : t < T.zara ? T.r2b : T.zara + 0.3);
  o.chgB = o.chgA;
  return o;
}
// the camera that keeps both racers in shot
// the band between the HUD and the bottom (screen y ~300..880) holds both: Chacha's head to the tortoise's feet
const pairCam = (ch, tt, zMax = 3.6) => { const top = ym(Math.min(ch, tt)) - 62, bot = ym(Math.max(ch, tt)) + 12, z = clamp(600 / (bot - top + 60), 0.82, zMax); return { x: 272, y: (top + bot) / 2 - 110 / z, z }; };
function camAt(t, T, st) {
  const { A } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const START = { x: 262, y: ym(0) - 24, z: 3.0 }, CLOSE = { x: 258, y: ym(0) - 28, z: 3.8 }, TORT = { x: 290, y: ym(90) - 14, z: 3.6 };
  const DIVE = { x: 272, y: ym(99.9) - 18, z: 2.4 }, AFTER = { x: 272, y: ym(107) - 70, z: 2.0 };
  let cm;
  if (t < A('f1') - 0.1) cm = WIDE;
  else if (t < A('hero') - 0.05) cm = mixCam(WIDE, START, k(A('f1') - 0.1, A('f1') + 0.7));
  else if (t < A('f2') - 0.1) cm = hopCam(START, TORT, k(A('hero') - 0.05, T.mk1 + 0.2), 1.3);
  else if (t < A('listen') - 0.1) cm = hopCam(TORT, CLOSE, k(A('f2') - 0.1, A('f2') + 0.8), 1.4);
  else if (t < A('q') - 0.1) cm = mixCam(CLOSE, pairCam(st.ch, st.tt), k(A('listen') - 0.1, A('listen') + 0.7));
  else if (t < T.td) cm = mixCam(pairCam(99.9, 99.99), WIDE, k(A('q') - 0.1, A('q') + 0.7));
  else if (t < A('cmt') - 0.1) cm = mixCam(WIDE, DIVE, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(DIVE, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < T.ahead) cm = mixCam(WIDE, pairCam(st.ch, st.tt, 3.0), k(A('ans1') - 0.15, A('ans1') + 0.5));
  else if (t < A('outro') - 0.1) cm = mixCam(pairCam(100, 100, 3.0), AFTER, k(T.ahead, T.jw + 0.3));
  else cm = mixCam(AFTER, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}
// evening from the question to the gate; night for the outro (stars, the diyas glow)
function grade(c, t, T, cm, st) {
  const { A } = T, eve = seg(t, A('opts'), A('cmt')) * (1 - seg(t, A('ans1') - 0.3, A('ans1') + 0.3)) + seg(t, A('win') - 0.3, A('win')) * (1 - st.night);
  c.save(); c.globalCompositeOperation = 'multiply';
  if (eve > 0) { c.fillStyle = `rgba(255,186,120,${0.3 * clamp(eve)})`; c.fillRect(0, 0, W, H); }
  if (st.night > 0) { c.fillStyle = `rgba(36,52,120,${0.78 * st.night})`; c.fillRect(0, 0, W, H); }
  c.restore();
  if (st.night > 0) {
    stars(c, t, st.night, toS(cm, 0, 140)[1]);
    for (const x of [140, 180, 360, 400]) { const [sx, sy] = toS(cm, x, ym(FIN) + 1); glow(c, sx, sy, 40 * cm.z, '#ffcf6a', 0.7 * st.night); }
    { const [sx, sy] = toS(cm, 377, ym(FIN) - 14); glow(c, sx, sy, 60 * cm.z, '#ffd27a', 0.5 * st.night); }
  }
}

// ---------------------------------------------------------------- the one scene
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T, st);
  inWorld(c, cm, () => world(c, t, cm, T, st));
  grade(c, t, T, cm, st);
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.jw, 0.35);
  const ats = (x, y) => toS(cm, x, y), hk = hudK(t, T);
  // HUD: metres run + the gap
  { const gap = st.tt - st.ch, done = t >= T.bar && t < A('win');
    hudPanel(c, W / 2, 205, fmt(st.ch, st.decA), done ? '0' : fmt(gap, st.decB), hk, { chgA: st.chgA, chgB: st.chgB, gapCol: done ? '#7CFC9A' : '#ff8a7a' }); }
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  topTag(c, 'AAJ GAON MEIN RACE!', KK(t, A('f1'), T.cha), { size: 28 });
  topTag(c, ['CHACHA', 'vs KACHHUA'], KK(t, T.cha, A('hero')), { kind: 'tape', size: 28, cols: [NAV, '#2e7d32'] });
  { const [x, y] = ats(LANE_C, ym(st.ch) - 128 * SC); tag(c, x, y - 18, 'CHACHA', KK(t, T.cha, A('hero')), { kind: 'white', size: 20, cols: ['#c62828'] }); }
  topTag(c, ['KACHHUE KO', 'CHHOOT MILI…'], KK(t, A('hero'), T.n90), { size: 26 });
  topTag(c, ['KACHHUA:', '90 M AAGE!'], KK(t, T.n90, A('f2')), { kind: 'tape', size: 28 });
  { const [x, y] = ats(LANE_T, ym(st.tt) - 50 * SC); tag(c, x, y - 22, 'KACHHUA', KK(t, T.n90 + 0.2, A('f2')), { kind: 'white', size: 18, cols: ['#2e7d32'] }); }
  topTag(c, 'AUR CHACHA?', KK(t, A('f2'), T.x10), { size: 28 });
  topTag(c, 'CHACHA = 10x TEZ!', KK(t, T.x10, A('listen')), { kind: 'tape', size: 30 });
  { const [x, y] = ats(LANE_C + 34, ym(0) - 104 * SC); tag(c, x + 16, y, '10x', KK(t, T.x10 + 0.1, A('listen')), { kind: 'red', size: 22, rot: 0.12 }); }
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  // act 1 + act 2 (Zeno's steps)
  topTag(c, 'SEETI BAJI!', KK(t, A('act1'), T.r1b), { kind: 'tape', size: 30 });
  topTag(c, ['CHACHA PAHUNCHE', '90 M PAR…'], KK(t, T.r1b, T.g9), { size: 26 });
  topTag(c, ['PAR KACHHUA', '9 M AAGE!'], KK(t, T.g9, A('act2')), { kind: 'red', size: 26 });
  topTag(c, 'CHACHA: 9 M AUR…', KK(t, A('act2'), T.phir), { size: 28 });
  topTag(c, ['KACHHUA PHIR', 'ZARA SA AAGE!'], KK(t, T.phir, A('q')), { kind: 'red', size: 26 });
  { const [x, y] = ats(LANE_T, ym(st.tt) - 40 * SC); floatTag(c, t, x + 22, y - 10, '+9 M', T.r1b - 0.1, { kind: 'green', size: 16 }); floatTag(c, t, x + 22, y - 10, '+0.9 M', T.r2b - 0.1, { kind: 'green', size: 16 }); }
  // the question
  topTag(c, ['CHACHA KACHHUE KO', 'KAHAN PAKDENGE?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 25 });
  { const qk = seg(t, A('q') + 0.5, A('q') + 1.1) * (1 - seg(t, T.td, T.td + 0.15)), [x, y] = ats(273, ym(st.ch) - 120 * SC), qs = clamp(8 + 4 * cm.z, 13, 24); qMarks(c, t, x, y - qs, qk, qs); }
  // the shared beats (with the Zeno twist)
  s3Overlay(c, t, T, { opts: ['A) KABHI NAHI', 'B) 90 M', 'C) 100 M', 'D) 99 M'], winner: WINNER, twistArt: (c2, t2, k) => philosopher(c2, t2, k, T), missTag: '2500 SAAL PURANI PAHELI' });
  // the answer
  chip(c, t, 'REPLAY', seg(t, T.rw0, T.rw0 + 0.2) * (1 - seg(t, T.r3b + 0.3, T.r3b + 0.5)), 268);
  topTag(c, ['90 → 9 → 0.9 → 0.09…', 'ANGINAT TUKDE'], KK(t, A('ans1'), T.time), { size: 24 });
  topTag(c, ['TUKDE ANGINAT,', 'PAR TIME NAHI!'], KK(t, T.time, T.seedha), { kind: 'tape', size: 26 });
  topTag(c, 'SEEDHA HISAAB!', KK(t, T.seedha, A('ans2')), { kind: 'green', size: 30 });
  topTag(c, ['CHACHA: 100 M', 'KACHHUA: 10 GUNA KAM'], KK(t, A('ans2'), T.sum), { size: 24 });
  topTag(c, '90 + 10 = 100!', KK(t, T.sum, A('ans3')), { kind: 'green', size: 32 });
  { const [x, y] = ats(LANE_T, ym(st.tt) - 40 * SC); floatTag(c, t, x + 24, y - 10, '+10 M', T.ten, { kind: 'green', size: 18, dur: 1.8 }); }
  topTag(c, '100 M PAR BARABAR!', KK(t, A('ans3'), T.ahead), { kind: 'tape', size: 28 });
  topTag(c, 'AUR CHACHA AAGE!', KK(t, T.ahead, T.jw), { kind: 'green', size: 30 });
  { const [x, y] = ats(273, ym(100) + 30); redStamp(c, x, y, 'BARABAR!', seg(t, T.bar, T.bar + 0.3) * (1 - seg(t, T.ahead, T.ahead + 0.2)), { size: 34, col: '#2e8b57' }); }
  answerTag(c, t, T, ['ANSWER:', 'C) 100 M'], T.jw, 330);
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const atL = (s, id) => s.lines[K[id]].a, TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-27-kachhua', bg: '#6dbb52', cover: 28.8,
  // the villagers cheering during the runs: a crowd bed (cheap; the 'cheer' effect's applause grains made the offline
  // audio mix too slow for the render watchdog)
  ambience: tl => { const s = tl.shots[0], T = TS(s), at = x => s.start + x;
    return [{ type: 'birds', from: 0, to: tl.total, gain: 0.5 }, { type: 'wind', from: 0, to: tl.total, gain: 0.15 },
      { type: 'crowd', from: at(T.r1a - 0.2), to: at(T.r1b + 1.0), gain: 0.8 }, { type: 'crowd', from: at(T.r3a), to: at(T.r3b + 0.8), gain: 0.6 },
      { type: 'crowd', from: at(T.bar - 0.2), to: at(T.jw + 2.2), gain: 0.8 }]; },
  shots: [{ ...shotBase, tail: 1.0, vo: LINES, oneTake: TAKE,
    sfx: [
      ...s3Sfx(K, TS),
      [s => TS(s).cha, 'pop', { f: 520, gain: 0.25 }], [s => TS(s).kach, 'pop', { f: 760, gain: 0.25 }],
      [s => TS(s).mk0, 'whoosh', { dur: 1.2, gain: 0.15 }], [s => TS(s).n90, 'chime', { notes: [79, 83], gain: 0.4 }],
      [s => TS(s).x10, 'impact', { gain: 0.35 }],
      // act 1 + 2: the whistle, the running, the crowd
      [s => TS(s).wh, 'whistle', { n: 2, gain: 0.12 }], [s => TS(s).r1a, 'run', { n: 9, gap: 0.24, gain: 0.3 }], 
      [s => TS(s).r1b, 'hit', { gain: 0.3 }], [s => TS(s).g9, 'impact', { gain: 0.4 }],
      [s => TS(s).r2a, 'run', { n: 5, gap: 0.24, gain: 0.3 }], [s => TS(s).r2b, 'hit', { gain: 0.3 }], [s => TS(s).phir, 'impact', { gain: 0.4 }],
      [s => TS(s).zara, 'swish', { gain: 0.25 }],
      [s => TS(s).never, 'hit', { gain: 0.35 }],
      // the answer
      [s => TS(s).rw0, 'whoosh', { dur: 0.8, f: 2400, f2: 300, gain: 0.2 }],
      [s => TS(s).time, 'tick', { n: 4, gap: 0.2, gain: 0.3 }], [s => TS(s).seedha, 'pop', { f: 700, gain: 0.3 }],
      [s => TS(s).r3a, 'whistle', { n: 1, gain: 0.1 }], [s => TS(s).r3a + 0.2, 'run', { n: 18, gap: 0.26, gain: 0.25 }], 
      [s => TS(s).ten, 'pop', { f: 640, gain: 0.3 }], [s => TS(s).sum, 'chime', { notes: [72, 76, 79], gain: 0.5 }],
      [s => TS(s).bar, 'bell', { f: 880, gain: 0.45 }], [s => TS(s).ahead, 'whoosh', { dur: 0.6, gain: 0.25 }], [s => TS(s).flip, 'thud', { gain: 0.4 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }], 
      [s => atL(s, 'outro') + 0.3, 'bell', { f: 660, gain: 0.3 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
