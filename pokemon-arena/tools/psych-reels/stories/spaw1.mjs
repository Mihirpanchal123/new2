// बंदर का पंजा — भाग 1/3 ("पंजा"). Adapted from W.W. Jacobs, "The Monkey's Paw" (1902, public domain).
// Script: tools/psych-reels/scripts/monkeys-paw.md (Part 1). Plants: the number ₹4,87,500, the rule ("अपने तरीक़े से"),
// the first owner ("मत पूछो"), Papa's knock "ठक, ठक-ठक". Twist: the compensation cheque is exactly the wished amount.
// Make it:  node make.mjs --reel=paw1      (stills only: --stills=1,8,16,24,32,40,48,56,64,72)
// Shared pieces (cast, house, the paw, close-ups, sequencer): paw.mjs.
import { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, rr, ell, circ, poly, title, cam, cel, S, impact, bust, X, keys, blink, headPt, INK, card, bigTitle, sky,
  TAU, CORAL, AMBER, TEAL, FIRE, AARAV_B, MUMMY, PAPA, mummy, W_, pop, talk, view, prepLines, MISHRA, mishra, FMAN, papaFull, mummyFull,
  paw, curl, glow, dark, vignette, flick, sparks, frontRoom, door, angithi, angithiClose, noticeClose, chequeClose, bedroomBg, diya, makeSequence, BASE, wordAt } from '../paw.mjs';

// ---------------------------------------------------------------- the script (part 1)
const LINES = [
  { id: 'hook', text: 'वो पंजा आग में जल रहा था… और आपने उसे बाहर निकाल लिया।', gap: 0.5 },
  { id: 'night', text: 'दिसंबर की रात। दरवाज़े पर बैंक का नोटिस चिपका था।', gap: 0.25 },
  { id: 'loan', text: 'चार लाख सत्तासी हज़ार। पापा ने ये क़र्ज़, आपकी पढ़ाई के लिए लिया था।', gap: 0.4 },
  { id: 'guest', text: 'उसी रात, पापा के फ़ौजी दोस्त, मिश्रा अंकल आए।', gap: 0.2 },
  { id: 'paw', text: 'जेब से निकला… एक सूखा, काला, बंदर का पंजा।', gap: 0.3 },
  { id: 'rule', text: 'तीन ख़्वाहिशें… जो माँगोगे, मिलेगा।', voice: 'mishra', gap: 0.2 },
  { id: 'cost', text: 'पर… अपने तरीक़े से।', voice: 'mishra', gap: 0.5 },
  { id: 'first', text: 'इसके पहले मालिक ने तीसरी ख़्वाहिश में क्या माँगा… मत पूछो।', voice: 'mishra', gap: 0.5 },
  { id: 'throw', text: 'और उन्होंने पंजा, जलती अंगीठी में फेंक दिया।', gap: 0.25 },
  { id: 'grab', text: 'और आपने… उसे आग से खींच लिया।', gap: 0.4 },
  { id: 'wish', text: 'आधी रात, आपने पंजे से कहा— मुझे चार लाख सत्तासी हज़ार चाहिए।', gap: 0.3 },
  { id: 'move', text: 'पंजा हाथ में ऐसे ऐंठा… जैसे ज़िंदा हो।', gap: 0.2 },
  { id: 'finger', text: 'और उसकी एक उँगली… मुड़ गई।', gap: 0.6 },
  { id: 'laugh', text: 'पापा हँसे, और नाइट शिफ़्ट पर चले गए।', gap: 0.2 },
  { id: 'bell', text: 'पापा घंटी कभी नहीं बजाते थे।', gap: 0.15 },
  { id: 'papa', text: 'सुबह छह बजे मिलते हैं… ठक, ठक-ठक!', voice: 'papa', gap: 0.5 },
  { id: 'morn', text: 'सुबह छह बजे दस्तक हुई… पर ठक, ठक-ठक नहीं।', gap: 0.4 },
  { id: 'man', text: 'बाहर, फ़ैक्ट्री का एक आदमी था।', gap: 0.2 },
  { id: 'acc', text: 'रात की शिफ़्ट में… पापा के साथ हादसा हो गया था।', gap: 0.3 },
  { id: 'cheque', text: 'कंपनी ने ज़िम्मेदारी नहीं ली… पर मुआवज़े में, ये चेक दिया।', gap: 0.9 },
  { id: 'amount', text: 'चार लाख… सत्तासी हज़ार।', gap: 0.4 },
  { id: 'rupee', text: 'एक रुपया भी कम नहीं।', gap: 0.6 },
  { id: 'mnight', text: 'उस रात, मम्मी ने पंजा उठाया…', gap: 0.2 },
  { id: 'mom', text: 'दो ख़्वाहिशें… अभी बाक़ी हैं न?', voice: 'mom', gap: 0.6 },
  { id: 'closing', text: '…और ये कहानी अभी ख़त्म नहीं हुई।', gap: 0.4 },
  { id: 'ask', text: 'आप पंजा आग से निकालते?\n1 = हाँ\n2 = कभी नहीं', silent: true, nosub: true, dur: 3.8, gap: 0 },
];
const K = prepLines(LINES);

// a hand (from below the frame) holding the paw by the wrist; (x, y) = the wrist
function heldPaw(c, t, x, y, s, o = {}) {
  const sk = o.skin || AARAV_B.skin, sl = o.sleeve || TEAL;
  c.save(); c.lineCap = 'round';
  for (const [col, w] of [[INK, s * 0.5], [sl, s * 0.44]]) { c.beginPath(); c.moveTo(x + s * 0.5, H + 60); c.quadraticCurveTo(x + s * 0.3, y + s * 0.9, x, y + s * 0.35); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
  c.restore();
  paw(c, x, y, s, { up: o.up, t, writhe: o.writhe, rot: o.rot || 0 });
  cel(c, () => ell(c, x, y + s * 0.08, s * 0.2, s * 0.17), sk, S(sk, 0.4), [s * 0.03, 0], 2.2);
  for (let i = 0; i < 3; i++) cel(c, () => ell(c, x - s * 0.13 + i * s * 0.12, y - s * 0.02, s * 0.06, s * 0.09), sk, S(sk, 0.4), [2, 0], 1.8);
}
// the counter: three fingers until the wish lands; then the third one curls
const tCurl = L => W_(L, 'finger', 'मुड़', 1.6) - 0.25;
const counter = (t, L) => [1, 1, curl(t, tCurl(L), 0.5)];

// ---------------------------------------------------------------- scenes
function sHook(c, t, L) {
  const tg = W_(L, 'hook', 'निकाल', 2.6) - 0.7;
  c.save(); view(c, { z: lerp(1.0, 1.08, E(t, 0, L.b('hook') + 0.4, ease.sine)), x: 270, y: 560 });
  angithiClose(c, t, { drop: 1, burn: lerp(0.35, 0.75, clamp(t / 3)), grab: E(t, tg, tg + 1.2) });
  c.restore();
  const out = 1 - seg(t, 3.4, 3.8);
  if (out > 0) { c.save(); c.globalAlpha = out; title(c, 'आग से', 270, 230, 50, { col: '#ffffff', max: 470 }); title(c, 'मत निकालना!', 270, 296, 56, { col: CORAL, max: 470 }); c.restore(); }
}
function sNight(c, t, L) {
  const a = L.a('night'), tl = L.a('loan'), tp = W_(L, 'loan', 'पापा', 1.8) - 0.15;
  if (t < tl - 0.1) {   // the front room on a winter night: the angithi glows, the notice on the door
    c.save(); view(c, { z: lerp(1.0, 1.35, E(t, a, tl, ease.inOut)), x: lerp(270, 420, E(t, a, tl, ease.inOut)), y: lerp(520, 470, E(t, a, tl)) });
    frontRoom(c, t, { fire: 1, notice: true });
    c.restore();
    dark(c, 0.55, [[120, 740, 360, '#ff8a3a', 0.5]]); vignette(c, 0.6);
    return;
  }
  if (t < tp) { noticeClose(c, t, { k: pop(t, tl - 0.05, 0.45) }); return; }
  // Papa at the table under the bulb, tired, counting a thin stack of notes
  bedroomBg(c, t);
  c.fillStyle = rad(c, 270, 120, 10, 420, [[0, 'rgba(255,220,150,0.35)'], [1, 'rgba(255,220,150,0)']]); c.fillRect(0, 0, W, H);
  bust(c, PAPA, { x: 270, y: 380, s: 280, t, yaw: -0.15, pitch: 0.35, tilt: 0.04, face: X('sleepy', { lookY: 0.8, smile: -0.2 }), blink: blink(t, 4) });
  cel(c, () => rr(c, -10, 760, W + 20, 220, 4), '#5a3a26', '#3e2818', [0, 8], 2.4);
  for (let i = 0; i < 5; i++) cel(c, () => rr(c, 190 + i * 4, 740 - i * 3, 150, 60, 4), '#d6e2c8', '#a8b89a', [3, 0], 1.6);
  dark(c, 0.35, [[270, 120, 400, AMBER, 0.3]]); vignette(c, 0.6);
}
function sGuest(c, t, L) {
  const tp = L.a('paw');
  if (t < tp - 0.1) {   // Mishra uncle by the angithi, chai in hand, the fire on his face
    sky(c, '#1a1418', '#07060a');
    glow(c, 120, 900, 520, FIRE, 0.45 * flick(t));
    const P = { x: 280, y: 380, s: 290, t, yaw: -0.25, pitch: 0.1, face: X('listen', { lookX: -0.4, smile: 0.15 }), blink: blink(t, 6) };
    mishra(c, P);
    c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = lin(c, 0, 0, W, 0, [[0, 'rgba(255,200,160,1)'], [0.6, 'rgba(120,100,120,1)'], [1, 'rgba(30,24,40,1)']]); c.fillRect(0, 0, W, H); c.restore();
    vignette(c, 0.6); return;
  }
  // the paw on a cloth in his old palm, close
  c.fillStyle = '#0c0a0c'; c.fillRect(0, 0, W, H);
  glow(c, 100, 860, 560, FIRE, 0.4 * flick(t));
  const un = E(t, tp - 0.1, tp + 1.2, ease.out);
  cel(c, () => ell(c, 270, 640, 220, 120), MISHRA.skin, S(MISHRA.skin, 0.4), [12, 0], 3);   // the palm
  cel(c, () => { c.beginPath(); c.moveTo(60, 620); c.quadraticCurveTo(lerp(270, 120, un), lerp(520, 660, un), 480, 600); c.lineTo(470, 700); c.quadraticCurveTo(270, 760, 70, 700); c.closePath(); }, '#c9b48a', '#a08c66', [8, 0], 2.4);   // the cloth, falling open
  c.save(); c.globalAlpha = un; paw(c, 280, 690, 230, { rot: 0.05, t, writhe: 0.15 }); c.restore();
  dark(c, 0.45, [[160, 760, 420, FIRE, 0.4]]); vignette(c, 0.6);
}
function sMishra(c, t, L) {
  const a = L.a('rule'), tf = L.a('first');
  sky(c, '#141016', '#060508');
  glow(c, 80, 900, 560, FIRE, 0.42 * flick(t));
  const z = lerp(1, 1.18, E(t, a, L.b('first'), ease.sine)), away = E(t, tf - 0.2, tf + 0.6);
  c.save(); cam(c, { z, x: 270, y: 400 });
  const id = t < L.a('cost') ? 'rule' : t < tf ? 'cost' : 'first';
  const f = keys([[a, X('wise', { lookX: 0.1, lookY: 0, smile: 0.1 })], [L.a('cost'), X('neutral', { lookX: 0, lidL: 0.75, lidR: 0.75, browIn: 0.3, smile: -0.1 }), 0.3], [tf, X('neutral', { lookX: -0.9, lookY: 0.5, lidL: 0.6, lidR: 0.6, browIn: 0.4, browL: 0.3, browR: 0.3, smile: -0.25 }), 0.5]], t);
  mishra(c, { x: 270, y: 390, s: 320, t, yaw: lerp(-0.05, -0.4, away), pitch: lerp(0.05, 0.25, away), tilt: 0.02, face: f, open: talk(t, L, id) * 0.8, blink: blink(t, 8) });
  c.restore();
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = lin(c, 0, 0, W, 0, [[0, 'rgba(255,205,165,1)'], [0.55, 'rgba(120,100,120,1)'], [1, `rgba(${30 - away * 15},24,40,1)`]]); c.fillRect(0, 0, W, H); c.restore();
  if (away > 0) dark(c, 0.3 * away);
  vignette(c, 0.6);
}
function sThrow(c, t, L) {
  const a = L.a('throw'), tg = L.a('grab');
  const dr = E(t, W_(L, 'throw', 'अंगीठी', 1.6) - 0.3, W_(L, 'throw', 'अंगीठी', 1.6) + 0.35, ease.in);
  const g = E(t, W_(L, 'grab', 'खींच', 2.2) - 0.75, W_(L, 'grab', 'खींच', 2.2) + 0.5);
  c.save(); view(c, { z: 1.04 + 0.04 * impact(t, W_(L, 'throw', 'अंगीठी', 1.6) + 0.35, 0.3), x: 270, y: 560 });
  angithiClose(c, t, { drop: t < tg ? dr : 1, noPaw: t < tg && dr <= 0, burn: lerp(0.2, 0.6, seg(t, a + 1, tg + 1.5)), grab: g });
  c.restore();
}
function sWish(c, t, L) {
  const tm = L.a('move'), tf = L.a('finger'), tc = tCurl(L);
  if (t < tf - 0.1) {   // midnight: your face lit by the moon, the paw held up
    bedroomBg(c, t);
    const f = keys([[L.a('wish'), X('hmm', { lookX: 0.2, lookY: -0.5 })], [W_(L, 'wish', 'मुझे', 2.0) - 0.2, X('neutral', { lookX: 0.2, lookY: -0.5, lidL: 0.85, lidR: 0.85, browIn: 0.3 }), 0.3], [tm, X('stunned', { lookX: 0.4, lookY: -0.6 }), 0.2]], t);
    bust(c, AARAV_B, { x: 200, y: 400, s: 270, t, yaw: 0.35, pitch: -0.08, face: f, blink: t > tm ? 0 : blink(t, 3) });
    const wr = E(t, tm, tm + 0.3);
    heldPaw(c, t, 380 + wr * Math.sin(t * 30) * 6, 560, 190, { writhe: wr * 1.2, rot: 0.05 });
    dark(c, 0.4, [[380, 420, 260, '#9fb8ff', 0.25]]); vignette(c, 0.6);
    return;
  }
  // the paw, close: one finger curls
  c.fillStyle = '#06080e'; c.fillRect(0, 0, W, H);
  glow(c, 270, 420, 420, '#9fb8ff', 0.22);
  const sh = impact(t, tc + 0.4, 0.25) - 1;
  c.save(); c.translate(Math.sin(t * 70) * 4 * clamp(sh * 6), 0);
  paw(c, 270, 760, 420, { up: [1, 1, curl(t, tc, 0.5)], t, writhe: 0.08 });
  c.restore();
  vignette(c, 0.6);
}
function sLeave(c, t, L) {
  const tb = L.a('bell'), tp = L.a('papa');
  if (t < tb - 0.1) {   // Papa at the door, jacket and tiffin, laughing it off
    c.save(); view(c, { z: 1.25, x: 380, y: 520 });
    frontRoom(c, t, { fire: 0.5, notice: true, open: 0.15 });
    papaFull(c, t, 400, 640, 330, { flip: -1, tiffin: true, expr: 'happy', pose: { lean: -0.04 }, look: [-1, 0] });
    c.restore();
    dark(c, 0.45, [[300, 100, 360, AMBER, 0.4]]); vignette(c, 0.6);
    return;
  }
  if (t < tp - 0.1) {   // the doorbell beside the door: dusty, never pressed
    c.fillStyle = mix('#5a5d6e', '#000', 0.2); c.fillRect(0, 0, W, H);
    cel(c, () => rr(c, 200, 320, 140, 220, 10), '#e8e2d2', '#c8c0ae', [6, 0], 2.6);
    cel(c, () => circ(c, 270, 430, 34), '#d9a640', '#a87a20', [4, 0], 2.4); circ(c, 270, 430, 14); c.fillStyle = '#f0e2b0'; c.fill();
    c.fillStyle = 'rgba(120,110,100,0.25)'; for (let i = 0; i < 60; i++) { const r = rng(i * 3); circ(c, 210 + r() * 120, 330 + r() * 200, 1 + r() * 1.5); c.fill(); }
    c.strokeStyle = 'rgba(200,200,200,0.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(340, 330); c.quadraticCurveTo(380, 360, 420, 300); c.stroke();   // a cobweb
    dark(c, 0.45, [[270, 430, 260, AMBER, 0.3]]); vignette(c, 0.6);
    return;
  }
  // Papa, close: he winks and taps his knock on the door frame
  c.fillStyle = mix('#5a5d6e', '#000', 0.35); c.fillRect(0, 0, W, H);
  cel(c, () => rr(c, 400, -20, 60, H + 40, 0), '#4a3020', '#301c10', [6, 0], 2.4);
  const tk = W_(L, 'papa', 'ठक', 2.0) - 0.05;
  const f = keys([[tp, X('grin', { lookX: -0.5 })], [tk - 0.3, X('smug', { lookX: -0.7, lidR: 0.1 }), 0.2]], t);
  const kn = [0, 0.5, 0.75].reduce((m, d) => Math.max(m, Math.exp(-Math.max(0, t - tk - d) * 18) * (t > tk + d ? 1 : 0)), 0);
  bust(c, PAPA, { x: 230, y: 380, s: 290, t, yaw: 0.3, pitch: 0.02, face: f, open: talk(t, L, 'papa') * 0.8, blink: blink(t, 4),
    arms: [{ el: [0.8, 1.4], wr: [1.25 - kn * 0.08, 0.7], pose: 'fist', rot: -0.4, side: 1, hs: 0.65 }] });
  dark(c, 0.35, [[300, 100, 380, AMBER, 0.35]]); vignette(c, 0.6);
}
function sMorn(c, t, L) {
  const a = L.a('morn'), tm = L.a('man');
  const k1 = W_(L, 'morn', 'दस्तक', 1.4) - 0.5;
  const kn = [0, 0.42, 0.84].reduce((m, d) => Math.max(m, Math.exp(-Math.max(0, t - k1 - d) * 12) * (t > k1 + d ? 1 : 0)), 0);
  if (t < tm - 0.1) {   // grey dawn: Mummy hurries to the door, smiling (Papa's back); three even knocks
    c.save(); view(c, { z: 1.2, x: 360, y: 520 });
    frontRoom(c, t, { notice: true, shake: kn, fire: 0.1 });
    const wk = E(t, a + 0.2, a + 1.8);
    mummyFull(c, t, lerp(180, 300, wk), 640, 300, { walk: wk > 0 && wk < 1 ? 1 : 0, expr: 'happy', look: [1, 0] });
    c.restore();
    c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#8a98b8'; c.fillRect(0, 0, W, H); c.restore();
    vignette(c, 0.6); return;
  }
  // over Mummy's shoulder: the factory man at the door, eyes down, a file in his hands
  c.fillStyle = '#9aa8c0'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#7a88a0'; c.fillRect(0, 0, W, 300);
  cel(c, () => rr(c, -20, -20, 110, H + 40, 0), '#5a3c26', '#3a2818', [6, 0], 2.4); cel(c, () => rr(c, 450, -20, 110, H + 40, 0), '#5a3c26', '#3a2818', [6, 0], 2.4);
  bust(c, FMAN, { x: 290, y: 330, s: 260, t, yaw: -0.1, pitch: 0.3, face: X('neutral', { lookY: 0.85, lidL: 0.7, lidR: 0.7, browIn: 0.4, smile: -0.2 }), blink: blink(t, 2) });
  cel(c, () => rr(c, 220, 700, 150, 110, 4), '#c9b48a', '#a08c66', [4, 0], 2);   // the file
  c.save(); c.globalAlpha = 0.95; mummy(c, { x: 90, y: 560, s: 300, t, yaw: 0.9, pitch: 0, face: X('neutral'), blink: 0 }); c.restore();
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#a8b4cc'; c.fillRect(0, 0, W, H); c.restore();
  vignette(c, 0.55);
}
function sAcc(c, t, L) {
  const tc = L.a('cheque');
  if (t < tc - 0.1) {   // Mummy: the smile falls; her hand slips off the door
    c.fillStyle = '#8a98b0'; c.fillRect(0, 0, W, H);
    cel(c, () => rr(c, 420, -20, 140, H + 40, 0), '#5a3c26', '#3a2818', [6, 0], 2.4);
    const fall = E(t, W_(L, 'acc', 'हादसा', 2.0) - 0.2, W_(L, 'acc', 'हादसा', 2.0) + 0.8);
    const f = keys([[L.a('acc'), X('listen', { lookX: 0.6, smile: 0.2 })], [W_(L, 'acc', 'हादसा', 2.0) - 0.2, X('stunned', { lookX: 0.4, lookY: 0.2, tears: 0.4 }), 0.4]], t);
    mummy(c, { x: 230, y: 380, s: 290, t, yaw: 0.35, pitch: lerp(0, 0.15, fall), tilt: lerp(0, 0.05, fall), headY: fall * 0.05, face: f, blink: fall > 0.5 ? 0 : blink(t, 7) });
    c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#a0aec8'; c.fillRect(0, 0, W, H); c.restore();
    vignette(c, 0.6); return;
  }
  c.save(); view(c, { z: lerp(1.0, 1.12, E(t, tc, L.a('amount'), ease.sine)), x: 270, y: 470 });
  chequeClose(c, t, { hl: 0 });
  c.restore();
}
function sAmount(c, t, L) {
  const ta = L.a('amount'), tr = L.a('rupee');
  if (t < tr - 0.1) {   // snap: the amount turns coral
    c.save(); view(c, { z: 1.12 * impact(t, ta, 0.22) * lerp(1, 1.5, E(t, ta, ta + 0.4, ease.out)), x: lerp(270, 380, E(t, ta, ta + 0.4)), y: lerp(470, 490, E(t, ta, ta + 0.4)) });
    chequeClose(c, t, { hl: pop(t, ta, 0.2) });
    c.restore();
    const fl = Math.exp(-Math.max(0, t - ta) * 5) * (t >= ta ? 1 : 0);
    if (fl > 0.01) { c.fillStyle = rad(c, W / 2, H / 2, 120, 560, [[0, 'rgba(239,111,94,0)'], [1, `rgba(239,111,94,${0.5 * fl})`]]); c.fillRect(0, 0, W, H); }
    return;
  }
  // the cheque on the table, beside the paw (two fingers up)
  c.fillStyle = '#3a2618'; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 2; for (let y = 40; y < H; y += 70) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y + 10); c.stroke(); }
  c.save(); c.translate(220, 520); c.rotate(-0.12); cel(c, () => rr(c, -150, -70, 300, 140, 5), '#e4eef0', '#bccad0', [5, 0], 2.2); c.font = '900 30px "Nirmala UI", sans-serif'; c.textAlign = 'center'; c.fillStyle = CORAL; c.fillText('₹4,87,500', 40, 20); c.fillStyle = 'rgba(30,58,74,0.35)'; c.fillRect(-130, -40, 140, 6); c.fillRect(-130, 40, 200, 5); c.restore();
  paw(c, 420, 700, 190, { up: [1, 1, 0], rot: -0.3, t });
  dark(c, 0.45, [[270, 300, 420, AMBER, 0.3]]); vignette(c, 0.6);
}
function sMom(c, t, L) {
  const tm = L.a('mom');
  bedroomBg(c, t);
  diya(c, 90, 760, 22, t, 1);
  const up = E(t, tm - 0.3, tm + 0.3);
  const f = keys([[L.a('mnight'), X('neutral', { lookY: 0.9, lookX: 0.2, lidL: 0.7, lidR: 0.7, tears: 0.6, browIn: 0.5 })], [tm - 0.2, X('neutral', { lookX: 0.1, lookY: -0.1, lidL: 1.05, lidR: 1.05, tears: 0.7, browIn: 0.6 }), 0.4]], t);
  mummy(c, { x: 260, y: 360, s: 300, t, yaw: 0.1, pitch: lerp(0.35, 0.02, up), face: f, open: talk(t, L, 'mom') * 0.7, blink: up > 0.5 ? 0 : blink(t, 7) });
  // her open palm with the paw (two fingers up)
  cel(c, () => ell(c, 300, 820, 120, 60), MUMMY.skin, S(MUMMY.skin, 0.4), [8, 0], 2.4);
  paw(c, 300, 830, 200, { up: [1, 1, 0], rot: 0.15, t });
  c.fillStyle = '#c0262d'; for (let i = 0; i < 3; i++) { rr(c, 380 + i * 8, 800, 6, 70, 3); c.fill(); }
  dark(c, 0.45, [[110, 700, 380, AMBER, 0.55]]); vignette(c, 0.6);
}
function sEnd(c, t, L) {
  const a = L.a('closing');
  c.fillStyle = '#040508'; c.fillRect(0, 0, W, H);
  const k = seg(t, a - 0.1, a + 0.6) * (1 - seg(t, L.b('closing') - 0.1, L.b('closing') + 0.5));
  if (k > 0) { c.save(); c.globalAlpha = k; glow(c, 270, 470, 260, AMBER, 0.18); paw(c, 270, 620, 260, { up: [1, 1, 0], t, writhe: 0.05 }); c.restore(); }
}
const SCENES = [['hook', sHook], ['night', sNight], ['guest', sGuest], ['rule', sMishra], ['throw', sThrow], ['wish', sWish], ['laugh', sLeave], ['morn', sMorn], ['acc', sAcc], ['amount', sAmount], ['mnight', sMom], ['closing', sEnd]];

// ---------------------------------------------------------------- the reel
const wS = (s, id, word, fb) => wordAt(s.lines[K[id]], word, fb);
const at = (s, id) => s.lines[K[id]].a;
export default {
  ...BASE,
  slug: 'monkeys-paw-1', title: 'आग से मत निकालना!',
  ambience: tl => { const Sh = tl.at(0), T = Sh.start, a = id => T + Sh.lines[K[id]].a; return [
    { type: 'drone', from: 0, to: tl.total, gain: 0.4 }, { type: 'wind', from: 0, to: a('morn'), gain: 0.35 },
    { type: 'fire', from: 0, to: a('wish'), gain: 0.5 }, { type: 'night', from: a('wish'), to: a('morn'), gain: 0.3 },
    { type: 'room', from: a('morn'), to: tl.total, gain: 0.3 }, { type: 'birds', from: a('morn'), to: a('acc'), gain: 0.12 }]; },
  cover: 34.5,   // the grab moment in sThrow (no in-scene text)
  shots: [
    { id: 'p1', min: 0, lead: 0.1, tail: 0.5, gap: 0.05, oneTake: { tighten: 0.45 },
      vo: LINES,
      sfx: [
        [0.04, 'impact', { gain: 0.35 }], [0.14, 'knock', { gain: 0.55, f: 120 }],                       // the signature: a low hit + one knock
        [s => wS(s, 'hook', 'निकाल', 2.6) - 0.6, 'smear', { gain: 0.3 }],
        [s => at(s, 'night') - 0.1, 'whoosh', { gain: 0.12 }],
        [s => at(s, 'loan') - 0.05, 'paper', { gain: 0.25 }], [s => at(s, 'loan') + 0.1, 'impact', { gain: 0.25 }],
        [s => at(s, 'guest') - 0.1, 'knock', { gain: 0.3, f: 160 }], [s => at(s, 'guest') + 0.3, 'knock', { gain: 0.3, f: 160 }],
        [s => at(s, 'paw'), 'creak', { dur: 1.2, gain: 0.25 }],
        [s => at(s, 'cost'), 'drone', { dur: 3, gain: 0.2 }],
        [s => wS(s, 'throw', 'अंगीठी', 1.6) + 0.3, 'thud', { gain: 0.5 }], [s => wS(s, 'throw', 'अंगीठी', 1.6) + 0.3, 'whoosh', { gain: 0.25, f: 200, f2: 900 }],
        [s => wS(s, 'grab', 'खींच', 2.2) - 0.6, 'smear', { gain: 0.35 }],
        [s => wS(s, 'wish', 'मुझे', 2.0) - 0.1, 'whisper', { dur: 2, gain: 0.07 }],
        [s => at(s, 'move'), 'creak', { dur: 0.9, gain: 0.35 }],
        [s => wS(s, 'finger', 'मुड़', 1.6) - 0.2, 'crack', { gain: 0.6 }], [s => wS(s, 'finger', 'मुड़', 1.6) + 0.15, 'impact', { gain: 0.3 }],
        ...[0, 0.5, 0.75].map(d => [s => wS(s, 'papa', 'ठक', 2.0) - 0.05 + d, 'knock', { gain: 0.35, f: 200 }]),   // Papa's knock on the frame: ठक… ठक-ठक
        ...[0, 0.42, 0.84].map(d => [s => wS(s, 'morn', 'दस्तक', 1.4) - 0.5 + d, 'knock', { gain: 0.8, f: 120 }]), // three even, heavy knocks
        [s => at(s, 'acc') + 0.2, 'drone', { dur: 4, gain: 0.25 }],
        [s => at(s, 'cheque') + 0.2, 'paper', { gain: 0.2 }],
        [s => at(s, 'amount'), 'impact', { gain: 0.8 }], [s => at(s, 'amount'), 'stinger', { gain: 0.4, root: 37 }],
        [s => at(s, 'mnight'), 'heartbeat', { n: 4, gap: 0.8, gain: 0.4 }],
        [s => at(s, 'closing') - 0.2, 'drone', { dur: 3, gain: 0.25 }],
        [s => at(s, 'ask'), 'pop', { f: 520, gain: 0.2 }],
      ],
      draw: makeSequence(K, SCENES, { part: 1, next: 'भाग 2 • कल रात 9 बजे', counter }) },
  ],
};
export { LINES, K };
