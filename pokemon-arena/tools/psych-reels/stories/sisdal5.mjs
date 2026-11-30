// The Isdal Woman, part 5/5 — the truth nobody could prove (the spy theory, the science decades later, the name the world
// still doesn't know). Chalk look, ElevenLabs one take. Shared props: isdal.mjs. Make it:  node make.mjs --reel=isdal5
import { G, R, Y, B, P, GR, ORANGE, GREY, TAU, has, wAt, box, line, ground, blackout, glow, rings, ghostOf, W, H, clamp, lerp, seg, ease, E, CH,
  stroke, circlePts, rectPts, fill, stick, text, label, question, woman, unknownWoman, valley, rocks, suitcase, wig, money, notebook, hotelCard,
  calendar, europe, dna, tooth, magnifier, partTag, nextCard, SERIES, MUSIC } from '../isdal.mjs';
import { sequence } from '../horror.mjs';

const LINES = [
  // the recap
  { id: 'r1', text: 'आठ पहचानें।', gap: 0.15 },
  { id: 'r2', text: 'दो सूटकेस।', gap: 0.15 },
  { id: 'r3', text: 'कई विग।', gap: 0.15 },
  { id: 'r4', text: 'अलग-अलग देशों की करेंसी।', gap: 0.15 },
  { id: 'r5', text: 'एक रहस्यमयी ट्रैवल नोटबुक।', gap: 0.3 },
  { id: 'r6', text: 'और एक औरत, जिसका असली नाम कोई पता नहीं लगा सका।', gap: 0.5 },
  { id: 'theory', text: 'लेकिन एक थ्योरी ने, बाकी सबसे ज़्यादा ध्यान खींचा।', gap: 0.4 },
  { id: 'spy', text: 'कि शायद वो एक जासूस थी।', gap: 0.6 },
  // the spy theory
  { id: 'cold', text: 'याद रखिए, ये 1970 था, कोल्ड वॉर का दौर।', gap: 0.3 },
  { id: 'ops', text: 'पूरे यूरोप में, ख़ुफ़िया ऑपरेशन चल रहे थे।', gap: 0.4 },
  { id: 'wonder', text: 'उसके झूठे नाम और अजीब सामान देखकर, लोग सोचने लगे, कि क्या वो किसी ख़ुफ़िया एजेंसी के लिए काम करती थी।', gap: 0.4 },
  { id: 'p1', text: 'शायद वो जानकारी इकट्ठा कर रही थी।', gap: 0.2 },
  { id: 'p2', text: 'शायद किसी सीक्रेट ऑपरेशन का हिस्सा थी।', gap: 0.2 },
  { id: 'p3', text: 'या शायद, किसी को पता चल गया था, कि वो क्या जानती है।', gap: 0.5 },
  { id: 'problem', text: 'लेकिन एक दिक्कत थी।', gap: 0.4 },
  { id: 'noev', text: 'सार्वजनिक तौर पर, ऐसा कोई सबूत नहीं मिला, जो उसे किसी ख़ास एजेंसी से जोड़ता हो।', gap: 0.3 },
  { id: 'spec', text: 'जासूस वाली थ्योरी, बस एक अटकल ही रही।', gap: 0.3 },
  { id: 'travel', text: 'और उस नोटबुक को भी, जासूसी कोड नहीं, बल्कि एक ट्रैवल रिकॉर्ड माना गया।', gap: 0.6 },
  // science, decades later
  { id: 'decades', text: 'दशकों बाद, वैज्ञानिकों ने इस केस को फिर से खोला।', gap: 0.3 },
  { id: 'dna', text: 'उन्होंने उसका डीएनए, और सुरक्षित रखे गए दाँत जाँचे।', gap: 0.3 },
  { id: 'iso', text: 'दाँतों के आइसोटोप एनालिसिस से, उसके बचपन की जगह के सुराग़ मिले।', gap: 0.3 },
  { id: 'germany', text: 'इशारा था, दक्षिण-पूर्वी जर्मनी, या उसके आसपास के इलाके की तरफ़।', gap: 0.3 },
  { id: 'ancestry', text: 'डीएनए से, उसके पूर्वजों के बारे में भी कुछ पता चला।', gap: 0.4 },
  { id: 'noname', text: 'लेकिन मॉडर्न साइंस भी, उसे एक नाम नहीं दे पाई।', gap: 0.3 },
  { id: 'nomatch', text: 'न कोई पक्का मैच मिला, न कोई ऐसा परिवार, जो सार्वजनिक तौर पर उसका साबित हुआ हो।', gap: 0.6 },
  // what happened
  { id: 'sum1', text: 'ज़रा सोचिए। एक औरत, अलग-अलग नामों से यूरोप में घूमी।', gap: 0.2 },
  { id: 'sum2', text: 'अपने सामान से पहचान के लेबल हटाए।', gap: 0.2 },
  { id: 'sum3', text: 'अपने सफ़र का रिकॉर्ड रखा।', gap: 0.2 },
  { id: 'sum4', text: 'और फिर, ऐसे हालात में दुनिया से चली गई, जो आज भी पूरी तरह समझ नहीं आते।', gap: 0.5 },
  { id: 'inv', text: 'पुलिस ने जाँच की। वैज्ञानिकों ने सबूत परखे। पत्रकारों ने दशकों बाद केस फिर खंगाला।', gap: 0.4 },
  { id: 'still', text: 'फिर भी, उसकी पहचान आज तक सामने नहीं आई।', gap: 0.5 },
  { id: 'q1', text: 'क्या वो जासूस थी?', gap: 0.2 },
  { id: 'q2', text: 'क्या वो किसी चीज़ से भाग रही थी?', gap: 0.2 },
  { id: 'q3', text: 'या उसकी छुपी ज़िंदगी, किसी बिल्कुल अलग कहानी से जुड़ी थी?', gap: 0.5 },
  { id: 'never', text: 'शायद हम कभी नहीं जान पाएँगे।', gap: 0.5 },
  // the ending
  { id: 'world', text: 'आधी सदी से, दुनिया वो जगह जानती है, जहाँ उसकी मौत हुई।', gap: 0.2 },
  { id: 'names', text: 'वो नाम जानती है, जो उसने इस्तेमाल किए।', gap: 0.2 },
  { id: 'places', text: 'कुछ वो जगहें भी, जहाँ वो गई थी।', gap: 0.3 },
  { id: 'born', text: 'लेकिन आज भी नहीं जानती, कि उसका असली नाम क्या था।', gap: 0.5 },
  { id: 'remembered', text: 'उसे बस, इसडाल वुमन के नाम से याद किया जाता है।', gap: 0.5 },
  { id: 'haunt', text: 'और शायद सबसे डरावना रहस्य ये नहीं, कि उसकी मौत कैसे हुई।', gap: 0.4 },
  { id: 'life', text: 'बल्कि ये, कि एक असली इंसान ने पूरी ज़िंदगी जी…', gap: 0.4 },
  { id: 'who', text: 'और दुनिया आज भी नहीं जानती, कि वो कौन थी।', gap: 0.9 },
  { id: 'ask', text: 'आपको क्या लगता है, वो कौन थी?', silent: true, dur: 3.2, gap: 0 },
];
// the Sarvam take already breathes between lines: short beats to 30%, dramatic pauses to 60%
LINES.forEach(l => { if (l.gap && !l.silent) l.gap = +(l.gap * (l.gap <= 0.4 ? 0.3 : 0.6)).toFixed(2); });
const K = {}; LINES.forEach((l, i) => { K[l.id] = i; });

const NAMES = ['Genevieve Lancier', 'Claudia Tielt', 'Claudia Nielsen', 'Alexia Zarna-Merchez', 'Vera Jarle', 'Elisabeth Leenhouwfr', '?????', '?????'];
const SEG = [330, 465];   // southeastern Germany on europe()'s city map (between Hamburg, Basel and Rome)

// ---------------------------------------------------------------- props (this part only)
// a rubber stamp slammed on at k (0..1): big → small, tilted
function stamp(c, x, y, txt, t, k, col = R, size = 30, seed = 2901) {
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.16); const sc = 1.5 - 0.5 * ease.out(clamp(k * 3)); c.scale(sc, sc); c.globalAlpha *= clamp(k * 3);
  c.font = `700 ${size}px "Kalam", "Nirmala UI", sans-serif`; const w = c.measureText(txt).width + size;
  stroke(c, rectPts(-w / 2, -size * 0.8, w, size * 1.6), t, { w: 3.4, col, seed }); text(c, txt, 0, 2, size, { col }); c.restore();
}
// a dashed ring with a label (a region on the map)
function region(c, x, y, r, txt, t, k, col = Y, seed = 2911) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5);
  const n = 18; for (let i = 0; i < n * k; i += 2) { const a0 = i / n * TAU, a1 = (i + 1) / n * TAU; stroke(c, [[x + Math.cos(a0) * r, y + Math.sin(a0) * r], [x + Math.cos(a1) * r, y + Math.sin(a1) * r]], t, { w: 2.6, col, seed: seed + i }); }
  glow(c, x, y, r * 1.6, '245,200,76', 0.12 * k); label(c, txt, x, y - r - 26, 16, t, { k, col, seed: seed + 40 }); c.restore();
}
// an agency file with no line to her (unproven links)
function agency(c, x, y, txt, t, k, seed) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); box(c, x - 46, y - 26, 92, 52, t, { seed, w: 2.2, col: CH.grey }); text(c, txt, x, y + 1, 18, { col: CH.grey }); c.restore(); }
// a newspaper (journalists)
function paper(c, x, y, t, k) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); box(c, x - 40, y - 50, 80, 100, t, { seed: 2921, w: 2.2 }); text(c, 'NEWS', x, y - 32, 14, { col: Y }); for (let i = 0; i < 4; i++) line(c, [x - 30, y - 10 + i * 14], [x + 30 - (i % 2) * 14, y - 10 + i * 14], t, { w: 1.4, seed: 2922 + i, alpha: 0.6 }); c.restore(); }

// ---------------------------------------------------------------- scenes
function sRecap(c, t, L) {
  // eight identities, two suitcases, wigs, currencies, a notebook — and a woman with no name
  const k1 = seg(t, L.a('r1'), L.a('r1') + 0.6);
  for (let i = 0; i < 8; i++) { const k = clamp(k1 * 8 - i * 0.8), a = (i - 3.5) * 0.12; hotelCard(c, 270 + (i - 3.5) * 34, 170 + Math.abs(i - 3.5) * 8, NAMES[i], t, k * (1 - seg(t, L.a('theory'), L.a('theory') + 0.3)), { rot: a, seed: 2001 + i * 3, size: 13 }); }
  const out = 1 - seg(t, L.a('theory'), L.a('theory') + 0.3);
  c.save(); c.globalAlpha *= out;
  const k2 = seg(t, L.a('r2'), L.a('r2') + 0.3); suitcase(c, 110, 400, 80, 54, t, { p: k2, seed: 1601 }); suitcase(c, 210, 400, 90, 60, t, { p: k2, seed: 1605 });
  const k3 = seg(t, L.a('r3'), L.a('r3') + 0.3); wig(c, 330, 330, 30, t, k3); wig(c, 410, 320, 26, t, k3, '#e8d9b0', 2031);
  const k4 = seg(t, L.a('r4'), L.a('r4') + 0.3); money(c, 120, 470, 'DM', t, k4, GR, 2032); money(c, 210, 490, '£', t, k4, B, 2033); money(c, 300, 470, 'F', t, k4, P, 2034);
  const k5 = seg(t, L.a('r5'), L.a('r5') + 0.3); notebook(c, 380, 400, 90, 100, t, { p: k5, rows: ['O 22 P', 'N 4 R'], k: 2 * k5, size: 15, seed: 2035 });
  c.restore();
  const k6 = seg(t, L.a('r6') + 0.2, L.a('r6') + 0.6) * out; if (k6 > 0) { blackout(c, 0.55 * k6); unknownWoman(c, t, 270, 620, 230, k6, { seed: 2036 }); }
  // one theory above all: a spy?
  const sp = seg(t, L.a('theory') + 0.2, L.a('theory') + 0.6);
  if (sp > 0) { glow(c, 270, 420, 240, '232,87,79', 0.08 * sp); woman(c, t, 270, 620, 250, { hat: true, glasses: true, dark: true, coatCol: GREY, alpha: sp, seed: 2041 }); }
  label(c, 'जासूस?', 270, 230, 34, t, { k: seg(t, L.w('spy', 'जासूस', 1.2) - 0.1, L.w('spy', 'जासूस', 1.2) + 0.3), col: R, seed: 2042 });
}
function sSpy(c, t, L) {
  const s0 = L.a('cold') - 0.2, p = seg(t, s0, s0 + 0.5), mk = seg(t, L.a('ops') - 0.1, L.a('ops') + 0.5);
  calendar(c, 270, 300, 'कोल्ड वॉर', '1970', t, p * (1 - mk), { seed: 2101 });
  europe(c, t, mk, { curtain: seg(t, L.a('ops') + 0.3, L.a('ops') + 0.8), route: ['rome', 'basel', 'paris', 'brus', 'hamb', 'oslo', 'stav', 'bergen'], rp: seg(t, L.a('wonder'), L.b('wonder')), routeCol: GREY });
  // ops: blinking dots of secret work across the map
  if (mk > 0) for (let i = 0; i < 6; i++) { const a = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.7); c.beginPath(); c.arc(140 + (i * 67) % 260, 260 + (i * 113) % 330, 3, 0, TAU); c.fillStyle = `rgba(232,87,79,${mk * a})`; c.fill(); }
  // the three "perhaps"
  [['p1', 'जानकारी इकट्ठा?', 140], ['p2', 'सीक्रेट ऑपरेशन?', 200], ['p3', 'कोई जान गया?', 260]].forEach(([id, s, y], i) => label(c, s, 430, y + 200, 17, t, { k: seg(t, L.a(id), L.a(id) + 0.3), col: i === 2 ? R : Y, seed: 2111 + i }));
  const wk = seg(t, L.w('wonder', 'एजेंसी', 6) - 0.2, L.w('wonder', 'एजेंसी', 6) + 0.4);
  if (wk > 0) { woman(c, t, 470, 300, 110, { hat: true, glasses: true, dark: true, coatCol: GREY, alpha: wk, seed: 2041 }); question(c, 470, 160, 26, t, wk, R); }
}
function sProof(c, t, L) {
  const s0 = L.a('problem') - 0.2, p = seg(t, s0, s0 + 0.5), tk = seg(t, L.a('travel') - 0.1, L.a('travel') + 0.4);
  c.save(); c.globalAlpha *= 1 - tk;
  woman(c, t, 270, 560, 200, { hat: true, glasses: true, dark: true, coatCol: GREY, alpha: p, seed: 2041 });
  // agencies around her, the dashed links stop short: no publicly established connection
  const nk = seg(t, L.a('noev') + 0.2, L.b('noev'));
  [['?', 100, 200], ['?', 270, 150], ['?', 440, 200]].forEach(([s, x, y], i) => { agency(c, x, y, 'एजेंसी ' + s, t, seg(nk, i * 0.2, i * 0.2 + 0.3), 2201 + i); const k = seg(nk, 0.3 + i * 0.15, 0.6 + i * 0.15); if (k > 0) { for (let j = 0; j < 3; j++) line(c, [lerp(x, 270, 0.1 + j * 0.13), lerp(y + 30, 330, 0.1 + j * 0.13)], [lerp(x, 270, 0.16 + j * 0.13), lerp(y + 30, 330, 0.16 + j * 0.13)], t, { col: CH.grey, w: 2, seed: 2210 + i * 3 + j, alpha: k }); text(c, '✕', lerp(x, 270, 0.55), lerp(y + 30, 330, 0.55), 20, { col: R, alpha: k }); } });
  label(c, 'कोई सबूत नहीं', 270, 620, 24, t, { k: seg(t, L.w('noev', 'सबूत', 2) - 0.1, L.w('noev', 'सबूत', 2) + 0.3), col: R, seed: 2221 });
  stamp(c, 270, 420, 'अटकल', t, seg(t, L.w('spec', 'अटकल', 2.6) - 0.05, L.w('spec', 'अटकल', 2.6) + 0.3), R, 40, 2222);
  c.restore();
  // the notebook: not a spy code but a travel record (its rows decode into dates + cities)
  if (tk > 0) {
    c.save(); c.globalAlpha *= tk;
    notebook(c, 110, 170, 320, 220, t, { p: tk, rows: ['O 22 P → 22 अक्टूबर, पेरिस', 'N 4 R → 4 नवंबर, रोम', 'M 1 B → 1 मार्च, बासेल'], k: 3 * seg(t, L.a('travel') + 0.3, L.b('travel')), size: 19, cols: [Y, Y, Y], seed: 2231 });
    label(c, 'जासूसी कोड', 170, 450, 20, t, { k: 1, seed: 2232, strike: seg(t, L.w('travel', 'कोड', 2) + 0.1, L.w('travel', 'कोड', 2) + 0.4) });
    label(c, 'ट्रैवल रिकॉर्ड', 380, 450, 22, t, { k: seg(t, L.w('travel', 'रिकॉर्ड', 4) - 0.1, L.w('travel', 'रिकॉर्ड', 4) + 0.3), col: GR, seed: 2233 });
    c.restore();
  }
}
function sScience(c, t, L) {
  const s0 = L.a('decades') - 0.2, p = seg(t, s0, s0 + 0.5);
  // decades later: the case reopened under a lens
  const lab = seg(t, L.a('dna') - 0.1, L.a('dna') + 0.3), map = seg(t, L.a('iso') + 0.6, L.a('iso') + 1.2);
  if (lab < 1) { c.save(); c.globalAlpha *= 1 - lab; calendar(c, 270, 280, '1970 के', 'दशकों बाद', t, p, { seed: 2301, size: 32, w: 230 }); magnifier(c, 240, 470, 40, t, seg(t, L.a('decades') + 0.6, L.a('decades') + 1)); c.restore(); }
  // the tooth → isotopes → southeastern Germany
  c.save(); c.globalAlpha *= 1 - seg(t, L.a('ancestry'), L.a('ancestry') + 0.3);
  tooth(c, 120, 220, 34, t, lab); label(c, 'दाँत', 120, 300, 18, t, { k: lab, seed: 2302 });
  const ik = seg(t, L.w('iso', 'आइसोटोप', 1.4) - 0.1, L.w('iso', 'आइसोटोप', 1.4) + 0.3);
  if (ik > 0) { stroke(c, [[160, 220], [210, 220]], t, { p: ik, w: 2.4, seed: 2303 }); stroke(c, [[200, 210], [210, 220], [200, 230]], t, { p: ik, w: 2.4, seed: 2304 }); for (let i = 0; i < 3; i++) stroke(c, circlePts(250, 220, 8 + i * 9, 5 + i * 6, -1.9, 1.04, 14), t, { w: 1.8, col: B, seed: 2305 + i, alpha: ik, p: ik }); c.beginPath(); c.arc(250, 220, 4, 0, TAU); c.fillStyle = `rgba(239,236,228,${ik})`; c.fill(); label(c, 'आइसोटोप', 250, 290, 18, t, { k: ik, col: B, seed: 2309 }); }
  if (map > 0) { europe(c, t, map * 0.7, { noNames: false }); region(c, SEG[0], SEG[1], 44, 'दक्षिण-पूर्वी जर्मनी?', t, seg(t, L.w('germany', 'जर्मनी', 1.6) - 0.1, L.w('germany', 'जर्मनी', 1.6) + 0.5)); label(c, 'बचपन?', SEG[0] + 90, SEG[1] + 60, 16, t, { k: seg(t, L.a('germany') + 1, L.a('germany') + 1.4), seed: 2310 }); }
  c.restore();
  // DNA: ancestry, but no name, no match, no family
  const dk = seg(t, L.a('ancestry') - 0.1, L.a('ancestry') + 0.4);
  if (dk > 0) {
    dna(c, 160, 360, 300, t, dk); label(c, 'डीएनए', 160, 190, 20, t, { k: dk, col: P, seed: 2321 }); label(c, 'पूर्वज: कुछ सुराग़', 370, 250, 18, t, { k: seg(t, L.a('ancestry') + 0.6, L.a('ancestry') + 1), col: GR, seed: 2322 });
    const n = seg(t, L.w('noname', 'नाम', 3), L.w('noname', 'नाम', 3) + 0.3); label(c, 'नाम?', 370, 330, 26, t, { k: n, seed: 2323, strike: seg(n, 0.5, 1) });
    const m1 = seg(t, L.w('nomatch', 'मैच', 1.4) - 0.1, L.w('nomatch', 'मैच', 1.4) + 0.3), m2 = seg(t, L.w('nomatch', 'परिवार', 3) - 0.1, L.w('nomatch', 'परिवार', 3) + 0.3);
    label(c, 'पक्का मैच', 370, 410, 20, t, { k: m1, seed: 2324, strike: seg(m1, 0.5, 1) }); label(c, 'परिवार', 370, 480, 20, t, { k: m2, seed: 2325, strike: seg(m2, 0.5, 1) });
  }
}
function sSum(c, t, L) {
  const s0 = L.a('sum1') - 0.2, p = seg(t, s0, s0 + 0.5), iv = seg(t, L.a('inv') - 0.1, L.a('inv') + 0.4);
  if (iv < 1) {
    c.save(); c.globalAlpha *= 1 - iv;
    ground(c, t, p);
    // she walks across; her names fall away behind her; a label is cut; a notebook kept; then she is gone
    const w = E(t, L.a('sum1') + 0.6, L.b('sum3')), x = lerp(70, 430, w), gone = seg(t, L.w('sum4', 'चली', 4) - 0.2, L.b('sum4'));
    woman(c, t, x, G, 140, { walking: w > 0 && w < 1, look: 1, seed: 2401, alpha: 1 - gone });
    NAMES.slice(0, 5).forEach((n, i) => { const k = seg(w, i * 0.18, i * 0.18 + 0.1); if (k > 0) text(c, n.split(' ')[0], 70 + i * 80, 380 - (i % 2) * 40, 15, { col: CH.grey, alpha: k * (1 - gone * 0.6) }); });
    const lk = seg(t, L.a('sum2'), L.a('sum2') + 0.3); if (lk > 0) label(c, 'लेबल हटाए', 150, 250, 18, t, { k: lk, seed: 2402, strike: seg(t, L.a('sum2') + 0.3, L.a('sum2') + 0.6) });
    const nk = seg(t, L.a('sum3'), L.a('sum3') + 0.3); if (nk > 0) { notebook(c, 340, 200, 70, 80, t, { p: nk, seed: 2403 }); label(c, 'रिकॉर्ड रखा', 375, 310, 16, t, { k: nk, col: Y, seed: 2404 }); }
    if (gone > 0) question(c, 430, G - 180, 40, t, gone, R);
    c.restore();
  }
  // police, scientists, journalists — and still no name
  if (iv > 0) {
    c.save(); c.globalAlpha *= iv;
    const a = id => seg(t, L.w('inv', id[0], id[1]) - 0.1, L.w('inv', id[0], id[1]) + 0.3);
    const k1 = a(['पुलिस', 0.2]), k2 = a(['वैज्ञानिकों', 1.6]), k3 = a(['पत्रकारों', 3.4]);
    stick(c, { x: 120, y: 420, h: 120, t, p: k1, cap: true, face: 'worried', seed: 711 }); label(c, 'पुलिस', 120, 450, 16, t, { k: k1, seed: 2411 });
    dna(c, 270, 350, 120, t, k2); label(c, 'वैज्ञानिक', 270, 450, 16, t, { k: k2, seed: 2412 });
    paper(c, 420, 350, t, k3); label(c, 'पत्रकार', 420, 450, 16, t, { k: k3, seed: 2413 });
    const sk = seg(t, L.a('still') + 0.2, L.a('still') + 0.6); if (sk > 0) { unknownWoman(c, t, 270, 640, 150, sk, { seed: 2036 }); label(c, 'पहचान: अज्ञात', 270, 220, 24, t, { k: sk, col: R, seed: 2414 }); }
    c.restore();
  }
}
function sQs(c, t, L) {
  const s0 = L.a('q1') - 0.2, p = seg(t, s0, s0 + 0.4);
  // spy? running from something? a different story altogether?
  const k1 = seg(t, L.a('q1'), L.a('q1') + 0.3), k2 = seg(t, L.a('q2'), L.a('q2') + 0.3), k3 = seg(t, L.a('q3'), L.a('q3') + 0.3);
  woman(c, t, 110, 480, 140, { hat: true, glasses: true, dark: true, coatCol: GREY, alpha: k1, seed: 2041 }); label(c, 'जासूस?', 110, 520, 18, t, { k: k1, col: R, seed: 2501 });
  woman(c, t, 270, 480, 140, { walking: true, look: 1, alpha: k2, seed: 2401 }); if (k2 > 0) for (let i = 0; i < 3; i++) line(c, [215 - i * 10, 400 + i * 22], [235 - i * 10, 400 + i * 22], t, { w: 2, seed: 2502 + i, alpha: k2, col: CH.grey }); label(c, 'भाग रही थी?', 270, 520, 18, t, { k: k2, col: Y, seed: 2505 });
  if (k3 > 0) { box(c, 390, 360, 100, 120, t, { seed: 2506, alpha: k3 }); line(c, [440, 360], [440, 480], t, { seed: 2507, alpha: k3, w: 2 }); question(c, 440, 420, 30, t, k3, CH.chalk); } label(c, 'कोई और कहानी?', 440, 520, 18, t, { k: k3, seed: 2508 });
  const nk = seg(t, L.a('never') + 0.1, L.a('never') + 0.5); if (nk > 0) { blackout(c, 0.6 * nk); label(c, 'शायद कभी नहीं…', 270, 380, 30, t, { k: nk, col: CH.grey, seed: 2509 }); }
  text(c, '?', 270, 200, 60 * p, { col: CH.grey, alpha: 0.3 * p * (1 - nk) });
}
function sEnd(c, t, L) {
  const s0 = L.a('world') - 0.2, p = seg(t, s0, s0 + 0.8);
  // the valley at dusk: what the world knows — the place, the names, some places — and not her real name
  glow(c, 270, 150, 340, '242,145,61', 0.07 * p);
  valley(c, t, p, { mist: 1, seed: 11 });
  const wk = seg(t, L.w('world', 'जगह', 2.6) - 0.1, L.w('world', 'जगह', 2.6) + 0.4);
  if (wk > 0) { stroke(c, [[270, G - 4], [270, G - 54]], t, { p: wk, w: 2.6, seed: 2601 }); stroke(c, [[254, G - 40], [286, G - 40]], t, { p: wk, w: 2.6, seed: 2602 }); label(c, 'इसडालेन', 270, G + 40, 18, t, { k: wk, col: CH.grey, seed: 2603 }); }
  // the names she used drift up and away
  const nk = seg(t, L.a('names'), L.b('born'));
  NAMES.slice(0, 6).forEach((n, i) => { const d = clamp(nk * 1.6 - i * 0.12); if (d <= 0) return; const a = Math.sin(Math.min(1, d) * Math.PI); text(c, n, 110 + (i % 3) * 160, 300 - d * 160 + Math.floor(i / 3) * 70, 15, { col: Y, alpha: 0.85 * a }); });
  const pk = seg(t, L.a('places'), L.a('places') + 0.4) * (1 - seg(t, L.a('born'), L.a('born') + 0.4));
  if (pk > 0) [['पेरिस', 120, 470], ['बासेल', 420, 450], ['बर्गन', 380, 520]].forEach(([s, x, y], i) => { c.beginPath(); c.arc(x, y, 4, 0, TAU); c.fillStyle = `rgba(239,236,228,${pk})`; c.fill(); text(c, s, x, y - 16, 15, { col: CH.grey, alpha: pk }); });
  const bk = seg(t, L.a('born') + 0.3, L.a('born') + 0.7); if (bk > 0) label(c, 'असली नाम: ?', 270, 220, 26, t, { k: bk * (1 - seg(t, L.a('remembered'), L.a('remembered') + 0.3)), col: R, seed: 2604 });
  // she is remembered only by the place where she died
  const rk = seg(t, L.a('remembered') + 0.2, L.a('remembered') + 0.6);
  if (rk > 0) { unknownWoman(c, t, 270, 520, 200, rk * (1 - seg(t, L.a('life') + 0.6, L.b('who'))), { seed: 2036, qcol: CH.grey }); label(c, 'इसडाल वुमन', 270, 170, 30, t, { k: rk, col: Y, seed: 2605 }); }
  // a whole life… and the world still doesn't know who she was
  const lk = seg(t, L.a('life'), L.a('life') + 0.6); if (lk > 0) glow(c, 270, 420, 160, '245,200,76', 0.14 * lk * (1 - seg(t, L.a('who'), L.b('who'))));
  const qk = seg(t, L.w('who', 'कौन', 4) - 0.2, L.w('who', 'कौन', 4) + 0.4); if (qk > 0) label(c, 'वो कौन थी?', 270, 620, 28, t, { k: qk, col: R, seed: 2606 });
}
const SCENES = [['r1', sRecap], ['cold', sSpy], ['problem', sProof], ['decades', sScience], ['sum1', sSum], ['q1', sQs], ['world', sEnd]];

export default {
  ...SERIES,
  slug: 'isdal-woman-5', title: 'इसडाल वुमन (भाग 5): वो सच, जो कोई साबित नहीं कर पाया',   // title = the cover text
  music: MUSIC,
  ambience: tl => { const S = tl.at(0), Ls = S.lines, T = S.start, at = k => T + Ls[K[k]].a; return [
    { type: 'drone', from: 0, to: tl.total, gain: 0.45 }, { type: 'room', from: at('decades'), to: at('q1'), gain: 0.28 },
    { type: 'wind', from: at('world'), to: tl.total, gain: 0.4 }]; },
  cover: { shot: 'isdal', at: 0.08 },
  shots: [
    { id: 'isdal', min: 0, lead: 0.1, tail: 0.6, gap: 0.05, oneTake: { tighten: 0.4 },
      vo: LINES,
      sfx: [
        [0.15, 'pop', { f: 1800, gain: 0.2 }],
        ...['r1', 'r2', 'r3', 'r4', 'r5'].map(id => [s => s.lines[K[id]].a, 'pop', { f: 500, gain: 0.14 }]),
        [s => wAt(K, s, 'spy', 'जासूस', 1.2), 'stinger', { gain: 0.5, root: 38 }],
        [s => s.lines[K.ops].a + 0.3, 'drone', { dur: 2.5, gain: 0.2 }],
        [s => wAt(K, s, 'spec', 'अटकल', 2.6), 'thud', { gain: 0.65 }],
        [s => s.lines[K.travel].a + 0.3, 'scribble', { gain: 0.3 }],
        [s => s.lines[K.decades].a, 'riser', { dur: 1.4, gain: 0.18 }],
        [s => wAt(K, s, 'germany', 'जर्मनी', 1.6), 'chime', { gain: 0.3 }],
        [s => wAt(K, s, 'noname', 'नाम', 3), 'scribble', { gain: 0.3 }],
        [s => s.lines[K.still].a, 'stinger', { gain: 0.45, root: 38 }],
        [s => s.lines[K.never].a, 'heartbeat', { n: 3, gap: 0.65, gain: 0.5 }],
        [s => s.lines[K.remembered].a + 0.2, 'riser', { dur: 1.6, gain: 0.16 }],
        [s => s.lines[K.who].b, 'boom', { gain: 0.4 }],
      ],
      draw: sequence(K, SCENES, { after: (c, t, L) => { partTag(c, t, 5); nextCard(c, t, L, null); } }) },
  ],
};

// the cartoon version (stories/sisdal5toon.mjs) uses the same lines and the same voiced take
export { LINES, K };
