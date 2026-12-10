// "SHADOW COURT" art kit for THE 48 LAWS OF POWER series (scripts/48laws/00-series-bible.md).
// Shadow-theatre silhouettes on a glowing paper screen inside a cut-paper stage frame. Gold = power, crimson = danger,
// teal = the modern lesson. Landscape 960x540 logical (story landscape: true). The figure rig reuses adult.mjs joints().
import { W, H, clamp, lerp, seg, ease, rng, mix, rgba, lin, rad, noise1 } from './engine.mjs';
import { joints, texture } from './adult.mjs';

export const INK = '#0d0a0f';
export const GOLD = '#d4a24c', GOLDL = '#f3d189', CRIMSON = '#b3262e', TEAL = '#2a9d8f', TEALL = '#69c6b8', PARCH = '#ead9b0';
export const SF = '"Palatino Linotype", "Book Antiqua", Georgia, serif';
export const TF = '"Segoe UI", Arial, sans-serif';
const TAU = Math.PI * 2;
export const pop = (t, t0, d = 0.3) => clamp((t - t0) / d);

// ---------------------------------------------------------------- path helpers (no beginPath: parts combine)
const capP = (c, a, b, w0, w1) => { const g = Math.atan2(b[1] - a[1], b[0] - a[0]); c.moveTo(a[0] + Math.cos(g + Math.PI / 2) * w0 / 2, a[1] + Math.sin(g + Math.PI / 2) * w0 / 2); c.arc(a[0], a[1], w0 / 2, g + Math.PI / 2, g - Math.PI / 2); c.arc(b[0], b[1], w1 / 2, g - Math.PI / 2, g + Math.PI / 2); c.closePath(); };
const circP = (c, x, y, r) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); };
const ellP = (c, x, y, rx, ry, rot = 0) => { c.moveTo(x + Math.cos(rot) * rx, y + Math.sin(rot) * rx); c.ellipse(x, y, rx, ry, rot, 0, TAU); };
const polyP = (c, pts) => { pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
const blobP = (c, pts) => { const n = pts.length; const m = i => [(pts[i % n][0] + pts[(i + 1) % n][0]) / 2, (pts[i % n][1] + pts[(i + 1) % n][1]) / 2]; const s = m(n - 1); c.moveTo(s[0], s[1]); for (let i = 0; i < n; i++) { const e = m(i); c.quadraticCurveTo(pts[i][0], pts[i][1], e[0], e[1]); } c.closePath(); };

// ---------------------------------------------------------------- the silhouette figure
// P = { x, y (feet), h, flip, t, pose (adult.mjs rig angles), cos (costume), eye: { col, k }, alpha, rim, fill }
// cos: { hair: 'aarav'|'neat'|'bald'|'full'|'short'|'cap', hat: 'plume'|'tricorn', coat: true (flared justaucorps),
//        robe, cape, sword, cane, heels, boots, jabot, beard, belly, glasses, spear, telescope, paper, crown }
export function silhouette(c, P) {
  const J = joints(P), u = J.u, po = P.pose || {}, cs = P.cos || {}, t = P.t || 0, up = J.up;
  const fill = P.fill || INK, rim = P.rim === undefined ? 'rgba(255,214,150,0.6)' : P.rim, rw = Math.max(2, 0.9 * u);
  const parts = [];
  const add = (fn, tf) => parts.push({ fn, tf });
  const torsoTf = () => { c.translate(J.hip[0], J.hip[1]); c.rotate(J.lean); c.translate(-J.hip[0], -J.hip[1]); };
  const headTf = () => { c.translate(J.head[0], J.head[1]); c.rotate(J.lean + (po.headTilt || 0)); };
  const sway = Math.sin(t * 1.6) * 1.5 * u;
  // cape (behind everything)
  if (cs.cape) add(() => blobP(c, [[-8 * u, up(-82)], [4 * u, up(-82)], [5 * u, up(-60)], [2 * u + sway * 0.3, up(-24)], [-12 * u + sway, up(-20)], [-19 * u + sway, up(-26)], [-13 * u, up(-62)]]), torsoTf);
  if (cs.hair === 'full') add(() => { for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) circP(c, (-7.5 + j * 3.6) * u, (2 + i * 4.2) * u, 3.5 * u); }, headTf);   // back curls hanging behind the shoulders
  // back arm + legs
  const arm = A => add(() => { capP(c, A.s, A.el, 5.8 * u, 4.9 * u); capP(c, A.el, A.wr, 4.9 * u, 4.1 * u); circP(c, A.wr[0] + Math.sin(A.ang) * 1.4 * u, A.wr[1] + Math.cos(A.ang) * 1.4 * u, 2.5 * u); });
  const legW = cs.coat || cs.robe ? [5.6, 4.6] : [7.6, 6];
  const leg = L => add(() => {
    capP(c, L.h, L.kn, legW[0] * u, legW[1] * u); capP(c, L.kn, L.an, (cs.boots ? 7 : legW[1]) * u, (cs.boots ? 6.2 : legW[1] * 0.85) * u);
    const ax = L.an[0], ay = L.an[1]; polyP(c, [[ax - 3 * u, ay - 2.4 * u], [ax + 4.5 * u, ay - 1.6 * u], [ax + 8 * u, ay + 1.2 * u], [ax - 3.2 * u, ay + 1.6 * u]]);
    if (cs.heels) { c.moveTo(ax - 3 * u, ay + 1); c.rect(ax - 3 * u, ay + 0.5 * u, 2.6 * u, 2.4 * u); }
  });
  arm(J.armB); leg(J.legB); leg(J.legF);
  // torso (+ coat skirt / robe / belly)
  add(() => {
    const b = cs.belly ? 3 : 0;
    blobP(c, [[-9.6 * u, up(-81)], [-3 * u, up(-83)], [6.5 * u, up(-82.5)], [10 * u, up(-78)], [10.5 * u + b * u, up(-66)], [9 * u + b * u, up(-56)], [7.5 * u, up(-49)], [-7.5 * u, up(-49)], [-9.4 * u, up(-60)], [-10.5 * u, up(-72)]]);
    if (cs.coat) polyP(c, [[-8.5 * u, up(-57)], [8.5 * u, up(-57)], [14 * u, up(-29)], [0, up(-27.5)], [-14 * u, up(-29)]]);
    if (cs.robe) polyP(c, [[-9 * u, up(-60)], [9.5 * u, up(-60)], [15 * u, up(-2)], [-15 * u, up(-2)]]);
    if (cs.jabot) polyP(c, [[3 * u, up(-82)], [10.5 * u, up(-79)], [5.5 * u, up(-70)]]);
    if (cs.sword) { capP(c, [-3 * u, up(-50)], [-19 * u, up(-24)], 1.4 * u, 1 * u); capP(c, [-4.5 * u, up(-53.5)], [-1 * u, up(-49)], 1.2 * u, 1.2 * u); }
  }, torsoTf);
  // neck + head
  add(() => capP(c, [J.neck[0], J.neck[1] + 1.5 * u], [J.head[0] - 0.5 * u, J.head[1] + 4.5 * u], 5.4 * u, 5 * u));
  add(() => {
    circP(c, 0, 0, 7.4 * u);
    polyP(c, [[6.4 * u, -2 * u], [9.8 * u, 2.2 * u], [6.6 * u, 3 * u]]);                // nose
    ellP(c, 3.6 * u, 5 * u, 3.6 * u, 2.6 * u);                                           // chin / jaw
    if (cs.beard) blobP(c, [[1 * u, 3 * u], [7 * u, 4 * u], [6.5 * u, 10 * u], [2 * u, 11.5 * u], [-2 * u, 7 * u]]);
    if (cs.glasses) { c.moveTo(6.5 * u, -1.6 * u); c.rect(5 * u, -2.4 * u, 4.6 * u, 0.9 * u); }
    const hs = cs.hair;
    if (hs === 'aarav') blobP(c, [[-7.8 * u, 1 * u], [-8 * u, -5 * u], [-4 * u, -9.6 * u], [2 * u, -10.6 * u], [7 * u, -9 * u], [10 * u, -6 * u], [7 * u, -5.2 * u], [3.5 * u, -6.4 * u], [0, -5 * u], [-4 * u, -3 * u]]);
    else if (hs === 'neat') blobP(c, [[-7.8 * u, 1 * u], [-7.8 * u, -5.5 * u], [-3 * u, -8.8 * u], [4 * u, -8.6 * u], [7.8 * u, -5 * u], [5 * u, -5.5 * u], [-3 * u, -4 * u]]);
    else if (hs === 'full' || hs === 'short') {
      const n = hs === 'full' ? 9 : 7, r = hs === 'full' ? 3.8 : 3.2;
      for (let i = 0; i < n; i++) { const a = Math.PI * (0.95 + i / (n - 1) * 0.95); circP(c, Math.cos(a) * 7.6 * u, Math.sin(a) * 7.6 * u - (hs === 'full' ? 1.5 : 0.5) * u, r * u); }
      if (hs === 'full') { circP(c, -1 * u, -11 * u, 4.2 * u); circP(c, 4 * u, -10.5 * u, 3.8 * u); circP(c, 5 * u, 6 * u, 3 * u); circP(c, 5.5 * u, 10 * u, 3 * u); }
      else { circP(c, -6.5 * u, 4 * u, 3 * u); circP(c, -5 * u, 7 * u, 2.8 * u); }
    } else if (hs === 'cap') ellP(c, -1 * u, -6.2 * u, 7 * u, 3.6 * u);
    if (cs.hat === 'plume') {
      ellP(c, 0, -6.8 * u, 13 * u, 2.4 * u, -0.08); polyP(c, [[-6 * u, -7 * u], [6.5 * u, -7.8 * u], [5 * u, -14 * u], [-5 * u, -13.5 * u]]);
      const fx = Math.sin(t * 2.2) * 0.8 * u; blobP(c, [[-3 * u, -13 * u], [-12 * u + fx, -20 * u], [-22 * u + fx, -16 * u], [-17 * u + fx, -12 * u], [-8 * u, -11 * u]]);
    }
    if (cs.hat === 'tricorn') polyP(c, [[-11 * u, -6 * u], [11 * u, -7 * u], [6 * u, -13 * u], [0, -10 * u], [-6 * u, -13 * u]]);
    if (cs.crown) polyP(c, [[-6 * u, -8 * u], [6 * u, -8 * u], [7 * u, -14 * u], [3.5 * u, -11 * u], [0, -15 * u], [-3.5 * u, -11 * u], [-7 * u, -14 * u]]);
  }, headTf);
  // front arm + props
  arm(J.armF);
  const hand = A => [A.wr[0] + Math.sin(A.ang) * 1.4 * u, A.wr[1] + Math.cos(A.ang) * 1.4 * u];
  if (cs.cane) { const [hx, hy] = hand(J.armF); add(() => capP(c, [hx, hy], [hx + 3 * u, 0], 1.3 * u, 1.3 * u)); }
  if (cs.spear) { const [hx, hy] = hand(J.armF); add(() => { capP(c, [hx, -2 * u], [hx, hy - 50 * u], 1.3 * u, 1.3 * u); polyP(c, [[hx - 2 * u, hy - 50 * u], [hx, hy - 58 * u], [hx + 2 * u, hy - 50 * u]]); }); }
  if (cs.telescope) { const [hx, hy] = hand(J.armF); add(() => capP(c, [hx - 6 * u, hy + 3 * u], [hx + 14 * u, hy - 9 * u], 2.4 * u, 3.4 * u)); }
  if (cs.paper) { const [hx, hy] = hand(J.armF); add(() => { c.moveTo(hx, hy); c.rect(hx - 1 * u, hy - 9 * u, 7 * u, 9 * u); }); }
  // paint: pass 1 = rim outline, pass 2 = solid fill
  c.save(); c.globalAlpha *= P.alpha ?? 1; c.translate(P.x, P.y); if ((P.flip ?? 1) < 0) c.scale(-1, 1);
  for (const pass of rim ? [1, 2] : [2]) for (const p of parts) {
    c.save(); if (p.tf) p.tf(); c.beginPath(); p.fn();
    if (pass === 1) { c.lineWidth = rw * 2; c.strokeStyle = rim; c.lineJoin = 'round'; c.stroke(); }
    c.fillStyle = fill; c.fill(); c.restore();
  }
  // gold details on top (cane knob, crown) + the glowing eye
  if (cs.cane) { const [hx, hy] = hand(J.armF); c.beginPath(); circP(c, hx, hy - 1.5 * u, 1.6 * u); c.fillStyle = GOLD; c.fill(); }
  if (P.eye && (P.eye.k ?? 1) > 0) {
    c.save(); headTf(); c.globalAlpha *= P.eye.k ?? 1; c.shadowColor = P.eye.col; c.shadowBlur = 3 * u; c.beginPath(); ellP(c, 3.4 * u, -1.2 * u, 1.5 * u, 0.62 * u, -0.1); c.fillStyle = P.eye.col; c.fill(); c.restore();
  }
  c.restore();
}
export const handPos = P => { const J = joints(P), A = J.armF, f = P.flip ?? 1; const hx = A.wr[0] + Math.sin(A.ang) * 1.4 * J.u, hy = A.wr[1] + Math.cos(A.ang) * 1.4 * J.u; return [P.x + hx * f, P.y + hy]; };
export const headPos = P => { const J = joints(P), f = P.flip ?? 1; return [P.x + J.head[0] * f, P.y + J.head[1]]; };

// ---------------------------------------------------------------- the stage
const MOODS = {
  amber: ['#f7cf7a', '#dc8a33', '#5c2016'], crimson: ['#ec7448', '#a3262c', '#2a0a0e'], night: ['#5f84a6', '#24364f', '#0a0f18'],
  steel: ['#a9c2d4', '#55728d', '#131d2b'], gold: ['#fbe3a3', '#d9a043', '#4a2410'], teal: ['#8fd6cb', '#2a8c80', '#0c2a2a'], dusk: ['#f1a26a', '#8a3b47', '#1d1026'],
};
// the backlit paper screen; flicker = candle flicker amount
export function screen(c, mood = 'amber', t = 0, o = {}) {
  const m = MOODS[mood] || MOODS.amber, fl = 1 + (o.flicker ?? 0.04) * noise1(t * 7);
  const cx = o.cx ?? W / 2, cy = o.cy ?? H * 0.46;
  c.fillStyle = m[2]; c.fillRect(-80, -80, W + 160, H + 160);
  c.fillStyle = rad(c, cx, cy, 10, (o.r ?? 620) * fl, [[0, m[0]], [0.45, m[1]], [1, m[2]]]); c.fillRect(-80, -80, W + 160, H + 160);
  texture(c, t, 1.4);
}
// the cut-paper stage frame (curtain valance on top, side curtains, filigree corners). k = how far the side curtains are drawn in
export function stageFrame(c, t, o = {}) {
  const k = o.curtain ?? 0.06, col = INK;
  c.save(); c.fillStyle = col;
  // side curtains (with folds)
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? 0 : W, wdt = W * k + 22;
    c.beginPath(); c.moveTo(x0, 0); c.lineTo(x0 - s * wdt, 0);
    for (let y = 0; y <= H; y += 30) c.lineTo(x0 - s * (wdt - 10 * Math.sin(y * 0.05 + t * 0.6) - (y / H) * 18), y);
    c.lineTo(x0, H); c.closePath(); c.fill();
  }
  // valance with scallops and tassels
  c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, 30);
  for (let x = W; x >= 0; x -= 40) c.quadraticCurveTo(x - 20, 58, x - 40, 30);
  c.closePath(); c.fill();
  for (let x = 40; x < W; x += 80) { c.beginPath(); c.moveTo(x, 44); c.lineTo(x, 60); c.lineWidth = 2; c.strokeStyle = col; c.stroke(); c.beginPath(); c.ellipse(x, 64, 3.5, 6, 0, 0, TAU); c.fill(); }
  // bottom footlights ledge
  c.fillRect(0, H - 16, W, 16);
  // filigree corners (cut-paper spirals) in the bottom corners
  for (const s of [-1, 1]) {
    const x = s < 0 ? 30 : W - 30, y = H - 30;
    c.beginPath(); for (let i = 0; i < 40; i++) { const a = i * 0.3, r = 4 + i * 0.7; c.lineTo(x + s * Math.cos(a) * r, y - Math.abs(Math.sin(a)) * r); } c.lineWidth = 4; c.strokeStyle = col; c.stroke();
  }
  // gold hairline inside the frame
  c.strokeStyle = rgba(GOLD, 0.35); c.lineWidth = 1.5; c.beginPath(); c.moveTo(W * k + 30, 62); c.lineTo(W - W * k - 30, 62); c.stroke();
  c.restore();
}
// the floor: a solid silhouette ground with a faint tiled sheen
export function ground(c, y, o = {}) { c.fillStyle = o.col || INK; c.fillRect(-80, y, W + 160, H - y + 80); if (o.tiles !== false) { c.strokeStyle = 'rgba(255,214,150,0.07)'; c.lineWidth = 1; for (let i = 1; i < 6; i++) { const yy = y + i * i * 3; c.beginPath(); c.moveTo(-80, yy); c.lineTo(W + 80, yy); c.stroke(); } } }
// camera: zoom about (cx, cy) + pan; returns nothing, call inside save/restore
export function cam(c, z = 1, cx = W / 2, cy = H / 2, px = 0, py = 0) { c.translate(cx + px, cy + py); c.scale(z, z); c.translate(-cx, -cy); }
export const impactZ = (t, t0, amt = 0.12) => t < t0 ? 1 : 1 + amt * Math.exp(-(t - t0) * 6);
export const shakeXY = (t, t0, amt = 6, d = 0.4) => { if (t < t0 || t > t0 + d) return [0, 0]; const k = 1 - (t - t0) / d; return [noise1(t * 40) * amt * k, noise1(t * 40 + 9) * amt * k]; };
// ink-blot transition overlay: k 0 = none, 1 = fully black (centre at x, y)
export function inkBlot(c, k, x = W / 2, y = H / 2) {
  if (k <= 0) return; const r = rng(7), R = Math.hypot(W, H) * ease.inOut(clamp(k)) * 0.75;
  c.save(); c.fillStyle = INK; c.beginPath();
  for (let i = 0; i <= 28; i++) { const a = i / 28 * TAU, rr = R * (0.82 + r() * 0.36); c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  c.closePath(); c.fill();
  for (let i = 0; i < 8; i++) { const a = r() * TAU, d = R * (1 + r() * 0.25); c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, R * 0.08 * r(), 0, TAU); c.fill(); }
  c.restore();
}
// dust motes drifting in a light beam
export function motes(c, t, box = [0, 0, W, H], n = 40, col = 'rgba(255,230,180,0.5)') { const r = rng(11); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { const x = box[0] + ((r() * box[2] + t * (4 + r() * 8)) % box[2]), y = box[1] + ((r() * box[3] - t * (2 + r() * 5)) % box[3] + box[3]) % box[3], s = 0.6 + r() * 1.4; c.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(t * (0.5 + r()) + i)); c.fillRect(x, y, s, s); } c.restore(); }

// ---------------------------------------------------------------- text: plaques, scrolls, titles
function lay(c, text, size, max, font, weight = 700) {
  c.font = `${weight} ${size}px ${font}`;
  const sp = c.measureText(' ').width, toks = text.split(/\s+/).filter(Boolean).map(s => ({ w: s.replace(/\*/g, ''), hot: s.includes('*') }));
  const lines = []; let cur = [], cw = 0;
  for (const tk of toks) { tk.ww = c.measureText(tk.w).width; if (cur.length && cw + sp + tk.ww > max) { lines.push({ ws: cur, w: cw }); cur = []; cw = 0; } cw += (cur.length ? sp : 0) + tk.ww; cur.push(tk); }
  if (cur.length) lines.push({ ws: cur, w: cw });
  return { lines, sp, size, font, weight, w: Math.max(...lines.map(l => l.w)), h: lines.length * size * 1.2 };
}
function drawLay(c, L, x, y, col, hot, o = {}) {
  c.save(); c.font = `${L.weight} ${L.size}px ${L.font}`; c.textBaseline = 'middle'; c.textAlign = 'left'; c.lineJoin = 'round';
  L.lines.forEach((ln, i) => { let xx = x - ln.w / 2; const yy = y + (i - (L.lines.length - 1) / 2) * L.size * 1.2; for (const tk of ln.ws) { if (o.shadow) { c.fillStyle = o.shadow; c.fillText(tk.w, xx + 1.5, yy + 2.5); } c.fillStyle = tk.hot ? hot : col; c.fillText(tk.w, xx, yy); xx += tk.ww + L.sp; } });
  c.restore();
}
// an engraved dark plaque with a double gold border (narration cards)
export function plaque(c, text, x, y, size, k, o = {}) {
  if (k <= 0) return; const L = lay(c, text, size, o.max || 760, SF, 700), e = ease.back(clamp(k)), pw = L.w + 56, ph = L.h + 26;
  c.save(); c.globalAlpha *= clamp(k * 1.6) * (o.alpha ?? 1); c.translate(x, y); c.scale(0.75 + 0.25 * e, 0.75 + 0.25 * e);
  if (o.box !== false) {
    c.fillStyle = 'rgba(16,10,12,0.88)'; c.beginPath(); c.roundRect(-pw / 2, -ph / 2, pw, ph, 6); c.fill();
    c.strokeStyle = rgba(GOLD, 0.9); c.lineWidth = 2; c.stroke();
    c.strokeStyle = rgba(GOLD, 0.45); c.lineWidth = 1; c.beginPath(); c.roundRect(-pw / 2 + 5, -ph / 2 + 5, pw - 10, ph - 10, 4); c.stroke();
    c.fillStyle = GOLD; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * pw / 2, -5); c.lineTo(s * (pw / 2 + 6), 0); c.lineTo(s * pw / 2, 5); c.closePath(); c.fill(); }
  }
  drawLay(c, L, 0, 1, o.col || '#f6ead0', o.hot || GOLDL, { shadow: 'rgba(0,0,0,0.6)' });
  c.restore();
}
// a parchment scroll (dialogue) centred at (x, y), tail to `to`; thought: dotted trail
export function scroll(c, x, y, text, k, o = {}) {
  if (k <= 0) return; const L = lay(c, text, o.size || 20, o.max || 300, SF, 700), e = ease.back(clamp(k)), bw = L.w + 40, bh = L.h + 18;
  c.save(); c.globalAlpha *= clamp(k * 1.8) * (o.alpha ?? 1); c.translate(x, y); c.scale(0.6 + 0.4 * e, 0.6 + 0.4 * e); c.translate(-x, -y);
  if (o.to && !o.thought) { const [tx, ty] = o.to, by = y + bh / 2 * Math.sign(ty - y || 1); c.beginPath(); c.moveTo(x - 10, by - 2); c.lineTo(lerp(x, tx, 0.8), lerp(by, ty, 0.8)); c.lineTo(x + 10, by - 2); c.closePath(); c.fillStyle = PARCH; c.fill(); c.strokeStyle = '#5a3a1e'; c.lineWidth = 1.5; c.stroke(); }
  if (o.thought && o.to) { const [tx, ty] = o.to; for (let i = 0; i < 3; i++) { const q = 0.35 + i * 0.22; c.beginPath(); c.arc(lerp(x, tx, q), lerp(y + bh / 2, ty, q), 6 - i * 1.6, 0, TAU); c.fillStyle = PARCH; c.fill(); c.strokeStyle = '#5a3a1e'; c.lineWidth = 1.5; c.stroke(); } }
  c.fillStyle = lin(c, 0, y - bh / 2, 0, y + bh / 2, [[0, '#f3e6c4'], [1, '#d9c290']]); c.beginPath(); c.rect(x - bw / 2, y - bh / 2, bw, bh); c.fill();
  c.strokeStyle = '#5a3a1e'; c.lineWidth = 1.5; c.stroke();
  for (const s of [-1, 1]) { const rx = x + s * bw / 2; c.fillStyle = '#c4a46a'; c.beginPath(); c.ellipse(rx, y, 7, bh / 2 + 4, 0, 0, TAU); c.fill(); c.stroke(); c.fillStyle = '#8a6a3a'; c.beginPath(); c.ellipse(rx, y, 3, bh / 2, 0, 0, TAU); c.fill(); }
  drawLay(c, L, x, y + 1, o.col || '#2a1608', o.hot || CRIMSON);
  c.restore();
}
// a modern speech bubble (clean sans, for the TODAY segment)
export function bubble(c, x, y, text, k, o = {}) {
  if (k <= 0) return; const L = lay(c, text, o.size || 19, o.max || 330, TF, 800), e = ease.back(clamp(k)), bw = L.w + 28, bh = L.h + 18;
  c.save(); c.globalAlpha *= clamp(k * 1.8) * (o.alpha ?? 1); c.translate(x, y); c.scale(0.6 + 0.4 * e, 0.6 + 0.4 * e); c.translate(-x, -y);
  const bg = o.bg || '#f4f7fa';
  if (o.to && !o.thought) { const [tx, ty] = o.to, by = y + bh / 2 * Math.sign(ty - y || 1); c.beginPath(); c.moveTo(x - 10, by - 2); c.lineTo(lerp(x, tx, 0.8), lerp(by, ty, 0.8)); c.lineTo(x + 10, by - 2); c.closePath(); c.fillStyle = bg; c.fill(); }
  if (o.thought && o.to) { const [tx, ty] = o.to; for (let i = 0; i < 3; i++) { const q = 0.35 + i * 0.22; c.beginPath(); c.arc(lerp(x, tx, q), lerp(y + bh / 2, ty, q), 6 - i * 1.6, 0, TAU); c.fillStyle = bg; c.fill(); } }
  c.fillStyle = bg; c.beginPath(); c.roundRect(x - bw / 2, y - bh / 2, bw, bh, o.thought ? bh / 2 : 12); c.fill();
  drawLay(c, L, x, y + 1, o.col || '#14213d', o.hot || TEAL);
  c.restore();
}
// the big gold law title: "LAW I" + the law
export function lawTitle(c, num, text, x, y, k, t = 0, size = 50) {
  if (k <= 0) return; const e = ease.out(clamp(k));
  c.save(); c.globalAlpha *= clamp(k * 1.5);
  c.font = `700 22px ${SF}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = GOLDL; c.fillText(`L A W   ${num}`, x, y - 52);
  c.strokeStyle = rgba(GOLD, 0.8); c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - 120 * e, y - 32); c.lineTo(x + 120 * e, y - 32); c.stroke();
  const L = lay(c, text, size, 760, SF, 700);
  c.save(); c.translate(x, y + 12); const s = 0.9 + 0.1 * e; c.scale(s, s);
  c.font = `700 ${size}px ${SF}`; c.textBaseline = 'middle';
  L.lines.forEach((ln, i) => {
    const yy = (i - (L.lines.length - 1) / 2) * size * 1.2; let xx = -ln.w / 2;
    for (const tk of ln.ws) {
      c.textAlign = 'left'; c.fillStyle = 'rgba(0,0,0,0.65)'; c.fillText(tk.w, xx + 2, yy + 4);
      const g = c.createLinearGradient(0, yy - size / 2, 0, yy + size / 2); g.addColorStop(0, '#fff0c2'); g.addColorStop(0.5, tk.hot ? '#f0b85a' : GOLDL); g.addColorStop(1, '#9a6a24');
      c.fillStyle = g; c.fillText(tk.w, xx, yy); xx += tk.ww + L.sp;
    }
  });
  // a light glint sweeping across
  c.restore(); c.restore();
}
export function counter(c, n, total = 48) { c.save(); c.font = `700 15px ${SF}`; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillStyle = rgba(GOLDL, 0.85); c.shadowColor = 'rgba(0,0,0,0.8)'; c.shadowBlur = 4; c.fillText(`LAW ${n} / ${total}`, W - 26, 26); c.restore(); }

// ---------------------------------------------------------------- chess
// a chessboard in perspective, centred at (cx, cy), w wide; pieces: [{ type, file 0-7, rank 0-7, col: 'gold'|'ink', glow, dx, dy, s }]
export function chessboard(c, cx, cy, w, t, pieces = [], o = {}) {
  const d = w * 0.36, top = cy - d / 2, bot = cy + d / 2, wt = w * 0.62, wb = w;
  const P = (f, r) => { const v = r / 8, y = lerp(top, bot, v), hw = lerp(wt, wb, v) / 2; return [cx - hw + (f / 8) * hw * 2, y]; };
  c.save();
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const a = P(f, r), b = P(f + 1, r), cc = P(f + 1, r + 1), dd = P(f, r + 1);
    c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineTo(...cc); c.lineTo(...dd); c.closePath();
    c.fillStyle = (r + f) % 2 ? 'rgba(13,10,15,0.92)' : rgba(o.light || '#e9c98a', 0.85); c.fill();
  }
  const a = P(0, 0), b = P(8, 0), cc = P(8, 8), dd = P(0, 8);
  c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineTo(...cc); c.lineTo(...dd); c.closePath(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  // board edge (thickness)
  c.beginPath(); c.moveTo(...dd); c.lineTo(...cc); c.lineTo(cc[0], cc[1] + 14); c.lineTo(dd[0], dd[1] + 14); c.closePath(); c.fillStyle = INK; c.fill();
  // pieces, back rank first
  for (const p of [...pieces].sort((x, y) => x.rank - y.rank)) {
    const [px, py] = P(p.file + 0.5, p.rank + 0.5), sc = lerp(0.62, 1, p.rank / 8) * (p.s || 1) * w / 640;
    piece(c, p.type, px + (p.dx || 0), py + (p.dy || 0), sc, p.col === 'gold' ? GOLD : INK, p.glow);
  }
  c.restore();
}
export function piece(c, type, x, y, s, col = INK, glow = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (glow) { c.shadowColor = rgba(GOLDL, glow); c.shadowBlur = 25; }
  c.fillStyle = col; c.strokeStyle = col === INK ? 'rgba(255,214,150,0.55)' : '#6a4a14'; c.lineWidth = 1.5;
  c.beginPath(); c.ellipse(0, 0, 22, 7, 0, 0, TAU); c.fill(); c.stroke();
  const body = h => { c.beginPath(); c.moveTo(-16, -2); c.quadraticCurveTo(-8, -h * 0.4, -6, -h * 0.75); c.lineTo(6, -h * 0.75); c.quadraticCurveTo(8, -h * 0.4, 16, -2); c.closePath(); c.fill(); c.stroke(); };
  if (type === 'pawn') { body(40); c.beginPath(); c.arc(0, -40, 10, 0, TAU); c.fill(); c.stroke(); }
  else if (type === 'bishop') { body(64); c.beginPath(); c.ellipse(0, -64, 10, 15, 0, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.arc(0, -82, 4, 0, TAU); c.fill(); }
  else if (type === 'queen') { body(72); c.beginPath(); c.moveTo(-12, -54); for (let i = 0; i <= 5; i++) c.lineTo(-12 + i * 4.8, -54 - (i % 2 ? 6 : 20)); c.lineTo(12, -54); c.closePath(); c.fill(); c.stroke(); }
  else if (type === 'king') { body(78); c.beginPath(); c.rect(-11, -78, 22, 10); c.fill(); c.stroke(); c.fillRect(-2.5, -102, 5, 24); c.fillRect(-9, -94, 18, 5); }
  else if (type === 'knight') { body(44); c.beginPath(); c.moveTo(-8, -40); c.quadraticCurveTo(-12, -70, 6, -76); c.lineTo(16, -60); c.lineTo(8, -56); c.lineTo(10, -40); c.closePath(); c.fill(); c.stroke(); }
  c.restore();
}

// ---------------------------------------------------------------- period sets (all silhouettes; `win` = window glow colour)
// Vaux-le-Vicomte: central dome + lantern, wings with steep roofs; k = how much is built (reveals from the ground up)
export function chateau(c, x, y, s, o = {}) {
  const k = o.k ?? 1, win = o.win || GOLDL, lit = o.lit ?? 1, col = o.col || INK;
  c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.rect(-400, -260 * k - 2, 800, 262 * k + 2); c.clip();
  c.fillStyle = col;
  c.fillRect(-60, -150, 120, 150); c.beginPath(); c.ellipse(0, -150, 62, 70, 0, Math.PI, TAU); c.fill(); c.fillRect(-10, -232, 20, 18); c.beginPath(); c.moveTo(-8, -232); c.lineTo(0, -250); c.lineTo(8, -232); c.fill();
  for (const sd of [-1, 1]) { c.fillRect(sd > 0 ? 60 : -230, -110, 170, 110); c.beginPath(); c.moveTo(sd > 0 ? 55 : -235, -110); c.lineTo(sd * 145, -165); c.lineTo(sd > 0 ? 235 : -55, -110); c.fill(); c.fillRect(sd * 120 - 6, -175, 12, 30); c.fillRect(sd * 175 - 6, -160, 12, 30); }
  c.fillRect(-250, -12, 500, 12);
  if (lit > 0) { c.fillStyle = rgba(win, lit); for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) c.fillRect(sd > 0 ? 75 + i * 25 : -220 + i * 25, -92 + j * 40, 10, 22); for (let i = 0; i < 3; i++) c.fillRect(-36 + i * 28, -120, 14, 34); c.beginPath(); c.arc(0, -20, 18, Math.PI, TAU); c.rect(-18, -20, 36, 20); c.fill(); }
  c.restore();
}
// Versailles: a long, low, very wide palace with rows of windows
export function versailles(c, x, y, s, o = {}) {
  const win = o.win || GOLDL, col = o.col || INK;
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col;
  c.fillRect(-460, -90, 920, 90); c.fillRect(-120, -130, 240, 130); c.beginPath(); c.moveTo(-130, -130); c.lineTo(0, -170); c.lineTo(130, -130); c.fill();
  for (let i = -9; i <= 9; i++) { c.fillRect(i * 50 - 4, -104, 8, 16); }
  c.fillStyle = rgba(win, o.lit ?? 1); for (let i = 0; i < 34; i++) for (let j = 0; j < 2; j++) c.fillRect(-445 + i * 26.5, -76 + j * 36, 9, 22); for (let i = 0; i < 7; i++) c.fillRect(-100 + i * 30, -118, 12, 22);
  c.restore();
}
// a throne with a gold sun emblem behind it
export function throne(c, x, y, s, t = 0, o = {}) {
  if (o.crumble) {
    const cv = throne.cv ||= new OffscreenCanvas(800, 1040), g = cv.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 800, 1040); g.setTransform(2, 0, 0, 2, 400, 960);
    throne(g, 0, 0, 1, t, { ...o, crumble: 0 });
    g.globalCompositeOperation = 'destination-out'; const r = rng(3);
    for (let i = 0; i < 22 * o.crumble; i++) { const a = r() * Math.PI * 2, d = 40 + r() * 70; g.beginPath(); g.arc(Math.cos(a) * d * 0.9, -150 + Math.sin(a) * d * 1.4, 7 + r() * 16, 0, TAU); g.fill(); }
    g.globalCompositeOperation = 'source-over';
    c.save(); c.translate(x, y); c.scale(s, s); c.drawImage(cv, -200, -480, 400, 520); c.restore(); return;
  }
  c.save(); c.translate(x, y); c.scale(s, s);
  if (o.sun !== false) { c.save(); c.translate(0, -230); c.rotate(t * 0.08); c.fillStyle = rgba(GOLD, o.sunA ?? 0.9); for (let i = 0; i < 16; i++) { c.rotate(TAU / 16); c.beginPath(); c.moveTo(-8, -46); c.lineTo(0, -92 - (i % 2) * 18); c.lineTo(8, -46); c.fill(); } c.beginPath(); c.arc(0, 0, 46, 0, TAU); c.fill(); c.restore(); }
  c.fillStyle = INK; c.beginPath(); c.moveTo(-50, 0); c.lineTo(-50, -120); c.lineTo(-58, -200); c.quadraticCurveTo(0, -260, 58, -200); c.lineTo(50, -120); c.lineTo(50, 0); c.closePath(); c.fill();
  c.fillRect(-66, -100, 132, 16); c.fillRect(-70, -140, 14, 40); c.fillRect(56, -140, 14, 40);
  c.restore();
}
// a tall column (foreground parallax)
export function pillar(c, x, y0, y1, w, col = INK) { c.fillStyle = col; c.fillRect(x - w / 2, y0, w, y1 - y0); c.fillRect(x - w / 2 - 10, y0, w + 20, 16); c.fillRect(x - w / 2 - 10, y1 - 16, w + 20, 16); }
export function chandelier(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.rotate(Math.sin(t * 0.7) * 0.03); c.scale(s, s); c.fillStyle = INK; c.strokeStyle = INK; c.lineWidth = 3;
  c.beginPath(); c.moveTo(0, -200); c.lineTo(0, 0); c.stroke(); c.beginPath(); c.ellipse(0, 10, 60, 14, 0, 0, Math.PI); c.fill();
  for (let i = -3; i <= 3; i++) { c.fillRect(i * 18 - 2, -6, 4, 14); c.save(); c.shadowColor = GOLDL; c.shadowBlur = 12; c.fillStyle = GOLDL; c.beginPath(); c.ellipse(i * 18, -12 + Math.sin(t * 9 + i) * 1, 2.5, 5, 0, 0, TAU); c.fill(); c.restore(); }
  c.restore();
}
// a barred window (prison): glow col through the bars
export function barredWindow(c, x, y, w, h, col = CRIMSON, t = 0) {
  c.save(); c.fillStyle = rad(c, x + w / 2, y + h / 2, 5, w * 1.6, [[0, rgba(col, 0.9)], [1, rgba(col, 0)]]); c.fillRect(x - w, y - h, w * 3, h * 3);
  c.fillStyle = mix(col, '#ffffff', 0.25); c.fillRect(x, y, w, h);
  c.fillStyle = INK; for (let i = 1; i < 5; i++) c.fillRect(x + i * w / 5 - 3, y, 6, h); c.fillRect(x, y + h / 2 - 3, w, 6); c.lineWidth = 8; c.strokeStyle = INK; c.strokeRect(x, y, w, h);
  c.restore();
}
export function streetLamp(c, x, y, t, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = rad(c, 0, -170, 4, 140, [[0, 'rgba(255,214,140,0.55)'], [1, 'rgba(255,214,140,0)']]); c.fillRect(-150, -320, 300, 330); c.fillStyle = INK; c.fillRect(-4, -160, 8, 160); c.beginPath(); c.moveTo(-14, -160); c.lineTo(14, -160); c.lineTo(10, -190); c.lineTo(-10, -190); c.closePath(); c.fill(); c.fillStyle = rgba(GOLDL, 0.9 + 0.1 * noise1(t * 9)); c.fillRect(-7, -186, 14, 22); c.restore(); }
// a horse-drawn carriage (wheel turns with `roll`)
export function carriage(c, x, y, s, roll = 0, t = 0) {
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = INK; c.strokeStyle = INK;
  c.beginPath(); c.moveTo(-70, -40); c.quadraticCurveTo(-80, -120, -40, -125); c.lineTo(40, -125); c.quadraticCurveTo(80, -120, 70, -40); c.closePath(); c.fill(); c.fillRect(-60, -132, 120, 8);
  c.fillStyle = rgba(GOLDL, 0.85); c.fillRect(-28, -110, 22, 34); c.fillRect(8, -110, 22, 34); c.fillStyle = INK;
  for (const wx of [-48, 48]) { c.save(); c.translate(wx, -26); c.rotate(roll); c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 26, 0, TAU); c.stroke(); c.lineWidth = 2.5; for (let i = 0; i < 8; i++) { c.rotate(TAU / 8); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 24); c.stroke(); } c.restore(); }
  // the horse
  const bob = Math.sin(t * 8) * 3;
  c.save(); c.translate(150, bob); c.beginPath(); c.ellipse(0, -70, 48, 22, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(34, -82); c.lineTo(58, -122); c.lineTo(74, -118); c.lineTo(60, -76); c.closePath(); c.fill(); c.beginPath(); c.ellipse(74, -116, 16, 8, 0.5, 0, TAU); c.fill();
  for (const [lx, ph] of [[-32, 0], [-20, 1.6], [24, 0.8], [36, 2.4]]) { const a = Math.sin(t * 8 + ph) * 0.35; c.save(); c.translate(lx, -56); c.rotate(a); c.fillRect(-3, 0, 6, 56); c.restore(); }
  c.lineWidth = 3; c.beginPath(); c.moveTo(-50, -80); c.quadraticCurveTo(-60, -60, -58, -40); c.stroke(); c.restore();
  c.lineWidth = 3; c.beginPath(); c.moveTo(70, -50); c.lineTo(110, -60 + bob); c.stroke();
  c.restore();
}
export function feastTable(c, x, y, w, t) {
  c.save(); c.translate(x, y); c.fillStyle = INK; c.fillRect(-w / 2, -40, w, 12); c.beginPath(); c.moveTo(-w / 2, -28); c.lineTo(w / 2, -28); c.lineTo(w / 2 - 10, 0); c.lineTo(-w / 2 + 10, 0); c.closePath(); c.fill();
  for (let i = 0; i < 6; i++) { const px = -w / 2 + 30 + i * (w - 60) / 5; c.fillStyle = GOLD; c.beginPath(); c.ellipse(px, -42, 14, 4, 0, 0, TAU); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(px, -50, 9, Math.PI, TAU); c.fill(); }
  for (const cx of [-w / 4, w / 4]) { c.fillStyle = INK; c.fillRect(cx - 2, -90, 4, 50); c.fillRect(cx - 18, -72, 36, 4); for (const dx of [-18, 0, 18]) { c.fillRect(cx + dx - 2, -84, 4, 12); c.save(); c.shadowColor = GOLDL; c.shadowBlur = 10; c.fillStyle = GOLDL; c.beginPath(); c.ellipse(cx + dx, -90 + Math.sin(t * 10 + dx) * 0.8, 2.5, 5, 0, 0, TAU); c.fill(); c.restore(); } }
  c.restore();
}
// a firework burst at (x, y) that started at t0
export function firework(c, x, y, t, t0, col = GOLDL, n = 26, R = 90) {
  const k = t - t0; if (k < 0 || k > 2.2) return; const r = rng(Math.floor(t0 * 100));
  c.save(); c.globalCompositeOperation = 'lighter';
  if (k < 0.35) { c.fillStyle = col; c.globalAlpha = 0.8; c.fillRect(x - 1.5, y + (1 - k / 0.35) * 200, 3, 14); c.restore(); return; }
  const e = ease.out(clamp((k - 0.35) / 0.9)), fade = 1 - clamp((k - 1.0) / 1.2);
  for (let i = 0; i < n; i++) { const a = i / n * TAU + r() * 0.2, rr = R * e * (0.75 + r() * 0.3), px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr + e * e * 26; c.globalAlpha = fade; c.fillStyle = col; c.beginPath(); c.arc(px, py, 2.4, 0, TAU); c.fill(); c.globalAlpha = fade * 0.4; c.strokeStyle = col; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x + Math.cos(a) * rr * 0.7, y + Math.sin(a) * rr * 0.7); c.lineTo(px, py); c.stroke(); }
  c.restore();
}
// a crowd of small silhouettes (heads + shoulders), arms up when cheer > 0
export function crowd(c, x0, x1, y, t, o = {}) {
  const r = rng(o.seed || 5), n = o.n || 18, cheer = o.cheer || 0;
  c.save(); c.fillStyle = o.col || INK;
  for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, (i + r() * 0.6) / n), s = (o.s || 1) * (0.85 + r() * 0.3), b = cheer ? Math.abs(Math.sin(t * 6 + i)) * 4 * cheer : 0, hy = y - 46 * s - b;
    c.beginPath(); c.arc(x, hy, 8 * s, 0, TAU); c.fill();
    c.beginPath(); c.moveTo(x - 15 * s, y + 40); c.lineTo(x - 13 * s, hy + 14 * s); c.quadraticCurveTo(x, hy + 6 * s, x + 13 * s, hy + 14 * s); c.lineTo(x + 15 * s, y + 40); c.fill();
    if (r() < 0.5) { c.beginPath(); c.arc(x, hy - 6 * s, 9 * s, Math.PI, TAU); c.fill(); }   // wigs
    if (cheer > 0 && i % 2 === 0) { c.lineWidth = 4 * s; c.strokeStyle = o.col || INK; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 10 * s, hy + 16 * s); c.lineTo(x + 18 * s, hy - 10 * s - b); c.stroke(); }
  }
  c.restore();
}
// modern office pieces (the TODAY segment)
export function officeSet(c, t, o = {}) {
  c.save(); c.strokeStyle = 'rgba(220,235,255,0.18)'; c.lineWidth = 2;
  for (let x = 60; x < W; x += 140) { c.beginPath(); c.moveTo(x, 70); c.lineTo(x, 440); c.stroke(); }
  c.fillStyle = 'rgba(13,10,15,0.35)'; for (let i = 0; i < 9; i++) { const r = rng(i + 3), bh = 60 + r() * 140; c.fillRect(40 + i * 100, 300 - bh, 70, bh); }   // skyline through the glass
  c.restore();
}
export function screenBoard(c, x, y, w, h, t, o = {}) {
  c.save(); c.fillStyle = INK; c.fillRect(x - 6, y - 6, w + 12, h + 12); c.fillStyle = rgba(o.col || TEALL, 0.9); c.fillRect(x, y, w, h);
  c.fillStyle = 'rgba(13,10,15,0.75)'; const bars = o.bars || [0.3, 0.45, 0.4, 0.62, 0.8]; bars.forEach((b, i) => c.fillRect(x + 16 + i * (w - 32) / bars.length, y + h - 14 - b * (h - 40), (w - 32) / bars.length - 10, b * (h - 40)));
  if (o.label) { c.font = `800 ${o.size || 22}px ${TF}`; c.textAlign = 'left'; c.textBaseline = 'top'; c.fillStyle = o.labelCol || INK; c.fillText(o.label, x + 14, y + 10); }
  c.restore();
}
export function meetingTable(c, x, y, w) { c.save(); c.fillStyle = INK; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x + w / 2 - 20, y + 16); c.lineTo(x - w / 2 + 20, y + 16); c.closePath(); c.fill(); c.fillRect(x - w / 2 + 30, y + 16, 10, 60); c.fillRect(x + w / 2 - 40, y + 16, 10, 60); c.restore(); }
export function laptop(c, x, y, s = 1, glow = TEALL) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = rad(c, 0, -16, 2, 50, [[0, rgba(glow, 0.5)], [1, rgba(glow, 0)]]); c.fillRect(-50, -66, 100, 70); c.fillStyle = INK; c.beginPath(); c.moveTo(-20, 0); c.lineTo(20, 0); c.lineTo(16, -30); c.lineTo(-16, -30); c.closePath(); c.fill(); c.fillStyle = rgba(glow, 0.9); c.fillRect(-13, -27, 26, 22); c.fillStyle = INK; c.fillRect(-26, 0, 52, 4); c.restore(); }
export function ladder(c, x, y, h, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-22, 0); c.lineTo(-12, -h); c.moveTo(22, 0); c.lineTo(12, -h); c.stroke(); c.lineWidth = 4; for (let i = 1; i < h / 34; i++) { const yy = -i * 34, k = i * 34 / h; c.beginPath(); c.moveTo(-22 + 10 * k, yy); c.lineTo(22 - 10 * k, yy); c.stroke(); } c.restore(); }
// the gold law plaque (end of every episode)
export function goldPlaque(c, num, text, x, y, k, t = 0) {
  if (k <= 0) return; const e = ease.back(clamp(k)), w = 640, h = 190;
  c.save(); c.globalAlpha *= clamp(k * 1.5); c.translate(x, y); c.scale(0.8 + 0.2 * e, 0.8 + 0.2 * e);
  c.shadowColor = 'rgba(0,0,0,0.7)'; c.shadowBlur = 30;
  const g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#f6d78f'); g.addColorStop(0.5, '#c8913c'); g.addColorStop(1, '#8a5a1c');
  c.fillStyle = g; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 12); c.fill(); c.shadowBlur = 0;
  c.strokeStyle = '#5a3a10'; c.lineWidth = 3; c.beginPath(); c.roundRect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, 8); c.stroke();
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.beginPath(); c.arc(sx * (w / 2 - 22), sy * (h / 2 - 22), 5, 0, TAU); c.fillStyle = '#5a3a10'; c.fill(); }
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = `700 22px ${SF}`; c.fillStyle = '#4a2c08'; c.fillText(`L A W   ${num}`, 0, -46);
  const L = lay(c, text.toUpperCase(), 40, w - 80, SF, 700);
  L.lines.forEach((ln, i) => { const yy = 14 + (i - (L.lines.length - 1) / 2) * 46; c.font = `700 40px ${SF}`; c.fillStyle = 'rgba(255,240,200,0.5)'; c.fillText(ln.ws.map(w => w.w).join(' '), 1, yy + 2); c.fillStyle = '#3a2206'; c.fillText(ln.ws.map(w => w.w).join(' '), 0, yy); });
  // a moving glint
  const gx = ((t * 0.6) % 1.6 - 0.3) * w - w / 2; c.globalCompositeOperation = 'lighter'; c.fillStyle = lin(c, gx - 60, 0, gx + 60, 0, [[0, 'rgba(255,255,255,0)'], [0.5, 'rgba(255,250,220,0.35)'], [1, 'rgba(255,255,255,0)']]); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 12); c.fill();
  c.restore();
}
// the moral card (the user's rule: every episode ends on a simple moral, never a question)
export function moralCard(c, t, dur, lines, o = {}) {
  screen(c, o.mood || 'dusk', t, { flicker: 0.02 });
  c.fillStyle = 'rgba(8,5,10,0.45)'; c.fillRect(0, 0, W, H);
  if (o.art) { const kk = ease.out(pop(t, 1.0, 0.8)); c.save(); c.globalAlpha = kk; o.art(c, t); c.restore(); }
  const k0 = pop(t, 0.2, 0.4);
  c.save(); c.globalAlpha = k0; c.font = `700 18px ${SF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLDL; c.fillText('M O R A L   O F   T H E   S T O R Y', W / 2, 118); c.fillStyle = rgba(GOLD, 0.8); c.fillRect(W / 2 - 50 * k0, 138, 100 * k0, 2); c.restore();
  lines.forEach((ln, i) => plaque(c, ln, W / 2, 196 + i * 56, o.size || 34, pop(t, 0.7 + i * 0.9, 0.4), { box: false, hot: GOLDL }));
  if (t > dur - 0.9) { c.fillStyle = rgba('#000000', seg(t, dur - 0.9, dur)); c.fillRect(0, 0, W, H); }
}
// the dark-baroque score (harmonic minor, harpsichord-like pulse); drops out at `hushAt`, returns at `backAt`
export function baroqueMusic(o = {}) { return { root: 50, scale: 'harmonic', prog: [0, 5, 3, 4], chord: 2.8, level: 0.2, bells: true, pulse: true, notes: 4, sparse: 0.3, warmth: 1100, attack: 0.8, dyn: o.dyn || [], ...o }; }
// shot-list + story defaults shared by every episode
export function shotList() { const shots = []; shots.add = s => shots.push({ tail: 0, ...s, min: s.d, noSubs: true }); return shots; }
export const SERIES = { landscape: true, bg: INK, endCard: false, noFadeIn: true, coverPlain: true, handleAt: [22, 26], grade: null, vignette: 0.55, grain: 0.06, wipeCols: [GOLD, INK, CRIMSON, INK] };
