// The Isdal Woman, part 1/5 — CARTOON version: the same narration as stories/sisdal1.mjs (the same voiced take, copied),
// drawn in the cel-shaded look of the skit remake. Shared pieces: isdaltoon.mjs.  Make it:  node make.mjs --reel=isdal1toon
import { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, ell, circ, blob, title, flash, person, walk, cel, S, accent,
  bust, WOMAN, FATHER, COP, X, keys, blink, headPt, INK, wordAt, TAU, RED, GOLD, PAPER, has, sky, fillPath, mountain, boulder, bareTree, mist,
  card, bigTitle, pop, sheetBody, umbrella, boots, bottle, fireRemains, suitcase, wigToon, note, notebookToon, stationBuilding, PINS, PNAME,
  corkBoard, S_, sequenceToon } from '../isdaltoon.mjs';
import base, { LINES, K } from './sisdal1.mjs';
LINES.find(l => l.id === 'ask').nosub = true;   // the end card shows this line; no subtitle under it

// ---------------------------------------------------------------- the scenes (t = time in the reel)
function sHook(c, t, L) {
  sky(c, '#0f1622', '#05070b');
  c.fillStyle = rad(c, 270, 180, 10, 520, [[0, 'rgba(170,200,235,0.35)'], [1, 'rgba(170,200,235,0)']]); c.fillRect(0, 0, W, H);   // the cold lamp
  cel(c, () => { c.beginPath(); c.moveTo(230, 60); c.lineTo(310, 60); c.lineTo(330, 100); c.lineTo(210, 100); c.closePath(); }, '#3a4252', '#262c38', [0, 6], 2.2);
  const z = 1 + 0.06 * seg(t, 0, L.a('erased'));
  c.save(); c.translate(270, 520); c.scale(z, z); c.translate(-270, -520); sheetBody(c, 270, 520, t); c.restore();
  const q = pop(t, L.a('nobody') + 0.4) * (1 - seg(t, L.a('erased') - 0.2, L.a('erased'))); if (q > 0) bigTitle(c, '?', 270, 330, 90, q, GOLD);
  [['noname', 'नाम', 130, 200, -0.08], ['nopass', 'पासपोर्ट', 400, 220, 0.06], ['noaddr', 'पता', 120, 300, 0.05], ['nolabel', 'कपड़ों का लेबल', 380, 320, -0.05]].forEach(([id, s, x, y, r]) => {
    const k = pop(t, L.a(id), 0.25) * (1 - seg(t, L.a('erased') - 0.2, L.a('erased'))); card(c, x, y, s, k, { rot: r, x: seg(t, L.a(id) + 0.25, L.a(id) + 0.55) });
  });
  // someone wiped out every clue: an ID card, an eraser rubbing out its lines
  const ek = pop(t, L.a('erased'), 0.4);
  if (ek > 0) {
    c.fillStyle = `rgba(0,0,0,${0.55 * ek})`; c.fillRect(0, 0, W, H);
    c.save(); c.translate(270, 330); const sc = 0.8 + 0.2 * ease.back(ek); c.scale(sc, sc); c.globalAlpha *= ek;
    cel(c, () => { c.beginPath(); c.roundRect(-170, -100, 340, 200, 14); }, PAPER, '#d6c8a8', [0, 8], 2.6);
    cel(c, () => { c.beginPath(); c.roundRect(-150, -78, 110, 140, 8); }, '#b9c3cf', '#8f9aa8', [0, 6], 2.2);
    bust(c, WOMAN, { x: -95, y: -20, s: 70, t, face: X('neutral'), noBody: true, blink: 0 });
    const wipe = seg(t, wordAt(S_(L, 'erased'), 'मिटा', 4) - 0.8, wordAt(S_(L, 'erased'), 'मिटा', 4) + 0.3);
    c.font = '800 20px "Nirmala UI"'; c.textAlign = 'left'; ['नाम:', 'जन्म:', 'देश:'].forEach((s, i) => { c.fillStyle = '#3a2e24'; c.fillText(s, -20, -40 + i * 40); c.globalAlpha = ek * (1 - clamp(wipe * 3 - i)); c.fillStyle = '#23305a'; c.fillText('████████', 40, -40 + i * 40); c.globalAlpha = ek; });
    if (wipe > 0 && wipe < 1) { const ex = lerp(60, 150, (wipe * 3) % 1), ey = -45 + Math.floor(wipe * 3) * 40; c.save(); c.translate(ex, ey); c.rotate(-0.4 + Math.sin(t * 30) * 0.2); cel(c, () => { c.beginPath(); c.roundRect(-26, -14, 52, 28, 6); }, '#e98aa0', '#c46a80', [0, 4], 2.2); c.restore(); }
    c.restore();
  }
}

function sNorway(c, t, L) {
  const s0 = L.a('norway') - 0.2;
  sky(c, '#081428', '#1b2f4a');
  // the northern lights
  for (let i = 0; i < 3; i++) { c.strokeStyle = `rgba(110,240,180,${0.12 + 0.05 * Math.sin(t + i)})`; c.lineWidth = 40 - i * 10; c.beginPath(); for (let x = -20; x <= W + 20; x += 20) { const y = 150 + i * 40 + Math.sin(x * 0.012 + t * 0.6 + i) * 40; x === -20 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
  for (let i = 0; i < 40; i++) { const r = rng(i * 7); c.fillStyle = `rgba(255,255,255,${0.4 + 0.4 * Math.sin(t * 2 + i)})`; c.fillRect(r() * W, r() * 300, 1.6, 1.6); }
  mountain(c, [[-20, 620], [80, 420], [170, 520], [270, 360], [380, 500], [470, 400], [560, 560], [560, 700], [-20, 700]], '#2c3e5c', '#1c2a44', '#dfe8f4');
  c.fillStyle = lin(c, 0, 620, 0, H, [[0, '#132036'], [1, '#060b14']]); c.fillRect(0, 620, W, H);   // the fjord
  for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(200,220,255,0.08)'; c.fillRect(60 + i * 70 + Math.sin(t + i) * 10, 650 + i * 30, 60, 3); }
  bigTitle(c, 'नॉर्वे', 270, 250, 54, pop(t, wordAt(S_(L, 'norway'), 'नॉर्वे', 1.5) - 0.1, 0.4) * (1 - seg(t, L.a('strange') + 0.2, L.a('strange') + 0.5)));
  const fk = pop(t, L.a('strange') + 0.2, 0.4), stamp = pop(t, wordAt(S_(L, 'strange'), 'रहस्यों', 5) - 0.1, 0.2);
  if (fk > 0) {
    c.save(); c.translate(270, 400 + (1 - ease.out(fk)) * 300); c.rotate(-0.04);
    cel(c, () => { c.beginPath(); c.moveTo(-170, -110); c.lineTo(-90, -110); c.lineTo(-74, -92); c.lineTo(170, -92); c.lineTo(170, 120); c.lineTo(-170, 120); c.closePath(); }, '#c9a463', '#a3834a', [0, 8], 2.6);
    c.font = '800 26px "Nirmala UI"'; c.fillStyle = '#3a2a18'; c.textAlign = 'center'; c.fillText('मौत की जाँच • 1970', 0, -30);
    if (stamp > 0) { c.save(); c.rotate(-0.2); const s2 = 1.6 - 0.6 * ease.out(stamp); c.scale(s2, s2); c.globalAlpha = stamp; c.strokeStyle = RED; c.lineWidth = 6; c.strokeRect(-130, 10, 260, 70); c.font = '900 40px "Nirmala UI"'; c.fillStyle = RED; c.fillText('रहस्य', 0, 60); c.restore(); }
    c.restore();
  }
}
function sValley(c, t, L) {
  const s0 = L.a('date') - 0.2, cal = pop(t, L.a('date'), 0.35) * (1 - seg(t, L.a('walk') - 0.2, L.a('walk')));
  // the valley: overcast sky, two steep slopes, scree, boulders, bare birches, mist
  sky(c, '#7d8794', '#b8bfc6', 0, 500);
  mountain(c, [[-20, 520], [-20, 120], [120, 220], [230, 470], [260, 560]], '#5d6672', '#47505c', null);
  mountain(c, [[560, 520], [560, 90], [430, 200], [320, 450], [290, 560]], '#66707c', '#4c5662', null);
  mountain(c, [[180, 560], [270, 300], [370, 560]], '#8a93a0', '#737d8a', '#e9eef3');
  mist(c, t, 420, 1.2);
  c.fillStyle = lin(c, 0, 540, 0, H, [[0, '#6c6a62'], [1, '#3f3d38']]); c.fillRect(0, 540, W, H);
  for (let i = 0; i < 60; i++) { const r = rng(i * 13); c.fillStyle = `rgba(${40 + r() * 40},${40 + r() * 40},${40 + r() * 30},0.6)`; c.beginPath(); c.ellipse(r() * W, 560 + r() * 400, 3 + r() * 6, 2 + r() * 3, 0, 0, TAU); c.fill(); }
  bareTree(c, 70, 600, 200, 3); bareTree(c, 480, 590, 170, 9);
  const fr = 560 + 80;   // the walking line
  // the body: hidden behind a boulder, only a dark shape, smoke
  const bk = pop(t, wordAt(S_(L, 'body'), 'लाश', 2) - 0.2, 0.6), bu = seg(t, L.a('burned'), L.a('burned') + 0.6);
  if (bk > 0) { c.save(); c.globalAlpha *= bk; cel(c, () => { c.beginPath(); c.ellipse(420, 700, 70, 16, 0.05, 0, TAU); }, '#2b2724', '#191614', [0, 4], 2); c.restore(); fireRemains(c, 455, 702, t, bu); }
  boulder(c, 380, 712, 52, 4); boulder(c, 500, 722, 40, 7); boulder(c, 120, 730, 46, 11);
  // the things found nearby
  const it = (w, fb) => pop(t, wordAt(S_(L, 'items'), w, fb) - 0.1, 0.3);
  const k1 = it('छाता', 1), k2 = it('जूते', 2), k3 = it('बोतलें', 3);
  if (k1 > 0) { c.save(); c.globalAlpha *= k1; umbrella(c, 300, 705, 30); c.restore(); card(c, 300, 630, 'छाता', k1, { size: 18 }); }
  if (k2 > 0) { c.save(); c.globalAlpha *= k2; boots(c, 180, 722, 18); c.restore(); card(c, 170, 655, 'रबर के जूते', k2, { size: 18 }); }
  if (k3 > 0) { c.save(); c.globalAlpha *= k3; bottle(c, 470, 722, 36); bottle(c, 492, 724, 30, '#6a8aa0'); c.restore(); card(c, 470, 640, 'बोतलें', k3, { size: 18 }); }
  // the father and his two daughters walk in; they stop; he sees it
  const st = L.a('body') + 0.1, wk = E(t, L.a('walk'), st, ease.out), x = lerp(-60, 200, wk), moving = wk > 0.02 && wk < 0.98, seen = t > L.a('rocks') + 0.8;
  const ph = t * 9;
  person(c, { x: x - 70, y: fr + 10, h: 120, t, style: { skin: '#e8bd98', hair: '#a8683e', top: '#c4504a', jacket: '#2f6f8f', pants: '#2b2f45', hairStyle: 'long' }, pose: moving ? walk(ph + 1.5, 0.8) : {}, face: { expr: seen ? 'surprised' : 'happy', look: [1, 0] } });
  person(c, { x: x - 120, y: fr + 14, h: 104, t, style: { skin: '#e8bd98', hair: '#6b4a32', top: '#e0c35a', jacket: '#8a4f7a', pants: '#2b2f45', hairStyle: 'long' }, pose: moving ? walk(ph + 3, 0.8) : {}, face: { expr: seen ? 'surprised' : 'happy', look: [1, 0] } });
  person(c, { x, y: fr, h: 200, t, style: { skin: FATHER.skin, hair: FATHER.hair, top: FATHER.tee, jacket: FATHER.shirt, pants: '#3a3a44', shoes: '#2a2026', hairStyle: 'neat' }, pose: moving ? walk(ph, 0.9) : seen ? { armF: [0.9, 0.3] } : {}, face: { expr: seen ? 'surprised' : 'confident', look: [1, 0.1] } });
  if (seen && t < L.a('body')) accent(c, 'q', x + 20, fr - 240, 26, t, { col: '#fff', k: pop(t, L.a('rocks') + 0.8) });
  bigTitle(c, 'इसडालेन • बर्गन के पास', 270, 110, 30, pop(t, wordAt(S_(L, 'place'), 'इसडालेन', 1.6) - 0.1, 0.4) * (1 - seg(t, L.a('rocks'), L.a('rocks') + 0.3)), GOLD);
  // close-up: the father's face when he sees her (cuts in on "लाश", holds ~2.2 s)
  const cu = t > wordAt(S_(L, 'body'), 'लाश', 2) - 0.25 && t < L.a('burned') + 0.6;
  if (cu) {
    const a = wordAt(S_(L, 'body'), 'लाश', 2) - 0.25;
    sky(c, '#77818e', '#a9b1ba'); mist(c, t, 400, 1);
    const f = keys([[a, X('stunned', { lookX: 0.7, lookY: 0.4 })], [a + 0.9, X('frustrated', { lookX: 0.75, lookY: 0.45, browIn: 1 }), 0.3]], t);
    bust(c, FATHER, { x: 250, y: 360, s: 300, t, yaw: 0.3, tilt: -0.04 + Math.sin(t * 20) * 0.004, pitch: 0.12, face: f, open: 0.25 * seg(t, a + 0.1, a + 0.3), blink: 0, arms: [{ el: [-0.85, 1.6], wr: [-0.55, lerp(1.4, 0.5, ease.out(seg(t, a + 0.2, a + 0.6)))], pose: 'open', side: -1, hs: 0.6 }] });
    accent(c, 'sweat', 380, 230, 20, t, { k: seg(t, a + 0.6, a + 0.8) });
  }
  if (cal > 0) { c.fillStyle = `rgba(10,12,16,${0.7 * cal})`; c.fillRect(0, 0, W, H); c.save(); c.translate(270, 360); const s = ease.back(cal); c.scale(s, s); cel(c, () => { c.beginPath(); c.roundRect(-130, -140, 260, 280, 16); }, PAPER, '#d6c8a8', [0, 10], 3); cel(c, () => { c.beginPath(); c.roundRect(-130, -140, 260, 70, [16, 16, 0, 0]); }, RED, '#a8302a', [0, 6], 3); c.font = '800 30px "Nirmala UI"'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText('नवंबर 1970', 0, -94); c.font = '900 110px "Segoe UI"'; c.fillStyle = '#2a2030'; c.fillText('29', 0, 60); c.restore(); }
}
function sPolice(c, t, L) {
  sky(c, '#5b6470', '#2a2f37');
  mist(c, t, 500, 0.8);
  c.fillStyle = 'rgba(240,200,40,0.9)'; for (let i = 0; i < 2; i++) { c.save(); c.translate(0, 640 + i * 200); c.rotate(-0.06 + i * 0.1); c.fillRect(-20, 0, W + 40, 26); c.fillStyle = '#1a1a1a'; c.font = '900 16px "Segoe UI"'; for (let x = 0; x < W; x += 140) c.fillText('POLITI • POLICE', x, 19); c.fillStyle = 'rgba(240,200,40,0.9)'; c.restore(); }
  // the investigator, close: frowning, then a magnifying glass up to his eye
  const a0 = L.a('police'), caught = L.a('caught');
  const f = keys([[a0, X('listen', { lookX: 0.5, lookY: 0.3 })], [caught + 0.3, X('stunned', { lookX: 0.6 }), 0.2], [L.a('nothing'), X('hmm', { lookX: 0.6, lookY: 0.2 }), 0.3], [L.a('erase'), X('frustrated', { lookX: 0.4 }), 0.3]], t);
  const mg = seg(t, a0 + 0.4, a0 + 0.9) * (1 - seg(t, L.a('erase') - 0.3, L.a('erase')));
  const P = { x: 190, y: 380, s: 280, t, yaw: 0.3, tilt: Math.sin(t * 0.7) * 0.02, pitch: 0.05, face: f, open: 0, blink: blink(t, 4) };
  P.arms = mg > 0 ? [{ el: [0.9, 1.7], wr: [lerp(0.7, 0.36, mg), lerp(1.5, 0.35, mg)], pose: 'fist', side: 1, hs: 0.55 }] : [];
  bust(c, COP, P);
  if (mg > 0) { const [mx, my] = [P.x + (lerp(0.7, 0.36, mg) - 0.08) * P.s, P.y + (lerp(1.5, 0.35, mg) - 0.42) * P.s]; c.save(); c.globalAlpha *= mg; c.strokeStyle = '#2a2020'; c.lineWidth = 9; c.beginPath(); c.moveTo(mx, my + 40); c.lineTo(mx + 6, my + 120); c.stroke(); c.beginPath(); c.arc(mx, my, 46, 0, TAU); c.fillStyle = 'rgba(200,230,255,0.25)'; c.fill(); c.lineWidth = 8; c.strokeStyle = '#3a3030'; c.stroke(); c.restore(); }
  if (t > caught + 0.3 && t < L.a('nothing') + 0.2) accent(c, 'pop', 300, 170, 40, t, { col: '#fff', k: 1 });
  // the evidence, on the right: a cut label, belongings, no passport, no document
  const lk = pop(t, L.a('labels'), 0.3), cut = seg(t, L.a('labels') + 0.4, L.b('labels'));
  card(c, 410, 210, 'MADE IN ?', lk, { size: 20, rot: 0.05, x: cut, bg: '#f3f0ea' });
  card(c, 410, 300, 'सामान: ?', pop(t, L.a('belong'), 0.3), { size: 22, rot: -0.04 });
  const pk = pop(t, wordAt(S_(L, 'nodoc'), 'पासपोर्ट', 0.5) - 0.1, 0.3);
  if (pk > 0) { c.save(); c.translate(420, 410); c.rotate(0.08); c.globalAlpha *= clamp(pk * 2); const s = ease.back(pk); c.scale(s, s); cel(c, () => { c.beginPath(); c.roundRect(-46, -62, 92, 124, 8); }, '#6e2430', '#4e1820', [6, 0], 2.4); c.font = '800 14px "Segoe UI"'; c.fillStyle = GOLD; c.textAlign = 'center'; c.fillText('PASSPORT', 0, -30); c.beginPath(); c.arc(0, 10, 18, 0, TAU); c.strokeStyle = GOLD; c.lineWidth = 2; c.stroke(); c.restore(); card(c, 420, 410, '', 0); const x2 = seg(t, wordAt(S_(L, 'nodoc'), 'पासपोर्ट', 0.5) + 0.2, wordAt(S_(L, 'nodoc'), 'पासपोर्ट', 0.5) + 0.5); if (x2 > 0) { c.strokeStyle = RED; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(370, 350); c.lineTo(lerp(370, 470, x2), lerp(350, 470, x2)); c.stroke(); } }
  // as if someone tried to erase her from the world: her face, fading to dust
  const ek = seg(t, L.a('erase') + 0.2, L.b('erase'));
  if (ek > 0) {
    c.fillStyle = `rgba(6,8,12,${0.75 * clamp(ek * 3)})`; c.fillRect(0, 0, W, H);
    c.save(); c.globalAlpha *= clamp(ek * 3) * (1 - seg(ek, 0.55, 1));
    bust(c, WOMAN, { x: 270, y: 360, s: 280, t, yaw: -0.1, face: X('neutral', { lookY: 0.3, lidL: 0.8, lidR: 0.8 }), blink: 0, shades: 1 });
    c.restore();
    const r = rng(77); for (let i = 0; i < 90; i++) { const d = clamp((ek - 0.4) * 2.2 - r() * 0.3); if (d <= 0) continue; c.fillStyle = `rgba(217,167,127,${(1 - d) * 0.9})`; c.fillRect(200 + r() * 150 + d * (60 + r() * 140), 250 + r() * 250 - d * (40 + r() * 80), 3, 3); }
    bigTitle(c, 'पहचान मिटाई गई?', 270, 130, 34, seg(ek, 0.1, 0.4), RED);
  }
}
function sWho(c, t, L) {
  sky(c, '#1a0f16', '#05040a');
  c.fillStyle = rad(c, 270, 360, 20, 360, [[0, 'rgba(160,50,60,0.35)'], [1, 'rgba(160,50,60,0)']]); c.fillRect(0, 0, W, H);
  // the woman: half in shadow, sunglasses; the shades come off at "कौन थी" — still nobody knows her
  const a = L.a('why'), off = seg(t, L.a('who') + 0.1, L.a('who') + 0.5);
  const f = keys([[a, X('neutral', { lookX: -0.2, lidL: 0.85, lidR: 0.85 })], [L.a('who') + 0.4, X('wise', { lookX: 0.0, smirk: 0.25, smile: 0.1 }), 0.4], [L.a('lengths') + 0.6, X('neutral', { lookX: -0.6, lookY: 0.2 }), 0.5]], t);
  bust(c, WOMAN, { x: 270, y: 380, s: 330, t, yaw: lerp(-0.25, 0.05, off), tilt: 0.03, face: f, blink: blink(t, 6), shades: 1 - off });
  // a shadow across half her face
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = lin(c, 120, 0, 420, 0, [[0, 'rgba(10,6,16,0.9)'], [0.45, 'rgba(10,6,16,0.2)'], [0.6, 'rgba(10,6,16,0)']]); c.fillRect(0, 0, W, H); c.restore();
  bigTitle(c, 'क्यों?', 120, 150, 46, pop(t, L.a('why')), RED);
  bigTitle(c, 'कौन थी?', 400, 150, 46, pop(t, L.a('who')), GOLD);
  bigTitle(c, 'इतनी हद तक?', 270, 660, 34, pop(t, L.a('lengths') + 0.4, 0.4), '#fff');
}
function sTravel(c, t, L) {
  const rp = seg(t, L.a('europe'), L.b('traces'));
  corkBoard(c, t, rp, rp > 0.98 ? 'bergen' : null);
  bigTitle(c, 'उसकी आवाजाही', 270, 70, 34, pop(t, L.a('track')), '#fff');
  if (t > L.a('unexp') + 0.3 && t < L.a('europe')) bigTitle(c, '!', 450, 150, 80, pop(t, L.a('unexp') + 0.3), RED);
  const tk = id => pop(t, L.a('traces') + id * 0.6, 0.3);
  card(c, 400, 600, '🏨 होटल', tk(0), { size: 20, rot: 0.06 }); card(c, 140, 620, '🚆 रेलवे स्टेशन', tk(1), { size: 20, rot: -0.05 }); card(c, 300, 690, '📋 ट्रैवल रिकॉर्ड्स', tk(2), { size: 20, rot: 0.03 });
}
function sStation(c, t, L) {
  const op = E(t, L.a('opened') + 0.3, L.a('opened') + 1.1), inside = t > L.a('opened') - 0.05;
  if (!inside) {
    sky(c, '#2a3550', '#c78a5a', 0, 600); c.fillStyle = 'rgba(255,190,120,0.15)'; c.fillRect(0, 0, W, H);
    stationBuilding(c, 270, 640, t);
    c.fillStyle = lin(c, 0, 640, 0, H, [[0, '#4a4a4e'], [1, '#26262a']]); c.fillRect(0, 640, W, H);
    const sk = pop(t, wordAt(S_(L, 'station'), 'सूटकेस', 4) - 0.2, 0.4);
    if (sk > 0) { c.save(); c.globalAlpha *= sk; suitcase(c, 200, 780, 120, 82); suitcase(c, 350, 784, 132, 90, 0, '#6e4a30'); c.restore(); bigTitle(c, 'दो सूटकेस', 270, 560, 34, sk, GOLD); }
    return;
  }
  // inside: the police table, both cases open, the contents come out one by one
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2b2622'], [1, '#14110f']]); c.fillRect(0, 0, W, H);
  c.fillStyle = rad(c, 270, 300, 10, 460, [[0, 'rgba(255,220,160,0.25)'], [1, 'rgba(255,220,160,0)']]); c.fillRect(0, 0, W, H);
  cel(c, () => { c.beginPath(); c.rect(-10, 560, W + 20, 420); }, '#5a4030', '#3e2c20', [0, -10], 2.6);
  suitcase(c, 150, 640, 190, 110, op); suitcase(c, 390, 646, 200, 116, op, '#6e4a30');
  const it = (w, fb) => pop(t, wordAt(S_(L, 'inside'), w, fb) - 0.1, 0.35);
  const wk = it('विग', 0.4), mk = it('करेंसी', 1.6), ck = it('कपड़े', 2.8), mu = it('मेकअप', 3.6);
  if (wk > 0) { c.save(); c.globalAlpha *= clamp(wk * 2); c.translate(0, (1 - ease.back(wk)) * 60); wigToon(c, 110, 300, 46); wigToon(c, 210, 260, 40, '#c9a46a'); c.restore(); card(c, 160, 380, 'विग', wk, { size: 20 }); }
  if (mk > 0) { c.save(); c.globalAlpha *= clamp(mk * 2); note(c, 330, 250, 'DM', '#8fc08a', -0.1); note(c, 420, 290, '£', '#a8b8e0', 0.12); note(c, 350, 330, 'F', '#e0b0c0', 0.05); note(c, 450, 220, 'kr', '#e0d08a', -0.15); c.restore(); card(c, 390, 390, 'अलग-अलग करेंसी', mk, { size: 18 }); }
  if (ck > 0) { c.save(); c.globalAlpha *= clamp(ck * 2); cel(c, () => { c.beginPath(); c.moveTo(80, 470); c.lineTo(120, 446); c.lineTo(150, 460); c.lineTo(180, 446); c.lineTo(220, 470); c.lineTo(206, 540); c.lineTo(94, 540); c.closePath(); }, '#7a3b4a', '#5a2a36', [8, 0], 2.4); c.restore(); }
  if (mu > 0) { c.save(); c.globalAlpha *= clamp(mu * 2); cel(c, () => { c.beginPath(); c.roundRect(440, 470, 22, 50, 4); }, '#d8c690', '#b0a070', [3, 0], 2); cel(c, () => { c.beginPath(); c.moveTo(443, 470); c.lineTo(443, 446); c.lineTo(459, 454); c.lineTo(459, 470); c.closePath(); }, RED, '#a8302a', [2, 0], 2); c.restore(); }
  const nk = pop(t, wordAt(S_(L, 'notebook'), 'नोटबुक', 1) - 0.1, 0.4);
  if (nk > 0) { c.fillStyle = rad(c, 290, 520, 10, 150, [[0, `rgba(255,220,120,${0.45 * nk})`], [1, 'rgba(255,220,120,0)']]); c.fillRect(140, 370, 300, 300); c.save(); c.translate(290, 520); c.rotate(-0.08); c.scale(0.6 + 0.4 * ease.back(nk), 0.6 + 0.4 * ease.back(nk)); notebookToon(c, -60, -70, 120, 140); c.restore(); bigTitle(c, 'रहस्यमयी नोटबुक', 270, 120, 34, nk, GOLD); }
}
function sCode(c, t, L) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2b2622'], [1, '#14110f']]); c.fillRect(0, 0, W, H);
  c.fillStyle = rad(c, 270, 330, 10, 420, [[0, 'rgba(255,220,160,0.22)'], [1, 'rgba(255,220,160,0)']]); c.fillRect(0, 0, W, H);
  c.save(); c.translate(270, 280); c.rotate(-0.03); notebookToon(c, -200, -150, 400, 300, ['O 22 P', '28 L', 'N 4 R', '9 O · 12 Y', 'M 1 B'], seg(t, L.a('code') + 0.3, L.b('code')) * 5); c.restore();
  // the investigator squints at it
  const f = keys([[L.a('code'), X('hmm', { lookX: -0.4, lookY: -0.6 })], [L.a('diary'), X('confused', { lookX: -0.5, lookY: -0.5 }), 0.25], [L.a('nobody2'), X('frustrated', { lookX: 0, lookY: -0.2 }), 0.25], [L.a('begin') + 0.2, X('stunned', { lookX: -0.3, lookY: -0.6 }), 0.3]], t);
  bust(c, COP, { x: 400, y: 640, s: 230, t, yaw: -0.35, tilt: 0.04, face: f, blink: blink(t, 4) });
  const d = pop(t, wordAt(S_(L, 'diary'), 'डायरी', 1.6) - 0.1), s = pop(t, L.a('secret')), n = pop(t, L.a('instr'));
  card(c, 130, 500, 'ट्रैवल डायरी?', d, { size: 20, rot: -0.06 }); card(c, 140, 580, 'सीक्रेट कोड?', s, { size: 20, rot: 0.05, col: RED }); card(c, 150, 660, 'किसी के निर्देश?', n, { size: 20, rot: -0.03 });
  if (t > L.a('nobody2') && t < L.a('begin') + 0.2) accent(c, 'q', 470, 420, 40, t, { col: GOLD, k: pop(t, L.a('nobody2')) });
  bigTitle(c, 'ये तो बस शुरुआत थी…', 270, 90, 32, pop(t, L.a('begin') + 0.2, 0.4), RED);
}
function sNext(c, t, L) {
  sky(c, '#14101c', '#06050a');
  c.fillStyle = rad(c, 270, 380, 20, 400, [[0, 'rgba(200,160,90,0.18)'], [1, 'rgba(200,160,90,0)']]); c.fillRect(0, 0, W, H);
  suitcase(c, 190, 360, 150, 100); suitcase(c, 360, 364, 160, 108, 0, '#6e4a30');
  accent(c, 'q', 275, 190, 40, t, { col: GOLD, k: pop(t, wordAt(S_(L, 'nextpart'), 'शक', 5) - 0.1) });
  // several identities fan out of her things — none verified
  const ck = seg(t, wordAt(S_(L, 'clue'), 'पहचानों', 5) - 0.7, wordAt(S_(L, 'clue'), 'पहचानों', 5) + 0.6), nk = seg(t, L.a('notone') + 0.3, L.b('notone'));
  for (let i = 0; i < 4; i++) {
    const k = clamp(ck * 4 - i); if (k <= 0) continue; const x = lerp(275, 90 + i * 120, ease.out(k)), y = lerp(320, 520 + Math.abs(i - 1.5) * 26, ease.out(k));
    c.save(); c.translate(x, y); c.rotate((i - 1.5) * 0.12);
    cel(c, () => { c.beginPath(); c.roundRect(-54, -38, 108, 76, 8); }, PAPER, '#d6c8a8', [0, 5], 2.2);
    bust(c, WOMAN, { x: -26, y: -2, s: 34, t, face: X('neutral'), noBody: true, blink: 0, shades: i % 2 });
    c.font = '800 13px "Segoe UI"'; c.fillStyle = '#3a2e24'; c.textAlign = 'left'; c.fillText('?????', -4, -6); c.fillText('?? / ?? / ??', -4, 14);
    const x2 = clamp(nk * 4 - i); if (x2 > 0) { c.strokeStyle = RED; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-50, -34); c.lineTo(lerp(-50, 50, x2), lerp(-34, 34, x2)); c.stroke(); }
    c.restore();
  }
  bigTitle(c, 'एक भी सच नहीं', 270, 660, 36, pop(t, L.b('notone') - 0.4, 0.4), RED);
}
const SCENES = [['hook', sHook], ['norway', sNorway], ['date', sValley], ['police', sPolice], ['why', sWho], ['track', sTravel], ['station', sStation], ['code', sCode], ['nextpart', sNext]];

const shot = base.shots[0];
export default {
  ...base,
  slug: 'isdal-woman-1-cartoon',
  // the cartoon look: no chalk board, the default pop-up subtitles, a gentle grade
  subStyle: undefined, subY: 770, bg: '#0b0d12', vignette: 0.55, grain: 0.04, grade: { col: '#2a3550', amt: 0.08, mode: 'soft-light' },
  cover: { shot: 'isdal', at: 0.43 },
  shots: [{ ...shot, draw: sequenceToon(K, SCENES, 1, 2) }],
};
