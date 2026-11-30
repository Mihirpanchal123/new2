// The Apartment Above You (आपके ऊपर वाला फ्लैट): psychological horror, chalk look (horror.mjs), ElevenLabs one take.
// The room is drawn as a cross-section: the ceiling slab, and ABOVE it only the open roof and the sky — yet footsteps
// walk on it. The crack's light then draws a ghost room up there, the hatch opens into it: an exact copy of your flat.
// Make it:  node make.mjs --reel=above      (soundtrack only: --audio-only, a few frames: --stills=t1,t2)
import { G, R, FX, box, line, ground, shade, blackout, glow, clock, heart, grin, rings, ghostOf, sequence, endQuestion, LOOK, VOICE,
  W, H, clamp, lerp, seg, ease, E, CH, stroke, circlePts, rectPts, fill, stick, text, label, question, sweat } from '../horror.mjs';

const TAU = Math.PI * 2, Y = CH.yellow;
const LINES = [
  // the hook
  { id: 'hook', text: 'क्या हो अगर आप किसी बिल्डिंग के सबसे ऊपरी फ्लोर पर रहते हों…', gap: 0.2 },
  { id: 'hook2', text: 'और हर रात आपके सिर के ठीक ऊपर, किसी के चलने की आवाज़ आए?', gap: 0.7 },
  // the flat
  { id: 'rent', text: 'आपने कुछ महीने पहले एक नया फ्लैट किराए पर लिया था।' },
  { id: 'nice', text: 'फ्लैट काफ़ी अच्छा था।' },
  { id: 'quiet', text: 'शहर से थोड़ा दूर, शांत जगह पर, और सबसे ख़ास बात…', gap: 0.3 },
  { id: 'top', text: 'आप बिल्डिंग के सबसे ऊपरी फ्लोर पर रहते थे।', gap: 0.3 },
  // the footsteps
  { id: 'fine', text: 'शुरुआत के कुछ दिन सब ठीक था।' },
  { id: 'onenight', text: 'लेकिन फिर एक रात…', gap: 0.4 },
  { id: 'woke', text: 'क़रीब 2:30 बजे आपकी नींद खुली।' },
  { id: 'steps', text: 'छत से चलने की आवाज़ आ रही थी।', gap: 0.3 },
  { id: 'knock1', text: 'ठक… ठक… ठक…', silent: true, dur: 2.6, times: [0.25, 1.05, 1.85], gap: 0.3 },
  { id: 'boots', text: 'ऐसा लग रहा था, जैसे कोई भारी जूते पहनकर, आपके कमरे के ठीक ऊपर चल रहा हो।' },
  { id: 'outside', text: 'आपने सोचा, शायद कोई आवाज़ बाहर से आ रही होगी।', gap: 0.4 },
  { id: 'next', text: 'अगली रात भी वही हुआ।' },
  { id: 'clearer', text: 'लेकिन इस बार आवाज़ और साफ़ थी।' },
  { id: 'drag', text: 'कदमों के साथ-साथ, किसी चीज़ को घसीटने की आवाज़ भी आ रही थी।', gap: 0.4 },
  // the guard
  { id: 'askguard', text: 'अगली सुबह आपने बिल्डिंग के गार्ड से पूछा।' },
  { id: 'silent', text: 'गार्ड आपको देखकर कुछ देर चुप रहा।', gap: 0.3 },
  { id: 'said', text: 'फिर बोला…', gap: 0.3 },
  { id: 'guard1', text: 'सर, आप तो सबसे ऊपर रहते हैं। आपके ऊपर कोई फ्लैट नहीं है।', voice: 'guard', gap: 0.6 },
  { id: 'laugh', text: 'आप हँसकर वहाँ से चले गए।', gap: 0.3 },
  // the crack
  { id: 'again', text: 'लेकिन उसी रात ठीक 2:30 बजे, फिर वही आवाज़ आई।' },
  { id: 'follow', text: 'इस बार आप डरने के बजाय, उसका पीछा करने लगे।' },
  { id: 'ear', text: 'आपने आवाज़ के हिसाब से, कमरे की छत पर कान लगाया।' },
  { id: 'above', text: 'आवाज़ आपके बेडरूम के ठीक ऊपर से आ रही थी।', gap: 0.3 },
  { id: 'crack', text: 'तभी आपको छत पर एक छोटी सी दरार दिखाई दी।' },
  { id: 'light', text: 'लेकिन अजीब बात ये थी, कि उस दरार के अंदर से हल्की पीली रोशनी आ रही थी।', gap: 0.4 },
  { id: 'chair', text: 'आपने कुर्सी खींची, और ऊपर देखने की कोशिश की।' },
  { id: 'hatch', text: 'वहाँ एक छोटा सा दरवाज़ा था।', gap: 0.3 },
  { id: 'open', text: 'आपने उसे धीरे से खोला।', gap: 0.4 },
  // the room upstairs
  { id: 'room', text: 'उसके ऊपर एक कमरा था।' },
  { id: 'shock', text: 'और उस कमरे को देखकर, आपके पैरों तले ज़मीन खिसक गई।', gap: 0.4 },
  { id: 'same', text: 'वो बिल्कुल आपके फ्लैट जैसा था।', gap: 0.3 },
  { id: 'walls', text: 'वही दीवारें।', gap: 0.15 },
  { id: 'furn', text: 'वही फ़र्नीचर।', gap: 0.15 },
  { id: 'pics', text: 'वही तस्वीरें।', gap: 0.2 },
  { id: 'cup', text: 'यहाँ तक कि टेबल पर रखा आपका टूटा हुआ कप भी, वहाँ मौजूद था।', gap: 0.4 },
  { id: 'worst', text: 'लेकिन सबसे डरावनी चीज़ अभी बाकी थी।', gap: 0.4 },
  { id: 'sleeping', text: 'बेड पर कोई सो रहा था।', gap: 0.3 },
  { id: 'closer', text: 'आप उसके क़रीब गए।', gap: 0.4 },
  { id: 'itsyou', text: 'वो आप ही थे।', gap: 0.4 },
  { id: 'face', text: 'वही चेहरा।', gap: 0.15 },
  { id: 'clothes', text: 'वही कपड़े।', gap: 0.15 },
  { id: 'watch', text: 'वही घड़ी।', gap: 0.4 },
  { id: 'eyes', text: 'तभी उस आदमी ने अचानक आँखें खोल दीं।', gap: 0.5 },
  { id: 'back', text: 'आप पीछे हटने लगे।' },
  { id: 'sat', text: 'वो उठकर बैठा, और बोला…', gap: 0.3 },
  { id: 'finally', text: 'तुम आखिर यहाँ आ ही गए।', voice: 'dbl', gap: 0.5, fx: FX.DARK },
  { id: 'asked', text: 'आपने पूछा…', gap: 0.2 },
  { id: 'who', text: 'तुम कौन हो?', voice: 'you', gap: 0.4 },
  { id: 'smiled', text: 'वो हल्के से मुस्कुराया।', gap: 0.3 },
  { id: 'iam', text: 'मैं वही हूँ, जो पिछली रात तुम्हें आवाज़ दे रहा था।', voice: 'dbl', gap: 0.6, fx: FX.DARK },
  { id: 'doorshut', text: 'तभी नीचे आपके असली फ्लैट से, दरवाज़ा बंद होने की आवाज़ आई।', gap: 0.3 },
  { id: 'turn', text: 'आपने पीछे मुड़कर देखा।', gap: 0.3 },
  { id: 'camein', text: 'जिस दरवाज़े से आप ऊपर आए थे…', gap: 0.4 },
  { id: 'gone', text: 'वो अब ग़ायब था।', gap: 0.9 },
  // the twist
  { id: 'morning', text: 'अगली सुबह, बिल्डिंग का गार्ड आपके फ्लैट के बाहर खड़ा था।' },
  { id: 'inside', text: 'अंदर से आवाज़ आई…', gap: 0.3 },
  { id: 'whois', text: 'कौन है?', voice: 'dbl', gap: 0.4, fx: FX.ECHO },
  { id: 'replied', text: 'गार्ड ने जवाब दिया…', gap: 0.2 },
  { id: 'guard2', text: 'सर, रात को ऊपर से फिर आवाज़ आ रही थी। सब ठीक है ना?', voice: 'guard', gap: 0.5 },
  { id: 'mansmile', text: 'कमरे के अंदर बैठा आदमी मुस्कुराया, और बोला…', gap: 0.3 },
  { id: 'whichvoice', text: 'कौन सी आवाज़?', voice: 'dbl', gap: 0.8, fx: FX.ECHO },
  { id: 'thrice', text: 'ऊपर से तीन बार दस्तक सुनाई देती है।', gap: 0.3 },
  { id: 'knock2', text: 'ठक… ठक… ठक…', silent: true, dur: 2.6, times: [0.25, 1.05, 1.85], gap: 0.6 },
  { id: 'ask', text: 'ऊपर वाले फ्लैट में अब कौन रहता है?', silent: true, dur: 3.4, gap: 0 },
];
// the take already breathes between lines (~0.12 s): short beats to half, dramatic pauses to 80%
LINES.forEach(l => { if (l.gap && !l.silent) l.gap = +(l.gap * (l.gap <= 0.4 ? 0.5 : 0.8)).toFixed(2); });
const K = {}; LINES.forEach((l, i) => { K[l.id] = i; });
const KN = [0.25, 1.05, 1.85];

// ---------------------------------------------------------------- the set
const SLAB = 348, CEIL = 362;   // the ceiling slab (its top = the roof)
function bed(c, x, t, p = 1, col, a = 1) { box(c, x, G - 60, 170, 60, t, { p, seed: 511, col, alpha: a }); box(c, x, G - 112, 18, 112, t, { p, seed: 512, col, alpha: a }); box(c, x + 24, G - 80, 48, 20, t, { p, seed: 513, col, alpha: a }); line(c, [x + 160, G], [x + 160, G - 4], t, { p, col, alpha: a }); }
function table(c, x, t, p = 1, col, a = 1) { line(c, [x, G - 80], [x + 90, G - 80], t, { p, seed: 515, w: 3, col, alpha: a }); line(c, [x + 8, G - 80], [x + 8, G], t, { p, seed: 516, col, alpha: a }); line(c, [x + 82, G - 80], [x + 82, G], t, { p, seed: 517, col, alpha: a }); }
// the broken cup on the table (a crack down its side)
function cup(c, x, t, p = 1, col, a = 1) { const y = G - 82; stroke(c, [[x - 11, y - 24], [x - 9, y], [x + 9, y], [x + 11, y - 24]], t, { p, w: 2.4, seed: 518, col, alpha: a }); stroke(c, circlePts(x + 15, y - 13, 6, 7, -1.4, 0.55, 8), t, { p, w: 2, seed: 519, col, alpha: a }); stroke(c, [[x - 2, y - 24], [x + 2, y - 16], [x - 3, y - 10], [x + 1, y - 2]], t, { p, w: 1.6, seed: 520, col: R, alpha: a }); }
function pictures(c, t, p = 1, col, a = 1) {
  box(c, 120, 376, 54, 40, t, { p, seed: 521, col, alpha: a, w: 2.2 }); stroke(c, [[126, 410], [140, 392], [150, 402], [158, 388], [168, 410]], t, { p, w: 1.6, seed: 522, col, alpha: a });
  box(c, 210, 372, 42, 48, t, { p, seed: 523, col, alpha: a, w: 2.2 }); stroke(c, circlePts(231, 396, 9), t, { p, w: 1.6, seed: 524, col, alpha: a });
}
function chair(c, x, t, p = 1) { line(c, [x - 24, G - 52], [x + 24, G - 52], t, { p, seed: 531, w: 3 }); line(c, [x + 22, G - 52], [x + 24, G - 110], t, { p, seed: 532 }); line(c, [x - 20, G - 52], [x - 20, G], t, { p, seed: 533 }); line(c, [x + 20, G - 52], [x + 20, G], t, { p, seed: 534 }); }
// the bedroom as a cross-section. o.hl = { walls, furn, pics, cup } highlights (0..1); o.door = the flat's front door
function bedroom(c, t, p = 1, o = {}) {
  const hl = o.hl || {};
  line(c, [20, SLAB], [520, SLAB], t, { p, seed: 501, w: 2.6 }); line(c, [20, CEIL], [520, CEIL], t, { p, seed: 502, w: 2.6 });
  for (let i = 0; i < 9; i++) line(c, [40 + i * 56, SLAB + 2], [52 + i * 56, CEIL - 2], t, { p, seed: 540 + i, w: 1.2, alpha: 0.45 });   // the slab's hatching
  ground(c, t, p);
  const walls = (col, a, s) => { line(c, [30, CEIL], [30, G], t, { p, col, alpha: a, seed: s }); line(c, [510, CEIL], [510, G], t, { p, col, alpha: a, seed: s + 1 }); };
  walls(undefined, 1, 503); if (hl.walls) walls(Y, hl.walls, 505);
  bed(c, 50, t, p); table(c, 330, t, p); if (hl.furn) { bed(c, 50, t, p, Y, hl.furn); table(c, 330, t, p, Y, hl.furn); }
  pictures(c, t, p); if (hl.pics) pictures(c, t, p, Y, hl.pics);
  cup(c, 372, t, p);
  if (hl.cup) { stroke(c, circlePts(374, G - 96, 30, 26), t, { col: R, w: 2.6, seed: 551, p: hl.cup }); label(c, 'आपका टूटा कप', 330, 300, 22, t, { k: hl.cup, col: R, seed: 552 }); }
  if (o.door) { box(c, 448, G - 150, 54, 150, t, { p, seed: 553 }); c.beginPath(); c.arc(456, G - 74, 3, 0, TAU); c.fillStyle = CH.chalk; c.fill(); }
}
// the roof above the slab: just the sky (there is no flat up there)
function sky(c, t, p = 1) {
  if (p <= 0) return;
  stroke(c, circlePts(452, 120, 22), t, { p, w: 2.4, seed: 561 }); c.save(); c.globalAlpha *= clamp(p); c.beginPath(); c.arc(463, 114, 19, 0, TAU); c.fillStyle = CH.board; c.fill(); c.restore();
  for (const [x, y] of [[70, 90], [160, 150], [250, 70], [330, 190], [110, 250], [390, 270]]) { c.beginPath(); c.arc(x, y, 1.6, 0, TAU); c.fillStyle = `rgba(239,236,228,${0.5 * p})`; c.fill(); }
}
// footprints walking on the slab top: n prints from x0 to x1 between times a and b; each fades after a while
function footsteps(c, t, x0, x1, a, b, n, o = {}) {
  const y = o.y ?? SLAB, life = o.life ?? 1.4;
  for (let i = 0; i < n; i++) { const ti = a + (b - a) * i / Math.max(1, n - 1), k = seg(t, ti, ti + 0.08) * (1 - seg(t, ti + life, ti + life + 0.5)); if (k <= 0) continue;
    const x = lerp(x0, x1, n > 1 ? i / (n - 1) : 0), dy = i % 2 ? -3 : 0;
    fill(c, circlePts(x, y - 8 + dy, 18, 7, 0, 1, 14), '#000', 0.9 * k); stroke(c, circlePts(x, y - 8 + dy, 18, 7, 0, 1.02, 14), t, { w: 2, col: o.col || CH.chalk, seed: 571 + i, alpha: k });
    const tk = seg(t, ti, ti + 0.05) * (1 - seg(t, ti + 0.45, ti + 0.7)); if (tk > 0) text(c, 'ठक', x, y - 40, o.size || 26, { col: o.col || R, alpha: tk });
  }
}
// dust shaken out of the ceiling after a heavy step at time k
function dust(c, t, ks, x = 270) { for (const k of ks) { const d = t - k; if (d < 0 || d > 1.2) continue; for (let i = 0; i < 6; i++) { const px = x - 120 + ((i * 53 + k * 97) % 240), py = CEIL + 6 + d * d * 220 + i * 7; c.beginPath(); c.arc(px, py, 1.8, 0, TAU); c.fillStyle = `rgba(200,200,200,${0.6 * (1 - d / 1.2)})`; c.fill(); } } }
// you, lying in bed (a stick figure turned on its back). closed = asleep; red = eyes snapped open, red
function lying(c, t, o = {}) {
  const x = o.x ?? 214, y = o.y ?? G - 64;
  c.save(); c.translate(x, y); c.rotate(-Math.PI / 2); c.translate(-x, -y);
  const f = stick(c, { x, y, h: 150, t, p: o.p ?? 1, face: o.face || 'flat', alpha: o.alpha, seed: o.seed ?? 221, pose: { armL: [-0.15, 0], armR: [0.15, 0] } });
  const [hx, hy] = f.head, r = f.R;
  if (o.closed) for (const s of [-1, 1]) { c.beginPath(); c.arc(hx + s * r * 0.36, hy - r * 0.08, r * 0.18, 0, TAU); c.fillStyle = CH.board; c.fill(); line(c, [hx + s * r * 0.36 - r * 0.16, hy - r * 0.04], [hx + s * r * 0.36 + r * 0.16, hy - r * 0.04], t, { w: 1.8, seed: 581 + s }); }
  if (o.red > 0) { glow(c, hx, hy, 80, '232,87,79', 0.35 * o.red); for (const s of [-1, 1]) { c.beginPath(); c.arc(hx + s * r * 0.36, hy - r * 0.08, r * 0.24, 0, TAU); c.fillStyle = R; c.globalAlpha *= 1; c.fill(); } }
  c.restore();
  return [x - 0.885 * 150, y];   // where the head is
}
const zz = (c, x, y, t, k = 1) => { if (k <= 0) return; for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i / 3) % 1; text(c, 'z', x + ph * 30 + i * 4, y - ph * 40, 14 + i * 5, { col: CH.grey, alpha: k * Math.sin(ph * Math.PI) }); } };
// the building from outside: 7 floors, the top one lit, nothing above the roof
function building(c, t, p = 1, o = {}) {
  const x0 = 170, x1 = 370, top = 200, fl = (G - top) / 7;
  shade(c, x0, top, x1 - x0, G - top, 0.85 * p);
  box(c, x0, top, x1 - x0, G - top, t, { p, seed: 591, w: 3 }); line(c, [x0 - 10, top], [x1 + 10, top], t, { p, seed: 592, w: 3.2 });
  for (let r = 0; r < 7; r++) for (let k = 0; k < 3; k++) { const wx = x0 + 22 + k * 60, wy = top + 14 + r * fl; box(c, wx, wy, 36, fl - 30, t, { p, seed: 600 + r * 3 + k, w: 1.8 }); if (r === 0 && o.lit) fill(c, rectPts(wx + 3, wy + 3, 30, fl - 36), Y, 0.25 * p * o.lit); }
  box(c, 250, G - 50, 40, 50, t, { p, seed: 630, w: 2.2 });
  return { top, fl };
}

// ---------------------------------------------------------------- scenes
function sHook(c, t, L) {
  if (t < L.a('hook2') - 0.15) {
    sky(c, t, seg(t, -0.3, 0.3)); ground(c, t, seg(t, -0.3, 0.2));
    const b = building(c, t, seg(t, -0.2, 0.6), { lit: seg(t, 0.6, 1.2) });
    const up = seg(t, L.w('hook', 'ऊपरी', 1.5), L.w('hook', 'ऊपरी', 1.5) + 0.4);
    if (up > 0) { stroke(c, [[440, 300], [400, 240], [380, b.top + 40]], t, { col: Y, w: 2.6, seed: 641, p: up }); label(c, 'आप', 452, 320, 22, t, { k: up, col: Y, seed: 642 }); }
    return;
  }
  // inside: someone walks across the roof right above your bed
  const k = seg(t, L.a('hook2') - 0.15, L.a('hook2') + 0.4);
  sky(c, t, k); bedroom(c, t, k);
  lying(c, t, { face: 'o', p: k });
  const a = L.w('hook2', 'ऊपर', 1.5);
  footsteps(c, t, 70, 470, a, L.b('hook2') + 0.4, 7);
}
function sBuilding(c, t, L) {
  const s0 = L.a('rent') - 0.2, p = seg(t, s0, s0 + 0.8);
  sky(c, t, p); ground(c, t, p);
  const b = building(c, t, p, { lit: seg(t, L.a('top'), L.a('top') + 0.4) });
  // a key, a nice flat, far from town and quiet
  if (t < L.a('quiet')) label(c, 'किराए पर', 450, 520, 20, t, { k: seg(t, L.a('rent') + 0.4, L.a('rent') + 0.8), seed: 651 });
  const nk = seg(t, L.a('nice'), L.a('nice') + 0.3) * (1 - seg(t, L.a('quiet'), L.a('quiet') + 0.2)); if (nk > 0) stroke(c, [[430, 440], [446, 458], [478, 420]], t, { col: CH.green, w: 4, seed: 652, p: nk });
  const qk = seg(t, L.a('quiet'), L.a('quiet') + 0.4) * (1 - seg(t, L.a('top') - 0.1, L.a('top') + 0.2));
  if (qk > 0) { for (const tx of [70, 110, 470]) { stroke(c, [[tx, G], [tx, G - 40]], t, { w: 2.2, seed: 653 + tx, alpha: qk }); stroke(c, circlePts(tx, G - 58, 18, 22), t, { w: 2.2, seed: 656 + tx, alpha: qk }); } text(c, 'श्श्श… शांत', 100, 470, 18, { col: CH.grey, alpha: qk }); }
  const tk = seg(t, L.w('top', 'सबसे', 0.8), L.w('top', 'सबसे', 0.8) + 0.4);
  if (tk > 0) { stroke(c, [[452, 300], [410, 240], [380, b.top + 40]], t, { col: Y, w: 2.6, seed: 661, p: tk }); label(c, 'सबसे ऊपर', 452, 322, 20, t, { k: tk, col: Y, seed: 662 }); label(c, 'ऊपर कुछ नहीं', 270, 150, 18, t, { k: seg(t, L.b('top') - 0.3, L.b('top')), col: CH.grey, seed: 663 }); }
}
function sNight(c, t, L) {
  const s0 = L.a('fine') - 0.2, p = seg(t, s0, s0 + 0.6);
  sky(c, t, p); bedroom(c, t, p, { door: true });
  const awake = t > L.a('woke') + 0.3, dark = seg(t, L.a('onenight'), L.a('onenight') + 0.8);
  const hd = lying(c, t, { closed: !awake, face: awake ? (t > L.a('knock1') ? 'worried' : 'o') : 'flat' });
  zz(c, hd[0] + 20, hd[1] - 40, t, awake ? 0 : 1);
  const ck = t > L.a('woke') - 0.1 ? 1 : 0; clock(c, 410, 420, 15, '2:30', t, R, ck * seg(t, L.a('woke'), L.a('woke') + 0.3));
  // the steps: first night, the three heavy ones, the second night clearer, then something dragged
  footsteps(c, t, 60, 300, L.a('steps') + 0.2, L.b('steps') + 0.4, 5);
  const kn = KN.map(d => L.a('knock1') + d); footsteps(c, t, 300, 300, 0, 0, 0); kn.forEach((k, i) => footsteps(c, t, 150 + i * 90, 150 + i * 90, k, k, 1, { size: 30, life: 1.8 })); dust(c, t, kn, 230);
  footsteps(c, t, 80, 460, L.a('boots') + 0.3, L.b('boots'), 6, { size: 24 });
  const ok = seg(t, L.a('outside') + 0.3, L.a('outside') + 0.6) * (1 - seg(t, L.a('next'), L.a('next') + 0.2)); if (ok > 0) { stroke(c, circlePts(270, 250, 84, 38, 0, 1.02, 22), t, { w: 2, seed: 671, p: ok }); text(c, 'बाहर से?', 270, 252, 26, { alpha: ok }); }
  if (t > L.a('next') - 0.1 && t < L.a('askguard')) label(c, 'अगली रात', 270, 300, 22, t, { k: seg(t, L.a('next'), L.a('next') + 0.3) * (1 - seg(t, L.a('clearer'), L.a('clearer') + 0.3)), seed: 672 });
  footsteps(c, t, 470, 90, L.a('clearer') + 0.1, L.b('drag'), 9, { size: 26 });
  const dr = seg(t, L.a('drag') + 0.3, L.b('drag'));
  if (dr > 0) { const pts = []; for (let i = 0; i <= 20 * dr; i++) pts.push([lerp(490, 110, i / 20), SLAB - 4 + Math.sin(i * 1.3) * 2]); stroke(c, pts, t, { col: '#b9b4ab', w: 6, seed: 673 }); text(c, 'घर्र्र…', lerp(490, 110, dr) + 20, SLAB - 48, 26, { col: '#b9b4ab' }); }
  if (dark > 0) blackout(c, 0.25 * dark);
}
function sGuard(c, t, L) {
  const s0 = L.a('askguard') - 0.2, p = seg(t, s0, s0 + 0.6);
  glow(c, 270, 60, 420, '245,220,160', 0.12 * p); ground(c, t, p);
  for (const x of [60, 200]) box(c, x, G - 130, 22, 130, t, { p, seed: 681 + x });   // the gate
  for (let i = 1; i < 6; i++) line(c, [82 + i * 20, G - 110], [82 + i * 20, G], t, { p, seed: 690 + i, w: 1.8, alpha: 0.7 });
  box(c, 360, G - 150, 120, 150, t, { p, seed: 697 }); box(c, 380, G - 125, 50, 40, t, { p, seed: 698, w: 2 }); text(c, 'GUARD', 420, G - 30, 14, { alpha: p });
  const gf = stick(c, { x: 320, y: G, h: 160, t, p, face: t > L.a('guard1') ? 'worried' : 'flat', look: -1, cap: true, seed: 711 });
  const leave = E(t, L.a('laugh') + 0.3, L.b('laugh') + 0.3), x = leave > 0 ? lerp(230, 40, leave) : lerp(120, 230, E(t, s0 + 0.2, L.b('askguard')));
  const yf = stick(c, { x, y: G, h: 160, t, face: t > L.a('laugh') ? 'smile' : 'flat', look: leave > 0 ? -1 : 1, pose: (leave > 0 && leave < 1) || t < L.b('askguard') ? { walk: t * 8 } : {}, seed: 221 });
  if (t > L.a('askguard') + 0.6 && t < L.a('silent')) question(c, x + 20, G - 200, 30, t, 1, CH.chalk);
  if (t > L.a('silent') + 0.4 && t < L.a('said') + 0.2) for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(300 + i * 16, G - 200, 4, 0, TAU); c.fillStyle = `rgba(200,200,200,${0.35 + 0.5 * (Math.floor(t * 2) % 3 === i)})`; c.fill(); }
  // his answer: the building, you on top, and nothing above you
  const ak = seg(t, L.a('guard1'), L.a('guard1') + 0.4) * (1 - seg(t, L.a('again') - 0.4, L.a('again') - 0.2));
  if (ak > 0) { c.save(); c.globalAlpha *= ak;
    box(c, 210, 220, 110, 220, t, { seed: 721, w: 2.4 }); for (let r = 1; r < 6; r++) line(c, [210, 220 + r * 36.6], [320, 220 + r * 36.6], t, { seed: 722 + r, w: 1.4, alpha: 0.6 });
    fill(c, rectPts(212, 222, 106, 34), Y, 0.3); text(c, 'आप', 265, 240, 18, { col: Y });
    const nk = seg(t, L.w('guard1', 'कोई', 2.2), L.w('guard1', 'कोई', 2.2) + 0.3);
    stroke(c, rectPts(210, 150, 110, 64), t, { col: R, w: 2, seed: 731, alpha: 0.7 }); if (nk > 0) { stroke(c, [[220, 158], [310, 206]], t, { col: R, w: 3.4, seed: 732, p: nk }); stroke(c, [[310, 158], [220, 206]], t, { col: R, w: 3.4, seed: 733, p: seg(t, L.w('guard1', 'कोई', 2.2) + 0.15, L.w('guard1', 'कोई', 2.2) + 0.4) }); text(c, 'कोई फ्लैट नहीं', 265, 128, 18, { col: R, alpha: nk }); }
    c.restore(); rings(c, gf.head[0] - 20, gf.head[1] + 6, t, t < L.b('guard1') ? 1 : 0, CH.chalk, -1, 741); }
  if (t > L.a('laugh') && t < L.b('laugh') + 0.4) text(c, 'हा हा', x, G - 200, 20, { alpha: seg(t, L.a('laugh'), L.a('laugh') + 0.3) });
}
function sCeiling(c, t, L) {
  const s0 = L.a('again') - 0.2, p = seg(t, s0, s0 + 0.6);
  // the impossible room starts to show above the roof, in the crack's light
  const ghost = seg(t, L.a('light') + 0.5, L.b('light') + 0.5) * 0.3 + seg(t, L.a('open') + 0.3, L.b('open') + 0.6) * 0.5;
  sky(c, t, p * (1 - ghost));
  if (ghost > 0) { c.save(); c.globalAlpha *= ghost; box(c, 40, 120, 460, SLAB - 120, t, { col: Y, w: 2.2, seed: 751 }); bed(c, 60, t, 1, Y); c.restore(); }
  bedroom(c, t, p, { door: true });
  clock(c, 410, 420, 15, '2:30', t, R, seg(t, L.a('again'), L.a('again') + 0.3) * (1 - seg(t, L.a('follow'), L.a('follow') + 0.3)));
  footsteps(c, t, 470, 150, L.a('again') + 0.3, L.b('above') + 0.3, 10, { size: 24 });
  // you: out of bed, after the steps; up on the bed with your ear to the ceiling; then the chair under the crack
  const CX = 290, onChair = t > L.a('chair') + 1.0, onBed = t > L.a('ear') && t < L.a('crack') + 0.3;
  const chx = lerp(430, CX, E(t, L.a('chair') + 0.1, L.a('chair') + 0.9)); if (t > L.a('chair')) chair(c, chx, t);
  let f;
  if (t < L.a('follow') + 0.2) lying(c, t, { face: 'o' });
  else if (onBed) { f = stick(c, { x: 170, y: G - 60, h: 150, t, face: 'worried', look: 1, pose: { tilt: 1.2, armR: [2.8, 0.2] }, seed: 221 }); rings(c, 190, CEIL + 10, t, seg(t, L.a('ear') + 0.5, L.a('ear') + 0.8), CH.chalk, 0, 761); }
  else if (onChair) f = stick(c, { x: CX, y: G - 52, h: 150, t, face: t > L.a('hatch') ? 'o' : 'worried', look: 0.5, pose: { armR: [lerp(0.36, 2.9, seg(t, L.a('open'), L.a('open') + 0.4)), 0.1] }, seed: 221 });
  else { const w = E(t, L.a('follow') + 0.2, L.b('follow')), x = t < L.a('crack') ? lerp(240, 330, w) : lerp(330, CX, seg(t, L.a('crack'), L.a('chair') + 0.9)); f = stick(c, { x, y: G, h: 150, t, face: 'worried', look: t > L.a('crack') ? 0.6 : -1, pose: (w > 0 && w < 1) ? { walk: t * 8 } : { tilt: 0.6 }, seed: 221 }); }
  // the crack, its yellow light, the little door in the ceiling
  const ck = seg(t, L.w('crack', 'दरार', 1.6), L.w('crack', 'दरार', 1.6) + 0.4), lk = seg(t, L.w('light', 'पीली', 2.5) - 0.2, L.w('light', 'पीली', 2.5) + 0.4);
  if (ck > 0) stroke(c, [[CX - 26, CEIL + 1], [CX - 12, CEIL - 4], [CX - 4, CEIL + 2], [CX + 8, SLAB + 3], [CX + 22, CEIL]], t, { w: 2.4, seed: 771, p: ck });
  if (lk > 0) { glow(c, CX, CEIL + 10, 110, '245,200,76', 0.3 * lk); for (let i = -2; i <= 2; i++) stroke(c, [[CX + i * 6, CEIL + 4], [CX + i * 22, CEIL + 90]], t, { col: Y, w: 1.4, seed: 772 + i, alpha: 0.45 * lk }); }
  const hk = seg(t, L.a('hatch') + 0.1, L.a('hatch') + 0.5), op = E(t, L.a('open') + 0.4, L.b('open') + 0.5);
  if (hk > 0) {
    const h0 = CX - 32, h1 = CX + 32;
    if (op > 0) { fill(c, rectPts(h0, SLAB, h1 - h0, CEIL - SLAB), Y, 0.9 * op); fill(c, [[h0, CEIL], [h1, CEIL], [h1 + 70, G], [h0 - 70, G]], Y, 0.12 * op); glow(c, CX, CEIL, 160, '245,200,76', 0.25 * op); }
    stroke(c, rectPts(h0, SLAB - 1, h1 - h0, CEIL - SLAB + 2), t, { col: Y, w: 2.4, seed: 781, p: hk });
    const a = op * Math.PI / 2; line(c, [h0, CEIL], [h0 + Math.cos(a) * 64, CEIL + Math.sin(a) * 64], t, { w: 3, seed: 782, alpha: hk });
  }
}
// upstairs: your flat again, in yellow light; the hatch you came through in its floor
function sUpstairs(c, t, L) {
  const s0 = L.a('room') - 0.2, p = seg(t, s0, s0 + 0.7);
  glow(c, 270, 470, 380, '245,200,76', 0.12 * p);
  const hl = {
    walls: seg(t, L.a('walls'), L.a('walls') + 0.3) * (1 - seg(t, L.a('worst'), L.a('worst') + 0.3)),
    furn: seg(t, L.a('furn'), L.a('furn') + 0.3) * (1 - seg(t, L.a('worst'), L.a('worst') + 0.3)),
    pics: seg(t, L.a('pics'), L.a('pics') + 0.3) * (1 - seg(t, L.a('worst'), L.a('worst') + 0.3)),
    cup: seg(t, L.w('cup', 'कप', 2.6), L.w('cup', 'कप', 2.6) + 0.4) * (1 - seg(t, L.a('worst'), L.a('worst') + 0.3)),
  };
  bedroom(c, t, p, { hl });
  if (t > L.a('same') && t < L.a('cup')) label(c, 'आपका फ्लैट?', 270, 300, 24, t, { k: seg(t, L.a('same'), L.a('same') + 0.3), col: Y, seed: 791 });
  // the hatch in the floor (where you came up) — until it is gone
  const gone = seg(t, L.a('gone') + 0.1, L.a('gone') + 0.6), HX = 440;
  if (gone < 1) { c.save(); c.globalAlpha *= 1 - gone; fill(c, rectPts(HX - 30, G - 3, 60, 6), Y, 0.9); stroke(c, rectPts(HX - 32, G - 4, 64, 8), t, { col: Y, w: 2.4, seed: 801 }); glow(c, HX, G, 70, '245,200,76', 0.25); c.restore(); }
  if (gone > 0) question(c, HX, G - 50, 46, t, gone, R);
  if (t > L.a('camein') + 0.2 && gone < 1) stroke(c, circlePts(HX, G, 52, 22), t, { col: R, w: 2.6, seed: 802, p: seg(t, L.a('camein') + 0.2, L.a('camein') + 0.7) * (1 - gone) });
  // him, asleep in your bed -> eyes open -> sits up and speaks
  const sk = seg(t, L.a('sleeping'), L.a('sleeping') + 0.4), sat = t > L.a('sat') + 0.4, red = seg(t, L.w('eyes', 'आँखें', 1.6), L.w('eyes', 'आँखें', 1.6) + 0.15);
  let him = null;
  if (sk > 0 && !sat) { const hd = lying(c, t, { closed: red <= 0, red, p: sk, seed: 231 }); zz(c, hd[0] + 20, hd[1] - 40, t, red > 0 ? 0 : sk); }
  if (sat) { him = stick(c, { x: 150, y: G - 60, h: 150, t, face: 'smile', look: 1, pose: { sit: true }, seed: 231 }); grin(c, him, t, 1, 1); }
  if (him && t > L.a('finally') && t < L.b('iam') + 0.3 && ((t < L.b('finally') + 0.2) || t > L.a('iam'))) rings(c, him.head[0] + 28, him.head[1] + 8, t, 1, R, 1, 811);
  // labels: it's you
  label(c, 'आप?!', 110, 470, 22, t, { k: seg(t, L.a('itsyou'), L.a('itsyou') + 0.3) * (1 - seg(t, L.a('eyes'), L.a('eyes') + 0.2)), col: R, seed: 821 });
  ['face', 'clothes', 'watch'].forEach((id, i) => label(c, ['वही चेहरा', 'वही कपड़े', 'वही घड़ी'][i], 270, 210 + i * 44, 22, t, { k: seg(t, L.a(id), L.a(id) + 0.3) * (1 - seg(t, L.a('eyes'), L.a('eyes') + 0.2)), seed: 822 + i }));
  // you: climb out of the hatch, step closer, back away, ask, turn round
  const up = E(t, s0 + 0.2, s0 + 1.2), cl = E(t, L.a('closer') + 0.1, L.b('closer') + 0.3), bk = E(t, L.a('back') + 0.1, L.b('back') + 0.2);
  const x = lerp(lerp(HX, 280, cl), 350, bk);
  c.save(); c.beginPath(); c.rect(0, 0, W, G + 1); c.clip();
  const yf = stick(c, { x, y: G + (1 - up) * 160, h: 150, t, face: t > L.a('eyes') ? 'o' : t > L.a('itsyou') ? 'worried' : 'o', look: t > L.a('turn') + 0.1 ? 1 : -1, pose: (cl > 0 && cl < 1) || (bk > 0 && bk < 1) ? { walk: t * 7 } : {}, seed: 221 });
  c.restore();
  if (t > L.a('eyes')) sweat(c, yf.head[0] + yf.R * 1.2, yf.head[1] - yf.R * 0.2, 6, t, 1);
  if (t > L.a('who') && t < L.b('who') + 0.2) rings(c, yf.head[0] - 26, yf.head[1] + 6, t, 1, CH.chalk, -1, 831);
  heart(c, x, G - 105, 8, t, seg(t, L.a('back'), L.a('back') + 0.3) * (1 - seg(t, L.a('sat'), L.a('sat') + 0.3)));
  // the door slamming downstairs
  const ds = seg(t, L.w('doorshut', 'दरवाज़ा', 2.5), L.w('doorshut', 'दरवाज़ा', 2.5) + 0.1) * (1 - seg(t, L.a('turn'), L.a('turn') + 0.3)); if (ds > 0) text(c, 'धड़ाम!', 400, G + 40 > 640 ? 520 : 520, 26, { col: R, alpha: ds });
}
function sMorning(c, t, L) {
  const s0 = L.a('morning') - 0.2, p = seg(t, s0, s0 + 0.7);
  const push = E(t, L.a('thrice') - 0.2, L.b('thrice') + 0.6), z = 1 + 0.9 * push;
  c.save(); c.translate(W / 2, 400); c.scale(z, z); c.translate(-W / 2, -lerp(400, CEIL + 40, push));
  glow(c, 400, 300, 360, '245,220,160', 0.1 * p);
  // the corridor (left) | your flat (right): the ceiling over both, the front door between
  line(c, [20, SLAB], [520, SLAB], t, { p, seed: 501, w: 2.6 }); line(c, [20, CEIL], [520, CEIL], t, { p, seed: 502, w: 2.6 }); ground(c, t, p);
  line(c, [200, CEIL], [200, G - 160], t, { p, seed: 851 }); box(c, 196, G - 160, 12, 160, t, { p, seed: 852, w: 2.4 });
  table(c, 380, t, p); cup(c, 420, t, p); box(c, 430, 384, 46, 36, t, { p, seed: 853, w: 2.2 });
  const gf = stick(c, { x: 120, y: G, h: 160, t, p, face: t > L.a('whichvoice') ? 'worried' : 'flat', look: 1, cap: true, seed: 711 });
  const mf = stick(c, { x: 320, y: G - 52, h: 150, t, p, face: 'smile', look: -1, seed: 231, pose: { sit: true } }); chair(c, 320, t, p);
  grin(c, mf, t, -1, seg(t, L.a('mansmile') + 0.3, L.a('mansmile') + 0.7));
  if (t > L.a('whois') && t < L.b('whois') + 0.2) rings(c, mf.head[0] - 26, mf.head[1] + 6, t, 1, CH.chalk, -1, 861);
  if (t > L.a('guard2') && t < L.b('guard2') + 0.2) rings(c, gf.head[0] + 26, gf.head[1] + 6, t, 1, CH.chalk, 1, 864);
  if (t > L.a('whichvoice') && t < L.b('whichvoice') + 0.3) rings(c, mf.head[0] - 26, mf.head[1] + 6, t, 1, R, -1, 867);
  // three knocks from above (over his head)
  const kn = KN.map(d => L.a('knock2') + d);
  sky(c, t, 0.5 * push); kn.forEach((k, i) => footsteps(c, t, 260 + i * 60, 260 + i * 60, k, k, 1, { size: 30, life: 2.5 })); dust(c, t, kn, 320);
  c.restore();
}
const SCENES = [['hook', sHook], ['rent', sBuilding], ['fine', sNight], ['askguard', sGuard], ['again', sCeiling], ['room', sUpstairs], ['morning', sMorning]];

export default {
  ...LOOK,
  slug: 'apartment-above', title: 'सबसे ऊपरी मंज़िल पर आखिर कौन चल रहा था?',   // title = the cover text
  voices: { nar: VOICE.nar, guard: VOICE.oldman, you: VOICE.you, dbl: VOICE.dbl },
  music: { root: 41, scale: 'phrygian', prog: [0, 1, 0, 6], chord: 6, level: 0.055, bells: false, pulse: false, warmth: 480, duck: 0.55, attack: 2 },
  ambience: tl => { const S = tl.at(0), L = S.lines, T = S.start, at = k => T + L[K[k]].a; return [
    { type: 'night', from: 0, to: at('askguard'), gain: 0.4 }, { type: 'drone', from: 0, to: tl.total, gain: 0.45 }, { type: 'room', from: 0, to: tl.total, gain: 0.35 },
    { type: 'clock', from: at('fine'), to: at('askguard'), gain: 0.18 }, { type: 'city', from: at('askguard'), to: at('again'), gain: 0.25 },
    { type: 'night', from: at('again'), to: at('morning'), gain: 0.4 }, { type: 'birds', from: at('morning'), to: at('thrice'), gain: 0.25 }]; },
  cover: { shot: 'flat', at: 0.724 },   // the copy of you sitting up on your bed, grinning
  shots: [
    { id: 'flat', min: 0, lead: 0.1, tail: 1.0, gap: 0.18, oneTake: { tighten: 0.4 },
      vo: LINES,
      sfx: [
        [0.15, 'pop', { f: 1800, gain: 0.22 }],
        [s => s.lines[K.hook2].a + 0.8, 'steps', { n: 6, gap: 0.42, gain: 0.3 }],
        [s => s.lines[K.steps].a + 0.2, 'steps', { n: 5, gap: 0.45, gain: 0.3 }],
        ...KN.map(d => [s => s.lines[K.knock1].a + d, 'thud', { gain: 0.7 }]), ...KN.map(d => [s => s.lines[K.knock1].a + d, 'knock', { gain: 0.6, f: 80 }]),
        [s => s.lines[K.boots].a + 0.3, 'steps', { n: 6, gap: 0.5, gain: 0.32 }],
        [s => s.lines[K.clearer].a + 0.1, 'steps', { n: 9, gap: 0.5, gain: 0.38 }], [s => s.lines[K.drag].a + 0.3, 'creak', { dur: 2.4, gain: 0.25 }],
        [s => s.lines[K.guard1].b + 0.05, 'stinger', { gain: 0.4, root: 41 }],
        [s => s.lines[K.again].a + 0.3, 'steps', { n: 10, gap: 0.55, gain: 0.35 }],
        [s => s.lines[K.light].a + 1.0, 'riser', { dur: 1.6, gain: 0.2 }], [s => s.lines[K.chair].a + 0.2, 'creak', { dur: 0.6, gain: 0.25 }],
        [s => s.lines[K.open].a + 0.4, 'creak', { dur: 1.6, gain: 0.4 }], [s => s.lines[K.shock].a + 0.5, 'stinger', { gain: 0.45, root: 41 }],
        [s => s.lines[K.itsyou].a + 0.1, 'stinger', { gain: 0.6, root: 41 }],
        [s => s.lines[K.eyes].a + 1.2, 'hit', { gain: 0.7 }], [s => s.lines[K.eyes].a + 1.2, 'boom', { gain: 0.5 }],
        [s => s.lines[K.back].a, 'heartbeat', { n: 5, gap: 0.62, gain: 0.7 }],
        [s => s.lines[K.doorshut].a + 1.6, 'door', {}], [s => s.lines[K.doorshut].a + 1.6, 'thud', { gain: 0.6 }],
        [s => s.lines[K.gone].a + 0.3, 'stinger', { gain: 0.6, root: 41 }],
        [s => s.lines[K.morning].a, 'steps', { n: 4, gap: 0.45, gain: 0.15 }], [s => s.lines[K.morning].b, 'knock', { gain: 0.5 }],
        [s => s.lines[K.thrice].a, 'riser', { dur: 1.4, gain: 0.25 }],
        ...KN.map(d => [s => s.lines[K.knock2].a + d, 'thud', { gain: 0.8 }]), ...KN.map(d => [s => s.lines[K.knock2].a + d, 'knock', { gain: 0.8, f: 80 }]),
      ],
      draw: sequence(K, SCENES, { after: (c, t, L) => endQuestion(c, t, L) }) },
  ],
};
