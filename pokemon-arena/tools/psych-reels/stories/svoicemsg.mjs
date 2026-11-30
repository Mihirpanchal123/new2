// A Voice Message From Tomorrow (कल से आया वॉइस मैसेज): psychological horror, ~2.5 min, chalk look, ElevenLabs.
// The narrator reads in one natural take; the voice messages are YOUR voice through a phone speaker; your mother and
// then "you" talk through the closed door (muffled).
// Make it:  node make.mjs --reel=voicemsg      (soundtrack only: --audio-only, frames: --stills=t1,t2)
import { G, R, GHOST, FX, box, line, ground, shade, blackout, glow, clock, heart, grin, eyes, phoneIn, rings, knocks, bigPhone, voiceNote, ghostOf, sequence, endQuestion, LOOK, VOICE,
  W, H, clamp, lerp, seg, ease, E, CH, stroke, circlePts, rectPts, fill, stick, text, label, question, sweat, step } from '../horror.mjs';

const LINES = [
  // the hook
  { id: 'hook', text: 'क्या हो अगर एक रात, आपको अपने ही नंबर से वॉइस मैसेज आए…', gap: 0.2 },
  { id: 'hook2', text: 'और उसकी रिकॉर्डिंग की तारीख, कल की हो?', gap: 0.7 },
  // the first message
  { id: 'time', text: 'रात के ठीक 2:13 हो रहे थे।' },
  { id: 'sleep', text: 'आप अपने कमरे में अकेले सो रहे थे।' },
  { id: 'screen', text: 'अचानक, फ़ोन की स्क्रीन जल उठी।', gap: 0.3 },
  { id: 'newmsg', text: 'एक नया वॉइस मैसेज आया था।' },
  { id: 'sender', text: 'मैसेज भेजने वाले का नाम देखकर, आपके होश उड़ गए।', gap: 0.3 },
  { id: 'ownnum', text: 'वो आपका ही नंबर था।', gap: 0.4 },
  { id: 'glitch', text: 'आपने सोचा, शायद कोई तकनीकी गड़बड़ी होगी।' },
  { id: 'opened', text: 'लेकिन जब आपने मैसेज खोला, तो उसमें आपकी ही आवाज़ सुनाई दी।', gap: 0.4 },
  { id: 'm1a', text: 'मेरी बात ध्यान से सुनो।', voice: 'msg1', fx: FX.PHONE },
  { id: 'm1b', text: 'आज रात 2:17 पर, जो भी हो जाए, अपने कमरे का दरवाज़ा मत खोलना।', voice: 'msg1', fx: FX.PHONE, gap: 0.6 },
  { id: 'stare', text: 'आप कुछ सेकंड तक फ़ोन को देखते रहे।' },
  { id: 'yours', text: 'आवाज़ बिल्कुल आपकी थी।' },
  { id: 'breath', text: 'इतनी असली, कि उसमें साँस लेने की आवाज़ भी साफ़ सुनाई दे रही थी।', gap: 0.3 },
  { id: 'details', text: 'आपने मैसेज की डिटेल्स खोलीं।' },
  { id: 'rectime', text: 'रिकॉर्डिंग का समय था…', gap: 0.4 },
  { id: 'tomorrow', text: 'अगले दिन, सुबह 2:17।', gap: 0.7 },
  { id: 'brain', text: 'आपका दिमाग़ काम करना बंद कर चुका था।', gap: 0.3 },
  // 2:17
  { id: 'clock', text: 'तभी घड़ी में 2:17 हुए।', gap: 0.3 },
  { id: 'power', text: 'अचानक, पूरे घर की बिजली चली गई।', gap: 0.5 },
  { id: 'torch', text: 'आपने फ़ोन की टॉर्च जलाई।' },
  { id: 'silence', text: 'कमरे में सन्नाटा था।', gap: 0.3 },
  { id: 'fewsec', text: 'कुछ सेकंड बाद…', gap: 0.3 },
  { id: 'knock', text: 'ठक… ठक… ठक…', silent: true, dur: 2.6, times: [0.25, 1.05, 1.85], gap: 0.3 },
  { id: 'knocked', text: 'आपके कमरे के दरवाज़े पर दस्तक हुई।' },
  { id: 'remember', text: 'आपको पहला मैसेज याद आया।', gap: 0.3 },
  // the second message
  { id: 'second', text: 'तभी दूसरा वॉइस मैसेज आया।' },
  { id: 'panicky', text: 'इस बार आपकी आवाज़, पहले से ज़्यादा घबराई हुई थी।', gap: 0.3 },
  { id: 'm2a', text: 'जो भी बाहर है, उससे बात मत करना।', voice: 'msg2', fx: FX.PHONE },
  { id: 'm2b', text: 'और प्लीज़… खिड़की के पास मत जाना।', voice: 'msg2', fx: FX.PHONE, gap: 0.5 },
  { id: 'backaway', text: 'आप धीरे-धीरे पीछे हटने लगे।' },
  // the voice behind the door
  { id: 'momvoice', text: 'तभी दरवाज़े के बाहर से, आपकी माँ की आवाज़ आई।', gap: 0.3 },
  { id: 'mom', text: 'बेटा, दरवाज़ा खोलो। मैं हूँ।', voice: 'mom', fx: FX.MUFFLED, gap: 0.5 },
  { id: 'shocked', text: 'आप हैरान थे।' },
  { id: 'city', text: 'आपकी माँ तो दूसरे शहर में रहती थीं।' },
  { id: 'how', text: 'फिर वो यहाँ कैसे हो सकती थीं?', gap: 0.4 },
  { id: 'again', text: 'तभी दरवाज़े के बाहर से, आवाज़ दोबारा आई।' },
  { id: 'notmom', text: 'लेकिन इस बार, वो आपकी माँ की आवाज़ नहीं थी।', gap: 0.3 },
  { id: 'yourown', text: 'वो आपकी अपनी आवाज़ थी।', gap: 0.4 },
  { id: 'out', text: 'मुझे पता है तुम अंदर हो। दरवाज़ा खोल दो।', voice: 'out', fx: { ...FX.MUFFLED, rate: 0.92 }, gap: 0.6 },
  { id: 'screenoff', text: 'आपने डरकर फ़ोन की स्क्रीन बंद कर दी।', gap: 0.3 },
  // the third message
  { id: 'third', text: 'तभी तीसरा वॉइस मैसेज आया।' },
  { id: 'played', text: 'आपने काँपते हाथों से उसे चलाया।' },
  { id: 'voicecame', text: 'आवाज़ आई…', gap: 0.3 },
  { id: 'm3a', text: 'तुमने दरवाज़ा मत खोलना वाली बात तो मान ली… लेकिन एक बात बताना भूल गया।', voice: 'msg3', fx: FX.PHONE, gap: 0.4 },
  { id: 'pause3', text: 'कुछ सेकंड की ख़ामोशी।', gap: 0.5 },
  { id: 'said', text: 'फिर आवाज़ बोली…', gap: 0.4 },
  { id: 'm3b', text: 'खिड़की के बाहर मत देखना।', voice: 'msg3', fx: FX.PHONE, gap: 0.8 },
  // the twist
  { id: 'turn', text: 'आप धीरे-धीरे खिड़की की तरफ़ देखते हैं।', gap: 0.3 },
  { id: 'someone', text: 'काँच के दूसरी तरफ़, कोई खड़ा था।', gap: 0.3 },
  { id: 'lookslike', text: 'वो बिल्कुल आपकी तरह दिख रहा था।', gap: 0.3 },
  { id: 'smiled', text: 'वो मुस्कुराया…', gap: 0.3 },
  { id: 'ear', text: 'और उसने फ़ोन अपने कान से लगाया।', gap: 0.4 },
  { id: 'last', text: 'उसी समय, आपके फ़ोन पर एक आख़िरी वॉइस मैसेज आया।' },
  { id: 'named', text: 'उसका नाम था…', gap: 0.4 },
  { id: 'fyp', text: 'FROM YOUR PHONE.', gap: 0.6 },
  { id: 'notphone', text: 'लेकिन इस बार, आवाज़ फ़ोन से नहीं…', gap: 0.4 },
  { id: 'behind', text: 'आपके पीछे से आई थी।', gap: 1.0 },
  { id: 'ask', text: 'तो फिर… आपके पीछे कौन था?', silent: true, dur: 3.4, gap: 0 },
];
// the ElevenLabs take already breathes a little between lines: short beats to half, dramatic pauses to 80%
LINES.forEach(l => { if (l.gap && !l.silent) l.gap = +(l.gap * (l.gap <= 0.4 ? 0.5 : 0.8)).toFixed(2); });
const K = {}; LINES.forEach((l, i) => { K[l.id] = i; });

// ---------------------------------------------------------------- the room
// side view: ceiling (y 150), the bed on the left, a bedside table, the window on the back wall above the bed,
// a wall clock, the room door on the right (hinge right, knob left)
const DOOR = { x: 395, y: 400, w: 100 }, WIN = { x: 70, y: 215, w: 140, h: 150 };
function room(c, t, p = 1, o = {}) {
  line(c, [20, 150], [520, 150], t, { p, seed: 701 }); ground(c, t, p);
  // window: the night outside
  shade(c, WIN.x, WIN.y, WIN.w, WIN.h, 0.9 * p);
  if (o.moon !== false) { stroke(c, circlePts(WIN.x + 105, WIN.y + 35, 12), t, { p, w: 2, seed: 702, alpha: 0.7 }); c.beginPath(); c.arc(WIN.x + 111, WIN.y + 31, 10, 0, Math.PI * 2); c.fillStyle = '#040507'; c.fill(); }
  box(c, WIN.x, WIN.y, WIN.w, WIN.h, t, { p, seed: 703, w: 3 }); line(c, [WIN.x + WIN.w / 2, WIN.y], [WIN.x + WIN.w / 2, WIN.y + WIN.h], t, { p, seed: 704, w: 2 }); line(c, [WIN.x, WIN.y + WIN.h / 2], [WIN.x + WIN.w, WIN.y + WIN.h / 2], t, { p, seed: 705, w: 2 });
  // bed + pillow, bedside table
  box(c, 30, G - 62, 210, 22, t, { p, seed: 711 }); line(c, [30, G - 135], [30, G], t, { p, seed: 712, w: 3 }); line(c, [238, G - 40], [238, G], t, { p, seed: 713 });
  stroke(c, circlePts(68, G - 72, 26, 10), t, { p, w: 2.2, seed: 714 });
  box(c, 252, G - 60, 52, 60, t, { p, seed: 715 }); line(c, [252, G - 30], [304, G - 30], t, { p, seed: 716, w: 1.8 });
  // the wall clock
  if (o.clock) clock(c, 330, 255, 20, o.clock, t, o.clockCol || CH.chalk, p);
  // the door (dx = a knock jolt)
  const dx = o.shake ? Math.sin(t * 90) * 3 : 0;
  c.save(); c.translate(dx, 0); shade(c, DOOR.x + 2, DOOR.y + 2, DOOR.w - 4, G - DOOR.y - 4, 0.85 * p);
  box(c, DOOR.x, DOOR.y, DOOR.w, G - DOOR.y, t, { p, seed: 721, w: 3.2 }); box(c, DOOR.x + 18, DOOR.y + 22, DOOR.w - 36, 70, t, { p, seed: 722, w: 1.8 });
  const kj = o.handle ? Math.sin(t * 40) * 0.5 : 0; c.beginPath(); c.arc(DOOR.x + 14, DOOR.y + 110, 3.5, 0, Math.PI * 2); c.fillStyle = CH.chalk; c.globalAlpha *= p; c.fill(); c.globalAlpha /= p || 1;
  if (o.handle) line(c, [DOOR.x + 14, DOOR.y + 110], [DOOR.x + 14 + Math.cos(kj) * 16, DOOR.y + 110 + Math.sin(kj) * 16], t, { seed: 723, w: 3 });
  c.restore();
}
// you, asleep on the bed (a stick figure turned on its side, head on the pillow)
function asleep(c, t, p = 1) { c.save(); c.translate(225, G - 70); c.rotate(-Math.PI / 2); stick(c, { x: 0, y: 0, h: 150, t, p, face: 'flat', seed: 221 }); c.restore(); }
// the dark: everything black except (optionally) a torch cone from (x,y) to the far side
function darkness(c, a, cone) {
  if (a <= 0) return;
  c.save(); c.globalAlpha *= a; c.beginPath(); c.rect(0, 0, W, H);
  if (cone) { c.moveTo(cone.x, cone.y); c.lineTo(cone.x2, cone.y2 + cone.w2); c.lineTo(cone.x2, cone.y2 - cone.w2); c.closePath(); }
  c.fillStyle = '#000'; c.fill('evenodd'); c.restore();
  if (cone) fill(c, [[cone.x, cone.y], [cone.x2, cone.y2 - cone.w2], [cone.x2, cone.y2 + cone.w2]], CH.yellow, 0.07 * a * (cone.k ?? 1));
}
// the phone screen: a contact row ("आप — आपका नंबर") and a voice note; o = { k, p (played), col, title, details, rec, warn }
function msgScreen(c, sx, sy, sw, sh, t, o = {}) {
  text(c, '2:13', sx + sw / 2, sy + 8, 13, { col: CH.grey });
  text(c, o.title || 'वॉइस मैसेज', sx + sw / 2, sy + 34, 17, { col: o.col || CH.chalk });
  stroke(c, circlePts(sx + 26, sy + 76, 17), t, { w: 2.2, seed: 731, col: o.col }); text(c, 'आप', sx + 26, sy + 77, 13, { col: o.col || CH.chalk });
  text(c, 'आप', sx + 52, sy + 68, 16, { align: 'left' }); text(c, '(आपका नंबर)', sx + 52, sy + 88, 13, { align: 'left', col: CH.grey });
  if (o.ring > 0) stroke(c, circlePts(sx + 92, sy + 78, 62, 26), t, { col: R, w: 2.6, seed: 732, p: o.ring });
  voiceNote(c, sx + 6, sy + 126, sw - 12, t, { p: o.p ?? 0, col: o.col || CH.yellow, len: o.len || '0:07', seed: 733 });
  if (o.details > 0) { c.save(); c.globalAlpha *= clamp(o.details * 1.5);
    box(c, sx + 6, sy + 222, sw - 12, 118, t, { seed: 734, w: 2, p: o.details });
    text(c, 'From: आपका नंबर', sx + 16, sy + 246, 14, { align: 'left' });
    text(c, 'Recorded:', sx + 16, sy + 276, 14, { align: 'left', col: CH.grey });
    if (o.rec > 0) text(c, 'कल, 2:17 AM', sx + 16, sy + 310, 22, { align: 'left', col: R, alpha: o.rec });
    c.restore(); }
  if (o.warn) o.warn(c, sx, sy, sw, sh);
}
const PHONE_AT = [270, 395], PW = 230;
// ---------------------------------------------------------------- scenes
function sHook(c, t, L) {
  room(c, t, 0.25, { clock: '2:13' });
  const k = seg(t, 0.1, 0.6), kc = L.w('hook2', 'कल', 1.6);
  bigPhone(c, PHONE_AT[0], PHONE_AT[1], PW, t, k, (c, sx, sy, sw) => {
    text(c, '2:13', sx + sw / 2, sy + 70, 44);
    text(c, 'रात', sx + sw / 2, sy + 108, 15, { col: CH.grey });
    box(c, sx + 6, sy + 150, sw - 12, 92, t, { seed: 741, w: 2.2, p: seg(t, 0.4, 0.9) });
    text(c, 'आप (आपका नंबर)', sx + 18, sy + 172, 15, { align: 'left', alpha: seg(t, 0.6, 0.9) });
    text(c, 'नया वॉइस मैसेज', sx + 18, sy + 200, 14, { align: 'left', col: CH.grey, alpha: seg(t, 0.6, 0.9) });
    if (t > kc - 0.1) text(c, 'रिकॉर्डिंग: कल', sx + 18, sy + 226, 15, { align: 'left', col: R, alpha: seg(t, kc - 0.1, kc + 0.25) });
  });
  glow(c, PHONE_AT[0], PHONE_AT[1], 260, '150,190,255', 0.06 * k);
}
function sRoom1(c, t, L) {
  const s0 = L.a('time') - 0.2, p = seg(t, s0, s0 + 0.7), on = t > L.a('screen') + 0.2;
  room(c, t, p, { clock: '2:13' });
  const up = t > L.a('sender') - 0.1;
  if (!up) { asleep(c, t, p); if (!on) for (let i = 0; i < 2; i++) text(c, 'z', 110 + i * 18, G - 140 - i * 20 - (t * 8 % 10), 16 + i * 4, { col: CH.grey, alpha: 0.7 }); phoneIn(c, { hand: [278, G - 52] }, t, 1, on); }
  if (on) glow(c, 278, G - 64, 220, '150,190,255', 0.16 * (1 - seg(t, L.a('sender') + 0.3, L.a('sender') + 0.8)));
  if (on && !up) label(c, 'नया वॉइस मैसेज', 300, G - 130, 18, t, { k: seg(t, L.a('newmsg'), L.a('newmsg') + 0.3), seed: 742 });
  // you sit up and grab it; the close-up: it's your own number
  if (up) {
    const f = stick(c, { x: 190, y: G - 62, h: 150, t, face: t > L.a('ownnum') ? 'o' : 'flat', look: 1, pose: { sit: true, armR: [0.6, 1.6] }, seed: 221 }); phoneIn(c, f, t, 1, true);
    const k = seg(t, L.a('sender') + 0.4, L.a('sender') + 0.9); darkness(c, 0.65 * k); const gl = t > L.a('glitch') && t < L.b('glitch') ? Math.sin(t * 50) * 3 * (Math.floor(t * 6) % 3 === 0 ? 1 : 0) : 0;
    c.save(); c.translate(gl, 0);
    bigPhone(c, PHONE_AT[0], PHONE_AT[1], PW, t, k, (c, sx, sy, sw, sh) => msgScreen(c, sx, sy, sw, sh, t, { ring: seg(t, L.a('ownnum') + 0.2, L.a('ownnum') + 0.6) }));
    c.restore();
    if (t > L.a('glitch')) text(c, 'गड़बड़ी?', 270, 118, 24, { col: CH.grey, alpha: seg(t, L.a('glitch') + 0.4, L.a('glitch') + 0.8) });
  }
}
function sMsg1(c, t, L) {
  room(c, t, 0.22, { clock: '2:13' });
  const pl = seg(t, L.a('m1a'), L.b('m1b'));
  bigPhone(c, PHONE_AT[0], PHONE_AT[1], PW, t, 1, (c, sx, sy, sw, sh) => msgScreen(c, sx, sy, sw, sh, t, { p: pl }));
  if (pl > 0 && pl < 1) rings(c, PHONE_AT[0] + 90, PHONE_AT[1] - 120, t, 1, CH.yellow, 1, 751);
  label(c, 'आपकी ही आवाज़', 270, 140, 24, t, { k: seg(t, L.a('yours'), L.a('yours') + 0.3), col: CH.yellow, seed: 752 });
  if (t > L.a('breath') + 0.4) for (let i = 0; i < 3; i++) { const y0 = 470 - ((t * 30 + i * 18) % 50); stroke(c, [[330 + i * 12, y0 + 20], [336 + i * 12, y0 + 10], [330 + i * 12, y0], [336 + i * 12, y0 - 10]], t, { w: 1.8, col: CH.grey, seed: 753 + i, alpha: 0.7 }); }
}
function sDetails(c, t, L) {
  room(c, t, 0.22, { clock: '2:13' });
  const shake = t > L.a('brain') ? Math.sin(t * 40) * 2 : 0, z = 1 + 0.12 * E(t, L.a('rectime'), L.b('tomorrow'));
  c.save(); c.translate(PHONE_AT[0] + shake, PHONE_AT[1]); c.scale(z, z); c.translate(-PHONE_AT[0], -PHONE_AT[1]);
  bigPhone(c, PHONE_AT[0], PHONE_AT[1], PW, t, 1, (c, sx, sy, sw, sh) => msgScreen(c, sx, sy, sw, sh, t, { p: 1, details: seg(t, L.a('details') + 0.2, L.a('details') + 0.7), rec: seg(t, L.a('tomorrow') + 0.1, L.a('tomorrow') + 0.4) }));
  c.restore();
  if (t > L.a('brain')) for (const [x, y, s] of [[110, 230, 34], [440, 200, 40], [430, 560, 30]]) question(c, x, y, s, t, seg(t, L.a('brain') + 0.2, L.a('brain') + 0.5), R);
}
function sDark(c, t, L) {
  const s0 = L.a('clock') - 0.2, p = seg(t, s0, s0 + 0.5), late = t > L.w('clock', '2:17', 0.8);
  const kn = [0.25, 1.05, 1.85].map(d => L.a('knock') + d), hit = kn.some(k => t >= k && t < k + 0.16);
  room(c, t, p, { clock: late ? '2:17' : '2:16', clockCol: late ? R : CH.chalk, shake: hit });
  const f = stick(c, { x: 190, y: G - 62, h: 150, t, face: t > L.a('knock') ? 'worried' : t > L.a('power') ? 'o' : 'flat', look: t > L.a('knock') ? 1 : 0.6, pose: { sit: true, armR: [0.9, 1.2] }, seed: 221 });
  const torch = t > L.a('torch') + 0.3; phoneIn(c, f, t, 1, true);
  if (t > L.a('power') + 0.3) darkness(c, torch ? 0.9 : 0.97, torch ? { x: f.hand[0], y: f.hand[1] - 6, x2: 540, y2: 470, w2: 150, k: 1 } : null);
  if (torch) phoneIn(c, f, t, 1, true);
  knocks(c, DOOR.x + 50, DOOR.y + 125, kn, t);
  const rk = seg(t, L.a('remember'), L.a('remember') + 0.3); if (rk > 0) label(c, 'दरवाज़ा मत खोलना', 230, 300, 22, t, { k: rk, col: CH.yellow, seed: 761 });
}
function sMsg2(c, t, L) {
  room(c, t, 0.15, { clock: '2:17', clockCol: R }); darkness(c, 0.6);
  const pl = seg(t, L.a('m2a'), L.b('m2b')), sh = pl > 0 && pl < 1 ? Math.sin(t * 35) * 1.5 : 0;
  c.save(); c.translate(sh, 0);
  bigPhone(c, PHONE_AT[0], PHONE_AT[1], PW, t, seg(t, L.a('second') - 0.1, L.a('second') + 0.4), (c, sx, sy, sw, sh2) => msgScreen(c, sx, sy, sw, sh2, t, { p: pl, col: R, title: 'वॉइस मैसेज (2)', len: '0:04' }));
  c.restore();
  if (pl > 0 && pl < 1) rings(c, PHONE_AT[0] + 90, PHONE_AT[1] - 120, t, 1, R, 1, 771);
  label(c, 'बाहर वाले से बात मत करना', 270, 140, 20, t, { k: seg(t, L.b('m2a') - 0.6, L.b('m2a') - 0.3) * (1 - seg(t, L.a('m2b'), L.a('m2b') + 0.2)), col: R, seed: 772 });
  label(c, 'खिड़की', 270, 140, 24, t, { k: seg(t, L.w('m2b', 'खिड़की', 1), L.w('m2b', 'खिड़की', 1) + 0.3), col: R, seed: 773, strike: seg(t, L.w('m2b', 'मत', 1.6), L.w('m2b', 'मत', 1.6) + 0.3) });
}
function sDoor(c, t, L) {
  const s0 = L.a('backaway') - 0.2, p = seg(t, s0, s0 + 0.5), off = t > L.w('screenoff', 'बंद', 1.4);
  const red = t > L.a('yourown'), talk = (t > L.a('mom') && t < L.b('mom')) || (t > L.a('out') && t < L.b('out'));
  room(c, t, p, { clock: '2:17', clockCol: R, handle: t > L.a('out') && t < L.b('out') + 0.4 });
  const x = lerp(300, 205, E(t, L.a('backaway') + 0.1, L.b('backaway'))), f = stick(c, { x, y: G, h: 150, t, face: red ? 'o' : 'worried', look: 1, pose: { armR: [1.3, 0.3] }, seed: 221 });
  if (red) sweat(c, f.head[0] + f.R * 1.2, f.head[1] - f.R * 0.2, 6, t, 1);
  darkness(c, off ? 0.97 : 0.88, off ? null : { x: f.hand[0] + 4, y: f.hand[1] - 4, x2: 540, y2: 480, w2: 140 });
  if (!off) phoneIn(c, f, t, 1, true);
  if (talk) rings(c, DOOR.x - 6, DOOR.y + 80, t, 1, red ? R : '#c9c9c9', -1, 781);
  label(c, 'माँ?', DOOR.x + 50, DOOR.y - 30, 24, t, { k: seg(t, L.a('mom'), L.a('mom') + 0.3) * (1 - seg(t, L.a('again'), L.a('again') + 0.3)), seed: 782 });
  // mother lives in another city: a little map
  const mk = seg(t, L.a('city'), L.a('city') + 0.4) * (1 - seg(t, L.a('again'), L.a('again') + 0.3));
  if (mk > 0) { c.save(); c.globalAlpha *= mk; shade(c, 40, 170, 300, 120, 0.95, '#0a0a0c'); box(c, 40, 170, 300, 120, t, { seed: 783, w: 2.2 });
    c.beginPath(); c.arc(90, 250, 6, 0, Math.PI * 2); c.fillStyle = CH.yellow; c.fill(); text(c, 'आप', 90, 272, 16);
    c.beginPath(); c.arc(290, 200, 6, 0, Math.PI * 2); c.fillStyle = CH.blue; c.fill(); text(c, 'माँ', 290, 222, 16);
    for (let i = 0; i < 10; i++) line(c, [lerp(98, 282, i / 10), lerp(246, 204, i / 10)], [lerp(98, 282, (i + 0.5) / 10), lerp(246, 204, (i + 0.5) / 10)], t, { w: 1.8, seed: 784 + i });
    text(c, 'दूसरा शहर', 190, 196, 16, { col: CH.grey }); c.restore(); }
  question(c, DOOR.x + 50, DOOR.y - 40, 40, t, seg(t, L.a('how'), L.a('how') + 0.3) * (1 - seg(t, L.a('again'), L.a('again') + 0.2)), R);
  label(c, 'आपकी आवाज़?!', DOOR.x - 20, DOOR.y - 30, 22, t, { k: seg(t, L.a('yourown'), L.a('yourown') + 0.3), col: R, seed: 785 });
}
function sMsg3(c, t, L) {
  darkness(c, 1);
  const pl = seg(t, L.a('m3a'), L.b('m3a')) * 0.7 + seg(t, L.a('m3b'), L.b('m3b')) * 0.3, still = t > L.b('m3a') && t < L.a('m3b');
  bigPhone(c, PHONE_AT[0], PHONE_AT[1], PW, t, seg(t, L.a('third') - 0.1, L.a('third') + 0.4), (c, sx, sy, sw, sh) => msgScreen(c, sx, sy, sw, sh, t, { p: pl, col: GHOST, title: 'वॉइस मैसेज (3)', len: '0:09' }));
  if (!still && pl > 0 && pl < 1) rings(c, PHONE_AT[0] + 90, PHONE_AT[1] - 120, t, 1, GHOST, 1, 791);
  if (still) text(c, '…', 270, 140, 40, { col: CH.grey });
  label(c, 'खिड़की के बाहर मत देखना', 270, 140, 22, t, { k: seg(t, L.a('m3b'), L.a('m3b') + 0.3), col: R, seed: 794 });
}
function sWindow(c, t, L) {
  const s0 = L.a('turn') - 0.2, p = seg(t, s0, s0 + 0.6), z = 1 + 0.22 * E(t, L.a('someone'), L.b('ear'));
  const X = 120, Y = 170, Ww = 300, Wh = 350;
  c.save(); c.translate(270, 360); c.scale(z, z); c.translate(-270, -360);
  shade(c, X, Y, Ww, Wh, 0.95 * p, '#06070b');
  // outside the glass: him
  const hk = seg(t, L.a('someone') + 0.1, L.a('someone') + 0.8);
  if (hk > 0) { c.save(); c.beginPath(); c.rect(X + 4, Y + 4, Ww - 8, Wh - 8); c.clip();
    const ear = seg(t, L.a('ear') + 0.2, L.a('ear') + 0.7);
    const f = stick(c, { x: 270, y: Y + Wh + 120, h: 330, t, p: hk, face: 'flat', look: 0, w: 4, seed: 231, pose: { armR: [lerp(0.36, 1.6, ear), lerp(-0.08, -4.12, ear)] } });
    grin(c, f, t, 0, seg(t, L.a('smiled') + 0.1, L.a('smiled') + 0.5));
    if (ear > 0.6) phoneIn(c, { hand: [f.hand[0] + 2, f.hand[1] + 10] }, t, 1, true);
    c.restore(); }
  box(c, X, Y, Ww, Wh, t, { p, seed: 801, w: 3.6 }); line(c, [X + Ww / 2, Y], [X + Ww / 2, Y + Wh], t, { p, seed: 802, w: 2.4 }); line(c, [X, Y + Wh / 2], [X + Ww, Y + Wh / 2], t, { p, seed: 803, w: 2.4 });
  for (let i = 0; i < 2; i++) line(c, [X + 30 + i * 40, Y + 40], [X + 70 + i * 40, Y + 10], t, { w: 1.6, seed: 804 + i, alpha: 0.35 });   // glass glints
  c.restore();
  label(c, 'आप?', 270, 130, 26, t, { k: seg(t, L.a('lookslike'), L.a('lookslike') + 0.3) * (1 - seg(t, L.a('smiled'), L.a('smiled') + 0.2)), col: R, seed: 805 });
  // you, from behind, in the dark room (bottom left)
  stick(c, { x: 70, y: G + 30, h: 170, t, p, face: 'flat', look: 1, seed: 221 });
}
function sFinal(c, t, L) {
  const s0 = L.a('last') - 0.2, p = seg(t, s0, s0 + 0.5);
  darkness(c, 1);
  const behind = seg(t, L.a('behind') + 0.1, L.a('behind') + 0.7);
  // the shape behind you
  if (behind > 0) { const g = stick(c, { x: 340, y: G, h: 230, t, face: 'flat', col: '#2b2f3a', w: 7, seed: 811, alpha: behind }); eyes(c, g.head[0], g.head[1], 9, t, behind); }
  const f = stick(c, { x: 230, y: G, h: 160, t, p, face: t > L.a('notphone') ? 'o' : 'worried', look: t > L.a('behind') + 0.4 ? 0.7 : 0, pose: { armR: [0.6, 1.6] }, seed: 221 });
  const lit = t < L.w('notphone', 'नहीं', 1.6); phoneIn(c, f, t, 1, lit);
  if (lit) glow(c, f.hand[0], f.hand[1], 140, '150,190,255', 0.12);
  sweat(c, f.head[0] + f.R * 1.2, f.head[1] - f.R * 0.2, 6, t, seg(t, L.a('named'), L.a('named') + 0.3));
  label(c, 'नया वॉइस मैसेज', 270, 200, 20, t, { k: seg(t, L.a('last') + 0.4, L.a('last') + 0.7) * (1 - seg(t, L.a('fyp') - 0.1, L.a('fyp') + 0.1)), seed: 812 });
  label(c, 'FROM YOUR PHONE', 270, 200, 30, t, { k: seg(t, L.a('fyp'), L.a('fyp') + 0.3), col: R, seed: 813, strike: 0 });
  // not from the phone: cross it out
  const nx = seg(t, L.w('notphone', 'नहीं', 1.6), L.w('notphone', 'नहीं', 1.6) + 0.4);
  if (nx > 0) { stroke(c, [[f.hand[0] - 16, f.hand[1] - 22], [f.hand[0] + 16, f.hand[1] + 10]], t, { col: R, w: 3.4, p: clamp(nx * 2), seed: 814 }); stroke(c, [[f.hand[0] + 16, f.hand[1] - 22], [f.hand[0] - 16, f.hand[1] + 10]], t, { col: R, w: 3.4, p: clamp(nx * 2 - 1), seed: 815 }); }
  heart(c, f.head[0] - 4, G - 112, 8, t, seg(t, L.a('behind'), L.a('behind') + 0.3));
}
const SCENES = [['hook', sHook], ['time', sRoom1], ['opened', sMsg1], ['details', sDetails], ['clock', sDark], ['second', sMsg2], ['backaway', sDoor], ['third', sMsg3], ['turn', sWindow], ['last', sFinal]];

export default {
  ...LOOK,
  slug: 'voice-from-tomorrow', title: 'आपके ही नंबर से आया भविष्य का मैसेज!',
  voices: {
    nar: VOICE.nar,
    msg1: { ...VOICE.you },                                   // your voice, in the first message
    msg2: { ...VOICE.you, stability: 0.3, speed: 1.05 },      // ...panicking
    msg3: { ...VOICE.you, stability: 0.4, speed: 0.9 },       // ...calm, wrong
    mom: VOICE.woman,                                         // "your mother" behind the door
    out: VOICE.dbl,                                           // your own voice behind the door
  },
  music: { root: 39, scale: 'phrygian', prog: [0, 1, 0, 6], chord: 6, level: 0.055, bells: false, pulse: false, warmth: 480, duck: 0.55, attack: 2 },
  ambience: tl => [{ type: 'room', from: 0, to: tl.total, gain: 0.45 }, { type: 'drone', from: 0, to: tl.total, gain: 0.4 }],
  cover: { shot: 'night', at: 0.895 },   // your double at the window, grinning, phone at his ear
  shots: [
    { id: 'night', min: 0, lead: 0.1, tail: 1.0, gap: 0.12, oneTake: { tighten: 0.4 },
      vo: LINES,
      sfx: [
        [0.15, 'pop', { f: 1500, gain: 0.25 }],
        [s => s.lines[K.screen].a + 0.1, 'pop', { f: 1500, gain: 0.3 }], [s => s.lines[K.screen].a + 0.25, 'pop', { f: 1900, gain: 0.25 }],
        [s => s.lines[K.ownnum].a + 0.3, 'stinger', { gain: 0.35, root: 39 }],
        [s => s.lines[K.m1a].a - 0.25, 'tap', { gain: 0.4 }], [s => s.lines[K.tomorrow].a + 0.2, 'stinger', { gain: 0.55, root: 39 }],
        [s => s.lines[K.clock].a + 0.9, 'metal', { gain: 0.07, len: 0.3, pitch: 2 }],
        [s => s.lines[K.power].a + 0.3, 'boom', { gain: 0.55 }], [s => s.lines[K.power].a + 0.3, 'hit', { gain: 0.4 }], [s => s.lines[K.torch].a + 0.3, 'tap', { gain: 0.35 }],
        ...[0.25, 1.05, 1.85].map(d => [s => s.lines[K.knock].a + d, 'knock', { gain: 0.9 }]),
        [s => s.lines[K.second].a + 0.1, 'pop', { f: 1500, gain: 0.3 }], [s => s.lines[K.m2a].a - 0.25, 'tap', { gain: 0.4 }],
        [s => s.lines[K.yourown].a + 0.2, 'riser', { dur: 1.0, gain: 0.25 }], [s => s.lines[K.out].a + 0.6, 'creak', { dur: 1.0, gain: 0.25 }],
        [s => s.lines[K.screenoff].a + 0.9, 'tap', { gain: 0.35 }],
        [s => s.lines[K.third].a + 0.1, 'pop', { f: 1500, gain: 0.3 }], [s => s.lines[K.m3a].a - 0.25, 'tap', { gain: 0.4 }],
        [s => s.lines[K.m3b].b + 0.1, 'stinger', { gain: 0.55, root: 39 }],
        [s => s.lines[K.turn].a, 'heartbeat', { n: 7, gap: 0.62, gain: 0.7 }], [s => s.lines[K.someone].a + 0.6, 'stinger', { gain: 0.6, root: 39 }],
        [s => s.lines[K.last].a + 0.5, 'pop', { f: 1500, gain: 0.3 }], [s => s.lines[K.fyp].a, 'hit', { gain: 0.5 }],
        [s => s.lines[K.behind].a + 0.6, 'whisper', { dur: 1.4, gain: 0.08 }], [s => s.lines[K.behind].b + 0.1, 'boom', { gain: 0.75 }], [s => s.lines[K.behind].b + 0.1, 'stinger', { gain: 0.6, root: 39 }],
      ],
      draw: sequence(K, SCENES, { after: (c, t, L) => endQuestion(c, t, L) }) },
  ],
};
