// The kit for the landscape English psychology TEXT reels (no voiceover: text cards, speech bubbles, light music, SFX).
// First used by stories/spsych1.mjs ("Same child. Two homes."). Rules (user): no narration, end on a simple MORAL card,
// up to ~2 min, @unfiltered.80s handle top-left (handleAt [22, 26]). 960x540 logical (story landscape: true).
import { W, H, clamp, lerp, seg, ease, rng, mix, rgba, lin, rad, rr, ell, circ, poly, clock } from './engine.mjs';
import { PAL as P, person, joints, handAt, accent, strokeW, texture, impact, walk } from './adult.mjs';
export const TF = '"Segoe UI", "Nirmala UI", Arial, sans-serif';
export const HW = 480;                      // half width (each side of the split)
export const FLOOR = 478;                   // feet line in the rooms

// ---------------------------------------------------------------- cast
export const KID = { skin: '#c68a62', hair: '#221d27', hairStyle: 'aarav', top: '#2a9d8f', neckline: true, pants: '#26314f', shoes: '#efe7d6', sole: '#8d99ae', headScale: 1.42 };
export const SON = { skin: '#c68a62', hair: '#221d27', hairStyle: 'aarav', top: '#f4a940', neckline: true, pants: '#5d6880', shoes: '#efe7d6', sole: '#8d99ae', headScale: 1.55 };
export const PAPA = { skin: '#b97f58', hair: '#1a1515', hairStyle: 'neat', top: '#5d6880', pants: '#2f3a4f', shoes: '#2a2026', stubble: true };
export const MUMMY = { skin: '#c99068', hair: '#2a2228', hairStyle: 'bun', top: '#cc8424', kurta: true, dupatta: '#2a9d8f', pants: '#5d4a6a', shoes: '#4a3a34', browW: 0.034 };
export const BOSS = { skin: '#d2a07a', hair: '#3a2420', hairStyle: 'neat', grey: '#b9b4b8', top: '#f3e9d2', jacket: '#3a3550', pants: '#3a3550', shoes: '#2a2026', glasses: true };
export const AH = 300, KH = 172, SH = 146;  // heights: adult, kid, toddler

// ---------------------------------------------------------------- small helpers
export const pop = (t, t0, d = 0.28) => clamp((t - t0) / d);
export const headAt = Pp => { const J = joints(Pp), f = Pp.flip ?? 1, hs = Pp.style?.headScale || 1; return [Pp.x + J.head[0] * f, Pp.y + J.head[1] - (hs - 1) * 6 * J.u, 16 * J.u * hs]; };
export function tears(c, Pp, t, k = 1) {
  if (k <= 0) return; const [hx, hy, hu] = headAt(Pp), f = Pp.flip ?? 1;
  c.save(); c.globalAlpha *= k;
  for (const [ex, sd] of [[0.1, 1], [0.335, 2]]) for (let i = 0; i < 3; i++) {
    const ph = (t * 1.1 + i / 3 + sd * 0.17) % 1, x = hx + ex * hu * f, y = hy + 0.02 * hu + ph * hu * 0.55;
    c.globalAlpha = k * (1 - ph) * 0.95; c.beginPath(); c.moveTo(x, y - hu * 0.05); c.quadraticCurveTo(x + hu * 0.035, y + hu * 0.02, x, y + hu * 0.04); c.quadraticCurveTo(x - hu * 0.035, y + hu * 0.02, x, y - hu * 0.05);
    c.fillStyle = '#bfe6f2'; c.fill(); c.strokeStyle = P.ink; c.lineWidth = 1; c.stroke();
  }
  c.restore();
}
// words with *hot* markers -> wrapped lines
export function layout(c, text, size, max, weight = 900) {
  c.font = `${weight} ${size}px ${TF}`;
  const sp = c.measureText(' ').width, toks = text.split(/\s+/).filter(Boolean).map(s => ({ w: s.replace(/\*/g, ''), hot: s.includes('*') }));
  const lines = []; let cur = [], cw = 0;
  for (const tk of toks) { tk.ww = c.measureText(tk.w).width; if (cur.length && cw + sp + tk.ww > max) { lines.push({ ws: cur, w: cw }); cur = []; cw = 0; } cw += (cur.length ? sp : 0) + tk.ww; cur.push(tk); }
  if (cur.length) lines.push({ ws: cur, w: cw });
  return { lines, sp, size, weight, w: Math.max(...lines.map(l => l.w)), h: lines.length * size * 1.16 };
}
export function drawLayout(c, L, x, y, o = {}) {   // (x, y) = centre of the block
  c.save(); c.font = `${L.weight} ${L.size}px ${TF}`; c.textBaseline = 'middle'; c.textAlign = 'left'; c.lineJoin = 'round';
  L.lines.forEach((ln, i) => {
    let xx = x - ln.w / 2; const yy = y + (i - (L.lines.length - 1) / 2) * L.size * 1.16;
    for (const tk of ln.ws) {
      if (o.outline) { c.strokeStyle = o.outline; c.lineWidth = L.size * 0.2; c.strokeText(tk.w, xx, yy); }
      if (o.shadow) { c.fillStyle = o.shadow; c.fillText(tk.w, xx + 2, yy + 3); }
      c.fillStyle = tk.hot ? (o.hot || P.coral) : (o.col || P.creamL); c.fillText(tk.w, xx, yy); xx += tk.ww + L.sp;
    }
  });
  c.restore();
}
// a narration card (centred, big, pops in)
export function card(c, text, x, y, size, k, o = {}) {
  if (k <= 0) return; const L = layout(c, text, size, o.max || 820), e = ease.back(clamp(k));
  c.save(); c.globalAlpha *= clamp(k * 1.6) * (o.alpha ?? 1); c.translate(x, y); c.scale(0.7 + 0.3 * e, 0.7 + 0.3 * e);
  if (o.band !== false) { c.fillStyle = 'rgba(8,12,28,0.55)'; rr(c, -L.w / 2 - 22, -L.h / 2 - 12, L.w + 44, L.h + 24, 14); c.fill(); }
  drawLayout(c, L, 0, 0, { col: o.col || P.creamL, hot: o.hot || P.coral, shadow: 'rgba(0,0,0,0.45)' });
  c.restore();
}
// a speech bubble centred at (x, y), tail to `to`; thought: cloud dots instead of a tail; reveal 0..1 types it out
export function bubble(c, x, y, text, k, o = {}) {
  if (k <= 0) return;
  const size = o.size || 21, full = layout(c, text, size, o.max || 300);
  let L = full;
  if (o.reveal != null) { const n = Math.floor(text.replace(/\*/g, '').length * clamp(o.reveal)); let s = '', m = 0; for (const ch of text) { if (ch === '*') { s += ch; continue; } if (m >= n) break; s += ch; m++; } L = layout(c, s || ' ', size, o.max || 300); L.w = Math.max(L.w, full.w * 0.6); }
  const bw = Math.max(L.w, o.minW || 0) + 30, bh = L.h + 20, e = ease.back(clamp(k));
  c.save(); c.globalAlpha *= clamp(k * 1.8) * (o.alpha ?? 1); c.translate(x, y); c.scale(0.6 + 0.4 * e, 0.6 + 0.4 * e); c.translate(-x, -y);
  const bg = o.bg || P.creamL, lw = 2.6;
  if (o.to && !o.thought) { // tail
    const [tx, ty] = o.to, ang = Math.atan2(ty - y, tx - x), bx = x + Math.cos(ang) * Math.min(bw * 0.3, 60), by = y + bh * 0.35 * Math.sign(ty - y || 1);
    c.beginPath(); c.moveTo(bx - 12, by); c.lineTo(lerp(bx, tx, 0.75), lerp(by, ty, 0.75)); c.lineTo(bx + 12, by); c.closePath(); c.fillStyle = bg; c.fill(); c.lineWidth = lw; c.strokeStyle = P.ink; c.stroke();
  }
  if (o.thought && o.to) { const [tx, ty] = o.to; for (let i = 0; i < 3; i++) { const q = 0.35 + i * 0.22; circ(c, lerp(x, tx, q), lerp(y + bh / 2, ty, q), 9 - i * 2.5); c.fillStyle = bg; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); } }
  rr(c, x - bw / 2, y - bh / 2, bw, bh, o.thought ? bh / 2 : 14); c.fillStyle = bg; c.fill(); c.lineWidth = lw; c.strokeStyle = P.ink; c.stroke();
  if (o.to && !o.thought) { const [tx, ty] = o.to, ang = Math.atan2(ty - y, tx - x), bx = x + Math.cos(ang) * Math.min(bw * 0.3, 60), by = y + bh * 0.35 * Math.sign(ty - y || 1); c.beginPath(); c.moveTo(bx - 10, by); c.lineTo(bx + 10, by); c.strokeStyle = bg; c.lineWidth = 6; c.stroke(); }
  drawLayout(c, L, x, y + 1, { col: o.col || P.navy, hot: o.hot || P.coralD });
  c.restore();
}
// the bubble breaking into pieces (p 0..1)
export function brokenBubble(c, x, y, text, p, o = {}) {
  const cols = 4, rows = 2, bw = 230, bh = 56;
  for (let i = 0; i < cols * rows; i++) {
    const cx = i % cols, cy = Math.floor(i / cols), r = rng(i * 17 + 3), dx = (cx - 1.5) * 60 * p + (r() - 0.5) * 40 * p, dy = (cy - 0.5) * 40 * p + 220 * p * p, rot = (r() - 0.5) * 2.4 * p;
    const x0 = x - bw / 2 + cx * bw / cols - 4, y0 = y - bh / 2 + cy * bh / rows - 4;
    c.save(); c.globalAlpha *= 1 - p;
    c.translate(x0 + bw / cols / 2 + dx, y0 + bh / rows / 2 + dy); c.rotate(rot); c.translate(-(x0 + bw / cols / 2), -(y0 + bh / rows / 2));
    c.beginPath(); c.rect(x0, y0, bw / cols + 8, bh / rows + 8); c.clip();
    bubble(c, x, y, text, 1, { ...o, minW: bw - 30 });
    c.restore();
  }
}
export function crack(c, x, y, k, t) {
  if (k <= 0) return; const r = rng(9);
  c.save(); c.globalAlpha *= k;
  for (let i = 0; i < 5; i++) { const a = r() * Math.PI * 2, pts = [[x, y]]; let px = x, py = y; for (let j = 0; j < 4 * k; j++) { px += Math.cos(a + (r() - 0.5)) * 16; py += Math.sin(a + (r() - 0.5)) * 9; pts.push([px, py]); } strokeW(c, pts, t, P.ink, 2.2, 0.4, i); }
  c.restore();
}

// ---------------------------------------------------------------- sets
// a room, drawn in local coordinates 0..w; mood 'cold' | 'warm' | 'night'
export function room(c, w, mood, t, o = {}) {
  const cold = mood !== 'warm', night = mood === 'night';
  const wall = night ? ['#1c2742', '#141d33'] : cold ? ['#46567a', '#344262'] : ['#f2dfbb', '#e6c896'];
  c.fillStyle = lin(c, 0, 0, 0, FLOOR, [[0, wall[0]], [1, wall[1]]]); c.fillRect(-60, -60, w + 120, FLOOR + 60);
  // wall pattern
  c.strokeStyle = cold ? 'rgba(255,255,255,0.035)' : 'rgba(150,90,30,0.07)'; c.lineWidth = 2;
  for (let x = -40; x < w + 60; x += 46) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, FLOOR - 40); c.stroke(); }
  // window
  const wx = o.winX ?? 46, wy = 92, ww = 118, wh = 150;
  c.save(); rr(c, wx, wy, ww, wh, 6); c.fillStyle = night ? lin(c, 0, wy, 0, wy + wh, [[0, '#0b1428'], [1, '#1c2b4b']]) : cold ? lin(c, 0, wy, 0, wy + wh, [[0, '#8d99ae'], [1, '#c4cbd7']]) : lin(c, 0, wy, 0, wy + wh, [[0, '#fbd08c'], [1, '#fff3d6']]); c.fill(); c.clip();
  if (night) { circ(c, wx + 84, wy + 40, 14); c.fillStyle = '#e8eef8'; c.fill(); }
  else if (!cold) { circ(c, wx + 30, wy + 36, 22); c.fillStyle = 'rgba(255,255,240,0.9)'; c.fill(); }
  else { c.fillStyle = 'rgba(255,255,255,0.25)'; for (let i = 0; i < 3; i++) { ell(c, wx + 20 + i * 40 + Math.sin(t * 0.2 + i) * 6, wy + 40 + i * 22, 30, 10); c.fill(); } }
  c.restore();
  rr(c, wx, wy, ww, wh, 6); c.lineWidth = 6; c.strokeStyle = cold ? '#26314f' : '#8a5a32'; c.stroke();
  c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.moveTo(wx, wy + wh / 2); c.lineTo(wx + ww, wy + wh / 2); c.lineWidth = 4; c.stroke();
  // light from the window onto the floor
  if (!cold) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,214,140,0.12)'; poly(c, [[wx, wy + wh], [wx + ww, wy + wh], [wx + ww + 160, FLOOR + 50], [wx + 60, FLOOR + 50]]); c.fill(); c.restore(); }
  // a framed photo + a wall clock
  const fx = o.frameX ?? w * 0.5;
  rr(c, fx - 30, 120, 60, 46, 3); c.fillStyle = cold ? '#5d6880' : '#fbf6ea'; c.fill(); c.lineWidth = 4; c.strokeStyle = cold ? '#1c2b4b' : '#8a5a32'; c.stroke();
  c.fillStyle = cold ? '#46567a' : '#69c6b8'; poly(c, [[fx - 24, 160], [fx - 6, 138], [fx + 6, 150], [fx + 14, 142], [fx + 24, 160]]); c.fill();
  // door frame (where a parent stands)
  if (o.door != null) { const dx = o.door; rr(c, dx - 58, 200, 116, FLOOR - 200, 4); c.fillStyle = cold ? '#1c2440' : '#c9a06a'; c.fill(); c.lineWidth = 8; c.strokeStyle = cold ? '#26314f' : '#8a5a32'; c.stroke(); }
  // skirting + floor
  c.fillStyle = cold ? '#1f2740' : '#7a4f2c'; c.fillRect(-60, FLOOR - 40, w + 120, 8);
  c.fillStyle = lin(c, 0, FLOOR - 32, 0, H, [[0, cold ? (night ? '#151c30' : '#283250') : '#b98656'], [1, cold ? '#0e1424' : '#8f6038']]); c.fillRect(-60, FLOOR - 32, w + 120, H);
  c.strokeStyle = cold ? 'rgba(0,0,0,0.25)' : 'rgba(80,40,10,0.18)'; c.lineWidth = 2;
  for (let i = 0; i < 4; i++) { const y = FLOOR - 20 + i * 22; c.beginPath(); c.moveTo(-60, y); c.lineTo(w + 60, y); c.stroke(); }
  // a lamp glow (warm side) / a cold ceiling light
  c.save(); c.globalCompositeOperation = 'lighter';
  c.fillStyle = rad(c, w * 0.62, 40, 10, 360, cold ? [[0, 'rgba(160,190,230,0.10)'], [1, 'rgba(160,190,230,0)']] : [[0, 'rgba(255,190,110,0.22)'], [1, 'rgba(255,190,110,0)']]); c.fillRect(-60, -60, w + 120, H + 60);
  c.restore();
}
export function office(c, w, mood, t) {
  const cold = mood === 'cold';
  c.fillStyle = lin(c, 0, 0, 0, FLOOR, [[0, cold ? '#3f4d6e' : '#e9dcc2'], [1, cold ? '#2e3a58' : '#d9c6a2']]); c.fillRect(-60, -60, w + 120, FLOOR + 60);
  // big window with a city
  c.save(); rr(c, 40, 70, w - 80, 220, 6); c.fillStyle = cold ? '#6d7c99' : '#bfe0dc'; c.fill(); c.clip();
  const r = rng(5); for (let i = 0; i < 12; i++) { const bx = 40 + i * 36 + r() * 10, bh = 60 + r() * 110; c.fillStyle = cold ? '#4b5a7a' : '#8fc3bc'; c.fillRect(bx, 290 - bh, 30, bh); c.fillStyle = cold ? 'rgba(220,230,255,0.25)' : 'rgba(255,255,255,0.5)'; for (let y = 290 - bh + 8; y < 285; y += 14) c.fillRect(bx + 6, y, 18, 5); }
  c.restore(); rr(c, 40, 70, w - 80, 220, 6); c.lineWidth = 6; c.strokeStyle = cold ? '#26314f' : '#5d6880'; c.stroke();
  c.fillStyle = lin(c, 0, FLOOR - 30, 0, H, [[0, cold ? '#262f4a' : '#a9b2c2'], [1, cold ? '#141b2e' : '#7f8aa0']]); c.fillRect(-60, FLOOR - 30, w + 120, H);
  if (cold) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, w / 2, 0, 10, 320, [[0, 'rgba(150,180,230,0.12)'], [1, 'rgba(150,180,230,0)']]); c.fillRect(0, 0, w, H); c.restore(); }
  else { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, w * 0.3, 120, 10, 380, [[0, 'rgba(255,200,120,0.16)'], [1, 'rgba(255,200,120,0)']]); c.fillRect(0, 0, w, H); c.restore(); }
}
// desk + monitor; screen: 'work' | 'error'
export function desk(c, x, t, screen = 'work', cold = true) {
  // chair back is drawn by the caller behind the person; here: monitor + desk top
  const mx = x + 120, my = 300;
  rr(c, mx - 8, my + 58, 16, 30, 3); c.fillStyle = '#2a3348'; c.fill();
  rr(c, mx - 62, my - 6, 124, 72, 6); c.fillStyle = '#1a2133'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  rr(c, mx - 56, my, 112, 60, 3); c.fillStyle = screen === 'error' ? '#3b1a22' : '#1d7166'; c.fill();
  if (screen === 'error') {
    rr(c, mx - 44, my + 8, 88, 44, 4); c.fillStyle = P.coral; c.fill();
    c.font = `900 15px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText('✕ ERROR', mx, my + 30);
  } else { c.fillStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 4; i++) c.fillRect(mx - 46, my + 10 + i * 12, 60 + ((i * 37) % 30), 5); }
  rr(c, x - 10, my + 86, 260, 16, 4); c.fillStyle = cold ? '#5d6880' : '#a8754a'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  c.fillStyle = cold ? '#46506a' : '#8a5a32'; c.fillRect(x + 6, my + 102, 14, FLOOR - my - 102); c.fillRect(x + 220, my + 102, 14, FLOOR - my - 102);
  rr(c, x + 60, my + 80, 70, 8, 3); c.fillStyle = '#2a3348'; c.fill();   // keyboard
}
export function chairBack(c, x) { rr(c, x - 36, FLOOR - 170, 22, 120, 8); c.fillStyle = '#2a3348'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); rr(c, x - 40, FLOOR - 80, 80, 12, 5); c.fill(); c.stroke(); c.fillRect(x - 4, FLOOR - 68, 8, 50); }

// ---------------------------------------------------------------- props
export function glass(c, x, y, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); poly(c, [[-9, -14], [9, -14], [7, 12], [-7, 12]]); c.fillStyle = 'rgba(220,240,255,0.55)'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.fillStyle = 'rgba(255,255,255,0.9)'; c.fillRect(-7, -4, 13, 14); c.restore(); }
export function shards(c, x, y, k) { const r = rng(4); for (let i = 0; i < 9; i++) { const a = r() * Math.PI, d = (12 + r() * 50) * ease.out(k); c.save(); c.translate(x + Math.cos(a) * d * (r() < 0.5 ? -1 : 1), y - 2 + r() * 6); c.rotate(r() * 6); poly(c, [[-5, -2], [5, -3], [1, 4]]); c.fillStyle = 'rgba(220,240,255,0.8)'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = P.ink; c.stroke(); c.restore(); } ell(c, x, y + 4, 34 * ease.out(k), 5); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fill(); }
export function reportCard(c, x, y, rot = 0, s = 1) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  rr(c, -24, -32, 48, 64, 3); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke();
  c.fillStyle = 'rgba(20,33,61,0.35)'; for (let i = 0; i < 3; i++) c.fillRect(-16, -24 + i * 8, 32, 3);
  c.font = `900 15px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.coralD; c.fillText('72', 0, 8); c.font = `800 9px ${TF}`; c.fillText('/100', 0, 21);
  c.restore();
}
export function drawing(c, x, y, rot = 0, s = 1) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  rr(c, -34, -26, 68, 52, 2); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke();
  circ(c, 20, -12, 7); c.fillStyle = P.amber; c.fill();
  poly(c, [[-22, 2], [-8, -12], [6, 2]]); c.fillStyle = P.coral; c.fill(); c.fillStyle = P.teal; c.fillRect(-19, 2, 22, 16);
  c.strokeStyle = '#3aa35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-32, 20); c.lineTo(32, 20); c.stroke();
  c.restore();
}
export function dustpan(c, x, y) { c.save(); c.translate(x, y); poly(c, [[-4, -2], [26, -10], [30, 8], [-2, 10]]); c.fillStyle = P.teal; c.fill(); c.lineWidth = 2; c.strokeStyle = P.ink; c.stroke(); c.restore(); }

// ---------------------------------------------------------------- split screen
export function panel(c, side, t, p, draw, push = 0.045) {
  const x0 = side === 'L' ? 0 : HW;
  c.save(); c.beginPath(); c.rect(x0, 0, HW, H); c.clip(); c.translate(x0, 0);
  const z = 1 + push * ease.inOut(p); c.translate(240, 330); c.scale(z, z); c.translate(-240, -330);
  draw(c);
  c.restore();
  c.save(); c.beginPath(); c.rect(x0, 0, HW, H); c.clip();
  if (side === 'L') { c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(150,168,205,0.5)'; c.fillRect(x0, 0, HW, H); }
  else { c.globalCompositeOperation = 'soft-light'; c.fillStyle = 'rgba(244,169,64,0.4)'; c.fillRect(x0, 0, HW, H); }
  c.restore();
}
export function divider(c, t, k = 1, glow = 0) {
  if (k <= 0) return; const pts = []; for (let y = -10; y <= H * k + 10; y += 18) pts.push([HW + Math.sin(y * 0.05 + t * 2) * 2.5, y]);
  c.save(); if (glow) { c.shadowColor = rgba(P.amberL, glow); c.shadowBlur = 24; }
  strokeW(c, pts, t, P.ink, 9, 1.2, 2); strokeW(c, pts, t, P.creamL, 4.5, 1.2, 2); c.restore();
}
// side labels at the bottom
export function tags(c, k, a = 'HOME 1', b = 'HOME 2') { if (k <= 0) return; c.save(); c.globalAlpha *= k * 0.85; c.font = `800 13px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.greyL; c.fillText(a, HW / 2, H - 22); c.fillStyle = P.amberL; c.fillText(b, HW * 1.5, H - 22); c.restore(); }

// ---------------------------------------------------------------- poses
export const STAND = { armF: [0.08, 0.15], armB: [-0.04, 0.12] };
export const CROSS = { armF: [-0.55, 1.75], armB: [-0.45, 1.7], handF: 'fist', handB: 'fist' };   // hands on hips
export const KNEEL = { sit: 27, legF: [0.4, -1.95], legB: [0.15, -1.8] };
export const OPEN = { armF: [1.5, -0.35], armB: [1.3, -0.25] };
export const HUG = { armF: [0.95, 0.6], armB: [0.85, 0.65] };
export const FLOORSIT = { sit: 6, legF: [2.1, -1.55], legB: [1.95, -1.45], armF: [1.15, 0.5], armB: [1.0, 0.55], headTilt: 0.22 };
export const SEAT = { sit: 25, armF: [1.25, 0.35], armB: [1.15, 0.4] };

// ---------------------------------------------------------------- shared shot pieces (all psych text reels)
// the closing MORAL card (the user's rule: end on a simple moral, never a question); lines: [line1, line2 with *hot* words]
export function moralCard(c, t, dur, lines, o = {}) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, P.navyM], [1, P.navyD]]); c.fillRect(0, 0, W, H);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, W / 2, H * 0.55, 10, 420, [[0, rgba(P.amber, 0.22 + 0.04 * Math.sin(t * 2))], [1, rgba(P.amber, 0)]]); c.fillRect(0, 0, W, H); c.restore();
  if (o.art) { const kk = ease.out(pop(t, 1.2, 0.8)); c.save(); c.globalAlpha = kk; c.translate(0, (1 - kk) * 14); o.art(c, t); c.restore(); }
  const k0 = pop(t, 0.2, 0.4);
  c.save(); c.globalAlpha = k0; c.font = `800 18px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.amberL; c.fillText('M O R A L   O F   T H E   S T O R Y', W / 2, 150); c.fillStyle = rgba(P.amber, 0.7); c.fillRect(W / 2 - 40 * k0, 172, 80 * k0, 3); c.restore();
  lines.forEach((ln, i) => card(c, ln, W / 2, 238 + i * 62, o.size || 44, pop(t, 0.7 + i * 0.9, 0.4), { band: false, hot: P.amber }));
  texture(c, t, 0.4);
  if (t > dur - 0.9) { c.fillStyle = rgba('#000000', seg(t, dur - 0.9, dur)); c.fillRect(0, 0, W, H); }
}
export const moralSfx = n => [[0.7, 'piano', { notes: [67, 72], gap: 0.3, gain: 0.6 }], ...(n > 1 ? [[1.6, 'piano', { notes: [76, 79, 84], gap: 0.18, gain: 0.7 }]] : [])];
// the light piano score: major key, drops out at the twist shot, comes back warm `back` s later, settles at the moral
export function lightMusic(tl, twistId, moralId, back = 4.6, o = {}) {
  const tw = tl.at(twistId).start, end = tl.at(moralId).start;
  return { root: 60, scale: 'major', prog: [0, 4, 5, 3], chord: 3.4, level: 0.19, bells: true, notes: 4, sparse: 0.22, warmth: 700, attack: 1.2, dyn: [[tw - 0.3, 0.06, 0.15], [tw + back, 1.15, 0.7], [end, 0.8, 0.5]], ...o };
}
// a shot list builder: text reels have no voice, so every shot lasts exactly d seconds
export function shotList() { const shots = []; shots.add = s => shots.push({ tail: 0, ...s, min: s.d, noSubs: true }); return shots; }
// the defaults every landscape text reel shares (spread into the story's export)
export const REEL = { landscape: true, bg: P.navyD, endCard: false, noFadeIn: true, coverPlain: true, handleAt: [22, 26], grade: null, vignette: 0.45, grain: 0.05, wipeCols: [P.amber, P.teal, P.coral, P.navy] };
