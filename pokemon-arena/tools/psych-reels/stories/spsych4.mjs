// Psych text-reel #4 "HIS SON WAS WATCHING" (landscape 16:9, no voiceover: English text cards + speech bubbles,
// light piano score + purposeful SFX, ends on a MORAL card). Script: scripts/psych-text-reels-batch2.md (Reel 4).
// A kind father never lectures; his son just watches (an eye counter ticks 1..5). 25 years later the son, now a father
// himself, says his father's exact words to a waiter, and his own son is watching.
// Build: node make.mjs --reel=psych4 --watchdog=900
import { W, H, clamp, lerp, seg, ease, rng, mix, rgba, lin, rad, rr, ell, circ, poly, clock } from '../engine.mjs';
import { PAL as P, person, joints, handAt, accent, strokeW, texture, walk, phone } from '../adult.mjs';
import { TF, FLOOR, KID, SON, pop, headAt, card, bubble, room, shotList, REEL, moralCard, moralSfx, lightMusic, STAND, KNEEL, SEAT } from '../textkit.mjs';

// ---------------------------------------------------------------- cast
const PAPA4 = { skin: '#b97f58', hair: '#1a1515', hairStyle: 'neat', top: '#6f7d3c', pants: '#3a3550', shoes: '#4a3a34', stubble: true };
const GRANDPA = { ...PAPA4, hair: '#d9d4cf', grey: '#efeae4', top: '#c9b98a', pants: '#5d5a6a', glasses: true, stubble: false };
const RAJU = { skin: '#a8724e', hair: '#1a1515', hairStyle: 'neat', top: '#f1ede4', pants: '#2f3a4f', shoes: '#2a2026' };
const SUNNY = { ...RAJU, skin: '#d2a07a', hair: '#2b1d1d', hairStyle: 'curly' };
const MANAGER = { skin: '#c99068', hair: '#2a2228', hairStyle: 'neat', top: '#f3e9d2', jacket: '#3a3550', pants: '#3a3550', shoes: '#2a2026', stubble: true };
const MANAGER2 = { ...MANAGER, hair: '#4a3a34', jacket: '#26314f', pants: '#26314f', glasses: true, stubble: false };
const DRIVER = { skin: '#8a5a3a', hair: '#1a1515', hairStyle: 'neat', top: '#b8a26a', pants: '#8a7a50', shoes: '#2a2026', stubble: true };
const BAHADUR = { skin: '#c49a6c', hair: '#1a1515', hairStyle: 'neat', top: '#6d7280', pants: '#4b5060', shoes: '#2a2026' };
const PINKY = { skin: '#b97f58', hair: '#221d27', hairStyle: 'long', top: '#ef6f5e', neckline: true, pants: '#3a3550', shoes: '#2a2026', headScale: 1.42, browW: 0.034 };
const STREETKID = { skin: '#8a5a3a', hair: '#1a1515', hairStyle: 'neat', top: '#8d99ae', neckline: true, pants: '#5d4a6a', shoes: '#4a3a34', headScale: 1.5 };
const DINERS = [{ skin: '#d2a07a', hair: '#3a2420', hairStyle: 'long', top: '#5d6880', pants: '#3a3550', shoes: '#2a2026', browW: 0.034 }, { skin: '#b97f58', hair: '#1a1515', hairStyle: 'neat', top: '#8a5a32', pants: '#3a3550', shoes: '#2a2026' }, { skin: '#c68a62', hair: '#2a2228', hairStyle: 'curly', top: '#2a9d8f', pants: '#26314f', shoes: '#2a2026' }];

// ---------------------------------------------------------------- figure extras (badge, moustache, cap, tie)
// a point in a character's head space (the same frame drawHead uses), on screen
function headPt(Pp, lx, ly) {
  const J = joints(Pp), f = Pp.flip ?? 1, hs = Pp.style?.headScale || 1, hu = 16 * J.u * hs, a = J.lean + (Pp.pose?.headTilt || 0);
  const x = lx * hu, y = ly * hu, rx = x * Math.cos(a) - y * Math.sin(a), ry = x * Math.sin(a) + y * Math.cos(a);
  return [Pp.x + (J.head[0] + rx) * f, Pp.y + J.head[1] - (hs - 1) * 6 * J.u + ry];
}
function moustache(c, Pp, col = '#1a1515') {
  const pts = [[0.15, 0.225], [0.25, 0.2], [0.36, 0.215], [0.38, 0.25], [0.27, 0.245], [0.16, 0.26]].map(([x, y]) => headPt(Pp, x, y));
  poly(c, pts); c.fillStyle = col; c.fill();
}
function cap(c, Pp, col = '#4b5060') {
  const pts = [[-0.46, -0.32], [-0.36, -0.62], [0.05, -0.74], [0.42, -0.6], [0.5, -0.36], [0.72, -0.33], [0.5, -0.26], [-0.46, -0.26]].map(([x, y]) => headPt(Pp, x, y));
  poly(c, pts); c.fillStyle = col; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke();
  const [bx, by] = headPt(Pp, 0.05, -0.5); circ(c, bx, by, 3); c.fillStyle = P.amber; c.fill();
}
function badge(c, Pp, name, col = P.navy) {
  const J = joints(Pp), f = Pp.flip ?? 1, x = Pp.x + 5.2 * J.u * f, y = Pp.y + J.up(-72);
  rr(c, x - 9 * J.u / 3, y - 3 * J.u / 3 * 1.4, 18 * J.u / 3, 8 * J.u / 3, 1.5); c.fillStyle = col; c.fill(); c.lineWidth = 1; c.strokeStyle = P.ink; c.stroke();
  if (J.u > 2.4) { c.font = `800 ${Math.round(4.4 * J.u / 3 * 1.4)}px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.creamL; c.fillText(name, x, y + 0.4); }
}
function tie(c, Pp, col = P.coralD) {
  const J = joints(Pp), f = Pp.flip ?? 1, u = J.u, x = Pp.x + 3.6 * u * f, y0 = Pp.y + J.up(-81), y1 = Pp.y + J.up(-60);
  poly(c, [[x - 1.4 * u, y0], [x + 1.4 * u, y0], [x + 1.8 * u * f, y1], [x, y1 + 2 * u], [x - 1.2 * u * f, y1]]); c.fillStyle = col; c.fill(); c.lineWidth = 1.4; c.strokeStyle = P.ink; c.stroke();
}
function fig(c, Pp, extra = {}) {
  person(c, Pp);
  if (extra.tie) tie(c, Pp, extra.tie);
  if (extra.badge) badge(c, Pp, extra.badge);
  if (extra.stache) moustache(c, Pp, extra.stache);
  if (extra.cap) cap(c, Pp);
  if (extra.wet) { const J = joints(Pp), f = Pp.flip ?? 1; c.save(); c.globalAlpha = 0.28 * extra.wet; ell(c, Pp.x + 3 * J.u * f, Pp.y + J.up(-70), 7 * J.u, 9 * J.u); c.fillStyle = '#14213d'; c.fill(); c.restore(); }
}
const papa = (Pp, o = {}) => fig(c0, { style: PAPA4, ...Pp }, { stache: '#1a1515', ...o });
let c0 = null;   // (set per draw so papa() can be a one-liner)

// ---------------------------------------------------------------- sets
const TABLE = { x0: 392, x1: 568, y: FLOOR - 118 };
function restaurant(c, t, o = {}) {
  const old = !!o.old;
  c.fillStyle = lin(c, 0, 0, 0, FLOOR, [[0, old ? '#e9d2a8' : '#f0d9ae'], [1, old ? '#d8b882' : '#e2bf86']]); c.fillRect(-80, -80, W + 160, FLOOR + 80);
  // wainscot
  c.fillStyle = old ? '#7a5636' : '#8a5a32'; c.fillRect(-80, FLOOR - 150, W + 160, 118);
  c.strokeStyle = 'rgba(40,20,5,0.25)'; c.lineWidth = 2; for (let x = -60; x < W + 80; x += 40) { c.beginPath(); c.moveTo(x, FLOOR - 146); c.lineTo(x, FLOOR - 34); c.stroke(); }
  c.fillStyle = '#5a3a20'; c.fillRect(-80, FLOOR - 152, W + 160, 7);
  // big window, evening street outside
  c.save(); rr(c, 40, 70, 250, 190, 6); c.fillStyle = lin(c, 0, 70, 0, 260, [[0, '#2a3d63'], [1, '#f4a940']]); c.fill(); c.clip();
  const r = rng(12); for (let i = 0; i < 7; i++) { const bx = 40 + i * 38, bh = 60 + r() * 90; c.fillStyle = '#1c2b4b'; c.fillRect(bx, 260 - bh, 34, bh); c.fillStyle = 'rgba(251,208,140,0.75)'; for (let y = 260 - bh + 10; y < 252; y += 16) c.fillRect(bx + 8, y, 8, 6); }
  c.restore(); rr(c, 40, 70, 250, 190, 6); c.lineWidth = 7; c.strokeStyle = '#5a3a20'; c.stroke();
  c.beginPath(); c.moveTo(165, 70); c.lineTo(165, 260); c.lineWidth = 5; c.stroke();
  // menu board
  rr(c, 690, 92, 170, 120, 6); c.fillStyle = old ? '#26314f' : '#1d3a33'; c.fill(); c.lineWidth = 6; c.strokeStyle = '#5a3a20'; c.stroke();
  c.font = `900 17px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.amberL; c.fillText(old ? 'MENU · 2050' : 'MENU', 775, 112);
  c.font = `700 12px ${TF}`; c.fillStyle = 'rgba(243,233,210,0.85)'; ['DOSA ........ 60', 'THALI ...... 120', 'CHAI .......... 15', 'LASSI ........ 40'].forEach((l, i) => c.fillText(old ? l.replace(/\d+/, m => String(+m * 4)) : l, 775, 136 + i * 18));
  // pendant lamps
  for (const lx of [320, 480, 640]) { c.strokeStyle = '#3a2a1a'; c.lineWidth = 2; c.beginPath(); c.moveTo(lx, -10); c.lineTo(lx, 40); c.stroke(); poly(c, [[lx - 22, 62], [lx - 10, 40], [lx + 10, 40], [lx + 22, 62]]); c.fillStyle = '#2a9d8f'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); ell(c, lx, 63, 14, 4); c.fillStyle = '#fff3d6'; c.fill(); }
  c.save(); c.globalCompositeOperation = 'lighter'; for (const lx of [320, 480, 640]) { c.fillStyle = rad(c, lx, 70, 4, 230, [[0, 'rgba(255,200,120,0.22)'], [1, 'rgba(255,200,120,0)']]); c.fillRect(lx - 240, 0, 480, H); } c.restore();
  // floor
  c.fillStyle = lin(c, 0, FLOOR - 34, 0, H, [[0, '#9a6a3e'], [1, '#6e4626']]); c.fillRect(-80, FLOOR - 34, W + 160, H);
  c.strokeStyle = 'rgba(60,30,10,0.25)'; for (let i = 0; i < 4; i++) { const y = FLOOR - 18 + i * 22; c.beginPath(); c.moveTo(-80, y); c.lineTo(W + 80, y); c.stroke(); }
  // diners in the back (smaller, a bit faded); they turn towards a noise when o.turn
  c.save(); c.globalAlpha = 0.78;
  // (left side of the room, so the waiter + manager have the right side to themselves)
  const dt = [[96, 1], [212, -1]];
  rr(c, 116, FLOOR - 92, 80, 8, 3); c.fillStyle = '#7a4f2c'; c.fill(); c.fillRect(150, FLOOR - 84, 10, 50);
  dt.forEach(([x, f], i) => fig(c, { x, y: FLOOR - 36, h: 200, flip: o.turn ? 1 : f, t, style: DINERS[i], pose: { sit: 25, armF: [1.2, 0.4], armB: [1.1, 0.4] }, face: { expr: o.turn ? 'surprised' : 'happy', look: o.turn ? [0.8, 0.1] : [0.5, 0] }, seed: i + 4, shadow: false }));
  c.restore();
}
function restTable(c, items = {}) {
  const { x0, x1, y } = TABLE;
  rr(c, x0, y, x1 - x0, 14, 4); c.fillStyle = '#8a5a32'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  c.fillStyle = '#6e4626'; c.fillRect(x0 + 14, y + 14, 12, FLOOR - y - 14); c.fillRect(x1 - 26, y + 14, 12, FLOOR - y - 14);
  // plates + steel glasses
  for (const px of [x0 + 40, x1 - 40]) { ell(c, px, y - 2, 26, 6); c.fillStyle = '#e9eef4'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); }
  if (items.glasses !== false) for (const gx of [x0 + 82, x1 - 82]) { poly(c, [[gx - 7, y - 24], [gx + 7, y - 24], [gx + 5, y], [gx - 5, y]]); c.fillStyle = '#c4cbd7'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); }
  if (items.bill) { ell(c, items.bill, y - 2, 30, 7); c.fillStyle = '#c4cbd7'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); rr(c, items.bill - 14, y - 12, 28, 9, 2); c.fillStyle = '#fbf6ea'; c.fill(); c.stroke(); }
  if (items.notes) { c.save(); c.translate(items.bill, y - 14); c.rotate(-0.2); rr(c, -16, -5, 32, 10, 2); c.fillStyle = '#9fd8b0'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = P.ink; c.stroke(); c.restore(); }
}
function chair(c, x, f = 1, seatY = FLOOR - 70) {
  c.save(); c.fillStyle = '#6e4626'; c.strokeStyle = P.ink; c.lineWidth = 3;
  rr(c, x - 30 * f - 8, seatY - 120, 16, 124, 5); c.fill(); c.stroke();
  rr(c, x - 34, seatY, 68, 10, 4); c.fill(); c.stroke();
  c.fillRect(x - 28, seatY + 10, 8, FLOOR - seatY - 10); c.fillRect(x + 20, seatY + 10, 8, FLOOR - seatY - 10);
  c.restore();
}
function camZoom(c, z, cx, cy, tx = cx, ty = cy) { c.translate(tx, ty); c.scale(z, z); c.translate(-cx, -cy); }
// big close-up of a child's eyes (the "he's watching" beats)
function eyes(c, t, style, o = {}) {
  const warm = o.memory ? ['#3a3550', '#26314f'] : ['#8a5a32', '#3a2414'];
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, warm[0]], [1, warm[1]]]); c.fillRect(0, 0, W, H);
  const r = rng(o.seed || 3);
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 14; i++) { const x = r() * W, y = r() * H * 0.8, rr2 = 20 + r() * 50; c.fillStyle = rad(c, x, y, 0, rr2, [[0, o.memory ? 'rgba(160,180,220,0.18)' : 'rgba(255,200,120,0.22)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(x - rr2, y - rr2, rr2 * 2, rr2 * 2); }
  c.restore();
  const Pp = { x: 0, y: 0, h: 1250, flip: 1, t: t + 0.5, style, pose: { headTilt: -0.04 }, face: { expr: o.expr || 'neutral', look: o.look || [0.7, -0.1], lid: o.lid ?? 1.0, blink: false } };
  const [hx, hy, hu] = headAt(Pp), z = 1 + 0.05 * (o.p ?? 0);
  c.save(); camZoom(c, z, hx + 0.22 * hu, hy, W / 2 - 20, H / 2 - 10); person(c, Pp); c.restore();
  if (o.memory) { c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = 'rgba(128,128,128,0.6)'; c.fillRect(0, 0, W, H); c.restore(); c.fillStyle = `rgba(20,30,60,${0.1 + 0.05 * Math.sin(t * 40)})`; c.fillRect(0, 0, W, H); }
  // a soft frame
  c.save(); c.fillStyle = rad(c, W / 2, H / 2, H * 0.3, H * 0.85, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.6)']]); c.fillRect(0, 0, W, H); c.restore();
}
function sky(c, top, bot) { c.fillStyle = lin(c, 0, 0, 0, FLOOR, [[0, top], [1, bot]]); c.fillRect(-80, -80, W + 160, FLOOR + 80); }
function skyline(c, seed, col, win) {
  const r = rng(seed); for (let i = 0; i < 12; i++) { const bx = -30 + i * 86 + r() * 20, bw = 60 + r() * 30, bh = 120 + r() * 170; c.fillStyle = col; c.fillRect(bx, FLOOR - 40 - bh, bw, bh); c.fillStyle = win; for (let y = FLOOR - 40 - bh + 14; y < FLOOR - 56; y += 22) for (let x = bx + 10; x < bx + bw - 12; x += 18) if (r() < 0.55) c.fillRect(x, y, 8, 9); }
}
function asphalt(c, lines = true) {
  c.fillStyle = lin(c, 0, FLOOR - 40, 0, H, [[0, '#3a4058'], [1, '#22263a']]); c.fillRect(-80, FLOOR - 40, W + 160, H);
  if (lines) { c.fillStyle = 'rgba(243,233,210,0.5)'; for (let x = 40; x < W; x += 240) { poly(c, [[x, FLOOR + 8], [x + 10, FLOOR + 8], [x - 20, H], [x - 34, H]]); c.fill(); } }
}
function streetLamp(c, x, on = 1) {
  c.fillStyle = '#2a3348'; c.fillRect(x - 4, FLOOR - 300, 8, 300); rr(c, x - 4, FLOOR - 304, 50, 8, 3); c.fill();
  ell(c, x + 44, FLOOR - 292, 14, 6); c.fillStyle = '#fff3d6'; c.fill();
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = on; c.fillStyle = 'rgba(255,214,140,0.10)'; poly(c, [[x + 34, FLOOR - 290], [x + 54, FLOOR - 290], [x + 150, FLOOR + 30], [x - 60, FLOOR + 30]]); c.fill();
  c.fillStyle = rad(c, x + 44, FLOOR - 290, 2, 80, [[0, 'rgba(255,214,140,0.5)'], [1, 'rgba(255,214,140,0)']]); c.fillRect(x - 60, FLOOR - 380, 210, 180); c.restore();
}
// a small hatchback, side view, front to the right; inside(c) draws the driver behind the glass
function car(c, x, y, s, col, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const cab = () => poly(c, [[-118, -78], [-92, -132], [38, -132], [92, -78]]);
  cab(); c.fillStyle = shadeC(col, -0.15); c.fill(); c.lineWidth = 3 / s * 1.4; c.strokeStyle = P.ink; c.stroke();
  const win = () => poly(c, [[-106, -82], [-86, -124], [-30, -124], [-30, -82]]), win2 = () => poly(c, [[-22, -82], [-22, -124], [34, -124], [80, -82]]);
  win(); c.fillStyle = '#1a2133'; c.fill(); win2(); c.fill();
  if (o.inside) { c.save(); win2(); c.clip(); c.scale(1 / s, 1 / s); o.inside(c); c.restore(); }
  for (const w of [win, win2]) { w(); c.fillStyle = o.night ? 'rgba(120,150,200,0.18)' : 'rgba(190,220,240,0.35)'; c.fill(); c.lineWidth = 3 / s * 1.3; c.strokeStyle = P.ink; c.stroke(); }
  rr(c, -150, -82, 300, 56, 18); c.fillStyle = col; c.fill(); c.lineWidth = 3 / s * 1.4; c.strokeStyle = P.ink; c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(-140, -74, 280, 6);
  c.beginPath(); c.moveTo(-26, -82); c.lineTo(-26, -30); c.strokeStyle = 'rgba(19,26,44,0.6)'; c.lineWidth = 2; c.stroke();
  rr(c, 136, -66, 14, 12, 3); c.fillStyle = '#fff3d6'; c.fill(); rr(c, -150, -66, 10, 12, 3); c.fillStyle = P.coral; c.fill();
  if (o.scratch) { c.save(); c.globalAlpha = clamp(o.scratch); c.strokeStyle = '#f3e9d2'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(80 + i * 6, -70 + i * 3); c.lineTo(140, -58 + i * 4); c.stroke(); } c.restore(); }
  for (const wx of [-92, 92]) { circ(c, wx, -26, 28); c.fillStyle = '#1a1d28'; c.fill(); circ(c, wx, -26, 12); c.fillStyle = '#8d99ae'; c.fill(); }
  c.restore();
}
function shadeC(col, k) { return mix(col, k < 0 ? '#000000' : '#ffffff', Math.abs(k)); }
// an auto-rickshaw, side view, front to the right
function auto(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  poly(c, [[-100, -40], [-104, -128], [-70, -150], [60, -150], [92, -120], [96, -40]]); c.fillStyle = '#1a1d28'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();   // canopy
  rr(c, -104, -84, 200, 50, 14); c.fillStyle = '#3aa35a'; c.fill(); c.stroke();
  rr(c, -100, -100, 120, 20, 6); c.fillStyle = '#f4c430'; c.fill(); c.stroke();
  poly(c, [[60, -128], [96, -128], [112, -40], [70, -40]]); c.fillStyle = '#f4c430'; c.fill(); c.stroke();
  poly(c, [[64, -122], [90, -122], [96, -90], [70, -90]]); c.fillStyle = 'rgba(190,220,240,0.45)'; c.fill(); c.stroke();
  if (o.driver !== false) { circ(c, 30, -108, 12); c.fillStyle = '#8a5a3a'; c.fill(); c.stroke(); }
  for (const wx of [-74, 92]) { circ(c, wx, -26, 22); c.fillStyle = '#1a1d28'; c.fill(); circ(c, wx, -26, 9); c.fillStyle = '#8d99ae'; c.fill(); }
  c.restore();
}
function gateSet(c, t) {
  sky(c, '#3a4a6b', '#f4a940');
  skyline(c, 21, '#2a3654', 'rgba(251,208,140,0.7)');
  // building front + entrance steps
  rr(c, 300, 110, 460, FLOOR - 110, 4); c.fillStyle = '#e9dcc2'; c.fill(); c.lineWidth = 4; c.strokeStyle = P.ink; c.stroke();
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { rr(c, 330 + j * 108, 136 + i * 70, 60, 44, 3); c.fillStyle = (i + j) % 3 ? '#fbd08c' : '#5d6880'; c.fill(); c.lineWidth = 3; c.stroke(); }
  rr(c, 470, FLOOR - 150, 110, 110, 4); c.fillStyle = '#5a3a20'; c.fill(); c.stroke();
  rr(c, 400, FLOOR - 40, 260, 40, 3); c.fillStyle = '#c4cbd7'; c.fill(); c.lineWidth = 3; c.stroke(); c.fillStyle = '#e9eef4'; c.fillRect(402, FLOOR - 38, 256, 7);
  // watchman cabin with a bulb
  rr(c, 770, FLOOR - 200, 150, 200, 4); c.fillStyle = '#5d6880'; c.fill(); c.lineWidth = 4; c.stroke();
  rr(c, 790, FLOOR - 170, 110, 60, 3); c.fillStyle = '#fbd08c'; c.fill(); c.lineWidth = 3; c.stroke();
  c.font = `900 13px ${TF}`; c.textAlign = 'center'; c.fillStyle = P.creamL; c.fillText('SECURITY', 845, FLOOR - 184);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 845, FLOOR - 140, 4, 160, [[0, 'rgba(255,214,140,0.35)'], [1, 'rgba(255,214,140,0)']]); c.fillRect(680, FLOOR - 300, 330, 330); c.restore();
  // gate pillars + iron gate (left)
  for (const px of [60, 270]) { rr(c, px - 18, FLOOR - 230, 36, 230, 3); c.fillStyle = '#b9a07a'; c.fill(); c.lineWidth = 3; c.stroke(); rr(c, px - 24, FLOOR - 244, 48, 16, 3); c.fill(); c.stroke(); }
  c.fillStyle = '#1c2440'; c.fillRect(-80, FLOOR - 40, W + 160, 6);
  c.fillStyle = lin(c, 0, FLOOR - 34, 0, H, [[0, '#8d99ae'], [1, '#5d6880']]); c.fillRect(-80, FLOOR - 34, W + 160, H);
}
function gateBars(c) { c.strokeStyle = '#1c2440'; c.lineWidth = 4; for (let x = 84; x < 140; x += 14) { c.beginPath(); c.moveTo(x, FLOOR - 200); c.lineTo(x, FLOOR - 4); c.stroke(); } c.beginPath(); c.moveTo(78, FLOOR - 190); c.lineTo(146, FLOOR - 190); c.moveTo(78, FLOOR - 40); c.lineTo(146, FLOOR - 40); c.stroke(); }
function notebook(c, x, y, s, k56, t) {
  c.save(); c.translate(x, y); c.scale(s, s);
  rr(c, -60, -40, 120, 80, 4); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = P.ink; c.stroke();
  c.strokeStyle = 'rgba(42,157,143,0.35)'; c.lineWidth = 1; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-54, -24 + i * 14); c.lineTo(54, -24 + i * 14); c.stroke(); }
  c.font = `800 20px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.navy; c.fillText('7 × 8 =', -12, -4);
  if (k56 > 0) { c.globalAlpha = clamp(k56 * 2); c.fillStyle = P.tealD; c.fillText('56', 40, -4); strokeW(c, [[10, 20], [20, 30], [44, 10]], t, P.tealD, 3.4, 0.4, 2); c.globalAlpha = 1; }
  else { c.fillStyle = P.coralD; c.fillText('?', 40, -4); c.beginPath(); c.arc(40, -4, 14, 0, Math.PI * 2); c.strokeStyle = P.coralD; c.lineWidth = 2; c.stroke(); }
  c.restore();
}
function paperRocket(c, x, y, rot, s = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); poly(c, [[-16, -6], [18, 0], [-16, 6], [-10, 0]]); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = P.ink; c.stroke(); c.beginPath(); c.moveTo(-10, 0); c.lineTo(18, 0); c.stroke(); c.restore(); }
function napkin(c, x, y, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); rr(c, -10, -8, 20, 16, 2); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = P.ink; c.stroke(); c.restore(); }
// the tray after the fall: flat on the floor, a puddle, two glasses on their sides
function fallenTray(c, x, y) {
  ell(c, x - 10, y + 2, 74, 8); c.fillStyle = 'rgba(160,210,240,0.45)'; c.fill();
  tray(c, x, y, 0, false);
  for (const [gx, r] of [[-56, 1.45], [46, -1.35]]) { c.save(); c.translate(x + gx, y - 5); c.rotate(r); poly(c, [[-6, -11], [6, -11], [4, 9], [-4, 9]]); c.fillStyle = '#c4cbd7'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.restore(); }
}
function tray(c, x, y, rot = 0, glasses = true) { c.save(); c.translate(x, y); c.rotate(rot); ell(c, 0, 0, 30, 6); c.fillStyle = '#c4cbd7'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); if (glasses) for (const gx of [-12, 10]) { poly(c, [[gx - 6, -22], [gx + 6, -22], [gx + 4, -2], [gx - 4, -2]]); c.fillStyle = '#c4cbd7'; c.fill(); c.stroke(); c.fillStyle = 'rgba(160,210,240,0.8)'; c.fillRect(gx - 4, -16, 8, 13); } c.restore(); }
function splashDrops(c, x, y, k) {
  if (k <= 0 || k >= 1) return; const r = rng(7);
  for (let i = 0; i < 22; i++) { const a = -Math.PI * (0.1 + r() * 0.8), sp = 60 + r() * 120, px = x + Math.cos(a) * sp * k - 40 * k, py = y + Math.sin(a) * sp * k + 260 * k * k; c.save(); c.globalAlpha = 1 - k; ell(c, px, py, 4 + r() * 3, 6 + r() * 3); c.fillStyle = '#9fd3ef'; c.fill(); c.restore(); }
}
function breathe(c, x, y, t, k) { if (k <= 0) return; const s = 0.75 + 0.25 * Math.sin(t * 1.6); c.save(); c.globalAlpha = k; circ(c, x, y, 40 * s); c.strokeStyle = P.tealL; c.lineWidth = 4; c.stroke(); circ(c, x, y, 26 * s); c.fillStyle = rgba(P.tealL, 0.18); c.fill(); c.font = `800 13px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.creamL; c.fillText(Math.sin(t * 1.6) > 0 ? 'breathe in' : 'breathe out', x, y + 62); c.restore(); }
function marbles(c, k, t) { const r = rng(8), cols = [P.teal, P.coral, P.amber, '#6b8fd6', '#9fd8b0']; for (let i = 0; i < 9; i++) { const x = 330 + r() * 200 - (1 - k) * 0, y = FLOOR + 4 + r() * 20; if (i < Math.floor((1 - k) * 9)) continue; circ(c, x, y, 6); c.fillStyle = cols[i % 5]; c.fill(); c.lineWidth = 1.5; c.strokeStyle = P.ink; c.stroke(); circ(c, x - 2, y - 2, 2); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fill(); } }
// polaroid with a tiny icon (the collage of the five lessons)
function polaroid(c, x, y, rot, s, kind, label, t) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  rr(c, -58, -64, 116, 132, 4); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  c.fillStyle = '#f0d9ae'; c.fillRect(-48, -54, 96, 90);
  c.save(); c.beginPath(); c.rect(-48, -54, 96, 90); c.clip(); c.translate(0, -8);
  if (kind === 'napkin') { napkin(c, -6, 0, -0.2); for (let i = 0; i < 4; i++) { ell(c, 18 + i * 6, -20 + i * 9, 3, 5); c.fillStyle = '#9fd3ef'; c.fill(); } }
  else if (kind === 'badge') { rr(c, -34, -12, 68, 26, 4); c.fillStyle = P.navy; c.fill(); c.font = `900 16px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.creamL; c.fillText('RAJU', 0, 1); }
  else if (kind === 'auto') auto(c, 0, 30, 0.34, t);
  else if (kind === 'rocket') paperRocket(c, 0, 0, -0.3, 2);
  else if (kind === 'book') { c.save(); c.scale(0.7, 0.7); notebook(c, 0, 0, 1, 1, t); c.restore(); }
  c.restore();
  c.font = `800 13px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.navy; c.fillText(label, 0, 50);
  c.restore();
}

// ================================================================= the shots
const shots = shotList();
const add = shots.add;
const START = {}; let acc = 0;
const reg = s => { START[s.id] = acc; acc += s.d; add(s); };

// the eye counter: each "watch" beat ticks it up
const EYE = [];   // [absolute time, value, colour]
const eyeShot = (id, n) => reg({ id, d: 1.5, tr: 'cut', draw(c, t) { eyes(c, t, KID, { p: t / 1.5, seed: n }); }, sfx: [[0.2, 'pop', { f: 320 + n * 40, gain: 0.16 }]], _eye: n });

// 0 HOOK: eyes -> pull back to the restaurant
reg({ id: 'hook', d: 5.0, tr: 'cut', draw(c, t) {
  c0 = c;
  const z = lerp(3.4, 1, ease.inOut(seg(t, 0.15, 3.6)));
  const kid = { x: 330, y: FLOOR - 26, h: 172, flip: 1, t, style: KID, pose: { ...SEAT, armF: [1.1, 0.5], armB: [1.0, 0.5] }, face: { expr: 'neutral', look: [0.8, -0.2] } };
  const [hx, hy, hu] = headAt(kid);
  c.save(); camZoom(c, z, lerp(hx + 0.22 * hu, W / 2, ease.inOut(seg(t, 0.15, 3.6))), lerp(hy, H / 2, ease.inOut(seg(t, 0.15, 3.6))), W / 2, H / 2);
  restaurant(c, t); chair(c, 330, 1, FLOOR - 76); chair(c, 610, -1);
  person(c, kid);
  papa({ x: 610, y: FLOOR, h: 300, flip: -1, t, pose: { ...SEAT, armF: [1.2, 0.5], armB: [1.1, 0.5] }, face: { expr: 'happy', talk: t > 3.6 ? 0.6 : 0, look: [0, 0.2] } });
  restTable(c);
  c.restore();
  card(c, 'HIS SON WAS *WATCHING.*', W / 2, 62, 40, pop(t, 0, 0.2), { hot: P.amber });
  card(c, 'EVERY. SINGLE. *THING.*', W / 2, 122, 34, pop(t, 2.6), { hot: P.amber });
}, sfx: [[0, 'piano', { notes: [72, 79], gap: 0.25, gain: 0.8 }], [2.6, 'pop', { f: 260, gain: 0.15 }]] });

// 1 THE SPILL: Raju trips, the manager shouts, Papa: "Arre, koi baat nahi."
reg({ id: 'spill', d: 12.6, tr: 'fade', trd: 0.35, draw(c, t) {
  c0 = c;
  const trip = 0.85, hit = 1.05, turned = t > 1.7;
  c.save(); camZoom(c, 1 + 0.03 * seg(t, 0, 12.6), W / 2, 300);
  restaurant(c, t, { turn: t > hit && t < 6 });
  chair(c, 330, 1, FLOOR - 76); chair(c, 610, -1);
  person(c, { x: 330, y: FLOOR - 26, h: 172, flip: 1, t, style: KID, pose: { ...SEAT, armF: [1.1, 0.5], armB: [1.0, 0.5], shrug: t > hit && t < 2 ? 1 : 0 }, face: { expr: t > hit && t < 3 ? 'surprised' : 'neutral', look: [0.9, -0.3] } });
  const papaPose = !turned ? { ...SEAT, armF: [1.2, 0.5], armB: [1.1, 0.5] } : t > 6.6 && t < 8.6 ? { sit: 25, armF: [1.7, -0.7], armB: [0.9, 0.9] } : t > 8.8 ? { sit: 25, armF: [1.45, 0.05], armB: [0.8, 0.9] } : { sit: 25, armF: [0.9, 1.0], armB: [0.8, 0.9] };
  papa({ x: 610, y: FLOOR, h: 300, flip: turned ? 1 : -1, t, pose: papaPose, face: { expr: t < hit ? 'happy' : t < 2.0 ? 'surprised' : t < 6.4 ? 'neutral' : 'happy', talk: (t > 6.6 && t < 7.8) || (t > 8.8 && t < 10.4) ? 1 : 0, look: turned ? [0.5, 0] : [0, 0.2] } }, { wet: t > hit ? 1 - 0.5 * seg(t, 6.6, 9) : 0 });
  restTable(c);
  // Raju: walks in with the tray, trips, then stands with folded hands
  let rp;
  if (t < trip) rp = { x: lerp(960, 800, t / trip), y: FLOOR, flip: -1, pose: { ...walk(t * 12, 0.9), armF: [1.5, 0.35], armB: [1.3, 0.4] }, face: { expr: 'neutral' } };
  else if (t < 1.6) rp = { x: 792, y: FLOOR, flip: -1, pose: { lean: 0.6, armF: [1.0, 0.25], armB: [0.85, 0.3], legB: [-0.7, -0.2] }, face: { expr: 'surprised' } };
  else rp = { x: 790, y: FLOOR, flip: -1, pose: { armF: [0.9, 1.5], armB: [0.85, 1.55], shrug: 0.8, headTilt: 0.12 }, face: { expr: t > 10.6 ? 'happy' : 'hurt', talk: t > 4.6 && t < 5.8 ? 1 : 0, look: [-0.2, 0.4] } };
  fig(c, { h: 290, t, style: RAJU, ...rp }, { badge: 'RAJU' });
  if (t < trip) { const [hx, hy] = handAt({ h: 290, style: RAJU, ...rp }); tray(c, hx - 8, hy - 6); }
  else if (t < hit + 0.4) { const k = seg(t, trip, hit + 0.4); tray(c, lerp(750, 700, k), lerp(FLOOR - 190, FLOOR - 4, ease.in(k)), k * 3.2, t < hit); }
  else fallenTray(c, 700, FLOOR + 4);
  splashDrops(c, 640, FLOOR - 160, seg(t, hit - 0.05, hit + 0.75));
  // the manager storms in
  if (t > 1.6) { const k = ease.out(seg(t, 1.6, 2.3)); fig(c, { x: lerp(1010, 885, k), y: FLOOR, h: 310, flip: -1, t, style: MANAGER, pose: k < 1 ? walk(t * 11, 0.9) : t < 6.6 ? { armF: [2.3, 0.5], handF: 'point', armB: [0.1, 0.2] } : t < 9 ? { armF: [0.3, 0.4], armB: [0.1, 0.2], shrug: 0.5 } : { armF: [0.2, 0.3], armB: [0.1, 0.2] }, face: { expr: t < 6.6 ? 'annoyed' : t < 9 ? 'surprised' : 'neutral', talk: t > 2.0 && t < 3.6 ? 1 : 0, look: [0, 0.3] } }, { tie: P.coralD }); }
  // the napkin, from Papa's hand to Raju's
  if (t > 8.8) { const k = ease.inOut(seg(t, 9.2, 10.0)); const [ax, ay] = handAt({ x: 610, y: FLOOR, h: 300, flip: 1, pose: papaPose }); napkin(c, lerp(ax + 6, 726, k), lerp(ay - 4, FLOOR - 150, k), k * 0.5); }
  c.restore();
  bubble(c, 790, 118, 'RAJU! WHAT IS *THIS?!*', pop(t, 2.0), { to: [880, 176], hot: P.coralD, alpha: 1 - seg(t, 6.3, 6.6), size: 22 });
  bubble(c, 640, 186, 'SORRY SAHAB… SORRY…', pop(t, 4.6), { to: [768, 200], size: 18, alpha: 1 - seg(t, 6.2, 6.5) });
  bubble(c, 560, 140, 'ARRE, KOI BAAT *NAHI.*', pop(t, 6.6), { to: [628, 206], hot: P.tealD, size: 24, alpha: 1 - seg(t, 8.5, 8.8) });
  bubble(c, 540, 140, 'IT\'S JUST WATER. ARE *YOU* OKAY?', pop(t, 8.8), { to: [628, 206], hot: P.tealD, size: 23, max: 360 });
}, sfx: [[0.1, 'steps', { n: 3, gain: 0.18, gap: 0.27 }], [0.85, 'whoosh', { dur: 0.3, gain: 0.3 }], [1.05, 'splash', { gain: 0.7 }], [1.1, 'clank', { n: 2, gap: 0.14 }], [1.7, 'steps', { n: 3, gain: 0.25, gap: 0.22 }], [2.0, 'hit', { gain: 0.35 }], [6.6, 'chime', { gain: 0.7 }], [9.3, 'swish', { gain: 0.2 }]] });

eyeShot('e1', 1);

// 2 THE BILL: "Thank you, Raju bhaiya."
reg({ id: 'bill', d: 5.2, tr: 'cut', draw(c, t) {
  c0 = c;
  c.save(); camZoom(c, 1.32, 640, 300, W / 2, H / 2 + 20);
  restaurant(c, t); chair(c, 610, -1);
  const lean = t > 0.4 && t < 2.2;
  papa({ x: 610, y: FLOOR, h: 300, flip: 1, t, pose: lean ? { sit: 25, lean: 0.2, armF: [1.3, 0.3], armB: [0.8, 0.9] } : { sit: 25, armF: t > 2.2 ? [1.25, 0.25] : [0.9, 1.0], armB: [0.8, 0.9] }, face: { expr: 'happy', talk: t > 1.2 && t < 2.6 ? 1 : 0, look: lean ? [0.6, 0.3] : [0.4, -0.3] } }, { wet: 0.4 });
  restTable(c, { bill: 520, notes: t > 2.4, glasses: false });
  fig(c, { x: 790, y: FLOOR, h: 290, flip: -1, t, style: RAJU, pose: { armF: [0.3, 0.6], armB: [0.2, 0.4] }, face: { expr: t > 2.6 ? 'happy' : 'neutral', look: [-0.2, 0.3] } }, { badge: 'RAJU' });
  if (lean) { const k = seg(t, 0.4, 0.8); c.save(); c.globalAlpha = k; accent(c, 'circle', 775, FLOOR - 210, 18, t, { col: P.amber, p: k, rx: 1.4, ry: 0.8 }); c.restore(); }
  if (t > 2.8) accent(c, 'sparkle', 822, FLOOR - 270, 9, t, { col: P.amberL });
  c.restore();
  bubble(c, 430, 118, 'THANK YOU, *RAJU* BHAIYA.', pop(t, 1.2), { to: [452, 214], hot: P.tealD, size: 26 });
}, sfx: [[0.1, 'paper', { n: 5, gain: 0.15 }], [2.4, 'coins', { n: 6 }], [2.7, 'chime', { gain: 0.5, notes: [79, 83] }]] });

eyeShot('e2', 2);

// 3 THE PARKING LOT: an auto scrapes the car
reg({ id: 'parking', d: 10.6, tr: 'fade', trd: 0.45, draw(c, t) {
  c0 = c;
  const hit = 1.7;
  sky(c, '#2a3d63', '#e9a25a'); skyline(c, 31, '#1c2b4b', 'rgba(251,208,140,0.75)');
  asphalt(c); streetLamp(c, 70);
  car(c, 330, FLOOR + 6, 1.0, '#2a9d8f', { scratch: seg(t, hit, hit + 0.3) });
  const ax = t < hit ? lerp(980, 594, ease.out(seg(t, 0.2, hit))) : 594 + Math.max(0, Math.sin((t - hit) * 30)) * 3 * (1 - seg(t, hit, hit + 0.5));
  auto(c, ax, FLOOR + 8, 1.0, t, { driver: t < 2.0 });
  if (t > hit - 0.05 && t < hit + 0.4) accent(c, 'pop', 480, FLOOR - 60, 26, t, { col: P.amberL });
  // Papa + Little Aarav walking to the car; the boy hides behind his leg
  const walkK = seg(t, 0, 1.6), px = lerp(110, 470, ease.out(seg(t, 2.4, 3.6))) * (t > 2.4 ? 1 : 0) + (t <= 2.4 ? lerp(80, 120, walkK) : 0);
  const PX = t <= 2.4 ? lerp(80, 120, walkK) : lerp(120, 560, ease.inOut(seg(t, 2.4, 3.8)));
  const kx = t <= 2.4 ? PX - 46 : lerp(74, 500, ease.inOut(seg(t, 2.6, 4.0)));
  const kidHide = t > 2.0;
  person(c, { x: kx, y: FLOOR, h: 172, flip: 1, t, style: KID, pose: kidHide ? { armF: [1.3, 0.4], armB: [1.1, 0.4], shrug: 0.5 } : walk(t * 10, 0.8), face: { expr: kidHide && t < 9 ? 'surprised' : 'neutral', look: [0.8, -0.2] } });
  const papaPose = t < 3.8 ? walk(t * 9, 0.85) : t < 6.6 ? { armF: [1.5, 0.15], armB: [0.2, 0.2] } : { armF: [1.2, 0.6], armB: [0.2, 0.2] };
  papa({ x: PX, y: FLOOR, h: 300, flip: 1, t, pose: papaPose, face: { expr: t < hit + 0.1 ? 'happy' : t < 4.4 ? 'surprised' : 'happy', talk: (t > 4.4 && t < 5.6) || (t > 6.6 && t < 8.6) ? 1 : 0, look: [0.4, 0] } });
  // the driver jumps out
  if (t > 2.0) { const k = ease.out(seg(t, 2.0, 2.5)); fig(c, { x: lerp(640, 668, k), y: FLOOR, h: 280, flip: -1, t, style: DRIVER, pose: t < 8.9 ? { armF: [0.95, 1.45], armB: [0.9, 1.5], shrug: 1, headTilt: 0.1 } : { armF: [2.2, 0.3], armB: [0.2, 0.2] }, face: { expr: t < 6.6 ? 'hurt' : 'happy', talk: t > 2.4 && t < 4.2 ? 1 : 0, look: [-0.3, 0.3] } }); }
  bubble(c, 760, 150, 'SORRY SAHAB! *MY FAULT!* PLEASE…', pop(t, 2.4), { to: [690, 216], hot: P.coralD, size: 21, max: 300, alpha: 1 - seg(t, 6.3, 6.6) });
  bubble(c, 440, 140, 'ARE YOU *HURT?*', pop(t, 4.4), { to: [575, 206], hot: P.tealD, size: 25, alpha: 1 - seg(t, 6.3, 6.6) });
  bubble(c, 420, 136, 'IT\'S A SCRATCH. *YOU\'RE* OKAY. THAT\'S WHAT MATTERS.', pop(t, 6.6), { to: [575, 206], hot: P.tealD, size: 22, max: 340 });
}, sfx: [[0.2, 'steps', { n: 4, gain: 0.15, gap: 0.4 }], [0.3, 'hum', { dur: 1.4, gain: 0.03 }], [hitT(), 'scrape', { dur: 0.6, gain: 0.45 }], [hitT() + 0.05, 'thud', { gain: 0.5 }], [4.4, 'pop', { f: 280, gain: 0.1 }], [6.6, 'chime', { gain: 0.7 }]] });
function hitT() { return 1.7; }

eyeShot('e3', 3);

// 4 NIGHT, IN THE CAR: deal cancelled; one deep breath
reg({ id: 'carnight', d: 5.4, tr: 'black', trd: 0.7, draw(c, t) {
  c0 = c;
  sky(c, '#0b1428', '#1c2b4b');
  rr(c, 520, 120, 420, FLOOR - 120, 4); c.fillStyle = '#2a3654'; c.fill(); rr(c, 600, 180, 90, 80, 3); c.fillStyle = '#fbd08c'; c.fill(); rr(c, 760, 180, 90, 80, 3); c.fill();
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 700, 220, 10, 260, [[0, 'rgba(255,200,120,0.18)'], [1, 'rgba(255,200,120,0)']]); c.fillRect(400, 0, 560, H); c.restore();
  asphalt(c, false);
  const drop = ease.inOut(seg(t, 1.6, 2.2)) * (1 - ease.inOut(seg(t, 3.4, 4.2)));
  // (inside() draws in screen px relative to the car origin; the rear window spans x -38..140, y -217..-143)
  car(c, 380, FLOOR + 10, 1.75, '#2a9d8f', { night: true, inside: cc => {
    const PP = { x: 18, y: -38, h: 200, flip: 1, t, pose: { sit: 26, lean: 0.5 * drop, headTilt: 0.25 * drop, armF: [1.5 - 0.2 * drop, 0.35], armB: [1.4, 0.4] }, face: { expr: drop > 0.3 ? 'tired' : t < 1.6 ? 'surprised' : 'sad', lid: t > 3.6 ? 0.4 : undefined } };
    papa(PP);
    circ(cc, 118, -160, 22); cc.strokeStyle = '#131a2c'; cc.lineWidth = 6; cc.stroke();
    // phone glow on his face while the message lands
    const g = 1 - seg(t, 2.8, 3.4); if (g > 0) { const [hx, hy] = headPt(PP, 0.3, 0.1); cc.save(); cc.globalCompositeOperation = 'lighter'; cc.fillStyle = rad(cc, hx + 16, hy + 12, 2, 60, [[0, `rgba(150,200,255,${0.35 * g})`], [1, 'rgba(150,200,255,0)']]); cc.fillRect(hx - 60, hy - 60, 140, 140); cc.restore(); }
  } });
  // the notification
  const k = pop(t, 0.3, 0.3) * (1 - seg(t, 3.0, 3.4));
  if (k > 0) { c.save(); c.globalAlpha = k; c.translate(0, (1 - ease.out(clamp(k))) * -20); rr(c, 300, 40, 360, 64, 14); c.fillStyle = 'rgba(251,246,234,0.96)'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); rr(c, 314, 54, 36, 36, 9); c.fillStyle = P.coral; c.fill(); c.font = `900 22px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText('✕', 332, 73); c.textAlign = 'left'; c.font = `700 13px ${TF}`; c.fillStyle = P.greyD; c.fillText('Client · now', 362, 62); c.font = `900 20px ${TF}`; c.fillStyle = P.coralD; c.fillText('DEAL CANCELLED', 362, 84); c.restore(); }
  breathe(c, 820, 330, t, seg(t, 2.8, 3.2) * (1 - seg(t, 5.0, 5.4)));
}, sfx: [[0.3, 'vibrate', { n: 2 }], [0.35, 'notif', { root: 69, gain: 0.8 }], [1.7, 'thud', { gain: 0.25 }], [2.8, 'whoosh', { dur: 1.4, gain: 0.12, f: 200, f2: 600 }], [4.0, 'whoosh', { dur: 1.2, gain: 0.1, f: 600, f2: 200 }]] });

// 5 HOME: "Bad day at work. Not your fault. Now tell me about yours."
reg({ id: 'home', d: 7.2, tr: 'fade', trd: 0.4, draw(c, t) {
  c0 = c;
  room(c, W, 'night', t, { door: 830, winX: 90, frameX: 470 });
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 520, 260, 20, 520, [[0, 'rgba(255,190,110,0.28)'], [1, 'rgba(255,190,110,0)']]); c.fillRect(0, 0, W, H); c.restore();
  // a floor lamp
  c.fillStyle = '#2a3348'; c.fillRect(196, FLOOR - 240, 6, 240); poly(c, [[170, FLOOR - 240], [228, FLOOR - 240], [214, FLOOR - 280], [184, FLOOR - 280]]); c.fillStyle = P.amber; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke();
  const enter = ease.out(seg(t, 0, 0.8)), kneel = t > 1.1;
  const PXp = lerp(830, 600, enter);
  const kx = lerp(120, 470, ease.out(seg(t, 0.2, 1.0)));
  const fly = seg(t, 4.4, 6.6);
  person(c, { x: kx, y: FLOOR, h: 172, flip: 1, t, style: KID, pose: t < 1.0 ? walk(t * 13, 1.1) : fly > 0 ? { armF: [2.4, 0.2], armB: [2.2, 0.2] } : { armF: [1.6, 0.1], armB: [0.2, 0.2] }, face: { expr: 'happy', look: fly > 0 ? [0.4, -1] : [0.7, -0.4] } });
  const pp = kneel ? (fly > 0 ? { ...KNEEL, armF: [2.3, 0.2], armB: [0.6, 0.4] } : { ...KNEEL, armF: [1.3, 0.3], armB: [0.6, 0.4] }) : walk(t * 9, 0.9);
  papa({ x: PXp, y: FLOOR, h: 300, flip: -1, t, pose: pp, face: { expr: kneel ? 'happy' : 'tired', talk: (t > 1.3 && t < 2.8) || (t > 3.6 && t < 4.6) ? 1 : 0, look: fly > 0 ? [0.3, -1] : [0, 0.6] } });
  // the paper rocket: in the boy's hand, then Papa flies it
  if (fly <= 0) { const [hx, hy] = handAt({ x: kx, y: FLOOR, h: 172, flip: 1, style: KID, pose: t < 1.0 ? walk(t * 13, 1.1) : { armF: [1.6, 0.1] } }); paperRocket(c, hx + 8, hy - 8, -0.1, 1.2); }
  else { const x = lerp(560, 140, fly), y = 260 - Math.sin(fly * Math.PI) * 150 + fly * 60; paperRocket(c, x, y, Math.PI + Math.cos(fly * Math.PI) * 0.5, 1.4); accent(c, 'motion', x + 30, y, 16, t, { col: P.creamL, dir: 1 }); }
  bubble(c, 560, 136, 'BAD DAY AT WORK. *NOT YOUR FAULT.*', pop(t, 1.3), { to: [610, 290], hot: P.tealD, size: 23, max: 360, alpha: 1 - seg(t, 3.3, 3.6) });
  bubble(c, 600, 136, 'NOW TELL ME ABOUT *YOURS.*', pop(t, 3.6), { to: [610, 290], hot: P.tealD, size: 24 });
  if (fly > 0.3) accent(c, 'sparkle', kx + 30, FLOOR - 200, 9, t, { col: P.amberL });
}, sfx: [[0.05, 'door', {}], [0.3, 'run', { n: 3, gain: 0.2 }], [1.3, 'chime', { gain: 0.6 }], [4.4, 'whoosh', { dur: 1.6, gain: 0.3 }], [5.0, 'sparkle', { gain: 0.5 }]] });

eyeShot('e4', 4);

// 6 THE GATE: Pinky's maths
reg({ id: 'gate', d: 10.4, tr: 'fade', trd: 0.45, draw(c, t) {
  c0 = c;
  gateSet(c, t);
  const sitT = 3.2, written = seg(t, 7.6, 8.0);
  // Little Aarav at the gate, watching
  person(c, { x: 112, y: FLOOR, h: 172, flip: 1, t, style: KID, pose: { armF: [1.6, 0.6], armB: [1.4, 0.6] }, face: { expr: written > 0 ? 'happy' : 'neutral', look: [0.8, 0] } });
  gateBars(c);
  // Pinky on the step
  fig(c, { x: 520, y: FLOOR, h: 172, flip: 1, t, style: PINKY, pose: { sit: 24, armF: [1.1, 0.5], armB: [1.0, 0.55], headTilt: written > 0 ? -0.05 : 0.2 }, face: { expr: written > 0 ? 'happy' : 'sad', look: written > 0 ? [-0.6, -0.3] : [0.3, 0.8] } });
  if (written <= 0) { const Pk = { x: 520, y: FLOOR, h: 172, flip: 1, style: PINKY, pose: { sit: 24, headTilt: 0.2 } }; /* small tears */ }
  notebook(c, 556, FLOOR - 52, 0.42, written, t);
  // Papa walks up and sits on the step beside her
  const px = lerp(260, 456, ease.inOut(seg(t, 1.0, 2.6)));
  const pp = t < sitT ? (t < 2.6 && t > 1.0 ? walk(t * 9, 0.9) : STAND) : { sit: 14, legF: [2.0, -1.8], legB: [1.9, -1.75], armF: t > 5.8 && t < 7.6 ? [1.5, 0.8 + Math.sin(t * 8) * 0.15] : [1.2, 0.6], armB: [1.0, 0.6] };
  papa({ x: px, y: t < sitT ? FLOOR : FLOOR - 2, h: 300, flip: 1, t, pose: pp, face: { expr: 'happy', talk: (t > 3.4 && t < 4.8) || (t > 5.8 && t < 7.2) ? 1 : 0, look: [0.6, 0.6] } });
  // Bahadur
  const capOff = t > 8.2;
  fig(c, { x: 720, y: FLOOR, h: 296, flip: -1, t, style: BAHADUR, pose: capOff ? { armF: [1.0, 1.3], armB: [0.2, 0.2], headTilt: 0.1 } : t < 3.4 ? { armF: [0.95, 1.45], armB: [0.9, 1.5], shrug: 0.6 } : { armF: [0.3, 0.3], armB: [0.2, 0.2] }, face: { expr: capOff ? 'happy' : t < 3.4 ? 'hurt' : 'surprised', lid: capOff ? 0.5 : undefined, talk: t > 1.2 && t < 2.8 ? 1 : 0, look: [-0.4, 0.6] } }, { cap: !capOff });
  if (capOff) { const [hx, hy] = handAt({ x: 720, y: FLOOR, h: 296, flip: -1, pose: { armF: [1.0, 1.3] } }); c.save(); c.translate(hx, hy - 6); rr(c, -16, -8, 32, 12, 4); c.fillStyle = '#4b5060'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.restore(); }
  // the notebook, big, when she writes 56
  const ins = pop(t, 7.2, 0.3) * (1 - seg(t, 9.6, 10.0));
  if (ins > 0) { c.save(); c.globalAlpha = ins; notebook(c, 600, 170, 1.15 * (0.85 + 0.15 * ease.back(clamp(ins))), written, t); c.restore(); if (written > 0.5) accent(c, 'sparkle', 690, 120, 12, t, { col: P.amberL }); }
  bubble(c, 760, 140, 'SAHAB, SORRY, SHE\'S *SLOW…*', pop(t, 1.2), { to: [735, 196], hot: P.coralD, size: 21, alpha: 1 - seg(t, 3.2, 3.5) });
  bubble(c, 420, 150, 'SHE\'S NOT SLOW. SHE NEEDS *TIME.*', pop(t, 3.4), { to: [470, 300], hot: P.tealD, size: 22, max: 360, alpha: 1 - seg(t, 5.5, 5.8) });
  bubble(c, 400, 150, '7 × 8… LET\'S COUNT *TOGETHER.*', pop(t, 5.8), { to: [470, 300], hot: P.tealD, size: 22, max: 360, alpha: 1 - seg(t, 7.0, 7.3) });
}, sfx: [[0.3, 'sob', { dur: 1.8, gain: 0.04 }], [1.0, 'steps', { n: 4, gain: 0.15, gap: 0.4 }], [3.4, 'pop', { f: 260, gain: 0.1 }], [5.8, 'tick', { n: 4, gap: 0.35, gain: 0.15 }], [7.6, 'scribble', { n: 6, gain: 0.08 }], [8.0, 'sparkle', { gain: 0.7 }], [8.1, 'chime', { gain: 0.6 }]] });

eyeShot('e5', 5);

// 7 THE COLLAGE: five polaroids around the boy
reg({ id: 'collage', d: 6.6, tr: 'fade', trd: 0.4, draw(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, P.navyM], [1, P.navyD]]); c.fillRect(0, 0, W, H);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, W / 2, 330, 10, 380, [[0, 'rgba(255,190,110,0.2)'], [1, 'rgba(255,190,110,0)']]); c.fillRect(0, 0, W, H); c.restore();
  const z = 1 + 0.25 * ease.in(seg(t, 4.3, 6.6));
  const kid = { x: W / 2, y: 470, h: 210, flip: 1, t, style: KID, pose: STAND, face: { expr: 'neutral', look: [0.5, -0.2] } };
  const [hx, hy, hu] = headAt(kid);
  c.save(); camZoom(c, z, hx + 0.22 * hu, hy, hx + 0.22 * hu, hy);
  person(c, kid);
  const P5 = [[200, 260, -0.2, 'napkin', 'THE NAPKIN'], [340, 150, 0.12, 'badge', 'THE NAME'], [W / 2 + 140, 150, -0.1, 'auto', 'THE AUTO'], [760, 260, 0.18, 'rocket', 'THE ROCKET'], [W / 2 + 230, 420, -0.12, 'book', 'THE MATHS']];
  P5.forEach(([x, y, r, kind, lab], i) => { const k = ease.back(pop(t, 0.3 + i * 0.35, 0.4)); if (k <= 0) return; const fx = lerp(x < W / 2 ? -100 : W + 100, x, clamp(k)); polaroid(c, fx, y, r * (2 - k), 0.85, kind, lab, t); });
  c.restore();
  card(c, 'HE NEVER GAVE A SINGLE *LECTURE.*', W / 2, 60, 34, pop(t, 0.4), { hot: P.amber, alpha: 1 - seg(t, 3.0, 3.3) });
  card(c, 'BUT HIS SON SAW *EVERYTHING.*', W / 2, 60, 36, pop(t, 3.3), { hot: P.amber });
}, sfx: [[0.3, 'paper', { n: 4, gain: 0.2 }], [0.65, 'paper', { n: 4, gain: 0.2 }], [1.0, 'paper', { n: 4, gain: 0.2 }], [1.35, 'paper', { n: 4, gain: 0.2 }], [1.7, 'paper', { n: 4, gain: 0.2 }], [4.3, 'riser', { dur: 2.3, gain: 0.12 }]] });

// 8 TIME JUMP
reg({ id: 'jump', d: 2.8, tr: 'brush', trd: 0.7, draw(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, P.navyM], [1, P.navyD]]); c.fillRect(0, 0, W, H);
  clock(c, W / 2, H / 2 + 20, 120, t * 6, 8, '#f3e9d2', '#cc8424');
  c.fillStyle = 'rgba(11,20,40,0.6)'; c.fillRect(0, 0, W, H);
  card(c, '*25 YEARS LATER*', W / 2, H / 2, 54, pop(t, 0.35), { hot: P.amber, band: false });
}, sfx: [[0, 'whoosh', { dur: 0.7, gain: 0.35 }], [0.4, 'tick', { n: 5, gap: 0.3, gain: 0.25 }]] });

// 9 THE SAME TABLE, 25 years later: Sunny trips; Aarav says his father's words
const S2 = { trip: 1.0, hit: 1.2, quiet: 3.8, say: 4.9, say2: 7.4 };
reg({ id: 'spill2', d: 10.6, tr: 'fade', trd: 0.5, draw(c, t) {
  c0 = c;
  const turned = t > 2.0;
  const push = 1 + 0.03 * seg(t, 0, S2.quiet) + 0.16 * ease.inOut(seg(t, S2.quiet, S2.say)) - 0.16 * ease.inOut(seg(t, S2.say2 + 1.4, S2.say2 + 2.6));
  c.save(); camZoom(c, push, 600, 250);
  restaurant(c, t, { old: true, turn: t > S2.hit && t < 6 });
  chair(c, 330, 1, FLOOR - 70); chair(c, 610, -1);
  // Grandpa behind the table, Vihaan left, Aarav right
  fig(c, { x: 480, y: FLOOR - 20, h: 290, flip: 1, t, style: GRANDPA, pose: { sit: 25, armF: [1.2, 0.5], armB: [1.1, 0.5], headTilt: t > S2.say ? -0.05 : 0 }, face: { expr: t > S2.say ? 'happy' : t > S2.hit ? 'surprised' : 'happy', look: [0.6, 0], lid: t > S2.say2 ? 0.55 : undefined } }, { stache: '#efeae4' });
  person(c, { x: 330, y: FLOOR - 20, h: 160, flip: 1, t, style: SON, pose: { ...SEAT, armF: [1.1, 0.5], armB: [1.0, 0.5] }, face: { expr: t > S2.hit && t < 3 ? 'surprised' : 'neutral', look: [0.9, -0.4] } });
  const ap = !turned ? { ...SEAT, armF: [1.2, 0.5], armB: [1.1, 0.5] } : t > S2.say && t < S2.say2 - 0.2 ? { sit: 25, armF: [1.7, -0.7], armB: [0.9, 0.9] } : t > S2.say2 ? { sit: 25, armF: [1.45, 0.05], armB: [0.8, 0.9] } : { sit: 25, armF: [0.9, 1.0], armB: [0.8, 0.9] };
  fig(c, { x: 610, y: FLOOR, h: 300, flip: turned ? 1 : -1, t, pose: ap, face: { expr: t < S2.hit ? 'happy' : t < S2.quiet ? 'surprised' : t < S2.say ? 'neutral' : 'happy', talk: (t > S2.say && t < S2.say + 1.2) || (t > S2.say2 && t < S2.say2 + 1.6) ? 1 : 0, look: turned ? [0.5, 0] : [0, 0.2] } }, { wet: t > S2.hit ? 1 - 0.5 * seg(t, S2.say, S2.say2) : 0 });
  restTable(c);
  let sp;
  if (t < S2.trip) sp = { x: lerp(960, 800, t / S2.trip), flip: -1, pose: { ...walk(t * 12, 0.9), armF: [1.5, 0.35], armB: [1.3, 0.4] }, face: { expr: 'neutral' } };
  else if (t < 1.8) sp = { x: 792, flip: -1, pose: { lean: 0.6, armF: [1.0, 0.25], armB: [0.85, 0.3], legB: [-0.7, -0.2] }, face: { expr: 'surprised' } };
  else sp = { x: 790, flip: -1, pose: { armF: [0.9, 1.5], armB: [0.85, 1.55], shrug: 0.8, headTilt: 0.12 }, face: { expr: t > S2.say2 + 1.4 ? 'happy' : 'hurt', look: [-0.2, 0.4] } };
  fig(c, { y: FLOOR, h: 285, t, style: SUNNY, ...sp }, { badge: 'SUNNY' });
  if (t < S2.trip) { const [hx, hy] = handAt({ y: FLOOR, h: 285, style: SUNNY, ...sp }); tray(c, hx - 8, hy - 6); }
  else if (t < S2.hit + 0.4) { const k = seg(t, S2.trip, S2.hit + 0.4); tray(c, lerp(750, 700, k), lerp(FLOOR - 190, FLOOR - 4, ease.in(k)), k * 3.2, t < S2.hit); }
  else fallenTray(c, 700, FLOOR + 4);
  splashDrops(c, 640, FLOOR - 160, seg(t, S2.hit - 0.05, S2.hit + 0.75));
  if (t > 1.8) { const k = ease.out(seg(t, 1.8, 2.4)); fig(c, { x: lerp(1010, 885, k), y: FLOOR, h: 305, flip: -1, t, style: MANAGER2, pose: k < 1 ? walk(t * 11, 0.9) : t < S2.say ? { armF: [2.3, 0.5], handF: 'point', armB: [0.1, 0.2] } : { armF: [0.3, 0.4], armB: [0.1, 0.2] }, face: { expr: t < S2.quiet ? 'annoyed' : 'surprised', talk: t > 2.2 && t < 3.4 ? 1 : 0, look: [0, 0.3] } }, { tie: P.teal }); }
  if (t > S2.say2) { const k = ease.inOut(seg(t, S2.say2 + 0.4, S2.say2 + 1.2)); const [ax, ay] = handAt({ x: 610, y: FLOOR, h: 300, flip: 1, pose: ap }); napkin(c, lerp(ax + 6, 726, k), lerp(ay - 4, FLOOR - 150, k), k * 0.5); }
  c.restore();
  // the quiet beat: everyone looks at Aarav
  if (t > S2.quiet && t < S2.say) { c.save(); c.globalAlpha = 0.25 * Math.sin(seg(t, S2.quiet, S2.say) * Math.PI); c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.restore(); }
  bubble(c, 800, 118, '*OYE!* WHAT IS—', pop(t, 2.2), { to: [880, 176], hot: P.coralD, size: 23, alpha: 1 - seg(t, S2.quiet - 0.3, S2.quiet) });
  bubble(c, 560, 120, 'ARRE, KOI BAAT *NAHI.*', pop(t, S2.say), { to: [640, 196], hot: P.tealD, size: 25, alpha: 1 - seg(t, S2.say2 - 0.3, S2.say2) });
  bubble(c, 540, 120, 'IT\'S JUST WATER. ARE *YOU* OKAY?', pop(t, S2.say2), { to: [640, 196], hot: P.tealD, size: 23, max: 360 });
}, sfx: [[0.1, 'steps', { n: 3, gain: 0.18, gap: 0.27 }], [1.0, 'whoosh', { dur: 0.3, gain: 0.3 }], [1.2, 'splash', { gain: 0.7 }], [1.25, 'clank', { n: 2, gap: 0.14 }], [1.9, 'steps', { n: 3, gain: 0.25, gap: 0.22 }], [2.2, 'hit', { gain: 0.35 }], [3.8, 'heartbeat', { n: 1, gain: 0.4 }], [4.9, 'chime', { gain: 0.8 }]] });

// 10 THE BILL, again: "Thank you, Sunny bhaiya." Grandpa's hand
reg({ id: 'bill2', d: 6.2, tr: 'cut', draw(c, t) {
  c0 = c;
  c.save(); camZoom(c, 1.25, 600, 300, W / 2, H / 2 + 20);
  restaurant(c, t, { old: true }); chair(c, 610, -1);
  const lean = t > 0.3 && t < 2.2, pat = t > 3.0;
  fig(c, { x: 480, y: FLOOR - 20, h: 290, flip: 1, t, style: GRANDPA, pose: pat ? { sit: 25, lean: 0.12, armF: [1.55, 0.05], armB: [1.1, 0.5] } : { sit: 25, armF: [1.2, 0.5], armB: [1.1, 0.5] }, face: { expr: 'happy', lid: 0.5, look: [0.6, 0] } }, { stache: '#efeae4' });
  if (t > 2.6) tearsDrop(c, { x: 480, y: FLOOR - 20, h: 290, flip: 1, style: GRANDPA, pose: { sit: 25 } }, t, seg(t, 2.6, 3.2));
  fig(c, { x: 610, y: FLOOR, h: 300, flip: 1, t, pose: lean ? { sit: 25, lean: 0.2, armF: [1.3, 0.3], armB: [0.8, 0.9] } : { sit: 25, armF: [1.25, 0.25], armB: [0.8, 0.9] }, face: { expr: 'happy', talk: t > 1.0 && t < 2.4 ? 1 : 0, look: lean ? [0.6, 0.3] : [0.4, -0.2] } }, { wet: 0.4 });
  restTable(c, { bill: 530, notes: t > 2.2, glasses: false });
  fig(c, { x: 795, y: FLOOR, h: 285, flip: -1, t, style: SUNNY, pose: { armF: [0.3, 0.6], armB: [0.2, 0.4] }, face: { expr: t > 2.4 ? 'happy' : 'neutral', look: [-0.2, 0.3] } }, { badge: 'SUNNY' });
  if (pat) accent(c, 'pop', 540, FLOOR - 140, 16, t, { col: P.amberL, k: 1 - seg(t, 3.0, 3.8) });
  c.restore();
  bubble(c, 470, 110, 'THANK YOU, *SUNNY* BHAIYA.', pop(t, 1.0), { to: [500, 210], hot: P.tealD, size: 26 });
}, sfx: [[2.2, 'coins', { n: 6 }], [2.5, 'chime', { gain: 0.5, notes: [79, 83] }], [3.0, 'pop', { f: 220, gain: 0.08 }]] });
function tearsDrop(c, Pp, t, k) { const [x, y] = headPt({ ...Pp, t }, 0.12, 0.08); c.save(); c.globalAlpha = k; const ph = (t * 0.8) % 1; ell(c, x, y + ph * 18, 3, 4.5); c.fillStyle = '#bfe6f2'; c.fill(); c.restore(); }

// 11 THE MATCH CUT: Vihaan's eyes -> Little Aarav's eyes -> Vihaan; the counter starts again at 1
reg({ id: 'match', d: 4.6, tr: 'fade', trd: 0.3, draw(c, t) {
  if (t < 1.4) eyes(c, t, SON, { p: t / 1.4, seed: 9 });
  else if (t < 2.8) eyes(c, t, KID, { p: (t - 1.4) / 1.4, seed: 1, memory: true });
  else eyes(c, t, SON, { p: (t - 2.8) / 1.8, seed: 9, expr: 'happy' });
  if (t > 1.38 && t < 1.5) { c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(0, 0, W, H); }
  if (t > 2.78 && t < 2.9) { c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(0, 0, W, H); }
}, sfx: [[1.4, 'swish', { gain: 0.25 }], [2.8, 'swish', { gain: 0.25 }], [3.0, 'pop', { f: 360, gain: 0.16 }]] });

// 12 THE PULL-OUT: three generations through the window
reg({ id: 'pullout', d: 6.9, tr: 'cut', draw(c, t) {
  c0 = c;
  const z = lerp(1.9, 1, ease.inOut(seg(t, 0, 5.8)));
  c.save(); camZoom(c, z, 480, 280);
  // the facade at night
  c.fillStyle = '#2a2026'; c.fillRect(-80, -80, W + 160, H + 160);
  for (let y = -60; y < H; y += 26) for (let x = -80 + ((y / 26) % 2) * 24; x < W + 80; x += 48) { rr(c, x, y, 44, 22, 2); c.fillStyle = (x + y) % 3 ? '#4a3036' : '#553840'; c.fill(); }
  // the window with the interior inside it
  c.save(); rr(c, 180, 110, 600, 330, 8); c.clip();
  c.save(); c.translate(180, 110); c.scale(0.625, 0.625);
  restaurant(c, t, { old: true }); chair(c, 330, 1, FLOOR - 70); chair(c, 610, -1);
  fig(c, { x: 480, y: FLOOR - 20, h: 290, flip: 1, t, style: GRANDPA, pose: { sit: 25, armF: [1.55, 0.05], armB: [1.1, 0.5] }, face: { expr: 'happy', lid: 0.5, look: [0.6, 0] } }, { stache: '#efeae4' });
  person(c, { x: 330, y: FLOOR - 20, h: 160, flip: 1, t, style: SON, pose: { ...SEAT, armF: [1.1, 0.5], armB: [1.0, 0.5] }, face: { expr: 'happy', look: [0.9, -0.4] } });
  fig(c, { x: 610, y: FLOOR, h: 300, flip: -1, t, pose: { ...SEAT, armF: [1.2, 0.5], armB: [1.1, 0.5] }, face: { expr: 'happy', look: [0, 0.2], talk: Math.sin(t * 2) > 0.6 ? 0.6 : 0 } });
  restTable(c);
  c.restore(); c.restore();
  rr(c, 180, 110, 600, 330, 8); c.lineWidth = 12; c.strokeStyle = '#1a1215'; c.stroke(); c.beginPath(); c.moveTo(480, 110); c.lineTo(480, 440); c.lineWidth = 8; c.stroke();
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 480, 280, 40, 520, [[0, 'rgba(255,190,110,0.16)'], [1, 'rgba(255,190,110,0)']]); c.fillRect(-80, -80, W + 160, H + 160); c.restore();
  // a neon sign
  c.font = `900 26px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.save(); c.shadowColor = P.amber; c.shadowBlur = 18; c.fillStyle = P.amberL; c.fillText('FAMILY RESTAURANT', 480, 76); c.restore();
  c.fillStyle = '#1a1d28'; c.fillRect(-80, FLOOR + 10, W + 160, H);
  c.restore();
  card(c, 'AND NOW… HIS SON IS *WATCHING.*', W / 2, 500, 34, pop(t, 0.6), { hot: P.amber });
}, sfx: [[0.6, 'piano', { notes: [72, 76, 79], gap: 0.15, gain: 0.6 }]] });

// 13 OUTSIDE: Vihaan helps a street kid with his marbles
reg({ id: 'outside', d: 6.2, tr: 'fade', trd: 0.5, draw(c, t) {
  c0 = c;
  sky(c, '#0b1428', '#1c2b4b'); skyline(c, 44, '#141d33', 'rgba(251,208,140,0.6)');
  // restaurant door with warm light
  rr(c, 640, 96, 300, FLOOR - 96, 4); c.fillStyle = '#4a3036'; c.fill();
  rr(c, 720, 230, 120, FLOOR - 230, 4); c.fillStyle = '#fbd08c'; c.fill(); c.lineWidth = 4; c.strokeStyle = P.ink; c.stroke();
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,200,120,0.12)'; poly(c, [[720, FLOOR], [840, FLOOR], [920, H], [600, H]]); c.fill(); c.fillStyle = rad(c, 780, 360, 10, 300, [[0, 'rgba(255,200,120,0.25)'], [1, 'rgba(255,200,120,0)']]); c.fillRect(480, 0, 480, H); c.restore();
  c.font = `900 18px ${TF}`; c.textAlign = 'center'; c.save(); c.shadowColor = P.amber; c.shadowBlur = 14; c.fillStyle = P.amberL; c.fillText('FAMILY RESTAURANT', 790, 132); c.restore();
  asphalt(c, false); streetLamp(c, 120);
  // Aarav and Grandpa in the doorway
  fig(c, { x: 840, y: FLOOR, h: 290, flip: -1, t, style: GRANDPA, pose: { armF: [0.2, 0.3], armB: [0.1, 0.2] }, face: { expr: 'happy', lid: 0.5, look: [-0.3, 0.6] } }, { stache: '#efeae4' });
  fig(c, { x: 752, y: FLOOR, h: 300, flip: -1, t, pose: { armF: [0.3, 0.6], armB: [0.1, 0.2] }, face: { expr: 'happy', look: [-0.3, 0.6] } });
  // the kids and the marbles
  const pick = seg(t, 0.6, 5.0);
  marbles(c, pick, t);
  person(c, { x: 360, y: FLOOR, h: 150, flip: 1, t, style: STREETKID, pose: { ...KNEEL, sit: 30, armF: [1.0 + Math.sin(t * 5) * 0.2, 0.3], armB: [0.8, 0.3] }, face: { expr: t > 3 ? 'happy' : 'sad', look: [0.4, 0.8] } });
  person(c, { x: 500, y: FLOOR, h: 150, flip: -1, t, style: SON, pose: { ...KNEEL, sit: 30, armF: [1.1 + Math.sin(t * 5 + 1) * 0.2, 0.3], armB: [0.8, 0.3] }, face: { expr: 'happy', look: [0.4, 0.8] } });
  if (t > 3.2) accent(c, 'sparkle', 430, FLOOR - 140, 10, t, { col: P.amberL });
  card(c, 'THE LESSON KEPT *GOING.*', W / 2, 62, 38, pop(t, 2.4), { hot: P.amber });
}, sfx: [[0.6, 'tick', { n: 6, gap: 0.5, gain: 0.12 }], [2.4, 'pop', { f: 260, gain: 0.12 }], [3.2, 'sparkle', { gain: 0.5 }]] });

// 14 THE MORAL
reg({ id: 'moral', d: 7.0, tr: 'fade', trd: 0.8, draw(c, t, S) {
  moralCard(c, t, S.dur, ['KIDS DON\'T DO WHAT YOU *SAY.*', 'THEY DO WHAT YOU *DO.*'], { art: (c, t) => {
    person(c, { x: W / 2 - 50, y: 528, h: 130, flip: 1, t, style: KID, pose: { armF: [0.2, 0.2], armB: [0.1, 0.2] }, face: { expr: 'happy' }, shadow: false });
    person(c, { x: W / 2 + 50, y: 528, h: 122, flip: -1, t, style: SON, pose: { armF: [0.2, 0.2], armB: [0.1, 0.2] }, face: { expr: 'happy' }, shadow: false });
  } });
}, sfx: moralSfx(2) });

// eye-counter events (absolute times)
for (const s of shots) if (s._eye) EYE.push([START[s.id] + 0.2, s._eye, P.amber]);
const EYE_HIDE = [START.jump, START.match + 3.0];
EYE.push([START.match + 3.0, 1, P.tealL]);
function eyeCounter(c, T) {
  if (T < EYE[0][0] || (T >= EYE_HIDE[0] && T < EYE_HIDE[1]) || T >= START.moral) return;
  let cur = EYE[0]; for (const e of EYE) if (T >= e[0]) cur = e;
  const age = T - cur[0], k = age < 0.3 ? ease.back(clamp(age / 0.3)) : 1, x = W - 86, y = 30;
  c.save(); c.translate(x, y); c.scale(0.7 + 0.3 * k + (age < 0.3 ? 0.15 * Math.sin(age / 0.3 * Math.PI) : 0), 0.7 + 0.3 * k + (age < 0.3 ? 0.15 * Math.sin(age / 0.3 * Math.PI) : 0));
  rr(c, -46, -18, 92, 36, 18); c.fillStyle = 'rgba(8,12,28,0.6)'; c.fill(); c.lineWidth = 2; c.strokeStyle = rgba(cur[2], 0.8); c.stroke();
  c.beginPath(); c.moveTo(-34, 0); c.quadraticCurveTo(-18, -14, -2, 0); c.quadraticCurveTo(-18, 14, -34, 0); c.closePath(); c.fillStyle = '#fbf6ea'; c.fill(); circ(c, -18, 0, 5); c.fillStyle = P.navy; c.fill();
  c.font = `900 20px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = cur[2]; c.fillText(String(cur[1]), 22, 1);
  c.restore();
}

// ================================================================= the reel
export default {
  ...REEL,
  slug: 'psych4-his-son-was-watching',
  shots,
  cover: 4.4,
  overlay: (c, T) => eyeCounter(c, T),
  music: tl => { const m = lightMusic(tl, 'spill2', 'moral'); const s2 = tl.at('spill2').start, b2 = tl.at('bill2').start; m.dyn = [[s2 + S2.quiet - 0.2, 0.06, 0.12], [s2 + S2.say + 0.1, 0.7, 0.6], [b2 + 0.4, 1.15, 0.7], [tl.at('moral').start, 0.8, 0.5]]; return m; },
  ambience: tl => [
    { type: 'crowd', from: 0, to: tl.at('spill').start + 1.0, gain: 0.45 }, { type: 'crowd', from: tl.at('spill').start + 6.0, to: tl.at('parking').start, gain: 0.45 },
    { type: 'city', from: tl.at('parking').start, to: tl.at('carnight').start, gain: 0.5 }, { type: 'night', from: tl.at('carnight').start, to: tl.at('gate').start, gain: 0.4 },
    { type: 'city', from: tl.at('gate').start, to: tl.at('collage').start, gain: 0.35 },
    { type: 'crowd', from: tl.at('spill2').start, to: tl.at('spill2').start + S2.hit, gain: 0.45 }, { type: 'crowd', from: tl.at('spill2').start + S2.say2, to: tl.at('pullout').start, gain: 0.4 },
    { type: 'night', from: tl.at('pullout').start, to: tl.at('moral').start, gain: 0.4 },
  ],
};
