// The Isdal Woman, part 3/5 — the woman with eight identities (hotel records, the names, the witnesses, the last hotel:
// Hordaheimen, room 407, 23 Nov 1970). Chalk look, ElevenLabs one take. Shared props: isdal.mjs.
// Make it:  node make.mjs --reel=isdal3   (soundtrack only: --audio-only)
import { G, R, Y, B, P, GR, ORANGE, GREY, WIG, TAU, has, wAt, box, line, ground, blackout, glow, rings, ghostOf, W, H, clamp, lerp, seg, ease, E, CH,
  stroke, circlePts, rectPts, fill, stick, text, label, question, woman, unknownWoman, valley, money, hotelCard, hotel, taxi, calendar, europe,
  magnifier, partTag, nextCard, SERIES, MUSIC } from '../isdal.mjs';
import { sequence } from '../horror.mjs';
import { cloud } from '../chalk.mjs';

const LINES = [
  // the hook: one name here, another there
  { id: 'hook', text: 'सोचिए, आप एक नाम से किसी होटल में चेक-इन करते हैं।', gap: 0.3 },
  { id: 'become', text: 'फिर दूसरे शहर जाते हैं, और बिल्कुल अलग इंसान बन जाते हैं।', gap: 0.4 },
  { id: 'again', text: 'और यही बार-बार करते हैं, यूरोप के अलग-अलग देशों में।', gap: 0.5 },
  { id: 'pattern', text: 'इसडाल वुमन केस में, जाँचकर्ताओं को ठीक यही अजीब पैटर्न मिला।', gap: 0.6 },
  // the identities
  { id: 'records', text: 'पुलिस ने होटलों के रजिस्ट्रेशन रिकॉर्ड्स खंगाले।', gap: 0.3 },
  { id: 'eight', text: 'और पता चला, कि उस औरत ने कम से कम आठ अलग-अलग पहचानों का इस्तेमाल किया था।', gap: 0.5 },
  { id: 'some', text: 'उनमें से कुछ नाम थे…', gap: 0.3 },
  { id: 'n1', text: 'जेनेवीव लांसिए।', gap: 0.2 },
  { id: 'n2', text: 'क्लाउडिया टिल्ट।', gap: 0.2 },
  { id: 'n3', text: 'क्लाउडिया नीलसन।', gap: 0.2 },
  { id: 'n4', text: 'एलेक्सिया ज़ार्ना-मर्चेज़।', gap: 0.2 },
  { id: 'n5', text: 'वेरा यार्ले।', gap: 0.2 },
  { id: 'n6', text: 'और एलिज़ाबेथ लीनहाउवर।', gap: 0.5 },
  { id: 'details', text: 'सिर्फ़ नाम ही नहीं बदलते थे। उसकी जन्मतिथि, पता, और बाकी जानकारी भी, हर बार अलग होती थी।', gap: 0.4 },
  { id: 'belgian', text: 'वो अक्सर ख़ुद को, बेल्जियम की बताती थी।', gap: 0.3 },
  { id: 'unverified', text: 'लेकिन जाँच में, इनमें से कोई भी पहचान उसकी असली साबित नहीं हो सकी।', gap: 0.5 },
  { id: 'how', text: 'एक औरत, इतनी सारी पहचानों के बीच कैसे घूम सकती थी?', gap: 0.3 },
  { id: 'recog', text: 'क्या वो पहचाने जाने से बच रही थी?', gap: 0.3 },
  { id: 'danger', text: 'क्या वो किसी ख़तरनाक चीज़ में शामिल थी?', gap: 0.3 },
  { id: 'reason', text: 'या फिर, अपनी असली कहानी छुपाने की कोई और वजह थी?', gap: 0.6 },
  // the witnesses
  { id: 'witness', text: 'जाँचकर्ताओं ने उन लोगों से भी पूछताछ की, जिन्होंने उसे देखा था।', gap: 0.3 },
  { id: 'fashion', text: 'कुछ होटल कर्मचारियों को वो, एक फ़ैशनेबल, अच्छे कपड़े पहनने वाली औरत के रूप में याद थी।', gap: 0.3 },
  { id: 'rooms', text: 'वो कभी-कभी कमरा बदलने को कहती थी।', gap: 0.3 },
  { id: 'accent', text: 'उसकी बोली में विदेशी लहजा था, और वो अलग-अलग भाषाएँ बोलती थी।', gap: 0.4 },
  { id: 'butnobody', text: 'लेकिन कोई भी वो एक चीज़ नहीं बता पाया, जिसकी पुलिस को सबसे ज़्यादा ज़रूरत थी।', gap: 0.4 },
  { id: 'realname', text: 'उसका असली नाम।', gap: 0.6 },
  // the last hotel
  { id: 'important', text: 'फिर जाँच में, एक अहम बात सामने आई।', gap: 0.3 },
  { id: 'last', text: 'उसका आख़िरी पक्का होटल स्टे, बर्गन के होटल होर्डाहाइमेन में था।', gap: 0.3 },
  { id: 'regname', text: 'वहाँ उसने अपना नाम लिखा, एलिज़ाबेथ लीनहाउवर।', gap: 0.3 },
  { id: 'room', text: 'कमरा नंबर 407।', gap: 0.4 },
  { id: 'checkout', text: '23 नवंबर, 1970 को उसने चेक-आउट किया, कैश में पेमेंट किया, और एक टैक्सी मँगवाई।', gap: 0.4 },
  { id: 'lastseen', text: 'ये आख़िरी बार था, जब उसे पक्के तौर पर ज़िंदा देखा गया।', gap: 0.5 },
  { id: 'sixdays', text: 'छह दिन बाद, उसकी लाश इसडालेन में मिली।', gap: 0.6 },
  { id: 'where', text: 'होटल छोड़ने के बाद, वो कहाँ गई?', gap: 0.3 },
  { id: 'whomet', text: 'वो किससे मिली?', gap: 0.3 },
  { id: 'gap6', text: 'और उन छह दिनों में, आख़िर हुआ क्या था?', gap: 0.6 },
  // the cliffhanger
  { id: 'nextpart', text: 'भाग 4 में, हम उसके आख़िरी कदमों, और उस फ़ॉरेंसिक जाँच को देखेंगे, जिसने इस रहस्य को और भी डरावना बना दिया।', gap: 0.8 },
  { id: 'ask', text: 'भाग 4 जल्द…', silent: true, dur: 2.6, gap: 0 },
];
// the Sarvam take already breathes between lines: short beats to 30%, dramatic pauses to 60%
LINES.forEach(l => { if (l.gap && !l.silent) l.gap = +(l.gap * (l.gap <= 0.4 ? 0.3 : 0.6)).toFixed(2); });
const K = {}; LINES.forEach((l, i) => { K[l.id] = i; });

// the six names, each with its own "look" (wig colour, hat, glasses) for the identity swaps
const IDS = [
  ['n1', 'जेनेवीव लांसिए', WIG, {}],
  ['n2', 'क्लाउडिया टिल्ट', '#e8d9b0', { hat: true }],
  ['n3', 'क्लाउडिया नीलसन', '#3a2a22', { glasses: true }],
  ['n4', 'एलेक्सिया ज़ार्ना-मर्चेज़', R, {}],
  ['n5', 'वेरा यार्ले', GREY, { hat: true, glasses: true }],
  ['n6', 'एलिज़ाबेथ लीनहाउवर', '#d8b25a', {}],
];

// ---------------------------------------------------------------- local props
// a small hotel front (for the hook): a box with a sign and a door
function miniHotel(c, x, t, p, name, seed) {
  if (p <= 0) return;
  box(c, x - 70, G - 190, 140, 190, t, { p, seed });
  for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) box(c, x - 54 + k * 40, G - 172 + r * 50, 24, 30, t, { p: seg(p, 0.3, 1), seed: seed + 1 + r * 3 + k, w: 1.6 });
  box(c, x - 16, G - 54, 32, 54, t, { p, seed: seed + 8, w: 2 });
  label(c, name, x, G - 214, 15, t, { k: seg(p, 0.5, 1), col: Y, seed: seed + 9 });
}
// a hotel counter with a clerk behind it; bubble = what they remember
function counter(c, x, t, p, seed) {
  stroke(c, [[x - 80, G - 90], [x + 80, G - 90], [x + 80, G], [x - 80, G - 1], [x - 80, G - 90]], t, { p, w: 2.6, seed });
  return stick(c, { x, y: G - 30, h: 130, t, p, face: 'flat', look: 1, seed: seed + 1 });
}
// a speech bubble with a few words
function bubble(c, x, y, s, t, k, col = CH.chalk, seed = 3301) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5);
  c.font = '700 18px "Kalam", "Nirmala UI", sans-serif'; const w = Math.max(70, c.measureText(s).width / 2 + 24);
  cloud(c, x, y, w, 34, t, clamp(k * 1.3), col); text(c, s, x, y + 2, 18, { col });
  c.restore();
}
// footprints along a path (the last walk), each with a fade
function prints(c, pts, t, a, b, o = {}) {
  pts.forEach(([x, y], i) => { const ti = lerp(a, b, i / Math.max(1, pts.length - 1)), k = seg(t, ti, ti + 0.15); if (k <= 0) return; fill(c, circlePts(x, y, 7, 4, 0, 1, 10), o.col || CH.chalk, 0.55 * k * (o.alpha ?? 1)); });
}

// ---------------------------------------------------------------- scenes
function sHook(c, t, L) {
  const p = seg(t, -0.2, 0.6);
  ground(c, t, p);
  miniHotel(c, 110, t, p, 'HOTEL · पेरिस', 3101);
  const bk = seg(t, L.a('become') - 0.1, L.a('become') + 0.5);
  miniHotel(c, 430, t, bk, 'HOTEL · ओस्लो', 3111);
  // she walks from one to the other; the wig, the hat and the name change on the way
  const w = E(t, L.a('become'), L.b('become')), x = lerp(110, 430, w), sw = w > 0.5;
  woman(c, t, x, G, 140, { walking: w > 0 && w < 1, look: 1, hair: sw ? '#e8d9b0' : WIG, hat: sw, seed: 3121, p });
  hotelCard(c, 150, 230, 'नाम: एक', t, seg(t, L.a('hook') + 0.6, L.a('hook') + 1.0) * (1 - seg(t, L.a('become') + 0.6, L.a('become') + 1.0)), { seed: 3122, rot: -0.05 });
  hotelCard(c, 390, 230, 'नाम: दूसरा', t, seg(t, L.b('become') - 0.4, L.b('become')), { seed: 3123, rot: 0.05 });
  // again and again: more cards pile up behind
  const ak = seg(t, L.a('again') + 0.2, L.b('again'));
  for (let i = 0; i < 4; i++) { const k = clamp(ak * 4 - i); if (k > 0) hotelCard(c, 160 + i * 70, 330 + (i % 2) * 40, '?', t, k, { seed: 3124 + i, rot: (i - 1.5) * 0.08, size: 26 }); }
  const pk = seg(t, L.a('pattern') + 0.2, L.a('pattern') + 0.6);
  if (pk > 0) { blackout(c, 0.45 * pk); label(c, 'इसडाल वुमन केस', 270, 200, 30, t, { k: pk, col: Y, seed: 3130 }); label(c, 'एक औरत • कई नाम', 270, 470, 24, t, { k: seg(t, L.w('pattern', 'पैटर्न', 3) - 0.1, L.w('pattern', 'पैटर्न', 3) + 0.3), col: R, seed: 3131 }); }
}
function sNames(c, t, L) {
  const s0 = L.a('records') - 0.2, p = seg(t, s0, s0 + 0.5), go = seg(t, L.a('some') - 0.1, L.a('some') + 0.4);
  label(c, 'होटल रजिस्ट्रेशन रिकॉर्ड्स', 270, 80, 22, t, { k: p, seed: 3201 });
  // before the names: a big 8 and a stack of cards
  if (go < 1) {
    c.save(); c.globalAlpha *= 1 - go;
    for (let i = 0; i < 5; i++) hotelCard(c, 270 + (i - 2) * 10, 330 + (i - 2) * 12, '', t, seg(t, L.a('records') + 0.2 + i * 0.12, L.a('records') + 0.5 + i * 0.12), { seed: 3202 + i, rot: (i - 2) * 0.06 });
    const ek = seg(t, L.w('eight', 'आठ', 2.6) - 0.1, L.w('eight', 'आठ', 2.6) + 0.3);
    if (ek > 0) { glow(c, 270, 520, 120, '232,87,79', 0.2 * ek); text(c, '8', 270, 530, 110 * (0.7 + 0.3 * ease.back(ek)), { col: R, alpha: ek }); label(c, 'पहचानें', 270, 620, 22, t, { k: ek, col: R, seed: 3208 }); }
    c.restore();
  }
  // the six names, one by one, each a card with a tiny portrait in that look
  IDS.forEach(([id, name, hair, look], i) => {
    const k = seg(t, L.a(id) - 0.05, L.a(id) + 0.3) * go; if (k <= 0) return;
    const cx = i % 2 ? 395 : 145, cy = 190 + Math.floor(i / 2) * 140;
    hotelCard(c, cx, cy, name, t, k, { seed: 3210 + i * 3, rot: (i % 2 ? 0.04 : -0.04), size: name.length > 18 ? 15 : 18 });
    c.save(); c.globalAlpha *= clamp(k * 1.5); woman(c, t, cx - 82, cy + 40, 46, { hair, ...look, seed: 3230 + i }); c.restore();
  });
}
function sDetails(c, t, L) {
  const s0 = L.a('details') - 0.2, p = seg(t, s0, s0 + 0.5);
  // one card, its fields scribbled over and rewritten again and again
  box(c, 90, 170, 360, 260, t, { p, seed: 3301, col: '#d9c49a' }); text(c, 'HOTEL · REGISTRATION', 270, 196, 14, { col: CH.grey, alpha: p });
  const fields = [['नाम', 0, 230], ['जन्म', L.w('details', 'जन्मतिथि', 2.4), 290], ['पता', L.w('details', 'पता', 3.2), 350]];
  fields.forEach(([f, ta, y], i) => {
    const k = seg(t, (i ? ta : L.a('details')) - 0.1, (i ? ta : L.a('details')) + 0.3); if (k <= 0) return;
    text(c, f + ':', 110, y, 20, { align: 'left', alpha: k });
    const n = Math.floor((t - ta) * 3) % 4;   // the value keeps being rewritten
    for (let j = 0; j < 3; j++) stroke(c, [[190 + j * 70, y + 4], [210 + j * 70, y - 8 - ((j + n) % 3) * 3], [230 + j * 70, y + 2], [250 + j * 70, y - 6]], t, { w: 2, seed: 3310 + i * 10 + j + n * 3, alpha: k * 0.8 });
    if (t > ta + 0.6) stroke(c, [[180, y - 2], [420, y - 6]], t, { w: 2.4, col: R, seed: 3340 + i + n, p: seg(t, ta + 0.6, ta + 0.9), alpha: 0.7 });
  });
  label(c, 'हर बार अलग', 270, 400, 20, t, { k: seg(t, L.w('details', 'अलग', 5) - 0.1, L.w('details', 'अलग', 5) + 0.3), col: Y, seed: 3350 });
  // "Belgian?" — the nationality she usually gave
  const bk = seg(t, L.w('belgian', 'बेल्जियम', 1.2) - 0.1, L.w('belgian', 'बेल्जियम', 1.2) + 0.3);
  if (bk > 0) { label(c, 'बेल्जियम?', 200, 500, 26, t, { k: bk, seed: 3351 }); for (let i = 0; i < 3; i++) fill(c, rectPts(300 + i * 22, 482, 22, 36), ['#1a1a1a', Y, R][i], 0.7 * bk); stroke(c, rectPts(300, 482, 66, 36), t, { w: 2, seed: 3352, alpha: bk }); question(c, 400, 498, 26, t, bk, CH.chalk); }
  // none of them could be verified
  const uk = seg(t, L.a('unverified') + 0.4, L.b('unverified'));
  if (uk > 0) { stroke(c, [[100, 180], [440, 420]], t, { p: uk, w: 4, col: R, seed: 3353 }); label(c, 'एक भी असली नहीं', 270, 600, 24, t, { k: seg(uk, 0.5, 1), col: R, seed: 3354 }); }
}
function sWhyNames(c, t, L) {
  const s0 = L.a('how') - 0.2, p = seg(t, s0, s0 + 0.5);
  // the same woman, several looks behind her at once
  IDS.slice(0, 4).forEach(([, , hair, look], i) => { const k = p * 0.35; c.save(); c.globalAlpha *= k; woman(c, t, 270 + (i - 1.5) * 70, 560, 200, { hair, ...look, seed: 3401 + i }); c.restore(); });
  unknownWoman(c, t, 270, 580, 230, p, { seed: 3410 });
  [['recog', 'पहचाने जाने से बचना?', 140, 170, CH.chalk], ['danger', 'कुछ ख़तरनाक?', 410, 240, R], ['reason', 'कोई और वजह?', 160, 290, Y]].forEach(([id, s, x, y, col], i) => label(c, s, x, y, 20, t, { k: seg(t, L.a(id), L.a(id) + 0.3), col, seed: 3420 + i }));
}
function sWitness(c, t, L) {
  const s0 = L.a('witness') - 0.2, p = seg(t, s0, s0 + 0.5);
  ground(c, t, p);
  counter(c, 140, t, p, 3501);
  // her at the desk: fashionable (hat, glasses, a smart coat)
  woman(c, t, 400, G, 160, { p, hat: true, glasses: seg(t, L.a('fashion'), L.a('fashion') + 0.3) > 0.5, hair: '#e8d9b0', look: -1, seed: 3510 });
  const b1 = seg(t, L.w('fashion', 'फ़ैशनेबल', 2.5) - 0.1, L.w('fashion', 'फ़ैशनेबल', 2.5) + 0.3) * (1 - seg(t, L.a('rooms'), L.a('rooms') + 0.2));
  bubble(c, 170, 300, 'बहुत फ़ैशनेबल थी', t, b1, CH.chalk, 3520);
  if (b1 > 0) for (const [x, y] of [[360, 400], [460, 420]]) { stroke(c, [[x - 6, y], [x + 6, y]], t, { col: Y, w: 2, seed: 3521 + x, alpha: b1 }); stroke(c, [[x, y - 6], [x, y + 6]], t, { col: Y, w: 2, seed: 3523 + x, alpha: b1 }); }
  const b2 = seg(t, L.a('rooms') + 0.1, L.a('rooms') + 0.4) * (1 - seg(t, L.a('accent'), L.a('accent') + 0.2));
  bubble(c, 170, 300, 'कमरा बदलना है…', t, b2, Y, 3530);
  if (b2 > 0) { box(c, 60, 150, 60, 70, t, { seed: 3531, alpha: b2 }); text(c, '312', 90, 185, 16, { alpha: b2, col: CH.grey }); stroke(c, [[130, 185], [190, 185]], t, { seed: 3532, alpha: b2, w: 2 }); stroke(c, [[180, 175], [190, 185], [180, 195]], t, { seed: 3533, alpha: b2, w: 2 }); box(c, 200, 150, 60, 70, t, { seed: 3534, alpha: b2 }); text(c, '?', 230, 185, 22, { alpha: b2, col: Y }); }
  const b3 = seg(t, L.a('accent') + 0.1, L.a('accent') + 0.4) * (1 - seg(t, L.a('butnobody'), L.a('butnobody') + 0.2));
  if (b3 > 0) ['Bonjour', 'Guten Tag', 'Hello'].forEach((s, i) => bubble(c, 150 + (i % 2) * 260, 170 + i * 70, s, t, clamp(b3 * 3 - i), [CH.chalk, P, B][i], 3540 + i));
  // nobody could give the one thing that mattered
  const rk = seg(t, L.a('realname'), L.a('realname') + 0.3);
  if (rk > 0) { blackout(c, 0.5 * rk); hotelCard(c, 270, 330, 'असली नाम: ?', t, rk, { seed: 3550, col: R, size: 24 }); question(c, 270, 480, 60, t, rk, R); }
}
function sHotel(c, t, L) {
  const s0 = L.a('important') - 0.2, p = seg(t, s0, s0 + 0.5);
  ground(c, t, p);
  const lit = seg(t, L.w('room', '407', 1) - 0.2, L.w('room', '407', 1) + 0.3);
  const hk = seg(t, L.w('last', 'होर्डाहाइमेन', 4) - 0.6, L.w('last', 'होर्डाहाइमेन', 4) + 0.4);
  const r = hotel(c, 170, G, t, Math.max(hk, p * 0.15), { name: 'HORDAHEIMEN', lit });
  label(c, 'बर्गन', 170, 225, 16, t, { k: hk, seed: 3601, col: CH.grey });
  if (lit > 0 && r) { stroke(c, [[r.room[0] + 22, r.room[1]], [340, r.room[1] - 70]], t, { col: Y, w: 2.2, seed: 3602, p: lit }); label(c, 'कमरा 407', 410, r.room[1] - 80, 22, t, { k: lit, col: Y, seed: 3603 }); }
  // the name she signed
  hotelCard(c, 390, 200, 'एलिज़ाबेथ लीनहाउवर', t, seg(t, L.w('regname', 'एलिज़ाबेथ', 3) - 0.1, L.w('regname', 'एलिज़ाबेथ', 3) + 0.3) * (1 - seg(t, L.a('room') + 0.6, L.a('room') + 0.9)), { seed: 3604, rot: 0.05, size: 15 });
  // 23 Nov: check-out, cash, a taxi
  calendar(c, 420, 150, 'नवंबर 1970', '23', t, seg(t, L.a('checkout'), L.a('checkout') + 0.3) * (1 - seg(t, L.a('sixdays') - 0.2, L.a('sixdays'))), { seed: 3605, w: 150, h: 130, size: 40 });
  const ck = seg(t, L.w('checkout', 'कैश', 4.5) - 0.1, L.w('checkout', 'कैश', 4.5) + 0.3);
  money(c, 330, 420, 'kr', t, ck, GR, 3606); money(c, 350, 450, 'kr', t, ck, GR, 3607);
  const tk = seg(t, L.w('checkout', 'टैक्सी', 6) - 0.2, L.w('checkout', 'टैक्सी', 6) + 0.3), drive = E(t, L.a('lastseen') + 0.6, L.b('lastseen') + 0.2, ease.in);
  taxi(c, 410 + drive * 260, G, t, tk);
  // her, walking out to it, for the last time
  const out = E(t, L.a('lastseen') - 0.2, L.a('lastseen') + 0.6);
  if (out > 0 && drive < 0.05) woman(c, t, lerp(190, 380, out), G, 120, { walking: out < 1, look: 1, hair: '#d8b25a', seed: 3610, alpha: 1 - seg(out, 0.85, 1) });
  label(c, 'आख़िरी बार ज़िंदा देखी गई', 290, 110, 20, t, { k: seg(t, L.w('lastseen', 'आख़िरी', 0.6), L.w('lastseen', 'आख़िरी', 0.6) + 0.3), col: R, seed: 3611 });
}
function sGap(c, t, L) {
  const s0 = L.a('sixdays') - 0.2, p = seg(t, s0, s0 + 0.5);
  // the calendar runs 23 → 29
  const day = Math.min(29, 23 + Math.floor(seg(t, L.a('sixdays') + 0.2, L.a('sixdays') + 1.8) * 6.99));
  calendar(c, 270, 170, 'नवंबर 1970', String(day), t, p, { seed: 3701, w: 170, h: 150, size: 48, col: day === 29 ? R : Y });
  label(c, '6 दिन', 270, 285, 24, t, { k: seg(t, L.a('sixdays') + 1.6, L.a('sixdays') + 1.9), col: R, seed: 3702 });
  // from the hotel to Isdalen: a dotted path with gaps nobody can fill
  const hk = seg(t, L.a('sixdays') + 0.4, L.a('sixdays') + 1.0);
  box(c, 50, 430, 70, 110, t, { p: hk, seed: 3703 }); text(c, '407', 85, 470, 16, { col: Y, alpha: hk });
  stroke(c, [[380, 540], [430, 420], [470, 470], [520, 380]], t, { p: hk, w: 2.6, seed: 3704 }); text(c, 'इसडालेन', 450, 570, 18, { alpha: hk, col: CH.grey });
  const path = []; for (let i = 0; i <= 12; i++) path.push([lerp(130, 390, i / 12), 500 - Math.sin(i / 12 * Math.PI) * 90]);
  prints(c, path.slice(0, 3), t, L.a('where'), L.a('where') + 0.6); prints(c, path.slice(10), t, L.a('sixdays') + 1.0, L.a('sixdays') + 1.3, { col: R });
  [['where', 'कहाँ गई?', 200, 390], ['whomet', 'किससे मिली?', 300, 360], ['gap6', 'क्या हुआ?', 270, 620]].forEach(([id, s, x, y], i) => { const k = seg(t, L.a(id), L.a(id) + 0.3); if (k > 0) { question(c, path[4 + i * 2][0], path[4 + i * 2][1], 26, t, k, i === 2 ? R : Y); label(c, s, x, y - 40 * (i < 2), 20, t, { k, col: i === 2 ? R : CH.chalk, seed: 3710 + i }); } });
}
function sNext(c, t, L) {
  const s0 = L.a('nextpart') - 0.2, p = seg(t, s0, s0 + 0.5);
  // her last steps, and the magnifying glass of the forensic examination
  const steps = []; for (let i = 0; i < 9; i++) steps.push([90 + i * 45, 470 - (i % 2) * 18 - i * 6]);
  prints(c, steps, t, L.a('nextpart') + 0.2, L.w('nextpart', 'कदमों', 2) + 0.4);
  label(c, 'आख़िरी कदम', 170, 330, 22, t, { k: seg(t, L.w('nextpart', 'कदमों', 2) - 0.1, L.w('nextpart', 'कदमों', 2) + 0.3), seed: 3801 });
  const fk = seg(t, L.w('nextpart', 'फ़ॉरेंसिक', 3.6) - 0.1, L.w('nextpart', 'फ़ॉरेंसिक', 3.6) + 0.4);
  magnifier(c, 400, 400, 40, t, fk, Y); label(c, 'फ़ॉरेंसिक जाँच', 380, 260, 22, t, { k: fk, col: Y, seed: 3802 });
  const dk = seg(t, L.w('nextpart', 'डरावना', 6.5) - 0.1, L.w('nextpart', 'डरावना', 6.5) + 0.3); if (dk > 0) { blackout(c, 0.4 * dk); question(c, 270, 560, 50, t, dk, R); }
}
const SCENES = [['hook', sHook], ['records', sNames], ['details', sDetails], ['how', sWhyNames], ['witness', sWitness], ['important', sHotel], ['sixdays', sGap], ['nextpart', sNext]];

export default {
  ...SERIES,
  slug: 'isdal-woman-3', title: 'इसडाल वुमन (भाग 3): एक औरत, आठ पहचानें',   // title = the cover text
  music: MUSIC,
  ambience: tl => { const S = tl.at(0), Ls = S.lines, T = S.start, at = k => T + Ls[K[k]].a; return [
    { type: 'drone', from: 0, to: tl.total, gain: 0.45 }, { type: 'city', from: 0, to: at('records'), gain: 0.2 },
    { type: 'room', from: at('records'), to: at('sixdays'), gain: 0.28 }, { type: 'clock', from: at('sixdays'), to: at('nextpart'), gain: 0.18 },
    { type: 'wind', from: at('sixdays'), to: tl.total, gain: 0.3 }]; },
  cover: { shot: 'isdal', at: 0.3 },   // the cards with her names
  shots: [
    { id: 'isdal', min: 0, lead: 0.1, tail: 0.6, gap: 0.05, oneTake: { tighten: 0.4 },
      vo: LINES,
      sfx: [
        [0.15, 'pop', { f: 1800, gain: 0.2 }],
        [s => s.lines[K.hook].a + 0.6, 'paper', { gain: 0.3 }],
        [s => s.lines[K.become].a, 'steps', { n: 6, gap: 0.42, gain: 0.18 }],
        [s => s.lines[K.pattern].a + 0.3, 'stinger', { gain: 0.45, root: 38 }],
        [s => wAt(K, s, 'eight', 'आठ', 2.6), 'hit', { gain: 0.45 }],
        ...['n1', 'n2', 'n3', 'n4', 'n5', 'n6'].map((id, i) => [s => s.lines[K[id]].a, 'pop', { f: 500 + i * 60, gain: 0.18 }]),
        [s => s.lines[K.details].a + 0.3, 'scribble', { gain: 0.3 }], [s => wAt(K, s, 'details', 'जन्मतिथि', 2.4), 'scribble', { gain: 0.3 }],
        [s => s.lines[K.unverified].a + 0.5, 'scribble', { gain: 0.35 }],
        [s => s.lines[K.how].a, 'heartbeat', { n: 4, gap: 0.6, gain: 0.5 }],
        [s => s.lines[K.witness].a, 'bell', { gain: 0.25 }],
        [s => s.lines[K.realname].a, 'stinger', { gain: 0.55, root: 38 }],
        [s => wAt(K, s, 'room', '407', 1), 'chime', { gain: 0.3 }],
        [s => wAt(K, s, 'checkout', 'कैश', 4.5), 'coins', { gain: 0.3 }],
        [s => s.lines[K.lastseen].a + 0.6, 'whoosh', { dur: 1.2, gain: 0.2 }],
        [s => s.lines[K.sixdays].a + 0.2, 'tick', { gain: 0.4 }], [s => s.lines[K.sixdays].a + 1.0, 'tick', { gain: 0.4 }], [s => s.lines[K.sixdays].a + 1.8, 'stinger', { gain: 0.5, root: 38 }],
        [s => s.lines[K.gap6].a, 'heartbeat', { n: 4, gap: 0.6, gain: 0.55 }],
        [s => s.lines[K.nextpart].b - 0.3, 'stinger', { gain: 0.6, root: 38 }],
      ],
      draw: sequence(K, SCENES, { after: (c, t, L) => { partTag(c, t, 3); nextCard(c, t, L, 4); } }) },
  ],
};

// the cartoon version (stories/sisdal3toon.mjs) uses the same lines and the same voiced take
export { LINES, K };
