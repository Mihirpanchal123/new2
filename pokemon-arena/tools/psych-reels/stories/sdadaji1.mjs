// रात 3 बजे वाले दादाजी — भाग 1/3 ("हर रात 3 बजे"). A 3-part Hindi psychological-horror series in the cinematic
// cel-shaded night look (adult.mjs full bodies + face.mjs close-ups; no chalk). Script: the v2 script from PLAYBOOK.md §12
// (hook on frame 1, plants: the gate camera, the stick, facing the door, "वहम", Dadi's photo + green shawl).
// Make it:  node make.mjs --reel=dadaji1      (stills only: --stills=2,10,20,30,40,50,60)
// Shared pieces (cast, house, CCTV look, sequencer): dadaji.mjs.
import { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, rr, ell, circ, poly, title, cam, person, walk, handAt, cel, S, phone, impact, bust, X, keys, blink, headPt, INK, wordAt, card, bigTitle, sky, S_,
  TAU, CORAL, AMBER, TEAL, SHAWL, DADAJI, AARAV_B, MUMMY, W_, pop, talk, view, hms, NIGHT, DAY, caneStick, dadiPhoto, chairShawl, windowSet, mainDoor, wallClock, hallSet, dadaFull,
  nightVision, hud, motionBox, makeSequence } from '../dadaji.mjs';

// ---------------------------------------------------------------- the script (v2, part 1)
const LINES = [
  { id: 'hook', text: 'आपने घर में नया CCTV लगवाया… और हर रात ठीक 3 बजे, उसमें आपके दादाजी खड़े दिखते हैं।', gap: 0.2 },
  { id: 'cant', text: 'वो दादाजी… जो दो साल से, बिना सहारे चल भी नहीं सकते।', gap: 0.5 },
  { id: 'cams', text: 'कैमरे कॉलोनी की चोरियों के बाद लगे थे। एक हॉल में… एक गेट पर।', gap: 0.16 },
  { id: 'first', text: 'पहली रात, आपने यूँ ही फ़ोन पर हॉल वाला कैमरा खोला।', gap: 0.2 },
  { id: 't259', text: '2:59… हॉल ख़ाली था।', gap: 0.5 },
  { id: 't300', text: '3 बजे… दादाजी के कमरे का दरवाज़ा, धीरे से खुला।', gap: 0.4 },
  { id: 'walk', text: 'वो छड़ी के सहारे, काँपते हुए आए… और हॉल के बीच में रुक गए।', gap: 0.2 },
  { id: 'face', text: 'चेहरा… मेन दरवाज़े की तरफ़। बीस मिनट तक, बिना हिले।', gap: 0.5 },
  { id: 'morning', text: 'सुबह आपने पूछा, तो मम्मी हँसकर बोलीं…', gap: 0.1 },
  { id: 'vaham', text: 'पापाजी को आजकल वहम होता है… कहते हैं, रात को दरवाज़े पर कोई आता है।', voice: 'mom', gap: 0.4 },
  { id: 'silent', text: 'दादाजी ने कुछ नहीं कहा। बस इतना…', gap: 0.2 },
  { id: 'sleep', text: 'सो जाओ बेटा… रात को जागना ठीक नहीं।', voice: 'dada', gap: 0.6 },
  { id: 'third', text: 'तीसरी रात… 3 बजे, वो फिर आए।', gap: 0.3 },
  { id: 'turn', text: 'पर इस बार… वो धीरे-धीरे मुड़े, और सीधे कैमरे में देखा।', gap: 0.8 },
  { id: 'finger', text: 'और होंठों पर, उंगली रख दी।', gap: 0.3 },
  { id: 'shh', text: 'श्श्श…', silent: true, dur: 1.4, gap: 0.5 },
  { id: 'closing', text: '…और ये कहानी अभी ख़त्म नहीं हुई।', gap: 0.3 },
  { id: 'ask', text: 'आप होते तो?\n1 = दादाजी से पूछते\n2 = ख़ुद रात को जागते', silent: true, nosub: true, dur: 3.6, gap: 0 },
];
// the one-take voice already breathes between lines: short beats to 30%, dramatic pauses to 60%
LINES.forEach(l => { if (l.gap && !l.silent) l.gap = +(l.gap * (l.gap <= 0.4 ? 0.3 : 0.6)).toFixed(2); });
const K = {}; LINES.forEach((l, i) => { K[l.id] = i; });

// ---------------------------------------------------------------- scenes (t = time in the reel, L = line times)
function sHook(c, t, L) {
  const z = lerp(1, 1.07, E(t, 0, L.b('hook'), ease.sine));
  c.save(); view(c, { z, x: 270, y: 560 });
  hallSet(c, t, NIGHT, { clock: 3 * 3600 + t });
  dadaFull(c, t, 262, 735, 258, { sway: true });
  c.restore();
  nightVision(c, t);
  motionBox(c, t, 196, 448, 140, 300, 1);
  hud(c, t, 3 * 3600 + 2 + t);
  // the hook text: on screen from the very first frame
  const out = 1 - seg(t, 3.4, 3.8);
  if (out > 0) { c.save(); c.globalAlpha = out; title(c, 'रात 3:00 बजे…', 270, 250, 50, { col: '#ffffff', max: 470 }); title(c, 'दादाजी?', 270, 318, 58, { col: CORAL, max: 470 }); c.restore(); }
}
function sCant(c, t, L) {
  const a = L.a('cant'), z = lerp(1.0, 1.16, E(t, a - 0.2, L.b('cant') + 0.5, ease.sine));
  sky(c, '#151a28', '#090b12');
  c.save(); view(c, { z, x: 250, y: 520 });
  c.fillStyle = rad(c, 90, 360, 10, 420, [[0, rgba(AMBER, 0.42)], [1, rgba(AMBER, 0)]]); c.fillRect(0, 0, W, H);
  // the side table: the lamp, his glasses, a glass of water
  cel(c, () => rr(c, 10, 560, 160, 400, 6), '#5a3c28', '#3e2a1c', [6, 0], 2.2);
  cel(c, () => { c.beginPath(); c.moveTo(50, 400); c.lineTo(130, 400); c.lineTo(150, 470); c.lineTo(30, 470); c.closePath(); }, '#f6cf86', '#d9a95a', [6, 0], 2.2);
  cel(c, () => rr(c, 84, 470, 12, 70, 3), '#c9a46a', '#a08050', [2, 0], 1.8);
  cel(c, () => rr(c, 60, 538, 60, 22, 4), '#c9a46a', '#a08050', [0, 4], 1.8);
  for (const d of [0, 34]) { ell(c, 52 + d, 548, 14, 9); c.lineWidth = 2; c.strokeStyle = '#5a4632'; c.stroke(); }
  // the bed: a white sheet, the edge of a pillow
  cel(c, () => rr(c, 190, 600, 400, 360, 14), '#e7e2d6', '#b9b2a2', [0, 10], 2.4);
  cel(c, () => rr(c, 330, 560, 230, 70, 30), '#f2eee4', '#c9c2b2', [0, 8], 2.2);
  c.strokeStyle = 'rgba(120,110,95,0.35)'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(220 + i * 70, 640); c.quadraticCurveTo(250 + i * 70, 700, 230 + i * 70, 780); c.stroke(); }
  // the walking stick, leaning on the bed (the motif)
  caneStick(c, [262, 330], [214, 720], 1.5);
  c.restore();
  c.fillStyle = rad(c, W / 2, H / 2, 160, 620, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(4,6,12,0.7)']]); c.fillRect(0, 0, W, H);
}
function sCams(c, t, L) {
  const a = L.a('cams'), tHall = W_(L, 'cams', 'हॉल', 2.6) - 0.15, tGate = W_(L, 'cams', 'गेट', 3.8) - 0.15;
  if (t < tHall) {
    // the colony at night: two houses were robbed
    sky(c, '#0d1830', '#1c2a46', 0, 600);
    for (let i = 0; i < 40; i++) { const r = rng(i * 11); c.fillStyle = `rgba(255,255,255,${0.3 + 0.3 * Math.sin(t * 2 + i)})`; c.fillRect(r() * W, r() * 380, 1.5, 1.5); }
    const houses = [[-10, 470, 150, 230, '#40506a'], [140, 450, 130, 250, '#4a5874'], [270, 480, 150, 220, '#3c4a62'], [420, 455, 140, 245, '#465470']];
    houses.forEach(([x, y, w, h, col], i) => {
      cel(c, () => rr(c, x, y, w, h, 2), col, S(col, 0.4), [8, 0], 2.2);
      cel(c, () => { c.beginPath(); c.moveTo(x - 8, y); c.lineTo(x + w / 2, y - 50); c.lineTo(x + w + 8, y); c.closePath(); }, '#2a3448', '#1c2434', [6, 0], 2.2);
      for (let r2 = 0; r2 < 2; r2++) for (let k = 0; k < 2; k++) { const lit = (i + r2 + k) % 3 === 0; c.fillStyle = lit ? '#f6c46a' : '#1a2234'; c.fillRect(x + 22 + k * (w - 70), y + 40 + r2 * 80, 26, 34); c.strokeStyle = INK; c.lineWidth = 1.6; c.strokeRect(x + 22 + k * (w - 70), y + 40 + r2 * 80, 26, 34); }
    });
    c.fillStyle = lin(c, 0, 700, 0, H, [[0, '#2a2a30'], [1, '#141418']]); c.fillRect(0, 700, W, H);
    c.fillStyle = rad(c, 470, 520, 4, 160, [[0, 'rgba(255,200,110,0.35)'], [1, 'rgba(255,200,110,0)']]); c.fillRect(300, 360, 340, 340);
    const tk = W_(L, 'cams', 'चोरियों', 1.2);
    card(c, 205, 420, 'चोरी!', pop(t, tk - 0.1), { size: 22, bg: CORAL, col: '#fff', rot: -0.08 });
    card(c, 490, 425, 'चोरी!', pop(t, tk + 0.15), { size: 22, bg: CORAL, col: '#fff', rot: 0.07 });
    return;
  }
  if (t < tGate) {
    // the hall camera: a white dome high in the corner, its red light blinking
    sky(c, NIGHT.wall, mix(NIGHT.wall, '#000', 0.4));
    poly(c, [[0, 0], [270, 140], [270, H], [0, H]]); c.fillStyle = mix(NIGHT.wall, '#000', 0.12); c.fill();
    poly(c, [[0, 0], [W, 0], [W, 40], [270, 140]]); c.fillStyle = NIGHT.ceil; c.fill();
    const s = 1 + 0.06 * ease.back(pop(t, tHall, 0.4));
    c.save(); c.translate(270, 190); c.scale(s, s);
    cel(c, () => rr(c, -70, -50, 140, 24, 8), '#e9ecef', '#b8bec6', [0, 6], 2.4);
    cel(c, () => { c.beginPath(); c.arc(0, -26, 62, 0, Math.PI); c.closePath(); }, '#2a3040', '#171b26', [8, 0], 2.4);
    circ(c, 8, 4, 16); c.fillStyle = '#0a0c12'; c.fill(); circ(c, 3, -1, 5); c.fillStyle = 'rgba(160,200,255,0.6)'; c.fill();
    if (Math.floor(t * 2) % 2 === 0) { circ(c, -36, -12, 5); c.fillStyle = '#ff3b30'; c.fill(); c.fillStyle = rad(c, -36, -12, 1, 26, [[0, 'rgba(255,60,48,0.5)'], [1, 'rgba(255,60,48,0)']]); c.fillRect(-70, -46, 70, 70); }
    c.restore();
    bigTitle(c, 'हॉल', 270, 420, 46, pop(t, tHall, 0.35), '#fff');
    return;
  }
  // the gate camera: small, outside, half in shadow (the camera nobody will ever check)
  sky(c, '#0a1222', '#141c2c');
  for (let i = 0; i < 9; i++) cel(c, () => rr(c, 70 + i * 46, 470, 10, 400, 3), '#2a3140', '#1a1f2a', [3, 0], 1.8);
  cel(c, () => rr(c, 60, 470, 430, 16, 3), '#2a3140', '#1a1f2a', [0, 4], 1.8); cel(c, () => rr(c, 60, 640, 430, 12, 3), '#2a3140', '#1a1f2a', [0, 4], 1.8);
  cel(c, () => rr(c, 400, 250, 110, 650, 4), '#4a4f5c', '#30343e', [10, 0], 2.4);
  c.save(); c.translate(440, 300); c.rotate(0.35);
  cel(c, () => rr(c, -10, -12, 64, 24, 6), '#c9ced6', '#9aa0aa', [0, 5], 2);
  circ(c, 54, 0, 8); c.fillStyle = '#0a0c12'; c.fill(); c.restore();
  c.fillStyle = 'rgba(2,4,10,0.55)'; c.fillRect(0, 0, W, H);
  bigTitle(c, 'गेट', 270, 420, 34, pop(t, tGate, 0.35) * 0.75, '#9aa6b8');
}
function sBed(c, t, L) {
  const a = L.a('first');
  sky(c, '#0d1322', '#06080f');
  cel(c, () => rr(c, 40, 250, 460, 340, 22), '#3a2c2a', '#261c1a', [0, 8], 2.4);
  cel(c, () => rr(c, 70, 400, 400, 170, 40), '#cfd6e0', '#8f99a8', [0, 10], 2.2);
  const f = keys([[a, X('listen', { lookX: 0.05, lookY: 0.75, lidL: 0.75, lidR: 0.75 })], [W_(L, 'first', 'कैमरा', 2.4), X('hmm', { lookX: 0, lookY: 0.75 }), 0.4]], t);
  bust(c, AARAV_B, { x: 270, y: 420, s: 250, t, yaw: 0.1, pitch: 0.25, tilt: -0.03, face: f, blink: blink(t, 3) });
  // the phone lights his face from below
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = lin(c, 0, 150, 0, 900, [[0, 'rgba(30,30,60,1)'], [0.55, 'rgba(120,130,170,1)'], [1, 'rgba(255,255,255,1)']]); c.fillRect(0, 0, W, H); c.restore();
  c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = rad(c, 270, 900, 20, 520, [[0, 'rgba(90,220,190,0.45)'], [1, 'rgba(90,220,190,0)']]); c.fillRect(0, 0, W, H); c.restore();
  phone(c, 270, 870, 150, (p, sw, sh) => {
    p.fillStyle = '#06110e'; p.fillRect(0, 0, sw, sh);
    const on = pop(t, W_(L, 'first', 'कैमरा', 2.4) - 0.2, 0.4);
    p.fillStyle = `rgba(110,220,180,${0.25 + 0.35 * on})`; p.fillRect(sw * 0.06, sh * 0.2, sw * 0.88, sh * 0.32);
    p.font = `700 ${sw * 0.09}px Consolas, monospace`; p.fillStyle = '#9dffd0'; p.textAlign = 'center'; p.fillText(on > 0.5 ? 'CAM 01 • HALL' : 'CONNECTING…', sw / 2, sh * 0.62);
    if (Math.floor(t * 1.6) % 2 === 0) { circ(p, sw * 0.14, sh * 0.25, sw * 0.03); p.fillStyle = '#ff3b30'; p.fill(); }
  }, { rot: -0.05 });
}
function sNight(c, t, L) {
  // the clock: 2:59:5x reaches 3:00:00 as the 3 o'clock line starts; then 20 minutes fly past on "बीस मिनट"
  const t300 = L.a('t300'), base = 3 * 3600 - t300, ffA = W_(L, 'face', 'बीस', 1.8) - 0.1, ffB = L.b('face') + 0.3;
  const ff = seg(t, ffA, ffB), secs = base + t + ff * 20 * 60;
  const open = E(t, W_(L, 't300', 'दरवाज़ा', 1.4) - 0.2, W_(L, 't300', 'दरवाज़ा', 1.4) + 1.4, ease.inOut);
  const appear = seg(t, W_(L, 't300', 'खुला', 2.6) - 0.1, W_(L, 't300', 'खुला', 2.6) + 0.8);
  const stopAt = W_(L, 'walk', 'रुक', 3.6), wk = E(t, L.a('walk') - 0.2, stopAt, ease.inOut);
  const x = lerp(78, 262, wk), y = lerp(600, 735, wk), h = lerp(212, 258, wk), stepping = t > L.a('walk') - 0.2 && t < stopAt ? 1 : 0;
  // the camera's digital zoom drifts to him and the door on "चेहरा"
  const zk = E(t, L.a('face') - 0.2, L.a('face') + 1.2, ease.inOut) * (1 - E(t, ffA, ffA + 0.5));
  c.save(); view(c, { z: lerp(1, 1.22, zk), x: lerp(270, 330, zk), y: lerp(560, 560, zk) });
  hallSet(c, t, NIGHT, { door: open, clock: secs });
  if (appear > 0) dadaFull(c, t, x, y, h, { walk: stepping, alpha: appear, look: [1, 0.1], sway: !stepping });
  c.restore();
  nightVision(c, t);
  if (appear > 0.5) motionBox(c, t, x - 70 * h / 258, y - 290 * h / 258, 140 * h / 258, 300 * h / 258, ff > 0 ? 0 : 1);
  hud(c, t, secs, { ff: ff > 0 && ff < 1 ? 1 : 0, zoom: zk > 0.3 ? 'ZOOM x2' : null });
}
function sMorning(c, t, L) {
  const tv = L.a('vaham') - 0.15;
  if (t < tv) {
    // morning, the same hall in daylight: his stick lies by the main door
    const z = lerp(1, 1.4, E(t, L.a('morning') - 0.2, tv, ease.inOut));
    c.save(); view(c, { z, x: lerp(270, 400, E(t, L.a('morning') - 0.2, tv)), y: lerp(560, 540, E(t, L.a('morning') - 0.2, tv)) });
    hallSet(c, t, DAY, { day: true, clock: 8 * 3600 + 10 * 60, stickOnFloor: true });
    c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(255,236,190,0.25)'; poly(c, [[240, 240], [324, 240], [520, 960], [170, 960]]); c.fill(); c.restore();
    c.restore();
    return;
  }
  // the kitchen: Mummy laughs it off; Dadaji in the background, looking down
  c.fillStyle = '#efe4cc'; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(160,140,110,0.35)'; c.lineWidth = 1.5; for (let x = 0; x < W; x += 54) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 600); c.stroke(); } for (let y = 0; y < 600; y += 54) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  cel(c, () => rr(c, 330, 90, 170, 170, 6), '#bfe0f0', '#9cc4d8', [0, 0], 2.4); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(340, 100, 60, 150);
  cel(c, () => rr(c, 20, 140, 220, 14, 3), '#8a5a34', '#653f22', [0, 4], 2);
  for (let i = 0; i < 4; i++) cel(c, () => circ(c, 50 + i * 50, 122, 18), '#c9ced6', '#9aa0aa', [4, 0], 1.8);
  cel(c, () => rr(c, -10, 600, W + 20, 380, 4), '#8a6a4a', '#6a4e34', [0, 10], 2.4);
  c.save(); c.filter = 'blur(1.6px)';
  bust(c, DADAJI, { x: 430, y: 430, s: 150, t, yaw: -0.35, pitch: 0.3, face: X('neutral', { lookY: 0.8, lookX: -0.2, lidL: 0.7, lidR: 0.7, smile: -0.1 }), blink: blink(t, 5) });
  c.restore();
  const P = { x: 190, y: 420, s: 250, t, yaw: 0.35, tilt: 0.04 + Math.sin(t * 9) * 0.01 * clamp(talk(t, L, 'vaham') * 2), face: X('grin', { lookX: 0.6, smile: 0.7 }), open: talk(t, L, 'vaham'), blink: blink(t, 7) };
  const [ux, uy] = headPt(MUMMY, P, -0.3, -0.36); cel(c, () => circ(c, ux - 12, uy - 4, P.s * 0.15), MUMMY.hair, S(MUMMY.hair, 0.4), [4, 0], 2.4);   // the bun, behind her head
  bust(c, MUMMY, P);
  const [bx, by] = headPt(MUMMY, P, 0, -0.17); circ(c, bx, by, P.s * 0.018); c.fillStyle = '#c0262d'; c.fill();
}
function sDada(c, t, L) {
  const a = L.a('silent'), s0 = L.a('sleep');
  sky(c, '#141018', '#07060a');
  c.fillStyle = rad(c, 50, 320, 10, 460, [[0, rgba(AMBER, 0.38)], [1, rgba(AMBER, 0)]]); c.fillRect(0, 0, W, H);
  const z = lerp(1, 1.14, E(t, a - 0.2, L.b('sleep') + 0.6, ease.sine)), up = E(t, s0 - 0.35, s0 + 0.35);
  c.save(); cam(c, { z, x: 270, y: 380 });
  const f = keys([[a, X('neutral', { lookY: 0.7, lookX: -0.2, lidL: 0.72, lidR: 0.72, smile: -0.08 })], [s0 - 0.2, X('listen', { lookX: 0, lookY: 0, lidL: 0.82, lidR: 0.82, smile: 0.06 }), 0.5]], t);
  bust(c, DADAJI, { x: 270, y: 380, s: 300, t, yaw: lerp(-0.28, -0.02, up), tilt: 0.03, pitch: lerp(0.28, 0.04, up), face: f, open: talk(t, L, 'sleep') * 0.8, blink: blink(t, 9) });
  c.restore();
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = lin(c, 140, 0, 470, 0, [[0, 'rgba(255,255,255,1)'], [0.55, 'rgba(120,105,130,1)'], [1, 'rgba(20,16,30,1)']]); c.fillRect(0, 0, W, H); c.restore();
}
function sTurn(c, t, L) {
  const tTurn = W_(L, 'turn', 'मुड़े', 1.8) - 0.3, tLook = W_(L, 'turn', 'कैमरे', 3.0), secs = 3 * 3600 + 4 + (t - L.a('third'));
  if (t < tTurn) {
    c.save(); view(c, { z: lerp(1.02, 1.1, E(t, L.a('third'), tTurn, ease.sine)), x: 270, y: 560 });
    hallSet(c, t, NIGHT, { clock: secs });
    dadaFull(c, t, 262, 735, 258, { sway: true });
    c.restore();
    nightVision(c, t); motionBox(c, t, 196, 448, 140, 300, 1); hud(c, t, secs, { date: '16-11-2026' });
    return;
  }
  // digital zoom on his face: he turns from the door... to the camera; on "कैमरे" the zoom snaps in
  const yaw = lerp(0.85, 0, E(t, tTurn, tLook, ease.inOut)), zi = impact(t, tLook, 0.2);
  const fa = L.a('finger'), raise = E(t, fa - 0.1, fa + 0.7, ease.out);
  c.fillStyle = NIGHT.wall; c.fillRect(0, 0, W, H);
  c.save(); c.filter = 'blur(3px)'; dadiPhoto(c, 30, 160, 110, 150, NIGHT); windowSet(c, 380, 150, 130, 190, NIGHT); c.restore();
  c.save(); cam(c, { z: zi * lerp(1, 1.08, seg(t, tLook, L.b('shh'))), x: 270, y: 400 });
  const f = keys([[tTurn, X('neutral', { lookX: 0.9, lidL: 0.8, lidR: 0.8 })], [tLook - 0.3, X('neutral', { lookX: 0, lookY: 0, lidL: 1.08, lidR: 1.08, browIn: 0.35, smile: -0.05 }), 0.4], [L.a('shh'), X('neutral', { lookX: 0, lookY: 0, lidL: 1.0, lidR: 1.0, browIn: 0.3, pucker: 0.7 }), 0.3]], t);
  const arms = raise > 0 ? [{ el: [0.62, lerp(2.3, 1.55, raise)], wr: [lerp(0.6, 0.04, raise), lerp(2.4, 0.8, raise)], pose: 'point', rot: lerp(0.6, 0, raise), side: 1, hs: 0.6 }] : [];
  bust(c, DADAJI, { x: 270, y: 400, s: 330, t, yaw, tilt: 0.02, pitch: 0.06, face: f, blink: t > tLook ? 0 : blink(t, 11), arms });
  c.restore();
  nightVision(c, t);
  hud(c, t, secs, { date: '16-11-2026', zoom: 'ZOOM x4' });
  const fl = Math.exp(-Math.max(0, t - tLook) * 5) * (t >= tLook ? 1 : 0);
  if (fl > 0.01) { c.fillStyle = rad(c, W / 2, H / 2, 120, 560, [[0, 'rgba(239,111,94,0)'], [1, `rgba(239,111,94,${0.55 * fl})`]]); c.fillRect(0, 0, W, H); }
}
function sEnd(c, t, L) {
  // the signal drops: static, then "NO SIGNAL", then black
  const a = L.a('closing'), st = 1 - seg(t, a + 0.1, a + 0.9);
  c.fillStyle = '#05070a'; c.fillRect(0, 0, W, H);
  if (st > 0) { const r = rng(Math.floor(t * 30)); for (let i = 0; i < 900; i++) { const v = Math.floor(r() * 200); c.fillStyle = `rgba(${v},${v + 30},${v + 15},${0.8 * st})`; c.fillRect(r() * W, r() * H, 3, 2); } }
  const ns = seg(t, a + 0.5, a + 0.9) * (1 - seg(t, L.b('closing') - 0.2, L.b('closing') + 0.3));
  if (ns > 0) { c.save(); c.globalAlpha = ns; c.font = '800 34px Consolas, monospace'; c.fillStyle = '#9dffd0'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NO SIGNAL', 270, 400); c.font = '700 16px Consolas, monospace'; c.fillText('CAM 01 • HALL', 270, 440); c.restore(); }
}
const SCENES = [['hook', sHook], ['cant', sCant], ['cams', sCams], ['first', sBed], ['t259', sNight], ['morning', sMorning], ['silent', sDada], ['third', sTurn], ['closing', sEnd]];

// ---------------------------------------------------------------- the reel
const wS = (s, id, word, fb) => wordAt(s.lines[K[id]], word, fb);
export default {
  slug: 'dadaji-3am-1', title: 'रात 3 बजे… दादाजी?', titleOut: 0, accent: CORAL,   // title = the cover text (the hook is drawn in the scene from frame 1)
  noFadeIn: true, endCard: false,
  bg: '#05070b', vignette: 0.55, grain: 0.05, grade: { col: '#1b2a44', amt: 0.07, mode: 'soft-light' },
  subY: 770,
  handleAt: [30, 672],   // the channel handle sits bottom-left, above the subtitles: the CCTV HUD owns the top corners
  voices: {
    nar: { speaker: 'mukul_hi_suspense', model: 'bulbul:v4-flash', pace: 1.15, temperature: 0.5 },   // the narrator: low, suspense
    dada: { speaker: 'mani_hi_conversational', model: 'bulbul:v4-flash', pace: 0.85, temperature: 0.5 }, // Dadaji: old, tired, warm
    mom: { speaker: 'simran_hi_conversation', model: 'bulbul:v4-flash', pace: 1.0, temperature: 0.5 },  // Mummy: brushing it off
  },
  music: { root: 38, scale: 'phrygian', prog: [0, 1, 0, 6], chord: 6.5, level: 0.05, bells: false, pulse: false, warmth: 460, duck: 0.55, attack: 2 },
  ambience: tl => { const Sh = tl.at(0), T = Sh.start, at = id => T + Sh.lines[K[id]].a; return [
    { type: 'drone', from: 0, to: tl.total, gain: 0.42 }, { type: 'room', from: 0, to: tl.total, gain: 0.3 },
    { type: 'clock', from: at('t259'), to: at('morning'), gain: 0.2 }, { type: 'birds', from: at('morning'), to: at('silent'), gain: 0.22 },
    { type: 'clock', from: at('third'), to: at('closing'), gain: 0.2 }]; },
  cover: 5.0,   // after the in-scene hook text has faded (the cover draws the title itself)
  shots: [
    { id: 'd1', min: 0, lead: 0.1, tail: 0.5, gap: 0.05, oneTake: { tighten: 0.45 },
      vo: LINES,
      sfx: [
        [0.04, 'impact', { gain: 0.35 }], [0.14, 'knock', { gain: 0.55, f: 120 }],                       // the signature: a low hit + one knock
        [s => s.lines[K.cant].a + 0.3, 'whoosh', { gain: 0.12 }],
        [s => wS(s, 'cams', 'चोरियों', 1.2), 'pop', { f: 400, gain: 0.18 }],
        [s => wS(s, 'cams', 'हॉल', 2.6) - 0.1, 'camera', { gain: 0.5 }], [s => wS(s, 'cams', 'गेट', 3.8) - 0.1, 'camera', { gain: 0.3 }],
        [s => wS(s, 'first', 'कैमरा', 2.4) - 0.2, 'tap', { gain: 0.45 }],
        [s => s.lines[K.t259].a, 'tick', { n: 5, gap: 0.5, gain: 0.22 }],
        [s => wS(s, 't300', 'दरवाज़ा', 1.4) - 0.1, 'creak', { dur: 1.6, gain: 0.42 }],
        ...[0, 1, 2, 3, 4].map(i => [s => s.lines[K.walk].a + 0.1 + i * 0.74, 'knock', { f: 650, gain: 0.16 }]),   // the stick on the floor
        [s => s.lines[K.walk].a + 0.45, 'steps', { n: 5, gap: 0.74, gain: 0.1 }],
        [s => wS(s, 'face', 'बीस', 1.8) - 0.1, 'glitch', { gain: 0.5 }],
        [s => s.lines[K.morning].a - 0.2, 'whoosh', { gain: 0.18 }],
        [s => s.lines[K.silent].a, 'drone', { dur: 3.2, gain: 0.22 }],
        [s => wS(s, 'turn', 'मुड़े', 1.8) - 0.2, 'riser', { dur: 1.3, gain: 0.18 }],
        [s => wS(s, 'turn', 'कैमरे', 3.0), 'impact', { gain: 0.8 }], [s => wS(s, 'turn', 'कैमरे', 3.0), 'stinger', { gain: 0.45, root: 38 }],
        [s => s.lines[K.shh].a + 0.05, 'whisper', { dur: 1.1, gain: 0.09 }],
        [s => s.lines[K.closing].a - 0.2, 'glitch', { gain: 0.8 }],
        [s => s.lines[K.ask].a, 'pop', { f: 520, gain: 0.2 }],
      ],
      draw: makeSequence(K, SCENES, { part: 1, next: 'भाग 2 • कल रात 9 बजे' }) },
  ],
};
export { LINES, K };