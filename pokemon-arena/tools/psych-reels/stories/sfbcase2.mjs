// चाचा जासूस, केस #2: "चाबी छोड़ गया चोर" — Facebook page Unfiltered Riddles, ~5.5 min, 9:16.
// Script + clue map: scripts/unfiltered-riddles-ep02-khatara.md. Cast, cards + shot machinery: castkit.mjs.
// One shot per chapter; each voice in a shot is ONE natural Sarvam take, cut back into lines by DTW (make.mjs oneTake).
// Inside a line only commas; every line ends with । ! or ?.
// Make it:  node make.mjs --reel=fbcase2 --fps=30 --bitrate=6000000 --watchdog=900
import { W, H, clamp, lerp, seg, ease, rng, lin, rad, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { rain } from '../engine.mjs';
import { mixCam, inWorld, toS } from '../s3kit.mjs';
import { CAST, dude, item, htag, KK, stamp, riddleBadge, suspectCard, followBtn, EN, NAV, GOLD, RED, GRN, PAPER,
  txt, dim, people, drawClock, LS, say, E2, shotDraw, lineIndex, at, titleCard, sayCard, backdrop } from '../castkit.mjs';

// ================================================================ the script
const nar = (id, text, gap = 0.22) => ({ id, text, gap });
const who = voice => (id, text, gap = 0.28) => ({ id, text, gap, voice });
const ch = who('chacha'), la = who('lalloo'), bu = who('bunty'), pa = who('pappu'), di = who('dinky');
const quiet = (id, dur, gap = 0.1) => ({ id, text: 'TIMER', silent: true, nosub: true, dur, gap });

const LINES = {
  open: [
    nar('c1', 'सुबह छह बजे, चाचा की खटारा ग़ायब, और उसकी जगह पड़ी है, उसी की चाबी।', 0.45),
    nar('c2', 'चोर चाबी छोड़ गया, फिर भी गाड़ी ले गया।', 0.35),
    nar('c3', 'हर सुराग़ आपकी स्क्रीन पर है, क्या आप चाचा से पहले चोर पकड़ पाएँगे?', 0.3),
    nar('c4', 'ये है अनफ़िल्टर्ड रिडल्स, और चाचा जासूस का केस नंबर दो, चाबी छोड़ गया चोर।', 0.6),
  ],
  ch1: [
    nar('s1a', 'ये है चाचा की गली।'),
    nar('s1b', 'ऊपर मेन रोड, और फिर ढलान, नीचे एक बंद गली तक।', 0.3),
    nar('s2a', 'और ये है चाचा की जान, नीली खटारा फ़िएट।'),
    nar('s2b', 'इसकी तीन ख़ूबियाँ हैं।', 0.3),
    nar('s3', 'एक, ये बिना धक्के के स्टार्ट नहीं होती।', 0.25),
    nar('s4', 'दो, स्टार्ट हो जाए, तो इसकी आवाज़ से पूरा मोहल्ला जाग जाता है।', 0.25),
    nar('s5a', 'और तीन, इसकी घुंघरू वाली चाबी, हमेशा गाड़ी में ही लगी रहती है।', 0.25),
    ch('s5b', 'इस खटारा को कौन चुराएगा?', 0.35),
    nar('s6', 'गली ढलान पर है, इसलिए चाचा पहिये के आगे एक ईंट लगा देते हैं।', 0.35),
    nar('s7', 'गली के नीचे, बंद हिस्से में, तीन दरवाज़े हैं।', 0.25),
    nar('s8a', 'बंटी का घर।'),
    nar('s8b', 'डिंकी का फ़ोटो स्टूडियो।'),
    nar('s8c', 'और पप्पू का गैराज।', 0.3),
    nar('s9a', 'और ऊपर, मेन रोड के कोने पर, लल्लू की नई जलेबी की दुकान।'),
    nar('s9b', 'हाँ, वही लल्लू, पिछले केस वाला।', 0.4),
    nar('s10a', 'कल शाम, पप्पू ने चाचा से कहा था।', 0.2),
    pa('s10b', 'चाचा, पाँच हज़ार ले लो, और ये खटारा मुझे दे दो, पुर्ज़े निकाल लूँगा!', 0.3),
    ch('s10c', 'ये खटारा नहीं, विंटेज है, पप्पू!', 0.45),
    nar('s11', 'रात को ज़ोरदार बारिश हुई।'),
    nar('s12', 'टीन की छत पर बारिश, ठीक तीन बजे थमी, और चाचा की नींद खुल गई।', 0.45),
    nar('s13', 'सुबह छह बजे, चाचा बाहर निकलते हैं।', 0.3),
    nar('s14', 'खटारा ग़ायब।', 0.6),
    nar('s15a', 'जहाँ गाड़ी खड़ी थी, वहाँ गीली सड़क पर, एक सूखा निशान।'),
    nar('s15b', 'ईंट किनारे पड़ी है।'),
    nar('s15c', 'और बीच में, घुंघरू वाली चाबी।', 0.35),
    nar('s16', 'चाचा चुपचाप चाबी जेब में रख लेते हैं, ये बात वो किसी को नहीं बताते।', 0.8),
  ],
  ch2: [
    ch('s17', 'पूरे मोहल्ले को बुलाओ, मेरी खटारा चोरी हो गई है!', 0.35),
    ch('s19', 'रात तीन बजे के बाद, तुम कहाँ थे?', 0.4),
    bu('s20', 'मैं तो घोड़े बेचकर सो रहा था चाचा, कुछ नहीं सुना।', 0.3),
    pa('s21', 'मैं रात भर स्टेशन पर था, अभी लौटा हूँ।', 0.3),
    di('s22a', 'मैं स्टूडियो में, रात भर फ़ोटो एडिट कर रहा था।', 0.2),
    di('s22b', 'और चाचा, फ़िक्र मत करो, बिना चाबी के कोई कितनी दूर ले जाएगा?', 0.3),
    la('s23', 'मैं तीन बजे से कढ़ाई पर हूँ चाचा, दूधवाला गवाह है।', 0.45),
    nar('s24a', 'चार लोग, चार बयान।'),
    nar('s24b', 'पर गाड़ी गई कब, और गई कैसे?', 0.8),
  ],
  ch3: [
    nar('s25', 'सबकी नज़र, सबसे पहले लल्लू पर जाती है।', 0.2),
    bu('s26', 'एक बार का चोर, हमेशा का चोर!', 0.35),
    nar('s27a', 'पर चाचा ज़मीन देख रहे हैं।'),
    nar('s27b', 'गीली सड़क पर, गाड़ी के नाप का, सूखा निशान।', 0.3),
    nar('s28', 'पहला झोल, ये सूखा निशान बताता है, कि खटारा कब गई।', 0.2),
    nar('s29a', 'बारिश थमने से पहले, या बाद में?'),
    nar('s29b', 'पाँच सेकंड।', 0.1),
    quiet('t1', 5.2, 0.15),
    ch('s30', 'बाद में!', 0.35),
    nar('s31a', 'अगर गाड़ी बारिश में जाती, तो उसके नीचे की ज़मीन भी भीग जाती।'),
    nar('s31b', 'ज़मीन सूखी है, मतलब गाड़ी, तीन बजे के बाद गई।', 0.3),
    nar('s32', 'और तीन बजे से, लल्लू कोने पर भट्टी पर था, दूधवाले के सामने।', 0.25),
    la('s33', 'और चाचा, तीन बजे के बाद, कोई गाड़ी ऊपर नहीं आई।', 0.35),
    nar('s34a', 'लल्लू बाहर।'),
    nar('s34b', 'पर अगर खटारा ऊपर नहीं गई, तो गई कहाँ?', 0.8),
  ],
  ch4: [
    nar('s36a', 'खटारा चलती, तो पूरा मोहल्ला जागता।'),
    nar('s36b', 'पर रात में, किसी ने कुछ नहीं सुना।', 0.3),
    nar('s37a', 'तो दूसरा झोल, चोर चाबी छोड़कर क्यों गया?'),
    nar('s37b', 'सोचिए।', 0.1),
    quiet('t2', 5.2, 0.15),
    nar('s38', 'चाचा चाबी हिलाते हैं।', 0.5),
    ch('s39', 'ये घुंघरू, रात के सन्नाटे में, पूरी गली को जगा देते!', 0.35),
    nar('s40a', 'खटारा चलाई नहीं गई, धकेली गई।'),
    nar('s40b', 'दरवाज़ा खोलते ही घुंघरू बजे, चोर ने घबराकर चाबी खींची, और वो अंधेरे में गिर गई।'),
    nar('s40c', 'फिर ईंट हटाई, और ढलान पर, गाड़ी चुपचाप नीचे लुढ़क गई।', 0.3),
    nar('s41', 'कीचड़ में टायर के निशान, सीधे नीचे बंद गली तक जाते हैं।', 0.25),
    ch('s42', 'मतलब मेरी खटारा, अभी भी इसी गली में है!', 0.35),
    nar('s44a', 'पहला, बंटी का गेट।', 0.2),
    bu('s44b', 'चाचा, मेरे गेट से तो साइकिल भी तिरछी करके जाती है!', 0.25),
    nar('s44c', 'खटारा उसमें घुसने से रही, बंटी बाहर।', 0.35),
    nar('s45a', 'बचे दो, डिंकी का स्टूडियो, और पप्पू का गैराज।'),
    nar('s45b', 'निशान, पक्के फ़र्श पर ख़त्म होते हैं, ठीक पप्पू के गैराज के पास।'),
    nar('s45c', 'और कल ही, पप्पू खटारा के पुर्ज़े निकालना चाहता था।'),
    nar('s45d', 'सबकी नज़र, पप्पू पर।', 0.3),
    pa('s46', 'चाचा, मैं तो अभी छह बजे लौटा हूँ, क़सम से!', 0.7),
  ],
  ch5: [
    nar('s47', 'चाचा चारों बयान, फिर से याद करते हैं।', 0.3),
    nar('s48a', 'याद रखिए, चाबी वाली बात, चाचा ने किसी को नहीं बताई।', 0.25),
    nar('s48b', 'तो एक बयान में, ऐसी बात है, जो सिर्फ़ चोर जानता था।', 0.25),
    nar('s49', 'वीडियो रोकिए, और ढूँढिए।', 0.1),
    quiet('t3', 5.2, 0.4),
  ],
  ch6: [
    nar('s50', 'अब आपके पास वो सब है, जो चाचा के पास था।', 0.3),
    nar('s51', 'सूखा निशान, घुंघरू वाली चाबी, ढलान के निशान, और पप्पू की टैक्सी के टायर।', 0.4),
    nar('s52a', 'तो चोर कौन है?', 0.2),
    nar('s52b', 'ए— बंटी, बी— पप्पू, सी— डिंकी, डी— लल्लू।', 0.35),
    nar('s53a', 'और बोनस सवाल, खटारा अभी कहाँ है?'),
    nar('s53b', 'कमेंट में लिखिए, फिर जवाब देखिए।', 0.3),
    nar('s54', 'तीन, दो, एक।', 0.6),
  ],
  ch7: [
    nar('s55', 'ज़्यादातर लोगों को लगा, चोर पप्पू है।', 0.25),
    nar('s56a', 'पर कीचड़ में, पप्पू की टैक्सी के टायर, खटारा के निशानों के ऊपर हैं।'),
    nar('s56b', 'मतलब टैक्सी, खटारा के जाने के बाद आई।', 0.25),
    nar('s57', 'और तीन बजे के बाद, कोई गाड़ी गली से बाहर नहीं गई, यानी पप्पू रात भर बाहर ही था।', 0.3),
    ch('s58', 'पप्पू बेक़सूर है।', 0.4),
    nar('s59', 'अब डिंकी का बयान।', 0.2),
    ch('s60', 'डिंकी, तुमने कहा, बिना चाबी के कोई कितनी दूर ले जाएगा।', 0.25),
    ch('s61', 'पर पूरा मोहल्ला जानता है, मेरी चाबी हमेशा गाड़ी में रहती है, तो तुम्हें कैसे पता, कि चाबी गाड़ी में नहीं थी?', 0.45),
    nar('s62', 'डिंकी के पास, कोई जवाब नहीं।', 0.35),
    nar('s63', 'चाचा, स्टूडियो का शटर उठाते हैं।', 0.5),
    nar('s64', 'अंदर, गेंदे के फूलों से सजी, चाचा की खटारा।', 0.25),
    nar('s65', 'और उसके आगे पोज़ देते, पिंकी और जीजाजी।', 0.35),
    di('s66', 'चाचा, पिंकी दीदी का पोस्ट वेडिंग शूट था, विंटेज गाड़ी चाहिए थी।', 0.2),
    di('s67', 'आठ बजे से पहले, चुपचाप वापस खड़ी कर देता!', 0.5),
  ],
  ch8: [
    ch('s68', 'बिना पूछे उठाया, तो वो चोरी ही है, डिंकी।', 0.35),
    nar('s69', 'सज़ा मिली, डिंकी एक महीने तक, हर रविवार खटारा धोएगा।', 0.3),
    nar('s70', 'और फ़ोटोशूट में, चाचा ख़ुद भी पोज़ देने लगे।', 0.45),
    nar('s71a', 'अब आप बताइए, डिंकी चोर है, या नहीं?'),
    nar('s71b', 'अगर आपने बिना चाबी वाली बात पकड़ी, तो आप चाचा से एक कदम आगे थे।', 0.4),
    nar('s72a', 'अगले केस में, लल्लू की दुकान में चोरी, और गवाह है, एक तोता।'),
    nar('s72b', 'पेज फ़ॉलो कर लीजिए।', 0.35),
    ch('s73', 'याद रखना, हर कहानी में एक झोल होता है।', 0.3),
  ],
};

// ================================================================ extra people (this case only)
const JIJA = { skin: '#c98c62', top: '#efd9a0', vest: null, pants: '#f4efe0', shoes: '#8a2a2a', hair: 'neat', stache: 'thin', brow: '#2a2026', wide: 1.02 };
const DOODH = { skin: '#a8714c', top: '#e9e4d4', pants: '#e2dccb', shoes: '#5a3a22', hair: 'gray', stache: 'gray', brow: '#bdb6aa', belly: 0.4 };
const BLUE = '#6fa8d6';

// ================================================================ the khatara (side view, nose to the left, wheels on y 0, ~240 long at s 1)
// o: tilt, flip, shake, smoke, loud, flowers, ghost (a silhouette), night, open (driver door ajar)
function khatara(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.tilt || 0); c.scale(s * (o.flip ? -1 : 1), s);
  if (o.shake) c.translate(Math.sin(t * 60) * 1.6 * o.shake, Math.cos(t * 47) * 1.2 * o.shake);
  if (o.ghost) c.filter = 'brightness(0.3) saturate(0.4)';
  ell(c, 0, 2, 130, 9); c.fillStyle = 'rgba(10,8,5,0.3)'; c.fill();
  const body = BLUE, sh = '#4f86b4', win = o.night ? '#1c2640' : '#bfe0f0';
  // the cabin
  cel(c, () => { c.beginPath(); c.moveTo(-66, -60); c.lineTo(-42, -106); c.quadraticCurveTo(0, -112, 44, -106); c.lineTo(70, -60); c.closePath(); }, body, sh, [-2, 1], 3);
  for (const q of [[[-56, -64], [-38, -98], [-5, -100], [-5, -64]], [[5, -64], [5, -100], [38, -98], [58, -64]]]) { poly(c, q); c.fillStyle = win; c.fill(); c.lineWidth = 2.4; c.strokeStyle = '#1a1222'; c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,0.35)'; poly(c, [[-48, -68], [-36, -92], [-28, -92], [-40, -68]]); c.fill();
  // the roof carrier
  c.strokeStyle = '#3a3a44'; c.lineWidth = 3; c.beginPath(); c.moveTo(-34, -112); c.lineTo(-34, -120); c.moveTo(34, -112); c.lineTo(34, -120); c.moveTo(-42, -120); c.lineTo(42, -120); c.moveTo(-42, -126); c.lineTo(42, -126); c.stroke();
  // the lower body
  cel(c, () => { c.beginPath(); c.moveTo(-124, -24); c.lineTo(-124, -46); c.quadraticCurveTo(-120, -62, -96, -64); c.lineTo(100, -64); c.quadraticCurveTo(122, -62, 124, -44); c.lineTo(124, -24); c.closePath(); }, body, sh, [-3, 1], 3);
  c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-112, -50); c.lineTo(110, -50); c.stroke();
  c.strokeStyle = '#1a1222'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -62); c.lineTo(0, -26); c.moveTo(-60, -62); c.lineTo(-60, -26); c.stroke();
  cel(c, () => rr(c, -26, -46, 14, 4, 2), '#d8dde2', '#a8adb2', [0, 0], 1.4); cel(c, () => rr(c, 34, -46, 14, 4, 2), '#d8dde2', '#a8adb2', [0, 0], 1.4);
  // dents + rust (it IS a khatara)
  c.strokeStyle = 'rgba(30,40,70,0.45)'; c.lineWidth = 2; c.beginPath(); c.arc(-88, -34, 10, 3.6, 5.4); c.stroke(); c.beginPath(); c.arc(70, -30, 8, 3.8, 5.6); c.stroke();
  c.fillStyle = '#b0683a'; for (const [rx, ry, r0] of [[-104, -28, 4], [-98, -31, 2.5], [96, -30, 3.5], [104, -27, 2.2]]) { circ(c, rx, ry, r0); c.fill(); }
  // bumpers + lights
  cel(c, () => rr(c, -132, -32, 20, 10, 4), '#d8dde2', '#9aa0a8', [0, 1], 2); cel(c, () => rr(c, 112, -32, 20, 10, 4), '#d8dde2', '#9aa0a8', [0, 1], 2);
  cel(c, () => circ(c, -118, -46, 8), '#fff6c8', '#e0d090', [0, 0], 2); cel(c, () => rr(c, 114, -58, 9, 14, 2), '#e53935', '#a01818', [0, 0], 1.8);
  if (o.night && o.lights) glow(c, -150, -46, 80, '#fff6c8', 0.5);
  // wheels
  for (const wx of [-76, 78]) { c.fillStyle = '#20202a'; c.beginPath(); c.arc(wx, -24, 26, Math.PI, 0); c.fill(); cel(c, () => circ(c, wx, -18, 19), '#1e1e22', '#000', [0, 0], 2.6); cel(c, () => circ(c, wx, -18, 8), '#c8ced6', '#8a9098', [0, 0], 1.6); }
  // the driver door ajar
  if (o.open) { cel(c, () => { c.beginPath(); c.moveTo(-60, -100); c.lineTo(-90, -96); c.lineTo(-92, -24); c.lineTo(-60, -26); c.closePath(); }, S(body, 0.15), sh, [0, 0], 2.6); }
  // marigold garlands (the shoot)
  if (o.flowers) { const k = clamp(o.flowers);
    const garland = (pts, n) => { for (let i = 0; i <= n * k; i++) { const u = i / n, [x0, y0] = pts(u); cel(c, () => circ(c, x0, y0, 4.6), i % 2 ? '#ffb020' : '#ff7a1a', '#d4600a', [0, 0], 1); } };
    garland(u => [lerp(-66, 70, u), -60 - Math.sin(u * Math.PI) * 4 + Math.sin(u * 18) * 2], 26);
    garland(u => [lerp(-42, 44, u), -110 + Math.sin(u * Math.PI) * 6], 16);
    garland(u => [-124 + Math.sin(u * Math.PI) * 10, lerp(-50, -26, u)], 7);
    c.fillStyle = '#ffffff'; for (const [bx, by] of [[-100, -70], [104, -70]]) { cel(c, () => { c.beginPath(); c.moveTo(bx, by); c.lineTo(bx - 8, by - 10); c.lineTo(bx + 8, by - 10); c.closePath(); }, '#ff5a8a', '#c0305a', [0, 0], 1.2); }
  }
  // exhaust smoke + noise
  if (o.smoke > 0) for (let i = 0; i < 6; i++) { const ph = (t * 0.9 + i / 6) % 1; c.fillStyle = `rgba(90,90,100,${0.5 * o.smoke * (1 - ph)})`; circ(c, 136 + ph * 90, -26 - ph * 30 + Math.sin(ph * 9 + i) * 6, 8 + ph * 22); c.fill(); }
  if (o.loud > 0) { c.strokeStyle = `rgba(30,20,40,${0.8 * o.loud})`; c.lineWidth = 3; for (const [lx, ly, a] of [[-150, -80, -0.4], [150, -90, 0.4], [-160, -20, 0], [0, -150, 0]]) { c.save(); c.translate(lx, ly); c.rotate(a); c.beginPath(); for (let k = 0; k < 6; k++) c.lineTo(k * 6 - 15, (k % 2 ? -8 : 8) * (1 + 0.3 * Math.sin(t * 30))); c.stroke(); c.restore(); } }
  c.restore();
}
// the yellow-black taxi (side view)
function taxi(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  ell(c, 0, 2, 120, 9); c.fillStyle = 'rgba(10,8,5,0.3)'; c.fill();
  cel(c, () => { c.beginPath(); c.moveTo(-120, -16); c.lineTo(-120, -44); c.quadraticCurveTo(-110, -60, -80, -62); c.lineTo(-52, -100); c.lineTo(52, -100); c.lineTo(84, -62); c.quadraticCurveTo(116, -60, 120, -42); c.lineTo(120, -16); c.closePath(); }, '#f5c518', '#c99a10', [0, 3], 3);
  c.fillStyle = '#111'; c.fillRect(-120, -30, 240, 9); c.fillStyle = '#9ec8e8'; poly(c, [[-46, -94], [-4, -94], [-4, -64], [-72, -64]]); c.fill(); poly(c, [[4, -94], [46, -94], [74, -64], [4, -64]]); c.fill();
  cel(c, () => rr(c, -18, -114, 36, 14, 3), '#111', '#000', [0, 0], 2); c.font = `900 9px ${EN}`; c.fillStyle = GOLD; c.textAlign = 'center'; c.fillText('TAXI', 0, -104);
  for (const wx of [-74, 74]) { cel(c, () => circ(c, wx, -16, 19), '#1a1a1e', '#000', [0, 0], 2.6); circ(c, wx, -16, 7); c.fillStyle = '#9aa0aa'; c.fill(); }
  c.restore();
}
// the ghungroo key: a car key on a ring with little brass bells. swing 0..1 = how hard it is jingling
function ghungrooKey(c, x, y, s, t, swing = 0) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * 22) * 0.35 * swing);
  c.lineWidth = 3; c.strokeStyle = '#c0c4cc'; circ(c, 0, 0, 12); c.stroke();
  // the key
  c.save(); c.rotate(-0.5); cel(c, () => rr(c, -9, 8, 18, 22, 6), '#26262c', '#111', [0, 1], 2); cel(c, () => { c.beginPath(); c.moveTo(-4, 30); c.lineTo(4, 30); c.lineTo(4, 66); c.lineTo(0, 70); c.lineTo(-4, 66); c.closePath(); }, '#d8b84a', '#a8882a', [0, 0], 1.8);
  c.fillStyle = '#a8882a'; for (const ky of [40, 48, 56]) c.fillRect(4, ky, 4, 3); c.restore();
  // the bells
  for (let i = 0; i < 5; i++) { const a = 0.55 + i * 0.28 + Math.sin(t * 25 + i) * 0.12 * swing, bx = Math.cos(a) * 12, by = Math.sin(a) * 12;
    c.strokeStyle = '#a07a2a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx * 1.6, by * 1.6 + 6); c.stroke();
    cel(c, () => circ(c, bx * 1.6, by * 1.6 + 11, 5.2), '#e8b830', '#b88a18', [-1, 1], 1.4); c.strokeStyle = '#5a3a10'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(bx * 1.6 - 3, by * 1.6 + 13); c.lineTo(bx * 1.6 + 3, by * 1.6 + 13); c.stroke(); }
  c.restore();
}
// "छन छन" pops
function jingle(c, x, y, k, t) { if (k <= 0) return; for (const [dx, dy, r] of [[-60, -40, -0.2], [60, -60, 0.2]]) { c.save(); c.translate(x + dx, y + dy + Math.sin(t * 12) * 3); c.rotate(r); c.globalAlpha *= clamp(k); txt(c, 'छन!', 0, 0, 30, GOLD, { ol: NAV }); c.restore(); } }

// ================================================================ the gali (world 1080 x 1080; ground slopes down to the right)
const G = x => 600 + x * 0.13;            // the foot of the houses
const ROAD = (x, d) => G(x) + d;          // a point on the road, d in front of the houses
const SLOPE = Math.atan(0.13);
const BUILD = [   // x0, x1, height, wall, trim
  [200, 340, 300, '#e8c77a', '#c9a456'], [340, 640, 330, '#efe0c0', '#cdb890'], [640, 730, 280, '#e3a8a0', '#c08880'],
  [730, 800, 300, '#9cc0e0', '#7aa0c0'], [800, 930, 300, '#6a7080', '#4a5060'], [930, 1080, 290, '#b0603a', '#8a4a2a'],
];
let CACHE = null;
function galiStatic() {
  const cv = document.createElement('canvas'), Z = 3; cv.width = 1080 * Z; cv.height = 1080 * Z; const c = cv.getContext('2d'); c.scale(Z, Z);
  // the far side of the main road (top-left corner): low buildings
  for (let i = 0; i < 4; i++) { const x = i * 52 - 10, h = 150 + (i % 2) * 50; c.fillStyle = ['#c9b8a8', '#b8c4cc', '#d4c0a0', '#c0b0c0'][i]; c.fillRect(x, G(x + 50) - 40 - h, 54, h); c.fillStyle = 'rgba(40,50,70,0.3)'; for (let j = 0; j < 3; j++) c.fillRect(x + 12, G(x + 50) - 40 - h + 20 + j * 44, 14, 20); }
  c.fillStyle = '#6a6a72'; poly(c, [[0, G(0) - 40], [200, G(200) - 40], [200, G(200)], [0, G(0)]]); c.fill();   // the main road across
  c.strokeStyle = '#e8e4d8'; c.lineWidth = 3; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(0, G(0) - 20); c.lineTo(200, G(200) - 20); c.stroke(); c.setLineDash([]);
  // the houses
  for (const [x0, x1, h, wall, trim] of BUILD) { const base = G(x1) + 4;
    cel(c, () => rr(c, x0, base - h - (x1 - x0) * 0.13, x1 - x0, h + (x1 - x0) * 0.13, 0), wall, S(wall, 0.12), [0, 0], 2.6);
    c.fillStyle = trim; c.fillRect(x0 - 4, base - h - (x1 - x0) * 0.13 - 12, x1 - x0 + 8, 14);
    c.fillStyle = 'rgba(0,0,0,0.05)'; for (let i = 0; i < 6; i++) { const r = rng(x0 + i); ell(c, x0 + r() * (x1 - x0), base - h + r() * h, 16 + r() * 20, 6 + r() * 6); c.fill(); }
  }
  // windows (upper floors)
  const win = (x, y, w, h) => { cel(c, () => rr(c, x, y, w, h, 4), '#3a4a6a', '#2a3450', [0, 0], 2.4); c.strokeStyle = '#2a2026'; c.lineWidth = 2; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(x + w * i / 4, y); c.lineTo(x + w * i / 4, y + h); c.stroke(); } };
  win(240, G(270) - 250, 60, 70); win(380, G(410) - 280, 70, 74); win(520, G(550) - 280, 70, 74); win(660, G(690) - 230, 46, 60); win(745, G(770) - 250, 40, 56);
  // Chacha's house: the green door, a window, the tin-roof verandah, the name plate
  cel(c, () => rr(c, 400, G(440) - 128, 66, 128, 3), '#3f7d5a', '#2a5a3e', [2, 0], 3); c.fillStyle = GOLD; circ(c, 456, G(440) - 64, 3.5); c.fill();
  win(520, G(560) - 120, 74, 70); c.strokeStyle = '#2a2026'; c.lineWidth = 2.4; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(520, G(560) - 112 + i * 11); c.lineTo(594, G(560) - 112 + i * 11); c.stroke(); }
  cel(c, () => { c.beginPath(); c.moveTo(366, G(366) - 170); c.lineTo(626, G(626) - 166); c.lineTo(632, G(632) - 146); c.lineTo(360, G(360) - 150); c.closePath(); }, '#8a96a4', '#6a7684', [0, 2], 3);
  c.strokeStyle = 'rgba(40,50,60,0.45)'; c.lineWidth = 2; for (let x = 372; x < 626; x += 12) { c.beginPath(); c.moveTo(x, G(x) - 168); c.lineTo(x - 2, G(x) - 148); c.stroke(); }
  for (const px of [376, 616]) { c.strokeStyle = '#5a5a62'; c.lineWidth = 5; c.beginPath(); c.moveTo(px, G(px) - 148); c.lineTo(px, G(px)); c.stroke(); }
  cel(c, () => rr(c, 474, G(500) - 118, 40, 18, 2), '#f6f0e0', '#c9bfa6', [0, 0], 1.6); c.font = `900 8px "Nirmala UI", sans-serif`; c.fillStyle = NAV; c.textAlign = 'center'; c.fillText('चाचा निवास', 494, G(500) - 106);
  // Bunty's narrow gate
  cel(c, () => rr(c, 748, G(790) - 112, 40, 112, 2), '#2a3040', '#1a2030', [0, 0], 2.6); c.strokeStyle = '#8a929c'; c.lineWidth = 2.4; for (let x = 753; x < 788; x += 7) { c.beginPath(); c.moveTo(x, G(790) - 108); c.lineTo(x, G(790)); c.stroke(); }
  c.font = `900 10px "Nirmala UI", sans-serif`; c.fillStyle = NAV; c.fillText('बंटी', 768, G(790) - 122);
  // Dinky's studio: the shutter + the sign
  shutter(c, 812, G(918) - 142, 106, 142);
  cel(c, () => rr(c, 810, G(918) - 196, 110, 36, 4), GOLD, '#c99a20', [0, 1], 2.4); c.font = `900 13px ${EN}`; c.fillStyle = NAV; c.fillText('DINKY STUDIO', 865, G(918) - 174);
  item(c, 'camera', 865, G(918) - 220, 0, 1.2);
  // Pappu's garage
  shutter(c, 946, G(1066) - 152, 120, 152);
  cel(c, () => rr(c, 950, G(1066) - 206, 112, 36, 4), '#1e5aa8', '#164080', [0, 1], 2.4); c.font = `900 13px ${EN}`; c.fillStyle = '#fff'; c.fillText('PAPPU MOTORS', 1006, G(1066) - 184);
  for (const [tx, ty] of [[938, 0], [938, -26]]) { cel(c, () => ell(c, tx, G(940) + ty - 13, 10, 13), '#1e1e22', '#000', [0, 0], 2); }
  // the road: wet mud, a curb; the dead end paved
  c.fillStyle = '#6a5a4a'; poly(c, [[0, G(0)], [1080, G(1080)], [1080, 1080], [0, 1080]]); c.fill();
  c.save(); poly(c, [[0, G(0)], [1080, G(1080)], [1080, 1080], [0, 1080]]); c.clip();
  for (let i = 0; i < 60; i++) { const r = rng(i * 11 + 4); c.fillStyle = `rgba(${r() > 0.5 ? '40,30,20' : '140,120,100'},0.15)`; ell(c, r() * 1080, G(540) + r() * 400, 20 + r() * 40, 5 + r() * 6); c.fill(); }
  c.fillStyle = '#8a8a90'; poly(c, [[800, 0], [1080, 0], [1080, 1080], [760, 1080]]); c.fill();     // the paved dead end
  c.strokeStyle = 'rgba(40,40,50,0.35)'; c.lineWidth = 1.6; for (let y = 600; y < 1080; y += 26) { c.beginPath(); c.moveTo(760, y); c.lineTo(1080, y + 30); c.stroke(); } for (let x = 800; x < 1080; x += 34) { c.beginPath(); c.moveTo(x, 600); c.lineTo(x - 30, 1080); c.stroke(); }
  c.fillStyle = 'rgba(150,175,215,0.35)'; for (const [px, py, pw] of [[150, 860, 70], [330, 940, 90], [620, 900, 60], [520, 1010, 80], [260, 760, 46]]) { ell(c, px, py, pw, 9); c.fill(); }
  c.restore();
  c.strokeStyle = '#9a9080'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, G(0) + 3); c.lineTo(1080, G(1080) + 3); c.stroke();
  // the dead-end wall
  c.fillStyle = '#9a5a3a'; c.fillRect(1072, G(1080) - 300, 10, 700);
  return cv;
}
function shutter(c, x, y, w, h) { cel(c, () => rr(c, x, y, w, h, 2), '#9aa2ac', '#7a828c', [0, 0], 2.6); c.strokeStyle = 'rgba(40,46,56,0.5)'; c.lineWidth = 1.6; for (let yy = y + 8; yy < y + h; yy += 8) { c.beginPath(); c.moveTo(x + 2, yy); c.lineTo(x + w - 2, yy); c.stroke(); } cel(c, () => rr(c, x + w / 2 - 12, y + h - 12, 24, 8, 2), '#c9a43a', '#9a7a20', [0, 0], 1.4); }
const SKY = { night: ['#070b22', '#1a2448'], dawn: ['#6e7fc0', '#f6c6a0'], eve: ['#3a3a78', '#f0905a'], day: ['#8fc4ec', '#e4f2ff'] };
// st: tod ('night' | 'dawn' | 'eve' | 'day'), car ('parked' | 'gone' | {x, open, ghost, ...}), dry, brick ('at' | 'moved'), key, tracks 0..1, taxiTracks 0..1, taxi (parked at the garage), stall
function gali(c, t, st = {}) {
  if (!CACHE) CACHE = galiStatic();
  const tod = st.tod || 'dawn', [s0, s1] = SKY[tod];
  c.fillStyle = lin(c, 0, -400, 0, 600, [[0, s0], [1, s1]]); c.fillRect(-900, -900, 2900, 1700);
  if (tod === 'night') { const r = rng(7); c.fillStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 40; i++) { circ(c, r() * 1800 - 400, r() * 500 - 300, r() * 1.4 + 0.4); c.fill(); } }
  if (tod === 'dawn') glow(c, 120, 260, 260, '#ffd6a0', 0.5);
  c.fillStyle = '#6a5a4a'; c.fillRect(-900, G(0), 900, 1400); c.fillStyle = '#d4c0a0'; c.fillRect(-900, G(0) - 300, 900, 260);
  c.fillStyle = '#9a5a3a'; c.fillRect(1080, -900, 900, 2400);    // past the dead end: the wall
  c.drawImage(CACHE, 0, 0, CACHE.width, CACHE.height, 0, 0, 1080, 1080);
  c.fillStyle = '#6a5a4a'; c.fillRect(-900, 1078, 1660, 1500); c.fillStyle = '#8a8a90'; c.fillRect(759, 1078, 322, 1500);
  if (st.dry) { c.save(); c.globalAlpha = clamp(st.dry); c.fillStyle = '#9a8a76'; poly(c, [[352, ROAD(352, 52)], [592, ROAD(592, 52)], [598, ROAD(598, 84)], [346, ROAD(346, 84)]]); c.fill(); c.restore(); }
  // the tracks down the slope (khatara: from the parked spot to the paving)
  if (st.tracks > 0) { const x1 = lerp(470, 820, clamp(st.tracks)); c.strokeStyle = 'rgba(40,28,18,0.6)'; c.lineWidth = 5; c.setLineDash([7, 4]); for (const d of [58, 78]) { c.beginPath(); c.moveTo(470, ROAD(470, d)); c.lineTo(x1, ROAD(x1, d)); c.stroke(); } c.setLineDash([]); }
  if (st.taxiTracks > 0) { const x1 = lerp(0, 990, clamp(st.taxiTracks)); c.strokeStyle = 'rgba(30,22,14,0.55)'; c.lineWidth = 6; c.setLineDash([3, 3]); for (const d of [88, 108]) { c.beginPath(); c.moveTo(0, ROAD(0, d)); c.lineTo(Math.min(x1, 800), ROAD(Math.min(x1, 800), d)); c.stroke(); } c.setLineDash([]); }
  // the brick + the key on the spot
  if (st.brick) { const bx = st.brick === 'at' ? 356 : 300, by = ROAD(bx, st.brick === 'at' ? 74 : 92); c.save(); c.translate(bx, by); c.rotate(st.brick === 'at' ? SLOPE : 0.6); cel(c, () => rr(c, -12, -8, 24, 12, 2), '#b84a2a', '#8a3018', [0, 1], 2); c.restore(); }
  if (st.key) { const [kx, ky] = [470, ROAD(470, 70)]; glow(c, kx, ky, 30, GOLD, 0.6 + 0.3 * Math.sin(t * 5)); ghungrooKey(c, kx, ky - 6, 0.35, t, 0); }
  // Lalloo's jalebi stall at the corner (a cart + an umbrella)
  if (st.stall !== false) { const sx = 118, sy = ROAD(118, 104);
    c.strokeStyle = '#5a3a22'; c.lineWidth = 4; c.beginPath(); c.moveTo(sx + 50, sy - 70); c.lineTo(sx + 50, sy - 190); c.stroke();
    cel(c, () => { c.beginPath(); c.moveTo(sx - 30, sy - 180); c.quadraticCurveTo(sx + 50, sy - 236, sx + 130, sy - 180); c.closePath(); }, '#e53935', '#a01818', [0, 1], 2.6);
    c.fillStyle = '#ffffff'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(sx + 50, sy - 212); c.lineTo(sx - 20 + i * 40, sy - 182); c.lineTo(sx + i * 40, sy - 182); c.closePath(); if (i % 2) c.fill(); }
    cel(c, () => rr(c, sx - 40, sy - 70, 150, 40, 4), '#c48a4a', '#9a6a30', [0, 2], 2.6); for (const wx of [sx - 20, sx + 90]) cel(c, () => circ(c, wx, sy - 16, 16), '#3a2a1a', '#1a1008', [0, 0], 2.4);
    cel(c, () => { c.beginPath(); c.ellipse(sx + 10, sy - 74, 30, 9, 0, 0, Math.PI); c.closePath(); }, '#2a2a30', '#141418', [0, 1], 2); ell(c, sx + 10, sy - 74, 26, 5); c.fillStyle = '#c88a2a'; c.fill();
    c.strokeStyle = '#f08a1a'; c.lineWidth = 2.4; for (let i = 0; i < 3; i++) { c.beginPath(); for (let a = 0; a < 8; a += 0.5) { const r0 = 0.6 + a * 0.5; c.lineTo(sx + 66 + i * 12 + Math.cos(a) * r0, sy - 76 + Math.sin(a) * r0 * 0.5); } c.stroke(); }
    if (tod === 'night' || tod === 'dawn') glow(c, sx + 10, sy - 60, 50, '#ff8a3a', 0.6 + 0.2 * Math.sin(t * 9));
    c.font = `900 13px "Nirmala UI", sans-serif`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText('लल्लू जलेबी', sx + 36, sy - 46);
  }
  // the street lamp
  c.strokeStyle = '#2a2a32'; c.lineWidth = 6; c.beginPath(); c.moveTo(214, G(214) + 10); c.lineTo(214, G(214) - 250); c.lineTo(244, G(244) - 256); c.stroke(); cel(c, () => rr(c, 234, G(244) - 262, 26, 10, 3), '#fff6c8', '#e0d090', [0, 0], 2);
  if (st.taxi) taxi(c, 1000, ROAD(1000, 100), 0.95);
  // the car
  const car = st.car ?? 'parked';
  if (car === 'parked') khatara(c, 470, ROAD(470, 74), 1, t, { tilt: SLOPE, night: tod === 'night', ...(st.carO || {}) });
  else if (typeof car === 'object') khatara(c, car.x, ROAD(car.x, 74), 1, t, { tilt: SLOPE, night: tod === 'night', ...car });
}
// the grade after the world: night (rain, lamp + windows glow), dawn (warm), eve
function galiFx(c, t, cm, st = {}) {
  const tod = st.tod || 'dawn';
  if (tod === 'night') { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(60,70,140,0.72)'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'screen';
    for (const [wx, wy, r, col, a] of [[244, G(244) - 250, 220, '#ffd27a', 0.45], [128, ROAD(128, 40), 90, '#ff8a3a', st.stallLit ? 0.5 : 0], ...(st.windows ? [[555, G(560) - 85, 60, '#ffcf7a', 0.4], [415, G(410) - 245, 50, '#ffcf7a', 0.3]] : [])]) { if (!a) continue; const [sx, sy] = toS(cm, wx, wy); glow(c, sx, sy, r * cm.z, col, a); }
    c.restore(); }
  if (tod === 'dawn') { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(235,215,225,0.55)'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'screen'; const [sx, sy] = toS(cm, 100, 300); glow(c, sx, sy, 500 * cm.z, '#ffc890', 0.25); c.restore(); }
  if (tod === 'eve') { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(250,190,170,0.5)'; c.fillRect(0, 0, W, H); c.restore(); }
  if (st.rain) rain(c, t, 110, 'rgba(190,205,255,0.32)', 7);
}
const CAMS = {
  WIDE: { x: 560, y: 600, z: 0.56 }, CAR: { x: 480, y: 660, z: 1.35 }, CARW: { x: 500, y: 640, z: 0.95 }, CORNER: { x: 150, y: 650, z: 1.5 },
  DEAD: { x: 900, y: 690, z: 1.05 }, BUNTY: { x: 772, y: 720, z: 1.9 }, STUDIO: { x: 866, y: 700, z: 1.6 }, GARAGE: { x: 1000, y: 700, z: 1.5 },
  HOUSE: { x: 480, y: 560, z: 1.0 }, ROOF: { x: 500, y: 540, z: 1.7 }, MID: { x: 640, y: 700, z: 0.85 },
};
const breath = (cm, t) => ({ ...cm, z: cm.z * (1 + 0.01 * Math.sin(t * 0.8)) });
// the default places of the cast in the gali
const AT = {
  chacha: o => ({ who: 'chacha', x: 600, y: ROAD(600, 160), s: 1.35, o }), bunty: o => ({ who: 'bunty', x: 740, y: ROAD(740, 150), s: 1.25, o }),
  dinky: o => ({ who: 'dinky', x: 860, y: ROAD(860, 150), s: 1.3, o }), pappu: o => ({ who: 'pappu', x: 980, y: ROAD(980, 150), s: 1.3, o }),
  lalloo: o => ({ who: 'lalloo', x: 42, y: ROAD(42, 150), s: 1.15, o }),
};

// ================================================================ close-up sets (screen coords)
// the parked spot from above: wet road, the dry car-shaped patch, brick, key, tracks running down (= downhill)
function spotClose(c, t, o = {}) {
  c.fillStyle = '#463e3a'; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 50; i++) { const r = rng(i * 5 + 9); c.fillStyle = `rgba(${r() > 0.5 ? '20,16,14' : '120,110,100'},0.18)`; ell(c, r() * W, r() * H, 20 + r() * 50, 8 + r() * 12, r() * 3); c.fill(); }
  c.fillStyle = 'rgba(140,165,205,0.35)'; for (const [px, py, pw] of [[60, 140, 50], [470, 220, 60], [80, 800, 70], [480, 700, 50]]) { ell(c, px, py, pw, 16); c.fill(); }
  if (o.rain) for (let i = 0; i < 14; i++) { const r = rng(i * 3 + 1), ph = (t * 1.3 + r()) % 1; c.strokeStyle = `rgba(200,215,255,${0.5 * (1 - ph)})`; c.lineWidth = 1.5; ell(c, r() * W, r() * H, 4 + ph * 24, 2 + ph * 8); c.stroke(); }
  if (o.dry !== false) { c.save(); c.globalAlpha = o.dry ?? 1; c.fillStyle = '#9a8c7a'; c.beginPath(); const r = rng(3); c.moveTo(150, 250); for (let i = 0; i <= 12; i++) c.lineTo(150 + 240 * i / 12, 250 + (r() - 0.5) * 6); for (let i = 0; i <= 16; i++) c.lineTo(390 + (r() - 0.5) * 6, 250 + 420 * i / 16); for (let i = 12; i >= 0; i--) c.lineTo(150 + 240 * i / 12, 670 + (r() - 0.5) * 6); for (let i = 16; i >= 0; i--) c.lineTo(150 + (r() - 0.5) * 6, 250 + 420 * i / 16); c.fill(); c.restore();
    if (o.outline) { c.save(); c.globalAlpha = clamp(o.outline) * 0.5; c.setLineDash([12, 8]); c.strokeStyle = '#ffffff'; c.lineWidth = 3; rr(c, 150, 250, 240, 420, 40); c.stroke(); c.restore(); } }
  if (o.tracks) { const k = clamp(o.tracks), y1 = lerp(670, 980, k); for (const x of [176, 364]) { c.fillStyle = 'rgba(30,22,16,0.7)'; c.fillRect(x - 12, 670, 24, y1 - 670); c.strokeStyle = 'rgba(120,100,80,0.5)'; c.lineWidth = 2; for (let y = 676; y < y1; y += 12) { c.beginPath(); c.moveTo(x - 10, y); c.lineTo(x, y + 6); c.lineTo(x + 10, y); c.stroke(); } }
    if (o.arrow) { const a = clamp(o.arrow); c.save(); c.globalAlpha = a; c.strokeStyle = GOLD; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(270, 700); c.lineTo(270, 880); c.moveTo(240, 850); c.lineTo(270, 885); c.lineTo(300, 850); c.stroke(); c.restore(); } }
  if (o.brick) { c.save(); c.translate(o.brick === 'at' ? 176 : 440, o.brick === 'at' ? 230 : 190); c.rotate(o.brick === 'at' ? 0 : 0.7); cel(c, () => rr(c, -30, -16, 60, 32, 4), '#b84a2a', '#8a3018', [0, 2], 3); c.restore(); }
  if (o.key) { const k = o.key === true ? 1 : clamp(o.key); glow(c, 270, 460, 70, GOLD, 0.5 * k + 0.2 * Math.sin(t * 5)); c.save(); c.globalAlpha *= k; ghungrooKey(c, 270, 440, 1.6, t, o.swing || 0); c.restore(); }
}
// a key in Chacha's hand, big, jingling
function keyClose(c, t, swing, o = {}) {
  backdrop(c, '#1c2440', '#ffcf7a', 0.25);
  cel(c, () => { c.beginPath(); c.ellipse(270, 760, 170, 110, 0, 0, Math.PI * 2); }, '#c98c62', '#a06a40', [0, 4], 4);
  for (const [dx, a] of [[-120, -0.5], [-60, -0.15], [10, 0], [80, 0.15]]) { c.save(); c.translate(270 + dx, 700); c.rotate(a); cel(c, () => rr(c, -22, -110, 44, 120, 22), '#c98c62', '#a06a40', [0, 0], 4); c.restore(); }
  ghungrooKey(c, 270, 470, 3.4, t, swing);
  jingle(c, 270, 380, o.jingle ?? swing, t);
}
// the verandah's tin roof at night: rain drips off it, then stops at 3:00; Chacha's eyes open
function tinRoof(c, t, rainK, o = {}) {
  c.fillStyle = '#0c1028'; c.fillRect(0, 0, W, H);
  cel(c, () => { c.beginPath(); c.moveTo(-20, 120); c.lineTo(W + 20, 160); c.lineTo(W + 20, 260); c.lineTo(-20, 230); c.closePath(); }, '#5a6474', '#3a4454', [0, 3], 3);
  c.strokeStyle = 'rgba(20,26,40,0.6)'; c.lineWidth = 3; for (let x = 0; x < W; x += 22) { c.beginPath(); c.moveTo(x, 124 + x * 0.074); c.lineTo(x, 232 + x * 0.054); c.stroke(); }
  if (rainK > 0) { c.save(); c.globalAlpha = rainK; rain(c, t, 120, 'rgba(190,205,255,0.5)', 5); c.fillStyle = 'rgba(190,210,255,0.8)'; for (let i = 0; i < 18; i++) { const ph = (t * 2.2 + i * 0.37) % 1; circ(c, 12 + i * 30, 236 + i * 1.6 + ph * 700, 2.6); c.fill(); } c.restore(); }
  // the wall clock inside the window + Chacha in bed
  cel(c, () => rr(c, 70, 330, 400, 420, 10), '#2a2440', '#1a1630', [0, 0], 4); glow(c, 270, 520, 220, '#ffcf7a', 0.18);
  drawClock(c, 380, 430, 50, o.mins ?? 180);
  cel(c, () => rr(c, 100, 620, 340, 50, 8), '#8a5a3a', '#6a4020', [0, 2], 3); cel(c, () => rr(c, 140, 586, 290, 46, 20), '#3a6aa8', '#2a4a80', [0, 2], 3);
  c.save(); c.translate(150, 600); c.rotate(-Math.PI / 2); dude(c, 0, 0, 0.9, CAST.chacha, { t, expr: o.awake ? 'shock' : 'sleep' }); c.restore();
  cel(c, () => rr(c, 170, 588, 260, 50, 20), '#3a6aa8', '#2a4a80', [0, 2], 3);
  if (o.awake) htag(c, W / 2, 820, 'रात 3:00, बारिश थमी', clamp(o.awake), { kind: 'tape', size: 30 });
}
// how rain makes the dry patch: a top view of the car in the rain, then it drives off
function dryLesson(c, t, k) {
  c.fillStyle = '#5a524c'; c.fillRect(0, 0, W, H);
  const wet = clamp(k * 2); c.fillStyle = `rgba(40,34,32,${0.7 * wet})`; c.fillRect(0, 0, W, H);
  rain(c, t, 140 * (1 - seg(k, 0.55, 0.7)), 'rgba(200,215,255,0.45)', 3);
  c.fillStyle = '#9a8c7a'; rr(c, 150, 260, 240, 420, 40); c.fill();
  const off = ease.inOut(seg(k, 0.65, 1)) * 900;
  c.save(); c.translate(270, 465 + off);
  cel(c, () => rr(c, -120, -210, 240, 420, 50), BLUE, '#4f86b4', [0, 4], 4); cel(c, () => rr(c, -90, -110, 180, 200, 30), '#5a90c0', '#3a6a98', [0, 0], 3);
  c.fillStyle = '#bfe0f0'; rr(c, -84, -150, 168, 40, 10); c.fill(); rr(c, -84, 96, 168, 34, 10); c.fill();
  c.strokeStyle = '#3a3a44'; c.lineWidth = 4; for (const y of [-90, -40, 10, 60]) { c.beginPath(); c.moveTo(-70, y); c.lineTo(70, y); c.stroke(); }
  c.restore();
  htag(c, W / 2, 150, ['गाड़ी के नीचे,', 'बारिश नहीं पहुँची'], seg(k, 0.15, 0.3) * (1 - seg(k, 0.6, 0.66)), { kind: 'white', size: 26 });
  htag(c, W / 2, 150, ['बारिश थमी, फिर', 'गाड़ी गई'], seg(k, 0.72, 0.82), { kind: 'tape', size: 28 });
}
// a top view of the mud: the khatara's zigzag tracks, the taxi's block tracks crossing ON TOP of them
function tracksClose(c, t, o = {}) {
  c.fillStyle = '#5a4a3a'; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { const r = rng(i * 7 + 2); c.fillStyle = `rgba(${r() > 0.5 ? '30,22,14' : '140,120,96'},0.18)`; ell(c, r() * W, r() * H, 20 + r() * 40, 6 + r() * 10, r() * 3); c.fill(); }
  const band = (x0, y0, x1, y1, w, col, tread) => { const a = Math.atan2(y1 - y0, x1 - x0), L0 = Math.hypot(x1 - x0, y1 - y0); c.save(); c.translate(x0, y0); c.rotate(a); c.fillStyle = col; c.fillRect(0, -w / 2, L0, w); c.strokeStyle = 'rgba(150,130,100,0.6)'; c.lineWidth = 2.2;
    for (let s = 6; s < L0; s += 14) { c.beginPath(); if (tread === 'zig') { c.moveTo(s, -w / 2 + 3); c.lineTo(s + 7, 0); c.lineTo(s, w / 2 - 3); } else { c.rect(s, -w / 2 + 4, 8, w - 8); } c.stroke(); } c.restore(); };
  for (const x of [190, 350]) band(x, -20, x, H + 20, 30, 'rgba(26,18,12,0.75)', 'zig');
  if (o.taxi !== false) for (const dx of [0, 170]) band(-40 + dx, 120, 330 + dx, H + 40, 38, 'rgba(20,14,10,0.85)', 'block');
  htag(c, 130, 70 + 40, 'खटारा', 1, { kind: 'paper', size: 22 }); if (o.taxi !== false) htag(c, 420, 110, 'टैक्सी', 1, { kind: 'tape', size: 22 });
  if (o.circle > 0) { const k = clamp(o.circle); c.strokeStyle = '#ff2a2a'; c.lineWidth = 6; c.beginPath(); c.ellipse(190, 470, 90, 90, 0, 0, Math.PI * 2 * k); c.stroke(); htag(c, W / 2, 660, ['टैक्सी के टायर,', 'खटारा के निशानों के ऊपर!'], seg(k, 0.6, 1), { kind: 'red', size: 26 }); }
}
// Bunty's narrow gate vs the khatara
function gateCompare(c, t, k, L) {
  c.fillStyle = '#9cc0e0'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(0,0,0,0.05)'; for (let i = 0; i < 12; i++) { const r = rng(i + 4); ell(c, r() * W, r() * 600, 40, 12); c.fill(); }
  c.fillStyle = '#7a6a5a'; c.fillRect(0, 720, W, H - 720);
  cel(c, () => rr(c, 200, 300, 140, 420, 4), '#2a3040', '#1a2030', [0, 0], 4); c.strokeStyle = '#8a929c'; c.lineWidth = 6; for (let x = 214; x < 340; x += 22) { c.beginPath(); c.moveTo(x, 310); c.lineTo(x, 720); c.stroke(); }
  txt(c, 'बंटी', 270, 270, 30, NAV);
  if (k > 0) { c.save(); c.globalAlpha = clamp(k * 2) * 0.85; c.setLineDash([14, 10]); c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.strokeRect(20, 430, 500, 290); c.setLineDash([]); khatara(c, 270, 716, 2.0, t, { }); c.restore();
    c.strokeStyle = RED; c.lineWidth = 14; c.lineCap = 'round'; const x = seg(k, 0.4, 0.7); if (x > 0) { c.beginPath(); c.moveTo(150, 360); c.lineTo(lerp(150, 390, x), lerp(360, 680, x)); c.stroke(); c.beginPath(); c.moveTo(390, 360); c.lineTo(lerp(390, 150, x), lerp(360, 680, x)); c.stroke(); } }
  dude(c, 430, 960, 2.2, CAST.bunty, { t, expr: k > 0.5 ? 'happy' : 'grin', pose: k > 0.5 ? 'shrug' : 'point', flip: true, talk: L ? say(t, L, 's44b') : 0 });
}
// the four alibis on a board
const ALIBI = { bunty: ['घोड़े बेचकर सो रहा था'], pappu: ['रात भर स्टेशन पर,', 'अभी छह बजे लौटा'], dinky: ['स्टूडियो में एडिटिंग…', 'बिना चाबी के कोई', 'कितनी दूर ले जाएगा?'], lalloo: ['तीन बजे से कढ़ाई पर,', 'दूधवाला गवाह'] };
function board(c, t, k, o = {}) {
  backdrop(c, '#0e1430', '#3a4a8a', 0.4);
  ['bunty', 'pappu', 'dinky', 'lalloo'].forEach((w, i) => { const y = 250 + i * 156, kk = seg(k, i * 0.12, i * 0.12 + 0.4);
    suspectCard(c, 86, y, w, 'ABCD'[i], kk, { t, w: 110, h: 132, st: o.st?.[w] === 'CLEARED' ? null : o.st?.[w], stk: o.stk, dim: o.dim?.[w] }); if (o.st?.[w] === 'CLEARED') stamp(c, 86, y + 14, 'बेक़सूर', (o.stk ?? 1) * kk, { size: 22, col: GRN }); htag(c, 335, y, ALIBI[w], kk, { kind: o.hi === w ? 'tape' : o.st?.[w] === 'CLEARED' ? 'paper' : 'white', size: ALIBI[w].length > 2 ? 18 : 20 }); });
}
// Dinky's studio: paper backdrop, softboxes, the decorated khatara, the couple, the shutter (1 = down)
function studio(c, t, o = {}) {
  c.fillStyle = '#e8dcc8'; c.fillRect(0, 0, W, H); c.fillStyle = lin(c, 0, 200, 0, 800, [[0, '#f4c8c8'], [1, '#f8e6d0']]); c.fillRect(30, 140, W - 60, 680);
  for (const sx of [60, 480]) { c.strokeStyle = '#2a2a32'; c.lineWidth = 4; c.beginPath(); c.moveTo(sx, 420); c.lineTo(sx, 820); c.stroke(); cel(c, () => rr(c, sx - 40, 300, 80, 110, 6), '#f6f6f2', '#d0d0cc', [0, 0], 3); glow(c, sx, 360, 90, '#ffffff', 0.4); }
  c.fillStyle = '#b89a7a'; c.fillRect(0, 820, W, H - 820);
  for (let i = 0; i < 9; i++) { const x = 40 + i * 58; c.strokeStyle = i % 2 ? '#ffb020' : '#ff7a1a'; c.lineWidth = 8; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(x, 140); c.quadraticCurveTo(x + 29, 190, x + 58, 140); c.stroke(); } c.setLineDash([]);
  khatara(c, 270, 800, 1.75, t, { flowers: o.flowers ?? 1 });
  if (o.couple) people(c, [{ who: 'pinky', x: 210, y: 900, s: 1.7, o: { t, pose: 'heart', expr: o.coupleExpr || 'happy' } }, { P: JIJA, x: 330, y: 905, s: 1.75, o: { t, pose: 'hold', expr: o.coupleExpr || 'smile', flip: true } }]);
  if (o.flash) dim(c, o.flash, '255,255,255');
  if (o.shutter > 0) { const y = -H + o.shutter * H; c.fillStyle = '#9aa2ac'; c.fillRect(0, y, W, H); c.strokeStyle = 'rgba(40,46,56,0.5)'; c.lineWidth = 3; for (let yy = y + 20; yy < y + H; yy += 22) { c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); } cel(c, () => rr(c, W / 2 - 40, y + H - 40, 80, 24, 4), '#c9a43a', '#9a7a20', [0, 0], 2); }
}
// the next-case teaser: Lalloo's shop + a parrot
function parrot(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * 3) * 0.06);
  cel(c, () => ell(c, 0, 0, 22, 32), '#3ab04a', '#24803a', [-2, 2], 2.6); cel(c, () => circ(c, 0, -34, 18), '#4ac85a', '#2a9040', [-1, 1], 2.6);
  cel(c, () => { c.beginPath(); c.moveTo(12, -38); c.quadraticCurveTo(30, -34, 20, -22); c.quadraticCurveTo(14, -28, 10, -28); c.closePath(); }, '#e53935', '#a01818', [0, 0], 2);
  circ(c, 4, -38, 4.6); c.fillStyle = '#fff'; c.fill(); circ(c, 5, -38, 2.4); c.fillStyle = '#111'; c.fill();
  cel(c, () => { c.beginPath(); c.moveTo(-6, 26); c.lineTo(-18, 70); c.lineTo(4, 30); c.closePath(); }, '#2a8a3a', '#1a6028', [0, 0], 2);
  c.restore();
}
function teaser(c, t, k) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0a0e22'], [1, '#2a2418']]); c.fillRect(0, 0, W, H); glow(c, W / 2, 560, 260, '#ffb860', 0.3);
  c.strokeStyle = '#c9a43a'; c.lineWidth = 4; c.beginPath(); c.arc(270, 520, 110, Math.PI, 0); c.stroke(); for (let x = 170; x <= 370; x += 20) { c.beginPath(); c.moveTo(x, 520 - Math.sqrt(Math.max(0, 110 * 110 - (x - 270) ** 2)) + 4); c.lineTo(x, 720); c.stroke(); }
  c.beginPath(); c.moveTo(160, 720); c.lineTo(380, 720); c.stroke(); c.strokeStyle = '#8a5a2a'; c.lineWidth = 6; c.beginPath(); c.moveTo(190, 600); c.lineTo(350, 600); c.stroke();
  parrot(c, 270, 560, 1.6, t);
  htag(c, W / 2, 220, ['अगला केस:', 'लल्लू की दुकान में चोरी!'], k, { kind: 'tape', size: 30, cols: [NAV, RED] });
  htag(c, W / 2, 360, 'इकलौता गवाह: एक तोता', seg(k, 0.4, 1), { kind: 'white', size: 26 });
}
// the lineup in front of Chacha's house (the gali behind, dimmed)
const LINE_X = { bunty: 92, pappu: 206, dinky: 326, lalloo: 448 };
function lineup(c, t, L, o = {}) {
  inWorld(c, { x: 500, y: 640, z: 1.0 }, () => gali(c, t, { tod: 'dawn', car: 'gone', dry: 1 })); galiFx(c, t, { x: 500, y: 640, z: 1.0 }, { tod: 'dawn' });
  dim(c, 0.4);
  const ids = { bunty: 's20', pappu: 's21', dinky: 's22b', lalloo: 's23' }, hi = o.hi;
  const list = Object.entries(LINE_X).map(([w, x]) => {
    const isHi = hi === w, dimmed = hi && !isHi && !o.noDim;
    const talkIds = w === 'dinky' ? ['s22a', 's22b'] : [ids[w]];
    return { who: w, x, y: 840 + (isHi ? 20 : 0), s: isHi ? 1.55 : 1.3, dim: dimmed,
      o: { t, seed: x, expr: o.expr?.[w] || 'neutral', talk: L && !o.noTalk ? say(t, L, ...talkIds.filter(id => { try { return L.a(id) >= 0; } catch { return false; } })) : 0, pose: o.pose?.[w] || (w === 'lalloo' ? 'hold' : w === 'dinky' ? 'hold' : 'stand'), item: o.item?.[w] !== undefined ? o.item[w] : (w === 'dinky' ? 'camera' : w === 'lalloo' ? 'jalebi' : w === 'pappu' ? 'keys' : null), look: o.look?.[w], flip: o.flip?.[w] } };
  });
  list.sort((a, b) => a.y - b.y).forEach(p => { c.save(); if (p.dim) c.filter = 'brightness(45%) saturate(60%)'; if (o.back) { c.translate(W / 2, 700); c.scale(0.72, 0.72); c.translate(-W / 2, -840); } dude(c, p.x, p.y, p.s, CAST[p.who], p.o); c.restore(); });
}
// a recap tile icon
function tileIcon(c, kind, x, y, t) {
  if (kind === 'dry') { c.fillStyle = '#463e3a'; rr(c, x - 44, y - 30, 88, 60, 6); c.fill(); c.fillStyle = '#9a8c7a'; rr(c, x - 24, y - 22, 48, 44, 8); c.fill(); }
  if (kind === 'key') ghungrooKey(c, x, y - 14, 0.75, t, 0.5);
  if (kind === 'tracks') { c.fillStyle = '#5a4a3a'; rr(c, x - 44, y - 30, 88, 60, 6); c.fill(); c.strokeStyle = 'rgba(20,14,10,0.9)'; c.lineWidth = 7; for (const dx of [-14, 14]) { c.beginPath(); c.moveTo(x + dx, y - 26); c.lineTo(x + dx, y + 26); c.stroke(); } c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 32, y - 16); c.lineTo(x + 32, y + 18); c.moveTo(x + 24, y + 8); c.lineTo(x + 32, y + 20); c.lineTo(x + 40, y + 8); c.stroke(); }
  if (kind === 'taxi') { c.save(); c.translate(x, y + 18); c.scale(0.34, 0.34); taxi(c, 0, 0, 1); c.restore(); }
}

// ================================================================ the shots
const R = L => LS(L);
// ---- cold open: the empty spot, the key, the hook, the title
const O = LINES.open;
const openDraw = shotDraw(O, [
  [0, (c, t, L) => { const { A, B } = R(L), z = lerp(1.25, 1.0, E2(t, 0, B('c1'))); c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2 + 40); spotClose(c, t, { key: true, brick: 'moved', swing: 0.15 }); c.restore();
    htag(c, W / 2, 170, 'खटारा चोरी!', KK(t, A('c1') + 0.2, B('c1') + 3), { kind: 'red', size: 40 }); htag(c, W / 2, 790, 'और चाबी… यहीं!', KK(t, A('c1') + 2.4, B('c1') + 3), { kind: 'tape', size: 30 }); }],
  ['c3', (c, t, L) => { const { A, B } = R(L), cm = breath(mixCam(CAMS.CARW, CAMS.WIDE, E2(t, A('c3'), B('c3'))), t);
    inWorld(c, cm, () => { gali(c, t, { tod: 'dawn', car: 'gone', dry: 1, brick: 'moved', key: true }); people(c, [AT.chacha({ t, expr: 'shock', pose: 'face' }), AT.bunty({ t, expr: 'think' }), AT.dinky({ t, expr: 'nervous', pose: 'hold', item: 'camera' }), AT.pappu({ t, expr: 'smug', pose: 'hold', item: 'keys' }), AT.lalloo({ t, expr: 'worry' })]); });
    galiFx(c, t, cm, { tod: 'dawn' }); htag(c, W / 2, 190, 'चाचा से पहले पकड़ो!', KK(t, A('c3') + 1.2, B('c3') + 0.2), { kind: 'tape', size: 30 }); }],
  ['c4', (c, t, L) => { const { A } = R(L); titleCard(c, t, seg(t, A('c4') - 0.1, A('c4') + 1.2), { num: 2, sub: 'चाबी छोड़ गया चोर' }); }],
], { hard: ['c4'] });

// ---- chapter 1: the khatara
const C1 = LINES.ch1;
const ch1Draw = shotDraw(C1, [
  [0, (c, t, L) => { const { A, B } = R(L), cm = breath(mixCam(CAMS.WIDE, { x: 560, y: 640, z: 0.62 }, E2(t, 0, B('s1b'))), t);
    inWorld(c, cm, () => { gali(c, t, { tod: 'day' }); }); galiFx(c, t, cm, { tod: 'day' });
    const [tx, ty] = toS(cm, 120, 520), [bx, by] = toS(cm, 980, 860);
    htag(c, tx + 40, ty - 60, 'मेन रोड', KK(t, A('s1b'), L.dur), { kind: 'white', size: 22 }); htag(c, bx - 40, by + 30, 'बंद गली', KK(t, A('s1b') + 1.8, L.dur), { kind: 'red', size: 22 });
    const u = seg(t, A('s1b') + 0.6, A('s1b') + 2.0); if (u > 0) { c.save(); c.strokeStyle = GOLD; c.lineWidth = 7; c.lineCap = 'round'; c.setLineDash([12, 10]); const [x0, y0] = toS(cm, 200, ROAD(200, 140)), [x1, y1] = toS(cm, lerp(200, 940, u), ROAD(lerp(200, 940, u), 140)); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.restore(); }
    htag(c, W / 2, 200, 'ढलान ↘', KK(t, A('s1b') + 1.0, L.dur), { kind: 'tape', size: 30 }); }],
  ['s2a', (c, t, L) => { const { A, B } = R(L), cm = breath(mixCam(CAMS.CARW, CAMS.CAR, E2(t, A('s2a'), B('s2a'))), t);
    inWorld(c, cm, () => { gali(c, t, { tod: 'day', brick: 'at' }); people(c, [{ who: 'chacha', x: 600, y: ROAD(600, 150), s: 1.35, o: { t, pose: 'heart', expr: 'happy' } }]); }); galiFx(c, t, cm, { tod: 'day' });
    htag(c, W / 2, 190, 'नीली खटारा फ़िएट', KK(t, A('s2a') + 1.0, B('s2b') + 0.3), { kind: 'tape', size: 32 }); }],
  ['s3', (c, t, L) => { const { A, B } = R(L), u = E2(t, A('s3') + 0.5, B('s3') + 0.3), cm = breath(CAMS.CARW, t);
    inWorld(c, cm, () => { gali(c, t, { tod: 'day', car: { x: lerp(470, 430, u), shake: 0.3 } }); people(c, [{ who: 'bunty', x: lerp(610, 570, u), y: ROAD(600, 92), s: 1.2, o: { t, pose: 'hold2', expr: 'angry' } }, { who: 'pappu', x: lerp(660, 620, u), y: ROAD(650, 100), s: 1.2, o: { t, pose: 'hold2', expr: 'worry' } }]); }); galiFx(c, t, cm, { tod: 'day' });
    htag(c, W / 2, 190, ['1', 'बिना धक्के के स्टार्ट नहीं'], KK(t, A('s3'), B('s3') + 0.3), { kind: 'white', size: 28, cols: [RED, NAV] }); }],
  ['s4', (c, t, L) => { const { A, B } = R(L), cm = breath(CAMS.CARW, t), sh = seg(t, A('s4') + 1.0, A('s4') + 1.3);
    inWorld(c, cm, () => { gali(c, t, { tod: 'day', car: { x: 470, shake: sh * 1.4, smoke: sh, loud: sh } }); people(c, [{ who: 'chacha', x: 600, y: ROAD(600, 150), s: 1.35, o: { t, pose: 'cheer', expr: 'happy' } }]); }); galiFx(c, t, cm, { tod: 'day' });
    if (sh > 0) { c.save(); c.translate(Math.sin(t * 50) * 3 * sh, 0); txt(c, 'भड़-भड़-भड़!', W / 2, 330, 44, '#ffffff', { ol: NAV }); c.restore(); }
    htag(c, W / 2, 190, ['2', 'पूरा मोहल्ला जाग जाता है'], KK(t, A('s4'), B('s4') + 0.3), { kind: 'white', size: 28, cols: [RED, NAV] }); }],
  ['s5a', (c, t, L) => { const { A, B } = R(L); keyClose(c, t, 0.5 + 0.5 * Math.sin(t * 2)); htag(c, W / 2, 170, ['3', 'चाबी हमेशा गाड़ी में'], KK(t, A('s5a'), B('s5a') + 0.2), { kind: 'white', size: 28, cols: [RED, NAV] }); }],
  ['s5b', (c, t, L) => { const { A } = R(L), cm = breath(CAMS.CAR, t); inWorld(c, cm, () => { gali(c, t, { tod: 'day' }); people(c, [{ who: 'chacha', x: 600, y: ROAD(600, 150), s: 1.35, o: { t, pose: 'shrug', expr: 'smug', talk: say(t, L, 's5b') } }]); }); galiFx(c, t, cm, { tod: 'day' });
    htag(c, W / 2, 190, 'कौन चुराएगा?', KK(t, A('s5b') + 0.2, L.b('s5b') + 0.4), { kind: 'tape', size: 34 }); }],
  ['s6', (c, t, L) => { const { A, B } = R(L), cm = breath(mixCam(CAMS.CAR, { x: 380, y: 720, z: 2.4 }, E2(t, A('s6'), A('s6') + 1.4)), t); inWorld(c, cm, () => { gali(c, t, { tod: 'day', brick: 'at' }); }); galiFx(c, t, cm, { tod: 'day' });
    const [bx, by] = toS(cm, 356, ROAD(356, 74)); c.strokeStyle = '#ff2a2a'; c.lineWidth = 5; c.beginPath(); c.ellipse(bx, by, 50 * seg(t, A('s6') + 1.4, A('s6') + 1.8), 40 * seg(t, A('s6') + 1.4, A('s6') + 1.8), 0, 0, Math.PI * 2); c.stroke();
    htag(c, W / 2, 200, 'ईंट', KK(t, A('s6') + 1.6, B('s6') + 0.3), { kind: 'red', size: 34 }); }],
  ['s7', (c, t, L) => { const { A, B } = R(L), stop = t < A('s8a') ? 0 : t < A('s8b') ? 1 : t < A('s8c') ? 2 : 3, tgt = [CAMS.DEAD, CAMS.BUNTY, CAMS.STUDIO, CAMS.GARAGE][stop];
    const prev = [CAMS.MID, CAMS.DEAD, CAMS.BUNTY, CAMS.STUDIO][stop], st0 = [A('s7'), A('s8a'), A('s8b'), A('s8c')][stop], cm = breath(mixCam(prev, tgt, E2(t, st0 - 0.1, st0 + 0.7)), t);
    inWorld(c, cm, () => { gali(c, t, { tod: 'day' }); people(c, [stop === 1 && { who: 'bunty', x: 712, y: ROAD(712, 120), s: 1.15, o: { t, expr: 'grin' } }, stop === 2 && { who: 'dinky', x: 840, y: ROAD(840, 130), s: 1.15, o: { t, expr: 'smile', pose: 'hold', item: 'camera' } }, stop === 3 && { who: 'pappu', x: 960, y: ROAD(960, 130), s: 1.15, o: { t, expr: 'smug', pose: 'hold', item: 'keys' } }]); }); galiFx(c, t, cm, { tod: 'day' });
    if (stop > 0) suspectCard(c, 440, 300, ['bunty', 'dinky', 'pappu'][stop - 1], ['A', 'C', 'B'][stop - 1], seg(t, st0 - 0.1, st0 + 0.3), { t });
    if (stop === 1) htag(c, 150, 760, 'पतला गेट', KK(t, A('s8a') + 0.4, A('s8b')), { kind: 'white', size: 22 }); void B; }],
  ['s9a', (c, t, L) => { const { A, B } = R(L), cm = breath(mixCam(CAMS.MID, CAMS.CORNER, E2(t, A('s9a'), A('s9a') + 1.2)), t);
    inWorld(c, cm, () => { gali(c, t, { tod: 'day' }); people(c, [AT.lalloo({ t, pose: 'hold', item: 'jalebi', expr: t > A('s9b') ? 'nervous' : 'grin' })]); }); galiFx(c, t, cm, { tod: 'day' });
    suspectCard(c, 440, 300, 'lalloo', 'D', seg(t, A('s9a') + 0.6, A('s9a') + 1.0), { t }); htag(c, W / 2, 170, 'पिछले केस वाला!', KK(t, A('s9b') + 0.3, B('s9b') + 0.4), { kind: 'red', size: 28 }); }],
  ['s10a', (c, t, L) => { const { A, B } = R(L), cm = breath(CAMS.CAR, t), off = t > A('s10b') + 0.6;
    inWorld(c, cm, () => { gali(c, t, { tod: 'eve' }); people(c, [{ who: 'pappu', x: 420, y: ROAD(420, 160), s: 1.3, o: { t, pose: off ? 'hold' : 'point', item: off ? 'notes' : null, expr: 'sly', talk: say(t, L, 's10b') } }, { who: 'chacha', x: 590, y: ROAD(590, 160), s: 1.35, o: { t, pose: t > A('s10c') ? 'finger' : 'fold', flip: true, expr: t > A('s10c') ? 'angry' : 'sure', talk: say(t, L, 's10c') } }]); }); galiFx(c, t, cm, { tod: 'eve' });
    htag(c, W / 2, 180, 'कल शाम', KK(t, A('s10a'), A('s10b')), { kind: 'white', size: 28 }); htag(c, W / 2, 180, '₹5000 में खटारा?', KK(t, A('s10b') + 0.8, A('s10c')), { kind: 'tape', size: 30 }); htag(c, W / 2, 180, 'विंटेज है!', KK(t, A('s10c') + 0.5, B('s10c') + 0.4), { kind: 'red', size: 34 }); }],
  ['s11', (c, t, L) => { const { A } = R(L), cm = breath(mixCam(CAMS.WIDE, CAMS.HOUSE, E2(t, A('s11'), A('s11') + 2)), t); inWorld(c, cm, () => { gali(c, t, { tod: 'night' }); }); galiFx(c, t, cm, { tod: 'night', rain: true, windows: true }); }],
  ['s12', (c, t, L) => { const { A, B } = R(L), stop = A('s12') + (B('s12') - A('s12')) * 0.55; tinRoof(c, t, 1 - seg(t, stop, stop + 0.4), { mins: lerp(170, 180, seg(t, A('s12'), stop)), awake: seg(t, stop + 0.4, stop + 0.8) }); }],
  ['s13', (c, t, L) => { const { A, B } = R(L), gone = t > A('s14') - 0.1, cm = breath(gone ? mixCam(CAMS.CARW, CAMS.CAR, E2(t, A('s14'), A('s14') + 0.4)) : CAMS.HOUSE, t);
    inWorld(c, cm, () => { gali(c, t, { tod: 'dawn', car: 'gone', dry: 1, brick: 'moved', key: true }); people(c, [{ who: 'chacha', x: gone ? 540 : 434, y: gone ? ROAD(540, 150) : ROAD(434, 30), s: 1.35, o: { t, expr: gone ? 'shock' : 'smile', pose: gone ? 'face' : 'stand', item: gone ? null : null } }]); }); galiFx(c, t, cm, { tod: 'dawn' });
    htag(c, W / 2, 190, 'सुबह 6:00', KK(t, A('s13') + 0.3, A('s14')), { kind: 'white', size: 30 }); stamp(c, W / 2, 230, 'ग़ायब!', seg(t, A('s14') + 0.2, A('s14') + 0.5), { size: 60 }); void B; }],
  ['s15a', (c, t, L) => { const { A, B } = R(L); spotClose(c, t, { dry: 1, outline: seg(t, A('s15a') + 1.2, A('s15a') + 1.8), brick: 'moved', key: seg(t, A('s15c') + 0.3, A('s15c') + 0.6) });
    htag(c, W / 2, 140, 'सूखा निशान', KK(t, A('s15a') + 1.4, A('s15b')), { kind: 'tape', size: 30 }); htag(c, W / 2, 140, 'ईंट हटी हुई', KK(t, A('s15b') + 0.2, A('s15c')), { kind: 'white', size: 28 });
    htag(c, W / 2, 140, 'घुंघरू वाली चाबी!', KK(t, A('s15c') + 0.6, B('s15c') + 0.4), { kind: 'red', size: 30 }); }],
  ['s16', (c, t, L) => { const { A, B } = R(L); backdrop(c, '#2a2030', '#ffcf7a', 0.25); const k = seg(t, A('s16') + 0.4, A('s16') + 1.6);
    dude(c, W / 2, 1080, 3.4, CAST.chacha, { t, pose: k < 0.7 ? 'hold' : 'finger', item: k < 0.7 ? 'keys' : null, expr: k < 0.7 ? 'sure' : 'sly', glint: seg(t, A('s16') + 1.6, A('s16') + 1.9) });
    htag(c, W / 2, 200, ['चाबी वाली बात,', 'किसी को नहीं बताई!'], KK(t, A('s16') + 1.8, L.dur), { kind: 'tape', size: 30 }); txt(c, '🤫', 420, 330, 60 * seg(t, A('s16') + 2, A('s16') + 2.3)); void B; }],
], { chapter: [1, 'खटारा'], hard: ['s5a', 's11', 's12', 's13', 's15a', 's16'] });

// ---- chapter 2: the four statements
const C2 = LINES.ch2;
const ch2Draw = shotDraw(C2, [
  [0, (c, t, L) => { const { A } = R(L), cm = breath(mixCam(CAMS.CARW, CAMS.CAR, E2(t, 0, A('s17') + 0.6)), t);
    inWorld(c, cm, () => { gali(c, t, { tod: 'dawn', car: 'gone', dry: 1, brick: 'moved' }); people(c, [AT.chacha({ t, pose: 'finger', expr: 'angry', talk: say(t, L, 's17') })]); }); galiFx(c, t, cm, { tod: 'dawn' }); }],
  ['s19', (c, t, L) => { const { A } = R(L); lineup(c, t, L, { back: true, noTalk: true }); c.save(); dude(c, 400, 1080, 2.5, CAST.chacha, { t, pose: 'fold', expr: 'sure', talk: say(t, L, 's19') }); c.restore();
    htag(c, W / 2, 200, 'रात 3 बजे के बाद, कहाँ थे?', KK(t, A('s19'), L.b('s19') + 0.5), { kind: 'tape', size: 26 }); }],
  ['s20', (c, t, L) => { const { A, B } = R(L); const hi = t < A('s21') - 0.1 ? 'bunty' : t < A('s22a') - 0.1 ? 'pappu' : t < A('s23') - 0.1 ? 'dinky' : 'lalloo';
    lineup(c, t, L, { hi, pose: { bunty: 'shrug', pappu: 'hold', lalloo: 'heart' }, expr: { dinky: t > A('s22b') ? 'smile' : 'neutral' } });
    const id = { bunty: 's20', pappu: 's21', dinky: 's22a', lalloo: 's23' }[hi], end = hi === 'dinky' ? B('s22b') : B(id);
    sayCard(c, LINE_X[hi], 540, ALIBI[hi], KK(t, A(id), end + 0.25), ALIBI[hi].length > 2 ? 19 : 22); }],
  ['s24a', (c, t, L) => { const { A } = R(L); board(c, t, seg(t, A('s24a') - 0.2, A('s24a') + 0.8), { stk: 1, st: { bunty: '?', pappu: '?', dinky: '?', lalloo: '?' } });
    htag(c, W / 2, 110, 'कब? कैसे?', KK(t, A('s24b'), L.dur), { kind: 'red', size: 32 }); }],
], { chapter: [2, 'चार बयान'], hard: ['s19', 's24a'] });

// ---- chapter 3: the dry patch (riddle 1)
const C3 = LINES.ch3;
const ch3Draw = shotDraw(C3, [
  [0, (c, t, L) => { const { A } = R(L), pts = t > A('s26');
    lineup(c, t, L, { hi: 'lalloo', noTalk: true, expr: { lalloo: 'nervous', bunty: pts ? 'angry' : 'think', pappu: 'sly', dinky: 'think' }, pose: pts ? { bunty: 'point', pappu: 'point', dinky: 'point' } : {}, flip: { bunty: false }, item: pts ? { pappu: null, dinky: null } : {}, look: { bunty: [0.8, 0], pappu: [0.8, 0], dinky: [0.8, 0] } });
    c.save(); dude(c, 92, 840, 1.3, CAST.bunty, { t, pose: pts ? 'point' : 'stand', expr: pts ? 'angry' : 'think', talk: say(t, L, 's26'), look: [0.8, 0] }); c.restore();
    htag(c, W / 2, 200, 'एक बार का चोर…', KK(t, A('s26'), L.b('s26') + 0.3), { kind: 'red', size: 30 }); }],
  ['s27a', (c, t, L) => { const { A, B } = R(L); spotClose(c, t, { dry: 1, outline: seg(t, A('s27b'), A('s27b') + 0.6), brick: 'moved', key: false });
    htag(c, W / 2, 140, ['गीली सड़क पर,', 'सूखा निशान'], KK(t, A('s27b') + 0.3, B('s27b') + 0.4), { kind: 'tape', size: 28 }); }],
  ['s28', (c, t, L) => { const { A, B } = R(L); spotClose(c, t, { dry: 1, outline: 1, brick: 'moved' }); dim(c, 0.35);
    riddleBadge(c, t, A('t1'), 5, 'पहेली 1', seg(t, A('s28') + 0.2, A('s28') + 0.6) * (1 - seg(t, B('t1') - 0.1, B('t1') + 0.1)), 160);
    htag(c, W / 2, 360, ['बारिश थमने से', 'पहले?  या  बाद?'], seg(t, A('s29a'), A('s29a') + 0.3) * (1 - seg(t, B('t1') - 0.1, B('t1') + 0.1)), { kind: 'white', size: 30 }); }],
  ['s30', (c, t, L) => { const { A } = R(L); backdrop(c, '#2a1430', '#ff5a5a', 0.3);
    dude(c, W / 2, 1120, 3.4, CAST.chacha, { t, pose: 'finger', expr: 'smug', glint: seg(t, A('s30') + 0.1, A('s30') + 0.3), talk: say(t, L, 's30') }); htag(c, W / 2, 220, 'बाद में!', seg(t, A('s30'), A('s30') + 0.25), { kind: 'red', size: 52 }); }],
  ['s31a', (c, t, L) => { const { A, B } = R(L); dryLesson(c, t, seg(t, A('s31a'), B('s31b') - 0.4)); htag(c, W / 2, 820, '3 बजे के बाद!', KK(t, A('s31b') + 1.2, B('s31b') + 0.4), { kind: 'red', size: 36 }); }],
  ['s32', (c, t, L) => { const { A, B } = R(L), cm = breath(mixCam({ x: 200, y: 640, z: 1.2 }, CAMS.CORNER, E2(t, A('s32'), A('s32') + 1.5)), t);
    inWorld(c, cm, () => { gali(c, t, { tod: 'night' }); people(c, [AT.lalloo({ t, pose: 'hold', item: 'ladle', expr: t > A('s33') ? 'sure' : 'smile', talk: say(t, L, 's33') }), { P: DOODH, x: 250, y: ROAD(250, 150), s: 1.2, o: { t, pose: 'hold', item: 'jalebi', expr: 'happy', flip: true } }]);
      c.save(); c.translate(318, ROAD(318, 150)); c.strokeStyle = '#2a2a32'; c.lineWidth = 4; circ(c, -30, -22, 22); c.stroke(); circ(c, 40, -22, 22); c.stroke(); c.beginPath(); c.moveTo(-30, -22); c.lineTo(0, -60); c.lineTo(40, -22); c.moveTo(0, -60); c.lineTo(30, -64); c.stroke(); for (const dx of [-14, 18]) cel(c, () => rr(c, dx - 10, -92, 20, 30, 4), '#c0c4cc', '#9098a2', [0, 1], 2); c.restore(); });
    galiFx(c, t, cm, { tod: 'night', stallLit: true }); htag(c, W / 2, 180, 'रात 3:00 से', KK(t, A('s32') + 0.4, A('s33')), { kind: 'white', size: 30 }); htag(c, W / 2, 180, ['कोई गाड़ी', 'ऊपर नहीं आई'], KK(t, A('s33') + 1.2, B('s33') + 0.4), { kind: 'tape', size: 28 }); }],
  ['s34a', (c, t, L) => { const { A } = R(L); board(c, t, 1, { st: { lalloo: 'CLEARED' }, stk: seg(t, A('s34a'), A('s34a') + 0.3), dim: { lalloo: true } });
    htag(c, W / 2, 110, ['ऊपर नहीं गई,', 'तो गई कहाँ?'], KK(t, A('s34b'), L.dur), { kind: 'red', size: 28 }); }],
], { chapter: [3, 'सूखा निशान'], hard: ['s27a', 's30', 's31a', 's32', 's34a'] });

// ---- chapter 4: the ghungroo (riddle 2), the tracks, the dead end
const C4 = LINES.ch4;
const ch4Draw = shotDraw(C4, [
  [0, (c, t, L) => { const { A, B } = R(L), cm = breath(CAMS.HOUSE, t);
    inWorld(c, cm, () => { gali(c, t, { tod: 'night', car: t < A('s36b') ? { x: 470, shake: 1, smoke: 1, loud: 1 } : 'parked' }); }); galiFx(c, t, cm, { tod: 'night', windows: t < A('s36b') });
    if (t < A('s36b')) { c.save(); c.translate(Math.sin(t * 50) * 3, 0); txt(c, 'भड़-भड़-भड़!', W / 2, 330, 44, '#ffffff', { ol: NAV }); c.restore(); }
    else htag(c, W / 2, 300, 'सन्नाटा… 🤫', KK(t, A('s36b') + 0.2, L.dur), { kind: 'white', size: 32 }); void B; }],
  ['s37a', (c, t, L) => { const { A, B } = R(L); spotClose(c, t, { dry: 1, brick: 'moved', key: true }); dim(c, 0.35);
    riddleBadge(c, t, A('t2'), 5, 'पहेली 2', seg(t, A('s37a') + 0.2, A('s37a') + 0.6) * (1 - seg(t, B('t2') - 0.1, B('t2') + 0.1)), 160);
    htag(c, W / 2, 360, ['चोर चाबी', 'क्यों छोड़ गया?'], seg(t, A('s37a') + 0.4, A('s37a') + 0.7) * (1 - seg(t, B('t2') - 0.1, B('t2') + 0.1)), { kind: 'white', size: 32 }); }],
  ['s38', (c, t, L) => { const { A, B } = R(L), sw = seg(t, A('s38') + 0.3, A('s38') + 0.6); keyClose(c, t, sw, { jingle: sw }); if (t > A('s39')) { c.save(); dude(c, 120, 1060, 2.4, CAST.chacha, { t, pose: 'finger', expr: 'smug', talk: say(t, L, 's39') }); c.restore(); }
    htag(c, W / 2, 170, ['घुंघरू जगा देते!'], KK(t, A('s39') + 1.0, B('s39') + 0.3), { kind: 'tape', size: 30 }); }],
  ['s40a', (c, t, L) => { const { A, B } = R(L), cm = breath({ x: 470, y: 650, z: 1.3 }, t), op = seg(t, A('s40b'), A('s40b') + 0.4), fall = seg(t, A('s40b') + 1.4, A('s40b') + 2.2), roll = E2(t, A('s40c') + 1.2, B('s40c') + 0.3);
    inWorld(c, cm, () => { gali(c, t, { tod: 'night', car: { x: lerp(470, 760, roll), open: op > 0 && roll < 0.05 }, brick: t > A('s40c') + 0.4 ? 'moved' : 'at' });
      if (roll < 0.05 && t > A('s40b') - 0.2) { c.save(); c.filter = 'brightness(0)'; dude(c, 380, ROAD(380, 120), 1.2, CAST.dinky, { t, pose: 'hold' }); c.restore(); txt(c, '?', 380, ROAD(380, -100), 50, '#ffffff', { ol: NAV }); }
      if (fall > 0) { const kx = lerp(400, 430, fall), ky = lerp(ROAD(400, -30), ROAD(430, 66), ease.in(fall)); ghungrooKey(c, kx, ky, 0.4, t, 1 - fall); } });
    galiFx(c, t, cm, { tod: 'night' }); jingle(c, 220, 460, KK(t, A('s40b') + 0.3, A('s40b') + 1.4), t);
    htag(c, W / 2, 170, ['चलाई नहीं,', 'धकेली गई!'], KK(t, A('s40a') + 0.4, A('s40b')), { kind: 'tape', size: 32 }); htag(c, W / 2, 170, 'चुपचाप, ढलान पर ↘', KK(t, A('s40c') + 1.0, B('s40c') + 0.4), { kind: 'white', size: 28 }); }],
  ['s41', (c, t, L) => { const { A, B } = R(L), u = E2(t, A('s41'), B('s41')), cm = breath(mixCam(CAMS.CARW, CAMS.DEAD, u), t);
    inWorld(c, cm, () => { gali(c, t, { tod: 'dawn', car: 'gone', dry: 1, brick: 'moved', tracks: u }); }); galiFx(c, t, cm, { tod: 'dawn' });
    htag(c, W / 2, 190, 'टायर के निशान ↘', KK(t, A('s41') + 0.6, B('s41') + 0.3), { kind: 'tape', size: 30 }); }],
  ['s42', (c, t, L) => { const { A } = R(L); backdrop(c, '#1c2440', '#ffcf7a', 0.25); dude(c, W / 2, 1080, 3.2, CAST.chacha, { t, pose: 'point', expr: 'sure', talk: say(t, L, 's42'), glint: seg(t, A('s42') + 0.8, A('s42') + 1.1) });
    htag(c, W / 2, 200, ['खटारा अभी भी', 'इसी गली में!'], KK(t, A('s42') + 0.8, L.b('s42') + 0.4), { kind: 'red', size: 32 }); }],
  ['s44a', (c, t, L) => { const { A } = R(L); gateCompare(c, t, seg(t, A('s44c') - 0.2, A('s44c') + 1.0), L); if (t > A('s44c') + 1.2) stamp(c, W / 2, 170, 'बंटी बाहर', 1, { size: 40, col: '#6a7a8a' }); }],
  ['s45a', (c, t, L) => { const { A, B } = R(L), cm = breath(mixCam(CAMS.DEAD, { x: 940, y: 720, z: 1.4 }, E2(t, A('s45b'), A('s45b') + 1.5)), t);
    inWorld(c, cm, () => { gali(c, t, { tod: 'dawn', car: 'gone', tracks: 1, taxi: true }); }); galiFx(c, t, cm, { tod: 'dawn' });
    const [ex, ey] = toS(cm, 820, ROAD(820, 68)); const cr = seg(t, A('s45b') + 1.4, A('s45b') + 1.9); if (cr > 0) { c.strokeStyle = '#ff2a2a'; c.lineWidth = 5; c.beginPath(); c.ellipse(ex, ey, 60 * cr, 40 * cr, 0, 0, Math.PI * 2); c.stroke(); }
    htag(c, W / 2, 180, ['डिंकी का स्टूडियो?', 'या पप्पू का गैराज?'], KK(t, A('s45a') + 0.3, A('s45b')), { kind: 'white', size: 28 }); htag(c, W / 2, 180, 'निशान ख़त्म…', KK(t, A('s45b') + 1.6, A('s45c')), { kind: 'red', size: 30 });
    htag(c, W / 2, 180, '₹5000… पुर्ज़े!', KK(t, A('s45c') + 0.4, A('s45d')), { kind: 'tape', size: 30 }); void B; }],
  ['s45d', (c, t, L) => { const { A } = R(L), pr = t > A('s46');
    lineup(c, t, L, { hi: 'pappu', noTalk: true, expr: { pappu: pr ? 'angry' : 'shock', bunty: 'angry', dinky: 'smug', lalloo: 'angry' }, pose: { pappu: pr ? 'shrug' : 'stand', bunty: 'point', dinky: 'point', lalloo: 'point' }, item: { pappu: null, dinky: null, lalloo: null }, flip: { dinky: true, lalloo: true }, look: { bunty: [0.8, 0], dinky: [-0.8, 0], lalloo: [-0.8, 0] } });
    c.save(); c.translate(0, 0); c.restore(); stamp(c, W / 2, 230, 'पप्पू?', seg(t, A('s45d') + 0.3, A('s45d') + 0.6), { size: 50 });
    if (pr) { c.save(); rr(c, 300, 470, 220, 150, 12); c.clip(); c.translate(300, 470); c.scale(220 / W, 220 / W); tracksClose(c, t, {}); c.restore(); c.strokeStyle = '#fff'; c.lineWidth = 4; rr(c, 300, 470, 220, 150, 12); c.stroke(); } }],
], { chapter: [4, 'घुंघरू'], hard: ['s37a', 's38', 's40a', 's42', 's44a', 's45d'] });

// ---- chapter 5: the statements again (riddle 3)
const C5 = LINES.ch5;
const ch5Draw = shotDraw(C5, [
  [0, (c, t, L) => { const { A } = R(L); board(c, t, seg(t, A('s47') - 0.2, A('s47') + 1.0), { st: { bunty: 'CLEARED', lalloo: 'CLEARED' }, stk: 1, dim: { bunty: true, lalloo: true } }); }],
  ['s48a', (c, t, L) => { const { A, B } = R(L); backdrop(c, '#2a2030', '#ffcf7a', 0.25); dude(c, W / 2, 1080, 3.4, CAST.chacha, { t, pose: 'hold', item: 'keys', expr: 'sly' });
    htag(c, W / 2, 200, ['चाबी मिली है,', 'ये किसी को नहीं पता'], KK(t, A('s48a') + 0.4, B('s48a') + 0.3), { kind: 'tape', size: 30 }); }],
  ['s48b', (c, t, L) => { const { A, B } = R(L), z = lerp(1, 1.06, E2(t, A('s48b'), B('t3'))); c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2); board(c, t, 1, { st: { bunty: 'CLEARED', lalloo: 'CLEARED' }, stk: 1, dim: { bunty: true, lalloo: true } }); c.restore();
    riddleBadge(c, t, A('t3'), 5, 'पहेली 3', seg(t, A('s49') - 0.1, A('s49') + 0.3) * (1 - seg(t, B('t3') - 0.1, B('t3') + 0.1)), 110);
    htag(c, W / 2, 120, 'जो सिर्फ़ चोर जानता था…', KK(t, A('s48b') + 0.5, A('s49')), { kind: 'red', size: 26 }); }],
], { chapter: [5, 'बयान में झोल'], hard: ['s48a', 's48b'] });

// ---- chapter 6: your turn
const C6 = LINES.ch6;
const TILES = [['dry', 'सूखा निशान'], ['key', 'घुंघरू वाली चाबी'], ['tracks', 'ढलान के निशान'], ['taxi', 'टैक्सी के टायर']];
const ch6Draw = shotDraw(C6, [
  [0, (c, t, L) => { const { A } = R(L), ws = L.words('s51'); backdrop(c, '#141c38', '#ffcf7a', 0.2); dude(c, W / 2, 1060, 3.0, CAST.chacha, { t, pose: 'fold', expr: 'smug', look: [0, 0] });
    TILES.forEach(([k, s], i) => { const t0 = A('s51') + (ws.length >= 8 ? ws[[0, 2, 5, 9][i]]?.t ?? i * 1.0 : i * 1.0) - 0.05, kk = seg(t, t0, t0 + 0.3); if (kk <= 0) return; const x = 140 + (i % 2) * 260, y = 230 + Math.floor(i / 2) * 170;
      c.save(); c.translate(x, y); const sc = ease.back(clamp(kk)); c.scale(sc, sc); rr(c, -115, -70, 230, 140, 14); c.fillStyle = PAPER; c.fill(); c.lineWidth = 3; c.strokeStyle = GOLD; c.stroke(); tileIcon(c, k, 0, -14, t); txt(c, s, 0, 46, 20, NAV); c.restore(); }); }],
  ['s52a', (c, t, L) => { const { A, B } = R(L); backdrop(c); txt(c, 'चोर कौन?', W / 2, 170, 54, GOLD, { ol: NAV });
    const ws = L.words('s52b'), o = [1, 3, 5, 7].map((wi, j) => A('s52b') + (ws[wi - 1] ? ws[wi - 1].t : (B('s52b') - A('s52b')) * j * 0.25) - 0.05);
    ['bunty', 'pappu', 'dinky', 'lalloo'].forEach((w, i) => suspectCard(c, 150 + (i % 2) * 240, 370 + Math.floor(i / 2) * 240, w, 'ABCD'[i], seg(t, o[i] - 0.1, o[i] + 0.2), { t, w: 180, h: 210 })); }],
  ['s53a', (c, t, L) => { const { A } = R(L); backdrop(c, '#0e1430', '#3a4a8a', 0.4);
    htag(c, W / 2, 210, ['बोनस सवाल:', 'खटारा अभी कहाँ है?'], seg(t, A('s53a'), A('s53a') + 0.3), { kind: 'tape', size: 32 });
    for (let i = 0; i < 4; i++) { const p = seg(t, A('s53b') + i * 0.18, A('s53b') + i * 0.18 + 0.3); if (p <= 0) continue; const [x, y] = [[130, 450], [380, 500], [150, 600], [400, 640]][i];
      c.save(); c.translate(x, y); c.scale(ease.back(p), ease.back(p)); rr(c, -90, -32, 180, 64, 16); c.fillStyle = '#fff'; c.fill(); for (let j = 0; j < 3; j++) { circ(c, -24 + j * 24, -Math.max(0, Math.sin(t * 8 - j)) * 4, 6); c.fillStyle = NAV; c.fill(); } c.restore(); }
    htag(c, W / 2, 790, 'कमेंट में लिखिए 👇', seg(t, A('s53b'), A('s53b') + 0.3), { kind: 'red', size: 30 }); }],
  ['s54', (c, t, L) => { const { A, B } = R(L); backdrop(c, '#0e1430', '#3a4a8a', 0.3); const step = (B('s54') - A('s54')) / 3, n = 3 - Math.min(2, Math.max(0, Math.floor((t - A('s54')) / step)));
    const ph = ((t - A('s54')) % step) / step; txt(c, String(n), W / 2, 480, 220 * (1.2 - 0.2 * ease.out(clamp(ph * 3))), GOLD, { en: true, ol: NAV }); txt(c, 'जवाब में…', W / 2, 250, 40, '#fff'); }],
], { chapter: [6, 'आपकी बारी'], hard: ['s52a', 's53a', 's54'] });

// ---- chapter 7: the reveal
const C7 = LINES.ch7;
const ch7Draw = shotDraw(C7, [
  [0, (c, t, L) => { const { A } = R(L); backdrop(c); suspectCard(c, W / 2, 420, 'pappu', 'B', seg(t, A('s55'), A('s55') + 0.3), { t, w: 240, h: 290, expr: 'worry' }); htag(c, W / 2, 720, 'सबका जवाब: पप्पू?', KK(t, A('s55') + 0.5, L.dur), { kind: 'red', size: 30 }); }],
  ['s56a', (c, t, L) => { const { A, B } = R(L); tracksClose(c, t, { circle: seg(t, A('s56a') + 1.6, A('s56a') + 2.4) }); htag(c, W / 2, 240, 'टैक्सी बाद में आई', KK(t, A('s56b') + 0.3, B('s56b') + 0.4), { kind: 'tape', size: 28 }); }],
  ['s57', (c, t, L) => { const { A, B } = R(L), cm = breath(CAMS.CORNER, t);
    inWorld(c, cm, () => { gali(c, t, { tod: 'night' }); people(c, [AT.lalloo({ t, pose: 'hold', item: 'ladle', expr: 'sure' })]); }); galiFx(c, t, cm, { tod: 'night', stallLit: true });
    htag(c, W / 2, 180, ['3 बजे के बाद', 'कोई गाड़ी बाहर नहीं'], KK(t, A('s57') + 0.4, A('s57') + (B('s57') - A('s57')) * 0.55), { kind: 'white', size: 28 });
    htag(c, W / 2, 180, ['पप्पू रात भर', 'गली के बाहर था'], KK(t, A('s57') + (B('s57') - A('s57')) * 0.55, B('s57') + 0.3), { kind: 'tape', size: 28 }); }],
  ['s58', (c, t, L) => { const { A } = R(L); backdrop(c); suspectCard(c, W / 2, 420, 'pappu', 'B', 1, { t, w: 240, h: 290, st: 'CLEARED', stk: seg(t, A('s58') + 0.3, A('s58') + 0.6), expr: 'happy' });
    c.save(); dude(c, 430, 1050, 2.0, CAST.chacha, { t, pose: 'finger', expr: 'sure', talk: say(t, L, 's58') }); c.restore(); }],
  ['s59', (c, t, L) => { const { A, B } = R(L); backdrop(c, '#2a1430', '#ff5a5a', 0.25); const spk = t > A('s60');
    dude(c, 150, 1010, 2.6, CAST.chacha, { t, pose: spk ? 'point' : 'fold', expr: t > A('s61') ? 'angry' : 'sure', talk: say(t, L, 's60', 's61'), glint: seg(t, A('s61') + 2, A('s61') + 2.3) });
    dude(c, 410, 990, 2.4, CAST.dinky, { t, pose: t > A('s62') ? 'face' : 'hold', item: t > A('s62') ? null : 'camera', flip: true, expr: t > A('s61') + 1.5 ? 'nervous' : 'smile' });
    htag(c, W / 2, 160, ['"बिना चाबी के…"'], KK(t, A('s60') + 0.6, A('s61')), { kind: 'white', size: 32 });
    htag(c, W / 2, 160, ['चाबी गाड़ी में नहीं थी,', 'तुम्हें कैसे पता?'], KK(t, A('s61') + 2.4, B('s62') + 0.3), { kind: 'red', size: 28 }); void B; }],
  ['s63', (c, t, L) => { const { A, B } = R(L); studio(c, t, { shutter: 1 - E2(t, A('s63') + 0.6, A('s64') + 0.4), couple: t > A('s65') - 0.1, flowers: 1, flash: (t > A('s65') && (t - A('s65')) % 1.4 < 0.1) ? 0.6 : 0 });
    if (t > A('s66') - 0.1) { c.save(); dude(c, 470, 1000, 1.9, CAST.dinky, { t, pose: 'shrug', expr: t > A('s67') ? 'grin' : 'nervous', flip: true, talk: say(t, L, 's66', 's67') }); c.restore(); }
    htag(c, W / 2, 110, 'खटारा मिल गई!', KK(t, A('s64') + 0.6, A('s65') + 0.4), { kind: 'tape', size: 34 }); htag(c, W / 2, 110, 'पोस्ट वेडिंग शूट 📸', KK(t, A('s66') + 1.0, B('s67') + 0.4), { kind: 'white', size: 28 }); void B; }],
], { chapter: [7, 'झोल खुलता है'], hard: ['s56a', 's57', 's58', 's59', 's63'] });

// ---- chapter 8: the verdict, the poll, the next case
const C8 = LINES.ch8;
const ch8Draw = shotDraw(C8, [
  [0, (c, t, L) => { const { A } = R(L); studio(c, t, { couple: true, coupleExpr: 'shock' }); dim(c, 0.3); c.save(); dude(c, 160, 1040, 2.5, CAST.chacha, { t, pose: 'finger', expr: 'sure', talk: say(t, L, 's68') }); dude(c, 430, 1010, 2.0, CAST.dinky, { t, pose: 'face', expr: 'sad', flip: true }); c.restore();
    stamp(c, W / 2, 200, 'बिना पूछे = चोरी', seg(t, A('s68') + 1.2, A('s68') + 1.5), { size: 34 }); }],
  ['s69', (c, t, L) => { const { A, B } = R(L), cm = breath(CAMS.CAR, t);
    inWorld(c, cm, () => { gali(c, t, { tod: 'day', brick: 'at' }); people(c, [{ who: 'dinky', x: 520, y: ROAD(520, 120), s: 1.25, o: { t, pose: 'wipe', expr: 'sad' } }]);
      cel(c, () => rr(c, 560, ROAD(560, 118) - 30, 30, 30, 4), '#3a7ac8', '#2a5a98', [0, 1], 2); c.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 9; i++) { const ph = (t * 0.6 + i / 9) % 1; circ(c, 420 + i * 22 + Math.sin(t * 2 + i) * 6, ROAD(470, 20) - ph * 90, 5 + ph * 6); c.fill(); } });
    galiFx(c, t, cm, { tod: 'day' }); htag(c, W / 2, 190, ['सज़ा: हर रविवार', 'खटारा धुलाई 🧽'], KK(t, A('s69') + 0.5, B('s69') + 0.3), { kind: 'tape', size: 28 }); }],
  ['s70', (c, t, L) => { const { A } = R(L); studio(c, t, { couple: true, flash: (t - A('s70')) % 1.2 < 0.1 ? 0.6 : 0 }); c.save(); dude(c, 440, 940, 1.8, CAST.chacha, { t, pose: 'cheer', expr: 'happy' }); c.restore(); }],
  ['s71a', (c, t, L) => { const { A, B } = R(L); backdrop(c, '#0e1430', GOLD, 0.2);
    suspectCard(c, W / 2, 290, 'dinky', 'C', seg(t, A('s71a'), A('s71a') + 0.3), { t, w: 200, h: 240, expr: 'nervous' });
    htag(c, W / 2, 500, 'डिंकी चोर है?', seg(t, A('s71a') + 0.3, A('s71a') + 0.6), { kind: 'white', size: 34 });
    for (const [x, s, col] of [[160, '✅ हाँ', GRN], [380, '❌ ना', RED]]) { const p = seg(t, A('s71a') + 0.8, A('s71a') + 1.1); if (p <= 0) continue; c.save(); c.translate(x, 600); c.scale(ease.back(p) * (1 + 0.04 * Math.sin(t * 6 + x)), ease.back(p)); rr(c, -90, -36, 180, 72, 36); c.fillStyle = col; c.fill(); txt(c, s, 0, 2, 32, '#fff'); c.restore(); }
    htag(c, W / 2, 725, ['जवाब: सी) डिंकी', 'खटारा: डिंकी का स्टूडियो'], KK(t, A('s71b'), L.dur), { kind: 'green', size: 26 }); void B; }],
  ['s72a', (c, t, L) => { const { A, B } = R(L); teaser(c, t, seg(t, A('s72a') + 0.4, A('s72a') + 1.2)); followBtn(c, W / 2, 820, seg(t, A('s72b'), A('s72b') + 0.3), t); void B; }],
  ['s73', (c, t, L) => { const { A } = R(L); titleCard(c, t, 1, { num: 2, sub: 'हर कहानी में एक झोल' }); dude(c, 420, 1010, 2.2, CAST.chacha, { t, pose: 'finger', expr: t > L.b('s73') ? 'happy' : 'smug', talk: say(t, L, 's73') }); followBtn(c, 200, 800, seg(t, A('s73') + 1, A('s73') + 1.3), t); }],
], { chapter: [8, 'फ़ैसला'], hard: ['s69', 's70', 's71a', 's72a', 's73'] });

// ================================================================ the reel
const TAKE = { tighten: 0, align: 'dtw' };
const shot = (id, lines, draw, sfx, o = {}) => ({ id, vo: lines, oneTake: TAKE, draw, sfx, min: 0, lead: o.lead ?? 0.7, tail: o.tail ?? 0.5, gap: 0.2, tr: o.tr || 'black', trd: 0.6 });
const S0 = (lines, id, f) => at(lines, id, f);
const IX = lineIndex;
const story = {
  slug: 'chacha-jasoos-2-khatara', title: '', coverPlain: true, endCard: false, noFadeIn: false,
  handle: 'Unfiltered Riddles', trimVo: 0.08,
  bg: '#0b1222', vignette: 0.3, grain: 0.02, grade: null, subY: 878,
  cover: 3.4,
  voices: {
    nar: { speaker: 'aditya_hi_conversational', model: 'bulbul:v4-flash', pace: 1.2, temperature: 0.55 },
    chacha: { speaker: 'mani_hi_conversational', model: 'bulbul:v4-flash', pace: 1.0, temperature: 0.5 },
    lalloo: { speaker: 'ashutosh_hi_conversational', model: 'bulbul:v4-flash', pace: 1.05, temperature: 0.55 },
    bunty: { speaker: 'sunny_hi_reels', model: 'bulbul:v4-flash', pace: 1.1, temperature: 0.55 },
    pappu: { speaker: 'ratan_hi_latenight', model: 'bulbul:v4-flash', pace: 1.0, temperature: 0.5 },
    dinky: { speaker: 'vaibhav_hi_social', model: 'bulbul:v4-flash', pace: 1.1, temperature: 0.55 },
  },
  music: { root: 52, scale: 'minor', prog: [0, 5, 3, 4], chord: 4.8, level: 0.05, bells: true, pulse: true, warmth: 1100, duck: 0.4 },
  ambience: tl => { const s = id => tl.shots.find(x => x.id === id); const span = id => [s(id).start, s(id).start + s(id).dur];
    const out = [];
    for (const id of ['open', 'ch1', 'ch2', 'ch3', 'ch4', 'ch7']) { const [a, b] = span(id); out.push({ type: 'birds', from: a, to: b, gain: 0.4 }); }
    const sh1 = s('ch1'), r0 = sh1.start + sh1.lines[IX(C1).s11].a - 0.3, r1 = sh1.start + sh1.lines[IX(C1).s12].a + (sh1.lines[IX(C1).s12].b - sh1.lines[IX(C1).s12].a) * 0.55 + 0.3;
    out.push({ type: 'rain', from: r0, to: r1, gain: 0.5 });
    for (const id of ['ch2', 'ch5']) { const [a, b] = span(id); out.push({ type: 'city', from: a, to: b, gain: 0.25 }); }
    const [a6, b6] = span('ch6'); out.push({ type: 'clock', from: a6, to: b6, gain: 0.3 });
    return out; },
  shots: [
    shot('open', O, openDraw, [[0.05, 'drone', { gain: 0.4 }], [0.4, 'bell', { f: 1800, gain: 0.25 }], [S0(O, 'c1', 0.75), 'stinger', { gain: 0.5 }], [S0(O, 'c3'), 'whoosh', { dur: 0.8, f: 2400, f2: 300, gain: 0.3 }], [S0(O, 'c4'), 'gong', { gain: 0.5 }]], { lead: 0.3, tr: 'cut' }),
    shot('ch1', C1, ch1Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C1, 's2a', 0.5), 'sparkle', { gain: 0.4 }], [S0(C1, 's3', 0.4), 'scrape', { dur: 1.2, gain: 0.25 }], [S0(C1, 's4', 0.45), 'growl', { dur: 1.6, gain: 0.3 }], [S0(C1, 's5a', 0.3), 'keys', { n: 10, gain: 0.5 }], [S0(C1, 's6', 0.6), 'thud', { gain: 0.3 }],
      ...['s8a', 's8b', 's8c', 's9a'].map(id => [S0(C1, id), 'pop', { f: 560, gain: 0.3 }]), [S0(C1, 's10b', 0.6), 'coins', { gain: 0.3 }], [S0(C1, 's12', 0.55), 'tick', { n: 1, gain: 0.5 }], [S0(C1, 's14'), 'stinger', { gain: 0.6 }], [S0(C1, 's15c', 0.3), 'keys', { n: 6, gain: 0.4 }], [S0(C1, 's16', 0.5), 'swish', { gain: 0.3 }]]),
    shot('ch2', C2, ch2Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C2, 's17'), 'impact', { gain: 0.5 }], [S0(C2, 's19'), 'steps', { gain: 0.3 }], ...['s20', 's21', 's22a', 's23'].map(id => [S0(C2, id), 'pop', { f: 500, gain: 0.25 }]), [S0(C2, 's24b'), 'hit', { gain: 0.35 }]]),
    shot('ch3', C3, ch3Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C3, 's26'), 'hit', { gain: 0.35 }], [S0(C3, 't1'), 'tick', { n: 5, gap: 1.0, gain: 0.45 }], [S0(C3, 's30'), 'impact', { gain: 0.7 }], [S0(C3, 's31b', 0.6), 'hit', { gain: 0.4 }], [S0(C3, 's34a'), 'chime', { notes: [72, 76], gain: 0.4 }]]),
    shot('ch4', C4, ch4Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C4, 's36a', 0.1), 'growl', { dur: 1.8, gain: 0.25 }], [S0(C4, 't2'), 'tick', { n: 5, gap: 1.0, gain: 0.45 }], [S0(C4, 's38', 0.3), 'keys', { n: 12, gain: 0.6 }], [S0(C4, 's40b', 0.2), 'keys', { n: 8, gain: 0.5 }], [S0(C4, 's40b', 0.75), 'tap', { gain: 0.4 }],
      [S0(C4, 's41'), 'scrape', { dur: 1.5, gain: 0.15 }], [S0(C4, 's42', 0.5), 'impact', { gain: 0.5 }], [S0(C4, 's44c', 0.4), 'hit', { gain: 0.35 }], [S0(C4, 's45d', 0.3), 'stinger', { gain: 0.5 }]]),
    shot('ch5', C5, ch5Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C5, 's48a', 0.3), 'keys', { n: 6, gain: 0.35 }], [S0(C5, 's48b'), 'heartbeat', { gain: 0.4 }], [S0(C5, 't3'), 'tick', { n: 5, gap: 1.0, gain: 0.45 }]]),
    shot('ch6', C6, ch6Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C6, 's51'), 'pop', { f: 500, gain: 0.3 }], [S0(C6, 's52a'), 'riser', { gain: 0.3 }], [S0(C6, 's53b'), 'typing', { n: 8, gain: 0.15 }], ...[0, 1, 2].map(i => [s => at(C6, 's54')(s) + i * (s.lines[IX(C6).s54].b - s.lines[IX(C6).s54].a) / 3, 'tick', { n: 1, gain: 0.5 }])]),
    shot('ch7', C7, ch7Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C7, 's56a', 0.6), 'scribble', { n: 4, gain: 0.1 }], [S0(C7, 's58', 0.4), 'chime', { notes: [72, 76], gain: 0.4 }], [S0(C7, 's61', 0.8), 'impact', { gain: 0.6 }], [S0(C7, 's63', 0.3), 'metal', { gain: 0.15, len: 1.4 }], [S0(C7, 's63', 0.4), 'scrape', { dur: 1.6, gain: 0.3 }], [S0(C7, 's64'), 'sparkle', { gain: 0.7 }], [S0(C7, 's65', 0.2), 'camera', { gain: 0.4 }], [S0(C7, 's65', 0.7), 'camera', { gain: 0.4 }]]),
    shot('ch8', C8, ch8Draw, [[0.1, 'whoosh', { dur: 0.5, gain: 0.2 }], [S0(C8, 's68', 0.6), 'impact', { gain: 0.5 }], [S0(C8, 's69', 0.4), 'splash', { gain: 0.25 }], [S0(C8, 's70'), 'camera', { gain: 0.4 }], [S0(C8, 's70', 0.5), 'camera', { gain: 0.4 }], [S0(C8, 's71a', 0.5), 'pop', { f: 600, gain: 0.3 }], [S0(C8, 's71b'), 'chime', { notes: [72, 76, 79], gain: 0.5 }], [S0(C8, 's72a'), 'stinger', { gain: 0.4 }], [S0(C8, 's72b'), 'notif', { gain: 0.5 }], [S0(C8, 's73', 0.8), 'gong', { gain: 0.4 }]], { tail: 1.6 }),
  ],
};
export default story;
export { LINES };
