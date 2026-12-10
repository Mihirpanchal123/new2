// Psych text-reel #3 "IF YOU SAY SORRY FOR EVERYTHING" (landscape, no voiceover: English text cards + bubbles,
// light piano + SFX, ends on a MORAL card). Script: scripts/psych-text-reels-batch2.md (Reel 3).
// Five adult habits, each match-cut to the childhood memory that taught it (cold film-frame look) + "WHAT HE LEARNED";
// twist: the five little Aaravs stand behind the adult, he tells them they're safe; payoff: Sunday, he stays on the sofa.
// Build: node make.mjs --reel=psych3 --watchdog=900
import { W, H, clamp, lerp, seg, ease, rng, noise1, mix, rgba, lin, rad, rr, ell, circ, poly, clock } from '../engine.mjs';
import { PAL as P, person, joints, handAt, accent, strokeW, texture, impact, walk } from '../adult.mjs';
import { TF, FLOOR, KID, PAPA, MUMMY, BOSS, AH, KH, pop, headAt, tears, card, bubble, room, office, desk, chairBack, STAND, KNEEL, SEAT, shotList, REEL, moralCard, moralSfx, lightMusic } from '../textkit.mjs';

// ---------------------------------------------------------------- cast (new)
const KABIR = { skin: '#b97f58', hair: '#1a1515', hairStyle: 'curly', top: '#8d99ae', neckline: true, pants: '#2f3a4f', shoes: '#f3e9d2', stubble: true };
const BARISTA = { skin: '#d2a07a', hair: '#3a2420', hairStyle: 'bun', top: '#5a3a28', neckline: true, pants: '#26314f', shoes: '#2a2026', browW: 0.034 };
const COLLEAGUE = { skin: '#d9a57e', hair: '#2b1d1d', hairStyle: 'long', top: '#69c6b8', neckline: true, pants: '#26314f', shoes: '#efe7d6', browW: 0.034 };
const ME = undefined;                 // adult Aarav = adult.mjs default style

// ---------------------------------------------------------------- devices
// HABIT n/5: a big title card for the first ~3 s of the habit's adult scene + a small pill top-right during the chapter
function habitTag(c, n, k = 1) {
  if (k <= 0) return; c.save(); c.globalAlpha *= k;
  rr(c, W - 152, 16, 132, 32, 16); c.fillStyle = 'rgba(8,12,28,0.6)'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.amber; c.stroke();
  c.font = `900 15px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.amberL; c.fillText(`HABIT ${n}/5`, W - 86, 33);
  c.restore();
}
function habitTitle(c, t, n, text) { card(c, `HABIT ${n}/5:  ${text}`, W / 2, 70, 32, pop(t, 0.1, 0.3), { alpha: 1 - seg(t, 2.9, 3.25), hot: P.coral }); }
// the memory look: desaturated, cold, flickering, inside a film strip with sprocket holes; label "AGE n"
function memory(c, t, age, draw) {
  c.save(); draw(c); c.restore();
  c.save(); c.globalCompositeOperation = 'saturation'; c.globalAlpha = 0.6; c.fillStyle = '#808080'; c.fillRect(0, 0, W, H); c.restore();
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(165,180,210,0.75)'; c.fillRect(0, 0, W, H); c.restore();
  const fl = 0.04 + 0.04 * (noise1(t * 9) * 0.5 + 0.5) + (Math.floor(t * 12) % 17 === 0 ? 0.06 : 0);
  c.fillStyle = rgba('#000000', fl); c.fillRect(0, 0, W, H);
  // scratches
  const r = rng(Math.floor(t * 8)); c.strokeStyle = 'rgba(230,235,245,0.18)'; c.lineWidth = 1; for (let i = 0; i < 2; i++) { const x = 40 + r() * (W - 80); c.beginPath(); c.moveTo(x, 40); c.lineTo(x + r() * 6 - 3, H - 40); c.stroke(); }
  // film strip border
  c.save(); c.beginPath(); c.rect(0, 0, W, H); c.rect(W - 26, 36, -(W - 52), H - 72); c.fillStyle = '#07090f'; c.fill('evenodd'); c.restore();
  const off = (t * 40) % 40; c.fillStyle = 'rgba(230,225,210,0.28)';
  for (let x = -40 + off; x < W + 40; x += 40) { rr(c, x, 12, 20, 12, 3); c.fill(); rr(c, x, H - 24, 20, 12, 3); c.fill(); }
  c.font = `800 13px ${TF}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(220,225,235,0.7)'; c.fillText(`MEMORY · AGE ${age}`, 44, 56);
}
// "WHAT HE LEARNED:" + the lesson, over a darkened memory
function lesson(c, t, t0, text) {
  const k = pop(t, t0, 0.35); if (k <= 0) return;
  c.fillStyle = rgba('#05080f', 0.45 * k); c.fillRect(26, 36, W - 52, H - 72);
  c.save(); c.globalAlpha = k; c.font = `900 17px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.coralL; c.fillText('W H A T   H E   L E A R N E D', W / 2, 222); c.fillStyle = rgba(P.coral, 0.8); c.fillRect(W / 2 - 40 * k, 240, 80 * k, 3); c.restore();
  card(c, text, W / 2, 290, 38, pop(t, t0 + 0.15, 0.35), { hot: P.coral, max: 860 });
}
function camZoom(c, z, cx, cy) { c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy); }

// ---------------------------------------------------------------- sets + props
function diningChair(c, x, col = '#8a5a32') { c.save(); c.lineWidth = 3; c.strokeStyle = P.ink; rr(c, x - 30, FLOOR - 62, 60, 10, 3); c.fillStyle = col; c.fill(); c.stroke(); rr(c, x + 22, FLOOR - 140, 9, 88, 3); c.fill(); c.stroke(); c.fillRect(x - 26, FLOOR - 52, 6, 52); c.fillRect(x + 22, FLOOR - 52, 6, 52); c.strokeRect(x - 26, FLOOR - 52, 6, 52); c.strokeRect(x + 22, FLOOR - 52, 6, 52); c.restore(); }
function table(c, x0, x1, top, col = '#8a5a32') { rr(c, x0, top, x1 - x0, 12, 3); c.fillStyle = col; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); c.fillStyle = mix(col, '#000000', 0.25); c.fillRect(x0 + 8, top + 12, 10, FLOOR - top - 12); c.fillRect(x1 - 18, top + 12, 10, FLOOR - top - 12); }
function kidChair(c, x, seatY, col = '#5d6880') { rr(c, x - 24, seatY, 48, 9, 3); c.fillStyle = col; c.fill(); c.lineWidth = 2.5; c.strokeStyle = P.ink; c.stroke(); rr(c, x - 28, seatY - 60, 8, 69, 3); c.fill(); c.stroke(); c.fillRect(x - 20, seatY + 9, 5, FLOOR - seatY - 9); c.fillRect(x + 16, seatY + 9, 5, FLOOR - seatY - 9); }
function cafe(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, FLOOR, [[0, '#2f5552'], [1, '#234542']]); c.fillRect(-60, -60, W + 120, FLOOR + 60);
  // menu board
  rr(c, 300, 40, 360, 112, 8); c.fillStyle = '#1b2422'; c.fill(); c.lineWidth = 6; c.strokeStyle = '#8a5a32'; c.stroke();
  c.font = `900 22px ${TF}`; c.textAlign = 'center'; c.fillStyle = P.creamL; c.fillText('MENU', 480, 68);
  c.font = `700 12px ${TF}`; c.textAlign = 'left'; c.fillStyle = 'rgba(243,233,210,0.8)';
  [['BLACK COFFEE', '120'], ['LATTE', '180'], ['CAPPUCCINO', '170'], ['MASALA CHAI', '60']].forEach(([a, b], i) => { c.fillText(a, 330, 90 + i * 16); c.textAlign = 'right'; c.fillText(b, 630, 90 + i * 16); c.textAlign = 'left'; });
  // pendant lamps
  for (const x of [180, 780]) { c.strokeStyle = P.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(x, -10); c.lineTo(x, 60); c.stroke(); poly(c, [[x - 24, 84], [x + 24, 84], [x + 12, 60], [x - 12, 60]]); c.fillStyle = P.amber; c.fill(); c.stroke(); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, x, 90, 5, 260, [[0, 'rgba(255,200,120,0.28)'], [1, 'rgba(255,200,120,0)']]); c.fillRect(x - 280, 0, 560, H); c.restore(); }
  c.fillStyle = lin(c, 0, FLOOR - 30, 0, H, [[0, '#6b4a30'], [1, '#4a3220']]); c.fillRect(-60, FLOOR - 30, W + 120, H);
}
function counter(c, t) {
  rr(c, 380, 362, 560, 20, 4); c.fillStyle = '#c08a58'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  c.fillStyle = '#7a4f2c'; c.fillRect(392, 382, 536, FLOOR - 382); c.strokeRect(392, 382, 536, FLOOR - 382);
  c.fillStyle = 'rgba(0,0,0,0.15)'; for (let x = 420; x < 920; x += 60) c.fillRect(x, 392, 4, FLOOR - 402);
  // coffee machine
  rr(c, 800, 286, 90, 76, 6); c.fillStyle = '#8d99ae'; c.fill(); c.stroke(); rr(c, 820, 330, 50, 10, 2); c.fillStyle = '#2a3348'; c.fill();
}
function cup(c, x, y, latte) { c.save(); c.translate(x, y); poly(c, [[-9, -12], [9, -12], [7, 10], [-7, 10]]); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); ell(c, 0, -12, 9, 3); c.fillStyle = latte ? '#d9b48a' : '#2a1a10'; c.fill(); c.stroke(); c.restore(); }
function receipt(c, x, y, k) { if (k <= 0) return; c.save(); c.globalAlpha *= k; c.translate(x, y); c.rotate(-0.06); c.scale(0.8 + 0.2 * ease.back(k), 0.8 + 0.2 * ease.back(k)); rr(c, -70, -44, 140, 88, 4); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = P.ink; c.stroke(); c.font = `800 11px ${TF}`; c.textAlign = 'center'; c.fillStyle = P.greyD; c.fillText('ORDER #47', 0, -26); c.font = `900 17px ${TF}`; c.fillStyle = P.navy; c.fillText('BLACK COFFEE', 0, 0); c.font = `800 12px ${TF}`; c.fillStyle = P.greyD; c.fillText('x1   ₹120', 0, 22); c.restore(); }
// living room: sink (left), sofa (centre), TV (right), big wall clock above the sofa
function lounge(c, t, mood = 'warm', o = {}) {
  room(c, W, mood, t, { winX: 720, frameX: 2000 });
  // sink + dishes
  rr(c, 40, FLOOR - 120, 170, 120, 4); c.fillStyle = mood === 'warm' ? '#c9a06a' : '#3a4766'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  rr(c, 30, FLOOR - 132, 190, 14, 3); c.fillStyle = '#c4cbd7'; c.fill(); c.stroke();
  c.strokeStyle = P.ink; c.lineWidth = 5; c.beginPath(); c.moveTo(150, FLOOR - 132); c.lineTo(150, FLOOR - 172); c.lineTo(122, FLOOR - 172); c.stroke();
  if (o.dishes !== false) for (let i = 0; i < 4; i++) { ell(c, 80 + i * 6, FLOOR - 140 - i * 7, 26, 6); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 2; c.stroke(); }
  // clock
  clock(c, 420, 130, 40, o.clockT ?? t, 1, '#f7efdc', '#7a5a3a');
  // sofa (front)
  const sx = 290, sw = 270;
  rr(c, sx, FLOOR - 150, sw, 80, 18); c.fillStyle = o.sofa || '#2a9d8f'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  rr(c, sx - 10, FLOOR - 82, sw + 20, 50, 12); c.fillStyle = mix(o.sofa || '#2a9d8f', '#000000', 0.12); c.fill(); c.stroke();
  rr(c, sx - 26, FLOOR - 112, 34, 82, 12); c.fill(); c.stroke(); rr(c, sx + sw - 8, FLOOR - 112, 34, 82, 12); c.fill(); c.stroke();
  c.fillStyle = P.ink; c.fillRect(sx + 4, FLOOR - 32, 8, 32); c.fillRect(sx + sw - 12, FLOOR - 32, 8, 32);
  // TV on a low stand
  rr(c, 760, FLOOR - 60, 150, 60, 4); c.fillStyle = '#5d4a3a'; c.fill(); c.stroke();
  rr(c, 770, FLOOR - 160, 130, 92, 6); c.fillStyle = '#10141f'; c.fill(); c.stroke();
  rr(c, 777, FLOOR - 153, 116, 78, 3); c.fillStyle = o.tvOff ? '#0b0f18' : lin(c, 777, 0, 893, 0, [[0, '#2a9d8f'], [0.5 + 0.3 * Math.sin(t * 2), '#69c6b8'], [1, '#f4a940']]); c.fill();
  if (!o.tvOff) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 820, FLOOR - 110, 10, 260, [[0, `rgba(120,220,210,${0.12 + 0.04 * Math.sin(t * 7)})`], [1, 'rgba(120,220,210,0)']]); c.fillRect(500, 150, 460, H); c.restore(); }
}
const SOFA_Y = FLOOR - 74;            // seat line for people sitting on the sofa
function comic(c, x, y, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); rr(c, -22, -16, 22, 30, 2); c.fillStyle = P.coral; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); rr(c, 0, -16, 22, 30, 2); c.fillStyle = P.amberL; c.fill(); c.stroke(); c.fillStyle = P.navy; c.font = `900 8px ${TF}`; c.textAlign = 'center'; c.fillText('POW!', 11, 2); c.restore(); }
function pencilBox(c, x, y, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); rr(c, -22, -7, 44, 14, 3); c.fillStyle = '#4d79c7'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.fillStyle = P.amber; c.fillRect(-14, -3, 20, 3); c.restore(); }
function pencils(c, x, y, k) { const r = rng(7); for (let i = 0; i < 6; i++) { const d = (10 + r() * 50) * ease.out(k), a = r() < 0.5 ? -1 : 1; c.save(); c.translate(x + a * d, y - r() * 4); c.rotate(r() * 6); c.fillStyle = [P.amber, P.coral, P.teal][i % 3]; c.fillRect(-10, -1.5, 20, 3); c.restore(); } }
function notebook(c, x, y) { rr(c, x - 26, y - 4, 52, 8, 2); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); }
function pillow(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -26, -16, 52, 32, 14); c.fillStyle = '#e8eef8'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = P.ink; c.stroke(); c.restore(); }
function volcano(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); poly(c, [[-34, 0], [34, 0], [10, -46], [-10, -46]]); c.fillStyle = '#8a5a32'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = P.ink; c.stroke(); poly(c, [[-10, -46], [10, -46], [14, -36], [4, -40], [-6, -34], [-14, -38]]); c.fillStyle = P.coral; c.fill(); c.stroke(); c.restore(); }
function paper(c, x, y, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); rr(c, -16, -21, 32, 42, 2); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.fillStyle = 'rgba(20,33,61,0.35)'; for (let i = 0; i < 4; i++) c.fillRect(-10, -12 + i * 7, 20, 2); c.restore(); }
function ribbon(c, x, y) { c.save(); c.translate(x, y); poly(c, [[-6, 4], [-12, 26], [-3, 20], [0, 6]]); c.fillStyle = '#4d79c7'; c.fill(); poly(c, [[6, 4], [12, 26], [3, 20], [0, 6]]); c.fill(); circ(c, 0, 0, 10); c.fillStyle = '#69a3e8'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.restore(); }
function box(c, x, y, w = 62, h = 36, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); rr(c, -w / 2, -h / 2, w, h, 3); c.fillStyle = '#c9925a'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = P.ink; c.stroke(); c.fillStyle = 'rgba(255,240,200,0.5)'; c.fillRect(-4, -h / 2, 8, h); c.restore(); }
function book(c, x, y, rot, col) { c.save(); c.translate(x, y); c.rotate(rot); rr(c, -12, -8, 24, 16, 2); c.fillStyle = col; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.restore(); }
function door(c, x, open = 0, mood = 'cold') { // a front/bedroom door at x (centre), open 0..1 (light spills out)
  rr(c, x - 56, 200, 112, FLOOR - 200, 4); c.fillStyle = mood === 'cold' ? '#1c2440' : '#c9a06a'; c.fill(); c.lineWidth = 8; c.strokeStyle = mood === 'cold' ? '#26314f' : '#8a5a32'; c.stroke();
  if (open > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,214,140,0.35)'; c.fillRect(x - 52, 204, 104 * open, FLOOR - 204); c.restore(); }
}
// stairs going up to the right: step k top at (x0 + k*SW, FLOOR - k*SR)
const SX0 = 120, SWD = 78, SR = 30;
function stairs(c, mood = 'warm') {
  room(c, W, mood, 0, { winX: 60, frameX: 2000 });
  for (let k = 0; k < 10; k++) { const x = SX0 + k * SWD, y = FLOOR - k * SR; rr(c, x, y - 6, W, 12 + k * SR, 0); c.fillStyle = k % 2 ? '#b07a4a' : '#bb8552'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.beginPath(); c.moveTo(x, y + 6); c.lineTo(x, y - 6); c.lineTo(W + 10, y - 6); c.stroke(); }
  c.strokeStyle = '#5a3a20'; c.lineWidth = 6; c.beginPath(); c.moveTo(SX0 + 20, FLOOR - 80); c.lineTo(SX0 + 20 + 9 * SWD, FLOOR - 80 - 9 * SR); c.stroke();
  for (let k = 0; k < 10; k++) { const x = SX0 + 20 + k * SWD, y = FLOOR - 80 - k * SR; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 80); c.stroke(); }
}
const stepAt = k => [SX0 + k * SWD + SWD / 2, FLOOR - k * SR - 6];
function mirrorFrame(c) { c.save(); c.beginPath(); c.rect(-10, -10, W + 20, H + 20); c.roundRect(150, 46, W - 300, H - 92, 22); c.clip('evenodd'); c.fillStyle = '#c4cbd7'; c.fillRect(-10, -10, W + 20, H + 20); c.fillStyle = 'rgba(255,255,255,0.08)'; c.strokeStyle = 'rgba(0,0,0,0.12)'; c.lineWidth = 1; for (let x = 0; x < W; x += 48) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 48) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore(); rr(c, 150, 46, W - 300, H - 92, 22); c.lineWidth = 8; c.strokeStyle = '#8d99ae'; c.stroke(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); }

// ---------------------------------------------------------------- poses
const KIDSEAT = { sit: 25, armF: [1.3, 0.3], armB: [1.2, 0.35] };
const CRYFACE = { armF: [1.6, 1.85], armB: [1.4, 1.95], headTilt: 0.2 };   // hands to the eyes
const SOFA = { sit: 30, armF: [0.6, 0.6], armB: [0.5, 0.6] };

// ================================================================= the shots
const shots = shotList();

// 0 HOOK: he says sorry to a chair
shots.add({ id: 'hook', d: 7.0, tr: 'cut', draw(c, t, S) {
  const z = 1 + 0.12 * ease.inOut(seg(t, 1.2, 7));
  c.save(); camZoom(c, z, 520, 230);
  room(c, W, 'warm', t, { winX: 90, frameX: 720, door: 860 });
  diningChair(c, 548); table(c, 590, 770, FLOOR - 104);
  const walking = t < 0.72, x = walking ? lerp(330, 470, t / 0.72) : 470;
  const bump = t >= 0.72 && t < 1.0;
  person(c, { x, y: FLOOR, h: AH, flip: 1, t, style: ME, pose: walking ? walk(t * 11, 0.9) : bump ? { lean: -0.1, legF: [0.6, -0.9], armF: [0.6, 0.5] } : { armF: [1.0 + Math.sin(t * 11) * 0.12 * (t < 3 ? 1 : 0), 0.65], armB: [0.1, 0.2], lean: 0.12 }, face: { expr: bump ? 'surprised' : t > 2.6 ? 'tired' : 'hurt', look: [0.5, 0.6], talk: t > 0.9 && t < 1.4 ? 1 : 0 } });
  if (bump) accent(c, 'pop', 545, FLOOR - 70, 24, t, { col: P.coral });
  c.restore();
  bubble(c, 610, 150, '*SORRY!*', pop(t, 0.9, 0.2), { to: [520, 205], size: 28, hot: P.coralD, alpha: 1 - seg(t, 4.4, 4.8) });
  if (t > 1.3 && t < 4.4) { c.save(); c.globalAlpha = seg(t, 1.3, 1.6) * (1 - seg(t, 4.0, 4.4)); c.font = `800 14px ${TF}`; c.textAlign = 'center'; c.fillStyle = P.creamL; c.fillText('(…to the chair.)', 610, 196); c.restore(); }
  card(c, 'IF YOU SAY *SORRY* FOR EVERYTHING…', W / 2, 62, 38, pop(t, 2.4), { hot: P.coral });
  card(c, '…THIS IS FOR *YOU.*', W / 2, 120, 38, pop(t, 4.8), { hot: P.amber });
}, sfx: [[0, 'piano', { notes: [72, 79], gap: 0.25, gain: 0.7 }], [0.1, 'steps', { n: 2, gap: 0.32, gain: 0.25 }], [0.74, 'thud', { gain: 0.6 }], [0.9, 'pop', { f: 300, gain: 0.15 }], [2.4, 'pop', { f: 240, gain: 0.12 }]] });

// 1 HABIT 1: apologising for existing (café)
shots.add({ id: 'h1', d: 8.8, tr: 'fade', trd: 0.4, draw(c, t, S) {
  cafe(c, t);
  person(c, { x: 640, y: FLOOR, h: AH * 0.96, flip: -1, t, style: BARISTA, pose: t > 1.2 && t < 2.6 ? { armF: [1.5, 0.1], armB: [0.2, 0.2] } : STAND, face: { expr: 'happy', look: [0, 0.2] } });
  counter(c, t);
  const handed = t > 2.0;
  if (!handed) cup(c, lerp(590, 470, seg(t, 1.2, 2.0)), 350, true);
  const kab = { x: 180, y: FLOOR, h: AH * 1.0, flip: 1, t, style: KABIR, pose: t > 6.3 ? { armF: [1.4, 0.1], handF: 'point', armB: [0.1, 0.2] } : STAND, face: { expr: t > 6.3 ? 'annoyed' : 'neutral', talk: t > 6.4 && t < 7.4 ? 1 : 0, look: [0.4, 0] } };
  person(c, kab);
  const me = { x: 330, y: FLOOR, h: AH, flip: 1, t, style: ME, pose: handed ? { armF: [1.35 + (t > 3 && t < 6 ? Math.sin(t * 7) * 0.1 : 0), 0.35], armB: [0.1, 0.2], shrug: t > 3 && t < 6.3 ? 0.8 : 0 } : STAND, face: { expr: t > 6.4 ? 'surprised' : t > 3 ? 'happy' : 'neutral', talk: t > 3.1 && t < 5.6 ? 1 : 0 } };
  person(c, me);
  if (handed) { const [hx, hy] = handAt(me); cup(c, hx + 4, hy - 10, true); }
  receipt(c, 830, 210, pop(t, 1.8) * (1 - seg(t, 3.0, 3.3)));
  if (t > 6.5) accent(c, 'q', 395, 150, 16, t, { col: P.amberL });
  habitTitle(c, t, 1, 'YOU APOLOGISE FOR *EXISTING.*'); habitTag(c, 1, seg(t, 3.0, 3.4));
  bubble(c, 520, 150, 'OH! SORRY, SORRY. IT\'S FINE. *MY* MISTAKE.', pop(t, 3.2), { to: [370, 205], hot: P.coralD, max: 360 });
  bubble(c, 210, 110, 'BRO… IT WAS *HER* MISTAKE.', pop(t, 6.4), { to: [205, 190], hot: P.tealD, max: 260 });
}, sfx: [[1.9, 'tap', { gain: 0.3 }], [1.8, 'paper', { n: 5, gain: 0.15 }], [3.2, 'pop', { f: 280, gain: 0.12 }], [6.4, 'pop', { f: 220, gain: 0.12 }]] });

// 2 MEMORY 1: the pencil box
shots.add({ id: 'm1', d: 7.4, tr: 'flash', trd: 0.4, draw(c, t, S) {
  memory(c, t, 7, c => {
    room(c, W, 'cold', t, { winX: 60, frameX: 2000 });
    // TV far right, Papa in an armchair facing it
    rr(c, 860, FLOOR - 150, 110, 80, 5); c.fillStyle = '#10141f'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 870, FLOOR - 110, 5, 220, [[0, 'rgba(160,200,255,0.2)'], [1, 'rgba(160,200,255,0)']]); c.fillRect(600, 150, 360, H); c.restore();
    const turn = t > 0.9 && t < 3.0;
    rr(c, 650, FLOOR - 150, 40, 110, 12); c.fillStyle = '#5d4a6a'; c.fill(); c.stroke();
    person(c, { x: 720, y: FLOOR, h: AH, flip: turn ? -1 : 1, t, style: PAPA, pose: { sit: 26, armF: turn ? [1.3, 0.2] : [0.7, 0.8], armB: [0.6, 0.8], handF: turn ? 'point' : 'open' }, face: { expr: 'annoyed', talk: turn && t < 2.4 ? 1 : 0, look: [0, 0.2] } });
    rr(c, 660, FLOOR - 90, 130, 46, 12); c.fillStyle = '#6d5a7a'; c.fill(); c.stroke();
    // the kid at the dining table
    kidChair(c, 250, FLOOR - 43);
    const shrink = t > 1.0;
    person(c, { x: 250, y: FLOOR, h: KH, flip: 1, t, style: KID, pose: shrink ? { ...KIDSEAT, shrug: 1.5, headTilt: 0.25, headY: 2 } : KIDSEAT, face: { expr: shrink ? 'hurt' : 'neutral', look: shrink ? [0.6, 0.5] : [0.4, 0.6] } });
    table(c, 290, 470, FLOOR - 84);
    notebook(c, 340, FLOOR - 88);
    const fall = seg(t, 0.25, 0.55);
    if (fall < 1) pencilBox(c, lerp(445, 470, fall), lerp(FLOOR - 91, FLOOR - 6, ease.in(fall)), fall * 2.5);
    else { pencilBox(c, 478, FLOOR - 6, 0.3); pencils(c, 478, FLOOR - 2, seg(t, 0.55, 0.8)); }
  });
  bubble(c, 650, 128, 'CAN\'T YOU DO ANYTHING *QUIETLY?!*', pop(t, 1.0), { to: [700, 190], hot: P.coralD, max: 380, alpha: 1 - seg(t, 4.1, 4.4) });
  bubble(c, 300, 230, 'sorry…', pop(t, 3.2), { to: [270, 285], size: 15, alpha: 1 - seg(t, 4.1, 4.4) });
  habitTag(c, 1);
  lesson(c, t, 4.3, 'BEING NOTICED MEANS *TROUBLE.*');
}, sfx: [[0.5, 'clank', { n: 2, gap: 0.12 }], [0.6, 'scribble', { n: 4, gain: 0.05 }], [1.0, 'hit', { gain: 0.35 }], [4.3, 'stinger', { gain: 0.35, root: 50 }]] });

// 3 HABIT 2: guilty for resting
shots.add({ id: 'h2', d: 6.6, tr: 'fade', trd: 0.4, draw(c, t, S) {
  lounge(c, t, 'warm', { clockT: t * 6 });
  const up = t > 4.0, walking = t > 4.0 && t < 4.9, scrub = t >= 4.9;
  let me;
  if (!up) { const fid = t > 2.2; me = { x: 400, y: SOFA_Y + 74, h: AH, flip: 1, t, style: ME, pose: { ...SOFA, sit: 30 + (fid ? Math.abs(Math.sin(t * 5)) * 2 : 0), headTilt: fid ? Math.sin(t * 3) * 0.1 : 0 }, face: { expr: fid ? 'annoyed' : 'happy', look: fid ? [Math.sin(t * 2) < 0 ? -1 : 0.8, 0] : [0.8, 0] } }; }
  else if (walking) me = { x: lerp(400, 250, seg(t, 4.0, 4.9)), y: FLOOR, h: AH, flip: -1, t, style: ME, pose: walk(t * 11, 1), face: { expr: 'annoyed' } };
  else me = { x: 250, y: FLOOR, h: AH, flip: -1, t, style: ME, pose: { armF: [0.5 + Math.sin(t * 16) * 0.12, 0.45], armB: [0.42 + Math.cos(t * 16) * 0.12, 0.5], lean: 0.2 }, face: { expr: 'tired', look: [0, 0.6] } };
  person(c, me);
  if (scrub) accent(c, 'sparkle', 150, FLOOR - 150, 9, t, { col: '#bfe6f2' });
  if (t > 2.2 && t < 4.0) { accent(c, 'pop', 420, 130, 52, t, { col: P.coralL, k: 0.8 }); }
  habitTitle(c, t, 2, 'YOU FEEL GUILTY FOR *RESTING.*'); habitTag(c, 2, seg(t, 3.0, 3.4));
  card(c, '(the TV keeps playing… to an *empty* sofa)', 560, 220, 20, pop(t, 4.6), { hot: P.amber });
}, sfx: [[0, 'tick', { n: 13, gap: 0.5, gain: 0.35 }], [4.0, 'steps', { n: 2, gap: 0.35, gain: 0.2 }], [4.9, 'splash', { gain: 0.18 }], [5.4, 'splash', { gain: 0.14 }]] });

// 4 MEMORY 2: the comic
shots.add({ id: 'm2', d: 6.8, tr: 'flash', trd: 0.4, draw(c, t, S) {
  memory(c, t, 9, c => {
    lounge(c, t, 'cold', { tvOff: true, dishes: false });
    const snatched = t > 3.0, sitUp = t > 1.4;
    const kid = { x: 410, y: SOFA_Y + 74, h: KH, flip: 1, t, style: KID, pose: sitUp ? { sit: 44, armF: [0.1, 0.1], armB: [0, 0.1], headTilt: snatched ? 0.2 : 0 } : { sit: 44, lean: -0.25, armF: [1.3, 0.9], armB: [1.2, 0.9] }, face: { expr: snatched ? 'sad' : sitUp ? 'surprised' : 'happy', look: sitUp ? [-0.8, 0] : [0.6, 0.6] } };
    const mx = lerp(150, 300, ease.out(seg(t, 0.8, 1.6)));
    const mum = { x: mx, y: FLOOR, h: AH * 0.95, flip: 1, t, style: MUMMY, pose: t < 1.6 ? walk(t * 10, 0.8) : snatched ? { armF: [0.9, 1.0], armB: [-0.4, 1.7], handB: 'fist' } : { armF: [1.5, 0.2], armB: [-0.4, 1.7], handB: 'fist' }, face: { expr: 'annoyed', talk: t > 1.6 && t < 2.9 ? 1 : 0 } };
    person(c, kid); person(c, mum);
    if (!snatched) { const [hx, hy] = handAt(kid); comic(c, hx + 6, hy - 6, -0.2); }
    else { const [hx, hy] = handAt(mum); comic(c, hx + 4, hy - 8, 0.4); }
    if (!sitUp && t > 0.2) accent(c, 'dots', 470, 300, 16, t, { col: P.amberL });
  });
  bubble(c, 250, 130, 'SITTING *IDLE* AGAIN? GO AND STUDY!', pop(t, 1.6), { to: [300, 190], hot: P.coralD, max: 360, alpha: 1 - seg(t, 3.8, 4.1) });
  habitTag(c, 2);
  lesson(c, t, 4.0, 'REST MUST BE *EARNED.*');
}, sfx: [[0.3, 'paper', { n: 4, gain: 0.12 }], [1.6, 'hit', { gain: 0.3 }], [3.0, 'swish', { gain: 0.3 }], [4.0, 'stinger', { gain: 0.35, root: 50 }]] });

// 5 HABIT 3: "I'm fine" (office)
shots.add({ id: 'h3', d: 6.8, tr: 'fade', trd: 0.4, draw(c, t, S) {
  office(c, W, 'warm', t);
  chairBack(c, 200);
  const fine = t > 4.4;
  person(c, { x: 200, y: FLOOR, h: AH, flip: 1, t, style: ME, pose: fine ? { ...SEAT, armF: [2.4, 0.5], handF: 'fist' } : SEAT, face: { expr: fine ? 'happy' : 'tired', talk: fine && t < 5.4 ? 1 : 0, look: [0.8, 0] } });
  desk(c, 190, t, 'work', false);
  // a cubicle partition, the colleague leaning over it
  person(c, { x: 560, y: FLOOR, h: AH * 0.95, flip: -1, t, style: COLLEAGUE, pose: { armF: [0.9, 0.9], armB: [0.8, 0.9], lean: 0.12 }, face: { expr: 'sad', talk: t > 2.8 && t < 3.8 ? 1 : 0, look: [0, 0.3] } });
  rr(c, 470, 300, 22, FLOOR - 300, 4); c.fillStyle = '#5d6880'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); rr(c, 492, 330, 200, FLOOR - 330, 4); c.fillStyle = '#8d99ae'; c.fill(); c.stroke();
  if (fine) accent(c, 'sparkle', 270, 150, 10, t, { col: P.amberL });
  habitTitle(c, t, 3, 'YOU SAY "I\'M FINE" WHEN YOU\'RE *NOT.*'); habitTag(c, 3, seg(t, 3.0, 3.4));
  bubble(c, 640, 150, 'HEY, YOU *OKAY*?', pop(t, 2.8), { to: [575, 200], hot: P.tealD });
  bubble(c, 360, 130, 'I\'M *FINE!* :)', pop(t, 4.4), { to: [250, 190], hot: P.amberD, size: 24 });
}, sfx: [[0, 'typing', { n: 14, gain: 0.1 }], [2.8, 'pop', { f: 260, gain: 0.12 }], [4.4, 'pop', { f: 340, gain: 0.14 }]] });

// 6 the washroom mirror (no words)
shots.add({ id: 'h3b', d: 3.6, tr: 'fade', trd: 0.35, draw(c, t, S) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#cfd8e2'], [1, '#aab6c4']]); c.fillRect(0, 0, W, H);
  c.save(); rr(c, 150, 46, W - 300, H - 92, 22); c.clip();
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#9fb0c2'], [1, '#7f90a6']]); c.fillRect(0, 0, W, H);
  const wipe = t < 1.9, fix = t > 2.5;
  person(c, { x: 470, y: 1020, h: 820, flip: -1, t, style: ME, pose: wipe ? { armF: [2.5 + Math.sin(t * 6) * 0.08, 1.2], armB: [0.2, 0.2] } : { armF: [0.2, 0.2], armB: [0.1, 0.2], shrug: t < 2.5 ? 1.0 : 0 }, face: { expr: fix ? 'confident' : wipe ? 'hurt' : 'sad', lid: wipe ? 0.1 : undefined, look: [0, 0] } });
  if (!fix) tears(c, { x: 470, y: 1020, h: 820, flip: -1, style: ME, pose: {} }, t, wipe ? 0.6 : 0.3);
  c.fillStyle = 'rgba(255,255,255,0.08)'; poly(c, [[200, 46], [300, 46], [180, H - 46], [150, H - 46]]); c.fill();
  c.restore();
  mirrorFrame(c);
  rr(c, 300, H - 40, 360, 50, 8); c.fillStyle = '#e8eef8'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  habitTag(c, 3);
  if (t > 2.6) { c.save(); c.globalAlpha = seg(t, 2.6, 2.9); c.font = `900 16px ${TF}`; c.textAlign = 'center'; c.fillStyle = P.navy; c.fillText('(fixes the smile. goes back out.)', W / 2, 32); c.restore(); }
}, sfx: [[0.2, 'tick', { n: 4, gap: 0.8, gain: 0.12 }], [1.9, 'whoosh', { dur: 0.5, gain: 0.08, f: 200, f2: 500 }]] });

// 7 MEMORY 3: go to your room
shots.add({ id: 'm3', d: 7.6, tr: 'flash', trd: 0.4, draw(c, t, S) {
  memory(c, t, 8, c => {
    if (t < 3.6) {
      room(c, W, 'cold', t, { winX: 70, frameX: 520 });
      door(c, 860, 0);
      const kid = { x: 330, y: FLOOR, h: KH, flip: 1, t, style: KID, pose: CRYFACE, face: { expr: 'hurt', lid: 0.2 } };
      person(c, kid); tears(c, kid, t, 1);
      ribbon(c, 360, FLOOR - 70);
      person(c, { x: 560, y: FLOOR, h: AH, flip: -1, t, style: PAPA, pose: t > 0.9 ? { armF: [1.5, 0.05], handF: 'point', armB: [-0.5, 1.7], handB: 'fist', lean: -0.04 } : { armF: [-0.5, 1.7], armB: [-0.45, 1.7], handF: 'fist', handB: 'fist' }, face: { expr: 'annoyed', talk: t > 1.0 && t < 2.6 ? 1 : 0, look: [0, 0.6] } });
    } else {
      // his room: on the bed, face in the pillow, the door closing
      room(c, W, 'cold', t, { winX: 90, frameX: 2000 });
      const close = seg(t, 3.6, 4.4);
      door(c, 780, 1 - close);
      rr(c, 250, FLOOR - 70, 330, 40, 8); c.fillStyle = '#46567a'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); rr(c, 240, FLOOR - 120, 24, 120, 6); c.fillStyle = '#2e3a58'; c.fill(); c.stroke();
      // sitting on the bed edge, hugging the pillow, shoulders shaking
      const kid = { x: 420, y: FLOOR, h: KH, flip: 1, t, style: KID, pose: { sit: 40, armF: [1.2, 1.1], armB: [1.1, 1.15], headTilt: 0.45, shrug: Math.abs(Math.sin(t * 6)) * 0.8 }, face: { expr: 'hurt', lid: 0.1, look: [0.2, 0.8] } };
      person(c, kid);
      const [hx, hy] = handAt(kid); pillow(c, hx - 4, hy - 4, 0.75);
      c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 420, FLOOR - 90, 10, 230, [[0, 'rgba(190,210,255,0.22)'], [1, 'rgba(190,210,255,0)']]); c.fillRect(150, 150, 560, H); c.restore();
    }
  });
  bubble(c, 610, 130, 'GO TO YOUR ROOM UNTIL YOU *STOP.*', pop(t, 1.0), { to: [575, 190], hot: P.coralD, max: 420, alpha: 1 - seg(t, 3.4, 3.6) });
  habitTag(c, 3);
  lesson(c, t, 4.7, 'FEELINGS SHOULD BE *HIDDEN.*');
}, sfx: [[0.2, 'sob', { dur: 3.2, gain: 0.05 }], [1.0, 'hit', { gain: 0.3 }], [4.35, 'thud', { gain: 0.5 }], [4.0, 'sob', { dur: 2.4, gain: 0.03 }], [4.7, 'stinger', { gain: 0.35, root: 50 }]] });

// 8 RE-HOOK
shots.add({ id: 'rehook', d: 2.6, tr: 'cut', draw(c, t, S) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, P.navyM], [1, P.navyD]]); c.fillRect(0, 0, W, H);
  const z = impact(t, 0.15, 0.2);
  c.save(); camZoom(c, z, W / 2, 300);
  person(c, { x: 470, y: 1140, h: 980, flip: 1, t, style: ME, pose: STAND, face: { expr: 'tired', look: [0.3, 0.2] } });
  c.restore();
  card(c, 'WAIT. IT GETS *WORSE.*', W / 2, 70, 40, pop(t, 0.15, 0.2), { hot: P.coral });
}, sfx: [[0.15, 'impact', { gain: 0.45 }]] });

// 9 HABIT 4: never asking for help (moving day)
shots.add({ id: 'h4', d: 7.8, tr: 'fade', trd: 0.35, draw(c, t, S) {
  stairs(c, 'warm');
  const [sx, sy] = stepAt(3);
  const kab = { x: 120, y: FLOOR, h: AH, flip: 1, t, style: KABIR, pose: t > 3.0 && t < 4.6 ? { armF: [1.5, -0.2], armB: [1.3, -0.1] } : STAND, face: { expr: t > 6.2 ? 'surprised' : 'happy', talk: t > 3.0 && t < 4.0 ? 1 : 0, look: [0.6, -0.4] } };
  person(c, kab);
  const wob = Math.sin(t * 3.4) * (0.02 + 0.03 * seg(t, 3, 6));
  const me = { x: sx, y: sy, h: AH * 0.93, flip: 1, t, style: ME, pose: { armF: [1.1, 0.4], armB: [1.0, 0.45], lean: -0.04 + wob, legF: [0.45, -0.5], legB: [-0.1, 0] }, face: { expr: t > 6.2 ? 'surprised' : 'annoyed', talk: t > 4.6 && t < 5.6 ? 1 : 0, look: [0.4, -0.3] } };
  person(c, me);
  const bx = sx + 52, by0 = sy - 100;
  const fallK = seg(t, 6.0, 6.8);
  c.save(); c.translate(bx, by0); c.rotate(wob * 2); for (let i = 0; i < 3; i++) box(c, 0, -i * 40, 84, 40); c.restore();
  if (fallK <= 0) box(c, bx + wob * 60, by0 - 120, 84, 40, wob * 3);
  else if (fallK < 1) box(c, lerp(bx, bx - 160, fallK), lerp(by0 - 120, FLOOR - 20, ease.in(fallK)), 84, 40, fallK * 4);
  else { box(c, bx - 170, FLOOR - 20, 84, 40, 0.4); const r = rng(3); for (let i = 0; i < 6; i++) book(c, bx - 230 + r() * 140, FLOOR - 6 - r() * 8, r() * 3, [P.coral, P.teal, P.amber][i % 3]); }
  habitTitle(c, t, 4, 'YOU NEVER ASK FOR *HELP.*'); habitTag(c, 4, seg(t, 3.0, 3.4));
  bubble(c, 200, 150, 'BRO, LET ME *HELP!*', pop(t, 3.0), { to: [140, 200], hot: P.tealD, alpha: 1 - seg(t, 6.0, 6.3) });
  bubble(c, 610, 100, 'NO NO, I\'VE *GOT* IT!', pop(t, 4.6), { to: [sx + 20, sy - 250], hot: P.coralD });
}, sfx: [[0.2, 'steps', { n: 3, gap: 0.6, gain: 0.25 }], [3.0, 'pop', { f: 260, gain: 0.12 }], [4.6, 'pop', { f: 320, gain: 0.12 }], [6.75, 'thud', { gain: 0.8 }], [6.8, 'paper', { n: 10, gain: 0.25 }]] });

// 10 MEMORY 4: the volcano project at 11 PM
shots.add({ id: 'm4', d: 8.8, tr: 'flash', trd: 0.4, draw(c, t, S) {
  memory(c, t, 11, c => {
    room(c, W, 'night', t, { winX: 60, frameX: 2000 });
    clock(c, 450, 120, 30, 0, 0, '#f7efdc', '#7a5a3a');
    c.font = `900 16px ${TF}`; c.textAlign = 'center'; c.fillStyle = P.creamL; c.fillText('11:00 PM', 450, 170);
    kidChair(c, 200, FLOOR - 43);
    person(c, { x: 200, y: FLOOR, h: KH, flip: 1, t, style: KID, pose: t < 1.0 ? { ...KIDSEAT, armF: [1.3 + Math.sin(t * 8) * 0.1, 0.3] } : { ...KIDSEAT, armF: t < 2.4 ? [1.5, -0.2] : [1.0, 0.5], headTilt: t > 2.6 ? 0.25 : 0 }, face: { expr: t > 2.6 ? 'sad' : 'neutral', talk: t > 0.9 && t < 1.8 ? 1 : 0, look: t > 0.9 && t < 2.6 ? [0.8, -0.2] : [0.5, 0.6] } });
    table(c, 240, 420, FLOOR - 84);
    volcano(c, 330, FLOOR - 88); rr(c, 380, FLOOR - 108, 14, 20, 3); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke();
    ell(c, 300, FLOOR - 86, 30, 4); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fill();
    // Papa on the laptop, not looking up
    table(c, 650, 790, FLOOR - 104, '#5d4a3a');
    rr(c, 680, FLOOR - 140, 64, 36, 3); c.fillStyle = '#6f8fc4'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = P.ink; c.stroke();
    c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 720, FLOOR - 140, 5, 160, [[0, 'rgba(160,210,255,0.3)'], [1, 'rgba(160,210,255,0)']]); c.fillRect(500, 150, 360, H); c.restore();
    person(c, { x: 820, y: FLOOR, h: AH, flip: -1, t, style: PAPA, pose: { sit: 26, armF: [1.0, 0.6], armB: [0.9, 0.65] }, face: { expr: 'annoyed', talk: t > 2.6 && t < 4.0 ? 1 : 0, look: [0, 0.7] } });
  });
  bubble(c, 300, 140, 'PAPA, CAN YOU *HELP*?', pop(t, 0.9), { to: [210, 315], hot: P.tealD, size: 18, alpha: 1 - seg(t, 5.0, 5.3) });
  bubble(c, 690, 130, 'DON\'T *BOTHER* ME. DO IT YOURSELF.', pop(t, 2.6), { to: [800, 200], hot: P.coralD, max: 360, alpha: 1 - seg(t, 5.0, 5.3) });
  habitTag(c, 4);
  lesson(c, t, 5.4, 'NEEDING HELP MEANS BEING A *BURDEN.*');
}, sfx: [[0.1, 'typing', { n: 30, gain: 0.08 }], [0.9, 'pop', { f: 360, gain: 0.08 }], [2.6, 'hit', { gain: 0.3 }], [5.4, 'stinger', { gain: 0.35, root: 50 }]] });

// 11 HABIT 5: reading every face (boss sighs at his wifi)
shots.add({ id: 'h5', d: 10.0, tr: 'fade', trd: 0.4, draw(c, t, S) {
  office(c, W, 'warm', t);
  const relief = t > 7.3, spiral = t > 3.2 && !relief;
  const shk = spiral ? Math.sin(t * 55) * 1.2 : 0;
  chairBack(c, 150);
  person(c, { x: 150 + shk, y: FLOOR, h: AH, flip: 1, t, style: ME, pose: spiral ? { ...SEAT, shrug: 1.2 } : SEAT, face: { expr: relief ? 'tired' : spiral ? 'surprised' : 'neutral', look: [0.9, -0.1] } });
  desk(c, 140, t, 'work', false);
  // the boss at his own desk (mirrored)
  c.save(); c.translate(W, 0); c.scale(-1, 1); chairBack(c, W - 790); c.restore();
  const sigh = t > 2.6 && t < 3.8;
  person(c, { x: 790, y: FLOOR, h: AH * 1.02, flip: -1, t, style: BOSS, pose: sigh ? { ...SEAT, shrug: 1.6, headTilt: 0.3, lean: 0.1 } : { ...SEAT, armF: [1.3 + (t > 7.2 && t < 8.6 ? Math.sin(t * 10) * 0.2 : 0), 0.3] }, face: { expr: 'annoyed', talk: t > 7.4 && t < 8.6 ? 1 : 0, look: [0.6, 0.3] } });
  c.save(); c.translate(W, 0); c.scale(-1, 1); desk(c, W - 800, t, 'work', false); c.restore();
  if (sigh) { c.save(); c.globalAlpha = seg(t, 2.6, 2.9) * (1 - seg(t, 3.5, 3.8)); c.font = `italic 900 18px ${TF}`; c.textAlign = 'center'; c.fillStyle = P.navy; c.fillText('*SIGH*', 770, 170); c.restore(); }
  if (spiral) accent(c, 'sweat', 200, 214, 13, t);
  habitTitle(c, t, 5, 'YOU READ EVERY FACE FOR *DANGER.*'); habitTag(c, 5, seg(t, 3.0, 3.4));
  const gone = 1 - seg(t, 7.3, 7.6);
  bubble(c, 250, 250, 'IS HE ANGRY?', pop(t, 3.4), { to: [190, 220], thought: true, alpha: gone, size: 18 });
  bubble(c, 330, 190, 'DID I MESS UP?', pop(t, 4.6), { to: [250, 250], thought: true, alpha: gone, size: 18 });
  bubble(c, 420, 128, 'AM I GETTING *FIRED?*', pop(t, 5.8), { to: [330, 190], thought: true, alpha: gone, size: 22, hot: P.coralD });
  bubble(c, 720, 130, 'UGH. THIS *WI-FI* IS SO SLOW.', pop(t, 7.3), { to: [780, 200], hot: P.amberD, max: 300 });
}, sfx: [[0, 'typing', { n: 10, gain: 0.08 }], [2.6, 'whoosh', { dur: 0.8, gain: 0.12, f: 200, f2: 500 }], [3.4, 'heartbeat', { n: 5, gap: 0.75, gain: 0.6 }], [7.3, 'pop', { f: 500, gain: 0.25 }]] });

// 12 MEMORY 5: the key in the door
shots.add({ id: 'm5', d: 7.0, tr: 'flash', trd: 0.4, draw(c, t, S) {
  memory(c, t, 10, c => {
    room(c, W, 'cold', t, { winX: 60, frameX: 480 });
    door(c, 840, 0);
    // the handle jiggles
    const jig = t > 0.5 && t < 1.6 ? Math.sin(t * 40) * 0.4 : 0;
    c.save(); c.translate(800, 345); c.rotate(jig); rr(c, -2, -3, 20, 6, 3); c.fillStyle = P.amberL; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.restore();
    kidChair(c, 260, FLOOR - 43);
    const froze = t > 0.6;
    person(c, { x: 260, y: FLOOR, h: KH, flip: 1, t, style: KID, pose: froze ? { ...KIDSEAT, armF: [1.3, 0.3], shrug: 1.2, headTilt: -0.05 } : { ...KIDSEAT, armF: [1.3 + Math.sin(t * 9) * 0.08, 0.3] }, face: { expr: froze ? 'surprised' : 'neutral', look: froze ? [1, -0.2] : [0.4, 0.7] } });
    table(c, 300, 470, FLOOR - 84);
    paper(c, 360, FLOOR - 90, 1.45);
    if (froze) accent(c, 'pop', 420, FLOOR - 230, 22, t, { col: P.creamL, k: seg(t, 0.6, 0.8) * (1 - seg(t, 1.6, 2.0)) });
  });
  bubble(c, 440, 150, 'HEAVY STEPS… OR *LIGHT?*', pop(t, 1.6), { to: [300, 250], thought: true, hot: P.coralD, alpha: 1 - seg(t, 3.6, 3.9) });
  habitTag(c, 5);
  lesson(c, t, 3.9, 'WATCH EVERY MOOD. *STAY SAFE.*');
}, sfx: [[0.5, 'keys', { n: 9 }], [0.6, 'lock', {}], [1.6, 'steps', { n: 4, gap: 0.5, gain: 0.35, f: 400 }], [3.9, 'stinger', { gain: 0.35, root: 50 }]] });

// 13 TWIST: five little Aaravs
const PROPS = [(c, x, y) => pencilBox(c, x, y, 0.2), (c, x, y) => comic(c, x, y, -0.2), (c, x, y) => pillow(c, x, y + 4, 0.6), (c, x, y) => volcano(c, x, y + 18, 0.45), (c, x, y) => paper(c, x, y, 0.2)];
shots.add({ id: 'twist', d: 14.0, tr: 'black', trd: 1.0, draw(c, t, S) {
  const z = 1 + 0.04 * seg(t, 0, 8) - 0.05 * ease.inOut(seg(t, 9.5, 14));
  const warm = ease.inOut(seg(t, 9.6, 12.5));
  c.save(); camZoom(c, z, W / 2, 330);
  room(c, W, 'night', t, { winX: 70, frameX: 2000 });
  // bed
  rr(c, 160, FLOOR - 70, 330, 40, 8); c.fillStyle = '#46567a'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); rr(c, 150, FLOOR - 130, 26, 130, 6); c.fillStyle = '#2e3a58'; c.fill(); c.stroke(); pillow(c, 210, FLOOR - 84, 1.1);
  // the five boys
  for (let i = 0; i < 5; i++) {
    const a = pop(t, 0.8 + i * 0.55, 0.6) * (1 - seg(t, 11.0 + i * 0.45, 11.6 + i * 0.45));
    if (a <= 0) continue;
    const x = 560 + i * 82, bob = Math.sin(t * 2 + i) * 1.5;
    const kid = { x, y: FLOOR + bob, h: KH * 0.95, flip: -1, t, style: KID, alpha: a, pose: { armF: [1.0, 0.6], armB: [0.2, 0.2] }, face: { expr: t > 10.4 ? 'happy' : 'lonely', look: [0, 0.3] }, seed: i };
    c.save(); c.globalAlpha = a; c.shadowColor = rgba(P.tealL, 0.6); c.shadowBlur = 14; person(c, kid); c.restore();
    const [hx, hy] = handAt(kid); c.save(); c.globalAlpha = a; PROPS[i](c, hx - 6, hy - 6); c.restore();
    if (t > 11.0 + i * 0.45 && t < 12.2 + i * 0.45) accent(c, 'sparkle', x, FLOOR - 90 - (t - 11 - i * 0.45) * 60, 10, t, { col: P.amberL, k: 1 - seg(t, 11.6 + i * 0.45, 12.2 + i * 0.45) });
  }
  // Aarav: on the bed edge, head down -> turns -> kneels to the first boy
  const kneel = t > 8.6, turned = t > 3.4;
  const mx = kneel ? lerp(330, 470, ease.inOut(seg(t, 8.6, 9.2))) : 330;
  person(c, { x: mx, y: FLOOR, h: AH, flip: turned ? 1 : -1, t, style: ME, pose: kneel ? { ...KNEEL, armF: t > 9.2 ? [1.75, -0.1] : [0.9, 0.3], armB: [0.3, 0.3] } : { sit: 26, armF: [0.9, 0.9], armB: [0.8, 0.9], headTilt: turned ? 0 : 0.3 }, face: { expr: kneel ? (t > 10.2 ? 'happy' : 'sad') : turned ? 'surprised' : 'tired', talk: t > 9.6 && t < 10.4 ? 1 : 0, look: [0.4, 0.3] } });
  c.restore();
  c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = warm * 0.2; c.fillStyle = '#8a5418'; c.fillRect(0, 0, W, H); c.restore();
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = warm; c.fillStyle = rad(c, 560, 320, 20, 520, [[0, 'rgba(255,190,110,0.4)'], [1, 'rgba(255,190,110,0)']]); c.fillRect(0, 0, W, H); c.restore();
  card(c, 'THESE AREN\'T YOUR *PERSONALITY.*', W / 2, 60, 36, pop(t, 3.9), { hot: P.amber, alpha: 1 - seg(t, 10.8, 11.2) });
  card(c, 'THEY\'RE HOW A LITTLE BOY *SURVIVED.*', W / 2, 116, 36, pop(t, 6.2), { hot: P.coral, alpha: 1 - seg(t, 10.8, 11.2) });
  bubble(c, 410, 190, 'YOU\'RE *SAFE* NOW.', pop(t, 9.6), { to: [500, 245], size: 26, hot: P.tealD, alpha: 1 - seg(t, 12.4, 12.9) });
}, sfx: [[0.8, 'bell', { f: 880, gain: 0.35 }], [1.35, 'bell', { f: 988, gain: 0.35 }], [1.9, 'bell', { f: 1047, gain: 0.35 }], [2.45, 'bell', { f: 1175, gain: 0.35 }], [3.0, 'bell', { f: 1319, gain: 0.35 }], [9.6, 'chime', { gain: 0.9, notes: [72, 76, 79, 84] }], [11.0, 'sparkle', { gain: 0.6 }], [12.0, 'sparkle', { gain: 0.5 }]] });

// 14 SUNDAY: he stays
shots.add({ id: 'sunday', d: 6.2, tr: 'fade', trd: 0.6, draw(c, t, S) {
  lounge(c, t, 'warm', { clockT: t });
  const rise = t > 1.0 && t < 2.3, back = t >= 2.3;
  person(c, { x: 400, y: SOFA_Y + 74, h: AH, flip: 1, t, style: ME, pose: rise ? { sit: 30 + seg(t, 1.0, 1.6) * 8, lean: 0.25, armF: [0.9, 0.6], armB: [0.8, 0.6] } : back ? { sit: 30, lean: -0.12, armF: [0.5, 0.9], armB: [0.4, 0.9], headTilt: -0.12 } : SOFA, face: { expr: back ? 'happy' : 'neutral', lid: back && t > 2.8 ? 0.05 : undefined, look: rise ? [-1, 0] : [0.8, 0] } });
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 420, 300, 20, 460, [[0, 'rgba(255,190,110,0.18)'], [1, 'rgba(255,190,110,0)']]); c.fillRect(0, 0, W, H); c.restore();
  card(c, '*SUNDAY.*', W / 2, 60, 34, pop(t, 0.1), { hot: P.amber, alpha: 1 - seg(t, 2.8, 3.1) });
  card(c, 'HE *STAYED.*', W / 2, 60, 44, pop(t, 3.2, 0.4), { hot: P.amber });
}, sfx: [[0, 'tick', { n: 6, gap: 0.5, gain: 0.2 }], [3.2, 'piano', { notes: [72, 76, 79], gap: 0.12, gain: 0.6 }]] });

// 15 MORAL
shots.add({ id: 'moral', d: 6.8, tr: 'fade', trd: 0.8, draw(c, t, S) {
  moralCard(c, t, S.dur, ['THOSE HABITS ONCE *PROTECTED* YOU.', 'YOU\'RE ALLOWED TO *UNLEARN* THEM.'], { size: 42, art: c => {
    rr(c, W / 2 - 90, 470, 180, 40, 14); c.fillStyle = P.teal; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
    person(c, { x: W / 2 - 10, y: 530, h: 140, flip: 1, t, style: ME, pose: { sit: 30, lean: -0.12, armF: [0.5, 0.9], armB: [0.4, 0.9], headTilt: -0.1 }, face: { expr: 'happy', lid: 0.05 }, shadow: false });
  } });
}, sfx: moralSfx(2) });

// ================================================================= the reel
export default {
  ...REEL,
  slug: 'psych3-if-you-say-sorry-for-everything',
  shots,
  cover: 6.2,
  music: tl => lightMusic(tl, 'twist', 'moral', 9.4),
  ambience: tl => [
    { type: 'crowd', from: tl.at('h1').start, to: tl.at('m1').start, gain: 0.35 },
    { type: 'room', from: tl.at('h2').start, to: tl.at('twist').start, gain: 0.35 },
    { type: 'drip', from: tl.at('h3b').start, to: tl.at('m3').start, gain: 0.5 },
    { type: 'night', from: tl.at('twist').start, to: tl.at('sunday').start, gain: 0.45 },
  ],
};
