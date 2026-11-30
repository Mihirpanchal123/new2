// बंदर का पंजा — भाग 2/3 ("दूसरी ख़्वाहिश"). Adapted from W.W. Jacobs, "The Monkey's Paw" (1902, public domain).
// Script: tools/psych-reels/scripts/monkeys-paw.md (Part 2). Plants: the urn at home until the 13th day; the payoff of
// Papa's knock "ठक… ठक-ठक"; the sting: you lit the pyre yourself.
// Make it:  node make.mjs --reel=paw2      (stills only: --stills=1,8,16,24,32,40,48,56,64)
import { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, rr, ell, circ, poly, title, cam, cel, S, impact, bust, X, keys, blink, INK, sky,
  CORAL, AMBER, TEAL, FIRE, AARAV_B, MUMMY, mummy, W_, pop, talk, view, prepLines, mummyFull,
  paw, curl, glow, dark, vignette, flick, frontRoom, chequeClose, shelfClose, bedroomBg, corridorMemory, pyreMemory, roadSet, diya, makeSequence, BASE, wordAt } from '../paw.mjs';

// ---------------------------------------------------------------- the script (part 2)
const LINES = [
  { id: 'hook', text: 'जिसे जला दिया गया हो… उसे वापस नहीं बुलाते।', gap: 0.5 },
  { id: 'recap', text: 'आपने पंजे से पैसे माँगे थे… और पैसे आए, पापा की मौत से।', gap: 0.3 },
  { id: 'ashes', text: 'पापा की अस्थियाँ अभी घर में रखी थीं। तेरहवीं के बाद, गंगा जानी थीं।', gap: 0.3 },
  { id: 'wake', text: 'बारहवीं रात, मम्मी ने आपको झकझोरकर उठाया।', gap: 0.2 },
  { id: 'mom1', text: 'पंजा कहाँ है? पंजा!', voice: 'mom', gap: 0.2 },
  { id: 'mom2', text: 'उन्हें वापस बुला… अभी!', voice: 'mom', gap: 0.4 },
  { id: 'face', text: 'आपको याद था… अस्पताल में पापा का चेहरा तक नहीं दिखाया गया था।', gap: 0.3 },
  { id: 'ash', text: 'और अब तो… बस राख बची थी।', gap: 0.3 },
  { id: 'what', text: 'तो जो लौटेगा… वो कैसा होगा?', gap: 0.5 },
  { id: 'mom3', text: 'मुझे फ़र्क़ नहीं पड़ता… माँग!', voice: 'mom', gap: 0.4 },
  { id: 'wish', text: 'काँपते हाथों से आपने कहा— पापा को वापस ले आओ।', gap: 0.3 },
  { id: 'finger', text: 'पंजा फिर ऐंठा… और दूसरी उँगली मुड़ गई।', gap: 0.5 },
  { id: 'nothing', text: 'पर… कुछ नहीं हुआ।', gap: 0.4 },
  { id: 'candle', text: 'मोमबत्ती बुझ गई। मम्मी खिड़की पर खड़ी रहीं… घंटों।', gap: 0.3 },
  { id: 'ghat', text: 'श्मशान घाट… यहाँ से बस दो किलोमीटर था।', gap: 0.5 },
  { id: 'lights', text: 'ढाई बजे, श्मशान की तरफ़ से… बत्तियाँ एक-एक करके बुझने लगीं।', gap: 0.3 },
  { id: 'dogs', text: 'कुत्ते रोने लगे… फिर एकदम चुप।', gap: 1.0 },
  { id: 'knock', text: 'ठक… ठक-ठक।', silent: true, dur: 2.2, gap: 0.3 },
  { id: 'mom4', text: 'तेरे पापा!', voice: 'mom', gap: 0.3 },
  { id: 'sting', text: 'पर चिता को आग… आपने ख़ुद दी थी।', gap: 0.6 },
  { id: 'closing', text: '…और ये कहानी अभी ख़त्म नहीं हुई।', gap: 0.4 },
  { id: 'ask', text: 'आप दरवाज़ा खोलते?\n1 = हाँ, पापा हैं\n2 = कभी नहीं', silent: true, nosub: true, dur: 3.8, gap: 0 },
];
const K = prepLines(LINES);

function heldPaw(c, t, x, y, s, o = {}) {
  const sk = AARAV_B.skin;
  c.save(); c.lineCap = 'round';
  for (const [col, w] of [[INK, s * 0.5], [TEAL, s * 0.44]]) { c.beginPath(); c.moveTo(x + s * 0.5, H + 60); c.quadraticCurveTo(x + s * 0.3, y + s * 0.9, x, y + s * 0.35); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
  c.restore();
  paw(c, x, y, s, { up: o.up, t, writhe: o.writhe, rot: o.rot || 0 });
  cel(c, () => ell(c, x, y + s * 0.08, s * 0.2, s * 0.17), sk, S(sk, 0.4), [s * 0.03, 0], 2.2);
  for (let i = 0; i < 3; i++) cel(c, () => ell(c, x - s * 0.13 + i * s * 0.12, y - s * 0.02, s * 0.06, s * 0.09), sk, S(sk, 0.4), [2, 0], 1.8);
}
const tCurl = L => W_(L, 'finger', 'मुड़', 2.2) - 0.25;
const counter = (t, L) => [1, curl(t, tCurl(L), 0.5), 0];
// the three knocks of the silent "ठक… ठक-ठक" line (Papa's knock)
const knockTimes = L => [0.15, 0.95, 1.3].map(d => L.a('knock') + d);
const pulse = (t, ts, k = 12) => ts.reduce((m, tk) => Math.max(m, t >= tk ? Math.exp(-(t - tk) * k) : 0), 0);

// ---------------------------------------------------------------- scenes
function sHook(c, t, L) {
  c.save(); view(c, { z: lerp(1.0, 1.1, E(t, 0, L.b('hook') + 0.5, ease.sine)), x: 280, y: 520 });
  shelfClose(c, t, { paw: [1, 1, 0] });
  c.restore();
  const out = 1 - seg(t, 3.4, 3.8);
  if (out > 0) { c.save(); c.globalAlpha = out; title(c, 'जलाए हुए को', 270, 200, 46, { col: '#ffffff', max: 470 }); title(c, 'वापस मत बुलाना', 270, 262, 52, { col: CORAL, max: 470 }); c.restore(); }
}
function sRecap(c, t, L) {
  const tm = W_(L, 'recap', 'मौत', 2.6) - 0.3;
  if (t < tm) { c.save(); view(c, { z: 1.15, x: 330, y: 480 }); chequeClose(c, t, { hl: 1 }); c.restore(); }
  else { c.fillStyle = '#06080e'; c.fillRect(0, 0, W, H); glow(c, 270, 420, 400, '#9fb8ff', 0.2); paw(c, 270, 760, 400, { up: [1, 1, 0], t }); vignette(c, 0.6); }
  if (t < L.a('recap') + 0.25) { const k = 1 - seg(t, L.a('recap') - 0.15, L.a('recap') + 0.25); c.fillStyle = `rgba(255,255,255,${0.25 * k})`; c.fillRect(0, 0, W, H); }   // a flash: a memory
}
function sAshes(c, t, L) {
  const a = L.a('ashes');
  c.save(); view(c, { z: lerp(1.15, 1.6, E(t, a - 0.2, L.b('ashes') + 0.3, ease.inOut)), x: 255, y: 420 });
  frontRoom(c, t, { shrine: true, fire: 0, angithi: false, diya: 0.8 + 0.2 * Math.sin(t * 3) });
  c.restore();
  dark(c, 0.6, [[230, 380, 260, AMBER, 0.6]]); vignette(c, 0.6);
  // days passing: the diya goes out and is lit again (a soft flicker cut)
  const fl = Math.max(0, Math.sin((t - a) * 2.2)) > 0.97 ? 0.5 : 0; if (fl) { c.fillStyle = `rgba(0,0,0,${fl})`; c.fillRect(0, 0, W, H); }
}
function sWake(c, t, L) {
  const t2 = L.a('mom2'), shake = Math.exp(-Math.max(0, t - L.a('wake') - 0.6) * 3) * (t > L.a('wake') + 0.6 ? 1 : 0);
  bedroomBg(c, t);
  // Mummy, over you, from below: wild-eyed; on "वापस बुला" she pushes the paw into your hand
  const f = keys([[L.a('wake'), X('stunned', { lookX: 0, lookY: 0.6, tears: 0.3 })], [L.a('mom1'), X('frustrated', { lookX: 0.6, lookY: 0.3, tears: 0.4 }), 0.2], [t2, X('frustrated', { lookX: 0, lookY: 0.7, tears: 0.6 }), 0.3]], t);
  const id = t < L.a('mom1') ? null : t < t2 ? 'mom1' : 'mom2';
  mummy(c, { x: 270 + Math.sin(t * 40) * 5 * shake, y: 330, s: 300, t, yaw: id === 'mom1' ? Math.sin(t * 5) * 0.4 : 0.05, pitch: -0.25, face: f, open: id ? talk(t, L, id) : 0, blink: 0 });
  if (t > t2 - 0.2) { const k = E(t, t2 - 0.2, t2 + 0.4, ease.out); heldPaw(c, t, lerp(360, 300, k), lerp(1100, 760, k), 220, { up: [1, 1, 0] }); }
  dark(c, 0.45, [[380, 300, 300, '#9fb8ff', 0.25]]); vignette(c, 0.6);
}
function sFace(c, t, L) {
  const a = L.a('face');
  corridorMemory(c, t, E(t, a + 0.3, L.b('face'), ease.inOut));
  c.fillStyle = 'rgba(255,255,255,0.05)'; c.fillRect(0, 0, W, H);
}
function sAsh(c, t, L) {
  const tw = L.a('what');
  if (t < tw - 0.1) { c.save(); view(c, { z: lerp(1.0, 1.7, E(t, L.a('ash') - 0.2, tw, ease.inOut)), x: 330, y: 560 }); shelfClose(c, t, {}); c.restore(); return; }
  // your face, lit by the diya from below
  sky(c, '#100c10', '#040306');
  bust(c, AARAV_B, { x: 270, y: 380, s: 300, t, yaw: -0.1, pitch: 0.1, face: X('neutral', { lookX: -0.3, lookY: 0.4, lidL: 1.05, lidR: 1.05, browIn: 0.5, browL: 0.3, browR: 0.3, smile: -0.2 }), blink: blink(t, 3) });
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = lin(c, 0, 150, 0, 960, [[0, 'rgba(30,24,40,1)'], [0.6, 'rgba(160,120,90,1)'], [1, 'rgba(255,220,170,1)']]); c.fillRect(0, 0, W, H); c.restore();
  glow(c, 270, 960, 420, AMBER, 0.4 * flick(t)); vignette(c, 0.6);
}
function sMom3(c, t, L) {
  bedroomBg(c, t);
  const f = X('frustrated', { lookX: 0, lookY: 0.1, tears: 0.7, browIn: 1 });
  c.save(); cam(c, { z: lerp(1.05, 1.18, E(t, L.a('mom3'), L.b('mom3'))), x: 270, y: 400 });
  mummy(c, { x: 270, y: 380, s: 330, t, yaw: 0, pitch: 0.02, tilt: Math.sin(t * 14) * 0.01, face: f, open: talk(t, L, 'mom3'), blink: 0 });
  c.restore();
  dark(c, 0.45, [[100, 860, 360, AMBER, 0.5]]); vignette(c, 0.6);
}
function sWish(c, t, L) {
  const tf = L.a('finger'), tn = L.a('nothing'), tc = tCurl(L);
  if (t < tf - 0.1) {   // the paw raised in your trembling hand
    bedroomBg(c, t); diya(c, 80, 820, 22, t, 1);
    bust(c, AARAV_B, { x: 190, y: 400, s: 270, t, yaw: 0.35, pitch: -0.05, face: X('neutral', { lookX: 0.5, lookY: -0.4, lidL: 0.9, lidR: 0.9, browIn: 0.6, tears: 0.3 }), blink: blink(t, 3) });
    heldPaw(c, t, 380 + Math.sin(t * 24) * 3, 560, 190, { up: [1, 1, 0], rot: 0.05 });
    dark(c, 0.45, [[90, 760, 360, AMBER, 0.5]]); vignette(c, 0.6); return;
  }
  // the paw, close: the second finger curls; then nothing, silence
  c.fillStyle = '#06080e'; c.fillRect(0, 0, W, H);
  glow(c, 120, 900, 500, AMBER, 0.25 * flick(t));
  const sh = clamp((impact(t, tc + 0.4, 0.25) - 1) * 6);
  c.save(); c.translate(Math.sin(t * 70) * 4 * sh, 0);
  paw(c, 270, 760, 420, { up: [1, curl(t, tc, 0.5), 0], t, writhe: t < tn ? 0.6 * (1 - seg(t, tc + 0.4, tc + 0.8)) : 0 });
  c.restore();
  vignette(c, 0.6);
}
function sCandle(c, t, L) {
  const a = L.a('candle'), out = W_(L, 'candle', 'बुझ', 0.8);
  bedroomBg(c, t);
  // Mummy at the window, a silhouette against the moonlight; the candle on the sill goes out, a curl of smoke
  mummyFull(c, t, 410, 760, 470, { flip: 1, look: [1, -0.2], expr: 'lonely', pose: { lean: 0.02 } });
  const on = 1 - seg(t, out, out + 0.15);
  cel(c, () => rr(c, 96, 700, 16, 40, 3), '#efe6d0', '#cdbf9e', [3, 0], 1.6);
  if (on > 0) { c.save(); c.globalAlpha = on; ell(c, 104, 688, 5, 11); c.fillStyle = '#ffd36a'; c.fill(); c.restore(); glow(c, 104, 690, 300, AMBER, 0.5 * on * flick(t)); }
  else { c.strokeStyle = 'rgba(200,200,210,0.4)'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 20; i++) { const y = 690 - i * 8 - (t - out) * 20, x = 104 + Math.sin(i * 0.6 + t * 2) * 6 * i / 10; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  dark(c, lerp(0.65, 0.3, on), [[104, 690, 260, AMBER, 0.4 * on]]);
  vignette(c, 0.65);
}
function sGhat(c, t, L) {
  const a = L.a('ghat'), tl = W_(L, 'lights', 'बत्तियाँ', 2.0) - 0.2, td = L.a('dogs');
  // the lamps die from far (0) to near (6), one by one, starting on "बत्तियाँ"
  const lights = i => { const at = tl + i * 0.55; const fl = t > at - 0.3 && t < at ? (noise1(t * 30 + i) > 0 ? 1 : 0.2) : 1; return t < at ? fl : 0; };
  c.save(); view(c, { z: lerp(1.0, 1.12, E(t, a, L.b('dogs'), ease.sine)), x: 270, y: 480 });
  roadSet(c, t, lights, { ghat: 1 });
  c.restore();
  if (t > td) { const k = seg(t, td, td + 1.4); c.fillStyle = `rgba(0,0,0,${0.35 * k})`; c.fillRect(0, 0, W, H); }
}
function sKnock(c, t, L) {
  const ts = knockTimes(L), kn = pulse(t, ts), t4 = L.a('mom4');
  if (t < t4 - 0.1) {   // the front door, from inside, in the dark: it shudders on each knock
    c.save(); view(c, { z: 1.55 + 0.03 * kn, x: 418, y: 430 });
    frontRoom(c, t, { shake: kn, angithi: false, shrine: true, diya: 0 });
    c.restore();
    dark(c, 0.75, [[418, 620, 160, '#9fb8ff', 0.3]]); vignette(c, 0.7);
    return;
  }
  // Mummy: her face lights up; she turns to run
  bedroomBg(c, t);
  const f = X('grin', { lookX: 0.8, lookY: 0, tears: 0.6, smile: 0.6 });
  mummy(c, { x: 260, y: 380, s: 300, t, yaw: lerp(0.1, 0.6, E(t, t4 + 0.4, t4 + 1)), pitch: 0, face: f, open: talk(t, L, 'mom4'), blink: 0 });
  dark(c, 0.5, [[420, 500, 300, '#9fb8ff', 0.2]]); vignette(c, 0.6);
}
function sSting(c, t, L) {
  const a = L.a('sting'), back = W_(L, 'sting', 'आपने', 1.4) + 0.6;
  if (t < back) { pyreMemory(c, t, 1); const fl = 1 - seg(t, a - 0.15, a + 0.2); if (fl > 0) { c.fillStyle = `rgba(255,255,255,${0.5 * fl})`; c.fillRect(0, 0, W, H); } return; }
  c.save(); view(c, { z: 1.6, x: 418, y: 430 }); frontRoom(c, t, { angithi: false, shrine: true, diya: 0 }); c.restore();
  dark(c, 0.8, [[418, 620, 160, '#9fb8ff', 0.3]]); vignette(c, 0.7);
}
function sEnd(c, t, L) {
  const a = L.a('closing');
  c.fillStyle = '#040508'; c.fillRect(0, 0, W, H);
  const k = seg(t, a - 0.1, a + 0.6) * (1 - seg(t, L.b('closing') - 0.1, L.b('closing') + 0.5));
  if (k > 0) { c.save(); c.globalAlpha = k; glow(c, 270, 470, 260, AMBER, 0.18); paw(c, 270, 620, 260, { up: [1, 0, 0], t, writhe: 0.05 }); c.restore(); }
}
const SCENES = [['hook', sHook], ['recap', sRecap], ['ashes', sAshes], ['wake', sWake], ['face', sFace], ['ash', sAsh], ['mom3', sMom3], ['wish', sWish], ['candle', sCandle], ['ghat', sGhat], ['knock', sKnock], ['sting', sSting], ['closing', sEnd]];

// ---------------------------------------------------------------- the reel
const wS = (s, id, word, fb) => wordAt(s.lines[K[id]], word, fb);
const at = (s, id) => s.lines[K[id]].a;
export default {
  ...BASE,
  slug: 'monkeys-paw-2', title: 'वापस मत बुलाना…',
  ambience: tl => { const Sh = tl.at(0), T = Sh.start, a = id => T + Sh.lines[K[id]].a; return [
    { type: 'drone', from: 0, to: tl.total, gain: 0.42 }, { type: 'night', from: 0, to: a('dogs'), gain: 0.3 },
    { type: 'room', from: 0, to: tl.total, gain: 0.25 }, { type: 'wind', from: a('ghat'), to: a('dogs') + 1.5, gain: 0.4 }]; },
  cover: 25.2,   // the push-in on the urn and Papa's photo (no in-scene text)
  shots: [
    { id: 'p2', min: 0, lead: 0.1, tail: 0.5, gap: 0.05, oneTake: { tighten: 0.45 },
      vo: LINES,
      sfx: [
        [0.04, 'impact', { gain: 0.35 }], [0.14, 'knock', { gain: 0.55, f: 120 }],                       // the signature
        [s => at(s, 'recap') - 0.1, 'glitch', { gain: 0.4 }], [s => wS(s, 'recap', 'मौत', 2.6) - 0.3, 'crack', { gain: 0.3 }],
        [s => at(s, 'wake') + 0.5, 'thud', { gain: 0.4 }],
        [s => at(s, 'mom1'), 'scrape', { dur: 0.6, gain: 0.2 }],
        [s => at(s, 'face'), 'creak', { dur: 1.6, gain: 0.25 }],
        [s => at(s, 'what'), 'drone', { dur: 3, gain: 0.25 }],
        [s => wS(s, 'wish', 'वापस', 2.6), 'whisper', { dur: 1.5, gain: 0.07 }],
        [s => at(s, 'finger'), 'creak', { dur: 0.8, gain: 0.3 }], [s => wS(s, 'finger', 'मुड़', 2.2) - 0.2, 'crack', { gain: 0.6 }], [s => wS(s, 'finger', 'मुड़', 2.2) + 0.15, 'impact', { gain: 0.3 }],
        [s => wS(s, 'candle', 'बुझ', 0.8), 'whoosh', { gain: 0.1, f: 800, f2: 300, dur: 0.4 }],
        ...[0, 1, 2, 3, 4, 5, 6].map(i => [s => wS(s, 'lights', 'बत्तियाँ', 2.0) - 0.2 + i * 0.55, 'tap', { gain: 0.25, f: 1200 }]),
        [s => at(s, 'dogs'), 'howl', { dur: 2.2, gain: 0.1, f: 460 }], [s => at(s, 'dogs') + 0.4, 'howl', { dur: 1.8, gain: 0.07, f: 380 }],
        ...[0.15, 0.95, 1.3].map(d => [s => at(s, 'knock') + d, 'knock', { gain: 0.95, f: 115 }]),   // Papa's knock: ठक… ठक-ठक
        [s => at(s, 'sting') - 0.1, 'impact', { gain: 0.75 }], [s => at(s, 'sting') - 0.1, 'stinger', { gain: 0.4, root: 37 }],
        [s => at(s, 'closing') - 0.2, 'drone', { dur: 3, gain: 0.25 }],
        [s => at(s, 'ask'), 'pop', { f: 520, gain: 0.2 }],
      ],
      draw: makeSequence(K, SCENES, { part: 2, next: 'आख़िरी भाग • कल रात 9 बजे', counter }) },
  ],
};
export { LINES, K };
