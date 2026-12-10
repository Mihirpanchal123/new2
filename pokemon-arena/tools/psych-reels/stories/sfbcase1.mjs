// चाचा जासूस, केस #1: "बत्ती गुल, हार ग़ायब" — Facebook page Unfiltered Riddles, ~5 min, 9:16.
// Script + clue map: scripts/unfiltered-riddles-ep01-haar.md. Cast + cards: castkit.mjs.
// One shot per chapter; each voice in a shot is ONE natural Sarvam take, cut back into lines by DTW (make.mjs oneTake).
// Inside a line only commas; every line ends with । ! or ? (the take is cut at line ends).
// Make it:  node make.mjs --reel=fbcase1 --fps=30
import { W, H, clamp, lerp, seg, ease, rng, lin, rad, rr, ell, circ, poly, glow, cel, S, talk } from '../paw.mjs';
import { FONT, rain } from '../engine.mjs';
import { mixCam, inWorld, toS } from '../s3kit.mjs';
import { vhs } from '../riddle.mjs';
import { CAST, NAMES, dude, item, necklace, htag, KK, stamp, chapterCard, riddleBadge, suspectCard, followBtn, logo, EN, NAV, GOLD, RED, GRN, PAPER } from '../castkit.mjs';

// ================================================================ the script
const nar = (id, text, gap = 0.22) => ({ id, text, gap });
const who = voice => (id, text, gap = 0.28) => ({ id, text, gap, voice });
const ch = who('chacha'), la = who('lalloo'), bu = who('bunty'), pa = who('pappu'), di = who('dinky'), bh = who('bhabhi');
const quiet = (id, dur, gap = 0.1) => ({ id, text: 'TIMER', silent: true, nosub: true, dur, gap });

const LINES = {
  open: [
    nar('c1', 'शादी की रात, दस मिनट बत्ती गई, और दुल्हन का हार ग़ायब।', 0.5),
    nar('c2', 'चोर इसी घर में है, और हार भी।', 0.35),
    nar('c3', 'हर सुराग़ आपकी स्क्रीन पर दिखेगा, क्या आप चाचा से पहले चोर पकड़ पाएँगे?', 0.3),
    nar('c4', 'ये है अनफ़िल्टर्ड रिडल्स, और आज का केस, बत्ती गुल, हार ग़ायब।', 0.6),
  ],
  ch1: [
    nar('s1a', 'चाचा की भतीजी पिंकी की शादी है।'),
    nar('s1b', 'आँगन में रौनक है, और ऊपर से हल्की बूँदाबाँदी।', 0.3),
    nar('s2', 'पिंकी का खानदानी रानी हार, ऊपर वाले कमरे में, लोहे के संदूक में रखा है।', 0.25),
    nar('s3a', 'संदूक की चाबी हमेशा की तरह, बगल में कील पर टँगी है।'),
    nar('s3b', 'ये बात घर में सब जानते हैं।', 0.35),
    nar('s4', 'अब मिलिए उन चार लोगों से, जो आज रात सबसे ज़रूरी हैं।', 0.3),
    nar('s5a', 'बंटी, पिंकी का कज़िन।'),
    nar('s5b', 'मोहल्ले का मशहूर लड्डू चोर, जेबें हमेशा भरी हुई।', 0.3),
    nar('s6a', 'पप्पू, बारात का टैक्सी ड्राइवर।'),
    nar('s6b', 'गेट के पास, कीचड़ में खड़ी उसकी गाड़ी।', 0.3),
    nar('s7', 'डिंकी, फ़ोटोग्राफ़र, स्टेज पर, गले में बड़ा सा कैमरा।', 0.3),
    nar('s8', 'और लल्लू हलवाई, कोने में गरम जलेबियाँ, ठीक बिजली के मीटर के नीचे।', 0.25),
    la('s9', 'चाचा, गरम जलेबी लो, आज तो पैसे भी नहीं लूँगा!', 0.4),
    nar('s10', 'घड़ी में ठीक नौ बजते हैं।', 0.7),
    nar('s11', 'और पूरा घर, अंधेरे में डूब जाता है।', 0.4),
    nar('s12a', 'स्टेज से लगातार फ़्लैश चमक रहे हैं।'),
    nar('s12b', 'और कहीं से, कुछ जलने की हल्की बू आती है।', 0.3),
    nar('s13', 'सब सोचते हैं, शायद किसी ने मोमबत्ती जलाई है।', 0.4),
    nar('s14', 'नौ बजकर दस मिनट, बत्ती वापस आती है।', 0.3),
    la('s15', 'फ़्यूज़ उड़ गया था, मैंने लगा दिया!', 0.3),
    nar('s16a', 'सब लल्लू के लिए तालियाँ बजाते हैं।'),
    nar('s16b', 'तभी, ऊपर से एक चीख़ आती है।', 0.15),
    bh('s17', 'हार, मेरी पिंकी का हार!', 0.4),
    nar('s18a', 'संदूक खुला है, चाबी कील पर वापस टँगी है।', 0.3),
    nar('s18b', 'और हार, ग़ायब।', 0.9),
  ],
  ch2: [
    ch('s19', 'गेट बंद करो, अब कोई भी बाहर नहीं निकलेगा!', 0.35),
    nar('s20a', 'बारिश की वजह से, गेट पर पहले से ताला था।'),
    nar('s20b', 'मतलब हार, अभी भी इसी घर में है।', 0.35),
    nar('s21', 'चाचा चारों को बुलाते हैं, और बस एक सवाल पूछते हैं।', 0.25),
    ch('s22', 'उन दस मिनट में, तुम कहाँ थे?', 0.4),
    bu('s23', 'मैं छत पे था चाचा, तारे देख रहा था।', 0.3),
    pa('s24', 'मैं टैक्सी में बैठा था, बारिश से बचने।', 0.3),
    di('s25', 'मैं स्टेज पर था, फ़्लैश से फ़ोटो खींच रहा था।', 0.3),
    la('s26', 'मैं कढ़ाई से एक सेकंड नहीं हटा, चाचा।', 0.45),
    nar('s27a', 'चार लोग, चार बहाने।'),
    nar('s27b', 'कम से कम एक झूठा है, पर कौन?', 0.8),
  ],
  ch3: [
    nar('s28a', 'पहला झोल आपके सामने है।'),
    nar('s28b', 'किसी एक की बात, आज की रात से मेल नहीं खाती।', 0.25),
    nar('s29', 'पाँच सेकंड, ढूँढिए।', 0.1),
    quiet('t1', 5.2, 0.15),
    ch('s30', 'झोल है!', 0.35),
    nar('s31a', 'आज बादल थे, बूँदाबाँदी हो रही थी।'),
    nar('s31b', 'आसमान में एक भी तारा नहीं था।', 0.35),
    nar('s32', 'बंटी पकड़ा गया, और उसने सच उगल दिया।', 0.3),
    bu('s33', 'मैं रसोई में था, लड्डू खा रहा था।', 0.35),
    nar('s34a', 'उसकी जेबों से निकलते हैं, छह लड्डू।'),
    nar('s34b', 'सब चिल्लाते हैं, चोर मिल गया!', 0.45),
    nar('s35a', 'पर चाचा मुस्कुराते हैं।'),
    nar('s35b', 'लड्डू चुराना और हार चुराना, दो अलग बातें हैं।', 0.7),
  ],
  ch4: [
    nar('s36a', 'चाचा टॉर्च लेकर ऊपर जाते हैं।'),
    nar('s36b', 'सीढ़ियाँ सफ़ेद संगमरमर की हैं, बिल्कुल साफ़।', 0.3),
    nar('s37', 'संदूक के कुंडे पर टॉर्च पड़ती है, और चाचा रुक जाते हैं।', 0.45),
    nar('s38', 'चींटियों की एक लंबी लाइन, सीधे कुंडे तक।', 0.35),
    ch('s39', 'चींटियाँ सोना नहीं खातीं, तो यहाँ क्या ढूँढ रही हैं?', 0.4),
    nar('s40a', 'मीठा, चोर की उँगलियों पर कुछ मीठा था।'),
    nar('s40b', 'और मीठे से भरी जेबें तो, बंटी की हैं।', 0.3),
    nar('s41', 'तो क्या बंटी ही चोर है?'),
    nar('s41b', 'सोचिए, फिर आगे देखिए।', 0.1),
    quiet('t2', 3.2, 0.15),
    nar('s42a', 'चाचा एक लड्डू उठाते हैं, और मसल देते हैं।'),
    nar('s42b', 'सूखा, भुरभुरा।', 0.3),
    ch('s43', 'लड्डू हाथ पे चिपकता नहीं, चिपकती है, चाशनी।', 0.45),
    nar('s44a', 'और एक बात, पप्पू के जूते कीचड़ से सने हैं।'),
    nar('s44b', 'पर ऊपर की सफ़ेद सीढ़ियों पर, कीचड़ का एक निशान नहीं।', 0.35),
    nar('s45a', 'बंटी और पप्पू बाहर।'),
    nar('s45b', 'बचे दो, डिंकी, और लल्लू।', 0.7),
  ],
  ch5: [
    ch('s46', 'डिंकी, अंधेरे में कितनी फ़ोटो खींचीं?', 0.3),
    di('s47', 'छह, चाचा, सब स्टेज की।', 0.3),
    nar('s48a', 'डिंकी फ़ोटो दिखाता है।'),
    nar('s48b', 'स्टेज, दुल्हन, मेहमान, और फिर, फ़ोटो नंबर चार।', 0.3),
    nar('s49', 'नौ बजकर चार मिनट, फ़्लैश ग़लती से आँगन के कोने की तरफ़ चल गया था।', 0.4),
    nar('s50a', 'इस फ़ोटो को ध्यान से देखिए।'),
    nar('s50b', 'इसमें कुछ ऐसा है, जो वहाँ नहीं होना चाहिए।'),
    nar('s50c', 'और कोई ऐसा ग़ायब है, जिसे वहाँ होना था।', 0.3),
    nar('s51', 'वीडियो रोकिए, और ढूँढिए।', 0.1),
    quiet('t3', 5.2, 0.4),
  ],
  ch6: [
    nar('s52', 'अब आपके पास वो सब है, जो चाचा के पास था।', 0.3),
    nar('s53', 'अंधेरे में जलने की बू, फ़ोटो नंबर चार, कुंडे पर चींटियाँ, और वो फ़्यूज़।', 0.4),
    nar('s54a', 'तो चोर कौन है?', 0.2),
    nar('s54b', 'ए— बंटी, बी— पप्पू, सी— डिंकी, डी— लल्लू।', 0.35),
    nar('s55a', 'और बोनस सवाल, हार अभी कहाँ है?'),
    nar('s55b', 'कमेंट में लिखिए, फिर जवाब देखिए।', 0.3),
    nar('s56', 'तीन, दो, एक।', 0.6),
  ],
  ch7: [
    nar('s57', 'चाचा सीधे लल्लू की कढ़ाई के पास जाते हैं।', 0.3),
    ch('s58', 'लल्लू, तुम एक सेकंड नहीं हटे थे?', 0.4),
    nar('s59a', 'तो ये देखिए, कढ़ाई के नीचे, काली जली हुई जलेबियाँ।'),
    nar('s59b', 'वही जलने की बू।', 0.35),
    nar('s60', 'फ़ोटो नंबर चार में कढ़ाई से धुआँ उठ रहा है, और लल्लू का स्टूल ख़ाली है।', 0.35),
    nar('s61a', 'पूरी रात चाशनी, लल्लू की उँगलियों पर थी।'),
    nar('s61b', 'और वही चिपचिपाहट, संदूक के कुंडे पर।', 0.35),
    nar('s62a', 'और फ़्यूज़?', 0.15),
    nar('s62b', 'उड़ा हुआ फ़्यूज़ नया तार माँगता है।'),
    nar('s62c', 'लल्लू ने बस उसे वापस खोंस दिया।', 0.3),
    ch('s63', 'फ़्यूज़ उड़ा नहीं था लल्लू, निकाला गया था!', 0.5),
    nar('s64', 'और हार, जो घर से बाहर गया ही नहीं?', 0.3),
    nar('s65', 'चाचा कलछी चाशनी के ड्रम में डालते हैं, और बाहर निकालते हैं।', 1.0),
    nar('s66', 'रानी हार!', 0.6),
    la('s67', 'चाचा, मैं चोर नहीं हूँ, मजबूर हूँ।', 0.35),
    la('s68', 'अगले महीने मेरी बेटी की शादी है, तीन शादियों का पैसा आज तक नहीं मिला।', 0.6),
  ],
  ch8: [
    nar('s69a', 'चाचा ने पुलिस नहीं बुलाई।'),
    nar('s69b', 'उसी रात, बड़े भैया से लल्लू का पूरा हिसाब करवाया।', 0.3),
    nar('s70', 'उस रात हार भी मिला, और हिसाब भी।', 0.5),
    nar('s71a', 'अगर आपने फ़ोटो में ख़ाली स्टूल पकड़ा था, तो आप चाचा से एक कदम आगे थे।'),
    nar('s71b', 'कमेंट में बताइए, आपने किस सुराग़ पर चोर पकड़ा?', 0.4),
    nar('s72a', 'अगले केस में, चाचा की अपनी खटारा चोरी होगी, और चोर, चाबी छोड़ जाएगा।'),
    nar('s72b', 'पेज फ़ॉलो कर लीजिए।', 0.35),
    ch('s73', 'याद रखना, हर कहानी में एक झोल होता है।', 0.3),
  ],
};

// ================================================================ helpers
const LS = L => ({ A: L.a, B: L.b, F: (id, f) => L.a(id) + (L.b(id) - L.a(id)) * f });
const say = (t, L, ...ids) => Math.max(0, ...ids.map(id => talk(t, L, id)));
const E2 = (t, a, b) => ease.inOut(seg(t, a, b));
function txt(c, s, x, y, size, col = '#fff', o = {}) { c.save(); c.font = `${o.w || 900} ${size}px ${o.en ? EN : FONT}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; if (o.ol) { c.lineJoin = 'round'; c.lineWidth = size * 0.2; c.strokeStyle = o.ol; c.strokeText(s, x, y); } c.fillStyle = col; c.fillText(s, x, y); c.restore(); }
function dim(c, a, col = '8,12,28') { if (a <= 0) return; c.fillStyle = `rgba(${col},${clamp(a)})`; c.fillRect(0, 0, W, H); }
const flashP = t => { const p = (t * 0.83 + 0.37) % 1; return p < 0.09 ? 1 - p / 0.09 : 0; };   // the photographer's flashes in the dark
function people(c, list) { list.filter(Boolean).sort((a, b) => a.y - b.y).forEach(p => dude(c, p.x, p.y, p.s, CAST[p.who], p.o || {})); }
function drawClock(c, x, y, r, mins, lit = 1) {
  cel(c, () => circ(c, x, y, r + 4), '#7a4a2b', '#5a3218', [0, 1], 2);
  circ(c, x, y, r); c.fillStyle = lit > 0.5 ? '#fbf3dc' : '#4a4a5a'; c.fill();
  c.strokeStyle = '#3a2a1a'; c.lineWidth = r * 0.05; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.beginPath(); c.moveTo(x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82); c.lineTo(x + Math.cos(a) * r * 0.94, y + Math.sin(a) * r * 0.94); c.stroke(); }
  const hA = ((mins / 60) % 12) / 12 * Math.PI * 2 - Math.PI / 2, mA = (mins % 60) / 60 * Math.PI * 2 - Math.PI / 2;
  c.lineCap = 'round'; c.lineWidth = r * 0.11; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(hA) * r * 0.5, y + Math.sin(hA) * r * 0.5); c.stroke();
  c.lineWidth = r * 0.07; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(mA) * r * 0.78, y + Math.sin(mA) * r * 0.78); c.stroke();
  circ(c, x, y, r * 0.07); c.fillStyle = RED; c.fill();
}

// ================================================================ the courtyard (world coords: 1080 x 960, the house faces us)
// upper floor y 126..392 (the haar room door at x 870..940), balcony 392..404, ground floor 404..660, floor below.
// Lalloo's corner on the left (stool 92, bhatti 140..215, kadhai 178, chashni drum 252, meter box above at 96,520),
// the stage in the middle (sofa 540,640), the kitchen arch at 330, the white marble stairs up the right side.
const SKYC = '#121a38';
let CACHE = null;
function courtStatic() {
  const cv = document.createElement('canvas'), Z = 3; cv.width = 1080 * Z; cv.height = 1080 * Z; const c = cv.getContext('2d'); c.scale(Z, Z);
  // sky + clouds (no stars: it is drizzling)
  c.fillStyle = lin(c, 0, 0, 0, 130, [[0, '#0d1430'], [1, '#2a3358']]); c.fillRect(0, 0, 1080, 130);
  for (let i = 0; i < 14; i++) { const r = rng(i * 13 + 5), x = r() * 1080, y = 20 + r() * 80, s = 0.8 + r() * 1.2; c.fillStyle = `rgba(${90 + r() * 30},${96 + r() * 30},${125 + r() * 30},0.85)`; for (const [dx, dy, rr0] of [[-30, 6, 22], [0, -6, 30], [32, 6, 22], [10, 10, 24]]) { circ(c, x + dx * s, y + dy * s, rr0 * s); c.fill(); } }
  // the upper floor
  c.fillStyle = '#e6c49a'; c.fillRect(0, 120, 1080, 280); c.fillStyle = '#d4ae82'; c.fillRect(0, 112, 1080, 16);
  c.fillStyle = 'rgba(0,0,0,0.06)'; for (let i = 0; i < 30; i++) { const r = rng(i * 3 + 1); ell(c, r() * 1080, 140 + r() * 240, 30 + r() * 40, 10 + r() * 10); c.fill(); }
  for (const x of [120, 330, 700]) { cel(c, () => { c.beginPath(); c.moveTo(x - 38, 360); c.lineTo(x - 38, 210); c.quadraticCurveTo(x, 168, x + 38, 210); c.lineTo(x + 38, 360); c.closePath(); }, '#f6d98a', '#e0bd6a', [0, 0], 3);
    c.strokeStyle = '#7a4a2b'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 190); c.lineTo(x, 360); c.moveTo(x - 38, 280); c.lineTo(x + 38, 280); c.stroke(); }
  // the haar room's door (closed here; the open gap is drawn live)
  cel(c, () => rr(c, 868, 270, 74, 122, 4), '#6b3f22', '#4a2a14', [2, 0], 3);
  c.strokeStyle = '#4a2a14'; c.lineWidth = 2; c.strokeRect(876, 282, 26, 46); c.strokeRect(908, 282, 26, 46); c.strokeRect(876, 336, 26, 46); c.strokeRect(908, 336, 26, 46);
  // the balcony ledge + railing
  c.fillStyle = '#b98a5a'; c.fillRect(0, 390, 1080, 16); c.strokeStyle = '#7a5a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 360); c.lineTo(1080, 360); c.stroke();
  c.lineWidth = 2.2; for (let x = 8; x < 1080; x += 20) { c.beginPath(); c.moveTo(x, 360); c.lineTo(x, 390); c.stroke(); }
  // the ground floor
  c.fillStyle = '#d9b48a'; c.fillRect(0, 406, 1080, 256);
  for (const [x, w] of [[330, 86], [760, 80]]) { cel(c, () => { c.beginPath(); c.moveTo(x - w / 2, 660); c.lineTo(x - w / 2, 500); c.quadraticCurveTo(x, 440, x + w / 2, 500); c.lineTo(x + w / 2, 660); c.closePath(); }, '#2a1c18', '#1a100c', [0, 0], 3); }
  glow(c, 330, 600, 70, '#ffb860', 0.35);   // the kitchen arch's warm light
  // the meter box above Lalloo's stool
  cel(c, () => rr(c, 60, 478, 74, 88, 5), '#8a9098', '#6a7078', [2, 0], 2.4);
  cel(c, () => circ(c, 97, 504, 15), '#e8ecef', '#c0c4ca', [0, 0], 2); c.fillStyle = '#222'; c.font = `900 7px ${EN}`; c.textAlign = 'center'; c.fillText('kWh', 97, 512);
  c.strokeStyle = RED; c.lineWidth = 1.6; c.beginPath(); c.moveTo(97, 504); c.lineTo(105, 497); c.stroke();
  for (const fx of [80, 114]) cel(c, () => rr(c, fx - 9, 528, 18, 28, 3), '#f6f4ee', '#d6d2c8', [0, 0], 1.8);
  c.strokeStyle = '#222'; c.lineWidth = 2; c.beginPath(); c.moveTo(97, 566); c.quadraticCurveTo(104, 610, 98, 650); c.stroke();
  // the stage: flower backdrop arch + platform
  cel(c, () => { c.beginPath(); c.moveTo(420, 650); c.lineTo(420, 500); c.quadraticCurveTo(540, 400, 660, 500); c.lineTo(660, 650); c.closePath(); }, '#8a1c3a', '#6a1028', [0, 0], 3);
  for (let i = 0; i < 9; i++) { const x = 438 + i * 21; c.strokeStyle = i % 2 ? '#ffb020' : '#ff7a1a'; c.lineWidth = 6; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(x, 470 + Math.abs(4 - i) * 6); c.lineTo(x, 640); c.stroke(); } c.setLineDash([]);
  c.strokeStyle = '#ffb020'; c.lineWidth = 9; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(420, 500); c.quadraticCurveTo(540, 400, 660, 500); c.stroke(); c.setLineDash([]);
  cel(c, () => rr(c, 404, 646, 272, 44, 3), '#c99a5a', '#a07a40', [0, 2], 3);
  c.fillStyle = '#e8d8b0'; for (let i = 0; i < 8; i++) { c.fillRect(410 + i * 34, 660, 22, 4); }
  // the stairs up the right side (white marble)
  c.save(); c.beginPath(); c.moveTo(1080, 704); c.lineTo(1010, 704); c.lineTo(930, 404); c.lineTo(1000, 404); c.lineTo(1080, 560); c.closePath(); c.fillStyle = '#f4f2ee'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#8a8478'; c.stroke(); c.clip();
  for (let i = 0; i < 14; i++) { const y = 404 + i * 22; c.fillStyle = 'rgba(150,145,135,0.35)'; c.fillRect(900, y, 200, 3); }
  c.restore();
  c.strokeStyle = '#7a5a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(1008, 652); c.lineTo(928, 352); c.stroke(); for (let i = 0; i < 9; i++) { const u = i / 8; c.beginPath(); c.moveTo(lerp(1008, 928, u), lerp(652, 352, u)); c.lineTo(lerp(1008, 928, u), lerp(652, 352, u) + 46); c.stroke(); }
  // the floor: terracotta tiles
  c.fillStyle = '#b86a44'; c.fillRect(0, 660, 1080, 420);
  for (let y = 660, r = 0; y < 1080; y += 30 + r * 4, r++) for (let x = (r % 2) * 30 - 30; x < 1080; x += 60) { c.fillStyle = (Math.floor(x / 60) + r) % 2 ? 'rgba(255,230,200,0.08)' : 'rgba(0,0,0,0.07)'; c.fillRect(x, y, 60, 30 + r * 4); }
  c.fillStyle = 'rgba(160,190,220,0.18)'; for (let i = 0; i < 10; i++) { const r = rng(i * 9 + 2); ell(c, 300 + r() * 700, 720 + r() * 260, 30 + r() * 50, 5 + r() * 4); c.fill(); }   // wet patches
  return cv;
}
// st: on (lights 0..1), mins (clock), smoke 0..1, burnt (a black batch in the kadhai), door (room door open 0..1), t
function court(c, t, st = {}) {
  if (!CACHE) CACHE = courtStatic();
  c.fillStyle = SKYC; c.fillRect(-600, -900, 2280, 1000); c.fillStyle = '#b86a44'; c.fillRect(-600, 1070, 2280, 900);
  c.fillStyle = '#e6c49a'; c.fillRect(-600, 120, 600, 280); c.fillRect(1080, 120, 600, 280); c.fillStyle = '#d9b48a'; c.fillRect(-600, 400, 600, 262); c.fillRect(1080, 400, 600, 262); c.fillStyle = '#b86a44'; c.fillRect(-600, 660, 600, 420); c.fillRect(1080, 660, 600, 420);
  c.fillStyle = SKYC; c.fillRect(-600, 0, 600, 120); c.fillRect(1080, 0, 600, 120);
  c.drawImage(CACHE, 0, 0, CACHE.width, CACHE.height, 0, 0, 1080, 1080);
  const on = st.on ?? 1;
  // the room door ajar (Bhabhi found it open)
  if (st.door) { c.fillStyle = '#120c0a'; c.fillRect(868, 270, 74 * st.door * 0.6, 122); glow(c, 880, 330, 40, '#ffcf7a', 0.4 * st.door * on); }
  drawClock(c, 540, 250, 26, st.mins ?? 530, on);
  // the jhalar (fairy-light strands) on both floors: they chase when on
  for (let i = 0; i < 27; i++) { const x = 20 + i * 40; for (let j = 0; j < 9; j++) { const y = 138 + j * 26 + (i % 2) * 8; const col = ['#ffd84a', '#ff5a5a', '#5ad1ff', '#7aff8a'][(i + j + Math.floor(t * 3)) % 4]; circ(c, x, y, 2.4); c.fillStyle = on > 0.5 ? col : '#3a3a48'; c.fill(); } }
  for (let i = 0; i < 14; i++) { const x = 40 + i * 78; if (x > 380 && x < 700) continue; for (let j = 0; j < 7; j++) { const y = 416 + j * 24; circ(c, x, y, 2.2); c.fillStyle = on > 0.5 ? ['#ffd84a', '#ff9a3a', '#fff2a8'][(i + j + Math.floor(t * 2.5)) % 3] : '#3a3a48'; c.fill(); } }
  if (on > 0) { c.save(); c.globalAlpha = on; glow(c, 540, 300, 520, '#ffcf7a', 0.22); glow(c, 540, 560, 200, '#ff9a5a', 0.25); c.restore(); }
  // the stage sofa
  cel(c, () => rr(c, 482, 596, 116, 50, 14), '#b01c2c', '#80121e', [0, 2], 2.6); cel(c, () => rr(c, 474, 618, 132, 26, 10), '#c62838', '#90161e', [0, 2], 2.6);
  // Lalloo's corner: the stool, the bhatti with the kadhai, the chashni drum
  cel(c, () => rr(c, 72, 690, 42, 8, 2), '#8a5a2b', '#6a4020', [0, 1], 2); for (const lx of [76, 106]) { c.strokeStyle = '#6a4020'; c.lineWidth = 4; c.beginPath(); c.moveTo(lx, 698); c.lineTo(lx + (lx < 90 ? -3 : 3), 724); c.stroke(); }
  cel(c, () => rr(c, 136, 672, 84, 52, 4), '#a8543a', '#80402a', [0, 2], 2.6);
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 1.2; for (let y = 684; y < 724; y += 12) { c.beginPath(); c.moveTo(136, y); c.lineTo(220, y); c.stroke(); }
  rr(c, 162, 694, 34, 22, 10); c.fillStyle = '#2a0c06'; c.fill(); glow(c, 179, 706, 34, '#ff7a2a', 0.7 + 0.2 * Math.sin(t * 9)); ell(c, 179, 712, 12, 5); c.fillStyle = '#ffb040'; c.fill();
  cel(c, () => { c.beginPath(); c.ellipse(178, 668, 40, 12, 0, 0, Math.PI); c.closePath(); }, '#2a2a30', '#141418', [0, 1], 2.4);
  ell(c, 178, 668, 36, 6); c.fillStyle = st.burnt ? '#3a2410' : '#c88a2a'; c.fill();
  c.strokeStyle = st.burnt ? '#120804' : '#f08a1a'; c.lineWidth = 2.4; for (let i = 0; i < 4; i++) { c.beginPath(); for (let a = 0; a < 9; a += 0.5) { const r = 0.6 + a * 0.55; c.lineTo(156 + i * 14 + Math.cos(a) * r, 667 + Math.sin(a) * r * 0.4); } c.stroke(); }
  if (st.ladleIn) { c.strokeStyle = '#b8862e'; c.lineWidth = 3; c.beginPath(); c.moveTo(196, 664); c.lineTo(226, 630); c.stroke(); }
  // the chashni drum (steel) + its ladle
  cel(c, () => rr(c, 230, 646, 46, 76, 6), '#aab4be', '#7a8490', [-3, 0], 2.6); ell(c, 253, 648, 23, 6); c.fillStyle = '#d08a1a'; c.fill(); c.lineWidth = 2.4; c.strokeStyle = '#5a646e'; c.stroke();
  c.strokeStyle = '#7a8490'; c.lineWidth = 2; for (const y of [668, 700]) { c.beginPath(); c.moveTo(230, y); c.lineTo(276, y); c.stroke(); }
  if (!st.noDrumLadle) { c.strokeStyle = '#b8862e'; c.lineWidth = 3.2; c.beginPath(); c.moveTo(252, 648); c.lineTo(266, 604); c.stroke(); }
  // a tray of good jalebis on a stand
  cel(c, () => rr(c, 290, 676, 62, 8, 2), '#c0c4cc', '#9098a2', [0, 1], 2); for (let i = 0; i < 4; i++) { c.strokeStyle = '#f08a1a'; c.lineWidth = 2.6; c.beginPath(); for (let a = 0; a < 9; a += 0.5) { const r = 0.6 + a * 0.6; c.lineTo(300 + i * 14 + Math.cos(a) * r, 670 + Math.sin(a) * r * 0.5); } c.stroke(); }
  // smoke from the unattended kadhai
  if (st.smoke > 0) { for (let i = 0; i < 7; i++) { const ph = ((t * 0.35 + i / 7) % 1), x = 178 + Math.sin(ph * 6 + i) * 14 + ph * 10, y = 660 - ph * 150; c.fillStyle = `rgba(150,150,160,${0.45 * st.smoke * (1 - ph)})`; circ(c, x, y, 10 + ph * 26); c.fill(); } }
  // the guests (chairs at the front: the backs of their heads)
  if (st.guests !== false) { for (let i = 0; i < 16; i++) { const r = rng(i * 17 + 3), x = 330 + i * 46 + (r() - 0.5) * 12, y = 930 + (i % 2) * 24, bounce = (st.clap || 0) * Math.abs(Math.sin(t * 10 + i)) * 5;
    cel(c, () => rr(c, x - 20, y - 18 - bounce, 40, 60, 12), ['#7e57c2', '#26a69a', '#e53935', '#f2a33a', '#42a5f5', '#ec407a'][i % 6], '#1a1a2a', [2, 0], 2);
    cel(c, () => circ(c, x, y - 34 - bounce, 16), '#231c22', '#120c10', [0, 0], 2);
    if (st.clap) { const k = Math.abs(Math.sin(t * 12 + i)); cel(c, () => circ(c, x + (k - 0.5) * 10, y - 58 - bounce, 6), '#c98c62', '#a06a40', [0, 0], 1.6); } } }
}
// the courtyard after the world is drawn: the dark (with the flashes) + the drizzle
function courtFx(c, t, cm, st = {}) {
  const on = st.on ?? 1, fl = st.flash ?? 0;
  if (on > 0 && st.night !== false) { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(92,100,168,${0.5 * on})`; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'screen'; c.globalAlpha = on;
    for (const [wx, wy, r, col, a] of [[540, 560, 260, '#ff9a4a', 0.35], [540, 260, 420, '#ffcf7a', 0.18], [180, 690, 120, '#ff7a2a', 0.35], [330, 600, 120, '#ffb860', 0.25]]) { const [sx, sy] = toS(cm, wx, wy); glow(c, sx, sy, r * cm.z, col, a); } c.restore(); }
  if (on < 1) {
    dim(c, (0.9 - 0.62 * fl) * (1 - on), '4,7,22');
    if (fl > 0) { const [sx, sy] = toS(cm, 590, 600); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = rad(c, sx, sy, 10, 520 * cm.z, [[0, `rgba(220,235,255,${0.55 * fl})`], [1, 'rgba(220,235,255,0)']]); c.fillRect(0, 0, W, H); c.restore(); }
    if (st.candle > 0) { const [sx, sy] = toS(cm, 720, 820); glow(c, sx, sy, 160 * cm.z, '#ffb24a', 0.55 * st.candle); circ(c, sx, sy, 3 * cm.z); c.fillStyle = '#fff2b0'; c.fill(); }
  }
  if (st.rain !== false) rain(c, t, 90, 'rgba(190,205,255,0.28)', 7);
}
const CAMS = {
  WIDE: { x: 540, y: 520, z: 0.92 }, HIGH: { x: 540, y: 300, z: 1.2 }, CLOCK: { x: 540, y: 262, z: 3.4 }, LALLOO: { x: 165, y: 610, z: 1.75 },
  STAGE: { x: 560, y: 620, z: 1.45 }, KITCHEN: { x: 330, y: 620, z: 1.6 }, DOOR: { x: 900, y: 330, z: 2.0 }, CHACHA: { x: 740, y: 700, z: 1.7 },
  METER: { x: 120, y: 560, z: 2.4 }, LEFT: { x: 300, y: 600, z: 1.2 }, STAIRS: { x: 980, y: 520, z: 1.5 }, CENTER: { x: 560, y: 660, z: 1.25 },
};
const breath = (cm, t) => ({ ...cm, z: cm.z * (1 + 0.01 * Math.sin(t * 0.8)) });
// the default cast positions in the courtyard
const AT = {
  lalloo: o => ({ who: 'lalloo', x: 92, y: 722, s: 1.15, o: { sit: true, ...o } }),
  dinky: o => ({ who: 'dinky', x: 640, y: 770, s: 1.3, o }), bunty: o => ({ who: 'bunty', x: 336, y: 716, s: 1.25, o }),
  pinky: o => ({ who: 'pinky', x: 540, y: 642, s: 0.95, o: { pose: 'sit', expr: 'smile', ...o } }), bhaiya: o => ({ who: 'bhaiya', x: 452, y: 780, s: 1.3, o }),
  chacha: o => ({ who: 'chacha', x: 760, y: 800, s: 1.4, o }), bhabhi: o => ({ who: 'bhabhi', x: 905, y: 394, s: 1.0, o }),
};

// ================================================================ the other sets (screen coords)
// the upstairs room: o.dark 0..1, lid 0..1, haar (inside), spot [x, y, r] (the torch circle), ants 0..1, keyK (key glow)
function room(c, t, o = {}) {
  c.fillStyle = '#c9a27a'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(0,0,0,0.05)'; for (let i = 0; i < 18; i++) { const r = rng(i * 5 + 3); ell(c, r() * W, r() * 600, 30 + r() * 50, 12 + r() * 10); c.fill(); }
  // the window: night + rain
  cel(c, () => rr(c, 46, 160, 150, 190, 6), '#6b3f22', '#4a2a14', [2, 0], 3); c.fillStyle = '#121a38'; c.fillRect(56, 170, 130, 170);
  c.save(); c.beginPath(); c.rect(56, 170, 130, 170); c.clip(); rain(c, t, 30, 'rgba(190,205,255,0.4)', 3); c.restore(); c.strokeStyle = '#4a2a14'; c.lineWidth = 4; c.beginPath(); c.moveTo(121, 170); c.lineTo(121, 340); c.moveTo(56, 255); c.lineTo(186, 255); c.stroke();
  // a calendar + the nail with the key
  cel(c, () => rr(c, 230, 190, 70, 90, 3), '#f6f0e0', '#d6ccb4', [0, 1], 2); c.fillStyle = RED; c.fillRect(230, 190, 70, 18); txt(c, 'शुभ विवाह', 265, 240, 11, NAV);
  circ(c, 440, 440, 3.5); c.fillStyle = '#555'; c.fill();
  c.save(); c.translate(440, 446); c.rotate(Math.sin(t * 1.4) * 0.04); c.strokeStyle = '#c9a43a'; c.lineWidth = 3; circ(c, 0, 8, 7); c.stroke(); c.fillStyle = '#d8b84a'; rr(c, -2.5, 15, 5, 26, 1.5); c.fill(); c.fillRect(2, 32, 6, 3); c.fillRect(2, 37, 4, 3);
  if (o.keyK) glow(c, 0, 20, 50, GOLD, 0.5 * o.keyK); c.restore();
  // the floor
  c.fillStyle = '#6a4a30'; c.fillRect(0, 640, W, H - 640); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 2; for (let y = 660; y < H; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  // the trunk (लोहे का संदूक)
  const lid = clamp(o.lid || 0);
  cel(c, () => rr(c, 130, 600, 280, 170, 8), '#5f7182', '#45556a', [-4, 0], 3);
  c.strokeStyle = '#3a4656'; c.lineWidth = 6; for (const x of [176, 364]) { c.beginPath(); c.moveTo(x, 600); c.lineTo(x, 770); c.stroke(); }
  c.fillStyle = '#c9d2dc'; for (const x of [146, 394]) for (const y of [616, 690, 752]) { circ(c, x, y, 3); c.fill(); }
  if (lid > 0) {   // the open lid tilts back; the dark velvet inside
    c.fillStyle = '#3a0c14'; rr(c, 140, 586, 260, 22, 4); c.fill();
    if (o.haar) necklace(c, 270, 576, 0.9, t);
    cel(c, () => { c.beginPath(); c.moveTo(126, 600); c.lineTo(414, 600); c.lineTo(414 - 10 * lid, 600 - 120 * lid); c.lineTo(126 + 10 * lid, 600 - 120 * lid); c.closePath(); }, '#6e8294', '#52647a', [0, 0], 3);
  } else cel(c, () => rr(c, 122, 566, 296, 40, 10), '#6e8294', '#52647a', [0, -3], 3);
  // the hasp (कुंडा) + the ring
  const hy = lid > 0 ? 612 : 596; cel(c, () => rr(c, 256, hy, 28, 40, 4), '#a8b0ba', '#7a828c', [0, 1], 2.4); c.lineWidth = 4; c.strokeStyle = '#8a929c'; circ(c, 270, hy + 46, 9); c.stroke();
  // ants up the side to the hasp
  if (o.ants > 0) { c.fillStyle = '#1a0c06'; const n = Math.floor(26 * clamp(o.ants)); for (let i = 0; i < n; i++) { const u = ((i / 26) + t * 0.05) % 1, x = lerp(300, 272, u) + Math.sin(u * 30) * 4, y = lerp(840, hy + 20, u); ell(c, x, y, 2.6, 1.6, 1.2); c.fill(); ell(c, x + 2, y - 2, 1.6, 1.2, 1.2); c.fill(); } }
  if (o.dark > 0) {
    c.save(); c.fillStyle = `rgba(4,6,16,${0.92 * o.dark})`; c.beginPath(); c.rect(0, 0, W, H);
    if (o.spot) { const [sx, sy, r] = o.spot; c.arc(sx, sy, r, 0, Math.PI * 2, true); }
    c.fill('evenodd'); c.restore();
    if (o.spot) { const [sx, sy, r] = o.spot; c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = rad(c, sx, sy, r * 0.2, r * 1.1, [[0, 'rgba(255,240,190,0.25)'], [1, 'rgba(255,240,190,0)']]); c.fillRect(0, 0, W, H); c.restore(); }
  }
}
// the gate: o.closed (bars + padlock), o.pappu
function gate(c, t, o = {}) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0e1430'], [0.6, '#1a2140'], [1, '#2a2018']]); c.fillRect(0, 0, W, H);
  glow(c, 420, 260, 160, '#ffd27a', 0.35); c.fillStyle = '#3a3a48'; c.fillRect(416, 250, 8, 420); cel(c, () => rr(c, 404, 240, 32, 14, 4), '#ffe8a0', '#d8c070', [0, 0], 2);
  // the yellow-black taxi (side view)
  c.save(); c.translate(250, 640);
  cel(c, () => { c.beginPath(); c.moveTo(-170, 40); c.lineTo(-170, -10); c.quadraticCurveTo(-150, -22, -110, -24); c.lineTo(-70, -66); c.lineTo(70, -66); c.lineTo(110, -24); c.quadraticCurveTo(160, -22, 170, -6); c.lineTo(170, 40); c.closePath(); }, '#f5c518', '#c99a10', [0, 3], 3);
  c.fillStyle = '#111'; c.fillRect(-170, 4, 340, 12); c.fillStyle = '#9ec8e8'; poly(c, [[-62, -60], [-4, -60], [-4, -26], [-98, -26]]); c.fill(); poly(c, [[4, -60], [64, -60], [100, -26], [4, -26]]); c.fill();
  for (const x of [-105, 105]) { cel(c, () => circ(c, x, 40, 26), '#1a1a1e', '#000', [0, 0], 3); circ(c, x, 40, 10); c.fillStyle = '#9aa0aa'; c.fill(); }
  cel(c, () => rr(c, -24, -84, 48, 18, 4), '#111', '#000', [0, 0], 2); txt(c, 'TAXI', 0, -75, 12, GOLD, { en: true });
  c.restore();
  // mud + puddles
  c.fillStyle = '#4a3420'; c.fillRect(0, 700, W, H - 700); c.fillStyle = 'rgba(140,170,210,0.3)'; for (const [x, y, w] of [[120, 760, 70], [380, 800, 90], [240, 880, 60]]) { ell(c, x, y, w, 9); c.fill(); }
  if (o.pappu) dude(c, 420, 850, 1.75, CAST.pappu, { t, pose: 'hold', item: 'keys', expr: o.expr || 'smug', talk: o.talk });
  if (o.closed) {
    c.strokeStyle = '#1a1a22'; c.lineWidth = 9; for (let x = 20; x < W; x += 40) { c.beginPath(); c.moveTo(x, 180); c.lineTo(x, H); c.stroke(); }
    c.lineWidth = 12; c.beginPath(); c.moveTo(0, 200); c.lineTo(W, 200); c.moveTo(0, 520); c.lineTo(W, 520); c.stroke();
    c.strokeStyle = '#8a8478'; c.lineWidth = 6; c.beginPath(); for (let i = 0; i < 6; i++) { ell(c, 236 + i * 14, 520, 9, 6); } c.stroke();
    c.save(); c.translate(276, 560); c.rotate(Math.sin(t * 2) * 0.05); c.lineWidth = 7; c.strokeStyle = '#9aa0aa'; c.beginPath(); c.arc(0, -10, 16, Math.PI, 0); c.stroke(); cel(c, () => rr(c, -24, -10, 48, 44, 6), '#c9a43a', '#9a7a20', [0, 2], 3); circ(c, 0, 10, 5); c.fillStyle = '#3a2a10'; c.fill(); c.restore();
  }
  rain(c, t, 140, 'rgba(190,205,255,0.35)', 11);
}
// close-ups
function clockClose(c, t, mins) { c.fillStyle = '#e6c49a'; c.fillRect(0, 0, W, H); glow(c, W / 2, 470, 360, '#ffcf7a', 0.3); drawClock(c, W / 2, 470, 190, mins); }
function fuseClose(c, t, push, o = {}) {
  c.fillStyle = '#d9b48a'; c.fillRect(0, 0, W, H); cel(c, () => rr(c, 70, 160, 400, 560, 16), '#8a9098', '#6a7078', [6, 0], 4);
  cel(c, () => circ(c, 270, 290, 80), '#e8ecef', '#c0c4ca', [0, 0], 3); txt(c, 'kWh', 270, 330, 22, '#222', { en: true }); c.strokeStyle = RED; c.lineWidth = 5; c.beginPath(); c.moveTo(270, 290); c.lineTo(320, 250); c.stroke();
  cel(c, () => rr(c, 120, 440, 300, 220, 10), '#5a6068', '#40454c', [0, 0], 3);
  cel(c, () => rr(c, 140, 470, 100, 160, 8), '#2a2c30', '#1a1c20', [0, 0], 2);   // the empty left socket (slot)
  const y = lerp(380, 470, ease.out(clamp(push)));
  cel(c, () => rr(c, 300, y, 100, 160, 10), '#f6f4ee', '#d6d2c8', [0, 3], 3);    // the kit-kat fuse
  c.strokeStyle = '#d88a3a'; c.lineWidth = 4; c.beginPath(); c.moveTo(316, y + 150); c.quadraticCurveTo(350, y + 120, 384, y + 150); c.stroke();   // its wire, unbroken
  glow(c, 350, y + 140, 30, '#ffd08a', 0.4 * (o.wireGlow || 0));
  if (o.hand) { const hx = 350, hy = y - 30; cel(c, () => rr(c, hx - 60, hy - 40, 120, 70, 30), '#b97a4f', '#8a5a36', [0, 3], 3); c.fillStyle = 'rgba(255,190,60,0.85)'; for (const dx of [-30, -6, 18]) { circ(c, hx + dx, hy + 22, 6); c.fill(); }
    cel(c, () => rr(c, hx - 50, hy - 300, 100, 270, 20), '#b97a4f', '#8a5a36', [0, 0], 3); }
  if (o.label > 0) htag(c, W / 2, 780, ['तार सही-सलामत!', 'फ़्यूज़ उड़ा ही नहीं था'], o.label, { kind: 'tape', size: 26 });
}
function neckClose(c, t, rise, lit, o = {}) {
  c.fillStyle = lit ? '#3a2410' : '#07080f'; c.fillRect(0, 0, W, H);
  if (lit) glow(c, W / 2, 400, 420, '#ffb860', 0.4);
  // Chacha's head, big, half lit
  c.save(); dude(c, 300, 1240, 6.0, CAST.chacha, { t, expr: o.expr || 'sure', glint: o.glint || 0 }); c.restore();
  if (!lit) { c.save(); c.fillStyle = lin(c, 0, 0, W, 0, [[0, 'rgba(4,5,12,0.15)'], [0.5, 'rgba(4,5,12,0.55)'], [1, 'rgba(4,5,12,0.92)']]); c.fillRect(0, 0, W, H); c.restore(); }
  // the drum's rim at the bottom, the ladle rising out of it with the necklace
  const y = lerp(980, 470, ease.out(clamp(rise)));
  c.strokeStyle = '#b8862e'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(250, y - 240); c.lineTo(250, y + 300); c.stroke();
  cel(c, () => { c.beginPath(); c.ellipse(250, y + 10, 52, 26, 0, 0, Math.PI); c.closePath(); }, '#d4a040', '#a8782a', [0, 0], 3);
  necklace(c, 250, y + 30, 2.1, t, 1);
  cel(c, () => rr(c, -20, 880, W + 40, 120, 20), '#aab4be', '#7a8490', [0, -4], 4); ell(c, W / 2, 884, W / 2 + 10, 26); c.fillStyle = '#d08a1a'; c.fill();
}
function photoView(c, t, x, y, w, h, o = {}) {   // photo #4: the Lalloo corner in the flash (smoke, empty stool)
  c.save(); rr(c, x, y, w, h, 6); c.clip(); c.translate(x + w / 2, y + h / 2); const z = w / 300; c.scale(z, z); c.translate(-170, -620);
  court(c, t * 0, { on: 0, smoke: 1, mins: 544, guests: false }); c.restore();
  c.save(); rr(c, x, y, w, h, 6); c.clip();
  c.fillStyle = 'rgba(10,14,30,0.42)'; c.fillRect(x, y, w, h);
  c.globalCompositeOperation = 'screen'; c.fillStyle = rad(c, x + w * 0.5, y + h * 0.45, 10, w * 0.8, [[0, 'rgba(230,240,255,0.42)'], [1, 'rgba(230,240,255,0)']]); c.fillRect(x, y, w, h); c.restore();
  c.save(); c.font = `900 ${Math.round(w / 18)}px ${EN}`; c.fillStyle = '#ffb02a'; c.textAlign = 'right'; c.fillText('21:04', x + w - 12, y + h - 14); c.restore();
  if (o.circles > 0) { const k = clamp(o.circles), sx = x + w / 2 + (170 - 170) * w / 300, P = (wx, wy) => [x + w / 2 + (wx - 170) * w / 300, y + h / 2 + (wy - 620) * w / 300];
    c.lineWidth = 5; c.strokeStyle = '#ff2a2a'; const [ax, ay] = P(182, 600), [bx, by] = P(93, 700); c.beginPath(); c.ellipse(ax, ay, 60 * k, 70 * k, 0, 0, Math.PI * 2 * clamp(k * 1.2)); c.stroke();
    c.beginPath(); c.ellipse(bx, by, 46 * clamp(k * 1.5 - 0.5), 50 * clamp(k * 1.5 - 0.5), 0, 0, Math.PI * 2); c.stroke();
    htag(c, ax + 40, ay - 80, 'धुआँ', clamp(k * 2), { kind: 'red', size: 22 }); htag(c, bx - 4, by + 70, 'ख़ाली स्टूल!', clamp(k * 1.5 - 0.5), { kind: 'red', size: 22 }); void sx; }
}
function lcd(c, t, idx, o = {}) {   // the camera's back screen
  c.fillStyle = '#10121a'; c.fillRect(0, 0, W, H);
  cel(c, () => rr(c, 30, 220, 480, 520, 30), '#26262c', '#141418', [0, 4], 4);
  const x = 60, y = 260, w = 420, h = 420;
  if (idx < 4) { c.save(); rr(c, x, y, w, h, 6); c.clip(); c.fillStyle = '#1a1a28'; c.fillRect(x, y, w, h);   // stage photos
    c.translate(x + w / 2, y + h / 2); const z = w / 360; c.scale(z, z); c.translate(-560 + (idx - 2) * 30, -600);
    court(c, 0, { on: 0, mins: 541 + idx, guests: idx === 3 }); people(c, [AT.pinky({ t: 0, expr: idx === 2 ? 'smile' : 'shock' }), AT.bhaiya({ expr: 'shock' })]);
    c.restore(); c.save(); rr(c, x, y, w, h, 6); c.clip(); c.fillStyle = 'rgba(10,14,30,0.35)'; c.fillRect(x, y, w, h); c.globalCompositeOperation = 'screen'; c.fillStyle = rad(c, x + w / 2, y + h / 2, 10, w * 0.7, [[0, 'rgba(230,240,255,0.45)'], [1, 'rgba(230,240,255,0)']]); c.fillRect(x, y, w, h); c.restore();
    c.save(); c.font = `900 22px ${EN}`; c.fillStyle = '#ffb02a'; c.textAlign = 'right'; c.fillText(`21:0${idx}`, x + w - 12, y + h - 14); c.restore();
  } else photoView(c, t, x, y, w, h, o);
  c.font = `900 22px ${EN}`; c.fillStyle = '#ffffff'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(`${idx}/6`, 64, 712);
  c.fillStyle = RED; circ(c, 470, 712, 7); c.fill();
}
function laddu(c, t, k) {
  c.fillStyle = '#2a1c18'; c.fillRect(0, 0, W, H); glow(c, W / 2, 500, 330, '#ffb860', 0.35);
  cel(c, () => { c.beginPath(); c.ellipse(270, 600, 190, 120, 0, 0, Math.PI * 2); }, '#c98c62', '#a06a40', [0, 4], 4);
  for (const [dx, a] of [[-150, -0.4], [-80, -0.1], [0, 0], [80, 0.1]]) cel(c, () => capsule2(c, 270 + dx, 520, 270 + dx * 1.15, 380, 26), '#c98c62', '#a06a40', [0, 0], 4);
  const cr = ease.out(clamp(k));
  if (cr < 0.6) cel(c, () => circ(c, 270, 560 + cr * 20, 64 * (1 - cr * 0.4)), '#f5a623', '#d4861a', [-3, 3], 3);
  c.fillStyle = '#f5a623'; for (let i = 0; i < 70 * cr; i++) { const r = rng(i * 3 + 1), a = r() * 6.28, d = r() * 130 * cr; circ(c, 270 + Math.cos(a) * d, 580 + Math.sin(a) * d * 0.5, 2 + r() * 4); c.fill(); }
  if (k > 0.7) htag(c, W / 2, 260, ['सूखा, भुरभुरा', 'चिपकता नहीं!'], seg(k, 0.7, 1), { kind: 'tape', size: 28 });
}
function capsule2(c, x0, y0, x1, y1, r) { const a = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2; c.beginPath(); c.arc(x0, y0, r, a, a + Math.PI); c.arc(x1, y1, r, a + Math.PI, a); c.closePath(); }
function burnt(c, t, k) {
  c.fillStyle = '#2a1810'; c.fillRect(0, 0, W, H); glow(c, W / 2, 560, 320, '#ff8a3a', 0.3);
  cel(c, () => { c.beginPath(); c.ellipse(270, 620, 230, 60, 0, 0, Math.PI * 2); }, '#5a5a62', '#3a3a42', [0, 3], 3);
  for (let i = 0; i < 14; i++) { const r = rng(i * 7 + 2), x = 110 + r() * 320, y = 590 + r() * 50; c.strokeStyle = '#140a04'; c.lineWidth = 9; c.beginPath(); for (let a = 0; a < 10; a += 0.4) { const rr0 = 1 + a * 2.2; c.lineTo(x + Math.cos(a) * rr0, y + Math.sin(a) * rr0 * 0.5); } c.stroke(); }
  for (let i = 0; i < 5; i++) { const ph = ((t * 0.3 + i / 5) % 1); c.fillStyle = `rgba(120,120,130,${0.35 * (1 - ph)})`; circ(c, 200 + i * 40 + Math.sin(ph * 5 + i) * 20, 560 - ph * 300, 24 + ph * 40); c.fill(); }
  // the cloth lifting off
  const u = ease.inOut(clamp(k)); c.save(); c.translate(lerp(270, 640, u), lerp(610, 260, u)); c.rotate(u * 0.8);
  cel(c, () => rr(c, -240, -70, 480, 140, 16), '#d84a3a', '#a8322a', [0, 3], 3); c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 3; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 60, -70); c.lineTo(i * 60, 70); c.stroke(); } c.restore();
  if (k > 0.6) htag(c, W / 2, 800, 'जली हुई जलेबियाँ!', seg(k, 0.6, 0.9), { kind: 'red', size: 30 });
}
function kitchen(c, t) {
  c.fillStyle = '#1a1410'; c.fillRect(0, 0, W, H); glow(c, 160, 260, 220, '#8aa0d0', 0.25);
  cel(c, () => rr(c, 80, 180, 140, 170, 6), '#2a3050', '#1a2038', [0, 0], 3); c.fillStyle = '#4a5a8a'; c.fillRect(90, 190, 120, 150);
  cel(c, () => rr(c, 0, 640, W, 60, 4), '#5a4030', '#3a2818', [0, 2], 3);
  cel(c, () => { c.beginPath(); c.ellipse(390, 630, 70, 20, 0, 0, Math.PI * 2); }, '#c0c4cc', '#9098a2', [0, 2], 3); for (let i = 0; i < 6; i++) cel(c, () => circ(c, 350 + (i % 3) * 30, 618 - Math.floor(i / 3) * 18, 13), '#f5a623', '#d4861a', [0, 1], 2);
  dude(c, 220, 900, 2.1, CAST.bunty, { t, expr: 'eat', pose: 'hold', item: 'laddu' });
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(200,150,90,0.55)'; c.fillRect(0, 0, W, H); c.restore();
  htag(c, W / 2, 150, 'फ़्लैशबैक', 1, { kind: 'white', size: 24 });
}
function skySplit(c, t, k) {
  c.fillStyle = lin(c, 0, 0, 0, H / 2, [[0, '#1a0c48'], [1, '#4a2a8a']]); c.fillRect(0, 0, W, H / 2);
  for (let i = 0; i < 60; i++) { const r = rng(i * 7 + 1); c.globalAlpha = 0.5 + 0.5 * Math.abs(Math.sin(t * 2 + i)); c.fillStyle = '#fff'; circ(c, r() * W, r() * (H / 2 - 20), 1 + r() * 1.6); c.fill(); } c.globalAlpha = 1;
  glow(c, 420, 140, 80, '#fff6c8', 0.6); circ(c, 420, 140, 26); c.fillStyle = '#fff6d0'; c.fill();
  c.fillStyle = lin(c, 0, H / 2, 0, H, [[0, '#2a3048'], [1, '#3a4058']]); c.fillRect(0, H / 2, W, H / 2);
  for (let i = 0; i < 9; i++) { const r = rng(i * 13 + 4), x = r() * W, y = H / 2 + 60 + r() * 200, s = 1 + r(); c.fillStyle = 'rgba(120,126,150,0.95)'; for (const [dx, dy, rr0] of [[-30, 6, 22], [0, -6, 30], [32, 6, 22]]) { circ(c, x + dx * s, y + dy * s, rr0 * s); c.fill(); } }
  c.save(); c.beginPath(); c.rect(0, H / 2, W, H / 2); c.clip(); rain(c, t, 80, 'rgba(190,205,255,0.4)', 5); c.restore();
  c.fillStyle = '#fff'; c.fillRect(0, H / 2 - 3, W, 6);
  htag(c, 140, 70 + 40, 'बंटी की कहानी', 1, { kind: 'white', size: 22 }); htag(c, 140, H / 2 + 50, 'असली रात', 1, { kind: 'paper', size: 22 });
  stamp(c, W / 2, H / 2 - 120, 'झूठ!', k, { size: 64 });
}
function shoesStairs(c, t, k) {
  c.fillStyle = '#4a3420'; c.fillRect(0, 0, W, H / 2); c.save(); c.beginPath(); c.rect(0, 0, W, H / 2); c.clip(); dude(c, 270, 440, 6.5, CAST.pappu, { t }); c.restore();
  c.fillStyle = '#f4f2ee'; c.fillRect(0, H / 2, W, H / 2); for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(150,145,135,0.4)'; c.fillRect(0, H / 2 + 30 + i * 80, W, 5); }
  c.fillStyle = '#fff'; c.fillRect(0, H / 2 - 3, W, 6);
  htag(c, 150, 70 + 40, 'पप्पू के जूते', 1, { kind: 'paper', size: 22 }); htag(c, 160, H / 2 + 50, 'ऊपर की सीढ़ियाँ', 1, { kind: 'white', size: 22 });
  stamp(c, W / 2, H * 0.75, 'एक निशान नहीं', k, { size: 36, col: GRN });
}
function drumDip(c, t, k) {
  c.fillStyle = '#2a1810'; c.fillRect(0, 0, W, H); glow(c, W / 2, 420, 300, '#ffb860', 0.35);
  cel(c, () => rr(c, 60, 520, 420, 480, 30), '#aab4be', '#7a8490', [-6, 0], 4); ell(c, 270, 524, 210, 46); c.fillStyle = '#d08a1a'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#5a646e'; c.stroke();
  c.fillStyle = 'rgba(255,220,140,0.4)'; ell(c, 220, 514, 80, 12); c.fill();
  const d = ease.inOut(clamp(k)), y = lerp(100, 400, d);
  dude(c, 400, y + 470, 3.2, CAST.chacha, { t, pose: 'hold', expr: 'sure' });
  c.strokeStyle = '#b8862e'; c.lineWidth = 9; c.beginPath(); c.moveTo(330, y + 130); c.lineTo(270, y + 300); c.stroke();
  for (let i = 0; i < 6; i++) { const ph = (t * 1.3 + i / 6) % 1; c.strokeStyle = `rgba(255,220,140,${0.5 * (1 - ph) * d})`; c.lineWidth = 2; c.beginPath(); c.ellipse(270, 520, 30 + ph * 140, 6 + ph * 26, 0, 0, Math.PI * 2); c.stroke(); }
}
function teaser(c, t, k) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0a0e22'], [1, '#2a2418']]); c.fillRect(0, 0, W, H); glow(c, 120, 300, 200, '#ffd27a', 0.3);
  c.fillStyle = '#3a3428'; c.fillRect(0, 640, W, H - 640); c.strokeStyle = 'rgba(255,255,255,0.25)'; c.setLineDash([14, 10]); c.lineWidth = 4; c.strokeRect(110, 560, 320, 170); c.setLineDash([]);
  c.fillStyle = 'rgba(0,0,0,0.35)'; ell(c, 270, 650, 150, 40); c.fill();   // the oil stain where the khatara stood
  glow(c, 300, 690, 60, GOLD, 0.6 + 0.3 * Math.sin(t * 4)); item(c, 'keys', 300, 700, t, 2.2);
  htag(c, W / 2, 220, ['अगला केस:', 'चाचा की खटारा चोरी!'], k, { kind: 'tape', size: 30, cols: [NAV, RED] });
  htag(c, W / 2, 360, 'और चोर, चाबी छोड़ गया…', seg(k, 0.4, 1), { kind: 'white', size: 24 });
}
function titleCard(c, t, k, o = {}) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0b1230'], [1, '#1c0c1a']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 12; i++) { c.save(); c.globalAlpha = 0.05; c.translate(W / 2, 430); c.rotate(t * 0.1 + i * Math.PI / 6); c.fillStyle = GOLD; c.beginPath(); c.moveTo(0, 0); c.lineTo(-30, -600); c.lineTo(30, -600); c.fill(); c.restore(); }
  logo(c, W / 2, 300, 1.3, k);
  txt(c, 'चाचा जासूस', W / 2, 450, 70 * ease.back(clamp(seg(k, 0.2, 0.7))), GOLD, { ol: NAV });
  if (k > 0.4) { txt(c, 'केस #1', W / 2, 525, 30, '#fff'); htag(c, W / 2, 610, o.sub || 'बत्ती गुल, हार ग़ायब', seg(k, 0.5, 0.9), { kind: 'red', size: 32 }); }
  txt(c, 'UNFILTERED RIDDLES', W / 2, 720, 18, 'rgba(255,255,255,0.7)', { en: true });
}
function lineupBg(c, t, o = {}) {   // the four suspects under a bulb in the courtyard (the world behind, dimmed)
  inWorld(c, { x: 560, y: 560, z: 1.05 }, () => court(c, t, { on: 1, guests: false, mins: 555 }));
  dim(c, 0.45); glow(c, W / 2, 330, 300, '#fff0b0', 0.3);
  c.strokeStyle = '#222'; c.lineWidth = 2; c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, 300); c.stroke(); cel(c, () => circ(c, W / 2, 312, 14), '#fff6c8', '#e8d890', [0, 0], 2); glow(c, W / 2, 312, 120, '#fff6c8', 0.6);
  rain(c, t, 60, 'rgba(190,205,255,0.25)', 9);
}
const LINE_X = { bunty: 92, pappu: 206, dinky: 326, lalloo: 448 };
function lineup(c, t, L, o = {}) {
  lineupBg(c, t, o);
  const hi = o.hi, ids = { bunty: 's23', pappu: 's24', dinky: 's25', lalloo: 's26' };
  const list = Object.entries(LINE_X).map(([w, x]) => {
    const isHi = hi === w, dimmed = hi && !isHi;
    const P = { who: w, x, y: 840 + (isHi ? 20 : 0), s: isHi ? 1.55 : 1.3, o: { t, seed: x, expr: o.expr?.[w] || (isHi ? 'neutral' : 'neutral'), talk: L ? say(t, L, ids[w]) : 0, pose: o.pose?.[w] || (w === 'lalloo' ? 'heart' : w === 'dinky' ? 'hold' : 'stand'), item: o.item?.[w] || (w === 'dinky' ? 'camera' : w === 'pappu' ? 'keys' : null), look: o.look?.[w] } };
    return { ...P, dim: dimmed };
  });
  list.sort((a, b) => a.y - b.y).forEach(p => { c.save(); if (p.dim) c.filter = 'brightness(45%) saturate(60%)'; if (o.back) { c.translate(W / 2, 700); c.scale(0.72, 0.72); c.translate(-W / 2, -840); } dude(c, p.x, p.y, p.s, CAST[p.who], p.o); c.restore(); });
}
// a speech card over the lineup
function sayCard(c, x, y, s, k) { if (k <= 0) return; htag(c, clamp(x, 140, 400), y, s, k, { kind: 'white', size: 22 }); }

// ================================================================ the shot machinery
// scenes: [[start, fn], ...] where start = a line id, 'id@0.4' (a fraction of that line) or a number (seconds)
function shotDraw(lines, scenes, o = {}) {
  const K = {}; lines.forEach((l, i) => { K[l.id] = i; });
  const hard = new Set(o.hard || []);
  return function draw(c, t, Sh) {
    const L = { a: id => Sh.line(K[id]).a, b: id => Sh.line(K[id]).b, words: id => Sh.line(K[id]).words || [], dur: Sh.dur };
    const st = k => { if (typeof k === 'number') return k; const [id, f] = k.split('@'); return f ? L.a(id) + (L.b(id) - L.a(id)) * +f : L.a(id) - 0.1; };
    const starts = scenes.map(([k], i) => (i === 0 ? -1 : st(k)));
    let i = 0; while (i + 1 < scenes.length && t >= starts[i + 1]) i++;
    const fade = i > 0 && !hard.has(scenes[i][0]) ? clamp((t - starts[i]) / 0.3) : 1;
    if (fade < 1) { c.save(); scenes[i - 1][1](c, t, L); c.restore(); }
    c.save(); c.globalAlpha = fade; scenes[i][1](c, t, L); c.restore();
    if (o.chapter) chapterCard(c, t, 0.05, o.chapter[0], o.chapter[1]);
    if (o.over) o.over(c, t, L);
  };
}
const K = lines => { const k = {}; lines.forEach((l, i) => { k[l.id] = i; }); return k; };
const at = (lines, id, f) => s => { const l = s.lines[K(lines)[id]]; return f == null ? l.a : l.a + (l.b - l.a) * f; };

// ================================================================ the shots
// ---- cold open
const O = LINES.open;
const openDraw = shotDraw(O, [
  [0, (c, t, L) => { const { A, F } = LS(L), off = F('c1', 0.42), on = 1 - seg(t, off, off + 0.08), cm = breath(mixCam(CAMS.WIDE, CAMS.CENTER, E2(t, 0, B_(L, 'c1'))), t);
    const fl = on < 1 ? flashP(t) : 0;
    inWorld(c, cm, () => { court(c, t, { on, mins: 540, smoke: on < 1 ? 0.6 : 0 }); people(c, [AT.pinky({ t }), AT.dinky({ t, pose: 'hold', item: 'camera' }), AT.lalloo({ t, item: 'ladle', pose: 'hold', expr: 'grin' }), AT.bunty({ t, expr: 'eat' }), AT.bhaiya({ t, expr: 'smile' })]); });
    courtFx(c, t, cm, { on, flash: fl });
    if (on < 1) htag(c, W / 2, 200, 'बत्ती गुल!', seg(t, off + 0.1, off + 0.4), { kind: 'red', size: 34 });
    void A; }],
  ['c2', (c, t, L) => { const { A } = LS(L); neckClose(c, t, seg(t, A('c2') - 0.1, A('c2') + 1.6), false, { glint: seg(t, A('c2') + 1.4, A('c2') + 1.7) * (1 - seg(t, A('c2') + 1.9, A('c2') + 2.2)) }); }],
  ['c3', (c, t, L) => { const { A, B } = LS(L); const rw = 1 - seg(t, A('c3') + 1.0, A('c3') + 1.3), cm = breath(mixCam(CAMS.WIDE, CAMS.HIGH, E2(t, A('c3') + 1.2, B('c3'))), t);
    inWorld(c, cm, () => { court(c, t - rw * (t - A('c3')) * 4, { on: 1, mins: 540 - rw * 10 }); people(c, [AT.pinky({ t }), AT.dinky({ t, pose: 'hold', item: 'camera' }), AT.lalloo({ t, item: 'ladle', pose: 'hold' }), AT.bunty({ t }), AT.chacha({ t, pose: 'finger', expr: 'smug' })]); });
    courtFx(c, t, cm, {}); if (rw > 0) { vhs(c, t, rw * 0.8, { label: false }); htag(c, W / 2, 200, '◀◀ REWIND', rw, { kind: 'white', size: 30, en: true }); }
    htag(c, W / 2, 200, 'चाचा से पहले पकड़ो!', KK(t, A('c3') + 1.4, B('c3') + 0.2), { kind: 'tape', size: 30 }); }],
  ['c4', (c, t, L) => { const { A } = LS(L); titleCard(c, t, seg(t, A('c4') - 0.1, A('c4') + 1.2)); }],
], { hard: ['c2', 'c4'] });
function B_(L, id) { return L.b(id); }

// ---- chapter 1
const C1 = LINES.ch1;
const CH1 = (c, t, L) => LS(L);
const ch1Draw = shotDraw(C1, [
  [0, (c, t, L) => { const { A, B } = CH1(c, t, L), cm = breath(mixCam(CAMS.CLOCK, CAMS.WIDE, E2(t, 0.2, B('s1b'))), t);
    inWorld(c, cm, () => { court(c, t, { mins: 530 }); people(c, [AT.pinky({ t }), AT.dinky({ t, pose: 'hold', item: 'camera' }), AT.lalloo({ t, item: 'ladle', pose: 'hold' }), AT.bunty({ t }), AT.bhaiya({ t, expr: 'smile' }), AT.chacha({ t, expr: 'smile' })]); });
    courtFx(c, t, cm, {}); htag(c, W / 2, 300, 'पिंकी की शादी', KK(t, A('s1a') + 0.6, A('s1b')), { kind: 'tape', size: 30 });
    htag(c, W / 2, 300, 'बूँदाबाँदी… बादल', KK(t, A('s1b') + 0.4, B('s1b') + 0.4), { kind: 'white', size: 26 }); }],
  ['s2', (c, t, L) => { const { A, B } = CH1(c, t, L); room(c, t, { lid: seg(t, A('s2') + 0.6, A('s2') + 1.6), haar: true }); htag(c, W / 2, 230, 'खानदानी रानी हार', KK(t, A('s2') + 1.4, B('s2') + 0.3), { kind: 'tape', size: 30 }); }],
  ['s3a', (c, t, L) => { const { A, B } = CH1(c, t, L), z = lerp(1, 2.2, E2(t, A('s3a'), A('s3a') + 1.2)); c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-440, -470); room(c, t, { keyK: seg(t, A('s3a') + 1, A('s3a') + 1.4) }); c.restore();
    htag(c, W / 2, 260, 'चाबी: कील पर', KK(t, A('s3a') + 0.8, B('s3b') + 0.2), { kind: 'tape', size: 30 }); htag(c, W / 2, 760, 'सब जानते हैं', KK(t, A('s3b'), B('s3b') + 0.2), { kind: 'white', size: 26 }); }],
  ['s4', (c, t, L) => { const { A } = CH1(c, t, L); c.fillStyle = '#0e1430'; c.fillRect(0, 0, W, H); glow(c, W / 2, 480, 360, '#3a4a8a', 0.5);
    txt(c, '4 संदिग्ध', W / 2, 190, 44, GOLD, { ol: NAV });
    ['bunty', 'pappu', 'dinky', 'lalloo'].forEach((w, i) => suspectCard(c, 150 + (i % 2) * 240, 380 + Math.floor(i / 2) * 230, w, 'ABCD'[i], seg(t, A('s4') + 0.3 + i * 0.25, A('s4') + 0.7 + i * 0.25), { t, w: 170, h: 200, st: '?' })); }],
  ['s5a', (c, t, L) => { const { A, B } = CH1(c, t, L), cm = breath(CAMS.KITCHEN, t);
    inWorld(c, cm, () => { court(c, t, { mins: 535 }); people(c, [AT.bunty({ t, pose: t > A('s5b') ? 'hold' : 'stand', item: t > A('s5b') ? 'laddu' : null, expr: t > A('s5b') + 0.6 ? 'eat' : 'sly' })]); }); courtFx(c, t, cm, {});
    suspectCard(c, 100, 760, 'bunty', 'A', seg(t, A('s5a') - 0.1, A('s5a') + 0.3), { t, expr: 'sly' }); htag(c, W / 2, 230, 'मशहूर लड्डू चोर', KK(t, A('s5b'), B('s5b') + 0.3), { kind: 'red', size: 28 }); }],
  ['s6a', (c, t, L) => { const { A, B } = CH1(c, t, L); gate(c, t, { pappu: true });
    suspectCard(c, 100, 300, 'pappu', 'B', seg(t, A('s6a') - 0.1, A('s6a') + 0.3), { t }); htag(c, 360, 230, 'कीचड़!', KK(t, A('s6b') + 0.5, B('s6b') + 0.3), { kind: 'white', size: 28 }); }],
  ['s7', (c, t, L) => { const { A, B } = CH1(c, t, L), cm = breath(CAMS.STAGE, t), fl = (t - A('s7')) % 1.6 < 0.12 ? 1 : 0;
    inWorld(c, cm, () => { court(c, t, { mins: 537 }); people(c, [AT.pinky({ t }), AT.dinky({ t, pose: 'hold', item: 'camera', expr: 'grin' })]); }); courtFx(c, t, cm, {}); if (fl) dim(c, 0.4, '255,255,255');
    suspectCard(c, 100, 760, 'dinky', 'C', seg(t, A('s7') - 0.1, A('s7') + 0.3), { t }); void B; }],
  ['s8', (c, t, L) => { const { A, B } = CH1(c, t, L), cm = breath(mixCam(CAMS.LEFT, CAMS.LALLOO, E2(t, A('s8'), A('s8') + 1.5)), t), offer = t > A('s9');
    inWorld(c, cm, () => { court(c, t, { mins: 539 }); people(c, [AT.lalloo({ t, pose: 'hold', item: offer ? 'jalebi' : 'ladle', expr: offer ? 'grin' : 'smile', talk: say(t, L, 's9') })]); }); courtFx(c, t, cm, {});
    suspectCard(c, 440, 300, 'lalloo', 'D', seg(t, A('s8') - 0.1, A('s8') + 0.3), { t }); void B; }],
  ['s10', (c, t, L) => { const { A } = CH1(c, t, L); clockClose(c, t, lerp(559.4, 600, E2(t, A('s10') + 0.2, A('s10') + 1.0))); if (t > A('s10') + 1.0) htag(c, W / 2, 800, 'रात 9:00', 1, { kind: 'red', size: 34 }); }],
  ['s11', (c, t, L) => { const { A, B } = CH1(c, t, L), cm = breath(mixCam(CAMS.WIDE, CAMS.LEFT, E2(t, A('s12b'), B('s13'))), t), fl = flashP(t);
    inWorld(c, cm, () => { court(c, t, { on: 0, mins: 602, smoke: seg(t, A('s12a'), B('s12b')), }); people(c, [AT.pinky({ t, expr: 'shock' }), AT.dinky({ t, pose: 'hold', item: 'camera' }), AT.bhaiya({ t, expr: 'shock' })]); });
    courtFx(c, t, cm, { on: 0, flash: t > A('s12a') ? fl : 0, candle: seg(t, A('s13') + 0.4, A('s13') + 0.8) });
    htag(c, W / 2, 200, 'अंधेरा', KK(t, A('s11'), A('s12a')), { kind: 'white', size: 32 }); htag(c, W / 2, 200, 'जलने की बू…?', KK(t, A('s12b') + 0.6, A('s13')), { kind: 'white', size: 28 }); }],
  ['s14', (c, t, L) => { const { A, B } = CH1(c, t, L), mid = A('s14') + 0.9;
    if (t < mid) { clockClose(c, t, 610); return; }
    const cm = breath(CAMS.WIDE, t); inWorld(c, cm, () => { court(c, t, { mins: 610 }); people(c, [AT.pinky({ t }), AT.dinky({ t, pose: 'hold', item: 'camera' }), AT.bhaiya({ t })]); }); courtFx(c, t, cm, {}); void B; }],
  ['s15', (c, t, L) => { const { A, B } = CH1(c, t, L); fuseClose(c, t, seg(t, A('s15'), A('s15') + 0.8), { hand: true });
    c.save(); dude(c, 430, 1010, 2.4, CAST.lalloo, { t, expr: 'grin', talk: say(t, L, 's15') }); c.restore(); void B; }],
  ['s16a', (c, t, L) => { const { A, B } = CH1(c, t, L), up = E2(t, A('s16b'), A('s16b') + 0.6), cm = breath(mixCam(CAMS.LEFT, CAMS.DOOR, up), t);
    inWorld(c, cm, () => { court(c, t, { mins: 611, clap: 1 - up, door: up }); people(c, [AT.lalloo({ t, pose: 'cheer', expr: 'happy', sit: false }), AT.bunty({ t, pose: 'cheer', expr: 'happy' })]); }); courtFx(c, t, cm, {}); void B; }],
  ['s17', (c, t, L) => { const cm = breath(CAMS.DOOR, t); inWorld(c, cm, () => { court(c, t, { mins: 611, door: 1 }); people(c, [AT.bhabhi({ t, pose: 'face', expr: 'scream', talk: 0 })]); }); courtFx(c, t, cm, {}); htag(c, W / 2, 230, 'हार!', KK(t, L.a('s17'), L.b('s17') + 0.3), { kind: 'red', size: 40 }); }],
  ['s18a', (c, t, L) => { const { A, B } = CH1(c, t, L), z = lerp(1, 1.5, E2(t, A('s18b'), B('s18b'))); c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2 - (z - 1) * 120); room(c, t, { lid: 1, haar: false, keyK: KK(t, A('s18a') + 1, A('s18b')) }); c.restore();
    stamp(c, W / 2, 330, 'ग़ायब!', seg(t, A('s18b') + 0.4, A('s18b') + 0.7), { size: 60 }); }],
], { chapter: [1, 'शादी वाला घर'], hard: ['s10', 's11', 's14', 's15', 's17'] });

// ---- chapter 2
const C2 = LINES.ch2;
const ch2Draw = shotDraw(C2, [
  [0, (c, t, L) => { const { A } = LS(L), cm = breath(mixCam(CAMS.WIDE, CAMS.CHACHA, E2(t, 0, A('s19') + 0.6)), t);
    inWorld(c, cm, () => { court(c, t, { mins: 612 }); people(c, [AT.chacha({ t, pose: 'finger', expr: 'angry', talk: say(t, L, 's19'), glint: seg(t, A('s19') + 0.5, A('s19') + 0.8) })]); }); courtFx(c, t, cm, {}); }],
  ['s20a', (c, t, L) => { const { A, B } = LS(L); gate(c, t, { closed: true }); htag(c, W / 2, 220, 'ताला बंद', KK(t, A('s20a') + 0.6, A('s20b')), { kind: 'white', size: 30 }); htag(c, W / 2, 220, ['हार अभी भी', 'इसी घर में!'], KK(t, A('s20b') + 0.3, B('s20b') + 0.4), { kind: 'tape', size: 30 }); }],
  ['s21', (c, t, L) => { const { A } = LS(L); lineup(c, t, L, { back: true }); c.save(); dude(c, 400, 1080, 2.5, CAST.chacha, { t, pose: 'fold', expr: 'sure', talk: say(t, L, 's22') }); c.restore();
    htag(c, W / 2, 200, 'उन 10 मिनट में, कहाँ थे?', KK(t, A('s22'), L.b('s22') + 0.5), { kind: 'tape', size: 28 }); }],
  ['s23', (c, t, L) => { const { A, B } = LS(L); const hi = t < A('s24') - 0.1 ? 'bunty' : t < A('s25') - 0.1 ? 'pappu' : t < A('s26') - 0.1 ? 'dinky' : 'lalloo';
    lineup(c, t, L, { hi, pose: { bunty: 'finger' } });
    const card = { bunty: ['छत पे था,', 'तारे देख रहा था'], pappu: ['टैक्सी में था,', 'बारिश से बचने'], dinky: ['स्टेज पर था,', 'फ़्लैश से फ़ोटो'], lalloo: ['कढ़ाई से', 'एक सेकंड नहीं हटा'] }[hi];
    const id = { bunty: 's23', pappu: 's24', dinky: 's25', lalloo: 's26' }[hi]; sayCard(c, LINE_X[hi], 560, card, KK(t, A(id), B(id) + 0.25)); }],
  ['s27a', (c, t, L) => { const { A } = LS(L); c.fillStyle = '#0e1430'; c.fillRect(0, 0, W, H); glow(c, W / 2, 480, 360, '#3a4a8a', 0.5);
    ['bunty', 'pappu', 'dinky', 'lalloo'].forEach((w, i) => suspectCard(c, 150 + (i % 2) * 240, 330 + Math.floor(i / 2) * 230, w, 'ABCD'[i], 1, { t, w: 170, h: 200, st: '?', stk: seg(t, A('s27b') + 0.2 + i * 0.18, A('s27b') + 0.4 + i * 0.18) }));
    htag(c, W / 2, 800, 'कम से कम एक झूठा!', KK(t, A('s27b'), L.dur), { kind: 'red', size: 32 }); }],
], { chapter: [2, 'चाचा का सवाल'], hard: ['s20a', 's21', 's27a'] });

// ---- chapter 3
const C3 = LINES.ch3;
function alibiBoard(c, t, k, o = {}) {
  c.fillStyle = '#0e1430'; c.fillRect(0, 0, W, H); glow(c, W / 2, 480, 360, '#3a4a8a', 0.4);
  const al = { bunty: 'छत पे, तारे देख रहा था', pappu: 'टैक्सी में, बारिश से बचने', dinky: 'स्टेज पर, फ़ोटो खींच रहा था', lalloo: 'कढ़ाई से एक सेकंड नहीं हटा' };
  ['bunty', 'pappu', 'dinky', 'lalloo'].forEach((w, i) => { const y = 270 + i * 150, kk = seg(k, i * 0.12, i * 0.12 + 0.4);
    suspectCard(c, 90, y, w, 'ABCD'[i], kk, { t, w: 110, h: 132, st: o.st?.[w], stk: o.stk }); htag(c, 330, y, al[w], kk, { kind: o.st?.[w] === 'WRONG' ? 'red' : 'white', size: 20 }); });
}
const ch3Draw = shotDraw(C3, [
  [0, (c, t, L) => { const { A } = LS(L); alibiBoard(c, t, seg(t, A('s28a'), A('s28b') + 0.5)); }],
  ['s29', (c, t, L) => { const { A, B } = LS(L); alibiBoard(c, t, 1); dim(c, 0.35); riddleBadge(c, t, A('t1'), 5, 'पहेली 1', seg(t, A('s29') - 0.1, A('s29') + 0.3) * (1 - seg(t, B('t1') - 0.1, B('t1') + 0.1)), 150); }],
  ['s30', (c, t, L) => { const { A } = LS(L); c.fillStyle = '#2a1430'; c.fillRect(0, 0, W, H); glow(c, W / 2, 500, 400, '#ff5a5a', 0.3);
    dude(c, W / 2, 1120, 3.4, CAST.chacha, { t, pose: 'finger', expr: 'smug', glint: seg(t, A('s30') + 0.1, A('s30') + 0.3), talk: say(t, L, 's30') }); htag(c, W / 2, 220, 'झोल है!', seg(t, A('s30'), A('s30') + 0.25), { kind: 'red', size: 52 }); }],
  ['s31a', (c, t, L) => { const { A } = LS(L); skySplit(c, t, seg(t, A('s31b') + 0.3, A('s31b') + 0.6)); }],
  ['s32', (c, t, L) => { const { A, B } = LS(L); lineup(c, t, L, { hi: 'bunty', expr: { bunty: t > A('s33') ? 'nervous' : 'worry', pappu: 'think', dinky: 'think', lalloo: 'smug' }, look: { pappu: [-0.8, 0], dinky: [-0.8, 0], lalloo: [-0.8, 0] } }); htag(c, W / 2, 200, 'बंटी पकड़ा गया!', KK(t, A('s32'), B('s32') + 0.3), { kind: 'red', size: 30 }); }],
  ['s33', (c, t) => kitchen(c, t)],
  ['s34a', (c, t, L) => { const { A, B } = LS(L); const pts = t > A('s34b');
    lineup(c, t, L, { hi: 'bunty', expr: { bunty: 'nervous', pappu: pts ? 'angry' : 'shock', dinky: pts ? 'angry' : 'shock', lalloo: pts ? 'grin' : 'shock' }, pose: pts ? { pappu: 'point', dinky: 'point', lalloo: 'point' } : {}, item: pts ? { dinky: null, pappu: null } : {} });
    const n = Math.min(6, Math.floor((t - A('s34a')) / 0.35)); for (let i = 0; i < n; i++) { const p = clamp((t - A('s34a') - i * 0.35) / 0.6), x = 92 + (i - 2.5) * 26, y = 700 + ease.out(p) * 120 - Math.sin(p * Math.PI) * 60; item(c, 'laddu', x, y, t, 1.6); }
    htag(c, W / 2, 200, `${n} लड्डू!`, KK(t, A('s34a') + 0.4, A('s34b')), { kind: 'tape', size: 32 }); stamp(c, W / 2, 230, 'चोर मिल गया?', seg(t, A('s34b') + 0.2, A('s34b') + 0.5), { size: 40 }); void B; }],
  ['s35a', (c, t, L) => { const { A, B } = LS(L); c.fillStyle = '#1c2440'; c.fillRect(0, 0, W, H); glow(c, W / 2, 400, 380, '#ffcf7a', 0.25);
    dude(c, W / 2, 1060, 3.0, CAST.chacha, { t, pose: 'hold', item: 'laddu', expr: 'smile' });
    htag(c, W / 2, 200, ['लड्डू चोरी ≠', 'हार चोरी'], KK(t, A('s35b') + 0.3, L.dur), { kind: 'tape', size: 32 }); void B; }],
], { chapter: [3, 'पहला झोल'], hard: ['s30', 's31a', 's33'] });

// ---- chapter 4
const C4 = LINES.ch4;
const ch4Draw = shotDraw(C4, [
  [0, (c, t, L) => { const { A, B } = LS(L), u = E2(t, A('s36a'), B('s36b')), cm = breath(mixCam({ x: 1000, y: 620, z: 1.6 }, { x: 960, y: 420, z: 1.9 }, u), t);
    inWorld(c, cm, () => { court(c, t, { mins: 615, guests: false }); dude(c, lerp(1040, 950, u), lerp(700, 405, u), 1.1, CAST.chacha, { t, pose: 'hold', item: 'torch', expr: 'sure' }); }); courtFx(c, t, cm, {});
    htag(c, W / 2, 220, 'एकदम साफ़ सीढ़ियाँ', KK(t, A('s36b') + 0.4, B('s36b') + 0.3), { kind: 'white', size: 28 }); }],
  ['s37', (c, t, L) => { const { A } = LS(L), u = E2(t, A('s37'), A('s37') + 1.6); room(c, t, { lid: 1, dark: 1, spot: [lerp(120, 270, u), lerp(860, 640, u), 90], ants: 0 }); }],
  ['s38', (c, t, L) => { const { A, B } = LS(L), z = lerp(1.2, 2.0, E2(t, A('s38'), B('s38'))); c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-280, -700); room(c, t, { lid: 1, dark: 1, spot: [280, 700, 170], ants: seg(t, A('s38'), A('s38') + 1.2) }); c.restore();
    htag(c, W / 2, 200, 'चींटियाँ!', KK(t, A('s38') + 0.4, B('s38') + 0.4), { kind: 'red', size: 34 }); }],
  ['s39', (c, t, L) => { room(c, t, { lid: 1, dark: 1, spot: [270, 520, 230], ants: 1 }); dude(c, 270, 1180, 3.6, CAST.chacha, { t, pose: 'hold', item: 'torch', expr: 'think', talk: say(t, L, 's39'), glint: 0.6 }); }],
  ['s40a', (c, t, L) => { const { A, B } = LS(L); lineup(c, t, L, { hi: 'bunty', pose: { bunty: 'hold' }, item: { bunty: 'laddu' }, expr: { bunty: 'shock' } });
    htag(c, W / 2, 200, 'मीठा!', KK(t, A('s40a') + 0.1, A('s40b')), { kind: 'tape', size: 36 }); htag(c, W / 2, 200, 'मीठे से भरी जेबें…', KK(t, A('s40b'), B('s40b') + 0.3), { kind: 'red', size: 30 }); }],
  ['s41', (c, t, L) => { const { A, B } = LS(L); lineup(c, t, L, { hi: 'bunty', expr: { bunty: 'nervous' } }); dim(c, 0.4);
    riddleBadge(c, t, A('t2'), 3, 'पहेली 2', seg(t, A('s41') - 0.1, A('s41') + 0.3) * (1 - seg(t, B('t2') - 0.1, B('t2') + 0.1)), 170);
    htag(c, W / 2, 330, ['बंटी चोर है?', 'हाँ  /  ना'], seg(t, A('s41'), A('s41') + 0.3) * (1 - seg(t, B('t2') - 0.1, B('t2') + 0.1)), { kind: 'white', size: 30 }); }],
  ['s42a', (c, t, L) => { const { A } = LS(L); laddu(c, t, seg(t, A('s42a') + 1.0, A('s42b') + 0.6)); }],
  ['s43', (c, t, L) => { const { A, B } = LS(L), late = t > A('s43') + (B('s43') - A('s43')) * 0.62;
    if (!late) { c.fillStyle = '#1c2440'; c.fillRect(0, 0, W, H); dude(c, W / 2, 1060, 3.0, CAST.chacha, { t, pose: 'wipe', expr: 'smug', talk: say(t, L, 's43') }); return; }
    const cm = breath(CAMS.LALLOO, t); inWorld(c, cm, () => { court(c, t, { mins: 620 }); people(c, [AT.lalloo({ t, pose: 'hold', item: 'ladle' })]); }); courtFx(c, t, cm, {}); const [sx, sy] = toS(cm, 253, 640); glow(c, sx, sy, 120, GOLD, 0.5); htag(c, W / 2, 230, 'चाशनी!', 1, { kind: 'tape', size: 40 }); }],
  ['s44a', (c, t, L) => { const { A } = LS(L); shoesStairs(c, t, seg(t, A('s44b') + 0.8, A('s44b') + 1.1)); }],
  ['s45a', (c, t, L) => { const { A } = LS(L); c.fillStyle = '#0e1430'; c.fillRect(0, 0, W, H); glow(c, W / 2, 480, 360, '#3a4a8a', 0.5);
    const mv = E2(t, A('s45b'), A('s45b') + 0.8);
    suspectCard(c, 150, 330, 'bunty', 'A', 1 - mv * 0.3, { t, w: 170, h: 200, st: 'CLEARED', stk: seg(t, A('s45a'), A('s45a') + 0.3), dim: mv > 0.5 });
    suspectCard(c, 390, 330, 'pappu', 'B', 1 - mv * 0.3, { t, w: 170, h: 200, st: 'CLEARED', stk: seg(t, A('s45a') + 0.3, A('s45a') + 0.6), dim: mv > 0.5 });
    suspectCard(c, lerp(150, 160, mv), lerp(560, 640, mv), 'dinky', 'C', 1, { t, w: 170, h: 200, scale: 1 + mv * 0.2, st: '?' });
    suspectCard(c, lerp(390, 380, mv), lerp(560, 640, mv), 'lalloo', 'D', 1, { t, w: 170, h: 200, scale: 1 + mv * 0.2, st: '?' });
    htag(c, W / 2, 850, 'बचे दो', KK(t, A('s45b'), L.dur), { kind: 'red', size: 32 }); }],
], { chapter: [4, 'चींटियों का सुराग़'], hard: ['s37', 's42a', 's44a', 's45a'] });

// ---- chapter 5
const C5 = LINES.ch5;
const ch5Draw = shotDraw(C5, [
  [0, (c, t, L) => { const { A } = LS(L), cm = breath({ x: 690, y: 660, z: 1.6 }, t);
    inWorld(c, cm, () => { court(c, t, { mins: 625 }); people(c, [{ who: 'dinky', x: 620, y: 780, s: 1.35, o: { t, pose: t > A('s47') + 0.6 ? 'hold2' : 'hold', item: 'camera', expr: 'nervous', talk: say(t, L, 's47') } }, { who: 'chacha', x: 790, y: 800, s: 1.4, o: { t, pose: 'point', flip: true, expr: 'sure', talk: say(t, L, 's46') } }]); }); courtFx(c, t, cm, {}); }],
  ['s48a', (c, t, L) => { const { A, B } = LS(L); const idx = t < A('s48b') + 0.2 ? 1 : t < A('s48b') + (B('s48b') - A('s48b')) * 0.3 ? 2 : t < A('s48b') + (B('s48b') - A('s48b')) * 0.55 ? 3 : 4; lcd(c, t, idx); }],
  ['s49', (c, t, L) => { const { A, B } = LS(L); lcd(c, t, 4); htag(c, W / 2, 170, 'फ़ोटो नंबर 4 · 9:04', KK(t, A('s49'), B('s49') + 0.4), { kind: 'tape', size: 28 }); }],
  ['s50a', (c, t, L) => { const { A, B } = LS(L), z = lerp(1, 1.25, E2(t, A('s50a'), B('t3'))); c.save(); c.translate(W / 2, 470); c.scale(z, z); c.translate(-W / 2, -470); lcd(c, t, 4); c.restore();
    htag(c, W / 2, 150, ['कुछ ऐसा जो', 'नहीं होना चाहिए…'], KK(t, A('s50b'), A('s50c')), { kind: 'white', size: 24 }); htag(c, W / 2, 150, ['और कोई जो', 'ग़ायब है…'], KK(t, A('s50c'), A('s51')), { kind: 'white', size: 24 });
    riddleBadge(c, t, A('t3'), 5, 'पहेली 3', seg(t, A('s51') - 0.1, A('s51') + 0.3) * (1 - seg(t, B('t3') - 0.1, B('t3') + 0.1)), 150); }],
], { chapter: [5, 'फ़ोटो नंबर चार'], hard: ['s48a'] });

// ---- chapter 6
const C6 = LINES.ch6;
const TILES = [['smoke', 'जलने की बू'], ['photo', 'फ़ोटो नं. 4'], ['ants', 'चींटियाँ'], ['fuse', 'फ़्यूज़']];
function tileIcon(c, kind, x, y, t) {
  if (kind === 'smoke') { for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(160,160,170,0.8)'; circ(c, x + Math.sin(t * 2 + i) * 6, y + 20 - i * 14, 10 + i * 4); c.fill(); } }
  if (kind === 'photo') { cel(c, () => rr(c, x - 30, y - 22, 60, 44, 4), '#26262c', '#141418', [0, 2], 2); c.fillStyle = '#5a6a8a'; c.fillRect(x - 24, y - 16, 48, 32); txt(c, '4', x, y, 22, GOLD, { en: true }); }
  if (kind === 'ants') { c.fillStyle = '#1a0c06'; for (let i = 0; i < 6; i++) { ell(c, x - 28 + i * 11, y + Math.sin(i + t * 3) * 3, 4, 2.6); c.fill(); } }
  if (kind === 'fuse') { cel(c, () => rr(c, x - 16, y - 26, 32, 52, 5), '#f6f4ee', '#d6d2c8', [0, 2], 2); c.strokeStyle = '#d88a3a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - 10, y + 18); c.quadraticCurveTo(x, y + 8, x + 10, y + 18); c.stroke(); }
}
const ch6Draw = shotDraw(C6, [
  [0, (c, t, L) => { const { A } = LS(L); c.fillStyle = '#141c38'; c.fillRect(0, 0, W, H); glow(c, W / 2, 500, 400, '#ffcf7a', 0.2);
    dude(c, W / 2, 1060, 3.0, CAST.chacha, { t, pose: 'fold', expr: 'smug', look: [0, 0] });
    TILES.forEach(([k, s], i) => { const kk = seg(t, A('s53') + i * 0.7, A('s53') + i * 0.7 + 0.3); if (kk <= 0) return; const x = 140 + (i % 2) * 260, y = 230 + Math.floor(i / 2) * 170;
      c.save(); c.translate(x, y); const sc = ease.back(clamp(kk)); c.scale(sc, sc); rr(c, -110, -70, 220, 140, 14); c.fillStyle = PAPER; c.fill(); c.lineWidth = 3; c.strokeStyle = GOLD; c.stroke(); tileIcon(c, k, 0, -14, t); txt(c, s, 0, 44, 22, NAV); c.restore(); }); }],
  ['s54a', (c, t, L) => { const { A, B } = LS(L); c.fillStyle = '#0e1430'; c.fillRect(0, 0, W, H); glow(c, W / 2, 480, 360, '#3a4a8a', 0.5);
    txt(c, 'चोर कौन?', W / 2, 170, 54, GOLD, { ol: NAV });
    const ws = L.words('s54b'), o = [1, 3, 5, 7].map((wi, j) => A('s54b') + (ws[wi - 1] ? ws[wi - 1].t : (B('s54b') - A('s54b')) * j * 0.25) - 0.05);
    ['bunty', 'pappu', 'dinky', 'lalloo'].forEach((w, i) => suspectCard(c, 150 + (i % 2) * 240, 370 + Math.floor(i / 2) * 240, w, 'ABCD'[i], seg(t, o[i] - 0.1, o[i] + 0.2), { t, w: 180, h: 210 })); }],
  ['s55a', (c, t, L) => { const { A, B } = LS(L); c.fillStyle = '#0e1430'; c.fillRect(0, 0, W, H);
    htag(c, W / 2, 210, ['बोनस सवाल:', 'हार अभी कहाँ है?'], seg(t, A('s55a'), A('s55a') + 0.3), { kind: 'tape', size: 32 });
    for (let i = 0; i < 4; i++) { const p = seg(t, A('s55b') + i * 0.18, A('s55b') + i * 0.18 + 0.3); if (p <= 0) continue; const [x, y] = [[130, 450], [380, 500], [150, 600], [400, 640]][i];
      c.save(); c.translate(x, y); c.scale(ease.back(p), ease.back(p)); rr(c, -90, -32, 180, 64, 16); c.fillStyle = '#fff'; c.fill(); for (let j = 0; j < 3; j++) { circ(c, -24 + j * 24, -Math.max(0, Math.sin(t * 8 - j)) * 4, 6); c.fillStyle = NAV; c.fill(); } c.restore(); }
    htag(c, W / 2, 790, 'कमेंट में लिखिए 👇', seg(t, A('s55b'), A('s55b') + 0.3), { kind: 'red', size: 30 }); void B; }],
  ['s56', (c, t, L) => { const { A, B } = LS(L); c.fillStyle = '#0e1430'; c.fillRect(0, 0, W, H); const step = (B('s56') - A('s56')) / 3, n = 3 - Math.min(2, Math.max(0, Math.floor((t - A('s56')) / step)));
    const ph = ((t - A('s56')) % step) / step; txt(c, String(n), W / 2, 480, 220 * (1.2 - 0.2 * ease.out(clamp(ph * 3))), GOLD, { en: true, ol: NAV }); txt(c, 'जवाब में…', W / 2, 250, 40, '#fff'); }],
], { chapter: [6, 'आपकी बारी'], hard: ['s54a', 's55a', 's56'] });

// ---- chapter 7
const C7 = LINES.ch7;
const ch7Draw = shotDraw(C7, [
  [0, (c, t, L) => { const { A } = LS(L), u = E2(t, A('s57'), A('s57') + 2.2), cm = breath(mixCam(CAMS.LEFT, CAMS.LALLOO, u), t);
    inWorld(c, cm, () => { court(c, t, { mins: 640 }); people(c, [AT.lalloo({ t, pose: t > A('s58') ? 'wipe' : 'hold', item: t > A('s58') ? null : 'ladle', expr: t > A('s58') ? 'nervous' : 'smile', sit: t < A('s58') }), { who: 'chacha', x: lerp(520, 250, u), y: 760, s: 1.3, o: { t, pose: t > A('s58') ? 'point' : 'stand', flip: true, expr: 'sure', talk: say(t, L, 's58') } }]); }); courtFx(c, t, cm, {}); }],
  ['s59a', (c, t, L) => { const { A } = LS(L); burnt(c, t, seg(t, A('s59a') + 0.6, A('s59a') + 1.8)); }],
  ['s60', (c, t, L) => { const { A, B } = LS(L); lcd(c, t, 4, { circles: seg(t, A('s60') + 0.8, B('s60')) }); }],
  ['s61a', (c, t, L) => { const { A, B } = LS(L), late = t > A('s61b') - 0.1;
    if (!late) { c.fillStyle = '#2a1810'; c.fillRect(0, 0, W, H); glow(c, W / 2, 500, 300, '#ffb860', 0.35); dude(c, W / 2, 1300, 4.6, CAST.lalloo, { t, pose: 'hold2', expr: 'nervous' }); htag(c, W / 2, 200, 'चिपचिपी उँगलियाँ', KK(t, A('s61a') + 0.5, A('s61b')), { kind: 'tape', size: 30 }); return; }
    c.save(); c.translate(W / 2, H / 2); c.scale(1.8, 1.8); c.translate(-280, -690); room(c, t, { lid: 1, dark: 1, spot: [280, 690, 170], ants: 1 }); c.restore(); htag(c, W / 2, 200, 'वही चिपचिपाहट!', KK(t, A('s61b') + 0.2, B('s61b') + 0.4), { kind: 'red', size: 30 }); }],
  ['s62a', (c, t, L) => { const { A } = LS(L); fuseClose(c, t, 1, { wireGlow: seg(t, A('s62b'), A('s62b') + 0.5), label: seg(t, A('s62b') + 0.4, A('s62b') + 0.8) }); }],
  ['s63', (c, t, L) => { const { A } = LS(L); c.fillStyle = '#2a1430'; c.fillRect(0, 0, W, H); glow(c, W / 2, 500, 400, '#ff5a5a', 0.3);
    dude(c, 160, 1000, 2.6, CAST.chacha, { t, pose: 'point', expr: 'angry', talk: say(t, L, 's63'), glint: 0.6 }); dude(c, 420, 980, 2.3, CAST.lalloo, { t, pose: 'face', expr: 'shock', flip: true });
    stamp(c, W / 2, 230, 'निकाला गया था!', seg(t, A('s63') + 1.0, A('s63') + 1.3), { size: 40 }); }],
  ['s64', (c, t, L) => { const cm = breath(mixCam(CAMS.CENTER, CAMS.LEFT, E2(t, L.a('s64'), L.b('s64'))), t);
    inWorld(c, cm, () => { court(c, t, { mins: 645 }); people(c, [AT.lalloo({ t, pose: 'face', expr: 'worry', sit: false }), AT.bunty({ t, expr: 'think', look: [-0.8, 0] }), AT.bhaiya({ t, expr: 'think', look: [-0.8, 0] }), AT.dinky({ t, pose: 'hold', item: 'camera', expr: 'think' })]); }); courtFx(c, t, cm, {}); }],
  ['s65', (c, t, L) => { const { A, B } = LS(L); drumDip(c, t, seg(t, A('s65') + 0.4, B('s65') - 0.2)); }],
  ['s66', (c, t, L) => { const { A } = LS(L); neckClose(c, t, seg(t, A('s66') - 0.5, A('s66') + 0.6), true, { expr: 'smug', glint: 0.7 }); htag(c, W / 2, 180, 'रानी हार!', seg(t, A('s66'), A('s66') + 0.3), { kind: 'tape', size: 44 }); }],
  ['s67', (c, t, L) => { const { A } = LS(L); c.fillStyle = '#1a1420'; c.fillRect(0, 0, W, H); glow(c, W / 2, 500, 320, '#8aa0d0', 0.25);
    dude(c, W / 2, 1000, 3.2, CAST.lalloo, { t, pose: t > A('s68') ? 'hold' : 'sit', item: t > A('s68') ? 'notes' : null, expr: 'sad', talk: say(t, L, 's67', 's68') });
    htag(c, W / 2, 200, 'मजबूर…', KK(t, A('s67') + 0.8, A('s68')), { kind: 'white', size: 30 }); htag(c, W / 2, 200, ['3 शादियों का', 'पैसा बाक़ी'], KK(t, A('s68') + 1.6, L.dur), { kind: 'white', size: 28 }); }],
], { chapter: [7, 'झोल खुलता है'], hard: ['s59a', 's60', 's62a', 's63', 's65', 's66'] });

// ---- chapter 8
const C8 = LINES.ch8;
const ch8Draw = shotDraw(C8, [
  [0, (c, t, L) => { const { A, B } = LS(L), cm = breath(CAMS.CENTER, t);
    inWorld(c, cm, () => { court(c, t, { mins: 660, rain: false }); people(c, [{ who: 'lalloo', x: 440, y: 790, s: 1.3, o: { t, pose: 'hold', item: t > A('s69b') + 0.8 ? 'notes' : null, expr: t > A('s69b') + 1 ? 'happy' : 'sad' } }, { who: 'bhaiya', x: 565, y: 790, s: 1.3, o: { t, pose: 'hold', item: 'notes', flip: true, expr: 'sad' } }, { who: 'chacha', x: 680, y: 830, s: 1.35, o: { t, pose: 'fold', expr: 'smile' } }]); }); courtFx(c, t, cm, { rain: false });
    htag(c, W / 2, 210, 'पुलिस नहीं', KK(t, A('s69a') + 0.3, A('s69b')), { kind: 'white', size: 30 }); htag(c, W / 2, 210, 'पूरा हिसाब', KK(t, A('s69b') + 1, B('s69b') + 0.3), { kind: 'tape', size: 30 }); }],
  ['s70', (c, t, L) => { const cm = breath(CAMS.STAGE, t); inWorld(c, cm, () => { court(c, t, { mins: 665, rain: false }); people(c, [AT.pinky({ t, necklace: true, expr: 'happy' }), { who: 'lalloo', x: 450, y: 780, s: 1.3, o: { t, pose: 'hold', item: 'jalebi', expr: 'happy' } }, { who: 'chacha', x: 660, y: 790, s: 1.35, o: { t, pose: 'cheer', expr: 'happy' } }]); }); courtFx(c, t, cm, { rain: false }); }],
  ['s71a', (c, t, L) => { const { A, B } = LS(L); c.fillStyle = '#0e1430'; c.fillRect(0, 0, W, H); glow(c, W / 2, 420, 360, GOLD, 0.25);
    suspectCard(c, W / 2, 380, 'lalloo', 'D', seg(t, A('s71a'), A('s71a') + 0.3), { t, w: 220, h: 260, st: 'CHOR', stk: seg(t, A('s71a') + 0.4, A('s71a') + 0.7), expr: 'sad' });
    htag(c, W / 2, 640, ['जवाब: डी) लल्लू', 'हार: चाशनी का ड्रम'], seg(t, A('s71a') + 0.5, A('s71a') + 0.8), { kind: 'green', size: 28 });
    htag(c, W / 2, 800, 'आपने किस सुराग़ से पकड़ा? 👇', KK(t, A('s71b'), L.dur), { kind: 'white', size: 24 }); void B; }],
  ['s72a', (c, t, L) => { const { A, B } = LS(L); teaser(c, t, seg(t, A('s72a') + 0.4, A('s72a') + 1.2)); followBtn(c, W / 2, 820, seg(t, A('s72b'), A('s72b') + 0.3), t); void B; }],
  ['s73', (c, t, L) => { const { A } = LS(L); titleCard(c, t, 1, { sub: 'हर कहानी में एक झोल' }); dude(c, 420, 1010, 2.2, CAST.chacha, { t, pose: 'finger', expr: t > L.b('s73') ? 'happy' : 'smug', talk: say(t, L, 's73') }); followBtn(c, 200, 800, seg(t, A('s73') + 1, A('s73') + 1.3), t); }],
], { chapter: [8, 'हिसाब'], hard: ['s71a', 's72a', 's73'] });

// ================================================================ the reel
const TAKE = { tighten: 0, align: 'dtw' };
const shot = (id, lines, draw, sfx, o = {}) => ({ id, vo: lines, oneTake: TAKE, draw, sfx, min: 0, lead: o.lead ?? 0.7, tail: o.tail ?? 0.5, gap: 0.2, tr: o.tr || 'black', trd: 0.6 });
const S0 = (lines, id, f) => at(lines, id, f);
const story = {
  slug: 'chacha-jasoos-1-haar', title: '', coverPlain: true, endCard: false, noFadeIn: false,
  handle: 'Unfiltered Riddles', trimVo: 0.08,
  bg: '#0b1222', vignette: 0.3, grain: 0.02, grade: null, subY: 878,
  cover: 2.0,
  voices: {
    nar: { speaker: 'aditya_hi_conversational', model: 'bulbul:v4-flash', pace: 1.2, temperature: 0.55 },
    chacha: { speaker: 'mani_hi_conversational', model: 'bulbul:v4-flash', pace: 1.0, temperature: 0.5 },
    lalloo: { speaker: 'ashutosh_hi_conversational', model: 'bulbul:v4-flash', pace: 1.05, temperature: 0.55 },
    bunty: { speaker: 'sunny_hi_reels', model: 'bulbul:v4-flash', pace: 1.1, temperature: 0.55 },
    pappu: { speaker: 'ratan_hi_latenight', model: 'bulbul:v4-flash', pace: 1.0, temperature: 0.5 },
    dinky: { speaker: 'vaibhav_hi_social', model: 'bulbul:v4-flash', pace: 1.1, temperature: 0.55 },
    bhabhi: { speaker: 'simran_hi_conversation', model: 'bulbul:v4-flash', pace: 1.05, temperature: 0.55 },
  },
  music: { root: 50, scale: 'minor', prog: [0, 5, 3, 4], chord: 4.8, level: 0.05, bells: true, pulse: true, warmth: 1100, duck: 0.4 },
  ambience: tl => { const s = id => tl.shots.find(x => x.id === id); const span = id => [s(id).start, s(id).start + s(id).dur];
    const out = [];
    for (const id of ['open', 'ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch7']) { const [a, b] = span(id); out.push({ type: 'rain', from: a, to: b, gain: 0.35 }); }
    for (const id of ['open', 'ch1']) { const [a, b] = span(id); out.push({ type: 'crowd', from: a, to: b, gain: 0.35 }); }
    const [a6, b6] = span('ch6'); out.push({ type: 'clock', from: a6, to: b6, gain: 0.3 });
    return out; },
  shots: [
    shot('open', O, openDraw, [[0.05, 'drone', { gain: 0.4 }], [S0(O, 'c1', 0.42), 'thud', { gain: 0.6 }], [S0(O, 'c2'), 'sparkle', { gain: 0.6 }], [S0(O, 'c3'), 'whoosh', { dur: 0.8, f: 2400, f2: 300, gain: 0.3 }], [S0(O, 'c3'), 'glitch', { gain: 0.4 }], [S0(O, 'c4'), 'gong', { gain: 0.5 }]], { lead: 0.3, tr: 'cut' }),
    shot('ch1', C1, ch1Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C1, 's2', 0.3), 'creak', { gain: 0.4 }], [S0(C1, 's2', 0.5), 'sparkle', { gain: 0.5 }], [S0(C1, 's3a', 0.5), 'keys', { gain: 0.4 }], ...['s5a', 's6a', 's7', 's8'].map(id => [S0(C1, id), 'pop', { f: 560, gain: 0.3 }]),
      [S0(C1, 's7', 0.3), 'camera', { gain: 0.4 }], [S0(C1, 's10', 0.3), 'tick', { n: 3, gap: 0.3, gain: 0.5 }], [S0(C1, 's11'), 'thud', { gain: 0.7 }], [S0(C1, 's12a', 0.2), 'camera', { gain: 0.3 }], [S0(C1, 's12a', 0.8), 'camera', { gain: 0.3 }], [S0(C1, 's13', 0.4), 'tap', { gain: 0.3 }],
      [S0(C1, 's14', 0.4), 'hum', { gain: 0.4 }], [S0(C1, 's15', 0.2), 'clank', { gain: 0.4 }], [S0(C1, 's16a'), 'applause', { dur: 2.2, gain: 0.12 }], [S0(C1, 's16b', 0.3), 'impact', { gain: 0.5 }], [S0(C1, 's18b', 0.5), 'stinger', { gain: 0.6 }]]),
    shot('ch2', C2, ch2Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C2, 's19'), 'impact', { gain: 0.6 }], [S0(C2, 's20a', 0.3), 'lock', { gain: 0.5 }], [S0(C2, 's21'), 'steps', { gain: 0.3 }], ...['s23', 's24', 's25', 's26'].map(id => [S0(C2, id), 'pop', { f: 500, gain: 0.25 }]), ...[0, 1, 2, 3].map(i => [s => at(C2, 's27b')(s) + 0.2 + i * 0.18, 'hit', { gain: 0.3 }])]),
    shot('ch3', C3, ch3Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C3, 't1'), 'tick', { n: 5, gap: 1.0, gain: 0.45 }], [S0(C3, 's30'), 'impact', { gain: 0.7 }], [S0(C3, 's31b', 0.5), 'hit', { gain: 0.5 }], [S0(C3, 's33'), 'whoosh', { dur: 0.6, gain: 0.25 }], [S0(C3, 's34a', 0.2), 'pop', { f: 640, gain: 0.3 }], [S0(C3, 's34b'), 'cheer', { dur: 1.4, gain: 0.12 }], [S0(C3, 's35a'), 'chime', { notes: [72, 76], gain: 0.4 }]]),
    shot('ch4', C4, ch4Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C4, 's36a'), 'steps', { gain: 0.35 }], [S0(C4, 's37', 0.5), 'stinger', { gain: 0.4 }], [S0(C4, 's38'), 'scribble', { n: 6, gain: 0.08 }], [S0(C4, 't2'), 'tick', { n: 3, gap: 1.0, gain: 0.45 }], [S0(C4, 's42a', 0.7), 'crack', { gain: 0.35 }], [S0(C4, 's43', 0.62), 'impact', { gain: 0.6 }], [S0(C4, 's44b', 0.8), 'chime', { notes: [76, 79], gain: 0.4 }], [S0(C4, 's45a'), 'hit', { gain: 0.35 }]]),
    shot('ch5', C5, ch5Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C5, 's48a', 0.3), 'tap', { gain: 0.4 }], [S0(C5, 's48b', 0.3), 'tap', { gain: 0.4 }], [S0(C5, 's48b', 0.55), 'tap', { gain: 0.4 }], [S0(C5, 's49'), 'camera', { gain: 0.5 }], [S0(C5, 's50a'), 'heartbeat', { gain: 0.4 }], [S0(C5, 't3'), 'tick', { n: 5, gap: 1.0, gain: 0.45 }]]),
    shot('ch6', C6, ch6Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], ...[0, 1, 2, 3].map(i => [s => at(C6, 's53')(s) + i * 0.7, 'pop', { f: 500 + i * 60, gain: 0.3 }]), [S0(C6, 's54a'), 'riser', { gain: 0.3 }], [S0(C6, 's55b'), 'typing', { n: 8, gain: 0.15 }], ...[0, 1, 2].map(i => [s => at(C6, 's56')(s) + i * (s.lines[K(C6).s56].b - s.lines[K(C6).s56].a) / 3, 'tick', { n: 1, gain: 0.5 }])]),
    shot('ch7', C7, ch7Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C7, 's57'), 'steps', { gain: 0.3 }], [S0(C7, 's59a', 0.4), 'swish', { gain: 0.3 }], [S0(C7, 's60', 0.4), 'scribble', { n: 4, gain: 0.1 }], [S0(C7, 's62b'), 'clank', { gain: 0.3 }], [S0(C7, 's63', 0.7), 'impact', { gain: 0.7 }], [S0(C7, 's65', 0.4), 'splash', { gain: 0.25 }], [S0(C7, 's66'), 'sparkle', { gain: 0.8 }], [S0(C7, 's66'), 'chime', { gain: 0.8 }], [S0(C7, 's66', 0.4), 'applause', { dur: 1.6, gain: 0.08 }]]),
    shot('ch8', C8, ch8Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C8, 's69b', 0.5), 'coins', { gain: 0.3 }], [S0(C8, 's70'), 'chime', { notes: [72, 76, 79], gain: 0.5 }], [S0(C8, 's71a', 0.2), 'impact', { gain: 0.4 }], [S0(C8, 's72a'), 'stinger', { gain: 0.4 }], [S0(C8, 's72b'), 'notif', { gain: 0.5 }], [S0(C8, 's73', 0.8), 'gong', { gain: 0.4 }]], { tail: 1.6 }),
  ],
};
export default story;
export { LINES };
