// पुल (17 मिनट): riddle #01, v3, remade to match the user's reference reel (Downloads/example2.mp4, analysed 2026-11-25).
// Reference format, beat by beat:
//   1. Open on the END state ("ALL 4 ACROSS IN 17 MIN!"), then a REWIND to the start.
//   2. Set-up with paper-tag labels, cards and a flip counter.
//   3. The question with "?" marks, "most people say…" shown failing, then a WRONG! stamp.
//   4. "WRITE YOUR ANSWER IN THE COMMENTS" with bubbles, then "FIRST CORRECT ANSWER" (trophy), then "YOUR NAME IN TOMORROW'S RIDDLE".
//   5. "5 SECOND TASK", then "THEY ALREADY FOLLOW" (the crowd fills in), then "JOIN THEM!" with a 05→01 flip, YOU and ✓FOLLOWING.
//   6. Hard cut to a classroom chalkboard: SOLUTION, THE LOGIC, REWIND, THINK BACKWARDS, the steps, then "ANSWER: 17 MIN".
//   7. Hard cut back to the bridge: a quick replay and the bridge snapping behind them, then "AND YOU?" "19?", bubbles, ✓FOLLOWING.
// Look: bright flat cartoon (night, but colourful), English uppercase labels, two corner mascots, NO subtitles.
// Voice: fast, casual "तुम" host (aditya_hi_conversational, pace 1.15), each line voiced on its own, short gaps.
// Make it:  node make.mjs --reel=riddle1
import { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, rr, ell, circ, poly, title, cam, person, walk, handAt, joints, cel, S, impact,
  INK, CORAL, AMBER, TEAL, glow, dark, vignette, prepLines, W_, BASE, wordAt, card, bigTitle } from '../paw.mjs';
import { caneStick } from '../dadaji.mjs';
import { TAU, NAVY, seriesPill, chip, chipRow, timerChip, stamp, cross, badge, countdown, vhs, flashRed, flashCol, torchBeam, torchBody } from '../riddle.mjs';

const N_EP = 1;
// ---------------------------------------------------------------- the script (casual "तुम" host, like the reference)
const LINES = [
  { id: 'hook', text: 'रात को चार लोग, एक पुराने रस्सी वाले पुल पर पहुँचते हैं।', gap: 0.15 },
  { id: 'limit', text: 'ये पुल ठीक 17 मिनट बाद टूट जाएगा।', gap: 0.15 },
  { id: 'rules', text: 'पुल पर एक बार में सिर्फ़ 2 लोग, और टॉर्च सिर्फ़ एक।', gap: 0.15 },
  { id: 'torch', text: 'बिना टॉर्च कोई नहीं चलेगा, तो टॉर्च हर बार वापस लानी पड़ेगी।', gap: 0.15 },
  { id: 'speeds', text: 'पहला 1 मिनट लेता है, दूसरा 2, तीसरा 5, और चौथा 10 मिनट।', gap: 0.15 },
  { id: 'pair', text: 'और दो लोग साथ चलें, तो धीमे वाले की स्पीड से चलते हैं।', gap: 0.15 },
  { id: 'q', text: 'तो सवाल ये है, चारों 17 मिनट में पुल कैसे पार करेंगे?', gap: 0.15 },
  { id: 'most', text: 'ध्यान से सोचना, ज़्यादातर लोग कहते हैं— सबसे तेज़ वाला सबको एक-एक करके छोड़ आए।', gap: 0.15 },
  { id: 'wrong', text: 'पर उसमें 19 मिनट लगते हैं, और पुल 17 पर ही टूट जाता है।', gap: 0.15 },
  { id: 'cmt', text: 'अपना आंसर कमेंट्स में लिखो।', gap: 0.15 },
  { id: 'prize', text: 'जो सबसे पहले सही जवाब देगा, उसका नाम कल की पहेली में लिया जाएगा।', gap: 0.15 },
  { id: 'task', text: 'सलूशन से पहले, 5 सेकंड का काम।', gap: 0.15 },
  { id: 'crowd', text: 'जो लोग रोज़ यहाँ पहेलियाँ सॉल्व करते हैं, उन्होंने फ़ॉलो कर रखा है।', gap: 0.15 },
  { id: 'join', text: 'तुम भी उनमें शामिल हो जाओ। फ़ॉलो करो, फिर सलूशन सुनो। चलो।', gap: 0.15 },
  { id: 'sol1', text: 'अब देखते हैं। सबसे धीमे दो, 5 और 10, अलग गए तो 15 मिनट वहीं गए।', gap: 0.15 },
  { id: 'sol2', text: 'तो उल्टा सोचो— दोनों सबसे धीमे, एक साथ जाएँ, तो सिर्फ़ 10 मिनट।', gap: 0.15 },
  { id: 'st1', text: 'पहले 1 और 2 जाते हैं— 2 मिनट। 1 वापस आता है— 3।', gap: 0.15 },
  { id: 'st2', text: 'अब 5 और 10 मिलकर जाते हैं— 13। 2 वापस आता है— 15।', gap: 0.15 },
  { id: 'st3', text: 'और आख़िर में 1 और 2 फिर से— पूरे 17 मिनट!', gap: 0.15 },
  { id: 'hold', text: 'ANSWER', silent: true, nosub: true, dur: 1.4, gap: 0.05 },   // the answer holds on the board (the reference holds it ~3 s)
  { id: 'recap', text: 'यानी अलग-अलग जाओ तो 19, मिलकर जाओ तो 17। और आख़िरी कदम पर… पुल टूट गया!', gap: 0.15 },
  { id: 'outro', text: 'तो क्या तुम भी 19 सोच रहे थे? कमेंट्स में बताओ, और देखो कल किसका नाम आता है।', gap: 0.3 },
];
const K = prepLines(LINES);

// ---------------------------------------------------------------- the cast
// आप = Aarav (adult.mjs default style). The friend: maroon hoodie, glasses, curly hair. The sister: a yellow raincoat and
// a bandaged ankle. Chacha ji: a grey shawl over a kurta, round glasses, a maroon monkey cap and a walking stick.
const FRIEND = { skin: '#b07a52', hair: '#1a1416', top: '#e8e0d0', jacket: '#8a2a3a', pants: '#2a2a34', shoes: '#d8d4cc', sole: '#8a8a90', hairStyle: 'curly', glasses: true };
const SISTER = { skin: '#c99068', hair: '#2a2228', hairStyle: 'long', top: '#f2c84a', jacket: '#e0a820', pants: '#34385a', shoes: '#5a3a2a', sole: '#3a2418' };
const CHACHA = { skin: '#b07850', hair: '#e0dad0', hairStyle: 'neat', top: '#e8e0d0', jacket: '#7a7470', kurta: true, pants: '#e3dccb', shoes: '#4a3424', sole: '#2a1c14', glasses: true };
const CAST = {
  A: { style: null, mins: 1, col: TEAL, name: 'आप' },
  F: { style: FRIEND, mins: 2, col: '#c04a62', name: 'दोस्त' },
  S: { style: SISTER, mins: 5, col: '#e8b020', name: 'बहन' },
  C: { style: CHACHA, mins: 10, col: '#a8a49c', name: 'चाचा जी' },
};
const STEP = { 1: 7, 2: 6, 5: 4.2, 10: 3.1 };   // walk-cycle speed by minutes (a pair walks at the slower one's pace)
function monkeyCap(c, P) {
  const J = joints(P), hu = 16 * J.u, f = P.flip ?? 1, L = Math.max(1.7, 2.7 * P.h / 500) / hu;
  c.save(); c.translate(P.x, P.y); if (f < 0) c.scale(-1, 1); c.translate(J.head[0], J.head[1]); c.rotate(J.lean + (P.pose?.headTilt || 0)); c.scale(hu, hu);
  cel(c, () => { c.beginPath(); c.moveTo(0.5, -0.24); c.quadraticCurveTo(0.56, -0.8, 0.0, -0.82); c.quadraticCurveTo(-0.58, -0.8, -0.56, -0.18); c.quadraticCurveTo(-0.6, 0.2, -0.44, 0.32); c.lineTo(-0.22, 0.26); c.quadraticCurveTo(-0.24, -0.02, -0.16, -0.2); c.closePath(); }, '#8a3236', '#5e1e22', [-0.05, 0.04], L);
  c.strokeStyle = '#b04a4e'; c.lineWidth = 0.1; c.lineCap = 'round'; c.beginPath(); c.moveTo(-0.16, -0.24); c.quadraticCurveTo(0.18, -0.34, 0.5, -0.27); c.stroke();
  c.strokeStyle = 'rgba(255,200,190,0.25)'; c.lineWidth = 0.025; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-0.4 + i * 0.18, -0.7 + Math.abs(i - 2) * 0.05); c.lineTo(-0.38 + i * 0.18, -0.36); c.stroke(); }
  c.restore();
}
function bandage(c, P) {
  const J = joints(P), u = J.u, f = P.flip ?? 1, an = J.legF.an;
  c.save(); c.translate(P.x, P.y); if (f < 0) c.scale(-1, 1);
  cel(c, () => rr(c, an[0] - 3.2 * u, an[1] - 7 * u, 6.4 * u, 6 * u, 1.5 * u), '#efe8da', '#c8c0b0', [-0.5 * u, 0], Math.max(1.4, 2.2 * P.h / 500));
  c.restore();
}
// one person: walk 0..1, flip, speed (walk-cycle speed), expr, look, alpha
function who(c, t, id, x, y, h, o = {}) {
  const C = CAST[id], wk = o.walk || 0, sp = o.speed || STEP[C.mins];
  const wp = wk > 0 ? walk(t * sp + (o.ph || 0), 0.8 * wk) : {};
  let pose = { ...wp, ...(o.pose || {}) };
  if (id === 'C') pose = { ...pose, lean: 0.14, headY: 1.4, armF: [0.62, -0.42], handF: 'fist' };
  if (id === 'S' && wk > 0) pose.lean = (pose.lean || 0) + 0.04 + Math.abs(Math.sin(t * sp)) * 0.05;   // the limp
  if (o.torch) { pose.armF = [1.25, -0.15]; pose.handF = 'fist'; }
  const P = { x, y, h, t, flip: o.flip ?? 1, pose, face: { expr: o.expr || (id === 'C' ? 'tired' : 'neutral'), look: o.look || [1, 0.1] }, alpha: o.alpha ?? 1, seed: id.charCodeAt(0) };
  if (C.style) P.style = C.style;
  person(c, P);
  if (id === 'C') { const hd = handAt(P, 'F'); c.save(); c.globalAlpha *= o.alpha ?? 1; caneStick(c, [hd[0] + 2 * P.flip, hd[1] - 6], [hd[0] + 14 * P.flip, y + 2], h / 230); c.restore(); monkeyCap(c, P); }
  if (id === 'S') bandage(c, P);
  return P;
}

// ---------------------------------------------------------------- the gorge, side view (the puzzle board)
// left cliff (start) | the rope bridge | right cliff (goal). The action stays above the right-side button area.
const G = { lx: 112, ly: 470, rx: 404, ry: 460, sag: 30, rope: 44, len: 300 };
const NP = 24, MISSING = new Set([6, 11, 17]);
const SLOT = { L: { A: 94, F: 72, S: 50, C: 27 }, R: { A: 424, F: 446, S: 468, C: 490 } };
// the deck as a chain of points (left end first). fall 0..1: the left rope has snapped and the bridge swings down from the right post
function chain(t, fall = 0, extra = 0) {
  const pts = [];
  if (fall <= 0) {
    for (let i = 0; i <= NP; i++) { const u = i / NP, s = Math.sin(Math.PI * u); pts.push([lerp(G.lx, G.rx, u), lerp(G.ly, G.ry, u) + (G.sag + extra) * s + Math.sin(t * 1.4 + u * 3) * 1.4 * s]); }
    return pts;
  }
  const k = clamp(fall), e = ease.in(clamp(k * 1.25)), sw = Math.sin(k * 9) * 0.16 * (1 - k);
  const th = lerp(Math.PI - 0.06, Math.PI / 2 + 0.1, e) + sw, segL = G.len / NP;
  let p = [G.rx, G.ry]; const back = [p];
  for (let i = NP - 1; i >= 0; i--) { const lag = (1 - i / NP) * 0.5 * (1 - e) * (1 - k); const a = th - lag; p = [p[0] + Math.cos(a) * segL, p[1] + Math.sin(a) * segL]; back.push(p); }
  return back.reverse();
}
const deckAt = (pts, u) => { const f = clamp(u) * NP, i = Math.min(NP - 1, Math.floor(f)), k = f - i; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; };
function sideBg(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, 640, [[0, '#03050b'], [1, '#101b34']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const r = rng(i * 7 + 3); c.fillStyle = `rgba(255,255,255,${0.15 + 0.45 * r() * (0.7 + 0.3 * Math.sin(t * 2 + i))})`; c.fillRect(r() * W, r() * 380, 1.3, 1.3); }
  circ(c, 456, 290, 19); c.fillStyle = '#e8e6da'; c.fill(); glow(c, 456, 290, 130, '#c8d8ff', 0.22);
  poly(c, [[0, 400], [60, 352], [130, 380], [210, 330], [300, 372], [380, 338], [460, 368], [540, 344], [540, 470], [0, 470]]); c.fillStyle = '#0e172b'; c.fill();
  poly(c, [[0, 430], [90, 400], [180, 425], [270, 398], [360, 428], [450, 404], [540, 420], [540, 480], [0, 480]]); c.fillStyle = '#0a1222'; c.fill();
  c.fillStyle = lin(c, 0, 470, 0, H, [[0, '#0a1324'], [0.6, '#05080f'], [1, '#03050a']]); c.fillRect(0, 470, W, H - 470);
  c.fillStyle = lin(c, 0, 600, 0, 700, [[0, 'rgba(140,170,220,0)'], [0.5, 'rgba(140,170,220,0.07)'], [1, 'rgba(140,170,220,0)']]); c.fillRect(0, 600, W, 100);   // mist
  c.fillStyle = '#0b1a2c'; c.fillRect(0, 900, W, 60);   // the river
  c.strokeStyle = 'rgba(220,235,255,0.22)'; c.lineWidth = 2; for (let i = 0; i < 9; i++) { const y = 908 + (i % 3) * 16, x0 = ((t * 60 + i * 97) % 640) - 80; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + 60, y); c.stroke(); }
  // the cliffs
  const rock = '#283042', rockS = '#191e2b';
  cel(c, () => poly(c, [[-10, G.ly], [G.lx + 6, G.ly], [G.lx + 12, G.ly + 26], [G.lx - 2, G.ly + 90], [G.lx + 8, G.ly + 170], [G.lx - 14, G.ly + 300], [G.lx - 4, H + 10], [-10, H + 10]]), rock, rockS, [-8, 0], 2.4);
  cel(c, () => poly(c, [[G.rx - 6, G.ry], [W + 10, G.ry], [W + 10, H + 10], [G.rx + 18, H + 10], [G.rx + 30, G.ry + 330], [G.rx + 6, G.ry + 220], [G.rx + 16, G.ry + 110], [G.rx - 10, G.ry + 30]]), rock, rockS, [8, 0], 2.4);
  c.fillStyle = '#2d3a34'; c.fillRect(-10, G.ly - 3, G.lx + 16, 6); c.fillRect(G.rx - 6, G.ry - 3, W - G.rx + 16, 6);   // grass edges
  for (const [x, y, s] of [[10, G.ly, 1], [58, G.ly, 0.7], [520, G.ry, 1.1], [478, G.ry, 0.75]]) { c.fillStyle = '#0a1018'; poly(c, [[x, y - 70 * s], [x - 16 * s, y], [x + 16 * s, y]]); c.fill(); }   // pines
}
function bridgeSide(c, t, pts, o = {}) {
  const fall = o.fall || 0;
  const rp = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(NP, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1; return [p[0] + ty / l * G.rope, p[1] - tx / l * G.rope]; });
  const line = (P, col, w) => { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); };
  // posts
  const post = (x, y) => cel(c, () => rr(c, x - 4, y - G.rope - 12, 8, G.rope + 22, 2), '#6a4a30', '#4a3220', [2, 0], 2);
  post(G.lx, G.ly); post(G.rx, G.ry);
  // suspenders, the support rope under the deck, the planks, the hand rope
  c.strokeStyle = 'rgba(190,160,110,0.55)'; c.lineWidth = 1.2; for (let i = 1; i < NP; i += 2) { c.beginPath(); c.moveTo(rp[i][0], rp[i][1]); c.lineTo(pts[i][0], pts[i][1]); c.stroke(); }
  line(pts.map(p => [p[0], p[1] + 4]), INK, 3);
  for (let i = 0; i < NP; i++) {
    if (MISSING.has(i)) continue;
    const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l;
    const A = [a[0] + ux * 0.8, a[1] + uy * 0.8], B = [b[0] - ux * 0.8, b[1] - uy * 0.8];
    line([A, B], INK, 9); line([A, B], i % 2 ? '#7a5236' : '#8a5e3e', 6.2);
  }
  line(rp, INK, 4.6); line(rp, '#b89a6a', 2.6);
  // the fray at the left post (the motif): coral strands; after the snap, a short frayed stub hangs from the post
  if (fall <= 0) { const q = rp[1]; c.strokeStyle = CORAL; c.lineWidth = 1.4; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(q[0] - 6, q[1] - 2 + i); c.quadraticCurveTo(q[0], q[1] + 4 + i * 2, q[0] + 6, q[1] - 1 + i); c.stroke(); } }
  else { c.save(); c.translate(G.lx, G.ly - G.rope); c.rotate(Math.sin(t * 3) * 0.1 * (1 - fall * 0.5)); line([[0, 0], [3, 18], [1, 34]], INK, 4.6); line([[0, 0], [3, 18], [1, 34]], '#b89a6a', 2.6); c.strokeStyle = CORAL; c.lineWidth = 1.3; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(1, 34); c.lineTo(1 + i * 3, 42); c.stroke(); } c.restore(); }
}
// a trip: slot -> post -> deck -> post -> slot. p 0..1; dir +1 = to the right cliff. Returns [x, y, onBridge]
function along(p, id, dir, pts) {
  const fx = dir > 0 ? SLOT.L[id] : SLOT.R[id], tx = dir > 0 ? SLOT.R[id] : SLOT.L[id], p0 = dir > 0 ? G.lx : G.rx, p1 = dir > 0 ? G.rx : G.lx;
  const d1 = Math.abs(p0 - fx), d3 = Math.abs(tx - p1), D = d1 + G.len + d3, s = clamp(p) * D;
  if (s < d1) return [lerp(fx, p0, s / d1), dir > 0 ? G.ly : G.ry, false];
  if (s < d1 + G.len) { const u = (s - d1) / G.len, q = deckAt(pts, dir > 0 ? u : 1 - u); return [q[0], q[1], true]; }
  return [lerp(p1, tx, (s - d1 - G.len) / d3), dir > 0 ? G.ry : G.ly, false];
}
// where everyone is at time t, given the trips. Followers trail the leader a little.
function stage(t, moves, pts) {
  const side = { A: -1, F: -1, S: -1, C: -1 }, out = { pos: {}, holder: 'A', el: 0, trip: 0, moving: null }, all = [];
  moves.forEach((m, i) => {
    if (t < m.a) return;
    const p = clamp((t - m.a) / (m.b - m.a));
    out.holder = m.who[0]; out.el = lerp(m.m[0], m.m[1], p); out.trip = m.n ?? i + 1;
    if (p >= 1 && !m.partial) m.who.forEach(id => { side[id] = m.dir; });
    else { out.moving = { m, p: m.partial ? p * m.partial : p }; all.push(out.moving); }   // trips may overlap by a moment
  });
  for (const id of 'AFSC') {
    const mv = [...all].reverse().find(v => v.m.who.includes(id)) || null;
    if (mv) {
      const j = mv.m.who.indexOf(id), o = j * 0.05, pp = clamp(mv.p * (1 + o) - o), mins = Math.max(...mv.m.who.map(w => CAST[w].mins));
      const [x, y, on] = along(pp, id, mv.m.dir, pts);
      out.pos[id] = { x, y, flip: mv.m.dir, walk: pp > 0 && pp < 1 ? 1 : 0, speed: STEP[mins], on };
    } else out.pos[id] = { x: side[id] < 0 ? SLOT.L[id] : SLOT.R[id], y: side[id] < 0 ? G.ly : G.ry, flip: side[id] < 0 ? 1 : -1, walk: 0 };
  }
  return out;
}
const camX = (t, moves, pts, idle) => { let s = 0; for (let i = 0; i < 6; i++) { const st = stage(t - i * 0.08, moves, pts); s += st.moving ? st.moving.m.who.reduce((a, id) => a + st.pos[id].x, 0) / st.moving.m.who.length : idle; } return s / 6; };
// the side view: o = { moves, fall, sag, z, x, y, badges, torch (0..1 on), dim, ghosts:k, throwK, hide:{id:true}, hop:{id:[k]} , expr:{id} }
function sideView(c, t, o = {}) {
  const pts = chain(t, o.fall || 0, o.sag || 0), moves = o.moves || [], st = stage(t, moves, pts);
  if (o.adjust) o.adjust(st, pts);
  const z = o.z ?? 1, cx = o.x ?? (z > 1 ? camX(t, moves, pts, o.idle ?? 216) : W / 2), cy = o.y ?? (z > 1 ? 410 : H / 2);
  const hw = W / 2 / z, hh = H / 2 / z, C0 = { z: z * (o.zk || 1), x: clamp(cx, hw, W - hw), y: clamp(cy, hh, H - hh) };
  const scr = (x, y) => [(x - C0.x) * C0.z + W / 2, (y - C0.y) * C0.z + H / 2];
  c.save(); cam(c, C0);
  sideBg(c, t); bridgeSide(c, t, pts, o);
  if (o.ghosts > 0) for (const [k, u, id] of [[0, 0.36, 'F'], [1, 0.5, 'S'], [2, 0.64, 'C']]) { const g = clamp(o.ghosts * 3 - k), q = deckAt(pts, u); if (g > 0) who(c, t, id, q[0], q[1], 82, { alpha: 0.42 * g * (o.ghostOut ?? 1), flip: 1 }); }
  const H0 = 82, order =Object.keys(st.pos).sort((a, b) => st.pos[a].x - st.pos[b].x);
  let tor = null;
  for (const id of order) {
    if (o.hide?.[id]) continue;
    const ps = st.pos[id], hop = o.hop?.[id] || 0, holds = st.holder === id && (o.torch ?? 1) > 0 && !o.thrown;
    const P = who(c, t, id, ps.x, ps.y - hop, H0, { walk: ps.walk, flip: ps.flip, speed: ps.speed, torch: holds, expr: o.expr?.[id] || (id === 'A' && ps.walk ? 'confident' : undefined), look: [1, 0.15] });
    if (holds) { const hd = handAt(P, 'F'); tor = { x: hd[0], y: hd[1], f: ps.flip }; }
    if (o.badges) { const bk = typeof o.badges === 'number' ? o.badges : 1, txt = o.badgeTxt?.[id] ?? String(CAST[id].mins); badge(c, ps.x + 2 * ps.flip, ps.y - hop - H0 - 14, txt, bk, { r: 11, col: o.badgeCol?.[id] || CAST[id].col, glow: o.badgeGlow?.[id] || 0 }); }
  }
  if (tor) torchBody(c, tor.x, tor.y, tor.f > 0 ? 0.28 : Math.PI - 0.28, 0.85, o.torch ?? 1);
  if (o.thrown) o.thrown(c, pts);
  c.restore();
  // night: everything dark except the torch's pool and beam
  const lights = [];
  if (tor) { const [sx, sy] = scr(tor.x, tor.y); lights.push([sx, sy, 170 * C0.z, '#ffd890', 0.55 * (o.torch ?? 1)]); }
  dark(c, o.dark ?? 0.42, lights);
  if (tor) { const [sx, sy] = scr(tor.x, tor.y); torchBeam(c, sx, sy, tor.f > 0 ? 0.3 : Math.PI - 0.3, 210 * C0.z, 0.3, 0.42 * (o.torch ?? 1)); }
  return { st, pts, scr, C0 };
}

// ---------------------------------------------------------------- the gorge in perspective (the hook / the cover, the torch sweep)
const VP = [300, 452];
const pd = d => ({ y: VP[1] + 540 / d, hw: 200 / d, cx: VP[0] - 70 / d, rh: 150 / d });
const PMISS = new Set([3, 8, 13, 21]);
function perspSet(c, t, o = {}) {
  c.fillStyle = lin(c, 0, 0, 0, 520, [[0, '#03050b'], [1, '#121d38']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 80; i++) { const r = rng(i * 13 + 5); c.fillStyle = `rgba(255,255,255,${0.15 + 0.5 * r() * (0.7 + 0.3 * Math.sin(t * 2 + i))})`; c.fillRect(r() * W, r() * 430, 1.3, 1.3); }
  circ(c, 470, 400, 15); c.fillStyle = '#e8e6da'; c.fill(); glow(c, 470, 400, 120, '#c8d8ff', 0.22);
  poly(c, [[0, 420], [70, 392], [150, 414], [240, 386], [330, 418], [420, 394], [540, 412], [540, 470], [0, 470]]); c.fillStyle = '#0d1629'; c.fill();
  c.fillStyle = lin(c, 0, 452, 0, H, [[0, '#070c18'], [1, '#020306']]); c.fillRect(0, 452, W, H - 452);
  cel(c, () => poly(c, [[150, 450], [440, 446], [470, 466], [130, 470]]), '#151b28', '#0c1018', [0, 2], 1.6);   // the far cliff
  c.strokeStyle = 'rgba(220,235,255,0.12)'; c.lineWidth = 2; for (let i = 0; i < 8; i++) { const y = 900 + (i % 4) * 14, x0 = ((t * 50 + i * 131) % 700) - 100; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + 50, y); c.stroke(); }
  // planks, far to near
  for (let i = 40; i >= 0; i--) {
    if (PMISS.has(i)) continue;
    const d0 = 1 + i * 0.42, d1 = d0 + 0.3, A = pd(d1), B = pd(d0), fog = 1 - 1 / Math.pow(d0, 0.6);
    poly(c, [[A.cx - A.hw, A.y], [A.cx + A.hw, A.y], [B.cx + B.hw, B.y], [B.cx - B.hw, B.y]]);
    c.fillStyle = mix(i % 2 ? '#7a5236' : '#8a5e3e', '#0a0e18', fog * 0.85); c.fill(); c.lineWidth = Math.max(0.6, 2.4 / Math.sqrt(d0)); c.strokeStyle = INK; c.stroke();
  }
  // hand ropes + suspenders
  for (const sd of [-1, 1]) {
    let prev = null;
    for (let i = 0; i <= 120; i++) {
      const d = 1.05 + i * 0.16, P = pd(d), sag = 12 / d * Math.abs(Math.sin(Math.PI * (d - 1.05) / 3.6)), pt = [P.cx + sd * P.hw, P.y - P.rh + sag];
      if (prev) { c.beginPath(); c.moveTo(prev[0], prev[1]); c.lineTo(pt[0], pt[1]); c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = Math.max(1, 6 / Math.pow(d, 0.7)); c.stroke(); c.strokeStyle = mix('#b89a6a', '#0a0e18', 1 - 1 / Math.pow(d, 0.6)); c.lineWidth = Math.max(0.5, 3.4 / Math.pow(d, 0.7)); c.stroke(); }
      if (i % 3 === 0) { c.beginPath(); c.moveTo(pt[0], pt[1]); c.lineTo(P.cx + sd * P.hw, P.y); c.strokeStyle = 'rgba(190,160,110,0.35)'; c.lineWidth = Math.max(0.4, 1.4 / Math.sqrt(d)); c.stroke(); }
      prev = pt;
    }
    const P = pd(1.12); cel(c, () => rr(c, P.cx + sd * P.hw - 9, P.y - P.rh - 26, 18, P.rh + 40, 3), '#6a4a30', '#4a3220', [3, 0], 2.4);   // the near posts
  }
  if (o.fray !== false) {   // the fray on the near left rope: three strands left, one coral
    const P = pd(1.7), x = P.cx - P.hw, y = P.y - P.rh + 12 / 1.7 * Math.abs(Math.sin(Math.PI * 0.65 / 3.6));
    c.fillStyle = '#05070d'; ell(c, x + 4, y + 1, 15, 7); c.fill();
    for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x - 12, y - 2 + i * 2.5); c.quadraticCurveTo(x + 3, y + 5 + i * 2, x + 18, y + i * 2); c.strokeStyle = INK; c.lineWidth = 2.6; c.stroke(); c.strokeStyle = i === 1 ? CORAL : '#c8a878'; c.lineWidth = 1.5; c.stroke(); }
    if (o.frayGlow) glow(c, x + 3, y + 3, 40, CORAL, o.frayGlow);
  }
  // near rocks
  cel(c, () => poly(c, [[-10, 860], [60, 842], [96, 900], [70, H + 10], [-10, H + 10]]), '#202636', '#141824', [-4, 0], 2.4);
  cel(c, () => poly(c, [[W + 10, 850], [480, 838], [450, 900], [470, H + 10], [W + 10, H + 10]]), '#202636', '#141824', [4, 0], 2.4);
}
// darkness everywhere outside a torch beam coming from (x, y) along ang
function beamDark(c, x, y, ang, len, spread, a) {
  c.save(); c.beginPath(); c.rect(0, 0, W, H); c.moveTo(x, y); c.arc(x, y, len, ang - spread, ang + spread); c.closePath(); c.fillStyle = `rgba(2,3,8,${a})`; c.fill('evenodd'); c.restore();
  torchBeam(c, x, y, ang, len, spread, 0.34);
}


// ---------------------------------------------------------------- the reference look: bright flat pieces
const EN = '"Segoe UI Black", "Arial Black", "Segoe UI", sans-serif';
const CHALK = '"Segoe Print", "Comic Sans MS", sans-serif';
const NAV = '#1c2a4d', GOLD = '#f7c93b', RED = '#d32f2f', GRN = '#2e8b57', PAPER = '#f1e5c8';
// a label: paper tag (cream), tape (yellow), red, green. lines = string or array; cols = per-line colours
function tag(c, x, y, lines, k, o = {}) {
  if (k <= 0) return; lines = [].concat(lines);
  const size = o.size || 25, kind = o.kind || 'paper';
  const bg = { paper: PAPER, tape: GOLD, red: '#c62828', green: GRN, white: '#ffffff' }[kind];
  const fg = kind === 'red' || kind === 'green' ? '#ffffff' : NAV;
  c.save(); c.font = `900 ${size}px ${EN}`;
  const w = Math.max(...lines.map(l => c.measureText(l).width)) + size * 1.3, h = lines.length * size * 1.2 + size * 0.75;
  const s = ease.back(clamp(k)); c.translate(x, y); c.rotate(o.rot ?? (kind === 'paper' ? -0.012 : 0.012)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 5; c.shadowBlur = 9;
  const r = rng(lines.join('').length * 7 + 1); c.beginPath(); c.moveTo(-w / 2, -h / 2);
  for (let i = 1; i <= 10; i++) c.lineTo(-w / 2 + w * i / 10, -h / 2 + (r() - 0.5) * 2.5);
  for (let i = 1; i <= 4; i++) c.lineTo(w / 2 + (r() - 0.5) * 2.5, -h / 2 + h * i / 4);
  for (let i = 9; i >= 0; i--) c.lineTo(-w / 2 + w * i / 10, h / 2 + (r() - 0.5) * 2.5);
  c.closePath(); c.fillStyle = bg; c.fill(); c.shadowColor = 'transparent';
  if (kind === 'tape') { c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(-w / 2, -h / 2, w, h * 0.28); }
  c.textAlign = 'center'; c.textBaseline = 'middle';
  lines.forEach((l, i) => { c.fillStyle = o.cols?.[i] || fg; c.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.2 + size * 0.04); });
  c.restore();
}
const topTag = (c, lines, k, o) => tag(c, W / 2, o?.y ?? 118, lines, k, o);
// the flip counter: [label] + black tiles with white digits; chg = seconds since the value changed (a quick flip)
function flipC(c, x, y, label, str, k, o = {}) {
  if (k <= 0) return;
  c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  const tw = 36, th = 48, gap = 5, n = str.length; c.font = `900 15px ${EN}`; const lw = label ? c.measureText(label).width + 14 : 0;
  const w0 = lw + n * tw + (n - 1) * gap + 22, h0 = th + 14;
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 4; c.shadowBlur = 7; rr(c, -w0 / 2, -h0 / 2, w0, h0, 10); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
  if (label) { c.fillStyle = NAV; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(label, -w0 / 2 + 11, 1); }
  for (let i = 0; i < n; i++) {
    const x0 = -w0 / 2 + 11 + lw + i * (tw + gap), fl = o.chg != null ? clamp(o.chg / 0.16) : 1;
    c.save(); c.translate(x0 + tw / 2, 0); c.scale(1, 0.25 + 0.75 * fl);
    rr(c, -tw / 2, -th / 2, tw, th, 5); c.fillStyle = '#151515'; c.fill();
    c.font = `900 34px ${EN}`; c.fillStyle = o.col || '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(str[i], 0, 2);
    c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(-tw / 2, -1, tw, 2);
    c.restore();
  }
  c.restore();
}
// a red rubber stamp ("WRONG!")
function redStamp(c, x, y, text, k, o = {}) {
  if (k <= 0) return; const s = lerp(1.9, 1, ease.out(clamp(k * 1.8)));
  c.save(); c.translate(x, y); c.rotate(o.rot ?? -0.12); c.scale(s, s); c.globalAlpha *= clamp(k * 3) * 0.95;
  c.font = `900 ${o.size || 44}px ${EN}`; const w = c.measureText(text).width + 34, col = o.col || '#e53935';
  c.strokeStyle = col; c.lineWidth = 4.5; rr(c, -w / 2, -36, w, 72, 6); c.stroke(); rr(c, -w / 2 + 6, -30, w - 12, 60, 4); c.lineWidth = 1.5; c.stroke();
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 0, 3);
  c.restore();
}
// comment bubbles with typing dots
const BUB = [[110, 470], [140, 548], [430, 492], [412, 572]];
function bubbles(c, t, a, k = 1) {
  BUB.forEach(([x, y], i) => { const p = seg(t, a + i * 0.16, a + i * 0.16 + 0.3) * k; if (p <= 0) return;
    c.save(); c.translate(x, y); const s = ease.back(clamp(p)); c.scale(s, s); c.globalAlpha *= clamp(p * 3);
    c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowOffsetY = 4; c.shadowBlur = 6; rr(c, -38, -23, 76, 46, 13); c.fillStyle = '#ffffff'; c.fill(); c.shadowColor = 'transparent';
    const l = i % 2 === 0 && x < 270; c.beginPath(); c.moveTo(l ? -20 : 14, 20); c.lineTo(l ? -30 : 26, 37); c.lineTo(l ? -4 : 0, 20); c.fill();
    for (let j = 0; j < 3; j++) { const b = Math.max(0, Math.sin(t * 8 - j * 0.9)) * 3.5; circ(c, -15 + j * 15, -b, 4.6); c.fillStyle = NAV; c.fill(); }
    c.restore(); });
}
function trophy(c, x, y, k) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  glow(c, 0, -10, 120, GOLD, 0.35);
  c.lineWidth = 9; c.strokeStyle = '#d9a520'; for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * 44, -36, 17, sd < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, sd < 0 ? Math.PI * 1.5 : Math.PI * 0.5); c.stroke(); }
  cel(c, () => { c.beginPath(); c.moveTo(-44, -58); c.lineTo(44, -58); c.quadraticCurveTo(46, 8, 0, 16); c.quadraticCurveTo(-46, 8, -44, -58); c.closePath(); }, '#f5c242', '#d9a520', [5, 0], 2.5);
  c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, -18, -34, 7, 16); c.fill();
  cel(c, () => rr(c, -7, 14, 14, 18, 2), '#d9a520', '#b8860b', [2, 0], 2);
  cel(c, () => rr(c, -38, 30, 76, 18, 4), '#8b5a2b', '#6b4020', [3, 0], 2);
  rr(c, -62, 52, 124, 26, 6); c.fillStyle = PAPER; c.fill(); c.font = `900 17px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('YOUR NAME', 0, 66);
  c.restore();
}
// the crowd of followers: 3 rows; fill 0..1 = how many are in; you 0..1 = the highlighted "YOU" in the middle
const CROWD_COLS = ['#e53935', '#f2a33a', '#7e57c2', '#26a69a', '#ec407a', '#42a5f5'];
function person2(c, x, y, s, col) {
  cel(c, () => rr(c, x - 11 * s, y - 2 * s, 22 * s, 30 * s, 9 * s), col, S(col, 0.3), [2, 0], 1.6);
  cel(c, () => circ(c, x, y - 12 * s, 11.5 * s), '#f1c27d', '#d9a066', [1.5, 0], 1.6);
  c.fillStyle = INK; circ(c, x - 4 * s, y - 13 * s, 1.6 * s); c.fill(); circ(c, x + 4 * s, y - 13 * s, 1.6 * s); c.fill();
  c.strokeStyle = INK; c.lineWidth = 1.3 * s; c.beginPath(); c.arc(x, y - 10 * s, 4 * s, 0.2, Math.PI - 0.2); c.stroke();
}
function crowd(c, t, fill, you = 0, k = 1) {
  if (k <= 0) return; c.save(); c.globalAlpha *= k;
  const rows = 3, cols = 9;
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const i = r * cols + q, isYou = r === 1 && q === 4; if (isYou && you > 0) continue;
    const ord = rng(i * 13 + 5)(), p = clamp((fill - ord * 0.9) * 8); if (p <= 0) continue;
    const x = 78 + q * 48 + (r % 2) * 12, y = 600 + r * 54 + (1 - ease.back(p)) * 30 + Math.sin(t * 3 + i) * 1.5;
    c.save(); c.globalAlpha *= clamp(p * 2); person2(c, x, y, 1, CROWD_COLS[i % CROWD_COLS.length]); c.restore();
  }
  if (you > 0) { const x = 270, y = 650, s = 1.35 * ease.back(clamp(you));
    c.save(); circ(c, x, y - 2, 34 * s); c.lineWidth = 4; c.strokeStyle = GOLD; c.stroke(); glow(c, x, y, 80, GOLD, 0.3 * you); person2(c, x, y + 4, s, TEAL);
    c.font = `900 18px ${EN}`; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = NAV; c.strokeText('YOU', x, y - 40 * s); c.fillStyle = GOLD; c.fillText('YOU', x, y - 40 * s); c.restore(); }
  c.restore();
}
// "✓ FOLLOWING" + the handle pill
function followBtn(c, x, y, k) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 4; c.shadowBlur = 8;
  rr(c, -104, -26, 208, 52, 26); c.fillStyle = '#c62828'; c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-76, 0); c.lineTo(-68, 9); c.lineTo(-54, -9); c.stroke();
  c.font = `900 22px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('FOLLOWING', -44, 2);
  rr(c, -92, 34, 184, 36, 18); c.fillStyle = '#1c2a6b'; c.fill();
  c.fillStyle = CORAL; circ(c, -70, 52, 5); c.fill();
  c.font = `800 16px ${EN}`; c.fillStyle = '#ffffff'; c.fillText('@unfiltered.80s', -58, 53);
  c.restore();
}
// the "REWIND" tag (white paper, red arrows), as in the reference
function rewindTag(c, x, y, k) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 3); c.rotate(-0.01);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 5; c.shadowBlur = 8; rr(c, -112, -28, 224, 56, 4); c.fillStyle = '#ffffff'; c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#d32f2f'; c.beginPath(); for (const ox of [0, 18]) { c.moveTo(-92 + ox, 0); c.lineTo(-74 + ox, -13); c.lineTo(-74 + ox, 13); c.closePath(); } c.fill();
  c.font = `900 30px ${EN}`; c.fillStyle = NAV; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('REWIND', -46, 2);
  c.restore();
}
function confetti(c, t, a, k = 1) {
  if (t < a || k <= 0) return; const p = t - a;
  for (let i = 0; i < 70; i++) { const r = rng(i * 31 + 7), x = W / 2 + (r() - 0.5) * 120 + (r() - 0.5) * 900 * Math.min(1, p * 1.6), y = 380 - 300 * Math.min(1, p * 2) * r() + 520 * p * p * (0.4 + r());
    c.save(); c.globalAlpha = k * clamp(2.2 - p); c.translate(x, y); c.rotate(p * 8 * (r() - 0.5) + i); c.fillStyle = CROWD_COLS[i % 6]; c.fillRect(-4, -2.5, 8, 5); c.restore(); }
}
// the mascots in the bottom corners: a ginger cat (left) and an owl (right); mood: 'calm' | 'think' | 'shock' | 'happy'
function cat(c, x, y, t, mood = 'calm') {
  c.save(); c.translate(x, y + Math.sin(t * 2.2) * 1.5);
  c.lineCap = 'round'; for (const [col, w] of [[INK, 9], ['#f08a3c', 6]]) { c.beginPath(); c.moveTo(18, -8); c.quadraticCurveTo(44, -20 + Math.sin(t * 3) * 8, 34, -46 + Math.sin(t * 3) * 6); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
  cel(c, () => ell(c, 0, -14, 24, 20), '#f08a3c', '#d06a28', [-3, 0], 2.2);
  cel(c, () => ell(c, 0, -8, 13, 12), '#ffe0c0', '#f0c8a0', [-1, 0], 1.6);
  for (const sd of [-1, 1]) cel(c, () => poly(c, [[sd * 8, -58], [sd * 22, -72], [sd * 23, -50]]), '#f08a3c', '#d06a28', [0, 0], 2.2);
  cel(c, () => circ(c, 0, -46, 21), '#f08a3c', '#d06a28', [-3, 0], 2.2);
  const big = mood === 'shock' ? 1.3 : 1, blink = (t % 3.3) < 0.12 && mood !== 'shock';
  for (const sd of [-1, 1]) { if (blink || mood === 'happy') { c.strokeStyle = INK; c.lineWidth = 2.4; c.beginPath(); c.arc(sd * 8, -46 + (mood === 'happy' ? 2 : 0), 4.5, mood === 'happy' ? Math.PI * 1.1 : 0.2, mood === 'happy' ? Math.PI * 1.9 : Math.PI - 0.2); c.stroke(); continue; }
    circ(c, sd * 8, -47, 6 * big); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke(); circ(c, sd * 8 + (mood === 'think' ? 2 : 0), -47 - (mood === 'think' ? 2 : 0), 3 * big); c.fillStyle = INK; c.fill(); }
  c.fillStyle = '#e06070'; poly(c, [[-3, -40], [3, -40], [0, -37]]); c.fill();
  c.strokeStyle = INK; c.lineWidth = 1.8; c.beginPath(); if (mood === 'shock') { ell(c, 0, -32, 3.5, 4.5); c.stroke(); } else { c.moveTo(-5, -35); c.quadraticCurveTo(-2, -32, 0, -35); c.quadraticCurveTo(2, -32, 5, -35); c.stroke(); }
  c.restore();
}
function owl(c, x, y, t, mood = 'calm') {
  c.save(); c.translate(x, y + Math.sin(t * 2 + 1) * 1.5);
  cel(c, () => ell(c, 0, -34, 26, 34), '#8a5a3a', '#6a4028', [3, 0], 2.2);
  cel(c, () => ell(c, 0, -24, 16, 20), '#d9b48a', '#c09a70', [1, 0], 1.6);
  for (const sd of [-1, 1]) cel(c, () => ell(c, sd * 25, -30, 8, 18, sd * 0.25), '#6a4028', '#52301c', [0, 0], 2);
  for (const sd of [-1, 1]) cel(c, () => poly(c, [[sd * 10, -64], [sd * 22, -74], [sd * 20, -56]]), '#8a5a3a', '#6a4028', [0, 0], 2);
  const big = mood === 'shock' ? 1.25 : 1, blink = ((t + 1.6) % 3.7) < 0.12 && mood !== 'shock';
  for (const sd of [-1, 1]) { circ(c, sd * 11, -48, 11 * big); c.fillStyle = '#f6d36b'; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
    if (blink || mood === 'happy') { c.beginPath(); c.arc(sd * 11, -46, 6, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } else { circ(c, sd * 11 + (mood === 'think' ? -2 : 0), -48 - (mood === 'think' ? 2 : 0), 5 * big); c.fillStyle = INK; c.fill(); } }
  c.fillStyle = '#f08a3c'; poly(c, [[-4, -42], [4, -42], [0, -33]]); c.fill(); c.lineWidth = 1.4; c.strokeStyle = INK; c.stroke();
  c.fillStyle = '#f08a3c'; for (const sd of [-1, 1]) { ell(c, sd * 9, -1, 6, 3); c.fill(); }
  c.restore();
}
function mascots(c, t, mood) { cat(c, 54, 912, t, mood); owl(c, 486, 912, t, mood); }

// ---------------------------------------------------------------- the bridge board, bright and flat
function brightBg(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, 470, [[0, '#13295a'], [1, '#3e66ad']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const r = rng(i * 7 + 3); c.fillStyle = `rgba(255,255,255,${0.35 + 0.5 * r() * (0.7 + 0.3 * Math.sin(t * 2 + i))})`; circ(c, r() * W, r() * 400, 0.9 + r() * 0.9); c.fill(); }
  glow(c, 452, 300, 140, '#fff3c4', 0.35); circ(c, 452, 300, 26); c.fillStyle = '#fff3c4'; c.fill(); c.fillStyle = 'rgba(220,200,150,0.5)'; circ(c, 444, 294, 5); c.fill(); circ(c, 460, 308, 3.5); c.fill();
  poly(c, [[0, 400], [70, 350], [150, 384], [230, 336], [320, 378], [400, 342], [480, 372], [540, 350], [540, 480], [0, 480]]); c.fillStyle = '#2d4d88'; c.fill();
  poly(c, [[0, 438], [100, 404], [190, 430], [280, 402], [370, 432], [460, 410], [540, 426], [540, 480], [0, 480]]); c.fillStyle = '#254277'; c.fill();
  c.fillStyle = lin(c, 0, 470, 0, H, [[0, '#22406f'], [1, '#162a4a']]); c.fillRect(0, 470, W, H - 470);
  c.fillStyle = '#2a8de0'; c.fillRect(0, 880, W, 80);
  c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2.4; c.lineCap = 'round'; for (let i = 0; i < 10; i++) { const y = 896 + (i % 3) * 20, x0 = ((t * 50 + i * 97) % 640) - 80; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo(x0 + 12, y - 5, x0 + 24, y); c.stroke(); }
  const rock = '#a0705a', rockS = '#7a523f';
  cel(c, () => poly(c, [[-10, G.ly], [G.lx + 6, G.ly], [G.lx + 12, G.ly + 26], [G.lx - 2, G.ly + 90], [G.lx + 8, G.ly + 170], [G.lx - 14, G.ly + 300], [G.lx - 4, H + 10], [-10, H + 10]]), rock, rockS, [-8, 0], 2.6);
  cel(c, () => poly(c, [[G.rx - 6, G.ry], [W + 10, G.ry], [W + 10, H + 10], [G.rx + 18, H + 10], [G.rx + 30, G.ry + 330], [G.rx + 6, G.ry + 220], [G.rx + 16, G.ry + 110], [G.rx - 10, G.ry + 30]]), rock, rockS, [8, 0], 2.6);
  c.fillStyle = '#5cb85c'; rr(c, -10, G.ly - 6, G.lx + 18, 12, 5); c.fill(); rr(c, G.rx - 8, G.ry - 6, W - G.rx + 18, 12, 5); c.fill();
  for (const [x, y, s] of [[12, G.ly, 1], [60, G.ly, 0.7], [522, G.ry, 1.1], [480, G.ry, 0.75]]) { c.fillStyle = '#5a3a24'; c.fillRect(x - 2 * s, y - 14 * s, 4 * s, 14 * s); cel(c, () => poly(c, [[x, y - 74 * s], [x - 17 * s, y - 12 * s], [x + 17 * s, y - 12 * s]]), '#2f9a5e', '#237a49', [2, 0], 2); }
}
// the board view (fixed camera, like the reference's static stage). o: moves, fall, people (false = empty), adjust, badges, mood
function board(c, t, o = {}) {
  const pts = chain(t, o.fall || 0, o.sag || 0), moves = o.moves || [], st = stage(t, moves, pts);
  if (o.adjust) o.adjust(st, pts);
  const C0 = { z: 1.08 * (o.zk || 1), x: 258, y: 430 };
  const scr = (x, y) => [(x - C0.x) * C0.z + W / 2, (y - C0.y) * C0.z + H / 2];
  c.save(); cam(c, C0); brightBg(c, t); bridgeSide(c, t, pts, o);
  if (o.people !== false) {
    const order = Object.keys(st.pos).sort((a, b) => st.pos[a].x - st.pos[b].x); let tor = null;
    for (const id of order) {
      const ps = st.pos[id], holds = st.holder === id;
      const P = who(c, t, id, ps.x, ps.y - (ps.hop || 0), 100, { walk: ps.walk, flip: ps.flip, speed: ps.speed, torch: holds, expr: o.expr?.[id] || (o.happy ? 'happy' : id === 'C' ? 'tired' : 'neutral'), look: [1, 0.15] });
      if (holds) { const hd = handAt(P, 'F'); tor = { x: hd[0], y: hd[1], f: ps.flip }; }
      if (o.badges !== false) badge(c, ps.x + 2 * ps.flip, ps.y - (ps.hop || 0) - 118, String(CAST[id].mins), 1, { r: 13, col: CAST[id].col });
    }
    if (tor) { torchBody(c, tor.x, tor.y, tor.f > 0 ? 0.28 : Math.PI - 0.28, 0.85, 1); torchBeam(c, tor.x + 6 * tor.f, tor.y, tor.f > 0 ? 0.3 : Math.PI - 0.3, 150, 0.3, 0.3); }
  }
  c.restore();
  return { st, pts, scr };
}
const handlePill = c => { c.save(); c.font = `800 13px ${EN}`; const w = c.measureText('@unfiltered.80s').width + 34; rr(c, 14, 60, w, 26, 13); c.fillStyle = 'rgba(12,18,34,0.82)'; c.fill(); c.fillStyle = CORAL; circ(c, 28, 73, 4.5); c.fill(); c.fillStyle = '#ffffff'; c.textBaseline = 'middle'; c.fillText('@unfiltered.80s', 38, 74); c.restore(); };

// ---------------------------------------------------------------- the trips
// the obvious plan (fastest escorts everyone): 10, 11, 16, 17… the friend is still here -> 19, the rope goes
const TRAP = L => {
  const a0 = W_(L, 'most', 'सबसे', 2.4), w19 = W_(L, 'wrong', '19', 0.5), span = Math.max(1.5, w19 - 0.2 - a0), wts = [3, 1.1, 2.2, 1.1], tot = 7.4;
  let t0 = a0; const sg = wts.map(w => { const a = t0; t0 += span * w / tot; return [a, t0]; });
  return [
    { who: ['A', 'C'], dir: 1, a: sg[0][0], b: sg[0][1], m: [0, 10] },
    { who: ['A'], dir: -1, a: sg[1][0], b: sg[1][1], m: [10, 11] },
    { who: ['A', 'S'], dir: 1, a: sg[2][0], b: sg[2][1], m: [11, 16] },
    { who: ['A'], dir: -1, a: sg[3][0], b: sg[3][1], m: [16, 17] },
    { who: ['A', 'F'], dir: 1, a: w19 - 0.15, b: W_(L, 'wrong', 'टूट', 2.6) + 0.2, m: [17, 17.5], partial: 0.25 },
  ];
};
// the answer, replayed fast during the recap: 2, 3, 13, 15, 17
const SOLR = L => {
  const a0 = L.a('recap') + 0.1, z = W_(L, 'recap', 'टूट', 4.0) - 0.25, span = z - a0, wts = [1, 0.8, 2, 1, 1.2], tot = 6;
  let t0 = a0; const sg = wts.map(w => { const a = t0; t0 += span * w / tot; return [a, t0]; });
  return [
    { who: ['A', 'F'], dir: 1, a: sg[0][0], b: sg[0][1], m: [0, 2] },
    { who: ['A'], dir: -1, a: sg[1][0], b: sg[1][1], m: [2, 3] },
    { who: ['S', 'C'], dir: 1, a: sg[2][0], b: sg[2][1], m: [3, 13] },
    { who: ['F'], dir: -1, a: sg[3][0], b: sg[3][1], m: [13, 15] },
    { who: ['A', 'F'], dir: 1, a: sg[4][0], b: sg[4][1], m: [15, 17] },
  ];
};
const allRight = st => { for (const id of 'AFSC') { st.pos[id].x = SLOT.R[id]; st.pos[id].y = G.ry; st.pos[id].flip = -1; st.pos[id].walk = 0; } st.holder = 'A'; };
const two = n => String(Math.max(0, Math.floor(n + 1e-6))).padStart(2, '0');

// ---------------------------------------------------------------- scenes
const RW = [1.0, 1.75];   // the opening: end state until 1.0 s, then REWIND
// hook … wrong: the board with its labels
function sBoard(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id);
  const moves = TRAP(L), w19 = W_(L, 'wrong', '19', 0.5), brk = W_(L, 'wrong', 'टूट', 2.6);
  const inPair = t >= A('pair') - 0.1 && t < A('q') - 0.15, inTrap = t >= A('most') - 0.15;
  const demo = [{ who: ['A', 'C'], dir: 1, a: A('pair'), b: A('pair') + (Bn('pair') - A('pair')) / 0.45, m: [0, 10] }];
  const end = t < RW[0];
  const fall = end ? 1 : inTrap ? E(t, brk - 0.02, brk + 0.7, ease.in) : 0, back = E(t, brk - 0.02, brk + 0.3, ease.out);
  const r = board(c, t, {
    moves: inTrap ? moves : inPair ? demo : [], fall, zk: impact(t, brk, 0.12) * (end ? 1 : 1), happy: end,
    adjust: st => { if (end) allRight(st); if (inTrap && t > brk - 0.02) for (const id of ['A', 'F']) { const q = st.pos[id]; q.x = lerp(q.x, SLOT.L[id], back); q.y = lerp(q.y, G.ly, back); q.hop = Math.sin(Math.PI * back) * 18; q.walk = 0; } },
    expr: inTrap && t > brk ? { A: 'surprised', F: 'surprised' } : inPair ? { A: 'annoyed' } : undefined,
  });
  // the opening end state, then REWIND
  if (end) { topTag(c, ['ALL 4 ACROSS', 'IN 17 MIN!'], 1, { kind: 'red' }); flipC(c, W / 2, 222, 'MIN', '17', 1); mascots(c, t, 'happy'); return; }
  const rw = seg(t, RW[0], RW[0] + 0.05) * (1 - seg(t, RW[1] - 0.1, RW[1]));
  if (rw > 0) { vhs(c, t, rw * 0.7, { label: false }); rewindTag(c, W / 2, 118, rw); mascots(c, t, 'shock'); return; }
  // labels per line
  const k = (id, d = 0) => seg(t, A(id) - 0.1 + d, A(id) + 0.2 + d) * (1 - seg(t, Bn(id) + 0.05, Bn(id) + 0.2));
  const wt = W_(L, 'rules', 'टॉर्च', 1.6);
  topTag(c, ['4 PEOPLE', '1 OLD BRIDGE'], seg(t, RW[1], RW[1] + 0.3) * (1 - seg(t, Bn('hook') + 0.05, Bn('hook') + 0.2)));
  topTag(c, ['BREAKS IN', '17 MINUTES'], k('limit'));
  topTag(c, ['MAX 2 PEOPLE', 'ON THE BRIDGE'], k('rules') * (1 - seg(t, wt - 0.1, wt)));
  topTag(c, 'ONLY 1 TORCH', seg(t, wt - 0.05, wt + 0.25) * (1 - seg(t, Bn('rules') + 0.05, Bn('rules') + 0.2)), { kind: 'tape' });
  topTag(c, ['TORCH MUST', 'COME BACK'], k('torch'));
  topTag(c, ['WHO TAKES', 'HOW LONG?'], k('speeds'));
  topTag(c, ['SLOWER ONE', 'SETS THE SPEED'], k('pair'));
  topTag(c, ['ALL 4 ACROSS IN 17 MIN', 'HOW?'], seg(t, A('q') - 0.1, A('q') + 0.2) * (1 - seg(t, Bn('q') + 0.05, Bn('q') + 0.2)), { kind: 'tape', cols: [NAV, RED], size: 23 });
  topTag(c, ['“FASTEST ONE', 'TAKES EVERYONE”'], seg(t, A('most') - 0.1, A('most') + 0.2) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.25)));
  // the flip counter: the limit (17) → "??" at the question → the clock running during the obvious plan → 19
  if (t >= A('limit') - 0.05) {
    let s = '17', col, chg;
    if (t >= A('q') - 0.1 && !inTrap) { s = '??'; chg = t - (A('q') - 0.1); }
    if (inTrap) { const el = r.st.moving || r.st.el ? r.st.el : 0; s = t > w19 - 0.05 ? '19' : two(t < moves[0].a ? 0 : el); col = t > w19 - 0.05 ? '#ff6b6b' : undefined; if (t > w19 - 0.05) chg = t - w19; }
    flipC(c, W / 2, 222, 'MIN', s, seg(t, A('limit') - 0.05, A('limit') + 0.25), { col, chg });
  }
  // torch-must-come-back: dotted arcs there and back
  const ta = k('torch'); if (ta > 0) { c.save(); c.globalAlpha = ta; c.setLineDash([6, 7]); c.lineWidth = 3.5; c.lineCap = 'round';
    for (const [dir, y, col] of [[1, 330, GOLD], [-1, 360, '#ffffff']]) { const p = clamp((t - A('torch')) * 0.9 - (dir < 0 ? 0.5 : 0)); c.strokeStyle = col; c.beginPath(); for (let j = 0; j <= 24 * p; j++) { const u = j / 24, x = dir > 0 ? lerp(110, 430, u) : lerp(430, 110, u), yy = y - Math.sin(Math.PI * u) * 40; j ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke(); }
    c.restore(); }
  // the four speeds as cards (like the reference's DAY cards)
  const sp = k('speeds'); if (sp > 0) [['A', '1', 'पहला'], ['F', '2', 'दूसरा'], ['S', '5', 'तीसरा'], ['C', '10', 'चौथा']].forEach(([id, n], i) => {
    const at = W_(L, 'speeds', n === '1' ? '1' : n === '2' ? '2' : n === '5' ? '5' : '10', 0.8 + i * 1.2), p = seg(t, at - 0.1, at + 0.2) * sp; if (p <= 0) return;
    c.save(); c.translate(84 + i * 124, 640); const s = ease.back(clamp(p)); c.scale(s, s); c.globalAlpha *= clamp(p * 3);
    c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 4; c.shadowBlur = 7; rr(c, -50, -56, 100, 112, 8); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
    rr(c, -50, -56, 100, 26, 8); c.fillStyle = CAST[id].col; c.fill(); c.font = `900 14px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(['1ST', '2ND', '3RD', '4TH'][i], 0, -42);
    c.font = `900 40px ${EN}`; c.fillStyle = NAV; c.fillText(n, 0, 0); c.font = `900 15px ${EN}`; c.fillText('MIN', 0, 34); c.restore(); });
  // the pair rule: "1 + 10 = 10 MIN"
  const pk = k('pair', 1.0); if (pk > 0) tag(c, W / 2, 640, '1 + 10  =  10 MIN', pk, { kind: 'white', size: 26 });
  // the question: "?" marks bobbing round the bridge
  const qk = seg(t, A('q'), A('q') + 0.3) * (1 - seg(t, A('most') - 0.1, A('most') + 0.1));
  if (qk > 0) [[150, 380], [270, 330], [390, 390], [210, 560], [350, 580]].forEach(([x, y], i) => { const p = seg(t, A('q') + i * 0.12, A('q') + i * 0.12 + 0.3) * qk; if (p <= 0) return; c.save(); c.translate(x, y + Math.sin(t * 3 + i) * 5); c.scale(ease.back(clamp(p)), ease.back(clamp(p))); title(c, '?', 0, 0, 52, { col: GOLD }); c.restore(); });
  // WRONG!
  redStamp(c, W / 2, 360, 'WRONG!', seg(t, brk + 0.12, brk + 0.4) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2)));
  flashRed(c, t, brk, 0.35);
  mascots(c, t, inTrap && t > brk ? 'shock' : t >= A('q') - 0.1 ? 'think' : 'calm');
}
// comment + prize: the empty bridge
function sCta(c, t, L) {
  board(c, t, { people: false });
  c.fillStyle = 'rgba(10,20,40,0.25)'; c.fillRect(0, 0, W, H);
  const a = L.a('cmt'), p = L.a('prize'), nm = W_(L, 'prize', 'नाम', 2.4);
  topTag(c, ['WRITE YOUR ANSWER', 'IN THE COMMENTS'], seg(t, a - 0.1, a + 0.2) * (1 - seg(t, p - 0.1, p + 0.05)), { kind: 'tape', cols: [NAV, RED], size: 23 });
  bubbles(c, t, a + 0.2, 1 - seg(t, p - 0.1, p + 0.1));
  topTag(c, ['FIRST CORRECT', 'ANSWER'], seg(t, p - 0.05, p + 0.25) * (1 - seg(t, nm - 0.15, nm)));
  topTag(c, ['YOUR NAME IN', 'TOMORROW’S RIDDLE'], seg(t, nm - 0.1, nm + 0.2), { size: 23 });
  trophy(c, W / 2, 470, seg(t, p + 0.1, p + 0.45));
  mascots(c, t, 'happy');
}
// the 5-second task: the crowd that already follows, then JOIN THEM with a 05 → 01 flip, YOU, ✓ FOLLOWING
function sFollow(c, t, L) {
  board(c, t, { people: false });
  c.fillStyle = 'rgba(10,20,40,0.25)'; c.fillRect(0, 0, W, H);
  const ta = L.a('task'), ca = L.a('crowd'), ja = L.a('join'), jb = L.b('join');
  topTag(c, '5 SECOND TASK', seg(t, ta - 0.1, ta + 0.2) * (1 - seg(t, ca - 0.1, ca + 0.05)), { kind: 'tape' });
  topTag(c, ['THEY ALREADY', 'FOLLOW'], seg(t, ca - 0.05, ca + 0.25) * (1 - seg(t, ja - 0.1, ja + 0.05)));
  topTag(c, 'JOIN THEM!', seg(t, ja - 0.05, ja + 0.25), { kind: 'tape' });
  crowd(c, t, seg(t, ca, L.b('crowd')), seg(t, ja + 0.2, ja + 0.6));
  if (t > ja - 0.1) { const left = 5 - Math.min(4, Math.floor((t - ja) / Math.max(0.5, (jb - ja) / 5))); flipC(c, W / 2, 222, '', two(left), seg(t, ja - 0.1, ja + 0.2), { chg: ((t - ja) % Math.max(0.5, (jb - ja) / 5)) }); }
  followBtn(c, W / 2, 330, seg(t, ja + 0.8, ja + 1.1));
  if (t > ja + 0.8 && t < ja + 0.9) flashCol(c, t, ja + 0.8, GOLD, 0.2);
  mascots(c, t, 'happy');
}
// the classroom: SOLUTION → THE LOGIC → REWIND / THINK BACKWARDS → the steps → ANSWER: 17 MIN
function classBg(c, t) {
  c.fillStyle = '#1d4f5c'; c.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 34) { c.fillStyle = 'rgba(0,0,0,0.13)'; c.fillRect(x, 0, 17, 470); }
  c.fillStyle = '#7a4a2b'; c.fillRect(0, 470, W, H - 470); c.fillStyle = '#9a6238'; c.fillRect(0, 462, W, 14);
  c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 2; for (let y = 506; y < H; y += 36) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  cel(c, () => rr(c, 18, 560, 52, 150, 6), '#6a3c22', '#55301a', [3, 0], 2.2);
  cel(c, () => rr(c, 22, 74, 496, 340, 10), '#7a4826', '#5a3218', [5, 0], 3);
  rr(c, 36, 88, 468, 312, 6); c.fillStyle = '#26372f'; c.fill();
  for (let i = 0; i < 14; i++) { const r = rng(i * 17 + 2); c.fillStyle = 'rgba(255,255,255,0.025)'; ell(c, 60 + r() * 420, 110 + r() * 260, 30 + r() * 50, 12 + r() * 20); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 8; i++) c.fillRect(56 + i * 56, 384, 34, 4);
  // the lamp
  c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(270, 0); c.lineTo(270, 40); c.stroke();
  cel(c, () => poly(c, [[246, 66], [294, 66], [280, 40], [260, 40]]), '#e0a84a', '#c08830', [2, 0], 2);
  c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = lin(c, 0, 66, 0, 420, [[0, 'rgba(255,220,150,0.35)'], [1, 'rgba(255,220,150,0)']]); poly(c, [[250, 66], [290, 66], [420, 420], [120, 420]]); c.fill(); c.restore();
}
function chalk(c, text, x, y, size, p, o = {}) {   // chalk writing that appears left to right (p 0..1)
  if (p <= 0) return; c.save(); c.font = `700 ${size}px ${CHALK}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
  const w = c.measureText(text).width, x0 = o.align === 'left' ? x : x - w / 2;
  c.beginPath(); c.rect(x0 - 4, y - size, (w + 8) * clamp(p), size * 2); c.clip();
  c.fillStyle = o.col || '#f4f1e8'; c.shadowColor = 'rgba(255,255,255,0.25)'; c.shadowBlur = 2; c.fillText(text, x, y); c.restore();
}
function chalkCircle(c, x, y, r, txt, col, p, o = {}) {
  if (p <= 0) return; c.save(); c.globalAlpha *= clamp(p * 2); c.translate(x, y); const s = ease.back(clamp(p)); c.scale(s, s);
  circ(c, 0, 0, r); c.fillStyle = o.fill || 'rgba(255,255,255,0.06)'; c.fill(); c.lineWidth = 4; c.strokeStyle = col; c.stroke();
  c.font = `700 ${r * 0.9}px ${CHALK}`; c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 2); c.restore();
}
function sClass(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id);
  classBg(c, t);
  const s1 = A('sol1'), s2 = A('sol2'), st1 = A('st1'), w15 = W_(L, 'sol1', '15', 3.2), w10 = W_(L, 'sol2', '10', 3.0);
  // SOLUTION (tape on the board), then THE LOGIC title
  tag(c, 150, 130, 'SOLUTION', seg(t, s1 - 0.1, s1 + 0.2) * (1 - seg(t, s1 + 0.9, s1 + 1.1)), { kind: 'tape', size: 26 });
  chalk(c, 'THE LOGIC', W / 2, 118, 24, seg(t, s1 + 1.0, s1 + 1.5), { col: GOLD });
  const clear = 1 - seg(t, st1 - 0.2, st1);
  if (clear > 0) {
    c.save(); c.globalAlpha = clear;
    // separately: 5 →, then 10 → : 15 minutes gone
    const sep = 1 - seg(t, s2 + 0.6, s2 + 1.0);
    chalkCircle(c, lerp(170, 220, 1 - sep), 220, 42, '5', '#f2c84a', seg(t, s1 + 1.4, s1 + 1.8));
    chalkCircle(c, lerp(370, 320, 1 - sep), 220, 42, '10', '#d9d2c4', seg(t, s1 + 1.7, s1 + 2.1));
    if (sep > 0) { c.save(); c.globalAlpha *= sep; chalk(c, '5 + 10 = 15 MIN', W / 2, 310, 30, seg(t, w15 - 0.6, w15 + 0.1), { col: '#ff8a80' }); cross(c, 470, 310, 20, seg(t, w15 + 0.1, w15 + 0.4)); c.restore(); }
    // together: 10
    const tg = seg(t, s2 + 0.9, s2 + 1.3);
    if (tg > 0) { chalk(c, 'TOGETHER = 10 MIN', W / 2, 310, 30, seg(t, w10 - 0.5, w10 + 0.2), { col: '#9be7a8' }); }
    c.restore();
  }
  // REWIND + THINK BACKWARDS at the start of sol2
  const rw = seg(t, s2 - 0.1, s2) * (1 - seg(t, s2 + 0.55, s2 + 0.7));
  if (rw > 0) { vhs(c, t, rw * 0.6, { label: false }); rewindTag(c, W / 2, 470, rw); }
  tag(c, W / 2, 470, 'THINK BACKWARDS', seg(t, s2 + 0.6, s2 + 0.9) * (1 - seg(t, st1 - 0.2, st1)), { kind: 'tape', size: 26 });
  // the steps, written as they are said, with a running total
  const rows = [
    ['1 + 2  →', '2', W_(L, 'st1', 'जाते', 0.9)], ['1  ←', '3', W_(L, 'st1', 'वापस', 2.4)],
    ['5 + 10  →', '13', W_(L, 'st2', 'जाते', 1.2)], ['2  ←', '15', W_(L, 'st2', 'वापस', 2.6)],
    ['1 + 2  →', '17', W_(L, 'st3', 'फिर', 1.6)],
  ];
  rows.forEach(([l, total, at], i) => { const y = 168 + i * 46, p = seg(t, at - 0.35, at + 0.15);
    chalk(c, l, 96, y, 27, p, { align: 'left' });
    chalk(c, total + ' MIN', 380, y, 27, seg(t, at, at + 0.35), { align: 'left', col: i === 4 ? '#9be7a8' : '#f2c84a' }); });
  const ans = W_(L, 'st3', 'पूरे', 2.0);
  tag(c, W / 2, 478, ['ANSWER:', '17 MIN'], seg(t, ans - 0.05, ans + 0.25), { kind: 'green', size: 28 });
  owl(c, 470, 870, t, t > ans ? 'happy' : 'think'); cat(c, 70, 870, t, t > ans ? 'happy' : 'think');
}
// recap on the bridge: the answer replayed fast, the bridge snaps behind them, confetti
function sRecap(c, t, L) {
  const moves = SOLR(L), brk = W_(L, 'recap', 'टूट', 4.0), w17 = W_(L, 'recap', '17', 2.0);
  const r = board(c, t, { moves, fall: E(t, brk - 0.02, brk + 0.7, ease.in), zk: impact(t, brk, 0.1), happy: t > brk });
  topTag(c, ['ALONE: 19 ✗'], seg(t, L.a('recap'), L.a('recap') + 0.25) * (1 - seg(t, w17 - 0.4, w17 - 0.25)), { kind: 'red' });
  topTag(c, ['TOGETHER: 17 ✓'], seg(t, w17 - 0.3, w17) * (1 - seg(t, brk - 0.1, brk)), { kind: 'green' });
  topTag(c, ['LAST STEP:', 'BRIDGE GONE!'], seg(t, brk - 0.05, brk + 0.25), { kind: 'tape' });
  flipC(c, W / 2, 222, 'MIN', two(r.st.el), 1, { col: r.st.el >= 17 - 1e-6 ? '#7ee08e' : undefined });
  confetti(c, t, brk + 0.1);
  mascots(c, t, t > brk ? 'happy' : 'think');
}
// AND YOU? "19?" → bubbles → ✓ FOLLOWING
function sOutro(c, t, L) {
  board(c, t, { fall: 1, happy: true, adjust: allRight });
  const a = L.a('outro'), cm = W_(L, 'outro', 'कमेंट्स', 2.8);
  topTag(c, 'AND YOU?', seg(t, a - 0.1, a + 0.2), { kind: 'tape' });
  tag(c, W / 2, 196, '“19?”', seg(t, a + 0.5, a + 0.8) * (1 - seg(t, cm - 0.1, cm + 0.1)), { size: 30 });
  bubbles(c, t, cm);
  followBtn(c, W / 2, 640, seg(t, cm + 0.6, cm + 0.9));
  mascots(c, t, 'happy');
}
const SCENES = [['hook', sBoard], ['cmt', sCta], ['task', sFollow], ['sol1', sClass], ['recap', sRecap], ['outro', sOutro]];
const HARD = new Set(['sol1', 'recap']);
function draw(c, t, Sh) {
  const L = { a: id => Sh.line(K[id]).a, b: id => Sh.line(K[id]).b, words: id => Sh.line(K[id]).words || [] };
  const starts = SCENES.map(([id], i) => (i === 0 ? -1 : L.a(id) - 0.15));
  let i = 0; while (i + 1 < SCENES.length && t >= starts[i + 1]) i++;
  const fade = i > 0 && !HARD.has(SCENES[i][0]) ? clamp((t - starts[i]) / 0.25) : 1;
  if (fade < 1) { c.save(); SCENES[i - 1][1](c, t, L); c.restore(); }
  c.save(); c.globalAlpha = fade; SCENES[i][1](c, t, L); c.restore();
}

// ---------------------------------------------------------------- the reel
const LS = s => ({ a: id => s.lines[K[id]].a, b: id => s.lines[K[id]].b, words: id => s.lines[K[id]].words || [] });
const at = (s, id) => s.lines[K[id]].a, wS = (s, id, w, fb) => W_(LS(s), id, w, fb);
const pops = ids => ids.map(id => [s => at(s, id) - 0.05, 'pop', { f: 520, gain: 0.22 }]);
export default {
  ...BASE,
  slug: 'ek-mauka-01-pul', title: '', coverPlain: true, handle: false, trimVo: 0.08,
  bg: '#13295a', vignette: 0.3, grain: 0.02, grade: null,
  cover: 0.5,   // the opening end state: "ALL 4 ACROSS IN 17 MIN!", everyone safe, the bridge gone
  overlay: (c, T) => handlePill(c),
  voices: { nar: { speaker: 'aditya_hi_conversational', model: 'bulbul:v4-flash', pace: 1.25, temperature: 0.55 } },
  music: { root: 55, scale: 'major', prog: [0, 4, 5, 3], chord: 2.4, level: 0.05, bells: true, pulse: true, warmth: 1500, duck: 0.45, attack: 0.4 },
  ambience: tl => { const Sh = tl.at(0), T = Sh.start, a = id => T + Sh.lines[K[id]].a; return [
    { type: 'night', from: 0, to: a('sol1'), gain: 0.12 }, { type: 'river', from: 0, to: a('sol1'), gain: 0.06 },
    { type: 'room', from: a('sol1'), to: a('recap'), gain: 0.15 }, { type: 'night', from: a('recap'), to: tl.total, gain: 0.12 }]; },
  shots: [
    { id: 'r1', min: 0, lead: 0.05, tail: 0.6, gap: 0.05, noSubs: true,   // each line voiced on its own (complete sentences): the one-take cutter slipped a phrase on comma pauses
      vo: LINES,
      sfx: [
        [0.02, 'pop', { f: 600, gain: 0.3 }], [RW[0] - 0.02, 'glitch', { gain: 0.5 }], [RW[0], 'whoosh', { dur: 0.7, f: 2400, f2: 300, gain: 0.3 }],
        ...pops(['limit', 'rules', 'torch', 'speeds', 'pair', 'q', 'most', 'cmt', 'prize', 'task', 'crowd', 'join', 'outro']),
        [s => wS(s, 'rules', 'टॉर्च', 1.6), 'pop', { f: 640, gain: 0.22 }],
        [s => wS(s, 'speeds', '1', 0.8), 'tap', { gain: 0.35 }], [s => wS(s, 'speeds', '2', 2.0), 'tap', { gain: 0.35 }], [s => wS(s, 'speeds', '5', 3.2), 'tap', { gain: 0.35 }], [s => wS(s, 'speeds', '10', 4.4), 'tap', { gain: 0.35 }],
        [s => at(s, 'q') + 0.1, 'sparkle', { gain: 0.6 }],
        [s => wS(s, 'most', 'सबसे', 2.4), 'steps', { n: 10, gap: 0.3, gain: 0.1 }],
        [s => wS(s, 'wrong', '19', 0.5), 'slap', { gain: 0.4 }],
        [s => wS(s, 'wrong', 'टूट', 2.6), 'crack', { gain: 0.7, n: 4 }], [s => wS(s, 'wrong', 'टूट', 2.6) + 0.12, 'impact', { gain: 0.7 }],
        [s => at(s, 'cmt') + 0.2, 'typing', { n: 8, gain: 0.15 }],
        [s => at(s, 'prize') + 0.15, 'chime', { gain: 0.8 }],
        [s => at(s, 'crowd'), 'applause', { dur: 2.5, gain: 0.08 }],
        [s => at(s, 'join'), 'tick', { n: 5, gap: 0.55, gain: 0.35 }], [s => at(s, 'join') + 0.8, 'notif', { gain: 0.6 }],
        [s => at(s, 'sol1') - 0.02, 'hit', { gain: 0.35 }], [s => at(s, 'sol1') + 1.0, 'scribble', { n: 8, gain: 0.07 }],
        [s => at(s, 'sol2') - 0.1, 'glitch', { gain: 0.45 }], [s => at(s, 'sol2') + 0.6, 'pop', { f: 520, gain: 0.22 }],
        [s => wS(s, 'st1', 'जाते', 0.9) - 0.3, 'scribble', { n: 6, gain: 0.07 }], [s => wS(s, 'st1', 'वापस', 2.4) - 0.3, 'scribble', { n: 5, gain: 0.07 }],
        [s => wS(s, 'st2', 'जाते', 1.2) - 0.3, 'scribble', { n: 6, gain: 0.07 }], [s => wS(s, 'st2', 'वापस', 2.6) - 0.3, 'scribble', { n: 5, gain: 0.07 }],
        [s => wS(s, 'st3', 'फिर', 1.6) - 0.3, 'scribble', { n: 6, gain: 0.07 }], [s => wS(s, 'st3', '17', 2.4), 'chime', { gain: 0.9 }], [s => wS(s, 'st3', '17', 2.4), 'sparkle', { gain: 0.8 }],
        [s => at(s, 'recap') - 0.02, 'hit', { gain: 0.3 }], [s => at(s, 'recap') + 0.1, 'run', { n: 10, gain: 0.1 }],
        [s => wS(s, 'recap', 'टूट', 4.0), 'crack', { gain: 0.7, n: 4 }], [s => wS(s, 'recap', 'टूट', 4.0) + 0.1, 'cheer', { dur: 2.2, gain: 0.12 }],
        [s => wS(s, 'outro', 'कमेंट्स', 2.8), 'typing', { n: 8, gain: 0.15 }], [s => wS(s, 'outro', 'कमेंट्स', 2.8) + 0.6, 'notif', { gain: 0.55 }],
      ],
      draw },
  ],
};
export { LINES, K };
