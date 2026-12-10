// "HTTPS बदल रहा है?" — an information reel for the @unfiltered.80s riddle page (scripts/explainer-https-badlav.md).
// NOT the riddle format: its own neon "internet city" look and its own hero, चिट्ठी (a little envelope that carries your
// OTP across the internet). It explains the change, who it affects and what to remember, then ends on ONE question with
// A–D options for the user's own poll sticker. The answer is never given (it comes in the next video).
// Facts (checked 4 Dec 2026): Chrome 154 (Oct 2026) warns before every public HTTP site; certificate max life 398 → 200
// (15 Mar 2026) → 100 (15 Mar 2027) → 47 days (15 Mar 2029, CA/B Forum SC-081v3); Chrome is testing quantum-safe
// Merkle Tree Certificates (public bootstrapping planned 2027). Sources are in the script doc.
// Voice: ONE natural take (aditya, the page's voice), cut into lines by alignment.
// Make it:  node make.mjs --reel=https
import { W, H, clamp, lerp, seg, ease, rng, lin, rad, rr, ell, circ, poly, glow, cel, S } from '../paw.mjs';
import { phone } from '../adult.mjs';
import { RIDDLE_BASE, shotBase, makeDraw, LS, DEVA, person2, CROWD_COLS } from '../riddlekit.mjs';
import { inWorld, mixCam, flash, qMarks, KK, heart, tag, topTag, flipC, redStamp, NAV, GOLD, EN, PAPER } from '../s3kit.mjs';
import { prepLines } from '../paw.mjs';

// ---------------------------------------------------------------- the script (one take: inside a line only commas)
const LINES = [
  { id: 'open', text: 'क्रोम ने ये वेबसाइट खोलने से, सीधा मना कर दिया!', gap: 0.2 },
  { id: 'rum', text: 'लोग कह रहे हैं, एच टी टी पी एस बदल रहा है, पर सच, कुछ और है।', gap: 0.3 },
  { id: 'meet', text: 'ये है चिट्ठी, आपका ओटीपी लेकर, इंटरनेट पर निकली है।', gap: 0.2 },
  { id: 'http', text: 'पुराने एच टी टी पी में, चिट्ठी खुली जाती है, रास्ते में कोई भी, आपका ओटीपी पढ़ ले।', gap: 0.25 },
  { id: 'https', text: 'एच टी टी पी एस में, चिट्ठी बंद लिफ़ाफ़े में जाती है, ऊपर ताला लगा होता है।', gap: 0.2 },
  { id: 'cert', text: 'और वेबसाइट, अपना आईडी कार्ड दिखाती है, जिसे सर्टिफ़िकेट कहते हैं।', gap: 0.3 },
  { id: 'twist', text: 'तो एच टी टी पी एस नहीं जा रहा, जा रहा है, खुली चिट्ठी वाला एच टी टी पी!', gap: 0.3 },
  { id: 'ch1', text: 'पहला बदलाव, अक्टूबर से, क्रोम हर बिना ताले वाली साइट पर, पहले चेतावनी देता है।', gap: 0.25 },
  { id: 'ch2', text: 'दूसरा, सर्टिफ़िकेट की उम्र घट रही है, पहले एक साल, अब दो सौ दिन, और दो हज़ार उनतीस तक, सिर्फ़ सैंतालीस दिन।', gap: 0.25 },
  { id: 'ch3', text: 'तीसरा, आने वाले क्वांटम कंप्यूटर से बचाने के लिए, ताला अंदर से, और मज़बूत बनाया जा रहा है।', gap: 0.3 },
  { id: 'who', text: 'आम लोगों पर असर कम है, पर जिनकी दुकान की वेबसाइट, अब भी एच टी टी पी पर है, उनके ग्राहक, चेतावनी देखकर लौट जाएँगे।', gap: 0.3 },
  { id: 'tip', text: 'तो याद रखो, नॉट सिक्योर दिखे, तो ओटीपी या पासवर्ड, कभी मत डालना, और फ़ोन हमेशा अपडेट रखो।', gap: 0.35 },
  { id: 'q1', text: 'अब आपकी बारी, आपको मैसेज आया, आईफ़ोन, सिर्फ़ नौ सौ निन्यानवे रुपये!', gap: 0.2 },
  { id: 'q2', text: 'लिंक खोला, क्रोम ने नहीं रोका, ऊपर ताला भी लगा है, और साइट माँग रही है, ओटीपी।', gap: 0.25 },
  { id: 'q', text: 'तो बताओ, ओटीपी डालोगे?', gap: 0.2 },
  { id: 'opts', text: 'ए— हाँ, ताला है तो सेफ़, बी— पहले वेबसाइट का नाम चेक करूँगा, सी— क्रोम ने नहीं रोका, तो सेफ़, डी— जल्दी डालो, सेल ख़त्म!', gap: 0.3 },
  { id: 'poll', text: 'पोल में वोट करो, और कमेंट में बताओ, सही जवाब, अगली वीडियो में!', gap: 0.2 },
  { id: 'outro', text: 'ऐसी काम की बातें, सबसे पहले जानने के लिए, फ़ॉलो करो!', gap: 0.2 },
  { id: 'end', text: 'END', silent: true, nosub: true, dur: 3.2, gap: 0.05 },   // the question card holds (for the poll sticker)
];
LINES[15].wordTimes = [0.16, 0.71, 1.52, 1.8, 1.98, 2.15, 2.83, 3.55, 3.8, 4.25, 4.4, 4.6, 4.8, 5.41, 6.16, 6.45, 6.6, 6.85, 7.56, 7.72, 8.3, 8.94, 9.25, 9.89, 10.2];
if (LINES[15].wordTimes.length !== LINES[15].text.split(/\s+/).length) throw new Error('shttps: opts wordTimes count');
const K = prepLines(LINES);
const TAKE = { pace: 1.2, tighten: 0, align: 'dtw' };

// ---------------------------------------------------------------- palette
const TEAL = '#2ee6d6', CORAL = '#ff6b6b', AMBER = '#ffc24b', CREAM = '#fff6e2', INK = '#1a2140', SKY0 = '#070d24', SKY1 = '#13245a', PURP = '#8b5cf6';
const OPTS = ['A) TAALA HAI → SAFE', 'B) PEHLE WEBSITE KA NAAM CHECK', 'C) CHROME NE NAHI ROKA → SAFE', 'D) JALDI DAALO, SALE KHATAM!'];

// ---------------------------------------------------------------- the timeline
const optIdx = text => text.split(/\s+/).map((w, i) => (/^(ए|बी|सी|डी)—/.test(w) ? i : -1)).filter(i => i >= 0);
function times(L) {
  const A = L.a, B = L.b, fr = (id, f) => A(id) + (B(id) - A(id)) * f, T = { A, B, fr };
  const ow = L.words('opts'), oi = optIdx(LINES[K.opts].text);
  T.o = oi.map((i, j) => (ow[i] ? A('opts') + ow[i].t : fr('opts', j * 0.25)) - 0.08);
  return T;
}

// ---------------------------------------------------------------- small drawing helpers
const txt = (c, s, x, y, size, col, o = {}) => { c.save(); c.font = `${o.w || 900} ${size}px ${o.font || EN}`; c.fillStyle = col; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; if (o.ol) { c.lineJoin = 'round'; c.lineWidth = o.olw || size * 0.2; c.strokeStyle = o.ol; c.strokeText(s, x, y); } c.fillText(s, x, y); c.restore(); };
const pop = (t, a, d = 0.35) => ease.back(clamp(seg(t, a, a + d)));
function zoomAround(c, x, y, z, fn) { c.save(); c.translate(x, y); c.scale(z, z); c.translate(-x, -y); fn(); c.restore(); }
// the padlock: s = scale (body 40 × 32 at s 1); o.open lifts the shackle; o.col body colour; o.crack 0..1
function lock(c, x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const col = o.col || TEAL, op = o.open || 0;
  c.lineWidth = 7; c.strokeStyle = o.shackle || '#cfd8e8'; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-12, -4 - op * 10); c.lineTo(-12, -18 - op * 10); c.arc(0, -18 - op * 10, 12, Math.PI, 0); c.lineTo(12, -4 - (op > 0.5 ? op * 10 : 0)); c.stroke();
  cel(c, () => rr(c, -20, -6, 40, 32, 7), col, S(col, 0.3), [0, 4], 2.5, INK);
  c.fillStyle = INK; circ(c, 0, 6, 4.5); c.fill(); c.fillRect(-2, 6, 4, 10);
  if (o.crack > 0) { c.save(); c.globalAlpha *= clamp(o.crack); c.strokeStyle = '#ffffff'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-16, -2); c.lineTo(-8, 6); c.lineTo(-12, 12); c.lineTo(-4, 22); c.moveTo(14, 0); c.lineTo(8, 9); c.lineTo(15, 16); c.stroke(); c.restore(); }
  c.restore();
}
function warnTri(c, x, y, s, col = AMBER) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.moveTo(0, -22); c.lineTo(24, 18); c.lineTo(-24, 18); c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 3; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke();
  c.fillStyle = INK; rr(c, -3, -10, 6, 16, 3); c.fill(); circ(c, 0, 11, 3.2); c.fill(); c.restore();
}
function tick(c, x, y, s, col = '#2ecc71') { c.save(); c.translate(x, y); c.scale(s, s); circ(c, 0, 0, 14); c.fillStyle = col; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-6, 0); c.lineTo(-1, 5); c.lineTo(7, -5); c.stroke(); c.restore(); }
function cross(c, x, y, s, col = '#e53935') { c.save(); c.translate(x, y); c.scale(s, s); circ(c, 0, 0, 14); c.fillStyle = col; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-5, -5); c.lineTo(5, 5); c.moveTo(5, -5); c.lineTo(-5, 5); c.stroke(); c.restore(); }
// a rounded "chip" label in screen space (dark glass)
function chipL(c, x, y, s, k, col = TEAL, size = 15) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2); c.translate(x, y); const sc = ease.back(clamp(k)); c.scale(sc, sc);
  c.font = `900 ${size}px ${EN}`; const w = c.measureText(s).width + 28; rr(c, -w / 2, -size, w, size * 2, size); c.fillStyle = 'rgba(8,14,36,0.85)'; c.fill(); c.lineWidth = 2; c.strokeStyle = col; c.stroke();
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 0, 1); c.restore();
}

// ---------------------------------------------------------------- the background: a neon internet city
function netBg(c, t, camX = 0, o = {}) {
  const top = o.top || SKY0, bot = o.bot || SKY1;
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, top], [0.62, bot], [1, top]]); c.fillRect(0, 0, W, H);
  // stars / data dust
  for (let i = 0; i < 60; i++) { const r = rng(i * 17 + 3), x = ((r() * 900 - camX * 0.1) % 900 + 900) % 900 - 180, y = r() * 520; c.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(t * 1.5 + i)); c.fillStyle = i % 5 ? '#9fb6ff' : TEAL; circ(c, x, y, 0.8 + r() * 1.2); c.fill(); }
  c.globalAlpha = 1;
  // the far skyline (parallax)
  const hz = o.horizon || 600;
  glow(c, W / 2, hz, 420, o.glowCol || '#3a6bff', 0.35);
  for (let layer = 0; layer < 2; layer++) {
    const d = layer ? 0.45 : 0.22, col = layer ? '#142152' : '#0f1a42', bw = layer ? 70 : 52;
    const off = camX * d, i0 = Math.floor((off - 60) / bw), i1 = Math.ceil((off + W + 60) / bw);
    for (let i = i0; i <= i1; i++) {
      const r = rng(i * 29 + layer * 7 + 1), h = (layer ? 120 : 170) + r() * (layer ? 140 : 160), x = i * bw - off;
      c.fillStyle = col; c.fillRect(x, hz - h, bw - 6, h + 4);
      for (let wy = hz - h + 12; wy < hz - 10; wy += 18) for (let wx = x + 8; wx < x + bw - 14; wx += 14) { const rr2 = rng(Math.floor(wx * 3 + wy * 7 + i))(); if (rr2 < 0.33) { c.fillStyle = rr2 < 0.08 ? TEAL : 'rgba(255,214,140,0.55)'; c.fillRect(wx, wy, 5, 7); } }
    }
  }
  // the floor grid
  c.save(); c.beginPath(); c.rect(0, hz, W, H - hz); c.clip();
  c.fillStyle = lin(c, 0, hz, 0, H, [[0, '#0c1638'], [1, '#050a1c']]); c.fillRect(0, hz, W, H - hz);
  c.strokeStyle = 'rgba(46,230,214,0.18)'; c.lineWidth = 1;
  for (let i = 0; i < 14; i++) { const p = ((i + (t * 0.6) % 1) / 14), y = hz + Math.pow(p, 2.2) * (H - hz); c.globalAlpha = 0.3 + p; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.globalAlpha = 0.6; for (let i = -12; i <= 12; i++) { const x0 = W / 2 + i * 26 - (camX * 0.6) % 26, x1 = W / 2 + i * 150 - (camX * 1.2) % 150; c.beginPath(); c.moveTo(x0, hz); c.lineTo(x1, H); c.stroke(); }
  c.restore(); c.globalAlpha = 1;
}
// floating data bits along a line (screen space)
function dataFlow(c, t, y, col = TEAL, n = 16, dir = 1) {
  for (let i = 0; i < n; i++) { const r = rng(i * 7 + 2), p = ((t * (0.12 + r() * 0.1) * dir + r()) % 1 + 1) % 1, x = p * (W + 80) - 40, yy = y + (r() - 0.5) * 30;
    c.globalAlpha = 0.5 * Math.sin(p * Math.PI); c.fillStyle = col; c.font = `900 ${9 + r() * 4}px ${EN}`; c.textAlign = 'center'; c.fillText(r() < 0.5 ? '1' : '0', x, yy); }
  c.globalAlpha = 1;
}

// ---------------------------------------------------------------- चिट्ठी, the hero
// o: seal 0..1 (postcard → sealed envelope), walk, expr ('happy' | 'scared' | 'proud' | 'worried'), wave, look [x, y], squash
function chitthi(c, x, y, s, t, o = {}) {
  const walkK = o.walk || 0, bob = walkK ? Math.abs(Math.sin(t * 9)) * 4 * walkK : Math.sin(t * 2.2) * 1.5, sq = o.squash || 0;
  c.save(); c.translate(x, y - bob); c.scale(s * (1 + sq), s * (1 - sq * 0.8)); c.rotate(o.rot || 0);
  // shadow
  c.save(); c.globalAlpha *= 0.35; ell(c, 0, 40 + bob / s, 30, 5); c.fillStyle = '#000'; c.fill(); c.restore();
  // legs
  c.lineCap = 'round';
  for (const sd of [-1, 1]) { const ph = walkK ? Math.sin(t * 9 + (sd > 0 ? Math.PI : 0)) * 7 * walkK : 0; c.beginPath(); c.moveTo(sd * 12, 24); c.lineTo(sd * 12 + ph, 36); c.strokeStyle = INK; c.lineWidth = 6.5; c.stroke(); c.strokeStyle = '#ffd9a0'; c.lineWidth = 3.5; c.stroke(); ell(c, sd * 12 + ph + sd * 2, 38, 6, 3.2); c.fillStyle = CORAL; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke(); }
  // arms
  const wave = o.wave || 0;
  for (const sd of [-1, 1]) { const up = sd > 0 ? wave : 0, sw = walkK ? Math.sin(t * 9 + (sd > 0 ? 0 : Math.PI)) * 0.4 * walkK : 0;
    const ang = sd > 0 ? lerp(0.6, -1.9 + Math.sin(t * 14) * 0.35, up) + sw : Math.PI - 0.6 + sw;
    const ex = sd * 36 + Math.cos(ang) * 14 * (sd > 0 ? 1 : 1), ey = 4 + Math.sin(ang) * 14;
    c.beginPath(); c.moveTo(sd * 36, 4); c.lineTo(ex, ey); c.strokeStyle = INK; c.lineWidth = 6.5; c.stroke(); c.strokeStyle = '#ffd9a0'; c.lineWidth = 3.5; c.stroke(); circ(c, ex, ey, 4.6); c.fillStyle = '#ffd9a0'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke(); }
  // the body
  const seal = o.seal || 0;
  cel(c, () => rr(c, -38, -26, 76, 52, 6), seal > 0.5 ? '#fdf1d6' : CREAM, seal > 0.5 ? '#e9d4a8' : '#ead9b8', [0, 5], 2.6, INK);
  if (seal < 0.5) {
    // postcard: stamp, lines, the OTP written in red for anyone to read
    c.fillStyle = CORAL; rr(c, 20, -21, 13, 15, 2); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1; c.setLineDash([2, 2]); rr(c, 21.5, -19.5, 10, 12, 1); c.stroke(); c.setLineDash([]);
    c.strokeStyle = 'rgba(26,33,64,0.25)'; c.lineWidth = 1.2; for (const ly of [-14, -8]) { c.beginPath(); c.moveTo(-32, ly); c.lineTo(14, ly); c.stroke(); }
    txt(c, 'OTP 4821', -2, 17, 12, '#c62828');
  } else {
    // sealed: the flap + the padlock
    c.strokeStyle = 'rgba(26,33,64,0.55)'; c.lineWidth = 2; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-36, -24); c.lineTo(0, 2); c.lineTo(36, -24); c.stroke();
    glow(c, 0, 15, 30, TEAL, 0.35 * (o.lockGlow ?? 1)); lock(c, 0, 16, 0.36);
  }
  // eyes + mouth
  const ex = seal < 0.5 ? [-16, 2] : [-17, 17], eyY = seal < 0.5 ? -6 : -12, lk = o.look || [0.3, 0], sc = o.expr === 'scared' ? 1.25 : 1;
  const bl = (t * 0.37 + (o.seed || 0)) % 1 < 0.04 ? 0.15 : 1;
  for (const exx of ex) { c.save(); c.translate(exx, eyY); c.scale(1, bl); ell(c, 0, 0, 5.6 * sc, 6.6 * sc); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke(); circ(c, lk[0] * 2.2, lk[1] * 2.2 + 0.5, 2.9); c.fillStyle = INK; c.fill(); circ(c, lk[0] * 2.2 + 1, lk[1] * 2.2 - 0.6, 1); c.fillStyle = '#fff'; c.fill(); c.restore(); }
  const mx = (ex[0] + ex[1]) / 2, my = eyY + (seal < 0.5 ? 9 : 8);
  c.strokeStyle = INK; c.lineWidth = 2; c.lineCap = 'round';
  if (o.expr === 'scared' || o.expr === 'worried') { ell(c, mx, my + 1, 3.2, o.expr === 'scared' ? 4 : 2.4); c.fillStyle = INK; c.fill(); }
  else { c.beginPath(); c.arc(mx, my - 2, 5, 0.25, Math.PI - 0.25); c.stroke(); }
  if (o.expr === 'proud' || o.expr === 'happy') { c.fillStyle = 'rgba(255,107,107,0.45)'; ell(c, ex[0] - 4, my - 1, 4, 2.5); c.fill(); ell(c, ex[1] + 4, my - 1, 4, 2.5); c.fill(); }
  if (o.expr === 'scared') { c.fillStyle = '#7fd3ff'; c.beginPath(); c.moveTo(34, -30); c.quadraticCurveTo(40, -20, 34, -16); c.quadraticCurveTo(28, -20, 34, -30); c.fill(); }
  c.restore();
}
// the spy drone: o.look [x, y] (unit), o.confused 0..1
function drone(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y + Math.sin(t * 3) * 4); c.scale(s, s); c.rotate(o.tilt || 0);
  glow(c, 0, 0, 70, CORAL, 0.18);
  c.strokeStyle = '#3a4060'; c.lineWidth = 5; c.lineCap = 'round';
  for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 18, -10); c.lineTo(sd * 40, -22); c.stroke(); c.save(); c.translate(sd * 40, -26); c.globalAlpha *= 0.6; ell(c, 0, 0, 22, 3.5 + Math.abs(Math.sin(t * 40 + sd)) * 2.5); c.fillStyle = '#b8c0dc'; c.fill(); c.restore(); }
  cel(c, () => circ(c, 0, 0, 27), '#2b2f45', '#1c1f30', [0, 4], 2.6, '#0a0c16');
  c.strokeStyle = '#555c80'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -27); c.lineTo(0, -38); c.stroke();
  circ(c, 0, -40, 3.5); c.fillStyle = Math.floor(t * 3) % 2 ? '#ff3b3b' : '#5a1010'; c.fill();
  // the eye
  circ(c, 0, 2, 15); c.fillStyle = '#f4f6ff'; c.fill();
  const lk = o.look || [0, 0.4], cf = o.confused || 0;
  if (cf > 0.5) { c.strokeStyle = '#ff3b3b'; c.lineWidth = 2; c.beginPath(); for (let a = 0; a < 14; a += 0.3) { const r = a * 0.75, px = Math.cos(a + t * 8) * r, py = 2 + Math.sin(a + t * 8) * r; a ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }
  else { circ(c, lk[0] * 6, 2 + lk[1] * 6, 7.5); c.fillStyle = '#ff3b3b'; c.fill(); circ(c, lk[0] * 6, 2 + lk[1] * 6, 3.4); c.fillStyle = '#1a0000'; c.fill(); circ(c, lk[0] * 6 + 2.5, lk[1] * 6 - 1, 1.6); c.fillStyle = '#fff'; c.fill(); }
  // the mean brow
  c.strokeStyle = '#0a0c16'; c.lineWidth = 4; c.beginPath(); c.moveTo(-14, -16); c.lineTo(10, -10); c.stroke();
  c.restore();
}
// a thought / speech bubble with text (screen or world)
function bubble(c, x, y, s, k, txtS, col = INK, bg = '#ffffff', size = 17) {
  if (k <= 0) return; c.save(); c.translate(x, y); const sc = ease.back(clamp(k)); c.scale(sc, sc); c.globalAlpha *= clamp(k * 3);
  c.font = `900 ${size}px ${EN}`; const w = c.measureText(txtS).width + 26, h = size * 2;
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowOffsetY = 4; c.shadowBlur = 8; rr(c, -w / 2, -h / 2, w, h, h / 2); c.fillStyle = bg; c.fill(); c.shadowColor = 'transparent';
  c.beginPath(); c.moveTo(-8, h / 2 - 2); c.lineTo(-2, h / 2 + 12); c.lineTo(8, h / 2 - 2); c.fill();
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txtS, 0, 1); c.restore();
}
// the website building (base at y): o.name, o.verified 0..1 (teal glow), o.grey
function building(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const w = 200, h = 340, ver = o.verified || 0;
  if (ver > 0) glow(c, 0, -h / 2, 260, TEAL, 0.35 * ver);
  cel(c, () => rr(c, -w / 2, -h, w, h, 8), o.grey ? '#4a5068' : '#22346e', o.grey ? '#3a3f55' : '#1a2858', [10, 0], 3, INK);
  // columns of windows
  for (let r = 0; r < 7; r++) for (let q = 0; q < 4; q++) { const lit = rng(r * 9 + q * 3 + 1)() < 0.7; c.fillStyle = lit ? (o.grey ? '#6a6f85' : 'rgba(255,214,140,0.85)') : '#16204a'; rr(c, -76 + q * 40, -h + 70 + r * 34, 26, 20, 3); c.fill(); }
  // the sign
  cel(c, () => rr(c, -w / 2 - 6, -h - 46, w + 12, 50, 10), '#0b1430', '#060b20', [0, 4], 2.6, INK);
  c.save(); c.shadowColor = o.grey ? 'transparent' : TEAL; c.shadowBlur = 12; txt(c, o.name || 'mybank.in', 6, -h - 21, 22, o.grey ? '#9aa0b8' : '#ffffff'); c.restore();
  if (!o.grey) lock(c, -w / 2 + 18, -h - 22, 0.38);
  // the door
  cel(c, () => rr(c, -30, -64, 60, 64, 6), '#0b1430', '#060b20', [0, 0], 2.6, INK);
  glow(c, 0, -30, 50, AMBER, 0.25);
  c.restore();
}
// the ID card (certificate): o.days (shown), o.stamp 0..1 (VERIFIED), o.crumble 0..1
function idCard(c, x, y, s, k, o = {}) {
  if (k <= 0) return; c.save(); c.translate(x, y); const sc = ease.back(clamp(k)) * s; c.scale(sc, sc); c.rotate(o.rot ?? -0.04); c.globalAlpha *= clamp(k * 3);
  c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowOffsetY = 8; c.shadowBlur = 14; rr(c, -120, -76, 240, 152, 14); c.fillStyle = '#ffffff'; c.fill(); c.shadowColor = 'transparent';
  c.save(); rr(c, -120, -76, 240, 152, 14); c.clip(); c.fillStyle = '#1d4ed8'; c.fillRect(-120, -76, 240, 36); c.restore();
  txt(c, 'WEBSITE ID CARD', 0, -58, 15, '#ffffff');
  // the "photo": a mini building
  rr(c, -104, -28, 64, 76, 6); c.fillStyle = '#dbe6ff'; c.fill(); c.fillStyle = '#22346e'; rr(c, -90, -14, 36, 56, 3); c.fill();
  c.fillStyle = AMBER; for (let r = 0; r < 3; r++) for (let q = 0; q < 2; q++) c.fillRect(-85 + q * 16, -8 + r * 15, 8, 8);
  txt(c, 'NAAM', -28, -20, 11, '#7a85a8', { align: 'left' }); txt(c, o.name || 'mybank.in', -28, -2, 19, NAV, { align: 'left' });
  txt(c, 'VALIDITY', -28, 22, 11, '#7a85a8', { align: 'left' }); txt(c, o.days != null ? `${o.days} DIN` : '1 SAAL', -28, 40, 19, o.daysCol || '#c62828', { align: 'left' });
  if (o.stamp > 0) { c.save(); c.globalAlpha *= clamp(o.stamp * 2); c.translate(70, 40); c.rotate(-0.25); const ss = lerp(1.8, 1, ease.out(clamp(o.stamp))); c.scale(ss, ss); c.strokeStyle = '#2e8b57'; c.lineWidth = 3; rr(c, -46, -14, 92, 28, 5); c.stroke(); txt(c, 'VERIFIED', 0, 1, 14, '#2e8b57'); c.restore(); }
  c.restore();
}
// the browser address bar (inside a phone screen): icon 'lock' | 'warn'
function addrBar(c, w, y, url, icon, k = 1) {
  rr(c, 10, y, w - 20, 34, 17); c.fillStyle = '#eef1f7'; c.fill();
  if (icon === 'lock') lock(c, 30, y + 18, 0.3, { col: '#5f6b7a', shackle: '#5f6b7a' });
  else { c.save(); c.translate(30, y + 17); warnTri(c, 0, 0, 0.36, '#e53935'); c.restore(); txt(c, 'Not secure', 82, y + 18, 11, '#c62828', { w: 800, font: '"Segoe UI", sans-serif' }); }
  txt(c, url, icon === 'lock' ? 46 : 120, y + 18, 13, '#202124', { align: 'left', w: 700, font: '"Segoe UI", sans-serif' });
}
// phone screens -----------------------------------------------------------------
function scrWarn(c, w, h, t) {
  c.fillStyle = '#b3261e'; c.fillRect(0, 0, w, h);
  c.fillStyle = lin(c, 0, 0, 0, h, [[0, '#c62828'], [1, '#7f1010']]); c.fillRect(0, 0, w, h);
  addrBar(c, w, 26, 'old-dukaan.in', 'warn');
  warnTri(c, w / 2, h * 0.3, 2.1 + 0.05 * Math.sin(t * 6), '#ffffff');
  txt(c, 'ये साइट', w / 2, h * 0.47, 25, '#ffffff', { font: DEVA, w: 800 }); txt(c, 'सुरक्षित नहीं है', w / 2, h * 0.53, 25, '#ffffff', { font: DEVA, w: 800 });
  txt(c, 'Your connection is not secure', w / 2, h * 0.61, 11.5, 'rgba(255,255,255,0.8)', { w: 600, font: '"Segoe UI", sans-serif' });
  rr(c, w * 0.18, h * 0.72, w * 0.64, 40, 20); c.fillStyle = '#ffffff'; c.fill(); txt(c, 'वापस जाएँ', w / 2, h * 0.72 + 20, 17, '#b3261e', { font: DEVA, w: 800 });
  txt(c, 'आगे बढ़ें (रिस्क)', w / 2, h * 0.84, 13, 'rgba(255,255,255,0.75)', { font: DEVA, w: 700 });
}
function scrMsg(c, w, h, t, k) {
  c.fillStyle = '#0b141a'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#1f2c34'; c.fillRect(0, 0, w, 64); circ(c, 32, 40, 14); c.fillStyle = '#6b7c85'; c.fill(); txt(c, '+91 98XXX XXX07', 56, 40, 13, '#e9edef', { align: 'left', w: 700, font: '"Segoe UI", sans-serif' });
  const p = pop(t, k, 0.4); if (p <= 0) return;
  c.save(); c.translate(16, 96); c.scale(p, p); c.globalAlpha *= clamp(p * 2);
  rr(c, 0, 0, w - 40, 188, 12); c.fillStyle = '#202c33'; c.fill();
  txt(c, 'MEGA OFFER!', 14, 26, 18, AMBER, { align: 'left' });
  // a phone picture
  rr(c, 14, 46, 56, 100, 10); c.fillStyle = '#2b2b33'; c.fill(); rr(c, 19, 51, 46, 90, 7); c.fillStyle = lin(c, 0, 51, 0, 141, [[0, '#8b5cf6'], [1, '#2ee6d6']]); c.fill();
  txt(c, 'iPhone', 84, 62, 15, '#e9edef', { align: 'left' }); txt(c, '₹79,999', 84, 86, 13, '#8696a0', { align: 'left', w: 700 });
  c.strokeStyle = '#8696a0'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(84, 86); c.lineTo(148, 86); c.stroke();
  txt(c, '₹999', 84, 116, 30, '#2ecc71', { align: 'left' });
  txt(c, 'amaz0n-sale.in', 14, 168, 14, '#53bdeb', { align: 'left', w: 700, font: '"Segoe UI", sans-serif' });
  c.restore();
}
function scrScam(c, w, h, t, T) {
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
  addrBar(c, w, 26, 'amaz0n-sale.in', 'lock');
  c.fillStyle = lin(c, 0, 70, w, 70, [[0, '#ff7a00'], [1, '#ffb300']]); c.fillRect(0, 70, w, 56); txt(c, 'MEGA SALE', w / 2, 98, 24, '#ffffff');
  rr(c, w / 2 - 34, 140, 68, 116, 12); c.fillStyle = '#2b2b33'; c.fill(); rr(c, w / 2 - 28, 146, 56, 104, 8); c.fillStyle = lin(c, 0, 146, 0, 250, [[0, '#8b5cf6'], [1, '#2ee6d6']]); c.fill();
  txt(c, '₹999', w / 2, 284, 32, '#e53935');
  // the OTP box (glows when the site asks for it)
  const g = seg(t, T.fr('q2', 0.87), T.fr('q2', 0.97));
  txt(c, 'OTP डालें', w / 2, 326, 15, '#333', { font: DEVA, w: 800 });
  if (g > 0) glow(c, w / 2, 362, 90, AMBER, 0.5 * g * (0.7 + 0.3 * Math.sin(t * 8)));
  rr(c, 24, 344, w - 48, 38, 8); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = g > 0 ? '#ff9800' : '#c9ced8'; c.stroke();
  for (let i = 0; i < 4; i++) { c.fillStyle = '#c9ced8'; c.fillRect(42 + i * ((w - 84) / 4), 372, (w - 84) / 4 - 12, 2); }
  if (Math.floor(t * 2) % 2) { c.fillStyle = '#333'; c.fillRect(44, 352, 2, 22); }
  rr(c, 24, 398, w - 48, 40, 20); c.fillStyle = '#ffd814'; c.fill(); txt(c, 'BUY NOW', w / 2, 418, 16, '#111');
}

// ---------------------------------------------------------------- scene 1: the hook (Chrome stops you) + the rumour
function sHook(c, t, L) {
  const T = times(L), { A, B, fr } = T;
  netBg(c, t, t * 20, { glowCol: '#ff3b3b' });
  glow(c, W / 2, 470, 360, '#ff2a2a', 0.35 + 0.1 * Math.sin(t * 5));
  // the phone: slams in at 0 (frame 1 = cover), then backs off for the rumour cards
  const rk = ease.inOut(seg(t, A('rum') - 0.1, A('rum') + 0.6));
  const imp = 1 + 0.12 * Math.exp(-Math.max(0, t - 0.05) * 7);
  const pw = lerp(250, 190, rk) * imp, py = lerp(500, 560, rk), shake = t < 0.4 ? Math.sin(t * 90) * 5 * (1 - t / 0.4) : 0;
  phone(c, W / 2 + shake, py, pw, (cc, w, h) => scrWarn(cc, w, h, t), { rot: lerp(-0.03, 0.04, rk) });
  topTag(c, 'CHROME NE ROKA!', 1 - seg(t, A('rum') - 0.15, A('rum')), { kind: 'red', size: 34 });
  // the rumour: headline cards fly in around the phone, glitching
  const cards = [['HTTPS KHATAM?', 'red', 150, 300, -0.14], ['HTTPS BADAL RAHA HAI!', 'paper', 330, 230, 0.08], ['NAYA INTERNET?', 'white', 400, 380, 0.1], ['SAB BADLEGA?!', 'tape', 140, 420, -0.06]];
  const off = seg(t, fr('rum', 0.68), fr('rum', 0.8));
  cards.forEach(([s, kind, x, y, rot], i) => { const a = A('rum') + 0.1 + i * 0.32, k = seg(t, a, a + 0.3) * (1 - seg(t, B('rum') + 0.1, B('rum') + 0.3));
    if (k <= 0) return; const gx = Math.floor(t * 12 + i) % 7 === 0 ? 6 : 0;
    c.save(); c.globalAlpha *= 1 - off * 0.55; tag(c, x + gx, y + (1 - ease.out(clamp(k))) * 40, s, k, { kind, size: 20, rot }); c.restore();
    if (off > 0) { c.save(); c.globalAlpha *= off * k; c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 90, y); c.lineTo(lerp(x - 90, x + 90, off), y); c.stroke(); c.restore(); } });
  tag(c, W / 2, 118, 'SACH KUCH AUR HAI…', KK(t, fr('rum', 0.7), B('rum') + 0.4), { kind: 'tape', size: 28 });
  flash(c, t, 0, 0.6);
}

// ---------------------------------------------------------------- scene 2: the road (meet → http → https → cert → twist)
const ROAD = 636, BLDG = 1160;
function chX(t, T) {
  const { A, B, fr } = T;
  if (t < A('http')) return lerp(70, 190, ease.out(seg(t, A('meet') + 0.2, A('meet') + 0.9)));
  if (t < A('https')) return lerp(190, 600, ease.inOut(seg(t, A('http') + 0.1, B('http') - 0.2)));
  if (t < A('cert')) return lerp(600, 990, ease.inOut(seg(t, fr('https', 0.36) + 0.6, B('https'))));
  return 990;
}
function roadCam(t, T) {
  const { A, B, fr } = T, x = chX(t, T);
  const follow = { x: clamp(x + 60, 270, BLDG - 120), y: 430, z: 1.12 };
  const wide = { ...follow, y: 450, z: 0.95 };
  if (t < A('twist') - 0.1) return follow;
  return mixCam(follow, wide, ease.inOut(seg(t, A('twist') - 0.1, A('twist') + 0.9)));
}
function sRoad(c, t, L) {
  const T = times(L), { A, B, fr } = T, cm = roadCam(t, T), x = chX(t, T);
  netBg(c, t, cm.x - 270);
  inWorld(c, cm, () => {
    // the road
    c.fillStyle = '#121c44'; c.fillRect(-600, ROAD, 2400, 44);
    c.save(); c.shadowColor = TEAL; c.shadowBlur = 14; c.strokeStyle = TEAL; c.lineWidth = 3; c.beginPath(); c.moveTo(-600, ROAD); c.lineTo(1800, ROAD); c.moveTo(-600, ROAD + 44); c.lineTo(1800, ROAD + 44); c.stroke(); c.restore();
    c.strokeStyle = 'rgba(46,230,214,0.6)'; c.lineWidth = 3; c.setLineDash([18, 16]); c.lineDashOffset = -t * 60; c.beginPath(); c.moveTo(-600, ROAD + 22); c.lineTo(1800, ROAD + 22); c.stroke(); c.setLineDash([]);
    // signposts
    [[380, 'WI-FI'], [780, 'INTERNET']].forEach(([px, s]) => { c.fillStyle = '#3a4570'; c.fillRect(px - 3, ROAD - 120, 6, 120); rr(c, px - 46, ROAD - 150, 92, 30, 6); c.fillStyle = '#0b1430'; c.fill(); c.lineWidth = 2; c.strokeStyle = TEAL; c.stroke(); txt(c, s, px, ROAD - 134, 14, TEAL); });
    // your phone (the start) and the website (the end)
    phone(c, 70, ROAD - 116, 104, (cc, w, h) => { cc.fillStyle = '#10204a'; cc.fillRect(0, 0, w, h); txt(cc, 'YOU', w / 2, 30, 14, TEAL); lock(cc, w / 2, h / 2, 0.9, { col: '#334477', shackle: '#55669a' }); });
    building(c, BLDG, ROAD, 1, t, { verified: seg(t, fr('cert', 0.35), fr('cert', 0.6)) });
    // the ID card shown by the website
    // the spy drone
    const httpK = seg(t, fr('http', 0.45), fr('http', 0.6)) * (1 - seg(t, A('https') - 0.1, A('https') + 0.4));
    const httpsK = seg(t, fr('https', 0.55), fr('https', 0.7)) * (1 - seg(t, A('cert') + 0.2, A('cert') + 0.6));
    const near = Math.max(httpK, httpsK), leave = seg(t, A('cert') - 0.1, A('cert') + 0.7);
    const dx = lerp(560, x + 40, near) + leave * 500, dy = lerp(420, ROAD - 190, near) - leave * 200;
    c.save(); c.globalAlpha *= 1 - leave; drone(c, dx, dy, 1, t, { look: [clamp((x - dx) / 60, -1, 1), 0.8], confused: httpsK > 0.5 ? 1 : 0, tilt: near * 0.15 + leave * 0.4 }); c.restore();
    bubble(c, dx + 70, dy - 56, 1, seg(t, fr('http', 0.76), fr('http', 0.84)) * (1 - seg(t, A('https') - 0.2, A('https'))), 'OTP: 4821 ', '#c62828');
    bubble(c, dx + 70, dy - 56, 1, seg(t, fr('https', 0.72), fr('https', 0.82)) * (1 - seg(t, A('cert'), A('cert') + 0.2)), '#@%&!?', NAV);
    // चिट्ठी (pops out of the phone, walks, gets sealed at 'https')
    const sealT = fr('https', 0.36), sealK = seg(t, sealT, sealT + 0.5), spin = Math.sin(sealK * Math.PI);
    const emerge = seg(t, A('meet') + 0.1, A('meet') + 0.6), jump = Math.sin(emerge * Math.PI) * 60;
    const walking = (t > A('http') + 0.1 && t < B('http') - 0.2) || (t > fr('https', 0.36) + 0.6 && t < B('https'));
    let expr = 'happy'; if (httpK > 0.5) expr = 'scared'; if (t > sealT + 0.4) expr = 'proud';
    if (emerge > 0) chitthi(c, x, ROAD - 52 - jump, 1.6 * ease.back(clamp(emerge * 1.4)), t, { seal: sealK > 0.5 ? 1 : 0, walk: walking ? 1 : 0, expr, wave: t < A('http') ? seg(t, A('meet') + 0.6, A('meet') + 0.9) : 0, look: httpK > 0.5 ? [0.5, -0.8] : [0.6, 0], squash: spin * 0.35, rot: spin * 0.3 });
    if (spin > 0.05) { c.save(); c.globalAlpha *= spin; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + t * 4; c.fillStyle = i % 2 ? TEAL : AMBER; circ(c, x + Math.cos(a) * 80 * sealK, ROAD - 52 + Math.sin(a) * 60 * sealK, 5); c.fill(); } c.restore(); }
    if (t > A('cert')) { const k = seg(t, fr('cert', 0.8), fr('cert', 0.95)); tick(c, x + 62, ROAD - 130, ease.back(k) * 1.4); }
  });
  // the website's ID card (screen space)
  idCard(c, W / 2, 360, 1.05, seg(t, fr('cert', 0.25), fr('cert', 0.45)) * (1 - seg(t, A('twist') - 0.1, A('twist') + 0.2)), { stamp: seg(t, fr('cert', 0.7), fr('cert', 0.85)) });
  // the twist: the old open postcard (HTTP) gets stamped and thrown out
  { const k = seg(t, fr('twist', 0.58), fr('twist', 0.68)), out = ease.in(seg(t, B('twist') - 0.05, B('twist') + 0.3));
    if (k > 0) { c.save(); c.translate(W / 2 - out * 420, 380 + out * 60); c.rotate(-0.08 - out * 0.8); const sc = ease.back(clamp(k)); c.scale(sc, sc); c.globalAlpha *= clamp(k * 3);
      c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowOffsetY = 8; c.shadowBlur = 14; rr(c, -130, -80, 260, 160, 10); c.fillStyle = CREAM; c.fill(); c.shadowColor = 'transparent';
      c.fillStyle = CORAL; rr(c, 82, -66, 34, 40, 3); c.fill(); c.strokeStyle = 'rgba(26,33,64,0.25)'; c.lineWidth = 2; for (const ly of [-40, -22]) { c.beginPath(); c.moveTo(-110, ly); c.lineTo(60, ly); c.stroke(); }
      txt(c, 'HTTP', -20, 2, 50, '#8a8fa8'); txt(c, 'OTP 4821', -20, 50, 22, '#c62828');
      c.restore(); }
    redStamp(c, W / 2 - out * 420 + 30, 440 + out * 60, 'BYE BYE!', seg(t, fr('twist', 0.82), fr('twist', 0.9)) * (1 - out), { size: 40 }); }
  // the tags of this scene
  topTag(c, ['YE HAI CHITTHI', 'OTP LEKAR NIKLI'], KK(t, A('meet'), A('http')), { kind: 'tape', size: 26 });
  topTag(c, 'HTTP = KHULI CHITTHI', KK(t, A('http'), A('https')), { kind: 'red', size: 28 });
  tag(c, W / 2, 196, 'PADH LIYA! ✗', KK(t, fr('http', 0.82), A('https')), { kind: 'white', cols: ['#c62828'], size: 20 });
  topTag(c, ['HTTPS =', 'BAND LIFAAFA + TAALA'], KK(t, A('https'), A('cert')), { kind: 'green', size: 25 });
  tag(c, W / 2, 210, 'KUCH SAMAJH NAHI AAYA ✓', KK(t, fr('https', 0.8), A('cert')), { kind: 'white', cols: ['#2e8b57'], size: 18 });
  topTag(c, ['WEBSITE KA ID CARD', '= CERTIFICATE'], KK(t, A('cert'), A('twist')), { kind: 'tape', size: 25 });
  topTag(c, 'TO BADLA KYA?', KK(t, A('twist'), fr('twist', 0.28)), { kind: 'white', size: 30 });
  { const k = seg(t, fr('twist', 0.3), fr('twist', 0.45)); tag(c, W / 2, 214, 'HTTPS ✓ RAHEGA', k, { kind: 'green', size: 28 }); }
  dataFlow(c, t, 900, TEAL, 12);
}

// ---------------------------------------------------------------- scene 3: change 1 — Chrome's barrier before every unlocked site
function sGate(c, t, L) {
  const T = times(L), { A, B, fr } = T, cmx = lerp(0, 40, seg(t, A('ch1'), B('ch1')));
  netBg(c, t, 400 + cmx);
  zoomAround(c, 250, 700, 1.3 + 0.06 * seg(t, A('ch1'), B('ch1')), () => {
    const Y = 690;
    c.fillStyle = '#121c44'; c.fillRect(0, Y, W, 44); c.save(); c.shadowColor = TEAL; c.shadowBlur = 12; c.strokeStyle = TEAL; c.lineWidth = 3; c.beginPath(); c.moveTo(0, Y); c.lineTo(W, Y); c.moveTo(0, Y + 44); c.lineTo(W, Y + 44); c.stroke(); c.restore();
    // the unlocked shop at the right
    building(c, 448, Y, 0.62, t, { grey: true, name: 'old-dukaan.in' });
    // the barrier + the CHROME shield
    const down = ease.out(seg(t, fr('ch1', 0.66), fr('ch1', 0.75)));
    const px = 290; cel(c, () => rr(c, px - 9, Y - 150, 18, 150, 4), '#e5e7ef', '#b8bccb', [0, 0], 2.4, INK);
    c.save(); c.translate(px, Y - 120); c.rotate(lerp(-1.35, 0, down));
    cel(c, () => rr(c, -10, -9, 190, 18, 9), '#ffffff', '#d8dbe6', [0, 3], 2.4, INK); c.fillStyle = '#e53935'; for (let i = 0; i < 5; i++) c.fillRect(8 + i * 36, -8, 18, 16);
    c.restore();
    // the shield badge
    const sk = pop(t, fr('ch1', 0.35));
    if (sk > 0) { c.save(); c.translate(px - 70, Y - 196); c.scale(sk, sk); glow(c, 0, 0, 90, '#4a8bff', 0.4);
      c.beginPath(); c.moveTo(0, -46); c.quadraticCurveTo(36, -40, 40, -30); c.quadraticCurveTo(40, 20, 0, 46); c.quadraticCurveTo(-40, 20, -40, -30); c.quadraticCurveTo(-36, -40, 0, -46); c.closePath(); c.fillStyle = '#1d4ed8'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke();
      txt(c, 'CHROME', 0, 0, 15, '#ffffff'); c.restore(); }
    // the warning sign that pops when the barrier lands
    const wk = pop(t, fr('ch1', 0.75));
    if (wk > 0) { c.save(); c.translate(px + 84, Y - 222); c.scale(wk, wk); rr(c, -78, -40, 156, 80, 12); c.fillStyle = '#c62828'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke(); warnTri(c, -46, 0, 0.8, '#ffffff'); txt(c, 'NOT', 22, -12, 18, '#fff'); txt(c, 'SECURE', 22, 12, 18, '#fff'); c.restore(); }
    // चिट्ठी walks up and stops at the barrier
    const cx = lerp(-40, 200, ease.out(seg(t, A('ch1') + 0.1, fr('ch1', 0.72))));
    chitthi(c, cx, Y - 40, 1.2, t, { seal: 1, walk: t < fr('ch1', 0.72) ? 1 : 0, expr: t > fr('ch1', 0.77) ? 'scared' : 'happy', look: [1, -0.4], squash: 0.25 * Math.exp(-Math.max(0, t - fr('ch1', 0.75)) * 8) * (t > fr('ch1', 0.75) ? 1 : 0) });
  });
  topTag(c, ['BADLAV 1', 'BINA TAALA = WARNING'], KK(t, A('ch1') - 0.1, B('ch1') + 0.3), { kind: 'tape', size: 26 });
  chipL(c, W / 2, 200, 'OCT 2026 SE · SABHI KE LIYE', seg(t, fr('ch1', 0.18), fr('ch1', 0.3)), AMBER, 14);
  dataFlow(c, t, 880, CORAL, 10, -1);
}

// ---------------------------------------------------------------- scene 4: change 2 — the ID card's life shrinks
const DAYS = [['PEHLE', 398], ['MAR 2026', 200], ['MAR 2027', 100], ['MAR 2029', 47]];
function sCard(c, t, L) {
  const T = times(L), { A, B, fr } = T;
  netBg(c, t, 900, { glowCol: AMBER });
  // when each row lands (the voice: "पहले एक साल, अब दो सौ दिन, और दो हज़ार उनतीस तक, सिर्फ़ सैंतालीस दिन")
  const at = [fr('ch2', 0.37), fr('ch2', 0.51), fr('ch2', 0.62), fr('ch2', 0.835)];
  let cur = 0; at.forEach((a, i) => { if (t >= a) cur = i; });
  const chg = t - at[cur], val = DAYS[cur][1];
  const ck = seg(t, A('ch2') + 0.1, A('ch2') + 0.5);
  idCard(c, W / 2, 330, 1.25, ck, { days: t >= at[0] ? val : null, daysCol: cur === 3 ? '#c62828' : NAV, rot: -0.03 + 0.01 * Math.sin(t * 2) });
  // the ticking clock on the card's corner
  if (ck > 0) { c.save(); c.globalAlpha *= ck; c.translate(W / 2 + 140, 240); circ(c, 0, 0, 30); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
    c.strokeStyle = '#e53935'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(t * 6) * 22, Math.sin(t * 6) * 22); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(t * 0.5) * 14, Math.sin(t * 0.5) * 14); c.stroke(); c.restore(); }
  flipC(c, W / 2, 470, 'DIN', String(val).padStart(3, ' '), seg(t, at[0] - 0.1, at[0] + 0.2), { chg, col: cur === 3 ? '#ff6b6b' : '#ffffff' });
  // the bars
  DAYS.forEach(([lbl, d], i) => { const k = seg(t, at[i] - 0.05, at[i] + 0.45); if (k <= 0) return; const y = 560 + i * 58, bw = 270 * d / 398 * ease.out(k);
    c.save(); c.globalAlpha *= clamp(k * 3); txt(c, lbl, 40, y, 15, '#cfd8ff', { align: 'left' });
    rr(c, 150, y - 16, Math.max(bw, 8), 32, 8); c.fillStyle = i === 3 ? CORAL : i === 0 ? '#5a6aa0' : TEAL; c.fill();
    txt(c, String(Math.round(d * ease.out(k))), 150 + Math.max(bw, 8) + 12, y + 1, 18, i === 3 ? CORAL : '#ffffff', { align: 'left' }); c.restore(); });
  topTag(c, ['BADLAV 2', 'CERTIFICATE KI UMAR GHATI'], KK(t, A('ch2') - 0.1, B('ch2') + 0.3), { kind: 'tape', size: 25 });
  redStamp(c, W / 2 + 80, 820, 'SIRF 47 DIN!', seg(t, at[3] + 0.4, at[3] + 0.7), { size: 30, rot: -0.08 });
}

// ---------------------------------------------------------------- scene 5: change 3 — a quantum-safe lock
function sQuantum(c, t, L) {
  const T = times(L), { A, B, fr } = T;
  netBg(c, t, 1300, { top: '#0d0620', bot: '#2a1060', glowCol: PURP });
  const atk = seg(t, fr('ch3', 0.15), fr('ch3', 0.5)), fix = seg(t, fr('ch3', 0.55), fr('ch3', 0.85));
  // the quantum computer: a glowing cube with orbits, top left
  const qx = 120, qy = 300, qk = pop(t, A('ch3') + 0.1);
  if (qk > 0) { c.save(); c.translate(qx, qy); c.scale(qk, qk); glow(c, 0, 0, 120, PURP, 0.6);
    c.save(); c.rotate(t * 0.8); cel(c, () => rr(c, -30, -30, 60, 60, 10), '#5b21b6', '#3b1180', [0, 4], 2.6, '#1a0840'); c.restore();
    c.strokeStyle = 'rgba(200,170,255,0.8)'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.save(); c.rotate(i * 1.05 + t * 0.6); ell(c, 0, 0, 58, 18); c.stroke(); circ(c, Math.cos(t * 3 + i) * 58, Math.sin(t * 3 + i) * 18, 4); c.fillStyle = '#e9d5ff'; c.fill(); c.restore(); }
    txt(c, 'QUANTUM', 0, 64, 14, '#e9d5ff'); c.restore(); }
  // the big lock
  const lx = W / 2 + 30, ly = 540, ls = 4.3 * (1 + 0.04 * Math.sin(t * 3));
  if (fix > 0) { glow(c, lx, ly, 260, TEAL, 0.5 * fix); }
  // the zig-zag beams
  if (atk > 0 && fix < 0.5) { c.save(); c.globalAlpha *= (1 - fix * 2); c.strokeStyle = '#d8b4fe'; c.shadowColor = PURP; c.shadowBlur = 16; c.lineWidth = 3;
    for (let b = 0; b < 3; b++) { const r = rng(Math.floor(t * 14) + b * 11); c.beginPath(); c.moveTo(qx + 20, qy + 20); for (let i = 1; i <= 8; i++) { const p = i / 8 * atk; c.lineTo(lerp(qx + 20, lx - 40, p) + (r() - 0.5) * 30, lerp(qy + 20, ly, p) + (r() - 0.5) * 30); } c.stroke(); } c.restore(); }
  lock(c, lx, ly, ls, { crack: atk * (1 - fix), col: fix > 0.5 ? TEAL : '#6b7bb0' });
  // the new shield rings (hexagons) that build around it
  if (fix > 0) { c.save(); c.translate(lx, ly); for (let r = 0; r < 2; r++) { const R = 160 + r * 40, k = seg(fix, r * 0.3, r * 0.3 + 0.6); if (k <= 0) continue; c.save(); c.rotate(t * (r ? -0.4 : 0.5)); c.globalAlpha *= k; c.strokeStyle = r ? AMBER : TEAL; c.lineWidth = 4; c.shadowColor = c.strokeStyle; c.shadowBlur = 14;
      c.beginPath(); for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI * 2, rr2 = R * (0.5 + 0.5 * ease.back(k)); i ? c.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2) : c.moveTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } c.stroke(); c.restore(); } c.restore(); }
  // gears turning inside (the "inside" gets stronger)
  if (fix > 0.3) { c.save(); c.globalAlpha *= seg(fix, 0.3, 0.6); for (const [gx, gy, gr, sp] of [[-44, 52, 26, 1], [14, 74, 19, -1.4]]) { c.save(); c.translate(lx + gx, ly + gy); c.rotate(t * sp * 2); c.fillStyle = AMBER; for (let i = 0; i < 8; i++) { c.rotate(Math.PI / 4); c.fillRect(-4, -gr - 6, 8, 10); } circ(c, 0, 0, gr); c.fill(); circ(c, 0, 0, gr * 0.4); c.fillStyle = '#2a1060'; c.fill(); c.restore(); } c.restore(); }
  topTag(c, ['BADLAV 3', 'QUANTUM-SAFE TAALA'], KK(t, A('ch3') - 0.1, B('ch3') + 0.3), { kind: 'tape', size: 25 });
  chipL(c, W / 2, 214, 'TESTING JAARI · 2027 KA PLAN', seg(t, fr('ch3', 0.6), fr('ch3', 0.75)), TEAL, 14);
  chipL(c, W / 2 + 40, 760, 'TAALA ANDAR SE MAZBOOT', seg(t, fr('ch3', 0.8), fr('ch3', 0.92)), AMBER, 16);
}

// ---------------------------------------------------------------- scene 6: who it affects — the shop street
const SHOPS = [['chai-wala.in', 0], ['kapde.in', 0], ['mithai.in', 1], ['coaching.in', 0]];
function sShops(c, t, L) {
  const T = times(L), { A, B, fr } = T, half = fr('who', 0.21);
  netBg(c, t, 1700, { horizon: 640 });
  const Y = 670, wk = seg(t, half, half + 0.4);
  // the aam log badge (first part of the line)
  const ak = KK(t, A('who') + 0.05, half + 0.2);
  if (ak > 0) { c.save(); c.globalAlpha *= ak; for (let i = 0; i < 5; i++) person2(c, 150 + i * 60, 330 + Math.sin(t * 3 + i) * 3, 1.6, CROWD_COLS[i]); c.restore(); tick(c, 270, 440, 1.6 * ease.back(ak)); }
  // the shops slide up
  SHOPS.forEach(([name, secure], i) => { const k = pop(t, half + i * 0.12, 0.4); if (k <= 0) return; const x = 78 + i * 128, gr = secure ? 0 : seg(t, fr('who', 0.74) + i * 0.06, fr('who', 0.8) + i * 0.06);
    c.save(); c.translate(x, Y + (1 - k) * 200);
    if (secure) glow(c, 0, -80, 120, TEAL, 0.4);
    cel(c, () => rr(c, -56, -150, 112, 150, 6), secure ? '#22346e' : gr > 0.5 ? '#3d4256' : '#2c3a6e', '#1a2448', [6, 0], 2.4, INK);
    // the awning
    for (let s = 0; s < 6; s++) { c.fillStyle = s % 2 ? '#ffffff' : (secure ? TEAL : gr > 0.5 ? '#6b6f80' : CORAL); c.beginPath(); c.moveTo(-60 + s * 20, -150); c.lineTo(-40 + s * 20, -150); c.lineTo(-40 + s * 20, -128); c.quadraticCurveTo(-50 + s * 20, -120, -60 + s * 20, -128); c.closePath(); c.fill(); }
    rr(c, -50, -184, 100, 30, 6); c.fillStyle = '#0b1430'; c.fill(); c.lineWidth = 2; c.strokeStyle = secure ? TEAL : '#6b6f80'; c.stroke();
    txt(c, name, secure ? 8 : 0, -169, 11.5, secure ? '#fff' : '#b0b6c8');
    if (secure) lock(c, -38, -169, 0.22);
    rr(c, -24, -60, 48, 60, 4); c.fillStyle = '#0b1430'; c.fill();
    if (gr > 0) { c.save(); const s = ease.back(clamp(gr)); c.translate(0, -100); c.scale(s, s); warnTri(c, 0, 0, 0.9, '#e53935'); c.restore(); }
    c.restore(); });
  // the customers: walk to the unlocked shops, see the warning, turn back (one goes to the locked one)
  for (let i = 0; i < 5; i++) { const st = half + 0.4 + i * 0.15, p = seg(t, st, st + 1.2), back = seg(t, fr('who', 0.84) + i * 0.08, fr('who', 0.84) + i * 0.08 + 1.4);
    if (p <= 0) continue; const tx = [78, 206, 334, 462, 206][i], from = i % 2 ? 600 : -60;
    let x = lerp(from, tx, ease.out(p)); if (i !== 2) x = lerp(x, i % 2 ? -80 : 620, ease.inOut(back)); else x = tx;
    const y = Y + 46 + (i % 2) * 10 + Math.abs(Math.sin(t * 8 + i)) * -3;
    person2(c, x, y, 1.15, CROWD_COLS[i + 1]);
    if (back > 0.05 && back < 0.6 && i !== 2) tag(c, x, y - 40, '?!', 1 - back, { kind: 'white', size: 14 }); }
  topTag(c, 'AAM LOG: ASAR KAM', KK(t, A('who') - 0.1, half + 0.1), { kind: 'green', size: 28 });
  topTag(c, ['HTTP WALI DUKAAN?', 'GRAHAK GAYAB!'], KK(t, half + 0.1, B('who') + 0.3), { kind: 'red', size: 26 });
}

// ---------------------------------------------------------------- scene 7: what to remember
function tipCard(c, x, y, k, icon, l1, l2, col) {
  if (k <= 0) return; c.save(); c.translate(x + (1 - ease.out(clamp(k))) * 400, y); c.globalAlpha *= clamp(k * 2);
  c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowOffsetY = 6; c.shadowBlur = 12; rr(c, -230, -64, 460, 128, 18); c.fillStyle = 'rgba(12,20,52,0.92)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 3; c.strokeStyle = col; c.stroke();
  circ(c, -170, 0, 42); c.fillStyle = col; c.fill(); icon(c, -170, 0);
  txt(c, l1, -110, -20, 21, col, { align: 'left' }); txt(c, l2, -110, 16, 19, '#ffffff', { align: 'left' });
  c.restore();
}
function sTips(c, t, L) {
  const T = times(L), { A, B, fr } = T;
  netBg(c, t, 2100, { glowCol: TEAL });
  chitthi(c, W / 2, 740, 1.9, t, { seal: 1, expr: 'proud', wave: seg(t, A('tip'), A('tip') + 0.4) });
  tipCard(c, W / 2, 330, seg(t, fr('tip', 0.12), fr('tip', 0.25)), (cc, x, y) => warnTri(cc, x, y, 0.95, '#ffffff'), 'NOT SECURE DIKHE?', 'OTP / PASSWORD MAT DAALO', CORAL);
  tipCard(c, W / 2, 500, seg(t, fr('tip', 0.74), fr('tip', 0.84)), (cc, x, y) => { cc.save(); cc.strokeStyle = '#fff'; cc.lineWidth = 5; cc.lineCap = 'round'; cc.beginPath(); cc.arc(x, y, 18, -2.6, 2.2); cc.stroke(); cc.beginPath(); cc.moveTo(x + 8, y - 22); cc.lineTo(x - 2, y - 14); cc.lineTo(x + 10, y - 8); cc.stroke(); cc.restore(); }, 'PHONE + BROWSER', 'HAMESHA UPDATE RAKHO', TEAL);
  topTag(c, 'YAAD RAKHO!', KK(t, A('tip') - 0.1, B('tip') + 0.3), { kind: 'tape', size: 32 });
}

// ---------------------------------------------------------------- scene 8: the question (no answer) + poll + follow
function sQuestion(c, t, L) {
  const T = times(L), { A, B, fr } = T;
  netBg(c, t, 2500, { glowCol: AMBER });
  // the phone: big for the message and the scam page, then small at the top for the options
  const up = ease.inOut(seg(t, A('q') - 0.1, A('q') + 0.6));
  const pw = lerp(230, 140, up), py = lerp(500, 290, up);
  const scam = seg(t, A('q2') - 0.05, A('q2') + 0.3);
  phone(c, W / 2, py, pw, (cc, w, h) => {
    if (scam < 1) { cc.save(); scrMsg(cc, w, h, t, A('q1') + 0.4); cc.restore(); }
    if (scam > 0) { cc.save(); cc.translate(w * (1 - ease.out(scam)), 0); scrScam(cc, w, h, t, T); cc.restore(); }
  }, { rot: lerp(0.02, 0, up) });
  // the check chips while the voice lists them (no warning ✓, lock ✓, OTP asked)
  const chipsOff = 1 - seg(t, A('q') - 0.2, A('q'));
  chipL(c, 110, 300, 'WARNING: NAHI', seg(t, fr('q2', 0.14), fr('q2', 0.26)) * chipsOff, '#2ecc71', 14);
  chipL(c, 430, 380, 'TAALA: HAI', seg(t, fr('q2', 0.39), fr('q2', 0.5)) * chipsOff, '#2ecc71', 14);
  chipL(c, 110, 700, 'OTP MAANG RAHI HAI', seg(t, fr('q2', 0.88), fr('q2', 0.96)) * chipsOff, AMBER, 14);
  topTag(c, 'AB AAPKI BAARI!', KK(t, A('q1') - 0.1, A('q2')), { kind: 'tape', size: 30 });
  topTag(c, 'SAB SAHI LAG RAHA HAI…', KK(t, A('q2'), A('q')), { kind: 'white', size: 26 });
  // the question + the options (stay to the end, for the poll)
  const qk = seg(t, A('q') - 0.05, A('q') + 0.25);
  topTag(c, 'OTP DAALOGE?', qk * (1 - seg(t, A('poll') - 0.15, A('poll'))), { kind: 'red', size: 34 });
  qMarks(c, t, W / 2 + 40, 160 + 120, seg(t, fr('q', 0.5), fr('q', 0.9)) * (1 - seg(t, A('opts'), A('opts') + 0.3)), 20);
  OPTS.forEach((s, i) => tag(c, W / 2, 500 + i * 62, s, seg(t, T.o[i] - 0.1, T.o[i] + 0.15), { kind: i % 2 ? 'tape' : 'paper', size: 20, rot: i % 2 ? 0.01 : -0.01 }));
  // poll + comment
  topTag(c, ['POLL MEIN VOTE KARO!', 'A / B / C / D'], seg(t, A('poll') - 0.1, A('poll') + 0.2) * (1 - seg(t, A('outro') - 0.15, A('outro'))), { kind: 'tape', size: 26 });
  { const k = seg(t, fr('poll', 0.5), fr('poll', 0.62)); tag(c, W / 2, 770, 'SAHI JAWAB: AGLI VIDEO MEIN', k, { kind: 'green', size: 18 }); }
  // follow (and the question comes back for the last seconds)
  const fk = seg(t, A('outro') - 0.1, A('outro') + 0.2) * (1 - seg(t, A('end') + 0.2, A('end') + 0.5));
  topTag(c, 'FOLLOW @unfiltered.80s', fk, { kind: 'red', size: 26 });
  heart(c, W / 2 + 175, 120, 1.0, seg(t, fr('outro', 0.75), fr('outro', 0.95)) * (1 - seg(t, A('end') + 0.2, A('end') + 0.5)), t);
  topTag(c, ['OTP DAALOGE?', 'POLL MEIN VOTE KARO'], seg(t, A('end') + 0.3, A('end') + 0.6), { kind: 'tape', size: 26 });
}

// ---------------------------------------------------------------- the reel
const TS = s => times(LS(K, s));
const story = {
  ...RIDDLE_BASE, slug: 'https-badlav', bg: SKY0, cover: 0.9, vignette: 0.35,
  music: { root: 50, scale: 'minor', prog: [0, 5, 3, 4], chord: 2.4, level: 0.05, bells: true, pulse: true, warmth: 1800, duck: 0.45, attack: 0.3 },
  ambience: tl => [{ type: 'city', from: 0, to: tl.total, gain: 0.06 }],
  shots: [{ ...shotBase, tail: 0.2, vo: LINES, oneTake: TAKE,
    sfx: [
      [0.02, 'impact', { gain: 0.7 }], [0.05, 'glitch', { gain: 0.4 }], [0.1, 'vibrate', { gain: 0.35 }],
      ...[0, 1, 2, 3].map(i => [s => TS(s).A('rum') + 0.1 + i * 0.32, 'pop', { f: 420 + i * 60, gain: 0.22 }]),
      [s => TS(s).fr('rum', 0.68), 'swish', { gain: 0.3 }],
      [s => TS(s).A('meet') - 0.1, 'whoosh', { dur: 0.6, gain: 0.25 }], [s => TS(s).A('meet') + 0.15, 'pop', { f: 700, gain: 0.35 }], [s => TS(s).A('meet') + 0.5, 'sparkle', { gain: 0.4 }],
      [s => TS(s).A('http') + 0.2, 'steps', { n: 8, gain: 0.15 }], [s => TS(s).fr('http', 0.45), 'hum', { dur: 1.6, gain: 0.25 }], [s => TS(s).fr('http', 0.78), 'camera', { gain: 0.5 }],
      [s => TS(s).fr('https', 0.36), 'whoosh', { dur: 0.5, gain: 0.3 }], [s => TS(s).fr('https', 0.36) + 0.45, 'lock', { gain: 0.7 }], [s => TS(s).fr('https', 0.72), 'glitch', { gain: 0.3 }],
      [s => TS(s).fr('cert', 0.25), 'paper', { gain: 0.4 }], [s => TS(s).fr('cert', 0.7), 'thud', { gain: 0.45 }], [s => TS(s).fr('cert', 0.8), 'chime', { gain: 0.6 }],
      [s => TS(s).A('twist') - 0.1, 'whoosh', { dur: 0.9, gain: 0.25 }], [s => TS(s).fr('twist', 0.3), 'pop', { f: 620, gain: 0.3 }], [s => TS(s).fr('twist', 0.82), 'impact', { gain: 0.55 }],
      [s => TS(s).A('ch1') - 0.15, 'whoosh', { dur: 0.6, gain: 0.25 }], [s => TS(s).fr('ch1', 0.35), 'pop', { f: 500, gain: 0.3 }], [s => TS(s).fr('ch1', 0.66), 'swish', { gain: 0.35 }], [s => TS(s).fr('ch1', 0.74), 'clank', { n: 1, gain: 0.5 }], [s => TS(s).fr('ch1', 0.76), 'stinger', { gain: 0.25 }],
      [s => TS(s).A('ch2') - 0.15, 'whoosh', { dur: 0.6, gain: 0.25 }], [s => TS(s).A('ch2') + 0.1, 'tick', { n: 10, gap: 0.12, gain: 0.12 }],
      ...[0.37, 0.51, 0.62, 0.835].map(f => [s => TS(s).fr('ch2', f), 'tick', { n: 3, gap: 0.05, gain: 0.3 }]), [s => TS(s).fr('ch2', 0.835) + 0.4, 'impact', { gain: 0.5 }],
      [s => TS(s).A('ch3') - 0.15, 'whoosh', { dur: 0.6, gain: 0.25 }], [s => TS(s).fr('ch3', 0.15), 'riser', { dur: 1.6, gain: 0.2 }], [s => TS(s).fr('ch3', 0.3), 'glitch', { gain: 0.35 }], [s => TS(s).fr('ch3', 0.55), 'lock', { gain: 0.6 }], [s => TS(s).fr('ch3', 0.6), 'sparkle', { gain: 0.6 }],
      [s => TS(s).A('who') - 0.15, 'whoosh', { dur: 0.6, gain: 0.25 }], [s => TS(s).fr('who', 0.21), 'pop', { f: 520, gain: 0.25 }], [s => TS(s).fr('who', 0.75), 'stinger', { gain: 0.2 }], [s => TS(s).fr('who', 0.86), 'steps', { n: 6, gain: 0.12 }],
      [s => TS(s).A('tip') - 0.15, 'whoosh', { dur: 0.6, gain: 0.25 }], [s => TS(s).fr('tip', 0.12), 'swish', { gain: 0.3 }], [s => TS(s).fr('tip', 0.74), 'swish', { gain: 0.3 }],
      [s => TS(s).A('q1') - 0.15, 'whoosh', { dur: 0.6, gain: 0.25 }], [s => TS(s).A('q1') + 0.4, 'notif', { gain: 0.6 }],
      [s => TS(s).A('q2') - 0.05, 'swish', { gain: 0.3 }], [s => TS(s).fr('q2', 0.14), 'pop', { f: 600, gain: 0.25 }], [s => TS(s).fr('q2', 0.39), 'pop', { f: 680, gain: 0.25 }], [s => TS(s).fr('q2', 0.88), 'typing', { n: 4, gain: 0.15 }],
      [s => TS(s).A('q') - 0.05, 'whoosh', { dur: 0.5, gain: 0.25 }], [s => TS(s).A('q') + 0.1, 'impact', { gain: 0.45 }],
      ...[0, 1, 2, 3].map(i => [s => TS(s).o[i], 'pop', { f: 480 + i * 70, gain: 0.28 }]),
      [s => TS(s).A('poll') + 0.1, 'chime', { gain: 0.6 }], [s => TS(s).A('poll') + 0.5, 'typing', { n: 8, gain: 0.12 }],
      [s => TS(s).A('outro') + 0.2, 'notif', { gain: 0.5 }],
    ],
    draw: makeDraw(K, [['open', sHook], ['meet', sRoad], ['ch1', sGate], ['ch2', sCard], ['ch3', sQuantum], ['who', sShops], ['tip', sTips], ['q1', sQuestion]], []) }],
};
export default story;
export { K, LINES };
// the drawing pieces, shared with the follow-up info reels (stories/squantum.mjs)
export { txt, pop, zoomAround, lock, warnTri, tick, cross, chipL, netBg, dataFlow, chitthi, drone, bubble, building, idCard, tipCard, TEAL, CORAL, AMBER, CREAM, INK, SKY0, SKY1, PURP };
