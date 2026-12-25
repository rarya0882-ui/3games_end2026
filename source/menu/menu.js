// The turntable behind the menu: one small world per game, all built from simple shapes.
import * as T from 'three';
import { RACERS, makeKart } from '../grumble-grand-prix/models.js';

const M = window.MENU, canvas = document.getElementById('gl'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const R = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 1, 80), table = new T.Group(); scene.add(table);
const sky = new T.HemisphereLight(0xffffff, 0x9a7f9a, 2); scene.add(sky);
const sun = new T.DirectionalLight(0xfff0d8, 2.6); sun.position.set(-6, 11, 15); sun.target.position.set(0, 0, 6); scene.add(sun, sun.target);
sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.normalBias = .04;
Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 7, bottom: -5, near: 1, far: 34 });

const mats = {}, mat = c => mats[c] ??= new T.MeshLambertMaterial({ color: c, flatShading: true });
const glow = c => mats['g' + c] ??= new T.MeshBasicMaterial({ color: c });
const add = (p, g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new T.Mesh(g, typeof m === 'object' ? m : mat(m)); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
const box = (w, h, d) => new T.BoxGeometry(w, h, d), cyl = (a, b, h, n = 12) => new T.CylinderGeometry(a, b, h, n), cone = (r, h, n = 7) => new T.ConeGeometry(r, h, n), ball = (r, d = 1) => new T.IcosahedronGeometry(r, d);
const group = (p, x = 0, y = 0, z = 0, ry = 0, s = 1) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); p.add(g); return g; };
const world = (i, top, side) => { const a = i * Math.PI * 2 / 3, w = group(table, Math.sin(a) * 6, 0, Math.cos(a) * 6, a); add(w, cyl(3, 3, .3, 48), top, 0, -.15); add(w, cyl(2.95, 2.1, 1, 24), side, 0, -.8); return w; };
const ticks = [], KART = Math.PI;

/* ---- 1. Grumble Grand Prix ---- */
{
  const w = world(0, '#6fd13c', '#8a4f2c');
  const road = add(w, new T.RingGeometry(1.35, 2.55, 48), '#4a3f63', 0, .02, 0, -Math.PI / 2); road.castShadow = false;
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; for (const r of [1.35, 2.55]) add(w, box(.13, .08, r * .2), i % 2 ? '#ff5f45' : '#fff', Math.cos(a) * r, .04, Math.sin(a) * r, 0, -a); }
  add(w, cone(1.15, 1.9, 9), '#6b4468', 0, .95, 0); add(w, cyl(.3, .42, .3, 9), glow('#ff8a24'), 0, 1.72, 0);
  const puffs = [0, 1, 2].map(i => add(w, ball(.24), '#ffffff', 0, 2.2, 0));
  for (const [x, z, h] of [[-2.72, .5, 1.25], [2.7, -.7, 1.4], [-1.6, -2.3, 1.2]]) { const p = group(w, x, 0, z); add(p, cyl(.06, .1, h, 6), '#a5713f', 0, h / 2, 0, 0, 0, .08); for (let i = 0; i < 6; i++) { const l = group(p, -.05, h, 0, i * 1.05); add(l, cone(.13, .75, 4), '#1f9e55', .32, -.05, 0, 0, 0, -1.9); } }
  const karts = [0, 3, 5].map(r => { const g = makeKart(RACERS[r % RACERS.length]).g; g.traverse(o => o.castShadow = true); const s = new T.Box3().setFromObject(g).getSize(new T.Vector3()); g.scale.setScalar(1.25 / Math.max(s.x, s.y, s.z)); w.add(g); return g; });
  ticks.push(t => {
    karts.forEach((g, i) => { const a = t * .55 + 1.2 + i * 2.05, r = 1.95 + (i - 1) * .16; g.position.set(Math.cos(a) * r, .03 + Math.abs(Math.sin(t * 9 + i)) * .03, -Math.sin(a) * r); g.rotation.y = a + KART; });
    puffs.forEach((p, i) => { const k = (t * .3 + i / 3) % 1; p.position.set(Math.sin(k * 3 + i) * .15 + k * .3, 1.9 + k * 1.3, 0); p.scale.setScalar(.5 + Math.sin(k * Math.PI) * 1.1); });
  });
}


/* ---- a small person, used by the other two worlds ---- */
const person = (p, x, z, ry, { skin = '#e9b48c', hair, top, leg, boot = '#1a1020', s = 1, gun, hat, robe }) => {
  const g = group(p, x, 0, z, ry, s);
  if (robe) add(g, cone(.24, .75, 10), top, 0, .37); else { for (const k of [-1, 1]) { add(g, cyl(.07, .06, .3, 7), leg, k * .085, .36); add(g, cyl(.075, .08, .22, 7), boot, k * .085, .11); } add(g, cyl(.15, .13, .4, 9), top, 0, .68); }
  add(g, ball(.16, 2), skin, 0, 1.02); add(g, new T.SphereGeometry(.185, 12, 8, 0, 7, 0, 1.75), hat || hair, 0, 1.05, -.02, -.25); if (hat) add(g, cyl(.25, .25, .03, 14), hat, 0, 1.08, .02);
  for (const k of [-1, 1]) add(g, box(.03, .05, .02), '#1a1020', k * .06, 1.0, .155);
  if (gun) { for (const k of [-1, 1]) add(g, cyl(.045, .045, .36, 6), top, k * .1, .78, .18, 1.5, 0, k * .3); add(g, box(.05, .1, .26), '#1a1020', 0, .82, .42); } else for (const k of [-1, 1]) add(g, cyl(.045, .045, .36, 6), top, k * .19, .68, 0, 0, 0, k * .2);
  return g;
};

/* ---- 2. Red Meridian ---- */
{
  const w = world(1, '#7d5a85', '#35203f');
  const lane = add(w, box(5.2, .02, .08), '#fff4e0', 0, .01, .5); lane.castShadow = false;
  add(w, box(4.4, .1, 1.7), '#c9a9b8', 0, .05, -1.35);
  const win = (x, z, W, H, D, c, lit) => { add(w, box(W, H, D), c, x, H / 2 + .1, z); for (let y = .45; y < H - .1; y += .36) for (let i = 0; i < Math.round(W / .28); i++) if ((i * 7 + Math.round(y * 9)) % 4) { const o = add(w, box(.14, .2, .02), glow(lit), x - W / 2 + .16 + i * .28, y + .1, z + D / 2 + .01); o.castShadow = false; } };
  win(-1.5, -1.45, 1.05, 2.1, .9, '#5b2f6e', '#ffd23e'); win(1.45, -1.4, 1.1, 1.6, .9, '#a3283c', '#ffe9b0');
  win(0, -1.6, 1.25, 2.4, 1, '#e9c9a0', '#6b3a5c');                                    // the art deco tower
  add(w, box(.95, .5, .8), '#e9c9a0', 0, 2.75, -1.6); add(w, box(.65, .4, .55), '#d9a35f', 0, 3.2, -1.6); add(w, cone(.3, 1, 8), '#ffd23e', 0, 3.9, -1.6);
  const taxi = group(w, -1.25, 0, .75, .35); add(taxi, box(1.5, .34, .68), '#ffc21f', 0, .36); add(taxi, box(.8, .3, .6), '#1a1020', -.05, .66); add(taxi, box(.76, .06, .62), '#ffc21f', -.05, .83); add(taxi, box(.24, .1, .14), '#fff4e0', -.05, .91);
  for (const x of [-.48, .48]) for (const z of [-.33, .33]) add(taxi, cyl(.18, .18, .12, 12), '#1a1020', x, .18, z, Math.PI / 2);
  add(taxi, box(.03, .1, .5), glow('#fff4e0'), .76, .4);
  const a = person(w, .15, 1.75, .25, { hair: '#e3122d', top: '#fff4e0', leg: '#2b2140', boot: '#e3122d', s: 1.12, gun: 1 }), b = person(w, 1.15, 1.35, .05, { skin: '#c98a5e', hair: '#1a1020', top: '#2467c9', leg: '#2b2140', boot: '#ffc21f', s: 1.15, gun: 1 });
  const ring = add(w, new T.RingGeometry(.5, .6, 32), new T.MeshBasicMaterial({ color: '#ffd23e', side: 2 }), 1.85, 1.1, -.35); ring.castShadow = false;
  const foe = person(w, 1.85, -.4, 0, { hair: '#1a1020', top: '#1a1020', leg: '#1a1020', hat: '#3b2a4a', gun: 1 });
  ticks.push(t => { const k = (t * .45) % 1; ring.scale.setScalar(1.5 - k); ring.material.color.set(k < .4 ? '#5bd06a' : k < .75 ? '#ffd23e' : '#ff3a3a'); a.position.y = Math.abs(Math.sin(t * 2)) * .03; b.position.y = Math.abs(Math.sin(t * 2 + 1)) * .03; foe.rotation.z = Math.sin(t * 1.4) * .05; });
}

/* ---- 3. Last Truck Out ---- */
{
  const w = world(2, '#6d3a22', '#2c140c'), fl = [];
  const flame = (x, y, z, s) => { const g = group(w, x, y, z, 0, s); const o = add(g, cone(.4, 1.5, 6), glow('#ff6a1a'), 0, .75), i = add(g, cone(.22, .9, 6), glow('#ffd23e'), 0, .45, .22); o.castShadow = i.castShadow = false; fl.push(g); };
  for (const [x, z, h] of [[-2.2, -1.2, 1.6], [-1.1, -2.2, 2], [.3, -2.45, 1.7], [1.5, -2, 2.1], [2.4, -.9, 1.6]]) { add(w, cyl(.07, .13, h, 6), '#2a1510', x, h / 2, z); add(w, cyl(.03, .05, .6, 5), '#2a1510', x + .18, h * .7, z, 0, 0, -.9); flame(x, 0, z + .25, .95); flame(x + .4, 0, z + .1, .65); flame(x, h * .75, z, .6); }
  const tr = group(w, -.15, 0, -.25, .3); add(tr, box(2.1, .85, .95), '#d8261c', -.35, .82); add(tr, box(.8, 1.0, .95), '#ef3a28', 1.1, .9); add(tr, box(2.95, .14, .98), '#fff0d8', .05, .55);
  add(tr, box(.5, .4, .97), '#2a2030', 1.27, 1.12); add(tr, box(.03, .38, .75), '#2a2030', 1.51, 1.12); add(tr, box(1.1, .5, .02), '#2a1510', -.45, .92, .48);
  for (const z of [.2, -.2]) add(tr, box(2.4, .06, .06), '#ffcf6a', -.1, 1.5, z); for (let i = 0; i < 7; i++) add(tr, box(.05, .05, .42), '#ffcf6a', -1.15 + i * .35, 1.5);
  for (const x of [-1, -.35, 1.05]) for (const z of [-.46, .46]) { add(tr, cyl(.28, .28, .2, 14), '#1c1214', x, .28, z, Math.PI / 2); add(tr, cyl(.12, .12, .22, 10), '#ffcf6a', x, .28, z, Math.PI / 2); }
  const lamps = [.25, -.25].map(z => add(tr, cyl(.1, .1, .14, 10), new T.MeshBasicMaterial(), 1.1, 1.47, z));
  const ppl = [person(w, -1.25, 1.55, .2, { hair: '#2a1510', top: '#ffc04a', robe: 1, s: .72 }), person(w, -.5, 1.8, .1, { hair: '#eee', top: '#5a2036', leg: '#2a1a20' }), person(w, .35, 1.8, 0, { skin: '#c98a5e', hair: '#eef4e6', top: '#3f9a8b', robe: 1 }), person(w, 1.15, 1.5, -.2, { hair: '#ffcf4a', top: '#d3246a', leg: '#1c1214' })];
  const sparks = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(120), 3)), new T.PointsMaterial({ color: '#ffb03a', size: .07 })); w.add(sparks); sparks.frustumCulled = false;
  ticks.push(t => {
    fl.forEach((g, i) => { g.scale.y = g.scale.x * (1 + Math.sin(t * 7 + i * 1.7) * .16 + Math.sin(t * 11 + i) * .1); g.rotation.z = Math.sin(t * 3 + i) * .08; g.rotation.y = t * .5 + i; });
    lamps.forEach((l, i) => l.material.color.set(Math.floor(t * 3) % 2 === i ? '#ff3a28' : '#ffe9b0')); ppl.forEach((p, i) => p.rotation.z = Math.sin(t * 1.6 + i) * .03);
    const P = sparks.geometry.attributes.position; for (let i = 0; i < 40; i++) { const k = (t * .16 + i * .618) % 1; P.setXYZ(i, Math.sin(i * 9.1) * 2.6 + Math.sin(t + i) * .2, k * 4, Math.cos(i * 5.3) * 2 - .6); } P.needsUpdate = true;
  });
}

/* ---- camera, resize, loop ---- */
let ratio = Math.min(devicePixelRatio, 2);
function size() {
  const w = innerWidth, h = innerHeight, wide = w > h; R.setPixelRatio(ratio); R.setSize(w, h, false); cam.aspect = w / h;
  // keep the front world whole, and move it clear of the text: right on a laptop, up on a phone
  const d = wide ? 14.5 : Math.min(20, 6.6 / (2 * Math.tan(Math.PI / 12) * cam.aspect)); cam.position.set(0, 4.6 + (d - 14) * .32, 6 + d); cam.lookAt(0, 1, 6);
  cam.setViewOffset(w, h, wide ? -w * .25 : 0, wide ? 0 : h * .19, w, h); cam.updateProjectionMatrix();
}
addEventListener('resize', size); size();
let rot = -M.turn, slow = 0, last = 0;
const draw = t => { ticks.forEach(f => f(t)); table.rotation.y = (rot * Math.PI * 2) / 3; R.render(scene, cam); };
const loop = ms => {
  requestAnimationFrame(loop); const dt = Math.min(.1, (ms - last) / 1000); last = ms;
  const goal = -M.turn + M.drag * .9; rot = still ? goal : rot + (goal - rot) * (1 - Math.exp(-dt * 7)); draw(still ? 1 : ms / 1000);
  if (dt > .03) { if (++slow > 50 && ratio > 1) { ratio = Math.max(1, ratio - .5); slow = 0; size(); } } else slow = Math.max(0, slow - 1);   // slow phone: draw fewer pixels
};
requestAnimationFrame(loop);
