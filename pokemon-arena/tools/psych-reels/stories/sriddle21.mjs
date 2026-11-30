// मंटू की तीलियाँ: "एक मौका" #21 (scripts/riddles-ek-mauka-types.md, T2), the Season 3 flow (shared parts: s3kit.mjs).
// Riddle (matchsticks): 4 − 9 = 5 is wrong; move exactly ONE stick to make it right. Answer: D) 4 = 9 − 5
// (take one stick from the "=" and lay it on the "−": the minus becomes "=", the equals becomes "−"). Checked with
// scratchpad types/match.mjs: the only one-stick fix. The two acted tries are real one-stick moves:
//   9's upper-left stick onto the 5's lower-left → 4 − 3 = 6 (wrong);  9's upper-right stick onto the 5 → 4 − 5 = 9 (wrong).
// Distractors (none is one stick): A) 9 − 4 = 5 (the trap) · B) 4 + 1 = 5 · C) 8 − 3 = 5.
// Voice: ONE take (s3Lines take: true + oneTake TAKE, cut by DTW alignment); wordTimes = measured word starts
// (speech runs + STT of slices) where the take's spread estimates were off.
// One location: Mantu's table under a hanging lamp (teal wall, window, a chai shelf); the sticks lie flat on the table.
// HUD: KOSHISH (tries) 00 → 01 → 02, then 03 (green) for the answer.
// Make it:  node make.mjs --reel=riddle21
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, KK, tint, stars, TAKE,
  tag, topTag, flipC, redStamp, confetti, NAV, GOLD, EN } from '../s3kit.mjs';

const WINNER = WINNERS[21];
// ---------------------------------------------------------------- the script (voiced as one take; keep the words as they are)
const { LINES, K } = s3Lines({
  winner: WINNER, take: true,
  setup: [
    { id: 'hero', text: 'ये है मंटू, और ये है उसकी माचिस की तीलियों वाली पहेली।', gap: 0.2 },
    { id: 'f1', text: 'मेज़ पर बना है, चार माइनस नौ बराबर पाँच, जो सरासर ग़लत है।', gap: 0.2 },
  ],
  act: [
    { id: 'act1', text: 'नियम एक ही है, कोई एक तीली उठाओ, और कहीं और रख दो।', gap: 0.3 },
    { id: 'act2', text: 'पहली कोशिश, नौ की एक तीली पाँच पर रखी, तो बना चार माइनस तीन बराबर छह, ग़लत!', gap: 0.3,
      wordTimes: [0.1, 0.43, 0.79, 0.92, 1.04, 1.26, 1.58, 1.85, 2.08, 2.44, 2.56, 2.8, 3.1, 3.67, 3.9, 4.25, 4.85] },
    { id: 'act3', text: 'दूसरी कोशिश, नौ की दूसरी तीली खिसकाई, तो बना चार माइनस पाँच बराबर नौ, फिर ग़लत!', gap: 0.35,
      wordTimes: [0.12, 0.42, 1.05, 1.2, 1.32, 1.65, 1.9, 2.58, 2.72, 3.03, 3.3, 3.7, 3.95, 4.3, 4.76, 4.92] },
  ],
  q: { id: 'q', text: 'तो बताओ, सिर्फ़ एक तीली खिसकाकर, सही हिसाब कैसे बनेगा?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— नौ माइनस चार बराबर पाँच, बी— चार प्लस एक बराबर पाँच, सी— आठ माइनस तीन बराबर पाँच, डी— चार बराबर नौ माइनस पाँच।', gap: 0.2,
    wordTimes: [0.09, 0.66, 1.0, 1.4, 2.04, 2.55, 3.05, 3.67, 4.0, 4.35, 4.55, 5.02, 5.57, 6.07, 6.35, 6.92, 7.25, 7.65, 8.23, 8.74, 9.1, 9.78, 10.05, 10.5] },
  ans: [
    { id: 'ans1', text: 'नंबर मत छेड़ो, निशान देखो, बराबर में दो तीलियाँ हैं, और माइनस में सिर्फ़ एक।', gap: 0.15,
      wordTimes: [0.24, 0.47, 0.62, 1.33, 1.62, 2.31, 2.62, 2.75, 2.88, 3.15, 3.71, 3.85, 4.15, 4.28, 4.74] },
    { id: 'ans2', text: 'बराबर की ऊपर वाली तीली उठाओ, और माइनस पर रख दो, तो माइनस बन गया बराबर, और बराबर बन गया माइनस।', gap: 0.15,
      wordTimes: [0.27, 0.6, 0.71, 0.96, 1.16, 1.4, 2.26, 2.45, 2.75, 2.88, 3.0, 3.49, 3.62, 3.95, 4.07, 4.2, 4.9, 5.05, 5.4, 5.52, 5.68] },
    { id: 'ans3', text: 'चार बराबर नौ माइनस पाँच, बिल्कुल सही, जवाब है डी!', gap: 0.1,
      wordTimes: [0.23, 0.45, 0.8, 0.98, 1.3, 2.0, 2.35, 2.99, 3.3, 3.5] },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the equation (world = screen at z 1)
const TY = 330;                                  // the table's far edge (Mantu sits behind it)
const SL = 70, SH = 140, CY = 560, IN = 6;       // digit width/height, the equation's centre line, the stick inset
const XS = { d0: 92, s0: 181, d1: 270, s1: 359, d2: 448 };
function segPose(cx, s) {
  const w = SL / 2, h = SH / 2;
  return { a: [cx - w + IN, CY - h, cx + w - IN, CY - h, 1], b: [cx + w, CY - h + IN, cx + w, CY - IN, 0], c: [cx + w, CY + IN, cx + w, CY + h - IN, 0],
    d: [cx - w + IN, CY + h, cx + w - IN, CY + h, 1], e: [cx - w, CY + IN, cx - w, CY + h - IN, 0], f: [cx - w, CY - h + IN, cx - w, CY - IN, 0],
    g: [cx - w + IN, CY, cx + w - IN, CY, 1] }[s];
}
const signPose = (cx, dy) => [cx - 27, CY + dy, cx + 27, CY + dy, 1];
// every stick: id → its home pose [x1, y1, x2, y2, head end (0 = first point, 1 = second)]
const HOME = {};
for (const s of 'bcfg') HOME['d0' + s] = segPose(XS.d0, s);
for (const s of 'abcdfg') HOME['d1' + s] = segPose(XS.d1, s);
for (const s of 'acdfg') HOME['d2' + s] = segPose(XS.d2, s);
HOME.s0m = signPose(XS.s0, 0); HOME.s1u = signPose(XS.s1, -15); HOME.s1l = signPose(XS.s1, 15);
const DIGITS = new Set(Object.keys(HOME).filter(k => k[0] === 'd'));

// ---------------------------------------------------------------- a matchstick (flat on the table; lift raises it)
function stick(c, p, o = {}) {
  const [x1, y1, x2, y2, he] = p, lift = o.lift || 0, ang = Math.atan2(y2 - y1, x2 - x1), len = Math.hypot(x2 - x1, y2 - y1);
  c.save(); c.globalAlpha *= o.alpha ?? 1;
  // the shadow (further away when lifted)
  c.save(); c.translate((x1 + x2) / 2 + 3 + lift * 14, (y1 + y2) / 2 + 4 + lift * 20); c.rotate(ang); c.globalAlpha *= 0.28 * (1 - lift * 0.4);
  rr(c, -len / 2, -4.5, len, 9, 4.5); c.fillStyle = '#2a1408'; c.fill(); c.restore();
  c.translate((x1 + x2) / 2, (y1 + y2) / 2 - lift * 26); c.rotate(ang); const sc = 1 + lift * 0.22; c.scale(sc, sc);
  if (o.glow > 0) glow(c, 0, 0, len * 0.75, o.glowCol || GOLD, 0.55 * o.glow);
  cel(c, () => rr(c, -len / 2, -4, len, 8, 3), o.body || '#f3d495', '#c99a52', [0, 1.5], 1.4);
  c.strokeStyle = 'rgba(150,100,40,0.35)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(-len / 2 + 6, -1); c.lineTo(len / 2 - 8, -1); c.stroke();
  const hx = he ? len / 2 - 3 : -len / 2 + 3;
  cel(c, () => ell(c, hx, 0, 7.5, 6.2), '#d8342c', '#9e1f1a', [0, 1.5], 1.4);
  c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, hx - 2, -2, 2.4, 1.5); c.fill();
  c.restore();
}

// ---------------------------------------------------------------- Mantu (front view, behind the table; y = the table edge)
const SKIN = '#c98c62';
function mantu(c, t, x, y, o = {}) {
  c.save(); c.translate(x, y);
  const lw = 2.4, sk = S(SKIN, 0.22), pose = o.pose || 'rest', ex = o.expr || 'smile', bob = Math.sin(t * 2.4) * 1.2, shirt = '#f08a2c';
  // body: a T-shirt with a white stripe
  cel(c, () => rr(c, -54, -76 + bob, 108, 100, 26), shirt, S(shirt, 0.25), [-4, 2], lw);
  c.fillStyle = '#ffffff'; c.fillRect(-53, -36 + bob, 106, 9);
  cel(c, () => rr(c, -10, -88 + bob, 20, 16, 5), SKIN, sk, [0, 0], lw);
  // arms (raised poses; the resting hands are drawn on the table later)
  const arm = (sd, el, hd, extra) => {
    const sh = [sd * 46, -62 + bob];
    cel(c, () => capsule(c, sh, el, 12, 10.5), SKIN, sk, [-1, 1], lw);
    cel(c, () => capsule(c, sh, [lerp(sh[0], el[0], 0.5), lerp(sh[1], el[1], 0.5)], 14, 13), shirt, S(shirt, 0.25), [-1, 1], lw);
    cel(c, () => capsule(c, el, hd, 10.5, 9.5), SKIN, sk, [-1, 1], lw);
    if (extra === 'thumb') cel(c, () => capsule(c, [hd[0], hd[1] - 4], [hd[0] + 1, hd[1] - 18], 4.4, 3.8), SKIN, sk, [0, 0], lw);
    cel(c, () => circ(c, hd[0], hd[1], 9.5), SKIN, sk, [-1, 1], lw);
  };
  const wv = Math.sin(t * 9) * 7, ch = Math.abs(Math.sin(t * 8)) * 6;
  const P = {
    rest: [[[-66, -10], [-64, 20]], [[66, -10], [64, 20]]],
    wave: [[[-66, -10], [-64, 20]], [[74, -92], [86 + wv, -134]]],
    chin: [[[-66, -10], [-64, 20]], [[50, -30], [16, -92]]],
    cheeks: [[[-64, -64], [-44, -112]], [[64, -64], [44, -112]]],
    cheer: [[[-74, -98], [-86, -146 - ch]], [[74, -98], [86, -146 - ch]]],
    thumb: [[[-66, -10], [-64, 20]], [[70, -78], [70, -116], 'thumb']],
  }[pose] || [[[-66, -10], [-64, 20]], [[66, -10], [64, 20]]];
  arm(-1, ...P[0]); arm(1, ...P[1]);
  // the head
  const hy = -134 + bob;
  for (const sd of [-1, 1]) cel(c, () => ell(c, sd * 44, hy + 4, 8, 10), SKIN, sk, [0, 0], lw);
  cel(c, () => circ(c, 0, hy, 45), SKIN, S(SKIN, 0.18), [-4, 3], lw);
  // spiky hair
  cel(c, () => { c.beginPath(); c.moveTo(-46, hy - 2); c.quadraticCurveTo(-50, hy - 40, -24, hy - 50); c.lineTo(-20, hy - 64); c.lineTo(-6, hy - 52); c.lineTo(4, hy - 68); c.lineTo(14, hy - 52); c.lineTo(30, hy - 62); c.lineTo(30, hy - 46);
    c.quadraticCurveTo(52, hy - 38, 46, hy - 4); c.quadraticCurveTo(40, hy - 26, 20, hy - 30); c.quadraticCurveTo(0, hy - 22, -18, hy - 30); c.quadraticCurveTo(-38, hy - 26, -46, hy - 2); c.closePath(); }, '#231b22', '#120d12', [0, 2], lw);
  // brows
  const raise = ex === 'shock' ? -6 : 0;
  c.strokeStyle = '#231b22'; c.lineWidth = 4; c.lineCap = 'round';
  for (const sd of [-1, 1]) { const tilt = ex === 'sad' ? sd * -3 : ex === 'think' && sd === 1 ? -4 : 0; c.beginPath(); c.moveTo(sd * 8, hy - 16 + raise - tilt); c.quadraticCurveTo(sd * 15, hy - 21 + raise, sd * 24, hy - 17 + raise + tilt); c.stroke(); }
  // eyes
  const blink = (t % 3.4) < 0.12 && ex !== 'shock';
  for (const sd of [-1, 1]) {
    const ex0 = sd * 16, ey = hy - 3;
    if (ex === 'grin' || blink || (ex === 'wink' && sd === 1)) { c.strokeStyle = '#231b22'; c.lineWidth = 3; c.beginPath(); c.arc(ex0, ey + 2, 6, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); continue; }
    const big = ex === 'shock' ? 1.25 : 1;
    ell(c, ex0, ey, 8.5 * big, 10 * big); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.8; c.strokeStyle = '#231b22'; c.stroke();
    const lx = ex === 'think' ? -3 : ex === 'look' ? 0 : 0, ly = ex === 'think' ? -3 : ex === 'look' ? 4 : 0, pr = ex === 'shock' ? 3.2 : 4.8;
    circ(c, ex0 + lx, ey + ly + 1, pr); c.fillStyle = '#231b22'; c.fill(); circ(c, ex0 + lx + 1.5, ey + ly - 1, 1.5); c.fillStyle = '#ffffff'; c.fill();
  }
  // cheeks + nose
  c.fillStyle = 'rgba(240,110,90,0.28)'; for (const sd of [-1, 1]) { ell(c, sd * 26, hy + 14, 8, 5); c.fill(); }
  c.strokeStyle = S(SKIN, 0.35); c.lineWidth = 2; c.beginPath(); c.moveTo(-2, hy + 8); c.quadraticCurveTo(2, hy + 12, -2, hy + 14); c.stroke();
  // the mouth
  c.fillStyle = '#5a1e1e'; c.strokeStyle = '#231b22'; c.lineWidth = 2.2;
  if (ex === 'shock') { ell(c, 0, hy + 27, 7, 9); c.fill(); c.stroke(); }
  else if (ex === 'grin' || ex === 'wink') { c.beginPath(); c.moveTo(-15, hy + 20); c.quadraticCurveTo(0, hy + 40, 15, hy + 20); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#e57373'; ell(c, 0, hy + 30, 6, 3.5); c.fill(); }
  else if (ex === 'sad') { c.beginPath(); c.moveTo(-10, hy + 28); c.quadraticCurveTo(0, hy + 20, 10, hy + 28); c.stroke(); }
  else if (ex === 'think') { c.beginPath(); c.moveTo(-6, hy + 26); c.lineTo(9, hy + 23); c.stroke(); }
  else { c.beginPath(); c.moveTo(-12, hy + 22); c.quadraticCurveTo(0, hy + 32, 12, hy + 22); c.stroke(); }
  c.restore();
}
function hands(c, x, y, pose) {   // the resting hands on the table (the raised ones are drawn with the body)
  const sides = pose === 'rest' ? [-1, 1] : ['chin', 'thumb', 'wave'].includes(pose) ? [-1] : [];
  for (const sd of sides) cel(c, () => { ell(c, x + sd * 64, y + 22, 13, 10); }, SKIN, S(SKIN, 0.22), [-1, 1], 2.2);
}

// ---------------------------------------------------------------- the room + table
function room(c, t, v) {
  c.fillStyle = '#3d7d84'; c.fillRect(v.x0, v.y0, v.x1 - v.x0, TY + 10 - v.y0);
  c.fillStyle = 'rgba(255,255,255,0.05)'; for (let x = -60; x < 620; x += 40) c.fillRect(x, v.y0, 20, TY + 10 - v.y0);
  // the window (left)
  cel(c, () => rr(c, 26, 112, 150, 170, 8), '#8b5a2b', '#6b4020', [3, 0], 2.4);
  c.fillStyle = lin(c, 0, 124, 0, 270, [[0, '#5fb6ef'], [1, '#cfeefe']]); rr(c, 38, 124, 126, 146, 4); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.9)'; for (const [dx, dy, r] of [[70, 168, 11], [84, 162, 14], [99, 168, 10]]) { circ(c, dx + Math.sin(t * 0.3) * 6, dy, r); c.fill(); }
  c.fillStyle = '#8b5a2b'; c.fillRect(98, 124, 6, 146); c.fillRect(38, 194, 126, 6);
  // the shelf (right): a kettle and glasses
  cel(c, () => rr(c, 372, 236, 150, 10, 2), '#8b5a2b', '#6b4020', [0, 2], 1.8);
  cel(c, () => { c.beginPath(); c.moveTo(396, 236); c.lineTo(402, 200); c.quadraticCurveTo(420, 190, 438, 200); c.lineTo(444, 236); c.closePath(); }, '#c9d1d6', '#9aa4aa', [-2, 0], 1.8);
  c.strokeStyle = '#7a848a'; c.lineWidth = 3; c.beginPath(); c.moveTo(444, 214); c.quadraticCurveTo(460, 206, 462, 196); c.stroke(); c.beginPath(); c.arc(420, 196, 9, Math.PI, 0); c.stroke();
  for (const gx of [474, 500]) { cel(c, () => { c.beginPath(); c.moveTo(gx - 9, 210); c.lineTo(gx + 9, 210); c.lineTo(gx + 7, 236); c.lineTo(gx - 7, 236); c.closePath(); }, 'rgba(220,240,255,0.6)', 'rgba(160,190,210,0.6)', [0, 0], 1.4); c.fillStyle = '#c98a52'; c.fillRect(gx - 7, 222, 14, 13); }
  // the hanging lamp
  c.strokeStyle = '#1c1c1c'; c.lineWidth = 2; c.beginPath(); c.moveTo(270, v.y0); c.lineTo(270, 40); c.stroke();
  cel(c, () => { c.beginPath(); c.moveTo(244, 40); c.lineTo(296, 40); c.lineTo(318, 76); c.lineTo(222, 76); c.closePath(); }, '#e0a84a', '#c08830', [2, 0], 2);
  circ(c, 270, 80, 9); c.fillStyle = '#fff6c8'; c.fill();
}
function table(c, t, v) {
  c.fillStyle = '#b4733e'; c.fillRect(v.x0, TY, v.x1 - v.x0, v.y1 - TY);
  for (let i = 0; i < 9; i++) { const y = TY + 18 + i * 76; c.fillStyle = 'rgba(80,40,10,0.18)'; c.fillRect(v.x0, y, v.x1 - v.x0, 3); }
  c.strokeStyle = 'rgba(90,45,15,0.18)'; c.lineWidth = 1.4; for (let i = 0; i < 16; i++) { const r = rng(i * 13 + 4), y = TY + 30 + r() * 600, x = r() * 540; c.beginPath(); c.moveTo(x - 60, y); c.quadraticCurveTo(x, y + 6 * (r() - 0.5), x + 60, y); c.stroke(); }
  cel(c, () => rr(c, -30, TY - 8, W + 60, 14, 4), '#9a5e30', '#7a4626', [0, 2], 2);
  // the matchbox (bottom left) and a cutting chai (bottom right)
  c.save(); c.translate(84, 908); c.rotate(-0.12);
  cel(c, () => rr(c, -46, -28, 92, 56, 5), '#f2c230', '#c89a1a', [0, 3], 2); rr(c, -36, -18, 72, 36, 4); c.fillStyle = '#c62828'; c.fill();
  c.font = `900 15px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TILI', 0, 1); c.restore();
  cel(c, () => { c.beginPath(); c.moveTo(442, 880); c.lineTo(486, 880); c.lineTo(480, 938); c.lineTo(448, 938); c.closePath(); }, 'rgba(225,242,250,0.75)', 'rgba(160,190,210,0.7)', [0, 0], 1.6);
  c.fillStyle = '#c98a52'; c.beginPath(); c.moveTo(444, 894); c.lineTo(484, 894); c.lineTo(480, 936); c.lineTo(448, 936); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 1.6; c.lineCap = 'round';
  for (const sd of [-1, 1]) { c.beginPath(); for (let i = 0; i <= 10; i++) { const yy = 872 - i * 2.4, xx = 464 + sd * 6 + Math.sin(i * 0.8 + t * 4 + sd) * 3; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); }
}

// ---------------------------------------------------------------- the timeline
function times(L) {
  const T = s3Times(L, LINES), { A, B } = T;
  // a word's start by its index in the line (no spelling lookups: nukta forms differ)
  const Wi = (id, i, f) => { const ws = L.words(id); return ws[i] ? A(id) + ws[i].t : A(id) + (B(id) - A(id)) * f; };
  T.Wi = Wi;
  T.man = Wi('hero', 2, 0.15) - 0.05;
  T.f4 = Wi('f1', 4, 0.3) - 0.05; T.bad0 = Wi('f1', 9, 0.7) - 0.05;
  T.rule = Wi('act1', 4, 0.3) - 0.05; T.wig0 = Wi('act1', 7, 0.5) - 0.1; T.wig1 = Wi('act1', 11, 0.85) + 0.25;
  T.m1a = Wi('act2', 2, 0.15) - 0.05; T.m1b = Wi('act2', 8, 0.45) + 0.25; T.read1 = Wi('act2', 9, 0.5) - 0.05; T.x1 = Wi('act2', 16, 0.9) - 0.05;
  T.r1a = A('act3') - 0.05; T.r1b = A('act3') + 0.65;
  T.m2a = Wi('act3', 2, 0.2) - 0.05; T.m2b = Wi('act3', 6, 0.38) + 0.3; T.read2 = Wi('act3', 7, 0.5) - 0.05; T.x2 = Wi('act3', 15, 0.92) - 0.05;
  T.r2a = A('q') - 0.1; T.r2b = A('q') + 0.55;
  T.dim = A('ans1') + 0.15; T.sig = Wi('ans1', 3, 0.25) - 0.05; T.two = Wi('ans1', 5, 0.45) - 0.05; T.one = Wi('ans1', 11, 0.75) - 0.05;
  T.m3a = A('ans2') + 0.2; T.m3b = Wi('ans2', 10, 0.5) + 0.1; T.nud = T.m3b + 0.05;
  T.mb = Wi('ans2', 11, 0.55) - 0.05; T.bm = Wi('ans2', 16, 0.8) - 0.05;
  T.ok = Wi('ans3', 5, 0.5) - 0.05; T.jw = Wi('ans3', 9, 0.9) - 0.05;
  return T;
}
// where every stick is at time t
function sticksAt(t, T) {
  const P = {}; for (const k in HOME) P[k] = { pose: HOME[k], lift: 0 };
  const fly = (id, from, to, a, b) => { const k = ease.inOut(seg(t, a, b)); if (t < a) return; if (k >= 1) { P[id] = { pose: to, lift: 0 }; return; }
    const p = from.map((v, i) => i < 4 ? lerp(v, to[i], k) : to[4]); P[id] = { pose: p, lift: Math.sin(Math.PI * k), moving: true }; };
  // act1: the 4's middle stick lifts and drops back (just the rule)
  { const k = seg(t, T.wig0, T.wig1); if (k > 0 && k < 1) P.d0g = { pose: HOME.d0g, lift: Math.sin(Math.PI * k) * 0.8, moving: true }; }
  // try 1: 9's upper-left (f) → 5's lower-left (e): 4 − 3 = 6; back at the start of act3
  const E5 = segPose(XS.d2, 'e'), B5 = segPose(XS.d2, 'b');
  if (t >= T.m1a && t < T.r1b) { if (t < T.r1a) fly('d1f', HOME.d1f, E5, T.m1a, T.m1b); else fly('d1f', E5, HOME.d1f, T.r1a, T.r1b); }
  // try 2: 9's upper-right (b) → 5's upper-right (b): 4 − 5 = 9; back as the question starts
  if (t >= T.m2a && t < T.r2b) { if (t < T.r2a) fly('d1b', HOME.d1b, B5, T.m2a, T.m2b); else fly('d1b', B5, HOME.d1b, T.r2a, T.r2b); }
  // the answer: the upper stick of "=" onto the "−", then both signs settle (− at the centre, = at ±15)
  if (t >= T.m3a) {
    fly('s1u', HOME.s1u, signPose(XS.s0, -15), T.m3a, T.m3b);
    const n = ease.inOut(seg(t, T.nud, T.nud + 0.4));
    P.s0m = { pose: signPose(XS.s0, 15 * n), lift: 0 }; P.s1l = { pose: signPose(XS.s1, 15 * (1 - n)), lift: 0 };
  }
  return P;
}
function state(t, T) {
  const { A } = T, o = { pose: 'rest', expr: 'smile' };
  if (t >= A('hero') - 0.1 && t < A('f1')) o.pose = 'wave';
  if (t >= T.man + 0.3 && t < T.man + 1.0) o.expr = 'wink';
  if (t >= A('f1')) o.expr = 'look';
  if ((t >= T.x1 && t < A('act3')) || (t >= T.x2 && t < A('q'))) { o.pose = 'cheeks'; o.expr = 'shock'; }
  if (t >= A('q') && t < A('ans1')) { o.pose = 'chin'; o.expr = 'think'; }
  if (t >= T.td && t < A('cmt')) { o.pose = 'cheeks'; o.expr = 'shock'; }
  if (t >= A('ans1')) { o.pose = 'rest'; o.expr = 'look'; }
  if (t >= T.ok) { o.pose = 'cheer'; o.expr = 'grin'; }
  if (t >= A('win') - 0.1) { o.pose = 'thumb'; o.expr = 'grin'; }
  if (t >= A('outro') - 0.1) { o.pose = 'wave'; o.expr = 'smile'; }
  o.night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  o.tries = t < T.m1b ? '00' : t < T.m2b ? '01' : t < T.m3b ? '02' : '03';
  o.chg = t - (t < T.m1b ? 0 : t < T.m2b ? T.m1b : t < T.m3b ? T.m2b : T.m3b);
  return o;
}
const WIDE = { x: 270, y: 480, z: 1 }, HERO = { x: 270, y: 250, z: 1.9 }, EQ = { x: 270, y: 575, z: 1.07 }, DIVE = { x: 270, y: 572, z: 1.2 },
  SIG = { x: 270, y: 572, z: 1.15 }, ANSC = { x: 270, y: 470, z: 1.0 };
function camAt(t, T) {
  const { A } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  let cm;
  if (t < A('hero') - 0.1) cm = WIDE;
  else if (t < A('f1') - 0.1) cm = mixCam(WIDE, HERO, k(A('hero') - 0.1, A('hero') + 0.6));
  else if (t < T.td) cm = mixCam(HERO, EQ, k(A('f1') - 0.1, A('f1') + 0.8));
  else if (t < A('cmt') - 0.1) cm = mixCam(EQ, DIVE, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(DIVE, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < A('ans2') - 0.1) cm = mixCam(WIDE, EQ, k(A('ans1') - 0.15, A('ans1') + 0.45));
  else if (t < A('ans3') - 0.1) cm = mixCam(EQ, SIG, k(A('ans2') - 0.1, A('ans2') + 0.5));
  else if (t < T.jw - 0.1) cm = mixCam(SIG, EQ, k(A('ans3') - 0.1, A('ans3') + 0.5));
  else if (t < A('outro') - 0.1) cm = mixCam(EQ, ANSC, k(T.jw - 0.1, T.jw + 0.6));
  else cm = mixCam(ANSC, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  return breathe(cm, t);
}

// ---------------------------------------------------------------- the one scene
function world(c, t, cm, T, st) {
  const v = view(cm), { A } = T;
  room(c, t, v);
  mantu(c, t, 270, TY, { pose: st.pose, expr: st.expr });
  table(c, t, v);
  hands(c, 270, TY, st.pose);
  // the lamp's pool of light on the table
  c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = `rgba(255,214,140,${0.16 + 0.1 * st.night})`; ell(c, 270, 600, 300, 220); c.fill(); c.restore();
  // the sticks: digits dim during the answer, signs glow
  const P = sticksAt(t, T), dimK = seg(t, T.dim, T.dim + 0.4) * (1 - seg(t, A('ans3'), A('ans3') + 0.4));
  const sigK = seg(t, T.sig, T.sig + 0.3) * (1 - seg(t, A('ans3'), A('ans3') + 0.4)), okK = seg(t, T.ok, T.ok + 0.3) * (1 - seg(t, A('win') - 0.3, A('win')));
  const order = Object.keys(P).sort((a, b) => (P[a].moving ? 1 : 0) - (P[b].moving ? 1 : 0));
  for (const id of order) {
    const s = P[id], isD = DIGITS.has(id);
    stick(c, s.pose, { lift: s.lift, alpha: isD ? 1 - 0.65 * dimK : 1, glow: s.moving ? 1 : (!isD ? sigK : 0) + okK, glowCol: okK > 0 ? '#7CFC9A' : GOLD });
  }
  // the sign rings during ans1
  for (const sx of [XS.s0, XS.s1]) { const k = sigK; if (k <= 0) continue; c.save(); c.globalAlpha *= k; c.strokeStyle = GOLD; c.lineWidth = 3.5; c.setLineDash([8, 6]); c.beginPath(); c.ellipse(sx, CY, 40, 36, 0, 0, Math.PI * 2); c.stroke(); c.restore(); }
}
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T);
  inWorld(c, cm, () => world(c, t, cm, T, st));
  tint(c, '#24347a', 0.6 * st.night);
  if (st.night > 0) { const [x, y] = toS(cm, 270, 80); glow(c, x, y, 220 * cm.z, '#ffe0a0', 0.5 * st.night); const [x2, y2] = toS(cm, 270, 600); glow(c, x2, y2, 280 * cm.z, '#ffd690', 0.22 * st.night); }
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.jw, 0.35);
  const ats = (x, y) => toS(cm, x, y), hk = hudK(t, T) * (1 - seg(t, T.jw + 0.6, T.jw + 1.0));
  // HUD: the tries
  flipC(c, W / 2, 205, 'KOSHISH', st.tries, hk, { chg: st.chg, col: t >= T.ok ? '#7CFC9A' : '#ffffff' });
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  { const [x, y] = ats(270, TY - 206); tag(c, x, y, 'MANTU', KK(t, T.man, A('f1') + 0.2), { kind: 'white', cols: ['#c62828'], size: 26 }); }
  topTag(c, ['MATCHSTICK', 'PAHELI'], KK(t, T.man + 0.9, A('f1')), { kind: 'tape', size: 28 });
  topTag(c, '4 - 9 = 5 ?', KK(t, T.f4, T.bad0), { kind: 'tape', size: 30 });
  topTag(c, ['4 - 9 = 5', 'SARASAR GALAT!'], KK(t, T.bad0, A('listen')), { kind: 'red', size: 26 });
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, ['NIYAM: SIRF 1 TILI', 'UTHAO, KAHIN AUR RAKHO'], KK(t, A('act1'), A('act2')), { kind: 'tape', size: 23 });
  topTag(c, 'PEHLI KOSHISH', KK(t, A('act2'), T.read1), { kind: 'tape', size: 30 });
  topTag(c, '4 - 3 = 6 ?', KK(t, T.read1, A('act3')), { kind: 'tape', size: 30 });
  topTag(c, 'DOOSRI KOSHISH', KK(t, A('act3'), T.read2), { kind: 'tape', size: 30 });
  topTag(c, '4 - 5 = 9 ?', KK(t, T.read2, A('q')), { kind: 'tape', size: 30 });
  { const [x, y] = ats(270, CY + 132); redStamp(c, x, y, 'GALAT!', seg(t, T.x1, T.x1 + 0.3) * (1 - seg(t, A('act3') - 0.2, A('act3'))), { size: 40 });
    redStamp(c, x, y, 'PHIR GALAT!', seg(t, T.x2, T.x2 + 0.3) * (1 - seg(t, A('q') - 0.2, A('q'))), { size: 40 }); }
  // the question
  topTag(c, ['SIRF 1 TILI KHISKAAO,', 'SAHI KAISE HOGA?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 24 });
  s3Overlay(c, t, T, { opts: ['A) 9 - 4 = 5', 'B) 4 + 1 = 5', 'C) 8 - 3 = 5', 'D) 4 = 9 - 5'], winner: WINNER, optY: [668, 738], optSize: 22 });
  // the answer
  topTag(c, ['NUMBER MAT CHHEDO,', 'NIGAAH NISHAAN PAR!'], KK(t, A('ans1'), A('ans2')), { kind: 'green', size: 24 });
  { const [x1, y1] = ats(XS.s1, CY - 62); tag(c, x1, y1, '2 TILI', KK(t, T.two, A('ans2')), { kind: 'white', size: 20 });
    const [x0, y0] = ats(XS.s0, CY - 62); tag(c, x0, y0, '1 TILI', KK(t, T.one, A('ans2')), { kind: 'white', size: 20 }); }
  topTag(c, ['UPAR WALI TILI', 'MINUS PAR!'], KK(t, A('ans2'), T.mb), { kind: 'tape', size: 26 });
  topTag(c, 'MINUS BANA BARABAR!', KK(t, T.mb, T.bm), { kind: 'tape', size: 26 });
  topTag(c, 'BARABAR BANA MINUS!', KK(t, T.bm, A('ans3')), { kind: 'tape', size: 26 });
  topTag(c, '4 = 9 - 5', KK(t, A('ans3'), T.jw), { kind: 'green', size: 32 });
  { const [x, y] = ats(270, CY + 132); redStamp(c, x, y, 'SAHI!', seg(t, T.ok, T.ok + 0.3) * (1 - seg(t, T.jw - 0.1, T.jw + 0.1)), { size: 44, col: '#2e8b57' }); }
  answerTag(c, t, T, ['ANSWER:', 'D) 4 = 9 - 5'], T.jw, 735);
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-21-tili', bg: '#3d7d84', cover: 41.5,   // the cover: the whole puzzle + all four options
  ambience: tl => [{ type: 'room', from: 0, to: tl.total, gain: 0.1 }, { type: 'birds', from: 0, to: tl.total, gain: 0.2 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES, oneTake: TAKE,
    sfx: [
      ...s3Sfx(K, TS),
      [s => TS(s).man, 'scrape', { gain: 0.3 }], [s => TS(s).man + 0.35, 'pop', { f: 700, gain: 0.2 }],
      [s => TS(s).bad0, 'hit', { gain: 0.3 }],
      [s => TS(s).wig0, 'tap', { gain: 0.3 }], [s => TS(s).wig1 - 0.15, 'tap', { gain: 0.3 }],
      // the tries: lift (swish), land (tap), the GALAT buzz
      ...['m1', 'm2', 'm3'].flatMap(m => [[s => TS(s)[m + 'a'], 'swish', { gain: 0.3 }], [s => TS(s)[m + 'b'] - 0.05, 'tap', { gain: 0.4 }]]),
      [s => TS(s).r1a, 'swish', { gain: 0.2 }], [s => TS(s).r2a, 'swish', { gain: 0.2 }],
      [s => TS(s).x1, 'impact', { gain: 0.45 }], [s => TS(s).x2, 'impact', { gain: 0.45 }],
      // the answer
      [s => TS(s).sig, 'sparkle', { gain: 0.5 }], [s => TS(s).two, 'pop', { f: 560, gain: 0.25 }], [s => TS(s).one, 'pop', { f: 620, gain: 0.25 }],
      [s => TS(s).mb, 'pop', { f: 680, gain: 0.25 }], [s => TS(s).bm, 'pop', { f: 740, gain: 0.25 }],
      [s => TS(s).ok, 'chime', { notes: [72, 76, 79], gain: 0.6 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
