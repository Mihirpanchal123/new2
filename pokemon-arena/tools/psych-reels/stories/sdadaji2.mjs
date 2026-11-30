// रात 3 बजे वाले दादाजी — भाग 2/3 ("3:05"). Dadaji guards the hall every night at 3; at 3:05 the main door's kundi
// rattles from outside; he coughs and switches on the light, and it stops. Nobody asks who was at the door, until the gate
// camera (planted in part 1) shows a hooded figure at the door at 3:05 every night, who looks at the window when the
// light comes on... and vanishes. Plants paid off: the gate camera, Dadi (his line, her photo); planted: his exhaustion.
// Shared pieces: dadaji.mjs.  Make it:  node make.mjs --reel=dadaji2
import { W, H, clamp, lerp, seg, ease, E, rng, mix, rgba, lin, rad, rr, ell, circ, poly, title, cam, person, cel, S, phone, impact, bust, X, keys, blink, headPt, INK, wordAt, card, bigTitle, sky, S_,
  TAU, CORAL, AMBER, TEAL, DADAJI, AARAV_B, PAPA, W_, pop, talk, view, NIGHT, DAY, LIT, PORCH, dadiPhoto, windowSet, hallSet, dadaFull, aaravFull, hooded,
  nightVision, irLight, hud, motionBox, porchSet, latchClose, kitchenBg, mummy, darkCircles, makeSequence, prepLines, BASE } from '../dadaji.mjs';

const LINES = [
  { id: 'recap', text: 'दादाजी हर रात 3 बजे हॉल में खड़े होते हैं… और कल रात, उन्होंने कैमरे को चुप रहने का इशारा किया।', gap: 0.3 },
  { id: 'doze', text: 'अब दिन भर, वो कुर्सी पर ऊँघते रहते। आँखों के नीचे, गहरे काले घेरे।', gap: 0.3 },
  { id: 'awake', text: 'आज रात, आपने तय किया… आप सोएँगे नहीं।', gap: 0.3 },
  { id: 't300', text: '3 बजे। छड़ी… एक क़दम… फिर छड़ी।', gap: 0.3 },
  { id: 'stare', text: 'वो हॉल में खड़े होकर, दरवाज़े को घूरने लगे।', gap: 0.5 },
  { id: 't305', text: '3:05…', gap: 0.4 },
  { id: 'khat', text: 'खट… खट…', silent: true, dur: 2.0, times: [0.3, 1.1], gap: 0.3 },
  { id: 'latch', text: 'मेन दरवाज़े की कुंडी… बाहर से हिल रही थी।', gap: 0.4 },
  { id: 'cough', text: 'दादाजी ज़ोर से खाँसे… और हॉल की लाइट जला दी।', gap: 0.3 },
  { id: 'stop', text: 'आवाज़… एकदम बंद।', gap: 0.5 },
  { id: 'run', text: 'आप भागकर हॉल में पहुँचे। दादाजी दरवाज़े को देखते हुए बोले…', gap: 0.2 },
  { id: 'dadi', text: 'तुम्हारी दादी भी… रात को ऐसे ही दरवाज़ा देखती थी।', voice: 'dada', gap: 0.8 },
  { id: 'argue', text: 'सुबह घर में बहस हुई। डॉक्टर को दिखाओ… किसी पंडित को बुलाओ।', gap: 0.2 },
  { id: 'nobody', text: 'पर किसी ने नहीं पूछा… कुंडी हिलाई किसने?', gap: 0.5 },
  { id: 'gate', text: 'तब आपको, गेट वाला कैमरा याद आया। जिसे कभी किसी ने खोला ही नहीं था।', gap: 0.3 },
  { id: 'seven', text: 'पिछले सात दिन की रिकॉर्डिंग…', gap: 0.3 },
  { id: 'someone', text: 'हर रात, 3:05 पर… दरवाज़े के बाहर कोई खड़ा था। चेहरा, अंधेरे में।', gap: 0.5 },
  { id: 'vanish', text: 'और जैसे ही अंदर लाइट जलती… वो खिड़की की तरफ़ देखता… और ग़ायब हो जाता।', gap: 0.8 },
  { id: 'closing', text: '…और ये कहानी अभी ख़त्म नहीं हुई।', gap: 0.3 },
  { id: 'ask', text: 'दरवाज़े पर कौन था?\n1 = चोर\n2 = कुछ और', silent: true, nosub: true, dur: 3.6, gap: 0 },
];
const K = prepLines(LINES);

// ---------------------------------------------------------------- scenes (t = time in the reel, L = line times)
// the CCTV close-up: Dadaji looking into the camera, finger on his lips (the last shot of part 1), with the hook text
function shhFrame(c, t, z = 1) {
  c.fillStyle = NIGHT.wall; c.fillRect(0, 0, W, H);
  c.save(); c.filter = 'blur(3px)'; dadiPhoto(c, 30, 160, 110, 150, NIGHT); windowSet(c, 380, 150, 130, 190, NIGHT); c.restore();
  c.save(); cam(c, { z, x: 270, y: 400 });
  bust(c, DADAJI, { x: 270, y: 400, s: 330, t, yaw: 0, tilt: 0.02, pitch: 0.06, face: X('neutral', { lidL: 1.0, lidR: 1.0, browIn: 0.3, pucker: 0.7 }), blink: blink(t, 11),
    arms: [{ el: [0.62, 1.55], wr: [0.04, 0.8], pose: 'point', rot: 0, side: 1, hs: 0.6 }] });
  c.restore();
}
function sRecap(c, t, L) {
  shhFrame(c, t, lerp(1.08, 1.0, E(t, 0, L.b('recap'), ease.sine)));
  nightVision(c, t); hud(c, t, 3 * 3600 + 12 + t, { date: '16-11-2026', zoom: 'ZOOM x4' });
  const out = 1 - seg(t, 3.4, 3.8);
  if (out > 0) { c.save(); c.globalAlpha = out; title(c, 'दादाजी ने', 270, 240, 46, { col: '#ffffff', max: 470 }); title(c, 'चुप क्यों कराया?', 270, 306, 50, { col: CORAL, max: 480 }); c.restore(); }
}
function sDoze(c, t, L) {
  // daytime: Dadaji dozing in his armchair, dark circles under his eyes
  const a = L.a('doze'), tz = W_(L, 'doze', 'आँखों', 1.8);
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#ead9b8'], [1, '#cdb48e']]); c.fillRect(0, 0, W, H);
  cel(c, () => rr(c, 340, 80, 170, 220, 6), '#cfe6f2', '#a8c8da', [0, 0], 2.4);
  c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(255,240,200,0.3)'; poly(c, [[340, 80], [510, 80], [400, 960], [80, 960]]); c.fill(); c.restore();
  const z = lerp(1, 1.4, E(t, tz - 0.3, L.b('doze'), ease.inOut));
  c.save(); cam(c, { z, x: 270, y: lerp(480, 420, E(t, tz - 0.3, L.b('doze'))) });
  cel(c, () => rr(c, 60, 280, 420, 700, 90), '#7a4a3a', '#5a3428', [10, 0], 3);   // the armchair
  const nod = Math.sin(t * 1.4) * 0.04 + 0.32;
  const P = { x: 270, y: 440, s: 270, t, yaw: -0.08, tilt: 0.1 + Math.sin(t * 0.7) * 0.03, pitch: nod, face: X('neutral', { lidL: 0.06, lidR: 0.06, smile: -0.12, browIn: 0.2 }), blink: 0 };
  bust(c, DADAJI, P); darkCircles(c, P, 1.2);
  c.restore();
  for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(ph * Math.PI) * 0.8 * (1 - seg(t, tz - 0.3, tz)); c.font = `800 ${22 + i * 6}px "Segoe UI"`; c.fillStyle = '#5d6880'; c.fillText('z', 360 + ph * 50 + i * 10, 300 - ph * 120 - i * 10); c.restore(); }
}
function sAwake(c, t, L) {
  // Aarav in bed, wide awake, the live camera on his phone
  sky(c, '#0d1322', '#06080f');
  cel(c, () => rr(c, 40, 250, 460, 340, 22), '#3a2c2a', '#261c1a', [0, 8], 2.4);
  cel(c, () => rr(c, 70, 400, 400, 170, 40), '#cfd6e0', '#8f99a8', [0, 10], 2.2);
  bust(c, AARAV_B, { x: 270, y: 420, s: 250, t, yaw: 0.05, pitch: 0.2, face: X('neutral', { lidL: 1.15, lidR: 1.15, lookY: 0.7, browIn: 0.35 }), blink: blink(t, 4) });
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = lin(c, 0, 150, 0, 900, [[0, 'rgba(30,30,60,1)'], [0.55, 'rgba(120,130,170,1)'], [1, 'rgba(255,255,255,1)']]); c.fillRect(0, 0, W, H); c.restore();
  c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = rad(c, 270, 900, 20, 520, [[0, 'rgba(90,220,190,0.45)'], [1, 'rgba(90,220,190,0)']]); c.fillRect(0, 0, W, H); c.restore();
  phone(c, 270, 870, 150, (p, sw, sh) => {
    p.fillStyle = '#06110e'; p.fillRect(0, 0, sw, sh); p.fillStyle = 'rgba(110,220,180,0.5)'; p.fillRect(sw * 0.06, sh * 0.2, sw * 0.88, sh * 0.32);
    p.font = `700 ${sw * 0.09}px Consolas, monospace`; p.fillStyle = '#9dffd0'; p.textAlign = 'center'; p.fillText('LIVE • 02:58', sw / 2, sh * 0.62);
    if (Math.floor(t * 1.6) % 2 === 0) { circ(p, sw * 0.14, sh * 0.25, sw * 0.03); p.fillStyle = '#ff3b30'; p.fill(); }
  }, { rot: -0.05 });
}
function sWatch(c, t, L) {
  // the hall live: he comes out on "3 बजे", stick... step... stick; stares at the door; 3:05; the kundi rattles
  const a = L.a('t300'), secs = 3 * 3600 + (t - a) + (t > L.a('t305') - 0.1 ? Math.max(0, 300 - (L.a('t305') - a)) : 0);
  const open = E(t, a - 0.2, a + 0.6), wk = E(t, a + 0.3, L.b('t300') + 0.3, ease.inOut), x = lerp(78, 262, wk), y = lerp(600, 735, wk), h = lerp(212, 258, wk);
  const stepping = t > a + 0.3 && t < L.b('t300') + 0.3 ? 1 : 0, zk = E(t, L.a('stare'), L.b('stare') + 0.4) * (1 - E(t, L.a('khat'), L.a('khat') + 0.3));
  const shake = t > L.a('khat') ? 1 : 0;
  c.save(); view(c, { z: lerp(1, 1.25, zk), x: lerp(270, 340, zk), y: 520 });
  hallSet(c, t, NIGHT, { door: open, clock: secs, shake });
  dadaFull(c, t, x, y, h, { walk: stepping, sway: !stepping, look: [1, 0.1] });
  c.restore();
  nightVision(c, t);
  if (zk < 0.2) motionBox(c, t, x - 70 * h / 258, y - 290 * h / 258, 140 * h / 258, 300 * h / 258, 1);
  if (shake) motionBox(c, t, 340, 270, 120, 270, 1);
  hud(c, t, secs, { date: '17-11-2026', zoom: shake ? 'AUDIO DETECTED' : null });
}
function sLatch(c, t, L) { latchClose(c, t, { shake: 1 - seg(t, L.b('latch') - 0.6, L.b('latch')) }); }
function sCough(c, t, L) {
  const a = L.a('cough'), tc = W_(L, 'cough', 'खाँसे', 1.0), tl = W_(L, 'cough', 'लाइट', 2.2), light = E(t, tl - 0.05, tl + 0.15, ease.out);
  const jolt = Math.exp(-Math.max(0, t - tc) * 6) * (t > tc ? 1 : 0), secs = 3 * 3600 + 5 * 60 + 8 + (t - a);
  c.save(); view(c, { z: 1, x: 270, y: 480 });
  hallSet(c, t, NIGHT, { door: 1, clock: secs, shake: t < tc ? 1 : 0 });
  dadaFull(c, t, 262, 735, 258, { sway: true, pose: { lean: 0.16 + jolt * 0.18, headY: 1.6 + jolt * 2 } });
  c.restore();
  nightVision(c, t); irLight(c, light);
  hud(c, t, secs, { date: '17-11-2026' });
}
function sRun(c, t, L) {
  const a = L.a('run'), rk = E(t, a, a + 1.6, ease.out), secs = 3 * 3600 + 5 * 60 + 20 + (t - a);
  c.save(); view(c, { z: 1, x: 270, y: 480 });
  hallSet(c, t, NIGHT, { door: 1, clock: secs });
  dadaFull(c, t, 262, 735, 258, { sway: true });
  aaravFull(c, t, lerp(-60, 150, rk), lerp(900, 770, rk), 270, { walk: rk < 0.98 ? 1 : 0, run: true, look: [1, -0.1] });
  c.restore();
  nightVision(c, t); irLight(c, 1);
  hud(c, t, secs, { date: '17-11-2026' });
}
function sDadi(c, t, L) {
  // the hall with the light on (warm): Dadaji, still facing the door, speaks; the camera drifts past him to Dadi's photo
  const a = L.a('dadi'), pk = E(t, a + 0.4, L.b('dadi') + 0.6, ease.inOut);
  c.save(); view(c, { z: lerp(1, 1.7, pk), x: lerp(270, 380, pk), y: lerp(480, 300, pk) });
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, LIT.wall], [1, mix(LIT.wall, '#3a2a1a', 0.4)]]); c.fillRect(0, 0, W, H);
  c.fillStyle = rad(c, 380, 260, 10, 380, [[0, 'rgba(255,230,170,0.35)'], [1, 'rgba(255,230,170,0)']]); c.fillRect(0, 0, W, H);
  dadiPhoto(c, 305, 150, 150, 200, LIT);
  bust(c, DADAJI, { x: 170, y: 520, s: 250, t, yaw: 0.6, tilt: 0.02, pitch: 0.05, face: X('neutral', { lookX: 0.8, lidL: 0.85, lidR: 0.85, browIn: 0.3 }), open: talk(t, L, 'dadi') * 0.8, blink: blink(t, 8) });
  c.restore();
  c.fillStyle = rad(c, W / 2, H / 2, 180, 620, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(20,10,4,0.6)']]); c.fillRect(0, 0, W, H);
}
function sArgue(c, t, L) {
  kitchenBg(c);
  const td = W_(L, 'argue', 'डॉक्टर', 1.4), tp = W_(L, 'argue', 'पंडित', 2.8);
  mummy(c, { x: 150, y: 430, s: 220, t, yaw: 0.4, face: X('frustrated', { lookX: 0.7 }), open: t > td - 0.1 && t < tp - 0.3 ? 0.3 + 0.3 * Math.abs(Math.sin(t * 12)) : 0, blink: blink(t, 7) });
  bust(c, PAPA, { x: 400, y: 440, s: 230, t, yaw: -0.4, face: X('annoyed', { lookX: -0.7 }), open: t > tp - 0.1 && t < L.b('argue') ? 0.3 + 0.3 * Math.abs(Math.sin(t * 11)) : 0, blink: blink(t, 6) });
  card(c, 170, 200, 'डॉक्टर को दिखाओ!', pop(t, td - 0.1), { size: 22, rot: -0.05 });
  card(c, 380, 250, 'पंडित को बुलाओ!', pop(t, tp - 0.1), { size: 22, rot: 0.05, bg: '#f6d9a8' });
}
function sNobody(c, t, L) {
  const a = L.a('nobody');
  c.save(); view(c, { z: lerp(1, 1.25, E(t, a - 0.2, L.b('nobody') + 0.5, ease.sine)), x: 220, y: 480 }); latchClose(c, t, { day: true }); c.restore();
  bigTitle(c, 'किसने?', 270, 220, 64, pop(t, W_(L, 'nobody', 'किसने', 2.2) - 0.1, 0.35), CORAL);
}
function sGate(c, t, L) {
  // the camera app: CAM 01 (watched every day) and CAM 02 at the gate, never opened
  sky(c, '#101626', '#05070c');
  const th = W_(L, 'gate', 'याद', 1.6), hot = seg(t, th - 0.2, th + 0.3), tap = W_(L, 'gate', 'खोला', 3.6);
  phone(c, 270, 470, 300, (p, sw, sh) => {
    p.fillStyle = '#0d141f'; p.fillRect(0, 0, sw, sh);
    p.font = `800 ${sw * 0.065}px "Nirmala UI", sans-serif`; p.fillStyle = '#e8eef5'; p.textAlign = 'left'; p.fillText('मेरे कैमरे', sw * 0.08, sh * 0.1);
    const row = (y, name, sub, k, glow) => {
      p.save(); p.globalAlpha = 1; rr(p, sw * 0.06, y, sw * 0.88, sh * 0.2, 14); p.fillStyle = glow > 0 ? mix('#16202e', '#3a1e22', glow) : '#16202e'; p.fill();
      if (glow > 0) { p.lineWidth = 3; p.strokeStyle = rgba(CORAL, 0.5 + 0.5 * Math.sin(t * 8)); p.stroke(); }
      rr(p, sw * 0.1, y + sh * 0.025, sw * 0.32, sh * 0.15, 8); p.fillStyle = k ? '#2a5a4c' : '#1a2230'; p.fill();
      p.font = `700 ${sw * 0.055}px Consolas, monospace`; p.fillStyle = '#9dffd0'; p.fillText(name, sw * 0.47, y + sh * 0.08);
      p.font = `700 ${sw * 0.05}px "Nirmala UI", sans-serif`; p.fillStyle = glow > 0 ? CORAL : '#8d99ae'; p.fillText(sub, sw * 0.47, y + sh * 0.145); p.restore();
    };
    row(sh * 0.18, 'CAM 01 • HALL', 'आज 14 बार देखा', 1, 0);
    row(sh * 0.42, 'CAM 02 • GATE', 'कभी नहीं खोला', 0, hot);
    if (t > tap - 0.1 && t < tap + 0.4) { circ(p, sw * 0.5, sh * 0.52, sw * 0.06 * (1 + seg(t, tap - 0.1, tap + 0.4))); p.fillStyle = 'rgba(255,255,255,0.3)'; p.fill(); }
  });
}
function sPorch(c, t, L) {
  // CAM 02 playback: the porch; seven nights flick past; at 3:05 every night someone stands at the door; the light comes
  // on inside, he looks at the window... and is gone
  const a = L.a('seven'), ts = W_(L, 'someone', 'खड़ा', 2.6), tf = W_(L, 'someone', 'चेहरा', 3.6), tl = W_(L, 'vanish', 'लाइट', 1.2), tw = W_(L, 'vanish', 'खिड़की', 2.4), tg = W_(L, 'vanish', 'ग़ायब', 3.8);
  const day = t < L.a('someone') ? Math.min(14, 8 + Math.floor((t - a) * 4)) : 14;
  const there = seg(t, ts - 0.5, ts), light = E(t, tl - 0.05, tl + 0.2), turned = t > tw - 0.1, gone = E(t, tg - 0.15, tg + 0.5, ease.in);
  const zk = E(t, tf - 0.2, tf + 0.8) * (1 - E(t, tl - 0.4, tl));
  const secs = t < L.a('someone') ? 3 * 3600 + 5 * 60 + ((t * 7) % 50) : 3 * 3600 + 5 * 60 + (t - L.a('someone'));
  c.save(); view(c, { z: lerp(1, 1.55, zk), x: lerp(270, 285, zk), y: lerp(480, 400, zk) });
  porchSet(c, t, PORCH, { light });
  if (there > 0 && gone < 1) hooded(c, t, lerp(282, -140, gone), 650, 300, { alpha: there, flip: turned ? -1 : 1, lookUp: turned && gone === 0, walk: gone > 0 ? 1 : 0, run: true });
  c.restore();
  nightVision(c, t); irLight(c, light * 0.45);
  hud(c, t, secs, { cam: 'CAM 02 • GATE', date: `${String(day).padStart(2, '0')}-11-2026`, zoom: t < L.a('someone') ? 'PLAYBACK ◀◀' : null });
  if (t > tg && t < tg + 0.25) { const r = rng(Math.floor(t * 40)); for (let i = 0; i < 14; i++) { c.fillStyle = `rgba(200,255,230,${0.25 * r()})`; c.fillRect(0, r() * H, W, 3 + r() * 10); } }
  if (t < L.a('someone')) { const k = seg(t, a, L.b('seven') + 0.2); c.fillStyle = 'rgba(220,255,240,0.25)'; c.fillRect(40, 690, 460, 6); c.fillStyle = '#9dffd0'; c.fillRect(40, 690, 460 * k, 6); circ(c, 40 + 460 * k, 693, 8); c.fill(); }
}
function sEnd(c, t, L) {
  const a = L.a('closing'), st = 1 - seg(t, a + 0.1, a + 0.9);
  c.fillStyle = '#05070a'; c.fillRect(0, 0, W, H);
  if (st > 0) { const r = rng(Math.floor(t * 30)); for (let i = 0; i < 900; i++) { const v = Math.floor(r() * 200); c.fillStyle = `rgba(${v},${v + 30},${v + 15},${0.8 * st})`; c.fillRect(r() * W, r() * H, 3, 2); } }
  const ns = seg(t, a + 0.5, a + 0.9) * (1 - seg(t, L.b('closing') - 0.2, L.b('closing') + 0.3));
  if (ns > 0) { c.save(); c.globalAlpha = ns; c.font = '800 34px Consolas, monospace'; c.fillStyle = '#9dffd0'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NO SIGNAL', 270, 400); c.font = '700 16px Consolas, monospace'; c.fillText('CAM 02 • GATE', 270, 440); c.restore(); }
}
const SCENES = [['recap', sRecap], ['doze', sDoze], ['awake', sAwake], ['t300', sWatch], ['latch', sLatch], ['cough', sCough], ['run', sRun], ['dadi', sDadi],
  ['argue', sArgue], ['nobody', sNobody], ['gate', sGate], ['seven', sPorch], ['closing', sEnd]];

// ---------------------------------------------------------------- the reel
const wS = (s, id, word, fb) => wordAt(s.lines[K[id]], word, fb);
export default {
  ...BASE,
  slug: 'dadaji-3am-2', title: '3:05 पर दरवाज़े पर कौन?',   // the cover text
  ambience: tl => { const Sh = tl.at(0), T = Sh.start, at = id => T + Sh.lines[K[id]].a; return [
    { type: 'drone', from: 0, to: tl.total, gain: 0.42 }, { type: 'room', from: 0, to: at('seven'), gain: 0.3 },
    { type: 'birds', from: at('doze'), to: at('awake'), gain: 0.22 }, { type: 'clock', from: at('t300'), to: at('argue'), gain: 0.2 },
    { type: 'birds', from: at('argue'), to: at('gate'), gain: 0.18 }, { type: 'night', from: at('seven'), to: tl.total, gain: 0.35 }]; },
  cover: 5.0,
  shots: [
    { id: 'd2', min: 0, lead: 0.1, tail: 0.5, gap: 0.05, oneTake: { tighten: 0.45 },
      vo: LINES,
      sfx: [
        [0.04, 'impact', { gain: 0.35 }], [0.14, 'knock', { gain: 0.55, f: 120 }],                       // the signature: a low hit + one knock
        [s => wS(s, 'awake', 'सोएँगे', 1.6), 'heartbeat', { n: 3, gap: 0.7, gain: 0.45 }],
        [s => s.lines[K.t300].a - 0.1, 'creak', { dur: 1.2, gain: 0.35 }],
        [s => wS(s, 't300', 'छड़ी', 0.9), 'knock', { f: 650, gain: 0.22 }], [s => wS(s, 't300', 'क़दम', 1.8), 'step', { gain: 0.25 }], [s => wS(s, 't300', 'फिर', 2.6) + 0.3, 'knock', { f: 650, gain: 0.22 }],
        [s => s.lines[K.t305].a, 'tick', { n: 3, gap: 0.5, gain: 0.25 }],
        [s => s.lines[K.khat].a + 0.3, 'lock', { gain: 1 }], [s => s.lines[K.khat].a + 0.3, 'knock', { f: 300, gain: 0.5 }],
        [s => s.lines[K.khat].a + 1.1, 'lock', { gain: 1 }], [s => s.lines[K.khat].a + 1.1, 'knock', { f: 300, gain: 0.5 }],
        [s => s.lines[K.latch].a + 0.2, 'clank', { n: 3, gap: 0.35 }],
        [s => wS(s, 'cough', 'खाँसे', 1.0), 'smear', { f: 900, dur: 0.18, gain: 0.35 }], [s => wS(s, 'cough', 'खाँसे', 1.0) + 0.25, 'smear', { f: 800, dur: 0.16, gain: 0.3 }],
        [s => wS(s, 'cough', 'लाइट', 2.2) - 0.05, 'tap', { f: 1500, gain: 0.6 }],
        [s => s.lines[K.stop].a, 'drone', { dur: 2.2, gain: 0.25 }],
        [s => s.lines[K.run].a, 'run', { n: 6, gain: 0.25 }],
        [s => s.lines[K.dadi].a, 'piano', { notes: [50, 57], gap: 0.6, gain: 0.5 }],
        [s => wS(s, 'argue', 'डॉक्टर', 1.4) - 0.1, 'pop', { f: 400, gain: 0.18 }], [s => wS(s, 'argue', 'पंडित', 2.8) - 0.1, 'pop', { f: 500, gain: 0.18 }],
        [s => wS(s, 'nobody', 'किसने', 2.2) - 0.1, 'stinger', { gain: 0.35, root: 38 }],
        [s => wS(s, 'gate', 'खोला', 3.6), 'tap', { gain: 0.5 }],
        [s => s.lines[K.seven].a, 'glitch', { gain: 0.4 }], [s => s.lines[K.seven].a + 0.1, 'tick', { n: 8, gap: 0.2, gain: 0.2 }],
        [s => wS(s, 'someone', 'खड़ा', 2.6) - 0.4, 'drone', { dur: 3, gain: 0.3 }],
        [s => wS(s, 'vanish', 'लाइट', 1.2) - 0.05, 'tap', { f: 1500, gain: 0.5 }],
        [s => wS(s, 'vanish', 'खिड़की', 2.4) - 0.1, 'riser', { dur: 1.2, gain: 0.18 }],
        [s => wS(s, 'vanish', 'ग़ायब', 3.8) - 0.1, 'impact', { gain: 0.75 }], [s => wS(s, 'vanish', 'ग़ायब', 3.8) - 0.1, 'glitch', { gain: 0.7 }],
        [s => s.lines[K.closing].a - 0.2, 'glitch', { gain: 0.8 }],
        [s => s.lines[K.ask].a, 'pop', { f: 520, gain: 0.2 }],
      ],
      draw: makeSequence(K, SCENES, { part: 2, next: 'भाग 3 (आख़िरी) • कल रात 9 बजे' }) },
  ],
};
export { LINES, K };
