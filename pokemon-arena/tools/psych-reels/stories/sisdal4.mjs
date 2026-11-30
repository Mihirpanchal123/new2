// The Isdal Woman, part 4/5 — the last six days (23 → 29 Nov 1970): the hotel check-out, the gap, the autopsy, the Cold War
// question. Chalk look, ElevenLabs one take. Shared props: isdal.mjs. Make it:  node make.mjs --reel=isdal4   (soundtrack only: --audio-only)
import { G, R, Y, B, P, GR, ORANGE, GREY, TAU, has, wAt, box, line, ground, blackout, glow, rings, W, H, clamp, lerp, seg, ease, E, CH,
  stroke, circlePts, rectPts, fill, stick, text, label, question, woman, unknownWoman, lyingBody, valley, money, notebook, hotelCard, hotel, taxi,
  calendar, europe, lungs, drop, pills, dna, tooth, magnifier, partTag, nextCard, SERIES, MUSIC } from '../isdal.mjs';
import { sequence } from '../horror.mjs';

const LINES = [
  // the opening
  { id: 'date', text: '23 नवंबर, 1970।', gap: 0.4 },
  { id: 'checkout', text: 'एक औरत, बर्गन के एक होटल से चेक-आउट करती है।', gap: 0.3 },
  { id: 'cash', text: 'वो कैश में पेमेंट करती है।', gap: 0.2 },
  { id: 'taxi', text: 'और एक टैक्सी मँगवाती है।', gap: 0.4 },
  { id: 'where', text: 'उसके बाद वो कहाँ गई, कोई ठीक-ठीक नहीं जानता।', gap: 0.5 },
  { id: 'sixdays', text: 'छह दिन बाद, एक सुनसान घाटी में, उसकी जली हुई लाश मिलती है।', gap: 0.5 },
  { id: 'medical', text: 'लेकिन मेडिकल जाँच में, कुछ ऐसा सामने आया, जिसे समझाना आसान नहीं था।', gap: 0.7 },
  // the last movements
  { id: 'hotel', text: 'उसका आख़िरी कन्फ़र्म्ड होटल था, होटल होर्डाहाइमेन।', gap: 0.3 },
  { id: 'room', text: 'रूम 407।', gap: 0.3 },
  { id: 'name', text: 'उसने वहाँ, एलिज़ाबेथ लीनहाउवर नाम से रजिस्टर किया था।', gap: 0.4 },
  { id: 'noacc', text: 'होटल छोड़ने के बाद, उसके सफ़र का कोई पक्का रिकॉर्ड नहीं है।', gap: 0.4 },
  { id: 'traced', text: 'पुलिस होटल रिकॉर्ड्स और उसकी नोटबुक से, उसके पहले के कई सफ़र ट्रेस कर पाई।', gap: 0.3 },
  { id: 'gap', text: 'लेकिन आख़िरी छह दिन, एक बड़ा खाली हिस्सा थे।', gap: 0.5 },
  { id: 'forensic', text: 'फिर हुई फ़ॉरेंसिक जाँच।', gap: 0.5 },
  // the autopsy
  { id: 'soot', text: 'डॉक्टरों को उसकी साँस की नली में, कालिख मिली।', gap: 0.3 },
  { id: 'co', text: 'उसके ख़ून में, कार्बन मोनोऑक्साइड भी मिला।', gap: 0.3 },
  { id: 'breathing', text: 'इसका मतलब था, कि आग जलते वक़्त, वो साँस ले रही थी।', gap: 0.5 },
  { id: 'barb', text: 'उसके शरीर में, बार्बिट्यूरेट्स भी मिले।', gap: 0.4 },
  { id: 'important', text: 'ये बड़ी खोजें थीं।', gap: 0.2 },
  { id: 'showed', text: 'इनसे पता चला, कि उसकी मौत में ड्रग्स और धुएँ की भूमिका थी।', gap: 0.3 },
  { id: 'notall', text: 'लेकिन इनसे ये साफ़ नहीं हुआ, कि आख़िर हुआ क्या-क्या था।', gap: 0.5 },
  { id: 'alone', text: 'क्या वो अकेली थी?', gap: 0.3 },
  { id: 'herself', text: 'क्या उसने वो चीज़ें ख़ुद ली थीं?', gap: 0.3 },
  { id: 'someone', text: 'क्या कोई और भी शामिल था?', gap: 0.3 },
  { id: 'before', text: 'और आग लगने से पहले, क्या हुआ था?', gap: 0.5 },
  { id: 'noanswer', text: 'सबूत इन सवालों का, पक्का जवाब नहीं दे पाए।', gap: 0.4 },
  { id: 'suicide', text: 'पुलिस ने आत्महत्या को, सबसे मुमकिन वजह माना।', gap: 0.3 },
  { id: 'uncertain', text: 'लेकिन पूरी घटना का क्रम, आज भी साफ़ नहीं है।', gap: 0.7 },
  // the cliffhanger
  { id: 'already', text: 'ये केस पहले ही अजीब था।', gap: 0.3 },
  { id: 'another', text: 'लेकिन अब, एक और संभावना पर लोगों का ध्यान जाने लगा।', gap: 0.5 },
  { id: 'year', text: 'साल था 1970।', gap: 0.3 },
  { id: 'coldwar', text: 'यूरोप, कोल्ड वॉर के बीच में था।', gap: 0.3 },
  { id: 'multiple', text: 'और ये औरत, कई पहचानों के साथ, अलग-अलग देशों में घूम रही थी।', gap: 0.5 },
  { id: 'askq', text: 'कुछ लोग, एक हैरान कर देने वाला सवाल पूछने लगे।', gap: 0.4 },
  { id: 'spy', text: 'क्या वो रहस्यमयी औरत, एक जासूस थी?', gap: 0.7 },
  { id: 'nextpart', text: 'भाग 5 में, हम इसी थ्योरी को देखेंगे, मॉडर्न साइंस की खोजों को भी, और उन बातों को, जो आज तक कोई नहीं समझा पाया।', gap: 0.8 },
  { id: 'ask', text: 'भाग 5 जल्द…', silent: true, dur: 2.6, gap: 0 },
];
// the Sarvam take already breathes between lines: short beats to 30%, dramatic pauses to 60%
LINES.forEach(l => { if (l.gap && !l.silent) l.gap = +(l.gap * (l.gap <= 0.4 ? 0.3 : 0.6)).toFixed(2); });
const K = {}; LINES.forEach((l, i) => { K[l.id] = i; });

// ---------------------------------------------------------------- props (this part only)
// the 23 → 29 November timeline: the known part solid, the six days a dashed blank with a question mark
function timeline(c, t, y, p, gk, o = {}) {
  if (p <= 0) return; const x0 = 90, x1 = 450;
  c.save(); c.globalAlpha *= clamp(p * 1.5);
  line(c, [30, y], [x0, y], t, { w: 3.4, seed: 2401, p });
  for (const [x, s] of [[x0, '23 नवंबर'], [x1, '29 नवंबर']]) { line(c, [x, y - 14], [x, y + 14], t, { w: 3, seed: 2402 + x, p }); text(c, s, x, y + 38, 18, { col: x === x0 ? CH.chalk : R }); }
  const n = 14; for (let i = 0; i < n * gk; i += 2) line(c, [lerp(x0, x1, i / n), y], [lerp(x0, x1, Math.min(1, (i + 1) / n)), y], t, { w: 2.4, col: CH.grey, seed: 2410 + i });
  if (o.q > 0) { question(c, 270, y - 50, 40, t, o.q, Y); label(c, '6 दिन: ???', 270, y - 120, 20, t, { k: o.q, col: Y, seed: 2430 }); }
  c.restore();
}
// fog drifting across the road
function fog(c, t, y, k = 1) { if (k <= 0) return; for (let i = 0; i < 4; i++) { const x = ((t * 14 + i * 160) % 720) - 90; glow(c, x, y - (i % 2) * 40, 140, '200,205,215', 0.07 * k); } }

// ---------------------------------------------------------------- scenes
function sCheckout(c, t, L) {
  const s0 = L.a('date') - 0.2, p = seg(t, s0, s0 + 0.5), hk = seg(t, L.a('checkout') - 0.1, L.a('checkout') + 0.6);
  calendar(c, 270, 300, 'नवंबर 1970', '23', t, p * (1 - hk), { seed: 2501 });
  if (hk <= 0) return;
  c.save(); c.globalAlpha *= hk;
  ground(c, t, hk); hotel(c, 150, G, t, hk, { name: 'HORDAHEIMEN', lit: 1 - seg(t, L.a('taxi'), L.a('taxi') + 0.6) });
  // she walks out of the door, pays in cash, and gets into a taxi that drives off into the fog
  const out = E(t, L.a('checkout') + 0.4, L.b('checkout')), go = E(t, L.a('taxi') + 0.9, L.a('where') + 0.6);
  const wx = lerp(150, 300, out);
  if (go < 0.15) woman(c, t, wx, G, 130, { look: 1, walking: out > 0 && out < 1, seed: 2502 });
  const ck = seg(t, L.a('cash'), L.a('cash') + 0.3) * (1 - seg(t, L.a('taxi') + 0.6, L.a('taxi') + 0.9));
  money(c, wx + 50, G - 150, 'kr', t, ck, GR, 2503); money(c, wx + 70, G - 120, 'kr', t, ck, GR, 2504); label(c, 'कैश', wx + 60, G - 200, 18, t, { k: ck, col: GR, seed: 2505 });
  taxi(c, lerp(390, 640, go), G, t, seg(t, L.a('taxi'), L.a('taxi') + 0.4));
  fog(c, t, G - 60, seg(t, L.a('taxi') + 0.6, L.a('where')));
  c.restore();
  // where did she go? six days later, the valley
  const wk = seg(t, L.a('where') + 0.2, L.a('where') + 0.6) * (1 - seg(t, L.a('medical'), L.a('medical') + 0.3));
  if (wk > 0) question(c, 460, G - 160, 46, t, wk, Y);
}
function sGap(c, t, L) {
  const s0 = L.a('sixdays') - 0.2, p = seg(t, s0, s0 + 0.5);
  timeline(c, t, 250, p, seg(t, L.a('sixdays'), L.a('sixdays') + 1.2), { q: seg(t, L.a('sixdays') + 1.0, L.a('sixdays') + 1.4) });
  // 29 Nov: the valley, small
  const vk = seg(t, L.w('sixdays', 'घाटी', 2.5) - 0.2, L.w('sixdays', 'घाटी', 2.5) + 0.5);
  if (vk > 0) { c.save(); c.translate(270, 560); c.scale(0.55, 0.55); c.translate(-270, -G); valley(c, t, vk, { seed: 9 }); lyingBody(c, t, 420, G - 8, 120, { p: vk, embers: vk * 0.6, seed: 1206 }); c.restore(); }
  // the medical examination: something hard to explain
  const mk = seg(t, L.a('medical') + 0.3, L.a('medical') + 0.7);
  if (mk > 0) { magnifier(c, 380, 470, 40, t, mk, R); label(c, 'मेडिकल जाँच', 160, 440, 22, t, { k: mk, col: R, seed: 2601 }); }
}
function sHotel(c, t, L) {
  const s0 = L.a('hotel') - 0.2, p = seg(t, s0, s0 + 0.5), tr = seg(t, L.a('traced') - 0.1, L.a('traced') + 0.4);
  // the last hotel, room 407, the name she used
  if (tr < 1) {
    c.save(); c.globalAlpha *= 1 - tr;
    ground(c, t, p); const hb = hotel(c, 140, G, t, p, { name: 'होर्डाहाइमेन', lit: seg(t, L.a('room'), L.a('room') + 0.3) });
    const rk = seg(t, L.a('room'), L.a('room') + 0.3); if (rk > 0) { stroke(c, [[hb.room[0] + 20, hb.room[1]], [330, 230]], t, { col: Y, w: 2.2, seed: 2701, p: rk }); label(c, 'रूम 407', 390, 230, 26, t, { k: rk, col: Y, seed: 2702 }); }
    hotelCard(c, 390, 360, 'एलिज़ाबेथ लीनहाउवर', t, seg(t, L.w('name', 'एलिज़ाबेथ', 1) - 0.1, L.w('name', 'एलिज़ाबेथ', 1) + 0.3), { head: 'HOTEL HORDAHEIMEN', sub: 'रूम 407 • चेक-आउट 23/11', size: 17, seed: 2703, rot: -0.05 });
    const nk = seg(t, L.a('noacc') + 0.3, L.a('noacc') + 0.7); if (nk > 0) { stroke(c, [[260, G - 10], [340, G - 60], [420, G - 30], [500, G - 80]], t, { w: 2.2, col: CH.grey, seed: 2704, p: nk }); question(c, 470, G - 130, 34, t, nk, R); label(c, 'कोई पक्का रिकॉर्ड नहीं', 390, 470, 18, t, { k: nk, col: R, seed: 2705 }); }
    c.restore();
  }
  // traced earlier journeys (records + notebook) — then the blank
  if (tr > 0) {
    const gk = seg(t, L.a('gap'), L.a('gap') + 0.5);
    europe(c, t, tr, { route: ['rome', 'basel', 'paris', 'brus', 'hamb', 'oslo', 'stav', 'bergen'], rp: seg(t, L.a('traced'), L.b('traced')), hot: gk > 0 ? ['bergen'] : [] });
    notebook(c, 380, 420, 110, 120, t, { p: tr, rows: ['O 22 P', '28 L', 'N 4 R'], size: 16, seed: 2706 });
    if (gk > 0) { stroke(c, circlePts(150, 160, 46), t, { col: R, w: 2.6, seed: 2707, p: gk }); label(c, '6 दिन: खाली', 150, 240, 22, t, { k: gk, col: R, seed: 2708 }); question(c, 150, 90, 34, t, gk, R); }
  }
  const fk = seg(t, L.a('forensic') + 0.1, L.a('forensic') + 0.4); if (fk > 0) { blackout(c, 0.6 * fk); label(c, 'फ़ॉरेंसिक जाँच', 270, 400, 30, t, { k: fk, col: Y, seed: 2709 }); }
}
function sAutopsy(c, t, L) {
  const s0 = L.a('soot') - 0.2, p = seg(t, s0, s0 + 0.5);
  label(c, 'फ़ॉरेंसिक रिपोर्ट', 270, 90, 22, t, { k: p, seed: 2801 });
  // soot in the airways, carbon monoxide in the blood: she was breathing while the fire burned
  const sk = seg(t, L.w('soot', 'कालिख', 2.5) - 0.2, L.w('soot', 'कालिख', 2.5) + 0.5);
  lungs(c, 150, 280, 70, t, p, sk);
  if (sk > 0) label(c, 'कालिख', 150, 400, 18, t, { k: sk, seed: 2802, col: CH.grey });
  const ck = seg(t, L.w('co', 'कार्बन', 1.4) - 0.1, L.w('co', 'कार्बन', 1.4) + 0.4);
  drop(c, 390, 270, 36, t, ck, 'CO'); if (ck > 0) label(c, 'ख़ून में CO', 390, 400, 18, t, { k: ck, col: R, seed: 2803 });
  const bk = seg(t, L.a('breathing') + 0.3, L.a('breathing') + 0.7);
  if (bk > 0) { stroke(c, [[150, 440], [270, 470], [390, 440]], t, { col: Y, w: 2.2, seed: 2804, p: bk }); label(c, 'आग के समय वो साँस ले रही थी', 270, 500, 20, t, { k: bk, col: Y, seed: 2805 }); }
  // barbiturates
  const pk = seg(t, L.w('barb', 'बार्बिट्यूरेट्स', 1.6) - 0.2, L.w('barb', 'बार्बिट्यूरेट्स', 1.6) + 0.4);
  pills(c, 240, 570, 18, t, pk); if (pk > 0) label(c, 'बार्बिट्यूरेट्स', 360, 590, 18, t, { k: pk, col: P, seed: 2806 });
  // important findings: drugs + smoke… but not every detail
  const ik = seg(t, L.a('important'), L.a('important') + 0.3) * (1 - seg(t, L.a('notall'), L.a('notall') + 0.3)); if (ik > 0) text(c, '!', 470, 170, 44, { col: Y, alpha: ik });
  const sh = seg(t, L.a('showed') + 0.3, L.a('showed') + 0.7); if (sh > 0) label(c, 'ड्रग्स + धुआँ', 270, 180, 24, t, { k: sh, col: GR, seed: 2807 });
  const na = seg(t, L.a('notall') + 0.3, L.a('notall') + 0.7); if (na > 0) { blackout(c, 0.45 * na); question(c, 270, 330, 64, t, na, R); label(c, 'पूरी कहानी नहीं', 270, 430, 24, t, { k: na, col: R, seed: 2808 }); }
}
function sQs(c, t, L) {
  const s0 = L.a('alone') - 0.2, p = seg(t, s0, s0 + 0.5), pol = seg(t, L.a('suicide') - 0.1, L.a('suicide') + 0.4);
  // her outline, the open questions around her
  c.save(); c.globalAlpha *= 1 - 0.7 * pol;
  unknownWoman(c, t, 270, 560, 230, p, { seed: 2901 });
  [['alone', 'अकेली थी?', 110, 200], ['herself', 'ख़ुद लिया?', 430, 200], ['someone', 'कोई और?', 100, 420], ['before', 'आग से पहले?', 440, 420]].forEach(([id, s, x, y], i) => label(c, s, x, y, 22, t, { k: seg(t, L.a(id), L.a(id) + 0.3), col: i % 2 ? Y : CH.chalk, seed: 2902 + i }));
  const nk = seg(t, L.a('noanswer') + 0.2, L.a('noanswer') + 0.6); if (nk > 0) label(c, 'पक्का जवाब नहीं', 270, 620, 22, t, { k: nk, col: R, seed: 2906 });
  c.restore();
  // the police: suicide, the main explanation — but the sequence of events is still unclear
  if (pol > 0) {
    ground(c, t, pol);
    stick(c, { x: 130, y: G, h: 160, t, p: pol, cap: true, face: 'worried', look: 1, seed: 711 });
    label(c, 'आत्महत्या?', 330, 300, 30, t, { k: seg(t, L.w('suicide', 'आत्महत्या', 1.2) - 0.1, L.w('suicide', 'आत्महत्या', 1.2) + 0.3), col: Y, seed: 2907 });
    const uk = seg(t, L.a('uncertain') + 0.2, L.a('uncertain') + 0.6);
    if (uk > 0) for (let i = 0; i < 3; i++) { const k = clamp(uk * 3 - i), x = 250 + i * 90; if (k <= 0) continue; box(c, x - 30, 400, 60, 60, t, { p: k, seed: 2908 + i }); question(c, x, 430, 24, t, k, R); if (i < 2) stroke(c, [[x + 32, 430], [x + 58, 430]], t, { p: k, w: 2.2, seed: 2912 + i }); }
  }
}
function sColdWar(c, t, L) {
  const s0 = L.a('already') - 0.2, p = seg(t, s0, s0 + 0.5), yk = seg(t, L.a('year'), L.a('year') + 0.3), cw = seg(t, L.w('coldwar', 'कोल्ड', 1.2) - 0.1, L.w('coldwar', 'कोल्ड', 1.2) + 0.6);
  const sp = seg(t, L.a('spy') + 0.1, L.a('spy') + 0.6);
  // "another possibility": a lit question before the map
  const ak = seg(t, L.a('another') + 0.3, L.a('another') + 0.7) * (1 - yk); if (ak > 0) question(c, 270, 380, 70, t, ak, Y);
  c.save(); c.globalAlpha *= 1 - 0.65 * sp;
  europe(c, t, yk, { curtain: cw, route: ['rome', 'basel', 'paris', 'brus', 'hamb', 'oslo', 'stav', 'bergen'], rp: seg(t, L.a('multiple'), L.b('multiple')) });
  label(c, '1970', 120, 80, 30, t, { k: yk, col: Y, seed: 3001 });
  label(c, 'कोल्ड वॉर', 380, 80, 26, t, { k: cw, col: R, seed: 3002 });
  const mk = seg(t, L.w('multiple', 'पहचानों', 1.8) - 0.1, L.w('multiple', 'पहचानों', 1.8) + 0.4);
  ['Claudia', 'Vera', 'Genevieve'].forEach((n, i) => hotelCard(c, 160 + i * 110, 600 - i * 18, n, t, clamp(mk * 3 - i), { size: 16, rot: -0.12 + i * 0.12, seed: 3003 + i * 3 }));
  c.restore();
  // the question: was she a spy?
  if (sp > 0) {
    glow(c, 270, 400, 260, '232,87,79', 0.1 * sp);
    woman(c, t, 270, 560, 260, { hat: true, glasses: true, dark: true, alpha: sp, seed: 3010, coatCol: GREY });
    label(c, 'जासूस?', 270, 170, 40, t, { k: seg(t, L.w('spy', 'जासूस', 2.4) - 0.1, L.w('spy', 'जासूस', 2.4) + 0.3), col: R, seed: 3011 });
  }
}
function sNext(c, t, L) {
  const s0 = L.a('nextpart') - 0.2, p = seg(t, s0, s0 + 0.5);
  // part 5: the spy theory, modern science, what nobody can explain
  woman(c, t, 130, 520, 200, { hat: true, glasses: true, dark: true, alpha: 0.85 * p, seed: 3010, coatCol: GREY });
  const tk = seg(t, L.w('nextpart', 'थ्योरी', 1.6) - 0.1, L.w('nextpart', 'थ्योरी', 1.6) + 0.3), sk = seg(t, L.w('nextpart', 'साइंस', 3) - 0.1, L.w('nextpart', 'साइंस', 3) + 0.4), qk = seg(t, L.w('nextpart', 'समझा', 6) - 0.2, L.w('nextpart', 'समझा', 6) + 0.3);
  label(c, 'जासूसी थ्योरी', 130, 220, 20, t, { k: tk, col: R, seed: 3101 });
  dna(c, 330, 380, 200, t, sk); tooth(c, 440, 380, 30, t, sk); label(c, 'मॉडर्न साइंस', 390, 220, 20, t, { k: sk, col: B, seed: 3102 });
  if (qk > 0) question(c, 390, 560, 46, t, qk, Y);
}
const SCENES = [['date', sCheckout], ['sixdays', sGap], ['hotel', sHotel], ['soot', sAutopsy], ['alone', sQs], ['already', sColdWar], ['nextpart', sNext]];

export default {
  ...SERIES,
  slug: 'isdal-woman-4', title: 'इसडाल वुमन (भाग 4): आख़िरी छह दिन',   // title = the cover text
  music: MUSIC,
  ambience: tl => { const S = tl.at(0), Ls = S.lines, T = S.start, at = k => T + Ls[K[k]].a; return [
    { type: 'drone', from: 0, to: tl.total, gain: 0.45 }, { type: 'city', from: 0, to: at('where'), gain: 0.2 }, { type: 'rain', from: at('taxi'), to: at('sixdays'), gain: 0.2 },
    { type: 'wind', from: at('sixdays'), to: at('hotel'), gain: 0.35 }, { type: 'room', from: at('hotel'), to: tl.total, gain: 0.28 }, { type: 'clock', from: at('alone'), to: at('already'), gain: 0.15 }]; },
  cover: { shot: 'isdal', at: 0.83 },
  shots: [
    { id: 'isdal', min: 0, lead: 0.1, tail: 0.6, gap: 0.05, oneTake: { tighten: 0.4 },
      vo: LINES,
      sfx: [
        [0.15, 'pop', { f: 1800, gain: 0.2 }],
        [s => s.lines[K.checkout].a + 0.4, 'steps', { n: 5, gap: 0.42, gain: 0.18 }],
        [s => s.lines[K.cash].a + 0.1, 'coins', { gain: 0.25 }],
        [s => s.lines[K.taxi].a + 0.9, 'whoosh', { dur: 1.2, gain: 0.2, f: 150, f2: 500 }],
        [s => s.lines[K.sixdays].b - 0.5, 'stinger', { gain: 0.5, root: 38 }],
        [s => wAt(K, s, 'room', '407', 0.3), 'tick', { gain: 0.35 }],
        [s => s.lines[K.name].a + 0.2, 'scribble', { gain: 0.3 }],
        [s => s.lines[K.gap].a + 0.3, 'drone', { dur: 2, gain: 0.2 }],
        [s => s.lines[K.forensic].a, 'camera', { gain: 0.35 }],
        [s => s.lines[K.breathing].a + 0.3, 'heartbeat', { n: 4, gap: 0.65, gain: 0.5 }],
        [s => s.lines[K.notall].a + 0.3, 'stinger', { gain: 0.4, root: 38 }],
        ...['alone', 'herself', 'someone', 'before'].map(id => [s => s.lines[K[id]].a, 'pop', { f: 500, gain: 0.14 }]),
        [s => s.lines[K.coldwar].a + 0.3, 'riser', { dur: 1.6, gain: 0.2 }],
        [s => s.lines[K.spy].a + 0.1, 'stinger', { gain: 0.6, root: 38 }],
      ],
      draw: sequence(K, SCENES, { after: (c, t, L) => { partTag(c, t, 4); nextCard(c, t, L, 5); } }) },
  ],
};

// the cartoon version (stories/sisdal4toon.mjs) uses the same lines and the same voiced take
export { LINES, K };
