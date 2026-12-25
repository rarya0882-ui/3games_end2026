// Everything you see is built from simple shapes merged into one mesh each.
import * as T from 'three';

export const rnd = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

export function merge(parts) {
  let nv = 0, ni = 0;
  for (const p of parts) { nv += p.g.attributes.position.count; ni += p.g.index ? p.g.index.count : p.g.attributes.position.count; }
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Float32Array(nv * 3), I = new Uint32Array(ni);
  let v = 0, k = 0; const c = new T.Color();
  for (const { g, color, m } of parts) {
    g.applyMatrix4(m); c.set(color);
    const n = g.attributes.position.count;
    P.set(g.attributes.position.array, v * 3); N.set(g.attributes.normal.array, v * 3);
    for (let i = 0; i < n; i++) { C[(v + i) * 3] = c.r; C[(v + i) * 3 + 1] = c.g; C[(v + i) * 3 + 2] = c.b; }
    if (g.index) for (let i = 0; i < g.index.count; i++) I[k++] = g.index.array[i] + v; else for (let i = 0; i < n; i++) I[k++] = i + v;
    v += n; g.dispose();
  }
  const o = new T.BufferGeometry();
  o.setAttribute('position', new T.BufferAttribute(P, 3)); o.setAttribute('normal', new T.BufferAttribute(N, 3)); o.setAttribute('color', new T.BufferAttribute(C, 3));
  o.setIndex(new T.BufferAttribute(I, 1)); return o;
}

// Builder: s = ball, b = box, c = cylinder/cone, t = ring. Set .glow for parts that shine in the dark.
export class Builder {
  constructor() { this.lit = []; this.shine = []; this.glow = false; }
  add(g, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
    const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(sx, sy, sz));
    (this.glow ? this.shine : this.lit).push({ g, color, m }); return this;
  }
  s(r, col, x, y, z, sx = 1, sy = 1, sz = 1) { return this.add(new T.SphereGeometry(r, 14, 10), col, x, y, z, 0, 0, 0, sx, sy, sz); }
  b(w, h, d, col, x, y, z, rx, ry, rz) { return this.add(new T.BoxGeometry(w, h, d), col, x, y, z, rx, ry, rz); }
  c(a, b, h, col, x, y, z, rx, ry, rz, seg = 10) { return this.add(new T.CylinderGeometry(a, b, h, seg), col, x, y, z, rx, ry, rz); }
  t(R, r, col, x, y, z, rx, ry, rz, arc = Math.PI * 2) { return this.add(new T.TorusGeometry(R, r, 8, 18, arc), col, x, y, z, rx, ry, rz); }
  rock(r, col, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0) { const g = new T.IcosahedronGeometry(r, 0); return this.add(g, col, x, y, z, 0, ry, 0, sx, sy, sz); }
  geos() { return { lit: this.lit.length ? merge(this.lit) : null, glow: this.shine.length ? merge(this.shine) : null }; }
  mesh(mat = MAT.kart, shadow = true) {
    const g = new T.Group(), o = this.geos();
    if (o.lit) { const m = new T.Mesh(o.lit, mat); m.castShadow = shadow; g.add(m); }
    if (o.glow) g.add(new T.Mesh(o.glow, MAT.glow));
    return g;
  }
}
export const MAT = {
  kart: new T.MeshPhongMaterial({ vertexColors: true, shininess: 70, specular: 0x3a3a44 }),
  matte: new T.MeshLambertMaterial({ vertexColors: true }),
  rock: new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }),
  glow: new T.MeshBasicMaterial({ vertexColors: true }),
};
Object.values(MAT).forEach(m => m.keep = true);

// ---- the eight racers: speed, acceleration, handling, weight are out of 5
export const RACERS = [
  { id: 'ember', name: 'Ember the dragon', col: 0xf0452c, kart: 0xffc22e, st: [4, 3, 3, 3] },
  { id: 'mossy', name: 'Mossy the goblin', col: 0x6cc23a, kart: 0x9c5a2c, st: [2, 5, 5, 1] },
  { id: 'blink', name: 'Blink the cyclops', col: 0x4a8dff, kart: 0xff7a2e, st: [4, 2, 3, 4] },
  { id: 'gloop', name: 'Gloop the slime', col: 0x2fe0c0, kart: 0xe84fa8, st: [3, 5, 3, 2] },
  { id: 'vesper', name: 'Vesper the bat', col: 0x8a4fe0, kart: 0x2a2440, st: [3, 4, 5, 1] },
  { id: 'brr', name: 'Brr the yeti', col: 0xeaf6ff, kart: 0x2f7fd8, st: [5, 1, 2, 5] },
  { id: 'rind', name: 'Rind the pumpkin king', col: 0xff8a1e, kart: 0x3f8f3a, st: [4, 3, 2, 4] },
  { id: 'inky', name: 'Inky the kraken', col: 0xe0457e, kart: 0x23b5d3, st: [3, 3, 4, 3] },
];
const W = 0xffffff, K = 0x17101f;
const dark = (c, f = .65) => new T.Color(c).multiplyScalar(f).getHex(T.SRGBColorSpace);

function eyes(b, y, z, gap, r, look = K) { for (const s of [-1, 1]) b.s(r, W, s * gap, y, z).s(r * .55, look, s * gap * .9, y, z + r * .62); }

function driver(r) {
  const b = new Builder(), c = r.col, d = dark(c);
  switch (r.id) {
    case 'ember':
      b.s(.5, c, 0, .45, 0, 1, 1.15, .9).s(.38, 0xffd98a, 0, .42, .2, .9, 1.1, .8).s(.52, c, 0, 1.3, .05).s(.34, c, 0, 1.17, .5, 1, .75, 1.1);
      eyes(b, 1.5, .4, .22, .16); for (const s of [-1, 1]) { b.c(0, .1, .5, 0xffe9b8, s * .28, 1.85, -.15, -.5, 0, -s * .3).s(.05, K, s * .12, 1.25, .84); b.add(new T.ConeGeometry(.55, 1.1, 3), 0xff8a3a, s * .85, .95, -.35, 0, 0, -s * 1.15, 1, 1, .12); }
      for (let i = 0; i < 4; i++) b.c(0, .12, .28, 0xffc22e, 0, 1.75 - i * .36, -.38 - (i ? .1 : 0), -.9); break;
    case 'mossy':
      b.s(.42, 0x7a4a26, 0, .4, 0, 1, 1.1, .9).s(.52, c, 0, 1.2, 0, 1.1, .9, 1); eyes(b, 1.32, .42, .22, .17, 0xb3261e);
      for (const s of [-1, 1]) b.c(0, .2, .95, c, s * .95, 1.35, -.05, 0, 0, -s * 1.25).c(0, .05, .16, W, s * .16, 1.05, .5);
      b.s(.14, d, 0, 1.15, .56).c(.3, .5, .28, 0xb3261e, 0, 1.72, 0).c(0, .3, .6, 0xb3261e, .06, 2.1, -.08, -.25, 0, -.2); break;
    case 'blink':
      b.s(.55, c, 0, .5, 0, 1.05, 1.1, .95).s(.6, c, 0, 1.3, 0); b.s(.36, W, 0, 1.42, .36).s(.2, 0x1fae6a, 0, 1.42, .61).s(.1, K, 0, 1.42, .75);
      b.c(0, .17, .5, 0xffe9b8, 0, 2.08, .05).b(.4, .06, .1, K, 0, .98, .52); for (const s of [-1, 1]) b.s(.2, d, s * .62, .6, .15); break;
    case 'gloop':
      b.s(.72, c, 0, .6, 0, 1, 1.05, 1).s(.42, c, .05, 1.35, 0).s(.2, c, .1, 1.78, 0); eyes(b, 1.02, .58, .25, .18);
      b.s(.13, 0x0a5c4e, 0, .66, .68, 1.6, .8, .5); for (const [x, y] of [[-.5, .7], [.45, .4], [-.2, 1.5]]) b.s(.09, 0xc6fff2, x, y, .5); break;
    case 'vesper':
      b.s(.42, c, 0, .45, 0, 1, 1.15, .9).s(.5, c, 0, 1.25, 0); eyes(b, 1.35, .4, .2, .15, 0xd4145a);
      for (const s of [-1, 1]) { b.c(0, .22, .75, d, s * .32, 1.9, -.02, 0, 0, -s * .2).c(.05, 0, .16, W, s * .1, 1.02, .46); for (let i = 0; i < 3; i++) b.add(new T.ConeGeometry(.3, 1.2 - i * .2, 3), i % 2 ? d : 0x5b2fa8, s * (.75 + i * .14), 1 - i * .3, -.3, 0, 0, -s * (1.05 + i * .35), 1, 1, .15); }
      b.s(.08, K, 0, 1.2, .5); break;
    case 'brr':
      b.s(.66, c, 0, .55, 0, 1.05, 1.1, .95).s(.6, c, 0, 1.35, 0).s(.4, 0x8fc4ea, 0, 1.3, .32, 1, .85, .7); eyes(b, 1.45, .55, .17, .12);
      for (const s of [-1, 1]) { b.t(.3, .09, 0x5a4a6e, s * .6, 1.75, 0, 0, 0, s > 0 ? -.6 : 2.3, 2.2).s(.27, c, s * .7, .7, .2); }
      for (let i = 0; i < 9; i++) { const a = i * .7; b.c(0, .16, .4, i % 2 ? c : 0xcfe6f7, Math.cos(a) * .5, 1.75, Math.sin(a) * .35 - .1, Math.sin(a) * .9, 0, -Math.cos(a) * .9); } b.b(.3, .08, .08, K, 0, 1.12, .62); break;
    case 'rind':
      b.s(.42, 0x3a2350, 0, .4, 0, 1, 1.2, .9); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; b.s(.42, i % 2 ? c : 0xf07410, Math.cos(a) * .3, 1.3, Math.sin(a) * .3, .85, 1.1, .85); }
      b.c(.08, .12, .3, 0x3f7a2a, 0, 1.85, 0, .2); b.t(.3, .06, 0xffd23f, 0, 1.82, 0, Math.PI / 2); for (let i = 0; i < 6; i++) b.c(0, .09, .3, 0xffd23f, Math.cos(i * 1.047) * .3, 1.98, Math.sin(i * 1.047) * .3);
      b.glow = true; for (const s of [-1, 1]) b.c(0, .16, .22, 0xffee66, s * .24, 1.42, .62, 0, 0, 0, 3); b.b(.5, .1, .1, 0xffee66, 0, 1.08, .64).b(.1, .16, .1, 0xffee66, -.12, 1.14, .65).b(.1, .16, .1, 0xffee66, .12, 1.03, .65); b.glow = false; break;
    case 'inky':
      b.s(.58, c, 0, 1.3, -.05, 1, 1.25, 1).s(.46, c, 0, .65, 0); eyes(b, 1.15, .45, .26, .2); b.t(.12, .04, d, 0, .82, .47);
      for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + .5; b.t(.32, .11, i % 2 ? c : d, Math.cos(a) * .55, .4, Math.sin(a) * .5, 0, -a, .4, 3.4); }
      for (const [x, y, z] of [[.25, 1.85, .28], [-.3, 1.7, .32], [0, 1.95, .1]]) b.s(.1, 0xffc6dd, x, y, z); break;
  }
  return b.mesh();
}

const wheelGeo = () => { const b = new Builder(); b.c(.42, .42, .36, 0x1c1824, 0, 0, 0, 0, 0, Math.PI / 2, 14).c(.22, .22, .4, 0xf2f2f2, 0, 0, 0, 0, 0, Math.PI / 2, 8).b(.42, .1, .34, 0xb9b3c8, 0, 0, 0); return b.geos().lit; };
let WG;
export function makeKart(r) {
  WG ||= wheelGeo();
  const g = new T.Group(), body = new T.Group(), k = r.kart, k2 = dark(k, .6), b = new Builder();
  b.b(1.25, .3, 2.5, k, 0, .5, 0).s(.72, k, 0, .55, 1.15, .95, .45, .95).b(1.7, .16, .4, k2, 0, .42, 1.75).b(.5, .34, 1.4, k, -.72, .55, -.1).b(.5, .34, 1.4, k, .72, .55, -.1)
    .b(1.1, .9, .22, k2, 0, .95, -.75, -.18).b(1.5, .1, .5, r.col, 0, 1.18, -1.35).b(.1, .5, .3, k2, -.6, .9, -1.3).b(.1, .5, .3, k2, .6, .9, -1.3)
    .t(.24, .05, 0x222028, 0, 1.0, .62, -.6).c(.05, .05, .5, 0x222028, 0, .85, .8, 1);
  for (const s of [-1, 1]) b.c(.13, .16, .7, 0xc9c6d6, s * .36, .62, -1.45, Math.PI / 2 - .2).c(.09, .09, .1, 0x111015, s * .36, .69, -1.8, Math.PI / 2 - .2).s(.13, 0xfff6c8, s * .42, .62, 1.72);
  const bodyMesh = b.mesh(); body.add(bodyMesh);
  const drv = driver(r); drv.position.set(0, .62, -.1); drv.scale.setScalar(1.05); body.add(drv); g.add(body);
  const wheels = [[-.92, 1.12], [.92, 1.12], [-.95, -1.05], [.95, -1.05]].map(([x, z], i) => { const h = new T.Group(), w = new T.Mesh(WG, MAT.kart); w.castShadow = true; h.position.set(x, .42, z); if (i > 1) h.scale.setScalar(1.12); h.add(w); g.add(h); return h; });
  const shield = new T.Mesh(new T.SphereGeometry(2.1, 20, 14), new T.MeshPhongMaterial({ color: 0x9fd8ff, transparent: true, opacity: .32, shininess: 120, specular: 0xffffff, depthWrite: false }));
  shield.position.y = 1.1; shield.visible = false; g.add(shield);
  return { g, body, drv, wheels, shield };
}

// ---- things that live on the tracks
export const PROPS = {
  palm(r) { const b = new Builder(); let x = 0, y = 0; for (let i = 0; i < 7; i++) { b.c(.32 - i * .025, .4 - i * .025, 1.35, i % 2 ? 0xa9743d : 0x8f5f30, x, y + .6, 0, 0, 0, -.06 * i, 7); y += 1.2; x += .07 * i; }
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28, g = new T.ConeGeometry(.75, 4.2, 4, 3), p = g.attributes.position; for (let j = 0; j < p.count; j++) { const t = (p.getY(j) + 2.1); p.setXYZ(j, p.getX(j), t, p.getZ(j) * .12); const q = t / 4.2; p.setY(j, Math.sin(q * 1.9) * 2.6 * .8); p.setZ(j, p.getZ(j) - q * q * 2.6 - q * 1.4); } g.computeVertexNormals(); b.add(g, i % 2 ? 0x3fae49 : 0x2b8f3f, x, y - .4, 0, 0, a, 0); }
    b.s(.3, 0x5a3a1e, x + .4, y - .5, .2).s(.3, 0x5a3a1e, x - .3, y - .5, .3); return b; },
  umbrella() { const b = new Builder(); b.c(.08, .08, 3.4, W, 0, 1.7, 0); for (let i = 0; i < 8; i++) b.add(new T.ConeGeometry(2, .9, 1, 1, true, i * Math.PI / 4, Math.PI / 4), i % 2 ? 0xff4f58 : W, 0, 3.4, 0); b.b(1, .15, 2.4, 0x2fb6d8, 1.6, .4, 0).b(1, .15, 1, 0x2fb6d8, 1.6, .75, -1.4, .9); return b; },
  boulder() { return new Builder().rock(1.4, 0x8d7f74, 0, .6, 0, 1.2, .9, 1).rock(.8, 0xa3958a, 1.4, .3, .5); },
  hut() { const b = new Builder(); b.c(2.6, 2.6, 2.6, 0xd9a760, 0, 1.8, 0, 0, 0, 0, 8).c(.2, 3.8, 2.6, 0xb5853f, 0, 4.2, 0, 0, 0, 0, 8).b(1.3, 1.9, .3, 0x5b3719, 0, 1.4, 2.4); for (const s of [-1, 1]) b.b(.8, .8, .2, 0x7fe3ff, s * 1.6, 2, 2.05, 0, s * .6); return b; },
  tree() { const b = new Builder(), c = 0x2b2233; b.c(.22, .5, 4, c, 0, 2, 0, 0, 0, .08, 6); for (const [a, h, l, t] of [[.4, 3, 2.6, .9], [2.3, 3.6, 2.4, .8], [4.2, 2.6, 2.2, 1.1], [5.4, 4.1, 2, .5], [1.4, 4.2, 1.8, .4]]) { b.add(new T.CylinderGeometry(.04, .16, l, 5).translate(0, l / 2, 0), c, 0, h, 0, t, a, 0).add(new T.CylinderGeometry(.02, .08, l * .5, 4).translate(0, l * .25, 0), c, Math.sin(a) * Math.sin(t) * l * .6, h + Math.cos(t) * l * .6, Math.cos(a) * Math.sin(t) * l * .6, t - .9, a, .5); } return b; },
  grave() { const b = new Builder(); b.b(1.2, 1.3, .3, 0x7d7a92, 0, .6, 0).c(.6, .6, .3, 0x7d7a92, 0, 1.25, 0, Math.PI / 2, 0, 0, 14).b(1.6, .3, .8, 0x5e5b74, 0, .1, 0).b(.5, .1, .34, 0x55526a, 0, 1.2, 0).b(.1, .6, .34, 0x55526a, 0, 1.05, 0); return b; },
  cross() { return new Builder().b(.3, 2.2, .3, 0x6d6a84, 0, 1, 0).b(1.2, .3, .3, 0x6d6a84, 0, 1.5, 0).b(1, .4, .8, 0x55526a, 0, .1, 0); },
  lamp() { const b = new Builder(); b.c(.09, .16, 3.4, 0x1b1626, 0, 1.7, 0).b(.8, .1, .1, 0x1b1626, .3, 3.3, 0).b(.5, .1, .5, 0x1b1626, .62, 3.2, 0); b.glow = true; b.b(.34, .5, .34, 0xffb648, .62, 2.85, 0); return b; },
  pumpkin() { const b = new Builder(); for (let i = 0; i < 6; i++) b.s(.45, i % 2 ? 0xe8761a : 0xc95f10, Math.cos(i * 1.05) * .3, .4, Math.sin(i * 1.05) * .3); b.c(.05, .1, .3, 0x4a6b2a, 0, .95, 0); b.glow = true; b.c(0, .13, .16, 0xffe14d, -.2, .5, .68, 0, 0, 0, 3).c(0, .13, .16, 0xffe14d, .2, .5, .68, 0, 0, 0, 3).b(.45, .09, .1, 0xffe14d, 0, .26, .68); return b; },
  tower() { const b = new Builder(), s = 0x5d5878; b.c(4, 4.6, 26, s, 0, 13, 0, 0, 0, 0, 12).c(4.9, 4.2, 2.2, 0x6f6a8c, 0, 26.6, 0, 0, 0, 0, 12).c(0, 5.4, 9, 0x33204f, 0, 32, 0, 0, 0, 0, 12).c(.08, .08, 4, 0x1b1626, 0, 38, 0).b(1.8, 1, .08, 0xc4213c, .95, 39.3, 0); b.glow = true; for (let i = 0; i < 6; i++) for (const y of [9, 18, 23]) { const a = i * 1.047 + y; b.b(.9, 1.8, .3, (i + y) % 3 ? 0xffc04d : 0x3a3158, Math.sin(a) * 4.35 * (1 - (y - 13) * .006), y, Math.cos(a) * 4.35 * (1 - (y - 13) * .006), 0, a, 0); } return b; },
  pine() { const b = new Builder(); b.c(.25, .35, 1.6, 0x6b4630, 0, .7, 0, 0, 0, 0, 6); for (let i = 0; i < 4; i++) b.c(0, 2.1 - i * .42, 2.1, i % 2 ? 0x2c7560 : 0x24614f, 0, 2.1 + i * 1.3, 0, 0, 0, 0, 8).c(0, 1.5 - i * .3, 1.25, 0xf4fbff, 0, 2.62 + i * 1.3, 0, 0, 0, 0, 8); return b; },
  snowman() { const b = new Builder(); b.s(1, W, 0, .8, 0).s(.72, W, 0, 2.05, 0).s(.52, W, 0, 3, 0).c(0, .1, .6, 0xff8a1e, 0, 3, .7, Math.PI / 2).c(.45, .45, .6, K, 0, 3.7, 0).c(.75, .75, .08, K, 0, 3.4, 0).t(.5, .14, 0xe23b4e, 0, 2.62, 0, Math.PI / 2); for (const s of [-1, 1]) b.s(.07, K, s * .18, 3.15, .47).c(.05, .05, 1.4, 0x5a3a1e, s * 1.1, 2.3, 0, 0, 0, -s * 1); return b; },
  crystal(r, a = 0x7fdcff, c = 0xc6f3ff) { const b = new Builder(); b.glow = true; b.c(0, .55, 3.4, a, 0, 1.5, 0, 0, 0, .1, 6); b.glow = false; b.c(0, .45, 2.4, c, .7, 1, .2, 0, 0, -.5, 6).c(0, .4, 2, c, -.6, .8, -.2, .3, 0, .6, 6).c(0, .3, 1.4, a, .1, .6, .8, .7, 0, 0, 6); return b; },
  asteroid() { const b = new Builder(); b.rock(2, 0x7a6c8f, 0, 0, 0, 1.2, .9, 1).rock(1.2, 0x5f5374, 1.2, .5, .4).rock(1, 0x8d7ea6, -1.1, -.4, .6); return b; },
  satellite() { const b = new Builder(); b.c(1, 1, 3, 0xdfe3f0, 0, 0, 0, 0, 0, Math.PI / 2).s(1, 0xffc22e, 1.6, 0, 0).b(.2, .2, 11, 0x8890a8, 0, 0, 0); for (const s of [-1, 1]) for (const i of [0, 1]) b.b(2.4, .1, 1.7, 0x2b55c9, 0, 0, s * (2.4 + i * 2)); b.glow = true; b.s(.3, 0xff4f58, -1.7, 0, 0); return b; },
  // moving hazards
  crab() { const b = new Builder(), c = 0xff5a36; b.s(1, c, 0, .9, 0, 1.35, .7, 1); eyes(b, 1.75, .45, .4, .22); for (const s of [-1, 1]) { b.c(.07, .07, .6, c, s * .4, 1.45, .4); b.s(.5, 0xff7a4d, s * 1.6, 1.1, .7, 1, .8, 1.1).c(0, .25, .8, 0xff7a4d, s * 1.45, 1.4, 1.2, 1.2).c(.12, .12, .8, c, s * 1.3, .9, .4, 0, 0, 1.2); for (let i = 0; i < 3; i++) b.c(.05, .1, 1.1, 0xd9431f, s * 1.45, .45, -.5 + i * .4, 0, 0, s * .8); } return b; },
  ghost() { const b = new Builder(); b.glow = true; b.s(1, 0xcfe4ff, 0, 2, 0).c(1, 1.15, 1.6, 0xcfe4ff, 0, 1.25, 0, 0, 0, 0, 14); for (let i = 0; i < 6; i++) b.c(.35, 0, .7, 0xb5cdf5, Math.cos(i * 1.05) * .75, .2, Math.sin(i * 1.05) * .75); for (const s of [-1, 1]) b.s(.2, 0x20183a, s * .35, 2.2, .88, .8, 1.3, .5).s(.3, 0xcfe4ff, s * 1.1, 1.6, .5); b.s(.24, 0x20183a, 0, 1.6, 1, 1, 1.3, .5); return b; },
  snowball() { const b = new Builder(); b.add(new T.IcosahedronGeometry(1.7, 2), 0xffffff, 0, 1.6, 0); for (let i = 0; i < 9; i++) { const a = i * 2.4, y = 1 - i / 4.5; b.s(.3, 0xbcd9ee, Math.cos(a) * Math.sqrt(1 - y * y) * 1.55, 1.6 + y * 1.55, Math.sin(a) * Math.sqrt(1 - y * y) * 1.55); } return b; },
  meteor() { const b = new Builder(); b.rock(1.5, 0x6d5a80, 0, 1.6, 0, 1.1, 1, 1).rock(.9, 0x8d7ea6, .8, 2, .6); b.glow = true; b.rock(.5, 0xff8f3a, -.9, 1.3, .9).rock(.4, 0xffd23f, .3, .7, 1.1); return b; },
};
