// Psych text-reel #7 "SHE TOOK 2 HOURS TO REPLY" (landscape 16:9, no voiceover: English text cards + bubbles + phone
// chats, light piano + SFX). Script: scripts/psych-text-reels-batch2.md (Reel 7).
// Aarav spirals while Riya's chat says "Seen 6:02 PM" -> the fear is old: at 8 his Papa left with a suitcase ("I'll be
// back soon" took 3 years) -> his pattern with Riya (we need to talk / quiet in the car / "I love you" deflected) ->
// 8:02 PM: thumb on SEND of a breakup draft -> "phone died in the metro, momos?" -> the boy at the window is reflected
// in the dark phone glass -> he tells her the truth. Moral card. Build: node make.mjs --reel=psych7 --watchdog=900
import { W, H, FONT, clamp, lerp, seg, ease, rng, mix, rgba, lin, rad, rr, ell, circ, poly, wrap } from '../engine.mjs';
import { PAL as P, person, joints, handAt, accent, strokeW, texture, walk, phone, chat, avatar } from '../adult.mjs';
import { TF, FLOOR, KID, PAPA, MUMMY, AH, pop, tears, card, bubble, room, STAND, CROSS, KNEEL, SEAT, moralCard, moralSfx, lightMusic, shotList, REEL } from '../textkit.mjs';

// ---------------------------------------------------------------- cast
const RIYA = { skin: '#d9a57e', hair: '#2b1d1d', hairStyle: 'long', top: '#f3e9d2', jacket: '#ef6f5e', pants: '#3a3550', shoes: '#2a2026', browW: 0.034, eyes: '#2a1a14' };
const PAPA_RAIN = { ...PAPA, top: '#8d99ae', jacket: '#3d5566' };
const GHOSTKID = { ...KID, top: '#6d7890', pants: '#46506a', skin: '#8a8f9e', hair: '#3a4050', shoes: '#9aa3b5' };

// ---------------------------------------------------------------- devices
// the clock HUD (top-right, clear of the handle top-left); mins = minutes after 6:00 PM
function hud(c, t, mins, warn = 0) {
  const m = Math.round(mins), hh = 6 + Math.floor(m / 60), mm = ((m % 60) + 60) % 60, txt = `${hh}:${String(mm).padStart(2, '0')} PM`;
  const pulse = warn * (0.5 + 0.5 * Math.sin(t * 7));
  c.save(); c.translate(W - 128, 30);
  rr(c, -6, -16, 120, 32, 16); c.fillStyle = mix('#14213d', '#c24e40', pulse * 0.8); c.globalAlpha = 0.9; c.fill(); c.globalAlpha = 1; c.lineWidth = 2; c.strokeStyle = warn ? rgba(P.coral, 0.6 + pulse * 0.4) : rgba(P.cream, 0.35); c.stroke();
  circ(c, 12, 0, 9); c.strokeStyle = P.creamL; c.lineWidth = 2; c.stroke(); c.beginPath(); c.moveTo(12, 0); c.lineTo(12, -6); c.moveTo(12, 0); c.lineTo(16, 2); c.stroke();
  c.font = `800 16px ${TF}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = P.creamL; c.fillText(txt, 28, 1);
  c.restore();
}
// the phone screen: a chat with Riya. o: { msgs:[{text, side, k, meta}], input, inputK, sendHi, status, dark, size }
function chatScreen(c, sw, sh, t, o = {}) {
  c.fillStyle = lin(c, 0, 0, 0, sh, [[0, '#13203a'], [1, '#0d1628']]); c.fillRect(0, 0, sw, sh);
  // header
  c.fillStyle = '#1c2b4b'; c.fillRect(0, 0, sw, 68);
  avatar(c, 28, 42, 16, 'R', P.coral);
  c.font = `800 17px ${TF}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = P.creamL; c.fillText('Riya ❤️', 52, 36);
  c.font = `600 11px ${TF}`; c.fillStyle = o.status === 'online' ? '#7fe0a0' : 'rgba(243,233,210,0.6)'; c.fillText(o.status || 'last seen recently', 52, 54);
  // messages, stacked from the top
  let y = 82; const size = o.size || 17;
  for (const m of o.msgs || []) { if (m.k <= 0) continue; const h = chat(c, m.side === 'r' ? sw - 12 : 12, y, m.text, { side: m.side, size, max: sw - 70, meta: m.meta, pop: m.k, bg: m.side === 'r' ? P.tealD : '#2a3d63' }); y += h * clamp(m.k * 2) + 10; }
  // input box (grows upward with the text)
  c.font = `700 14px ${TF}`;
  const txt = o.input || '', lines = txt ? wrap(c, txt, sw - 84) : [], bh = Math.max(38, 16 + lines.length * 19), by = sh - 12 - bh;
  rr(c, 8, by, sw - 60, bh, 16); c.fillStyle = '#22314f'; c.fill();
  c.fillStyle = txt ? P.creamL : 'rgba(243,233,210,0.4)'; c.textBaseline = 'top';
  if (!txt) c.fillText('Message', 22, by + 11); else lines.forEach((l, i) => c.fillText(l, 22, by + 9 + i * 19));
  if (o.cursor && Math.floor(t * 2.2) % 2 === 0) { const lw2 = lines.length ? c.measureText(lines[lines.length - 1]).width : 0; c.fillStyle = P.tealL; c.fillRect(23 + lw2, by + 10 + Math.max(0, lines.length - 1) * 19, 2, 16); }
  const sx = sw - 28, sy = sh - 12 - 19;
  if (o.sendHi) { c.fillStyle = rad(c, sx, sy, 4, 34, [[0, rgba(P.coral, 0.6 * o.sendHi)], [1, rgba(P.coral, 0)]]); c.fillRect(sx - 40, sy - 40, 80, 80); }
  circ(c, sx, sy, 18); c.fillStyle = o.sendHi ? mix(P.teal, P.coral, o.sendHi) : P.teal; c.fill();
  poly(c, [[sx - 7, sy - 7], [sx + 9, sy], [sx - 7, sy + 7], [sx - 4, sy]]); c.fillStyle = '#fff'; c.fill();
  if (o.dark) { c.fillStyle = rgba('#05080f', o.dark); c.fillRect(0, 0, sw, sh); }
}
// an Instagram-like profile screen
function profileScreen(c, sw, sh, t) {
  c.fillStyle = '#0d1628'; c.fillRect(0, 0, sw, sh);
  c.font = `800 15px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.creamL; c.fillText('riya.sharma', sw / 2, 30);
  circ(c, sw / 2, 110, 46); c.fillStyle = lin(c, sw / 2 - 46, 64, sw / 2 + 46, 156, [[0, P.amber], [1, P.coral]]); c.fill();
  avatar(c, sw / 2, 110, 40, 'R', P.coralD);
  circ(c, sw / 2 + 32, 142, 9); c.fillStyle = '#3ad16b'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#0d1628'; c.stroke();
  c.font = `800 16px ${TF}`; c.fillStyle = '#7fe0a0'; c.fillText('Active 2m ago', sw / 2, 182 + Math.sin(t * 6) * 1);
  for (let i = 0; i < 6; i++) { const x = 8 + (i % 3) * (sw - 16) / 3, y = 220 + Math.floor(i / 3) * 74; rr(c, x + 2, y, (sw - 16) / 3 - 4, 70, 4); c.fillStyle = [P.tealD, P.amberD, P.navyL, P.coralD, P.grey, P.teal][i]; c.fill(); }
}
// a big thumb coming up from the bottom right towards (x, y); press 0..1
function thumb(c, x, y, k, press = 0) {
  if (k <= 0) return; const ox = x + 110 * (1 - k), oy = y + 180 * (1 - k) + press * 6;
  c.save(); c.translate(ox, oy); c.rotate(-0.5);
  rr(c, -15, -6, 30, 150, 15); c.fillStyle = '#c68a62'; c.fill(); c.lineWidth = 2.6; c.strokeStyle = P.ink; c.stroke();
  rr(c, -10, -2, 20, 22, 8); c.fillStyle = '#e6b392'; c.fill();
  c.restore();
}
// rain streaks inside a clip
function rain(c, x, y, w, h, t, a = 0.4) { const r = rng(7); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.strokeStyle = `rgba(200,215,240,${a})`; c.lineWidth = 1.4; c.beginPath(); for (let i = 0; i < 46; i++) { const xx = x + r() * (w + 40), yy = y + ((r() * h + t * (380 + r() * 200)) % (h + 30)) - 20; c.moveTo(xx, yy); c.lineTo(xx - 5, yy + 16); } c.stroke(); c.restore(); }
// rain drops sliding down a pane (glass)
function drops(c, x, y, w, h, t, a = 0.6) { const r = rng(11); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); for (let i = 0; i < 22; i++) { const xx = x + r() * w, sp = 20 + r() * 50, yy = y + ((r() * h + t * sp) % (h + 20)) - 10, s = 3 + r() * 4; c.globalAlpha = a; ell(c, xx, yy, s * 0.7, s); c.fillStyle = 'rgba(210,225,245,0.55)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 1; c.stroke(); c.globalAlpha = a * 0.4; c.fillRect(xx - 1, yy - 30, 2, 26); } c.restore(); }
// the memory look: cold, desaturated, a soft flicker
function memGrade(c, t, k = 1) {
  if (k <= 0) return;
  c.save(); c.globalCompositeOperation = 'saturation'; c.globalAlpha = 0.6 * k; c.fillStyle = '#808080'; c.fillRect(0, 0, W, H); c.restore();
  c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = k; c.fillStyle = 'rgba(150,170,210,0.55)'; c.fillRect(0, 0, W, H); c.restore();
  c.save(); c.globalAlpha = 0.04 * k * (Math.floor(t * 12) % 2); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.restore();
}
function dim(c, a) { c.fillStyle = rgba('#0b1428', a); c.fillRect(0, 0, W, H); }

// ---------------------------------------------------------------- sets
function bed(c, x0, x1, t) {
  const top = FLOOR - 64;
  c.fillStyle = '#3a2a2a'; c.fillRect(x0 + 8, top + 30, 10, 36); c.fillRect(x1 - 18, top + 30, 10, 36);
  rr(c, x0 - 10, top - 70, 24, 140, 6); c.fillStyle = '#5a3a2e'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();   // headboard
  rr(c, x0, top, x1 - x0, 36, 8); c.fillStyle = '#d9cbb0'; c.fill(); c.stroke();
  rr(c, x0 + 40, top - 4, x1 - x0 - 40, 34, 8); c.fillStyle = '#2a6f78'; c.fill(); c.stroke();   // blanket
  rr(c, x0 + 6, top - 18, 70, 24, 10); c.fillStyle = '#f3e9d2'; c.fill(); c.stroke();   // pillow
}
function bedroom(c, t, o = {}) {
  room(c, W, 'night', t, { winX: 70, frameX: 560 });
  // a warm bedside lamp
  const lx = o.lampX ?? 120;
  rr(c, lx - 30, FLOOR - 92, 60, 92, 4); c.fillStyle = '#5a3a2e'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  poly(c, [[lx - 24, FLOOR - 150], [lx + 24, FLOOR - 150], [lx + 32, FLOOR - 118], [lx - 32, FLOOR - 118]]); c.fillStyle = P.amberL; c.fill(); c.stroke();
  c.fillStyle = '#5a3a2e'; c.fillRect(lx - 3, FLOOR - 118, 6, 26);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, lx, FLOOR - 130, 10, 300, [[0, 'rgba(255,190,110,0.32)'], [1, 'rgba(255,190,110,0)']]); c.fillRect(0, 0, W, H); c.restore();
  if (o.bed !== false) bed(c, o.bedX0 ?? 190, o.bedX1 ?? 560, t);
}
// a window seen from inside; sky 0 day .. 1 night
function winPane(c, x, y, w, h, t, o = {}) {
  const night = o.night ?? 1;
  c.save(); rr(c, x, y, w, h, 6); c.fillStyle = lin(c, 0, y, 0, y + h, [[0, mix('#9fb3c8', '#0b1428', night)], [1, mix('#c4cbd7', '#1c2b4b', night)]]); c.fill(); c.clip();
  // houses opposite
  c.fillStyle = mix('#7d8aa0', '#141d33', night); for (let i = 0; i < 5; i++) c.fillRect(x + i * w / 5 + 4, y + h * 0.55 + (i % 2) * 18, w / 5 - 8, h);
  c.fillStyle = rgba(P.amberL, 0.6 * night); for (let i = 0; i < 5; i++) c.fillRect(x + i * w / 5 + 16, y + h * 0.7 + (i % 2) * 18, 10, 12);
  if (o.rain !== false) rain(c, x, y, w, h, t, 0.45);
  if (o.fog) { c.fillStyle = `rgba(220,230,245,${0.35 * o.fog})`; c.fillRect(x, y, w, h); }
  c.restore();
  if (o.drops !== false) drops(c, x, y, w, h, t, 0.5);
  rr(c, x, y, w, h, 6); c.lineWidth = 8; c.strokeStyle = '#2a3348'; c.stroke();
  c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2); c.lineWidth = 5; c.stroke();
  rr(c, x - 14, y + h, w + 28, 12, 3); c.fillStyle = '#3a4766'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();   // sill
}
// the childhood living room (memory)
function oldRoom(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, FLOOR, [[0, '#46567a'], [1, '#344262']]); c.fillRect(0, 0, W, FLOOR);
  c.fillStyle = lin(c, 0, FLOOR - 32, 0, H, [[0, '#283250'], [1, '#0e1424']]); c.fillRect(0, FLOOR - 32, W, H);
  c.fillStyle = '#1f2740'; c.fillRect(0, FLOOR - 40, W, 8);
  winPane(c, 90, 110, 200, 210, t, { night: 0.75 });
  // the front door (right)
  rr(c, 760, 170, 130, FLOOR - 170, 4); c.fillStyle = '#1c2440'; c.fill(); c.lineWidth = 8; c.strokeStyle = '#26314f'; c.stroke();
}
function cafe(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, FLOOR, [[0, '#f0dcb8'], [1, '#dcc296']]); c.fillRect(0, 0, W, FLOOR);
  c.strokeStyle = 'rgba(140,90,40,0.12)'; c.lineWidth = 2; for (let x = 0; x < W; x += 40) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, FLOOR - 40); c.stroke(); }
  // menu board + hanging lamps
  rr(c, 380, 70, 200, 110, 6); c.fillStyle = '#2a3348'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#8a5a32'; c.stroke();
  c.font = `800 16px ${TF}`; c.textAlign = 'center'; c.fillStyle = P.creamL; c.fillText('MENU', 480, 96); c.font = `600 11px ${TF}`; c.fillStyle = 'rgba(243,233,210,0.7)'; ['COFFEE ..... 120', 'MOMOS ...... 140', 'CAKE ........ 90'].forEach((s, i) => c.fillText(s, 480, 122 + i * 18));
  for (const lx of [200, 760]) { c.strokeStyle = P.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(lx, 0); c.lineTo(lx, 60); c.stroke(); poly(c, [[lx - 22, 82], [lx + 22, 82], [lx + 12, 60], [lx - 12, 60]]); c.fillStyle = P.amber; c.fill(); c.stroke(); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, lx, 90, 5, 220, [[0, 'rgba(255,200,120,0.3)'], [1, 'rgba(255,200,120,0)']]); c.fillRect(0, 0, W, H); c.restore(); }
  c.fillStyle = lin(c, 0, FLOOR - 32, 0, H, [[0, '#a87a4e'], [1, '#7a5230']]); c.fillRect(0, FLOOR - 32, W, H);
}
function cafeTable(c) {
  ell(c, 480, FLOOR - 104, 120, 16); c.fillStyle = '#8a5a32'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  c.fillStyle = '#5a3a22'; c.fillRect(472, FLOOR - 100, 16, 100); ell(c, 480, FLOOR, 46, 7); c.fill();
  for (const [x, col] of [[440, P.creamL], [520, P.tealL]]) { rr(c, x - 12, FLOOR - 132, 24, 26, 4); c.fillStyle = col; c.fill(); c.lineWidth = 2; c.stroke(); }
}
function streetNight(c, t, speed = 0) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0b1428'], [1, '#1c2b4b']]); c.fillRect(0, 0, W, H);
  const r = rng(3); for (let i = 0; i < 14; i++) { const bw = 60 + r() * 50, bh = 120 + r() * 180, x = ((i * 90 - t * speed * 0.4) % (W + 200) + W + 200) % (W + 200) - 100; c.fillStyle = '#16213a'; c.fillRect(x, 400 - bh, bw, bh); c.fillStyle = rgba(P.amberL, 0.5); for (let y = 400 - bh + 14; y < 390; y += 22) for (let k = 0; k < 2; k++) if (r() < 0.55) c.fillRect(x + 10 + k * 26, y, 10, 10); }
  for (let i = 0; i < 6; i++) { const x = ((i * 200 - t * speed) % (W + 200) + W + 200) % (W + 200) - 100; c.fillStyle = '#2a3348'; c.fillRect(x, 220, 6, 200); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, x + 3, 220, 4, 120, [[0, 'rgba(255,200,120,0.45)'], [1, 'rgba(255,200,120,0)']]); c.fillRect(x - 130, 100, 260, 260); c.restore(); }
  c.fillStyle = '#10151f'; c.fillRect(0, 420, W, H);
  c.strokeStyle = 'rgba(243,233,210,0.4)'; c.lineWidth = 4; c.setLineDash([40, 30]); c.lineDashOffset = t * speed; c.beginPath(); c.moveTo(0, 480); c.lineTo(W, 480); c.stroke(); c.setLineDash([]);
}
function carBody(c, x, y, t) {   // a hatchback facing left, (x, y) = middle of the floor line; windows show who is inside
  c.save(); c.translate(x, y + Math.sin(t * 9) * 0.8);
  c.beginPath(); c.moveTo(-250, -10); c.lineTo(-250, -70); c.quadraticCurveTo(-240, -96, -190, -100); c.lineTo(-130, -104); c.lineTo(-80, -175); c.lineTo(150, -178); c.lineTo(220, -110); c.lineTo(250, -100); c.lineTo(254, -10); c.closePath();
  c.fillStyle = '#2a6f78'; c.fill(); c.lineWidth = 3.5; c.strokeStyle = P.ink; c.stroke();
  c.restore();
}
function carWindows(c, x, y, t, draw) {   // windows as a clip; draw() paints the people (in world coords)
  c.save(); c.translate(x, y);
  const win = () => { c.beginPath(); c.moveTo(-118, -108); c.lineTo(-74, -166); c.lineTo(28, -168); c.lineTo(28, -108); c.closePath(); c.moveTo(38, -108); c.lineTo(38, -168); c.lineTo(144, -168); c.lineTo(204, -108); c.closePath(); };
  win(); c.fillStyle = '#16233c'; c.fill();
  c.restore();
  c.save(); c.translate(x, y); win(); c.translate(-x, -y); c.clip(); draw(); c.restore();
  c.save(); c.translate(x, y); win(); c.lineWidth = 3.5; c.strokeStyle = P.ink; c.stroke(); c.fillStyle = 'rgba(160,190,230,0.12)'; c.fill(); c.restore();
}
function wheels(c, x, y, t) { for (const wx of [-170, 170]) { circ(c, x + wx, y - 10, 36); c.fillStyle = '#141a26'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); circ(c, x + wx, y - 10, 16); c.fillStyle = '#8d99ae'; c.fill(); c.save(); c.translate(x + wx, y - 10); c.rotate(-t * 9); c.strokeStyle = '#46506a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-14, 0); c.lineTo(14, 0); c.moveTo(0, -14); c.lineTo(0, 14); c.stroke(); c.restore(); } }
function doorstep(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, FLOOR, [[0, '#1c2742'], [1, '#26314f']]); c.fillRect(0, 0, W, FLOOR);
  c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 2; for (let y = 20; y < FLOOR; y += 26) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  rr(c, 620, 170, 140, FLOOR - 170, 4); c.fillStyle = '#7a4f2c'; c.fill(); c.lineWidth = 8; c.strokeStyle = '#4a2f1a'; c.stroke();
  circ(c, 740, 330, 6); c.fillStyle = P.amber; c.fill();
  rr(c, 790, 190, 24, 40, 6); c.fillStyle = P.amberL; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 802, 210, 6, 300, [[0, 'rgba(255,200,120,0.4)'], [1, 'rgba(255,200,120,0)']]); c.fillRect(0, 0, W, H); c.restore();
  rr(c, 600, FLOOR - 18, 180, 18, 3); c.fillStyle = '#5d6880'; c.fill(); c.stroke();
  c.fillStyle = lin(c, 0, FLOOR - 4, 0, H, [[0, '#2e3a58'], [1, '#141b2e']]); c.fillRect(0, FLOOR, W, H);
}
function cityWindow(c, t) {   // the flat at night, a big window, rain stopped
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1c2742'], [1, '#141d33']]); c.fillRect(0, 0, W, H);
  c.save(); rr(c, 160, 60, 640, 360, 8); c.fillStyle = lin(c, 0, 60, 0, 420, [[0, '#0b1428'], [1, '#2a3d63']]); c.fill(); c.clip();
  const r = rng(21); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.6})`; c.fillRect(160 + r() * 640, 60 + r() * 160, 2, 2); }
  for (let i = 0; i < 16; i++) { const bx = 160 + i * 42, bh = 80 + r() * 170; c.fillStyle = '#16213a'; c.fillRect(bx, 420 - bh, 38, bh); c.fillStyle = rgba(P.amberL, 0.7); for (let y = 420 - bh + 10; y < 410; y += 16) if (r() < 0.6) c.fillRect(bx + 8 + (r() < 0.5 ? 0 : 14), y, 8, 8); }
  c.restore(); rr(c, 160, 60, 640, 360, 8); c.lineWidth = 10; c.strokeStyle = '#2a3348'; c.stroke(); c.beginPath(); c.moveTo(480, 60); c.lineTo(480, 420); c.lineWidth = 6; c.stroke();
  c.fillStyle = '#141b2e'; c.fillRect(0, FLOOR - 30, W, H);
}

// ---------------------------------------------------------------- poses
const BEDSIT = { sit: 21, armF: [1.0, 1.35], armB: [0.5, 1.2] };       // sitting on the bed edge, looking at the phone
const PHONE = { type: 'phone', on: true, rot: -0.2 };
const DRIVE = { sit: 30, armF: [1.3, 0.6], armB: [1.2, 0.6] };

// ---------------------------------------------------------------- phone shot layout (phone on the left, POV)
const PX = 290, PW = 250;      // phone centre x and width (height = 2.05 w)
const Riya1 = 'SORRY!! PHONE DIED IN THE METRO 😅', Riya2 = 'DINNER AT 8:30? I\'M BRINGING YOUR FAV MOMOS 🥟';
const DRAFT = 'it\'s fine. i get it. you don\'t have to explain. bye.';
const typed = (s, k) => s.slice(0, Math.round(s.length * clamp(k)));
const SEND = [PX + PW / 2 - 11 - 28, 270 + PW * 1.025 - 11 - 12 - 19];   // the send button on screen

// ================================================================= the shots
const shots = shotList(), add = shots.add;

// 0 HOOK: "Seen 6:02 PM"
add({ id: 'hook', d: 5.4, tr: 'cut', draw(c, t, S) {
  bedroom(c, t, { lampX: 860, bedX0: 560, bedX1: 920 }); dim(c, 0.45);
  const z = 1 + 0.03 * S.p;
  c.save(); c.translate(PX, 270); c.scale(z, z); c.translate(-PX, -270);
  phone(c, PX, 270, PW, (g, sw, sh) => chatScreen(g, sw, sh, t, { msgs: [{ text: 'free tonight? 🙂', side: 'r', k: 1, meta: 'Seen 6:02 PM' }], status: 'last seen 6:02 PM' }));
  c.restore();
  card(c, 'SHE TOOK 2 HOURS TO *REPLY.*', 690, 200, 38, pop(t, 0, 0.2), { max: 470, hot: P.coral });
  card(c, 'HE HAD ALREADY PLANNED THE *BREAKUP.*', 690, 330, 34, pop(t, 2.2), { max: 470, hot: P.coral });
  hud(c, t, 2);
}, sfx: [[0, 'piano', { notes: [72, 79], gap: 0.25, gain: 0.7 }], [0.3, 'tap', { gain: 0.4 }], [2.2, 'pop', { f: 240, gain: 0.12 }]] });

// 1 SPIRAL A: face-down, type + delete, her profile
add({ id: 'spiralA', d: 5.6, tr: 'fade', trd: 0.4, draw(c, t, S) {
  bedroom(c, t, {});
  const holding = t > 1.2;
  person(c, { x: 330, y: FLOOR, h: AH, flip: 1, t, pose: holding ? BEDSIT : { sit: 21, armF: [0.4, 0.4], armB: [0.2, 0.4], headTilt: 0.1 }, prop: holding ? PHONE : null, face: { expr: t < 4.5 ? 'tired' : 'annoyed', look: [0.6, 0.6] } });
  if (!holding) { rr(c, 420, FLOOR - 76, 26, 12, 3); c.fillStyle = '#0c1222'; c.fill(); }   // phone face-down on the blanket
  // inset phone on the right
  const k = ease.out(pop(t, 1.4, 0.4));
  if (k > 0) {
    c.save(); c.globalAlpha = k; c.translate(0, (1 - k) * 30);
    phone(c, 760, 270, 220, (g, sw, sh) => {
      if (t < 4.2) { const kt = seg(t, 1.7, 2.6), kd = seg(t, 3.0, 3.9); chatScreen(g, sw, sh, t, { msgs: [{ text: 'free tonight? 🙂', side: 'r', k: 1, meta: 'Seen 6:02 PM' }], input: typed('is everything ok?', kt - kd), cursor: true, size: 15 }); }
      else profileScreen(g, sw, sh, t);
    });
    c.restore();
  }
  hud(c, t, lerp(15, 40, seg(t, 0, 5.4)));
}, sfx: [[1.1, 'tap', { gain: 0.4 }], [1.7, 'typing', { n: 11, gap: 0.08, gain: 0.2 }], [3.0, 'tap', { gain: 0.25 }], [3.2, 'tap', { gain: 0.25 }], [3.4, 'tap', { gain: 0.25 }], [3.6, 'tap', { gain: 0.25 }], [4.2, 'notif', { gain: 0.7 }]] });

// 2 SPIRAL B: the thoughts stack up while he paces
add({ id: 'spiralB', d: 6.6, tr: 'fade', trd: 0.35, draw(c, t, S) {
  bedroom(c, t, {});
  const ph = t * 1.1, dir = Math.cos(ph) >= 0 ? 1 : -1, x = 470 + Math.sin(ph) * 150;
  person(c, { x, y: FLOOR, h: AH, flip: dir, t, pose: { ...walk(t * 9, 0.8), armF: [0.9, 1.4] }, prop: PHONE, face: { expr: 'hurt', look: [0.5, 0.3] } });
  const th = [['SHE\'S *BORED* OF ME.', 0.4, 220, 150], ['SHE FOUND SOMEONE *BETTER.*', 2.2, 700, 170], ['I *KNEW* THIS WOULD HAPPEN.', 4.0, 470, 64]];
  for (const [s, t0, bx, by] of th) bubble(c, bx, by, s, pop(t, t0), { thought: true, to: [x, 210], hot: P.coralD, size: 22, max: 360 });
  if (t > 4.0) accent(c, 'sweat', x + 24 * dir, 190, 14, t);
  hud(c, t, lerp(55, 75, seg(t, 0, 6.4)), seg(t, 2, 3));
}, sfx: [[0.3, 'steps', { n: 10, gap: 0.6, gain: 0.15 }], [0.4, 'heartbeat', { n: 8, gap: 0.78, gain: 0.55 }], [0.4, 'pop', { f: 220, gain: 0.1 }], [2.2, 'pop', { f: 200, gain: 0.1 }], [4.0, 'pop', { f: 180, gain: 0.12 }]] });

// 3 THE DRAFT: a breakup text, thumb over SEND; then "this fear is old" as rain runs down the glass
add({ id: 'draft', d: 8.0, tr: 'fade', trd: 0.4, draw(c, t, S) {
  bedroom(c, t, { lampX: 860, bedX0: 560, bedX1: 920 }); dim(c, 0.5);
  const rainK = seg(t, 4.6, 5.6);
  phone(c, PX, 270, PW, (g, sw, sh) => { chatScreen(g, sw, sh, t, { msgs: [{ text: 'free tonight? 🙂', side: 'r', k: 1, meta: 'Seen 6:02 PM' }], input: typed(DRAFT, seg(t, 0.3, 2.8)), cursor: t < 3.0, sendHi: seg(t, 3.0, 3.6) }); if (rainK > 0) { g.save(); g.globalAlpha = rainK; drops(g, 0, 0, sw, sh, t, 0.9); g.fillStyle = `rgba(30,50,90,${0.35 * rainK})`; g.fillRect(0, 0, sw, sh); g.restore(); } });
  thumb(c, SEND[0], SEND[1], ease.out(seg(t, 2.8, 3.6)) * (1 - seg(t, 4.4, 5.0)));
  card(c, 'IT\'S FINE. I GET IT. *BYE.*', 690, 240, 30, pop(t, 0.8) * (1 - seg(t, 4.4, 4.8)), { max: 460, hot: P.coral });
  card(c, 'BUT THIS FEAR IS *OLD.*', 690, 270, 40, pop(t, 5.4), { max: 460, hot: P.amber });
  hud(c, t, 90, seg(t, 3.0, 3.6) * (1 - seg(t, 4.4, 4.9)));
}, sfx: [[0.3, 'typing', { n: 28, gap: 0.085, gain: 0.18 }], [4.6, 'whoosh', { dur: 1.0, gain: 0.2 }]] });

// 4 MEMORY: Papa leaves with a suitcase
add({ id: 'memory', d: 8.0, tr: 'fade', trd: 0.9, draw(c, t, S) {
  oldRoom(c, t);
  // Mummy stays back by the window, arms folded
  person(c, { x: 210, y: FLOOR, h: AH * 0.9, flip: 1, t, style: MUMMY, pose: CROSS, face: { expr: 'sad', look: [0.5, 0.3] } });
  // the boy (turns to the window once Papa is gone)
  const kidTurn = t > 6.4;
  person(c, { x: 470, y: FLOOR, h: 172, flip: kidTurn ? -1 : 1, t, style: KID, pose: t > 1.6 && t < 4.6 ? { armF: [0.2, 0.2], armB: [0, 0.1], headTilt: -0.15 } : STAND, face: { expr: t > 5 ? 'sad' : 'neutral', look: kidTurn ? [0.7, -0.3] : [0.6, -0.5] } });
  // Papa: kneels, hand on the boy's head, then stands and walks out the door
  const leave = seg(t, 4.8, 6.2);
  if (leave < 1) {
    const kneel = t > 1.4 && t < 4.6, walking = t >= 4.8;
    const px = walking ? lerp(590, 830, leave) : 590;
    const pPose = kneel ? { ...KNEEL, armF: [1.3, 0.3], armB: [0.2, 0.4] } : walking ? walk(t * 9, 0.8) : STAND;
    c.save(); c.globalAlpha = 1 - seg(leave, 0.7, 1);
    // the suitcase: on the floor beside him, then carried
    const sx = walking ? px + 34 : 660; rr(c, sx - 26, FLOOR - 70, 52, 66, 6); c.fillStyle = '#5d4a6a'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); rr(c, sx - 10, FLOOR - 80, 20, 12, 4); c.stroke();
    person(c, { x: px, y: FLOOR, h: AH, flip: walking ? 1 : -1, t, style: PAPA_RAIN, pose: pPose, face: { expr: 'sad', talk: t > 2.6 && t < 4.0 ? 1 : 0, look: [-0.3, 0.6] } });
    c.restore();
  }
  memGrade(c, t);
  card(c, '*20 YEARS EARLIER*', W / 2, 60, 34, pop(t, 0.4) * (1 - seg(t, 2.2, 2.6)), { hot: P.amber });
  bubble(c, 660, 130, 'I\'LL BE BACK *SOON*, BETA.', pop(t, 2.6) * (1 - seg(t, 4.6, 5.0)), { to: [610, 260], hot: P.tealD, size: 22 });
}, sfx: [[0.2, 'drone', { dur: 8, gain: 0.03 }], [2.6, 'piano', { notes: [64], gain: 0.4 }], [6.1, 'door', {}]] });

// 5 WAITING: calendar pages fly, day/night, the same window
add({ id: 'waiting', d: 4.4, tr: 'fade', trd: 0.4, draw(c, t, S) {
  c.fillStyle = lin(c, 0, 0, 0, FLOOR, [[0, '#46567a'], [1, '#344262']]); c.fillRect(0, 0, W, FLOOR);
  c.fillStyle = '#283250'; c.fillRect(0, FLOOR - 32, W, H);
  const cyc = (Math.sin(t * 3.2) + 1) / 2;
  winPane(c, 150, 70, 320, 330, t, { night: cyc });
  person(c, { x: 560, y: FLOOR, h: 172, flip: -1, t, style: KID, pose: { armF: [1.5, 0.6], armB: [1.4, 0.6], lean: 0.08 }, face: { expr: 'lonely', look: [0.8, -0.4] } });
  // the calendar
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'], f = t / 0.3, i = Math.floor(f), k = f - i;
  const yr = 1999 + Math.floor(i / 12);
  rr(c, 720, 110, 150, 170, 6); c.fillStyle = '#f3e9d2'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  c.fillStyle = P.coralD; c.fillRect(720, 110, 150, 36);
  c.font = `900 22px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(String(yr), 795, 129);
  c.fillStyle = P.navy; c.font = `900 40px ${TF}`; c.fillText(months[i % 12], 795, 210);
  // a page flying off
  c.save(); c.translate(795 + k * 160, 200 - k * 120 + k * k * 160); c.rotate(k * 2.4); c.globalAlpha = 1 - k; rr(c, -60, -50, 120, 100, 4); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.font = `900 28px ${TF}`; c.fillStyle = P.navy; c.fillText(months[(i + 11) % 12], 0, 4); c.restore();
  memGrade(c, t);
  card(c, 'EVERY EVENING. THE SAME *WINDOW.*', W / 2, 470, 30, pop(t, 0.4), { hot: P.amber });
}, sfx: [[0, 'paper', { n: 30, gain: 0.18 }], [0, 'tick', { n: 9, gap: 0.5, gain: 0.15 }]] });

// 6 THE BIRTHDAY: candles burned down, one empty chair
add({ id: 'birthday', d: 5.0, tr: 'fade', trd: 0.4, draw(c, t, S) {
  oldRoom(c, t);
  // banner
  c.strokeStyle = P.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(300, 90); c.quadraticCurveTo(480, 150, 660, 90); c.stroke();
  'HAPPY BIRTHDAY'.split('').forEach((ch, i) => { const q = i / 13, x = lerp(310, 650, q), y = 92 + Math.sin(q * Math.PI) * 50; if (ch === ' ') return; poly(c, [[x - 12, y], [x + 12, y], [x, y + 26]]); c.fillStyle = [P.coral, P.amber, P.teal][i % 3]; c.fill(); c.stroke(); c.font = `900 10px ${TF}`; c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText(ch, x, y + 9); });
  // the table, the cake, the chairs
  const chair = x => { rr(c, x - 6, FLOOR - 170, 12, 170, 4); c.fillStyle = '#5a3a2e'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); rr(c, x - 30, FLOOR - 76, 60, 10, 3); c.fill(); c.stroke(); };
  chair(640);
  rr(c, 300, FLOOR - 60, 80, 10, 3); c.fillStyle = '#5a3a2e'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); c.fillRect(306, FLOOR - 50, 8, 50); c.fillRect(366, FLOOR - 50, 8, 50);   // his chair
  person(c, { x: 340, y: FLOOR, h: 172, flip: 1, t, style: KID, pose: { sit: 34, armF: [1.2, 0.9], armB: [1.1, 0.9], headTilt: 0.3, headY: 1 }, face: { expr: 'sad', look: [0.4, 0.8] } });
  rr(c, 380, FLOOR - 120, 220, 14, 4); c.fillStyle = '#8a5a32'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); c.fillStyle = '#5a3a22'; c.fillRect(392, FLOOR - 106, 10, 106); c.fillRect(578, FLOOR - 106, 10, 106);
  rr(c, 440, FLOOR - 164, 100, 44, 8); c.fillStyle = '#f8a194'; c.fill(); c.stroke(); c.fillStyle = '#fbf6ea'; c.fillRect(442, FLOOR - 160, 96, 10);
  for (let i = 0; i < 8; i++) { const x = 452 + i * 11; rr(c, x - 2, FLOOR - 172, 4, 8, 1); c.fillStyle = '#fbf6ea'; c.fill(); ell(c, x, FLOOR - 165, 5, 2); c.fillStyle = 'rgba(255,255,255,0.8)'; c.fill(); }   // burned-down stubs + wax
  // a thin wisp of smoke
  for (let i = 0; i < 3; i++) { const k = (t * 0.3 + i / 3) % 1; c.save(); c.globalAlpha = 0.35 * Math.sin(k * Math.PI); c.strokeStyle = '#c4cbd7'; c.lineWidth = 3; c.beginPath(); c.moveTo(490, FLOOR - 175 - k * 60); c.quadraticCurveTo(500, FLOOR - 195 - k * 60, 486, FLOOR - 215 - k * 60); c.stroke(); c.restore(); }
  memGrade(c, t);
  card(c, '"SOON" TOOK *3 YEARS.*', W / 2, 470, 38, pop(t, 1.6), { hot: P.coral });
}, sfx: [[0.4, 'bell', { f: 520, gain: 0.25 }], [1.6, 'piano', { notes: [60, 63], gap: 0.4, gain: 0.5 }]] });

// 7 THE LESSON: a sad face in the fog on the glass
add({ id: 'lesson', d: 5.0, tr: 'fade', trd: 0.4, draw(c, t, S) {
  c.fillStyle = '#344262'; c.fillRect(0, 0, W, H);
  winPane(c, 230, 40, 500, 440, t, { night: 0.85, fog: 1, drops: true });
  // the finger drawing (a sad face) in the fog
  const k = seg(t, 0.3, 2.2), cx = 480, cy = 250;
  const ring = []; for (let i = 0; i <= 30 * clamp(k * 2.2); i++) { const a = i / 30 * Math.PI * 2; ring.push([cx + Math.cos(a) * 70, cy + Math.sin(a) * 70]); }
  c.save(); c.globalCompositeOperation = 'destination-out'; c.restore();
  if (ring.length > 1) strokeW(c, ring, t, 'rgba(20,30,55,0.75)', 8, 0.6, 3);
  if (k > 0.5) { circ(c, cx - 24, cy - 16, 6); c.fillStyle = 'rgba(20,30,55,0.75)'; c.fill(); }
  if (k > 0.6) { circ(c, cx + 24, cy - 16, 6); c.fill(); }
  if (k > 0.75) strokeW(c, [[cx - 30, cy + 34], [cx, cy + 20], [cx + 30, cy + 34]], t, 'rgba(20,30,55,0.75)', 7, 0.6, 5);
  // a small hand
  if (k < 1) { const a = k * Math.PI * 2 * 1.1, hx = k < 0.45 ? cx + Math.cos(a) * 70 : cx + (k - 0.75) * 120, hy = k < 0.45 ? cy + Math.sin(a) * 70 : cy + 26; c.save(); c.translate(hx, hy); rr(c, -9, 0, 18, 70, 8); c.fillStyle = '#9a7a68'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.restore(); }
  memGrade(c, t, 0.8);
  card(c, 'HE WAS 8 WHEN HE LEARNED:', W / 2, 62, 30, pop(t, 1.8));
  card(c, 'PEOPLE YOU LOVE *LEAVE.*', W / 2, 478, 40, pop(t, 2.6), { hot: P.coral });
}, sfx: [[0.3, 'scribble', { n: 16, gain: 0.07 }], [2.6, 'piano', { notes: [57], gain: 0.6 }]] });

// 8 AND NOW: the café, "we need to talk"
add({ id: 'cafe', d: 8.8, tr: 'brush', trd: 0.7, draw(c, t, S) {
  cafe(c, t);
  // two café chairs (back on the side away from the table)
  const chair = (x, s) => { c.fillStyle = '#6a4428'; c.lineWidth = 3; c.strokeStyle = P.ink; rr(c, x - s * 40 - 8, FLOOR - 176, 16, 176, 6); c.fill(); c.stroke(); rr(c, x - 44, FLOOR - 82, 88, 12, 5); c.fill(); c.stroke(); c.fillRect(x + s * 30 - 4, FLOOR - 70, 8, 70); };
  chair(320, 1); chair(640, -1);
  const panic = t > 3.6 && t < 5.4;
  person(c, { x: 320 + (panic ? Math.sin(t * 60) * 1.4 : 0), y: FLOOR, h: AH, flip: 1, t, pose: { sit: 25, armF: [1.2, 0.5], armB: [1.1, 0.5], shrug: panic ? 1 : 0 }, face: { expr: panic ? 'surprised' : t > 5.4 ? 'happy' : 'neutral', look: [0.6, 0] } });
  const tickets = t > 5.4;
  person(c, { x: 640, y: FLOOR, h: AH * 0.95, flip: -1, t, style: RIYA, pose: tickets ? { sit: 25, armF: [2.2, 0.3], armB: [1.1, 0.5] } : { sit: 25, armF: [1.1, 0.5], armB: [1.0, 0.5] }, face: { expr: tickets ? 'happy' : 'neutral', talk: (t > 2.6 && t < 3.6) || (t > 5.4 && t < 6.6) ? 1 : 0, look: [0.4, 0] } });
  cafeTable(c);
  if (tickets) { const [hx, hy] = handAt({ x: 640, y: FLOOR, h: AH * 0.95, flip: -1, pose: { sit: 25, armF: [2.2, 0.3] } }); for (let i = 0; i < 2; i++) { c.save(); c.translate(hx - 6 + i * 14, hy - 22); c.rotate(-0.2 + i * 0.3); rr(c, -24, -12, 48, 24, 3); c.fillStyle = i ? P.amberL : P.coralL; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.font = `900 8px ${TF}`; c.textAlign = 'center'; c.fillStyle = P.navy; c.fillText('ADMIT ONE', 0, 3); c.restore(); } }
  if (panic) { accent(c, 'sweat', 344, 190, 14, t); accent(c, 'pop', 330, 180, 30, t, { col: P.coralL }); }
  if (t > 6.2) accent(c, 'vibe', 410, 330, 12, t, { col: P.coralL });   // his hand is still shaking
  card(c, '*AND NOW, AT 28…*', W / 2, 478, 34, pop(t, 0.3) * (1 - seg(t, 2.0, 2.4)), { hot: P.amber });
  bubble(c, 730, 120, 'AARAV… WE NEED TO *TALK.*', pop(t, 2.6), { to: [650, 205], hot: P.coralD, size: 22, alpha: 1 - seg(t, 5.0, 5.4) });
  bubble(c, 730, 120, '…ABOUT WHICH *MOVIE* TONIGHT 😂', pop(t, 5.4), { to: [650, 205], hot: P.tealD, size: 22 });
}, sfx: [[0, 'whoosh', { dur: 0.7, gain: 0.3 }], [3.6, 'heartbeat', { n: 3, gap: 0.6, gain: 0.7 }], [5.4, 'pop', { f: 420, gain: 0.2 }]] });

// 9 THE CAR: quiet on the drive
add({ id: 'car', d: 6.6, tr: 'fade', trd: 0.4, draw(c, t, S) {
  streetNight(c, t, 260);
  const cx = 480, cy = 470;
  carBody(c, cx, cy, t);
  carWindows(c, cx, cy, t, () => {
    person(c, { x: cx - 30, y: cy + 60, h: AH, flip: -1, t, pose: DRIVE, face: { expr: t > 0.7 ? 'hurt' : 'neutral', talk: t > 0.7 && t < 2.2 ? 1 : 0, look: [0.4, 0] } });
    person(c, { x: cx + 110, y: cy + 60, h: AH * 0.95, flip: -1, t, style: RIYA, pose: { sit: 30, armF: [0.8, 0.8], headTilt: -0.05 }, face: { expr: t > 3.2 ? 'happy' : 'tired', talk: t > 3.2 && t < 4.6 ? 1 : 0, look: t > 3.2 ? [0.6, 0] : [-1, -0.2] } });
  });
  wheels(c, cx, cy, t);
  bubble(c, 300, 130, 'DID I DO SOMETHING *WRONG?*', pop(t, 0.6), { to: [430, 300], hot: P.coralD, size: 22 });
  bubble(c, 690, 130, 'NOTHING! JUST A *HEADACHE.*', pop(t, 3.2), { to: [590, 300], hot: P.tealD, size: 22 });
}, sfx: [[0, 'hum', { dur: 6.6, gain: 0.04 }]] });

// 10 THE DOORSTEP: "I love you" -> a joke -> he walks away fast
add({ id: 'door', d: 7.8, tr: 'fade', trd: 0.4, draw(c, t, S) {
  doorstep(c, t);
  const go = t > 4.4, gx = go ? lerp(380, -80, ease.in(seg(t, 4.4, 6.2))) : 380;
  person(c, { x: 660, y: FLOOR, h: AH * 0.95, flip: -1, t, style: RIYA, pose: t > 0.8 && t < 4.4 ? { armF: [0.5, 1.4], armB: [0.4, 1.4] } : STAND, face: { expr: t > 4.8 ? 'sad' : 'happy', talk: t > 0.8 && t < 2.0 ? 1 : 0, look: go ? [-1, 0.2] : [0, 0] } });
  person(c, { x: gx, y: FLOOR, h: AH, flip: go ? -1 : 1, t, pose: go ? walk(t * 13, 1.1) : t > 2.4 ? { armF: [1.6, -0.6], armB: [0.1, 0.2] } : STAND, face: { expr: t > 2.2 ? 'happy' : 'surprised', talk: t > 2.4 && t < 3.8 ? 1 : 0 } });
  bubble(c, 660, 130, 'I *LOVE* YOU.', pop(t, 0.8), { to: [668, 215], hot: P.tealD, size: 24, alpha: 1 - seg(t, 4.4, 4.8) });
  bubble(c, 330, 130, 'HAHA… OK! *PIZZA* TOMORROW?', pop(t, 2.4), { to: [390, 210], hot: P.coralD, size: 22, alpha: 1 - seg(t, 4.4, 4.8) });
  card(c, 'HE PUSHES PEOPLE AWAY…', W / 2, 62, 34, pop(t, 5.2));
}, sfx: [[0.8, 'chime', { gain: 0.5, notes: [76, 81] }], [4.5, 'run', { n: 6, gain: 0.25 }]] });

// 11 …BEFORE THEY CAN LEAVE (match cut: the door closing on the boy)
add({ id: 'before', d: 3.8, tr: 'cut', draw(c, t, S) {
  oldRoom(c, t);
  const k = ease.inOut(seg(t, 0.9, 2.2)), dh = FLOOR - 170;
  // the open doorway: bright evening light, Papa's silhouette walking away
  c.save(); rr(c, 760, 170, 130, dh, 2); c.clip();
  c.fillStyle = lin(c, 0, 170, 0, FLOOR, [[0, '#ffd59a'], [1, '#f2a65a']]); c.fillRect(760, 170, 130, dh);
  c.filter = 'brightness(0.18)'; c.globalAlpha = 0.9;
  person(c, { x: 830 + t * 6, y: FLOOR - 6, h: 150 - t * 10, flip: 1, t, style: PAPA_RAIN, pose: walk(t * 8, 0.7), face: { expr: 'neutral' }, shadow: false });
  c.restore();
  // warm light spilling on the floor while the door is open
  c.save(); c.globalAlpha = 0.5 * (1 - k); poly(c, [[760, FLOOR], [890, FLOOR], [760, H], [560, H]]); c.fillStyle = 'rgba(255,200,120,0.6)'; c.fill(); c.restore();
  // the door swings shut (hinge on the left)
  if (k > 0) { rr(c, 760, 170, 130 * k, dh, 2); c.fillStyle = '#3a2a2a'; c.fill(); c.lineWidth = 4; c.strokeStyle = P.ink; c.stroke(); }
  // the boy watches from the front
  person(c, { x: 610, y: FLOOR, h: 172, flip: 1, t, style: KID, pose: STAND, face: { expr: 'sad', look: [0.8, -0.1] } });
  memGrade(c, t);
  card(c, '…*BEFORE* THEY CAN LEAVE.', W / 2, 62, 40, pop(t, 1.2), { hot: P.coral });
}, sfx: [[2.15, 'thud', { gain: 0.5 }]] });

// 12 8:02 PM: the thumb comes down on SEND… (the music drops out here)
add({ id: 'send', d: 3.8, tr: 'fade', trd: 0.4, draw(c, t, S) {
  bedroom(c, t, { lampX: 860, bedX0: 560, bedX1: 920 }); dim(c, 0.55);
  const z = 1 + 0.06 * ease.inOut(S.p);
  c.save(); c.translate(PX, 270); c.scale(z, z); c.translate(-PX, -270);
  phone(c, PX, 270, PW, (g, sw, sh) => chatScreen(g, sw, sh, t, { msgs: [{ text: 'free tonight? 🙂', side: 'r', k: 1, meta: 'Seen 6:02 PM' }], input: DRAFT, sendHi: 1 }));
  thumb(c, SEND[0], SEND[1], 1, seg(t, 1.2, 3.2) * 0.8);
  c.restore();
  card(c, '*8:02 PM*', 690, 270, 46, pop(t, 0.2), { hot: P.coral });
  hud(c, t, 122, 1);
}, sfx: [[0.2, 'heartbeat', { n: 3, gap: 0.9, gain: 0.6 }]] });

// 13 THE REPLY: buzz. "phone died in the metro", "momos?"
add({ id: 'reply', d: 7.8, tr: 'cut', draw(c, t, S) {
  bedroom(c, t, { bedX0: 560, bedX1: 920, lampX: 940 });
  dim(c, 0.35 * (1 - seg(t, 4.0, 5.0)));
  const shake = t < 0.6 ? Math.sin(t * 90) * 3 : 0;
  phone(c, PX + shake, 270, PW, (g, sw, sh) => chatScreen(g, sw, sh, t, { status: 'online', msgs: [{ text: 'free tonight? 🙂', side: 'r', k: 1, meta: 'Seen 6:02 PM' }, { text: Riya1, side: 'l', k: pop(t, 0.6, 0.35), meta: '8:02 PM' }, { text: Riya2, side: 'l', k: pop(t, 2.4, 0.35), meta: '8:02 PM' }], input: t < 5.8 ? DRAFT : typed(DRAFT, 1 - seg(t, 5.8, 7.0)), sendHi: t < 5.8 ? 0.4 : 0 }));
  if (t < 0.7) accent(c, 'vibe', PX, 270, 150, t, { col: P.amberL });
  // Aarav reacts on the right
  const laugh = t > 4.6;
  person(c, { x: 700, y: FLOOR, h: AH, flip: -1, t, pose: laugh ? { sit: 21, armF: [2.2, 1.6], armB: [0.6, 1.2], headTilt: -0.1 } : { sit: 21, armF: [1.0, 1.35], armB: [0.5, 1.2] }, face: { expr: laugh ? 'happy' : 'surprised', look: [0.4, 0.4], lid: laugh ? 0.35 : undefined } });
  if (laugh) accent(c, 'pop', 690, 170, 30, t, { col: P.amberL, k: seg(t, 4.6, 5.0) });
  hud(c, t, 122 + seg(t, 0, 9) * 1);
}, sfx: [[0, 'vibrate', { n: 2, gap: 0.4 }], [0.6, 'notif', { gain: 0.9 }], [2.4, 'notif', { gain: 0.9 }], [5.8, 'tap', { gain: 0.25 }], [6.1, 'tap', { gain: 0.25 }], [6.4, 'tap', { gain: 0.25 }], [6.7, 'tap', { gain: 0.25 }], [7.0, 'tap', { gain: 0.25 }]] });

// 14 THE REFLECTION: the dark glass shows a boy at a window
add({ id: 'reflect', d: 7.2, tr: 'fade', trd: 0.4, draw(c, t, S) {
  bedroom(c, t, { lampX: 860, bedX0: 560, bedX1: 920 }); dim(c, 0.6);
  const dark = seg(t, 0.2, 0.7), smile = t > 5.0;
  phone(c, PX, 270, PW, (g, sw, sh) => {
    chatScreen(g, sw, sh, t, { msgs: [{ text: 'free tonight? 🙂', side: 'r', k: 1 }, { text: Riya1, side: 'l', k: 1 }, { text: Riya2, side: 'l', k: 1 }], dark: dark * 0.96 });
    if (dark > 0) { // the reflection
      g.save(); g.globalAlpha = 0.55 * dark;
      winPane(g, 34, 90, 160, 170, t, { night: 0.9, fog: 1 - seg(t, 4.4, 5.4), drops: false, rain: true });
      person(g, { x: 150, y: 380, h: 150, flip: -1, t, style: GHOSTKID, pose: smile ? { armF: [2.0, 0.4], armB: [0, 0.1] } : { armF: [1.5, 0.6], armB: [1.4, 0.6] }, face: { expr: smile ? 'happy' : 'lonely', look: [0.6, -0.3] } });
      g.restore();
      g.save(); g.globalAlpha = 0.18 * dark; g.fillStyle = lin(g, 0, 0, sw, sh, [[0, 'rgba(255,255,255,0.4)'], [0.4, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,0.1)']]); g.fillRect(0, 0, sw, sh); g.restore();
    }
  });
  card(c, 'IT WAS NEVER ABOUT *HER.*', 690, 200, 38, pop(t, 1.4), { max: 470, hot: P.amber });
  card(c, 'IT WAS ABOUT A BOY AT A *WINDOW.*', 690, 320, 34, pop(t, 3.2), { max: 470, hot: P.amber });
}, sfx: [[0.3, 'bell', { f: 440, gain: 0.35 }], [5.0, 'sparkle', { gain: 0.5 }]] });

// 15 HE TELLS HER
add({ id: 'heal', d: 8.6, tr: 'fade', trd: 0.4, draw(c, t, S) {
  bedroom(c, t, { bedX0: 560, bedX1: 920, lampX: 940 });
  const m1 = 'dinner. 8:30. ❤️', m2 = 'can i tell you something about me tonight?';
  const k1 = seg(t, 0.3, 1.1), s1 = t > 1.3, k2 = seg(t, 1.6, 3.2), s2 = t > 3.4;
  phone(c, PX, 270, PW, (g, sw, sh) => chatScreen(g, sw, sh, t, { status: 'online', size: 15, msgs: [{ text: Riya1, side: 'l', k: 1 }, { text: Riya2, side: 'l', k: 1 }, { text: m1, side: 'r', k: s1 ? pop(t, 1.3) : 0 }, { text: m2, side: 'r', k: s2 ? pop(t, 3.4) : 0 }, { text: 'ALWAYS. 🫶', side: 'l', k: pop(t, 5.0) }], input: !s1 ? typed(m1, k1) : !s2 ? typed(m2, k2) : '', cursor: !s2 }));
  person(c, { x: 700, y: FLOOR, h: AH, flip: -1, t, pose: BEDSIT, prop: PHONE, face: { expr: t > 5.0 ? 'happy' : 'confident', look: [0.5, 0.5], lid: t > 5.0 ? 0.4 : undefined } });
  if (t > 5.0) accent(c, 'sparkle', 640, 160, 12, t, { col: P.amberL });
  card(c, 'HEALING STARTS WHEN YOU SEE THE *PATTERN.*', 690, 90, 32, pop(t, 5.6), { max: 460, hot: P.teal });
}, sfx: [[0.3, 'typing', { n: 9, gap: 0.09, gain: 0.18 }], [1.3, 'sent', {}], [1.6, 'typing', { n: 17, gap: 0.09, gain: 0.18 }], [3.4, 'sent', {}], [5.0, 'notif', { gain: 0.9 }], [5.1, 'chime', { gain: 0.7 }], [5.6, 'piano', { notes: [72, 76], gap: 0.2, gain: 0.5 }]] });

// 17 THE MORAL
add({ id: 'moral', d: 7.0, tr: 'fade', trd: 0.8, draw(c, t, S) {
  moralCard(c, t, S.dur, ['NOT EVERY SILENCE IS A *GOODBYE.*', 'SOME FEARS ARE JUST *OLD WOUNDS.*'], { size: 40, art: (g, tt) => {
    rr(g, W / 2 - 110, 488, 220, 14, 4); g.fillStyle = '#a8754a'; g.fill(); g.lineWidth = 3; g.strokeStyle = P.ink; g.stroke(); g.fillStyle = '#5a3a22'; g.fillRect(W / 2 - 100, 502, 10, 30); g.fillRect(W / 2 + 90, 502, 10, 30);
    person(g, { x: W / 2 - 56, y: 532, h: 140, flip: 1, t: tt, pose: { sit: 31, armF: [1.2, 0.6], armB: [1.0, 0.6] }, face: { expr: 'happy' }, shadow: false });
    person(g, { x: W / 2 + 56, y: 532, h: 134, flip: -1, t: tt, style: RIYA, pose: { sit: 31, armF: [1.2, 0.6], armB: [1.0, 0.6] }, face: { expr: 'happy' }, shadow: false });
    ell(g, W / 2, 484, 26, 6); g.fillStyle = '#fbf6ea'; g.fill(); g.stroke(); for (let i = 0; i < 4; i++) { circ(g, W / 2 - 14 + i * 9, 478, 5); g.fillStyle = '#f3e9d2'; g.fill(); g.lineWidth = 1.5; g.stroke(); }
  } });
}, sfx: moralSfx(2) });

// ================================================================= the reel
export default {
  ...REEL,
  slug: 'psych7-she-took-2-hours',
  shots,
  cover: 3.4,
  music: tl => lightMusic(tl, 'send', 'moral', 6.4),
  ambience: tl => [
    { type: 'room', from: 0, to: tl.at('memory').start, gain: 0.5 },
    { type: 'rain', from: tl.at('draft').start + 5, to: tl.at('cafe').start, gain: 0.7 },
    { type: 'crowd', from: tl.at('cafe').start, to: tl.at('car').start, gain: 0.35 },
    { type: 'city', from: tl.at('car').start, to: tl.at('before').start, gain: 0.5 },
    { type: 'room', from: tl.at('send').start, to: tl.at('moral').start, gain: 0.4 },
  ],
};
