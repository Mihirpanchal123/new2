// DEMO 5/5: "थर्ड अंपायर" (DRS replay), a ~20 s story-riddle animation demo (no voice).
// Gali cricket: Dinky bowls, Bunty swings, Pappu keeps; the ball smashes Sharma-ji's window. Everyone blames someone.
// A TV "THIRD UMPIRE" takeover rewinds and replays it in slow motion: Hawk-Eye trail, frame counter, UltraEdge graph.
// The honest clue (replay only): the ball passes OVER the bat (frame 55), and the UltraEdge spike comes later (frame 60,
// when the bat hits the ground, with a dust puff) = no edge. So Bunty never touched it: Dinky's wild bouncer broke it
// (Pappu ducked). The reel ends on "DECISION PENDING": the viewer decides in the comments.
// Make it:  node make.mjs --reel=demo5
import { W, H, clamp, lerp, seg, ease, rng, lin, rr, ell, circ, poly, glow, cel, S, BASE } from '../paw.mjs';
import { title } from '../engine.mjs';
import { dude, CAST, txt, EN, NAV, GOLD, RED, GRN } from '../castkit.mjs';

const E2 = (t, a, b) => ease.inOut(seg(t, a, b));
const BLUE = '#1e56c8', DEEP = '#0b1640';

// ---------------------------------------------------------------- the play (scene time st, in seconds)
const POS = { pappu: [118, 800], wicket: [182, 790], bunty: [252, 795], dinky: [438, 790] };
const SB = 1.4;                                   // the kids' scale
const REL = 0.55, BOUNCE = 0.8, PASS = 0.922, GROUND = 1.0, CRASH = 1.15;
const WIN = { x: 34, y: 448, w: 150, h: 138 };    // Sharma-ji's window
const HIT = [WIN.x + 74, WIN.y + 70];
function ballAt(st) {
  const R = [412, 660], B = [300, 752];
  if (st < REL) return null;
  if (st < BOUNCE) { const u = seg(st, REL, BOUNCE); return [lerp(R[0], B[0], u), lerp(R[1], B[1], u * u) - Math.sin(Math.PI * u) * 18]; }
  if (st < CRASH) { const u = seg(st, BOUNCE, CRASH); return [lerp(B[0], HIT[0], u), lerp(B[1], HIT[1], u) - Math.sin(Math.PI * u) * 110]; }
  return null;
}
// the bat: angle from +x (radians), swinging through under the ball and into the ground
function batAng(st) {
  if (st < 0.84) return -1.45 + Math.sin(st * 5) * 0.05;
  if (st < GROUND) return lerp(-1.45, 1.32, ease.in(seg(st, 0.84, GROUND)) * 0.35 + seg(st, 0.84, GROUND) * 0.65);
  return 1.32 - seg(st, 1.3, 1.8) * 0.25;
}
const BUNTY_HAND = () => [POS.bunty[0] + 29 * SB, POS.bunty[1] - 41 * SB];

// glass shards (fixed), flying out of the window from CRASH
const SHARDS = (() => { const r = rng(55), out = []; for (let i = 0; i < 34; i++) { const a = -Math.PI / 2 + (r() - 0.5) * 2.6; const sp = 120 + r() * 260; out.push({ x: HIT[0] + (r() - 0.5) * 60, y: HIT[1] + (r() - 0.5) * 50, vx: Math.cos(a) * sp + 60, vy: Math.sin(a) * sp * 0.7 - 40, rot: r() * 6, vr: (r() - 0.5) * 18, s: 5 + r() * 11, k: r() }); } return out; })();

// ---------------------------------------------------------------- the set
function sky(c) {
  c.fillStyle = lin(c, 0, 0, 0, 420, [[0, '#7cc4f0'], [1, '#cfeefc']]); c.fillRect(-200, -200, W + 400, 700);
  glow(c, 460, 70, 180, '#fff6c8', 0.55); circ(c, 460, 70, 26); c.fillStyle = '#fff3b0'; c.fill();
  c.fillStyle = 'rgba(255,255,255,0.85)'; for (const [x, y, s] of [[90, 120, 1], [300, 70, 0.8], [520, 180, 0.7]]) { for (const [dx, dy, r] of [[0, 0, 22], [22, -8, 26], [46, 0, 20]]) { circ(c, x + dx * s, y + dy * s, r * s); c.fill(); } }
}
function houses(c, st) {
  // background houses (right side), then Sharma-ji's house (left)
  const hs = [[200, 330, 130, '#f2c879', '#c7893a'], [330, 300, 120, '#9fd3c7', '#5a9a8a'], [450, 350, 130, '#f4a7a0', '#c46a62']];
  for (const [x, y, w, col, trim] of hs) {
    cel(c, () => rr(c, x, y, w, 700 - y, 3), col, S(col, 0.18), [-4, 0], 2.6);
    c.fillStyle = trim; c.fillRect(x - 4, y - 8, w + 8, 12);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) { const wx = x + 18 + k * (w / 2 - 6), wy = y + 40 + r * 110; cel(c, () => rr(c, wx, wy, 38, 52, 3), '#3a5a7a', '#2a4060', [0, 0], 2.2); c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(wx + 4, wy + 4, 8, 44); c.fillStyle = trim; c.fillRect(wx - 4, wy + 50, 46, 6); }
  }
  // wires + a clothesline
  c.strokeStyle = '#2a2633'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-10, 250); c.quadraticCurveTo(270, 300, 560, 240); c.stroke();
  c.beginPath(); c.moveTo(-10, 270); c.quadraticCurveTo(270, 330, 560, 262); c.stroke();
  const clothes = [['#e53935', 300, 296], ['#fbc02d', 345, 299], ['#43a047', 390, 297]];
  for (const [col, x, y] of clothes) cel(c, () => { c.beginPath(); c.moveTo(x - 14, y); c.lineTo(x + 14, y); c.lineTo(x + 12, y + 30); c.lineTo(x - 12, y + 30); c.closePath(); }, col, S(col, 0.25), [-2, 0], 1.6);
  // Sharma-ji's house
  cel(c, () => rr(c, -20, 360, 222, 340, 3), '#efe2c4', S('#efe2c4', 0.16), [-4, 0], 2.8);
  c.fillStyle = '#b5652a'; c.fillRect(-24, 350, 230, 14);
  cel(c, () => rr(c, 22, 392, 140, 34, 5), '#1c4b8a', '#143a6a', [0, 0], 2); txt(c, 'शर्मा निवास', 92, 410, 19, '#fff');
  window_(c, st);
  // the drain + the street
  c.fillStyle = '#b9a88a'; c.fillRect(-200, 690, W + 400, 300); c.fillStyle = '#a3936f'; c.fillRect(-200, 690, W + 400, 10);
  c.fillStyle = '#8d7e60'; for (let i = 0; i < 12; i++) { ell(c, 30 + i * 52, 880 + (i % 3) * 34, 14, 3); c.fill(); }
  // the "pitch": a scuffed strip with chalk creases
  c.fillStyle = 'rgba(214,196,150,0.8)'; poly(c, [[150, 770], [470, 770], [490, 818], [140, 818]]); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 3; c.beginPath(); c.moveTo(212, 766); c.lineTo(206, 822); c.moveTo(400, 766); c.lineTo(408, 822); c.stroke();
  // a sleeping street dog + a pair of slippers (the boundary)
  c.save(); c.translate(470, 930);
  cel(c, () => ell(c, 0, 0, 34, 14), '#d9a066', '#b07a44', [0, 2], 2.2); cel(c, () => ell(c, -32, -4, 13, 11), '#d9a066', '#b07a44', [0, 1], 2.2);
  cel(c, () => ell(c, -40, -12, 5, 8, -0.5), '#a8723c', '#8a5a2a', [0, 0], 1.6); c.strokeStyle = '#1f1a2b'; c.lineWidth = 1.6; c.beginPath(); c.arc(-34, -5, 3, 0.2, 2.8); c.stroke();
  const z = 0.5 + 0.5 * Math.sin(st * 2); c.globalAlpha = z; txt(c, 'z', -18, -36 - z * 8, 16, '#fff', { en: true, ol: '#1f1a2b' }); c.restore();
  for (const [x, y] of [[70, 905], [96, 912]]) cel(c, () => ell(c, x, y, 10, 22, 0.25), '#1e88e5', '#1565c0', [0, 1], 2);
}
function window_(c, st) {
  const { x, y, w, h } = WIN, broke = st >= CRASH;
  cel(c, () => rr(c, x - 8, y - 8, w + 16, h + 16, 4), '#7a4a2b', '#5a3218', [0, 1], 2.6);
  c.save(); rr(c, x, y, w, h, 2); c.clip();
  c.fillStyle = broke ? '#1c2233' : '#9cd4f2'; c.fillRect(x, y, w, h);
  if (st >= 3.0 && st < 99) bhaiya(c, st);
  if (!broke) { c.fillStyle = 'rgba(255,255,255,0.45)'; poly(c, [[x + 14, y + h], [x + 50, y], [x + 70, y], [x + 34, y + h]]); c.fill(); }
  else { // the jagged edges left in the frame
    c.fillStyle = 'rgba(190,230,250,0.85)'; const r = rng(9);
    for (const side of [0, 1, 2, 3]) for (let i = 0; i < 4; i++) {
      const u = (i + 0.5) / 4, L = 14 + r() * 24;
      const pts = side === 0 ? [[x + u * w - 14, y], [x + u * w + 14, y], [x + u * w + (r() - 0.5) * 10, y + L]] : side === 1 ? [[x + w, y + u * h - 14], [x + w, y + u * h + 14], [x + w - L, y + u * h]] : side === 2 ? [[x + u * w - 14, y + h], [x + u * w + 14, y + h], [x + u * w, y + h - L]] : [[x, y + u * h - 14], [x, y + u * h + 14], [x + L, y + u * h]];
      poly(c, pts); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 1; c.stroke();
    }
  }
  c.restore();
  c.strokeStyle = '#7a4a2b'; c.lineWidth = 6; c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2); c.stroke();
  cel(c, () => rr(c, x - 14, y + h + 4, w + 28, 10, 3), '#8a5a33', '#6a4020', [0, 1], 2.2);
}
// the owner pops up inside the broken window
function bhaiya(c, st) {
  const k = ease.back(seg(st, 3.0, 3.35)), y = WIN.y + WIN.h + 125 - k * 70;
  const tk = (st > 3.15 && st < 3.9) || (st > 5.4 && st < 5.95) ? Math.abs(Math.sin(st * 17)) : 0;
  dude(c, WIN.x + WIN.w / 2, y, 1.25, CAST.bhaiya, { expr: 'angry', t: st, talk: tk, pose: st > 5.3 ? 'point' : 'stand', look: [0.6, 0.6] });
}
function wicket(c) {
  const [x, y] = POS.wicket;
  for (let i = 0; i < 3; i++) cel(c, () => rr(c, x - 16 + (i % 2) * 2, y - 16 - i * 15, 32, 15, 2), '#b5482a', '#8a3018', [-2, 0], 2);
}
function bat(c, st) {
  const [hx, hy] = BUNTY_HAND(), a = batAng(st);
  c.save(); c.translate(hx, hy); c.rotate(a); c.scale(SB / 1.2, SB / 1.2);
  cel(c, () => rr(c, 0, -3.5, 22, 7, 3), '#f6f1e6', '#d8cfb8', [0, 0], 2);        // the handle grip
  c.fillStyle = '#e53935'; c.fillRect(4, -3.5, 3, 7); c.fillRect(12, -3.5, 3, 7);
  cel(c, () => rr(c, 20, -8, 62, 16, 4), '#e8c27a', '#c79a4e', [0, 2], 2.2);     // the blade
  c.restore();
}
function ball(c, p, trail = 0) {
  if (!p) return;
  if (trail) glow(c, p[0], p[1], 26, '#ff4a3a', 0.6);
  cel(c, () => circ(c, p[0], p[1], 7.5), '#e53935', '#a01818', [-1, 1], 2);
  c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 1.2; c.beginPath(); c.arc(p[0], p[1], 4.5, -0.6, 1.2); c.stroke();
}
function kids(c, st, T) {
  const L = [];
  // Pappu (keeper): crouched, ducks as the ball flies over, then protests
  const duck = st >= 0.93 && st < 1.6;
  const pP = st >= 4.9 ? { pose: 'shrug', expr: 'nervous', talk: st < 5.6 ? Math.abs(Math.sin(st * 16)) : 0 } : duck ? { pose: 'face', expr: 'scream' } : st >= 1.6 ? { pose: 'stand', expr: 'shock' } : { pose: 'crouch', expr: 'neutral', look: [0.8, 0] };
  L.push(() => dude(c, POS.pappu[0], POS.pappu[1] + (duck ? 10 : 0), SB * (duck ? 0.92 : 1), CAST.pappu, { ...pP, t: st, seed: 2 }));
  // Bunty (bat): swings, then blames Pappu
  const pB = st >= 4.2 ? { pose: 'point', flip: true, expr: 'angry', talk: st < 4.9 ? Math.abs(Math.sin(st * 15)) : 0 } : st >= 1.2 ? { pose: 'stand', expr: 'shock' } : { pose: 'stand', expr: st > 0.84 ? 'grin' : 'sure', look: [0.8, 0] };
  L.push(() => { dude(c, POS.bunty[0], POS.bunty[1], SB, CAST.bunty, { ...pB, t: st, seed: 5 }); if (st < 4.2) bat(c, st); });
  // Dinky (ball): runs in, bowls, then blames Bunty
  const run = st < REL ? (1 - seg(st, 0, REL)) * 46 : 0;
  const pD = st >= 3.5 ? { pose: 'point', flip: true, expr: 'smug', talk: st < 4.2 ? Math.abs(Math.sin(st * 15)) : 0 } : st >= 1.2 ? { pose: 'stand', expr: 'shock' } : st >= REL - 0.08 && st < REL + 0.25 ? { pose: 'finger', expr: 'grin' } : { pose: 'stand', expr: 'sure', look: [-0.8, 0] };
  L.push(() => dude(c, POS.dinky[0] + run, POS.dinky[1] - (st < REL ? Math.abs(Math.sin(st * 22)) * 6 : 0), SB, CAST.dinky, { ...pD, t: st, seed: 8 }));
  L.forEach(f => f());
}
function dust(c, st) {
  const k = seg(st, GROUND, GROUND + 0.6); if (k <= 0 || k >= 1) return;
  const [hx, hy] = BUNTY_HAND(), a = 1.32, tx = hx + Math.cos(a) * 82 * SB / 1.2, ty = hy + Math.sin(a) * 82 * SB / 1.2;
  c.save(); c.globalAlpha = 1 - k; c.fillStyle = '#d8c8a2';
  for (let i = 0; i < 7; i++) { const ang = Math.PI + i / 6 * Math.PI; circ(c, tx + Math.cos(ang) * k * 34, ty + Math.sin(ang) * k * 14, 6 + k * 10); c.fill(); }
  c.restore();
}
function shards(c, st) {
  const dt = st - CRASH; if (dt < 0 || dt > 1.4) return;
  for (const s of SHARDS) {
    const x = s.x + s.vx * dt, y = s.y + s.vy * dt + 520 * dt * dt; if (y > 820) continue;
    c.save(); c.translate(x, y); c.rotate(s.rot + s.vr * dt); c.globalAlpha = clamp(1.4 - dt);
    poly(c, [[-s.s, -s.s * 0.4], [s.s * 0.8, -s.s * 0.6], [s.s * 0.2, s.s]]); c.fillStyle = s.k > 0.5 ? 'rgba(200,236,255,0.9)' : 'rgba(150,210,240,0.9)'; c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 1; c.stroke(); c.restore();
  }
  if (dt < 0.18) { glow(c, HIT[0], HIT[1], 120, '#ffffff', 1 - dt / 0.18); }
}
// the whole gali at scene time st, through a camera { x, y, z } (x, y = the world point at the centre of the screen)
function gali(c, st, T, cam, o = {}) {
  c.save();
  const sh = o.shake ?? Math.max(0, 1 - (st - CRASH) / 0.5) * (st >= CRASH ? 9 : 0);
  c.translate(W / 2 + (Math.sin(T * 61) * sh), H / 2 + Math.cos(T * 47) * sh); c.scale(cam.z, cam.z); c.translate(-cam.x, -cam.y);
  sky(c); houses(c, st); wicket(c);
  if (o.trail) o.trail(c);
  kids(c, st, T); dust(c, st);
  ball(c, ballAt(st), o.trail ? 1 : 0); shards(c, st);
  if (o.world) o.world(c);
  c.restore();
}

// ---------------------------------------------------------------- overlays
function demoPill(c) {
  c.save(); c.font = `800 17px "Nirmala UI", sans-serif`; const s = 'डेमो 5/5 · थर्ड अंपायर', w = c.measureText(s).width + 26;
  rr(c, 14, 14, w, 32, 16); c.fillStyle = 'rgba(10,16,40,0.78)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 1.5; c.stroke();
  c.fillStyle = '#fff'; c.textBaseline = 'middle'; c.fillText(s, 27, 31); c.restore();
}
function bubble(c, x, y, s, k, tailX, tailY, col = '#fff') {
  if (k <= 0) return; c.save(); c.font = `900 30px "Nirmala UI", sans-serif`;
  const w = c.measureText(s).width + 34, h = 54, sc = ease.back(clamp(k * 1.6));
  c.translate(x, y); c.scale(sc, sc); c.globalAlpha = clamp(k * 4);
  c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 18); c.moveTo(-10, h / 2 - 2); c.lineTo((tailX - x) / sc, (tailY - y) / sc); c.lineTo(10, h / 2 - 2);
  c.fillStyle = col; c.fill(); c.lineWidth = 3; c.strokeStyle = NAV; c.stroke();
  c.fillStyle = col; c.fillRect(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6);
  c.fillStyle = NAV; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 0, 2); c.restore();
}
function hookText(c, T) {
  const k = seg(T, 1.25, 1.55); if (k <= 0) return;
  const shrink = E2(T, 3.0, 3.4), sc = lerp(2.3, 1, ease.out(k)) * lerp(1, 0.62, shrink), y = lerp(175, 92, shrink);
  const jit = T < 1.9 ? Math.sin(T * 70) * 4 * (1 - seg(T, 1.5, 1.9)) : 0;
  c.save(); c.translate(W / 2 + jit, y); c.scale(sc, sc); c.rotate(-0.03); c.globalAlpha = clamp(k * 3) * (1 - seg(T, 5.8, 5.95));
  rr(c, -232, -44, 464, 88, 14); c.fillStyle = RED; c.fill(); c.lineWidth = 4; c.strokeStyle = '#fff'; c.stroke();
  title(c, 'खिड़की किसने तोड़ी?!', 0, 2, 44, { col: '#fff', olw: 0.14 });
  c.restore();
}
// the TV broadcast frame (replay)
function tvFrame(c, T, st, label) {
  // top bar
  c.save(); c.fillStyle = 'rgba(8,16,48,0.88)'; c.fillRect(0, 58, W, 48); c.fillStyle = GOLD; c.fillRect(0, 104, W, 3);
  const blink = Math.floor(T * 2.5) % 2 === 0;
  rr(c, 14, 67, 100, 30, 6); c.fillStyle = blink ? RED : '#8a1a1a'; c.fill();
  circ(c, 30, 82, 5); c.fillStyle = '#fff'; c.fill(); txt(c, label, 72, 83, 16, '#fff', { en: true });
  txt(c, '3RD UMPIRE', 290, 83, 18, GOLD, { en: true });
  rr(c, 410, 67, 118, 30, 6); c.fillStyle = '#000'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 1.5; c.stroke();
  txt(c, 'FRAME ' + String(Math.max(0, Math.round(st * 60))).padStart(3, '0'), 469, 83, 15, '#7dffb0', { en: true });
  c.restore();
}
function lowerThird(c, T, k) {
  if (k <= 0) return; const x = lerp(-W, 0, ease.out(k));
  c.save(); c.translate(x, 0);
  c.fillStyle = DEEP; poly(c, [[0, 676], [W - 40, 676], [W, 706], [W, 744], [0, 744]]); c.fill();
  c.fillStyle = GOLD; c.fillRect(0, 672, W - 44, 5);
  rr(c, 14, 684, 150, 50, 6); c.fillStyle = BLUE; c.fill(); txt(c, 'REVIEW', 89, 709, 22, '#fff', { en: true });
  txt(c, 'खिड़की किसने तोड़ी?', 350, 709, 28, '#fff', { ol: DEEP });
  c.restore();
}
// UltraEdge: a scrolling sound trace; the playhead moves with st; the spike sits at the bat hitting the ground
function ultraEdge(c, T, st, k) {
  if (k <= 0) return; const y0 = 760, h = 150, x0 = 20, w = W - 40, a = 0.74, b = 1.24, X = s => x0 + 12 + (w - 24) * seg(s, a, b);
  c.save(); c.globalAlpha = clamp(k * 2); c.translate(0, (1 - ease.out(k)) * 60);
  rr(c, x0, y0, w, h, 10); c.fillStyle = 'rgba(4,10,30,0.92)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 2; c.stroke();
  txt(c, 'ULTRA EDGE', x0 + 70, y0 + 20, 15, GOLD, { en: true });
  txt(c, 'आवाज़ कब आई?', x0 + w - 90, y0 + 20, 17, '#fff');
  // grid
  c.strokeStyle = 'rgba(120,160,255,0.18)'; c.lineWidth = 1; for (let i = 0; i < 12; i++) { const gx = x0 + 12 + (w - 24) * i / 11; c.beginPath(); c.moveTo(gx, y0 + 36); c.lineTo(gx, y0 + h - 10); c.stroke(); }
  const mid = y0 + 92;
  // the moment the ball passes the bat: a dashed line + a small ball (no words)
  const px = X(PASS); c.setLineDash([5, 5]); c.strokeStyle = 'rgba(255,90,80,0.9)'; c.lineWidth = 2; c.beginPath(); c.moveTo(px, y0 + 36); c.lineTo(px, y0 + h - 10); c.stroke(); c.setLineDash([]);
  cel(c, () => circ(c, px, y0 + 42, 6), '#e53935', '#a01818', [0, 0], 1.5);
  // the trace up to the playhead
  const r = rng(3), pts = []; for (let i = 0; i <= 160; i++) { const s = a + (b - a) * i / 160; const spike = Math.exp(-Math.pow((s - GROUND) / 0.006, 2)) * 44 + Math.exp(-Math.pow((s - GROUND - 0.01) / 0.01, 2)) * 18; pts.push([X(s), s, (r() - 0.5) * 5 + spike * (i % 2 ? 1 : -1)]); }
  c.strokeStyle = '#7dffb0'; c.lineWidth = 2; c.beginPath(); let first = true;
  for (const [x, s, v] of pts) { if (s > st) break; first ? c.moveTo(x, mid + v) : c.lineTo(x, mid + v); first = false; } c.stroke();
  // the playhead
  if (st >= a && st <= b) { const hx = X(st); c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(hx, y0 + 34); c.lineTo(hx, y0 + h - 8); c.stroke(); }
  if (st > GROUND + 0.004) glow(c, X(GROUND), mid, 40, '#7dffb0', clamp(1 - (st - GROUND) * 4) * 0.8);
  c.restore();
}
// the Hawk-Eye trail (in world space)
function hawk(c, st) {
  const s0 = REL, s1 = Math.min(st, CRASH - 0.005); if (s1 <= s0) return;
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = 'rgba(255,40,40,0.35)'; c.lineWidth = 12; c.beginPath();
  for (let s = s0; s <= s1; s += 0.005) { const p = ballAt(s); s === s0 ? c.moveTo(p[0], p[1]) : c.lineTo(p[0], p[1]); } c.stroke();
  c.strokeStyle = '#ff3b30'; c.lineWidth = 4; c.stroke();
  for (let s = s0; s <= s1; s += 0.05) { const p = ballAt(s); circ(c, p[0], p[1], 4); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#ff3b30'; c.lineWidth = 1.5; c.stroke(); }
  c.restore();
}
function vhs(c, T, k) {
  if (k <= 0) return; c.save();
  c.fillStyle = `rgba(20,40,90,${0.18 * k})`; c.fillRect(0, 0, W, H);
  c.globalAlpha = 0.25 * k; c.fillStyle = '#000'; for (let y = 0; y < H; y += 4) c.fillRect(0, y, W, 1.5);
  const r = rng(Math.floor(T * 30));
  c.globalAlpha = 0.6 * k; for (let i = 0; i < 4; i++) { const y = r() * H; c.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.5)' : 'rgba(120,255,255,0.4)'; c.fillRect(0, y, W, 2 + r() * 6); }
  c.globalAlpha = k; txt(c, '◀◀ REWIND', W / 2, 200, 40, '#fff', { en: true, ol: '#000' });
  c.restore();
}
// the "THIRD UMPIRE" sting: diagonal bars sweep across, the emblem spins in
function sting(c, T) {
  const a = 5.9, k = seg(T, a, a + 0.45), out = seg(T, 6.75, 7.05); if (k <= 0 || out >= 1) return;
  c.save(); c.globalAlpha = 1 - out;
  const cols = [DEEP, BLUE, GOLD, DEEP, BLUE];
  cols.forEach((col, i) => { const p = ease.out(clamp((T - a - i * 0.05) / 0.35)); const x = lerp(W + 300, -150, p); c.fillStyle = col; c.save(); c.translate(x + i * 120, 0); c.transform(1, 0, -0.35, 1, 0, 0); c.fillRect(0, 0, W * (i === 0 ? 2.5 : 0.3), H); c.restore(); });
  const e = ease.back(seg(T, a + 0.25, a + 0.6));
  if (e > 0) {
    c.translate(W / 2, 450); c.scale(e, e); c.rotate((1 - e) * 0.6);
    glow(c, 0, 0, 240, GOLD, 0.45);
    circ(c, 0, 0, 120); c.fillStyle = DEEP; c.fill(); c.lineWidth = 8; c.strokeStyle = GOLD; c.stroke(); circ(c, 0, 0, 104); c.lineWidth = 2; c.stroke();
    txt(c, 'THIRD', 0, -30, 34, '#fff', { en: true }); txt(c, 'UMPIRE', 0, 12, 34, GOLD, { en: true });
    txt(c, 'थर्ड अंपायर', 0, 56, 24, '#fff');
    txt(c, '· REPLAY ·', 0, 168, 30, '#fff', { en: true, ol: DEEP });
  }
  c.restore();
}
// a close-up card for the split screen
function camCard(c, x, y, w, h, who, label, name, k, expr) {
  if (k <= 0) return; c.save(); c.translate(x, y);
  c.beginPath(); c.roundRect(0, 0, w, h, 12); c.fillStyle = lin(c, 0, 0, 0, h, [[0, '#2a4d9a'], [1, '#0d1b4a']]); c.fill();
  c.save(); c.clip(); glow(c, w / 2, h * 0.45, 200, '#8fc8ff', 0.4); dude(c, w / 2, h + 138, 3.1, CAST[who], { expr, t: 13 + k, seed: 3, look: [0, 0.1] }); c.restore();
  c.lineWidth = 5; c.strokeStyle = GOLD; c.beginPath(); c.roundRect(0, 0, w, h, 12); c.stroke();
  rr(c, 12, 12, 110, 40, 8); c.fillStyle = GOLD; c.fill(); txt(c, label, 67, 33, 22, DEEP, { en: true });
  rr(c, 0, h - 64, w, 64, 0); c.fillStyle = 'rgba(8,16,48,0.9)'; c.fill(); txt(c, name, w / 2, h - 32, 36, '#fff');
  c.restore();
}
function headIcon(c, x, y, who, s, t) { c.save(); circ(c, x, y, 44); c.fillStyle = '#2a4d9a'; c.fill(); c.clip(); dude(c, x, y + 8 + 100 * s * 1.45, s * 1.45, CAST[who], { expr: 'nervous', t, seed: 4 }); c.restore(); circ(c, x, y, 44); c.lineWidth = 4; c.strokeStyle = GOLD; c.stroke(); }
function decision(c, T) {
  const k = seg(T, 15.0, 15.35); if (k <= 0) return;
  c.save(); c.globalAlpha = clamp(k * 2);
  c.fillStyle = '#060b22'; c.fillRect(0, 0, W, H);
  // LED dots
  c.fillStyle = 'rgba(60,90,200,0.14)'; for (let y = 0; y < H; y += 9) for (let x = (y / 9) % 2 ? 4 : 0; x < W; x += 9) c.fillRect(x, y, 3, 3);
  glow(c, W / 2, 330, 320, BLUE, 0.6);
  // stadium floodlights + the crowd (bobbing heads, waving flags)
  for (const x of [60, 480]) { glow(c, x, 70, 120, '#fff6d0', 0.5 + 0.1 * Math.sin(T * 3 + x)); c.fillStyle = '#e8eefc'; for (let i = 0; i < 6; i++) { circ(c, x - 25 + (i % 3) * 25, 58 + Math.floor(i / 3) * 22, 8); c.fill(); } }
  const r = rng(21);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 12; i++) {
    const x = i * 48 + (row % 2) * 24 - 10 + r() * 8, y = 860 + row * 38 + Math.abs(Math.sin(T * (5 + r() * 3) + i)) * -8;
    c.fillStyle = row === 2 ? '#0a1236' : row === 1 ? '#111c4a' : '#18265c';
    circ(c, x, y, 15); c.fill(); rr(c, x - 22, y + 12, 44, 60, 12); c.fill();
    if ((i + row) % 4 === 1) { const wv = Math.sin(T * 9 + i) * 0.35; c.save(); c.translate(x + 10, y - 6); c.rotate(-0.3 + wv); c.fillStyle = '#c9c0a8'; c.fillRect(-1.5, -50, 3, 50); c.fillStyle = (i % 2) ? GOLD : '#ff8a1a'; c.fillRect(1.5, -50, 30, 20); c.restore(); }
  }
  txt(c, 'THIRD UMPIRE', W / 2, 108, 24, GOLD, { en: true });
  const e = ease.back(seg(T, 15.05, 15.45)), bl = Math.floor(T * 3.2) % 2;
  c.save(); c.translate(W / 2, 300); c.scale(e, e);
  rr(c, -238, -128, 476, 256, 18); c.fillStyle = DEEP; c.fill(); c.lineWidth = 6; c.strokeStyle = GOLD; c.stroke();
  txt(c, 'DECISION', 0, -60, 64, bl ? GOLD : '#fff', { en: true }); txt(c, 'PENDING', 0, 8, 64, bl ? '#fff' : GOLD, { en: true });
  txt(c, 'फ़ैसला बाकी है…', 0, 82, 32, '#cfe0ff');
  c.restore();
  // the three buttons: a roulette highlight that slows down, then all pulse
  const names = [['bunty', 'बंटी'], ['pappu', 'पप्पू'], ['dinky', 'डिंकी']];
  const tt = T - 15.4, idx = tt < 0 ? -1 : tt < 2.4 ? Math.floor(Math.pow(tt, 0.75) * 4.2) % 3 : -2;
  names.forEach(([who, nm], i) => {
    const kk = ease.back(seg(T, 15.3 + i * 0.12, 15.65 + i * 0.12)); if (kk <= 0) return;
    const x = 95 + i * 175, y = 610, on = idx === i || (idx === -2 && Math.sin(T * 8 + i) > -0.2);
    c.save(); c.translate(x, y); c.scale(kk * (on ? 1.08 : 1), kk * (on ? 1.08 : 1));
    if (on) glow(c, 0, 20, 120, GOLD, 0.6);
    rr(c, -78, -72, 156, 196, 16); c.fillStyle = on ? GOLD : '#1a2a66'; c.fill(); c.lineWidth = 4; c.strokeStyle = on ? '#fff' : GOLD; c.stroke();
    headIcon(c, 0, -8, who, 0.95, T + i);
    txt(c, nm, 0, 82, 34, on ? DEEP : '#fff');
    c.restore();
  });
  c.restore();
}
function finale(c, T) {
  const k = seg(T, 18.0, 18.3); if (k <= 0) return;
  const e = ease.back(k), bob = Math.sin(T * 7) * 6;
  c.save(); c.translate(W / 2, 128); c.scale(e, e); c.rotate(-0.03);
  rr(c, -250, -50, 500, 100, 16); c.fillStyle = RED; c.fill(); c.lineWidth = 5; c.strokeStyle = '#fff'; c.stroke();
  title(c, 'आप हो थर्ड अंपायर!', 0, 2, 46, { col: '#fff', olw: 0.12 });
  c.restore();
  const k2 = ease.back(seg(T, 18.35, 18.7)); if (k2 <= 0) return;
  c.save(); c.translate(W / 2, 830); c.scale(k2, k2);
  rr(c, -220, -40, 440, 80, 40); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 4; c.strokeStyle = GOLD; c.stroke();
  title(c, 'फ़ैसला कमेंट करो', -18, 2, 36, { col: NAV, ol: '#fff', olw: 0.06, shadow: false });
  c.translate(176, bob); c.fillStyle = RED; poly(c, [[-10, -22], [10, -22], [10, 2], [20, 2], [0, 24], [-20, 2], [-10, 2]]); c.fill(); c.lineWidth = 2; c.strokeStyle = NAV; c.stroke();
  c.restore();
}

// ---------------------------------------------------------------- the timeline
// replay mapping: T 8.0..12.8 -> st 0.40..1.30, slowest around the bat
function replaySt(T) {
  if (T < 10.2) return lerp(0.40, 0.90, seg(T, 8.0, 10.2));
  if (T < 11.0) return lerp(0.90, 0.95, seg(T, 10.2, 11.0));
  return lerp(0.95, 1.32, seg(T, 11.0, 12.8));
}
const RT = st => st <= 0.90 ? 8.0 + (st - 0.40) / 0.5 * 2.2 : st <= 0.95 ? 10.2 + (st - 0.90) / 0.05 * 0.8 : 11.0 + (st - 0.95) / 0.37 * 1.8;
const WIDE = { x: 270, y: 590, z: 1.12 };
// the live camera: wide, a push towards the window on the crash, then whips to each speaker
function liveCam(T) {
  const wide = WIDE;
  const crash = { x: 210, y: 570, z: 1.3 };
  const shots = [[3.45, 4.15, { x: 360, y: 620, z: 1.35 }], [4.15, 4.85, { x: 252, y: 620, z: 1.35 }], [4.85, 5.5, { x: 200, y: 620, z: 1.35 }]];
  let cam = { ...wide, z: wide.z + seg(T, 0, 1.1) * 0.04 };
  const kc = E2(T, 1.15, 1.6) * (1 - E2(T, 2.7, 3.2)); cam = { x: lerp(cam.x, crash.x, kc), y: lerp(cam.y, crash.y, kc), z: lerp(cam.z, crash.z, kc) };
  for (const [a, b, s] of shots) { const k = E2(T, a, a + 0.22) * (1 - E2(T, b - 0.05, b + 0.17)); if (k > 0) cam = { x: lerp(cam.x, s.x, k), y: lerp(cam.y, s.y, k), z: lerp(cam.z, s.z, k) }; }
  return cam;
}
function draw(c, T) {
  // ---- 0 .. 6.75: live
  if (T < 6.9) {
    const st = T < 5.9 ? T : 5.9;
    gali(c, st, T, liveCam(Math.min(T, 5.9)));
    hookText(c, T);
    // blame bubbles (screen space, following the camera roughly)
    bubble(c, 310, 300, 'कौन था?!', seg(T, 3.2, 3.4) * (1 - seg(T, 3.45, 3.55)), 150, 370, '#ffe0e0');
    bubble(c, 375, 438, 'बंटी ने!', seg(T, 3.6, 3.8) * (1 - seg(T, 4.15, 4.25)), 375, 490);
    bubble(c, 270, 438, 'पप्पू ने!', seg(T, 4.3, 4.5) * (1 - seg(T, 4.85, 4.95)), 270, 490);
    bubble(c, 175, 438, 'मैंने नहीं!', seg(T, 5.0, 5.2) * (1 - seg(T, 5.6, 5.7)), 160, 490);
    if (T > 5.55 && T < 5.95) { const k = seg(T, 5.55, 5.7); bubble(c, 310, 300, 'अरे बस करो!!', k, 150, 370, '#ffe0e0'); }
    // the TV signal breaking in
    if (T > 5.75 && T < 5.95) vhs(c, T, 0.8);
    sting(c, T);
  } else if (T < 8.0) {
    // ---- rewind: the scene runs backwards to just before the ball
    const st = lerp(5.9, 0.40, ease.inOut(seg(T, 6.9, 7.95)));
    gali(c, st, T, WIDE, { shake: 0 });
    tvFrame(c, T, st, 'REPLAY');
    vhs(c, T, 1);
    sting(c, T);
  } else if (T < 13.0) {
    // ---- the slow-motion replay
    const st = replaySt(T), p = ballAt(st);
    const tgt = p ? p : (st > CRASH ? HIT : [412, 660]);
    const cam = { x: clamp(lerp(300, tgt[0], 0.55), 200, 360), y: lerp(640, tgt[1], 0.35), z: 1.32 + E2(T, 10.0, 10.5) * 0.18 * (1 - E2(T, 11.1, 11.6)) };
    gali(c, st, T, cam, { shake: st >= CRASH ? Math.max(0, 1 - (st - CRASH) / 0.12) * 4 : 0, trail: cc => hawk(cc, st), world: cc => {
      // the "passing over the bat" freeze marker
      const k = seg(st, PASS - 0.004, PASS + 0.002) * (1 - seg(st, 0.95, 0.97));
      if (k > 0) { const q = ballAt(PASS); cc.save(); cc.globalAlpha = k; cc.strokeStyle = '#fff'; cc.lineWidth = 3; cc.setLineDash([6, 5]); circ(cc, q[0], q[1], 22); cc.stroke(); cc.restore(); }
    } });
    tvFrame(c, T, st, 'REPLAY');
    // slow-mo tag
    c.save(); rr(c, 10, 114, 180, 38, 8); c.fillStyle = '#0b1640'; c.fill(); txt(c, 'SUPER SLO-MO', 100, 134, 17, GOLD, { en: true }); c.restore();
    c.save(); rr(c, 300, 114, 226, 38, 8); c.fillStyle = '#0b1640'; c.fill(); txt(c, 'BALL TRACKING', 413, 134, 17, '#ff6b5a', { en: true }); c.restore();
    lowerThird(c, T, seg(T, 8.1, 8.5) * (1 - seg(T, 9.4, 9.6)));
    ultraEdge(c, T, st, seg(T, 9.4, 9.8));
    if (T < 8.12) { c.save(); c.globalAlpha = 1 - seg(T, 8.0, 8.12); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.restore(); }
  } else if (T < 15.2) {
    // ---- split screen: who held the bat vs whose ball
    c.fillStyle = '#060b22'; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(60,90,200,0.14)'; for (let y = 0; y < H; y += 9) for (let x = (y / 9) % 2 ? 4 : 0; x < W; x += 9) c.fillRect(x, y, 3, 3);
    tvFrame(c, T, 1.32, 'REPLAY');
    const kl = ease.out(seg(T, 13.0, 13.35)), kr = ease.out(seg(T, 13.15, 13.5));
    c.save(); c.translate(lerp(-300, 0, kl), 0); camCard(c, 16, 150, 246, 470, 'bunty', 'BAT', 'बंटी', kl, 'nervous'); c.restore();
    c.save(); c.translate(lerp(300, 0, kr), 0); camCard(c, 278, 150, 246, 470, 'dinky', 'BALL', 'डिंकी', kr, 'smug'); c.restore();
    const kv = ease.back(seg(T, 13.5, 13.8));
    if (kv > 0) { c.save(); c.translate(W / 2, 385); c.scale(kv, kv); circ(c, 0, 0, 34); c.fillStyle = RED; c.fill(); c.lineWidth = 4; c.strokeStyle = '#fff'; c.stroke(); txt(c, 'VS', 0, 2, 26, '#fff', { en: true }); c.restore(); }
    // the keeper strip
    const kk = ease.out(seg(T, 13.7, 14.05));
    if (kk > 0) { c.save(); c.translate(0, (1 - kk) * 120); rr(c, 16, 640, W - 32, 110, 12); c.fillStyle = '#0d1b4a'; c.fill(); c.lineWidth = 3; c.strokeStyle = GOLD; c.stroke();
      c.save(); rr(c, 16, 640, 150, 110, 12); c.clip(); dude(c, 92, 830, 1.6, CAST.pappu, { pose: 'face', expr: 'scream', t: T }); c.restore();
      rr(c, 180, 658, 140, 34, 6); c.fillStyle = GOLD; c.fill(); txt(c, 'KEEPER', 250, 676, 18, DEEP, { en: true });
      txt(c, 'पप्पू', 250, 720, 32, '#fff'); txt(c, '?', 440, 698, 64, GOLD, { en: true }); c.restore(); }
    const kq = ease.back(seg(T, 14.1, 14.4));
    if (kq > 0) { c.save(); c.translate(W / 2, 840); c.scale(kq, kq); title(c, 'असली गुनहगार कौन?', 0, 0, 40, { col: GOLD }); c.restore(); }
    if (T > 15.0) decision(c, T);
  } else {
    // ---- DECISION PENDING → "you are the third umpire"
    decision(c, T);
    finale(c, T);
  }
  // ---- the loop: the last 0.4 s dissolves back to frame 1
  const lk = ease.inOut(seg(T, 19.6, 19.98));
  if (lk > 0) { c.save(); c.globalAlpha = lk; gali(c, 0, 0, liveCam(0), { shake: 0 }); c.restore(); }
  demoPill(c);
}

// ---------------------------------------------------------------- the story
const story = {
  ...BASE, slug: 'demo-5-drs', bg: '#7cc4f0', endCard: false, handle: false, title: '', overlay: null,
  vignette: 0.25, grain: 0.03, grade: null, cover: 1.7, coverPlain: true,
  music: { root: 50, scale: 'major', prog: [0, 4, 5, 3], chord: 2.2, level: 0.05, bells: true, pulse: true, warmth: 1500, duck: 0.45, attack: 0.3 },
  ambience: tl => [{ type: 'city', from: 0, to: 6, gain: 0.1 }, { type: 'birds', from: 0, to: 6, gain: 0.14 }, { type: 'crowd', from: 6, to: tl.total, gain: 0.12 }],
  shots: [{ id: 'd', min: 20, lead: 0, tail: 0, noSubs: true, noHandle: true,
    sfx: [
      // live
      [0.02, 'run', { n: 3, gain: 0.3 }], [REL, 'whoosh', { dur: 0.35, gain: 0.35, f: 700, f2: 3200 }], [BOUNCE, 'tap', { gain: 0.5, f: 1400 }],
      [0.86, 'swish', { gain: 0.4 }], [GROUND, 'thud', { gain: 0.3 }], [CRASH, 'shatter', {}], [CRASH, 'impact', { gain: 0.7 }],
      [1.3, 'slap', { gain: 0.6 }], [3.0, 'pop', { f: 220, gain: 0.35 }], [3.2, 'hit', { gain: 0.35 }],
      [3.45, 'whoosh', { dur: 0.3, gain: 0.3 }], [3.6, 'pop', { gain: 0.3 }], [4.15, 'whoosh', { dur: 0.3, gain: 0.3 }], [4.3, 'pop', { gain: 0.3 }],
      [4.85, 'whoosh', { dur: 0.3, gain: 0.3 }], [5.0, 'pop', { gain: 0.3 }], [5.55, 'pop', { f: 180, gain: 0.35 }],
      // the TV takeover + rewind
      [5.75, 'glitch', {}], [5.9, 'whoosh', { dur: 0.6, gain: 0.4 }], [6.2, 'stinger', { gain: 0.8 }], [6.25, 'chime', { gain: 0.8 }],
      [6.9, 'glitch', {}], [7.25, 'glitch', {}], [7.6, 'glitch', {}], [6.9, 'riser', { dur: 1.1, gain: 0.12 }], [8.0, 'camera', {}],
      // the replay (slow: low, long sounds)
      [RT(BOUNCE), 'thud', { gain: 0.25 }], [RT(0.86), 'whoosh', { dur: 1.4, gain: 0.25, f: 150, f2: 900 }], [RT(PASS), 'tick', { n: 1, gain: 0.4 }],
      [RT(GROUND), 'hit', { gain: 0.5 }], [RT(GROUND), 'tick', { n: 3, gap: 0.06, gain: 0.3 }], [RT(CRASH), 'shatter', { gain: 0.6 }], [RT(CRASH), 'boom', { gain: 0.35 }],
      [9.4, 'swish', { gain: 0.25 }],
      // split screen
      [13.0, 'swish', { gain: 0.35 }], [13.15, 'swish', { gain: 0.35 }], [13.5, 'pop', { gain: 0.35 }], [13.7, 'swish', { gain: 0.25 }], [14.1, 'hit', { gain: 0.35 }],
      // decision pending
      [15.0, 'impact', { gain: 0.6 }], [15.3, 'heartbeat', { n: 3, gap: 0.8, gain: 0.6 }], [15.4, 'tick', { n: 11, gap: 0.21, gain: 0.22 }],
      [18.0, 'stinger', { gain: 0.9 }], [18.0, 'impact', { gain: 0.5 }], [18.35, 'cheer', { dur: 1.5, gain: 0.14 }], [19.55, 'whoosh', { dur: 0.45, gain: 0.25 }],
    ],
    draw(c, t) { draw(c, t); } }],
};
export default story;
