// DEMO 2/5: "कॉमिक पैनल" (a comic-book whodunit, ~20 s, no voice). "लड्डू चोर" told as one comic page:
// a splash hook → 4 panels slam in (shop at night / a hand in the dark / the camera-trap flash / Lalloo furious in the
// morning) → the camera pushes into the flash photo (the clue: laddu crumbs on one face) → A/B/C suspect buttons + "comment".
// Make it:  node make.mjs --reel=demo2
import { W, H, clamp, lerp, seg, ease, rng, rr, ell, circ, poly, glow, BASE } from '../paw.mjs';
import { dude, CAST, htag, stamp, txt, NAV, GOLD, RED, PAPER } from '../castkit.mjs';
import { FONT } from '../engine.mjs';

const INK = '#15101c', CREAM = '#f6ecd2', YEL = '#ffd93b', ORANGE = '#f5a623';
const E2 = (t, a, b, f = ease.inOut) => f(seg(t, a, b));

// ---------------------------------------------------------------- comic bits
function ctext(c, s, x, y, size, fill, o = {}) {
  c.save(); c.font = `900 ${size}px ${FONT}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (o.shadow !== false) { c.fillStyle = o.shadow || INK; c.fillText(s, x + size * 0.06, y + size * 0.08); }
  c.lineWidth = size * (o.olw || 0.22); c.strokeStyle = o.ol || INK; c.strokeText(s, x, y);
  c.fillStyle = fill; c.fillText(s, x, y); c.restore();
}
// halftone dots in a box, bigger towards one corner
function halftone(c, x, y, w, h, col, gap = 9, rmax = 2.6, dir = [1, 1], a = 1) {
  c.save(); c.globalAlpha *= a; c.fillStyle = col;
  for (let yy = y; yy < y + h; yy += gap) for (let xx = x + ((yy - y) / gap % 2) * gap / 2; xx < x + w; xx += gap) {
    const u = ((xx - x) / w) * dir[0] + ((yy - y) / h) * dir[1], r = rmax * clamp(u / (Math.abs(dir[0]) + Math.abs(dir[1])));
    if (r > 0.3) { c.beginPath(); c.arc(xx, yy, r, 0, Math.PI * 2); c.fill(); }
  }
  c.restore();
}
function burstPath(c, x, y, r1, r2, n, seed) { const r = rng(seed); c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, rr2 = (i % 2 ? r2 : r1) * (0.85 + r() * 0.3); c.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2 * 0.8); } c.closePath(); }
function burst(c, x, y, text, size, k, o = {}) {
  if (k <= 0) return; const s = ease.back(clamp(k)) * (o.wob ? 1 + 0.03 * Math.sin(o.wob * 9) : 1);
  c.save(); c.translate(x, y); c.rotate(o.rot ?? -0.1); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.font = `900 ${size}px ${FONT}`; const tw = c.measureText(text).width;
  burstPath(c, 0, 0, tw * 0.5 + size * 0.9, tw * 0.5 + size * 0.35, 13, o.seed || 3);
  c.fillStyle = o.bg || YEL; c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
  ctext(c, text, 0, 2, size, o.col || RED, { olw: 0.16 });
  c.restore();
}
function bubble(c, x, y, lines, size, tail, k, o = {}) {
  if (k <= 0) return; lines = [].concat(lines);
  c.save(); c.font = `900 ${size}px ${FONT}`;
  const tw = Math.max(...lines.map(l => c.measureText(l).width)), w = tw + size * 1.3, h = lines.length * size * 1.25 + size * 0.8;
  const s = ease.back(clamp(k)); c.translate(x, y); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.beginPath(); c.ellipse(0, 0, w / 2 + 6, h / 2 + 4, 0, 0, Math.PI * 2);
  c.moveTo(-w * 0.28, h / 2 - 6); c.lineTo(tail[0] - x, tail[1] - y); c.lineTo(-w * 0.08, h / 2 - 2);
  c.fillStyle = o.bg || '#fff'; c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.ellipse(0, 0, w / 2 + 4, h / 2 + 2, 0, 0, Math.PI * 2); c.fill();   // hide the tail's root line
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = o.col || INK;
  lines.forEach((l, i) => c.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.25 + size * 0.06));
  c.restore();
}
function caption(c, x, y, text, size, k, o = {}) {
  if (k <= 0) return; c.save(); c.font = `900 ${size}px ${FONT}`; const w = c.measureText(text).width + size * 0.9, h = size * 1.55;
  c.globalAlpha *= clamp(k * 3); c.translate(x, y); c.rotate(o.rot || 0); c.translate(0, (1 - ease.out(clamp(k))) * -14);
  c.fillStyle = INK; c.fillRect(3, 4, w, h); c.fillStyle = o.bg || YEL; c.fillRect(0, 0, w, h); c.lineWidth = 3; c.strokeStyle = INK; c.strokeRect(0, 0, w, h);
  c.fillStyle = o.col || INK; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(text, size * 0.45, h / 2 + size * 0.05); c.restore();
}
function laddu(c, x, y, r) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = ORANGE; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke();
  c.save(); c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.clip(); c.fillStyle = '#d97f12'; c.beginPath(); c.arc(x + r * 0.35, y + r * 0.35, r, 0, Math.PI * 2); c.fill(); c.restore();
  c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.arc(x - r * 0.35, y - r * 0.35, r * 0.25, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#b8640e'; for (const [dx, dy] of [[0.2, -0.3], [-0.3, 0.2], [0.35, 0.25]]) { c.beginPath(); c.arc(x + dx * r, y + dy * r, r * 0.09, 0, Math.PI * 2); c.fill(); }
}
// a brass tray with n of 12 laddus (a 5-4-3 pyramid; the top ones go first)
const SLOTS = (() => { const o = []; [[5, 0], [4, 1], [3, 2]].forEach(([n, row]) => { for (let i = 0; i < n; i++) o.push([(i - (n - 1) / 2) * 1.0, -row * 0.82]); }); return o; })();
function tray(c, x, y, s, n, pop = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  ell(c, 0, 6, 62, 13); c.fillStyle = '#9a6a1c'; c.fill(); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
  ell(c, 0, 2, 58, 10); c.fillStyle = '#e0a83a'; c.fill(); c.lineWidth = 1.6; c.stroke();
  for (let i = 0; i < Math.min(n, 12); i++) { const [u, v] = SLOTS[i], k = clamp(pop * 12 - i); if (k <= 0) continue; laddu(c, u * 21, -6 + v * 19 - (1 - ease.back(k)) * 10, 10 * ease.back(k)); }
  c.restore();
}
function counter(c, x, y, w, h, col = '#8a4f2a') {
  c.fillStyle = col; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(x, y + 10, w, h);
  c.fillStyle = '#c98a4a'; c.fillRect(x, y, w, 10); c.lineWidth = 3; c.strokeStyle = INK; c.strokeRect(x, y, w, h); c.beginPath(); c.moveTo(x, y + 10); c.lineTo(x + w, y + 10); c.stroke();
}
function pill(c) {
  c.save(); c.font = `800 16px ${FONT}`; const s = 'डेमो 2/5 · कॉमिक पैनल', w = c.measureText(s).width + 24;
  rr(c, 12, 12, w, 30, 15); c.fillStyle = 'rgba(21,16,28,0.82)'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = GOLD; c.stroke();
  c.fillStyle = GOLD; c.textBaseline = 'middle'; c.fillText(s, 24, 28); c.restore();
}

// ---------------------------------------------------------------- the page
const P = {
  p1: { x: 18, y: 64, w: 504, h: 270, rot: -0.012, at: 1.5, from: [-1, 0] },
  p2: { x: 18, y: 348, w: 244, h: 280, rot: 0.016, at: 3.3, from: [0, -1] },
  p3: { x: 276, y: 348, w: 246, h: 280, rot: -0.012, at: 5.2, from: [1, 0] },
  p4: { x: 18, y: 642, w: 504, h: 290, rot: 0.01, at: 7.0, from: [0, 1] },
};
const SHAKES = [[1.5, 6], [3.3, 6], [5.2, 7], [5.45, 5], [7.0, 7], [7.95, 11], [14.3, 5], [15.8, 6]];
function shake(t) { let x = 0, y = 0; for (const [a, m] of SHAKES) if (t >= a) { const d = t - a, e = m * Math.exp(-d * 9); x += e * Math.sin(d * 71); y += e * Math.cos(d * 59); } return [x, y]; }
const CAM = [[0, 270, 498, 1], [1.4, 270, 498, 1.0], [1.75, 270, 330, 1.06], [3.15, 270, 330, 1.06], [3.5, 150, 488, 1.75], [5.0, 158, 492, 1.8], [5.35, 392, 488, 1.75],
  [6.85, 392, 492, 1.82], [7.2, 270, 690, 1.06], [8.7, 270, 690, 1.06], [9.15, 270, 498, 1.0], [9.7, 270, 498, 1.0], [10.7, 399, 500, 2.15], [12.6, 399, 504, 2.25],
  [13.3, 330, 522, 3.0], [13.85, 330, 522, 3.05], [14.25, 270, 498, 1.0]];
function camAt(t) {
  let i = 0; while (i + 1 < CAM.length && t >= CAM[i + 1][0]) i++;
  const a = CAM[i], b = CAM[i + 1] || a, k = b === a ? 0 : (b[0] - a[0] < 0.5 ? ease.inOut : ease.inOut)(clamp((t - a[0]) / (b[0] - a[0])));
  return { x: lerp(a[1], b[1], k), y: lerp(a[2], b[2], k), z: lerp(a[3], b[3], k) };
}
// one panel: slams in from its side (k 0 → 1), its scene drawn in local coords (0..w, 0..h) inside the frame
function panel(c, t, p, scene) {
  const k = clamp((t - p.at) / 0.28); if (k <= 0) return;
  const e = ease.out(k), sc = lerp(1.35, 1, e), off = (1 - e) * 260;
  c.save(); c.globalAlpha *= clamp(k * 2.5);
  c.translate(p.x + p.w / 2 + p.from[0] * off, p.y + p.h / 2 + p.from[1] * off); c.rotate(p.rot * (1 + (1 - e) * 4)); c.scale(sc, sc);
  c.fillStyle = 'rgba(21,16,28,0.55)'; c.fillRect(-p.w / 2 + 6, -p.h / 2 + 8, p.w, p.h);
  c.save(); c.beginPath(); c.rect(-p.w / 2, -p.h / 2, p.w, p.h); c.clip(); c.translate(-p.w / 2, -p.h / 2); scene(c, t, p.w, p.h); c.restore();
  c.lineWidth = 6; c.strokeStyle = INK; c.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
  c.restore();
}

// P1: night shop, Lalloo proudly counts 12 laddus
function p1(c, t, w, h) {
  c.fillStyle = '#f3d79a'; c.fillRect(0, 0, w, h); halftone(c, 0, 0, w, h, '#e0a85a', 10, 3, [1, 1]);
  // shop wall: shelves with jars, a hanging lamp
  c.fillStyle = '#c97a3a'; c.fillRect(0, 0, w, 16); c.lineWidth = 3; c.strokeStyle = INK; c.beginPath(); c.moveTo(0, 16); c.lineTo(w, 16); c.stroke();
  for (const sx of [250, 340, 430]) { c.fillStyle = '#7a4a2a'; c.fillRect(sx - 40, 92, 80, 7); c.strokeRect(sx - 40, 92, 80, 7); for (let j = 0; j < 3; j++) { rr(c, sx - 34 + j * 25, 66, 18, 26, 4); c.fillStyle = ['#e85d5d', '#7ac27a', '#f0c040'][j]; c.fill(); c.lineWidth = 2; c.stroke(); } }
  glow(c, 400, 44, 90, '#fff3c0', 0.5); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(400, 0); c.lineTo(400, 30); c.stroke(); poly(c, [[386, 44], [414, 44], [404, 30], [396, 30]]); c.fillStyle = '#ffd24a'; c.fill(); c.stroke();
  const bob = Math.sin(t * 3) * 2;
  dude(c, 120, 268 + bob, 1.6, CAST.lalloo, { t, expr: t > 2.4 ? 'happy' : 'smile', pose: t > 2.2 ? 'point' : 'stand', look: [0.6, 0.2], talk: t > 2.6 && t < 3.1 ? 0.5 + 0.5 * Math.sin(t * 30) : 0 });
  counter(c, -4, 204, w + 8, 70);
  tray(c, 330, 200, 1.25, 12, clamp((t - 1.75) / 0.85));
  caption(c, 12, 26, 'रात 10 बजे: 12 लड्डू', 21, seg(t, 1.75, 2.0), { rot: -0.01 });
  if (t > 2.65) { const k = seg(t, 2.65, 2.85); ctext(c, '12', 450, 128 - ease.back(k) * 6, 30 * ease.back(k), '#fff', { olw: 0.18 }); }
}
// P2: dark blue night, a shadow hand takes the laddus
function p2(c, t, w, h) {
  c.fillStyle = '#16204a'; c.fillRect(0, 0, w, h); halftone(c, 0, 0, w, h, '#2c3a78', 9, 3, [-1, 1]);
  c.beginPath(); c.arc(196, 52, 22, 0, Math.PI * 2); c.fillStyle = '#f5f0d0'; c.fill(); glow(c, 196, 52, 70, '#cfd8ff', 0.35);
  counter(c, -4, 212, w + 8, 80, '#3a2a40');
  const gone = Math.floor(clamp((t - 3.85) / 1.05) * 9);
  tray(c, 92, 210, 0.95, 12 - gone);
  // the arm comes in from the right, dips to the tray again and again
  const reach = E2(t, 3.45, 3.85, ease.out), dip = t > 3.85 && t < 4.95 ? Math.abs(Math.sin((t - 3.85) * Math.PI / 0.122)) : 0, back = E2(t, 4.95, 5.15);
  const hx = lerp(w + 60, 112, reach * (1 - back)) + dip * 12, hy = lerp(130, 184, reach) - dip * 16;
  c.fillStyle = '#05070f'; c.strokeStyle = '#05070f'; c.lineCap = 'round'; c.lineWidth = 22; c.beginPath(); c.moveTo(w + 40, 150); c.quadraticCurveTo(hx + 70, hy - 20, hx, hy); c.stroke();
  c.beginPath(); c.arc(hx, hy, 14, 0, Math.PI * 2); c.fill(); for (let f = 0; f < 4; f++) { c.lineWidth = 6; c.beginPath(); c.moveTo(hx - 4, hy + 2); c.lineTo(hx - 18 + f * 4, hy + 16 - f * 2); c.stroke(); }
  // two eyes in the dark
  const eyes = seg(t, 3.6, 3.9) * (Math.sin(t * 2.3) > 0.93 ? 0.1 : 1);
  if (eyes > 0) { c.fillStyle = `rgba(255,240,180,${eyes})`; for (const ex of [196, 214]) { ell(c, ex, 104, 5, 3.5); c.fill(); } }
  ctext(c, 'चुप...', 66, 40, 30, '#cfd8ff', { olw: 0.16, shadow: '#05070f' });
  const cnt = 12 - gone; if (t > 3.9) ctext(c, String(cnt), 196, 176, 26, cnt <= 3 ? '#ff6b6b' : '#fff', { olw: 0.2 });
}
// P3: the camera-trap flash freezes three people mid-step; dev 0..1 = the photo "develops" into colour
const SUS = [{ who: 'bunty', x: 52, pose: 'stand', expr: 'nervous', crumbs: true, look: [-0.5, 0] }, { who: 'pappu', x: 124, pose: 'shrug', expr: 'worry', look: [0.4, 0] }, { who: 'dinky', x: 192, pose: 'face', expr: 'shock', look: [0.6, 0] }];
function p3(c, t, w, h) {
  const dev = E2(t, 10.1, 10.9);
  c.fillStyle = dev > 0 ? `rgb(${lerp(16, 236, dev) | 0},${lerp(22, 228, dev) | 0},${lerp(52, 214, dev) | 0})` : '#101634'; c.fillRect(0, 0, w, h);
  halftone(c, 0, 0, w, h, dev > 0.5 ? '#d8c8a8' : '#232c62', 9, 3, [1, -1]);
  // the shop's back wall + floor line
  c.fillStyle = dev > 0.5 ? '#c9a77a' : '#1a2048'; c.fillRect(0, 228, w, h - 228); c.lineWidth = 3; c.strokeStyle = INK; c.beginPath(); c.moveTo(0, 228); c.lineTo(w, 228); c.stroke();
  for (const [i, s] of SUS.entries()) {
    c.save(); if (dev < 1) c.filter = `brightness(${lerp(0.08, 1, dev)}) saturate(${dev})`;
    const st = t < 5.42 ? Math.sin(t * 7 + i * 2) * 3 : 0;   // mid-step until the flash freezes them
    dude(c, s.x + st, 264, 0.95, CAST[s.who], { t: t < 5.42 ? t : 5.42 + (dev > 0 ? t - 10.9 : 0) * (dev >= 1 ? 1 : 0), pose: s.pose, expr: s.expr, look: s.look, crumbs: s.crumbs, seed: i });
    c.restore();
    if (dev < 0.6) { c.save(); c.globalAlpha = 0.85 * (1 - dev / 0.6); c.strokeStyle = '#cfe0ff'; c.lineWidth = 2; c.beginPath(); c.ellipse(s.x, 200, 31, 64, 0, -1.2, 1.3); c.stroke(); c.restore(); }   // a rim of flash light
  }
  // the flash
  const fl = t >= 5.4 ? Math.exp(-(t - 5.4) * 5) : 0;
  if (fl > 0.01) { c.save(); c.globalAlpha = fl; c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.restore(); }
  burst(c, 172, 56, 'क्लिक!', 26, seg(t, 5.4, 5.6) * (1 - seg(t, 9.9, 10.15)), { rot: 0.08, seed: 9, bg: '#fff', col: RED });
  caption(c, 8, 8, 'रात 1 बजे', 16, seg(t, 5.55, 5.8) * (1 - seg(t, 9.9, 10.15)));
  // the clue tags while zoomed in
  const nm = ['बंटी', 'पप्पू', 'डिंकी'];
  SUS.forEach((s, i) => { const a = 11.15 + i * 0.4; htag(c, s.x, 112, nm[i], seg(t, a, a + 0.25) * (1 - seg(t, 13.9, 14.1)), { kind: 'white', size: 12 }); });
}
// P4: morning, 3 laddus left, Lalloo bangs the counter
function p4(c, t, w, h) {
  c.fillStyle = '#ffe9a8'; c.fillRect(0, 0, w, h);
  c.save(); c.globalAlpha = 0.35; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + t * 0.15; c.fillStyle = i % 2 ? '#ffd24a' : '#fff2c0'; c.beginPath(); c.moveTo(390, 70); c.arc(390, 70, 600, a, a + Math.PI / 14); c.fill(); } c.restore();
  halftone(c, 0, 0, w, h, '#f0b850', 10, 3, [1, 1], 0.7);
  const slam = t >= 7.9 ? Math.exp(-(t - 7.9) * 6) : 0, angry = t > 7.25;
  dude(c, 132, 290 + (t > 7.75 && t < 7.95 ? -8 : 0), 1.55, CAST.lalloo, { t, expr: angry ? 'angry' : 'shock', pose: t > 7.85 ? 'point' : 'stand', look: [0.5, 0.1], s: 0, talk: t > 8.1 && t < 9.4 ? 0.5 + 0.5 * Math.sin(t * 28) : 0 });
  counter(c, -4, 222, w + 8, 70);
  tray(c, 360, 218 - slam * 14, 1.25, 3);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; if (slam > 0.05) { c.strokeStyle = `rgba(21,16,28,${slam})`; c.lineWidth = 3; c.beginPath(); c.moveTo(220 + Math.cos(a) * 30, 222 + Math.sin(a) * 14); c.lineTo(220 + Math.cos(a) * 60, 222 + Math.sin(a) * 26); c.stroke(); } }
  caption(c, 12, 12, 'सुबह 7 बजे', 21, seg(t, 7.2, 7.45));
  burst(c, 236, 190, 'धड़ाम!', 32, seg(t, 7.9, 8.08) * (1 - seg(t, 9.0, 9.25)), { rot: -0.14, seed: 4 });
  bubble(c, 352, 70, '9 लड्डू किसने खाए?!', 24, [226, 128], seg(t, 8.15, 8.4));
}

// ---------------------------------------------------------------- the splash (frame 1 + the loop target)
function splash(c, t) {
  c.fillStyle = RED; c.fillRect(0, 0, W, H);
  c.save(); c.translate(W / 2, 430); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2 + t * 0.12; c.fillStyle = i % 2 ? '#ffcf3a' : '#ff8a2a'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 900, a, a + Math.PI / 24); c.fill(); } c.restore();
  halftone(c, 0, 0, W, H, 'rgba(160,30,20,0.55)', 12, 4, [0, 1]);
  // laddus flying round
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + t * 0.6, r = 190 + (i % 3) * 30; laddu(c, W / 2 + Math.cos(a) * r, 400 + Math.sin(a) * r * 0.75, 15 + (i % 2) * 5); }
  dude(c, W / 2, 1030 + Math.sin(t * 4) * 4, 2.6, CAST.lalloo, { t, expr: 'angry', pose: 'point', look: [0, -0.2], talk: 0.5 + 0.5 * Math.sin(t * 26) });
  c.save(); c.translate(W / 2, 260); const br = 1 + 0.025 * Math.sin(t * 5); c.rotate(-0.06); c.scale(br, br);
  ctext(c, 'लड्डू चोर!', 0, 0, 86, YEL, { olw: 0.2, shadow: '#7a1010' });
  c.restore();
  caption(c, 92, 352, '9 लड्डू गायब... चोर कौन?', 26, 1, { rot: 0.02, bg: '#ffffff' });
}

// ---------------------------------------------------------------- the end screen: A/B/C buttons
function face(c, t, cx, cy, r, who, k, hot, o = {}) {
  if (k <= 0) return; const s = ease.back(clamp(k)) * (1 + hot * 0.08);
  c.save(); c.translate(cx, cy); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  glow(c, 0, 0, r * 1.9, GOLD, 0.25 + hot * 0.55);
  circ(c, 0, 0, r + 5); c.fillStyle = INK; c.fill(); circ(c, 0, 0, r); c.fillStyle = hot > 0.3 ? '#fff3c0' : CREAM; c.fill();
  c.save(); circ(c, 0, 0, r); c.clip(); dude(c, 0, r * 2.15, r / 50, CAST[who], { t, expr: o.expr || 'nervous', crumbs: o.crumbs, look: [0, 0.2] }); c.restore();
  c.lineWidth = 5; c.strokeStyle = INK; circ(c, 0, 0, r); c.stroke();
  circ(c, -r * 0.72, -r * 0.72, 22); c.fillStyle = RED; c.fill(); c.lineWidth = 3.5; c.stroke();
  ctext(c, o.letter, -r * 0.72, -r * 0.72 + 1, 26, '#fff', { olw: 0.12, shadow: false });
  c.restore();
}
function endScreen(c, t) {
  const k = seg(t, 14.25, 14.6); if (k <= 0) return;
  c.save(); c.globalAlpha = 0.82 * k; c.fillStyle = '#14102a'; c.fillRect(0, 0, W, H); c.restore();
  halftone(c, 0, 0, W, H, 'rgba(255,217,59,0.12)', 12, 3.5, [0, 1], k);
  const tk = seg(t, 14.35, 14.7);
  if (tk > 0) { c.save(); c.translate(W / 2, 200); const s = ease.back(tk); c.scale(s, s); c.rotate(-0.04); ctext(c, 'शक किस पर?', 0, 0, 62, YEL, { olw: 0.2, shadow: RED }); c.restore(); }
  const who = ['bunty', 'pappu', 'dinky'], nm = ['बंटी', 'पप्पू', 'डिंकी'], L = ['A', 'B', 'C'];
  const cyc = t > 16.3 ? Math.floor((t - 16.3) / 0.75) % 3 : -1;
  who.forEach((w2, i) => {
    const a = 14.7 + i * 0.3, x = 102 + i * 168, hot = cyc === i ? 1 - seg(t, 16.3 + Math.floor((t - 16.3) / 0.75) * 0.75 + 0.55, 16.3 + Math.floor((t - 16.3) / 0.75) * 0.75 + 0.75) : 0;
    face(c, t, x, 440 + (cyc === i ? -8 : 0), 66, w2, seg(t, a, a + 0.3), hot, { letter: L[i], crumbs: false, expr: ['nervous', 'worry', 'smug'][i] });
    const nk = seg(t, a + 0.15, a + 0.4); if (nk > 0) { c.save(); c.globalAlpha = nk; ctext(c, nm[i], x, 538, 28, '#fff', { olw: 0.18 }); c.restore(); }
  });
  const ck = seg(t, 15.8, 16.1);
  if (ck > 0) {
    c.save(); c.translate(W / 2, 680); const s = ease.back(ck); c.scale(s, s);
    rr(c, -232, -46, 464, 92, 22); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 5; c.strokeStyle = INK; c.stroke();
    poly(c, [[-40, 44], [-14, 44], [-50, 78]]); c.fillStyle = '#fff'; c.fill(); c.stroke(); rr(c, -60, 30, 60, 16, 2); c.fill();
    ctext(c, 'A, B या C कमेंट करो!', 0, 2, 38, RED, { olw: 0.12, shadow: false });
    c.restore();
  }
  const ak = seg(t, 16.2, 16.5); if (ak > 0) { const y = 800 + Math.abs(Math.sin(t * 5)) * 14; c.save(); c.globalAlpha = ak; c.translate(W / 2, y); poly(c, [[-26, 0], [26, 0], [0, 34]]); c.fillStyle = YEL; c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); c.fillRect(-10, -30, 20, 32); c.strokeRect(-10, -30, 20, 32); c.restore(); }
  stamp(c, 410, 880, 'सुराग़ फ़ोटो में है', seg(t, 17.0, 17.3), { size: 22, rot: -0.08, col: '#ff6b6b' });
}

// ---------------------------------------------------------------- the frame
function draw(c, t) {
  // the page (drawn under everything; the splash covers it at the start and at the loop)
  const cm = camAt(t), [sx, sy] = shake(t);
  c.save(); c.translate(W / 2 + sx, H / 2 + sy); c.scale(cm.z, cm.z); c.translate(-cm.x, -cm.y);
  c.fillStyle = CREAM; c.fillRect(-200, -200, W + 400, H + 400); halftone(c, -40, -40, W + 80, H + 80, 'rgba(200,170,120,0.35)', 14, 2.4, [1, 1]);
  if (t > 1.3 && t < 9) for (const p of Object.values(P)) if (t < p.at) { c.save(); c.globalAlpha = 0.5 * seg(t, 1.3, 1.6); c.setLineDash([12, 9]); c.lineWidth = 3; c.strokeStyle = '#b89a6a'; c.strokeRect(p.x, p.y, p.w, p.h); c.setLineDash([]); ctext(c, '?', p.x + p.w / 2, p.y + p.h / 2, 60, '#e8d6b0', { shadow: false, ol: '#b89a6a', olw: 0.08 }); c.restore(); }
  panel(c, t, P.p1, p1); panel(c, t, P.p2, p2); panel(c, t, P.p4, p4); panel(c, t, P.p3, p3);
  // while zoomed into the photo: a magnifier ring drifting to the clue
  const mz = seg(t, 12.6, 13.2) * (1 - seg(t, 13.85, 14.05));
  if (mz > 0) { c.save(); c.globalAlpha = mz; c.lineWidth = 3; c.strokeStyle = GOLD; c.beginPath(); c.arc(P.p3.x + 52, P.p3.y + 180, 20 + Math.sin(t * 8) * 1.5, 0, Math.PI * 2); c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(P.p3.x + 66, P.p3.y + 194); c.lineTo(P.p3.x + 80, P.p3.y + 208); c.stroke(); c.restore(); }
  c.restore();
  // whip blur streaks on the big camera moves
  const wp = Math.max(seg(t, 9.75, 10.1) * (1 - seg(t, 10.1, 10.55)), seg(t, 13.85, 14.05) * (1 - seg(t, 14.05, 14.3)));
  if (wp > 0) { c.save(); c.globalAlpha = wp * 0.55; c.strokeStyle = '#ffffff'; const r = rng(7); for (let i = 0; i < 26; i++) { const y = r() * H, x = r() * W; c.lineWidth = 1 + r() * 3; c.beginPath(); c.moveTo(x - 140, y); c.lineTo(x + 140, y); c.stroke(); } c.restore(); }
  // overlay captions while zoomed into the photo
  const zk = seg(t, 10.9, 11.15) * (1 - seg(t, 13.85, 14.0));
  if (zk > 0) { caption(c, 40, 130, 'फ़ोटो में ध्यान से देखो...', 28, zk, { rot: -0.015 }); }
  const ck = seg(t, 12.7, 12.95) * (1 - seg(t, 13.85, 14.0));
  if (ck > 0) burst(c, 400, 820, 'सुराग़?', 40, ck, { rot: 0.1, seed: 12, wob: t });
  endScreen(c, t);
  // the splash: frame 1, out at 1.25..1.55; back in for the loop at 19.45..20
  const sk = 1 - seg(t, 1.25, 1.55) + E2(t, 19.6, 19.98);
  if (sk > 0.001) {
    c.save(); const out = seg(t, 1.25, 1.55); c.globalAlpha = clamp(sk);
    if (t < 5) { c.translate(W / 2, H / 2); c.scale(1 + out * 0.6, 1 + out * 0.6); c.translate(-W / 2, -H / 2); }
    splash(c, t); c.restore();
  }
  pill(c);
}

const story = {
  ...BASE,
  slug: 'demo-2-comic', bg: CREAM, endCard: false, handle: false, title: '', overlay: null,
  vignette: 0.25, grain: 0.03, grade: null, cover: 9.5, coverPlain: true,
  music: { root: 45, scale: 'minor', prog: [0, 5, 3, 4], chord: 2.5, level: 0.05, bells: true, pulse: true, warmth: 1200, duck: 0.45, attack: 0.3 },
  ambience: tl => [{ type: 'room', from: 0, to: tl.total, gain: 0.08 }],
  shots: [{
    id: 'd', min: 20, lead: 0, tail: 0, noSubs: true,
    sfx: [
      [0.02, 'impact', { gain: 0.5 }], [0.05, 'slap', { gain: 0.6 }],
      [1.25, 'whoosh', { dur: 0.4, gain: 0.35 }], [1.5, 'slap', { gain: 0.8 }], [1.75, 'tick', { n: 12, gap: 0.07, gain: 0.18 }], [1.8, 'paper', { gain: 0.25 }], [2.65, 'pop', { f: 500, gain: 0.3 }],
      [3.3, 'slap', { gain: 0.8 }], [3.4, 'whisper', { dur: 1.2, gain: 0.07 }], [3.9, 'tick', { n: 9, gap: 0.12, gain: 0.2 }], [3.65, 'heartbeat', { n: 2, gap: 0.6, gain: 0.45 }],
      [5.2, 'slap', { gain: 0.8 }], [5.4, 'camera', { gain: 0.6 }], [5.42, 'sparkle', { gain: 0.6 }],
      [7.0, 'slap', { gain: 0.8 }], [7.9, 'impact', { gain: 0.8 }], [7.92, 'thud', { gain: 0.6 }], [8.15, 'pop', { f: 280, gain: 0.35 }],
      [9.6, 'riser', { dur: 1.0, gain: 0.18 }], [9.8, 'whoosh', { dur: 0.6, gain: 0.35 }], [10.2, 'chime', { gain: 0.6 }],
      [11.15, 'pop', { f: 350 }], [11.55, 'pop', { f: 420 }], [11.95, 'pop', { f: 500 }], [12.6, 'heartbeat', { n: 2, gap: 0.55, gain: 0.6 }], [12.72, 'hit', { gain: 0.4 }],
      [13.85, 'whoosh', { dur: 0.45, gain: 0.4 }], [14.3, 'stinger', { gain: 0.8 }],
      [14.7, 'pop', { f: 330 }], [15.0, 'pop', { f: 400 }], [15.3, 'pop', { f: 480 }], [15.8, 'slap', { gain: 0.7 }], [16.2, 'notif', {}],
      [16.3, 'tick', { n: 4, gap: 0.75, gain: 0.25 }], [17.0, 'thud', { gain: 0.4 }], [18.55, 'tick', { n: 2, gap: 0.75, gain: 0.25 }],
      [19.55, "whoosh", { dur: 0.4, gain: 0.3 }],
    ],
    draw,
  }],
};
export default story;
