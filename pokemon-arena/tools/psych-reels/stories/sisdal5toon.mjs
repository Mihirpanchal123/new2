// The Isdal Woman, part 5/5 (the finale) — CARTOON version: the same narration as stories/sisdal5.mjs (the same voiced
// take, copied), drawn in the cel-shaded look of the skit remake. Shared pieces: isdaltoon.mjs.
// Make it:  node make.mjs --reel=isdal5toon
import { W, H, clamp, lerp, seg, ease, E, rng, rgba, lin, rad, circ, person, cel, S, accent,
  bust, WOMAN, COP, X, keys, blink, INK, wordAt, TAU, RED, GOLD, PAPER, sky, mountain, boulder, bareTree, mist,
  card, bigTitle, pop, suitcase, wigToon, note, notebookToon, corkBoard, PINS, S_, sequenceToon,
  stamp, regCard, ironCurtain, womanSpy, dnaToon, toothToon, calendarCard } from '../isdaltoon.mjs';
import base, { LINES, K } from './sisdal5.mjs';
LINES.find(l => l.id === 'ask').nosub = true;   // the end card shows this line; no subtitle under it

const GREEN = '#5fae6a';
const w = (L, id, word, fb) => wordAt(S_(L, id), word, fb);
// a warm desk lamp over a dark wooden desk (the recap + proof scenes)
function desk(c) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#2b2622'], [1, '#14110f']]); c.fillRect(0, 0, W, H);
  c.fillStyle = rad(c, 270, 360, 10, 470, [[0, 'rgba(255,220,160,0.24)'], [1, 'rgba(255,220,160,0)']]); c.fillRect(0, 0, W, H);
}
// a plain round "agency" badge with a question mark (no real agency is named: none was ever established)
function badge(c, x, y, r, k, cross = 0) {
  if (k <= 0) return; c.save(); c.translate(x, y); const s = ease.back(clamp(k)); c.scale(s, s); c.globalAlpha *= clamp(k * 2);
  cel(c, () => circ(c, 0, 0, r), '#3b4766', '#283149', [r * 0.15, 0], 2.6); cel(c, () => circ(c, 0, 0, r * 0.72), '#c9b25a', '#a48e3e', [r * 0.1, 0], 2.2);
  c.font = `900 ${r * 0.9}px "Segoe UI"`; c.fillStyle = '#2a2030'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 0, 3);
  if (cross > 0) { c.strokeStyle = RED; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r, -r); c.lineTo(lerp(-r, r, clamp(cross * 2)), lerp(-r, r, clamp(cross * 2))); if (cross > 0.5) { c.moveTo(r, -r); c.lineTo(lerp(r, -r, clamp(cross * 2 - 1)), lerp(-r, r, clamp(cross * 2 - 1))); } c.stroke(); }
  c.restore();
}
// a white lab coat for the scientist (adult.mjs person style)
const SCIENTIST = { skin: '#e2b896', hair: '#8a8a8e', top: '#cfd6de', jacket: '#f4f6f8', pants: '#3a3f4c', shoes: '#2a2026', hairStyle: 'neat' };
// a pulsing dashed circle on the map (southeastern Germany, roughly between Hamburg's and Rome's pins on the corkBoard)
const SE_DE = [345, 455];
function regionMark(c, t, k) {
  if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k * 2);
  const r = 46 + Math.sin(t * 4) * 4; c.setLineDash([10, 8]); c.lineDashOffset = -t * 30; c.strokeStyle = RED; c.lineWidth = 5; c.beginPath(); c.arc(SE_DE[0], SE_DE[1], r * ease.back(clamp(k)), 0, TAU); c.stroke(); c.setLineDash([]);
  c.fillStyle = rgba(RED, 0.15); c.fill(); c.restore();
}

// ---------------------------------------------------------------- the scenes
// 1. the recap: everything we know, one thing at a time — then her (no name), then the theory: a spy?
function sRecap(c, t, L) {
  desk(c);
  const dim = 1 - 0.75 * seg(t, L.a('r6') - 0.1, L.a('r6') + 0.4);
  c.save(); c.globalAlpha *= dim;
  // eight identities: registration cards fanning out at the top
  const ek = pop(t, L.a('r1'), 0.5);
  if (ek > 0) { for (let i = 0; i < 4; i++) regCard(c, 160 + i * 75, 250 + Math.abs(i - 1.5) * 14, '?????', clamp(ek * 3 - i * 0.4), { rot: (i - 1.5) * 0.12, s: 0.62, shades: i % 2, t }); bigTitle(c, '8 पहचानें', 270, 140, 40, ek, GOLD); }
  // two suitcases, wigs, currencies, the notebook
  const sk = pop(t, L.a('r2'), 0.35); if (sk > 0) { c.save(); c.globalAlpha *= clamp(sk * 2); c.translate(0, (1 - ease.out(sk)) * 40); suitcase(c, 160, 470, 150, 96); suitcase(c, 330, 474, 160, 102, 0, '#6e4a30'); c.restore(); }
  const wk = pop(t, L.a('r3'), 0.35); if (wk > 0) { c.save(); c.globalAlpha *= clamp(wk * 2); wigToon(c, 90, 600, 40); wigToon(c, 180, 590, 34, '#c9a46a'); wigToon(c, 260, 610, 30, '#7a4a2a'); c.restore(); }
  const mk = pop(t, L.a('r4'), 0.35); if (mk > 0) { c.save(); c.globalAlpha *= clamp(mk * 2); note(c, 420, 560, 'DM', '#8fc08a', -0.12); note(c, 470, 610, '£', '#a8b8e0', 0.1); note(c, 400, 650, 'F', '#e0b0c0', 0.05); note(c, 470, 520, 'kr', '#e0d08a', -0.2); c.restore(); }
  const nk = pop(t, L.a('r5'), 0.4); if (nk > 0) { c.fillStyle = rad(c, 450, 360, 10, 120, [[0, `rgba(255,220,120,${0.4 * nk})`], [1, 'rgba(255,220,120,0)']]); c.fillRect(330, 240, 240, 240); c.save(); c.translate(450, 360); c.rotate(0.1); c.scale(0.6 + 0.4 * ease.back(nk), 0.6 + 0.4 * ease.back(nk)); notebookToon(c, -55, -65, 110, 130); c.restore(); }
  c.restore();
  // her: nobody could find her real name; then the theory, the spy (fedora, sunglasses, collar up)
  const hk = seg(t, L.a('r6') + 0.1, L.a('r6') + 0.6), spy = seg(t, w(L, 'spy', 'जासूस', 1.2) - 0.3, w(L, 'spy', 'जासूस', 1.2) + 0.2);
  if (hk > 0) {
    c.save(); c.globalAlpha *= hk;
    const z = 1 + 0.05 * seg(t, L.a('r6'), L.b('spy')), P = { x: 270, y: 390, s: 300 * z, t, yaw: lerp(-0.2, 0.1, spy), tilt: 0.02, face: keys([[L.a('r6'), X('neutral', { lookX: -0.4, lookY: 0.2 })], [L.a('theory'), X('listen', { lookX: 0.2 }), 0.4], [L.a('spy'), X('wise', { lookX: 0, smirk: 0.3 }), 0.4]], t), blink: blink(t, 6) };
    if (spy < 0.5) { bust(c, WOMAN, P); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = lin(c, 120, 0, 420, 0, [[0, 'rgba(10,6,16,0.85)'], [0.5, 'rgba(10,6,16,0.15)'], [0.65, 'rgba(10,6,16,0)']]); c.fillRect(0, 0, W, H); c.restore(); }
    else womanSpy(c, P);
    c.restore();
    bigTitle(c, 'असली नाम: ?', 270, 110, 40, pop(t, L.a('r6') + 0.6) * (1 - seg(t, L.a('theory'), L.a('theory') + 0.3)), RED);
    bigTitle(c, 'एक थ्योरी…', 270, 110, 40, pop(t, L.a('theory') + 0.3) * (1 - seg(t, L.a('spy') - 0.2, L.a('spy'))), '#fff');
    bigTitle(c, 'जासूस?', 270, 110, 56, pop(t, w(L, 'spy', 'जासूस', 1.2)), GOLD);
    if (spy >= 0.5 && spy < 1) { c.fillStyle = `rgba(255,255,255,${0.5 * (1 - spy) * 2})`; c.fillRect(0, 0, W, H); }
  }
}
// 2. the Cold War: her route across Europe, the Iron Curtain, the spy in a corner; three "maybe"s
function sSpy(c, t, L) {
  corkBoard(c, t, seg(t, L.a('ops'), L.b('ops')), null);
  ironCurtain(c, t, seg(t, L.a('ops') + 0.3, L.b('ops') + 0.3));
  calendarCard(c, 120, 230, 'कोल्ड वॉर', '1970', pop(t, L.a('cold'), 0.4) * (1 - seg(t, L.a('wonder'), L.a('wonder') + 0.3)), 0.75);
  // the spy, watching from the bottom corner; her expression shifts with each "maybe"
  const sk = seg(t, L.a('wonder') - 0.2, L.a('wonder') + 0.4);
  if (sk > 0) {
    c.save(); c.globalAlpha *= sk;
    const f = keys([[L.a('wonder'), X('neutral', { lookX: -0.5 })], [L.a('p1'), X('hmm', { lookX: -0.6 }), 0.3], [L.a('p2'), X('wise', { lookX: -0.3, smirk: 0.4 }), 0.3], [L.a('p3'), X('stunned', { lookX: 0.6, lookY: 0.1 }), 0.25]], t);
    womanSpy(c, { x: 410, y: 520, s: 210, t, yaw: lerp(-0.3, 0.25, seg(t, L.a('p3'), L.a('p3') + 0.4)), tilt: 0.03, face: f, blink: blink(t, 7), shades: 1 - 0.85 * seg(t, L.a('p3') + 0.1, L.a('p3') + 0.5) });
    c.restore();
  }
  card(c, 270, 90, 'ख़ुफ़िया एजेंसी?', pop(t, w(L, 'wonder', 'एजेंसी', 6)), { size: 26, rot: -0.03, col: RED });
  [['p1', 'शायद: जानकारी इकट्ठा?', 470], ['p2', 'शायद: सीक्रेट ऑपरेशन?', 550], ['p3', 'शायद: किसी को पता चल गया?', 630]].forEach(([id, s, y], i) => card(c, 175, y, s, pop(t, L.a(id), 0.3), { size: 18, rot: (i - 1) * 0.04 }));
}
// 3. the problem: no agency ever established, the spy theory stamped as speculation, the notebook = a travel record
function sProof(c, t, L) {
  desk(c);
  bigTitle(c, 'लेकिन…', 270, 100, 44, pop(t, L.a('problem')) * (1 - seg(t, L.a('travel'), L.a('travel') + 0.3)), '#fff');
  const nv = seg(t, L.a('noev'), L.a('noev') + 0.4), xs = seg(t, w(L, 'noev', 'सबूत', 2) - 0.1, L.b('noev'));
  const out = 1 - seg(t, L.a('travel') - 0.1, L.a('travel') + 0.3);
  if (out > 0) {
    c.save(); c.globalAlpha *= out;
    for (let i = 0; i < 3; i++) badge(c, 130 + i * 140, 280, 52, clamp(nv * 3 - i * 0.5), clamp(xs * 3 - i));
    bigTitle(c, 'कोई सबूत नहीं', 270, 400, 38, pop(t, w(L, 'noev', 'सबूत', 2), 0.4), RED);
    // the spy theory: a file, then the stamp
    const fk = pop(t, L.a('spec') - 0.2, 0.4);
    if (fk > 0) { c.save(); c.translate(270, 560); c.rotate(-0.03); c.globalAlpha *= clamp(fk * 2); cel(c, () => { c.beginPath(); c.moveTo(-170, -80); c.lineTo(-90, -80); c.lineTo(-74, -64); c.lineTo(170, -64); c.lineTo(170, 100); c.lineTo(-170, 100); c.closePath(); }, '#c9a463', '#a3834a', [0, 8], 2.6); c.font = '800 26px "Nirmala UI"'; c.fillStyle = '#3a2a18'; c.textAlign = 'center'; c.fillText('जासूस वाली थ्योरी', 0, -18); c.restore(); }
    stamp(c, 270, 600, 'अटकल', seg(t, w(L, 'spec', 'अटकल', 2.2) - 0.1, w(L, 'spec', 'अटकल', 2.2) + 0.25), { size: 44 });
    c.restore();
  }
  // the notebook: not a spy code, a travel record (the first entry decoded)
  const tk = seg(t, L.a('travel') - 0.1, L.a('travel') + 0.4);
  if (tk > 0) {
    c.save(); c.globalAlpha *= tk;
    c.save(); c.translate(270, 300); c.rotate(-0.03); notebookToon(c, -190, -150, 380, 300, ['O 22 P', '28 L', 'N 4 R'], 3); c.restore();
    const d = seg(t, w(L, 'travel', 'ट्रैवल', 4) - 0.3, w(L, 'travel', 'ट्रैवल', 4) + 0.3);
    if (d > 0) { c.save(); c.globalAlpha *= d; c.strokeStyle = GOLD; c.lineWidth = 4; c.beginPath(); c.ellipse(140, 186, 70, 26, 0, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.moveTo(150, 214); c.quadraticCurveTo(170, 400, 230, 470); c.stroke(); c.font = '800 26px "Nirmala UI"'; c.fillStyle = GOLD; c.textAlign = 'center'; c.strokeStyle = 'rgba(0,0,0,0.7)'; c.lineWidth = 5; c.strokeText('O 22 P = 22 अक्टूबर • पेरिस', 270, 500); c.fillText('O 22 P = 22 अक्टूबर • पेरिस', 270, 500); c.restore(); }
    card(c, 160, 600, 'जासूसी कोड', pop(t, L.a('travel') + 0.3), { size: 22, rot: -0.05, x: seg(t, w(L, 'travel', 'कोड', 2.4) - 0.1, w(L, 'travel', 'कोड', 2.4) + 0.3) });
    card(c, 380, 620, 'ट्रैवल रिकॉर्ड ✓', pop(t, w(L, 'travel', 'ट्रैवल', 4)), { size: 22, rot: 0.04, col: '#2f6b3a' });
    c.restore();
  }
}
// 4. science, decades later: a lab, the tooth → isotopes → southeastern Germany; DNA → ancestry, but no name
function sScience(c, t, L) {
  const map = seg(t, L.a('germany') - 0.2, L.a('germany') + 0.2) * (1 - seg(t, L.a('ancestry') - 0.2, L.a('ancestry') + 0.2));
  // the lab
  sky(c, '#cfdce4', '#9fb2c0');
  c.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 4; i++) c.fillRect(30 + i * 130, 80, 90, 160);
  cel(c, () => { c.beginPath(); c.rect(-10, 560, W + 20, 400); }, '#e9eef2', '#c3ccd4', [0, -8], 2.6);
  cel(c, () => { c.beginPath(); c.rect(-10, 540, W + 20, 26); }, '#7f8c99', '#5d6874', [0, 6], 2.4);
  bigTitle(c, 'दशकों बाद…', 300, 150, 46, pop(t, L.a('decades')) * (1 - seg(t, L.a('dna'), L.a('dna') + 0.3)), '#2a2030');
  // the scientist at the bench, leaning in
  const lean = seg(t, L.a('dna'), L.a('dna') + 0.6) * 0.18;
  person(c, { x: 120, y: 560, h: 330, t, style: SCIENTIST, pose: { lean, armF: [0.9 + lean * 2, 0.6], armB: [0.3, 0.4] }, face: { expr: t > L.a('noname') ? 'sad' : t > L.a('iso') ? 'surprised' : 'confident', look: [1, 0.4] } });
  // the tooth under a lens, the isotope sample, the DNA helix
  const tk = pop(t, w(L, 'dna', 'दाँत', 3.5) - 0.1, 0.4), dk = pop(t, w(L, 'dna', 'डीएनए', 1) - 0.1, 0.4);
  toothToon(c, 300, 470, 38, tk);
  dnaToon(c, 450, 360, 300, t, dk);
  const ik = pop(t, L.a('iso'), 0.4);
  if (ik > 0) { c.save(); c.globalAlpha *= ik; c.strokeStyle = '#2a2030'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { const r = 60 + i * 14 + Math.sin(t * 3 + i) * 3; c.beginPath(); c.ellipse(300, 450, r, r * 0.35, 0.3, 0, TAU); c.stroke(); } c.restore(); card(c, 300, 620, 'आइसोटोप: बचपन की जगह?', ik, { size: 20, rot: 0.02 }); }
  // ancestry, but no name, no match, no family
  const ak = pop(t, L.a('ancestry'), 0.3), nm = seg(t, w(L, 'noname', 'नाम', 3.4) - 0.1, w(L, 'noname', 'नाम', 3.4) + 0.3);
  card(c, 300, 140, 'पूर्वज: कुछ सुराग़', ak * (1 - seg(t, L.a('nomatch'), L.a('nomatch') + 0.3)), { size: 22, rot: -0.03, col: '#2f6b3a' });
  card(c, 300, 140, 'नाम?', pop(t, L.a('noname') + 0.1) * (1 - seg(t, L.a('nomatch'), L.a('nomatch') + 0.3)) * (t > L.a('noname') ? 1 : 0), { size: 34, x: nm, col: RED });
  const m1 = seg(t, w(L, 'nomatch', 'मैच', 2.4) - 0.1, w(L, 'nomatch', 'मैच', 2.4) + 0.3), m2 = seg(t, w(L, 'nomatch', 'परिवार', 4) - 0.1, w(L, 'nomatch', 'परिवार', 4) + 0.3);
  card(c, 330, 120, 'पक्का मैच', pop(t, L.a('nomatch')), { size: 24, rot: -0.05, x: m1 }); card(c, 340, 200, 'परिवार', pop(t, L.a('nomatch') + 0.4), { size: 24, rot: 0.04, x: m2 });
  // the map: southeastern Germany, or a nearby region
  if (map > 0) {
    c.save(); c.globalAlpha *= map; corkBoard(c, t, 0, null); regionMark(c, t, seg(t, L.a('germany') + 0.3, L.a('germany') + 0.8));
    card(c, 300, 600, 'दक्षिण-पूर्वी जर्मनी… या आसपास?', pop(t, L.a('germany') + 0.6), { size: 20, rot: -0.02, col: RED }); c.restore();
  }
}
// 5. what happened: her route, the cut labels, the notebook, then nothing; police, scientists, journalists; still unknown
function sSum(c, t, L) {
  const dark = seg(t, L.a('sum4'), L.a('sum4') + 0.8) * (1 - seg(t, L.a('inv') - 0.2, L.a('inv') + 0.2));
  const inv = seg(t, L.a('inv') - 0.2, L.a('inv') + 0.3);
  if (inv < 1) {
    corkBoard(c, t, seg(t, L.a('sum1'), L.b('sum1')), null);
    card(c, 140, 600, 'MADE IN ?', pop(t, L.a('sum2')), { size: 20, rot: -0.06, x: seg(t, L.a('sum2') + 0.4, L.b('sum2')), bg: '#f3f0ea' });
    const nk = pop(t, L.a('sum3'), 0.4); if (nk > 0) { c.save(); c.translate(400, 600); c.rotate(0.08); c.scale(0.6 + 0.4 * ease.back(nk), 0.6 + 0.4 * ease.back(nk)); c.globalAlpha *= clamp(nk * 2); notebookToon(c, -60, -70, 120, 140, ['O 22 P', '28 L'], 2); c.restore(); }
    if (dark > 0) { c.fillStyle = `rgba(5,5,10,${0.85 * dark})`; c.fillRect(0, 0, W, H); bigTitle(c, 'और फिर… चली गई', 270, 400, 40, dark, '#ddd'); }
  }
  if (inv > 0) {
    c.save(); c.globalAlpha *= inv;
    c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#1c1a26'], [1, '#0a0910']]); c.fillRect(0, 0, W, H);
    // the people who tried: the police (the investigator), science, the press
    const a = L.a('inv'), pk = pop(t, a, 0.4), sk = pop(t, w(L, 'inv', 'वैज्ञानिकों', 1.6), 0.4), jk = pop(t, w(L, 'inv', 'पत्रकारों', 3.2), 0.4);
    if (pk > 0) { c.save(); c.globalAlpha *= clamp(pk * 2); bust(c, COP, { x: 100, y: 330, s: 130, t, yaw: 0.25, face: X('hmm', { lookX: 0.5 }), blink: blink(t, 4) }); c.restore(); card(c, 100, 520, 'पुलिस', pk, { size: 20 }); }
    if (sk > 0) { c.save(); c.globalAlpha *= clamp(sk * 2); person(c, { x: 270, y: 470, h: 250, t, style: SCIENTIST, face: { expr: 'tired', look: [0, 0.3] } }); dnaToon(c, 320, 250, 90, t, 1); c.restore(); card(c, 270, 520, 'वैज्ञानिक', sk, { size: 20 }); }
    if (jk > 0) { c.save(); c.globalAlpha *= clamp(jk * 2); c.translate(440, 330); c.rotate(0.06); cel(c, () => { c.beginPath(); c.rect(-70, -90, 140, 180); }, '#ece6d6', '#cfc6b0', [0, 6], 2.4); c.font = '900 20px "Segoe UI"'; c.fillStyle = '#2a2030'; c.textAlign = 'center'; c.fillText('NEWS', 0, -60); c.fillStyle = '#9aa0a8'; for (let i = 0; i < 6; i++) c.fillRect(-56, -40 + i * 18, i === 0 ? 112 : 80 + (i % 2) * 30, 8); c.font = '900 40px "Segoe UI"'; c.fillStyle = RED; c.fillText('?', 40, 70); c.restore(); card(c, 440, 520, 'पत्रकार', jk, { size: 20 }); }
    stamp(c, 270, 620, 'पहचान: अज्ञात', seg(t, L.a('still') + 0.3, L.a('still') + 0.6), { size: 38 });
    c.restore();
  }
}
// 6. three questions, three faces of her; then "maybe we'll never know"
function sQs(c, t, L) {
  sky(c, '#1a0f16', '#05040a');
  c.fillStyle = rad(c, 270, 380, 20, 380, [[0, 'rgba(150,60,70,0.3)'], [1, 'rgba(150,60,70,0)']]); c.fillRect(0, 0, W, H);
  const a1 = L.a('q1'), a2 = L.a('q2'), a3 = L.a('q3'), nv = seg(t, L.a('never'), L.a('never') + 0.6);
  const P = { x: 270, y: 400, s: 310, t, blink: blink(t, 8) };
  c.save(); c.globalAlpha *= 1 - 0.6 * nv;
  if (t < a2 - 0.1) womanSpy(c, { ...P, yaw: 0.1, face: X('wise', { smirk: 0.35, lookX: 0.2 }) });
  else if (t < a3 - 0.1) { bust(c, WOMAN, { ...P, yaw: -0.55, tilt: -0.05, face: X('frustrated', { lookX: -0.9, lookY: 0.1, browIn: 0.9 }) }); accent(c, 'sweat', 360, 250, 18, t, { k: 1 }); }
  else bust(c, WOMAN, { ...P, yaw: 0.05, tilt: 0.04, face: keys([[a3, X('neutral', { lookX: 0, lookY: 0.4, lidL: 0.7, lidR: 0.7 })], [L.a('never'), X('sleepy', { lookY: 0.6 }), 0.8]], t) });
  c.restore();
  bigTitle(c, 'जासूस?', 270, 110, 50, pop(t, a1) * (1 - seg(t, a2 - 0.1, a2)), GOLD);
  bigTitle(c, 'किसी चीज़ से भाग रही थी?', 270, 110, 34, pop(t, a2) * (1 - seg(t, a3 - 0.1, a3)), '#fff');
  bigTitle(c, 'या कोई और कहानी?', 270, 110, 40, pop(t, a3) * (1 - seg(t, L.a('never') - 0.1, L.a('never'))), RED);
  if (nv > 0) { c.fillStyle = `rgba(0,0,0,${0.45 * nv})`; c.fillRect(0, 0, W, H); bigTitle(c, 'शायद कभी नहीं…', 270, 120, 44, nv, '#ddd'); }
}
// 7. the ending: Isdalen at dusk; the names she used and the places she went drift away; "Isdal Woman"; her face, fading
const NAMES = ['Genevieve Lancier', 'Claudia Tielt', 'Claudia Nielsen', 'Alexia Zarna-Merchez', 'Vera Jarle', 'Elisabeth Leenhouwfr'];
const PLACES = ['पेरिस', 'ब्रसेल्स', 'बासेल', 'ओस्लो', 'बर्गन'];
function drift(c, t, items, a, b, font, col, seed) {
  const r = rng(seed);
  items.forEach((s, i) => {
    const t0 = a + i * (b - a) / items.length * 0.7, age = t - t0, x = 80 + r() * 380, y0 = 300 + r() * 240; if (age < 0) return;
    const k = clamp(age / 0.5) * (1 - clamp((age - 2.2) / 1.2)); if (k <= 0) return;
    c.save(); c.globalAlpha = k; c.font = font; c.textAlign = 'center'; c.fillStyle = col; c.strokeStyle = 'rgba(0,0,0,0.6)'; c.lineWidth = 4; c.strokeText(s, x, y0 - age * 26); c.fillText(s, x, y0 - age * 26); c.restore();
  });
}
function sEnd(c, t, L) {
  // dusk over the valley
  sky(c, '#251d33', '#c47f68', 0, 560);
  mountain(c, [[-20, 560], [-20, 140], [120, 230], [230, 480], [260, 580]], '#2f2a3c', '#221e2e', null);
  mountain(c, [[560, 560], [560, 110], [430, 210], [320, 460], [290, 580]], '#352f44', '#262234', null);
  mountain(c, [[180, 580], [270, 330], [370, 580]], '#4a4058', '#3a3248', '#d9c4cc');
  mist(c, t, 470, 1.1, '220,200,215');
  c.fillStyle = lin(c, 0, 560, 0, H, [[0, '#3b3436'], [1, '#18151a']]); c.fillRect(0, 560, W, H);
  bareTree(c, 70, 640, 200, 3); bareTree(c, 480, 630, 170, 9);
  boulder(c, 380, 700, 52, 4, '#4a4650'); boulder(c, 130, 712, 44, 11, '#4a4650'); boulder(c, 500, 708, 36, 7, '#4a4650');
  card(c, 270, 90, 'इसडालेन', pop(t, L.a('world')) * (1 - seg(t, L.a('names'), L.a('names') + 0.3)), { size: 26, bg: 'rgba(239,228,204,0.9)' });
  // the names she used, the places she went — drifting up and away
  drift(c, t, NAMES, L.a('names'), L.b('places') + 1.2, 'italic 800 24px "Segoe UI"', GOLD, 501);
  drift(c, t, PLACES, L.a('places'), L.b('places') + 1.5, '800 24px "Nirmala UI"', '#e9e1cf', 502);
  bigTitle(c, 'असली नाम: ?', 270, 110, 40, pop(t, L.a('born') + 0.3) * (1 - seg(t, L.a('remembered'), L.a('remembered') + 0.3)), RED);
  bigTitle(c, 'इसडाल वुमन', 270, 110, 52, pop(t, w(L, 'remembered', 'इसडाल', 1.5) - 0.1, 0.5) * (1 - seg(t, L.a('haunt') + 0.6, L.a('haunt') + 1.2)), GOLD);
  // her face appears over the valley, half in shadow, no sunglasses now; she looks down, then away; and fades
  const fk = seg(t, L.a('haunt'), L.a('haunt') + 1.2) * (1 - seg(t, w(L, 'who', 'कौन', 2.4), L.b('who') + 0.6));
  if (fk > 0) {
    c.save(); c.globalAlpha *= fk * 0.92;
    const f = keys([[L.a('haunt'), X('neutral', { lookY: 0.5, lidL: 0.75, lidR: 0.75 })], [L.a('life'), X('sleepy', { lookY: 0.2, lookX: -0.3, smile: 0.05 }), 0.8], [L.a('who'), X('neutral', { lookX: 0, lookY: 0, lidL: 0.9, lidR: 0.9 }), 0.6]], t);
    bust(c, WOMAN, { x: 270, y: 360, s: 300 * (1 + 0.04 * seg(t, L.a('haunt'), L.b('who'))), t, yaw: lerp(-0.2, 0, seg(t, L.a('life'), L.a('who'))), face: f, blink: blink(t, 6) });
    c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = lin(c, 110, 0, 430, 0, [[0, 'rgba(20,12,30,0.95)'], [0.45, 'rgba(20,12,30,0.25)'], [0.62, 'rgba(20,12,30,0)']]); c.fillRect(0, 0, W, H); c.restore();
    c.restore();
  }
  bigTitle(c, 'वो कौन थी?', 270, 640, 44, pop(t, w(L, 'who', 'कौन', 2.4), 0.5) * (1 - seg(t, L.a('ask') - 0.1, L.a('ask') + 0.2)), '#fff');
}
const SCENES = [['r1', sRecap], ['cold', sSpy], ['problem', sProof], ['decades', sScience], ['sum1', sSum], ['q1', sQs], ['world', sEnd]];

const shot = base.shots[0];
export default {
  ...base,
  slug: 'isdal-woman-5-cartoon',
  // the cartoon look: no chalk board, the default pop-up subtitles, a gentle grade
  subStyle: undefined, subY: 770, bg: '#0b0d12', vignette: 0.55, grain: 0.04, grade: { col: '#2a3550', amt: 0.08, mode: 'soft-light' },
  cover: { shot: 'isdal', at: 0.14 },
  shots: [{ ...shot, draw: sequenceToon(K, SCENES, 5, null) }],
};
