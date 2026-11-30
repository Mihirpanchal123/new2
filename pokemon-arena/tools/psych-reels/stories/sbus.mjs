// The Bus That Never Stops (वो बस जो कभी नहीं रुकती): psychological horror, chalk look (horror.mjs), ElevenLabs voices.
// The narrator reads in ONE natural take; you, the conductor, the old woman, the child and the driver (your face) speak.
// The roadside stop (chai stall, broken streetlight, dog) is planted at the start so it can come back through the window.
// Make it:  node make.mjs --reel=bus      (soundtrack only: --audio-only)
import { G, R, GHOST, FX, box, line, ground, shade, blackout, glow, clock, heart, grin, phoneIn, rings, bigPhone, ghostOf, sequence, endQuestion, LOOK, VOICE,
  W, H, clamp, lerp, seg, ease, E, CH, stroke, circlePts, rectPts, fill, stick, text, label, question, sweat } from '../horror.mjs';

const LINES = [
  // the hook
  { id: 'hook', text: 'क्या हो अगर आप आधी रात को आखिरी बस पकड़ें…', gap: 0.2 },
  { id: 'hook2', text: 'और आपको एहसास हो, कि वो बस कभी अपनी मंज़िल तक पहुँचती ही नहीं?', gap: 0.7 },
  // the stop
  { id: 'time', text: 'रात के करीब 1 बजे थे।' },
  { id: 'wait', text: 'आप काफ़ी देर से सड़क पर खड़े, बस का इंतज़ार कर रहे थे।' },
  { id: 'arrive', text: 'आखिरकार, एक पुरानी बस आपके सामने आकर रुकी।', gap: 0.3 },
  { id: 'noroute', text: 'बस के बाहर, कोई रूट नंबर नहीं था।' },
  { id: 'board', text: 'लेकिन उसके बोर्ड पर, आपके घर के इलाके का नाम लिखा था।' },
  { id: 'climb', text: 'आप बिना ज़्यादा सोचे, बस में चढ़ गए।', gap: 0.3 },
  // inside
  { id: 'four', text: 'अंदर सिर्फ़ चार यात्री बैठे थे।' },
  { id: 'list', text: 'एक बूढ़ी औरत, एक छोटा बच्चा, एक आदमी, और ड्राइवर के पास बैठा एक यात्री।' },
  { id: 'quiet', text: 'सब बिल्कुल शांत थे।', gap: 0.3 },
  { id: 'asked', text: 'आपने कंडक्टर से पूछा…', gap: 0.2 },
  { id: 'q1', text: 'भाई साहब, ये बस आखिरी स्टॉप तक जाएगी ना?', voice: 'you', gap: 0.4 },
  { id: 'nolook', text: 'उसने आपकी तरफ़ देखे बिना कहा…', gap: 0.2 },
  { id: 'c1', text: 'अगर आप पहले भी यहाँ आ चुके हैं, तो आपको रास्ता पता होगा।', voice: 'cond', gap: 0.5, fx: FX.ECHO },
  { id: 'odd', text: 'आपको उसका जवाब थोड़ा अजीब लगा।' },
  { id: 'sit', text: 'आप अपनी सीट पर बैठ गए।', gap: 0.3 },
  // the window
  { id: 'stop', text: 'कुछ देर बाद, बस एक सुनसान सड़क पर रुकी।' },
  { id: 'outside', text: 'आपने खिड़की से बाहर देखा।', gap: 0.2 },
  { id: 'chai', text: 'वहाँ एक छोटी सी चाय की दुकान थी।' },
  { id: 'lamp', text: 'एक टूटी हुई स्ट्रीट लाइट थी।' },
  { id: 'dog', text: 'और सड़क के किनारे, एक कुत्ता बैठा था।', gap: 0.3 },
  { id: 'familiar', text: 'आपको ये जगह जानी-पहचानी लगी।', gap: 0.3 },
  { id: 'remember', text: 'फिर अचानक आपको याद आया।', gap: 0.3 },
  { id: 'same', text: 'यही वो जगह थी, जहाँ से आपने बस पकड़ी थी।', gap: 0.6 },
  // no way out
  { id: 'phone', text: 'आपने घबराकर फ़ोन निकाला।' },
  { id: 'nonet', text: 'लेकिन फ़ोन में नेटवर्क नहीं था।', gap: 0.3 },
  { id: 'told', text: 'आपने ड्राइवर से कहा…', gap: 0.2 },
  { id: 'q2', text: 'भाई, बस रोको! मुझे उतरना है!', voice: 'you', gap: 0.4 },
  { id: 'silent', text: 'ड्राइवर ने कोई जवाब नहीं दिया।', gap: 0.5 },
  // the old woman, the child
  { id: 'oldlook', text: 'तभी पीछे बैठी बूढ़ी औरत ने आपकी तरफ़ देखा।' },
  { id: 'smile', text: 'उसके चेहरे पर एक अजीब सी मुस्कान थी।', gap: 0.3 },
  { id: 'said', text: 'वो बोली…', gap: 0.2 },
  { id: 'o1', text: 'बेटा, तुम पहली बार इस बस में नहीं बैठे हो।', voice: 'old', gap: 0.4, fx: { rate: 0.95, wet: 0.3, gain: 1.1 } },
  { id: 'youask', text: 'आपने कहा…', gap: 0.15 },
  { id: 'q3', text: 'क्या मतलब?', voice: 'you', gap: 0.4 },
  { id: 'replied', text: 'उसने जवाब दिया…', gap: 0.2 },
  { id: 'o2', text: 'तुम हर रात घर जाने की कोशिश करते हो। लेकिन हर बार, इसी बस में लौट आते हो।', voice: 'old', gap: 0.5, fx: { rate: 0.95, wet: 0.3, gain: 1.1 } },
  { id: 'angry', text: 'आपको गुस्सा आने लगा।' },
  { id: 'youask2', text: 'आपने कहा…', gap: 0.15 },
  { id: 'q4', text: 'आप लोग मेरे साथ मज़ाक कर रहे हैं क्या?', voice: 'you', gap: 0.4 },
  { id: 'kidpoint', text: 'तभी पीछे बैठा छोटा बच्चा, आपकी तरफ़ इशारा करके हँसने लगा।' },
  { id: 'kidsaid', text: 'और बोला…', gap: 0.15 },
  { id: 'k1', text: 'मम्मी, ये अंकल फिर से भूल गए!', voice: 'kid', gap: 0.5, fx: { rate: 1.12, gain: 1.05 } },
  { id: 'mother', text: 'आपने उसकी माँ की तरफ़ देखा।', gap: 0.3 },
  { id: 'nowoman', text: 'लेकिन वहाँ कोई महिला नहीं थी।' },
  { id: 'empty', text: 'सिर्फ़ एक खाली सीट थी।', gap: 0.6 },
  // the lights
  { id: 'dark', text: 'अचानक, बस की सारी लाइटें बंद हो गईं।', gap: 0.9 },
  { id: 'back', text: 'कुछ सेकंड बाद, जब लाइट वापस आई…', gap: 0.3 },
  { id: 'three', text: 'तो बस में अब सिर्फ़ तीन यात्री बचे थे।', gap: 0.3 },
  { id: 'w1', text: 'बूढ़ी औरत।', gap: 0.15 },
  { id: 'w2', text: 'छोटा बच्चा।', gap: 0.15 },
  { id: 'w3', text: 'और आप।', gap: 0.6 },
  { id: 'turn', text: 'तभी ड्राइवर ने पहली बार पीछे मुड़कर देखा।', gap: 0.5 },
  { id: 'face', text: 'उसका चेहरा बिल्कुल आपके जैसा था।', gap: 0.7 },
  // the twist
  { id: 'smiled', text: 'उसने मुस्कुराकर कहा…', gap: 0.3 },
  { id: 'd1', text: 'अगला स्टॉप… तुम्हारा आखिरी स्टॉप।', voice: 'drv', gap: 0.7, fx: FX.DARK },
  { id: 'look2', text: 'आपने खिड़की से बाहर देखा।', gap: 0.2 },
  { id: 'samebus', text: 'वहाँ वही बस खड़ी थी, जिसमें आप कुछ घंटे पहले चढ़े थे।' },
  { id: 'waiting', text: 'और सड़क पर, एक आदमी बस का इंतज़ार कर रहा था।', gap: 0.3 },
  { id: 'lookslike', text: 'वो आदमी भी, बिल्कुल आपके जैसा दिखता था।', gap: 0.6 },
  { id: 'ticket', text: 'कंडक्टर ने आपकी तरफ़ टिकट बढ़ाया।', gap: 0.3 },
  { id: 'written', text: 'उस पर लिखा था…', gap: 0.5 },
  { id: 'prev', text: 'PREVIOUS PASSENGER.', gap: 1.0 },
  { id: 'ask', text: 'क्या आप भी कभी इस बस में बैठे हैं?', silent: true, dur: 3.4, gap: 0 },
];
// the take breathes ~0.12 s between lines by itself: short written beats to half, the pauses before reveals to 80%
LINES.forEach(l => { if (l.gap && !l.silent) l.gap = +(l.gap * (l.gap <= 0.4 ? 0.5 : 0.8)).toFixed(2); });
const K = {}; LINES.forEach((l, i) => { K[l.id] = i; });
const TAU = Math.PI * 2;

// ---------------------------------------------------------------- the roadside stop (it comes back through the window)
const flick = t => (Math.sin(t * 13.1) * Math.sin(t * 3.7) > 0.12 ? 1 : 0.12);   // the broken streetlight
function chaiStall(c, x, y, s, t, p = 1) {
  box(c, x, y - 70 * s, 92 * s, 70 * s, t, { p, seed: 701 });
  stroke(c, [[x - 12 * s, y - 70 * s], [x + 46 * s, y - 112 * s], [x + 104 * s, y - 70 * s]], t, { p, seed: 702, w: 2.6 });
  stroke(c, circlePts(x + 28 * s, y - 80 * s, 10 * s, 7 * s), t, { p, seed: 703, w: 2 }); line(c, [x + 38 * s, y - 82 * s], [x + 48 * s, y - 90 * s], t, { p, seed: 704, w: 2 });
  for (let i = 0; i < 2; i++) stroke(c, [[x + (24 + i * 8) * s, y - 92 * s], [x + (20 + i * 8) * s, y - 100 * s], [x + (26 + i * 8) * s, y - 108 * s]], t, { p, seed: 705 + i, w: 1.6, alpha: 0.6 });
  text(c, 'चाय', x + 60 * s, y - 40 * s, 18 * s, { alpha: p, col: CH.yellow });
}
function streetLight(c, x, y, s, t, p = 1, on = 1) {
  if (on > 0 && p > 0.5) { fill(c, [[x + 44 * s, y - 206 * s], [x + 58 * s, y - 206 * s], [x + 110 * s, y], [x - 6 * s, y]], CH.yellow, 0.07 * on); glow(c, x + 51 * s, y - 204 * s, 80 * s, '245,200,76', 0.28 * on); }
  line(c, [x, y], [x, y - 212 * s], t, { p, seed: 711, w: 3 });
  stroke(c, [[x, y - 212 * s], [x + 42 * s, y - 224 * s], [x + 56 * s, y - 214 * s]], t, { p, seed: 712, w: 2.6 });
  box(c, x + 42 * s, y - 214 * s, 18 * s, 8 * s, t, { p, seed: 713, w: 2 });
  stroke(c, [[x + 46 * s, y - 210 * s], [x + 50 * s, y - 206 * s], [x + 53 * s, y - 210 * s], [x + 57 * s, y - 206 * s]], t, { p, seed: 714, w: 1.4, col: CH.grey });   // the crack
}
function dog(c, x, y, s, t, p = 1) {
  stroke(c, circlePts(x, y - 16 * s, 20 * s, 14 * s), t, { p, seed: 721, w: 2.4 });
  stroke(c, circlePts(x + 20 * s, y - 36 * s, 9 * s), t, { p, seed: 722, w: 2.4 });
  stroke(c, [[x + 15 * s, y - 43 * s], [x + 12 * s, y - 53 * s], [x + 21 * s, y - 45 * s]], t, { p, seed: 723, w: 2 });
  line(c, [x + 28 * s, y - 34 * s], [x + 34 * s, y - 32 * s], t, { p, seed: 724, w: 2 });
  line(c, [x + 10 * s, y - 4 * s], [x + 12 * s, y], t, { p, seed: 725, w: 2.2 }); line(c, [x - 10 * s, y - 4 * s], [x - 12 * s, y], t, { p, seed: 726, w: 2.2 });
  const wag = Math.sin(t * 6) * 6 * s; stroke(c, [[x - 20 * s, y - 18 * s], [x - 32 * s, y - 24 * s], [x - 30 * s + wag, y - 36 * s]], t, { p, seed: 727, w: 2.2 });
}
// the stop as it is drawn both times: stall, dog, light (k: each piece's draw-on)
function theStop(c, t, s, x0, y, k = {}) { chaiStall(c, x0, y, s, t, k.chai ?? 1); dog(c, x0 + 150 * s, y, s, t, k.dog ?? 1); streetLight(c, x0 + 230 * s, y, s * 1.2, t, k.lamp ?? 1, flick(t)); }
// the bus from outside, its front at x0 (facing left), wheels on y0
function busOut(c, x0, y0, t, p = 1, o = {}) {
  const w = 470, h = 210, top = y0 - h;
  shade(c, x0, top, w, h, 0.92 * p);
  stroke(c, [[x0 + 24, top], [x0 + w, top], [x0 + w, y0], [x0, y0], [x0, top + 34], [x0 + 24, top]], t, { p, w: 3.2, seed: 731 });
  box(c, x0 + 8, top + 40, 40, 76, t, { p, seed: 732, w: 2.2 });
  box(c, x0 + 58, top + 42, 46, h - 52, t, { p, seed: 733, w: 2.4 }); if (o.door) fill(c, rectPts(x0 + 61, top + 45, 40, h - 58), CH.yellow, 0.16 * p * o.door);
  for (let i = 0; i < 5; i++) { box(c, x0 + 116 + i * 68, top + 46, 56, 52, t, { p, seed: 734 + i, w: 2.2 }); fill(c, rectPts(x0 + 119 + i * 68, top + 49, 50, 46), CH.yellow, 0.08 * p); }
  line(c, [x0 + 4, top + 128], [x0 + w - 4, top + 128], t, { p, seed: 741, w: 1.8, alpha: 0.6 });
  box(c, x0 + 6, top + 8, 46, 24, t, { p, seed: 742, w: 2, col: R }); text(c, '???', x0 + 29, top + 21, 15, { col: R, alpha: p });
  box(c, x0 + 60, top + 8, 160, 24, t, { p, seed: 743, w: 2, col: CH.yellow }); text(c, 'आपका इलाका', x0 + 140, top + 21, 15, { col: CH.yellow, alpha: p });
  for (const k of [86, w - 90]) stroke(c, circlePts(x0 + k, y0 + 2, 18), t, { p, seed: 744 + k, w: 2.6 });
  glow(c, x0 + 6, y0 - 44, 70, '245,230,180', 0.25 * p);
  return { route: [x0 + 29, top + 20], board: [x0 + 140, top + 20], door: x0 + 81 };
}

// ---------------------------------------------------------------- inside the bus
const SEAT = { you: 100, man: 168, old: 234, kid: 302, mom: 362, front: 420 }, SY = G - 62;
function busIn(c, t, p = 1, o = {}) {
  line(c, [20, 140], [520, 140], t, { p, seed: 801 });
  line(c, [30, 176], [440, 176], t, { p, seed: 802, w: 2.2 });
  for (let i = 0; i < 5; i++) { const hx = 70 + i * 86, sw = Math.sin(t * 2.1 + i) * (o.still ? 0 : 3); line(c, [hx, 176], [hx + sw, 194], t, { p, seed: 803 + i, w: 1.8 }); stroke(c, circlePts(hx + sw, 203, 9), t, { p, seed: 810 + i, w: 1.8 }); }
  for (let i = 0; i < 4; i++) { const wx = 38 + i * 102; shade(c, wx, 222, 86, 104, 0.9 * p); box(c, wx, 222, 86, 104, t, { p, seed: 820 + i, w: 2.4 });
    if (o.off != null && p > 0) { c.save(); c.beginPath(); c.rect(wx + 3, 225, 80, 98); c.clip(); const lx = wx + ((i * 57 - o.off) % 220 + 220) % 220 - 60; c.strokeStyle = 'rgba(245,200,76,0.3)'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(lx, 250 + i * 6); c.lineTo(lx + 36, 250 + i * 6); c.stroke(); c.restore(); } }
  // one long seat along the wall (a few legs), the seat backs as short marks behind the passengers
  box(c, 66, SY - 4, 394, 10, t, { p, seed: 830, w: 2.2 }); for (const x of [80, 260, 446]) line(c, [x, SY + 6], [x, G], t, { p, seed: 840 + x, w: 1.8 });
  for (let i = 0; i < 6; i++) line(c, [100 + i * 66, SY - 4], [100 + i * 66, SY - 14], t, { p, seed: 850 + i, w: 1.6, alpha: 0.5 });
  ground(c, t, p);
  // the driver's corner: windscreen, dashboard, wheel
  stroke(c, [[462, 140], [520, 210]], t, { p, seed: 861, w: 2.6 }); line(c, [458, G - 128], [520, G - 118], t, { p, seed: 862, w: 2.4 });
  stroke(c, circlePts(507, 456, 8, 22), t, { p, seed: 863, w: 2.6 }); line(c, [510, 474], [514, 520], t, { p, seed: 864, w: 2.2 });
  box(c, 456, SY - 4, 38, 10, t, { p, seed: 865, w: 2 });
}
// the people: o.k = { man, old, kid, front, cond, drv } alphas; faces/poses per person
function folk(c, t, o = {}) {
  const k = o.k || {}, F = {};
  if (k.man > 0) F.man = stick(c, { x: SEAT.man, y: SY, h: 138, t, alpha: k.man, face: 'flat', look: 0.4, pose: { sit: true }, seed: 751 });
  if (k.old > 0) { F.old = stick(c, { x: SEAT.old, y: SY, h: 130, t, alpha: k.old, face: o.oldFace || 'flat', look: o.oldLook ?? 0.3, pose: { sit: true, tilt: o.oldTilt || 0 }, seed: 761 });
    stroke(c, circlePts(F.old.head[0] + F.old.R * 0.55, F.old.head[1] - F.old.R * 0.8, F.old.R * 0.42), t, { w: 2.2, seed: 762, alpha: k.old });   // her bun
    stroke(c, [[F.old.head[0] - F.old.R * 1.2, F.old.head[1] + F.old.R * 1.6], [F.old.head[0], F.old.head[1] + F.old.R * 2.4], [F.old.head[0] + F.old.R * 1.2, F.old.head[1] + F.old.R * 1.6]], t, { w: 2, seed: 763, alpha: k.old * 0.8 });   // shawl
    if (o.oldGrin) grin(c, F.old, t, o.oldLook ?? 0.3, o.oldGrin * k.old); }
  if (k.kid > 0) F.kid = stick(c, { x: SEAT.kid, y: SY, h: 92, t, alpha: k.kid, face: o.kidFace || 'flat', look: o.kidLook ?? 0.3, pose: { sit: true, ...(o.kidPoint ? { armL: [lerp(-0.36, -1.75, o.kidPoint), lerp(0.08, 0.1, o.kidPoint)] } : {}) }, seed: 771 });
  if (k.front > 0) F.front = stick(c, { x: SEAT.front, y: SY, h: 138, t, alpha: k.front, face: 'flat', look: 1, pose: { sit: true }, seed: 781 });
  if (k.drv > 0) { F.drv = stick(c, { x: 474, y: SY, h: 140, t, alpha: k.drv, face: o.drvFace || 'flat', look: o.drvLook ?? 1, pose: { sit: true, armR: [1.55, 0.25] }, seed: 791 }); if (o.drvGrin) grin(c, F.drv, t, o.drvLook ?? 1, o.drvGrin * k.drv); }
  if (k.cond > 0) { F.cond = stick(c, { x: o.condX ?? 52, y: G, h: 168, t, alpha: k.cond, cap: true, face: 'flat', look: o.condLook ?? 1, pose: o.condPose || {}, seed: 795 }); box(c, F.cond.handL[0] - 10, F.cond.handL[1] - 4, 20, 16, t, { seed: 796, w: 2, alpha: k.cond }); }
  return F;
}
const ringHead = (c, f, t, k, col = CH.yellow, seed = 871) => { if (f && k > 0) stroke(c, circlePts(f.head[0], f.head[1], f.R * 1.7), t, { col, w: 2.4, seed, p: k }); };
const talk = (c, f, t, L, id, col = CH.chalk, dir = 1) => { if (f && t > L.a(id) && t < L.b(id) + 0.2) rings(c, f.head[0] + dir * f.R * 1.2, f.head[1] + f.R * 0.3, t, 1, col, dir); };
// you (standing or sitting); x, look, face, pose
const you = (c, t, o) => stick(c, { x: o.x, y: o.sit ? SY : G, h: o.sit ? 145 : 160, t, p: o.p ?? 1, alpha: o.a ?? 1, face: o.face || 'flat', look: o.look ?? 1, pose: { ...(o.sit ? { sit: true } : {}), ...(o.pose || {}) }, seed: 221 });

// ---------------------------------------------------------------- scenes
function sHook(c, t, L) {
  if (t < L.a('hook2') - 0.15) {
    ground(c, t, seg(t, -0.3, 0.2));
    busOut(c, lerp(560, -520, E(t, 0, L.b('hook') + 0.6, ease.inOut)), G - 16, t, seg(t, -0.2, 0.1));
    label(c, 'आखिरी बस', 270, 140, 34, t, { k: seg(t, 0.4, 0.9), seed: 901 });
    return;
  }
  // a loop of road that never reaches home
  const k = seg(t, L.a('hook2') - 0.15, L.a('hook2') + 0.6);
  stroke(c, circlePts(270, 430, 170, 110, -1.6, 1.02, 48), t, { p: k, w: 3, seed: 911 }); stroke(c, circlePts(270, 430, 128, 74, -1.6, 1.02, 40), t, { p: k, w: 2, seed: 912, alpha: 0.6 });
  const a = (t - L.a('hook2')) * 1.6, bx = 270 + Math.cos(a) * 149, by = 430 + Math.sin(a) * 92;
  if (k > 0.6) { c.save(); c.translate(bx, by); c.rotate(a + Math.PI / 2); box(c, -22, -10, 44, 20, t, { seed: 913, w: 2.4 }); c.restore(); }
  // home, out of reach
  const hx = 270, hy = 205; stroke(c, [[hx - 34, hy], [hx - 34, hy - 46], [hx, hy - 76], [hx + 34, hy - 46], [hx + 34, hy], [hx - 34, hy]], t, { p: seg(t, L.a('hook2'), L.a('hook2') + 0.6), w: 2.6, seed: 914 });
  text(c, 'घर', hx, hy - 22, 20, { col: CH.yellow, alpha: k });
  stroke(c, [[270, 318], [270, 236]], t, { p: seg(t, L.a('hook2') + 0.6, L.a('hook2') + 1.0), w: 2.2, seed: 915, wob: 1.5 });
  const nh = L.w('hook2', 'नहीं', 3.2); if (t > nh - 0.1) { const q = seg(t, nh - 0.1, nh + 0.3); stroke(c, [[248, 258], [292, 296]], t, { col: R, w: 4, p: clamp(q * 2), seed: 916 }); stroke(c, [[292, 258], [248, 296]], t, { col: R, w: 4, p: clamp(q * 2 - 1), seed: 917 }); }
}
function sStop(c, t, L) {
  const s0 = L.a('time') - 0.2, p = seg(t, s0, s0 + 0.7);
  stroke(c, circlePts(458, 100, 22), t, { p, w: 2.4, seed: 921 }); c.beginPath(); c.arc(469, 94, 19, 0, TAU); c.fillStyle = CH.board; c.fill();
  const tc = L.w('time', '1', 0.8); clock(c, 270, 150, 28, '1:00', t, CH.chalk, seg(t, tc - 0.1, tc + 0.25));
  ground(c, t, p);
  // the bus pulls in (behind the streetlight)
  const arr = E(t, L.a('arrive') + 0.2, L.a('arrive') + 2.4, ease.out), door = seg(t, L.b('arrive'), L.b('arrive') + 0.5);
  const b = t > L.a('arrive') ? busOut(c, lerp(580, 262, arr), G - 16, t, 1, { door }) : null;
  chaiStall(c, 18, G, 1, t, p); dog(c, 150, G, 1, t, p); streetLight(c, 238, G, 1.25, t, p, flick(t));
  // you: waiting, then into the bus
  const go = E(t, L.a('climb') + 0.2, L.b('climb')), x = lerp(196, b ? b.door : 340, go);
  if (go < 1) you(c, t, { x, a: 1 - seg(go, 0.8, 1), look: t > L.a('arrive') ? 1 : (Math.sin(t * 0.8) > 0 ? 1 : 0.2), face: t > L.a('noroute') + 0.3 && t < L.a('board') + 0.4 ? 'worried' : 'flat', pose: go > 0 ? { walk: t * 8 } : {} });
  if (b) {
    const nr = seg(t, L.a('noroute') + 0.3, L.a('noroute') + 0.7) * (1 - seg(t, L.a('climb'), L.a('climb') + 0.3)); if (nr > 0) stroke(c, circlePts(b.route[0], b.route[1], 34, 24), t, { col: R, w: 2.6, seed: 931, p: nr });
    const bd = seg(t, L.a('board') + 0.4, L.a('board') + 0.8) * (1 - seg(t, L.a('climb'), L.a('climb') + 0.3)); if (bd > 0) stroke(c, circlePts(b.board[0], b.board[1], 98, 24), t, { col: CH.yellow, w: 2.6, seed: 932, p: bd });
  }
}
function sInside(c, t, L) {
  const s0 = L.a('four') - 0.2, p = seg(t, s0, s0 + 0.6);
  busIn(c, t, p, { off: 700 * t });
  const pk = seg(t, L.a('four'), L.a('four') + 0.6);
  const F = folk(c, t, { k: { man: pk, old: pk, kid: pk, front: pk, cond: p, drv: p }, condLook: t > L.a('nolook') ? -1 : 1 });
  // named one by one
  for (const [who, w, sd] of [['old', 'बूढ़ी', 941], ['kid', 'बच्चा', 942], ['man', 'आदमी', 943], ['front', 'ड्राइवर', 944]]) { const tw = L.w('list', w, 1); ringHead(c, F[who], t, seg(t, tw, tw + 0.3) * (1 - seg(t, tw + 1.0, tw + 1.4)), CH.yellow, sd); }
  if (t > L.a('quiet') && t < L.b('quiet') + 0.3) text(c, 'श्श्श…', 300, 380, 20, { col: CH.grey, alpha: seg(t, L.a('quiet'), L.a('quiet') + 0.3) });
  // you: in at the door, ask the conductor, then sit
  const sat = t > L.a('sit') + 0.3, f = sat ? you(c, t, { x: SEAT.you, sit: true, look: 0.5 }) : you(c, t, { x: 118, look: -1, face: t > L.a('odd') ? 'worried' : 'flat', p: seg(t, s0 + 0.2, s0 + 0.7) });
  talk(c, f, t, L, 'q1', CH.chalk, -1); talk(c, F.cond, t, L, 'c1', CH.grey, 1);
  if (t > L.a('odd') && t < L.a('sit') + 0.3) question(c, 140, 372, 30, t, seg(t, L.a('odd'), L.a('odd') + 0.3), CH.yellow);
}
function sWindow(c, t, L) {
  // the window, close: the bus stops on an empty road... the stop you got on at
  const s0 = L.a('stop') - 0.2, p = seg(t, s0, s0 + 0.6), X = 50, Y = 190, Wd = 440, Hd = 330;
  shade(c, X, Y, Wd, Hd, 0.92 * p); box(c, X, Y, Wd, Hd, t, { p, seed: 951, w: 3.4 }); box(c, X + 10, Y + 10, Wd - 20, Hd - 20, t, { p, seed: 952, w: 1.6, alpha: 0.5 });
  const moving = 1 - seg(t, L.a('stop') + 0.3, L.b('stop'));
  c.save(); c.beginPath(); c.rect(X + 4, Y + 4, Wd - 8, Hd - 8); c.clip();
  line(c, [X, Y + 270], [X + Wd, Y + 270], t, { p, seed: 953, alpha: 0.7 });
  if (moving > 0) for (let i = 0; i < 4; i++) { const lx = X + ((i * 120 - t * 900) % 560 + 560) % 560 - 60; line(c, [lx, Y + 60 + i * 50], [lx + 70, Y + 60 + i * 50], t, { col: CH.grey, alpha: 0.4 * moving, w: 2, seed: 954 + i }); }
  const k = id => seg(t, L.a(id) + 0.2, L.a(id) + 0.9);
  theStop(c, t, 0.95, X + 40, Y + 270, { chai: k('chai'), dog: k('dog'), lamp: k('lamp') });
  c.restore();
  if (t > L.a('familiar') && t < L.a('same')) question(c, 440, 170, 36, t, seg(t, L.a('familiar'), L.a('familiar') + 0.3), CH.yellow);
  const sm = seg(t, L.a('same') + 0.2, L.a('same') + 0.8); if (sm > 0) { stroke(c, circlePts(270, 385, 200, 100), t, { col: CH.yellow, w: 3, seed: 961, p: sm }); label(c, 'यहीं से चढ़े थे', 270, 160, 26, t, { k: sm, col: CH.yellow, seed: 962 }); }
}
function sPhone(c, t, L) {
  const s0 = L.a('phone') - 0.2, p = seg(t, s0, s0 + 0.5);
  busIn(c, t, p, { still: true });
  const F = folk(c, t, { k: { man: 1, old: 1, kid: 1, front: 1, drv: 1 } });
  const up = t > L.a('told'), x = lerp(118, 360, E(t, L.a('told'), L.a('q2') + 0.3));
  const f = up ? you(c, t, { x, look: 1, face: 'o', pose: t > L.a('q2') ? { armR: [2.2, 0.3] } : { walk: t * 10 } }) : you(c, t, { x: SEAT.you, sit: true, look: 0.3, face: 'worried', pose: { armR: [0.6, 1.6] } });
  if (!up) phoneIn(c, f, t, 1, true);
  if (up) sweat(c, f.head[0] + f.R * 1.2, f.head[1] - f.R * 0.2, 6, t, 1);
  talk(c, f, t, L, 'q2', R, 1);
  if (t > L.a('q2')) label(c, 'रोको!', x + 10, 330, 28, t, { k: seg(t, L.a('q2'), L.a('q2') + 0.3) * (1 - seg(t, L.b('silent'), L.b('silent') + 0.3)), col: R, seed: 971 });
  if (t > L.a('silent')) text(c, '…', F.drv.head[0], F.drv.head[1] - 40, 30, { col: CH.grey, alpha: seg(t, L.a('silent'), L.a('silent') + 0.3) });
  // the phone, close: no network
  const pk = seg(t, L.a('phone') + 0.3, L.a('phone') + 0.7) * (1 - seg(t, L.a('told') - 0.2, L.a('told') + 0.1));
  bigPhone(c, 270, 380, 190, t, pk, (g, sx, sy, sw, sh) => {
    for (let i = 0; i < 4; i++) box(g, sx + sw / 2 - 30 + i * 16, sy + 70 - i * 10, 10, 12 + i * 10, t, { seed: 975 + i, w: 2, col: CH.grey });
    const nk = seg(t, L.a('nonet') + 0.2, L.a('nonet') + 0.6); stroke(g, [[sx + sw / 2 - 40, sy + 30], [sx + sw / 2 + 40, sy + 90]], t, { col: R, w: 4, p: nk, seed: 979 });
    text(g, 'No network', sx + sw / 2, sy + 140, 18, { col: R, alpha: nk }); text(g, 'नेटवर्क नहीं', sx + sw / 2, sy + 172, 18, { col: R, alpha: nk });
  });
}
function sOld(c, t, L) {
  const s0 = L.a('oldlook') - 0.2, p = seg(t, s0, s0 + 0.5);
  busIn(c, t, p, { still: true });
  const tg = L.w('smile', 'मुस्कान', 1.2), kidUp = seg(t, L.a('kidpoint') + 0.3, L.a('kidpoint') + 0.7), gone = seg(t, L.a('nowoman') + 0.1, L.a('nowoman') + 0.6);
  const F = folk(c, t, { k: { man: 1, old: 1, kid: 1, front: 1, drv: 1 }, oldLook: t > L.a('oldlook') + 0.3 ? -1 : 0.3, oldFace: t > tg ? 'smile' : 'flat', oldGrin: seg(t, tg, tg + 0.4) * 0.85,
    kidFace: t > L.a('kidpoint') + 0.3 ? 'happy' : 'flat', kidLook: t > L.a('kidpoint') ? -1 : 0.3, kidPoint: kidUp * (1 - seg(t, L.a('mother'), L.a('mother') + 0.3)) });
  const angry = t > L.a('angry') && t < L.b('q4') + 0.3;
  const f = you(c, t, { x: 118, look: t > L.a('mother') ? 1 : 1, face: angry ? 'worried' : t > L.a('o1') ? 'o' : 'worried' });
  talk(c, F.old, t, L, 'o1', CH.chalk, -1); talk(c, F.old, t, L, 'o2', CH.chalk, -1); talk(c, f, t, L, 'q3', CH.chalk, 1); talk(c, f, t, L, 'q4', R, 1); talk(c, F.kid, t, L, 'k1', CH.yellow, -1);
  if (angry) for (let i = 0; i < 3; i++) stroke(c, [[f.head[0] - 18 + i * 14, f.head[1] - f.R * 1.6], [f.head[0] - 12 + i * 14, f.head[1] - f.R * 2.3]], t, { col: R, w: 2.6, seed: 981 + i });
  if (t > L.a('kidpoint') + 0.4 && t < L.a('mother')) text(c, 'हा हा', SEAT.kid, 380, 22, { col: CH.yellow, alpha: seg(t, L.a('kidpoint') + 0.4, L.a('kidpoint') + 0.7) });
  // his mother's seat: empty
  const ms = seg(t, L.a('mother') + 0.3, L.a('mother') + 0.7); if (ms > 0) stroke(c, circlePts(SEAT.mom, SY - 50, 44, 70), t, { col: CH.yellow, w: 2.4, seed: 985, p: ms });
  if (gone > 0) { ghostOf(c, { x: SEAT.mom, y: SY, h: 130, t, pose: { sit: true }, seed: 986, alpha: gone }); question(c, SEAT.mom, 380, 34, t, seg(t, L.a('empty'), L.a('empty') + 0.3), R); }
}
function sAfter(c, t, L) {
  // the lights come back: only three passengers... and the driver turns round
  const s0 = L.a('back') - 0.2, p = seg(t, s0, s0 + 0.2);
  const zin = E(t, L.a('turn') - 0.1, L.b('face') + 0.4), z = 1 + 0.8 * zin;
  c.save(); c.translate(W / 2, lerp(420, 360, zin)); c.scale(z, z); c.translate(-lerp(W / 2, 460, zin), -lerp(420, 470, zin));
  busIn(c, t, p, { still: true });
  const turned = seg(t, L.a('turn') + 0.6, L.a('turn') + 1.1), fc = L.w('face', 'आपके', 0.8);
  const F = folk(c, t, { k: { old: 1, kid: 1, drv: 1 }, oldLook: -1, oldFace: 'smile', oldGrin: 0.6, kidLook: -1, drvLook: lerp(1, -1, turned), drvFace: turned > 0.5 ? 'smile' : 'flat', drvGrin: seg(t, fc, fc + 0.4) });
  const f = you(c, t, { x: SEAT.you, sit: true, look: t > L.a('turn') ? 1 : 0.3, face: t > L.a('turn') ? 'o' : 'worried' });
  for (const [who, f2] of [['man', null], ['front', null]]) ghostOf(c, { x: SEAT[who], y: SY, h: 138, t, pose: { sit: true }, seed: 991 + SEAT[who], alpha: 0.6 * (1 - seg(t, L.a('turn'), L.a('turn') + 0.5)) });
  for (const [id, g, n] of [['w1', F.old, '1'], ['w2', F.kid, '2'], ['w3', f, '3']]) { const k = seg(t, L.a(id), L.a(id) + 0.25) * (1 - seg(t, L.a('turn'), L.a('turn') + 0.3)); if (k > 0) label(c, n, g.head[0], g.head[1] - g.R * 2.4, 22, t, { k, col: id === 'w3' ? R : CH.yellow, seed: 995 + n.charCodeAt(0) }); }
  talk(c, F.drv, t, L, 'd1', R, -1);
  heart(c, f.head[0], f.head[1] + f.R * 3, 8, t, seg(t, L.a('turn'), L.a('turn') + 0.3) * (1 - seg(t, L.a('face') + 0.6, L.a('face') + 1)));
  c.restore();
  if (t < L.a('back') + 0.12) blackout(c, 0.5);   // the lights flicker back
}
function sEnd(c, t, L) {
  // through the window: the same bus at the same stop, and a man waiting who looks like you
  const s0 = L.a('look2') - 0.2, p = seg(t, s0, s0 + 0.6), X = 50, Y = 170, Wd = 440, Hd = 360;
  shade(c, X, Y, Wd, Hd, 0.92 * p); box(c, X, Y, Wd, Hd, t, { p, seed: 1001, w: 3.4 }); box(c, X + 10, Y + 10, Wd - 20, Hd - 20, t, { p, seed: 1002, w: 1.6, alpha: 0.5 });
  c.save(); c.beginPath(); c.rect(X + 4, Y + 4, Wd - 8, Hd - 8); c.clip();
  const gy = Y + 300; line(c, [X, gy], [X + Wd, gy], t, { p, seed: 1003, alpha: 0.7 });
  const bk = seg(t, L.a('samebus') + 0.2, L.a('samebus') + 0.9);
  c.save(); c.translate(X + 250, gy); c.scale(0.62, 0.62); c.translate(-(X + 250), -gy); if (bk > 0) busOut(c, X + 250, gy - 10, t, bk); c.restore();
  chaiStall(c, X + 20, gy, 0.75, t, p); streetLight(c, X + 205, gy, 0.95, t, p, flick(t));
  const mk = seg(t, L.a('waiting') + 0.3, L.a('waiting') + 0.9);
  const m = mk > 0 ? stick(c, { x: X + 140, y: gy, h: 120, t, p: mk, face: 'flat', look: 1, seed: 221 }) : null;
  c.restore();
  const lk = seg(t, L.a('lookslike') + 0.3, L.a('lookslike') + 0.7) * (1 - seg(t, L.a('ticket'), L.a('ticket') + 0.3)); if (m && lk > 0) { stroke(c, circlePts(m.head[0], m.head[1] + 30, 40, 70), t, { col: CH.yellow, w: 2.6, seed: 1011, p: lk }); label(c, 'आप?', m.head[0], Y - 22, 26, t, { k: lk, col: CH.yellow, seed: 1012 }); }
  // the conductor's ticket, pushed in
  const tk = E(t, L.a('ticket') + 0.2, L.a('ticket') + 1.0, ease.out);
  if (tk > 0) {
    blackout(c, 0.55 * tk);
    const z = lerp(0.5, 1, tk) * (1 + 0.12 * E(t, L.a('prev'), L.a('prev') + 1.2)); c.save(); c.translate(270, 400); c.scale(z, z); c.rotate(-0.05);
    shade(c, -170, -85, 340, 170, 0.95, '#101114'); box(c, -170, -85, 340, 170, t, { seed: 1021, w: 3 });
    for (let i = 0; i < 9; i++) line(c, [-110, -70 + i * 17], [-110, -62 + i * 17], t, { seed: 1022 + i, w: 1.6, alpha: 0.6 });
    text(c, 'TICKET', 30, -52, 18, { col: CH.grey });
    const pv = seg(t, L.a('prev') - 0.1, L.a('prev') + 0.3); if (pv > 0) { text(c, 'PREVIOUS', 30, -2, 32, { col: R, alpha: pv }); text(c, 'PASSENGER', 30, 38, 32, { col: R, alpha: pv }); }
    else text(c, '…', 30, 10, 30, { col: CH.grey });
    c.restore();
    // his hand, holding it out
    stroke(c, [[540, 560], [430, 500]], t, { w: 3, seed: 1031, p: clamp(tk * 1.5) });
  }
}
const SCENES = [['hook', sHook], ['time', sStop], ['four', sInside], ['stop', sWindow], ['phone', sPhone], ['oldlook', sOld], ['back', sAfter], ['look2', sEnd]];
const DRAW = sequence(K, SCENES, { after(c, t, L) {
  if (t > L.a('dark') + 0.35 && t < L.a('back')) blackout(c, 1);
  endQuestion(c, t, L);
} });
const SFX = [
  [0.15, 'pop', { f: 1800, gain: 0.22 }],
  [s => s.lines[K.arrive].a + 1.4, 'creak', { dur: 1.0, gain: 0.3 }], [s => s.lines[K.arrive].b, 'door', {}], [s => s.lines[K.climb].a + 0.3, 'steps', { n: 4, gap: 0.35, gain: 0.18 }],
  [s => s.lines[K.c1].a, 'whisper', { dur: 1.2, gain: 0.04 }],
  [s => s.lines[K.stop].a + 0.6, 'creak', { dur: 1.0, gain: 0.3 }], [s => s.lines[K.same].a + 0.9, 'stinger', { gain: 0.45, root: 37 }],
  [s => s.lines[K.phone].a + 0.3, 'tap', { gain: 0.35 }], [s => s.lines[K.told].a + 0.2, 'steps', { n: 4, gap: 0.22, gain: 0.2 }],
  [s => s.lines[K.smile].a + 0.6, 'riser', { dur: 0.9, gain: 0.2 }], [s => s.lines[K.empty].a + 0.4, 'stinger', { gain: 0.55, root: 37 }],
  [s => s.lines[K.dark].a + 0.4, 'boom', { gain: 0.6 }], [s => s.lines[K.back].a, 'hit', { gain: 0.3 }],
  [s => s.lines[K.turn].a, 'heartbeat', { n: 6, gap: 0.6, gain: 0.8 }], [s => s.lines[K.face].a + 0.6, 'stinger', { gain: 0.7, root: 37 }],
  [s => s.lines[K.d1].a, 'whisper', { dur: 1.6, gain: 0.06 }], [s => s.lines[K.samebus].a, 'riser', { dur: 1.2, gain: 0.2 }],
  [s => s.lines[K.prev].a, 'boom', { gain: 0.7 }], [s => s.lines[K.prev].a, 'hit', { gain: 0.7 }],
];

export default {
  ...LOOK,
  slug: 'bus-never-stops', title: 'इस बस में बैठने के बाद कोई घर वापस नहीं जाता!',
  voices: {
    nar: VOICE.nar,
    you: VOICE.you,
    cond: VOICE.man2,
    old: { ...VOICE.woman, speed: 0.88, stability: 0.55 },
    kid: VOICE.kid,
    drv: VOICE.dbl,
  },
  music: { root: 37, scale: 'phrygian', prog: [0, 1, 0, 6], chord: 6, level: 0.055, bells: false, pulse: false, warmth: 480, duck: 0.55, attack: 2 },
  ambience: tl => { const L = tl.at(0).lines, T0 = tl.at(0).start; return [
    { type: 'night', from: 0, to: T0 + L[K.climb].b, gain: 0.45 }, { type: 'wind', from: 0, to: tl.total, gain: 0.16 },
    { type: 'drone', from: T0 + L[K.arrive].a, to: tl.total, gain: 0.5 }, { type: 'room', from: T0 + L[K.four].a, to: tl.total, gain: 0.3 }]; },
  cover: { shot: 'ride', at: 0.968 },   // the conductor's ticket: PREVIOUS PASSENGER
  shots: [
    { id: 'ride', min: 0, lead: 0.1, tail: 1.0, gap: 0.18, oneTake: { tighten: 0.4 },
      vo: LINES,
      sfx: SFX,
      draw: DRAW },
  ],
};
