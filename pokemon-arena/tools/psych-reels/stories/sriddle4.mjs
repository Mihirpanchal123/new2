// दो रस्सियाँ (ठीक 45 मिनट): riddle #04 of "एक मौका", in the user's reference format (Downloads/example2.mp4; memory reference-riddle-reel).
// A locked room, no clock: two ropes that each burn for exactly 1 hour but unevenly, and a matchbox. Pull the lever at
// exactly 45 minutes. Trap: fold a rope in half (the thin half burns in 12 minutes). Answer: rope A both ends + rope B one
// end together; when A is done (30) light B's other end (+15) = 45.
// Shared pieces: ../riddlekit.mjs. Make it:  node make.mjs --reel=riddle4
import { W, H, clamp, lerp, seg, ease, E, rng, rgba, lin, rad, rr, ell, circ, poly, title, person, cel, S, INK, CORAL, AMBER, TEAL, glow, prepLines, W_ } from '../paw.mjs';
import { vhs, flashRed, flashCol } from '../riddle.mjs';
import { tag, topTag, flipC, redStamp, confetti, mascots, cat, owl, classBg, chalk, logicTitle, rewindFx, rewindTag, GATE_LINES, HOLD_LINE, gateScenes, outroBits, makeDraw, commonSfx, LS,
  RIDDLE_BASE, shotBase, NAV, GOLD, RED, GRN, PAPER, EN, two } from '../riddlekit.mjs';

// ---------------------------------------------------------------- the script (casual "तुम" host, like the reference)
const LINES = [
  { id: 'hook', text: 'एक बंद कमरे में, ना घड़ी है, ना फ़ोन… बस दो रस्सियाँ और एक माचिस।', gap: 0.15 },
  { id: 'rule1', text: 'दरवाज़ा तभी खुलेगा, जब लीवर ठीक 45 मिनट पर खींचोगे।', gap: 0.15 },
  { id: 'rule2', text: 'हर रस्सी पूरी जलने में ठीक 1 घंटा लेती है।', gap: 0.15 },
  { id: 'rule3', text: 'पर रस्सी बराबर नहीं जलती— कहीं तेज़, कहीं धीमी। तो आधी रस्सी का मतलब आधा घंटा नहीं।', gap: 0.15 },
  { id: 'q', text: 'तो सवाल ये है, इन दो रस्सियों से ठीक 45 मिनट कैसे नापोगे?', gap: 0.15 },
  { id: 'most', text: 'ध्यान से सोचना, ज़्यादातर लोग रस्सी को बीच से मोड़कर निशान लगाते हैं।', gap: 0.15 },
  { id: 'wrong', text: 'पर वो हिस्सा तेज़ जला, और आधी रस्सी 12 मिनट में ख़त्म। लीवर बहुत जल्दी खिंच गया।', gap: 0.15 },
  ...GATE_LINES(),
  { id: 'sol1', text: 'अब देखते हैं। रस्सी को दोनों सिरों से जलाओ, तो वो ठीक 30 मिनट में ख़त्म होती है।', gap: 0.15 },
  { id: 'sol2', text: 'क्योंकि दो लपटें मिलकर, एक घंटे का काम आधे में करती हैं, चाहे कहीं भी मिलें।', gap: 0.15 },
  { id: 'st1', text: 'पहली रस्सी दोनों सिरों से, और दूसरी सिर्फ़ एक सिरे से, एक साथ जलाओ।', gap: 0.15 },
  { id: 'st2', text: 'पहली ख़त्म, यानी 30 मिनट। उसी पल दूसरी का दूसरा सिरा भी जला दो।', gap: 0.15 },
  { id: 'st3', text: 'बची हुई आधे घंटे की रस्सी, दोनों सिरों से 15 मिनट में ख़त्म। 30 और 15, पूरे 45!', gap: 0.15 },
  HOLD_LINE(),
  { id: 'recap', text: 'यानी मोड़ना नहीं, दोनों सिरों से जलाना था। लीवर खींचा— और दरवाज़ा खुल गया!', gap: 0.15 },
  { id: 'outro', text: 'तो क्या तुम भी रस्सी मोड़ने वाले थे? कमेंट्स में बताओ, और देखो कल किसका नाम आता है।', gap: 0.3 },
];
const K = prepLines(LINES);
const RW0 = 1.0, RW1 = 1.75;   // the end-state hook until 1.0 s, then REWIND

// ---------------------------------------------------------------- the room (front view, bright flat, lamp-lit)
const ROPES = { A: { x0: 120, x1: 350, y: 600, col: '#2a9d8f', colS: '#1d7066' }, B: { x0: 120, x1: 350, y: 572, col: '#e6a723', colS: '#b07a10' } };
// rope thickness along it: thin around u≈0.25 (burns fast), a knot around u≈0.72 (burns slow)
const thick = u => 7.5 * (0.85 + 0.12 * Math.sin(u * 23) - (u > 0.15 && u < 0.36 ? 0.32 : 0) + (u > 0.66 && u < 0.79 ? 0.75 * Math.sin((u - 0.66) / 0.13 * Math.PI) : 0));
function flame(c, t, x, y, s = 1) {
  glow(c, x, y - 10 * s, 46 * s, '#ffb347', 0.65);
  const f = 1 + 0.16 * Math.sin(t * 27 + x), w = Math.sin(t * 19 + x) * 2;
  c.save(); c.translate(x, y); c.scale(s, s * f);
  c.beginPath(); c.moveTo(w, -28); c.quadraticCurveTo(14, -8, 10, 2); c.quadraticCurveTo(0, 11, -10, 2); c.quadraticCurveTo(-14, -8, w, -28); c.fillStyle = '#ff7a1a'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.moveTo(w * 0.6, -16); c.quadraticCurveTo(7, -4, 5, 2); c.quadraticCurveTo(0, 7, -5, 2); c.quadraticCurveTo(-7, -4, w * 0.6, -16); c.fillStyle = '#ffe066'; c.fill();
  c.restore();
}
// a rope whose unburnt part is [lo, hi] (u 0..1); o.fl / o.fr = flames at lo / hi; o.mark = a red chalk mark at u
function rope(c, t, R, lo = 0, hi = 1, o = {}) {
  const X = u => lerp(R.x0, R.x1, u);
  c.lineCap = 'round'; c.strokeStyle = '#3d3936'; c.lineWidth = 3.2;
  if (lo > 0.001) { c.beginPath(); c.moveTo(X(0), R.y + 3); c.lineTo(X(Math.min(lo, hi)), R.y + 3); c.stroke(); }
  if (hi < 0.999) { c.beginPath(); c.moveTo(X(Math.max(hi, lo)), R.y + 3); c.lineTo(X(1), R.y + 3); c.stroke(); }
  if (hi > lo + 0.002) {
    const path = () => { c.beginPath(); for (let i = 0; i <= 48; i++) { const u = lerp(lo, hi, i / 48); c.lineTo(X(u), R.y - thick(u)); } for (let i = 48; i >= 0; i--) { const u = lerp(lo, hi, i / 48); c.lineTo(X(u), R.y + thick(u)); } c.closePath(); };
    path(); c.fillStyle = R.col; c.fill();
    c.save(); path(); c.clip(); c.strokeStyle = R.colS; c.lineWidth = 2.6; for (let x = X(lo) - 24; x < X(hi) + 24; x += 9) { c.beginPath(); c.moveTo(x, R.y - 18); c.lineTo(x + 10, R.y + 18); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,0.22)'; c.fillRect(X(lo), R.y - 9, X(hi) - X(lo), 3); c.restore();
    path(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  }
  if (o.mark != null && o.markK > 0) { const x = X(o.mark); c.save(); c.globalAlpha *= clamp(o.markK * 2); c.strokeStyle = '#e53935'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, R.y - 22); c.lineTo(x, R.y + 16); c.stroke(); c.restore(); }
  if (o.fl) flame(c, t, X(lo), R.y - 2, o.fs || 1);
  if (o.fr) flame(c, t, X(hi), R.y - 2, o.fs || 1);
}
// burning from the left end unevenly: f 0..1 of the hour -> u. Fast through the thin part (half the rope in 12 of 60 minutes), slow at the knot.
const burnL = f => f < 0.2 ? f / 0.2 * 0.5 : 0.5 + (f - 0.2) / 0.8 * 0.5;
// o: door 0..1 (open), lever 0..1 (pulled), alarm 0..1, ropes {A:[lo,hi,fl,fr,mark,markK], B:[...]}, people (false = empty), expr
function room(c, t, o = {}) {
  // stone wall
  c.fillStyle = '#b39b80'; c.fillRect(0, 0, W, 650);
  for (let r = 0; r < 14; r++) for (let q = 0; q < 7; q++) { const rr2 = rng(r * 31 + q * 7)(), x = q * 84 - (r % 2) * 42, y = r * 48;
    rr(c, x + 2, y + 2, 80, 44, 6); c.fillStyle = mix3(rr2); c.fill(); c.lineWidth = 1.4; c.strokeStyle = 'rgba(60,40,30,0.35)'; c.stroke(); }
  // lamp glow
  glow(c, 230, 330, 330, '#ffe2a8', 0.35);
  cel(c, () => rr(c, 214, 296, 32, 18, 4), '#6a4a30', '#4a3220', [2, 0], 1.8); circ(c, 230, 322, 11); c.fillStyle = '#fff3c4'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke();
  // floor
  c.fillStyle = '#80553a'; c.fillRect(0, 650, W, H - 650); c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 2; for (let y = 684; y < H; y += 38) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.fillStyle = '#6a4630'; c.fillRect(0, 644, W, 10);
  // the door (right): iron, or open with light pouring in
  const dk = clamp(o.door || 0), dx0 = 396, dy0 = 360, dw = 118, dh = 290;
  cel(c, () => rr(c, dx0 - 10, dy0 - 10, dw + 20, dh + 14, 4), '#5a4a3c', '#463a2e', [3, 0], 2.4);
  if (dk > 0) {
    c.fillStyle = lin(c, dx0, dy0, dx0, dy0 + dh, [[0, '#fff6d8'], [1, '#ffe2a0']]); c.fillRect(dx0, dy0, dw, dh);
    c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = dk; c.fillStyle = lin(c, dx0, 0, dx0 - 300, 0, [[0, 'rgba(255,240,190,0.55)'], [1, 'rgba(255,240,190,0)']]); poly(c, [[dx0, dy0], [dx0, dy0 + dh], [dx0 - 320, 700], [dx0 - 260, dy0 + 40]]); c.fill(); c.restore();
  }
  const pw = dw * (1 - 0.82 * ease.out(dk));   // the panel swings open (hinge on the right)
  cel(c, () => rr(c, dx0 + dw - pw, dy0, pw, dh, 3), '#5d6a78', '#46515d', [4, 0], 2.4);
  c.fillStyle = '#3a434d'; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const x = dx0 + dw - pw + pw * (0.2 + j * 0.6); circ(c, x, dy0 + 30 + i * 76, 3.5); c.fill(); }
  if (dk < 0.3) { cel(c, () => rr(c, dx0 + 10, dy0 + 140, 14, 30, 4), '#2f363d', '#22282e', [1, 0], 1.6); }
  // alarm light over the door
  const al = o.alarm || 0; circ(c, dx0 + dw / 2, dy0 - 26, 11); c.fillStyle = al > 0 ? `rgba(255,${80 - 60 * al | 0},60,1)` : '#7a3030'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke();
  if (al > 0) glow(c, dx0 + dw / 2, dy0 - 26, 120, '#ff4040', 0.6 * al * (0.6 + 0.4 * Math.sin(t * 14)));
  // the "45:00" plaque and the lever
  c.save(); rr(c, 318, 388, 66, 30, 5); c.fillStyle = PAPER; c.fill(); c.lineWidth = 1.8; c.strokeStyle = INK; c.stroke(); c.font = `900 18px ${EN}`; c.fillStyle = '#c62828'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('45:00', 351, 404); c.restore();
  cel(c, () => rr(c, 338, 432, 26, 74, 5), '#7a828c', '#5a626c', [2, 0], 2);
  const la = lerp(-2.3, -0.75, ease.inOut(clamp(o.lever || 0))), lx = 351 + Math.cos(la) * 56, ly = 470 + Math.sin(la) * 56;
  c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 9; c.beginPath(); c.moveTo(351, 470); c.lineTo(lx, ly); c.stroke(); c.strokeStyle = '#b8bec6'; c.lineWidth = 5.5; c.stroke();
  circ(c, lx, ly, 9); c.fillStyle = '#d63a3a'; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); circ(c, 351, 470, 5); c.fillStyle = INK; c.fill();
  // the table, the ropes, the matchbox
  cel(c, () => rr(c, 96, 616, 290, 18, 4), '#a0683c', '#7a4e2c', [0, 4], 2.4);
  for (const x of [112, 354]) cel(c, () => rr(c, x, 632, 16, 76, 3), '#8a5a34', '#6a4426', [2, 0], 2);
  const rp = o.ropes || {};
  for (const id of ['B', 'A']) { const [lo, hi, fl, fr, mark, markK] = rp[id] || [0, 1]; rope(c, t, ROPES[id], lo, hi, { fl, fr, mark, markK }); }
  cel(c, () => rr(c, 356, 596, 30, 18, 3), '#c62828', '#962020', [2, 0], 1.6); c.fillStyle = '#ffe9c0'; c.fillRect(361, 601, 20, 8);
  // Aarav, standing at the left of the table
  if (o.people !== false) person(c, { x: 64, y: 706, h: 236, t, flip: 1, pose: o.pose || { armF: [0.25, 0.2] }, face: { expr: o.expr || 'neutral', look: o.look || [1, 0.2] } });
}
function mix3(r) { const a = [[0xb8, 0xa0, 0x86], [0xa8, 0x90, 0x76], [0xc2, 0xab, 0x90]][Math.floor(r * 3)]; return `rgb(${a[0]},${a[1]},${a[2]})`; }
const emptyRoom = (c, t) => room(c, t, { people: false });
const ENDROOM = { door: 1, lever: 1, ropes: { A: [0.6, 0.6], B: [0.75, 0.75] }, expr: 'happy' };

// ---------------------------------------------------------------- scenes
// hook … wrong: the room with its labels
function sBoard(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id);
  const end = t < RW0;
  // rope states
  let ropes = { A: [0, 1], B: [0, 1] }, lever = 0, alarm = 0, expr = 'neutral', pose;
  const r3a = A('rule3') + 0.3, r3b = Bn('rule3') - 0.2;
  if (t >= r3a && t < A('q') - 0.1) { const f = seg(t, r3a, r3b) * 0.72, u = f < 0.3 ? f / 0.3 * 0.45 : 0.45 + (f - 0.3) / 0.42 * 0.33; ropes.B = [u, 1, true, false]; }
  const mk = W_(L, 'most', 'निशान', 3.2), lit = Bn('most') - 0.35;
  if (t >= A('most') - 0.1) { ropes.A = [0, 1, t > lit, false, 0.5, seg(t, mk - 0.2, mk + 0.2)]; pose = t < mk + 0.4 ? { armF: [1.1, 0.4], lean: 0.08 } : undefined; }
  const w12 = W_(L, 'wrong', '12', 2.2), pull = W_(L, 'wrong', 'खिंच', 4.1);
  if (t >= A('wrong') - 0.1) { const f = seg(t, A('wrong') - 0.1, w12 + 0.1) * 0.2; ropes.A = [burnL(f), 1, t < w12 + 0.6, false, 0.5, 1]; lever = E(t, pull - 0.25, pull + 0.1); alarm = seg(t, pull + 0.05, pull + 0.2); expr = t > pull ? 'surprised' : 'neutral'; }
  if (end) { room(c, t, ENDROOM); topTag(c, ['OPEN AT', 'EXACTLY 45!'], 1, { kind: 'red' }); flipC(c, W / 2, 222, 'MIN', '45', 1); mascots(c, t, 'happy'); return; }
  room(c, t, { ropes, lever, alarm, expr, pose });
  if (rewindFx(c, t, RW0, RW1)) { mascots(c, t, 'shock'); return; }
  const k = id => seg(t, A(id) - 0.1, A(id) + 0.2) * (1 - seg(t, Bn(id) + 0.05, Bn(id) + 0.2));
  topTag(c, ['NO CLOCK', '2 ROPES · 1 MATCHBOX'], seg(t, RW1, RW1 + 0.3) * (1 - seg(t, Bn('hook') + 0.05, Bn('hook') + 0.2)));
  topTag(c, ['PULL AT', 'EXACTLY 45 MIN'], k('rule1'), { kind: 'tape' });
  topTag(c, ['EACH ROPE', '= 1 HOUR'], k('rule2'));
  topTag(c, ['BURNS', 'UNEVENLY'], k('rule3'));
  topTag(c, ['45 MIN WITH 2 ROPES?', 'HOW?'], k('q'), { kind: 'tape', cols: [NAV, RED], size: 23 });
  topTag(c, '“FOLD IT IN HALF”', seg(t, A('most') - 0.1, A('most') + 0.2) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.25)));
  // FAST / SLOW chips over rope B while it demonstrates
  const dk = k('rule3'); if (dk > 0) { tag(c, lerp(ROPES.B.x0, ROPES.B.x1, 0.25), 524, 'FAST', dk * seg(t, r3a, r3a + 0.3), { kind: 'red', size: 15 }); tag(c, lerp(ROPES.B.x0, ROPES.B.x1, 0.72), 524, 'SLOW', dk * seg(t, r3a + 1.2, r3a + 1.5), { kind: 'green', size: 15 }); }
  // the "1 hour" demo label
  const hk = k('rule2'); if (hk > 0) tag(c, 235, 660, '1 ROPE = 60 MIN', hk, { kind: 'white', size: 20 });
  // the flip counter: the target (45) → "??" → the clock of the fold attempt (00 → 12, red)
  if (t >= A('rule1') - 0.05) {
    let s = '45', col, chg;
    if (t >= A('q') - 0.1 && t < A('wrong') - 0.1) { s = '??'; chg = t - (A('q') - 0.1); }
    if (t >= A('wrong') - 0.1) { const m = 12 * seg(t, A('wrong') - 0.1, w12 + 0.1); s = two(m); col = m > 11.99 ? '#ff6b6b' : undefined; }
    flipC(c, W / 2, 222, 'MIN', s, seg(t, A('rule1') - 0.05, A('rule1') + 0.25), { col, chg });
  }
  // the question marks
  const qk = seg(t, A('q'), A('q') + 0.3) * (1 - seg(t, A('most') - 0.1, A('most') + 0.1));
  if (qk > 0) [[150, 380], [270, 330], [390, 300], [200, 520], [330, 500]].forEach(([x, y], i) => { const p = seg(t, A('q') + i * 0.12, A('q') + i * 0.12 + 0.3) * qk; if (p <= 0) return; c.save(); c.translate(x, y + Math.sin(t * 3 + i) * 5); c.scale(ease.back(clamp(p)), ease.back(clamp(p))); title(c, '?', 0, 0, 52, { col: GOLD }); c.restore(); });
  // "12 MIN" at the mark, WRONG!
  if (t > w12 - 0.1 && t < Bn('wrong') + 0.2) tag(c, lerp(ROPES.A.x0, ROPES.A.x1, 0.5), 660, 'HALF = 12 MIN!', seg(t, w12 - 0.1, w12 + 0.2), { kind: 'red', size: 18 });
  redStamp(c, W / 2, 380, 'WRONG!', seg(t, pull + 0.12, pull + 0.4) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2)));
  flashRed(c, t, pull + 0.05, 0.35);
  mascots(c, t, t > pull ? 'shock' : t >= A('q') - 0.1 ? 'think' : 'calm');
}
const { sCta, sFollow } = gateScenes(emptyRoom);
// the chalkboard: both ends → 30; flames meet anywhere → still 30; the steps → 45
function chalkRope(c, t, y, lo, hi, fl, fr, p = 1) {
  if (p <= 0) return; c.save(); c.globalAlpha *= clamp(p * 2);
  const X = u => lerp(90, 450, u);
  c.strokeStyle = 'rgba(244,241,232,0.35)'; c.lineWidth = 3; c.setLineDash([4, 6]); c.beginPath(); c.moveTo(X(0), y); c.lineTo(X(1), y); c.stroke(); c.setLineDash([]);
  if (hi > lo) { c.strokeStyle = '#f4f1e8'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(X(lo), y); c.lineTo(X(hi), y); c.stroke(); }
  if (fl) flame(c, t, X(lo), y, 0.75); if (fr) flame(c, t, X(hi), y, 0.75);
  if (hi - lo < 0.01) { circ(c, X(lo), y, 9); c.fillStyle = 'rgba(242,200,74,0.25)'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#f2c84a'; c.stroke(); c.font = '700 15px "Segoe Print", sans-serif'; c.fillStyle = '#f2c84a'; c.textAlign = 'center'; c.fillText('MET', X(lo), y - 18); }   // where the flames met
  c.restore();
}
function sClass(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id);
  classBg(c, t);
  const s1 = A('sol1'), s2 = A('sol2'), st1 = A('st1');
  logicTitle(c, t, s1);
  const clear = 1 - seg(t, st1 - 0.2, st1);
  if (clear > 0) {
    c.save(); c.globalAlpha = clear;
    // 1) both ends of one rope, the flames meet in the middle: 30 minutes
    const w30 = W_(L, 'sol1', '30', 3.4), m1 = E(t, s1 + 1.3, w30 + 0.1);
    chalkRope(c, t, 190, lerp(0, 0.5, m1), lerp(1, 0.5, m1), m1 < 1, m1 < 1, seg(t, s1 + 1.2, s1 + 1.5));
    chalk(c, '= 30 MIN', W / 2, 236, 30, seg(t, w30 - 0.2, w30 + 0.3), { col: '#f2c84a' });
    // 2) they meet anywhere (off-centre): still 30 minutes
    const m2 = E(t, s2 + 0.8, Bn('sol2') - 0.2);
    chalkRope(c, t, 300, lerp(0, 0.72, m2), lerp(1, 0.72, m2), m2 < 1, m2 < 1, seg(t, s2 + 0.7, s2 + 1.0));
    chalk(c, 'STILL 30 MIN ✓', W / 2, 346, 28, seg(t, Bn('sol2') - 0.4, Bn('sol2')), { col: '#9be7a8' });
    c.restore();
  }
  const rw = seg(t, s2 - 0.1, s2) * (1 - seg(t, s2 + 0.55, s2 + 0.7));
  if (rw > 0) { vhs(c, t, rw * 0.6, { label: false }); rewindTag(c, W / 2, 470, rw); }
  tag(c, W / 2, 470, ['2 FLAMES', '= HALF THE TIME'], seg(t, s2 + 0.6, s2 + 0.9) * (1 - seg(t, st1 - 0.2, st1)), { kind: 'tape', size: 24 });
  // the steps
  const rows = [
    ['ROPE A: BOTH ENDS', '', A('st1') + 0.2],
    ['ROPE B: ONE END', '', W_(L, 'st1', 'दूसरी', 1.6)],
    ['A DONE', '30 MIN', W_(L, 'st2', '30', 1.0)],
    ['LIGHT B’S OTHER END', '', W_(L, 'st2', 'उसी', 1.9)],
    ['B: 30 + 15', '45 MIN', W_(L, 'st3', '15', 2.6)],
  ];
  rows.forEach(([l, total, at], i) => { const y = 168 + i * 46;
    chalk(c, l, 70, y, 25, seg(t, at - 0.35, at + 0.15), { align: 'left' });
    if (total) chalk(c, total, 372, y, 26, seg(t, at, at + 0.35), { align: 'left', col: i === 4 ? '#9be7a8' : '#f2c84a' }); });
  const ans = W_(L, 'st3', 'पूरे', 4.0);
  tag(c, W / 2, 478, ['ANSWER:', 'BURN BOTH ENDS'], seg(t, ans - 0.05, ans + 0.25), { kind: 'green', size: 26 });
  owl(c, 470, 870, t, t > ans ? 'happy' : 'think'); cat(c, 70, 870, t, t > ans ? 'happy' : 'think');
}
// recap: the answer plays fast on the table, the lever at exactly 45, the door opens
function sRecap(c, t, L) {
  const a0 = L.a('recap') + 0.15, pull = W_(L, 'recap', 'खींचा', 2.7), open = W_(L, 'recap', 'खुल', 3.6), z = pull - 0.2, mid = a0 + (z - a0) * 0.45;
  const k1 = E(t, a0, mid, x => x), k2 = E(t, mid, z, x => x);
  const ropes = { A: [lerp(0, 0.58, k1), lerp(1, 0.58, k1), k1 > 0 && k1 < 1, k1 > 0 && k1 < 1], B: [lerp(0, 0.42, k1) + lerp(0, 0.33, k2), lerp(1, 0.75, k2), t > a0 && k2 < 1, k2 > 0 && k2 < 1] };
  const mins = t < mid ? 30 * k1 : 30 + 15 * k2;
  room(c, t, { ropes, lever: E(t, pull - 0.15, pull + 0.15), door: E(t, open - 0.1, open + 0.5), expr: t > open ? 'happy' : 'neutral', pose: t > pull - 0.2 && t < open ? { armF: [1.4, 0.2] } : undefined });
  topTag(c, ['BOTH ENDS', '+ ONE END'], seg(t, L.a('recap'), L.a('recap') + 0.25) * (1 - seg(t, pull - 0.3, pull - 0.1)), { kind: 'green' });
  topTag(c, 'OPEN!', seg(t, open - 0.05, open + 0.25), { kind: 'tape', size: 30 });
  flipC(c, W / 2, 222, 'MIN', two(mins), 1, { col: mins >= 44.99 ? '#7ee08e' : undefined });
  confetti(c, t, open + 0.1);
  mascots(c, t, t > open ? 'happy' : 'think');
}
function sOutro(c, t, L) { room(c, t, ENDROOM); outroBits(c, t, L, '“FOLD IT?”'); }
const SCENES = [['hook', sBoard], ['cmt', sCta], ['task', sFollow], ['sol1', sClass], ['recap', sRecap], ['outro', sOutro]];

// ---------------------------------------------------------------- the reel
const at = (s, id) => s.lines[K[id]].a, wS = (s, id, w, fb) => W_(LS(K, s), id, w, fb);
export default {
  ...RIDDLE_BASE,
  slug: 'ek-mauka-04-ropes',
  bg: '#b39b80',
  ambience: tl => { const Sh = tl.at(0), T = Sh.start, a = id => T + Sh.lines[K[id]].a; return [
    { type: 'room', from: 0, to: tl.total, gain: 0.12 }, { type: 'fire', from: a('wrong'), to: a('cmt'), gain: 0.15 }, { type: 'fire', from: a('recap'), to: a('outro'), gain: 0.15 }]; },
  shots: [
    { ...shotBase,
      vo: LINES,
      sfx: [
        ...commonSfx(K, RW0, ['rule1', 'rule2', 'rule3', 'q', 'most']),
        [s => at(s, 'rule3') + 0.3, 'whoosh', { dur: 0.6, gain: 0.25 }],
        [s => wS(s, 'most', 'निशान', 3.2), 'scribble', { n: 4, gain: 0.08 }], [s => s.lines[K.most].b - 0.35, 'whoosh', { dur: 0.5, gain: 0.3 }],
        [s => wS(s, 'wrong', '12', 2.2), 'slap', { gain: 0.4 }],
        [s => wS(s, 'wrong', 'खिंच', 4.1) - 0.2, 'clank', { n: 1, gain: 0.5 }], [s => wS(s, 'wrong', 'खिंच', 4.1) + 0.12, 'impact', { gain: 0.7 }], [s => wS(s, 'wrong', 'खिंच', 4.1) + 0.15, 'lock', { gain: 0.6 }],
        [s => at(s, 'sol2') - 0.1, 'glitch', { gain: 0.45 }], [s => at(s, 'sol2') + 0.6, 'pop', { f: 520, gain: 0.22 }],
        [s => at(s, 'st1') - 0.1, 'scribble', { n: 6, gain: 0.07 }], [s => wS(s, 'st2', '30', 1.0) - 0.3, 'scribble', { n: 6, gain: 0.07 }], [s => wS(s, 'st3', '15', 2.6) - 0.3, 'scribble', { n: 6, gain: 0.07 }],
        [s => wS(s, 'st3', 'पूरे', 4.0), 'chime', { gain: 0.9 }], [s => wS(s, 'st3', 'पूरे', 4.0), 'sparkle', { gain: 0.8 }],
        [s => at(s, 'recap') + 0.15, 'whoosh', { dur: 0.5, gain: 0.3 }],
        [s => wS(s, 'recap', 'खींचा', 2.7) - 0.1, 'clank', { n: 1, gain: 0.5 }], [s => wS(s, 'recap', 'खुल', 3.6) - 0.1, 'door', { gain: 0.5 }], [s => wS(s, 'recap', 'खुल', 3.6) + 0.2, 'cheer', { dur: 2.2, gain: 0.12 }],
      ],
      draw: makeDraw(K, SCENES) },
  ],
};
export { LINES, K };
