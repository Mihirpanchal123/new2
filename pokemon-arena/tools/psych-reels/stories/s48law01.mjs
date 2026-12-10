// THE 48 LAWS OF POWER · LAW I · NEVER OUTSHINE THE MASTER  (scripts/48laws/00-series-bible.md §3, Hinglish VO version)
// "Shadow Court" style (shadowkit.mjs). Hindi voiceover (kabir, read as ONE natural take per chapter: take A history,
// B today, C lesson), Hinglish (Roman) subtitles via each line's `sub`. A tiny pixel teddy walks in the bottom-left corner.
import { W, H, clamp, lerp, seg, ease, rgba, mix, rad, lin, rng, noise1 } from '../engine.mjs';
import { walk } from '../adult.mjs';
import {
  INK, GOLD, GOLDL, CRIMSON, TEAL, TEALL, PARCH, SF, TF, pop, silhouette, handPos, headPos, screen, stageFrame, ground, cam, impactZ, shakeXY,
  inkBlot, motes, plaque, bubble, lawTitle, counter, chessboard, piece, chateau, versailles, throne, pillar, chandelier, barredWindow,
  streetLamp, carriage, feastTable, firework, crowd, officeSet, screenBoard, meetingTable, laptop, ladder, goldPlaque, moralCard, baroqueMusic, SERIES,
} from '../shadowkit.mjs';
import { teddy } from '../teddy.mjs';

const TAU = Math.PI * 2, FL = 472, COLD = 'rgba(190,220,255,0.5)', RED = '#ff3b30';
// ---------------------------------------------------------------- cast (costume outlines) + poses
const LOUIS = { hair: 'full', coat: true, heels: true, cane: true, jabot: true };
const FOUQ = { hair: 'short', coat: true, jabot: true };
const DART = { hat: 'plume', cape: true, sword: true, boots: true, hair: 'short' };
const GUARD = { hat: 'tricorn', coat: true, boots: true, spear: true };
const COURT = [{ hair: 'short', coat: true }, { hair: 'full', coat: true }, { hair: 'short', coat: true, jabot: true }];
const GALI = { hair: 'short', robe: true, beard: true, telescope: true };
const COSIMO = { hair: 'full', coat: true, cape: true };
const AAR = { hair: 'aarav' }, MEHTA = { hair: 'neat', belly: true }, CEO = { glasses: true }, MATE = [{ hair: 'short' }, { hair: 'neat' }, { hair: 'cap' }];
const STAND = { armF: [0.12, 0.2], armB: [-0.06, 0.15] };
const CANE = { armF: [0.42, -0.3], armB: [-0.1, 0.2] };
const HIP = { armF: [-0.5, 1.85], armB: [-0.06, 0.15] };
const BOW = { lean: 0.55, headTilt: 0.2, armF: [0.3, 0.15], armB: [-0.1, 0.15] };
const FLOOR = { sit: 27, lean: 0.4, headTilt: 0.5, armF: [1.05, 1.55], armB: [0.95, 1.65] };
const bench = (c, x) => { c.fillStyle = INK; c.fillRect(x - 70, FL - 76, 120, 10); c.fillRect(x - 62, FL - 66, 104, 66); };
const SEAT = { sit: 29, armF: [1.25, -0.55], armB: [1.1, -0.45] };
const POINT = { armF: [1.55, 0.02], armB: [-0.06, 0.15] };
const PRESENT = { armB: [-1.5, 0.05], armF: [0.6, -0.4] };
const SCRATCH = { armF: [2.7, 1.9], armB: [-0.06, 0.15], headTilt: 0.12 };
const OPEN = { armF: [2.2, 0.2], armB: [1.7, 0.3] };

// ---------------------------------------------------------------- small helpers
const fig = (x, h, cos, pose, o = {}) => ({ x, y: o.y ?? FL, h, flip: o.flip ?? 1, t: o.t ?? 0, pose, cos, eye: o.eye, rim: o.rim, alpha: o.alpha, fill: o.fill });
const sil = (c, ...Ps) => Ps.forEach(P => silhouette(c, P));
const win = (t, a, b = 1e9, d = 0.35) => Math.min(pop(t, a, d), 1 - seg(t, b - 0.25, b));
const la = (S, k = 0) => S.line(k).a, lb = (S, k = 0) => S.line(k).b;
const lf = (S, k, f) => lerp(S.line(k).a, S.line(k).b, f);            // a moment f of the way through line k
const sf = (k, f) => s => lerp(s.lines[k].a, s.lines[k].b, f);          // the same, for sfx times
const V = (text, sub, o = {}) => ({ text, sub, ...o });
const label = (c, text, k, y = 100) => plaque(c, text, W / 2, y, 22, k);
const tag = (c, text, x, y, k) => plaque(c, text, x, y, 15, k, { max: 300 });
const chip = (c, text, k, y = 96) => bubble(c, W / 2, y, text, k, { bg: 'rgba(8,12,20,0.85)', col: '#eef4f8', hot: TEALL, size: 20, max: 600 });
const mtag = (c, text, x, y, k) => bubble(c, x, y, text, k, { bg: 'rgba(8,12,20,0.78)', col: '#dfe9f2', size: 12, max: 200 });
function hdr(c, text, y, k, col = GOLDL) {
  if (k <= 0) return; c.save(); c.globalAlpha = k; c.font = `700 26px ${SF}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = col; c.shadowColor = 'rgba(0,0,0,0.8)'; c.shadowBlur = 6; c.fillText(text.split('').join(' '), W / 2, y);
  c.shadowBlur = 0; c.fillStyle = rgba(col, 0.8); c.fillRect(W / 2 - 70 * k, y + 22, 140 * k, 2); c.restore();
}
function flashAt(c, t, t0, d = 0.16, a = 0.45) { if (t >= t0 && t < t0 + d) { c.fillStyle = `rgba(255,248,230,${a * (1 - (t - t0) / d)})`; c.fillRect(0, 0, W, H); } }
// the screen + a camera move + the stage frame on top
function scene(c, t, mood, o, body) {
  screen(c, mood, t, o.scr || {});
  c.save(); cam(c, o.z ?? 1, o.cx ?? W / 2, o.cy ?? H / 2, o.px ?? 0, o.py ?? 0); body(); c.restore();
  if (o.frame !== false) stageFrame(c, t, { curtain: o.curtain });
}
function moodMix(c, t, a, b, k, o = {}) { screen(c, a, t, o); if (k > 0) { c.save(); c.globalAlpha = k; screen(c, b, t, o); c.restore(); } }

// ---------------------------------------------------------------- sets
function arch(c, x, y, w, h) {
  c.save(); c.fillStyle = 'rgba(255,240,205,0.2)'; c.beginPath(); c.moveTo(x - w / 2, y + h); c.lineTo(x - w / 2, y + w / 2); c.arc(x, y + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w / 2, y + h); c.closePath(); c.fill();
  c.fillStyle = 'rgba(13,10,15,0.5)'; c.fillRect(x - 2, y, 4, h); for (let k = 1; k < 4; k++) c.fillRect(x - w / 2, y + w / 2 + k * (h - w / 2) / 4, w, 3); c.restore();
}
function hall(c, t, px = 0) {
  for (let i = 0; i < 6; i++) arch(c, 60 + i * 180 + px * 0.3, 140, 66, 240);
  chandelier(c, W / 2 + px * 0.5, 80, 0.75, t);
  ground(c, FL);
}
const pillars = (c, px) => { pillar(c, 150 + px * 1.6, 40, H, 54); pillar(c, 815 + px * 1.6, 40, H, 54); };
function street(c, t) {
  screen(c, 'night', t, { cy: 150, r: 560 });
  c.save(); c.fillStyle = 'rgba(235,240,255,0.85)'; c.shadowColor = 'rgba(220,235,255,0.8)'; c.shadowBlur = 30; c.beginPath(); c.arc(770, 135, 22, 0, TAU); c.fill(); c.restore();
  const r = rng(21); c.fillStyle = INK; c.beginPath(); c.moveTo(-80, FL); let x = -80;
  while (x < W + 80) { const w = 80 + r() * 70, h = 160 + r() * 110; c.lineTo(x, FL - h); c.lineTo(x + w * 0.5, FL - h - 36); c.lineTo(x + w, FL - h); x += w; }
  c.lineTo(W + 80, FL); c.closePath(); c.fill();
  const r2 = rng(9); for (let i = 0; i < 14; i++) { c.fillStyle = rgba(GOLDL, 0.35 + 0.35 * r2()); c.fillRect(30 + r2() * 900, FL - 60 - r2() * 90, 9, 13); }
  streetLamp(c, 640, FL, t, 1.1);
  ground(c, FL);
}
function cell(c, t, o = {}) {
  screen(c, 'crimson', t, { cy: 200, r: 520, flicker: 0.06 });
  c.fillStyle = 'rgba(13,10,15,0.5)'; c.fillRect(-80, -80, W + 160, H + 160);
  c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 2;
  for (let y = 80; y < FL; y += 36) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (let x = (y / 36) % 2 ? 0 : 40; x < W; x += 80) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 36); c.stroke(); } }
  const wx = W / 2 - 70, wy = 112;
  c.save(); c.globalAlpha = o.glow ?? 1; barredWindow(c, wx, wy, 140, 116, CRIMSON, t);
  c.fillStyle = lin(c, 0, wy + 116, 0, FL, [[0, rgba('#ff8a6a', 0.32)], [1, rgba('#ff8a6a', 0.04)]]);
  c.beginPath(); c.moveTo(wx, wy + 116); c.lineTo(wx + 140, wy + 116); c.lineTo(wx + 270, FL); c.lineTo(wx - 50, FL); c.closePath(); c.fill(); c.restore();
  ground(c, FL, { tiles: false });
}
function office(c, t, o = {}) {
  screen(c, 'steel', t, { flicker: 0.01 });
  officeSet(c, t);
  ground(c, FL, { col: '#0b0f16' });
  if (o.board !== false) screenBoard(c, 46, 140, 230, 150, t, { label: o.label || 'GROWTH 12%', bars: o.bars, col: o.bcol, size: o.size });
}
const table = c => { meetingTable(c, 545, 398, 360); laptop(c, 495, 398, 0.75); laptop(c, 655, 398, 0.75); };
function desk(c, x0, x1) { c.fillStyle = INK; c.fillRect(x0, 398, x1 - x0, 12); c.fillRect(x0 + 12, 410, 9, FL - 410); c.fillRect(x1 - 21, 410, 9, FL - 410); }
// the hook's firework schedule [t0, x, y, colour]
const FW = [[-0.5, 300, 150, GOLDL], [-0.1, 650, 120, '#ffd27a'], [0.4, 470, 170, '#ff9b6a'], [0.9, 760, 150, GOLDL], [1.4, 220, 130, '#ffe9b0'], [1.9, 560, 110, '#ffd27a'], [2.4, 380, 150, GOLDL], [2.9, 720, 130, '#ff9b6a']];

// ================================================================= the shots
const shots = [];
const add = s => shots.push({ lead: 0.12, gap: 0.22, tail: 0.3, min: 2.2, ...s });

// ---------------------------------------------------------------- 1 COLD OPEN (take A: the history)
add({ id: 'hook1', take: 'A', tr: 'cut', min: 2.6,
  vo: [V('फ़्रांस की सबसे शानदार पार्टी, इसी आदमी ने दी थी।', 'France ki sabse *shaandaar* party isi aadmi ne di thi.')],
  draw(c, t, S) {
    scene(c, t, 'gold', { z: 1 + 0.025 * t, scr: { cy: 230 } }, () => {
      c.fillStyle = 'rgba(30,12,40,0.4)'; c.fillRect(-80, -80, W + 160, H + 160);
      for (const [t0, x, y, col] of FW) firework(c, x, y, t, t0, col, 28, 80);
      chateau(c, W / 2 + 60, FL, 0.95, { lit: 1 });
      ground(c, FL);
      sil(c, fig(300, 310, FOUQ, OPEN, { t, eye: { col: GOLDL, k: 1 } }));
      crowd(c, 40, 920, 548, t, { n: 16, cheer: 1, s: 1.25 });
    });
  },
  sfx: [[0, 'cheer', { dur: 3, gain: 0.12 }], ...FW.filter(f => f[0] > -0.2).map(f => [f[0] + 0.35, 'boom', { gain: 0.22, dur: 1.1 }])] });

add({ id: 'hook2', take: 'A', tr: 'cut', min: 2.4,
  vo: [V('और उन्नीस दिन बाद, ये जेल में था।', 'Aur 19 din baad... yeh *jail* mein tha.')],
  draw(c, t, S) {
    const z = impactZ(t, 0, 0.16) * (1 + 0.015 * t), [sx, sy] = shakeXY(t, 0, 7, 0.35);
    c.save(); c.translate(sx, sy); cam(c, z, W / 2, 300); cell(c, t); bench(c, W / 2 + 40); sil(c, fig(W / 2 + 30, 300, FOUQ, FLOOR, { flip: -1, t })); c.restore();
    stageFrame(c, t);
  },
  sfx: [[0, 'thud', { gain: 0.9 }], [0, 'metal', { gain: 0.12, pitch: 0.5 }], [0.05, 'lock', {}], [0.5, 'drone', { dur: 3, gain: 0.05 }]] });

// ---------------------------------------------------------------- 2 LAW TITLE
const titleAt = s => Math.max(1.3, s.lines[1].a - 0.15);
add({ id: 'title', take: 'A', min: 4.6, tail: 0.9, lead: 0.1,
  vo: [V('क्योंकि इसने तोड़ा था, पावर का पहला नियम।', 'Kyunki isne toda tha power ka *pehla rule.*'),
       V('अपने मालिक से ज़्यादा, कभी मत चमको।', 'Apne master se zyada... kabhi mat *chamko.*')],
  draw(c, t, S) {
    screen(c, 'gold', t); c.fillStyle = 'rgba(8,5,10,0.45)'; c.fillRect(0, 0, W, H);
    const k1 = ease.inOut(seg(t, 0.15, 1.0)), ta = Math.max(1.3, la(S, 1) - 0.15), kt = pop(t, ta, 0.6);
    c.save(); cam(c, 1 + 0.012 * t, W / 2, 340);
    chessboard(c, W / 2, 375, 600, t, [
      { type: 'king', file: 4, rank: 2, col: 'gold', glow: 0.5, dx: t > 1.0 && t < 1.3 ? Math.sin(t * 90) * 1.5 : 0 },
      { type: 'bishop', file: lerp(0.8, 3.7, k1), rank: lerp(6, 2.9, k1), col: 'ink' },
      { type: 'queen', file: 2, rank: 1, col: 'gold' }, { type: 'pawn', file: 1, rank: 5, col: 'ink' }, { type: 'pawn', file: 6, rank: 4, col: 'ink' }, { type: 'knight', file: 6, rank: 6, col: 'ink' },
    ]);
    c.restore();
    c.fillStyle = `rgba(8,5,10,${0.6 * kt})`; c.fillRect(0, 0, W, H);
    lawTitle(c, 'I', 'NEVER OUTSHINE THE *MASTER*', W / 2, 168, kt, t, 40);
    stageFrame(c, t);
  },
  sfx: [[0.15, 'swish', {}], [1.02, 'knock', { f: 900, gain: 0.7 }], [titleAt, 'gong', { gain: 1 }], [titleAt, 'boom', { gain: 0.3 }]] });

// ---------------------------------------------------------------- 3 HISTORY
add({ id: 'louis', take: 'A', tr: 'fade',
  vo: [V('फ़्रांस, सोलह सौ इकसठ। गद्दी पर था, बाईस साल का राजा, लुई चौदहवाँ।', 'France, 1661. Gaddi par tha 22 saal ka raja... *Louis XIV.*')],
  draw(c, t, S) {
    const px = -20 + 9 * t, nameAt = lf(S, 0, 0.62);
    scene(c, t, 'amber', { px }, () => {
      hall(c, t, 0);
      throne(c, 380, FL, 0.95, t);
      sil(c, fig(450, 330, LOUIS, CANE, { t, eye: { col: GOLDL, k: pop(t, nameAt, 0.3) * 0.8 } }));
      [650, 740, 830].forEach((x, i) => { const b = ease.out(seg(t, 0.8 + i * 0.25, 1.5 + i * 0.25)); sil(c, fig(x, 290, COURT[i], { ...STAND, lean: 0.55 * b, headTilt: 0.2 * b, armF: [0.12 + 0.3 * b, 0.2] }, { flip: -1, t })); });
      pillars(c, 0);
    });
    label(c, 'FRANCE · 1661', win(t, 0.25, nameAt));
    tag(c, 'LOUIS XIV', 452 + px, 116, pop(t, nameAt, 0.3));
  },
  sfx: [[0.9, 'swish', { gain: 0.15 }], [sf(0, 0.62), 'knock', { f: 260, gain: 0.45 }]] });

add({ id: 'fouquet', take: 'A',
  vo: [V('और उसका फ़ाइनेंस मिनिस्टर था, निकोला फ़ूके।', 'Aur uska finance minister tha... *Nicolas Fouquet.*'),
       V('फ़ूके को, राजा का सबसे ख़ास आदमी बनना था।', 'Fouquet ko raja ka sabse *khaas* aadmi banna tha.')],
  draw(c, t, S) {
    const kx = ease.out(seg(t, 0, 1.4)), fx = lerp(880, 610, kx), walking = t < 1.4, bowK = Math.sin(Math.PI * seg(t, 1.5, 2.1)), plans = t > la(S, 1);
    const pose = walking ? { ...walk(t * 9, 0.9) } : plans ? { armF: [1.35, -0.25], armB: [-0.5, 1.85] } : { ...HIP, lean: 0.32 * bowK, headTilt: 0.15 * bowK };
    const P = fig(fx, 320, FOUQ, pose, { flip: -1, t, eye: { col: GOLDL, k: pop(t, 2.2, 0.3) } });
    scene(c, t, 'amber', { px: 10 - 6 * t }, () => {
      hall(c, t, 0);
      throne(c, 150, FL, 0.95, t, { sunA: 0.7 });
      sil(c, fig(240, 330, LOUIS, CANE, { t }), P);
      if (plans) { // the plans for the château, held out
        const [hx, hy] = handPos(P), k = ease.back(pop(t, la(S, 1), 0.35));
        c.save(); c.translate(hx - 40, hy - 30); c.scale(k, k); c.fillStyle = PARCH; c.strokeStyle = '#5a3a1e'; c.lineWidth = 1.5; c.fillRect(-58, -30, 116, 58); c.strokeRect(-58, -30, 116, 58);
        chateau(c, 0, 20, 0.2, { col: '#6a4520', lit: 0 }); c.restore();
      }
      pillars(c, 0);
    });
    tag(c, 'NICOLAS FOUQUET', fx, 118, win(t, lf(S, 0, 0.55), la(S, 1) + 0.4));
  },
  sfx: [[0, 'steps', { n: 5, gap: 0.28, gain: 0.25 }], [2.2, 'chime', { notes: [83, 88], gain: 0.35 }], [s => s.lines[1].a + 0.1, 'paper', { n: 8 }], [s => s.lines[1].a + 0.5, 'scribble', { n: 8 }]] });

add({ id: 'build', take: 'A', min: 3.2,
  vo: [V('तो उसने बनवाया, पूरे फ़्रांस का सबसे ख़ूबसूरत महल।', 'Toh usne banwaya poore France ka sabse *khoobsurat* mahal.')],
  draw(c, t, S) {
    const k = ease.inOut(seg(t, 0.15, S.dur - 0.9)), lit = seg(t, S.dur - 1.0, S.dur - 0.5), gy = FL - 20;
    scene(c, t, 'dusk', { z: lerp(1.1, 1.0, ease.out(seg(t, 0, S.dur))), cy: 380 }, () => {
      chateau(c, W / 2, gy, 1.25, { k, lit });
      if (k < 1) { const ey = gy - 262 * 1.25 * k; for (let i = 0; i < 14; i++) { const x = W / 2 - 290 + i * 45 + noise1(t * 3 + i) * 14, r0 = 14 + 10 * Math.abs(noise1(t * 2 + i)); c.fillStyle = rad(c, x, ey, 1, r0, [[0, 'rgba(255,230,190,0.28)'], [1, 'rgba(255,230,190,0)']]); c.fillRect(x - r0, ey - r0, r0 * 2, r0 * 2); } }
      c.fillStyle = INK; for (let x = 120; x <= 840; x += 60) { if (Math.abs(x - W / 2) < 70) continue; const hh = 26 * ease.out(seg(t, 0.4 + Math.abs(x - W / 2) / 900, 1.2 + Math.abs(x - W / 2) / 900)); c.beginPath(); c.moveTo(x - 9, gy); c.lineTo(x, gy - hh); c.lineTo(x + 9, gy); c.fill(); }
      ground(c, gy);
      if (lit > 0) { c.strokeStyle = `rgba(255,240,205,${0.7 * lit})`; c.lineWidth = 2; for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { c.beginPath(); c.moveTo(W / 2, gy - 4); c.quadraticCurveTo(W / 2 + s * (10 + j * 8), gy - 50 - j * 6 - Math.sin(t * 8) * 2, W / 2 + s * (22 + j * 14), gy - 2); c.stroke(); } }
    });
    label(c, 'VAUX-LE-VICOMTE', pop(t, S.dur - 1.0));
  },
  sfx: [[0, 'boom', { gain: 0.35, dur: 2.6 }], [0.4, 'clank', { n: 4, gap: 0.45 }], [s => s.dur - 1.0, 'chime', {}]] });

add({ id: 'arrive', take: 'A', min: 2.8,
  vo: [V('सत्रह अगस्त को, उसने राजा को दावत पर बुलाया।', '17 August ko usne raja ko *daawat* pe bulaaya.')],
  draw(c, t, S) {
    const kc = ease.out(seg(t, 0, 1.5)), cx = lerp(-260, 270, kc), roll = cx / 26 / 1.35;
    scene(c, t, 'dusk', { scr: { cy: 260 } }, () => {
      chateau(c, 640, FL, 1.35, { lit: 1 });
      ground(c, FL);
      carriage(c, cx, FL, 1.35, roll, Math.min(t, 1.5));
      if (t > 1.55) { const ks = ease.out(seg(t, 1.55, 2.1)); sil(c, fig(lerp(330, 380, ks), 290, LOUIS, t < 2.1 ? { ...walk(t * 9, 0.7), armF: [0.42, -0.3] } : { ...CANE, headTilt: -0.3 * ease.out(seg(t, 2.1, 2.5)) }, { t, alpha: pop(t, 1.55, 0.2) })); }
    });
    label(c, '17 AUGUST 1661', win(t, 0.2));
  },
  sfx: [...Array.from({ length: 8 }, (_, i) => [i * 0.18, 'knock', { f: i % 2 ? 520 : 430, gain: 0.2 }]), [1.55, 'step', {}], [1.7, 'cheer', { dur: 2, gain: 0.07 }]] });

add({ id: 'party', take: 'A', min: 4.8,
  vo: [V('मोलियर का नया नाटक, शाही दावत, और आसमान भर आतिशबाज़ी।', 'Molière ka naya natak, shaahi daawat... aur aasmaan bhar *aatishbaazi.*')],
  draw(c, t, S) {
    const c1 = lf(S, 0, 0.36), c2 = lf(S, 0, 0.62);
    if (t < c1) { // a new Molière play: a stage inside the stage
      screen(c, 'amber', t);
      c.save(); c.fillStyle = rad(c, W / 2, 280, 10, 260, [[0, 'rgba(255,240,200,0.5)'], [1, 'rgba(255,240,200,0)']]); c.fillRect(0, 0, W, H); c.restore();
      c.fillStyle = INK; c.fillRect(0, 0, W, 160); c.fillRect(0, 380, W, H); c.fillRect(0, 0, 290, H); c.fillRect(670, 0, W, H);
      for (const s of [-1, 1]) { c.beginPath(); c.moveTo(W / 2 + s * 190, 160); c.quadraticCurveTo(W / 2 + s * 150, 230, W / 2 + s * 190, 380); c.lineTo(W / 2 + s * 190, 160); c.fill(); }
      const b = Math.max(0, Math.sin((t - 0.2) * 3.2));
      [400, 480, 560].forEach((x, i) => sil(c, fig(x, 150, COURT[i], { ...STAND, lean: 0.55 * b, armF: [0.4 + 0.8 * b, 0.2] }, { y: 380, flip: i === 2 ? -1 : 1, t })));
      crowd(c, 40, 920, 548, t, { n: 11, cheer: 0.6, s: 1.6 });
      stageFrame(c, t);
    } else if (t < c2) { // the feast by Vatel
      screen(c, 'gold', t); hall(c, t);
      [0, 1, 2].forEach(i => { const x = ((t - c1) * 170 + i * 330) % 1100 - 120, P = fig(x, 290, COURT[i], { ...walk(t * 9 + i, 0.8), armF: [2.95, 0.05], armB: [-0.06, 0.15] }, { t }); sil(c, P); const [hx, hy] = handPos(P); c.fillStyle = GOLD; c.beginPath(); c.ellipse(hx, hy - 2, 24, 4, 0, 0, TAU); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(hx, hy - 4, 13, Math.PI, TAU); c.fill(); });
      c.save(); c.translate(W / 2, FL); c.scale(1.35, 1.35); feastTable(c, 0, 0, 560, t); c.restore();
      stageFrame(c, t);
    } else { // fireworks over the gardens; Fouquet beams beside the king
      screen(c, 'night', t, { cy: 180 });
      for (let i = 0; i < 6; i++) firework(c, 200 + ((i * 173) % 560), 110 + (i % 3) * 30, t, c2 - 0.3 + i * 0.4, [GOLDL, '#ffd27a', '#ff9b6a'][i % 3], 26, 75);
      chateau(c, W / 2, FL, 0.85, { lit: 1 }); ground(c, FL);
      sil(c, fig(360, 310, LOUIS, CANE, { t }), fig(560, 310, FOUQ, { armF: [2.5, 0.1], armB: [-0.4, 1.8] }, { flip: -1, t, eye: { col: GOLDL, k: 1 } }));
      stageFrame(c, t);
    }
    flashAt(c, t, c1); flashAt(c, t, c2);
  },
  sfx: [[s => s.lines[0].a, 'applause', { dur: 1.6, gain: 0.14 }], [sf(0, 0.36), 'coins', { n: 8 }], [sf(0, 0.62), 'boom', { gain: 0.3 }], [s => lerp(s.lines[0].a, s.lines[0].b, 0.62) + 0.45, 'boom', { gain: 0.25 }], [s => lerp(s.lines[0].a, s.lines[0].b, 0.62) + 0.85, 'boom', { gain: 0.25 }]] });

add({ id: 'amazed', take: 'A',
  vo: [V('हर कोई, बस फ़ूके की तारीफ़ कर रहा था।', 'Har koi bas *Fouquet* ki taareef kar raha tha.')],
  draw(c, t, S) {
    const b = Math.sin(Math.PI * seg(t, 0.2, 1.0));
    scene(c, t, 'gold', { z: 1 + 0.02 * t, cx: 560 }, () => {
      hall(c, t);
      c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 560, 300, 10, 230, [[0, 'rgba(255,230,170,0.35)'], [1, 'rgba(255,230,170,0)']]); c.fillRect(0, 0, W, H); c.restore();
      c.fillStyle = lin(c, 0, 0, 380, 0, [[0, 'rgba(8,5,10,0.6)'], [1, 'rgba(8,5,10,0)']]); c.fillRect(-80, -80, 460, H + 160);
      sil(c, fig(200, 320, LOUIS, CANE, { t }));
      sil(c, fig(560, 320, FOUQ, t < 1.0 ? { ...BOW, lean: 0.5 * b, armF: [0.3 + 1.2 * b, 0.2] } : OPEN, { flip: -1, t, eye: { col: GOLDL, k: 1 } }));
      crowd(c, 280, 940, 548, t, { n: 12, cheer: 1, s: 1.5, seed: 8 });
    });
  },
  sfx: [[0, 'applause', { dur: 2.8, gain: 0.22 }]] });

add({ id: 'except', take: 'A', min: 4.4, tail: 0.75,
  vo: [V('सिवाय एक आदमी के।', 'Siwaay *ek aadmi* ke.'),
       V('राजा सोच रहा था, मेरा नौकर, मुझसे ज़्यादा शानदार?', "Raja soch raha tha: 'Mera naukar... mujhse zyada *shaandaar?*'")],
  draw(c, t, S) {
    const red = la(S) + 0.45, kr = pop(t, red, 0.25), grip = t > la(S, 1) ? Math.sin(t * 40) * 0.015 : 0;
    moodMix(c, t, 'amber', 'crimson', seg(t, red, red + 0.8) * 0.85);
    c.save(); c.filter = 'blur(3px)'; c.globalAlpha = 0.7;
    crowd(c, 380, 940, 470, t, { n: 12, cheer: 1, s: 1.1 }); sil(c, fig(720, 240, FOUQ, OPEN, { flip: -1, t, rim: null }));
    c.restore();
    c.save(); cam(c, impactZ(t, red, 0.1), 320, 260);
    sil(c, fig(300, 640, LOUIS, { armF: [0.42 + grip, -0.3], armB: [-0.1, 0.2] }, { y: 780, t, eye: { col: RED, k: kr } }));
    c.restore();
    stageFrame(c, t);
    inkBlot(c, seg(t, S.dur - 0.6, S.dur), 320, 250);
  },
  sfx: [[s => s.lines[0].a + 0.45, 'impact', { gain: 0.7 }], [s => s.lines[0].a + 0.6, 'heartbeat', { n: 3, gap: 0.85, gain: 0.45 }], [s => s.lines[1].a, 'drone', { dur: 3, gain: 0.06 }], [s => s.dur - 0.6, 'whoosh', { f: 120, f2: 500, dur: 0.6, gain: 0.3 }]] });

add({ id: 'later', take: 'A', tr: 'cut', min: 2.3, lead: 0.2,
  vo: [V('उन्नीस दिन बाद।', '19 din baad.')],
  draw(c, t, S) {
    street(c, t); stageFrame(c, t);
    inkBlot(c, 1 - ease.inOut(seg(t, S.dur - 1.0, S.dur)), W / 2, H / 2);
    plaque(c, '19 DAYS LATER', W / 2, 270, 34, win(t, 0.12, S.dur - 0.75));
  },
  sfx: [[0.1, 'tick', { n: 5, gap: 0.42, gain: 0.3 }]] });

add({ id: 'arrest', take: 'A', tr: 'cut', min: 4.2,
  vo: [V('रात के अंधेरे में, मस्केटियर डार्टान्यन ने उसका रास्ता रोका।', "Raat ke andhere mein musketeer *d'Artagnan* ne uska raasta roka."),
       V('राजा के नाम पर, तुम गिरफ़्तार हो।', "'Raja ke naam par... tum *giraftaar* ho.'")],
  draw(c, t, S) {
    const a1 = la(S, 1), drop = a1 + 0.5, kf = ease.out(seg(t, 0, 1.2)), kd = ease.out(seg(t, 0.5, 1.5)), kg = ease.out(seg(t, a1 + 0.4, a1 + 1.3));
    const fx = lerp(110, 330, kf), dx = lerp(840, 570, kd);
    const fp = t < 1.2 ? { ...walk(t * 9, 0.85), armF: [0.9, -0.5] } : t < drop ? { armF: [0.9, -0.5], armB: [-0.06, 0.15] } : { lean: -0.12, armF: [0.15, 0.1], armB: [-0.1, 0.1], headTilt: -0.05 };
    const F = fig(fx, 310, { ...FOUQ, paper: t < drop }, fp, { t, eye: { col: '#ffffff', k: pop(t, drop, 0.2) * 0.9 } });
    const dp = t > 0.5 && t < 1.5 ? walk(t * 9, 0.9) : t > a1 - 0.1 ? { armF: [1.7, -0.1], armB: [-0.06, 0.15] } : STAND;
    scene(c, t, 'night', { frame: true }, () => {
      street(c, t);
      sil(c, F, fig(dx, 330, DART, dp, { flip: -1, t, eye: { col: RED, k: pop(t, a1 - 0.1, 0.25) } }));
      if (t > a1 + 0.4) { const w = t < a1 + 1.3 ? walk(t * 9, 0.8) : {}; sil(c, fig(lerp(-90, 170, kg), 300, GUARD, { ...w, armF: [0.3, -0.2] }, { t }), fig(lerp(1050, 790, kg), 300, GUARD, { ...w, armF: [0.3, -0.2] }, { flip: -1, t })); }
      if (t > drop) { const [hx, hy] = handPos(fig(fx, 310, FOUQ, { armF: [0.9, -0.5] })), u = t - drop, y = Math.min(FL - 3, hy + u * u * 700), rot = Math.min(u * 6, 1.4); c.save(); c.translate(hx + u * 30, y); c.rotate(rot); c.fillStyle = PARCH; c.fillRect(-9, -12, 18, 24); c.restore(); }
    });
  },
  sfx: [[0, 'steps', { n: 4, gap: 0.3, gain: 0.25 }], [0.5, 'steps', { n: 4, gap: 0.28, gain: 0.3 }], [s => s.lines[1].a - 0.15, 'metal', { gain: 0.2 }], [s => s.lines[1].a + 0.4, 'steps', { n: 6, gap: 0.15, gain: 0.3 }], [s => s.lines[1].a + 0.5, 'paper', { n: 6 }]] });

add({ id: 'prison', take: 'A', tr: 'shape', trAt: [W / 2, 280], trCol: CRIMSON, trd: 0.6, min: 3.4,
  vo: [V('फ़ूके ने अपनी बाकी पूरी ज़िंदगी, जेल में काटी।', 'Fouquet ne apni baaki poori zindagi *jail* mein kaati.')],
  draw(c, t, S) {
    const third = S.dur / 3, idx = Math.min(2, Math.floor(t / third)), dip = Math.min(1, Math.abs(t - Math.round(t / third) * third) / 0.15);
    cell(c, t, { glow: 1 - 0.55 * seg(t, S.dur * 0.7, S.dur) });
    c.save(); c.font = `700 56px ${SF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = `rgba(255,195,175,${(0.32 + 0.08 * noise1(t * 9)) * (idx === 0 && t < third * 0.5 ? 1 : dip)})`; c.fillText(['1661', '1670', '1680'][idx], 770, 300); c.restore();
    bench(c, W / 2 + 40); sil(c, fig(W / 2 + 30, 300, FOUQ, { ...FLOOR, lean: lerp(0.4, 0.55, seg(t, 0, S.dur)), headTilt: lerp(0.5, 0.65, seg(t, 0, S.dur)) }, { flip: -1, t }));
    stageFrame(c, t);
  },
  sfx: [[0.3, 'bell', { f: 196, gain: 0.7 }], [s => s.dur / 3 + 0.05, 'bell', { f: 196, gain: 0.55 }], [s => s.dur * 2 / 3 + 0.05, 'bell', { f: 196, gain: 0.45 }]] });

add({ id: 'versailles', take: 'A', min: 3.6, tail: 0.6,
  vo: [V('और राजा ने, फ़ूके के ही कारीगरों से, उससे भी बड़ा महल बनवाया, वर्साय।', 'Aur raja ne Fouquet ke hi kaarigaron se usse bhi bada mahal banwaya... *Versailles.*')],
  draw(c, t, S) {
    const kf = ease.inOut(seg(t, 0.3, 1.4)), kv = ease.out(seg(t, 0.9, S.dur * 0.75)), ku = ease.out(seg(t, S.dur * 0.55, S.dur * 0.75));
    scene(c, t, 'gold', { z: lerp(1.08, 1, ease.out(seg(t, 0, S.dur))), scr: { cy: 260 } }, () => {
      c.save(); c.globalAlpha = 1 - kf; chateau(c, 320, FL + 40 * kf, 0.8, { lit: 1 - kf }); c.restore();
      versailles(c, W / 2 - 40, FL + 150 * (1 - kv), 0.95, { lit: kv });
      ground(c, FL);
      sil(c, fig(770, 330, { ...LOUIS, cane: false }, { armF: [lerp(0.3, 2.6, ku), 0.15], armB: [lerp(-0.1, 2.3, ku), 0.2], headTilt: -0.15 * ku }, { flip: -1, t, eye: { col: GOLDL, k: ku } }));
    });
    label(c, 'VERSAILLES', pop(t, S.dur * 0.72));
  },
  sfx: [[0.3, 'whoosh', { gain: 0.2 }], [0.9, 'riser', { dur: 1.8, gain: 0.15 }], [s => s.dur * 0.72, 'chime', {}], [s => s.dur * 0.72, 'boom', { gain: 0.3 }]] });

// ---------------------------------------------------------------- 4 TODAY (take B)
add({ id: 'today', take: 'B', tr: 'slide', min: 2.2,
  vo: [V('अब यही बात, आज के ज़माने में।', 'Ab yahi baat... *aaj* ke zamaane mein.')],
  draw(c, t, S) {
    office(c, t, { board: false });
    piece(c, 'knight', lerp(W + 160, -160, ease.inOut(seg(t, 0, 0.9))), 480, 2.6, GOLD, 0.8);
    plaque(c, '*TODAY*', W / 2, 250, 54, pop(t, 0.45, 0.4));
  },
  sfx: [[0, 'whoosh', { gain: 0.35 }], [0.5, 'knock', { f: 900, gain: 0.5 }], [0.6, 'hum', { dur: 1.6, gain: 0.03 }]] });

const meetingFigs = (c, t, o = {}) => {
  if (o.aar !== null) sil(c, fig(505, 250, AAR, o.aar || SEAT, { flip: -1, t, rim: COLD, eye: o.aarEye })); sil(c, fig(665, 250, CEO, { ...SEAT, headTilt: o.nod || 0 }, { flip: -1, t, rim: COLD }));
};
add({ id: 'meeting', take: 'B', min: 3.4,
  vo: [V('आरव के मैनेजर, मेहता सर, सीईओ को प्रेज़ेंटेशन दे रहे थे, और एक नंबर ग़लत बोल गए।', 'Aarav ke manager, Mehta sir, CEO ko presentation de rahe the... aur ek number *galat* bol gaye.')],
  draw(c, t, S) {
    const sc = t > lf(S, 0, 0.72);
    c.save(); cam(c, 1 + 0.015 * t, W / 2, 300);
    office(c, t, { label: 'GROWTH 12%' });
    sil(c, fig(310, 285, MEHTA, sc ? SCRATCH : PRESENT, { t, rim: COLD }));
    meetingFigs(c, t); table(c);
    c.restore();
    mtag(c, 'MEHTA SIR', 312, 168, win(t, 0.3, lf(S, 0, 0.7))); mtag(c, 'AARAV', 505, 200, win(t, 0.5, lf(S, 0, 0.7))); mtag(c, 'CEO', 665, 200, win(t, 0.7, lf(S, 0, 0.7)));
    if (sc) { c.save(); c.globalAlpha = pop(t, lf(S, 0, 0.72), 0.2); c.font = `900 30px ${TF}`; c.fillStyle = '#ff6b5e'; c.textAlign = 'center'; c.fillText('?', 350 + Math.sin(t * 9) * 2, 160); c.restore(); }
  },
  sfx: [[0.1, 'hum', { dur: 4, gain: 0.025 }], [sf(0, 0.72), 'pop', { f: 240, gain: 0.2 }]] });

add({ id: 'aarav', take: 'B', min: 3.4,
  vo: [V('आरव तुरंत खड़ा हुआ, सर, ग्रोथ बारह नहीं, अठारह परसेंट है, और प्लान मैंने ठीक कर दिया है।', "Aarav turant khada hua: 'Sir, growth 12 nahi, *18%* hai. Aur plan maine *fix* kar diya hai.'")],
  draw(c, t, S) {
    const up = t > la(S) + 0.1, fixed = t > lf(S, 0, 0.5), nod = t > lf(S, 0, 0.62) ? 0.14 * Math.max(0, Math.sin((t - lf(S, 0, 0.62)) * 7)) : 0;
    c.save(); cam(c, 1 + 0.06 * ease.inOut(seg(t, 0, S.dur)), 470, 300);
    office(c, t, fixed ? { label: 'GROWTH 18%', bars: [0.3, 0.45, 0.55, 0.75, 0.95], bcol: '#9fe8dc' } : { label: 'GROWTH 12%' });
    sil(c, fig(310, 285, MEHTA, up ? { ...STAND, headTilt: -0.05 } : PRESENT, { t, rim: COLD }));
    meetingFigs(c, t, { aar: up ? null : SEAT, nod });
    if (up) { sil(c, fig(505, 270, AAR, POINT, { flip: -1, t, rim: COLD })); }
    table(c);
    c.restore();
    flashAt(c, t, lf(S, 0, 0.5), 0.2, 0.25);
  },
  sfx: [[s => s.lines[0].a + 0.1, 'swish', {}], [sf(0, 0.5), 'pop', { f: 360, gain: 0.25 }], [sf(0, 0.5), 'chime', { gain: 0.45 }]] });

add({ id: 'mehtaRed', take: 'B', min: 2.4,
  vo: [V('सीईओ खुश हो गए, पर मेहता सर, एकदम चुप।', 'CEO khush ho gaye... par Mehta sir ekdum *chup.*')],
  draw(c, t, S) {
    const red = lf(S, 0, 0.45);
    moodMix(c, t, 'steel', 'crimson', 0.45 * seg(t, red, red + 0.6));
    c.save(); c.filter = 'blur(3px)'; c.globalAlpha = 0.6; screenBoard(c, 600, 150, 230, 150, t, { label: 'GROWTH 18%', col: '#9fe8dc' }); sil(c, fig(720, 270, AAR, POINT, { flip: -1, t, rim: null })); c.restore();
    c.save(); cam(c, impactZ(t, red, 0.1), 380, 260);
    sil(c, fig(360, 620, MEHTA, STAND, { y: 790, t, rim: COLD, eye: { col: RED, k: pop(t, red, 0.25) } }));
    c.restore();
  },
  sfx: [[sf(0, 0.45), 'impact', { gain: 0.6 }], [s => lerp(s.lines[0].a, s.lines[0].b, 0.45) + 0.15, 'heartbeat', { n: 2, gap: 0.7, gain: 0.45 }]] });

add({ id: 'later3', take: 'B', min: 3.2,
  vo: [V('तीन महीने बाद, ना कोई नया प्रोजेक्ट, ना किसी मीटिंग में बुलावा।', 'Teen mahine baad: na koi naya project, na kisi meeting mein *bulaawa.*')],
  draw(c, t, S) {
    const mi = Math.min(2, Math.floor(t / (S.dur / 3)));
    c.save(); cam(c, 1 + 0.03 * t / S.dur, 480, 300);
    office(c, t, { board: false });
    // the calendar: empty, months flipping
    c.fillStyle = INK; c.fillRect(680, 120, 210, 180); c.fillStyle = '#dfe7ee'; c.fillRect(686, 152, 198, 142); c.fillStyle = '#3b4b5e'; c.fillRect(686, 126, 198, 26);
    c.font = `800 16px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#eef4f8'; c.fillText(['JULY', 'AUGUST', 'SEPTEMBER'][mi], 785, 139);
    c.strokeStyle = 'rgba(20,30,45,0.35)'; c.lineWidth = 1; for (let i = 0; i <= 7; i++) { c.beginPath(); c.moveTo(686 + i * 28.3, 152); c.lineTo(686 + i * 28.3, 294); c.stroke(); } for (let j = 0; j <= 5; j++) { c.beginPath(); c.moveTo(686, 152 + j * 28.4); c.lineTo(884, 152 + j * 28.4); c.stroke(); }
    sil(c, fig(390, 250, AAR, { ...SEAT, lean: 0.1, headTilt: 0.2 }, { t, rim: COLD }));
    desk(c, 330, 640); laptop(c, 545, 398, 0.9);
    c.restore();
    chip(c, '*3 MONTHS* LATER', win(t, 0.15));
  },
  sfx: [[0.2, 'tick', { n: 6, gap: 0.5, gain: 0.25 }], [s => s.dur / 3, 'paper', { n: 5 }], [s => s.dur * 2 / 3, 'paper', { n: 5 }]] });

add({ id: 'lost', take: 'B', min: 2.6,
  vo: [V('आरव सही था, फिर भी हार गया।', 'Aarav *sahi* tha... phir bhi *haar* gaya.')],
  draw(c, t, S) {
    office(c, t, { board: false });
    [[600, MEHTA, 290], [690, MATE[0], 270], [780, MATE[1], 265], [865, MATE[2], 270]].forEach(([x, cos, h], i) => { const lb2 = Math.abs(Math.sin(t * 7 + i)); sil(c, fig(x, h, cos, { lean: -0.1 * lb2, headTilt: -0.15 * lb2, armF: [0.5 + 0.4 * lb2, -0.6], armB: [-0.06, 0.15] }, { flip: i ? -1 : 1, t, rim: 'rgba(190,220,255,0.3)' })); });
    c.fillStyle = 'rgba(200,230,255,0.12)'; c.fillRect(470, 100, 480, FL - 100); c.strokeStyle = 'rgba(220,240,255,0.35)'; c.lineWidth = 3; c.strokeRect(470, 100, 480, FL - 100);
    c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 14; for (const x of [560, 760]) { c.beginPath(); c.moveTo(x, 110); c.lineTo(x - 90, FL - 10); c.stroke(); }
    sil(c, fig(230, 250, AAR, { ...SEAT, lean: 0.25, headTilt: 0.38, armF: [1.1, -0.9] }, { t, rim: COLD }));
    desk(c, 170, 420); laptop(c, 360, 398, 0.85);
  },
  sfx: [[0.2, 'cheer', { dur: 2.2, gain: 0.035 }]] });

add({ id: 'rewind', take: 'B', min: 3.0, tr: 'cut',
  vo: [V('अब वही मीटिंग, दूसरे तरीके से। आरव ने चुपके से, एक पर्ची आगे बढ़ाई।', 'Ab wahi meeting, doosre tareeke se. Aarav ne chupke se ek *parchi* aage badhaayi.')],
  draw(c, t, S) {
    const rw = 1 - seg(t, 0, 0.7), n0 = lf(S, 0, 0.62), kn = ease.inOut(seg(t, n0, n0 + 0.9));
    c.save(); if (rw > 0) c.translate(noise1(t * 30) * 10 * rw, 0);
    office(c, t, { label: 'GROWTH 12%' });
    const M = fig(310, 285, MEHTA, t > n0 + 0.6 ? { armF: [1.2, -0.2], armB: [-1.5, 0.05] } : PRESENT, { t, rim: COLD });
    sil(c, M); meetingFigs(c, t, { aar: t > n0 - 0.2 ? { ...SEAT, armF: [1.5, 0], lean: -0.05 } : SEAT }); table(c);
    if (t > n0) { const A = fig(505, 250, AAR, { ...SEAT, armF: [1.5, 0] }, { flip: -1 }), [ax, ay] = handPos(A), [mx, my] = handPos(fig(310, 285, MEHTA, { armF: [1.2, -0.2] })), x = lerp(ax, mx, kn), y = lerp(ay, my, kn) - Math.sin(Math.PI * kn) * 14;
      c.save(); c.translate(x, y); c.rotate(-0.1 + 0.2 * kn); c.fillStyle = '#fff8e0'; c.fillRect(-22, -14, 44, 28); c.font = `900 13px ${TF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#c0392b'; c.fillText('18%?', 0, 1); c.restore(); }
    c.restore();
    if (rw > 0) { c.save(); c.globalAlpha = rw; c.fillStyle = 'rgba(255,255,255,0.08)'; for (let y = 0; y < H; y += 4) c.fillRect(0, y, W, 1); for (let i = 0; i < 5; i++) { const y = (i * 131 + t * 900) % H; c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(0, y, W, 6); } c.font = `900 40px ${TF}`; c.fillStyle = '#ffffff'; c.textAlign = 'right'; c.fillText('◀◀', W - 40, 120); c.restore(); }
    chip(c, 'THE *OTHER* WAY', win(t, 0.25, n0));
  },
  sfx: [[0, 'smear', { dur: 0.6, gain: 0.3 }], [0, 'glitch', {}], [sf(0, 0.62), 'paper', { n: 4 }]] });

add({ id: 'credit', take: 'B', min: 3.0,
  vo: [V('मेहता सर ने नंबर सुधारा, और बोले, ये प्लान आरव ने मेरे साथ बनाया है।', "Mehta sir ne number sudhaara aur bole: 'Yeh plan *Aarav* ne mere saath banaya hai.'")],
  draw(c, t, S) {
    const g = lf(S, 0, 0.55), nod = t > g ? 0.14 * Math.max(0, Math.sin((t - g) * 7)) : 0;
    c.save(); cam(c, 1 + 0.03 * t / S.dur, W / 2, 300);
    office(c, t, { label: 'GROWTH 18%', bars: [0.3, 0.45, 0.55, 0.75, 0.95], bcol: '#9fe8dc' });
    sil(c, fig(310, 285, MEHTA, t > g ? { armF: [1.45, -0.1], armB: [-1.5, 0.05] } : PRESENT, { t, rim: COLD }));
    meetingFigs(c, t, { nod, aarEye: { col: TEALL, k: pop(t, g, 0.3) * 0.8 } }); table(c);
    c.restore();
    if (t > g) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 505, 260, 5, 120, [[0, rgba(TEALL, 0.22 * pop(t, g, 0.4))], [1, rgba(TEALL, 0)]]); c.fillRect(0, 0, W, H); c.restore(); }
  },
  sfx: [[sf(0, 0.1), 'pop', { f: 360, gain: 0.2 }], [sf(0, 0.55), 'chime', { notes: [72, 76, 79, 84], gain: 0.5 }]] });

add({ id: 'lead', take: 'B', min: 3.0, tail: 0.6,
  vo: [V('बॉस भी चमके, और अगला प्रोजेक्ट, आरव को मिला।', 'Boss bhi chamke... aur agla project *Aarav* ko mila.')],
  draw(c, t, S) {
    const c1 = lf(S, 0, 0.42);
    if (t < c1) {
      office(c, t, { label: 'GROWTH 18%', bars: [0.3, 0.45, 0.55, 0.75, 0.95], bcol: '#9fe8dc' });
      sil(c, fig(470, 275, AAR, STAND, { flip: -1, t, rim: COLD }), fig(380, 290, MEHTA, { armF: [1.45 + 0.08 * Math.sin(t * 14), 0.25], armB: [-0.06, 0.15] }, { t, rim: COLD, eye: { col: GOLDL, k: 0.8 } }));
    } else {
      office(c, t, { label: 'PROJECT LEAD: AARAV', size: 15, bars: [0.4, 0.55, 0.7, 0.85, 1], bcol: '#9fe8dc' });
      sil(c, fig(340, 280, AAR, POINT, { flip: -1, t, rim: COLD, eye: { col: TEALL, k: 0.8 } }));
      sil(c, fig(505, 250, MATE[0], { ...SEAT, headTilt: -0.05 }, { flip: -1, t, rim: COLD }), fig(665, 250, MATE[1], SEAT, { flip: -1, t, rim: COLD }));
      table(c);
      sil(c, fig(830, 290, MEHTA, { ...STAND, headTilt: 0.12 * Math.max(0, Math.sin((t - c1) * 6)) }, { flip: -1, t, rim: COLD }));
    }
    flashAt(c, t, c1, 0.16, 0.3);
  },
  sfx: [[0.25, 'tap', { gain: 0.3 }], [0.55, 'tap', { gain: 0.3 }], [sf(0, 0.42), 'whoosh', { gain: 0.25 }], [s => lerp(s.lines[0].a, s.lines[0].b, 0.42) + 0.15, 'chime', { gain: 0.5 }]] });

// ---------------------------------------------------------------- 5 WHY IT WORKS (take C)
add({ id: 'why1', take: 'C', tr: 'brush', min: 3.4,
  vo: [V('ऐसा क्यों? क्योंकि ऊपर बैठे लोगों को, ख़ुद को बड़ा महसूस करना होता है।', 'Aisa kyun? Kyunki upar baithe logon ko khud ko *bada* mehsoos karna hota hai.')],
  draw(c, t, S) {
    const k = ease.inOut(seg(t, lf(S, 0, 0.3), lb(S)));
    scene(c, t, 'gold', {}, () => {
      c.fillStyle = 'rgba(8,5,10,0.35)'; c.fillRect(-80, -80, W + 160, H + 160);
      chessboard(c, W / 2, 385, 560, t, [{ type: 'king', file: 3, rank: 3, col: 'gold', s: lerp(1, 1.7, k), glow: 0.3 + 0.5 * k }, { type: 'pawn', file: 4.6, rank: 4.6, col: 'ink', s: lerp(1.1, 0.5, k) }]);
    });
    hdr(c, 'WHY IT WORKS', 96, pop(t, 0.15));
  },
  sfx: [[0.2, 'gong', { gain: 0.35 }], [sf(0, 0.3), 'riser', { dur: 1.8, gain: 0.12 }]] });

add({ id: 'why2', take: 'C', min: 3.0,
  vo: [V('उनसे ज़्यादा चमकोगे, तो उनमें शुक्रिया नहीं, डर पैदा होगा।', 'Unse zyada chamkoge... toh unmein shukriya nahi, *darr* paida hoga.')],
  draw(c, t, S) {
    const k = ease.inOut(seg(t, lf(S, 0, 0.35), lf(S, 0, 0.85)));
    moodMix(c, t, 'gold', 'crimson', k, { flicker: 0.04 + 0.08 * k });
    c.save(); cam(c, 1 + 0.03 * t / S.dur, W / 2, 330);
    chateau(c, W / 2, FL, 1.1, { win: mix(GOLDL, '#ff4a3a', k) });
    ground(c, FL);
    if (k > 0) { const r = rng(4); c.fillStyle = `rgba(255,140,80,${0.8 * k})`; for (let i = 0; i < 26; i++) { const x = 220 + r() * 520, sp = 30 + r() * 50, y = FL - ((t * sp + r() * 300) % 330); c.fillRect(x + Math.sin(t * 3 + i) * 6, y, 2.5, 2.5); } }
    c.restore();
    stageFrame(c, t);
  },
  sfx: [[sf(0, 0.35), 'drone', { dur: 3, gain: 0.06 }], [sf(0, 0.8), 'crack', { gain: 0.3 }]] });

add({ id: 'why3', take: 'C', min: 4.4,
  vo: [V('गैलीलियो ने बृहस्पति के चार चाँद खोजे, और उनका नाम, अपने मालिक मेडिची परिवार के नाम पर रखा।', 'Galileo ne Jupiter ke chaar chaand khoje... aur unka naam apne patron *Medici* family ke naam par rakha.'),
       V('बदले में, उसे मिला दरबार में ऊँचा पद।', 'Badle mein use mila darbaar mein *ooncha pad.*')],
  draw(c, t, S) {
    const s0 = lf(S, 0, 0.15), s1 = lf(S, 0, 0.45), bowAt = la(S, 1) + 0.2, kb = ease.inOut(seg(t, bowAt, bowAt + 0.6)), kc = ease.out(seg(t, la(S, 1) - 0.4, la(S, 1) + 0.4));
    scene(c, t, 'night', { scr: { cy: 180 } }, () => {
      const r = rng(31); c.fillStyle = 'rgba(255,250,235,0.7)'; for (let i = 0; i < 60; i++) { const x = r() * W, y = 60 + r() * 300, s = r() < 0.2 ? 2 : 1; c.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + i)); c.fillRect(x, y, s, s); } c.globalAlpha = 1;
      const jx = 600, jy = 175; c.save(); c.shadowColor = GOLDL; c.shadowBlur = 18; c.fillStyle = GOLD; c.beginPath(); c.arc(jx, jy, 13, 0, TAU); c.fill();
      [-58, -30, 30, 58].forEach((dx, i) => { const k = pop(t, lerp(s0, s1, i / 3), 0.25); if (k > 0) { c.globalAlpha = k; c.fillStyle = GOLDL; c.beginPath(); c.arc(jx + dx, jy + (i % 2 ? 2 : -2), 3.4 * ease.back(k), 0, TAU); c.fill(); } });
      c.restore();
      ground(c, FL);
      const gp = { armF: [lerp(2.15, 0.5, kb), lerp(-0.25, 0.2, kb)], armB: [lerp(1.6, -0.1, kb), lerp(0.4, 0.15, kb)], headTilt: lerp(-0.3, 0.2, kb), lean: lerp(-0.08, 0.45, kb) };
      sil(c, fig(300, 330, GALI, gp, { t }));
      if (kc > 0) sil(c, fig(lerp(1000, 790, kc), 330, COSIMO, kc < 1 ? walk(t * 9, 0.8) : STAND, { flip: -1, t, eye: { col: GOLDL, k: pop(t, bowAt + 0.5, 0.3) } }));
    });
    plaque(c, 'THE MEDICEAN STARS', 600, 222, 15, win(t, s1 + 0.3), { box: false, hot: GOLDL });
  },
  sfx: [[sf(0, 0.15), 'sparkle', {}], [sf(0, 0.3), 'sparkle', {}], [sf(0, 0.45), 'sparkle', {}], [s => s.lines[1].a + 0.2, 'chime', { notes: [76, 79, 84], gain: 0.5 }]] });

// ---------------------------------------------------------------- 6 REVERSAL
add({ id: 'rev1', take: 'C', tr: 'fade', min: 3.6,
  vo: [V('पर अगर तुम्हारा मालिक, ख़ुद ही गिर रहा हो, तो उससे आगे निकलने से मत डरो।', 'Par agar tumhara master khud hi gir raha ho... toh usse aage nikalne se *mat daro.*')],
  draw(c, t, S) {
    const cr = ease.in ? ease.in(seg(t, 0.6, S.dur * 0.85)) : seg(t, 0.6, S.dur * 0.85);
    scene(c, t, 'teal', {}, () => {
      c.save(); c.translate(W / 2, FL + 26 * cr); c.rotate(-0.12 * cr); throne(c, 0, 0, 0.8, t, { sunA: 0.9 - 0.65 * cr, crumble: cr }); c.restore();
      const r = rng(12); c.fillStyle = INK; for (let i = 0; i < 18; i++) { const st = 0.6 + r() * S.dur * 0.7, u = t - st; if (u > 0 && u < 1.2) { const x = W / 2 - 60 + r() * 120, y = 280 + r() * 100 + u * u * 300; if (y < FL) c.fillRect(x, y, 4 + r() * 5, 4 + r() * 5); } }
      ground(c, FL, { col: '#0c2226' });
    });
    c.fillStyle = 'rgba(6,20,22,0.35)'; c.fillRect(0, 70, W, 60); hdr(c, 'REVERSAL', 98, pop(t, 0.15), '#eafffb');
  },
  sfx: [[0.6, 'crack', { gain: 0.4 }], [s => s.dur * 0.45, 'thud', { gain: 0.4 }], [s => s.dur * 0.7, 'shatter', { gain: 0.25 }]] });

add({ id: 'rev2', take: 'C', min: 3.2,
  vo: [V('और जो तुम्हें बार-बार छोटा महसूस कराए, उसे पहचानो।', 'Aur jo tumhe baar-baar *chhota* mehsoos karaaye... use *pehchaano.*')],
  draw(c, t, S) {
    const k = ease.inOut(seg(t, 0.3, lf(S, 0, 0.75))), see = lf(S, 0, 0.78);
    screen(c, 'steel', t); c.save(); c.globalAlpha = 0.35; screen(c, 'teal', t); c.restore();
    c.fillStyle = '#2b4a52'; c.fillRect(0, FL, W, H - FL);
    const shadow = (P, sc, dx) => silhouette(c, { ...P, x: P.x + dx, h: P.h * sc, y: FL - 6, rim: null, eye: null, fill: '#132a30' });
    const big = fig(720, 430, MEHTA, STAND, { flip: -1, t, rim: COLD }), me = fig(540, 260, AAR, STAND, { flip: -1, t, rim: COLD, eye: { col: TEALL, k: pop(t, see, 0.3) } });
    shadow(big, lerp(1.0, 1.3, k), -190); shadow(me, lerp(1.55, 0.55, k), -150);
    sil(c, big, me);
    if (t > see) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 548, 230, 4, 90, [[0, rgba(TEALL, 0.25 * pop(t, see, 0.4))], [1, rgba(TEALL, 0)]]); c.fillRect(0, 0, W, H); c.restore(); }
  },
  sfx: [[0.3, 'drone', { dur: 2.4, gain: 0.05 }], [sf(0, 0.78), 'chime', { notes: [72, 79], gain: 0.5 }]] });

// ---------------------------------------------------------------- 7 PLAQUE + MORAL
add({ id: 'plaque', take: 'C', min: 3.0, tr: 'fade',
  draw(c, t, S) {
    scene(c, t, 'gold', { z: 1 + 0.015 * t }, () => { c.fillStyle = 'rgba(8,5,10,0.5)'; c.fillRect(-80, -80, W + 160, H + 160); motes(c, t, [0, 60, W, 420], 50); goldPlaque(c, 'I', 'NEVER OUTSHINE THE MASTER', W / 2, 290, pop(t, 0.2, 0.6), t); });
  },
  sfx: [[0.2, 'gong', { gain: 1 }], [0.2, 'boom', { gain: 0.3 }]] });

add({ id: 'moral', take: 'C', min: 7.0, lead: 0.9, tail: 2.2, tr: 'fade', trd: 0.8,
  vo: [V('चमको ज़रूर, पर उसकी क़ीमत पर नहीं, जो तुम्हारी सीढ़ी थामे खड़ा है।', 'Chamko zaroor... par uski keemat par nahi, jo tumhari *seedhi* thaame khada hai.')],
  draw(c, t, S) {
    moralCard(c, t, S.dur, ['SHINE, BUT NEVER AT THE EXPENSE OF', 'THE ONE *HOLDING THE LADDER.*'], { mood: 'dusk', size: 32, art: (c, t) => {
      const lx = W / 2 + 40, ly = 512, climb = 4 * Math.sin(t * 1.4);
      c.fillStyle = 'rgba(8,5,10,0.6)'; c.beginPath(); c.ellipse(W / 2, ly + 2, 190, 6, 0, 0, TAU); c.fill();
      ladder(c, lx, ly, 150);
      sil(c, fig(lx + 2, 120, AAR, { legF: [0.9, -1.4], legB: [0.15, -0.3], armF: [2.75, 0.15], armB: [2.9, 0.1] }, { y: ly - 70 - climb, t, eye: { col: GOLDL, k: 0.8 } }));
      sil(c, fig(W / 2 - 34, 150, MEHTA, { armF: [1.3, -0.2], armB: [1.1, -0.1], headTilt: -0.2 }, { y: ly, t }));
    } });
  },
  sfx: [[0.7, 'piano', { notes: [62, 67], gap: 0.3, gain: 0.6 }], [1.6, 'piano', { notes: [74, 79, 86], gap: 0.18, gain: 0.7 }]] });

// ================================================================= the reel
export default {
  ...SERIES,
  slug: '48laws-01-never-outshine-the-master',
  shots,
  // Hindi narration: kabir (the approved calm storyteller), each chapter (take A/B/C) read in ONE natural take, cut by DTW
  voices: { nar: { speaker: 'kabir_hi_conversational', model: 'bulbul:v4-flash', pace: 0.95, temperature: 0.5 } },
  oneTake: { pace: 0.95, tighten: 0.4, align: 'dtw' },
  // Hinglish subtitles (each line's `sub`), low and clean so the silhouettes stay readable
  subY: 486, subStyle: { size: 25, max: 720, rows: 2, font: '"Segoe UI", Arial, sans-serif', weight: 800, active: '#ffd84a', hot: GOLDL, olw: 6 },
  cover: 11.2,
  // the corner counter + the walking pixel teddy, on every frame
  overlay: (c, T, shot) => { if (shot.id !== 'moral') counter(c, 1); teddy(c, T, { x: 40, y: 530, s: 1.5 }); },
  music: tl => {
    const at = id => tl.at(id).start, ex = at('except');
    return baroqueMusic({ level: 0.1, duck: 0.55, dyn: [[0, 0.55, 0.1], [at('louis'), 1, 0.5], [ex + 0.9, 0.0001, 0.05], [at('arrest'), 0.8, 0.6], [at('today'), 0.7, 0.4], [at('mehtaRed'), 0.15, 0.1], [at('later3'), 0.55, 0.6], [at('rewind'), 0.2, 0.05], [at('credit'), 1, 0.5], [at('why1'), 0.85, 0.5], [at('moral'), 0.95, 0.6]] });
  },
  ambience: tl => {
    const at = id => tl.at(id).start;
    return [{ type: 'drip', from: at('hook2'), to: at('title'), gain: 0.4 }, { type: 'crowd', from: at('arrive'), to: at('except'), gain: 0.3 }, { type: 'night', from: at('later'), to: at('prison'), gain: 0.5 },
      { type: 'drip', from: at('prison'), to: at('versailles'), gain: 0.4 }, { type: 'room', from: at('today'), to: at('why1'), gain: 0.4 }, { type: 'fire', from: at('why2'), to: at('why3'), gain: 0.45 }];
  },
};
