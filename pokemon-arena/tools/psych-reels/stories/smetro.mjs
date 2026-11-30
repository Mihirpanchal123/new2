// The Last Metro (आखिरी मेट्रो): psychological horror, about 2.5 min. The first reel voiced with ElevenLabs (engine: 'eleven').
// Voices: the narrator (a custom voice designed on elevenlabs.io), read in ONE natural take and cut into lines by
// ElevenLabs' character timestamps. The double uses the same voice, slowed and darkened. The metro announcements use a
// premade female voice through a PA-speaker filter.
// Pictures: the chalk look of Room 217. One coach seen from the inside: you on the left bench, the dark window across
// the aisle (tunnel lights streaking past) holding your reflection, the opposite bench under it. Then the station door,
// the run to the door, and the empty coach for the twist.
// Make it:  node make.mjs --reel=metro      (soundtrack only: --audio-only, a few frames: --stills=shots)
import { W, H, clamp, lerp, seg, ease, E } from '../engine.mjs';
import { CH, board, stroke, circlePts, rectPts, fill, stick, text, label, question, sweat, cloud, step } from '../chalk.mjs';

const PA = { bandpass: [420, 3600], wet: 0.55, gain: 1.05 };           // the metro speaker
const DARK = { lowpass: 1500, rate: 0.9, wet: 0.65, gain: 1.25 };       // the double: your voice, but wrong
// the script: id names the line (for the pictures later), gap = extra silence after it (before reveals)
const LINES = [
  // the hook
  { id: 'hook', text: 'क्या हो अगर आप रात की आखिरी मेट्रो में अकेले सफ़र कर रहे हों…', gap: 0.2 },
  { id: 'hook2', text: 'और अचानक आपको एहसास हो, कि खिड़की में दिखने वाली आपकी परछाई… आपकी तरह व्यवहार नहीं कर रही?', gap: 0.7 },
  // the ride
  { id: 'time', text: 'रात के क़रीब सवा बारह बज रहे थे।' },
  { id: 'office', text: 'आप ऑफ़िस से घर लौट रहे थे, और उस रात मेट्रो में लगभग कोई भी नहीं था।' },
  { id: 'empty', text: 'पूरा कोच खाली था।', gap: 0.3 },
  { id: 'relief', text: 'आपने राहत की साँस ली, अपनी सीट पर बैठे, और फ़ोन देखने लगे।' },
  { id: 'glance', text: 'कुछ मिनट बाद, आपकी नज़र सामने लगी खिड़की पर पड़ी।' },
  { id: 'glass', text: 'काँच में आपको अपनी ही परछाई दिखाई दे रही थी।' },
  { id: 'normal', text: 'सब कुछ सामान्य था।', gap: 0.3 },
  // the reflection
  { id: 'head', text: 'आपने अपना सिर थोड़ा दाईं तरफ़ घुमाया।' },
  { id: 'headR', text: 'परछाई ने भी ऐसा ही किया।', gap: 0.2 },
  { id: 'hand', text: 'फिर आपने हाथ उठाया।', gap: 0.3 },
  { id: 'weird', text: 'लेकिन इस बार, कुछ अजीब हुआ।', gap: 0.4 },
  { id: 'nohand', text: 'काँच में दिखने वाली आपकी परछाई ने, अपना हाथ नहीं उठाया।' },
  { id: 'still', text: 'वो बिल्कुल शांत बैठी रही।', gap: 0.4 },
  { id: 'again', text: 'आपने दोबारा कोशिश की।' },
  { id: 'same', text: 'इस बार भी, वही हुआ।', gap: 0.3 },
  { id: 'scared', text: 'आप घबरा गए।' },
  { id: 'lookback', text: 'आपने पीछे मुड़कर देखा, लेकिन कोच में आपके अलावा कोई नहीं था।' },
  { id: 'tired', text: 'आपने सोचा, शायद थकान की वजह से ऐसा लग रहा है।', gap: 0.3 },
  // the station
  { id: 'blink', text: 'तभी, मेट्रो की लाइट एक बार झपकी।', gap: 0.3 },
  { id: 'speaker', text: 'स्पीकर से आवाज़ आई…', gap: 0.5 },
  { id: 'pa1', text: 'अगला स्टेशन… सेंट्रल स्टेशन।', voice: 'pa', gap: 0.5, fx: PA },
  { id: 'doors', text: 'दरवाज़े खुले।', gap: 0.4 },
  { id: 'man', text: 'प्लेटफ़ॉर्म पर एक आदमी खड़ा था।' },
  { id: 'like', text: 'वो बिल्कुल आपकी तरह दिखता था।', gap: 0.3 },
  { id: 'face', text: 'वही चेहरा।', gap: 0.15 },
  { id: 'clothes', text: 'वही कपड़े।', gap: 0.2 },
  { id: 'phone', text: 'यहाँ तक कि उसके हाथ में भी, आपके जैसा ही फ़ोन था।', gap: 0.3 },
  { id: 'smile', text: 'लेकिन वो, आपको देखकर मुस्कुरा रहा था।', gap: 0.5 },
  { id: 'button', text: 'आपने तुरंत दरवाज़े बंद करने वाला बटन दबाने की कोशिश की।' },
  { id: 'shake', text: 'लेकिन आपके हाथ काँप रहे थे।', gap: 0.3 },
  { id: 'finger', text: 'उस आदमी ने धीरे-धीरे अपनी उँगली होंठों पर रखी।' },
  { id: 'hush', text: 'जैसे वो आपको चुप रहने का इशारा कर रहा हो।', gap: 0.4 },
  { id: 'close', text: 'फिर दरवाज़े बंद हो गए।', gap: 0.5 },
  // the smile
  { id: 'look', text: 'आपने तुरंत खिड़की में देखा।' },
  { id: 'back', text: 'अब आपकी परछाई वापस आ चुकी थी।' },
  { id: 'relief2', text: 'आपने राहत की साँस ली।', gap: 0.3 },
  { id: 'grin', text: 'लेकिन तभी आपने देखा, कि आपकी परछाई के चेहरे पर मुस्कान थी।' },
  { id: 'notyou', text: 'जबकि आप, बिल्कुल नहीं मुस्कुरा रहे थे।', gap: 0.6 },
  { id: 'dark', text: 'अचानक, मेट्रो की सारी लाइटें बंद हो गईं।', gap: 0.9 },
  { id: 'lights', text: 'कुछ सेकंड बाद, लाइट वापस आई।' },
  { id: 'someone', text: 'और इस बार, आपके सामने वाली सीट पर कोई बैठा था।', gap: 0.4 },
  { id: 'sameman', text: 'वही आदमी।', gap: 0.15 },
  { id: 'sameface', text: 'वही चेहरा।', gap: 0.3 },
  { id: 'lean', text: 'वो धीरे-धीरे आपकी तरफ़ झुका, और बोला…', gap: 0.4 },
  { id: 'warn', text: 'तुम्हें यहाँ नहीं आना चाहिए था।', voice: 'dbl', gap: 0.7, fx: DARK },
  // the announcement
  { id: 'run', text: 'आप डरकर खड़े हुए, और अगले स्टेशन पर उतरने के लिए दरवाज़े की तरफ़ भागे।' },
  { id: 'last', text: 'लेकिन दरवाज़े खुलने से पहले ही, स्पीकर से एक आखिरी घोषणा हुई…', gap: 0.5 },
  { id: 'pa2', text: 'यात्री कृपया ध्यान दें। इस ट्रेन में एक अतिरिक्त यात्री मौजूद है।', voice: 'pa', gap: 0.6, fx: PA },
  { id: 'heart', text: 'आपका दिल रुक सा गया।', gap: 0.4 },
  { id: 'name', text: 'फिर स्पीकर से, आपका नाम लिया गया।', gap: 1.1 },
  // the twist
  { id: 'empty2', text: 'अगले स्टेशन पर, मेट्रो खाली हो गई।', gap: 0.4 },
  { id: 'reflection', text: 'खिड़की में, सिर्फ़ एक आदमी की परछाई दिखाई देती है।' },
  { id: 'mansmile', text: 'वो आदमी मुस्कुराता है।', gap: 0.3 },
  { id: 'thistime', text: 'और इस बार…', gap: 0.4 },
  { id: 'refsmile', text: 'उसकी परछाई भी मुस्कुरा रही होती है।', gap: 0.6 },
  { id: 'noone', text: 'लेकिन सीट पर, कोई बैठा नहीं है।', gap: 1.0 },
  { id: 'ask', text: 'तो फिर… ट्रेन में था कौन?', silent: true, dur: 3.4, gap: 0 },
];
// the ElevenLabs take already breathes a little between lines (~0.12 s), so the written gaps are scaled down:
// short beats to half, the dramatic pauses before reveals to 80%
LINES.forEach(l => { if (l.gap && !l.silent) l.gap = +(l.gap * (l.gap <= 0.4 ? 0.5 : 0.8)).toFixed(2); });
const K = {}; LINES.forEach((l, i) => { K[l.id] = i; });
function wordAt(L, word, fb = 0) { if (!L || L.a > 1e8) return fb; const i = (L.words || []).findIndex(o => o.w.replace(/[^ऀ-ॿ\w:+]/g, '').includes(word)); return i >= 0 ? L.a + L.words[i].t : L.a + fb; }

// ---------------------------------------------------------------- props
const G = 610, R = CH.red, GHOST = '#9fb4c9', TAU = Math.PI * 2;
const box = (c, x, y, w, h, t, o = {}) => stroke(c, rectPts(x, y, w, h), t, { w: o.w || 2.8, p: o.p ?? 1, col: o.col, seed: o.seed ?? Math.round(x * 7 + y), alpha: o.alpha });
const line = (c, a, b, t, o = {}) => stroke(c, [a, b], t, { w: o.w || 2.6, p: o.p ?? 1, col: o.col, seed: o.seed ?? Math.round(a[0] + b[1]), alpha: o.alpha });
const ground = (c, t, p = 1) => line(c, [30, G], [510, G], t, { p, seed: 1 });
const shade = (c, x, y, w, h, a = 1, col = '#040507') => { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.fillStyle = col; c.fillRect(x, y, w, h); c.restore(); };
const blackout = (c, a = 1) => shade(c, 0, 0, W, H, a, '#000');
// how far the tunnel has slid past the window: full speed, then braking from a to b
const travel = (t, a, b, v = 900) => t < a ? v * t : t < b ? v * a + v * (t - a) - v * (t - a) ** 2 / (2 * (b - a)) : v * a + v * (b - a) / 2;
function clock(c, x, y, s, lbl, t, col = CH.chalk, a = 1) { if (a <= 0) return; box(c, x - s * 1.7, y - s * 0.75, s * 3.4, s * 1.5, t, { seed: 81, col, alpha: a }); text(c, lbl, x, y + 2, s, { col, alpha: a }); }
function heart(c, x, y, s, t, k) { if (k <= 0) return; const b = 1 + 0.18 * Math.max(0, Math.sin(t * 14)) * (Math.sin(t * 7) > 0 ? 1 : 0.4); const pts = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * TAU, hx = 16 * Math.sin(a) ** 3, hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); pts.push([x + hx * s * b / 16, y + hy * s * b / 16]); } fill(c, pts, R, 0.85 * k); stroke(c, pts, t, { col: R, w: 2, seed: 111, alpha: k }); }
// red eyes + a wide red grin over a stick figure's face (f = what stick() returned)
function grin(c, f, t, look = 0, k = 1) {
  if (!f || k <= 0) return; const [hx, hy] = f.head, r = f.R, lx = look * r * 0.25;
  c.save(); c.globalAlpha *= clamp(k);
  for (const s of [-1, 1]) { c.beginPath(); c.arc(hx + s * r * 0.36 + lx, hy - r * 0.08, Math.max(1.8, r * 0.14), 0, TAU); c.fillStyle = R; c.fill(); }
  stroke(c, [[hx - r * 0.45 + lx, hy + r * 0.28], [hx - r * 0.22 + lx, hy + r * 0.55], [hx + lx, hy + r * 0.62], [hx + r * 0.22 + lx, hy + r * 0.55], [hx + r * 0.45 + lx, hy + r * 0.28]], t, { w: Math.max(2, r * 0.16), col: R, seed: 249, wob: 0.4 });
  c.restore();
}
const phoneIn = (c, f, t, a = 1, col) => box(c, f.hand[0] - 6, f.hand[1] - 14, 12, 20, t, { seed: 297, w: 2, col, alpha: a });
// the metro speaker; wave 0..1 = sound coming out (col: red for the bad news)
function speaker(c, x, y, t, p = 1, wave = 0, col = CH.chalk) {
  box(c, x - 18, y - 9, 36, 18, t, { p, seed: 361, w: 2.2 }); for (let i = 0; i < 4; i++) line(c, [x - 11 + i * 7, y - 4], [x - 11 + i * 7, y + 4], t, { p, seed: 362 + i, w: 1.4 });
  if (wave > 0) for (let i = 0; i < 3; i++) { const a = clamp(wave * 3 - i) * (0.55 + 0.45 * Math.abs(Math.sin(t * 9 - i))); if (a > 0) stroke(c, circlePts(x, y + 6, 22 + i * 15, 12 + i * 10, 0.5, 0.34, 14), t, { col, w: 2.2, seed: 366 + i, alpha: a }); }
}
function bench(c, x, w, t, p = 1, seed = 341) { box(c, x, G - 62, w, 12, t, { p, seed }); line(c, [x + 12, G - 50], [x + 12, G], t, { p, seed: seed + 1 }); line(c, [x + w - 12, G - 50], [x + w - 12, G], t, { p, seed: seed + 2 }); }
// the coach: ceiling, a handrail with straps, a pole, the two benches, the speaker
function coach(c, t, p = 1, o = {}) {
  line(c, [20, 140], [520, 140], t, { p, seed: 301 });
  line(c, [30, 176], [510, 176], t, { p, seed: 302, w: 2.2 });
  for (let i = 0; i < 6; i++) { const hx = 60 + i * 84, sw = Math.sin(t * 1.7 + i) * (o.sway ?? 1) * 2; line(c, [hx, 176], [hx + sw, 194], t, { p, seed: 303 + i, w: 1.8 }); stroke(c, circlePts(hx + sw, 203, 9), t, { p, seed: 310 + i, w: 1.8 }); }
  line(c, [252, 140], [252, G], t, { p, seed: 320, w: 3 });
  ground(c, t, p);
  bench(c, 40, 190, t, p, 341); bench(c, 285, 225, t, p, 351);
  speaker(c, 160, 156, t, p, o.wave || 0, o.waveCol);
}
// the window across the aisle: dark glass, tunnel lights sliding by (off = how far the train has gone)
const WIN = { x: 290, y: 225, w: 215, h: 255 };
function glass(c, t, p, off) {
  const { x, y, w, h } = WIN;
  shade(c, x, y, w, h, 0.92 * p);
  if (off != null && p > 0) { c.save(); c.beginPath(); c.rect(x + 3, y + 3, w - 6, h - 6); c.clip(); const span = w + 160;
    for (let i = 0; i < 3; i++) { const lx = x + ((i * 131 - off) % span + span) % span - 80; c.strokeStyle = `rgba(245,200,76,${0.32 * p})`; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(lx, y + 28 + i * 11); c.lineTo(lx + 46, y + 28 + i * 11); c.stroke(); c.strokeStyle = `rgba(160,170,190,${0.12 * p})`; c.beginPath(); c.moveTo(lx + 20, y + h - 30 - i * 13); c.lineTo(lx + 120, y + h - 30 - i * 13); c.stroke(); }
    c.restore(); }
  box(c, x, y, w, h, t, { p, seed: 331, w: 3.2 }); box(c, x + 9, y + 9, w - 18, h - 18, t, { p, seed: 332, w: 1.5, alpha: 0.45 });
}
// the whole coach with its people: S = { p, off, wave, waveCol, you: {...}, refl: {...}, dbl: {...} }
//   you  = { k, p, x, face, look, pose, phone, sweat }       (sits on the left bench, faces the window)
//   refl = { k, face, pose, grin }                            (your reflection in the glass, mirrored)
//   dbl  = { k, x, face, look, pose, grin }                   (someone on the opposite bench, in front of the glass)
function coachScene(c, t, S) {
  const p = S.p ?? 1, out = {};
  coach(c, t, p, { wave: S.wave, waveCol: S.waveCol });
  glass(c, t, p, S.off);
  const rf = S.refl; if (rf && rf.k > 0) {
    c.save(); c.beginPath(); c.rect(WIN.x + 4, WIN.y + 4, WIN.w - 8, WIN.h - 8); c.clip();
    line(c, [WIN.x + 14, 462], [WIN.x + WIN.w - 14, 462], t, { col: GHOST, alpha: 0.3 * rf.k, w: 2, seed: 371 });
    out.rf = stick(c, { x: 398, y: 462, h: 122, t, col: GHOST, alpha: 0.62 * rf.k, look: -1, face: rf.face || 'flat', pose: { sit: true, ...(rf.pose || {}) }, seed: 381, w: 2.2 });
    if (rf.grin) grin(c, out.rf, t, -1, rf.grin * rf.k);
    c.restore();
  }
  const y = S.you; if (y && y.k > 0) {
    out.yf = stick(c, { x: y.x ?? 130, y: G - 62, h: 150, t, p: y.p ?? 1, alpha: y.k, face: y.face || 'flat', look: y.look ?? 1, pose: { sit: true, ...(y.pose || {}) }, seed: 221 });
    if (y.phone) phoneIn(c, out.yf, t, y.k * y.phone);
    if (y.sweat) sweat(c, out.yf.head[0] + out.yf.R * 1.15, out.yf.head[1] - out.yf.R * 0.2, 6, t, y.sweat * y.k);
  }
  const d = S.dbl; if (d && d.k > 0) {
    shade(c, (d.x ?? 398) - 34, G - 200, 68, 140, 0.85 * d.k);   // he blocks the glass behind him
    out.df = stick(c, { x: d.x ?? 398, y: G - 62, h: 150, t, alpha: d.k, face: d.face || 'smile', look: d.look ?? -1, pose: { sit: true, ...(d.pose || {}) }, seed: 231 });
    if (d.grin) grin(c, out.df, t, d.look ?? -1, d.grin * d.k);
  }
  return out;
}
// the train from outside: a carriage centred on cx (o.lit = the one lit window with a passenger, o.door = open middle door)
function train(c, cx, t, p = 1, o = {}) {
  const y0 = 262, y1 = 450, w = 470, x0 = cx - w / 2;
  shade(c, x0, y0, w, y1 - y0, 0.9 * p);
  stroke(c, [[x0 + 22, y0], [x0 + w - 22, y0], [x0 + w, y0 + 22], [x0 + w, y1], [x0, y1], [x0, y0 + 22], [x0 + 22, y0]], t, { p, w: 3.2, seed: 401 });
  for (let i = 0; i < 5; i++) { const wx = x0 + 22 + i * 92;
    if (o.door && i === 2) { box(c, wx - 4, y0 + 24, 68, y1 - y0 - 24, t, { p, seed: 409, w: 2.6 }); fill(c, rectPts(wx, y0 + 28, 60, y1 - y0 - 32), CH.yellow, 0.1 * p); continue; }
    box(c, wx, y0 + 34, 60, 54, t, { p, seed: 410 + i, w: 2.2 }); if (i === o.lit) { fill(c, rectPts(wx + 3, y0 + 37, 54, 48), CH.yellow, 0.2 * p); stick(c, { x: wx + 30, y: y0 + 86, h: 42, t, p, seed: 441, w: 1.8 }); } }
  line(c, [x0 + 4, y0 + 118], [x0 + w - 4, y0 + 118], t, { p, seed: 420, w: 1.8, alpha: 0.6 });
  for (const k of [55, 105, w - 105, w - 55]) stroke(c, circlePts(x0 + k, y1 + 9, 11), t, { p, seed: 430 + k, w: 2.4 });
}

// ---------------------------------------------------------------- scenes (t = the drawing time; L.a/L.b = a line's start/end, L.w = a word's time)
let GR = null;   // where the grinning reflection is (it keeps glowing when the lights go out)
const armUp = k => [lerp(0.36, 2.6, k), lerp(-0.08, 0.3, k)];        // your right arm (towards the window), down -> up
function sHook(c, t, L) {
  if (t < L.a('hook2') - 0.15) {
    // the last train slides out of the dark and stops
    line(c, [0, 472], [540, 472], t, { p: seg(t, -0.3, 0.2), seed: 2 });
    for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(60 + i * 140, 200, 3, 0, TAU); c.fillStyle = `rgba(245,200,76,${0.5 * seg(t, 0, 0.5)})`; c.fill(); }
    train(c, lerp(780, 270, E(t, -0.2, L.b('hook') - 0.4, ease.out)), t, seg(t, -0.3, 0.1), { lit: 2 });
    label(c, 'आखिरी मेट्रो', 270, 130, 34, t, { k: seg(t, 0.4, 0.9), seed: 501 });
    return;
  }
  // a glimpse: you raise your hand... your reflection doesn't
  const k = seg(t, L.a('hook2') - 0.15, L.a('hook2') + 0.3), tw = L.w('hook2', 'व्यवहार', 2.6), up = seg(t, L.w('hook2', 'परछाई', 1.6), L.w('hook2', 'परछाई', 1.6) + 0.3);
  coachScene(c, t, { p: k, off: 900 * t, you: { k, face: t > tw ? 'o' : 'flat', pose: { armR: armUp(up) } }, refl: { k } });
  question(c, 336, 290, 48, t, seg(t, tw, tw + 0.3), R);
}
function sTrain(c, t, L) {
  const s0 = L.a('time') - 0.2, p = seg(t, s0, s0 + 0.6);
  stroke(c, circlePts(455, 100, 22), t, { p, w: 2.4, seed: 451 }); c.beginPath(); c.arc(466, 94, 19, 0, TAU); c.fillStyle = CH.board; c.fill();   // a crescent moon
  const tc = L.w('time', 'बारह', 0.7); clock(c, 270, 150, 28, '12:15', t, CH.chalk, seg(t, tc - 0.1, tc + 0.25));
  train(c, 270, t, p, { door: true });
  line(c, [20, 486], [520, 486], t, { p, seed: 3, alpha: 0.6 }); ground(c, t, p);
  // you, from the office, bag in hand, to the open door
  const w = E(t, L.a('office') + 0.1, L.b('office') - 0.2), x = lerp(-30, 262, w), a = 1 - seg(t, L.b('office') - 0.25, L.b('office'));
  if (t > L.a('office')) { const f = stick(c, { x, y: G, h: 150, t, face: 'flat', look: 1, pose: w > 0 && w < 1 ? { walk: t * 8 } : {}, seed: 221, alpha: a }); box(c, f.handL[0] - 12, f.handL[1] - 2, 24, 18, t, { seed: 299, w: 2, alpha: a }); }
  const nob = L.w('office', 'कोई', 2.5); if (t > nob) text(c, 'कोई नहीं…', 400, 540, 20, { col: CH.grey, alpha: seg(t, nob, nob + 0.4) });
}
function sCoach1(c, t, L) {
  const s0 = L.a('empty') - 0.2, p = seg(t, s0, s0 + 0.8);
  const sit = seg(t, L.a('relief') - 0.1, L.a('relief') + 0.5), phone = t > L.a('relief') + 0.6 && t < L.a('glance') + 0.3 ? 1 : 0;
  const tilt = 0.9 * seg(t, L.a('head') + 0.15, L.a('head') + 0.5) * (1 - seg(t, L.a('hand') - 0.2, L.a('hand')));
  const rTilt = -0.9 * seg(t, L.a('headR'), L.a('headR') + 0.35) * (1 - seg(t, L.a('hand') - 0.2, L.a('hand')));
  const up = Math.max(seg(t, L.a('hand') + 0.15, L.a('hand') + 0.45) * (1 - seg(t, L.a('again') - 0.1, L.a('again') + 0.15)), seg(t, L.a('again') + 0.3, L.a('again') + 0.6) * (1 - seg(t, L.a('scared'), L.a('scared') + 0.3)));
  const scared = t > L.a('scared'), back = t > L.a('lookback') + 0.1 && t < L.a('tired');
  const look = back ? -1 : t > L.a('glance') + 0.3 ? 1 : 0.3, face = scared ? 'worried' : t > L.a('weird') + 0.3 ? 'o' : 'flat';
  const off = travel(t, L.a('pa1'), L.a('doors') + 0.2), wave = t > L.a('speaker') + 0.3 && t < L.b('pa1') + 0.3 ? seg(t, L.a('speaker') + 0.3, L.a('speaker') + 0.8) : 0;
  const r = coachScene(c, t, { p, off, wave,
    you: sit > 0 ? { k: 1, p: sit, face, look, pose: { tilt, armR: phone ? [0.6, 1.6] : armUp(up) }, phone, sweat: scared ? 1 : 0 } : null,
    refl: { k: seg(t, L.a('glass') + 0.1, L.a('glass') + 0.8), pose: { tilt: rTilt } } });
  if (t < L.a('relief')) text(c, 'खाली', 130, 500, 22, { col: CH.grey, alpha: seg(t, L.a('empty') + 0.2, L.a('empty') + 0.5) });
  if (t > L.a('relief') + 0.4 && t < L.a('glance')) for (let i = 0; i < 3; i++) stroke(c, circlePts(180 + i * 12, 440 - i * 10, 3 + i * 1.5), t, { w: 1.8, seed: 391 + i, alpha: seg(t, L.a('relief') + 0.4 + i * 0.15, L.a('relief') + 0.6 + i * 0.15) * 0.7 });
  if (t > L.a('normal') && t < L.a('head')) stroke(c, [[452, 262], [466, 278], [492, 246]], t, { col: CH.green, w: 4, seed: 385, p: seg(t, L.a('normal'), L.a('normal') + 0.3) });
  // the hand that does not come up: a red question, and a red ring round the reflection's hand
  const q = Math.max(seg(t, L.a('weird'), L.a('weird') + 0.3) * (1 - seg(t, L.a('again'), L.a('again') + 0.2)), seg(t, L.a('same'), L.a('same') + 0.3) * (1 - seg(t, L.a('scared') + 0.4, L.a('scared') + 0.7)));
  question(c, 334, 286, 44, t, q, R);
  if (r.rf) for (const [a, b] of [['nohand', 'still'], ['same', 'same']]) { const k = seg(t, L.a(a) + 0.2, L.a(a) + 0.6) * (1 - seg(t, L.b(b) + 0.2, L.b(b) + 0.5)); if (k > 0) stroke(c, circlePts(r.rf.handL[0], r.rf.handL[1], 18, 16), t, { col: R, w: 2.6, seed: 395, p: k }); }
  if (back) text(c, '…', 40, 470, 30, { col: CH.grey });
  const th = seg(t, L.a('tired'), L.a('tired') + 0.4) * (1 - seg(t, L.a('blink'), L.a('blink') + 0.2)); if (th > 0) { cloud(c, 140, 330, 66, 34, t, th); text(c, 'थकान?', 140, 332, 22, { alpha: th }); }
  if (t > L.a('pa1') - 0.1) label(c, 'सेंट्रल स्टेशन', 270, 92, 24, t, { k: seg(t, L.a('pa1'), L.a('pa1') + 0.4), col: CH.blue, seed: 397 });
  // the lights blink once
  const bl = L.a('blink') + 0.25; if ((t > bl && t < bl + 0.12) || (t > bl + 0.3 && t < bl + 0.4)) blackout(c, 0.92);
}
function sStation(c, t, L) {
  const s0 = L.a('doors') - 0.2, p = seg(t, s0, s0 + 0.6);
  const open = E(t, L.a('doors') + 0.05, L.a('doors') + 0.7) * (1 - E(t, L.a('close') + 0.15, L.a('close') + 0.8)), DX = 205, DW = 150, DT = 290;
  line(c, [20, 140], [520, 140], t, { p, seed: 301 }); line(c, [30, 176], [510, 176], t, { p, seed: 302, w: 2.2 }); ground(c, t, p);
  speaker(c, 120, 156, t, p);
  bench(c, 375, 140, t, p, 351); shade(c, 388, 270, 112, 150, 0.9 * p); box(c, 386, 268, 116, 154, t, { p, seed: 459, w: 2.8 });
  // the platform behind the door, and him on it
  const gap = DW / 2 * open;
  if (open > 0) {
    c.save(); c.beginPath(); c.rect(DX + DW / 2 - gap, DT, gap * 2, G - DT); c.clip();
    shade(c, DX, DT, DW, G - DT, 1, '#1a1b20'); line(c, [DX, G - 22], [DX + DW, G - 22], t, { seed: 471, w: 2 });
    box(c, DX + 22, DT + 18, DW - 44, 30, t, { seed: 472, w: 2, col: CH.blue }); text(c, 'सेंट्रल स्टेशन', DX + DW / 2, DT + 34, 15, { col: CH.blue });
    const hp = seg(t, L.a('man') - 0.1, L.a('man') + 0.5), lip = seg(t, L.a('finger') + 0.2, L.a('finger') + 0.6);
    const pose = lip > 0 ? { armR: [lerp(0.36, 2.2, lip), lerp(-0.08, -3.67, lip)], armL: [-0.6, -1.6] } : { armL: [-0.6, -1.6] };
    const f = stick(c, { x: 280, y: G - 22, h: 160, t, p: hp, face: 'smile', look: -1, pose, seed: 231 });
    if (hp > 0.9) { phoneIn(c, { hand: f.handL }, t, 1); grin(c, f, t, -1, seg(t, L.a('smile') + 0.2, L.a('smile') + 0.6)); }
    if (lip > 0.8) { const mx = f.head[0] - f.R * 0.25, my = f.head[1] + f.R * 0.42; line(c, [mx, my - f.R * 0.45], [mx, my + f.R * 0.2], t, { seed: 473, w: 2.8 }); }
    if (t > L.a('phone') + 0.3 && t < L.a('smile')) stroke(c, circlePts(f.handL[0], f.handL[1] - 4, 20), t, { col: CH.yellow, w: 2.4, seed: 474, p: seg(t, L.a('phone') + 0.3, L.a('phone') + 0.7) });
    c.restore();
  }
  // the door leaves slide apart / together
  c.save(); c.beginPath(); c.rect(DX - 2, DT - 4, DW + 4, G - DT + 8); c.clip();   // the leaves slide into the wall
  for (const s of [-1, 1]) { const x0 = s < 0 ? DX - gap : DX + DW / 2 + gap; shade(c, x0 + 2, DT + 2, DW / 2 - 4, G - DT - 4, 0.9 * p); box(c, x0, DT, DW / 2, G - DT, t, { p, seed: 462 + s, w: 2.6 }); box(c, x0 + 14, DT + 30, DW / 2 - 28, 90, t, { p, seed: 464 + s, w: 1.8 }); }
  c.restore();
  box(c, DX, DT, DW, G - DT, t, { p, seed: 461, w: 3.2 });
  bench(c, 28, 160, t, p, 341);
  // you: on the bench; up to the button, hand shaking
  const stand = t > L.a('button') - 0.1, reach = seg(t, L.a('button') + 0.2, L.a('button') + 0.6) * (1 - seg(t, L.a('close') + 0.4, L.a('close') + 0.8));
  const shake = t > L.a('shake') ? Math.sin(t * 55) * 0.12 : 0;
  const f = stand ? stick(c, { x: 140, y: G, h: 150, t, face: 'worried', look: 1, pose: { armR: [lerp(0.36, 1.9, reach) + shake * reach, lerp(-0.08, 0, reach)] }, seed: 221 })
    : stick(c, { x: 100, y: G - 62, h: 150, t, p, face: t > L.a('like') ? 'o' : 'flat', look: 1, pose: { sit: true, ...(t > L.a('phone') ? { armR: [0.6, 1.6] } : {}) }, seed: 221 });
  if (!stand && t > L.a('phone')) { phoneIn(c, f, t); if (t < L.a('smile')) stroke(c, circlePts(f.hand[0], f.hand[1] - 4, 20), t, { col: CH.yellow, w: 2.4, seed: 475, p: seg(t, L.a('phone') + 0.3, L.a('phone') + 0.7) }); }
  if (stand) sweat(c, f.head[0] + f.R * 1.2, f.head[1] - f.R * 0.2, 6, t, 1);
  // the door button
  c.beginPath(); c.arc(192, 482, 7, 0, TAU); c.fillStyle = stand ? R : '#6b2a27'; c.fill(); stroke(c, circlePts(192, 482, 10), t, { p, w: 2, seed: 476 });
  const eq = seg(t, L.a('like') + 0.2, L.a('like') + 0.5) * (1 - seg(t, L.a('smile'), L.a('smile') + 0.3)); if (eq > 0 && open > 0.8) text(c, '=', 190, 420, 40, { col: CH.yellow, alpha: eq });
  label(c, 'वही चेहरा', 445, 208, 20, t, { k: seg(t, L.a('face'), L.a('face') + 0.3) * (1 - seg(t, L.a('smile'), L.a('smile') + 0.3)), seed: 481 });
  label(c, 'वही कपड़े', 445, 244, 20, t, { k: seg(t, L.a('clothes'), L.a('clothes') + 0.3) * (1 - seg(t, L.a('smile'), L.a('smile') + 0.3)), seed: 482 });
  const sh = seg(t, L.a('finger') + 0.6, L.a('finger') + 1) * (1 - seg(t, L.a('close') + 0.2, L.a('close') + 0.5)); if (sh > 0) text(c, 'श्श्श…', 280, 260, 22, { col: CH.grey, alpha: sh });
}
function sCoach2(c, t, L) {
  const s0 = L.a('look') - 0.2, p = seg(t, s0, s0 + 0.5);
  const tg = L.w('grin', 'मुस्कान', 1.6), gk = seg(t, tg - 0.1, tg + 0.3);
  const lit = t >= L.a('lights'), lean = E(t, L.a('lean') + 0.1, L.b('lean') + 0.3);
  const r = coachScene(c, t, { p, off: 900 * (t - s0),
    you: { k: 1, face: t > L.a('lean') ? 'o' : t > tg ? 'worried' : t > L.a('relief2') && t < L.a('grin') + 0.3 ? 'flat' : 'worried', look: 1, sweat: t > tg ? 1 : 0, pose: { tilt: t > L.a('lean') ? -0.6 * lean : 0 } },
    refl: { k: seg(t, L.a('back'), L.a('back') + 0.6) * (lit ? 0 : 1), grin: gk },
    dbl: lit ? { k: 1, x: lerp(398, 352, lean), grin: 1, pose: { tilt: -1.8 * lean, armL: [lerp(-0.36, -1.5, lean), lerp(0.08, -0.4, lean)] } } : null });
  if (r.rf) GR = r.rf;
  // "while you were not smiling": your flat mouth, underlined in chalk
  const nk = seg(t, L.a('notyou') + 0.2, L.a('notyou') + 0.5) * (1 - seg(t, L.a('dark'), L.a('dark') + 0.2));
  if (nk > 0 && r.yf) stroke(c, circlePts(r.yf.head[0], r.yf.head[1] + r.yf.R * 0.4, r.yf.R * 0.6, r.yf.R * 0.35), t, { col: CH.yellow, w: 2.2, seed: 491, p: nk });
  label(c, 'वही आदमी', 398, 262, 20, t, { k: seg(t, L.a('sameman'), L.a('sameman') + 0.3) * (1 - seg(t, L.a('lean'), L.a('lean') + 0.3)), col: R, seed: 492 });
  label(c, 'वही चेहरा', 398, 302, 20, t, { k: seg(t, L.a('sameface'), L.a('sameface') + 0.3) * (1 - seg(t, L.a('lean'), L.a('lean') + 0.3)), col: R, seed: 493 });
  // his warning: red rings from his mouth towards you
  if (r.df && t > L.a('warn') && t < L.b('warn') + 0.3) for (let i = 0; i < 3; i++) stroke(c, circlePts(r.df.head[0] - 10, r.df.head[1] + 10, 18 + i * 14, 18 + i * 14, 2.3, 0.18, 8), t, { col: R, w: 2.2, seed: 495 + i, alpha: 0.5 + 0.5 * Math.abs(Math.sin(t * 8 - i)) });
  if (lit && t < L.a('lights') + 0.15) blackout(c, 0.5);   // the lights flicker back
}
function sRun(c, t, L) {
  const s0 = L.a('run') - 0.2, p = seg(t, s0, s0 + 0.4);
  line(c, [20, 140], [520, 140], t, { p, seed: 301 }); line(c, [30, 176], [510, 176], t, { p, seed: 302, w: 2.2 }); ground(c, t, p);
  for (let i = 0; i < 3; i++) { box(c, 34 + i * 108, 236, 84, 120, t, { p, seed: 511 + i, w: 2.4 }); shade(c, 37 + i * 108, 239, 78, 114, 0.8 * p); }
  box(c, 380, 290, 120, G - 290, t, { p, seed: 521, w: 3 }); line(c, [440, 290], [440, G], t, { p, seed: 522, w: 2.2 });
  const bad = t > L.a('pa2') - 0.1, wv = t > L.a('last') + 0.5 && t < L.b('name') + 0.2 ? 1 : 0;
  const shake = t > L.a('name') ? Math.sin(t * 70) * 2.5 : 0;
  c.save(); c.translate(shake, 0); speaker(c, 270, 156, t, p, wv, bad ? R : CH.chalk); c.restore();
  const run = E(t, L.a('run') + 0.2, L.b('run') - 0.1), x = lerp(70, 340, run);
  const f = stick(c, { x, y: G, h: 150, t, face: t > L.a('heart') ? 'worried' : 'o', look: t > L.a('last') + 0.4 ? -0.4 : 1, pose: run > 0 && run < 1 ? { walk: t * 12 } : (t > L.a('last') ? { armR: [0.9, 0.6] } : {}), seed: 221 });
  if (run > 0 && run < 1) stroke(c, [[x - 50, G - 90], [x - 26, G - 90]], t, { w: 2, seed: 531 }), stroke(c, [[x - 58, G - 70], [x - 30, G - 70]], t, { w: 2, seed: 532 });
  heart(c, x, G - 105, 8, t, seg(t, L.a('heart'), L.a('heart') + 0.3));
  const ex = L.w('pa2', 'अतिरिक्त', 2.4); label(c, '+1 यात्री', 170, 440, 32, t, { k: seg(t, ex - 0.1, ex + 0.25) * (1 - seg(t, L.a('name') - 0.2, L.a('name'))), col: R, seed: 541 });
  const nm = L.w('name', 'आपका', 1.0); label(c, 'आपका नाम', 170, 440, 32, t, { k: seg(t, nm - 0.1, nm + 0.25), col: R, seed: 542 });
}
function sTwist(c, t, L) {
  const s0 = L.a('empty2') - 0.15, p = seg(t, s0, s0 + 0.7);
  const zin = E(t, L.a('reflection'), L.b('refsmile')), zout = E(t, L.a('noone') - 0.1, L.a('noone') + 1.1), k = zin * (1 - zout), z = 1 + 1.1 * k;
  c.save(); c.translate(W / 2, 400); c.scale(z, z); c.translate(-lerp(W / 2, 398, k), -lerp(400, 360, k));   // the window comes to the centre
  const r = coachScene(c, t, { p, off: null,
    refl: { k: seg(t, L.a('reflection') + 0.2, L.a('reflection') + 1.0), face: t > L.a('mansmile') + 0.2 ? 'smile' : 'flat', grin: seg(t, L.a('refsmile') + 0.1, L.a('refsmile') + 0.5) } });
  c.restore();
  // ...but nobody is on the seat facing the window
  const nk = seg(t, L.a('noone') + 0.6, L.a('noone') + 1.2);
  if (nk > 0) { const g = c.createRadialGradient(130, 520, 6, 130, 520, 170); g.addColorStop(0, `rgba(245,200,76,${0.16 * nk})`); g.addColorStop(1, 'rgba(245,200,76,0)'); c.fillStyle = g; c.fillRect(0, 300, 320, 340);
    stick(c, { x: 130, y: G - 62, h: 150, t, face: 'flat', look: 1, pose: { sit: true }, seed: 221, col: CH.grey, alpha: 0.16 * nk }); question(c, 130, 380, 40, t, nk, R); }
}
const SCENES = [['hook', sHook], ['time', sTrain], ['empty', sCoach1], ['doors', sStation], ['look', sCoach2], ['run', sRun], ['empty2', sTwist]];

export default {
  slug: 'last-metro', title: 'अगर आपकी परछाई आपको पहचानने से इनकार कर दे तो?', titleOut: 0, noFadeIn: true, endCard: false,   // title = the cover text
  engine: 'eleven',
  bg: '#060607', vignette: 0.78, grain: 0.05,
  fonts: [{ family: 'Kalam', url: '/vendor/fonts/Kalam-Bold.ttf', weight: 700 }],
  subY: 700, subStyle: { mode: 'chalk', font: '"Kalam", "Nirmala UI", sans-serif', weight: 700, size: 24, words: 5, rows: 1, max: 470, active: '#e8574f', fill: '#ece8df', next: 'rgba(150,150,150,0.5)' },
  // ElevenLabs voices: `voice` = a voice name in your account (looked up once), or `voiceId` directly
  voices: {
    nar: { voice: 'young man', model: 'eleven_multilingual_v2', stability: 0.45, similarity: 0.8, style: 0.2, speed: 1.0 },   // the storyteller (designed on the website)
    dbl: { voice: 'young man', model: 'eleven_multilingual_v2', stability: 0.35, similarity: 0.8, style: 0.4, speed: 0.9 },   // the double (+ DARK fx)
    pa: { voiceId: 'XrExE9yKIg1WjnnlVkGX', model: 'eleven_multilingual_v2', stability: 0.75, similarity: 0.75, style: 0, speed: 0.95 },   // metro announcer (premade "Matilda") + PA fx
  },
  tighten: 0.4,
  music: { root: 38, scale: 'phrygian', prog: [0, 1, 0, 6], chord: 6, level: 0.055, bells: false, pulse: false, warmth: 480, duck: 0.55, attack: 2 },
  // the train: a low rumble (drone + wind) under the whole ride, the empty coach's room tone
  ambience: tl => [{ type: 'drone', from: 0, to: tl.total, gain: 0.5 }, { type: 'wind', from: 0, to: tl.total, gain: 0.18 }, { type: 'room', from: 0, to: tl.total, gain: 0.35 }],
  cover: { shot: 'ride', at: 0.657 },   // the reflection grinning while you sweat
  shots: [
    { id: 'ride', min: 0, lead: 0.1, tail: 1.0, gap: 0.18, oneTake: { tighten: 0.4 },   // gap: on top of the take's own short pauses
      vo: LINES,
      sfx: [
        [0.15, 'pop', { f: 1800, gain: 0.22 }],
        [s => s.lines[K.blink].a + 0.2, 'hit', { gain: 0.25 }],
        [s => s.lines[K.pa1].a - 0.6, 'pop', { f: 1250, gain: 0.3 }], [s => s.lines[K.pa1].a - 0.35, 'pop', { f: 940, gain: 0.3 }],   // the two-tone chime
        [s => s.lines[K.doors].a, 'door', {}], [s => s.lines[K.smile].a + 0.6, 'stinger', { gain: 0.45, root: 38 }],
        [s => s.lines[K.close].a + 0.3, 'door', {}], [s => s.lines[K.notyou].b, 'riser', { dur: 0.9, gain: 0.25 }],
        [s => s.lines[K.dark].a + 0.4, 'boom', { gain: 0.6 }], [s => s.lines[K.someone].a + 0.5, 'stinger', { gain: 0.6, root: 38 }],
        [s => s.lines[K.warn].a, 'whisper', { dur: 1.6, gain: 0.06 }], [s => s.lines[K.run].a + 0.4, 'steps', { n: 5, gap: 0.22, gain: 0.2 }],
        [s => s.lines[K.pa2].a - 0.6, 'pop', { f: 1250, gain: 0.3 }], [s => s.lines[K.pa2].a - 0.35, 'pop', { f: 940, gain: 0.3 }],
        [s => s.lines[K.heart].a, 'heartbeat', { n: 6, gap: 0.62, gain: 0.8 }], [s => s.lines[K.name].b + 0.1, 'boom', { gain: 0.7 }], [s => s.lines[K.name].b + 0.1, 'hit', { gain: 0.7 }],
        [s => s.lines[K.thistime].b, 'riser', { dur: 1.0, gain: 0.25 }], [s => s.lines[K.refsmile].a + 0.3, 'stinger', { gain: 0.6, root: 38 }],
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
        // the lights go out: only the reflection's red grin is left in the dark
        if (t > L.a('dark') + 0.35 && t < L.a('lights') && GR) {
          blackout(c, 1);
          const [hx, hy] = GR.head, k = seg(t, L.a('dark') + 0.6, L.a('dark') + 1.6), z = 1 + 2.2 * k, gl = c.createRadialGradient(hx, hy, 2, hx, hy, 90 * z * 0.5);
          gl.addColorStop(0, `rgba(232,87,79,${0.22 * k})`); gl.addColorStop(1, 'rgba(232,87,79,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
          c.save(); c.translate(hx, hy); c.scale(z, z); c.translate(-hx, -hy); grin(c, GR, t, -1, 0.8 + 0.2 * Math.sin(t * 5)); c.restore();
        }
        // your name... then black, before the empty coach
        if (t > L.b('name') + 0.1 && t < L.a('empty2') - 0.15) blackout(c, 1);
        const q = seg(t, L.a('ask'), L.a('ask') + 0.4);
        if (q > 0) { blackout(c, 0.6 * q); question(c, 270, 400, 72, t, q, R); }
      } },
  ],
};
