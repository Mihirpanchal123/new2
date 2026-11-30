// सूखते तरबूज़: unique riddle #07 of "एक मौका" (scripts/riddles-ek-mauka-unique.md), the #06 B short-gate format (shortReel).
// The potato paradox: 100 kg of watermelons, 99% water, dry in the sun to 98% water. Weight now? Trap: 99 kg. Answer: 50 kg
// (the pulp, 1 kg, never dries: at 98% water it is 2% of the total → 50 kg).
// Make it:  node make.mjs --reel=riddle7
import { W, H, clamp, lerp, seg, ease, E, rng, lin, rr, ell, circ, poly, person, cel, S, INK, glow, W_ } from '../paw.mjs';
import { flashRed, cross } from '../riddle.mjs';
import { tag, topTag, flipC, redStamp, confetti, mascots, classBg, chalk, chalkCircle, logicTitle, rewindFx, GATE_LINES, HOLD_LINE, outroBits,
  NAV, GOLD, RED, GRN, PAPER, EN, questionFrame, CREAM, shortReel, CMT_NUM } from '../riddlekit.mjs';

// ---------------------------------------------------------------- the script
const LINES = [
  { id: 'hook', text: 'तरबूज़ का पानी बस 1% सूखा… तो वज़न कितना बचा?', gap: 1.2 },   // the REWIND plays in this gap
  { id: 'f1', text: 'मंडी में 100 किलो तरबूज़ रखे हैं।', gap: 0.15 },
  { id: 'f2', text: 'इनमें 99% पानी है।', gap: 0.15 },
  { id: 'f3', text: 'दिन भर धूप में पड़े रहे, और पानी घटकर रह गया 98%।', gap: 0.15 },
  { id: 'q', text: 'तो सवाल ये है, अब तरबूज़ों का वज़न कितना है?', gap: 0.15 },
  { id: 'most', text: 'ध्यान से सोचना, ज़्यादातर लोग कहते हैं— 99 किलो, बस 1 किलो पानी उड़ा।', gap: 0.15 },
  { id: 'wrong', text: 'पर ये जवाब बहुत दूर है।', gap: 0.15 },
  ...GATE_LINES({ short: true, cmt: CMT_NUM }),
  { id: 'sol1', text: 'अब देखते हैं। पानी के अलावा जो गूदा है, वो सूखता नहीं। 100 का एक प्रतिशत— बस 1 किलो।', gap: 0.15 },
  { id: 'sol2', text: 'और वो 1 किलो, कहीं नहीं गया।', gap: 0.15 },
  { id: 'st1', text: 'अब पानी 98%, यानी गूदा 2%। मतलब वही 1 किलो, अब पूरे वज़न का 2% है।', gap: 0.15 },
  { id: 'st2', text: 'और जिसका 2%, 1 किलो हो… वो पूरा है— 50 किलो!', gap: 0.15 },
  HOLD_LINE(),
  { id: 'recap', text: 'पानी सिर्फ़ 1% घटा… और वज़न आधा हो गया।', gap: 0.15 },
  { id: 'outro', text: 'तो तुमने भी 99 बोला था? कमेंट्स में बताओ, और ये उस दोस्त को भेजो जो ख़ुद को गणित का टॉपर समझता है।', gap: 0.3 },
];

// ---------------------------------------------------------------- the set: a summer mandi, a thela of watermelons, the hanging scale
const SELLER = { skin: '#a8714a', hair: '#2a2224', hairStyle: 'neat', top: '#efe9d6', jacket: null, pants: '#5a4a3a', shoes: '#4a3424', sole: '#2a1c14' };
const DIAL = [432, 520], DR = 50;   // the scale's dial (centre, radius): the motif
function melon(c, x, y, r) {
  cel(c, () => ell(c, x, y, r * 1.12, r), '#3f9b46', '#2c7434', [r * 0.12, 0], 2.2);
  c.save(); ell(c, x, y, r * 1.12, r); c.clip(); c.strokeStyle = '#256a2d'; c.lineWidth = r * 0.16;
  for (const d of [-0.6, -0.2, 0.2, 0.6]) { c.beginPath(); c.ellipse(x + d * r, y, r * 0.18, r, 0, 0, Math.PI * 2); c.stroke(); }
  c.restore();
  c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, x - r * 0.42, y - r * 0.45, r * 0.26, r * 0.14); c.fill();
}
function sky(c, t, heat) {
  c.fillStyle = lin(c, 0, 0, 0, 600, [[0, lerp2('#8fd3f4', '#f7c56a', heat)], [1, lerp2('#ffe9b0', '#ffd27a', heat)]]); c.fillRect(0, 0, W, 600);
  // the sun (it swells in the hot afternoon)
  const sr = 30 + 8 * heat, sx = 64, sy = 408;
  glow(c, sx, sy, 120 + 60 * heat, '#fff1a0', 0.55 + 0.25 * heat);
  c.save(); c.translate(sx, sy); c.rotate(t * 0.3); c.strokeStyle = '#f7b733'; c.lineWidth = 4; c.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.beginPath(); c.moveTo(Math.cos(a) * (sr + 8), Math.sin(a) * (sr + 8)); c.lineTo(Math.cos(a) * (sr + 20), Math.sin(a) * (sr + 20)); c.stroke(); }
  c.restore(); cel(c, () => circ(c, sx, sy, sr), '#ffd84a', '#f4b028', [3, 0], 2.4);
}
function lerp2(a, b, k) {   // two hex colours
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join('');
}
function stalls(c) {   // the mandi stalls behind
  const cols = [['#e85d4a', '#fff3df'], ['#2a9d8f', '#fff3df'], ['#f4a940', '#fff3df']];
  [[-10, 170], [150, 160], [300, 150]].forEach(([x, w], i) => {
    c.fillStyle = '#c9915a'; c.fillRect(x + 8, 470, w - 16, 110);
    c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(x + 8, 470, w - 16, 12);
    for (let j = 0; j < 7; j++) { c.fillStyle = cols[i][j % 2]; poly(c, [[x + j * w / 7, 440], [x + (j + 1) * w / 7, 440], [x + (j + 1) * w / 7 + 4, 474], [x + j * w / 7 + 4, 474]]); c.fill(); }
    c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(x, 440, w, 34);
    for (let j = 0; j < 4; j++) { const r = rng(i * 9 + j); c.fillStyle = ['#e84a3a', '#f4c430', '#8bc34a', '#ff9f43'][j]; circ(c, x + 24 + j * (w - 40) / 3, 560 + r() * 6, 9); c.fill(); }
  });
  c.fillStyle = lin(c, 0, 580, 0, H, [[0, '#e6b878'], [1, '#c98f4f']]); c.fillRect(0, 580, W, H - 580);
  c.strokeStyle = 'rgba(120,70,30,0.15)'; c.lineWidth = 2; for (let i = 0; i < 12; i++) { const r = rng(i * 5 + 3); c.beginPath(); c.moveTo(r() * W, 620 + r() * 320); c.lineTo(r() * W + 30, 620 + r() * 320); c.stroke(); }
}
function cart(c, t, o = {}) {
  // handles, wheels, platform, then the pile of watermelons (a pyramid of 5 rows)
  c.strokeStyle = INK; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(40, 712); c.lineTo(-10, 690); c.stroke(); c.strokeStyle = '#8b5a2b'; c.lineWidth = 5; c.stroke();
  for (const wx of [92, 262]) { cel(c, () => circ(c, wx, 770, 34), '#5a3a22', '#3e2616', [2, 0], 2.6); c.strokeStyle = '#c9a060'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI + t * 0; c.beginPath(); c.moveTo(wx + Math.cos(a) * 30, 770 + Math.sin(a) * 30); c.lineTo(wx - Math.cos(a) * 30, 770 - Math.sin(a) * 30); c.stroke(); } circ(c, wx, 770, 7); c.fillStyle = '#c9a060'; c.fill(); }
  cel(c, () => rr(c, 36, 700, 276, 30, 4), '#b5652f', '#93501f', [0, 4], 2.6);
  const rows = [[5, 674], [4, 628], [3, 584], [2, 541], [1, 500]];
  const dry = o.dry || 0;
  rows.forEach(([n, y], ri) => { for (let i = 0; i < n; i++) { const x = 174 - (n - 1) * 25 + i * 50; melon(c, x, y, 26 - dry * 6); } });
  if (o.slice) {   // a cut slice on the front of the cart (the water inside)
    c.save(); c.translate(200, 712); cel(c, () => { c.beginPath(); c.arc(0, 0, 26, Math.PI, 0); c.closePath(); }, '#ef4b5b', '#c9303f', [0, 2], 2); c.strokeStyle = '#3f9b46'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 26, Math.PI, 0); c.stroke();
    c.fillStyle = INK; for (const [dx, dy] of [[-12, -8], [0, -14], [12, -8]]) { ell(c, dx, dy, 2, 3); c.fill(); } c.restore();
  }
  // heat shimmer over the pile
  if (o.heat > 0) { c.save(); c.globalAlpha = o.heat * 0.6; c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2.5; for (let i = 0; i < 4; i++) { c.beginPath(); for (let k = 0; k < 9; k++) { const y = 470 - k * 7 - ((t * 30) % 14), x = 120 + i * 36 + Math.sin(k * 0.9 + t * 4 + i) * 6; k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.restore(); }
}
// the hanging scale: kg = the needle (null = a nervous wobble), held = melons in the net
function scale(c, t, kg) {
  // the stand: a pole, a beam, a chain
  c.lineCap = 'round';
  for (const [col, w] of [[INK, 12], ['#8b5a2b', 8]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(512, 880); c.lineTo(512, 446); c.lineTo(420, 446); c.stroke(); }
  c.strokeStyle = '#6b6b6b'; c.lineWidth = 3; c.beginPath(); c.moveTo(DIAL[0], 446); c.lineTo(DIAL[0], DIAL[1] - DR); c.stroke();
  const [x, y] = DIAL;
  cel(c, () => circ(c, x, y, DR + 6), '#c0392b', '#962d22', [3, 0], 2.6);
  circ(c, x, y, DR); c.fillStyle = '#fffaf0'; c.fill();
  const ang = v => -Math.PI * 0.75 + clamp(v / 100) * Math.PI * 1.5 - Math.PI / 2;
  c.strokeStyle = NAV; for (let v = 0; v <= 100; v += 10) { const a = ang(v), r0 = v % 50 ? DR - 8 : DR - 13; c.lineWidth = v % 50 ? 1.6 : 3; c.beginPath(); c.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); c.lineTo(x + Math.cos(a) * (DR - 3), y + Math.sin(a) * (DR - 3)); c.stroke(); }
  c.font = `900 11px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (const v of [0, 50, 100]) { const a = ang(v); c.fillText(String(v), x + Math.cos(a) * (DR - 22), y + Math.sin(a) * (DR - 22)); }
  c.font = `900 12px ${EN}`; c.fillText('KG', x, y - 18);
  const v = kg == null ? 62 + Math.sin(t * 7) * 22 : kg, a = ang(v);
  c.strokeStyle = '#d32f2f'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(x - Math.cos(a) * 8, y - Math.sin(a) * 8); c.lineTo(x + Math.cos(a) * (DR - 9), y + Math.sin(a) * (DR - 9)); c.stroke();
  circ(c, x, y, 5); c.fillStyle = NAV; c.fill();
  // the hook and a net bag of melons under the dial
  c.strokeStyle = '#6b6b6b'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + DR + 6); c.lineTo(x, y + DR + 22); c.stroke();
  melon(c, x - 16, y + DR + 46, 20); melon(c, x + 17, y + DR + 50, 19);
  c.strokeStyle = 'rgba(240,230,200,0.9)'; c.lineWidth = 1.4; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(x, y + DR + 22); c.lineTo(x + i * 14, y + DR + 70); c.stroke(); }
}
function seller(c, t, mood, o = {}) {
  const expr = { calm: 'confident', smug: 'smug', shock: 'surprised', happy: 'happy', hot: 'tired' }[mood] || 'confident';
  const faint = o.faint || 0;
  person(c, { x: 340, y: 868, h: 250, t, flip: -1, style: SELLER, seed: 4,
    pose: { lean: -0.05 - faint * 0.35, headTilt: faint * 0.3, armF: mood === 'hot' ? [2.3, -1.9] : faint > 0 ? [1.6, 0.4] : [0.4, 0.5], armB: faint > 0 ? [1.4, 0.3] : [0.2, 0.3] },
    face: { expr, look: [-1, 0.05], talk: o.talk || 0 } });
  if (mood === 'hot') for (let i = 0; i < 2; i++) { const p = ((t * 0.9 + i * 0.5) % 1); c.save(); c.globalAlpha = 1 - p; c.fillStyle = '#7fd0ff'; ell(c, 318 + i * 26, 640 + p * 30, 3.5, 5); c.fill(); c.restore(); }
}
// the water bar: water% vs pulp% (the pulp sliver drawn wider than true so it can be seen)
function waterBar(c, t, k, water, o = {}) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); const s = ease.back(clamp(k)); c.translate(W / 2, 300); c.scale(s, s);
  const w = 400, h = 42, pulpW = (100 - water) * 14;
  c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowOffsetY = 4; c.shadowBlur = 7; rr(c, -w / 2 - 6, -h / 2 - 6, w + 12, h + 12, 12); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
  rr(c, -w / 2, -h / 2, w - pulpW, h, 8); c.fillStyle = '#3d8bd9'; c.fill();
  rr(c, w / 2 - pulpW, -h / 2, pulpW, h, 8); c.fillStyle = '#ef4b5b'; c.fill();
  c.strokeStyle = NAV; c.lineWidth = 3; rr(c, -w / 2, -h / 2, w, h, 8); c.stroke();
  c.font = `900 20px ${EN}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff'; c.fillText(`WATER ${Math.round(water)}%`, -w / 2 + 14, 2);
  c.textAlign = 'center'; c.fillStyle = NAV; c.font = `900 15px ${EN}`; c.fillText(`PULP ${Math.round(100 - water)}%`, w / 2 - pulpW / 2, h / 2 + 18);
  c.restore();
}
// the whole stage. o: kg (needle; null = wobble), mood (seller), heat 0..1, dry 0..1, faint, slice
function stage(c, t, o = {}) {
  sky(c, t, o.heat || 0); stalls(c);
  if (o.seller !== false) seller(c, t, o.mood || 'calm', o);
  cart(c, t, o);
  scale(c, t, o.kg === undefined ? 100 : o.kg);
}
const stageEmpty = (c, t) => stage(c, t, { seller: false, kg: 100 });

// ---------------------------------------------------------------- frame 1: the riddle in Hindi (also the cover and the loop target)
const Q_LINES = [
  [['100 किलो तरबूज़, 99% पानी… धूप में सूखकर 98%', CREAM]],
  [['पानी बस ', CREAM], ['1%', GOLD], [' सूखा…', CREAM]],
  [['अब वज़न ', CREAM], ['कितना', GOLD], ['?', CREAM]],
];
function hookFrame(c, t, L) {
  stage(c, t, { kg: null, mood: 'hot', heat: 0.6, slice: true });
  questionFrame(c, Q_LINES, 1, { series: 'एक मौका · पहेली #07', y: 262, size: 64, sizes: [27, 64, 64] });
  mascots(c, t, 'think');
}

// ---------------------------------------------------------------- scenes
function sSetup(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id), rw0 = Bn('hook') + 0.02, rw1 = A('f1') + 0.05;
  const k = id => seg(t, A(id) - 0.1, A(id) + 0.2) * (1 - seg(t, Bn(id) + 0.05, Bn(id) + 0.2));
  if (t < rw0) { hookFrame(c, t, L); return; }
  const inQ = t >= A('q') - 0.1, inMost = t >= A('most') - 0.1, inWrong = t >= A('wrong') - 0.1;
  const heat = seg(t, A('f3'), A('f3') + 1.5) * (1 - seg(t, A('q'), A('q') + 1.0) * 0.4);
  const w99 = W_(L, 'most', '99', 2.8), wp = W_(L, 'wrong', 'दूर', 0.9);
  const kg = inMost && t > w99 - 0.1 ? lerp(62, 99, ease.out(seg(t, w99 - 0.1, w99 + 0.5))) : inQ ? null : 100;
  stage(c, t, { kg, heat, mood: inWrong && t > wp ? 'smug' : t >= A('f3') && !inQ ? 'hot' : inQ ? 'calm' : 'calm', slice: t >= A('f2') - 0.1 });
  if (rewindFx(c, t, rw0, rw1)) { flipC(c, W / 2, 222, 'KG', '100', 1); mascots(c, t, 'shock'); return; }
  // the labels
  topTag(c, ['100 KG', 'WATERMELONS'], k('f1'));
  topTag(c, '99% WATER', k('f2'), { kind: 'tape' });
  topTag(c, ['A DAY IN THE SUN…', 'NOW 98% WATER'], k('f3'), { size: 23 });
  topTag(c, ['WEIGHT NOW', '= ?? KG'], k('q'), { kind: 'tape', cols: [NAV, RED] });
  topTag(c, '“99 KG”', seg(t, A('most') - 0.1, A('most') + 0.2) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.25)), { size: 28 });
  // the counter: 100 → ?? → 99
  if (t >= A('f1') - 0.1) { const str = inMost && t > w99 - 0.1 ? '99' : inQ ? '??' : '100'; flipC(c, W / 2, 222, 'KG', str, seg(t, A('f1') - 0.1, A('f1') + 0.2), { chg: str === '??' ? t - (A('q') - 0.1) : str === '99' ? t - (w99 - 0.1) : undefined, col: str === '??' ? '#ff8a80' : '#ffffff' }); }
  // the water bar: 99/1, then 98/2 in the sun; it leaves at the question
  const wb = seg(t, A('f2') - 0.1, A('f2') + 0.3) * (1 - seg(t, A('q') - 0.1, A('q') + 0.2));
  waterBar(c, t, wb, lerp(99, 98, ease.inOut(seg(t, W_(L, 'f3', 'घटकर', 1.6) - 0.1, W_(L, 'f3', 'घटकर', 1.6) + 0.8))));
  // "?" marks around the scale at the question
  const qk = k('q'); if (qk > 0) [[372, 470], [496, 520], [380, 590], [492, 610]].forEach(([x, y], i) => { const p = seg(t, A('q') + i * 0.15, A('q') + i * 0.15 + 0.3) * qk; if (p <= 0) return; c.save(); c.translate(x, y + Math.sin(t * 3 + i) * 5); const s = ease.back(clamp(p)); c.scale(s, s); tag(c, 0, 0, '?', 1, { kind: 'white', size: 28 }); c.restore(); });
  redStamp(c, W / 2, 300, 'WRONG!', seg(t, wp - 0.05, wp + 0.25) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2)));
  flashRed(c, t, wp, 0.3);
  mascots(c, t, inWrong && t > wp && t < Bn('wrong') + 0.2 ? 'shock' : inQ ? 'think' : 'calm');
}
// the chalkboard: 100 = 99 water + 1 pulp → the pulp stays 1 kg → 1 kg = 2% → 50 kg
function sClass(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id), fr = (id, f) => A(id) + (Bn(id) - A(id)) * f;
  classBg(c, t);
  const s1 = A('sol1'), st1 = A('st1');
  logicTitle(c, t, s1);
  const clear = 1 - seg(t, st1 - 0.25, st1);
  if (clear > 0) {
    c.save(); c.globalAlpha = clear;
    const bk = seg(t, fr('sol1', 0.3), fr('sol1', 0.5));
    if (bk > 0) {   // the bar: 99 water + 1 pulp
      c.save(); c.globalAlpha *= bk; c.lineWidth = 4; c.strokeStyle = '#f4f1e8';
      c.fillStyle = 'rgba(100,170,240,0.35)'; c.fillRect(70, 170, 360, 60); c.strokeRect(70, 170, 360, 60);
      c.fillStyle = 'rgba(239,75,91,0.55)'; c.fillRect(430, 170, 40, 60); c.strokeRect(430, 170, 40, 60); c.restore();
      chalk(c, '99 KG WATER', 250, 200, 26, bk, { col: '#bfe3ff' });
    }
    const pk = seg(t, fr('sol1', 0.72), fr('sol1', 0.9));
    chalk(c, '1 KG PULP', 410, 262, 24, pk, { col: '#ff9aa4' });
    chalk(c, '100 = 99 + 1', W / 2, 318, 34, seg(t, fr('sol1', 0.85), fr('sol1', 1.0)));
    chalkCircle(c, 450, 200, 44, '', '#9be7a8', seg(t, A('sol2') + 0.1, A('sol2') + 0.6), { fill: 'rgba(155,231,168,0.06)' });
    chalk(c, 'STILL 1 KG!', W / 2, 368, 30, seg(t, A('sol2') + 0.4, A('sol2') + 0.9), { col: '#9be7a8' });
    c.restore();
  }
  tag(c, W / 2, 470, 'PULP NEVER DRIES', seg(t, A('sol2'), A('sol2') + 0.3) * (1 - seg(t, fr('st2', 0.6), fr('st2', 0.75))), { kind: 'tape', size: 24 });
  // st1: water 98% → pulp 2% → 1 kg = 2%
  chalk(c, 'WATER 98%  →  PULP 2%', W / 2, 172, 28, seg(t, st1 + 0.1, st1 + 0.6));
  chalk(c, '1 KG = 2%', W / 2, 236, 44, seg(t, fr('st1', 0.6), fr('st1', 0.8)), { col: GOLD });
  // st2: 2% = 1 kg → 100% = 50 kg
  const ans = W_(L, 'st2', '50', 3.0);
  chalk(c, '1 KG ÷ 2%', W / 2, 296, 30, seg(t, A('st2') + 0.2, fr('st2', 0.5)));
  const ak = seg(t, ans - 0.1, ans + 0.4);
  chalk(c, '= 50 KG', W / 2, 352, 44, ak, { col: '#9be7a8' });
  if (ak > 0) { c.save(); c.globalAlpha = clamp(ak * 2); c.strokeStyle = '#9be7a8'; c.lineWidth = 4; rr(c, W / 2 - 110, 322, 220, 60, 26); c.stroke(); c.restore(); }
  tag(c, W / 2, 478, ['ANSWER:', '50 KG'], seg(t, ans + 0.3, ans + 0.55), { kind: 'green', size: 28 });
  mascots(c, t, t > ans + 0.3 ? 'happy' : 'think', 870);
}
// recap: the needle drops 100 → 50, 1% → HALF!, the seller faints
function sRecap(c, t, L) {
  const a = L.a('recap'), ha = W_(L, 'recap', 'आधा', 2.0);
  const kg = lerp(100, 50, ease.inOut(seg(t, ha - 0.6, ha + 0.2)));
  stage(c, t, { kg, mood: t > ha ? 'shock' : 'calm', faint: E(t, ha, ha + 0.6), heat: 0.4, dry: E(t, ha - 0.6, ha + 0.2), slice: true });
  topTag(c, ['ONLY 1% WATER LOST…', 'WEIGHT HALVED!'], seg(t, a, a + 0.25), { kind: 'tape', size: 23 });
  flipC(c, W / 2, 222, 'KG', t > ha - 0.2 ? '50' : '100', 1, { chg: t > ha - 0.2 ? t - (ha - 0.2) : undefined });
  confetti(c, t, ha);
  mascots(c, t, t > ha ? 'happy' : 'think');
}
function sOutro(c, t, L) {
  stage(c, t, { kg: 50, mood: 'shock', faint: 1, dry: 1, slice: true });
  outroBits(c, t, L, '“99 KG?”', { bub: [[110, 380], [140, 450], [300, 400], [250, 470]], btnY: 300 });
}

// ---------------------------------------------------------------- the reel
const R = shortReel({
  LINES, slug: 'ek-mauka-07-tarbooz', bg: '#e6b878', stageEmpty,
  scenes: { hook: hookFrame, setup: sSetup, cls: sClass, recap: sRecap, outro: sOutro },
  ambience: tl => [{ type: 'crowd', from: 0, to: tl.total, gain: 0.04 }, { type: 'birds', from: 0, to: tl.total, gain: 0.03 }],
  sfx: h => [
    [s => h.at(s, 'f1') + 0.2, 'metal', { gain: 0.2 }],
    [s => h.wS(s, 'f3', 'घटकर', 1.6), 'riser', { dur: 0.8, gain: 0.15 }],
    [s => h.wS(s, 'most', '99', 2.8) - 0.1, 'pop', { f: 600, gain: 0.25 }],
    [s => h.wS(s, 'wrong', 'दूर', 0.9) - 0.05, 'impact', { gain: 0.6 }],
    [s => h.fr(s, 'sol1', 0.3), 'scribble', { n: 6, gain: 0.07 }], [s => h.fr(s, 'sol1', 0.72), 'scribble', { n: 5, gain: 0.07 }], [s => h.at(s, 'sol2') + 0.2, 'scribble', { n: 5, gain: 0.07 }],
    [s => h.at(s, 'st1') + 0.1, 'scribble', { n: 6, gain: 0.07 }], [s => h.fr(s, 'st1', 0.6), 'scribble', { n: 5, gain: 0.07 }], [s => h.at(s, 'st2') + 0.2, 'scribble', { n: 5, gain: 0.07 }],
    [s => h.wS(s, 'st2', '50', 3.0), 'chime', { gain: 0.9 }], [s => h.wS(s, 'st2', '50', 3.0), 'sparkle', { gain: 0.8 }],
    [s => h.wS(s, 'recap', 'आधा', 2.0) - 0.5, 'whoosh', { dur: 0.6, gain: 0.2 }], [s => h.wS(s, 'recap', 'आधा', 2.0), 'thud', { gain: 0.4 }], [s => h.wS(s, 'recap', 'आधा', 2.0) + 0.1, 'cheer', { dur: 2.0, gain: 0.1 }],
  ],
});
export default R.story;
export const { K } = R;
export { LINES };
