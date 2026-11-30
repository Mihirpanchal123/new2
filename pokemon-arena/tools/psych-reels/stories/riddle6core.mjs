// बहन की उम्र: riddle #06 of "एक मौका" Season 2 (scripts/riddles-ek-mauka-s2.md), built on riddlekit.mjs.
// "When Dadaji was 6, his sister was half his age. Now he is 70. How old is she?" Trap: 35. Answer: 67 (the gap, 3, never changes).
//
// Season 2 changes over the reference format:
//   - frame 1 (and the cover) is the riddle itself in big Hindi (questionFrame), and the first spoken line IS the question;
//     REWIND follows the question instead of an end-state frame;
//   - the reel's last frame cross-fades into frame 1, so the Instagram replay loops without a seam;
//   - two variants for a Trial Reels test, identical except for the gate before the solution:
//       A = the full reference gate (~15 s: comment, prize, 5 second task, crowd, join)   → stories/sriddle6a.mjs
//       B = the short gate (~5 s: one comment line, then a silent "SOLUTION IN 03·02·01") → stories/sriddle6b.mjs
//     Every shared line has a fixed voId, so both variants use the very same voice recordings.
import { W, H, clamp, lerp, seg, ease, E, rng, lin, rad, rr, ell, circ, poly, person, cel, S, INK, CORAL, AMBER, TEAL, glow, prepLines, W_ } from '../paw.mjs';
import { DADA_FULL, caneStick, wallClock } from '../dadaji.mjs';
import { flashRed, cross } from '../riddle.mjs';
import { tag, topTag, flipC, redStamp, confetti, mascots, classBg, chalk, chalkCircle, logicTitle, rewindFx, GATE_LINES, HOLD_LINE, gateScenes,
  outroBits, makeDraw, commonSfx, LS, RIDDLE_BASE, shotBase, NAV, GOLD, RED, GRN, PAPER, EN, two, person2, questionFrame, CREAM } from '../riddlekit.mjs';

const CMT = 'अपना आंसर कमेंट्स में लिखो— बस एक नंबर।';
// ---------------------------------------------------------------- the script (the gate lines differ per variant)
function script(variant) {
  const LINES = [
    { id: 'hook', text: 'दादाजी 70 के हैं… तो उनकी छोटी बहन कितने साल की है?', gap: 1.2 },   // the REWIND plays in this gap
    { id: 'ask0', text: 'दादाजी ने एक पहेली पूछी।', gap: 0.15 },
    { id: 'f1', text: 'जब मैं 6 साल का था, मेरी बहन मेरी आधी उम्र की थी।', gap: 0.15 },
    { id: 'f2', text: 'आज मैं 70 साल का हूँ।', gap: 0.15 },
    { id: 'q', text: 'तो सवाल ये है, आज उनकी बहन कितने साल की है?', gap: 0.15 },
    { id: 'most', text: 'ध्यान से सोचना, ज़्यादातर लोग झट से कहते हैं— 35, आधी उम्र।', gap: 0.15 },
    { id: 'wrong', text: 'पर ये जवाब ग़लत है।', gap: 0.15 },
    ...GATE_LINES(variant === 'B' ? { short: true, cmt: CMT } : { cmt: CMT }),
    { id: 'sol1', text: 'अब देखते हैं। 6 का आधा— 3। यानी तब बहन 3 साल की थी।', gap: 0.15 },
    { id: 'sol2', text: 'तो दोनों में फ़र्क़ है, पूरे 3 साल का।', gap: 0.15 },
    { id: 'st1', text: 'और ये फ़र्क़ कभी नहीं बदलता। दादाजी 10 के, तो बहन 7। दादाजी 40 के, तो बहन 37।', gap: 0.15 },
    { id: 'st2', text: 'और दादाजी 70 के… तो बहन— 67!', gap: 0.15 },
    HOLD_LINE(),
    { id: 'recap', text: 'आधी उम्र सिर्फ़ उस एक साल थी। याद रखना था फ़र्क़, आधा नहीं।', gap: 0.15 },
    { id: 'outro', text: 'तो क्या तुमने भी 35 बोला था? कमेंट्स में बताओ, और ये अपने घर के ग्रुप में डालो।', gap: 0.3 },
  ];
  // the same recording for the same words in both variants (make.mjs: l.voId)
  LINES.forEach(l => { if (!l.silent) l.voId = `sriddle6-${l.id}`; });
  return LINES;
}

// ---------------------------------------------------------------- the cast
const SISTER = { skin: '#c99068', hair: '#d9d3ca', hairStyle: 'bun', top: '#8e3b5a', kurta: true, pants: '#d8cfc0', dupatta: '#e8c86a', shoes: '#5a3a2a', sole: '#3a2418', glasses: true, neckline: true };
const FLOOR = 800, DX = 150, SX = 392;   // the floor line under the chairs; Dadaji's chair x, the sister's chair x
const seated = (c, x, flip, style, expr, t, o = {}) => person(c, { x, y: FLOOR, h: 290, t, flip, style, seed: o.seed ?? 5,
  pose: { sit: 30, lean: 0.03, armF: [0.55, 1.25], armB: [0.45, 1.35], ...(o.pose || {}) }, face: { expr, look: o.look || [1, 0.1], talk: o.talk || 0 } });
function armchair(c, x, part, col = '#2f6f73') {
  const sh = S(col, 0.35);
  if (part === 'back') {
    cel(c, () => rr(c, x - 60, FLOOR - 205, 120, 160, 34), col, sh, [5, 0], 2.6);
    c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 3; for (const d of [-24, 0, 24]) { c.beginPath(); c.moveTo(x + d, FLOOR - 190); c.lineTo(x + d, FLOOR - 70); c.stroke(); }
    cel(c, () => rr(c, x - 66, FLOOR - 70, 132, 44, 12), col, sh, [0, 4], 2.6);
    for (const d of [-54, 46]) cel(c, () => rr(c, x + d, FLOOR - 28, 8, 28, 2), '#5a3a22', '#3e2616', [1, 0], 2);
  } else {   // the arms, in front of the sitter
    for (const sd of [-1, 1]) cel(c, () => rr(c, x + sd * 62 - 14, FLOOR - 112, 28, 84, 13), col, sh, [sd * 2, 3], 2.6);
  }
}
// a round badge over a head: the age (k pops it in; o.col text colour, o.bg)
function badge(c, x, y, txt, k, o = {}) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)) * (o.s || 1); c.scale(s, s); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 4; c.shadowBlur = 7; circ(c, 0, 0, 34); c.fillStyle = o.bg || PAPER; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 4; c.strokeStyle = NAV; c.stroke();
  c.font = `900 ${txt.length > 2 ? 24 : 32}px ${EN}`; c.fillStyle = o.col || NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 2);
  c.restore();
}
// the two kids in the old photo (chibi, like the crowd figures): the boy (6) and his little sister (3)
function kid(c, x, y, s, col, girl) {
  if (girl) { c.fillStyle = '#2a2026'; for (const sd of [-1, 1]) { circ(c, x + sd * 13 * s, y - 16 * s, 6 * s); c.fill(); } }
  person2(c, x, y, s, col);
  c.fillStyle = '#2a2026'; c.beginPath(); c.arc(x, y - 13 * s, 11.8 * s, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
  if (girl) { c.fillStyle = '#e53935'; circ(c, x + 9 * s, y - 22 * s, 2.6 * s); c.fill(); }
}
// the old photo (sepia, white border); k = 0..1 zoom from the wall frame to the centre
function oldPhoto(c, t, k, o = {}) {
  if (k <= 0) return; const e = ease.inOut(clamp(k));
  const x = lerp(215, W / 2, e), y = lerp(440, 520, e), s = lerp(0.2, 1, e);
  c.save(); c.translate(x, y); c.rotate(lerp(-0.06, -0.025, e)); c.scale(s, s);
  c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowOffsetY = 8; c.shadowBlur = 16; rr(c, -170, -140, 340, 290, 6); c.fillStyle = '#fbf6ea'; c.fill(); c.shadowColor = 'transparent';
  rr(c, -152, -122, 304, 222, 3); c.fillStyle = lin(c, 0, -122, 0, 100, [[0, '#d8bf94'], [1, '#b8996a']]); c.fill();
  c.fillStyle = 'rgba(90,60,30,0.25)'; c.fillRect(-152, 40, 304, 60);   // the ground in the photo
  c.save(); c.filter = 'sepia(0.75)'; kid(c, -50, 52, 3.0, '#3d6ea8', false); kid(c, 58, 66, 2.3, '#e07a9a', true); c.restore();
  c.font = `700 20px "Segoe Print", "Comic Sans MS", sans-serif`; c.fillStyle = '#7a5a3a'; c.textAlign = 'center'; c.fillText('1961', 0, 130);
  badge(c, -50, -78, '6', o.boy ?? 1, { s: 0.9 });
  badge(c, 58, -50, o.girlTxt || '½', o.girl ?? 0, { s: 0.85, col: o.girlTxt === '3' ? GRN : RED });
  c.restore();
}
// ---------------------------------------------------------------- the set: a warm living room at night
function room(c, t) {
  c.fillStyle = lin(c, 0, 0, 0, 712, [[0, '#f4d9a2'], [1, '#e2b675']]); c.fillRect(0, 0, W, 712);
  for (let x = 0; x < W; x += 36) { c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(x, 0, 14, 712); }
  c.fillStyle = '#9a6238'; c.fillRect(0, 700, W, 14);
  c.fillStyle = lin(c, 0, 712, 0, H, [[0, '#a8703f'], [1, '#8a5630']]); c.fillRect(0, 712, W, H - 712);
  c.strokeStyle = 'rgba(0,0,0,0.13)'; c.lineWidth = 2; for (let y = 740; y < H; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  // the rug
  c.save(); ell(c, W / 2, 812, 236, 44); c.fillStyle = '#b5452f'; c.fill(); c.lineWidth = 6; c.strokeStyle = '#e0a84a'; c.stroke(); c.restore();
  // the window: night, the moon
  cel(c, () => rr(c, 404, 372, 112, 128, 6), '#7a4826', '#5a3218', [3, 0], 2.4);
  rr(c, 412, 380, 96, 112, 3); c.fillStyle = lin(c, 0, 380, 0, 492, [[0, '#14204a'], [1, '#2b3d78']]); c.fill();
  for (let i = 0; i < 9; i++) { const r = rng(i * 13 + 4); c.fillStyle = 'rgba(255,255,255,0.8)'; circ(c, 418 + r() * 84, 386 + r() * 70, 1.1); c.fill(); }
  glow(c, 478, 406, 30, '#fff3c4', 0.35); circ(c, 478, 406, 11); c.fillStyle = '#fff3c4'; c.fill();
  c.fillStyle = '#7a4826'; c.fillRect(458, 380, 5, 112); c.fillRect(412, 434, 96, 5);
  // the wall clock (9 o'clock) and the old photo in its frame
  wallClock(c, 330, 430, 26, 21 * 3600 + 2 * 60);
  cel(c, () => rr(c, 183, 414, 64, 52, 3), '#7a4826', '#5a3218', [2, 0], 2);
  rr(c, 189, 420, 52, 40, 2); c.fillStyle = '#c9ab7a'; c.fill();
  c.fillStyle = 'rgba(70,50,30,0.6)'; circ(c, 207, 436, 5); c.fill(); circ(c, 224, 440, 4); c.fill(); c.fillRect(202, 441, 10, 12); c.fillRect(220, 444, 8, 9);
  // the floor lamp, its warm pool of light
  glow(c, 52, 470, 190, '#ffcf7a', 0.32);
  c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(52, 486); c.lineTo(52, 800); c.stroke(); c.strokeStyle = '#c9a050'; c.lineWidth = 3; c.stroke();
  cel(c, () => poly(c, [[24, 488], [80, 488], [68, 446], [36, 446]]), '#f7e3b0', '#e0c080', [2, 0], 2.2);
  cel(c, () => ell(c, 52, 802, 22, 6), '#5a3a22', '#3e2616', [0, 1], 2);
}
// the whole stage. o: dadaji (expr | false), sister (expr | false), dBadge, sBadge (text or null), sk (sister badge pop)
function stage(c, t, o = {}) {
  room(c, t);
  armchair(c, DX, 'back'); armchair(c, SX, 'back', '#7b3f61');
  if (o.dadaji !== false) { caneStick(c, [DX + 78, FLOOR - 128], [DX + 98, FLOOR + 4], 1.2); seated(c, DX, 1, DADA_FULL, o.dadaji || 'confident', t, { look: [1, 0.05], talk: o.dTalk }); }
  if (o.sister) seated(c, SX, -1, SISTER, o.sister, t, { seed: 9, look: [1, 0.05] });
  armchair(c, DX, 'front'); armchair(c, SX, 'front', '#7b3f61');
  if (o.dBadge) badge(c, DX, 540, o.dBadge, o.dk ?? 1);
  if (o.sBadge) { const wob = o.sBadge === '??' ? Math.sin(t * 5) * 0.04 : 0; c.save(); c.translate(SX, 540); c.rotate(wob); c.translate(-SX, -540); badge(c, SX, 540, o.sBadge, o.sk ?? 1, { col: o.sCol || (o.sBadge === '??' ? RED : NAV) }); c.restore(); }
  if (o.emptyGlow) glow(c, SX, 690, 110, GOLD, o.emptyGlow);
}
const stageEmpty = (c, t) => stage(c, t, { dadaji: false });

// ---------------------------------------------------------------- frame 1: the riddle in Hindi (also the cover and the loop target)
const Q_LINES = [
  [['जब दादाजी 6 के थे, बहन उनकी आधी उम्र की थी', CREAM]],
  [['आज दादाजी ', CREAM], ['70', GOLD], [' के हैं…', CREAM]],
  [['बहन ', CREAM], ['कितने', GOLD], [' साल की?', CREAM]],
];
function hookFrame(c, t, L) {
  stage(c, t, { dadaji: 'confident', dBadge: '70', sBadge: '??', emptyGlow: 0.18 + 0.08 * Math.sin(t * 4) });
  questionFrame(c, Q_LINES, 1, { series: 'एक मौका · पहेली #06', y: 262, size: 62, sizes: [27, 62, 62] });
  mascots(c, t, 'think');
}

// ---------------------------------------------------------------- scenes
function sSetup(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id), rw0 = Bn('hook') + 0.02, rw1 = A('ask0') + 0.05;
  const k = id => seg(t, A(id) - 0.1, A(id) + 0.2) * (1 - seg(t, Bn(id) + 0.05, Bn(id) + 0.2));
  if (t < rw0) { hookFrame(c, t, L); return; }
  // the photo comes off the wall for f1, goes back during f2
  const ph = seg(t, A('f1') - 0.2, A('f1') + 0.5) * (1 - seg(t, A('f2') + 0.1, A('f2') + 0.6));
  const half = W_(L, 'f1', 'आधी', 2.0);
  const age = t < A('f2') ? 6 : Math.round(lerp(6, 70, ease.out(seg(t, A('f2') + 0.1, A('f2') + 1.1))));   // the age counter runs 06 → 70
  const inQ = t >= A('q') - 0.1, inMost = t >= A('most') - 0.1, inWrong = t >= A('wrong') - 0.1;
  const wp = W_(L, 'wrong', 'ग़लत', 0.6), most35 = W_(L, 'most', 'आधी', 2.6) - 0.5;
  const sBadge = inMost && t > most35 ? '35' : inQ ? '??' : null;
  stage(c, t, { dadaji: inWrong ? 'smug' : 'confident', dTalk: t > A('f1') && t < Bn('f2') ? 0.6 : 0, dBadge: t >= A('f2') ? two(age) : null, dk: seg(t, A('f2') - 0.1, A('f2') + 0.2),
    sBadge, sk: sBadge === '35' ? seg(t, most35, most35 + 0.25) : seg(t, A('q') - 0.1, A('q') + 0.2), sCol: sBadge === '35' ? NAV : RED, emptyGlow: inQ ? 0.2 : 0 });
  if (rewindFx(c, t, rw0, rw1)) { flipC(c, W / 2, 222, 'AGE', two(Math.round(lerp(70, 6, seg(t, rw0, rw1)))), 1, { chg: (t * 7) % 1 * 0.16 }); mascots(c, t, 'shock'); return; }
  oldPhoto(c, t, ph, { girl: seg(t, half - 0.1, half + 0.2) });
  topTag(c, 'DADAJI’S RIDDLE', seg(t, rw1, rw1 + 0.3) * (1 - seg(t, Bn('ask0') + 0.05, Bn('ask0') + 0.2)), { kind: 'tape' });
  topTag(c, ['WHEN I WAS 6…', 'SISTER = HALF MY AGE'], k('f1'), { size: 23 });
  topTag(c, ['TODAY', 'I AM 70'], k('f2'));
  if (t >= A('f1') - 0.1 && t < A('q') - 0.1) flipC(c, W / 2, 222, 'AGE', two(age), seg(t, A('f1') - 0.1, A('f1') + 0.2), { chg: t > A('f2') && t < A('f2') + 1.1 ? (t * 9) % 1 * 0.16 : undefined });
  topTag(c, ['SISTER’S AGE', 'TODAY = ??'], k('q'), { kind: 'tape', cols: [NAV, RED] });
  if (t >= A('q') - 0.1) flipC(c, W / 2, 222, 'SISTER', inMost && t > most35 ? '35' : '??', seg(t, A('q') - 0.1, A('q') + 0.2), { chg: t - (inMost && t > most35 ? most35 : A('q') - 0.1), col: inMost && t > most35 ? '#ffffff' : '#ff8a80' });
  // the question: "?" marks around the empty chair
  const qk = k('q'); if (qk > 0) [[330, 600], [452, 590], [392, 470], [470, 680]].forEach(([x, y], i) => { const p = seg(t, A('q') + i * 0.15, A('q') + i * 0.15 + 0.3) * qk; if (p <= 0) return; c.save(); c.translate(x, y + Math.sin(t * 3 + i) * 5); const s = ease.back(clamp(p)); c.scale(s, s); tag(c, 0, 0, '?', 1, { kind: 'white', size: 30 }); c.restore(); });
  topTag(c, ['“35”', 'HALF OF 70?'], seg(t, A('most') - 0.1, A('most') + 0.2) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.25)), { size: 26 });
  if (t > wp - 0.05) cross(c, SX, 540, 30, seg(t, wp - 0.05, wp + 0.2) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2)));
  redStamp(c, W / 2, 300, 'WRONG!', seg(t, wp - 0.05, wp + 0.25) * (1 - seg(t, Bn('wrong') + 0.05, Bn('wrong') + 0.2)));
  flashRed(c, t, wp, 0.3);
  mascots(c, t, inWrong && t > wp && t < Bn('wrong') + 0.2 ? 'shock' : inQ ? 'think' : 'calm');
}
const { sCta, sFollow, sShort } = gateScenes(stageEmpty);
// the chalkboard: 6 ÷ 2 = 3 → GAP = 3 → the age table (6/3, 10/7, 40/37, 70/67)
function sClass(c, t, L) {
  const A = id => L.a(id), Bn = id => L.b(id), fr = (id, f) => A(id) + (Bn(id) - A(id)) * f;
  classBg(c, t);
  const s1 = A('sol1'), st1 = A('st1');
  logicTitle(c, t, s1);
  const clear = 1 - seg(t, st1 - 0.25, st1);
  if (clear > 0) {
    c.save(); c.globalAlpha = clear;
    chalk(c, '6 ÷ 2 = 3', W / 2, 190, 44, seg(t, fr('sol1', 0.3), fr('sol1', 0.5)));
    chalk(c, 'SISTER WAS 3', W / 2, 252, 28, seg(t, fr('sol1', 0.6), fr('sol1', 0.85)), { col: '#ffd18a' });
    const g = seg(t, A('sol2') + 0.2, A('sol2') + 0.8);
    chalk(c, 'GAP = 3 YEARS', W / 2, 330, 36, g, { col: '#9be7a8' });
    c.restore();
  }
  tag(c, W / 2, 470, 'THE GAP NEVER CHANGES', seg(t, st1, st1 + 0.3) * (1 - seg(t, fr('st2', 0.6), fr('st2', 0.75))), { kind: 'tape', size: 24 });
  // the table
  const tk = seg(t, st1, st1 + 0.4);
  if (tk > 0) {
    chalk(c, 'DADAJI', 160, 166, 26, tk, { col: GOLD }); chalk(c, 'SISTER', 380, 166, 26, tk, { col: GOLD });
    c.save(); c.globalAlpha *= tk; c.strokeStyle = 'rgba(244,241,232,0.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(70, 186); c.lineTo(470, 186); c.stroke(); c.restore();
    const rows = [['6', '3', st1 + 0.2], ['10', '7', fr('st1', 0.42)], ['40', '37', fr('st1', 0.72)], ['70', '67', fr('st2', 0.62)]];
    rows.forEach(([d, s, at], i) => {
      const y = 222 + i * 46, p = seg(t, at - 0.2, at + 0.3), last = i === 3;
      chalk(c, d, 160, y, 32, p, { col: last ? GOLD : '#f4f1e8' });
      chalk(c, '−3 →', 270, y, 22, seg(t, at, at + 0.3), { col: '#ff8a80' });
      chalk(c, s, 380, y, 32, seg(t, at + 0.15, at + 0.45), { col: last ? '#9be7a8' : '#f4f1e8' });
      if (last) chalkCircle(c, 380, y, 30, '', '#9be7a8', seg(t, at + 0.4, at + 0.8), { fill: 'rgba(155,231,168,0.08)' });
    });
  }
  const ans = fr('st2', 0.62) + 0.5;
  tag(c, W / 2, 478, ['ANSWER:', 'SISTER = 67'], seg(t, ans - 0.05, ans + 0.25), { kind: 'green', size: 28 });
  mascots(c, t, t > ans ? 'happy' : 'think', 870);
}
// recap: the sister sits in the empty chair, 70 and 67; HALF? ONLY THAT YEAR → THE GAP: 3
function sRecap(c, t, L) {
  const a = L.a('recap'), yd = W_(L, 'recap', 'याद', 2.2);
  stage(c, t, { dadaji: 'happy', sister: 'happy', dBadge: '70', sBadge: '67', sk: seg(t, a + 0.1, a + 0.4), sCol: GRN });
  topTag(c, ['HALF? ONLY', 'THAT ONE YEAR'], seg(t, a, a + 0.25) * (1 - seg(t, yd - 0.3, yd - 0.15)), { kind: 'tape' });
  topTag(c, ['REMEMBER', 'THE GAP: 3 YEARS'], seg(t, yd - 0.2, yd + 0.1), { kind: 'green' });
  flipC(c, W / 2, 222, 'SISTER', '67', 1);
  confetti(c, t, yd - 0.1);
  mascots(c, t, t > yd ? 'happy' : 'think');
}
function sOutro(c, t, L) {
  stage(c, t, { dadaji: 'happy', sister: 'happy', dBadge: '70', sBadge: '67', sCol: GRN });
  outroBits(c, t, L, '“35?”', { bub: [[110, 380], [140, 450], [430, 390], [412, 460]], btnY: 300 });
}

// ---------------------------------------------------------------- the reel
export function makeReel6(variant) {
  const LINES = script(variant), K = prepLines(LINES);
  const gate = variant === 'B' ? [['cmt', sShort]] : [['cmt', sCta], ['task', sFollow]];
  const SCENES = [['hook', sSetup], ...gate, ['sol1', sClass], ['recap', sRecap], ['outro', sOutro]];
  const at = (s, id) => s.lines[K[id]].a, bt = (s, id) => s.lines[K[id]].b, wS = (s, id, w, fb) => W_(LS(K, s), id, w, fb);
  const fr = (s, id, f) => at(s, id) + (bt(s, id) - at(s, id)) * f;
  return {
    reel: { LINES, K },
    story: {
      ...RIDDLE_BASE,
      slug: variant === 'B' ? 'ek-mauka-06-umar-B-shortgate' : 'ek-mauka-06-umar-A-fullgate',
      bg: '#3a2a20',
      cover: 0.3,   // frame 1: the riddle in Hindi
      ambience: tl => [{ type: 'room', from: 0, to: tl.total, gain: 0.1 }],
      shots: [
        { ...shotBase, tail: 1.0, vo: LINES,
          sfx: [
            ...commonSfx(K, s => bt(s, 'hook') + 0.02, ['ask0', 'f1', 'f2', 'q', 'most']),
            [s => at(s, 'f1') - 0.2, 'whoosh', { dur: 0.5, gain: 0.2 }], [s => wS(s, 'f1', 'आधी', 2.0) - 0.05, 'pop', { f: 700, gain: 0.25 }],
            [s => at(s, 'f2') + 0.1, 'tick', { n: 8, gap: 0.12, gain: 0.3 }], [s => at(s, 'f2') + 0.1, 'whoosh', { dur: 0.5, gain: 0.15 }],
            [s => wS(s, 'most', 'आधी', 2.6) - 0.5, 'pop', { f: 600, gain: 0.25 }],
            [s => wS(s, 'wrong', 'ग़लत', 0.6) - 0.05, 'impact', { gain: 0.6 }],
            [s => fr(s, 'sol1', 0.3), 'scribble', { n: 6, gain: 0.07 }], [s => fr(s, 'sol1', 0.6), 'scribble', { n: 6, gain: 0.07 }], [s => at(s, 'sol2') + 0.2, 'scribble', { n: 6, gain: 0.07 }],
            [s => fr(s, 'st1', 0.42) - 0.2, 'scribble', { n: 5, gain: 0.07 }], [s => fr(s, 'st1', 0.72) - 0.2, 'scribble', { n: 5, gain: 0.07 }], [s => fr(s, 'st2', 0.62) - 0.2, 'scribble', { n: 5, gain: 0.07 }],
            [s => fr(s, 'st2', 0.62) + 0.5, 'chime', { gain: 0.9 }], [s => fr(s, 'st2', 0.62) + 0.5, 'sparkle', { gain: 0.8 }],
            [s => wS(s, 'recap', 'याद', 2.2) - 0.1, 'cheer', { dur: 2.0, gain: 0.1 }],
            [s => bt(s, 'outro') + 0.5, 'whoosh', { dur: 0.5, gain: 0.15 }],   // into the loop
          ],
          draw: makeDraw(K, SCENES, ['sol1', 'recap'], { loop: hookFrame }) },
      ],
    },
  };
}
