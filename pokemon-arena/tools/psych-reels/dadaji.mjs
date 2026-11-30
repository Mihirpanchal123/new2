// Shared pieces for the 3-part series "रात 3 बजे वाले दादाजी" (stories/sdadaji1..3.mjs): the cinematic cel-shaded night
// look (adult.mjs full bodies + face.mjs close-ups; no chalk). The cast, the house (hall, porch), props, the CCTV look
// (night vision, HUD, motion box, the light coming on), sets for each part, and the scene sequencer with the series tag.
import { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, rr, ell, circ, poly, title, cam } from './engine.mjs';
import { person, walk, handAt, joints, cel, S, phone, impact } from './adult.mjs';
import { bust, X, keys, blink, headPt, INK } from './face.mjs';
import { wordAt } from './horror.mjs';
import { card, bigTitle, sky, S_ } from './isdaltoon.mjs';

export const TAU = Math.PI * 2;
export const CORAL = '#ef6f5e', AMBER = '#f4a940', TEAL = '#2a9d8f', SHAWL = '#3f7a52';

// ---------------------------------------------------------------- the cast
// Dadaji: ~78, white side-parted hair, thick white moustache, round reading glasses, a grey cardigan over a cream kurta
export const DADAJI = {
  skin: '#b9835e', hair: '#bdb7ae', hairHi: '#f2eee8', iris: '#3a2a20',
  fw: 0.35, jaw: 0.27, chinW: 0.11, chinY: 0.49, cheekY: 0.12,
  eyeX: 0.15, eyeY: -0.01, eyeW: 0.062, eyeH: 0.032, browY: -0.112, browW: 0.046, noseY: 0.175, mouthY: 0.315, mouthW: 0.095,
  hairStyle: 'slick', stache: 'thick', beard: null, bags: 0.85, age: 1, specs: true, specsCol: '#5a4632',
  neckW: 0.14, shW: 0.95, body: 'shirt', shirt: '#6f7480', tee: '#ece4d2',
};
export const DADA_FULL = { skin: '#b9835e', hair: '#e8e3da', hairStyle: 'neat', top: '#ece4d2', jacket: '#6f7480', kurta: true, pants: '#e3dccb', shoes: '#6a4a34', sole: '#4a3424', glasses: true, browW: 0.05 };
// Aarav plays "आप" (the recurring hero): teal overshirt, cream tee, wavy hair, light stubble
export const AARAV_B = {
  skin: '#c68a62', hair: '#221d27', hairHi: '#5a4a66', iris: '#3a2418',
  fw: 0.355, jaw: 0.27, chinW: 0.11, chinY: 0.5, cheekY: 0.1,
  eyeX: 0.152, eyeY: -0.012, eyeW: 0.07, eyeH: 0.04, browY: -0.118, browW: 0.036, noseY: 0.165, mouthY: 0.305, mouthW: 0.094,
  hairStyle: 'swept', stache: null, beard: 'stubble', bags: 0.25,
  neckW: 0.14, shW: 0.92, body: 'shirt', shirt: TEAL, tee: '#f3e9d2',
};
// Mummy: hair pulled back into a bun, amber kurta, a bindi
export const MUMMY = {
  skin: '#c99068', hair: '#2a2228', hairHi: '#6a5a66', iris: '#3a2418', lips: '#9a4a4a', lashes: true,
  fw: 0.34, jaw: 0.26, chinW: 0.1, chinY: 0.48, cheekY: 0.11,
  eyeX: 0.15, eyeY: -0.01, eyeW: 0.07, eyeH: 0.04, browY: -0.12, browW: 0.026, noseY: 0.165, mouthY: 0.3, mouthW: 0.088,
  hairStyle: 'slick', stache: null, beard: null, bags: 0.08,
  neckW: 0.12, shW: 0.8, body: 'tee', tee: '#cc8424',
};

// ---------------------------------------------------------------- small helpers
export const W_ = (L, id, word, fb) => wordAt(S_(L, id), word, fb);
export const pop = (t, a, d = 0.3) => seg(t, a, a + d);
// a talking mouth while a line is spoken (no voice envelope for per-line voices)
export const talk = (t, L, id) => { const a = L.a(id), b = L.b(id); if (t < a || t > b) return 0; return clamp((t - a) / 0.06) * clamp((b - t) / 0.08) * (0.22 + 0.55 * Math.abs(Math.sin(t * 12.5)) * (0.6 + 0.4 * noise1(t * 7))); };
// a camera move that never shows past the edges of the set
export const view = (c, o) => { const z = o.z ?? 1, hw = W / 2 / z, hh = H / 2 / z; cam(c, { z, x: clamp(o.x ?? W / 2, hw, W - hw), y: clamp(o.y ?? H / 2, hh, H - hh) }); };
export const hms = s => { s = Math.max(0, Math.floor(s)); return [Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].map(v => String(v).padStart(2, '0')).join(':'); };
export const NIGHT = { wall: '#5d6d82', side: '#4d5b6e', ceil: '#2f3949', floor: '#76655a', floorL: '#8a7768', wood: '#7a5236', frame: '#9a7a44', outside: '#0b1220' };
export const DAY = { wall: '#eadcbf', side: '#dccaa6', ceil: '#f3e8d2', floor: '#b4936f', floorL: '#c9aa86', wood: '#8a5a34', frame: '#b08a44', outside: '#bfe0f0' };

// ---------------------------------------------------------------- props
export function caneStick(c, top, bot, s = 1) {
  c.save(); c.lineCap = 'round';
  const seg2 = (col, w) => { c.beginPath(); c.moveTo(top[0], top[1]); c.lineTo(bot[0], bot[1]); c.strokeStyle = col; c.lineWidth = w * s; c.stroke(); };
  seg2(INK, 7.5); seg2('#7a4a2a', 4.5);
  c.beginPath(); c.moveTo(top[0] - 1.2 * s, top[1] + 4); c.lineTo(bot[0] - 1.2 * s, bot[1] - 4); c.strokeStyle = 'rgba(255,220,170,0.35)'; c.lineWidth = 1.2 * s; c.stroke();
  circ(c, top[0], top[1], 5.5 * s); c.fillStyle = '#d9a640'; c.fill(); c.lineWidth = 2 * s; c.strokeStyle = INK; c.stroke();
  circ(c, top[0] - 1.6 * s, top[1] - 1.6 * s, 1.6 * s); c.fillStyle = 'rgba(255,255,230,0.8)'; c.fill();
  c.restore();
}
// Dadi (only ever seen in her photo): grey hair in a bun, round glasses, a kind smile, the green shawl over a cream kurta
export const DADI_B = {
  skin: '#c99068', hair: '#c9c4bc', hairHi: '#f0ece6', iris: '#3a2418', lips: '#9a5a50', lashes: true,
  fw: 0.34, jaw: 0.27, chinW: 0.11, chinY: 0.48, cheekY: 0.12,
  eyeX: 0.15, eyeY: -0.01, eyeW: 0.066, eyeH: 0.036, browY: -0.118, browW: 0.03, noseY: 0.168, mouthY: 0.305, mouthW: 0.09,
  hairStyle: 'slick', stache: null, beard: null, bags: 0.5, age: 0.8, specs: true, specsCol: '#6a5038',
  neckW: 0.12, shW: 0.85, body: 'shirt', shirt: SHAWL, tee: '#ece4d2',
};
// Dadi's memorial photo: a gold frame, her portrait in the green shawl, a marigold garland
export function dadiPhoto(c, x, y, w, h, P) {
  const gs = w / 66, cx = x + w / 2;
  cel(c, () => rr(c, x, y, w, h, 4 * gs), P.frame, S(P.frame, 0.4), [3 * gs, 0], 2 * Math.min(2, gs));
  c.save(); c.beginPath(); c.rect(x + 6 * gs, y + 6 * gs, w - 12 * gs, h - 12 * gs); c.clip();
  c.fillStyle = lin(c, x, y, x, y + h, [[0, '#d8c4a0'], [1, '#a88e6a']]); c.fillRect(x, y, w, h);
  const B = { x: cx, y: y + h * 0.36, s: h * 0.36, t: 0, yaw: 0.08, face: X('listen', { smile: 0.4, lidL: 0.82, lidR: 0.82, lookX: 0.1 }), blink: 0, lw: 0.011 * Math.max(1, 2.2 / gs) };
  const [ux, uy] = headPt(DADI_B, B, -0.05, -0.5); cel(c, () => circ(c, ux, uy - B.s * 0.04, B.s * 0.16), DADI_B.hair, S(DADI_B.hair, 0.35), [2 * gs, 0], 1.6 * Math.min(2, gs));   // the bun
  bust(c, DADI_B, B);
  c.fillStyle = 'rgba(120,80,30,0.16)'; c.fillRect(x, y, w, h);   // an old photo's warm tint
  c.restore();
  // the garland: hangs from the top corners, down the sides and along the bottom (clear of her face), beads evenly spaced
  const pts = []; for (let i = 0; i <= 200; i++) { const k = i / 200; pts.push([lerp(x - 2 * gs, x + w + 2 * gs, k), y + 2 * gs + (1 - Math.pow(Math.abs(2 * k - 1), 4)) * h * 0.96]); }
  const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const N = 22; let j = 0;
  for (let n = 0; n <= N; n++) { const want = len[len.length - 1] * n / N; while (j < len.length - 1 && len[j + 1] < want) j++; const [gx, gy] = pts[j]; circ(c, gx, gy, 4.2 * gs); c.fillStyle = n % 2 ? '#f2a33a' : '#e8742a'; c.fill(); c.lineWidth = gs; c.strokeStyle = 'rgba(60,30,10,0.6)'; c.stroke(); }
}
// a wooden chair with the green shawl folded over its back (x = middle, y = floor)
export function chairShawl(c, x, y, P) {
  const wd = P.wood;
  for (const d of [-30, 30]) cel(c, () => rr(c, x + d - 4, y - 118, 8, 118, 3), wd, S(wd, 0.4), [2, 0], 1.8);
  cel(c, () => rr(c, x - 38, y - 56, 76, 10, 3), wd, S(wd, 0.4), [0, 3], 1.8);
  cel(c, () => rr(c, x - 34, y - 112, 68, 12, 3), wd, S(wd, 0.4), [0, 3], 1.8);
  cel(c, () => { c.beginPath(); c.moveTo(x - 40, y - 108); c.quadraticCurveTo(x, y - 124, x + 40, y - 108); c.lineTo(x + 34, y - 64); c.quadraticCurveTo(x + 10, y - 72, x - 6, y - 60); c.lineTo(x - 30, y - 70); c.closePath(); }, SHAWL, '#2c5a3c', [4, 0], 1.8);
  c.strokeStyle = 'rgba(255,240,200,0.35)'; c.lineWidth = 1.2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x - 30 + i * 22, y - 104); c.lineTo(x - 26 + i * 22, y - 70); c.stroke(); }
}
export function windowSet(c, x, y, w, h, P, o = {}) {
  cel(c, () => rr(c, x - 6, y - 6, w + 12, h + 12, 3), P.wood, S(P.wood, 0.4), [3, 0], 2);
  c.fillStyle = lin(c, x, y, x, y + h, [[0, P.outside], [1, mix(P.outside, '#000', 0.3)]]); c.fillRect(x, y, w, h);
  if (o.day) { c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x + 6, y + 6, w * 0.35, h - 12); }
  else { c.fillStyle = rad(c, x + w * 0.8, y + h * 0.25, 2, w * 0.6, [[0, 'rgba(255,200,120,0.35)'], [1, 'rgba(255,200,120,0)']]); c.fillRect(x, y, w, h); }
  c.strokeStyle = INK; c.lineWidth = 2.2; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(x + i * w / 4, y); c.lineTo(x + i * w / 4, y + h); c.stroke(); }
  c.beginPath(); c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2); c.stroke();
  cel(c, () => { c.beginPath(); c.moveTo(x + w - 4, y - 10); c.lineTo(x + w + 18, y - 10); c.quadraticCurveTo(x + w + 26, y + h * 0.6, x + w + 14, y + h + 16); c.lineTo(x + w - 12, y + h + 16); c.quadraticCurveTo(x + w - 2, y + h * 0.5, x + w - 4, y - 10); c.closePath(); }, '#c9b48a', '#a08c66', [4, 0], 1.8);
}
// the main door, with its kundi (a sliding bolt) on the left edge; shake = the bolt rattling (parts 2/3)
export function mainDoor(c, x, y, w, h, P, o = {}) {
  cel(c, () => rr(c, x - 8, y - 8, w + 16, h + 8, 3), mix(P.wood, '#000', 0.2), S(P.wood, 0.5), [3, 0], 2.2);
  cel(c, () => rr(c, x, y, w, h, 2), P.wood, S(P.wood, 0.4), [6, 0], 2.2);
  c.strokeStyle = rgba(INK, 0.55); c.lineWidth = 1.6; for (const [px, py, pw, ph] of [[0.14, 0.07, 0.72, 0.36], [0.14, 0.52, 0.72, 0.4]]) { rr(c, x + w * px, y + h * py, w * pw, h * ph, 3); c.stroke(); }
  const ky = y + h * 0.47, dx = (o.shake || 0) * Math.sin((o.t || 0) * 60) * 2;
  cel(c, () => rr(c, x + 6, ky - 9, 26, 18, 3), '#b9a07a', '#8a7454', [2, 0], 1.6);
  cel(c, () => rr(c, x + 2 + dx, ky - 3, 36, 6, 3), '#d4bf96', '#a08c66', [0, 2], 1.4);
  circ(c, x + 36 + dx, ky + 6, 5); c.lineWidth = 2; c.strokeStyle = '#8a7454'; c.stroke();
}
export function wallClock(c, x, y, r, secs) {
  cel(c, () => circ(c, x, y, r), '#efe6d0', '#cdbf9e', [2, 0], 2);
  const hr = (secs / 3600) % 12, mn = (secs / 60) % 60;
  c.lineCap = 'round'; c.strokeStyle = INK;
  for (const [a, l, w] of [[hr / 12 * TAU, r * 0.5, 3], [mn / 60 * TAU, r * 0.78, 2]]) { c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(a) * l, y - Math.cos(a) * l); c.stroke(); }
}
// the hall, seen from the CCTV high in the corner (one-point perspective); o.door = Dadaji's door open 0..1
export function hallSet(c, t, P, o = {}) {
  poly(c, [[0, 0], [W, 0], [W, 10], [470, 120], [110, 120], [0, 10]]); c.fillStyle = P.ceil; c.fill();
  poly(c, [[0, 10], [110, 120], [110, 520], [0, 700]]); c.fillStyle = P.side; c.fill();
  poly(c, [[W, 10], [470, 120], [470, 520], [W, 700]]); c.fillStyle = mix(P.side, '#000000', 0.12); c.fill();
  const floor = () => poly(c, [[0, 700], [110, 520], [470, 520], [W, 700], [W, H], [0, H]]);
  floor(); c.fillStyle = lin(c, 0, 520, 0, H, [[0, P.floor], [1, P.floorL]]); c.fill();
  c.save(); floor(); c.clip(); c.strokeStyle = 'rgba(0,0,0,0.16)'; c.lineWidth = 1.5;
  for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(110 + i * 45, 520); c.lineTo(lerp(-260, W + 260, i / 8), H); c.stroke(); }
  for (const y of [548, 590, 650, 735, 850]) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.restore();
  c.fillStyle = P.wall; c.fillRect(110, 120, 360, 400);
  c.fillStyle = mix(P.wall, '#000000', 0.2); c.fillRect(110, 506, 360, 14);
  c.strokeStyle = rgba(INK, 0.8); c.lineWidth = 2; c.strokeRect(110, 120, 360, 400);
  for (const [a, b] of [[[0, 10], [110, 120]], [[W, 10], [470, 120]], [[0, 700], [110, 520]], [[W, 700], [470, 520]]]) { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
  // Dadaji's door on the left wall (it swings into the room)
  const dq = [[30, 223], [95, 237], [95, 545], [30, 651]], op = o.door || 0;
  poly(c, dq); c.fillStyle = op > 0 ? '#12161f' : P.wood; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  if (op > 0) { const fx = lerp(30, 84, op); poly(c, [[fx, lerp(223, 230, op)], [95, 237], [95, 545], [fx, lerp(651, 600, op)]]); c.fillStyle = mix(P.wood, '#000', 0.15); c.fill(); c.stroke(); }   // hinged on the far edge, it swings into his room
  else { circ(c, 84, 400, 3.5); c.fillStyle = '#d9a640'; c.fill(); }
  // the back wall: Dadi's photo above her chair, the window, the clock, the main door
  dadiPhoto(c, 140, 196, 66, 88, P);
  chairShawl(c, 172, 516, P);
  windowSet(c, 240, 238, 84, 120, P, { day: o.day });
  wallClock(c, 400, 200, 22, o.clock ?? 3 * 3600);
  mainDoor(c, 352, 282, 96, 238, P, { shake: o.shake, t });
  c.fillStyle = '#e8e2d2'; c.fillRect(334, 372, 10, 16); c.strokeStyle = INK; c.lineWidth = 1.2; c.strokeRect(334, 372, 10, 16);
  if (o.stickOnFloor) caneStick(c, [356, 560], [452, 584], 1);
}
// Dadaji, full body, hunched over his stick (x, y = feet); walk 0..1 = how much he is stepping
export function dadaFull(c, t, x, y, h, o = {}) {
  const wk = o.walk || 0, wp = wk > 0 ? walk(t * 3.4, 0.32 * wk) : {};
  const pose = { ...wp, lean: 0.16, headY: 1.6, armF: [0.62, -0.42], handF: 'fist', armB: wk > 0 ? wp.armB : [-0.06, 0.3], ...(o.pose || {}) };
  if (o.sway) pose.lean += Math.sin(t * 1.3) * 0.015;
  const P = { x, y, h, t, flip: o.flip ?? 1, style: DADA_FULL, pose, face: { expr: o.expr || 'tired', look: o.look || [1, 0.12] }, alpha: o.alpha ?? 1 };
  person(c, P);
  const hd = handAt(P, 'F');
  c.save(); c.globalAlpha *= o.alpha ?? 1; caneStick(c, [hd[0] + 2 * (P.flip ?? 1), hd[1] - 6], [hd[0] + 14 * (P.flip ?? 1), y + 2], h / 230); c.restore();
  return P;
}

// ---------------------------------------------------------------- the CCTV look
export function nightVision(c, t, k = 1) {
  c.save();
  c.globalCompositeOperation = 'saturation'; c.fillStyle = `rgba(128,128,128,${k})`; c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'multiply'; c.fillStyle = rgba('#86e6c8', k); c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'screen'; c.fillStyle = rgba('#082a22', 0.85 * k); c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'source-over';
  c.fillStyle = 'rgba(0,0,0,0.13)'; for (let y = 0; y < H; y += 3) c.fillRect(0, y, W, 1);
  const by = ((t * 70) % (H + 240)) - 120; c.fillStyle = lin(c, 0, by - 70, 0, by + 70, [[0, 'rgba(170,255,225,0)'], [0.5, 'rgba(170,255,225,0.07)'], [1, 'rgba(170,255,225,0)']]); c.fillRect(0, by - 70, W, 140);
  const r = rng(Math.floor(t * 24) + 7); c.fillStyle = 'rgba(210,255,235,0.09)'; for (let i = 0; i < 260; i++) c.fillRect(r() * W, r() * H, 1.6, 1.6);
  c.fillStyle = rad(c, W / 2, H / 2, 200, 640, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,10,8,0.55)']]); c.fillRect(0, 0, W, H);
  c.restore();
}
export function hud(c, t, secs, o = {}) {
  c.save(); c.textBaseline = 'middle';
  if (Math.floor(t * 1.6) % 2 === 0) { circ(c, 40, 112, 7); c.fillStyle = '#ff3b30'; c.fill(); }
  c.font = '700 17px Consolas, "Segoe UI", monospace'; c.fillStyle = 'rgba(220,255,240,0.92)'; c.textAlign = 'left';
  c.fillText('REC', 54, 112); c.fillText(o.cam || 'CAM 01 • HALL', 30, 140);
  c.textAlign = 'right'; c.font = '700 19px Consolas, "Segoe UI", monospace'; c.fillText(hms(secs), 512, 112);
  c.font = '700 14px Consolas, "Segoe UI", monospace'; c.fillText(o.date || '14-11-2026', 512, 136);
  if (o.ff > 0) { c.globalAlpha = clamp(o.ff * 3); c.font = '800 26px Consolas, monospace'; c.fillText('▶▶ x64', 512, 176); c.globalAlpha = 1; }
  if (o.zoom) { c.font = '700 15px Consolas, monospace'; c.fillText(o.zoom, 512, 160); }
  c.strokeStyle = 'rgba(220,255,240,0.8)'; c.lineWidth = 2.5;
  for (const [x, y, sx, sy] of [[18, 92, 1, 1], [522, 92, -1, 1], [18, 720, 1, -1], [522, 720, -1, -1]]) { c.beginPath(); c.moveTo(x, y + sy * 30); c.lineTo(x, y); c.lineTo(x + sx * 30, y); c.stroke(); }
  c.restore();
}
// a CCTV motion-detection box around someone
export function motionBox(c, t, x, y, w, h, k = 1) {
  if (k <= 0 || Math.floor(t * 3) % 4 === 3) return;
  c.save(); c.globalAlpha *= k; c.strokeStyle = '#9dffd0'; c.lineWidth = 2; c.setLineDash([8, 5]); c.strokeRect(x, y, w, h); c.setLineDash([]);
  c.font = '700 13px Consolas, monospace'; c.fillStyle = '#9dffd0'; c.textAlign = 'left'; c.fillText('MOTION', x, y - 8); c.restore();
}

// ---------------------------------------------------------------- more cast (parts 2 and 3)
export const PAPA = {
  skin: '#b87c56', hair: '#2a2224', hairHi: '#6a5a5e', iris: '#3a2418',
  fw: 0.37, jaw: 0.3, chinW: 0.13, chinY: 0.5, cheekY: 0.12,
  eyeX: 0.155, eyeY: -0.012, eyeW: 0.064, eyeH: 0.035, browY: -0.115, browW: 0.045, noseY: 0.172, mouthY: 0.312, mouthW: 0.1,
  hairStyle: 'side', stache: 'thick', beard: null, bags: 0.45, neckW: 0.16, shW: 1.02, body: 'shirt', shirt: '#5d6880', tee: '#e9e1cf',
};
export const THIEF = {
  skin: '#a8714c', hair: '#141015', hairHi: '#4a3e48', iris: '#2a1a10',
  fw: 0.36, jaw: 0.3, chinW: 0.13, chinY: 0.5, cheekY: 0.13,
  eyeX: 0.155, eyeY: -0.01, eyeW: 0.062, eyeH: 0.03, browY: -0.105, browW: 0.05, noseY: 0.17, mouthY: 0.31, mouthW: 0.095,
  hairStyle: 'slick', stache: null, beard: 'stubble', bags: 0.75, neckW: 0.16, shW: 1.0, body: 'tee', tee: '#24252c',
};
const HOOD_FULL = { skin: '#6d5444', hair: '#141015', hairStyle: 'neat', top: '#2a2b33', jacket: '#1e1f26', pants: '#22232b', shoes: '#15151a', sole: '#2a2a30' };
const DADI_GHOST = { skin: '#c99068', hair: '#d4cfc6', hairStyle: 'bun', grey: '#eeeae4', top: '#ece4d2', jacket: SHAWL, kurta: true, pants: '#d9d2c4', shoes: '#4a3a34' };
export const LIT = { wall: '#d9b98a', side: '#c9a676', ceil: '#e8cfa0', floor: '#9a7656', floorL: '#b08a66', wood: '#7a5236', frame: '#b08a44', outside: '#0b1220' };

// a hooded figure, full body (x, y = feet); the face is lost in the dark of the hood
export function hooded(c, t, x, y, h, o = {}) {
  const wk = o.walk || 0, wp = wk > 0 ? walk(t * (o.run ? 9 : 5), (o.run ? 1.2 : 0.8) * wk) : {};
  const P = { x, y, h, t, flip: o.flip ?? 1, style: HOOD_FULL, pose: { ...wp, lean: o.run ? 0.25 : 0.05, headTilt: o.lookUp ? -0.3 : 0, ...(o.pose || {}) }, face: { expr: 'neutral', look: [1, 0], blink: false }, alpha: o.alpha ?? 1 };
  person(c, P);
  const J = joints(P), f = P.flip ?? 1, hu = 16 * J.u, hx = x + J.head[0] * f, hy = y + J.head[1];
  c.save(); c.globalAlpha *= o.alpha ?? 1;
  cel(c, () => { c.beginPath(); c.ellipse(hx - f * hu * 0.06, hy - hu * 0.06, hu * 0.64, hu * 0.7, 0, 0, TAU); }, '#1e1f26', '#121318', [-f * hu * 0.1, 0], Math.max(1.7, 2.7 * h / 500));
  c.fillStyle = '#060709'; ell(c, hx + f * hu * 0.2, hy + hu * 0.05, hu * 0.34, hu * 0.46); c.fill();
  c.restore();
  return P;
}
// Aarav, full body (the default style of adult.mjs)
export function aaravFull(c, t, x, y, h, o = {}) {
  const wk = o.walk || 0, wp = wk > 0 ? walk(t * (o.run ? 10 : 6), (o.run ? 1.2 : 0.8) * wk) : {};
  const P = { x, y, h, t, flip: o.flip ?? 1, pose: { ...wp, lean: o.run ? 0.18 : 0, ...(o.pose || {}) }, face: { expr: o.expr || 'surprised', look: o.look || [1, 0] }, alpha: o.alpha ?? 1 };
  person(c, P);
  if (o.stick) { const hd = handAt(P, 'F'); caneStick(c, [hd[0] + 2 * (P.flip ?? 1), hd[1] - 6], [hd[0] + 12 * (P.flip ?? 1), y + 2], h / 230); }
  return P;
}
// Dadi, as a faint figure in her green shawl (the last shot of part 3)
export function dadiGhost(c, t, x, y, h, alpha = 0.6) {
  person(c, { x, y, h, t, flip: 1, style: DADI_GHOST, pose: { lean: 0.06, armF: [0.1, 0.4], armB: [-0.05, 0.3] }, face: { expr: 'lonely', look: [1, 0.1], blink: false }, alpha });
}

// ---------------------------------------------------------------- the CCTV look: the hall light switched on (the IR picture blooms)
export function irLight(c, k) {
  if (k <= 0) return;
  c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = `rgba(190,255,230,${0.3 * k})`; c.fillRect(0, 0, W, H);
  c.fillStyle = rad(c, 290, 40, 10, 560, [[0, `rgba(235,255,245,${0.55 * k})`], [1, 'rgba(235,255,245,0)']]); c.fillRect(0, 0, W, H); c.restore();
}
// a picture-in-a-box: draw() paints a full 540x960 frame, shown scaled into (x, y, w, h)
export function thumb(c, x, y, w, h, draw) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(x, y); c.scale(w / W, h / H); draw(); c.restore();
  c.strokeStyle = 'rgba(220,255,240,0.85)'; c.lineWidth = 2; c.strokeRect(x, y, w, h);
}
// half the screen: side -1 = left, 1 = right; dx = how far the picture is slid sideways
export function half(c, side, dx, draw) {
  c.save(); c.beginPath(); c.rect(side < 0 ? 0 : W / 2, 0, W / 2, H); c.clip(); c.translate(dx, 0); draw(); c.restore();
}

// ---------------------------------------------------------------- sets for parts 2 and 3
// outside the front door, seen from the gate camera: the house wall, the hall window (lit = the hall light is on inside),
// the main door, a tulsi pot, the shoe rack, the steps; o.silhouette = Dadaji standing in the lit window
export function porchSet(c, t, P, o = {}) {
  c.fillStyle = '#0a0f18'; c.fillRect(0, 0, W, H);
  c.fillStyle = lin(c, 0, 0, 0, 150, [[0, '#101826'], [1, '#1a2434']]); c.fillRect(0, 0, W, 150);
  c.fillStyle = P.wall; c.fillRect(0, 150, W, 470);
  c.strokeStyle = 'rgba(0,0,0,0.12)'; c.lineWidth = 1.5; for (let y = 190; y < 620; y += 42) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  cel(c, () => rr(c, -10, 140, W + 20, 18, 2), mix(P.wall, '#000', 0.3), S(P.wall, 0.5), [0, 4], 2);
  // the hall window (from outside)
  const lit = o.light || 0;
  cel(c, () => rr(c, 96, 286, 148, 196, 4), P.wood, S(P.wood, 0.4), [4, 0], 2.2);
  c.fillStyle = lit > 0 ? mix('#141a26', '#ffd98a', lit) : '#141a26'; c.fillRect(106, 296, 128, 176);
  if (lit > 0) { c.fillStyle = rad(c, 170, 384, 10, 200, [[0, `rgba(255,220,150,${0.45 * lit})`], [1, 'rgba(255,220,150,0)']]); c.fillRect(-40, 180, 420, 420); }
  if (o.silhouette > 0) { c.save(); c.beginPath(); c.rect(106, 296, 128, 176); c.clip(); c.globalAlpha *= o.silhouette; c.fillStyle = '#1a1410';
    ell(c, 172, 372, 26, 30); c.fill(); c.beginPath(); c.moveTo(118, 472); c.quadraticCurveTo(124, 410, 172, 404); c.quadraticCurveTo(222, 410, 228, 472); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,230,180,0.7)'; c.lineWidth = 1.5; for (const d of [-9, 9]) { ell(c, 172 + d, 368, 7, 5); c.stroke(); } c.restore(); }
  c.strokeStyle = INK; c.lineWidth = 2.4; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(106 + i * 32, 296); c.lineTo(106 + i * 32, 472); c.stroke(); } c.beginPath(); c.moveTo(106, 384); c.lineTo(234, 384); c.stroke();
  // the main door (outside face) and its frame
  cel(c, () => rr(c, 290, 262, 140, 358, 3), mix(P.wood, '#000', 0.25), S(P.wood, 0.5), [4, 0], 2.4);
  cel(c, () => rr(c, 300, 272, 120, 348, 2), P.wood, S(P.wood, 0.4), [8, 0], 2.4);
  c.strokeStyle = rgba(INK, 0.55); c.lineWidth = 1.6; rr(c, 316, 292, 88, 130, 3); c.stroke(); rr(c, 316, 440, 88, 160, 3); c.stroke();
  cel(c, () => rr(c, 306, 430, 12, 30, 3), '#c9b48a', '#9a8a66', [2, 0], 1.6);
  if (lit > 0) { c.fillStyle = `rgba(255,220,150,${0.5 * lit})`; c.fillRect(300, 614, 120, 6); }   // light under the door
  // the porch floor, a tulsi pot, the shoe rack, the steps
  c.fillStyle = lin(c, 0, 620, 0, H, [[0, P.floor], [1, P.floorL]]); c.fillRect(0, 620, W, H - 620);
  c.strokeStyle = 'rgba(0,0,0,0.15)'; for (const y of [660, 720, 800, 900]) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  cel(c, () => { c.beginPath(); c.moveTo(30, 560); c.lineTo(90, 560); c.lineTo(82, 620); c.lineTo(38, 620); c.closePath(); }, '#8a4a2a', '#6a3418', [4, 0], 2);
  for (let i = 0; i < 7; i++) { const a = -1.2 + i * 0.4; cel(c, () => ell(c, 60 + Math.sin(a) * 26, 540 - Math.cos(a) * 20, 9, 16, a), '#4f8a4a', '#3a6a36', [2, 0], 1.4); }
  cel(c, () => rr(c, 448, 540, 80, 80, 3), '#6a5040', '#4a3828', [4, 0], 2);
  c.fillStyle = '#2a2026'; c.fillRect(458, 556, 26, 8); c.fillRect(490, 556, 26, 8); c.fillRect(462, 590, 50, 8);
  cel(c, () => rr(c, -10, 780, W + 20, 40, 3), mix(P.floor, '#fff', 0.08), S(P.floor, 0.4), [0, 6], 2);
  cel(c, () => rr(c, -10, 880, W + 20, 40, 3), mix(P.floor, '#fff', 0.08), S(P.floor, 0.4), [0, 6], 2);
}
export const PORCH = { wall: '#7a8494', wood: '#6a4a32', floor: '#6a6460', floorL: '#7a7470' };
// the kundi, close up, from inside: shake 0..1 = rattling, wire 0..1 = a thin wire sliding in through the gap; day = daylight
export function latchClose(c, t, o = {}) {
  const day = o.day, wood = day ? '#8a5a34' : '#5a3c26';
  c.fillStyle = day ? '#e6d4b4' : '#1a1418'; c.fillRect(0, 0, W, H);
  cel(c, () => rr(c, 140, -20, 440, H + 40, 0), wood, S(wood, 0.4), [10, 0], 3);
  c.strokeStyle = rgba(INK, 0.5); c.lineWidth = 2.4; rr(c, 190, 80, 300, 300, 6); c.stroke(); rr(c, 190, 600, 300, 340, 6); c.stroke();
  cel(c, () => rr(c, 60, -20, 80, H + 40, 0), day ? '#6a4628' : '#3a281a', '#2a1c12', [6, 0], 3);   // the frame
  if (!day) { c.fillStyle = rad(c, 140, 470, 4, 260, [[0, rgba('#ef6f5e', 0.35)], [1, rgba('#ef6f5e', 0)]]); c.fillRect(0, 200, 400, 540); c.fillStyle = rgba('#ef6f5e', 0.7); c.fillRect(138, 0, 3, H); }
  const sh = o.shake || 0, dx = sh * Math.sin(t * 70) * 6 + sh * Math.sin(t * 23) * 3;
  cel(c, () => rr(c, 70, 440, 60, 64, 6), '#b9a07a', '#8a7454', [3, 0], 2.4);
  cel(c, () => rr(c, 170, 432, 180, 80, 8), '#c9b088', '#9a8460', [4, 0], 2.6);
  cel(c, () => rr(c, 60 + dx, 456, 300, 32, 14), '#e2cfa6', '#b09c74', [0, 6], 2.6);
  c.save(); c.translate(330 + dx, 520 + Math.abs(dx) * 0.6); c.rotate(sh * Math.sin(t * 40) * 0.25); c.beginPath(); c.arc(0, 26, 24, 0, TAU); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.lineWidth = 6; c.strokeStyle = '#c9b088'; c.stroke(); c.restore();
  for (const [x, y] of [[190, 450], [190, 494], [330, 450], [330, 494]]) { circ(c, x, y, 5); c.fillStyle = '#8a7454'; c.fill(); }
  if (o.wire > 0) { const k = clamp(o.wire), x1 = lerp(130, 250, k), y1 = lerp(560, 500, k);
    c.lineCap = 'round'; for (const [col, w] of [[INK, 5], ['#c8ccd4', 2.6]]) { c.beginPath(); c.moveTo(40, 600); c.quadraticCurveTo(120, 590, x1, y1); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
    circ(c, x1, y1, 3.5); c.fillStyle = '#ffd2c8'; c.fill(); c.fillStyle = rad(c, x1, y1, 1, 24, [[0, 'rgba(239,111,94,0.8)'], [1, 'rgba(239,111,94,0)']]); c.fillRect(x1 - 30, y1 - 30, 60, 60); }
  if (!day) { c.fillStyle = rad(c, W / 2, H / 2, 150, 600, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(4,4,8,0.75)']]); c.fillRect(0, 0, W, H); }
}
// a hospital room: cold teal walls, blinds, a drip stand, a heart monitor; warm = morning light
export function hospitalSet(c, t, o = {}) {
  const warm = o.warm || 0;
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, mix('#24474a', '#d8c4a0', warm)], [1, mix('#122628', '#9a8466', warm)]]); c.fillRect(0, 0, W, H);
  cel(c, () => rr(c, 300, 90, 200, 230, 4), mix('#5a7a80', '#f2e2c0', warm), '#3a5a60', [4, 0], 2.2);
  c.strokeStyle = rgba(INK, 0.4); c.lineWidth = 2; for (let y = 104; y < 320; y += 14) { c.beginPath(); c.moveTo(304, y); c.lineTo(496, y); c.stroke(); }
  if (warm > 0) { c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = `rgba(255,220,160,${0.35 * warm})`; poly(c, [[300, 90], [500, 90], [540, 700], [180, 700]]); c.fill(); c.restore(); }
  c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(70, 160); c.lineTo(70, 700); c.stroke(); c.strokeStyle = '#b8c0c8'; c.lineWidth = 3.5; c.stroke();
  cel(c, () => rr(c, 48, 150, 44, 64, 10), 'rgba(220,240,255,0.85)', 'rgba(170,200,220,0.85)', [4, 0], 2);
  c.strokeStyle = '#b8c0c8'; c.lineWidth = 2; c.beginPath(); c.moveTo(70, 214); c.quadraticCurveTo(120, 420, 180, 560); c.stroke();
  cel(c, () => rr(c, 400, 360, 120, 90, 8), '#2a3036', '#1a1e22', [4, 0], 2.2);
  c.fillStyle = '#0a1a14'; c.fillRect(410, 370, 100, 66);
  c.strokeStyle = '#6dffb0'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 50; i++) { const x = 412 + i * 2, ph = ((x - 412) / 100 + t * 0.9) % 1; const y = 404 - (ph > 0.42 && ph < 0.46 ? 22 : ph > 0.46 && ph < 0.5 ? -10 : 0); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  cel(c, () => rr(c, 60, 520, 420, 120, 26), '#e9ecef', '#b9c0c8', [0, 8], 2.4);   // the pillow
}
// the police station wall behind the thief: height lines; o.flash = red/blue police light from the sides
export function mugshotBg(c, t, o = {}) {
  c.fillStyle = '#3a3f48'; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(230,235,240,0.35)'; c.lineWidth = 2; c.font = '700 16px Consolas, monospace'; c.fillStyle = 'rgba(230,235,240,0.5)'; c.textAlign = 'left';
  for (let i = 0; i < 9; i++) { const y = 120 + i * 70; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); c.fillText(`${6 - i * 0.25}'`, 12, y - 8); }
  if (o.flash) { const ph = Math.floor(t * 4) % 2; c.fillStyle = rad(c, ph ? 0 : W, 300, 10, 420, [[0, ph ? 'rgba(255,50,50,0.45)' : 'rgba(60,110,255,0.45)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H); }
}
// a kitchen in daylight (tiles, a window, a steel-utensil shelf, the counter)
export function kitchenBg(c) {
  c.fillStyle = '#efe4cc'; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(160,140,110,0.35)'; c.lineWidth = 1.5; for (let x = 0; x < W; x += 54) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 600); c.stroke(); } for (let y = 0; y < 600; y += 54) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  cel(c, () => rr(c, 330, 90, 170, 170, 6), '#bfe0f0', '#9cc4d8', [0, 0], 2.4); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(340, 100, 60, 150);
  cel(c, () => rr(c, 20, 140, 220, 14, 3), '#8a5a34', '#653f22', [0, 4], 2);
  for (let i = 0; i < 4; i++) cel(c, () => circ(c, 50 + i * 50, 122, 18), '#c9ced6', '#9aa0aa', [4, 0], 1.8);
  cel(c, () => rr(c, -10, 600, W + 20, 380, 4), '#8a6a4a', '#6a4e34', [0, 10], 2.4);
}
// Mummy, with her bun and bindi (P like bust()'s)
export function mummy(c, P) {
  const [ux, uy] = headPt(MUMMY, P, -0.3, -0.36); cel(c, () => circ(c, ux - 12 * P.s / 250, uy - 4 * P.s / 250, P.s * 0.15), MUMMY.hair, S(MUMMY.hair, 0.4), [4, 0], 2.4);
  bust(c, MUMMY, P);
  const [bx, by] = headPt(MUMMY, P, 0, -0.17); circ(c, bx, by, P.s * 0.018); c.fillStyle = '#c0262d'; c.fill();
}
// dark circles under Dadaji's eyes (a bust drawn with P)
export function darkCircles(c, P, k = 1) {
  c.save(); c.globalCompositeOperation = 'multiply';
  for (const sd of [-1, 1]) { const [x, y] = headPt(DADAJI, P, sd * DADAJI.eyeX, DADAJI.eyeY + 0.075); c.fillStyle = `rgba(70,40,60,${0.5 * k})`; ell(c, x, y, P.s * 0.06, P.s * 0.025); c.fill(); }
  c.restore();
}

// ---------------------------------------------------------------- the series tag, the question card, the scene sequencer
function seriesTag(c, t, part) {
  const k = seg(t, 0, 0.3) * (1 - seg(t, 3.4, 3.8)); if (k <= 0) return;
  c.save(); c.globalAlpha = k; c.font = '800 17px "Nirmala UI", sans-serif'; const s = `रात 3 बजे वाले दादाजी • भाग ${part}/3`, w = c.measureText(s).width + 30;
  c.beginPath(); c.roundRect(270 - w / 2, 40, w, 34, 17); c.fillStyle = 'rgba(0,0,0,0.6)'; c.fill(); c.strokeStyle = AMBER; c.lineWidth = 2; c.stroke();
  c.fillStyle = AMBER; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 270, 58); c.restore();
}
function endCard(c, t, L, Sh, K, next) {
  const a = L.a('ask'), q = seg(t, a, a + 0.4); if (q <= 0) return;
  c.fillStyle = `rgba(4,6,10,${0.9 * q})`; c.fillRect(0, 0, W, H);
  const lines = String(Sh.line(K.ask).text || '').split('\n');
  bigTitle(c, lines[0], 270, 290, lines[0].length > 16 ? 40 : 50, q, '#fff');
  lines.slice(1).forEach((s, i) => card(c, 270, 390 + i * 78, s, seg(t, a + 0.3 + i * 0.25, a + 0.6 + i * 0.25), { size: 25, bg: i ? TEAL : CORAL, col: '#fff' }));
  bigTitle(c, next, 270, 600, 30, seg(t, a + 0.9, a + 1.3), AMBER);
}
// SC = [[line id where the scene starts, scene(c, t, L)], ...]; the scenes cross-fade over 0.25 s
export function makeSequence(K, SC, { part, next }) {
  return function draw(c, t, Sh) {
    const L = { a: id => Sh.line(K[id]).a, b: id => Sh.line(K[id]).b, words: id => Sh.line(K[id]).words || [] };
    const starts = SC.map(([id], i) => (i === 0 ? -1 : L.a(id) - 0.15));
    let i = 0; while (i + 1 < SC.length && t >= starts[i + 1]) i++;
    const fade = i > 0 ? clamp((t - starts[i]) / 0.25) : 1;
    if (fade < 1) { c.save(); SC[i - 1][1](c, t, L); c.restore(); }
    c.save(); c.globalAlpha = fade; SC[i][1](c, t, L); c.restore();
    seriesTag(c, t, part); endCard(c, t, L, Sh, K, next);
  };
}
// the one-take voice already breathes between lines: short beats to 30%, dramatic pauses to 60%
export function prepLines(LINES) {
  LINES.forEach(l => { if (l.gap && !l.silent) l.gap = +(l.gap * (l.gap <= 0.4 ? 0.3 : 0.6)).toFixed(2); });
  const K = {}; LINES.forEach((l, i) => { K[l.id] = i; }); return K;
}
// the look, voices and music every part shares
export const BASE = {
  noFadeIn: true, endCard: false,
  bg: '#05070b', vignette: 0.55, grain: 0.05, grade: { col: '#1b2a44', amt: 0.07, mode: 'soft-light' },
  subY: 770, accent: CORAL, titleOut: 0,
  handleAt: [30, 672],   // the channel handle sits bottom-left, above the subtitles: the CCTV HUD owns the top corners
  voices: {
    nar: { speaker: 'mukul_hi_suspense', model: 'bulbul:v4-flash', pace: 1.15, temperature: 0.5 },     // the narrator: low, suspense
    dada: { speaker: 'mani_hi_conversational', model: 'bulbul:v4-flash', pace: 0.85, temperature: 0.5 }, // Dadaji: old, tired, warm
    mom: { speaker: 'simran_hi_conversation', model: 'bulbul:v4-flash', pace: 1.0, temperature: 0.5 },  // Mummy
    thief: { speaker: 'ratan_hi_latenight', model: 'bulbul:v4-flash', pace: 0.9, temperature: 0.5 },    // the thief: low, rough
  },
  music: { root: 38, scale: 'phrygian', prog: [0, 1, 0, 6], chord: 6.5, level: 0.05, bells: false, pulse: false, warmth: 460, duck: 0.55, attack: 2 },
};


// re-exported for the stories
export { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, rr, ell, circ, poly, title, cam, person, walk, handAt, joints, cel, S, phone, impact, bust, X, keys, blink, headPt, INK, wordAt, card, bigTitle, sky, S_ };
