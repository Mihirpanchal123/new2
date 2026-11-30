// Shared pieces for the riddle series "एक मौका" (stories/sriddle1..5.mjs). Script: tools/psych-reels/scripts/riddles-ek-mauka.md.
// Same cinematic cel-shaded night look as the story reels (adult.mjs bodies, paw.mjs light helpers). Every riddle reel has the
// same parts: the series pill, HUD chips for the rules, a timer chip, the 3·2·1 countdown, the VHS rewind after the trap,
// number badges over characters, a slammed stamp, a torch, and the end-card question.
import { FONT } from './engine.mjs';
import { W, H, clamp, lerp, seg, ease, rng, rgba, rad, rr, circ, title, cel, INK, CORAL, AMBER, TEAL, glow, card, bigTitle } from './paw.mjs';

export const TAU = Math.PI * 2;
export const NAVY = '#0b1222', CREAM = '#f3e9d2';

// the series pill: "एक मौका · #01" (cover, hook, close)
export function seriesPill(c, x, y, n, k = 1, o = {}) {
  if (k <= 0) return;
  const txt = `एक मौका · #${String(n).padStart(2, '0')}`, size = o.size || 18;
  c.save(); c.translate(x, y); const s = ease.back(clamp(k)) * (o.s || 1); c.scale(s, s); c.globalAlpha *= clamp(k * 2);
  if (o.glow) glow(c, 0, 0, 170, AMBER, o.glow);
  c.font = `800 ${size}px ${FONT}`; const w = c.measureText(txt).width + size * 1.8, h = size * 1.8;
  rr(c, -w / 2, -h / 2, w, h, h / 2); c.fillStyle = AMBER; c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  c.fillStyle = NAVY; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 1);
  c.restore();
}
// a rule chip (cream, ink outline). Returns its width.
export function chipW(c, text, size = 15) { c.save(); c.font = `800 ${size}px ${FONT}`; const w = c.measureText(text).width + size * 1.5; c.restore(); return w; }
export function chip(c, x, y, text, k = 1, o = {}) {
  if (k <= 0) return;
  const size = o.size || 15, w = chipW(c, text, size), h = size * 1.8;
  c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 2);
  rr(c, -w / 2, -h / 2, w, h, h / 2); c.fillStyle = o.bg || 'rgba(243,233,210,0.95)'; c.fill(); c.lineWidth = 2; c.strokeStyle = o.ring || INK; c.stroke();
  c.font = `800 ${size}px ${FONT}`; c.fillStyle = o.col || NAVY; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 0, 1);
  c.restore();
}
// a centred row of chips: items = [{ text, k, ...chip options }]
export function chipRow(c, y, items, o = {}) {
  const gap = o.gap ?? 8, size = o.size || 15, ws = items.map(it => chipW(c, it.text, size)), tot = ws.reduce((a, b) => a + b, 0) + gap * (items.length - 1);
  let x = W / 2 - tot / 2;
  items.forEach((it, i) => { chip(c, x + ws[i] / 2, y, it.text, it.k ?? 1, { size, ...it }); x += ws[i] + gap; });
}
// the timer chip: elapsed / limit minutes, plus the rope's strands under it (one per minute; the last two are coral)
export function timerChip(c, x, y, el, lim, o = {}) {
  const k = o.k ?? 1; if (k <= 0) return;
  const done = Math.floor(el + 1e-6), over = el > lim + 1e-6, warn = el >= lim - 2 - 1e-6;
  const col = o.ok ? '#5fd3a8' : (over || warn) ? CORAL : AMBER;
  c.save(); c.translate(x, y);
  const s = ease.back(clamp(k)) * (o.pulse ? 1 + 0.07 * Math.max(0, Math.sin((o.t || 0) * 9)) : 1); c.scale(s, s); c.globalAlpha *= clamp(k * 2);
  const w = 206, h = 54;
  rr(c, -w / 2, -h / 2, w, h, 15); c.fillStyle = 'rgba(8,12,24,0.9)'; c.fill(); c.lineWidth = 2.6; c.strokeStyle = col; c.stroke();
  // a little stopwatch
  const cx = -w / 2 + 27; c.lineWidth = 3; c.strokeStyle = col; circ(c, cx, 2, 13); c.stroke();
  c.beginPath(); c.moveTo(cx, 2); c.lineTo(cx, -6); c.moveTo(cx, 2); c.lineTo(cx + 6, 6); c.moveTo(cx - 4, -14); c.lineTo(cx + 4, -14); c.stroke();
  c.textBaseline = 'middle'; c.font = `800 32px ${FONT}`; c.textAlign = 'right'; c.fillStyle = col; c.fillText(o.show ?? String(done), 20, 3);
  c.font = `800 16px ${FONT}`; c.textAlign = 'left'; c.fillStyle = '#e9e1d0'; c.fillText(`/ ${lim} मिनट`, 26, 4);
  if (o.mark === 'ok' || o.mark === 'x') {   // a tick or a cross in a disc just outside the right end
    const mx = w / 2 + 24; circ(c, mx, 0, 17); c.fillStyle = 'rgba(8,12,24,0.9)'; c.fill(); c.lineWidth = 2.6; c.strokeStyle = col; c.stroke();
    c.lineWidth = 4; c.lineCap = 'round'; c.beginPath();
    if (o.mark === 'ok') { c.moveTo(mx - 7, 2); c.lineTo(mx - 2, 8); c.lineTo(mx + 7, -6); } else { c.moveTo(mx - 6, -6); c.lineTo(mx + 6, 6); c.moveTo(mx + 6, -6); c.lineTo(mx - 6, 6); }
    c.stroke();
  }
  if (o.strands !== false) {   // the rope's strands: one per minute left
    const n = lim, sw = (w - 26) / n;
    for (let i = 0; i < n; i++) { const gone = i < Math.min(done, n); rr(c, -w / 2 + 13 + i * sw + 1, h / 2 + 6, sw - 2, 7, 2); c.fillStyle = gone ? 'rgba(255,255,255,0.1)' : (n - i <= 2 ? CORAL : '#d9c69a'); c.fill(); }
  }
  c.restore();
}
// a stamp slammed onto the frame (coral by default)
export function stamp(c, x, y, text, k, o = {}) {
  if (k <= 0) return;
  const col = o.col || CORAL, size = o.size || 30, s = lerp(1.9, 1, ease.out(clamp(k * 1.7)));
  c.save(); c.translate(x, y); c.rotate(o.rot ?? -0.07); c.scale(s, s); c.globalAlpha *= clamp(k * 3) * (o.alpha ?? 1);
  c.font = `800 ${size}px ${FONT}`; const w = c.measureText(text).width + size * 1.1, h = size * 1.65;
  rr(c, -w / 2, -h / 2, w, h, 8); c.fillStyle = 'rgba(10,8,14,0.55)'; c.fill(); c.lineWidth = 4; c.strokeStyle = col; c.stroke();
  rr(c, -w / 2 + 5, -h / 2 + 5, w - 10, h - 10, 5); c.lineWidth = 1.5; c.stroke();
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 0, 2);
  c.restore();
}
// a big red cross (a what-if that fails)
export function cross(c, x, y, r, k) {
  if (k <= 0) return; const p = clamp(k * 2);
  c.save(); c.lineCap = 'round';
  for (const [col, w] of [[INK, r * 0.34], [CORAL, r * 0.24]]) {
    c.strokeStyle = col; c.lineWidth = w; c.beginPath();
    c.moveTo(x - r, y - r); c.lineTo(lerp(x - r, x + r, clamp(p * 2)), lerp(y - r, y + r, clamp(p * 2)));
    if (p > 0.5) { c.moveTo(x + r, y - r); c.lineTo(lerp(x + r, x - r, clamp(p * 2 - 1)), lerp(y - r, y + r, clamp(p * 2 - 1))); }
    c.stroke();
  }
  c.restore();
}
// a number badge over a character's head
export function badge(c, x, y, txt, k = 1, o = {}) {
  if (k <= 0) return;
  const r = o.r || 15, s = ease.back(clamp(k)) * (o.s || 1);
  c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha *= clamp(k * 2);
  if (o.glow) glow(c, 0, 0, r * 4, o.col || AMBER, o.glow);
  c.beginPath(); c.moveTo(-r * 0.35, r * 0.8); c.lineTo(0, r * 1.45); c.lineTo(r * 0.35, r * 0.8); c.closePath(); c.fillStyle = o.col || AMBER; c.fill();   // a little pointer
  circ(c, 0, 0, r); c.fillStyle = o.bg || NAVY; c.fill(); c.lineWidth = r * 0.2; c.strokeStyle = o.col || AMBER; c.stroke();
  c.font = `800 ${r * (String(txt).length > 1 ? 0.98 : 1.18)}px ${FONT}`; c.fillStyle = o.txt || '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, r * 0.1);
  c.restore();
}
// the 3·2·1 countdown ("रोककर सोचिए"): the frame dims, a ring empties, one number per second
export function countdown(c, t, a, d = 3) {
  const k = seg(t, a, a + 0.25) * (1 - seg(t, a + d - 0.2, a + d)); if (k <= 0) return;
  c.save(); c.fillStyle = `rgba(3,5,12,${0.58 * k})`; c.fillRect(0, 0, W, H);
  const i = Math.min(2, Math.floor((t - a) / (d / 3))), local = (t - a) - i * d / 3, p = ease.back(clamp(local / 0.22));
  c.globalAlpha = k; c.translate(W / 2, 450);
  c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.arc(0, 0, 84, 0, TAU); c.strokeStyle = 'rgba(255,255,255,0.13)'; c.stroke();
  c.beginPath(); c.arc(0, 0, 84, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - clamp((t - a) / d))); c.strokeStyle = AMBER; c.stroke();
  c.save(); c.scale(0.55 + 0.45 * p, 0.55 + 0.45 * p); title(c, String(3 - i), 0, 8, 104, { col: AMBER }); c.restore();
  // a pause sign + "रोककर सोचिए"
  c.translate(0, 148); c.font = `800 27px ${FONT}`; const tw = c.measureText('रोककर सोचिए').width;
  const px = -tw / 2 - 26; c.fillStyle = '#fff'; rr(c, px - 9, -13, 7, 26, 2); c.fill(); rr(c, px + 3, -13, 7, 26, 2); c.fill();
  title(c, 'रोककर सोचिए', 16, 2, 27, { col: '#ffffff' });
  c.restore();
}
// the VHS rewind look over a frame: blue tint, scanlines, tracking noise, "◀◀ रीवाइंड"
export function vhs(c, t, k = 1, o = {}) {
  if (k <= 0) return;
  c.save();
  c.globalAlpha = 0.22 * k; c.fillStyle = '#20305e'; c.fillRect(0, 0, W, H);
  c.globalAlpha = 0.3 * k; c.fillStyle = '#000'; for (let y = 0; y < H; y += 4) c.fillRect(0, y, W, 1.6);
  const r = rng(Math.floor(t * 30) + 7); for (let i = 0; i < 6; i++) { const y = r() * H, h = 2 + r() * 9; c.globalAlpha = (0.15 + r() * 0.35) * k; c.fillStyle = r() < 0.6 ? '#e8f0ff' : CORAL; c.fillRect(0, y, W, h); }
  const by = (t * 700) % (H + 120) - 60; c.globalAlpha = 0.2 * k; c.fillStyle = '#d8e8ff'; c.fillRect(0, by, W, 30);
  if (o.label === false) { c.restore(); return; }
  c.globalAlpha = k; c.shadowColor = 'rgba(0,0,0,0.8)'; c.shadowBlur = 8; c.fillStyle = '#ffffff';   // "◀◀ रीवाइंड", centred under the HUD
  c.font = `800 38px ${FONT}`; const tw = c.measureText('रीवाइंड').width, x0 = W / 2 - (tw + 66) / 2, y0 = 318;
  c.beginPath(); for (const ox of [0, 26]) { c.moveTo(x0 + ox, y0); c.lineTo(x0 + 26 + ox, y0 - 17); c.lineTo(x0 + 26 + ox, y0 + 17); c.closePath(); } c.fill();
  c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('रीवाइंड', x0 + 66, y0 + 3);
  c.restore();
}
// a coral flash that decays (the snap / the failure)
export function flashRed(c, t, at, a = 0.55) { const fl = t >= at ? Math.exp(-(t - at) * 5) : 0; if (fl > 0.01) { c.fillStyle = rad(c, W / 2, H / 2, 120, 560, [[0, 'rgba(239,111,94,0)'], [1, `rgba(239,111,94,${a * fl})`]]); c.fillRect(0, 0, W, H); } }
export function flashCol(c, t, at, col, a = 0.45) { const fl = t >= at ? Math.exp(-(t - at) * 4) : 0; if (fl > 0.01) { c.fillStyle = rad(c, W / 2, H / 2, 120, 560, [[0, rgba(col, 0)], [1, rgba(col, a * fl)]]); c.fillRect(0, 0, W, H); } }
// a torch: the body at a hand, pointing along ang, and its beam (a warm cone, screen-blended)
export function torchBeam(c, x, y, ang, len = 260, spread = 0.3, a = 0.5) {
  if (a <= 0) return;
  c.save(); c.globalCompositeOperation = 'screen';
  c.fillStyle = rad(c, x, y, 4, len, [[0, rgba('#ffd890', a)], [0.6, rgba('#ffc870', a * 0.35)], [1, rgba('#ffc870', 0)]]);
  c.beginPath(); c.moveTo(x, y); c.arc(x, y, len, ang - spread, ang + spread); c.closePath(); c.fill(); c.restore();
}
export function torchBody(c, x, y, ang, s = 1, on = 1) {
  c.save(); c.translate(x, y); c.rotate(ang);
  cel(c, () => rr(c, -6 * s, -3.6 * s, 16 * s, 7.2 * s, 2 * s), '#3a3e48', '#22252c', [1, 0], 1.3);
  cel(c, () => rr(c, 9 * s, -5.2 * s, 7 * s, 10.4 * s, 2 * s), '#c8ccd4', '#8a8e98', [1, 0], 1.3);
  if (on > 0) { circ(c, 16 * s, 0, 4 * s); c.fillStyle = `rgba(255,246,208,${on})`; c.fill(); }
  c.restore();
  if (on > 0) glow(c, x + Math.cos(ang) * 16 * s, y + Math.sin(ang) * 16 * s, 34 * s, '#ffe2a0', 0.75 * on);
}
// the end card: a question and its options (cards), the series pill on top
export function endQuestion(c, t, a, q, opts, n, o = {}) {
  const k = seg(t, a, a + 0.4); if (k <= 0) return;
  c.save(); c.fillStyle = `rgba(4,6,12,${0.97 * k})`; c.fillRect(0, 0, W, H);
  glow(c, W / 2, 400, 360, o.glowCol || AMBER, 0.12 * k);
  seriesPill(c, W / 2, 196, n, seg(t, a, a + 0.35));
  bigTitle(c, q, W / 2, 300, 36, k, '#ffffff');
  const cols = o.cols || [TEAL, CORAL], gap = 150, x0 = W / 2 - (opts.length - 1) * gap / 2;
  opts.forEach((s, i) => card(c, x0 + i * gap, 410, s, seg(t, a + 0.35 + i * 0.2, a + 0.65 + i * 0.2), { size: 40, bg: cols[i % cols.length], col: '#ffffff' }));
  bigTitle(c, o.foot || 'कमेंट में लिखिए', W / 2, 520, 24, seg(t, a + 0.9, a + 1.3), '#d9d2c4');
  c.restore();
}
