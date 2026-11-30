// नाव और पत्थर: unique riddle #10 of "एक मौका" (scripts/riddles-ek-mauka-unique.md), the #06 B short-gate format
// (riddlekit.mjs shortReel). You sit in a boat on a small pond with a heavy stone; you throw the stone in, it sinks.
// Does the pond go up, down or stay? Trap: up. Answer: DOWN (in the boat the stone displaces its WEIGHT of water,
// sunk only its SIZE, and stone is denser than water). PBS NOVA: Oppenheimer and Gamow got it wrong.
// Make it:  node make.mjs --reel=riddle10
import { W, H, clamp, lerp, seg, ease, E, rng, lin, rad, rr, ell, circ, poly, person, handAt, cel, S, INK, glow, W_ } from '../paw.mjs';
import { AARAV } from '../adult.mjs';
import { flashRed, cross } from '../riddle.mjs';
import { tag, topTag, redStamp, confetti, mascots, classBg, chalk, logicTitle, rewindFx, GATE_LINES, HOLD_LINE, outroBits,
  NAV, GOLD, RED, GRN, PAPER, EN, questionFrame, CREAM, shortReel, CMT_WORD } from '../riddlekit.mjs';

// ---------------------------------------------------------------- the script
const LINES = [
  { id: 'hook', text: 'नाव में बैठकर, पत्थर तालाब में फेंका… पानी ऊपर जाएगा, या नीचे?', gap: 1.2 },   // the REWIND plays in this gap
  { id: 'f1', text: 'तुम एक छोटे तालाब में, नाव पर बैठे हो।', gap: 0.15 },
  { id: 'f2', text: 'नाव में एक भारी पत्थर रखा है।', gap: 0.15 },
  { id: 'f3', text: 'तुम पत्थर उठाकर, तालाब में फेंक देते हो। वो डूबकर तले में बैठ जाता है।', gap: 0.15 },
  { id: 'q', text: 'तो सवाल ये है, पानी ऊपर जाएगा, नीचे, या वहीं रहेगा?', gap: 0.15 },
  { id: 'most', text: 'ध्यान से सोचना, ज़्यादातर लोग कहते हैं— ऊपर।', gap: 0.15 },
  { id: 'wrong', text: 'पर ये ग़लत है। और ये सवाल, ओपेनहाइमर जैसे बड़े वैज्ञानिक से भी ग़लत हुआ था।', gap: 0.15 },
  ...GATE_LINES({ short: true, cmt: CMT_WORD }),
  { id: 'sol1', text: 'अब देखते हैं। पत्थर नाव में था, तो नाव उसका पूरा वज़न उठा रही थी।', gap: 0.15 },
  { id: 'sol2', text: 'यानी नाव, पत्थर के वज़न जितना पानी हटा रही थी।', gap: 0.15 },
  { id: 'st1', text: 'पर डूबकर, पत्थर सिर्फ़ अपने साइज़ जितना पानी हटाता है।', gap: 0.15 },
  { id: 'st2', text: 'और पत्थर पानी से भारी है, तो साइज़ वाला पानी कम। यानी पानी— नीचे जाएगा!', gap: 0.15 },
  HOLD_LINE(),
  { id: 'recap', text: 'नाव में पत्थर ज़्यादा पानी हटाता है… तालाब में कम।', gap: 0.15 },
  { id: 'outro', text: 'तो तुमने ऊपर बोला था, या नीचे? कमेंट्स में बताओ, और साइंस वाले दोस्त को भेजो।', gap: 0.3 },
];

// ---------------------------------------------------------------- the set: a village pond at dusk
const SURF = 600, BOT = 846, GRASS = 866;        // the water surface, the pond bottom, the near bank
const PX = 100;                                    // the level post (the motif)
const BX = 290;                                    // the boat's centre
const SINK = 14;                                   // how much lower the boat sits with the stone in it
const STONE_BOTTOM = [418, BOT - 12];              // where the stone rests on the pond bottom
const LAND = 482;                                  // where the stone hits the water
const BK = 1.3;                                    // the boat group is drawn 1.3× (it reads better on a phone)
const DROP = 16;                                   // how far the pond level falls (shown in the recap)
function sky(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, SURF, [[0, '#2d1b4e'], [0.55, '#b5507a'], [1, '#f6a65a']]); c.fillRect(0, 0, W, SURF);
  for (let i = 0; i < 26; i++) { const r = rng(i * 7 + 3); c.fillStyle = `rgba(255,255,255,${0.25 + 0.4 * r()})`; circ(c, r() * W, r() * 180, 0.8 + r()); c.fill(); }
  glow(c, 400, 560, 150, '#ffd58a', 0.45); circ(c, 400, 566, 40); c.fillStyle = '#ffd27a'; c.fill();
  // birds
  c.strokeStyle = 'rgba(40,20,40,0.7)'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { const x = 120 + i * 34 + Math.sin(t * 0.5 + i) * 6, y = 470 + i * 9; c.beginPath(); c.moveTo(x - 7, y - 3); c.quadraticCurveTo(x - 3, y - 6, x, y); c.quadraticCurveTo(x + 3, y - 6, x + 7, y - 3); c.stroke(); }
  // the far bank: hills and trees
  c.fillStyle = '#3c3a5e'; c.beginPath(); c.moveTo(0, 560); c.quadraticCurveTo(140, 520, 280, 562); c.quadraticCurveTo(420, 530, W, 552); c.lineTo(W, SURF + 2); c.lineTo(0, SURF + 2); c.closePath(); c.fill();
  for (const [x, r] of [[36, 26], [70, 20], [196, 22], [480, 28], [512, 20]]) { c.fillStyle = '#2b2c48'; c.fillRect(x - 3, 590 - r * 1.6, 6, r * 1.6); circ(c, x, 590 - r * 1.8, r); c.fill(); }
  c.fillStyle = '#4a4568'; c.fillRect(0, 588, W, SURF - 588);
}
function waterBack(c, t, drop) {
  const s = SURF + drop;
  c.fillStyle = lin(c, 0, s, 0, BOT, [[0, '#3f7da3'], [1, '#1d3a58']]); c.fillRect(0, s, W, BOT - s);
  c.fillStyle = '#3a3226'; c.fillRect(0, BOT, W, GRASS - BOT);   // the muddy bottom
  for (let i = 0; i < 6; i++) { const r = rng(i * 5 + 1); c.fillStyle = 'rgba(20,16,10,0.4)'; ell(c, r() * W, BOT + 6 + r() * 10, 10 + r() * 14, 4); c.fill(); }
}
function waterFront(c, t, drop) {
  const s = SURF + drop;
  c.fillStyle = 'rgba(40,95,140,0.5)'; c.fillRect(0, s, W, BOT - s);
  // the sun's glitter and ripples on the surface
  c.fillStyle = 'rgba(255,214,140,0.55)'; for (let i = 0; i < 6; i++) { const w = 60 - i * 8, y = s + 8 + i * 9; c.fillRect(400 - w / 2 + Math.sin(t * 2 + i) * 4, y, w, 2.2); }
  c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2.2; c.beginPath(); for (let x = 0; x <= W; x += 8) { const y = s + Math.sin(x / 30 + t * 2) * 1.4; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 1.5; for (let k = 0; k < 4; k++) { const y = s + 30 + k * 40; c.beginPath(); c.moveTo(30 + k * 60, y); c.lineTo(110 + k * 60, y); c.stroke(); }
}
function bank(c, t) {
  c.fillStyle = lin(c, 0, GRASS, 0, H, [[0, '#4e8a3e'], [1, '#2f5f2a']]); c.beginPath(); c.moveTo(0, GRASS - 6); for (let x = 0; x <= W; x += 20) c.lineTo(x, GRASS - 4 + Math.sin(x * 0.7) * 3); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
  c.strokeStyle = '#2f5f2a'; c.lineWidth = 3; c.lineCap = 'round';
  for (const x of [140, 152, 330, 342, 356]) { const sw = Math.sin(t * 1.5 + x) * 3; c.beginPath(); c.moveTo(x, GRASS + 4); c.quadraticCurveTo(x + sw, GRASS - 30, x + sw * 2, GRASS - 54); c.stroke(); }
  for (const x of [152, 342]) { cel(c, () => rr(c, x - 4 + Math.sin(t * 1.5 + x) * 6, GRASS - 70, 8, 22, 4), '#7a4a2a', '#5a3218', [1, 0], 1.6); }
}
// the level post standing in the water: white marks, a coral pointer at the water line. o.drop moves the water line,
// o.q = a "?" tag at the pointer, o.down = the LEVEL ↓ arrow (0..1)
function post(c, t, drop, o = {}) {
  cel(c, () => rr(c, PX - 9, 470, 18, BOT - 470 + 6, 3), '#9a6a3e', '#7a4a2a', [3, 0], 2.4);
  c.fillStyle = '#f4ead6'; for (let i = 0; i < 12; i++) { const y = 520 + i * 12; c.fillRect(PX - 9, y, i % 4 === 0 ? 18 : 10, 2.4); }
  const y = SURF + drop;
  c.save(); c.translate(PX + 14, y); c.fillStyle = '#ef6f5e'; c.strokeStyle = INK; c.lineWidth = 2;
  c.beginPath(); c.moveTo(0, 0); c.lineTo(16, -9); c.lineTo(16, 9); c.closePath(); c.fill(); c.stroke(); c.restore();
  if (o.q) tag(c, PX - 46, y - 4, '?', o.q, { kind: 'white', size: 26 });
  if (o.down) { c.save(); c.globalAlpha *= clamp(o.down); c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.setLineDash([7, 6]); c.beginPath(); c.moveTo(PX - 30, SURF); c.lineTo(PX + 60, SURF); c.stroke(); c.setLineDash([]); c.restore();
    tag(c, PX + 6, 420, ['LEVEL', '↓ DOWN'], o.down, { kind: 'green', size: 22 }); }
}
// the boat (side view); s = how far it has sunk (0 empty .. SINK with the stone)
function stoneShape(c, x, y, r) {
  cel(c, () => { c.beginPath(); c.moveTo(x - r, y + r * 0.2); c.quadraticCurveTo(x - r * 0.9, y - r * 0.8, x - r * 0.1, y - r * 0.85); c.quadraticCurveTo(x + r * 0.9, y - r * 0.9, x + r, y + r * 0.1); c.quadraticCurveTo(x + r * 0.8, y + r * 0.8, x, y + r * 0.78); c.quadraticCurveTo(x - r * 0.8, y + r * 0.75, x - r, y + r * 0.2); c.closePath(); }, '#8d9099', '#6a6d76', [-3, 2], 2.4);
  c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, x - r * 0.35, y - r * 0.35, r * 0.25, r * 0.13, -0.4); c.fill();
}
function hullPath(c, gun, keel) {
  c.beginPath(); c.moveTo(BX - 122, gun - 6); c.lineTo(BX + 124, gun - 8); c.quadraticCurveTo(BX + 104, keel, BX + 62, keel); c.lineTo(BX - 64, keel); c.quadraticCurveTo(BX - 104, keel, BX - 122, gun - 6); c.closePath();
}
// o: s (sink), person (pose fn result or false), stone ('boat' | null), expr
function boat(c, t, drop, o = {}) {
  const b = Math.sin(t * 1.6) * 1.6, s = (o.s || 0) + b, Y0 = SURF + drop, gun = Y0 - 30 + s, keel = Y0 + 24 + s, deck = Y0 + 8 + s;
  const scr = ([x, y]) => [BX + (x - BX) * BK, Y0 + (y - Y0) * BK];
  c.save(); c.translate(BX, Y0); c.scale(BK, BK); c.translate(-BX, -Y0);
  // the inside rim (back)
  c.fillStyle = '#5a3a22'; c.beginPath(); c.ellipse(BX, gun - 4, 118, 9, -0.01, Math.PI, 0); c.fill();
  const P = { x: BX - 40, y: deck, h: 220, t, flip: 1, style: AARAV, seed: 3,
    pose: { sit: 30, lean: o.lean ?? 0.04, armF: o.armF || [0.6, 1.1], armB: o.armB || [0.4, 1.2], handF: 'open', handB: 'open' },
    face: { expr: o.expr || 'neutral', look: o.look || [1, 0.1] } };
  if (o.person !== false) person(c, P);
  if (o.stone === 'boat') stoneShape(c, BX + 58, gun - 12, 26);
  // the hull
  cel(c, () => hullPath(c, gun, keel), '#9a6238', '#7a4a2a', [0, 5], 2.8);
  c.save(); hullPath(c, gun, keel); c.clip(); c.strokeStyle = 'rgba(60,30,12,0.35)'; c.lineWidth = 2; for (const dy of [14, 28, 42]) { c.beginPath(); c.moveTo(BX - 130, gun + dy); c.lineTo(BX + 130, gun + dy - 2); c.stroke(); } c.restore();
  cel(c, () => rr(c, BX - 124, gun - 10, 250, 8, 3), '#c9894f', '#a86a36', [0, 2], 2.4);   // the gunwale
  c.restore();
  return { gun: scr([0, gun])[1], hand: scr(handAt(P, 'F')), inBoat: scr([BX + 58, gun - 12]) };
}
// the throw: the stone path (k 0..1 lift into the hands, f 0..1 flight, d 0..1 sinking) → { x, y, under }
function stonePath(B, k, f, d, rel) {
  const a = B.inBoat, hd = rel || [B.hand[0] + 4, B.hand[1] - 22], land = [LAND, SURF];
  if (f <= 0) return { x: lerp(a[0], hd[0], ease.inOut(k)), y: lerp(a[1], hd[1], ease.inOut(k)) };
  if (d <= 0) { const e = clamp(f); return { x: lerp(hd[0], land[0], e), y: lerp(hd[1], land[1], e) - Math.sin(e * Math.PI) * 110 }; }
  return { x: lerp(LAND, STONE_BOTTOM[0], ease.out(d)) + Math.sin(d * 9) * 6 * (1 - d), y: lerp(SURF + 10, STONE_BOTTOM[1], ease.out(d)), under: true };
}
function splash(c, t, a, x) {
  const p = t - a; if (p < 0 || p > 1.6) return;
  for (let i = 0; i < 3; i++) { const q = p - i * 0.18; if (q <= 0) continue; c.save(); c.globalAlpha = clamp(1 - q / 1.3); c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; ell(c, x, SURF, 16 + q * 90, 4 + q * 16); c.stroke(); c.restore(); }
  for (let i = 0; i < 14; i++) { const r = rng(i * 17 + 5), vx = (r() - 0.5) * 220, vy = -160 - r() * 160, tt = Math.min(p, 0.9); const x0 = x + vx * tt, y0 = SURF + vy * tt + 420 * tt * tt; if (y0 > SURF + 4) continue;
    c.save(); c.globalAlpha = clamp(1.2 - p); circ(c, x0, y0, 3 + r() * 3); c.fillStyle = '#e8f6ff'; c.fill(); c.restore(); }
}
function bubbles2(c, t, a, x) {   // air bubbles rising from the sinking stone
  if (t < a) return; for (let i = 0; i < 7; i++) { const r = rng(i * 11 + 2), q = ((t - a) * 0.9 + r()) % 1; const y = lerp(BOT - 20, SURF + 6, q);
    c.save(); c.globalAlpha = 0.7 * clamp(3 - (t - a)); c.strokeStyle = '#dff4ff'; c.lineWidth = 1.5; circ(c, x + Math.sin(q * 8 + i) * 8 + (r() - 0.5) * 20, y, 2 + r() * 3); c.stroke(); c.restore(); }
}
// the whole stage. o: drop (water level change, px down), boat {…}, stoneAt {x,y} (a free stone), bottomStone, postO
function stage(c, t, o = {}) {
  const drop = o.drop || 0;
  sky(c, t); waterBack(c, t, drop);
  if (o.bottomStone) stoneShape(c, STONE_BOTTOM[0], STONE_BOTTOM[1], 26);
  if (o.under) stoneShape(c, o.under.x, o.under.y, 24);
  const B = boat(c, t, drop, o.boat || {});
  if (o.preFront) o.preFront(B);
  waterFront(c, t, drop);
  post(c, t, drop, o.postO || {});
  bank(c, t);
  return B;
}
const stageEmpty = (c, t) => stage(c, t, { boat: { person: false, s: 0 }, bottomStone: true });

// ---------------------------------------------------------------- frame 1: the riddle in Hindi (cover, loop target)
const Q_LINES = [
  [['नाव में बैठकर, पत्थर तालाब में फेंका…', CREAM]],
  [['पानी ', CREAM], ['ऊपर', GOLD], [' जाएगा', CREAM]],
  [['या ', CREAM], ['नीचे', GOLD], ['?', CREAM]],
];
const THROWN = { armF: [2.2, 0.1], armB: [1.9, 0.3], lean: 0.12 };
function hookFrame(c, t, L) {
  stage(c, t, { boat: { s: 0, ...THROWN, expr: 'surprised' }, postO: { q: 1 },
    preFront: B => { const [hx, hy] = B.hand; c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3; c.setLineDash([6, 8]); c.beginPath(); c.moveTo(hx + 10, hy - 10); c.quadraticCurveTo(420, hy - 70, 482, 444); c.stroke(); c.setLineDash([]); stoneShape(c, 488, 456, 30); } });
  questionFrame(c, Q_LINES, 1, { series: 'एक मौका · पहेली #10', y: 262, size: 66, sizes: [28, 66, 66] });
  mascots(c, t, 'think');
}

// ---------------------------------------------------------------- scenes
const lerpPose = (A, B, k) => ({ armF: [lerp(A.armF[0], B.armF[0], k), lerp(A.armF[1], B.armF[1], k)], armB: [lerp(A.armB[0], B.armB[0], k), lerp(A.armB[1], B.armB[1], k)], lean: lerp(A.lean, B.lean, k) });
const REST = { armF: [0.6, 1.1], armB: [0.4, 1.2], lean: 0.04 }, REACH = { armF: [1.5, 0.4], armB: [1.3, 0.5], lean: 0.2 }, UP = { armF: [2.9, 0.2], armB: [2.7, 0.3], lean: -0.04 };
// the throw's times (from the f3 line)
function throwT(L) {
  const a = L.a('f3'), rel = W_(L, 'f3', 'फेंक', 2.2), dub = W_(L, 'f3', 'डूबकर', 3.4);
  return { reach: a + 0.1, lift: a + 0.55, up: rel - 0.35, rel, land: rel + 0.5, sink: Math.max(rel + 0.55, dub - 0.2), rest: Math.max(rel + 1.6, dub + 0.9) };
}
let relPt = null;   // where the hands were at the release (the flight starts there)
function sSetup(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id), rw0 = Bn('hook') + 0.02, rw1 = A('f1') + 0.05;
  const k = id => seg(t, A(id) - 0.1, A(id) + 0.2) * (1 - seg(t, Bn(id) + 0.05, Bn(id) + 0.2));
  if (t < rw0) { hookFrame(c, t, L); return; }
  const T = throwT(L);
  // the stone: dropped into the boat at f2 (the boat sinks), lifted and thrown in f3, rests on the bottom after
  const drop2 = W_(L, 'f2', 'पत्थर', 0.6) - 0.1, inBoat = t >= drop2 && t < T.lift, fall = seg(t, drop2 - 0.35, drop2);
  let sink = t < drop2 ? 0 : t < T.rel ? SINK * ease.back(seg(t, drop2, drop2 + 0.4)) : SINK * (1 - ease.out(seg(t, T.rel, T.rel + 0.8)));
  let pose = REST;
  if (t >= T.reach && t < T.lift) pose = lerpPose(REST, REACH, ease.inOut(seg(t, T.reach, T.lift)));
  else if (t >= T.lift && t < T.rel) pose = lerpPose(REACH, UP, ease.inOut(seg(t, T.lift, T.up)));
  else if (t >= T.rel && t < T.rest) pose = lerpPose(UP, THROWN, ease.out(seg(t, T.rel, T.rel + 0.25)));
  else if (t >= T.rest) pose = lerpPose(THROWN, REST, ease.inOut(seg(t, T.rest, T.rest + 0.6)));
  const wp = W_(L, 'wrong', 'ग़लत', 0.5), op = W_(L, 'wrong', 'ओपेनहाइमर', 1.7);
  const expr = t > wp - 0.1 && t < Bn('wrong') + 0.2 ? 'surprised' : t >= A('q') - 0.1 ? 'neutral' : 'confident';
  const B = stage(c, t, {
    boat: { s: sink, ...pose, expr, stone: inBoat ? 'boat' : null },
    bottomStone: t >= T.sink + 1.0,
    postO: { q: t >= A('q') - 0.1 ? seg(t, A('q') - 0.1, A('q') + 0.2) : 0 },
    preFront: B => {
      // the stone falling into the boat (f2)
      if (t >= drop2 - 0.35 && t < drop2) stoneShape(c, B.inBoat[0], lerp(B.inBoat[1] - 260, B.inBoat[1], fall * fall), 34);
      if (t >= T.lift && t < T.rel) { const q = stonePath(B, seg(t, T.lift, T.up), 0, 0); stoneShape(c, q.x, q.y, 34); relPt = [q.x, q.y]; }
      else if (t >= T.rel && t < T.sink + 1.0) { const p = stonePath(B, 1, seg(t, T.rel, T.land), t < T.land ? 0 : seg(t, T.land, T.sink + 1.0), relPt || [B.hand[0] + 4, B.hand[1] - 22]); stoneShape(c, p.x, p.y, p.under ? 26 : 32); }
      bubbles2(c, t, T.land, lerp(LAND, STONE_BOTTOM[0], 0.5));
    },
  });
  splash(c, t, T.land, LAND);
  if (rewindFx(c, t, rw0, rw1)) { mascots(c, t, 'shock'); return; }
  topTag(c, ['A SMALL POND', 'YOU IN A BOAT'], k('f1'));
  topTag(c, 'A HEAVY STONE', k('f2'), { kind: 'tape' });
  topTag(c, 'SPLASH!', seg(t, T.land - 0.05, T.land + 0.2) * (1 - seg(t, T.sink + 0.2, T.sink + 0.4)), { kind: 'white' });
  topTag(c, ['IT SINKS TO', 'THE BOTTOM'], seg(t, T.sink + 0.3, T.sink + 0.6) * (1 - seg(t, Bn('f3') + 0.05, Bn('f3') + 0.2)));
  topTag(c, ['THE WATER LEVEL?', 'UP · DOWN · SAME'], k('q'), { kind: 'tape', cols: [NAV, RED], size: 24 });
  // the three options
  const inMost = t >= A('most') - 0.1;
  if (t >= A('q') - 0.1 && t < Bn('wrong') + 0.2) ['UP?', 'DOWN?', 'SAME?'].forEach((w, i) => {
    const p = seg(t, A('q') + 0.8 + i * 0.25, A('q') + 1.1 + i * 0.25) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2)) * (inMost && i > 0 ? 0.35 : 1);
    if (inMost && i === 0) glow(c, 115, 330, 80, GOLD, 0.35);
    tag(c, 115 + i * 155, 330, w, p, { kind: inMost && i === 0 ? 'tape' : 'white', size: 26, rot: (i - 1) * 0.04 });
  });
  topTag(c, '“UP”', seg(t, A('most') - 0.1, A('most') + 0.2) * (1 - seg(t, op - 0.25, op - 0.1)), { size: 30 });
  redStamp(c, W / 2, 230, 'WRONG!', seg(t, wp - 0.05, wp + 0.25) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2)));
  flashRed(c, t, wp, 0.3);
  topTag(c, 'EVEN OPPENHEIMER', seg(t, op - 0.1, op + 0.2) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2)), { kind: 'tape' });
  scientist(c, t, W / 2 + 130, 440, seg(t, op, op + 0.3) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2)));
  mascots(c, t, t > wp && t < Bn('wrong') + 0.2 ? 'shock' : t >= A('q') - 0.1 ? 'think' : 'calm');
}
// a generic scientist silhouette in a round card with a big "?" (no likeness)
function scientist(c, t, x, y, k) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 5; c.shadowBlur = 9; circ(c, 0, 0, 62); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 4; c.strokeStyle = NAV; c.stroke();
  c.save(); circ(c, 0, 0, 58); c.clip();
  c.fillStyle = '#f4f1e8'; c.beginPath(); c.moveTo(-46, 62); c.quadraticCurveTo(-40, 14, 0, 12); c.quadraticCurveTo(40, 14, 46, 62); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();   // the lab coat
  c.fillStyle = '#2a3550'; poly(c, [[-10, 14], [10, 14], [0, 40]]); c.fill();
  c.fillStyle = '#2a3550'; circ(c, 0, -12, 22); c.fill(); c.fillRect(-7, 6, 14, 10);   // the head (a silhouette)
  c.restore();
  c.font = `900 54px ${EN}`; c.fillStyle = GOLD; c.strokeStyle = NAV; c.lineWidth = 6; c.textAlign = 'center'; c.textBaseline = 'middle'; c.rotate(0.15 + Math.sin(t * 3) * 0.06); c.strokeText('?', 50, -48); c.fillText('?', 50, -48);
  c.restore();
}
// the chalkboard: boat + stone → a BIG water block (its weight); sunk stone → a small block (its size); BIG > SMALL
function chalkBoat(c, x, y, p) {
  if (p <= 0) return; c.save(); c.globalAlpha *= clamp(p * 2); c.strokeStyle = '#f4f1e8'; c.lineWidth = 3.5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 60, y - 16); c.lineTo(x + 60, y - 16); c.quadraticCurveTo(x + 48, y + 14, x + 26, y + 14); c.lineTo(x - 26, y + 14); c.quadraticCurveTo(x - 48, y + 14, x - 60, y - 16); c.stroke();
  c.beginPath(); c.moveTo(x - 80, y + 2); c.lineTo(x + 80, y + 2); c.strokeStyle = 'rgba(155,200,255,0.8)'; c.setLineDash([8, 6]); c.stroke(); c.setLineDash([]);
  c.strokeStyle = '#f4f1e8'; c.beginPath(); c.ellipse(x + 14, y - 26, 16, 11, 0, 0, Math.PI * 2); c.stroke(); c.restore();
}
function chalkSunk(c, x, y, p) {
  if (p <= 0) return; c.save(); c.globalAlpha *= clamp(p * 2); c.lineCap = 'round';
  c.strokeStyle = 'rgba(155,200,255,0.8)'; c.lineWidth = 3.5; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(x - 70, y - 30); c.lineTo(x + 70, y - 30); c.stroke(); c.setLineDash([]);
  c.strokeStyle = '#f4f1e8'; c.beginPath(); c.moveTo(x - 70, y + 22); c.lineTo(x + 70, y + 22); c.stroke(); c.beginPath(); c.ellipse(x, y + 8, 16, 11, 0, 0, Math.PI * 2); c.stroke(); c.restore();
}
function waterBlock(c, x, y, w, h, label, p) {
  if (p <= 0) return; const e = ease.out(clamp(p)); c.save(); c.globalAlpha *= clamp(p * 2);
  c.fillStyle = 'rgba(110,180,255,0.28)'; c.fillRect(x - w / 2, y + h * (1 - e), w, h * e); c.strokeStyle = '#9bd0ff'; c.lineWidth = 3; c.strokeRect(x - w / 2, y + h * (1 - e), w, h * e);
  c.restore(); chalk(c, label, x, y + h + 22, 20, seg(p, 0.5, 1), { col: '#9bd0ff' });
}
function sCls(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id), fr = (id, f) => A(id) + (Bn(id) - A(id)) * f;
  classBg(c, t);
  const s1 = A('sol1'); logicTitle(c, t, s1);
  chalk(c, 'IN THE BOAT', 150, 160, 22, seg(t, fr('sol1', 0.35), fr('sol1', 0.5)), { col: GOLD });
  chalkBoat(c, 150, 214, seg(t, fr('sol1', 0.4), fr('sol1', 0.7)));
  waterBlock(c, 150, 260, 120, 84, 'ITS WEIGHT', seg(t, fr('sol2', 0.45), fr('sol2', 0.85)));
  chalk(c, 'SUNK', 390, 160, 22, seg(t, A('st1') - 0.1, A('st1') + 0.3), { col: GOLD });
  chalkSunk(c, 390, 214, seg(t, A('st1'), A('st1') + 0.5));
  waterBlock(c, 390, 314, 48, 30, 'ITS SIZE', seg(t, fr('st1', 0.5), fr('st1', 0.85)));
  const gt = fr('st2', 0.45); chalk(c, '>', 270, 300, 60, seg(t, gt - 0.2, gt + 0.2), { col: '#ff8a80' });
  tag(c, W / 2, 470, 'PUSHES: WEIGHT', seg(t, fr('sol2', 0.5), fr('sol2', 0.7)) * (1 - seg(t, A('st1') - 0.2, A('st1'))), { kind: 'tape', size: 24 });
  tag(c, W / 2, 470, 'PUSHES: ONLY SIZE', seg(t, A('st1') + 0.1, A('st1') + 0.4) * (1 - seg(t, gt - 0.2, gt)), { kind: 'tape', size: 24 });
  tag(c, W / 2, 470, ['STONE IS HEAVIER', 'THAN WATER'], seg(t, gt - 0.1, gt + 0.2) * (1 - seg(t, fr('st2', 0.78) - 0.15, fr('st2', 0.78))), { size: 22 });
  const ans = fr('st2', 0.8);
  tag(c, W / 2, 478, ['ANSWER:', 'WATER GOES DOWN'], seg(t, ans - 0.05, ans + 0.25), { kind: 'green', size: 28 });
  mascots(c, t, t > ans ? 'happy' : 'think', 870);
}
// recap: the stone on the bottom, the boat high; the water line on the post drops a notch
function sRecap(c, t, L) {
  const a = L.a('recap'), km = W_(L, 'recap', 'कम', 2.6), tl = W_(L, 'recap', 'तालाब', 2.1), dropK = ease.inOut(seg(t, tl - 0.1, tl + 0.8));
  stage(c, t, { drop: DROP * dropK, boat: { s: 0, expr: 'happy', ...REST }, bottomStone: true, postO: { down: seg(t, tl + 0.5, tl + 0.8) } });
  topTag(c, ['IN BOAT: MORE WATER', 'IN POND: LESS'], seg(t, a, a + 0.25), { kind: 'tape', size: 23 });
  glow(c, PX + 20, SURF + 12, 70, GOLD, 0.35 * seg(t, tl + 0.5, tl + 0.8));
  confetti(c, t, km + 0.1, 0.7);
  mascots(c, t, t > km ? 'happy' : 'think');
}
function sOutro(c, t, L) {
  stage(c, t, { drop: DROP, boat: { s: 0, expr: 'happy', ...REST }, bottomStone: true, postO: { down: 1 } });
  outroBits(c, t, L, '“UP?”', { bub: [[100, 250], [130, 322], [440, 400], [418, 470]], btnY: 300 });
}

// ---------------------------------------------------------------- the reel
const R = shortReel({
  LINES, slug: 'ek-mauka-10-naav', bg: '#2d1b4e', stageEmpty,
  scenes: { hook: hookFrame, setup: sSetup, cls: sCls, recap: sRecap, outro: sOutro },
  ambience: tl => [{ type: 'birds', from: 0, to: tl.total, gain: 0.03 }, { type: 'river', from: 0, to: tl.total, gain: 0.04 }],
  sfx: h => [
    [s => h.wS(s, 'f2', 'पत्थर', 0.6) - 0.1, 'thud', { gain: 0.5 }], [s => h.wS(s, 'f2', 'पत्थर', 0.6) - 0.05, 'creak', { dur: 0.5, gain: 0.25 }],
    [s => h.wS(s, 'f3', 'फेंक', 2.2), 'whoosh', { dur: 0.5, gain: 0.3 }], [s => h.wS(s, 'f3', 'फेंक', 2.2) + 0.5, 'splash', { gain: 0.7 }],
    [s => h.wS(s, 'f3', 'फेंक', 2.2) + 0.6, 'creak', { dur: 0.6, gain: 0.2 }],
    [s => h.wS(s, 'wrong', 'ग़लत', 0.5) - 0.05, 'impact', { gain: 0.6 }], [s => h.wS(s, 'wrong', 'ओपेनहाइमर', 1.7), 'pop', { f: 500, gain: 0.25 }],
    [s => h.fr(s, 'sol1', 0.4), 'scribble', { n: 6, gain: 0.07 }], [s => h.fr(s, 'sol2', 0.45), 'scribble', { n: 6, gain: 0.07 }],
    [s => h.at(s, 'st1'), 'scribble', { n: 6, gain: 0.07 }], [s => h.fr(s, 'st2', 0.45), 'slap', { gain: 0.3 }],
    [s => h.fr(s, 'st2', 0.8), 'chime', { gain: 0.9 }], [s => h.fr(s, 'st2', 0.8), 'sparkle', { gain: 0.8 }],
    [s => h.wS(s, 'recap', 'तालाब', 2.1) - 0.1, 'whoosh', { dur: 0.8, gain: 0.15 }], [s => h.wS(s, 'recap', 'कम', 2.6), 'cheer', { dur: 1.8, gain: 0.08 }],
  ],
});
export default R.story;
export const K = R.K;
export { LINES };
