// "एक मौका" Season 3 kit (scripts/riddles-ek-mauka-s3.md): what #16–#19 share with #15 (stories/sriddle15.mjs).
// One location + a moving camera; the shared voice lines (re-used from #15's takes, so they sound identical); the overlay
// layer for the options → twist → comment gate → 3·2·1 → winner card → follow outro; the shared sound effects.
// A story gives: its own lines, its world, the tags of its own beats, and calls s3Overlay() once per frame.
import { W, H, clamp, lerp, seg, ease, rng, rr, ell, circ, glow, W_, prepLines, S, cel, poly } from './paw.mjs';
import { tag, topTag, flipC, redStamp, confetti, bubbles, trophy, NAV, GOLD, EN, CROWD_COLS, two, PAPER } from './riddlekit.mjs';

// ---------------------------------------------------------------- the winners (the first correct comment of the reel before)
// Fill in the handle from the previous reel's comments before posting, then re-render that reel (the voice is cached).
// null = nobody answered right → the "NO WINNER… IS BAAR TUM?" card.
export const WINNERS = {
  16: '@winner.handle',   // #15's winner
  17: '@winner.handle',   // #16's winner
  18: '@winner.handle',   // #17's winner
  19: '@winner.handle',   // #18's winner
  20: '@winner.handle',   // #19's winner (the mithai riddle, stories/sriddle20.mjs)
  21: '@winner.handle',   // #20's winner (T2 matchstick)
  22: '@winner.handle',   // #21's winner (T3 laddu chor)
  23: '@winner.handle',   // #22's winner (T4 dice)
  24: '@winner.handle',   // #23's winner (T5 samosa triangles)
  25: '@winner.handle',   // #24's winner (T6 gears)
  26: '@winner.handle',   // #25's winner (T7 paper folding)
  // Season 4 (scripts/riddles-ek-mauka-s4.md). Suggested posting order is 31 → 28 → 29 → 27 → 30 → 32, so each handle is
  // the winner of whichever reel was POSTED just before this one.
  27: '@winner.handle',   // Zeno: chacha vs kachhua
  28: '@winner.handle',   // carrom split
  29: '@winner.handle',   // Leibniz dice
  30: '@winner.handle',   // gold chain balance
  31: '@winner.handle',   // 7 bridges (Königsberg)
  32: '@winner.handle',   // Ramanujan's gali
};

// ---------------------------------------------------------------- the shared script (voIds: #15's takes, voiced once)
export const L_OPEN = () => ({ id: 'open', text: 'चलो, आज देखते हैं तुम्हारा दिमाग कितना तेज़ है।', gap: 0.2, voId: 'sriddle15-00-0' });
export const L_LISTEN = () => ({ id: 'listen', text: 'अब ग़ौर से सुनो।', gap: 0.3, voId: 'sriddle15-00-3' });
export const L_TWIST = () => ({ id: 'twist', text: 'पर जल्दी मत करना… इसमें एक ट्विस्ट है, जो ज़्यादातर लोग मिस कर देते हैं।', gap: 0.15, voId: 'sriddle15-00-9' });
export const L_GATE = () => [
  { id: 'cmt', text: 'जवाब देखने से पहले, कमेंट में बस अपना ऑप्शन लिखो— ए, बी, सी या डी।', gap: 0.15, voId: 'sriddle15-00-10' },
  { id: 'cmt2', text: 'जिसका सही जवाब सबसे पहले आएगा, उसका नाम अगली वीडियो में दिखेगा!', gap: 0.1, voId: 'sriddle15-00-11' },
  { id: 'count', text: 'COUNT', silent: true, nosub: true, dur: 2.2, gap: 0.05 },
];
export const L_HOLD = (dur = 1.0) => ({ id: 'hold', text: 'ANSWER', silent: true, nosub: true, dur, gap: 0.05 });
export const L_WIN = (handle) => handle
  ? { id: 'win', text: 'पिछली पहेली के विनर… ये रहे! बधाई हो!', gap: 0.2, voId: 'ekm3-win2' }
  : { id: 'win', text: 'पिछली पहेली का सही जवाब… किसी ने नहीं दिया! इस बार तुम?', gap: 0.2, voId: 'ekm3-nowin' };
export const L_OUTRO = () => ({ id: 'outro', text: 'ऐसी ही दिमाग घुमा देने वाली पहेलियों के लिए फ़ॉलो करो… और अगली बार, अपना नाम यहाँ देखो!', gap: 0.3, voId: 'sriddle15-00-17' });
// the full script: open · setup… · listen · act… · q · opts · twist · gate · ans… · hold · win · outro
// take: true = the reel is voiced as ONE natural take (shot.oneTake, see TAKE below): the shared lines are read inside
// that take too (their voId re-use of #15's separate clips is dropped), so the tone and tempo never restart (#21 on).
export function s3Lines({ setup, act, q, opts, twist, ans, hold, winner, take }) {
  let LINES = [L_OPEN(), ...setup, L_LISTEN(), ...act, q, opts, twist || L_TWIST(), ...L_GATE(), ...ans, L_HOLD(hold), L_WIN(winner), L_OUTRO()];
  if (take) LINES = LINES.map(({ voId, ...l }) => ({ ...l, ...(TAKE_TEXT[l.id] && !(l.id === 'twist' && twist) ? { text: TAKE_TEXT[l.id] } : {}) })).map(l => l.id === 'win' && !winner ? { ...l, text: 'पिछली पहेली का सही जवाब, किसी ने नहीं दिया, इस बार तुम?' } : l);
  return { LINES, K: prepLines(LINES) };
}
// the one-take voice for the shot (make.mjs: the whole script in one Sarvam request, cut back into lines at its pauses).
// The take is cut at the line ends, so inside a line write only commas (a "।", "!", "?" or "…" mid-line is taken for a
// line end); end every line with "।", "!" or "?". The cuts come from aligning the take with each line read on its own
// (align.mjs, DTW), checked with speech-to-text on #21: all 17 cuts right (the pause guesser slipped 9 of them).
// The line gaps set the pauses between lines (trimVo); the voice keeps its own pauses inside a line.
export const TAKE = { pace: 1.25, tighten: 0, align: 'dtw' };
// the shared lines in a take: the same words, commas inside
const TAKE_TEXT = {
  twist: 'पर जल्दी मत करना, इसमें एक ट्विस्ट है, जो ज़्यादातर लोग मिस कर देते हैं।',
  win: 'पिछली पहेली के विनर, ये रहे, बधाई हो!',
  outro: 'ऐसी ही दिमाग घुमा देने वाली पहेलियों के लिए फ़ॉलो करो, और अगली बार, अपना नाम यहाँ देखो!',
};

// ---------------------------------------------------------------- the camera (z = 1: world = screen)
export const mixCam = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), k)) });
export const hopCam = (a, b, k, zmid) => { const m = mixCam(a, b, k), base = Math.sqrt(a.z * b.z); return { ...m, z: m.z * Math.pow(zmid / base, Math.sin(Math.PI * k)) }; };
export const toS = (cm, x, y) => [(x - cm.x) * cm.z + W / 2, (y - cm.y) * cm.z + H / 2];
export const breathe = (cm, t) => ({ ...cm, z: cm.z * (1 + 0.012 * Math.sin(t * 0.9)) });
export function inWorld(c, cm, fn) { c.save(); c.translate(W / 2, H / 2); c.scale(cm.z, cm.z); c.translate(-cm.x, -cm.y); fn(); c.restore(); }
export const view = cm => ({ x0: cm.x - W / 2 / cm.z - 20, x1: cm.x + W / 2 / cm.z + 20, y0: cm.y - H / 2 / cm.z - 20, y1: cm.y + H / 2 / cm.z + 20 });

// ---------------------------------------------------------------- small screen-space bits
export function flash(c, t, at, a = 0.5) { if (t < at || t > at + 0.3) return; c.fillStyle = `rgba(255,255,255,${a * (1 - (t - at) / 0.3)})`; c.fillRect(0, 0, W, H); }
export function qMarks(c, t, hx, hy, k, size) {
  if (k <= 0) return; [[-0.9, 0.1], [0.1, -0.7], [1.0, 0.0]].forEach(([dx, dy], i) => { const p = seg(k, i * 0.2, i * 0.2 + 0.4); if (p <= 0) return;
    c.save(); c.translate(hx + dx * size * 1.1, hy + dy * size + Math.sin(t * 3 + i) * 3); const s = ease.back(clamp(p)); c.scale(s, s); tag(c, 0, 0, '?', 1, { kind: 'white', size }); c.restore(); });
}
export function heart(c, x, y, s, k, t) {
  if (k <= 0) return; c.save(); c.translate(x, y); const sc = s * ease.back(clamp(k)) * (1 + 0.07 * Math.sin(t * 7)); c.scale(sc, sc);
  c.beginPath(); c.moveTo(0, 10); c.bezierCurveTo(-26, -6, -14, -26, 0, -12); c.bezierCurveTo(14, -26, 26, -6, 0, 10); c.closePath();
  c.fillStyle = '#ff4d5e'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#7a1420'; c.stroke(); c.restore();
}
export function dashLine(c, xa, xb, y, col, k, w = 4) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); c.setLineDash([9, 7]); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(xa, y); c.lineTo(lerp(xa, xb, ease.out(clamp(k))), y); c.stroke(); c.restore(); }
export function arrow(c, xa, ya, xb, yb, col, k, w = 4) {
  if (k <= 0) return; const p = ease.out(clamp(k)), x = lerp(xa, xb, p), y = lerp(ya, yb, p), an = Math.atan2(yb - ya, xb - xa);
  c.save(); c.globalAlpha *= clamp(k * 3); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(xa, ya); c.lineTo(x, y); c.stroke();
  c.beginPath(); c.moveTo(x + Math.cos(an) * 4, y + Math.sin(an) * 4); c.lineTo(x + Math.cos(an + 2.5) * 13, y + Math.sin(an + 2.5) * 13); c.lineTo(x + Math.cos(an - 2.5) * 13, y + Math.sin(an - 2.5) * 13); c.closePath(); c.fill(); c.restore();
}
// a float that rises and fades ("+12 KM")
export function floatTag(c, t, x, y, txt, a, o = {}) { const p = (t - a) / (o.dur || 1.4); if (p < 0 || p > 1) return; tag(c, x, y - 40 * ease.out(p), txt, clamp(p * 6) * clamp((1 - p) * 4), { kind: o.kind || 'green', size: o.size || 20 }); }
// a recording chip (REPLAY · SLOW MO)
export function chip(c, t, txt, k, y = 268) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k); c.font = `900 16px ${EN}`; const w = c.measureText(txt).width + 60;
  rr(c, W / 2 - w / 2, y - 16, w, 32, 16); c.fillStyle = '#c62828'; c.fill(); c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText((Math.floor(t * 2) % 2 ? '● ' : '○ ') + txt, W / 2, y + 1); c.restore();
}
// multiply a colour over the frame (evening / night)
export function tint(c, col, a) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = clamp(a); c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
export function stars(c, t, k, yMax = H * 0.45, n = 40) {
  if (k <= 0) return; c.save(); c.fillStyle = '#ffffff';
  for (let i = 0; i < n; i++) { const r = rng(i * 7 + 11), x = r() * W, y = r() * yMax; c.globalAlpha = k * (0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))); circ(c, x, y, 0.8 + r()); c.fill(); }
  c.restore();
}
// fade helper: in at a, gone just before b (so the next tag never overlaps)
export const KK = (t, a, b) => seg(t, a - 0.05, a + 0.22) * (1 - seg(t, b - 0.22, b - 0.06));

// ---------------------------------------------------------------- the shared timeline
// optIdx: the word index of each spoken letter (ए / बी / सी / डी) in the opts line
const optIdx = text => text.split(/\s+/).map((w, i) => (/^(ए|बी|सी|डी)—/.test(w) ? i : -1)).filter(i => i >= 0);
export function s3Times(L, LINES) {
  const A = id => L.a(id), B = id => L.b(id), Wd = (id, w, f) => W_(L, id, w, (B(id) - A(id)) * f);
  const T = { A, B, Wd };
  const ow = L.words('opts'), oi = optIdx(LINES.find(l => l.id === 'opts').text);
  T.o = oi.map((i, j) => A('opts') + (ow[i] ? ow[i].t : (B('opts') - A('opts')) * j * 0.24) - 0.06);
  T.td = Wd('twist', 'ट्विस्ट', 0.4) - 0.3; T.miss = Wd('twist', 'ज़्यादातर', 0.62) - 0.1;
  T.naam = Wd('cmt2', 'नाम', 0.45) - 0.1;
  T.inka = Wd('win', 'ये', 0.5) - 0.1;
  T.fol = Wd('outro', 'फ़ॉलो', 0.42) - 0.1; T.nm = Wd('outro', 'नाम', 0.85) - 0.15;
  return T;
}

// ---------------------------------------------------------------- the shared overlay: options → twist → gate → count → winner → outro
// cfg: { opts: ['A) ..', ...], winner: '@handle' | null, twistArt(c, t, k) (optional), missTag (optional), optY (optional) }
export function s3Overlay(c, t, T, cfg) {
  const { A, B } = T;
  // the options, 2 × 2
  const oy = cfg.optY || [470, 540], kinds = ['paper', 'tape', 'paper', 'tape'];
  cfg.opts.forEach((txt, i) => tag(c, i % 2 ? 400 : 140, oy[i >> 1], txt, seg(t, T.o[i] - 0.1, T.o[i] + 0.15) * (1 - seg(t, T.td - 0.2, T.td)), { kind: kinds[i], size: cfg.optSize || 23 }));
  // the twist warning
  topTag(c, 'JALDI MAT KARO!', KK(t, A('twist'), T.td + 0.15), { kind: 'red', size: 28 });
  const sk = seg(t, T.td + 0.15, T.td + 0.45) * (1 - seg(t, A('cmt') - 0.15, A('cmt')));
  if (cfg.twistArt) cfg.twistArt(c, t, seg(t, T.td + 0.3, T.td + 0.7) * (1 - seg(t, A('cmt') - 0.15, A('cmt'))));
  redStamp(c, W / 2, 270, 'EK TWIST HAI!', sk, { size: 40 });
  tag(c, W / 2, 345, cfg.missTag || 'LOG AKSAR MISS KARTE HAIN', KK(t, T.miss, A('cmt')), { kind: 'white', size: 17 });
  // the gate: comment A/B/C/D → first correct answer = your name in the next video → 3·2·1
  const gk = seg(t, A('cmt') - 0.15, A('cmt') + 0.1) * (1 - seg(t, A('count') + 1.6, B('count')));
  if (gk > 0) { c.fillStyle = `rgba(10,20,40,${0.32 * gk})`; c.fillRect(0, 0, W, H); }
  topTag(c, ['COMMENT KARO:', 'A / B / C / D'], KK(t, A('cmt'), A('cmt2')), { kind: 'tape', cols: [NAV, '#c62828'], size: 25 });
  bubbles(c, t, A('cmt') + 0.3, 1 - seg(t, A('cmt2') - 0.15, A('cmt2') + 0.05), [[110, 400], [140, 480], [430, 420], [412, 500]]);
  topTag(c, 'PEHLA SAHI JAWAB…', KK(t, A('cmt2'), T.naam), { size: 26 });
  topTag(c, ['AGLI VIDEO MEIN', 'TUMHARA NAAM!'], KK(t, T.naam, A('count')), { kind: 'tape', size: 25 });
  trophy(c, W / 2, 470, seg(t, A('cmt2') + 0.1, A('cmt2') + 0.45) * (1 - seg(t, A('count') - 0.1, A('count') + 0.1)));
  { const ca = A('count'), cb = B('count'), step = (cb - ca) / 3, ck = seg(t, ca - 0.05, ca + 0.2) * (1 - seg(t, cb - 0.1, cb + 0.05));
    topTag(c, 'JAWAB IN…', ck, { kind: 'tape', size: 28 });
    if (ck > 0) { const n = 3 - Math.min(2, Math.floor((t - ca) / step)); flipC(c, W / 2, 222, '', two(n), ck, { chg: (t - ca) % step }); } }
  // the winner of the reel before
  winCard(c, t, T, cfg.winner);
  // the outro, at night
  topTag(c, 'DIMAAG GHUMA DENE WALI PAHELIYAN', KK(t, A('outro') + 0.2, B('outro') + 2), { size: 17 });
  tag(c, W / 2, 380, 'FOLLOW @unfiltered.80s', seg(t, T.fol - 0.05, T.fol + 0.2), { kind: 'red', size: 26 });
  heart(c, W / 2, 448, 1.3, seg(t, T.fol + 0.15, T.fol + 0.45), t);
  tag(c, W / 2, 530, ['NEXT WINNER:', 'TUMHARA NAAM?'], seg(t, T.nm - 0.05, T.nm + 0.2), { kind: 'tape', size: 22 });
}
// the HUD is up from 'listen' to 'q', and again from ans1 until 'win'
export const hudK = (t, T, ans1 = 'ans1') => seg(t, T.A('listen') - 0.1, T.A('listen') + 0.25) * (1 - seg(t, T.A('q') - 0.25, T.A('q') - 0.05))
  + seg(t, T.A(ans1) - 0.02, T.A(ans1) + 0.3) * (1 - seg(t, T.A('win') - 0.25, T.A('win') - 0.05));
// is the answer/winner/outro part dimmed for the card? (stories hide their own answer tags at 'win')
export function winCard(c, t, T, handle) {
  const { A, B } = T, a = A('win'), k = seg(t, a - 0.15, a + 0.25) * (1 - seg(t, A('outro') - 0.2, A('outro') + 0.05));
  if (k <= 0) return;
  c.fillStyle = `rgba(10,16,36,${0.55 * k})`; c.fillRect(0, 0, W, H);
  // rays behind the card
  c.save(); c.globalAlpha *= 0.22 * k; c.translate(W / 2, 470); c.rotate(t * 0.25); c.fillStyle = GOLD;
  for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(0, 0); c.lineTo(-22, -420); c.lineTo(22, -420); c.closePath(); c.fill(); } c.restore();
  topTag(c, ['PICHLI PAHELI KA', 'WINNER'], k, { kind: 'tape', size: 26 });
  const s = ease.back(clamp(seg(t, a - 0.05, a + 0.35))); c.save(); c.translate(W / 2, 430); c.scale(s, s); c.globalAlpha *= clamp(k * 2);
  // the trophy, small, on top of the card
  c.save(); c.translate(0, -112); c.scale(0.8, 0.8); trophyCup(c); c.restore();
  c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowOffsetY = 6; c.shadowBlur = 12; rr(c, -200, -60, 400, 170, 18); c.fillStyle = PAPER; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 4; c.strokeStyle = GOLD; rr(c, -192, -52, 384, 154, 14); c.stroke();
  if (handle) {
    // the avatar + the handle (on screen only: the voice says "इनका!")
    const hk = seg(t, T.inka - 0.05, T.inka + 0.3);
    circ(c, 0, -8, 34); c.fillStyle = '#7e57c2'; c.fill(); c.lineWidth = 3; c.strokeStyle = NAV; c.stroke();
    circ(c, 0, -18, 12); c.fillStyle = '#ffffff'; c.fill(); ell(c, 0, 10, 20, 12); c.fill();
    c.save(); c.globalAlpha *= hk; c.font = `900 ${handle.length > 16 ? 24 : 30}px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(handle, 0, 52 + (1 - hk) * 12); c.restore();
    c.font = `900 15px ${EN}`; c.fillStyle = '#2e8b57'; c.textAlign = 'center'; c.fillText('PEHLA SAHI JAWAB ✓', 0, 86);
  } else {
    c.font = `900 30px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NO WINNER…', 0, 8); c.fillStyle = '#c62828'; c.fillText('IS BAAR TUM?', 0, 52);
  }
  c.restore();
  if (handle) { tag(c, W / 2, 640, 'BADHAI HO!', seg(t, T.inka + 0.3, T.inka + 0.6) * k, { kind: 'green', size: 26 }); confetti(c, t, T.inka, k); }
}
function trophyCup(c) {
  glow(c, 0, -10, 100, GOLD, 0.35);
  c.lineWidth = 9; c.strokeStyle = '#d9a520'; for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * 44, -36, 17, sd < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, sd < 0 ? Math.PI * 1.5 : Math.PI * 0.5); c.stroke(); }
  cel(c, () => { c.beginPath(); c.moveTo(-44, -58); c.lineTo(44, -58); c.quadraticCurveTo(46, 8, 0, 16); c.quadraticCurveTo(-46, 8, -44, -58); c.closePath(); }, '#f5c242', '#d9a520', [5, 0], 2.5);
  c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, -18, -34, 7, 16); c.fill();
  cel(c, () => rr(c, -7, 14, 14, 18, 2), '#d9a520', '#b8860b', [2, 0], 2);
  cel(c, () => rr(c, -38, 30, 76, 18, 4), '#8b5a2b', '#6b4020', [3, 0], 2);
}
// the answer: a big green 2-line tag (hidden once the winner card comes)
export function answerTag(c, t, T, lines, a, y = 312) { tag(c, W / 2, y, lines, seg(t, a - 0.05, a + 0.25) * (1 - seg(t, T.A('win') - 0.2, T.A('win'))), { kind: 'green', size: 30 }); }

// ---------------------------------------------------------------- the shared sound
export function s3Sfx(K, TS) {
  const at = (s, id) => s.lines[K[id]].a, bt = (s, id) => s.lines[K[id]].b;
  return [
    [0.02, 'pop', { f: 600, gain: 0.3 }],
    [s => at(s, 'listen') - 0.05, 'sparkle', { gain: 0.5 }],
    [s => at(s, 'q') - 0.05, 'whoosh', { dur: 0.6, gain: 0.15 }],
    ...[0, 1, 2, 3].map(i => [s => TS(s).o[i], 'pop', { f: 480 + i * 70, gain: 0.28 }]),
    [s => at(s, 'twist'), 'pop', { f: 380, gain: 0.3 }], [s => TS(s).td, 'whoosh', { dur: 0.5, gain: 0.25 }], [s => TS(s).td + 0.18, 'impact', { gain: 0.55 }], [s => TS(s).td + 0.2, 'paper', { gain: 0.3 }],
    [s => at(s, 'cmt') + 0.2, 'typing', { n: 8, gain: 0.15 }], [s => at(s, 'cmt2') + 0.15, 'chime', { gain: 0.8 }],
    ...[0, 1, 2].map(i => [s => at(s, 'count') + i * (bt(s, 'count') - at(s, 'count')) / 3, 'tick', { n: 1, gain: 0.45 }]),
    [s => at(s, 'win') - 0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [s => TS(s).inka, 'chime', { notes: [72, 76, 79, 84], gain: 0.8 }], [s => TS(s).inka + 0.05, 'applause', { dur: 2.2, gain: 0.1 }],
    [s => TS(s).fol, 'notif', { gain: 0.55 }], [s => TS(s).nm, 'pop', { f: 560, gain: 0.25 }],
    [s => bt(s, 'outro') + 0.5, 'whoosh', { dur: 0.5, gain: 0.15 }],
  ];
}
export { tag, topTag, flipC, redStamp, confetti, NAV, GOLD, EN, CROWD_COLS, two, PAPER };
