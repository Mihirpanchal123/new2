// कैरम का बँटवारा: "एक मौका" #28 (scripts/riddles-ek-mauka-s4.md), the Season 3 flow (shared parts: s3kit.mjs).
// Riddle (the problem of points, Pacioli 1494 → Pascal & Fermat 1654): carrom for ₹100, the first to win 3 boards takes it
// all. Chacha leads 2–1 when the power goes. The fair split? Trap: A) ₹67–33 (by the score). Answer: C) ₹75–25: on the next
// board, half the time Chacha wins (₹100), half the time it is 2–2 and the last board is an even bet (₹50 each), so
// Chacha's share = ½ × 100 + ½ × 50 = 75. The voice never quotes Pacioli's own numbers (the sources differ).
// One location: a roof terrace at dusk, a carrom board under one hanging bulb; the power cut makes it candlelight (the
// night grade), the bulb comes back on with the answer. HUD: the score CHACHA · MAMA, and the honest clue (the wins each
// still needs: 1 against 2). Voice: ONE natural take (s3kit TAKE: aligned cuts).
// Make it:  node make.mjs --reel=riddle28
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S, flick } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS } from '../riddlekit.mjs';
import { WINNERS, s3Lines, s3Times, s3Overlay, s3Sfx, hudK, answerTag, mixCam, toS, breathe, inWorld, view, flash, KK, tint, stars, TAKE, floatTag,
  tag, topTag, flipC, redStamp, confetti, NAV, GOLD, EN } from '../s3kit.mjs';

const WINNER = WINNERS[28];
// ---------------------------------------------------------------- the script (inside a line only commas: one take)
const { LINES, K } = s3Lines({
  winner: WINNER, take: true,
  setup: [
    { id: 'f1', text: 'छत पर कैरम, चाचा बनाम मामाजी, सौ रुपये की शर्त!', gap: 0.2, wordTimes: [0.10, 0.34, 0.54, 1.17, 1.45, 1.70, 2.53, 2.74, 2.95, 3.05] },
    { id: 'hero', text: 'नियम सीधा है, जो पहले तीन बोर्ड जीतेगा, पूरे सौ उसके!', gap: 0.2, wordTimes: [0.14, 0.45, 0.68, 1.20, 1.50, 1.82, 2.05, 2.30, 2.94, 3.25, 3.45] },
  ],
  act: [
    { id: 'act1', text: 'पहला बोर्ड चाचा का, और दूसरा, मामाजी का।', gap: 0.3, wordTimes: [0.14, 0.42, 0.79, 1.0, 1.44, 1.62, 2.41, 2.75] },
    { id: 'act2', text: 'तीसरा बोर्ड फिर चाचा का, दो एक, और तभी, बिजली गुल!', gap: 0.5, wordTimes: [0.18, 0.45, 1.02, 1.2, 1.45, 2.01, 2.46, 3.10, 3.32, 3.90, 4.18] },
  ],
  q: { id: 'q', text: 'खेल यहीं रुक गया, तो बताओ, सौ रुपये का सही बँटवारा क्या है?', gap: 0.2 },
  opts: { id: 'opts', text: 'ए— सड़सठ तैंतीस, बी— पचास पचास, सी— पचहत्तर पच्चीस, डी— पूरे सौ चाचा के।', gap: 0.2, wordTimes: [0.08, 0.52, 0.94, 1.57, 1.98, 2.3, 2.92, 3.35, 3.89, 4.34, 4.82, 5.1, 5.3, 5.55] },
  twist: { id: 'twist', text: 'पर जल्दी मत करना, पाँच सौ साल पहले, हिसाब किताब के सबसे बड़े उस्ताद ने भी, इसका गलत जवाब छापा था!', gap: 0.15, wordTimes: [0.10, 0.3, 0.78, 0.9, 1.25, 1.5, 1.65, 1.85, 2.17, 2.75, 3.15, 3.49, 3.85, 4.2, 4.55, 4.7, 5.18, 5.5, 5.75, 6.0, 6.2] },
  ans: [
    { id: 'ans1', text: 'सोचो, अगला बोर्ड खेलते, तो आधा चांस, चाचा जीतते, और पूरे सौ ले जाते।', gap: 0.15, wordTimes: [0.14, 0.79, 1.1, 1.35, 1.94, 2.18, 2.4, 2.62, 2.88, 3.53, 3.72, 4.0, 4.18, 4.3] },
    { id: 'ans2', text: 'और आधा चांस, मामाजी जीतते, तो दो दो, फिर आख़िरी बोर्ड बराबरी का, यानी पचास पचास।', gap: 0.15, wordTimes: [0.13, 0.35, 0.6, 1.17, 1.5, 2.04, 2.2, 2.38, 2.91, 3.1, 3.45, 3.7, 4.0, 4.4, 4.7, 5.0] },
    { id: 'ans3', text: 'तो चाचा का हक़, सौ का आधा, जमा पचास का आधा, यानी पचहत्तर, जवाब है सी, पचहत्तर पच्चीस!', gap: 0.1, wordTimes: [0.12, 0.31, 0.55, 0.65, 1.18, 1.4, 1.55, 2.24, 2.5, 2.75, 2.9, 3.41, 3.87, 4.47, 4.85, 5.22, 5.82, 6.09] },
  ],
  hold: 1.0,
});

// ---------------------------------------------------------------- the board (world = screen at z 1), in perspective
// board coordinates u, v in [-1, 1] (v = -1 the far edge); BP maps them onto the playing surface
const BY0 = 518, BY1 = 778, HW0 = 150, HW1 = 215;
const BP = (u, v) => { const f = (v + 1) / 2, hw = lerp(HW0, HW1, f); return [270 + u * hw, lerp(BY0, BY1, f), hw / 180]; };
const FORE = 0.72;   // vertical squash of anything flat on the board
const PCK = [[-0.93, -0.93], [0.93, -0.93], [-0.93, 0.93], [0.93, 0.93]];
// the three boards that are won during the act: [the pocket, the coin, who]
const STRIKES = [[[-0.93, -0.93], [-0.55, -0.5], 'chacha'], [[0.93, -0.93], [0.55, -0.5], 'mama'], [[-0.93, 0.93], [-0.5, 0.5], 'chacha']];
const strikerFrom = ([p, cn]) => [cn[0] + (cn[0] - p[0]) * 1.4, cn[1] + (cn[1] - p[1]) * 1.4];
// the coins on the board (the three struck ones are STRIKES[i][1])
const COINS = [
  [0, 0, 'q'], [0.17, 0, 'w'], [0.085, 0.15, 'b'], [-0.085, 0.15, 'w'], [-0.17, 0, 'b'], [-0.085, -0.15, 'w'], [0.085, -0.15, 'b'],
  [-0.55, -0.5, 'w', 0], [0.55, -0.5, 'b', 1], [-0.5, 0.5, 'w', 2],
  [0.32, -0.28, 'w'], [-0.66, 0.08, 'b'], [0.72, 0.02, 'w'], [-0.22, 0.62, 'b'], [0.25, 0.32, 'b'],
];
const NOTE_UV = [0.5, 0.58];
const CANDLE = [432, 492];   // on the board's far-right corner of the frame

function coin(c, x, y, s, kind, o = {}) {
  const r = (kind === 's' ? 15 : 11) * s, ry = r * FORE;
  const [f, d] = { w: ['#f3e6c4', '#c9b383'], b: ['#3d2b22', '#1c120d'], q: ['#d63a32', '#8e1f1a'], s: ['#fbf8f0', '#c8c0ae'] }[kind];
  c.save(); c.globalAlpha *= o.alpha ?? 1;
  ell(c, x + 1.5 * s, y + 3 * s, r, ry); c.fillStyle = 'rgba(40,20,5,0.3)'; c.fill();
  ell(c, x, y + 2.4 * s, r, ry); c.fillStyle = d; c.fill();
  ell(c, x, y, r, ry); c.fillStyle = f; c.fill(); c.lineWidth = 1.2; c.strokeStyle = d; c.stroke();
  ell(c, x, y, r * 0.62, ry * 0.62); c.lineWidth = 1; c.strokeStyle = kind === 'b' ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.18)'; c.stroke();
  if (kind === 's') { ell(c, x, y, r * 0.3, ry * 0.3); c.fillStyle = '#d8342c'; c.fill(); }
  c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, x - r * 0.35, y - ry * 0.4, r * 0.3, ry * 0.2); c.fill();
  c.restore();
}
function board(c, t, T, st) {
  // the stand
  for (const [x, w] of [[60, 18], [480, 18], [150, 14], [390, 14]]) cel(c, () => rr(c, x - w / 2, 800, w, 120, 3), '#5a3418', '#3e2210', [2, 0], 2);
  cel(c, () => rr(c, 70, 868, 400, 10, 3), '#5a3418', '#3e2210', [0, 2], 1.6);
  // the frame + its front lip
  cel(c, () => poly(c, [[25, 800], [515, 800], [515, 820], [25, 820]]), '#4e2812', '#3a1c0c', [0, 0], 2.2);
  cel(c, () => poly(c, [[95, 500], [445, 500], [515, 800], [25, 800]]), '#6e3a1c', '#55290f', [0, 3], 2.4);
  c.strokeStyle = 'rgba(255,220,170,0.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(98, 503); c.lineTo(442, 503); c.stroke();
  // the playing surface
  c.save(); poly(c, [BP(-1, -1), BP(1, -1), BP(1, 1), BP(-1, 1)]); c.fillStyle = lin(c, 0, BY0, 0, BY1, [[0, '#ecc98a'], [1, '#f6dca6']]); c.fill();
  c.clip(); c.strokeStyle = 'rgba(150,100,40,0.13)'; c.lineWidth = 1.4;
  for (let i = 0; i < 18; i++) { const r = rng(i * 17 + 3), v = -1 + r() * 2; const [xa, ya] = BP(-1.1, v), [xb] = BP(1.1, v); c.beginPath(); c.moveTo(xa, ya); c.quadraticCurveTo((xa + xb) / 2, ya + 4 * (r() - 0.5), xb, ya); c.stroke(); }
  c.restore();
  c.lineWidth = 2.2; poly(c, [BP(-1, -1), BP(1, -1), BP(1, 1), BP(-1, 1)]); c.strokeStyle = '#3a1c0c'; c.stroke();
  // the base lines on all four sides (two parallel lines, red dots at the ends)
  const line = (a, b, w = 1.6, col = 'rgba(40,20,10,0.8)') => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); };
  for (const sd of [-1, 1]) {
    for (const o of [0.7, 0.8]) { line(BP(-0.6, sd * o), BP(0.6, sd * o)); line(BP(sd * o, -0.6), BP(sd * o, 0.6)); }
    for (const e of [-0.6, 0.6]) for (const [u, v] of [[e, sd * 0.75], [sd * 0.75, e]]) { const [x, y, s] = BP(u, v); ell(c, x, y, 6 * s, 6 * s * FORE); c.fillStyle = '#c62828'; c.fill(); c.lineWidth = 1; c.strokeStyle = '#3a1c0c'; c.stroke(); }
  }
  // the corner arrows
  for (const [u, v] of PCK) { line(BP(u * 0.85, v * 0.85), BP(u * 0.52, v * 0.52), 1.4); const [x, y, s] = BP(u * 0.52, v * 0.52); ell(c, x, y, 3 * s, 3 * s * FORE); c.fillStyle = '#3a1c0c'; c.fill(); }
  // the centre circles
  { const [x, y, s] = BP(0, 0); ell(c, x, y, 40 * s, 40 * s * FORE); c.lineWidth = 2; c.strokeStyle = '#c62828'; c.stroke(); ell(c, x, y, 13 * s, 13 * s * FORE); c.stroke(); }
  // the pockets
  for (const [u, v] of PCK) { const [x, y, s] = BP(u, v); ell(c, x, y, 15 * s, 15 * s * FORE); c.fillStyle = '#140a06'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = '#3a1c0c'; c.stroke(); }
  // the coins (the struck ones slide into their pocket)
  const P = strikePos(t, T);
  for (const [u, v, kind, si] of COINS) {
    let uu = u, vv = v, a = 1;
    if (si != null) { const q = P.coins[si]; if (!q) continue; [uu, vv] = q.uv; a = q.alpha; }
    const [x, y, s] = BP(uu, vv); coin(c, x, y, s, kind, { alpha: a });
  }
  if (P.striker) { const [x, y, s] = BP(...P.striker.uv); coin(c, x, y, s, 's', { alpha: P.striker.alpha }); }
  // the ₹100 note
  note(c, t, T, st);
  // the candle (lit after the power cut, burning on to the end)
  candle(c, t, st.candle);
}
// where the striker + the struck coins are (the three boards won during the act)
function strikePos(t, T) {
  const out = { coins: [], striker: null };
  STRIKES.forEach(([pk, cn], i) => {
    const p = T.pk[i], a = p - 0.75, h = p - 0.4;   // start, hit, pocketed
    if (t < h) out.coins[i] = { uv: cn, alpha: 1 };
    else if (t < p + 0.12) { const k = ease.in(seg(t, h, p)); out.coins[i] = { uv: [lerp(cn[0], pk[0], k), lerp(cn[1], pk[1], k)], alpha: 1 - seg(t, p - 0.02, p + 0.12) }; }
    // the striker: flies from behind the coin to the coin, then rolls a little and fades before the next board
    const nx = i < 2 ? T.pk[i + 1] - 0.75 : T.pk[i] + 1.4;
    if (t >= a - 0.25 && t < nx) {
      const s0 = strikerFrom([pk, cn]), back = [cn[0] - (pk[0] - cn[0]) * 0.18, cn[1] - (pk[1] - cn[1]) * 0.18];
      const uv = t < h ? s0.map((v, j) => lerp(v, cn[j], ease.in(seg(t, a, h)))) : cn.map((v, j) => lerp(v, back[j], ease.out(seg(t, h, h + 0.4))));
      out.striker = { uv, alpha: seg(t, a - 0.25, a) * (1 - seg(t, nx - 0.25, nx)) };
    }
  });
  return out;
}
function note(c, t, T, st) {
  const k = seg(t, T.note - 0.25, T.note);
  if (k <= 0) return;
  const [x0, y0, s] = BP(...NOTE_UV), drop = (1 - ease.in(k)) * 160, shake = st.grab ? Math.sin(t * 40) * 1.5 : 0;
  const tear = ease.out(seg(t, T.jw, T.jw + 0.6));
  const w = 104 * s, h = 52 * s * FORE * 1.25;
  const piece = (x1, x2, dx, dy, lab) => {
    c.save(); c.translate(x0 + dx + shake, y0 - drop + dy); c.rotate(-0.08 + (dx ? dx * 0.002 : 0));
    c.fillStyle = 'rgba(40,20,5,0.25)'; c.fillRect(-w / 2 + x1 + 3, -h / 2 + 4, x2 - x1, h);
    c.fillStyle = '#c3b0de'; c.fillRect(-w / 2 + x1, -h / 2, x2 - x1, h);
    c.strokeStyle = '#7d63a8'; c.lineWidth = 1.4; c.strokeRect(-w / 2 + x1, -h / 2, x2 - x1, h);
    c.save(); c.beginPath(); c.rect(-w / 2 + x1, -h / 2, x2 - x1, h); c.clip();
    c.fillStyle = 'rgba(125,99,168,0.25)'; circ(c, w * 0.22, 0, h * 0.34); c.fill();
    c.font = `900 ${18 * s}px "Segoe UI", sans-serif`; c.fillStyle = '#4a2f78'; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (!lab) c.fillText('₹100', -w * 0.12, 1); c.restore();
    if (lab) { c.font = `900 ${17 * s}px "Segoe UI", sans-serif`; c.fillStyle = '#4a2f78'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(lab, -w / 2 + (x1 + x2) / 2, 1); }
    c.restore();
  };
  if (tear <= 0) piece(0, w, 0, 0);
  else { const cut = w * 0.75; piece(0, cut, -130 * tear, -95 * tear, '₹75'); piece(cut, w, -6 * tear, -120 * tear, '₹25'); }
}
function candle(c, t, k) {
  const [x, y] = CANDLE;
  cel(c, () => ell(c, x, y + 2, 16, 6), '#c9a04a', '#9a7428', [0, 1], 1.4);
  cel(c, () => rr(c, x - 6, y - 30, 12, 30, 3), '#f6efe0', '#d6ccb4', [2, 0], 1.4);
  c.strokeStyle = '#2a1a10'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y - 30); c.lineTo(x, y - 35); c.stroke();
  if (k <= 0) return;
  const f = flick(t), fy = y - 36;
  glow(c, x, fy - 6, 46 * f, '#ffc060', 0.8 * k);
  c.save(); c.globalAlpha *= k; c.beginPath(); c.moveTo(x, fy - 20 * f); c.quadraticCurveTo(x + 7, fy - 6, x, fy + 1); c.quadraticCurveTo(x - 7, fy - 6, x, fy - 20 * f); c.fillStyle = '#ffb030'; c.fill();
  c.beginPath(); c.moveTo(x, fy - 12 * f); c.quadraticCurveTo(x + 3.5, fy - 4, x, fy); c.quadraticCurveTo(x - 3.5, fy - 4, x, fy - 12 * f); c.fillStyle = '#fff4c0'; c.fill(); c.restore();
}

// ---------------------------------------------------------------- the players (front view, behind the board; y = the board's far edge)
const LOOKS = {
  chacha: { skin: '#c98c62', top: '#f4efe2', w: 1, hair: '#dcd6ca', brow: '#bdb6aa', stache: '#efebe3' },
  mama: { skin: '#b5774f', top: '#8e3b46', w: 1.12, hair: '#231b22', brow: '#231b22', stache: '#231b22' },
};
function playerBody(c, t, x, y, who, o) {
  const L = LOOKS[who], sk = S(L.skin, 0.22), lw = 2.4, bob = Math.sin(t * 2.2 + (who === 'mama' ? 1.3 : 0)) * 1.2, bw = L.w;
  c.save(); c.translate(x, y);
  cel(c, () => rr(c, -54 * bw, -78 + bob, 108 * bw, 112, 26), L.top, S(L.top, 0.2), [-4, 2], lw);
  if (who === 'chacha') {
    // the kurta's placket + buttons
    c.strokeStyle = S(L.top, 0.3); c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -76 + bob); c.lineTo(0, -34 + bob); c.stroke();
    for (let i = 0; i < 3; i++) { circ(c, 4, -66 + i * 12 + bob, 2); c.fillStyle = '#b8ab8e'; c.fill(); }
    cel(c, () => rr(c, -10, -90 + bob, 20, 16, 5), L.skin, sk, [0, 0], lw);
  } else {
    // the shirt collar in the V of the sweater, the muffler round the neck
    cel(c, () => poly(c, [[-18, -78 + bob], [18, -78 + bob], [0, -50 + bob]]), '#9cc6e8', '#7aa6c8', [0, 0], lw);
    cel(c, () => rr(c, -10, -92 + bob, 20, 16, 5), L.skin, sk, [0, 0], lw);
    cel(c, () => rr(c, -38, -90 + bob, 76, 18, 9), '#c62828', '#9a1c1c', [0, 2], lw);
    cel(c, () => rr(c, -30, -80 + bob, 18, 56, 6), '#c62828', '#9a1c1c', [2, 0], lw);
    c.fillStyle = '#f1e5c8'; for (const yy of [-58, -46]) c.fillRect(-29, yy + bob, 16, 4); for (const xx of [-22, 6, 24]) c.fillRect(xx, -88 + bob, 5, 14);
  }
  // the head
  const hy = -136 + bob, ex = o.expr || 'smile', look = o.look || 0;
  for (const sd of [-1, 1]) cel(c, () => ell(c, sd * 44, hy + 4, 8, 10), L.skin, sk, [0, 0], lw);
  cel(c, () => circ(c, 0, hy, 45), L.skin, S(L.skin, 0.18), [-4, 3], lw);
  if (who === 'chacha') {
    // grey sides, a white cap
    for (const sd of [-1, 1]) cel(c, () => ell(c, sd * 40, hy - 8, 9, 15), L.hair, S(L.hair, 0.2), [0, 0], 1.6);
    cel(c, () => poly(c, [[-44, hy - 20], [44, hy - 20], [36, hy - 54], [-36, hy - 54]]), '#f9f6ee', '#d9d2c2', [0, 3], lw);
    c.strokeStyle = '#cfc6b2'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-38, hy - 30); c.lineTo(38, hy - 30); c.stroke();
  } else {
    // bald and shiny, black tufts over the ears
    c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, -14, hy - 30, 12, 6); c.fill();
    for (const sd of [-1, 1]) cel(c, () => ell(c, sd * 40, hy - 4, 8, 14), L.hair, '#120d12', [0, 0], 1.6);
  }
  // brows
  const raise = ex === 'shock' ? -6 : 0;
  c.strokeStyle = L.brow; c.lineWidth = who === 'mama' ? 5 : 4.5; c.lineCap = 'round';
  for (const sd of [-1, 1]) {
    const angry = ex === 'stern' ? 5 : 0, sad = ex === 'sad' ? -4 : 0, smug = ex === 'smug' && sd === 1 ? -5 : 0;
    c.beginPath(); c.moveTo(sd * 7, hy - 15 + raise + angry + sad + smug); c.quadraticCurveTo(sd * 15, hy - 21 + raise + smug, sd * 25, hy - 18 + raise - sad + smug); c.stroke();
  }
  // eyes
  const blink = ((t + (who === 'mama' ? 1.1 : 0)) % 3.6) < 0.12 && ex !== 'shock';
  for (const sd of [-1, 1]) {
    const e0 = sd * 16, ey = hy - 3;
    if (ex === 'grin' || blink) { c.strokeStyle = '#231b22'; c.lineWidth = 3; c.beginPath(); c.arc(e0, ey + 2, 6, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); continue; }
    const big = ex === 'shock' ? 1.2 : 1;
    ell(c, e0, ey, 8 * big, 9 * big); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.8; c.strokeStyle = '#231b22'; c.stroke();
    const lx = look * 3.2 + (ex === 'think' ? -2 : 0), ly = ex === 'think' ? -3 : ex === 'down' ? 4 : 0, pr = ex === 'shock' ? 3 : 4.4;
    circ(c, e0 + lx, ey + ly + 1, pr); c.fillStyle = '#231b22'; c.fill(); circ(c, e0 + lx + 1.4, ey + ly - 1, 1.4); c.fillStyle = '#ffffff'; c.fill();
    if (ex === 'stern' || ex === 'smug') { c.fillStyle = L.skin; c.fillRect(e0 - 9, ey - 10, 18, 5); c.strokeStyle = '#231b22'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(e0 - 8, ey - 5); c.lineTo(e0 + 8, ey - 5); c.stroke(); }
  }
  // the nose
  cel(c, () => ell(c, 0, hy + 10, 6, 5), L.skin, S(L.skin, 0.3), [0, 1], 1.6);
  // the mouth (under the moustache)
  c.fillStyle = '#5a1e1e'; c.strokeStyle = '#231b22'; c.lineWidth = 2.2;
  const my = hy + 28;
  if (ex === 'shock') { ell(c, 0, my + 2, 7, 9); c.fill(); c.stroke(); }
  else if (ex === 'grin') { c.beginPath(); c.moveTo(-15, my - 4); c.quadraticCurveTo(0, my + 16, 15, my - 4); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#ffffff'; c.fillRect(-10, my - 4, 20, 4); }
  else if (ex === 'sad') { c.beginPath(); c.moveTo(-10, my + 4); c.quadraticCurveTo(0, my - 4, 10, my + 4); c.stroke(); }
  else if (ex === 'stern' || ex === 'think') { c.beginPath(); c.moveTo(-8, my + 1); c.lineTo(8, my); c.stroke(); }
  else if (ex === 'smug') { c.beginPath(); c.moveTo(-9, my); c.quadraticCurveTo(4, my + 6, 12, my - 4); c.stroke(); }
  else { c.beginPath(); c.moveTo(-11, my - 2); c.quadraticCurveTo(0, my + 8, 11, my - 2); c.stroke(); }
  // the moustache
  if (who === 'chacha') cel(c, () => { c.beginPath(); c.moveTo(0, hy + 15); c.quadraticCurveTo(-14, hy + 12, -22, hy + 22); c.quadraticCurveTo(-10, hy + 24, 0, hy + 20); c.quadraticCurveTo(10, hy + 24, 22, hy + 22); c.quadraticCurveTo(14, hy + 12, 0, hy + 15); c.closePath(); }, L.stache, '#cfc8bc', [0, 1], 1.4);
  else cel(c, () => { c.beginPath(); c.moveTo(0, hy + 14); c.quadraticCurveTo(-18, hy + 10, -26, hy + 18); c.quadraticCurveTo(-32, hy + 12, -30, hy + 6); c.quadraticCurveTo(-34, hy + 20, -20, hy + 24); c.quadraticCurveTo(-8, hy + 24, 0, hy + 20);
    c.quadraticCurveTo(8, hy + 24, 20, hy + 24); c.quadraticCurveTo(34, hy + 20, 30, hy + 6); c.quadraticCurveTo(32, hy + 12, 26, hy + 18); c.quadraticCurveTo(18, hy + 10, 0, hy + 14); c.closePath(); }, '#231b22', '#120d12', [0, 1], 1.4);
  c.restore();
}
// the arms, drawn after the board (resting hands lie on it). Poses are written for Chacha (the inward side = +x);
// Mamaji's are mirrored.
function playerArms(c, t, x, y, who, o) {
  const L = LOOKS[who], sk = S(L.skin, 0.22), lw = 2.4, bob = Math.sin(t * 2.2 + (who === 'mama' ? 1.3 : 0)) * 1.2, m = who === 'mama' ? -1 : 1, bw = L.w;
  const ch = Math.abs(Math.sin(t * 8)) * 6, wag = Math.sin(t * 7) * 4;
  const P = {
    rest: [[[-66, -10], [-58, 26]], [[66, -10], [58, 26]]],
    point: [[[-66, -10], [-58, 26]], [[76, -86], [80 + wag * 0.5, -126], 'finger']],
    flick: [[[-66, -10], [-58, 26]], [[74, -8], [104, 40]]],
    grab: [[[-66, -10], [-58, 26]], [[92, -16], [150, 50]]],
    cheer: [[[-74, -98], [-86, -146 - ch]], [[74, -98], [86, -146 - ch]]],
    cheeks: [[[-64, -64], [-44, -112]], [[64, -64], [44, -112]]],
    cross: [[[-46, -26], [26, -46]], [[46, -18], [-26, -36]]],
    chin: [[[-66, -10], [-58, 26]], [[50, -32], [16, -94]]],
    thumb: [[[-66, -10], [-58, 26]], [[72, -80], [72, -118], 'thumb']],
    shrug: [[[-80, -40], [-104, -64]], [[80, -40], [104, -64]]],
  }[o.pose || 'rest'];
  c.save(); c.translate(x, y + bob);
  const arm = (sd, el, hd, extra) => {
    const sh = [sd * 46 * bw, -64], E = [el[0] * m, el[1]], Hd = [hd[0] * m, hd[1]];
    cel(c, () => capsule(c, sh, E, 13, 11), L.top, S(L.top, 0.22), [-1, 1], lw);
    cel(c, () => capsule(c, E, Hd, 11, 10), who === 'mama' ? L.top : L.skin, who === 'mama' ? S(L.top, 0.22) : sk, [-1, 1], lw);
    if (extra === 'finger') cel(c, () => capsule(c, [Hd[0], Hd[1] - 4], [Hd[0], Hd[1] - 24], 4, 3.6), L.skin, sk, [0, 0], 2);
    if (extra === 'thumb') cel(c, () => capsule(c, [Hd[0], Hd[1] - 4], [Hd[0] + m, Hd[1] - 18], 4.4, 3.8), L.skin, sk, [0, 0], 2);
    cel(c, () => circ(c, Hd[0], Hd[1], 10), L.skin, sk, [-1, 1], lw);
  };
  // the outer arm, then the inward one (arm() mirrors the x of Mamaji's)
  arm(-m, ...P[0]); arm(m, ...P[1]);
  c.restore();
}

// ---------------------------------------------------------------- the terrace
const CX = 145, MX = 395, PY = 505;   // where the players sit (their bodies are hidden below the board's far edge)
function terrace(c, t, v, st) {
  // the sky: dusk → night
  const n = st.sky;
  c.fillStyle = lin(c, 0, v.y0, 0, 440, [[0, mixC('#3c3f7e', '#0e1430', n)], [0.55, mixC('#c66d7c', '#1c2450', n)], [1, mixC('#f4a95c', '#2c3460', n)]]);
  c.fillRect(v.x0, v.y0, v.x1 - v.x0, 460 - v.y0);
  stars(c, t, n * 0.9, 300, 30);
  // the city rooftops: buildings, black water tanks, a dish
  const B = [[-40, 300, 90], [40, 340, 70], [100, 280, 80], [170, 330, 60], [220, 300, 90], [300, 350, 70], [360, 270, 85], [440, 320, 70], [500, 290, 90], [570, 330, 60]];
  B.forEach(([bx, by, bw], i) => {
    c.fillStyle = mixC('#6a4f74', '#1a1c34', n); c.fillRect(bx, by, bw, 460 - by);
    const r = rng(i * 19 + 5);
    for (let yy = by + 14; yy < 420; yy += 24) for (let xx = bx + 10; xx < bx + bw - 12; xx += 20) { const on = r() > 0.45, lit = on ? st.power : 0;
      c.fillStyle = lit > 0 ? `rgba(255,214,120,${0.25 + 0.6 * lit})` : `rgba(20,20,40,0.35)`; c.fillRect(xx, yy, 9, 12); }
    if (i % 3 === 1) { c.fillStyle = '#16161c'; rr(c, bx + 12, by - 26, 30, 26, 6); c.fill(); c.fillRect(bx + 16, by - 30, 22, 5); }
    if (i % 4 === 2) { c.strokeStyle = '#9aa0aa'; c.lineWidth = 2; c.beginPath(); c.arc(bx + bw - 20, by - 10, 10, Math.PI * 0.8, Math.PI * 1.9); c.stroke(); }
  });
  // the parapet + floor
  cel(c, () => rr(c, -60, 420, W + 120, 40, 0), mixC('#d9c7a8', '#3a3a52', n * 0.6), '#b8a688', [0, 3], 2);
  c.fillStyle = 'rgba(0,0,0,0.08)'; for (let x = -40; x < W + 60; x += 46) c.fillRect(x, 424, 2, 34);
  c.fillStyle = mixC('#c99a74', '#4a3e52', n * 0.5); c.fillRect(v.x0, 460, v.x1 - v.x0, v.y1 - 460);
  c.strokeStyle = 'rgba(80,40,20,0.15)'; c.lineWidth = 1.5; for (let y = 480; y < 1100; y += 40) { c.beginPath(); c.moveTo(v.x0, y); c.lineTo(v.x1, y); c.stroke(); }
  // the clothes line (left) and a potted tulsi (right)
  c.strokeStyle = '#5a5a5a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-20, 352); c.quadraticCurveTo(60, 372, 120, 356); c.stroke();
  [[16, '#e57373'], [52, '#64b5f6'], [86, '#ffd54f']].forEach(([x, col]) => cel(c, () => rr(c, x, 362 + Math.sin(t * 1.5 + x) * 1.5, 22, 30, 2), col, S(col, 0.2), [0, 2], 1.4));
  cel(c, () => rr(c, 486, 380, 40, 44, 4), '#b45a2c', '#8a4020', [2, 0], 1.8);
  cel(c, () => { c.beginPath(); circ(c, 498, 372, 13); circ(c, 514, 368, 14); circ(c, 506, 354, 13); }, '#3f9a4a', '#2c7a38', [2, 2], 1.4);
  // the bulb on its wire
  c.strokeStyle = '#1c1c1c'; c.lineWidth = 2; c.beginPath(); c.moveTo(-40, 120); c.quadraticCurveTo(270, 190, 580, 110); c.stroke();
  c.beginPath(); c.moveTo(270, 158); c.lineTo(270, 176); c.stroke();
  cel(c, () => rr(c, 262, 174, 16, 12, 2), '#6a6a6a', '#4a4a4a', [0, 0], 1.4);
  circ(c, 270, 196, 14); c.fillStyle = st.bulb > 0 ? `rgba(255,${236 + 18 * st.bulb | 0},${170 + 40 * st.bulb | 0},1)` : '#d8d4c8'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = '#8a8270'; c.stroke();
  if (st.bulb > 0) { glow(c, 270, 196, 60, '#fff2c0', 0.9 * st.bulb); }
}
function mixC(a, b, k) {
  const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = h(a), B = h(b), kk = clamp(k);
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], kk)).toString(16).padStart(2, '0')).join('');
}

// ---------------------------------------------------------------- the timeline
function times(L) {
  const T = s3Times(L, LINES), { A, B } = T;
  const Wi = (id, i, f) => { const ws = L.words(id); return ws[i] ? A(id) + ws[i].t : A(id) + (B(id) - A(id)) * f; };
  T.Wi = Wi;
  T.carrom = Wi('f1', 2, 0.2) - 0.05; T.chacha = Wi('f1', 3, 0.3) - 0.05; T.mama = Wi('f1', 5, 0.55) - 0.05; T.note = Wi('f1', 6, 0.7) - 0.02;
  T.rule = Wi('hero', 3, 0.3) - 0.05; T.three = Wi('hero', 5, 0.45) - 0.05; T.sau = Wi('hero', 8, 0.75) - 0.05;
  T.pk = [Wi('act1', 2, 0.25), Wi('act1', 6, 0.75), Wi('act2', 3, 0.3)];
  T.need = Wi('act2', 5, 0.5) - 0.05; T.cut = Wi('act2', 9, 0.85) - 0.03; T.candle = Math.min(T.cut + 0.9, A('q') - 0.1);
  T.grab = Wi('q', 6, 0.45) - 0.05;
  // the twist: "पाँच सौ साल पहले" is where the warning turns into the stamp; "इसका गलत" brings the caption
  T.td = Wi('twist', 4, 0.2) - 0.3; T.miss = Wi('twist', 16, 0.78) - 0.1;
  T.root = A('ans1') + 0.1; T.bL = Wi('ans1', 5, 0.35) - 0.05; T.lL = Wi('ans1', 7, 0.55) - 0.05; T.sauL = Wi('ans1', 10, 0.75) - 0.05;
  T.bR = Wi('ans2', 1, 0.08) - 0.05; T.lR = Wi('ans2', 3, 0.2) - 0.05; T.dd = Wi('ans2', 6, 0.4) - 0.05; T.last = Wi('ans2', 9, 0.57) - 0.05; T.ff = Wi('ans2', 14, 0.86) - 0.05;
  T.s1 = Wi('ans3', 4, 0.2) - 0.05; T.s2 = Wi('ans3', 7, 0.4) - 0.05; T.s3 = Wi('ans3', 12, 0.6) - 0.05; T.jw = Wi('ans3', 13, 0.7) - 0.05;
  return T;
}
function state(t, T) {
  const { A } = T, o = { ch: { pose: 'rest', expr: 'smile', look: 1 }, ma: { pose: 'rest', expr: 'smile', look: -1 } };
  const set = (w, pose, expr, look) => { o[w].pose = pose; o[w].expr = expr; if (look != null) o[w].look = look; };
  if (t >= T.chacha && t < T.mama) set('ch', 'point', 'smug', 0);
  if (t >= T.mama && t < A('hero')) { set('ma', 'cross', 'stern', 0); set('ch', 'rest', 'stern', 1); }
  if (t >= A('hero') && t < A('listen')) { set('ch', 'rest', 'stern', 1); set('ma', 'rest', 'stern', -1); if (t >= T.three) set('ch', 'point', 'stern', 1); }
  if (t >= A('listen') && t < A('act1')) { set('ch', 'rest', 'look', 1); set('ma', 'rest', 'look', -1); }
  // the three boards
  const [p1, p2, p3] = T.pk;
  if (t >= p1 - 0.8 && t < p1) set('ch', 'flick', 'stern', 1);
  if (t >= p1 && t < p2 - 0.8) { set('ch', 'cheer', 'grin'); set('ma', 'rest', 'sad', -1); }
  if (t >= p2 - 0.8 && t < p2) { set('ma', 'flick', 'stern', -1); set('ch', 'rest', 'look', 1); }
  if (t >= p2 && t < p3 - 0.8) { set('ma', 'cheer', 'grin'); set('ch', 'cross', 'stern', 1); }
  if (t >= p3 - 0.8 && t < p3) { set('ch', 'flick', 'stern', 1); set('ma', 'rest', 'look', -1); }
  if (t >= p3 && t < T.cut) { set('ch', 'point', 'smug', 1); set('ma', 'cheeks', 'shock'); }
  if (t >= T.cut && t < T.grab) { set('ch', 'cheeks', 'shock', 0); set('ma', 'cheeks', 'shock', 0); }
  if (t >= T.grab && t < A('opts')) { set('ch', 'grab', 'stern', 1); set('ma', 'grab', 'stern', -1); o.grab = 1; }
  if (t >= A('opts') && t < A('twist')) { set('ch', 'chin', 'think', 1); set('ma', 'chin', 'think', -1); }
  if (t >= T.td && t < A('cmt')) { set('ch', 'cheeks', 'shock', 0); set('ma', 'cheeks', 'shock', 0); }
  if (t >= A('cmt') && t < A('ans1')) { set('ch', 'chin', 'think', 1); set('ma', 'chin', 'think', -1); }
  if (t >= A('ans1')) { set('ch', 'rest', 'look', 0); set('ma', 'rest', 'look', 0); }
  if (t >= T.lL && t < A('ans2')) set('ch', 'point', 'smug', 0);
  if (t >= T.lR && t < A('ans3')) set('ma', 'point', 'smug', 0);
  if (t >= T.jw) { set('ch', 'cheer', 'grin'); set('ma', 'shrug', 'sad', -1); }
  if (t >= A('win') - 0.1) { set('ch', 'thumb', 'grin'); set('ma', 'thumb', 'grin'); }
  if (t >= A('outro') - 0.1) { set('ch', 'flick', 'smile', 1); set('ma', 'rest', 'smile', -1); }
  // light: the bulb is off from the cut to the answer; the candle burns from its lighting to the end
  const off = seg(t, T.cut, T.cut + 0.08) * (1 - seg(t, T.jw, T.jw + 0.25));
  const flk = t >= T.cut - 0.25 && t < T.cut ? (Math.sin(t * 90) > 0 ? 1 : 0.2) : 1;
  o.power = (1 - off) * flk;
  o.bulb = o.power;
  o.candle = seg(t, T.candle, T.candle + 0.25);
  o.sky = Math.max(seg(t, A('act2'), T.cut + 2.0) * 0.85, seg(t, A('outro') - 0.2, A('outro') + 0.7));
  o.night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  o.dim = seg(t, A('ans1') - 0.1, A('ans1') + 0.3) * (1 - seg(t, T.jw - 0.2, T.jw + 0.1));
  // the score
  o.cs = String((t >= p1 ? 1 : 0) + (t >= p3 ? 1 : 0)); o.ms = String(t >= p2 ? 1 : 0);
  o.cchg = t - (t >= p3 ? p3 : t >= p1 ? p1 : 0); o.mchg = t - (t >= p2 ? p2 : 0);
  return o;
}
const WIDE = { x: 270, y: 480, z: 1 }, CHC = { x: 160, y: 400, z: 1.7 }, MAC = { x: 380, y: 400, z: 1.7 }, NOTEC = { x: 355, y: 640, z: 1.55 },
  WIDE2 = { x: 270, y: 500, z: 1.04 }, BRD = { x: 270, y: 528, z: 1.05 }, DIVE = { x: 270, y: 540, z: 1.12 }, ANSC = { x: 270, y: 560, z: 1.08 };
function camAt(t, T) {
  const { A } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  let cm;
  if (t < T.chacha - 0.2) cm = WIDE;
  else if (t < T.mama - 0.2) cm = mixCam(WIDE, CHC, k(T.chacha - 0.2, T.chacha + 0.35));
  else if (t < T.note - 0.25) cm = mixCam(CHC, MAC, k(T.mama - 0.2, T.mama + 0.35));
  else if (t < A('hero') - 0.1) cm = mixCam(MAC, NOTEC, k(T.note - 0.25, T.note + 0.15));
  else if (t < A('listen') - 0.1) cm = mixCam(NOTEC, WIDE2, k(A('hero') - 0.1, A('hero') + 0.6));
  else if (t < A('q') - 0.1) cm = mixCam(WIDE2, BRD, k(A('listen') - 0.1, A('listen') + 0.6));
  else if (t < T.td) cm = mixCam(BRD, WIDE, k(A('q') - 0.1, A('q') + 0.6));
  else if (t < A('cmt') - 0.1) cm = mixCam(WIDE, DIVE, k(T.td, T.td + 0.5));
  else if (t < T.jw - 0.1) cm = mixCam(DIVE, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else if (t < A('outro') - 0.1) cm = mixCam(WIDE, ANSC, k(T.jw - 0.1, T.jw + 0.5));
  else cm = mixCam(ANSC, WIDE, k(A('outro') - 0.1, A('outro') + 1.1));
  // the power cut jolts the camera
  const sh = seg(t, T.cut, T.cut + 0.05) * (1 - seg(t, T.cut + 0.05, T.cut + 0.5));
  if (sh > 0) cm = { ...cm, x: cm.x + Math.sin(t * 70) * 6 * sh, y: cm.y + Math.cos(t * 63) * 5 * sh };
  return breathe(cm, t);
}

// ---------------------------------------------------------------- the answer: a little decision tree (screen space)
function treeCard(c, t, T) {
  const { A } = T, out = 1 - seg(t, T.jw - 0.2, T.jw + 0.05);
  if (t < T.root - 0.1 || out <= 0) return;
  const k = (a) => seg(t, a - 0.05, a + 0.25) * out;
  tag(c, 270, 292, 'SCORE 2 – 1', k(T.root), { kind: 'tape', size: 24 });
  const br = (x2, a) => { const p = ease.out(seg(t, a - 0.05, a + 0.35)) * out; if (p <= 0) return;
    c.save(); c.globalAlpha *= clamp(p * 3); c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(270, 318); c.lineTo(lerp(270, x2, p), lerp(318, 400, p)); c.stroke(); c.restore();
    tag(c, (270 + x2) / 2 + (x2 < 270 ? -26 : 26), 352, '50%', k(a + 0.15), { kind: 'white', size: 18 }); };
  br(150, T.bL); br(390, T.bR);
  tag(c, 150, 432, T.sauL <= t ? ['CHACHA JEETE', '= ₹100'] : ['CHACHA JEETE'], k(T.lL), { kind: 'green', size: 20 });
  tag(c, 390, 432, t >= T.dd ? ['MAMA JEETE', '= 2 – 2'] : ['MAMA JEETE'], k(T.lR), { kind: 'paper', size: 20 });
  { const p = ease.out(seg(t, T.last - 0.05, T.last + 0.3)) * out; if (p > 0) { c.save(); c.globalAlpha *= clamp(p * 3); c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.beginPath(); c.moveTo(390, 474); c.lineTo(390, lerp(474, 520, p)); c.stroke(); c.restore(); } }
  tag(c, 390, 560, t >= T.ff ? ['AAKHRI BOARD', '= ₹50 · ₹50'] : ['AAKHRI BOARD', 'BARABARI KA'], k(T.last), { kind: 'tape', size: 20 });
  const sum = ['½ × ₹100 = ₹50']; if (t >= T.s2) sum.push('+ ½ × ₹50 = ₹25'); if (t >= T.s3) sum.push('= ₹75 CHACHA KE');
  tag(c, 270, 690, sum, k(T.s1), { kind: 'white', size: 22 });
}
// the twist: a generic Renaissance scholar with an account book (no likeness)
function scholar(c, t, k) {
  if (k <= 0) return; c.save(); c.translate(270, 560); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 2);
  glow(c, 0, -20, 170, GOLD, 0.3);
  const ink = '#1c2a4d';
  c.fillStyle = ink; c.beginPath(); c.moveTo(-78, 90); c.lineTo(-56, -20); c.quadraticCurveTo(0, -46, 56, -20); c.lineTo(78, 90); c.closePath(); c.fill();
  circ(c, 0, -74, 34); c.fill();
  c.beginPath(); c.ellipse(-4, -104, 44, 14, -0.12, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(0, -112, 26, 12, 0, 0, Math.PI * 2); c.fill();
  // the open ledger
  c.save(); c.translate(0, 10); c.rotate(-0.06);
  for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(0, -4); c.lineTo(sd * 62, -12); c.lineTo(sd * 60, 34); c.lineTo(0, 40); c.closePath(); c.fillStyle = '#f1e5c8'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#8a7a5a'; c.stroke(); }
  c.strokeStyle = 'rgba(28,42,77,0.55)'; c.lineWidth = 1.6; for (let i = 0; i < 4; i++) for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 8, 4 + i * 8); c.lineTo(sd * (48 - i * 4), i * 8); c.stroke(); }
  c.font = `900 16px ${EN}`; c.fillStyle = '#c62828'; c.textAlign = 'center'; c.fillText('?', 34, 26); c.restore();
  // the quill
  c.strokeStyle = '#f1e5c8'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, -10); c.quadraticCurveTo(84, -50, 96, -80); c.stroke();
  c.restore();
}

// ---------------------------------------------------------------- the one scene
function world(c, t, cm, T, st) {
  const v = view(cm);
  terrace(c, t, v, st);
  playerBody(c, t, CX, PY, 'chacha', st.ch);
  playerBody(c, t, MX, PY, 'mama', st.ma);
  board(c, t, T, st);
  playerArms(c, t, CX, PY, 'chacha', st.ch);
  playerArms(c, t, MX, PY, 'mama', st.ma);
  // the bulb's pool of light on the board
  if (st.bulb > 0) { c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = `rgba(255,224,150,${0.12 * st.bulb})`; ell(c, 270, 640, 300, 200); c.fill(); c.restore(); }
}
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T);
  inWorld(c, cm, () => world(c, t, cm, T, st));
  // light: dusk; the blackout (only the eyes); the candlelight; the night with the bulb back on
  const off = 1 - st.power;
  tint(c, '#11173a', off * (0.86 - 0.34 * st.candle));
  if (off > 0 && st.candle > 0) { const [x, y] = toS(cm, CANDLE[0], CANDLE[1] - 40); glow(c, x, y, 330 * cm.z, '#ffb85a', 0.42 * st.candle * off * flick(t)); }
  if (off > 0.5 && st.candle < 0.6) {
    // the blackout gag: just the eyes, blinking, looking around
    for (const [px, d] of [[CX, 1], [MX, -1]]) for (const sd of [-1, 1]) { const [x, y] = toS(cm, px + sd * 16, PY - 139); const bl = ((t * 1.3 + px) % 2) < 0.1;
      if (bl) continue; c.save(); c.globalAlpha = (1 - st.candle); ell(c, x, y, 8 * cm.z, 9 * cm.z); c.fillStyle = '#ffffff'; c.fill(); circ(c, x + Math.sin(t * 4 + d) * 3 * cm.z, y + 1, 4 * cm.z); c.fillStyle = '#111111'; c.fill(); c.restore(); }
  }
  if (st.night > 0) { tint(c, '#2a3a80', 0.42 * st.night); const [x, y] = toS(cm, 270, 196); glow(c, x, y, 240 * cm.z, '#ffe6a8', 0.4 * st.night); }
  if (st.dim > 0) { c.fillStyle = `rgba(10,16,36,${0.5 * st.dim})`; c.fillRect(0, 0, W, H); }
  flash(c, t, A('listen') - 0.05, 0.3); flash(c, t, T.candle, 0.25); flash(c, t, T.jw, 0.35);
  const ats = (x, y) => toS(cm, x, y), hk = hudK(t, T) * (1 - seg(t, T.jw + 0.6, T.jw + 1.0));
  // HUD: the score
  flipC(c, 150, 205, 'CHACHA', st.cs, hk, { chg: st.cchg });
  flipC(c, 390, 205, 'MAMA', st.ms, hk, { chg: st.mchg });
  tag(c, W / 2, 884, 'PEHLE 3 BOARD = ₹100', hk * KK(t, A('listen'), T.need), { kind: 'white', size: 16 });
  // the honest clue: the wins each still needs
  tag(c, W / 2, 878, ['CHACHA KO CHAHIYE: 1 AUR', 'MAMA KO CHAHIYE: 2 AUR'], KK(t, T.need, A('twist')), { kind: 'white', size: 18 });
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  topTag(c, ['CHHAT PAR', 'CARROM!'], KK(t, T.carrom, T.note), { kind: 'tape', size: 28 });
  { const [x, y] = ats(CX, PY - 212); tag(c, x, y, 'CHACHA', KK(t, T.chacha, A('hero')), { kind: 'white', size: 22 }); }
  { const [x, y] = ats(MX, PY - 212); tag(c, x, y, 'MAMAJI', KK(t, T.mama, A('hero')), { kind: 'white', size: 22 }); }
  topTag(c, '₹100 KI SHART!', KK(t, T.note, A('hero')), { kind: 'red', size: 30 });
  topTag(c, ['PEHLE 3 BOARD', '= PURE ₹100'], KK(t, A('hero'), A('listen')), { kind: 'tape', size: 28 });
  topTag(c, 'GAUR SE SUNO!', KK(t, A('listen'), A('act1')), { kind: 'white' });
  topTag(c, 'BOARD 1: CHACHA!', KK(t, T.pk[0], T.pk[1] - 0.1), { kind: 'tape', size: 28 });
  topTag(c, 'BOARD 2: MAMAJI!', KK(t, T.pk[1], T.pk[2] - 0.1), { kind: 'tape', size: 28 });
  topTag(c, 'BOARD 3: CHACHA!', KK(t, T.pk[2], T.cut), { kind: 'tape', size: 28 });
  topTag(c, 'BIJLI GUL!', KK(t, T.cut, A('q')), { kind: 'red', size: 34 });
  for (const [i, px] of [[0, CX], [1, MX], [2, CX]]) { const [x, y] = ats(px + (px < 270 ? -78 : 78), PY - 150); floatTag(c, t, x, y, '+1', T.pk[i], { size: 24 }); }
  // the question + options
  topTag(c, ['₹100 KA', 'SAHI BATWARA?'], KK(t, A('q'), A('twist')), { kind: 'tape', size: 26 });
  s3Overlay(c, t, T, { opts: ['A) ₹67 – 33', 'B) ₹50 – 50', 'C) ₹75 – 25', 'D) ₹100 – 0'], winner: WINNER, optY: [620, 690], optSize: 23,
    twistArt: scholar, missTag: 'FATHER OF ACCOUNTING BHI PHANSE!' });
  // the answer
  topTag(c, 'AGLA BOARD KHELTE TOH?', KK(t, A('ans1'), A('ans2')), { kind: 'green', size: 24 });
  topTag(c, 'YA PHIR…', KK(t, A('ans2'), A('ans3')), { kind: 'green', size: 26 });
  topTag(c, 'CHACHA KA HAQ', KK(t, A('ans3'), T.jw), { kind: 'green', size: 28 });
  treeCard(c, t, T);
  answerTag(c, t, T, ['ANSWER:', 'C) ₹75 – 25'], T.jw, 828);
  tag(c, W / 2, 906, 'PASCAL & FERMAT, 1654', seg(t, T.jw + 0.4, T.jw + 0.65) * (1 - seg(t, A('win') - 0.2, A('win'))), { kind: 'white', size: 17 });
  confetti(c, t, T.jw);
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-28-carrom', bg: '#3c3f7e', cover: 27.9,   // the cover: the question + all four options on the board
  ambience: tl => [{ type: 'city', from: 0, to: tl.total, gain: 0.07 }, { type: 'night', from: 0, to: tl.total, gain: 0.14 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES, oneTake: TAKE,
    sfx: [
      ...s3Sfx(K, TS),
      [s => TS(s).chacha, 'pop', { f: 620, gain: 0.2 }], [s => TS(s).mama, 'pop', { f: 520, gain: 0.2 }],
      [s => TS(s).note - 0.02, 'slap', { gain: 0.5 }],
      [s => TS(s).three, 'pop', { f: 700, gain: 0.2 }],
      // the three boards: the flick, the clack, the pocket
      ...[0, 1, 2].flatMap(i => [[s => TS(s).pk[i] - 0.42, 'tap', { f: 2600, gain: 0.5 }], [s => TS(s).pk[i] - 0.02, 'knock', { f: 210, gain: 0.35 }], [s => TS(s).pk[i] + 0.05, 'pop', { f: 760, gain: 0.18 }]]),
      // the power cut, then the match and the candle
      [s => TS(s).cut - 0.25, 'glitch', { gain: 0.4 }], [s => TS(s).cut, 'thud', { gain: 0.45 }],
      [s => TS(s).candle - 0.3, 'scrape', { dur: 0.25, gain: 0.3 }], [s => TS(s).candle, 'whoosh', { dur: 0.3, gain: 0.15 }],
      [s => TS(s).grab, 'swish', { gain: 0.3 }], [s => TS(s).grab + 0.25, 'paper', { n: 8, gain: 0.25 }],
      // the answer tree
      ...['root', 'bL', 'lL', 'bR', 'lR', 'last', 's1', 's2', 's3'].map((id, i) => [s => TS(s)[id], 'pop', { f: 480 + i * 30, gain: 0.22 }]),
      // the bulb back on + the note torn 3:1
      [s => TS(s).jw, 'tick', { n: 1, gain: 0.5 }], [s => TS(s).jw + 0.05, 'paper', { n: 10, gain: 0.4 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
