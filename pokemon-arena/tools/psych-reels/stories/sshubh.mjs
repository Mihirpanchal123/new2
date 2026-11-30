// "Karu to karu kya?": an animated, shot-for-shot remake of a live-action podcast skit (Downloads/video1.mp4), played on the
// skit's ORIGINAL audio (videos/psych-reels/vo/shubh-track.wav), so the comedy timing is the source's and the mouths
// lip-sync to the real voices. Two characters from face.mjs: GURU hands out proverbs, BHOLA just wants to know what to do.
//   0.00 GURU   "Agar shubh kaam me deri nahi karte hai"      3.65 GURU "Aur jaldi ka kaam shaitan ka hota hai" (finger up)
//   2.15 BHOLA  rubs his eyes, half asleep, yawns              6.11 BHOLA "Haan…" thinks… "To karu to karu kya?!" (two
//                                                                   signs point opposite ways, his eyes ping-pong)
//   9.21 GURU   stands up and SLAPS him (CHATAAK!), walks off  9.84 BHOLA red handprint, seeing stars, hand over mouth…
//                                                                   "Abe to mujhe kyu mara?" (anime tears)
//  12.31 GURU   at the door, mimics him: "Karu to karu kya??", grins, winks, slams the door… peeks back with his tongue
//               out ("Hehe…") and slams it again
// Cuts, caption and speech times come from the analysis of the source (cut detection + the voice's loudness); the source
// ends at 14.19 s, the door gag after that is new.
import { W, H, clamp, lerp, seg, ease, rng, noise1, mix, rgba, lin, rad, flash, star, title } from '../engine.mjs';
import { accent } from '../adult.mjs';
import { bust, GURU, BHOLA, X, keys, blink, lipsync, headPt, armFrom, ik, hand } from '../face.mjs';

const CUTS = [0, 2.15, 3.65, 6.11, 9.21, 9.84, 12.31, 15.95];
const CAPS = [
  [0.22, 1.76, 'Agar *shubh* kaam me deri nahi karte hai'],
  [3.78, 5.62, 'Aur jaldi ka kaam *shaitan* ka hota hai'],
  [6.44, 6.68, 'Haan'],
  [6.88, 9.2, 'To karu to karu *kya?*'],
  [10.72, 12.1, 'Abe to mujhe *kyu* mara?'],
  [12.62, 13.8, 'Karu to karu *kya??*'],
  [14.88, 15.25, '*Hehe…*'],
];
const SLAP = 9.6, SLAM1 = 14.5, SLAM2 = 15.36;
// who is speaking when (the track holds both voices)
const TALK = { A: [[0.2, 1.8], [3.75, 5.66], [12.6, 13.85]], B: [[6.42, 6.72], [6.86, 9.48], [10.7, 12.15]] };
let ENV = null;
function mouthOf(who, T) {
  for (const [a, b] of TALK[who]) if (T > a - 0.05 && T < b + 0.05) return lipsync(ENV, T) * clamp((T - a + 0.05) / 0.08) * clamp((b + 0.05 - T) / 0.08);
  return 0;
}
// a talking face: the mouth shape wanders between wide (ee/aa) and round (oo), the head lifts on loud syllables
function talking(face, k, o, T) {
  return { face: { ...face, wide: face.wide + noise1(T * 7.7) * 0.7 * o, pucker: face.pucker + Math.max(0, noise1(T * 5.3 + 7)) * 1.1 * o }, k: { ...k, headY: (k.headY || 0) - o * 0.014, pitch: (k.pitch || 0) - o * 0.06 } };
}
const decay = (T, a, rate) => T >= a ? Math.exp(-(T - a) * rate) : 0;

// ---------------------------------------------------------------- the sets
let curtainCv = null;
function buildCurtain() {
  const cw = Math.ceil(W * 1.5), cv = document.createElement('canvas'); cv.width = cw * 2; cv.height = H * 2;
  const g = cv.getContext('2d'); g.scale(2, 2); g.fillStyle = '#0c0720'; g.fillRect(0, 0, cw, H);
  const r = rng(7); let x = 0;
  while (x < cw) {
    const w = 20 + r() * 30, hi = r(), gr = g.createLinearGradient(x, 0, x + w, 0);
    gr.addColorStop(0, '#09051a'); gr.addColorStop(0.3 + r() * 0.25, mix('#2a1873', '#5d40d8', hi)); gr.addColorStop(1, '#09051a');
    g.fillStyle = gr; g.fillRect(x, 0, w + 1, H); x += w;
  }
  g.fillStyle = lin(g, 0, 0, 0, H, [[0, 'rgba(4,2,14,0.75)'], [0.3, 'rgba(4,2,14,0)'], [0.7, 'rgba(4,2,14,0.15)'], [1, 'rgba(4,2,14,0.8)']]); g.fillRect(0, 0, cw, H);
  return cv;
}
function studio(c, T, glowX = W / 2) {
  if (!curtainCv) curtainCv = buildCurtain();
  c.drawImage(curtainCv, -W * 0.25 + Math.sin(T * 0.3) * 3, 0, W * 1.5, H);
  c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = rad(c, glowX, 330, 20, 430, [[0, 'rgba(125,95,255,0.33)'], [1, 'rgba(125,95,255,0)']]); c.fillRect(0, 0, W, H); c.restore();
}
// the podcast mic on its shock mount, out of focus in the foreground
function mic(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s); c.filter = 'blur(2.2px)'; c.lineCap = 'round';
  c.strokeStyle = '#0d0c11'; c.lineWidth = 18; c.beginPath(); c.moveTo(0, 80); c.lineTo(36, 460); c.stroke();
  c.lineWidth = 8; c.strokeStyle = '#2a2830'; c.beginPath(); c.ellipse(0, 40, 68, 20, 0, Math.PI, Math.PI * 2); c.stroke();
  const g = c.createLinearGradient(-42, 0, 42, 0); g.addColorStop(0, '#111015'); g.addColorStop(0.35, '#3b3943'); g.addColorStop(0.62, '#1d1c22'); g.addColorStop(1, '#0b0a0e');
  c.beginPath(); c.roundRect(-42, -125, 84, 230, 38); c.fillStyle = g; c.fill();
  c.save(); c.beginPath(); c.roundRect(-42, -125, 84, 125, 38); c.clip(); c.strokeStyle = 'rgba(200,190,255,0.14)'; c.lineWidth = 1.6;
  for (let i = -14; i < 14; i++) { c.beginPath(); c.moveTo(-70 + i * 9, -135); c.lineTo(70 + i * 9, 5); c.stroke(); c.beginPath(); c.moveTo(70 - i * 9, -135); c.lineTo(-70 - i * 9, 5); c.stroke(); }
  c.restore();
  c.fillStyle = '#28262e'; c.fillRect(-43, -3, 86, 9);
  c.strokeStyle = 'rgba(166,138,255,0.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(39, -100); c.lineTo(39, 84); c.stroke();
  c.lineWidth = 8; c.strokeStyle = '#33313a'; c.beginPath(); c.ellipse(0, 40, 68, 20, 0, 0, Math.PI); c.stroke();
  c.strokeStyle = '#4b4853'; c.lineWidth = 3; for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * 66, 34); c.lineTo(sx * 30, 8); c.moveTo(sx * 62, 50); c.lineTo(sx * 30, 82); c.stroke(); }
  c.restore();
}
// the second room: warm wooden slats, a curtained doorway on the left, a camera on a tripod in front
let wallCv = null;
function buildWall() {
  const cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 2; const g = cv.getContext('2d'); g.scale(2, 2);
  g.fillStyle = '#140b07'; g.fillRect(0, 0, W, H);
  const r = rng(21);
  for (let x = 150; x < W + 30; x += 30) {
    const gr = g.createLinearGradient(x, 0, x + 26, 0); const b = 0.85 + r() * 0.3;
    gr.addColorStop(0, mix('#5a3a24', '#000000', 0.25)); gr.addColorStop(0.4, mix('#7a5234', '#5a3a24', 1 - b * 0.6)); gr.addColorStop(1, mix('#4a2f1c', '#000000', 0.3));
    g.fillStyle = gr; g.fillRect(x, 0, 26, H);
    g.strokeStyle = 'rgba(30,15,5,0.25)'; g.lineWidth = 1; for (let k = 0; k < 4; k++) { const xx = x + 4 + r() * 18; g.beginPath(); g.moveTo(xx, 0); g.bezierCurveTo(xx + 3, H * 0.3, xx - 3, H * 0.6, xx + 2, H); g.stroke(); }
  }
  g.fillStyle = rad(g, W * 0.85, 120, 10, 620, [[0, 'rgba(255,200,130,0.35)'], [1, 'rgba(255,200,130,0)']]); g.globalCompositeOperation = 'screen'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#07060b'; g.fillRect(0, 0, 150, H);
  g.fillStyle = lin(g, 0, 0, 150, 0, [[0, '#120c24'], [1, '#07060b']]); g.fillRect(0, 0, 60, H);
  for (let i = 0; i < 5; i++) { const x = 6 + i * 11; g.fillStyle = lin(g, x, 0, x + 11, 0, [[0, '#0d0820'], [0.5, '#2c1d5c'], [1, '#0d0820']]); g.fillRect(x, 0, 11, H); }
  g.fillStyle = '#3d2817'; g.fillRect(148, 0, 14, H); g.fillStyle = 'rgba(255,210,150,0.25)'; g.fillRect(158, 0, 3, H);
  g.fillStyle = lin(g, 0, 0, 0, H, [[0, 'rgba(0,0,0,0.5)'], [0.25, 'rgba(0,0,0,0)'], [0.8, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.6)']]); g.fillRect(0, 0, W, H);
  return cv;
}
function cameraRig(c, x, y, s, T, wob = 0) {
  c.save(); c.translate(x, y); c.rotate(wob); c.scale(s, s); c.filter = 'blur(2.4px)'; c.lineCap = 'round';
  c.strokeStyle = '#0e0d12'; c.lineWidth = 12; for (const a of [-0.35, 0, 0.35]) { c.beginPath(); c.moveTo(0, 60); c.lineTo(Math.sin(a) * 300, 60 + Math.cos(a) * 300); c.stroke(); }
  c.fillStyle = '#16151b'; c.beginPath(); c.roundRect(-70, -40, 140, 95, 14); c.fill();
  c.fillStyle = '#0c0b10'; c.beginPath(); c.arc(-82, 8, 44, 0, Math.PI * 2); c.fill(); c.strokeStyle = '#3a3842'; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.arc(-82, 8, 26, 0, Math.PI * 2); c.strokeStyle = '#26242c'; c.stroke();
  c.fillStyle = '#1d1c22'; c.beginPath(); c.roundRect(10, -125, 62, 80, 8); c.fill();
  c.fillStyle = `rgba(150,195,255,${0.75 + 0.1 * Math.sin(T * 3)})`; c.beginPath(); c.roundRect(16, -119, 50, 68, 5); c.fill();
  c.fillStyle = 'rgba(40,50,90,0.8)'; c.beginPath(); c.arc(41, -96, 9, 0, Math.PI * 2); c.fill(); c.beginPath(); c.roundRect(28, -86, 26, 30, 8); c.fill();
  c.fillStyle = '#e8483c'; c.beginPath(); c.arc(55, -30, 4, 0, Math.PI * 2); c.fill();   // REC light
  c.restore();
}
// a road sign (the two proverbs pointing opposite ways)
function sign(c, x, y, dir, text, col, T, k) {
  if (k <= 0) return;
  c.save(); c.translate(x, y + Math.sin(T * 6 + dir) * 3); c.rotate(Math.sin(T * 5 + dir * 2) * 0.07 + dir * 0.05); c.scale(k, k);
  c.font = `900 15px "Segoe UI", sans-serif`; const hw = c.measureText(text).width / 2 + 12;
  c.beginPath(); c.moveTo(-dir * hw, -20); c.lineTo(dir * hw, -20); c.lineTo(dir * (hw + 22), 0); c.lineTo(dir * hw, 20); c.lineTo(-dir * hw, 20); c.closePath();
  c.fillStyle = col; c.fill(); c.lineWidth = 3; c.strokeStyle = '#1a1222'; c.lineJoin = 'round'; c.stroke();
  c.fillStyle = '#fff8ea'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 0, 1);
  c.restore();
}
// comic impact star + sound word
function boom(c, x, y, k, T, word, col = '#ffd84a') {
  if (k <= 0) return;
  c.save(); c.translate(x, y); c.rotate(-0.12 + Math.sin(T * 20) * 0.02);
  star(c, 0, 0, 78 * k, 44 * k, 12, T * 0.5); c.fillStyle = col; c.fill(); c.lineWidth = 3.5; c.strokeStyle = '#1a1222'; c.stroke();
  star(c, 0, 0, 44 * k, 26 * k, 12, T * 0.5 + 0.2); c.fillStyle = '#fff6d6'; c.fill();
  title(c, word, 0, 4, 30 * k, { col: '#ef4f42', max: 300 });
  c.restore();
}
// a puff of dust (slammed door)
function dust(c, x, y, T, a, seed) {
  const age = T - a; if (age < 0 || age > 0.9) return;
  const r = rng(seed);
  for (let i = 0; i < 10; i++) {
    const vx = 50 + r() * 170, vy = (r() - 0.5) * 80, yy = i < 5 ? 900 - r() * 120 : 60 + r() * 120, s = 10 + r() * 16;
    const px = x + vx * age * (1.2 - age * 0.6), py = yy + vy * age, rr = s * (1.2 + age * 3.5);
    c.fillStyle = rad(c, px, py, 0, rr, [[0, `rgba(215,195,165,${0.3 * (1 - age / 0.9)})`], [1, 'rgba(215,195,165,0)']]); c.fillRect(px - rr, py - rr, rr * 2, rr * 2);
  }
}

// ---------------------------------------------------------------- camera: handheld drift + comedy punch-ins
function camZoom(T, base, punches) {
  let z = base; for (const p of punches) z *= 1 + 0.15 * ease.out(seg(T, p, p + 0.09)) - 0.06 * ease.inOut(seg(T, p + 0.55, p + 1.3));
  return z;
}
function withCam(c, T, z, fx, fy, fn) {
  const dx = noise1(T * 0.6 + 3) * 2.5, dy = noise1(T * 0.5 + 9) * 2, r = noise1(T * 0.4 + 1) * 0.004;
  c.save(); c.translate(W / 2 + dx, H / 2 + dy); c.rotate(r); c.scale(z, z); c.translate(-fx, -fy); fn(); c.restore();
}
const popIn = (T, a, d = 0.22) => ease.back(seg(T, a, a + d));

// ---------------------------------------------------------------- close-ups
// GURU on the left of frame, turned towards BHOLA (screen-right); BHOLA on the right, turned towards GURU
function guruClose(c, T, K, FK, o = {}) {
  const k0 = keys(K, T), f0 = keys(FK, T), op = mouthOf('A', T), { face, k } = talking(f0, k0, op, T);
  const z = camZoom(T, 1.02 + 0.03 * seg(T, K[0][0], K[0][0] + 2.5), o.punches || []);
  withCam(c, T, 1 + (z - 1) * 0.4, W / 2, H / 2, () => studio(c, T, 240));
  withCam(c, T, z, W / 2, H / 2, () => {
    const P = { x: 255, y: 322, s: 300, t: T, ...k, face, open: op, blink: blink(T, 3) };
    P.arms = o.arms ? o.arms(T, P) : [];
    bust(c, GURU, P);
    if (o.after) o.after(P);
  });
  mic(c, 58, 875, 1.05);
}
function bholaClose(c, T, K, FK, o = {}) {
  const k0 = keys(K, T), f0 = keys(FK, T), op = o.open ? o.open(T) ?? mouthOf('B', T) : mouthOf('B', T);
  let { face, k } = talking(f0, k0, op, T);
  if (o.post) face = o.post(face, T);
  const z = camZoom(T, 1.02 + 0.03 * seg(T, K[0][0], K[0][0] + 3), o.punches || []);
  withCam(c, T, 1 + (z - 1) * 0.4, W / 2, H / 2, () => studio(c, T, 300));
  withCam(c, T, z, 280, 380, () => {
    if (o.behind) o.behind();
    const P = { x: 285, y: 330, s: 300, t: T, ...k, face, open: op, blink: face.lidL < 0.15 ? 0 : blink(T, 9), mark: o.mark ? o.mark(T) : null };
    P.arms = o.arms ? o.arms(T, P) : [];
    bust(c, BHOLA, P);
    if (o.after) o.after(P);
  });
  mic(c, 482, 875, 1.05);
}

const shots = [
  { // 1. GURU: "Agar shubh kaam me deri nahi karte hai"
    id: 'gyaan1',
    draw(c, t, S) {
      ENV = S.story.env; const T = S.T;
      guruClose(c, T,
        [[0, { yaw: -0.42, tilt: -0.03, pitch: 0.05 }], [0.45, { yaw: -0.15, tilt: 0.02, pitch: -0.08 }, 0.45], [1.1, { yaw: 0.05, pitch: 0.05 }, 0.35], [1.68, { yaw: 0.42, tilt: 0.06, pitch: 0.14 }, 0.35]],
        [[0, X('explain', { lookX: -0.65 })], [0.42, X('explain', { browL: 0.75, browR: 0.55, lookX: -0.25 }), 0.18], [1.1, X('explain', { lookX: 0.15, smile: 0.15 })], [1.68, X('wise', { lookX: 0.8, lookY: 0.1 }), 0.3]]);
    },
  },
  { // 2. BHOLA rubs his eyes, half asleep, peeks once… and yawns
    id: 'rub',
    draw(c, t, S) {
      ENV = S.story.env; const T = S.T;
      const yawn = Math.pow(Math.sin(Math.PI * seg(T, 3.15, 3.65)), 0.6);
      bholaClose(c, T,
        [[2.15, { yaw: -0.12, tilt: 0.07, pitch: 0.18 }], [3.1, { yaw: -0.05, tilt: 0.1, pitch: -0.2 }, 0.3]],
        [[2.15, X('rub', { lidL: 0.3 })], [2.45, X('rub', { lidL: 0.7, lookX: -0.6, browL: 0.2 }), 0.15], [2.95, X('rub', { lidL: 0.05 }), 0.2],
         [3.12, X('sleepy', { lidL: 0, lidR: 0, browL: 0.55, browR: 0.5, browIn: 0.4, pucker: 0.4, wide: -0.3 }), 0.12]],
        {
          open: T => T > 3.12 ? yawn * 0.95 : null,
          arms: (T, P) => {
            const r = T < 3.0 ? [Math.sin(T * 10) * 0.025, Math.cos(T * 10) * 0.018] : [0, 0], m = ease.in(seg(T, 3.0, 3.18));
            if (m >= 1) return [];
            return [{ el: [0.95, 1.55 + m * 0.6], wr: [lerp(0.46, 0.8, m) + r[0], lerp(0.36, 1.9, m) + r[1]], pose: 'rub', rot: lerp(-0.55, -0.2, m) + r[0] * 2, side: -1, hs: 0.6 }];
          },
          after: P => { const k = seg(T, 3.2, 3.3); if (k > 0) { const [x, y] = headPt(BHOLA, P, 0.3, -0.45); c.save(); c.globalAlpha = k; c.font = `900 ${26 + seg(T, 3.2, 3.6) * 14}px "Segoe UI", sans-serif`; c.fillStyle = '#c9c2ff'; c.fillText('z', x + 20 + (T - 3.2) * 60, y - (T - 3.2) * 90); c.font = '900 20px "Segoe UI", sans-serif'; c.fillText('z', x + 5 + (T - 3.2) * 40, y + 25 - (T - 3.2) * 60); c.restore(); } },
        });
    },
  },
  { // 3. GURU: "Aur jaldi ka kaam shaitan ka hota hai", one wise finger up, an eyebrow waggle
    id: 'gyaan2',
    draw(c, t, S) {
      ENV = S.story.env; const T = S.T;
      guruClose(c, T,
        [[3.65, { yaw: 0.38, tilt: -0.02, pitch: 0 }], [4.6, { yaw: 0.3, tilt: -0.07, pitch: -0.1 }, 0.3], [5.35, { yaw: 0.32, tilt: 0.02, pitch: 0.25 }, 0.15], [5.55, { yaw: 0.34, tilt: 0, pitch: 0 }, 0.25]],
        [[3.65, X('explain', { lookX: 0.65, browL: 0.45, browR: 0.3 })], [4.62, X('wise', { lookX: 0.7 }), 0.2],
         [5.36, { browL: 1, browR: 0.55 }, 0.05], [5.44, { browL: 0.45, browR: 0.05 }, 0.05], [5.52, { browL: 1, browR: 0.55 }, 0.05], [5.6, { browL: 0.5, browR: 0.05 }, 0.05],
         [5.72, X('smug', { lookX: 0.75 }), 0.25]],
        {
          arms: (T, P) => {
            const up = ease.back(seg(T, 4.5, 4.78)) * (1 - ease.inOut(seg(T, 5.85, 6.1))), wag = T > 4.95 && T < 5.7 ? Math.sin((T - 4.95) * 13) * 0.16 : 0;
            if (up <= 0.001) return [];
            return [{ el: [-0.85, 1.75], wr: [lerp(-0.7, -0.52, up), lerp(1.7, 0.66, up)], pose: 'point', rot: -0.12 + wag, side: -1, hs: 0.62 }];
          },
          after: P => { const k = seg(T, 4.75, 4.95) * (1 - seg(T, 5.55, 5.8)), up = P.arms[0]; if (k > 0 && up) { const tx = P.x + (up.wr[0] - 0.05) * P.s, ty = P.y + (up.wr[1] - 0.62) * P.s; accent(c, 'sparkle', tx, ty, 16, T, { col: '#ffd84a', k }); accent(c, 'pop', tx, ty, 26, T, { col: '#ffd84a', k, n: 3 }); } },
        });
    },
  },
  { // 4. BHOLA: "Haan…" (nods) … thinks … "To karu to karu kya?!" — the two proverbs point opposite ways, his eyes ping-pong
    id: 'kya',
    draw(c, t, S) {
      ENV = S.story.env; const T = S.T;
      const shake = T > 7.25 && T < 8.4 ? Math.sin((T - 7.25) * 8) * 0.07 : 0;
      bholaClose(c, T,
        [[6.11, { yaw: -0.3, tilt: 0.02, pitch: 0 }], [6.42, { pitch: 0.32 }, 0.12], [6.62, { pitch: 0.02 }, 0.2], [6.75, { yaw: -0.15, tilt: -0.06 }, 0.3], [7.2, { yaw: -0.3 + shake, tilt: 0.03 }, 0.15], [8.3, { yaw: -0.25, tilt: -0.05, pitch: -0.1 }, 0.2]],
        [[6.11, X('listen', { lookX: -0.7 })], [6.42, X('listen', { lookX: -0.6, lidL: 0.75, lidR: 0.75 }), 0.1], [6.7, X('hmm', { lookX: 0.2, lookY: -0.5 }), 0.25], [7.0, X('confused', { lookX: -0.5 }), 0.2], [7.25, X('frustrated', { lookX: -0.7, lookY: -0.3 }), 0.12], [8.35, X('frustrated', { lookX: -0.8, browL: 0.85, browR: 0.75, lidL: 1.25, lidR: 1.25 }), 0.12]],
        {
          punches: [7.28],
          // eyes darting between the two signs
          post: (f, T) => T > 7.45 && T < 8.3 ? { ...f, lookX: clamp(Math.sin((T - 7.45) * Math.PI / 0.2) * 4, -1, 1) * 0.9, lookY: -0.45 } : f,
          arms: (T, P) => {
            const up = ease.back(seg(T, 7.85, 8.15)), tw = T > 8.3 ? Math.sin((T - 8.3) * 15) * 0.38 * Math.exp(-(T - 8.3) * 1.6) : 0;
            if (up <= 0.001) return [];
            return [{ el: [0.25, 1.85], wr: [lerp(0.2, 0.0, up), lerp(1.7, 0.86, up)], pose: 'claw', rot: -0.15 + tw, side: 1, hs: 0.64 }];
          },
          after: P => {
            const d = seg(T, 6.72, 6.82) * (1 - seg(T, 7.0, 7.08)); if (d > 0) { const [x, y] = headPt(BHOLA, P, 0.3, -0.62); accent(c, 'dots', x + 30, y, 30, T, { col: '#f3e9d2', k: d }); }
            const out = 1 - seg(T, 8.3, 8.42);
            sign(c, 135, 150, -1, 'JALDI KARO!', '#2a9d8f', T, popIn(T, 7.32) * out);
            sign(c, 405, 112, 1, 'JALDI MAT KARO!', '#ef6f5e', T, popIn(T, 7.44) * out);
            [[8.4, -0.62, -0.55, 26], [8.55, 0.62, -0.62, 32], [8.7, 0.05, -0.92, 40]].forEach(([a, hx, hy, sz], i) => {
              const k = popIn(T, a); if (k <= 0) return; const [x, y] = headPt(BHOLA, P, 0, 0);
              accent(c, 'q', x + hx * P.s * 0.75, y + hy * P.s * 0.62, sz * k, T + i, { col: i === 2 ? '#ffd84a' : '#f3e9d2', k: Math.min(1, k * 1.5) });
            });
          },
        });
    },
  },
  { // 5. GURU stands up… winds up… CHATAAK! … and walks off (a two-shot, so the slap lands)
    id: 'slap',
    draw(c, t, S) {
      ENV = S.story.env; const T = S.T, hit = T >= SLAP, since = T - SLAP;
      const sh = decay(T, SLAP, 14) * 9, sx = sh * Math.sin(since * 90), sy = sh * Math.cos(since * 77);
      const zoom = 1.04 + 0.08 * ease.out(seg(T, SLAP, SLAP + 0.06));
      c.save(); c.translate(sx, sy);
      withCam(c, T, 1 + (zoom - 1) * 0.4, W / 2, H / 2, () => studio(c, T, 300));
      withCam(c, T, zoom, 300, 430, () => {
        // BHOLA (seated, right) still going "…kya?" at him; after the hit his head snaps away and wobbles back
        const snap = hit ? 1 - Math.exp(-since * 30) : 0, osc = hit ? Math.sin(since * 26) * Math.exp(-since * 7) : 0, ob = mouthOf('B', T);
        const fB0 = X('frustrated', { lookX: -0.85, lookY: -0.2 }), fB = !hit ? talking(fB0, {}, ob, T).face : since < 0.1 ? X('ouch') : X('dazed');
        const PB0 = { x: 435, y: 418, s: 150, t: T, yaw: -0.5, tilt: 0, pitch: -0.05 };
        const PB = { ...PB0, yaw: -0.5 + 1.25 * snap - 0.3 * osc, tilt: 0.3 * snap - 0.12 * osc, face: fB, open: hit ? (since < 0.12 ? 0.6 : 0.15) : ob, blink: 0, hsq: hit && since < 0.07 ? [0.86, 1.08] : null, mark: hit ? { x0: -0.24, k: 1 } : null };
        // GURU (left): rises with a glare, winds up, swings, then turns and walks off pleased with himself
        const rise = ease.out(seg(T, 9.21, 9.34)), turn = ease.inOut(seg(T, 9.68, 9.78)), go = ease.in(seg(T, 9.7, 9.84));
        const fG = keys([[9.21, X('annoyed', { lookX: 0.8 })], [9.38, X('annoyed', { lookX: 0.9, squint: 0.5, lidL: 0.55, lidR: 0.55, smile: -0.35 }), 0.08], [SLAP, X('annoyed', { lookX: 0.9, wide: 0.6, smile: -0.5, lidL: 0.8, lidR: 0.8 }), 0.03], [9.66, X('smug', { lookX: -0.4 }), 0.08]], T);
        const PG = { x: 150 - go * 190, y: lerp(430, 250, rise), s: 150, t: T, waist: true, yaw: lerp(lerp(0.15, 0.55, rise), -0.8, turn), tilt: lerp(0, 0.06, seg(T, 9.34, 9.5)) - 0.1 * ease.out(seg(T, 9.5, SLAP)) * (1 - turn), face: fG, open: 0, blink: 0 };
        const shG = [GURU.shW - 0.13, 0.98];
        const cheek = headPt(BHOLA, PB0, -0.3, 0.1), tgt = [(cheek[0] - PG.x) / PG.s, (cheek[1] - PG.y) / PG.s];
        const rest = armFrom(GURU, PG, 1, 0.1, 0.15).wr, wind = [1.0, -0.28], follow = [tgt[0] + 0.14, tgt[1] + 0.06];
        let wr = rest;
        if (T < 9.34) wr = rest;
        else if (T < 9.5) wr = [lerp(rest[0], wind[0], ease.out(seg(T, 9.34, 9.5))), lerp(rest[1], wind[1], ease.out(seg(T, 9.34, 9.5)))];
        else if (T < SLAP) { const e = ease.in(seg(T, 9.5, SLAP)); wr = [lerp(wind[0], tgt[0], e), lerp(wind[1], tgt[1], e) - Math.sin(e * Math.PI) * 0.15]; }
        else if (T < 9.66) { const e = ease.out(seg(T, SLAP, 9.66)); wr = [lerp(tgt[0], follow[0], e), lerp(tgt[1], follow[1], e)]; }
        else { const e = ease.inOut(seg(T, 9.66, 9.8)); wr = [lerp(follow[0], rest[0], e), lerp(follow[1], rest[1], e)]; }
        const slapArm = { ...ik(shG, wr, 1), pose: 'open', side: 1, hs: 0.7, rot: T > 9.45 && T < 9.7 ? -0.2 : undefined };
        PG.arms = [armFrom(GURU, PG, -1, 0.12 + 0.1 * ease.out(seg(T, 9.5, SLAP)), 0.2, { pose: 'relax', hs: 0.68 }), slapArm];
        bust(c, BHOLA, PB);
        // the swing's smear: a pale arc from the wind-up to the cheek
        const sm = seg(T, 9.52, 9.57) * (1 - seg(T, SLAP + 0.01, 9.68));
        if (sm > 0) {
          const a = [PG.x + wind[0] * PG.s, PG.y + wind[1] * PG.s], b = [PG.x + tgt[0] * PG.s, PG.y + tgt[1] * PG.s], m = [(a[0] + b[0]) / 2 + 10, Math.min(a[1], b[1]) - 30];
          c.save(); c.lineCap = 'round';
          for (const [w, al, off] of [[34, 0.22, 0], [5, 0.7, -14], [5, 0.7, 12], [3, 0.6, 26]]) { c.beginPath(); c.moveTo(a[0], a[1] + off); c.quadraticCurveTo(m[0], m[1] + off, b[0], b[1] + off); c.strokeStyle = `rgba(255,250,235,${al * sm})`; c.lineWidth = w; c.stroke(); }
          c.restore();
        }
        bust(c, GURU, PG);
        if (go > 0.05) accent(c, 'motion', PG.x + 120, PG.y + 140, 60, T, { col: '#f3e9d2', k: Math.min(1, go * 3), dir: 1, n: 4 });
        if (hit) {
          // spit flies, the impact star, CHATAAK!, stars start circling
          const m0 = headPt(BHOLA, PB0, 0.05, 0.31), r = rng(44);
          for (let i = 0; i < 6; i++) { const vx = 300 + r() * 380, vy = -220 + r() * 200, a = since; if (a > 0.3) break; c.beginPath(); c.arc(m0[0] + vx * a, m0[1] + vy * a + 900 * a * a, 3 + r() * 3, 0, Math.PI * 2); c.fillStyle = 'rgba(220,240,255,0.9)'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#1a1222'; c.stroke(); }
          boom(c, cheek[0] - 60, cheek[1] - 125, ease.back(seg(T, SLAP, SLAP + 0.08)) * (1 - 0.25 * seg(T, 9.7, 9.84)), T, 'CHATAAK!');
          const hc = headPt(BHOLA, PB, 0, -0.55);
          for (let i = 0; i < 4; i++) { const a = T * 9 + i * Math.PI / 2; accent(c, 'sparkle', hc[0] + Math.cos(a) * 70, hc[1] + Math.sin(a) * 18, 12, T, { col: '#ffd84a', k: seg(T, SLAP + 0.08, SLAP + 0.15) }); }
        }
      });
      mic(c, 505, 905, 0.72);
      c.restore();
      if (hit && since < 0.035) flash(c, 0.5);
    },
  },
  { // 6. BHOLA: red handprint, seeing stars, hand over mouth… "Abe to mujhe kyu mara?!" (anime tears)
    id: 'mara',
    draw(c, t, S) {
      ENV = S.story.env; const T = S.T;
      const quiver = T > 11.15 && T < 12.0 ? Math.sin(T * 38) * 0.18 : 0;
      bholaClose(c, T,
        [[9.84, { yaw: 0.25, tilt: 0.12, pitch: -0.12 }], [10.25, { yaw: -0.08, tilt: 0.04, pitch: -0.12 }, 0.3], [10.7, { yaw: -0.12, tilt: 0.02, pitch: -0.05 }, 0.3], [11.15, { yaw: -0.2, tilt: -0.08, pitch: -0.22 }, 0.25], [11.95, { yaw: -0.35, tilt: 0.02, pitch: 0 }, 0.25]],
        [[9.84, X('dazed', { lookX: 0.2 })], [10.22, X('stunned', { lookX: 0.35, lookY: -0.85 }), 0.12], [10.6, X('stunned', { lookX: -0.2, lookY: -0.4, lidL: 1.15, lidR: 1.15 }), 0.2], [11.12, X('whiny'), 0.12], [11.95, X('frustrated', { lookX: -0.85, lidL: 0.9, lidR: 0.9 }), 0.2]],
        {
          punches: [11.36],
          post: (f, T) => ({ ...f, smile: f.smile + quiver * (T > 11.15 ? 1 : 0), tears: seg(T, 11.25, 11.55) * (1 - seg(T, 12.0, 12.25)) }),
          mark: T => ({ x0: -0.24, k: 0.85 + 0.15 * Math.sin(T * 10) }),
          arms: (T, P) => {
            const drop = ease.inOut(seg(T, 11.05, 11.32)), jig = T > 10.7 && T < 11.1 ? mouthOf('B', T) * 0.02 : 0;
            if (drop < 0.5) return [{ el: [0.9, 1.6], wr: [lerp(0.2, 0.3, drop * 2), lerp(0.62, 0.9, drop * 2) - jig], pose: 'cover', rot: -0.5, side: -1, hs: 0.62 }];
            const g = ease.back(seg(T, 11.15, 11.45)), w = T > 11.4 ? Math.sin((T - 11.4) * 9) * 0.1 * Math.exp(-(T - 11.4) * 2) : 0;
            return [{ el: [0.45, 1.75], wr: [lerp(0.3, -0.32, g), lerp(1.1, 0.95, g) + w], pose: 'open', rot: lerp(-0.6, -1.45, g), side: 1, hs: 0.64, squash: 0.72 }];
          },
          after: P => {
            // stars circling his head, the throbbing cheek, a sweat drop
            const st = 1 - seg(T, 10.55, 10.8), hc = headPt(BHOLA, P, 0, -0.62);
            if (st > 0) for (let i = 0; i < 5; i++) { const a = T * 7 + i * Math.PI * 2 / 5; accent(c, 'sparkle', hc[0] + Math.cos(a) * 140, hc[1] + Math.sin(a) * 32, 15 + 3 * Math.sin(a), T, { col: i % 2 ? '#ffd84a' : '#fff6d6', k: st }); }
            const ck = headPt(BHOLA, P, -0.4, 0.1); accent(c, 'pop', ck[0] - 10, ck[1], 34, T, { col: '#ef6f5e', k: 0.5 + 0.5 * Math.sin(T * 10), a: Math.PI, n: 3 });
            const k = seg(T, 10.25, 10.4) * (1 - seg(T, 10.95, 11.1)); if (k > 0) { const [x, y] = headPt(BHOLA, P, 0.33, -0.2); accent(c, 'sweat', x + 6, y + seg(T, 10.3, 11) * 30, 18, T, { k }); }
          },
        });
    },
  },
  { // 7. GURU at the door mimics him: "Karu to karu kya??", grins, winks, SLAMS the door… peeks back (tongue out) … SLAM
    id: 'door',
    draw(c, t, S) {
      ENV = S.story.env; const T = S.T;
      if (!wallCv) wallCv = buildWall();
      const sh = decay(T, SLAM1, 16) * 7 + decay(T, SLAM2, 12) * 12, sx = sh * Math.sin(T * 95), sy = sh * Math.cos(T * 83);
      c.save(); c.translate(sx, sy);
      withCam(c, T, 1.02, W / 2, H / 2, () => c.drawImage(wallCv, 0, 0, W, H));
      const o = mouthOf('A', T), shrug = ease.inOut(seg(T, 12.72, 12.95)) * (1 - ease.inOut(seg(T, 13.75, 13.95)));
      const exit = ease.in(seg(T, 14.05, 14.35)), ph = (T - 14) * 14, mim = T > 12.62 && T < 13.8 ? 1 : 0;
      const k0 = keys([[12.31, { yaw: -0.75, tilt: 0.04, pitch: 0 }], [12.5, { yaw: -0.1, tilt: -0.03 }, 0.25], [13.8, { yaw: 0.05, tilt: 0.08, pitch: 0.1 }, 0.15], [14.03, { yaw: -0.85, tilt: 0 }, 0.12]], T);
      k0.yaw += mim * Math.sin(T * 9) * 0.16; k0.tilt += mim * Math.sin(T * 9 + 1.2) * 0.08;   // the mocking head-wobble
      const waggle = T > 13.82 && T < 14.02 ? (Math.sin((T - 13.82) * 50) > 0 ? 0.35 : -0.25) : 0;
      const f0 = keys([[12.31, X('neutral', { lookX: -0.6 })], [12.5, X('mimic', { lookX: 0.1 }), 0.15], [13.8, X('grin', { lookX: 0.2 }), 0.08], [13.9, { lidL: 0 }, 0.04], [14.0, { lidL: 0.72, lookX: -0.8 }, 0.05]], T);
      f0.browL += waggle; f0.browR += waggle;
      const { face, k } = talking(f0, k0, o, T);
      // the door: open → slams shut → creaks open a crack → slams again
      const dw = T < 14.35 ? 0 : T < SLAM1 ? 155 * ease.in(seg(T, 14.35, SLAM1)) : T < 14.72 ? 155 : T < 14.88 ? lerp(155, 92, ease.out(seg(T, 14.72, 14.88))) : T < 15.24 ? 92 : T < SLAM2 ? lerp(92, 155, ease.in(seg(T, 15.24, SLAM2))) : 155;
      const wob = (decay(T, SLAM1, 12) * Math.sin((T - SLAM1) * 45) + decay(T, SLAM2, 10) * Math.sin((T - SLAM2) * 45) * 1.6) * 4;
      withCam(c, T, 1.0, W / 2, H / 2, () => {
        if (exit < 1) {
          const P = { x: 272 - exit * 350, y: 300 + (exit > 0 ? -Math.abs(Math.sin(ph)) * 7 : 0), s: 152, t: T, waist: true, ...k, face, open: o, blink: T > 13.75 ? 0 : blink(T, 5), shrug };
          const pose = shrug > 0.4 ? 'open' : 'relax';
          P.arms = [armFrom(GURU, P, -1, lerp(0.08, 0.2, shrug), lerp(0.12, 1.0, shrug), { pose, hs: 0.7, squash: lerp(1, 0.65, shrug) }), armFrom(GURU, P, 1, lerp(0.08, 0.2, shrug), lerp(0.12, 1.0, shrug), { pose, hs: 0.7, squash: lerp(1, 0.65, shrug) })];
          bust(c, GURU, P);
          if (exit > 0.05) accent(c, 'motion', P.x + 120, P.y + 140, 60, T, { col: '#f3e9d2', k: Math.min(1, exit * 3), dir: 1, n: 4 });
        }
        // the peek: only his head (and fingers on the door edge) lean back in through the gap
        const pk = ease.back(seg(T, 14.86, 15.0)) * (1 - ease.in(seg(T, 15.18, 15.27)));
        if (pk > 0.01 && T < SLAM2) {
          c.save(); c.beginPath(); c.rect(dw - 2, 0, W, H); c.clip();
          const wg = T > 15.0 && T < 15.16 ? (Math.sin((T - 15.0) * 55) > 0 ? 0.4 : -0.2) : 0;
          bust(c, GURU, { x: lerp(40, 172, pk), y: 330, s: 168, t: T, noBody: true, yaw: 0.5, tilt: 0.3, face: X('grin', { tongue: 1, lookX: 0.5, browL: 0.7 + wg, browR: 0.7 + wg, lidR: T > 15.08 && T < 15.16 ? 0 : 0.72 }), open: 0, blink: 0 });
          hand(c, GURU, [dw + 4, 470], Math.PI / 2, 'relax', -1, 0.62 * 150, 0.011 * 150);
          c.restore();
        }
        if (dw > 0) {
          const x1 = dw + wob;
          c.fillStyle = lin(c, 0, 0, Math.max(10, x1), 0, [[0, '#3a2515'], [0.8, '#5b3a22'], [1, '#2a1a0f']]); c.fillRect(0, 0, x1, H);
          c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(x1 - 6, 0, 6, H);
          c.fillStyle = '#c9a36a'; c.beginPath(); c.arc(x1 - 22, 470, 6, 0, Math.PI * 2); c.fill();
        }
        dust(c, 160, 480, T, SLAM1, 3); dust(c, 160, 480, T, SLAM2, 7);
        if (T >= SLAM2) boom(c, 250, 300, ease.back(seg(T, SLAM2, SLAM2 + 0.1)) * (1 - seg(T, 15.75, 15.95)), T, 'DHADAAM!', '#f4a940');
      });
      cameraRig(c, 455, 760, 1.0, T, (decay(T, SLAM1, 8) * Math.sin((T - SLAM1) * 30) + decay(T, SLAM2, 6) * Math.sin((T - SLAM2) * 30) * 1.8) * 0.03);
      c.restore();
      if (T >= SLAM2 && T < SLAM2 + 0.035) flash(c, 0.35);
    },
  },
];

// the shot list on the cut times, each carrying its captions (caption-only lines: the voice is the original track)
function build() {
  return shots.map((s, i) => {
    const a0 = CUTS[i], a1 = CUTS[i + 1]; let at = 0;
    const vo = CAPS.filter(([a]) => a >= a0 && a < a1).map(([a, b, text]) => { const rel = a - a0, l = { text, silent: true, dur: Math.min(b, a1) - a, delay: rel - at, gap: 0 }; at = rel + l.dur; return l; });
    return { ...s, vo, lead: 0, min: a1 - a0, tail: 0, tr: 'cut' };
  });
}

export default {
  slug: 'karu-to-karu-kya',
  title: 'Karu to karu kya?',
  titleOut: 0,                 // no hook title over the video (only on the cover)
  accent: '#ffd84a',
  track: '/vo/shubh-track.wav', trackGain: 0.8,
  music: { level: 0, bells: false },
  bg: '#0c0720',
  grade: { col: '#3a1d8a', amt: 0.1, mode: 'soft-light' }, vignette: 0.5, grain: 0.05,
  subY: 700,
  endCard: false, noFadeIn: true,
  cover: 9.64,
  sfx: [
    [3.2, 'whoosh', { dur: 0.45, gain: 0.12, f: 200, f2: 600 }],                        // the yawn
    [4.7, 'pop', { f: 500, gain: 0.25 }], [7.28, 'swish', { gain: 0.2 }], [7.32, 'pop', { f: 330, gain: 0.2 }], [7.44, 'pop', { f: 420, gain: 0.2 }],
    [8.4, 'pop', { f: 380, gain: 0.18 }], [8.55, 'pop', { f: 450, gain: 0.18 }], [8.7, 'pop', { f: 560, gain: 0.2 }],
    [9.36, 'swish', { gain: 0.18 }], [9.5, 'whoosh', { dur: 0.12, gain: 0.35, f: 600, f2: 3000 }], [SLAP, 'slap', { gain: 1 }], [SLAP + 0.06, 'sparkle', { gain: 1.2 }], [9.72, 'whoosh', { dur: 0.3, gain: 0.25 }],
    [11.36, 'swish', { gain: 0.2 }],
    [14.05, 'whoosh', { dur: 0.3, gain: 0.28 }], [SLAM1, 'thud', { gain: 0.6 }], [SLAM1, 'hit', { gain: 0.35 }], [14.72, 'creak', { dur: 0.35, gain: 0.3 }], [14.88, 'pop', { f: 700, gain: 0.18 }],
    [15.24, 'whoosh', { dur: 0.12, gain: 0.3 }], [SLAM2, 'thud', { gain: 0.9 }], [SLAM2, 'impact', { gain: 0.55 }],
  ],
  shots: build(),
};
