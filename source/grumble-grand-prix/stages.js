// The four stages: track shapes, scenery, sky. A track is a closed curve; roads, kerbs, walls and tunnels are profiles swept along it.
import * as T from 'three';
import { Builder, PROPS, MAT, rnd, merge } from './models.js';

const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => x < a ? a : x > b ? b : x, smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const h2 = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return mix(mix(h2(i, j), h2(i + 1, j), a), mix(h2(i, j + 1), h2(i + 1, j + 1), a), b); };
export const fbm = (x, y) => vn(x, y) * .55 + vn(x * 2.1, y * 2.1) * .3 + vn(x * 4.3, y * 4.3) * .15;

export const STAGES = [
  { name: 'Coconut Caldera', blurb: 'Sandy bends, crabs and a road through a live volcano', c1: '#0f9fc0', c2: '#ffd86b',
    pts: [[0, 3, 0], [0, 3, 70], [10, 3, 130], [60, 4, 165], [115, 6, 140], [125, 9, 85], [165, 14, 50], [225, 18, 60], [265, 18, 110], [320, 12, 120], [345, 7, 65], [310, 4, 10], [240, 3, -20], [215, 3, -75], [150, 3, -105], [90, 3, -70], [50, 3, -95], [10, 3, -70]],
    hw: 7.5, sh: 5, mount: { x: 245, z: 85, R: 98, H: 100, y0: -4 }, tunnel: 'lava', ramps: [.905], pads: [.2, .43, .7], items: [.09, .3, .55, .78], movers: { kind: 'crab', at: [.13, .66, .84], amp: 5.5, sp: 1.1 },
    sky: { top: 0x1577d6, hor: 0xa9e6f5, bot: 0x2f9fc4, sun: [.35, .55, .6], sunC: 0xfff6d0, sunR: .035, cloud: 1 }, fog: [0xa9e6f5, 120, 520], sunI: 2.6, hemi: [0xd8f2ff, 0xd9b27a, 1.6], sunCol: 0xfff0cf,
    music: { bpm: 138, root: 60, minor: 0, ch: [0, 5, 3, 4], wave: 'triangle' } },
  { name: 'Moonfang Keep', blurb: 'Graveyard lanes, drifting ghosts and the great hall', c1: '#3a2a78', c2: '#ffb648',
    pts: [[0, 6, 0], [0, 6, 80], [-20, 6, 140], [-80, 8, 165], [-130, 12, 130], [-120, 15, 75], [-165, 18, 40], [-225, 18, 60], [-270, 16, 20], [-255, 12, -45], [-195, 9, -60], [-180, 6, -120], [-120, 5, -150], [-60, 5, -165], [-10, 6, -130], [0, 6, -60]],
    hw: 7, sh: 3, hall: [.335, .47], ramps: [.62], pads: [.12, .53, .8], items: [.07, .28, .5, .74], movers: { kind: 'ghost', at: [.17, .4, .69, .87], amp: 5, sp: .9 },
    sky: { top: 0x0b0a2e, hor: 0x4b3b86, bot: 0x1a1438, sun: [-.45, .38, .8], sunC: 0xfdf3d2, sunR: .17, star: 1, moon: 1, cloud: .45 }, fog: [0x3d3172, 60, 360], sunI: 1.7, hemi: [0x8a86e0, 0x3a2c50, 1.9], sunCol: 0xbccbff,
    music: { bpm: 126, root: 57, minor: 1, ch: [0, 5, 3, 4], wave: 'square' } },
  { name: 'Frostbeard Pass', blurb: 'A climb to the summit and a slippery ice cave', c1: '#2f7fd8', c2: '#e9f8ff',
    pts: [[0, 4, 0], [0, 4, 75], [30, 6, 130], [90, 12, 145], [130, 18, 105], [105, 24, 55], [140, 30, 10], [200, 32, 20], [240, 30, 70], [300, 24, 85], [350, 16, 50], [340, 10, -15], [285, 6, -40], [250, 4, -95], [185, 4, -120], [130, 4, -80], [80, 4, -60], [50, 4, -110], [10, 4, -95]],
    hw: 7, sh: 4.5, mount: { x: 212, z: 48, R: 84, H: 125, y0: 0 }, tunnel: 'ice', ramps: [.60], pads: [.15, .5, .72], items: [.1, .28, .53, .8], movers: { kind: 'snowball', at: [.23, .67, .86], amp: 5, sp: 1.2 },
    sky: { top: 0x1f5fc0, hor: 0xffd9c8, bot: 0xcfe6f7, sun: [.6, .3, -.5], sunC: 0xfff0dd, sunR: .04, cloud: .7, aurora: 1 }, fog: [0xdfe6f5, 110, 480], sunI: 2.1, hemi: [0xe4f1ff, 0x9fb6dd, 1.7], sunCol: 0xffe2c4,
    music: { bpm: 144, root: 62, minor: 0, ch: [0, 4, 5, 3], wave: 'triangle' } },
  { name: 'Starfall Circuit', blurb: 'Open edges, low gravity and one very big jump', c1: '#17164a', c2: '#ff5fc4',
    pts: [[0, 20, 0], [0, 20, 90], [30, 22, 150], [95, 28, 170], [150, 36, 130], [140, 44, 70], [80, 50, 40], [10, 54, 45], [-60, 52, 60], [-120, 44, 30], [-130, 34, -35], [-110, 28, -100], [-60, 22, -145], [-10, 20, -125], [0, 20, -60]],
    hw: 7.5, sh: 1.2, space: 1, grav: 19, ramps: [.49], gap: [.4995, .5125], open: [[.02, .11], [.34, .43], [.5125, .56], [.69, .76], [.93, .98]], pads: [.17, .478, .66, .86], items: [.08, .27, .44, .72], movers: { kind: 'meteor', at: [.23, .6, .82], amp: 5, sp: 1 },
    sky: { top: 0x070720, hor: 0x1a1450, bot: 0x05051a, sun: [.5, .25, .7], sunC: 0xbfe9ff, sunR: .05, star: 1.6, neb: 1 }, fog: [0x120f3a, 200, 900], sunI: 2.2, hemi: [0xb9b4ff, 0x5a3a8a, 1.8], sunCol: 0xffffff,
    music: { bpm: 150, root: 57, minor: 1, ch: [0, 3, 6, 4], wave: 'sawtooth' } },
];

export class Track {
  constructor(d) {
    this.d = d; this.hw = d.hw; this.sh = d.sh;
    const c = new T.CatmullRomCurve3(d.pts.map(p => new T.Vector3(...p)), true, 'centripetal'); c.arcLengthDivisions = 3000;
    this.L = c.getLength(); const n = this.n = Math.round(this.L / 2); this.st = this.L / n;
    const P = c.getSpacedPoints(n);
    for (const k of ['x', 'y', 'z', 'tx', 'tz', 'rx', 'rz', 'cv']) this[k] = new Float32Array(n);
    for (const k of ['tun', 'open', 'gap']) this[k] = new Uint8Array(n);
    for (let i = 0; i < n; i++) { this.x[i] = P[i].x; this.y[i] = P[i].y; this.z[i] = P[i].z; }
    for (let i = 0; i < n; i++) { const a = (i + n - 1) % n, b = (i + 1) % n, dx = this.x[b] - this.x[a], dz = this.z[b] - this.z[a], l = Math.hypot(dx, dz); this.tx[i] = dx / l; this.tz[i] = dz / l; this.rx[i] = -dz / l; this.rz[i] = dx / l; }
    for (let i = 0; i < n; i++) { const b = (i + 4) % n, a = (i + n - 4) % n; this.cv[i] = (this.tx[a] * this.rx[b] + this.tz[a] * this.rz[b]) / (8 * this.st) * -1; }
    const F = f => Math.round(f * n) % n, span = (arr, [a, b]) => { for (let i = F(a); i !== F(b); i = (i + 1) % n) arr[i] = 1; };
    if (d.mount) for (let i = 0; i < n; i++) { const m = d.mount; if (Math.hypot(this.x[i] - m.x, this.z[i] - m.z) < this.mr((this.y[i] + 6 - m.y0) / m.H) + 5) this.tun[i] = 1; }
    if (d.hall) span(this.tun, d.hall); if (d.gap) span(this.gap, d.gap); (d.open || []).forEach(o => span(this.open, o));
    this.ramps = d.ramps.map(f => ({ s: F(f) * this.st, len: 9, h: 2.3 }));
    this.pads = d.pads.map((f, i) => ({ i: F(f), lat: [-3, 3, 0][i % 3] }));
    if (d.gap) this.pads[1].wide = 1;
  }
  mr(t) { const m = this.d.mount; return m.R * (.17 + .83 * Math.pow(clamp(1 - t, 0, 1), 1.45)); }
  w(i) { return ((i % this.n) + this.n) % this.n; }
  // find where (x,z) sits on the track, searching near sample i
  project(o, reach = 9) {
    let best = 1e9, bi = o.i; for (let j = -reach; j <= reach; j++) { const k = this.w(o.i + j), dx = o.x - this.x[k], dz = o.z - this.z[k], q = dx * dx + dz * dz; if (q < best) { best = q; bi = k; } }
    o.i = bi; const dx = o.x - this.x[bi], dz = o.z - this.z[bi], al = dx * this.tx[bi] + dz * this.tz[bi];
    o.lat = dx * this.rx[bi] + dz * this.rz[bi]; o.s = bi * this.st + al; return o;
  }
  yAt(s) { const f = s / this.st, i = Math.floor(f), t = f - i; return mix(this.y[this.w(i)], this.y[this.w(i + 1)], t); }
  ground(s, i) { let y = this.yAt(s); for (const r of this.ramps) { const q = s - r.s; if (q > 0 && q < r.len) y += q / r.len * r.h; } return this.gap[i] ? -1e3 : y; }
  at(i, lat, up = 0, v = new T.Vector3()) { i = this.w(i); return v.set(this.x[i] + this.rx[i] * lat, this.y[i] + up, this.z[i] + this.rz[i] * lat); }
  head(i) { i = this.w(i); return Math.atan2(this.tx[i], this.tz[i]); }
  dist(x, z) { let b = 1e9; for (let i = 0; i < this.n; i += 2) { const dx = x - this.x[i], dz = z - this.z[i], q = dx * dx + dz * dz; if (q < b) b = q; } return Math.sqrt(b); }
}

// sweep a [sideways, up] outline along every sample where ok(i) is true
function sweep(tr, prof, ok = () => true, uS = 8, vS = 8) {
  const m = prof.length, P = [], U = [], I = []; let acc = [0]; for (let j = 1; j < m; j++) acc[j] = acc[j - 1] + Math.hypot(prof[j][0] - prof[j - 1][0], prof[j][1] - prof[j - 1][1]);
  for (let i = 0; i <= tr.n; i++) { const k = i % tr.n; for (let j = 0; j < m; j++) { P.push(tr.x[k] + tr.rx[k] * prof[j][0], tr.y[k] + prof[j][1], tr.z[k] + tr.rz[k] * prof[j][0]); U.push(acc[j] / uS, i * tr.st / vS); } }
  for (let i = 0; i < tr.n; i++) if (ok(i)) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + 1, c = a + m, d = c + 1; I.push(a, b, c, b, d, c); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
}

function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
const speck = (g, w, h, cols, n, a, b, R) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; const r = a + R() * (b - a); g.beginPath(); g.ellipse(R() * w, R() * h, r * .8, r * .5, R() * 3, 0, 7); g.fill(); } };

const TEX = {
  road(k, R) { return canvasTex(512, 512, (g, w, h) => {
    if (k === 0) { g.fillStyle = '#c79a5e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#cfa367' : '#bd8f54'; g.fillRect(0, i * 32, w, 30); g.fillStyle = '#8f683a'; g.fillRect(0, i * 32 + 29, w, 3); const x = R() * w; g.fillRect(x, i * 32, 3, 30); } speck(g, w, h, ['#e2bb80', '#a67b45'], 600, 2, 6, R); }
    if (k === 1) { g.fillStyle = '#4a4560'; g.fillRect(0, 0, w, h); for (let y = 0; y < 12; y++) for (let x = -1; x < 9; x++) { const v = 78 + R() * 34 | 0; g.fillStyle = `rgb(${v},${v - 4},${v + 26})`; g.beginPath(); g.roundRect(x * 64 + (y % 2) * 32 + 3, y * 42.67 + 3, 58, 37, 9); g.fill(); } }
    if (k === 2) { g.fillStyle = '#8fa3bd'; g.fillRect(0, 0, w, h); speck(g, w, h, ['#a9bdd4', '#7d92ae', '#dfeaf5'], 2600, 2, 7, R); for (const x of [120, 210, 300, 390]) { g.fillStyle = '#e9f3fb55'; g.fillRect(x, 0, 30, h); } }
    if (k === 3) { g.fillStyle = '#241c66'; g.fillRect(0, 0, w, h); const c = ['#2fd3ff', '#7a5cff', '#ff5fc4', '#7a5cff']; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#2d2380' : '#352a94'; g.fillRect(x * 128 + 4, y * 128 + 4, 120, 120); g.strokeStyle = c[(x + y) % 4]; g.lineWidth = 4; g.strokeRect(x * 128 + 5, y * 128 + 5, 118, 118); } g.fillStyle = '#ffffff'; for (let i = 0; i < 40; i++) g.fillRect(R() * w, R() * h, 3, 3); }
    if (k !== 3) { g.fillStyle = ['#fff3d8', '#cfc7f2', '#ffffff'][k]; g.globalAlpha = .75; g.fillRect(250, 60, 12, 200); g.globalAlpha = 1; }
  }); },
  kerb(a, b) { return canvasTex(8, 64, (g) => { g.fillStyle = a; g.fillRect(0, 0, 8, 32); g.fillStyle = b; g.fillRect(0, 32, 8, 32); }); },
  side(k, R) { return canvasTex(256, 256, (g, w, h) => { const c = [['#f2d79a', '#e6c583', '#fff0c4'], ['#3f4a3f', '#34402f', '#55604a'], ['#f3f9ff', '#dbe9f7', '#ffffff'], ['#ff5fc4', '#ff8fd8', '#ff5fc4']][k]; g.fillStyle = c[0]; g.fillRect(0, 0, w, h); speck(g, w, h, c, 1200, 2, 8, R); }); },
  lava() { return canvasTex(256, 256, (g, w, h) => { const d = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const f = (a, b) => fbm(a / 28, b / 28), u = x / w, v = y / h, n = mix(mix(f(x, y), f(x - w, y), u), mix(f(x, y - h), f(x - w, y - h), u), v), t = smooth(.42, .6, n), i = (y * w + x) * 4; d.data[i] = 255 - t * 150; d.data[i + 1] = 190 - t * 175 - n * 40; d.data[i + 2] = 40 - t * 25; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }); },
  water() { return canvasTex(256, 256, (g, w, h) => { const d = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const f = (a, b) => Math.abs(fbm(a / 34 + 9, b / 34) - .5), u = x / w, v = y / h, n = mix(mix(f(x, y), f(x - w, y), u), mix(f(x, y - h), f(x - w, y - h), u), v), t = 1 - smooth(0, .05, n), i = (y * w + x) * 4; d.data[i] = 22 + t * 150; d.data[i + 1] = 172 + t * 70; d.data[i + 2] = 200 + t * 45; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }); },
  wall(k, R) { return canvasTex(256, 128, (g, w, h) => {
    if (k === 0) for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#e0b45c' : '#cf9c42'; g.fillRect(0, i * 16, w, 15); g.fillStyle = '#8a6124'; g.fillRect(0, i * 16 + 14, w, 2); g.fillRect((i % 2) * 90 + 40, i * 16, 5, 14); }
    else if (k === 1) { g.fillStyle = '#3b3650'; g.fillRect(0, 0, w, h); for (let y = 0; y < 4; y++) for (let x = -1; x < 5; x++) { const v = 92 + R() * 28 | 0; g.fillStyle = `rgb(${v},${v - 5},${v + 28})`; g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28); } }
    else if (k === 2) { g.fillStyle = '#cfe4f7'; g.fillRect(0, 0, w, h); speck(g, w, h, ['#ffffff', '#b8d3ec'], 500, 3, 12, R); }
    else { g.fillStyle = '#57f0ff'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(0, 50, w, 28); } }); },
  ice() { return canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#58b7e6'; g.fillRect(0, 0, w, h); const R = rnd(4); for (let i = 0; i < 90; i++) { g.fillStyle = ['#7fd0f2', '#48a5da', '#a6e4fa', '#3f97cf'][i % 4]; g.globalAlpha = .55; g.beginPath(); const x = R() * w, y = R() * h; for (let j = 0; j < 5; j++) g.lineTo(x + (R() - .5) * 130, y + (R() - .5) * 130); g.fill(); } g.globalAlpha = .8; g.strokeStyle = '#e2f8ff'; for (let i = 0; i < 26; i++) { g.lineWidth = 1 + R() * 2; g.beginPath(); let x = R() * w, y = R() * h; g.moveTo(x, y); for (let j = 0; j < 4; j++) g.lineTo(x += (R() - .5) * 90, y += (R() - .5) * 90); g.stroke(); } }); },
  rockT() { return canvasTex(256, 256, (g, w, h) => { const R = rnd(5); g.fillStyle = '#4c3230'; g.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { g.fillStyle = ['#5e3f39', '#3f2827', '#6e4a40'][i % 3]; g.beginPath(); const x = R() * w, y = R() * h; for (let j = 0; j < 5; j++) g.lineTo(x + (R() - .5) * 90, y + (R() - .5) * 70); g.fill(); } g.strokeStyle = '#ff7a24'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { g.beginPath(); let x = R() * w, y = R() * h; g.moveTo(x, y); for (let j = 0; j < 5; j++) g.lineTo(x += (R() - .5) * 60, y += R() * 30); g.stroke(); } }); },
  checker() { return canvasTex(256, 32, (g) => { for (let x = 0; x < 16; x++) for (let y = 0; y < 2; y++) { g.fillStyle = (x + y) % 2 ? '#fff' : '#17101f'; g.fillRect(x * 16, y * 16, 16, 16); } }); },
  pad() { return canvasTex(128, 128, (g) => { g.fillStyle = '#ff3f7a'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#ffe84d'; g.lineWidth = 20; for (const y of [10, 74]) { g.beginPath(); g.moveTo(14, y + 50); g.lineTo(64, y); g.lineTo(114, y + 50); g.stroke(); } }); },
};

function bakeSky(renderer, s) {
  const c = x => new T.Color(x), u = { top: { value: c(s.top) }, hor: { value: c(s.hor) }, bot: { value: c(s.bot) }, sunC: { value: c(s.sunC) }, sun: { value: new T.Vector3(...s.sun).normalize() }, sunR: { value: s.sunR }, cloud: { value: s.cloud || 0 }, star: { value: s.star || 0 }, moon: { value: s.moon || 0 }, aur: { value: s.aurora || 0 }, neb: { value: s.neb || 0 } };
  const m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: u, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p;uniform vec3 top,hor,bot,sunC,sun;uniform float sunR,cloud,star,moon,aur,neb;
float h(vec3 a){a=fract(a*.3183+.1);a*=17.;return fract(a.x*a.y*a.z*(a.x+a.y+a.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 x){return n(x)*.5+n(x*2.03)*.25+n(x*4.1)*.125+n(x*8.3)*.0625+n(x*16.1)*.03;}
void main(){vec3 d=normalize(p);float y=d.y;vec3 c=y>0.?mix(hor,top,pow(y,.55)):mix(hor,bot,min(1.,-y*4.));
if(neb>0.){float a=fb(d*2.4+3.),b=fb(d*3.1+9.);c+=vec3(.75,.12,.55)*smoothstep(.45,.75,a)*1.1+vec3(.08,.4,.8)*smoothstep(.48,.78,b);}
if(star>0.){vec3 g=d*95.,i=floor(g);float r=h(i);if(r>.975)c+=vec3(1.,.95,.9)*smoothstep(.45,.0,length(fract(g)-.5))*star*(neb>0.?1.:smoothstep(-.02,.25,y));}
float a=acos(clamp(dot(d,sun),-1.,1.));
c+=sunC*exp(-a*(moon>0.?5.:7.))*.45;
if(a<sunR){vec3 m=sunC;if(moon>0.)m*=.78+.3*smoothstep(.35,.6,fb(d*14.))-.25*smoothstep(sunR*.7,sunR,a);c=mix(c,m,smoothstep(sunR,sunR*.97,a));}
if(cloud>0.&&y>.0){vec3 q=vec3(d.xz/(y+.12)*1.1,1.7);float k=smoothstep(.47,.7,fb(q))*smoothstep(0.,.14,y)*cloud;float l=fb(q+vec3(.12,.1,0.));vec3 cc=moon>0.?mix(vec3(.1,.08,.25),vec3(.4,.36,.65),l):mix(vec3(1.),hor*.82,smoothstep(.4,.75,l));c=mix(c,cc,k*.92);}
if(aur>0.&&y>.05){float w=d.x*2.2+fb(vec3(d.xz*2.,1.))*2.4;float b=pow(max(0.,sin(w*2.4+y*2.)),7.)*smoothstep(.12,.32,y)*smoothstep(.95,.4,y);c+=mix(vec3(.1,.95,.55),vec3(.55,.3,1.),y*1.3)*b*.55;}
gl_FragColor=vec4(c,1.);}` });
  const mesh = new T.Mesh(new T.SphereGeometry(10, 40, 24), m), rt = new T.WebGLCubeRenderTarget(1024, { type: T.HalfFloatType }), cam = new T.CubeCamera(.1, 50, rt), sc = new T.Scene(); sc.add(mesh); cam.update(renderer, sc); mesh.geometry.dispose(); m.dispose(); return rt;
}

export function buildStage(k, renderer) {
  const d = STAGES[k], tr = new Track(d), R = rnd(77 + k * 13), g = new T.Group(), anim = [], W = d.hw + d.sh, n = tr.n;
  const own = [], keep = x => (own.push(x), x);
  const add = (geo, mat, o = {}) => { const m = new T.Mesh(geo, mat); m.receiveShadow = o.rec ?? true; m.castShadow = !!o.cast; g.add(m); return m; };
  const L = o => new T.MeshLambertMaterial(o), notGap = i => !tr.gap[i];
  const sky = keep(bakeSky(renderer, d.sky)), isT = i => tr.tun[i];

  // ---- terrain
  const M = d.mount, terr = (x, z) => {
    let sw = 0, sy = 0, b = 1e9, by = 0; for (let i = 0; i < n; i += 3) { const dx = x - tr.x[i], dz = z - tr.z[i], q = dx * dx + dz * dz; if (q < b) { b = q; by = tr.y[i]; } const w = 1 / (q * q * q + 1e3); sw += w; sy += w * tr.y[i]; }
    const dist = Math.sqrt(b), ny = mix(by, sy / sw, smooth(W, W + 12, dist)), N = fbm(x / 60 + 40, z / 60 + 40);
    let base = k === 0 ? -5 + N * 3 : k === 1 ? 1 + N * 9 + smooth(60, 170, dist) * N * 45 : 2 + N * 20 + smooth(50, 170, dist) * N * 90;
    const t = smooth(W + 1, W + (k ? 34 : 42), dist);
    return [mix(ny - .7, base, t) + (dist > W + 3 ? (fbm(x / 9, z / 9) - .5) * 1.6 * Math.min(1, (dist - W) / 12) : 0), dist];
  };
  if (!d.space) {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < n; i++) { x0 = Math.min(x0, tr.x[i]); x1 = Math.max(x1, tr.x[i]); z0 = Math.min(z0, tr.z[i]); z1 = Math.max(z1, tr.z[i]); }
    const pad = k ? 170 : 70, nx = 130, nz = 120; x0 -= pad; x1 += pad; z0 -= pad; z1 += pad;
    const geo = new T.PlaneGeometry(x1 - x0, z1 - z0, nx, nz); geo.rotateX(-Math.PI / 2); geo.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
    const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new T.Color(), q = new T.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), [y, dist] = terr(x, z), N = fbm(x / 22, z / 22); p.setY(i, y);
      if (k === 0) { c.set(0xf0d596); if (y > 2.3 && dist > W + 4) c.lerp(q.set(N > .5 ? 0x4fae45 : 0x66bf4c), smooth(2.3, 4, y)); if (y < .3) c.lerp(q.set(0x59c9c4), smooth(.3, -3, y)); }
      if (k === 1) c.set(0x3d5240).lerp(q.set(0x2b2f45), N).lerp(q.set(0x4d4560), smooth(18, 40, y));
      if (k === 2) c.set(0xf7fbff).lerp(q.set(0xc4d9f0), N * .9).lerp(q.set(0x7f8fae), smooth(.56, .66, fbm(x / 15 + 5, z / 15)) * smooth(24, 50, y));
      c.toArray(col, i * 3);
    }
    geo.setAttribute('color', new T.BufferAttribute(col, 3)); geo.computeVertexNormals(); add(geo, L({ vertexColors: true, flatShading: k === 2 }));
    if (k === 0) { const t = TEX.water(); t.repeat.set(70, 70); const m = add(new T.PlaneGeometry(2600, 2600).rotateX(-Math.PI / 2), new T.MeshPhongMaterial({ map: t, transparent: true, opacity: .86, shininess: 90, specular: 0x88aabb })); m.position.set(170, .1, 20); anim.push((dt, t0) => { t.offset.x = t0 * .012; t.offset.y = Math.sin(t0 * .3) * .03; m.position.y = .1 + Math.sin(t0 * .8) * .12; }); }
  }
  const H = (x, z) => d.space ? 0 : terr(x, z)[0];

  // ---- road, kerbs, shoulders, walls
  const ice = d.tunnel === 'ice', roadT = TEX.road(k, R), RM = d.space ? new T.MeshLambertMaterial({ map: roadT, emissive: 0xffffff, emissiveMap: roadT, emissiveIntensity: .55 }) : L({ map: roadT });
  roadT.repeat.set(16 / (2 * d.hw), 1);
  add(sweep(tr, [[-d.hw, 0], [-d.hw / 3, .02], [d.hw / 3, .02], [d.hw, 0]], i => notGap(i) && !(ice && isT(i)), 16, 16), RM);
  if (ice) add(sweep(tr, [[-d.hw, 0], [d.hw, 0]], isT, 14, 14), new T.MeshPhongMaterial({ map: TEX.ice(), shininess: 140, specular: 0xccefff }));
  const kt = TEX.kerb(...[['#ff4f58', '#ffffff'], ['#6b4fd0', '#d8cfff'], ['#e23b4e', '#ffffff'], ['#ff5fc4', '#57f0ff']][k]), km = d.space ? new T.MeshBasicMaterial({ map: kt }) : L({ map: kt });
  for (const s of [-1, 1]) add(sweep(tr, s < 0 ? [[-d.hw - .1, .04], [-d.hw + .8, .05]] : [[d.hw - .8, .05], [d.hw + .1, .04]], notGap, 1, 5), km);
  if (!d.space) {
    const sm = L({ map: TEX.side(k, R) }), lt = d.tunnel === 'lava' ? TEX.lava() : null;
    for (const s of [-1, 1]) { const pr = [[d.hw, -.02], [W, -.02], [W + 3, -2.2]].map(([a, b]) => [a * s, b]); if (s < 0) pr.reverse(); add(sweep(tr, pr, i => !(lt && isT(i)), 9, 9), sm); if (lt) add(sweep(tr, pr, isT, 9, 9), new T.MeshBasicMaterial({ map: lt })); }
    if (lt) anim.push((dt, t) => lt.offset.y = t * .06);
  } else add(sweep(tr, [[W, .02], [W - .3, -1.4], [3, -2.4], [-3, -2.4], [-W + .3, -1.4], [-W, .02]], notGap, 8, 8), L({ color: 0x3a2f8f, emissive: 0x1a1250 }));
  const wt = TEX.wall(k, R), wm = d.space ? new T.MeshBasicMaterial({ map: wt }) : L({ map: wt, side: T.DoubleSide }), wh = [1, 1.5, 1.3, .9][k], th = [.4, .8, 1.4, .3][k];
  for (const s of [-1, 1]) { const pr = [[W, d.space ? .3 : -.2], [W + (k === 2 ? .5 : 0), wh], [W + th, wh], [W + th + (k === 2 ? .8 : 0), d.space ? .3 : -1.4]].map(([a, b]) => [a * s, b]); if (s < 0) pr.reverse(); add(sweep(tr, pr, i => !isT(i) && !tr.open[i] && notGap(i), 4, 6), wm, { cast: !d.space }); }

  // ---- tunnels and portals
  const runs = []; for (let i = 0; i < n; i++) if (isT(i) && !isT(tr.w(i - 1))) { let e = i; while (isT(e % n)) e++; runs.push([i, e]); }
  const hall = !!d.hall, TW = W + .5, TH = hall ? 15 : 12;
  if (runs.length) {
    const pr = []; if (hall) pr.push([TW, -.3], [TW, 9], [TW * .72, 12.6], [0, TH], [-TW * .72, 12.6], [-TW, 9], [-TW, -.3]); else for (let j = 0; j <= 14; j++) { const a = j / 14 * Math.PI; pr.push([Math.cos(a) * TW, Math.pow(Math.sin(a), .8) * TH - .3]); }
    const tm = hall ? TEX.wall(1, R) : ice ? TEX.ice() : TEX.rockT();
    add(sweep(tr, pr, isT, hall ? 9 : 14, hall ? 12 : 14), L({ map: tm, side: T.DoubleSide, emissive: ice ? 0x2f86b8 : hall ? 0x2a1d3f : 0x4a1808, emissiveMap: tm, emissiveIntensity: ice ? 1.2 : 1 }), { cast: true });
    const b = new Builder();
    for (const [a, e] of runs) {
      for (const [i, f] of [[a, 0], [e, Math.PI]]) {
        const sh = new T.Shape(), o = TW + (hall ? 5 : 8), t = TH + (hall ? 6 : 7), hole = new T.Path();
        if (hall) { sh.moveTo(-o, -3); sh.lineTo(-o, t); for (let j = 0; j < 9; j++) { const x = -o + (j + 1) * 2 * o / 9; sh.lineTo(x, j % 2 ? t : t + 2); if (j < 8) sh.lineTo(x, j % 2 ? t + 2 : t); } sh.lineTo(o, -3); sh.lineTo(TW, -3); sh.lineTo(TW, 6); sh.quadraticCurveTo(TW, 11, 0, 13); sh.quadraticCurveTo(-TW, 11, -TW, 6); sh.lineTo(-TW, -3); }
        else { for (let j = 0; j <= 14; j++) { const q = Math.PI - j / 14 * Math.PI, w = 1 + (h2(j, k) - .5) * .22; const X = Math.cos(q) * o * w, Y = Math.sin(q) * t * w - (j % 14 ? 0 : 3); j ? sh.lineTo(X, Y) : sh.moveTo(X, Y); } for (let j = 0; j <= 14; j++) { const q = j / 14 * Math.PI; sh.lineTo(Math.cos(q) * (TW - .1), Math.pow(Math.sin(q), .8) * (TH - .3) - (j % 14 ? 0 : 3)); } }
        const eg = new T.ExtrudeGeometry(sh, { depth: 4, bevelEnabled: false, curveSegments: 10 }); eg.translate(0, 0, -2); const p = tr.at(i, 0);
        b.add(eg, hall ? 0x6f6a8c : ice ? 0xbfe3f7 : 0x59403a, p.x, p.y, p.z, 0, tr.head(i), 0);
      }
      for (let i = a + 4; i < e - 3; i += hall ? 6 : 5) for (const s of [-1, 1]) {
        const q = tr.at(i, s * (TW - .35)), h = tr.head(i);
        if (hall) { b.b(.6, 13, 1, 0x7d779c, q.x, q.y + 5, q.z, 0, h, 0); const v = tr.at(i + 3, s * (TW - .15)); b.glow = true; const cc = [0xff5f7a, 0x4fc3ff, 0xffc93f, 0x7be36a][(i + s) & 3]; b.b(.2, 4, 1.6, cc, v.x, v.y + 5.5, v.z, 0, h, 0).b(.24, .16, 1.7, 0x2a1d3f, v.x, v.y + 5.5, v.z, 0, h, 0); const f = tr.at(i, s * (TW - 1)); b.c(0, .28, .8, 0xffb13a, f.x, f.y + 4, f.z); b.glow = false; }
        else if (ice) { const r = .5 + R() * .5; b.glow = R() > .5; b.c(0, r, 2 + R() * 3, b.glow ? 0x9ff0ff : 0xd6f6ff, q.x, q.y + 1, q.z, 0, 0, 0, 6); b.glow = false; const c = tr.at(i + 2, s * R() * TW * .6); b.c(r * .8, 0, 2 + R() * 2.5, 0xbfeeff, c.x, c.y + 9.8, c.z, 0, 0, 0, 6); }
        else { b.rock(1 + R(), 0x3a2422, q.x, q.y, q.z, 1, 1 + R(), 1, R() * 6); }
      }
    }
    const pm = b.mesh(MAT.rock); g.add(pm);
  }
  if (M) { // the mountain, with holes where the road goes through
    const S = 96, Q = 34, P = [], C = [], I = [], c = new T.Color(), q = new T.Color();
    for (let j = 0; j <= Q; j++) for (let i = 0; i <= S; i++) { const t = j / Q, a = i / S * 6.2832, ca = Math.cos(a), sa = Math.sin(a), N = fbm(ca * 3 + 9 + t * 2, sa * 3 + 9 + t * 3), r = tr.mr(t) * (1 + (N - .5) * .35 * Math.min(1, t * 3)), y = M.y0 + t * M.H;
      P.push(M.x + ca * r, y + (N - .5) * 5 * t, M.z + sa * r);
      if (k === 0) { c.set(0x5c8a3f).lerp(q.set(0x7a4f3f), smooth(.1, .32, t + N * .2 - .1)).lerp(q.set(0x4a2f32), smooth(.5, .95, t)); const st = Math.abs(Math.sin(a * 3.5 + N * 5)); if (st < .16 + t * .1 && t > .42 + N * .2) c.set(st < .08 + t * .07 ? 0xffd23f : 0xff6a1a); }
      else c.set(0x8296b8).lerp(q.set(0xf6fbff), smooth(.3, .52, N + t * .25));
      C.push(c.r, c.g, c.b); }
    for (let j = 0; j < Q; j++) for (let i = 0; i < S; i++) { const a = j * (S + 1) + i, cx = P[a * 3], cy = P[a * 3 + 1], cz = P[a * 3 + 2]; let hit = 0; for (let s = 0; s < n && !hit; s += 2) if (Math.abs(tr.tx[s] * (cx - tr.x[s]) + tr.tz[s] * (cz - tr.z[s])) < 6 && Math.hypot(cx - tr.x[s], cz - tr.z[s]) < TW + 5 && cy < tr.y[s] + TH + 2 && cy > tr.y[s] - 14) hit = 1; if (!hit) I.push(a, a + S + 1, a + 1, a + 1, a + S + 1, a + S + 2); }
    const mg = new T.BufferGeometry(); mg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); mg.setAttribute('color', new T.Float32BufferAttribute(C, 3)); mg.setIndex(I); mg.computeVertexNormals(); add(mg, L({ vertexColors: true, flatShading: true }), { cast: true });
    if (k === 0) { const m = add(new T.CircleGeometry(tr.mr(1) * 1.05, 24).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xffa53a })); m.position.set(M.x, M.y0 + M.H - 3, M.z); }
  }

  // ---- start gate, ramps, boost pads
  const p0 = tr.at(0, 0), h0 = tr.head(0), ck = TEX.checker(), line = add(new T.PlaneGeometry(d.hw * 2, 2.4).rotateX(-Math.PI / 2), L({ map: ck })); line.position.copy(p0).y += .07; line.rotation.y = h0;
  const gb = new Builder(), cA = [0xff4f58, 0x5d5878, 0xe23b4e, 0x57f0ff][k]; for (const s of [-1, 1]) gb.c(.6, .8, 9, cA, s * (W + .8), 4, 0).s(1, 0xffcf3f, s * (W + .8), 9, 0); gb.b(W * 2 + 2, .4, 1, cA, 0, 9.1, 0).b(W * 2 + 2, .4, 1, cA, 0, 6.3, 0);
  const gate = gb.mesh(MAT.kart); gate.position.copy(p0); gate.rotation.y = h0; g.add(gate);
  const ban = new T.Mesh(new T.BoxGeometry(W * 2 + 1, 2.6, .5), new T.MeshLambertMaterial({ map: canvasTex(1024, 128, (c, w, h) => { for (let x = 0; x < 64; x++) for (let y = 0; y < 8; y++) if (x < 10 || x > 53) { c.fillStyle = (x + y) % 2 ? '#fff' : '#17101f'; c.fillRect(x * 16, y * 16, 16, 16); } c.fillStyle = '#c8f23a'; c.fillRect(160, 0, 704, 128); c.fillStyle = '#1d1233'; c.font = '86px "Titan One",sans-serif'; c.textAlign = 'center'; c.fillText('GRUMBLE GP', 512, 94, 660); }) })); ban.position.y = 7.7; ban.rotation.y = Math.PI; gate.add(ban);
  const pt = TEX.pad(), pm = new T.MeshBasicMaterial({ map: pt }); anim.push((dt, t) => pt.offset.y = -t * 1.6 % 1);
  const strip = (s0, len, a, b, y0, y1, mat) => { const P = [], U = [], I = [], q = 6; for (let j = 0; j <= q; j++) { const s = s0 + len * j / q, i = tr.w(Math.round(s / tr.st)), y = tr.yAt(s) + mix(y0, y1, j / q), f = s - Math.round(s / tr.st) * tr.st; for (const l of [a, b]) { P.push(tr.x[i] + tr.rx[i] * l + tr.tx[i] * f, y, tr.z[i] + tr.rz[i] * l + tr.tz[i] * f); U.push((l - a) / (b - a) * Math.max(1, Math.round((b - a) / 4)), j / q * 2); } if (j) { const o = j * 2; I.push(o - 2, o - 1, o, o - 1, o + 1, o); } } const e = new T.BufferGeometry(); e.setAttribute('position', new T.Float32BufferAttribute(P, 3)); e.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); e.setIndex(I); e.computeVertexNormals(); return add(e, mat); };
  for (const p of tr.pads) { const w = p.wide ? d.hw : 2.2; if (p.wide) p.lat = 0; p.w = w; strip(p.i * tr.st - 3, 6, p.lat - w, p.lat + w, .1, .1, pm); }
  for (const r of tr.ramps) { const w = W - .1; strip(r.s, r.len, -w, w, .06, r.h, pm); const i = tr.w(Math.round((r.s + r.len) / tr.st)), q = tr.at(i, 0), m = add(new T.PlaneGeometry(w * 2, r.h + .4), L({ color: cA, side: T.DoubleSide })); m.position.set(q.x, q.y + r.h / 2 - .2, q.z); m.rotation.y = tr.head(i); }

  // ---- scenery
  const V = new T.Vector3(), QN = new T.Quaternion(), S3 = new T.Vector3(), M4 = new T.Matrix4(), E = new T.Euler();
  const inst = (b, list, mat = MAT.matte) => { const o = b.geos(); for (const key of ['lit', 'glow']) if (o[key] && list.length) { const m = new T.InstancedMesh(o[key], key === 'lit' ? mat : MAT.glow, list.length); list.forEach((a, i) => m.setMatrixAt(i, M4.compose(V.set(a[0], a[1], a[2]), QN.setFromEuler(E.set(a[5] || 0, a[3], 0)), S3.setScalar(a[4])))); m.castShadow = key === 'lit' && !d.space; m.computeBoundingSphere(); g.add(m); } };
  const spots = (cnt, near, far, s0, s1, face, minY = -99) => { const o = []; for (let t = 0; t < cnt * 6 && o.length < cnt; t++) { const i = R() * n | 0; if (isT(i)) continue; const s = R() < .5 ? -1 : 1, l = W + near + R() * R() * (far - near), p = tr.at(i, s * l); if (tr.dist(p.x, p.z) < W + near - .8) continue; if (M && Math.hypot(p.x - M.x, p.z - M.z) < M.R * .9) continue; const y = H(p.x, p.z); if (y < minY) continue; o.push([p.x, y - .25, p.z, face ? tr.head(i) - s * Math.PI / 2 : R() * 6.28, s0 + R() * (s1 - s0)]); } return o; };
  if (k === 0) { inst(PROPS.palm(), spots(120, 2, 26, .8, 1.35, 0, .3)); inst(PROPS.umbrella(), spots(26, 2.5, 12, .8, 1, 0, .6)); inst(PROPS.boulder(), spots(40, 3, 30, .6, 1.8, 0)); inst(PROPS.hut(), spots(9, 8, 22, 1, 1.3, 1, .8)); }
  if (k === 1) { inst(PROPS.tree(), spots(110, 2.5, 40, .9, 2)); inst(PROPS.grave(), spots(120, 2, 22, .8, 1.3, 1)); inst(PROPS.cross(), spots(50, 2, 22, .8, 1.2, 1)); inst(PROPS.pumpkin(), spots(45, 1.6, 6, .9, 1.5, 1));
    const la = []; for (let i = 0; i < n; i += 13) if (!isT(i)) { const s = i % 2 ? 1 : -1, p = tr.at(i, s * (W + 1.6)); la.push([p.x, p.y - .3, p.z, tr.head(i) + (s > 0 ? 0 : Math.PI), 1.2]); } inst(PROPS.lamp(), la);
    const tw = []; const [a, e] = runs[0]; for (let i = a; i <= e; i += 14) for (const s of [-1, 1]) for (const o of [6, 34]) { const p = tr.at(i, s * (W + o)); if (tr.dist(p.x, p.z) > W + 5.2 && (o < 9 || R() < .5)) tw.push([p.x, tr.y[tr.w(i)] - 6, p.z, R() * 6, .8 + R() * .4 + (o > 9 ? .5 : 0)]); } inst(PROPS.tower(), tw);
    const bats = [], bg = new Builder(); bg.s(.3, 0x120c20, 0, 0, 0); for (const s of [-1, 1]) bg.add(new T.ConeGeometry(.5, 1.5, 3), 0x120c20, s * .9, .15, 0, 0, 0, -s * 1.4, 1, 1, .1); const bo = bg.geos().lit; for (let i = 0; i < 26; i++) { const m = new T.Mesh(bo, MAT.matte), q = tr.at(R() * n | 0, 0); m.userData = [q.x, q.y + 11 + R() * 10, q.z, R() * 6, 8 + R() * 18]; g.add(m); bats.push(m); } anim.push((dt, t) => bats.forEach((m, i) => { const u = m.userData, a = u[3] + t * (.5 + i % 3 * .2); m.position.set(u[0] + Math.cos(a) * u[4], u[1] + Math.sin(t * 2 + i) * 2, u[2] + Math.sin(a) * u[4]); m.rotation.y = -a; m.scale.set(1, .6 + Math.sin(t * 14 + i) * 1.6, 1); })); }
  if (k === 2) { inst(PROPS.pine(), spots(230, 2, 60, .9, 2.1)); inst(PROPS.snowman(), spots(24, 1.8, 9, .8, 1.1, 1)); inst(PROPS.crystal(), spots(40, 2, 20, .7, 1.6)); inst(PROPS.boulder(), spots(30, 4, 40, .8, 2)); }
  if (k === 3) {
    const far = (c, a, b, s0, s1) => { const o = []; for (let i = 0; i < c; i++) { const j = R() * n | 0, s = R() < .5 ? -1 : 1, p = tr.at(j, s * (W + a + R() * (b - a)), (R() - .6) * 40); if (tr.dist(p.x, p.z) > W + a * .7) o.push([p.x, p.y, p.z, R() * 6, s0 + R() * (s1 - s0), R() * 6]); } return o; };
    inst(PROPS.asteroid(), far(170, 8, 90, .4, 2.6), MAT.rock); inst(PROPS.satellite(), far(12, 14, 40, .8, 1.3)); inst(PROPS.crystal(R, 0xff5fc4, 0xffb3e4), far(50, 8, 40, .8, 2.2));
    for (const [x, y, z, r, c1, c2, ring] of [[330, 90, 260, 70, '#ff8f4d', '#ffd27a', 1], [-330, 40, 120, 48, '#3fc4b0', '#a8f0d0', 0], [60, -120, -40, 62, '#7a5cff', '#c39bff', 0], [-210, 130, -330, 40, '#ff5f7a', '#ffb3a0', 1]]) {
      const tx = canvasTex(256, 128, (c, w, h) => { for (let q = 0; q < h; q++) { c.fillStyle = c1; c.fillRect(0, q, w, 1); c.globalAlpha = fbm(q / 9, r) * 1.2 % 1; c.fillStyle = c2; c.fillRect(0, q, w, 1); c.globalAlpha = 1; } }), m = add(new T.SphereGeometry(r, 36, 24), L({ map: tx, emissive: new T.Color(c1), emissiveIntensity: .18, fog: false }), { rec: false }); m.position.set(x, y, z); m.rotation.z = .3; anim.push(dt => m.rotation.y += dt * .03);
      if (ring) { const q = add(new T.RingGeometry(r * 1.35, r * 2, 64), new T.MeshBasicMaterial({ color: c2, side: T.DoubleSide, transparent: true, opacity: .6, fog: false }), { rec: false }); q.position.set(x, y, z); q.rotation.set(1.25, .3, 0); }
    }
    const hoop = new Builder(); hoop.glow = true; hoop.t(13, .35, 0x57f0ff, 0, 0, 0).t(14.2, .2, 0xff5fc4, 0, 0, 0); const hg = hoop.geos().glow; for (let f = .03; f < 1; f += .083) { const i = Math.round(f * n), m = new T.Mesh(hg, MAT.glow); m.position.copy(tr.at(i, 0, 3)); m.rotation.y = tr.head(i); g.add(m); anim.push(dt => m.rotation.z += dt * .4); }
  }
  const movers = d.movers.at.map((f, j) => { const m = PROPS[d.movers.kind]().mesh(MAT.matte); m.scale.setScalar(1.1); g.add(m); return { m, i: Math.round(f * n), amp: d.movers.amp, sp: d.movers.sp * (1 + j * .12), ph: j * 2, kind: d.movers.kind, x: 0, z: 0, y: 0 }; });

  // ---- light
  const sun = new T.DirectionalLight(d.sunCol, d.sunI), dir = new T.Vector3(...d.sky.sun); if (k === 1) dir.set(-.5, .8, .5); if (d.space) dir.set(.5, .9, .4); dir.normalize(); if (dir.y < .5) { dir.y = .6; dir.normalize(); }
  sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); const sc = sun.shadow.camera; sc.left = sc.bottom = -46; sc.right = sc.top = 46; sc.near = 1; sc.far = 220; sun.shadow.bias = -.0006; sun.shadow.normalBias = .06; g.add(sun, sun.target, new T.HemisphereLight(...d.hemi));
  return { d, k, tr, g, sky, movers, H, M, fog: new T.Fog(...d.fog),
    update(dt, t, f) { for (const a of anim) a(dt, t); sun.target.position.copy(f); sun.position.copy(f).addScaledVector(dir, 110);
      for (const m of movers) { const w = Math.sin(t * m.sp + m.ph), l = w * m.amp; tr.at(m.i, l, m.kind === 'ghost' ? .5 + Math.sin(t * 2.4 + m.ph) * .4 : 0, m.m.position); m.x = m.m.position.x; m.y = m.m.position.y; m.z = m.m.position.z; m.m.rotation.y = tr.head(m.i) + Math.PI; if (m.kind === 'snowball' || m.kind === 'meteor') m.m.children.forEach(c => { c.rotation.z = l * .6; c.position.set(Math.sin(l * .6) * 1.6, 1.6 - Math.cos(l * .6) * 1.6, 0); }); if (m.kind === 'crab') m.m.position.y += Math.abs(Math.sin(t * 12)) * .18; } },
    dispose() { g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); const m = o.material; if (m && !m.keep) { m.map?.dispose(); m.dispose(); } }); own.forEach(o => o.dispose()); sun.shadow.map?.dispose(); } };
}
