// सिक्के का चक्कर: unique riddle #08 of "एक मौका" (scripts/riddles-ek-mauka-unique.md), in the approved #06 B short-gate format
// (riddlekit.mjs shortReel). Two identical ₹5 coins: one fixed, the other rolls around it without slipping. How many turns
// does the rolling coin make? Trap: 1. Answer: 2 (rolling along the edge = 1, going around the centre = 1).
// The motion is real: the moving coin's centre orbits at 2r and its own angle = 2 × the orbit angle (upright again at half-way).
// Make it:  node make.mjs --reel=riddle8
import { W, H, clamp, lerp, seg, ease, rng, lin, rad, rr, ell, circ, poly, glow, W_ } from '../paw.mjs';
import { flashRed } from '../riddle.mjs';
import { tag, topTag, flipC, redStamp, confetti, mascots, classBg, chalk, logicTitle, rewindFx, GATE_LINES, HOLD_LINE, outroBits,
  NAV, GOLD, RED, GRN, EN, two, questionFrame, CREAM, shortReel, CMT_NUM } from '../riddlekit.mjs';

// ---------------------------------------------------------------- the script
const LINES = [
  { id: 'hook', text: 'एक सिक्का, दूसरे के चारों ओर… ख़ुद कितनी बार घूमेगा?', gap: 1.2 },   // the REWIND plays in this gap
  { id: 'f1', text: 'दो एक जैसे सिक्के।', gap: 0.15 },
  { id: 'f2', text: 'एक बीच में चिपका है।', gap: 0.15 },
  { id: 'f3', text: 'दूसरा उसके किनारे-किनारे लुढ़ककर, एक पूरा चक्कर लगाता है।', gap: 0.15 },
  { id: 'q', text: 'तो सवाल ये है, घूमने वाला सिक्का, ख़ुद कितनी बार घूमा?', gap: 0.15 },
  { id: 'most', text: 'ध्यान से सोचना, ज़्यादातर लोग कहते हैं— 1 बार।', gap: 0.15 },
  { id: 'wrong', text: 'पर ये ग़लत है। ऐसे ही सवाल पर, 1982 में एक बड़ा एग्ज़ाम भी ग़लत निकला था।', gap: 0.15 },
  ...GATE_LINES({ short: true, cmt: CMT_NUM }),
  { id: 'sol1', text: 'अब देखते हैं। सिक्के पर एक तीर बनाओ, और धीरे से घुमाओ।', gap: 0.15 },
  { id: 'sol2', text: 'आधे रास्ते पर ही… तीर पूरा घूम चुका।', gap: 0.15 },
  { id: 'st1', text: 'क्योंकि सिक्का लुढ़क भी रहा है, और बीच वाले के चारों ओर मुड़ भी रहा है।', gap: 0.15 },
  { id: 'st2', text: 'लुढ़कने का 1 चक्कर, और मुड़ने का 1— कुल 2 बार!', gap: 0.15 },
  HOLD_LINE(),
  { id: 'recap', text: 'देखने में 1… असल में 2। यक़ीन ना हो, तो अभी दो सिक्के लेकर देखो।', gap: 0.15 },
  { id: 'outro', text: 'तो तुमने कितना बोला था? कमेंट्स में बताओ, और ये छुट्टे वाले दोस्त को भेजो।', gap: 0.3 },
];

// ---------------------------------------------------------------- the coins
const CX = 270, CY = 610, R = 64, ORB = 2 * R;   // the fixed coin's centre, the coin radius, the moving coin's orbit radius
const TAU = Math.PI * 2;
// the moving coin at orbit angle th (0 = on top, clockwise): its centre and its own rotation (= 2 × th: rolling without slipping)
const moving = th => ({ x: CX + ORB * Math.sin(th), y: CY - ORB * Math.cos(th), rot: 2 * th });
// a ₹5 coin, top-down; rot turns the face (and the arrow); o.arrow (0..1), o.pin, o.alpha, o.ghost (outline only)
function coin(c, x, y, r, rot = 0, o = {}) {
  c.save(); c.globalAlpha *= o.alpha ?? 1; c.translate(x, y);
  if (o.ghost) { c.setLineDash([7, 7]); c.lineWidth = 3; c.strokeStyle = 'rgba(255,248,225,0.85)'; circ(c, 0, 0, r); c.stroke(); c.restore(); return; }
  c.fillStyle = 'rgba(40,20,5,0.35)'; circ(c, 5, 8, r + 2); c.fill();                       // the shadow on the table
  circ(c, 0, 0, r); c.fillStyle = '#c99a32'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#3a2a12'; c.stroke();
  c.save(); c.rotate(rot);
  c.strokeStyle = 'rgba(90,60,15,0.55)'; c.lineWidth = 1.6;                                 // the reeded rim
  for (let i = 0; i < 48; i++) { const a = i / 48 * TAU; c.beginPath(); c.moveTo(Math.sin(a) * (r - 2), -Math.cos(a) * (r - 2)); c.lineTo(Math.sin(a) * (r - 7), -Math.cos(a) * (r - 7)); c.stroke(); }
  circ(c, 0, 0, r - 8); c.fillStyle = rad(c, -r * 0.3, -r * 0.35, 4, r, [[0, '#ffe7a0'], [0.55, '#e9bd52'], [1, '#c99a32']]); c.fill();
  c.lineWidth = 2; c.strokeStyle = 'rgba(120,80,20,0.6)'; c.stroke();
  c.font = `900 ${r * 0.95}px ${EN}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = 'rgba(255,245,200,0.7)'; c.fillText('5', 1.5, r * 0.12 + 1.5); c.fillStyle = '#a77a22'; c.fillText('5', 0, r * 0.1);
  c.font = `900 ${r * 0.32}px "Segoe UI", sans-serif`; c.fillStyle = '#a77a22'; c.fillText('₹', 0, -r * 0.5);
  if ((o.arrow ?? 0) > 0) {   // the red arrow drawn on the coin (points "up" in the coin's own frame)
    const k = clamp(o.arrow), L = (r - 12) * ease.out(k);
    c.lineCap = 'round'; c.lineJoin = 'round';
    for (const [col, w] of [['#ffffff', 13], ['#e53935', 8]]) {
      c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(0, r * 0.45); c.lineTo(0, -L + 4); c.stroke();
      c.beginPath(); c.moveTo(-r * 0.24, -L + r * 0.26); c.lineTo(0, -L); c.lineTo(r * 0.24, -L + r * 0.26); c.stroke();
    }
  }
  c.restore();
  if (o.pin) {   // the push-pin holding the fixed coin
    const k = ease.back(clamp(o.pin)); c.save(); c.scale(k, k);
    c.fillStyle = 'rgba(0,0,0,0.3)'; circ(c, 5, 7, 15); c.fill();
    circ(c, 0, 0, 15); c.fillStyle = '#e53935'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#7a1414'; c.stroke();
    circ(c, -4, -5, 5); c.fillStyle = 'rgba(255,255,255,0.65)'; c.fill(); c.restore();
  }
  c.restore();
}
// the dotted path of the moving coin's centre (p = how much of it is drawn) + a direction arrowhead
function orbitPath(c, p, o = {}) {
  if (p <= 0) return; c.save(); c.setLineDash([9, 10]); c.lineWidth = 3.5; c.strokeStyle = o.col || 'rgba(255,248,225,0.85)';
  c.beginPath(); c.arc(CX, CY, ORB, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(p)); c.stroke(); c.setLineDash([]);
  if (p > 0.3) { const a = 0.32, x = CX + ORB * Math.sin(a), y = CY - ORB * Math.cos(a); c.translate(x, y); c.rotate(a);
    c.fillStyle = o.col || 'rgba(255,248,225,0.95)'; poly(c, [[10, 0], [-6, -9], [-6, 9]]); c.fill(); }
  c.restore();
}
// ---------------------------------------------------------------- the set: a wooden table top-down, the lamp's pool of light
function table(c, t) {
  c.fillStyle = '#9c6436'; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 6; i++) { const x = i * 92 - 6; c.fillStyle = i % 2 ? '#a96d3b' : '#9a6234'; c.fillRect(x, 0, 92, H);
    c.fillStyle = 'rgba(40,20,5,0.35)'; c.fillRect(x, 0, 2.5, H);
    const r = rng(i * 7 + 3); c.strokeStyle = 'rgba(70,35,10,0.18)'; c.lineWidth = 2;
    for (let k = 0; k < 7; k++) { const gx = x + 10 + r() * 72; c.beginPath(); c.moveTo(gx, 0); for (let y = 0; y <= H; y += 40) c.lineTo(gx + Math.sin(y / 90 + k + i) * 5, y); c.stroke(); } }
  c.fillStyle = rad(c, CX, CY - 40, 40, 520, [[0, 'rgba(255,228,160,0.42)'], [0.6, 'rgba(255,210,140,0.12)'], [1, 'rgba(20,8,0,0.35)']]); c.fillRect(0, 0, W, H);
}
// the whole stage. o: th (orbit angle) | null = the moving coin hidden, arrow (0..1), pin (0..1), path (0..1), ghosts (0..1),
// fixedIn / movIn (0..1 slide-in)
function stage(c, t, o = {}) {
  table(c, t);
  orbitPath(c, o.path ?? 0);
  if ((o.ghosts ?? 0) > 0) [Math.PI / 2, Math.PI, Math.PI * 1.5].forEach((a, i) => { const m = moving(a); coin(c, m.x, m.y, R, 0, { ghost: true, alpha: o.ghosts * clamp((o.ghosts * 3) - i) }); });
  const fi = o.fixedIn ?? 1; if (fi > 0) coin(c, CX + (1 - ease.out(fi)) * -340, CY, R, 0, { pin: o.pin ?? 0 });
  if (o.th != null) { const m = moving(o.th), mi = o.movIn ?? 1; if (mi > 0) coin(c, m.x + (1 - ease.out(mi)) * 340, m.y, R, m.rot, { arrow: o.arrow ?? 0 }); }
}
const stageEmpty = (c, t) => stage(c, t, { th: 0, pin: 1, arrow: 0 });
const turns = th => Math.floor((2 * th) / TAU + 1e-6);   // full turns of the moving coin

// ---------------------------------------------------------------- frame 1: the riddle in Hindi (also the cover and the loop target)
const Q_LINES = [
  [['एक सिक्का, दूसरे के चारों ओर लुढ़का…', CREAM]],
  [['वो ख़ुद ', CREAM], ['कितनी बार', GOLD]],
  [['घूमेगा?', CREAM]],
];
function hookFrame(c, t, L) {
  stage(c, t, { th: 0, pin: 1, path: 1, arrow: 1 });
  tag(c, CX + 118, CY - 160, '??', 1, { kind: 'white', size: 30, rot: 0.06 });
  questionFrame(c, Q_LINES, 1, { series: 'एक मौका · पहेली #08', y: 248, size: 64, sizes: [32, 64, 64] });
  mascots(c, t + 0.5, 'think');   // +0.5: never mid-blink on frame 1 / the loop frame (drawn at t = 0)
}

// ---------------------------------------------------------------- scenes
function sSetup(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id), fr = (id, f) => A(id) + (Bn(id) - A(id)) * f, rw0 = Bn('hook') + 0.02, rw1 = A('f1') + 0.05;
  const k = id => seg(t, A(id) - 0.1, A(id) + 0.2) * (1 - seg(t, Bn(id) + 0.05, Bn(id) + 0.2));
  if (t < rw0) { hookFrame(c, t, L); return; }
  const inQ = t >= A('q') - 0.1, inMost = t >= A('most') - 0.1, wp = W_(L, 'wrong', 'ग़लत', 0.5), sat = fr('wrong', 0.45);
  if (t < rw1) {   // the REWIND: the coins slide back off the table
    stage(c, t, { th: 0, pin: 1, path: 1 - seg(t, rw0, rw1), arrow: 1 - seg(t, rw0, rw1) });
    rewindFx(c, t, rw0, rw1); mascots(c, t, 'shock'); return;
  }
  stage(c, t, { th: 0, fixedIn: seg(t, A('f1'), A('f1') + 0.5), movIn: seg(t, A('f1') + 0.3, A('f1') + 0.8), pin: seg(t, A('f2') + 0.3, A('f2') + 0.6),
    path: seg(t, A('f3') + 0.2, fr('f3', 0.8)), ghosts: seg(t, fr('f3', 0.3), fr('f3', 0.9)) });
  topTag(c, '2 SAME ₹5 COINS', k('f1'), { kind: 'tape' });
  topTag(c, ['THIS ONE', 'STAYS FIXED'], k('f2'));
  if (t > A('f2') - 0.1 && t < Bn('f2') + 0.2) { const p = k('f2'); c.save(); c.globalAlpha *= p; c.strokeStyle = GOLD; c.lineWidth = 5; c.setLineDash([10, 8]); circ(c, CX, CY, R + 14); c.stroke(); c.restore(); }
  topTag(c, ['ROLLS ALL THE WAY AROUND', 'NO SLIPPING'], k('f3'), { size: 22 });
  topTag(c, ['HOW MANY TURNS', 'DOES IT MAKE?'], k('q'), { kind: 'tape', cols: [NAV, RED] });
  if (inQ) flipC(c, W / 2, 222, 'TURNS', inMost ? '01' : '??', seg(t, A('q') - 0.1, A('q') + 0.2), { chg: t - (inMost ? A('most') + 0.3 : A('q') - 0.1), col: inMost ? '#ffffff' : '#ff8a80' });
  // "?" marks around the orbit during the question
  const qk = k('q'); if (qk > 0) [[120, 450], [430, 470], [110, 760], [440, 740]].forEach(([x, y], i) => { const p = seg(t, A('q') + i * 0.15, A('q') + i * 0.15 + 0.3) * qk; if (p <= 0) return; c.save(); c.translate(x, y + Math.sin(t * 3 + i) * 5); const s = ease.back(clamp(p)); c.scale(s, s); tag(c, 0, 0, '?', 1, { kind: 'white', size: 30 }); c.restore(); });
  topTag(c, '“1 TURN”', seg(t, A('most') - 0.1, A('most') + 0.2) * (1 - seg(t, sat - 0.15, sat)), { size: 28 });
  topTag(c, ['SAT EXAM, 1982:', 'EVEN THE EXAM GOT IT WRONG'], seg(t, sat - 0.05, sat + 0.2) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.25)), { kind: 'white', size: 21 });
  redStamp(c, W / 2, 330, 'WRONG!', seg(t, wp - 0.05, wp + 0.25) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2)));
  flashRed(c, t, wp, 0.3);
  mascots(c, t, t > wp && t < Bn('wrong') + 0.2 ? 'shock' : inQ ? 'think' : 'calm');
}
// the chalkboard: draw an arrow on the coin, roll it half-way (the arrow is upright again: 1 turn), then ROLL + AROUND = 2
const BX = 270, BY = 262, BR = 34, BO = 2 * BR;   // the board's fixed circle, radius, orbit
function chalkCoin(c, x, y, r, rot, p, o = {}) {
  if (p <= 0) return; c.save(); c.globalAlpha *= clamp(p * 2); c.translate(x, y);
  c.lineWidth = 4; c.strokeStyle = o.col || '#f4f1e8'; c.beginPath(); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(p)); c.stroke();
  if (o.arrow) { c.rotate(rot); const L = (r - 6) * clamp(o.arrow); c.strokeStyle = '#ff6b5e'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, r * 0.4); c.lineTo(0, -L); c.stroke(); c.beginPath(); c.moveTo(-9, -L + 10); c.lineTo(0, -L); c.lineTo(9, -L + 10); c.stroke(); }
  c.restore();
}
function sClass(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id), fr = (id, f) => A(id) + (Bn(id) - A(id)) * f;
  classBg(c, t);
  const s1 = A('sol1'), st1 = A('st1');
  logicTitle(c, t, s1);
  // the half-way roll
  const r0 = fr('sol1', 0.72), r1 = fr('sol2', 0.55), th = Math.PI * ease.inOut(seg(t, r0, r1));
  const clear = 1 - seg(t, st1 - 0.25, st1);
  if (clear > 0) {
    c.save(); c.globalAlpha = clear;
    chalkCoin(c, BX, BY, BR, 0, seg(t, s1 + 1.1, s1 + 1.6), { col: '#cfd8cf' });
    c.save(); c.setLineDash([5, 7]); c.lineWidth = 2; c.strokeStyle = 'rgba(244,241,232,0.45)'; c.globalAlpha *= seg(t, s1 + 1.4, s1 + 1.9); c.beginPath(); c.arc(BX, BY, BO, 0, TAU); c.stroke(); c.restore();
    const mx = BX + BO * Math.sin(th), my = BY - BO * Math.cos(th);
    chalkCoin(c, mx, my, BR, 2 * th, seg(t, s1 + 1.5, s1 + 2.0), { arrow: seg(t, fr('sol1', 0.45), fr('sol1', 0.7)) });
    if (t > r1 - 0.2) chalk(c, '1 TURN!', 420, BY + BO, 26, seg(t, r1 - 0.2, r1 + 0.3), { col: '#9be7a8' });
    if (t > r1 - 0.2) chalk(c, 'ONLY HALF WAY', 120, BY + BO, 22, seg(t, r1, r1 + 0.4), { col: '#ffd18a' });
    c.restore();
  }
  // the turn counter under the board during the roll
  const ck = seg(t, r0 - 0.3, r0) * (1 - seg(t, st1 - 0.2, st1));
  flipC(c, W / 2, 560, 'TURNS', two(turns(th)), ck, { chg: t > r1 - 0.05 && t < r1 + 0.2 ? t - (r1 - 0.05) : undefined });
  tag(c, W / 2, 470, ['HALF WAY =', '1 FULL TURN!'], seg(t, r1, r1 + 0.3) * (1 - seg(t, st1 - 0.25, st1)), { kind: 'tape', size: 24 });
  // ROLL + AROUND
  const a1 = fr('st1', 0.42), a2 = fr('st1', 0.72);
  chalk(c, 'ROLLING ON THE EDGE  = 1', W / 2, 186, 25, seg(t, a1 - 0.3, a1 + 0.3));
  chalk(c, 'GOING AROUND IT       = 1', W / 2, 250, 25, seg(t, a2 - 0.3, a2 + 0.3));
  const sumT = fr('st2', 0.6);
  chalk(c, '1 + 1 = 2', W / 2, 330, 40, seg(t, sumT - 0.3, sumT + 0.2), { col: '#9be7a8' });
  tag(c, W / 2, 470, 'TWO MOVES AT ONCE', seg(t, st1, st1 + 0.3) * (1 - seg(t, sumT, sumT + 0.15)), { kind: 'tape', size: 24 });
  const ans = sumT + 0.4;
  tag(c, W / 2, 478, ['ANSWER:', '2 TURNS'], seg(t, ans - 0.05, ans + 0.25), { kind: 'green', size: 28 });
  mascots(c, t, t > ans ? 'happy' : 'think', 870);
}
// recap: the real coins roll the full loop, the counter goes 00 → 01 → 02; then TRY IT WITH 2 COINS
function sRecap(c, t, L) {
  const a = L.a('recap'), b = L.b('recap'), r0 = a + 0.15, r1 = a + (b - a) * 0.5, th = TAU * ease.inOut(seg(t, r0, r1)), tr = a + (b - a) * 0.62;
  stage(c, t, { th, pin: 1, path: 1, arrow: 1 });
  topTag(c, ['LOOKS LIKE 1…', 'REALLY 2!'], seg(t, a, a + 0.25) * (1 - seg(t, tr - 0.3, tr - 0.15)), { kind: 'tape' });
  topTag(c, ['TRY IT NOW', 'WITH 2 COINS!'], seg(t, tr - 0.2, tr + 0.1), { kind: 'green' });
  const c1 = r0 + (r1 - r0) * 0.5, last = t >= r1 ? r1 : t >= c1 ? c1 : null;   // turn 1 at half the roll (ease.inOut is symmetric), turn 2 at the end
  flipC(c, W / 2, 222, 'TURNS', two(turns(th)), 1, { chg: last != null && t - last < 0.3 ? t - last : undefined });
  confetti(c, t, r1);
  mascots(c, t, t > r1 ? 'happy' : 'think');
}
function sOutro(c, t, L) {
  stage(c, t, { th: 0, pin: 1, path: 1, arrow: 1 });
  outroBits(c, t, L, '“1 TURN?”', { bub: [[110, 380], [140, 450], [430, 390], [412, 460]], btnY: 300 });
}

// ---------------------------------------------------------------- the reel
const R8 = shortReel({
  LINES, slug: 'ek-mauka-08-sikka', bg: '#7a4a26', stageEmpty,
  scenes: { hook: hookFrame, setup: sSetup, cls: sClass, recap: sRecap, outro: sOutro },
  sfx: h => [
    [s => h.at(s, 'f1') + 0.15, 'coins', { gain: 0.35 }], [s => h.at(s, 'f2') + 0.35, 'tap', { gain: 0.5 }],
    [s => h.at(s, 'f3') + 0.2, 'swish', { gain: 0.25 }],
    [s => h.at(s, 'most') + 0.3, 'pop', { f: 600, gain: 0.25 }],
    [s => h.wS(s, 'wrong', 'ग़लत', 0.5) - 0.05, 'impact', { gain: 0.6 }], [s => h.fr(s, 'wrong', 0.45), 'paper', { gain: 0.35 }],
    [s => h.at(s, 'sol1') + 1.1, 'scribble', { n: 6, gain: 0.07 }], [s => h.fr(s, 'sol1', 0.45), 'scribble', { n: 4, gain: 0.07 }],
    [s => h.fr(s, 'sol2', 0.55), 'chime', { gain: 0.8 }],
    [s => h.fr(s, 'st1', 0.42) - 0.3, 'scribble', { n: 5, gain: 0.07 }], [s => h.fr(s, 'st1', 0.72) - 0.3, 'scribble', { n: 5, gain: 0.07 }],
    [s => h.fr(s, 'st2', 0.6) - 0.3, 'scribble', { n: 4, gain: 0.07 }], [s => h.fr(s, 'st2', 0.6) + 0.4, 'chime', { gain: 0.9 }], [s => h.fr(s, 'st2', 0.6) + 0.4, 'sparkle', { gain: 0.8 }],
    // the recap roll: a tick at each full turn, cheer at the end
    [s => { const a = h.at(s, 'recap'), b = h.bt(s, 'recap'); return a + 0.15 + (a + (b - a) * 0.5 - a - 0.15) * 0.5; }, 'tick', { n: 1, gain: 0.5 }],
    [s => { const a = h.at(s, 'recap'), b = h.bt(s, 'recap'); return a + (b - a) * 0.5; }, 'chime', { gain: 0.7 }],
    [s => { const a = h.at(s, 'recap'), b = h.bt(s, 'recap'); return a + (b - a) * 0.5; }, 'cheer', { dur: 1.8, gain: 0.1 }],
  ],
});
export default R8.story;
export const { K } = R8;
export { LINES };
