// मिठाई के डिब्बे: riddle #05 of "एक मौका", in the user's reference format (memory: reference-riddle-reel), built on
// riddlekit.mjs. Three sweet boxes labelled LADDU / BARFI / MIX, every label wrong; one sweet, no peeking: name all three.
// Trap: open the LADDU box → a barfi → barfi box or mix box? Answer: open the MIX box (it can't be mixed, so one sweet
// tells its truth): MIX-labelled = LADDU, BARFI-labelled = MIX, LADDU-labelled = BARFI.
// Make it:  node make.mjs --reel=riddle5
import { W, H, clamp, lerp, seg, ease, E, rng, rgba, lin, rad, rr, ell, circ, poly, title, person, joints, cel, S, impact, INK, CORAL, AMBER, TEAL, glow, prepLines, W_ } from '../paw.mjs';
import { vhs, flashRed, flashCol, cross } from '../riddle.mjs';
import { tag, topTag, flipC, redStamp, bubbles, confetti, mascots, classBg, chalk, chalkCircle, logicTitle, rewindFx, rewindTag, GATE_LINES, HOLD_LINE, gateScenes, outroBits, makeDraw, commonSfx, LS,
  RIDDLE_BASE, shotBase, NAV, GOLD, RED, GRN, PAPER, EN, two } from '../riddlekit.mjs';

const RW0 = 1.0, RW1 = 1.75;
// ---------------------------------------------------------------- the script
const LINES = [
  { id: 'hook', text: 'शादी वाली गली में, एक हलवाई ने तीन डिब्बे रखे हैं— लड्डू, बर्फ़ी और मिक्स।', gap: 0.15 },
  { id: 'rule1', text: 'पर उसने जानबूझकर, तीनों डिब्बों पर ग़लत लेबल लगा दिए हैं।', gap: 0.15 },
  { id: 'rule2', text: 'मतलब कोई भी डिब्बा, अपने लेबल वाला नहीं है।', gap: 0.15 },
  { id: 'rule3', text: 'तुम किसी एक डिब्बे से, बिना देखे, सिर्फ़ एक मिठाई निकाल सकते हो।', gap: 0.15 },
  { id: 'q', text: 'तो सवाल ये है, एक ही मिठाई से तीनों डिब्बों के सही लेबल कैसे बताओगे?', gap: 0.15 },
  { id: 'most', text: 'ध्यान से सोचना, ज़्यादातर लोग लड्डू वाला डिब्बा खोलते हैं।', gap: 0.15 },
  { id: 'wrong', text: 'बर्फ़ी निकली, पर ये बर्फ़ी का डिब्बा है या मिक्स का? पता ही नहीं चला।', gap: 0.15 },
  ...GATE_LINES(),
  { id: 'sol1', text: 'अब देखते हैं। मिक्स वाला लेबल भी झूठा है, तो उस डिब्बे में मिक्स हो ही नहीं सकता।', gap: 0.15 },
  { id: 'sol2', text: 'तो उल्टा सोचो— उसमें एक ही तरह की मिठाई है, तो पहली मिठाई ही सच बता देगी।', gap: 0.15 },
  { id: 'st1', text: 'मिक्स वाले डिब्बे से निकला लड्डू, तो ये डिब्बा लड्डू का।', gap: 0.15 },
  { id: 'st2', text: 'बर्फ़ी वाले में बर्फ़ी नहीं हो सकती, और लड्डू मिल चुका, तो उसमें मिक्स।', gap: 0.15 },
  { id: 'st3', text: 'और लड्डू वाले में बचा— बर्फ़ी!', gap: 0.15 },
  HOLD_LINE(),
  { id: 'recap', text: 'यानी मिक्स वाला डिब्बा खोलो, तो एक मिठाई से तीनों जवाब। हलवाई भी हैरान!', gap: 0.15 },
  { id: 'outro', text: 'तो क्या तुम भी लड्डू वाला डिब्बा खोलने वाले थे? कमेंट्स में बताओ, और देखो कल किसका नाम आता है।', gap: 0.3 },
];
const K = prepLines(LINES);

// ---------------------------------------------------------------- the cast
const HALWAI = { skin: '#b07850', hair: '#2a2224', top: '#f4f1e8', jacket: null, pants: '#d9d2c4', shoes: '#4a3424', sole: '#2a1c14', hairStyle: 'neat' };
function stache(c, P) {   // a thick black moustache on the halwai
  const J = joints(P), hu = 16 * J.u, f = P.flip ?? 1;
  c.save(); c.translate(P.x, P.y); if (f < 0) c.scale(-1, 1); c.translate(J.head[0], J.head[1]); c.rotate(J.lean + (P.pose?.headTilt || 0)); c.scale(hu, hu);
  c.fillStyle = '#231b1e'; c.beginPath(); c.moveTo(0.16, 0.2); c.quadraticCurveTo(0.34, 0.12, 0.5, 0.2); c.quadraticCurveTo(0.56, 0.28, 0.46, 0.27); c.quadraticCurveTo(0.34, 0.22, 0.2, 0.27); c.quadraticCurveTo(0.08, 0.28, 0.16, 0.2); c.fill();
  c.restore();
}
function halwai(c, t, mood) {
  const expr = { smug: 'smug', happy: 'happy', shock: 'surprised', calm: 'confident' }[mood] || 'confident';
  const P = { x: 340, y: 700, h: 300, t, flip: -1, style: HALWAI, pose: { lean: 0.02, armF: [0.5, -1.1], armB: [0.4, -1.0], shrug: mood === 'shock' ? 1 : 0 }, face: { expr, look: [1, 0.1] }, seed: 7 };
  person(c, P); stache(c, P);
  // the apron (a cream bib over the vest)
  const J = joints(P), u = J.u; c.save(); c.translate(P.x, P.y); c.scale(-1, 1); cel(c, () => rr(c, -12 * u, -78 * u, 22 * u, 34 * u, 3 * u), '#efe3c8', '#d8c8a6', [1, 0], 2); c.restore();
}
function aarav(c, t, mood, o = {}) {
  const expr = { calm: 'neutral', think: 'neutral', shock: 'surprised', happy: 'happy', smug: 'confident' }[mood] || 'neutral';
  person(c, { x: 112, y: 872, h: 300, t, flip: 1, pose: { lean: 0.03, armF: o.reach ? [1.5, -0.5] : [0.1, 0.15], ...(o.pose || {}) }, face: { expr, look: [1, -0.2] }, seed: 3 });
}

// ---------------------------------------------------------------- sweets and boxes
function laddu(c, x, y, s = 1) {
  cel(c, () => circ(c, x, y, 13 * s), '#f4a52c', '#d4841a', [2, 0], 1.8);
  const r = rng(Math.round(x * 3 + y)); c.fillStyle = 'rgba(160,80,10,0.55)'; for (let i = 0; i < 7; i++) { circ(c, x + (r() - 0.5) * 16 * s, y + (r() - 0.5) * 16 * s, 1.4 * s); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,0.45)'; circ(c, x - 4 * s, y - 5 * s, 3 * s); c.fill();
}
function barfi(c, x, y, s = 1) {
  cel(c, () => poly(c, [[x, y - 13 * s], [x + 14 * s, y], [x, y + 13 * s], [x - 14 * s, y]]), '#f3e6c4', '#d9c79c', [2, 0], 1.8);
  c.fillStyle = 'rgba(215,222,232,0.95)'; poly(c, [[x, y - 9 * s], [x + 9 * s, y], [x, y + 9 * s], [x - 9 * s, y]]); c.fill();
  c.fillStyle = '#5aa05a'; circ(c, x, y, 2 * s); c.fill();
}
const BX = [215, 320, 425], BY = 602;          // box centres (x) and the counter top (y)
const LBL = ['LADDU', 'BARFI', 'MIX'];        // what the labels say
const TRUE = ['BARFI', 'MIX', 'LADDU'];       // what is really inside
// one box: o.x (red ✗ on the label 0..1), o.relabel (0..1 flip to the true contents with ✓), o.lid (0..1 open), o.glow
function box(c, i, t, o = {}) {
  const x = BX[i], y = BY;
  if (o.glow) glow(c, x, y - 40, 90, GOLD, o.glow);
  cel(c, () => rr(c, x - 46, y - 64, 92, 64, 5), '#e8505b', '#c23a46', [4, 0], 2.4);
  c.fillStyle = '#f7c93b'; c.fillRect(x - 46, y - 18, 92, 6);
  const lid = clamp(o.lid || 0);
  c.save(); c.translate(x - 50, y - 64); c.rotate(-lid * 0.9); cel(c, () => rr(c, 0, -14, 100, 16, 4), '#c73848', '#a52c3a', [3, 0], 2.4); c.restore();
  // the label (it flips to the true contents)
  const rl = clamp(o.relabel || 0), sy = Math.abs(Math.cos(rl * Math.PI)), txt = rl < 0.5 ? LBL[i] : TRUE[i];
  c.save(); c.translate(x, y - 40); c.scale(1, Math.max(0.05, sy));
  rr(c, -38, -13, 76, 26, 4); c.fillStyle = rl >= 0.5 ? '#e9f7ea' : PAPER; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke();
  c.font = `900 ${txt === 'MIX' ? 16 : 15}px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 1);
  c.restore();
  if (rl >= 0.99) { const k = 1; c.save(); c.translate(x + 38, y - 54); c.scale(k, k); circ(c, 0, 0, 11); c.fillStyle = GRN; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(-5, 0); c.lineTo(-1.5, 4); c.lineTo(5, -4); c.stroke(); c.restore(); }
  if ((o.x || 0) > 0 && rl < 0.5) cross(c, x, y - 40, 16, o.x);
}
// a hand rising out of a box holding a sweet (k 0..1)
function handSweet(c, i, k, kind) {
  if (k <= 0) return; const x = BX[i], y = BY - 60 - ease.out(clamp(k)) * 90;
  c.save(); c.lineCap = 'round'; for (const [col, w] of [[INK, 17], [TEAL, 13]]) { c.beginPath(); c.moveTo(x - 34, BY - 30); c.quadraticCurveTo(x - 22, y + 40, x - 4, y + 22); c.strokeStyle = col; c.lineWidth = w; c.stroke(); } c.restore();   // a sleeve from behind the box
  cel(c, () => ell(c, x, y + 14, 14, 12), '#c68a62', '#a86c48', [2, 0], 2);
  if (kind === 'laddu') laddu(c, x, y - 4, 1.1); else barfi(c, x, y - 4, 1.1);
}

// ---------------------------------------------------------------- the set: a wedding lane, the halwai's counter
function lane(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, 460, [[0, '#2d1b4e'], [0.55, '#a8466e'], [1, '#f2a65a']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { const r = rng(i * 11 + 2); c.fillStyle = `rgba(255,255,255,${0.3 + 0.4 * r()})`; circ(c, r() * W, r() * 200, 0.9 + r()); c.fill(); }
  // houses in the lane behind
  for (const [x, w, h, col] of [[-10, 120, 210, '#6a2f4f'], [100, 110, 250, '#7a3550'], [440, 120, 230, '#6a2f4f'], [350, 100, 190, '#5e2a48']]) { c.fillStyle = col; c.fillRect(x, 460 - h, w, h); c.fillStyle = 'rgba(255,214,120,0.85)'; for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) c.fillRect(x + 18 + j * (w - 50), 460 - h + 30 + k * 60, 14, 20); }
  // marigold strings
  for (const [y0, amp, ph] of [[150, 26, 0], [205, 20, 1]]) { for (let i = 0; i < 26; i++) { const x = i * 22 - 4, y = y0 + Math.abs(Math.sin(i * 0.5 + ph)) * amp; circ(c, x, y, 6); c.fillStyle = i % 2 ? '#f39c12' : '#f7c93b'; c.fill(); } }
  // fairy lights
  c.strokeStyle = 'rgba(40,20,30,0.7)'; c.lineWidth = 1.2; c.beginPath(); for (let x = 0; x <= W; x += 10) { const y = 262 + Math.sin(x / 70) * 14; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  for (let i = 0; i < 28; i++) { const x = i * 20 + 6, y = 262 + Math.sin(x / 70) * 14 + 4, on = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); glow(c, x, y, 12, ['#ffe28a', '#ff8fb1', '#9be7ff'][i % 3], 0.5 * on); circ(c, x, y, 2.6); c.fillStyle = ['#fff3c4', '#ffd0e0', '#d8f6ff'][i % 3]; c.fill(); }
  // the shop: back wall, a signboard, shelves of sweets
  cel(c, () => rr(c, 40, 300, 460, 320, 6), '#f0c27a', '#d9a75c', [0, 0], 2.6);
  cel(c, () => rr(c, 140, 306, 260, 40, 6), '#c62828', '#a01f1f', [3, 0], 2.4);
  c.font = `900 22px ${EN}`; c.fillStyle = '#fff3c4'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SHARMA SWEETS', 270, 327);
  for (const y of [400, 470]) { c.fillStyle = '#8b5a2b'; c.fillRect(56, y, 428, 7); for (let i = 0; i < 9; i++) { if (i % 2) laddu(c, 78 + i * 48, y - 10, 0.7); else barfi(c, 78 + i * 48, y - 10, 0.7); } }
}
function counter(c, t) {
  cel(c, () => rr(c, 20, BY, 500, 14, 4), '#d9a066', '#b98446', [0, 3], 2.4);
  cel(c, () => rr(c, 30, BY + 14, 480, 190, 4), '#b5652f', '#93501f', [0, 0], 2.4);
  c.strokeStyle = 'rgba(0,0,0,0.2)'; c.lineWidth = 2; for (let x = 60; x < 510; x += 60) { c.beginPath(); c.moveTo(x, BY + 22); c.lineTo(x, BY + 196); c.stroke(); }
  // the jalebi kadhai at the right end, steaming
  cel(c, () => { c.beginPath(); c.ellipse(500, BY - 6, 34, 12, 0, 0, Math.PI); c.closePath(); }, '#3a3a40', '#26262c', [0, 2], 2.2);
  c.strokeStyle = '#f39c12'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(486 + i * 12, BY - 10, 5, 0, Math.PI * 1.6); c.stroke(); }
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2.5; for (let i = 0; i < 2; i++) { c.beginPath(); for (let k = 0; k < 8; k++) { const yy = BY - 18 - k * 8, xx = 494 + i * 14 + Math.sin(k * 0.9 + t * 2 + i) * 4; k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); }
}
// the whole stage. o: people (false = empty), mood (halwai), amood (Aarav), boxes: [o0, o1, o2], reach, sweet: { i, k, kind }
function stage(c, t, o = {}) {
  lane(c, t);
  if (o.people !== false) halwai(c, t, o.mood || 'smug');
  counter(c, t);
  for (let i = 0; i < 3; i++) box(c, i, t, o.boxes?.[i] || {});
  if (o.people !== false) aarav(c, t, o.amood || 'calm', { reach: o.reach });
  if (o.sweet) handSweet(c, o.sweet.i, o.sweet.k, o.sweet.kind);
}
const stageEmpty = (c, t) => stage(c, t, { people: false });
const ALL_RIGHT = [{ relabel: 1 }, { relabel: 1 }, { relabel: 1 }];

// ---------------------------------------------------------------- scenes
function sSetup(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id);
  const k = id => seg(t, A(id) - 0.1, A(id) + 0.2) * (1 - seg(t, Bn(id) + 0.05, Bn(id) + 0.2));
  if (t < RW0) {   // the end state first
    stage(c, t, { mood: 'shock', amood: 'happy', boxes: ALL_RIGHT, sweet: { i: 2, k: 1, kind: 'laddu' } });
    topTag(c, ['ALL 3 RIGHT', 'WITH 1 SWEET!'], 1, { kind: 'red' }); flipC(c, W / 2, 222, 'SWEETS', '01', 1); mascots(c, t, 'happy'); return;
  }
  const xOn = i => seg(t, A('rule1') + 0.5 + i * 0.35, A('rule1') + 0.8 + i * 0.35);
  const inMost = t >= A('most') - 0.1, lidK = E(t, A('most') + 0.6, A('most') + 1.1), pull = E(t, W_(L, 'most', 'खोलते', 2.6), W_(L, 'most', 'खोलते', 2.6) + 0.8);
  const boxes = [0, 1, 2].map(i => ({ x: xOn(i), lid: i === 0 && inMost ? lidK : 0, glow: i === 0 && inMost ? 0.25 : 0 }));
  const wp = W_(L, 'wrong', 'पता', 3.2);
  stage(c, t, { mood: t > wp ? 'happy' : 'smug', amood: inMost ? (t > wp ? 'shock' : 'think') : 'calm', boxes, reach: inMost, sweet: inMost ? { i: 0, k: pull, kind: 'barfi' } : null });
  if (rewindFx(c, t, RW0, RW1)) { mascots(c, t, 'shock'); return; }
  topTag(c, ['3 BOXES', 'LADDU · BARFI · MIX'], seg(t, RW1, RW1 + 0.3) * (1 - seg(t, Bn('hook') + 0.05, Bn('hook') + 0.2)));
  topTag(c, 'ALL LABELS WRONG', k('rule1'), { kind: 'red' });
  topTag(c, ['NO BOX MATCHES', 'ITS LABEL'], k('rule2'));
  topTag(c, ['ONLY 1 SWEET', 'NO PEEKING'], k('rule3'), { kind: 'tape' });
  topTag(c, ['3 RIGHT LABELS?', 'HOW?'], k('q'), { kind: 'tape', cols: [NAV, RED] });
  topTag(c, '“OPEN THE LADDU BOX”', seg(t, A('most') - 0.1, A('most') + 0.2) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.25)), { size: 23 });
  if (t >= A('rule3') - 0.1) { const q = t >= A('q') - 0.1 && t < A('most') - 0.1; flipC(c, W / 2, 222, 'SWEETS', q ? '??' : '01', seg(t, A('rule3') - 0.1, A('rule3') + 0.2), { chg: q ? t - (A('q') - 0.1) : undefined }); }
  // the question: "?" marks over the boxes
  const qk = k('q'); if (qk > 0) [[200, 470], [320, 440], [430, 470], [270, 380]].forEach(([x, y], i) => { const p = seg(t, A('q') + i * 0.15, A('q') + i * 0.15 + 0.3) * qk; if (p <= 0) return; c.save(); c.translate(x, y + Math.sin(t * 3 + i) * 5); const s = ease.back(clamp(p)); c.scale(s, s); title(c, '?', 0, 0, 52, { col: GOLD }); c.restore(); });
  // the doubt: BARFI? / MIX? flickering over the LADDU box
  const dk = seg(t, A('wrong') + 0.3, A('wrong') + 0.6) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2));
  if (dk > 0) { const which = Math.floor((t - A('wrong')) * 2.5) % 2; tag(c, BX[0] + 20, 380, which ? 'MIX?' : 'BARFI?', dk, { kind: 'white', size: 22, rot: which ? 0.05 : -0.05 }); }
  redStamp(c, W / 2, 470, 'WRONG!', seg(t, wp - 0.05, wp + 0.25) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2)));
  flashRed(c, t, wp, 0.3);
  mascots(c, t, t > wp && t < Bn('wrong') + 0.2 ? 'shock' : t >= A('q') - 0.1 ? 'think' : 'calm');
}
const { sCta, sFollow } = gateScenes(stageEmpty);
// the chalkboard
function chalkBox(c, x, y, label, p, o = {}) {
  if (p <= 0) return; c.save(); c.globalAlpha *= clamp(p * 2); c.lineWidth = 4; c.strokeStyle = o.col || '#f4f1e8';
  c.strokeRect(x - 52, y - 34, 104, 68); c.beginPath(); c.moveTo(x - 58, y - 34); c.lineTo(x - 44, y - 48); c.lineTo(x + 60, y - 48); c.lineTo(x + 52, y - 34); c.stroke();
  chalk(c, label, x, y, 24, 1, { col: o.col || '#f4f1e8' }); c.restore();
}
function sClass(c, t, L) {
  const A = id => L.a(id);
  classBg(c, t);
  const s1 = A('sol1'), s2 = A('sol2'), st1 = A('st1');
  logicTitle(c, t, s1);
  const clear = 1 - seg(t, st1 - 0.2, st1);
  if (clear > 0) {
    c.save(); c.globalAlpha = clear;
    chalkBox(c, 190, 230, 'MIX', seg(t, s1 + 1.3, s1 + 1.7));
    const nx = W_(L, 'sol1', 'नहीं', 3.6);
    cross(c, 190, 230, 30, seg(t, nx - 0.2, nx + 0.15));
    chalk(c, 'NOT MIX!', 380, 230, 30, seg(t, nx, nx + 0.5), { col: '#ff8a80' });
    const one = W_(L, 'sol2', 'तरह', 2.2);
    if (t > one - 0.3) { chalk(c, '= ONLY ONE KIND', W / 2, 320, 28, seg(t, one - 0.3, one + 0.4), { col: '#9be7a8' }); }
    c.restore();
  }
  // REWIND + THINK BACKWARDS at the start of sol2, then ONE KIND ONLY
  const rw = seg(t, s2 - 0.1, s2) * (1 - seg(t, s2 + 0.55, s2 + 0.7));
  if (rw > 0) { vhs(c, t, rw * 0.6, { label: false }); rewindTag(c, W / 2, 470, rw); }
  tag(c, W / 2, 470, 'THINK BACKWARDS', seg(t, s2 + 0.6, s2 + 0.9) * (1 - seg(t, st1 - 0.2, st1)), { kind: 'tape', size: 26 });
  // the steps
  const rows = [['MIX BOX  →', 'LADDU ✓', W_(L, 'st1', 'निकला', 1.2)], ['BARFI BOX  →', 'MIX ✓', W_(L, 'st2', 'मिक्स', 3.0)], ['LADDU BOX  →', 'BARFI ✓', W_(L, 'st3', 'बचा', 0.9)]];
  rows.forEach(([l, r, at], i) => { const y = 180 + i * 66, p = seg(t, at - 0.4, at + 0.1);
    chalk(c, l, 70, y, 28, p, { align: 'left' }); chalk(c, r, 330, y, 28, seg(t, at, at + 0.4), { align: 'left', col: '#9be7a8' });
    if (p > 0) { if (i === 0) laddu(c, 492, y, 0.9 * clamp(p * 2)); if (i === 2) barfi(c, 492, y, 0.9 * clamp(p * 2)); if (i === 1) { laddu(c, 484, y, 0.6); barfi(c, 500, y, 0.6); } } });
  const ans = W_(L, 'st3', 'बचा', 0.9) + 0.4;
  tag(c, W / 2, 478, ['ANSWER:', 'OPEN THE MIX BOX'], seg(t, ans - 0.05, ans + 0.25), { kind: 'green', size: 26 });
  mascots(c, t, t > ans ? 'happy' : 'think', 870);
}
// recap: a laddu from the MIX box, the labels flip one by one, the halwai's jaw drops, confetti
function sRecap(c, t, L) {
  const a = L.a('recap'), b = L.b('recap'), pull = E(t, a + 0.1, a + 0.8), wj = W_(L, 'recap', 'तीनों', 2.6), hh = W_(L, 'recap', 'हैरान', 4.2);
  const flips = [2, 1, 0].map((i, j) => [i, E(t, wj - 0.5 + j * 0.35, wj - 0.1 + j * 0.35)]);
  const boxes = [{}, {}, {}]; flips.forEach(([i, k]) => { boxes[i] = { relabel: k, lid: i === 2 ? 1 : 0 }; });
  stage(c, t, { mood: t > hh - 0.4 ? 'shock' : 'smug', amood: 'happy', boxes, reach: true, sweet: { i: 2, k: pull, kind: 'laddu' } });
  topTag(c, ['OPEN THE', 'MIX BOX'], seg(t, a, a + 0.25) * (1 - seg(t, wj - 0.4, wj - 0.25)), { kind: 'tape' });
  topTag(c, 'ALL 3 RIGHT!', seg(t, wj - 0.3, wj), { kind: 'green' });
  flipC(c, W / 2, 222, 'SWEETS', '01', 1);
  confetti(c, t, hh - 0.3);
  mascots(c, t, t > wj ? 'happy' : 'think');
}
function sOutro(c, t, L) {
  stage(c, t, { mood: 'shock', amood: 'happy', boxes: ALL_RIGHT });
  outroBits(c, t, L, '“LADDU BOX?”', { bub: [[110, 400], [140, 470], [430, 410], [412, 480]], btnY: 330 });
}
const SCENES = [['hook', sSetup], ['cmt', sCta], ['task', sFollow], ['sol1', sClass], ['recap', sRecap], ['outro', sOutro]];

// ---------------------------------------------------------------- the reel
const at = (s, id) => s.lines[K[id]].a, wS = (s, id, w, fb) => W_(LS(K, s), id, w, fb);
export default {
  ...RIDDLE_BASE,
  slug: 'ek-mauka-05-mithai', bg: '#2d1b4e',
  ambience: tl => { const Sh = tl.at(0), T = Sh.start, a = id => T + Sh.lines[K[id]].a; return [
    { type: 'crowd', from: 0, to: a('sol1'), gain: 0.05 }, { type: 'room', from: a('sol1'), to: a('recap'), gain: 0.15 }, { type: 'crowd', from: a('recap'), to: tl.total, gain: 0.05 }]; },
  shots: [
    { ...shotBase, vo: LINES,
      sfx: [
        ...commonSfx(K, RW0, ['rule1', 'rule2', 'rule3', 'q', 'most']),
        [s => at(s, 'rule1') + 0.5, 'slap', { gain: 0.35 }], [s => at(s, 'rule1') + 0.85, 'slap', { gain: 0.35 }], [s => at(s, 'rule1') + 1.2, 'slap', { gain: 0.35 }],
        [s => at(s, 'most') + 0.6, 'creak', { dur: 0.5, gain: 0.25 }], [s => wS(s, 'most', 'खोलते', 2.6), 'whoosh', { dur: 0.5, gain: 0.2 }],
        [s => at(s, 'wrong') + 0.3, 'glitch', { gain: 0.2 }], [s => wS(s, 'wrong', 'पता', 3.2) - 0.05, 'impact', { gain: 0.6 }],
        [s => at(s, 'sol2') - 0.1, 'glitch', { gain: 0.45 }], [s => at(s, 'sol2') + 0.6, 'pop', { f: 520, gain: 0.22 }],
        [s => wS(s, 'sol1', 'नहीं', 3.6) - 0.2, 'slap', { gain: 0.4 }],
        [s => wS(s, 'st1', 'निकला', 1.2) - 0.4, 'scribble', { n: 6, gain: 0.07 }], [s => wS(s, 'st2', 'मिक्स', 3.0) - 0.4, 'scribble', { n: 6, gain: 0.07 }], [s => wS(s, 'st3', 'बचा', 0.9) - 0.4, 'scribble', { n: 6, gain: 0.07 }],
        [s => wS(s, 'st3', 'बचा', 0.9) + 0.4, 'chime', { gain: 0.9 }], [s => wS(s, 'st3', 'बचा', 0.9) + 0.4, 'sparkle', { gain: 0.8 }],
        [s => at(s, 'recap') + 0.2, 'whoosh', { dur: 0.5, gain: 0.2 }],
        [s => wS(s, 'recap', 'तीनों', 2.6) - 0.3, 'pop', { f: 600, gain: 0.25 }], [s => wS(s, 'recap', 'तीनों', 2.6) + 0.05, 'pop', { f: 680, gain: 0.25 }], [s => wS(s, 'recap', 'तीनों', 2.6) + 0.4, 'pop', { f: 760, gain: 0.25 }],
        [s => wS(s, 'recap', 'हैरान', 4.2) - 0.3, 'cheer', { dur: 2.2, gain: 0.12 }],
      ],
      draw: makeDraw(K, SCENES) },
  ],
};
export { LINES, K };
