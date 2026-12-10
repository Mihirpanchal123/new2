// "क्वांटम कंप्यूटर vs HTTPS": info reel #2 for the @unfiltered.80s page (scripts/explainer-quantum-https.md).
// It follows stories/shttps.mjs (same neon internet-city look, चिट्ठी and the spy drone come back) but is faster (voice
// pace 1.3, a new visual every 1.5–2 s) and carries more information, with an example for every idea: harvest-now-
// decrypt-later (a stolen tijori), RSA as a maths puzzle (15 = 3 × 5 vs a 617-digit number), Shor + Q-Day, PQC = a new
// lock on the same house, ML-KEM already in Chrome/Firefox/Safari, 38× bigger signatures → Merkle Tree Certificates (one
// stamp on the guest list), NIST 2030/2035, who is affected, what to do. Ends on ONE poll question; the answer (B, the
// medical report) is never given. Facts + sources: the script doc.
// Make it:  node make.mjs --reel=quantum
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, glow, cel, S, prepLines } from '../paw.mjs';
import { phone } from '../adult.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS, DEVA, person2, CROWD_COLS } from '../riddlekit.mjs';
import { flash, qMarks, KK, heart, tag, topTag, flipC, redStamp, NAV, GOLD, EN, PAPER } from '../s3kit.mjs';
import { txt, pop, zoomAround, lock, warnTri, tick, cross, chipL, netBg, dataFlow, chitthi, drone, building, idCard, tipCard,
  TEAL, CORAL, AMBER, CREAM, INK, SKY0, PURP } from './shttps.mjs';

// ---------------------------------------------------------------- the script (one take: inside a line only commas)
const LINES = [
  { id: 'hook', text: 'आपका आज का बैंक डेटा, दस साल से पहले ही खुल सकता है!', gap: 0.15 },
  { id: 'intro', text: 'आज बात करेंगे, क्वांटम कंप्यूटर और एच टी टी पी एस की, यानी इंटरनेट के ताले की।', gap: 0.12 },
  { id: 'why', text: 'आपका यूपीआई, बैंक, पासवर्ड, सब इसी ताले के पीछे है, इसलिए ये जानना ज़रूरी है, चलो समझते हैं!', gap: 0.2 },
  { id: 'steal', text: 'हैकर आज ताला नहीं तोड़ रहे, बस आपका लॉक्ड डेटा, जमा कर रहे हैं।', gap: 0.12 },
  { id: 'eg1', text: 'जैसे कोई तिजोरी उठा ले जाए, और चाबी बनने का इंतज़ार करे।', gap: 0.12 },
  { id: 'name', text: 'इसे कहते हैं, हार्वेस्ट नाउ, डिक्रिप्ट लेटर।', gap: 0.15 },
  { id: 'qc', text: 'और वो चाबी बनाएगा, क्वांटम कंप्यूटर!', gap: 0.2 },
  { id: 'math', text: 'आज का एच टी टी पी एस ताला, एक गणित की पहेली है।', gap: 0.12 },
  { id: 'eg2', text: 'पंद्रह के फ़ैक्टर बताओ, तीन और पाँच, आसान!', gap: 0.12 },
  { id: 'eg3', text: 'पर छह सौ अंकों वाली संख्या के फ़ैक्टर, सुपरकंप्यूटर को भी, अरबों साल लगेंगे।', gap: 0.15 },
  { id: 'shor', text: 'पर बड़ा क्वांटम कंप्यूटर, शोर एल्गोरिदम से, ये कुछ दिनों में कर सकता है।', gap: 0.15 },
  { id: 'qday', text: 'ऐसा कंप्यूटर अभी नहीं है, जिस दिन बनेगा, वो होगा, क्यू-डे।', gap: 0.12 },
  { id: 'qbits', text: 'पहले लगता था, दो करोड़ क्यूबिट चाहिए, अब नई रिसर्च कहती है, दस लाख से भी कम!', gap: 0.12 },
  { id: 'fcast', text: 'इसलिए अंदाज़ा, दो हज़ार बावन से खिसककर, दो हज़ार चौंतीस हो गया!', gap: 0.25 },
  { id: 'rehook', text: 'तो क्या, इंटरनेट का ताला ख़त्म? बिल्कुल नहीं!', gap: 0.15 },
  { id: 'new', text: 'घर वही, बस ताला नया, इसे कहते हैं, पोस्ट-क्वांटम क्रिप्टोग्राफी।', gap: 0.12 },
  { id: 'two', text: 'इसके दो हिस्से हैं।', gap: 0.1 },
  { id: 'key1', text: 'पहला, चाबी, ये बदलाव हो चुका है!', gap: 0.12 },
  { id: 'key2', text: 'क्रोम, फ़ायरफ़ॉक्स और सफ़ारी में, एम एल केम नाम का, क्वांटम-सेफ़ ताला, पहले से लगा है।', gap: 0.12 },
  { id: 'key3', text: 'आज आधे से ज़्यादा वेब ट्रैफ़िक, इसी नए ताले से चलता है।', gap: 0.15 },
  { id: 'cert1', text: 'दूसरा, वेबसाइट का आईडी कार्ड, यानी सर्टिफ़िकेट।', gap: 0.12 },
  { id: 'cert2', text: 'क्वांटम-सेफ़ सिग्नेचर, तीस गुना से भी बड़ा है, साइट स्लो हो जाएगी।', gap: 0.12 },
  { id: 'mtc1', text: 'इसलिए गूगल ला रहा है, मर्कल ट्री सर्टिफ़िकेट।', gap: 0.12 },
  { id: 'eg4', text: 'जैसे हर मेहमान का अलग पास बनाने की जगह, एक लिस्ट पर, एक ही मुहर लगा दो।', gap: 0.12 },
  { id: 'mtc2', text: 'क्रोम, क्लाउडफ़्लेयर और लेट्स एनक्रिप्ट, दो हज़ार सत्ताईस तक, इन्हें लाने की तैयारी में हैं।', gap: 0.15 },
  { id: 'nist', text: 'अमेरिका की निस्ट ने डेडलाइन दे दी, पुराने ताले, दो हज़ार पैंतीस के बाद बंद!', gap: 0.12 },
  { id: 'nsa', text: 'और इसी दिसंबर, अमेरिका की एन एस ए ने, अपने सिस्टम्स से कहा, नया ताला, तुरंत लगाओ!', gap: 0.2 },
  { id: 'who1', text: 'असर किस पर? सबसे पहले बदल रही हैं, सरकारें और बड़ी टेक कंपनियाँ।', gap: 0.12 },
  { id: 'who2', text: 'जिन वेबसाइट्स के सर्वर पुराने हैं, उन्हें अपडेट करना ही होगा।', gap: 0.12 },
  { id: 'who3', text: 'और बिना अपडेट वाले पुराने फ़ोन, पुराने ताले पर ही अटके रहेंगे।', gap: 0.2 },
  { id: 'tip1', text: 'आपको क्या करना है? फ़ोन और ब्राउज़र अपडेट रखो, बस!', gap: 0.12 },
  { id: 'tip2', text: 'और बैंकिंग के लिए, ऐसा फ़ोन मत चलाओ, जिसे अपडेट नहीं मिलते।', gap: 0.25 },
  { id: 'q', text: 'हैकर ने ये चार चीज़ें चुरा लीं, तो क्यू-डे पर, सबसे बड़ा ख़तरा किसका है?', gap: 0.15 },
  { id: 'opts', text: 'ए— आज का ओटीपी, बी— आपकी मेडिकल रिपोर्ट, सी— कल की मूवी टिकट, डी— पुरानी इंस्टा स्टोरी।', gap: 0.25 },
  { id: 'poll', text: 'पोल में वोट करो, कमेंट में बताओ, सही जवाब, अगली वीडियो में!', gap: 0.15 },
  { id: 'outro', text: 'ऐसी ही काम की बातों के लिए, फ़ॉलो करो!', gap: 0.2 },
  { id: 'end', text: 'END', silent: true, nosub: true, dur: 3.2, gap: 0.05 },   // the question card holds (for the poll sticker)
];
// measured on the take (onsets of vo/squantum-00-28.wav) so the A–D cards pop on the letters
const OPTL = LINES.find(l => l.id === 'opts');
OPTL.wordTimes = [0.07, 0.4, 0.62, 0.75, 1.34, 1.77, 2.0, 2.3, 2.92, 3.35, 3.52, 3.65, 3.85, 4.29, 4.68, 4.98, 5.2];   // measured on the take (vo/squantum-00-30.wav)
if (OPTL.wordTimes && OPTL.wordTimes.length !== OPTL.text.split(/\s+/).length) throw new Error('squantum: opts wordTimes count');
const K = prepLines(LINES);
const TAKE = { pace: 1.4, tighten: 0, align: 'dtw' };
const OPTS = ['A) AAJ KA OTP', 'B) AAPKI MEDICAL REPORT', 'C) KAL KI MOVIE TICKET', 'D) PURANI INSTA STORY'];

// ---------------------------------------------------------------- the timeline
const optIdx = text => text.split(/\s+/).map((w, i) => (/^(ए|बी|सी|डी)—/.test(w) ? i : -1)).filter(i => i >= 0);
function times(L) {
  const A = L.a, B = L.b, fr = (id, f) => A(id) + (B(id) - A(id)) * f, T = { A, B, fr };
  const ow = L.words('opts'), oi = optIdx(LINES[K.opts].text);
  T.o = oi.map((i, j) => (ow[i] ? A('opts') + ow[i].t : fr('opts', j * 0.25)) - 0.08);
  return T;
}
const GOLDC = '#e8b04a', GOLDD = '#b07a22';

// ---------------------------------------------------------------- new pieces
// a locked data box (a small chest): o.label, o.open 0..1, o.col, o.icon(c) drawn on the front
function dataBox(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const col = o.col || '#24408f', op = o.open || 0;
  if (op > 0) { c.save(); c.globalAlpha *= op; for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.22 + Math.sin(t * 2 + i) * 0.03; c.fillStyle = i % 2 ? 'rgba(255,214,120,0.5)' : 'rgba(255,255,255,0.35)'; c.beginPath(); c.moveTo(0, -36); c.lineTo(Math.cos(a - 0.06) * 260, -36 + Math.sin(a - 0.06) * 260); c.lineTo(Math.cos(a + 0.06) * 260, -36 + Math.sin(a + 0.06) * 260); c.closePath(); c.fill(); } c.restore(); glow(c, 0, -40, 160, AMBER, 0.6 * op); }
  // the body
  cel(c, () => rr(c, -60, -36, 120, 76, 8), col, S(col, 0.35), [0, 6], 2.8, INK);
  c.fillStyle = GOLDC; c.fillRect(-60, -6, 120, 8); c.fillRect(-40, -36, 8, 76); c.fillRect(32, -36, 8, 76);
  // the lid (rotates open about its back edge)
  c.save(); c.translate(0, -36); c.rotate(-op * 1.1); c.translate(0, 36);
  cel(c, () => rr(c, -64, -58, 128, 26, 8), S(col, -0.15), S(col, 0.2), [0, 4], 2.8, INK);
  c.fillStyle = GOLDC; c.fillRect(-40, -58, 8, 26); c.fillRect(32, -58, 8, 26);
  c.restore();
  if (op < 0.4) lock(c, 0, 10, 0.6, { col: AMBER });
  if (o.label) { rr(c, -54, 46, 108, 26, 6); c.fillStyle = '#0b1430'; c.fill(); txt(c, o.label, 0, 59, o.labelSize || 13, '#ffffff'); }
  if (o.icon) o.icon(c);
  c.restore();
}
// the golden "chandelier" (how real superconducting quantum computers look); o.glow 0..1
function chandelier(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const g = o.glow ?? 0.5;
  glow(c, 0, 120, 220, PURP, 0.25 + 0.45 * g);
  // the mount rod
  c.fillStyle = '#c9a050'; c.fillRect(-6, -150, 12, 40);
  const tiers = [[-110, 170], [-40, 140], [30, 112], [100, 86], [165, 62]];
  // coax lines between the plates (behind)
  for (let i = 0; i < tiers.length - 1; i++) { const [y0, w0] = tiers[i], [y1, w1] = tiers[i + 1];
    for (let k = -3; k <= 3; k++) { const xa = k / 3 * w0 * 0.42, xb = k / 3 * w1 * 0.42; c.strokeStyle = k % 2 ? '#d99a3a' : '#f3c66a'; c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(xa, y0 + 8); c.bezierCurveTo(xa, (y0 + y1) / 2, xb + Math.sin(k) * 8, (y0 + y1) / 2, xb, y1 - 6); c.stroke();
      if ((k + i) % 3 === 0) { c.save(); c.translate((xa + xb) / 2, (y0 + y1) / 2); c.strokeStyle = '#b07a22'; c.lineWidth = 2; for (let r = 0; r < 4; r++) { c.beginPath(); c.ellipse(0, r * 4 - 6, 7, 2.5, 0, 0, Math.PI * 2); c.stroke(); } c.restore(); } } }
  // the plates
  tiers.forEach(([yy, w], i) => { cel(c, () => { c.beginPath(); c.ellipse(0, yy, w / 2, 11, 0, 0, Math.PI * 2); }, i % 2 ? '#f0c060' : GOLDC, GOLDD, [0, 4], 2.4, '#5a3a10');
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(-w * 0.18, yy - 3, w * 0.14, 3, 0, 0, Math.PI * 2); c.fill(); });
  // the chip at the bottom
  const p = 0.6 + 0.4 * Math.sin(t * 5);
  glow(c, 0, 200, 90, '#c084fc', (0.4 + 0.6 * g) * p);
  cel(c, () => rr(c, -22, 184, 44, 28, 5), '#7c3aed', '#5b21b6', [0, 3], 2.2, '#2a0a60');
  c.restore();
}
// a little calendar page: o.top text, o.big text, o.circle 0..1 (red circle)
function calPage(c, x, y, s, k, o = {}) {
  if (k <= 0) return; c.save(); c.translate(x, y); const sc = ease.back(clamp(k)) * s; c.scale(sc, sc); c.rotate(o.rot ?? 0.04); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowOffsetY = 6; c.shadowBlur = 10; rr(c, -80, -90, 160, 180, 12); c.fillStyle = '#ffffff'; c.fill(); c.shadowColor = 'transparent';
  c.save(); rr(c, -80, -90, 160, 180, 12); c.clip(); c.fillStyle = '#e53935'; c.fillRect(-80, -90, 160, 44); c.restore();
  for (const sd of [-1, 1]) { c.fillStyle = '#333'; rr(c, sd * 40 - 5, -100, 10, 22, 4); c.fill(); }
  txt(c, o.top || '', 0, -68, 18, '#ffffff'); txt(c, o.big || '', 0, 20, o.bigSize || 44, NAV);
  if (o.circle > 0) { c.save(); c.strokeStyle = '#e53935'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.ellipse(0, 20, 70, 42, -0.1, -0.5, -0.5 + Math.PI * 2 * ease.out(clamp(o.circle))); c.stroke(); c.restore(); }
  c.restore();
}
// a hex "new lock" ring around a lock
function hexRing(c, x, y, R, k, t, col = TEAL) {
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(t * 0.5); c.globalAlpha *= clamp(k * 2); c.strokeStyle = col; c.lineWidth = 4; c.shadowColor = col; c.shadowBlur = 14;
  c.beginPath(); for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI * 2, r = R * (0.6 + 0.4 * ease.back(clamp(k))); i ? c.lineTo(Math.cos(a) * r, Math.sin(a) * r) : c.moveTo(Math.cos(a) * r, Math.sin(a) * r); } c.stroke(); c.restore();
}
// a server rack: o.old (dusty + cobwebs), o.alert 0..1
function rack(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  cel(c, () => rr(c, -70, -150, 140, 300, 10), o.old ? '#4a4a52' : '#1e2a55', o.old ? '#36363c' : '#141d40', [6, 0], 2.6, INK);
  for (let i = 0; i < 8; i++) { const yy = -132 + i * 34; rr(c, -58, yy, 116, 26, 4); c.fillStyle = o.old ? '#3a3a40' : '#0b1430'; c.fill();
    for (let j = 0; j < 3; j++) { const on = o.old ? (Math.floor(t * 2 + i + j) % 5 === 0) : (Math.floor(t * 6 + i * 3 + j) % 3 !== 0); circ(c, 38 + j * 7, yy + 13, 2.4); c.fillStyle = on ? (o.old ? '#d0a040' : TEAL) : '#2a2f45'; c.fill(); } }
  if (o.old) { c.strokeStyle = 'rgba(230,230,230,0.7)'; c.lineWidth = 1.2; for (const [cx, cy, sx] of [[-70, -150, 1], [70, -150, -1]]) { for (let r = 1; r <= 4; r++) { c.beginPath(); c.arc(cx, cy, r * 12, sx > 0 ? 0 : Math.PI / 2, sx > 0 ? Math.PI / 2 : Math.PI); c.stroke(); } for (let a = 0; a <= 4; a++) { const an = (sx > 0 ? 0 : Math.PI / 2) + a / 4 * Math.PI / 2; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(an) * 50, cy + Math.sin(an) * 50); c.stroke(); } }
    c.fillStyle = 'rgba(200,190,170,0.25)'; for (let i = 0; i < 30; i++) { const r = rng(i * 7)(); circ(c, -60 + r * 120, -150 + rng(i * 13)() * 300, 2); c.fill(); } }
  c.restore();
  if (o.alert > 0) { c.save(); c.translate(x, y - 150 * s - 40); const sc = ease.back(clamp(o.alert)); c.scale(sc, sc); rr(c, -120, -26, 240, 52, 10); c.fillStyle = Math.floor(t * 4) % 2 ? '#c62828' : '#e53935'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke(); txt(c, 'UPDATE REQUIRED', 0, 1, 20, '#ffffff'); c.restore(); }
}
// a key icon
function keyIcon(c, x, y, s, col = AMBER) {
  c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 3; c.fillStyle = col;
  circ(c, -18, 0, 14); c.fill(); c.stroke(); circ(c, -18, 0, 5); c.fillStyle = INK; c.fill();
  c.fillStyle = col; rr(c, -6, -5, 36, 10, 3); c.fill(); c.stroke(); c.fillRect(18, 4, 6, 10); c.fillRect(26, 4, 4, 8); c.restore();
}
// a progress ring
function ring(c, x, y, r, p, col, k) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2);
  c.lineWidth = 26; c.strokeStyle = 'rgba(255,255,255,0.12)'; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = col; c.lineCap = 'round'; c.shadowColor = col; c.shadowBlur = 16; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); c.stroke(); c.restore();
}

// ---------------------------------------------------------------- scene 1b: what this is about + why it matters (intro, why)
function sIntro(c, t, L) {
  const T = times(L), { A, B, fr } = T;
  netBg(c, t, 300 + t * 20, { glowCol: TEAL });
  // intro: quantum computer (left) VS the HTTPS lock (right)
  const ik = 1 - seg(t, A('why') - 0.1, A('why') + 0.3);
  if (ik > 0) { c.save(); c.globalAlpha *= ik;
    const lq = ease.out(seg(t, fr('intro', 0.06), fr('intro', 0.24))), rl = ease.out(seg(t, fr('intro', 0.47), fr('intro', 0.6)));
    if (lq > 0) { c.save(); c.globalAlpha *= clamp(lq * 2); chandelier(c, lerp(-120, 135, lq), 470, 0.72, t, { glow: 0.6 }); c.restore();
      tag(c, 135, 760, ['QUANTUM', 'COMPUTER'], lq, { kind: 'white', size: 20 }); }
    if (rl > 0) { c.save(); c.globalAlpha *= clamp(rl * 2); lock(c, lerp(660, 405, rl), 570, 3.2, { col: TEAL }); c.restore();
      tag(c, 405, 760, 'HTTPS', rl, { kind: 'green', size: 26 }); }
    const vk = pop(t, fr('intro', 0.53));
    if (vk > 0) { c.save(); c.translate(W / 2 + 2, 560); const sc = ease.back(clamp(vk)) * (1 + 0.04 * Math.sin(t * 6)); c.scale(sc, sc);
      txt(c, 'VS', 0, 0, 80, CORAL, { ol: 9 }); c.restore(); }
    chipL(c, W / 2, 860, 'HTTPS = INTERNET KA TAALA', seg(t, fr('intro', 0.72), fr('intro', 0.84)), AMBER, 17);
    c.restore(); }
  topTag(c, 'AAJ KA TOPIC', KK(t, A('intro') - 0.1, A('why')), { kind: 'tape', size: 30 });
  // why: UPI, BANK, PASSWORD fly into the lock
  const wk = seg(t, A('why') - 0.1, A('why') + 0.3);
  if (wk > 0) { c.save(); c.globalAlpha *= wk;
    const bob = Math.sin(t * 2.4) * 5;
    glow(c, W / 2, 520, 190, TEAL, 0.35 + 0.15 * Math.sin(t * 3));
    lock(c, W / 2, 520 + bob, 4.2, { col: TEAL });
    [['UPI', 125, 330, '#7c4dff', 0.07], ['BANK ₹', 415, 330, '#f6a821', 0.17], ['PASSWORD ***', W / 2, 790, CORAL, 0.27]].forEach(([nm, x, y, col, f0], i) => {
      const k = pop(t, fr('why', f0)), inn = ease.inOut(seg(t, fr('why', 0.37 + i * 0.04), fr('why', 0.5 + i * 0.04)));
      if (k <= 0 || inn >= 1) return;
      c.save(); c.globalAlpha *= 1 - inn; const px = lerp(x, W / 2, inn), py = lerp(y, 540, inn); c.translate(px, py); c.scale(1.7 * (1 - 0.7 * inn), 1.7 * (1 - 0.7 * inn));
      chipL(c, 0, 0, nm, k, col, 24); c.restore(); });
    chipL(c, W / 2, 740, 'SAB ISI TAALE KE PEECHHE', seg(t, fr('why', 0.4), fr('why', 0.52)), TEAL, 17);
    redStamp(c, W / 2, 330, 'ZAROORI!', seg(t, fr('why', 0.74), fr('why', 0.82)), { size: 52, rot: -0.08 });
    tag(c, W / 2, 840, 'CHALO SAMJHTE HAIN →', seg(t, fr('why', 0.88), fr('why', 0.96)), { kind: 'white', size: 22 });
    c.restore(); }
  topTag(c, 'JAANNA ZAROORI KYUN?', KK(t, A('why'), A('steal')), { kind: 'red', size: 30 });
}

// ---------------------------------------------------------------- scene 1: the stolen data (hook, steal, eg1, name)
function sVault(c, t, L) {
  const T = times(L), { A, B, fr } = T;
  netBg(c, t, t * 30, { glowCol: AMBER });
  // the hook: the box + the calendar flipping 2026 → 2036
  const hk = 1 - seg(t, A('intro') - 0.1, A('intro') + 0.3);
  if (hk > 0) {
    c.save(); c.globalAlpha *= hk;
    const yr = Math.round(2026 + 8 * ease.inOut(seg(t, fr('hook', 0.45), fr('hook', 0.68))));
    flipC(c, W / 2, 300, 'SAAL', String(yr), 1, { chg: (t * 8) % 1 < 0.5 && t > fr('hook', 0.45) && t < fr('hook', 0.68) ? 0.05 : 1, col: yr === 2034 ? '#ff6b6b' : '#ffffff' });
    const op = ease.out(seg(t, fr('hook', 0.7), fr('hook', 0.82)));
    dataBox(c, W / 2, 560 + Math.sin(t * 2) * 4, 1.9, t, { label: 'BANK DATA ₹', open: op });
    c.restore();
  }
  topTag(c, '10 SAAL SE PEHLE?', KK(t, -1, A('intro')), { kind: 'red', size: 32 });
  // steal: the godown on the right, boxes stream in, the drone hoovers
  const sk = seg(t, A('steal') - 0.1, A('steal') + 0.3) * (1 - seg(t, A('name') - 0.1, A('name') + 0.2));
  if (sk > 0) {
    c.save(); c.globalAlpha *= sk;
    // the godown
    const gx = 410, gy = 700;
    cel(c, () => { c.beginPath(); c.moveTo(gx - 120, gy); c.lineTo(gx - 120, gy - 220); c.lineTo(gx, gy - 290); c.lineTo(gx + 120, gy - 220); c.lineTo(gx + 120, gy); c.closePath(); }, '#2b2f45', '#1c1f30', [8, 0], 3, '#0a0c16');
    rr(c, gx - 90, gy - 190, 180, 40, 6); c.fillStyle = '#0b1430'; c.fill(); c.lineWidth = 2; c.strokeStyle = CORAL; c.stroke(); txt(c, 'DATA GODOWN', gx, gy - 170, 18, CORAL);
    rr(c, gx - 70, gy - 140, 140, 140, 4); c.fillStyle = '#16192a'; c.fill(); c.strokeStyle = '#3a4060'; c.lineWidth = 2; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(gx - 70, gy - 132 + i * 15); c.lineTo(gx + 70, gy - 132 + i * 15); c.stroke(); }
    // the stream of boxes (from the left, into the door)
    const st = A('steal');
    for (let i = 0; i < 9; i++) { const p = ((t - st) * 0.55 + i / 9) % 1; if (t < st + i * 0.12) continue; const bx = lerp(-40, gx - 30, p), by = lerp(480 + (i % 3) * 50, gy - 70, p) - Math.sin(p * Math.PI) * 60;
      c.save(); c.globalAlpha *= clamp((1 - p) * 4); dataBox(c, bx, by, 0.32, t, { col: ['#24408f', '#2e7d32', '#8e24aa'][i % 3] }); c.restore(); }
    // the counter
    const tb = Math.round(1 + 49 * ease.inOut(seg(t, A('steal') + 0.3, B('steal'))));
    chipL(c, gx, gy + 40, `JAMA: ${tb} TB`, 1, CORAL, 18);
    c.restore();
    // the drone (lifts a tijori in eg1)
    const lift = seg(t, A('eg1'), fr('eg1', 0.5));
    const dx = lerp(170, 300, lift), dy = lerp(380, 330, lift) + (t > fr('eg1', 0.5) ? 0 : 0);
    c.save(); c.globalAlpha *= sk; drone(c, dx, dy, 1.1, t, { look: [0.8, 0.5] });
    if (t > A('eg1') - 0.1) { c.strokeStyle = '#aab'; c.lineWidth = 2; c.beginPath(); c.moveTo(dx, dy + 28); c.lineTo(dx, dy + 90); c.stroke(); dataBox(c, dx, dy + 130, 0.75, t, { col: '#5a5a66', label: 'TIJORI', labelSize: 12 }); }
    c.restore();
    // the waiting bar
    const wk = seg(t, fr('eg1', 0.5), fr('eg1', 0.65)) * sk;
    if (wk > 0) { c.save(); c.globalAlpha *= wk; rr(c, 70, 230, 400, 64, 14); c.fillStyle = 'rgba(8,14,36,0.9)'; c.fill(); c.lineWidth = 2; c.strokeStyle = AMBER; c.stroke();
      txt(c, 'CHAABI KA INTEZAAR…', 270, 250, 16, AMBER); rr(c, 90, 266, 360, 14, 7); c.fillStyle = '#26314f'; c.fill(); rr(c, 90, 266, 360 * (0.03 + 0.05 * seg(t, fr('eg1', 0.6), B('eg1'))), 14, 7); c.fillStyle = AMBER; c.fill(); c.restore(); }
  }
  topTag(c, ['HACKER: CHORI AB,', 'KHOLENGE BAAD MEIN'], KK(t, A('steal'), A('eg1')), { kind: 'tape', size: 25 });
  topTag(c, 'TIJORI LE GAYA…', KK(t, A('eg1'), A('name')), { kind: 'white', size: 28 });
  // the name card
  const nk = seg(t, A('name') - 0.05, A('name') + 0.3);
  if (nk > 0) { c.save(); c.translate(W / 2, 470); const sc = ease.back(clamp(nk)); c.scale(sc, sc); c.rotate(-0.03);
    c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowOffsetY = 10; c.shadowBlur = 18; rr(c, -230, -120, 460, 240, 20); c.fillStyle = '#c62828'; c.fill(); c.shadowColor = 'transparent';
    c.lineWidth = 4; c.strokeStyle = '#fff'; rr(c, -218, -108, 436, 216, 14); c.stroke();
    txt(c, 'HARVEST NOW,', 0, -58, 40, '#ffffff'); txt(c, 'DECRYPT LATER', 0, -10, 40, GOLD);
    txt(c, 'चोरी अभी, खोलेंगे बाद में', 0, 56, 28, '#ffffff', { font: DEVA, w: 800 }); c.restore(); }
  flash(c, t, 0, 0.5);
}

// ---------------------------------------------------------------- scene 2: the maths lock + the quantum computer (qc … qday)
const DIGITS = (() => { const r = rng(617); let s = ''; for (let i = 0; i < 620; i++) s += Math.floor(r() * 10); return s; })();
function sQuantum(c, t, L) {
  const T = times(L), { A, B, fr } = T;
  netBg(c, t, 600, { top: '#0d0620', bot: '#24104f', glowCol: PURP });
  // the chandelier: drops in big, then parks top right
  const drop = ease.out(seg(t, A('qc') - 0.05, A('qc') + 0.6)), park = ease.inOut(seg(t, A('math') - 0.1, A('math') + 0.5));
  const shorK = seg(t, A('shor'), fr('shor', 0.4)) * (1 - seg(t, A('qday') - 0.1, A('qday') + 0.3));
  const cx = lerp(W / 2, 430, park), cy = lerp(lerp(-200, 420, drop), 250, park), cs = lerp(1.15, 0.5, park);
  chandelier(c, cx, cy, cs * (1 + 0.04 * shorK), t, { glow: 0.4 + shorK });
  tag(c, W / 2, 800, 'QUANTUM COMPUTER', KK(t, fr('qc', 0.4), A('math')), { kind: 'white', size: 26 });
  topTag(c, ['CHAABI BANAYEGA…', 'QUANTUM COMPUTER!'], KK(t, A('qc'), A('math')), { kind: 'tape', size: 26 });
  // math: the lock opens: "N = ? × ?"
  const mk = seg(t, A('math'), A('math') + 0.35) * (1 - seg(t, A('eg2') - 0.1, A('eg2') + 0.2));
  if (mk > 0) { c.save(); c.globalAlpha *= mk; lock(c, 200, 520, 3.4, { open: seg(t, fr('math', 0.5), fr('math', 0.7)), col: '#6b7bb0' });
    const pk = seg(t, fr('math', 0.6), fr('math', 0.8)); if (pk > 0) { tag(c, 200, 360, 'N = ? × ?', pk, { kind: 'white', size: 30 }); } c.restore(); }
  topTag(c, ['HTTPS KA TAALA =', 'GANIT KI PAHELI'], KK(t, A('math'), A('eg2')), { kind: 'tape', size: 25 });
  // eg2: 15 = 3 × 5 on a green chalk strip
  const ek = seg(t, A('eg2') - 0.05, A('eg2') + 0.25) * (1 - seg(t, A('eg3') - 0.1, A('eg3') + 0.15));
  if (ek > 0) { c.save(); c.globalAlpha *= ek; rr(c, 50, 400, 440, 150, 16); c.fillStyle = '#1f4d3a'; c.fill(); c.lineWidth = 8; c.strokeStyle = '#8a5a2b'; c.stroke();
    const s15 = '15 = 3 × 5', n = Math.floor(s15.length * seg(t, A('eg2') + 0.1, fr('eg2', 0.75)));
    c.font = `900 64px "Segoe Print", "Comic Sans MS", sans-serif`; c.fillStyle = '#f4f1e6'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(s15.slice(0, n), 90, 478); c.restore();
    tick(c, 450, 420, 1.4 * ease.back(seg(t, fr('eg2', 0.8), fr('eg2', 0.95)))); }
  topTag(c, 'CHHOTA NUMBER: AASAAN', KK(t, A('eg2'), A('eg3')), { kind: 'green', size: 28 });
  // eg3: the 617-digit number scrolls; a sweating supercomputer; the timer
  const nk = seg(t, A('eg3') - 0.05, A('eg3') + 0.25) * (1 - seg(t, A('qday') - 0.15, A('qday') + 0.15));
  if (nk > 0) { c.save(); c.globalAlpha *= nk;
    c.save(); rr(c, 20, 330, 500, 200, 14); c.fillStyle = 'rgba(5,8,24,0.85)'; c.fill(); c.clip();
    const crack = seg(t, fr('shor', 0.71), fr('shor', 0.86));
    c.font = `900 17px Consolas, monospace`; c.textBaseline = 'middle'; c.textAlign = 'left';
    for (let r = 0; r < 9; r++) { const off = ((t - A('eg3')) * (60 + r * 9)) % 620; c.fillStyle = r % 2 ? '#9fb6ff' : '#cfd8ff'; c.globalAlpha = nk * (1 - crack * 0.7); c.fillText((DIGITS + DIGITS).slice(Math.floor(off / 10), Math.floor(off / 10) + 60), 30 - (off % 10), 350 + r * 21); }
    c.restore();
    chipL(c, W / 2, 330, '617 ANKON WALI SANKHYA', 1, '#9fb6ff', 14);
    // the timer
    const sw = t > fr('shor', 0.71);
    const tk = seg(t, fr('eg3', 0.5), fr('eg3', 0.65));
    if (tk > 0) { c.save(); c.translate(W / 2, 600); const sc = ease.back(clamp(tk)) * (sw ? 1 + 0.15 * Math.exp(-(t - fr('shor', 0.71)) * 6) : 1); c.scale(sc, sc);
      rr(c, -200, -46, 400, 92, 16); c.fillStyle = sw ? '#7c3aed' : '#151515'; c.fill(); c.lineWidth = 4; c.strokeStyle = sw ? '#e9d5ff' : '#555'; c.stroke();
      txt(c, sw ? 'KUCH DIN!' : 'ARBON SAAL ⏳', 0, 2, sw ? 46 : 38, sw ? '#ffffff' : '#ff6b6b'); c.restore(); }
    // the supercomputer (sweats in eg3)
    if (!sw) { rack(c, 110, 790, 0.5, t); c.fillStyle = '#7fd3ff'; const sp = (t * 1.5) % 1; c.globalAlpha = nk * (1 - sp); c.beginPath(); c.ellipse(160, 690 + sp * 40, 6, 9, 0, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1; txt(c, 'SUPERCOMPUTER', 110, 890, 13, '#cfd8ff'); }
    c.restore(); }
  topTag(c, ['600+ ANK?', 'SUPERCOMPUTER: ARBON SAAL'], KK(t, A('eg3'), A('shor')), { kind: 'white', size: 23 });
  // shor: beam from the chandelier to the number
  if (shorK > 0 && t < A('qday')) { c.save(); c.globalAlpha *= shorK; c.strokeStyle = '#d8b4fe'; c.shadowColor = PURP; c.shadowBlur = 18; c.lineWidth = 4;
    for (let b = 0; b < 3; b++) { const r = rng(Math.floor(t * 14) + b * 11); c.beginPath(); c.moveTo(cx, cy + 100 * cs); for (let i = 1; i <= 7; i++) { const p = i / 7; c.lineTo(lerp(cx, 270, p) + (r() - 0.5) * 30, lerp(cy + 100 * cs, 430, p) + (r() - 0.5) * 24); } c.stroke(); } c.restore(); }
  topTag(c, ['SHOR ALGORITHM', '+ QUANTUM = KUCH DIN'], KK(t, A('shor'), A('qday')), { kind: 'tape', size: 24 });
  // qday
  const qdOut = 1 - seg(t, A('qbits') - 0.1, A('qbits') + 0.2);
  calPage(c, W / 2 - 40, 520, 1.5, seg(t, A('qday'), A('qday') + 0.35) * qdOut, { top: 'KAB?', big: 'Q-DAY', bigSize: 36, circle: seg(t, fr('qday', 0.82), fr('qday', 0.97)), rot: -0.05 });
  chipL(c, W / 2, 760, 'ABHI NAHI · PAR TAIYARI ABHI SE', seg(t, fr('qday', 0.2), fr('qday', 0.35)) * qdOut, AMBER, 15);
  topTag(c, 'Q-DAY = JIS DIN TAALA TOOTEGA', KK(t, A('qday'), A('qbits')), { kind: 'red', size: 22 });
  // qbits: how many qubits to break RSA-2048 (2019: 2 crore → 2025: under 10 lakh)
  const qb = seg(t, A('qbits') - 0.1, A('qbits') + 0.3) * (1 - seg(t, A('fcast') - 0.1, A('fcast') + 0.2));
  if (qb > 0) { c.save(); c.globalAlpha *= qb;
    const g1 = ease.out(seg(t, fr('qbits', 0.2), fr('qbits', 0.45))), g2 = seg(t, fr('qbits', 0.77), fr('qbits', 0.88));
    const base = 800, H1 = 400;
    if (g1 > 0) { rr(c, 80, base - H1 * g1, 160, H1 * g1, 12); c.fillStyle = '#c62828'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#ff8a80'; c.stroke();
      txt(c, '2 CRORE', 160, base - H1 * g1 - 28, 32, '#ffffff'); txt(c, '2019 KA ANDAAZA', 160, base + 28, 15, '#cfd8ff'); }
    if (g2 > 0) { const h2 = 40 * Math.max(0.05, ease.back(g2)); c.save(); c.globalAlpha *= clamp(g2 * 3); rr(c, 300, base - h2, 160, h2, 10); c.fillStyle = TEAL; c.fill();
      txt(c, '< 10 LAKH', 380, base - h2 - 28, 30, TEAL); txt(c, '2025 (GOOGLE)', 380, base + 28, 15, '#cfd8ff'); c.restore(); }
    tag(c, 380, 600, '20× KAM!', seg(t, fr('qbits', 0.9), fr('qbits', 0.98)), { kind: 'green', size: 32 });
    c.restore(); }
  topTag(c, ['QUBITS KITNE CHAHIYE?', '(HTTPS KA TAALA TODNE KO)'], KK(t, A('qbits') - 0.1, A('fcast')), { kind: 'white', size: 22 });
  // fcast: the forecast flips 2052 → 2034
  const fk = seg(t, A('fcast') - 0.1, A('fcast') + 0.3) * (1 - seg(t, A('rehook') - 0.2, A('rehook')));
  if (fk > 0) { c.save(); c.globalAlpha *= fk;
    const yp = ease.inOut(seg(t, fr('fcast', 0.4), fr('fcast', 0.8))), yr = Math.round(2052 - 18 * yp);
    c.save(); c.translate(W / 2, 470); c.scale(1.8, 1.8); flipC(c, 0, 0, 'Q-DAY', String(yr), 1, { chg: (t * 8) % 1 < 0.5 && yp > 0 && yp < 1 ? 0.05 : 1, col: yr === 2034 ? '#ff6b6b' : '#ffffff' }); c.restore();
    redStamp(c, W / 2, 650, '18 SAAL PEHLE!', seg(t, fr('fcast', 0.84), fr('fcast', 0.94)), { size: 40, rot: -0.06 });
    chipL(c, W / 2, 790, 'ANDAAZA: METACULUS FORECAST', seg(t, fr('fcast', 0.08), fr('fcast', 0.22)), AMBER, 15);
    c.restore(); }
  topTag(c, 'Q-DAY KAB? ANDAAZA BADLA!', KK(t, A('fcast') - 0.1, A('rehook')), { kind: 'red', size: 26 });
}

// ---------------------------------------------------------------- scene 3: a new lock on the same house (rehook, new, two, key1)
function house(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s);
  cel(c, () => { c.beginPath(); c.moveTo(-150, -140); c.lineTo(0, -250); c.lineTo(150, -140); c.closePath(); }, '#c0392b', '#962d22', [0, 6], 3, INK);
  cel(c, () => rr(c, -130, -140, 260, 200, 6), '#f2d388', '#d8b86a', [8, 0], 3, INK);
  for (const sd of [-1, 1]) { cel(c, () => rr(c, sd * 82 - 30, -110, 60, 50, 4), '#8ecae6', '#6aaac6', [0, 0], 2.4, INK); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(sd * 82, -110); c.lineTo(sd * 82, -60); c.moveTo(sd * 82 - 30, -85); c.lineTo(sd * 82 + 30, -85); c.stroke(); }
  cel(c, () => rr(c, -40, -80, 80, 140, 6), '#6d4c41', '#4e342e', [0, 0], 3, INK);
  rr(c, -56, -132, 112, 30, 6); c.fillStyle = '#0b1430'; c.fill(); txt(c, 'https://', 0, -117, 16, TEAL);
  c.restore();
}
function sLock(c, t, L) {
  const T = times(L), { A, B, fr } = T;
  netBg(c, t, 1100, { glowCol: TEAL });
  // rehook: the rumour + a big NO
  const rk = seg(t, A('rehook') - 0.05, A('rehook') + 0.2) * (1 - seg(t, A('new') - 0.1, A('new') + 0.2));
  if (rk > 0) { c.save(); c.globalAlpha *= rk; tag(c, W / 2, 420, 'HTTPS KHATAM?', 1, { kind: 'paper', size: 40, rot: -0.04 }); c.restore();
    redStamp(c, W / 2, 520, 'NAHI!', seg(t, fr('rehook', 0.7), fr('rehook', 0.85)) * rk, { size: 70 }); }
  // new: the house, the old lock unscrews and falls, the new hex lock clicks in
  const hk = seg(t, A('new') - 0.1, A('new') + 0.3) * (1 - seg(t, A('two') - 0.1, A('two') + 0.2));
  if (hk > 0) { c.save(); c.globalAlpha *= hk;
    house(c, W / 2, 700, 1.25, t);
    const off = seg(t, fr('new', 0.1), fr('new', 0.24)), inn = seg(t, fr('new', 0.26), fr('new', 0.42));
    const ly = 700 - 10 * 1.25;
    if (off < 1) { c.save(); c.translate(W / 2 + 32, ly + off * off * 400); c.rotate(off * 2.5); lock(c, 0, 0, 1.0, { col: '#8a8fa8' }); c.restore(); }
    if (inn > 0) { const yy = lerp(260, ly, ease.out(inn)); hexRing(c, W / 2 + 32, yy, 50, inn, t); glow(c, W / 2 + 32, yy, 80, TEAL, 0.5 * inn); lock(c, W / 2 + 32, yy, 1.1, { col: TEAL }); }
    c.restore();
    tag(c, W / 2, 250, 'GHAR WAHI, TAALA NAYA', KK(t, fr('new', 0.02), fr('new', 0.5)), { kind: 'white', size: 26 });
    tag(c, W / 2, 250, ['POST-QUANTUM', 'CRYPTOGRAPHY (PQC)'], seg(t, fr('new', 0.52), fr('new', 0.62)) * hk, { kind: 'green', size: 28 }); }
  topTag(c, 'TO KYA HTTPS KHATAM?', KK(t, A('rehook') - 0.1, A('new')), { kind: 'red', size: 30 });
  // two + key1: the two parts
  const tk = seg(t, A('two') - 0.05, A('two') + 0.3);
  if (tk > 0) { const z = ease.inOut(seg(t, A('key1'), A('key1') + 0.5));
    [[0, '1', 'CHAABI', 'KEY EXCHANGE'], [1, '2', 'ID CARD', 'CERTIFICATE']].forEach(([i, n, l1, l2]) => {
      const k = ease.back(clamp(seg(t, A('two') + i * 0.2, A('two') + i * 0.2 + 0.35)));
      if (k <= 0) return; const x = i ? lerp(W / 2, 760, z) : lerp(W / 2, W / 2, z), y = i ? lerp(650, 650, z) : lerp(330, 450, z), sc = k * (i ? 1 : 1 + 0.35 * z);
      c.save(); c.translate(x, y); c.scale(sc, sc); c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowOffsetY = 8; c.shadowBlur = 14;
      rr(c, -200, -110, 400, 220, 22); c.fillStyle = 'rgba(12,20,52,0.95)'; c.fill(); c.shadowColor = 'transparent'; c.lineWidth = 4; c.strokeStyle = i ? AMBER : TEAL; c.stroke();
      circ(c, -130, 0, 52); c.fillStyle = i ? AMBER : TEAL; c.fill(); txt(c, n, -130, 2, 54, INK);
      if (i) { c.save(); c.translate(40, -40); c.scale(0.5, 0.5); idCard(c, 0, 0, 1, 1, {}); c.restore(); } else keyIcon(c, 50, -42, 1.4);
      txt(c, l1, 40, 30, 34, '#ffffff'); txt(c, l2, 40, 70, 16, i ? AMBER : TEAL); c.restore(); });
    redStamp(c, W / 2 + 90, 620, 'HO CHUKA ✓', seg(t, fr('key1', 0.68), fr('key1', 0.8)), { size: 40, col: '#2ecc71', rot: -0.1 }); }
  topTag(c, 'IS NAYE TAALE KE 2 HISSE', KK(t, A('two') - 0.1, A('key1')), { kind: 'tape', size: 26 });
  topTag(c, '1) CHAABI: HO CHUKA!', KK(t, A('key1'), B('key1') + 0.3), { kind: 'green', size: 30 });
}

// ---------------------------------------------------------------- scene 4: ML-KEM is already in your browser (key2, key3)
function sKey(c, t, L) {
  const T = times(L), { A, B, fr } = T;
  netBg(c, t, 1500, { glowCol: TEAL });
  const bk = 1 - seg(t, A('key3') - 0.1, A('key3') + 0.2);
  if (bk > 0) { c.save(); c.globalAlpha *= bk;
    ['CHROME', 'FIREFOX', 'SAFARI'].forEach((nm, i) => { const a = A('key2') + [0.1, 0.92, 1.6][i], k = pop(t, a), lk = seg(t, fr('key2', 0.62) + i * 0.08, fr('key2', 0.72) + i * 0.08), y = 300 + i * 130;
      if (k <= 0) return; c.save(); c.translate(W / 2 - 40, y); c.scale(k, k);
      rr(c, -170, -48, 340, 96, 20); c.fillStyle = 'rgba(12,20,52,0.95)'; c.fill(); c.lineWidth = 3; c.strokeStyle = lk > 0.5 ? TEAL : '#3a4570'; c.stroke();
      circ(c, -120, 0, 30); c.fillStyle = ['#4285f4', '#ff7139', '#1e90ff'][i]; c.fill(); circ(c, -120, 0, 12); c.fillStyle = '#ffffff'; c.fill();
      txt(c, nm, -10, 0, 28, '#ffffff');
      if (lk > 0) { c.save(); c.translate(200, lerp(-80, 0, ease.out(lk))); c.globalAlpha *= clamp(lk * 2); hexRing(c, 0, 0, 34, lk, t); lock(c, 0, 0, 0.8, { col: TEAL }); c.restore();
        tag(c, 200, 52, 'ML-KEM', lk, { kind: 'green', size: 13 }); }
      c.restore(); });
    // चिट्ठी runs past with its new lock
    const rx = lerp(-80, 620, seg(t, fr('key2', 0.7), B('key2') + 0.2));
    chitthi(c, rx, 760, 1.5, t, { seal: 1, walk: 1, expr: 'proud' });
    c.restore(); }
  topTag(c, ['CHROME · FIREFOX · SAFARI', 'NAYA TAALA: ML-KEM'], KK(t, A('key2') - 0.1, A('key3')), { kind: 'tape', size: 24 });
  // key3: the ring fills past half
  const rk = seg(t, A('key3') - 0.05, A('key3') + 0.3);
  const p = 0.62 * ease.inOut(seg(t, A('key3') + 0.1, fr('key3', 0.35)));
  ring(c, W / 2, 480, 150, p, TEAL, rk);
  if (rk > 0) { c.save(); c.globalAlpha *= rk; txt(c, `${Math.min(50, Math.round(p * 100))}%${p >= 0.5 ? '+' : ''}`, W / 2, 462, 64, '#ffffff'); txt(c, 'HTTPS TRAFFIC', W / 2, 516, 18, TEAL); c.restore();
    c.save(); c.globalAlpha *= rk; c.strokeStyle = AMBER; c.lineWidth = 3; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(W / 2, 310); c.lineTo(W / 2, 330); c.moveTo(W / 2, 630); c.lineTo(W / 2, 650); c.stroke(); c.setLineDash([]); c.restore(); }
  tag(c, W / 2, 700, 'AADHE SE ZYADA ✓', seg(t, fr('key3', 0.33), fr('key3', 0.45)), { kind: 'green', size: 30 });
  chipL(c, W / 2, 770, 'CLOUDFLARE DATA · OCT 2026', seg(t, fr('key3', 0.45), fr('key3', 0.6)), '#9fb6ff', 13);
  topTag(c, 'QUANTUM-SAFE CHAABI', KK(t, A('key3'), B('key3') + 0.3), { kind: 'green', size: 30 });
}

// ---------------------------------------------------------------- scene 5: the ID card is too heavy → Merkle trees (cert1 … mtc2)
function sCert(c, t, L) {
  const T = times(L), { A, B, fr } = T;
  netBg(c, t, 1900, { glowCol: AMBER });
  // cert1 + cert2: the card, then its signature unrolls into a huge scroll that flattens चिट्ठी
  const ck = seg(t, A('cert1') - 0.05, A('cert1') + 0.3) * (1 - seg(t, A('mtc1') - 0.1, A('mtc1') + 0.2));
  if (ck > 0) { c.save(); c.globalAlpha *= ck;
    idCard(c, W / 2, 300, 1.3, 1, { stamp: 1, days: 47 });
    const un = ease.inOut(seg(t, fr('cert2', 0.05), fr('cert2', 0.5)));
    if (un > 0) { const len = 520 * un; c.save(); c.translate(W / 2 + 30, 380);
      rr(c, -120, 0, 240, len, 6); c.fillStyle = '#fbf6ea'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#c9b88f'; c.stroke();
      c.save(); rr(c, -120, 0, 240, len, 6); c.clip(); c.font = `700 12px Consolas, monospace`; c.fillStyle = '#5a5a7a'; c.textAlign = 'left'; for (let r = 0; r * 16 < len; r++) c.fillText(DIGITS.slice(r * 7 % 500, r * 7 % 500 + 26).replace(/(\d)/g, (d) => 'abcdef0123456789'[+d + 3]), -108, 16 + r * 16); c.restore();
      cel(c, () => ell(c, 0, len, 126, 14), '#e8dcc0', '#c9b88f', [0, 3], 2, '#8a7a5a'); c.restore(); }
    const squash = seg(t, fr('cert2', 0.55), fr('cert2', 0.65));
    chitthi(c, W / 2 + 30, 860, 1.3, t, { seal: 1, expr: squash > 0.5 ? 'scared' : 'happy', squash: 0.4 * squash, look: [0, -1] });
    c.restore();
    chipL(c, 120, 520, 'PURANA SIGN: 64 B', seg(t, fr('cert2', 0.05), fr('cert2', 0.18)) * ck, '#9fb6ff', 13);
    chipL(c, 120, 580, 'NAYA SIGN: 2420 B', seg(t, fr('cert2', 0.18), fr('cert2', 0.3)) * ck, CORAL, 13);
    tag(c, 110, 660, '38× BADA!', seg(t, fr('cert2', 0.33), fr('cert2', 0.45)) * ck, { kind: 'red', size: 22 });
    // the loading spinner
    const sk = seg(t, fr('cert2', 0.74), fr('cert2', 0.84)) * ck;
    if (sk > 0) { c.save(); c.globalAlpha *= sk; c.translate(110, 760); c.rotate(t * 6); c.strokeStyle = '#ffffff'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, 26, 0, Math.PI * 1.4); c.stroke(); c.restore(); txt(c, 'SLOW…', 110, 816, 18, '#ffffff'); } }
  topTag(c, ['2) ID CARD', '= CERTIFICATE'], KK(t, A('cert1') - 0.1, A('cert2')), { kind: 'tape', size: 28 });
  topTag(c, 'QUANTUM-SAFE SIGN: BAHUT BHAARI', KK(t, A('cert2'), A('mtc1')), { kind: 'red', size: 21 });
  // mtc1: the tree draws itself
  const mk = seg(t, A('mtc1') - 0.05, A('mtc1') + 0.3) * (1 - seg(t, A('eg4') - 0.1, A('eg4') + 0.2));
  const drawTree = (k, y0, sc) => { c.save(); c.translate(W / 2, y0); c.scale(sc, sc);
    const lv = [[0], [-120, 120], [-180, -60, 60, 180], [-210, -150, -90, -30, 30, 90, 150, 210]];
    for (let l = 0; l < 3; l++) lv[l].forEach((x, i) => { const p = seg(k, l * 0.25, l * 0.25 + 0.3); if (p <= 0) return; for (const ch of [lv[l + 1][i * 2], lv[l + 1][i * 2 + 1]]) { c.strokeStyle = TEAL; c.lineWidth = 4; c.shadowColor = TEAL; c.shadowBlur = 10; c.beginPath(); c.moveTo(x, l * 110); c.lineTo(lerp(x, ch, p), lerp(l * 110, (l + 1) * 110, p)); c.stroke(); c.shadowBlur = 0; } });
    lv.forEach((row, l) => row.forEach((x, i) => { const p = seg(k, l * 0.25, l * 0.25 + 0.2); if (p <= 0) return; c.save(); c.translate(x, l * 110); c.scale(ease.back(p), ease.back(p));
      if (l === 0) { circ(c, 0, 0, 40); c.fillStyle = '#c62828'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#fff'; c.stroke(); txt(c, 'MUHAR', 0, 1, 14, '#fff'); }
      else if (l === 3) { rr(c, -24, -18, 48, 36, 6); c.fillStyle = '#22346e'; c.fill(); c.lineWidth = 2; c.strokeStyle = TEAL; c.stroke(); txt(c, 'WEB', 0, 1, 11, '#fff'); }
      else { circ(c, 0, 0, 14); c.fillStyle = TEAL; c.fill(); }
      c.restore(); })); c.restore(); };
  if (mk > 0) { c.save(); c.globalAlpha *= mk; drawTree(seg(t, A('mtc1'), B('mtc1')), 330, 1); c.restore(); tag(c, W / 2, 780, ['1 MUHAR = HAZAARON', 'WEBSITES KA SABOOT'], seg(t, fr('mtc1', 0.7), fr('mtc1', 0.85)) * mk, { kind: 'white', size: 20 }); }
  topTag(c, ['GOOGLE KA JUGAAD:', 'MERKLE TREE CERTIFICATES'], KK(t, A('mtc1') - 0.1, A('eg4')), { kind: 'tape', size: 23 });
  // eg4: the wedding gate
  const wk = seg(t, A('eg4') - 0.05, A('eg4') + 0.3) * (1 - seg(t, A('mtc2') - 0.1, A('mtc2') + 0.2));
  if (wk > 0) { c.save(); c.globalAlpha *= wk;
    // the gate
    const gx = 380, gy = 760;
    for (const sd of [-1, 1]) cel(c, () => rr(c, gx + sd * 90 - 14, gy - 260, 28, 260, 6), '#d84315', '#a8330f', [0, 0], 2.4, INK);
    cel(c, () => { c.beginPath(); c.moveTo(gx - 110, gy - 250); c.quadraticCurveTo(gx, gy - 340, gx + 110, gy - 250); c.lineTo(gx + 110, gy - 222); c.quadraticCurveTo(gx, gy - 310, gx - 110, gy - 222); c.closePath(); }, '#f9a825', '#c17900', [0, 3], 2.4, INK);
    for (let i = 0; i < 14; i++) { const a = i / 13, px = gx - 100 + a * 200, py = gy - 236 - Math.sin(a * Math.PI) * 76; c.fillStyle = i % 2 ? '#ff9800' : '#ffeb3b'; circ(c, px, py + 14, 7); c.fill(); }
    txt(c, 'SHAADI', gx, gy - 272, 20, '#8b1a1a');
    // the guard at the gate
    person2(c, gx - 120, gy + 10, 1.5, '#37474f');
    const one = t > fr('eg4', 0.56);
    if (!one) { // the stack of separate passes, a tired guard
      const n = Math.floor(1 + 37 * seg(t, A('eg4') + 0.1, fr('eg4', 0.5)));
      for (let i = 0; i < Math.min(n, 12); i++) { c.save(); c.translate(110 + (i % 3) * 8, 640 - i * 9); c.rotate((i % 3 - 1) * 0.08); rr(c, -40, -24, 80, 48, 4); c.fillStyle = '#fff3d6'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#c9b88f'; c.stroke(); circ(c, 20, 6, 9); c.strokeStyle = '#c62828'; c.lineWidth = 2; c.stroke(); c.restore(); }
      chipL(c, 120, 470, `PASS ${n}/1000…`, 1, CORAL, 15);
      c.fillStyle = '#7fd3ff'; const sp = (t * 1.6) % 1; c.globalAlpha *= 1 - sp; c.beginPath(); c.ellipse(gx - 104, gy - 54 + sp * 30, 4, 7, 0, 0, Math.PI * 2); c.fill(); c.globalAlpha = wk;
    } else { // one list, one stamp, guests walk in
      const lk = pop(t, fr('eg4', 0.56));
      c.save(); c.translate(130, 600); c.scale(lk, lk); rr(c, -70, -100, 140, 200, 6); c.fillStyle = '#fff3d6'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#c9b88f'; c.stroke();
      txt(c, 'GUEST LIST', 0, -80, 14, NAV); c.strokeStyle = '#9aa0b8'; c.lineWidth = 2; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-54, -54 + i * 20); c.lineTo(54, -54 + i * 20); c.stroke(); } c.restore();
      redStamp(c, 140, 640, 'OK ✓', seg(t, fr('eg4', 0.82), fr('eg4', 0.9)), { size: 34, col: '#2ecc71', rot: -0.2 });
      for (let i = 0; i < 6; i++) { const p = seg(t, fr('eg4', 0.86) + i * 0.1, fr('eg4', 0.86) + i * 0.1 + 0.9); if (p <= 0) continue; person2(c, lerp(560, gx, p) + (p >= 1 ? -1000 : 0), gy + 14 + (i % 2) * 12 + Math.abs(Math.sin(t * 9 + i)) * -3, 1.3, CROWD_COLS[i % 6]); }
    }
    c.restore(); }
  topTag(c, ['100 ALAG PASS ✗', '1 LIST PAR 1 MUHAR ✓'], KK(t, A('eg4') - 0.1, A('mtc2')), { kind: 'tape', size: 24 });
  // mtc2: the timeline
  const tk = seg(t, A('mtc2') - 0.05, A('mtc2') + 0.3);
  if (tk > 0) { c.save(); c.globalAlpha *= tk;
    const p = ease.inOut(seg(t, A('mtc2') + 0.2, fr('mtc2', 0.65)));
    c.strokeStyle = '#3a4570'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(80, 520); c.lineTo(460, 520); c.stroke();
    c.strokeStyle = TEAL; c.shadowColor = TEAL; c.shadowBlur = 12; c.beginPath(); c.moveTo(80, 520); c.lineTo(lerp(80, 460, p), 520); c.stroke(); c.shadowBlur = 0;
    [[80, '2026', 'TESTING'], [460, '2027', 'LAUNCH PLAN']].forEach(([x, y1, y2], i) => { circ(c, x, 520, 16); c.fillStyle = i && p < 1 ? '#3a4570' : TEAL; c.fill(); txt(c, y1, x, 480, 30, '#ffffff'); txt(c, y2, x, 562, 15, i ? AMBER : TEAL); });
    ['CHROME', 'CLOUDFLARE', "LET'S ENCRYPT"].forEach((nm, i) => chipL(c, W / 2, 650 + i * 56, nm, pop(t, A('mtc2') + [0.05, 0.35, 1.15][i]), i === 1 ? '#f6821f' : i === 2 ? '#ffd166' : '#4285f4', 18));
    c.restore(); }
  topTag(c, 'NAYE ID CARD: 2027 SE', KK(t, A('mtc2') - 0.1, B('mtc2') + 0.3), { kind: 'green', size: 28 });
}

// ---------------------------------------------------------------- scene 6: the deadline + who is affected (nist, who1–3)
function sWho(c, t, L) {
  const T = times(L), { A, B, fr } = T;
  netBg(c, t, 2300, { glowCol: CORAL });
  // nist: the deadline board
  const nk = seg(t, A('nist') - 0.05, A('nist') + 0.3) * (1 - seg(t, A('nsa') - 0.1, A('nsa') + 0.2));
  if (nk > 0) { c.save(); c.globalAlpha *= nk;
    rr(c, 40, 300, 460, 330, 20); c.fillStyle = '#0b0f1e'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#3a4570'; c.stroke();
    txt(c, 'PURANE TAALE (RSA / ECC)', W / 2, 340, 20, '#cfd8ff');
    [[0, '2030', 'HATNA SHURU', AMBER, fr('nist', 0.45)], [1, '2035', 'BAND ✗', '#ff3b3b', fr('nist', 0.66)]].forEach(([i, y, s, col, a]) => { const k = pop(t, a);
      if (k <= 0) return; c.save(); c.translate(W / 2, 430 + i * 110); c.scale(k, k); rr(c, -200, -40, 400, 80, 14); c.fillStyle = 'rgba(255,255,255,0.06)'; c.fill(); c.lineWidth = 3; c.strokeStyle = col; c.stroke();
      txt(c, y, -110, 2, 44, col); txt(c, s, 70, 2, 28, '#ffffff'); c.restore(); });
    const xk = seg(t, fr('nist', 0.86), fr('nist', 0.96)); lock(c, W / 2, 740, 1.6, { col: '#8a8fa8' }); if (xk > 0) cross(c, W / 2 + 40, 710, 1.6 * ease.back(xk));
    c.restore(); chipL(c, W / 2, 250, 'NIST (USA) KI DEADLINE', seg(t, fr('nist', 0.1), fr('nist', 0.25)) * nk, AMBER, 16); }
  topTag(c, 'DEADLINE AA GAYI!', KK(t, A('nist') - 0.1, A('nsa')), { kind: 'red', size: 32 });
  // nsa: the advisory (2 Dec 2026)
  const ns = seg(t, A('nsa') - 0.05, A('nsa') + 0.3) * (1 - seg(t, A('who1') - 0.1, A('who1') + 0.2));
  if (ns > 0) { c.save(); c.globalAlpha *= ns;
    c.save(); c.translate(W / 2, 520); c.rotate(-0.03); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowOffsetY = 10; c.shadowBlur = 18;
    rr(c, -190, -230, 380, 460, 14); c.fillStyle = '#f4efe2'; c.fill(); c.shadowColor = 'transparent'; c.lineWidth = 4; c.strokeStyle = '#d9cfb8'; c.stroke();
    txt(c, 'NSA ADVISORY', 0, -180, 32, NAV); txt(c, '2 DEC 2026 · USA', 0, -140, 17, '#6b6b6b');
    for (let i = 0; i < 6; i++) { rr(c, -150, -95 + i * 34, i % 3 === 2 ? 200 : 300, 12, 6); c.fillStyle = '#cfc6b0'; c.fill(); }
    txt(c, 'POST-QUANTUM PAR', 0, 135, 24, NAV); txt(c, 'SHIFT KARO', 0, 170, 24, NAV);
    c.restore();
    redStamp(c, W / 2 + 50, 560, 'TURANT!', seg(t, fr('nsa', 0.8), fr('nsa', 0.9)), { size: 60, rot: -0.15 });
    c.restore(); }
  topTag(c, ['NSA (USA):', 'NAYA TAALA ABHI LAGAO'], KK(t, A('nsa') - 0.1, A('who1')), { kind: 'tape', size: 24 });

  // who1: buildings light up
  const wk = seg(t, A('who1') - 0.05, A('who1') + 0.3) * (1 - seg(t, A('who2') - 0.1, A('who2') + 0.2));
  if (wk > 0) { c.save(); c.globalAlpha *= wk;
    [['SARKAR', 140], ['TECH', 270], ['TECH', 400]].forEach(([nm, x], i) => { const f0 = [0.56, 0.76, 0.84][i], on = seg(t, fr('who1', f0), fr('who1', f0 + 0.1));
      building(c, x, 760, 0.55, t, { name: nm, verified: on, grey: on < 0.5 }); if (on > 0.5) hexRing(c, x, 560, 40, on, t); });
    c.restore(); }
  topTag(c, ['SABSE PEHLE:', 'SARKAR + BADI TECH'], KK(t, A('who1') - 0.1, A('who2')), { kind: 'tape', size: 26 });
  // who2: the dusty server
  const sk = seg(t, A('who2') - 0.05, A('who2') + 0.3) * (1 - seg(t, A('who3') - 0.1, A('who3') + 0.2));
  if (sk > 0) { c.save(); c.globalAlpha *= sk; rack(c, W / 2, 580, 1.2, t, { old: true, alert: seg(t, fr('who2', 0.55), fr('who2', 0.7)) }); c.restore(); }
  topTag(c, 'PURANE SERVER?', KK(t, A('who2') - 0.1, A('who3')), { kind: 'white', size: 30 });
  // who3: new phones move ahead, the old one stays stuck
  const pk = seg(t, A('who3') - 0.05, A('who3') + 0.3);
  if (pk > 0) { c.save(); c.globalAlpha *= pk;
    const go = ease.inOut(seg(t, fr('who3', 0.4), fr('who3', 0.8)));
    [0, 1, 2].forEach(i => phone(c, 330 + i * 70 + go * 260, 560 + i * 20, 80, (cc, w, h) => { cc.fillStyle = '#10204a'; cc.fillRect(0, 0, w, h); lock(cc, w / 2, h / 2, 0.6, { col: TEAL }); }, { rot: 0.05 }));
    phone(c, 140, 600, 110, (cc, w, h) => { cc.fillStyle = '#2a2c36'; cc.fillRect(0, 0, w, h); lock(cc, w / 2, h / 2, 0.8, { col: '#8a8fa8' }); cc.strokeStyle = 'rgba(255,255,255,0.6)'; cc.lineWidth = 1.5; cc.beginPath(); cc.moveTo(10, 30); cc.lineTo(40, 70); cc.lineTo(30, 110); cc.lineTo(60, 150); cc.stroke(); }, { rot: -0.06 });
    tag(c, 140, 760, 'NO UPDATE', seg(t, fr('who3', 0.08), fr('who3', 0.2)), { kind: 'red', size: 18 });
    tag(c, 140, 400, 'PURANA TAALA HI', seg(t, fr('who3', 0.62), fr('who3', 0.75)), { kind: 'white', size: 18 });
    c.restore(); }
  topTag(c, 'BINA UPDATE WALE PHONE?', KK(t, A('who3') - 0.1, B('who3') + 0.3), { kind: 'red', size: 28 });
}

// ---------------------------------------------------------------- scene 7: what to do (tip1, tip2)
function sTips(c, t, L) {
  const T = times(L), { A, B, fr } = T;
  netBg(c, t, 2700, { glowCol: TEAL });
  chitthi(c, W / 2, 760, 1.9, t, { seal: 1, expr: 'proud', wave: seg(t, A('tip1'), A('tip1') + 0.4) });
  tipCard(c, W / 2, 330, seg(t, fr('tip1', 0.35), fr('tip1', 0.5)), (cc, x, y) => { cc.save(); cc.strokeStyle = '#fff'; cc.lineWidth = 5; cc.lineCap = 'round'; cc.beginPath(); cc.arc(x, y, 18, -2.6, 2.2); cc.stroke(); cc.beginPath(); cc.moveTo(x + 8, y - 22); cc.lineTo(x - 2, y - 14); cc.lineTo(x + 10, y - 8); cc.stroke(); cc.restore(); }, 'PHONE + BROWSER', 'UPDATE RAKHO, BAS!', TEAL);
  tipCard(c, W / 2, 500, seg(t, A('tip2'), A('tip2') + 0.25), (cc, x, y) => { warnTri(cc, x, y, 0.95, '#ffffff'); }, 'BANKING?', 'BINA UPDATE PHONE ✗', CORAL);
  topTag(c, 'AAPKO KYA KARNA HAI?', KK(t, A('tip1') - 0.1, B('tip2') + 0.3), { kind: 'tape', size: 30 });
}

// ---------------------------------------------------------------- scene 8: the question (no answer) + poll + follow
const BOXES = [['OTP', '#24408f', 'otp'], ['MEDICAL', '#2e7d32', 'med'], ['TICKET', '#8e24aa', 'tkt'], ['STORY', '#c2185b', 'story']];
function boxIcon(kind) {
  return c => { c.save(); c.translate(0, -76);
    if (kind === 'otp') { rr(c, -30, -16, 60, 32, 6); c.fillStyle = '#fff'; c.fill(); txt(c, '4821', 0, 1, 16, '#c62828'); }
    else if (kind === 'med') { rr(c, -22, -26, 44, 52, 4); c.fillStyle = '#fff'; c.fill(); c.fillStyle = '#e53935'; c.fillRect(-4, -18, 8, 22); c.fillRect(-11, -11, 22, 8); }
    else if (kind === 'tkt') { c.fillStyle = '#ffd166'; rr(c, -32, -16, 64, 32, 5); c.fill(); c.fillStyle = '#0b1430'; circ(c, -32, 0, 7); c.fill(); circ(c, 32, 0, 7); c.fill(); txt(c, 'MOVIE', 0, 1, 11, NAV); }
    else { rr(c, -22, -22, 44, 44, 12); c.fillStyle = lin(c, -22, 22, 22, -22, [[0, '#f9a825'], [0.5, '#e91e63'], [1, '#7b1fa2']]); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; rr(c, -13, -13, 26, 26, 8); c.stroke(); circ(c, 0, 0, 6); c.stroke(); }
    c.restore(); };
}
function sQuestion(c, t, L) {
  const T = times(L), { A, B, fr } = T;
  netBg(c, t, 3100, { glowCol: CORAL });
  // the shelf of stolen boxes
  c.fillStyle = '#3a2a1e'; c.fillRect(20, 476, 500, 12); c.fillStyle = '#2a1d14'; c.fillRect(20, 488, 500, 6);
  BOXES.forEach(([lbl, col, kind], i) => { const k = pop(t, A('q') + 0.2 + i * 0.15); if (k <= 0) return; c.save(); c.translate(80 + i * 127, 430); c.scale(k, k); dataBox(c, 0, 0, 0.82, t, { label: `${'ABCD'[i]}) ${lbl}`, labelSize: 12, col, icon: boxIcon(kind) }); c.restore(); });
  calPage(c, W / 2 + 140, 250, 0.7, seg(t, fr('q', 0.47), fr('q', 0.6)), { top: 'KHULEGA', big: 'Q-DAY', bigSize: 36, circle: 1, rot: 0.08 });
  drone(c, 120 + Math.sin(t * 0.8) * 20, 240, 0.9, t, { look: [0.5, 0.8] });
  const qk = seg(t, A('q') - 0.05, A('q') + 0.25);
  topTag(c, ['Q-DAY PAR SABSE', 'BADA KHATRA KISKA?'], qk * (1 - seg(t, A('poll') - 0.15, A('poll'))), { kind: 'red', size: 27 });
  qMarks(c, t, W / 2, 330, seg(t, fr('q', 0.7), fr('q', 0.95)) * (1 - seg(t, A('opts'), A('opts') + 0.3)), 18);
  OPTS.forEach((s, i) => tag(c, W / 2, 570 + i * 58, s, seg(t, T.o[i] - 0.1, T.o[i] + 0.15), { kind: i % 2 ? 'tape' : 'paper', size: 21, rot: i % 2 ? 0.01 : -0.01 }));
  topTag(c, ['POLL MEIN VOTE KARO!', 'A / B / C / D'], seg(t, A('poll') - 0.1, A('poll') + 0.2) * (1 - seg(t, A('outro') - 0.15, A('outro'))), { kind: 'tape', size: 26 });
  tag(c, W / 2, 810, 'SAHI JAWAB: AGLI VIDEO MEIN', seg(t, fr('poll', 0.55), fr('poll', 0.7)), { kind: 'green', size: 17 });
  const fk = seg(t, A('outro') - 0.1, A('outro') + 0.2) * (1 - seg(t, A('end') + 0.2, A('end') + 0.5));
  topTag(c, 'FOLLOW @unfiltered.80s', fk, { kind: 'red', size: 26 });
  heart(c, W / 2 + 175, 120, 1.0, seg(t, fr('outro', 0.62), fr('outro', 0.85)) * (1 - seg(t, A('end') + 0.2, A('end') + 0.5)), t);
  topTag(c, ['SABSE BADA KHATRA?', 'POLL MEIN VOTE KARO'], seg(t, A('end') + 0.3, A('end') + 0.6), { kind: 'tape', size: 26 });
}

// ---------------------------------------------------------------- the reel
const TS = s => times(LS(K, s));
const W8 = (id, f, type, o) => [s => TS(s).fr(id, f), type, o];
const story = {
  ...RIDDLE_BASE, slug: 'quantum-https', bg: SKY0, cover: 0.6, vignette: 0.35,
  music: { root: 45, scale: 'minor', prog: [0, 3, 5, 4], chord: 1.9, level: 0.05, bells: true, pulse: true, warmth: 2000, duck: 0.45, attack: 0.25 },
  ambience: tl => [{ type: 'city', from: 0, to: tl.total, gain: 0.05 }],
  shots: [{ ...shotBase, tail: 0.2, vo: LINES, oneTake: TAKE,
    sfx: [
      [0.02, 'impact', { gain: 0.6 }], W8('hook', 0.45, 'tick', { n: 10, gap: 0.08, gain: 0.25 }), W8('hook', 0.71, 'lock', { gain: 0.6 }), W8('hook', 0.74, 'sparkle', { gain: 0.5 }),
      [s => TS(s).A('intro') - 0.1, 'whoosh', { dur: 0.6, gain: 0.3 }], W8('intro', 0.21, 'swish', { gain: 0.3 }), W8('intro', 0.48, 'swish', { gain: 0.3 }), W8('intro', 0.53, 'impact', { gain: 0.55 }), W8('intro', 0.73, 'pop', { f: 620, gain: 0.25 }),
      W8('why', 0.07, 'pop', { f: 500, gain: 0.28 }), W8('why', 0.17, 'pop', { f: 580, gain: 0.28 }), W8('why', 0.27, 'pop', { f: 660, gain: 0.28 }), W8('why', 0.37, 'whoosh', { dur: 0.6, gain: 0.25 }), W8('why', 0.55, 'lock', { gain: 0.6 }), W8('why', 0.76, 'impact', { gain: 0.55 }), W8('why', 0.88, 'swish', { gain: 0.3 }),
      [s => TS(s).A('steal') - 0.1, 'whoosh', { dur: 0.6, gain: 0.3 }], W8('steal', 0.2, 'hum', { dur: 2.2, gain: 0.2 }), W8('steal', 0.3, 'coins', { gain: 0.25 }),
      [s => TS(s).A('eg1'), 'clank', { n: 1, gain: 0.35 }], W8('eg1', 0.55, 'tick', { n: 8, gap: 0.2, gain: 0.15 }),
      [s => TS(s).A('name'), 'impact', { gain: 0.6 }],
      [s => TS(s).A('qc') - 0.1, 'riser', { dur: 0.9, gain: 0.25 }], W8('qc', 0.35, 'sparkle', { gain: 0.6 }),
      [s => TS(s).A('math'), 'swish', { gain: 0.3 }], W8('math', 0.55, 'lock', { gain: 0.5 }),
      [s => TS(s).A('eg2'), 'scribble', { n: 6, gain: 0.12 }], W8('eg2', 0.85, 'chime', { gain: 0.6 }),
      [s => TS(s).A('eg3'), 'typing', { n: 14, gain: 0.15 }], W8('eg3', 0.5, 'stinger', { gain: 0.25 }),
      [s => TS(s).A('shor'), 'riser', { dur: 1.4, gain: 0.25 }], W8('shor', 0.39, 'glitch', { gain: 0.35 }), W8('shor', 0.71, 'impact', { gain: 0.6 }),
      [s => TS(s).A('qday'), 'heartbeat', { gain: 0.4 }], W8('qday', 0.84, 'scribble', { n: 3, gain: 0.15 }),
      W8('qbits', 0.2, 'riser', { dur: 1.0, gain: 0.2 }), W8('qbits', 0.77, 'swish', { gain: 0.35 }), W8('qbits', 0.9, 'chime', { gain: 0.5 }),
      W8('fcast', 0.4, 'tick', { n: 12, gap: 0.08, gain: 0.25 }), W8('fcast', 0.84, 'impact', { gain: 0.6 }),
      [s => TS(s).A('rehook'), 'paper', { gain: 0.35 }], W8('rehook', 0.72, 'impact', { gain: 0.6 }),
      W8('new', 0.1, 'scrape', { gain: 0.3 }), W8('new', 0.22, 'clank', { n: 1, gain: 0.4 }), W8('new', 0.38, 'lock', { gain: 0.7 }), W8('new', 0.53, 'sparkle', { gain: 0.5 }),
      [s => TS(s).A('two'), 'pop', { f: 520, gain: 0.3 }], [s => TS(s).A('two') + 0.2, 'pop', { f: 640, gain: 0.3 }], W8('key1', 0.7, 'impact', { gain: 0.5 }),
      ...[0, 1, 2].map(i => [s => TS(s).A('key2') + [0.1, 0.92, 1.6][i], 'pop', { f: 480 + i * 80, gain: 0.25 }]), ...[0, 1, 2].map(i => W8('key2', 0.64 + i * 0.015, 'lock', { gain: 0.45 })), W8('key2', 0.75, 'steps', { n: 6, gain: 0.12 }),
      [s => TS(s).A('key3') + 0.1, 'riser', { dur: 1.0, gain: 0.2 }], W8('key3', 0.33, 'chime', { gain: 0.6 }),
      [s => TS(s).A('cert1'), 'swish', { gain: 0.3 }], W8('cert2', 0.05, 'paper', { gain: 0.35 }), W8('cert2', 0.57, 'thud', { gain: 0.6 }), W8('cert2', 0.76, 'hum', { dur: 1.0, gain: 0.2 }),
      [s => TS(s).A('mtc1'), 'sparkle', { gain: 0.5 }], ...[0.1, 0.35, 0.6].map(f => W8('mtc1', f, 'pop', { f: 500 + f * 400, gain: 0.2 })),
      W8('eg4', 0.1, 'tick', { n: 7, gap: 0.22, gain: 0.3 }), W8('eg4', 0.84, 'impact', { gain: 0.45 }), W8('eg4', 0.88, 'cheer', { dur: 1.4, gain: 0.12 }),
      [s => TS(s).A('mtc2'), 'whoosh', { dur: 0.6, gain: 0.25 }], ...[0, 1, 2].map(i => [s => TS(s).A('mtc2') + [0.05, 0.35, 1.15][i], 'pop', { f: 560 + i * 60, gain: 0.22 }]),
      [s => TS(s).A('nist'), 'whoosh', { dur: 0.6, gain: 0.25 }], W8('nist', 0.66, 'clank', { n: 1, gain: 0.4 }), W8('nist', 0.87, 'gong', { gain: 0.35 }),
      [s => TS(s).A('nsa'), 'paper', { gain: 0.4 }], W8('nsa', 0.8, 'impact', { gain: 0.6 }),
      ...[0, 1, 2].map(i => W8('who1', [0.56, 0.76, 0.84][i], 'pop', { f: 700 + i * 60, gain: 0.22 })), W8('who2', 0.55, 'glitch', { gain: 0.3 }), W8('who3', 0.4, 'whoosh', { dur: 0.7, gain: 0.25 }),
      [s => TS(s).A('tip1'), 'chime', { gain: 0.4 }], W8('tip1', 0.35, 'swish', { gain: 0.3 }), [s => TS(s).A('tip2'), 'swish', { gain: 0.3 }],
      [s => TS(s).A('q') - 0.05, 'whoosh', { dur: 0.5, gain: 0.25 }], [s => TS(s).A('q') + 0.1, 'impact', { gain: 0.45 }],
      ...[0, 1, 2, 3].map(i => [s => TS(s).o[i], 'pop', { f: 480 + i * 70, gain: 0.28 }]),
      [s => TS(s).A('poll') + 0.1, 'chime', { gain: 0.6 }], [s => TS(s).A('poll') + 0.5, 'typing', { n: 8, gain: 0.12 }],
      [s => TS(s).A('outro') + 0.2, 'notif', { gain: 0.5 }],
    ],
    draw: makeDraw(K, [['hook', sVault], ['intro', sIntro], ['steal', sVault], ['qc', sQuantum], ['rehook', sLock], ['key2', sKey], ['cert1', sCert], ['nist', sWho], ['tip1', sTips], ['q', sQuestion]], []) }],
};
export default story;
export { K, LINES };
