/* LAST TRUCK OUT: all sound is synthesised, no audio files. */
const Sound = (() => {
  let ac, out, fireG, engG, engO, musG, on = true, heat = .3, nextN = 0, beat = 0, sight = 0;
  try { on = localStorage.getItem('lto-sound') !== '0'; } catch (e) {}
  const noise = () => { const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; l = (l + .03 * w) / 1.03; d[i] = l * 3 + (Math.random() < .0009 ? w * 1.4 : 0); } return b; };
  let nb;
  function start() {
    if (ac) { ac.state === 'suspended' && ac.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C();
    const comp = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = on ? .8 : 0; out.connect(comp); comp.connect(ac.destination); nb = noise();
    const f = ac.createBufferSource(); f.buffer = nb; f.loop = true; const fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 1700; fireG = ac.createGain(); fireG.gain.value = .12; f.connect(fl).connect(fireG).connect(out); f.start();
    engO = ac.createOscillator(); engO.type = 'sawtooth'; engO.frequency.value = 38; const e2 = ac.createOscillator(); e2.type = 'square'; e2.frequency.value = 19.4; const el = ac.createBiquadFilter(); el.type = 'lowpass'; el.frequency.value = 170; engG = ac.createGain(); engG.gain.value = .05; engO.connect(el); e2.connect(el); el.connect(engG).connect(out); engO.start(); e2.start();
    musG = ac.createGain(); musG.gain.value = .5; const dl = ac.createDelay(1), fb = ac.createGain(); dl.delayTime.value = .42; fb.gain.value = .42; musG.connect(out); musG.connect(dl); dl.connect(fb).connect(dl); fb.connect(out); nextN = ac.currentTime + .2;
  }
  const tone = (f, t, d, v, type = 'sine', to = out, f2) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.02, d / 4)); g.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(g).connect(to); o.start(t); o.stop(t + d + .05); };
  const hiss = (d, v, f, f2, type = 'bandpass') => { const t = ac.currentTime, s = ac.createBufferSource(), g = ac.createGain(), q = ac.createBiquadFilter(); s.buffer = nb; s.loop = true; q.type = type; q.frequency.setValueAtTime(f, t); q.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(q).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + d); };
  const N = n => 440 * Math.pow(2, (n - 69) / 12);
  const CH = [[45, 60, 64, 67, 71], [41, 57, 60, 64, 67], [48, 55, 60, 64, 71], [43, 55, 59, 62, 69]], MEL = [76, 0, 74, 71, 0, 72, 0, 67, 76, 0, 79, 78, 0, 74, 0, 71];
  let mode = 'calm';
  function tick() { // slow piano-like music; quicker pulse while driving
    if (!ac || ac.state !== 'running') return; const step = mode === 'drive' ? .21 : .46;
    while (nextN < ac.currentTime + .25) { const c = CH[(beat >> 4) % 4], k = beat % 16;
      if (mode === 'drive') { if (k % 2 === 0) tone(N(c[0] - (k % 8 ? 0 : 12)), nextN, .22, .16, 'triangle', musG); if (k % 4 === 2) tone(N(c[1 + (k >> 2) % 4]), nextN, .3, .07, 'triangle', musG); if (k % 8 === 0) tone(90, nextN, .16, .3, 'sine', out, 38); }
      else { if (k === 0) for (const n of c) tone(N(n), nextN, 6.5, .035, 'sine', musG); if (k % 2 === 0) tone(N(c[1 + (k / 2 * 3) % 4]), nextN, 1.8, .045, 'triangle', musG); const m = MEL[(beat >> 1) % 16]; if (m && k % 2 === 0 && (beat >> 5) % 2) tone(N(m), nextN, 2.4, .06, 'sine', musG); }
      beat++; nextN += step; } if (nextN < ac.currentTime) nextN = ac.currentTime + .05; }
  setInterval(tick, 90);
  const fx = {
    tap: t => tone(520, t, .06, .1, 'square'), ask: t => { tone(420, t, .09, .1, 'triangle'); tone(560, t + .09, .12, .1, 'triangle'); },
    sight: t => { [74, 81, 86, 93].forEach((n, i) => tone(N(n), t + i * .07, 1.6, .09)); hiss(1.1, .12, 700, 5200); }, good: t => [72, 76, 79, 84].forEach((n, i) => tone(N(n), t + i * .06, 1.1, .08)),
    bad: t => { [38, 44, 45].forEach(n => tone(N(n), t, 1.7, .13, 'sawtooth')); tone(120, t, 1, .3, 'sine', out, 34); }, board: t => { tone(150, t, .16, .5, 'sine', out, 50); tone(95, t + .2, .16, .4, 'sine', out, 45); }, stamp: t => { tone(180, t, .1, .45, 'square', out, 60); hiss(.08, .3, 900, 300); },
    leave: t => { tone(N(64), t, .8, .09, 'triangle'); tone(N(59), t + .22, 1.3, .09, 'triangle'); }, cash: t => { tone(1320, t, .07, .09, 'square'); tone(1760, t + .07, .2, .09, 'square'); }, water: () => hiss(.26, .4, 2400, 900), douse: () => hiss(.5, .5, 5200, 1500, 'highpass'),
    hit: t => { tone(130, t, .5, .7, 'sine', out, 30); hiss(.5, .8, 700, 120, 'lowpass'); }, radio: t => { hiss(.18, .35, 2600, 1900); tone(1150, t + .12, .06, .06, 'square'); }, cheer: t => { hiss(1.5, .5, 1500, 2300); for (let i = 0; i < 26; i++) tone(900 + Math.random() * 900, t + Math.random() * 1.1, .03, .05, 'square'); }, dry: t => tone(170, t, .06, .1, 'square') };
  return { start, play(n) { if (ac && on) fx[n](ac.currentTime); }, set mode(m) { mode = m; }, level(h, sp) { if (!ac) return; const t = ac.currentTime; fireG.gain.setTargetAtTime(.1 + h * .3, t, .3); engG.gain.setTargetAtTime(.045 + sp * .13, t, .3); engO.frequency.setTargetAtTime(38 + sp * 34, t, .5); },
    toggle() { on = !on; start(); if (out) out.gain.value = on ? .8 : 0; try { localStorage.setItem('lto-sound', on ? '1' : '0'); } catch (e) {} return on; }, get on() { return on; }, hush(h) { if (ac) h ? ac.suspend() : ac.resume(); } };
})();
