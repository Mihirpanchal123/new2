// Shared pieces for the 3-part series "बंदर का पंजा" (stories/spaw1..3.mjs), adapted from W.W. Jacobs' "The Monkey's Paw"
// (1902, public domain). Script: tools/psych-reels/scripts/monkeys-paw.md. Cinematic cel-shaded night look (adult.mjs
// full bodies + face.mjs close-ups; no chalk, no CCTV): warm angithi / candle / diya light against cold blue night.
// The cast, the old-city house (front room, door, stairs, the shelf with the urn), the paw with three curling fingers,
// the wish counter, close-ups (angithi, notice, cheque, bolt, door gap, urn), the gali, memories, and the sequencer.
import { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, rr, ell, circ, poly, title, cam } from './engine.mjs';
import { person, walk, handAt, joints, cel, S, phone, impact } from './adult.mjs';
import { bust, X, keys, blink, headPt, INK } from './face.mjs';
import { card, bigTitle, sky } from './isdaltoon.mjs';
import { wordAt } from './horror.mjs';
import { CORAL, AMBER, TEAL, AARAV_B, MUMMY, PAPA, mummy, W_, pop, talk, view, prepLines } from './dadaji.mjs';

export const TAU = Math.PI * 2;
export { CORAL, AMBER, TEAL, AARAV_B, MUMMY, PAPA, mummy, W_, pop, talk, view, prepLines };
export const ASH = '#9a948c', FIRE = '#ff8a3a', NAVY = '#0b1222';

// ---------------------------------------------------------------- the cast
// Mishra uncle: a retired army man, ~65, white hair, a thick white moustache, an olive shirt and a maroon muffler
export const MISHRA = {
  skin: '#a9714c', hair: '#e8e3da', hairHi: '#ffffff', iris: '#2a1a10',
  fw: 0.36, jaw: 0.3, chinW: 0.13, chinY: 0.5, cheekY: 0.12,
  eyeX: 0.152, eyeY: -0.01, eyeW: 0.058, eyeH: 0.03, browY: -0.11, browW: 0.05, noseY: 0.172, mouthY: 0.318, mouthW: 0.1,
  hairStyle: 'slick', stache: 'thick', beard: null, bags: 0.8, age: 1, neckW: 0.15, shW: 1.0, body: 'shirt', shirt: '#56603e', tee: '#d8cfb8',
};
export function mishra(c, P) {
  bust(c, MISHRA, P);
  // the muffler, wrapped round the neck
  c.save(); c.translate(P.x, P.y); c.scale(P.s, P.s);
  cel(c, () => { c.beginPath(); c.ellipse(0, 0.86, 0.3, 0.1, 0, 0, TAU); }, '#7a2e30', '#561e20', [0.03, 0], 0.011);
  cel(c, () => rr(c, 0.06, 0.86, 0.14, 0.62, 0.04), '#7a2e30', '#561e20', [0.02, 0], 0.011);
  c.strokeStyle = 'rgba(255,220,200,0.25)'; c.lineWidth = 0.008; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(0.08, 1.0 + i * 0.12); c.lineTo(0.18, 1.0 + i * 0.12); c.stroke(); }
  c.restore();
}
// the factory man: dark uniform shirt, neat hair
export const FMAN = {
  skin: '#b07a52', hair: '#1a1416', hairHi: '#4a3e44', iris: '#2a1a10',
  fw: 0.355, jaw: 0.29, chinW: 0.12, chinY: 0.5, cheekY: 0.11,
  eyeX: 0.152, eyeY: -0.01, eyeW: 0.06, eyeH: 0.032, browY: -0.112, browW: 0.042, noseY: 0.17, mouthY: 0.31, mouthW: 0.094,
  hairStyle: 'side', stache: null, beard: 'stubble', bags: 0.4, neckW: 0.15, shW: 1.0, body: 'shirt', shirt: '#2f3d5c', tee: '#cfd6e0',
};
// full bodies (adult.mjs styles)
export const PAPA_FULL = { skin: '#b87c56', hair: '#2a2224', hairStyle: 'neat', top: '#e9e1cf', jacket: '#4a5266', pants: '#34343e', shoes: '#3a2a20', sole: '#2a1c14' };
export const MUMMY_FULL = { skin: '#c99068', hair: '#2a2228', hairStyle: 'bun', top: '#cc8424', kurta: true, pants: '#b8741e', dupatta: '#efd9a8', shoes: '#5a3a2a', sole: '#3a2418', neckline: true };
export function papaFull(c, t, x, y, h, o = {}) {
  const wk = o.walk || 0, wp = wk > 0 ? walk(t * 6, 0.8 * wk) : {};
  const P = { x, y, h, t, flip: o.flip ?? 1, style: PAPA_FULL, pose: { ...wp, ...(o.pose || {}) }, face: { expr: o.expr || 'happy', look: o.look || [1, 0] }, alpha: o.alpha ?? 1 };
  person(c, P);
  if (o.tiffin) { const [hx, hy] = handAt(P, 'B'); cel(c, () => rr(c, hx - 9 * h / 300, hy, 18 * h / 300, 22 * h / 300, 3), '#c9ced6', '#9aa0aa', [3, 0], 1.6); }
  return P;
}
export function mummyFull(c, t, x, y, h, o = {}) {
  const wk = o.walk || 0, wp = wk > 0 ? walk(t * (o.run ? 9 : 6), (o.run ? 1.1 : 0.8) * wk) : {};
  const P = { x, y, h, t, flip: o.flip ?? 1, style: MUMMY_FULL, pose: { ...wp, lean: o.run ? 0.12 : 0, ...(o.pose || {}) }, face: { expr: o.expr || 'neutral', look: o.look || [1, 0] }, alpha: o.alpha ?? 1 };
  person(c, P); return P;
}

// ---------------------------------------------------------------- the paw: a dried monkey's hand, three long fingers
// (x, y) = the wrist; s = its length in px; o.rot = rotation (0 = fingers up); o.up = [f1, f2, f3]: 1 = straight, 0 = curled
// into the palm; o.burn 0..1 = blackened with embers; o.writhe = a living twitch
export function paw(c, x, y, s, o = {}) {
  const up = o.up || [1, 1, 1], t = o.t || 0, wr = o.writhe || 0, burn = o.burn || 0;
  const skin = mix('#5a3a26', '#1a1210', burn * 0.85), hi = mix('#8a6040', '#3a2418', burn), u = s / 100;
  c.save(); c.translate(x, y); c.rotate((o.rot || 0) + wr * Math.sin(t * 9) * 0.12); c.scale(o.flip || 1, 1);
  // the wrist stump (bound with old thread) and the palm
  cel(c, () => { c.beginPath(); c.moveTo(-11 * u, 0); c.quadraticCurveTo(-16 * u, -26 * u, -15 * u, -44 * u); c.quadraticCurveTo(0, -52 * u, 15 * u, -44 * u); c.quadraticCurveTo(16 * u, -26 * u, 11 * u, 0); c.closePath(); }, skin, S(skin, 0.5), [3 * u, 0], Math.max(1.4, 2.2 * u));
  c.strokeStyle = mix('#c9a46a', '#3a2a1a', burn); c.lineWidth = 2.2 * u; for (const yy of [-5, -10]) { c.beginPath(); c.moveTo(-11 * u, yy * u); c.quadraticCurveTo(0, (yy + 3) * u, 11 * u, yy * u); c.stroke(); }
  // wrinkles on the palm
  c.strokeStyle = rgba('#120a08', 0.5); c.lineWidth = 1.1 * u; for (const [a, b] of [[-9, -30], [-6, -38], [-10, -22]]) { c.beginPath(); c.moveTo(a * u, b * u); c.quadraticCurveTo(0, (b - 3) * u, -a * u, b * u); c.stroke(); }
  // a shrivelled thumb, always curled
  finger(c, [-14 * u, -30 * u], -1.2, [0.55, 0.9], 12 * u, 2.6 * u, skin, hi, 0, t, wr);
  // three fingers: their base angles, and how far each joint bends when curled
  [[-8, -0.16], [0, 0], [8, 0.16]].forEach(([bx, a], i) => {
    const k = 1 - clamp(up[i] ?? 1), tw = wr * Math.sin(t * 11 + i * 1.7) * 0.15;
    finger(c, [bx * u, -46 * u], a + tw, [k * 1.15, k * 1.35, k * 1.2], 17 * u, 2.9 * u, skin, hi, burn, t, wr);
  });
  if (burn > 0) { c.globalCompositeOperation = 'screen'; c.fillStyle = rad(c, 0, -40 * u, 2, 60 * u, [[0, `rgba(255,120,40,${0.35 * burn})`], [1, 'rgba(255,120,40,0)']]); c.fillRect(-70 * u, -120 * u, 140 * u, 140 * u); }
  c.restore();
}
// one finger: three bones from base, pointing along ang (0 = up), each joint bending forward by bend[j]
function finger(c, base, ang, bend, len, w, skin, hi, burn, t, wr) {
  const pts = [base]; let a = ang, [px, py] = base;
  for (let j = 0; j < 3; j++) { a += bend[j]; const L = len * [1, 0.8, 0.62][j]; px += Math.sin(a) * L; py -= Math.cos(a) * L; pts.push([px, py]); }
  c.lineCap = 'round'; c.lineJoin = 'round';
  const path = () => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); };
  path(); c.strokeStyle = INK; c.lineWidth = w * 2 + 2.4; c.stroke();
  path(); c.strokeStyle = skin; c.lineWidth = w * 2; c.stroke();
  path(); c.strokeStyle = rgba(hi, 0.6); c.lineWidth = w * 0.6; c.stroke();
  for (let j = 1; j < 3; j++) { circ(c, pts[j][0], pts[j][1], w * 1.08); c.fillStyle = skin; c.fill(); c.lineWidth = 1.2; c.strokeStyle = INK; c.stroke(); }
  // the nail
  const [tx, ty] = pts[3]; circ(c, tx, ty, w * 0.7); c.fillStyle = mix('#d8c8a8', '#4a3a2a', burn); c.fill(); c.lineWidth = 1; c.strokeStyle = INK; c.stroke();
  if (burn > 0.3) { const r = rng(Math.floor(t * 12) + Math.round(base[0])); for (let i = 0; i < 2; i++) { const q = pts[1 + (r() * 2 | 0)]; circ(c, q[0] + (r() - 0.5) * w, q[1], w * 0.4); c.fillStyle = `rgba(255,${120 + r() * 80 | 0},40,${0.8 * burn})`; c.fill(); } }
}
// the wish counter: a small paw top-right (the top-left corner belongs to the channel handle); fingers = [f1, f2, f3]
export function pawCounter(c, t, fingers, k = 1) {
  if (k <= 0) return;
  c.save(); c.globalAlpha *= k;
  c.beginPath(); c.roundRect(478, 84, 46, 62, 12); c.fillStyle = 'rgba(0,0,0,0.45)'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = 'rgba(244,169,64,0.6)'; c.stroke();
  paw(c, 501, 138, 46, { up: fingers, t });
  c.restore();
}
// a finger curling, over a time window: 1 before a, 0 after a + d
export const curl = (t, a, d = 0.5) => 1 - E(t, a, a + d, ease.inOut);

// ---------------------------------------------------------------- light
// a warm glow added on top (screen)
export function glow(c, x, y, r, col, a) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = rad(c, x, y, 2, r, [[0, rgba(col, a)], [1, rgba(col, 0)]]); c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); }
// darkness: multiply the frame towards night blue, leaving pools of light (lights = [[x, y, r], ...])
export function dark(c, k, lights = []) {
  if (k <= 0) return;
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = mix('#ffffff', '#1a2440', k); c.fillRect(0, 0, W, H); c.restore();
  for (const [x, y, r, col, a] of lights) glow(c, x, y, r, col || AMBER, (a ?? 0.5) * k);
}
export function vignette(c, a = 0.7) { c.fillStyle = rad(c, W / 2, H / 2, 160, 640, [[0, 'rgba(0,0,0,0)'], [1, `rgba(3,5,10,${a})`]]); c.fillRect(0, 0, W, H); }
// a flicker 0.85..1 for flames
export const flick = (t, s = 1) => 0.88 + 0.12 * noise1(t * 7 + s * 13);
// sparks rising from (x, y)
export function sparks(c, t, x, y, n = 18, spread = 60, k = 1) {
  if (k <= 0) return;
  for (let i = 0; i < n; i++) { const r = rng(i * 37 + 3), ph = (t * (0.5 + r() * 0.6) + r()) % 1; const sx = x + (r() - 0.5) * spread + Math.sin(ph * 6 + i) * 8, sy = y - ph * (120 + r() * 120);
    circ(c, sx, sy, 1.5 + r() * 1.6); c.fillStyle = `rgba(255,${150 + r() * 80 | 0},60,${(1 - ph) * k})`; c.fill(); }
}
// ash drifting (pushed in under the door, blown away by wind): from (x, y), flowing in direction dx, k = amount
export function ashPuff(c, t, x, y, w, k = 1, dx = 0, dy = -0.2) {
  if (k <= 0) return;
  for (let i = 0; i < 70; i++) { const r = rng(i * 53 + 11), ph = (t * (0.15 + r() * 0.25) + r()) % 1;
    const px = x + r() * w + dx * ph * 120 + Math.sin(t * 2 + i) * 4, py = y - ph * 30 * (1 + r()) + dy * ph * 80;
    circ(c, px, py, 1.2 + r() * 2.4); c.fillStyle = `rgba(190,184,176,${(1 - ph) * 0.7 * k})`; c.fill(); }
}

// ---------------------------------------------------------------- the front room (wide): the door on the right, the stairs
// on the left, the shelf with the urn on the back wall, the angithi on the floor, a hanging bulb
// o: fire (angithi 0..1), notice, shrine (urn + photo + diya), urnOpen, open (doors 0..1), bulb (0..1), candle, dawn,
//    topBolt (0 = shut .. 1 = open), shake (knock), ash (under the door), stool (x or null), hidePaw
export const ROOM = { wall: '#5a5d6e', wallD: '#454858', floor: '#5d5048', floorL: '#6e6058', wood: '#6a4630', frame: '#8a6a40' };
export function frontRoom(c, t, o = {}) {
  const P = ROOM;
  // back wall with old plaster patches, a skirting line; the floor (stone tiles)
  c.fillStyle = lin(c, 0, 0, 0, 640, [[0, mix(P.wall, '#000', 0.25)], [1, P.wall]]); c.fillRect(0, 0, W, 640);
  const r = rng(5); c.fillStyle = 'rgba(0,0,0,0.06)'; for (let i = 0; i < 9; i++) { ell(c, r() * W, 80 + r() * 480, 20 + r() * 50, 10 + r() * 30); c.fill(); }
  c.fillStyle = mix(P.wall, '#000', 0.35); c.fillRect(0, 622, W, 18);
  c.fillStyle = lin(c, 0, 640, 0, H, [[0, P.floor], [1, P.floorL]]); c.fillRect(0, 640, W, H - 640);
  c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 1.5; for (const y of [676, 726, 796, 886]) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(70 * i - 20, 640); c.lineTo(lerp(-240, W + 240, i / 7), H); c.stroke(); }
  // a calendar
  cel(c, () => rr(c, 222, 150, 70, 92, 2), '#efe4cc', '#cdbf9e', [3, 0], 1.8); c.fillStyle = CORAL; c.fillRect(226, 154, 62, 22);
  c.fillStyle = 'rgba(60,40,30,0.5)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) c.fillRect(230 + j * 12, 184 + i * 13, 7, 6);
  // the stairs on the left, rising to the top floor (a wooden rail)
  for (let i = 0; i < 9; i++) { const sx = -10 + i * 0, sy = 640 - i * 44, w = 150 - i * 6; cel(c, () => rr(c, sx, sy - 44, w, 44, 2), mix(P.wallD, '#000', i * 0.03), S(P.wallD, 0.4), [0, 4], 1.8); }
  c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(160, 600); c.lineTo(110, 250); c.stroke(); c.strokeStyle = P.wood; c.lineWidth = 3.5; c.stroke();
  for (let i = 0; i < 6; i++) { const k = i / 5; c.strokeStyle = INK; c.lineWidth = 2.4; c.beginPath(); c.moveTo(lerp(160, 110, k), lerp(600, 250, k)); c.lineTo(lerp(152, 104, k), lerp(640, 300, k) ); c.stroke(); }
  // the shelf (an alcove) with the urn, the diya and Papa's garlanded photo
  cel(c, () => rr(c, 196, 300, 112, 120, 4), mix(P.wall, '#000', 0.4), S(P.wall, 0.6), [4, 0], 2);
  cel(c, () => rr(c, 188, 414, 128, 10, 2), P.wood, S(P.wood, 0.4), [0, 3], 1.8);
  if (o.shrine) {
    photoFrame(c, 206, 312, 40, 54, ROOM);
    urn(c, 272, 412, 26, { open: o.urnOpen });
    diya(c, 226, 412, 8, t, o.diya ?? 1);
  }
  // the door (double, wooden) on the right; the doors swing inwards (open 0..1)
  door(c, t, 330, 226, 176, 396, o);
  // the hanging bulb
  c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(300, 0); c.lineTo(300, 70); c.stroke();
  cel(c, () => circ(c, 300, 84, 12), o.bulb > 0 ? '#fff4c8' : '#8a8a80', '#6a6a60', [2, 0], 1.6);
  // the angithi: an iron bowl on three legs, full of coals
  if (o.angithi !== false) angithi(c, t, 120, 760, 1, o.fire || 0);
  if (o.stool != null) stool(c, o.stool, 622);
}
// the double door, (x, y) = top-left of the doorway, w x h; o: notice, open, topBolt, shake, ash, out (what's outside)
export function door(c, t, x, y, w, h, o = {}) {
  const op = o.open || 0, sh = (o.shake || 0) * Math.sin(t * 55) * 1.6;
  // the frame and, when open, the gali outside
  cel(c, () => rr(c, x - 12, y - 12, w + 24, h + 12, 3), mix(ROOM.wood, '#000', 0.3), S(ROOM.wood, 0.5), [3, 0], 2.2);
  c.fillStyle = '#05080f'; c.fillRect(x, y, w, h);
  if (op > 0) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); outside(c, t, x, y, w, h, o); c.restore(); }
  const leaf = (lx, side) => {   // one door leaf; side -1 = left leaf (hinged on the left), 1 = right leaf
    const lw = w / 2 * (1 - op * 0.82), x0 = side < 0 ? x : x + w - lw;
    c.save(); c.translate(sh, 0);
    cel(c, () => rr(c, x0, y, lw, h, 2), ROOM.wood, S(ROOM.wood, 0.4), [side * 4, 0], 2);
    c.strokeStyle = rgba(INK, 0.5); c.lineWidth = 1.5; for (const [py, ph] of [[0.05, 0.4], [0.5, 0.45]]) { rr(c, x0 + lw * 0.16, y + h * py, lw * 0.68, h * ph, 3); c.stroke(); }
    // iron studs
    c.fillStyle = '#2a2a2e'; for (const py of [0.03, 0.47, 0.97]) for (const px of [0.2, 0.5, 0.8]) { circ(c, x0 + lw * px, y + h * py, 2.2); c.fill(); }
    c.restore();
  };
  leaf(x, -1); leaf(x + w / 2, 1);
  if (op < 0.1) {
    // the notice on the right leaf, the kundi in the middle, a bolt at the bottom and one at the very top
    if (o.notice) { c.save(); c.translate(x + w * 0.62 + sh, y + h * 0.22); c.rotate(0.03); c.fillStyle = '#f1ead8'; c.fillRect(0, 0, 54, 70); c.strokeStyle = INK; c.lineWidth = 1.4; c.strokeRect(0, 0, 54, 70);
      c.fillStyle = 'rgba(40,30,30,0.5)'; for (let i = 0; i < 6; i++) c.fillRect(6, 10 + i * 8, i % 2 ? 30 : 42, 3); c.save(); c.translate(30, 52); c.rotate(-0.2); c.strokeStyle = CORAL; c.lineWidth = 2; c.strokeRect(-18, -8, 36, 16); c.restore(); c.restore(); }
    const mx = x + w / 2 + sh;
    cel(c, () => rr(c, mx - 18, y + h * 0.48, 36, 10, 3), '#b9a07a', '#8a7454', [0, 2], 1.4);
    const bolt = (by, k) => { cel(c, () => rr(c, mx - 22, by - 5, 18, 10, 2), '#8a8a90', '#5a5a60', [0, 2], 1.2); cel(c, () => rr(c, mx - 18 + lerp(0, -16, k), by - 3, 34, 6, 2), '#b8b8be', '#7a7a80', [0, 2], 1.2); };
    bolt(y + h - 22, o.bottomBolt ?? 0); bolt(y + 16, o.topBolt ?? 0);
  }
  // the gap under the door: the gali's cold light, and ash pushing in
  c.fillStyle = 'rgba(150,180,230,0.35)'; c.fillRect(x, y + h - 3, w, 3);
  if (o.ash) ashPuff(c, t, x, y + h + 4, w, o.ash, -0.6, 0.3);
}
// the gali at night through the open door: the opposite houses, a single flickering streetlight
export function outside(c, t, x, y, w, h, o = {}) {
  c.fillStyle = lin(c, 0, y, 0, y + h, [[0, '#0a1222'], [1, '#18223a']]); c.fillRect(x, y, w, h);
  c.fillStyle = '#1e2638'; c.fillRect(x, y + h * 0.18, w, h * 0.62);
  c.fillStyle = '#141a28'; for (let i = 0; i < 4; i++) c.fillRect(x + 10 + i * 46, y + h * 0.28, 22, 34);
  c.fillStyle = '#2a2a30'; c.fillRect(x, y + h * 0.8, w, h * 0.2);
  const fl = o.flicker ? (noise1(t * 9) > -0.3 ? 1 : 0.25) : 1;
  c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(x + w * 0.8, y + h); c.lineTo(x + w * 0.8, y + h * 0.12); c.lineTo(x + w * 0.62, y + h * 0.1); c.stroke();
  circ(c, x + w * 0.62, y + h * 0.12, 5); c.fillStyle = `rgba(255,214,140,${fl})`; c.fill();
  glow(c, x + w * 0.62, y + h * 0.4, h * 0.6, '#ffd08a', 0.28 * fl);
}
export function angithi(c, t, x, y, s = 1, fire = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (const lx of [-40, 0, 40]) { c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(lx * 0.8, 0); c.lineTo(lx, 34); c.stroke(); c.strokeStyle = '#3a3438'; c.lineWidth = 3; c.stroke(); }
  cel(c, () => { c.beginPath(); c.moveTo(-60, -20); c.quadraticCurveTo(-56, 14, 0, 16); c.quadraticCurveTo(56, 14, 60, -20); c.closePath(); }, '#3a3438', '#262226', [6, 0], 2.2);
  ell(c, 0, -20, 60, 12); c.fillStyle = '#1a1214'; c.fill(); c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke();
  const r = rng(9); for (let i = 0; i < 14; i++) { const cx = (r() - 0.5) * 96, cy = -22 + (r() - 0.5) * 12, hot = fire * (0.5 + 0.5 * noise1(t * 3 + i)); circ(c, cx, cy, 6 + r() * 5); c.fillStyle = mix('#2a1a18', '#ff7a2a', clamp(hot)); c.fill(); }
  c.restore();
  glow(c, x, y - 20 * s, 260 * s, FIRE, 0.42 * fire * flick(t));
}
export function stool(c, x, y) {
  cel(c, () => rr(c, x - 34, y - 70, 68, 12, 3), '#8a5a34', '#653f22', [0, 3], 1.8);
  for (const d of [-26, 22]) cel(c, () => rr(c, x + d, y - 60, 6, 60, 2), '#8a5a34', '#653f22', [2, 0], 1.6);
}
// Papa's photo with a marigold garland (x, y = top-left)
export function photoFrame(c, x, y, w, h, P) {
  const gs = w / 66;
  cel(c, () => rr(c, x, y, w, h, 3 * gs), P.frame || '#9a7a44', S(P.frame || '#9a7a44', 0.4), [3 * gs, 0], 1.6);
  c.save(); c.beginPath(); c.rect(x + 5 * gs, y + 5 * gs, w - 10 * gs, h - 10 * gs); c.clip();
  c.fillStyle = lin(c, x, y, x, y + h, [[0, '#cbb894'], [1, '#9a8462']]); c.fillRect(x, y, w, h);
  bust(c, PAPA, { x: x + w / 2, y: y + h * 0.36, s: h * 0.36, t: 0, yaw: 0.06, face: X('listen', { smile: 0.35, lidL: 0.85, lidR: 0.85 }), blink: 0, lw: 0.011 * Math.max(1, 2.2 / gs) });
  c.fillStyle = 'rgba(120,80,30,0.16)'; c.fillRect(x, y, w, h); c.restore();
  for (let n = 0; n <= 16; n++) { const k = n / 16, gx = lerp(x - 2, x + w + 2, k), gy = y + 2 + (1 - Math.pow(Math.abs(2 * k - 1), 4)) * h * 0.95; circ(c, gx, gy, 3.6 * gs + 1); c.fillStyle = n % 2 ? '#f2a33a' : '#e8742a'; c.fill(); }
}
// the asthi kalash: a copper urn, red cloth tied over its mouth, a marigold string; (x, y) = its base; o.open = the cloth off
export function urn(c, x, y, s, o = {}) {
  const u = s / 26;
  cel(c, () => { c.beginPath(); c.moveTo(x - 10 * u, y); c.quadraticCurveTo(x - 26 * u, y - 18 * u, x - 14 * u, y - 34 * u); c.lineTo(x - 9 * u, y - 40 * u); c.lineTo(x + 9 * u, y - 40 * u); c.lineTo(x + 14 * u, y - 34 * u); c.quadraticCurveTo(x + 26 * u, y - 18 * u, x + 10 * u, y); c.closePath(); }, '#b8683a', '#8a4a26', [5 * u, 0], 1.8);
  c.fillStyle = 'rgba(255,220,170,0.35)'; ell(c, x - 8 * u, y - 22 * u, 3 * u, 8 * u); c.fill();
  if (!o.open) { cel(c, () => { c.beginPath(); c.moveTo(x - 13 * u, y - 38 * u); c.quadraticCurveTo(x, y - 52 * u, x + 13 * u, y - 38 * u); c.lineTo(x + 15 * u, y - 30 * u); c.lineTo(x - 15 * u, y - 30 * u); c.closePath(); }, '#c0262d', '#8a1a20', [3 * u, 0], 1.6); }
  else { ell(c, x, y - 40 * u, 9 * u, 3 * u); c.fillStyle = '#0a0606'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.4; c.stroke(); }
  for (let i = 0; i < 7; i++) { circ(c, x - 14 * u + i * 4.6 * u, y - 30 * u + Math.sin(i / 6 * Math.PI) * 4 * u, 2.4 * u); c.fillStyle = i % 2 ? '#f2a33a' : '#e8742a'; c.fill(); }
}
export function diya(c, x, y, s, t, on = 1) {
  cel(c, () => { c.beginPath(); c.moveTo(x - 2 * s, y - s); c.quadraticCurveTo(x, y + s * 0.6, x + 2 * s, y - s); c.closePath(); }, '#a85a30', '#7a3a1a', [s * 0.3, 0], 1.4);
  if (on <= 0) return;
  const f = flick(t, x);
  c.save(); c.globalAlpha *= on; c.beginPath(); c.moveTo(x + s * 1.3, y - s); c.quadraticCurveTo(x + s * 2.2, y - s * 2.4, x + s * 1.5, y - s * 3.6 * f); c.quadraticCurveTo(x + s * 0.8, y - s * 2.2, x + s * 1.3, y - s); c.fillStyle = '#ffd36a'; c.fill(); c.restore();
  glow(c, x + s * 1.5, y - s * 2, s * 14, AMBER, 0.45 * on * f);
}

// ---------------------------------------------------------------- close-ups
// the angithi, close: coals fill the bottom; the paw lies in them (burn 0..1); o.grab 0..1 = your hand reaches in and
// pulls it out (the paw rises with the hand); o.drop 0..1 = the paw falling in (thrown)
export function angithiClose(c, t, o = {}) {
  c.fillStyle = '#08060a'; c.fillRect(0, 0, W, H);
  glow(c, 270, 620, 520, FIRE, 0.55 * flick(t));
  // the rim of the bowl and the coals
  cel(c, () => { c.beginPath(); c.ellipse(270, 620, 340, 130, 0, 0, TAU); }, '#2a2226', '#1a1418', [0, 10], 3);
  c.save(); c.beginPath(); c.ellipse(270, 620, 310, 112, 0, 0, TAU); c.clip();
  c.fillStyle = '#140c0c'; c.fillRect(0, 480, W, 300);
  const r = rng(21); for (let i = 0; i < 60; i++) { const cx = 270 + (r() - 0.5) * 600, cy = 545 + r() * 150, hot = 0.4 + 0.6 * noise1(t * 2 + i * 0.7); cel(c, () => ell(c, cx, cy, 18 + r() * 16, 12 + r() * 8, r()), mix('#2a1612', '#ff6a1a', clamp(hot)), mix('#1a0c0a', '#c03a0a', clamp(hot)), [3, 0], 1.6); }
  c.restore();
  sparks(c, t, 270, 580, 26, 300, 1);
  // the paw: thrown in (drop), lying in the coals, or rising in your hand (grab)
  const g = o.grab || 0, dr = o.drop ?? 1;
  const px = lerp(lerp(420, 270, dr), 330, E(g, 0.35, 1)), py = lerp(lerp(120, 640, ease.in(dr)), 400, E(g, 0.35, 1, ease.out));
  if (!o.noPaw) paw(c, px, py, 230, { rot: lerp(lerp(-2, -1.35, dr), -0.2, E(g, 0.35, 1)), burn: o.burn ?? 0.4, t, up: o.up || [1, 1, 1], writhe: o.writhe });
  if (g > 0) {   // your arm (teal sleeve) from the bottom right: reaches in, grabs, pulls out
    const reach = E(g, 0, 0.35, ease.out), hx = lerp(560, px + 20, reach), hy = lerp(980, py + 30, reach);
    c.save(); c.lineCap = 'round';
    for (const [col, w] of [[INK, 64], [TEAL, 58]]) { c.beginPath(); c.moveTo(620, 1060); c.quadraticCurveTo(lerp(600, hx + 60, 0.5), lerp(1000, hy + 120, 0.5), hx + 30, hy + 40); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
    cel(c, () => ell(c, hx + 10, hy + 20, 34, 28, -0.6), AARAV_B.skin, S(AARAV_B.skin, 0.4), [4, 0], 2.4);
    for (let i = 0; i < 3; i++) cel(c, () => ell(c, hx - 14 + i * 12, hy + 4 - i * 4, 9, 18, -0.4), AARAV_B.skin, S(AARAV_B.skin, 0.4), [2, 0], 2);
    c.restore();
  }
  vignette(c, 0.55);
}
// the bank notice, close: ₹4,87,500 with a red stamp
export function noticeClose(c, t, o = {}) {
  c.fillStyle = ROOM.wood; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3; for (let x = 20; x < W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 10, H); c.stroke(); }
  c.save(); c.translate(270, 450); c.rotate(-0.03);
  cel(c, () => rr(c, -190, -260, 380, 500, 4), '#f3ecda', '#d6ccb4', [6, 0], 2.4);
  for (const [px, py] of [[-170, -240], [170, -240]]) { circ(c, px, py, 8); c.fillStyle = '#9aa0aa'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = INK; c.stroke(); }
  c.textAlign = 'center'; c.fillStyle = '#2a2026'; c.font = '800 30px "Nirmala UI", sans-serif'; c.fillText('वसूली नोटिस', 0, -190);
  c.font = '700 15px "Nirmala UI", sans-serif'; c.fillStyle = 'rgba(42,32,38,0.75)'; c.fillText('शिक्षा ऋण • खाता सं. 3307…', 0, -158);
  c.fillStyle = 'rgba(42,32,38,0.35)'; for (let i = 0; i < 6; i++) c.fillRect(-150, -130 + i * 20, i % 3 === 2 ? 200 : 300, 6);
  c.font = '700 20px "Nirmala UI", sans-serif'; c.fillStyle = '#2a2026'; c.fillText('बकाया राशि', 0, 20);
  const k = o.k ?? 1; c.save(); c.scale(lerp(1.4, 1, ease.back(clamp(k))), lerp(1.4, 1, ease.back(clamp(k)))); c.globalAlpha *= clamp(k * 2);
  c.font = '900 58px "Nirmala UI", sans-serif'; c.fillStyle = CORAL; c.fillText('₹4,87,500', 0, 90); c.restore();
  c.save(); c.translate(90, 175); c.rotate(-0.22); c.strokeStyle = 'rgba(192,38,45,0.8)'; c.lineWidth = 4; c.strokeRect(-80, -26, 160, 52); c.font = '800 24px "Nirmala UI", sans-serif'; c.fillStyle = 'rgba(192,38,45,0.85)'; c.fillText('अंतिम चेतावनी', 0, 9); c.restore();
  c.restore();
  vignette(c, 0.6);
}
// the cheque: "मुआवज़ा" from the factory, ₹4,87,500
export function chequeClose(c, t, o = {}) {
  c.fillStyle = '#2a2220'; c.fillRect(0, 0, W, H);
  c.save(); c.translate(270, 470); c.rotate(-0.06 + Math.sin(t * 1.3) * 0.005);
  cel(c, () => rr(c, -250, -130, 500, 260, 6), '#e4eef0', '#bccad0', [6, 0], 2.4);
  c.strokeStyle = 'rgba(42,90,110,0.18)'; c.lineWidth = 1; for (let i = -240; i < 250; i += 9) { c.beginPath(); c.moveTo(i, -120); c.lineTo(i + 40, 120); c.stroke(); }
  c.textAlign = 'left'; c.fillStyle = '#1e3a4a'; c.font = '800 19px "Nirmala UI", sans-serif'; c.fillText('शर्मा टेक्सटाइल मिल्स', -228, -92);
  c.font = '700 13px "Nirmala UI", sans-serif'; c.fillStyle = 'rgba(30,58,74,0.75)'; c.fillText('मुआवज़ा भुगतान', -228, -70);
  c.fillText('भुगतान करें:  श्रीमती ………………', -228, -24);
  c.fillStyle = 'rgba(30,58,74,0.35)'; c.fillRect(-228, 8, 300, 6); c.fillRect(-228, 30, 220, 6);
  c.font = '700 14px "Nirmala UI", sans-serif'; c.fillStyle = 'rgba(30,58,74,0.8)'; c.fillText('चार लाख सत्तासी हज़ार पाँच सौ मात्र', -228, 70);
  cel(c, () => rr(c, 70, -10, 160, 58, 4), '#ffffff', '#dfe6ea', [0, 0], 2);
  const k = o.hl || 0; c.font = '900 30px "Nirmala UI", sans-serif'; c.textAlign = 'center'; c.fillStyle = mix('#1e3a4a', CORAL, k); c.fillText('₹4,87,500', 150, 30);
  if (k > 0) { c.strokeStyle = rgba(CORAL, k); c.lineWidth = 3; rr(c, 66, -14, 168, 66, 6); c.stroke(); }
  c.restore();
  vignette(c, 0.55);
}
// the top bolt, close (from inside, looking up): k 0 = shut .. 1 = slid open; fingers = Mummy's hand on it
export function boltClose(c, t, o = {}) {
  c.fillStyle = ROOM.wood; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3; for (let x = 20; x < W; x += 70) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  cel(c, () => rr(c, 262, -20, 16, H + 40, 0), '#1a1010', '#0a0606', [0, 0], 2);   // the line where the leaves meet
  const sh = (o.shake || 0) * Math.sin(t * 55) * 3, k = o.k || 0;
  c.save(); c.translate(sh, 0);
  cel(c, () => rr(c, 150, 410, 90, 70, 6), '#8a8a90', '#5a5a60', [4, 0], 2.4);
  cel(c, () => rr(c, 300, 420, 70, 50, 6), '#8a8a90', '#5a5a60', [4, 0], 2.4);
  cel(c, () => rr(c, lerp(170, 60, k), 428, 220, 34, 12), '#c8c8ce', '#8a8a90', [0, 6], 2.6);
  cel(c, () => rr(c, lerp(230, 120, k), 380, 22, 60, 8), '#c8c8ce', '#8a8a90', [4, 0], 2.2);   // the knob
  for (const [x, y] of [[165, 425], [165, 465], [355, 432], [355, 458]]) { circ(c, x, y, 5); c.fillStyle = '#5a5a60'; c.fill(); }
  c.restore();
  if (o.hand) { const hx = lerp(240, 130, k) + sh; c.save(); for (let i = 0; i < 4; i++) cel(c, () => ell(c, hx + i * 18 - 20, 372 - Math.abs(i - 1.5) * 6, 10, 22, 0.1), MUMMY.skin, S(MUMMY.skin, 0.4), [2, 0], 2); cel(c, () => rr(c, hx - 40, 380, 100, 80, 30), MUMMY.skin, S(MUMMY.skin, 0.4), [4, 0], 2.2); c.fillStyle = '#c0262d'; for (let i = 0; i < 3; i++) { rr(c, hx - 46 + i * 6, 450, 4, 40, 2); c.fill(); } c.restore(); }   // red bangles
  c.fillStyle = 'rgba(150,180,230,0.08)'; c.fillRect(262, 0, 16, H);
  dark(c, 0.55, [[300, 430, 300, AMBER, 0.25]]); vignette(c, 0.6);
}
// the bottom of the door, close: the gap, cold light, ash pushing in with each knock (ash 0..1, push = the knock pulse)
export function gapClose(c, t, o = {}) {
  c.fillStyle = ROOM.wood; c.fillRect(0, 0, W, 640);
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3; for (let x = 20; x < W; x += 70) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 640); c.stroke(); }
  c.fillStyle = lin(c, 0, 640, 0, H, [[0, ROOM.floor], [1, ROOM.floorL]]); c.fillRect(0, 640, W, H - 640);
  c.fillStyle = 'rgba(170,200,240,0.55)'; c.fillRect(0, 630, W, 10);
  c.fillStyle = rad(c, 270, 640, 10, 300, [[0, 'rgba(150,180,230,0.25)'], [1, 'rgba(150,180,230,0)']]); c.fillRect(0, 500, W, 400);
  // ash already in: a grey drift spreading from the gap
  const a = o.ash || 0;
  if (a > 0) { c.fillStyle = `rgba(160,154,146,${0.75 * a})`; c.beginPath(); c.moveTo(0, 640); for (let x = 0; x <= W; x += 30) c.lineTo(x, 640 + a * (40 + 30 * Math.sin(x * 0.05 + 1)) ); c.lineTo(W, 640); c.closePath(); c.fill(); }
  ashPuff(c, t, 0, 650, W, (o.push || 0) + a * 0.4, 0, -0.6);
  dark(c, 0.5); vignette(c, 0.6);
}
// looking into the urn: dark copper walls, empty; a thin grey trail on the shelf beside it
export function urnInside(c, t, o = {}) {
  c.fillStyle = '#120a08'; c.fillRect(0, 0, W, H);
  ell(c, 270, 460, 250, 210); c.fillStyle = rad(c, 270, 520, 20, 280, [[0, '#050302'], [0.7, '#2a160c'], [1, '#7a3e1e']]); c.fill();
  c.lineWidth = 10; c.strokeStyle = '#b8683a'; c.stroke(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  c.fillStyle = 'rgba(160,154,146,0.25)'; for (let i = 0; i < 30; i++) { const r = rng(i * 7); circ(c, 270 + (r() - 0.5) * 300, 560 + (r() - 0.5) * 80, 1.5); c.fill(); }
  vignette(c, 0.65);
}
// the shelf close: Papa's photo, the urn, the diya, the paw (fingers) beside them
export function shelfClose(c, t, o = {}) {
  c.fillStyle = mix(ROOM.wall, '#000', 0.45); c.fillRect(0, 0, W, H);
  cel(c, () => rr(c, -20, 640, W + 40, 40, 4), ROOM.wood, S(ROOM.wood, 0.4), [0, 8], 2.4);
  c.fillStyle = mix(ROOM.wood, '#000', 0.5); c.fillRect(0, 680, W, H - 680);
  photoFrame(c, 70, 290, 170, 230, ROOM);
  urn(c, 330, 640, 110, { open: o.urnOpen });
  diya(c, 150, 636, 26, t, o.diya ?? 1);
  if (o.paw) paw(c, 455, 640, 120, { rot: 0.1, up: o.paw, t, writhe: o.writhe });
  if (o.trail) { c.fillStyle = 'rgba(170,164,156,0.7)'; for (let i = 0; i < 40; i++) { const r = rng(i * 13); circ(c, 380 + i * 6 + (r() - 0.5) * 6, 636 - r() * 4, 2 + r() * 2); c.fill(); } }
  dark(c, 0.6, [[190, 560, 300, AMBER, 0.55 * (o.diya ?? 1)]]); vignette(c, 0.6);
}
// a dark bedroom behind a bust: a window with moonlight bars, a cupboard
export function bedroomBg(c, t, o = {}) {
  sky(c, '#141a2c', '#06080f');
  cel(c, () => rr(c, 330, 120, 160, 220, 4), '#2a2430', '#1a1620', [4, 0], 2.2);
  c.fillStyle = 'rgba(150,180,240,0.28)'; c.fillRect(340, 130, 140, 200); c.strokeStyle = INK; c.lineWidth = 5; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(340 + i * 35, 130); c.lineTo(340 + i * 35, 330); c.stroke(); }
  c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(120,150,220,0.12)'; poly(c, [[340, 130], [480, 130], [420, 960], [80, 960]]); c.fill(); c.restore();
  cel(c, () => rr(c, 20, 200, 150, 520, 6), '#4a4e5a', '#34384a', [6, 0], 2.2);
}
// the gali, seen from the front step down the long road to the cremation ground; lights (0..1 per lamp from far to near):
// a function i => 0..1
export function roadSet(c, t, lights = () => 1, o = {}) {
  const VX = 270, VY = 372;
  c.fillStyle = lin(c, 0, 0, 0, 420, [[0, '#03050a'], [1, '#0c1424']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { const r = rng(i * 7 + 1); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(r() * W, r() * 240, 1.4, 1.4); }
  glow(c, VX, VY - 10, 150, '#ff7a3a', 0.4 * (o.ghat ?? 1));   // the cremation ground's glow, at the far end
  // depth d (0 = far, 1 = near): the wall line and the road edge at that depth
  const dx = d => lerp(10, 330, d), top = d => lerp(VY - 40, 20, d), bot = d => lerp(VY + 2, 780, d);
  for (const sd of [-1, 1]) {
    poly(c, [[VX + sd * dx(0), top(0)], [VX + sd * dx(1), top(1)], [VX + sd * dx(1), bot(1)], [VX + sd * dx(0), bot(0)]]);
    c.fillStyle = lin(c, VX, 0, VX + sd * 330, 0, [[0, '#121a2c'], [1, sd < 0 ? '#1e2840' : '#1a2338']]); c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
    // house fronts: divisions and small dark windows
    for (let k = 0; k < 9; k++) { const d0 = Math.pow(k / 9, 1.7), d1 = Math.pow((k + 1) / 9, 1.7), x0 = VX + sd * dx(d0), x1 = VX + sd * dx(d1);
      c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = lerp(1, 3, d0); c.beginPath(); c.moveTo(x0, top(d0)); c.lineTo(x0, bot(d0)); c.stroke();
      const wy0 = lerp(top(d0), bot(d0), 0.3), wy1 = lerp(top(d1), bot(d1), 0.3), wh0 = (bot(d0) - top(d0)) * 0.16, wh1 = (bot(d1) - top(d1)) * 0.16, xa = lerp(x0, x1, 0.3), xb = lerp(x0, x1, 0.62);
      poly(c, [[xa, lerp(wy0, wy1, 0.3)], [xb, lerp(wy0, wy1, 0.62)], [xb, lerp(wy0, wy1, 0.62) + lerp(wh0, wh1, 0.62)], [xa, lerp(wy0, wy1, 0.3) + lerp(wh0, wh1, 0.3)]]); c.fillStyle = '#070a12'; c.fill(); }
  }
  // the road and its centre line
  poly(c, [[VX - dx(0), bot(0)], [VX + dx(0), bot(0)], [W + 200, H], [-200, H]]); c.fillStyle = lin(c, 0, VY, 0, H, [[0, '#0c0f18'], [1, '#2a2c34']]); c.fill();
  c.strokeStyle = 'rgba(200,200,190,0.25)'; c.lineWidth = 3; c.setLineDash([18, 22]); c.beginPath(); c.moveTo(VX, VY + 4); c.lineTo(VX, H); c.stroke(); c.setLineDash([]);
  // the lamps, from far (i = 0) to near (i = N - 1), alternating sides; each throws a pool of light on the road
  const N = 7;
  for (let i = 0; i < N; i++) { const d = Math.pow((i + 1) / N, 1.5), sd = i % 2 ? 1 : -1, x = VX + sd * dx(d) * 0.92, y0 = bot(d), y1 = lerp(top(d), bot(d), 0.12);
    const on = clamp(lights(i)), arm = sd * -lerp(6, 70, d), hx = x + arm, hy = y1 + lerp(2, 14, d), r = lerp(2.5, 12, d);
    if (on > 0) { c.save(); c.globalCompositeOperation = 'screen'; ell(c, hx, y0 + lerp(2, 30, d), lerp(14, 200, d), lerp(4, 46, d)); c.fillStyle = rgba('#ffcf8a', 0.22 * on); c.fill(); c.restore(); }
    c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = lerp(1.5, 7, d); c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.lineTo(hx, y1); c.stroke();
    circ(c, hx, hy, r); c.fillStyle = on > 0 ? rgba('#fff0c8', 0.35 + 0.65 * on) : '#1a1a1e'; c.fill(); c.lineWidth = lerp(1, 2.4, d); c.strokeStyle = INK; c.stroke();
    if (on > 0) glow(c, hx, hy, lerp(20, 200, d), '#ffcf8a', 0.45 * on);
  }
  vignette(c, 0.55);
}
// a memory: a hospital corridor, a door closing on you (desaturated)
export function corridorMemory(c, t, k = 1) {
  c.fillStyle = '#24474a'; c.fillRect(0, 0, W, H);
  poly(c, [[0, 0], [200, 300], [200, 640], [0, 960]]); c.fillStyle = '#1c3a3c'; c.fill();
  poly(c, [[W, 0], [340, 300], [340, 640], [W, 960]]); c.fillStyle = '#1a3436'; c.fill();
  c.fillStyle = '#c8d6d4'; c.fillRect(200, 300, 140, 340);
  const cl = clamp(k); cel(c, () => rr(c, 200, 300, 140 * cl, 340, 2), '#5a7a80', '#3a5a60', [4, 0], 2.2);
  c.fillStyle = 'rgba(200,240,255,0.5)'; c.fillRect(230 * 1, 340, 0, 0);
  for (let i = 0; i < 5; i++) { c.fillStyle = 'rgba(220,255,250,0.5)'; c.fillRect(lerp(250, 0, i / 4) , lerp(290, 20, i / 4), lerp(40, 180, i / 4), lerp(4, 14, i / 4)); }
  c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = 'rgba(128,128,128,0.8)'; c.fillRect(0, 0, W, H); c.restore();
  vignette(c, 0.7);
}
// a memory: the pyre at night, flames; you (seen from behind, head shaved) holding the burning stick
export function pyreMemory(c, t, k = 1) {
  c.fillStyle = '#05040a'; c.fillRect(0, 0, W, H);
  glow(c, 300, 520, 420, '#ff7a2a', 0.6 * flick(t));
  for (let i = 0; i < 6; i++) cel(c, () => rr(c, 150, 600 - i * 22, 300, 22, 4), '#5a3a22', '#3a2414', [0, 4], 2);
  for (let i = 0; i < 9; i++) { const r = rng(i * 5), fx = 170 + i * 32, fh = 120 + 80 * noise1(t * 3 + i) + r() * 60; c.beginPath(); c.moveTo(fx - 22, 480); c.quadraticCurveTo(fx - 10, 480 - fh * 0.6, fx + Math.sin(t * 5 + i) * 10, 480 - fh); c.quadraticCurveTo(fx + 14, 480 - fh * 0.5, fx + 22, 480); c.closePath(); c.fillStyle = `rgba(255,${120 + r() * 80 | 0},40,0.85)`; c.fill(); }
  sparks(c, t, 300, 400, 30, 280, 1);
  // you, from behind: shaved head, white kurta, the burning stick
  c.fillStyle = '#0a0808'; ell(c, 120, 620, 46, 52); c.fill(); c.beginPath(); c.moveTo(30, H); c.quadraticCurveTo(40, 680, 120, 670); c.quadraticCurveTo(200, 680, 210, H); c.closePath(); c.fill();
  c.strokeStyle = '#0a0808'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(190, 760); c.lineTo(250, 560); c.stroke();
  glow(c, 252, 550, 60, '#ffb05a', 0.8);
  c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = `rgba(128,128,128,${0.35 * k})`; c.fillRect(0, 0, W, H); c.restore();
  vignette(c, 0.7);
}
// dawn, a garbage heap, ash; a stranger's hand digging (dig 0..1), the paw in it (fingers)
export function ashHeap(c, t, o = {}) {
  sky(c, '#3a4a66', '#c98a6a');
  c.fillStyle = '#2a2a34'; c.fillRect(0, 380, W, 80); for (let i = 0; i < 9; i++) c.fillRect(i * 64, 330 - (i % 3) * 30, 50, 60 + (i % 3) * 30);
  cel(c, () => { c.beginPath(); c.moveTo(-40, H); c.quadraticCurveTo(120, 520, 290, 540); c.quadraticCurveTo(470, 560, W + 40, H); c.closePath(); }, '#7a746c', '#5a544c', [10, 0], 2.6);
  const r = rng(3); for (let i = 0; i < 40; i++) { c.fillStyle = ['#3a3a40', '#5a4a3a', '#8a8a80', '#2a2a2e'][i % 4]; rr(c, 30 + r() * 480, 600 + r() * 300, 8 + r() * 30, 4 + r() * 12, 2); c.fill(); }
  const dg = o.dig || 0, hx = 330, hy = lerp(700, 640, dg);
  if (o.paw) paw(c, 280, lerp(720, 640, E(dg, 0.4, 1)), 130, { rot: lerp(0.8, 0.1, E(dg, 0.4, 1)), up: o.paw, t, burn: 0.7 });
  // the stranger's hand and sleeve (grey), from the right; no face
  c.save(); c.lineCap = 'round'; for (const [col, w] of [[INK, 58], ['#4a4a54', 52]]) { c.beginPath(); c.moveTo(620, 980); c.quadraticCurveTo(470, 820, hx + 40, hy + 30); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
  cel(c, () => ell(c, hx + 10, hy + 10, 32, 26, -0.4), '#8a5a3e', '#6a4028', [4, 0], 2.4); for (let i = 0; i < 4; i++) cel(c, () => ell(c, hx - 22 + i * 10, hy - 6 + Math.abs(i - 1.5) * 4, 7, 16, -0.2), '#8a5a3e', '#6a4028', [2, 0], 2);
  c.restore();
  vignette(c, 0.5);
}

// ---------------------------------------------------------------- the series tag, the counter, the end card, the sequencer
function seriesTag(c, t, part) {
  const k = seg(t, 0, 0.3) * (1 - seg(t, 3.4, 3.8)); if (k <= 0) return;
  c.save(); c.globalAlpha = k; c.font = '800 17px "Nirmala UI", sans-serif'; const s = `बंदर का पंजा • भाग ${part}/3`, w = c.measureText(s).width + 30;
  c.beginPath(); c.roundRect(270 - w / 2, 40, w, 34, 17); c.fillStyle = 'rgba(0,0,0,0.6)'; c.fill(); c.strokeStyle = AMBER; c.lineWidth = 2; c.stroke();
  c.fillStyle = AMBER; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 270, 58); c.restore();
}
function endCard(c, t, L, Sh, K, next) {
  const a = L.a('ask'), q = seg(t, a, a + 0.4); if (q <= 0) return;
  c.fillStyle = `rgba(4,6,10,${0.9 * q})`; c.fillRect(0, 0, W, H);
  const lines = String(Sh.line(K.ask).text || '').split('\n');
  bigTitle(c, lines[0], 270, 290, lines[0].length > 16 ? 38 : 48, q, '#fff');
  lines.slice(1).forEach((s, i) => card(c, 270, 390 + i * 78, s, seg(t, a + 0.3 + i * 0.25, a + 0.6 + i * 0.25), { size: 25, bg: i ? TEAL : CORAL, col: '#fff' }));
  if (next) bigTitle(c, next, 270, 610, 28, seg(t, a + 0.9, a + 1.3), AMBER);
}
// SC = [[line id where the scene starts, scene(c, t, L)], ...]; counter(t, L) -> the counter's finger states (or null)
export function makeSequence(K, SC, { part, next, counter }) {
  return function draw(c, t, Sh) {
    const L = { a: id => Sh.line(K[id]).a, b: id => Sh.line(K[id]).b, words: id => Sh.line(K[id]).words || [] };
    const starts = SC.map(([id], i) => (i === 0 ? -1 : L.a(id) - 0.15));
    let i = 0; while (i + 1 < SC.length && t >= starts[i + 1]) i++;
    const fade = i > 0 ? clamp((t - starts[i]) / 0.25) : 1;
    if (fade < 1) { c.save(); SC[i - 1][1](c, t, L); c.restore(); }
    c.save(); c.globalAlpha = fade; SC[i][1](c, t, L); c.restore();
    if (counter) { const f = counter(t, L); if (f) pawCounter(c, t, f, 1 - seg(t, L.a('ask'), L.a('ask') + 0.3)); }
    seriesTag(c, t, part); endCard(c, t, L, Sh, K, next);
  };
}
// the look, voices and music every part shares
export const BASE = {
  noFadeIn: true, endCard: false,
  bg: '#05070b', vignette: 0.5, grain: 0.05, grade: { col: '#1b2a44', amt: 0.06, mode: 'soft-light' },
  subY: 770, accent: CORAL, titleOut: 0,
  voices: {
    nar: { speaker: 'mukul_hi_suspense', model: 'bulbul:v4-flash', pace: 1.15, temperature: 0.5 },          // the narrator (brand)
    mom: { speaker: 'simran_hi_conversation', model: 'bulbul:v4-flash', pace: 1.0, temperature: 0.5 },       // Mummy
    papa: { speaker: 'aditya_hi_conversational', model: 'bulbul:v4-flash', pace: 1.0, temperature: 0.5 },    // Papa: warm, joking
    mishra: { speaker: 'advait_hi_character', model: 'bulbul:v4-flash', pace: 0.85, temperature: 0.5 },      // Mishra uncle: gruff, old soldier
  },
  music: { root: 37, scale: 'phrygian', prog: [0, 1, 0, 5], chord: 6.5, level: 0.045, bells: false, pulse: false, warmth: 420, duck: 0.55, attack: 2 },
};

// re-exported for the stories
export { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, rr, ell, circ, poly, title, cam, person, walk, handAt, joints, cel, S, phone, impact, bust, X, keys, blink, headPt, INK, card, bigTitle, sky, wordAt };
