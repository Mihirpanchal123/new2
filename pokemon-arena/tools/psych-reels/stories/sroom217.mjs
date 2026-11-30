// Room 217 (कमरा नंबर 217) — the full-length psychological-horror reel (2–3 min), chalk style (chalk.mjs).
// One continuous board. Voices: the narrator (suspense persona) in two natural takes; the old receptionist (calm at
// the desk, trembling on the phone, smiling at the end); you; and "your own" voice from behind the bathroom door
// (muffled, then darker). Knocks are real sounds with captions. A clue is planted (water under the door) so the
// later "not water... a shadow" pays off. (The earlier 76 s version: stories/sroom217short.mjs.)
import { W, H, clamp, lerp, seg, ease, E, rng } from '../engine.mjs';
import { CH, board, stroke, circlePts, rectPts, fill, stick, text, label, cross, question, sweat, step } from '../chalk.mjs';

const G = 610;   // the floor line
const R = CH.red, BLUE = '#8fb8e6';
const PHONE = { bandpass: [380, 3200], tremolo: [7, 0.35], gain: 1.15 }, MUFFLED = { lowpass: 950, wet: 0.55, gain: 1.3 }, DARK = { lowpass: 1100, rate: 0.88, wet: 0.7, gain: 1.3 };
// the script — id: a name for the line (for the pictures), gap: extra silence after it (pauses before reveals)
const LINES = [
  // the hook
  { id: 'hook', text: 'क्या हो अगर, किसी होटल में चेक-इन करते समय, रिसेप्शनिस्ट आपको सिर्फ़ एक चेतावनी दे…', gap: 0.24 },
  { id: 'warn0', text: 'रात 12 बजे के बाद, बाथरूम का दरवाज़ा मत खोलना।', voice: 'old1', gap: 0.72 },
  // arrival
  { id: 'arrive', text: 'आप एक लंबी यात्रा के बाद, रात क़रीब 11 बजे, एक पुराने होटल में पहुँचते हैं।' },
  { id: 'normal', text: 'होटल बाहर से काफ़ी सामान्य दिखता था।' },
  { id: 'silence', text: 'लेकिन अंदर, एक अजीब सी ख़ामोशी थी।', gap: 0.32 },
  { id: 'oldman', text: 'रिसेप्शन पर, सिर्फ़ एक बूढ़ा आदमी बैठा था।' },
  { id: 'ask', text: 'आपने कमरा माँगा।' },
  { id: 'keydown', text: 'उसने बिना कुछ पूछे, एक चाबी आपके सामने रख दी।' },
  { id: 'written', text: 'उस पर लिखा था… 217।', gap: 0.32 },
  { id: 'leave', text: 'आपने चाबी उठाई, और जाने लगे।' },
  { id: 'called', text: 'तभी रिसेप्शनिस्ट ने आपको आवाज़ दी।', gap: 0.16 },
  { id: 'remember', text: 'एक बात याद रखना।', voice: 'old1', gap: 0.24 },
  { id: 'turn', text: 'आप पीछे मुड़े।' },
  { id: 'eyes', text: 'वो आपकी आँखों में देखते हुए बोला…', gap: 0.24 },
  { id: 'warn1', text: 'रात 12 बजे के बाद, बाथरूम का दरवाज़ा मत खोलना।', voice: 'old2', gap: 0.4 },
  { id: 'laugh', text: 'आप हल्का सा हँसे।' },
  { id: 'joke', text: 'आपको लगा, बूढ़ा मज़ाक कर रहा है।', gap: 0.24 },
  // the room
  { id: 'room', text: 'आप कमरे में पहुँचे।' },
  { id: 'big', text: 'कमरा काफ़ी बड़ा था।' },
  { id: 'things', text: 'बिस्तर, अलमारी, खिड़की, और एक छोटा सा बाथरूम।' },
  { id: 'sleep', text: 'आपने दरवाज़ा बंद किया, और सोने की तैयारी करने लगे।', gap: 0.48 },
  // midnight
  { id: 'midnight', text: 'लेकिन ठीक 12:07 पर…', gap: 0.24 },
  { id: 'knock1', text: 'ठक… ठक… ठक…', silent: true, dur: 3.0, times: [0.3, 1.25, 2.2], gap: 0.32 },
  { id: 'knocked', text: 'बाथरूम के अंदर से, दस्तक की आवाज़ आई।' },
  { id: 'water', text: 'दरवाज़े के नीचे से, थोड़ा पानी रिस रहा था।' },
  { id: 'pipe', text: 'आपने सोचा, शायद पाइप में कोई समस्या होगी।' },
  { id: 'ignore', text: 'आपने उस पर ध्यान नहीं दिया।', gap: 0.8 },
  { id: 'again', text: 'कुछ मिनट बाद, फिर आवाज़ आई।' },
  { id: 'louder', text: 'इस बार, ज़्यादा तेज़।', gap: 0.16 },
  { id: 'knock2', text: 'ठक… ठक… ठक…', silent: true, dur: 1.9, times: [0.15, 0.7, 1.25], gap: 0.4 },
  { id: 'name', text: 'फिर अंदर से, किसी ने आपका नाम पुकारा।' },
  { id: 'drop', text: 'आपके हाथ से फ़ोन लगभग गिर गया।' },
  { id: 'askslow', text: 'आपने धीरे से पूछा…', gap: 0.24 },
  { id: 'who', text: 'कौन है?', voice: 'you1', gap: 0.9, fx: { gain: 0.8 } },
  { id: 'yourvoice', text: 'अंदर से, आपकी ही आवाज़ आई।', gap: 0.24 },
  { id: 'itsme', text: 'मैं हूँ। दरवाज़ा खोलो।', voice: 'in1', gap: 0.6, fx: MUFFLED },
  // the call (second half of the narration)
  { id: 'call', text: 'आपने तुरंत रिसेप्शन पर फ़ोन लगाया।', voice: 'nar2' },
  { id: 'shout', text: 'फ़ोन उठाते ही, आप चिल्लाए…', voice: 'nar2', gap: 0.16 },
  { id: 'why', text: 'आपने मुझे चेतावनी क्यों दी थी? बाथरूम में कोई है!', voice: 'you2', gap: 0.4, fx: { gain: 1.2 } },
  { id: 'quiet', text: 'दूसरी तरफ़, कुछ सेकंड तक ख़ामोशी रही।', voice: 'nar2', gap: 1.12 },
  { id: 'tremble', text: 'फिर रिसेप्शनिस्ट ने, काँपती आवाज़ में कहा…', voice: 'nar2', gap: 0.24 },
  { id: 'which', text: 'सर… आप किस कमरे में हैं?', voice: 'old3', gap: 0.4, fx: PHONE },
  { id: 'answer', text: 'आपने जवाब दिया…', voice: 'nar2', gap: 0.16 },
  { id: 'n217', text: '217।', voice: 'you3', gap: 0.72 },
  { id: 'said', text: 'उसने कहा…', voice: 'nar2', gap: 0.4 },
  { id: 'nobath', text: 'सर, कमरा नंबर 217 में बाथरूम है ही नहीं।', voice: 'old4', gap: 1.0, fx: PHONE },
  { id: 'heart', text: 'आपका दिल तेज़ी से धड़कने लगा।', voice: 'nar2' },
  { id: 'lower', text: 'आपने धीरे-धीरे फ़ोन नीचे किया।', voice: 'nar2' },
  { id: 'samedoor', text: 'आपके सामने, वही बाथरूम का दरवाज़ा था।', voice: 'nar2', gap: 0.4 },
  { id: 'notwater', text: 'लेकिन अब उसके नीचे से, पानी नहीं…', voice: 'nar2', gap: 0.48 },
  { id: 'shadow', text: 'किसी की परछाई दिखाई दे रही थी।', voice: 'nar2', gap: 0.72 },
  { id: 'voice2', text: 'अंदर से आवाज़ आई…', voice: 'nar2', gap: 0.32 },
  { id: 'late', text: 'तुमने बहुत देर कर दी।', voice: 'in2', gap: 0.8, fx: DARK },
  { id: 'handle', text: 'तभी, बाथरूम का हैंडल अपने आप घूमने लगा।', voice: 'nar2' },
  { id: 'back', text: 'आप पीछे हटे।', voice: 'nar2', gap: 0.24 },
  { id: 'opens', text: 'दरवाज़ा, धीरे-धीरे खुला।', voice: 'nar2', gap: 0.72 },
  { id: 'nobath2', text: 'लेकिन अंदर, बाथरूम नहीं था।', voice: 'nar2', gap: 0.32 },
  { id: 'reception', text: 'वहाँ, होटल का वही रिसेप्शन था।', voice: 'nar2' },
  { id: 'sameold', text: 'वही बूढ़ा आदमी बैठा था।', voice: 'nar2', gap: 0.24 },
  { id: 'infront', text: 'और उसके सामने…', voice: 'nar2', gap: 0.64 },
  { id: 'you', text: 'आप ख़ुद खड़े थे।', voice: 'nar2', gap: 0.4 },
  { id: 'otheryou', text: 'वो दूसरा आप, चाबी ले रहा था।', voice: 'nar2', gap: 0.72 },
  // the twist
  { id: 'looksup', text: 'अचानक, आपके सामने वाला रिसेप्शनिस्ट ऊपर देखता है… और मुस्कुराकर कहता है…', voice: 'nar2', gap: 0.4 },
  { id: 'next', text: 'अगला मेहमान आ गया।', voice: 'old5', gap: 0.7, fx: { wet: 0.5, gain: 1.15 } },
  { id: 'slam', text: 'दरवाज़ा ज़ोर से बंद हो जाता है।', voice: 'nar2', gap: 1.28 },
  { id: 'morning', text: 'सुबह, होटल के कमरा 217 के बाहर, एक नया मेहमान खड़ा था।', voice: 'nar2' },
  { id: 'gave', text: 'रिसेप्शनिस्ट ने उसे चाबी दी…', voice: 'nar2' },
  { id: 'onewarn', text: 'और सिर्फ़ एक चेतावनी दी…', voice: 'nar2', gap: 0.4 },
  { id: 'warn2', text: 'रात 12 बजे के बाद, बाथरूम का दरवाज़ा मत खोलना।', voice: 'old6', gap: 0.96 },
  { id: 'ask2', text: 'आपको क्या लगता है… 217 में असल में कौन था?', silent: true, dur: 3.6, gap: 0 },
];
const K = {}; LINES.forEach((l, i) => { K[l.id] = i; });
function wordAt(L, word, fb = 0) { if (!L || L.a > 1e8) return fb; const i = (L.words || []).findIndex(o => o.w.replace(/[^ऀ-ॿ\w:]/g, '').includes(word)); return i >= 0 ? L.a + L.words[i].t : L.a + fb; }

// ---------------------------------------------------------------- props
const box = (c, x, y, w, h, t, o = {}) => stroke(c, rectPts(x, y, w, h), t, { w: o.w || 2.8, p: o.p ?? 1, col: o.col, seed: o.seed ?? Math.round(x * 7 + y), alpha: o.alpha });
const line = (c, a, b, t, o = {}) => stroke(c, [a, b], t, { w: o.w || 2.6, p: o.p ?? 1, col: o.col, seed: o.seed ?? Math.round(a[0] + b[1]), alpha: o.alpha });
const ground = (c, t, p = 1) => line(c, [30, G], [510, G], t, { p, seed: 1 });
function suitcase(c, x, y, t, p = 1, a = 1) { box(c, x - 22, y - 34, 44, 34, t, { p, seed: 71, alpha: a }); stroke(c, [[x - 8, y - 34], [x - 8, y - 42], [x + 8, y - 42], [x + 8, y - 34]], t, { p, w: 2.4, seed: 72, alpha: a }); }
function clock(c, x, y, s, lbl, t, col = CH.chalk, a = 1) { box(c, x - s * 1.3, y - s * 0.6, s * 2.6, s * 1.2, t, { seed: 81, col, alpha: a }); text(c, lbl, x, y + 2, s * 0.85, { col, alpha: a }); }
function bed(c, x, y, t, p = 1) { box(c, x, y - 60, 170, 60, t, { p, seed: 91 }); box(c, x, y - 110, 20, 110, t, { p, seed: 92 }); box(c, x + 26, y - 82, 54, 22, t, { p, seed: 93 }); line(c, [x + 10, y], [x + 10, y + 10], t, { p }); line(c, [x + 160, y], [x + 160, y + 10], t, { p }); }
function heart(c, x, y, s, t, k) { if (k <= 0) return; const b = 1 + 0.18 * Math.max(0, Math.sin(t * 14)) * (Math.sin(t * 7) > 0 ? 1 : 0.4); const pts = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * Math.PI * 2, hx = 16 * Math.sin(a) ** 3, hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); pts.push([x + hx * s * b / 16, y + hy * s * b / 16]); } fill(c, pts, R, 0.85 * k); stroke(c, pts, t, { col: R, w: 2, seed: 111, alpha: k }); }
function keyIcon(c, x, y, t, k = 1, s = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); c.translate(x, y); c.scale(s, s); stroke(c, circlePts(0, 0, 16), t, { w: 3, seed: 121 }); stroke(c, circlePts(0, 0, 6), t, { w: 2, seed: 122 }); stroke(c, [[16, 0], [70, 0], [70, 10], [62, 10], [62, 4], [54, 4], [54, 10]], t, { w: 3, seed: 123 }); c.restore(); }
function bubbleWarn(c, t, k, cross0, cross1, seed) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5);
  stroke(c, [...circlePts(240, 300, 105, 58, -0.9, 0.93, 26), [330, 340], [372, 372]], t, { w: 2.6, seed, p: k }); clock(c, 195, 300, 22, '12:00', t); box(c, 270, 266, 38, 66, t, { seed: seed + 1 }); cross(c, 289, 299, 26, t, seg(t, cross0, cross1), R);
  c.restore();
}
// the old receptionist: a stick figure with a beard and a stoop; smile = red eyes
function oldMan(c, x, y, h, t, o = {}) {
  const f = stick(c, { x, y, h, t, p: o.p ?? 1, face: o.face || 'flat', look: o.look ?? 0, seed: o.seed ?? 211, alpha: o.alpha, pose: { tilt: 0.3, ...(o.pose || {}) } });
  const [hx, hy] = f.head, r = f.R;
  if ((o.p ?? 1) > 0.4) for (let i = -2; i <= 2; i++) stroke(c, [[hx + i * r * 0.22, hy + r * 0.85], [hx + i * r * 0.28, hy + r * 1.7 - Math.abs(i) * r * 0.25]], t, { w: 1.6, seed: 241 + i, alpha: o.alpha });   // beard
  if (o.smile) { for (const s of [-1, 1]) { c.beginPath(); c.arc(hx + s * r * 0.36, hy - r * 0.08, Math.max(1.8, r * 0.13), 0, Math.PI * 2); c.fillStyle = R; c.fill(); } stroke(c, [[hx - r * 0.35, hy + r * 0.35], [hx, hy + r * 0.55], [hx + r * 0.35, hy + r * 0.35]], t, { w: 2, col: R, seed: 249 }); }
  return f;
}
function desk(c, x, y, w, h, t, p = 1) { c.save(); c.fillStyle = '#0a0a0c'; c.fillRect(x + 2, y + 2, w - 4, h - 4); c.restore(); box(c, x, y, w, h, t, { p, seed: 201 }); text(c, 'RECEPTION', x + w / 2, y + 48, 18, { alpha: p }); stroke(c, [...circlePts(x + 70, y - 8, 10, 6, Math.PI, 0.5, 8), [x + 60, y - 2], [x + 80, y - 2]], t, { w: 2.2, seed: 202, p }); }
// the reception set (the lobby, and later what is behind the bathroom door)
function receptionSet(c, t, o = {}) {
  const p = o.p ?? 1;
  box(c, 330, 150, 150, 60, t, { p, seed: 203 }); for (let i = 0; i < 5; i++) line(c, [345 + i * 28, 162], [345 + i * 28, 180], t, { w: 1.8, seed: 204 + i, p });
  oldMan(c, 400, 560, 170, t, { p, face: o.face, look: o.look ?? -0.6, smile: o.smile });
  desk(c, 250, 470, 230, 140, t, p);
}
// the bathroom door. shake = a knock jolt; glow = red light under it; water / feet in the gap; handle turning; open + inside
function bathDoor(c, x, t, o = {}) {
  const dx = o.shake ? Math.sin(t * 90) * 3 * o.shake : 0;
  c.save(); c.translate(dx, 0);
  const op = o.open || 0;
  if (op > 0) { // it swings in: behind it, not a bathroom — the reception, in red light
    c.save(); c.beginPath(); c.rect(x + 2, G - 178, 88, 176); c.clip(); c.fillStyle = 'rgba(60,8,8,0.6)'; c.fillRect(x, G - 180, 92, 180);
    if (o.inside) { c.translate(x + 46, G - 4); c.scale(0.235, 0.235); c.translate(-305, -G); o.inside(c); }   // the whole reception fits the doorway
    c.restore();
    const g = c.createRadialGradient(x + 46, G - 90, 4, x + 46, G - 90, 220); g.addColorStop(0, `rgba(232,87,79,${0.28 * op})`); g.addColorStop(1, 'rgba(232,87,79,0)'); c.fillStyle = g; c.fillRect(x - 180, G - 320, 460, 420);
  }
  stroke(c, rectPts(x, G - 180, 92, 180), t, { w: 3.2, p: o.p ?? 1, seed: 131 });
  const fx = x + 92 - op * 92 * 0.82, sk = op * 12;
  if ((o.p ?? 1) > 0.5) {
    stroke(c, [[x, G - 180], [fx, G - 180 - sk], [fx, G + sk * 0.6], [x, G]], t, { w: 3, seed: 132 });
    const kx = lerp(x, fx, 0.85), ky = G - 86; c.beginPath(); c.arc(kx, ky, 3, 0, Math.PI * 2); c.fillStyle = CH.chalk; c.fill();
    if (o.handle != null) stroke(c, [[kx, ky], [kx - Math.cos(o.handle) * 16, ky + Math.sin(o.handle) * 16]], t, { w: 3, seed: 133 });
  }
  if (o.glow > 0) { fill(c, [[x + 4, G - 3], [x + 88, G - 3], [x + 88, G], [x + 4, G]], R, o.glow); const g = c.createRadialGradient(x + 46, G, 2, x + 46, G, 120); g.addColorStop(0, `rgba(232,87,79,${0.25 * o.glow})`); g.addColorStop(1, 'rgba(232,87,79,0)'); c.fillStyle = g; c.fillRect(x - 80, G - 120, 260, 160); }
  if (o.water > 0) { const w = o.water; fill(c, circlePts(x + 46, G + 8, 30 + 70 * w, 6 + 8 * w, 0, 1, 24), BLUE, 0.35); stroke(c, circlePts(x + 46, G + 8, 30 + 70 * w, 6 + 8 * w, 0, 1.02, 24), t, { col: BLUE, w: 1.8, seed: 141 }); }
  if (o.feet > 0) { c.save(); c.globalAlpha *= o.feet; c.fillStyle = '#000'; c.fillRect(x + 22, G - 4, 16, 4); c.fillRect(x + 54, G - 4, 16, 4); c.restore(); }
  c.restore();
}
function hotelOutside(c, t, p, flick) {
  stroke(c, circlePts(440, 140, 26), t, { p, w: 2.4, seed: 151 });
  box(c, 90, 230, 360, 380, t, { p, seed: 152 }); stroke(c, [[70, 232], [270, 150], [470, 232]], t, { p, w: 3, seed: 153 });
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) { const wx = 115 + k * 82, wy = 270 + r * 80; box(c, wx, wy, 44, 50, t, { p, seed: 160 + r * 4 + k, w: 2.2 }); if ((r * 4 + k) % 5 === 2) fill(c, rectPts(wx + 3, wy + 3, 38, 44), '#e8c46a', 0.18 * p); }
  box(c, 235, 520, 70, 90, t, { p, seed: 180 });
  label(c, 'HOTEL', 270, 205, 22, t, { k: p, col: flick ? R : '#7a2a26', seed: 181 });
}
function corridor(c, t, p, doorNo = '217') {
  for (const [a, b] of [[[40, 120], [220, 330]], [[500, 120], [320, 330]], [[40, G + 40], [220, 470]], [[500, G + 40], [320, 470]]]) line(c, a, b, t, { p });
  box(c, 220, 330, 100, 140, t, { p, seed: 301 });
  [[70, 200, 70, 300], [140, 262, 46, 180]].forEach(([x, y, w, h], i) => box(c, x, y, w, h, t, { p, seed: 302 + i })); box(c, 400, 200, 70, 300, t, { p, seed: 304 });
  text(c, doorNo, 435, 250, 26, { col: R, alpha: p });
}
function roomSet(c, t, th = () => 1) {
  bed(c, 40, G, t, th('bed')); box(c, 230, 400, 80, 210, t, { p: th('cup'), seed: 291 }); line(c, [270, 400], [270, 610], t, { p: th('cup'), seed: 292 });
  box(c, 60, 200, 130, 150, t, { p: th('win'), seed: 293 }); line(c, [125, 200], [125, 350], t, { p: th('win'), seed: 294 }); stroke(c, circlePts(160, 235, 12), t, { p: th('win'), w: 2, seed: 295 });
}

// ---------------------------------------------------------------- scenes
function sHook(c, t, L) {
  ground(c, t, seg(t, -0.3, 0.2));
  receptionSet(c, t, { p: seg(t, -0.2, 0.5) });
  stick(c, { x: 140, y: G, h: 165, t, p: seg(t, -0.1, 0.4), face: 'flat', look: 0.6, seed: 221 }); suitcase(c, 190, G, t, seg(t, 0.1, 0.6));
  bubbleWarn(c, t, seg(t, L.a('warn0') - 0.1, L.a('warn0') + 0.4), L.a('warn0') + 0.6, L.b('warn0'), 231);
}
function sArrive(c, t, L) {
  const s0 = L.a('arrive') - 0.2;
  ground(c, t, seg(t, s0, s0 + 0.4));
  hotelOutside(c, t, seg(t, s0 + 0.1, s0 + 0.9), Math.sin(t * 7) * Math.sin(t * 2.3) > -0.2);
  const w = seg(t, s0 + 0.3, L.b('arrive')), x = lerp(-20, 200, ease.inOut(w));
  stick(c, { x, y: G, h: 140, t, face: 'flat', pose: w > 0 && w < 1 ? { walk: t * 8 } : {}, seed: 251 }); suitcase(c, x + 34, G, t, 1);
  const t11 = L.w('arrive', '11', 1.6); clock(c, 90, 100, 18, '11:00', t, CH.chalk, seg(t, t11, t11 + 0.3));
  const sh = seg(t, L.a('silence'), L.a('silence') + 0.5) * (1 - seg(t, L.b('silence') + 0.3, L.b('silence') + 0.8));
  if (sh > 0) text(c, 'श्श्श…', 270, 470, 22, { col: '#888', alpha: sh });
}
function sLobby(c, t, L) {
  const s0 = L.a('oldman') - 0.2;
  ground(c, t);
  receptionSet(c, t, { p: seg(t, s0, s0 + 0.7), look: t > L.a('turn') ? -1 : -0.4 });
  // the key on the desk -> its tag (217) -> in your hand
  const kd = seg(t, L.a('keydown') + 0.4, L.a('keydown') + 0.8), up = t > L.a('leave') + 0.3;
  if (!up) keyIcon(c, 300, 455, t, kd, 0.7);
  const tag = seg(t, L.a('written') + 0.5, L.a('written') + 0.9) * (1 - seg(t, L.b('written') + 0.6, L.b('written') + 1));
  if (tag > 0) { keyIcon(c, 200, 330, t, tag, 1.2); label(c, '217', 320, 400, 34, t, { k: tag, col: R, seed: 261 }); }
  // you: take the key, walk off, are called back, turn round; laugh it off
  const leave = seg(t, L.a('leave') + 0.3, L.a('called')), back = t > L.a('turn') + 0.3;
  const x = lerp(170, 70, ease.inOut(leave)), facing = leave === 0 || back ? 1 : -1;
  const f = stick(c, { x, y: G, h: 165, t, face: t > L.a('laugh') && t < L.b('joke') + 0.2 ? 'smile' : t > L.a('eyes') ? 'worried' : 'flat', look: facing, pose: leave > 0 && leave < 1 && !back ? { walk: t * 8 } : {}, seed: 271 });
  suitcase(c, x + facing * 40, G, t, 1);
  if (up) keyIcon(c, f.hand[0] - 10, f.hand[1] + 6, t, 1, 0.45);
  if (t > L.a('laugh') && t < L.b('joke') + 0.3) text(c, 'हा हा', x + 10, G - 205, 20, { alpha: seg(t, L.a('laugh'), L.a('laugh') + 0.3) });
  bubbleWarn(c, t, seg(t, L.a('warn1') - 0.1, L.a('warn1') + 0.4) * (1 - seg(t, L.b('warn1') + 0.6, L.b('warn1') + 1)), L.a('warn1') + 0.8, L.b('warn1'), 262);
}
function sRoom(c, t, L) {
  const s0 = L.a('room') - 0.2;
  if (t < L.a('big') - 0.1) { corridor(c, t, seg(t, s0, s0 + 0.5)); const w = seg(t, s0 + 0.2, L.b('room')); stick(c, { x: lerp(200, 330, w), y: G + 20, h: 175, t, face: 'flat', pose: { walk: t * 8 }, seed: 281 }); suitcase(c, lerp(200, 330, w) + 40, G + 20, t, 1); return; }
  ground(c, t);
  const named = { bed: 'बिस्तर', cup: 'अलमारी', win: 'खिड़की', bath: 'बाथरूम' };
  const th = k => seg(t, L.w('things', named[k], 1) - 0.05, L.w('things', named[k], 1) + 0.35);
  roomSet(c, t, th);
  bathDoor(c, 390, t, { p: th('bath') });
  if (t > L.a('sleep') + 0.6) stick(c, { x: 110, y: G - 62, h: 150, t, face: 'flat', look: 0.3, pose: { sit: true }, seed: 296 }); else stick(c, { x: 330, y: G, h: 165, t, face: 'flat', seed: 296 });
  clock(c, 340, 380, 16, '11:58', t, CH.chalk, seg(t, L.a('sleep'), L.a('sleep') + 0.4));
}
function sMidnight(c, t, L) {
  ground(c, t); roomSet(c, t);
  const kn = [...[0.3, 1.25, 2.2].map(d => [L.a('knock1') + d, 1]), ...[0.15, 0.7, 1.25].map(d => [L.a('knock2') + d, 1.6])];
  const hit = kn.find(([k]) => t >= k && t < k + 0.18);
  const water = seg(t, L.a('water'), L.a('water') + 1.5);
  bathDoor(c, 390, t, { shake: hit ? hit[1] : 0, water, glow: seg(t, L.a('name'), L.a('name') + 1) * 0.6 });
  kn.forEach(([k, s], i) => { const a = seg(t, k, k + 0.1) * (1 - seg(t, k + 0.5, k + 0.9)); if (a > 0) { for (const sg of [-1, 1]) stroke(c, [[436 + sg * 56, 450 - (i % 3) * 30], [436 + sg * (60 + 18 * s), 440 - (i % 3) * 30]], t, { col: R, w: 2.4 * s, seed: 411 + i, alpha: a }); text(c, 'ठक', 436 + ((i % 3) - 1) * 40, 400 - (i % 3) * 8, 20 * s, { col: R, alpha: a }); } });
  const late = t > L.a('midnight') + 0.3; clock(c, 340, 380, 16, late ? '12:07' : '11:59', t, late ? R : CH.chalk);
  // you: on the bed with your phone; up at your name; the phone nearly falls; "who's there?"
  const named = t > L.a('name') + 0.6, drop = seg(t, L.a('drop'), L.a('drop') + 0.6);
  if (!named) { stick(c, { x: 110, y: G - 62, h: 150, t, face: t > L.a('knock1') ? 'worried' : 'flat', look: t > L.a('knock1') ? 1 : 0.3, pose: { sit: true }, seed: 296 }); box(c, 132, G - 150, 14, 22, t, { seed: 297, w: 2 }); }
  else { const f = stick(c, { x: 210, y: G, h: 165, t, face: t > L.a('askslow') ? 'o' : 'worried', look: 1, seed: 296, pose: { armR: [0.6 + drop * 0.8, -0.2] } }); box(c, f.hand[0] - 7, f.hand[1] - 4 + drop * 30, 14, 22, t, { seed: 297, w: 2 }); sweat(c, 236, G - 172, 7, t, 1); }
  if (t > L.a('pipe') && t < L.b('pipe') + 0.3) { stroke(c, circlePts(160, 300, 70, 42, 0, 1.02, 22), t, { w: 2, seed: 298, p: seg(t, L.a('pipe'), L.a('pipe') + 0.4) }); stroke(c, [[110, 300], [200, 300], [200, 320]], t, { w: 4, seed: 299 }); c.beginPath(); c.arc(200, 330 + (t * 40) % 20, 3, 0, 7); c.fillStyle = BLUE; c.fill(); }
  if (named && t < L.a('itsme')) text(c, 'आपका नाम…', 436, 380, 18, { col: '#9fb4c9', alpha: seg(t, L.a('name') + 0.5, L.a('name') + 1) });
  const ghost = seg(t, L.a('itsme') - 0.1, L.a('itsme') + 0.6);
  if (ghost > 0) { stick(c, { x: 436, y: G - 10, h: 140, t, face: 'flat', alpha: 0.35 * ghost, col: '#9fb4c9', seed: 711 }); for (const r of [26, 40, 54]) stroke(c, circlePts(436, 470, r, r, -0.6, 0.35, 10), t, { col: '#9fb4c9', w: 2, seed: 712 + r, alpha: 0.5 * ghost }); }
}
function sCall(c, t, L) {
  const s0 = L.a('call') - 0.2;
  line(c, [270, 150], [270, 640], t, { p: seg(t, s0, s0 + 0.4), seed: 501, alpha: 0.5 });
  const you = stick(c, { x: 120, y: G, h: 165, t, p: seg(t, s0, s0 + 0.5), face: t > L.a('why') && t < L.b('why') ? 'o' : 'worried', look: 1, pose: { armR: [2.4, 0.9] }, seed: 511 });
  if (seg(t, s0, s0 + 0.5) > 0.7) stroke(c, [[you.hand[0] - 4, you.hand[1] - 14], [you.hand[0] + 8, you.hand[1] - 18], [you.hand[0] + 12, you.hand[1] + 16], [you.hand[0], you.hand[1] + 18]], t, { w: 4, seed: 512 });
  if (t > L.a('why') && t < L.b('why') + 0.2) for (let i = 0; i < 3; i++) stroke(c, circlePts(170, 360, 20 + i * 14, 20 + i * 14, -0.7, 0.4, 8), t, { w: 2, seed: 515 + i, alpha: 0.7 });
  const shake = t > L.a('tremble') ? Math.sin(t * 60) * 2.2 : 0;
  c.save(); c.translate(shake, 0);
  oldMan(c, 420, 570, 170, t, { p: seg(t, s0 + 0.2, s0 + 0.7), face: 'worried', look: -1, pose: { armL: [-2.4, -0.9] }, seed: 531 });
  c.save(); c.fillStyle = '#0a0a0c'; c.fillRect(332, 482, 176, 126); c.restore(); box(c, 330, 480, 180, 130, t, { p: seg(t, s0 + 0.2, s0 + 0.7), seed: 521 });
  sweat(c, 446, 412, 7, t, seg(t, L.a('tremble'), L.a('tremble') + 0.3));
  c.restore();
  if (t > L.a('quiet') + 0.6 && t < L.a('tremble')) for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(250 + i * 20, 330, 4, 0, 7); c.fillStyle = `rgba(200,200,200,${0.35 + 0.45 * (Math.floor(t * 2) % 3 === i)})`; c.fill(); }
  if (t > L.a('n217') && t < L.a('said')) label(c, '217', 270, 300, 34, t, { k: seg(t, L.a('n217'), L.a('n217') + 0.3), col: R, seed: 541 });
  const k = seg(t, L.a('nobath') - 0.05, L.a('nobath') + 0.5), tn = L.w('nobath', 'नहीं', 2.2);
  if (k > 0) { c.save(); c.globalAlpha *= clamp(k * 1.4);
    box(c, 140, 120, 260, 190, t, { seed: 542, p: k, col: BLUE }); text(c, 'ROOM 217', 270, 104, 18, { col: BLUE });
    box(c, 160, 170, 90, 50, t, { seed: 543, col: BLUE }); text(c, 'BED', 205, 196, 14, { col: BLUE });
    stroke(c, rectPts(300, 140, 80, 90), t, { col: BLUE, w: 2, seed: 544, alpha: 0.6 }); text(c, 'बाथरूम?', 340, 186, 16, { col: BLUE });
    cross(c, 340, 185, 40, t, seg(t, tn, tn + 0.4), R); c.restore(); }
}
function sDoor(c, t, L) {
  // the door, closer: no water now — feet in the light; "you're too late"; the handle turns; you back away; it opens
  const z = 1 + 0.45 * E(t, L.a('lower'), L.b('shadow'), ease.inOut) - 0.3 * E(t, L.a('back'), L.b('back') + 0.4, ease.inOut);
  c.save(); c.translate(436, 520); c.scale(z, z); c.translate(-436, -520);
  ground(c, t);
  const open = E(t, L.a('opens') + 0.3, L.b('opens') + 0.7, ease.inOut);
  bathDoor(c, 390, t, { glow: 1 - open, feet: seg(t, L.a('shadow') - 0.1, L.a('shadow') + 0.5) * (1 - open), handle: t > L.a('handle') + 0.4 ? Math.min(1.2, (t - L.a('handle') - 0.4) * 1.5) : null, open, inside: g => receptionSet(g, t, { look: 1 }) });
  c.restore();
  const vis = 1 - seg(t, L.a('samedoor'), L.a('samedoor') + 0.6);
  if (vis > 0) { stick(c, { x: 170, y: G, h: 165, t, face: 'worried', look: 1, seed: 611, alpha: vis }); heart(c, 170, G - 110, 9, t, seg(t, L.a('heart'), L.a('heart') + 0.3) * vis); }
  if (t > L.a('back')) { const b = seg(t, L.a('back'), L.a('back') + 0.5); stick(c, { x: lerp(250, 110, b), y: G, h: 165, t, face: 'o', look: 1, seed: 612 }); }
}
function sInside(c, t, L) {
  // through the open door: the same reception — the old man — and YOU, taking the key
  const k = E(t, L.a('nobath2'), L.a('infront'), ease.inOut), z = 1 + 1.6 * k;   // push in, centring the doorway
  c.save(); c.translate(lerp(436, W / 2, k), lerp(520, 470, k)); c.scale(z, z); c.translate(-436, -520);
  ground(c, t, 1 - k);   // the floor line fades as we go through the doorway
  bathDoor(c, 390, t, { open: 1, inside: g => {
    receptionSet(g, t, { look: t > L.a('looksup') + 0.5 ? 0 : 1, smile: t > L.a('next') - 0.2 });
    if (t > L.a('you') - 0.2) { stick(g, { x: 150, y: G, h: 165, t, face: 'flat', look: 1, seed: 811 }); suitcase(g, 200, G, t, 1); if (t > L.a('otheryou')) keyIcon(g, 215, 440, t, 1, 0.6); }
  } });
  c.restore();
}
function sMorning(c, t, L) {
  const s0 = L.a('morning') - 0.2, p = seg(t, s0, s0 + 0.8);
  const g = c.createRadialGradient(270, 120, 10, 270, 120, 520); g.addColorStop(0, `rgba(240,230,200,${0.12 * p})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (t < L.a('gave') - 0.1) { corridor(c, t, p); stick(c, { x: 300, y: G + 20, h: 175, t, p, face: 'flat', look: 1, seed: 901 }); suitcase(c, 345, G + 20, t, p); return; }
  ground(c, t);
  receptionSet(c, t, { look: -0.6, smile: t > L.b('warn2') + 0.1 });
  stick(c, { x: 150, y: G, h: 165, t, face: 'flat', look: 1, seed: 901 }); suitcase(c, 200, G, t, 1);
  keyIcon(c, 290, 452, t, seg(t, L.a('gave') + 0.3, L.a('gave') + 0.7), 0.7);
  bubbleWarn(c, t, seg(t, L.a('warn2') - 0.1, L.a('warn2') + 0.4), L.a('warn2') + 0.8, L.b('warn2'), 911);
  const q = seg(t, L.a('ask2'), L.a('ask2') + 0.4);
  if (q > 0) { c.save(); c.fillStyle = `rgba(0,0,0,${0.6 * q})`; c.fillRect(0, 0, W, H); c.restore(); question(c, 270, 420, 70, t, q, R); }
}
const SCENES = [['hook', sHook], ['arrive', sArrive], ['oldman', sLobby], ['room', sRoom], ['midnight', sMidnight], ['call', sCall], ['heart', sDoor], ['nobath2', sInside], ['morning', sMorning]];

export default {
  slug: 'room-217', title: 'होटल के इस बाथरूम का दरवाज़ा कभी मत खोलना!', titleOut: 0, noFadeIn: true, endCard: false,   // title = the cover text
  bg: '#060607', vignette: 0.78, grain: 0.05,
  fonts: [{ family: 'Kalam', url: '/vendor/fonts/Kalam-Bold.ttf', weight: 700 }],
  subY: 700, subStyle: { mode: 'chalk', font: '"Kalam", "Nirmala UI", sans-serif', weight: 700, size: 24, words: 5, rows: 1, max: 470, active: '#e8574f', fill: '#ece8df', next: 'rgba(150,150,150,0.5)' },
  voices: {
    nar: { speaker: 'mukul_hi_suspense', model: 'bulbul:v4-flash', pace: 1.3 },        // the narrator, first half (one take)
    nar2: { speaker: 'mukul_hi_suspense', model: 'bulbul:v4-flash', pace: 1.3 },       // ...second half (one take)
    old1: { speaker: 'mani_hi_conversational', model: 'bulbul:v4-flash', pace: 0.95 },   // the old receptionist: calm
    old2: { speaker: 'mani_hi_conversational', model: 'bulbul:v4-flash', pace: 0.85 },   // ...the warning, slow, into your eyes
    old3: { speaker: 'mani_hi_conversational', model: 'bulbul:v4-flash', pace: 1.0 },   // ...on the phone, shaking
    old4: { speaker: 'mani_hi_conversational', model: 'bulbul:v4-flash', pace: 1.0 },
    old5: { speaker: 'mani_hi_conversational', model: 'bulbul:v4-flash', pace: 0.8 },    // ...smiling: the next guest is here
    old6: { speaker: 'mani_hi_conversational', model: 'bulbul:v4-flash', pace: 0.8 },    // ...the same warning, to the next guest
    you1: { speaker: 'aditya_hi_conversational', model: 'bulbul:v4-flash', pace: 0.85 },  // you: "who's there?"
    you2: { speaker: 'aditya_hi_conversational', model: 'bulbul:v4-flash', pace: 1.1 },   // you, shouting down the phone
    you3: { speaker: 'aditya_hi_conversational', model: 'bulbul:v4-flash', pace: 0.9 },   // "217."
    in1: { speaker: 'aditya_hi_conversational', model: 'bulbul:v4-flash', pace: 0.95 },   // your own voice, behind the door
    in2: { speaker: 'aditya_hi_conversational', model: 'bulbul:v4-flash', pace: 0.85 },   // ...darker
  },
  music: { root: 40, scale: 'phrygian', prog: [0, 1, 0, 6], chord: 6, level: 0.06, bells: false, pulse: false, warmth: 500, duck: 0.55, attack: 2 },
  ambience: tl => { const L = tl.at(0).lines, T0 = tl.at(0).start; return [{ type: 'night', from: 0, to: T0 + L[K.oldman].a, gain: 0.5 }, { type: 'room', from: 0, to: tl.total, gain: 0.45 }, { type: 'drone', from: 0, to: tl.total, gain: 0.45 }, { type: 'clock', from: T0 + L[K.room].a, to: T0 + L[K.call].a, gain: 0.22 }]; },
  cover: { shot: 'night', at: 0.72 },
  shots: [
    { id: 'night', min: 0, lead: 0.1, tail: 1.0, oneTake: { tighten: 0.6 },
      vo: LINES,
      sfx: [
        [0.2, 'pop', { f: 1800, gain: 0.25 }],
        [s => s.lines[K.arrive].a, 'steps', { n: 6, gap: 0.5, gain: 0.15 }], [s => s.lines[K.arrive].b, 'door', {}],
        [s => s.lines[K.keydown].a + 0.5, 'metal', { gain: 0.07, len: 0.5, pitch: 1.5 }], [s => s.lines[K.leave].a + 0.3, 'steps', { n: 3, gap: 0.45, gain: 0.15 }],
        [s => s.lines[K.room].a, 'steps', { n: 4, gap: 0.45, gain: 0.15 }], [s => s.lines[K.sleep].a + 0.4, 'thud', { gain: 0.3 }],
        ...[0.3, 1.25, 2.2].map(d => [s => s.lines[K.knock1].a + d, 'knock', { gain: 0.8 }]),
        [s => s.lines[K.water].a + 0.9, 'splash', { gain: 0.06 }],
        ...[0.15, 0.7, 1.25].map(d => [s => s.lines[K.knock2].a + d, 'knock', { gain: 1.2, f: 120 }]),
        [s => s.lines[K.name].a + 0.6, 'whisper', { dur: 1.4, gain: 0.07 }], [s => s.lines[K.drop].a + 0.2, 'thud', { gain: 0.25 }],
        [s => s.lines[K.call].a + 0.3, 'tap', { gain: 0.4 }], [s => s.lines[K.quiet].a + 0.4, 'drone', { dur: 2, gain: 0.4 }],
        [s => s.lines[K.heart].a, 'heartbeat', { n: 8, gap: 0.6, gain: 0.8 }],
        [s => s.lines[K.handle].a + 0.4, 'creak', { dur: 1.2, gain: 0.3 }], [s => s.lines[K.opens].a + 0.3, 'creak', { dur: 2.2, gain: 0.45 }],
        [s => s.lines[K.infront].b, 'riser', { dur: 1.2, gain: 0.25 }], [s => s.lines[K.you].a, 'stinger', { gain: 0.7, root: 40 }],
        [s => s.lines[K.slam].a + 0.5, 'boom', { gain: 0.8 }], [s => s.lines[K.slam].a + 0.5, 'hit', { gain: 0.8 }],
        [s => s.lines[K.warn2].b + 0.2, 'stinger', { gain: 0.6, root: 40 }],
      ],
      draw(c, t0, S) {
        const t = step(t0), L = { a: id => S.line(K[id]).a, b: id => S.line(K[id]).b, w: (id, w, fb) => wordAt(S.line(K[id]), w, fb) };
        board(c, { cy: 380 });
        const starts = SCENES.map(([id], i) => (i === 0 ? -1 : L.a(id) - 0.2));
        SCENES.forEach(([id, fn], i) => {
          const s0 = starts[i], s1 = starts[i + 1] ?? 1e9;
          const a = (i ? clamp((t0 - s0) / 0.3) : 1) * clamp((s1 - t0) / 0.25); if (a <= 0) return;
          c.save(); c.globalAlpha = a; fn(c, t, L); c.restore();
        });
        if (t > L.a('midnight') && t < L.a('morning')) { const fl = Math.max(0, Math.sin(t * 2.3) * Math.sin(t * 7.1)) * 0.22; c.fillStyle = `rgba(0,0,0,${fl})`; c.fillRect(0, 0, W, H); }
        const sl = L.a('slam') + 0.5; if (t > sl && t < L.a('morning') - 0.2) { c.fillStyle = 'rgba(0,0,0,1)'; c.fillRect(0, 0, W, H); }
      } },
  ],
};
