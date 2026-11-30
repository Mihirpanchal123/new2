// The riddle-reel kit: everything the "एक मौका" riddle reels share in the user's reference format (Downloads/example2.mp4;
// see memory reference-riddle-reel). Bright flat cartoon pieces: paper-tag / tape labels, the flip counter, the red WRONG!
// stamp, comment bubbles, the trophy, the follower crowd, ✓FOLLOWING, the REWIND tag, confetti, the two corner mascots (cat,
// owl), the classroom chalkboard, the handle pill. Plus the shared script lines of the comment + follow "gates", their scenes,
// their sound effects, the scene sequencer and the reel config (voice, music, no subtitles, trimmed line edges).
// Used by stories/sriddle2..5.mjs and Season 2 (sriddle6a/6b...: questionFrame as frame 1 + cover, GATE_LINES({ short }), makeDraw loop).
// (sriddle1.mjs has its own copy of these pieces.)
import { FONT } from './engine.mjs';
import { W, H, clamp, lerp, seg, ease, E, rng, rgba, lin, rad, rr, ell, circ, poly, title, cel, S, INK, CORAL, AMBER, TEAL, glow, W_, BASE, prepLines } from './paw.mjs';
import { vhs, flashCol } from './riddle.mjs';

export const EN = '"Segoe UI Black", "Arial Black", "Segoe UI", sans-serif';
export const CHALK = '"Segoe Print", "Comic Sans MS", sans-serif';
export const NAV = '#1c2a4d', GOLD = '#f7c93b', RED = '#d32f2f', GRN = '#2e8b57', PAPER = '#f1e5c8';
export const two = n => String(Math.max(0, Math.floor(n + 1e-6))).padStart(2, '0');

// ---------------------------------------------------------------- labels
// a label: kind 'paper' (cream) | 'tape' (yellow) | 'red' | 'green' | 'white'. lines = string or array; o.cols = per-line colours
export function tag(c, x, y, lines, k, o = {}) {
  if (k <= 0) return; lines = [].concat(lines);
  const size = o.size || 25, kind = o.kind || 'paper';
  const bg = { paper: PAPER, tape: GOLD, red: '#c62828', green: GRN, white: '#ffffff' }[kind];
  const fg = kind === 'red' || kind === 'green' ? '#ffffff' : NAV;
  c.save(); c.font = `900 ${size}px ${EN}`;
  const w = Math.max(...lines.map(l => c.measureText(l).width)) + size * 1.3, h = lines.length * size * 1.2 + size * 0.75;
  const s = ease.back(clamp(k)); c.translate(x, y); c.rotate(o.rot ?? (kind === 'paper' ? -0.012 : 0.012)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 5; c.shadowBlur = 9;
  const r = rng(lines.join('').length * 7 + 1); c.beginPath(); c.moveTo(-w / 2, -h / 2);
  for (let i = 1; i <= 10; i++) c.lineTo(-w / 2 + w * i / 10, -h / 2 + (r() - 0.5) * 2.5);
  for (let i = 1; i <= 4; i++) c.lineTo(w / 2 + (r() - 0.5) * 2.5, -h / 2 + h * i / 4);
  for (let i = 9; i >= 0; i--) c.lineTo(-w / 2 + w * i / 10, h / 2 + (r() - 0.5) * 2.5);
  c.closePath(); c.fillStyle = bg; c.fill(); c.shadowColor = 'transparent';
  if (kind === 'tape') { c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(-w / 2, -h / 2, w, h * 0.28); }
  c.textAlign = 'center'; c.textBaseline = 'middle';
  lines.forEach((l, i) => { c.fillStyle = o.cols?.[i] || fg; c.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.2 + size * 0.04); });
  c.restore();
}
// the label slot at the top of the frame (like the reference)
export const topTag = (c, lines, k, o) => tag(c, W / 2, o?.y ?? 118, lines, k, o);
// the flip counter: [label] + black tiles; chg = seconds since the value changed (a quick flip)
export function flipC(c, x, y, label, str, k, o = {}) {
  if (k <= 0) return;
  c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  const tw = 36, th = 48, gap = 5, n = str.length; c.font = `900 15px ${EN}`; const lw = label ? c.measureText(label).width + 14 : 0;
  const w0 = lw + n * tw + (n - 1) * gap + 22, h0 = th + 14;
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 4; c.shadowBlur = 7; rr(c, -w0 / 2, -h0 / 2, w0, h0, 10); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
  if (label) { c.fillStyle = NAV; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(label, -w0 / 2 + 11, 1); }
  for (let i = 0; i < n; i++) {
    const x0 = -w0 / 2 + 11 + lw + i * (tw + gap), fl = o.chg != null ? clamp(o.chg / 0.16) : 1;
    c.save(); c.translate(x0 + tw / 2, 0); c.scale(1, 0.25 + 0.75 * fl);
    rr(c, -tw / 2, -th / 2, tw, th, 5); c.fillStyle = '#151515'; c.fill();
    c.font = `900 34px ${EN}`; c.fillStyle = o.col || '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(str[i], 0, 2);
    c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(-tw / 2, -1, tw, 2);
    c.restore();
  }
  c.restore();
}
// a red rubber stamp ("WRONG!"); o.col for a green "RIGHT!" etc.
export function redStamp(c, x, y, text, k, o = {}) {
  if (k <= 0) return; const s = lerp(1.9, 1, ease.out(clamp(k * 1.8)));
  c.save(); c.translate(x, y); c.rotate(o.rot ?? -0.12); c.scale(s, s); c.globalAlpha *= clamp(k * 3) * 0.95;
  c.font = `900 ${o.size || 44}px ${EN}`; const w = c.measureText(text).width + 34, col = o.col || '#e53935';
  c.strokeStyle = col; c.lineWidth = 4.5; rr(c, -w / 2, -36, w, 72, 6); c.stroke(); rr(c, -w / 2 + 6, -30, w - 12, 60, 4); c.lineWidth = 1.5; c.stroke();
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 0, 3);
  c.restore();
}
// comment bubbles with typing dots (pos = [[x, y], ...] to place them)
export const BUB = [[110, 470], [140, 548], [430, 492], [412, 572]];
export function bubbles(c, t, a, k = 1, pos = BUB) {
  pos.forEach(([x, y], i) => { const p = seg(t, a + i * 0.16, a + i * 0.16 + 0.3) * k; if (p <= 0) return;
    c.save(); c.translate(x, y); const s = ease.back(clamp(p)); c.scale(s, s); c.globalAlpha *= clamp(p * 3);
    c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowOffsetY = 4; c.shadowBlur = 6; rr(c, -38, -23, 76, 46, 13); c.fillStyle = '#ffffff'; c.fill(); c.shadowColor = 'transparent';
    const l = x < 270; c.beginPath(); c.moveTo(l ? -20 : 14, 20); c.lineTo(l ? -30 : 26, 37); c.lineTo(l ? -4 : 0, 20); c.fill();
    for (let j = 0; j < 3; j++) { const b = Math.max(0, Math.sin(t * 8 - j * 0.9)) * 3.5; circ(c, -15 + j * 15, -b, 4.6); c.fillStyle = NAV; c.fill(); }
    c.restore(); });
}
export function trophy(c, x, y, k) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  glow(c, 0, -10, 120, GOLD, 0.35);
  c.lineWidth = 9; c.strokeStyle = '#d9a520'; for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * 44, -36, 17, sd < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, sd < 0 ? Math.PI * 1.5 : Math.PI * 0.5); c.stroke(); }
  cel(c, () => { c.beginPath(); c.moveTo(-44, -58); c.lineTo(44, -58); c.quadraticCurveTo(46, 8, 0, 16); c.quadraticCurveTo(-46, 8, -44, -58); c.closePath(); }, '#f5c242', '#d9a520', [5, 0], 2.5);
  c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, -18, -34, 7, 16); c.fill();
  cel(c, () => rr(c, -7, 14, 14, 18, 2), '#d9a520', '#b8860b', [2, 0], 2);
  cel(c, () => rr(c, -38, 30, 76, 18, 4), '#8b5a2b', '#6b4020', [3, 0], 2);
  rr(c, -62, 52, 124, 26, 6); c.fillStyle = PAPER; c.fill(); c.font = `900 17px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('YOUR NAME', 0, 66);
  c.restore();
}
// the crowd of followers (3 rows in the lower half); fill 0..1; you 0..1 = the highlighted "YOU"
export const CROWD_COLS = ['#e53935', '#f2a33a', '#7e57c2', '#26a69a', '#ec407a', '#42a5f5'];
export function person2(c, x, y, s, col) {
  cel(c, () => rr(c, x - 11 * s, y - 2 * s, 22 * s, 30 * s, 9 * s), col, S(col, 0.3), [2, 0], 1.6);
  cel(c, () => circ(c, x, y - 12 * s, 11.5 * s), '#f1c27d', '#d9a066', [1.5, 0], 1.6);
  c.fillStyle = INK; circ(c, x - 4 * s, y - 13 * s, 1.6 * s); c.fill(); circ(c, x + 4 * s, y - 13 * s, 1.6 * s); c.fill();
  c.strokeStyle = INK; c.lineWidth = 1.3 * s; c.beginPath(); c.arc(x, y - 10 * s, 4 * s, 0.2, Math.PI - 0.2); c.stroke();
}
export function crowd(c, t, fill, you = 0, k = 1, y0 = 600) {
  if (k <= 0) return; c.save(); c.globalAlpha *= k;
  for (let r = 0; r < 3; r++) for (let q = 0; q < 9; q++) {
    const i = r * 9 + q, isYou = r === 1 && q === 4; if (isYou && you > 0) continue;
    const ord = rng(i * 13 + 5)(), p = clamp((fill - ord * 0.9) * 8); if (p <= 0) continue;
    const x = 78 + q * 48 + (r % 2) * 12, y = y0 + r * 54 + (1 - ease.back(p)) * 30 + Math.sin(t * 3 + i) * 1.5;
    c.save(); c.globalAlpha *= clamp(p * 2); person2(c, x, y, 1, CROWD_COLS[i % CROWD_COLS.length]); c.restore();
  }
  if (you > 0) { const x = 270, y = y0 + 50, s = 1.35 * ease.back(clamp(you));
    c.save(); circ(c, x, y - 2, 34 * s); c.lineWidth = 4; c.strokeStyle = GOLD; c.stroke(); glow(c, x, y, 80, GOLD, 0.3 * you); person2(c, x, y + 4, s, TEAL);
    c.font = `900 18px ${EN}`; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = NAV; c.strokeText('YOU', x, y - 40 * s); c.fillStyle = GOLD; c.fillText('YOU', x, y - 40 * s); c.restore(); }
  c.restore();
}
export function followBtn(c, x, y, k) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 4; c.shadowBlur = 8;
  rr(c, -104, -26, 208, 52, 26); c.fillStyle = '#c62828'; c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-76, 0); c.lineTo(-68, 9); c.lineTo(-54, -9); c.stroke();
  c.font = `900 22px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('FOLLOWING', -44, 2);
  rr(c, -92, 34, 184, 36, 18); c.fillStyle = '#1c2a6b'; c.fill();
  c.fillStyle = CORAL; circ(c, -70, 52, 5); c.fill();
  c.font = `800 16px ${EN}`; c.fillStyle = '#ffffff'; c.fillText('@unfiltered.80s', -58, 53);
  c.restore();
}
export function rewindTag(c, x, y, k) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3); c.rotate(-0.01);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 5; c.shadowBlur = 8; rr(c, -112, -28, 224, 56, 4); c.fillStyle = '#ffffff'; c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#d32f2f'; c.beginPath(); for (const ox of [0, 18]) { c.moveTo(-92 + ox, 0); c.lineTo(-74 + ox, -13); c.lineTo(-74 + ox, 13); c.closePath(); } c.fill();
  c.font = `900 30px ${EN}`; c.fillStyle = NAV; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('REWIND', -46, 2);
  c.restore();
}
export function confetti(c, t, a, k = 1) {
  if (t < a || k <= 0) return; const p = t - a;
  for (let i = 0; i < 70; i++) { const r = rng(i * 31 + 7), x = W / 2 + (r() - 0.5) * 120 + (r() - 0.5) * 900 * Math.min(1, p * 1.6), y = 380 - 300 * Math.min(1, p * 2) * r() + 520 * p * p * (0.4 + r());
    c.save(); c.globalAlpha = k * clamp(2.2 - p); c.translate(x, y); c.rotate(p * 8 * (r() - 0.5) + i); c.fillStyle = CROWD_COLS[i % 6]; c.fillRect(-4, -2.5, 8, 5); c.restore(); }
}
// the opening REWIND (after the end-state hook): VHS look + the REWIND tag
export function rewindFx(c, t, a, b) { const rw = seg(t, a, a + 0.05) * (1 - seg(t, b - 0.1, b)); if (rw > 0) { vhs(c, t, rw * 0.7, { label: false }); rewindTag(c, W / 2, 118, rw); } return rw > 0; }

// ---------------------------------------------------------------- the mascots (bottom corners): mood 'calm' | 'think' | 'shock' | 'happy'
export function cat(c, x, y, t, mood = 'calm') {
  c.save(); c.translate(x, y + Math.sin(t * 2.2) * 1.5);
  c.lineCap = 'round'; for (const [col, w] of [[INK, 9], ['#f08a3c', 6]]) { c.beginPath(); c.moveTo(18, -8); c.quadraticCurveTo(44, -20 + Math.sin(t * 3) * 8, 34, -46 + Math.sin(t * 3) * 6); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
  cel(c, () => ell(c, 0, -14, 24, 20), '#f08a3c', '#d06a28', [-3, 0], 2.2);
  cel(c, () => ell(c, 0, -8, 13, 12), '#ffe0c0', '#f0c8a0', [-1, 0], 1.6);
  for (const sd of [-1, 1]) cel(c, () => poly(c, [[sd * 8, -58], [sd * 22, -72], [sd * 23, -50]]), '#f08a3c', '#d06a28', [0, 0], 2.2);
  cel(c, () => circ(c, 0, -46, 21), '#f08a3c', '#d06a28', [-3, 0], 2.2);
  const big = mood === 'shock' ? 1.3 : 1, blink = (t % 3.3) < 0.12 && mood !== 'shock';
  for (const sd of [-1, 1]) { if (blink || mood === 'happy') { c.strokeStyle = INK; c.lineWidth = 2.4; c.beginPath(); c.arc(sd * 8, -46 + (mood === 'happy' ? 2 : 0), 4.5, mood === 'happy' ? Math.PI * 1.1 : 0.2, mood === 'happy' ? Math.PI * 1.9 : Math.PI - 0.2); c.stroke(); continue; }
    circ(c, sd * 8, -47, 6 * big); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke(); circ(c, sd * 8 + (mood === 'think' ? 2 : 0), -47 - (mood === 'think' ? 2 : 0), 3 * big); c.fillStyle = INK; c.fill(); }
  c.fillStyle = '#e06070'; poly(c, [[-3, -40], [3, -40], [0, -37]]); c.fill();
  c.strokeStyle = INK; c.lineWidth = 1.8; c.beginPath(); if (mood === 'shock') { ell(c, 0, -32, 3.5, 4.5); c.stroke(); } else { c.moveTo(-5, -35); c.quadraticCurveTo(-2, -32, 0, -35); c.quadraticCurveTo(2, -32, 5, -35); c.stroke(); }
  c.restore();
}
export function owl(c, x, y, t, mood = 'calm') {
  c.save(); c.translate(x, y + Math.sin(t * 2 + 1) * 1.5);
  cel(c, () => ell(c, 0, -34, 26, 34), '#8a5a3a', '#6a4028', [3, 0], 2.2);
  cel(c, () => ell(c, 0, -24, 16, 20), '#d9b48a', '#c09a70', [1, 0], 1.6);
  for (const sd of [-1, 1]) cel(c, () => ell(c, sd * 25, -30, 8, 18, sd * 0.25), '#6a4028', '#52301c', [0, 0], 2);
  for (const sd of [-1, 1]) cel(c, () => poly(c, [[sd * 10, -64], [sd * 22, -74], [sd * 20, -56]]), '#8a5a3a', '#6a4028', [0, 0], 2);
  const big = mood === 'shock' ? 1.25 : 1, blink = ((t + 1.6) % 3.7) < 0.12 && mood !== 'shock';
  for (const sd of [-1, 1]) { circ(c, sd * 11, -48, 11 * big); c.fillStyle = '#f6d36b'; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
    if (blink || mood === 'happy') { c.beginPath(); c.arc(sd * 11, -46, 6, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } else { circ(c, sd * 11 + (mood === 'think' ? -2 : 0), -48 - (mood === 'think' ? 2 : 0), 5 * big); c.fillStyle = INK; c.fill(); } }
  c.fillStyle = '#f08a3c'; poly(c, [[-4, -42], [4, -42], [0, -33]]); c.fill(); c.lineWidth = 1.4; c.strokeStyle = INK; c.stroke();
  c.fillStyle = '#f08a3c'; for (const sd of [-1, 1]) { ell(c, sd * 9, -1, 6, 3); c.fill(); }
  c.restore();
}
export function mascots(c, t, mood, y = 912) { cat(c, 54, y, t, mood); owl(c, 486, y, t, mood); }
export const handlePill = c => { c.save(); c.font = `800 13px ${EN}`; const w = c.measureText('@unfiltered.80s').width + 34; rr(c, 14, 60, w, 26, 13); c.fillStyle = 'rgba(12,18,34,0.82)'; c.fill(); c.fillStyle = CORAL; circ(c, 28, 73, 4.5); c.fill(); c.fillStyle = '#ffffff'; c.textBaseline = 'middle'; c.fillText('@unfiltered.80s', 38, 74); c.restore(); };

// ---------------------------------------------------------------- the classroom chalkboard (the solution scene)
// board area for content: x 36..504, y 88..400 (title "THE LOGIC" at y 118). Under the board (y ≈ 470): tags (THINK BACKWARDS, ANSWER).
export function classBg(c, t) {
  c.fillStyle = '#1d4f5c'; c.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 34) { c.fillStyle = 'rgba(0,0,0,0.13)'; c.fillRect(x, 0, 17, 470); }
  c.fillStyle = '#7a4a2b'; c.fillRect(0, 470, W, H - 470); c.fillStyle = '#9a6238'; c.fillRect(0, 462, W, 14);
  c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 2; for (let y = 506; y < H; y += 36) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  cel(c, () => rr(c, 18, 560, 52, 150, 6), '#6a3c22', '#55301a', [3, 0], 2.2);
  cel(c, () => rr(c, 22, 74, 496, 340, 10), '#7a4826', '#5a3218', [5, 0], 3);
  rr(c, 36, 88, 468, 312, 6); c.fillStyle = '#26372f'; c.fill();
  for (let i = 0; i < 14; i++) { const r = rng(i * 17 + 2); c.fillStyle = 'rgba(255,255,255,0.025)'; ell(c, 60 + r() * 420, 110 + r() * 260, 30 + r() * 50, 12 + r() * 20); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 8; i++) c.fillRect(56 + i * 56, 384, 34, 4);
  c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(270, 0); c.lineTo(270, 40); c.stroke();
  cel(c, () => poly(c, [[246, 66], [294, 66], [280, 40], [260, 40]]), '#e0a84a', '#c08830', [2, 0], 2);
  c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = lin(c, 0, 66, 0, 420, [[0, 'rgba(255,220,150,0.35)'], [1, 'rgba(255,220,150,0)']]); poly(c, [[250, 66], [290, 66], [420, 420], [120, 420]]); c.fill(); c.restore();
}
// chalk writing that appears left to right (p 0..1); o.align 'left' | 'center'; o.col
export function chalk(c, text, x, y, size, p, o = {}) {
  if (p <= 0) return; c.save(); c.font = `700 ${size}px ${o.font || CHALK}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
  const w = c.measureText(text).width, x0 = o.align === 'left' ? x : x - w / 2;
  c.beginPath(); c.rect(x0 - 4, y - size, (w + 8) * clamp(p), size * 2); c.clip();
  c.fillStyle = o.col || '#f4f1e8'; c.shadowColor = 'rgba(255,255,255,0.25)'; c.shadowBlur = 2; c.fillText(text, x, y); c.restore();
}
// Hindi words on the board (Devanagari needs a Devanagari font): chalk(..., { font: FONT })
export const DEVA = FONT;
export function chalkCircle(c, x, y, r, txt, col, p, o = {}) {
  if (p <= 0) return; c.save(); c.globalAlpha *= clamp(p * 2); c.translate(x, y); const s = ease.back(clamp(p)); c.scale(s, s);
  circ(c, 0, 0, r); c.fillStyle = o.fill || 'rgba(255,255,255,0.06)'; c.fill(); c.lineWidth = 4; c.strokeStyle = col; c.stroke();
  c.font = `700 ${r * (o.ts || 0.9)}px ${o.font || CHALK}`; c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 2); c.restore();
}
// the SOLUTION tape on the board, then THE LOGIC title (call at the start of the class scene)
export function logicTitle(c, t, s1) {
  tag(c, 150, 130, 'SOLUTION', seg(t, s1 - 0.1, s1 + 0.2) * (1 - seg(t, s1 + 0.9, s1 + 1.1)), { kind: 'tape', size: 26 });
  chalk(c, 'THE LOGIC', W / 2, 118, 24, seg(t, s1 + 1.0, s1 + 1.5), { col: GOLD });
}

// ---------------------------------------------------------------- the Hindi question frame (Season 2: frame 1 = the cover)
// The riddle itself in big Devanagari over the stage, so a muted viewer can read it at a glance.
// lines = [line, ...]; a line is a string or [[text, col], ...] segments (one keyword in GOLD). Fully drawn at k = 1
// (frame 1 must be complete: no ease-in). o.series = the pill above ("एक मौका · #06"), o.y = the headline centre,
// o.size = the largest size (each line shrinks to fit o.max px), o.band = false drops the dark band behind the text.
export function questionFrame(c, lines, k = 1, o = {}) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k);
  const y0 = o.y ?? 250, size0 = o.size || 58, lh = 1.28, maxW = o.max || 480;
  const segs = lines.map(l => typeof l === 'string' ? [[l, CREAM]] : l);
  // o.sizes = a max size per line (e.g. a smaller clue line above the big question)
  const sizes = segs.map((sg, i) => { const s0 = o.sizes?.[i] ?? size0; c.font = `900 ${s0}px ${FONT}`; const w = sg.reduce((s, [tx]) => s + c.measureText(tx).width, 0); return Math.min(s0, s0 * maxW / Math.max(1, w)); });
  const totalH = sizes.reduce((s, z) => s + z * lh, 0), top = y0 - totalH / 2;
  if (o.band !== false) { c.fillStyle = lin(c, 0, top - 80, 0, top + totalH + 40, [[0, 'rgba(8,14,32,0)'], [0.25, 'rgba(8,14,32,0.66)'], [0.8, 'rgba(8,14,32,0.66)'], [1, 'rgba(8,14,32,0)']]); c.fillRect(0, top - 80, W, totalH + 120); }
  if (o.series) {   // the series pill
    c.font = `800 17px ${FONT}`; const w = c.measureText(o.series).width + 34, py = top - 32;
    rr(c, W / 2 - w / 2, py - 15, w, 30, 15); c.fillStyle = AMBER; c.fill(); c.lineWidth = 2; c.strokeStyle = NAV; c.stroke();
    c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.series, W / 2, py + 1);
  }
  let y = top;
  segs.forEach((sg, i) => {
    const z = sizes[i]; y += z * lh / 2; c.font = `900 ${z}px ${FONT}`; c.textBaseline = 'middle'; c.textAlign = 'left'; c.lineJoin = 'round';
    const w = sg.reduce((s, [tx]) => s + c.measureText(tx).width, 0); let x = W / 2 - w / 2;
    for (const [tx, col] of sg) {
      c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillText(tx, x + z * 0.04, y + z * 0.07);
      c.strokeStyle = NAV; c.lineWidth = z * 0.22; c.strokeText(tx, x, y);
      c.fillStyle = col || CREAM; c.fillText(tx, x, y); x += c.measureText(tx).width;
    }
    y += z * lh / 2;
  });
  c.restore();
}
export const CREAM = '#fff7e6';

// ---------------------------------------------------------------- the shared script: the comment + follow gates (same words in every reel)
// GATE_LINES() = the full reference gate (comment → prize → 5 second task → crowd → join; ~15 s).
// GATE_LINES({ short: true }) = Season 2's short gate (~5 s): one comment line, then a silent 3·2·1 ("SOLUTION IN…").
// o.cmt replaces the comment line (e.g. 'अपना आंसर कमेंट्स में लिखो— बस एक नंबर।').
export const GATE_LINES = (o = {}) => o.short ? [
  { id: 'cmt', text: o.cmt || 'अपना जवाब कमेंट में लिखो— बस एक नंबर।', gap: 0.15 },
  { id: 'count', text: 'COUNT', silent: true, nosub: true, dur: o.countDur || 2.2, gap: 0.05 },
] : [
  { id: 'cmt', text: o.cmt ?? 'अपना आंसर कमेंट्स में लिखो।', gap: 0.15 },
  { id: 'prize', text: 'जो सबसे पहले सही जवाब देगा, उसका नाम कल की पहेली में लिया जाएगा।', gap: 0.15 },
  { id: 'task', text: 'सलूशन से पहले, 5 सेकंड का काम।', gap: 0.15 },
  { id: 'crowd', text: 'जो लोग रोज़ यहाँ पहेलियाँ सॉल्व करते हैं, उन्होंने फ़ॉलो कर रखा है।', gap: 0.15 },
  { id: 'join', text: 'तुम भी उनमें शामिल हो जाओ। फ़ॉलो करो, फिर सलूशन सुनो। चलो।', gap: 0.15 },
];
// the answer holds on the board ~1.4 s after the last step (put it right after the last solution line)
export const HOLD_LINE = () => ({ id: 'hold', text: 'ANSWER', silent: true, nosub: true, dur: 1.4, gap: 0.05 });
// the gate scenes, drawn over the reel's own empty stage: stage(c, t) draws the set (no people)
export function gateScenes(stage) {
  function sCta(c, t, L) {
    stage(c, t); c.fillStyle = 'rgba(10,20,40,0.25)'; c.fillRect(0, 0, W, H);
    const a = L.a('cmt'), p = L.a('prize'), nm = W_(L, 'prize', 'नाम', 2.4);
    topTag(c, ['WRITE YOUR ANSWER', 'IN THE COMMENTS'], seg(t, a - 0.1, a + 0.2) * (1 - seg(t, p - 0.1, p + 0.05)), { kind: 'tape', cols: [NAV, RED], size: 23 });
    bubbles(c, t, a + 0.2, 1 - seg(t, p - 0.1, p + 0.1));
    topTag(c, ['FIRST CORRECT', 'ANSWER'], seg(t, p - 0.05, p + 0.25) * (1 - seg(t, nm - 0.15, nm)));
    topTag(c, ['YOUR NAME IN', 'TOMORROW’S RIDDLE'], seg(t, nm - 0.1, nm + 0.2), { size: 23 });
    trophy(c, W / 2, 470, seg(t, p + 0.1, p + 0.45));
    mascots(c, t, 'happy');
  }
  function sFollow(c, t, L) {
    stage(c, t); c.fillStyle = 'rgba(10,20,40,0.25)'; c.fillRect(0, 0, W, H);
    const ta = L.a('task'), ca = L.a('crowd'), ja = L.a('join'), jb = L.b('join');
    topTag(c, '5 SECOND TASK', seg(t, ta - 0.1, ta + 0.2) * (1 - seg(t, ca - 0.1, ca + 0.05)), { kind: 'tape' });
    topTag(c, ['THEY ALREADY', 'FOLLOW'], seg(t, ca - 0.05, ca + 0.25) * (1 - seg(t, ja - 0.1, ja + 0.05)));
    topTag(c, 'JOIN THEM!', seg(t, ja - 0.05, ja + 0.25), { kind: 'tape' });
    crowd(c, t, seg(t, ca, L.b('crowd')), seg(t, ja + 0.2, ja + 0.6));
    if (t > ja - 0.1) { const st = Math.max(0.5, (jb - ja) / 5), left = 5 - Math.min(4, Math.floor((t - ja) / st)); flipC(c, W / 2, 222, '', two(left), seg(t, ja - 0.1, ja + 0.2), { chg: (t - ja) % st }); }
    followBtn(c, W / 2, 330, seg(t, ja + 0.8, ja + 1.1));
    mascots(c, t, 'happy');
  }
  // the short gate (GATE_LINES({ short: true })): WRITE YOUR ANSWER + bubbles while the line plays, then SOLUTION IN 03 → 01
  function sShort(c, t, L) {
    stage(c, t); c.fillStyle = 'rgba(10,20,40,0.25)'; c.fillRect(0, 0, W, H);
    const a = L.a('cmt'), ca = L.a('count'), cb = L.b('count'), step = (cb - ca) / 3;
    topTag(c, ['WRITE YOUR ANSWER', 'IN THE COMMENTS'], seg(t, a - 0.1, a + 0.2) * (1 - seg(t, ca - 0.1, ca + 0.05)), { kind: 'tape', cols: [NAV, RED], size: 23 });
    bubbles(c, t, a + 0.2, 1 - seg(t, cb - 0.2, cb));
    topTag(c, 'SOLUTION IN…', seg(t, ca - 0.05, ca + 0.2), { kind: 'tape' });
    if (t > ca - 0.05) { const n = 3 - Math.min(2, Math.floor((t - ca) / step)); flipC(c, W / 2, 222, '', two(n), seg(t, ca - 0.05, ca + 0.2), { chg: (t - ca) % step }); }
    mascots(c, t, 'think');
  }
  return { sCta, sFollow, sShort };
}
// the outro beat: "AND YOU?" + a quoted wrong guess, then bubbles + ✓FOLLOWING (draw over the reel's end-state stage)
export function outroBits(c, t, L, quote, o = {}) {
  const a = L.a('outro'), cm = W_(L, 'outro', 'कमेंट्स', 2.8);
  topTag(c, 'AND YOU?', seg(t, a - 0.1, a + 0.2), { kind: 'tape' });
  tag(c, W / 2, 196, quote, seg(t, a + 0.5, a + 0.8) * (1 - seg(t, cm - 0.1, cm + 0.1)), { size: o.qsize || 28 });
  bubbles(c, t, cm, 1, o.bub);
  followBtn(c, W / 2, o.btnY ?? 640, seg(t, cm + 0.6, cm + 0.9));
  mascots(c, t, 'happy');
}

// ---------------------------------------------------------------- sequencer, sound, config
// SCENES = [[line id where the scene starts, scene], ...]; hard = ids that cut hard (the class scene, the recap)
// o.loop = a scene drawn at t = 0 (the hook / question frame): the last o.loopDur seconds of the shot cross-fade into it,
// so the reel's last frame IS its first frame and the replay (endCard: false) loops without a seam.
export function makeDraw(K, SCENES, hard = ['sol1', 'recap'], o = {}) {
  const HARD = new Set(hard), ld = o.loopDur ?? 0.55;
  return function draw(c, t, Sh) {
    const L = { a: id => Sh.line(K[id]).a, b: id => Sh.line(K[id]).b, words: id => Sh.line(K[id]).words || [] };
    const starts = SCENES.map(([id], i) => (i === 0 ? -1 : L.a(id) - 0.15));
    let i = 0; while (i + 1 < SCENES.length && t >= starts[i + 1]) i++;
    const fade = i > 0 && !HARD.has(SCENES[i][0]) ? clamp((t - starts[i]) / 0.25) : 1;
    if (fade < 1) { c.save(); SCENES[i - 1][1](c, t, L); c.restore(); }
    c.save(); c.globalAlpha = fade; SCENES[i][1](c, t, L); c.restore();
    const lk = o.loop && Sh.dur ? ease.inOut(clamp((t - (Sh.dur - ld)) / (ld - 1 / 60))) : 0;
    if (lk > 0) { c.save(); c.globalAlpha = lk; o.loop(c, 0, L); c.restore(); }
  };
}
export const LS = (K, s) => ({ a: id => s.lines[K[id]].a, b: id => s.lines[K[id]].b, words: id => s.lines[K[id]].words || [] });
// the sound of the shared parts: the opening rewind, label pops, the gates, the class scene start, the outro
// rw0 = the time of the opening REWIND: a number, or s => time (Season 2: the rewind follows the spoken hook question).
// Works with the full gate or the short one (ids a reel doesn't have are skipped).
export function commonSfx(K, rw0, popIds) {
  const at = (s, id) => s.lines[K[id]].a, wS = (s, id, w, fb) => W_(LS(K, s), id, w, fb), has = id => K[id] != null;
  const rw = typeof rw0 === 'function' ? rw0 : () => rw0;
  return [
    [0.02, 'pop', { f: 600, gain: 0.3 }], [s => rw(s) - 0.02, 'glitch', { gain: 0.5 }], [s => rw(s), 'whoosh', { dur: 0.7, f: 2400, f2: 300, gain: 0.3 }],
    ...popIds.map(id => [s => at(s, id) - 0.05, 'pop', { f: 520, gain: 0.22 }]),
    [s => at(s, 'q') + 0.1, 'sparkle', { gain: 0.6 }],
    [s => at(s, 'cmt') + 0.2, 'typing', { n: 8, gain: 0.15 }],
    ...(has('prize') ? [[s => at(s, 'prize') + 0.15, 'chime', { gain: 0.8 }]] : []),
    ...(has('crowd') ? [[s => at(s, 'crowd'), 'applause', { dur: 2.5, gain: 0.08 }]] : []),
    ...(has('join') ? [[s => at(s, 'join'), 'tick', { n: 5, gap: 0.55, gain: 0.35 }], [s => at(s, 'join') + 0.8, 'notif', { gain: 0.6 }]] : []),
    ...(has('count') ? [0, 1, 2].map(i => [s => at(s, 'count') + i * (s.lines[K.count].b - s.lines[K.count].a) / 3, 'tick', { n: 1, gain: 0.45 }]) : []),
    [s => at(s, 'sol1') - 0.02, 'hit', { gain: 0.35 }], [s => at(s, 'sol1') + 1.0, 'scribble', { n: 8, gain: 0.07 }],
    [s => at(s, 'recap') - 0.02, 'hit', { gain: 0.3 }],
    [s => wS(s, 'outro', 'कमेंट्स', 2.8), 'typing', { n: 8, gain: 0.15 }], [s => wS(s, 'outro', 'कमेंट्स', 2.8) + 0.6, 'notif', { gain: 0.55 }],
    ...['cmt', 'prize', 'task', 'crowd', 'join', 'outro'].filter(has).map(id => [s => at(s, id) - 0.05, 'pop', { f: 520, gain: 0.22 }]),
  ];
}
// the reel config every riddle reel shares (pass the reel's own fields over it)
export const RIDDLE_BASE = {
  ...BASE,
  title: '', coverPlain: true, handle: false, trimVo: 0.08,
  bg: '#13295a', vignette: 0.3, grain: 0.02, grade: null,
  cover: 0.5,   // the opening end state
  overlay: (c, T) => handlePill(c),
  voices: { nar: { speaker: 'aditya_hi_conversational', model: 'bulbul:v4-flash', pace: 1.25, temperature: 0.55 } },
  music: { root: 55, scale: 'major', prog: [0, 4, 5, 3], chord: 2.4, level: 0.05, bells: true, pulse: true, warmth: 1500, duck: 0.45, attack: 0.4 },
};
export const shotBase = { id: 'r1', min: 0, lead: 0.05, tail: 0.6, gap: 0.05, noSubs: true };

// ---------------------------------------------------------------- Season 2: the short-gate reel (the #06 B format, approved 2026-11-26)
// hook (the spoken question over questionFrame = frame 1 + cover) → REWIND (in the hook line's gap: give hook gap 1.2) →
// set-up lines → q → most → wrong → GATE_LINES({ short: true, cmt }) → sol1 sol2 st1 st2 → HOLD_LINE() → recap → outro → the
// last 0.55 s dissolves into frame 1 (Instagram's replay loops). The story writes the scenes; this wires the rest.
//   cfg.LINES   the full script (include ...GATE_LINES({ short: true, cmt }) and HOLD_LINE())
//   cfg.scenes  { hook (frame 1, drawn at t = 0 for the loop), setup (from 'hook' to the gate), cls (the chalkboard, from
//               'sol1'), recap, outro }; cfg.stageEmpty = the set without people, under the gate
//   cfg.sfx(h)  extra effects; h = { at(s,id), bt(s,id), fr(s,id,f) (a fraction of a line), wS(s,id,word,fallback) }
//   cfg.popIds  lines whose start pops (default: every set-up line + q + most)
export const CMT_NUM = 'अपना आंसर कमेंट्स में लिखो— बस एक नंबर।', CMT_WORD = 'अपना आंसर कमेंट्स में लिखो— बस एक शब्द।';
export function shortReel(cfg) {
  const LINES = cfg.LINES, K = prepLines(LINES), sc = cfg.scenes;
  const { sShort } = gateScenes(cfg.stageEmpty);
  const SCENES = [['hook', sc.setup], ['cmt', sShort], ['sol1', sc.cls], ['recap', sc.recap], ['outro', sc.outro]];
  const at = (s, id) => s.lines[K[id]].a, bt = (s, id) => s.lines[K[id]].b;
  const h = { at, bt, fr: (s, id, f) => at(s, id) + (bt(s, id) - at(s, id)) * f, wS: (s, id, w, fb) => W_(LS(K, s), id, w, fb) };
  const iq = LINES.findIndex(l => l.id === 'q'), pops = cfg.popIds || [...LINES.slice(1, iq).map(l => l.id), 'q', 'most'];
  return { LINES, K, story: {
    ...RIDDLE_BASE, slug: cfg.slug, bg: cfg.bg || '#13295a', cover: 0.3,
    ambience: cfg.ambience || (tl => [{ type: 'room', from: 0, to: tl.total, gain: 0.1 }]),
    ...(cfg.extra || {}),
    shots: [{ ...shotBase, tail: 1.0, vo: LINES,
      sfx: [...commonSfx(K, s => bt(s, 'hook') + 0.02, pops), ...(cfg.sfx ? cfg.sfx(h) : []), [s => bt(s, 'outro') + 0.5, 'whoosh', { dur: 0.5, gain: 0.15 }]],
      draw: makeDraw(K, SCENES, ['sol1', 'recap'], { loop: sc.hook }) }],
  } };
}
