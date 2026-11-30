// The Isdal Woman, part 4/5 — CARTOON version: the same narration as stories/sisdal4.mjs (the same voiced take, copied),
// drawn in the cel-shaded look of the skit remake. Shared pieces: isdaltoon.mjs.  Make it:  node make.mjs --reel=isdal4toon
import { W, H, clamp, lerp, seg, ease, E, rng, noise1, mix, rgba, lin, rad, ell, circ, title, person, walk, cel, S, accent,
  bust, WOMAN, COP, X, keys, blink, headPt, INK, wordAt, TAU, RED, GOLD, PAPER, sky, mountain, mist, card, bigTitle, pop,
  note, corkBoard, S_, sequenceToon, stamp, calendarCard, regCard, hotelFacade, taxiToon, timelineBar, lungsToon, coDrop, pillsToon,
  ironCurtain, womanSpy, dnaToon, toothToon } from '../isdaltoon.mjs';
import base, { LINES, K } from './sisdal4.mjs';
LINES.find(l => l.id === 'ask').nosub = true;   // the end card shows this line; no subtitle under it

const W_STYLE = { skin: WOMAN.skin, hair: WOMAN.hair, top: '#e8dccb', jacket: '#6e2b33', pants: '#2b2a33', shoes: '#1a1a1e', sole: '#3a3a40', hairStyle: 'long' };
const wa = (L, id, w, fb) => wordAt(S_(L, id), w, fb);
// a clipboard with a few written rows (rows: [text, colour])
function clipboard(c, x, y, w, h, rows, k, t) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = 0.8 + 0.2 * ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 2);
  cel(c, () => { c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 10); }, '#8a6a44', '#6a5032', [0, 6], 2.6);
  cel(c, () => { c.beginPath(); c.roundRect(-w / 2 + 12, -h / 2 + 20, w - 24, h - 32, 4); }, PAPER, '#d6c8a8', [0, 4], 1.8);
  cel(c, () => { c.beginPath(); c.roundRect(-34, -h / 2 - 10, 68, 26, 6); }, '#b8bcc4', '#8f949c', [0, 3], 2.2);
  c.font = '800 20px "Nirmala UI"'; c.textAlign = 'left'; c.textBaseline = 'middle';
  rows.forEach(([s2, col, kk], i) => { if ((kk ?? 1) <= 0) return; c.save(); c.globalAlpha *= clamp((kk ?? 1) * 2); c.fillStyle = col || '#2a2030'; c.fillText(s2, -w / 2 + 28, -h / 2 + 54 + i * 36); c.restore(); });
  c.restore();
}
// a dim, wet street at dusk (the hotel's street)
function street(c, t) {
  sky(c, '#3a4a66', '#a8806a', 0, 640);
  c.fillStyle = 'rgba(255,190,140,0.12)'; c.fillRect(0, 0, W, 640);
  mountain(c, [[-20, 600], [80, 430], [200, 520], [330, 400], [460, 500], [560, 440], [560, 640], [-20, 640]], '#4a5670', '#384360', null);
  c.fillStyle = lin(c, 0, 640, 0, H, [[0, '#4a4a52'], [1, '#202026']]); c.fillRect(0, 640, W, H);
  c.fillStyle = '#6a6a72'; c.fillRect(0, 640, W, 14); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 654); c.lineTo(W, 654); c.stroke();
  for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(255,220,160,0.07)'; c.fillRect(30 + i * 90 + Math.sin(t + i) * 4, 690 + (i % 3) * 30, 50, 3); }
}

// ---------------------------------------------------------------- scenes
function sCheckout(c, t, L) {
  street(c, t);
  // the hotel, room 407 lit until she leaves
  const lit = 1 - seg(t, L.a('taxi'), L.a('taxi') + 0.6);
  c.save(); c.translate(160, 640); c.scale(0.78, 0.78); c.translate(-160, -640); hotelFacade(c, 160, 640, t, { name: 'HORDAHEIMEN', lit, label: false }); c.restore();
  // the taxi rolls in, waits, drives off into the fog
  const arrive = E(t, L.a('taxi') - 0.2, L.a('taxi') + 0.9, ease.out), leave = E(t, L.a('where') - 0.1, L.a('where') + 1.6, ease.in);
  const tx = arrive < 1 ? lerp(-140, 370, arrive) : lerp(370, 720, leave);
  // she walks out of the door to the kerb, waits, gets in
  const out = E(t, L.a('checkout') + 0.3, L.b('checkout') + 0.4), gone = t > L.a('taxi') + 1.1;
  if (!gone) { const x = lerp(160, 330, out), mv = out > 0.02 && out < 0.98; person(c, { x, y: 652, h: 190, t, style: W_STYLE, pose: mv ? walk(t * 8, 0.8) : {}, face: { expr: 'neutral', look: [1, 0] } }); }
  if (t > L.a('taxi') - 0.2) taxiToon(c, tx, 700, t, { moving: arrive < 1 || leave > 0 });
  mist(c, t, 640, 0.6 + 1.6 * leave);
  if (leave > 0) { c.fillStyle = `rgba(200,205,215,${0.35 * leave})`; c.fillRect(0, 0, W, H); }
  bigTitle(c, 'होटल से चेक-आउट', 270, 110, 32, pop(t, L.a('checkout'), 0.4) * (1 - seg(t, L.a('cash') - 0.2, L.a('cash'))), GOLD);
  bigTitle(c, 'टैक्सी', 400, 560, 30, pop(t, L.a('taxi') + 0.2, 0.3) * (1 - seg(t, L.a('where') - 0.2, L.a('where'))), GOLD);
  bigTitle(c, 'कहाँ गई?', 270, 300, 54, pop(t, L.a('where') + 0.6, 0.4), RED);
  // close-up: she pays in cash (sunglasses on, unreadable)
  if (t > L.a('cash') - 0.1 && t < L.a('taxi') - 0.15) {
    sky(c, '#2b2622', '#14110f'); c.fillStyle = rad(c, 270, 300, 10, 420, [[0, 'rgba(255,220,160,0.25)'], [1, 'rgba(255,220,160,0)']]); c.fillRect(0, 0, W, H);
    cel(c, () => { c.beginPath(); c.rect(-10, 600, W + 20, 380); }, '#5a4030', '#3e2c20', [0, -10], 2.6);
    const a = L.a('cash'), hand = ease.out(seg(t, a, a + 0.4));
    const P = { x: 230, y: 330, s: 300, t, yaw: 0.25, tilt: 0.02, face: X('wise', { lookX: 0.6, lookY: 0.3, smirk: 0.15 }), blink: 0, shades: 1 };
    P.arms = [{ el: [0.95, 1.7], wr: [lerp(0.9, 0.75, hand), lerp(1.6, 0.95, hand)], pose: 'open', side: 1, hs: 0.6, rot: -1.2 }];
    bust(c, WOMAN, P);
    const [nx, ny] = [P.x + 0.78 * P.s, P.y + 0.85 * P.s];
    if (hand > 0.3) { note(c, nx + 10, ny - 10, 'kr', '#e0d08a', -0.3); note(c, nx + 24, ny + 6, 'kr', '#e0d08a', 0.1); }
    card(c, 420, 170, 'कैश पेमेंट', pop(t, a + 0.3), { size: 22, rot: 0.06 });
  }
  // 23 November, over the street
  const cal = pop(t, L.a('date'), 0.35) * (1 - seg(t, L.a('checkout') - 0.2, L.a('checkout')));
  if (cal > 0) { c.fillStyle = `rgba(10,12,16,${0.7 * cal})`; c.fillRect(0, 0, W, H); calendarCard(c, 270, 360, 'नवंबर 1970', '23', cal, 1.15); }
}
function sGap(c, t, L) {
  sky(c, '#141a26', '#05070b');
  c.fillStyle = rad(c, 270, 360, 10, 420, [[0, 'rgba(120,140,180,0.2)'], [1, 'rgba(120,140,180,0)']]); c.fillRect(0, 0, W, H);
  // the valley far away at the end of the timeline
  const vk = pop(t, wa(L, 'sixdays', 'घाटी', 2), 0.6);
  if (vk > 0) { c.save(); c.globalAlpha *= vk; mountain(c, [[300, 560], [380, 430], [440, 500], [500, 410], [560, 520], [560, 560]], '#3a4458', '#2a3244', '#d8e0ea'); c.restore(); card(c, 450, 600, 'इसडालेन', vk, { size: 20, bg: '#f3d9d4', col: '#7a1f1a' }); }
  const days = ['23', '24', '25', '26', '27', '28', '29'];
  timelineBar(c, 70, 470, 360, days, seg(t, L.a('sixdays') - 0.1, L.a('sixdays') + 1.4), [0, 6], t);
  bigTitle(c, '6 दिन', 270, 250, 52, pop(t, wa(L, 'sixdays', 'छह', 0.2), 0.4), GOLD);
  bigTitle(c, 'नवंबर 1970', 270, 150, 26, pop(t, L.a('sixdays') + 0.2), '#ccc');
  // the medical examination: a clipboard with a question
  const mk = pop(t, wa(L, 'medical', 'मेडिकल', 0.6) - 0.1, 0.4);
  if (mk > 0) { c.fillStyle = `rgba(5,7,11,${0.6 * mk})`; c.fillRect(0, 0, W, H); clipboard(c, 270, 420, 300, 300, [['मेडिकल जाँच', '#23305a'], ['• ?', RED, seg(t, L.a('medical') + 1.4, L.a('medical') + 1.8)], ['• ?', RED, seg(t, L.a('medical') + 2.0, L.a('medical') + 2.4)]], mk, t); bigTitle(c, 'समझाना आसान नहीं', 270, 640, 30, pop(t, L.b('medical') - 1.2, 0.4), RED); }
}
function sHotel(c, t, L) {
  const tr = t > L.a('traced') - 0.2;
  if (!tr) {
    // the last confirmed hotel: Hordaheimen, room 407 lights up, the name she registered under
    sky(c, '#1c2438', '#3a3348', 0, 700);
    const z = 1 + 0.18 * E(t, L.a('room') - 0.2, L.a('room') + 0.8);
    c.save(); c.translate(270, 260); c.scale(z, z); c.translate(-270, -260);
    hotelFacade(c, 270, 700, t, { name: 'HORDAHEIMEN', lit: pop(t, L.a('room') - 0.1, 0.4) });
    c.restore();
    c.fillStyle = lin(c, 0, 700, 0, H, [[0, '#2a2a30'], [1, '#121216']]); c.fillRect(0, 700, W, H);
    bigTitle(c, 'आख़िरी होटल', 270, 100, 34, pop(t, L.a('hotel')) * (1 - seg(t, L.a('room'), L.a('room') + 0.2)), GOLD);
    bigTitle(c, 'रूम 407', 270, 100, 44, pop(t, L.a('room'), 0.3), GOLD);
    const nk = pop(t, wa(L, 'name', 'एलिज़ाबेथ', 1) - 0.1, 0.4);
    if (nk > 0) { c.fillStyle = `rgba(5,7,11,${0.5 * nk})`; c.fillRect(0, 0, W, H); regCard(c, 270, 430, 'Elisabeth Leenhouwfr', nk, { s: 1.5, rot: -0.04, head: 'HOTEL HORDAHEIMEN • 407', size: 13, fields: ['born: ?', 'from: Belgium?'], t, shades: false }); }
    const ak = pop(t, L.a('noacc') + 0.2, 0.4);
    if (ak > 0) { stamp(c, 270, 640, 'आगे का रिकॉर्ड: नहीं', ak, { size: 26 }); }
    return;
  }
  // her earlier journeys could be traced (the red string), the last six days are a blank
  const rp = seg(t, L.a('traced'), L.b('traced'));
  corkBoard(c, t, rp, rp > 0.98 ? 'bergen' : null);
  bigTitle(c, 'होटल रिकॉर्ड + नोटबुक', 270, 100, 30, pop(t, L.a('traced')) * (1 - seg(t, L.a('gap'), L.a('gap') + 0.2)), '#fff');
  const gk = seg(t, L.a('gap'), L.b('gap'));
  if (gk > 0) {
    const [bx, by] = [160, 190], ix = 80, iy = 120;
    c.save(); c.setLineDash([10, 10]); c.strokeStyle = '#c3262a'; c.lineWidth = 4; c.beginPath(); c.moveTo(bx, by); c.lineTo(lerp(bx, ix, gk), lerp(by, iy, gk)); c.stroke(); c.restore();
    if (gk > 0.6) { c.font = '900 40px "Segoe UI"'; c.fillStyle = RED; c.textAlign = 'center'; c.fillText('?', ix, iy + 12); }
    bigTitle(c, 'आख़िरी 6 दिन: खाली', 270, 100, 34, gk, RED);
  }
  const fk = pop(t, L.a('forensic') + 0.1, 0.3); if (fk > 0) stamp(c, 270, 400, 'फ़ॉरेंसिक जाँच', fk, { size: 36, col: '#2a5aa8' });
}
function sAutopsy(c, t, L) {
  // a clean lab: diagrams only
  sky(c, '#dfe8ea', '#b8c8cc');
  c.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 6; i++) c.fillRect(0, 90 + i * 140, W, 2);
  cel(c, () => { c.beginPath(); c.roundRect(40, 120, 460, 470, 18); }, '#f6f8f8', '#d6dee0', [0, 8], 2.6);
  const br = t > L.a('breathing') && t < L.a('barb') + 0.3 ? 1 + 0.06 * Math.sin((t - L.a('breathing')) * 6) : 1;
  c.save(); c.translate(200, 340); c.scale(br, br); c.translate(-200, -340);
  lungsToon(c, 200, 340, 150, seg(t, L.a('soot') + 0.3, L.a('soot') + 1.3));
  c.restore();
  card(c, 200, 160, 'साँस की नली: कालिख', pop(t, wa(L, 'soot', 'कालिख', 2.5) - 0.1), { size: 20 });
  coDrop(c, 410, 300, 46, pop(t, wa(L, 'co', 'कार्बन', 1) - 0.1, 0.4));
  card(c, 410, 400, 'कार्बन मोनोऑक्साइड', pop(t, wa(L, 'co', 'कार्बन', 1) + 0.1), { size: 17 });
  if (t > L.a('breathing')) { card(c, 270, 540, 'आग के वक़्त: साँस ले रही थी', pop(t, L.a('breathing') + 0.4), { size: 20, bg: '#fde4d6', col: '#7a1f1a' }); }
  const pk = pop(t, wa(L, 'barb', 'बार्बिट्यूरेट्स', 1.2) - 0.1, 0.4) * (1 - seg(t, L.a('important'), L.a('important') + 0.3));
  if (pk > 0) { c.fillStyle = `rgba(200,215,220,${0.85 * pk})`; c.fillRect(0, 0, W, H); pillsToon(c, 230, 320, 40, pk); bigTitle(c, 'बार्बिट्यूरेट्स', 270, 200, 40, pk, '#2a5aa8'); }
  // what it showed: drugs + smoke; what it didn't: the full story
  const sk = pop(t, L.a('showed') + 0.2, 0.4);
  if (sk > 0) { card(c, 160, 480, 'ड्रग्स', sk, { size: 26, rot: -0.05 }); card(c, 270, 480, '+', sk, { size: 26 }); card(c, 380, 480, 'धुआँ', sk, { size: 26, rot: 0.05 }); }
  const nk = pop(t, L.a('notall') + 0.3, 0.4);
  if (nk > 0) { c.fillStyle = `rgba(10,12,16,${0.55 * nk})`; c.fillRect(0, 0, W, H); bigTitle(c, '?', 270, 330, 140, nk, GOLD); bigTitle(c, 'पूरी कहानी नहीं', 270, 650, 34, nk, '#fff'); }
}
function sQs(c, t, L) {
  sky(c, '#2a2f3a', '#0d0f14');
  c.fillStyle = rad(c, 270, 560, 10, 420, [[0, 'rgba(255,220,160,0.18)'], [1, 'rgba(255,220,160,0)']]); c.fillRect(0, 0, W, H);
  // the investigator thinks it through
  const f = keys([[L.a('alone'), X('hmm', { lookX: -0.6, lookY: -0.4 })], [L.a('herself'), X('confused', { lookX: 0.6, lookY: -0.4 }), 0.25], [L.a('someone'), X('frustrated', { lookX: -0.5, lookY: -0.3 }), 0.25], [L.a('before'), X('stunned', { lookX: 0.4, lookY: -0.5 }), 0.25], [L.a('noanswer'), X('exasperated'), 0.3], [L.a('suicide'), X('listen', { lookX: 0, lookY: -0.2, browIn: 0.4 }), 0.3], [L.a('uncertain'), X('hmm', { lookX: 0.5, lookY: -0.5 }), 0.3]], t);
  const shake = t > L.a('noanswer') && t < L.a('noanswer') + 0.9 ? Math.sin((t - L.a('noanswer')) * 9) * 0.12 : 0;
  bust(c, COP, { x: 270, y: 560, s: 250, t, yaw: shake, tilt: Math.sin(t * 0.8) * 0.03, face: f, blink: blink(t, 4) });
  const qs = [['alone', 'अकेली थी?', 120, 170, -0.06], ['herself', 'ख़ुद लिया?', 410, 200, 0.06], ['someone', 'कोई और?', 130, 300, 0.04], ['before', 'आग से पहले?', 400, 330, -0.05]];
  const dim = seg(t, L.a('noanswer'), L.a('noanswer') + 0.5), out = seg(t, L.a('suicide') - 0.2, L.a('suicide'));
  qs.forEach(([id, s2, x, y, r]) => { const k = pop(t, L.a(id), 0.3) * (1 - out); if (k <= 0) return; c.save(); c.globalAlpha *= 1 - 0.55 * dim; card(c, x, y, s2, k, { size: 24, rot: r }); c.restore(); });
  bigTitle(c, 'पक्का जवाब नहीं', 270, 420, 34, pop(t, L.a('noanswer') + 0.3) * (1 - out), RED);
  stamp(c, 270, 230, 'आत्महत्या?', pop(t, wa(L, 'suicide', 'आत्महत्या', 0.8) - 0.1, 0.3), { size: 44 });
  const uk = pop(t, L.a('uncertain') + 0.3, 0.4); if (uk > 0) { bigTitle(c, '?', 440, 150, 90, uk, GOLD); bigTitle(c, 'क्रम: साफ़ नहीं', 270, 360, 30, uk, '#fff'); }
}
function sColdWar(c, t, L) {
  corkBoard(c, t, seg(t, L.a('multiple'), L.b('multiple')), null);
  ironCurtain(c, t, seg(t, wa(L, 'coldwar', 'कोल्ड', 0.4) - 0.1, L.b('coldwar') + 0.4));
  bigTitle(c, 'अजीब केस…', 270, 100, 32, pop(t, L.a('already')) * (1 - seg(t, L.a('year') - 0.2, L.a('year'))), '#fff');
  bigTitle(c, '1970', 270, 100, 48, pop(t, L.a('year')) * (1 - seg(t, L.a('coldwar') + 1.2, L.a('coldwar') + 1.5)), GOLD);
  bigTitle(c, 'कोल्ड वॉर', 270, 100, 40, pop(t, L.a('coldwar') + 1.3), RED);
  // her identities pinned on the board
  const mk = seg(t, L.a('multiple') + 0.3, L.b('multiple'));
  [['Genevieve Lancier', 120, 760, -0.06], ['Claudia Tielt', 300, 720, 0.05], ['Vera Jarle', 430, 790, -0.04]].forEach(([nm, x, y, r], i) => regCard(c, x, y - 120, nm, clamp(mk * 3 - i), { s: 0.7, rot: r, t, shades: i === 1, head: 'HOTEL', fields: ['born: ?'] }));
  const ak = pop(t, L.a('askq') + 0.3, 0.4); if (ak > 0) { c.fillStyle = `rgba(0,0,0,${0.5 * ak})`; c.fillRect(0, 0, W, H); bigTitle(c, 'एक हैरान कर देने वाला सवाल…', 270, 420, 30, ak, '#fff'); }
}
function sSpy(c, t, L) {
  // noir: a street light, rain, her in a fedora and sunglasses
  sky(c, '#0c0e16', '#020205');
  c.fillStyle = rad(c, 300, 120, 10, 520, [[0, 'rgba(255,230,170,0.35)'], [1, 'rgba(255,230,170,0)']]); c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(200,210,230,0.25)'; c.lineWidth = 1.4; const r = rng(3); c.beginPath(); for (let i = 0; i < 90; i++) { const x = r() * W, y = ((r() * H + t * 700) % (H + 40)) - 20; c.moveTo(x, y); c.lineTo(x - 4, y + 18); } c.stroke();
  const z = 1 + 0.05 * seg(t, L.a('spy'), L.a('spy') + 4);
  c.save(); c.translate(270, 420); c.scale(z, z); c.translate(-270, -420);
  womanSpy(c, { x: 270, y: 390, s: 320, t, yaw: -0.2 + 0.1 * seg(t, L.a('spy'), L.a('spy') + 3), tilt: -0.03, face: X('wise', { lookX: 0.3, smirk: 0.35, smile: 0.1 }), blink: 0 });
  c.restore();
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = lin(c, 80, 0, 460, 0, [[0, 'rgba(5,5,12,0.85)'], [0.5, 'rgba(5,5,12,0.1)'], [1, 'rgba(5,5,12,0.7)']]); c.fillRect(0, 0, W, H); c.restore();
  bigTitle(c, 'जासूस?', 270, 120, 64, pop(t, wa(L, 'spy', 'जासूस', 1.6) - 0.1, 0.4), RED);
  // part 5: the theory, modern science (DNA, a tooth), what nobody can explain
  const nk = pop(t, L.a('nextpart') + 0.2, 0.5);
  if (nk > 0) { c.fillStyle = `rgba(0,0,0,${0.55 * nk})`; c.fillRect(0, 0, W, H); dnaToon(c, 110, 400, 260, t, pop(t, wa(L, 'nextpart', 'साइंस', 3) - 0.1)); toothToon(c, 430, 400, 50, pop(t, wa(L, 'nextpart', 'साइंस', 3) + 0.3)); bigTitle(c, 'भाग 5', 270, 260, 44, nk, GOLD); bigTitle(c, '?', 270, 560, 80, pop(t, wa(L, 'nextpart', 'समझा', 6)), RED); }
}
const SCENES = [['date', sCheckout], ['sixdays', sGap], ['hotel', sHotel], ['soot', sAutopsy], ['alone', sQs], ['already', sColdWar], ['spy', sSpy]];

const shot = base.shots[0];
export default {
  ...base,
  slug: 'isdal-woman-4-cartoon',
  subStyle: undefined, subY: 770, bg: '#0b0d12', vignette: 0.55, grain: 0.04, grade: { col: '#2a3550', amt: 0.08, mode: 'soft-light' },
  cover: { shot: 'isdal', at: 0.85 },
  shots: [{ ...shot, draw: sequenceToon(K, SCENES, 4, 5) }],
};
