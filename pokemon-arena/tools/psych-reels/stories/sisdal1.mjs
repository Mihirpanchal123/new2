// The Isdal Woman, part 1/5 — the body nobody could identify (Isdalen, Norway, 29 Nov 1970). Chalk look, ElevenLabs one
// take. Shared props: isdal.mjs. Make it:  node make.mjs --reel=isdal1   (soundtrack only: --audio-only)
import { G, R, Y, B, P, GR, ORANGE, GREY, TAU, has, wAt, box, line, ground, blackout, glow, rings, ghostOf, W, H, clamp, lerp, seg, ease, E, CH,
  stroke, circlePts, rectPts, fill, stick, text, label, question, woman, unknownWoman, lyingBody, smoke, embers, valley, rocks, umbrella, boots,
  bottles, suitcase, wig, money, lipstick, glasses, notebook, station, calendar, europe, magnifier, cutLabel, partTag, nextCard, SERIES, MUSIC } from '../isdal.mjs';
import { sequence } from '../horror.mjs';

const LINES = [
  // the hook
  { id: 'hook', text: 'सोचिए, आपको एक लाश मिलती है…', gap: 0.4 },
  { id: 'nobody', text: 'और फिर पता चलता है, कि कोई नहीं जानता, कि वो इंसान आख़िर था कौन।', gap: 0.5 },
  { id: 'noname', text: 'न कोई नाम।', gap: 0.15 },
  { id: 'nopass', text: 'न पासपोर्ट।', gap: 0.15 },
  { id: 'noaddr', text: 'न कोई पता।', gap: 0.15 },
  { id: 'nolabel', text: 'यहाँ तक कि उसके कपड़ों पर, एक लेबल तक नहीं।', gap: 0.5 },
  { id: 'erased', text: 'अब सोचिए, कि किसी ने जानबूझकर, उसकी पहचान का हर एक सुराग़ मिटा दिया हो।', gap: 0.5 },
  { id: 'norway', text: 'ये सच में हुआ था, नॉर्वे में।', gap: 0.4 },
  { id: 'strange', text: 'और पुलिस को आगे जो मिला, उसने एक आम मौत की जाँच को, यूरोप के सबसे अजीब रहस्यों में से एक बना दिया।', gap: 0.7 },
  // the valley
  { id: 'date', text: '29 नवंबर, 1970।', gap: 0.4 },
  { id: 'walk', text: 'एक आदमी, अपनी दो बेटियों के साथ, नॉर्वे की एक सुनसान घाटी में घूम रहा था।' },
  { id: 'place', text: 'उस जगह का नाम था इसडालेन, बर्गन शहर के पास।', gap: 0.4 },
  { id: 'rocks', text: 'पथरीली ढलान पर चलते हुए, उन्हें कुछ अजीब दिखा।', gap: 0.3 },
  { id: 'body', text: 'चट्टानों के बीच, एक औरत की लाश पड़ी थी।', gap: 0.4 },
  { id: 'burned', text: 'वो बुरी तरह जली हुई थी।', gap: 0.5 },
  { id: 'items', text: 'पास में एक छाता, रबर के जूते, कुछ बोतलें, और आग के निशान मिले।', gap: 0.4 },
  // the police
  { id: 'police', text: 'पुलिस पहुँची, और जाँच शुरू हुई।' },
  { id: 'caught', text: 'लेकिन एक बात ने तुरंत सबका ध्यान खींचा।', gap: 0.4 },
  { id: 'nothing', text: 'वहाँ ऐसा लगभग कुछ भी नहीं था, जिससे पता चले कि वो औरत कौन थी।', gap: 0.4 },
  { id: 'labels', text: 'उसके कपड़ों के लेबल, हटा दिए गए थे।', gap: 0.3 },
  { id: 'belong', text: 'उसके सामान से भी, कोई सीधी पहचान नहीं मिली।', gap: 0.3 },
  { id: 'nodoc', text: 'न पासपोर्ट, न कोई ऐसा डॉक्यूमेंट, जो उसका नाम बता सके।', gap: 0.4 },
  { id: 'erase', text: 'ऐसा लग रहा था, जैसे किसी ने उसकी पहचान को, इस दुनिया से मिटाने की कोशिश की हो।', gap: 0.5 },
  { id: 'why', text: 'लेकिन क्यों?', gap: 0.4 },
  { id: 'who', text: 'ये औरत कौन थी?', gap: 0.3 },
  { id: 'lengths', text: 'और कोई उसकी पहचान छुपाने के लिए, इतनी हद तक क्यों जाएगा?', gap: 0.7 },
  // the first clue
  { id: 'track', text: 'पुलिस ने उसकी आवाजाही की जाँच शुरू की।', gap: 0.3 },
  { id: 'unexp', text: 'और तब कुछ ऐसा पता चला, जिसकी किसी को उम्मीद नहीं थी।', gap: 0.4 },
  { id: 'europe', text: 'वो औरत, पूरे यूरोप में घूम रही थी।' },
  { id: 'traces', text: 'होटलों, रेलवे स्टेशनों, और ट्रैवल रिकॉर्ड्स में, उसके निशान मिले।', gap: 0.4 },
  { id: 'station', text: 'और बर्गन रेलवे स्टेशन पर, जाँचकर्ताओं को दो सूटकेस मिले, जो उसी के लग रहे थे।', gap: 0.4 },
  { id: 'opened', text: 'जब पुलिस ने उन्हें खोला, तो मामला और भी अजीब हो गया।', gap: 0.4 },
  { id: 'inside', text: 'उनमें विग थे, अलग-अलग देशों की करेंसी, कपड़े, मेकअप का सामान…', gap: 0.3 },
  { id: 'notebook', text: 'और एक रहस्यमयी नोटबुक।', gap: 0.5 },
  { id: 'code', text: 'उस नोटबुक में, अक्षरों और नंबरों के अजीब से कॉम्बिनेशन लिखे थे।', gap: 0.4 },
  { id: 'diary', text: 'ये क्या था? कोई ट्रैवल डायरी?', gap: 0.3 },
  { id: 'secret', text: 'कोई सीक्रेट कोड?', gap: 0.3 },
  { id: 'instr', text: 'या किसी से मिलने के निर्देश?', gap: 0.4 },
  { id: 'nobody2', text: 'कोई नहीं जानता था।', gap: 0.4 },
  { id: 'begin', text: 'और ये तो बस शुरुआत थी।', gap: 0.6 },
  // the cliffhanger
  { id: 'nextpart', text: 'अगले भाग में, हम वो दोनों सूटकेस खोलेंगे, और जानेंगे कि उस औरत की पहचान पर शक, और गहरा क्यों हो गया।', gap: 0.4 },
  { id: 'clue', text: 'क्योंकि उसके सामान में छुपा था, एक ऐसा सुराग़, जो उसे कई अलग-अलग पहचानों से जोड़ता था।', gap: 0.4 },
  { id: 'notone', text: 'और उनमें से एक भी, सच साबित नहीं हो सकी।', gap: 0.8 },
  { id: 'ask', text: 'भाग 2 जल्द…', silent: true, dur: 2.6, gap: 0 },
];
// the Sarvam take already breathes between lines: short beats to 30%, dramatic pauses to 60%
LINES.forEach(l => { if (l.gap && !l.silent) l.gap = +(l.gap * (l.gap <= 0.4 ? 0.3 : 0.6)).toFixed(2); });
const K = {}; LINES.forEach((l, i) => { K[l.id] = i; });

// ---------------------------------------------------------------- scenes
function sHook(c, t, L) {
  // a body under a sheet; nobody knows who it is
  const p = seg(t, -0.2, 0.6);
  ground(c, t, p);
  const sheet = [[120, G], [140, G - 34], [190, G - 46], [260, G - 40], [330, G - 44], [400, G - 30], [420, G]];
  fill(c, sheet, '#101012', 0.9 * p); stroke(c, sheet, t, { p, w: 2.8, seed: 1001 });
  const q = seg(t, L.a('nobody') + 0.5, L.a('nobody') + 0.9) * (1 - seg(t, L.a('erased'), L.a('erased') + 0.3));
  question(c, 270, G - 130, 60, t, q, Y);
  // no name, no passport, no address, not even a label
  [['noname', 'नाम', 110, 250], ['nopass', 'पासपोर्ट', 270, 250], ['noaddr', 'पता', 430, 250], ['nolabel', 'कपड़ों का लेबल', 270, 330]].forEach(([id, s, x, y], i) => {
    const k = seg(t, L.a(id), L.a(id) + 0.25) * (1 - seg(t, L.a('erased') - 0.1, L.a('erased') + 0.2));
    label(c, s, x, y, 24, t, { k, seed: 1010 + i, strike: seg(t, L.a(id) + 0.25, L.a(id) + 0.5) });
  });
  // someone wiped every clue: an ID card being erased
  const ek = seg(t, L.a('erased') + 0.1, L.a('erased') + 0.5);
  if (ek > 0) {
    c.save(); c.globalAlpha *= ek;
    box(c, 140, 230, 260, 150, t, { seed: 1020 }); stroke(c, circlePts(195, 290, 30, 34), t, { seed: 1021, w: 2.2 }); stick(c, { x: 195, y: 360, h: 60, t, face: 'flat', seed: 1022 });
    const wipe = seg(t, L.w('erased', 'मिटा', 4) - 0.6, L.w('erased', 'मिटा', 4) + 0.4);
    ['नाम: ______', 'जन्म: ______', 'देश: ______'].forEach((s, i) => text(c, s, 320, 270 + i * 34, 18, { alpha: 1 - clamp(wipe * 3 - i), col: CH.grey }));
    const ex = lerp(250, 390, wipe), ey = 270 + Math.sin(wipe * 18) * 30;
    if (wipe > 0 && wipe < 1) { stroke(c, rectPts(ex - 18, ey - 12, 36, 24), t, { w: 2.4, col: P, seed: 1023 }); }
    c.restore();
  }
}
function sNorway(c, t, L) {
  const s0 = L.a('norway') - 0.2, p = seg(t, s0, s0 + 0.5);
  // a pin on "Norway"; then the case file turns into a question mark
  stroke(c, [[270, 300], ...circlePts(270, 250, 34, 34, 2.2, 0.85, 16), [270, 300]], t, { p, w: 3, col: R, seed: 1101 }); stroke(c, circlePts(270, 250, 12), t, { p, w: 2.4, col: R, seed: 1102 });
  label(c, 'नॉर्वे', 270, 360, 30, t, { k: seg(t, L.w('norway', 'नॉर्वे', 1.5) - 0.1, L.w('norway', 'नॉर्वे', 1.5) + 0.3), seed: 1103 });
  const sk = seg(t, L.a('strange') + 0.2, L.a('strange') + 0.6), qk = seg(t, L.w('strange', 'रहस्यों', 5), L.w('strange', 'रहस्यों', 5) + 0.4);
  if (sk > 0) { box(c, 170, 430, 200, 130, t, { p: sk, seed: 1104 }); text(c, 'मौत की जाँच', 270, 470, 22, { alpha: sk }); text(c, 'केस: आम?', 270, 515, 18, { alpha: sk * (1 - qk), col: CH.grey }); }
  if (qk > 0) { question(c, 270, 515, 40, t, qk, R); label(c, 'यूरोप का सबसे अजीब रहस्य', 270, 620, 22, t, { k: qk, col: R, seed: 1105 }); }
}
function sValley(c, t, L) {
  const s0 = L.a('date') - 0.2, p = seg(t, s0, s0 + 0.5), vk = seg(t, L.a('walk') - 0.1, L.a('walk') + 0.8);
  calendar(c, 270, 300, 'नवंबर 1970', '29', t, p * (1 - vk), { seed: 1201 });
  if (vk <= 0) return;
  c.save(); c.globalAlpha *= vk;
  valley(c, t, vk, { mist: 1 });
  label(c, 'इसडालेन • बर्गन के पास', 270, 110, 22, t, { k: seg(t, L.w('place', 'इसडालेन', 1.6) - 0.1, L.w('place', 'इसडालेन', 1.6) + 0.3), col: Y, seed: 1202 });
  // the father and his two daughters walking in from the left; they stop and stare
  const st = L.a('body') + 0.2, wk = E(t, L.a('walk'), st), x = lerp(-30, 150, wk), moving = wk > 0 && wk < 1, seen = t > L.a('rocks') + 0.8;
  stick(c, { x, y: G, h: 130, t, face: seen ? 'o' : 'flat', look: 1, pose: moving ? { walk: t * 7 } : {}, seed: 1203 });
  stick(c, { x: x - 40, y: G, h: 80, t, face: seen ? 'o' : 'smile', look: 1, pose: moving ? { walk: t * 8 + 1 } : {}, seed: 1204 });
  stick(c, { x: x - 72, y: G, h: 70, t, face: seen ? 'o' : 'smile', look: 1, pose: moving ? { walk: t * 8 + 2.3 } : {}, seed: 1205 });
  if (seen) question(c, x + 10, G - 170, 26, t, seg(t, L.a('rocks') + 0.8, L.a('rocks') + 1.1), CH.chalk);
  // the body among the rocks; burned (a grey outline, embers, smoke)
  const bk = seg(t, L.w('body', 'लाश', 2) - 0.2, L.w('body', 'लाश', 2) + 0.5), bu = seg(t, L.a('burned'), L.a('burned') + 0.5);
  lyingBody(c, t, 420, G - 8, 120, { p: bk, embers: bu, smoke: bu, seed: 1206 });
  if (bk > 0 && t < L.a('items')) stroke(c, circlePts(360, G - 12, 90, 40), t, { col: R, w: 2.4, seed: 1207, p: bk });
  // what lay nearby
  const ik = id => seg(t, L.w('items', id[0], id[1]) - 0.1, L.w('items', id[0], id[1]) + 0.3);
  const k1 = ik(['छाता', 1]), k2 = ik(['जूते', 2]), k3 = ik(['बोतलें', 3]), k4 = ik(['आग', 4]);
  umbrella(c, 250, G - 40, 28, t, k1); boots(c, 300, G, 14, t, k2); bottles(c, 480, G, 36, t, k3); embers(c, 330, G - 4, t, k4);
  [[k1, 'छाता', 250, 470], [k2, 'रबर के जूते', 300, 520], [k3, 'बोतलें', 470, 470], [k4, 'आग', 360, 560]].forEach(([k, s, lx, ly], i) => { if (k > 0) label(c, s, lx, ly, 16, t, { k, seed: 1210 + i, col: CH.grey }); });
  c.restore();
}
function sNoID(c, t, L) {
  const s0 = L.a('police') - 0.2, p = seg(t, s0, s0 + 0.5);
  ground(c, t, p); rocks(c, t, p, 9);
  lyingBody(c, t, 470, G - 8, 110, { p, seed: 1206 });
  // the policeman with a magnifying glass
  const cop = stick(c, { x: 150, y: G, h: 160, t, p, cap: true, face: t > L.a('caught') ? 'worried' : 'flat', look: 1, seed: 711, pose: { armR: [1.5, -0.3] } });
  magnifier(c, cop.hand[0] + 22, cop.hand[1] - 6, 18, t, seg(t, L.a('police') + 0.3, L.a('police') + 0.6));
  const ck = seg(t, L.a('caught') + 0.3, L.a('caught') + 0.6) * (1 - seg(t, L.a('nothing') + 0.2, L.a('nothing') + 0.5)); if (ck > 0) text(c, '!', 150, G - 200, 36, { col: R, alpha: ck });
  // nothing that says who she was: label cut, belongings, no passport
  const lk = seg(t, L.a('labels'), L.a('labels') + 0.3);
  cutLabel(c, 330, 280, t, lk, seg(t, L.a('labels') + 0.4, L.b('labels')));
  const bk = seg(t, L.a('belong'), L.a('belong') + 0.3); if (bk > 0) { box(c, 260, 340, 140, 60, t, { p: bk, seed: 1301 }); text(c, 'सामान', 330, 371, 18, { alpha: bk }); question(c, 420, 370, 22, t, bk, CH.grey); }
  const dk = seg(t, L.w('nodoc', 'पासपोर्ट', 0.5) - 0.1, L.w('nodoc', 'पासपोर्ट', 0.5) + 0.3);
  if (dk > 0) { label(c, 'पासपोर्ट', 290, 450, 20, t, { k: dk, seed: 1302, strike: seg(t, L.w('nodoc', 'पासपोर्ट', 0.5) + 0.2, L.w('nodoc', 'पासपोर्ट', 0.5) + 0.5) }); label(c, 'डॉक्यूमेंट', 430, 450, 20, t, { k: seg(t, L.w('nodoc', 'डॉक्यूमेंट', 1.8) - 0.1, L.w('nodoc', 'डॉक्यूमेंट', 1.8) + 0.3), seed: 1303, strike: seg(t, L.w('nodoc', 'डॉक्यूमेंट', 1.8) + 0.2, L.w('nodoc', 'डॉक्यूमेंट', 1.8) + 0.5) }); }
  // as if someone tried to erase her from the world: her outline fades away
  const ek = seg(t, L.a('erase') + 0.4, L.b('erase'));
  if (ek > 0) { blackout(c, 0.5 * ek); woman(c, t, 330, 260 + 120, 140, { alpha: 1 - ek, seed: 1304 }); label(c, 'पहचान मिटाई गई?', 330, 180, 22, t, { k: seg(ek, 0, 0.3), col: R, seed: 1305 }); }
}
function sWhy(c, t, L) {
  const s0 = L.a('why') - 0.2, p = seg(t, s0, s0 + 0.5);
  glow(c, 270, 380, 260, '232,87,79', 0.06 * p);
  unknownWoman(c, t, 270, 560, 260, p, { seed: 1401 });
  label(c, 'क्यों?', 120, 220, 30, t, { k: seg(t, L.a('why'), L.a('why') + 0.3), col: R, seed: 1402 });
  label(c, 'कौन थी?', 420, 220, 30, t, { k: seg(t, L.a('who'), L.a('who') + 0.3), col: Y, seed: 1403 });
  const lk = seg(t, L.a('lengths') + 0.3, L.a('lengths') + 0.7); if (lk > 0) label(c, 'इतनी हद तक?', 270, 640, 24, t, { k: lk, seed: 1404 });
}
function sTravel(c, t, L) {
  const s0 = L.a('track') - 0.2, p = seg(t, s0, s0 + 0.5);
  label(c, 'उसकी आवाजाही', 270, 70, 22, t, { k: p, seed: 1501 });
  const ek = seg(t, L.a('europe') - 0.1, L.a('europe') + 0.4), rp = seg(t, L.a('europe'), L.b('traces'));
  europe(c, t, Math.max(p * 0.4, ek), { route: ['rome', 'basel', 'paris', 'brus', 'hamb', 'oslo', 'stav', 'bergen'], rp, hot: rp > 0.98 ? ['bergen'] : [] });
  const tk = seg(t, L.a('traces'), L.a('traces') + 0.4);
  if (tk > 0) [['होटल', 150, 520], ['रेलवे स्टेशन', 270, 600], ['ट्रैवल रिकॉर्ड्स', 400, 470]].forEach(([s, x, y], i) => label(c, s, x, y, 16, t, { k: seg(t, L.a('traces') + i * 0.5, L.a('traces') + i * 0.5 + 0.3), seed: 1502 + i, col: CH.grey }));
  if (t > L.a('unexp') + 0.3 && t < L.a('europe')) text(c, '!', 270, 300, 60, { col: R, alpha: seg(t, L.a('unexp') + 0.3, L.a('unexp') + 0.6) });
}
function sStation(c, t, L) {
  const s0 = L.a('station') - 0.2, p = seg(t, s0, s0 + 0.6), op = E(t, L.a('opened') + 0.4, L.a('opened') + 1.2), zoom = seg(t, L.a('opened'), L.a('opened') + 0.5);
  c.save(); c.globalAlpha *= 1 - zoom; station(c, 270, G, t, p); ground(c, t, p); c.restore();
  const sx = lerp(220, 160, zoom), sx2 = lerp(310, 380, zoom), sy = lerp(G, 560, zoom), sc = lerp(1, 1.6, zoom);
  const sk = seg(t, L.w('station', 'सूटकेस', 4) - 0.2, L.w('station', 'सूटकेस', 4) + 0.4);
  suitcase(c, sx, sy, 80 * sc, 54 * sc, t, { p: sk, open: op, seed: 1601 }); suitcase(c, sx2, sy, 90 * sc, 60 * sc, t, { p: sk, open: op, seed: 1605 });
  if (sk > 0 && zoom < 0.5) label(c, 'दो सूटकेस', 270, 360, 22, t, { k: sk * (1 - zoom * 2), col: Y, seed: 1609 });
  // what came out of them
  const it = (w, fb) => seg(t, L.w('inside', w, fb) - 0.1, L.w('inside', w, fb) + 0.3);
  wig(c, 130, 300, 34, t, it('विग', 0.4)); wig(c, 210, 260, 28, t, it('विग', 0.4), '#e8d9b0', 1611);
  money(c, 330, 250, 'DM', t, it('करेंसी', 1.6), GR, 1612); money(c, 410, 300, '£', t, it('करेंसी', 1.6), B, 1613); money(c, 350, 340, 'F', t, it('करेंसी', 1.6), P, 1614);
  const ck = it('कपड़े', 2.8); if (ck > 0) stroke(c, [[110, 380], [140, 360], [170, 370], [200, 360], [230, 380], [220, 440], [120, 440], [110, 380]], t, { w: 2.4, col: P, seed: 1615, alpha: ck });
  lipstick(c, 470, 420, 26, t, it('मेकअप', 3.6));
  const nk = seg(t, L.w('notebook', 'नोटबुक', 1) - 0.1, L.w('notebook', 'नोटबुक', 1) + 0.4);
  if (nk > 0) { glow(c, 290, 410, 90, '245,200,76', 0.25 * nk); notebook(c, 255, 370, 70, 84, t, { p: nk, seed: 1616 }); label(c, 'नोटबुक', 290, 490, 20, t, { k: nk, col: Y, seed: 1617 }); }
}
function sCode(c, t, L) {
  const s0 = L.a('code') - 0.2, p = seg(t, s0, s0 + 0.5);
  const rows = ['O 22 P', '28 L', 'N 4 R', '9 O · 12 Y', 'M 1 B'];
  notebook(c, 120, 150, 300, 230, t, { p, rows, k: seg(t, L.a('code') + 0.3, L.b('code')) * 5, size: 26, cols: [Y, CH.chalk, Y, CH.chalk, Y], seed: 1701 });
  // a travel diary? a secret code? instructions?
  const d = seg(t, L.w('diary', 'डायरी', 1.6) - 0.1, L.w('diary', 'डायरी', 1.6) + 0.3), s = seg(t, L.a('secret'), L.a('secret') + 0.3), n = seg(t, L.a('instr'), L.a('instr') + 0.3);
  label(c, 'ट्रैवल डायरी?', 130, 460, 20, t, { k: d, seed: 1702 });
  if (s > 0) { label(c, 'सीक्रेट कोड?', 400, 460, 20, t, { k: s, col: R, seed: 1703 }); stroke(c, [...circlePts(400, 520, 16, 16, Math.PI, 0.5, 8), [416, 520]], t, { w: 2.4, seed: 1704, alpha: s, col: R }); box(c, 380, 520, 40, 34, t, { seed: 1705, alpha: s, col: R }); }
  if (n > 0) { label(c, 'किसी के लिए निर्देश?', 270, 600, 20, t, { k: n, col: Y, seed: 1706 }); stroke(c, [[220, 640], [320, 640], [320, 700], [220, 700], [220, 640], [270, 675], [320, 640]], t, { w: 2.2, seed: 1707, alpha: n, col: Y }); }
  const nb = seg(t, L.a('nobody2'), L.a('nobody2') + 0.3); if (nb > 0) { blackout(c, 0.5 * nb); question(c, 270, 400, 70, t, nb, Y); }
  const bg = seg(t, L.a('begin') + 0.2, L.a('begin') + 0.6); if (bg > 0) label(c, 'बस शुरुआत…', 270, 520, 26, t, { k: bg, col: R, seed: 1708 });
}
function sNext(c, t, L) {
  const s0 = L.a('nextpart') - 0.2, p = seg(t, s0, s0 + 0.5);
  suitcase(c, 200, 330, 110, 74, t, { p, seed: 1601 }); suitcase(c, 350, 330, 120, 80, t, { p, seed: 1605 });
  question(c, 275, 190, 40, t, seg(t, L.w('nextpart', 'शक', 5) - 0.1, L.w('nextpart', 'शक', 5) + 0.3), Y);
  // several identities fan out of her things — none of them verified
  const ck = seg(t, L.w('clue', 'पहचानों', 5) - 0.6, L.w('clue', 'पहचानों', 5) + 0.6);
  for (let i = 0; i < 4; i++) { const k = clamp(ck * 4 - i), a = -0.3 + i * 0.2; if (k <= 0) continue; const [hx, hy] = [lerp(275, 140 + i * 90, k), lerp(320, 470 + Math.abs(i - 1.5) * 20, k)]; c.save(); c.translate(hx, hy); c.rotate(a * 0.4); box(c, -46, -30, 92, 60, t, { seed: 1801 + i, w: 2.2 }); text(c, 'नाम: ?????', 0, -4, 13); stick(c, { x: -30, y: 24, h: 30, t, seed: 1805 + i, face: 'flat' }); c.restore(); }
  const nk = seg(t, L.a('notone') + 0.3, L.b('notone'));
  if (nk > 0) for (let i = 0; i < 4; i++) stroke(c, [[100 + i * 90, 455], [180 + i * 90, 495]], t, { p: clamp(nk * 4 - i), w: 3.4, col: R, seed: 1811 + i });
  label(c, 'एक भी सच नहीं', 270, 590, 24, t, { k: seg(t, L.b('notone') - 0.3, L.b('notone')), col: R, seed: 1815 });
}
const SCENES = [['hook', sHook], ['norway', sNorway], ['date', sValley], ['police', sNoID], ['why', sWhy], ['track', sTravel], ['station', sStation], ['code', sCode], ['nextpart', sNext]];

export default {
  ...SERIES,
  slug: 'isdal-woman-1', title: 'इसडाल वुमन (भाग 1): वो लाश, जिसे कोई पहचान नहीं पाया',   // title = the cover text
  music: MUSIC,
  ambience: tl => { const S = tl.at(0), Ls = S.lines, T = S.start, at = k => T + Ls[K[k]].a; return [
    { type: 'drone', from: 0, to: tl.total, gain: 0.45 }, { type: 'wind', from: at('date'), to: at('why'), gain: 0.4 },
    { type: 'room', from: at('track'), to: tl.total, gain: 0.28 }, { type: 'city', from: at('station'), to: at('code'), gain: 0.18 }]; },
  cover: { shot: 'isdal', at: 0.2 },
  shots: [
    { id: 'isdal', min: 0, lead: 0.1, tail: 0.6, gap: 0.05, oneTake: { tighten: 0.4 },
      vo: LINES,
      sfx: [
        [0.15, 'pop', { f: 1800, gain: 0.2 }],
        ...['noname', 'nopass', 'noaddr', 'nolabel'].map(id => [s => s.lines[K[id]].a + 0.3, 'scribble', { gain: 0.3 }]),
        [s => s.lines[K.strange].b - 0.6, 'stinger', { gain: 0.45, root: 38 }],
        [s => s.lines[K.walk].a + 0.2, 'steps', { n: 6, gap: 0.45, gain: 0.18 }],
        [s => wAt(K, s, 'body', 'लाश', 2), 'stinger', { gain: 0.55, root: 38 }],
        [s => s.lines[K.labels].a + 0.4, 'scribble', { gain: 0.3 }],
        [s => s.lines[K.why].a, 'heartbeat', { n: 4, gap: 0.6, gain: 0.55 }],
        [s => s.lines[K.station].a, 'steps', { n: 4, gap: 0.4, gain: 0.15 }],
        [s => s.lines[K.opened].a + 0.4, 'creak', { dur: 0.8, gain: 0.3 }], [s => s.lines[K.opened].a + 1.1, 'riser', { dur: 1.2, gain: 0.18 }],
        [s => wAt(K, s, 'notebook', 'नोटबुक', 1), 'paper', { gain: 0.4 }],
        [s => s.lines[K.code].a + 0.3, 'scribble', { gain: 0.35 }],
        [s => s.lines[K.nobody2].a, 'drone', { dur: 2, gain: 0.2 }],
        [s => s.lines[K.notone].b - 0.2, 'stinger', { gain: 0.6, root: 38 }],
      ],
      draw: sequence(K, SCENES, { after: (c, t, L) => { partTag(c, t, 1); nextCard(c, t, L, 2); } }) },
  ],
};

// the cartoon version (stories/sisdal1toon.mjs) uses the same lines and the same voiced take
export { LINES, K };
