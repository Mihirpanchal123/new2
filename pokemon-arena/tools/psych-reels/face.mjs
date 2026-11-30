// face.mjs: close-up dialogue characters ("bust" shots) with a full facial-expression rig, for skit remakes
// (stories/sshubh.mjs). Same family as adult.mjs (two-tone cel shading, clean dark outlines, cool shadows), but the heads
// are big, so the face carries the acting:
//   eyes   lids (0 shut .. 1 normal .. 1.3 wide), squint (lower lid up), look direction, blinks, catchlights
//   brows  raise per side + inner corners (worried up / angry down); forehead, worry and smile lines appear by themselves
//   mouth  open (from the voice track's loudness: lipsync()), wide / pucker, smile / frown, smirk (one-sided)
//   head   yaw (features slide over a cylinder: the far eye narrows, the nose leads), tilt, pitch (nod)
//   hands  open / relax / rub / fist / point / claw / cover poses, on forearms (close-ups) or whole arms (medium shots)
// Sizes are in head units: 1 = the head's height (crown to chin, without hair); P.s = how many pixels that is.
//   bust(c, CH, P)  P = { x, y (head centre), s, t, yaw (-1..1, + = turns to screen-right), tilt (rad), pitch (-1 up..1 down),
//                         headY, face (X(...)), open (mouth 0..1), blink (0..1), shrug (0..1), waist (show down to the hips),
//                         arms: [{ sh?, el, wr, pose, rot?, side, hs, squash, behind }] (head units, from the head centre) }
import { clamp, lerp, ease, noise1, mix, rgba, rng, ell, circ } from './engine.mjs';
import { capsule } from './adult.mjs';

export const INK = '#1a1222';
const SHADOW = '#3b2160';       // shadows lean violet (the purple studio)
const RIM = '#a68aff';          // the violet back-light from the curtain

// ---------------------------------------------------------------- characters
export const GURU = {   // the slim one who hands out proverbs: mint overshirt, big swept hair, thin moustache + goatee
  skin: '#c48b63', hair: '#1c1619', hairHi: '#5d4a55', iris: '#3d2518',
  fw: 0.355, jaw: 0.265, chinW: 0.1, chinY: 0.5, cheekY: 0.1,
  eyeX: 0.152, eyeY: -0.015, eyeW: 0.07, eyeH: 0.04, browY: -0.118, browW: 0.03, noseY: 0.165, mouthY: 0.305, mouthW: 0.094,
  hairStyle: 'swept', stache: 'thin', beard: 'goatee', bags: 0.12,
  neckW: 0.135, shW: 0.9, body: 'shirt', shirt: '#bcdacb', tee: '#17151c', pants: '#22232f', chain: true,
};
export const BHOLA = {  // the stocky one who just wants to know what to do: black tee, slicked-back hair, thick moustache
  skin: '#a96e4b', hair: '#141015', hairHi: '#615262', iris: '#2d1b13',
  fw: 0.41, jaw: 0.32, chinW: 0.15, chinY: 0.49, cheekY: 0.13,
  eyeX: 0.165, eyeY: -0.008, eyeW: 0.067, eyeH: 0.035, browY: -0.108, browW: 0.046, noseY: 0.172, mouthY: 0.312, mouthW: 0.104,
  hairStyle: 'slick', stache: 'thick', beard: 'stubble', bags: 0.55,
  neckW: 0.19, shW: 1.1, body: 'tee', tee: '#1b1a21', pants: '#22232f',
};

// the Isdal Woman series (stories/sisdal1toon.mjs): the woman (dark bob wig, burgundy coat), the father who found her,
// the police investigator (peaked cap)
export const WOMAN = {
  skin: '#d9a77f', hair: '#2a1b17', hairHi: '#6e4a3a', iris: '#4a2e1c', lips: '#a8424c', lashes: true,
  fw: 0.34, jaw: 0.25, chinW: 0.09, chinY: 0.48, cheekY: 0.1,
  eyeX: 0.15, eyeY: -0.01, eyeW: 0.072, eyeH: 0.042, browY: -0.12, browW: 0.024, noseY: 0.16, mouthY: 0.3, mouthW: 0.085,
  hairStyle: 'bob', stache: null, beard: null, bags: 0.1,
  neckW: 0.12, shW: 0.78, body: 'tee', tee: '#6e2b33',
};
export const FATHER = {
  skin: '#e0b48e', hair: '#5a4030', hairHi: '#8a6a52', iris: '#3b4a5a',
  fw: 0.37, jaw: 0.29, chinW: 0.12, chinY: 0.5, cheekY: 0.11,
  eyeX: 0.155, eyeY: -0.012, eyeW: 0.066, eyeH: 0.036, browY: -0.115, browW: 0.04, noseY: 0.17, mouthY: 0.31, mouthW: 0.1,
  hairStyle: 'side', stache: 'thick', beard: null, bags: 0.35,
  neckW: 0.15, shW: 1.0, body: 'shirt', shirt: '#7a5f3e', tee: '#d8d0bd',
};
export const COP = {
  skin: '#e4bb96', hair: '#3a2c24', hairHi: '#6a5446', iris: '#2f3b48',
  fw: 0.38, jaw: 0.31, chinW: 0.14, chinY: 0.5, cheekY: 0.12,
  eyeX: 0.16, eyeY: -0.01, eyeW: 0.064, eyeH: 0.034, browY: -0.112, browW: 0.042, noseY: 0.17, mouthY: 0.31, mouthW: 0.1,
  hairStyle: 'slick', stache: 'thin', beard: 'stubble', bags: 0.45, hat: 'police',
  neckW: 0.16, shW: 1.05, body: 'shirt', shirt: '#2c3b5c', tee: '#c9cfd8',
};

// ---------------------------------------------------------------- expressions
export const NEUTRAL = { browL: 0, browR: 0, browIn: 0, lidL: 1, lidR: 1, squint: 0, lookX: 0, lookY: 0, smile: 0, smirk: 0, wide: 0, pucker: 0, blush: 0, tongue: 0, dizzy: 0, tears: 0 };
export const EX = {
  neutral: {},
  listen: { lidL: 0.9, lidR: 0.9, smile: 0.05 },
  explain: { browL: 0.35, browR: 0.25, smile: 0.12 },                                               // making a point
  wise: { browL: 0.65, browR: 0.05, lidL: 0.72, lidR: 0.66, smile: 0.28, smirk: 0.45 },             // "trust me" half-lids
  smug: { browL: 0.75, browR: -0.1, lidL: 0.68, lidR: 0.6, smile: 0.5, smirk: 0.65 },
  sleepy: { browL: -0.1, browR: -0.1, browIn: 0.25, lidL: 0.35, lidR: 0.3, smile: -0.15 },
  rub: { browIn: 0.45, lidL: 0.35, lidR: 0, squint: 0.3, smile: -0.25 },
  hmm: { browL: -0.35, browR: 0.5, browIn: -0.25, lidL: 0.85, lidR: 0.5, squint: 0.45, smile: -0.12, smirk: -0.35 },   // thinking, one eye squeezed
  confused: { browL: 0.75, browR: -0.15, browIn: 0.6, lidL: 1.12, lidR: 1, smile: -0.35 },
  frustrated: { browL: 0.55, browR: 0.55, browIn: 0.95, lidL: 1.12, lidR: 1.12, smile: -0.45 },
  stunned: { browL: 0.95, browR: 0.95, browIn: 0.55, lidL: 1.3, lidR: 1.3, lookY: -0.8 },
  exasperated: { browL: 0.55, browR: 0.65, browIn: 0.85, lidL: 0, lidR: 0, smile: -0.35 },
  mock: { browL: 0.85, browR: 0.8, browIn: 0.35, lidL: 1.1, lidR: 1.1, smile: 0.2, smirk: 0.3 },
  mimic: { browL: 0.95, browR: 0.9, browIn: 1, lidL: 0.55, lidR: 0.6, smile: -0.55, pucker: 0.25 },        // pulling a whiny face to mock someone
  grin: { browL: 0.6, browR: 0.65, lidL: 0.72, lidR: 0.72, squint: 0.45, smile: 1, smirk: 0.25, wide: 0.45, blush: 0.25 },
  whiny: { browL: 0.75, browR: 0.75, browIn: 1, lidL: 0, lidR: 0, smile: -0.65 },
  ouch: { browL: 0.85, browR: 0.85, browIn: 0.85, lidL: 0, lidR: 0, squint: 1, smile: -0.45 },
  dazed: { browL: 0.35, browR: -0.2, lidL: 0.95, lidR: 0.75, dizzy: 1, smile: -0.2, smirk: -0.3 },
  annoyed: { browL: -0.45, browR: -0.4, browIn: -0.65, lidL: 0.68, lidR: 0.68, smile: -0.2 },
};
export const X = (name, over = {}) => ({ ...NEUTRAL, ...(EX[name] || {}), ...over });
// keyframes: K = [[time, values, ease-in duration (default 0.25 s)], ...] -> the values at t (numbers blend, others switch)
export function keys(K, t) {
  const cur = { ...K[0][1] };
  for (let i = 1; i < K.length; i++) {
    const [tk, v, d = 0.25] = K[i]; if (t < tk) break;
    const e = ease.inOut(clamp((t - tk) / d));
    for (const k in v) cur[k] = typeof v[k] === 'number' ? lerp(cur[k] ?? v[k], v[k], e) : (e > 0.5 ? v[k] : cur[k] ?? v[k]);
  }
  return cur;
}
// a blink every 2-4 s (deterministic): 0..1
export function blink(t, seed = 1) {
  const cell = 3.1, i = Math.floor(t / cell); let best = 0;
  for (const j of [i - 1, i]) { const r = rng(seed * 131 + j * 7919 + 17); const tb = j * cell + 0.4 + r() * 2.3, d = Math.abs(t - tb); if (d < 0.09) best = Math.max(best, 1 - d / 0.09); }
  return best;
}
// mouth opening from the loudness of the voice track (main.mjs puts story.env together): 0..1
export function lipsync(env, T, lead = 0.04) {
  if (!env) return 0;
  const f = (T - (env.at || 0) + lead) * env.rate, i = Math.floor(f);
  const v = j => env.v[j] ?? -100;
  const db = (v(i - 1) * 0.25 + lerp(v(i), v(i + 1), f - i) + v(i + 2) * 0.25) / 1.5;
  return clamp(Math.pow(clamp((db - env.floor) / (env.peak - env.floor)), 0.85) * 1.1);
}

// ---------------------------------------------------------------- helpers
function spline(c, pts, closed = true) {
  const n = pts.length, P = i => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
  if (closed) c.closePath();
}
const line = (c, pts, col, w) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
const qline = (c, a, ctl, b, col, w) => { c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(ctl[0], ctl[1], b[0], b[1]); c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
// two-tone fill (shadow, then the lit part = the same shape moved towards the light) + violet rim on the far side + outline
function cel(c, path, base, off, lw, rim = 0.8, rimW = 0.05) {
  path(); c.fillStyle = mix(base, SHADOW, 0.32); c.fill();
  c.save(); path(); c.clip();
  c.save(); c.translate(-off[0], -off[1]); path(); c.fillStyle = base; c.fill(); c.restore();
  if (rim) { const g = c.createLinearGradient(-0.4, 0, 0.6, 0); g.addColorStop(0, rgba(RIM, 0)); g.addColorStop(0.55, rgba(RIM, 0)); g.addColorStop(1, rgba(RIM, rim)); path(); c.lineWidth = rimW; c.strokeStyle = g; c.stroke(); }
  c.restore();
  if (lw) { path(); c.lineWidth = lw; c.strokeStyle = INK; c.stroke(); }
}

// where a point of the face ends up on screen (for accents, props)
export function headPt(CH, P, x0, y0) {
  const Yw = clamp(P.yaw || 0, -1, 1) * 0.62, R = CH.fw;
  const hx = Math.abs(x0) < R ? R * Math.sin(Math.asin(x0 / R) + Yw) : x0 + Math.sin(Yw) * R * 0.3;
  const a = P.tilt || 0, dy = y0 - 0.48, sh = (P.shrug || 0) * 0.07;
  return [P.x + (hx * Math.cos(a) - dy * Math.sin(a)) * P.s, P.y + (0.48 + (P.headY || 0) + sh + hx * Math.sin(a) + dy * Math.cos(a)) * P.s];
}

// ---------------------------------------------------------------- the whole character
export function bust(c, CH, P) {
  const F = { ...NEUTRAL, ...(P.face || {}) }, t = P.t || 0, lw = P.lw ?? 0.011;
  // life: tiny eye darts while looking
  F.lookX += noise1(t * 1.3 + 5) * 0.07; F.lookY += noise1(t * 1.1 + 11) * 0.05;
  const Yw = clamp(P.yaw || 0, -1, 1) * 0.62, R = CH.fw;
  const G = {
    Yw, R, sY: Math.sin(Yw), open: clamp(Math.max(P.open || 0, F.tongue * 0.24)), mark: P.mark, bl: P.blink ?? 0, lw, t, fy: (P.pitch || 0) * 0.045,
    skinS: mix(CH.skin, SHADOW, 0.32),
    PX: (x0, d = 1) => R * d * Math.sin(Math.asin(clamp(x0 / R, -0.999, 0.999)) + Yw),
    SC: x0 => { const a = Math.asin(clamp(x0 / R, -0.999, 0.999)); return clamp(Math.cos(a + Yw) / Math.cos(a), 0.15, 1.25); },
  };
  c.save(); c.translate(P.x, P.y); c.scale(P.s, P.s); c.lineJoin = 'round'; c.lineCap = 'round';
  for (const A of P.arms || []) if (A && A.behind) drawArm(c, CH, A, lw);
  if (!P.noBody) body(c, CH, P, G);
  c.save(); const sh = (P.shrug || 0) * 0.07; c.translate(0, 0.48 + (P.headY || 0) + sh); c.rotate(P.tilt || 0); c.translate(0, -0.48); if (P.hsq) c.scale(P.hsq[0], P.hsq[1]);
  head(c, CH, F, G, P);
  c.restore();
  for (const A of P.arms || []) if (A && !A.behind) drawArm(c, CH, A, lw);
  c.restore();
}

// ---------------------------------------------------------------- body: neck, torso (tee or open shirt), hips
function body(c, CH, P, G) {
  const nw = CH.neckW, sw = CH.shW, lw = G.lw, bot = P.waist ? 2.45 : 3.8, hm = P.waist ? 0.84 : 0.97, br = 1 + 0.009 * Math.sin((P.t || 0) * 1.8), up = (P.shrug || 0) * 0.08;
  // pants first (medium shots)
  if (P.waist) for (const sd of [-1, 1]) cel(c, () => { c.beginPath(); c.moveTo(sd * sw * hm, bot - 0.05); c.lineTo(sd * 0.01, bot - 0.05); c.lineTo(sd * 0.03, bot + 0.5); c.lineTo(sd * 0.06, bot + 1.9); c.lineTo(sd * sw * 0.78, bot + 1.9); c.closePath(); }, CH.pants, [0.08, 0], lw, 0.5);
  // neck + the chin's shadow on it
  const neck = () => { c.beginPath(); c.moveTo(-nw, 0.22); c.lineTo(nw, 0.22); c.lineTo(nw * 1.15, 0.86); c.lineTo(-nw * 1.15, 0.86); c.closePath(); };
  cel(c, neck, CH.skin, [0.06, 0], lw, 0.6);
  c.save(); neck(); c.clip(); ell(c, G.sY * 0.12, 0.5, nw * 1.4, 0.09); c.fillStyle = rgba(mix(CH.skin, SHADOW, 0.55), 0.75); c.fill(); c.restore();
  c.save(); c.translate(0, 0.66); c.scale(1, br); c.translate(0, -0.66);
  if (CH.body === 'tee') {
    const torso = () => { c.beginPath(); c.moveTo(-nw * 1.12, 0.66 - up * 0.3); c.quadraticCurveTo(0, 0.88, nw * 1.12, 0.66 - up * 0.3); c.quadraticCurveTo(sw * 0.6, 0.69 - up, sw * 0.93, 0.86 - up); c.quadraticCurveTo(sw * 1.05, 0.95 - up, sw * 1.03, 1.25); c.lineTo(sw * hm, bot); c.lineTo(-sw * hm, bot); c.lineTo(-sw * 1.03, 1.25); c.quadraticCurveTo(-sw * 1.05, 0.95 - up, -sw * 0.93, 0.86 - up); c.quadraticCurveTo(-sw * 0.6, 0.69 - up, -nw * 1.12, 0.66 - up * 0.3); c.closePath(); };
    cel(c, torso, CH.tee, [0.1, 0], lw, 0.95, 0.06);
    qline(c, [-nw * 1.02, 0.7], [0, 0.93], [nw * 1.02, 0.7], mix(CH.tee, '#ffffff', 0.12), 0.022);       // the ribbed neckline
    line(c, [[sw * 0.55, 1.15], [sw * 0.62, 1.6]], rgba('#000000', 0.35), 0.012);                            // a fold
    line(c, [[-sw * 0.5, 1.3], [-sw * 0.58, 1.75]], rgba('#ffffff', 0.06), 0.012);
  } else {
    // the black tee inside, then the two open panels of the shirt, then the collar flaps
    const tee = () => { c.beginPath(); c.moveTo(-nw * 1.3, 0.64); c.quadraticCurveTo(0, 0.85, nw * 1.3, 0.64); c.lineTo(0.3, bot); c.lineTo(-0.3, bot); c.closePath(); };
    cel(c, tee, CH.tee, [0.05, 0], lw, 0);
    qline(c, [-nw * 1.05, 0.68], [0, 0.86], [nw * 1.05, 0.68], mix(CH.tee, '#ffffff', 0.1), 0.016);
    if (CH.chain) { qline(c, [-nw * 0.95, 0.66], [0, 1.02], [nw * 0.95, 0.66], '#d9d9e2', 0.009); circ(c, 0, 0.85, 0.016); c.fillStyle = '#e6e6ee'; c.fill(); }
    for (const sd of [-1, 1]) {
      const panel = () => { c.beginPath(); c.moveTo(sd * nw * 1.1, 0.6 - up * 0.3); c.quadraticCurveTo(sd * sw * 0.6, 0.67 - up, sd * sw * 0.93, 0.86 - up); c.quadraticCurveTo(sd * sw * 1.05, 0.95 - up, sd * sw * 1.03, 1.25); c.lineTo(sd * sw * hm, bot); c.lineTo(sd * 0.17, bot); c.lineTo(sd * 0.13, 1.25); c.lineTo(sd * 0.17, 0.9); c.closePath(); };
      cel(c, panel, CH.shirt, [0.09, 0], lw, 0.7);
      const flap = () => { c.beginPath(); c.moveTo(sd * nw * 1.0, 0.55 - up * 0.3); c.lineTo(sd * (nw + 0.13), 0.6 - up * 0.6); c.lineTo(sd * 0.37, 0.84 - up * 0.6); c.lineTo(sd * 0.19, 0.95); c.lineTo(sd * nw * 1.05, 0.7); c.closePath(); };
      cel(c, flap, mix(CH.shirt, '#ffffff', 0.18), [0.03, 0.02], lw, 0);
      line(c, [[sd * sw * 0.55, 1.2], [sd * sw * 0.6, 1.7]], rgba(mix(CH.shirt, SHADOW, 0.5), 0.5), 0.012);
    }
    if (P.waist) for (let i = 0; i < 4; i++) { circ(c, 0.15, 1.15 + i * 0.32, 0.013); c.fillStyle = '#eef3f0'; c.fill(); }
  }
  if (P.waist) { c.beginPath(); c.rect(-sw * hm, bot - 0.02, sw * hm * 2, 0.07); c.fillStyle = '#2a1c16'; c.fill(); c.lineWidth = lw; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.rect(-0.05, bot - 0.025, 0.1, 0.08); c.fillStyle = '#b9b3a6'; c.fill(); c.stroke(); }
  c.restore();
}

// ---------------------------------------------------------------- the head
function headPts(CH, jd, sY) {
  const R = CH.fw, j = CH.jaw, cw = CH.chinW, cy = CH.chinY;
  const half = [[0, -0.5], [R * 0.72, -0.45], [R * 0.97, -0.26], [R, -0.04], [R * 0.96, CH.cheekY + 0.07], [j + 0.025, 0.33 + jd * 0.5], [cw + 0.05, cy - 0.045 + jd * 0.9], [0, cy + jd]];
  const pts = [...half, ...half.slice(1, -1).reverse().map(([x, y]) => [-x, y])];
  return pts.map(([x, y]) => { const w = clamp((y + 0.15) / 0.65) * (1 - Math.abs(x) / R * 0.55); return [x + sY * R * 0.55 * w, y]; });
}
function head(c, CH, F, G, P) {
  const { R, sY, lw, PX, skinS } = G, jd = G.open * 0.06;
  hairBack(c, CH, G);
  if (CH.hairStyle !== 'bob') for (const sd of [-1, 1]) ear(c, CH, sd, G);
  const pts = headPts(CH, jd, sY), path = () => spline(c, pts, true);
  cel(c, path, CH.skin, [0.06, 0.035], 0, 0.9, 0.055);
  c.save(); path(); c.clip();
  // warm cheeks, stubble, a soft shadow under the hairline
  for (const sd of [-1, 1]) { ell(c, PX(sd * 0.21), 0.13 + G.fy, 0.085 * G.SC(sd * 0.21), 0.05); c.fillStyle = rgba('#e2735f', 0.1 + F.blush * 0.35 + Math.max(0, F.smile) * 0.06); c.fill(); }
  { const a = CH.beard === 'stubble' ? 0.15 : 0.07; c.save(); c.translate(sY * R * 0.45, 0.46 + jd); c.scale(1, 0.42); const g = c.createRadialGradient(0, 0, 0.02, 0, 0, R * 1.05); g.addColorStop(0, rgba(CH.hair, a)); g.addColorStop(0.55, rgba(CH.hair, a * 0.75)); g.addColorStop(1, rgba(CH.hair, 0)); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }
  ell(c, sY * 0.05, -0.36, R * 1.1, 0.1); c.fillStyle = rgba(skinS, 0.35); c.fill();
  if (G.mark && G.mark.k > 0) handprint(c, PX(G.mark.x0), 0.2 + G.fy, G.mark.k, G.mark.rot ?? -0.25, G.SC(G.mark.x0));
  c.restore();
  path(); c.lineWidth = lw; c.strokeStyle = INK; c.stroke();
  // P.faceless 0..1: the features fade away into smooth skin like an egg (Mujina); 0 = a normal face
  const fl = clamp(P.faceless || 0);
  if (fl < 1) {
    c.save(); c.globalAlpha *= 1 - fl;
    wrinkles(c, CH, F, G);
    nose(c, CH, F, G);
    for (const sd of [-1, 1]) eye(c, CH, F, G, sd);
    for (const sd of [-1, 1]) brow(c, CH, F, G, sd);
    mouth(c, CH, F, G);
    if (F.tears > 0.02) for (const sd of [-1, 1]) tears(c, CH, F, G, sd);
    if (CH.age) ageLines(c, CH, G);
    c.restore();
  }
  if (fl > 0) {   // the egg: a soft sheen on the blank face, a faint shadow where the eyes should be
    c.save(); path(); c.clip(); c.globalAlpha *= fl;
    const g = c.createRadialGradient(sY * 0.1 - 0.08, -0.12, 0.01, sY * 0.1, 0.02, R * 1.1); g.addColorStop(0, 'rgba(255,250,240,0.42)'); g.addColorStop(0.45, 'rgba(255,250,240,0.08)'); g.addColorStop(1, 'rgba(255,250,240,0)');
    c.fillStyle = g; c.fillRect(-1, -1, 2, 2);
    for (const sd of [-1, 1]) { ell(c, PX(sd * 0.15), 0.0 + G.fy, 0.07, 0.035); c.fillStyle = rgba(skinS, 0.12); c.fill(); }
    c.restore();
  }
  hairFront(c, CH, G);
  if (CH.specs || P.specs) specs(c, CH, G, CH.specsCol);
  if (P.shades) shades(c, CH, G, P.shades);
  if (CH.hat === 'police' || P.hat === 'police') policeCap(c, CH, G);
}
function ear(c, CH, sd, G) {
  const vis = clamp(0.75 - sd * G.sY * 1.7, 0, 1.4); if (vis < 0.05) return;
  const x = sd * CH.fw * 0.95 + G.sY * 0.05, y = 0.02 + G.fy * 0.5;
  const shape = () => { ell(c, x + sd * 0.025 * vis, y, 0.05 * vis + 0.01, 0.085); };
  cel(c, shape, CH.skin, [sd * 0.02, 0], G.lw, 0.5);
  qline(c, [x + sd * 0.03 * vis, y - 0.045], [x + sd * 0.065 * vis, y], [x + sd * 0.03 * vis, y + 0.045], rgba(G.skinS, 0.9), G.lw * 0.8);
}
function eye(c, CH, F, G, sd) {
  const { PX, SC, fy, lw, sY } = G;
  const x0 = sd * CH.eyeX, ex = PX(x0), sc = SC(x0), y = CH.eyeY + fy;
  const ew = CH.eyeW * sc, eh = CH.eyeH;
  const lid = Math.max(0, (sd < 0 ? F.lidL : F.lidR)) * (1 - G.bl);
  const sq = clamp(F.squint + Math.max(0, F.smile) * 0.3);
  const xo = ex + sd * ew, xi = ex - sd * ew, yo = y - 0.006, yi = y + 0.002, cy = (yo + yi) / 2;
  const lowY = y + eh * (0.95 - 0.7 * sq);
  if (lid < 0.12) {   // shut: the lash line sags into a curve
    qline(c, [xo, yo], [ex, 2 * (y + eh * 0.5) - cy], [xi, yi], INK, lw * 1.5);
    line(c, [[xo, yo], [xo + sd * 0.016, yo - 0.006]], INK, lw * 1.1);
    if (F.browIn > 0.5 || sq > 0.4) for (const k of [0.6, 1.25]) qline(c, [ex - ew * 0.5, y + eh * k + 0.012], [ex, y + eh * (k + 0.5) + 0.012], [ex + ew * 0.5, y + eh * k + 0.012], rgba(G.skinS, 0.8), lw * 0.6);
    return;
  }
  const topY = lid <= 1 ? lerp(lowY - 0.003, y - eh, lid) : y - eh * (1 + (lid - 1) * 1.3);
  const cTop = 2 * topY - cy, cLow = 2 * lowY - cy;
  const shape = () => { c.beginPath(); c.moveTo(xo, yo); c.quadraticCurveTo(ex, cTop, xi, yi); c.quadraticCurveTo(ex, cLow, xo, yo); c.closePath(); };
  shape(); c.fillStyle = '#f6efe5'; c.fill();
  c.save(); shape(); c.clip();
  if (F.dizzy > 0.5) {
    c.beginPath(); for (let i = 0; i <= 44; i++) { const a = i * 0.42 + G.t * 14 * sd, r = i / 44 * eh * 1.05; const px = ex + Math.cos(a) * r * Math.max(0.6, sc), py = y + 0.004 + Math.sin(a) * r; i ? c.lineTo(px, py) : c.moveTo(px, py); }
    c.strokeStyle = INK; c.lineWidth = lw * 0.9; c.stroke(); c.restore();
    qline(c, [xo + sd * 0.003, yo + 0.002], [ex, cTop], [xi, yi], INK, lw * 1.75);
    return;
  }
  const ir = eh * 0.98, ix = ex + clamp(F.lookX, -1, 1) * ew * 0.55 + sY * ew * 0.12, iy = y + clamp(F.lookY, -1, 1) * eh * 0.55 + eh * 0.05;
  c.save(); c.translate(ix, iy); c.scale(Math.max(0.55, Math.min(1, sc)), 1);
  circ(c, 0, 0, ir); c.fillStyle = CH.iris; c.fill(); c.lineWidth = lw * 0.5; c.strokeStyle = INK; c.stroke();
  circ(c, 0, ir * 0.1, ir * 0.62); c.fillStyle = mix(CH.iris, '#8a5a3a', 0.35); c.fill();
  circ(c, 0, 0, ir * 0.46); c.fillStyle = '#0b0809'; c.fill();
  circ(c, -ir * 0.33, -ir * 0.36, ir * 0.27); c.fillStyle = '#ffffff'; c.fill();
  circ(c, ir * 0.3, ir * 0.3, ir * 0.1); c.fillStyle = 'rgba(255,255,255,0.8)'; c.fill();
  c.restore();
  qline(c, [xo, yo], [ex, cTop], [xi, yi], 'rgba(60,25,60,0.35)', eh * 0.75);   // the lid's shadow on the eyeball
  c.restore();
  qline(c, [xo + sd * 0.003, yo + 0.002], [ex, cTop], [xi, yi], INK, lw * 1.75);
  line(c, [[xo, yo], [xo + sd * 0.017, yo - 0.008]], INK, lw * 1.2);
  if (CH.lashes) { line(c, [[lerp(ex, xo, 0.7), yo - eh * 0.75], [lerp(ex, xo, 0.7) + sd * 0.014, yo - eh * 0.75 - 0.014]], INK, lw); line(c, [[lerp(ex, xo, 0.4), yo - eh * 0.95], [lerp(ex, xo, 0.4) + sd * 0.006, yo - eh * 0.95 - 0.016]], INK, lw); }
  qline(c, [xo, yo], [ex, cLow], [xi, yi], rgba(INK, 0.45), lw * 0.7);
  const crY = Math.min(y - eh * 1.7, topY - eh * 0.55), a = [lerp(ex, xo, 0.9), y - eh * 0.85], b = [lerp(ex, xi, 0.75), y - eh * 1.05];
  qline(c, a, [ex, 2 * crY - (a[1] + b[1]) / 2], b, rgba(mix(CH.skin, SHADOW, 0.6), 0.6), lw * 0.6);
  if (CH.bags) qline(c, [lerp(ex, xo, 0.55), lowY + eh * 0.6], [ex, lowY + eh * 1.35], [lerp(ex, xi, 0.6), lowY + eh * 0.65], rgba(mix(CH.skin, SHADOW, 0.6), CH.bags * 0.6), lw * 0.6);
  if (sq > 0.2) qline(c, [lerp(ex, xo, 0.7), lowY + eh * 0.9], [ex, lowY + eh * 1.6], [lerp(ex, xi, 0.7), lowY + eh * 0.95], rgba(mix(CH.skin, SHADOW, 0.6), sq * 0.7), lw * 0.6);
}
function brow(c, CH, F, G, sd) {
  const { PX, SC } = G, r = sd < 0 ? F.browL : F.browR, inn = F.browIn;
  const base = CH.browY + G.fy + F.squint * 0.012;
  const A = [PX(sd * (CH.eyeX - CH.eyeW * 1.05)), base - r * 0.035 - inn * 0.045];
  const B = [PX(sd * (CH.eyeX + CH.eyeW * 1.3)), base - r * 0.028 + inn * 0.012 + 0.012];
  const M = [(A[0] + B[0]) / 2, Math.min(A[1], B[1]) - 0.02 - Math.max(0, r) * 0.012 + Math.max(0, -inn) * 0.012];
  const ctl = [2 * M[0] - (A[0] + B[0]) / 2, 2 * M[1] - (A[1] + B[1]) / 2], bw = CH.browW * clamp(SC(sd * CH.eyeX), 0.5, 1.2);
  const top = [], bot = [];
  for (let i = 0; i <= 12; i++) {
    const u = i / 12, x = (1 - u) ** 2 * A[0] + 2 * u * (1 - u) * ctl[0] + u * u * B[0], y = (1 - u) ** 2 * A[1] + 2 * u * (1 - u) * ctl[1] + u * u * B[1];
    const dx = 2 * (1 - u) * (ctl[0] - A[0]) + 2 * u * (B[0] - ctl[0]), dy = 2 * (1 - u) * (ctl[1] - A[1]) + 2 * u * (B[1] - ctl[1]), L = Math.hypot(dx, dy) || 1;
    const th = bw * lerp(1, 0.42, u) * (0.6 + 0.4 * Math.sin(Math.min(1, u * 4 + 0.2) * Math.PI / 2));
    top.push([x - dy / L * th / 2, y + dx / L * th / 2]); bot.push([x + dy / L * th / 2, y - dx / L * th / 2]);
  }
  c.beginPath(); top.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); for (let i = bot.length - 1; i >= 0; i--) c.lineTo(bot[i][0], bot[i][1]); c.closePath();
  c.fillStyle = mix(CH.hair, INK, 0.3); c.fill();
}
function nose(c, CH, F, G) {
  const { PX, fy, lw, sY, skinS, Yw } = G, nx = PX(0, 1.2), ny = CH.noseY + fy, side = sY < -0.08 ? -1 : 1, k = 0.7 + 0.3 * Math.cos(Yw);
  const ey = CH.eyeY + fy;
  c.beginPath(); c.moveTo(PX(side * 0.03), ey + 0.04); c.quadraticCurveTo(nx + side * 0.05 * k, ny - 0.06, nx + side * 0.04 * k, ny - 0.005); c.lineTo(nx + side * 0.008, ny - 0.02); c.quadraticCurveTo(nx + side * 0.02, ny - 0.07, PX(side * 0.012), ey + 0.05); c.closePath();
  c.fillStyle = rgba(skinS, 0.55); c.fill();
  ell(c, nx + side * 0.01, ny + 0.042, 0.05 * k, 0.013); c.fillStyle = rgba(skinS, 0.4); c.fill();
  c.beginPath(); c.moveTo(nx - 0.05 * k, ny - 0.014); c.quadraticCurveTo(nx - 0.058 * k, ny + 0.02, nx - 0.02 * k, ny + 0.012); c.quadraticCurveTo(nx, ny + 0.03, nx + 0.02 * k, ny + 0.012); c.quadraticCurveTo(nx + 0.058 * k, ny + 0.02, nx + 0.05 * k, ny - 0.014);
  c.strokeStyle = INK; c.lineWidth = lw * 0.9; c.stroke();
  ell(c, nx - 0.012, ny - 0.03, 0.018, 0.011); c.fillStyle = 'rgba(255,240,225,0.22)'; c.fill();
}
function wrinkles(c, CH, F, G) {
  const { PX, fy, lw } = G, col = mix(CH.skin, SHADOW, 0.55);
  const up = clamp((Math.max(F.browL, F.browR) - 0.45) / 0.45);
  if (up > 0) for (const [y, w] of [[-0.205, 0.15], [-0.245, 0.12]]) qline(c, [PX(-w), y + fy], [PX(0), y - 0.022 + fy], [PX(w), y + fy], rgba(col, up * 0.7), lw * 0.7);
  const wo = clamp((F.browIn - 0.45) / 0.4);
  if (wo > 0) for (const sd of [-1, 1]) qline(c, [PX(sd * 0.028), CH.browY - 0.05 + fy], [PX(sd * 0.04), CH.browY - 0.02 + fy], [PX(sd * 0.03), CH.browY + 0.01 + fy], rgba(col, wo * 0.75), lw * 0.65);
  const kn = clamp((-F.browIn - 0.15) / 0.3);
  if (kn > 0) line(c, [[PX(0.012), CH.browY - 0.03 + fy], [PX(0.006), CH.browY + 0.015 + fy]], rgba(col, kn * 0.7), lw * 0.65);
  const sm = clamp((Math.abs(F.smile) - 0.2) / 0.4) * 0.8 + G.open * 0.12;
  if (sm > 0.02) for (const sd of [-1, 1]) {
    const a = [PX(sd * 0.075, 1.05), CH.noseY - 0.005 + fy], b = [PX(sd * (CH.mouthW + 0.03), 1.03), CH.mouthY + 0.03 + fy + G.open * 0.03];
    qline(c, a, [PX(sd * (CH.mouthW + 0.05), 1.03), (a[1] + b[1]) / 2], b, rgba(col, clamp(sm) * 0.6), lw * 0.7);
  }
}
function mouth(c, CH, F, G) {
  const { PX, fy, lw, Yw } = G, o = G.open, cx = PX(0, 1.07), y = CH.mouthY + fy;
  const wid = CH.mouthW * (1 + F.wide * 0.3 - F.pucker * 0.4 + F.smile * 0.12 - o * 0.1) * (0.55 + 0.45 * Math.cos(Yw));
  const smL = F.smile - F.smirk * 0.5, smR = F.smile + F.smirk * 0.8;
  const L = [cx - wid, y - smL * 0.028 + 0.004], R = [cx + wid, y - smR * 0.028 + 0.004], cy = (L[1] + R[1]) / 2;
  const upY = y - o * 0.014 + Math.max(0, F.smile) * 0.006, loY = y + o * 0.11 + Math.max(0, -F.smile) * 0.01;
  if (o < 0.05) {
    if (CH.lips) { c.beginPath(); c.moveTo(L[0], L[1]); c.quadraticCurveTo(cx - wid * 0.4, y - 0.03, cx, y - 0.018); c.quadraticCurveTo(cx + wid * 0.4, y - 0.03, R[0], R[1]); c.quadraticCurveTo(cx, y + 0.05, L[0], L[1]); c.closePath(); c.fillStyle = CH.lips; c.fill(); }
    qline(c, L, [cx, 2 * (y + F.smile * 0.022 + 0.003) - cy], R, INK, lw * 1.15);
    for (const [p, s] of [[L, -1], [R, 1]]) { const sm = s < 0 ? smL : smR; if (Math.abs(sm) > 0.15) line(c, [[p[0] - s * 0.006, p[1] - sm * 0.012], [p[0] + s * 0.012, p[1] - sm * 0.022]], INK, lw * 0.8); }
    qline(c, [cx - wid * 0.42, y + 0.042], [cx, y + 0.058], [cx + wid * 0.42, y + 0.042], rgba(G.skinS, 0.75), lw * 0.8);
  } else {
    const shape = () => { c.beginPath(); c.moveTo(L[0], L[1]); c.quadraticCurveTo(cx, 2 * upY - cy, R[0], R[1]); c.quadraticCurveTo(cx, 2 * loY - cy, L[0], L[1]); c.closePath(); };
    shape(); c.fillStyle = '#3e131b'; c.fill();
    c.save(); shape(); c.clip();
    ell(c, cx, upY - 0.006, wid * 0.85, 0.028 * clamp(o * 3)); c.fillStyle = '#f3ede4'; c.fill();
    if (o > 0.25) { ell(c, cx + wid * 0.1, loY + 0.012, wid * 0.62, 0.045 * o); c.fillStyle = '#c25864'; c.fill(); }
    c.restore();
    shape(); c.strokeStyle = INK; c.lineWidth = lw * 1.05; c.stroke();
    qline(c, [cx - wid * 0.55, loY + 0.03], [cx, loY + 0.05], [cx + wid * 0.55, loY + 0.03], rgba(G.skinS, 0.75), lw * 0.8);
    if (F.tongue > 0.02) {   // sticking out over the lower lip, wagging a little
      const L = 0.1 * F.tongue, tx = cx + wid * 0.15 + Math.sin(G.t * 9) * 0.008, tw = Math.min(wid * 0.75, 0.06);
      const tg = () => { c.beginPath(); c.moveTo(tx - tw, loY - 0.012); c.quadraticCurveTo(tx - tw * 1.1, loY + L, tx, loY + L + 0.012); c.quadraticCurveTo(tx + tw * 1.1, loY + L, tx + tw, loY - 0.012); c.closePath(); };
      tg(); c.fillStyle = '#d2606c'; c.fill(); c.lineWidth = lw; c.strokeStyle = INK; c.stroke();
      qline(c, [tx, loY], [tx + 0.002, loY + L * 0.5], [tx, loY + L * 0.7], 'rgba(120,30,45,0.7)', lw * 0.7);
      ell(c, tx - tw * 0.4, loY + L * 0.35, tw * 0.25, 0.01); c.fillStyle = 'rgba(255,220,225,0.5)'; c.fill();
    }
  }
  // moustache (follows the upper lip and the corners)
  const th = CH.stache === 'thick' ? 0.03 : 0.014, sy = y - 0.05 - o * 0.012 + Math.max(0, F.smile) * 0.004;
  if (CH.stache) for (const s of [-1, 1]) {
    const cor = s < 0 ? L : R;
    c.beginPath(); c.moveTo(cx + s * 0.007, sy - 0.008); c.quadraticCurveTo(cx + s * wid * 0.6, sy - 0.014, cor[0] + s * 0.016, cor[1] - 0.004 + (CH.stache === 'thick' ? 0.012 : 0.004));
    c.quadraticCurveTo(cx + s * wid * 0.55, sy + th * 0.9, cx + s * 0.007, sy + th * 0.55); c.closePath();
    c.fillStyle = CH.hair; c.fill();
  }
  if (CH.beard === 'goatee') {
    const by = loY + 0.05 + (o < 0.05 ? 0.01 : 0);
    c.beginPath(); c.moveTo(cx - 0.018, by); c.quadraticCurveTo(cx, by - 0.012, cx + 0.018, by); c.lineTo(cx + 0.008, by + 0.03); c.lineTo(cx - 0.008, by + 0.03); c.closePath(); c.fillStyle = CH.hair; c.fill();
    const chy = CH.chinY + G.open * 0.06;
    c.beginPath(); c.moveTo(cx - 0.045, chy - 0.045); c.quadraticCurveTo(cx, chy - 0.03, cx + 0.045, chy - 0.045); c.quadraticCurveTo(cx + 0.03, chy + 0.005, cx, chy + 0.006); c.quadraticCurveTo(cx - 0.03, chy + 0.005, cx - 0.045, chy - 0.045); c.fillStyle = rgba(CH.hair, 0.85); c.fill();
  } else if (CH.beard === 'stubble') {
    const ty = (o < 0.05 ? y + 0.072 : loY + 0.058);
    c.beginPath(); c.moveTo(cx - 0.03, ty - 0.008); c.quadraticCurveTo(cx, ty - 0.016, cx + 0.03, ty - 0.008); c.quadraticCurveTo(cx + 0.012, ty + 0.03, cx, ty + 0.034); c.quadraticCurveTo(cx - 0.012, ty + 0.03, cx - 0.03, ty - 0.008); c.fillStyle = rgba(CH.hair, 0.55); c.fill();
  }
}
// a red slap mark: palm + four fingers + thumb, glowing
function handprint(c, x, y, k, rot, sc) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(Math.max(0.5, sc) * 1.3, 1.3); c.globalAlpha *= clamp(k);
  const col = 'rgba(226,52,58,0.55)';
  c.shadowColor = 'rgba(255,60,60,0.8)'; c.shadowBlur = 8; c.fillStyle = col; ell(c, 0, 0.035, 0.065, 0.06); c.fill();
  for (let i = 0; i < 4; i++) { const a = (i - 1.5) * 0.24, b = [Math.sin(a) * 0.05, -0.015], tip = [b[0] + Math.sin(a) * 0.085, b[1] - Math.cos(a) * 0.085]; capsule(c, b, tip, 0.03, 0.026); c.fill(); }
  capsule(c, [0.055, 0.05], [0.11, 0.0], 0.03, 0.025); c.fill();
  c.restore();
}
// anime tear streams from (shut) eyes
function tears(c, CH, F, G, sd) {
  const x = G.PX(sd * (CH.eyeX + CH.eyeW * 0.3)), y0 = CH.eyeY + G.fy + 0.02, len = 0.06 + F.tears * 0.45, w = 0.032;
  c.save();
  c.beginPath(); c.moveTo(x - w * 0.6, y0); for (let i = 0; i <= 10; i++) { const u = i / 10; c.lineTo(x - w * (0.6 + u * 0.5) + Math.sin(u * 9 + G.t * 18) * 0.006, y0 + u * len); }
  for (let i = 10; i >= 0; i--) { const u = i / 10; c.lineTo(x + w * (0.6 + u * 0.5) + Math.sin(u * 9 + G.t * 18 + 1) * 0.006, y0 + u * len); } c.closePath();
  c.fillStyle = 'rgba(150,212,255,0.88)'; c.fill(); c.lineWidth = G.lw * 0.6; c.strokeStyle = INK; c.stroke();
  for (let j = 0; j < 3; j++) { const u = ((G.t * 2.2 + j / 3) % 1); line(c, [[x - 0.006, y0 + u * len], [x - 0.006, y0 + Math.min(1, u + 0.12) * len]], 'rgba(255,255,255,0.85)', 0.008); }
  c.restore();
}
// two-bone arm: the elbow for a shoulder and a wrist (bend = +1 / -1 picks the side the elbow points to)
export function ik(sh, wr, bend = 1, l1 = 0.78, l2 = 0.7) {
  let dx = wr[0] - sh[0], dy = wr[1] - sh[1], d = Math.hypot(dx, dy);
  const max = l1 + l2 - 1e-3; if (d > max) { wr = [sh[0] + dx / d * max, sh[1] + dy / d * max]; dx = wr[0] - sh[0]; dy = wr[1] - sh[1]; d = max; }
  d = Math.max(d, Math.abs(l1 - l2) + 1e-3);
  const a = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), base = Math.atan2(dy, dx);
  return { sh, el: [sh[0] + Math.cos(base + bend * a) * l1, sh[1] + Math.sin(base + bend * a) * l1], wr };
}

// ---------------------------------------------------------------- hair
const HAIR = {
  swept: R => [[-R * 0.99, 0.03], [-R * 1.05, -0.2], [-0.37, -0.43], [-0.3, -0.64], [-0.08, -0.79], [0.17, -0.81], [0.41, -0.72], [0.53, -0.55], [0.47, -0.39], [R * 1.03, -0.22], [R * 0.98, 0.01], [R * 0.9, -0.13], [0.27, -0.275], [0.1, -0.31], [-0.08, -0.3], [-0.27, -0.255], [-R * 0.9, -0.12]],
  bob: R => [[-R * 1.12, 0.43], [-R * 1.22, 0.02], [-R * 1.17, -0.3], [-0.33, -0.56], [-0.1, -0.65], [0.15, -0.64], [0.36, -0.54], [R * 1.17, -0.3], [R * 1.22, 0.02], [R * 1.12, 0.43], [R * 0.95, 0.41], [R * 0.98, 0.06], [R * 0.9, -0.14], [0.26, -0.19], [0.06, -0.16], [-0.15, -0.2], [-R * 0.9, -0.14], [-R * 0.98, 0.06], [-R * 0.95, 0.41]],
  side: R => [[-R * 0.98, -0.02], [-R * 1.06, -0.28], [-0.34, -0.53], [-0.1, -0.63], [0.15, -0.63], [0.37, -0.53], [R * 1.06, -0.3], [R * 0.99, -0.05], [R * 0.92, -0.2], [0.3, -0.29], [0.1, -0.34], [-0.12, -0.37], [-0.28, -0.32], [-R * 0.92, -0.2]],
  slick: R => [[-R * 0.98, -0.03], [-R * 1.06, -0.27], [-0.36, -0.5], [-0.17, -0.635], [0.08, -0.665], [0.31, -0.585], [R * 1.05, -0.33], [R * 0.99, -0.04], [R * 0.92, -0.19], [0.27, -0.335], [0.13, -0.36], [0, -0.375], [-0.13, -0.36], [-0.27, -0.335], [-R * 0.92, -0.19]],
};
function hairBack(c, CH, G) {
  const sx = -G.sY * 0.08;
  c.save(); c.translate(sx, 0);
  if (CH.hairStyle === 'bob') cel(c, () => ell(c, 0, -0.05, CH.fw * 1.22, 0.58), CH.hair, [0.04, 0], G.lw, 0.9, 0.06);
  else cel(c, () => ell(c, 0, CH.hairStyle === 'swept' ? -0.2 : -0.12, CH.fw * 1.07, CH.hairStyle === 'swept' ? 0.4 : 0.46), CH.hair, [0.04, 0], G.lw, 0.9, 0.06);
  c.restore();
}
function hairFront(c, CH, G) {
  const R = CH.fw, pts = HAIR[CH.hairStyle](R).map(([x, y]) => [x + G.sY * R * 0.3 * (1 - Math.abs(x) / (R * 1.2)), y - G.fy * 0.3]);
  const path = () => spline(c, pts, true);
  path(); c.fillStyle = CH.hair; c.fill();
  c.save(); path(); c.clip();
  const g = c.createLinearGradient(-0.4, 0, 0.6, 0); g.addColorStop(0, rgba(RIM, 0)); g.addColorStop(0.55, rgba(RIM, 0)); g.addColorStop(1, rgba(RIM, 0.9)); path(); c.lineWidth = 0.06; c.strokeStyle = g; c.stroke();
  const sx = G.sY * R * 0.3, hi = rgba(CH.hairHi, 0.75);
  if (CH.hairStyle === 'swept') {
    for (const [a, m, b] of [[[-0.3, -0.27], [-0.25, -0.62], [0.1, -0.76]], [[-0.12, -0.3], [-0.04, -0.62], [0.32, -0.68]], [[0.08, -0.31], [0.2, -0.58], [0.47, -0.52]], [[-0.36, -0.2], [-0.38, -0.45], [-0.2, -0.66]]])
      qline(c, [a[0] + sx, a[1]], [m[0] + sx, m[1]], [b[0] + sx, b[1]], hi, 0.011);
    qline(c, [-0.22 + sx, -0.6], [0.02 + sx, -0.79], [0.33 + sx, -0.7], rgba(CH.hairHi, 0.55), 0.03);
  } else if (CH.hairStyle === 'bob') {
    for (let i = -3; i <= 3; i++) qline(c, [i * 0.09 + sx, -0.6 + Math.abs(i) * 0.03], [i * 0.11 + sx, -0.35], [i * 0.1 + sx, -0.2], rgba(CH.hairHi, 0.5), 0.009);
    qline(c, [-0.25 + sx, -0.5], [0.02 + sx, -0.62], [0.28 + sx, -0.5], 'rgba(255,230,210,0.25)', 0.03);
  } else if (CH.hairStyle === 'side') {
    for (let i = -3; i <= 4; i++) qline(c, [-0.12 + sx, -0.38], [i * 0.07 + sx, -0.56], [i * 0.09 + 0.05 + sx, -0.36 + Math.abs(i) * 0.02], rgba(CH.hairHi, 0.5), 0.009);
  } else {
    for (let i = -4; i <= 4; i++) { const x = i * 0.075; qline(c, [x + sx, -0.35 + Math.abs(i) * 0.012], [x * 0.85 + sx, -0.53], [x * 0.3 + sx, -0.66], rgba(CH.hairHi, 0.45), 0.009); }
    qline(c, [-0.22 + sx, -0.53], [0.02 + sx, -0.65], [0.26 + sx, -0.56], 'rgba(230,220,255,0.22)', 0.03);
  }
  c.restore();
  path(); c.lineWidth = G.lw; c.strokeStyle = INK; c.stroke();
}

// clear round reading glasses (thin frame, a glint on each lens): CH.specs or P.specs
function specs(c, CH, G, col = '#3a2a22') {
  const y = CH.eyeY + G.fy - 0.002;
  for (const sd of [-1, 1]) {
    const x = G.PX(sd * CH.eyeX), w = CH.eyeW * 1.45 * G.SC(sd * CH.eyeX);
    ell(c, x, y, w, 0.058); c.fillStyle = 'rgba(210,230,240,0.08)'; c.fill(); c.lineWidth = G.lw * 1.1; c.strokeStyle = col; c.stroke();
    ell(c, x - w * 0.4, y - 0.022, w * 0.22, 0.01, -0.5); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fill();
  }
  line(c, [[G.PX(-CH.eyeX + CH.eyeW * 1.35), y - 0.012], [G.PX(CH.eyeX - CH.eyeW * 1.35), y - 0.012]], col, G.lw * 1.1);
}
// an old face: crow's feet, lines under the eyes, two soft forehead lines (CH.age 0..1)
function ageLines(c, CH, G) {
  const { PX, fy, lw } = G, col = rgba(mix(CH.skin, SHADOW, 0.55), 0.55 * CH.age);
  for (const sd of [-1, 1]) {
    const ex = sd * (CH.eyeX + CH.eyeW * 1.25);
    for (const d of [-0.018, 0.004, 0.026]) line(c, [[PX(ex), CH.eyeY + fy + d], [PX(ex + sd * 0.04), CH.eyeY + fy + d * 1.6]], col, lw * 0.6);
    qline(c, [PX(sd * (CH.eyeX - CH.eyeW * 0.6)), CH.eyeY + 0.05 + fy], [PX(sd * CH.eyeX), CH.eyeY + 0.07 + fy], [PX(sd * (CH.eyeX + CH.eyeW * 0.8)), CH.eyeY + 0.05 + fy], col, lw * 0.6);
  }
  for (const [y, w] of [[-0.22, 0.13], [-0.26, 0.1]]) qline(c, [PX(-w), y + fy], [PX(0), y - 0.015 + fy], [PX(w), y + fy], col, lw * 0.6);
}
// dark round sunglasses over both eyes (k = how much they hide)
function shades(c, CH, G, k) {
  c.save(); c.globalAlpha *= clamp(k);
  const y = CH.eyeY + G.fy - 0.005;
  for (const sd of [-1, 1]) { const x = G.PX(sd * CH.eyeX), w = CH.eyeW * 1.6 * G.SC(sd * CH.eyeX); ell(c, x, y, w, 0.065); c.fillStyle = '#121018'; c.fill(); c.lineWidth = G.lw * 1.2; c.strokeStyle = INK; c.stroke(); ell(c, x - w * 0.35, y - 0.025, w * 0.25, 0.014, -0.3); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fill(); }
  line(c, [[G.PX(-CH.eyeX + CH.eyeW * 1.4), y - 0.01], [G.PX(CH.eyeX - CH.eyeW * 1.4), y - 0.01]], INK, G.lw * 1.4);
  c.restore();
}
// a peaked police cap (navy, black visor, a gold badge)
function policeCap(c, CH, G) {
  const sx = G.sY * CH.fw * 0.3, R = CH.fw;
  cel(c, () => { c.beginPath(); c.moveTo(-R * 1.05 + sx, -0.33); c.quadraticCurveTo(-R * 1.15 + sx, -0.62, -0.05 + sx, -0.7); c.quadraticCurveTo(R * 1.25 + sx, -0.66, R * 1.1 + sx, -0.33); c.closePath(); }, '#24304d', [0.05, 0.02], G.lw, 0.6);
  cel(c, () => { c.beginPath(); c.rect(-R * 1.04 + sx, -0.38, R * 2.12, 0.07); }, '#141a2a', [0.03, 0], G.lw, 0);
  cel(c, () => { c.beginPath(); c.moveTo(-R * 0.95 + sx, -0.31); c.quadraticCurveTo(sx + G.sY * 0.1, -0.2, R * 0.95 + sx, -0.31); c.closePath(); }, '#0c0e14', [0, 0.01], G.lw, 0);
  circ(c, sx + G.sY * 0.08, -0.5, 0.045); c.fillStyle = '#e0b84a'; c.fill(); c.lineWidth = G.lw * 0.8; c.strokeStyle = INK; c.stroke();
}

// ---------------------------------------------------------------- arms + hands
export const POSES = {
  open: { f: [0.05, 0, 0.05, 0.1], th: 0.05, sp: 1 },
  relax: { f: [0.35, 0.45, 0.5, 0.55], th: 0.35, sp: 0.4 },
  rub: { f: [0.2, 0.3, 0.45, 0.55], th: 0.45, sp: 0.35 },
  fist: { f: [1, 1, 1, 1], th: 1, sp: 0.1 },
  point: { f: [0, 1, 1, 1], th: 0.9, sp: 0.2 },
  claw: { f: [0.5, 0.45, 0.5, 0.55], th: 0.35, sp: 1 },
  cover: { f: [0.12, 0.05, 0.1, 0.2], th: 0.25, sp: 0.4 },
};
// A: { sh?, el, wr (head units), pose (name or {f, th, sp}), rot?, side (1 / -1 mirrors), hs (hand size), squash }
function drawArm(c, CH, A, lw) {
  const sleeve = CH.body === 'shirt' ? CH.shirt : CH.tee, fore = CH.body === 'shirt' ? CH.shirt : CH.skin;
  if (A.sh) cel(c, () => capsule(c, A.sh, A.el, 0.25, 0.21), sleeve, [0.04, 0], lw, 0.8);
  cel(c, () => capsule(c, A.el, A.wr, A.sh ? 0.2 : 0.19, 0.14), fore, [0.035, 0], lw, 0.6);
  if (CH.body === 'shirt') { const d = Math.atan2(A.wr[1] - A.el[1], A.wr[0] - A.el[0]), cx = A.wr[0] - Math.cos(d) * 0.06, cy = A.wr[1] - Math.sin(d) * 0.06; cel(c, () => { c.save(); c.translate(cx, cy); c.rotate(d); c.beginPath(); c.roundRect(-0.04, -0.085, 0.08, 0.17, 0.03); c.restore(); }, mix(CH.shirt, '#ffffff', 0.15), [0.02, 0], lw, 0); }
  const dir = Math.atan2(A.wr[1] - A.el[1], A.wr[0] - A.el[0]);
  hand(c, CH, A.wr, A.rot ?? dir + Math.PI / 2, A.pose || 'relax', A.side ?? 1, A.hs ?? 0.6, lw, A.squash ?? 1);
}
export function hand(c, CH, at, rot, pose, side, hs, lw, squash = 1) {
  const p = typeof pose === 'string' ? POSES[pose] : pose, LW = lw / hs, skin = CH.skin, dark = mix(skin, SHADOW, 0.3);
  c.save(); c.translate(at[0], at[1]); c.rotate(rot); c.scale(hs * side, hs * squash);
  const baseX = [-0.15, -0.05, 0.05, 0.14], len = [0.36, 0.4, 0.37, 0.29];
  for (let i = 3; i >= 0; i--) {
    const cur = p.f[i], a = (i - 1.5) * 0.14 * p.sp, L = len[i] * (1 - cur * 0.78), b = [baseX[i], -0.42], tip = [b[0] + Math.sin(a) * L, b[1] - Math.cos(a) * L];
    capsule(c, b, tip, 0.105, 0.092); c.fillStyle = cur > 0.6 ? dark : skin; c.fill(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    if (cur > 0.2 && cur < 0.85) line(c, [[tip[0] - 0.03, (b[1] + tip[1]) / 2 + 0.01], [tip[0] + 0.03, (b[1] + tip[1]) / 2 + 0.01]], rgba(INK, 0.5), LW * 0.7);
  }
  const palm = () => { c.beginPath(); c.moveTo(-0.12, 0.06); c.lineTo(-0.2, -0.2); c.quadraticCurveTo(-0.225, -0.47, -0.1, -0.47); c.lineTo(0.11, -0.47); c.quadraticCurveTo(0.225, -0.46, 0.2, -0.2); c.lineTo(0.12, 0.06); c.closePath(); };
  palm(); c.fillStyle = dark; c.fill();
  c.save(); palm(); c.clip(); c.translate(-0.06, -0.02); palm(); c.fillStyle = skin; c.fill(); c.restore();
  palm(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
  if (p.f[0] > 0.8) for (let i = 0; i < 4; i++) line(c, [[baseX[i] - 0.03, -0.46], [baseX[i] + 0.03, -0.46]], rgba(INK, 0.4), LW * 0.7);
  const th = p.th, tb = [-0.19, -0.14], ta = lerp(-0.95, 0.85, th), tl = 0.3 * (1 - th * 0.2), tt = [tb[0] + Math.sin(ta) * tl, tb[1] - Math.cos(ta) * tl];
  capsule(c, tb, tt, 0.125, 0.1); c.fillStyle = skin; c.fill(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
  c.restore();
}
// whole arm from shoulder angles (medium shots): a = upper arm (0 = straight down, + = outwards), b = elbow bend (+ = forearm swings up/out)
export function armFrom(CH, P, sd, a, b, extra = {}) {
  const up = (P.shrug || 0) * 0.08, sh = [sd * (CH.shW - 0.13), 0.98 - up];
  const el = [sh[0] + sd * Math.sin(a) * 0.78, sh[1] + Math.cos(a) * 0.78];
  const wr = [el[0] + sd * Math.sin(a + b) * 0.7, el[1] + Math.cos(a + b) * 0.7];
  return { sh, el, wr, side: sd, ...extra };
}
