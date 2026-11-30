// The Isdal Woman, part 2/5 — CARTOON version: the same narration as stories/sisdal2.mjs (the same voiced take, copied),
// drawn in the cel-shaded look of the skit remake. Shared pieces: isdaltoon.mjs.  Make it:  node make.mjs --reel=isdal2toon
import { W, H, clamp, lerp, seg, ease, E, rng, lin, rad, ell, circ, cel, S, accent, bust, WOMAN, COP, X, keys, blink, INK, wordAt,
  TAU, RED, GOLD, PAPER, sky, card, bigTitle, pop, suitcase, wigToon, note, notebookToon, stationBuilding, corkBoard, S_, sequenceToon,
  stamp, regCard, womanSpy } from '../isdaltoon.mjs';
import base, { LINES, K } from './sisdal2.mjs';
LINES.find(l => l.id === 'ask').nosub = true;   // the end card shows this line; no subtitle under it

const w = (L, id, word, fb) => wordAt(S_(L, id), word, fb);

// ---------------------------------------------------------------- local props
function glassesToon(c, x, y, s, col = '#2a2030') {
  for (const d of [-1, 1]) { cel(c, () => { c.beginPath(); c.ellipse(x + d * s * 0.62, y, s * 0.5, s * 0.4, 0, 0, TAU); }, 'rgba(170,200,230,0.55)', 'rgba(120,150,190,0.55)', [s * 0.1, 0], 3); }
  c.strokeStyle = col; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - s * 0.15, y - s * 0.08); c.quadraticCurveTo(x, y - s * 0.22, x + s * 0.15, y - s * 0.08); c.stroke();
  c.beginPath(); c.moveTo(x - s * 1.1, y - s * 0.1); c.lineTo(x - s * 1.55, y - s * 0.3); c.moveTo(x + s * 1.1, y - s * 0.1); c.lineTo(x + s * 1.55, y - s * 0.3); c.stroke();
}
function combToon(c, x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); cel(c, () => { c.beginPath(); c.roundRect(-s, -s * 0.18, s * 2, s * 0.22, 4); }, '#6b4a3a', '#4a3226', [0, 3], 2); c.strokeStyle = INK; c.lineWidth = 2.2; for (let i = 0; i <= 12; i++) { c.beginPath(); c.moveTo(-s + 6 + i * (s * 2 - 12) / 12, s * 0.04); c.lineTo(-s + 6 + i * (s * 2 - 12) / 12, s * 0.42); c.stroke(); } c.restore(); }
// a garment hanging with a little tag; cut = scissors snipping the tag off (0..1)
function garment(c, x, y, col, cut, t) {
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 18, y - 60); c.quadraticCurveTo(x, y - 80, x + 18, y - 60); c.stroke();
  cel(c, () => { c.beginPath(); c.moveTo(x - 50, y - 50); c.lineTo(x - 18, y - 62); c.quadraticCurveTo(x, y - 48, x + 18, y - 62); c.lineTo(x + 50, y - 50); c.lineTo(x + 64, y - 6); c.lineTo(x + 40, y); c.lineTo(x + 38, y + 90); c.lineTo(x - 38, y + 90); c.lineTo(x - 40, y); c.lineTo(x - 64, y - 6); c.closePath(); }, col, S(col, 0.35), [10, 0], 2.6);
  const fall = clamp((cut - 0.6) / 0.4), ty = y - 40 + fall * fall * 160, tx = x + 8 + fall * 20, rot = fall * 1.2;
  c.save(); c.translate(tx, ty); c.rotate(rot); c.globalAlpha *= 1 - clamp((cut - 0.9) * 10) * 0.2;
  cel(c, () => { c.beginPath(); c.rect(-16, -10, 32, 22); }, '#f3f0ea', '#d4cfc4', [0, 3], 1.8); c.font = '800 8px "Segoe UI"'; c.fillStyle = '#555'; c.textAlign = 'center'; c.fillText('MADE IN', 0, -1); c.fillText('?????', 0, 8); c.restore();
  if (cut > 0.05 && cut < 0.95) { // the scissors, snipping
    const sx = x + 30, sy = y - 44, o = Math.abs(Math.sin(t * 22)) * 0.35;
    c.save(); c.translate(sx, sy); c.rotate(-0.5);
    for (const d of [-1, 1]) { c.save(); c.rotate(d * o); c.strokeStyle = '#b8c0cc'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(34, 0); c.stroke(); c.beginPath(); c.arc(-12, d * 6, 8, 0, TAU); c.strokeStyle = RED; c.lineWidth = 4; c.stroke(); c.restore(); }
    c.restore();
  }
}
// a fingerprint (concentric whorls); col = ink
function print(c, x, y, s, k = 1, col = '#2a3a6a') { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 1.5); c.strokeStyle = col; c.lineWidth = 2.2; for (let i = 1; i <= 7; i++) { c.beginPath(); c.ellipse(x, y + i * s * 0.02, s * 0.13 * i, s * 0.17 * i, 0, Math.PI * 1.08, Math.PI * 2.92); c.stroke(); } c.restore(); }
function room(c, warm = 0.22) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2b2622'], [1, '#14110f']]); c.fillRect(0, 0, W, H);
  c.fillStyle = rad(c, 270, 300, 10, 460, [[0, `rgba(255,220,160,${warm})`], [1, 'rgba(255,220,160,0)']]); c.fillRect(0, 0, W, H);
  // the lamp over the table
  cel(c, () => { c.beginPath(); c.moveTo(230, 40); c.lineTo(310, 40); c.lineTo(336, 84); c.lineTo(204, 84); c.closePath(); }, '#3a3530', '#262220', [0, 5], 2.2);
}
const table = c => cel(c, () => { c.beginPath(); c.rect(-10, 560, W + 20, 420); }, '#5a4030', '#3e2c20', [0, -10], 2.6);

// ---------------------------------------------------------------- scenes
function sRecap(c, t, L) {
  sky(c, '#2a3550', '#c78a5a', 0, 600); c.fillStyle = 'rgba(255,190,120,0.15)'; c.fillRect(0, 0, W, H);
  const z = 1 + 0.05 * seg(t, 0, L.a('contents'));
  c.save(); c.translate(270, 640); c.scale(z, z); c.translate(-270, -640);
  stationBuilding(c, 270, 640, t);
  c.fillStyle = lin(c, 0, 640, 0, H, [[0, '#4a4a4e'], [1, '#26262a']]); c.fillRect(-40, 640, W + 80, H);
  const sk = pop(t, w(L, 'recap', 'सूटकेस', 3.5) - 0.2, 0.4);
  if (sk > 0) { c.save(); c.globalAlpha *= sk; suitcase(c, 190, 700, 120, 82); suitcase(c, 340, 704, 132, 90, 0, '#6e4a30'); c.restore(); }
  c.restore();
  bigTitle(c, 'पिछले भाग में…', 270, 120, 30, pop(t, 0.1, 0.4) * (1 - seg(t, L.a('believed'), L.a('believed') + 0.3)), '#e9e1cf');
  // believed to be hers: her face in a dark circle above, a dotted line down to the cases
  const bk = pop(t, L.a('believed') + 0.2, 0.5) * (1 - seg(t, L.a('notordinary') + 0.2, L.a('notordinary') + 0.5));
  if (bk > 0) {
    c.save(); c.globalAlpha *= bk;
    c.beginPath(); c.arc(400, 170, 92, 0, TAU); c.fillStyle = '#120d14'; c.fill(); c.lineWidth = 4; c.strokeStyle = GOLD; c.stroke();
    c.save(); c.beginPath(); c.arc(400, 170, 90, 0, TAU); c.clip(); bust(c, WOMAN, { x: 400, y: 190, s: 150, t, yaw: -0.25, face: X('neutral', { lookX: -0.5, lookY: 0.4 }), blink: 0, shades: 1 }); c.restore();
    c.setLineDash([8, 10]); c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.moveTo(380, 262); c.quadraticCurveTo(330, 380, 300, 600); c.stroke(); c.setLineDash([]);
    c.restore(); card(c, 400, 300, 'इसडालेन वाली औरत?', bk, { size: 18, rot: 0.04 });
  }
  const nk = pop(t, L.a('notordinary') + 0.3, 0.4);
  if (nk > 0) { c.fillStyle = rad(c, 265, 660, 10, 200, [[0, `rgba(255,220,120,${0.4 * nk})`], [1, 'rgba(255,220,120,0)']]); c.fillRect(60, 460, 420, 400); bigTitle(c, 'बिल्कुल आम नहीं', 270, 360, 40, nk, RED); }
}
function sContents(c, t, L) {
  room(c); table(c);
  const op = E(t, L.a('contents') - 0.2, L.a('contents') + 0.6);
  suitcase(c, 150, 640, 190, 110, op); suitcase(c, 390, 646, 200, 116, op, '#6e4a30');
  const it = (word, fb) => pop(t, w(L, 'contents', word, fb) - 0.1, 0.35);
  const ck = it('कपड़े', 0.4), mk = it('मेकअप', 1.2), gk = it('चश्मे', 2.2), cb = it('कंघियाँ', 2.8), mo = it('करेंसी', 3.6), wg = it('विग', 4.6);
  const rise = k => (1 - ease.back(clamp(k))) * 60;
  if (ck > 0) { c.save(); c.globalAlpha *= clamp(ck * 2); c.translate(0, rise(ck)); cel(c, () => { c.beginPath(); c.moveTo(60, 440); c.lineTo(100, 416); c.lineTo(130, 430); c.lineTo(160, 416); c.lineTo(200, 440); c.lineTo(186, 510); c.lineTo(74, 510); c.closePath(); }, '#7a3b4a', '#5a2a36', [8, 0], 2.4); c.restore(); card(c, 130, 545, 'कपड़े', ck, { size: 17 }); }
  if (mk > 0) { c.save(); c.globalAlpha *= clamp(mk * 2); c.translate(0, rise(mk)); cel(c, () => { c.beginPath(); c.roundRect(236, 440, 22, 50, 4); }, '#d8c690', '#b0a070', [3, 0], 2); cel(c, () => { c.beginPath(); c.moveTo(239, 440); c.lineTo(239, 416); c.lineTo(255, 424); c.lineTo(255, 440); c.closePath(); }, RED, '#a8302a', [2, 0], 2); cel(c, () => circ(c, 290, 476, 18), '#e9b9a0', '#c99a80', [3, 0], 2); c.restore(); card(c, 268, 530, 'मेकअप', mk, { size: 17 }); }
  if (gk > 0) { c.save(); c.globalAlpha *= clamp(gk * 2); c.translate(0, rise(gk)); glassesToon(c, 400, 450, 28); c.restore(); card(c, 400, 500, 'चश्मे', gk, { size: 17 }); }
  if (cb > 0) { c.save(); c.globalAlpha *= clamp(cb * 2); c.translate(0, rise(cb)); combToon(c, 120, 340, 44, -0.15); c.restore(); card(c, 120, 380, 'कंघियाँ', cb, { size: 17 }); }
  if (mo > 0) { c.save(); c.globalAlpha *= clamp(mo * 2); c.translate(0, rise(mo)); note(c, 300, 300, 'DM', '#8fc08a', -0.1); note(c, 400, 330, '£', '#a8b8e0', 0.12); note(c, 330, 360, 'F', '#e0b0c0', 0.05); note(c, 450, 270, 'kr', '#e0d08a', -0.15); note(c, 250, 250, 'L', '#c8b0e0', 0.1); c.restore(); }
  if (wg > 0) { c.save(); c.globalAlpha *= clamp(wg * 2); c.translate(0, rise(wg)); wigToon(c, 110, 210, 42); wigToon(c, 205, 175, 36, '#c9a46a'); wigToon(c, 455, 175, 38, '#8a4a2a'); c.restore(); card(c, 160, 270, 'कई विग', wg, { size: 17 }); }
  const mk2 = pop(t, L.a('moneyeu') + 0.1, 0.35) * (1 - seg(t, L.a('personal'), L.a('personal') + 0.3));
  if (mk2 > 0) bigTitle(c, 'यूरोप के कई देशों के पैसे', 270, 110, 28, mk2, GOLD);
  bigTitle(c, 'उसका निजी सामान', 270, 110, 30, pop(t, L.a('personal') + 0.1, 0.35), '#e9e1cf');
}
function sLabels(c, t, L) {
  // a rail of her clothes; the tags are snipped off one by one; the investigator frowns
  sky(c, '#3a3440', '#1a161c');
  c.fillStyle = rad(c, 330, 260, 10, 400, [[0, 'rgba(255,220,170,0.2)'], [1, 'rgba(255,220,170,0)']]); c.fillRect(0, 0, W, H);
  cel(c, () => { c.beginPath(); c.rect(150, 118, 380, 10); }, '#9a9aa4', '#6a6a74', [0, 4], 2.2);
  const a0 = L.a('strangest'), many = L.a('many');
  const cuts = [w(L, 'strangest', 'हटा', 4.5) - 0.4, L.a('notone') + 0.2, many - 0.1, many + 0.5];
  [['#4a6a8a', 210], ['#8a4a5a', 300], ['#6a7a4a', 390], ['#7a5a8a', 480]].forEach(([col, x], i) => garment(c, x, 200, col, seg(t, cuts[i], cuts[i] + 0.7), t));
  const f = keys([[a0, X('hmm', { lookX: 0.7, lookY: -0.3 })], [L.a('notone'), X('confused', { lookX: 0.7, lookY: -0.3 }), 0.25], [many + 0.4, X('frustrated', { lookX: 0.5 }), 0.25]], t);
  bust(c, COP, { x: 140, y: 520, s: 250, t, yaw: 0.4, tilt: 0.03, face: f, blink: blink(t, 4) });
  card(c, 380, 450, 'सिर्फ़ एक लेबल नहीं', pop(t, L.a('notone') + 0.1, 0.3) * (1 - seg(t, many, many + 0.2)), { size: 20, rot: 0.05 });
  stamp(c, 380, 470, 'जानबूझकर', seg(t, w(L, 'many', 'जानबूझकर', 2.5) - 0.05, w(L, 'many', 'जानबूझकर', 2.5) + 0.3), { size: 34 });
}
function sPrints(c, t, L) {
  room(c, 0.28); table(c);
  // the glasses on the table, dusted; a print lifted; it matches hers
  const z = 1 + 0.1 * E(t, L.a('then'), L.a('hers'));
  c.save(); c.translate(270, 560); c.scale(z, z); c.translate(-270, -560);
  glassesToon(c, 270, 540, 54);
  const dust = seg(t, L.a('prints') + 0.3, L.a('prints') + 1.2);
  if (dust > 0) { const r = rng(9); for (let i = 0; i < 70 * dust; i++) { c.fillStyle = 'rgba(220,220,210,0.55)'; c.fillRect(200 + r() * 140, 500 + r() * 80, 2, 2); } print(c, 236, 540, 30, dust, '#e9e3d6'); }
  c.restore();
  bigTitle(c, 'एक और अहम खोज', 270, 110, 32, pop(t, L.a('then'), 0.3) * (1 - seg(t, L.a('prints'), L.a('prints') + 0.3)), GOLD);
  // the two prints side by side: from the glasses / from her
  const mk = pop(t, w(L, 'prints', 'उंगलियों', 3) - 0.1, 0.4);
  if (mk > 0) {
    for (const [x, lbl] of [[150, 'चश्मे से'], [390, 'उसी औरत के']]) { c.save(); c.globalAlpha *= clamp(mk * 2); cel(c, () => { c.beginPath(); c.roundRect(x - 90, 150, 180, 220, 12); }, PAPER, '#d6c8a8', [0, 6], 2.6); print(c, x, 250, 70, 1); c.font = '800 20px "Nirmala UI"'; c.fillStyle = '#3a2e24'; c.textAlign = 'center'; c.fillText(lbl, x, 350); c.restore(); }
    const eq = pop(t, L.a('hers'), 0.3); if (eq > 0) { c.save(); c.globalAlpha *= eq; c.font = '900 60px "Segoe UI"'; c.fillStyle = '#7ad07a'; c.strokeStyle = INK; c.lineWidth = 5; c.textAlign = 'center'; c.strokeText('=', 270, 280); c.fillText('=', 270, 280); c.restore(); }
  }
  stamp(c, 270, 440, 'सूटकेस उसी के थे', pop(t, L.a('hers') + 0.2, 0.3) * (1 - seg(t, L.a('stillno'), L.a('stillno') + 0.3)), { size: 30, col: '#3a9a4a', rot: -0.1 });
  // …and still no name: the investigator, at a loss, with a card that says "?"
  const sn = pop(t, L.a('stillno'), 0.4);
  if (sn > 0) {
    c.fillStyle = `rgba(10,8,8,${0.6 * sn})`; c.fillRect(0, 0, W, H);
    c.save(); c.globalAlpha *= sn;
    bust(c, COP, { x: 180, y: 460, s: 280, t, yaw: 0.25, face: keys([[L.a('stillno'), X('confused', { lookX: 0.6 })], [L.a('stillno') + 1.2, X('frustrated', { lookX: 0.3 }), 0.3]], t), blink: blink(t, 4) });
    c.restore();
    regCard(c, 400, 230, 'नाम: ?', sn, { t, rot: 0.06, fields: ['जन्म: ?', 'देश: ?'], s: 0.85 });
  }
}
function sNotebook(c, t, L) {
  room(c, 0.24);
  const dec = pop(t, L.a('decoded'), 0.4), rec = pop(t, L.a('record'), 0.4);
  if (rec > 0.99) { corkBoard(c, t, 1, 'bergen'); bigTitle(c, 'उसकी आवाजाही का रिकॉर्ड', 270, 80, 30, 1, '#fff'); return; }
  c.save(); c.translate(270, 260); c.rotate(-0.03); const s = 1 + 0.05 * seg(t, L.a('nb'), L.a('record'));
  c.scale(s, s);
  notebookToon(c, -200, -160, 400, 300, ['O 22 P', '28 L', 'N 4 R', '9 O · 12 Y', 'M 1 B'], seg(t, L.a('combos'), L.b('combos')) * 5);
  c.restore();
  // decoded: each row gets its meaning (date • city)
  if (dec > 0) [['22 अक्टूबर • पेरिस', 0], ['तारीख़ • शहर', 1], ['तारीख़ • शहर', 2]].forEach(([s2, i]) => card(c, 380, 150 + i * 58, s2, clamp(dec * 3 - i), { size: 16, rot: 0.03, bg: '#fff6d8' }));
  const f = keys([[L.a('nb'), X('listen', { lookX: -0.5, lookY: -0.25 })], [L.a('looked'), X('hmm', { lookX: -0.6, lookY: -0.25 }), 0.25], [L.a('decoded') + 0.3, X('stunned', { lookX: -0.6, lookY: -0.3 }), 0.25]], t);
  bust(c, COP, { x: 400, y: 600, s: 230, t, yaw: -0.35, tilt: 0.04, face: f, blink: blink(t, 4) });
  card(c, 130, 480, 'सीक्रेट कोड?', pop(t, L.a('looked'), 0.3) * (1 - dec), { size: 22, rot: -0.06, col: RED });
  card(c, 130, 560, 'गुप्त जानकारी?', pop(t, L.a('considered') + 0.3, 0.3) * (1 - dec), { size: 20, rot: 0.04 });
  if (rec > 0) { c.fillStyle = `rgba(0,0,0,${rec})`; c.fillRect(0, 0, W, H); }
}
function sParadox(c, t, L) {
  sky(c, '#1a0f16', '#05040a');
  c.fillStyle = rad(c, 270, 380, 20, 360, [[0, 'rgba(160,50,60,0.3)'], [1, 'rgba(160,50,60,0)']]); c.fillRect(0, 0, W, H);
  const f = keys([[L.a('think'), X('neutral', { lookX: 0, lidL: 0.85, lidR: 0.85 })], [L.a('p3'), X('wise', { lookX: -0.4, smirk: 0.3 }), 0.4], [L.a('self'), X('neutral', { lookX: -0.7, lookY: 0.2 }), 0.4], [L.a('else'), X('neutral', { lookX: 0.7, lookY: 0.2 }), 0.3]], t);
  bust(c, WOMAN, { x: 270, y: 470, s: 300, t, yaw: 0.05 * Math.sin(t * 0.6), tilt: 0.02, face: f, blink: blink(t, 6), shades: 1 - seg(t, L.a('p3'), L.a('p3') + 0.5) });
  bigTitle(c, 'अब ज़रा सोचिए…', 270, 100, 32, pop(t, L.a('think'), 0.3) * (1 - seg(t, L.a('p1'), L.a('p1') + 0.3)), '#e9e1cf');
  card(c, 130, 150, 'लेबल हटाए', pop(t, L.a('p1'), 0.3) * (1 - seg(t, L.a('whyrec'), L.a('whyrec') + 0.3)), { size: 20, rot: -0.06, x: 0 });
  card(c, 410, 150, 'अलग-अलग नाम', pop(t, L.a('p2'), 0.3) * (1 - seg(t, L.a('whyrec'), L.a('whyrec') + 0.3)), { size: 20, rot: 0.05 });
  card(c, 270, 220, 'फिर भी लिखा रिकॉर्ड!', pop(t, L.a('p3') + 0.2, 0.3) * (1 - seg(t, L.a('whyrec'), L.a('whyrec') + 0.3)), { size: 22, rot: -0.02, col: RED });
  const q = pop(t, L.a('whyrec') + 0.3, 0.4) * (1 - seg(t, L.a('self'), L.a('self') + 0.3)); if (q > 0) bigTitle(c, 'क्यों?', 270, 150, 70, q, GOLD);
  card(c, 130, 245, 'अपने लिए?', pop(t, L.a('self'), 0.3), { size: 22, rot: -0.05 });
  card(c, 400, 245, 'किसी और के लिए?', pop(t, L.a('else'), 0.3), { size: 22, rot: 0.05, col: RED });
}
function sCards(c, t, L) {
  room(c, 0.2); table(c);
  // the registration cards from different cities, laid out on the table one after another
  const lay = seg(t, L.a('cards') + 0.2, L.b('cards')), cl = seg(t, L.a('one') + 0.2, L.b('one'));
  const looks = [['#2a1b17', 1], ['#c9a46a', 0], ['#8a4a2a', 1], ['#1a1a1a', 0], ['#d8c090', 1], ['#5a3a2a', 0], ['#a06040', 1], ['#3a2a3a', 0]];
  const cities = ['PARIS', 'BRUXELLES', 'BASEL', 'OSLO', 'STAVANGER', 'TRONDHEIM', 'HAMBURG', 'BERGEN'];
  looks.forEach(([wig, sh], i) => {
    const k = clamp(lay * 8 - i); if (k <= 0) return;
    const col = i % 2, row = Math.floor(i / 2), x0 = 140 + col * 260, y0 = 170 + row * 140;
    const x = lerp(x0, 270, ease.inOut(cl)), y = lerp(y0, 380, ease.inOut(cl));
    regCard(c, x, y, cl > 0.5 ? '?????' : `नाम #${i + 1}`, k * (1 - seg(cl, 0.7, 1)), { t, wig: i ? wig : null, shades: sh, rot: (i % 3 - 1) * 0.05, s: 0.82, head: `HOTEL • ${cities[i]}`, fields: [`नाम ${i + 1}`, 'जन्म: ?'], expr: i % 2 ? 'wise' : 'neutral' });
  });
  // the notebook pushed aside: not the biggest find
  const nm = pop(t, L.a('notmost'), 0.3) * (1 - seg(t, L.a('cards') + 0.2, L.a('cards') + 0.6));
  if (nm > 0) { c.save(); c.globalAlpha *= nm; c.translate(270, 400); c.rotate(-0.12); notebookToon(c, -110, -80, 220, 160, ['O 22 P', '28 L'], 2); c.restore(); bigTitle(c, 'सबसे बड़ी खोज नहीं…', 270, 150, 32, nm, GOLD); }
  const unb = pop(t, L.a('unbel') + 0.2, 0.3) * (1 - seg(t, L.a('eight'), L.a('eight') + 0.3));
  if (unb > 0) { c.save(); c.globalAlpha *= unb; bust(c, COP, { x: 270, y: 560, s: 260, t, yaw: 0, face: X('stunned', { lookY: -0.4 }), blink: 0 }); c.restore(); }
  bigTitle(c, 'एक ही औरत, अलग-अलग नाम', 270, 80, 28, pop(t, L.a('same'), 0.3) * (1 - seg(t, L.a('eight'), L.a('eight') + 0.2)), GOLD);
  bigTitle(c, 'कम से कम 8 पहचानें', 270, 80, 36, pop(t, L.a('eight'), 0.3), RED);
  card(c, 150, 690, 'अलग नाम', pop(t, L.a('dn'), 0.25) * (1 - cl), { size: 20, rot: -0.04 });
  card(c, 390, 690, 'अलग जानकारी', pop(t, L.a('dd'), 0.25) * (1 - cl), { size: 20, rot: 0.04 });
  // …all of them one woman nobody knows
  const ok = seg(cl, 0.6, 1);
  if (ok > 0) { c.save(); c.globalAlpha *= ok; c.beginPath(); c.arc(270, 380, 150, 0, TAU); c.fillStyle = '#120d14'; c.fill(); c.lineWidth = 5; c.strokeStyle = GOLD; c.stroke(); c.beginPath(); c.arc(270, 380, 146, 0, TAU); c.clip(); bust(c, WOMAN, { x: 270, y: 420, s: 240, t, face: X('neutral', { lookX: 0.2 }), blink: blink(t, 6), shades: 1 }); c.restore(); bigTitle(c, '?', 410, 250, 70, ok, GOLD); }
}
function sNext(c, t, L) {
  sky(c, '#0d1018', '#04050a');
  // a rainy night street: she walks away under a street lamp, looks back once
  c.fillStyle = rad(c, 400, 160, 10, 380, [[0, 'rgba(255,210,140,0.3)'], [1, 'rgba(255,210,140,0)']]); c.fillRect(0, 0, W, H);
  cel(c, () => { c.beginPath(); c.rect(404, 160, 10, 620); }, '#2a2a30', '#1a1a20', [3, 0], 2); cel(c, () => { c.beginPath(); c.moveTo(380, 150); c.lineTo(440, 150); c.lineTo(430, 172); c.lineTo(390, 172); c.closePath(); }, '#3a3a42', '#2a2a30', [0, 3], 2);
  const r = rng(3); c.strokeStyle = 'rgba(180,200,230,0.25)'; c.lineWidth = 1.4; for (let i = 0; i < 70; i++) { const x = (r() * W + t * 40) % W, y = (r() * H + t * 600 + i * 37) % H; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 4, y + 18); c.stroke(); }
  const look = keys([[L.a('next'), { yaw: -0.5, tilt: 0 }], [L.a('hiding'), { yaw: 0.35, tilt: 0.04 }, 0.6]], t);
  womanSpy(c, { x: 230, y: 440, s: 290, t, yaw: look.yaw, tilt: look.tilt, face: X('neutral', { lookX: look.yaw > 0 ? 0.6 : -0.4, lidL: 0.85, lidR: 0.85 }), blink: blink(t, 6) });
  card(c, 400, 660, 'भाग 3: उसके नाम', pop(t, L.a('next') + 0.4, 0.3) * (1 - seg(t, L.a('hiding'), L.a('hiding') + 0.3)), { size: 20, rot: 0.05 });
  bigTitle(c, 'वो किससे छुप रही थी?', 270, 110, 36, pop(t, w(L, 'hiding', 'किससे', 3) - 0.1, 0.4), RED);
}
const SCENES = [['recap', sRecap], ['contents', sContents], ['strangest', sLabels], ['then', sPrints], ['nb', sNotebook], ['think', sParadox], ['notmost', sCards], ['next', sNext]];

export default {
  ...base,
  slug: 'isdal-woman-2-cartoon',
  // the cartoon look: no chalk board, the default pop-up subtitles, a gentle grade
  subStyle: undefined, subY: 770, bg: '#0b0d12', vignette: 0.55, grain: 0.04, grade: { col: '#2a3550', amt: 0.08, mode: 'soft-light' },
  cover: { shot: 'isdal', at: 0.82 },
  shots: [{ ...base.shots[0], draw: sequenceToon(K, SCENES, 2, 3) }],
};
