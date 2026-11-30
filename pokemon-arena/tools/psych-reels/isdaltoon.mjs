// Shared pieces for the CARTOON version of the 5-part series "The Isdal Woman" (stories/sisdal1toon..5toon.mjs): the
// cel-shaded look of the skit remake (face.mjs + adult.mjs). Painting helpers, cards + titles, props, sets, the scene
// sequencer with the series tag and the end card. Characters: face.mjs WOMAN / FATHER / COP (busts), adult.mjs person().
import { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, ell, circ, blob, title, flash } from './engine.mjs';
import { person, walk, cel, S, accent } from './adult.mjs';
import { bust, WOMAN, FATHER, COP, X, keys, blink, headPt, INK } from './face.mjs';
import { wordAt } from './horror.mjs';

export const TAU = Math.PI * 2, RED = '#e0493f', GOLD = '#f2c14e', PAPER = '#efe4cc';
export const has = (L, id) => L.b(id) - L.a(id) > 0.01;

// ---------------------------------------------------------------- painting helpers
export const sky = (c, top, bot, y0 = 0, y1 = H) => { c.fillStyle = lin(c, 0, y0, 0, y1, [[0, top], [1, bot]]); c.fillRect(0, 0, W, H); };
export const fillPath = (c, pts, col, lw = 2.4, ol = INK) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = col; c.fill(); if (lw) { c.lineWidth = lw; c.strokeStyle = ol; c.lineJoin = 'round'; c.stroke(); } };
export function mountain(c, pts, col, shade, snow) {
  fillPath(c, pts, col, 2.2);
  // the shadow side: right of each peak
  c.save(); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.clip();
  for (let i = 1; i < pts.length - 1; i++) { const [px, py] = pts[i]; if (py < pts[i - 1][1] && py < pts[i + 1][1]) fillPath(c, [[px, py], [pts[i + 1][0], pts[i + 1][1]], [pts[i + 1][0], H], [px + 30, H]], shade, 0); }
  if (snow) for (let i = 1; i < pts.length - 1; i++) { const [px, py] = pts[i]; if (py < pts[i - 1][1] && py < pts[i + 1][1]) fillPath(c, [[px, py], [px + 26, py + 34], [px + 10, py + 28], [px - 4, py + 40], [px - 22, py + 30]], snow, 0); }
  c.restore();
}
export function boulder(c, x, y, s, seed = 1, col = '#5d626b') {
  const r = rng(seed), pts = []; for (let i = 0; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI, rr = s * (0.75 + r() * 0.35); pts.push([x + Math.cos(a) * rr * 1.25, y + Math.sin(a) * rr * 0.85]); }
  const path = () => { c.beginPath(); pts.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.closePath(); };
  cel(c, path, col, S(col, 0.45), [s * 0.25, -s * 0.1], 2.2);
}
export function bareTree(c, x, y, h, seed = 1) {
  const r = rng(seed); c.strokeStyle = '#2a2420'; c.lineCap = 'round';
  const br = (x0, y0, a, l, w, d) => { const x1 = x0 + Math.sin(a) * l, y1 = y0 - Math.cos(a) * l; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); if (d > 0) for (const s of [-1, 1]) br(x1, y1, a + s * (0.35 + r() * 0.3), l * 0.68, w * 0.62, d - 1); };
  br(x, y, (r() - 0.5) * 0.1, h * 0.42, h * 0.05, 4);
}
export function mist(c, t, y, k = 1, col = '230,234,240') { for (let i = 0; i < 4; i++) { const x = ((t * 10 + i * 170) % 760) - 110; c.fillStyle = rad(c, x, y + Math.sin(i * 2) * 30, 10, 170, [[0, `rgba(${col},${0.16 * k})`], [1, `rgba(${col},0)`]]); c.fillRect(x - 180, y - 180, 360, 360); } }
// a paper card with text; x: a red cross stamped over it (0..1)
export function card(c, x, y, txt, k, o = {}) {
  if (k <= 0) return; const s = ease.back(clamp(k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); c.scale(s, s); c.globalAlpha *= clamp(k * 2);
  c.font = `800 ${o.size || 26}px "Nirmala UI", sans-serif`; const w = c.measureText(txt).width + 34, h = (o.size || 26) * 1.7;
  c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 10; c.shadowOffsetY = 4; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 10); c.fillStyle = o.bg || PAPER; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke(); c.fillStyle = o.col || '#2a2030'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 2);
  if (o.x > 0) { const p = clamp(o.x); c.strokeStyle = RED; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(-w / 2 + 6, -h / 2 + 4); c.lineTo(lerp(-w / 2 + 6, w / 2 - 6, clamp(p * 2)), lerp(-h / 2 + 4, h / 2 - 4, clamp(p * 2))); c.stroke(); if (p > 0.5) { c.beginPath(); c.moveTo(w / 2 - 6, -h / 2 + 4); c.lineTo(lerp(w / 2 - 6, -w / 2 + 6, clamp(p * 2 - 1)), lerp(-h / 2 + 4, h / 2 - 4, clamp(p * 2 - 1))); c.stroke(); } }
  c.restore();
}
export const bigTitle = (c, txt, x, y, size, k, col = '#fff') => { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); const s = 0.7 + 0.3 * ease.back(clamp(k)); c.translate(x, y); c.scale(s, s); title(c, txt, 0, 0, size, { col, max: 470 }); c.restore(); };
export const pop = (T, a, d = 0.3) => seg(T, a, a + d);

// ---------------------------------------------------------------- props (cel)
export function sheetBody(c, x, y, t) {
  // a metal table, a body under a white sheet, a toe tag with a question mark
  cel(c, () => { c.beginPath(); c.rect(x - 190, y, 380, 18); }, '#8e98a6', '#5d6676', [0, -6], 2.2);
  for (const d of [-160, 160]) cel(c, () => { c.beginPath(); c.rect(x + d - 6, y + 18, 12, 140); }, '#6d7584', '#4b5260', [3, 0], 2);
  const sh = () => { c.beginPath(); c.moveTo(x - 180, y); c.bezierCurveTo(x - 180, y - 40, x - 140, y - 64, x - 110, y - 62); c.bezierCurveTo(x - 60, y - 58, x - 40, y - 40, x, y - 44); c.bezierCurveTo(x + 60, y - 50, x + 100, y - 38, x + 150, y - 34); c.bezierCurveTo(x + 175, y - 32, x + 186, y - 14, x + 186, y); c.closePath(); };
  cel(c, sh, '#e9edf2', '#aab4c4', [0, 10], 2.4);
  const sw = Math.sin(t * 2) * 0.08; c.save(); c.translate(x + 186, y - 12); c.rotate(0.3 + sw); c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 30); c.stroke();
  cel(c, () => { c.beginPath(); c.roundRect(-16, 30, 32, 44, 4); }, PAPER, '#c9b98f', [3, 0], 2); c.font = '900 26px "Segoe UI"'; c.fillStyle = RED; c.textAlign = 'center'; c.fillText('?', 0, 64); c.restore();
}
export function umbrella(c, x, y, s) { cel(c, () => { c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x, y - s * 1.1, x + s, y); c.quadraticCurveTo(x + s * 0.5, y - s * 0.2, x, y); c.quadraticCurveTo(x - s * 0.5, y - s * 0.2, x - s, y); c.closePath(); }, '#20232c', '#111318', [s * 0.2, 0], 2.2); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y - s * 0.55); c.lineTo(x + s * 0.3, y + s * 0.6); c.stroke(); }
export function boots(c, x, y, s) { for (const d of [0, s * 0.95]) cel(c, () => { c.beginPath(); c.moveTo(x + d, y - s * 1.3); c.lineTo(x + d, y); c.lineTo(x + d + s * 0.85, y); c.quadraticCurveTo(x + d + s * 0.9, y - s * 0.35, x + d + s * 0.4, y - s * 0.45); c.lineTo(x + d + s * 0.38, y - s * 1.3); c.closePath(); }, '#3f6a3a', '#2b4a28', [s * 0.15, 0], 2.2); }
export function bottle(c, x, y, s, col = '#4f8a6a') { cel(c, () => { c.beginPath(); c.moveTo(x - s * 0.1, y - s); c.lineTo(x + s * 0.1, y - s); c.lineTo(x + s * 0.1, y - s * 0.72); c.quadraticCurveTo(x + s * 0.28, y - s * 0.62, x + s * 0.28, y - s * 0.5); c.lineTo(x + s * 0.28, y); c.lineTo(x - s * 0.28, y); c.lineTo(x - s * 0.28, y - s * 0.5); c.quadraticCurveTo(x - s * 0.28, y - s * 0.62, x - s * 0.1, y - s * 0.72); c.closePath(); }, col, S(col, 0.4), [s * 0.1, 0], 2); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x - s * 0.18, y - s * 0.45, s * 0.06, s * 0.35); }
export function fireRemains(c, x, y, t, k = 1) {
  c.save(); c.globalAlpha *= k;
  c.fillStyle = rad(c, x, y - 4, 4, 70, [[0, `rgba(255,140,60,${0.45 + 0.15 * Math.sin(t * 7)})`], [1, 'rgba(255,140,60,0)']]); c.fillRect(x - 80, y - 80, 160, 120);
  for (const [dx, a] of [[-18, -0.3], [12, 0.25], [0, 0]]) { c.save(); c.translate(x + dx, y - 6); c.rotate(a); cel(c, () => { c.beginPath(); c.roundRect(-26, -6, 52, 12, 5); }, '#2a221e', '#16110f', [0, 3], 2); c.fillStyle = `rgba(255,120,40,${0.6 + 0.3 * Math.sin(t * 9 + dx)})`; c.fillRect(-10, -2, 14, 3); c.restore(); }
  for (let i = 0; i < 4; i++) { const ph = (t * 0.4 + i / 4) % 1; c.fillStyle = `rgba(170,170,175,${0.22 * Math.sin(ph * Math.PI)})`; c.beginPath(); c.arc(x + Math.sin(ph * 5 + i) * 16, y - 20 - ph * 140, 12 + ph * 26, 0, TAU); c.fill(); }
  c.restore();
}
export function suitcase(c, x, y, w, h, open = 0, col = '#8a5a34') {
  cel(c, () => { c.beginPath(); c.roundRect(x - w / 2, y - h, w, h, 8); }, col, S(col, 0.4), [w * 0.08, 0], 2.6);
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(x - w * 0.15, y - h); c.quadraticCurveTo(x, y - h - 20, x + w * 0.15, y - h); c.stroke();
  for (const d of [-0.32, 0.32]) { c.fillStyle = GOLD; c.fillRect(x + d * w - 5, y - h + 6, 10, 8); c.strokeRect(x + d * w - 5, y - h + 6, 10, 8); }
  c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(x - w / 2 + 4, y - h * 0.52, w - 8, 3);
  if (open > 0) { const lid = y - h - open * h * 0.85; cel(c, () => { c.beginPath(); c.moveTo(x - w / 2, y - h); c.lineTo(x - w / 2 + 10, lid); c.lineTo(x + w / 2 - 10, lid); c.lineTo(x + w / 2, y - h); c.closePath(); }, '#5a3a22', '#3a2414', [0, 4], 2.4); c.fillStyle = rad(c, x, y - h, 4, w, [[0, `rgba(255,220,140,${0.3 * open})`], [1, 'rgba(255,220,140,0)']]); c.fillRect(x - w, y - h - w, w * 2, w * 2); }
}
export function wigToon(c, x, y, s, col = '#3a2418') { cel(c, () => { c.beginPath(); c.moveTo(x - s, y + s * 0.7); c.lineTo(x - s * 1.1, y - s * 0.1); c.quadraticCurveTo(x - s, y - s * 1.1, x, y - s * 1.1); c.quadraticCurveTo(x + s, y - s * 1.1, x + s * 1.1, y - s * 0.1); c.lineTo(x + s, y + s * 0.7); c.lineTo(x + s * 0.6, y + s * 0.6); c.lineTo(x + s * 0.55, y - s * 0.2); c.lineTo(x - s * 0.55, y - s * 0.2); c.lineTo(x - s * 0.6, y + s * 0.6); c.closePath(); }, col, S(col, 0.4), [s * 0.15, 0], 2.2); }
export function note(c, x, y, sym, col, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); cel(c, () => { c.beginPath(); c.roundRect(-40, -20, 80, 40, 4); }, col, S(col, 0.3), [4, 0], 2); c.fillStyle = 'rgba(0,0,0,0.55)'; c.font = '800 15px "Segoe UI"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(sym, -22, 0); c.fillText(sym, 22, 0); c.beginPath(); c.arc(0, 0, 10, 0, TAU); c.strokeStyle = 'rgba(0,0,0,0.4)'; c.lineWidth = 1.5; c.stroke(); c.restore(); }
export function notebookToon(c, x, y, w, h, rows = [], k = 99) {
  cel(c, () => { c.beginPath(); c.roundRect(x, y, w, h, 6); }, '#3c3a52', '#26253a', [6, 0], 2.6);
  cel(c, () => { c.beginPath(); c.roundRect(x + 10, y + 8, w - 18, h - 16, 4); }, PAPER, '#d6c8a8', [0, 4], 1.6);
  c.strokeStyle = 'rgba(80,110,160,0.35)'; c.lineWidth = 1; for (let i = 1; i < 9; i++) { c.beginPath(); c.moveTo(x + 14, y + 8 + i * (h - 16) / 9); c.lineTo(x + w - 12, y + 8 + i * (h - 16) / 9); c.stroke(); }
  rows.forEach((s, i) => { const kk = clamp(k - i); if (kk <= 0) return; c.save(); c.beginPath(); c.rect(x + 18, y + 14 + i * (h - 16) / 6, (w - 30) * kk, (h - 16) / 6); c.clip(); c.font = `italic 700 ${Math.round(h / 9)}px "Segoe Print", "Segoe UI", sans-serif`; c.fillStyle = '#23305a'; c.textBaseline = 'middle'; c.fillText(s, x + 24, y + 14 + (i + 0.5) * (h - 16) / 6); c.restore(); });
}
export function stationBuilding(c, x, y, t) {
  cel(c, () => { c.beginPath(); c.rect(x - 200, y - 230, 400, 230); }, '#8c7d6c', '#6a5d50', [30, 0], 2.6);
  cel(c, () => { c.beginPath(); c.moveTo(x - 220, y - 230); c.lineTo(x, y - 330); c.lineTo(x + 220, y - 230); c.closePath(); }, '#5a3e36', '#3e2a24', [20, 0], 2.6);
  cel(c, () => circ(c, x, y - 268, 26), PAPER, '#cbbd9c', [3, 0], 2.4); c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y - 268); c.lineTo(x, y - 284); c.moveTo(x, y - 268); c.lineTo(x + 11, y - 268); c.stroke();
  for (let i = 0; i < 3; i++) { const ax = x - 130 + i * 130; cel(c, () => { c.beginPath(); c.moveTo(ax - 40, y); c.lineTo(ax - 40, y - 100); c.arc(ax, y - 100, 40, Math.PI, 0); c.lineTo(ax + 40, y); c.closePath(); }, '#2a2620', '#1b1814', [4, 0], 2.4); c.fillStyle = `rgba(255,205,120,${0.35 + 0.05 * Math.sin(t * 2 + i)})`; c.fillRect(ax - 34, y - 96, 68, 90); }
  c.font = '900 30px "Segoe UI"'; c.textAlign = 'center'; c.fillStyle = '#f5e6c4'; c.strokeStyle = INK; c.lineWidth = 5; c.strokeText('BERGEN', x, y - 180); c.fillText('BERGEN', x, y - 180);
}
// a detective's cork board: a map of Europe with pins and red string
export const PINS = { rome: [330, 640], basel: [255, 545], paris: [150, 500], brus: [205, 440], hamb: [300, 360], oslo: [330, 230], stav: [190, 270], bergen: [160, 190] };
export const PNAME = { rome: 'रोम', basel: 'बासेल', paris: 'पेरिस', brus: 'ब्रसेल्स', hamb: 'हैम्बर्ग', oslo: 'ओस्लो', stav: 'स्टावेंगर', bergen: 'बर्गन' };
export function corkBoard(c, t, rp, hot) {
  c.fillStyle = '#8a6a44'; c.fillRect(0, 0, W, H); const r = rng(5); for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(${60 + r() * 40},${40 + r() * 30},20,0.35)`; c.fillRect(r() * W, r() * H, 2, 2); }
  c.save(); c.translate(270, 430); c.rotate(-0.02); cel(c, () => { c.beginPath(); c.rect(-230, -330, 460, 600); }, '#e9dfc4', '#cdbf9c', [0, 8], 2.4);
  c.strokeStyle = 'rgba(80,110,150,0.25)'; c.lineWidth = 1; for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(i * 36, -330); c.lineTo(i * 36, 270); c.stroke(); c.beginPath(); c.moveTo(-230, i * 50 - 30); c.lineTo(230, i * 50 - 30); c.stroke(); }
  c.font = '800 20px "Nirmala UI"'; c.fillStyle = 'rgba(60,50,40,0.6)'; c.textAlign = 'center'; c.fillText('यूरोप', 0, -300); c.restore();
  const route = ['rome', 'basel', 'paris', 'brus', 'hamb', 'oslo', 'stav', 'bergen'];
  c.strokeStyle = '#c3262a'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath();
  for (let i = 1; i < route.length; i++) { const k = clamp(rp * (route.length - 1) - (i - 1)); if (k <= 0) break; const a = PINS[route[i - 1]], b = PINS[route[i]]; if (i === 1) c.moveTo(a[0], a[1]); c.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + Math.sin(k * Math.PI) * 10); } c.stroke();
  for (const [id, [x, y]] of Object.entries(PINS)) { c.font = '800 22px "Nirmala UI"'; c.fillStyle = '#3a2e24'; c.textAlign = 'left'; c.fillText(PNAME[id], x + 13, y + 20); c.beginPath(); c.arc(x, y, id === hot ? 9 : 7, 0, TAU); c.fillStyle = id === hot ? RED : '#e8c25a'; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
}

// a line object from L (for wordAt)
export const S_ = (L, id) => ({ a: L.a(id), b: L.b(id), words: L.words(id) });

// the sequencer (like horror.mjs's, but for full-frame painted scenes): each scene starts 0.2 s before its line and
// cross-fades over 0.3 s; the series tag and the "next part" card on top
export function sequenceToon(K, SC, part, next) {
  return function draw(c, t0, Sh) {
    const t = t0, L = { a: id => Sh.line(K[id]).a, b: id => Sh.line(K[id]).b, words: id => Sh.line(K[id]).words || [] };
    const starts = SC.map(([id], i) => (i === 0 ? -1 : L.a(id) - 0.2));
    let i = 0; while (i + 1 < SC.length && t0 >= starts[i + 1]) i++;
    const fade = i > 0 ? clamp((t0 - starts[i]) / 0.3) : 1;
    if (fade < 1) { c.save(); SC[i - 1][1](c, t, L); c.restore(); }   // the previous scene under the cross-fade
    c.save(); c.globalAlpha = fade; SC[i][1](c, t, L); c.restore();
    // the series tag + the end card
    const tg = seg(t, 0, 0.4) * (1 - seg(t, 3.1, 3.5));
    if (tg > 0) { c.save(); c.globalAlpha = tg; c.font = '800 18px "Nirmala UI"'; const w = c.measureText(`इसडाल वुमन • भाग ${part}/5`).width + 30; c.beginPath(); c.roundRect(270 - w / 2, 44, w, 36, 18); c.fillStyle = 'rgba(0,0,0,0.55)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 2; c.stroke(); c.fillStyle = GOLD; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`इसडाल वुमन • भाग ${part}/5`, 270, 63); c.restore(); }
    const q = seg(t, L.a('ask'), L.a('ask') + 0.4);
    if (q > 0) { c.fillStyle = `rgba(0,0,0,${0.7 * q})`; c.fillRect(0, 0, W, H); if (next) { bigTitle(c, `भाग ${next} जल्द…`, 270, 400, 52, q, GOLD); c.save(); c.globalAlpha = seg(t, L.a('ask') + 0.5, L.a('ask') + 0.9); c.font = '700 20px "Nirmala UI"'; c.fillStyle = '#ddd'; c.textAlign = 'center'; c.fillText('फ़ॉलो करें, ताकि अगला भाग छूट न जाए', 270, 470); c.restore(); } else { bigTitle(c, 'समाप्त', 270, 330, 56, q, RED); const lines = String(Sh.line(K.ask).text || '').split('\n'); c.save(); c.globalAlpha = seg(t, L.a('ask') + 0.4, L.a('ask') + 0.8); c.font = '800 26px "Nirmala UI"'; c.fillStyle = '#fff'; c.textAlign = 'center'; lines.forEach((ln, i) => c.fillText(ln, 270, 420 + i * 36)); c.restore(); } }
  };
}


// ---------------------------------------------------------------- props for parts 2–5
// a red rubber stamp that slams down (k 0..1)
export function stamp(c, x, y, txt, k, o = {}) {
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? -0.18); const s = 1.7 - 0.7 * ease.out(clamp(k * 1.6)); c.scale(s, s); c.globalAlpha *= clamp(k * 2.5);
  c.font = `900 ${o.size || 34}px "Nirmala UI", sans-serif`; const w = c.measureText(txt).width + 36, h = (o.size || 34) * 1.6;
  c.strokeStyle = o.col || RED; c.lineWidth = 5; c.strokeRect(-w / 2, -h / 2, w, h); c.strokeRect(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12);
  c.fillStyle = o.col || RED; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 2); c.restore();
}
// a calendar card: month on a red band, a big day (k = pop-in)
export function calendarCard(c, x, y, month, day, k, s = 1) {
  if (k <= 0) return; c.save(); c.translate(x, y); const sc = ease.back(clamp(k)) * s; c.scale(sc, sc); c.globalAlpha *= clamp(k * 2);
  cel(c, () => { c.beginPath(); c.roundRect(-110, -120, 220, 240, 14); }, PAPER, '#d6c8a8', [0, 8], 3);
  cel(c, () => { c.beginPath(); c.roundRect(-110, -120, 220, 60, [14, 14, 0, 0]); }, RED, '#a8302a', [0, 5], 3);
  c.font = '800 26px "Nirmala UI"'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(month, 0, -90);
  c.font = '900 92px "Segoe UI"'; c.fillStyle = '#2a2030'; c.fillText(day, 0, 30); c.restore();
}
// a hotel registration card: a little passport-style photo (the woman, maybe in another wig / shades), the name, fields
export function regCard(c, x, y, name, k, o = {}) {
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); const sc = (o.s || 1) * (0.7 + 0.3 * ease.back(clamp(k))); c.scale(sc, sc); c.globalAlpha *= clamp(k * 2);
  cel(c, () => { c.beginPath(); c.roundRect(-130, -78, 260, 156, 10); }, '#f4ecd8', '#d9cdb0', [0, 6], 2.4);
  c.font = '800 13px "Segoe UI"'; c.fillStyle = '#7a6a54'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(o.head || 'HOTEL • REGISTRATION', -116, -60);
  cel(c, () => { c.beginPath(); c.roundRect(-118, -44, 70, 92, 6); }, o.photoBg || '#b9c3cf', '#8f9aa8', [0, 4], 2);
  c.save(); c.beginPath(); c.roundRect(-118, -44, 70, 92, 6); c.clip();
  bust(c, WOMAN, { x: -83, y: 4, s: 46, t: o.t || 0, face: X(o.expr || 'neutral'), noBody: true, blink: 0, shades: o.shades ? 1 : 0 });
  if (o.wig) { c.globalCompositeOperation = 'color'; c.fillStyle = o.wig; c.fillRect(-118, -44, 70, 40); c.globalCompositeOperation = 'source-over'; }
  c.restore();
  c.font = `800 ${o.size || 17}px "Segoe UI", "Nirmala UI"`; c.fillStyle = '#23305a'; c.fillText(name, -36, -18);
  c.font = '600 12px "Segoe UI"'; c.fillStyle = '#7a6a54'; (o.fields || ['born: ?', 'from: ?']).forEach((f, i) => c.fillText(f, -36, 12 + i * 20));
  if (o.strike > 0) { c.strokeStyle = RED; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-120, -66); c.lineTo(lerp(-120, 120, clamp(o.strike)), lerp(-66, 66, clamp(o.strike))); c.stroke(); }
  c.restore();
}
// the hotel: a 1970s facade, rows of windows; one window (room 407) can light up; returns where that window is
export function hotelFacade(c, x, y, t, o = {}) {
  cel(c, () => { c.beginPath(); c.rect(x - 170, y - 520, 340, 520); }, '#a49480', '#7d6f5f', [36, 0], 2.6);
  cel(c, () => { c.beginPath(); c.rect(x - 186, y - 540, 372, 26); }, '#5a4c40', '#3e3430', [0, 6], 2.4);
  c.font = '900 26px "Segoe UI"'; c.textAlign = 'center'; c.fillStyle = '#f5e6c4'; c.strokeStyle = INK; c.lineWidth = 5; c.strokeText(o.name || 'HOTEL', x, y - 560); c.fillText(o.name || 'HOTEL', x, y - 560);
  let room = null;
  for (let r = 0; r < 6; r++) for (let k = 0; k < 4; k++) {
    const wx = x - 140 + k * 74, wy = y - 490 + r * 70, lit = o.lit > 0 && r === 1 && k === 2;
    cel(c, () => { c.beginPath(); c.rect(wx, wy, 52, 46); }, lit ? '#ffd98a' : '#2c3a4e', lit ? '#e8b85a' : '#1d2736', [0, 6], 2);
    if (lit) { room = [wx + 26, wy + 23]; c.fillStyle = rad(c, wx + 26, wy + 23, 4, 110, [[0, `rgba(255,210,120,${0.45 * o.lit})`], [1, 'rgba(255,210,120,0)']]); c.fillRect(wx - 90, wy - 90, 230, 230); if (o.label !== false) { c.font = '900 22px "Segoe UI"'; c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; c.strokeText('407', wx + 26, wy - 14); c.fillText('407', wx + 26, wy - 14); } }
  }
  cel(c, () => { c.beginPath(); c.rect(x - 40, y - 90, 80, 90); }, '#4a3424', '#33231a', [6, 0], 2.4);
  c.fillStyle = 'rgba(255,215,150,0.35)'; c.fillRect(x - 32, y - 84, 64, 70);
  return { room: room || [x - 140 + 2 * 74 + 26, y - 490 + 70 + 23] };
}
// a 1970s taxi (side view), facing right; x = its middle, y = the road
export function taxiToon(c, x, y, t, o = {}) {
  const b = Math.sin(t * 18) * (o.moving ? 1.2 : 0);
  c.save(); c.translate(x, y + b);
  cel(c, () => { c.beginPath(); c.moveTo(-120, -20); c.lineTo(-118, -58); c.lineTo(-70, -62); c.lineTo(-44, -104); c.lineTo(46, -104); c.lineTo(78, -62); c.lineTo(120, -56); c.lineTo(122, -20); c.closePath(); }, '#e8c24a', '#c49a2a', [0, 8], 2.6);
  for (const [a, bb] of [[-38, -8], [0, 44]]) cel(c, () => { c.beginPath(); c.moveTo(a + (a < 0 ? -2 : 4), -96); c.lineTo(bb + (bb > 40 ? -4 : 0), -96); c.lineTo(bb + 20, -64); c.lineTo(a - 18, -64); c.closePath(); }, '#9fc4dc', '#7aa2bc', [0, 4], 2);
  c.fillStyle = '#2a2030'; c.fillRect(-14, -124, 28, 18); c.font = '900 11px "Segoe UI"'; c.fillStyle = GOLD; c.textAlign = 'center'; c.fillText('TAXI', 0, -111);
  for (const d of [-74, 76]) { cel(c, () => circ(c, d, -18, 22), '#1a1a1e', '#0e0e10', [3, 0], 2.4); circ(c, d, -18, 9); c.fillStyle = '#8a8a90'; c.fill(); }
  c.fillStyle = 'rgba(255,240,180,0.9)'; c.fillRect(114, -50, 8, 10);
  c.restore();
}
// a timeline of days (d0..d1 labels), with a blank gap between gapA and gapB (indices) full of question marks
export function timelineBar(c, x0, x1, y, days, k, gap = null, t = 0) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2);
  const n = days.length, dx = (x1 - x0) / (n - 1), shown = k * n;
  c.strokeStyle = '#e9e1cf'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y); c.lineTo(lerp(x0, x1, clamp(k)), y); c.stroke();
  days.forEach((d, i) => { if (i > shown) return; const x = x0 + i * dx, inGap = gap && i > gap[0] && i < gap[1]; circ(c, x, y, inGap ? 7 : 11); c.fillStyle = inGap ? '#555' : (i === n - 1 ? RED : GOLD); c.fill(); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke(); c.font = '800 18px "Nirmala UI"'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(d, x, y + 34); if (inGap) { c.font = '900 22px "Segoe UI"'; c.fillStyle = `rgba(242,193,78,${0.6 + 0.4 * Math.sin(t * 4 + i)})`; c.fillText('?', x, y - 22); } });
  c.restore();
}
// the body's evidence (diagrams only): lungs with soot, a blood drop with CO, two pills
export function lungsToon(c, x, y, s, soot = 0) {
  cel(c, () => { c.beginPath(); c.roundRect(x - s * 0.06, y - s * 1.1, s * 0.12, s * 0.5, 4); }, '#e7b4b4', '#c89090', [2, 0], 2.2);
  for (const d of [-1, 1]) {
    const path = () => { c.beginPath(); c.moveTo(x + d * s * 0.08, y - s * 0.62); c.bezierCurveTo(x + d * s * 0.9, y - s * 0.9, x + d * s * 0.95, y + s * 0.55, x + d * s * 0.45, y + s * 0.7); c.bezierCurveTo(x + d * s * 0.15, y + s * 0.72, x + d * s * 0.1, y + s * 0.2, x + d * s * 0.08, y - s * 0.62); c.closePath(); };
    cel(c, path, '#e89aa0', '#c27078', [d * s * 0.08, 0], 2.6);
    if (soot > 0) { c.save(); path(); c.clip(); const r = rng(d > 0 ? 3 : 4); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(30,26,28,${0.55 * soot})`; c.beginPath(); c.arc(x + d * s * (0.15 + r() * 0.75), y - s * 0.6 + r() * s * 1.25, 3 + r() * 6, 0, TAU); c.fill(); } c.restore(); }
  }
}
export function coDrop(c, x, y, s, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); const sc = ease.back(clamp(k)); c.translate(x, y); c.scale(sc, sc); cel(c, () => { c.beginPath(); c.moveTo(0, -s * 1.4); c.bezierCurveTo(s * 0.9, -s * 0.3, s, s * 0.9, 0, s); c.bezierCurveTo(-s, s * 0.9, -s * 0.9, -s * 0.3, 0, -s * 1.4); c.closePath(); }, '#c63a3a', '#962626', [s * 0.2, 0], 2.6); c.font = `900 ${s * 0.75}px "Segoe UI"`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CO', 0, s * 0.15); c.restore(); }
export function pillsToon(c, x, y, s, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); for (const [dx, dy, a, col] of [[0, 0, 0.4, '#e9e3d6'], [s * 1.5, s * 0.5, -0.5, '#e8c24a']]) { c.save(); c.translate(x + dx, y + dy); c.rotate(a); cel(c, () => { c.beginPath(); c.roundRect(-s, -s * 0.42, s * 2, s * 0.84, s * 0.42); }, col, S(col, 0.3), [0, 3], 2.2); c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -s * 0.42); c.lineTo(0, s * 0.42); c.stroke(); c.restore(); } c.restore(); }
// the Iron Curtain across the cork-board map (x ≈ 380): a red barbed line
export function ironCurtain(c, t, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); c.strokeStyle = '#b3201f'; c.lineWidth = 5; c.beginPath(); for (let y = 120; y <= 780 * clamp(k) + 120 * (1 - clamp(k)); y += 10) { const x = 385 + Math.sin(y * 0.03) * 14; y === 120 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); for (let y = 140; y < 780 * clamp(k); y += 40) { const x = 385 + Math.sin(y * 0.03) * 14; c.beginPath(); c.moveTo(x - 9, y - 6); c.lineTo(x + 9, y + 6); c.moveTo(x + 9, y - 6); c.lineTo(x - 9, y + 6); c.stroke(); } c.font = '900 20px "Nirmala UI"'; c.fillStyle = '#b3201f'; c.textAlign = 'center'; c.fillText('आयरन कर्टन', 455, 120); c.restore(); }
// the woman as a Cold-War spy: trench-coat collar up, a fedora, sunglasses (a bust); P like bust()'s
export function womanSpy(c, P) {
  bust(c, WOMAN, { ...P, shades: P.shades ?? 1 });
  const [hx, hy] = headPt(WOMAN, P, 0, -0.42), s = P.s, yaw = P.yaw || 0;
  c.save(); c.translate(hx, hy); c.rotate(P.tilt || 0);
  cel(c, () => { c.beginPath(); c.ellipse(yaw * s * 0.05, s * 0.02, s * 0.62, s * 0.1, 0, 0, TAU); }, '#2b2a33', '#1a1920', [0, 4], 2.6);
  cel(c, () => { c.beginPath(); c.moveTo(-s * 0.34 + yaw * s * 0.08, 0); c.quadraticCurveTo(-s * 0.36, -s * 0.36, yaw * s * 0.08, -s * 0.34); c.quadraticCurveTo(s * 0.36, -s * 0.36, s * 0.34 + yaw * s * 0.08, 0); c.closePath(); }, '#33323c', '#22212a', [s * 0.05, 0], 2.6);
  c.fillStyle = '#6e2b33'; c.fillRect(-s * 0.33 + yaw * s * 0.08, -s * 0.09, s * 0.66, s * 0.06);
  c.restore();
}
// DNA (a twisting ladder) and a tooth
export function dnaToon(c, x, y, h, t, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); for (let i = 0; i <= 26; i++) { const yy = y - h / 2 + i * h / 26, ph = i * 0.45 + t * 1.6, a = Math.sin(ph) * 50, b = -a; if (i % 2 === 0) { c.strokeStyle = i % 4 ? '#7ab8e8' : '#e88aa8'; c.lineWidth = 5; c.beginPath(); c.moveTo(x + a, yy); c.lineTo(x + b, yy); c.stroke(); } for (const [xx, col] of [[a, '#e9e1cf'], [b, '#f2c14e']]) { circ(c, x + xx, yy, 7); c.fillStyle = col; c.fill(); c.lineWidth = 1.8; c.strokeStyle = INK; c.stroke(); } } c.restore(); }
export function toothToon(c, x, y, s, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); const sc = ease.back(clamp(k)); c.translate(x, y); c.scale(sc, sc); cel(c, () => { c.beginPath(); c.moveTo(-s, -s * 0.6); c.quadraticCurveTo(-s * 0.9, -s * 1.15, -s * 0.35, -s * 1.05); c.quadraticCurveTo(0, -s * 0.85, s * 0.35, -s * 1.05); c.quadraticCurveTo(s * 0.9, -s * 1.15, s, -s * 0.6); c.quadraticCurveTo(s * 0.95, s * 0.1, s * 0.6, s * 1.2); c.quadraticCurveTo(s * 0.35, s * 1.3, s * 0.2, s * 0.5); c.quadraticCurveTo(0, s * 0.3, -s * 0.2, s * 0.5); c.quadraticCurveTo(-s * 0.35, s * 1.3, -s * 0.6, s * 1.2); c.quadraticCurveTo(-s * 0.95, s * 0.1, -s, -s * 0.6); c.closePath(); }, '#f3efe4', '#cfc8b6', [s * 0.15, 0], 2.8); c.restore(); }

// re-exported for the stories
export { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, ell, circ, blob, title, flash, person, walk, cel, S, accent, bust, WOMAN, FATHER, COP, X, keys, blink, headPt, INK, wordAt };
