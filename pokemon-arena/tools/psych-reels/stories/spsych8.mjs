// Psych text-reel #8 "THE 4 WORDS" (landscape 16:9, no voiceover: English text cards + speech bubbles, light piano,
// purposeful SFX; ends on a MORAL card). Script: scripts/psych-text-reels-batch2.md (Reel 8).
// Papa blames teen Aarav for a cracked phone -> little Pihu confesses -> a memory of Papa's own father -> the corridor,
// the knock -> "I WAS WRONG. SORRY." (four floating word boxes light up) -> four lessons -> 20 years later Aarav says
// the same 4 words to his daughter Anya.  Build: node make.mjs --reel=psych8 --watchdog=900
import { W, H, clamp, lerp, seg, ease, rng, mix, rgba, lin, rad, rr, ell, circ, poly, clock } from '../engine.mjs';
import { PAL as P, person, joints, handAt, accent, strokeW, texture, walk } from '../adult.mjs';
import { TF, FLOOR, KID, PAPA, MUMMY, AH, pop, headAt, tears, card, bubble, room, STAND, CROSS, KNEEL, OPEN, HUG, SEAT, moralCard, moralSfx, lightMusic, shotList, REEL } from '../textkit.mjs';

// ---------------------------------------------------------------- cast
const TEEN = { ...KID, headScale: 1.18, top: '#f3e9d2', jacket: '#2a9d8f', neckline: false };
const TH = 245;
const PIHU = { skin: '#c68a62', hair: '#221d27', hairStyle: 'long', top: '#f8a194', kurta: true, pants: '#f3e9d2', shoes: '#c24e40', sole: '#8d99ae', headScale: 1.5, browW: 0.034 };
const PH = 140;
const ANYA = { ...PIHU, top: '#69c6b8', shoes: '#2a9d8f', headScale: 1.55 };
const DADAJI = { skin: '#b97f58', hair: '#d9d4d0', hairStyle: 'neat', grey: '#ece8e4', top: '#f3e9d2', kurta: true, pants: '#efe7d6', shoes: '#5a4030', glasses: true, stubble: true };
const YOUNGPAPA = { ...PAPA, headScale: 1.18, stubble: false, top: '#8d99ae' };
const SHARMA = { skin: '#d2a07a', hair: '#2a2228', hairStyle: 'neat', top: '#cc8424', kurta: true, pants: '#efe7d6', shoes: '#4a3a34', stubble: true };
const AUNTY = { skin: '#c99068', hair: '#2a2228', hairStyle: 'bun', top: '#ef6f5e', kurta: true, dupatta: '#f4a940', pants: '#5d4a6a', shoes: '#4a3a34', browW: 0.034 };
const GRANDPA = { ...PAPA, hair: '#d9d4d0', grey: '#ece8e4', glasses: true };
const POINT = { armF: [1.45, 0.15], handF: 'point', armB: [0.1, 0.2] };

// ---------------------------------------------------------------- helpers
const shots = shotList();
// a bubble that pops in at t0 and fades out at t1
const B = (c, t, x, y, text, t0, t1, o = {}) => { if (t < t0) return; bubble(c, x, y, text, pop(t, t0), { ...o, alpha: (o.alpha ?? 1) * (t1 ? 1 - seg(t, t1, t1 + 0.25) : 1) }); };
// camera push-in around (cx, cy)
function cam(c, z, cx = W / 2, cy = 330) { c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy); }
// the four word boxes: lit[i] 0..1 fills box i with its word
const WORDS = ['I', 'WAS', 'WRONG', 'SORRY'];
function boxes(c, x, y, lit, t, o = {}) {
  const s = o.s || 1, bw = 112 * s, bh = 52 * s, gap = 16 * s, x0 = x - (4 * bw + 3 * gap) / 2;
  c.save(); c.globalAlpha *= o.alpha ?? 1;
  for (let i = 0; i < 4; i++) {
    const k = clamp(lit[i] || 0), bx = x0 + i * (bw + gap), fl = o.flicker ? 0.75 + 0.25 * Math.sin(t * 7 + i * 2.1) : 1, by = y + Math.sin(t * 1.6 + i) * 3 * s;
    const e = k > 0 ? 1 + 0.15 * Math.sin(Math.PI * clamp(k * 1.4)) : 1;
    c.save(); c.translate(bx + bw / 2, by + bh / 2); c.scale(e, e);
    if (k > 0) { c.save(); c.shadowColor = rgba(P.amber, 0.8 * k); c.shadowBlur = 26 * s; rr(c, -bw / 2, -bh / 2, bw, bh, 10 * s); c.fillStyle = rgba(P.amber, 0.95 * k); c.fill(); c.restore(); }
    rr(c, -bw / 2, -bh / 2, bw, bh, 10 * s); c.fillStyle = k > 0 ? 'rgba(0,0,0,0)' : 'rgba(8,12,28,0.35)'; c.fill();
    c.lineWidth = 3 * s; c.strokeStyle = rgba(k > 0 ? P.creamL : P.cream, 0.85 * fl); c.setLineDash(k > 0 ? [] : [8 * s, 6 * s]); c.stroke(); c.setLineDash([]);
    c.font = `900 ${26 * s}px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (k > 0) { c.globalAlpha *= clamp(k * 1.5); const fw = c.measureText(WORDS[i]).width; if (fw > bw - 16 * s) c.font = `900 ${26 * s * (bw - 16 * s) / fw}px ${TF}`; c.fillStyle = P.navy; c.fillText(WORDS[i], 0, 1); }
    else { c.fillStyle = rgba(P.cream, 0.5 * fl); c.fillText('_', 0, -4 * s); }
    c.restore();
  }
  c.restore();
}
function table(c, x, w, cold) {
  rr(c, x, FLOOR - 120, w, 16, 4); c.fillStyle = cold ? '#4b5a7a' : '#a8754a'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  c.fillStyle = cold ? '#3a4766' : '#8a5a32'; c.fillRect(x + 14, FLOOR - 104, 12, 104); c.fillRect(x + w - 26, FLOOR - 104, 12, 104);
}
function chair(c, x, flip = 1, cold) { c.save(); c.translate(x, 0); c.scale(flip, 1); c.fillStyle = cold ? '#3a4766' : '#8a5a32'; c.strokeStyle = P.ink; c.lineWidth = 3; rr(c, -34, FLOOR - 180, 12, 130, 4); c.fill(); c.stroke(); rr(c, -36, FLOOR - 84, 70, 12, 4); c.fill(); c.stroke(); c.fillRect(-32, FLOOR - 72, 8, 72); c.fillRect(24, FLOOR - 72, 8, 72); c.restore(); }
function sofa(c, x, w = 220, col = '#5d6880') {
  rr(c, x, FLOOR - 120, w, 70, 18); c.fillStyle = col; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  rr(c, x - 10, FLOOR - 80, w + 20, 60, 14); c.fillStyle = mix(col, '#000000', 0.12); c.fill(); c.stroke();
  c.fillStyle = mix(col, '#000000', 0.3); c.fillRect(x + 6, FLOOR - 20, 12, 20); c.fillRect(x + w - 18, FLOOR - 20, 12, 20);
}
function bed(c, x, w = 300, cold) {
  rr(c, x + w - 20, FLOOR - 190, 26, 190, 6); c.fillStyle = cold ? '#3a4766' : '#8a5a32'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  rr(c, x, FLOOR - 92, w, 40, 8); c.fillStyle = cold ? '#c4cbd7' : '#f3e9d2'; c.fill(); c.stroke();
  rr(c, x, FLOOR - 56, w, 20, 4); c.fillStyle = cold ? '#3a4766' : '#8a5a32'; c.fill(); c.stroke();
  c.fillRect(x + 6, FLOOR - 36, 12, 36); c.fillRect(x + w - 18, FLOOR - 36, 12, 36);
  rr(c, x + w - 80, FLOOR - 110, 56, 24, 10); c.fillStyle = cold ? '#8d99ae' : '#69c6b8'; c.fill(); c.stroke();   // pillow
}
function phoneFlat(c, x, y, rot = 0, cracked = true, s = 1) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  rr(c, -9, -16, 18, 32, 3); c.fillStyle = '#0d1220'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke();
  rr(c, -7, -14, 14, 28, 2); c.fillStyle = '#2a3d63'; c.fill();
  if (cracked) { c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-2, -4); c.lineTo(-7, -12); c.moveTo(-2, -4); c.lineTo(6, -9); c.moveTo(-2, -4); c.lineTo(4, 10); c.moveTo(-2, -4); c.lineTo(-6, 6); c.stroke(); }
  c.restore();
}
function ball(c, x, y, r = 9) { circ(c, x, y, r); c.fillStyle = P.coral; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.beginPath(); c.arc(x, y, r * 0.7, -0.6, 1.2); c.strokeStyle = P.creamL; c.lineWidth = 2; c.stroke(); }
function headphones(c, Pp) { const [hx, hy, hu] = headAt(Pp); c.save(); c.beginPath(); c.arc(hx + 0.05 * hu * (Pp.flip ?? 1), hy + 0.62 * hu, 0.36 * hu, 0.1 * Math.PI, 0.9 * Math.PI); c.lineWidth = 0.09 * hu; c.strokeStyle = '#1a2133'; c.stroke(); c.restore(); }
function frameOnWall(c, x, y, rot) { c.save(); c.translate(x, y); c.rotate(rot); rr(c, -26, -20, 52, 40, 3); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#8a5a32'; c.stroke(); c.fillStyle = '#69c6b8'; poly(c, [[-20, 14], [-4, -6], [6, 6], [12, 0], [20, 14]]); c.fill(); c.restore(); }
// a cold, desaturated "memory" grade (sepia + flicker + film frame)
function memoryGrade(c, t) {
  c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = '#8a6a40'; c.globalAlpha = 0.75; c.fillRect(0, 0, W, H); c.restore();
  c.save(); c.globalAlpha = 0.06 + 0.04 * Math.sin(t * 37); c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.restore();
  c.save(); c.fillStyle = rad(c, W / 2, H / 2, H * 0.3, H * 0.9, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(20,10,0,0.7)']]); c.fillRect(0, 0, W, H); c.restore();
  c.save(); c.strokeStyle = 'rgba(255,240,210,0.12)'; c.lineWidth = 1; const r = rng(Math.floor(t * 12)); for (let i = 0; i < 3; i++) { const x = r() * W; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + (r() - 0.5) * 6, H); c.stroke(); } c.restore();
  c.save(); c.lineWidth = 14; c.strokeStyle = '#120c08'; c.strokeRect(7, 7, W - 14, H - 14); c.restore();
}
function chapter(c, t, text) { card(c, text, W / 2, 50, 28, pop(t, 0.05), { hot: P.amber }); }
function kitchen(c, t) {
  room(c, W, 'warm', t, { winX: 70, frameX: 300 });
  rr(c, 600, FLOOR - 140, 360, 140, 4); c.fillStyle = '#efe7d6'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  rr(c, 592, FLOOR - 150, 376, 14, 4); c.fillStyle = '#5d6880'; c.fill(); c.stroke();
  for (let i = 0; i < 3; i++) { rr(c, 616 + i * 112, FLOOR - 124, 96, 110, 4); c.strokeStyle = 'rgba(19,26,44,0.5)'; c.lineWidth = 2; c.stroke(); }
  rr(c, 640, 120, 280, 90, 6); c.fillStyle = '#e2d3b4'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); for (let i = 1; i < 3; i++) { c.beginPath(); c.moveTo(640 + i * 93, 124); c.lineTo(640 + i * 93, 206); c.stroke(); } for (let i = 0; i < 3; i++) { circ(c, 640 + i * 93 + 80, 190, 4); c.fillStyle = '#8a5a32'; c.fill(); }
}
function laptop(c, x, y, wet = 0) {
  poly(c, [[x - 46, y], [x + 46, y], [x + 54, y + 8], [x - 54, y + 8]]); c.fillStyle = '#8d99ae'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke();
  poly(c, [[x - 42, y], [x - 36, y - 56], [x + 36, y - 56], [x + 42, y]]); c.fillStyle = '#1a2133'; c.fill(); c.stroke();
  poly(c, [[x - 37, y - 4], [x - 32, y - 51], [x + 32, y - 51], [x + 37, y - 4]]); c.fillStyle = '#1d7166'; c.fill(); c.fillStyle = 'rgba(255,255,255,0.45)'; for (let i = 0; i < 3; i++) c.fillRect(x - 26, y - 44 + i * 11, 34 + (i * 13) % 18, 4);
  if (wet > 0) { c.save(); c.globalAlpha = wet; ell(c, x + 6, y + 4, 60 * wet, 7); c.fillStyle = 'rgba(244,169,64,0.8)'; c.fill(); for (let i = 0; i < 4; i++) { ell(c, x - 24 + i * 16, y - 30 + (i % 2) * 12, 4, 6); c.fill(); } c.restore(); }
}

// ================================================================= the shots
// 0 HOOK: four empty boxes over a quiet dinner table
shots.add({ id: 'hook', d: 5.6, tr: 'cut', draw(c, t, S) {
  c.save(); cam(c, 1.02 + 0.04 * S.p);
  room(c, W, 'night', t, { winX: 90, frameX: 760 });
  table(c, 300, 360, true); chair(c, 280, 1, true); chair(c, 680, -1, true);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 480, 160, 10, 300, [[0, 'rgba(255,200,120,0.18)'], [1, 'rgba(255,200,120,0)']]); c.fillRect(0, 0, W, H); c.restore();
  ell(c, 480, 60, 40, 8); c.fillStyle = '#26314f'; c.fill(); c.fillRect(478, 0, 4, 54);   // a pendant lamp
  c.restore();
  boxes(c, W / 2, 240, [0, 0, 0, 0], t, { flicker: true });
  card(c, 'MOST KIDS NEVER HEARD THESE *4 WORDS…*', W / 2, 62, 36, pop(t, 0, 0.2), { hot: P.amber });
  card(c, '…FROM THEIR *PARENTS.*', W / 2, 492, 36, pop(t, 2.8), { hot: P.amber });
}, sfx: [[0, 'piano', { notes: [72, 79], gap: 0.25, gain: 0.8 }], [0.4, 'hum', { dur: 5, gain: 0.02 }], [2.8, 'pop', { f: 260, gain: 0.12 }]] });

// 1 THE CRACKED PHONE
shots.add({ id: 'phone', d: 13.8, tr: 'fade', trd: 0.6, draw(c, t, S) {
  c.save(); cam(c, 1.0 + 0.03 * S.p);
  room(c, W, 'warm', t, { door: 880, winX: 60, frameX: 470 });
  // Pihu hiding behind the sofa (left), the table (centre)
  const peek = 0.5 + 0.5 * Math.sin(t * 1.3);
  person(c, { x: 110, y: FLOOR - 10 + (t > 2 ? 0 : 20), h: PH, flip: 1, t, style: PIHU, pose: { armF: [-0.4, 0.3], armB: [-0.5, 0.3] }, face: { expr: t > 2 ? 'surprised' : 'neutral', look: [0.8, 0] } });
  ball(c, 92, FLOOR - 60, 9);
  sofa(c, 30, 200, '#5d6880');
  table(c, 330, 280, false);
  // Papa: walks in, finds the phone, holds it up; later holds his hand out
  const pin = ease.out(seg(t, 0, 1.0)), px = lerp(860, 650, pin);
  const holding = t > 1.4 && t < 11.2, handOut = t > 11.2;
  const papa = { x: px, y: FLOOR, h: AH, flip: -1, t, style: PAPA, pose: pin < 1 ? walk(t * 9, 0.8) : handOut ? { armF: [1.45, -0.1], armB: [0.1, 0.2] } : t > 9.2 && t < 11.2 ? POINT : holding ? { armF: [1.9, 0.5], armB: [0.1, 0.2] } : STAND, face: { expr: holding || handOut ? 'annoyed' : 'tired', talk: [[2.0, 3.6], [5.4, 7.0], [9.4, 10.8], [11.4, 13.0]].some(([a, b]) => t > a && t < b) ? 1 : 0, look: [0, 0.2] } };
  // the teen walks in from the left at 4.6
  const tin = ease.out(seg(t, 4.4, 5.4)), tx = lerp(-60, 400, tin);
  const teen = { x: tx, y: FLOOR, h: TH, flip: 1, t, style: TEEN, pose: tin < 1 ? walk(t * 10, 0.8) : t > 12.0 ? { armF: [1.4, 0.0], armB: [0, 0.1] } : t > 7.4 && t < 9.2 ? { armF: [1.1, 0.4], armB: [0.9, 0.4], shrug: 0.8 } : STAND, face: { expr: t > 9.4 ? 'annoyed' : t > 5.4 ? 'surprised' : 'neutral', talk: t > 7.4 && t < 8.8 ? 1 : 0, look: [0.4, 0] } };
  if (t >= 4.4) { person(c, teen); headphones(c, teen); }
  person(c, papa);
  if (t < 1.4) phoneFlat(c, 470, FLOOR - 124, 1.4, true, 1);
  else if (holding) { const [hx, hy] = handAt(papa); phoneFlat(c, hx - 4, hy - 14, 0, true, 1.3); }
  else { const [hx, hy] = handAt(papa); phoneFlat(c, hx - 4, hy - 6, 1.4, true, 1); }
  // the teen's own phone: in his hand, then into Papa's palm
  if (t > 12.0) { const k = ease.inOut(seg(t, 12.3, 12.7)), [ax, ay] = handAt(teen), [bx, by] = handAt(papa); phoneFlat(c, lerp(ax + 8, bx - 14, k), lerp(ay - 6, by - 6, k), 1.4, false, 1); }
  c.restore();
  B(c, t, 690, 110, 'WHO BROKE MY *PHONE?!*', 2.0, 5.2, { to: [645, 195], hot: P.coralD, size: 24 });
  B(c, t, 690, 110, 'AARAV! *AGAIN?!*', 5.4, 7.2, { to: [645, 195], hot: P.coralD, size: 24 });
  B(c, t, 360, 140, 'PAPA, IT WASN\'T *ME—*', 7.4, 9.2, { to: [395, 230], hot: P.tealD });
  B(c, t, 690, 110, 'DON\'T *LIE* TO ME!', 9.4, 11.2, { to: [645, 195], hot: P.coralD, size: 24 });
  B(c, t, 690, 110, 'NO PHONE FOR A *MONTH.*', 11.4, 0, { to: [645, 195], hot: P.coralD, size: 24 });
  if (t > 2 && t < 5) accent(c, 'sweat', 128, FLOOR - 160, 10, t, { k: seg(t, 2.1, 2.4) });
}, sfx: [[0.05, 'door', {}], [0.2, 'steps', { n: 3, gain: 0.2, gap: 0.35 }], [2.0, 'hit', { gain: 0.35 }], [4.5, 'steps', { n: 3, gain: 0.18, gap: 0.3 }], [5.4, 'hit', { gain: 0.3 }], [9.4, 'impact', { gain: 0.4 }], [12.6, 'tap', { gain: 0.5 }]] });

// 2 THE SLAM
shots.add({ id: 'slam', d: 2.4, tr: 'cut', draw(c, t, S) {
  const shk = t > 0.9 && t < 1.3 ? Math.sin(t * 90) * 4 : 0;
  c.save(); c.translate(shk, 0); cam(c, 1.03);
  room(c, W, 'warm', t, { door: 600, winX: 80, frameX: 240 });
  const k = ease.in(seg(t, 0, 0.85)), tx = lerp(380, 600, k);
  if (t < 0.9) person(c, { x: tx, y: FLOOR, h: TH, flip: 1, t, style: TEEN, pose: walk(t * 13, 1), face: { expr: 'annoyed' } });
  // the door swinging shut
  const shut = ease.in(seg(t, 0.55, 0.9));
  c.save(); c.translate(542, 0); c.scale(lerp(0.15, 1, shut), 1); rr(c, 0, 200, 116, FLOOR - 200, 3); c.fillStyle = '#b58350'; c.fill(); c.lineWidth = 4; c.strokeStyle = P.ink; c.stroke(); circ(c, 96, 350, 6); c.fillStyle = P.amber; c.fill(); c.restore();
  frameOnWall(c, 760, 180, t > 0.95 ? 0.22 + Math.sin((t - 0.95) * 14) * 0.18 * Math.exp(-(t - 0.95) * 3) : 0);
  if (t > 0.9 && t < 1.4) accent(c, 'pop', 600, 230, 40, t, { col: P.creamL, n: 5 });
  c.restore();
  card(c, '*SLAM.*', W / 2, 62, 34, pop(t, 0.9, 0.12), { hot: P.coral });
}, sfx: [[0.1, 'run', { n: 3, gain: 0.2 }], [0.9, 'thud', { gain: 1.0 }], [0.92, 'slap', { gain: 0.6 }]] });

// 3 THE DIARY
shots.add({ id: 'diary', d: 3.8, tr: 'fade', trd: 0.3, draw(c, t, S) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#3a4766'], [1, '#232c45']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, 1.0 + 0.05 * S.p, 480, 290);
  // an open notebook on a desk, a hand writing
  rr(c, 210, 110, 540, 360, 10); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 4; c.strokeStyle = P.ink; c.stroke();
  c.beginPath(); c.moveTo(480, 110); c.lineTo(480, 470); c.strokeStyle = 'rgba(19,26,44,0.3)'; c.lineWidth = 3; c.stroke();
  c.strokeStyle = 'rgba(42,61,99,0.18)'; c.lineWidth = 2; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(230, 160 + i * 34); c.lineTo(730, 160 + i * 34); c.stroke(); }
  const msg = 'HE NEVER LISTENS.', n = Math.floor(msg.length * seg(t, 0.4, 2.2));
  c.save(); c.font = `italic 800 40px ${TF}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = P.coralD; c.translate(260, 280); c.rotate(-0.04); c.fillText(msg.slice(0, n), 0, 0);
  const tw = c.measureText(msg.slice(0, n)).width;
  if (t > 2.4) { const p = seg(t, 2.4, 2.9); c.beginPath(); c.moveTo(0, 30); c.lineTo(tw * p, 30 + Math.sin(p * 6) * 2); c.strokeStyle = P.coralD; c.lineWidth = 4; c.stroke(); }
  c.restore();
  // the pen
  const [px, py] = [260 + Math.min(1, n / msg.length) * 420, 275 + Math.sin(t * 30) * 3];
  c.save(); c.translate(px + 10, py - 10); c.rotate(-0.8); rr(c, -6, -70, 12, 80, 4); c.fillStyle = P.teal; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); poly(c, [[-6, 10], [6, 10], [0, 22]]); c.fillStyle = '#efe7d6'; c.fill(); c.stroke(); c.restore();
  c.restore();
}, sfx: [[0.4, 'scribble', { n: 18, gain: 0.12 }]] });

// 4 DINNER: Pihu confesses
shots.add({ id: 'dinner', d: 7.6, tr: 'fade', trd: 0.6, draw(c, t, S) {
  c.save(); cam(c, 1.0 + 0.06 * ease.inOut(seg(t, 4.6, 8)), 560, 300);
  room(c, W, 'night', t, { winX: 70, frameX: 250 });
  clock(c, 820, 130, 34, t, 1, '#f3e9d2', '#5d6880');
  chair(c, 520, 1, true); chair(c, 760, -1, true);   // Papa's chair, Aarav's empty chair
  person(c, { x: 540, y: FLOOR, h: AH, flip: 1, t, style: PAPA, pose: t < 3.6 ? { ...SEAT, armF: [1.3 + 0.35 * Math.max(0, Math.sin(t * 2.6)), 0.6 + 0.9 * Math.max(0, Math.sin(t * 2.6))], armB: [1.1, 0.4] } : { ...SEAT, armF: [1.3, 0.5], armB: [1.1, 0.4] }, face: { expr: t > 3.6 ? (t > 6.4 ? 'sad' : 'surprised') : 'tired', look: t > 6.4 ? [1, 0.2] : t > 3.6 ? [-0.8, 0.4] : [0.4, 0.5] } });
  table(c, 560, 220, true);
  ell(c, 610, FLOOR - 124, 30, 7); c.fillStyle = '#e8eef8'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke();
  ell(c, 730, FLOOR - 124, 30, 7); c.fillStyle = '#e8eef8'; c.fill(); c.stroke();   // Aarav's untouched plate
  // Pihu tiptoes in with the ball
  const k = ease.out(seg(t, 1.8, 3.2)), kx = lerp(250, 420, k);
  if (t > 1.8) { const pi = { x: kx, y: FLOOR, h: PH, flip: 1, t, style: PIHU, pose: k < 1 ? walk(t * 8, 0.5) : { armF: [1.1, 0.6], armB: [0.2, 0.2], headTilt: 0.15 }, face: { expr: 'sad', talk: t > 3.6 && t < 6.2 ? 0.8 : 0, look: [0.5, -0.5] } }; person(c, pi); const [hx, hy] = handAt(pi); ball(c, hx + 6, hy - 4, 8); if (t > 3.4) tears(c, pi, t, 0.8); }
  if (t > 6.4) accent(c, 'dots', 610, 210, 12, t, { col: P.creamL });
  c.restore();
  B(c, t, 300, 150, 'PAPA… THE BALL HIT IT. IT WAS *ME.* SORRY.', 3.6, 6.6, { to: [415, 330], hot: P.coralD, max: 330 });
}, sfx: [[0, 'tick', { n: 8, gap: 1, gain: 0.18 }], [1.9, 'steps', { n: 3, gain: 0.08, gap: 0.4 }], [3.6, 'pop', { f: 220, gain: 0.08 }], [6.6, 'metal', { gain: 0.06, len: 0.6 }]] });

// 5 THE MEMORY: Papa's own father
shots.add({ id: 'memory', d: 6.0, tr: 'flash', trd: 0.4, draw(c, t, S) {
  c.save(); cam(c, 1.02 + 0.03 * S.p);
  room(c, W, 'warm', t, { winX: 620, frameX: 300, door: 120 });
  person(c, { x: 560, y: FLOOR, h: AH * 1.02, flip: -1, t, style: DADAJI, pose: t > 0.6 && t < 2.6 ? { armF: [1.5 + Math.sin(t * 10) * 0.05, 0.12], handF: 'point', armB: [0.1, 0.2] } : CROSS, face: { expr: 'annoyed', talk: t > 0.6 && t < 2.2 ? 1 : 0, look: [0, 0.6] } });
  person(c, { x: 380, y: FLOOR, h: TH, flip: 1, t, style: YOUNGPAPA, pose: { armF: [0.1, 0.1], armB: [0, 0.1], shrug: 1, headTilt: 0.25, headY: 1.5 }, face: { expr: 'hurt', look: [0.3, 1] } });
  c.restore();
  memoryGrade(c, t);
  B(c, t, 600, 120, 'DON\'T ANSWER *BACK!*', 0.6, 0, { to: [560, 200], hot: P.coralD, size: 24 });
  card(c, 'HIS OWN FATHER NEVER SAID IT *EITHER.*', W / 2, 470, 32, pop(t, 2.6), { hot: P.amberL });
  c.save(); c.globalAlpha = 0.7 * pop(t, 0.2); c.font = `800 14px ${TF}`; c.textAlign = 'right'; c.fillStyle = P.creamL; c.fillText('PAPA, AGE 14', W - 30, 34); c.restore();
}, sfx: [[0, 'glitch', {}], [0.1, 'hum', { dur: 5.6, gain: 0.03 }], [0.6, 'hit', { gain: 0.3 }]] });

// 6 THE CORRIDOR
shots.add({ id: 'corridor', d: 7.6, tr: 'flash', trd: 0.4, draw(c, t, S) {
  c.save(); cam(c, 1.02 + 0.06 * ease.inOut(S.p), 520, 320);
  room(c, W, 'night', t, { door: 560, winX: 90, frameX: 800 });
  // light under the door
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,200,120,0.5)'; c.fillRect(504, FLOOR - 6, 112, 6); c.fillStyle = rad(c, 560, FLOOR, 4, 120, [[0, 'rgba(255,200,120,0.25)'], [1, 'rgba(255,200,120,0)']]); c.fillRect(380, FLOOR - 120, 360, 200); c.restore();
  // the hand: up... down... up... knock
  const up = t < 1.2 ? seg(t, 0.3, 1.2) : t < 2.2 ? 1 - seg(t, 1.6, 2.2) : seg(t, 3.0, 3.8);
  const knock = t > 4.6 && t < 5.2 ? Math.max(0, Math.sin((t - 4.6) * Math.PI * 2 / 0.3)) * 0.25 : 0;
  person(c, { x: 462, y: FLOOR, h: AH, flip: 1, t, style: PAPA, pose: { armF: [lerp(0.1, 1.75, up) + knock, lerp(0.15, 1.05, up)], handF: up > 0.6 ? 'fist' : 'open', armB: [0.05, 0.15] }, face: { expr: t < 4.4 ? 'sad' : 'tired', look: [0.6, 0] } });
  c.restore();
  card(c, 'THE HARDEST 3 STEPS OF HIS *LIFE.*', W / 2, 62, 34, pop(t, 1.9), { hot: P.amber, alpha: 1 - seg(t, 4.3, 4.6) });
  if (t > 4.6 && t < 5.6) { c.save(); c.globalAlpha = 1 - seg(t, 5.3, 5.6); c.font = `900 26px ${TF}`; c.textAlign = 'center'; c.fillStyle = P.creamL; c.strokeStyle = P.ink; c.lineWidth = 6; c.strokeText('KNOCK  KNOCK', 640, 250); c.fillText('KNOCK  KNOCK', 640, 250); c.restore(); }
  B(c, t, 700, 150, '*WHAT?*', 5.8, 0, { to: [600, 260], hot: P.coralD, size: 24, alpha: 0.9, bg: '#dfcfae' });
}, sfx: [[0.2, 'heartbeat', { n: 4, gap: 0.9, gain: 0.35 }], [4.6, 'knock', { gain: 0.8 }], [4.9, 'knock', { gain: 0.8 }]] });

// 7 THE APOLOGY: "I WAS WRONG. SORRY."
shots.add({ id: 'apology', d: 13.8, tr: 'fade', trd: 0.5, draw(c, t, S) {
  c.save(); cam(c, 1.02 + 0.05 * ease.inOut(seg(t, 0, 7)) - 0.04 * ease.inOut(seg(t, 9, 14)), 520, 330);
  room(c, W, 'night', t, { winX: 760, frameX: 160 });
  const warm = ease.inOut(seg(t, 8.6, 11));
  bed(c, 330, 380, true);
  const turn = t > 5.0, lean = ease.inOut(seg(t, 8.8, 9.6));
  // Papa sits on the edge (left), Aarav sits on the right facing the wall, then turns, then leans on him
  const pX = 440;
  person(c, { x: pX, y: FLOOR, h: AH, flip: 1, t, style: PAPA, pose: lean > 0 ? { sit: 27, armF: [1.35, 0.9], armB: [1.0, 0.5], lean: 0.05 } : { sit: 27, armF: [1.0, 0.8], armB: [0.9, 0.8], headTilt: t < 2.2 ? 0.2 : 0 }, face: { expr: lean > 0 ? 'happy' : t > 2.2 ? 'sad' : 'tired', lid: lean > 0.5 ? 0.35 : undefined, talk: [[2.4, 3.6], [4.6, 5.3], [6.6, 8.4]].some(([a, b]) => t > a && t < b) ? 1 : 0, look: [0.8, 0] } });
  const aX = lerp(620, 540, lean);
  const aar = { x: aX, y: FLOOR, h: TH, flip: turn ? -1 : 1, t, style: TEEN, pose: lean > 0 ? { sit: 27, armF: [0.9, 0.6], armB: [0.8, 0.6], lean: 0.18, headTilt: 0.25 } : { sit: 27, armF: [0.9, 1.0], armB: [0.8, 1.0], headTilt: turn ? 0 : 0.15 }, face: { expr: lean > 0 ? 'sad' : turn ? (t > 6.6 ? 'sad' : 'surprised') : 'annoyed', lid: lean > 0.5 ? 0.3 : undefined, look: turn ? [0.8, 0] : [0.5, 0.3] } };
  person(c, aar);
  if (t > 7.4) { const k = ease.out(seg(t, 7.4, 7.9)); phoneFlat(c, lerp(470, 600, k), FLOOR - 96, 1.5, false, 1.1); }
  if (t > 6.6 && t < 9) tears(c, aar, t, 0.5 * seg(t, 6.6, 7.2));
  c.restore();
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = warm; c.fillStyle = rad(c, 500, 300, 20, 480, [[0, 'rgba(255,190,110,0.32)'], [1, 'rgba(255,190,110,0)']]); c.fillRect(0, 0, W, H); c.restore();
  boxes(c, W / 2, 70, [seg(t, 2.4, 2.7), seg(t, 2.7, 3.0), seg(t, 3.0, 3.3), seg(t, 4.6, 4.9)], t, { s: 0.85, alpha: 1 - seg(t, 10.6, 11.0) });
  B(c, t, 300, 190, 'I WAS *WRONG.*', 2.4, 4.4, { to: [430, 300], hot: P.tealD, size: 26 });
  B(c, t, 300, 190, '*SORRY.*', 4.6, 6.4, { to: [430, 300], hot: P.tealD, size: 28 });
  B(c, t, 290, 190, 'I SHOULD HAVE *LISTENED.*', 6.6, 9.0, { to: [430, 300], hot: P.tealD });
  card(c, '4 WORDS. 30 SECONDS. A CHILDHOOD *CHANGED.*', W / 2, 66, 30, pop(t, 11.0, 0.4), { hot: P.amber });
}, sfx: [[0.1, 'creak', { dur: 0.8, gain: 0.25 }], [2.4, 'bell', { f: 660, gain: 0.5 }], [2.7, 'bell', { f: 784, gain: 0.5 }], [3.0, 'bell', { f: 880, gain: 0.5 }], [4.6, 'bell', { f: 1047, gain: 0.7 }], [7.5, 'tap', { gain: 0.3 }], [11.0, 'piano', { notes: [72, 76, 79], gap: 0.12, gain: 0.6 }]] });

// 8 STRIP TITLE
shots.add({ id: 'strip', d: 2.6, tr: 'fade', trd: 0.5, draw(c, t, S) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, P.navyM], [1, P.navyD]]); c.fillRect(0, 0, W, H);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, W / 2, H / 2, 10, 400, [[0, rgba(P.amber, 0.16)], [1, rgba(P.amber, 0)]]); c.fillRect(0, 0, W, H); c.restore();
  card(c, 'EMOTIONALLY MATURE PARENTS *ALSO…*', W / 2, H / 2, 40, pop(t, 0.2, 0.35), { band: false, hot: P.amber });
  for (let i = 0; i < 4; i++) { const k = pop(t, 0.8 + i * 0.25, 0.3); circ(c, W / 2 - 75 + i * 50, H / 2 + 60, 9 * k); c.fillStyle = i % 2 ? P.teal : P.amber; c.fill(); }
  texture(c, t, 0.4);
}, sfx: [[0.2, 'whoosh', { dur: 0.5, gain: 0.25 }], [0.8, 'pop', { f: 300, gain: 0.1 }], [1.05, 'pop', { f: 360, gain: 0.1 }], [1.3, 'pop', { f: 420, gain: 0.1 }], [1.55, 'pop', { f: 480, gain: 0.1 }]] });

// 9 LESSON 1: LISTEN BEFORE THEY JUDGE
shots.add({ id: 'listen', d: 10.0, tr: 'brush', trd: 0.6, draw(c, t, S) {
  c.save(); cam(c, 1.0 + 0.03 * S.p);
  room(c, W, 'night', t, { door: 140, winX: 700, frameX: 470 });
  c.save(); c.translate(400, 150); c.font = `900 18px ${TF}`; rr(c, -46, -18, 92, 36, 6); c.fillStyle = '#0b1428'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); c.fillStyle = P.coral; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('11:40 PM', 0, 1); c.restore();
  sofa(c, 600, 240, '#46567a');
  const tin = ease.out(seg(t, 0.2, 1.4)), tx = lerp(140, 300, tin);
  person(c, { x: tx, y: FLOOR, h: TH, flip: 1, t, style: TEEN, pose: tin < 1 ? { ...walk(t * 7, 0.4), lean: 0.08 } : t > 4.6 && t < 7.6 ? { armF: [1.1, 0.5], armB: [0.8, 0.5] } : STAND, face: { expr: t > 7.8 ? 'happy' : 'surprised', talk: t > 4.6 && t < 7.4 ? 1 : 0, look: [0.6, 0] } });
  const stand = t > 1.0, stop = t > 2.0;
  person(c, { x: 620, y: FLOOR, h: AH, flip: -1, t, style: PAPA, pose: !stand ? { sit: 27, armF: [1.0, 0.8], armB: [0.9, 0.8] } : !stop ? POINT : t > 7.8 ? { armF: [1.2, 0.3], armB: [0.1, 0.2] } : STAND, face: { expr: !stop ? 'annoyed' : t > 7.8 ? 'happy' : 'neutral', talk: (t > 2.4 && t < 3.6) || (t > 7.8 && t < 9.2) ? 1 : 0, look: [0, 0.2] } });
  c.restore();
  chapter(c, t, '1. LISTEN BEFORE THEY *JUDGE.*');
  if (t > 1.2 && t < 2.2) { c.save(); c.globalAlpha = 1 - seg(t, 1.9, 2.2); bubble(c, 660, 140, 'WHERE WERE—', 1, { to: [630, 200], hot: P.coralD }); c.restore(); }
  B(c, t, 660, 140, 'WHAT *HAPPENED?*', 2.4, 4.4, { to: [630, 200], hot: P.tealD });
  B(c, t, 300, 150, 'KABIR\'S BIKE BROKE DOWN. I STAYED WITH HIM.', 4.6, 7.6, { to: [310, 230], hot: P.tealD, max: 330 });
  B(c, t, 660, 140, 'GOOD. YOU *HELPED* HIM.', 7.8, 0, { to: [630, 200], hot: P.tealD });
}, sfx: [[0.1, 'door', {}], [1.1, 'hit', { gain: 0.25 }], [2.4, 'chime', { gain: 0.5, notes: [76, 79] }], [7.8, 'chime', { gain: 0.6 }]] });

// 10 LESSON 2: NEVER COMPARE
shots.add({ id: 'compare', d: 9.0, tr: 'brush', trd: 0.6, draw(c, t, S) {
  c.save(); cam(c, 1.0 + 0.03 * S.p);
  room(c, W, 'warm', t, { winX: 60, frameX: 480 });
  // string lights
  for (let i = 0; i < 18; i++) { const x = 20 + i * 54, y = 96 + Math.sin(i * 0.9) * 10; circ(c, x, y, 5); c.fillStyle = [P.amber, P.coral, P.teal][i % 3]; c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4 + i); c.fill(); c.globalAlpha = 1; }
  person(c, { x: 200, y: FLOOR, h: AH, flip: 1, t, style: SHARMA, pose: t > 1.6 && t < 4 ? { armF: [0.3, 0.4], armB: [2.5, 0.2] } : STAND, face: { expr: 'smug', talk: t > 1.6 && t < 3.6 ? 1 : 0 } });
  person(c, { x: 640, y: FLOOR, h: TH, flip: -1, t, style: TEEN, pose: STAND, face: { expr: t > 4.2 ? 'happy' : 'lonely', look: [0, 0.4] } });
  person(c, { x: 720, y: FLOOR, h: AH, flip: -1, t, style: PAPA, pose: { armF: [0.9, 0.7], armB: [0.1, 0.2] }, face: { expr: t > 4.2 ? 'confident' : 'neutral', talk: t > 4.2 && t < 6.2 ? 1 : 0 } });
  table(c, 300, 360, false);
  for (let i = 0; i < 4; i++) { ell(c, 350 + i * 85, FLOOR - 124, 26, 6); c.fillStyle = '#e8eef8'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); circ(c, 350 + i * 85, FLOOR - 130, 10); c.fillStyle = [P.amber, P.coral, '#d9a05a', P.tealL][i]; c.fill(); }
  // the robot rolls across the table
  if (t > 5.6) { const rx = lerp(660, 380, ease.inOut(seg(t, 5.6, 8.4))), wob = Math.sin(t * 20) * 1.5; c.save(); c.translate(rx, FLOOR - 120 + wob * 0.3);
    rr(c, -16, -30, 32, 24, 4); c.fillStyle = P.greyL; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); rr(c, -12, -50, 24, 18, 4); c.fill(); c.stroke();
    circ(c, -5, -41, 3); c.fillStyle = P.teal; c.fill(); circ(c, 5, -41, 3); c.fill(); c.beginPath(); c.moveTo(0, -50); c.lineTo(0, -58); c.stroke(); circ(c, 0, -60, 3); c.fillStyle = Math.sin(t * 10) > 0 ? P.coral : P.amber; c.fill();
    circ(c, -10, -4, 5); c.fillStyle = '#2a3348'; c.fill(); circ(c, 10, -4, 5); c.fill(); c.restore(); }
  c.restore();
  chapter(c, t, '2. NEVER SAY "*SHARMA JI KA BETA.*"');
  B(c, t, 250, 150, 'MY SON GOT *98%!*', 1.6, 4.0, { to: [230, 200], hot: P.coralD, size: 24 });
  B(c, t, 640, 150, 'MINE GOT 81. AND HE BUILT A *ROBOT.*', 4.2, 0, { to: [720, 200], hot: P.tealD, max: 330 });
  if (t > 8.4) accent(c, 'sparkle', 380, FLOOR - 190, 10, t, { col: P.amberL });
}, sfx: [[1.6, 'pop', { f: 240, gain: 0.1 }], [4.2, 'chime', { gain: 0.5 }], [5.8, 'tick', { n: 6, gap: 0.4, gain: 0.12 }], [6.0, 'notif', { root: 88, gain: 0.6 }], [8.4, 'sparkle', { gain: 0.5 }]] });

// 11 LESSON 3: RESPECT A CHILD'S "NO"
shots.add({ id: 'no', d: 8.0, tr: 'brush', trd: 0.6, draw(c, t, S) {
  c.save(); cam(c, 1.0 + 0.03 * S.p);
  room(c, W, 'warm', t, { winX: 700, frameX: 420, door: 120 });
  person(c, { x: 260, y: FLOOR, h: AH * 0.98, flip: 1, t, style: AUNTY, pose: t > 1.2 && t < 4.4 ? { ...OPEN, lean: 0.1 } : STAND, face: { expr: t > 4.4 ? 'neutral' : 'happy', talk: t > 1.4 && t < 3.2 ? 1 : 0 } });
  const hide = ease.inOut(seg(t, 2.8, 3.6));
  person(c, { x: lerp(470, 640, hide), y: FLOOR, h: PH, flip: hide > 0.5 ? 1 : -1, t, style: PIHU, pose: hide > 0 && hide < 1 ? walk(t * 9, 0.6) : { armF: [0.2, 0.3], armB: [0.1, 0.3] }, face: { expr: t > 2.0 ? 'surprised' : 'neutral', look: [-0.4, -0.4] } });
  person(c, { x: 680, y: FLOOR, h: AH * 0.95, flip: -1, t, style: MUMMY, pose: t > 3.6 ? { armF: [0.8, 0.6], armB: [0.1, 0.3] } : STAND, face: { expr: 'happy', talk: t > 4.0 && t < 6.0 ? 1 : 0 } });
  c.restore();
  chapter(c, t, '3. RESPECT A CHILD\'S "*NO.*"');
  B(c, t, 290, 150, 'COME, HUG *AUNTY!*', 1.4, 3.8, { to: [270, 200], hot: P.coralD, size: 24 });
  B(c, t, 690, 140, 'IT\'S OKAY. SHE DOESN\'T *HAVE* TO.', 4.0, 0, { to: [680, 205], hot: P.tealD, max: 320 });
}, sfx: [[1.4, 'pop', { f: 280, gain: 0.1 }], [2.9, 'run', { n: 3, gain: 0.12 }], [4.0, 'chime', { gain: 0.5 }]] });

// 12 LESSON 4: LOVE WITHOUT CONDITIONS
shots.add({ id: 'love', d: 8.4, tr: 'brush', trd: 0.6, draw(c, t, S) {
  c.save(); cam(c, 1.0 + 0.04 * S.p);
  room(c, W, 'warm', t, { winX: 60, frameX: 470, door: 860 });
  table(c, 300, 300, false);
  // the report card: 54%
  c.save(); c.translate(450, FLOOR - 128); c.rotate(-0.1); rr(c, -34, -10, 68, 14, 2); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.restore();
  const hug = t > 3.0;
  const ax = hug ? 520 : 400, px = hug ? 600 : 680;
  person(c, { x: ax, y: FLOOR, h: TH, flip: 1, t, style: TEEN, pose: hug ? { armF: [1.2, 0.8], armB: [1.1, 0.8] } : { shrug: 1.2, armF: [0.3, 0.3], armB: [0.2, 0.3], headTilt: 0.2 }, face: { expr: hug ? 'sad' : 'hurt', lid: hug ? 0.3 : undefined, look: [0.3, 0.7] } });
  person(c, { x: px, y: FLOOR, h: AH, flip: -1, t, style: PAPA, pose: hug ? { armF: [0.75, 0.75], armB: [0.65, 0.8], lean: 0.25 } : { armF: [1.2, 0.2], armB: [0.1, 0.2] }, face: { expr: hug ? 'happy' : 'neutral', lid: hug ? 0.4 : undefined, talk: t > 3.4 && t < 5.4 ? 1 : 0 } });
  if (!hug) { c.save(); c.translate(lerp(640, 560, seg(t, 0.6, 1.6)), lerp(250, 280, seg(t, 0.6, 1.6))); c.rotate(0.1); rr(c, -26, -34, 52, 68, 3); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.font = `900 18px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.coralD; c.fillText('54%', 0, 8); c.fillStyle = 'rgba(20,33,61,0.35)'; for (let i = 0; i < 3; i++) c.fillRect(-16, -26 + i * 7, 32, 3); c.restore(); }
  c.restore();
  chapter(c, t, '4. LOVE WITHOUT *CONDITIONS.*');
  B(c, t, 690, 130, 'MARKS ARE A NUMBER. YOU\'RE MY *SON.*', 3.4, 0, { to: [610, 210], hot: P.tealD, max: 330 });
}, sfx: [[0.6, 'paper', { n: 8, gain: 0.2 }], [1.8, 'heartbeat', { n: 2, gap: 0.6, gain: 0.3 }], [3.2, 'chime', { gain: 0.7, notes: [72, 76, 79, 84] }]] });

// 13 TWENTY YEARS LATER
shots.add({ id: 'later', d: 12.0, tr: 'brush', trd: 0.7, draw(c, t, S) {
  c.save(); cam(c, 1.02 + 0.05 * ease.inOut(seg(t, 2.8, 6)) - 0.06 * ease.inOut(seg(t, 7.6, 12)), 480, 320);
  kitchen(c, t);
  table(c, 250, 320, false);
  const wet = seg(t, 1.6, 2.0);
  laptop(c, 400, FLOOR - 120, wet);
  // the juice glass tipping
  if (t < 2.0) { c.save(); c.translate(lerp(470, 440, seg(t, 1.3, 1.7)), FLOOR - 136); c.rotate(lerp(0, -1.6, seg(t, 1.3, 1.8))); poly(c, [[-9, -14], [9, -14], [7, 12], [-7, 12]]); c.fillStyle = 'rgba(220,240,255,0.55)'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.fillStyle = 'rgba(244,169,64,0.9)'; c.fillRect(-7, -4, 13, 14); c.restore(); }
  const snap = t > 2.4 && t < 4.4, kneel = t > 5.2, hug = t > 7.0;
  person(c, { x: hug ? 560 : 610, y: FLOOR, h: AH * 1.03, flip: -1, t, style: undefined, pose: kneel ? (hug ? { ...KNEEL, armF: [0.95, 0.6], armB: [0.85, 0.65], lean: 0.3 } : { ...KNEEL, armF: [1.2, 0.4], armB: [1.0, 0.3] }) : snap ? POINT : STAND, face: { expr: hug ? 'happy' : kneel ? 'sad' : snap ? 'annoyed' : t > 4.4 ? 'hurt' : 'surprised', lid: hug ? 0.35 : undefined, talk: (snap && t < 3.8) || (t > 5.4 && t < 6.8) ? 1 : 0, look: [0, 0.6] } });
  const anya = { x: hug ? 490 : 480, y: FLOOR, h: PH, flip: 1, t, style: ANYA, pose: hug ? { armF: [1.3, 0.9], armB: [1.2, 0.9] } : t > 2.6 ? { shrug: 1.4, armF: [0.5, 1.5], armB: [0.4, 1.6], headTilt: 0.2 } : { armF: [1.3, 0.2], armB: [0.1, 0.2] }, face: { expr: hug ? 'happy' : t > 2.6 ? 'hurt' : 'surprised', lid: hug ? 0.3 : undefined, look: [0.6, -0.5] } };
  person(c, anya);
  if (t > 3 && t < 7) tears(c, anya, t, 0.8 * (1 - seg(t, 6.4, 7)));
  // Grandpa at the kitchen door (right edge), smiling
  if (t > 7.6) person(c, { x: lerp(1000, 880, ease.out(seg(t, 7.6, 8.6))), y: FLOOR, h: AH * 0.97, flip: -1, t, style: GRANDPA, pose: { armF: [0.3, 0.6], armB: [0.1, 0.2], lean: 0.05 }, face: { expr: 'happy', lid: 0.45 } });
  c.restore();
  card(c, '*20 YEARS LATER*', W / 2, 60, 36, pop(t, 0.15) * (1 - seg(t, 2.2, 2.5)), { hot: P.amber });
  B(c, t, 420, 140, 'ANYA! HOW MANY *TIMES—*', 2.4, 4.4, { to: [590, 205], hot: P.coralD, size: 24, max: 340 });
  boxes(c, 485, 110, [seg(t, 5.4, 5.6), seg(t, 5.6, 5.8), seg(t, 5.8, 6.0), seg(t, 6.0, 6.2)], t, { s: 0.6, alpha: seg(t, 4.4, 5.0) * (1 - seg(t, 7.8, 8.2)), flicker: t < 5.4 });
  B(c, t, 760, 220, 'I WAS *WRONG.* SORRY.', 5.4, 7.6, { to: [630, 290], hot: P.tealD, size: 24 });
  card(c, 'HE LEARNED THOSE 4 WORDS FROM HIS *FATHER.*', W / 2, 62, 30, pop(t, 8.4, 0.4), { hot: P.amber });
}, sfx: [[0.1, 'whoosh', { dur: 0.6, gain: 0.3 }], [1.6, 'splash', { gain: 0.5 }], [2.4, 'hit', { gain: 0.35 }], [5.4, 'bell', { f: 660, gain: 0.4 }], [5.6, 'bell', { f: 784, gain: 0.4 }], [5.8, 'bell', { f: 880, gain: 0.4 }], [6.0, 'bell', { f: 1047, gain: 0.6 }], [8.4, 'piano', { notes: [72, 76, 79], gap: 0.12, gain: 0.7 }]] });

// 14 THE MORAL
shots.add({ id: 'moral', d: 7.2, tr: 'fade', trd: 0.8, draw(c, t, S) {
  moralCard(c, t, S.dur, ['SAYING SORRY TO A CHILD', 'ISN\'T *WEAKNESS.*', 'IT TEACHES THEM *RESPECT.*'], { size: 40, art: (c, t) => boxes(c, W / 2, 440, [1, 1, 1, 1], t, { s: 0.6 }) });
}, sfx: moralSfx(2) });

// ================================================================= the reel
export default {
  ...REEL,
  slug: 'psych8-the-4-words',
  shots,
  cover: 4.4,                         // the hook frame: four empty boxes + both lines
  // light piano: silent from the confession to the hug, a dip at the memory, out again at the snap, back on "sorry"
  music: tl => {
    const at = id => tl.at(id).start;
    return lightMusic(tl, 'dinner', 'moral', 4.6, { dyn: [
      [at('dinner') + 3.3, 0.06, 0.15], [at('memory'), 0.3, 0.4], [at('corridor'), 0.12, 0.4], [at('apology'), 0.05, 0.3],
      [at('apology') + 9.0, 1.15, 0.7], [at('later') + 2.3, 0.05, 0.12], [at('later') + 5.4, 1.15, 0.6], [at('moral'), 0.8, 0.5]] });
  },
  ambience: tl => [{ type: 'room', from: 0, to: tl.at('compare').start, gain: 0.45 }, { type: 'crowd', from: tl.at('compare').start, to: tl.at('no').start, gain: 0.5 }, { type: 'room', from: tl.at('no').start, to: tl.at('moral').start, gain: 0.45 }],
};
