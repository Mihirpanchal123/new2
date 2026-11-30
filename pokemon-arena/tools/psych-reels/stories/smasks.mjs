// The Lead Masks of Vintém Hill (सीसे के मास्क वाले दो आदमी): a real unsolved case, Brazil 1966. Chalk look (horror.mjs),
// ElevenLabs one take. Two electronics technicians are found dead on Morro do Vintém with lead masks and a note with a
// schedule: 4:30 be there, 6:30 swallow capsules, protect the metals, wait for the mask signal. Nobody ever found out why.
// Make it:  node make.mjs --reel=masks      (soundtrack only: --audio-only, a few frames: --stills=t1,t2)
import { G, R, box, line, ground, shade, blackout, glow, clock, rings, ghostOf, sequence, endQuestion, LOOK, VOICE,
  W, H, clamp, lerp, seg, ease, E, CH, stroke, circlePts, rectPts, fill, stick, text, label, question, sweat } from '../horror.mjs';

const TAU = Math.PI * 2, Y = CH.yellow, B = CH.blue, LEAD = '#8d939b', COAT = '#b9c4d0', ORANGE = '#f2913d';
const LINES = [
  // the hook: the hill, the bodies, the masks, the note
  { id: 'hook', text: 'सोचिए, आप एक सुनसान पहाड़ी पर चढ़ते हैं… और घास में दो आदमियों की लाशें पड़ी मिलती हैं।', gap: 0.4 },
  { id: 'clothes', skip: true, text: 'दोनों ने फ़ॉर्मल कपड़े और रेनकोट पहने हुए हैं।', gap: 0.3 },
  { id: 'noblood', text: 'न ख़ून है। न कोई चोट। न लड़ाई का कोई निशान।', gap: 0.4 },
  { id: 'masks', text: 'लेकिन उनके चेहरों के पास पड़े हैं, सीसे से बने दो अजीब मास्क।', gap: 0.3 },
  { id: 'note', text: 'और पास में, हाथ से लिखा एक नोट।', gap: 0.6 },
  // it's real
  { id: 'real', text: 'ये कोई कहानी नहीं है। ये सच में हुआ था, ब्राज़ील में, अगस्त 1966 में।', gap: 0.5 },
  { id: 'who', text: 'उन दोनों का नाम था, मिगेल जोसे वियाना, और मनोएल परेरा दा क्रूज़।' },
  { id: 'tech', text: 'दोनों इलेक्ट्रॉनिक्स टेक्नीशियन थे।', gap: 0.4 },
  // the trip
  { id: 'aug17', text: '17 अगस्त को उन्होंने घरवालों से कहा, कि वो सामान ख़रीदने जा रहे हैं।', gap: 0.3 },
  { id: 'instead', text: 'लेकिन वो गए नितेरोई।' },
  { id: 'bought', text: 'वहाँ उन्होंने रेनकोट और मिनरल वॉटर की एक बोतल ख़रीदी… और चल पड़े, मोरो दो विंतेम नाम की पहाड़ी की तरफ़।', gap: 0.4 },
  { id: 'noone', skip: true, text: 'कोई नहीं जानता था, कि उनका प्लान क्या था।', gap: 0.4 },
  { id: 'found', text: 'कुछ दिनों बाद, उनकी लाशें मिलीं।', gap: 0.5 },
  // the note
  { id: 'worse', text: 'लेकिन असली डर, उस नोट में लिखा था।', gap: 0.4 },
  { id: 'schedule', skip: true, text: 'उसमें एक अजीब सा टाइम-टेबल था।', gap: 0.4 },
  { id: 'n1', text: 'शाम 4:30… तय जगह पर पहुँचना।', gap: 0.4 },
  { id: 'n2', text: 'शाम 6:30… कैप्सूल निगलना।', gap: 0.4 },
  { id: 'n3', text: 'असर होने के बाद… मेटल को प्रोटेक्ट करना।', gap: 0.4 },
  { id: 'n4', text: 'और फिर… मास्क के सिग्नल का इंतज़ार करना।', gap: 0.7 },
  { id: 'again', text: 'एक बार फिर पढ़िए।', gap: 0.5 },
  // what were they planning?
  { id: 'plan', text: 'दो आदमी, कुछ निगलने वाले थे… सीसे के मास्क से ख़ुद को बचाने वाले थे… और किसी सिग्नल का इंतज़ार करने वाले थे।', gap: 0.5 },
  { id: 'whom', text: 'लेकिन सिग्नल… किसका?', gap: 0.4 },
  { id: 'expect', skip: true, text: 'और वो आख़िर, किस चीज़ के होने का इंतज़ार कर रहे थे?', gap: 0.6 },
  { id: 'friends', text: 'जाँच में पता चला, कि दोस्तों के मुताबिक़, दोनों को अजीब आध्यात्मिक और वैज्ञानिक प्रयोगों में दिलचस्पी थी।' },
  { id: 'police', skip: true, text: 'पुलिस ने ये भी सोचा, कि शायद वो कोई ख़तरनाक एक्सपेरिमेंट करने गए थे।', gap: 0.5 },
  // the light over the hill
  { id: 'then', text: 'फिर एक और रहस्य सामने आया।', gap: 0.4 },
  { id: 'woman', text: 'एक स्थानीय महिला ने बताया, कि जिस रात उनकी मौत हुई मानी जाती है…', gap: 0.2 },
  { id: 'glow', text: 'उसने उस पहाड़ी के ऊपर, नारंगी और नीली रोशनी वाली एक चमकती चीज़ को, हवा में मंडराते देखा था।', gap: 0.5 },
  { id: 'ufo', text: 'यू-एफ़-ओ की थ्योरीज़, तेज़ी से फैल गईं।', gap: 0.3 },
  { id: 'noproof', text: 'लेकिन इसका कोई सबूत नहीं था, कि उस रोशनी का इन मौतों से कोई लेना-देना था।', gap: 0.5 },
  // the masks
  { id: 'stranger', skip: true, text: 'और फिर जाँच, और भी अजीब हो गई।', gap: 0.4 },
  { id: 'examined', text: 'जब सीसे के मास्क की जाँच हुई, तो पता चला…', gap: 0.3 },
  { id: 'noholes', text: 'उनमें न आँखों के लिए छेद थे, न उन्हें बाँधने के लिए कोई पट्टा।', gap: 0.4 },
  { id: 'how', text: 'तो ये मास्क, आख़िर काम कैसे करने वाले थे?', gap: 0.6 },
  // forensics
  { id: 'forensic', text: 'फ़ॉरेंसिक जाँच भी, इसका जवाब नहीं दे पाई।' },
  { id: 'noinjury', text: 'शरीर पर कोई चोट नहीं थी, और टेस्ट से मौत की कोई पक्की वजह पता नहीं चली।' },
  { id: 'remains', skip: true, text: 'लाशों की हालत ऐसी थी, कि बाद के केमिकल टेस्ट भी कुछ साबित नहीं कर पाए।', gap: 0.5 },
  // the case
  { id: 'theories', text: 'पुलिस ने कई बातें सोचीं। कोई नाकाम एक्सपेरिमेंट… या फिर लूट।' },
  { id: 'money', text: 'क्योंकि उनके पास जो पैसे थे, उनमें से ज़्यादातर ग़ायब थे।', gap: 0.5 },
  { id: 'archived', text: 'आख़िरकार, बिना किसी पक्के जवाब के, केस की फ़ाइल बंद कर दी गई।', gap: 0.7 },
  // the questions
  { id: 'fifty', text: 'आधी सदी से ज़्यादा बीत चुकी है, लेकिन सवाल आज भी वही हैं।', gap: 0.4 },
  { id: 'q1', text: 'उन्होंने क्या निगला था?', gap: 0.3 },
  { id: 'q2', text: 'सीसे के मास्क क्यों बनाए?', gap: 0.3 },
  { id: 'q3', text: 'वो किस सिग्नल का इंतज़ार कर रहे थे?', gap: 0.3 },
  { id: 'q4', text: 'और उस सुनसान पहाड़ी पर, हुआ क्या था?', gap: 0.7 },
  // the ending
  { id: 'scary', text: 'शायद सबसे डरावनी बात ये नहीं, कि वहाँ कुछ अलौकिक हुआ हो।', gap: 0.4 },
  { id: 'knew', text: 'डरावनी बात ये है, कि वो दोनों जानते थे, कि वो उस पहाड़ी पर किसी ख़ास मक़सद से जा रहे हैं…', gap: 0.4 },
  { id: 'time', text: 'उन्होंने तो वक़्त तक लिख रखा था।', gap: 0.6 },
  { id: 'never', text: 'लेकिन कोई कभी नहीं जान पाया… कि वो किसका इंतज़ार कर रहे थे।', gap: 0.8 },
  { id: 'ask', text: 'आपको क्या लगता है, वो किसका इंतज़ार कर रहे थे?', silent: true, dur: 3.0, gap: 0 },
];
// the take already breathes between lines (~0.12 s): short beats to half, dramatic pauses to 80%
LINES.forEach(l => { if (l.gap && !l.silent) l.gap = +(l.gap * (l.gap <= 0.4 ? 0.5 : 0.8)).toFixed(2); });
const K = {}; LINES.forEach((l, i) => { K[l.id] = i; });
// lines marked skip are in the voiced take but not in the reel (it has to stay under 3 minutes): their scenes check has()
const has = (L, id) => L.b(id) - L.a(id) > 0.01;

// ---------------------------------------------------------------- props
const tuft = (c, x, y, t, p = 1, s = 1) => stroke(c, [[x - 7 * s, y], [x - 3 * s, y - 12 * s], [x, y], [x + 4 * s, y - 14 * s], [x + 7 * s, y]], t, { p, w: 1.8, col: CH.green, seed: Math.round(x * 3 + y), alpha: 0.7 });
// the hill (Morro do Vintém): returns the height of its outline at x
const HILL = [[-30, 650], [60, 600], [140, 520], [220, 470], [300, 456], [380, 470], [450, 520], [570, 610]];
function hillY(x) { for (let i = 1; i < HILL.length; i++) if (x <= HILL[i][0]) { const [a, b] = [HILL[i - 1], HILL[i]]; return lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return 650; }
function hill(c, t, p = 1, o = {}) {
  if (p <= 0) return;
  fill(c, [...HILL, [570, H], [-30, H]], '#050506', 0.9 * clamp(p * 2));
  stroke(c, HILL, t, { p, w: 3, seed: 901, col: o.col });
  for (let x = 30; x < 540; x += 46) tuft(c, x, hillY(x) + 2, t, seg(p, 0.5, 1), 0.9);
  if (o.name) label(c, 'मोरो दो विंतेम', 300, 400, 18, t, { k: o.name, seed: 902, col: CH.grey });
}
// a man lying on his back (feet at x,y, head to the left), in a raincoat; returns where his head is
function lyingMan(c, t, x, y, h, o = {}) {
  c.save(); c.translate(x, y); c.rotate(-Math.PI / 2); c.translate(-x, -y);
  const a = o.alpha ?? 1, p = o.p ?? 1, top = y - h;
  stick(c, { x, y, h, t, p, face: 'flat', alpha: a, seed: o.seed ?? 221, pose: { armL: [-0.12, 0], armR: [0.12, 0] } });
  const coat = [[x - 0.12 * h, top + 0.27 * h], [x + 0.12 * h, top + 0.27 * h], [x + 0.17 * h, y - 0.22 * h], [x - 0.17 * h, y - 0.22 * h], [x - 0.12 * h, top + 0.27 * h]];
  fill(c, coat, '#0a0b0e', 0.85 * a * seg(p, 0.5, 1)); stroke(c, coat, t, { p: seg(p, 0.4, 1), w: 2.4, col: o.coatCol || COAT, seed: (o.seed ?? 221) + 40, alpha: a });
  line(c, [x, top + 0.29 * h], [x, y - 0.24 * h], t, { p: seg(p, 0.5, 1), w: 1.4, col: COAT, alpha: 0.6 * a, seed: (o.seed ?? 221) + 41 });
  c.restore();
  // the closed eyes (a line each)
  const hx = x - 0.885 * h, r = 0.105 * h;
  if (p > 0.4) for (const s of [-1, 1]) { c.beginPath(); c.arc(hx - r * 0.08, y + s * r * 0.36, r * 0.16, 0, TAU); c.fillStyle = CH.board; c.fill(); line(c, [hx - r * 0.08, y + s * r * 0.36 - r * 0.14], [hx - r * 0.08, y + s * r * 0.36 + r * 0.14], t, { w: 1.6, seed: 905 + s, alpha: a }); }
  return [hx, y];
}
// a lead mask: a heavy grey plate, no eye holes, no straps
function leadMask(c, x, y, s, t, o = {}) {
  const k = o.k ?? 1; if (k <= 0) return;
  const w = s, h = s * 1.25, pts = [[x - w * 0.42, y - h / 2], [x + w * 0.42, y - h / 2], [x + w / 2, y - h * 0.3], [x + w * 0.46, y + h * 0.28], [x + w * 0.2, y + h / 2], [x - w * 0.2, y + h / 2], [x - w * 0.46, y + h * 0.28], [x - w / 2, y - h * 0.3], [x - w * 0.42, y - h / 2]];
  c.save(); c.globalAlpha *= clamp(k * 1.4);
  fill(c, pts, LEAD, 0.45); stroke(c, pts, t, { p: clamp(k * 1.2), w: o.w || 2.6, col: '#c3c8cf', seed: o.seed ?? 911 });
  for (let i = 0; i < 3; i++) line(c, [x - w * 0.3, y - h * 0.25 + i * h * 0.22], [x + w * 0.1, y - h * 0.3 + i * h * 0.22], t, { w: 1.2, col: '#d8dce2', alpha: 0.35, seed: (o.seed ?? 911) + i + 1 });   // the dull shine of metal
  c.restore();
}
// a paper note with scribbled lines (or real lines drawn by the caller)
function notePaper(c, x, y, w, h, t, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return;
  fill(c, rectPts(x, y, w, h), '#14140f', 0.9 * clamp(p * 2)); stroke(c, rectPts(x, y, w, h), t, { p, w: 2.6, seed: o.seed ?? 921, col: o.col });
  if (o.scribble) for (let i = 0; i < o.scribble; i++) { const yy = y + 12 + i * (h - 20) / o.scribble; stroke(c, [[x + 8, yy], [x + w * 0.4, yy + 2], [x + w - 10 - (i % 2) * 14, yy - 1]], t, { p: seg(p, 0.4 + i * 0.1, 0.7 + i * 0.1), w: 1.4, seed: (o.seed ?? 921) + i + 1, alpha: 0.7 }); }
}
function capsule(c, x, y, s, t, k = 1, rot = -0.5) {
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const sc = ease.back(clamp(k)); c.scale(sc, sc);
  fill(c, [[-s, -s * 0.42], [0, -s * 0.42], [0, s * 0.42], [-s, s * 0.42]], R, 0.75); fill(c, [[0, -s * 0.42], [s, -s * 0.42], [s, s * 0.42], [0, s * 0.42]], CH.chalk, 0.75);
  stroke(c, [[-s * 0.6, -s * 0.42], [s * 0.6, -s * 0.42], ...circlePts(s * 0.6, 0, s * 0.42, s * 0.42, -Math.PI / 2, 0.5, 8), [s * 0.6, s * 0.42], [-s * 0.6, s * 0.42], ...circlePts(-s * 0.6, 0, s * 0.42, s * 0.42, Math.PI / 2, 0.5, 8)], t, { w: 2.2, seed: 931 });
  c.restore();
}
function bottle(c, x, y, s, t, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); const pts = [[x - s * 0.12, y - s], [x + s * 0.12, y - s], [x + s * 0.12, y - s * 0.8], [x + s * 0.3, y - s * 0.6], [x + s * 0.3, y], [x - s * 0.3, y], [x - s * 0.3, y - s * 0.6], [x - s * 0.12, y - s * 0.8], [x - s * 0.12, y - s]]; fill(c, [[x - s * 0.3, y - s * 0.45], [x + s * 0.3, y - s * 0.45], [x + s * 0.3, y], [x - s * 0.3, y]], B, 0.35); stroke(c, pts, t, { w: 2.4, seed: 941 }); c.restore(); }
function coatIcon(c, x, y, s, t, k = 1, seed = 951) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); stroke(c, [[x - s * 0.15, y - s * 0.95], ...circlePts(x, y - s * 1.05, s * 0.12, s * 0.12, Math.PI, 1, 8)], t, { w: 1.8, seed, col: CH.grey }); stroke(c, [[x - s * 0.5, y - s * 0.55], [x, y - s * 0.85], [x + s * 0.5, y - s * 0.55], [x + s * 0.42, y + s * 0.4], [x - s * 0.42, y + s * 0.4], [x - s * 0.5, y - s * 0.55]], t, { w: 2.4, seed: seed + 1, col: COAT }); line(c, [x, y - s * 0.7], [x, y + s * 0.38], t, { w: 1.4, col: COAT, seed: seed + 2 }); c.restore(); }
function house(c, x, y, s, t, p = 1) { box(c, x - s, y - s * 1.2, s * 2, s * 1.2, t, { p, seed: 961 }); stroke(c, [[x - s * 1.2, y - s * 1.15], [x, y - s * 2], [x + s * 1.2, y - s * 1.15]], t, { p, w: 2.8, seed: 962 }); box(c, x - s * 0.25, y - s * 0.7, s * 0.5, s * 0.7, t, { p, seed: 963, w: 2.2 }); box(c, x + s * 0.45, y - s * 0.9, s * 0.35, s * 0.3, t, { p, seed: 964, w: 2 }); }
function roadSign(c, x, y, txt, t, p = 1) { line(c, [x, y], [x, y - 120], t, { p, seed: 971, w: 3 }); if (p > 0.4) label(c, txt, x + 10, y - 132, 20, t, { k: seg(p, 0.4, 1), seed: 972, col: Y }); }
// a glowing object over the hill: orange + blue lights that take turns
function ufo(c, x, y, s, t, k = 1) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k);
  const on = Math.floor(t * 4) % 2;
  glow(c, x, y, s * 3.2, on ? '242,145,61' : '134,174,232', 0.28);
  fill(c, [[x - s * 0.5, y + s * 0.05], [x + s * 0.5, y + s * 0.05], [x + s * 1.1, y + s * 0.28], [x - s * 1.1, y + s * 0.28]], '#1a1a20', 0.6);
  stroke(c, circlePts(x, y + s * 0.2, s * 1.1, s * 0.3, -1.9, 1.04, 30), t, { w: 2.6, seed: 981 });
  stroke(c, circlePts(x, y - s * 0.02, s * 0.5, s * 0.36, Math.PI, 0.52, 14), t, { w: 2.4, seed: 982 });
  for (let i = 0; i < 5; i++) { const lx = x - s * 0.8 + i * s * 0.4, col = (i + on) % 2 ? ORANGE : B; c.beginPath(); c.arc(lx, y + s * 0.22, s * 0.09, 0, TAU); c.fillStyle = col; c.fill(); glow(c, lx, y + s * 0.22, s * 0.35, col === ORANGE ? '242,145,61' : '134,174,232', 0.4); }
  c.restore();
}
function folder(c, x, y, t, k = 1, stamp = 0) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5);
  const pts = [[x - 120, y - 80], [x - 50, y - 80], [x - 38, y - 64], [x + 120, y - 64], [x + 120, y + 90], [x - 120, y + 90], [x - 120, y - 80]];
  fill(c, pts, '#2a2418', 0.85); stroke(c, pts, t, { w: 2.8, seed: 991, col: '#d9c49a' });
  text(c, 'केस फ़ाइल: 1966', x, y - 30, 20, { col: '#d9c49a' }); line(c, [x - 90, y], [x + 90, y], t, { w: 1.4, seed: 992, alpha: 0.5 }); line(c, [x - 90, y + 22], [x + 60, y + 22], t, { w: 1.4, seed: 993, alpha: 0.5 });
  if (stamp > 0) { c.save(); c.translate(x + 10, y + 40); c.rotate(-0.18); const sc = 1.5 - 0.5 * ease.out(clamp(stamp * 3)); c.scale(sc, sc); c.globalAlpha *= clamp(stamp * 3); stroke(c, rectPts(-80, -24, 160, 48), t, { w: 3.4, col: R, seed: 994 }); text(c, 'केस बंद', 0, 2, 28, { col: R }); c.restore(); }
  c.restore();
}
function note(c, x, y, t, k, n, col = CH.chalk) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); stroke(c, [[x - 14, y - 10], [x + 14, y - 10], [x + 14, y + 10], [x - 14, y + 10], [x - 14, y - 10]], t, { w: 2, col, seed: 1001 + n }); text(c, 'Cr$', x, y + 1, 11, { col }); c.restore(); }
// text that writes itself on from the left (k 0..1)
function writeOn(c, s, x, y, size, k, col = CH.chalk) {
  if (k <= 0) return; c.save(); c.font = `700 ${size}px "Kalam", "Nirmala UI", sans-serif`; const w = c.measureText(s).width;
  c.beginPath(); c.rect(x - 4, y - size, (w + 8) * clamp(k), size * 2); c.clip(); text(c, s, x, y, size, { align: 'left', col }); c.restore(); return w;
}
const walker = (c, t, x, y, o = {}) => stick(c, { x, y, h: o.h || 130, t, face: o.face || 'flat', look: o.look ?? 1, pose: o.walking ? { walk: t * 8 + (o.ph || 0) } : o.pose || {}, seed: o.seed ?? 221, alpha: o.alpha, p: o.p });
// the two men standing in raincoats (stick figures with a coat outline)
function coatMan(c, t, x, y, h, o = {}) {
  const f = walker(c, t, x, y, { ...o, h });
  const top = y - h, coat = [[x - 0.12 * h, top + 0.27 * h], [x + 0.12 * h, top + 0.27 * h], [x + 0.17 * h, y - 0.22 * h], [x - 0.17 * h, y - 0.22 * h], [x - 0.12 * h, top + 0.27 * h]];
  stroke(c, coat, t, { w: 2.2, col: COAT, seed: (o.seed ?? 221) + 50, alpha: (o.alpha ?? 1) * (o.coat ?? 1) });
  return f;
}

// ---------------------------------------------------------------- scenes
function sHook(c, t, L) {
  const p = seg(t, -0.2, 0.6);
  // you, climbing; the grass; then the two bodies
  ground(c, t, p); for (let x = 50; x < 520; x += 38) tuft(c, x, G, t, p);
  const bodies = seg(t, L.w('hook', 'लाशें', 3), L.w('hook', 'लाशें', 3) + 0.6);
  const yx = lerp(-40, 80, E(t, 0, L.w('hook', 'घास', 2.4)));
  walker(c, t, yx, G, { face: bodies > 0 ? 'o' : 'flat', walking: yx < 79, look: 1 });
  if (bodies > 0) { sweat(c, yx + 18, G - 128, 6, t, bodies); }
  const h1 = lyingMan(c, t, 480, G - 14, 170, { p: bodies, seed: 241 }), h2 = lyingMan(c, t, 440, G - 66, 150, { p: bodies, seed: 251, alpha: 0.85 });
  // raincoats, formal clothes
  const ck = has(L, 'clothes') ? seg(t, L.a('clothes') + 0.2, L.a('clothes') + 0.6) * (1 - seg(t, L.a('noblood'), L.a('noblood') + 0.3)) : 0;
  if (ck > 0) { label(c, 'रेनकोट', 400, G + 60, 20, t, { k: ck, col: COAT, seed: 1101 }); label(c, 'फ़ॉर्मल कपड़े', 400, 470, 20, t, { k: ck, seed: 1102 }); }
  // no blood, no injury, no fight: crossed out one by one
  [['noblood', 'ख़ून', 'ख़ून', 110], ['noblood', 'चोट', 'चोट', 270], ['noblood', 'लड़ाई', 'लड़ाई', 430]].forEach(([id, w, s, x], i) => {
    const a = L.w(id, w, 0.6 + i * 0.9), k = seg(t, a - 0.1, a + 0.2) * (1 - seg(t, L.a('note') + 0.4, L.a('note') + 0.8));
    label(c, s, x, 250, 26, t, { k, seed: 1103 + i, strike: seg(t, a + 0.15, a + 0.4) });
  });
  // the masks next to their faces
  const mk = seg(t, L.w('masks', 'मास्क', 2.5) - 0.3, L.w('masks', 'मास्क', 2.5) + 0.3);
  leadMask(c, h1[0] - 48, h1[1] - 6, 30, t, { k: mk, seed: 1111 }); leadMask(c, h2[0] - 46, h2[1] - 10, 27, t, { k: mk, seed: 1115 });
  if (mk > 0 && t < L.a('note') + 0.3) { stroke(c, circlePts(h1[0] - 46, h1[1] - 30, 70, 60), t, { col: Y, w: 2.4, seed: 1121, p: mk }); label(c, 'सीसे के मास्क', 250, 380, 22, t, { k: mk, col: Y, seed: 1122 }); }
  // and a handwritten note
  const nk = seg(t, L.w('note', 'नोट', 1.2) - 0.2, L.w('note', 'नोट', 1.2) + 0.3);
  if (nk > 0) { glow(c, 200, G - 18, 70, '245,200,76', 0.2 * nk); notePaper(c, 178, G - 36, 46, 34, t, { p: nk, scribble: 3, seed: 1131 }); label(c, 'हाथ से लिखा नोट', 200, 430, 22, t, { k: nk, col: Y, seed: 1132 }); stroke(c, [[200, 450], [200, G - 44]], t, { col: Y, w: 2, seed: 1133, p: nk }); }
}
function sReal(c, t, L) {
  const s0 = L.a('real') - 0.2, p = seg(t, s0, s0 + 0.6), out = seg(t, L.a('who') - 0.1, L.a('who') + 0.3);
  if (out < 1) {
    c.save(); c.globalAlpha *= 1 - out;
    label(c, 'सच्ची घटना', 270, 200, 30, t, { k: seg(t, L.a('real') + 0.2, L.a('real') + 0.6), col: R, seed: 1201 });
    const ck = seg(t, L.w('real', 'ब्राज़ील', 2.2) - 0.2, L.w('real', 'ब्राज़ील', 2.2) + 0.5);
    box(c, 170, 270, 200, 190, t, { p: ck, seed: 1202 }); line(c, [170, 320], [370, 320], t, { p: ck, seed: 1203 });
    for (const x of [205, 335]) stroke(c, circlePts(x, 262, 6, 10, Math.PI, 0.6, 8), t, { p: ck, w: 2.2, seed: 1204 + x });
    text(c, 'अगस्त', 270, 296, 24, { alpha: ck }); text(c, '1966', 270, 395, 64, { col: Y, alpha: seg(t, L.w('real', '1966', 3.4) - 0.1, L.w('real', '1966', 3.4) + 0.3) });
    label(c, 'ब्राज़ील', 270, 520, 26, t, { k: ck, seed: 1205 });
    c.restore();
  }
  if (out > 0) {
    const tk = seg(t, L.a('tech') - 0.1, L.a('tech') + 0.4);
    coatMan(c, t, 170, G, 150, { p: out, seed: 261, face: 'flat', look: 1, coat: 0 }); coatMan(c, t, 370, G, 156, { p: out, seed: 271, face: 'flat', look: -1, coat: 0 });
    label(c, 'मिगेल जोसे वियाना', 150, G - 200, 18, t, { k: seg(t, L.w('who', 'मिगेल', 1.4), L.w('who', 'मिगेल', 1.4) + 0.3), seed: 1211 });
    label(c, 'मनोएल परेरा दा क्रूज़', 390, G - 245, 18, t, { k: seg(t, L.w('who', 'मनोएल', 3), L.w('who', 'मनोएल', 3) + 0.3), seed: 1212 });
    // electronics: a little circuit with a lamp that lights up
    if (tk > 0) {
      stroke(c, [[200, 300], [240, 300], [248, 288], [262, 312], [276, 288], [290, 312], [298, 300], [340, 300], [340, 360], [300, 360]], t, { p: tk, w: 2.4, seed: 1213 });
      stroke(c, [[200, 300], [200, 360], [240, 360]], t, { p: tk, w: 2.4, seed: 1214 }); line(c, [244, 346], [244, 374], t, { p: tk, w: 2.4, seed: 1215 }); line(c, [256, 352], [256, 368], t, { p: tk, w: 3.4, seed: 1216 }); line(c, [256, 360], [276, 360], t, { p: tk, w: 2.4, seed: 1217 });
      stroke(c, circlePts(288, 360, 12), t, { p: tk, w: 2.4, seed: 1218 }); glow(c, 288, 360, 50, '245,200,76', 0.4 * seg(t, L.a('tech') + 0.5, L.a('tech') + 0.8));
      label(c, 'इलेक्ट्रॉनिक्स टेक्नीशियन', 270, 170, 22, t, { k: tk, col: Y, seed: 1219 });
    }
  }
}
function sTrip(c, t, L) {
  const s0 = L.a('aug17') - 0.2, p = seg(t, s0, s0 + 0.6), go = seg(t, L.a('instead') - 0.2, L.a('instead') + 0.4), fd = seg(t, L.a('found') - 0.1, L.a('found') + 0.5);
  if (fd < 1) {
    c.save(); c.globalAlpha *= 1 - fd;
    ground(c, t, p);
    label(c, '17 अगस्त', 270, 150, 24, t, { k: p, seed: 1301 });
    // home: they tell the family they're going shopping
    if (go < 1) { c.save(); c.globalAlpha *= 1 - go; house(c, 110, G, 60, t, p); stick(c, { x: 110, y: G, h: 70, t, p, face: 'smile', seed: 281 }); c.restore(); }
    const say = seg(t, L.w('aug17', 'सामान', 2.5) - 0.2, L.w('aug17', 'सामान', 2.5) + 0.3) * (1 - go);
    if (say > 0) { stroke(c, circlePts(330, 330, 120, 46), t, { p: say, w: 2.2, seed: 1302 }); text(c, '"सामान ख़रीदने जा रहे हैं"', 330, 332, 20, { alpha: say }); }
    // the road to Niterói, the shopping, then off towards the hill
    const walk = E(t, L.a('instead'), L.a('noone') + 0.3), x = lerp(220, 360, walk);
    coatMan(c, t, x - 34, G, 130, { walking: walk > 0 && walk < 1, seed: 261, coat: seg(t, L.w('bought', 'रेनकोट', 1.2), L.w('bought', 'रेनकोट', 1.2) + 0.4) });
    coatMan(c, t, x + 20, G, 134, { walking: walk > 0 && walk < 1, ph: 1.6, seed: 271, coat: seg(t, L.w('bought', 'रेनकोट', 1.2), L.w('bought', 'रेनकोट', 1.2) + 0.4) });
    const ni = seg(t, L.w('instead', 'नितेरोई', 1.2) - 0.2, L.w('instead', 'नितेरोई', 1.2) + 0.4) * (1 - seg(t, L.w('bought', 'मोरो', 4.5), L.w('bought', 'मोरो', 4.5) + 0.3));
    roadSign(c, 470, G, 'नितेरोई →', t, ni);
    const bk = seg(t, L.w('bought', 'रेनकोट', 1.2) - 0.1, L.w('bought', 'रेनकोट', 1.2) + 0.3) * (1 - seg(t, L.a('noone'), L.a('noone') + 0.3));
    coatIcon(c, 150, 300, 40, t, bk, 1311); coatIcon(c, 230, 300, 40, t, bk, 1315);
    bottle(c, 320, 330, 60, t, seg(t, L.w('bought', 'बोतल', 2.6) - 0.1, L.w('bought', 'बोतल', 2.6) + 0.3) * (1 - seg(t, L.a('noone'), L.a('noone') + 0.3)));
    const hk = seg(t, L.w('bought', 'मोरो', 4.5) - 0.2, L.w('bought', 'मोरो', 4.5) + 0.6);
    if (hk > 0) { c.save(); c.globalAlpha *= hk; stroke(c, [[330, G], [400, 520], [460, 470], [540, 420]], t, { p: hk, w: 2.8, seed: 1321 }); for (const xx of [390, 450, 510]) tuft(c, xx, xx < 400 ? 528 : xx < 460 ? 476 : 440, t, hk); label(c, 'मोरो दो विंतेम', 440, 380, 20, t, { k: hk, seed: 1322, col: CH.grey }); c.restore(); }
    const nk = has(L, 'noone') ? seg(t, L.a('noone') + 0.1, L.a('noone') + 0.5) : 0; if (nk > 0) { question(c, x - 6, G - 190, 46, t, nk, Y); label(c, 'प्लान?', x - 6, G - 250, 22, t, { k: nk, seed: 1323 }); }
    c.restore();
  }
  if (fd > 0) {
    c.save(); c.globalAlpha *= fd;
    hill(c, t, fd); lyingMan(c, t, 340, 452, 110, { seed: 241 }); lyingMan(c, t, 330, 418, 100, { seed: 251, alpha: 0.8 });
    label(c, 'कुछ दिनों बाद', 270, 230, 26, t, { k: seg(t, L.a('found') + 0.2, L.a('found') + 0.6), col: R, seed: 1331 });
    c.restore();
  }
}
// the note, line by line
function sNote(c, t, L) {
  const s0 = L.a('worse') - 0.2, p = seg(t, s0, s0 + 0.8);
  glow(c, 270, 380, 380, '245,200,76', 0.08 * p);
  notePaper(c, 70, 190, 400, 360, t, { p, seed: 1401 });
  text(c, 'टाइम-टेबल', 270, 225, 24, { col: CH.grey, alpha: seg(t, L.a('schedule'), L.a('schedule') + 0.4) });
  const rows = [['n1', '4:30 PM', 'तय जगह पर पहुँचना', 280], ['n2', '6:30 PM', 'कैप्सूल निगलना', 345], ['n3', 'असर के बाद', 'मेटल प्रोटेक्ट करना', 410], ['n4', 'फिर', 'मास्क सिग्नल का इंतज़ार', 475]];
  rows.forEach(([id, a, b, y], i) => {
    const k1 = seg(t, L.a(id) + 0.05, L.a(id) + 0.6), k2 = seg(t, L.a(id) + 0.5, L.b(id));
    const w = writeOn(c, a, 92, y, 22, k1, i < 2 ? Y : CH.chalk) || 0;
    writeOn(c, '— ' + b, 100 + Math.max(w, i === 3 ? 40 : 100), y, 20, k2, i === 3 ? R : CH.chalk);
  });
  capsule(c, 430, 345, 16, t, seg(t, L.w('n2', 'कैप्सूल', 1.2), L.w('n2', 'कैप्सूल', 1.2) + 0.3));
  leadMask(c, 440, 405, 22, t, { k: seg(t, L.a('n3') + 0.6, L.a('n3') + 1.0), seed: 1411 });
  rings(c, 440, 470, t, seg(t, L.w('n4', 'सिग्नल', 1.8), L.w('n4', 'सिग्नल', 1.8) + 0.3), R, 0, 1412);
  // read it again: the whole note circled, the times underlined
  const ag = seg(t, L.a('again'), L.a('again') + 0.5);
  if (ag > 0) { stroke(c, circlePts(270, 380, 230, 210), t, { col: R, w: 3, seed: 1421, p: ag }); for (const y of [292, 357]) line(c, [92, y], [182, y], t, { col: Y, w: 2.6, seed: 1422 + y, p: ag }); }
}
function sPlan(c, t, L) {
  const s0 = L.a('plan') - 0.2, p = seg(t, s0, s0 + 0.5);
  const a1 = seg(t, L.w('plan', 'निगलने', 1) - 0.1, L.w('plan', 'निगलने', 1) + 0.3), a2 = seg(t, L.w('plan', 'मास्क', 2.6) - 0.1, L.w('plan', 'मास्क', 2.6) + 0.3), a3 = seg(t, L.w('plan', 'सिग्नल', 5) - 0.1, L.w('plan', 'सिग्नल', 5) + 0.3);
  capsule(c, 110, 380, 26, t, a1); text(c, 'निगलो', 110, 450, 20, { alpha: a1 });
  stroke(c, [[160, 380], [200, 380]], t, { p: a2, w: 2.4, seed: 1501 }); stroke(c, [[190, 370], [200, 380], [190, 390]], t, { p: a2, w: 2.4, seed: 1502 });
  leadMask(c, 270, 380, 52, t, { k: a2, seed: 1503 }); text(c, 'बचाओ', 270, 450, 20, { alpha: a2 });
  stroke(c, [[330, 380], [370, 380]], t, { p: a3, w: 2.4, seed: 1504 }); stroke(c, [[360, 370], [370, 380], [360, 390]], t, { p: a3, w: 2.4, seed: 1505 });
  // the signal: an antenna and its waves
  if (a3 > 0) { stroke(c, [[430, 420], [430, 350]], t, { p: a3, w: 2.6, seed: 1506 }); stroke(c, [[410, 420], [430, 380], [450, 420]], t, { p: a3, w: 2.2, seed: 1507 }); rings(c, 430, 345, t, a3, Y, 0, 1508); text(c, 'इंतज़ार', 430, 450, 20, { alpha: a3 }); }
  // from whom? the waves point up into the dark sky
  const wk = seg(t, L.a('whom') + 0.2, L.a('whom') + 0.6);
  if (wk > 0) { stroke(c, [[430, 330], [430, 200]], t, { p: wk, w: 2, seed: 1511, col: CH.grey }); question(c, 430, 170, 50, t, wk, R); label(c, 'किसका?', 300, 200, 26, t, { k: seg(t, L.w('whom', 'किसका', 1.2), L.w('whom', 'किसका', 1.2) + 0.3), col: R, seed: 1512 }); }
  const ek = has(L, 'expect') ? seg(t, L.a('expect') + 0.2, L.a('expect') + 0.6) : seg(t, L.b('whom') - 0.4, L.b('whom'));
  if (ek > 0) { coatMan(c, t, 150, G + 120, 110, { face: 'worried', look: 1, seed: 261, pose: { tilt: -0.5 }, alpha: ek }); coatMan(c, t, 210, G + 120, 114, { face: 'worried', look: 1, seed: 271, pose: { tilt: -0.5 }, alpha: ek }); question(c, 180, 590, 30, t, ek, CH.chalk); }
}
function sFriends(c, t, L) {
  const s0 = L.a('friends') - 0.2, p = seg(t, s0, s0 + 0.5), pk = has(L, 'police') ? seg(t, L.a('police') - 0.1, L.a('police') + 0.4) : 0;
  ground(c, t, p);
  coatMan(c, t, 130, G, 140, { p, seed: 261, face: 'flat', coat: 0 }); coatMan(c, t, 210, G, 144, { p, seed: 271, face: 'flat', coat: 0 });
  // their interest: the spiritual + the scientific
  const tk = seg(t, L.w('friends', 'आध्यात्मिक', 3.5) - 0.2, L.w('friends', 'आध्यात्मिक', 3.5) + 0.4);
  if (tk > 0) {
    stroke(c, circlePts(200, 280, 150, 80), t, { p: tk, w: 2.2, seed: 1601 }); for (let i = 0; i < 3; i++) stroke(c, circlePts(170 - i * 8, 380 + i * 22, 8 - i * 2), t, { p: tk, w: 2, seed: 1602 + i });
    // a spiral (spirit) and a flask (science)
    const sp = []; for (let i = 0; i < 40; i++) { const a = i * 0.45, r = i * 0.9; sp.push([130 + Math.cos(a) * r, 280 + Math.sin(a) * r]); } stroke(c, sp, t, { p: tk, w: 2.2, seed: 1605, col: CH.pink });
    stroke(c, [[245, 240], [245, 265], [215, 315], [295, 315], [265, 265], [265, 240]], t, { p: seg(t, L.w('friends', 'वैज्ञानिक', 4.3) - 0.1, L.w('friends', 'वैज्ञानिक', 4.3) + 0.3), w: 2.4, seed: 1606, col: CH.green });
    fill(c, [[226, 298], [284, 298], [295, 315], [215, 315]], CH.green, 0.35 * tk);
  }
  // the police: maybe a dangerous experiment
  if (pk > 0) {
    stick(c, { x: 420, y: G, h: 160, t, p: pk, cap: true, face: 'worried', look: -1, seed: 711, pose: { armL: [-1.2, -0.9] } });
    box(c, 352, 470, 30, 40, t, { p: pk, seed: 1611, w: 2 });
    const wk = seg(t, L.w('police', 'ख़तरनाक', 2.4) - 0.1, L.w('police', 'ख़तरनाक', 2.4) + 0.3);
    if (wk > 0) { stroke(c, [[420, 190], [460, 260], [380, 260], [420, 190]], t, { col: R, w: 3, seed: 1612, p: wk }); text(c, '!', 420, 238, 30, { col: R, alpha: wk }); label(c, 'ख़तरनाक एक्सपेरिमेंट?', 330, 320, 22, t, { k: wk, col: R, seed: 1613 }); }
  }
}
function sUFO(c, t, L) {
  const s0 = L.a('then') - 0.2, p = seg(t, s0, s0 + 0.6);
  for (const [x, y] of [[60, 90], [150, 170], [250, 70], [340, 140], [470, 110], [500, 230], [90, 260]]) { c.beginPath(); c.arc(x, y, 1.6, 0, TAU); c.fillStyle = `rgba(239,236,228,${0.55 * p})`; c.fill(); }
  hill(c, t, p, { name: seg(t, L.a('then') + 0.3, L.a('then') + 0.7) * (1 - seg(t, L.a('glow'), L.a('glow') + 0.3)) });
  lyingMan(c, t, 335, 452, 70, { seed: 241, alpha: 0.6 }); lyingMan(c, t, 330, 432, 64, { seed: 251, alpha: 0.5 });
  // the woman who saw it
  const wk = seg(t, L.a('woman') + 0.1, L.a('woman') + 0.5), pt = seg(t, L.w('glow', 'चमकती', 3), L.w('glow', 'चमकती', 3) + 0.3);
  if (wk > 0) {
    const f = stick(c, { x: 64, y: 650, h: 120, t, p: wk, face: pt > 0 ? 'o' : 'worried', look: 1, seed: 291, pose: { armR: [lerp(0.4, 2.4, pt), 0.1] } });
    stroke(c, [[64 - 22, 650 - 120 * 0.3], [64 + 22, 650 - 120 * 0.3], [64 + 32, 650 - 120 * 0.08], [64 - 32, 650 - 120 * 0.08], [64 - 22, 650 - 120 * 0.3]], t, { p: wk, w: 2.2, col: CH.pink, seed: 292 });
    stroke(c, [[f.head[0] - f.R, f.head[1] - 2], [f.head[0] - f.R * 1.1, f.head[1] + f.R * 1.4]], t, { p: wk, w: 2.2, seed: 293 }); stroke(c, [[f.head[0] + f.R, f.head[1] - 2], [f.head[0] + f.R * 1.1, f.head[1] + f.R * 1.4]], t, { p: wk, w: 2.2, seed: 294 });
    label(c, 'एक स्थानीय महिला', 120, 470, 18, t, { k: wk * (1 - seg(t, L.a('ufo'), L.a('ufo') + 0.3)), seed: 1701 });
  }
  // the glowing thing hovering over the hill
  const uk = seg(t, L.w('glow', 'नारंगी', 1.4) - 0.2, L.w('glow', 'नारंगी', 1.4) + 0.6), hov = Math.sin(t * 2.2) * 6;
  ufo(c, 320, 250 + hov, 46, t, uk);
  if (uk > 0) for (let i = -2; i <= 2; i++) stroke(c, [[320 + i * 10, 270 + hov], [320 + i * 30, 440]], t, { col: Math.floor(t * 4) % 2 ? ORANGE : B, w: 1.2, seed: 1702 + i, alpha: 0.25 * uk });
  label(c, 'UFO?', 440, 170, 30, t, { k: seg(t, L.a('ufo') + 0.1, L.a('ufo') + 0.5), col: ORANGE, seed: 1710 });
  // no proof that it had anything to do with them
  const nk = seg(t, L.w('noproof', 'सबूत', 1.2) - 0.1, L.w('noproof', 'सबूत', 1.2) + 0.5);
  if (nk > 0) { for (let i = 0; i < 6; i++) line(c, [320, 300 + i * 22], [322, 312 + i * 22], t, { col: R, w: 2.4, seed: 1711 + i, alpha: nk }); stroke(c, [[290, 340], [350, 400]], t, { col: R, w: 4, seed: 1720, p: seg(t, L.w('noproof', 'सबूत', 1.2) + 0.2, L.w('noproof', 'सबूत', 1.2) + 0.5) }); stroke(c, [[350, 340], [290, 400]], t, { col: R, w: 4, seed: 1721, p: seg(t, L.w('noproof', 'सबूत', 1.2) + 0.35, L.w('noproof', 'सबूत', 1.2) + 0.6) }); label(c, 'कोई सबूत नहीं', 150, 180, 22, t, { k: nk, col: R, seed: 1722 }); }
}
function sMask(c, t, L) {
  const s0 = L.a('stranger') - 0.2, p = seg(t, s0, s0 + 0.6), z = 1 + 0.12 * E(t, L.a('examined'), L.b('examined'));
  c.save(); c.translate(270, 380); c.scale(z, z); c.translate(-270, -380);
  glow(c, 270, 380, 280, '200,205,215', 0.06 * p);
  leadMask(c, 270, 380, 170, t, { k: seg(t, L.a('examined') - 0.2, L.a('examined') + 0.5), seed: 1801, w: 3.4 });
  // where the eyes would go: nothing
  const ek = seg(t, L.w('noholes', 'आँखों', 1.2) - 0.1, L.w('noholes', 'आँखों', 1.2) + 0.4);
  if (ek > 0) { for (const s of [-1, 1]) { stroke(c, circlePts(270 + s * 40, 350, 20, 14), t, { col: R, w: 2.4, seed: 1802 + s, p: ek }); stroke(c, [[270 + s * 40 - 12, 340], [270 + s * 40 + 12, 360]], t, { col: R, w: 3, seed: 1804 + s, p: seg(ek, 0.5, 1) }); } label(c, 'आँखों के छेद नहीं', 270, 210, 22, t, { k: ek, col: R, seed: 1806 }); }
  // where a strap would go: nothing
  const sk = seg(t, L.w('noholes', 'पट्टा', 3) - 0.1, L.w('noholes', 'पट्टा', 3) + 0.4);
  if (sk > 0) { for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) line(c, [270 + s * (95 + i * 18), 370], [270 + s * (104 + i * 18), 370], t, { col: CH.grey, w: 2.2, seed: 1807 + i + s * 10, alpha: sk }); stroke(c, [[270 + s * 150 - 10, 358], [270 + s * 150 + 10, 382]], t, { col: R, w: 3, seed: 1830 + s, p: sk }); } label(c, 'पट्टा नहीं', 270, 560, 22, t, { k: sk, col: R, seed: 1832 }); }
  c.restore();
  if (t > L.a('how')) question(c, 440, 210, 60, t, seg(t, L.a('how'), L.a('how') + 0.4), Y);
  label(c, 'तो काम कैसे करते?', 270, 640, 22, t, { k: seg(t, L.a('how') + 0.3, L.a('how') + 0.7), col: Y, seed: 1833 });
}
function sForensic(c, t, L) {
  const s0 = L.a('forensic') - 0.2, p = seg(t, s0, s0 + 0.6);
  // the clipboard: cause of death ???
  box(c, 120, 200, 220, 300, t, { p, seed: 1901 }); box(c, 195, 188, 70, 24, t, { p, seed: 1902, w: 2.2 });
  text(c, 'फ़ॉरेंसिक रिपोर्ट', 230, 240, 20, { alpha: p });
  const ik = seg(t, L.a('noinjury') + 0.2, L.a('noinjury') + 0.6), ck = seg(t, L.w('noinjury', 'वजह', 3.5) - 0.1, L.w('noinjury', 'वजह', 3.5) + 0.4);
  writeOn(c, 'चोट: नहीं', 140, 300, 20, ik); writeOn(c, 'मौत की वजह:', 140, 350, 20, ck); writeOn(c, '???', 270, 350, 26, seg(ck, 0.6, 1), R);
  const rk = has(L, 'remains') ? seg(t, L.a('remains') + 0.2, L.a('remains') + 0.8) : 0;
  writeOn(c, 'केमिकल टेस्ट:', 140, 400, 20, rk); writeOn(c, '???', 278, 400, 26, seg(rk, 0.6, 1), R);
  // test tubes
  for (let i = 0; i < 3; i++) { const x = 390 + i * 36, k = seg(t, L.a('forensic') + 0.3 + i * 0.15, L.a('forensic') + 0.7 + i * 0.15); stroke(c, [[x - 10, 380], [x - 10, 470], ...circlePts(x, 470, 10, 10, Math.PI, -0.5, 8), [x + 10, 470], [x + 10, 380]], t, { p: k, w: 2.4, seed: 1910 + i }); fill(c, [[x - 9, 430], [x + 9, 430], [x + 9, 470], [x - 9, 470]], [B, CH.green, CH.pink][i], 0.4 * k); }
  line(c, [370, 400], [490, 400], t, { p: rk, w: 2.4, seed: 1915 });
  question(c, 430, 330, 40, t, seg(t, L.b('noinjury') - 0.8, L.b('noinjury') - 0.4), R);
}
function sCase(c, t, L) {
  const s0 = L.a('theories') - 0.2, p = seg(t, s0, s0 + 0.5), arc = seg(t, L.a('archived') - 0.1, L.a('archived') + 0.6);
  c.save(); c.globalAlpha *= 1 - 0.75 * arc;
  // theory 1: a failed experiment (smoking flask)
  const e1 = seg(t, L.w('theories', 'नाकाम', 2.2) - 0.2, L.w('theories', 'नाकाम', 2.2) + 0.3);
  if (e1 > 0) { box(c, 40, 230, 210, 220, t, { p: e1, seed: 2001 }); stroke(c, [[130, 300], [130, 330], [95, 400], [175, 400], [140, 330], [140, 300]], t, { p: e1, w: 2.4, seed: 2002, col: CH.green }); for (let i = 0; i < 3; i++) stroke(c, circlePts(138 + i * 8, 280 - i * 18 - (t * 20) % 16, 7 + i * 3), t, { w: 1.8, col: CH.grey, seed: 2003 + i, alpha: e1 * 0.7 }); text(c, 'नाकाम एक्सपेरिमेंट?', 145, 425, 17, { alpha: e1 }); }
  // theory 2: robbery (an empty wallet, the money flying off)
  const e2 = seg(t, L.w('theories', 'लूट', 3.6) - 0.2, L.w('theories', 'लूट', 3.6) + 0.3);
  if (e2 > 0) {
    box(c, 290, 230, 210, 220, t, { p: e2, seed: 2011 }); box(c, 345, 330, 100, 64, t, { p: e2, seed: 2012 }); line(c, [345, 350], [445, 350], t, { p: e2, seed: 2013, w: 2 });
    text(c, 'लूट?', 395, 425, 20, { alpha: e2 });
    const mk = seg(t, L.w('money', 'पैसे', 1.6), L.b('money'));
    for (let i = 0; i < 5; i++) { const d = clamp(mk * 1.4 - i * 0.12); if (d <= 0) continue; note(c, 395 + Math.sin(i * 2.1) * 40 * d + i * 6, 340 - d * (120 + i * 22), t + i, 1 - seg(d, 0.7, 1), i, CH.green); }
    if (mk > 0.3) label(c, 'पैसे ग़ायब', 395, 200, 22, t, { k: seg(mk, 0.3, 0.6), col: R, seed: 2014 });
  }
  c.restore();
  // the case is closed with no answer
  folder(c, 270, 380, t, arc, seg(t, L.w('archived', 'बंद', 3.8), L.w('archived', 'बंद', 3.8) + 0.25));
}
function sQs(c, t, L) {
  const s0 = L.a('fifty') - 0.2, p = seg(t, s0, s0 + 0.5);
  const yr = seg(t, L.a('fifty') + 0.3, L.a('fifty') + 1.5);
  text(c, '1966', 170, 190, 40, { col: CH.grey, alpha: p }); stroke(c, [[230, 190], [320, 190]], t, { p: yr, w: 2.4, seed: 2101 }); stroke(c, [[308, 180], [320, 190], [308, 200]], t, { p: yr, w: 2.4, seed: 2102 }); text(c, 'आज', 370, 190, 40, { col: Y, alpha: yr });
  label(c, '60 साल बाद भी…', 270, 250, 20, t, { k: seg(t, L.w('fifty', 'सवाल', 2.6), L.w('fifty', 'सवाल', 2.6) + 0.3), seed: 2103 });
  [['q1', 'क्या निगला था?', 330], ['q2', 'सीसे के मास्क क्यों?', 395], ['q3', 'कौन सा सिग्नल?', 460], ['q4', 'पहाड़ी पर क्या हुआ?', 525]].forEach(([id, s, y], i) => {
    const k = seg(t, L.a(id), L.a(id) + 0.3);
    if (k > 0) { text(c, `${i + 1}.`, 100, y, 22, { col: CH.grey, alpha: k }); label(c, s, 290, y, 22, t, { k, col: i === 3 ? R : CH.chalk, seed: 2110 + i }); }
  });
  capsule(c, 470, 330, 13, t, seg(t, L.a('q1') + 0.2, L.a('q1') + 0.5)); leadMask(c, 478, 395, 20, t, { k: seg(t, L.a('q2') + 0.2, L.a('q2') + 0.5), seed: 2120 }); rings(c, 474, 460, t, seg(t, L.a('q3') + 0.2, L.a('q3') + 0.5), Y, 0, 2121);
}
function sEnd(c, t, L) {
  const s0 = L.a('scary') - 0.2, p = seg(t, s0, s0 + 0.6);
  hill(c, t, p);
  // the two of them walking up the hill, again (an echo)
  const w = E(t, L.a('scary'), L.b('time')), x = lerp(90, 290, w);
  const fade = 1 - seg(t, L.w('never', 'जान', 1.6), L.b('never'));
  coatMan(c, t, x, hillY(x), 100, { walking: w < 1, seed: 261, alpha: 0.75 * fade, look: 1 }); coatMan(c, t, x + 36, hillY(x + 36), 104, { walking: w < 1, ph: 1.6, seed: 271, alpha: 0.75 * fade, look: 1 });
  // they knew: a purpose, a spot marked on the hill
  const kk = seg(t, L.w('knew', 'मक़सद', 4.2) - 0.2, L.w('knew', 'मक़सद', 4.2) + 0.3);
  if (kk > 0) { stroke(c, [[290, 446], [310, 466]], t, { col: R, w: 3.4, seed: 2201, p: kk }); stroke(c, [[310, 446], [290, 466]], t, { col: R, w: 3.4, seed: 2202, p: seg(kk, 0.4, 1) }); label(c, 'ख़ास मक़सद', 300, 380, 20, t, { k: kk, col: R, seed: 2203 }); }
  // they even wrote down the time
  const tk = seg(t, L.a('time'), L.a('time') + 0.4);
  clock(c, 140, 200, 16, '4:30', t, Y, tk); clock(c, 400, 200, 16, '6:30', t, Y, seg(t, L.a('time') + 0.3, L.a('time') + 0.7));
  // never found out what they waited for: the sky above the hill, waiting
  const nk = seg(t, L.a('never') + 0.3, L.a('never') + 0.8);
  if (nk > 0) { glow(c, 300, 140, 200, '134,174,232', 0.12 * nk * (0.7 + 0.3 * Math.sin(t * 3))); rings(c, 300, 140, t, nk, B, 0, 2211); }
}
const SCENES = [['hook', sHook], ['real', sReal], ['aug17', sTrip], ['worse', sNote], ['plan', sPlan], ['friends', sFriends], ['then', sUFO], ['stranger', sMask], ['forensic', sForensic], ['theories', sCase], ['fifty', sQs], ['scary', sEnd]];

export default {
  ...LOOK,
  slug: 'lead-masks', title: 'सीसे के मास्क पहने दो आदमी… किस सिग्नल का इंतज़ार था?',   // title = the cover text
  voices: { nar: VOICE.nar },
  music: { root: 40, scale: 'phrygian', prog: [0, 1, 0, 6], chord: 6.5, level: 0.055, bells: false, pulse: false, warmth: 460, duck: 0.55, attack: 2 },
  ambience: tl => { const S = tl.at(0), Ls = S.lines, T = S.start, at = k => T + Ls[K[k]].a; return [
    { type: 'wind', from: 0, to: at('real'), gain: 0.35 }, { type: 'drone', from: 0, to: tl.total, gain: 0.45 },
    { type: 'night', from: at('then'), to: at('stranger'), gain: 0.4 }, { type: 'room', from: at('forensic'), to: at('fifty'), gain: 0.3 },
    { type: 'clock', from: at('worse'), to: at('plan'), gain: 0.15 }, { type: 'wind', from: at('scary'), to: tl.total, gain: 0.35 }]; },
  cover: { shot: 'case', at: 0.609 },   // the big lead mask, alone
  shots: [
    { id: 'case', min: 0, lead: 0.1, tail: 0.6, gap: 0.18, oneTake: { tighten: 0.4 },
      vo: LINES,
      sfx: [
        [0.15, 'pop', { f: 1800, gain: 0.2 }],
        [s => s.lines[K.hook].a + 0.4, 'steps', { n: 5, gap: 0.5, gain: 0.2 }],
        [s => wAt(s, 'hook', 'लाशें', 3), 'stinger', { gain: 0.5, root: 40 }],
        [s => wAt(s, 'masks', 'मास्क', 2.5), 'metal', { gain: 0.35 }], [s => wAt(s, 'note', 'नोट', 1.2), 'paper', { gain: 0.4 }],
        [s => s.lines[K.real].a, 'riser', { dur: 1.2, gain: 0.18 }],
        [s => s.lines[K.instead].a, 'steps', { n: 6, gap: 0.42, gain: 0.2 }],
        [s => s.lines[K.found].a + 0.1, 'stinger', { gain: 0.5, root: 40 }],
        [s => s.lines[K.worse].a, 'riser', { dur: 1.6, gain: 0.22 }],
        ...['n1', 'n2', 'n3', 'n4'].map(id => [s => s.lines[K[id]].a + 0.05, 'scribble', { gain: 0.35 }]),
        [s => s.lines[K.n4].b + 0.05, 'stinger', { gain: 0.55, root: 40 }],
        [s => s.lines[K.again].a, 'heartbeat', { n: 4, gap: 0.6, gain: 0.6 }],
        [s => s.lines[K.whom].a + 0.3, 'drone', { dur: 2, gain: 0.2 }],
        [s => wAt(s, 'glow', 'नारंगी', 1.4), 'glitch', { gain: 0.25 }], [s => wAt(s, 'glow', 'नारंगी', 1.4), 'riser', { dur: 1.8, gain: 0.2 }],
        [s => wAt(s, 'noproof', 'सबूत', 1.2) + 0.2, 'scribble', { gain: 0.3 }],
        [s => s.lines[K.examined].a, 'metal', { gain: 0.4 }], [s => wAt(s, 'noholes', 'आँखों', 1.2), 'hit', { gain: 0.35 }], [s => wAt(s, 'noholes', 'पट्टा', 3), 'hit', { gain: 0.35 }],
        [s => s.lines[K.forensic].a, 'camera', { gain: 0.35 }],
        [s => wAt(s, 'money', 'पैसे', 1.6), 'coins', { gain: 0.3 }],
        [s => wAt(s, 'archived', 'बंद', 3.8), 'thud', { gain: 0.7 }], [s => wAt(s, 'archived', 'बंद', 3.8), 'stinger', { gain: 0.4, root: 40 }],
        ...['q1', 'q2', 'q3', 'q4'].map(id => [s => s.lines[K[id]].a, 'pop', { f: 500, gain: 0.15 }]),
        [s => s.lines[K.time].a, 'tick', { gain: 0.4 }], [s => s.lines[K.time].a + 0.3, 'tick', { gain: 0.4 }],
        [s => s.lines[K.never].b, 'boom', { gain: 0.45 }],
      ],
      draw: sequence(K, SCENES, { after: (c, t, L) => endQuestion(c, t, L) }) },
  ],
};
// the time of a word in a line, from the shot's lines (for sfx)
function wAt(s, id, word, fb) { const L = s.lines[K[id]]; const i = (L.words || []).findIndex(o => o.w.replace(/[^ऀ-ॿ\w:+]/g, '').includes(word)); return i >= 0 ? L.a + L.words[i].t : L.a + fb; }
