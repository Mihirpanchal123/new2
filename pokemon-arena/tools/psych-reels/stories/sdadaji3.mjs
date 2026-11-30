// रात 3 बजे वाले दादाजी — भाग 3/3 ("रखवाले"), the finale. Dadaji collapses from a week without sleep; that night the hall
// is empty and the thief finally comes in — until you do what Dadaji did (the light, the cough). Twist 1: every night an
// old man stood in the window — the one nobody believed. Twist 2: the thief says a woman in a green shawl always stood
// behind him; on CCTV he was always alone; Dadi's photo shows that shawl. The last shot: tonight's CCTV, and for a few
// frames, a second figure beside him. Shared pieces: dadaji.mjs.  Make it:  node make.mjs --reel=dadaji3
import { W, H, clamp, lerp, seg, ease, E, rng, mix, rgba, lin, rad, rr, ell, circ, poly, title, cam, cel, S, impact, bust, X, keys, blink, headPt, INK, wordAt, card, bigTitle, sky, S_,
  TAU, CORAL, AMBER, DADAJI, AARAV_B, MUMMY, THIEF, W_, pop, talk, view, NIGHT, DAY, LIT, PORCH, caneStick, dadiPhoto, chairShawl, hallSet, dadaFull, aaravFull, hooded, dadiGhost,
  nightVision, irLight, hud, motionBox, thumb, half, porchSet, latchClose, hospitalSet, mugshotBg, kitchenBg, mummy, darkCircles, makeSequence, prepLines, BASE } from '../dadaji.mjs';

const LINES = [
  { id: 'hook', text: 'हर रात 3:05 पर कोई आपके दरवाज़े पर आता था… और उसे सिर्फ़ एक बूढ़ा आदमी रोक रहा था।', gap: 0.3 },
  { id: 'fall', text: 'उसी सुबह, दादाजी कुर्सी से गिर पड़े।', gap: 0.2 },
  { id: 'doctor', text: 'डॉक्टर बोले… हफ़्ते भर से, ये ठीक से सोए ही नहीं।', gap: 0.5 },
  { id: 'hosp', text: 'उस रात, दादाजी अस्पताल में थे। हॉल में… कोई नहीं था।', gap: 0.4 },
  { id: 'you', text: 'सिवाय आपके।', gap: 0.4 },
  { id: 't305', text: '3:05…', gap: 0.3 },
  { id: 'khat', text: 'खट… खट… खट…', silent: true, dur: 2.2, times: [0.25, 0.95, 1.65], gap: 0.3 },
  { id: 'wire', text: 'कुंडी के बीच से, एक पतला तार अंदर सरका।', gap: 0.4 },
  { id: 'empty', text: 'आज हॉल ख़ाली था। उसे… इसी रात का इंतज़ार था।', gap: 0.5 },
  { id: 'shake', text: 'आपके हाथ काँप रहे थे। फिर आपने वही किया… जो दादाजी करते थे।', gap: 0.3 },
  { id: 'light', text: 'लाइट जलाई… और ज़ोर से खाँसे।', gap: 0.4 },
  { id: 'run', text: 'तार रुका। बाहर भागते क़दम… और फिर, पुलिस का सायरन।', gap: 0.3 },
  { id: 'caught', text: 'पकड़े गए आदमी ने बताया… वो सात रातों से, इस घर में घुसना चाह रहा था।', gap: 0.2 },
  { id: 'window', text: 'पर हर रात, खिड़की में एक बूढ़ा आदमी… उसे घूरता मिलता था।', gap: 0.6 },
  { id: 'vaham', text: 'वही बूढ़ा आदमी… जिसकी बात को, घर में सब वहम कहते थे।', gap: 0.8 },
  { id: 'morn', text: 'सुबह अस्पताल में, दादाजी ने आँखें खोलीं… और धीरे से पूछा…', gap: 0.3 },
  { id: 'asked', text: 'रात को… दरवाज़ा देखा था ना?', voice: 'dada', gap: 0.9 },
  { id: 'final', text: 'कुछ लोग हमें डराने नहीं… हमारी रखवाली करने जागते हैं।', gap: 0.8 },
  { id: 'more', text: 'पर चोर ने, एक बात और कही थी…', gap: 0.3 },
  { id: 'thief', text: 'वो बुड्ढा अकेला नहीं होता था। उसके पीछे हमेशा… एक औरत खड़ी रहती थी। हरी शॉल में।', voice: 'thief', gap: 0.8 },
  { id: 'alone', text: 'आपने हर रात की रिकॉर्डिंग देखी। दादाजी… हमेशा अकेले थे।', gap: 0.5 },
  { id: 'photo', text: 'और हॉल में, दादी की तस्वीर में… वही हरी शॉल थी।', gap: 0.8 },
  { id: 'closing', text: '…और ये कहानी अभी ख़त्म नहीं हुई।', gap: 0.4 },
  { id: 'ask', text: 'दादाजी के पीछे कौन था?\n1 = दादी\n2 = चोर का वहम', silent: true, nosub: true, dur: 3.8, gap: 0 },
];
const K = prepLines(LINES);

// ---------------------------------------------------------------- scenes (t = time in the reel, L = line times)
function sHook(c, t, L) {
  // split screen: CAM 02 (someone at the door) | CAM 01 (Dadaji, facing the door)
  const secs = 3 * 3600 + 5 * 60 + t;
  half(c, -1, -150, () => { porchSet(c, t, PORCH, {}); hooded(c, t, 282, 650, 300, {}); });
  half(c, 1, 140, () => { hallSet(c, t, NIGHT, { door: 1, clock: secs }); dadaFull(c, t, 262, 735, 258, { sway: true }); });
  nightVision(c, t);
  c.fillStyle = 'rgba(220,255,240,0.85)'; c.fillRect(W / 2 - 1.5, 0, 3, H);
  c.font = '700 15px Consolas, monospace'; c.textAlign = 'left'; c.fillText('CAM 02 • GATE', 20, 112); c.textAlign = 'right'; c.fillText('CAM 01 • HALL', 520, 112);
  c.textAlign = 'center'; c.font = '700 18px Consolas, monospace'; c.fillText('03:05', 135, 140); c.fillText('03:05', 405, 140);
  if (Math.floor(t * 1.6) % 2 === 0) { circ(c, 270, 170, 7); c.fillStyle = '#ff3b30'; c.fill(); }
  const out = 1 - seg(t, 3.4, 3.8);
  if (out > 0) { c.save(); c.globalAlpha = out; title(c, 'आख़िरी भाग', 270, 250, 34, { col: AMBER, max: 470 }); title(c, 'दरवाज़े पर कौन था?', 270, 312, 48, { col: CORAL, max: 490 }); c.restore(); }
}
function sFall(c, t, L) {
  // the same morning: his stick falls from the armchair, in slow motion
  const a = L.a('fall'), f = E(t, a + 0.4, a + 1.6, ease.in);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#ead9b8'], [1, '#bfa47c']]); c.fillRect(0, 0, W, H);
  cel(c, () => rr(c, 80, 260, 380, 520, 80), '#7a4a3a', '#5a3428', [10, 0], 3);
  cel(c, () => rr(c, -10, 760, W + 20, 220, 4), '#a8875e', '#8a6a46', [0, 8], 2.4);
  c.save(); c.translate(380, 770); c.rotate(lerp(-0.25, -1.45, f)); caneStick(c, [0, -360], [0, 0], 1.8); c.restore();
  if (f >= 1) { const k = Math.exp(-(t - a - 1.6) * 8); c.save(); c.translate(0, Math.sin(t * 60) * 4 * k); c.restore(); }
  cel(c, () => ell(c, 170, 800, 40, 12), '#3a2a24', '#2a1c18', [3, 0], 2);   // a slipper
}
function sHospital(c, t, L, warm = 0) {
  hospitalSet(c, t, { warm });
  const P = { x: 270, y: 470, s: 250, t, yaw: 0.1, tilt: -0.1, pitch: 0.1, face: X('neutral', { lidL: 0.04, lidR: 0.04, smile: -0.05 }), blink: 0 };
  bust(c, DADAJI, P); darkCircles(c, P, 1);
  cel(c, () => rr(c, 20, 700, 500, 300, 30), mix('#c9d4dc', '#efe2c8', warm), mix('#9aa8b2', '#c9b896', warm), [0, 8], 2.4);   // the blanket
}
function sDoctor(c, t, L) { sHospital(c, t, L); }
function sHosp(c, t, L) {
  const th = W_(L, 'hosp', 'हॉल', 2.0) - 0.15;
  if (t < th) { sHospital(c, t, L); c.fillStyle = 'rgba(4,8,16,0.45)'; c.fillRect(0, 0, W, H); return; }
  const secs = 3 * 3600 + (t - th);
  c.save(); view(c, { z: lerp(1.0, 1.06, E(t, th, L.b('hosp') + 0.6, ease.sine)), x: 270, y: 480 }); hallSet(c, t, NIGHT, { clock: secs }); c.restore();
  nightVision(c, t); hud(c, t, secs, { date: '18-11-2026' });
}
function sYou(c, t, L) {
  // you, alone in the dark hall, his stick against the wall behind you
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#121a28'], [1, '#06080e']]); c.fillRect(0, 0, W, H);
  c.fillStyle = rad(c, 420, 240, 10, 360, [[0, 'rgba(140,170,220,0.22)'], [1, 'rgba(140,170,220,0)']]); c.fillRect(0, 0, W, H);
  caneStick(c, [440, 300], [470, 960], 1.6);
  bust(c, AARAV_B, { x: 250, y: 430, s: 260, t, yaw: 0.25, pitch: 0.05, face: X('frustrated', { lookX: 0.6, lidL: 1.1, lidR: 1.1 }), blink: blink(t, 4) });
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = lin(c, 0, 0, W, 0, [[0, 'rgba(20,20,40,1)'], [0.6, 'rgba(160,170,200,1)'], [1, 'rgba(255,255,255,1)']]); c.fillRect(0, 0, W, H); c.restore();
}
function sLatch3(c, t, L) {
  const kA = L.a('khat'), wA = L.a('wire');
  const shake = t > kA && t < L.b('khat') + 0.2 ? 1 : 0, wire = E(t, W_(L, 'wire', 'तार', 1.6) - 0.3, L.b('wire') + 0.3);
  c.save(); view(c, { z: lerp(1, 1.2, E(t, wA, L.b('wire') + 0.4)), x: 200, y: 520 }); latchClose(c, t, { shake, wire }); c.restore();
  if (t < kA) bigTitle(c, '3:05', 270, 200, 70, pop(t, L.a('t305'), 0.3), CORAL);
}
function sEmpty(c, t, L) {
  const a = L.a('empty'), secs = 3 * 3600 + 5 * 60 + 14 + (t - a);
  c.save(); view(c, { z: lerp(1, 1.18, E(t, a, L.b('empty') + 0.5, ease.sine)), x: 380, y: 420 }); hallSet(c, t, NIGHT, { clock: secs, shake: 0.4 }); c.restore();
  nightVision(c, t); motionBox(c, t, 340, 270, 120, 270, 1);
  hud(c, t, secs, { date: '18-11-2026', zoom: 'AUDIO DETECTED' });
}
function sGrip(c, t, L) {
  // CCTV: you step into the middle of the hall with his stick; the light; the cough
  const a = L.a('shake'), tl = W_(L, 'light', 'लाइट', 0.3), tc = W_(L, 'light', 'खाँसे', 1.6), light = E(t, tl - 0.05, tl + 0.15, ease.out);
  const wk = E(t, a + 0.3, W_(L, 'shake', 'वही', 2.6), ease.inOut), jolt = Math.exp(-Math.max(0, t - tc) * 6) * (t > tc ? 1 : 0), secs = 3 * 3600 + 5 * 60 + 20 + (t - a);
  c.save(); view(c, { z: 1, x: 270, y: 480 });
  hallSet(c, t, NIGHT, { clock: secs, shake: t < tl ? 0.5 : 0 });
  aaravFull(c, t, lerp(90, 262, wk), lerp(860, 740, wk), 262, { walk: wk > 0.02 && wk < 0.98 ? 1 : 0, stick: true, expr: 'surprised', look: [1, -0.05], pose: { lean: 0.05 + jolt * 0.15, armF: [0.55, -0.35], handF: 'fist' } });
  c.restore();
  nightVision(c, t); irLight(c, light);
  hud(c, t, secs, { date: '18-11-2026' });
}
function sRun(c, t, L) {
  // CAM 02: the wire stops; he runs; then the police lights wash over the porch
  const a = L.a('run'), tr = W_(L, 'run', 'भागते', 0.9), ts = W_(L, 'run', 'पुलिस', 2.4), rk = E(t, tr - 0.2, tr + 0.9, ease.in), secs = 3 * 3600 + 5 * 60 + 31 + (t - a);
  c.save(); view(c, { z: 1, x: 270, y: 480 });
  porchSet(c, t, PORCH, { light: 1 });
  if (rk < 1) hooded(c, t, lerp(282, -160, rk), 650, 300, { flip: rk > 0 ? -1 : 1, walk: rk > 0 ? 1 : 0, run: true });
  c.restore();
  nightVision(c, t); irLight(c, 0.45);
  if (t > ts) { const ph = Math.floor(t * 4) % 2; c.fillStyle = rad(c, ph ? 0 : W, 500, 10, 520, [[0, ph ? 'rgba(255,40,40,0.5)' : 'rgba(50,110,255,0.5)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H); }
  hud(c, t, secs, { cam: 'CAM 02 • GATE', date: '18-11-2026' });
}
function sCaught(c, t, L) {
  mugshotBg(c, t, { flash: true });
  bust(c, THIEF, { x: 270, y: 430, s: 260, t, yaw: -0.15, pitch: 0.12, face: X('annoyed', { lookX: -0.3, lookY: 0.3 }), blink: blink(t, 5) });
  cel(c, () => rr(c, 150, 760, 240, 90, 6), '#1a1c22', '#101216', [0, 4], 2.4);
  c.font = '700 22px Consolas, monospace'; c.fillStyle = '#e8eef5'; c.textAlign = 'center'; c.fillText('FIR 0318 / 26', 270, 798); c.fillText('18-11-2026', 270, 830);
}
function sWindow(c, t, L) {
  // what he saw every night, from outside: an old man in the lit window, staring back
  const a = L.a('window'), sil = seg(t, W_(L, 'window', 'बूढ़ा', 1.8) - 0.3, W_(L, 'window', 'बूढ़ा', 1.8) + 0.4);
  c.save(); view(c, { z: lerp(1.15, 1.45, E(t, a, L.b('window') + 0.6, ease.sine)), x: 190, y: 400 });
  porchSet(c, t, PORCH, { light: 0.7, silhouette: sil });
  c.restore();
  nightVision(c, t); irLight(c, 0.3);
  hud(c, t, 3 * 3600 + 5 * 60 + (t - a), { cam: 'CAM 02 • GATE', date: '12-11-2026' });
}
function sVaham(c, t, L) {
  // the line nobody listened to (part 1), struck out
  c.fillStyle = '#0a0b10'; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = 0.45; c.filter = 'grayscale(1) blur(1px)'; kitchenBg(c); mummy(c, { x: 200, y: 430, s: 230, t, yaw: 0.35, face: X('grin', { lookX: 0.6, smile: 0.7 }), blink: 0 }); c.restore();
  c.fillStyle = 'rgba(6,6,10,0.55)'; c.fillRect(0, 0, W, H);
  const v = W_(L, 'vaham', 'वहम', 2.6);
  card(c, 270, 300, '"पापाजी को वहम होता है…"', pop(t, L.a('vaham') + 0.2, 0.4), { size: 24, rot: -0.03, x: seg(t, v - 0.1, v + 0.4) });
}
function sMorn(c, t, L) {
  // morning in the hospital: he opens his eyes, and asks
  const a = L.a('morn'), open = E(t, W_(L, 'morn', 'आँखें', 1.8) - 0.1, W_(L, 'morn', 'आँखें', 1.8) + 0.8), sA = L.a('asked');
  hospitalSet(c, t, { warm: 1 });
  const f = keys([[a, X('neutral', { lidL: 0.04, lidR: 0.04 })], [W_(L, 'morn', 'आँखें', 1.8), X('neutral', { lidL: 0.7, lidR: 0.7, lookX: 0.4, lookY: 0.1 }), 0.8], [sA - 0.2, X('neutral', { lidL: 0.75, lidR: 0.75, lookX: 0.5, smile: 0.25 }), 0.5]], t);
  c.save(); view(c, { z: lerp(1, 1.12, E(t, a, L.b('asked') + 0.6, ease.sine)), x: 270, y: 470 });
  const P = { x: 270, y: 470, s: 250, t, yaw: lerp(0.1, 0.3, open), tilt: -0.1, pitch: 0.08, face: f, open: talk(t, L, 'asked') * 0.7, blink: open > 0.9 ? blink(t, 12) : 0 };
  bust(c, DADAJI, P); darkCircles(c, P, 0.6);
  cel(c, () => rr(c, 20, 700, 500, 300, 30), '#efe2c8', '#c9b896', [0, 8], 2.4);
  c.restore();
}
function sFinal(c, t, L) {
  // dawn in the hall: his stick, leaning by the main door
  const a = L.a('final');
  c.save(); view(c, { z: lerp(1.3, 1.6, E(t, a - 0.2, L.b('final') + 0.8, ease.sine)), x: 400, y: 400 });
  hallSet(c, t, LIT, { door: 0, clock: 6 * 3600 + 10 * 60, day: true });
  caneStick(c, [338, 330], [348, 522], 1.1);
  c.restore();
  c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(255,200,130,0.18)'; c.fillRect(0, 0, W, H); c.restore();
  c.fillStyle = rad(c, W / 2, H / 2, 160, 620, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(20,10,4,0.6)']]); c.fillRect(0, 0, W, H);
}
function sThief(c, t, L) {
  // the music drops: the thief's eyes, close
  const a = L.a('more'), z = lerp(1.0, 1.9, E(t, L.a('thief') - 0.4, L.a('thief') + 0.6, ease.inOut));
  mugshotBg(c, t, {}); c.fillStyle = 'rgba(4,6,12,0.45)'; c.fillRect(0, 0, W, H);
  c.save(); cam(c, { z, x: 270, y: 400 });
  bust(c, THIEF, { x: 270, y: 430, s: 260, t, yaw: -0.05, pitch: 0.05, face: X('neutral', { lookX: 0, lookY: 0, lidL: 0.85, lidR: 0.85, browIn: 0.5 }), open: talk(t, L, 'thief') * 0.6, blink: blink(t, 9) });
  c.restore();
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = lin(c, 0, 0, W, 0, [[0, 'rgba(255,255,255,1)'], [0.5, 'rgba(140,150,180,1)'], [1, 'rgba(20,24,40,1)']]); c.fillRect(0, 0, W, H); c.restore();
  const sh = W_(L, 'thief', 'शॉल', 4.6);
  if (t > sh - 0.15) bigTitle(c, 'हरी शॉल', 270, 200, 54, pop(t, sh - 0.15, 0.35), '#6fbf86');
}
function sAlone(c, t, L) {
  // every night's recording: Dadaji, alone, every time
  c.fillStyle = '#05080a'; c.fillRect(0, 0, W, H);
  const days = ['12', '13', '14', '15', '16', '17'];
  days.forEach((d, i) => {
    const k = pop(t, L.a('alone') + i * 0.35, 0.3); if (k <= 0) return;
    const x = 30 + (i % 2) * 250, y = 150 + Math.floor(i / 2) * 200;
    c.save(); c.globalAlpha = k; thumb(c, x, y, 230, 180, () => { hallSet(c, t, NIGHT, { door: 1, clock: 3 * 3600 }); dadaFull(c, t + i, 262, 735, 258, { sway: true }); });
    c.font = '700 14px Consolas, monospace'; c.fillStyle = '#9dffd0'; c.textAlign = 'left'; c.fillText(`${d}-11 • 03:05`, x + 8, y + 18); c.restore();
  });
  nightVision(c, t);
  const al = W_(L, 'alone', 'अकेले', 3.2);
  bigTitle(c, 'हमेशा अकेले', 270, 90, 40, pop(t, al - 0.1, 0.35), '#fff');
}
function sPhoto(c, t, L) {
  // Dadi's photo, close: the same green shawl
  const a = L.a('photo'), z = lerp(1, 1.3, E(t, a - 0.2, L.b('photo') + 0.8, ease.sine));
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2a2420'], [1, '#100c0a']]); c.fillRect(0, 0, W, H);
  c.fillStyle = rad(c, 270, 380, 10, 400, [[0, 'rgba(255,210,150,0.3)'], [1, 'rgba(255,210,150,0)']]); c.fillRect(0, 0, W, H);
  c.save(); cam(c, { z, x: 270, y: lerp(400, 470, E(t, a, L.b('photo'))) }); dadiPhoto(c, 140, 200, 260, 350, LIT); c.restore();
}
function sGhost(c, t, L) {
  // tonight, 3:00: Dadaji is home and on guard again... and for a few frames, someone stands beside him
  const a = L.a('closing'), secs = 3 * 3600 + (t - a), g = a + 1.35, ghost = t > g && t < g + 0.09;
  c.save(); view(c, { z: 1.04, x: 270, y: 480 });
  hallSet(c, t, NIGHT, { door: 1, clock: secs });
  if (ghost) dadiGhost(c, t, 200, 728, 245, 0.55);
  dadaFull(c, t, 262, 735, 258, { sway: true });
  c.restore();
  nightVision(c, t);
  if (ghost) { const r = rng(Math.floor(t * 60)); for (let i = 0; i < 10; i++) { c.fillStyle = `rgba(200,255,230,${0.2 * r()})`; c.fillRect(0, r() * H, W, 2 + r() * 6); } }
  hud(c, t, secs, { date: '24-11-2026' });
}
const SCENES = [['hook', sHook], ['fall', sFall], ['doctor', sDoctor], ['hosp', sHosp], ['you', sYou], ['t305', sLatch3], ['empty', sEmpty], ['shake', sGrip],
  ['run', sRun], ['caught', sCaught], ['window', sWindow], ['vaham', sVaham], ['morn', sMorn], ['final', sFinal], ['more', sThief], ['alone', sAlone], ['photo', sPhoto], ['closing', sGhost]];

// ---------------------------------------------------------------- the reel
const wS = (s, id, word, fb) => wordAt(s.lines[K[id]], word, fb);
export default {
  ...BASE,
  slug: 'dadaji-3am-3', title: 'दादाजी सही थे…',   // the cover text
  ambience: tl => { const Sh = tl.at(0), T = Sh.start, at = id => T + Sh.lines[K[id]].a; return [
    { type: 'drone', from: 0, to: at('final'), gain: 0.42 }, { type: 'room', from: 0, to: tl.total, gain: 0.28 },
    { type: 'night', from: 0, to: at('fall'), gain: 0.3 }, { type: 'clock', from: at('hosp'), to: at('caught'), gain: 0.2 },
    { type: 'birds', from: at('morn'), to: at('more'), gain: 0.2 }, { type: 'drone', from: at('more'), to: tl.total, gain: 0.45 },
    { type: 'clock', from: at('closing'), to: tl.total, gain: 0.2 }]; },
  cover: 5.0,
  shots: [
    { id: 'd3', min: 0, lead: 0.1, tail: 0.5, gap: 0.05, oneTake: { tighten: 0.45 },
      vo: LINES,
      sfx: [
        [0.04, 'impact', { gain: 0.35 }], [0.14, 'knock', { gain: 0.55, f: 120 }],                       // the signature: a low hit + one knock
        [s => s.lines[K.fall].a + 1.6, 'thud', { gain: 0.6 }], [s => s.lines[K.fall].a + 1.7, 'knock', { f: 500, gain: 0.3 }],
        [s => s.lines[K.doctor].a, 'tick', { n: 6, gap: 0.6, gain: 0.08 }],
        [s => s.lines[K.you].a, 'heartbeat', { n: 3, gap: 0.7, gain: 0.5 }],
        [s => s.lines[K.t305].a, 'tick', { n: 2, gap: 0.5, gain: 0.25 }],
        ...[0.25, 0.95, 1.65].flatMap(d => [[s => s.lines[K.khat].a + d, 'lock', { gain: 1 }], [s => s.lines[K.khat].a + d, 'knock', { f: 300, gain: 0.5 }]]),
        [s => wS(s, 'wire', 'तार', 1.6) - 0.2, 'scribble', { n: 8, gain: 0.12 }], [s => wS(s, 'wire', 'सरका', 2.6), 'metal', { gain: 0.06, len: 0.4, pitch: 2 }],
        [s => s.lines[K.empty].a, 'drone', { dur: 3, gain: 0.3 }],
        [s => s.lines[K.shake].a, 'heartbeat', { n: 5, gap: 0.55, gain: 0.6 }], [s => s.lines[K.shake].a + 0.4, 'steps', { n: 4, gap: 0.5, gain: 0.12 }],
        [s => wS(s, 'light', 'लाइट', 0.3) - 0.05, 'tap', { f: 1500, gain: 0.6 }],
        [s => wS(s, 'light', 'खाँसे', 1.6), 'smear', { f: 900, dur: 0.18, gain: 0.35 }], [s => wS(s, 'light', 'खाँसे', 1.6) + 0.25, 'smear', { f: 800, dur: 0.16, gain: 0.3 }],
        [s => wS(s, 'run', 'भागते', 0.9) - 0.1, 'run', { n: 6, gain: 0.3 }],
        [s => wS(s, 'run', 'पुलिस', 2.4), 'riser', { dur: 1.2, gain: 0.15 }],
        [s => s.lines[K.caught].a, 'camera', { gain: 0.5 }],
        [s => wS(s, 'window', 'बूढ़ा', 1.8) - 0.2, 'stinger', { gain: 0.4, root: 38 }],
        [s => wS(s, 'vaham', 'वहम', 2.6), 'scribble', { n: 6, gain: 0.2 }],
        [s => s.lines[K.morn].a, 'piano', { notes: [50, 57, 62], gap: 0.7, gain: 0.45 }],
        [s => s.lines[K.final].a, 'piano', { notes: [55, 62, 67], gap: 0.8, gain: 0.45 }],
        [s => s.lines[K.more].a - 0.1, 'impact', { gain: 0.35 }],
        [s => wS(s, 'thief', 'शॉल', 4.6) - 0.15, 'stinger', { gain: 0.55, root: 38 }],
        [s => s.lines[K.alone].a, 'tick', { n: 6, gap: 0.35, gain: 0.2 }],
        [s => s.lines[K.photo].a + 0.3, 'drone', { dur: 3, gain: 0.25 }],
        [s => s.lines[K.closing].a + 1.35, 'whisper', { dur: 0.6, gain: 0.08 }], [s => s.lines[K.closing].a + 1.35, 'glitch', { gain: 0.35 }],
        [s => s.lines[K.ask].a, 'pop', { f: 520, gain: 0.2 }],
      ],
      draw: makeSequence(K, SCENES, { part: 3, next: 'पूरी कहानी: भाग 1 • 2 • 3' }) },
  ],
};
export { LINES, K };
