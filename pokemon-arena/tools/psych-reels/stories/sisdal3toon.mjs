// The Isdal Woman, part 3/5 — CARTOON version: the same narration as stories/sisdal3.mjs (the same voiced take, copied),
// drawn in the cel-shaded look of the skit remake. Shared pieces: isdaltoon.mjs.  Make it:  node make.mjs --reel=isdal3toon
import { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, ell, circ, title, person, walk, cel, S, accent,
  bust, WOMAN, FATHER, X, keys, blink, headPt, INK, wordAt, TAU, RED, GOLD, PAPER, sky, fillPath, mountain, mist,
  card, bigTitle, pop, note, corkBoard, S_, sequenceToon, stamp, calendarCard, regCard, hotelFacade, taxiToon, timelineBar } from '../isdaltoon.mjs';
import base, { LINES, K } from './sisdal3.mjs';
LINES.find(l => l.id === 'ask').nosub = true;   // the end card shows this line; no subtitle under it

// her looks: the same woman, different wigs (and sometimes dark glasses)
const WIGS = ['#2a1b17', '#c9a46a', '#7a3a22', '#1c1c22', '#a8642e', '#3a2418'];
const her = hair => ({ ...WOMAN, hair, hairHi: mix(hair, '#ffffff', 0.25) });
// the hotel clerk (a man in a dark uniform jacket)
const CLERK = { ...FATHER, hair: '#2a2420', hairHi: '#5a4a40', stache: 'thin', shirt: '#2f3d5c', tee: '#ece6da', bags: 0.2, hairStyle: 'side' };
// the six names as they were written on the hotel cards
const NAMES = [['n1', 'Genevieve Lancier'], ['n2', 'Claudia Tielt'], ['n3', 'Claudia Nielsen'], ['n4', 'Alexia Zarna-Merchez'], ['n5', 'Vera Jarle'], ['n6', 'Elisabeth Leenhouwfr']];

// ---------------------------------------------------------------- sets
function street(c, t) {
  sky(c, '#2b2f55', '#d98a5a', 0, 620);
  c.fillStyle = 'rgba(255,190,120,0.12)'; c.fillRect(0, 0, W, H);
  // far rooftops
  const r = rng(31); let x = -10; while (x < W) { const w = 50 + r() * 60, h = 150 + r() * 180; fillPath(c, [[x, 620], [x, 620 - h], [x + w, 620 - h], [x + w, 620]], '#3a3650', 0); for (let i = 0; i < 6; i++) if (r() > 0.5) { c.fillStyle = 'rgba(255,210,140,0.5)'; c.fillRect(x + 8 + (i % 2) * 22, 620 - h + 14 + Math.floor(i / 2) * 34, 12, 16); } x += w + 4; }
  c.fillStyle = lin(c, 0, 620, 0, H, [[0, '#4a4650'], [1, '#26242a']]); c.fillRect(0, 620, W, H);
  c.strokeStyle = 'rgba(255,255,255,0.15)'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(i * 80 - 20, 700); c.lineTo(i * 80 + 30, 700); c.stroke(); }
}
// a small hotel front (scaled facade) with a sign
function smallHotel(c, x, y, s, name, t, lit = 0) { c.save(); c.translate(x, y); c.scale(s, s); hotelFacade(c, 0, 0, t, { name, lit, label: false }); c.restore(); }
function lobby(c, t, warm = 1) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#5a3a32'], [1, '#2a1a16']]); c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(255,220,170,0.08)'; c.lineWidth = 10; for (let x = 0; x < W; x += 36) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 520); c.stroke(); }   // striped wallpaper
  cel(c, () => { c.beginPath(); c.rect(-10, 500, W + 20, 30); }, '#7a5236', '#5a3a24', [0, -6], 2.2);
  // the key rack behind the desk
  cel(c, () => { c.beginPath(); c.roundRect(300, 150, 200, 200, 8); }, '#6a4428', '#4a2e18', [8, 0], 2.4);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { const kx = 325 + k * 46, ky = 180 + r * 44; circ(c, kx, ky, 4); c.fillStyle = GOLD; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.5; c.stroke(); c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.moveTo(kx, ky + 4); c.lineTo(kx, ky + 22); c.stroke(); }
  c.fillStyle = rad(c, 160, 120, 10, 300, [[0, `rgba(255,214,150,${0.35 * warm})`], [1, 'rgba(255,214,150,0)']]); c.fillRect(0, 0, W, H);   // a lamp
  cel(c, () => { c.beginPath(); c.moveTo(150, 60); c.lineTo(170, 60); c.lineTo(190, 100); c.lineTo(130, 100); c.closePath(); }, '#e8c890', '#c8a870', [0, 4], 2);
}
function desk(c, t) {
  cel(c, () => { c.beginPath(); c.rect(-10, 560, W + 20, 60); }, '#8a5a34', '#6a4224', [0, -10], 2.6);
  cel(c, () => { c.beginPath(); c.rect(-10, 620, W + 20, 400); }, '#6e4528', '#4e3018', [0, -8], 2.6);
  for (let x = 30; x < W; x += 120) cel(c, () => { c.beginPath(); c.rect(x, 650, 90, 260); }, '#7a4e2e', '#5a361e', [6, 0], 2);
  // the bell
  cel(c, () => { c.beginPath(); c.arc(90, 556, 20, Math.PI, 0); c.closePath(); }, '#e0b84a', '#b8902a', [4, 0], 2.2); circ(c, 90, 534, 4); c.fillStyle = INK; c.fill();
}
// a speech bubble card (from the clerk, pointing right)
function bubble(c, x, y, txt, k, o = {}) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 2);
  c.font = `800 ${o.size || 20}px "Nirmala UI", sans-serif`; const w = c.measureText(txt).width + 30, h = (o.size || 20) * 1.8;
  const path = () => { c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 14); c.moveTo(w / 2 - 30, h / 2 - 2); c.lineTo(w / 2 + (o.tail ?? 14), h / 2 + 18); c.lineTo(w / 2 - 12, h / 2 - 2); };
  path(); c.fillStyle = '#fffaf0'; c.fill(); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
  c.fillStyle = o.col || '#2a2030'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 2); c.restore();
}

// ---------------------------------------------------------------- scenes
function sHook(c, t, L) {
  const map = t > L.a('again') - 0.15;
  if (!map) {
    street(c, t);
    smallHotel(c, 105, 630, 0.42, 'HOTEL PARIS', t, 0.6); smallHotel(c, 440, 630, 0.42, 'HOTEL OSLO', t, 0.6);
    // she walks from one hotel to the other; halfway, her wig and her name change
    const w = E(t, L.a('hook') + 0.6, L.b('become') + 0.1), x = lerp(110, 430, w), sw = seg(w, 0.45, 0.55), moving = w > 0.01 && w < 0.99;
    const hair = sw < 0.5 ? WIGS[0] : WIGS[1];
    person(c, { x, y: 712, h: 190, t, flip: 1, style: { skin: WOMAN.skin, hair, top: '#d8c8b0', jacket: '#6e2b33', pants: '#2a2030', shoes: '#2a2026', hairStyle: 'long' }, pose: moving ? walk(t * 8, 0.8) : {}, face: { expr: 'confident', look: [1, 0] } });
    if (sw > 0 && sw < 1) { accent(c, 'sparkle', x, 540, 26, t, { col: GOLD, k: Math.sin(sw * Math.PI) }); accent(c, 'pop', x, 560, 40, t, { col: '#fff', k: Math.sin(sw * Math.PI) }); }
    card(c, x, 470, w < 0.5 ? 'नाम: Genevieve' : 'नाम: Claudia', pop(t, L.a('hook') + 0.3), { size: 20, rot: Math.sin(t * 2) * 0.03, bg: w < 0.5 ? PAPER : '#f3e2c0' });
    bigTitle(c, 'चेक-इन', 105, 180, 30, pop(t, wordAt(S_(L, 'hook'), 'चेक-इन', 2) - 0.1) * (1 - seg(t, L.a('become'), L.a('become') + 0.3)), GOLD);
    bigTitle(c, 'नया इंसान', 430, 180, 30, pop(t, wordAt(S_(L, 'become'), 'अलग', 2.4) - 0.1), GOLD);
    return;
  }
  // again and again, across Europe — a pattern
  const rp = seg(t, L.a('again'), L.b('again') + 0.4);
  corkBoard(c, t, rp, rp > 0.98 ? 'bergen' : null);
  const r = rng(5); for (let i = 0; i < 6; i++) { const k = clamp(rp * 7 - i); if (k <= 0) continue; const ids = ['rome', 'basel', 'paris', 'brus', 'hamb', 'oslo']; const [px, py] = [[330, 640], [255, 545], [150, 500], [205, 440], [300, 360], [330, 230]][i]; c.save(); c.translate(px + 40, py - 30); c.rotate((r() - 0.5) * 0.3); c.scale(0.32, 0.32); regCard(c, 0, 0, NAMES[i][1], k, { wig: i % 2 ? WIGS[i] : null, shades: i % 3 === 1, t }); c.restore(); }
  bigTitle(c, 'बार-बार…', 270, 70, 34, pop(t, L.a('again') + 0.2), '#fff');
  stamp(c, 270, 690 - 40, 'पैटर्न', pop(t, wordAt(S_(L, 'pattern'), 'पैटर्न', 3.4) - 0.1, 0.25), { size: 40 });
}
function sNames(c, t, L) {
  lobby(c, t); desk(c, t);
  // the records: a stack of cards, a big 8
  const ek = pop(t, wordAt(S_(L, 'eight'), 'आठ', 2.4) - 0.1, 0.4) * (1 - seg(t, L.a('some'), L.a('some') + 0.3));
  if (t < L.a('some') + 0.3) { for (let i = 0; i < 5; i++) regCard(c, 270 + i * 4, 380 - i * 6, '?????', pop(t, L.a('records') + i * 0.12), { rot: (i - 2) * 0.05, t, s: 0.9 }); }
  if (ek > 0) { c.fillStyle = `rgba(0,0,0,${0.45 * ek})`; c.fillRect(0, 0, W, H); bigTitle(c, '8', 270, 330, 170, ek, GOLD); bigTitle(c, 'पहचानें', 270, 480, 46, ek, '#fff'); }
  // the six names, one by one, as she wrote them on hotel cards
  const pos = [[140, 150], [400, 170], [140, 330], [400, 350], [140, 510], [400, 530]];
  NAMES.forEach(([id, name], i) => {
    const k = pop(t, L.a(id) - 0.05, 0.35); if (k <= 0) return;
    const hot = t >= L.a(id) - 0.05 && t < L.b(id) + 0.3;
    regCard(c, pos[i][0], pos[i][1], name, k, { rot: (i % 2 ? 0.04 : -0.04), wig: i ? WIGS[i] : null, shades: i === 1 || i === 4, s: hot ? 0.98 : 0.85, size: name.length > 16 ? 13 : 16, t, fields: ['born: ' + ['1931', '1928', '1930', '1934', '1929', '1933'][i], 'from: ' + ['Bruxelles', 'Leuven', 'Gent', 'Ostende', 'Liège', 'Antwerpen'][i]] });
  });
}
function sDetails(c, t, L) {
  lobby(c, t, 0.7);
  c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(0, 0, W, H);
  // one card, whose details keep changing
  const fl = Math.floor(t * 3), born = ['01.06.1931', '14.12.1928', '28.04.1930', '09.09.1934'][fl % 4], from = ['Bruxelles', 'Leuven', 'Gent', 'Liège'][fl % 4];
  const uk = seg(t, L.a('unverified') + 0.2, L.b('unverified'));
  regCard(c, 270, 300, NAMES[(fl % 6)][1], pop(t, L.a('details')), { s: 1.5, wig: WIGS[fl % 6], shades: fl % 3 === 1, size: 15, t, fields: ['born: ' + born, 'from: ' + from], strike: uk });
  if (t < L.a('belgian')) accent(c, 'pop', 420, 230, 34, t, { col: GOLD, k: pop(t, L.a('details') + 1) });
  card(c, 150, 480, 'जन्मतिथि बदली', pop(t, wordAt(S_(L, 'details'), 'जन्मतिथि', 2.4) - 0.1), { size: 19, rot: -0.06 });
  card(c, 390, 490, 'पता बदला', pop(t, wordAt(S_(L, 'details'), 'पता', 3) - 0.1), { size: 19, rot: 0.05 });
  // "Belgian", she said
  const bk = pop(t, wordAt(S_(L, 'belgian'), 'बेल्जियम', 1.2) - 0.15, 0.35);
  if (bk > 0) { c.save(); c.translate(270, 600); const s = ease.back(bk); c.scale(s, s); c.globalAlpha *= clamp(bk * 2); for (const [i, col] of [[0, '#1a1a1a'], [1, '#f4cf3a'], [2, '#d8262e']]) cel(c, () => { c.beginPath(); c.rect(-75 + i * 50, -40, 50, 80); }, col, S(col, 0.25), [3, 0], 2.4); c.restore(); bigTitle(c, '?', 380, 590, 60, bk, GOLD); }
  stamp(c, 270, 300, 'असत्यापित', pop(t, L.b('unverified') - 0.6, 0.25), { size: 34 });
}
function sWhyNames(c, t, L) {
  sky(c, '#1a1020', '#07050b');
  c.fillStyle = rad(c, 270, 380, 20, 380, [[0, 'rgba(150,60,80,0.3)'], [1, 'rgba(150,60,80,0)']]); c.fillRect(0, 0, W, H);
  // her reflections: the same face in different wigs
  for (const [i, x, y] of [[1, 90, 300], [3, 450, 290], [4, 120, 520], [5, 430, 520]]) { c.save(); c.globalAlpha *= 0.35 * pop(t, L.a('how') + i * 0.15, 0.4); bust(c, her(WIGS[i]), { x, y, s: 130, t, yaw: x < 270 ? 0.35 : -0.35, face: X('neutral', { lookX: x < 270 ? 0.6 : -0.6 }), blink: blink(t, i), shades: i % 2 ? 1 : 0 }); c.restore(); }
  const hi = Math.floor(seg(t, L.a('how'), L.b('reason')) * 5.99);
  const f = keys([[L.a('how'), X('neutral', { lookX: -0.3, lidL: 0.85, lidR: 0.85 })], [L.a('recog'), X('listen', { lookX: 0.6, lookY: 0.1 }), 0.3], [L.a('danger'), X('confused', { lookX: -0.5, browIn: 0.7 }), 0.3], [L.a('reason'), X('wise', { lookX: 0, smirk: 0.2 }), 0.4]], t);
  bust(c, her(WIGS[hi]), { x: 270, y: 400, s: 290, t, yaw: Math.sin(t * 0.6) * 0.12, tilt: 0.02, face: f, blink: blink(t, 7), shades: t > L.a('recog') && t < L.a('danger') ? 1 : 0 });
  bigTitle(c, 'कैसे?', 270, 110, 40, pop(t, L.a('how') + 0.4) * (1 - seg(t, L.a('recog'), L.a('recog') + 0.3)), GOLD);
  card(c, 150, 150, 'पहचाने जाने से बचना?', pop(t, L.a('recog')), { size: 18, rot: -0.05 });
  card(c, 390, 220, 'किसी ख़तरे में?', pop(t, L.a('danger')), { size: 18, rot: 0.06, col: RED });
  card(c, 270, 650, 'कोई और वजह?', pop(t, L.a('reason') + 0.3), { size: 20, rot: -0.03 });
}
function sWitness(c, t, L) {
  lobby(c, t);
  // flashback: her, at this desk — fashionable, shades pushed up
  const fb = pop(t, L.a('fashion') - 0.1, 0.5) * (1 - seg(t, L.a('butnobody'), L.a('butnobody') + 0.4));
  if (fb > 0) { c.save(); c.globalAlpha *= fb; c.fillStyle = 'rgba(255,230,190,0.12)'; c.fillRect(0, 0, 270, H); bust(c, her(WIGS[0]), { x: 140, y: 380, s: 210, t, yaw: 0.35, face: X('smug', { lookX: 0.7, smile: 0.3 }), blink: blink(t, 2), shades: t < L.a('rooms') ? 1 : 0 }); c.restore(); }
  // the clerk remembers
  const f = keys([[L.a('witness'), X('listen', { lookX: -0.4 })], [L.a('fashion'), X('explain', { lookX: -0.6, smile: 0.25 }), 0.3], [L.a('rooms'), X('hmm', { lookX: -0.5 }), 0.3], [L.a('accent'), X('explain', { lookX: -0.5, browL: 0.6, browR: 0.6 }), 0.3], [L.a('butnobody'), X('confused', { lookX: 0.1, lookY: 0.2 }), 0.3], [L.a('realname'), X('frustrated', { lookX: 0 }), 0.3]], t);
  const shrug = seg(t, L.a('butnobody') + 0.3, L.a('butnobody') + 0.8);
  bust(c, CLERK, { x: 400, y: 400, s: 250, t, yaw: -0.3, tilt: Math.sin(t * 0.8) * 0.02, face: f, open: 0, blink: blink(t, 8), shrug: shrug * 0.8 });
  desk(c, t);
  bubble(c, 240, 140, 'फ़ैशनेबल!', pop(t, wordAt(S_(L, 'fashion'), 'फ़ैशनेबल', 2.6) - 0.1) * (1 - seg(t, L.a('rooms'), L.a('rooms') + 0.2)), { size: 22 });
  bubble(c, 230, 200, 'अच्छे कपड़े', pop(t, wordAt(S_(L, 'fashion'), 'कपड़े', 3.6) - 0.1) * (1 - seg(t, L.a('rooms'), L.a('rooms') + 0.2)), { size: 20 });
  bubble(c, 250, 150, '"कमरा बदल दीजिए"', pop(t, L.a('rooms') + 0.2) * (1 - seg(t, L.a('accent'), L.a('accent') + 0.2)), { size: 20 });
  const ak = pop(t, L.a('accent') + 0.2) * (1 - seg(t, L.a('butnobody'), L.a('butnobody') + 0.2));
  bubble(c, 250, 140, 'विदेशी लहजा', ak, { size: 20 }); ['Bonjour', 'Hallo', 'Ciao', 'God dag'].forEach((s, i) => card(c, 70 + (i % 2) * 120, 520 + Math.floor(i / 2) * 60, s, ak * pop(t, wordAt(S_(L, 'accent'), 'भाषाएँ', 3.4) - 0.2 + i * 0.12), { size: 16, rot: (i - 1.5) * 0.06 }));
  if (t > L.a('butnobody') + 0.3) accent(c, 'q', 470, 180, 34, t, { col: GOLD, k: pop(t, L.a('butnobody') + 0.3) });
  const rk = pop(t, L.a('realname'), 0.35); if (rk > 0) { c.fillStyle = `rgba(0,0,0,${0.5 * rk})`; c.fillRect(0, 0, W, H); card(c, 270, 330, 'असली नाम: ?', rk, { size: 36, col: RED }); }
}
function sHotel(c, t, L) {
  const out = t > L.a('checkout') - 0.1;
  // night, the hotel in Bergen; room 407 lights up
  sky(c, '#0d1530', '#2a2440', 0, 700);
  for (let i = 0; i < 30; i++) { const r = rng(i * 3); c.fillStyle = `rgba(255,255,255,${0.3 + 0.3 * Math.sin(t * 2 + i)})`; c.fillRect(r() * W, r() * 200, 1.5, 1.5); }
  const push = 1 + 0.08 * seg(t, L.a('important'), L.a('checkout'));
  c.save(); c.translate(270, 700); c.scale(push, push); c.translate(-270, -700);
  const h = hotelFacade(c, 270, 700, t, { name: 'HORDAHEIMEN', lit: pop(t, L.a('room'), 0.4) });
  c.restore();
  c.fillStyle = lin(c, 0, 700, 0, H, [[0, '#3a3640'], [1, '#18161c']]); c.fillRect(0, 700, W, H);
  bigTitle(c, 'बर्गन', 270, 70, 34, pop(t, wordAt(S_(L, 'last'), 'बर्गन', 2.6) - 0.1) * (1 - seg(t, L.a('regname'), L.a('regname') + 0.3)), GOLD);
  // the card she signed, room 407
  const rk = pop(t, L.a('regname') + 0.1, 0.35) * (1 - seg(t, L.a('checkout') - 0.2, L.a('checkout') + 0.1));
  regCard(c, 270, 300, 'Elisabeth Leenhouwfr', rk, { s: 1.4, size: 14, t, fields: ['room: 407', 'HORDAHEIMEN, BERGEN'] });
  // check-out on 23 November: cash, a taxi
  if (out) {
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(0, 0, W, H);
    calendarCard(c, 130, 200, 'नवंबर 1970', '23', pop(t, L.a('checkout')) * (1 - seg(t, L.a('lastseen') + 0.6, L.a('lastseen') + 1)), 0.75);
    const ck = pop(t, wordAt(S_(L, 'checkout'), 'कैश', 3.4) - 0.1);
    if (ck > 0) { c.save(); c.globalAlpha *= clamp(ck * 2); note(c, 400, 170, 'kr', '#e0d08a', -0.12); note(c, 420, 210, 'kr', '#e0d08a', 0.1); c.restore(); card(c, 410, 270, 'कैश', ck, { size: 20 }); }
    const tx = pop(t, wordAt(S_(L, 'checkout'), 'टैक्सी', 4.6) - 0.2, 0.3), go = E(t, L.a('lastseen') + 0.2, L.b('lastseen') + 0.3, ease.in);
    if (tx > 0) { c.save(); c.globalAlpha *= clamp(tx * 2); taxiToon(c, lerp(230, 680, go), 706, t, { moving: go > 0 && go < 1 }); c.restore(); if (go > 0.05 && go < 1) accent(c, 'motion', lerp(230, 680, go) - 150, 640, 50, t, { col: '#fff', k: 1, dir: -1, n: 4 }); }
    stamp(c, 270, 430, 'आख़िरी बार देखी गई', pop(t, L.a('lastseen') + 0.5, 0.25), { size: 28 });
  }
}
function sGap(c, t, L) {
  sky(c, '#0a0f1c', '#1d2a3c');
  mountain(c, [[-20, 700], [100, 470], [200, 600], [300, 420], [420, 580], [560, 460], [560, 760], [-20, 760]], '#1e2a3c', '#141d2c', '#9aa6b8');
  mist(c, t, 620, 0.8, '200,210,230');
  c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(0, 0, W, H);
  // 23 → 29: the six days nobody can account for
  const k = seg(t, L.a('sixdays') - 0.1, L.a('sixdays') + 1.2);
  timelineBar(c, 60, 480, 300, ['23', '24', '25', '26', '27', '28', '29'], k, [0, 6], t);
  calendarCard(c, 400, 480, 'नवंबर 1970', '29', pop(t, wordAt(S_(L, 'sixdays'), 'इसडालेन', 2) - 0.1), 0.62);
  bigTitle(c, '6 दिन', 270, 200, 46, pop(t, L.a('sixdays') + 0.3), RED);
  card(c, 150, 450, 'कहाँ गई?', pop(t, L.a('where')), { size: 22, rot: -0.05 });
  card(c, 160, 530, 'किससे मिली?', pop(t, L.a('whomet')), { size: 22, rot: 0.04 });
  card(c, 270, 630, 'क्या हुआ?', pop(t, L.a('gap6') + 0.2), { size: 26, rot: -0.02, col: RED });
}
function sNext(c, t, L) {
  sky(c, '#14101c', '#06050a');
  c.fillStyle = rad(c, 270, 360, 20, 380, [[0, 'rgba(120,160,200,0.18)'], [1, 'rgba(120,160,200,0)']]); c.fillRect(0, 0, W, H);
  // her last steps: footprints into the dark, a magnifying glass over them
  for (let i = 0; i < 9; i++) { const k = pop(t, L.a('nextpart') + 0.3 + i * 0.25, 0.3); if (k <= 0) continue; const x = 120 + i * 38, y = 600 - i * 42 + (i % 2) * 14; c.save(); c.globalAlpha *= k * (0.5 + 0.5 * (i / 9)); c.translate(x, y); c.rotate(-0.6); cel(c, () => { c.beginPath(); c.ellipse(0, 0, 9, 17, 0, 0, TAU); }, '#c9c2b6', '#a8a094', [2, 0], 1.6); c.restore(); }
  const mk = pop(t, wordAt(S_(L, 'nextpart'), 'फ़ॉरेंसिक', 4) - 0.2, 0.4);
  if (mk > 0) { c.save(); c.globalAlpha *= clamp(mk * 2); const x = 380, y = 300; c.strokeStyle = '#2a2020'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 50, y + 50); c.lineTo(x + 110, y + 110); c.stroke(); c.beginPath(); c.arc(x, y, 72, 0, TAU); c.fillStyle = 'rgba(200,230,255,0.2)'; c.fill(); c.lineWidth = 12; c.strokeStyle = '#4a3a30'; c.stroke(); c.restore(); }
  bigTitle(c, 'आख़िरी कदम', 200, 160, 34, pop(t, wordAt(S_(L, 'nextpart'), 'कदमों', 2.4) - 0.1), GOLD);
  bigTitle(c, 'फ़ॉरेंसिक जाँच', 300, 520, 34, mk, '#fff');
}
const SCENES = [['hook', sHook], ['records', sNames], ['details', sDetails], ['how', sWhyNames], ['witness', sWitness], ['important', sHotel], ['sixdays', sGap], ['nextpart', sNext]];

const shot = base.shots[0];
export default {
  ...base,
  slug: 'isdal-woman-3-cartoon',
  subStyle: undefined, subY: 770, bg: '#0b0d12', vignette: 0.55, grain: 0.04, grade: { col: '#2a3550', amt: 0.08, mode: 'soft-light' },
  cover: { shot: 'isdal', at: 0.24 },   // the six name cards
  shots: [{ ...shot, draw: sequenceToon(K, SCENES, 3, 4) }],
};
