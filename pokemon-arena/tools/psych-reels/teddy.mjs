// A tiny pixel-art teddy that walks along in the bottom-left corner of a reel (an overlay mascot).
// Use it from a story's overlay: overlay: (c, T) => teddy(c, T)   (logical coords; PX scaling gives crisp 2x pixels)
// The sprite is rasterised once from simple shapes onto an 18x19 grid, then outlined automatically, 4 walk frames.
const PAL = { o: '#3a2214', b: '#c07f45', d: '#94592c', l: '#efc591', p: '#f0a0a0', e: '#1b0f08', h: '#fff4dc' };
const GW = 18, GH = 19;
const frames = [];
function build(f) {
  const s = [0, 1, 0, -1][f], bob = f % 2 === 0 ? 1 : 0;   // legs pass each other on frames 0 and 2 -> body rises 1 px
  const grid = Array.from({ length: GH }, () => new Array(GW).fill(null));
  const put = (test, col, dy = 0) => { for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if (test(x + 0.5, y + 0.5 + dy)) grid[y][x] = col; };
  const ell = (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
  const up = bob ? 1 : 0;   // shift the upper body
  // back limbs (darker), body, belly, tail, front limbs, head, ears, muzzle
  put(ell(8 - 1.5 * s, 16.9, 1.5, 1.45), 'd');                     // back leg
  put(ell(9.4 + 1.1 * s, 12.8, 1.15, 1.9), 'd', up);                // back arm
  put(ell(4.9, 13.4, 1.2, 1.2), 'b', up);                          // tail
  put(ell(9.2, 13.5, 4.4, 3.4), 'b', up);                            // body
  put(ell(10.8, 13.9, 2.1, 2.1), 'l', up);                           // belly
  put(ell(10.2 + 1.5 * s, 16.9, 1.5, 1.45), 'b');                    // front leg
  put(ell(8.8 - 1.1 * s, 12.8, 1.15, 1.9), 'b', up);                  // front arm
  put(ell(6.3, 2.7, 2, 2), 'b', up); put(ell(12.9, 2.5, 1.9, 1.9), 'b', up);   // ears
  put(ell(6.3, 2.8, 0.9, 0.9), 'p', up); put(ell(12.9, 2.6, 0.8, 0.8), 'p', up);
  put(ell(9.8, 7, 5.3, 4.8), 'b', up);                            // head
  put(ell(13.6, 8.6, 1.9, 1.5), 'l', up);                          // muzzle
  put((x, y) => Math.abs(x - 14.9) < 0.6 && Math.abs(y - 7.9) < 0.6, 'e', up);      // nose
  put((x, y) => Math.abs(x - 11.9) < 0.6 && Math.abs(y - 5.9) < 0.6, 'e', up);      // eye
  put((x, y) => Math.abs(x - 11.9) < 0.5 && Math.abs(y - 4.9) < 0.5, 'e', up);      // eye shine (pixel above-left)
  put((x, y) => Math.abs(x - 10.9) < 0.6 && Math.abs(y - 8.9) < 0.6, 'p', up);      // blush
  // automatic 1-px outline around everything
  const out = grid.map(r => r.slice());
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if (!grid[y][x]) {
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const v = grid[y + dy]?.[x + dx]; if (v && v !== 'h') { out[y][x] = 'o'; break; } }
  }
  const px = []; for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if (out[y][x]) px.push([x, y, PAL[out[y][x]]]);
  return px;
}
// o: { x, y (feet line), s (logical px per sprite pixel), alpha, fps }
export function teddy(c, T, o = {}) {
  if (!frames.length) for (let f = 0; f < 4; f++) frames.push(build(f));
  const s = o.s ?? 1.4, fps = o.fps ?? 7, x0 = o.x ?? 44, y0 = o.y ?? 528, f = Math.floor(T * fps) % 4;
  const top = y0 - GH * s;
  c.save(); c.globalAlpha *= o.alpha ?? 0.92; c.imageSmoothingEnabled = false;
  // a soft little ground shadow + passing ground specks (so the walk reads as moving forward)
  c.fillStyle = 'rgba(0,0,0,0.28)'; c.beginPath(); c.ellipse(x0 + 9 * s, y0 + 0.6 * s, 6.5 * s, 1.3 * s, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(255,236,200,0.45)';
  for (let i = 0; i < 4; i++) { const u = ((T * 0.9 + i / 4) % 1), gx = x0 + (1 - u) * 26 * s - 4 * s; c.globalAlpha = (o.alpha ?? 0.92) * Math.sin(Math.PI * u) * 0.8; c.fillRect(Math.round(gx), Math.round(y0 + 1.5 * s), Math.ceil(s), Math.ceil(s)); }
  c.globalAlpha = o.alpha ?? 0.92;
  c.save(); c.shadowColor = 'rgba(255,220,170,0.55)'; c.shadowBlur = 3; for (const [x, y, col] of frames[f]) { c.fillStyle = col; c.fillRect(x0 + x * s, top + y * s, s + 0.05, s + 0.05); } c.restore();
  c.restore();
}
