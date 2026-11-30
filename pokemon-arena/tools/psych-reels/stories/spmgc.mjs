// "What if PMGC teams had their own theme song": a cute 2D cartoon parody of Downloads/mmm.mp4 (39 s), shot for shot.
// The original soundtrack plays under it (videos/psych-reels/vo/pmgc-track.wav, extracted from the video).
// Every player is a chibi caricature with his own hair, skin, build, glasses / moustache and team kit, doing the same
// move as in the original at the same moment. Shots (from the frame-by-frame analysis):
//   0.00 seaside intro (3 shots + a cyan flash) · 2.95 blue team waves · 8.45 black/red team finger-points ·
//   14.25 grey-teal team fist-in-palm · 19.85 white-tee team (palm on lens, close-up, giggle dance) ·
//   26.70 black/gold team dance · 32.90 red/white team (blonde lead + huddle)
// Make it:  node make.mjs --reel=pmgc
import { W, H, clamp, lerp, seg, ease, rng, lin, rad, rr, ell, circ, poly, glow, cel, S, BASE } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { EN, handlePill } from '../riddlekit.mjs';

const TOP = 112, BOT = 848;   // the letterbox (the original is a 4:5 picture inside 9:16)

// ---------------------------------------------------------------- the team kits
const KITS = {
  IQ: { logo: 'iqoo', body: '#2367d1', yoke: '#163a80', sleeve: '#2367d1', stripe: '#163a80', zip: '#e8eef8', pants: '#1c1c22', shoe: '#f2f2f2', long: true, crest: '#f2c94c' },
  NS: { body: '#1b1b21', yoke: '#d3202a', sleeve: '#1b1b21', stripe: '#d3202a', zip: '#9a9aa2', pants: '#141418', shoe: '#2a2a2a', long: true, crest: '#d3202a', badge: 'shield' },
  AE: { body: '#8fa9ad', yoke: '#22262e', sleeve: '#22262e', stripe: '#8fa9ad', zip: '#cfd8da', pants: '#16161a', shoe: '#e8e8e8', long: true, inner: '#56686e', script: true },
  FR: { body: '#f2f2f2', yoke: '#f2f2f2', sleeve: '#f2f2f2', stripe: '#d3202a', pants: '#3a3a42', shoe: '#e8e8e8', long: false, tee: true, logo: 'claw' },
  AK: { body: '#141416', yoke: '#e3962a', sleeve: '#141416', stripe: '#e3962a', pants: '#121214', shoe: '#2a2a2a', long: false, jersey: true, logo: 'AK' },
  AG: { body: '#f4f1ee', yoke: '#d81e2a', sleeve: '#f4f1ee', stripe: '#d81e2a', zip: '#d81e2a', pants: '#18181c', shoe: '#f2f2f2', long: true, logo: 'AG', vert: true },
};

// ---------------------------------------------------------------- the players (caricature traits from the original)
const B = '#17120f';   // black hair
const P = {
  // iQOO SouL (seaside intro + stage). Traits read off the high-res frames: hair shape, face shape, build, facial hair, glasses
  iq1: { kit: 'IQ', skin: '#a86f48', hair: 'pomp', hc: B, chub: 0.7, long: 0.3, stache: 0.5, stubble: true, burns: true, brow: 3.2, eye: 'round', fx: 'serious' },   // swept-back volume, stubble
  iq2: { kit: 'IQ', skin: '#9a6340', hair: 'mop', hc: B, chub: 0.95, hideEyes: true, stache: 0.15, brow: 2.8, eye: 'round', fx: 'serious' },                      // curly mop over the eyes
  iq3: { kit: 'IQ', skin: '#c18a63', hair: 'wavy', hc: '#241812', chub: 0.3, stache: 0.4, stubble: true, brow: 2.8, eye: 'round', fx: 'grin' },                    // short waves, stubble, big smile
  iq4: { kit: 'IQ', skin: '#c99872', hair: 'curly', hc: '#1e1612', chub: 0.05, long: 0.4, gl: true, glRound: true, brow: 2.2, eye: 'round', fx: 'grin' },         // fluffy curls, round glasses
  iq5: { kit: 'IQ', skin: '#c08a62', hair: 'wavy', hc: B, chub: 0.1, long: 0.7, tall: 1.06, brow: 2.6, eye: 'round', fx: 'smile' },                              // tall, long face
  iq6: { kit: 'IQ', skin: '#a87048', hair: 'crew', hc: B, chub: 0.8, stache: 0.25, brow: 3, eye: 'round', fx: 'grin' },                                          // round face, beaming
  iq7: { kit: 'IQ', skin: '#8f5c3c', hair: 'curly', hc: B, chub: 0.55, brow: 2.8, eye: 'round', fx: 'smile' },
  // NONGSHIM
  ns1: { kit: 'NS', skin: '#f0c9a4', hair: 'fringe', hc: B, chub: 0.15, long: 0.3, eye: 'almond', brow: 2.2, fx: 'cool' },          // side fringe, sleepy eyes
  ns2: { kit: 'NS', skin: '#f2cba6', hair: 'bowl', hc: B, chub: 0.85, eye: 'almond', eyeS: 0.75, brow: 2.4, fx: 'smirk' },          // round face, short bowl
  ns3: { kit: 'NS', skin: '#eec5a0', hair: 'swept', hc: '#2a1f1a', chub: 0.2, gl: true, eye: 'almond', brow: 2, fx: 'neutral' },
  ns4: { kit: 'NS', skin: '#f0c8a2', hair: 'curtain', hc: B, chub: 0.1, long: 0.3, eye: 'almond', brow: 2, fx: 'cool' },
  // grey-teal team
  ae1: { kit: 'AE', skin: '#e2b48c', hair: 'buzz', hc: B, chub: 0.2, long: 0.5, eye: 'almond', brow: 3, fx: 'serious' },           // buzz cut, strong brows
  ae2: { kit: 'AE', skin: '#deae86', hair: 'buzz', hc: B, chub: 0.8, eye: 'almond', eyeS: 0.75, brow: 2.6, fx: 'cool' },            // buzz, round cheeks, sleepy
  ae3: { kit: 'AE', skin: '#e0b088', hair: 'fringe', hc: B, chub: 0.75, eye: 'almond', brow: 2.6, fx: 'neutral' },                  // short fringe, chubby
  ae4: { kit: 'AE', skin: '#e4b890', hair: 'crew', hc: B, chub: 0.3, eye: 'almond', brow: 2.4, fx: 'serious' },
  ae5: { kit: 'AE', skin: '#e6bb94', hair: 'swept', hc: B, chub: 0.2, eye: 'almond', brow: 2.2, fx: 'smile' },
  // Force Reject
  fr1: { kit: 'FR', skin: '#e8b88e', hair: 'spiky', hc: B, chub: 0.1, long: 0.5, eye: 'almond', chain: true, mole: true, brow: 2.6, fx: 'grin' },   // spiky crop, toothy grin, chain
  fr2: { kit: 'FR', skin: '#e0ae84', hair: 'crew', hc: B, chub: 0.15, long: 0.3, eye: 'almond', brow: 2.4, fx: 'laugh' },
  fr3: { kit: 'FR', skin: '#f3d2b8', hair: 'swept', hc: '#7a5434', chub: 0, long: 0.8, tall: 1.1, eye: 'round', brow: 2.2, fx: 'smile' },          // tall, long face, brown hair
  fr4: { kit: 'FR', skin: '#b07a54', hair: 'crew', hc: B, chub: 0.25, long: 0.4, beard: true, armSleeve: true, eye: 'round', brow: 3, fx: 'giggle' },
  fr5: { kit: 'FR', skin: '#d9a47a', hair: 'fringe', hc: B, chub: 0.35, eye: 'almond', brow: 2.2, tall: 0.94, fx: 'giggle' },
  fr6: { kit: 'FR', skin: '#e6b892', hair: 'shag', hc: '#8a6040', chub: 0.1, eye: 'almond', brow: 2, fx: 'grin' },                                  // light-brown fluffy hair
  // AK (black/gold)
  ak1: { kit: 'AK', skin: '#c08860', hair: 'undercut', hc: '#f2e2b0', sideCol: '#3a2a20', chub: 0.95, gl: true, glRound: true, eye: 'round', brow: 2.2, fx: 'grin' },   // bleached top, round glasses
  ak2: { kit: 'AK', skin: '#b47a50', hair: 'fringe', hc: B, chub: 0, long: 0.3, eye: 'round', brow: 2.4, fx: 'grin' },          // slim, toothy smile
  ak3: { kit: 'AK', skin: '#bf8660', hair: 'spiky', hc: B, chub: 1, eye: 'almond', eyeS: 0.7, brow: 2.6, fx: 'laugh' },         // big round face, huge grin
  ak4: { kit: 'AK', skin: '#b88058', hair: 'crew', hc: B, chub: 0.6, eye: 'round', brow: 2.6, fx: 'grin' },
  // ALL GAMERS
  ag1: { kit: 'AG', skin: '#f2cfae', hair: 'shag', hc: '#e2c088', chub: 0, long: 0.4, eye: 'almond', brow: 1.8, fx: 'cool' },     // shaggy blonde bangs, cool
  ag2: { kit: 'AG', skin: '#f0cba8', hair: 'shag', hc: '#ead29a', chub: 0.15, gl: true, eye: 'almond', brow: 1.8, fx: 'smile' },   // blonde + black glasses
  ag3: { kit: 'AG', skin: '#efc9a6', hair: 'shag', hc: B, chub: 0.05, long: 0.5, tall: 1.06, eye: 'almond', brow: 2, fx: 'neutral' },
  ag4: { kit: 'AG', skin: '#f1cdaa', hair: 'shag', hc: '#d8b47a', chub: 0.1, eye: 'almond', brow: 1.8, fx: 'smile' },
  ag5: { kit: 'AG', skin: '#eec6a2', hair: 'fringe', hc: B, chub: 0.35, eye: 'almond', brow: 2, fx: 'neutral' },
  ag6: { kit: 'AG', skin: '#f0caa6', hair: 'wavy', hc: '#7a4428', chub: 0.25, gl: true, glRound: true, eye: 'almond', brow: 2, fx: 'grin' },   // reddish-brown, round glasses
};

// ---------------------------------------------------------------- drawing a player (front view, feet at 0,0; ~125 units tall)
const INKC = '#1f1a2b';
function ik(Sh, Hd, l1, l2, side) {
  let dx = Hd[0] - Sh[0], dy = Hd[1] - Sh[1], d = Math.hypot(dx, dy); const mx = l1 + l2 - 0.05;
  if (d > mx) { Hd = [Sh[0] + dx / d * mx, Sh[1] + dy / d * mx]; dx = Hd[0] - Sh[0]; dy = Hd[1] - Sh[1]; d = mx; }
  d = Math.max(d, Math.abs(l1 - l2) + 0.5);
  const a = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), b = Math.atan2(dy, dx);
  const e1 = [Sh[0] + Math.cos(b + a) * l1, Sh[1] + Math.sin(b + a) * l1], e2 = [Sh[0] + Math.cos(b - a) * l1, Sh[1] + Math.sin(b - a) * l1];
  const sc = e => e[0] * side + e[1] * 0.25; return { E: sc(e1) > sc(e2) ? e1 : e2, H: Hd };
}
// a hand: shape 'relax' | 'fist' | 'open' (palm to the camera) | 'index' (index up) | 'point' (index along the arm) | 'gun' | 'peace' | 'fwd' (index pointing AT the camera)
function hand(c, x, y, ang, shape, side, skin, k = 1) {
  const sk = S(skin, 0.25), lw = 1.3 / Math.max(1, k * 0.25);
  c.save(); c.translate(x, y); c.scale(k, k);
  const fing = (x0, y0, a, len, w = 2.5) => { const ex = x0 + Math.cos(a) * len, ey = y0 + Math.sin(a) * len; cel(c, () => capsule(c, [x0, y0], [ex, ey], w, w * 0.88), skin, sk, [0, 0], lw); };
  const fist = (r = 1) => { cel(c, () => rr(c, -5 * r, -4.6 * r, 10 * r, 9.6 * r, 4 * r), skin, sk, [0, 0.6], lw); c.strokeStyle = 'rgba(60,30,20,0.35)'; c.lineWidth = 0.7; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-3.6 * r + i * 3 * r, -1.5 * r); c.lineTo(-2 * r + i * 3 * r, -1.5 * r); c.stroke(); } };
  const up = -Math.PI / 2;
  if (shape === 'open') {
    for (let i = 0; i < 4; i++) fing(-3.6 + i * 2.4, -2, up + (i - 1.5) * 0.17, [6.6, 8.2, 7.8, 6.2][i]);
    fing(-side * 4, 2, up - side * 1.0, 5.6, 2.7);
    cel(c, () => rr(c, -5.2, -3.5, 10.4, 9.5, 3.6), skin, sk, [0, 0.6], lw);
    c.strokeStyle = 'rgba(120,60,40,0.3)'; c.lineWidth = 0.6; c.beginPath(); c.moveTo(-3, 2); c.quadraticCurveTo(0, 0.5, 3, 1.5); c.stroke();
  } else if (shape === 'index') { fing(-1.6, -3, up, 8.5); fist(); }
  else if (shape === 'point') { fist(); fing(Math.cos(ang) * 3, Math.sin(ang) * 3, ang, 8.5); }
  else if (shape === 'gun') { fist(); fing(Math.cos(ang) * 3, Math.sin(ang) * 3, ang, 8.5); fing(-side * 2, -3, up, 5.4, 2.6); }
  else if (shape === 'peace') { fing(-1.6, -3, up - 0.25, 8.6); fing(1.2, -3, up + 0.25, 8.6); fist(); }
  else if (shape === 'fwd') {   // a fist seen from the front, the index finger coming straight at us
    fist(1.25); cel(c, () => capsule(c, [side * 3, 4], [-side * 2.5, 4.5], 2.8, 2.6), skin, sk, [0, 0], lw);   // the thumb across the front
    cel(c, () => circ(c, -side * 0.5, -2.5, 3.6), skin, sk, [0, 0], lw); ell(c, -side * 0.5, -3.4, 2, 1.4); c.fillStyle = 'rgba(255,236,226,0.95)'; c.fill();
  } else fist(shape === 'fist' ? 1 : 0.92);
  c.restore();
}
function player(c, x, y, s, id, o = {}) {
  const p = P[id], K = KITS[p.kit], ch = p.chub || 0, tall = p.tall || 1, t = o.t || 0, lw = 1.5;
  c.save(); c.translate(x + (o.sway || 0), y); c.scale(s, s * tall); if (o.lean) c.rotate(o.lean);
  const bob = o.bob || 0, bw = 17 + 7 * ch, hy = -98 + bob, rx = 24 + 4 * ch - (p.long || 0) * 2, ry = 23 + 2 * ch + (p.long || 0) * 3.5;
  ell(c, 0, 0, 28 + 6 * ch, 5); c.fillStyle = 'rgba(0,0,0,0.3)'; c.fill();
  // legs
  for (const sd of [-1, 1]) {
    const stp = o.step, lift = stp != null ? Math.max(0, Math.sin(stp * Math.PI * 2) * sd) * 8 : 0, anc = -(o.sway || 0) / s * 0.8, hip = [sd * 8, -34 + bob * 0.5], ft = [sd * (10 + ch * 2) + anc, -2 - lift];
    cel(c, () => capsule(c, hip, ft, 9 + ch * 2, 8 + ch), K.pants, S(K.pants, 0.3), [0, 0], lw);
    cel(c, () => ell(c, ft[0] + sd * 1.5, ft[1] - 1, 9, 4.8), K.shoe, S(K.shoe, 0.3), [0, 1], lw);
  }
  // the torso: the kit
  const tY = -74 + bob, tH = 42;
  if (o.back) { cel(c, () => rr(c, -bw, tY, bw * 2, tH, 9), K.body, S(K.body, 0.25), [-2, 1], lw);
    c.save(); c.globalAlpha = 0.8; circ(c, 0, tY + 18, 12); c.strokeStyle = '#d9e2e4'; c.lineWidth = 1.4; c.stroke(); circ(c, 0, tY + 18, 7); c.stroke(); c.restore();
    c.fillStyle = K.yoke; c.fillRect(-bw, tY + tH - 6, bw * 2, 5); }
  else kitFront(c, K, bw, tY, tH, ch, p, o);
  // the head (drawn before the arms, so a hand can come in front of the face)
  const look = o.look || 0, tilt = o.tilt || 0;
  c.save(); c.translate(look * 2, hy); c.rotate(tilt);
  if (o.back) { cel(c, () => ell(c, 0, 0, rx, ry), p.skin, S(p.skin, 0.2), [0, 0], lw); hairBack(c, p, rx, ry, true); }
  else head(c, p, rx, ry, o, t);
  c.restore();
  if (p.chain && !o.back) { c.strokeStyle = '#e8c34a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-9, tY + 1); c.quadraticCurveTo(0, tY + 12, 9, tY + 1); c.stroke(); }
  // arms
  const pose = o.arms || {};
  for (const sd of [-1, 1]) {
    const A = pose[sd < 0 ? 'L' : 'R'] || { h: [sd * (bw + 9), -40], sh: 'relax' };
    const Sh = [sd * (bw - 3), tY + 7], r = ik(Sh, A.h, 19 * (1 + ch * 0.05), 18, sd);
    const sl = K.long ? (p.armSleeve ? '#222' : K.sleeve) : K.sleeve, fore = K.long ? sl : p.armSleeve ? '#222' : p.skin;
    const aw = 7.6 + ch * 1.6;
    if (A.behind) continue;
    cel(c, () => capsule(c, Sh, r.E, aw, aw - 0.6), sl, S(sl, 0.28), [0, 0], lw);
    cel(c, () => capsule(c, r.E, r.H, aw - 0.6, aw - 1.6), fore, S(fore, 0.28), [0, 0], lw);
    if (K.long && K.stripe !== K.sleeve) { const cf = lerp2(r.E, r.H, 0.8), cg = lerp2(r.E, r.H, 0.95); c.strokeStyle = K.stripe; c.lineWidth = aw * 1.7; c.lineCap = 'butt'; c.beginPath(); c.moveTo(cf[0], cf[1]); c.lineTo(cg[0], cg[1]); c.stroke(); c.lineCap = 'round'; }
    if (!K.long && !p.armSleeve) { c.fillStyle = K.sleeve; c.save(); c.beginPath(); capsule(c, Sh, lerp2(Sh, r.E, 0.6), aw + 0.8, aw + 0.4); c.fill(); c.lineWidth = lw; c.strokeStyle = INKC; c.stroke(); c.restore(); }
    const ang = Math.atan2(r.H[1] - r.E[1], r.H[0] - r.E[0]);
    hand(c, r.H[0], r.H[1], ang, A.sh || 'relax', sd, p.skin, A.k || 1);
  }
  c.restore();
}
const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
function kitFront(c, K, bw, tY, tH, ch, p, o) {
  const lw = 1.5;
  cel(c, () => { c.beginPath(); c.moveTo(-bw + 4, tY); c.lineTo(bw - 4, tY); c.quadraticCurveTo(bw + 2, tY + 2, bw + 1, tY + 12); c.quadraticCurveTo(bw + 3 + ch * 4, tY + tH * 0.7, bw - 1, tY + tH);
    c.lineTo(-bw + 1, tY + tH); c.quadraticCurveTo(-bw - 3 - ch * 4, tY + tH * 0.7, -bw - 1, tY + 12); c.quadraticCurveTo(-bw - 2, tY + 2, -bw + 4, tY); c.closePath(); }, K.body, S(K.body, 0.22), [-2, 1], lw);
  c.save(); c.beginPath(); c.rect(-bw - 6, tY, bw * 2 + 12, tH); c.clip();
  if (K.inner) { c.fillStyle = K.inner; c.fillRect(-6, tY + 2, 12, tH); c.fillStyle = K.yoke; c.fillRect(-bw - 6, tY, bw * 2 + 12, 5); }
  else if (K.tee) { c.fillStyle = 'rgba(0,0,0,0.06)'; c.fillRect(-bw, tY + tH - 5, bw * 2, 5); }
  else if (K.jersey) {   // the black/gold pattern on the shoulders + sides
    c.fillStyle = K.yoke; c.beginPath(); c.moveTo(-bw - 4, tY); c.lineTo(-bw * 0.35, tY); c.lineTo(-bw - 4, tY + 16); c.closePath(); c.fill(); c.beginPath(); c.moveTo(bw + 4, tY); c.lineTo(bw * 0.35, tY); c.lineTo(bw + 4, tY + 16); c.closePath(); c.fill();
    c.fillRect(-bw - 4, tY + 20, 6, tH); c.fillRect(bw - 2, tY + 20, 6, tH);
    c.strokeStyle = '#141416'; c.lineWidth = 0.8; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(-bw + 2 + (i % 3) * 3, tY + 3 + i * 2.5, 2, 0, 4); c.stroke(); c.beginPath(); c.arc(bw - 2 - (i % 3) * 3, tY + 3 + i * 2.5, 2, 0, 4); c.stroke(); }
  } else if (K.vert) {   // the red/white stripes
    c.fillStyle = K.yoke; c.fillRect(-bw - 6, tY, 9, tH); c.fillRect(bw - 3, tY, 9, tH); c.fillRect(-bw * 0.55, tY + 4, 4, tH);
  } else { c.fillStyle = K.yoke; c.fillRect(-bw - 6, tY, bw * 2 + 12, 9); c.fillRect(-bw - 6, tY + 9, 5, tH); c.fillRect(bw + 1, tY + 9, 5, tH); }
  c.restore();
  // collar, zip, crest, text
  if (K.tee) { c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 1.2; c.beginPath(); c.arc(0, tY - 1, 7, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); }
  else { cel(c, () => { c.beginPath(); c.moveTo(-9, tY - 2); c.lineTo(0, tY + 6); c.lineTo(9, tY - 2); c.lineTo(9, tY + 2); c.lineTo(0, tY + 9); c.lineTo(-9, tY + 2); c.closePath(); }, K.jersey ? K.yoke : K.yoke === K.body ? S(K.body, 0.1) : K.yoke, S(K.yoke, 0.3), [0, 0], 1.1);
    if (K.zip) { c.strokeStyle = K.zip; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, tY + 8); c.lineTo(0, tY + tH); c.stroke(); } }
  if (K.crest) { const cx = bw * 0.45, cy = tY + 14; c.fillStyle = K.crest; c.beginPath(); c.moveTo(cx - 3.5, cy - 4); c.lineTo(cx + 3.5, cy - 4); c.lineTo(cx + 3.5, cy + 1); c.lineTo(cx, cy + 4.5); c.lineTo(cx - 3.5, cy + 1); c.closePath(); c.fill(); if (K.badge) { c.fillStyle = '#fff'; c.fillRect(cx - 1.8, cy - 2, 3.6, 1.2); } }
  if (K.logo === 'iqoo') { c.font = `900 6.5px ${EN}`; c.fillStyle = '#f4f7ff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('iQOO', -bw * 0.45, tY + 15); }
  if (K.script) { c.font = `italic 900 6px ${EN}`; c.fillStyle = '#f2f2f2'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Alter', -bw * 0.45, tY + 15); }
  if (K.logo === 'claw') { c.strokeStyle = '#d3202a'; c.lineWidth = 2.2; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-8 + i * 5, tY + 12); c.quadraticCurveTo(-4 + i * 5, tY + 20, -9 + i * 6, tY + 28); c.stroke(); } }
  if (K.logo === 'AK') { c.font = `900 7px ${EN}`; c.fillStyle = K.yoke; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('AK', bw * 0.42, tY + 13); c.fillRect(-bw * 0.7, tY + 26, bw * 1.4, 4); c.fillStyle = '#141416'; c.font = `900 3.6px ${EN}`; c.fillText('AK GOLD', 0, tY + 28.2); }
  if (K.logo === 'AG') { c.font = `900 7px ${EN}`; c.fillStyle = '#d81e2a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('AG', bw * 0.42, tY + 15);
    c.save(); c.translate(-bw * 0.32, tY + 26); c.rotate(Math.PI / 2); c.font = `900 4.2px ${EN}`; c.fillText('ALL GAMERS', 0, 0); c.restore(); }
}
// ---------------------------------------------------------------- the head: face + hair (origin at the head centre)
function head(c, p, rx, ry, o, t) {
  const lw = 1.5, sk = p.skin, ex = o.expr || p.fx || 'smile', look = o.look || 0;
  hairBack(c, p, rx, ry, false);
  for (const sd of [-1, 1]) cel(c, () => ell(c, sd * (rx - 0.5), 3, 4.6, 6), sk, S(sk, 0.22), [0, 0], lw);
  cel(c, () => { c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); }, sk, S(sk, 0.18), [-2.5, 2], lw);
  if ((p.chub || 0) > 0.6) { c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 1.1; c.beginPath(); c.arc(0, ry - 7, 9, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke(); }
  if (p.beard) { c.save(); c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); c.clip(); c.fillStyle = 'rgba(30,20,16,0.55)'; c.beginPath(); c.ellipse(0, ry * 0.75, rx * 0.95, ry * 0.6, 0, 0, Math.PI * 2); c.fill(); c.restore(); }
  if (p.stubble) { c.save(); c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); c.clip(); c.fillStyle = 'rgba(40,26,20,0.22)'; c.beginPath(); c.ellipse(0, ry * 0.82, rx * 0.9, ry * 0.5, 0, 0, Math.PI * 2); c.fill(); c.restore(); }
  if (p.burns) { c.fillStyle = p.hc; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * (rx - 1), -6); c.lineTo(sd * (rx - 5), -6); c.lineTo(sd * (rx - 4), 9); c.lineTo(sd * (rx - 1), 7); c.closePath(); c.fill(); } }
  // cheeks
  for (const sd of [-1, 1]) { ell(c, sd * rx * 0.55, 8, 4.5, 3); c.fillStyle = 'rgba(235,110,100,0.28)'; c.fill(); }
  // eyes (look = a turn of the head: everything shifts)
  const fx = look * 5, e = EXPR[ex] || EXPR.smile, blink = ((t + (p.seed || rx)) % 3.7) < 0.1 && !e.closed;
  if (!p.hideEyes) for (const sd of [-1, 1]) {
    const x0 = sd * 9 * (rx / 24) + fx, y0 = 1;
    c.strokeStyle = INKC; c.lineCap = 'round';
    if (e.closed || (ex === 'wink' && sd > 0)) { c.lineWidth = 2.2; c.beginPath(); c.arc(x0, y0 + 2, 4.2, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); continue; }
    if (blink) { c.lineWidth = 2; c.beginPath(); c.moveTo(x0 - 4, y0); c.lineTo(x0 + 4, y0); c.stroke(); continue; }
    const ew = p.eye === 'almond' ? 5.4 : 4.6, eh = p.eye === 'almond' ? 3.6 : 5.4, sc = (e.big ? 1.25 : 1) * (p.eyeS || 1);
    ell(c, x0, y0, ew * sc, eh * sc * (e.half ? 0.6 : 1)); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 1.3; c.stroke();
    const px = x0 + look * 1.8 + (e.side || 0) * 1.6; circ(c, px, y0 + 0.3, (p.eye === 'almond' ? 2.3 : 2.7) * (e.small ? 0.7 : 1)); c.fillStyle = INKC; c.fill();
    circ(c, px - 0.8, y0 - 0.8, 0.8); c.fillStyle = '#fff'; c.fill();
    if (p.eye === 'almond' || e.half) { c.lineWidth = 1.8; c.beginPath(); c.ellipse(x0, y0, ew * sc, eh * sc * (e.half ? 0.6 : 1), 0, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); }
  }
  // brows
  c.strokeStyle = p.hc === '#f2e2b0' ? '#5a4a30' : p.hc; c.lineWidth = p.brow || 2.4; c.lineCap = 'round';
  if (!p.hideEyes) for (const sd of [-1, 1]) { const x0 = sd * 9 * (rx / 24) + fx, by = -8 - (e.br || 0) * 3; c.beginPath(); c.moveTo(x0 - sd * 4.5, by + (e.brIn || 0) * 2); c.lineTo(x0 + sd * 4.5, by - (e.brIn || 0) * 0.5); c.stroke(); }
  // nose
  c.strokeStyle = S(sk, 0.4); c.lineWidth = 1.2; c.beginPath(); c.moveTo(fx * 1.1 - 1, 5); c.quadraticCurveTo(fx * 1.1 + 1.8, 8.5, fx * 1.1 - 1.2, 9.5); c.stroke();
  // moustache
  const my = 14.5 + (p.chub || 0) * 1.2, mx = fx * 1.1;
  if (p.stache) { c.save(); c.globalAlpha = p.stache; c.fillStyle = p.hc; c.beginPath(); c.moveTo(mx - 6, my - 1.2); c.quadraticCurveTo(mx, my - 4.2, mx + 6, my - 1.2); c.quadraticCurveTo(mx, my - 2.4, mx - 6, my - 1.2); c.fill(); c.restore(); }
  mouth(c, e.m, mx, my);
  if (p.mole) { circ(c, rx * 0.42 + fx, 9, 0.9); c.fillStyle = '#3a2418'; c.fill(); }
  // glasses
  if (p.gl) { c.strokeStyle = '#141414'; c.lineWidth = p.glThick ? 2.2 : 1.4;
    for (const sd of [-1, 1]) { const x0 = sd * 9 * (rx / 24) + fx; if (p.glRound) { c.lineWidth = 1.2; c.strokeStyle = '#5a4a3a'; circ(c, x0, 0.5, 6.8); } else rr(c, x0 - 6.5, -4.5, 13, 10, 3.5); c.fillStyle = 'rgba(200,230,255,0.18)'; c.fill(); c.stroke(); }
    c.beginPath(); c.moveTo(fx - 2.6, -1); c.lineTo(fx + 2.6, -1); c.moveTo(-9 * rx / 24 + fx - 6.5, -1); c.lineTo(-rx + 1, -2); c.moveTo(9 * rx / 24 + fx + 6.5, -1); c.lineTo(rx - 1, -2); c.stroke(); }
  hairFront(c, p, rx, ry, fx);
}
const EXPR = {
  neutral: { m: 'flat' }, serious: { m: 'flat', brIn: 1, half: false }, smile: { m: 'smile' }, grin: { m: 'grin' }, laugh: { m: 'laugh', closed: true, br: 0.6 },
  happy: { m: 'grin', closed: true, br: 0.4 }, smirk: { m: 'smirk', brIn: 0.4 }, cool: { m: 'smirk', half: true }, o: { m: 'o', big: true, br: 0.8 },
  wink: { m: 'grin' }, cheeky: { m: 'tongue', side: 0.6 }, giggle: { m: 'smile', closed: true, br: 0.5 }, side: { m: 'smile', side: -1 },
};
function mouth(c, m, x, y) {
  c.strokeStyle = INKC; c.lineWidth = 1.6; c.lineCap = 'round';
  if (m === 'flat') { c.beginPath(); c.moveTo(x - 4, y + 1); c.lineTo(x + 4, y + 1); c.stroke(); }
  else if (m === 'smile') { c.beginPath(); c.arc(x, y - 2, 5, 0.22 * Math.PI, 0.78 * Math.PI); c.stroke(); }
  else if (m === 'smirk') { c.beginPath(); c.moveTo(x - 4, y + 1.5); c.quadraticCurveTo(x + 2, y + 3, x + 6, y - 1); c.stroke(); }
  else if (m === 'o') { ell(c, x, y + 1.5, 2.8, 3.6); c.fillStyle = '#5a1a1a'; c.fill(); c.stroke(); }
  else { // grin / laugh / tongue: an open mouth
    const w = m === 'laugh' ? 8.5 : 7, h = m === 'laugh' ? 10 : 7;
    c.beginPath(); c.moveTo(x - w, y - 1); c.quadraticCurveTo(x, y + h * 1.5, x + w, y - 1); c.closePath(); c.fillStyle = '#7a2424'; c.fill();
    c.save(); c.clip(); c.fillStyle = '#fff'; c.fillRect(x - w, y - 2, w * 2, 3); ell(c, x + (m === 'tongue' ? 2 : 0), y + h * 0.9, w * 0.55, 3.2); c.fillStyle = '#f08a8a'; c.fill(); c.restore();
    c.stroke();
  }
}
// hair: the part behind the head, then the part over the forehead. Each style has its own silhouette (the main likeness cue).
function hairBack(c, p, rx, ry, backView) {
  const hc = p.hc, st = p.hair, lw = 1.5, sh = S(hc, 0.3);
  if (backView) { cel(c, () => { c.beginPath(); c.ellipse(0, -3, rx + 1.5, ry + 2, 0, Math.PI * 0.92, Math.PI * 2.08); c.lineTo(rx - 3, 8); c.quadraticCurveTo(0, 13, -rx + 3, 8); c.closePath(); }, hc, sh, [0, 0], lw);
    if (st === 'buzz' || st === 'crew') { c.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 40; i++) { const r = rng(i * 3 + 1); circ(c, (r() - 0.5) * rx * 1.8, -ry * 0.9 + r() * ry * 1.4, 0.6); c.fill(); } } return; }
  if (st === 'mop') { const R = rng(41); blob(c, Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (0.86 + i * 0.106); return [Math.cos(a) * (rx + 5), Math.sin(a) * (ry + 3) - 3, 9 + R() * 2.5]; }), S(hc, 0.15), lw); }
  else if (st === 'bowl' || st === 'fringe' || st === 'curtain') cel(c, () => { c.beginPath(); c.ellipse(0, -4, rx + (st === 'bowl' ? 5 : 3.5), ry + 3, 0, Math.PI * 0.9, Math.PI * 2.1); c.lineTo(rx + 2, st === 'bowl' ? 6 : 9); c.lineTo(-rx - 2, st === 'bowl' ? 6 : 9); c.closePath(); }, hc, sh, [0, 0], lw);
  else if (st === 'shag') cel(c, () => { c.beginPath(); c.ellipse(0, -4, rx + 5, ry + 4, 0, Math.PI * 0.9, Math.PI * 2.1); c.lineTo(rx + 4, 15); c.lineTo(-rx - 4, 15); c.closePath(); }, hc, sh, [0, 0], lw);
  else if (st === 'pomp') cel(c, () => { c.beginPath(); c.ellipse(0, -6, rx + 2, ry + 5, 0, Math.PI * 0.95, Math.PI * 2.05); c.lineTo(rx, 0); c.lineTo(-rx, 0); c.closePath(); }, hc, sh, [0, 0], lw);
  else if (st === 'wavy') cel(c, () => { c.beginPath(); c.ellipse(0, -5, rx + 3, ry + 4, 0, Math.PI * 0.92, Math.PI * 2.08); c.lineTo(rx, 2); c.lineTo(-rx, 2); c.closePath(); }, hc, sh, [0, 0], lw);
}
const arcP = (c, x, y, r) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, Math.PI * 2); };
// a curly mass: stroke every curl, then fill them all on top → the outline shows only on the outside edge
const blob = (c, list, col, lw) => { c.save(); c.lineJoin = 'round'; c.beginPath(); for (const [x, y, r] of list) arcP(c, x, y, r); c.strokeStyle = INKC; c.lineWidth = lw * 2; c.stroke(); c.fillStyle = col; c.fill(); c.restore(); };
const curlMarks = (c, n, seed, x0, x1, y0, y1, col) => { c.save(); c.lineCap = 'round'; for (let i = 0; i < n; i++) { const r = rng(i * 7 + seed), x = lerp(x0, x1, r()), y = lerp(y0, y1, r()), a = r() * 6;
  c.strokeStyle = col; c.lineWidth = 1.3; c.beginPath(); c.arc(x, y, 2.4 + r() * 1.4, a, a + 3.6); c.stroke(); c.strokeStyle = 'rgba(0,0,0,0.16)'; c.beginPath(); c.arc(x + 1, y + 1.4, 2.2, a + 2, a + 4.4); c.stroke(); } c.restore(); };
const sheen = (c, rx, ry, k = 1) => { c.strokeStyle = `rgba(255,255,255,${0.28 * k})`; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.arc(-rx * 0.15, -ry * 0.55, ry * 0.75, Math.PI * 1.2, Math.PI * 1.45); c.stroke(); };
const strands = (c, pts, col) => { c.strokeStyle = col; c.lineWidth = 0.9; c.lineCap = 'round'; for (const [a, b, d, e] of pts) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); } };
function hairFront(c, p, rx, ry, fx) {
  const hc = p.hc, st = p.hair, lw = 1.5, sh = S(hc, 0.35), T = -ry, f = fx * 0.4;
  if (st === 'pomp') {   // swept up and back, lots of volume
    cel(c, () => { c.beginPath(); c.moveTo(-rx + 0.5, -2); c.bezierCurveTo(-rx - 3, T - 6, -rx * 0.6, T - 20, rx * 0.1, T - 19); c.bezierCurveTo(rx * 0.9, T - 18, rx + 4, T - 6, rx - 0.5, -3);
      c.lineTo(rx - 3, -9); c.quadraticCurveTo(rx * 0.3, -18, -2, -15); c.quadraticCurveTo(-rx * 0.5, -17, -rx + 3, -8); c.closePath(); }, hc, sh, [0, 2], lw);
    c.strokeStyle = 'rgba(255,255,255,0.22)'; c.lineWidth = 1.4; c.lineCap = 'round'; for (let i = 0; i < 6; i++) { const x0 = -rx * 0.75 + i * rx * 0.3; c.beginPath(); c.moveTo(x0, -14); c.bezierCurveTo(x0 + 2, T - 6, x0 + 6, T - 14, x0 + 10, T - 15 + Math.abs(i - 2.5) * 1.5); c.stroke(); } sheen(c, rx, ry, 1.3); }
  else if (st === 'shag') {   // layered, the bangs down to the eyes
    cel(c, () => { c.beginPath(); c.moveTo(-rx - 4, 12); c.bezierCurveTo(-rx - 6, T - 12, rx + 6, T - 12, rx + 4, 12); c.lineTo(rx - 1, 10); c.lineTo(rx - 2, 0);
      for (let i = 0; i <= 9; i++) { const x = rx - 3 - i * (rx * 2 - 6) / 9; c.lineTo(x + f - 1, (i % 2 ? -8 : -1.5) + Math.sin(i * 1.7) * 1.2); } c.lineTo(-rx + 1, 10); c.closePath(); }, hc, sh, [0, 2], lw);
    strands(c, [[-8 + f, T - 4, -10 + f, -4], [0 + f, T - 6, -1 + f, -4], [8 + f, T - 4, 7 + f, -4], [-rx + 1, -2, -rx + 2, 9], [rx - 1, -2, rx - 2, 9]], sh); sheen(c, rx, ry, 1.1); }
  else if (st === 'spiky') {   // a short crop standing up in spikes
    cel(c, () => { c.beginPath(); c.moveTo(-rx + 0.5, -4); const n = 8; for (let i = 0; i <= n; i++) { const a = Math.PI * (1.05 + 0.9 * i / n), r1 = i % 2 ? 1.0 : 1.3; c.lineTo(Math.cos(a) * rx * r1 * 0.98, Math.sin(a) * ry * r1 - 2); }
      c.lineTo(rx - 0.5, -4); c.lineTo(rx - 4, -10); for (let i = 0; i <= 6; i++) c.lineTo(rx - 5 - i * (rx * 2 - 10) / 6 + f, i % 2 ? -14 : -10); c.closePath(); }, hc, sh, [0, 2], lw);
    sheen(c, rx, ry, 0.7); }
  else if (st === 'crew') {   // short, neat; a soft widow's peak
    cel(c, () => { c.beginPath(); c.moveTo(-rx + 0.5, -4); c.bezierCurveTo(-rx - 1, T - 2, -rx * 0.4, T - 7, 0, T - 7); c.bezierCurveTo(rx * 0.4, T - 7, rx + 1, T - 2, rx - 0.5, -4);
      c.lineTo(rx - 3, -7); c.quadraticCurveTo(rx * 0.55, -14, f + 2, -13); c.lineTo(f, -11); c.lineTo(f - 2, -13); c.quadraticCurveTo(-rx * 0.55, -14, -rx + 3, -7); c.closePath(); }, hc, sh, [0, 1.5], lw);
    if (p.roots) { c.save(); c.globalAlpha = 0.5; c.fillStyle = '#4a3420'; c.beginPath(); c.ellipse(f, -12.5, rx * 0.8, 2.2, 0, 0, Math.PI * 2); c.fill(); c.restore(); }
    strands(c, [[-8, T - 3, -6, T + 3], [-1, T - 5, 0, T + 2], [7, T - 3, 6, T + 3], [13, T, 11, T + 5], [-14, T, -12, T + 5]], sh); sheen(c, rx, ry, 0.8); }
  else if (st === 'buzz') {   // shaved close: a dotted shadow, a square hairline
    c.save(); c.globalAlpha = 0.82; cel(c, () => { c.beginPath(); c.moveTo(-rx + 0.5, -3); c.bezierCurveTo(-rx - 0.5, T - 1, rx + 0.5, T - 1, rx - 0.5, -3); c.lineTo(rx - 4, -6); c.lineTo(rx - 6, -12); c.lineTo(-rx + 6, -12); c.lineTo(-rx + 4, -6); c.closePath(); }, hc, sh, [0, 0], 1.1); c.restore();
    c.fillStyle = 'rgba(255,255,255,0.14)'; for (let i = 0; i < 30; i++) { const r = rng(i * 5 + 2); circ(c, (r() - 0.5) * rx * 1.5, T + 2 + r() * 11, 0.55); c.fill(); } }
  else if (st === 'mop') {   // a big fluffy mop: one soft mass, curls hanging over the forehead (and the eyes)
    const R = rng(17), fy = p.hideEyes ? -1.5 : -9, L = [[0, T + 2, ry * 0.85], [-rx * 0.45, T + 6, ry * 0.6], [rx * 0.45, T + 6, ry * 0.6]];
    for (let i = 0; i <= 11; i++) { const a = Math.PI * (1.0 + i / 11); L.push([Math.cos(a) * (rx + 3), Math.sin(a) * (ry + 4) - 5, 7.5 + R() * 2.5]); }
    for (let i = 0; i < 7; i++) L.push([-rx * 0.82 + i * rx * 0.27 + f, fy + (i % 2 ? -2.5 : 1.5), 5.6 + R() * 1.4]);
    blob(c, L, hc, lw);
    c.save(); c.strokeStyle = hc; c.lineWidth = 2.6; c.lineCap = 'round'; for (let i = 0; i < 6; i++) { const x = -rx * 0.7 + i * rx * 0.28 + f, y = fy + 5 + (i % 2) * 1.5; c.beginPath(); c.moveTo(x, y - 3); c.quadraticCurveTo(x + 3, y + 1, x + 0.5, y + 3.5); c.stroke(); } c.restore();
    curlMarks(c, 11, 5, -rx * 0.8, rx * 0.8, T - 4, fy - 2, 'rgba(255,255,255,0.13)'); sheen(c, rx, ry, 0.7); }
  else if (st === 'curly') {   // short tight curls: one soft mass with a scalloped hairline
    const R = rng(23), L = [[0, T + 4, ry * 0.75]];
    for (let i = 0; i <= 10; i++) { const a = Math.PI * (1.0 + i * 0.1); L.push([Math.cos(a) * rx * 0.93, Math.sin(a) * ry * 0.98 - 4, 5.5 + R() * 1.5]); }
    for (let i = 0; i <= 6; i++) L.push([rx - 4 - i * (rx * 2 - 8) / 6 + f * 0.5, -11 + (i % 2) * 1.5, 3.8]);
    blob(c, L, hc, lw); curlMarks(c, 10, 9, -rx * 0.8, rx * 0.8, T - 2, -12, 'rgba(255,255,255,0.18)'); }
  else if (st === 'wavy') {   // voluminous, swept to one side, a wave falling on the forehead
    cel(c, () => { c.beginPath(); c.moveTo(-rx - 1, 0); c.bezierCurveTo(-rx - 6, T - 8, -4, T - 18, rx * 0.5, T - 13); c.bezierCurveTo(rx + 8, T - 9, rx + 4, -6, rx, -2); c.quadraticCurveTo(rx - 4, -12, rx * 0.4, -14);
      c.bezierCurveTo(rx * 0.1, -8, -rx * 0.3, -6, -rx * 0.55, -5); c.quadraticCurveTo(-rx * 0.45, -12, -rx * 0.2, -15); c.quadraticCurveTo(-rx * 0.7, -10, -rx - 1, 0); c.closePath(); }, hc, sh, [0, 2], lw);
    strands(c, [[-12, T - 6, 6, T - 9], [-6, T - 1, 12, T - 4], [-rx * 0.5, -9, -2, -13]], sh); sheen(c, rx, ry); }
  else if (st === 'swept') {   // side part (left), swept to the right with a little quiff
    cel(c, () => { c.beginPath(); c.moveTo(-rx + 0.5, -3); c.bezierCurveTo(-rx - 2, T - 4, -rx * 0.5, T - 9, -rx * 0.35, T - 9); c.bezierCurveTo(0, T - 15, rx + 3, T - 9, rx + 0.5, -4);
      c.lineTo(rx - 3, -10); c.quadraticCurveTo(rx * 0.2, -19, -rx * 0.3, -13); c.lineTo(-rx * 0.42, -15); c.quadraticCurveTo(-rx * 0.7, -12, -rx + 3, -6); c.closePath(); }, hc, sh, [0, 2], lw);
    c.strokeStyle = sh; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-rx * 0.42, T - 7); c.lineTo(-rx * 0.42, -14); c.stroke(); strands(c, [[-rx * 0.3, T - 6, rx * 0.5, T - 4], [-rx * 0.25, T - 1, rx * 0.6, T + 2]], sh); sheen(c, rx, ry); }
  else if (st === 'fringe') {   // straight bangs down to the brows, pointed strand tips
    cel(c, () => { c.beginPath(); c.moveTo(-rx - 2.5, 7); c.bezierCurveTo(-rx - 4, T - 10, rx + 4, T - 10, rx + 2.5, 7); c.lineTo(rx - 2, 7); c.lineTo(rx - 2.5, -3);
      for (let i = 0; i <= 8; i++) { const x = rx - 3 - i * (rx * 2 - 6) / 8; c.lineTo(x - 1.5 + f, i % 2 ? -10 : -3.5); } c.lineTo(-rx + 2, 7); c.closePath(); }, hc, sh, [0, 2], lw);
    strands(c, [[-6 + f, T - 4, -8 + f, -6], [2 + f, T - 5, 1 + f, -6], [10 + f, T - 3, 9 + f, -6]], sh); sheen(c, rx, ry); }
  else if (st === 'bowl') {   // a round mushroom cut, the fringe straight across
    cel(c, () => { c.beginPath(); c.moveTo(-rx - 4.5, 4); c.bezierCurveTo(-rx - 6, T - 14, rx + 6, T - 14, rx + 4.5, 4); c.lineTo(rx - 1, 4); c.lineTo(rx - 2, -5); c.quadraticCurveTo(0, -3, -rx + 2, -5); c.lineTo(-rx + 1, 4); c.closePath(); }, hc, sh, [0, 2], lw);
    strands(c, Array.from({ length: 7 }, (_, i) => { const x = -rx + 5 + i * (rx * 2 - 10) / 6; return [x * 0.8, T - 4, x, -6]; }), sh); sheen(c, rx, ry, 1.2); }
  else if (st === 'curtain') {   // middle part, two curtains to the temples
    cel(c, () => { c.beginPath(); c.moveTo(-rx - 2.5, 8); c.bezierCurveTo(-rx - 4, T - 10, rx + 4, T - 10, rx + 2.5, 8); c.lineTo(rx - 2, 8); c.bezierCurveTo(rx - 3, -6, rx * 0.4, -10, 1, -17); c.bezierCurveTo(-rx * 0.4, -10, -rx + 3, -6, -rx + 2, 8); c.closePath(); }, hc, sh, [0, 2], lw);
    c.strokeStyle = sh; c.lineWidth = 1.2; c.beginPath(); c.moveTo(1, T - 6); c.lineTo(1, -16); c.stroke(); sheen(c, rx, ry); }
  else if (st === 'messy') {   // spiky + a jagged fringe
    cel(c, () => { c.beginPath(); c.moveTo(-rx - 1.5, 2); const n = 9;
      for (let i = 0; i <= n; i++) { const a = Math.PI * (1.0 + i / n), ext = i % 2 ? 9 : 2; c.lineTo(Math.cos(a) * (rx + ext * 0.5), Math.sin(a) * (ry + ext) - 3); }
      c.lineTo(rx + 1.5, 2); c.lineTo(rx - 3, -5); for (let i = 0; i <= 7; i++) c.lineTo(rx - 4 - i * (rx * 2 - 8) / 7 + f, i % 2 ? -11 : -4); c.closePath(); }, hc, sh, [0, 2], lw);
    sheen(c, rx, ry, 0.8); }
  else if (st === 'undercut') {   // shaved sides, a textured crop on top pushed forward
    c.save(); c.globalAlpha = p.sideCol ? 0.9 : 0.6; c.fillStyle = p.sideCol || hc; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * (rx - 0.5), -2); c.lineTo(sd * (rx - 0.5), -14); c.lineTo(sd * (rx - 7), -16); c.lineTo(sd * (rx - 6), -6); c.closePath(); c.fill(); } c.restore();
    cel(c, () => { c.beginPath(); c.moveTo(-rx + 5, -12); c.bezierCurveTo(-rx + 2, T - 12, rx - 2, T - 14, rx - 5, -12); c.lineTo(rx - 8, -10); for (let i = 0; i <= 5; i++) c.lineTo(rx - 9 - i * (rx * 2 - 18) / 5 + f, i % 2 ? -14 : -9); c.closePath(); }, hc, sh, [0, 2], lw);
    strands(c, [[-6, T - 7, -4, -12], [2, T - 9, 3, -11], [9, T - 7, 8, -12]], sh); sheen(c, rx, ry, 0.9); }
}

// ---------------------------------------------------------------- arm poses (hand targets in the player's local units)
const HY = -98;
const ph = (t, per, t0) => ((t - t0) / per % 1 + 1) % 1;                 // beat phase
const pulse = (t, per, t0) => Math.pow(Math.max(0, Math.cos(ph(t, per, t0) * Math.PI * 2)), 3);   // a kick on each beat
const POSE = {
  rest: () => ({}),
  wave: (sd, t, k = 0) => ({ [sd < 0 ? 'L' : 'R']: { h: [sd * 30 + Math.sin(t * 9 + k) * 6, HY + 4], sh: 'open' } }),
  pointFwd: (sd) => ({ [sd < 0 ? 'L' : 'R']: { h: [sd * 10, -66], sh: 'fwd', k: 1.9 } }),
  pointSide: (sd) => ({ [sd < 0 ? 'L' : 'R']: { h: [sd * 40, -66], sh: 'point' } }),
  gun: (sd, t, per, t0) => ({ [sd < 0 ? 'L' : 'R']: { h: [sd * 22, -54 - pulse(t, per, t0) * 6], sh: 'gun' } }),
  shush: () => ({ R: { h: [4, HY + 16], sh: 'index' } }),
  salute: () => ({ L: { h: [-4, -58], sh: 'open' }, R: { h: [4, -58], sh: 'fist' } }),
  cover: (sd) => ({ [sd < 0 ? 'L' : 'R']: { h: [sd * 2, HY + 15], sh: 'open' } }),
  jazz: (t, k = 0) => ({ L: { h: [-30 + Math.sin(t * 14 + k) * 3, HY + 6], sh: 'open' }, R: { h: [30 + Math.sin(t * 14 + k + 1) * 3, HY + 6], sh: 'open' } }),
  up: (t, per, t0, k = 0) => { const a = Math.sin((ph(t, per, t0) + k) * Math.PI * 2); return { L: { h: [-34 + a * 6, HY - 8 - a * 8], sh: 'open' }, R: { h: [34 + a * 6, HY - 8 + a * 8], sh: 'open' } }; },
  flex: () => ({ R: { h: [12, -70], sh: 'fwd', k: 2.2 }, L: { h: [-30, -62], sh: 'fist' } }),
  shrug: (t, per, t0) => { const a = pulse(t, per, t0); return { L: { h: [-44, -46 - a * 6], sh: 'open' }, R: { h: [44, -46 - a * 6], sh: 'open' } }; },
  shoulderR: () => ({ R: { h: [46, -70], sh: 'relax' } }), shoulderL: () => ({ L: { h: [-46, -70], sh: 'relax' } }),
  peace: (sd) => ({ [sd < 0 ? 'L' : 'R']: { h: [sd * 26, HY - 2], sh: 'peace' } }),
  pocket: () => ({ L: { h: [-22, -38], sh: 'relax' }, R: { h: [22, -38], sh: 'relax' } }),
};
const mix = (...a) => Object.assign({}, ...a);

// ---------------------------------------------------------------- the backgrounds (world units: z = 1 → screen)
// ---------------------------------------------------------------- the Legacy Wall logos (tile centre = 0,0; tile 54 × 42)
const WALL = [
  ['sp', 'gator', 'ff', 'brush', 'crown', 'reject', 'fourk'],
  ['star', 'nongshim', 'wolves', 'pmgc', 'ag', 'ornate', 'chev'],
];
function wallLogo(c, k) {
  const L = (pts, col, w = 3) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); };
  const T = (txt, size, col, y = 0, font = EN, w = 900) => { c.font = `${w} ${size}px ${font}`; c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, y); };
  if (k === 'sp') { circ(c, 0, 0, 14); c.fillStyle = '#1d2230'; c.fill(); circ(c, 0, 0, 11); c.strokeStyle = '#c8ccd6'; c.lineWidth = 1.2; c.stroke(); T('SP', 11, '#f2f2f2', 0.5); }
  else if (k === 'gator') {   // a round green mascot with an open, toothy jaw
    circ(c, 0, 0, 15); c.fillStyle = '#e8b52a'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = '#3a2a10'; c.stroke();
    ell(c, -1, -2, 12, 8); c.fillStyle = '#5a8a3a'; c.fill(); c.stroke(); poly(c, [[-11, 1], [10, 1], [6, 9], [-8, 9]]); c.fillStyle = '#7a1a1a'; c.fill();
    c.fillStyle = '#fff'; for (let i = 0; i < 5; i++) poly(c, [[-9 + i * 4, 1], [-7 + i * 4, 1], [-8 + i * 4, 4]]), c.fill(); circ(c, -6, -5, 2); c.fillStyle = '#fff'; c.fill(); circ(c, -6, -5, 1); c.fillStyle = '#111'; c.fill(); }
  else if (k === 'ff') { L([[-12, 12], [-12, -10], [-2, -12]], '#d8402a', 3.4); L([[-12, 0], [-4, -1]], '#d8402a', 3.4); L([[0, 12], [2, -10], [12, -12]], '#e86a2a', 3.4); L([[1, 0], [9, -1]], '#e86a2a', 3.4); L([[-5, 12], [-1, 4], [4, 12]], '#c0301a', 2.2); }
  else if (k === 'brush') { L([[-12, -8], [-2, -10], [-8, 2], [2, 0]], '#1a1a1a', 2.8); L([[4, -11], [6, 10]], '#1a1a1a', 2.6); L([[0, -2], [12, -5]], '#1a1a1a', 2.2); L([[-6, 6], [-11, 11]], '#1a1a1a', 2); L([[8, 4], [12, 10]], '#1a1a1a', 2); }
  else if (k === 'crown') { poly(c, [[-11, -6], [11, -6], [11, 4], [0, 13], [-11, 4]]); c.fillStyle = '#c9cdd6'; c.fill(); c.lineWidth = 1.4; c.strokeStyle = '#4a5468'; c.stroke();
    poly(c, [[-7, -1], [-7, -11], [-3, -6], [0, -13], [3, -6], [7, -11], [7, -1]]); c.fillStyle = '#2a4a8a'; c.fill(); c.stroke(); }
  else if (k === 'reject') { c.save(); c.globalAlpha = 0.45; L([[-16, -12], [-2, 4]], '#d3202a', 3); L([[-2, -12], [-15, 5]], '#d3202a', 2.2); c.restore(); c.beginPath(); c.arc(11, -8, 5, -2.6, 1.6); c.strokeStyle = '#d3202a'; c.lineWidth = 2; c.stroke();
    c.save(); c.rotate(-0.12); T('Force', 9, '#1a1a1a', -3, EN, 900); T('Reject', 9, '#d3202a', 7, EN, 900); c.restore(); }
  else if (k === 'fourk') { L([[-4, -11], [-13, 1], [-4, 11]], '#f08a1a', 4.2); L([[-8, 1], [2, 1]], '#f08a1a', 3.4); L([[13, -11], [4, 0], [13, 11]], '#f2c21a', 4.2); }
  else if (k === 'star') { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 6 : 14; c.lineTo(Math.cos(a) * r, Math.sin(a) * r + 1); } c.closePath(); c.fillStyle = '#8a9ab8'; c.fill(); c.lineWidth = 1.4; c.strokeStyle = '#2a3a5a'; c.stroke(); circ(c, 0, 1, 3); c.fillStyle = '#2a3a5a'; c.fill(); }
  else if (k === 'nongshim') { poly(c, [[-12, -12], [12, -12], [12, 3], [0, 14], [-12, 3]]); c.fillStyle = '#d3202a'; c.fill(); c.lineWidth = 1.4; c.strokeStyle = '#3a0a08'; c.stroke();
    c.fillStyle = '#1a1a1a'; poly(c, [[-12, 3], [12, 3], [0, 14]]); c.fill(); L([[-10, -2], [-5, -2], [-2, -8], [2, 4], [5, -2], [10, -2]], '#ffffff', 2); }
  else if (k === 'wolves') { poly(c, [[0, -15], [13, -7.5], [13, 7.5], [0, 15], [-13, 7.5], [-13, -7.5]]); c.fillStyle = '#f2b51a'; c.fill(); c.lineWidth = 1.4; c.strokeStyle = '#2a1a0a'; c.stroke();
    poly(c, [[-9, -9], [-4, -3], [4, -3], [9, -9], [8, 3], [0, 11], [-8, 3]]); c.fillStyle = '#1a1a1a'; c.fill(); c.fillStyle = '#f2b51a'; poly(c, [[-5, 0], [-2, 1], [-4, 3]]); c.fill(); poly(c, [[5, 0], [2, 1], [4, 3]]); c.fill(); }
  else if (k === 'pmgc') { c.fillStyle = '#e8a030'; poly(c, [[-6, 10], [6, 10], [4, 4], [-4, 4]]); c.fill(); c.strokeStyle = '#e8a030'; c.lineWidth = 3; c.beginPath(); c.moveTo(-8, 4); c.lineTo(-8, -6); c.quadraticCurveTo(0, -16, 8, -6); c.lineTo(8, 4); c.stroke(); T('PMGC', 6, '#7a3a10', 14.5); }
  else if (k === 'ag') { T('AG', 19, '#d81e2a', 0); c.fillStyle = '#d81e2a'; c.fillRect(-14, 11, 28, 2); }
  else if (k === 'ornate') { ell(c, 0, 0, 13, 9); c.strokeStyle = '#b8860b'; c.lineWidth = 2; c.stroke(); circ(c, 0, 0, 4); c.fillStyle = '#b8860b'; c.fill(); for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * 8, -9, 4, 0, Math.PI * 2); c.stroke(); } L([[0, -13], [0, -9]], '#b8860b', 2); L([[0, 9], [0, 14]], '#b8860b', 2); }
  else if (k === 'chev') { L([[-12, -9], [0, 3], [12, -9]], '#c0301a', 4); L([[-12, 1], [0, 13], [12, 1]], '#2a2a2a', 4); }
}
// "TEAM INDIA" over iQOO SouL: a waving tricolour + the name
function indiaBanner(c, t, k) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); c.translate(W / 2, 168); const s = ease.back(clamp(k)); c.scale(s, s);
  glow(c, 0, 0, 150, '#ff9933', 0.25 + 0.08 * Math.sin(t * 5));
  c.font = `900 30px ${EN}`; const tw = c.measureText('TEAM INDIA').width, w = tw + 92;
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowOffsetY = 4; c.shadowBlur = 10; rr(c, -w / 2, -28, w, 56, 28); c.fillStyle = '#0d1b3e'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 3; c.strokeStyle = '#ffffff'; c.stroke();
  // the flag, waving
  const fx = -w / 2 + 16, fw = 46, fh = 30;
  c.save(); c.translate(fx, -fh / 2);
  for (let i = 0; i < 3; i++) { c.beginPath(); for (let j = 0; j <= 10; j++) { const x = j * fw / 10, wv = Math.sin(t * 7 - j * 0.7) * 2 * (j / 10); c.lineTo(x, i * fh / 3 + wv); } for (let j = 10; j >= 0; j--) { const x = j * fw / 10, wv = Math.sin(t * 7 - j * 0.7) * 2 * (j / 10); c.lineTo(x, (i + 1) * fh / 3 + wv); } c.closePath(); c.fillStyle = ['#ff9933', '#ffffff', '#138808'][i]; c.fill(); }
  const cwv = Math.sin(t * 7 - 3.5) * 1; circ(c, fw / 2, fh / 2 + cwv, 4.2); c.strokeStyle = '#000080'; c.lineWidth = 1; c.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.beginPath(); c.moveTo(fw / 2, fh / 2 + cwv); c.lineTo(fw / 2 + Math.cos(a) * 4.2, fh / 2 + cwv + Math.sin(a) * 4.2); c.lineWidth = 0.5; c.stroke(); }
  c.restore();
  c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = lin(c, 0, -14, 0, 14, [[0, '#ffb347'], [0.5, '#ffffff'], [1, '#4cd964']]); c.fillText('TEAM INDIA', -w / 2 + 72, 2);
  c.restore();
}
function stage(c, t, cm) {
  c.fillStyle = '#1a0505'; c.fillRect(-400, -200, 1400, 1400);
  c.fillStyle = rad(c, 270, 250, 20, 520, [[0, '#5a0d0a'], [1, '#160303']]); c.fillRect(-400, -200, 1400, 1400);
  // the big red neon chevrons
  const chev = (pts, k) => { c.fillStyle = lin(c, 0, 80, 0, 440, [[0, `rgba(210,30,30,${0.9 * k})`], [1, `rgba(90,8,8,${0.9 * k})`]]); poly(c, pts); c.fill(); c.strokeStyle = `rgba(255,90,70,${k})`; c.lineWidth = 3; c.stroke(); };
  chev([[-120, 120], [-40, 120], [140, 440], [60, 440]], 0.9); chev([[660, 120], [580, 120], [400, 440], [480, 440]], 0.9);
  chev([[0, 140], [50, 140], [190, 400], [140, 400]], 0.7); chev([[540, 140], [490, 140], [350, 400], [400, 400]], 0.7);
  glow(c, 270, 250, 260, '#ff4020', 0.35);
  // the golden emblem: a symmetric pointed arch with a twisted band
  c.save(); c.translate(270, 250);
  const gold = lin(c, -80, -110, 80, 110, [[0, '#fff1b8'], [0.35, '#f2a83a'], [0.7, '#c4621a'], [1, '#ffd27a']]);
  c.lineCap = 'round'; c.lineJoin = 'round';
  for (const [w, col] of [[30, '#4a1406'], [23, gold]]) { c.strokeStyle = col; c.lineWidth = w;
    c.beginPath(); c.moveTo(-70, 115); c.lineTo(-70, -10); c.bezierCurveTo(-70, -80, -30, -112, 0, -118); c.bezierCurveTo(30, -112, 70, -80, 70, -10); c.lineTo(70, 115); c.stroke();
    c.beginPath(); c.moveTo(-26, 115); c.lineTo(-26, 10); c.quadraticCurveTo(-26, -40, 0, -60); c.quadraticCurveTo(26, -40, 26, 10); c.lineTo(26, 115); c.stroke(); }
  for (const [w, col] of [[16, '#4a1406'], [11, '#ffe08a']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(-70, 30); c.bezierCurveTo(-30, 10, 30, 60, 70, 30); c.stroke(); }
  c.strokeStyle = 'rgba(255,255,235,0.85)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-78, 80); c.lineTo(-78, -10); c.bezierCurveTo(-78, -70, -40, -108, -6, -124); c.stroke();
  c.restore(); glow(c, 270, 230, 130, '#ffb040', 0.3 + 0.08 * Math.sin(t * 3));
  // LEGACY WALL banner
  c.save(); c.translate(30, 336); c.rotate(-0.06); poly(c, [[0, 0], [196, 0], [212, 13], [196, 26], [0, 26]]); c.fillStyle = '#d3202a'; c.fill(); c.strokeStyle = '#ff7060'; c.lineWidth = 1.5; c.stroke();
  c.font = `900 18px ${EN}`; c.fillStyle = '#fff3e8'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('LEGACY WALL', 12, 14); c.restore();
  // the Legacy Wall: the team logos as they appear in the original (in the same order). Names are written only where the
  // original logo itself shows text (Force Reject, AG); the other logos are drawn from their shapes and colours.
  for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) {
    const x = 50 + i * 64, y = 372 + r * 52;
    rr(c, x, y, 54, 42, 3); c.fillStyle = '#f6efe6'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#3a0a08'; c.stroke(); glow(c, x + 27, y + 21, 40, '#fff4e0', 0.18);
    c.save(); c.translate(x + 27, y + 21); wallLogo(c, WALL[r][i]); c.restore();
  }
  // the floor: red with big white angled shapes, a gold pedestal
  c.fillStyle = lin(c, 0, 476, 0, 960, [[0, '#8a1010'], [0.5, '#4a0808'], [1, '#1a0303']]); c.fillRect(-400, 476, 1400, 900);
  c.fillStyle = 'rgba(255,240,230,0.55)'; for (let i = 0; i < 7; i++) { const x = -40 + i * 95; poly(c, [[x, 700], [x + 60, 700], [x + 40, 760], [x - 20, 760]]); c.fill(); }
  c.fillStyle = 'rgba(255,80,60,0.25)'; c.fillRect(-400, 476, 1400, 4);
  cel(c, () => poly(c, [[240, 478], [300, 478], [318, 560], [222, 560]]), '#c4621a', '#8a3a10', [2, 0], 1.6);
  glow(c, 270, 500, 60, '#ffb040', 0.4);
  // haze
  c.fillStyle = lin(c, 0, 420, 0, 620, [[0, 'rgba(255,200,180,0)'], [0.5, 'rgba(255,200,180,0.12)'], [1, 'rgba(255,200,180,0)']]); c.fillRect(-400, 420, 1400, 200);
}
function sea(c, t, mode) {
  const dusk = mode === 'dusk';
  c.fillStyle = lin(c, 0, 100, 0, 600, dusk ? [[0, '#3a5a8a'], [0.6, '#8aa6c8'], [1, '#e8c8a8']] : [[0, '#3a86d6'], [1, '#bfe0f6']]); c.fillRect(-400, -200, 1400, 820);
  for (let i = 0; i < 3; i++) { const x = ((i * 220 + t * 6) % 760) - 110, y = 200 + i * 60; c.fillStyle = 'rgba(255,255,255,0.55)'; for (const [dx, dy, r] of [[-20, 3, 14], [0, -5, 18], [22, 3, 13]]) { circ(c, x + dx, y + dy, r); c.fill(); } }
  // far shore
  c.fillStyle = dusk ? '#2a3442' : '#3a5a4a'; c.beginPath(); c.moveTo(-400, 600); for (let x = -400; x <= 1000; x += 30) c.lineTo(x, 572 - 14 * Math.sin(x * 0.01) - 8 * Math.sin(x * 0.033)); c.lineTo(1000, 610); c.closePath(); c.fill();
  // sea
  c.fillStyle = lin(c, 0, 596, 0, 960, dusk ? [[0, '#3a5272'], [1, '#14223a']] : [[0, '#2e6fb0'], [1, '#123a6a']]); c.fillRect(-400, 596, 1400, 600);
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2; for (let i = 0; i < 26; i++) { const r = rng(i * 13 + 1), y = 610 + r() * 320, x = ((r() * 900 + t * 20 * (0.5 + r())) % 900) - 180; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 10, y - 3, x + 22, y); c.stroke(); }
  // a ferry
  const fx = 60 + t * 8; cel(c, () => poly(c, [[fx - 50, 600], [fx + 50, 600], [fx + 40, 612], [fx - 44, 612]]), '#f2f2f2', '#c8c8c8', [0, 1], 1.2); cel(c, () => rr(c, fx - 30, 588, 54, 12, 2), '#e8e8e8', '#c0c0c0', [0, 1], 1.2);
  c.fillStyle = '#d3202a'; c.fillRect(fx - 26, 592, 46, 2);
}

// ---------------------------------------------------------------- the shots: [from, to, background, camera from → to, cast(t, u) → [[id, x, feetY, scale, {pose...}], ...]]
const BEAT = { iq: [0.55, 3.26], ns: [0.61, 8.43], ae: [0.53, 14.35], fr: [0.65, 19.92], ak: [0.67, 27.11], ag: [0.47, 33.22] };
const bobOn = (t, k, amp = 4) => -pulse(t, BEAT[k][0], BEAT[k][1]) * amp;
// a groove on the beat: side-to-side sway, alternating foot taps, a bounce, a little head tilt
const dance = (t, k, amp = 1) => { const [per, t0] = BEAT[k], q = (t - t0) / per; return { sway: Math.sin(q * Math.PI) * 7 * amp, step: q / 2, bob: -pulse(t, per, t0) * 4 * amp, tilt: Math.sin(q * Math.PI) * 0.05 * amp }; };
const beatN = (t, k) => Math.floor((t - BEAT[k][1]) / BEAT[k][0]);
// black/red: the finger-guns swap hands on every beat · grey-teal: fist-in-palm, then fists pumping up in turn
const nsGun = t => { const sd = beatN(t, 'ns') % 2 ? -1 : 1, k = pulse(t, BEAT.ns[0], BEAT.ns[1]); return { [sd < 0 ? 'L' : 'R']: { h: [sd * 36, -78 - k * 10], sh: 'gun' }, [sd < 0 ? 'R' : 'L']: { h: [-sd * 20, -50], sh: 'fist' } }; };
const aeArms = t => t < 16.6 ? POSE.salute() : (beatN(t, 'ae') % 2 ? { L: { h: [-30, HY - 14], sh: 'fist' }, R: { h: [8, -60], sh: 'fist' } } : { R: { h: [30, HY - 14], sh: 'fist' }, L: { h: [-8, -60], sh: 'fist' } });
const SHOTS = [
  // ---- the seaside intro (the caption is up for all of it)
  { a: 0, b: 0.75, bg: 'sea', grade: 'blue', cam: [{ x: 270, y: 470, z: 1.04 }, { x: 270, y: 476, z: 1.0 }],
    cast: t => [['iq1', 175, 735, 4.0, { arms: mix(POSE.pointSide(1)), expr: 'serious', look: 0.3 }], ['iq2', 455, 745, 3.7, { arms: POSE.pointSide(-1), expr: 'serious', look: -0.2, tilt: 0.06 }]] },
  { a: 0.75, b: 1.65, bg: 'sea', mode: 'dusk', grade: 'dusk', cam: [{ x: 270, y: 470, z: 1.0 }, { x: 270, y: 466, z: 1.08 }],
    cast: t => [['iq2', 285, 770, 4.6, { arms: POSE.pointFwd(1), expr: 'serious', tilt: -0.04 + Math.sin(t * 4) * 0.02 }]] },
  { a: 1.65, b: 2.45, bg: 'sea', grade: 'bw', cam: [{ x: 270, y: 470, z: 1.0 }, { x: 270, y: 470, z: 1.05 }],
    cast: t => [['iq3', 270, 780, 4.6, { arms: POSE.shush(), expr: 'serious', look: 0 }]] },
  { a: 2.45, b: 2.95, bg: 'sea', grade: 'cyan', cam: [{ x: 270, y: 430, z: 1.25 }, { x: 270, y: 430, z: 1.32 }],
    cast: (t, u) => [['iq5', 270, 1010, 6.2, { expr: u < 0.25 ? 'neutral' : 'smirk', tilt: lerp(0.18, 0, ease.out(seg(u, 0, 0.35))), look: 0 }]] },
  // ---- the blue team on stage (2.95 – 8.45): stand + sway, then everyone waves
  { a: 2.95, b: 8.45, bg: 'stage', team: 'iq', groove: ['iq', 0.8], cam: [{ x: 270, y: 560, z: 1.0 }, { x: 270, y: 545, z: 1.1 }], black: [6.3, 6.55],
    cast: (t, u) => { const w = t > 4.9, wv = (sd, k) => w ? POSE.wave(sd, t, k) : {}, b = bobOn(t, 'iq', 3);
      return [['iq4', 150, 735, 2.0, { arms: t > 4.2 && t < 4.9 ? POSE.pointFwd(1) : wv(1, 0.5), expr: w ? 'grin' : 'smile', bob: b }],
        ['iq5', 272, 728, 2.05, { arms: wv(1, 1.3), expr: w ? 'grin' : 'smile', bob: b, look: 0.2 }],
        ['iq7', 392, 735, 2.0, { arms: wv(-1, 2.1), bob: b }],
        ['iq1', 86, 800, 2.15, { arms: w ? POSE.wave(1, t, 0.9) : POSE.shoulderR(), expr: w ? 'grin' : 'smile', bob: b }],
        ['iq6', 208, 805, 2.15, { arms: wv(1, 2.7), expr: 'grin', bob: b }],
        ['iq3', 330, 800, 2.15, { arms: wv(-1, 1.7), expr: w ? 'grin' : 'smirk', bob: b }],
        ['iq2', 456, 806, 2.2, { arms: wv(-1, 0.2), bob: b, look: -0.2 }]]; } },
  // ---- the black/red team (8.45 – 14.0)
  { a: 8.45, b: 9.0, bg: 'stage', team: 'ns', cam: [{ x: 270, y: 620, z: 3.4 }, { x: 270, y: 560, z: 3.0 }],
    cast: t => [['ns2', 270, 900, 2.6, { expr: 'serious' }]] },
  { a: 9.0, b: 10.2, bg: 'stage', team: 'ns', groove: ['ns', 0.5], cam: [{ x: 270, y: 500, z: 1.15 }, { x: 280, y: 500, z: 1.22 }],
    cast: t => [['ns1', 160, 800, 3.0, { expr: 'serious', look: 0.2 }], ['ns2', 385, 830, 3.5, { arms: t > 9.25 ? POSE.pointFwd(1) : {}, expr: t > 9.25 ? 'smirk' : 'serious' }]] },
  { a: 10.2, b: 14.0, bg: 'stage', team: 'ns', groove: ['ns', 1.7], cam: [{ x: 270, y: 545, z: 1.12 }, { x: 270, y: 555, z: 1.0 }],
    cast: (t, u) => { const per = BEAT.ns[0], t0 = BEAT.ns[1], sw = Math.sin((t - t0) / per * Math.PI) * 3;
      return [['ns3', 98, 790, 2.35, { arms: nsGun(t), expr: 'cool' }], ['ns1', 212, 795, 2.35, { arms: nsGun(t), expr: 'smirk' }],
        ['ns2', 330, 800, 2.4, { arms: nsGun(t), expr: 'serious' }], ['ns4', 446, 792, 2.35, { arms: nsGun(t), expr: 'cool' }]]; } },
  // ---- the grey-teal team (14.25 – 19.8)
  { a: 14.0, b: 14.85, bg: 'stage', team: 'ae', cam: [{ x: 240, y: 520, z: 1.3 }, { x: 250, y: 520, z: 1.25 }], whip: 14.0,
    cast: (t, u) => [['ae1', 230, 860, 3.4, { back: t < 14.6, expr: 'serious' }], ['ae3', 470, 860, 3.2, { arms: POSE.salute(), expr: 'serious' }]] },
  { a: 14.85, b: 19.82, bg: 'stage', team: 'ae', groove: ['ae', 0.9], cam: [{ x: 270, y: 540, z: 1.08 }, { x: 270, y: 545, z: 1.0 }],
    cast: (t, u) => { const bw = (k) => bobOn(t + k, 'ae', 3);
      const out = [['ae1', 108, 795, 2.45, { arms: aeArms(t), expr: 'serious' }], ['ae3', 218, 800, 2.5, { arms: aeArms(t) }],
        ['ae2', 328, 798, 2.45, { arms: aeArms(t), expr: 'serious' }], ['ae4', 438, 795, 2.45, { arms: aeArms(t) }]];
      if (t > 19.2) out.push(['ae5', lerp(640, 520, ease.out(seg(t, 19.2, 19.7))), 790, 2.4, { arms: aeArms(t) }]); return out; } },
  // ---- the white-tee team (19.85 – 26.7)
  { a: 19.82, b: 20.2, bg: 'stage', team: 'fr', cam: [{ x: 270, y: 440, z: 1.0 }, { x: 270, y: 440, z: 1.0 }], palm: true,
    cast: t => [['fr1', 300, 1060, 6.4, { expr: 'smirk', look: 0.3 }]] },
  { a: 20.2, b: 22.0, bg: 'stage', team: 'fr', cam: [{ x: 270, y: 450, z: 1.0 }, { x: 270, y: 440, z: 1.06 }],
    cast: (t, u) => [['fr1', 270, 1060, 6.4, { look: t < 21.0 ? -1 : 0, expr: t < 21.0 ? 'side' : t < 21.4 ? 'grin' : 'cheeky', tilt: t < 21 ? -0.08 : Math.sin(t * 6) * 0.05,
      arms: t > 21.4 ? { R: { h: [6, HY + 14], sh: 'index' } } : {} }]] },
  { a: 22.0, b: 22.55, bg: 'stage', team: 'fr', cam: [{ x: 270, y: 500, z: 1.1 }, { x: 270, y: 500, z: 1.14 }],
    cast: t => [['fr2', 205, 830, 3.5, { expr: 'laugh', bob: -Math.abs(Math.sin(t * 16)) * 3 }], ['fr3', 395, 820, 3.3, { expr: 'grin', look: -0.2 }]] },
  { a: 22.55, b: 26.7, bg: 'stage', team: 'fr', groove: ['fr', 0.9], cam: [{ x: 270, y: 555, z: 1.0 }, { x: 270, y: 550, z: 1.05 }],
    cast: (t, u) => { const b = bobOn(t, 'fr', 5);
      return [['fr3', 92, 795, 2.3, { arms: POSE.wave(1, t, 0), expr: 'grin', bob: b }], ['fr5', 196, 805, 2.25, { arms: POSE.cover(1), expr: 'giggle', bob: b * 1.4, tilt: Math.sin(t * 7) * 0.08 }],
        ['fr6', 300, 800, 2.3, { arms: POSE.jazz(t, 0), bob: b }], ['fr1', 400, 798, 2.3, { arms: POSE.jazz(t, 1.3), expr: 'grin', bob: b, tilt: -0.06 }],
        ['fr4', 488, 795, 2.35, { arms: POSE.cover(-1), expr: 'giggle', bob: b }]]; } },
  // ---- the black/gold team (26.7 – 32.9)
  { a: 26.7, b: 27.5, bg: 'stage', team: 'ak', cam: [{ x: 300, y: 420, z: 1.0 }, { x: 290, y: 430, z: 1.05 }],
    cast: (t, u) => [['ak1', 290, 1000, 5.4, { expr: 'grin', tilt: -0.12 + u * 0.1, look: 0.2 }]] },
  { a: 27.5, b: 29.0, bg: 'stage', team: 'ak', cam: [{ x: 270, y: 470, z: 1.0 }, { x: 270, y: 470, z: 1.06 }],
    cast: (t, u) => [['ak2', 165, 900, 3.9, { arms: t < 28 ? POSE.wave(-1, t, 0) : {}, expr: 'grin', look: 0.2 }], ['ak3', 405, 930, 4.3, { arms: t > 27.9 ? POSE.flex() : {}, expr: 'laugh', bob: -Math.abs(Math.sin(t * 9)) * 3 }]] },
  { a: 29.0, b: 31.45, bg: 'stage', team: 'ak', groove: ['ak', 0.8], cam: [{ x: 270, y: 520, z: 1.12 }, { x: 270, y: 520, z: 1.18 }],
    cast: (t, u) => { const per = BEAT.ak[0], t0 = BEAT.ak[1];
      return [['ak2', 125, 820, 2.9, { arms: POSE.up(t, per, t0, 0.5), expr: 'grin', bob: bobOn(t, 'ak') }], ['ak1', 280, 830, 3.0, { arms: POSE.up(t, per, t0, 0), expr: 'happy', bob: bobOn(t, 'ak') }],
        ['ak3', 438, 825, 2.95, { arms: { R: { h: [34, HY - 10 + Math.sin(t * 9) * 6], sh: 'open' } }, expr: 'laugh', bob: bobOn(t, 'ak') }]]; } },
  { a: 31.45, b: 32.9, bg: 'stage', team: 'ak', groove: ['ak', 0.8], cam: [{ x: 270, y: 560, z: 1.0 }, { x: 270, y: 555, z: 1.04 }],
    cast: (t, u) => { const per = BEAT.ak[0], t0 = BEAT.ak[1];
      return [['ak4', 88, 795, 2.4, { arms: POSE.up(t, per, t0, 0.25), expr: 'grin', bob: bobOn(t, 'ak') }], ['ak1', 222, 805, 2.55, { arms: POSE.up(t, per, t0, 0), expr: 'happy', bob: bobOn(t, 'ak') }],
        ['ak2', 352, 800, 2.45, { arms: POSE.up(t, per, t0, 0.5), expr: 'grin', bob: bobOn(t, 'ak') }], ['ak3', 468, 798, 2.5, { arms: POSE.wave(1, t, 0), expr: 'laugh', bob: bobOn(t, 'ak') }]]; } },
  // ---- the red/white team (32.9 – 39.1)
  { a: 32.9, b: 33.8, bg: 'stage', team: 'ag', cam: [{ x: 270, y: 430, z: 1.7 }, { x: 270, y: 520, z: 1.0 }],
    cast: (t, u) => [['ag1', 270, lerp(840, 770, ease.out(u)), lerp(3.6, 2.8, ease.out(u)), { expr: 'cool', tilt: 0.1 - u * 0.1, look: 0.2 }]] },
  { a: 33.8, b: 35.9, bg: 'stage', team: 'ag', groove: ['ag', 0.7], cam: [{ x: 270, y: 520, z: 1.0 }, { x: 270, y: 515, z: 1.06 }],
    cast: (t, u) => [['ag1', 270, 770, 2.8, { arms: POSE.shrug(t, BEAT.ag[0], BEAT.ag[1]), expr: 'cool', bob: bobOn(t, 'ag', 4), sway: Math.sin((t - BEAT.ag[1]) / BEAT.ag[0] * Math.PI) * 6 }]] },
  { a: 35.9, b: 36.35, bg: 'stage', team: 'ag', cam: [{ x: 270, y: 430, z: 1.5 }, { x: 270, y: 440, z: 1.55 }],
    cast: t => [['ag1', 270, 800, 3.2, { arms: POSE.shrug(t, BEAT.ag[0], BEAT.ag[1]), expr: 'smirk', bob: bobOn(t, 'ag', 4) }]] },
  { a: 36.35, b: 39.2, bg: 'stage', team: 'ag', groove: ['ag', 0.55], cam: [{ x: 270, y: 545, z: 1.0 }, { x: 270, y: 540, z: 1.08 }],
    cast: (t, u) => { const pe = t > 37.6; return [
      ['ag3', 330, 712, 2.2, { look: -0.1 }],
      ['ag4', 92, 772, 2.3, { arms: pe ? POSE.peace(1) : {}, tilt: 0.06 }], ['ag2', 182, 778, 2.3, { arms: POSE.shoulderR(), tilt: -0.05 }],
      ['ag5', 360, 782, 2.3, { arms: POSE.shoulderL() }], ['ag6', 460, 775, 2.35, { arms: pe ? POSE.peace(-1) : {}, expr: 'grin' }],
      ['ag1', 268, 815, 2.55, { arms: pe ? POSE.peace(1) : {}, expr: pe ? 'wink' : 'cool', tilt: 0.08 }]]; } },
];

const TEAMS = [[2.95, 'iQOO SOUL', '#2367d1'], [8.45, 'NONGSHIM', '#c0161f'], [19.82, 'FORCE REJECT', '#c0161f'], [26.7, 'AK GOLD', '#c97a14'], [32.9, 'ALL GAMERS', '#d81e2a']];
// ---------------------------------------------------------------- frame
const toS = (cm, x, y) => [(x - cm.x) * cm.z + W / 2, (y - cm.y) * cm.z + H / 2];
function drawShot(c, t, sh) {
  const u = clamp((t - sh.a) / (sh.b - sh.a)), cm0 = sh.cam[0], cm1 = sh.cam[1], k = ease.inOut(u);
  const cm = { x: lerp(cm0.x, cm1.x, k), y: lerp(cm0.y, cm1.y, k), z: lerp(cm0.z, cm1.z, k) };
  c.save(); c.translate(W / 2, H / 2); c.scale(cm.z, cm.z); c.translate(-cm.x, -cm.y);
  if (sh.bg === 'stage') stage(c, t, cm); else sea(c, t, sh.mode);
  const cast = sh.cast(t, u).sort((a, b) => a[2] - b[2]);
  for (const [id, x, y, s, o] of cast) player(c, x, y, s, id, { ...(sh.groove ? dance(t, sh.groove[0], sh.groove[1]) : {}), ...o, t });
  c.restore();
  // grades
  if (sh.grade === 'blue') { tintC(c, 'rgba(60,120,200,0.25)', 'soft-light'); }
  if (sh.grade === 'dusk') { tintC(c, 'rgba(40,60,120,0.25)', 'multiply'); }
  if (sh.grade === 'bw') { c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = '#808080'; c.fillRect(0, 0, W, H); c.restore(); tintC(c, 'rgba(255,255,255,0.06)', 'screen'); }
  if (sh.grade === 'cyan') { c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = 'rgba(70,200,210,0.65)'; c.fillRect(0, 0, W, H); c.restore(); tintC(c, 'rgba(120,255,255,0.15)', 'screen'); }
  if (sh.bg === 'stage') { tintC(c, 'rgba(255,70,40,0.22)', 'soft-light'); c.fillStyle = rad(c, W / 2, H * 0.45, 120, 520, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(10,0,0,0.55)']]); c.fillRect(0, 0, W, H); }
  // the palm over the lens (19.82 – 20.2)
  if (sh.palm) { const p = P.fr1, k2 = 1 - seg(t, 20.05, 20.2); c.save(); c.globalAlpha = k2; c.translate(200, 470); c.rotate(-0.3); hand(c, 0, 0, 0, 'open', -1, p.skin, 24); c.restore(); }
}
function tintC(c, col, mode) { c.save(); c.globalCompositeOperation = mode; c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
function sMain(c, t) {
  const i = SHOTS.findIndex(s => t >= s.a && t < s.b), sh = SHOTS[i < 0 ? SHOTS.length - 1 : i];
  drawShot(c, t, sh);
  // whip pan into a team (a smear of the frame + a light streak)
  if (sh.whip != null && t < sh.whip + 0.25) { const k = 1 - (t - sh.whip) / 0.25; c.save(); c.globalAlpha = 0.6 * k; for (let j = 1; j <= 3; j++) { c.drawImage(c.canvas, 0, 0, c.canvas.width, c.canvas.height, j * 30 * k, 0, W, H); } c.restore(); }
  // the flash at each team change
  for (const tc of [2.95, 8.45, 14.85, 19.82, 26.7, 32.9]) { const d = t - tc; if (d >= 0 && d < 0.22) { c.fillStyle = `rgba(255,200,170,${0.55 * (1 - d / 0.22)})`; c.fillRect(0, 0, W, H); } }
  if (sh.black && t > sh.black[0] && t < sh.black[1]) { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); }
  indiaBanner(c, t, seg(t, 3.05, 3.45) * (1 - seg(t, 8.15, 8.42)));
  // the team name tag, sliding in at each team's first shot
  for (const [t0, name, col] of TEAMS) { const d = t - t0; if (d < 0 || d > 2.4) continue; const k = ease.out(clamp(d / 0.3)) * (1 - seg(d, 2.1, 2.4));
    c.save(); c.globalAlpha = clamp(k * 1.5); c.translate(lerp(-260, 0, k), 0); c.font = `900 26px ${EN}`; const w = c.measureText(name).width + 46;
    poly(c, [[18, 770], [18 + w, 770], [18 + w - 16, 812], [18, 812]]); c.fillStyle = col; c.fill(); c.fillStyle = '#ffffff'; c.fillRect(18, 770, 6, 42);
    c.fillStyle = '#ffffff'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(name, 34, 792); c.restore(); }
  // the caption (the intro)
  if (t < 2.95) { c.save(); c.font = `900 25px ${EN}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    for (const [l, y] of [['What if PMGC teams had', 600], ['their own theme song', 632]]) { c.lineWidth = 5; c.strokeStyle = 'rgba(0,0,0,0.55)'; c.strokeText(l, W / 2, y); c.fillStyle = '#ffffff'; c.fillText(l, W / 2, y); } c.restore(); }
  // film grain + the letterbox (with a soft glow at the picture's edge)
  c.save(); for (let j = 0; j < 220; j++) { const r = rng(Math.floor(t * 30) * 997 + j); c.fillStyle = `rgba(255,255,255,${0.05 * r()})`; c.fillRect(r() * W, TOP + r() * (BOT - TOP), 1.5, 1.5); } c.restore();
  c.fillStyle = '#000'; c.fillRect(0, 0, W, TOP); c.fillRect(0, BOT, W, H - BOT);
  if (sh.bg === 'stage') { c.fillStyle = lin(c, 0, BOT, 0, BOT + 26, [[0, 'rgba(255,60,30,0.25)'], [1, 'rgba(255,60,30,0)']]); c.fillRect(0, BOT, W, 26); c.fillStyle = lin(c, 0, TOP - 26, 0, TOP, [[0, 'rgba(255,60,30,0)'], [1, 'rgba(255,60,30,0.25)']]); c.fillRect(0, TOP - 26, W, 26); }
}

// ---------------------------------------------------------------- the reel
const story = {
  ...BASE, slug: 'pmgc-theme-song-parody', title: '', coverPlain: true, handle: false, endCard: false, noFadeIn: true,
  bg: '#000', vignette: 0, grain: 0, grade: null, cover: 5.6,
  overlay: (c, T) => handlePill(c),
  track: '/vo/pmgc-track.wav', trackGain: 0.62,
  music: { level: 0.0001, bells: false, pulse: false },
  shots: [{ id: 'p', min: 39.1, lead: 0, tail: 0, vo: null, noSubs: true, sfx: [], draw: (c, t) => sMain(c, t) }],
};
export default story;
