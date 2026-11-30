// बंदर का पंजा — भाग 3/3 ("आख़िरी ख़्वाहिश"). Adapted from W.W. Jacobs, "The Monkey's Paw" (1902, public domain).
// Script: tools/psych-reels/scripts/monkeys-paw.md (Part 3). Payoffs: the empty urn, ash under the door, Papa's knock
// decaying, Mishra's "मत पूछो" (now understood), the third wish "शांति", the urn full again; loop to Part 1's hook
// ("इस बार… आपने उसे जलने दिया"); sting: a stranger digs the paw out of the ash, and all three fingers stand up again.
// Make it:  node make.mjs --reel=paw3      (stills only: --stills=1,8,16,24,32,40,48,56,64,72,80)
import { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, rr, ell, circ, poly, title, cam, cel, S, impact, bust, X, keys, blink, INK, sky,
  CORAL, AMBER, TEAL, FIRE, AARAV_B, MUMMY, mummy, W_, pop, talk, view, prepLines, mishra, mummyFull,
  paw, curl, glow, dark, vignette, flick, ashPuff, frontRoom, urn, angithiClose, boltClose, gapClose, urnInside, shelfClose, bedroomBg, ashHeap, diya, makeSequence, BASE, wordAt } from '../paw.mjs';

// ---------------------------------------------------------------- the script (part 3)
const LINES = [
  { id: 'hook', text: 'पापा की राख घर के अंदर थी… और उनकी दस्तक, बाहर।', gap: 0.3 },
  { id: 'knock1', text: 'ठक… ठक-ठक।', silent: true, dur: 1.6, gap: 0.2 },
  { id: 'run', text: 'मम्मी सीढ़ियाँ उतरकर दौड़ीं—', gap: 0.1 },
  { id: 'mom1', text: 'आ रही हूँ जी!', voice: 'mom', gap: 0.2 },
  { id: 'bolt', text: 'नीचे की चिटकनी खुल गई… ऊपर वाली तक, हाथ नहीं पहुँचा।', gap: 0.3 },
  { id: 'stool', text: 'वो स्टूल घसीटने लगीं।', gap: 0.3 },
  { id: 'kalash', text: 'तभी आपकी नज़र, अस्थि-कलश पर गई। ढक्कन खुला था।', gap: 0.7 },
  { id: 'empty', text: 'कलश… ख़ाली था।', gap: 0.6 },
  { id: 'knock2', text: 'दस्तक फिर हुई… धीमी, भारी। जैसे कोई अपनी ही दस्तक भूल रहा हो।', gap: 0.3 },
  { id: 'under', text: 'और दरवाज़े के नीचे से… राख अंदर आने लगी।', gap: 0.4 },
  { id: 'paw', text: 'पंजा! वो कहीं गिर गया था।', gap: 0.2 },
  { id: 'search', text: 'आप अँधेरे में फ़र्श टटोलने लगे।', gap: 0.3 },
  { id: 'mom2', text: 'बस एक मिनट जी… खोलती हूँ!', voice: 'mom', gap: 0.3 },
  { id: 'recall', text: 'तभी मिश्रा अंकल की आवाज़ याद आई—', gap: 0.15 },
  { id: 'echo', text: 'इसके पहले मालिक ने तीसरी ख़्वाहिश में क्या माँगा… मत पूछो।', voice: 'mishra', gap: 0.5, fx: { lowpass: 2200, wet: 0.7, gain: 1.1 } },
  { id: 'know', text: 'अब आप समझ गए… क्यों।', gap: 0.6 },
  { id: 'found', text: 'पंजा मिला। आख़िरी उँगली… अब भी खड़ी थी।', gap: 0.3 },
  { id: 'slide', text: 'ऊपर, चिटकनी सरकने लगी।', gap: 0.3 },
  { id: 'eyes', text: 'आपने आँखें बंद कीं, और कहा—', gap: 0.2 },
  { id: 'wish3', text: 'पापा को… शांति दे दो।', gap: 0.9 },
  { id: 'stop', text: 'दस्तक रुक गई।', gap: 0.6 },
  { id: 'open', text: 'दरवाज़ा खुला। गली ख़ाली थी… बस एक बत्ती, टिमटिमाती हुई।', gap: 0.4 },
  { id: 'prints', text: 'दहलीज़ पर राख के पैरों के निशान थे… जिन्हें हवा उड़ा ले गई।', gap: 0.4 },
  { id: 'full', text: 'अंदर, कलश फिर से भरा था। ढक्कन बंद।', gap: 0.4 },
  { id: 'mom3', text: 'आप फिर चले गए जी…', voice: 'mom', gap: 0.8 },
  { id: 'burn', text: 'उस रात, आपने पंजा फिर अंगीठी में फेंका।', gap: 0.3 },
  { id: 'loop', text: 'इस बार… आपने उसे जलने दिया।', gap: 0.6 },
  { id: 'dump', text: 'सुबह, कूड़े के ढेर पर… कोई राख कुरेद रहा था।', gap: 0.4 },
  { id: 'reset', text: 'पंजे की तीनों उँगलियाँ… फिर से खड़ी थीं।', gap: 0.6 },
  { id: 'closing', text: '…और ये कहानी अभी ख़त्म नहीं हुई।', gap: 0.4 },
  { id: 'ask', text: 'पंजा अब आपके हाथ में है…\nपहली ख़्वाहिश क्या माँगेंगे?\nकमेंट करें 👇', silent: true, nosub: true, dur: 4.0, gap: 0 },
];
const K = prepLines(LINES);

const tLast = L => W_(L, 'wish3', 'शांति', 1.0) + 0.2;
const tReset = L => W_(L, 'reset', 'उँगलियाँ', 1.2) - 0.2;
const reset = (t, L, i) => E(t, tReset(L) + 0.5 + i * 0.45, tReset(L) + 0.85 + i * 0.45, ease.back);
const counter = (t, L) => t < L.a('dump') ? [curl(t, tLast(L), 0.5), 0, 0] : [reset(t, L, 0), reset(t, L, 1), reset(t, L, 2)];
const pulse = (t, ts, k = 12) => ts.reduce((m, tk) => Math.max(m, t >= tk ? Math.exp(-(t - tk) * k) : 0), 0);
const knock1 = L => [0.1, 0.8, 1.1].map(d => L.a('knock1') + d);
const knock2 = L => [0.3, 1.5, 2.2].map(d => L.a('knock2') + d);   // slower, broken: ठक…… ठक… ठक

// ---------------------------------------------------------------- scenes
function doorWide(c, t, o = {}, z = 1.55) {
  c.save(); view(c, { z, x: 418, y: 430 });
  frontRoom(c, t, { angithi: false, shrine: true, diya: 0.6, ...o });
  if (o.mummy) o.mummy();
  c.restore();
}
function sHook(c, t, L) {
  const kn = pulse(t, [0.25, 1.05, 1.4, ...knock1(L)]);
  doorWide(c, t, { shake: kn, ash: 0.4 + kn }, lerp(1.5, 1.6, seg(t, 0, 4)));
  dark(c, 0.7, [[418, 620, 180, '#9fb8ff', 0.3]]);
  // the urn in the foreground, lit by the diya
  c.save(); c.translate(0, 0); urn(c, 130, 900, 150, {}); diya(c, 40, 900, 16, t, 1); c.restore();
  glow(c, 120, 820, 240, AMBER, 0.3 * flick(t));
  vignette(c, 0.6);
  const out = 1 - seg(t, 3.4, 3.8);
  if (out > 0) { c.save(); c.globalAlpha = out; title(c, 'राख अंदर…', 270, 210, 50, { col: '#ffffff', max: 470 }); title(c, 'दस्तक बाहर', 270, 276, 56, { col: CORAL, max: 470 }); c.restore(); }
}
function sRun(c, t, L) {
  const a = L.a('run'), t1 = L.a('mom1');
  c.save(); view(c, { z: 1.15, x: 300, y: 480 });
  frontRoom(c, t, { angithi: false, shrine: true, diya: 0.6, shake: pulse(t, knock1(L)) });
  const k = E(t, a - 0.1, t1 + 0.6, ease.inOut), x = lerp(60, 330, k), y = k < 0.5 ? lerp(300, 640, k * 2) : 640;
  mummyFull(c, t, x, y, 300, { walk: k > 0 && k < 1 ? 1 : 0, run: true, expr: 'happy', look: [1, 0] });
  c.restore();
  dark(c, 0.6, [[230, 380, 260, AMBER, 0.4], [418, 620, 160, '#9fb8ff', 0.3]]); vignette(c, 0.6);
}
function sBolt(c, t, L) {
  const a = L.a('bolt'), up = W_(L, 'bolt', 'ऊपर', 1.8) - 0.15, ts = L.a('stool');
  if (t < up) { c.save(); view(c, { z: 1.0, x: 270, y: 480 }); boltClose(c, t, { k: E(t, a + 0.2, a + 0.8), hand: true }); c.restore(); return; }
  if (t < ts - 0.1) {   // the top bolt, out of reach: her fingertips strain below it
    const reach = 0.5 + 0.5 * Math.sin(t * 6);
    boltClose(c, t, { k: 0, shake: 0.3 });
    c.save(); c.translate(0, 200 - reach * 30); for (let i = 0; i < 4; i++) cel(c, () => ell(c, 220 + i * 18, 640 - Math.abs(i - 1.5) * 6, 10, 22, 0.1), MUMMY.skin, S(MUMMY.skin, 0.4), [2, 0], 2); c.restore();
    return;
  }
  // she drags the stool to the door
  const k = E(t, ts, L.b('stool') + 0.4);
  doorWide(c, t, { stool: lerp(250, 380, k), mummy: () => mummyFull(c, t, lerp(210, 340, k), 640, 300, { walk: k > 0 && k < 1 ? 0.6 : 0, expr: 'sad', look: [1, 0], pose: { lean: 0.15, armF: [0.6, 0.3] } }) }, 1.2);
  dark(c, 0.6, [[418, 620, 160, '#9fb8ff', 0.3]]); vignette(c, 0.6);
}
function sKalash(c, t, L) {
  const a = L.a('kalash'), sh = W_(L, 'kalash', 'अस्थि', 1.4) - 0.2, te = L.a('empty');
  if (t < sh) {   // you, on the stairs, turn
    bedroomBg(c, t);
    bust(c, AARAV_B, { x: 270, y: 400, s: 290, t, yaw: lerp(0.5, -0.35, E(t, a, sh)), pitch: 0.05, face: X('neutral', { lookX: lerp(0.6, -0.8, E(t, a, sh)), lidL: 1.05, lidR: 1.05, browIn: 0.4 }), blink: blink(t, 3) });
    dark(c, 0.5); vignette(c, 0.6); return;
  }
  if (t < te - 0.1) { c.save(); view(c, { z: lerp(1.0, 1.9, E(t, sh, te, ease.inOut)), x: 330, y: 520 }); shelfClose(c, t, { urnOpen: true, diya: 0.7, trail: true }); c.restore(); return; }
  // inside the urn: empty (snap)
  c.save(); view(c, { z: impact(t, te, 0.25) * lerp(1.2, 1.05, seg(t, te, te + 1.5)), x: 270, y: 470 }); urnInside(c, t); c.restore();
  const fl = Math.exp(-Math.max(0, t - te) * 5) * (t >= te ? 1 : 0);
  if (fl > 0.01) { c.fillStyle = rad(c, W / 2, H / 2, 120, 560, [[0, 'rgba(239,111,94,0)'], [1, `rgba(239,111,94,${0.5 * fl})`]]); c.fillRect(0, 0, W, H); }
}
function sKnock2(c, t, L) {
  const tu = L.a('under'), kn = pulse(t, knock2(L), 7);
  if (t < tu - 0.1) { doorWide(c, t, { shake: kn * 1.4, ash: 0.3 + kn }, 1.7 + 0.04 * kn); dark(c, 0.72, [[418, 620, 180, '#9fb8ff', 0.3]]); vignette(c, 0.65); return; }
  const k2 = pulse(t, [tu + 0.6, tu + 1.8], 6);
  gapClose(c, t, { ash: seg(t, tu, L.b('under') + 0.6), push: k2 * 1.2 });
}
function torchFloor(c, t, aim, o = {}) {   // the floor in the dark, a phone torch's cone from the bottom right
  c.fillStyle = '#05060a'; c.fillRect(0, 0, W, H);
  const [ax, ay] = aim;
  c.save(); c.beginPath(); c.moveTo(560, 1000); c.lineTo(ax - 170, ay - 90); c.quadraticCurveTo(ax, ay - 160, ax + 170, ay - 40); c.closePath(); c.clip();
  c.fillStyle = lin(c, 0, 300, 0, H, [[0, '#4a4038'], [1, '#6a5c50']]); c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 2; for (const y of [380, 470, 590, 750]) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  // table legs, a chappal, the paw under the table (when found)
  for (const x of [120, 420]) cel(c, () => rr(c, x, 120, 22, 360, 4), '#4a3020', '#301c10', [4, 0], 2);
  cel(c, () => ell(c, 330, 640, 46, 18, 0.2), '#3a3a44', '#2a2a30', [3, 0], 2);
  if (o.paw) paw(c, 250, 600, 240, { up: [1, 0, 0], rot: -1.2, t, writhe: o.writhe });
  c.restore();
  glow(c, ax, ay - 40, 200, '#e8f0ff', 0.25);
}
function sSearch(c, t, L) {
  const tm = L.a('mom2');
  if (t < tm - 0.1) { const ph = t * 1.6; torchFloor(c, t, [270 + Math.sin(ph) * 160, 520 + Math.cos(ph * 0.7) * 60]); vignette(c, 0.6); return; }
  // Mummy on the stool, reaching up to the top bolt
  doorWide(c, t, { stool: 380, shake: 0.2 * Math.abs(Math.sin(t * 3)), mummy: () => mummyFull(c, t, 380, 570, 300, { expr: 'happy', look: [1, -0.6], pose: { armF: [2.6, 0.2], armB: [2.4, 0.3], headTilt: -0.2 } }) }, 1.35);
  dark(c, 0.6, [[418, 620, 160, '#9fb8ff', 0.3]]); vignette(c, 0.6);
}
function sRecall(c, t, L) {
  const tk = L.a('know');
  if (t < tk - 0.1) {   // the memory: Mishra by the fire, looking away (desaturated)
    sky(c, '#141016', '#060508'); glow(c, 80, 900, 560, FIRE, 0.4);
    mishra(c, { x: 270, y: 390, s: 320, t, yaw: -0.4, pitch: 0.25, tilt: 0.02, face: X('neutral', { lookX: -0.9, lookY: 0.5, lidL: 0.6, lidR: 0.6, browIn: 0.4, smile: -0.25 }), open: talk(t, L, 'echo') * 0.8, blink: blink(t, 8) });
    c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = 'rgba(128,128,128,0.75)'; c.fillRect(0, 0, W, H); c.restore();
    const fl = 1 - seg(t, L.a('recall') - 0.15, L.a('recall') + 0.3); if (fl > 0) { c.fillStyle = `rgba(255,255,255,${0.4 * fl})`; c.fillRect(0, 0, W, H); }
    vignette(c, 0.7); return;
  }
  // you understand: your face in the torchlight
  sky(c, '#06070c', '#020204');
  bust(c, AARAV_B, { x: 270, y: 380, s: 300, t, yaw: 0.15, pitch: 0.2, face: X('neutral', { lookX: 0.2, lookY: 0.6, lidL: 0.8, lidR: 0.8, browIn: 0.7, browL: 0.4, browR: 0.4, smile: -0.3, tears: 0.4 }), blink: blink(t, 3) });
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = lin(c, W, 900, 0, 100, [[0, 'rgba(240,245,255,1)'], [0.6, 'rgba(90,96,120,1)'], [1, 'rgba(20,20,30,1)']]); c.fillRect(0, 0, W, H); c.restore();
  vignette(c, 0.6);
}
function sFound(c, t, L) {
  const ts = L.a('slide');
  if (t < ts - 0.1) { torchFloor(c, t, [250, 520], { paw: true, writhe: 0.1 }); vignette(c, 0.6); return; }
  boltClose(c, t, { k: E(t, ts, L.b('slide') + 1.5), hand: true });
}
function sWish(c, t, L) {
  const tw = L.a('wish3'), tl = tLast(L), tst = L.a('stop');
  if (t < tw - 0.1) {
    sky(c, '#06070c', '#020204');
    bust(c, AARAV_B, { x: 270, y: 380, s: 310, t, yaw: 0.05, pitch: 0.1, face: X('neutral', { lidL: 0.05, lidR: 0.05, browIn: 0.6, tears: 0.5, smile: -0.1 }), blink: 0 });
    c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = lin(c, W, 900, 0, 100, [[0, 'rgba(240,245,255,1)'], [0.6, 'rgba(90,96,120,1)'], [1, 'rgba(20,20,30,1)']]); c.fillRect(0, 0, W, H); c.restore();
    vignette(c, 0.6); return;
  }
  if (t < tst - 0.1) {   // the last finger curls
    c.fillStyle = '#06080e'; c.fillRect(0, 0, W, H); glow(c, 270, 520, 420, '#e8f0ff', 0.12);
    const sh = clamp((impact(t, tl + 0.4, 0.25) - 1) * 6);
    c.save(); c.translate(Math.sin(t * 70) * 4 * sh, 0); paw(c, 270, 760, 420, { up: [curl(t, tl, 0.6), 0, 0], t }); c.restore();
    vignette(c, 0.6); return;
  }
  // the knocking stops: the door, still
  doorWide(c, t, { stool: 380, mummy: () => mummyFull(c, t, 380, 570, 300, { expr: 'surprised', look: [1, -0.4], pose: { armF: [2.6, 0.2], armB: [1.2, 0.3] } }) }, 1.35);
  dark(c, 0.65, [[418, 620, 160, '#9fb8ff', 0.3]]); vignette(c, 0.65);
}
function sOpen(c, t, L) {
  const a = L.a('open'), tp = L.a('prints');
  if (t < tp - 0.1) {   // the door swings open: an empty gali, one flickering streetlight; Mummy on the stool
    const op = E(t, a - 0.1, a + 1.2, ease.out);
    doorWide(c, t, { stool: 380, open: op, flicker: true, mummy: () => mummyFull(c, t, 380, 570, 300, { expr: 'surprised', look: [1, 0], pose: { armF: [0.4, 0.3], armB: [0.3, 0.3] } }) }, lerp(1.35, 1.2, op));
    dark(c, 0.5, [[418, 420, 220, '#ffd08a', 0.25 * op]]); vignette(c, 0.6); return;
  }
  // the threshold: ash footprints stopping at the doorstep; the wind lifts them away
  c.fillStyle = '#0a0e18'; c.fillRect(0, 0, W, H);
  c.fillStyle = lin(c, 0, 300, 0, 620, [[0, '#1a2234'], [1, '#2a2e3a']]); c.fillRect(0, 300, W, 330);
  cel(c, () => rr(c, -20, 620, W + 40, 60, 4), '#6a6460', '#4a4440', [0, 8], 2.4);   // the doorstep
  c.fillStyle = mix(ROOMFLOOR, '#000', 0.2); c.fillRect(0, 680, W, H - 680);
  const blow = seg(t, W_(L, 'prints', 'हवा', 2.6) - 0.2, L.b('prints') + 0.6);
  for (let i = 0; i < 5; i++) { const k = clamp(1 - blow * 1.6 + i * 0.12), x = 200 + (i % 2) * 80, y = 330 + i * 64;
    if (k <= 0) continue; c.save(); c.globalAlpha = 0.75 * k; c.translate(x + blow * 60, y); c.rotate(-0.1); c.fillStyle = '#b8b2aa'; ell(c, 0, 0, 16, 30); c.fill(); for (let j = 0; j < 5; j++) { circ(c, -12 + j * 6, -36 - Math.abs(j - 2) * 2, 4); c.fill(); } c.restore(); }
  ashPuff(c, t, 120, 600, 300, blow * 1.4, 1.4, -0.8);
  glow(c, 440, 200, 260, '#ffd08a', 0.22 * (noise1(t * 9) > -0.3 ? 1 : 0.3));
  vignette(c, 0.6);
}
const ROOMFLOOR = '#5d5048';
function sFull(c, t, L) {
  const tm = L.a('mom3');
  if (t < tm - 0.1) { c.save(); view(c, { z: lerp(1.3, 1.0, E(t, L.a('full'), tm, ease.inOut)), x: 330, y: 520 }); shelfClose(c, t, { diya: 1 }); c.restore(); return; }
  // Mummy holds the urn to her chest
  bedroomBg(c, t);
  const f = X('neutral', { lookY: 0.7, lookX: -0.1, lidL: 0.4, lidR: 0.4, tears: 0.9, browIn: 0.7, smile: -0.2 });
  mummy(c, { x: 270, y: 360, s: 300, t, yaw: 0.05, pitch: 0.25, tilt: 0.06, face: f, open: talk(t, L, 'mom3') * 0.6, blink: 0 });
  urn(c, 270, 900, 130, {});
  for (const sd of [-1, 1]) cel(c, () => ell(c, 270 + sd * 70, 820, 34, 22, sd * 0.4), MUMMY.skin, S(MUMMY.skin, 0.4), [3, 0], 2);
  dark(c, 0.4, [[150, 760, 380, AMBER, 0.5]]); vignette(c, 0.6);
}
function sBurn(c, t, L) {
  const a = L.a('burn'), dr = E(t, W_(L, 'burn', 'अंगीठी', 2.0) - 0.4, W_(L, 'burn', 'अंगीठी', 2.0) + 0.25, ease.in);
  c.save(); view(c, { z: lerp(1.02, 1.12, seg(t, a, L.b('loop') + 0.5)), x: 270, y: 560 });
  angithiClose(c, t, { drop: dr, noPaw: dr <= 0, up: [0, 0, 0], burn: lerp(0.3, 1, seg(t, L.a('loop'), L.b('loop') + 0.5)) });
  c.restore();
}
function sDump(c, t, L) {
  const tr = L.a('reset'), tz = tReset(L);
  if (t < tr - 0.1) { ashHeap(c, t, { dig: seg(t, L.a('dump'), L.b('dump') + 0.5), paw: [0, 0, 0] }); return; }
  // close: the paw in the stranger's hand; the three fingers straighten one by one (snap)
  c.fillStyle = '#2a2430'; c.fillRect(0, 0, W, H);
  glow(c, 270, 300, 500, '#e8a07a', 0.3);
  c.save(); view(c, { z: impact(t, tz + 1.4, 0.22) * 1.0, x: 270, y: 480 });
  c.save(); c.lineCap = 'round'; for (const [col, w] of [[INK, 150], ['#4a4a54', 140]]) { c.beginPath(); c.moveTo(560, 1100); c.quadraticCurveTo(420, 900, 300, 820); c.strokeStyle = col; c.lineWidth = w; c.stroke(); } c.restore();
  paw(c, 270, 780, 430, { up: [reset(t, L, 0), reset(t, L, 1), reset(t, L, 2)], t, burn: 0.6 });
  cel(c, () => ell(c, 280, 790, 90, 70), '#8a5a3e', '#6a4028', [8, 0], 2.6);
  c.restore();
  const fl = Math.exp(-Math.max(0, t - tz - 1.4) * 5) * (t >= tz + 1.4 ? 1 : 0);
  if (fl > 0.01) { c.fillStyle = rad(c, W / 2, H / 2, 120, 560, [[0, 'rgba(239,111,94,0)'], [1, `rgba(239,111,94,${0.55 * fl})`]]); c.fillRect(0, 0, W, H); }
  vignette(c, 0.55);
}
function sEnd(c, t, L) {
  const a = L.a('closing');
  c.fillStyle = '#040508'; c.fillRect(0, 0, W, H);
  const k = seg(t, a - 0.1, a + 0.6);
  if (k > 0) { c.save(); c.globalAlpha = k; glow(c, 270, 500, 300, AMBER, 0.2); paw(c, 270, lerp(900, 820, k), 460, { up: [1, 1, 1], t, writhe: 0.06, rot: 0 }); c.restore(); }   // held out to you
}
const SCENES = [['hook', sHook], ['run', sRun], ['bolt', sBolt], ['kalash', sKalash], ['knock2', sKnock2], ['paw', sSearch], ['recall', sRecall], ['found', sFound], ['eyes', sWish], ['open', sOpen], ['full', sFull], ['burn', sBurn], ['dump', sDump], ['closing', sEnd]];

// ---------------------------------------------------------------- the reel
const wS = (s, id, word, fb) => wordAt(s.lines[K[id]], word, fb);
const at = (s, id) => s.lines[K[id]].a;
export default {
  ...BASE,
  slug: 'monkeys-paw-3', title: 'आख़िरी ख़्वाहिश',
  ambience: tl => { const Sh = tl.at(0), T = Sh.start, a = id => T + Sh.lines[K[id]].a; return [
    { type: 'drone', from: 0, to: tl.total, gain: 0.42 }, { type: 'room', from: 0, to: a('open'), gain: 0.3 },
    { type: 'wind', from: a('open'), to: a('full'), gain: 0.45 }, { type: 'night', from: a('open'), to: a('burn'), gain: 0.25 },
    { type: 'fire', from: a('burn'), to: a('dump'), gain: 0.5 }, { type: 'birds', from: a('dump'), to: tl.total, gain: 0.12 }]; },
  cover: 48.9,   // the paw, close: the last finger still up, a moment before the third wish
  shots: [
    { id: 'p3', min: 0, lead: 0.1, tail: 0.5, gap: 0.05, oneTake: { tighten: 0.45 },
      vo: LINES,
      sfx: [
        [0.04, 'impact', { gain: 0.35 }],
        ...[0.25, 1.05, 1.4].map(d => [d, 'knock', { gain: 0.9, f: 115 }]),                               // the signature knock is Papa's
        ...[0.1, 0.8, 1.1].map(d => [s => at(s, 'knock1') + d, 'knock', { gain: 0.95, f: 115 }]),
        [s => at(s, 'run'), 'run', { n: 6, gain: 0.3 }],
        [s => at(s, 'bolt') + 0.3, 'lock', { gain: 0.5 }],
        [s => at(s, 'stool'), 'scrape', { dur: 1.4, gain: 0.35 }],
        [s => wS(s, 'kalash', 'ढक्कन', 2.6), 'drone', { dur: 3, gain: 0.25 }],
        [s => at(s, 'empty'), 'impact', { gain: 0.75 }], [s => at(s, 'empty'), 'stinger', { gain: 0.35, root: 37 }],
        ...[0.3, 1.5, 2.2].map(d => [s => at(s, 'knock2') + d, 'knock', { gain: 1.0, f: 95 }]),             // ठक…… ठक… ठक (broken)
        [s => at(s, 'under') + 0.6, 'whoosh', { gain: 0.15, f: 400, f2: 900 }], [s => at(s, 'under') + 1.8, 'whoosh', { gain: 0.15, f: 400, f2: 900 }],
        [s => at(s, 'paw'), 'heartbeat', { n: 6, gap: 0.6, gain: 0.45 }],
        [s => at(s, 'mom2') - 0.2, 'scrape', { dur: 0.5, gain: 0.25 }],
        [s => at(s, 'recall') - 0.1, 'glitch', { gain: 0.3 }],
        [s => at(s, 'know'), 'drone', { dur: 3, gain: 0.3 }],
        [s => at(s, 'slide'), 'scrape', { dur: 1.6, gain: 0.3 }],
        [s => wS(s, 'wish3', 'शांति', 1.0) + 0.15, 'crack', { gain: 0.65 }],
        [s => at(s, 'open') + 0.1, 'creak', { dur: 1.8, gain: 0.4 }],
        [s => at(s, 'full'), 'piano', { notes: [61, 64, 68], gap: 0.5, gain: 0.6 }],
        [s => wS(s, 'burn', 'अंगीठी', 2.0) + 0.25, 'thud', { gain: 0.45 }],
        ...[0, 1, 2].map(i => [s => wS(s, 'reset', 'उँगलियाँ', 1.2) + 0.3 + i * 0.45, 'crack', { gain: 0.55 }]),
        [s => wS(s, 'reset', 'उँगलियाँ', 1.2) + 1.2, 'impact', { gain: 0.8 }], [s => wS(s, 'reset', 'उँगलियाँ', 1.2) + 1.2, 'stinger', { gain: 0.45, root: 37 }],
        [s => at(s, 'closing') - 0.2, 'drone', { dur: 3, gain: 0.25 }],
        [s => at(s, 'ask'), 'pop', { f: 520, gain: 0.2 }],
      ],
      draw: makeSequence(K, SCENES, { part: 3, next: 'पूरी कहानी: भाग 1 • 2 • 3', counter }) },
  ],
};
export { LINES, K };
