// DEMO 1/5: "सुराग़ ढूँढो" (spot the clue). A 20 s story-riddle animation demo: no voice, on-screen Hindi only.
// The haar is stolen from Bhabhi's room. The scene FREEZES (grey), a magnifying glass sweeps it (full colour + 2.2x
// under the lens) past decoys while a 10-second ring counts down, then follows the muddy footprints from the window to
// Pappu's shoes. Colour returns, the camera punches in on Pappu, his smile drops: "चोर: पप्पू?" + a comment ask.
// Make it:  node make.mjs --reel=demo1
import { W, H, clamp, lerp, seg, ease, rng, lin, rad, rr, ell, circ, glow, cel, S, BASE } from '../paw.mjs';
import { FONT } from '../engine.mjs';
import { CAST, dude, htag, stamp, EN, NAV, GOLD, RED } from '../castkit.mjs';

const E2 = (t, a, b, f = ease.inOut) => f(seg(t, a, b));
function txt(c, s, x, y, size, col = '#fff', o = {}) {
  c.save(); c.font = `${o.w || 900} ${size}px ${o.en ? EN : FONT}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
  c.lineJoin = 'round'; if (o.ol !== false) { c.lineWidth = size * (o.olw || 0.22); c.strokeStyle = o.ol || '#1a1222'; c.strokeText(s, x, y); }
  c.fillStyle = col; c.fillText(s, x, y); c.restore();
}

// ---------------------------------------------------------------- timing (seconds)
const FREEZE = 1.3, UNFREEZE = 16.0, PUNCH = 16.3, CD0 = 1.6, CD1 = 11.6;
// the lens path, in world coordinates: [time, x, y]
const LENS = [
  [1.6, 640, 1080], [2.4, 168, 330], [3.6, 174, 336],          // the curtain (decoy)
  [4.6, 265, 522], [6.2, 268, 520],                           // the empty box (decoy)
  [7.4, 264, 772], [8.8, 260, 776],                           // Bunty's sweaty face (decoy)
  [9.8, 445, 420], [11.4, 440, 428],                          // the almirah (decoy)
  [12.4, 118, 656],                                           // the first muddy print, under the window
];
const DECOYS = [[3.4, 'पर्दा?'], [6.0, 'डिब्बा?'], [8.6, 'पसीना?'], [11.2, 'अलमारी?']];
// the footprints: a curve from under the window to Pappu's shoes
const FPP = [[112, 652], [205, 664], [300, 684], [362, 734], [394, 792], [420, 850]];
const FPL = FPP.slice(1).map((p, i) => Math.hypot(p[0] - FPP[i][0], p[1] - FPP[i][1])), FPT = FPL.reduce((a, b) => a + b, 0);
const FP = u => { let d = clamp(u) * FPT, i = 0; while (i < FPL.length - 1 && d > FPL[i]) { d -= FPL[i]; i++; } const k = clamp(d / FPL[i]); return [lerp(FPP[i][0], FPP[i + 1][0], k), lerp(FPP[i][1], FPP[i + 1][1], k)]; };
const FOLLOW0 = 12.6, FOLLOW1 = 14.6;
const PAPPU = { x: 452, y: 862, s: 1.45 };

function lensAt(t) {
  if (t >= FOLLOW0) { const u = E2(t, FOLLOW0, FOLLOW1); const p = FP(lerp(0.02, 1, u)); return t > FOLLOW1 ? [lerp(p[0], 452, E2(t, FOLLOW1, FOLLOW1 + 0.4)), lerp(p[1], 852, E2(t, FOLLOW1, FOLLOW1 + 0.4))] : p; }
  let i = 0; while (i + 1 < LENS.length && t >= LENS[i + 1][0]) i++;
  if (i + 1 >= LENS.length) return [LENS[i][1], LENS[i][2]];
  const [ta, xa, ya] = LENS[i], [tb, xb, yb] = LENS[i + 1], k = E2(t, ta, tb);
  return [lerp(xa, xb, k), lerp(ya, yb, k)];
}

// ---------------------------------------------------------------- the camera
function camAt(t) {
  let cm;
  if (t < FREEZE) { const k = E2(t, 0, FREEZE, ease.out); cm = { x: 270, y: 520, z: lerp(1.0, 1.07, k) }; }
  else if (t < 12) cm = { x: 270, y: 520, z: 1.07 + 0.006 * Math.sin(t * 0.7) };
  else if (t < UNFREEZE) { const k = E2(t, 12, UNFREEZE); cm = { x: lerp(270, 300, k), y: lerp(520, 580, k), z: lerp(1.07, 1.12, k) }; }
  else { const k = ease.back(clamp((t - UNFREEZE) / 0.45)); cm = { x: lerp(300, 422, k), y: lerp(580, 724, k), z: lerp(1.12, 1.72, k) }; cm.z += 0.02 * (t - UNFREEZE) / 4; }
  // the loop: back to the frame-1 camera in the last 0.45 s
  const lp = E2(t, 19.55, 20); if (lp > 0) cm = { x: lerp(cm.x, 270, lp), y: lerp(cm.y, 520, lp), z: lerp(cm.z, 1.0, lp) };
  // screen shake: decaying kicks
  let sx = 0, sy = 0;
  for (const [a, amp] of [[0.12, 7], [FREEZE, 5], [CD1, 4], [PUNCH, 9], [16.85, 6]]) {
    if (t < a) continue; const d = Math.exp(-(t - a) * 9) * amp; sx += Math.sin(t * 91 + a * 7) * d; sy += Math.cos(t * 77 + a * 3) * d;
  }
  return { ...cm, sx, sy };
}
const toScreen = (cm, x, y) => [(x - cm.x) * cm.z + W / 2 + cm.sx, (y - cm.y) * cm.z + H / 2 + cm.sy];

// ---------------------------------------------------------------- the room (world coordinates = frame-1 screen)
const WALL = '#e7bf98', FLOOR_Y = 640;
function windowCurtain(c, t) {
  // the night outside
  cel(c, () => rr(c, 28, 168, 168, 222, 6), '#7a4424', '#552c14', [2, 0], 3);
  c.fillStyle = lin(c, 0, 178, 0, 380, [[0, '#0f1736'], [1, '#2a3a6a']]); c.fillRect(40, 180, 144, 198);
  circ(c, 150, 214, 13); c.fillStyle = '#fff3c8'; c.fill(); glow(c, 150, 214, 50, '#fff3c8', 0.35);
  c.fillStyle = '#1a2448'; c.beginPath(); c.moveTo(40, 378); c.lineTo(70, 330); c.lineTo(104, 352); c.lineTo(140, 318); c.lineTo(184, 350); c.lineTo(184, 378); c.closePath(); c.fill();
  c.strokeStyle = '#552c14'; c.lineWidth = 4; c.beginPath(); c.moveTo(112, 180); c.lineTo(112, 378); c.stroke();
  // the open half: a flapping curtain (maroon, wind-blown)
  for (const side of [0, 1]) {
    const x0 = side ? 150 : 34, w = 46, fl = Math.sin(t * 5.2 + side) * 0.5 + 0.5;
    c.save(); c.beginPath(); c.moveTo(x0, 164);
    for (let y = 164; y <= 392; y += 12) { const u = (y - 164) / 228; c.lineTo(x0 + (side ? 1 : -1) * 0 + Math.sin(y * 0.05 + t * 6 + side * 2) * 6 * u + (side ? 30 : -6) * u * fl, y); }
    for (let y = 392; y >= 164; y -= 12) { const u = (y - 164) / 228; c.lineTo(x0 + w + Math.sin(y * 0.05 + t * 6 + 1 + side * 2) * 7 * u + (side ? 34 : -4) * u * fl, y); }
    c.closePath(); c.fillStyle = '#9c2a3c'; c.fill(); c.lineWidth = 2.6; c.strokeStyle = '#1a1222'; c.stroke();
    c.strokeStyle = 'rgba(60,8,20,0.35)'; c.lineWidth = 2; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x0 + k * 11, 170); c.lineTo(x0 + k * 11 + (side ? 26 : -4) * fl, 386); c.stroke(); }
    c.restore();
  }
  cel(c, () => rr(c, 20, 158, 184, 12, 4), '#8a5a2a', '#6a4018', [0, 2], 2.4);   // the curtain rod
  // the sill with a mud smear
  cel(c, () => rr(c, 22, 386, 180, 14, 3), '#8a5232', '#663818', [0, 2], 2.6);
  c.fillStyle = '#5a3a1e'; ell(c, 98, 392, 16, 4); c.fill(); ell(c, 118, 395, 7, 3); c.fill();
}
function almirah(c, t) {
  cel(c, () => rr(c, 368, 226, 150, 414, 6), '#8a97a5', '#6a7686', [-4, 0], 3);
  c.fillStyle = '#20232c'; c.fillRect(380, 240, 126, 388);
  // shelves + folded saris + an empty velvet tray
  c.fillStyle = '#5a5f6e'; for (const y of [330, 430, 530]) c.fillRect(380, y, 126, 6);
  const SARI = ['#d84a6a', '#f2a33a', '#3a8a6a', '#7a4aa8', '#e8c040', '#2f6aa8'];
  for (let i = 0; i < 6; i++) { cel(c, () => rr(c, 386 + (i % 3) * 40, 296 - (i > 2 ? 16 : 0) + (i > 2 ? 0 : 18) - 0, 36, 14, 3), SARI[i], S(SARI[i], 0.25), [0, 2], 1.6); }
  cel(c, () => rr(c, 396, 410, 96, 18, 3), '#5a0e1c', '#3a0810', [0, 2], 2);
  c.strokeStyle = 'rgba(247,201,59,0.4)'; c.setLineDash([4, 4]); c.lineWidth = 2; c.beginPath(); c.arc(444, 412, 22, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); c.setLineDash([]);
  for (let i = 0; i < 4; i++) cel(c, () => rr(c, 392 + i * 28, 508, 22, 20, 3), ['#c8b89a', '#9aa8b8', '#d8a0a0', '#b0c8a0'][i], '#8a8078', [0, 1], 1.6);
  // the open door (swung towards us, on the left)
  cel(c, () => { c.beginPath(); c.moveTo(368, 226); c.lineTo(318, 206); c.lineTo(318, 660); c.lineTo(368, 640); c.closePath(); }, '#97a4b2', '#77849a', [2, 0], 3);
  cel(c, () => rr(c, 326, 420, 8, 34, 3), '#d8dee6', '#a8b0ba', [0, 1], 1.6);
}
function table(c, t) {
  cel(c, () => rr(c, 196, 532, 144, 16, 4), '#8a5a32', '#6a4020', [0, 3], 2.6);
  for (const x of [206, 322]) cel(c, () => rr(c, x, 546, 10, 96, 2), '#7a4a26', '#5a3418', [0, 0], 2.2);
  // the jewellery box, open and empty (the haar's shape left in the velvet)
  cel(c, () => rr(c, 226, 504, 84, 30, 4), '#c62848', '#9a1832', [0, 3], 2.6);
  cel(c, () => { c.beginPath(); c.moveTo(226, 506); c.lineTo(310, 506); c.lineTo(302, 470); c.lineTo(234, 470); c.closePath(); }, '#d23a5a', '#a82440', [0, 0], 2.6);
  c.fillStyle = '#5a0e1c'; rr(c, 232, 509, 72, 18, 3); c.fill();
  c.strokeStyle = 'rgba(247,201,59,0.55)'; c.setLineDash([3, 3]); c.lineWidth = 1.8; c.beginPath(); c.arc(268, 507, 16, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); c.setLineDash([]);
  c.fillStyle = GOLD; rr(c, 262, 527, 12, 6, 2); c.fill();
}
function footprints(c) {
  for (let i = 0; i < 12; i++) {
    const u = 0.02 + i / 11 * 0.94, [x, y] = FP(u), [x2, y2] = FP(Math.min(1, u + 0.02)), a = Math.atan2(y2 - y, x2 - x);
    const s = lerp(1.0, 1.4, (y - 650) / 200), side = i % 2 ? 1 : -1;
    c.save(); c.translate(x + Math.cos(a + Math.PI / 2) * 7 * side * s, y + Math.sin(a + Math.PI / 2) * 7 * side * s); c.rotate(a);
    c.fillStyle = 'rgba(58,34,14,0.92)'; ell(c, 2, 0, 9 * s, 4.8 * s); c.fill(); ell(c, -8 * s, 0, 4.4 * s, 4 * s); c.fill(); c.strokeStyle = 'rgba(120,80,40,0.6)'; c.lineWidth = 1.2; ell(c, 2, 0, 9 * s, 4.8 * s); c.stroke();
    c.fillStyle = 'rgba(50,30,12,0.5)'; for (let k = 0; k < 3; k++) { circ(c, (-2 + k * 4) * s, (k - 1) * 1.5 * s, 1.1 * s); c.fill(); }
    c.restore();
  }
}
function room(c, t) {
  // the wall: a soft damask pattern
  c.fillStyle = WALL; c.fillRect(-200, -200, W + 400, FLOOR_Y + 200);
  c.fillStyle = 'rgba(160,90,60,0.08)';
  for (let y = 40; y < FLOOR_Y; y += 70) for (let x = (y / 70 % 2) * 35; x < W; x += 70) { c.save(); c.translate(x, y); c.rotate(Math.PI / 4); c.fillRect(-9, -9, 18, 18); c.restore(); }
  glow(c, 270, 120, 320, '#fff0c8', 0.35);
  // the wedding photo
  cel(c, () => rr(c, 222, 186, 92, 108, 4), '#b8862e', '#8a6420', [0, 2], 3);
  c.fillStyle = '#f6e6c8'; c.fillRect(232, 196, 72, 88);
  c.fillStyle = '#c62848'; ell(c, 256, 268, 14, 18); c.fill(); c.fillStyle = '#f4ecd8'; ell(c, 280, 268, 13, 18); c.fill();
  c.fillStyle = '#c98c62'; circ(c, 256, 240, 8); c.fill(); circ(c, 280, 240, 8); c.fill();
  c.strokeStyle = '#7a4a26'; c.lineWidth = 2; c.beginPath(); c.moveTo(268, 186); c.lineTo(268, 160); c.stroke(); circ(c, 268, 158, 3); c.fillStyle = '#555'; c.fill();
  // the skirting + the floor
  c.fillStyle = '#9a6a48'; c.fillRect(-200, FLOOR_Y - 14, W + 400, 14);
  c.fillStyle = lin(c, 0, FLOOR_Y, 0, H, [[0, '#a8805a'], [1, '#8a6040']]); c.fillRect(-200, FLOOR_Y, W + 400, H - FLOOR_Y + 200);
  c.strokeStyle = 'rgba(70,40,20,0.22)'; c.lineWidth = 2;
  for (let y = FLOOR_Y + 30; y < H + 100; y += 40) { c.beginPath(); c.moveTo(-200, y); c.lineTo(W + 200, y); c.stroke(); }
  for (let i = -6; i < 14; i++) { c.beginPath(); c.moveTo(270 + i * 60, FLOOR_Y); c.lineTo(270 + i * 120, H + 100); c.stroke(); }
  // a rug
  c.save(); c.globalAlpha = 0.9; ell(c, 280, 930, 230, 50); c.fillStyle = '#b8483a'; c.fill(); ell(c, 280, 930, 200, 38); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke(); c.restore();
}
function scene(c, t, o = {}) {
  room(c, t); windowCurtain(c, t); almirah(c, t); table(c, t); footprints(c);
  // the people (back to front): Pappu, Bhabhi, Bunty
  const pr = o.react || 0, hop = Math.sin(clamp(pr * 1.6) * Math.PI) * 10;
  dude(c, PAPPU.x, PAPPU.y - hop, PAPPU.s, CAST.pappu, { t, pose: pr > 0 ? 'shrug' : 'fold', expr: pr > 0 ? 'nervous' : 'smile', look: pr > 0 ? [-0.7, 0.1] : [-0.3, 0], seed: 3 });
  dude(c, 88, 905, 1.45, CAST.bhabhi, { t, pose: 'face', expr: 'scream', seed: 1 });
  dude(c, 262, 918, 1.42, CAST.bunty, { t, pose: 'stand', expr: 'nervous', look: [0.4, 0], seed: 2 });
  if (pr > 0) {   // extra sweat drops flying off Pappu
    const [hx, hy] = [PAPPU.x, PAPPU.y - 100 * PAPPU.s];
    for (let i = 0; i < 3; i++) { const k = clamp(pr * 2 - i * 0.25); if (k <= 0 || k >= 1) continue; const sd = i % 2 ? 1 : -1, d = 0;
      c.save(); c.globalAlpha = 1 - k; c.fillStyle = '#9fd8ff'; c.strokeStyle = '#1a1222'; c.lineWidth = 1.6; const x = hx + sd * (48 + k * 46) + d, y = hy - 40 + i * 8 - Math.sin(k * Math.PI) * 26 + k * k * 30;
      c.beginPath(); c.moveTo(x, y - 9); c.quadraticCurveTo(x + 6, y, x, y + 4); c.quadraticCurveTo(x - 6, y, x, y - 9); c.fill(); c.stroke(); c.restore(); }
  }
}
function world(c, t, cm, o) { c.save(); c.translate(W / 2 + cm.sx, H / 2 + cm.sy); c.scale(cm.z, cm.z); c.translate(-cm.x, -cm.y); scene(c, t, o); c.restore(); }

// ---------------------------------------------------------------- the UI
function pill(c) {
  c.save(); c.font = `800 15px ${FONT}`; const s = 'डेमो 1/5 · सुराग़ ढूँढो', w = c.measureText(s).width + 26;
  rr(c, 14, 16, w, 30, 15); c.fillStyle = 'rgba(16,22,48,0.78)'; c.fill(); c.strokeStyle = 'rgba(247,201,59,0.8)'; c.lineWidth = 1.5; c.stroke();
  c.fillStyle = '#fff'; c.textBaseline = 'middle'; c.fillText(s, 27, 32); c.restore();
}
function lensDraw(c, t, cm, o, lx, ly, R, k) {
  if (k <= 0) return;
  const r = R * ease.back(clamp(k)), mag = 2.2;
  // the drop shadow
  c.save(); c.globalAlpha = 0.35 * clamp(k); ell(c, lx + 10, ly + 14, r + 4, r + 4); c.fillStyle = '#000'; c.fill(); c.restore();
  // inside: the scene in colour, magnified about the lens centre
  c.save(); circ(c, lx, ly, r); c.clip();
  c.translate(lx, ly); c.scale(mag, mag); c.translate(-lx, -ly); world(c, t, cm, o);
  c.restore();
  // the glass: glare + rim + handle
  c.save(); c.globalCompositeOperation = 'screen';
  c.fillStyle = rad(c, lx - r * 0.35, ly - r * 0.4, 2, r * 0.9, [[0, 'rgba(255,255,255,0.35)'], [1, 'rgba(255,255,255,0)']]); circ(c, lx, ly, r); c.fill(); c.restore();
  c.save(); c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.arc(lx, ly, r * 0.78, -2.6, -1.9); c.stroke(); c.restore();
  const a = 0.85, hx0 = lx + Math.cos(a) * (r + 6), hy0 = ly + Math.sin(a) * (r + 6), hx1 = lx + Math.cos(a) * (r + 76), hy1 = ly + Math.sin(a) * (r + 76);
  c.save(); c.lineCap = 'round';
  c.strokeStyle = '#1a1222'; c.lineWidth = 22; c.beginPath(); c.moveTo(hx0, hy0); c.lineTo(hx1, hy1); c.stroke();
  c.strokeStyle = '#6a3a1e'; c.lineWidth = 16; c.stroke(); c.strokeStyle = '#8a5230'; c.lineWidth = 6; c.beginPath(); c.moveTo(hx0 + 2, hy0 - 3); c.lineTo(hx1 + 2, hy1 - 3); c.stroke();
  c.restore();
  circ(c, lx, ly, r + 5); c.lineWidth = 15; c.strokeStyle = '#1a1222'; c.stroke();
  circ(c, lx, ly, r + 5); c.lineWidth = 10; c.strokeStyle = '#d9a83a'; c.stroke();
  circ(c, lx, ly, r + 3); c.lineWidth = 3; c.strokeStyle = '#ffe08a'; c.stroke();
}
function countdown(c, t) {
  const k = seg(t, CD0 - 0.2, CD0 + 0.1) * (1 - seg(t, 12.2, 12.6)); if (k <= 0) return;
  const x = 480, y = 150, R = 36, left = clamp((CD1 - t) / (CD1 - CD0)), n = Math.max(0, Math.ceil(CD1 - t - 1e-6)), hot = n <= 3;
  const pulse = hot && t < CD1 ? 1 + 0.12 * Math.max(0, 1 - ((t - CD0) % 1) * 4) : 1;
  c.save(); c.translate(x, y); c.scale(ease.back(clamp(k)) * pulse, ease.back(clamp(k)) * pulse);
  circ(c, 0, 0, R + 6); c.fillStyle = 'rgba(16,22,48,0.88)'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#1a1222'; c.stroke();
  c.lineCap = 'round'; c.lineWidth = 7; c.strokeStyle = 'rgba(255,255,255,0.15)'; circ(c, 0, 0, R - 2); c.stroke();
  c.strokeStyle = hot ? '#ff4a4a' : GOLD; c.beginPath(); c.arc(0, 0, R - 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * left); c.stroke();
  c.font = `900 30px ${EN}`; c.fillStyle = hot ? '#ff6a6a' : '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(n), 0, 2);
  c.restore();
  if (t >= CD1 && t < 12.4) { const q = seg(t, CD1, CD1 + 0.2); htag(c, 420, 214, 'समय ख़त्म!', q, { kind: 'red', size: 20 }); }
}
function banner(c, t, a, b, text, o = {}) {
  const k = seg(t, a, a + 0.25) * (1 - seg(t, b - 0.25, b)); if (k <= 0) return;
  const s = ease.back(clamp(k)), y = o.y || 150;
  c.save(); c.translate(o.x ?? 240, y); c.scale(lerp(1.4, 1, s), s); c.globalAlpha = clamp(k * 2);
  c.font = `900 ${o.size || 34}px ${FONT}`; const w = c.measureText(text).width + (o.pause ? 92 : 50);
  c.rotate(-0.02); rr(c, -w / 2, -34, w, 68, 14); c.fillStyle = o.bg || NAV; c.fill(); c.lineWidth = 4; c.strokeStyle = '#1a1222'; c.stroke();
  rr(c, -w / 2 + 5, -29, w - 10, 58, 10); c.lineWidth = 2; c.strokeStyle = o.rim || GOLD; c.stroke();
  let tx = 0;
  if (o.pause) { const px = -w / 2 + 30; c.fillStyle = '#ff5252'; circ(c, px + 6, 0, 18); c.fill(); c.fillStyle = '#fff'; c.fillRect(px - 1, -9, 5, 18); c.fillRect(px + 8, -9, 5, 18); tx = 22; }
  c.fillStyle = o.col || '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, tx, 3);
  c.restore();
}
function hook(c, t) {   // "हार गायब!": slams in at 0.08, leaves when the freeze banner arrives
  const k = seg(t, 0.06, 0.34), out = seg(t, FREEZE - 0.1, FREEZE + 0.05); if (k <= 0 || out >= 1) return;
  const sq = ease.back(k), stretch = 1 + 0.25 * Math.sin(clamp(k) * Math.PI);
  c.save(); c.translate(270, 150); c.scale(lerp(2.6, 1, sq) * (1 / stretch) * (1 + 0.15 * out), lerp(2.6, 1, sq) * stretch * (1 - out)); c.rotate(-0.04);
  c.globalAlpha = clamp(k * 3) * (1 - out);
  glow(c, 0, 0, 170, '#ff4a4a', 0.35);
  txt(c, 'हार गायब!', 0, 0, 70, '#ffe14a', { olw: 0.24 });
  c.restore();
}
function decoyMarks(c, t, cm) {
  for (const [a, label] of DECOYS) {
    const k = seg(t, a, a + 0.18) * (1 - seg(t, a + 0.55, a + 0.75)); if (k <= 0) continue;
    const [lx, ly] = lensAt(a); const [sx, sy] = toScreen(cm, lx, ly);
    const x = clamp(sx + 96, 70, 470), y = clamp(sy - 96, 230, 900);
    c.save(); c.translate(x, y); c.scale(ease.back(clamp(k)), ease.back(clamp(k))); c.rotate(-0.15);
    c.lineCap = 'round'; c.lineWidth = 14; c.strokeStyle = '#1a1222'; c.beginPath(); c.moveTo(-17, -17); c.lineTo(17, 17); c.moveTo(17, -17); c.lineTo(-17, 17); c.stroke();
    c.lineWidth = 9; c.strokeStyle = '#ff3b3b'; c.stroke(); c.restore();
    htag(c, x, y + 42, label, k, { kind: 'white', size: 18 });
  }
}
function redCircle(c, t, cm) {
  const k = seg(t, 14.7, 15.15); if (k <= 0) return; const out = seg(t, UNFREEZE + 0.1, UNFREEZE + 0.4); if (out >= 1) return;
  const [x, y] = toScreen(cm, PAPPU.x, PAPPU.y - 8);
  c.save(); c.globalAlpha = (1 - out) * ease.out(k); ell(c, x, y, 62 * cm.z, 28 * cm.z); c.clip(); world(c, t < UNFREEZE ? FREEZE : t, cm, {}); c.restore();
  c.save(); c.globalAlpha = 1 - out; c.lineCap = 'round';
  const ang0 = -2.2, ang1 = ang0 + Math.PI * 2.15 * ease.out(k);
  c.beginPath(); for (let a = ang0; a <= ang1; a += 0.05) { const wob = 1 + 0.04 * Math.sin(a * 5); c.lineTo(x + Math.cos(a) * 62 * cm.z * wob, y + Math.sin(a) * 28 * cm.z * wob); }
  c.lineWidth = 9; c.strokeStyle = '#1a1222'; c.stroke(); c.lineWidth = 5.5; c.strokeStyle = '#ff2e2e'; c.stroke();
  c.restore();
  htag(c, 250, 470, ['कीचड़ के जूते!', 'खिड़की से यहाँ तक'], seg(t, 15.0, 15.25) * (1 - out), { kind: 'red', size: 26, rot: -0.03 });
}
function arrowDown(c, x, y, t, k) {
  if (k <= 0) return; const b = Math.sin(t * 8) * 6;
  c.save(); c.translate(x, y + b); c.globalAlpha = clamp(k * 2); c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-10, -22); c.lineTo(10, -22); c.lineTo(10, 0); c.lineTo(22, 0); c.lineTo(0, 22); c.lineTo(-22, 0); c.lineTo(-10, 0); c.closePath();
  c.fillStyle = GOLD; c.fill(); c.lineWidth = 4; c.strokeStyle = '#1a1222'; c.stroke(); c.restore();
}
function finale(c, t) {
  const ks = seg(t, 16.85, 17.15) * (1 - seg(t, 19.4, 19.6));
  if (ks > 0) { glow(c, 270, 230, 200, '#ff3b3b', 0.25 * ks); c.save(); c.globalAlpha = 1; stamp(c, 270, 232, 'चोर: पप्पू?', ks, { size: 46, rot: -0.1, col: '#ff2e2e' }); c.restore(); }
  const kt = seg(t, 17.5, 17.8) * (1 - seg(t, 19.4, 19.6));
  if (kt > 0) {
    c.save(); c.fillStyle = lin(c, 0, 740, 0, H, [[0, 'rgba(8,12,28,0)'], [0.35, 'rgba(8,12,28,0.75)'], [1, 'rgba(8,12,28,0.9)']]); c.globalAlpha = kt; c.fillRect(0, 740, W, H - 740); c.restore();
    const s = ease.back(clamp(kt));
    c.save(); c.translate(270, 812); c.scale(s, s); c.globalAlpha = clamp(kt * 2); txt(c, 'आपने कितने सेकंड में पकड़ा?', 0, 0, 33, '#fff'); c.restore();
    const k2 = seg(t, 18.0, 18.3) * (1 - seg(t, 19.4, 19.6)), s2 = ease.back(clamp(k2));
    if (k2 > 0) { c.save(); c.translate(250, 872); c.scale(s2, s2); c.globalAlpha = clamp(k2 * 2); txt(c, 'कमेंट करो', 0, 0, 40, GOLD); c.restore(); arrowDown(c, 372, 874, t, k2); }
  }
}

// ---------------------------------------------------------------- the frame
function draw(c, t) {
  const cm = camAt(t);
  const tf = t < FREEZE ? t : t < UNFREEZE ? FREEZE : t;          // the world stops while frozen
  const react = clamp((t - PUNCH) / 0.7);
  const o = { react: t > PUNCH && t < 19.78 ? Math.max(react, 0.0001) : 0 };
  // grey while frozen (eases back to colour at the unfreeze)
  const grey = seg(t, FREEZE, FREEZE + 0.12) * (1 - seg(t, UNFREEZE, UNFREEZE + 0.3));
  c.save(); if (grey > 0) c.filter = `grayscale(${(0.85 * grey).toFixed(3)}) brightness(${(1 - 0.18 * grey).toFixed(3)}) contrast(${(1 - 0.1 * grey).toFixed(3)})`;
  world(c, tf, cm, o); c.restore();
  if (grey > 0) { c.save(); c.globalAlpha = 0.18 * grey; c.fillStyle = '#0c1430'; c.fillRect(0, 0, W, H); c.restore(); }
  // the punch-in: speed lines
  const pk = seg(t, PUNCH - 0.05, PUNCH + 0.05) * (1 - seg(t, PUNCH + 0.25, PUNCH + 0.7));
  if (pk > 0) { c.save(); c.globalAlpha = 0.6 * pk; c.strokeStyle = '#fff'; const r = rng(9);
    for (let i = 0; i < 40; i++) { const a = r() * Math.PI * 2, r0 = 190 + r() * 80; c.lineWidth = 1 + r() * 3; c.beginPath(); c.moveTo(270 + Math.cos(a) * r0, 480 + Math.sin(a) * r0 * 1.6); c.lineTo(270 + Math.cos(a) * 700, 480 + Math.sin(a) * 1100); c.stroke(); } c.restore(); }
  // the magnifying glass
  const lk = seg(t, 1.55, 1.95) * (1 - seg(t, FOLLOW1 + 0.35, FOLLOW1 + 0.6));
  if (lk > 0) { const [wx, wy] = lensAt(t), [sx, sy] = toScreen(cm, wx, wy); lensDraw(c, tf, cm, o, sx, sy, 80, lk); }
  // the cards
  hook(c, t);
  banner(c, t, FREEZE, 3.3, 'रुको! सुराग़ ढूँढो', { pause: true, size: 34 });
  banner(c, t, 6.4, 8.6, 'आपको दिखा?', { size: 38, bg: '#b71c5c', rim: '#ffd0e0' });
  if (t > 12.35 && t < 14.6) htag(c, 270, 520, 'ये देखो… पैरों के निशान!', seg(t, 12.4, 12.65) * (1 - seg(t, 14.3, 14.6)), { kind: 'tape', size: 24 });
  decoyMarks(c, t, cm); countdown(c, t); redCircle(c, t, cm); finale(c, t);
  // the freeze: a shutter flash + bars
  const fl = Math.max(seg(t, FREEZE, FREEZE + 0.03) * (1 - seg(t, FREEZE + 0.05, FREEZE + 0.3)), seg(t, UNFREEZE, UNFREEZE + 0.03) * (1 - seg(t, UNFREEZE + 0.05, UNFREEZE + 0.3)) * 0.8);
  const lf = Math.max(0, 1 - Math.abs(t - 19.78) / 0.12) * 0.85;
  if (lf > 0) { c.save(); c.globalAlpha = lf; c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.restore(); }
  if (fl > 0) { c.save(); c.globalAlpha = fl; c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.restore(); }
  const bar = Math.sin(clamp((t - FREEZE) / 0.22) * Math.PI) * 120; if (bar > 0) { c.fillStyle = '#05070b'; c.fillRect(0, 0, W, bar); c.fillRect(0, H - bar, W, bar); }
  if (t > 0.05) pill(c);
}

const story = {
  ...BASE, slug: 'demo-1-suraag', bg: '#e7bf98', endCard: false, handle: false, title: '', overlay: null,
  vignette: 0.25, grain: 0.03, grade: null, cover: 5.2, coverPlain: true,
  music: { root: 45, scale: 'minor', prog: [0, 5, 3, 4], chord: 2.5, level: 0.05, bells: true, pulse: true, warmth: 1200, duck: 0.45, attack: 0.3 },
  ambience: tl => [{ type: 'room', from: 0, to: tl.total, gain: 0.1 }, { type: 'wind', from: 0, to: tl.total, gain: 0.05 }],
  shots: [{ id: 'd', min: 20, lead: 0, tail: 0, noSubs: true, noHandle: true,
    sfx: [
      [0.06, 'impact', { gain: 0.6 }], [0.02, 'whoosh', { dur: 0.3, gain: 0.25 }], [0.1, 'glitch', { gain: 0.6 }],
      [FREEZE, 'camera', { gain: 0.7 }], [FREEZE, 'hit', { gain: 0.45 }], [FREEZE + 0.02, 'whoosh', { dur: 0.25, gain: 0.2, f: 2000, f2: 300 }],
      [CD0, 'tick', { n: 10, gap: 1.0, gain: 0.28 }],
      ...[1.6, 3.7, 6.3, 8.8, 11.6].map(a => [a, 'whoosh', { dur: 0.45, gain: 0.16 }]),
      ...DECOYS.map(([a]) => [a, 'pop', { f: 220, gain: 0.35 }]),
      ...DECOYS.map(([a]) => [a + 0.05, 'thud', { gain: 0.18 }]),
      [6.4, 'swish', { gain: 0.35 }], [6.42, 'pop', { f: 420, gain: 0.3 }],
      [CD1, 'impact', { gain: 0.5 }], [CD1, 'glitch', { gain: 0.5 }],
      [12.4, 'sparkle', { gain: 1 }], [12.4, 'chime', { gain: 0.7 }],
      [FOLLOW0, 'steps', { n: 7, gap: 0.28, gain: 0.25 }],
      [14.7, 'scribble', { n: 6, gain: 0.12 }], [15.0, 'pop', { f: 330, gain: 0.35 }],
      [UNFREEZE, 'camera', { gain: 0.6 }], [UNFREEZE + 0.05, 'riser', { dur: 0.3, gain: 0.2 }],
      [PUNCH, 'hit', { gain: 0.7 }], [PUNCH, 'whoosh', { dur: 0.3, gain: 0.3 }],
      [16.85, 'thud', { gain: 0.8 }], [16.87, 'slap', { gain: 0.5 }],
      [17.5, 'pop', { f: 300, gain: 0.3 }], [18.0, 'notif', { gain: 1 }],
      [19.5, 'whoosh', { dur: 0.5, gain: 0.25, f: 2400, f2: 300 }],
    ],
    draw }],
};
export default story;
