// Cutting a one-take narration back into its lines by ALIGNING it with each line read on its own (the "guides").
// Why: the take's pauses alone can't tell a line end from a comma (Sarvam's aditya pauses about the same at both), so
// the silence/length guesser slipped phrases. Here the take and the guides (same voice, same pace, same words) are
// matched frame by frame on their sound (log mel-band energies, DTW in a band around the diagonal); each guide's end
// maps to a moment in the take, and the cut snaps to the nearest pause there.
// alignCuts(take, rate, guides) -> sample positions of the N-1 cuts (guides: Float32Array per line, same rate).

const HOP = 0.01, WIN = 0.025, NB = 24;
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = -2 * Math.PI / len, wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) { let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) { const a = i + k, b = a + len / 2, tr = re[b] * cr - im[b] * ci, ti = re[b] * ci + im[b] * cr;
        re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti; const nr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = nr; } }
  }
}
// log mel-band energies per 10 ms frame, mean/var-normalised per band (so loudness differences between takes don't matter)
export function features(s, rate) {
  const hop = Math.round(rate * HOP), win = Math.round(rate * WIN); let N = 1; while (N < win) N <<= 1;
  const nF = Math.max(1, Math.floor((s.length - win) / hop) + 1), mel = f => 2595 * Math.log10(1 + f / 700), imel = m => 700 * (10 ** (m / 2595) - 1);
  const lo = mel(80), hi = mel(Math.min(7600, rate / 2 - 100)), edges = Array.from({ length: NB + 2 }, (_, i) => Math.round(imel(lo + (hi - lo) * i / (NB + 1)) / rate * N));
  const F = new Float32Array(nF * NB), re = new Float64Array(N), im = new Float64Array(N), hann = Float64Array.from({ length: win }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (win - 1)));
  for (let f = 0; f < nF; f++) {
    re.fill(0); im.fill(0); for (let i = 0; i < win; i++) re[i] = (s[f * hop + i] || 0) * hann[i];
    fft(re, im);
    for (let b = 0; b < NB; b++) { let e = 0; const a = edges[b], c = edges[b + 1], d = edges[b + 2];
      for (let k = a; k < d; k++) { const w = k < c ? (k - a) / Math.max(1, c - a) : (d - k) / Math.max(1, d - c); e += w * (re[k] * re[k] + im[k] * im[k]); }
      F[f * NB + b] = Math.log(e + 1e-9); }
  }
  for (let b = 0; b < NB; b++) { let m = 0, v = 0; for (let f = 0; f < nF; f++) m += F[f * NB + b]; m /= nF; for (let f = 0; f < nF; f++) v += (F[f * NB + b] - m) ** 2; const sd = Math.sqrt(v / nF) || 1; for (let f = 0; f < nF; f++) F[f * NB + b] = (F[f * NB + b] - m) / sd; }
  return { F, nF };
}
// banded DTW of guide frames (rows) against take frames (cols); returns, for each guide frame, its take frame
function dtw(G, nG, T, nT, band) {
  const ratio = nT / nG, INF = 1e30, lo = new Int32Array(nG), hi = new Int32Array(nG);
  for (let i = 0; i < nG; i++) { const c = Math.round(i * ratio); lo[i] = Math.max(0, c - band); hi[i] = Math.min(nT - 1, c + band); }
  const W = 2 * band + 1, D = new Float32Array(nG * W).fill(INF), P = new Int8Array(nG * W);   // P: 0 diag, 1 up (i-1), 2 left (j-1)
  const at = (i, j) => (j < lo[i] || j > hi[i]) ? -1 : i * W + (j - lo[i]);
  const dist = (i, j) => { let d = 0; for (let b = 0; b < NB; b++) { const x = G[i * NB + b] - T[j * NB + b]; d += x * x; } return Math.sqrt(d); };
  for (let i = 0; i < nG; i++) for (let j = lo[i]; j <= hi[i]; j++) {
    const c = dist(i, j); let best = INF, p = 0;
    if (i === 0 && j === 0) best = 0;
    if (i > 0 && j > 0) { const q = at(i - 1, j - 1); if (q >= 0 && D[q] < best) { best = D[q]; p = 0; } }
    if (i > 0) { const q = at(i - 1, j); if (q >= 0 && D[q] + 0.0 < best) { best = D[q]; p = 1; } }
    if (j > 0) { const q = at(i, j - 1); if (q >= 0 && D[q] < best) { best = D[q]; p = 2; } }
    if (i === 0 && j > 0 && best >= INF) { best = 0; p = 2; }   // the take may start with a little silence
    D[at(i, j)] = best + c; P[at(i, j)] = p;
  }
  // backtrack from the end
  const map = new Int32Array(nG).fill(-1); let i = nG - 1, j = hi[nG - 1];
  while (i >= 0 && j >= 0) { if (map[i] < 0) map[i] = j; const k = at(i, j); if (k < 0) break; const p = P[k]; if (i === 0 && j === 0) break; if (p === 0) { i--; j--; } else if (p === 1) i--; else j--; }
  for (let k = 1; k < nG; k++) if (map[k] < 0) map[k] = map[k - 1];
  return map;
}
// the cuts: each guide's last voiced frame, mapped into the take, then snapped into the nearest take pause
export function alignCuts(take, rate, guides, { band = 6 } = {}) {
  const hop = Math.round(rate * HOP);
  // trim each guide to its voiced part and join them with a short silence (where the take pauses between lines)
  const trimV = s => { const n = Math.floor(s.length / hop), d = new Float32Array(n); for (let i = 0; i < n; i++) { let e = 0; for (let k = 0; k < hop; k++) e += s[i * hop + k] ** 2; d[i] = 10 * Math.log10(e / hop + 1e-10); } const so = [...d].sort((a, b) => a - b), thr = so[Math.floor(n * 0.95)] - 32; let a = 0, b = n - 1; while (a < n && d[a] < thr) a++; while (b > a && d[b] < thr) b--; return s.subarray(a * hop, (b + 1) * hop); };
  const gap = new Float32Array(Math.round(rate * 0.25)), parts = [], ends = []; let len = 0;
  guides.forEach((g, k) => { const v = trimV(g); parts.push(v); len += v.length; ends.push(len); if (k < guides.length - 1) { parts.push(gap); len += gap.length; } });
  const joined = new Float32Array(len); { let o = 0; for (const p of parts) { joined.set(p, o); o += p.length; } }
  const g = features(joined, rate), t = features(take, rate);
  const map = dtw(g.F, g.nF, t.F, t.nF, Math.round(band / HOP));
  // the take's loudness -> its pauses
  const n = t.nF, db = new Float32Array(n); for (let i = 0; i < n; i++) { let e = 0; for (let k = 0; k < hop; k++) e += (take[i * hop + k] || 0) ** 2; db[i] = 10 * Math.log10(e / hop + 1e-10); }
  const so = [...db].sort((a, b) => a - b), thr = so[Math.floor(n * 0.95)] - 32, sil = []; { let a = -1; for (let i = 0; i <= n; i++) { const q = i < n && db[i] < thr; if (q && a < 0) a = i; if (!q && a >= 0) { if (i - a >= 6 && a > 0 && i < n) sil.push([a, i]); a = -1; } } }
  const cuts = []; let prev = 0;
  for (let k = 0; k < guides.length - 1; k++) {
    const gf = Math.min(g.nF - 1, Math.floor(ends[k] / hop)), tf = map[gf];
    // the pause that starts nearest to where the line's last sound maps (a line ends where a pause begins)
    let best = null, bd = 1e9; for (const [a, b] of sil) { if (b <= prev) continue; const d = Math.abs(a - tf); if (d < bd) { bd = d; best = [a, b]; } }
    const c = best && bd <= 60 ? Math.round((best[0] + best[1]) / 2) : tf;
    cuts.push(Math.max(prev + 1, c) * hop); prev = Math.max(prev + 1, c);
  }
  return cuts;
}
