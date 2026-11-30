// चेहरा — a single reel adapted from Lafcadio Hearn, "Mujina" (Kwaidan, 1904, public domain).
// Script: tools/psych-reels/scripts/mujina.md. A lonely highway at 1:30 AM, a crying girl on the canal bridge with no
// face, the dhaba man who never turns round ("क्या उसका चेहरा… कुछ ऐसा था?"), and the phone that no longer knows you.
// Plants: face-unlock works; the dhaba bulb = the safe place; the man's turned back; "कोई भूत देख लिया?" before you say it.
// Loop: the last phone frame is the first frame. Then 1.6 s of black: the viewer sees their own face in the screen.
// Make it:  node make.mjs --reel=mujina      (stills only: --stills=1,6,12,18,24,30,36,42,48,54,60,66)
import { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, rr, ell, circ, poly, title, cam, cel, S, phone, impact, bust, X, keys, blink, headPt, INK, card, bigTitle, sky, wordAt,
  CORAL, AMBER, TEAL, AARAV_B, W_, pop, talk, view, prepLines, glow, dark, vignette, flick, BASE } from '../paw.mjs';
import { aaravFull } from '../dadaji.mjs';

// ---------------------------------------------------------------- the script
const LINES = [
  { id: 'hook', text: 'रात दो बजे… आपके अपने फ़ोन ने, आपको पहचानने से मना कर दिया।', gap: 0.5 },
  { id: 'bike', text: 'डेढ़ बजे, सुनसान हाईवे पर, आपकी बाइक का पेट्रोल ख़त्म हो गया।', gap: 0.3 },
  { id: 'unlock', text: 'फ़ोन ने आपका चेहरा देखा, और खुल गया। पर नेटवर्क नहीं था।', gap: 0.3 },
  { id: 'bulb', text: 'दूर, एक ढाबे का अकेला बल्ब जल रहा था।', gap: 0.3 },
  { id: 'cry', text: 'नहर के पुल पर… कोई लड़की बैठी रो रही थी।', gap: 0.3 },
  { id: 'card', text: 'गले में ऑफ़िस का कार्ड। चेहरा, दुपट्टे में छुपा हुआ।', gap: 0.3 },
  { id: 'ask1', text: 'आपने पूछा— आख़िरी बस छूट गई क्या?', gap: 0.4 },
  { id: 'water', text: 'आपने पानी की बोतल आगे बढ़ाई…', gap: 0.5 },
  { id: 'stop', text: 'रोना… अचानक रुक गया।', gap: 0.8 },
  { id: 'turn', text: 'वो धीरे से, आपकी तरफ़ मुड़ी।', gap: 0.6 },
  { id: 'noface', text: 'उसका चेहरा… था ही नहीं।', gap: 0.4 },
  { id: 'egg', text: 'ना आँखें… ना नाक… ना मुँह।', gap: 0.3 },
  { id: 'run', text: 'आप भागे। बाइक वहीं छोड़कर।', gap: 0.2 },
  { id: 'behind', text: 'पीछे, वो रोना… फिर शुरू हो गया।', gap: 0.3 },
  { id: 'dhaba', text: 'ढाबे वाला केतली के पास, पीठ किए खड़ा था।', gap: 0.3 },
  { id: 'breath', text: 'आप कुछ बोल ही नहीं पाए।', gap: 0.2 },
  { id: 'uncle1', text: 'क्या हुआ बेटा? कोई भूत देख लिया?', voice: 'dhaba', gap: 0.4 },
  { id: 'tell', text: 'आपने हाँफकर कहा— पुल पर एक लड़की… उसका चेहरा…', gap: 0.5 },
  { id: 'glass', text: 'ढाबे वाले ने गिलास रख दिया।', gap: 0.7 },
  { id: 'uncle2', text: 'क्या उसका चेहरा…', voice: 'dhaba', gap: 0.4 },
  { id: 'uncle3', text: '…कुछ ऐसा था?', voice: 'dhaba', gap: 0.5 },
  { id: 'dark', text: 'और बल्ब बुझ गया।', gap: 0.9 },
  { id: 'glow', text: 'अँधेरे में, फ़ोन जला…', gap: 0.5 },
  { id: 'loop', text: 'चेहरा… पहचाना नहीं गया।', gap: 0.6 },
  { id: 'closing', text: '…और ये कहानी अभी ख़त्म नहीं हुई।', gap: 0.3 },
  { id: 'black', text: 'अपनी स्क्रीन में देखिए…', silent: true, nosub: true, dur: 1.6, gap: 0 },
  { id: 'ask', text: 'पुल पर रोती लड़की दिखे…\nआप रुकेंगे?\n1 = हाँ\n2 = कभी नहीं', silent: true, nosub: true, dur: 3.8, gap: 0 },
];
const K = prepLines(LINES);

// ---------------------------------------------------------------- the cast
// the girl: young, an office kurti, a lilac dupatta over her head, an ID card on a lanyard
const GIRL = {
  skin: '#c99068', hair: '#1e1a20', hairHi: '#5a4a5a', iris: '#3a2418', lips: '#9a4a4a', lashes: true,
  fw: 0.335, jaw: 0.255, chinW: 0.1, chinY: 0.47, cheekY: 0.11,
  eyeX: 0.15, eyeY: -0.01, eyeW: 0.07, eyeH: 0.04, browY: -0.12, browW: 0.026, noseY: 0.165, mouthY: 0.3, mouthW: 0.086,
  hairStyle: 'slick', stache: null, beard: null, bags: 0.05, neckW: 0.115, shW: 0.78, body: 'shirt', shirt: '#6f84a8', tee: '#e8e0d0',
};
const DUP = '#b9a6cc';
function girl(c, P, o = {}) {
  // the dupatta behind the head, then the bust, then the dupatta's front edge framing the face; the lanyard and card
  const hood = () => { c.beginPath(); c.ellipse(0, -0.08, 0.5, 0.6, 0, Math.PI * 1.02, Math.PI * 1.98); c.lineTo(0.62, 1.1); c.lineTo(-0.62, 1.1); c.closePath(); };
  c.save(); c.translate(P.x, P.y); c.scale(P.s, P.s); c.rotate(P.tilt || 0);
  cel(c, hood, DUP, S(DUP, 0.4), [0.03, 0], 0.011); c.restore();
  bust(c, GIRL, P);
  const sl = o.slip || 0;
  c.save(); c.translate(P.x, P.y); c.scale(P.s, P.s); c.rotate(P.tilt || 0); c.translate(0, sl * 0.25);
  c.globalAlpha *= 1 - sl * 0.4;
  cel(c, () => { c.beginPath(); c.moveTo(-0.46, 0.3); c.quadraticCurveTo(-0.52, -0.55, 0, -0.62); c.quadraticCurveTo(0.52, -0.55, 0.46, 0.3); c.quadraticCurveTo(0.4, -0.42, 0, -0.5); c.quadraticCurveTo(-0.4, -0.42, -0.46, 0.3); c.closePath(); }, DUP, S(DUP, 0.4), [0.02, 0], 0.011);
  c.restore();
  if (o.veil) {   // the dupatta pulled across her face (nothing of it can be seen)
    c.save(); c.translate(P.x, P.y); c.scale(P.s, P.s); c.rotate(P.tilt || 0);
    cel(c, () => { c.beginPath(); c.moveTo(-0.44, -0.3); c.quadraticCurveTo(0, -0.42, 0.44, -0.3); c.quadraticCurveTo(0.5, 0.3, 0.3, 0.62); c.quadraticCurveTo(0, 0.75, -0.3, 0.62); c.quadraticCurveTo(-0.5, 0.3, -0.44, -0.3); c.closePath(); }, DUP, S(DUP, 0.4), [0.03, 0], 0.011);
    c.strokeStyle = rgba(S(DUP, 0.5), 0.6); c.lineWidth = 0.008; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-0.3 + i * 0.18, -0.25); c.quadraticCurveTo(-0.26 + i * 0.17, 0.2, -0.22 + i * 0.15, 0.6); c.stroke(); }
    c.restore();
  }
  if (o.card !== false) { const [nx, ny] = headPt(GIRL, P, 0, 0.95); c.strokeStyle = '#c0262d'; c.lineWidth = P.s * 0.012; c.beginPath(); c.moveTo(nx - P.s * 0.1, ny - P.s * 0.15); c.lineTo(nx, ny + P.s * 0.55); c.lineTo(nx + P.s * 0.1, ny - P.s * 0.15); c.stroke();
    cel(c, () => rr(c, nx - P.s * 0.09, ny + P.s * 0.55, P.s * 0.18, P.s * 0.24, P.s * 0.02), '#f2f0ea', '#cfcac0', [P.s * 0.01, 0], 1.6); c.fillStyle = '#4a6a9a'; c.fillRect(nx - P.s * 0.07, ny + P.s * 0.58, P.s * 0.14, P.s * 0.05); }
}
// the dhaba man: ~60, grey hair, a white vest, a red checked towel on his shoulder
const DHABA = {
  skin: '#a06a46', hair: '#9a948c', hairHi: '#d8d2ca', iris: '#2a1a10',
  fw: 0.365, jaw: 0.3, chinW: 0.13, chinY: 0.5, cheekY: 0.12,
  eyeX: 0.152, eyeY: -0.01, eyeW: 0.058, eyeH: 0.03, browY: -0.11, browW: 0.05, noseY: 0.172, mouthY: 0.318, mouthW: 0.1,
  hairStyle: 'slick', stache: 'thick', beard: 'stubble', bags: 0.7, age: 1, neckW: 0.16, shW: 1.02, body: 'tee', tee: '#e6e0d4',
};
function towel(c, P) {
  c.save(); c.translate(P.x, P.y); c.scale(P.s, P.s);
  cel(c, () => { c.beginPath(); c.moveTo(-0.95, 1.05); c.quadraticCurveTo(-0.6, 0.86, -0.3, 0.98); c.lineTo(-0.45, 1.9); c.lineTo(-0.85, 1.9); c.closePath(); }, '#b8343a', '#8a2228', [0.03, 0], 0.011);
  c.strokeStyle = 'rgba(255,240,230,0.5)'; c.lineWidth = 0.012; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-0.9 + i * 0.12, 1.0); c.lineTo(-0.82 + i * 0.1, 1.85); c.stroke(); c.beginPath(); c.moveTo(-0.9, 1.15 + i * 0.18); c.lineTo(-0.4, 1.12 + i * 0.18); c.stroke(); }
  c.restore();
}
// his back: a grey head from behind, the vest, the towel (x, y = the top of the head, s = scale like bust's)
function dhabaBack(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s);
  cel(c, () => { c.beginPath(); c.moveTo(-1.0, 1.9); c.quadraticCurveTo(-1.02, 0.95, -0.2, 0.86); c.lineTo(0.2, 0.86); c.quadraticCurveTo(1.02, 0.95, 1.0, 1.9); c.closePath(); }, '#e6e0d4', '#bdb5a6', [0.05, 0], 0.011);
  cel(c, () => rr(c, -0.15, 0.55, 0.3, 0.4, 0.08), DHABA.skin, S(DHABA.skin, 0.4), [0.03, 0], 0.011);
  cel(c, () => ell(c, 0, 0.12, 0.37, 0.48), DHABA.skin, S(DHABA.skin, 0.4), [0.04, 0], 0.011);
  cel(c, () => { c.beginPath(); c.ellipse(0, 0.02, 0.38, 0.44, 0, Math.PI * 0.95, Math.PI * 2.05); c.quadraticCurveTo(0, 0.42, -0.36, 0.1); c.closePath(); }, DHABA.hair, S(DHABA.hair, 0.4), [0.03, 0], 0.011);
  for (const sd of [-1, 1]) cel(c, () => ell(c, sd * 0.37, 0.18, 0.06, 0.1), DHABA.skin, S(DHABA.skin, 0.4), [0.01, 0], 0.011);
  c.restore();
  towel(c, { x: x + s * 0.0, y, s });
}

// ---------------------------------------------------------------- sets and props
// the highway at night: fields, trees, the road to the horizon, one sodium lamp; far right: the dhaba's bulb
function highway(c, t, o = {}) {
  c.fillStyle = lin(c, 0, 0, 0, 470, [[0, '#03050c'], [1, '#101a30']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { const r = rng(i * 3 + 1); c.fillStyle = `rgba(255,255,255,${0.2 + 0.4 * r()})`; c.fillRect(r() * W, r() * 380, 1.3, 1.3); }
  circ(c, 430, 120, 26); c.fillStyle = '#e8e6da'; c.fill(); glow(c, 430, 120, 140, '#c8d8ff', 0.2);
  c.fillStyle = '#0a1018'; c.fillRect(0, 440, W, H - 440);
  for (let i = 0; i < 14; i++) { const r = rng(i * 11), x = r() * W, h = 30 + r() * 60; c.fillStyle = '#060a10'; ell(c, x, 440 - h * 0.5, 16 + r() * 22, h * 0.6); c.fill(); }
  poly(c, [[262, 440], [278, 440], [W + 260, H], [-260, H]]); c.fillStyle = lin(c, 0, 440, 0, H, [[0, '#121620'], [1, '#2c2e36']]); c.fill();
  c.strokeStyle = 'rgba(230,220,180,0.35)'; c.lineWidth = 3; c.setLineDash([20, 26]); c.beginPath(); c.moveTo(270, 442); c.lineTo(270, H); c.stroke(); c.setLineDash([]);
  // the dhaba's bulb, far away on the right
  const bx = o.bulbX ?? 360, by = o.bulbY ?? 432, bs = o.bulbS ?? 1;
  circ(c, bx, by, 3 * bs); c.fillStyle = '#ffe2a0'; c.fill(); glow(c, bx, by, 40 * bs, '#ffcf7a', 0.55);
  // the sodium lamp, near, on the left
  if (o.lamp !== false) { c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(70, 900); c.lineTo(70, 220); c.lineTo(150, 214); c.stroke(); c.strokeStyle = '#3a3e48'; c.lineWidth = 4; c.stroke();
    circ(c, 150, 224, 10); c.fillStyle = '#ffb86a'; c.fill(); glow(c, 150, 240, 300, '#ff9a4a', 0.32); c.save(); c.globalCompositeOperation = 'screen'; ell(c, 170, 820, 210, 60); c.fillStyle = 'rgba(255,160,80,0.14)'; c.fill(); c.restore(); }
}
// a motorcycle, side view (x, y = the ground under the middle), facing right
function bike(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (const wx of [-62, 62]) { circ(c, wx, -30, 30); c.fillStyle = '#16161a'; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); circ(c, wx, -30, 12); c.fillStyle = '#8a8e98'; c.fill(); c.stroke(); }
  cel(c, () => { c.beginPath(); c.moveTo(-62, -30); c.lineTo(-20, -70); c.lineTo(40, -72); c.lineTo(62, -30); c.lineTo(20, -40); c.closePath(); }, '#8a2a2e', '#5a1a1e', [4, 0], 2.4);
  cel(c, () => rr(c, -10, -96, 70, 30, 12), '#a8343a', '#7a2228', [4, 0], 2.2);   // the tank
  cel(c, () => rr(c, -60, -84, 54, 16, 6), '#1a1a20', '#0e0e12', [2, 0], 2);      // the seat
  c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(62, -30); c.lineTo(48, -110); c.lineTo(30, -120); c.stroke();
  cel(c, () => circ(c, 60, -96, 10), '#d8dce2', '#a8acb4', [2, 0], 2);
  c.restore();
}
// the phone in a hand (x, y = centre, w = width); state: 'scan' | 'ok' | 'map' | 'error'; k = the state's progress 0..1
function phoneIn(c, t, x, y, w, state, k = 1, o = {}) {
  const sh = o.shake || 0;
  c.save(); c.translate(Math.sin(t * 31) * 2 * sh, Math.sin(t * 27) * 1.5 * sh);
  if (state === 'error') glow(c, x, y, w * 2.2, CORAL, 0.25);
  else glow(c, x, y, w * 2, '#cfe6ff', 0.18);
  phone(c, x, y, w, (p, sw, sh2) => {
    p.fillStyle = state === 'error' ? '#1a0a0c' : '#0a1220'; p.fillRect(0, 0, sw, sh2);
    p.textAlign = 'center'; p.textBaseline = 'middle';
    if (state === 'scan' || state === 'error') {
      const cx = sw / 2, cy = sh2 * 0.4, r = sw * 0.26;
      p.strokeStyle = state === 'error' ? CORAL : '#9fd8ff'; p.lineWidth = sw * 0.02;
      for (let i = 0; i < 4; i++) { p.beginPath(); p.arc(cx, cy, r, i * Math.PI / 2 + 0.2, i * Math.PI / 2 + Math.PI / 2 - 0.2); p.stroke(); }
      p.beginPath(); p.ellipse(cx, cy, r * 0.55, r * 0.7, 0, 0, Math.PI * 2); p.globalAlpha = 0.5; p.stroke(); p.globalAlpha = 1;
      if (state === 'scan') { const ly = cy - r + ((t * 1.4) % 1) * 2 * r; p.fillStyle = 'rgba(159,216,255,0.6)'; p.fillRect(cx - r, ly, r * 2, sw * 0.012); }
      if (state === 'error') { p.font = `800 ${sw * 0.085}px "Nirmala UI", sans-serif`; p.fillStyle = CORAL; p.fillText('चेहरा पहचाना', cx, sh2 * 0.66); p.fillText('नहीं गया', cx, sh2 * 0.72);
        // a lock
        rr(p, cx - sw * 0.07, sh2 * 0.82, sw * 0.14, sw * 0.11, sw * 0.02); p.fillStyle = CORAL; p.fill(); p.beginPath(); p.arc(cx, sh2 * 0.82, sw * 0.045, Math.PI, 0); p.lineWidth = sw * 0.018; p.strokeStyle = CORAL; p.stroke(); }
      else { p.font = `700 ${sw * 0.07}px "Nirmala UI", sans-serif`; p.fillStyle = '#9fd8ff'; p.fillText('फ़ेस लॉक…', cx, sh2 * 0.68); }
    } else if (state === 'ok') {
      const cx = sw / 2, cy = sh2 * 0.42, e = ease.back(clamp(k * 2));
      p.beginPath(); p.arc(cx, cy, sw * 0.22 * e, 0, Math.PI * 2); p.fillStyle = '#2a9d6f'; p.fill();
      p.strokeStyle = '#fff'; p.lineWidth = sw * 0.04; p.lineCap = 'round'; p.beginPath(); p.moveTo(cx - sw * 0.09, cy); p.lineTo(cx - sw * 0.02, cy + sw * 0.07); p.lineTo(cx + sw * 0.1, cy - sw * 0.07); p.globalAlpha = clamp(k * 3 - 0.5); p.stroke(); p.globalAlpha = 1;
      p.font = `700 ${sw * 0.075}px "Nirmala UI", sans-serif`; p.fillStyle = '#d8f4e6'; p.fillText('खुल गया', cx, sh2 * 0.68);
    } else if (state === 'map') {
      p.fillStyle = '#1a2436'; p.fillRect(0, 0, sw, sh2 * 0.7);
      p.strokeStyle = '#3a4a66'; p.lineWidth = sw * 0.03; p.beginPath(); p.moveTo(sw * 0.1, sh2 * 0.6); p.quadraticCurveTo(sw * 0.5, sh2 * 0.3, sw * 0.9, sh2 * 0.1); p.stroke();
      p.beginPath(); p.arc(sw * 0.45, sh2 * 0.42, sw * 0.04, 0, Math.PI * 2); p.fillStyle = '#4aa8ff'; p.fill();
      p.fillStyle = 'rgba(10,14,24,0.85)'; p.fillRect(0, sh2 * 0.74, sw, sh2 * 0.26);
      p.font = `800 ${sw * 0.08}px "Nirmala UI", sans-serif`; p.fillStyle = CORAL; p.fillText('नेटवर्क नहीं', sw / 2, sh2 * 0.84);
      // signal bars, crossed out
      for (let i = 0; i < 4; i++) { p.fillStyle = 'rgba(255,255,255,0.25)'; p.fillRect(sw * 0.72 + i * sw * 0.05, sh2 * 0.06 - i * sw * 0.02, sw * 0.03, sw * 0.03 + i * sw * 0.02); }
      p.strokeStyle = CORAL; p.lineWidth = sw * 0.015; p.beginPath(); p.moveTo(sw * 0.7, sh2 * 0.02); p.lineTo(sw * 0.92, sh2 * 0.08); p.stroke();
    }
  }, { rot: o.rot || -0.04 });
  // the hand holding it: fingers on the sides
  const hgt = w * 2.05; c.fillStyle = AARAV_B.skin;
  for (let i = 0; i < 3; i++) cel(c, () => ell(c, x - w * 0.55, y + hgt * (0.05 + i * 0.12), w * 0.1, w * 0.07, 0.3), AARAV_B.skin, S(AARAV_B.skin, 0.4), [2, 0], 1.8);
  cel(c, () => ell(c, x + w * 0.52, y + hgt * 0.12, w * 0.1, w * 0.18, -0.3), AARAV_B.skin, S(AARAV_B.skin, 0.4), [2, 0], 1.8);
  c.save(); c.lineCap = 'round'; for (const [col, lw] of [[INK, w * 0.62], [TEAL, w * 0.56]]) { c.beginPath(); c.moveTo(x + w * 0.1, y + hgt * 0.45); c.lineTo(x + w * 0.5, H + 80); c.strokeStyle = col; c.lineWidth = lw; c.stroke(); } c.restore();
  cel(c, () => rr(c, x - w * 0.5, y + hgt * 0.32, w, w * 0.4, w * 0.18), AARAV_B.skin, S(AARAV_B.skin, 0.4), [3, 0], 2);
  c.restore();
}
// the canal bridge at night: a railing, black water below, one lamp (flickering)
function bridge(c, t, o = {}) {
  c.fillStyle = lin(c, 0, 0, 0, 500, [[0, '#04060c'], [1, '#0e1628']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { const r = rng(i * 5 + 2); c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(r() * W, r() * 300, 1.3, 1.3); }
  c.fillStyle = '#050810'; c.fillRect(0, 560, W, 400);   // the water
  c.strokeStyle = 'rgba(160,190,255,0.12)'; c.lineWidth = 2; for (let i = 0; i < 14; i++) { const y = 600 + i * 26, ph = t * 0.6 + i; c.beginPath(); c.moveTo(60 + Math.sin(ph) * 40, y); c.lineTo(200 + Math.sin(ph) * 40, y); c.stroke(); }
  cel(c, () => rr(c, -20, 520, W + 40, 40, 2), '#3a3e48', '#2a2e36', [0, 6], 2.4);   // the deck edge
  // the railing: posts and two bars; one bar broken
  for (let i = 0; i < 8; i++) cel(c, () => rr(c, 10 + i * 74, 380, 14, 140, 3), '#5a5e68', '#3a3e48', [3, 0], 2);
  cel(c, () => rr(c, -10, 392, W + 20, 10, 3), '#6a6e78', '#4a4e58', [0, 3], 1.8); cel(c, () => rr(c, -10, 452, 300, 10, 3), '#6a6e78', '#4a4e58', [0, 3], 1.8); cel(c, () => rr(c, 360, 452, 200, 10, 3), '#6a6e78', '#4a4e58', [0, 3], 1.8);
  cel(c, () => rr(c, -20, 520, W + 40, 6, 0), '#2a2e36', '#1a1e26', [0, 2], 1.4);
  const fl = o.flicker === false ? 1 : (noise1(t * 7) > -0.4 ? 1 : 0.3);
  c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(460, 520); c.lineTo(460, 150); c.lineTo(400, 140); c.stroke();
  circ(c, 400, 150, 8); c.fillStyle = `rgba(255,214,150,${fl})`; c.fill(); glow(c, 400, 200, 320, '#ffd08a', 0.26 * fl);
}
// the dhaba: a plywood wall, a calendar, a counter with steel glasses, a kettle on a stove, a charpai, one bulb
function dhabaSet(c, t, o = {}) {
  const on = o.bulb ?? 1;
  c.fillStyle = '#2a2218'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#4a3a28'; c.fillRect(0, 120, W, 520); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 2; for (let x = 0; x < W; x += 90) { c.beginPath(); c.moveTo(x, 120); c.lineTo(x, 640); c.stroke(); }
  cel(c, () => rr(c, 60, 180, 70, 90, 2), '#efe4cc', '#cdbf9e', [3, 0], 1.6); c.fillStyle = CORAL; c.fillRect(64, 184, 62, 18);
  cel(c, () => rr(c, -20, 600, W + 40, 60, 4), '#6a6e78', '#4a4e58', [0, 8], 2.4);   // the steel counter
  for (let i = 0; i < 6; i++) cel(c, () => rr(c, 60 + i * 34, 556, 24, 46, 4), '#c8ccd4', '#9aa0aa', [3, 0], 1.6);
  cel(c, () => rr(c, 380, 590, 110, 14, 3), '#2a2a2e', '#1a1a1e', [0, 3], 1.6); for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(80,140,255,${0.6 + 0.3 * noise1(t * 9 + i)})`; ell(c, 400 + i * 14, 588, 4, 7); c.fill(); }
  cel(c, () => { c.beginPath(); c.moveTo(395, 586); c.quadraticCurveTo(390, 520, 435, 516); c.quadraticCurveTo(480, 520, 475, 586); c.closePath(); }, '#a8acb4', '#7a7e88', [4, 0], 2);
  c.strokeStyle = 'rgba(230,230,240,0.3)'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 12; i++) { const y = 510 - i * 10, x = 470 + Math.sin(i * 0.8 + t * 2) * 6; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();   // steam
  c.fillStyle = '#1a140e'; c.fillRect(0, 660, W, H - 660);
  cel(c, () => rr(c, 20, 760, 260, 30, 4), '#7a5a34', '#5a4024', [0, 5], 2); c.strokeStyle = 'rgba(200,180,140,0.4)'; c.lineWidth = 1.5; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(30 + i * 32, 762); c.lineTo(46 + i * 32, 788); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(270, 0); c.lineTo(270, 90); c.stroke();
  cel(c, () => circ(c, 270, 104, 13), on > 0.5 ? '#fff2c0' : '#4a4a44', '#3a3a34', [2, 0], 1.6);
  if (on > 0) { glow(c, 270, 120, 520, '#ffd890', 0.45 * on); }
}
function flashRed(c, t, at) { const fl = Math.exp(-Math.max(0, t - at) * 5) * (t >= at ? 1 : 0); if (fl > 0.01) { c.fillStyle = rad(c, W / 2, H / 2, 120, 560, [[0, 'rgba(239,111,94,0)'], [1, `rgba(239,111,94,${0.55 * fl})`]]); c.fillRect(0, 0, W, H); } }

// ---------------------------------------------------------------- scenes
function hookFrame(c, t, shake = 1) {   // also the loop frame at the end
  highway(c, t, { lamp: false, bulbS: 0 });
  c.save(); c.filter = 'blur(3px)'; c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(0, 0, W, H); c.restore();
  phoneIn(c, t, 270, 500, 220, 'error', 1, { shake });
  vignette(c, 0.6);
}
function sHook(c, t, L) {
  hookFrame(c, t, 1);
  const out = 1 - seg(t, 3.4, 3.8);
  if (out > 0) { c.save(); c.globalAlpha = out; title(c, 'चेहरा पहचाना', 270, 190, 44, { col: '#ffffff', max: 470 }); title(c, 'नहीं गया', 270, 246, 50, { col: CORAL, max: 470 }); c.restore(); }
}
function sBike(c, t, L) {
  const a = L.a('bike');
  c.save(); view(c, { z: lerp(1.15, 1.0, E(t, a, L.b('bike'))), x: 270, y: 520 });
  highway(c, t, { bulbS: 0.6 });
  const stop = E(t, a, W_(L, 'bike', 'ख़त्म', 3.0), ease.out);
  bike(c, lerp(160, 300, stop), 830, 1.2);
  aaravFull(c, t, lerp(130, 270, stop) - 40, 830, 300, { expr: t > W_(L, 'bike', 'ख़त्म', 3.0) ? 'annoyed' : 'neutral', look: [1, 0.3] });
  c.restore();
  dark(c, 0.35, [[150, 240, 300, '#ff9a4a', 0.3]]); vignette(c, 0.6);
  // "half an hour earlier": a rewind glitch and a small label
  const g = 1 - seg(t, a - 0.15, a + 0.35); if (g > 0) { const r = rng(Math.floor(t * 40)); for (let i = 0; i < 18; i++) { c.fillStyle = `rgba(200,220,255,${0.3 * g})`; c.fillRect(0, r() * H, W, 2 + r() * 6); } }
  const lab = seg(t, a, a + 0.3) * (1 - seg(t, L.b('bike') - 0.3, L.b('bike'))); if (lab > 0) card(c, 270, 180, 'आधा घंटा पहले', lab, { size: 20, bg: 'rgba(10,14,24,0.85)', col: '#cfe0ff' });
}
function sUnlock(c, t, L) {
  const a = L.a('unlock'), ok = W_(L, 'unlock', 'खुल', 1.8) - 0.15, net = W_(L, 'unlock', 'नेटवर्क', 3.0) - 0.2;
  highway(c, t, { lamp: false, bulbS: 0.4 });
  c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(0, 0, W, H);
  const st = t < ok ? 'scan' : t < net ? 'ok' : 'map';
  phoneIn(c, t, 270, 480, 210, st, st === 'ok' ? seg(t, ok, ok + 0.6) : 1);
  vignette(c, 0.6);
}
function sBulb(c, t, L) {
  const a = L.a('bulb'), k = E(t, a - 0.2, L.b('bulb') + 0.5);
  c.save(); view(c, { z: lerp(1.0, 1.25, k), x: lerp(270, 340, k), y: 480 });
  highway(c, t, { bulbX: 360, bulbY: 432, bulbS: lerp(1, 1.6, k) });
  aaravFull(c, t, lerp(250, 300, k), 860, 260, { walk: 1, flip: 1, look: [1, -0.1], expr: 'tired' });
  bike(c, lerp(330, 380, k) + 30, 860, 1.0);
  c.restore();
  dark(c, 0.35); vignette(c, 0.6);
}
function sBridge(c, t, L) {
  const tc = L.a('card'), ta = L.a('ask1'), tw = L.a('water'), ts = L.a('stop'), tt = L.a('turn');
  if (t < tc - 0.1) {   // the bridge: a girl crouched at the railing, her back to us
    c.save(); view(c, { z: lerp(1.0, 1.15, seg(t, L.a('cry'), tc)), x: 270, y: 480 });
    bridge(c, t);
    girlBack(c, t, 250, 520, 1, Math.sin(t * 7) * 0.5 + 0.5);
    c.restore();
    dark(c, 0.3); vignette(c, 0.6); return;
  }
  if (t < ta - 0.1) {   // close: the ID card on its lanyard; hands and dupatta hide her face
    bridge(c, t); c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
    const P = { x: 270, y: 330, s: 300, t, yaw: 0.1, pitch: 0.55, tilt: Math.sin(t * 7) * 0.015, face: X('neutral', { lidL: 0.05, lidR: 0.05 }), blink: 0,
      arms: [{ el: [0.55, 1.6], wr: [0.12, 0.62], pose: 'cover', rot: 0.4, side: -1, hs: 0.7 }, { el: [0.55, 1.6], wr: [0.12, 0.6], pose: 'cover', rot: 0.4, side: 1, hs: 0.7 }] };
    girl(c, P, { veil: true });
    dark(c, 0.3, [[400, 150, 320, '#ffd08a', 0.25]]); vignette(c, 0.6); return;
  }
  if (t < tw - 0.1) {   // over your shoulder: you ask, from a polite distance
    c.save(); view(c, { z: 1.05, x: 300, y: 480 }); bridge(c, t); girlBack(c, t, 360, 520, 0.8, 0.5 + 0.5 * Math.sin(t * 7)); c.restore();
    bust(c, AARAV_B, { x: 90, y: 520, s: 330, t, yaw: 0.7, pitch: 0.05, face: X('listen', { lookX: 0.9, browIn: 0.3 }), blink: blink(t, 3) });
    dark(c, 0.3); vignette(c, 0.6); return;
  }
  if (t < ts - 0.1) {   // your hand holds out a water bottle
    c.save(); view(c, { z: 1.1, x: 330, y: 480 }); bridge(c, t); girlBack(c, t, 380, 520, 0.85, 0.5 + 0.5 * Math.sin(t * 7)); c.restore();
    const k = E(t, tw, tw + 0.9, ease.out);
    c.save(); c.lineCap = 'round'; for (const [col, w] of [[INK, 58], [TEAL, 52]]) { c.beginPath(); c.moveTo(-40, 980); c.quadraticCurveTo(80, 760, lerp(120, 230, k), lerp(720, 640, k)); c.strokeStyle = col; c.lineWidth = w; c.stroke(); } c.restore();
    const hx = lerp(130, 240, k), hy = lerp(710, 630, k);
    cel(c, () => rr(c, hx - 14, hy - 110, 34, 100, 10), 'rgba(190,225,255,0.75)', 'rgba(150,190,230,0.75)', [4, 0], 2); cel(c, () => rr(c, hx - 6, hy - 124, 18, 16, 3), '#2a7ad8', '#1a5aa8', [2, 0], 1.6);
    cel(c, () => ell(c, hx, hy - 14, 30, 24), AARAV_B.skin, S(AARAV_B.skin, 0.4), [3, 0], 2.2);
    dark(c, 0.3); vignette(c, 0.6); return;
  }
  if (t < tt - 0.1) {   // the crying stops: a hold, wind only, a slow push-in on her back
    c.save(); view(c, { z: lerp(1.15, 1.45, E(t, ts, tt, ease.sine)), x: 360, y: 470 }); bridge(c, t, { flicker: false }); girlBack(c, t, 380, 520, 0.85, 0); c.restore();
    dark(c, 0.4); vignette(c, 0.7); return;
  }
  // she turns towards you: the dupatta slips
  bridge(c, t, { flicker: false }); c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(0, 0, W, H);
  const k = E(t, tt, L.b('turn') + 0.3, ease.inOut);
  girl(c, { x: 270, y: 340, s: 300, t, yaw: lerp(-0.95, -0.15, k), pitch: lerp(0.4, 0.05, k), face: X('neutral'), blink: 0, faceless: 1 }, { slip: k * 0.6 });
  dark(c, 0.35, [[400, 150, 320, '#ffd08a', 0.2]]); vignette(c, 0.65);
}
// her back, crouched at the railing (x, y = the deck under her); sob 0..1 = shoulders shaking
function girlBack(c, t, x, y, s = 1, sob = 0) {
  c.save(); c.translate(x, y); c.scale(s, s); const dy = Math.sin(t * 14) * 2 * sob;
  cel(c, () => { c.beginPath(); c.moveTo(-70, 0); c.quadraticCurveTo(-80, -90, -40, -120 + dy); c.quadraticCurveTo(0, -140 + dy, 40, -120 + dy); c.quadraticCurveTo(80, -90, 70, 0); c.closePath(); }, '#6f84a8', '#4f6488', [6, 0], 2.4);
  cel(c, () => { c.beginPath(); c.ellipse(0, -150 + dy, 44, 50, 0, 0, Math.PI * 2); }, DUP, S(DUP, 0.4), [5, 0], 2.4);
  cel(c, () => { c.beginPath(); c.moveTo(-46, -150 + dy); c.quadraticCurveTo(-60, -60, -76, -10); c.lineTo(76, -10); c.quadraticCurveTo(60, -60, 46, -150 + dy); c.closePath(); }, DUP, S(DUP, 0.4), [5, 0], 2.2);
  c.restore();
}
function sReveal(c, t, L) {
  const tn = L.a('noface'), te = L.a('egg');
  if (true) {   // the blank face stays on screen while the narrator lists what isn't there (a slow push-in)
    bridge(c, t, { flicker: false }); c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(0, 0, W, H);
    c.save(); view(c, { z: impact(t, tn, 0.22) * lerp(1.15, 1.35, E(t, te, L.b('egg') + 0.3, ease.sine)), x: 270, y: 360 });
    girl(c, { x: 270, y: 340, s: 320, t, yaw: -0.12, pitch: 0.04, face: X('neutral'), blink: 0, faceless: 1 }, { slip: 0.6 });
    c.restore();
    dark(c, 0.3); flashRed(c, t, tn); vignette(c, 0.65); return;
  }
  // the bottle drops and rolls on the bridge
  bridge(c, t, { flicker: false }); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(0, 0, W, H);
  const k = seg(t, te, te + 2.2), bx = lerp(200, 420, k), by = 500;
  c.save(); c.translate(bx, by - 18); c.rotate(k * 9); cel(c, () => rr(c, -50, -16, 100, 32, 10), 'rgba(190,225,255,0.75)', 'rgba(150,190,230,0.75)', [3, 0], 2); cel(c, () => rr(c, 46, -8, 14, 16, 3), '#2a7ad8', '#1a5aa8', [2, 0], 1.6); c.restore();
  vignette(c, 0.65);
}
function sRun(c, t, L) {
  const tb = L.a('behind');
  if (t < tb - 0.1) {   // you run down the road; the bulb gets closer
    const k = seg(t, L.a('run'), tb);
    highway(c, t, { bulbX: 330, bulbY: 430, bulbS: lerp(1.6, 3, k) });
    aaravFull(c, t, 250, 880, 320, { walk: 1, run: true, flip: 1, look: [1, 0], expr: 'surprised' });
    dark(c, 0.3); vignette(c, 0.6); return;
  }
  // behind you: the empty bridge; nobody there, but the crying starts again
  c.save(); view(c, { z: 1.1, x: 270, y: 480 }); bridge(c, t); c.restore();
  dark(c, 0.45); vignette(c, 0.7);
}
function sDhaba(c, t, L) {
  const tb = L.a('breath'), t1 = L.a('uncle1'), tt = L.a('tell'), tg = L.a('glass'), t2 = L.a('uncle2');
  if (t < t1 - 0.1) {   // the dhaba: the old man at the kettle, his back to us; you, bent over, gasping
    c.save(); view(c, { z: 1.0, x: 270, y: 480 });
    dhabaSet(c, t);
    dhabaBack(c, 400, 290, 170, t);
    if (t > tb - 0.2) aaravFull(c, t, 130, 860, 330, { flip: 1, expr: 'hurt', look: [1, 0.5], pose: { lean: 0.35 + Math.sin(t * 8) * 0.03, armF: [0.5, 0.3], armB: [0.4, 0.3] } });
    c.restore();
    dark(c, 0.3, [[270, 120, 420, '#ffd890', 0.3]]); vignette(c, 0.6); return;
  }
  if (t < tt - 0.1) {   // his back, close: he doesn't turn
    dhabaSet(c, t); c.save(); view(c, { z: 1.4, x: 400, y: 420 }); dhabaBack(c, 400, 260, 220, t); c.restore();
    dark(c, 0.3); vignette(c, 0.6); return;
  }
  if (t < tg - 0.1) {   // you point back at the dark
    dhabaSet(c, t);
    bust(c, AARAV_B, { x: 270, y: 380, s: 290, t, yaw: -0.25, pitch: 0.05, face: X('stunned', { lookX: -0.8, lookY: 0.1 }), blink: 0,
      arms: [{ el: [-0.75, 1.5], wr: [-1.3, 1.0], pose: 'point', rot: -1.3, side: -1, hs: 0.65 }] });
    dark(c, 0.3, [[270, 120, 420, '#ffd890', 0.3]]); vignette(c, 0.6); return;
  }
  if (t < t2 - 0.1) {   // close: the glass set down on the steel counter; the bulb flickers
    const fl = noise1(t * 12) > 0.2 ? 1 : 0.35;
    c.fillStyle = '#2a2218'; c.fillRect(0, 0, W, H);
    cel(c, () => rr(c, -20, 600, W + 40, 360, 4), '#6a6e78', '#4a4e58', [0, 10], 2.6);
    const dn = E(t, tg, tg + 0.5, ease.out);
    cel(c, () => rr(c, 220, lerp(380, 470, dn), 100, 140, 10), '#d8dce4', '#a8acb4', [8, 0], 2.6);
    cel(c, () => { c.beginPath(); c.ellipse(270, lerp(380, 470, dn), 50, 12, 0, 0, Math.PI * 2); }, '#e8ecf2', '#b8bcc4', [0, 3], 2);
    c.save(); c.lineCap = 'round'; for (const [col, w] of [[INK, 70], [DHABA.skin, 64]]) { c.beginPath(); c.moveTo(560, 200); c.quadraticCurveTo(420, 300, 330, lerp(400, 490, dn)); c.strokeStyle = col; c.lineWidth = w; c.stroke(); } c.restore();
    glow(c, 270, 100, 500, '#ffd890', 0.4 * fl); dark(c, lerp(0.5, 0.2, fl)); vignette(c, 0.6); return;
  }
  // his shoulders start to turn
  dhabaSet(c, t); c.save(); view(c, { z: 1.4, x: 400, y: 420 });
  const k = seg(t, t2 + 0.2, L.b('uncle2') + 0.4);
  c.save(); c.translate(400, 0); c.rotate(-k * 0.06); c.translate(-400, 0); dhabaBack(c, 400, 260, 220, t); c.restore();
  c.restore(); dark(c, 0.35); vignette(c, 0.65);
}
function sTurn(c, t, L) {
  const t3 = L.a('uncle3'), k = E(t, t3 - 0.1, t3 + 0.45, ease.out);
  dhabaSet(c, t, { bulb: noise1(t * 14) > 0 ? 1 : 0.5 });
  c.save(); view(c, { z: impact(t, t3 + 0.45, 0.22) * 1.1, x: 270, y: 380 });
  const P = { x: 270, y: 330, s: 320, t, yaw: lerp(-1, -0.08, k), pitch: 0.03, face: X('neutral'), blink: 0, faceless: 1 };
  bust(c, DHABA, P); towel(c, P);
  c.restore();
  dark(c, 0.3); flashRed(c, t, t3 + 0.45); vignette(c, 0.65);
}
function sDark(c, t, L) {
  const tg = L.a('glow'), tl = L.a('loop'), tc = L.a('closing');
  c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  if (t < tg - 0.05) { const s = seg(t, L.a('dark') - 0.1, L.a('dark') + 0.05); if (s < 1) { dhabaSet(c, t, { bulb: 1 - s }); c.fillStyle = `rgba(0,0,0,${s})`; c.fillRect(0, 0, W, H); } return; }
  if (t < tl - 0.05) { c.save(); c.globalAlpha = seg(t, tg, tg + 0.4); phoneIn(c, t, 270, 500, 220, 'scan', 1); c.restore(); return; }
  const dim = 1 - seg(t, L.b('closing') - 0.4, L.b('closing') + 0.1);
  c.save(); c.globalAlpha = dim; hookFrame(c, t, 0.6); c.restore();
  if (t < tl + 0.3) { const g = 1 - seg(t, tl, tl + 0.3); const r = rng(Math.floor(t * 40)); for (let i = 0; i < 14; i++) { c.fillStyle = `rgba(239,111,94,${0.35 * g})`; c.fillRect(0, r() * H, W, 2 + r() * 5); } }
}
function sBlack(c, t, L) {
  c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  const a = L.a('black'), k = seg(t, a + 0.2, a + 0.6) * (1 - seg(t, L.b('black') - 0.2, L.b('black')));
  if (k > 0) { c.save(); c.globalAlpha = k * 0.55; c.font = '700 17px "Nirmala UI", sans-serif'; c.fillStyle = '#8a8a90'; c.textAlign = 'center'; c.fillText('अपनी स्क्रीन में देखिए…', 270, 480); c.restore(); }
  const q = seg(t, L.a('ask'), L.a('ask') + 0.4); if (q <= 0) return;
  c.fillStyle = `rgba(4,6,10,${0.9 * q})`; c.fillRect(0, 0, W, H);
  const lines = String(L.text('ask') || '').split('\n');
  bigTitle(c, lines[0], 270, 270, 36, q, '#fff'); bigTitle(c, lines[1], 270, 330, 44, seg(t, L.a('ask') + 0.15, L.a('ask') + 0.5), CORAL);
  lines.slice(2).forEach((s, i) => card(c, 270, 430 + i * 78, s, seg(t, L.a('ask') + 0.4 + i * 0.25, L.a('ask') + 0.7 + i * 0.25), { size: 25, bg: i ? TEAL : CORAL, col: '#fff' }));
}
const SCENES = [['hook', sHook], ['bike', sBike], ['unlock', sUnlock], ['bulb', sBulb], ['cry', sBridge], ['noface', sReveal], ['run', sRun], ['dhaba', sDhaba], ['uncle3', sTurn], ['dark', sDark], ['black', sBlack]];
function draw(c, t, Sh) {
  const L = { a: id => Sh.line(K[id]).a, b: id => Sh.line(K[id]).b, words: id => Sh.line(K[id]).words || [], text: id => Sh.line(K[id]).text };
  const starts = SCENES.map(([id], i) => (i === 0 ? -1 : L.a(id) - 0.15));
  let i = 0; while (i + 1 < SCENES.length && t >= starts[i + 1]) i++;
  const hard = ['noface', 'uncle3', 'dark', 'black'].includes(SCENES[i][0]);   // reveals cut hard; the rest cross-fade
  const fade = i > 0 && !hard ? clamp((t - starts[i]) / 0.25) : 1;
  if (fade < 1) { c.save(); SCENES[i - 1][1](c, t, L); c.restore(); }
  c.save(); c.globalAlpha = fade; SCENES[i][1](c, t, L); c.restore();
}

// ---------------------------------------------------------------- the reel
const wS = (s, id, word, fb) => wordAt(s.lines[K[id]], word, fb);
const at = (s, id) => s.lines[K[id]].a;
export default {
  ...BASE,
  slug: 'mujina-chehra', title: 'चेहरा था ही नहीं…',
  voices: {
    nar: BASE.voices.nar,
    dhaba: { speaker: 'ashutosh_hi_conversational', model: 'bulbul:v4-flash', pace: 0.85, temperature: 0.5 },   // the dhaba man: warm, old, too calm
  },
  ambience: tl => { const Sh = tl.at(0), T = Sh.start, a = id => T + Sh.lines[K[id]].a; return [
    { type: 'drone', from: 0, to: a('black'), gain: 0.42 }, { type: 'night', from: 0, to: a('dhaba'), gain: 0.35 },
    { type: 'wind', from: a('bike'), to: a('dhaba'), gain: 0.35 }, { type: 'river', from: a('cry'), to: a('run'), gain: 0.18 },
    { type: 'room', from: a('dhaba'), to: a('dark'), gain: 0.3 }]; },
  cover: 32.6,   // the faceless girl, just after the snap
  shots: [
    { id: 'm1', min: 0, lead: 0.1, tail: 0.3, gap: 0.05, oneTake: { tighten: 0.45 },
      vo: LINES,
      sfx: [
        [0.04, 'impact', { gain: 0.35 }], [0.14, 'knock', { gain: 0.55, f: 120 }],                       // the signature
        [0.3, 'vibrate', { n: 2, gap: 0.3, len: 0.18, gain: 0.25 }],                                      // the error buzz
        [s => at(s, 'bike') - 0.1, 'glitch', { gain: 0.4 }], [s => wS(s, 'bike', 'ख़त्म', 3.0) - 0.4, 'thud', { gain: 0.35 }],
        [s => wS(s, 'unlock', 'खुल', 1.8) - 0.1, 'notif', { gain: 0.6 }], [s => wS(s, 'unlock', 'नेटवर्क', 3.0) - 0.1, 'vibrate', { n: 1, len: 0.15, gain: 0.2 }],
        [s => at(s, 'bulb'), 'steps', { n: 6, gap: 0.5, gain: 0.15 }],
        [s => at(s, 'cry'), 'sob', { dur: 7, gain: 0.07 }],
        [s => at(s, 'stop') + 0.2, 'drone', { dur: 3, gain: 0.2 }],
        [s => at(s, 'turn') + 0.2, 'creak', { dur: 1.2, gain: 0.25 }],
        [s => at(s, 'noface'), 'impact', { gain: 0.8 }], [s => at(s, 'noface'), 'stinger', { gain: 0.4, root: 37 }],
        [s => at(s, 'egg') + 0.1, 'thud', { gain: 0.3 }],
        [s => at(s, 'run'), 'run', { n: 10, gain: 0.32 }], [s => at(s, 'run'), 'heartbeat', { n: 5, gap: 0.55, gain: 0.45 }],
        [s => at(s, 'behind') + 0.3, 'sob', { dur: 2.2, gain: 0.09 }],
        [s => at(s, 'dhaba'), 'hum', { dur: 9, gain: 0.03 }],
        [s => at(s, 'glass') + 0.45, 'metal', { gain: 0.12, len: 0.4, pitch: 1.4 }],
        [s => at(s, 'uncle3') + 0.45, 'impact', { gain: 0.85 }], [s => at(s, 'uncle3') + 0.45, 'stinger', { gain: 0.45, root: 37 }],
        [s => at(s, 'dark') + 0.05, 'pop', { f: 180, gain: 0.25 }],
        [s => at(s, 'glow') + 0.1, 'tap', { gain: 0.3 }],
        [s => at(s, 'loop'), 'vibrate', { n: 2, gap: 0.3, len: 0.18, gain: 0.3 }], [s => at(s, 'loop'), 'glitch', { gain: 0.4 }],
        [s => at(s, 'ask'), 'pop', { f: 520, gain: 0.2 }],
      ],
      draw },
  ],
};
export { LINES, K };
