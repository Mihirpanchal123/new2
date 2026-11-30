// चार कार्ड: riddle #12 of "एक मौका" (scripts/riddles-ek-mauka-unique.md), the #06 B short-gate format (riddlekit shortReel).
// The Wason selection task: every card has a sweet on one side and a colour on the other. Rule: "laddu → red on the back".
// Visible: LADDU, SAMOSA, RED, GREEN. Which cards must you flip? Trap: laddu + red. Answer: LADDU + GREEN (flip only the
// cards that could BREAK the rule; a green card hiding a laddu breaks it, a red card can't, whatever is behind it).
// Make it:  node make.mjs --reel=riddle12
import { W, H, clamp, lerp, seg, ease, E, rng, lin, rr, ell, circ, poly, cel, S, INK, glow, W_ } from '../paw.mjs';
import { flashRed, cross } from '../riddle.mjs';
import { tag, topTag, redStamp, confetti, mascots, classBg, chalk, logicTitle, rewindFx, GATE_LINES, HOLD_LINE, outroBits,
  NAV, GOLD, RED, GRN, PAPER, EN, questionFrame, CREAM, shortReel } from '../riddlekit.mjs';

// ---------------------------------------------------------------- the script
const LINES = [
  { id: 'hook', text: 'चार कार्ड, एक नियम… कौन-से कार्ड पलटोगे?', gap: 1.2 },   // the REWIND plays in this gap
  { id: 'f1', text: 'हर कार्ड के एक तरफ़ मिठाई, और दूसरी तरफ़ रंग।', gap: 0.15 },
  { id: 'f2', text: 'नियम— जिस कार्ड पर लड्डू, उसके पीछे लाल।', gap: 0.15 },
  { id: 'f3', text: 'सामने दिख रहे हैं— लड्डू, समोसा, लाल, हरा।', gap: 0.15 },
  { id: 'q', text: 'तो सवाल ये है, नियम चेक करने के लिए, कम से कम कौन-से कार्ड पलटोगे?', gap: 0.15 },
  { id: 'most', text: 'ध्यान से सोचना, ज़्यादातर लोग कहते हैं— लड्डू और लाल।', gap: 0.15 },
  { id: 'wrong', text: 'पर ये ग़लत है। रिसर्च में, 10 में से 9 लोग यहीं फँसे।', gap: 0.15 },
  ...GATE_LINES({ short: true, cmt: 'अपना आंसर कमेंट्स में लिखो— कौन-से दो कार्ड?' }),
  { id: 'sol1', text: 'अब देखते हैं। लड्डू वाला कार्ड पलटना ज़रूरी है, क्योंकि पीछे लाल ना हुआ, तो नियम टूटा।', gap: 0.15 },
  { id: 'sol2', text: 'समोसा? नियम उसके बारे में कुछ कहता ही नहीं।', gap: 0.15 },
  { id: 'st1', text: 'लाल? पीछे कुछ भी हो, नियम नहीं टूटता।', gap: 0.15 },
  { id: 'st2', text: 'पर हरा! पीछे लड्डू निकला, तो नियम टूट गया। जवाब— लड्डू और हरा!', gap: 0.15 },
  HOLD_LINE(),
  { id: 'recap', text: 'जो नियम को तोड़ सके… बस वही कार्ड पलटो।', gap: 0.15 },
  { id: 'outro', text: 'तो तुमने भी लाल चुना था? कमेंट्स में बताओ, और बहस वाले दोस्त को भेजो।', gap: 0.3 },
];

// ---------------------------------------------------------------- sweets and cards
function laddu(c, x, y, s = 1) {
  cel(c, () => circ(c, x, y, 13 * s), '#f4a52c', '#d4841a', [2 * s, 0], 1.8);
  const r = rng(7); c.fillStyle = 'rgba(160,80,10,0.55)'; for (let i = 0; i < 9; i++) { circ(c, x + (r() - 0.5) * 16 * s, y + (r() - 0.5) * 16 * s, 1.3 * s); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,0.45)'; circ(c, x - 4 * s, y - 5 * s, 3 * s); c.fill();
}
function samosa(c, x, y, s = 1) {
  cel(c, () => poly(c, [[x, y - 30 * s], [x + 32 * s, y + 22 * s], [x - 32 * s, y + 22 * s]]), '#e3a443', '#c07a20', [3 * s, 0], 2);
  c.strokeStyle = 'rgba(140,80,20,0.55)'; c.lineWidth = 1.6 * s; c.beginPath(); c.moveTo(x, y - 26 * s); c.lineTo(x - 6 * s, y + 20 * s); c.stroke();
  c.fillStyle = 'rgba(255,240,200,0.5)'; circ(c, x - 9 * s, y - 2 * s, 3 * s); c.fill();
}
function jalebi(c, x, y, s = 1) {
  c.save(); c.lineCap = 'round'; for (const [col, w] of [['#b85d10', 9], ['#f39c12', 6]]) { c.beginPath(); for (let a = 0; a < 14; a += 0.2) { const r = (3 + a * 2.1) * s, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; a ? c.lineTo(px, py) : c.moveTo(px, py); } c.strokeStyle = col; c.lineWidth = w * s; c.stroke(); } c.restore();
}
const BG = { laddu: PAPER, samosa: PAPER, jalebi: PAPER, red: '#d93a3a', green: '#2e9b57', blue: '#3f6fd1' };
const LBL = { laddu: 'LADDU', samosa: 'SAMOSA', jalebi: 'JALEBI', red: 'RED', green: 'GREEN', blue: 'BLUE' };
const CW = 118, CH = 160, CX = [72, 204, 336, 468], CY = 470, TOP = CY + CH / 2;   // TOP = the counter top
const FRONT = ['laddu', 'samosa', 'red', 'green'], BACK = ['red', 'blue', 'samosa', 'laddu'];   // what is behind each card
// one card. o: s (scale), flip 0..1 (front → back, a scaleX turn), lift (px), glow (+ glowCol), dim 0..1, mark { txt, kind, k }
function card(c, x, y, front, o = {}) {
  const s = o.s || 1, fl = clamp(o.flip || 0), sx = Math.max(0.04, Math.abs(Math.cos(fl * Math.PI))), kind = fl < 0.5 ? front : o.back;
  const w = CW * s, h = CH * s; y -= o.lift || 0;
  if (o.glow) glow(c, x, y, 105 * s, o.glowCol || GOLD, o.glow);
  c.save(); c.translate(x, y); c.scale(sx, 1);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 6; c.shadowBlur = 10; rr(c, -w / 2, -h / 2, w, h, 12 * s); c.fillStyle = '#ffffff'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  const iw = w - 12 * s, ih = h - 12 * s; rr(c, -iw / 2, -ih / 2, iw, ih, 8 * s); c.fillStyle = BG[kind]; c.fill();
  if (kind === 'red' || kind === 'green' || kind === 'blue') { c.fillStyle = 'rgba(255,255,255,0.14)'; rr(c, -iw / 2 + 6 * s, -ih / 2 + 6 * s, iw - 12 * s, ih * 0.35, 6 * s); c.fill(); }
  if (kind === 'laddu') laddu(c, 0, -14 * s, 2.2 * s); if (kind === 'samosa') samosa(c, 0, -12 * s, 1.15 * s); if (kind === 'jalebi') jalebi(c, 0, -14 * s, 1.0 * s);
  c.font = `900 ${Math.round(16 * s)}px ${EN}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = BG[kind] === PAPER ? NAV : '#ffffff'; c.fillText(LBL[kind], 0, ih / 2 - 17 * s);
  if (o.dim) { rr(c, -w / 2, -h / 2, w, h, 12 * s); c.fillStyle = `rgba(30,30,40,${0.5 * clamp(o.dim)})`; c.fill(); }
  c.restore();
  if (o.mark && o.mark.k > 0) tag(c, x, y + h / 2 + 24 * s, o.mark.txt, o.mark.k, { kind: o.mark.kind || 'white', size: Math.round(17 * s) });
}
// the rule on a paper tag (o.broken 0..1 = crossed out + BROKEN!)
function ruleTag(c, x, y, k, o = {}) {
  if (k <= 0) return;
  tag(c, x, y, 'RULE: LADDU → RED', k, { kind: 'paper', size: o.size || 22 });
  if (o.broken > 0) { cross(c, x, y, 30, o.broken); redStamp(c, x + 120, y - 34, 'BROKEN!', o.broken, { size: 24, rot: 0.1 }); }
}

// ---------------------------------------------------------------- the set: a halwai's counter
function shop(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, TOP + 10, [[0, '#f7cf86'], [1, '#eba65a']]); c.fillRect(0, 0, W, TOP + 10);
  for (let y = 40; y < TOP; y += 46) for (let x = (y / 46) % 2 ? 23 : 0; x < W; x += 46) { c.fillStyle = 'rgba(255,255,255,0.13)'; circ(c, x, y, 4); c.fill(); }
  // marigold toran just above the cards
  c.strokeStyle = 'rgba(60,30,10,0.5)'; c.lineWidth = 1.5; c.beginPath(); for (let x = 0; x <= W; x += 8) { const y = 352 + Math.abs(Math.sin(x / 60)) * 12; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  for (let i = 0; i < 25; i++) { const x = i * 22 + 4, y = 352 + Math.abs(Math.sin(x / 60)) * 12; circ(c, x, y, 6.5); c.fillStyle = i % 2 ? '#f39c12' : '#f7c93b'; c.fill(); }
  for (let i = 0; i < 25; i += 3) { const x = i * 22 + 4, y = 352 + Math.abs(Math.sin(x / 60)) * 12; cel(c, () => ell(c, x, y + 14, 5, 9), '#3f9a4f', '#2c7a3a', [1, 0], 1.4); }
  // the counter: top, glass display with sweets, wood base
  cel(c, () => rr(c, 0, TOP - 2, W, 22, 3), '#d9a066', '#b98446', [0, 3], 2.4);
  c.fillStyle = '#8a4a26'; c.fillRect(0, TOP + 20, W, H - TOP - 20);
  rr(c, 18, TOP + 40, W - 36, 210, 6); c.fillStyle = 'rgba(200,235,245,0.35)'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#c9a050'; c.stroke();
  for (const y of [TOP + 120, TOP + 220]) { c.fillStyle = '#c9a050'; c.fillRect(24, y, W - 48, 4); for (let i = 0; i < 10; i++) { const x = 52 + i * 48; if (y === TOP + 120) laddu(c, x, y - 12, 0.85); else jalebi(c, x, y - 16, 0.5); } }
  c.fillStyle = 'rgba(255,255,255,0.18)'; poly(c, [[40, TOP + 42], [90, TOP + 42], [40, TOP + 150]]); c.fill();
  c.fillStyle = '#6e3a1c'; c.fillRect(0, TOP + 262, W, 8);
}
// the whole stage. o.cards = [card opts × 4], o.rule = rule tag k (y 388)
function stage(c, t, o = {}) {
  shop(c, t);
  for (let i = 0; i < 4; i++) { cel(c, () => rr(c, CX[i] - 30, TOP - 6, 60, 10, 3), '#6e3a1c', '#55301a', [0, 2], 2); }   // little stands
  for (let i = 0; i < 4; i++) card(c, CX[i], CY, FRONT[i], { back: BACK[i], ...(o.cards?.[i] || {}) });
  if (o.rule) ruleTag(c, W / 2, 300, o.rule, { broken: o.broken });
}
const stageEmpty = (c, t) => stage(c, t, { rule: 1 });

// ---------------------------------------------------------------- frame 1: the riddle in Hindi (also the cover and the loop target)
const Q_LINES = [
  [['नियम: जिस कार्ड पर लड्डू, उसके पीछे ', CREAM], ['लाल', '#ff7b7b'], [' रंग', CREAM]],
  [['चार कार्ड, ', CREAM], ['एक नियम', GOLD], ['…', CREAM]],
  [['कौन-से', GOLD], [' कार्ड पलटोगे?', CREAM]],
];
function hookFrame(c, t, L) {
  stage(c, t, { cards: [0, 1, 2, 3].map(i => ({ lift: Math.max(0, Math.sin(t * 3 + i * 1.3)) * 4 })) });
  questionFrame(c, Q_LINES, 1, { series: 'एक मौका · पहेली #12', y: 262, size: 62, sizes: [27, 62, 62] });
  mascots(c, t, 'think');
}

// ---------------------------------------------------------------- scenes
function sSetup(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id), rw0 = Bn('hook') + 0.02, rw1 = A('f1') + 0.05;
  const k = id => seg(t, A(id) - 0.1, A(id) + 0.2) * (1 - seg(t, Bn(id) + 0.05, Bn(id) + 0.2));
  if (t < rw0) { hookFrame(c, t, L); return; }
  const fr = (id, f) => A(id) + (Bn(id) - A(id)) * f;
  // f3 names the cards one by one; most picks LADDU + RED; wrong turns them red
  const hi = i => { const a = fr('f3', 0.3 + 0.18 * i); return seg(t, a - 0.1, a + 0.1) * (1 - seg(t, a + 0.35, a + 0.55)); };
  const pickL = W_(L, 'most', 'लड्डू', 2.6), pickR = W_(L, 'most', 'लाल', 3.2), wp = W_(L, 'wrong', 'ग़लत', 0.5), rs = W_(L, 'wrong', 'रिसर्च', 1.5);
  const endMost = 1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.3);
  const pick = [seg(t, pickL - 0.1, pickL + 0.2), 0, seg(t, pickR - 0.1, pickR + 0.2), 0].map(p => p * endMost);
  const bad = seg(t, wp - 0.05, wp + 0.2) * endMost;
  const cards = [0, 1, 2, 3].map(i => ({ lift: hi(i) * 16 + pick[i] * 22, glow: Math.max(hi(i) * 0.5, pick[i] * 0.55), glowCol: bad > 0.5 && pick[i] > 0 ? '#ff5a5a' : GOLD,
    mark: pick[i] > 0 ? { txt: bad > 0.5 ? 'WRONG' : 'FLIP?', kind: bad > 0.5 ? 'red' : 'tape', k: pick[i] } : null }));
  stage(c, t, { cards, rule: seg(t, A('f2') + 0.3, A('f2') + 0.6) });
  if (rewindFx(c, t, rw0, rw1)) { mascots(c, t, 'shock'); return; }
  // f1: a demo card (JALEBI → BLUE) turns over in the middle
  const dk = seg(t, A('f1') - 0.1, A('f1') + 0.3) * (1 - seg(t, Bn('f1') + 0.05, Bn('f1') + 0.3)), dfl = W_(L, 'f1', 'दूसरी', 2.0);
  if (dk > 0) { c.save(); c.translate(W / 2, 250); const s = ease.back(clamp(dk)); c.scale(s, s); c.globalAlpha *= clamp(dk * 3); card(c, 0, 0, 'jalebi', { back: 'blue', s: 1.0, flip: E(t, dfl - 0.2, dfl + 0.3) }); c.restore(); }
  topTag(c, ['SWEET ON ONE SIDE', 'COLOUR ON THE OTHER'], k('f1'), { size: 22 });
  topTag(c, ['THE RULE:', 'LADDU → RED ON THE BACK'], k('f2'), { kind: 'tape', size: 22 });
  topTag(c, ['LADDU · SAMOSA', 'RED · GREEN'], k('f3'));
  topTag(c, ['WHICH CARDS', 'MUST YOU FLIP?'], k('q'), { kind: 'tape', cols: [NAV, RED] });
  // the question: "?" over every card
  const qk = k('q'); if (qk > 0) CX.forEach((x, i) => { const p = seg(t, A('q') + 0.2 + i * 0.15, A('q') + 0.5 + i * 0.15) * qk; if (p > 0) tag(c, x, 362 + Math.sin(t * 3 + i) * 3, '?', p, { kind: 'white', size: 24 }); });
  topTag(c, '“LADDU + RED”', seg(t, A('most') - 0.1, A('most') + 0.2) * (1 - seg(t, rs - 0.2, rs - 0.05)), { size: 28 });
  redStamp(c, W / 2, 215, 'WRONG!', bad);
  topTag(c, ['90% OF PEOPLE', 'GET THIS WRONG'], seg(t, rs - 0.1, rs + 0.2) * endMost, { kind: 'red', size: 24 });
  flashRed(c, t, wp, 0.3);
  mascots(c, t, t > wp && t < Bn('wrong') + 0.2 ? 'shock' : t >= A('q') - 0.1 ? 'think' : 'calm');
}
// the chalkboard: the four cards on the board, flipped one by one; FLIP ✓ / SKIP under each; the rule on the wall below
const BXS = [105, 215, 325, 435], BYC = 258;
function sClass(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id), fr = (id, f) => A(id) + (Bn(id) - A(id)) * f;
  classBg(c, t);
  const s1 = A('sol1'); logicTitle(c, t, s1);
  const cIn = seg(t, s1 + 1.0, s1 + 1.4);
  const fL = W_(L, 'sol1', 'पलटना', 1.4), fR = fr('st1', 0.18), fG = W_(L, 'st2', 'पीछे', 0.6), brk = W_(L, 'st2', 'टूट', 1.7);
  const mL = fr('sol1', 0.5), mS = fr('sol2', 0.35), mR = fr('st1', 0.55), mG = fr('st2', 0.4), ans = fr('st2', 0.76);
  const marks = [[mL, 'FLIP ✓', 'green'], [mS, 'SKIP', 'white'], [mR, 'SKIP', 'white'], [mG, 'FLIP ✓', 'green']];
  // each flip shows the back, then turns the card face up again (so the board always reads LADDU · SAMOSA · RED · GREEN)
  const back = (f, r) => E(t, f - 0.1, f + 0.25) - E(t, r, r + 0.35);
  const flips = [back(fL, fL + 1.6), 0, back(fR, fR + 1.6), back(fG, ans - 0.55)];
  if (cIn > 0) BXS.forEach((x, i) => {
    const [mt, txt, kind] = marks[i], mk = seg(t, mt - 0.1, mt + 0.2), skip = kind === 'white';
    c.save(); c.globalAlpha *= cIn;
    card(c, x, BYC, FRONT[i], { back: BACK[i], s: 0.78, flip: flips[i], dim: skip ? mk * 0.9 : 0, glow: !skip && t > ans ? 0.45 : 0, glowCol: '#7CFC9A', mark: { txt, kind, k: mk } });
    c.restore();
  });
  // what each flip shows
  // what each card had on its back (stays written on the board)
  chalk(c, 'RED ✓', BXS[0], 162, 17, seg(t, fL + 0.3, fL + 0.7), { col: '#9be7a8' });
  chalk(c, 'SAMOSA ✓', BXS[2], 162, 17, seg(t, fR + 0.3, fR + 0.7), { col: '#9be7a8' });
  chalk(c, 'LADDU ✗', BXS[3], 162, 17, seg(t, fG + 0.3, fG + 0.7), { col: '#ff8a80' });
  // the explanation tags under the board, then the answer
  tag(c, W / 2, 478, ['COULD BREAK THE RULE', '→ FLIP IT'], seg(t, fr('sol1', 0.35), fr('sol1', 0.5)) * (1 - seg(t, A('sol2') - 0.1, A('sol2') + 0.05)), { kind: 'tape', size: 22 });
  tag(c, W / 2, 478, ['RULE SAYS NOTHING', '→ SKIP'], seg(t, A('sol2') + 0.1, A('sol2') + 0.35) * (1 - seg(t, A('st1') - 0.1, A('st1') + 0.05)), { kind: 'paper', size: 22 });
  tag(c, W / 2, 478, ['CAN’T BREAK THE RULE', '→ SKIP'], seg(t, fr('st1', 0.45), fr('st1', 0.6)) * (1 - seg(t, A('st2') - 0.1, A('st2') + 0.05)), { kind: 'paper', size: 22 });
  tag(c, W / 2, 478, ['GREEN HIDES', 'A LADDU!'], seg(t, fG + 0.3, fG + 0.55) * (1 - seg(t, ans - 0.15, ans)), { kind: 'red', size: 24 });
  tag(c, W / 2, 478, ['ANSWER:', 'LADDU + GREEN'], seg(t, ans - 0.05, ans + 0.25), { kind: 'green', size: 28 });
  // the rule, pinned on the wood below the board; it breaks when the green card shows a laddu
  ruleTag(c, W / 2, 600, cIn, { size: 24, broken: seg(t, brk - 0.1, brk + 0.2) });
  mascots(c, t, t > ans ? 'happy' : t > fG + 0.3 ? 'shock' : 'think', 870);
}
// recap: LADDU and GREEN lifted (FLIP), SAMOSA and RED dimmed (SKIP); "FLIP WHAT CAN BREAK IT"
function sRecap(c, t, L) {
  const a = L.a('recap'), td = W_(L, 'recap', 'सके', 2.6);
  const on = seg(t, a, a + 0.35);
  const cards = [0, 1, 2, 3].map(i => { const f = i === 0 || i === 3; return { lift: f ? 20 * on : 0, glow: f ? 0.5 * on : 0, glowCol: '#7CFC9A', dim: f ? 0 : 0.8 * on, mark: { txt: f ? 'FLIP ✓' : 'SKIP', kind: f ? 'green' : 'white', k: on } }; });
  stage(c, t, { cards, rule: 1 });
  topTag(c, ['DON’T TRY TO', 'PROVE THE RULE…'], seg(t, a, a + 0.25) * (1 - seg(t, td - 0.4, td - 0.25)), { kind: 'tape' });
  topTag(c, ['FLIP WHAT', 'CAN BREAK IT'], seg(t, td - 0.3, td), { kind: 'green' });
  confetti(c, t, td - 0.1);
  mascots(c, t, t > td ? 'happy' : 'think');
}
function sOutro(c, t, L) {
  const cards = [0, 1, 2, 3].map(i => { const f = i === 0 || i === 3; return { lift: f ? 20 : 0, glow: f ? 0.45 : 0, glowCol: '#7CFC9A', dim: f ? 0 : 0.8 }; });
  stage(c, t, { cards });
  outroBits(c, t, L, '“RED?”', { bub: [[96, 268], [126, 334], [444, 276], [420, 340]], btnY: 238 });
}

// ---------------------------------------------------------------- the reel
const R = shortReel({
  LINES, slug: 'ek-mauka-12-card', bg: '#8a4a26', stageEmpty,
  scenes: { hook: hookFrame, setup: sSetup, cls: sClass, recap: sRecap, outro: sOutro },
  ambience: tl => [{ type: 'room', from: 0, to: tl.total, gain: 0.08 }, { type: 'crowd', from: 0, to: tl.total, gain: 0.03 }],
  sfx: h => [
    [s => h.wS(s, 'f1', 'दूसरी', 2.0) - 0.15, 'swish', { gain: 0.25 }],
    [s => h.at(s, 'f2') + 0.3, 'paper', { gain: 0.3 }],
    ...[0, 1, 2, 3].map(i => [s => h.fr(s, 'f3', 0.3 + 0.18 * i) - 0.05, 'pop', { f: 560 + i * 70, gain: 0.22 }]),
    [s => h.wS(s, 'most', 'लड्डू', 2.6) - 0.05, 'tap', { gain: 0.35 }], [s => h.wS(s, 'most', 'लाल', 3.2) - 0.05, 'tap', { gain: 0.35 }],
    [s => h.wS(s, 'wrong', 'ग़लत', 0.5) - 0.05, 'impact', { gain: 0.6 }], [s => h.wS(s, 'wrong', 'रिसर्च', 1.5) - 0.05, 'pop', { f: 480, gain: 0.25 }],
    [s => h.wS(s, 'sol1', 'पलटना', 1.4) - 0.1, 'swish', { gain: 0.3 }], [s => h.fr(s, 'sol1', 0.5) - 0.05, 'chime', { gain: 0.5 }],
    [s => h.fr(s, 'sol2', 0.35) - 0.05, 'slap', { gain: 0.3 }],
    [s => h.fr(s, 'st1', 0.18) - 0.1, 'swish', { gain: 0.3 }], [s => h.fr(s, 'st1', 0.55) - 0.05, 'slap', { gain: 0.3 }],
    [s => h.wS(s, 'st2', 'पीछे', 0.6) - 0.1, 'swish', { gain: 0.3 }], [s => h.fr(s, 'st2', 0.4) - 0.05, 'chime', { gain: 0.5 }],
    [s => h.wS(s, 'st2', 'टूट', 1.7) - 0.1, 'glitch', { gain: 0.35 }], [s => h.wS(s, 'st2', 'टूट', 1.7), 'impact', { gain: 0.45 }],
    [s => h.fr(s, 'st2', 0.76), 'chime', { gain: 0.9 }], [s => h.fr(s, 'st2', 0.76), 'sparkle', { gain: 0.8 }],
    [s => h.wS(s, 'recap', 'सके', 2.6) - 0.1, 'cheer', { dur: 2.0, gain: 0.1 }],
  ],
});
export default R.story;
export const { K } = R;
export { LINES };
