// चाचा जासूस (Facebook page "Unfiltered Riddles"): the recurring cast + the on-screen cards every case shares.
// Front-view cel-shaded chibi people (the #17/#27 Chacha design, generalised): feet at y 0, ~130 units tall at s = 1.
// Script: scripts/unfiltered-riddles-ep01-haar.md. Episode files: stories/sfbcaseN.mjs.
import { W, H, clamp, lerp, seg, ease, rng, rr, ell, circ, poly, glow, cel, S, lin, talk } from './paw.mjs';
import { capsule } from './adult.mjs';
import { FONT } from './engine.mjs';

export const EN = '"Segoe UI Black", "Arial Black", "Segoe UI", sans-serif';
export const NAV = '#1c2a4d', GOLD = '#f7c93b', RED = '#c62828', GRN = '#2e8b57', PAPER = '#f1e5c8', INKC = '#1f1a2b';

// ---------------------------------------------------------------- the cast (looks fixed across every case)
export const CAST = {
  chacha: { skin: '#c98c62', top: '#f4ecd8', vest: '#8a4f2a', pants: '#ecebe4', shoes: '#6b3a1e', hair: 'topi', stache: 'white', brow: '#e8e4dc', glasses: true, belly: 0.3, stick: true },
  bunty: { skin: '#d9a27a', top: '#f2a33a', pants: '#2f3a6e', shoes: '#efe7d6', hair: 'puff', brow: '#2a2026', belly: 0.9, wide: 1.12, pockets: true },
  pappu: { skin: '#a8714c', top: '#7d8a96', pants: '#3a3f4a', shoes: '#5a3a22', hair: 'cap', stache: 'thin', brow: '#2a2026', mud: true },
  dinky: { skin: '#d6a07c', top: '#2b2b33', vest: '#5a6b80', pants: '#26314f', shoes: '#efe7d6', hair: 'neat', brow: '#2a2026', wide: 0.86, camera: true },
  lalloo: { skin: '#b97a4f', top: '#f4f2ea', pants: '#efe6cf', shoes: '#6b4a2a', hair: 'bald', stache: 'handle', brow: '#2a2026', belly: 1.25, wide: 1.22, gamchha: true, sticky: true },
  bhabhi: { skin: '#c98c62', top: '#b71c5c', skirt: '#b71c5c', border: GOLD, hair: 'bun', brow: '#2a2026', bindi: true, dupatta: '#e8a33a' },
  pinky: { skin: '#d9a27a', top: '#c62828', skirt: '#c62828', border: GOLD, hair: 'veil', brow: '#2a2026', bindi: true, veil: '#d32f2f' },
  bhaiya: { skin: '#b98058', top: '#7a2e3a', vest: null, pants: '#ecebe4', shoes: '#4a2a1a', hair: 'gray', stache: 'gray', brow: '#bdb6aa', belly: 0.6, wide: 1.08 },
};
export const NAMES = { chacha: 'चाचा', bunty: 'बंटी', pappu: 'पप्पू', dinky: 'डिंकी', lalloo: 'लल्लू', bhabhi: 'भाभी', pinky: 'पिंकी', bhaiya: 'बड़े भैया' };

const EXP = {
  neutral: { br: 0, eye: 1, m: 'smile' }, smile: { br: 0.1, eye: 1, m: 'smile' }, smug: { br: -0.2, eye: 0.75, m: 'smirk' },
  happy: { br: 0.25, eye: 'arc', m: 'grin' }, grin: { br: 0.15, eye: 1, m: 'grin' }, shock: { br: 0.5, eye: 1.3, m: 'o', pupil: 0.6 },
  think: { br: 0.3, eye: 1, m: 'side', look: [0.6, -0.7] }, angry: { br: -0.6, eye: 1, m: 'shout' }, sad: { br: 0.45, eye: 0.85, m: 'frown', look: [0, 0.6] },
  worry: { br: 0.4, eye: 1, m: 'frown', sweat: true }, sly: { br: -0.3, eye: 0.7, m: 'smirk', look: [-0.7, 0] }, eat: { br: 0.2, eye: 'arc', m: 'full' },
  scream: { br: 0.6, eye: 1.3, m: 'scream', pupil: 0.5 }, sure: { br: -0.25, eye: 0.85, m: 'flat' }, sleep: { br: 0.1, eye: 'shut', m: 'smile' },
  nervous: { br: 0.35, eye: 1, m: 'teeth', sweat: true, look: [-0.6, 0] },
};

// ---------------------------------------------------------------- one person
// o: pose ('stand' 'finger' 'point' 'cheer' 'face' 'hold' 'hold2' 'heart' 'shrug' 'crouch' 'fold' 'sit' 'wipe'),
// expr, t, talk (0..1 mouth), flip, item ('camera' 'torch' 'ladle' 'laddu' 'jalebi' 'keys' 'notes' 'necklace' 'neck2'),
// look [x, y], seed, necklace (wears it), crumbs
export function dude(c, x, y, s, P, o = {}) {
  c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s);
  const t = o.t || 0, pose = o.pose || 'stand', lw = 2.6, sd0 = o.seed || 0;
  const cr = pose === 'crouch' ? 1 : 0, sit = pose === 'sit' || o.sit ? 1 : 0;
  const bob = cr * 12 + sit * 16 + (pose === 'cheer' ? -Math.abs(Math.sin(t * 7)) * 6 : 0) + Math.sin(t * 1.7 + sd0) * 0.7;
  const bw = P.wide || 1, bel = P.belly || 0, sk = S(P.skin, 0.25);
  ell(c, 0, 0, 30 * bw, 7); c.fillStyle = 'rgba(20,10,0,0.28)'; c.fill();
  // ---- legs / skirt
  if (P.skirt) {
    cel(c, () => { c.beginPath(); c.moveTo(-21 * bw, -40 + bob); c.lineTo(21 * bw, -40 + bob); c.quadraticCurveTo(30, -18, 34, -2); c.lineTo(-34, -2); c.quadraticCurveTo(-30, -18, -21 * bw, -40 + bob); c.closePath(); }, P.skirt, S(P.skirt, 0.25), [-3, 1], lw);
    c.fillStyle = P.border || GOLD; c.beginPath(); c.moveTo(-34, -2); c.lineTo(34, -2); c.lineTo(33, -8); c.lineTo(-33, -8); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,220,120,0.5)'; for (let i = 0; i < 6; i++) { circ(c, -22 + i * 9, -20 + (i % 2) * 6, 1.6); c.fill(); }
  } else {
    for (const sd of [-1, 1]) {
      let hip = [sd * 9 * bw, -36 + bob], foot = [sd * (10 * bw + cr * 9), 0], knee;
      if (sit) { hip = [sd * 10 * bw, -22]; knee = [sd * 17 * bw, -18]; foot = [sd * 17 * bw, 0]; }
      else knee = [lerp(hip[0], foot[0], 0.5) + sd * cr * 11, lerp(hip[1], foot[1], 0.5) - cr * 3];
      cel(c, () => capsule(c, hip, knee, 10.5, 9.5), P.pants, S(P.pants, 0.2), [-1, 1], lw);
      cel(c, () => capsule(c, knee, foot, 9.5, 8.5), P.pants, S(P.pants, 0.2), [-1, 1], lw);
      cel(c, () => { c.beginPath(); c.ellipse(foot[0] + sd * 1.5, foot[1] - 1, 9.5, 5.2, 0, 0, Math.PI * 2); }, P.shoes, S(P.shoes, 0.3), [0, 1.5], lw);
      if (P.mud) { c.fillStyle = '#6b4a2a'; for (let i = 0; i < 4; i++) { const r = rng(i * 7 + (sd + 3)); circ(c, foot[0] + (r() - 0.5) * 14, foot[1] - 3 - r() * 12, 2 + r() * 2.2); c.fill(); } ell(c, foot[0], foot[1] - 2, 11, 4); c.fill(); }
    }
  }
  // ---- torso (a belly), vest, extras
  const tw = 19 * bw, bulge = 27 * bw + bel * 7, tb = sit ? -22 : -28;
  cel(c, () => { c.beginPath(); c.moveTo(-tw, -78 + bob); c.lineTo(tw, -78 + bob); c.quadraticCurveTo(bulge, -52 + bob, bulge - 3, tb + bob * 0.3); c.lineTo(-bulge + 3, tb + bob * 0.3); c.quadraticCurveTo(-bulge, -52 + bob, -tw, -78 + bob); c.closePath(); }, P.top, S(P.top, 0.18), [-3, 1], lw);
  if (P.top === '#f4f2ea') { // a baniyan: the straps + arm holes show skin
    c.fillStyle = P.skin; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 7, -78 + bob); c.lineTo(sd * tw, -78 + bob); c.lineTo(sd * tw, -62 + bob); c.quadraticCurveTo(sd * 12, -66 + bob, sd * 7, -78 + bob); c.fill(); }
  }
  if (P.vest) for (const sd of [-1, 1]) cel(c, () => { c.beginPath(); c.moveTo(sd * 4, -78 + bob); c.lineTo(sd * tw, -78 + bob); c.quadraticCurveTo(sd * (bulge - 2), -60 + bob, sd * (bulge - 5), -44 + bob); c.lineTo(sd * 6, -44 + bob); c.closePath(); }, P.vest, S(P.vest, 0.3), [-2, 1], lw);
  if (P.vest && P.hair === 'topi') { c.fillStyle = '#c9a43a'; for (let i = 0; i < 3; i++) { circ(c, 6.5, -72 + i * 9 + bob, 1.5); c.fill(); } }
  if (P.dupatta) { cel(c, () => { c.beginPath(); c.moveTo(-tw + 2, -80 + bob); c.lineTo(-tw + 14, -80 + bob); c.lineTo(tw + 4, -36 + bob); c.lineTo(tw - 8, -32 + bob); c.closePath(); }, P.dupatta, S(P.dupatta, 0.25), [0, 1], 1.8); }
  if (P.pockets) for (const sd of [-1, 1]) {
    cel(c, () => ell(c, sd * (bulge - 8), -36 + bob, 9, 8), S(P.top, 0.1), S(P.top, 0.3), [0, 1], 1.8);
    for (let i = 0; i < 2; i++) { cel(c, () => circ(c, sd * (bulge - 11) + i * 6 * sd, -44 + bob - i * 2, 4.2), '#f5a623', '#d4861a', [0, 0.5], 1.2); }
  }
  if (P.gamchha) { cel(c, () => { c.beginPath(); c.moveTo(-tw + 1, -80 + bob); c.quadraticCurveTo(-tw - 8, -60 + bob, -tw - 4, -42 + bob); c.lineTo(-tw + 6, -42 + bob); c.quadraticCurveTo(-tw + 2, -60 + bob, -tw + 10, -80 + bob); c.closePath(); }, '#d84a3a', '#a8322a', [0, 1], 1.8);
    c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 1; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-tw - 5 + i * 3, -74 + bob); c.lineTo(-tw - 3 + i * 3, -44 + bob); c.stroke(); } }
  if (o.necklace) { glow(c, 0, -66 + bob, 30, GOLD, 0.4); c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.arc(0, -80 + bob, 14, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke(); for (let i = 0; i < 7; i++) { const a = (0.22 + i * 0.093) * Math.PI; cel(c, () => circ(c, Math.cos(a) * 15, -80 + bob + Math.sin(a) * 15 + 2, i === 3 ? 4 : 2.4), i === 3 ? '#e53935' : GOLD, '#c99a20', [0, 0], 1); } }
  // ---- arms
  const shY = -72 + bob, hyy = -100 + bob + cr * 4;
  let hand = null;
  for (const sd of [-1, 1]) {
    const sh = [sd * tw, shY]; let el, hd;
    if (pose === 'cheer') { el = [sd * 30, shY - 16]; hd = [sd * 32, shY - 36]; }
    else if (pose === 'finger' && sd === 1) { el = [31, shY - 4]; hd = [34, shY - 26]; }
    else if (pose === 'point' && sd === 1) { el = [tw + 18, shY - 2]; hd = [tw + 36, shY - 6]; }
    else if (pose === 'face') { el = [sd * (tw + 12), shY + 4]; hd = [sd * 21, hyy + 8]; }
    else if (pose === 'hold' && sd === 1) { el = [tw + 9, shY + 18]; hd = [tw - 2, shY + 6]; }
    else if (pose === 'hold2') { el = [sd * (tw + 9), shY + 18]; hd = [sd * 7, shY + 10]; }
    else if (pose === 'heart' && sd === 1) { el = [tw + 6, shY + 18]; hd = [-4, shY + 8]; }
    else if (pose === 'shrug') { el = [sd * (tw + 13), shY + 14]; hd = [sd * (tw + 22), shY + 2]; }
    else if (pose === 'fold') { el = [sd * (tw + 8), shY + 20]; hd = [-sd * 10, shY + 16]; }
    else if (pose === 'crouch') { el = [sd * (tw + 6), shY + 18]; hd = [sd * 20, -6]; }
    else if (pose === 'sit' || (o.sit && pose === 'stand')) { el = [sd * (tw + 7), shY + 16]; hd = [sd * 17 * bw, -22]; }
    else if (pose === 'wipe') { const w = Math.sin(t * 9) * 4; el = [sd * (tw + 6), shY + 18]; hd = [sd * 4 + w * sd, shY + 22]; }
    else { el = [sd * (tw + 7), shY + 15]; hd = [sd * (tw + 8), shY + 31]; }
    const sleeve = P.top === '#f4f2ea' ? P.skin : P.top;
    if (sd === 1 && P.stick && pose === 'stand' && !o.item && !sit) { c.strokeStyle = '#6b3a1e'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(hd[0] + 2, hd[1] - 8); c.lineTo(hd[0] + 6, -1); c.stroke(); c.beginPath(); c.arc(hd[0] - 3, hd[1] - 8, 5, Math.PI * 0.1, Math.PI * 1.1, true); c.stroke(); }
    cel(c, () => capsule(c, sh, el, 10, 9), sleeve, S(sleeve, 0.18), [-1, 1], lw);
    cel(c, () => capsule(c, el, hd, 9, 8), P.skirt ? P.skin : sleeve, S(P.skirt ? P.skin : sleeve, 0.18), [-1, 1], lw);
    cel(c, () => circ(c, hd[0], hd[1], 6), P.skin, sk, [-1, 1], lw);
    if (P.sticky) { c.fillStyle = 'rgba(255,190,60,0.75)'; circ(c, hd[0] + 2, hd[1] + 2, 2.2); c.fill(); }
    if ((pose === 'finger' || pose === 'point') && sd === 1) { const f = pose === 'finger' ? [[hd[0], hd[1] - 4], [hd[0] + 1, hd[1] - 15]] : [[hd[0] + 3, hd[1]], [hd[0] + 15, hd[1] - 1]]; cel(c, () => capsule(c, f[0], f[1], 3.4, 3), P.skin, sk, [0, 0], 2); }
    if (sd === 1) hand = hd;
  }
  if (o.item && hand) item(c, o.item, pose === 'hold2' ? 0 : hand[0], pose === 'hold2' ? shY + 8 : hand[1], t);
  if (P.camera && o.item !== 'camera') { c.strokeStyle = '#151515'; c.lineWidth = 2; c.beginPath(); c.moveTo(-10, -78 + bob); c.lineTo(0, -58 + bob); c.lineTo(10, -78 + bob); c.stroke(); item(c, 'camera', 0, -52 + bob, t, 0.8); }
  // ---- head
  const hy = hyy;
  cel(c, () => rr(c, -7, hy + 14, 14, 12, 4), P.skin, sk, [0, 0], lw);
  if (P.hair === 'bun') cel(c, () => circ(c, 0, hy - 24, 11), '#231c22', '#120c10', [0, 1], lw);
  if (P.hair === 'veil') cel(c, () => { c.beginPath(); c.moveTo(-30, hy + 30); c.quadraticCurveTo(-34, hy - 34, 0, hy - 32); c.quadraticCurveTo(34, hy - 34, 30, hy + 30); c.closePath(); }, P.veil, S(P.veil, 0.25), [-2, 1], lw);
  for (const sd of [-1, 1]) cel(c, () => circ(c, sd * 23, hy + 2, 5.5), P.skin, sk, [-1, 1], lw);
  cel(c, () => circ(c, 0, hy, 23), P.skin, S(P.skin, 0.2), [-3, 2], lw);
  hair(c, P, hy, t);
  face(c, hy, P, o.expr || 'neutral', t, o);
  if (P.hair === 'veil') { c.strokeStyle = GOLD; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-27, hy + 26); c.quadraticCurveTo(-31, hy - 30, 0, hy - 28); c.quadraticCurveTo(31, hy - 30, 27, hy + 26); c.stroke();
    c.strokeStyle = GOLD; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, hy - 23); c.lineTo(0, hy - 14); c.stroke(); cel(c, () => circ(c, 0, hy - 12, 2.6), GOLD, '#c99a20', [0, 0], 1); }
  c.restore();
}
function hair(c, P, hy, t) {
  const st = P.hair;
  if (st === 'topi') {
    c.fillStyle = '#d8d4cc'; for (const sd of [-1, 1]) { ell(c, sd * 20, hy - 6, 4, 8); c.fill(); }
    cel(c, () => { c.beginPath(); c.moveTo(-22, hy - 8); c.lineTo(-18, hy - 26); c.quadraticCurveTo(0, hy - 31, 18, hy - 26); c.lineTo(22, hy - 8); c.quadraticCurveTo(0, hy - 13, -22, hy - 8); c.closePath(); }, '#f6f3ea', '#d8d2c2', [0, 2], 2.6);
    c.strokeStyle = 'rgba(150,140,120,0.6)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, hy - 29); c.lineTo(0, hy - 11); c.stroke();
  } else if (st === 'bald') {
    c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, -7, hy - 15, 7, 3.5, -0.3); c.fill();
    c.fillStyle = '#231c22'; for (const sd of [-1, 1]) { ell(c, sd * 21, hy - 4, 4.5, 9); c.fill(); }
  } else if (st === 'puff' || st === 'neat' || st === 'cap' || st === 'gray' || st === 'bun') {
    const col = st === 'gray' ? '#bdb6aa' : '#231c22';
    cel(c, () => { c.beginPath(); c.moveTo(-23, hy + 2); c.quadraticCurveTo(-26, hy - 26, 0, hy - 25); c.quadraticCurveTo(26, hy - 26, 23, hy + 2); c.quadraticCurveTo(18, hy - 12, 6, hy - 14); c.quadraticCurveTo(-10, hy - 8, -23, hy + 2); c.closePath(); }, col, S(col, 0.3), [0, 1], 2.4);
    if (st === 'puff') { c.fillStyle = col; for (const [dx, r] of [[-12, 9], [0, 11], [12, 9]]) { circ(c, dx, hy - 24, r); c.fill(); } }
    if (st === 'neat') { c.fillStyle = col; c.beginPath(); c.moveTo(-6, hy - 24); c.quadraticCurveTo(10, hy - 36, 22, hy - 20); c.quadraticCurveTo(8, hy - 26, -6, hy - 24); c.fill(); }
    if (st === 'bun') { c.strokeStyle = 'rgba(255,255,255,0.15)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, hy - 25); c.lineTo(0, hy - 14); c.stroke(); }
    if (st === 'cap') {
      cel(c, () => { c.beginPath(); c.moveTo(-24, hy - 6); c.quadraticCurveTo(-24, hy - 32, 0, hy - 31); c.quadraticCurveTo(24, hy - 32, 24, hy - 6); c.closePath(); }, '#b8a070', '#94804e', [0, 2], 2.4);
      cel(c, () => { c.beginPath(); c.ellipse(0, hy - 7, 27, 6, 0, 0, Math.PI * 2); }, '#a08a5a', '#7a6a40', [0, 1], 2.2);
    }
  } else if (st === 'veil') {
    c.fillStyle = '#231c22'; c.beginPath(); c.moveTo(-22, hy + 2); c.quadraticCurveTo(-24, hy - 24, 0, hy - 24); c.quadraticCurveTo(24, hy - 24, 22, hy + 2); c.quadraticCurveTo(12, hy - 14, 0, hy - 18); c.quadraticCurveTo(-12, hy - 14, -22, hy + 2); c.fill();
  }
}
function face(c, hy, P, ex, t, o) {
  const E = EXP[ex] || EXP.neutral, ink = INKC, blink = E.eye !== 'arc' && E.eye !== 'shut' && ((t + (o.seed || 0)) % 3.6) < 0.11;
  c.lineCap = 'round'; c.lineJoin = 'round';
  for (const sd of [-1, 1]) { circ(c, sd * 14, hy + 7, 4.5); c.fillStyle = 'rgba(240,110,110,0.3)'; c.fill(); }
  const lk = o.look || E.look || [0, 0.1];
  for (const sd of [-1, 1]) {
    const ex0 = sd * 9, ey = hy - 1;
    if (E.eye === 'arc') { c.strokeStyle = ink; c.lineWidth = 2.6; c.beginPath(); c.arc(ex0, ey + 2, 5, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); continue; }
    if (blink || E.eye === 'shut') { c.strokeStyle = ink; c.lineWidth = 2.4; c.beginPath(); c.arc(ex0, ey - 1, 4.5, Math.PI * 0.15, Math.PI * 0.85); c.stroke(); continue; }
    const e = E.eye; ell(c, ex0, ey, 5 * e, 6 * e); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = ink; c.stroke();
    circ(c, ex0 + lk[0] * 2, ey + lk[1] * 2, 2.9 * (E.pupil || 1)); c.fillStyle = ink; c.fill();
    circ(c, ex0 + lk[0] * 2 - 1, ey + lk[1] * 2 - 1.2, 0.9); c.fillStyle = '#ffffff'; c.fill();
  }
  if (P.glasses) { c.strokeStyle = '#3a2a1a'; c.lineWidth = 1.8; for (const sd of [-1, 1]) { circ(c, sd * 9, hy - 1, 7.5); c.stroke(); c.fillStyle = 'rgba(200,230,255,0.12)'; c.fill(); } c.beginPath(); c.moveTo(-1.5, hy - 2); c.lineTo(1.5, hy - 2); c.stroke();
    if (o.glint) { c.save(); c.globalAlpha = clamp(o.glint); c.fillStyle = '#ffffff'; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 9 - 4, hy - 4); c.lineTo(sd * 9 + 1, hy - 7); c.lineTo(sd * 9 + 4, hy - 3); c.lineTo(sd * 9 - 1, hy); c.fill(); } c.restore(); } }
  // brows
  const bc = P.brow || '#2a2026', thick = P.stache === 'white' || P.stache === 'gray' ? 4 : 3;
  c.strokeStyle = bc; c.lineWidth = thick;
  for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 4, hy - 11 - E.br * 5); c.lineTo(sd * 15, hy - 11 + E.br * 2.5); c.stroke(); }
  // mouth
  const my = hy + 14; c.strokeStyle = ink; c.lineWidth = 2.2;
  const tk = clamp(o.talk || 0);
  if (tk > 0.05 && !['scream', 'full'].includes(E.m)) { ell(c, 0, my + 1, 5, 1.5 + tk * 5); c.fillStyle = '#5a1a1a'; c.fill(); c.stroke(); }
  else if (E.m === 'smile') { c.beginPath(); c.arc(0, my - 3, 5, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke(); }
  else if (E.m === 'smirk') { c.beginPath(); c.moveTo(-5, my + 1); c.quadraticCurveTo(2, my + 3, 8, my - 2); c.stroke(); }
  else if (E.m === 'grin') { c.beginPath(); c.moveTo(-9, my - 2); c.quadraticCurveTo(0, my + 11, 9, my - 2); c.closePath(); c.fillStyle = '#7a2424'; c.fill(); c.stroke(); }
  else if (E.m === 'o') { ell(c, 0, my + 2, 4, 5); c.fillStyle = '#5a1a1a'; c.fill(); c.stroke(); }
  else if (E.m === 'teeth') { rr(c, -8, my - 2, 16, 7, 3); c.fillStyle = '#ffffff'; c.fill(); c.stroke(); }
  else if (E.m === 'shout') { ell(c, 0, my + 2, 6.5, 6); c.fillStyle = '#7a2424'; c.fill(); c.stroke(); }
  else if (E.m === 'scream') { ell(c, 0, my + 3, 6, 8 + Math.sin(t * 30) * 0.8); c.fillStyle = '#5a1a1a'; c.fill(); c.stroke(); }
  else if (E.m === 'side') { c.beginPath(); c.moveTo(-2, my + 1); c.lineTo(7, my - 1); c.stroke(); }
  else if (E.m === 'frown') { c.beginPath(); c.arc(0, my + 5, 5, 1.2 * Math.PI, 1.8 * Math.PI); c.stroke(); }
  else if (E.m === 'flat') { c.beginPath(); c.moveTo(-5, my); c.lineTo(5, my); c.stroke(); }
  else if (E.m === 'full') { for (const sd of [-1, 1]) { circ(c, sd * 13, hy + 9, 7); c.fillStyle = P.skin; c.fill(); c.lineWidth = 1.2; c.stroke(); } c.lineWidth = 2.2; c.beginPath(); c.moveTo(-3, my); c.lineTo(3, my); c.stroke(); }
  if (o.crumbs || E.m === 'full') { c.fillStyle = '#f5a623'; for (const [dx, dy] of [[-6, 20], [4, 22], [8, 19], [-2, 24]]) { circ(c, dx, hy + dy, 1.4); c.fill(); } }
  // moustaches
  if (P.stache === 'white' || P.stache === 'gray') cel(c, () => { c.beginPath(); c.moveTo(0, hy + 7); c.quadraticCurveTo(-8, hy + 4, -15, hy + 12); c.quadraticCurveTo(-9, hy + 13, -4, hy + 11); c.quadraticCurveTo(0, hy + 12, 4, hy + 11); c.quadraticCurveTo(9, hy + 13, 15, hy + 12); c.quadraticCurveTo(8, hy + 4, 0, hy + 7); c.closePath(); }, P.stache === 'white' ? '#f2efe8' : '#8a847a', P.stache === 'white' ? '#cfc9bc' : '#6a645a', [0, 1], 1.4);
  if (P.stache === 'thin') { c.strokeStyle = '#231c22'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-9, hy + 10); c.quadraticCurveTo(0, hy + 6, 9, hy + 10); c.stroke(); }
  if (P.stache === 'handle') cel(c, () => { c.beginPath(); c.moveTo(0, hy + 6); c.quadraticCurveTo(-12, hy + 3, -18, hy + 10); c.quadraticCurveTo(-24, hy + 8, -22, hy + 2); c.quadraticCurveTo(-20, hy + 13, -10, hy + 12); c.quadraticCurveTo(0, hy + 11, 10, hy + 12); c.quadraticCurveTo(20, hy + 13, 22, hy + 2); c.quadraticCurveTo(24, hy + 8, 18, hy + 10); c.quadraticCurveTo(12, hy + 3, 0, hy + 6); c.closePath(); }, '#231c22', '#120c10', [0, 1], 1.2);
  c.strokeStyle = S(P.skin, 0.35); c.lineWidth = 1.8; c.beginPath(); c.moveTo(-1.5, hy + 2); c.quadraticCurveTo(2, hy + 5, -1.5, hy + 6); c.stroke();
  if (P.bindi) { circ(c, 0, hy - 8, 2.2); c.fillStyle = '#d0102a'; c.fill(); }
  if (E.sweat) { c.save(); c.translate(24, hy - 14 + (t * 20) % 6); c.beginPath(); c.moveTo(0, -6); c.quadraticCurveTo(5, 2, 0, 5); c.quadraticCurveTo(-5, 2, 0, -6); c.fillStyle = '#8fd3ff'; c.fill(); c.lineWidth = 1.3; c.strokeStyle = ink; c.stroke(); c.restore(); }
}
// a held prop, centred on the hand
export function item(c, kind, x, y, t = 0, sc = 1) {
  c.save(); c.translate(x, y); c.scale(sc, sc);
  if (kind === 'camera') { cel(c, () => rr(c, -15, -10, 30, 20, 4), '#222226', '#111', [0, 1], 2); cel(c, () => circ(c, 0, 0, 7.5), '#3a3a44', '#222', [0, 0], 1.6); circ(c, 0, 0, 4); c.fillStyle = '#5a7aa8'; c.fill(); circ(c, -1.5, -1.5, 1.2); c.fillStyle = '#fff'; c.fill(); cel(c, () => rr(c, -12, -17, 12, 7, 2), '#2a2a30', '#111', [0, 0], 1.4); }
  else if (kind === 'torch') { cel(c, () => rr(c, -4, -18, 8, 26, 2), '#3a3a44', '#222', [0, 0], 1.6); cel(c, () => rr(c, -6, -24, 12, 7, 2), '#9aa0aa', '#6a707a', [0, 0], 1.6); glow(c, 0, -26, 18, '#fff6c8', 0.8); }
  else if (kind === 'ladle') { c.strokeStyle = '#b8862e'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -18); c.lineTo(0, 22); c.stroke(); cel(c, () => { c.beginPath(); c.ellipse(0, 26, 9, 5, 0, 0, Math.PI); c.closePath(); }, '#d4a040', '#a8782a', [0, 0], 1.8); }
  else if (kind === 'laddu') { cel(c, () => circ(c, 0, -4, 7.5), '#f5a623', '#d4861a', [-1, 1], 1.6); c.fillStyle = 'rgba(255,255,255,0.4)'; circ(c, -2.5, -7, 1.8); c.fill(); }
  else if (kind === 'jalebi') { c.strokeStyle = '#f08a1a'; c.lineWidth = 3.6; c.beginPath(); for (let a = 0; a < 12; a += 0.3) { const r = 1 + a * 0.75; c.lineTo(Math.cos(a) * r, -6 + Math.sin(a) * r); } c.stroke(); }
  else if (kind === 'keys') { c.strokeStyle = '#c0c4cc'; c.lineWidth = 2; circ(c, 0, -8, 5); c.stroke(); for (const a of [-0.5, 0.4]) { c.save(); c.translate(0, -3); c.rotate(a); c.fillStyle = '#d8b84a'; rr(c, -1.5, 0, 3, 12, 1); c.fill(); c.restore(); } }
  else if (kind === 'notes') { for (let i = 0; i < 4; i++) { cel(c, () => rr(c, -14 + i * 1.5, -10 - i * 2, 28, 14, 1.5), '#8fbf8a', '#6a9a66', [0, 0], 1.2); } c.fillStyle = '#5a8a56'; circ(c, -8, -14, 3); c.fill(); }
  else if (kind === 'necklace') necklace(c, 0, 6, 0.8, t);
  c.restore();
}
// the rani haar: a gold collar with red stones and drops
export function necklace(c, x, y, s, t = 0, drip = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  glow(c, 0, 10, 70, GOLD, 0.45);
  c.strokeStyle = '#d9a520'; c.lineWidth = 4; c.beginPath(); c.arc(0, -16, 34, 0.12 * Math.PI, 0.88 * Math.PI); c.stroke();
  for (let i = 0; i < 11; i++) { const a = (0.14 + i * 0.072) * Math.PI, px = Math.cos(a) * 36, py = -16 + Math.sin(a) * 36;
    c.strokeStyle = '#d9a520'; c.lineWidth = 2; c.beginPath(); c.moveTo(px, py); c.lineTo(px * 1.05, py + 9); c.stroke();
    cel(c, () => circ(c, px * 1.05, py + 11, i === 5 ? 7 : 3.4), i % 2 ? '#e53935' : GOLD, i % 2 ? '#a01818' : '#c99a20', [0, 0], 1.2); }
  cel(c, () => { c.beginPath(); c.moveTo(0, 22); c.lineTo(10, 34); c.lineTo(0, 46); c.lineTo(-10, 34); c.closePath(); }, '#e53935', '#a01818', [0, 1], 1.6);
  c.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 4; i++) { const a = t * 3 + i * 1.7; circ(c, Math.cos(a) * 30, 6 + Math.sin(a * 1.3) * 14, 1.2 + (Math.sin(t * 9 + i) + 1)); c.fill(); }
  if (drip > 0) { c.fillStyle = `rgba(240,160,40,${0.85 * drip})`; for (let i = 0; i < 5; i++) { const ph = ((t * 0.9 + i * 0.37) % 1), x0 = -24 + i * 12; ell(c, x0, 30 + ph * 40, 2.4, 3.6); c.fill(); c.fillRect(x0 - 1.5, 18, 3, 12 + ph * 30); } }
  c.restore();
}

// ---------------------------------------------------------------- the labels (Devanagari-ready)
// kind 'paper' | 'tape' | 'red' | 'green' | 'white' | 'navy'; lines = string or array
export function htag(c, x, y, lines, k, o = {}) {
  if (k <= 0) return; lines = [].concat(lines);
  const size = o.size || 26, kind = o.kind || 'paper';
  const bg = { paper: PAPER, tape: GOLD, red: RED, green: GRN, white: '#ffffff', navy: NAV }[kind];
  const fg = ['red', 'green', 'navy'].includes(kind) ? '#ffffff' : NAV;
  c.save(); c.font = `900 ${size}px ${o.en ? EN : FONT}`;
  const w = Math.max(...lines.map(l => c.measureText(l).width)) + size * 1.2, h = lines.length * size * 1.25 + size * 0.7;
  const s = ease.back(clamp(k)); c.translate(x, y); c.rotate(o.rot ?? (kind === 'paper' ? -0.012 : 0.012)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowOffsetY = 5; c.shadowBlur = 9;
  const r = rng(lines.join('').length * 7 + 1); c.beginPath(); c.moveTo(-w / 2, -h / 2);
  for (let i = 1; i <= 10; i++) c.lineTo(-w / 2 + w * i / 10, -h / 2 + (r() - 0.5) * 2.5);
  for (let i = 1; i <= 4; i++) c.lineTo(w / 2 + (r() - 0.5) * 2.5, -h / 2 + h * i / 4);
  for (let i = 9; i >= 0; i--) c.lineTo(-w / 2 + w * i / 10, h / 2 + (r() - 0.5) * 2.5);
  c.closePath(); c.fillStyle = bg; c.fill(); c.shadowColor = 'transparent';
  if (kind === 'tape') { c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(-w / 2, -h / 2, w, h * 0.28); }
  c.textAlign = 'center'; c.textBaseline = 'middle';
  lines.forEach((l, i) => { c.fillStyle = o.cols?.[i] || fg; c.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.25 + size * 0.06); });
  c.restore();
}
export const KK = (t, a, b) => seg(t, a - 0.05, a + 0.22) * (1 - seg(t, b - 0.22, b - 0.06));
// a rubber stamp
export function stamp(c, x, y, text, k, o = {}) {
  if (k <= 0) return; const s = lerp(1.9, 1, ease.out(clamp(k * 1.8)));
  c.save(); c.translate(x, y); c.rotate(o.rot ?? -0.12); c.scale(s, s); c.globalAlpha *= clamp(k * 3) * 0.95;
  c.font = `900 ${o.size || 40}px ${o.en ? EN : FONT}`; const w = c.measureText(text).width + 34, hh = (o.size || 40) * 1.6, col = o.col || '#e53935';
  c.strokeStyle = col; c.lineWidth = 4.5; rr(c, -w / 2, -hh / 2, w, hh, 6); c.stroke(); rr(c, -w / 2 + 6, -hh / 2 + 6, w - 12, hh - 12, 4); c.lineWidth = 1.5; c.stroke();
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 0, 3);
  c.restore();
}
// the chapter banner: "अध्याय 2" + its title, slides in at a for ~2.6 s
export function chapterCard(c, t, a, num, ttl) {
  const k = seg(t, a, a + 0.35) * (1 - seg(t, a + 2.4, a + 2.8)); if (k <= 0) return;
  c.save(); c.globalAlpha *= clamp(k * 2); const x = W / 2 + (1 - ease.out(k)) * -300;
  c.fillStyle = 'rgba(8,12,28,0.78)'; rr(c, x - 220, 150, 440, 92, 14); c.fill(); c.lineWidth = 3; c.strokeStyle = GOLD; c.stroke();
  c.font = `800 17px ${FONT}`; c.fillStyle = GOLD; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`अध्याय ${num}`, x, 172);
  c.font = `900 32px ${FONT}`; c.fillStyle = '#ffffff'; c.fillText(ttl, x, 210);
  c.restore();
}
// a riddle badge with a countdown ring (from a, n seconds)
export function riddleBadge(c, t, a, n, label, k, y = 230) {
  if (k <= 0) return; c.save(); c.translate(W / 2, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.fillStyle = RED; rr(c, -120, -78, 240, 40, 20); c.fill(); c.font = `900 22px ${FONT}`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, 0, -57);
  const left = Math.min(n, Math.max(0, n - (t - a))), fr = left / n;
  circ(c, 0, 16, 40); c.fillStyle = 'rgba(8,12,28,0.85)'; c.fill(); c.lineWidth = 7; c.strokeStyle = 'rgba(255,255,255,0.15)'; c.stroke();
  c.strokeStyle = GOLD; c.beginPath(); c.arc(0, 16, 40, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * fr); c.stroke();
  c.font = `900 38px ${EN}`; c.fillStyle = '#fff'; c.fillText(String(Math.ceil(left - 1e-6)), 0, 18);
  c.restore();
}
// a suspect card: a portrait (the person drawn inside), a letter, a name; st = '?' | 'CLEARED' | 'WRONG' | 'CHOR'
export function suspectCard(c, x, y, who, letter, k, o = {}) {
  if (k <= 0) return; const P = CAST[who], w = o.w || 112, h = o.h || 150;
  c.save(); c.translate(x, y); const s = ease.back(clamp(k)) * (o.scale || 1); c.scale(s, s); c.globalAlpha *= clamp(k * 3) * (o.dim ? 0.55 : 1);
  c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowOffsetY = 6; c.shadowBlur = 10; rr(c, -w / 2, -h / 2, w, h, 10); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
  c.save(); rr(c, -w / 2 + 6, -h / 2 + 6, w - 12, h - 42, 7); c.clip(); c.fillStyle = o.bg || '#2c3a5e'; c.fillRect(-w / 2, -h / 2, w, h);
  glow(c, 0, -h / 2 + 50, 70, '#fff3c0', 0.25); const sP = h / 150 * 1.1, hc = -h / 2 + 6 + (h - 42) * 0.42; dude(c, 0, hc + 100 * sP, sP, P, { t: o.t || 0, expr: o.expr || 'neutral', seed: letter.charCodeAt(0), pose: o.pose, item: o.item }); c.restore();
  c.fillStyle = RED; circ(c, -w / 2 + 14, -h / 2 + 14, 15); c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#fff'; c.stroke();
  c.font = `900 17px ${EN}`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(letter, -w / 2 + 14, -h / 2 + 15);
  c.font = `900 21px ${FONT}`; c.fillStyle = NAV; c.fillText(NAMES[who], 0, h / 2 - 18);
  if (o.st === '?') stamp(c, 26, -6, '?', o.stk ?? 1, { size: 34, rot: 0.15 });
  if (o.st === 'CLEARED') stamp(c, 0, h * 0.14, 'बेक़सूर', o.stk ?? 1, { size: 20, col: '#6a7a8a' });
  if (o.st === 'WRONG') stamp(c, 0, h * 0.14, 'झूठ!', o.stk ?? 1, { size: 26 });
  if (o.st === 'CHOR') stamp(c, 0, h * 0.14, 'चोर!', o.stk ?? 1, { size: 30, col: '#d32f2f' });
  c.restore();
}
// the follow button (this page)
export function followBtn(c, x, y, k, t = 0) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)) * (1 + 0.04 * Math.sin(t * 6)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowOffsetY = 5; c.shadowBlur = 9; rr(c, -150, -30, 300, 60, 30); c.fillStyle = '#1877f2'; c.fill(); c.shadowColor = 'transparent';
  c.font = `900 22px ${EN}`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('+ FOLLOW', 0, -6);
  c.font = `800 14px ${EN}`; c.fillText('Unfiltered Riddles', 0, 15); c.restore();
}
// the page's logo mark: a magnifier over a "?"
export function logo(c, x, y, s, k = 1) {
  if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * ease.back(clamp(k)), s * ease.back(clamp(k))); c.globalAlpha *= clamp(k * 3);
  glow(c, 0, 0, 90, GOLD, 0.3);
  c.lineWidth = 9; c.strokeStyle = GOLD; circ(c, -8, -8, 34); c.stroke(); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fill();
  c.lineCap = 'round'; c.lineWidth = 12; c.beginPath(); c.moveTo(17, 17); c.lineTo(42, 42); c.stroke();
  c.font = `900 44px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', -8, -6);
  c.restore();
}

// ---------------------------------------------------------------- shared episode machinery (from case #2 on; case #1 keeps its own copies)
export function txt(c, s, x, y, size, col = '#fff', o = {}) { c.save(); c.font = `${o.w || 900} ${size}px ${o.en ? EN : FONT}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; if (o.ol) { c.lineJoin = 'round'; c.lineWidth = size * 0.2; c.strokeStyle = o.ol; c.strokeText(s, x, y); } c.fillStyle = col; c.fillText(s, x, y); c.restore(); }
export function dim(c, a, col = '8,12,28') { if (a <= 0) return; c.fillStyle = `rgba(${col},${clamp(a)})`; c.fillRect(0, 0, W, H); }
// draw a list of { who | P, x, y, s, o } back to front
export function people(c, list) { list.filter(Boolean).sort((a, b) => a.y - b.y).forEach(p => dude(c, p.x, p.y, p.s, p.P || CAST[p.who], p.o || {})); }
export function drawClock(c, x, y, r, mins, lit = 1) {
  cel(c, () => circ(c, x, y, r + 4), '#7a4a2b', '#5a3218', [0, 1], 2);
  circ(c, x, y, r); c.fillStyle = lit > 0.5 ? '#fbf3dc' : '#4a4a5a'; c.fill();
  c.strokeStyle = '#3a2a1a'; c.lineWidth = r * 0.05; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.beginPath(); c.moveTo(x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82); c.lineTo(x + Math.cos(a) * r * 0.94, y + Math.sin(a) * r * 0.94); c.stroke(); }
  const hA = ((mins / 60) % 12) / 12 * Math.PI * 2 - Math.PI / 2, mA = (mins % 60) / 60 * Math.PI * 2 - Math.PI / 2;
  c.lineCap = 'round'; c.lineWidth = r * 0.11; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(hA) * r * 0.5, y + Math.sin(hA) * r * 0.5); c.stroke();
  c.lineWidth = r * 0.07; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(mA) * r * 0.78, y + Math.sin(mA) * r * 0.78); c.stroke();
  circ(c, x, y, r * 0.07); c.fillStyle = RED; c.fill();
}
// line timing inside a shot: A(id) start, B(id) end, F(id, f) a fraction through it
export const LS = L => ({ A: L.a, B: L.b, F: (id, f) => L.a(id) + (L.b(id) - L.a(id)) * f });
export const say = (t, L, ...ids) => Math.max(0, ...ids.map(id => talk(t, L, id)));
export const E2 = (t, a, b) => ease.inOut(seg(t, a, b));
// scenes: [[start, fn], ...]; start = a line id, 'id@0.4' (a fraction of that line) or seconds. o.chapter [n, title], o.hard (no crossfade), o.over (drawn on top)
export function shotDraw(lines, scenes, o = {}) {
  const K = {}; lines.forEach((l, i) => { K[l.id] = i; });
  const hard = new Set(o.hard || []);
  return function draw(c, t, Sh) {
    const L = { a: id => Sh.line(K[id]).a, b: id => Sh.line(K[id]).b, words: id => Sh.line(K[id]).words || [], dur: Sh.dur };
    const st = k => { if (typeof k === 'number') return k; const [id, f] = k.split('@'); return f ? L.a(id) + (L.b(id) - L.a(id)) * +f : L.a(id) - 0.1; };
    const starts = scenes.map(([k], i) => (i === 0 ? -1 : st(k)));
    let i = 0; while (i + 1 < scenes.length && t >= starts[i + 1]) i++;
    const fade = i > 0 && !hard.has(scenes[i][0]) ? clamp((t - starts[i]) / 0.3) : 1;
    if (fade < 1) { c.save(); scenes[i - 1][1](c, t, L); c.restore(); }
    c.save(); c.globalAlpha = fade; scenes[i][1](c, t, L); c.restore();
    if (o.chapter) chapterCard(c, t, 0.05, o.chapter[0], o.chapter[1]);
    if (o.over) o.over(c, t, L);
  };
}
export const lineIndex = lines => { const k = {}; lines.forEach((l, i) => { k[l.id] = i; }); return k; };
// an sfx time function: the start of a line (or a fraction through it)
export const at = (lines, id, f) => s => { const l = s.lines[lineIndex(lines)[id]]; return f == null ? l.a : l.a + (l.b - l.a) * f; };
// the series title card
export function titleCard(c, t, k, o = {}) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0b1230'], [1, '#1c0c1a']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 12; i++) { c.save(); c.globalAlpha = 0.05; c.translate(W / 2, 430); c.rotate(t * 0.1 + i * Math.PI / 6); c.fillStyle = GOLD; c.beginPath(); c.moveTo(0, 0); c.lineTo(-30, -600); c.lineTo(30, -600); c.fill(); c.restore(); }
  logo(c, W / 2, 300, 1.3, k);
  txt(c, 'चाचा जासूस', W / 2, 450, 70 * ease.back(clamp(seg(k, 0.2, 0.7))), GOLD, { ol: NAV });
  if (k > 0.4) { txt(c, `केस #${o.num || 1}`, W / 2, 525, 30, '#fff'); htag(c, W / 2, 610, o.sub || '', seg(k, 0.5, 0.9), { kind: 'red', size: 32 }); }
  txt(c, 'UNFILTERED RIDDLES', W / 2, 720, 18, 'rgba(255,255,255,0.7)', { en: true });
}
// a white speech card, kept on screen
export function sayCard(c, x, y, s, k, size = 22) { if (k <= 0) return; htag(c, clamp(x, 140, 400), y, s, k, { kind: 'white', size }); }
// a plain dark backdrop with a soft glow
export function backdrop(c, col = '#0e1430', glowCol = '#3a4a8a', a = 0.5) { c.fillStyle = col; c.fillRect(0, 0, W, H); glow(c, W / 2, 480, 360, glowCol, a); }
