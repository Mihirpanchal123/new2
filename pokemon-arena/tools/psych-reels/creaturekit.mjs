// Pixel-art kit for the creature merge reel (stories/smerge1.mjs): 8 ORIGINAL chubby creatures (egg -> dragon), the
// glass egg they fall into, a pixel night landscape, the portal, the level ladder and pixel FX layers.
// Everything is drawn with ordinary canvas shapes on a tiny canvas, then "pixelized": colours snapped to a palette,
// soft edges cut, and a 1-pixel dark outline added - then shown 3x bigger without smoothing (one art pixel = 3 logical
// px = 6 real px), the chunky look of the Mystery-Dungeon-style sprites. No sprite files, no copyrighted characters.
import { clamp, hex } from './engine.mjs';
import { RADII, EGG, eggPt } from './mergesim.mjs';

export const PXL = 3;                    // logical px per art pixel
export const AW = 180, AH = 320;         // the frame in art pixels (540 x 960 / 3)
export const OLC = '#1a1222';            // outline colour
const TAU = Math.PI * 2;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// draw(g) with smooth shapes, then snap to `pal`, cut soft edges and outline (o.outline: colour or false)
export function pixelize(w, h, draw, pal, o = {}) {
  const cv = mk(w, h), g = cv.getContext('2d', { willReadFrequently: true });
  draw(g);
  const id = g.getImageData(0, 0, w, h), d = id.data, P = [...new Set(pal)].map(hex), solid = new Uint8Array(w * h);
  for (let p = 0, i = 0; p < w * h; p++, i += 4) {
    if (d[i + 3] < (o.cut ?? 110)) { d[i + 3] = 0; continue; }
    let best = 0, bd = 1e9;
    for (let k = 0; k < P.length; k++) { const a = d[i] - P[k][0], b = d[i + 1] - P[k][1], c = d[i + 2] - P[k][2], dd = a * a * 0.3 + b * b * 0.59 + c * c * 0.11; if (dd < bd) { bd = dd; best = k; } }
    d[i] = P[best][0]; d[i + 1] = P[best][1]; d[i + 2] = P[best][2]; d[i + 3] = 255; solid[p] = 1;
  }
  if (o.outline !== false) {
    const ol = hex(o.outline || OLC);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = y * w + x; if (solid[p]) continue;
      if ((x > 0 && solid[p - 1]) || (x < w - 1 && solid[p + 1]) || (y > 0 && solid[p - w]) || (y < h - 1 && solid[p + w])) { const i = p * 4; d[i] = ol[0]; d[i + 1] = ol[1]; d[i + 2] = ol[2]; d[i + 3] = 255; }
    }
  }
  g.putImageData(id, 0, 0); return cv;
}
const R = (g, x, y, w, h, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); };
const E = (g, x, y, rx, ry, col, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.3, rx), Math.max(0.3, ry), rot, 0, TAU); g.fillStyle = col; g.fill(); };
const poly = (g, pts, col) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fillStyle = col; g.fill(); };

// ---------------------------------------------------------------- the eight creatures
const CREAM = '#f3e9d2', CREAMD = '#dfcfae', CREAML = '#fbf6ea', WHITE = '#ffffff', BLUSH = '#f8a194', TONGUE = '#ef6f5e';
export const SPEC = {
  1: { kind: 'egg', body: CREAM, shade: CREAMD, light: CREAML, spot: '#2a9d8f', spotL: '#69c6b8' },
  2: { kind: 'peek', body: CREAM, shade: CREAMD, light: CREAML, head: '#69c6b8', headD: '#2a9d8f' },
  3: { body: '#69c6b8', shade: '#2a9d8f', light: '#b4ece0', cap: true, cheeks: BLUSH },
  4: { body: '#f27aa8', shade: '#c4507e', light: '#f9b3cf', belly: CREAM, ears: true, nubs: '#f4a940', cheeks: '#ffd0c8' },
  5: { body: '#4f8fe0', shade: '#3566b0', light: '#9cc8f7', belly: CREAM, horns: CREAML, wings: 0.62, wingM: '#9cc8f7', wingB: '#3566b0', tail: true, cheeks: BLUSH },
  6: { body: '#9a6ad6', shade: '#6b44a3', light: '#c9a8f0', belly: CREAM, horns: '#f4a940', spikes: '#f4a940', wings: 0.8, wingM: '#6b44a3', wingB: '#4a2d78', tail: true, fang: true },
  7: { body: '#e0483e', shade: '#a52f2a', light: '#f58a7a', belly: '#fbd08c', horns: CREAML, spikes: '#f4a940', wings: 0.92, wingM: '#7a1f22', wingB: '#c2423a', tail: true, fang: true, brows: true, eye: '#ffd84a' },
  8: { body: '#f4c542', shade: '#c8902a', light: '#ffe58a', belly: CREAML, plate: CREAMD, bigHorns: CREAML, spikes: '#e0483e', wings: 0.78, wingM: '#1c8a50', wingB: '#c8902a', tail: true, fang: true, brows: true, eye: '#7ef3ff', gem: '#e0483e', vis: 1.02 },
};
// the colours of a tier (also used for its particles)
export const tierCols = n => { const S = SPEC[n]; return [S.body, S.light, S.shade, S.belly || S.spot || S.head, S.horns || S.spikes || WHITE].filter(Boolean); };
const palOf = S => [OLC, WHITE, BLUSH, TONGUE, '#ffd0c8', ...Object.values(S).filter(v => typeof v === 'string' && v[0] === '#')];
// extents of a creature in units of its body radius: [half width, above centre, below centre]
function ext(S) {
  const hw = Math.max(1.05, S.wings ? 0.45 + 1.45 * S.wings : 0, S.tail ? 1.3 : 0);
  const top = S.wings ? Math.max(1.3, 0.25 + 1.05 * S.wings + 0.1) : (S.horns || S.spikes || S.cap || S.ears || S.nubs) ? 1.3 : 1.08;
  return [Math.max(hw, S.bigHorns ? 1.25 : 0), Math.max(top + (S.crown ? 0.25 : 0), S.bigHorns ? 1.65 : 0), 1.12];
}

// a bat wing on one side (side = 1 right, -1 left); frame 0 = up, 1 = flapped down
// (v3: 2 = halfway, 3 = spread high, 4 = folded against the body, 5 = half unfolded)
const WINGF = [[-0.05, 1], [0.5, 1], [0.22, 1], [-0.32, 1.06], [1.05, 0.42], [0.7, 0.7]];
function wing(g, cx, cy, r, side, S, frame) {
  const [a, ws] = WINGF[frame] || WINGF[frame ? 1 : 0], k = S.wings * ws, sx = 0.45, sy = -0.25, ca = Math.cos(a), sa = Math.sin(a);
  const raw = [[0.45, -0.25], [1.25, -1.0], [1.45, -0.42], [1.2, -0.38], [1.14, -0.02], [0.9, -0.12], [0.76, 0.22], [0.45, 0.05]];
  const P = raw.map(([x, y]) => { const dx = (x - sx) * k, dy = (y - sy) * k, rx = sx + dx * ca - dy * sa, ry = sy + dx * sa + dy * ca; return [cx + side * rx * r, cy + ry * r]; });
  poly(g, P, S.wingM);
  g.strokeStyle = S.wingB; g.lineCap = 'round'; g.lineWidth = Math.max(1, 0.09 * r);
  for (const j of [1, 2, 4, 6]) { g.beginPath(); g.moveTo(P[0][0], P[0][1]); g.lineTo(P[j][0], P[j][1]); g.stroke(); }
  g.lineWidth = Math.max(1.2, 0.14 * r); g.beginPath(); g.moveTo(P[0][0], P[0][1]); g.lineTo(P[1][0], P[1][1]); g.stroke();
}
// the face: eyes 'open' | 'blink' | 'joy' | 'roar' | 'hurt' (> <, after a hard bump) | 'wow' (O O, falling fast)
function face(g, cx, cy, r, S, eyes, look = 0) {
  const sw = Math.max(1, Math.round(0.2 * r)), sh = Math.max(2, Math.round(0.27 * r)), ex = 0.34 * r, ey = -0.1 * r;
  const xr = Math.round(cx + ex - sw / 2), xl = Math.round(2 * cx - xr - sw), yt = Math.round(cy + ey - sh / 2);
  const lk = (eyes === 'open' || eyes === 'wow') ? look : 0;
  for (const [x0, inner] of [[xl, 1], [xr, -1]]) {
    const x = x0 + lk;
    if (eyes === 'blink') { R(g, x, yt + sh - 1, sw, 1, OLC); continue; }
    if (eyes === 'hurt') { const hh = Math.max(2, Math.min(sh, sw + 1)); for (let i = 0; i < hh; i++) { const off = Math.round(Math.abs(i - (hh - 1) / 2) * (sw - 1) / Math.max(1, (hh - 1) / 2)); R(g, inner > 0 ? x + off : x + sw - 1 - off, yt + i, 1, 1, OLC); } continue; }
    if (eyes === 'wow') { R(g, x, yt, sw, sh, OLC); if (sw >= 3 && sh >= 3) { R(g, x + 1, yt + 1, sw - 2, sh - 2, WHITE); const ps = sw >= 6 ? 2 : 1; R(g, x + Math.floor((sw - ps) / 2), yt + Math.floor((sh - ps) / 2), ps, ps, OLC); } continue; }
    if (eyes === 'joy') { if (sw >= 3) { R(g, x + 1, yt, sw - 2, 1, OLC); R(g, x, yt + 1, 1, 1, OLC); R(g, x + sw - 1, yt + 1, 1, 1, OLC); } else R(g, x, yt, sw, 1, OLC); continue; }
    if (S.eye && sw >= 2) { R(g, x, yt, sw, sh, S.eye); R(g, x + Math.floor(sw / 2) - (sw >= 4 ? 1 : 0) + (sw % 2 ? 0 : 0), yt, sw >= 4 ? 2 : 1, sh, OLC); }
    else R(g, x, yt, sw, sh, OLC);
    if (sw >= 2) { const gs = Math.max(1, Math.round(sw * 0.35)); R(g, x + (inner > 0 ? 0 : sw - gs) * 0 + (sw > 2 ? 1 : 0) - (sw > 2 ? 1 : 0), yt + (sh > 3 ? 1 : 0), gs, gs, WHITE); }
    if (S.brows && sw >= 2) { const by = yt - 1 - Math.max(1, Math.round(sw * 0.3)); for (let i = 0; i < sw + 1; i++) R(g, inner > 0 ? x - 1 + i : x + sw - i, by + Math.round(i * 0.45), 1, Math.max(1, Math.round(sw * 0.25)), OLC); }
  }
  // cheeks
  if (S.cheeks && r >= 6) { const cw = Math.max(1, Math.round(0.2 * r)), cxr = Math.round(cx + 0.58 * r - cw / 2), cxl = Math.round(2 * cx - cxr - cw); R(g, cxl, Math.round(cy + 0.14 * r), cw, 1, S.cheeks); R(g, cxr, Math.round(cy + 0.14 * r), cw, 1, S.cheeks); }
  // mouth
  const my = Math.round(cy + (S.snout ? 0.44 : 0.24) * r);
  if (r < 6) return;
  if (eyes === 'wow') { const mw = Math.max(2, Math.round(0.14 * r)), mh = Math.max(2, Math.round(0.16 * r)); R(g, Math.round(cx - mw / 2), my, mw, mh, OLC); return; }
  if (eyes === 'hurt') { const mw = Math.max(3, Math.round(0.26 * r)), mx = Math.round(cx - mw / 2); for (let i = 0; i < mw; i++) R(g, mx + i, my + (i % 2), 1, 1, OLC); return; }
  if (eyes === 'joy' || eyes === 'roar') {
    const mw = Math.max(2, Math.round(0.26 * r)) + (eyes === 'roar' ? Math.round(0.12 * r) : 0), mh = Math.max(1, Math.round((eyes === 'roar' ? 0.26 : 0.16) * r)), mx = Math.round(cx - mw / 2);
    R(g, mx, my, mw, mh, OLC); if (mh >= 2) R(g, mx + 1, my + mh - 1, mw - 2, 1, TONGUE);
    if (S.fang) { R(g, mx, my, 1, Math.max(1, Math.round(mh * 0.5)), WHITE); R(g, mx + mw - 1, my, 1, Math.max(1, Math.round(mh * 0.5)), WHITE); }
  } else {
    const mw = Math.max(2, Math.round(0.2 * r)), mx = Math.round(cx - mw / 2);
    R(g, mx, my, mw, 1, OLC); R(g, mx - 1, my - 1, 1, 1, OLC); R(g, mx + mw, my - 1, 1, 1, OLC);
    if (S.fang) R(g, mx + mw - 1, my + 1, 1, Math.max(1, Math.round(0.07 * r)), WHITE);
  }
}
function chubby(g, cx, cy, r, S, eyes, wf, look = 0, tf = 0) {
  // behind the body: tail (v3: tf swings it, -1..1), wings (wf: a frame, or [left, right]), horns, ears, spikes
  if (S.tail) {
    const ta = tf * 0.34, c0 = Math.cos(ta), s0 = Math.sin(ta), T = (x, y) => { const dx = x - 0.5, dy = y - 0.55; return [cx + (0.5 + dx * c0 - dy * s0) * r, cy + (0.55 + dx * s0 + dy * c0) * r]; };
    g.strokeStyle = S.shade; g.lineCap = 'round'; g.lineWidth = Math.max(1.5, 0.3 * r);
    const [qx, qy] = T(1.22, 0.8), [ex2, ey2] = T(1.08, 0.12);
    g.beginPath(); g.moveTo(cx + 0.5 * r, cy + 0.55 * r); g.quadraticCurveTo(qx, qy, ex2, ey2); g.stroke();
    poly(g, [T(0.92, 0.2), T(1.08, -0.2), T(1.26, 0.18), T(1.08, 0.08)], S.spikes || S.light);
  }
  if (S.wings) for (const sd of [-1, 1]) wing(g, cx, cy, r, sd, S, Array.isArray(wf) ? wf[sd < 0 ? 0 : 1] : wf);
  if (S.horns) for (const sd of [-1, 1]) poly(g, [[cx + sd * 0.22 * r, cy - 0.62 * r], [cx + sd * 0.5 * r, cy - 0.7 * r], [cx + sd * 0.62 * r, cy - 1.22 * r]], S.horns);
  if (S.ears) for (const sd of [-1, 1]) { poly(g, [[cx + sd * 0.35 * r, cy - 0.6 * r], [cx + sd * 0.85 * r, cy - 0.45 * r], [cx + sd * 0.78 * r, cy - 1.05 * r]], S.body); poly(g, [[cx + sd * 0.5 * r, cy - 0.62 * r], [cx + sd * 0.72 * r, cy - 0.58 * r], [cx + sd * 0.72 * r, cy - 0.86 * r]], S.light); }
  if (S.spikes) for (const k of [-1, 0, 1]) poly(g, [[cx + (k * 0.2 - 0.1) * r, cy - 0.82 * r], [cx + (k * 0.2 + 0.1) * r, cy - 0.82 * r], [cx + k * 0.2 * r, cy - (k ? 1.08 : 1.2) * r]], S.spikes);
  if (S.bigHorns) for (const sd of [-1, 1]) poly(g, [[cx + sd * 0.16 * r, cy - 0.72 * r], [cx + sd * 0.52 * r, cy - 0.58 * r], [cx + sd * 0.95 * r, cy - 0.98 * r], [cx + sd * 1.18 * r, cy - 1.58 * r], [cx + sd * 0.72 * r, cy - 1.1 * r], [cx + sd * 0.36 * r, cy - 1.06 * r]], S.bigHorns);
  if (S.crown) { poly(g, [[cx - 0.34 * r, cy - 0.86 * r], [cx - 0.3 * r, cy - 1.32 * r], [cx - 0.15 * r, cy - 1.08 * r], [cx, cy - 1.42 * r], [cx + 0.15 * r, cy - 1.08 * r], [cx + 0.3 * r, cy - 1.32 * r], [cx + 0.34 * r, cy - 0.86 * r]], S.crown); E(g, cx, cy - 1.04 * r, 0.07 * r, 0.07 * r, S.gem); }
  // the body: shade, then the lit part, the belly, a highlight
  E(g, cx, cy, r, r * 0.95, S.shade);
  g.save(); g.beginPath(); g.ellipse(cx, cy, r, r * 0.95, 0, 0, TAU); g.clip();
  E(g, cx - 0.1 * r, cy - 0.13 * r, 0.93 * r, 0.9 * r, S.body);
  if (S.belly) { E(g, cx, cy + 0.42 * r, 0.56 * r, 0.46 * r, S.belly); if (S.plate) { g.strokeStyle = S.plate; g.lineWidth = Math.max(1, 0.05 * r); for (const yy of [0.25, 0.45, 0.65]) { g.beginPath(); g.moveTo(cx - 0.45 * r, cy + yy * r); g.lineTo(cx + 0.45 * r, cy + yy * r); g.stroke(); } } }
  E(g, cx - 0.45 * r, cy - 0.5 * r, 0.2 * r, 0.12 * r, S.light, -0.6);
  g.restore();
  if (S.snout) { E(g, cx, cy + 0.3 * r, 0.36 * r, 0.22 * r, S.snout); for (const sd of [-1, 1]) R(g, cx + sd * 0.12 * r - (sd < 0 ? 1 : 0), cy + 0.22 * r, Math.max(1, Math.round(0.05 * r)), Math.max(1, Math.round(0.04 * r)), OLC); }
  if (S.gem) { E(g, cx, cy - 0.56 * r, 0.09 * r, 0.11 * r, S.gem); R(g, cx - 0.03 * r, cy - 0.62 * r, 1, 1, WHITE); }
  if (S.cap) { poly(g, [[cx - 0.62 * r, cy - 0.45 * r], [cx - 0.42 * r, cy - 0.62 * r], [cx - 0.22 * r, cy - 0.45 * r], [cx, cy - 0.64 * r], [cx + 0.22 * r, cy - 0.45 * r], [cx + 0.42 * r, cy - 0.62 * r], [cx + 0.62 * r, cy - 0.45 * r], [cx + 0.5 * r, cy - 0.85 * r], [cx, cy - 1.08 * r], [cx - 0.5 * r, cy - 0.85 * r]], CREAM); E(g, cx - 0.25 * r, cy - 0.85 * r, 0.1 * r, 0.06 * r, CREAML); }
  if (S.nubs) for (const sd of [-1, 1]) E(g, cx + sd * 0.25 * r, cy - 0.88 * r, 0.14 * r, 0.12 * r, S.nubs);
  // feet and arms
  for (const sd of [-1, 1]) { E(g, cx + sd * 0.42 * r, cy + 0.88 * r, 0.26 * r, 0.15 * r, S.shade); if (r >= 9) E(g, cx + sd * 0.86 * r, cy + 0.22 * r, 0.15 * r, 0.13 * r, S.body); }
  if (S.gold && r >= 20) for (const sd of [-1, 1]) for (const k of [-1, 0, 1]) R(g, cx + sd * 0.42 * r + k * 0.1 * r, cy + 0.98 * r, 1, 1, S.gold);
  face(g, cx, cy, r, S, eyes, look);
}
function egg(g, cx, cy, r, S) {
  E(g, cx, cy, 0.8 * r, r, S.shade);
  g.save(); g.beginPath(); g.ellipse(cx, cy, 0.8 * r, r, 0, 0, TAU); g.clip(); E(g, cx - 0.1 * r, cy - 0.12 * r, 0.74 * r, 0.92 * r, S.body); g.restore();
  const s = Math.max(1, Math.round(0.28 * r));
  R(g, cx - 0.4 * r, cy - 0.3 * r, s, s, S.spot); R(g, cx + 0.15 * r, cy + 0.2 * r, s, s, S.spot); R(g, cx - 0.2 * r, cy + 0.55 * r, s, 1, S.spotL);
  R(g, cx - 0.35 * r, cy - 0.75 * r, 1, 1, S.light);
}
function peek(g, cx, cy, r, S, eyes, look = 0) {
  if (eyes === 'hurt') eyes = 'blink'; if (eyes === 'wow' || eyes === 'roar') eyes = 'open';
  E(g, cx, cy - 0.28 * r, 0.62 * r, 0.56 * r, S.head);                       // the baby's head
  const ey = Math.round(cy - 0.36 * r), ex = Math.round(0.26 * r); cx += eyes === 'open' ? look : 0;
  if (eyes !== 'blink') { R(g, cx - ex - 1, ey, 1, eyes === 'joy' ? 1 : 2, OLC); R(g, cx + ex, ey, 1, eyes === 'joy' ? 1 : 2, OLC); } else { R(g, cx - ex - 1, ey + 1, 1, 1, OLC); R(g, cx + ex, ey + 1, 1, 1, OLC); }
  g.save(); g.beginPath(); g.moveTo(cx - r, cy + 2 * r);                      // the lower shell, with a zigzag top
  const zy = cy - 0.02 * r, n = 5; for (let i = 0; i <= n; i++) g.lineTo(cx - 0.8 * r + 1.6 * r * i / n, zy + (i % 2 ? -0.22 * r : 0.05 * r)); g.lineTo(cx + r, cy + 2 * r); g.closePath(); g.clip();
  E(g, cx, cy, 0.8 * r, r, S.shade); E(g, cx - 0.1 * r, cy - 0.1 * r, 0.72 * r, 0.9 * r, S.body); g.restore();
  R(g, cx + 0.2 * r, cy + 0.4 * r, 1, 1, '#2a9d8f');
  poly(g, [[cx - 0.5 * r, cy - 0.78 * r], [cx - 0.25 * r, cy - 0.95 * r], [cx, cy - 0.82 * r], [cx + 0.25 * r, cy - 0.98 * r], [cx + 0.48 * r, cy - 0.8 * r], [cx + 0.3 * r, cy - 1.18 * r], [cx - 0.3 * r, cy - 1.15 * r]], S.body);   // the shell cap
}

const CACHE = new Map();
// a creature sprite: { cv, ox, oy } - (ox, oy) = the body centre inside the canvas (art px)
// (v3: look = -1 / 0 / 1 eyes left / ahead / right, tf = tail swing -1..1)
export function sprite(tier, eyes = 'open', wf = 0, rho = null, look = 0, tf = 0) {
  const key = `${tier}|${eyes}|${wf}|${rho ?? ''}${look || tf ? `|${look}|${tf}` : ''}`;
  if (CACHE.has(key)) return CACHE.get(key);
  const S = SPEC[tier], r = rho ?? RADII[tier - 1] * (S.vis ?? 1.12) / PXL, [hw, top, bot] = ext(S);
  const w = 2 * Math.ceil(hw * r) + 4, h = Math.ceil(top * r) + Math.ceil(bot * r) + 4, cx = w / 2, cy = Math.ceil(top * r) + 2;
  const cv = pixelize(w, h, g => S.kind === 'egg' ? egg(g, cx, cy, r, S) : S.kind === 'peek' ? peek(g, cx, cy, r, S, eyes, look) : chubby(g, cx, cy, r, S, eyes, wf, look, tf), palOf(S));
  const out = { cv, ox: cx, oy: cy }; CACHE.set(key, out); return out;
}
// ladder icons: every creature drawn to fit a 13 x 13 art-pixel box
export function icon(tier) {
  const S = SPEC[tier], [hw, top, bot] = ext(S), rho = Math.min(6.2 / hw, 12.5 / (top + bot));
  return sprite(tier, 'open', 0, rho);
}
export function silhouette(sp, col = '#22345a') {
  sp.sils ||= {}; if (sp.sils[col]) return sp.sils[col];
  const cv = mk(sp.cv.width, sp.cv.height), g = cv.getContext('2d'); g.drawImage(sp.cv, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, cv.width, cv.height);
  sp.sils[col] = cv; return cv;
}
// draw a sprite with its body centre at logical (x, y), scale s, mirrored when flip
// (sx, sy: squash/stretch around a point `anchor` px below the body centre, i.e. the feet; white: 0..1 flash)
// (v3: rot = a lean in radians round the same point; tint = a silhouette colour drawn over it, e.g. gold)
export function drawSprite(c, sp, x, y, s = 1, flip = false, alpha = 1, sx = 1, sy = 1, anchor = 0, white = 0, rot = 0, tint = null) {
  const w = sp.cv.width * PXL * s, h = sp.cv.height * PXL * s;
  c.save(); c.imageSmoothingEnabled = false; c.globalAlpha *= alpha;
  c.translate(Math.round(x * 2) / 2, Math.round((y + anchor) * 2) / 2); if (rot) c.rotate(rot); c.scale(flip ? -sx : sx, sy); c.translate(0, -anchor);
  c.drawImage(sp.cv, -sp.ox * PXL * s, -sp.oy * PXL * s, w, h);
  if (white > 0) { c.globalAlpha *= Math.min(1, white); c.drawImage(silhouette(sp, tint || '#ffffff'), -sp.ox * PXL * s, -sp.oy * PXL * s, w, h); }
  c.restore();
}

// ---------------------------------------------------------------- the world (static layers, art resolution)
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const SKY = ['#0b1428', '#0e1830', '#121e3a', '#14213d', '#182746', '#1c2b4b', '#203356', '#243b5f', '#2a4468'];
function rngf(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const STARS = (() => { const r = rngf(7), out = []; for (let i = 0; i < 70; i++) out.push([Math.floor(r() * AW), Math.floor(r() * 200), r(), Math.floor(r() * 4) + 2]); return out; })();
let WORLD = null;
export function world() {
  if (WORLD) return WORLD;
  const pal = [...SKY, '#fbf6ea', '#dfcfae', '#c4cbd7', '#5d6880', '#22345a', '#2c4170', '#3a5078', '#182a4a', '#101c33', '#0c1526', '#1d7166', '#2a9d8f', '#69c6b8'];
  const bg = pixelize(AW, AH, g => {
    const id = g.createImageData(AW, AH), d = id.data, P = SKY.map(hex);
    for (let y = 0; y < AH; y++) for (let x = 0; x < AW; x++) {
      const f = clamp(y / 250) * (SKY.length - 1), i = Math.floor(f), fr = f - i, k = fr * 16 > BAYER[(x & 3) + (y & 3) * 4] ? Math.min(SKY.length - 1, i + 1) : i, q = (y * AW + x) * 4;
      d[q] = P[k][0]; d[q + 1] = P[k][1]; d[q + 2] = P[k][2]; d[q + 3] = 255;
    }
    g.putImageData(id, 0, 0);
    for (const [x, y, b] of STARS) R(g, x, y, 1, 1, b > 0.75 ? '#c4cbd7' : '#5d6880');
    // the moon
    E(g, 152, 30, 11, 11, '#dfcfae'); E(g, 150, 28, 10, 10, '#fbf6ea'); for (const [x, y, rr] of [[147, 26, 2], [155, 33, 1.6], [152, 22, 1.2]]) E(g, x, y, rr, rr, '#dfcfae');
    // far mountains, near hills, the ground
    const r = rngf(11); g.beginPath(); g.moveTo(0, AH); let x = 0; g.lineTo(0, 205);
    while (x < AW) { const px = x + 10 + r() * 16, py = 178 + r() * 30; g.lineTo(px, py); x = px + 8 + r() * 14; g.lineTo(x, 214 + r() * 10); }
    g.lineTo(AW, AH); g.closePath(); g.fillStyle = '#22345a'; g.fill();
    g.beginPath(); g.moveTo(0, AH); g.lineTo(0, 232); for (let i = 0; i <= 12; i++) g.lineTo(i * AW / 12, 226 + Math.sin(i * 1.7) * 6 + (i % 3) * 2); g.lineTo(AW, AH); g.closePath(); g.fillStyle = '#182a4a'; g.fill();
    g.fillStyle = '#101c33'; g.fillRect(0, 246, AW, AH - 246);
    g.fillStyle = '#0c1526'; g.fillRect(0, 276, AW, AH - 276);
    for (let i = 0; i < 70; i++) { const gx = Math.floor(r() * AW), gh = 1 + Math.floor(r() * 3); R(g, gx, 246 - gh, 1, gh, r() < 0.5 ? '#1d7166' : '#2a9d8f'); }
  }, pal, { outline: false });
  // the nest (back and front halves) and the glass rim, on the same art grid
  const NEST = ['#6b4a2b', '#8a5f35', '#4a321f', '#b07a45'];
  const ex = EGG.cx / PXL, eb = (EGG.cy + EGG.B) / PXL;
  const nestDraw = front => g => {
    const r = rngf(5);
    g.save(); if (front) { g.beginPath(); g.rect(0, eb + 1, AW, AH); g.clip(); }
    g.strokeStyle = '#6b4a2b'; g.lineWidth = 5; g.beginPath(); g.ellipse(ex, eb - 1, 46, 7, 0, 0, TAU); g.stroke();
    for (let i = 0; i < 46; i++) { const a = r() * TAU, l = 5 + r() * 9, x0 = ex + Math.cos(a) * 46, y0 = eb - 1 + Math.sin(a) * 7; g.strokeStyle = NEST[1 + (i % 3)]; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 - l / 2, y0 + (r() - 0.5) * 4); g.lineTo(x0 + l / 2, y0 + (r() - 0.5) * 4); g.stroke(); }
    g.restore();
  };
  const nestBack = pixelize(AW, AH, nestDraw(false), NEST), nestFront = pixelize(AW, AH, nestDraw(true), NEST);
  const GLASS = ['#bfe6f2', '#ffffff', '#69c6b8', '#8fd3e6'];
  const rimPath = (g, grow, t0, t1) => { g.beginPath(); for (let i = 0; i <= 160; i++) { const t = t0 + (t1 - t0) * i / 160, [x, y] = eggPt(t, { ...EGG, A: EGG.A + grow, B: EGG.B + grow }); i ? g.lineTo(x / PXL, y / PXL) : g.moveTo(x / PXL, y / PXL); } };
  const o = EGG.open;
  const rim = pixelize(AW, AH, g => {
    g.lineCap = 'round'; g.lineJoin = 'round';
    rimPath(g, 4.5, o, TAU - o); g.strokeStyle = '#bfe6f2'; g.lineWidth = 2.3; g.stroke();
    rimPath(g, 6, o + 0.05, TAU - o - 0.05); g.strokeStyle = '#8fd3e6'; g.lineWidth = 0.8; g.stroke();
    rimPath(g, 3.5, -2.2, -0.95); g.strokeStyle = '#ffffff'; g.lineWidth = 1; g.stroke();
    // broken shards at the opening, and cracks running down from it
    for (const sd of [-1, 1]) {
      const [x, y] = eggPt(sd * o, { ...EGG, A: EGG.A + 4.5, B: EGG.B + 4.5 }), X = x / PXL, Y = y / PXL;
      poly(g, [[X - 1.2, Y + 1], [X + sd * 0.5, Y - 4], [X + sd * 1.6, Y - 1.5], [X + sd * 2.4, Y - 5.5], [X + sd * 3, Y + 1]], '#bfe6f2');
      g.strokeStyle = '#8fd3e6'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(X + sd * 1, Y + 2); g.lineTo(X - sd * 2, Y + 6); g.lineTo(X + sd * 0.5, Y + 9); g.lineTo(X - sd * 1.5, Y + 13); g.stroke();
    }
  }, GLASS);
  const shine = pixelize(AW, AH, g => {
    g.lineCap = 'round'; rimPath(g, -22, -1.95, -1.2); g.strokeStyle = '#ffffff'; g.lineWidth = 1.6; g.stroke();
    rimPath(g, -22, -1.08, -0.98); g.stroke();
  }, ['#ffffff'], { outline: false });
  WORLD = { bg, nestBack, nestFront, rim, shine };
  return WORLD;
}
// an art-resolution layer to draw FX in (cleared each frame), shown 3x without smoothing
export function fxLayer() { const cv = mk(AW, AH), g = cv.getContext('2d'); return { cv, g, clear() { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, AW, AH); }, px(x, y, col, s = 1, a = 1) { if (a <= 0) return; g.globalAlpha = Math.min(1, a); g.fillStyle = col; g.fillRect(Math.round(x / PXL), Math.round(y / PXL), s, s); g.globalAlpha = 1; } }; }
export function blit(c, cv, alpha = 1) { if (alpha <= 0) return; c.save(); c.imageSmoothingEnabled = false; c.globalAlpha *= alpha; c.drawImage(cv, 0, 0, AW * PXL, AH * PXL); c.restore(); }

// a 3 x 5 pixel "?" for the locked ladder slots
export const QMARK = ['111', '001', '010', '000', '010'];

// v3: a tiny 5 x 7 pixel font for in-world text. pixText(g, str, x, y, col): top-left at art px (x, y) on an art-res canvas
export const FONT57 = {
  A: '01110 10001 10001 11111 10001 10001 10001', D: '11110 10001 10001 10001 10001 10001 11110', E: '11111 10000 10000 11110 10000 10000 11111',
  F: '11111 10000 10000 11110 10000 10000 10000', G: '01111 10000 10000 10011 10001 10001 01111', I: '11111 00100 00100 00100 00100 00100 11111',
  L: '10000 10000 10000 10000 10000 10000 11111', N: '10001 11001 10101 10011 10001 10001 10001', O: '01110 10001 10001 10001 10001 10001 01110',
  R: '11110 10001 10001 11110 10100 10010 10001', '.': '00000 00000 00000 00000 00000 01100 01100', ' ': '00000 00000 00000 00000 00000 00000 00000',
};
export const textW = str => str.length * 6 - 1;
export function pixText(g, str, x, y, col, dy = null) {
  [...str].forEach((ch, i) => { const rows = (FONT57[ch] || FONT57[' ']).split(' '), oy = dy ? dy(i) : 0; g.fillStyle = col;
    rows.forEach((row, ry) => [...row].forEach((v, rx) => { if (v === '1') g.fillRect(Math.round(x + i * 6 + rx), Math.round(y + ry + oy), 1, 1); })); });
}
