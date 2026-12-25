import * as T from 'three';
import { RACERS, MAT, Builder, makeKart } from './models.js';
import { STAGES, Track, buildStage } from './stages.js';
import { sound } from './sound.js';

const $ = id => document.getElementById(id), clamp = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t;
const wrap = a => { a = (a + Math.PI) % (2 * Math.PI); return a < 0 ? a + Math.PI : a - Math.PI; };
const LAPS = 3, PTS = [10, 8, 6, 5, 4, 3, 2, 1], ORD = ['st', 'nd', 'rd', 'th', 'th', 'th', 'th', 'th'];
// top speed, how good rivals are, how hard they rubber-band, do track edges open up in space
const SPEEDS = [{ n: 'Easy', v: 27, ai: .85, rb: .05, open: 0 }, { n: 'Medium', v: 32, ai: .925, rb: .06, open: 1 }, { n: 'Hard', v: 37, ai: .985, rb: .07, open: 1 }];
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('grumble.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('grumble.' + k, JSON.stringify(v)); } catch { } } };
const isTouch = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;

// ---------- renderer
const R = new T.WebGLRenderer({ canvas: $('gl'), antialias: true, powerPreference: 'high-performance' });
let ratio = Math.min(devicePixelRatio || 1, isTouch ? 1.6 : 2); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(66, 1, .3, 1500), kartsG = new T.Group(), fxG = new T.Group(); scene.add(kartsG, fxG);
function size() { R.setPixelRatio(ratio); R.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); } addEventListener('resize', size); size();

// ---------- particles: one pool for dust, sparks, flames and smoke
const PN = 700, pp = { p: new Float32Array(PN * 3), c: new Float32Array(PN * 4), s: new Float32Array(PN), v: new Float32Array(PN * 3), l: new Float32Array(PN), L: new Float32Array(PN), z: new Float32Array(PN), g: new Float32Array(PN), k: 0 };
const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pp.p, 3)); pg.setAttribute('col', new T.BufferAttribute(pp.c, 4)); pg.setAttribute('size', new T.BufferAttribute(pp.s, 1));
const pm = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { h: { value: 600 } }, vertexShader: 'attribute vec4 col;attribute float size;uniform float h;varying vec4 c;void main(){c=col;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(size*h/max(.1,-m.z),220.);}', fragmentShader: 'varying vec4 c;void main(){float r=length(gl_PointCoord-.5);if(r>.5||c.a<.01)discard;gl_FragColor=vec4(c.rgb,c.a*smoothstep(.5,.3,r));\n#include <colorspace_fragment>\n}' });
const points = new T.Points(pg, pm); points.frustumCulled = false; scene.add(points); const PC = new T.Color();
function puff(x, y, z, vx, vy, vz, col, size, life, grav = 0) { const i = pp.k = (pp.k + 1) % PN, a = i * 3; PC.set(col); pp.p.set([x, y, z], a); pp.v.set([vx, vy, vz], a); pp.c.set([PC.r, PC.g, PC.b, 1], i * 4); pp.z[i] = size; pp.l[i] = pp.L[i] = life; pp.g[i] = grav; }
const J = a => (Math.random() - .5) * a;
function burst(x, y, z, cols, n = 24, v = 12, size = .7) { for (let i = 0; i < n; i++) puff(x, y + 1, z, J(v), Math.random() * v * .7, J(v), cols[i % cols.length], size * (.5 + Math.random()), .5 + Math.random() * .5, 14); }
function stepPuffs(dt) { for (let i = 0; i < PN; i++) if (pp.l[i] > 0) { const a = i * 3, f = (pp.l[i] -= dt) / pp.L[i]; pp.v[a + 1] -= pp.g[i] * dt; for (let j = 0; j < 3; j++) pp.p[a + j] += pp.v[a + j] * dt; pp.c[i * 4 + 3] = Math.max(0, f); pp.s[i] = f <= 0 ? 0 : pp.z[i] * (1.5 - f * .5); } for (const k in pg.attributes) pg.attributes[k].needsUpdate = true; }

// ---------- items
const ITEMS = {
  pepper: { n: 'Dragon pepper', svg: '<path d="M22 30Q50 18 78 34 82 74 30 92 58 66 22 30" fill="#ff4f3a"/><path d="M34 34Q52 30 64 38" stroke="#ffb09a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M50 28Q48 12 62 8" stroke="#3fa34a" stroke-width="9" fill="none" stroke-linecap="round"/>' },
  triple: { n: 'Triple pepper', svg: '<g fill="#ff4f3a"><path d="M8 34q20-8 32 2 2 30-28 42 14-22-4-44"/><path d="M34 22q20-8 32 2 2 30-28 42 14-22-4-44"/><path d="M60 38q20-8 32 2 2 30-28 42 14-22-4-44"/></g><path d="M24 30l4-14M50 18l4-14M76 34l4-14" stroke="#3fa34a" stroke-width="7" stroke-linecap="round"/>' },
  fire: { n: 'Fireball', svg: '<path d="M50 4Q86 36 82 62A32 32 0 0 1 18 62Q18 44 32 32 34 44 42 44 40 22 50 4" fill="#ff6a1a"/><path d="M50 44Q68 58 64 74A15 15 0 0 1 36 74Q36 60 50 44" fill="#ffe04d"/>' },
  ghost: { n: 'Seeker ghost', svg: '<path d="M18 90V46a32 32 0 0 1 64 0v44L70 80 60 90 50 80 40 90 30 80z" fill="#a9c8ff"/><ellipse cx="39" cy="46" rx="6" ry="9" fill="#1d1233"/><ellipse cx="61" cy="46" rx="6" ry="9" fill="#1d1233"/><ellipse cx="50" cy="65" rx="6" ry="7" fill="#1d1233"/>' },
  slime: { n: 'Slime puddle', svg: '<path d="M10 70Q4 54 22 52 24 34 42 42 52 20 66 40 84 38 82 54 98 60 88 72 74 88 48 84 20 88 10 70" fill="#6fd12f"/><circle cx="38" cy="58" r="8" fill="#c9f58a"/><circle cx="62" cy="66" r="5" fill="#c9f58a"/>' },
  shield: { n: 'Moon bubble', svg: '<circle cx="50" cy="50" r="42" fill="#6cc4ff"/><circle cx="50" cy="50" r="42" fill="none" stroke="#d8f1ff" stroke-width="7"/><path d="M60 24a28 28 0 1 0 12 42 24 24 0 0 1-12-42" fill="#fff6c8"/>' },
  storm: { n: 'Thunderstorm', svg: '<path d="M14 46a16 16 0 0 1 16-18 22 22 0 0 1 42 2 14 14 0 0 1 4 28H26a12 12 0 0 1-12-12" fill="#8d86b8"/><path d="M52 44L34 72h14l-6 24 26-34H53l8-18z" fill="#ffd23f"/>' },
};
const icon = k => k ? `<svg class="it" viewBox="0 0 100 100">${ITEMS[k].svg}</svg>` : '';
const ODDS = [{ slime: 5, shield: 4, fire: 2, pepper: 1 }, { fire: 5, pepper: 3, slime: 3, shield: 3, ghost: 2 }, { pepper: 4, ghost: 5, fire: 3, shield: 2, triple: 2 }, { triple: 5, ghost: 3, storm: 3, pepper: 3 }];
const roll = place => { const o = ODDS[clamp(Math.floor((place - 1) / 2), 0, 3)]; let t = 0; for (const k in o) t += o[k]; t *= Math.random(); for (const k in o) if ((t -= o[k]) <= 0) return k; return 'pepper'; };

// ---------- race state
let S = null, karts = [], me = null, boxes = [], shots = [], traps = [], G = { mode: 'load' }, clock = 0, shake = 0;
const input = { left: 0, right: 0, gas: 0, brake: 0, drift: 0, stick: 0, item: 0 };
const save = { racer: store.get('racer', 0), speed: store.get('speed', 1), stage: 0, best: store.get('best', {}) };
const boxGeo = new T.OctahedronGeometry(1.15), boxMat = new T.MeshPhongMaterial({ color: 0xffd23f, emissive: 0xb0307a, transparent: true, opacity: .78, shininess: 120, flatShading: true }), coreGeo = new T.IcosahedronGeometry(.5), coreMat = new T.MeshBasicMaterial({ color: 0xffffff });
const trapB = new Builder().s(1.5, 0x6fd12f, 0, .02, 0, 1.2, .16, 1).s(.9, 0x8ae04a, 1, .02, .7, 1, .16, 1).s(.5, 0xc9f58a, -.3, .2, .2, 1, .4, 1).geos().lit;
const fireB = (() => { const b = new Builder(); b.glow = true; return b.s(.75, 0xff6a1a, 0, .9, 0).s(.5, 0xffe04d, 0, 1.1, .35).geos().glow; })();
const ghostB = (() => { const b = new Builder(); b.glow = true; return b.s(.75, 0xb4d0ff, 0, 1.3, 0).c(.75, .3, 1.3, 0xb4d0ff, 0, 1, -.6, Math.PI / 2 - .3).s(.15, 0x1d1233, -.28, 1.45, .65).s(.15, 0x1d1233, .28, 1.45, .65).geos().glow; })();

function loadStage(k) { if (S?.k === k) return; if (S) { scene.remove(S.g); S.dispose(); } S = buildStage(k, R); scene.add(S.g); scene.background = S.sky.texture; scene.fog = S.fog; drawMap(); }

function newKart(r, human, slot) {
  const m = makeKart(RACERS[r]), st = RACERS[r].st; kartsG.add(m.g);
  return { r, m, human, slot, x: 0, y: 0, z: 0, i: 0, s: 0, lat: 0, h: 0, ma: 0, v: 0, vy: 0, air: 0, steer: 0, prog: 0, lap: 0, dd: 0, ch: 0, lvl: 0, boost: 0, spin: 0, inv: 0, small: 0, shield: 0, item: null, cnt: 0, rolling: 0, aiT: 0, lane: 0, laneT: 0, done: 0, time: 0, laps: [], place: slot + 1, safe: 0, fall: 0, yaw: 0, slip: 0, hop: 0, stuck: 0, trick: 0,
    top: 1 + (st[0] - 3) * .018, acc: 17 + st[1] * 3, turn: 1.32 + st[2] * .05, wt: .6 + st[3] * .22, skill: Math.random() };
}
function startRace(k, o = {}) {
  loadStage(k); for (const q of karts) kartsG.remove(q.m.g); fxG.clear(); shots = []; traps = []; boxes = []; karts = []; clock = 0;
  const tr = S.tr, demo = !!o.demo, others = RACERS.map((_, i) => i).filter(i => i !== save.racer);
  const order = demo ? RACERS.map((_, i) => i) : o.grid ? o.grid : [...others.sort(() => Math.random() - .5), save.racer];
  order.forEach((r, i) => { const q = newKart(r, !demo && r === save.racer, i), s = -5 - i * 3.6; q.i = tr.w(Math.round(s / tr.st)); const p = tr.at(q.i, i % 2 ? 3 : -3); q.x = p.x; q.z = p.z; q.y = p.y; q.h = q.ma = tr.head(q.i); q.prog = s; tr.project(q); q.lane = i % 2 ? 3 : -3; karts.push(q); if (q.human) me = q; });
  if (demo) me = null;
  for (const f of S.d.items) for (const l of [-5, -1.7, 1.7, 5]) { const i = Math.round(f * tr.n), g = new T.Group(); g.add(new T.Mesh(boxGeo, boxMat), new T.Mesh(coreGeo, coreMat)); tr.at(i, l, 1.5, g.position); fxG.add(g); boxes.push({ g, x: g.position.x, y: g.position.y, z: g.position.z, t: 0 }); }
  G.mode = demo ? 'demo' : 'count'; G.t = demo ? 0 : -4.2; G.beep = 4; G.ended = 0; G.k = k; G.rocket = 0; G.camH = karts[0].h; G.camY = null; shake = 0;
  if (demo) for (const q of karts) q.v = 20;
  sound.play(demo ? null : S.d.music, 11 + k * 7); sound.hush(0);
  $('hud').hidden = demo; $('touch').hidden = demo || !isTouch; document.body.classList.toggle('touch', isTouch); hudCache = {}; say(''); $('note').textContent = '';
  if (!demo) showItem();
}

// ---------- driving. The same rules move the player and the rivals.
function hurt(q, t = 1.15) { if (q.inv > 0 || q.spin > 0 || q.fall) return false; if (q.shield > 0) { q.shield = 0; q.inv = .8; burst(q.x, q.y, q.z, [0x9fd8ff, 0xffffff]); if (q.human) sound.fx('shield'); return false; } q.spin = t; q.spinL = t; q.dd = 0; q.ch = 0; q.boost = 0; burst(q.x, q.y, q.z, [0xffd23f, 0xff5f45, 0xffffff]); if (q.human) { sound.fx('hit'); shake = .5; navigator.vibrate?.(60); } return true; }
function boost(q, t) { q.boost = Math.max(q.boost, t); if (q.human) sound.fx('boost'); }
function useItem(q) {
  if (!q.item || q.rolling > 0 || q.spin > 0 || q.fall) return; const k = q.item, f = { x: Math.sin(q.ma), z: Math.cos(q.ma) }; if (k === 'triple' && --q.cnt > 0) { boost(q, 1.1); if (q.human) showItem(); return; }
  q.item = null;
  if (k === 'pepper' || k === 'triple') boost(q, 1.3);
  if (k === 'shield') { q.shield = 9; if (q.human) sound.fx('shield'); }
  if (k === 'slime') { const m = new T.Mesh(trapB, MAT.kart), o = { x: q.x - f.x * 3.4, z: q.z - f.z * 3.4, i: q.i }; S.tr.project(o); if (!S.tr.gap[o.i]) { m.position.set(o.x, S.tr.ground(o.s, o.i) + .05, o.z); fxG.add(m); traps.push({ m, x: o.x, z: o.z, y: m.position.y, t: 45 }); } if (q.human) sound.fx('drop'); }
  if (k === 'fire' || k === 'ghost') { const m = new T.Mesh(k === 'fire' ? fireB : ghostB, MAT.glow), tgt = k === 'ghost' ? karts.filter(o => o !== q && !o.done && o.place < q.place).sort((a, b) => b.place - a.place)[0] : null; fxG.add(m); shots.push({ m, k, own: q, tgt, x: q.x + f.x * 3, z: q.z + f.z * 3, y: q.y, i: q.i, h: q.ma, v: Math.max(q.v + 18, 50), t: k === 'fire' ? 4 : 9, a: 0 }); if (q.human) sound.fx('shoot'); }
  if (k === 'storm') { for (const o of karts) if (o !== q && o.place < q.place && !o.done && hurt(o, .7)) o.small = 4; $('gl').animate?.([{ filter: 'brightness(1.35)' }, { filter: 'none' }], 450); sound.fx('storm'); }
  if (q.human) showItem();
}

function drive(q, u, dt) {
  const tr = S.tr, C = SPEEDS[G.cls ?? 1], V = C.v; for (const k of ['boost', 'spin', 'inv', 'small', 'shield', 'hop']) if (q[k] > 0) { q[k] -= dt; if (k === 'spin' && q.spin <= 0) q.inv = 1.6; }
  if (q.rolling > 0 && (q.rolling -= dt) <= 0) { q.item = roll(q.place); q.cnt = 3; q.aiT = .8 + Math.random() * 4; if (q.human) { sound.fx('got'); showItem(); } }
  if (q.fall) { q.fall -= dt; q.vy -= 26 * dt; q.y += q.vy * dt; q.x += Math.sin(q.ma) * q.v * dt * .6; q.z += Math.cos(q.ma) * q.v * dt * .6; if (q.fall <= 0) { q.fall = 0; let i = q.safe; if (tr.gap[tr.w(i + 6)] || tr.gap[tr.w(i + 14)] || tr.gap[i]) while (!tr.gap[i]) i = tr.w(i + 1); while (tr.gap[i]) i = tr.w(i + 1); i = tr.w(i + 3); const p = tr.at(i, 0), before = q.s; q.x = p.x; q.z = p.z; q.y = p.y + 4; q.i = i; q.vy = 0; q.v = 0; q.h = q.ma = tr.head(i); tr.project(q); q.prog += wrapS(q.s - before); q.inv = 1.8; q.air = .1; if (q.human) { G.camH = q.h; G.camY = null; } } return; }
  const iced = S.d.tunnel === 'ice' && tr.tun[q.i], lava = S.d.tunnel === 'lava' && tr.tun[q.i], off = Math.abs(q.lat) > tr.hw + .3 && !q.air;
  // speed
  let top = V * q.top * (q.mult || 1); if (q.small > 0) top *= .8; if (off && q.boost <= 0) top *= lava ? .42 : .58; if (q.boost > 0) top *= 1.34;
  if (lava && off) { if (Math.random() < .5) puff(q.x + J(2), q.y + .3, q.z + J(2), J(2), 5, J(2), 0xff7a1a, .8, .5); if (q.boost <= 0 && (q.burn = (q.burn || 0) + dt) > .7) { q.burn = 0; hurt(q); } } else q.burn = 0;
  if (q.spin > 0) q.v -= q.v * 2.6 * dt; else if (u.brake && !u.gas) q.v = Math.max(-8, q.v - (q.v > 0 ? 42 : 16) * dt); else if (u.gas) { if (q.v < top) q.v = Math.min(top, q.v + q.acc * (q.boost > 0 ? 3.4 : 1.05 - .72 * clamp(q.v / top, 0, 1)) * dt); else q.v = Math.max(top, q.v - (off ? 46 : 16) * dt); } else q.v -= Math.sign(q.v) * Math.min(Math.abs(q.v), 13 * dt);
  // steering and drifting
  const st = q.spin > 0 ? 0 : clamp(u.steer, -1, 1); q.steer += (st - q.steer) * Math.min(1, dt * 11);
  const press = u.drift && !q.wasD; q.wasD = u.drift;
  if (press && q.spin <= 0) { if (q.air > .12) { if (!q.trick) { q.trick = 1; q.trickT = 0; if (q.human) sound.fx('hop'); } } else if (q.v > V * .45) { q.hop = .22; if (q.human) sound.fx('hop'); } }
  if (u.drift && !q.dd && q.hop <= .08 && !q.air && Math.abs(st) > .25 && q.v > V * .5 && q.spin <= 0) { q.dd = Math.sign(st); q.ch = 0; q.lvl = 0; }
  if (q.dd) {
    q.ch += dt * (st * q.dd > .2 ? 1.25 : .7) * (off ? 0 : 1); const l = q.ch > 2.9 ? 3 : q.ch > 1.7 ? 2 : q.ch > .75 ? 1 : 0; if (l > q.lvl) { q.lvl = l; if (q.human) sound.fx('charge'); }
    if (!u.drift || q.v < V * .42 || q.spin > 0) { if (q.lvl && q.spin <= 0 && !u.drift) boost(q, [0, .55, 1.05, 1.7][q.lvl]); q.dd = 0; q.ch = 0; q.lvl = 0; }
  }
  const sp = clamp(Math.abs(q.v) / (V * .35), 0, 1) * Math.sign(q.v || 1), tn = q.turn * (V / 32) * (q.air ? .45 : 1);
  q.h -= (q.dd ? q.dd * (.98 + .55 * q.steer * q.dd) * tn * 1.0 : q.steer * tn * .98) * sp * dt;
  q.ma += wrap(q.h - q.ma) * Math.min(1, dt * (iced ? (q.dd ? 2.4 : 2.9) : q.dd ? 5 : 10));
  q.x += Math.sin(q.ma) * q.v * dt; q.z += Math.cos(q.ma) * q.v * dt;
  const s0 = q.s; tr.project(q); q.prog += wrapS(q.s - s0);
  // walls and edges
  const lim = tr.hw + tr.sh - 1.05, edge = tr.open[q.i] && C.open; if (Math.abs(q.lat) > lim && !edge && !tr.gap[q.i]) {
    const sg = Math.sign(q.lat), e = q.lat - lim * sg, th = tr.head(q.i), side = wrap(q.ma - th); q.x -= tr.rx[q.i] * e; q.z -= tr.rz[q.i] * e; q.lat = lim * sg; const hard = Math.abs(Math.sin(side));
    if (Math.sin(side) * -sg > 0) { const t2 = Math.cos(side) > 0 ? th : th + Math.PI; q.ma += wrap(t2 - q.ma) * .85; q.h += wrap(t2 - q.h) * Math.min(1, dt * 7 + hard * .25); if (hard > .22) { q.v *= 1 - hard * .55; if (q.human) { sound.fx('bump'); shake = Math.max(shake, hard * .3); } burst(q.x, q.y, q.z, [0xffffff, 0xffd23f], 6, 6, .4); } else q.v *= 1 - dt * .8; }
  }
  // up and down
  let gy = tr.ground(q.s, q.i); if (edge && Math.abs(q.lat) > tr.hw + tr.sh + .3) gy = -1e3;
  if (!q.air) { const slope = (gy - q.y) / dt; if (gy > q.y - .3 - Math.abs(q.v) * dt * .3) { q.vy = clamp(slope, -14, 14); q.y = gy; if (Math.abs(q.lat) < tr.hw && !tr.gap[q.i]) q.safe = q.i; } else { q.air = .01; } }
  if (q.air) { q.air += dt; q.vy -= (S.d.grav || 27) * dt; q.y += q.vy * dt; if (q.trick) q.trickT += dt; if (q.y <= gy && q.y > gy - 4) { q.y = gy; if (q.vy < -9) for (let i = 0; i < 8; i++) puff(q.x + J(2), q.y + .3, q.z + J(2), J(6), 2, J(6), 0xffffff, .7, .4); q.air = 0; q.vy = 0; if (q.trick) boost(q, .7); q.trick = 0; } else if (gy > -900 ? q.y < gy - 5 : q.y < tr.yAt(q.s) - 9) { q.fall = 1.1; q.trick = 0; q.dd = 0; q.air = 0; if (q.human) sound.fx('fall'); } }
  // boost pads, start line
  if (!q.air) for (const p of tr.pads) if (Math.abs(q.i - p.i) < 2 && Math.abs(q.lat - p.lat) < p.w + .6 && q.boost < .5) boost(q, .9);
  if (!q.air) for (const r of tr.ramps) if (q.s > r.s && q.s < r.s + r.len && q.boost < .4) q.boost = .6;
  const lap = Math.floor(q.prog / tr.L); if (lap > q.lap) { q.lap = lap; if (lap > 0) { q.laps.push(G.t - q.laps.reduce((a, b) => a + b, 0)); if (lap >= LAPS && !q.done) finish(q); else if (q.human && !q.done) { sound.fx('lap'); say(lap === LAPS - 1 ? 'Final lap!' : 'Lap ' + (lap + 1), 1.4); if (lap === LAPS - 1) sound.hurry(); } } }
}
const wrapS = d => { const L = S.tr.L; return d > L / 2 ? d - L : d < -L / 2 ? d + L : d; };

function brain(q, dt) {
  const tr = S.tr, C = SPEEDS[G.cls ?? 1]; q.laneT -= dt; if (q.laneT <= 0) { q.laneT = 1.5 + Math.random() * 3; q.lane = (Math.random() - .5) * tr.hw * 1.25; }
  const look = 5 + Math.round(Math.max(6, q.v) * .2), i = tr.w(q.i + look); let lane = q.lane; const cv = tr.cv[tr.w(q.i + look + 4)]; lane = clamp(lane + clamp(cv * 130, -4, 4), -tr.hw + 1.6, tr.hw - 1.6);
  if (tr.open[i] && C.open) lane *= .5;
  for (const t of traps) { const dx = t.x - q.x, dz = t.z - q.z, f = dx * Math.sin(q.ma) + dz * Math.cos(q.ma); if (f > 0 && f < 22) { const o = { x: t.x, z: t.z, i: tr.w(q.i + Math.round(f / tr.st)) }; tr.project(o, 6); if (Math.abs(o.lat - lane) < 3 && q.skill > .25) lane = o.lat + (o.lat > 0 ? -4 : 4); } }
  for (const m of S.movers) { const g = wrapS((m.i - q.i) * tr.st); if (g > 0 && g < 26 && q.skill > .3) { const o = { x: m.x, z: m.z, i: m.i }; tr.project(o, 2); if (Math.abs(o.lat - lane) < 3.2) lane = o.lat > 0 ? o.lat - 4.5 : o.lat + 4.5; } }
  const px = tr.x[i] + tr.rx[i] * lane, pz = tr.z[i] + tr.rz[i] * lane, e = wrap(Math.atan2(px - q.x, pz - q.z) - q.h);
  const lead = me && !me.done ? clamp((me.prog - q.prog) / 90, -1, 1) : 0; q.mult = (q.human ? .97 : C.ai + (q.skill - .5) * .06 - q.slot * .002) + lead * C.rb;
  if (q.item && q.rolling <= 0 && !q.done && (q.aiT -= dt) < 0) { const near = karts.some(o => o !== q && o.place === q.place - 1 && q.prog > o.prog - 45), tail = karts.some(o => o.place === q.place + 1 && o.prog > q.prog - 18), k = q.item; if ((k === 'fire' ? near : k === 'slime' ? tail : k === 'pepper' || k === 'triple' ? Math.abs(tr.cv[i]) < .012 && !(tr.open[i] && C.open) : true) || q.aiT < -9) { useItem(q); if (q.item) q.aiT = 1.5; } }
  q.stuck = Math.abs(q.v) < 3 && G.mode !== 'count' && !q.fall && q.spin <= 0 ? q.stuck + dt : 0; if (q.stuck > 1.5) { q.h = q.ma = tr.head(q.i); q.stuck = 0; }
  return { steer: clamp(-e * 3.2, -1, 1), gas: Math.abs(e) < 1.3 || q.v < 12, brake: Math.abs(e) > 1.3 && q.v > 12, drift: 0 };
}

function finish(q) { q.done = 1; q.time = G.t; if (!q.human) return; G.ended = G.t; const p = rank().indexOf(q) + 1; q.place = p; say(p === 1 ? 'You win!' : p + ORD[p - 1] + '!', 3); sound.fx('win'); $('touch').hidden = true; const key = G.k + '-' + G.cls; if (!save.best[key] || q.time < save.best[key]) { save.best[key] = q.time; store.set('best', save.best); $('note').textContent = 'New best time'; } }
const rank = () => [...karts].sort((a, b) => a.done && b.done ? a.time - b.time : a.done ? -1 : b.done ? 1 : b.prog - a.prog);

function step(dt) {
  G.t += dt; const tr = S.tr;
  if (G.mode === 'count') {
    const n = Math.ceil(-G.t); if (n < G.beep && n > 0 && n <= 3) { G.beep = n; say(n); sound.fx('beep'); }
    const push = input.gas || input.drift; if (push && !G.held) { G.held = 1; G.rocket = G.t; } if (!push) G.held = 0;
    if (G.t >= 0) { G.mode = 'race'; say('Go!', .9); sound.fx('go'); if (G.held && G.rocket > -1.35 && G.rocket < -.15) { boost(me, 1.4); me.v = 14; $('note').textContent = 'Rocket start'; noteT = 1.5; } for (const q of karts) if (!q.human && q.skill > .75) q.boost = .8; }
    return;
  }
  for (const q of karts) { let u; if (q.human && !q.done) { const st = clamp(input.right - input.left + input.stick, -1, 1); u = { steer: st, gas: isTouch && !input.kb ? !input.brake : input.gas, brake: input.brake, drift: input.drift }; q.mult = 1; if (input.item) { input.item = 0; useItem(q); } } else u = brain(q, dt); drive(q, u, dt); }
  // karts bump each other
  for (let a = 0; a < karts.length; a++) for (let b = a + 1; b < karts.length; b++) { const p = karts[a], q = karts[b]; if (p.fall || q.fall || Math.abs(p.y - q.y) > 2) continue; const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz); if (d < 2.3 && d > .01) { const o = 2.3 - d, w = q.wt / (p.wt + q.wt), nx = dx / d, nz = dz / d; p.x -= nx * o * w; p.z -= nz * o * w; q.x += nx * o * (1 - w); q.z += nz * o * (1 - w); const f = (Math.sin(p.ma) * nx + Math.cos(p.ma) * nz) * p.v - (Math.sin(q.ma) * nx + Math.cos(q.ma) * nz) * q.v; if (f > 3) { p.v -= f * w * .35; q.v += f * (1 - w) * .35; if (p.human || q.human) sound.fx('bump'); } if (p.shield > 0) hurt(q); if (q.shield > 0) hurt(p); } }
  // slipstream
  for (const q of karts) { let near = 0; if (!q.dd && q.v > 20) for (const o of karts) if (o !== q) { const g = o.prog - q.prog; if (g > 3 && g < 13 && Math.abs(o.lat - q.lat) < 1.8) near = 1; } q.slip = near ? q.slip + dt : Math.max(0, q.slip - dt * 2); if (q.slip > 1.5) { q.slip = 0; boost(q, .8); } }
  // item crystals
  for (const b of boxes) { if (b.t > 0) { b.t -= dt; b.g.visible = b.t <= 0; continue; } for (const q of karts) if (Math.abs(q.y - b.y + 1.5) < 3 && (q.x - b.x) ** 2 + (q.z - b.z) ** 2 < 5) { b.t = 3; b.g.visible = false; burst(b.x, b.y - 1, b.z, [0xffd23f, 0xff5fc4, 0x57f0ff], 14, 9, .5); if (!q.item && !(q.rolling > 0) && !q.done) { q.rolling = 1.2; if (q.human) sound.fx('box'); } break; } }
  for (const t of traps) { t.t -= dt; for (const q of karts) if (t.t > 0 && !q.air && Math.abs(q.y - t.y) < 2 && (q.x - t.x) ** 2 + (q.z - t.z) ** 2 < 4.2) { hurt(q); t.t = 0; } if (t.t <= 0) fxG.remove(t.m); } traps = traps.filter(t => t.t > 0);
  for (const s of shots) {
    s.t -= dt; s.a += dt; if (s.tgt) { const g = Math.hypot(s.tgt.x - s.x, s.tgt.z - s.z); let tx = s.tgt.x, tz = s.tgt.z; if (g > 18) { const i = tr.w(s.i + 7); tx = tr.x[i]; tz = tr.z[i]; } s.h += wrap(Math.atan2(tx - s.x, tz - s.z) - s.h) * Math.min(1, dt * 9); }
    s.x += Math.sin(s.h) * s.v * dt; s.z += Math.cos(s.h) * s.v * dt; tr.project(s); const l = tr.hw + tr.sh - .8; if (Math.abs(s.lat) > l) { const sg = Math.sign(s.lat), e = s.lat - l * sg; s.x -= tr.rx[s.i] * e; s.z -= tr.rz[s.i] * e; const th = tr.head(s.i); s.h = th - wrap(s.h - th); }
    s.y = tr.yAt(s.s); s.m.position.set(s.x, s.y, s.z); s.m.rotation.set(s.k === 'fire' ? clock * 14 : 0, s.h, 0); if (s.k === 'fire') { s.m.rotation.x = 0; s.m.position.y += Math.abs(Math.sin(s.a * 9)) * .7; } puff(s.x, s.y + .9, s.z, J(2), 1.5, J(2), s.k === 'fire' ? [0xff6a1a, 0xffd23f][Math.random() * 2 | 0] : 0xb4d0ff, .8, .35);
    for (const q of karts) if ((q !== s.own || s.a > .7) && Math.abs(q.y - s.y) < 3 && (q.x - s.x) ** 2 + (q.z - s.z) ** 2 < 4.6) { if (hurt(q) && s.own.human && q !== s.own) { $('note').textContent = 'You hit ' + RACERS[q.r].name.split(' ')[0]; noteT = 1.4; } s.t = 0; break; }
    if (s.t <= 0) { fxG.remove(s.m); burst(s.x, s.y, s.z, s.k === 'fire' ? [0xff6a1a, 0xffd23f] : [0xb4d0ff, 0xffffff], 12, 8, .5); }
  } shots = shots.filter(s => s.t > 0);
  for (const m of S.movers) for (const q of karts) if (Math.abs(q.y - m.y) < 2.4 && (q.x - m.x) ** 2 + (q.z - m.z) ** 2 < 5.4) hurt(q);
  rank().forEach((q, i) => q.place = i + 1);
}

// ---------- drawing karts and camera
const SPK = [0xffffff, 0x4fc3ff, 0xffa02e, 0xe45cff], UP = new T.Vector3(0, 1, 0), v1 = new T.Vector3(), look = new T.Vector3();
function pose(dt) {
  for (const q of karts) {
    const m = q.m, tr = S.tr, a = S.tr.yAt(q.s + 1.4), b = S.tr.yAt(q.s - 1.4); let pitch = q.air ? -clamp(q.vy * .035, -.5, .5) : -Math.atan2(a - b, 2.8); for (const r of tr.ramps) if (!q.air && q.s > r.s && q.s < r.s + r.len) pitch -= r.h / r.len;
    q.pitch = mix(q.pitch || 0, pitch * Math.cos(q.h - tr.head(q.i)), Math.min(1, dt * 12)); q.yaw = mix(q.yaw, q.dd ? -q.dd * .42 : -q.steer * .1, Math.min(1, dt * 9));
    m.g.position.set(q.x, q.y + (q.hop > 0 ? Math.sin(q.hop / .22 * Math.PI) * .7 : 0), q.z); m.g.rotation.set(0, q.h + q.yaw + (q.spin > 0 ? (1 - q.spin / q.spinL) * Math.PI * 4 : 0) + (q.trick ? Math.min(1, q.trickT / .45) * Math.PI * 2 : 0), 0);
    const sc = mix(m.g.scale.x, q.small > 0 ? .55 : 1, Math.min(1, dt * 8)); m.g.scale.setScalar(sc); m.g.visible = !(q.inv > 0 && q.spin <= 0 && Math.sin(clock * 38) > .4);
    m.body.rotation.set(q.pitch, 0, clamp((q.dd ? q.dd * .1 : 0) + q.steer * .06, -.2, .2)); m.body.position.y = q.v > 2 ? Math.sin(clock * 34 + q.r) * .018 : 0; m.drv.rotation.z = q.steer * .22; m.drv.scale.set(1.05, 1.05 + Math.sin(clock * 9 + q.r) * .02, 1.05); m.drv.position.y = .62;
    m.wheels.forEach((w, i) => { w.children[0].rotation.x += q.v * dt / .42; w.rotation.y = i < 2 ? -q.steer * .42 : 0; }); m.shield.visible = q.shield > 0 && (q.shield > 2 || Math.sin(clock * 20) > 0);
    // tyres, sparks and flames
    const back = (s, u = .3) => v1.set(s * .95, u, -1.3).applyAxisAngle(UP, m.g.rotation.y).add(m.g.position), near = !me || Math.hypot(q.x - me.x, q.z - me.z) < 60, n = dt * 60;
    if (!near || q.fall) continue;
    if (q.dd && !q.air && Math.random() < n * .9) for (const s of [-1, 1]) { back(s); puff(v1.x, v1.y, v1.z, J(5), 2 + Math.random() * 3, J(5), SPK[q.lvl], q.lvl ? .42 : .55, .28, q.lvl ? 9 : 0); }
    if (q.boost > 0) for (const s of [-.4, .4]) if (Math.random() < n) { back(s, .75); puff(v1.x, v1.y, v1.z, J(1.5) - Math.sin(q.ma) * 3, J(1.5), J(1.5) - Math.cos(q.ma) * 3, Math.random() < .5 ? 0xffd23f : 0xff5a1f, .75, .22); }
    if (!q.air && Math.abs(q.lat) > tr.hw && q.v > 8 && Math.random() < n * .4) { back(Math.random() < .5 ? -1 : 1); puff(v1.x, v1.y, v1.z, J(3), 2, J(3), [0xe8d09a, 0x4d5a48, 0xffffff, 0xff8fd8][S.k], .8, .5); }
  }
  boxes.forEach((b, i) => { if (b.t <= 0) { b.g.rotation.y = clock * 1.7 + i; b.g.position.y = b.y + Math.sin(clock * 2.4 + i) * .2; } });
  if (S.k === 0 && Math.random() < dt * 26) { const M = S.M; puff(M.x + J(14), M.y0 + M.H, M.z + J(14), J(14), 18 + Math.random() * 20, J(14), Math.random() < .6 ? 0xff7a1a : 0x5a4448, 4 + Math.random() * 3, 2.4, 14); }
  if (S.k === 2 && (me || karts[0])) { const c = cam.position; if (!S.tr.tun[(me || karts[0]).i]) for (let i = 0; i < 2; i++) puff(c.x + J(40) + Math.sin(G.camH) * 18, c.y + 8, c.z + J(40) + Math.cos(G.camH) * 18, J(3), -7, J(3), 0xffffff, .22, 1.8); }
}
function camera(dt) {
  if (G.mode === 'demo') { const q = karts[2], t = clock * .16; look.set(q.x, q.y + 1.5, q.z); if (G.camY == null) { G.camY = 1; cam.position.set(q.x, q.y + 6, q.z); } v1.set(q.x + Math.sin(q.h + 2.7 + Math.sin(t) * .5) * 11, q.y + 5, q.z + Math.cos(q.h + 2.7 + Math.sin(t) * .5) * 11); cam.position.lerp(v1, Math.min(1, dt * 4)); G.camH = q.h; cam.fov = cam.aspect < 1 ? 82 : 62; cam.updateProjectionMatrix(); cam.lookAt(look); S.update(0, clock, look); return; }
  const q = me, end = q.done ? Math.min(1, (G.t - G.ended) / 1.5) : 0; G.camH += wrap(q.ma + (q.dd ? -q.dd * .1 : 0) - G.camH) * Math.min(1, dt * 6);
  const intro = G.mode === 'count' ? clamp((-G.t - 2.4) / 1.8, 0, 1) : 0, e = intro * intro, a = G.camH + e * 2.6 + end * 2.4 + (q.done ? (G.t - G.ended) * .25 : 0), D = 7.2 + e * 9 + (q.boost > 0 ? .9 : 0) + (cam.aspect < 1 ? .8 : 0), up = 3.7 + e * 5 - end * .7;
  G.camY = G.camY == null ? q.y : G.camY + (q.y - G.camY) * Math.min(1, dt * (q.fall ? 1 : 12)); G.D = mix(G.D || D, D, Math.min(1, dt * 5));
  cam.position.set(q.x - Math.sin(a) * G.D, G.camY + up, q.z - Math.cos(a) * G.D); look.set(q.x + Math.sin(G.camH) * 5 * (1 - e) * (1 - end), (q.fall ? q.y : G.camY) + 1.5, q.z + Math.cos(G.camH) * 5 * (1 - e) * (1 - end));
  if (shake > 0) { shake -= dt; cam.position.x += J(shake); cam.position.y += J(shake); } const f = (cam.aspect < 1 ? 80 : 66) + (q.boost > 0 ? 9 : 0); cam.fov += (f - cam.fov) * Math.min(1, dt * 5); cam.updateProjectionMatrix(); cam.lookAt(look);
}

// ---------- on-screen display
let hudCache = {}, msgT = 0, noteT = 0, mapBg; const fmt = t => { t = Math.max(0, t); return Math.floor(t / 60) + ':' + (t % 60).toFixed(1).padStart(4, '0'); };
const set = (id, v, html) => { if (hudCache[id] !== v) { hudCache[id] = v; html ? $(id).innerHTML = v : $(id).textContent = v; } };
function say(t, s = 1) { const m = $('msg'); m.textContent = t; m.classList.remove('pop'); void m.offsetWidth; m.classList.add('pop'); msgT = s; }
function showItem() { const h = me.item ? icon(me.item) : ''; $('slot').innerHTML = h; $('tI').innerHTML = h; $('tI').style.opacity = me.item ? 1 : .55; }
function mapT(tr) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < tr.n; i++) { a = Math.min(a, tr.x[i]); b = Math.max(b, tr.x[i]); c = Math.min(c, tr.z[i]); d = Math.max(d, tr.z[i]); } const k = 1 / Math.max(b - a, d - c); return (x, z, w) => [w / 2 - (x - (a + b) / 2) * k * w * .84, w / 2 - (z - (c + d) / 2) * k * w * .84]; }
function trackLine(g, tr, w, lw, col, edge) { const f = mapT(tr); g.lineJoin = 'round'; for (const [l, c] of [[lw * 1.9, edge], [lw, col]]) { g.beginPath(); for (let i = 0; i < tr.n; i += 3) g.lineTo(...f(tr.x[i], tr.z[i], w)); g.closePath(); g.lineWidth = l; g.strokeStyle = c; g.stroke(); } return f; }
function drawMap() { mapBg = document.createElement('canvas'); mapBg.width = mapBg.height = 340; const g = mapBg.getContext('2d'); mapBg.f = trackLine(g, S.tr, 340, 14, '#ffffff', '#1d1233'); const [x, y] = mapBg.f(S.tr.x[0], S.tr.z[0], 340); g.fillStyle = '#ff5f45'; g.fillRect(x - 16, y - 4, 32, 8); }
function hud(dt) {
  if (msgT > 0 && (msgT -= dt) <= 0) $('msg').textContent = ''; if (noteT > 0 && (noteT -= dt) <= 0) $('note').textContent = '';
  set('pos', me.place + `<small>${ORD[me.place - 1]}</small>`, 1); set('lap', `Lap ${clamp(me.lap + 1, 1, LAPS)}/${LAPS}`); set('time', fmt(me.done ? me.time : G.t));
  if (me.rolling > 0) { const ks = Object.keys(ITEMS), k = ks[Math.floor(clock * 14) % ks.length]; if (hudCache.roll !== k) { hudCache.roll = k; $('slot').innerHTML = $('tI').innerHTML = icon(k); $('tI').style.opacity = 1; } }
  const c = $('chg'); c.style.opacity = me.dd ? 1 : 0; if (me.dd) { c.firstChild.style.width = clamp(me.ch / 2.9, 0, 1) * 100 + '%'; c.firstChild.style.background = ['#fff', '#4fc3ff', '#ffa02e', '#e45cff'][me.lvl]; }
  const back = G.mode === 'race' && !me.done && !me.fall && me.v > 4 && Math.cos(me.ma - S.tr.head(me.i)) < -.4; G.wrong = back ? (G.wrong || 0) + dt : 0; if (G.wrong > .8) { $('note').textContent = 'Wrong way! Turn around'; noteT = .3; }
  const g = $('map').getContext('2d'); g.clearRect(0, 0, 340, 340); g.drawImage(mapBg, 0, 0); for (const q of [...karts].reverse().sort((a, b) => a.human - b.human)) { const [x, y] = mapBg.f(q.x, q.z, 340); g.beginPath(); g.arc(x, y, q.human ? 17 : 11, 0, 7); g.fillStyle = '#' + new T.Color(RACERS[q.r].col).getHexString(); g.fill(); g.lineWidth = q.human ? 6 : 3; g.strokeStyle = q.human ? '#c8f23a' : '#1d1233'; g.stroke(); }
}

// ---------- main loop
let last = 0, slow = 0, frames = 0, paused = false;
function advance(dt) { clock += dt; const n = Math.max(1, Math.ceil(dt * 60 - .01)); for (let i = 0; i < n; i++) step(dt / n); }
function render(dt) { pose(dt); camera(dt); const f = me || karts[2]; S.update(dt, clock, look.set(f.x, f.y, f.z)); stepPuffs(dt); pm.uniforms.h.value = R.domElement.height / (2 * Math.tan(cam.fov * Math.PI / 360)); R.render(scene, cam); if (me) hud(dt); }
function loop(t) {
  requestAnimationFrame(loop); const raw = (t - last) / 1000; last = t; if (paused || !S || G.mode === 'menu' || G.mode === 'load') return; const dt = clamp(raw, .001, .066);
  advance(dt); render(dt); sound.tick(); const q = me; sound.engine(q ? clamp(Math.abs(q.v) / 45, 0, 1.2) + (q.dd ? .12 : 0) + (G.mode === 'count' && input.gas ? .4 : 0) : 0, q && !q.done ? 1 : 0);
  if (me?.done && G.t - G.ended > 4 && $('res').hidden) results();
  if (++frames > 60 && raw < .2) { slow = slow * .95 + raw * .05; if (frames % 60 === 0 && slow > .026 && ratio > .8) { ratio = Math.max(.75, ratio * .82); if (ratio < 1) S.g.traverse(o => { if (o.isDirectionalLight && o.shadow.mapSize.x > 1024) { o.shadow.mapSize.set(1024, 1024); o.shadow.map?.dispose(); o.shadow.map = null; } }); size(); slow = .02; } }
}

// ---------- menus
const SCR = ['title', 'pick', 'spick', 'pause', 'res']; const show = id => { SCR.forEach(s => $(s).hidden = s !== id); };
let cup = null, single = false; const faces = [];
function title() { cup = null; me = null; paused = false; show('title'); G.cls = 1; startRace(0, { demo: true }); for (let i = 0; i < 270; i++) step(1 / 60); }
function busy(msg, f) { $('loadmsg').textContent = msg; $('load').hidden = false; requestAnimationFrame(() => setTimeout(() => { f(); $('load').hidden = true; last = performance.now(); }, 30)); }
function race(k, grid) { show(''); G.mode = 'menu'; busy(STAGES[k].name, () => { G.cls = save.speed; startRace(k, { grid }); }); }
function picks() { G.mode = 'menu'; sound.engine(0, 0); show('pick'); drawPick(); }
function drawPick() { const r = RACERS[save.racer]; $('racers').innerHTML = RACERS.map((q, i) => `<button class="rc" id="rc${i}" aria-pressed="${i === save.racer}"><img src="${faces[i]}" alt="">${q.name.split(' ')[0]}</button>`).join(''); $('rname').textContent = r.name; $('rstats').innerHTML = ['Top speed', 'Take-off', 'Handling', 'Weight'].map((n, i) => `<div class="stat">${n}<i><b style="width:${r.st[i] * 20}%"></b></i></div>`).join('');[...$('speed').children].forEach((b, i) => b.setAttribute('aria-pressed', i === save.speed)); $('pGo').textContent = single ? 'Choose a stage' : 'Start Grand Prix'; }
$('racers').onclick = e => { const b = e.target.closest('.rc'); if (!b) return; save.racer = +b.id.slice(2); store.set('racer', save.racer); sound.fx('click'); drawPick(); $(b.id).focus(); };
[...$('speed').children].forEach((b, i) => b.onclick = () => { save.speed = i; store.set('speed', i); sound.fx('click'); drawPick(); });
$('bGP').onclick = () => { sound.start(); single = false; sound.fx('click'); picks(); }; $('bOne').onclick = () => { sound.start(); single = true; sound.fx('click'); picks(); };
$('pBack').onclick = title; $('sBack').onclick = picks;
$('pGo').onclick = () => { sound.fx('click'); if (single) { stages(); return; } cup = { n: 0, pts: RACERS.map(() => 0) }; race(0); };
function stages() { show('spick'); $('stages').innerHTML = STAGES.map((s, i) => { const b = save.best[i + '-' + save.speed]; return `<button class="sg" id="sg${i}" style="background:${s.c1}"><canvas width="184" height="184"></canvas><span><b>${s.name}</b><small>${s.blurb}${b ? `<br>Best on ${SPEEDS[save.speed].n.toLowerCase()}: ${fmt(b)}` : ''}</small></span></button>`; }).join(''); STAGES.forEach((s, i) => { const b = $('sg' + i); if (i === 2) b.style.color = '#fff'; trackLine(b.querySelector('canvas').getContext('2d'), new Track(s), 184, 9, s.c2, '#1d1233'); b.onclick = () => { sound.fx('click'); race(i); }; }); }

function table(rows) { $('resL').innerHTML = rows.map(o => `<li class="${o.r === save.racer ? 'me' : ''}"><span>${o.n}</span><img src="${faces[o.r]}" alt=""><span>${RACERS[o.r].name.split(' ')[0]}</span><span>${o.a}</span><span>${o.b}</span></li>`).join(''); }
function results() {
  const o = rank(), lead = me.time; $('hud').hidden = true; show('res'); sound.hush(1); const p = o.indexOf(me) + 1; $('resT').textContent = p === 1 ? 'You won the race' : `You came ${p}${ORD[p - 1]}`;
  table(o.map((q, i) => ({ r: q.r, n: i + 1, a: q.done ? fmt(q.time) : fmt(lead + (3 * S.tr.L - q.prog) / 27), b: cup ? '+' + PTS[i] : '' })));
  if (!cup) { $('resGo').textContent = 'Race again'; $('resGo').onclick = () => race(G.k); let b = $('resBack'); if (!b) { b = document.createElement('button'); b.id = 'resBack'; b.className = 'btn alt'; b.textContent = 'Other stages'; $('resGo').after(b); } b.hidden = false; b.onclick = () => { G.mode = 'menu'; sound.play(null); sound.engine(0, 0); stages(); }; return; }
  if ($('resBack')) $('resBack').hidden = true; o.forEach((q, i) => cup.pts[q.r] += PTS[i]); $('resGo').textContent = 'Standings';
  $('resGo').onclick = () => { sound.fx('click'); const t = RACERS.map((_, r) => ({ r, p: cup.pts[r] })).sort((a, b) => b.p - a.p || (b.r === save.racer) - (a.r === save.racer)); table(t.map((q, i) => ({ r: q.r, n: i + 1, a: q.p + ' pts', b: '' }))); cup.n++;
    if (cup.n < 4) { $('resT').textContent = `After race ${cup.n} of 4`; $('resGo').textContent = 'Next: ' + STAGES[cup.n].name; const grid = t.map(q => q.r).reverse(); $('resGo').onclick = () => race(cup.n, grid); }
    else { const w = t.findIndex(q => q.r === save.racer); $('resT').textContent = ['Champion! Gold trophy', 'Silver trophy', 'Bronze trophy'][w] || `Grand Prix over: ${w + 1}th`; if (w < 3) { sound.fx('win'); $('resL').insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 100 90" style="display:block;height:120px;margin:0 auto 8px"><path d="M22 10h56v22a28 28 0 0 1-56 0z" fill="${['#ffcf3f', '#d5dbe8', '#d98a4e'][w]}"/><path d="M22 16H8q0 24 20 26M78 16h14q0 24-20 26" fill="none" stroke="${['#ffcf3f', '#d5dbe8', '#d98a4e'][w]}" stroke-width="6"/><path d="M45 56h10v14h14v12H31V70h14z" fill="${['#e0a81e', '#a9b2c6', '#b56b34'][w]}"/><circle cx="41" cy="28" r="5" fill="#1d1233"/><circle cx="59" cy="28" r="5" fill="#1d1233"/><path d="M38 40q12 8 24 0" stroke="#1d1233" stroke-width="4" fill="none"/></svg>`); } $('resGo').textContent = 'Back to title'; $('resGo').onclick = title; } };
}
const pause = v => { if (v && !(G.mode === 'race' || G.mode === 'count')) return; if (v && !$('res').hidden) return; paused = v; show(v ? 'pause' : ''); sound.engine(0, 0); if (!v) last = performance.now(); };
$('bPause').onclick = () => pause(true); $('pzGo').onclick = () => pause(false); $('pzQuit').onclick = title; $('pzRe').onclick = () => { paused = false; const g = karts.sort((a, b) => a.slot - b.slot).map(q => q.r); race(G.k, g); };
const sndText = () => $('pzSnd').textContent = 'Sound: ' + (sound.on ? 'on' : 'off'); sound.on = store.get('sound', true); sndText(); $('pzSnd').onclick = () => { sound.set(!sound.on); store.set('sound', sound.on); sndText(); };
document.addEventListener('visibilitychange', () => { if (document.hidden && !paused) pause(true); });

// ---------- controls
const KEY = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'gas', KeyW: 'gas', ArrowDown: 'brake', KeyS: 'brake', Space: 'drift', ShiftLeft: 'drift', ShiftRight: 'drift' };
const racing = () => (G.mode === 'race' || G.mode === 'count') && !paused && $('res').hidden;
addEventListener('keydown', e => { if ((e.code === 'Escape' || e.code === 'KeyP') && !e.repeat) { pause(!paused); return; } if (!racing()) return; const k = KEY[e.code]; if (k) { input[k] = 1; input.kb = 1; e.preventDefault(); } if (['KeyE', 'KeyX', 'Enter'].includes(e.code) && !e.repeat) { input.item = 1; e.preventDefault(); } });
addEventListener('keyup', e => { const k = KEY[e.code]; if (k) input[k] = 0; }); addEventListener('blur', () => { for (const k in input) if (k !== 'kb') input[k] = 0; });
let sid = null, sx = 0; const stick = $('stick'), knob = $('knob'), rail = $('rail'), mv = e => { input.stick = clamp((e.clientX - sx) / 46, -1, 1); knob.style.transform = `translateX(${input.stick * 38}px)`; };
stick.addEventListener('pointerdown', e => { if (sid !== null) return; e.preventDefault(); sid = e.pointerId; input.kb = 0; stick.setPointerCapture(sid); const r = rail.getBoundingClientRect(), on = e.clientX > r.left - 10 && e.clientX < r.right + 10 && e.clientY > r.top - 30; sx = on ? r.left + r.width / 2 : e.clientX; mv(e); });
stick.addEventListener('pointermove', e => { if (e.pointerId === sid) mv(e); }); for (const n of ['pointerup', 'pointercancel']) stick.addEventListener(n, e => { if (e.pointerId === sid) { sid = null; input.stick = 0; knob.style.transform = ''; } });
const hold = (id, f) => { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); input.kb = 0; b.setPointerCapture(e.pointerId); b.classList.add('on'); f(1); }); for (const n of ['pointerup', 'pointercancel']) b.addEventListener(n, () => { b.classList.remove('on'); f(0); }); };
hold('tD', v => input.drift = v); hold('tB', v => input.brake = v); hold('tI', v => { if (v) input.item = 1; }); addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('touchmove', e => { if (racing()) e.preventDefault(); }, { passive: false });
$('help').textContent = isTouch ? 'Slide to steer. Hold Drift in corners, let go for a boost.' : 'Arrows or WASD to drive, Space to drift, E for items, Esc to pause';

// ---------- boot: take a portrait of each racer, then roll the demo race behind the title
function portraits() { const w = 240, h = 208, sc = new T.Scene(), c = new T.PerspectiveCamera(21, w / h, .1, 50), rt = document.createElement('canvas'); rt.width = w; rt.height = h; const g = rt.getContext('2d'); sc.add(new T.HemisphereLight(0xffffff, 0x8877aa, 2.2)); const s = new T.DirectionalLight(0xffffff, 2.6); s.position.set(3, 6, 6); sc.add(s); c.position.set(2.6, 3, 8.2); c.lookAt(0, 1.45, 0); R.setPixelRatio(1); R.setSize(w, h, false); R.setClearColor(0, 0); for (const r of RACERS) { const k = makeKart(r); k.g.rotation.y = .12; sc.add(k.g); R.render(sc, c); g.clearRect(0, 0, w, h); g.drawImage(R.domElement, 0, 0, w, h); faces.push(rt.toDataURL()); sc.remove(k.g); } size(); }
// handles for testing from the console
self.kart = { G, input, save, advance, render, race, startRace, title, results, get karts() { return karts; }, get S() { return S; }, get me() { return me; }, halt() { paused = true; }, cam, R, scene, stages, picks };
document.fonts?.load('20px "Titan One"').catch(() => { }).finally(() => { portraits(); title(); $('load').hidden = true; requestAnimationFrame(t => { last = t; loop(t); }); });
