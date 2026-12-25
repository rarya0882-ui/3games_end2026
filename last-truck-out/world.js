/* LAST TRUCK OUT: 3D world. Everything you see is built here in code with three.js. */
const World = (() => {
  const T = THREE, V = (x, y, z) => new T.Vector3(x, y, z);
  const canvas = document.getElementById('gl');
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(50, 1, 0.05, 220);
  scene.fog = new T.Fog(0x8a3d1e, 9, 62);
  const U = { t: { value: 0 }, sight: { value: 0 }, heat: { value: 0.3 }, hor: { value: new T.Color() }, top: { value: new T.Color() } };
  /* tiling cloud noise baked once, so phones do not have to compute it per pixel */
  U.nz = { value: (() => { const N = 256, P = 16, d = new Uint8Array(N * N), L = [0, 1, 2, 3].map(o => { const m = P << o; return { m, g: Float32Array.from({ length: m * m }, Math.random) }; });
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0, a = .5; for (const { m, g } of L) { const u = x / N * m, v = y / N * m, i = u | 0, j = v | 0, f = (u - i) ** 2 * (3 - 2 * (u - i)), h = (v - j) ** 2 * (3 - 2 * (v - j)), i1 = (i + 1) % m, j1 = (j + 1) % m; s += a * ((g[j * m + i] * (1 - f) + g[j * m + i1] * f) * (1 - h) + (g[j1 * m + i] * (1 - f) + g[j1 * m + i1] * f) * h); a /= 2; } d[y * N + x] = s * 255; }
    const t = new T.DataTexture(d, N, N, T.RedFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; return t; })() };
  const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;

  /* ---------- toon materials ---------- */
  const ramp = new T.DataTexture(new Uint8Array([70, 150, 215, 255]), 4, 1, T.RedFormat);
  ramp.minFilter = ramp.magFilter = T.NearestFilter; ramp.needsUpdate = true;
  const toon = new T.MeshToonMaterial({ vertexColors: true, gradientMap: ramp });
  const toonIn = new T.MeshToonMaterial({ vertexColors: true, gradientMap: ramp, side: T.DoubleSide, fog: false });
  const ink = w => { const m = new T.MeshBasicMaterial({ color: 0x140c0a, side: T.BackSide });
    m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normal * ${w.toFixed(4)};`); }; return m; };
  const inkM = ink(0.0085);

  /* paint(): bake a colour + transform into a geometry so whole limbs can be merged into one mesh */
  const paint = (g, col, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => {
    g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv');
    const c = new T.Color(col), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
    g.setAttribute('color', new T.BufferAttribute(a, 3));
    if (typeof s === 'number') s = [s, s, s];
    return g.applyMatrix4(new T.Matrix4().compose(V(...p), new T.Quaternion().setFromEuler(new T.Euler(...r)), V(...s)));
  };
  const box = (w, h, d, c, p, r) => paint(new T.BoxGeometry(w, h, d), c, p, r);
  const ball = (r, c, p, s, ro) => paint(new T.SphereGeometry(r, 14, 10), c, p, ro, s);
  const cyl = (a, b, h, c, p, r, n = 10) => paint(new T.CylinderGeometry(a, b, h, n), c, p, r);
  const caps = (r, l, c, p, ro) => paint(new T.CapsuleGeometry(r, l, 4, 10), c, p, ro);
  const cone = (r, h, c, p, ro, n = 8) => paint(new T.ConeGeometry(r, h, n), c, p, ro);
  const lathe = (pts, c, s) => paint(new T.LatheGeometry(pts.map(q => new T.Vector2(q[0], q[1])), 16), c, [0, 0, 0], [0, 0, 0], s);
  const merge = l => T.mergeGeometries(l, false);

  /* ---------- people ---------- */
  const SKIN = ['#f3cfb3', '#e2ae85', '#c08457', '#8f5b3a'];
  const EYES = ['#3b6ea5', '#5b3a1e', '#2f7d5b', '#6b4aa0', '#7a4a1f', '#3a3a44'];
  const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const shade = (c, k) => '#' + new T.Color(c).multiplyScalar(k).getHexString();

  function faceTex(p, blink) {
    const L = p.look, old = /old/.test(L.body), kid = L.body === 'child', A = L.acc, sk = SKIN[L.skin];
    const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
    g.fillStyle = sk; g.fillRect(0, 0, 1024, 512);
    const cx = 256, ey = kid ? 282 : 268, dx = kid ? 74 : 66, s = kid ? 1.22 : old ? .84 : 1, dark = shade(sk, .45), iris = EYES[hash(p.id) % 6];
    const fem = kid || /long|bun|scarf|bob|ponytail|pigtails|puffs/.test(L.hair);
    g.fillStyle = 'rgba(220,80,60,.2)'; for (const d of [-1, 1]) { g.beginPath(); g.ellipse(cx + d * 92, ey + 48, 28, 16, 0, 0, 7); g.fill(); }
    for (const d of [-1, 1]) { const x = cx + d * dx;
      if (blink) { g.strokeStyle = '#1a100c'; g.lineWidth = 8; g.beginPath(); g.arc(x, ey - 12, 30 * s, .35, Math.PI - .35); g.stroke(); }
      else {
        g.save(); g.beginPath(); g.ellipse(x, ey, 33 * s, 36 * s, 0, 0, 7); g.fillStyle = '#fffaf2'; g.fill(); g.clip();
        g.fillStyle = shade(iris, .55); g.beginPath(); g.ellipse(x, ey + 2, 23 * s, 31 * s, 0, 0, 7); g.fill();
        g.fillStyle = iris; g.beginPath(); g.ellipse(x, ey + 12, 19 * s, 20 * s, 0, 0, 7); g.fill();
        g.fillStyle = '#120b0a'; g.beginPath(); g.ellipse(x, ey + 1, 10 * s, 14 * s, 0, 0, 7); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x - 8 * s, ey - 11 * s, 8 * s, 9 * s, 0, 0, 7); g.fill();
        g.fillStyle = 'rgba(60,20,20,.28)'; g.fillRect(x - 40, ey - 38 * s, 80, 14 * s); g.restore();
        g.strokeStyle = '#1a100c'; g.lineCap = 'round'; g.lineWidth = fem ? 11 : 8; g.beginPath(); g.ellipse(x, ey + 2, 34 * s, 37 * s, 0, Math.PI + .3, -.3); g.stroke();
        if (fem) { g.lineWidth = 7; g.beginPath(); g.moveTo(x + d * 31 * s, ey - 16 * s); g.lineTo(x + d * 43 * s, ey - 25 * s); g.stroke(); }
        g.strokeStyle = dark; g.lineWidth = 3; g.beginPath(); g.arc(x, ey + 6, 34 * s, .9, Math.PI - .9); g.stroke();
      }
      const brow = old ? '#b9b3a8' : L.hair === 'scarf' || /cap|helmet|beret|bald$/.test(L.hair) ? '#2b1c15' : shade(L.hc, .6);
      g.strokeStyle = brow; g.lineWidth = fem ? 8 : 13; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - d * 24, ey - 54 * s - 5); g.lineTo(x + d * 32, ey - 50 * s + (fem ? 4 : 0)); g.stroke();
      if (old) { g.strokeStyle = shade(sk, .68); g.lineWidth = 4; for (let k = 0; k < 2; k++) { g.beginPath(); g.moveTo(x - 24, ey + 42 + k * 11); g.quadraticCurveTo(x, ey + 52 + k * 11, x + 24, ey + 42 + k * 11); g.stroke(); }
        g.beginPath(); g.moveTo(cx + d * 46, 332); g.quadraticCurveTo(cx + d * 60, 356, cx + d * 50, 378); g.stroke(); }
    }
    g.strokeStyle = '#5a2018'; g.lineWidth = 6; g.beginPath(); const m = hash(p.id + 'm') % 3;
    g.moveTo(cx - 24, 366); g.quadraticCurveTo(cx, 366 + [-9, 4, 10][m], cx + 24, 366 - (m === 2 ? 4 : 0)); g.stroke();
    if (A.includes('scar')) { g.strokeStyle = '#a5433a'; g.lineWidth = 7; g.beginPath(); g.moveTo(cx + 92, 232); g.lineTo(cx + 66, 340); g.stroke(); }
    if (A.includes('stubble')) { g.fillStyle = 'rgba(40,28,22,.5)'; for (let i = 0; i < 420; i++) { const a = rnd(-1.5, 1.5); g.fillRect(cx + a * 90, 352 + rnd(70) - Math.abs(a) * -8, 3, 3); } }
    if (A.includes('soot')) { g.fillStyle = 'rgba(30,20,16,.5)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(cx + rnd(-130, 130), rnd(230, 400), rnd(8, 34), rnd(4, 12), rnd(-.6, .6), 0, 7); g.fill(); } }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
  }

  function hairGeo(L, R) {
    const h = L.hc, o = [], old = /old/.test(L.body), hd = shade(h, .72);
    const cap = (k = 1.09, len = .56, tilt = -.52, col = h) => o.push(paint(new T.SphereGeometry(R * k, 20, 14, 0, 7, 0, Math.PI * len), col, [0, 0, 0], [tilt, 0, 0], [1, 1.1, 1.02]));
    const bangs = (n, len, spread = 1.05, y = .74) => { for (let i = 0; i < n; i++) { const a = lerp(-spread, spread, n > 1 ? i / (n - 1) : .5);
      o.push(paint(new T.SphereGeometry(1, 8, 8), i % 2 ? h : hd, [Math.sin(a) * R * .88, R * (y - .1), Math.cos(a) * R * .9], [-.32, a + (i % 2 ? .08 : -.08), (i / (n - 1) - .5) * -.3], [R * .27, R * len * .62, R * .13])); } };
    const brim = (col, r = 1.12) => o.push(paint(new T.CylinderGeometry(R * r, R * r, .012, 20, 1, false, -1.2, 2.4), col, [0, R * .5, R * .32], [.16, 0, 0], [1, 1, 1.1]));
    const S = L.hair;
    if (S === 'short' || S === 'slick') { cap(1.08, .53, S === 'slick' ? -.68 : -.55); if (S === 'short') bangs(6, .55, .95, .86); else o.push(ball(R * .5, hd, [R * .3, R * .92, R * .3], [1.3, .45, 1])); }
    if (S === 'buzz') cap(1.035, .5, -.5);
    if (S === 'messy' || S === 'spiky') { cap(1.08); bangs(7, .7, 1.05, .8); for (let i = 0; i < 13; i++) { const a = i * 2.4, e = .35 + (i % 4) * .2; o.push(cone(R * .3, R * (S === 'spiky' ? 1 : .62), i % 2 ? h : hd, [Math.cos(a) * R * Math.sin(e) * 1.05, R * 1.12 * Math.cos(e), Math.sin(a) * R * Math.sin(e) - R * .2], [Math.sin(a) * e * 1.1 - .3, 0, -Math.cos(a) * e * 1.1], 6)); } }
    if (S === 'bowl') { cap(1.12, .55, -.55); bangs(9, .5, 1.15, .84); }
    if (/long|bob|ponytail|bun|pigtails|puffs/.test(S)) { cap(1.1, .57, -.5); bangs(6, .62, 1.0, .88); }
    if (S === 'long') { o.push(paint(new T.CylinderGeometry(R * 1.02, R * 1.12, .42, 16, 1, false, Math.PI * .5, Math.PI), h, [0, -.1, -.015])); for (const d of [-1, 1]) o.push(caps(.034, .26, hd, [d * R * .98, -.1, R * .3])); }
    if (S === 'bob') { o.push(paint(new T.CylinderGeometry(R * 1.06, R * 1.16, .2, 16, 1, false, Math.PI * .5, Math.PI), h, [0, -.02, -.01])); for (const d of [-1, 1]) o.push(caps(.034, .12, hd, [d * R * 1.02, -.03, R * .28])); }
    if (S === 'bun') o.push(ball(R * .5, hd, [0, R * .95, -R * .75]));
    if (S === 'ponytail') { o.push(caps(.045, .24, h, [0, 0, -R * 1.45], [.3, 0, 0])); }
    if (S === 'pigtails') for (const d of [-1, 1]) { o.push(caps(.036, .14, h, [d * R * 1.25, -.05, -R * .2], [0, 0, d * .35])); o.push(ball(.026, '#d8442e', [d * R * 1.12, .05, -R * .2])); }
    if (S === 'puffs') for (const d of [-1, 1]) o.push(ball(R * .55, h, [d * R * .92, R * .82, -R * .25]));
    if (S === 'balding') o.push(paint(new T.TorusGeometry(R * .93, R * .24, 8, 20, Math.PI * 1.25), h, [0, R * .12, -.012], [Math.PI / 2, 0, Math.PI * .875 + Math.PI / 2 * 0], [1, 1, 1.5]));
    if (S === 'scarf') { o.push(paint(new T.SphereGeometry(R * 1.16, 22, 16, 0, 7, 0, Math.PI * .6), h, [0, 0, -.012], [-.78, 0, 0], [1, 1.1, 1.04])); o.push(paint(new T.SphereGeometry(R * 1.12, 20, 10), h, [0, -R * 1.02, -.012], [0, 0, 0], [1.12, .55, .92])); o.push(ball(R * .5, hd, [.05, -R * 1.35, R * .62], [1, 1.2, .4])); for (const d of [-1, 1]) o.push(ball(R * .5, h, [d * R * .82, -R * .35, R * .08], [.55, 1.35, .95])); }
    if (S === 'helmet') { cap(1.2, .5, -.12); o.push(paint(new T.CylinderGeometry(R * 1.42, R * 1.42, .014, 22), hd, [0, R * .22, -.01], [-.1, 0, 0])); o.push(box(.05, .07, .02, '#f2d24a', [0, R * .95, R * .98], [-.4, 0, 0])); }
    if (/^(cap|captain|policecap)$/.test(S)) { cap(1.12, .46, -.12); brim(S === 'cap' ? hd : '#16161a'); if (S !== 'cap') { o.push(paint(new T.CylinderGeometry(R * 1.34, R * 1.14, .055, 22), h, [0, R * .95, -.005], [.1, 0, 0])); o.push(ball(.022, '#f2c84a', [0, R * .78, R * 1.12], [1, 1, .4])); } }
    if (S === 'beret') { cap(1.08, .42, -.1); o.push(ball(R * 1.12, h, [R * .22, R * .82, -.01], [1.08, .38, 1.05], [0, 0, -.2])); }
    if (/^(cap|captain|policecap|beret|helmet)$/.test(S)) o.push(paint(new T.SphereGeometry(R * 1.05, 16, 10, 0, 7, Math.PI * .3, Math.PI * .36), old ? '#ddd8ce' : '#2a1c16', [0, 0, -.02], [-.1, 0, 0], [1, 1, .97]));
    return o;
  }

  const LIMBS = { stand: { uL: [.05, 0, .1], uR: [.05, 0, -.1], fL: -.2, fR: -.2, tL: 0, tR: 0, sL: 0, sR: 0, b: 0, h: 0 },
    beg: { uL: [-.62, 0, -.18], uR: [-.62, 0, .18], fL: -1.35, fR: -1.35, tL: 0, tR: 0, sL: 0, sR: 0, b: .1, h: -.12 },
    hold: { uL: [-.45, 0, -.25], uR: [-.45, 0, .25], fL: -1.25, fR: -1.25, tL: 0, tR: 0, sL: 0, sR: 0, b: .03, h: .08 },
    offer: { uL: [.05, 0, .1], uR: [-.95, 0, -.05], fL: -.2, fR: -.55, tL: 0, tR: 0, sL: 0, sR: 0, b: .06, h: 0 },
    down: { uL: [-.1, 0, .03], uR: [-.1, 0, -.03], fL: -.15, fR: -.15, tL: 0, tR: 0, sL: 0, sR: 0, b: .2, h: .45 },
    tied: { uL: [-.5, 0, -.3], uR: [-.5, 0, .3], fL: -.95, fR: -.95, tL: 0, tR: 0, sL: 0, sR: 0, b: .08, h: .22 },
    sit: { uL: [-.45, 0, .05], uR: [-.45, 0, -.05], fL: -.75, fR: -.75, tL: -1.5, tR: -1.5, sL: 1.45, sR: 1.45, b: .08, h: .06 } };

  function person(p) {
    const L = p.look, A = L.acc, has = a => A.includes(a), kid = L.body === 'child', old = /old/.test(L.body), stout = L.body === 'stout', big = L.body === 'big';
    const fem = /long|bun|scarf|bob|ponytail/.test(L.hair), sk = SKIN[L.skin], R = .172, W = stout ? 1.22 : big ? 1.2 : fem ? .9 : 1, D = stout ? 1.15 : .72;
    const G = new T.Group(), body = new T.Group(), out = [], tx = [];
    const mesh = (list, parent, mat = toon) => { const g = merge(list), m = new T.Mesh(g, mat), o = new T.Mesh(g, inkM); parent.add(m, o); out.push(o); return m; };
    const piv = (parent, x, y, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); parent.add(g); return g; };
    G.add(body); const hip = .82, topD = shade(L.top, .72);
    const torso = [lathe([[.001, -.04], [.15, -.03], [fem ? .165 : .152, .06], [stout ? .19 : fem ? .122 : .142, .22], [.178, .4], [.168, .5], [.075, .565], [.055, .62], [.001, .62]], L.top, [W, 1, D * W * .98]), cyl(.052, .06, .12, sk, [0, .61, 0]),
      paint(new T.TorusGeometry(.152 * W, .017, 6, 18), shade(L.pants, .5), [0, .03, 0], [Math.PI / 2, 0, 0], [1, D * 1.03, 1])];
    const zf = .178 * D * W;
    if (L.hair === 'scarf' || L.body === 'oldf' || kid && L.hair === 'pigtails') torso.push(lathe([[.001, -.4], [.24, -.45], [.25, -.44], [.2, -.2], [.15, .06]], L.hair === 'scarf' ? L.pants : topD, [W, 1, .9]));
    if (has('tie')) { torso.push(box(.1, .22, .01, '#f3efe6', [0, .4, zf - .012], [-.12, 0, 0]), box(.034, .24, .012, '#a3242a', [0, .37, zf + .0], [-.12, 0, 0])); for (const d of [-1, 1]) torso.push(box(.05, .28, .016, topD, [d * .062, .39, zf - .006], [-.12, 0, d * -.2])); }
    if (has('stripes')) { for (const y of [.14, .3]) torso.push(paint(new T.TorusGeometry(.158 * W, .016, 6, 20), '#f4f1c9', [0, y, 0], [Math.PI / 2, 0, 0], [1, D * 1.05, 1])); }
    if (has('vest')) { for (const d of [-1, 1]) torso.push(box(.11, .4, .02, '#d8442e', [d * .075, .3, zf - .004], [-.05, 0, 0]), box(.11, .03, .022, '#f4f1c9', [d * .075, .24, zf], [-.05, 0, 0])); torso.push(box(.26, .4, .02, '#d8442e', [0, .3, -zf])); }
    if (has('apron')) torso.push(paint(new T.CylinderGeometry(.165 * W, .235, .52, 14, 1, false, -.8, 1.6), '#f1ead8', [0, .06, .012], [0, 0, 0], [1, 1, .95]));
    if (has('sash')) torso.push(box(.07, .5, .012, '#c9a227', [0, .33, zf + .004], [-.05, 0, .62]));
    if (has('medals')) for (let i = 0; i < 4; i++) torso.push(box(.026, .04, .012, ['#d8442e', '#e8c04a', '#4d7fb8', '#e8c04a'][i], [.045 + (i % 2) * .034, .44 - (i > 1) * .05, zf - .004]));
    if (has('badge')) torso.push(ball(.026, '#f2c84a', [.08, .42, zf - .004], [1, 1.1, .4]));
    if (has('bag')) { torso.push(box(.24, .32, .12, '#8a4f2c', [0, .32, -zf - .05])); for (const d of [-1, 1]) torso.push(box(.03, .34, .014, '#5e3219', [d * .1, .38, zf - .006], [-.08, 0, 0])); }
    const chest = piv(body, 0, hip); mesh(torso, chest);
    /* head */
    const headP = piv(chest, 0, .62), head = piv(headP, 0, R * .98); if (kid) head.scale.setScalar(1.36), head.position.y = R * 1.3;
    const t0 = faceTex(p, 0), t1 = faceTex(p, 1); tx.push(t0, t1);
    const hg = new T.SphereGeometry(R, 28, 20); hg.scale(1, 1.1, .98);
    { const a = hg.attributes.position; for (let i = 0; i < a.count; i++) { const y = a.getY(i); if (y < 0) { const k = 1 + y / R * .2; a.setX(i, a.getX(i) * k); a.setZ(i, a.getZ(i) * (1 + y / R * .08)); } } hg.computeVertexNormals(); }
    const fm = new T.MeshToonMaterial({ map: t0, gradientMap: ramp }), face = new T.Mesh(hg, fm), fo = new T.Mesh(hg, inkM); head.add(face, fo); out.push(fo); tx.push(fm);
    const hh = [...hairGeo(L, R), cone(.017, .05, shade(sk, .9), [0, -R * .2, R * 1.0], [-.25, 0, 0], 6)];
    for (const d of [-1, 1]) if (L.hair !== 'scarf') hh.push(ball(.035, sk, [d * R * .97, -.012, -.005], [.45, 1, .75]));
    const gls = [], gl = has('shades') ? '#14141a' : '#2c2622';
    if (has('glasses') || has('shades')) { for (const d of [-1, 1]) { gls.push(paint(has('shades') ? new T.SphereGeometry(.05, 12, 8) : new T.TorusGeometry(.047, .0055, 6, 18), gl, [d * .068, -.008, R * .955], [0, d * .4, 0], has('shades') ? [1.05, .85, .22] : [1, .95, 1])); gls.push(box(.006, .008, .12, gl, [d * .143, .004, R * .5], [0, d * .25, 0])); } gls.push(box(.03, .007, .007, gl, [0, .002, R * 1.02])); }
    if (gls.length) head.add(new T.Mesh(merge(gls), toon));
    if (has('beard')) { const b = old ? '#eeebe2' : shade(L.hc, .8); hh.push(ball(R * .62, b, [0, -R * .92, R * .5], [1.12, .95, .72])); for (const d of [-1, 1]) hh.push(ball(R * .32, b, [d * R * .62, -R * .58, R * .52], [.7, 1.25, .8]), ball(R * .2, b, [d * R * .2, -R * .5, R * .93], [1.4, .5, .5], [0, 0, d * -.3])); }
    if (has('moustache')) for (const d of [-1, 1]) hh.push(ball(R * .22, L.hc, [d * R * .2, -R * .47, R * .93], [1.5, .5, .45], [0, 0, d * -.25]));
    if (has('mask')) { hh.push(ball(R * .55, '#e9eef0', [0, -R * .52, R * .62], [1.18, .85, .8])); for (const d of [-1, 1]) hh.push(cyl(.022, .022, .03, '#e07a2c', [d * R * .5, -R * .6, R * .98], [1.4, 0, d * -.5])); }
    mesh(hh, head);
    /* arms and legs */
    const J = {}, slv = has('stripes') || L.body !== 'child' ? 1 : 0;
    for (const [k, d] of [['L', -1], ['R', 1]]) {
      const u = piv(chest, d * .178 * W, .49), f = piv(u, 0, -.27);
      mesh([caps(.05 * (big ? 1.2 : 1), .22, L.top, [0, -.12, 0])], u);
      const fl = [caps(.04, .17, slv ? L.top : sk, [0, -.1, 0]), ball(.046, sk, [0, -.25, 0], [.85, 1.15, .75])];
      if (k === 'R') {
        if (has('case')) fl.push(box(.09, .24, .32, '#5e3a22', [.02, -.43, .02]), box(.1, .03, .04, '#d9b14a', [.02, -.31, .1]), paint(new T.TorusGeometry(.04, .009, 5, 10, Math.PI), '#2a1a10', [.02, -.31, .02], [0, Math.PI / 2, 0]));
        if (has('cane')) fl.push(cyl(.011, .011, .8, '#4a2c18', [0, -.6, .03], [.12, 0, 0]), ball(.024, '#d9b14a', [0, -.23, .06]));
        if (has('kit')) fl.push(box(.1, .2, .28, '#f4f1ea', [.02, -.4, 0]), box(.104, .1, .032, '#d0302a', [.022, -.4, 0]), box(.104, .032, .1, '#d0302a', [.022, -.4, 0]));
      } else {
        if (has('papers')) fl.push(box(.03, .27, .2, '#d8c07a', [.02, -.24, .09]), box(.032, .24, .17, '#fbf7ea', [.03, -.225, .095]));
        if (has('bundle')) fl.push(ball(.15, '#b9854a', [-.05, -.38, .02], [1, 1.1, 1]), cone(.05, .1, '#8d6031', [-.05, -.23, .02]));
      }
      mesh(fl, f);
      const th = piv(body, d * .082 * W, hip), sh = piv(th, 0, -.4);
      mesh([caps(.066 * (stout ? 1.15 : 1), .3, L.pants, [0, -.18, 0])], th);
      mesh([caps(.052, .28, L.pants, [0, -.17, 0]), ball(.062, '#2a1c14', [0, -.375, .035], [.85, .62, 1.5])], sh);
      J['u' + k] = u; J['f' + k] = f; J['t' + k] = th; J['s' + k] = sh;
    }
    if (has('baby')) mesh([ball(.1, '#f2ead6', [0, .3, zf + .09], [1.6, .85, .85], [0, 0, .3]), ball(.062, '#d9a074', [-.13, .35, zf + .1]), ball(.066, '#f2ead6', [-.145, .357, zf + .085])], chest);
    if (has('cat')) mesh([ball(.085, '#e8a04a', [.02, .27, zf + .1], [1.35, .95, .85]), ball(.062, '#e8a04a', [-.09, .36, zf + .12]), cone(.022, .045, '#c97f2d', [-.125, .42, zf + .12]), cone(.022, .045, '#c97f2d', [-.058, .42, zf + .12]), ball(.012, '#1a1a1a', [-.112, .37, zf + .175]), ball(.012, '#1a1a1a', [-.07, .37, zf + .175]), caps(.017, .16, '#c97f2d', [.15, .3, zf + .09], [0, 0, .7])], chest);
    const sc = kid ? .7 : old ? .95 : big ? 1.06 : fem ? .96 : 1; G.scale.setScalar(sc);
    let twin; if (has('twin')) { twin = person({ id: p.id + '2', look: { body: 'child', skin: L.skin, hair: kid ? L.hair : 'messy', hc: kid ? L.hc : '#1c1411', top: kid ? '#e2574a' : '#d9a63a', pants: '#4b5563', acc: [] } }); twin.G.position.set(kid ? .46 : .42, 0, .1); twin.G.scale.setScalar(kid ? 1 : .68); G.add(twin.G); if (kid) for (const o of G.children) o !== twin.G && (o.position.x -= .2); }
    const P = { G, J, head: headP, chest, scale: sc, pose: 'stand', walk: 0, ph: rnd(9), out, twin, cur: {}, blinkT: rnd(1, 4) };
    P.setInk = v => { out.forEach(o => o.visible = v); twin && twin.setInk(v); };
    P.update = (dt, t) => {
      const q = LIMBS[P.pose], k = 1 - Math.exp(-dt * 7), sit = P.pose === 'sit', w = P.walk, s = Math.sin(t * 7 + P.ph), a = (o, ax, v) => { o.rotation[ax] = lerp(o.rotation[ax], v, k); };
      for (const n of ['L', 'R']) { const d = n === 'L' ? 1 : -1; a(J['u' + n], 'x', q['u' + n][0] - d * s * .5 * w * (1 - sit)); a(J['u' + n], 'z', q['u' + n][2] * (n === 'L' ? -1 : -1) + Math.sin(t * 1.7 + P.ph) * .015); a(J['f' + n], 'x', q['f' + n] + (P.pose === 'beg' ? Math.sin(t * 3 + P.ph) * .06 : 0)); a(J['t' + n], 'x', q['t' + n] + d * s * .55 * w); a(J['s' + n], 'x', q['s' + n] + Math.max(0, -d * s) * .7 * w); }
      a(chest, 'x', q.b + (old ? .13 : 0) + Math.sin(t * 1.9 + P.ph) * .012); a(headP, 'x', q.h - (old ? .13 : 0)); headP.rotation.y = Math.sin(t * .6 + P.ph) * .09;
      body.position.y = Math.abs(s) * .03 * w + Math.sin(t * 1.9 + P.ph) * .004;
      P.blinkT -= dt; const bl = P.blinkT < 0; if (P.blinkT < -.13) P.blinkT = rnd(1.4, 5); const m = bl ? t1 : t0; if (fm.map !== m) fm.map = m;
      if (twin) { twin.pose = sit ? 'sit' : P.pose === 'down' ? 'down' : 'stand'; twin.walk = w; twin.update(dt, t); if (sit) twin.G.position.y = kid ? 0 : .28; }
    };
    P.tie = () => { const g = merge([0, 1, 2].map(i => paint(new T.TorusGeometry(.215 * W, .017, 6, 20), i % 2 ? '#d8b27a' : '#c79a5e', [0, .24 + i * .045, 0], [Math.PI / 2 + .05 * i, 0, 0], [1.12, D * 1.1 + .12, 1]))); chest.add(new T.Mesh(g, toon)); };
    P.dispose = () => { G.removeFromParent(); G.traverse(o => o.geometry && o.geometry.dispose()); tx.forEach(o => o.dispose()); twin && twin.dispose(); };
    return P;
  }

  /* ---------- sky, fire, smoke, embers ---------- */
  const NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
    uniform sampler2D nz;float fbm(vec2 p){return texture2D(nz,p/16.).r;}`;
  const sky = new T.Mesh(new T.SphereGeometry(150, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: U,
    vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: NOISE + `varying vec3 d;uniform float t,sight,heat;uniform vec3 hor,top;void main(){
      float y=d.y,az=atan(d.x,-d.z);vec3 c=mix(hor,top,smoothstep(-.02,.62,y));
      float s=fbm(vec2(az*2.2+t*.012,y*4.-t*.03)),s2=fbm(vec2(az*5.-t*.02,y*9.-t*.07+s*2.));
      c=mix(c,top*.45,smoothstep(.42,.8,s)*smoothstep(-.05,.3,y)*.85);
      c+=vec3(1.,.42,.1)*(heat*.75+.15)*exp(-max(y,0.)*7.)*(.55+.7*s2);
      vec2 su=vec2(az-.32,y-.33);float sd=length(su);c=mix(c,vec3(1.,.44,.2),smoothstep(.062,.055,sd)*(.9-.6*s));c+=vec3(1.,.3,.1)*.16*exp(-sd*7.);
      float r=.035+.06*vn(vec2(az*5.,1.))+.02*vn(vec2(az*19.,4.));c=mix(c,hor*.33,smoothstep(.006,.0,y-r)*.8);
      vec3 q=mix(vec3(.02,.07,.09),vec3(.04,.2,.22),exp(-max(y,0.)*3.)*(.5+s));c=mix(c,q,sight*.94);gl_FragColor=vec4(c,1.);}` }));
  sky.renderOrder = -10; scene.add(sky);

  const quad = new T.PlaneGeometry(1, 1), inst = (n, frag, opt = {}) => {
    const g = new T.InstancedBufferGeometry(); g.index = quad.index; g.attributes.position = quad.attributes.position; g.attributes.uv = quad.attributes.uv;
    const pos = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4), ex = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4); g.setAttribute('ip', pos); g.setAttribute('ie', ex); g.instanceCount = n;
    const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: opt.add ? T.AdditiveBlending : T.NormalBlending,
      vertexShader: `attribute vec4 ip,ie;varying vec2 v;varying vec4 e;varying float fz;void main(){v=uv;e=ie;vec4 c=modelViewMatrix*vec4(ip.xyz,1.);c.xy+=position.xy*ip.w*vec2(1.,${opt.tall || '1.'});fz=-c.z;gl_Position=projectionMatrix*c;}`,
      fragmentShader: NOISE + 'uniform float t,sight,heat;uniform vec3 hor;varying vec2 v;varying vec4 e;varying float fz;void main(){' + frag + '}' })); m.frustumCulled = false; m.renderOrder = opt.order || 5; scene.add(m);
    return { m, pos, ex, n, set(i, x, y, z, s, a = 0, b = 0, c = 0, d = 0) { pos.setXYZW(i, x, y, z, s); ex.setXYZW(i, a, b, c, d); }, flush() { pos.needsUpdate = ex.needsUpdate = true; } }; };
  /* e.x = random phase, e.y = strength */
  const flames = inst(90, `vec2 p=v;float n=fbm(vec2(p.x*3.+e.x*9.,p.y*2.6-t*1.9+e.x*5.)),w=abs(p.x-.5+(n-.5)*.38*p.y)*2.;
    float f=(1.-w*1.5)*(1.08-p.y)+n*.5-.42-p.y*.35;f*=smoothstep(0.,.2,p.y);if(f<.0||e.y<.01)discard;
    vec3 c=f>.38?vec3(1.,.95,.66):f>.2?vec3(1.,.72,.2):f>.08?vec3(1.,.4,.08):vec3(.78,.16,.05);
    c=mix(c,vec3(.25,.55,.55)*(.4+f),sight*.8);float fog=clamp((fz-20.)/90.,0.,.6);gl_FragColor=vec4(mix(c,hor,fog),e.y);`, { tall: '1.7', order: 4 });
  const smoke = inst(46, `vec2 p=v-.5;float n=fbm(p*3.4+e.x*20.+vec2(0.,-t*.16)),d=length(p)*2.;float a=smoothstep(1.,.15,d+(n-.5)*1.1)*e.y;if(a<.01)discard;
    vec3 c=mix(hor*.34,hor*.82,smoothstep(.3,.75,n+p.y*.3));c=mix(c,vec3(.05,.16,.18),sight*.85);gl_FragColor=vec4(c,a);`, { order: 6 });
  const spark = inst(150, `float d=length(v-.5)*2.;if(d>1.||e.y<.01)discard;gl_FragColor=vec4(mix(vec3(1.,.55+.4*e.z,.16+.4*e.z),vec3(.5,1.,.92),sight),e.y*(1.-d*d));`, { add: 1, order: 8 });
  const drops = inst(170, `float d=length(v-.5)*2.;if(d>1.||e.y<.01)discard;gl_FragColor=vec4(mix(vec3(.55,.83,.95),vec3(1.),step(d,.45)),e.y);`, { order: 9 });
  const puffs = inst(26, `vec2 p=v-.5;float n=fbm(p*4.+e.x*9.);float a=smoothstep(1.,.3,length(p)*2.+(n-.5)*.8)*e.y;gl_FragColor=vec4(vec3(.93,.95,.96)*(.75+.3*n),a);`, { order: 10 });
  const smk = Array.from({ length: 46 }, (_, i) => ({ x: rnd(-26, 26), y: rnd(0, 9), z: -rnd(9, 58), s: rnd(6, 15), a: rnd(.18, .55), r: rnd(), v: rnd(.1, .5) }));
  const spk = Array.from({ length: 150 }, () => ({ x: rnd(-9, 9), y: rnd(-1, 6), z: -rnd(3.6, 26), v: rnd(.3, 1.3), r: rnd() }));
  const dr = Array.from({ length: 170 }, () => ({ l: 0 })), pf = Array.from({ length: 26 }, () => ({ l: 0 }));

  /* ---------- lights ---------- */
  const hemi = new T.HemisphereLight(0xffc9a0, 0x4a2a22, 1.5), back = new T.DirectionalLight(0xff7a2e, 2.4), fill = new T.DirectionalLight(0xffe2c0, 2.5);
  back.position.set(3, 5, -12); fill.position.set(-2.4, 3, 6); scene.add(hemi, back, fill);

  /* ---------- the truck (you sit inside, looking out of the back) ---------- */
  const truck = new T.Group(); scene.add(truck); const lamp = new T.Group();
  { const ol = '#b3261a', od = '#7d1710', w = [];
    for (let i = 0; i < 9; i++) w.push(box(2.5 / 9 - .012, .05, 5.4, i % 2 ? '#6d7075' : '#5d6065', [-1.25 + (i + .5) * 2.5 / 9, -.03, -.5]));
    for (const d of [-1, 1]) { w.push(box(.06, .62, 5.4, ol, [d * 1.27, .28, -.5]), box(.42, .05, 5.2, '#3f3a3c', [d * 1.04, .43, -.5]), box(.05, .4, .05, od, [d * .87, .2, -3]), box(.05, .4, .05, od, [d * .87, .2, -1.6]), box(.1, 2.2, .1, od, [d * 1.27, 1.05, -3.16]));
      for (let i = 0; i < 9; i++) w.push(box(.03, .13, .3, i % 2 ? '#f4f1e6' : '#f2c437', [d * 1.232, .3, -3 + i * .32])); w.push(paint(new T.TorusGeometry(.2, .055, 8, 20), '#d8b27a', [d * 1.2, 1.12, -1.1], [0, Math.PI / 2, 0]), paint(new T.TorusGeometry(.1, .05, 8, 16), '#c79a5e', [d * 1.2, 1.12, -1.1], [0, Math.PI / 2, 0]), cyl(.06, .06, .34, '#d8332a', [d * 1.18, .95, -1.75])); }
    w.push(box(2.56, .06, 1.25, od, [0, -.05, -3.85])); for (let i = 0; i < 6; i++) w.push(box(2.3, .012, .05, '#f2c437', [0, -.014, -3.4 - i * .2]));
    for (const d of [-1, 1]) w.push(box(.5, .05, 3.2, '#4b4e54', [d * .5, -.66, -5.95], [-.4, 0, 0]));
    for (const z of [-3.16, -2, -.8, .4]) w.push(paint(new T.TorusGeometry(1.27, .035, 6, 20, Math.PI), od, [0, 1.25, z], [0, 0, 0], [1, .82, 1]));
    truck.add(new T.Mesh(merge(w), toonIn));
    const tarp = paint(new T.CylinderGeometry(1.3, 1.3, 5.4, 24, 1, true, -Math.PI / 2, Math.PI), '#8b9096', [0, 1.25, -.5], [-Math.PI / 2, 0, 0]); tarp.applyMatrix4(new T.Matrix4().makeTranslation(0, -1.25, 0)).applyMatrix4(new T.Matrix4().makeScale(1, .82, 1)).applyMatrix4(new T.Matrix4().makeTranslation(0, 1.25, 0));
    const sides = [-1, 1].map(d => box(.02, .75, 5.4, '#787d84', [d * 1.29, .92, -.5]));
    truck.add(new T.Mesh(merge([tarp, ...sides]), toonIn));
    lamp.position.set(0, 2.2, -2.55); lamp.add(new T.Mesh(merge([cyl(.006, .006, .16, '#222', [0, -.08, 0]), cone(.09, .07, od, [0, -.17, 0]), ball(.042, '#ffe9a8', [0, -.22, 0])]), toonIn)); truck.add(lamp); }

  /* ---------- roadside scenery, one set per stage ---------- */
  const H = {
    palm: () => { const o = [], tr = '#4a3222'; for (let i = 0; i < 6; i++) o.push(cyl(.13 - i * .012, .15 - i * .012, .85, i % 2 ? tr : '#3a2619', [Math.sin(i * .28) * .5, i * .8 + .4, 0], [0, 0, -.12])); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; for (let k = 0; k < 3; k++) o.push(box(.72, .03, .34 - k * .08, ['#45602a', '#5b7a30', '#6b5a26'][(i + k) % 3], [.55 + Math.cos(a) * (.4 + k * .62), 5.05 - k * k * .2, Math.sin(a) * (.4 + k * .62)], [0, -a, -.12 - k * .33])); } return o; },
    pine: () => { const o = [cyl(.12, .2, 2.6, '#2c1d16', [0, 1.3, 0])]; for (let i = 0; i < 5; i++) o.push(cone(1.5 - i * .26, 1.7, i % 2 ? '#2f4a30' : '#263d29', [0, 2.2 + i * .95, 0], [0, i, 0], 7)); return o; },
    burnt: () => { const o = [cyl(.05, .2, 5, '#1b1210', [0, 2.5, 0], [0, 0, .05], 6)]; for (let i = 0; i < 6; i++) { const a = i * 1.9; o.push(cyl(.015, .06, 1.5, '#1b1210', [Math.cos(a) * .55, 2.2 + i * .5, Math.sin(a) * .55], [Math.sin(a) * .9, 0, -Math.cos(a) * .9], 5)); } return o; },
    hut: () => { const o = [box(4, 2, 3.2, '#8a5f3c', [0, 2.1, 0]), box(1, 1.5, .1, '#3a2418', [-.6, 1.9, 1.62]), box(.8, .7, .1, '#ffb347', [1, 2.3, 1.62]), box(4.6, .14, 4, '#6a452b', [0, 1.05, .2])]; for (const x of [-1.8, 1.8]) for (const z of [-1.4, 1.8]) o.push(cyl(.09, .09, 1.1, '#4a3020', [x, .5, z])); for (const d of [-1, 1]) o.push(box(4.8, .16, 2.6, '#7a3a26', [0, 3.75, d * 1.0], [d * .72, 0, 0])); for (let i = 0; i < 6; i++) o.push(box(.05, 2, .06, '#6e4a2e', [-1.8 + i * .72, 2.1, 1.62])); return o; },
    fence: () => { const o = []; for (let i = 0; i < 6; i++) o.push(box(.1, 1.1, .1, '#5b4130', [0, .5, -2.5 + i], [0, 0, (i % 3 - 1) * .08])); o.push(box(.06, .1, 5.4, '#6d4f38', [0, .8, 0]), box(.06, .1, 5.4, '#6d4f38', [0, .4, 0])); return o; },
    container: () => { const o = [], c = ['#a8432f', '#2f6a86', '#c08a2c']; for (let i = 0; i < 3; i++) { o.push(box(2.4, 2.3, 6, c[i], [i === 2 ? .3 : 0, 1.15 + (i > 0 ? 2.35 : 0), i === 2 ? 6.3 : 0])); for (let k = 0; k < 9; k++) o.push(box(2.46, 2, .09, shade(c[i], .75), [i === 2 ? .3 : 0, 1.15 + (i > 0 ? 2.35 : 0), (i === 2 ? 6.3 : 0) - 2.6 + k * .65])); } return o; },
    crane: () => { const c = '#c9682a', o = []; for (const x of [-1.3, 1.3]) for (const z of [-1.3, 1.3]) o.push(box(.24, 11, .24, c, [x, 5.5, z])); for (let i = 0; i < 5; i++) for (const z of [-1.3, 1.3]) o.push(box(.14, 3.2, .14, shade(c, .7), [0, 1.4 + i * 2.2, z], [0, 0, i % 2 ? .95 : -.95])); o.push(box(13, .6, .8, c, [-2.5, 11.3, 0]), box(2, 1.5, 1.8, '#e2d6b8', [1.6, 10.3, 0]), box(.05, 5, .05, '#222', [-6.5, 8.6, 0]), box(1.4, .3, 1.4, '#222', [-6.5, 6, 0])); return o; },
    boat: () => [box(2.2, 1, 6, '#35566a', [0, .4, 0]), cone(1.12, 1.8, '#35566a', [0, .4, 3.7], [Math.PI / 2, Math.PI / 4, 0], 4), box(2.3, .16, 6.1, '#e3d8bd', [0, .95, 0]), box(1.5, 1.4, 2, '#e3d8bd', [0, 1.7, -1.2]), box(1.52, .5, 1.2, '#ffb95a', [0, 1.9, -1.2]), cyl(.06, .06, 3, '#3a2a20', [0, 3, .4])],
    tower: () => tower(3.6, 15, '#4b4a57'), block: () => tower(5, 9, '#6a5148'), slab: () => tower(4.2, 21, '#3d4656'),
    car: () => { const c = '#9a3b34', o = [box(1.7, .55, 3.9, c, [0, .62, 0]), box(1.5, .55, 2, shade(c, .8), [0, 1.12, -.2]), box(1.52, .4, 1.7, '#2a3440', [0, 1.14, -.2]), box(1.4, .14, .06, '#ffd98a', [0, .68, 1.96])]; for (const x of [-.8, .8]) for (const z of [-1.2, 1.25]) o.push(cyl(.34, .34, .22, '#17130f', [x, .34, z], [0, 0, Math.PI / 2])); return o; },
    lampPost: () => [cyl(.06, .1, 6, '#2b2a30', [0, 3, 0]), box(1.5, .09, .12, '#2b2a30', [-.7, 6, 0]), box(.6, .1, .24, '#ffe2a0', [-1.3, 5.92, 0])],
    sawit: () => { const o = [cyl(.34, .42, 2.3, '#3b2a1c', [0, 1.1, 0], [0, 0, 0], 8)]; for (let i = 0; i < 6; i++) o.push(cone(.2, .5, '#4c3725', [Math.cos(i) * .36, .5 + i * .3, Math.sin(i * 2.2) * .36], [0, 0, -.6], 5)); for (let i = 0; i < 11; i++) { const a = i / 11 * 6.28; for (let k = 0; k < 3; k++) o.push(box(.95, .035, .42 - k * .1, ['#4d6b2b', '#3b5524', '#64803a'][(i + k) % 3], [Math.cos(a) * (.55 + k * .8), 2.75 + [.2, .32, -.12][k], Math.sin(a) * (.55 + k * .8)], [0, -a, [.35, -.12, -.6][k]])); } for (let i = 0; i < 4; i++) o.push(ball(.2, '#d8531f', [Math.cos(i * 1.6) * .42, 2.3, Math.sin(i * 1.6) * .42], [1, 1.2, 1])); return o; },
    mill: () => { const o = [box(6, 4, 5, '#8a8d90', [0, 2, 0]), box(6.4, .3, 5.4, '#5f3a2a', [0, 4.1, 0]), cyl(.5, .7, 10, '#6d6f73', [2, 6, -1]), box(1.6, 2.4, .1, '#2b2a2c', [-1.2, 1.2, 2.52])]; for (const x of [-4.8, -7.4]) o.push(cyl(1.15, 1.15, 6, '#b9bcc0', [x, 3, 0], [0, 0, 0], 14), cone(1.25, 1.1, '#8a3a26', [x, 6.5, 0], [0, 0, 0], 14)); for (let i = 0; i < 4; i++) o.push(box(.7, .6, .1, '#ffbf62', [-1.8 + i * 1.2, 3.1, 2.52])); return o; },
    fruitTruck: () => { const o = [box(2, .5, 4.6, '#d8a02c', [0, .8, 0]), box(1.9, 1.5, 1.3, '#d8a02c', [0, 1.6, 1.7]), box(1.7, .6, .1, '#24303a', [0, 1.9, 2.36])]; for (let i = 0; i < 14; i++) o.push(ball(.38, i % 3 ? '#d8531f' : '#8a2f16', [-.6 + (i % 3) * .6, 1.35 + (i % 4) * .12, -2 + (i / 3 | 0) * .62])); for (const x of [-.95, .95]) for (const z of [-1.4, 1.5]) o.push(cyl(.45, .45, .25, '#17130f', [x, .45, z], [0, 0, Math.PI / 2])); return o; },
    plane: () => { const w = '#e6e3da', o = [paint(new T.CapsuleGeometry(1.15, 13, 6, 14), w, [0, 2.6, 0], [Math.PI / 2, 0, 0]), box(.22, 3.4, 2.2, '#b3261a', [0, 5, -6.8], [-.3, 0, 0]), box(6, .16, 1.4, w, [0, 3.2, -7])]; for (const d of [-1, 1]) { o.push(box(7.5, .2, 2.4, '#cfccc2', [d * 4.2, 2.2, -.4], [0, d * .4, d * .06]), cyl(.5, .42, 1.8, '#77797d', [d * 3.6, 1.6, .5], [Math.PI / 2, 0, 0]), cyl(.4, .4, .3, '#17130f', [d * 1.1, .4, -1], [0, 0, Math.PI / 2])); for (let i = 0; i < 11; i++) o.push(box(.06, .3, .3, i % 4 ? '#2a3440' : '#ffc46a', [d * 1.14, 2.85, -5 + i])); } o.push(box(1.5, .4, .3, '#24303a', [0, 3.1, 7.2], [-.5, 0, 0])); return o; },
    terminal: () => { const o = [box(9, 5, 13, '#8f9399', [0, 2.5, 0]), box(10, .5, 14, '#5c6066', [0, 5.2, 0])]; for (let i = 0; i < 9; i++) for (const d of [-1, 1]) o.push(box(.1, 2.8, 1.1, i % 3 ? '#39566a' : '#ffcf80', [d * 4.52, 2.6, -5.6 + i * 1.4])); for (let i = 0; i < 6; i++) o.push(box(1.1, 2.8, .1, i % 2 ? '#39566a' : '#ffcf80', [-3.6 + i * 1.45, 2.6, 6.52])); return o; },
    control: () => [cyl(.9, 1.3, 12, '#a7a9ac', [0, 6, 0]), cyl(2.2, 1.5, 1.1, '#6a6d72', [0, 12.3, 0], [0, 0, 0], 12), cyl(2.3, 2.1, 1.3, '#ffcf80', [0, 13.5, 0], [0, 0, 0], 12), cyl(2.6, 2.6, .3, '#55585d', [0, 14.3, 0], [0, 0, 0], 12), cyl(.05, .05, 3, '#c23a2a', [0, 15.8, 0])],
    mansion: () => { const w = '#f0eadb', o = [box(12, 5.6, 6, w, [0, 2.9, 0]), box(12.8, .4, 6.8, '#cfc6b0', [0, 5.8, 0]), paint(new T.CylinderGeometry(.001, 4.6, 1.8, 3), w, [0, 6.9, 3.3], [Math.PI / 2, 0, 0].map((v, i) => i === 0 ? 0 : v), [1, 1, .3]), box(7.4, .4, 2.4, '#cfc6b0', [0, .1, 3.8]), box(7.4, .4, 2.4, '#cfc6b0', [0, 5, 3.8]), box(1.5, 3, .1, '#7d1710', [0, 1.7, 3.04])]; for (let i = 0; i < 6; i++) o.push(cyl(.25, .28, 4.7, '#fbf7ec', [-3.2 + i * 1.28, 2.6, 4.6])); for (let i = 0; i < 6; i++) if (i !== 2 && i !== 3) for (const y of [1.6, 4]) o.push(box(1, 1.3, .1, '#ffd27a', [-5 + i * 2, y, 3.04])); for (const d of [-1, 1]) for (const z of [-1.6, 1]) o.push(box(.1, 1.3, 1, '#ffd27a', [d * 6.03, 3.6, z])); return o; },
    hedge: () => [box(1.3, 1.3, 5.6, '#3c5a34', [0, .65, 0]), ball(.85, '#486b3d', [0, 1.7, -2.4]), ball(.85, '#486b3d', [0, 1.7, 2.4])],
    fountain: () => [cyl(2.4, 2.5, .6, '#d8d1bf', [0, .3, 0], [0, 0, 0], 18), cyl(2.1, 2.1, .1, '#7fc4d8', [0, .6, 0], [0, 0, 0], 18), cyl(.2, .3, 1.8, '#d8d1bf', [0, 1.3, 0]), cyl(1.1, .4, .4, '#d8d1bf', [0, 2.2, 0], [0, 0, 0], 14), cone(.35, 1.5, '#bfe9f2', [0, 3, 0])],
    limo: () => { const c = '#17171c', o = [box(1.8, .6, 5.2, c, [0, .65, 0]), box(1.55, .55, 3.3, c, [0, 1.2, -.2]), box(1.58, .34, 3, '#3a4652', [0, 1.22, -.2]), box(1.4, .14, .06, '#fff2c0', [0, .75, 2.62]), box(.3, .22, .02, '#d8a92c', [.8, 1.05, 2.3])]; for (const x of [-.85, .85]) for (const z of [-1.7, 1.7]) o.push(cyl(.36, .36, .22, '#0c0c0e', [x, .36, z], [0, 0, Math.PI / 2])); return o; },
    pylon: () => { const c = '#8f3a2a', o = []; for (const d of [-1, 1]) o.push(box(.9, 22, 1.2, c, [d * 5.6, 8, 0]), box(1.3, .8, 1.6, shade(c, .8), [d * 5.6, 19, 0])); for (const y of [7.5, 13, 18]) o.push(box(11, .8, .8, shade(c, .85), [0, y, 0])); return o; },
    rail: () => { const c = '#7a3527', o = []; for (const d of [-1, 1]) { o.push(box(.14, .16, 9.05, c, [d * 5, 1.05, 0]), box(.1, .1, 9.05, c, [d * 5, .55, 0]), box(.5, .4, 9.05, '#4a4442', [d * 5.1, -.1, 0])); for (let i = 0; i < 4; i++) o.push(box(.1, 1.1, .1, c, [d * 5, .5, -3.4 + i * 2.26])); o.push(cyl(.035, .035, 16, '#3a2824', [d * 5.4, 8, 0], null || [0, 0, 0], 5)); } return o; }
  };
  function tower(w, h, c) { const o = [box(w, h, w, c, [0, h / 2, 0]), box(w + .3, .4, w + .3, shade(c, .7), [0, h, 0]), box(.9, 1, .9, shade(c, .6), [w * .2, h + .6, 0])]; for (let y = 1.6; y < h - .8; y += 1.5) for (let k = 0; k < 4; k++) for (const s of [0, 1, 2]) { const lit = (k * 7 + y * 13 + s * 5 | 0) % 5 < 2, q = (k - 1.5) * w / 4.6; o.push(box(...(s ? [.04, .8, w / 7] : [w / 7, .8, .04]), lit ? '#ffc46a' : '#23222b', s ? [(s === 1 ? 1 : -1) * w / 2, y, q] : [q, y, w / 2])); } return o; }
  const ENV = {
    village: { hor: '#c4551f', top: '#3b1d1c', fog: 0xa04a22, gnd: '#4d3a22', road: '#6e4f33', list: [['palm', 14, 5, 15], ['pine', 14, 8, 22], ['burnt', 8, 5, 14], ['hut', 5, 8, 11], ['fence', 6, 4.2, 4.6]] },
    port: { hor: '#b04a2c', top: '#2a1e2b', fog: 0x8d4230, gnd: '#2a3238', road: '#55504c', list: [['container', 5, 7, 9], ['crane', 3, 11, 14], ['boat', 7, 9, 18], ['lampPost', 6, 4.6, 4.8], ['burnt', 5, 6, 12]] },
    estate: { hor: '#c9621f', top: '#33201c', fog: 0xa8541f, gnd: '#4a3a20', road: '#7a4a2a', list: [['sawit', 26, 4.4, 4.9], ['sawit', 22, 8.2, 8.8], ['mill', 2, 16, 18], ['fruitTruck', 3, 4.2, 4.6], ['burnt', 5, 12, 16]] },
    airport: { hor: '#b06a3c', top: '#2c2a30', fog: 0x94603e, gnd: '#4a4a48', road: '#4b4b4e', list: [['plane', 3, 13, 15], ['terminal', 2, 14, 15], ['control', 2, 13, 17], ['lampPost', 7, 4.8, 5], ['car', 4, 4.4, 6]] },
    hill: { hor: '#c4502c', top: '#241a2a', fog: 0x96482e, gnd: '#39502f', road: '#8a7f70', list: [['mansion', 3, 13, 14], ['hedge', 11, 5.2, 5.4], ['fountain', 2, 8.6, 9.4], ['limo', 4, 3.8, 4.1], ['lampPost', 5, 6.6, 6.8], ['pine', 7, 14, 24]] },
    court: { hall: 1, hor: '#6a5a50', top: '#2a2222', fog: 0x4a3a34, gnd: '#2a2020', road: '#333', list: [] }, gala: { hall: 1, hor: '#c98a3a', top: '#4a1f1f', fog: 0x7a4630, gnd: '#2a2020', road: '#333', list: [] },
    city: { hor: '#a83f2a', top: '#201a2c', fog: 0x7d352c, gnd: '#35313a', road: '#403d44', list: [['tower', 6, 9.5, 11], ['block', 5, 9, 10.5], ['slab', 6, 13, 20], ['car', 7, 3.9, 5], ['lampPost', 7, 4.8, 5]] },
    bridge: { hor: '#cf5b22', top: '#1c1622', fog: 0x9a4322, gnd: '#1d2630', road: '#4c4845', list: [['pylon', 2, 0, 0], ['rail', 8, 0, 0], ['car', 3, 3.4, 3.9]] }
  };
  /* one hall, two uses: the courtroom and the inauguration party */
  const hall = new T.Group(); scene.add(hall); hall.visible = false; let crowd = null;
  function buildHall(kind) { while (hall.children.length) { const c = hall.children[0]; c.geometry && c.geometry.dispose(); hall.remove(c); }
    const g = kind === 'gala', w = [], wall = g ? '#efe0bd' : '#8a5a3a', trim = g ? '#d8a92c' : '#5c3822', col = g ? '#fbf3dd' : '#a8714a';
    for (let x = -4; x < 4; x++) for (let z = 0; z < 9; z++) w.push(box(1.98, .06, 1.98, (x + z) % 2 ? (g ? '#e8d9b8' : '#6b4630') : (g ? '#cdb88c' : '#5a3a28'), [x * 2 + 1, -.03, -z * 2 + 1]));
    w.push(box(16, 9, .3, wall, [0, 4.5, -16]), box(16, .5, .5, trim, [0, 6.8, -15.7]), box(16, 1.3, .4, trim, [0, .6, -15.7])); for (const d of [-1, 1]) w.push(box(.3, 9, 18, shade(wall, .85), [d * 7.6, 4.5, -8]), box(.4, 1.2, 18, trim, [d * 7.45, .6, -8]));
    for (const d of [-1, 1]) for (let i = 0; i < 5; i++) w.push(cyl(.34, .38, 7.4, col, [d * 6.4, 3.7, -2 - i * 3.2], [0, 0, 0], 12), box(1, .35, 1, trim, [d * 6.4, 7.3, -2 - i * 3.2]), box(1, .3, 1, trim, [d * 6.4, .15, -2 - i * 3.2]));
    w.push(box(2.5, .025, 13, g ? '#a3142a' : '#3f5a4a', [0, .012, -9.5]), box(2.1, .16, 1.5, trim, [0, -.06, -4.2]));
    if (g) { for (const x of [-3.6, 0, 3.6]) w.push(box(1.9, 4.6, .08, '#a3142a', [x, 4.6, -15.6]), box(1.9, .5, .1, '#d8a92c', [x, 2.6, -15.58]), ball(.55, '#d8a92c', [x, 5, -15.5], [1, 1, .15])); for (const z of [-6, -11]) { w.push(cyl(.02, .02, 2, '#8a6a2a', [0, 6.8, z]), cone(1.2, .5, '#d8a92c', [0, 5.7, z], [0, 0, 0], 12)); for (let i = 0; i < 10; i++) w.push(ball(.12, '#fff6cf', [Math.cos(i * .628) * 1.1, 5.45, z + Math.sin(i * .628) * 1.1])); } }
    else { w.push(box(4.2, 3.4, .12, '#3a2418', [0, 4.6, -15.7]), cyl(.05, .05, 2.3, '#e0b84a', [0, 4.6, -15.5]), box(2.6, .1, .1, '#e0b84a', [0, 5.6, -15.5])); for (const d of [-1, 1]) w.push(cyl(.5, .16, .22, '#e0b84a', [d * 1.2, 4.6, -15.5], [0, 0, 0], 14), cyl(.015, .015, .9, '#e0b84a', [d * 1.2, 5.1, -15.5])); for (const d of [-1, 1]) for (let i = 0; i < 4; i++) w.push(box(3.8, .5, .12, '#6d452b', [d * 3.6, .55, -6 - i * 2.2])); for (const d of [-1, 1]) w.push(box(.09, .95, 1.5, '#a8714a', [d * 1.1, .48, -4.2])); }
    w.push(box(9, .5, .5, g ? '#7d1710' : '#5c3822', [0, .1, -2.4]), box(9, .07, .7, g ? '#d8a92c' : '#8a5a3a', [0, .38, -2.4])); hall.add(new T.Mesh(merge(w), toonIn));
    const n = 44, mk = l => { const m = new T.InstancedMesh(merge(l), toon, n); m.frustumCulled = false; hall.add(m); return m; }, c = new T.Color(); crowd = { p: [], m: [mk([lathe([[.001, 0], [.2, .02], [.19, .5], [.23, .95], [.2, 1.15], [.06, 1.26], [.001, 1.26]], '#ffffff', [1, 1, .7])]), mk([ball(.17, '#ffffff', [0, 1.5, 0], [1, 1.1, 1])]), mk([ball(.185, '#ffffff', [0, 1.56, -.035], [1, 1.02, 1])])] };
    for (let i = 0; i < n; i++) { const d = i % 2 ? 1 : -1, row = (i / 8 | 0); crowd.p.push([d * (1.75 + ((i % 8) >> 1) * .95 + rnd(-.12, .12)), -6.6 - row * 1.7 + rnd(-.15, .15), rnd(9), rnd(.92, 1.08)]);
      crowd.m[0].setColorAt(i, c.set((g ? ['#23232b', '#5a1f2c', '#26405e', '#d8c9a0', '#3f3f48', '#7a2a5a'] : ['#7a8f5a', '#c9563c', '#4d6fa3', '#d9a02b', '#6b5a7a', '#8a8f98'])[i * 7 % 6])); crowd.m[1].setColorAt(i, c.set(SKIN[i * 5 % 4])); crowd.m[2].setColorAt(i, c.set(['#1c1411', '#3a2a20', '#cfcac2', '#5a3a24', '#14110f'][i * 3 % 5])); } }
  function stirCrowd() { crowd.p.forEach((q, i) => { M4.compose(V(q[0], S.cheer * Math.abs(Math.sin(time * 7 + q[2])) * .13 + Math.sin(time * 1.4 + q[2]) * .008, q[1]), QT.setFromAxisAngle(UP, Math.sin(time * .5 + q[2]) * .15 - q[0] * .06), V(q[3], q[3], q[3])); crowd.m.forEach(m => m.setMatrixAt(i, M4)); }); crowd.m.forEach(m => m.instanceMatrix.needsUpdate = true); }
  let env = null; const SPAN = 72; const roadTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 512; const t = new T.CanvasTexture(c); t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.repeat.set(1, 12); return t; })();
  const ground = new T.Mesh(new T.PlaneGeometry(240, 240), new T.MeshToonMaterial({ gradientMap: ramp })); ground.rotation.x = -Math.PI / 2; ground.position.y = -1.22; scene.add(ground);
  const road = new T.Mesh(new T.PlaneGeometry(9.6, 120), new T.MeshToonMaterial({ gradientMap: ramp, map: roadTex })); road.rotation.x = -Math.PI / 2; road.position.set(0, -1.2, -55); scene.add(road);

  function setEnv(name) {
    if (env) env.im.forEach(q => { q.m.removeFromParent(); q.m.geometry.dispose(); q.m.dispose(); });
    const E = ENV[name]; env = { name, im: [], items: [], hall: E.hall }; S.cheer = 0; hall.visible = !!E.hall; truck.visible = ground.visible = road.visible = !E.hall; if (E.hall) buildHall(name);
    U.hor.value.set(E.hor).convertLinearToSRGB(); U.top.value.set(E.top).convertLinearToSRGB(); env.fog = new T.Color(E.fog); ground.material.color.set(E.gnd); ground.position.y = name === 'bridge' ? -14 : -1.22;
    const c = roadTex.image, g = c.getContext('2d'); g.fillStyle = E.road; g.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 900; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(0,0,0,.09)' : 'rgba(255,220,180,.06)'; g.fillRect(rnd(256), rnd(512), rnd(2, 16), rnd(2, 9)); }
    if (name === 'village') { g.fillStyle = 'rgba(30,16,8,.3)'; g.fillRect(74, 0, 26, 512); g.fillRect(156, 0, 26, 512); } else { g.fillStyle = 'rgba(240,215,160,.8)'; g.fillRect(124, 0, 8, 250); g.fillRect(12, 0, 5, 512); g.fillRect(239, 0, 5, 512); }
    roadTex.needsUpdate = true; let fl = 0;
    for (const [k, n, a, b] of E.list) { const m = new T.InstancedMesh(merge(H[k]()), toon, n); m.frustumCulled = false; scene.add(m); env.im.push({ m, k });
      for (let i = 0; i < n; i++) { const fixed = b === 0, d = i % 2 ? 1 : -1, x = fixed ? 0 : d * rnd(a, b), z = -(i + (fixed ? 0 : rnd(.75))) * SPAN / n - (fixed ? 0 : 1);
        const burn = !fixed && !/fence|lampPost|plane|fountain|limo|control|mill/.test(k) && fl < 34 && Math.random() < (k === 'sawit' ? .3 : k === 'mansion' ? 0 : .62); if (burn) fl++;
        env.items.push({ m, i, x, z, ry: fixed ? 0 : /hut|tower|block|slab|boat|container|mansion|terminal|plane|mill/.test(k) ? (k === 'boat' ? rnd(6) : d > 0 ? -.5 : .5) : /fence|sawit|hedge|limo|fruitTruck/.test(k) ? 0 : k === 'lampPost' ? (d > 0 ? 0 : Math.PI) : k === 'car' ? rnd(-.4, .4) + (d > 0 ? 0 : Math.PI) : rnd(6), s: fixed || /fence|lampPost|crane|plane|terminal|mansion|hedge|mill|control/.test(k) ? 1 : rnd(.85, 1.2), y: k === 'boat' ? -1.5 : -1.2, burn: burn ? { h: /palm|pine/.test(k) ? 3.4 : k === 'sawit' ? 2 : k === 'terminal' ? 4.6 : /tower|slab|block/.test(k) ? rnd(3, 9) : 1.2, s: rnd(1.8, 3.6), r: rnd() } : null }); } }
    layout();
  }
  const M4 = new T.Matrix4(), QT = new T.Quaternion(), UP = V(0, 1, 0);
  function layout() { for (const o of env.items) { o.m.setMatrixAt(o.i, M4.compose(V(o.x, o.y, o.z), QT.setFromAxisAngle(UP, o.ry), V(o.s, o.s, o.s))); } env.im.forEach(q => q.m.instanceMatrix.needsUpdate = true); }

  /* ---------- the Sight: aura, halo and shadow behind a person ---------- */
  const AU = { t: U.t, nz: U.nz, k: { value: 0 }, soul: { value: 0 } };
  const aura = new T.Mesh(new T.PlaneGeometry(3.4, 3.8), new T.ShaderMaterial({ uniforms: AU, transparent: true, depthWrite: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: NOISE + `varying vec2 v;uniform float t,k,soul;void main(){vec2 p=(v-vec2(.5,.42))*vec2(3.4,3.8);float a=atan(p.x,p.y),r=length(p*vec2(1.25,.82));
      float bad=smoothstep(.1,-.25,soul),good=smoothstep(.1,.5,soul);
      float n=fbm(vec2(a*2.6+t*.1,r*2.-t*1.1)),n2=vn(vec2(a*9.,t*.9-r));float e=.95+(n-.5)*(.9+bad*.7)+bad*n2*.45+good*.12;
      float body=smoothstep(e,.25,r);vec3 G=mix(vec3(1.,.78,.3),vec3(1.,.98,.82),body),N=mix(vec3(.35,.72,.72),vec3(.8,1.,.98),body),B=mix(vec3(.75,.05,.12),vec3(.06,.0,.03),smoothstep(.15,.85,body));
      vec3 c=mix(mix(N,G,good),B,bad);float ray=good*pow(max(0.,cos(a*9.+t*.5)),14.)*smoothstep(1.7,.6,r)*.55;
      float al=(smoothstep(0.,.5,body)*.92+ray)*k;float eye=0.;vec2 q=p-vec2(0.,1.32);q.x=abs(q.x)-.13;eye=smoothstep(.055,.03,length(q*vec2(.7,1.6+q.x*3.)))*bad;c=mix(c,vec3(1.,.25,.2),eye);gl_FragColor=vec4(c,al);}` }));
  aura.renderOrder = 2; aura.visible = false; scene.add(aura);
  const halo = new T.Mesh(new T.TorusGeometry(.24, .014, 8, 40), new T.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, fog: false })); halo.rotation.x = 1.25; halo.visible = false; scene.add(halo);

  /* ---------- things that fly at the truck while driving ---------- */
  const fireMat = new T.MeshBasicMaterial({ color: 0xffa02e, fog: false }), logG = merge([cyl(.2, .26, 1.5, '#241612', [0, 0, 0], [0, 0, 1.4]), cyl(.05, .08, .6, '#241612', [.3, .25, 0], [0, 0, -.5])]), crG = merge([box(.62, .5, .5, '#c89a55', [0, 0, 0]), box(.66, .1, .54, '#2f7f8c', [0, 0, 0]), box(.1, .54, .54, '#2f7f8c', [0, 0, 0]), paint(new T.SphereGeometry(.75, 14, 8, 0, 7, 0, 1.3), '#e9eef0', [0, .85, 0]), cyl(.008, .008, 1, '#ddd', [.3, .6, 0], [0, 0, -.3]), cyl(.008, .008, 1, '#ddd', [-.3, .6, 0], [0, 0, .3])]), emG = new T.IcosahedronGeometry(.15, 1);
  let flying = [];
  function launch(type, T0) { const m = new T.Mesh(type === 'log' ? logG : type === 'crate' ? crG : emG, type === 'ember' ? fireMat : toon); scene.add(m); const w = Math.min(1.9, 2.4 * camera.aspect + .4);
    const f = { m, type, hp: type === 'log' ? 2 : 1, t: 0, T: T0, a: V(rnd(-7, 7), rnd(3, 9), -48), b: V(rnd(-w, w) * .52, rnd(.6, 1.75), type === 'crate' ? -4.2 : -2.9), h: rnd(1, 4), r: rnd(), sp: rnd(-4, 4) }; flying.push(f); return f; }
  const screenOf = v => { const q = v.clone().project(camera), r = canvas.getBoundingClientRect(); return [(q.x + 1) / 2 * r.width, (1 - q.y) / 2 * r.height]; };
  const NOZ = V(.35, .55, -2.9);
  function shoot(px, py, rad) { let best = null, bd = 1e9; for (const f of flying) { if (f.dead) continue; const [x, y] = screenOf(f.m.position), d = Math.hypot(x - px, y - py), lim = rad + (f.t / f.T) * 40; if (d < lim && d < bd) { bd = d; best = f; } }
    const r = canvas.getBoundingClientRect(), to = best ? best.m.position.clone() : V(px / r.width * 2 - 1, 1 - py / r.height * 2, .5).unproject(camera).sub(camera.position).normalize().multiplyScalar(14).add(camera.position);
    let n = 0; for (const d of dr) if (d.l <= 0) { d.a = NOZ.clone(); d.b = to.clone().add(V(rnd(-.3, .3), rnd(-.3, .3), rnd(-.3, .3))); d.t = -n * .009; d.l = 1; if (++n > 24) break; }
    if (best && --best.hp <= 0) { best.dead = .16; } else if (best) best.m.scale.multiplyScalar(.75); return best; }
  const puff = (v, s = 1.4) => { const p = pf.find(q => q.l <= 0); if (p) Object.assign(p, { l: 1, p: v.clone(), s, r: rnd() }); };

  const autoDouse = () => { const f = flying.filter(f => !f.dead && f.type !== 'crate' && f.t / f.T > .45).sort((a, b) => b.t / b.T - a.t / a.T)[0]; if (f) { f.hp = 1; const [x, y] = screenOf(f.m.position); shoot(x, y, 60); } return !!f; };

  /* ---------- frame ---------- */
  const S = { cheer: 0, speed: 0, front: .2, sight: 0, shake: 0, view: [0, 0], people: [], onHit: null, onKill: null, bump: 0 };
  let time = 0, cur = 0, lastW = 0, lastH = 0, dpr = Math.min(devicePixelRatio || 1, 2), slow = 0;
  function resize() { const w = innerWidth, h = innerHeight; if (w === lastW && h === lastH && !resize.f) return; lastW = w; lastH = h; resize.f = 0; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = camera.aspect < .8 ? 58 : camera.aspect < 1.2 ? 50 : 42; camera.updateProjectionMatrix(); }
  const fogA = new T.Color(), sFog = new T.Color(0x06272c), c1 = new T.Color(), sC = new T.Color(0x5fd8cf);
  function step(dt) {
    resize(); time += dt; U.t.value = time; cur = lerp(cur, S.speed, 1 - Math.exp(-dt * 1.6)); U.sight.value = lerp(U.sight.value, S.sight, 1 - Math.exp(-dt * 6)); const sg = U.sight.value; U.heat.value = lerp(U.heat.value, S.front, dt * 1.5);
    const ht = U.heat.value; fogA.copy(env.fog).lerp(sFog, sg); scene.fog.color.copy(fogA); scene.fog.near = lerp(11, 6, ht); scene.fog.far = lerp(66, 44, ht);
    const fk = .92 + .08 * Math.sin(time * 11) * Math.sin(time * 7.3); back.intensity = (2 + ht * 1.3) * fk * (1 - sg * .6); back.color.set(env.hall ? 0xffe0b0 : 0xff7a2e).lerp(c1.set(0x4fd6d0), sg); fill.color.set(0xffe2c0).lerp(sC, sg * .7); hemi.color.set(env.hall ? 0xfff0dc : 0xffc9a0).lerp(sC, sg * .8); hemi.intensity = lerp(1.9, 1.1, sg);
    if (cur > .02) { roadTex.offset.y += cur * dt / 10; for (const o of env.items) { o.z -= cur * dt; if (o.z < -SPAN) o.z += SPAN; } layout(); }
    if (env.hall) stirCrowd(); let i = 0; for (const o of env.items) if (o.burn && i < 40) { const b = o.burn; flames.set(i++, o.x, o.y + b.h + b.s * .6, o.z + .4, b.s, b.r, o.z > -5 ? 0 : 1); }
    const fz = lerp(-58, -17, ht), fs = lerp(5, 9, ht); for (let k = 0; k < 44; k++) { const x = (k - 21.5) * 2.1, off = Math.abs(x) < 4 ? -(6 + ht * 4) : 0; flames.set(i++, x, -1.2 + fs * (.62 + .25 * Math.sin(k * 7.1)), fz + off + Math.sin(k * 3.7) * 3, fs * (.75 + .4 * Math.abs(Math.sin(k * 2.3))), k * .137 % 1, env.hall ? 0 : env.name === 'bridge' && Math.abs(x) > 5 ? 0 : .97); }
    for (const f of flying) if (f.type !== 'crate' && i < 90) flames.set(i++, f.m.position.x, f.m.position.y + .5, f.m.position.z - .1, f.type === 'log' ? 1.7 : 1.5, f.r, f.dead ? 0 : 1); while (i < 90) flames.set(i++, 0, -99, 0, 0); flames.flush();
    smk.forEach((q, k) => { q.y += q.v * dt; q.x += dt * .35; q.z -= cur * dt * .8; if (q.y > 13) q.y = -2; if (q.x > 28) q.x = -28; if (q.z < -60) q.z += 50; smoke.set(k, q.x, q.y, q.z, q.s, q.r, q.a * (.5 + ht * .7) * (env.hall ? 0 : Math.min(1, (-q.z - 6) / 9))); }); smoke.flush();
    spk.forEach((q, k) => { q.y += q.v * dt; q.x += Math.sin(time * 1.3 + q.r * 9) * dt * .5; q.z -= cur * dt; if (q.y > 6.5) q.y = -1.2; if (q.z < -28) q.z += 24; spark.set(k, q.x, q.y, q.z, .035 + q.r * .06, 0, .55 + .45 * Math.sin(time * 6 + q.r * 40), q.r); }); spark.flush();
    dr.forEach((d, k) => { if (d.l > 0) { d.t += dt * 6; if (d.t >= 1) d.l = 0; } if (d.l > 0 && d.t > 0) { const e = d.t; drops.set(k, lerp(d.a.x, d.b.x, e), lerp(d.a.y, d.b.y, e) + Math.sin(e * 3.14) * .5, lerp(d.a.z, d.b.z, e), .1 + e * .16, 0, .95); } else drops.set(k, 0, -99, 0, 0); }); drops.flush();
    pf.forEach((p, k) => { if (p.l > 0) { p.l -= dt * 1.5; p.p.y += dt * .8; puffs.set(k, p.p.x, p.p.y, p.p.z, p.s * (1.7 - p.l), p.r, Math.max(0, p.l) * .85); } else puffs.set(k, 0, -99, 0, 0); }); puffs.flush();
    flying = flying.filter(f => { f.t += dt; const e = Math.min(1, f.t / f.T), k = e * e * .6 + e * .4; f.m.position.lerpVectors(f.a, f.b, k); f.m.position.y += Math.sin(e * 3.14) * f.h; f.m.rotation.x += dt * (f.type === 'crate' ? 0 : f.sp); f.m.rotation.y += dt * f.sp * .4;
      if (f.dead) { f.dead -= dt; if (f.dead <= 0) { puff(f.m.position, f.type === 'log' ? 2.4 : 1.6); S.onKill && S.onKill(f); f.m.removeFromParent(); return false; } }
      else if (e >= 1) { S.onHit && S.onHit(f); if (f.type !== 'crate') { S.shake = 1; puff(f.b, 1); } f.m.removeFromParent(); return false; } return true; });
    for (const p of S.people) p.update(dt, time);
    aura.visible = AU.k.value > .01; if (!aura.visible) halo.visible = false; else { aura.quaternion.copy(camera.quaternion); halo.visible = AU.soul.value > .3; halo.material.opacity = AU.k.value; halo.rotation.z = time; }
    const mv = Math.min(1, cur / 14); S.shake = Math.max(0, S.shake - dt * 2.4); lamp.rotation.z = Math.sin(time * 2.1) * (.05 + mv * .22); lamp.rotation.x = Math.sin(time * 1.6) * mv * .15;
    const sh = S.shake * .09, by = Math.sin(time * 13) * .008 * mv + Math.sin(time * 5.1) * .014 * mv; camera.position.set(Math.sin(time * .5) * .02 + (Math.random() - .5) * sh, 1.5 + Math.sin(time * .9) * .008 + by + (Math.random() - .5) * sh, .55); camera.lookAt(0, 1.02 + by * .4, -4); camera.rotation.z += Math.sin(time * 1.7) * .008 * mv;
    camera.setViewOffset(lastW, lastH, S.view[0], S.view[1], lastW, lastH); renderer.render(scene, camera);
  }
  function adapt(ms) { slow = lerp(slow, ms, .03); if (slow > 30 && dpr > 1) { dpr = Math.max(1, dpr - .35); resize.f = 1; slow = 16; } }
  const setAura = (P, soul) => { if (!P) { return; } aura.position.set(P.G.position.x, P.G.position.y + 1.05 * P.scale + .12, P.G.position.z - .3); AU.soul.value = soul; halo.position.set(P.G.position.x, P.G.position.y + 2.02 * (P.scale < .8 ? .76 : P.scale), P.G.position.z); };
  return { S, U, AU, person, setEnv, step, adapt, launch, shoot, autoDouse, setAura, puff, clearFly() { flying.forEach(f => f.m.removeFromParent()); flying = []; }, get flying() { return flying; }, scene, camera, canvas, screenOf, lerp, clamp, rnd, get time() { return time; } };
})();
