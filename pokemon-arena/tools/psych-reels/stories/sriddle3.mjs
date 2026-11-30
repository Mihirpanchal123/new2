// दो पहरेदार (एक झूठा): riddle #03 of "एक मौका", in the user's reference format (Downloads/example2.mp4; memory
// reference-riddle-reel), built on the shared kit riddlekit.mjs, like #01 v3 (stories/sriddle1.mjs).
// Two doors out of an old fort: LEFT = the way out, RIGHT = a deep stepwell. Twin guards, one always tells the truth, one
// always lies, ONE question. Trap: "which way is out?" (the liar sends you to the stepwell). Answer: ask either guard "which
// door would the OTHER guard call the way out?". Both say RIGHT (the wrong door), so take LEFT.
// Make it:  node make.mjs --reel=riddle3
import { W, H, clamp, lerp, seg, ease, E, rng, mix, rgba, lin, rad, rr, ell, circ, poly, title, person, walk, handAt, joints, cel, S, impact,
  INK, CORAL, AMBER, TEAL, glow, prepLines, W_ } from '../paw.mjs';
import { vhs, flashRed, flashCol } from '../riddle.mjs';
import { tag, topTag, flipC, redStamp, bubbles, confetti, mascots, classBg, chalk, chalkCircle, logicTitle, rewindTag, rewindFx, GATE_LINES, HOLD_LINE,
  gateScenes, outroBits, makeDraw, commonSfx, LS, RIDDLE_BASE, shotBase, NAV, GOLD, RED, GRN, PAPER, EN, DEVA, two } from '../riddlekit.mjs';

// ---------------------------------------------------------------- the script (casual "तुम" host)
const LINES = [
  { id: 'hook', text: 'एक पुराने किले से बाहर निकलने के लिए, दो दरवाज़े हैं।', gap: 0.15 },
  { id: 'rule1', text: 'एक दरवाज़ा बाहर जाता है, दूसरा एक गहरी बावड़ी में।', gap: 0.15 },
  { id: 'rule2', text: 'दोनों पर एक-एक पहरेदार है, और दोनों बिल्कुल एक जैसे दिखते हैं।', gap: 0.15 },
  { id: 'rule3', text: 'एक हमेशा सच बोलता है, दूसरा हमेशा झूठ। और तुम सिर्फ़ एक सवाल पूछ सकते हो।', gap: 0.15 },
  { id: 'q', text: 'तो सवाल ये है, कौन-सा एक सवाल पूछोगे, जिससे सही दरवाज़ा पता चले?', gap: 0.15 },
  { id: 'most', text: 'ध्यान से सोचना, ज़्यादातर लोग सीधा पूछते हैं— बाहर का रास्ता कौन-सा है?', gap: 0.15 },
  { id: 'wrong', text: 'पर अगर वो झूठा निकला, तो वो तुम्हें सीधा बावड़ी में भेज देगा।', gap: 0.15 },
  ...GATE_LINES(),
  { id: 'sol1', text: 'अब देखते हैं। हमें ऐसा सवाल चाहिए, जिसका जवाब दोनों से एक ही आए।', gap: 0.15 },
  { id: 'sol2', text: 'तो उल्टा सोचो— एक से, दूसरे के बारे में पूछो।', gap: 0.15 },
  { id: 'st1', text: 'किसी से भी पूछो— दूसरा पहरेदार, बाहर का कौन-सा दरवाज़ा बताएगा?', gap: 0.15 },
  { id: 'st2', text: 'अगर ये सच्चा है, तो झूठे का गलत जवाब ईमानदारी से बताएगा। अगर ये झूठा है, तो सच्चे का सही जवाब उल्टा कर देगा।', gap: 0.15 },
  { id: 'st3', text: 'दोनों बार जवाब गलत दरवाज़ा ही आता है। तो उसका उल्टा चुनो!', gap: 0.15 },
  HOLD_LINE(),
  { id: 'recap', text: 'यानी जो दरवाज़ा वो बताए, तुम दूसरे से निकल जाओ। और बाहर— खुली हवा।', gap: 0.15 },
  { id: 'outro', text: 'तो क्या तुम भी सीधा रास्ता पूछने वाले थे? कमेंट्स में बताओ, और देखो कल किसका नाम आता है।', gap: 0.3 },
];
const K = prepLines(LINES);
const RW0 = 1.0, RW1 = 1.75;

// ---------------------------------------------------------------- the set: a fort courtyard at night, two arched doors
const DOOR = { L: 150, R: 390 }, DY = 640, DW = 124, DH = 250;   // door centres, sill y, width, height
const GUARD = { skin: '#a9714c', hair: '#1a1416', top: '#efe2c4', jacket: '#b0302a', kurta: true, pants: '#e8dfcc', shoes: '#3a2a20', sole: '#2a1c14', hairStyle: 'neat' };
function sky(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, 330, [[0, '#13295a'], [1, '#3e66ad']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { const r = rng(i * 7 + 3); c.fillStyle = `rgba(255,255,255,${0.35 + 0.5 * r() * (0.7 + 0.3 * Math.sin(t * 2 + i))})`; circ(c, r() * W, r() * 250, 0.9 + r() * 0.9); c.fill(); }
  glow(c, 470, 300, 120, '#fff3c4', 0.3); circ(c, 470, 300, 22); c.fillStyle = '#fff3c4'; c.fill();
}
// what is behind each door: LEFT = moonlit fields, RIGHT = the stepwell going down into black water
function beyond(c, t, side, x0, y0, w, h) {
  c.save(); c.beginPath(); archPath(c, x0, y0, w, h); c.clip();
  if (side === 'L') {
    c.fillStyle = lin(c, 0, y0, 0, y0 + h, [[0, '#2c4f8f'], [0.55, '#5a86c8'], [0.56, '#3f8a55'], [1, '#2f6f43']]); c.fillRect(x0, y0, w, h);
    circ(c, x0 + w * 0.7, y0 + h * 0.3, 12); c.fillStyle = '#fff3c4'; c.fill();
    c.fillStyle = '#2f6f43'; poly(c, [[x0, y0 + h * 0.58], [x0 + w * 0.4, y0 + h * 0.5], [x0 + w, y0 + h * 0.6], [x0 + w, y0 + h], [x0, y0 + h]]); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 1.5; for (let i = 0; i < 8; i++) { const r = rng(i + 40); c.beginPath(); c.moveTo(x0 + r() * w, y0 + h * (0.7 + r() * 0.25)); c.lineTo(x0 + r() * w + 3, y0 + h * (0.66 + r() * 0.25)); c.stroke(); }
  } else {
    c.fillStyle = '#0b1220'; c.fillRect(x0, y0, w, h);
    for (let i = 0; i < 7; i++) { const yy = y0 + h * 0.35 + i * h * 0.09, ww = w * (0.95 - i * 0.1); cel(c, () => rr(c, x0 + (w - ww) / 2, yy, ww, h * 0.05, 2), mix('#8d7a62', '#0b1220', i * 0.12), '#5a4c3c', [0, 2], 1.4); }
    c.fillStyle = '#05080f'; ell(c, x0 + w / 2, y0 + h * 0.97, w * 0.35, h * 0.08); c.fill();
    c.strokeStyle = 'rgba(140,180,255,0.35)'; c.lineWidth = 1.5; for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(x0 + w / 2, y0 + h * 0.97, (8 + ((t * 18 + i * 10) % 30)), 3, 0, 0, Math.PI * 2); c.stroke(); }
  }
  c.restore();
}
function archPath(c, x0, y0, w, h) { c.moveTo(x0, y0 + h); c.lineTo(x0, y0 + w / 2); c.arc(x0 + w / 2, y0 + w / 2, w / 2, Math.PI, 0); c.lineTo(x0 + w, y0 + h); c.closePath(); }
// one door: open 0..1 (the panel swings inwards: drawn narrowing to the hinge side)
function door(c, t, side, open = 0, label = 0) {
  const cx = DOOR[side], x0 = cx - DW / 2, y0 = DY - DH;
  cel(c, () => { c.beginPath(); archPath(c, x0 - 12, y0 - 12, DW + 24, DH + 12); }, '#8a7356', '#6a5640', [4, 0], 2.6);   // the stone frame
  c.fillStyle = '#0a0d16'; c.beginPath(); archPath(c, x0, y0, DW, DH); c.fill();
  if (open > 0) beyond(c, t, side, x0, y0, DW, DH);
  const pw = DW * (1 - 0.86 * ease.inOut(clamp(open)));
  c.save(); c.beginPath(); archPath(c, x0, y0, DW, DH); c.clip();
  const px = side === 'L' ? x0 : x0 + DW - pw;
  cel(c, () => rr(c, px, y0, pw, DH, 2), '#7a4a26', '#5a3418', [3, 0], 2.2);
  if (pw > 20) { c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 2; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(px + pw * i / 4, y0); c.lineTo(px + pw * i / 4, DY); c.stroke(); }
    c.fillStyle = '#3a3e48'; for (const yy of [y0 + 60, DY - 60]) c.fillRect(px, yy, pw, 9);
    circ(c, side === 'L' ? px + pw - 16 : px + 16, y0 + DH * 0.6, 6); c.fillStyle = '#d9a640'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.5; c.stroke(); }
  c.restore();
  // plaque above the door (LEFT / RIGHT)
  c.save(); c.font = `900 15px ${EN}`; const tx = side === 'L' ? 'LEFT' : 'RIGHT', tw = c.measureText(tx).width + 18;
  rr(c, cx - tw / 2, y0 - 46, tw, 24, 5); c.fillStyle = PAPER; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(tx, cx, y0 - 33); c.restore();
  if (label > 0) tag(c, cx, y0 + 70, side === 'L' ? 'OUT' : 'STEPWELL', label, { kind: side === 'L' ? 'green' : 'red', size: 20 });
}
function fortBase(c, t) {
  sky(c, t);
  // the wall with battlements
  c.fillStyle = '#b8925e'; c.fillRect(0, 300, W, DY - 300);
  for (let x = 0; x < W; x += 54) { c.fillStyle = '#b8925e'; c.fillRect(x, 270, 34, 32); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 2; c.strokeRect(x, 270, 34, 32); }
  c.strokeStyle = 'rgba(80,50,20,0.25)'; c.lineWidth = 2;
  for (let r = 0; r < 12; r++) { const y = 300 + r * 28; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (let x = (r % 2) * 30; x < W; x += 60) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 28); c.stroke(); } }
  c.fillStyle = 'rgba(20,30,60,0.18)'; c.fillRect(0, 300, W, DY - 300);
  // the courtyard floor
  c.fillStyle = lin(c, 0, DY, 0, H, [[0, '#7a6a58'], [1, '#5a4c3e']]); c.fillRect(0, DY, W, H - DY);
  c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 2; for (let i = 0; i < 8; i++) { const y = DY + 20 + i * i * 6; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  // torches on the wall
  for (const x of [30, 270, 510]) { c.fillStyle = '#3a2a1a'; c.fillRect(x - 3, 420, 6, 30); const f = 0.85 + 0.15 * Math.sin(t * 11 + x); poly(c, [[x - 7, 422], [x, 400 - 6 * f], [x + 7, 422]]); c.fillStyle = '#ffb347'; c.fill(); glow(c, x, 410, 70, '#ffb347', 0.35 * f); }
}
// a guard: turban, moustache, red coat, a lantern in the front hand (x, y = feet, flip = facing)
function guard(c, t, x, y, h, flip, o = {}) {
  const P = { x, y, h, t, flip, style: GUARD, pose: { armF: [0.55, -0.25], handF: 'fist', armB: [-0.05, 0.12], ...(o.pose || {}) }, face: { expr: o.expr || 'neutral', look: [1, 0.05] }, seed: o.seed || 1 };
  person(c, P);
  const J = joints(P), hu = 16 * J.u, Lw = Math.max(1.7, 2.7 * h / 500) / hu;
  c.save(); c.translate(x, y); if (flip < 0) c.scale(-1, 1); c.translate(J.head[0], J.head[1]); c.rotate(J.lean); c.scale(hu, hu);
  cel(c, () => { c.beginPath(); c.ellipse(0.02, -0.36, 0.56, 0.36, 0, Math.PI * 0.95, Math.PI * 2.05); c.quadraticCurveTo(0.3, -0.12, 0, -0.14); c.quadraticCurveTo(-0.4, -0.1, -0.54, -0.3); c.closePath(); }, '#e0892b', '#b8681a', [-0.04, 0.03], Lw);
  c.strokeStyle = 'rgba(120,60,10,0.6)'; c.lineWidth = 0.04; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-0.45 + i * 0.05, -0.25 - i * 0.12); c.quadraticCurveTo(0.05, -0.5 - i * 0.08, 0.5, -0.3 - i * 0.12); c.stroke(); }
  cel(c, () => { c.beginPath(); c.moveTo(0.18, 0.2); c.quadraticCurveTo(0.33, 0.13, 0.48, 0.2); c.quadraticCurveTo(0.52, 0.27, 0.44, 0.26); c.quadraticCurveTo(0.33, 0.21, 0.2, 0.27); c.closePath(); }, '#1a1416', '#1a1416', [0, 0], Lw * 0.6);
  c.restore();
  const hd = handAt(P, 'F'), lx = hd[0], ly = hd[1] + 6;
  c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.moveTo(lx, ly - 4); c.lineTo(lx, ly + 4); c.stroke();
  cel(c, () => rr(c, lx - 8, ly + 4, 16, 22, 3), '#3a3e48', '#22252c', [1, 0], 1.6);
  rr(c, lx - 5, ly + 8, 10, 14, 2); c.fillStyle = '#ffe08a'; c.fill(); glow(c, lx, ly + 15, 70, '#ffc870', 0.45);
  return P;
}
const GH = 176, GY = 700;
// Aarav (default person style): x, y = feet
function aarav(c, t, x, y, h, flip, o = {}) {
  const wk = o.walk || 0, wp = wk > 0 ? walk(t * 6, 0.8 * wk) : {};
  person(c, { x, y, h, t, flip, pose: { ...wp, ...(o.pose || {}) }, face: { expr: o.expr || 'neutral', look: o.look || [1, 0] }, alpha: o.alpha ?? 1 });
}
// a speech bubble with English text, tail toward (tx, ty)
function say(c, x, y, text, k, o = {}) {
  if (k <= 0) return; c.save(); c.font = `900 ${o.size || 18}px ${EN}`; const w = c.measureText(text).width + 26, h = (o.size || 18) * 2;
  c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowOffsetY = 4; c.shadowBlur = 6; rr(c, -w / 2, -h / 2, w, h, 12); c.fillStyle = o.bg || '#ffffff'; c.fill(); c.shadowColor = 'transparent';
  c.beginPath(); const sx = o.tail || 0; c.moveTo(sx - 9, h / 2 - 1); c.lineTo(sx + (o.tx || 0), h / 2 + 16); c.lineTo(sx + 9, h / 2 - 1); c.fill();
  c.fillStyle = o.col || NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 0, 2); c.restore();
}
// the whole stage. o: openL, openR, labels, guards (true), aarav: { x, flip, walk, alpha, expr }, tokens (rule3 cup game) k
function stage(c, t, o = {}) {
  fortBase(c, t);
  door(c, t, 'L', o.openL || 0, o.labels || 0); door(c, t, 'R', o.openR || 0, o.labels || 0);
  if (o.guards !== false) { guard(c, t, DOOR.L - 4, GY, GH, 1, { seed: 1 }); guard(c, t, DOOR.R + 4, GY, GH, -1, { seed: 2 }); }
  if (o.aarav) { const A = o.aarav; aarav(c, t, A.x, A.y ?? 820, A.h ?? 190, A.flip ?? 1, A); }
}
const stageEmpty = (c, t) => stage(c, t);

// ---------------------------------------------------------------- scenes
// hook … wrong
function sSetup(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id);
  const k = (id, d = 0) => seg(t, A(id) - 0.1 + d, A(id) + 0.2 + d) * (1 - seg(t, Bn(id) + 0.05, Bn(id) + 0.2));
  const end = t < RW0;
  if (end) {
    const wk = t / RW0;
    stage(c, t, { openL: 1, aarav: { x: lerp(230, 175, wk), y: lerp(770, 690, wk), h: lerp(170, 140, wk), flip: -1, walk: 1, expr: 'happy' } });
    topTag(c, ['OUT WITH', '1 QUESTION!'], 1, { kind: 'red' }); flipC(c, W / 2, 222, 'QUESTIONS', '01', 1); mascots(c, t, 'happy'); return;
  }
  const brk = W_(L, 'wrong', 'बावड़ी', 2.6), askT = A('most'), ans = W_(L, 'most', 'रास्ता', 2.4);
  const openR = t > brk - 0.3 ? E(t, brk - 0.3, brk + 0.4, ease.out) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2)) : 0;
  const lab = seg(t, A('rule1') + 0.1, A('rule1') + 0.4) * (1 - seg(t, Bn('rule1') + 0.05, Bn('rule1') + 0.3));
  const inTrap = t >= askT - 0.15;
  stage(c, t, { labels: lab, openR, aarav: t >= A('rule3') - 0.1 ? { x: inTrap ? lerp(270, 330, E(t, brk - 0.4, brk + 0.2)) : 270, flip: 1, expr: t > brk ? 'surprised' : inTrap ? 'confident' : 'neutral' } : null });
  if (rewindFx(c, t, RW0, RW1)) { mascots(c, t, 'shock'); return; }
  // labels
  topTag(c, ['2 DOORS', '1 WAY OUT'], seg(t, RW1, RW1 + 0.3) * (1 - seg(t, Bn('hook') + 0.05, Bn('hook') + 0.2)));
  topTag(c, ['OUT · OR ·', 'DEEP STEPWELL'], k('rule1'));
  topTag(c, 'TWIN GUARDS', k('rule2'), { kind: 'tape' });
  topTag(c, ['1 TRUTH · 1 LIE', 'ONLY 1 QUESTION'], k('rule3'), { kind: 'tape', cols: [NAV, RED], size: 23 });
  topTag(c, ['WHICH QUESTION?', '?'], k('q'), { kind: 'tape', cols: [NAV, RED] });
  topTag(c, '“WHICH WAY IS OUT?”', seg(t, A('most') - 0.1, A('most') + 0.2) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.25)), { size: 23 });
  if (t >= A('rule3') - 0.1) flipC(c, W / 2, 222, 'QUESTIONS', t > ans ? '00' : '01', seg(t, A('rule3') - 0.05, A('rule3') + 0.25), { chg: t > ans ? t - ans : undefined });
  // rule2: "look alike" — a twin link between their faces
  const tw = k('rule2'); if (tw > 0) { c.save(); c.globalAlpha = tw; c.setLineDash([5, 6]); c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.moveTo(DOOR.L + 30, GY - GH + 20); c.quadraticCurveTo(270, GY - GH - 40, DOOR.R - 30, GY - GH + 20); c.stroke(); c.restore(); title(c, '=', 270, GY - GH - 10, 44, { col: GOLD }); }
  // rule3: ✓ and ✗ over the guards shuffle like a cup game, then vanish (you can't tell who is who)
  const tk = seg(t, A('rule3') + 0.1, A('rule3') + 0.4) * (1 - seg(t, W_(L, 'rule3', 'तुम', 2.6) - 0.2, W_(L, 'rule3', 'तुम', 2.6) + 0.1));
  if (tk > 0) { const sh = E(t, A('rule3') + 1.0, W_(L, 'rule3', 'तुम', 2.6) - 0.3), swaps = sh * 3, ph = swaps % 1, n = Math.floor(swaps), yb = GY - GH - 60;
    for (const [i, sym, col] of [[0, '✓', GRN], [1, '✗', RED]]) { const from = (i + n) % 2, to = (i + n + 1) % 2, p = sh >= 1 ? 0 : ease.inOut(ph); const x = lerp(from ? DOOR.R : DOOR.L, to ? DOOR.R : DOOR.L, p), y = yb - Math.sin(Math.PI * p) * 40 * (i ? 1 : -1);
      c.save(); c.globalAlpha = tk; circ(c, x, y, 22); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 3; c.strokeStyle = col; c.stroke(); c.fillStyle = col; c.font = `900 26px ${EN}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(sh > 0.05 ? '?' : sym, x, y + 1); c.restore(); } }
  // the question: "?" marks
  const qk = seg(t, A('q'), A('q') + 0.3) * (1 - seg(t, A('most') - 0.1, A('most') + 0.1));
  if (qk > 0) [[110, 360], [270, 330], [430, 380], [200, 460], [350, 470]].forEach(([x, y], i) => { const p = seg(t, A('q') + i * 0.12, A('q') + i * 0.12 + 0.3) * qk; if (p <= 0) return; c.save(); c.translate(x, y + Math.sin(t * 3 + i) * 5); c.scale(ease.back(clamp(p)), ease.back(clamp(p))); title(c, '?', 0, 0, 52, { col: GOLD }); c.restore(); });
  // most: Aarav asks, the (lying) right guard answers RIGHT
  say(c, 300, 610, 'WHICH WAY IS OUT?', seg(t, W_(L, 'most', 'सीधा', 1.4) - 0.1, W_(L, 'most', 'सीधा', 1.4) + 0.2) * (1 - seg(t, Bn('most') + 0.05, Bn('most') + 0.2)), { size: 16, tail: -40, tx: -10 });
  say(c, DOOR.R + 40, GY - GH - 34, '“RIGHT”', seg(t, ans + 0.2, ans + 0.5) * (1 - seg(t, Bn('wrong') - 0.1, Bn('wrong') + 0.1)), { size: 20, tail: -20, tx: -12 });
  redStamp(c, W / 2, 500, 'WRONG!', seg(t, brk + 0.12, brk + 0.4) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2)));
  flashRed(c, t, brk, 0.35);
  mascots(c, t, t > brk ? 'shock' : t >= A('q') - 0.1 ? 'think' : 'calm');
}
const { sCta, sFollow } = gateScenes(stageEmpty);
// the chalkboard: same answer from both → ask about the other → both point RIGHT → take LEFT
function sClass(c, t, L) {
  const A = id => L.a(id);
  classBg(c, t);
  const s1 = A('sol1'), s2 = A('sol2'), st1 = A('st1'), st2 = A('st2'), st3 = A('st3'), w2 = W_(L, 'st2', 'झूठा', 3.4);
  logicTitle(c, t, s1);
  const clear1 = 1 - seg(t, st1 - 0.2, st1);
  if (clear1 > 0) { c.save(); c.globalAlpha = clear1;
    chalk(c, 'SAME ANSWER', W / 2, 200, 30, seg(t, s1 + 1.4, s1 + 2.2), { col: '#f4f1e8' });
    chalk(c, 'FROM BOTH GUARDS', W / 2, 250, 30, seg(t, s1 + 2.0, s1 + 2.8), { col: '#f4f1e8' });
    chalk(c, 'ASK ABOUT THE OTHER', W / 2, 320, 28, seg(t, s2 + 0.9, s2 + 1.7), { col: GOLD });
    c.restore(); }
  const rw = seg(t, s2 - 0.1, s2) * (1 - seg(t, s2 + 0.55, s2 + 0.7));
  if (rw > 0) { vhs(c, t, rw * 0.6, { label: false }); rewindTag(c, W / 2, 470, rw); }
  tag(c, W / 2, 470, 'THINK BACKWARDS', seg(t, s2 + 0.6, s2 + 0.9) * (1 - seg(t, st1 - 0.2, st1)), { kind: 'tape', size: 26 });
  // st1: the question
  const qk = seg(t, st1 - 0.1, st1 + 0.8) * (1 - seg(t, st2 - 0.2, st2));
  if (qk > 0) { chalk(c, '“WHAT WOULD THE', W / 2, 200, 28, seg(t, st1, st1 + 0.9)); chalk(c, 'OTHER GUARD SAY?”', W / 2, 250, 28, seg(t, st1 + 0.6, st1 + 1.5)); }
  tag(c, W / 2, 470, '1 QUESTION', seg(t, st1, st1 + 0.3) * (1 - seg(t, st2 - 0.2, st2)), { kind: 'white', size: 24 });
  // st2: two columns
  if (t > st2 - 0.1) {
    const cA = seg(t, st2, st2 + 0.6), cB = seg(t, w2 - 0.2, w2 + 0.5);
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(270, 150); c.lineTo(270, 370); c.stroke();
    chalk(c, 'ASK TRUTH-TELLER', 152, 158, 17, cA, { col: '#9be7a8' });
    chalk(c, 'liar would say', 152, 200, 18, seg(t, st2 + 0.5, st2 + 1.2));
    chalk(c, 'RIGHT', 152, 236, 30, seg(t, st2 + 1.0, st2 + 1.5), { col: '#ff8a80' });
    chalk(c, 'he reports ↓', 152, 280, 18, seg(t, st2 + 1.6, st2 + 2.2));
    chalk(c, 'RIGHT', 152, 322, 34, seg(t, st2 + 2.1, st2 + 2.6), { col: '#ff8a80' });
    chalk(c, 'ASK LIAR', 388, 158, 17, cB, { col: '#ff8a80' });
    chalk(c, 'truth would say', 388, 200, 18, seg(t, w2 + 0.3, w2 + 1.0));
    chalk(c, 'LEFT', 388, 236, 30, seg(t, w2 + 0.8, w2 + 1.3), { col: '#9be7a8' });
    chalk(c, 'he flips it ↓', 388, 280, 18, seg(t, w2 + 1.4, w2 + 2.0));
    chalk(c, 'RIGHT', 388, 322, 34, seg(t, w2 + 1.9, w2 + 2.4), { col: '#ff8a80' });
  }
  // st3: both say RIGHT = the wrong door → take LEFT
  const both = seg(t, st3 - 0.1, st3 + 0.3); if (both > 0) { c.save(); c.globalAlpha = both; rr(c, 60, 296, 420, 54, 8); c.lineWidth = 4; c.strokeStyle = '#ff8a80'; c.stroke(); c.restore(); }
  const ans = W_(L, 'st3', 'उल्टा', 2.4);
  tag(c, W / 2, 478, ['ANSWER:', 'TAKE THE OTHER DOOR'], seg(t, ans - 0.1, ans + 0.2), { kind: 'green', size: 26 });
  const mood = t > ans ? 'happy' : 'think'; c.save(); mascots(c, t, mood, 870); c.restore();
}
// recap: the trick question, the guard says RIGHT, Aarav walks out of the LEFT door into the fields
function sRecap(c, t, L) {
  const a = L.a('recap'), b = L.b('recap'), out = W_(L, 'recap', 'बाहर', 2.8);
  const walkK = E(t, W_(L, 'recap', 'दूसरे', 1.6), out + 0.3), openL = E(t, out - 0.6, out, ease.out);
  stage(c, t, { openL, aarav: { x: lerp(270, 160, walkK), y: lerp(820, 700, walkK), h: lerp(190, 150, walkK), flip: walkK > 0 && walkK < 1 ? -1 : 1, walk: walkK > 0 && walkK < 1 ? 1 : 0, expr: t > out ? 'happy' : 'confident' } });
  say(c, 300, 600, 'OTHER GUARD WOULD SAY?', seg(t, a, a + 0.25) * (1 - seg(t, a + 1.3, a + 1.5)), { size: 15, tail: -40 });
  say(c, DOOR.R + 40, GY - GH - 34, '“RIGHT”', seg(t, a + 0.7, a + 1.0) * (1 - seg(t, out - 0.3, out)), { size: 20, tail: -20, tx: -12 });
  topTag(c, ['SAYS RIGHT', '→ TAKE LEFT'], seg(t, a, a + 0.25) * (1 - seg(t, out - 0.2, out)), { kind: 'tape' });
  topTag(c, 'FREE!', seg(t, out - 0.05, out + 0.25), { kind: 'green', size: 34 });
  flipC(c, W / 2, 222, 'QUESTIONS', t > a + 0.6 ? '00' : '01', 1, { chg: t > a + 0.6 ? t - a - 0.6 : undefined });
  confetti(c, t, out + 0.1);
  mascots(c, t, t > out ? 'happy' : 'think');
}
function sOutro(c, t, L) {
  stage(c, t, { openL: 1 });
  outroBits(c, t, L, '“WHICH WAY IS OUT?”', { qsize: 22, bub: [[100, 470], [130, 548], [440, 492], [420, 572]], btnY: 700 });
}
const SCENES = [['hook', sSetup], ['cmt', sCta], ['task', sFollow], ['sol1', sClass], ['recap', sRecap], ['outro', sOutro]];

// ---------------------------------------------------------------- the reel
const at = (s, id) => s.lines[K[id]].a, wS = (s, id, w, fb) => W_(LS(K, s), id, w, fb);
export default {
  ...RIDDLE_BASE,
  slug: 'ek-mauka-03-guards',
  ambience: tl => { const Sh = tl.at(0), T = Sh.start, a = id => T + Sh.lines[K[id]].a; return [
    { type: 'night', from: 0, to: a('sol1'), gain: 0.12 }, { type: 'fire', from: 0, to: a('sol1'), gain: 0.05 },
    { type: 'room', from: a('sol1'), to: a('recap'), gain: 0.15 }, { type: 'night', from: a('recap'), to: tl.total, gain: 0.12 }]; },
  shots: [
    { ...shotBase, vo: LINES,
      sfx: [
        ...commonSfx(K, RW0, ['rule1', 'rule2', 'rule3', 'q', 'most']),
        [s => at(s, 'rule3') + 1.0, 'swish', { gain: 0.25 }], [s => at(s, 'rule3') + 1.6, 'swish', { gain: 0.25 }], [s => at(s, 'rule3') + 2.2, 'swish', { gain: 0.25 }],
        [s => wS(s, 'most', 'रास्ता', 2.4) + 0.2, 'pop', { f: 300, gain: 0.25 }],
        [s => wS(s, 'wrong', 'बावड़ी', 2.6) - 0.3, 'door', { gain: 0.5 }], [s => wS(s, 'wrong', 'बावड़ी', 2.6) + 0.12, 'impact', { gain: 0.7 }], [s => wS(s, 'wrong', 'बावड़ी', 2.6) + 0.3, 'splash', { gain: 0.2 }],
        [s => at(s, 'sol2') - 0.1, 'glitch', { gain: 0.45 }], [s => at(s, 'sol2') + 0.6, 'pop', { f: 520, gain: 0.22 }],
        [s => at(s, 'st1'), 'scribble', { n: 8, gain: 0.07 }], [s => at(s, 'st2'), 'scribble', { n: 10, gain: 0.07 }], [s => wS(s, 'st2', 'झूठा', 3.4), 'scribble', { n: 10, gain: 0.07 }],
        [s => wS(s, 'st3', 'उल्टा', 2.4), 'chime', { gain: 0.9 }], [s => wS(s, 'st3', 'उल्टा', 2.4), 'sparkle', { gain: 0.8 }],
        [s => wS(s, 'recap', 'दूसरे', 1.6), 'steps', { n: 6, gap: 0.3, gain: 0.12 }], [s => wS(s, 'recap', 'बाहर', 2.8) - 0.6, 'door', { gain: 0.4 }], [s => wS(s, 'recap', 'बाहर', 2.8) + 0.1, 'cheer', { dur: 2.2, gain: 0.12 }],
      ],
      draw: makeDraw(K, SCENES) },
  ],
};
export { LINES, K };
