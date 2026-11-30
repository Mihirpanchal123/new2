// Shared pieces for the chalk horror reels (stories/smetro.mjs was the first; svoicemsg / sabove / sbus use this).
// Everything is drawn in engine.mjs's 540x960 space, in chalk.mjs's look. G = the floor line.
import { W, H, clamp, lerp, seg, ease, E } from './engine.mjs';
import { CH, board, stroke, circlePts, rectPts, fill, stick, text, label, question, sweat, step } from './chalk.mjs';

export const G = 610, R = CH.red, GHOST = '#9fb4c9', TAU = Math.PI * 2;
// voice effects for the soundtrack (audio.mjs): a phone speaker, a voice through a closed door, "your own voice, but wrong"
export const FX = {
  PHONE: { bandpass: [380, 3400], gain: 1.1 },
  PA: { bandpass: [420, 3600], wet: 0.55, gain: 1.05 },
  MUFFLED: { lowpass: 950, wet: 0.55, gain: 1.3 },
  DARK: { lowpass: 1500, rate: 0.9, wet: 0.65, gain: 1.25 },
  ECHO: { wet: 0.6, gain: 1.15 },
};

// the time of a word in a line (falls back to fb seconds after the line starts)
export function wordAt(L, word, fb = 0) { if (!L || L.a > 1e8) return fb; const i = (L.words || []).findIndex(o => o.w.replace(/[^ऀ-ॿ\w:+]/g, '').includes(word)); return i >= 0 ? L.a + L.words[i].t : L.a + fb; }

export const box = (c, x, y, w, h, t, o = {}) => stroke(c, rectPts(x, y, w, h), t, { w: o.w || 2.8, p: o.p ?? 1, col: o.col, seed: o.seed ?? Math.round(x * 7 + y), alpha: o.alpha });
export const line = (c, a, b, t, o = {}) => stroke(c, [a, b], t, { w: o.w || 2.6, p: o.p ?? 1, col: o.col, seed: o.seed ?? Math.round(a[0] + b[1]), alpha: o.alpha });
export const ground = (c, t, p = 1) => line(c, [30, G], [510, G], t, { p, seed: 1 });
export const shade = (c, x, y, w, h, a = 1, col = '#040507') => { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.fillStyle = col; c.fillRect(x, y, w, h); c.restore(); };
export const blackout = (c, a = 1) => shade(c, 0, 0, W, H, a, '#000');
export function glow(c, x, y, r, rgb, a) { if (a <= 0) return; const g = c.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
export function clock(c, x, y, s, lbl, t, col = CH.chalk, a = 1) { if (a <= 0) return; box(c, x - s * 1.7, y - s * 0.75, s * 3.4, s * 1.5, t, { seed: 81, col, alpha: a }); text(c, lbl, x, y + 2, s, { col, alpha: a }); }
export function heart(c, x, y, s, t, k) { if (k <= 0) return; const b = 1 + 0.18 * Math.max(0, Math.sin(t * 14)) * (Math.sin(t * 7) > 0 ? 1 : 0.4); const pts = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * TAU, hx = 16 * Math.sin(a) ** 3, hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); pts.push([x + hx * s * b / 16, y + hy * s * b / 16]); } fill(c, pts, R, 0.85 * k); stroke(c, pts, t, { col: R, w: 2, seed: 111, alpha: k }); }
// red eyes + a wide red grin over a stick figure's face (f = what stick() returned)
export function grin(c, f, t, look = 0, k = 1) {
  if (!f || k <= 0) return; const [hx, hy] = f.head, r = f.R, lx = look * r * 0.25;
  c.save(); c.globalAlpha *= clamp(k);
  for (const s of [-1, 1]) { c.beginPath(); c.arc(hx + s * r * 0.36 + lx, hy - r * 0.08, Math.max(1.8, r * 0.14), 0, TAU); c.fillStyle = R; c.fill(); }
  stroke(c, [[hx - r * 0.45 + lx, hy + r * 0.28], [hx - r * 0.22 + lx, hy + r * 0.55], [hx + lx, hy + r * 0.62], [hx + r * 0.22 + lx, hy + r * 0.55], [hx + r * 0.45 + lx, hy + r * 0.28]], t, { w: Math.max(2, r * 0.16), col: R, seed: 249, wob: 0.4 });
  c.restore();
}
// only red eyes (something watching from the dark)
export function eyes(c, x, y, s, t, k = 1) { if (k <= 0) return; glow(c, x, y, s * 6, '232,87,79', 0.12 * k); for (const d of [-1, 1]) { c.beginPath(); c.arc(x + d * s, y, s * 0.42, 0, TAU); c.fillStyle = `rgba(232,87,79,${k})`; c.fill(); } }
// a small phone in a hand (f = stick geometry or { hand: [x, y] }); on = screen lit
export function phoneIn(c, f, t, a = 1, on = false) { if (on) { fill(c, rectPts(f.hand[0] - 5, f.hand[1] - 13, 10, 18), '#cfe8ff', 0.55 * a); glow(c, f.hand[0], f.hand[1] - 4, 60, '170,210,255', 0.18 * a); } box(c, f.hand[0] - 6, f.hand[1] - 14, 12, 20, t, { seed: 297, w: 2, alpha: a }); }
// a speaker grille; wave 0..1 = sound coming out (col: red for bad news)
export function speaker(c, x, y, t, p = 1, wave = 0, col = CH.chalk) {
  box(c, x - 18, y - 9, 36, 18, t, { p, seed: 361, w: 2.2 }); for (let i = 0; i < 4; i++) line(c, [x - 11 + i * 7, y - 4], [x - 11 + i * 7, y + 4], t, { p, seed: 362 + i, w: 1.4 });
  if (wave > 0) for (let i = 0; i < 3; i++) { const a = clamp(wave * 3 - i) * (0.55 + 0.45 * Math.abs(Math.sin(t * 9 - i))); if (a > 0) stroke(c, circlePts(x, y + 6, 22 + i * 15, 12 + i * 10, 0.5, 0.34, 14), t, { col, w: 2.2, seed: 366 + i, alpha: a }); }
}
// sound rings coming from a point (dir: 1 = to the right, -1 = left, 0 = all round)
export function rings(c, x, y, t, k = 1, col = CH.chalk, dir = 0, seed = 601) {
  if (k <= 0) return;
  for (let i = 0; i < 3; i++) { const r = 14 + i * 13, a = (0.5 + 0.5 * Math.abs(Math.sin(t * 8 - i))) * k; const a0 = dir > 0 ? -0.6 : dir < 0 ? Math.PI - 0.6 : 0, tu = dir ? 0.19 : 1.02; stroke(c, circlePts(x, y, r, r, a0, tu, dir ? 8 : 20), t, { col, w: 2.2, seed: seed + i, alpha: a }); }
}
// knock marks on a door (jolts + "ठक"), at time list ks; returns how hard the door is shaking right now
export function knocks(c, x, y, ks, t, col = R, word = 'ठक') {
  let shake = 0;
  ks.forEach((k, i) => { const a = seg(t, k, k + 0.08) * (1 - seg(t, k + 0.5, k + 0.9)); if (t >= k && t < k + 0.16) shake = 1; if (a > 0) { for (const s of [-1, 1]) stroke(c, [[x + s * 46, y - (i % 3) * 26], [x + s * 66, y - 10 - (i % 3) * 26]], t, { col, w: 2.6, seed: 621 + i, alpha: a }); text(c, word, x + ((i % 3) - 1) * 38, y - 60 - (i % 3) * 8, 22, { col, alpha: a }); } });
  return shake;
}
// a big phone (portrait) centred at (x, y), w wide; draw(c, sx, sy, sw, sh) paints the screen (its top-left + size)
export function bigPhone(c, x, y, w, t, k = 1, draw) {
  if (k <= 0) return; const h = w * 1.9, x0 = x - w / 2, y0 = y - h / 2;
  c.save(); c.globalAlpha *= clamp(k * 1.4); const s = 0.9 + 0.1 * ease.back(clamp(k)); c.translate(x, y); c.scale(s, s); c.translate(-x, -y);
  shade(c, x0, y0, w, h, 0.95, '#07090d'); glow(c, x, y, w * 1.1, '150,190,255', 0.08);
  stroke(c, [[x0 + 14, y0], [x0 + w - 14, y0], [x0 + w, y0 + 14], [x0 + w, y0 + h - 14], [x0 + w - 14, y0 + h], [x0 + 14, y0 + h], [x0, y0 + h - 14], [x0, y0 + 14], [x0 + 14, y0]], t, { w: 3, seed: 651 });
  line(c, [x - 16, y0 + 12], [x + 16, y0 + 12], t, { w: 2, seed: 652 });
  draw?.(c, x0 + 12, y0 + 26, w - 24, h - 48);
  c.restore();
}
// a voice-message bubble on a phone screen: who it is from, a waveform that plays (p 0..1), its length
export function voiceNote(c, x, y, w, t, o = {}) {
  const h = 58, k = o.k ?? 1; if (k <= 0) return;
  c.save(); c.globalAlpha *= clamp(k * 1.5);
  if (o.from) text(c, o.from, x + 4, y - 14, 15, { align: 'left', col: o.fromCol || CH.chalk });
  box(c, x, y, w, h, t, { seed: o.seed ?? 661, w: 2.2, col: o.col });
  const px = x + 26, py = y + h / 2; stroke(c, [[px - 7, py - 10], [px + 9, py], [px - 7, py + 10], [px - 7, py - 10]], t, { w: 2.2, seed: 662, col: o.col });   // play
  const n = 22, ww = w - 74, pl = o.p ?? 0; for (let i = 0; i < n; i++) { const bx = px + 22 + i * ww / n, bh = 5 + 16 * Math.abs(Math.sin(i * 1.7 + 0.5) * Math.cos(i * 0.6)); c.strokeStyle = i / n <= pl ? (o.col || CH.yellow) : 'rgba(200,200,200,0.45)'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(bx, py - bh / 2); c.lineTo(bx, py + bh / 2); c.stroke(); }
  if (o.len) text(c, o.len, x + w - 6, y + h + 12, 13, { align: 'right', col: CH.grey });
  c.restore();
}
// a stick figure outline that is only half there (an absence, a ghost)
export const ghostOf = (c, o) => stick(c, { col: CH.grey, face: 'flat', ...o, alpha: (o.alpha ?? 1) * 0.16 });

// the scene sequencer: SCENES = [[lineId, fn(c, t, L)], ...]; each scene starts 0.2 s before its line, crossfades,
// and runs until the next one. after(c, t, L) draws over everything (blackouts, the end question).
export function sequence(K, SCENES, { cy = 380, after } = {}) {
  return function draw(c, t0, S) {
    const t = step(t0), L = { a: id => S.line(K[id]).a, b: id => S.line(K[id]).b, w: (id, w, fb) => wordAt(S.line(K[id]), w, fb) };
    board(c, { cy });
    const starts = SCENES.map(([id], i) => (i === 0 ? -1 : L.a(id) - 0.2));
    SCENES.forEach(([id, fn], i) => {
      const s0 = starts[i], s1 = starts[i + 1] ?? 1e9;
      const a = (i ? clamp((t0 - s0) / 0.3) : 1) * clamp((s1 - t0) / 0.25); if (a <= 0) return;
      c.save(); c.globalAlpha = a; fn(c, t, L); c.restore();
    });
    after?.(c, t, L, t0);
  };
}
// the ending question over a dimmed frame
export function endQuestion(c, t, L, id = 'ask') { const q = seg(t, L.a(id), L.a(id) + 0.4); if (q > 0) { blackout(c, 0.6 * q); question(c, 270, 400, 72, t, q, R); } }
// the shared look of the horror reels (spread into a story's export)
export const LOOK = {
  titleOut: 0, noFadeIn: true, endCard: false, engine: 'eleven', tighten: 0.4,
  bg: '#060607', vignette: 0.78, grain: 0.05,
  fonts: [{ family: 'Kalam', url: '/vendor/fonts/Kalam-Bold.ttf', weight: 700 }],
  subY: 700, subStyle: { mode: 'chalk', font: '"Kalam", "Nirmala UI", sans-serif', weight: 700, size: 24, words: 5, rows: 1, max: 470, active: '#e8574f', fill: '#ece8df', next: 'rgba(150,150,150,0.5)' },
};
// ElevenLabs voices that work on this (free) account: the narrator designed on the website + premade ones
export const VOICE = {
  nar: { voice: 'young man', model: 'eleven_multilingual_v2', stability: 0.45, similarity: 0.8, style: 0.2, speed: 1.0 },
  you: { voice: 'young man', model: 'eleven_multilingual_v2', stability: 0.4, similarity: 0.8, style: 0.3, speed: 1.0 },
  dbl: { voice: 'young man', model: 'eleven_multilingual_v2', stability: 0.35, similarity: 0.8, style: 0.4, speed: 0.9 },
  woman: { voiceId: 'EXAVITQu4vr4xnSDxMaL', model: 'eleven_multilingual_v2', stability: 0.5, similarity: 0.75, style: 0.2, speed: 0.95 },   // premade "Sarah"
  pa: { voiceId: 'XrExE9yKIg1WjnnlVkGX', model: 'eleven_multilingual_v2', stability: 0.75, similarity: 0.75, style: 0, speed: 0.95 },     // premade "Matilda"
  oldman: { voiceId: 'pqHfZKP75CvOlQylNhV4', model: 'eleven_multilingual_v2', stability: 0.55, similarity: 0.75, style: 0.15, speed: 0.92 }, // premade "Bill"
  man2: { voiceId: 'nPczCjzI2devNBz1zQrb', model: 'eleven_multilingual_v2', stability: 0.55, similarity: 0.75, style: 0.1, speed: 0.95 },   // premade "Brian"
  kid: { voiceId: 'cgSgspJ2msm6clMCkdW9', model: 'eleven_multilingual_v2', stability: 0.4, similarity: 0.75, style: 0.4, speed: 1.05 },    // premade "Jessica" (+ fx rate ~1.12 for a child)
};
export { W, H, clamp, lerp, seg, ease, E, CH, board, stroke, circlePts, rectPts, fill, stick, text, label, question, sweat, step };
