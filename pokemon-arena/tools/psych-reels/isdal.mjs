// Shared pieces for the 5-part series "The Isdal Woman" (stories/sisdal1..5.mjs), in the chalk horror look (horror.mjs).
// A real unsolved case: Norway 1970, a woman found burned in Isdalen near Bergen, every label removed, eight false names.
// Everything is drawn in engine.mjs's 540x960 space. G = the floor line.
import { G, R, box, line, ground, shade, blackout, glow, clock, rings, ghostOf, LOOK, VOICE,
  W, H, clamp, lerp, seg, ease, E, CH, stroke, circlePts, rectPts, fill, stick, text, label, question } from './horror.mjs';

export const TAU = Math.PI * 2, Y = CH.yellow, B = CH.blue, P = CH.pink, GR = CH.green, ORANGE = '#f2913d', GREY = '#9aa1ab', WIG = '#c98a5a';
export const has = (L, id) => L.b(id) - L.a(id) > 0.01;

// ---------------------------------------------------------------- her
// the woman: a stick figure with a bob of hair (a wig colour), a knee-length coat; o.hat, o.glasses, o.dark (a silhouette)
export function woman(c, t, x, y, h, o = {}) {
  const a = o.alpha ?? 1, p = o.p ?? 1, col = o.col || CH.chalk;
  const f = stick(c, { x, y, h, t, p, face: o.face || 'flat', look: o.look ?? 0, alpha: a, col, seed: o.seed ?? 301, pose: o.pose || (o.walking ? { walk: t * 7 + (o.ph || 0) } : {}) });
  const [hx, hy] = f.head, r = f.R, hc = o.hair || WIG;
  stroke(c, [[hx - r * 1.15, hy + r * 0.9], [hx - r * 1.2, hy - r * 0.2], ...circlePts(hx, hy - r * 0.15, r * 1.18, r * 1.05, Math.PI, 0.5, 12), [hx + r * 1.2, hy - r * 0.2], [hx + r * 1.15, hy + r * 0.9]], t, { p: seg(p, 0.2, 0.5), w: Math.max(2.4, h * 0.022), col: hc, seed: (o.seed ?? 301) + 60, alpha: a });
  const top = y - h, coat = [[x - 0.11 * h, top + 0.27 * h], [x + 0.11 * h, top + 0.27 * h], [x + 0.2 * h, y - 0.2 * h], [x - 0.2 * h, y - 0.2 * h], [x - 0.11 * h, top + 0.27 * h]];
  if (o.dark) fill(c, coat, '#000', 0.9 * a);
  stroke(c, coat, t, { p: seg(p, 0.4, 0.9), w: 2.2, col: o.coatCol || P, seed: (o.seed ?? 301) + 61, alpha: a });
  if (o.hat) stroke(c, [[hx - r * 1.7, hy - r * 0.75], [hx + r * 1.7, hy - r * 0.75], [hx + r * 0.8, hy - r * 0.95], [hx + r * 0.7, hy - r * 1.7], [hx - r * 0.7, hy - r * 1.7], [hx - r * 0.8, hy - r * 0.95]], t, { p, w: 2.4, col, seed: (o.seed ?? 301) + 62, alpha: a });
  if (o.glasses) { for (const s of [-1, 1]) { c.save(); c.globalAlpha *= a; c.beginPath(); c.ellipse(hx + s * r * 0.4, hy - r * 0.08, r * 0.3, r * 0.22, 0, 0, TAU); c.fillStyle = '#000'; c.fill(); c.restore(); } line(c, [hx - r * 0.12, hy - r * 0.1], [hx + r * 0.12, hy - r * 0.1], t, { w: 1.6, alpha: a, seed: 363 }); }
  return f;
}
// her outline with a question mark for a face: nobody knows who she is
export function unknownWoman(c, t, x, y, h, k = 1, o = {}) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k);
  const f = woman(c, t, x, y, h, { ...o, face: 'none' });
  fill(c, circlePts(f.head[0], f.head[1], f.R * 0.95), CH.board, 1); question(c, f.head[0], f.head[1] + 2, f.R * 1.6, t, 1, o.qcol || Y);
  c.restore(); return f;
}
// lying among the rocks: a grey outline (burned), smoke rising; drawn with restraint
export function lyingBody(c, t, x, y, h, o = {}) {
  const a = o.alpha ?? 1, p = o.p ?? 1;
  c.save(); c.translate(x, y); c.rotate(-Math.PI / 2); c.translate(-x, -y);
  stick(c, { x, y, h, t, p, face: 'none', col: GREY, alpha: a * 0.85, seed: o.seed ?? 311, pose: { armL: [-0.5, 0.6], armR: [0.3, -0.2] } });
  c.restore();
  if (o.embers > 0) { glow(c, x - h * 0.4, y, h * 0.8, '242,145,61', 0.16 * o.embers * (0.75 + 0.25 * Math.sin(t * 5))); }
  if (o.smoke > 0) smoke(c, x - h * 0.45, y - 10, t, o.smoke);
}
export function smoke(c, x, y, t, k = 1) { if (k <= 0) return; for (let i = 0; i < 4; i++) { const ph = (t * 0.35 + i / 4) % 1; stroke(c, circlePts(x + Math.sin(ph * 6 + i) * 12, y - ph * 120, 8 + ph * 22, 6 + ph * 14), t, { w: 1.6, col: CH.grey, seed: 321 + i, alpha: k * 0.5 * Math.sin(ph * Math.PI) }); } }
export function embers(c, x, y, t, k = 1) { if (k <= 0) return; glow(c, x, y, 60, '242,145,61', 0.3 * k * (0.7 + 0.3 * Math.sin(t * 7))); stroke(c, [[x - 30, y], [x - 10, y - 14], [x + 4, y - 4], [x + 18, y - 16], [x + 32, y]], t, { w: 2.4, col: ORANGE, seed: 331, alpha: k }); for (let i = 0; i < 5; i++) { const ph = (t * 0.8 + i * 0.21) % 1; c.beginPath(); c.arc(x - 20 + i * 10, y - 10 - ph * 50, 1.8, 0, TAU); c.fillStyle = `rgba(242,145,61,${k * (1 - ph)})`; c.fill(); } }

// ---------------------------------------------------------------- the valley
// Isdalen: two steep scree slopes meeting in a stony floor (G), boulders, a little mist
export function valley(c, t, p = 1, o = {}) {
  if (p <= 0) return;
  const L1 = [[0, 160], [80, 230], [150, 330], [200, 450], [240, G - 20]], R1 = [[540, 140], [470, 240], [400, 360], [350, 480], [310, G - 20]];
  fill(c, [[0, H], ...L1.map(([x, y]) => [x, y]), [240, G], [0, G]], '#060607', 0.7 * clamp(p * 2)); fill(c, [[540, H], ...R1.map(([x, y]) => [x, y]), [310, G], [540, G]], '#060607', 0.7 * clamp(p * 2));
  stroke(c, L1, t, { p, w: 2.8, seed: 341 }); stroke(c, R1, t, { p, w: 2.8, seed: 342 }); ground(c, t, p);
  rocks(c, t, seg(p, 0.4, 1), o.seed ?? 7);
  if (o.mist) for (let i = 0; i < 3; i++) { const x = ((t * 8 + i * 190) % 700) - 80; glow(c, x, G - 60 - i * 70, 120, '200,205,215', 0.05 * o.mist); }
}
export function rocks(c, t, p = 1, seed = 7) {
  if (p <= 0) return;
  for (const [x, y, s] of [[60, G, 26], [120, G, 16], [200, G, 30], [300, G, 20], [380, G, 34], [470, G, 22], [120, 430, 14], [420, 420, 16], [90, 330, 12], [440, 300, 12]]) {
    const pts = [[x - s, y], [x - s * 0.7, y - s * 0.6], [x - s * 0.1, y - s * 0.8], [x + s * 0.6, y - s * 0.55], [x + s, y]];
    fill(c, pts, '#0b0b0d', 0.95 * p); stroke(c, pts, t, { p, w: 2, seed: seed * 31 + x, alpha: 0.85 });
  }
}
// small props found at the scene
export function umbrella(c, x, y, s, t, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); stroke(c, [...circlePts(x, y, s, s * 0.5, Math.PI, 0.5, 14), [x - s, y], [x - s * 0.5, y - s * 0.1], [x, y], [x + s * 0.5, y - s * 0.1], [x + s, y]], t, { w: 2.4, seed: 351 }); stroke(c, [[x, y - s * 0.5], [x, y + s * 0.9], ...circlePts(x + s * 0.12, y + s * 0.9, s * 0.12, s * 0.12, Math.PI, -1, 6)], t, { w: 2.2, seed: 352 }); c.restore(); }
export function boots(c, x, y, s, t, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); for (const d of [0, s * 0.9]) stroke(c, [[x + d, y - s * 1.2], [x + d, y], [x + d + s * 0.7, y], [x + d + s * 0.7, y - s * 0.3], [x + d + s * 0.35, y - s * 0.4], [x + d + s * 0.35, y - s * 1.2], [x + d, y - s * 1.2]], t, { w: 2.2, seed: 353 + d, col: GR }); c.restore(); }
export function bottles(c, x, y, s, t, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); for (const [d, hh] of [[0, 1], [s * 0.7, 0.8]]) stroke(c, [[x + d - s * 0.08, y - s * hh], [x + d + s * 0.08, y - s * hh], [x + d + s * 0.08, y - s * hh * 0.75], [x + d + s * 0.22, y - s * hh * 0.6], [x + d + s * 0.22, y], [x + d - s * 0.22, y], [x + d - s * 0.22, y - s * hh * 0.6], [x + d - s * 0.08, y - s * hh * 0.75], [x + d - s * 0.08, y - s * hh]], t, { w: 2, seed: 355 + d, col: B }); c.restore(); }

// ---------------------------------------------------------------- her things
export function suitcase(c, x, y, w, h, t, o = {}) {
  const p = o.p ?? 1, a = o.alpha ?? 1; if (p <= 0) return;
  c.save(); c.globalAlpha *= a;
  const open = o.open ?? 0, sd = o.seed ?? 371;
  fill(c, rectPts(x - w / 2, y - h, w, h), '#0c0b0a', 0.9); stroke(c, rectPts(x - w / 2, y - h, w, h), t, { p, w: 2.8, seed: sd, col: o.col || '#d9c49a' });
  stroke(c, [[x - w * 0.15, y - h], [x - w * 0.15, y - h - 14], [x + w * 0.15, y - h - 14], [x + w * 0.15, y - h]], t, { p, w: 2.6, seed: sd + 1, col: o.col || '#d9c49a' });
  line(c, [x - w / 2, y - h * 0.5], [x + w / 2, y - h * 0.5], t, { p, w: 1.6, seed: sd + 2, alpha: 0.6, col: o.col || '#d9c49a' });
  if (open > 0) { const lid = y - h - open * h * 0.9; fill(c, [[x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2 - 8, lid], [x - w / 2 + 8, lid]], '#16130f', 0.9); stroke(c, [[x - w / 2, y - h], [x - w / 2 + 8, lid], [x + w / 2 - 8, lid], [x + w / 2, y - h]], t, { w: 2.6, seed: sd + 3, col: o.col || '#d9c49a' }); glow(c, x, y - h, w * 0.8, '245,200,76', 0.16 * open); }
  if (o.tag) { line(c, [x + w * 0.3, y - h - 10], [x + w * 0.42, y - h - 30], t, { w: 1.4, seed: sd + 4 }); label(c, o.tag, x + w * 0.5, y - h - 44, 14, t, { k: 1, seed: sd + 5 }); }
  c.restore();
}
export function wig(c, x, y, s, t, k = 1, col = WIG, seed = 381) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); const pts = [[x - s, y + s * 0.6], [x - s * 1.05, y - s * 0.1], ...circlePts(x, y - s * 0.15, s * 1.05, s * 0.9, Math.PI, 0.5, 14), [x + s * 1.05, y - s * 0.1], [x + s, y + s * 0.6]]; stroke(c, pts, t, { w: 3, col, seed }); for (let i = -2; i <= 2; i++) stroke(c, [[x + i * s * 0.3, y - s * 0.95 + Math.abs(i) * s * 0.12], [x + i * s * 0.45, y + s * 0.4]], t, { w: 1.4, col, seed: seed + 3 + i, alpha: 0.6 }); c.restore(); }
export function money(c, x, y, sym, t, k = 1, col = GR, seed = 391) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); c.translate(x, y); c.rotate((seed % 5 - 2) * 0.06); stroke(c, rectPts(-34, -17, 68, 34), t, { w: 2.2, col, seed }); stroke(c, circlePts(0, 0, 9), t, { w: 1.6, col, seed: seed + 1, alpha: 0.7 }); text(c, sym, -22, 1, 13, { col }); text(c, sym, 22, 1, 13, { col }); c.restore(); }
export function lipstick(c, x, y, s, t, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); stroke(c, rectPts(x - s * 0.25, y - s, s * 0.5, s), t, { w: 2.2, seed: 395 }); stroke(c, [[x - s * 0.18, y - s], [x - s * 0.18, y - s * 1.45], [x + s * 0.18, y - s * 1.25], [x + s * 0.18, y - s]], t, { w: 2.2, col: R, seed: 396 }); c.restore(); }
export function glasses(c, x, y, s, t, k = 1, col = CH.chalk) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); for (const d of [-1, 1]) stroke(c, circlePts(x + d * s * 0.6, y, s * 0.45, s * 0.36), t, { w: 2.4, col, seed: 397 + d }); line(c, [x - s * 0.15, y - 2], [x + s * 0.15, y - 2], t, { w: 2, col, seed: 399 }); c.restore(); }
// the notebook: a page with code-like entries (rows = strings); k = how many rows are written (can be fractional)
export function notebook(c, x, y, w, h, t, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return;
  fill(c, rectPts(x, y, w, h), '#121210', 0.92 * clamp(p * 2)); stroke(c, rectPts(x, y, w, h), t, { p, w: 2.6, seed: o.seed ?? 401 });
  for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(x + 2, y + 18 + i * (h - 30) / 5, 4, 0, TAU); c.strokeStyle = 'rgba(239,236,228,0.6)'; c.lineWidth = 1.6; c.stroke(); }
  (o.rows || []).forEach((s, i) => { const k = clamp((o.k ?? 99) - i); if (k <= 0) return; c.save(); c.beginPath(); c.rect(x + 14, y + 16 + i * 34, (w - 20) * k, 34); c.clip(); text(c, s, x + 20, y + 34 + i * 34, o.size || 22, { align: 'left', col: (o.cols && o.cols[i]) || CH.chalk }); c.restore(); });
}
// a hotel registration card: a name (or '?????'), struck out when it can't be verified
export function hotelCard(c, x, y, name, t, k = 1, o = {}) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); c.translate(x, y); c.rotate(o.rot ?? 0); const s = 0.85 + 0.15 * ease.back(clamp(k)); c.scale(s, s);
  fill(c, rectPts(-110, -46, 220, 92), '#15140f', 0.95); stroke(c, rectPts(-110, -46, 220, 92), t, { w: 2.4, seed: o.seed ?? 411, col: '#d9c49a' });
  text(c, o.head || 'HOTEL', -96, -28, 12, { align: 'left', col: CH.grey }); line(c, [-96, -16], [96, -16], t, { w: 1.2, seed: (o.seed ?? 411) + 1, alpha: 0.5 });
  text(c, name, 0, 10, o.size || 20, { col: o.col || CH.chalk });
  if (o.sub) text(c, o.sub, 0, 34, 13, { col: CH.grey });
  if (o.strike > 0) stroke(c, [[-100, 14], [100, 4]], t, { p: o.strike, w: 3.4, col: R, seed: (o.seed ?? 411) + 2 });
  c.restore();
}
// the hotel: a tall building, rows of windows; room 407 can light up
export function hotel(c, x, y, t, p = 1, o = {}) {
  if (p <= 0) return; const w = 200, h = 330, x0 = x - w / 2, y0 = y - h;
  fill(c, rectPts(x0, y0, w, h), '#08080a', 0.9 * clamp(p * 2)); box(c, x0, y0, w, h, t, { p, seed: 421 });
  label(c, o.name || 'HOTEL', x, y0 - 24, 16, t, { k: seg(p, 0.5, 1), seed: 422, col: Y });
  for (let r = 0; r < 6; r++) for (let k = 0; k < 4; k++) { const wx = x0 + 18 + k * 46, wy = y0 + 18 + r * 46, lit = o.lit && r === 1 && k === 2; if (lit) { fill(c, rectPts(wx, wy, 30, 28), Y, 0.5 * o.lit); glow(c, wx + 15, wy + 14, 70, '245,200,76', 0.25 * o.lit); } box(c, wx, wy, 30, 28, t, { p: seg(p, 0.3, 1), seed: 430 + r * 4 + k, w: 1.6 }); }
  box(c, x - 22, y - 50, 44, 50, t, { p, seed: 460, w: 2.2 });
  return { room: [x0 + 18 + 2 * 46 + 15, y0 + 18 + 46 + 14] };
}
export function station(c, x, y, t, p = 1) {
  if (p <= 0) return; const w = 300, h = 170;
  box(c, x - w / 2, y - h, w, h, t, { p, seed: 471 }); stroke(c, [[x - w / 2 - 14, y - h], [x, y - h - 70], [x + w / 2 + 14, y - h]], t, { p, w: 2.8, seed: 472 });
  stroke(c, circlePts(x, y - h - 26, 18), t, { p, w: 2.4, seed: 473 }); line(c, [x, y - h - 26], [x, y - h - 38], t, { p, w: 2, seed: 474 }); line(c, [x, y - h - 26], [x + 9, y - h - 26], t, { p, w: 2, seed: 475 });
  for (let i = 0; i < 3; i++) stroke(c, [[x - 110 + i * 80, y], [x - 110 + i * 80, y - 80], ...circlePts(x - 85 + i * 80, y - 80, 25, 25, Math.PI, 0.5, 8), [x - 60 + i * 80, y]], t, { p, w: 2.2, seed: 476 + i });
  text(c, 'BERGEN', x, y - h + 26, 22, { col: Y, alpha: seg(p, 0.5, 1) });
}
export function taxi(c, x, y, t, p = 1) { if (p <= 0) return; stroke(c, [[x - 60, y - 14], [x - 60, y - 36], [x - 34, y - 38], [x - 20, y - 60], [x + 24, y - 60], [x + 40, y - 38], [x + 64, y - 34], [x + 64, y - 14], [x - 60, y - 14]], t, { p, w: 2.6, col: Y, seed: 481 }); for (const d of [-36, 40]) stroke(c, circlePts(x + d, y - 12, 12), t, { p, w: 2.4, seed: 482 + d }); label(c, 'TAXI', x + 2, y - 72, 12, t, { k: p, col: Y, seed: 484 }); }
// a calendar page
export function calendar(c, x, y, top, big, t, k = 1, o = {}) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5);
  const w = o.w || 190, h = o.h || 170; box(c, x - w / 2, y - h / 2, w, h, t, { seed: o.seed ?? 491 }); line(c, [x - w / 2, y - h / 2 + 40], [x + w / 2, y - h / 2 + 40], t, { seed: (o.seed ?? 491) + 1 });
  for (const d of [-1, 1]) stroke(c, circlePts(x + d * w * 0.32, y - h / 2 - 6, 6, 10, Math.PI, 0.6, 8), t, { w: 2.2, seed: (o.seed ?? 491) + 2 + d });
  text(c, top, x, y - h / 2 + 21, 20); text(c, big, x, y + 22, o.size || 46, { col: o.col || Y });
  c.restore();
}
// Europe as a few city dots and her route between them (no coastlines: just where she went)
export const CITIES = { oslo: [300, 190, 'ओस्लो'], stav: [170, 230, 'स्टावेंगर'], bergen: [150, 160, 'बर्गन'], trond: [250, 110, 'ट्रॉन्डहाइम'], paris: [150, 470, 'पेरिस'], brus: [215, 405, 'ब्रसेल्स'], basel: [255, 520, 'बासेल'], rome: [340, 640, 'रोम'], hamb: [300, 330, 'हैम्बर्ग'], genev: [215, 560, 'जिनेवा'] };
export function europe(c, t, p = 1, o = {}) {
  if (p <= 0) return; c.save(); c.globalAlpha *= clamp(p * 1.5);
  if (o.curtain > 0) { for (let i = 0; i < 16; i++) line(c, [380 + Math.sin(i) * 8, 120 + i * 38], [384 + Math.sin(i + 1) * 8, 140 + i * 38], t, { col: R, w: 2.4, seed: 501 + i, alpha: o.curtain }); text(c, 'आयरन कर्टन', 450, 140, 16, { col: R, alpha: o.curtain }); }
  const route = o.route || [], rp = o.rp ?? 1;
  for (let i = 1; i < route.length; i++) { const k = clamp(rp * (route.length - 1) - (i - 1)); if (k <= 0) break; const [a, b] = [CITIES[route[i - 1]], CITIES[route[i]]]; const n = 10; for (let j = 0; j < n * k; j += 2) line(c, [lerp(a[0], b[0], j / n), lerp(a[1], b[1], j / n)], [lerp(a[0], b[0], Math.min(1, (j + 1) / n)), lerp(a[1], b[1], Math.min(1, (j + 1) / n))], t, { col: o.routeCol || Y, w: 2.2, seed: 520 + i * 10 + j }); }
  for (const [id, [x, y, name]] of Object.entries(CITIES)) { const hot = (o.hot || []).includes(id); c.beginPath(); c.arc(x, y, hot ? 6 : 4, 0, TAU); c.fillStyle = hot ? R : CH.chalk; c.fill(); if (!o.noNames) text(c, name, x + (x > 300 ? -10 : 10), y - 16, 18, { align: x > 300 ? 'right' : 'left', col: hot ? R : CH.chalk, alpha: hot ? 1 : 0.75 }); }
  c.restore();
}
// the body's evidence (Part 4): lungs with soot, a blood drop (CO), pills
export function lungs(c, x, y, s, t, k = 1, soot = 0) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); line(c, [x, y - s * 1.3], [x, y - s * 0.6], t, { w: 2.6, seed: 541 }); for (const d of [-1, 1]) { const pts = [[x + d * s * 0.12, y - s * 0.6], [x + d * s * 0.3, y - s * 0.9], ...circlePts(x + d * s * 0.55, y - s * 0.1, s * 0.42, s * 0.85, d > 0 ? -1.6 : -1.5, d > 0 ? 0.62 : -0.62, 14), [x + d * s * 0.12, y + s * 0.6], [x + d * s * 0.12, y - s * 0.6]]; if (soot > 0) fill(c, pts, '#3a3a3a', 0.7 * soot); stroke(c, pts, t, { w: 2.6, seed: 542 + d, col: P }); } if (soot > 0) for (let i = 0; i < 14; i++) { const a = i * 2.4, r = (i % 5) * s * 0.12; c.beginPath(); c.arc(x + (i % 2 ? 1 : -1) * (s * 0.5 + Math.cos(a) * r), y + Math.sin(a) * r * 1.5, 2.4, 0, TAU); c.fillStyle = `rgba(20,20,20,${soot})`; c.fill(); } c.restore(); }
export function drop(c, x, y, s, t, k = 1, txt = 'CO') { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); const pts = [[x, y - s * 1.4], ...circlePts(x, y, s, s, -0.6, 0.83, 16), [x, y - s * 1.4]]; fill(c, pts, R, 0.35); stroke(c, pts, t, { w: 2.6, col: R, seed: 551 }); text(c, txt, x, y + 2, s * 0.7, { col: CH.chalk }); c.restore(); }
export function pills(c, x, y, s, t, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); for (const [dx, dy] of [[0, 0], [s * 1.3, s * 0.4], [s * 0.5, s * 1.2]]) { stroke(c, circlePts(x + dx, y + dy, s * 0.5), t, { w: 2.2, seed: 561 + dx, col: CH.chalk }); line(c, [x + dx - s * 0.35, y + dy], [x + dx + s * 0.35, y + dy], t, { w: 1.6, seed: 563 + dx }); } c.restore(); }
// science (Part 5): a DNA ladder, a tooth
export function dna(c, x, y, h, t, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); const a = [], b = []; for (let i = 0; i <= 24; i++) { const yy = y - h / 2 + i * h / 24, ph = i * 0.5 + t * 1.5; a.push([x + Math.sin(ph) * 34, yy]); b.push([x - Math.sin(ph) * 34, yy]); if (i % 2 === 0) line(c, [x + Math.sin(ph) * 34, yy], [x - Math.sin(ph) * 34, yy], t, { w: 1.6, col: i % 4 ? B : P, seed: 571 + i, alpha: 0.8 }); } stroke(c, a, t, { w: 2.6, seed: 598 }); stroke(c, b, t, { w: 2.6, seed: 599 }); c.restore(); }
export function tooth(c, x, y, s, t, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); stroke(c, [[x - s, y - s * 0.6], [x - s * 0.7, y - s * 1.1], [x, y - s * 0.9], [x + s * 0.7, y - s * 1.1], [x + s, y - s * 0.6], [x + s * 0.8, y + s * 0.2], [x + s * 0.55, y + s * 1.2], [x + s * 0.2, y + s * 1.25], [x, y + s * 0.4], [x - s * 0.2, y + s * 1.25], [x - s * 0.55, y + s * 1.2], [x - s * 0.8, y + s * 0.2], [x - s, y - s * 0.6]], t, { w: 2.8, seed: 601 }); c.restore(); }
// a magnifying glass
export function magnifier(c, x, y, s, t, k = 1, col = CH.chalk) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); stroke(c, circlePts(x, y, s), t, { w: 3, col, seed: 611 }); line(c, [x + s * 0.7, y + s * 0.7], [x + s * 1.6, y + s * 1.6], t, { w: 5, col, seed: 612 }); c.restore(); }
// a clothing label being cut out (scissors + a red cross over the tag)
export function cutLabel(c, x, y, t, k = 1, cut = 0) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); stroke(c, rectPts(x - 40, y - 18, 80, 36), t, { w: 2.2, seed: 621 }); text(c, 'MADE IN ?', x, y + 1, 12, { col: CH.grey }); if (cut > 0) { stroke(c, [[x - 46, y - 24], [x + 46, y + 24]], t, { p: cut, w: 3.2, col: R, seed: 622 }); stroke(c, [[x + 46, y - 24], [x - 46, y + 24]], t, { p: seg(cut, 0.4, 1), w: 3.2, col: R, seed: 623 }); for (const d of [-1, 1]) stroke(c, circlePts(x + 60, y + d * 10 - 30, 7), t, { w: 2, seed: 624 + d, alpha: 1 - cut }); } c.restore(); }

// ---------------------------------------------------------------- series cards
// "भाग 2/5" in the top corner while a part opens; "भाग N जल्द…" when it ends
export function partTag(c, t, n, t0 = 0, dur = 3.5) { const k = seg(t, t0, t0 + 0.4) * (1 - seg(t, t0 + dur - 0.4, t0 + dur)); if (k > 0) label(c, `इसडाल वुमन • भाग ${n}/5`, 270, 70, 18, t, { k, col: Y, seed: 631 }); }
export function nextCard(c, t, L, n, id = 'ask') { const q = seg(t, L.a(id), L.a(id) + 0.4); if (q <= 0) return; blackout(c, 0.65 * q); label(c, n ? `भाग ${n} जल्द…` : 'समाप्त', 270, 400, 34, t, { k: q, col: n ? Y : R, seed: 641 }); if (n) text(c, 'फ़ॉलो करें, ताकि अगला भाग छूट न जाए', 270, 470, 18, { col: CH.grey, alpha: seg(t, L.a(id) + 0.5, L.a(id) + 0.9) }); }
// the series look: horror.mjs's, voiced by Sarvam (engine: null = make.mjs's Sarvam path, read in one take per part):
// Bulbul v4-flash's suspense narrator. To go back to ElevenLabs: engine: 'eleven', voices: { nar: { ...VOICE.nar, voice: '<name>' } }
export const SERIES = { ...LOOK, engine: null, voices: { nar: { speaker: 'mukul_hi_suspense', model: 'bulbul:v4-flash', pace: 1.15, temperature: 0.5 } } };
export const MUSIC = { root: 38, scale: 'phrygian', prog: [0, 1, 0, 6], chord: 6.5, level: 0.055, bells: false, pulse: false, warmth: 460, duck: 0.55, attack: 2 };
// the time of a word in a line, from the shot's lines (for sfx), with a fallback offset
export const wAt = (K, s, id, word, fb) => { const L = s.lines[K[id]]; const i = (L.words || []).findIndex(o => o.w.replace(/[^ऀ-ॿ\w:+]/g, '').includes(word)); return i >= 0 ? L.a + L.words[i].t : L.a + fb; };
export { G, R, box, line, ground, shade, blackout, glow, clock, rings, ghostOf, LOOK, VOICE, W, H, clamp, lerp, seg, ease, E, CH, stroke, circlePts, rectPts, fill, stick, text, label, question };
