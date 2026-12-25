// All sound is made on the spot with Web Audio: engine, effects and a tune per stage.
import { rnd } from './models.js';
let A, out, mus, eng, noise, song = null, next = 0, step = 0;
export const sound = {
  on: true,
  start() { if (A) { A.resume(); return; } const C = self.AudioContext || self.webkitAudioContext; if (!C) return; try { A = new C(); } catch { return; }
    out = A.createGain(); const cmp = A.createDynamicsCompressor(); out.connect(cmp); cmp.connect(A.destination); out.gain.value = this.on ? .7 : 0; mus = A.createGain(); mus.gain.value = .32; mus.connect(out);
    const b = noise = A.createBuffer(1, A.sampleRate, A.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const o = A.createOscillator(), o2 = A.createOscillator(), f = A.createBiquadFilter(), g = A.createGain(); o.type = 'sawtooth'; o2.type = 'square'; f.type = 'lowpass'; f.frequency.value = 500; g.gain.value = 0; o.connect(f); o2.connect(f); f.connect(g); g.connect(out); o.start(); o2.start(); eng = { o, o2, f, g }; A.resume(); },
  set(v) { this.on = v; if (A) out.gain.setTargetAtTime(v ? .7 : 0, A.currentTime, .05); },
  engine(r, vol) { if (!A) return; const t = A.currentTime, h = 48 + r * 95; eng.o.frequency.setTargetAtTime(h, t, .06); eng.o2.frequency.setTargetAtTime(h * .5, t, .06); eng.f.frequency.setTargetAtTime(260 + r * 900, t, .08); eng.g.gain.setTargetAtTime(vol * .09, t, .08); },
  tone(f0, f1, len, type = 'square', v = .2, at = 0, to = out) { if (!A) return; const t = A.currentTime + at, o = A.createOscillator(), g = A.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + len); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g); g.connect(to); o.start(t); o.stop(t + len + .02); },
  hiss(len, f, v = .2, at = 0, to = out, type = 'bandpass') { if (!A) return; const t = A.currentTime + at, s = A.createBufferSource(), q = A.createBiquadFilter(), g = A.createGain(); s.buffer = noise; q.type = type; q.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + len); s.connect(q); q.connect(g); g.connect(to); s.start(t, Math.random() * .5); s.stop(t + len); },
  fx(n) { if (!A) return; const s = this; ({
    beep: () => s.tone(440, 440, .25, 'square', .16), go: () => s.tone(880, 880, .6, 'square', .18), click: () => s.tone(520, 780, .08, 'square', .1),
    boost: () => { s.tone(180, 900, .45, 'sawtooth', .16); s.hiss(.5, 1400, .25); }, hop: () => s.tone(260, 420, .1, 'square', .08), charge: () => s.tone(700, 1200, .1, 'square', .08),
    box: () => [0, 4, 7, 12].forEach((k, i) => s.tone(523 * 2 ** (k / 12), 523 * 2 ** (k / 12), .1, 'square', .1, i * .05)), got: () => s.tone(988, 1318, .18, 'square', .12),
    hit: () => { s.tone(500, 60, .6, 'sawtooth', .25); s.hiss(.3, 700, .4); }, bump: () => { s.tone(150, 60, .15, 'square', .2); s.hiss(.08, 500, .3); }, shoot: () => { s.tone(900, 200, .3, 'sawtooth', .14); s.hiss(.2, 2200, .15); },
    drop: () => s.tone(400, 120, .2, 'sine', .3), shield: () => { s.tone(400, 1200, .4, 'sine', .25); s.tone(600, 1800, .4, 'sine', .12, .06); }, storm: () => { s.hiss(1.1, 300, .8, 0, out, 'lowpass'); s.tone(1800, 60, .5, 'sawtooth', .2); },
    fall: () => s.tone(900, 90, .9, 'sine', .25), lap: () => [0, 7, 12].forEach((k, i) => s.tone(660 * 2 ** (k / 12), 660 * 2 ** (k / 12), .14, 'square', .13, i * .1)), win: () => [0, 4, 7, 12, 7, 12, 16].forEach((k, i) => s.tone(523 * 2 ** (k / 12), 523 * 2 ** (k / 12), .24, 'square', .14, i * .13)),
  })[n]?.(); },
  play(m, seed) { if (!m) { song = null; return; } const R = rnd(seed), lead = []; let p = 4; for (let i = 0; i < 64; i++) { p += [-2, -1, -1, 1, 1, 2][R() * 6 | 0]; if (p < 0) p = 2; if (p > 11) p = 8; lead.push(i % 4 === 0 || R() < .42 ? p : null); } for (let i = 32; i < 48; i++) lead[i] = lead[i - 32]; song = { m, lead, fast: 1 }; step = 0; next = A ? A.currentTime + .1 : 0; },
  hurry() { if (song) song.fast = 1.16; },
  tick() { if (!A || !song || A.state !== 'running') return; const { m, lead, fast } = song, S = m.minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11], N = (q, o) => 440 * 2 ** ((m.root + S[(q % 7 + 7) % 7] + 12 * (Math.floor(q / 7) + o) - 69) / 12), dt = 60 / m.bpm / 4 / fast;
    if (next < A.currentTime - .3) next = A.currentTime + .05;
    while (next < A.currentTime + .15) { const at = next - A.currentTime, i = step % 128, b = i % 16, c = m.ch[Math.floor(i / 16) % 4];
      if (b % 4 === 0 || b === 6 || b === 14) this.tone(N(c, -2), N(c, -2), dt * 1.7, 'triangle', .5, at, mus);
      if (b % 4 === 2) for (const q of [0, 2, 4]) this.tone(N(c + q, 0), N(c + q, 0), dt * 1.2, 'triangle', .1, at, mus);
      if (i % 2 === 0) { const l = lead[i / 2]; if (l != null) { let q = l; if (b === 0) q = c + [0, 2, 4][l % 3]; this.tone(N(q, 1), N(q, 1), dt * 2.6, m.wave, m.wave === 'triangle' ? .3 : .11, at, mus); } }
      if (b % 8 === 0) this.tone(150, 45, .14, 'sine', .7, at, mus); if (b % 8 === 4) this.hiss(.12, 1800, .4, at, mus); if (b % 2 === 0) this.hiss(.03, 8000, .16, at, mus, 'highpass'); next += dt; step++; } },
  hush(v) { if (A) mus.gain.setTargetAtTime(v ? .1 : .32, A.currentTime, .1); }
};
