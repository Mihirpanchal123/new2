// Psych text-reel #1 "SAME CHILD. TWO HOMES." (landscape 16:9, no voiceover: English text cards + speech bubbles,
// light piano score + purposeful SFX). Script: scripts/psych-text-reels-10.md (Reel 1).
// Split screen: the same Little Aarav in a cold home (left) and a warm home (right) -> 20 years later, two different
// adults -> twist: the "left" boy becomes a father, starts to say "Stop cry-", stops, kneels: "Come here."
// Build: node make.mjs --reel=psych1
import { W, H, clamp, lerp, seg, ease, rng, mix, rgba, lin, rad, rr, ell, circ, poly, clock } from '../engine.mjs';
import { PAL as P, person, joints, handAt, accent, strokeW, texture, impact, walk } from '../adult.mjs';
import { TF, HW, FLOOR, KID, SON, PAPA, MUMMY, BOSS, AH, KH, SH, pop, headAt, tears, layout, drawLayout, card, bubble, brokenBubble, crack, room, office, desk, chairBack, glass, shards, reportCard, drawing, dustpan, panel, divider, tags, STAND, CROSS, KNEEL, OPEN, HUG, FLOORSIT, SEAT } from '../textkit.mjs';

// ================================================================= the shots
const shots = [];
const add = s => shots.push({ tail: 0, ...s, min: s.d, noSubs: true });

// 0 HOOK: the same child on both sides
add({ id: 'hook', d: 4.2, tr: 'cut', draw(c, t, S) {
  for (const side of ['L', 'R']) panel(c, side, t, S.p, c => {
    room(c, HW, side === 'L' ? 'cold' : 'warm', t, { door: 400 });
    rr(c, 150, FLOOR - 50, 150, 50, 4); c.fillStyle = side === 'L' ? '#2e3a58' : '#a8754a'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); c.fillStyle = side === 'L' ? '#3a4766' : '#c08a58'; c.fillRect(152, FLOOR - 48, 146, 8);   // the step
    person(c, { x: 215, y: FLOOR, h: KH, flip: 1, t, style: KID, pose: { sit: 29, armF: [0.7, 0.9], armB: [0.6, 0.95], headTilt: side === 'L' ? 0.2 : -0.05 }, face: { expr: side === 'L' ? 'lonely' : 'happy', look: [0.5, side === 'L' ? 0.6 : -0.2] }, seed: side === 'L' ? 1 : 2 });
  }, 0.06);
  divider(c, t, ease.inOut(seg(t, 1.0, 1.7)));
  card(c, 'SAME CHILD.', W / 2, 64, 40, pop(t, 0, 0.2));
  card(c, 'TWO DIFFERENT *HOMES.*', W / 2, 122, 40, pop(t, 1.7), { hot: P.amber });
  tags(c, seg(t, 2.4, 3));
}, sfx: [[0, 'piano', { notes: [72, 79], gap: 0.25, gain: 0.8 }], [1.0, 'whoosh', { dur: 0.6, gain: 0.25 }], [1.7, 'pop', { f: 260, gain: 0.15 }]] });

// 1 THE FALL: "Stop crying. Boys don't cry." / "Come here. It's okay to cry."
add({ id: 'fall', d: 6.8, tr: 'fade', trd: 0.35, draw(c, t, S) {
  const run = t < 0.75, fallen = t >= 0.85;
  const kidAt = (side) => {
    if (run) { const x = lerp(70, 200, t / 0.75); return { x, y: FLOOR, h: KH, flip: 1, t, style: KID, pose: { ...walk(t * 14, 1.2), lean: 0.12 }, face: { expr: 'happy' } }; }
    if (!fallen) return { x: 205, y: FLOOR - 10, h: KH, flip: 1, t, style: KID, pose: { lean: 0.9, armF: [1.8, 0], armB: [1.6, 0], legB: [-0.8, -0.4] }, face: { expr: 'surprised' } };
    if (side === 'R' && t > 4.2) { const k = ease.inOut(seg(t, 4.2, 4.9)); return { x: lerp(205, 255, k), y: FLOOR, h: KH, flip: 1, t, style: KID, pose: k < 1 ? { ...walk(t * 10, 0.8) } : { armF: [1.3, 0.9], armB: [1.2, 0.9] }, face: { expr: k < 1 ? 'hurt' : 'sad', lid: k >= 1 ? 0.3 : undefined } }; }
    return { x: 205, y: FLOOR, h: KH, flip: 1, t, style: KID, pose: FLOORSIT, face: { expr: 'hurt', look: [0.4, 0.5] } };
  };
  for (const side of ['L', 'R']) panel(c, side, t, S.p, c => {
    room(c, HW, side === 'L' ? 'cold' : 'warm', t, { door: 400 });
    const K = kidAt(side);
    if (side === 'L') {
      person(c, { x: 400, y: FLOOR, h: AH, flip: -1, t, style: PAPA, pose: CROSS, face: { expr: 'annoyed', talk: t > 1.4 && t < 2.6 ? 1 : 0, look: [0.3, 0.6] } });
      person(c, K); if (fallen) tears(c, K, t, 1);
    } else {
      const kneel = t > 3.3, hugging = t > 4.9;
      person(c, K); if (fallen && t < 4.9) tears(c, K, t, 1 - seg(t, 4.4, 4.9));
      person(c, { x: hugging ? 330 : lerp(400, 345, ease.inOut(seg(t, 3.0, 3.6))), y: FLOOR, h: AH * 0.95, flip: -1, t, style: MUMMY, pose: hugging ? { ...KNEEL, ...HUG, lean: 0.22 } : kneel ? { ...KNEEL, ...OPEN } : { armF: [0.3, 0.4], armB: [0.2, 0.4] }, face: { expr: hugging ? 'happy' : 'sad', talk: t > 3.6 && t < 4.7 ? 1 : 0, lid: hugging ? 0.35 : undefined } });
    }
  });
  divider(c, t); tags(c, 1);
  if (t > 0.78 && t < 1.1) accent(c, 'pop', 205, FLOOR - 70, 26, t, { col: P.creamL });
  bubble(c, 262, 112, 'STOP CRYING. BOYS DON\'T *CRY.*', pop(t, 1.4), { to: [395, 190], hot: P.coralD, max: 360 });
  bubble(c, HW + 225, 112, 'COME HERE. IT\'S OKAY TO *CRY.*', pop(t, 3.6), { to: [HW + 330, 260], hot: P.tealD, max: 360 });
}, sfx: [[0.1, 'run', { n: 3, gain: 0.25 }], [0.82, 'thud', { gain: 0.7 }], [1.0, 'sob', { dur: 2.4, gain: 0.05 }], [1.4, 'hit', { gain: 0.35 }], [3.6, 'chime', { gain: 0.8 }]] });

// 2 THE GLASS
add({ id: 'glass', d: 6.0, tr: 'fade', trd: 0.35, draw(c, t, S) {
  const drop = seg(t, 0.45, 0.72), broke = t >= 0.72;
  for (const side of ['L', 'R']) panel(c, side, t, S.p, c => {
    room(c, HW, side === 'L' ? 'cold' : 'warm', t, { door: 410, winX: 60 });
    const flinch = side === 'L' && t > 1.0;
    const kid = { x: 170, y: FLOOR, h: KH, flip: 1, t, style: KID, pose: t < 0.45 ? { armF: [1.2, 0.3], armB: [0, 0.1] } : flinch ? { shrug: 1.6, armF: [0.5, 1.6], armB: [0.4, 1.7], headTilt: 0.25, headY: 2 } : { armF: [0.9, 0.3], armB: [0, 0.1] }, face: { expr: flinch ? 'hurt' : side === 'R' && t > 3.6 ? 'happy' : 'surprised', look: [0.6, 0.4] } };
    if (side === 'L') person(c, { x: 360, y: FLOOR, h: AH, flip: -1, t, style: PAPA, pose: t > 1.0 ? { armF: [1.45, 0.15 + Math.sin(t * 9) * 0.06], handF: 'point', armB: [0.1, 0.2] } : STAND, face: { expr: 'annoyed', talk: t > 1.0 && t < 2.6 ? 1 : 0, look: [0, 0.6] } });
    else { const crouch = t > 3.2; person(c, { x: crouch ? 300 : 360, y: FLOOR, h: AH, flip: -1, t, style: PAPA, pose: crouch ? { ...KNEEL, armF: [0.9, 0.4], armB: [0.6, 0.3], lean: 0.25 } : STAND, face: { expr: crouch ? 'happy' : 'surprised', talk: t > 3.4 && t < 4.8 ? 1 : 0, look: [0, 0.7] } }); if (crouch) { const [hx, hy] = handAt({ x: 300, y: FLOOR, h: AH, flip: -1, pose: { ...KNEEL, armF: [0.9, 0.4], lean: 0.25 } }); dustpan(c, hx - 30, hy + 4); } }
    person(c, kid);
    if (!broke) { const [hx, hy] = handAt({ ...kid, pose: { armF: [1.2, 0.3] } }); glass(c, hx + 6, lerp(hy, FLOOR - 10, ease.in(drop)), drop * 3); }
    else shards(c, 245, FLOOR + 6, seg(t, 0.72, 0.95));
  });
  divider(c, t); tags(c, 1);
  bubble(c, 290, 112, 'HOW MANY TIMES HAVE I *TOLD* YOU?', pop(t, 1.0), { to: [365, 200], hot: P.coralD });
  bubble(c, HW + 240, 112, 'IT\'S OKAY. LET\'S *CLEAN* IT TOGETHER.', pop(t, 3.4), { to: [HW + 300, 290], hot: P.tealD, max: 320 });
}, sfx: [[0.72, 'shatter', {}], [1.0, 'hit', { gain: 0.3 }], [3.4, 'chime', { gain: 0.7, notes: [79, 83, 86] }]] });

// 3 THE REPORT CARD (72/100)
add({ id: 'report', d: 6.0, tr: 'fade', trd: 0.35, draw(c, t, S) {
  for (const side of ['L', 'R']) panel(c, side, t, S.p, c => {
    room(c, HW, side === 'L' ? 'cold' : 'warm', t, { door: 410 });
    const hand = t > 0.2, sadK = side === 'L' && t > 1.2;
    const kid = { x: 175, y: FLOOR, h: KH, flip: 1, t, style: KID, pose: sadK ? { armF: [0.9, 0.2], armB: [0, 0.1], headTilt: 0.3, headY: 1.5 } : { armF: hand ? [1.35, 0.1] : [0.4, 0.3], armB: [0, 0.1] }, face: { expr: sadK ? 'sad' : side === 'R' && t > 3.2 ? 'happy' : 'neutral', look: sadK ? [0.2, 1] : [0.6, -0.4] } };
    if (side === 'L') person(c, { x: 350, y: FLOOR, h: AH, flip: -1, t, style: PAPA, pose: t > 0.8 ? { armF: [1.0 + Math.max(0, Math.sin(t * 8)) * 0.15, 0.3], handF: 'point', armB: [0.1, 0.2] } : CROSS, face: { expr: 'annoyed', talk: t > 0.8 && t < 2.0 ? 1 : 0, look: [0, 0.7] } });
    else person(c, { x: t > 3.0 ? 290 : 350, y: FLOOR, h: AH, flip: -1, t, style: PAPA, pose: t > 3.0 ? { ...KNEEL, armF: [1.1, 0.25], armB: [0.4, 0.2] } : STAND, face: { expr: t > 3.0 ? 'happy' : 'neutral', talk: t > 3.2 && t < 4.6 ? 1 : 0, look: [0, 0.3] } });
    person(c, kid);
    const [hx, hy] = handAt(kid);
    if (side === 'R' && t > 3.0) reportCard(c, 90, FLOOR - 4, -1.4, 0.9);   // put aside on the floor
    else reportCard(c, hx + 10, hy - 18, sadK ? 0.4 : -0.1);
  });
  divider(c, t); tags(c, 1);
  bubble(c, 280, 112, 'WHAT ABOUT THE OTHER *28?*', pop(t, 0.8), { to: [355, 200], hot: P.coralD });
  bubble(c, HW + 240, 112, 'WHAT DID YOU *ENJOY* LEARNING?', pop(t, 3.2), { to: [HW + 300, 290], hot: P.tealD });
}, sfx: [[0.2, 'paper', { n: 8, gain: 0.25 }], [0.8, 'tap', { gain: 0.4 }], [1.05, 'tap', { gain: 0.4 }], [3.2, 'chime', { gain: 0.7, notes: [76, 81, 84] }]] });

// 4 THE DRAWING: "Not now." / "Show me."
add({ id: 'drawing', d: 5.2, tr: 'fade', trd: 0.35, draw(c, t, S) {
  for (const side of ['L', 'R']) panel(c, side, t, S.p, c => {
    room(c, HW, side === 'L' ? 'cold' : 'warm', t, { door: 420 });
    const arrive = ease.out(seg(t, 0, 0.6)), x = lerp(40, 180, arrive), lowered = side === 'L' && t > 1.6;
    const kid = { x, y: FLOOR, h: KH, flip: 1, t, style: KID, pose: arrive < 1 ? { ...walk(t * 13, 1), armF: [2.0, 0.1] } : lowered ? { armF: [lerp(2.0, 0.3, seg(t, 1.6, 2.2)), 0.1], armB: [0, 0.1], headTilt: 0.25 } : side === 'R' && t > 2.2 ? { armF: [1.6, -0.2], armB: [1.4, -0.2] } : { armF: [2.0, 0.1], armB: [0, 0.1] }, face: { expr: lowered ? 'sad' : 'happy', look: lowered ? [0.2, 1] : [0.6, -0.5] } };
    if (side === 'L') { // on the phone, turned away, waving him off
      person(c, { x: 360, y: FLOOR, h: AH, flip: 1, t, style: PAPA, pose: { armF: [0.55, 2.35], armB: [1.2 + Math.sin(t * 10) * 0.25, 0.5], handB: 'open' }, prop: { type: 'phone', on: true, rot: 0.3 }, face: { expr: 'annoyed', talk: t > 0.7 && t < 1.3 ? 1 : 0.4 } });
      person(c, kid); if (!S.hideD) { const [hx, hy] = handAt(kid); drawing(c, hx + 8, hy - 20, lowered ? 0.6 * seg(t, 1.6, 2.2) : -0.08); }
    } else {
      const lift = t > 2.4;
      // the phone face-down on a stool
      rr(c, 385, FLOOR - 62, 86, 12, 4); c.fillStyle = '#a8754a'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke(); c.fillStyle = '#8a5a32'; c.fillRect(392, FLOOR - 50, 8, 50); c.fillRect(456, FLOOR - 50, 8, 50); rr(c, 405, FLOOR - 70, 40, 8, 2); c.fillStyle = '#1a2133'; c.fill(); c.stroke();
      const papa = { x: 320, y: FLOOR, h: AH, flip: -1, t, style: PAPA, pose: lift ? { ...KNEEL, armF: [2.45, 0.3], armB: [2.35, 0.3] } : { ...KNEEL, armF: [1.4, 0.2], armB: [1.2, 0.2] }, face: { expr: 'happy', talk: t > 2.4 && t < 3.0 ? 1 : 0, look: [0, lift ? -0.8 : 0.4] } };
      person(c, kid); person(c, papa);
      const [hx, hy] = lift ? handAt(papa) : handAt(kid); drawing(c, hx + (lift ? -14 : 8), hy - (lift ? 26 : 20), 0, lift ? 1.25 : 1);
      if (lift) accent(c, 'sparkle', hx - 60, hy - 50, 12, t, { col: P.amberL });
    }
  });
  divider(c, t); tags(c, 1);
  bubble(c, 300, 112, 'NOT *NOW.*', pop(t, 0.7), { to: [360, 190], hot: P.coralD, size: 24 });
  bubble(c, HW + 160, 100, '*SHOW* ME.', pop(t, 2.4), { to: [HW + 300, 250], hot: P.tealD, size: 24 });
}, sfx: [[0.05, 'run', { n: 3, gain: 0.22 }], [0.7, 'hit', { gain: 0.25 }], [1.7, 'paper', { n: 6, gain: 0.15 }], [2.4, 'chime', { gain: 0.8 }], [2.5, 'sparkle', { gain: 0.6 }]] });

// 5 TIME JUMP
add({ id: 'jump', d: 2.6, tr: 'brush', trd: 0.7, draw(c, t, S) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, P.navyM], [1, P.navyD]]); c.fillRect(0, 0, W, H);
  clock(c, W / 2, H / 2 + 20, 120, t * 6, 8, '#f3e9d2', '#cc8424');
  c.fillStyle = 'rgba(11,20,40,0.55)'; c.fillRect(0, 0, W, H);
  card(c, '*20 YEARS LATER*', W / 2, H / 2, 54, pop(t, 0.35), { hot: P.amber, band: false });
}, sfx: [[0, 'whoosh', { dur: 0.7, gain: 0.35 }], [0.4, 'tick', { n: 4, gap: 0.3, gain: 0.25 }]] });

// 6 THE BOSS: "Can I see you for a minute?"
add({ id: 'boss', d: 6.4, tr: 'fade', trd: 0.45, draw(c, t, S) {
  for (const side of ['L', 'R']) panel(c, side, t, S.p, c => {
    office(c, HW, side === 'L' ? 'cold' : 'warm', t);
    const L = side === 'L', panic = L && t > 2.4, turned = !L && t > 4.0;
    const bx = lerp(520, 400, ease.out(seg(t, 0, 0.7)));
    const sh = panic ? [Math.sin(t * 60) * 1.6, 0] : [0, 0];
    chairBack(c, 150);
    person(c, { x: 150 + sh[0], y: FLOOR, h: AH, flip: 1, t, style: undefined, pose: turned ? { sit: 25, lean: -0.08, armF: [0.6, 0.7], armB: [0.5, 0.7] } : panic ? { ...SEAT, shrug: 1.2, armF: [1.3, 0.2] } : SEAT, face: { expr: panic ? 'surprised' : turned ? 'happy' : 'neutral', look: panic ? [0.8, 0] : [0.6, 0.2], talk: turned && t < 5.2 ? 1 : 0 } });
    desk(c, 140, t, 'work', L);
    person(c, { x: bx, y: FLOOR, h: AH * 1.02, flip: -1, t, style: BOSS, pose: t < 0.7 ? { ...walk(t * 9, 0.8) } : { armF: [0.3, 0.6], armB: [0.1, 0.3], lean: 0.08 }, face: { expr: 'neutral', talk: t > 0.6 && t < 1.8 ? 1 : 0, look: [0, 0.4] } });
    if (panic) { accent(c, 'sweat', 196, 216, 14, t, { k: seg(t, 2.5, 2.8) }); accent(c, 'pop', 180, 200, 30, t, { col: P.coralL, k: seg(t, 2.4, 2.6) }); }
  });
  divider(c, t); tags(c, 1);
  card(c, 'BOSS: "CAN I SEE YOU FOR A *MINUTE?*"', W / 2, 52, 30, pop(t, 0.6), { hot: P.amber });
  bubble(c, 210, 150, 'WHAT DID I DO *WRONG?*', pop(t, 2.4), { to: [175, 215], thought: true, hot: P.coralD });
  bubble(c, HW + 230, 150, 'SURE. WHAT\'S *UP?*', pop(t, 4.1), { to: [HW + 180, 225], hot: P.tealD });
}, sfx: [[0.1, 'steps', { n: 3, gain: 0.2, gap: 0.3 }], [0, 'typing', { n: 10, gain: 0.12 }], [2.4, 'heartbeat', { n: 3, gap: 0.55, gain: 0.7 }], [4.1, 'chime', { gain: 0.6, notes: [79, 83] }]] });

// 7 THE MISTAKE
add({ id: 'mistake', d: 5.4, tr: 'fade', trd: 0.35, draw(c, t, S) {
  for (const side of ['L', 'R']) panel(c, side, t, S.p, c => {
    office(c, HW, side === 'L' ? 'cold' : 'warm', t);
    const L = side === 'L';
    if (L) {
      const closed = t > 1.0, look = t > 1.2 ? Math.sin(t * 5) : 0;
      chairBack(c, 150);
      person(c, { x: 150, y: FLOOR, h: AH, flip: 1, t, style: undefined, pose: t > 0.8 && t < 1.05 ? { ...SEAT, armF: [1.5, 0.1] } : { ...SEAT, shrug: t > 1.2 ? 0.8 : 0, headTilt: t > 1.2 ? look * 0.12 : 0 }, face: { expr: 'surprised', look: [t > 1.2 ? (look < 0 ? -1 : 0.9) : 0.9, 0] }, prev: t > 0.8 && t < 1.05 ? { x: 150, y: FLOOR, h: AH, pose: { ...SEAT, armF: [1.0, 0.6] } } : null });
      desk(c, 140, t, closed ? 'work' : 'error', true);
      if (t > 1.2) accent(c, 'sweat', 196, 214, 13, t);
    } else {
      const stand = t > 2.0;
      if (!stand) chairBack(c, 150);
      person(c, { x: stand ? 230 : 150, y: FLOOR, h: AH, flip: stand ? 1 : 1, t, style: undefined, pose: stand ? { armF: [0.9, 0.9], armB: [0.2, 0.2] } : SEAT, face: { expr: stand ? 'confident' : 'surprised', talk: stand && t > 2.4 && t < 4 ? 1 : 0, look: [0.6, 0] } });
      if (!stand) desk(c, 140, t, 'error', false);
      person(c, { x: 400, y: FLOOR, h: AH * 1.02, flip: -1, t, style: BOSS, pose: { armF: [0.3, 0.6], armB: [0.1, 0.3] }, pose2: 0, face: { expr: t > 4.0 ? 'happy' : 'neutral', look: [0, 0.3] } });
      if (t > 4.0) { /* the boss nods */ }
    }
  });
  divider(c, t); tags(c, 1);
  card(c, 'A MISTAKE AT *WORK.*', W / 2, 52, 30, pop(t, 0.1), { hot: P.coral });
  bubble(c, 230, 150, 'NOBODY CAN *KNOW.*', pop(t, 1.3), { to: [180, 210], thought: true, hot: P.coralD });
  bubble(c, HW + 240, 150, 'I MADE A MISTAKE. I\'LL *FIX* IT.', pop(t, 2.4), { to: [HW + 255, 210], hot: P.tealD, max: 380 });
}, sfx: [[0.15, 'glitch', {}], [0.9, 'swish', { gain: 0.35 }], [0.95, 'tap', { gain: 0.5 }], [2.4, 'chime', { gain: 0.6, notes: [76, 79, 83] }]] });

// 8 THE LINE: same child, different homes, different adults
add({ id: 'line', d: 4.8, tr: 'fade', trd: 0.45, draw(c, t, S) {
  for (const side of ['L', 'R']) panel(c, side, t, S.p, c => {
    room(c, HW, side === 'L' ? 'cold' : 'warm', t, {});
    const L = side === 'L';
    person(c, { x: L ? 300 : 180, y: FLOOR + 6, h: AH * 0.98, flip: L ? 1 : -1, t, style: undefined, pose: L ? { armF: [0.1, 0.1], armB: [0, 0.1], shrug: 0.6, headTilt: 0.15 } : { armF: [0.15, 0.3], armB: [0.05, 0.2] }, face: { expr: L ? 'tired' : 'confident', look: [0.5, L ? 0.5 : 0] } });
  }, 0.08);
  divider(c, t, 1, 0.6 + 0.3 * Math.sin(t * 3)); tags(c, 1);
  card(c, 'SAME CHILD. DIFFERENT *HOMES.*', W / 2, 60, 36, pop(t, 0.2), { hot: P.amber });
  card(c, 'DIFFERENT *ADULTS.*', W / 2, 122, 44, pop(t, 2.3), { hot: P.coral });
}, sfx: [[0.2, 'pop', { f: 240, gain: 0.12 }], [2.3, 'impact', { gain: 0.35 }]] });

// 9 THE TWIST: the left boy is a father now
add({ id: 'twist', d: 12.0, tr: 'black', trd: 1.0, draw(c, t, S) {
  // camera: slow push, then pull out as the warm light comes in
  const z = 1.04 + 0.05 * seg(t, 0, 7) - 0.07 * ease.inOut(seg(t, 7.2, 11));
  const warm = ease.inOut(seg(t, 5.0, 8.5));
  c.save(); c.translate(W / 2, 330); c.scale(z, z); c.translate(-W / 2, -330);
  room(c, W, 'night', t, { door: 820, winX: 90, frameX: 470 });
  // the toddler runs, falls, cries
  const fall = 1.0, kneel = 4.3, hugT = 5.6;
  let son;
  if (t < fall) son = { x: lerp(250, 380, t / fall), y: FLOOR, h: SH, flip: 1, t, style: SON, pose: walk(t * 15, 1.1), face: { expr: 'happy' } };
  else if (t < 1.15) son = { x: 385, y: FLOOR - 8, h: SH, flip: 1, t, style: SON, pose: { lean: 0.9, armF: [1.8, 0], armB: [1.6, 0] }, face: { expr: 'surprised' } };
  else if (t < hugT - 0.6) son = { x: 385, y: FLOOR, h: SH, flip: 1, t, style: SON, pose: FLOORSIT, face: { expr: 'hurt', look: [0.5, 0] } };
  else { const k = ease.inOut(seg(t, hugT - 0.6, hugT)); son = { x: lerp(385, 458, k), y: FLOOR, h: SH, flip: 1, t, style: SON, pose: k < 1 ? walk(t * 10, 0.7) : { armF: [1.3, 0.9], armB: [1.2, 0.9] }, face: { expr: k < 1 ? 'hurt' : 'happy', lid: k >= 1 ? 0.3 : undefined } }; }
  const dadX = t < kneel ? 640 : lerp(640, 535, ease.inOut(seg(t, kneel, kneel + 0.5)));
  const dadPose = t < 1.6 ? STAND : t < 3.2 ? { armF: [0.9, 0.5], armB: [0.2, 0.2], lean: -0.04 } : t < kneel ? { armF: [0.2, 0.3], armB: [0.1, 0.2], headTilt: 0.12 } : t < hugT ? { ...KNEEL, ...OPEN } : { ...KNEEL, armF: [0.55, 0.75], armB: [0.45, 0.8], lean: 0.4 };
  const dadFace = t < 1.6 ? { expr: 'surprised', look: [0, 0.6] } : t < 3.2 ? { expr: 'annoyed', talk: 0.8, look: [0, 0.6] } : t < kneel ? { expr: 'hurt', look: [0, 0.4] } : t < hugT ? { expr: 'sad', talk: t > kneel + 0.3 && t < kneel + 1 ? 1 : 0 } : { expr: 'happy', lid: 0.32 };
  person(c, son);
  if (t > 1.15 && t < hugT) tears(c, son, t, 1 - seg(t, hugT - 0.8, hugT));
  person(c, { x: dadX, y: FLOOR, h: AH * 1.05, flip: -1, t, style: undefined, pose: dadPose, face: dadFace });
  if (t > 1.0 && t < 1.3) accent(c, 'pop', 390, FLOOR - 60, 24, t, { col: P.creamL });
  c.restore();
  // warm light floods in from the window side
  c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = warm * 0.18; c.fillStyle = '#8a5418'; c.fillRect(0, 0, W, H); c.restore();
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = warm; c.fillStyle = rad(c, 520, 300, 20, 520, [[0, 'rgba(255,190,110,0.42)'], [1, 'rgba(255,190,110,0)']]); c.fillRect(0, 0, W, H); c.restore();
  if (t < 0.6) card(c, 'HE GREW UP IN *HOME 1.*', W / 2, 60, 30, 1, { hot: P.greyL, alpha: 1 });
  else card(c, 'HE GREW UP IN *HOME 1.*', W / 2, 60, 30, 1, { hot: P.greyL, alpha: 1 - seg(t, 1.4, 1.8) });
  // "STOP CRY—" types, cracks, shatters
  const bx = 690, by = 150;
  if (t > 1.6 && t < 3.25) { bubble(c, bx, by, 'STOP *CRY—*', pop(t, 1.6, 0.2), { to: [650, 225], reveal: seg(t, 1.7, 2.5), size: 30, hot: P.coralD, minW: 200 }); crack(c, bx, by, seg(t, 2.75, 3.15), t); }
  if (t >= 3.25 && t < 4.2) brokenBubble(c, bx, by, 'STOP *CRY—*', seg(t, 3.25, 4.2), { size: 30, hot: P.coralD });
  bubble(c, 650, 150, 'COME *HERE.*', pop(t, kneel + 0.3), { to: [575, 290], size: 30, hot: P.tealD, alpha: 1 - seg(t, 7.4, 7.9) });
  card(c, 'THE CYCLE ENDS WITH *HIM.*', W / 2, 62, 40, pop(t, 8.0, 0.4), { hot: P.amber });
}, sfx: [[0.1, 'run', { n: 3, gain: 0.2, gap: 0.22 }], [1.05, 'thud', { gain: 0.6 }], [1.2, 'sob', { dur: 3.6, gain: 0.06 }], [1.7, 'typing', { n: 7, gap: 0.1, gain: 0.15 }], [2.8, 'crack', { gain: 0.4 }], [3.25, 'shatter', {}], [kneelSfx(), 'chime', { gain: 0.9, notes: [72, 76, 79, 84] }], [8.0, 'piano', { notes: [72, 76, 79], gap: 0.12, gain: 0.7 }]] });
function kneelSfx() { return 4.6; }

// 10 THE MORAL (a calm closing card, no question)
add({ id: 'moral', d: 6.4, tr: 'fade', trd: 0.8, draw(c, t, S) {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, P.navyM], [1, P.navyD]]); c.fillRect(0, 0, W, H);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, W / 2, H * 0.55, 10, 420, [[0, rgba(P.amber, 0.22 + 0.04 * Math.sin(t * 2))], [1, rgba(P.amber, 0)]]); c.fillRect(0, 0, W, H); c.restore();
  // the boy on his step, happy now, small at the bottom
  const kk = ease.out(pop(t, 1.2, 0.8));
  c.save(); c.globalAlpha = kk; c.translate(0, (1 - kk) * 14);
  rr(c, W / 2 - 60, 492, 120, 34, 4); c.fillStyle = '#a8754a'; c.fill(); c.lineWidth = 3; c.strokeStyle = P.ink; c.stroke();
  person(c, { x: W / 2 - 8, y: 526, h: 120, flip: 1, t, style: KID, pose: { sit: 29, armF: [0.7, 0.9], armB: [0.6, 0.95] }, face: { expr: 'happy' }, shadow: false });
  c.restore();
  const k0 = pop(t, 0.2, 0.4);
  c.save(); c.globalAlpha = k0; c.font = `800 18px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = P.amberL; c.fillText('M O R A L   O F   T H E   S T O R Y', W / 2, 150); c.fillStyle = rgba(P.amber, 0.7); c.fillRect(W / 2 - 40 * k0, 172, 80 * k0, 3); c.restore();
  card(c, 'THE WAY YOU TALK TO A CHILD', W / 2, 238, 44, pop(t, 0.7, 0.4), { band: false });
  card(c, 'BECOMES THEIR *INNER VOICE.*', W / 2, 300, 44, pop(t, 1.6, 0.4), { band: false, hot: P.amber });
  texture(c, t, 0.4);
  if (t > S.dur - 0.9) { c.fillStyle = rgba('#000000', seg(t, S.dur - 0.9, S.dur)); c.fillRect(0, 0, W, H); }
}, sfx: [[0.7, 'piano', { notes: [67, 72], gap: 0.3, gain: 0.6 }], [1.6, 'piano', { notes: [76, 79, 84], gap: 0.18, gain: 0.7 }]] });

// ================================================================= the reel
export default {
  slug: 'psych1-same-child-two-homes',
  landscape: true,
  shots,
  bg: P.navyD,
  endCard: false,
  noFadeIn: true,
  coverPlain: true,
  cover: 3.6,                         // the hook frame with both lines
  handleAt: [22, 26],
  grade: null, vignette: 0.45, grain: 0.05,
  wipeCols: [P.amber, P.teal, P.coral, P.navy],
  // light piano score in a major key; it drops out at the twist and comes back warm on the hug
  music: tl => {
    const tw = tl.at('twist').start, ask = tl.at('moral').start;
    return { root: 60, scale: 'major', prog: [0, 4, 5, 3], chord: 3.4, level: 0.17, bells: true, notes: 4, sparse: 0.22, warmth: 700, attack: 1.2,
      dyn: [[tw - 0.3, 0.06, 0.15], [tw + 4.6, 1.15, 0.7], [ask, 0.8, 0.5]] };
  },
  ambience: tl => [{ type: 'birds', from: 0, to: tl.at('jump').start, gain: 0.5 }, { type: 'room', from: tl.at('boss').start, to: tl.at('twist').start, gain: 0.5 }, { type: 'night', from: tl.at('twist').start, to: tl.at('moral').start, gain: 0.5 }],
};
