// The Hindi voiceover through Sarvam AI's Bulbul (an Indian text-to-speech built for Indian languages).
//
// Phrasing: a line is spoken phrase by phrase, so the pauses fall where Hindi grammar wants them, not where the voice
// guesses. In a story's text:   |  = a short breath (~0.2 s)   ||  = a pause (~0.45 s)   |||  = a dramatic pause (~0.8 s)
// "..." with no | next to it counts as a pause too. Each phrase is voiced on its own, its silence trimmed, and the
// phrases are joined with exactly those pauses. The subtitles never show the | marks.
// Pronunciation: lexicon.mjs maps a written word to how it should be spoken (only the voice sees it).
// The key: SARVAM_API_KEY in the environment, or in pokemon-arena/.env (as SARVAM_API_KEY=... or api_key:...).
import { alignCuts } from './align.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { LEXICON } from './lexicon.mjs';

export const PAUSE = { 1: 0.2, 2: 0.45, 3: 0.8 };
const SR = 24000;

// ------------------------------------------------------------------ the key
export function sarvamKey(root) {
  if (process.env.SARVAM_API_KEY) return process.env.SARVAM_API_KEY.trim();
  for (const f of [path.join(root, '.env'), path.join(root, 'tools/psych-reels/.env')]) {
    if (!fs.existsSync(f)) continue;
    const lines = fs.readFileSync(f, 'utf8').split(/\r?\n/);
    // a line named for Sarvam wins over a generic api_key line (which may hold the ElevenLabs key)
    for (const re of [/^\s*(?:export\s+)?(SARVAM_API_KEY|SARVAM_KEY)\s*[=:]\s*["']?([^"'\s]+)["']?\s*$/i, /^\s*(?:export\s+)?(api_key|API_KEY)\s*[=:]\s*["']?([^"'\s]+)["']?\s*$/i])
      for (const l of lines) { const m = re.exec(l); if (m) return m[2]; }
  }
  return null;
}

// ------------------------------------------------------------------ phrasing
// "बीस साल... | एक ही कोठरी।" -> [{ say, show, pause }]  (pause = the silence AFTER the phrase)
export function phrases(text) {
  let t = text.replace(/\*/g, '');
  // a bare "..." (no | next to it) is a pause of its own
  t = t.replace(/(\.\.\.|…)(?!\s*\|)/g, '$1 ||');
  const parts = t.split(/(\|{1,3})/), out = [];
  for (let i = 0; i < parts.length; i += 2) {
    const show = parts[i].trim(); if (!show) { if (out.length && parts[i + 1]) out[out.length - 1].pause = Math.max(out[out.length - 1].pause, PAUSE[parts[i + 1].length]); continue; }
    const mark = parts[i + 1]; const pause = mark ? PAUSE[mark.length] : 0;
    out.push({ show, say: speakable(show), pause });
  }
  if (out.length) out[out.length - 1].pause = 0;
  return out;
}
// what the voice is given: no "...", the lexicon applied, and a comma at a cut mid-sentence so the tone carries on
function speakable(s) {
  let t = s.replace(/\.\.\.|…/g, ',').replace(/\s+,/g, ',').replace(/,+/g, ',').trim();
  t = t.split(/(\s+)/).map(w => { const core = w.replace(/[,।?!"'“”‘’]+$/u, ''), tail = w.slice(core.length); return (LEXICON[core] ?? core) + tail; }).join('');
  if (!/[।?!,.]$/.test(t)) t += ',';
  return t.replace(/^,+/, '');
}

// ------------------------------------------------------------------ Sarvam
export async function sarvamSpeak(key, text, { speaker, pace = 1, temperature = 0.5, model = 'bulbul:v3' }) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch('https://api.sarvam.ai/text-to-speech', {
      method: 'POST', headers: { 'api-subscription-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, language_code: 'hi-IN', model, speaker, pace, temperature, speech_sample_rate: SR, output_audio_codec: 'wav' }),
    });
    if (res.ok) { const j = await res.json(); return Buffer.concat((j.audios || []).map(a => Buffer.from(a, 'base64'))); }
    const body = await res.text().catch(() => '');
    if ((res.status === 429 || res.status >= 500) && attempt < 6) { await new Promise(r => setTimeout(r, 1200 * 2 ** (attempt - 1))); continue; }
    throw new Error(`Sarvam ${res.status}: ${body.slice(0, 300)}`);
  }
}

// ------------------------------------------------------------------ WAV in/out (16-bit PCM mono)
export function readWav(buf) {
  let o = 12, fmt = null, data = null;
  while (o + 8 <= buf.length) {
    const id = buf.toString('ascii', o, o + 4), size = buf.readUInt32LE(o + 4);
    if (id === 'fmt ') fmt = { ch: buf.readUInt16LE(o + 10), rate: buf.readUInt32LE(o + 12), bits: buf.readUInt16LE(o + 22) };
    if (id === 'data') { data = buf.subarray(o + 8, Math.min(buf.length, o + 8 + size)); break; }
    o += 8 + size + (size & 1);
  }
  if (!fmt || !data || fmt.bits !== 16) throw new Error('unexpected audio format from Sarvam');
  const n = Math.floor(data.length / 2 / fmt.ch), s = new Float32Array(n);
  for (let i = 0; i < n; i++) { let v = 0; for (let c = 0; c < fmt.ch; c++) v += data.readInt16LE((i * fmt.ch + c) * 2); s[i] = v / fmt.ch / 32768; }
  return { rate: fmt.rate, s };
}
export function writeWav(s, rate) {
  const b = Buffer.alloc(44 + s.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + s.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(s.length * 2, 40);
  for (let i = 0; i < s.length; i++) b.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(s[i] * 32767))), 44 + i * 2);
  return b;
}
// cut the silence before and after the speech (keeping a little air)
function trim(s, rate) {
  const win = Math.round(rate * 0.01), thr = 0.006; let a = 0, b = s.length;
  const loud = i => { let m = 0; for (let k = i; k < Math.min(s.length, i + win); k++) m = Math.max(m, Math.abs(s[k])); return m > thr; };
  while (a < s.length && !loud(a)) a += win;
  while (b > a && !loud(Math.max(a, b - win))) b -= win;
  a = Math.max(0, a - Math.round(rate * 0.06)); b = Math.min(s.length, b + Math.round(rate * 0.12));
  const out = s.slice(a, b);
  const f = Math.round(rate * 0.006); for (let i = 0; i < f && i < out.length; i++) { out[i] *= i / f; out[out.length - 1 - i] *= i / f; }
  return out;
}
// how long a word takes, roughly: its aksharas (consonants + vowels), so subtitles can follow inside a phrase
const weight = w => Math.max(1, (w.match(/[अ-औक-हक़-य़]/g) || []).length + 0.3 * (w.match(/[ा-ौ]/g) || []).length);

// one line of a story -> { wav, words: [{w, t, d}], phrases }
export async function voiceLine(key, text, V, cacheDir) {
  const ps = phrases(text), chunks = [], words = [];
  let rate = SR, t = 0;
  for (const p of ps) {
    const raw = await phraseAudio(key, p.say, V, cacheDir);
    const { rate: r, s } = readWav(raw); rate = r;
    const a = trim(s, r), dur = a.length / r;
    // the words of this phrase, spread over it by their length
    const ws = p.show.split(/\s+/).filter(Boolean), W = ws.reduce((x, w) => x + weight(w), 0); let acc = 0;
    for (const w of ws) { const k = weight(w); words.push({ w, t: t + 0.04 + (dur - 0.1) * acc / W, d: (dur - 0.1) * k / W }); acc += k; }
    chunks.push(a); t += dur;
    const pz = p.pause * (V.pauseScale ?? 1);   // a story can tighten all its | pauses (e.g. 0.5 for continuous narration)
    if (pz) { chunks.push(new Float32Array(Math.round(pz * r))); t += pz; }
  }
  const total = chunks.reduce((x, c) => x + c.length, 0), all = new Float32Array(total); let o = 0;
  for (const c of chunks) { all.set(c, o); o += c.length; }
  return { wav: writeWav(all, rate), words, phrases: ps.map(p => p.say) };
}
// each phrase is cached on its own (re-voicing a line only asks for the phrases that changed)
async function phraseAudio(key, say, V, dir) {
  const sig = JSON.stringify([say, V.speaker, V.pace, V.temperature, V.model || 'bulbul:v3']);
  let h = 0; for (const ch of sig) h = (Math.imul(h, 31) + ch.codePointAt(0)) | 0;
  const f = path.join(dir, `p${(h >>> 0).toString(36)}.wav`);
  if (fs.existsSync(f)) return fs.readFileSync(f);
  if (!key) throw new Error('no Sarvam API key (SARVAM_API_KEY or pokemon-arena/.env)');
  const buf = await sarvamSpeak(key, say, V);
  fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(f, buf);
  return buf;
}

// ------------------------------------------------------------------ one take (natural narration)
// The whole script is read in ONE request, so the voice keeps a single natural flow (its own intonation and pauses),
// instead of being stitched from separate lines. The take is then cut back into the story's lines at the pauses
// that best match where each line should end (by text length), so pictures and captions still follow the words.
// tighten (0..1): long silences are shortened a little (only silences, never speech): len -> 0.25 + (len - 0.25) * (1 - tighten)
export async function voiceScript(key, texts, V, dir, { tighten = 0.5, align = null } = {}) {
  const clean = t => t.replace(/\*/g, '').replace(/\s*\|+\s*/g, ' ').replace(/\s+/g, ' ').trim()
    .split(' ').map(w => { const core = w.replace(/[,।?!"'“”‘’.…]+$/u, ''); return (LEXICON[core] ?? core) + w.slice(core.length); }).join(' ');
  const say = texts.map(clean).join(' ');
  const sig = JSON.stringify([say, V.speaker, V.pace, V.temperature, V.model || 'bulbul:v3']);
  let h = 0; for (const ch of sig) h = (Math.imul(h, 31) + ch.codePointAt(0)) | 0;
  const f = path.join(dir, `take${(h >>> 0).toString(36)}.wav`);
  let raw; if (fs.existsSync(f)) raw = fs.readFileSync(f); else { if (!key) throw new Error('no Sarvam API key'); raw = await sarvamSpeak(key, say, V); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(f, raw); }
  // guide: each line read on its own (same voice and pace) -> its voiced length, a far better estimate than text length
  const guide = [], guideS = [];
  for (const t of texts) { const g = await phraseAudio(key, clean(t), V, path.join(dir, 'guide')); const { rate: gr, s: gs } = readWav(g); guide.push(voicedSecs(gs, gr)); guideS.push(gs); }
  // align: 'dtw' = cut where each guide's end maps into the take (align.mjs), not by guessing from pauses + lengths
  const cutIt = (s2, d2) => align === 'dtw' ? piecesAt(texts, s2, rate, d2, thr, hop, alignCuts(s2, rate, guideS).map(c => c / hop)) : cutTake(texts, s2, rate, d2, thr, hop, guide);
  let { rate, s } = readWav(raw);
  // loudness per 10 ms -> silent frames
  const hop = Math.round(rate * 0.01), nF = Math.floor(s.length / hop), db = new Float32Array(nF);
  for (let i = 0; i < nF; i++) { let e = 0; for (let k = 0; k < hop; k++) e += s[i * hop + k] ** 2; db[i] = 10 * Math.log10(e / hop + 1e-10); }
  const sorted = [...db].sort((a, b) => a - b), hiDb = sorted[Math.floor(nF * 0.95)], thr = hiDb - 32;
  const silences = (minLen) => { const out = []; let a = -1; for (let i = 0; i <= nF; i++) { const q = i < nF && db[i] < thr; if (q && a < 0) a = i; if (!q && a >= 0) { if (i - a >= minLen) out.push([a, i]); a = -1; } } return out; };
  // 1. tighten the long silences inside the speech (the edges are left alone)
  if (tighten > 0) {
    const sil = silences(25), keep = []; let pos = 0;
    for (const [a, b] of sil) { if (a === 0 || b >= nF) continue; const len = (b - a) * 0.01, nl = 0.25 + (len - 0.25) * (1 - tighten); const cut = Math.round((len - nl) * rate); if (cut <= 0) continue; const mid = Math.round(((a + b) / 2) * hop); keep.push([pos, mid - Math.floor(cut / 2)]); pos = mid + Math.ceil(cut / 2); }
    keep.push([pos, s.length]);
    const tot = keep.reduce((x, [a, b]) => x + (b - a), 0), out = new Float32Array(tot); let o = 0;
    for (const [a, b] of keep) { const seg = s.subarray(a, b); out.set(seg, o); const F = Math.min(48, seg.length >> 1); for (let i = 0; i < F && o > 0; i++) { out[o + i] *= i / F; out[o - 1 - i] *= i / F; } o += seg.length; }
    s = out;
    // recompute the loudness on the tightened take
    const n2 = Math.floor(s.length / hop); const d2 = new Float32Array(n2); for (let i = 0; i < n2; i++) { let e = 0; for (let k = 0; k < hop; k++) e += s[i * hop + k] ** 2; d2[i] = 10 * Math.log10(e / hop + 1e-10); }
    return cutIt(s, d2);
  }
  return cutIt(s, db);
}
function voicedSecs(s, rate) { const hop = Math.round(rate * 0.01), n = Math.floor(s.length / hop), d = new Float32Array(n); for (let i = 0; i < n; i++) { let e = 0; for (let k = 0; k < hop; k++) e += s[i * hop + k] ** 2; d[i] = 10 * Math.log10(e / hop + 1e-10); } const so = [...d].sort((a, b) => a - b), thr = so[Math.floor(n * 0.95)] - 32; let v = 0; for (const x of d) if (x >= thr) v++; return v * 0.01; }
function cutTake(texts, s, rate, db, thr, hop, guide) {
  const nF = db.length, voiced = Array.from(db, v => v >= thr);
  const sils = []; { let a = -1; for (let i = 0; i <= nF; i++) { const q = i < nF && !voiced[i]; if (q && a < 0) a = i; if (!q && a >= 0) { if (i - a >= 8 && a > 0 && i < nF) sils.push({ a, b: i, c: (a + i) / 2 }); a = -1; } } }
  // where each line should end, by its share of the text (measured on voiced time, so pauses don't skew it)
  const W = guide && guide.length === texts.length ? guide.map(g => Math.max(0.05, g)) : texts.map(t => Math.max(1, weight(t.replace(/[*|]/g, '')))), total = W.reduce((a, b) => a + b, 0);
  const vc = new Float32Array(nF + 1); for (let i = 0; i < nF; i++) vc[i + 1] = vc[i] + (voiced[i] ? 1 : 0);
  const atVoiced = v => { let lo = 0, hi = nF; while (lo < hi) { const m = (lo + hi) >> 1; if (vc[m] < v) lo = m + 1; else hi = m; } return lo; };
  const N = texts.length, exp = []; let acc = 0; for (let i = 0; i < N - 1; i++) { acc += W[i]; exp.push(atVoiced(vc[nF] * acc / total)); }
  const ends = texts.map(t => /[।?!.]\s*$/.test(t.replace(/[*|\s]+$/g, '')) ? 1 : 0);
  let cuts;
  if (N > 1 && sils.length >= N - 1) {
    const M = sils.length, cost = (i, j) => { const len = Math.min(sils[j].b - sils[j].a, 60) / 100; return Math.abs(sils[j].c - exp[i]) / 100 - len * (1.5 + 1.5 * ends[i]) + (ends[i] && len < 0.15 ? 1 : 0); };   // a sentence ends in a real pause
    const dp = Array.from({ length: N - 1 }, () => new Float64Array(M).fill(Infinity)), bk = Array.from({ length: N - 1 }, () => new Int32Array(M).fill(-1));
    for (let j = 0; j < M; j++) dp[0][j] = cost(0, j);
    for (let i = 1; i < N - 1; i++) { let best = Infinity, bj = -1; for (let j = 0; j < M; j++) { if (j > 0 && dp[i - 1][j - 1] < best) { best = dp[i - 1][j - 1]; bj = j - 1; } if (bj >= 0) { dp[i][j] = best + cost(i, j); bk[i][j] = bj; } } }
    let j = 0; for (let k = 1; k < M; k++) if (dp[N - 2][k] < dp[N - 2][j]) j = k;
    cuts = new Array(N - 1); for (let i = N - 2; i >= 0; i--) { cuts[i] = sils[j].c; j = bk[i][j]; }
  } else cuts = exp;
  return piecesAt(texts, s, rate, db, thr, hop, cuts);
}
// the line pieces at the given cuts (frames): each runs from the middle of one pause to the middle of the next (so they join seamlessly)
function piecesAt(texts, s, rate, db, thr, hop, cuts) {
  const nF = db.length, voiced = Array.from(db, v => v >= thr);
  const edges = [0, ...cuts.map(c => Math.round(c * hop)), s.length];
  return texts.map((t, k) => {
    const a = edges[k], b = edges[k + 1], piece = s.slice(a, b), fa = Math.floor(a / hop), fb = Math.floor(b / hop);
    // word times: spread the words over the voiced frames of this piece, by their length
    const ws = t.replace(/\*/g, '').replace(/\s*\|+\s*/g, ' ').split(/\s+/).filter(Boolean), wt = ws.map(weight), WT = wt.reduce((x, y) => x + y, 0);
    const vfr = []; for (let i = fa; i < fb; i++) if (voiced[i]) vfr.push(i);
    let accw = 0;
    const words = ws.map((w, i) => { const i0 = vfr[Math.min(vfr.length - 1, Math.floor(vfr.length * accw / WT))] ?? fa, i1 = vfr[Math.min(vfr.length - 1, Math.floor(vfr.length * (accw + wt[i]) / WT) - 1)] ?? fa; accw += wt[i]; return { w, t: (i0 - fa) * 0.01, d: Math.max(0.05, (i1 - i0 + 1) * 0.01) }; });
    return { wav: writeWav(piece, rate), words, phrases: [t] };
  });
}

// ================================================================== ElevenLabs
// A story opts in with `engine: 'eleven'` and gives each voice { voiceId, model, stability, similarity, style, speed }.
// The key: ELEVENLABS_API_KEY (or XI_API_KEY) in the environment or pokemon-arena/.env, else the .env's api_key.
// ElevenLabs returns the time of every character it read, so the one take is cut into lines exactly where each line's
// last word ends (no guide reads, no guessing), and the subtitles follow the real word times.
export function elevenKey(root) {
  for (const k of ['ELEVENLABS_API_KEY', 'XI_API_KEY']) if (process.env[k]) return process.env[k].trim();
  for (const f of [path.join(root, '.env'), path.join(root, 'tools/psych-reels/.env')]) {
    if (!fs.existsSync(f)) continue;
    const lines = fs.readFileSync(f, 'utf8').split(/\r?\n/), get = re => { for (const l of lines) { const m = re.exec(l); if (m) return m[1]; } };
    const v = get(/^\s*(?:export\s+)?(?:ELEVENLABS_API_KEY|XI_API_KEY)\s*[=:]\s*["']?([^"'\s]+)/i) || get(/^\s*(?:export\s+)?(?:api_key|API_KEY)\s*[=:]\s*["']?([^"'\s]+)/i);
    if (v) return v;
  }
  return null;
}
// find a voice of this account by name (e.g. the one designed on the website) -> its voice_id
export async function elevenVoiceId(key, name) {
  const res = await fetch('https://api.elevenlabs.io/v2/voices?page_size=100&search=' + encodeURIComponent(name), { headers: { 'xi-api-key': key } });
  if (!res.ok) throw new Error(`ElevenLabs voices ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const vs = (await res.json()).voices || [], low = name.toLowerCase();
  const v = vs.find(x => x.name.toLowerCase() === low) || vs.find(x => x.name.toLowerCase().startsWith(low)) || vs.find(x => x.name.toLowerCase().includes(low));
  if (!v) throw new Error(`no ElevenLabs voice named "${name}" in this account (have: ${vs.map(x => x.name).join(', ')})`);
  return v.voice_id;
}
// one request -> { s (Float32Array, 24 kHz), start[], end[] } (start/end = the time of each character of `text`)
export async function elevenSpeak(key, text, V, ctx = {}) {
  const model = V.model || 'eleven_multilingual_v2';
  const body = /v3/.test(model)
    ? { text, model_id: model, language_code: 'hi', voice_settings: { stability: V.stability ?? 0.5 } }   // v3 takes only stability, no context
    : { text, model_id: model, language_code: 'hi', voice_settings: { stability: V.stability ?? 0.45, similarity_boost: V.similarity ?? 0.8, style: V.style ?? 0.15, use_speaker_boost: true, speed: V.speed ?? 1 },
        ...(ctx.prev ? { previous_text: ctx.prev } : {}), ...(ctx.next ? { next_text: ctx.next } : {}) };
  if (V.seed != null) body.seed = V.seed;
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${V.voiceId}/with-timestamps?output_format=pcm_24000`, { method: 'POST', headers: { 'xi-api-key': key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (res.ok) {
      const j = await res.json(), pcm = Buffer.from(j.audio_base64, 'base64'), n = pcm.length >> 1, s = new Float32Array(n);
      for (let i = 0; i < n; i++) s[i] = pcm.readInt16LE(i * 2) / 32768;
      const al = j.alignment || {};
      return { s, start: al.character_start_times_seconds || [], end: al.character_end_times_seconds || [], cost: +(res.headers.get('character-cost') || 0) };
    }
    const txt = await res.text().catch(() => '');
    if ((res.status === 429 || res.status >= 500) && attempt < 6) { await new Promise(r => setTimeout(r, 1500 * 2 ** (attempt - 1))); continue; }
    throw new Error(`ElevenLabs ${res.status}: ${txt.slice(0, 300)}`);
  }
}
// the voice's spelling of a display word (lexicon); the subtitles keep the display word
const sayWord = w => { const core = w.replace(/[,।?!"'“”‘’.…]+$/u, ''); return (LEXICON[core] ?? core) + w.slice(core.length); };
const showWords = t => t.replace(/\*/g, '').replace(/\s*\|+\s*/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);

// a whole script in ONE natural take -> [{ wav, words, phrases }] per line (the same shape as voiceScript)
// tighten (0..1): silences longer than 0.3 s are shortened, len -> 0.3 + (len - 0.3) * (1 - tighten)
export async function voiceScriptEleven(key, texts, V, dir, { tighten = 0.4, log } = {}) {
  // the said text, and each display word's character range in it
  const lines = []; let said = '';
  for (const t of texts) {
    const words = []; if (said) said += ' ';
    const a = said.length;
    showWords(t).forEach((w, i) => { if (i) said += ' '; const c0 = said.length; said += sayWord(w); words.push({ w, c0, c1: said.length }); });
    lines.push({ a, b: said.length, words });
  }
  // a request takes ~5k (v3) / 10k characters: longer scripts go in parts, split at line ends
  const max = /v3/.test(V.model || '') ? 2800 : 4500, parts = [];
  lines.forEach(L => { const p = parts.at(-1); if (!p || L.b - p.a > max) parts.push({ a: L.a, b: L.b }); else p.b = L.b; });
  const sig = JSON.stringify(['eleven', said, V]); let h = 0; for (const ch of sig) h = (Math.imul(h, 31) + ch.codePointAt(0)) | 0;
  const f = path.join(dir, `el${(h >>> 0).toString(36)}.json`);
  let take;
  if (fs.existsSync(f)) take = JSON.parse(fs.readFileSync(f, 'utf8'));
  else {
    if (!key) throw new Error('no ElevenLabs key (ELEVENLABS_API_KEY or pokemon-arena/.env)');
    const all = [], start = new Array(said.length).fill(-1), end = new Array(said.length).fill(-1); let off = 0, cost = 0;
    for (const p of parts) {
      const text = said.slice(p.a, p.b);
      const r = await elevenSpeak(key, text, V, { prev: said.slice(Math.max(0, p.a - 400), p.a).trim(), next: said.slice(p.b, p.b + 400).trim() });
      cost += r.cost;
      if (r.start.length === text.length) for (let i = 0; i < text.length; i++) { start[p.a + i] = off + r.start[i]; end[p.a + i] = off + r.end[i]; }
      else log?.(`  (alignment gave ${r.start.length} characters for ${text.length}: those words are spread by position)`);
      all.push(r.s); off += r.s.length / SR;
      if (p !== parts.at(-1)) { all.push(new Float32Array(Math.round(SR * 0.35))); off += 0.35; }   // a breath between two parts
    }
    const s = new Float32Array(all.reduce((x, c) => x + c.length, 0)); { let o = 0; for (const c of all) { s.set(c, o); o += c.length; } }
    take = { rate: SR, start, end, cost, wav: writeWav(s, SR).toString('base64') };
    fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(f, JSON.stringify(take));
    log?.(`  ElevenLabs: ${said.length} characters in ${parts.length} request(s), ${cost || '?'} credits`);
  }
  let { s } = readWav(Buffer.from(take.wav, 'base64')); const rate = take.rate, dur0 = s.length / rate;
  // characters without a time get one from their position between timed neighbours
  const st = take.start.slice(), en = take.end.slice();
  for (let i = 0; i < st.length; i++) if (st[i] < 0) { let j = i; while (j < st.length && st[j] < 0) j++; const t0 = i ? en[i - 1] : 0, t1 = j < st.length ? st[j] : dur0; for (let k = i; k < j; k++) { st[k] = t0 + (t1 - t0) * (k - i) / (j - i); en[k] = t0 + (t1 - t0) * (k - i + 1) / (j - i); } i = j; }
  // the line edges: the middle of the gap between one line's last sound and the next line's first
  // (ElevenLabs stretches a line's last character over the pause after it, so the cut is snapped to the real silence:
  //  the middle of the longest quiet run between the last character's start and the next line's first sound)
  const hop0 = Math.round(rate * 0.01), nF0 = Math.floor(s.length / hop0), db0 = new Float32Array(nF0);
  for (let i = 0; i < nF0; i++) { let e = 0; for (let k = 0; k < hop0; k++) e += s[i * hop0 + k] ** 2; db0[i] = 10 * Math.log10(e / hop0 + 1e-10); }
  const thr0 = [...db0].sort((x, y) => x - y)[Math.floor(nF0 * 0.95)] - 34;
  const snap = (t0, t1) => {
    const f0 = Math.max(0, Math.floor(t0 * 100)), f1 = Math.min(nF0, Math.ceil(t1 * 100)); let best = null, a = -1;
    for (let i = f0; i <= f1; i++) { const q = i < f1 && db0[i] < thr0; if (q && a < 0) a = i; if (!q && a >= 0) { if (!best || i - a > best[1] - best[0]) best = [a, i]; a = -1; } }
    if (best) return (best[0] + best[1]) / 200;
    let m = f0; for (let i = f0; i < f1; i++) if (db0[i] < db0[m]) m = i; return (m + 0.5) / 100;
  };
  const cut = [0]; for (let i = 0; i < lines.length - 1; i++) cut.push(snap(st[lines[i].b - 1], st[lines[i + 1].a] + 0.04)); cut.push(dur0);
  // tighten the long silences; a time map (old -> new) keeps the word times right
  const map = [];
  if (tighten > 0) {
    const hop = Math.round(rate * 0.01), nF = Math.floor(s.length / hop), db = new Float32Array(nF);
    for (let i = 0; i < nF; i++) { let e = 0; for (let k = 0; k < hop; k++) e += s[i * hop + k] ** 2; db[i] = 10 * Math.log10(e / hop + 1e-10); }
    const so = [...db].sort((x, y) => x - y), thr = so[Math.floor(nF * 0.95)] - 34, keep = []; let pos = 0, a = -1;
    for (let i = 0; i <= nF; i++) {
      const q = i < nF && db[i] < thr; if (q && a < 0) a = i;
      if (!q && a >= 0) { const len = (i - a) * 0.01; if (a > 0 && i < nF && len > 0.3) { const cs = Math.round((len - (0.3 + (len - 0.3) * (1 - tighten))) * rate), mid = Math.round((a + i) / 2 * hop); keep.push([pos, mid - (cs >> 1)]); pos = mid + cs - (cs >> 1); } a = -1; }
    }
    keep.push([pos, s.length]);
    const out = new Float32Array(keep.reduce((x, [p, q]) => x + (q - p), 0)); let o = 0;
    for (const [p, q] of keep) { map.push([p / rate, o / rate]); out.set(s.subarray(p, q), o); const F = Math.min(48, (q - p) >> 1); for (let i = 0; i < F && o > 0; i++) { out[o + i] *= i / F; out[o - 1 - i] *= i / F; } o += q - p; map.push([q / rate, o / rate]); }
    s = out;
  }
  const T = t => { if (!map.length) return t; for (let i = 0; i < map.length; i += 2) { const [a0, b0] = map[i], [a1] = map[i + 1]; if (t <= a1) return t < a0 ? b0 : b0 + (t - a0); } return s.length / rate; };
  const edges = cut.map(t => Math.round(T(t) * rate)); edges[edges.length - 1] = s.length;
  // only a little air before the first word and after the last
  edges[0] = Math.max(0, Math.round((T(st[lines[0].a]) - 0.06) * rate)); edges[edges.length - 1] = Math.min(s.length, Math.round((T(en[lines.at(-1).b - 1]) + 0.25) * rate));
  return lines.map((L, k) => {
    const a = edges[k], b = edges[k + 1], piece = s.slice(a, b), F = Math.min(96, piece.length >> 1);
    if (k === 0) for (let i = 0; i < F; i++) piece[i] *= i / F;
    if (k === lines.length - 1) for (let i = 0; i < F; i++) piece[piece.length - 1 - i] *= i / F;
    const words = L.words.map(w => { const t0 = T(st[w.c0]) - a / rate, t1 = T(en[w.c1 - 1]) - a / rate; return { w: w.w, t: Math.max(0, +t0.toFixed(3)), d: Math.max(0.05, +(t1 - t0).toFixed(3)) }; });
    return { wav: writeWav(piece, rate), words, phrases: [said.slice(L.a, L.b)] };
  });
}
