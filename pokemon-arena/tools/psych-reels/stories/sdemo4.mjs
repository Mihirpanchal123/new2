// DEMO 4/5: "POV टॉर्च". A first-person story-riddle animation (~20 s, no voice).
// YOU walk down a dark haveli corridor with a dying torch: the beam is the only light. Portraits watch, a bat swoops,
// and the corridor ends at three doors: 1 a room full of fire, 2 armed dacoits, 3 lions starved for 3 years.
// "आप कौन सा दरवाज़ा खोलोगे?" Your hand reaches out, the torch dies, and the viewer is asked to comment 1, 2 or 3.
// Make it:  node make.mjs --reel=demo4
import { W, H, clamp, lerp, seg, ease, rng, noise1, rgba, lin, rad, rr, ell, circ, poly, title, mix } from '../engine.mjs';
import { BASE, glow, cel, S } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { txt, htag, EN, GOLD, NAV, RED } from '../castkit.mjs';

const E2 = (t, a, b) => ease.inOut(seg(t, a, b));
const K = (t, a, b, fi = 0.25, fo = 0.25) => seg(t, a, a + fi) * (1 - seg(t, b - fo, b));

// ---------------------------------------------------------------- the world: a one-point-perspective corridor
const HW = 1.6, FLOOR = -1, CEIL = 1.5, ZD = 12, F = 420, VPY = 470;   // half width, floor/ceiling heights, the end wall, focal length
const DOORS = [-1.05, 0, 1.05], DW = 0.4, DH = 2.0;                    // door centres (x), half width, height

// camera: walks from z 0 to z 9.2 (0.2–6.6 s), with a walk bob; stops; creeps a little during the reach
function camAt(t) {
  const walk = E2(t, 0.15, 6.6);
  let z = lerp(0, 8.4, walk) + E2(t, 15.4, 17.9) * 0.35;
  const moving = seg(t, 0.15, 0.6) * (1 - seg(t, 6.0, 6.6));
  const ph = t * 6.2;
  return { z, bx: Math.sin(ph / 2) * 7 * moving, by: Math.abs(Math.sin(ph / 2)) * 9 * moving, moving, ph };
}
function proj(cm, x, y, z) {
  const d = Math.max(0.08, z - cm.z);
  return [W / 2 + F * x / d, VPY - F * y / d];
}
const NEAR = 0.3;
const quad = (c, cm, pts) => { poly(c, pts.map(p => proj(cm, ...p))); };

function floorAndWalls(c, cm, t) {
  const z0 = cm.z + NEAR;
  // the ceiling, the walls, the floor as big fills first
  const [ax, ay] = proj(cm, -HW, CEIL, ZD), [bx, by] = proj(cm, HW, FLOOR, ZD);
  c.fillStyle = '#3a2a2a'; poly(c, [[0, 0], [W, 0], [bx, ay], [ax, ay]]); c.fill();                              // ceiling
  c.fillStyle = lin(c, 0, 0, ax, 0, [[0, '#6a3d32'], [1, '#4a2c26']]); poly(c, [[0, 0], [ax, ay], [ax, by], [0, H]]); c.fill();     // left wall
  c.fillStyle = lin(c, W, 0, bx, 0, [[0, '#5e362d'], [1, '#432822']]); poly(c, [[W, 0], [bx, ay], [bx, by], [W, H]]); c.fill();     // right wall
  // floor tiles (a checkerboard of old stone), far to near
  const D = 0.8;
  for (let zi = Math.floor(ZD / D) - 1; zi >= 0; zi--) {
    const za = zi * D, zb = za + D; if (zb < z0) continue;
    const zz = Math.max(za, z0);
    for (let xi = 0; xi < 4; xi++) {
      const xa = -HW + xi * D, xb = xa + D;
      c.fillStyle = (xi + zi) % 2 ? '#8a7b66' : '#6d604f';
      quad(c, cm, [[xa, FLOOR, zz], [xb, FLOOR, zz], [xb, FLOOR, zb], [xa, FLOOR, zb]]); c.fill();
      c.strokeStyle = 'rgba(30,20,15,0.6)'; c.lineWidth = 1.2; c.stroke();
    }
  }
  // the wainscot (a dark wooden band on both walls) + its rail, and the cornice
  for (const sx of [-1, 1]) {
    c.fillStyle = sx < 0 ? '#3e2418' : '#371f15';
    quad(c, cm, [[sx * HW, FLOOR, z0], [sx * HW, -0.25, z0], [sx * HW, -0.25, ZD], [sx * HW, FLOOR, ZD]]); c.fill();
    c.strokeStyle = '#a8763a'; c.lineWidth = 3; c.beginPath(); c.moveTo(...proj(cm, sx * HW, -0.25, z0)); c.lineTo(...proj(cm, sx * HW, -0.25, ZD)); c.stroke();
    c.strokeStyle = '#2a1a14'; c.lineWidth = 6; c.beginPath(); c.moveTo(...proj(cm, sx * HW, CEIL, z0)); c.lineTo(...proj(cm, sx * HW, CEIL, ZD)); c.stroke();
    // wainscot panels
    c.strokeStyle = 'rgba(15,8,5,0.6)'; c.lineWidth = 1.5;
    for (let z = 1; z < ZD; z += 1.2) { if (z < z0) continue; c.beginPath(); c.moveTo(...proj(cm, sx * HW, FLOOR, z)); c.lineTo(...proj(cm, sx * HW, -0.25, z)); c.stroke(); }
  }
  // arches / beams across the ceiling every 2.4 units
  for (let z = 2.4; z < ZD; z += 2.4) {
    if (z < z0) continue;
    const a = proj(cm, -HW, CEIL, z), b = proj(cm, HW, CEIL, z), th = F * 0.18 / (z - cm.z);
    c.fillStyle = '#24160f'; c.fillRect(a[0], a[1] - th * 0.2, b[0] - a[0], th);
  }
}

// a portrait on a side wall: frame + an old zamindar who watches you (his eyes follow the camera)
function portrait(c, cm, t, sx, zc, seed, red = 0) {
  if (zc - 0.4 < cm.z + NEAR) return;
  const y0 = 0.05, y1 = 0.95, za = zc - 0.38, zb = zc + 0.38, x = sx * HW;
  const P = [[x, y1, za], [x, y1, zb], [x, y0, zb], [x, y0, za]].map(p => proj(cm, ...p));
  poly(c, P); c.fillStyle = '#b8862e'; c.fill(); c.strokeStyle = '#2a1a10'; c.lineWidth = 2; c.stroke();
  // the canvas (inset)
  const ins = (p, q, k) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
  const cx = (P[0][0] + P[1][0] + P[2][0] + P[3][0]) / 4, cy = (P[0][1] + P[1][1] + P[2][1] + P[3][1]) / 4;
  const In = P.map(p => ins(p, [cx, cy], 0.16));
  poly(c, In); c.fillStyle = '#2b1d26'; c.fill();
  // the man: turban + face + moustache, squeezed into the trapezoid's width
  const wN = Math.abs(In[1][0] - In[0][0]), hN = Math.abs(In[3][1] - In[0][1]);
  c.save(); poly(c, In); c.clip();
  c.translate(cx, cy + hN * 0.05);
  const sxk = wN / 60, syk = hN / 80;
  c.scale(sxk, syk);
  c.fillStyle = '#4a3a5a'; ell(c, 0, 34, 26, 18); c.fill();                                // shoulders
  c.fillStyle = '#a8724e'; ell(c, 0, 2, 13, 16); c.fill();                                 // face
  c.fillStyle = seed % 2 ? '#8a2a2a' : '#c08a2a'; ell(c, 0, -14, 17, 9); c.fill();          // turban
  c.fillStyle = '#e8e0d0'; ell(c, -5, 10, 6, 2.6, -0.3); c.fill(); ell(c, 5, 10, 6, 2.6, 0.3); c.fill();   // moustache
  // eyes: whites + pupils that slide towards the camera (the side away from the wall)
  const look = -sx * clamp(0.4 + (cm.z - zc + 3) / 6, 0, 1) * 2.2;
  for (const ex of [-5, 5]) {
    c.fillStyle = '#f4ecd8'; ell(c, ex, 0, 3.2, 2.2); c.fill();
    c.fillStyle = red > 0 ? mix('#100808', '#ff2a1a', red) : '#100808'; circ(c, ex + look, 0.3, 1.5); c.fill();
    if (red > 0) { c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = rad(c, ex + look, 0.3, 0.5, 6, [[0, rgba('#ff3a2a', 0.9 * red)], [1, rgba('#ff3a2a', 0)]]); c.fillRect(ex + look - 6, -6, 12, 12); c.restore(); }
  }
  c.restore();
}
function cobweb(c, cm, sx, z) {
  if (z < cm.z + NEAR) return;
  const p = proj(cm, sx * HW, CEIL, z), s = F * 0.5 / (z - cm.z);
  c.save(); c.strokeStyle = 'rgba(220,220,230,0.55)'; c.lineWidth = 0.9;
  for (let i = 0; i <= 5; i++) { const a = (sx < 0 ? 0 : Math.PI / 2) + i * Math.PI / 10; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0] + Math.cos(a) * s * (sx < 0 ? 1 : -1) * (sx < 0 ? 1 : -1), p[1] + Math.sin(a) * s); c.stroke(); }
  for (let r = 0.3; r <= 1; r += 0.23) { c.beginPath(); for (let i = 0; i <= 5; i++) { const a = (sx < 0 ? 0 : Math.PI / 2) + i * Math.PI / 10; const q = [p[0] + Math.cos(a) * s * r, p[1] + Math.sin(a) * s * r]; i ? c.quadraticCurveTo((p[0] + q[0]) / 2 + 2, (p[1] + q[1]) / 2 + 2, q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke(); }
  c.restore();
}

// ---------------------------------------------------------------- the three doors on the end wall
function endWall(c, cm, t) {
  const tl = proj(cm, -HW, CEIL, ZD), br = proj(cm, HW, FLOOR, ZD);
  c.fillStyle = '#5a352b'; c.fillRect(tl[0], tl[1], br[0] - tl[0], br[1] - tl[1]);
  // stone blocks on the end wall
  c.strokeStyle = 'rgba(25,12,8,0.45)'; c.lineWidth = 1;
  const bw = (br[0] - tl[0]) / 8, bh = (br[1] - tl[1]) / 10;
  for (let j = 0; j < 10; j++) for (let i = 0; i < 9; i++) c.strokeRect(tl[0] + (i - (j % 2) * 0.5) * bw, tl[1] + j * bh, bw, bh);
  DOORS.forEach((dx, i) => door(c, cm, t, i, dx));
}
function doorRect(cm, i) {
  const dx = DOORS[i], a = proj(cm, dx - DW, FLOOR + DH, ZD), b = proj(cm, dx + DW, FLOOR, ZD);
  return { x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1], cx: (a[0] + b[0]) / 2, cy: (a[1] + b[1]) / 2 };
}
const REVEAL = [7.2, 9.6, 12.0];   // when the beam lands on door 1, 2, 3
const PORT_Z = 6.0, PORT = cm => proj(cm, -HW, 0.5, PORT_Z);   // the portrait whose eyes follow you
function door(c, cm, t, i) {
  const R = doorRect(cm, i), { x, y, w, h } = R, lw = Math.max(1.5, w / 50);
  // the frame + an arched top
  c.save();
  const arch = () => { c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w * 0.5); c.arc(x + w / 2, y + w * 0.5, w / 2, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath(); };
  c.save(); c.translate(0, 0); c.scale(1, 1);
  const fr = w * 0.09;
  c.beginPath(); c.moveTo(x - fr, y + h); c.lineTo(x - fr, y + w * 0.5); c.arc(x + w / 2, y + w * 0.5, w / 2 + fr, Math.PI, 0); c.lineTo(x + w + fr, y + h); c.closePath();
  c.fillStyle = '#2a1810'; c.fill(); c.restore();
  const wood = ['#7a4a26', '#5d6068', '#8a5a2e'][i], woodS = S(wood, 0.35);
  cel(c, arch, wood, woodS, [w * 0.08, 0], lw);
  // planks
  c.strokeStyle = rgba('#1a0e08', 0.55); c.lineWidth = lw * 0.7;
  for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x + w * k / 4, y + w * 0.12 * (k === 2 ? 0 : 1)); c.lineTo(x + w * k / 4, y + h); c.stroke(); }
  if (i === 1) { // iron studs + bands for the dacoit door
    c.fillStyle = '#2a2a30'; for (const yy of [0.35, 0.65, 0.9]) c.fillRect(x, y + h * yy - h * 0.025, w, h * 0.05);
    c.fillStyle = '#b8bcc4'; for (const yy of [0.35, 0.65, 0.9]) for (let k = 0; k < 4; k++) { circ(c, x + w * (0.14 + k * 0.24), y + h * yy, w * 0.025); c.fill(); }
  }
  // a ring handle
  c.strokeStyle = '#c99a2a'; c.lineWidth = lw * 1.4; circ(c, x + w * (i === 0 ? 0.78 : 0.22), y + h * 0.55, w * 0.06); c.stroke();
  // door 3: a little barred window + claw scratches (drawn on at its reveal)
  if (i === 2) {
    const gx = x + w * 0.3, gy = y + h * 0.22, gw = w * 0.4, gh = h * 0.12;
    c.fillStyle = '#0a0608'; rr(c, gx, gy, gw, gh, 3); c.fill();
    const ek = seg(t, REVEAL[2] + 0.7, REVEAL[2] + 1.1);
    if (ek > 0) for (const ex of [0.35, 0.65]) { glow(c, gx + gw * ex, gy + gh * 0.55, w * 0.18, '#ffcf3a', 0.5 * ek); c.fillStyle = rgba('#ffd84a', ek); ell(c, gx + gw * ex, gy + gh * 0.55, gw * 0.08, gh * 0.18); c.fill(); }
    c.strokeStyle = '#2a2a2a'; c.lineWidth = lw; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(gx + gw * k / 4, gy); c.lineTo(gx + gw * k / 4, gy + gh); c.stroke(); }
    const sk = seg(t, REVEAL[2] + 0.2, REVEAL[2] + 0.75);
    if (sk > 0) {
      c.strokeStyle = '#e8c9a0'; c.lineWidth = lw * 1.6; c.lineCap = 'round';
      for (let k = 0; k < 4; k++) { const x0 = x + w * (0.25 + k * 0.13), y0 = y + h * 0.42, x1 = x0 + w * 0.28, y1 = y0 + h * 0.3; c.beginPath(); c.moveTo(x0, y0); c.lineTo(lerp(x0, x1, sk), lerp(y0, y1, sk)); c.stroke(); }
      c.strokeStyle = 'rgba(40,20,10,0.6)'; c.lineWidth = lw * 0.6;
      for (let k = 0; k < 4; k++) { const x0 = x + w * (0.25 + k * 0.13) + 1.5, y0 = y + h * 0.42 + 1.5, x1 = x0 + w * 0.28, y1 = y0 + h * 0.3; c.beginPath(); c.moveTo(x0, y0); c.lineTo(lerp(x0, x1, sk), lerp(y0, y1, sk)); c.stroke(); }
    }
  }
  c.restore();
}
// a soft elliptical light (no hard edges)
function soft(c, x, y, rx, ry, col, a) { if (a <= 0) return; c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rad(c, 0, 0, 1, rx, [[0, rgba(col, a)], [1, rgba(col, 0)]]); c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore(); }
// light/shadow that leaks under the doors (drawn after the darkness, as light)
function doorLeaks(c, cm, t) {
  const r1 = doorRect(cm, 0), r2 = doorRect(cm, 1);
  // 1: fire, always a faint flicker, strong from its reveal
  const fk = 0.25 + 0.75 * seg(t, REVEAL[0], REVEAL[0] + 0.5), fl = 0.75 + 0.25 * noise1(t * 9);
  c.save(); c.globalCompositeOperation = 'screen';
  soft(c, r1.cx, r1.y + r1.h, r1.w * 0.9, r1.h * 0.32, '#ff7a1a', 0.75 * fk * fl);       // the glow through the gap, up the door
  soft(c, r1.cx, r1.y + r1.h + 6, r1.w * 1.4, r1.w * 0.45, '#ff8a2a', 0.5 * fk * fl);    // spilling onto the floor
  c.fillStyle = rgba('#ffb04a', 0.95 * fk * fl); c.fillRect(r1.x + 2, r1.y + r1.h - 3, r1.w - 4, 3);
  // smoke wisps curling out of the top of the arch
  if (fk > 0.3) for (let k = 0; k < 4; k++) { const ph = (t * 0.6 + k * 0.25) % 1, sx = r1.cx + noise1(t * 1.3 + k * 9) * r1.w * 0.25, rr0 = r1.w * (0.12 + ph * 0.2); soft(c, sx, r1.y + r1.h * 0.1 - ph * r1.h * 0.22, rr0, rr0, '#a08a80', 0.12 * (1 - ph) * fk); }
  c.restore();
  // 2: a lamp behind door 2, with shadows of moving feet across the gap
  const dk = 0.2 + 0.8 * seg(t, REVEAL[1], REVEAL[1] + 0.4);
  c.save(); c.globalCompositeOperation = 'screen';
  c.fillStyle = rgba('#ffe7a8', 0.7 * dk); c.fillRect(r2.x + 2, r2.y + r2.h - 3, r2.w - 4, 3);
  soft(c, r2.cx, r2.y + r2.h + 2, r2.w * 0.9, r2.w * 0.3, '#ffe7a8', 0.3 * dk);
  c.restore();
  c.fillStyle = '#000';
  for (let k = 0; k < 3; k++) { const px = r2.x + ((t * (0.35 + k * 0.17) + k * 0.37) % 1) * r2.w; c.fillRect(px - r2.w * 0.06, r2.y + r2.h - 3.5, r2.w * 0.12, 3.5); }
}

// ---------------------------------------------------------------- the beam: where it points over time (screen space, before the camera bob)
function beamAt(t, cm) {
  const d = i => { const R = doorRect(cm, i); return [R.cx, R.cy]; };
  const keys = [
    [0, [W / 2 + 10, 470]], [1.3, [W / 2 - 20, 480]], [1.9, PORT], [2.95, PORT],   // the left portrait (it watches you)
    [3.4, [300, 380]], [4.1, [390, 430]], [5.0, [400, 420]],                                // the right wall
    [5.6, [W / 2, 470]], [6.6, [W / 2, 440]],                                               // up to the end wall
    [REVEAL[0] - 0.4, d(0)], [REVEAL[1] - 0.6, d(0)], [REVEAL[1] - 0.15, d(1)], [REVEAL[2] - 0.6, d(1)], [REVEAL[2] - 0.15, d(2)],
    [14.2, d(2)], [14.8, [W / 2, 440]], [15.6, [W / 2, 450]],
    [16.2, d(0)], [16.7, d(0)], [17.1, d(1)], [17.4, d(1)], [17.8, d(2)], [18.2, d(2)],
  ];
  const P = v => typeof v === 'function' ? v(cm) : v;
  let i = 0; while (i + 1 < keys.length && t >= keys[i + 1][0]) i++;
  if (i + 1 >= keys.length) return P(keys[i][1]);
  const [ta, a0] = keys[i], [tb, b0] = keys[i + 1], a = P(a0), b = P(b0), k = ease.inOut(seg(t, ta, tb));
  const jit = 3 * noise1(t * 3.1);
  return [lerp(a[0], b[0], k) + jit, lerp(a[1], b[1], k) + jit * 0.6];
}
// how strong the torch is (flickers; dies at 18.0)
function power(t) {
  let p = 1;
  const fl = (a, d, depth) => { if (t >= a && t < a + d) p *= 1 - depth * (0.5 + 0.5 * Math.sign(Math.sin(t * 70))); };
  fl(1.0, 0.22, 0.85); fl(3.15, 0.35, 0.9); fl(5.2, 0.45, 0.95); fl(15.0, 0.18, 0.7); fl(17.55, 0.45, 0.95);
  if (t >= 18.0) p = 0;
  return p;
}

// ---------------------------------------------------------------- YOUR hands: the torch arm (right) + the reaching hand (left)
const SKIN = '#c98c62', SLEEVE = '#3d4a6a';
function torchArm(c, t, cm, bp, pw) {
  // the hand sits bottom-right; the torch points at the beam spot
  const hx = 395 + cm.bx * 0.6 + noise1(t * 1.7) * 3, hy = 820 + cm.by * 0.8 + noise1(t * 1.3 + 5) * 3;
  const ang = Math.atan2(bp[1] - hy, bp[0] - hx);
  // the arm from off screen
  const sh = [600, 1010];
  cel(c, () => capsule(c, sh, [hx + 25, hy + 30], 92, 62), SLEEVE, S(SLEEVE, 0.35), [-6, 0], 3);
  c.fillStyle = '#e8e1cf'; c.save(); c.translate(hx + 25, hy + 30); c.rotate(Math.atan2(hy - sh[1], hx - sh[0])); rr(c, -6, -33, 14, 66, 6); c.fill(); c.restore();   // the kurta cuff
  // the torch body along ang
  c.save(); c.translate(hx, hy); c.rotate(ang);
  cel(c, () => rr(c, -40, -13, 92, 26, 7), '#2f3340', '#1c1f28', [0, 4], 3);
  cel(c, () => { c.beginPath(); c.moveTo(48, -16); c.lineTo(78, -24); c.lineTo(78, 24); c.lineTo(48, 16); c.closePath(); }, '#9aa0aa', '#6a707a', [0, 4], 3);
  c.fillStyle = '#c62828'; rr(c, -6, -15, 14, 6, 2); c.fill();                     // the switch
  // the lens
  c.fillStyle = rgba('#fff6c8', 0.3 + 0.7 * pw); ell(c, 79, 0, 5, 23); c.fill();
  c.restore();
  // the fist wrapped round the torch
  c.save(); c.translate(hx, hy); c.rotate(ang);
  cel(c, () => { rr(c, -18, -22, 40, 46, 16); }, SKIN, S(SKIN, 0.28), [-3, 3], 3);
  c.strokeStyle = S(SKIN, 0.5); c.lineWidth = 2; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(-6 + k * 9, -20); c.lineTo(-6 + k * 9, -6); c.stroke(); }
  cel(c, () => { ell(c, 8, -22, 12, 7, -0.2); }, SKIN, S(SKIN, 0.28), [0, 2], 2.6);   // thumb on top
  c.restore();
  return [hx + Math.cos(ang) * 80, hy + Math.sin(ang) * 80];   // the lens point
}
function reachHand(c, t) {
  const k = E2(t, 15.4, 17.9), out = seg(t, 18.0, 18.05);
  if (k <= 0 || out >= 1) return;
  const tr = noise1(t * 14) * 3 * k;   // trembling
  const hx = lerp(40, 205, k) + tr, hy = lerp(1030, 690, k) + noise1(t * 11 + 3) * 2;
  const sc = lerp(1.15, 0.85, k);
  const sh = [-80, 1060];
  cel(c, () => capsule(c, sh, [hx - 18 * sc, hy + 46 * sc], 90, 58 * sc), SLEEVE, S(SLEEVE, 0.35), [-6, 0], 3);
  c.save(); c.translate(hx, hy); c.scale(sc, sc); c.rotate(-0.35 + k * 0.15);
  // palm + four fingers + thumb, fingers slowly opening
  const open = k;
  for (let f = 0; f < 4; f++) {
    const a = -1.95 + f * 0.27, L = [34, 40, 38, 30][f] * (0.65 + 0.35 * open);
    const b0 = [Math.cos(a) * 16, Math.sin(a) * 16 - 6], b1 = [b0[0] + Math.cos(a) * L, b0[1] + Math.sin(a) * L];
    cel(c, () => capsule(c, b0, b1, 13, 10), SKIN, S(SKIN, 0.28), [-2, 2], 2.6);
  }
  cel(c, () => capsule(c, [-14, 8], [-38, -8], 15, 11), SKIN, S(SKIN, 0.28), [-2, 2], 2.6);
  cel(c, () => { ell(c, 0, 6, 25, 29); }, SKIN, S(SKIN, 0.28), [-3, 3], 3);
  c.restore();
}

// ---------------------------------------------------------------- on-screen UI
function pill(c) {
  c.save(); c.font = `800 15px ${'"Nirmala UI", "Segoe UI", sans-serif'}`;
  const s = 'डेमो 4/5 · POV टॉर्च', w = c.measureText(s).width + 28;
  rr(c, 16, 22, w, 32, 16); c.fillStyle = 'rgba(10,12,24,0.72)'; c.fill(); c.strokeStyle = rgba(GOLD, 0.8); c.lineWidth = 1.5; c.stroke();
  c.fillStyle = '#fff'; c.textBaseline = 'middle'; c.fillText(s, 30, 39); c.restore();
}
function battery(c, t, pw) {
  const x = 448, y = 26, blink = t < 18 ? (Math.sin(t * 9) > 0 ? 1 : 0.35) : 0.2;
  c.save(); c.globalAlpha = 0.95;
  rr(c, x, y, 60, 26, 5); c.fillStyle = 'rgba(10,12,24,0.7)'; c.fill(); c.strokeStyle = '#e8e8ee'; c.lineWidth = 2.5; c.stroke();
  c.fillStyle = '#e8e8ee'; c.fillRect(x + 60, y + 8, 5, 10);
  const lvl = t < 14 ? 0.18 : t < 18 ? 0.1 : 0;
  c.fillStyle = rgba('#ff3b30', blink); c.fillRect(x + 4, y + 4, 52 * lvl, 18);
  c.font = `900 12px ${EN}`; c.fillStyle = rgba('#ff5a50', blink); c.textAlign = 'center'; c.fillText(t < 18 ? 'LOW' : '0%', x + 30, y + 41);
  c.restore();
}
// a door's number + its short label (always visible once revealed, drawn over the darkness)
const LABEL = ['🔥 आग', '🔪 डाकू', '🦁 भूखे शेर'], BIG = [['🔥 आग से भरा कमरा'], ['🔪 हथियारबंद डाकू'], ['🦁 शेर', '3 साल से भूखे!']];
const KIND = ['red', 'navy', 'tape'];
function doorTags(c, cm, t, dimK) {
  DOORS.forEach((_, i) => {
    const k = seg(t, REVEAL[i] + 0.1, REVEAL[i] + 0.4); if (k <= 0) return;
    const R = doorRect(cm, i), s = ease.back(k), pulse = t > 14.2 && t < 18 ? 1 + 0.06 * Math.sin(t * 6 + i * 2) : 1;
    // the number in a gold coin above the door
    c.save(); c.globalAlpha = clamp(k * 3) * dimK; c.translate(R.cx, R.y - 34); c.scale(s * pulse, s * pulse);
    glow(c, 0, 0, 46, GOLD, 0.35);
    circ(c, 0, 0, 24); c.fillStyle = GOLD; c.fill(); c.lineWidth = 4; c.strokeStyle = NAV; c.stroke();
    c.font = `900 30px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(i + 1), 0, 2);
    c.restore();
    // the short label under the door
    c.save(); c.globalAlpha = dimK; htag(c, R.cx, R.y + R.h + 28, LABEL[i], k, { kind: KIND[i], size: 17, rot: 0 }); c.restore();
  });
}

// ---------------------------------------------------------------- the whole frame
function scene(c, t, cover) {
  const cm = camAt(t), pw = power(t);
  // the world, shifted by the walk bob and a slight look towards the beam
  const bp0 = beamAt(t, cm);
  const shake = t > 3.25 && t < 3.75 ? (1 - seg(t, 3.25, 3.75)) * 9 : t > 18 && t < 18.25 ? 12 : 0;
  const ox = cm.bx - (bp0[0] - W / 2) * 0.07 + noise1(t * 40) * shake, oy = cm.by - (bp0[1] - 470) * 0.05 + noise1(t * 40 + 7) * shake;
  c.save(); c.translate(ox, oy);
  floorAndWalls(c, cm, t);
  endWall(c, cm, t);
  portrait(c, cm, t, -1, 2.6, 1); portrait(c, cm, t, 1, 4.4, 2); portrait(c, cm, t, -1, PORT_Z, 3, seg(t, 2.3, 2.5) * (1 - seg(t, 3.0, 3.2))); portrait(c, cm, t, 1, 7.2, 4);
  cobweb(c, cm, -1, 2.0); cobweb(c, cm, 1, 5.6); cobweb(c, cm, -1, 8.9); cobweb(c, cm, 1, ZD - 0.01);
  c.restore();
  const bp = [bp0[0] + ox, bp0[1] + oy];

  // ---- darkness with a soft hole where the beam lands
  const r1 = lerp(150, 210, seg(t, 6.6, 7.2)) * (0.6 + 0.4 * pw);
  const dark = 0.965;
  c.fillStyle = rad(c, bp[0], bp[1], r1 * 0.25, r1, [[0, rgba('#05060c', lerp(dark, 0.0, pw))], [0.55, rgba('#05060c', lerp(dark, 0.35, pw))], [1, rgba('#05060c', dark)]]);
  c.fillRect(0, 0, W, H);
  // the warm light of the beam (screen) + door leaks (light sources show even in the dark)
  c.save(); c.translate(ox, oy); doorLeaks(c, cm, t); c.restore();
  if (pw > 0) {
    c.save(); c.globalCompositeOperation = 'screen';
    c.fillStyle = rad(c, bp[0], bp[1], 2, r1 * 0.9, [[0, rgba('#fff1c4', 0.22 * pw)], [1, rgba('#fff1c4', 0)]]); c.fillRect(0, 0, W, H);
    c.restore();
    // dust in the beam
    const rr2 = rng(7);
    c.save(); c.globalCompositeOperation = 'screen';
    for (let i = 0; i < 26; i++) { const a = rr2() * Math.PI * 2, d = Math.sqrt(rr2()) * r1 * 0.8, x = bp[0] + Math.cos(a) * d + noise1(t * 0.4 + i) * 14, y = bp[1] + Math.sin(a) * d + ((t * 8 + i * 13) % 30) - 15; c.fillStyle = rgba('#fff6d8', 0.35 * pw * rr2()); circ(c, x, y, 0.8 + rr2() * 1.3); c.fill(); }
    c.restore();
  }
  // the bat: swoops out of the dark at the camera (3.15–3.7)
  const bk = seg(t, 3.1, 3.75);
  if (bk > 0 && bk < 1) {
    const sc = lerp(0.2, 3.2, ease.in(bk)), bx = lerp(230, 40, ease.in(bk)) + ox, by = lerp(400, 300, bk) + oy, fl = Math.sin(t * 60);
    c.save(); c.translate(bx, by); c.scale(sc, sc);
    c.fillStyle = '#120a10';
    for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(sd * 14, -10 - fl * 10, sd * 30, -4 - fl * 12); c.lineTo(sd * 24, 2 - fl * 4); c.lineTo(sd * 18, 0); c.lineTo(sd * 12, 4); c.closePath(); c.fill(); }
    ell(c, 0, 0, 5, 7); c.fill(); c.fillStyle = '#ff3b30'; circ(c, -2, -2, 1); c.fill(); circ(c, 2, -2, 1); c.fill();
    c.restore();
  }
  // the torch + its beam cone (screen) and the reaching hand
  const lens = torchArm(c, t, cm, bp, pw);
  if (pw > 0) {
    c.save(); c.globalCompositeOperation = 'screen';
    const ang = Math.atan2(bp[1] - lens[1], bp[0] - lens[0]), dist = Math.hypot(bp[0] - lens[0], bp[1] - lens[1]), nx = -Math.sin(ang), ny = Math.cos(ang);
    c.beginPath(); c.moveTo(lens[0] + nx * 14, lens[1] + ny * 14); c.lineTo(bp[0] + nx * r1 * 0.55, bp[1] + ny * r1 * 0.55); c.lineTo(bp[0] - nx * r1 * 0.55, bp[1] - ny * r1 * 0.55); c.lineTo(lens[0] - nx * 14, lens[1] - ny * 14); c.closePath();
    c.fillStyle = lin(c, lens[0], lens[1], bp[0], bp[1], [[0, rgba('#fff4cc', 0.3 * pw)], [1, rgba('#fff4cc', 0.03 * pw)]]); c.fill();
    glow(c, lens[0], lens[1], 40, '#fff6d0', 0.8 * pw);
    c.restore();
  }
  reachHand(c, t);
  return cm;
}

// the text beats
function texts(c, t) {
  // the hook (0–2.6)
  const h1 = K(t, 0.05, 2.3, 0.2, 0.25), h2 = K(t, 0.75, 2.3, 0.2, 0.25);
  if (h1 > 0) { c.save(); c.globalAlpha = h1; c.translate(0, (1 - ease.out(clamp(h1 * 1.3))) * 16); title(c, 'आप अकेले हैं…', W / 2, 150, 44, { col: '#ffffff' }); c.restore(); }
  if (h2 > 0) { c.save(); c.globalAlpha = h2; const s = 0.7 + 0.3 * ease.back(clamp(h2 * 1.4)); c.translate(W / 2, 212); c.scale(s, s); title(c, 'और टॉर्च की बैटरी कम है!', 0, 0, 34, { col: '#ff6a5a' }); c.restore(); }
  // the eyes line (2.0–3.0) and "तीन दरवाज़े…" (6.3–7.2)
  const e1 = K(t, 2.2, 3.1, 0.15, 0.2); if (e1 > 0) { c.save(); c.globalAlpha = e1; title(c, 'तस्वीर… देख रही है?', 160, 300, 24, { col: '#e8e1f5' }); c.restore(); }
  const t3 = K(t, 6.2, 7.3, 0.2, 0.25); if (t3 > 0) { c.save(); c.globalAlpha = t3; const s = 0.8 + 0.2 * ease.back(clamp(t3 * 1.5)); c.translate(W / 2, 170); c.scale(s, s); title(c, 'तीन दरवाज़े…', 0, 0, 46, { col: GOLD }); c.restore(); }
  // the big reveal tag of each door
  REVEAL.forEach((a, i) => { const k = K(t, a + 0.15, a + 2.2, 0.25, 0.2); if (k > 0) htag(c, W / 2, 175, BIG[i], k, { kind: KIND[i], size: 34, rot: [-0.03, 0.02, -0.02][i] }); });
  // the question (14.3–18)
  const q = K(t, 14.3, 18.0, 0.3, 0.08);
  if (q > 0) { c.save(); c.globalAlpha = q; const s = 0.75 + 0.25 * ease.back(clamp(q * 1.4)); c.translate(W / 2, 168); c.scale(s, s); title(c, ['आप कौन सा', 'दरवाज़ा खोलोगे?'], 0, 0, 42, { col: '#ffffff', lh: 1.25 }); c.restore(); }
}
function finale(c, t) {
  // after the torch dies: black, a glitch, then the comment ask
  const k = seg(t, 18.0, 18.05); if (k <= 0) return;
  c.fillStyle = '#030306'; c.fillRect(0, 0, W, H);
  // glitch bars for the first 0.3 s
  if (t < 18.35) { const r = rng(Math.floor(t * 60)); for (let i = 0; i < 9; i++) { c.fillStyle = rgba(['#ff3b30', '#29d3ff', '#ffffff'][i % 3], 0.35 + r() * 0.4); c.fillRect(0, r() * H, W, 2 + r() * 14); } }
  const a = ease.out(seg(t, 18.45, 18.9)), b = ease.back(seg(t, 18.75, 19.15));
  if (a > 0) { c.save(); c.globalAlpha = a; c.translate(0, (1 - a) * 14); title(c, 'जवाब कमेंट करो 👇', W / 2, 360, 40, { col: '#ffffff' }); c.restore(); }
  if (b > 0) {
    ['1', '2', '3'].forEach((n, i) => {
      const kb = ease.back(seg(t, 18.75 + i * 0.12, 19.15 + i * 0.12)); if (kb <= 0) return;
      const x = W / 2 + (i - 1) * 120, y = 480;
      c.save(); c.translate(x, y); c.scale(kb, kb); glow(c, 0, 0, 70, GOLD, 0.35);
      circ(c, 0, 0, 44); c.fillStyle = GOLD; c.fill(); c.lineWidth = 6; c.strokeStyle = NAV; c.stroke();
      c.font = `900 50px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, 0, 3); c.restore();
    });
    c.save(); c.globalAlpha = clamp(b); title(c, 'या… कोई और रास्ता?', W / 2, 590, 26, { col: '#c9c2dd' }); c.restore();
  }
}

function frame(c, t) {
  scene(c, t);
  const cm = camAt(t);
  const bp0 = beamAt(t, cm), ox = cm.bx - (bp0[0] - W / 2) * 0.07, oy = cm.by - (bp0[1] - 470) * 0.05;
  c.save(); c.translate(ox, oy); doorTags(c, cm, t, t > 14.3 ? 1 : 1); c.restore();
  texts(c, t);
  finale(c, t);
  battery(c, t, power(t));
  pill(c);
}

let first = null;   // the opening frame, cached for the loop dissolve
const story = {
  ...BASE,
  slug: 'demo-4-pov', bg: '#05060c', endCard: false, handle: false, title: '', overlay: null,
  vignette: 0.25, grain: 0.03, grade: null, cover: 14.9, coverPlain: true, noFadeIn: true,
  music: { root: 40, scale: 'phrygian', prog: [0, 1, 0, 5], chord: 3, level: 0.05, bells: false, pulse: true, warmth: 700, duck: 0.45, attack: 0.5 },
  ambience: tl => [
    { type: 'cave', from: 0, to: 18.1, gain: 0.16 }, { type: 'drip', from: 0, to: 18, gain: 0.12 },
    { type: 'heart', from: 14.2, to: 18.1, gain: 0.5 }, { type: 'fire', from: REVEAL[0], to: REVEAL[1] - 0.2, gain: 0.35 },
    { type: 'drone', from: 15.2, to: 18.1, gain: 0.5 },
  ],
  shots: [{
    id: 'd', min: 20, lead: 0, tail: 0, noSubs: true, noHandle: true,
    sfx: [
      [0.2, 'steps', { n: 13, gap: 0.5, gain: 0.32 }],
      [0.1, 'lock', { gain: 0.5 }],                                // the torch click on
      [0.8, 'whisper', { dur: 1.4, gain: 0.05 }],
      [1.0, 'glitch', { gain: 0.6 }],
      [2.0, 'creak', { dur: 1.2, gain: 0.25 }],
      [3.1, 'whoosh', { dur: 0.6, gain: 0.5, f: 600, f2: 3000 }], [3.2, 'swish', { gain: 0.45 }], [3.3, 'hit', { gain: 0.4 }],
      [3.15, 'glitch', { gain: 0.5 }], [5.2, 'glitch', { gain: 0.6 }], [5.2, 'tick', { n: 3, gap: 0.12, gain: 0.25 }],
      [6.3, 'riser', { dur: 0.9, gain: 0.25 }], [7.1, 'impact', { gain: 0.6 }],
      [REVEAL[0] + 0.1, 'boom', { gain: 0.45, dur: 1.4 }], [REVEAL[0] + 0.15, 'pop', { f: 400, gain: 0.3 }],
      [REVEAL[1] + 0.1, 'clank', { n: 2, gap: 0.35 }], [REVEAL[1] + 0.15, 'pop', { f: 450, gain: 0.3 }], [REVEAL[1] + 0.6, 'metal', { gain: 0.15, pitch: 0.8 }],
      [REVEAL[2] + 0.15, 'pop', { f: 500, gain: 0.3 }], [REVEAL[2] + 0.2, 'scrape', { dur: 0.6, gain: 0.35 }], [REVEAL[2] + 0.7, 'growl', { dur: 1.6, gain: 0.35 }],
      [14.3, 'stinger', { gain: 0.7 }], [15.0, 'glitch', { gain: 0.4 }],
      [15.4, 'tick', { n: 10, gap: 0.25, gain: 0.18 }],
      [17.55, 'glitch', { gain: 0.6 }], [18.0, 'glitch', { gain: 0.9 }], [18.0, 'thud', { gain: 0.6 }], [18.02, 'lock', { gain: 0.5 }],
      [18.75, 'pop', { f: 300, gain: 0.35 }], [18.87, 'pop', { f: 380, gain: 0.35 }], [18.99, 'pop', { f: 460, gain: 0.35 }], [19.0, 'sparkle', { gain: 0.6 }],
    ],
    draw(c, t, Sh) {
      frame(c, t);
      // the last 0.4 s eases back to the opening frame (Instagram's replay loops)
      const lk = ease.inOut(seg(t, 19.6, 19.99));
      if (lk > 0) {
        if (!first) { first = document.createElement('canvas'); first.width = W * 2; first.height = H * 2; const f = first.getContext('2d'); f.setTransform(2, 0, 0, 2, 0, 0); f.fillStyle = '#05060c'; f.fillRect(0, 0, W, H); frame(f, 0.02); }
        c.save(); c.globalAlpha = lk; c.drawImage(first, 0, 0, W, H); c.restore();
      }
    },
  }],
};
export default story;
