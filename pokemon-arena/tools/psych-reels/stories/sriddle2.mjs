// तीन स्विच (एक ही चक्कर): riddle #02 of "एक मौका", in the user's reference format (Downloads/example2.mp4; memory
// reference-riddle-reel). Three switches upstairs, one old filament bulb in the basement, only one trip down.
// Trap: flip one switch and run down (bulb off → 1 or 2? a second trip). Answer: switch 1 on for 10 min, then 1 off + 2 on,
// go down: on = 2, off but hot = 1, off and cold = 3. The true switch in this story is 1 (the trap flips 3, so the
// cut-away house never gives the answer away before the solution).
// Look: bright flat night, a cut-away house (room + stairs + basement), labels, flip counter, mascots, no subtitles.
// Make it:  node make.mjs --reel=riddle2
import { W, H, clamp, lerp, seg, ease, E, rng, rgba, lin, rad, rr, ell, circ, poly, title, person, walk, handAt, cel, S, INK, CORAL, AMBER, TEAL, glow, prepLines, W_ } from '../paw.mjs';
import { vhs, flashRed, flashCol, cross } from '../riddle.mjs';
import { tag, topTag, flipC, redStamp, confetti, mascots, cat, owl, classBg, chalk, chalkCircle, logicTitle, rewindFx, rewindTag, GATE_LINES, HOLD_LINE, gateScenes, outroBits,
  makeDraw, commonSfx, LS, RIDDLE_BASE, shotBase, NAV, GOLD, RED, GRN, PAPER, EN } from '../riddlekit.mjs';

// ---------------------------------------------------------------- the script (casual "तुम" host)
const LINES = [
  { id: 'hook', text: 'एक पुराने घर में, तीन स्विच हैं, और नीचे तहख़ाने में एक बल्ब।', gap: 0.15 },
  { id: 'rule1', text: 'इनमें से सिर्फ़ एक स्विच, उस बल्ब को जलाता है।', gap: 0.15 },
  { id: 'rule2', text: 'तहख़ाने का दरवाज़ा बंद है, ऊपर से बल्ब बिल्कुल नहीं दिखता।', gap: 0.15 },
  { id: 'rule3', text: 'स्विच जितनी बार चाहो दबाओ, पर नीचे सिर्फ़ एक बार जा सकते हो।', gap: 0.15 },
  { id: 'q', text: 'तो सवाल ये है, एक ही बार में कैसे पता करोगे कि कौन-सा स्विच है?', gap: 0.15 },
  { id: 'most', text: 'ध्यान से सोचना, ज़्यादातर लोग एक स्विच ऑन करके नीचे भागते हैं।', gap: 0.15 },
  { id: 'wrong', text: 'पर बल्ब बंद मिला, तो बाकी दो में से कौन-सा? दोबारा जाना पड़ेगा।', gap: 0.15 },
  ...GATE_LINES(),
  { id: 'sol1', text: 'अब देखते हैं। बल्ब सिर्फ़ रोशनी नहीं देता, जलते-जलते गरम भी होता है।', gap: 0.15 },
  { id: 'sol2', text: 'तो उल्टा सोचो— रोशनी के अलावा, गर्मी भी एक सुराग़ है।', gap: 0.15 },
  { id: 'st1', text: 'पहला स्विच ऑन करो, और 10 मिनट रुको।', gap: 0.15 },
  { id: 'st2', text: 'फिर पहला बंद, दूसरा ऑन, और नीचे जाओ।', gap: 0.15 },
  { id: 'st3', text: 'बल्ब जल रहा है तो दूसरा, बंद पर गरम है तो पहला, बंद और ठंडा है तो तीसरा।', gap: 0.15 },
  HOLD_LINE(),
  { id: 'recap', text: 'यानी एक ही चक्कर में तीनों का जवाब। बस पुराना पीला बल्ब चाहिए, जो गरम होता है।', gap: 0.15 },
  { id: 'outro', text: 'तो क्या तुम भी दो बार नीचे जाने वाले थे? कमेंट्स में बताओ, और देखो कल किसका नाम आता है।', gap: 0.3 },
];
const K = prepLines(LINES);
const RW0 = 1.0, RW1 = 1.75;

// ---------------------------------------------------------------- the cut-away house
// house x 40..500; the room upstairs y 280..520 (floor slab 520..545); the basement y 545..800 (floor 800..812).
// Switchboard on the room's left wall; a wall clock; the stairs go down from (300,520) to (440,800); a partition wall at
// x 330 in the basement with the basement door; the bulb hangs at (175, 662).
const BULB = [175, 662], BOARD = [135, 400];
const SWX = i => 105 + i * 30;
function sky(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, 545, [[0, '#13295a'], [1, '#3e66ad']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { const r = rng(i * 7 + 3); c.fillStyle = `rgba(255,255,255,${0.35 + 0.5 * r() * (0.7 + 0.3 * Math.sin(t * 2 + i))})`; circ(c, r() * W, r() * 270, 0.9 + r() * 0.9); c.fill(); }
  glow(c, 470, 250, 110, '#fff3c4', 0.3); circ(c, 470, 250, 20); c.fillStyle = '#fff3c4'; c.fill();
  // ground: grass at 545, earth below
  c.fillStyle = '#5d4037'; c.fillRect(0, 545, W, H - 545);
  for (let i = 0; i < 40; i++) { const r = rng(i * 11 + 5); c.fillStyle = 'rgba(0,0,0,0.15)'; ell(c, r() * W, 560 + r() * 400, 4 + r() * 8, 2 + r() * 3); c.fill(); }
  c.fillStyle = '#5cb85c'; c.fillRect(0, 538, W, 12);
  for (const [x, s] of [[14, 0.8], [518, 0.9]]) { c.fillStyle = '#5a3a24'; c.fillRect(x - 2, 538 - 14 * s, 4, 14 * s); cel(c, () => poly(c, [[x, 538 - 80 * s], [x - 16 * s, 538 - 12 * s], [x + 16 * s, 538 - 12 * s]]), '#2f9a5e', '#237a49', [2, 0], 2); }
}
// st: { sw: [on,on,on], tape, bulb: 'off'|'on'|'warm'|'cold', heat 0..1, door 0..1 (open), wires 0..1, clock (rad), dim 0..1, eyeX 0..1 }
function house(c, t, st) {
  // eave + walls
  cel(c, () => rr(c, 28, 266, 484, 18, 4), '#6b3f22', '#4f2d18', [0, 3], 2.4);
  c.fillStyle = '#e9d6ab'; c.fillRect(40, 284, 460, 236);
  c.fillStyle = 'rgba(160,120,70,0.12)'; for (let x = 52; x < 500; x += 28) c.fillRect(x, 284, 10, 236);
  // basement wall: stone
  c.fillStyle = '#6f7e92'; c.fillRect(40, 545, 460, 255);
  c.strokeStyle = 'rgba(30,40,60,0.35)'; c.lineWidth = 1.6; for (let y = 560; y < 800; y += 22) { c.beginPath(); c.moveTo(40, y); c.lineTo(500, y); c.stroke(); for (let x = 40 + ((y / 22) % 2) * 22; x < 500; x += 44) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 22); c.stroke(); } }
  // floor slabs (with the stair hole upstairs x 300..450)
  cel(c, () => rr(c, 40, 520, 260, 25, 2), '#8d6e63', '#6d4f45', [0, 3], 2);
  cel(c, () => rr(c, 450, 520, 50, 25, 2), '#8d6e63', '#6d4f45', [0, 3], 2);
  cel(c, () => rr(c, 40, 800, 460, 12, 2), '#8d6e63', '#6d4f45', [0, 3], 2);
  // stairs (300,520) → (440,800): 9 steps
  const n = 9; for (let i = 0; i < n; i++) { const x = lerp(300, 440, i / n), y = lerp(520, 800, (i + 1) / n), w = 140 / n + 2; cel(c, () => rr(c, x, y - 6, w + 8, 8, 1.5), '#a1887f', '#7d6559', [0, 2], 1.6); }
  c.strokeStyle = '#5d4037'; c.lineWidth = 4; c.beginPath(); c.moveTo(310, 500); c.lineTo(452, 780); c.stroke();   // the handrail
  // partition wall with the basement door (x 322..338, y 690..800); door 0 = shut
  cel(c, () => rr(c, 326, 545, 10, 145, 1), '#566478', '#47546a', [0, 0], 1.6);
  const dOpen = st.door ?? 0;
  cel(c, () => rr(c, 320, 690, 18, 110, 2), '#5a3a24', '#45291a', [0, 0], 1.6);
  if (dOpen < 1) { const dw = lerp(52, 6, dOpen); cel(c, () => rr(c, 331 - dw / 2 * (1 - dOpen), 692, dw, 106, 3), '#8a5a35', '#6b4428', [2, 0], 2); circ(c, 331 - dw / 2 * (1 - dOpen) + dw - 8, 748, 3.2); c.fillStyle = GOLD; c.fill(); }
  // upstairs: a window, the clock, the room door, the switchboard
  cel(c, () => rr(c, 222, 310, 60, 70, 4), '#2a4a7a', '#203a60', [0, 0], 2.2); c.strokeStyle = '#6b3f22'; c.lineWidth = 3; c.beginPath(); c.moveTo(252, 310); c.lineTo(252, 380); c.moveTo(222, 345); c.lineTo(282, 345); c.stroke();
  const ck = [330, 330]; cel(c, () => circ(c, ck[0], ck[1], 22), '#fffaf0', '#e6dcc8', [2, 0], 2.4);
  c.strokeStyle = INK; c.lineCap = 'round'; const a = st.clock || 0; c.lineWidth = 3; c.beginPath(); c.moveTo(ck[0], ck[1]); c.lineTo(ck[0] + Math.sin(a / 12) * 11, ck[1] - Math.cos(a / 12) * 11); c.stroke(); c.lineWidth = 2; c.beginPath(); c.moveTo(ck[0], ck[1]); c.lineTo(ck[0] + Math.sin(a) * 17, ck[1] - Math.cos(a) * 17); c.stroke();
  cel(c, () => rr(c, 456, 410, 38, 110, 3), '#8a5a35', '#6b4428', [2, 0], 2); circ(c, 486, 468, 3); c.fillStyle = GOLD; c.fill();
  cel(c, () => rr(c, BOARD[0] - 52, BOARD[1] - 40, 104, 84, 8), '#f4ecd8', '#d9ccb0', [2, 0], 2.4);
  for (let i = 0; i < 3; i++) {
    const x = SWX(i), on = st.sw?.[i];
    cel(c, () => rr(c, x - 9, 380, 18, 34, 4), '#2b2b2b', '#1a1a1a', [1, 0], 1.6);
    cel(c, () => rr(c, x - 6, on ? 383 : 397, 12, 14, 3), on ? '#f6f2e6' : '#bdb6a4', '#9a9282', [0, 0], 1.4);
    c.font = `900 15px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(i + 1), x, 428);
  }
  if (st.tape) { c.save(); c.translate(SWX(0), 398); c.rotate(-0.35); c.fillStyle = 'rgba(240,220,160,0.95)'; c.fillRect(-16, -7, 32, 14); c.strokeStyle = 'rgba(150,120,60,0.6)'; c.lineWidth = 1; c.strokeRect(-16, -7, 32, 14); c.restore(); }
  // wires (rule 1): three dashed lines down the wall into a knot, then one line to the bulb
  const wk = st.wires || 0;
  if (wk > 0) { c.save(); c.globalAlpha = wk; c.setLineDash([5, 5]); c.lineWidth = 2.5; c.lineCap = 'round';
    for (let i = 0; i < 3; i++) { c.strokeStyle = ['#ffd54f', '#4fc3f7', '#f06292'][i]; c.beginPath(); c.moveTo(SWX(i), 414); c.bezierCurveTo(SWX(i) + 10, 470, 120 + i * 20, 560, 230, 600); c.stroke(); }
    c.strokeStyle = '#ffffff'; c.beginPath(); c.moveTo(230, 600); c.quadraticCurveTo(205, 560, BULB[0] + 2, 552); c.stroke(); c.restore();
    c.save(); c.globalAlpha = wk; title(c, '?', 232, 600, 34, { col: GOLD }); c.restore(); }
  // the bulb
  bulb(c, t, BULB[0], BULB[1], st.bulb || 'off', st.heat ?? 0);
  // basement darkness (the bulb room x 40..326) when the bulb is off
  const dim = st.dim ?? (st.bulb === 'on' ? 0 : 0.35);
  if (dim > 0) { c.fillStyle = `rgba(10,16,34,${dim})`; c.fillRect(40, 545, 286, 255); }
  // house outline
  c.lineWidth = 3; c.strokeStyle = INK; c.strokeRect(40, 284, 460, 528);
}
function bulb(c, t, x, y, state, heat = 0) {
  c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(x, 545); c.lineTo(x, y - 24); c.stroke();
  cel(c, () => rr(c, x - 7, y - 26, 14, 12, 2), '#8a8f99', '#6a6f78', [1, 0], 1.6);
  const fill = state === 'on' ? '#fff3a8' : state === 'warm' ? '#ffb36b' : state === 'cold' ? '#cfe6f5' : '#e6e2d6';
  if (state === 'on') { glow(c, x, y, 200, '#ffe9a0', 0.75); glow(c, x, y, 60, '#ffffff', 0.5); }
  if (state === 'warm') glow(c, x, y, 70, '#ff8a3a', 0.45 + 0.1 * Math.sin(t * 6));
  if (state === 'cold') glow(c, x, y, 50, '#7fc4ff', 0.3);
  cel(c, () => { c.beginPath(); c.arc(x, y, 16, 0, Math.PI * 2); }, fill, S(fill, 0.25), [3, 0], 2);
  c.strokeStyle = state === 'on' ? '#ff9800' : 'rgba(90,60,30,0.7)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - 5, y - 12); c.lineTo(x - 5, y); c.lineTo(x - 2, y + 4); c.lineTo(x + 2, y - 2); c.lineTo(x + 5, y + 4); c.lineTo(x + 5, y - 12); c.stroke();
  if (state === 'warm' || heat > 0) { const k = state === 'warm' ? 1 : heat; c.save(); c.globalAlpha = 0.7 * k; c.strokeStyle = '#ff7043'; c.lineWidth = 2.2; c.lineCap = 'round';
    for (let i = -1; i <= 1; i++) { c.beginPath(); for (let j = 0; j <= 10; j++) { const yy = y - 22 - j * 4, xx = x + 22 + i * 10 + Math.sin(t * 8 + j * 0.9 + i) * 3; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore(); }
}
// Aarav: the path down (board → stairs → basement door → under the bulb)
const PATH = [[205, 520], [300, 520], [440, 800], [345, 800], [228, 800]];
const PL = PATH.slice(1).map((p, i) => Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1])), PTOT = PL.reduce((a, b) => a + b, 0);
function along(p) { let d = clamp(p) * PTOT; for (let i = 0; i < PL.length; i++) { if (d <= PL[i] || i === PL.length - 1) { const k = clamp(d / PL[i]); const A = PATH[i], B = PATH[i + 1]; return { x: lerp(A[0], B[0], k), y: lerp(A[1], B[1], k), flip: B[0] >= A[0] ? 1 : -1, seg: i }; } d -= PL[i]; } }
function aarav(c, t, a) {
  if (!a) return;
  const wp = a.walk ? walk(t * 7, 0.85) : {};
  person(c, { x: a.x, y: a.y, h: 112, t, flip: a.flip ?? -1, pose: { ...wp, ...(a.pose || {}) }, face: { expr: a.expr || 'neutral', look: a.look || [1, 0] } });
}
const AT_BOARD = (o = {}) => ({ x: 205, y: 520, flip: -1, ...o });
const REACH = { armF: [1.75, 0.25], handF: 'point' };
const AT_BULB = (o = {}) => ({ x: 228, y: 800, flip: -1, pose: { armF: [2.4, 0.1], handF: 'open' }, ...o });
function stageEmpty(c, t) { sky(c, t); house(c, t, { sw: [0, 0, 0], bulb: 'off', door: 0 }); }

// ---------------------------------------------------------------- scenes
function sHouse(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id);
  sky(c, t);
  const end = t < RW0;
  let st = { sw: [0, 0, 0], bulb: 'off', door: 1, wires: 0 }, a = AT_BOARD();
  if (end) { st = { sw: [0, 1, 0], tape: true, bulb: 'warm', door: 1 }; a = AT_BULB({ expr: 'happy' }); }
  else {
    st.wires = seg(t, A('rule1') + 0.2, A('rule1') + 0.7) * (1 - seg(t, Bn('rule1') + 0.05, Bn('rule1') + 0.3));
    st.door = t < A('rule2') + 0.3 ? 1 : 1 - E(t, A('rule2') + 0.3, A('rule2') + 0.7, ease.out);
    if (t > A('rule3') && t < Bn('rule3')) { const f = Math.floor((t - A('rule3')) * 3); st.sw = [0, f % 2, (f >> 1) % 2]; a.pose = REACH; }   // flicking 2 and 3 (never 1)
    // the trap: flip switch 3, run down; the bulb is off
    const flipT = A('most') + 0.6, goA = A('most') + 1.1, goB = Bn('most') + 0.3;
    if (t >= A('most') - 0.1) {
      st.sw = [0, 0, t > flipT ? 1 : 0];
      if (t < goA) a = AT_BOARD({ pose: t > flipT - 0.4 ? REACH : undefined });
      else { const p = E(t, goA, goB, x => x), q = along(p); a = { x: q.x, y: q.y, flip: q.flip, walk: p < 1, expr: 'confident' }; if (p >= 1) a = AT_BULB({ expr: t > A('wrong') ? 'surprised' : 'neutral', pose: { armF: [0.4, 0.3] } }); }
      st.door = E(t, goA + 0.9, goA + 1.3);   // he opens the basement door on his way down
      st.bulb = t > A('wrong') ? 'cold' : 'off';
    }
  }
  house(c, t, st); aarav(c, t, a);
  if (end) { tag(c, BULB[0] + 58, BULB[1] - 10, '1 ✓', 1, { kind: 'green', size: 22 }); topTag(c, ['FOUND IN', '1 TRIP!'], 1, { kind: 'red' }); flipC(c, W / 2, 222, 'TRIPS', '01', 1); mascots(c, t, 'happy'); return; }
  if (rewindFx(c, t, RW0, RW1)) { mascots(c, t, 'shock'); return; }
  const k = id => seg(t, A(id) - 0.1, A(id) + 0.2) * (1 - seg(t, Bn(id) + 0.05, Bn(id) + 0.2));
  topTag(c, ['3 SWITCHES', '1 BULB'], seg(t, RW1, RW1 + 0.3) * (1 - seg(t, Bn('hook') + 0.05, Bn('hook') + 0.2)));
  topTag(c, ['ONLY 1 SWITCH', 'WORKS'], k('rule1'));
  topTag(c, ['CAN’T SEE', 'THE BULB'], k('rule2'));
  topTag(c, ['ONLY 1 TRIP', 'DOWN'], k('rule3'), { kind: 'tape' });
  topTag(c, ['WHICH SWITCH?', 'HOW?'], seg(t, A('q') - 0.1, A('q') + 0.2) * (1 - seg(t, A('most') - 0.15, A('most'))), { kind: 'tape', cols: [NAV, RED] });
  topTag(c, ['“FLIP ONE &', 'RUN DOWN”'], seg(t, A('most') - 0.1, A('most') + 0.2) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.25)));
  // rule 2: can't see — a crossed eye over the stairs while the door shuts
  const ek = k('rule2'); if (ek > 0) { c.save(); c.globalAlpha = ek; c.translate(380, 470); cel(c, () => ell(c, 0, 0, 26, 15), '#ffffff', '#dfe6ee', [0, 0], 2.4); circ(c, 0, 0, 8); c.fillStyle = NAV; c.fill(); c.restore(); cross(c, 380, 470, 26, seg(t, A('rule2') + 0.5, A('rule2') + 0.9) * ek); }
  // the trips counter
  if (t >= A('rule3') - 0.1) {
    let s = '01', col, chg;
    if (t >= A('q') - 0.1 && t < A('most') - 0.1) { s = '??'; chg = t - (A('q') - 0.1); }
    const dob = W_(L, 'wrong', 'दोबारा', 2.6);
    if (t > dob - 0.05) { s = '02'; col = '#ff6b6b'; chg = t - dob; }
    flipC(c, W / 2, 222, 'TRIPS', s, seg(t, A('rule3') - 0.1, A('rule3') + 0.2), { col, chg });
  }
  // the question marks over the switches and the bulb
  const qk = seg(t, A('q'), A('q') + 0.3) * (1 - seg(t, A('most') - 0.1, A('most') + 0.1));
  if (qk > 0) [[SWX(0), 345], [SWX(2), 345], [BULB[0] + 50, BULB[1] - 40], [260, 470], [400, 640]].forEach(([x, y], i) => { const p = seg(t, A('q') + i * 0.12, A('q') + i * 0.12 + 0.3) * qk; if (p <= 0) return; c.save(); c.translate(x, y + Math.sin(t * 3 + i) * 5); c.scale(ease.back(clamp(p)), ease.back(clamp(p))); title(c, '?', 0, 0, 44, { col: GOLD }); c.restore(); });
  // "1 OR 2?" next to the dark bulb
  const ok = seg(t, A('wrong') + 0.4, A('wrong') + 0.7) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2));
  if (ok > 0) { tag(c, 110, 590, '1 ?', ok, { kind: 'white', size: 22, rot: -0.06 }); tag(c, 260, 590, '2 ?', Math.min(ok, seg(t, A('wrong') + 0.6, A('wrong') + 0.9)), { kind: 'white', size: 22, rot: 0.06 }); }
  const wr = Bn('wrong') - 0.35;
  redStamp(c, W / 2, 470, 'WRONG!', seg(t, wr, wr + 0.3) * (1 - seg(t, Bn('wrong') + 0.1, Bn('wrong') + 0.25)));
  flashRed(c, t, wr, 0.3);
  mascots(c, t, t > A('wrong') ? 'shock' : t >= A('q') - 0.1 ? 'think' : 'calm');
}
const { sCta, sFollow } = gateScenes(stageEmpty);
// the chalkboard: light AND heat; switch 1 on 10 min; 1 off 2 on; on = 2, off+hot = 1, off+cold = 3
function chalkBulb(c, x, y, r, fill, col, p) {
  if (p <= 0) return; c.save(); c.globalAlpha *= clamp(p * 2); c.translate(x, y); const s = ease.back(clamp(p)); c.scale(s, s);
  circ(c, 0, 0, r); c.fillStyle = fill; c.fill(); c.lineWidth = 3.5; c.strokeStyle = col; c.stroke();
  c.strokeStyle = col; c.lineWidth = 3; c.strokeRect(-r * 0.4, r * 0.85, r * 0.8, r * 0.45);
  c.restore();
}
function sClass(c, t, L) {
  const A = id => L.a(id);
  classBg(c, t);
  const s1 = A('sol1'), s2 = A('sol2'), st1 = A('st1');
  logicTitle(c, t, s1);
  const clear = 1 - seg(t, st1 - 0.2, st1);
  if (clear > 0) {
    c.save(); c.globalAlpha = clear;
    chalkBulb(c, 270, 225, 38, 'rgba(255,240,160,0.18)', '#f4f1e8', seg(t, s1 + 1.2, s1 + 1.6));
    const wl = W_(L, 'sol1', 'रोशनी', 2.0), wh = W_(L, 'sol1', 'गरम', 3.4);
    const arrow = (x0, x1, y, p, col) => { if (p <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = 3.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y); c.lineTo(lerp(x0, x1, clamp(p)), y); c.stroke(); if (p >= 1) { const d = Math.sign(x1 - x0); c.beginPath(); c.moveTo(x1, y); c.lineTo(x1 - d * 10, y - 7); c.moveTo(x1, y); c.lineTo(x1 - d * 10, y + 7); c.stroke(); } c.restore(); };
    arrow(225, 150, 225, seg(t, wl - 0.2, wl + 0.2), GOLD); chalk(c, 'LIGHT', 100, 225, 26, seg(t, wl, wl + 0.4), { col: GOLD });
    arrow(315, 390, 225, seg(t, wh - 0.2, wh + 0.2), '#ff8a65'); chalk(c, 'HEAT', 440, 225, 26, seg(t, wh, wh + 0.4), { col: '#ff8a65' });
    const sk = seg(t, s2 + 0.7, s2 + 1.4); chalk(c, 'LIGHT + HEAT = 2 CLUES', W / 2, 320, 26, sk, { col: '#9be7a8' });
    c.restore();
  }
  // REWIND → THINK BACKWARDS under the board
  const rw = seg(t, s2 - 0.1, s2) * (1 - seg(t, s2 + 0.55, s2 + 0.7));
  if (rw > 0) { vhs(c, t, rw * 0.6, { label: false }); rewindTag(c, W / 2, 470, rw); }
  tag(c, W / 2, 470, 'THINK BACKWARDS', seg(t, s2 + 0.6, s2 + 0.9) * (1 - seg(t, st1 - 0.2, st1)), { kind: 'tape', size: 26 });
  // the steps
  chalk(c, 'SWITCH 1 ON  →  WAIT 10 MIN', W / 2, 168, 22, seg(t, st1 + 0.1, st1 + 1.2), { col: '#f4f1e8' });
  const s2a = A('st2');
  chalk(c, '1 OFF,  2 ON  →  GO DOWN', W / 2, 206, 22, seg(t, s2a + 0.1, s2a + 1.2), { col: '#f4f1e8' });
  const won = W_(L, 'st3', 'जल', 0.4), whot = W_(L, 'st3', 'गरम', 2.0), wcold = W_(L, 'st3', 'ठंडा', 3.6);
  [[110, 'rgba(255,240,140,0.55)', GOLD, ['ON', '= 2'], won], [270, 'rgba(255,140,80,0.45)', '#ff8a65', ['OFF + HOT', '= 1'], whot], [430, 'rgba(120,190,255,0.35)', '#90caf9', ['OFF + COLD', '= 3'], wcold]].forEach(([x, fill, col, txt, at], i) => {
    chalkBulb(c, x, 270, 26, fill, col, seg(t, at - 0.1, at + 0.25));
    chalk(c, txt[0], x, 330, 19, seg(t, at, at + 0.4), { col }); chalk(c, txt[1], x, 357, 21, seg(t, at + 0.25, at + 0.55), { col: i === 1 ? '#9be7a8' : col });
  });
  const ans = W_(L, 'st3', 'तीसरा', 4.4);
  tag(c, W / 2, 478, ['ANSWER:', 'USE THE HEAT'], seg(t, ans - 0.05, ans + 0.25), { kind: 'green', size: 28 });
  const mood = t > ans ? 'happy' : 'think';
  owl(c, 470, 870, t, mood); cat(c, 70, 870, t, mood);
}
// the recap: switch 1 on → 10 minutes → 1 off, 2 on → down → off but hot → switch 1 ✓
function sRecap(c, t, L) {
  const r0 = L.a('recap'), r1 = L.b('recap'), f = (t - r0) / (r1 - r0);
  sky(c, t);
  const st = { sw: [0, 0, 0], bulb: 'off', door: 1, clock: 0 }; let a = AT_BOARD();
  if (f > 0.04) st.sw = [1, 0, 0];
  if (f > 0.04 && f < 0.42) { st.bulb = 'on'; st.dim = 0; }
  st.clock = E(f, 0.1, 0.4, x => x) * Math.PI * 2 * 2.5;
  if (f >= 0.42) { st.sw = [0, 1, 0]; st.bulb = 'warm'; }
  if (f < 0.48) a = AT_BOARD({ pose: (f > 0.0 && f < 0.1) || (f > 0.38 && f < 0.46) ? REACH : undefined, expr: 'confident' });
  else if (f < 0.85) { const q = along(seg(f, 0.48, 0.85)); a = { x: q.x, y: q.y, flip: q.flip, walk: true, expr: 'confident' }; }
  else a = AT_BULB({ expr: f > 0.9 ? 'happy' : 'surprised' });
  house(c, t, st); aarav(c, t, a);
  topTag(c, ['SWITCH 1 ON', 'WAIT 10 MIN'], seg(f, 0, 0.04) * (1 - seg(f, 0.4, 0.44)));
  topTag(c, ['1 OFF · 2 ON', 'GO DOWN!'], seg(f, 0.42, 0.46) * (1 - seg(f, 0.83, 0.86)));
  topTag(c, ['FOUND IN', '1 TRIP!'], seg(f, 0.85, 0.9), { kind: 'green' });
  if (f > 0.1 && f < 0.42) tag(c, 330, 380, '10 MIN', seg(f, 0.1, 0.14) * (1 - seg(f, 0.38, 0.42)), { kind: 'white', size: 18 });
  if (f > 0.86) { tag(c, BULB[0] + 62, BULB[1] - 6, 'HOT! = 1 ✓', seg(f, 0.86, 0.9), { kind: 'green', size: 20 }); }
  flipC(c, W / 2, 222, 'TRIPS', '01', 1, { col: f > 0.85 ? '#7ee08e' : undefined });
  confetti(c, t, lerp(r0, r1, 0.9));
  mascots(c, t, f > 0.85 ? 'happy' : 'think');
}
function sOutro(c, t, L) {
  sky(c, t); house(c, t, { sw: [0, 1, 0], tape: true, bulb: 'warm', door: 1 }); aarav(c, t, AT_BULB({ expr: 'happy' }));
  outroBits(c, t, L, '“2 TRIPS?”', { btnY: 470 });
}
const SCENES = [['hook', sHouse], ['cmt', sCta], ['task', sFollow], ['sol1', sClass], ['recap', sRecap], ['outro', sOutro]];

// ---------------------------------------------------------------- the reel
const at = (s, id) => s.lines[K[id]].a, bt = (s, id) => s.lines[K[id]].b, wS = (s, id, w, fb) => W_(LS(K, s), id, w, fb);
export default {
  ...RIDDLE_BASE,
  slug: 'ek-mauka-02-switch',
  ambience: tl => { const Sh = tl.at(0), T = Sh.start, a = id => T + Sh.lines[K[id]].a; return [
    { type: 'night', from: 0, to: a('sol1'), gain: 0.12 }, { type: 'room', from: 0, to: a('sol1'), gain: 0.12 },
    { type: 'room', from: a('sol1'), to: a('recap'), gain: 0.15 }, { type: 'night', from: a('recap'), to: tl.total, gain: 0.12 }]; },
  shots: [
    { ...shotBase,
      vo: LINES,
      sfx: [
        ...commonSfx(K, RW0, ['rule1', 'rule2', 'rule3', 'most']),
        [s => at(s, 'rule2') + 0.35, 'door', { gain: 0.5 }],
        ...[0, 1, 2, 3, 4, 5].map(i => [s => at(s, 'rule3') + i / 3 + 0.02, 'tap', { gain: 0.35, f: 2600 }]),
        [s => at(s, 'most') + 0.6, 'tap', { gain: 0.45, f: 2600 }], [s => at(s, 'most') + 1.1, 'steps', { n: 9, gap: 0.33, gain: 0.14 }],
        [s => wS(s, 'wrong', 'दोबारा', 2.6), 'slap', { gain: 0.4 }], [s => bt(s, 'wrong') - 0.35, 'impact', { gain: 0.7 }],
        [s => wS(s, 'sol1', 'रोशनी', 2.0), 'scribble', { n: 5, gain: 0.07 }], [s => wS(s, 'sol1', 'गरम', 3.4), 'scribble', { n: 5, gain: 0.07 }],
        [s => at(s, 'sol2') - 0.1, 'glitch', { gain: 0.45 }], [s => at(s, 'sol2') + 0.6, 'pop', { f: 520, gain: 0.22 }],
        [s => at(s, 'st1') + 0.1, 'scribble', { n: 8, gain: 0.07 }], [s => at(s, 'st2') + 0.1, 'scribble', { n: 8, gain: 0.07 }],
        [s => wS(s, 'st3', 'जल', 0.4), 'pop', { f: 700, gain: 0.25 }], [s => wS(s, 'st3', 'गरम', 2.0), 'pop', { f: 560, gain: 0.25 }], [s => wS(s, 'st3', 'ठंडा', 3.6), 'pop', { f: 420, gain: 0.25 }],
        [s => wS(s, 'st3', 'तीसरा', 4.4), 'chime', { gain: 0.9 }], [s => wS(s, 'st3', 'तीसरा', 4.4), 'sparkle', { gain: 0.8 }],
        [s => lerp(at(s, 'recap'), bt(s, 'recap'), 0.04), 'tap', { gain: 0.45, f: 2600 }], [s => lerp(at(s, 'recap'), bt(s, 'recap'), 0.1), 'tick', { n: 8, gap: 0.18, gain: 0.3 }],
        [s => lerp(at(s, 'recap'), bt(s, 'recap'), 0.42), 'tap', { gain: 0.45, f: 2600 }], [s => lerp(at(s, 'recap'), bt(s, 'recap'), 0.48), 'run', { n: 7, gain: 0.12 }],
        [s => lerp(at(s, 'recap'), bt(s, 'recap'), 0.88), 'chime', { gain: 0.8 }], [s => lerp(at(s, 'recap'), bt(s, 'recap'), 0.9), 'cheer', { dur: 2, gain: 0.12 }],
      ],
      draw: makeDraw(K, SCENES) },
  ],
};
export { LINES, K };
