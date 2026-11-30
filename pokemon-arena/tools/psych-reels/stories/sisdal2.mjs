// The Isdal Woman, part 2/5 — the suitcases of secrets (Bergen station, 1970). Chalk look, ElevenLabs one take.
// Shared props: isdal.mjs. Make it:  node make.mjs --reel=isdal2   (soundtrack only: --audio-only)
import { G, R, Y, B, P, GR, ORANGE, GREY, TAU, has, wAt, box, line, ground, blackout, glow, rings, ghostOf, W, H, clamp, lerp, seg, ease, E, CH,
  stroke, circlePts, rectPts, fill, stick, text, label, question, woman, unknownWoman, suitcase, wig, money, lipstick, glasses, notebook, hotelCard,
  station, europe, magnifier, cutLabel, partTag, nextCard, SERIES, MUSIC } from '../isdal.mjs';
import { sequence } from '../horror.mjs';

const LINES = [
  // the recap
  { id: 'recap', text: 'पिछले भाग में, पुलिस को बर्गन रेलवे स्टेशन पर, दो सूटकेस मिले थे।' },
  { id: 'believed', text: 'माना जा रहा था, कि वो इसडालेन में मिली, उसी रहस्यमयी औरत के हैं।', gap: 0.4 },
  { id: 'notordinary', text: 'लेकिन उनके अंदर जो मिला, वो बिल्कुल भी आम नहीं था।', gap: 0.6 },
  // the suitcases
  { id: 'contents', text: 'अंदर कपड़े थे, मेकअप का सामान, चश्मे, कंघियाँ, विदेशी करेंसी, और कई विग।', gap: 0.4 },
  { id: 'moneyeu', text: 'यूरोप के अलग-अलग देशों के पैसे थे।', gap: 0.3 },
  { id: 'personal', text: 'उसका निजी सामान था।', gap: 0.4 },
  { id: 'strangest', text: 'लेकिन सबसे अजीब बात ये थी, कि जिन लेबल्स से उसके सामान की पहचान हो सकती थी, वो हटा दिए गए थे।', gap: 0.4 },
  { id: 'notone', text: 'और ये सिर्फ़ एक लेबल की बात नहीं थी।', gap: 0.3 },
  { id: 'many', text: 'कई चीज़ों से, पहचान की जानकारी, जानबूझकर हटाई गई थी।', gap: 0.5 },
  { id: 'then', text: 'फिर एक और अहम खोज हुई।', gap: 0.3 },
  { id: 'prints', text: 'सामान में मिले एक चश्मे पर, उसी औरत की उंगलियों के निशान थे।', gap: 0.4 },
  { id: 'hers', text: 'यानी सूटकेस उसी के थे।', gap: 0.3 },
  { id: 'stillno', text: 'लेकिन फिर भी, पुलिस ये नहीं जान पाई, कि वो असल में थी कौन।', gap: 0.6 },
  // the notebook
  { id: 'nb', text: 'फिर जाँचकर्ताओं ने, एक छोटी सी नोटबुक देखी।' },
  { id: 'combos', text: 'उसमें अक्षरों और नंबरों के अजीब कॉम्बिनेशन थे।', gap: 0.3 },
  { id: 'looked', text: 'पहली नज़र में, ये किसी सीक्रेट कोड जैसा लगा।', gap: 0.3 },
  { id: 'considered', text: 'उसके रहस्यमयी सफ़र को देखते हुए, जाँचकर्ताओं ने सोचा, कि शायद इसमें कोई गुप्त जानकारी हो।', gap: 0.4 },
  { id: 'decoded', text: 'लेकिन जब इन्हें समझा गया, तो इनमें तारीख़ें, शहर, और सफ़र निकले।', gap: 0.3 },
  { id: 'record', text: 'असल में, ये उसकी आवाजाही का रिकॉर्ड था।', gap: 0.6 },
  // the paradox
  { id: 'think', text: 'अब ज़रा सोचिए।', gap: 0.4 },
  { id: 'p1', text: 'वो अपने सामान से, पहचान वाले लेबल हटा रही थी।', gap: 0.2 },
  { id: 'p2', text: 'वो अलग-अलग नामों से सफ़र कर रही थी।', gap: 0.2 },
  { id: 'p3', text: 'फिर भी, वो लिखकर रख रही थी, कि वो कहाँ-कहाँ गई।', gap: 0.5 },
  { id: 'whyrec', text: 'जो अपनी पहचान छुपाना चाहता हो, वो इतना डिटेल्ड ट्रैवल रिकॉर्ड क्यों रखेगा?', gap: 0.4 },
  { id: 'self', text: 'क्या ये सिर्फ़ उसके अपने लिए था?', gap: 0.3 },
  { id: 'else', text: 'या किसी और के लिए?', gap: 0.7 },
  // the hotel cards
  { id: 'notmost', text: 'लेकिन नोटबुक, सबसे बड़ी खोज नहीं थी।', gap: 0.4 },
  { id: 'cards', text: 'पुलिस ने अलग-अलग शहरों के, होटल रजिस्ट्रेशन कार्ड्स मिलाने शुरू किए।', gap: 0.3 },
  { id: 'unbel', text: 'और तब कुछ ऐसा पता चला, जिस पर यक़ीन करना मुश्किल था।', gap: 0.4 },
  { id: 'same', text: 'एक ही औरत, अलग-अलग होटलों में, अलग-अलग नामों से रुकी थी।', gap: 0.4 },
  { id: 'eight', text: 'कम से कम आठ पहचानें दर्ज थीं।', gap: 0.4 },
  { id: 'dn', text: 'अलग नाम।', gap: 0.15 },
  { id: 'dd', text: 'अलग जानकारी।', gap: 0.15 },
  { id: 'one', text: 'और एक ही अनजान औरत।', gap: 0.6 },
  // the cliffhanger
  { id: 'next', text: 'भाग तीन में, हम बताएँगे कि उसने कौन से नाम इस्तेमाल किए, और पुलिस ने उन्हें एक ही औरत से कैसे जोड़ा।', gap: 0.4 },
  { id: 'hiding', text: 'लेकिन सबसे बड़ा सवाल अब भी बाकी है… वो किससे छुप रही थी?', gap: 0.8 },
  { id: 'ask', text: 'भाग 3 जल्द…', silent: true, dur: 2.6, gap: 0 },
];
// the Sarvam take already breathes between lines: short beats to 30%, dramatic pauses to 60%
LINES.forEach(l => { if (l.gap && !l.silent) l.gap = +(l.gap * (l.gap <= 0.4 ? 0.3 : 0.6)).toFixed(2); });
const K = {}; LINES.forEach((l, i) => { K[l.id] = i; });

// ---------------------------------------------------------------- local props
function comb(c, x, y, s, t, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); stroke(c, rectPts(x - s, y - s * 0.22, s * 2, s * 0.22), t, { w: 2.2, seed: 2051 }); for (let i = 0; i <= 10; i++) line(c, [x - s + i * s * 0.2, y], [x - s + i * s * 0.2, y + s * 0.4], t, { w: 1.4, seed: 2052 + i }); c.restore(); }
function fingerprint(c, x, y, s, t, k = 1, col = Y) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); for (let i = 1; i <= 5; i++) stroke(c, circlePts(x, y + i * s * 0.03, s * 0.18 * i, s * 0.24 * i, -2.6 + i * 0.05, 0.82, 16), t, { w: 1.8, col, seed: 2071 + i, p: clamp(k * 1.3) }); c.restore(); }
const tick = (c, x, y, s, t, k, col = GR, seed = 2081) => { if (k > 0) stroke(c, [[x - s, y], [x - s * 0.3, y + s * 0.7], [x + s, y - s * 0.8]], t, { w: 3.4, col, seed, p: k }); };

// ---------------------------------------------------------------- scenes
function sRecap(c, t, L) {
  // the station and the two suitcases (where part 1 left off)
  const p = seg(t, -0.2, 0.6);
  label(c, 'पिछले भाग में…', 270, 110, 22, t, { k: p, col: CH.grey, seed: 2101 });
  station(c, 270, G, t, p); ground(c, t, p);
  const sk = seg(t, L.w('recap', 'सूटकेस', 3.5) - 0.2, L.w('recap', 'सूटकेस', 3.5) + 0.4);
  suitcase(c, 210, G, 80, 54, t, { p: sk, seed: 1601 }); suitcase(c, 320, G, 90, 60, t, { p: sk, seed: 1605 });
  // believed to be hers: a dotted line from the suitcases to her outline
  const bk = seg(t, L.a('believed') + 0.2, L.a('believed') + 0.7) * (1 - seg(t, L.a('notordinary'), L.a('notordinary') + 0.3));
  if (bk > 0) { unknownWoman(c, t, 450, 400, 120, bk, { seed: 2102 }); for (let i = 0; i < 6; i++) line(c, [345 + i * 14, 540 - i * 18], [352 + i * 14, 532 - i * 18], t, { w: 2, col: Y, seed: 2103 + i, alpha: bk }); label(c, 'इसडालेन वाली औरत?', 420, 220, 18, t, { k: bk, col: Y, seed: 2110 }); }
  const nk = seg(t, L.a('notordinary') + 0.3, L.a('notordinary') + 0.7);
  if (nk > 0) { glow(c, 265, G - 40, 160, '245,200,76', 0.25 * nk); label(c, 'आम नहीं', 270, 300, 28, t, { k: nk, col: R, seed: 2111 }); }
}
function sContents(c, t, L) {
  const s0 = L.a('contents') - 0.2, p = seg(t, s0, s0 + 0.5);
  suitcase(c, 160, G, 140, 90, t, { p, open: p, seed: 1601 }); suitcase(c, 390, G, 150, 96, t, { p, open: p, seed: 1605 });
  const it = (w, fb) => seg(t, L.w('contents', w, fb) - 0.1, L.w('contents', w, fb) + 0.3);
  const ck = it('कपड़े', 0.4); if (ck > 0) stroke(c, [[70, 230], [100, 210], [130, 220], [160, 210], [190, 230], [180, 290], [80, 290], [70, 230]], t, { w: 2.4, col: P, seed: 2201, p: ck });
  if (ck > 0) label(c, 'कपड़े', 130, 320, 16, t, { k: ck, seed: 2202, col: CH.grey });
  const mk = it('मेकअप', 1.2); lipstick(c, 250, 280, 28, t, mk); if (mk > 0) label(c, 'मेकअप', 250, 320, 16, t, { k: mk, seed: 2203, col: CH.grey });
  const gk = it('चश्मे', 2.2); glasses(c, 360, 250, 30, t, gk); if (gk > 0) label(c, 'चश्मे', 360, 300, 16, t, { k: gk, seed: 2204, col: CH.grey });
  const ok = it('कंघियाँ', 2.9); comb(c, 460, 250, 34, t, ok); if (ok > 0) label(c, 'कंघियाँ', 460, 300, 16, t, { k: ok, seed: 2205, col: CH.grey });
  const fk = it('करेंसी', 3.8);
  money(c, 110, 390, 'DM', t, fk, GR, 2206); money(c, 200, 410, '£', t, fk, B, 2207); money(c, 290, 390, 'F', t, fk, P, 2208); money(c, 380, 410, 'kr', t, fk, Y, 2209); money(c, 460, 385, 'Fr', t, fk, CH.chalk, 2210);
  const wk = it('विग', 5); wig(c, 200, 160, 32, t, wk); wig(c, 340, 150, 30, t, wk, '#e8d9b0', 2211); wig(c, 450, 170, 28, t, wk, '#3a2a20', 2212);
  if (wk > 0) label(c, 'कई विग', 290, 90, 20, t, { k: wk, col: Y, seed: 2213 });
  // money from several countries; her personal things
  const ek = seg(t, L.a('moneyeu') + 0.2, L.a('moneyeu') + 0.6); if (ek > 0) label(c, 'कई देशों के पैसे', 290, 470, 20, t, { k: ek, col: GR, seed: 2214 });
}
function sLabels(c, t, L) {
  const s0 = L.a('strangest') - 0.2, p = seg(t, s0, s0 + 0.5);
  // her things in a row, each with its tag; the tags get cut one by one
  const items = [[130, 200], [400, 200], [130, 380], [400, 380], [265, 530]];
  const cutAt = [L.w('strangest', 'हटा', 4.5), L.a('notone') + 0.4, L.a('many') + 0.2, L.a('many') + 0.8, L.a('many') + 1.4];
  items.forEach(([x, y], i) => {
    const k = seg(t, s0 + 0.2 + i * 0.25, s0 + 0.6 + i * 0.25);
    if (i === 0) stroke(c, [[x - 60, y - 70], [x - 30, y - 90], [x, y - 80], [x + 30, y - 90], [x + 60, y - 70], [x + 50, y - 30], [x - 50, y - 30], [x - 60, y - 70]], t, { w: 2.2, col: P, seed: 2301, p: k });
    else if (i === 1) glasses(c, x, y - 60, 28, t, k);
    else if (i === 2) lipstick(c, x, y - 40, 26, t, k);
    else if (i === 3) comb(c, x, y - 60, 30, t, k);
    else wig(c, x, y - 70, 28, t, k);
    cutLabel(c, x, y, t, k, seg(t, cutAt[i], cutAt[i] + 0.4));
  });
  const jk = seg(t, L.w('many', 'जानबूझकर', 2.5) - 0.1, L.w('many', 'जानबूझकर', 2.5) + 0.3);
  if (jk > 0) label(c, 'जानबूझकर', 270, 90, 30, t, { k: jk, col: R, seed: 2310 });
}
function sPrints(c, t, L) {
  const s0 = L.a('then') - 0.2, p = seg(t, s0, s0 + 0.5);
  // the glasses, big; a fingerprint on the lens; the match
  glasses(c, 200, 280, 70, t, p);
  const fk = seg(t, L.w('prints', 'निशान', 3.5) - 0.4, L.w('prints', 'निशान', 3.5) + 0.3);
  fingerprint(c, 158, 280, 90, t, fk); magnifier(c, 160, 280, 44, t, fk * (1 - seg(t, L.a('hers'), L.a('hers') + 0.3)), Y);
  // a matching print next to her outline
  const mk = seg(t, L.a('prints') + 1.2, L.a('prints') + 1.8);
  if (mk > 0) { woman(c, t, 420, 470, 160, { alpha: mk * 0.8, seed: 2401, face: 'flat' }); fingerprint(c, 420, 180, 70, t, mk, Y); for (let i = 0; i < 5; i++) line(c, [250 + i * 22, 250 - i * 10], [262 + i * 22, 245 - i * 10], t, { w: 2, col: Y, seed: 2402 + i, alpha: mk }); }
  const hk = seg(t, L.a('hers'), L.a('hers') + 0.4);
  if (hk > 0) { label(c, 'सूटकेस उसी के थे', 270, 560, 24, t, { k: hk, col: GR, seed: 2410 }); tick(c, 420, 110, 18, t, hk); }
  // but still: no name
  const nk = seg(t, L.a('stillno') + 0.3, L.a('stillno') + 0.7);
  if (nk > 0) { blackout(c, 0.6 * nk); unknownWoman(c, t, 270, 560, 240, nk, { seed: 2411 }); label(c, 'नाम: ?', 270, 220, 28, t, { k: nk, col: R, seed: 2412 }); }
}
function sNotebook(c, t, L) {
  const s0 = L.a('nb') - 0.2, p = seg(t, s0, s0 + 0.5), rec = seg(t, L.a('record') - 0.1, L.a('record') + 0.5);
  const rows = ['O 22 P', 'O 28 B', 'N 4 R', 'N 9 S'];
  c.save(); c.globalAlpha *= 1 - rec;
  notebook(c, 60, 140, 210, 180, t, { p, rows, k: seg(t, L.a('combos'), L.b('combos')) * 4, size: 24, cols: [Y, CH.chalk, Y, CH.chalk], seed: 2501 });
  // a secret code? a padlock and "secret information?"
  const sk = seg(t, L.a('looked') + 0.3, L.a('looked') + 0.7) * (1 - seg(t, L.a('decoded'), L.a('decoded') + 0.3));
  if (sk > 0) { stroke(c, [...circlePts(400, 210, 26, 26, Math.PI, 0.5, 10), [426, 210]], t, { w: 3, col: R, seed: 2502, p: sk }); box(c, 366, 210, 68, 56, t, { col: R, seed: 2503, alpha: sk }); label(c, 'सीक्रेट कोड?', 400, 320, 20, t, { k: sk, col: R, seed: 2504 }); }
  const ik = seg(t, L.w('considered', 'गुप्त', 4.8) - 0.1, L.w('considered', 'गुप्त', 4.8) + 0.3) * (1 - seg(t, L.a('decoded'), L.a('decoded') + 0.3));
  if (ik > 0) label(c, 'गुप्त जानकारी?', 270, 420, 22, t, { k: ik, seed: 2505 });
  // decoded: the first entry, word by word — a date, a city, a journey
  const dk = seg(t, L.a('decoded') + 0.2, L.a('decoded') + 0.6);
  if (dk > 0) {
    stroke(c, [[275, 172], [320, 172]], t, { w: 2.4, col: Y, seed: 2506, p: dk }); stroke(c, [[310, 164], [320, 172], [310, 180]], t, { w: 2.4, col: Y, seed: 2507, p: dk });
    label(c, '22 अक्टूबर • पेरिस', 420, 172, 18, t, { k: dk, col: Y, seed: 2508 });
    [['तारीख़', 'तारीख़ें', 1.8, 120], ['शहर', 'शहर', 2.6, 270], ['सफ़र', 'सफ़र', 3.4, 420]].forEach(([s, w, fb, x], i) => label(c, s, x, 420, 22, t, { k: seg(t, L.w('decoded', w, fb) - 0.1, L.w('decoded', w, fb) + 0.3), seed: 2510 + i, col: i === 1 ? Y : CH.chalk }));
  }
  c.restore();
  // it was a record of her movements: the route on the map
  if (rec > 0) { label(c, 'आवाजाही का रिकॉर्ड', 270, 70, 22, t, { k: rec, col: Y, seed: 2520 }); europe(c, t, rec, { route: ['rome', 'genev', 'paris', 'brus', 'hamb', 'oslo', 'stav', 'bergen'], rp: seg(t, L.a('record') + 0.2, L.b('record') + 0.4), hot: ['paris'] }); }
}
function sParadox(c, t, L) {
  const s0 = L.a('think') - 0.2, p = seg(t, s0, s0 + 0.5);
  // three facts that don't fit together
  const k1 = seg(t, L.a('p1'), L.a('p1') + 0.3), k2 = seg(t, L.a('p2'), L.a('p2') + 0.3), k3 = seg(t, L.a('p3'), L.a('p3') + 0.3);
  cutLabel(c, 110, 210, t, k1, seg(t, L.a('p1') + 0.3, L.b('p1'))); if (k1 > 0) label(c, 'लेबल हटाए', 110, 290, 18, t, { k: k1, seed: 2601 });
  if (k2 > 0) { for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha *= k2; box(c, 230 + i * 10, 170 + i * 12, 70, 46, t, { seed: 2602 + i, w: 2 }); c.restore(); } text(c, '???', 275, 210, 18, { alpha: k2 }); label(c, 'झूठे नाम', 270, 290, 18, t, { k: k2, seed: 2606 }); }
  notebook(c, 390, 160, 80, 96, t, { p: k3, seed: 2607 }); if (k3 > 0) label(c, 'लिखा रिकॉर्ड', 430, 290, 18, t, { k: k3, col: Y, seed: 2608 });
  // which is it? hide everything, but write everything down
  const wk = seg(t, L.a('whyrec') + 0.3, L.a('whyrec') + 0.7);
  if (wk > 0) { stroke(c, [[110, 320], [270, 380], [430, 320]], t, { w: 2.2, col: CH.grey, seed: 2610, p: wk }); question(c, 270, 420, 56, t, wk, Y); }
  label(c, 'अपने लिए?', 150, 540, 22, t, { k: seg(t, L.a('self'), L.a('self') + 0.3), seed: 2611 });
  label(c, 'किसी और के लिए?', 380, 600, 22, t, { k: seg(t, L.a('else'), L.a('else') + 0.3), col: R, seed: 2612 });
  if (t > L.a('else') + 0.5) { const f = stick(c, { x: 470, y: 520, h: 90, t, face: 'flat', col: GREY, seed: 2613, alpha: 0.6 * seg(t, L.a('else') + 0.5, L.a('else') + 0.9) }); fill(c, circlePts(f.head[0], f.head[1], f.R * 0.95), '#000', 0.9 * seg(t, L.a('else') + 0.5, L.a('else') + 0.9)); }
}
function sCards(c, t, L) {
  const s0 = L.a('notmost') - 0.2, p = seg(t, s0, s0 + 0.5), oneK = seg(t, L.a('one') - 0.1, L.a('one') + 0.5);
  if (t < L.a('cards')) { notebook(c, 220, 260, 100, 120, t, { p, seed: 2701 }); label(c, 'सबसे बड़ी खोज?', 270, 440, 22, t, { k: seg(t, L.a('notmost') + 0.4, L.a('notmost') + 0.8), seed: 2702 }); stroke(c, [[200, 250], [340, 400]], t, { col: R, w: 3, seed: 2703, p: seg(t, L.b('notmost') - 0.4, L.b('notmost')) }); return; }
  // hotel registration cards from different cities, compared side by side
  const cities = ['OSLO', 'PARIS', 'BASEL', 'ROMA', 'STAVANGER', 'TRONDHEIM', 'BRUXELLES', 'BERGEN'];
  const fan = seg(t, L.a('cards'), L.b('same')), cols = [CH.chalk, Y, P, B, GR, CH.chalk, Y, P];
  cities.forEach((city, i) => {
    const k = clamp(fan * 8 - i * 0.8), cx = 140 + (i % 2) * 260, cy = 130 + Math.floor(i / 2) * 120;
    const x = lerp(cx, 270, oneK), y = lerp(cy, 380, oneK);
    hotelCard(c, x, y, `नाम ${i + 1}: ?????`, t, k * (1 - oneK * 0.6), { head: `HOTEL • ${city}`, col: cols[i], seed: 2710 + i * 3, rot: (i % 3 - 1) * 0.05, size: 17, sub: 'जन्म • पता • देश' });
  });
  // the count, the differences
  const ek = seg(t, L.a('eight'), L.a('eight') + 0.4) * (1 - oneK);
  if (ek > 0) { blackout(c, 0.5 * ek); label(c, 'कम से कम 8 पहचानें', 270, 370, 30, t, { k: ek, col: Y, seed: 2740 }); }
  label(c, 'अलग नाम', 170, 590, 20, t, { k: seg(t, L.a('dn'), L.a('dn') + 0.3) * (1 - oneK), seed: 2741 });
  label(c, 'अलग जानकारी', 380, 590, 20, t, { k: seg(t, L.a('dd'), L.a('dd') + 0.3) * (1 - oneK), seed: 2742 });
  // all of them: one unknown woman
  if (oneK > 0) { blackout(c, 0.55 * oneK); unknownWoman(c, t, 270, 600, 250, oneK, { seed: 2743 }); label(c, 'एक औरत', 270, 230, 26, t, { k: oneK, col: R, seed: 2744 }); }
}
function sNext(c, t, L) {
  const s0 = L.a('next') - 0.2, p = seg(t, s0, s0 + 0.5);
  // next time: the names and how they were joined to one woman
  const cards = seg(t, L.w('next', 'नाम', 3) - 0.2, L.w('next', 'नाम', 3) + 0.5);
  for (let i = 0; i < 3; i++) hotelCard(c, 140 + i * 130, 200 + (i % 2) * 30, '?????', t, clamp(cards * 3 - i), { seed: 2801 + i * 3, rot: (i - 1) * 0.08, size: 18 });
  const jk = seg(t, L.w('next', 'जोड़ा', 6) - 0.3, L.w('next', 'जोड़ा', 6) + 0.4);
  for (let i = 0; i < 3; i++) stroke(c, [[140 + i * 130, 250], [270, 360]], t, { w: 2, col: Y, seed: 2810 + i, p: jk });
  // what was she hiding from? her in the shadows: hat, dark glasses
  const hk = seg(t, L.a('hiding') + 0.3, L.a('hiding') + 0.9);
  woman(c, t, 270, 600, 220, { alpha: Math.max(p * 0.35, hk), dark: true, hat: true, glasses: true, col: hk > 0 ? CH.chalk : GREY, seed: 2820 });
  glow(c, 270, 470, 220, '232,87,79', 0.1 * hk);
  if (hk > 0) label(c, 'वो किससे छुप रही थी?', 270, 120, 26, t, { k: seg(t, L.w('hiding', 'किससे', 4.6) - 0.1, L.w('hiding', 'किससे', 4.6) + 0.3), col: R, seed: 2821 });
}
const SCENES = [['recap', sRecap], ['contents', sContents], ['strangest', sLabels], ['then', sPrints], ['nb', sNotebook], ['think', sParadox], ['notmost', sCards], ['next', sNext]];

export default {
  ...SERIES,
  slug: 'isdal-woman-2', title: 'इसडाल वुमन (भाग 2): सूटकेस के राज़',   // title = the cover text
  music: MUSIC,
  ambience: tl => { const S = tl.at(0), Ls = S.lines, T = S.start, at = k => T + Ls[K[k]].a; return [
    { type: 'drone', from: 0, to: tl.total, gain: 0.45 }, { type: 'city', from: 0, to: at('contents'), gain: 0.2 },
    { type: 'room', from: at('contents'), to: tl.total, gain: 0.28 }, { type: 'clock', from: at('think'), to: at('notmost'), gain: 0.15 }]; },
  cover: { shot: 'isdal', at: 0.82 },   // eight hotel cards, eight names
  shots: [
    { id: 'isdal', min: 0, lead: 0.1, tail: 0.6, gap: 0.05, oneTake: { tighten: 0.4 },
      vo: LINES,
      sfx: [
        [0.15, 'pop', { f: 1800, gain: 0.2 }],
        [s => s.lines[K.notordinary].a + 0.3, 'creak', { dur: 0.8, gain: 0.3 }], [s => s.lines[K.notordinary].b - 0.2, 'stinger', { gain: 0.4, root: 38 }],
        ...[['कपड़े', 0.4], ['मेकअप', 1.2], ['चश्मे', 2.2], ['कंघियाँ', 2.9], ['करेंसी', 3.8], ['विग', 5]].map(([w, fb]) => [s => wAt(K, s, 'contents', w, fb), 'pop', { f: 600, gain: 0.14 }]),
        [s => wAt(K, s, 'contents', 'करेंसी', 3.8), 'coins', { gain: 0.25 }],
        [s => wAt(K, s, 'strangest', 'हटा', 4.5), 'scribble', { gain: 0.3 }], [s => s.lines[K.many].a + 0.2, 'scribble', { gain: 0.3 }],
        [s => wAt(K, s, 'prints', 'निशान', 3.5), 'riser', { dur: 1.0, gain: 0.18 }], [s => s.lines[K.hers].a, 'chime', { gain: 0.3 }],
        [s => s.lines[K.stillno].a + 0.3, 'stinger', { gain: 0.45, root: 38 }],
        [s => s.lines[K.combos].a, 'scribble', { gain: 0.35 }], [s => s.lines[K.decoded].a + 0.2, 'paper', { gain: 0.35 }],
        [s => s.lines[K.think].a, 'heartbeat', { n: 4, gap: 0.6, gain: 0.5 }],
        [s => s.lines[K.cards].a, 'paper', { gain: 0.35 }], [s => s.lines[K.eight].a, 'stinger', { gain: 0.55, root: 38 }],
        [s => s.lines[K.one].a, 'drone', { dur: 2, gain: 0.2 }],
        [s => s.lines[K.hiding].b - 0.2, 'stinger', { gain: 0.6, root: 38 }],
      ],
      draw: sequence(K, SCENES, { after: (c, t, L) => { partTag(c, t, 2); nextCard(c, t, L, 3); } }) },
  ],
};

// the cartoon version (stories/sisdal2toon.mjs) uses the same lines and the same voiced take
export { LINES, K };
