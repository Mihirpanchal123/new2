// सोनू–मोनू की रेस: "एक मौका" Season 3 #15 (scripts/riddles-ek-mauka-s3.md), the first reel in the newww.mp4 flow
// (memory: reference-riddle-reel-2): challenge open → one location with a moving camera → the rule ACTED (race 1) with a HUD
// counter → the question → A/B/C/D → twist warning → comment + "first correct answer = your name in the next video" →
// the answer in the same place (race 2 replayed) → follow at night → loops to frame 1.
// Riddle: Sonu wins a 100 m race by 10 m. Rematch: Sonu starts 10 m behind, same speeds. Who wins? Trap: a tie.
// Answer: Sonu, by 1 m (100 m run by Sonu = 90 m by Monu, so both reach the 90 m mark together; the faster one wins the last 10).
// The track runs DOWN the screen (start at the top, finish at the bottom) so the kids run towards us and their faces show.
// Make it:  node make.mjs --reel=riddle15
import { W, H, clamp, lerp, seg, ease, rng, lin, rad, rr, ell, circ, poly, glow, W_, cel, S, prepLines } from '../paw.mjs';
import { capsule } from '../adult.mjs';
import { tag, topTag, flipC, redStamp, confetti, bubbles, trophy, person2, NAV, GOLD, EN, CROWD_COLS, two, RIDDLE_BASE, shotBase, makeDraw, LS } from '../riddlekit.mjs';

// ---------------------------------------------------------------- the script
const LINES = [
  { id: 'open', text: 'चलो, आज देखते हैं तुम्हारा दिमाग कितना तेज़ है।', gap: 0.2 },
  { id: 'f1', text: 'स्कूल की 100 मीटर रेस।', gap: 0.3 },
  { id: 'hero', text: 'ये हैं सोनू… और ये मोनू।', gap: 0.2, wordTimes: [0.04, 0.3, 0.8, 1.72, 1.94, 2.09] },
  { id: 'listen', text: 'अब ग़ौर से सुनो।', gap: 0.3 },
  { id: 'race1', text: 'रेस शुरू…', gap: 3.2 },   // the race runs in this gap (prepLines scales it to ~1.9 s)
  { id: 'win1', text: 'सोनू जीत गया! जब वो फ़िनिश पर पहुँचा, मोनू अभी 90 मीटर पर था।', gap: 0.2 },
  { id: 'act2', text: 'मोनू बोला— फिर से दौड़ो! पर इस बार, तुम 10 मीटर पीछे से शुरू करो।', gap: 0.2, wordTimes: [0.04, 0.38, 0.72, 1.02, 1.19, 1.53, 1.79, 2.05, 2.78, 2.98, 3.18, 3.45, 3.7, 3.85, 4.1] },
  { id: 'q', text: 'स्पीड दोनों की पहले जैसी… तो इस बार, कौन जीतेगा?', gap: 0.2 },
  { id: 'opts', text: 'ए— बराबरी। बी— मोनू। सी— सोनू। डी— पता नहीं चल सकता।', gap: 0.2, wordTimes: [0.04, 0.3, 0.9, 1.5, 2.15, 2.8, 3.45, 4.1, 4.4, 4.65, 4.85] },
  { id: 'twist', text: 'पर जल्दी मत करना… इसमें एक ट्विस्ट है, जो ज़्यादातर लोग मिस कर देते हैं।', gap: 0.15 },
  { id: 'cmt', text: 'जवाब देखने से पहले, कमेंट में बस अपना ऑप्शन लिखो— ए, बी, सी या डी।', gap: 0.15 },
  { id: 'cmt2', text: 'जिसका सही जवाब सबसे पहले आएगा, उसका नाम अगली वीडियो में दिखेगा!', gap: 0.1 },
  { id: 'count', text: 'COUNT', silent: true, nosub: true, dur: 2.2, gap: 0.05 },
  { id: 'ans1', text: 'देखो— जितनी देर में सोनू 100 मीटर दौड़ता है, मोनू सिर्फ़ 90।', gap: 0.15 },
  { id: 'ans2', text: 'यानी 100 दौड़कर सोनू, ठीक 90 के निशान पर… और मोनू भी वहीं! दोनों बराबर।', gap: 0.15 },
  { id: 'ans3', text: 'पर बचे हुए 10 मीटर में तेज़ कौन? सोनू! जवाब है सी— सोनू जीतेगा, पूरे 1 मीटर से।', gap: 0.1,
    wordTimes: [0.04, 0.3, 0.6, 0.9, 1.05, 1.45, 1.6, 1.85, 2.38, 3.12, 3.55, 3.75, 4.27, 4.65, 5.32, 5.7, 5.85, 6.3] },
  { id: 'hold', text: 'ANSWER', silent: true, nosub: true, dur: 1.2, gap: 0.05 },
  { id: 'outro', text: 'ऐसी ही दिमाग घुमा देने वाली पहेलियों के लिए फ़ॉलो करो… और अगली बार, अपना नाम यहाँ देखो!', gap: 0.3 },
];
const K = prepLines(LINES);

// ---------------------------------------------------------------- the world (z = 1 is the wide shot: world = screen)
const PXM = 6.0, Y0 = 250, ym = m => Y0 + m * PXM;     // a track mark (metres) → world y
const LANE_S = 238, LANE_M = 302;                       // lane centres: Sonu left, Monu right
const TX0 = 206, TX1 = 334, KH = 40;                    // the track edges; a kid's height
const WIDE = { x: 270, y: 410, z: 1 };   // the wide shot sits a little high, so the start line clears the top tag
const mixCam = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), k)) });
const hopCam = (a, b, k, zmid) => { const m = mixCam(a, b, k), base = Math.sqrt(a.z * b.z); return { ...m, z: m.z * Math.pow(zmid / base, Math.sin(Math.PI * k)) }; };
const toS = (cm, x, y) => [(x - cm.x) * cm.z + W / 2, (y - cm.y) * cm.z + H / 2];
const trkAt = (s, m) => ({ x: 270, y: (ym(s) + ym(m)) / 2 - KH * 0.55, z: clamp(300 / (Math.abs(ym(s) - ym(m)) + 64), 1.8, 4.0) });
// a sprint: accelerate for the first 12 %, then a steady speed (u, result 0..1)
const accel = u => { const u0 = 0.12; u = clamp(u); return (u < u0 ? u * u / (2 * u0) : u - u0 / 2) / (1 - u0 / 2); };
const pad3 = n => { n = Math.round(n); return n < 0 ? '-' + two(-n) : String(n).padStart(3, '0'); };

// ---------------------------------------------------------------- the two kids (front view: they run towards the camera)
const SKIN = '#e2a97b';
const SONU = { shirt: '#2f7fd8', shorts: '#1f2f5a', hair: '#24180f', style: 'spiky', bib: 'S', shoe: '#f6f6f6' };
const MONU = { shirt: '#f08a2c', shorts: '#4b2a1a', hair: '#3a2416', style: 'round', bib: 'M', shoe: '#e53935' };
// o: run (cycle phase, rad) | null, amt (0..1), pose 'stand' | 'hips' | 'cheer' | 'point' | 'crouch' | 'slump', expr, t
function kid(c, x, y, s, KD, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const ph = o.run ?? 0, ra = o.run != null ? (o.amt ?? 1) : 0, t = o.t || 0, pose = o.pose || 'stand', cr = pose === 'crouch' ? 1 : 0;
  const bob = -Math.abs(Math.sin(ph)) * 5 * ra + cr * 13 + (pose === 'cheer' ? -Math.abs(Math.sin(t * 8)) * 7 : 0) + (pose === 'slump' ? 4 : 0);
  const lw = 2.6, sk = S(SKIN, 0.25);
  ell(c, 0, 0, 25, 6); c.fillStyle = 'rgba(20,10,0,0.28)'; c.fill();
  // legs (the foot coming towards us lifts and grows)
  for (const sd of [-1, 1]) {
    const lift = ra * Math.max(0, Math.sin(ph) * sd) * 15;
    const hip = [sd * 8, -30 + bob], foot = [sd * (9 + cr * 9), -lift];
    const knee = [lerp(hip[0], foot[0], 0.5) + sd * (cr * 11 + lift * 0.15), lerp(hip[1], foot[1], 0.5) - cr * 3];
    cel(c, () => capsule(c, hip, knee, 9.5, 8.5), SKIN, sk, [-1, 1], lw);
    cel(c, () => capsule(c, knee, foot, 8.5, 7.5), SKIN, sk, [-1, 1], lw);
    const z = 1 + lift / 45;
    cel(c, () => ell(c, foot[0] + sd * 1.5, foot[1] - 1, 8.5 * z, 5 * z), KD.shoe, S(KD.shoe, 0.3), [0, 1.5], lw);
  }
  // shorts, jersey + bib
  cel(c, () => rr(c, -15, -41 + bob, 30, 14, 4), KD.shorts, S(KD.shorts, 0.3), [-2, 1], lw);
  cel(c, () => rr(c, -17, -65 + bob, 34, 31, 8), KD.shirt, S(KD.shirt, 0.28), [-3, 1], lw);
  rr(c, -8, -59 + bob, 16, 14, 2.5); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = 'rgba(0,0,0,0.35)'; c.stroke();
  c.font = `900 11px ${EN}`; c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(KD.bib, 0, -51.5 + bob);
  // arms
  const shY = -60 + bob;
  for (const sd of [-1, 1]) {
    const sh = [sd * 15, shY], sw = ra * Math.sin(ph) * sd;
    let el, hd;
    if (pose === 'cheer') { el = [sd * 25, shY - 15]; hd = [sd * 27, shY - 33]; }
    else if (pose === 'hips') { el = [sd * 29, shY + 11]; hd = [sd * 17, shY + 23]; }
    else if (pose === 'point' && sd === -1) { el = [-29, shY - 6]; hd = [-44, shY - 12]; }
    else if (pose === 'crouch') { el = [sd * 21, shY + 17]; hd = [sd * 17, -4]; }
    else if (pose === 'slump') { el = [sd * 18, shY + 15]; hd = [sd * 17, shY + 31]; }
    else if (ra > 0) { el = [sd * 23, shY + 12 - sw * 6]; hd = [sd * (20 - sw * 4), shY + 23 - sw * 17]; }
    else { el = [sd * 21, shY + 13]; hd = [sd * 22, shY + 27]; }
    cel(c, () => capsule(c, sh, el, 8.5, 7.5), SKIN, sk, [-1, 1], lw);
    cel(c, () => capsule(c, el, hd, 7.5, 7), SKIN, sk, [-1, 1], lw);
    cel(c, () => circ(c, hd[0], hd[1], 5.3), SKIN, sk, [-1, 1], lw);
    cel(c, () => capsule(c, sh, lerp2(sh, el, 0.55), 11, 10), KD.shirt, S(KD.shirt, 0.28), [-1, 1], lw);   // the sleeve
  }
  // head
  const hy = -86 + bob + cr * 4;
  for (const sd of [-1, 1]) cel(c, () => circ(c, sd * 24, hy + 2, 5.5), SKIN, sk, [-1, 1], lw);
  cel(c, () => circ(c, 0, hy, 24), SKIN, S(SKIN, 0.2), [-3, 2], lw);
  hair(c, KD, hy, lw);
  face(c, hy, o.expr || 'neutral', t, KD === MONU ? 1.7 : 0);
  c.restore();
}
const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
function hair(c, KD, hy, lw) {
  if (KD.style === 'spiky') {
    const P = [[-25, 3], [-27, -9], [-32, -15], [-21, -18], [-24, -29], [-11, -24], [-7, -35], [2, -26], [11, -35], [13, -24], [25, -29], [21, -17], [31, -13], [25, -4], [25, 3],
      [18, -8], [8, -12], [-3, -9], [-13, -12], [-21, -5]];
    cel(c, () => poly(c, P.map(([x, y]) => [x, hy + y])), KD.hair, S(KD.hair, 0.3), [-2, 2], lw);
  } else {
    cel(c, () => { c.beginPath(); c.moveTo(-25, hy + 3); c.bezierCurveTo(-31, hy - 32, 31, hy - 32, 25, hy + 3); c.quadraticCurveTo(21, hy - 10, 11, hy - 9);
      c.quadraticCurveTo(1, hy - 15, -8, hy - 8); c.quadraticCurveTo(-18, hy - 13, -25, hy + 3); c.closePath(); }, KD.hair, S(KD.hair, 0.3), [-2, 2], lw);
    c.strokeStyle = KD.hair; c.lineWidth = 3.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(2, hy - 23); c.quadraticCurveTo(6, hy - 35, 13, hy - 30); c.stroke();
  }
}
// expressions: brow (+ worried, − angry), eye size, mouth
const EXP = {
  neutral: { br: 0, eye: 1, m: 'smile' }, smug: { br: -0.15, eye: 0.78, m: 'smirk' }, happy: { br: 0.25, eye: 'arc', m: 'grin' },
  nervous: { br: 0.45, eye: 1, m: 'wavy', sweat: true }, shock: { br: 0.5, eye: 1.3, m: 'o', pupil: 0.6 }, sad: { br: 0.5, eye: 0.85, m: 'frown' },
  grit: { br: -0.45, eye: 0.85, m: 'teeth' }, angry: { br: -0.6, eye: 1, m: 'shout' }, think: { br: 0.3, eye: 1, m: 'side', look: [0.6, -0.7] },
};
function face(c, hy, ex, t, seed) {
  const E = EXP[ex] || EXP.neutral, ink = '#1f1a2b', blink = E.eye !== 'arc' && ((t + seed) % 3.4) < 0.11;
  c.lineCap = 'round'; c.lineJoin = 'round';
  // blush
  for (const sd of [-1, 1]) { circ(c, sd * 14, hy + 8, 4.5); c.fillStyle = 'rgba(240,110,110,0.35)'; c.fill(); }
  // eyes
  for (const sd of [-1, 1]) {
    const ex0 = sd * 9, ey = hy + 1;
    if (E.eye === 'arc') { c.strokeStyle = ink; c.lineWidth = 2.6; c.beginPath(); c.arc(ex0, ey + 2, 5, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); continue; }
    if (blink) { c.strokeStyle = ink; c.lineWidth = 2.4; c.beginPath(); c.moveTo(ex0 - 5, ey); c.lineTo(ex0 + 5, ey); c.stroke(); continue; }
    const e = E.eye; ell(c, ex0, ey, 5.2 * e, 6.4 * e); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = ink; c.stroke();
    const lk = E.look || [0, 0.1]; circ(c, ex0 + lk[0] * 2, ey + lk[1] * 2, 3.1 * (E.pupil || 1)); c.fillStyle = ink; c.fill();
    circ(c, ex0 + lk[0] * 2 - 1, ey + lk[1] * 2 - 1.2, 1); c.fillStyle = '#ffffff'; c.fill();
  }
  // brows
  c.strokeStyle = ink; c.lineWidth = 2.6;
  for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 4, hy - 10 - E.br * 5); c.lineTo(sd * 14, hy - 10 + E.br * 2.5); c.stroke(); }
  // mouth
  const my = hy + 12; c.lineWidth = 2.2;
  if (E.m === 'smile') { c.beginPath(); c.arc(0, my - 3, 5.5, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke(); }
  else if (E.m === 'smirk') { c.beginPath(); c.moveTo(-5, my + 1); c.quadraticCurveTo(2, my + 3, 8, my - 3); c.stroke(); }
  else if (E.m === 'grin') { c.beginPath(); c.moveTo(-9, my - 3); c.quadraticCurveTo(0, my + 12, 9, my - 3); c.closePath(); c.fillStyle = '#7a2424'; c.fill();
    c.save(); c.clip(); ell(c, 0, my + 6, 5, 3.5); c.fillStyle = '#f08a8a'; c.fill(); c.fillStyle = '#ffffff'; c.fillRect(-9, my - 4, 18, 3); c.restore(); c.stroke(); }
  else if (E.m === 'wavy') { c.beginPath(); c.moveTo(-6, my); for (let i = 1; i <= 4; i++) c.lineTo(-6 + i * 3, my + (i % 2 ? -2 : 1)); c.stroke(); }
  else if (E.m === 'o') { ell(c, 0, my + 1, 4, 5.5); c.fillStyle = '#5a1a1a'; c.fill(); c.stroke(); }
  else if (E.m === 'frown') { c.beginPath(); c.arc(0, my + 5, 5.5, 1.2 * Math.PI, 1.8 * Math.PI); c.stroke(); }
  else if (E.m === 'teeth') { rr(c, -8, my - 3, 16, 7, 3); c.fillStyle = '#ffffff'; c.fill(); c.stroke(); c.beginPath(); c.moveTo(-8, my + 0.5); c.lineTo(8, my + 0.5); c.lineWidth = 1.2; c.stroke(); }
  else if (E.m === 'shout') { ell(c, 0, my + 1, 6.5, 6); c.fillStyle = '#7a2424'; c.fill(); c.stroke(); c.fillStyle = '#ffffff'; c.fillRect(-4.5, my - 4, 9, 2.5); }
  else if (E.m === 'side') { c.beginPath(); c.moveTo(-2, my + 1); c.lineTo(7, my - 1); c.stroke(); }
  if (E.sweat) { c.save(); c.translate(23, hy - 15); c.beginPath(); c.moveTo(0, -6); c.quadraticCurveTo(5, 2, 0, 5); c.quadraticCurveTo(-5, 2, 0, -6); c.fillStyle = '#8fd3ff'; c.fill(); c.lineWidth = 1.4; c.strokeStyle = ink; c.stroke(); c.restore(); }
}

// ---------------------------------------------------------------- the timeline (from the voice)
function times(L) {
  const A = id => L.a(id), B = id => L.b(id), Wd = (id, w, f) => W_(L, id, w, (B(id) - A(id)) * f);
  const T = { A, B, Wd };
  T.nameS = Wd('hero', 'सोनू', 0.12); T.nameM = Wd('hero', 'मोनू', 0.72);
  T.ts1 = A('race1') + 0.45; T.tf1 = A('win1') + 0.05;
  T.mon90 = Wd('win1', 'मोनू', 0.55) - 0.05;
  T.back0 = A('act2') - 0.05; T.back1 = A('act2') + 0.95;
  T.walk0 = Wd('act2', 'पीछे', 0.78) - 0.35; T.walk1 = T.walk0 + 0.9; T.crouch = B('act2') - 0.1;
  T.kaun = Wd('q', 'कौन', 0.7) - 0.05;
  const ow = L.words('opts'); T.o = [0, 2, 4, 6].map((i, j) => A('opts') + (ow[i] ? ow[i].t : (B('opts') - A('opts')) * j * 0.22) - 0.06);
  T.td = Wd('twist', 'ट्विस्ट', 0.4) - 0.3; T.miss = Wd('twist', 'ज़्यादातर', 0.62) - 0.1;
  T.naam = Wd('cmt2', 'नाम', 0.45) - 0.1;
  T.ts2 = A('ans1') + 0.3; T.same = Wd('ans1', 'मोनू', 0.6) - 0.1;
  T.tl2 = Wd('ans2', 'वहीं', 0.72) - 0.1;
  T.tf3 = Wd('ans3', 'सोनू', 0.4) + 0.05; T.tr3 = T.tf3 - 0.95; T.jw = Wd('ans3', 'जवाब', 0.55) - 0.05; T.rel = T.jw + 0.1;
  T.fol = Wd('outro', 'फ़ॉलो', 0.42) - 0.1; T.nm = Wd('outro', 'नाम', 0.85) - 0.15;
  return T;
}
// where the kids are, how they move and look at time t
function state(t, T) {
  const { B } = T, PH = 21;
  const o = { s: 0, m: 0, rS: null, rM: null, aS: 1, aM: 1, pS: 'stand', pM: 'stand', eS: 'smug', eM: 'nervous', hS: 0, hM: 0 };
  if (t < T.ts1) {
    if (t >= T.nameS) o.pS = 'hips';
    if (t >= B('listen') - 0.05) { o.pS = o.pM = 'crouch'; o.eS = o.eM = 'grit'; }
  } else if (t < T.tf1) {
    const d = 100 * accel(seg(t, T.ts1, T.tf1)); o.s = o.hS = d; o.m = o.hM = 0.9 * d;
    o.rS = (t - T.ts1) * PH; o.rM = o.rS + 1.3; o.eS = o.eM = 'grit';
  } else if (t < T.back0) {
    o.s = o.hS = 100; o.m = o.hM = 90;
    if (t < T.tf1 + 0.45) { o.rS = (T.tf1 - T.ts1) * PH; o.rM = o.rS + 1.3; o.eS = 'grit'; o.eM = 'grit'; }   // the freeze frame
    else { o.pS = 'cheer'; o.eS = 'happy'; o.eM = 'shock'; }
  } else if (t < T.back1) {   // both jog back to the start while the camera flies up the track
    const k = ease.inOut(seg(t, T.back0, T.back1)); o.s = lerp(100, 0, k); o.m = lerp(90, 0, k);
    o.rS = t * PH * 0.8; o.rM = o.rS + 1.3; o.aS = o.aM = 0.7; o.eS = 'neutral'; o.eM = 'angry';
  } else if (t < T.ts2) {
    o.s = lerp(0, -10, ease.inOut(seg(t, T.walk0, T.walk1)));
    if (t >= T.walk0 && t < T.walk1) { o.rS = t * PH * 0.55; o.aS = 0.45; }
    o.pM = t < T.walk0 + 0.3 ? 'point' : 'stand'; o.eM = t < T.walk0 + 0.3 ? 'angry' : 'grit';
    o.pS = t < T.walk0 ? 'stand' : 'hips'; o.eS = t < T.walk0 ? 'think' : 'smug';
    if (t >= T.crouch) { o.pS = o.pM = 'crouch'; o.eS = o.eM = 'grit'; o.rS = null; }
  } else if (t < T.tl2) {   // the replay of race 2 (slow motion)
    const d = 100 * accel(seg(t, T.ts2, T.tl2)); o.s = -10 + d; o.m = 0.9 * d; o.hS = d; o.hM = 0.9 * d;
    o.rS = (t - T.ts2) * PH * 0.75; o.rM = o.rS + 1.3; o.eS = o.eM = 'grit';
  } else if (t < T.tr3) {   // frozen: both at the 90 m mark
    o.s = o.m = 90; o.hS = 100; o.hM = 90; o.rS = (T.tl2 - T.ts2) * PH * 0.75; o.rM = o.rS + 1.3; o.eS = 'grit'; o.eM = 'shock';
  } else if (t < T.tf3) {   // the last 10 m
    const u = seg(t, T.tr3, T.tf3); o.s = 90 + 10 * u; o.m = 90 + 9 * u; o.hS = 100 + 10 * u; o.hM = 90 + 9 * u;
    o.rS = (T.tl2 - T.ts2) * PH * 0.75 + (t - T.tr3) * PH; o.rM = o.rS + 1.3; o.eS = o.eM = 'grit';
  } else {
    o.hS = 110; o.hM = 99;
    if (t < T.rel) { o.s = 100; o.m = 99; o.rS = (T.tl2 - T.ts2) * PH * 0.75 + (T.tf3 - T.tr3) * PH; o.rM = o.rS + 1.3; o.eS = 'grit'; o.eM = 'shock'; }
    else { const k = ease.out(seg(t, T.rel, T.rel + 0.6)); o.s = 100 + 2.5 * k; o.m = 99 + 1.5 * k; o.pS = 'cheer'; o.eS = 'happy'; o.pM = 'slump'; o.eM = 'sad'; }
  }
  return o;
}
function camAt(t, T, st) {
  const { A } = T, k = (a, b) => ease.inOut(seg(t, a, b));
  const START = { x: 270, y: ym(0) - 30, z: 4.2 }, REM = { x: 270, y: ym(-5) - 26, z: 3.0 }, DIVE = { x: 270, y: ym(-5) - 45, z: 3.5 }, FIN = { x: 270, y: ym(100) - 62, z: 3.6 };
  let cm;
  if (t < A('hero') - 0.15) cm = WIDE;
  else if (t < T.ts1) cm = mixCam(WIDE, START, k(A('hero') - 0.15, A('hero') + 0.6));
  else if (t < T.back0) cm = mixCam(START, trkAt(st.s, st.m), k(T.ts1, T.ts1 + 0.6));
  else if (t < A('q') - 0.1) cm = hopCam(trkAt(100, 90), REM, k(T.back0, T.back1), 1.0);
  else if (t < T.td) cm = mixCam(REM, WIDE, k(A('q') - 0.1, A('q') + 0.7));
  else if (t < A('cmt') - 0.1) cm = mixCam(WIDE, DIVE, k(T.td, T.td + 0.5));
  else if (t < A('ans1') - 0.15) cm = mixCam(DIVE, WIDE, k(A('cmt') - 0.1, A('cmt') + 0.6));
  else { const tr = t < T.tf3 ? trkAt(st.s, st.m) : mixCam(trkAt(st.s, st.m), FIN, k(T.tf3 + 0.1, T.tf3 + 0.7));   // after the finish: kids lower, room for the answer
    cm = t < A('outro') - 0.1 ? mixCam(WIDE, tr, k(A('ans1') - 0.15, A('ans1') + 0.45)) : mixCam(tr, WIDE, k(A('outro') - 0.1, A('outro') + 1.1)); }
  return { ...cm, z: cm.z * (1 + 0.012 * Math.sin(t * 0.9)) };   // the camera breathes a little
}

// ---------------------------------------------------------------- the set: a school sports ground
function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,0.92)'; for (const [dx, dy, r] of [[-14, 2, 10], [0, -4, 13], [15, 2, 9], [5, 5, 10]]) { circ(c, x + dx * s, y + dy * s, r * s); c.fill(); } }
function tree(c, x, y, s) {
  cel(c, () => rr(c, x - 3 * s, y - 16 * s, 6 * s, 16 * s, 2), '#7a4a2b', '#5a321c', [1, 0], 1.6);
  cel(c, () => { c.beginPath(); circ(c, x - 9 * s, y - 22 * s, 11 * s); circ(c, x + 9 * s, y - 22 * s, 11 * s); circ(c, x, y - 33 * s, 13 * s); }, '#4fa84e', '#35803c', [3, 3], 1.6);
}
function building(c) {
  cel(c, () => rr(c, 128, 38, 284, 64, 3), '#f2dfb5', '#d9c193', [4, 2], 2);
  cel(c, () => poly(c, [[116, 42], [270, 6], [424, 42]]), '#c4513b', '#9e3c2b', [3, 3], 2);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) { const x = 144 + i * 38 + (i > 2 ? 14 : 0) - (i > 3 ? 14 : 0); if (i === 3 && r === 1) continue;
    rr(c, x, 50 + r * 24, 22, 14, 2); c.fillStyle = '#6fb0e0'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#3a2a20'; c.stroke(); }
  cel(c, () => rr(c, 256, 76, 28, 26, 2), '#8a5530', '#6a3c20', [1, 0], 1.6);
  rr(c, 220, 16, 100, 18, 3); c.fillStyle = '#d32f2f'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#5a1414'; c.stroke();
  c.font = `900 10px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SPORTS DAY', 270, 25.5);
}
function bunting(c, x0, x1, y, t) {
  c.strokeStyle = '#3a2a20'; c.lineWidth = 1; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo((x0 + x1) / 2, y + 14, x1, y); c.stroke();
  const n = Math.round((x1 - x0) / 14);
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = lerp(x0, x1, u), yy = y + 4 * 14 * u * (1 - u), sw = Math.sin(t * 3 + i) * 1.2;
    c.fillStyle = CROWD_COLS[i % 6]; poly(c, [[x - 5, yy], [x + 5, yy], [x + sw, yy + 10]]); c.fill(); }
}
function board(c, x, y, txt, k, o = {}) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s);
  c.font = `900 8px ${EN}`; const w = Math.max(18, c.measureText(txt).width + 8);
  if (o.glow) glow(c, 0, 0, 22, GOLD, 0.6 * o.glow);
  rr(c, -w / 2, -6.5, w, 13, 2.5); c.fillStyle = o.bg || '#f7efd8'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#3a2a20'; c.stroke();
  c.fillStyle = o.fg || NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 0.5); c.restore();
}
function lamp(c, x, y) {
  c.fillStyle = '#6b7280'; c.fillRect(x - 2, y - 150, 4, 150); c.strokeStyle = '#3a3f4a'; c.lineWidth = 1; c.strokeRect(x - 2, y - 150, 4, 150);
  rr(c, x - 14, y - 162, 28, 12, 2); c.fillStyle = '#4b5563'; c.fill(); c.stroke();
  for (let i = 0; i < 4; i++) { circ(c, x - 9 + i * 6, y - 156, 2.2); c.fillStyle = '#fff6d0'; c.fill(); }
}
function ribbon(c, t, broken) {
  const y = ym(100) - 22, xa = TX0 - 6, xb = TX1 + 6;
  c.lineWidth = 2.4; c.strokeStyle = '#e53935'; c.lineCap = 'round';
  if (!broken) { c.beginPath(); c.moveTo(xa, y); c.quadraticCurveTo(270, y + 5, xb, y); c.stroke(); return; }
  for (const [x0, d] of [[xa, 1], [xb, -1]]) { const fl = Math.sin(t * 7 + d) * 3; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo(x0 + d * 30, y + 6, x0 + d * 44, y + 22 + fl); c.stroke(); }
}
// the whole ground, in world coordinates. cm = the camera (for culling); st = the kids
function world(c, t, cm, T, st) {
  const { A } = T, x0 = cm.x - W / 2 / cm.z - 20, x1 = cm.x + W / 2 / cm.z + 20, y0 = cm.y - H / 2 / cm.z - 20, y1 = cm.y + H / 2 / cm.z + 20;
  // sky, clouds, the school
  if (y0 < 110) {
    c.fillStyle = lin(c, 0, -300, 0, 104, [[0, '#59b4f0'], [1, '#cdeeff']]); c.fillRect(x0, y0, x1 - x0, 110 - y0);
    [[60, 24, 1], [420, 14, 0.8], [520, 40, 0.9], [-40, 50, 0.7]].forEach(([x, y, s], i) => cloud(c, ((x + t * (4 + i)) % 700) - 80, y, s));
    tree(c, 70, 100, 1.4); tree(c, 470, 100, 1.5); tree(c, 20, 102, 1.1); tree(c, 520, 102, 1.2);
    building(c);
  }
  // grass with mowing stripes, the boundary wall
  c.fillStyle = '#63b34f'; c.fillRect(x0, Math.max(y0, 100), x1 - x0, y1 - Math.max(y0, 100));
  c.fillStyle = 'rgba(255,255,255,0.07)'; for (let y = 110; y < 1000; y += 60) if (y + 30 > y0 && y < y1) c.fillRect(x0, y, x1 - x0, 30);
  if (y0 < 116) { c.fillStyle = '#b5523a'; c.fillRect(x0, 100, x1 - x0, 10); c.fillStyle = 'rgba(0,0,0,0.18)'; for (let x = Math.floor(x0 / 16) * 16; x < x1; x += 16) c.fillRect(x, 100, 1, 10); c.fillRect(x0, 105, x1 - x0, 1); }
  // trees down both sides
  for (let i = 0; i < 9; i++) { const y = 170 + i * 92, r = rng(i * 5 + 2); for (const x of [26 + r() * 14, 514 - r() * 14]) if (y > y0 - 40 && y - 50 < y1) tree(c, x, y, 1 + r() * 0.2); }
  // the floodlights (they light up at night)
  lamp(c, 92, 600); lamp(c, 448, 600);
  // the track
  c.fillStyle = '#c75b3f'; c.fillRect(TX0, 140, TX1 - TX0, 840);
  c.fillStyle = 'rgba(0,0,0,0.06)'; for (let y = 150; y < 980; y += 24) if (y > y0 && y < y1) c.fillRect(TX0, y, TX1 - TX0, 10);
  c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 1.4; for (const x of [TX0 + 3, 270, TX1 - 3]) { c.beginPath(); c.moveTo(x, 140); c.lineTo(x, 980); c.stroke(); }
  // the distance marks: a line across, a number painted between the lanes, a board on the side (they pop in during f1)
  const f1a = A('f1') + 0.1, f1b = T.B('f1');
  const lvl = seg(t, T.tl2 - 0.05, T.tl2 + 0.2) * (1 - seg(t, T.tr3, T.tr3 + 0.2)), m90 = Math.max(lvl, seg(t, T.mon90, T.mon90 + 0.2) * (1 - seg(t, A('act2'), A('act2') + 0.2)));
  for (let m = 10; m <= 90; m += 10) {
    const k = seg(t, f1a + (m / 100) * (f1b - f1a) * 0.85, f1a + (m / 100) * (f1b - f1a) * 0.85 + 0.25), y = ym(m); if (k <= 0 || y < y0 || y > y1) continue;
    c.save(); c.globalAlpha *= clamp(k * 2); c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(TX0 + 3, y); c.lineTo(TX1 - 3, y); c.stroke();
    c.font = `900 7px ${EN}`; c.fillStyle = m === 90 && m90 > 0 ? GOLD : 'rgba(255,255,255,0.85)'; c.textAlign = 'center'; c.textBaseline = 'top'; c.fillText(String(m), 270, y + 2); c.restore();
    board(c, 190, y, String(m), k, { glow: m === 90 ? m90 : 0 });
  }
  // the start line (and the rematch line 10 m behind it)
  c.fillStyle = '#ffffff'; c.fillRect(TX0 + 2, ym(0) - 1.5, TX1 - TX0 - 4, 3); board(c, 186, ym(0), 'START', 1);
  const k10 = seg(t, T.walk0 - 0.35, T.walk0 + 0.25) * (t < T.back0 ? 0 : 1);
  if (k10 > 0) { c.fillStyle = '#ffffff'; c.fillRect(TX0 + 2, ym(-10) - 1.5, (TX1 - TX0 - 4) * k10, 3); board(c, 188, ym(-10), '-10 M', seg(t, T.walk0, T.walk0 + 0.3), { bg: '#d32f2f', fg: '#ffffff' }); }
  // the finish: a checkered band, two posts, the FINISH board
  const yf = ym(100);
  for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? '#1a1a1a' : '#ffffff'; c.fillRect(TX0 + 2 + i * 7.875, yf - 4 + j * 4, 7.875, 4); }
  for (const x of [TX0 - 8, TX1 + 4]) cel(c, () => rr(c, x, yf - 30, 4, 30, 1), '#e8e8e8', '#b0b0b0', [1, 0], 1.2);
  board(c, 186, yf, 'FINISH', 1, { bg: '#d32f2f', fg: '#ffffff' });
  // the last 10 m, lit up on the track during the answer (under the kids)
  const kb = seg(t, A('ans3') - 0.1, A('ans3') + 0.3) * (1 - seg(t, T.tf3, T.tf3 + 0.4));
  if (kb > 0) { c.fillStyle = `rgba(247,201,59,${0.32 * kb})`; c.fillRect(TX0, ym(90), TX1 - TX0, ym(100) - ym(90)); c.strokeStyle = `rgba(247,201,59,${0.95 * kb})`; c.lineWidth = 1.2; c.strokeRect(TX0, ym(90), TX1 - TX0, ym(100) - ym(90)); }
  bunting(c, 150, 390, 126, t);
  // the crowd sitting on both sides; they jump during the races
  const cheer = Math.max(seg(t, T.ts1, T.ts1 + 0.3) * (1 - seg(t, T.tf1 + 1.2, T.tf1 + 1.8)), seg(t, T.ts2, T.ts2 + 0.3) * (1 - seg(t, T.ts2 + 1, T.ts2 + 2)), seg(t, T.tf3, T.tf3 + 0.2) * (1 - seg(t, T.tf3 + 2, T.tf3 + 2.6)));
  const people = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 21; j++) {
    const r = rng(i * 97 + j * 13 + 1); if (r() < 0.22) continue;
    const x = [118, 152, 388, 422][i] + (r() - 0.5) * 8, y = 270 + j * 30 + (r() - 0.5) * 10;
    if (y < y0 - 30 || y > y1 + 30 || x < x0 - 30 || x > x1 + 30) continue;
    people.push([x, y - Math.abs(Math.sin(t * 11 + i * 3 + j)) * 5 * cheer, CROWD_COLS[(i * 5 + j) % 6]]);
  }
  for (const [x, y, col] of people) person2(c, x, y - 15, 0.5, col);
  // the kids and the finish ribbon, back to front
  const broken = (t >= T.tf1 && t < T.back1) || t >= T.tf3;
  if (broken) ribbon(c, t, true);
  const ks = [[LANE_S, st.s, SONU, st.rS, st.aS, st.pS, st.eS], [LANE_M, st.m, MONU, st.rM, st.aM, st.pM, st.eM]].sort((a, b) => a[1] - b[1]);
  for (const [x, m, KD, run, amt, pose, expr] of ks) kid(c, x, ym(m), KH / 100, KD, { run, amt, pose, expr, t });
  if (!broken) ribbon(c, t, false);
}

// ---------------------------------------------------------------- screen-space bits
function speedLines(c, t, k) {
  if (k <= 0) return; c.save(); c.strokeStyle = `rgba(255,255,255,${0.4 * k})`; c.lineCap = 'round';
  for (let i = 0; i < 18; i++) { const r = rng(i * 13 + 3), x = r() < 0.5 ? 12 + r() * 120 : 408 + r() * 120, len = 50 + r() * 90, sp = 1300 * (0.6 + r() * 0.7);
    const y = H + 100 - ((r() * (H + 200) + t * sp) % (H + 200)); c.lineWidth = 1.5 + r() * 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + len); c.stroke(); }
  c.restore();
}
function flash(c, t, at, a = 0.5) { if (t < at || t > at + 0.3) return; c.fillStyle = `rgba(255,255,255,${a * (1 - (t - at) / 0.3)})`; c.fillRect(0, 0, W, H); }
function dashLine(c, xa, xb, y, col, k) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); c.setLineDash([9, 7]); c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(xa, y); c.lineTo(lerp(xa, xb, ease.out(clamp(k))), y); c.stroke(); c.restore(); }
function bracket(c, x, ya, yb, col, k) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); c.strokeStyle = col; c.lineWidth = 4; c.lineCap = 'round'; c.lineJoin = 'round';
  const yy = lerp(ya, yb, ease.out(clamp(k))); c.beginPath(); c.moveTo(x - 12, ya); c.lineTo(x, ya); c.lineTo(x, yy); c.lineTo(x - 12, yy); c.stroke(); c.restore();
}
function qMarks(c, t, hx, hy, k, size) {
  if (k <= 0) return; [[-0.9, 0.1], [0.1, -0.7], [1.0, 0.0]].forEach(([dx, dy], i) => { const p = seg(k, i * 0.2, i * 0.2 + 0.4); if (p <= 0) return;
    c.save(); c.translate(hx + dx * size * 1.1, hy + dy * size + Math.sin(t * 3 + i) * 3); const s = ease.back(clamp(p)); c.scale(s, s); tag(c, 0, 0, '?', 1, { kind: 'white', size }); c.restore(); });
}
function heart(c, x, y, s, k, t) {
  if (k <= 0) return; c.save(); c.translate(x, y); const sc = s * ease.back(clamp(k)) * (1 + 0.07 * Math.sin(t * 7)); c.scale(sc, sc);
  c.beginPath(); c.moveTo(0, 10); c.bezierCurveTo(-26, -6, -14, -26, 0, -12); c.bezierCurveTo(14, -26, 26, -6, 0, 10); c.closePath();
  c.fillStyle = '#ff4d5e'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#7a1420'; c.stroke(); c.restore();
}
// evening (the question onwards) and night (the outro): a multiply tint, then stars and the floodlights glowing
function grade(c, t, T, cm) {
  const { A } = T, eve = seg(t, A('opts'), A('cmt')) * (1 - seg(t, A('outro') - 0.2, A('outro') + 0.6)), night = seg(t, A('outro') - 0.2, A('outro') + 0.7);
  if (eve <= 0 && night <= 0) return;
  c.save(); c.globalCompositeOperation = 'multiply';
  if (eve > 0) { c.fillStyle = `rgba(255,186,120,${0.32 * eve})`; c.fillRect(0, 0, W, H); }
  if (night > 0) { c.fillStyle = `rgba(36,52,120,${0.78 * night})`; c.fillRect(0, 0, W, H); }
  c.restore();
  if (night > 0) {
    const sky = toS(cm, 0, 100)[1]; c.save(); c.fillStyle = '#ffffff';
    for (let i = 0; i < 40; i++) { const r = rng(i * 7 + 11), x = r() * W, y = r() * sky; if (y > sky - 4) continue; c.globalAlpha = night * (0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))); circ(c, x, y, 0.8 + r()); c.fill(); }
    c.restore();
    for (const lx of [92, 448]) { const [x, y] = toS(cm, lx, 444); glow(c, x, y, 90 * cm.z, '#fff2c0', 0.8 * night); glow(c, x, y + 120 * cm.z, 160 * cm.z, '#ffe9a8', 0.18 * night); }
  }
  if (eve > 0 && night < 1) glow(c, W - 40, 30, 260, '#ffb060', 0.25 * eve * (1 - night));
}

// ---------------------------------------------------------------- the one scene: the whole reel happens on this ground
function sMain(c, t, L) {
  const T = times(L), { A, B } = T, st = state(t, T), cm = camAt(t, T, st);
  c.save(); c.translate(W / 2, H / 2); c.scale(cm.z, cm.z); c.translate(-cm.x, -cm.y); world(c, t, cm, T, st); c.restore();
  grade(c, t, T, cm);
  speedLines(c, t, Math.max(seg(t, T.ts1 + 0.2, T.ts1 + 0.5) * (1 - seg(t, T.tf1 - 0.05, T.tf1)), 0.6 * seg(t, T.ts2 + 0.3, T.ts2 + 0.6) * (1 - seg(t, T.tl2 - 0.05, T.tl2)),
    seg(t, T.tr3, T.tr3 + 0.15) * (1 - seg(t, T.tf3 - 0.05, T.tf3)), 0.7 * seg(t, T.back0, T.back0 + 0.2) * (1 - seg(t, T.back1 - 0.3, T.back1))));
  flash(c, t, T.tf1); flash(c, t, T.tl2); flash(c, t, T.tf3); flash(c, t, A('listen') - 0.05, 0.3);
  const K_ = (a, b) => seg(t, a - 0.05, a + 0.22) * (1 - seg(t, b - 0.22, b - 0.06));   // in at a, gone just before b (no overlap with the next tag)
  const head = (lane, m) => toS(cm, lane, ym(m) - KH - 4);
  // the HUD: metres run by each kid
  const show = seg(t, A('listen') - 0.1, A('listen') + 0.25) * (1 - seg(t, A('q') - 0.25, A('q') - 0.05)) + seg(t, A('ans1') - 0.2, A('ans1') + 0.1) * (1 - seg(t, A('outro') - 0.25, A('outro') - 0.05));
  flipC(c, 150, 205, 'SONU', pad3(Math.floor(st.hS + 1e-6)), show, { col: '#bfe0ff' });
  flipC(c, 390, 205, 'MONU', pad3(Math.floor(st.hM + 1e-6)), show, { col: '#ffd3a6' });
  // open + set-up
  topTag(c, 'DIMAAG KITNA TEZ?', 1 - seg(t, B('open') - 0.2, B('open') - 0.05), { kind: 'tape', size: 30 });
  topTag(c, '100 METER RACE', K_(A('f1'), A('hero')), { size: 28 });
  const nk = (a) => seg(t, a - 0.05, a + 0.2) * (1 - seg(t, A('listen') + 0.1, A('listen') + 0.3));
  { const [x, y] = head(LANE_S, st.s); tag(c, x, y - 22, 'SONU', nk(T.nameS), { kind: 'white', cols: ['#1f63b8'], size: 24 }); }
  { const [x, y] = head(LANE_M, st.m); tag(c, x, y - 22, 'MONU', nk(T.nameM), { kind: 'white', cols: ['#d4621a'], size: 24 }); }
  topTag(c, 'GAUR SE SUNO!', K_(A('listen'), A('race1')), { kind: 'white' });
  topTag(c, 'RACE SHURU!', K_(A('race1'), T.tf1), { kind: 'tape', size: 30 });
  // race 1 result: SONU JEETA, then Monu is 10 m short
  topTag(c, 'SONU JEETA!', K_(T.tf1, T.mon90), { kind: 'green', size: 30 });
  topTag(c, 'MONU: SIRF 90 M', K_(T.mon90, A('act2')), { kind: 'red', size: 28 });
  { const kb = seg(t, T.mon90, T.mon90 + 0.4) * (1 - seg(t, A('act2') - 0.1, A('act2') + 0.05)), [xr] = toS(cm, TX1 + 14, 0), [, ya] = toS(cm, 0, ym(90)), [, yb] = toS(cm, 0, ym(100));
    dashLine(c, toS(cm, LANE_M - 20, 0)[0], xr, ya, '#ff6b5e', kb); bracket(c, xr + 2, ya, yb, '#ff6b5e', kb); tag(c, Math.min(xr + 40, W - 46), (ya + yb) / 2, '-10 M', kb, { kind: 'red', size: 18 }); }
  // the rematch
  topTag(c, 'REMATCH!', K_(A('act2'), T.walk0 - 0.2), { kind: 'tape', size: 32 });
  topTag(c, ['SONU START KAREGA', '10 M PEECHE SE'], K_(T.walk0 - 0.2, A('q')), { size: 22, cols: [NAV, '#c62828'] });
  // the question + the options
  topTag(c, 'SPEED: PEHLE JAISI', K_(A('q'), T.kaun), { size: 26 });
  topTag(c, 'KAUN JEETEGA?', K_(T.kaun, A('twist')), { kind: 'tape', size: 32 });
  const qk = seg(t, T.kaun, T.kaun + 0.6) * (1 - seg(t, T.td, T.td + 0.15)), qs = clamp(9 + 4.5 * cm.z, 13, 26);
  { const [x, y] = head(LANE_S, st.s); qMarks(c, t, x - qs * 0.6, y - qs * 0.4, qk, qs); }
  { const [x, y] = head(LANE_M, st.m); qMarks(c, t, x + qs * 0.6, y - qs * 0.4, qk, qs); }
  const OPT = [['A) BARABARI', 140, 470, 'paper'], ['B) MONU', 400, 470, 'tape'], ['C) SONU', 140, 540, 'paper'], ['D) PATA NAHI', 400, 540, 'tape']];
  OPT.forEach(([txt, x, y, kind], i) => tag(c, x, y, txt, seg(t, T.o[i] - 0.1, T.o[i] + 0.15) * (1 - seg(t, T.td - 0.2, T.td)), { kind, size: 23 }));
  // the twist warning
  topTag(c, 'JALDI MAT KARO!', K_(A('twist'), T.td + 0.15), { kind: 'red', size: 28 });
  redStamp(c, W / 2, 270, 'EK TWIST HAI!', seg(t, T.td + 0.15, T.td + 0.45) * (1 - seg(t, A('cmt') - 0.15, A('cmt'))), { size: 40 });
  tag(c, W / 2, 345, 'LOG AKSAR MISS KARTE HAIN', K_(T.miss, A('cmt')), { kind: 'white', size: 17 });
  // the gate: comment A/B/C/D → first correct answer = your name in the next video → 3·2·1
  const gk = seg(t, A('cmt') - 0.15, A('cmt') + 0.1) * (1 - seg(t, A('ans1') - 0.2, A('ans1')));
  if (gk > 0) { c.fillStyle = `rgba(10,20,40,${0.32 * gk})`; c.fillRect(0, 0, W, H); }
  topTag(c, ['COMMENT KARO:', 'A / B / C / D'], K_(A('cmt'), A('cmt2')), { kind: 'tape', cols: [NAV, '#c62828'], size: 25 });
  bubbles(c, t, A('cmt') + 0.3, 1 - seg(t, A('cmt2') - 0.15, A('cmt2') + 0.05), [[110, 400], [140, 480], [430, 420], [412, 500]]);
  topTag(c, 'PEHLA SAHI JAWAB…', K_(A('cmt2'), T.naam), { size: 26 });
  topTag(c, ['AGLI VIDEO MEIN', 'TUMHARA NAAM!'], K_(T.naam, A('count')), { kind: 'tape', size: 25 });
  trophy(c, W / 2, 470, seg(t, A('cmt2') + 0.1, A('cmt2') + 0.45) * (1 - seg(t, A('count') - 0.1, A('count') + 0.1)));
  { const ca = A('count'), cb = B('count'), step = (cb - ca) / 3, ck = seg(t, ca - 0.05, ca + 0.2) * (1 - seg(t, cb, cb + 0.15));
    topTag(c, 'JAWAB IN…', ck, { kind: 'tape', size: 28 });
    if (ck > 0) { const n = 3 - Math.min(2, Math.floor((t - ca) / step)); flipC(c, W / 2, 222, '', two(n), ck, { chg: (t - ca) % step }); } }
  // the answer: the replay of race 2
  const rp = K_(A('ans1'), T.same);
  if (rp > 0) { c.save(); c.globalAlpha *= clamp(rp); rr(c, W / 2 - 104, 252, 208, 32, 16); c.fillStyle = '#c62828'; c.fill(); c.font = `900 16px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText((Math.floor(t * 2) % 2 ? '● ' : '○ ') + 'REPLAY · SLOW MO', W / 2, 269); c.restore(); }
  topTag(c, ['EK HI TIME MEIN:', 'SONU 100 M = MONU 90 M'], K_(T.same, T.tl2), { kind: 'tape', size: 22 });
  topTag(c, '90 M PE BARABAR!', K_(T.tl2, A('ans3')), { kind: 'green', size: 30 });
  { const kl = seg(t, T.tl2, T.tl2 + 0.4) * (1 - seg(t, T.tr3 - 0.1, T.tr3 + 0.1)), [, y] = toS(cm, 0, ym(90)); dashLine(c, toS(cm, TX0, 0)[0], toS(cm, TX1, 0)[0], y, GOLD, kl); }
  topTag(c, ['BACHE 10 M MEIN', 'TEZ KAUN?'], K_(A('ans3'), T.tf3), { size: 24 });
  { // Sonu breaks the tape 1 m ahead
    const k1 = seg(t, T.tf3, T.tf3 + 0.3) * (1 - seg(t, A('outro') - 0.2, A('outro'))), [, ys] = toS(cm, 0, ym(100)), [, yM] = toS(cm, 0, ym(99));
    dashLine(c, toS(cm, LANE_S - 22, 0)[0], toS(cm, LANE_M + 22, 0)[0], ys, '#7CFC9A', k1 * (t < T.rel ? 1 : 0)); dashLine(c, toS(cm, LANE_M - 22, 0)[0], toS(cm, LANE_M + 22, 0)[0], yM, '#ffffff', k1 * (t < T.rel ? 1 : 0));
    tag(c, W / 2, (ys + yM) / 2 - 2, '+1 M', k1 * (t < T.rel + 0.6 ? 1 : 0), { kind: 'green', size: 18 });
  }
  topTag(c, 'SONU 1 M AAGE!', K_(T.tf3, A('outro')), { kind: 'green', size: 28 });
  tag(c, W / 2, 312, ['ANSWER:', 'C) SONU JEETEGA'], seg(t, T.jw - 0.05, T.jw + 0.25) * (1 - seg(t, A('outro') + 0.4, A('outro') + 0.6)), { kind: 'green', size: 30 });
  confetti(c, t, T.jw);
  // the outro, at night
  topTag(c, 'DIMAAG GHUMA DENE WALI PAHELIYAN', K_(A('outro') + 0.2, B('outro') + 2), { size: 17 });
  tag(c, W / 2, 380, 'FOLLOW @unfiltered.80s', seg(t, T.fol - 0.05, T.fol + 0.2), { kind: 'red', size: 26 });
  heart(c, W / 2, 448, 1.3, seg(t, T.fol + 0.15, T.fol + 0.45), t);
  tag(c, W / 2, 530, ['NEXT WINNER:', 'TUMHARA NAAM?'], seg(t, T.nm - 0.05, T.nm + 0.2), { kind: 'tape', size: 22 });
}
const frame1 = (c, t, L) => sMain(c, 0, L);

// ---------------------------------------------------------------- the reel
const at = (s, id) => s.lines[K[id]].a, bt = (s, id) => s.lines[K[id]].b, TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'ek-mauka-15-race', bg: '#63b34f', cover: 0.3,
  ambience: tl => [{ type: 'crowd', from: 0, to: tl.total, gain: 0.35 }, { type: 'birds', from: 0, to: tl.total, gain: 0.6 }],
  shots: [{ ...shotBase, tail: 1.0, vo: LINES,
    sfx: [
      [0.02, 'pop', { f: 600, gain: 0.3 }],
      [s => at(s, 'f1') + 0.1, 'tick', { n: 9, gap: 0.1, gain: 0.22 }],
      [s => TS(s).nameS, 'pop', { f: 520, gain: 0.25 }], [s => TS(s).nameM, 'pop', { f: 620, gain: 0.25 }],
      [s => at(s, 'listen') - 0.05, 'sparkle', { gain: 0.5 }],
      [s => at(s, 'race1') + 0.05, 'whistle', { n: 2, gain: 0.1 }],
      [s => TS(s).ts1, 'run', { n: 9, gap: 0.24, gain: 0.25 }], [s => TS(s).ts1, 'cheer', { dur: 3.2, gain: 0.1 }],
      [s => TS(s).tf1, 'impact', { gain: 0.45 }], [s => TS(s).tf1 + 0.05, 'chime', { gain: 0.7 }], [s => TS(s).mon90, 'pop', { f: 420, gain: 0.3 }],
      [s => at(s, 'act2') - 0.05, 'whoosh', { dur: 0.9, f: 400, f2: 2600, gain: 0.3 }], [s => TS(s).walk0 - 0.3, 'scribble', { n: 5, gain: 0.08 }], [s => TS(s).walk0, 'steps', { n: 3, gap: 0.3, gain: 0.2 }],
      [s => at(s, 'q') - 0.05, 'whoosh', { dur: 0.6, gain: 0.15 }], [s => TS(s).kaun, 'sparkle', { gain: 0.6 }],
      ...[0, 1, 2, 3].map(i => [s => TS(s).o[i], 'pop', { f: 480 + i * 70, gain: 0.28 }]),
      [s => at(s, 'twist'), 'pop', { f: 380, gain: 0.3 }], [s => TS(s).td, 'whoosh', { dur: 0.5, gain: 0.25 }], [s => TS(s).td + 0.18, 'impact', { gain: 0.55 }], [s => TS(s).td + 0.2, 'paper', { gain: 0.3 }],
      [s => at(s, 'cmt') + 0.2, 'typing', { n: 8, gain: 0.15 }], [s => at(s, 'cmt2') + 0.15, 'chime', { gain: 0.8 }],
      ...[0, 1, 2].map(i => [s => at(s, 'count') + i * (bt(s, 'count') - at(s, 'count')) / 3, 'tick', { n: 1, gain: 0.45 }]),
      [s => at(s, 'ans1') - 0.1, 'whoosh', { dur: 0.6, gain: 0.2 }], [s => TS(s).ts2 - 0.1, 'whistle', { n: 1, gain: 0.08 }], [s => TS(s).ts2, 'run', { n: 18, gap: 0.3, gain: 0.18 }],
      [s => TS(s).tl2, 'impact', { gain: 0.4 }], [s => TS(s).tl2 + 0.05, 'pop', { f: 700, gain: 0.3 }],
      [s => TS(s).tr3, 'run', { n: 4, gap: 0.22, gain: 0.25 }], [s => TS(s).tf3, 'whoosh', { dur: 0.4, gain: 0.25 }], [s => TS(s).tf3, 'cheer', { dur: 2.4, gain: 0.12 }],
      [s => TS(s).jw, 'chime', { gain: 0.9 }], [s => TS(s).jw, 'sparkle', { gain: 0.8 }],
      [s => TS(s).fol, 'notif', { gain: 0.55 }], [s => TS(s).nm, 'pop', { f: 560, gain: 0.25 }],
      [s => bt(s, 'outro') + 0.5, 'whoosh', { dur: 0.5, gain: 0.15 }],
    ],
    draw: makeDraw(K, [['open', sMain]], [], { loop: frame1 }) }],
};
export default story;
export { K, LINES };
