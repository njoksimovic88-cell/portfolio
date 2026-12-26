// 3D scena: zgrada koja se gradi na skrol, pa obilazak stana na poslednjem spratu.
// Jedinice su metri. z+ gleda na reku i zalazak sunca.
{
const T3 = window.THREE, $ = id => document.getElementById(id);
const canvas = $('scena');
let R = null;
try { R = T3 && new T3.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) {}
if (!R) {
  window.sceneDraw = null; // slike rade i bez 3D prikaza
} else {
  /* ---------- pomoćne funkcije ---------- */
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };

  R.outputColorSpace = T3.SRGBColorSpace;
  R.toneMapping = T3.ACESFilmicToneMapping;
  R.toneMappingExposure = 0.95;
  R.shadowMap.enabled = true;
  R.shadowMap.type = T3.PCFSoftShadowMap;
  R.shadowMap.autoUpdate = false;

  const scene = new T3.Scene();
  const cam = new T3.PerspectiveCamera(40, 1, 0.1, 2500);
  scene.fog = new T3.Fog(0xffffff, 120, 900);

  function tex(w, h, draw, rep) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T3.CanvasTexture(c);
    t.colorSpace = T3.SRGBColorSpace; t.wrapS = t.wrapT = T3.RepeatWrapping;
    t.anisotropy = R.capabilities.getMaxAnisotropy();
    if (rep) t.repeat.set(rep, rep);
    return t;
  }
  const speck = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd() > .5 ? '255,255,255' : '0,0,0'},${rnd() * a})`; const s = 1 + rnd() * 3; g.fillRect(rnd() * w, rnd() * h, s, s); } };

  // teksture; UV je u metrima, rep = 1 / veličina pločice
  const tPlank = (base, vary, len = 2.4) => tex(1024, 1024, (g, w, h) => {
    const n = 8, r = h / n;
    for (let i = 0; i < n; i++) {
      let x = -rnd() * w * .5;
      while (x < w) {
        const L = w * (.45 + rnd() * .3), k = (rnd() - .5) * vary;
        g.fillStyle = `hsl(${base[0] + k * .15},${base[1]}%,${base[2] + k}%)`; g.fillRect(x, i * r, L, r);
        for (let j = 0; j < 26; j++) { g.strokeStyle = `rgba(60,30,10,${rnd() * .1})`; g.lineWidth = .6 + rnd() * 1.6; g.beginPath(); const y = i * r + rnd() * r; g.moveTo(x, y); g.bezierCurveTo(x + L * .3, y + rnd() * 8 - 4, x + L * .6, y + rnd() * 8 - 4, x + L, y); g.stroke(); }
        g.fillStyle = 'rgba(25,12,5,.55)'; g.fillRect(x, i * r, 2, r);
        x += L;
      }
      g.fillStyle = 'rgba(25,12,5,.5)'; g.fillRect(0, i * r, w, 2);
    }
  }, 1 / len);
  const tBrick = tex(512, 512, (g, w, h) => {
    g.fillStyle = '#b9a79a'; g.fillRect(0, 0, w, h);
    const rows = 16, cols = 5, bh = h / rows, bw = w / cols;
    for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++) {
      const s = `${10 + rnd() * 6},${42 + rnd() * 10}%,${37 + rnd() * 11}%`;
      g.fillStyle = `hsl(${s})`; g.fillRect(c * bw + (r % 2 ? bw / 2 : 0) + 2, r * bh + 2, bw - 4, bh - 4);
      if (r % 2 && c === -1) { g.fillRect(w - bw / 2 + 2, r * bh + 2, bw - 4, bh - 4); }
    }
    speck(g, w, h, 5000, .1);
  }, 1 / 1.25);
  const tConc = tex(512, 512, (g, w, h) => { g.fillStyle = '#cfccc6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { const x = rnd() * w, y = rnd() * h, r = 40 + rnd() * 120, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rnd() > .5 ? '255,255,255' : '90,88,84'},.09)`); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); } speck(g, w, h, 5000, .07); }, 1 / 4);
  const tDirt = tex(512, 512, (g, w, h) => { g.fillStyle = '#8d6d50'; g.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { const x = rnd() * w, y = rnd() * h, r = 10 + rnd() * 60, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rnd() > .5 ? '190,155,120' : '70,48,32'},.25)`); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); } speck(g, w, h, 9000, .16); }, 1 / 9);
  const tGrass = tex(512, 512, (g, w, h) => { g.fillStyle = '#6d7642'; g.fillRect(0, 0, w, h); for (let i = 0; i < 14000; i++) { g.fillStyle = `hsla(${75 + rnd() * 30},${16 + rnd() * 14}%,${36 + rnd() * 20}%,.5)`; g.fillRect(rnd() * w, rnd() * h, 1.5, 3 + rnd() * 4); } }, 1 / 7);
  const tPave = tex(512, 512, (g, w, h) => { g.fillStyle = '#a9a49b'; g.fillRect(0, 0, w, h); const n = 8, s = w / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x += 2) { g.fillStyle = `hsl(38,7%,${66 + rnd() * 11}%)`; g.fillRect((x + (y % 2)) * s % w + 1.5, y * s + 1.5, 2 * s - 3, s - 3); if ((x + (y % 2)) * s + 2 * s > w) g.fillRect(-s + 1.5, y * s + 1.5, 2 * s - 3, s - 3); } speck(g, w, h, 4000, .07); }, 1 / 4);
  const tStone = tex(512, 512, (g, w, h) => { g.fillStyle = '#d8cbb8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${rnd() > .5 ? '150,122,92' : '245,236,222'},${.08 + rnd() * .2})`; g.lineWidth = 1 + rnd() * 9; const y = rnd() * h; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * .3, y + rnd() * 20 - 10, w * .7, y + rnd() * 20 - 10, w, y); g.stroke(); } g.strokeStyle = 'rgba(90,70,50,.35)'; g.lineWidth = 2; g.strokeRect(0, 0, w, h); }, 1 / 1.6);
  const tRug = tex(512, 512, (g, w, h) => { g.fillStyle = '#e4dccf'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) { g.fillStyle = `rgba(${rnd() > .5 ? '255,250,240' : '130,112,92'},${rnd() * .22})`; g.fillRect(x, y, 3, 3); } g.strokeStyle = 'rgba(120,70,52,.5)'; g.lineWidth = 5; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(w * .5, h * .5, 60 + i * 55, i * .8, i * .8 + 4.2); g.stroke(); } });
  const tWin = (lit) => tex(512, 512, (g, w, h) => {
    if (!lit) { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); speck(g, w, h, 2500, .05); } else { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); }
    let k = 991; const r2 = () => (k = (k * 16807) % 2147483647) / 2147483647;
    for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) { const on = r2() > .58, X = x * w / 6 + 24, Y = y * h / 5 + 24; if (lit) { if (!on) continue; g.fillStyle = `hsl(${32 + r2() * 12},85%,${50 + r2() * 20}%)`; } else g.fillStyle = `hsl(208,16%,${27 + r2() * 14}%)`; g.fillRect(X, Y, 40, 58); if (!lit) { g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(X + 18, Y, 3, 58); } }
  }, 1 / 17);
  const tRooms = tex(1024, 256, (g, w, h) => {
    for (let i = 0; i < 8; i++) {
      const x = i * w / 8, W = w / 8, hu = 26 + rnd() * 14, q = g.createLinearGradient(0, 0, 0, h);
      q.addColorStop(0, `hsl(${hu},45%,72%)`); q.addColorStop(1, `hsl(${hu},38%,40%)`); g.fillStyle = q; g.fillRect(x, 0, W, h);
      g.fillStyle = `hsla(${rnd() * 40},25%,25%,.75)`; g.fillRect(x + 14, h - 62 - rnd() * 20, 70 + rnd() * 20, 70);
      g.fillStyle = 'rgba(255,240,205,.95)'; g.beginPath(); g.arc(x + 30 + rnd() * 70, 60 + rnd() * 60, 11, 0, 7); g.fill();
      g.fillStyle = `hsl(${20 + rnd() * 30},18%,45%)`; g.fillRect(x + 50, 70, 36, 46);
      g.fillStyle = 'rgba(245,238,226,.88)'; g.fillRect(x, 0, 12 + rnd() * 20, h); g.fillRect(x + W - 10 - rnd() * 16, 0, 26, h);
      g.fillStyle = 'rgba(30,20,14,.9)'; g.fillRect(x - 3, 0, 6, h);
    }
  });
  const tArt = tex(640, 420, (g, w, h) => { g.fillStyle = '#efe7da'; g.fillRect(0, 0, w, h); g.fillStyle = '#b5412b'; g.beginPath(); g.moveTo(0, h); g.lineTo(0, 210); g.quadraticCurveTo(190, 110, 330, 260); g.lineTo(330, h); g.fill(); g.fillStyle = '#24453f'; g.fillRect(330, 150, 150, h); g.fillStyle = '#e2a65a'; g.beginPath(); g.arc(465, 130, 62, 0, 7); g.fill(); g.fillStyle = '#1d1b1a'; g.fillRect(480, 260, 160, 160); speck(g, w, h, 6000, .08); });
  const tBlob = tex(128, 128, (g, w) => { const q = g.createRadialGradient(64, 64, 6, 64, 64, 64); q.addColorStop(0, 'rgba(0,0,0,.62)'); q.addColorStop(.55, 'rgba(0,0,0,.3)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, w, w); });
  const tFire = tex(512, 96, (g, w, h) => { g.fillStyle = '#0a0503'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 70; i++) { const x = rnd() * w, H = 25 + rnd() * 60, q = g.createLinearGradient(0, h, 0, h - H); q.addColorStop(0, 'rgba(255,190,80,.65)'); q.addColorStop(.5, 'rgba(255,90,20,.35)'); q.addColorStop(1, 'rgba(120,10,0,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(x - 14, h); g.quadraticCurveTo(x - 6, h - H * .5, x + rnd() * 10 - 5, h - H); g.quadraticCurveTo(x + 8, h - H * .5, x + 14, h); g.fill(); } });
  const tWave = (() => { // normalna mapa za vodu
    const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), im = g.createImageData(n, n), W = [];
    for (let i = 0; i < 22; i++) W.push([Math.round(rnd() * 10 - 5), Math.round(2 + rnd() * 14), rnd() * 6.3, .5 + rnd()]);
    const H = (x, y) => W.reduce((s, [a, b, p, k]) => s + Math.sin((x * a + y * b) / n * 6.2832 + p) * k / (2 + b * .3), 0);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (y * n + x) * 4, h = H(x, y); im.data[i] = 128 + (h - H(x + 1, y)) * 150; im.data[i + 1] = 128 + (h - H(x, y + 1)) * 150; im.data[i + 2] = 255; im.data[i + 3] = 255; }
    g.putImageData(im, 0, 0); const t = new T3.CanvasTexture(c); t.wrapS = t.wrapT = T3.RepeatWrapping; t.anisotropy = 8; return t;
  })();

  /* ---------- materijali ---------- */
  const M = (o) => new T3.MeshStandardMaterial({ roughness: .85, ...o });
  const IN = .4; // slabije nebesko svetlo unutra
  const m = {
    conc: M({ map: tConc, envMapIntensity: .55 }), white: M({ color: 0xe6e0d6, map: tConc, roughness: .7, envMapIntensity: .6 }), brick: M({ map: tBrick }),
    oak: M({ map: tPlank([30, 42, 52], 10), roughness: .6 }), steel: M({ color: 0x23211f, roughness: .4, metalness: .6 }),
    glass: M({ color: 0x9fb4b8, roughness: .04, metalness: .1, transparent: true, opacity: .26, depthWrite: false, envMapIntensity: 1.5 }),
    clear: M({ color: 0xdfeaea, roughness: .03, transparent: true, opacity: .1, depthWrite: false, envMapIntensity: 1 }),
    rooms: M({ map: tRooms, emissive: 0xffffff, emissiveMap: tRooms, emissiveIntensity: 0, envMapIntensity: .5 }),
    dirt: M({ map: tDirt, roughness: 1 }), grass: M({ map: tGrass, roughness: 1 }), pave: M({ map: tPave }), road: M({ color: 0x55565a, roughness: .95 }), line: M({ color: 0xf2f0ea }),
    leaf: M({ vertexColors: true, side: T3.DoubleSide, roughness: .8 }), bark: M({ color: 0x5b4636, roughness: 1 }),
    crane: M({ color: 0xf0a81c, roughness: .55 }), form: M({ color: 0xc99a56 }), rebar: M({ color: 0x7a4a34, metalness: .4, roughness: .7 }), cabin: M({ color: 0xe9ebec }), red: M({ color: 0xb5412b, roughness: .6 }),
    floor: M({ map: tPlank([31, 38, 58], 8), roughness: .42, envMapIntensity: .55 }), deck: M({ map: tPlank([24, 30, 44], 9, 1.3), roughness: .8 }),
    plaster: M({ color: 0xf3eee6, envMapIntensity: IN }), ceil: M({ color: 0xf7f3ec, envMapIntensity: IN, emissive: 0xffe6c6, emissiveIntensity: .1 }),
    walnut: M({ map: tPlank([22, 38, 30], 7), roughness: .55, envMapIntensity: IN }), dark: M({ color: 0x1d1a18, roughness: .5, envMapIntensity: IN }),
    stone: M({ map: tStone, roughness: .6, envMapIntensity: IN }), marble: M({ color: 0x2b2f2d, roughness: .18, envMapIntensity: .8 }),
    sofa: M({ color: 0xd9cbb6, roughness: 1, envMapIntensity: IN }), sofa2: M({ color: 0xb5412b, roughness: .95, envMapIntensity: IN }), sofa3: M({ color: 0x35524b, roughness: .95, envMapIntensity: IN }), throwp: M({ color: 0xf2ebdf, roughness: 1, envMapIntensity: IN }),
    rug: M({ map: tRug, roughness: 1, envMapIntensity: IN }), brass: M({ color: 0xb98d4c, metalness: .9, roughness: .28 }), ceram: M({ color: 0xe8e0d3, roughness: .5, envMapIntensity: IN }),
    curtain: M({ color: 0xf0e8db, roughness: 1, side: T3.DoubleSide, transparent: true, opacity: .9, envMapIntensity: IN, emissive: 0xffdcb4, emissiveIntensity: .12 }),
    bulb: new T3.MeshBasicMaterial({ color: 0xffe2b0 }), strip: new T3.MeshBasicMaterial({ color: 0xffd9a0 }), fire: new T3.MeshBasicMaterial({ map: tFire }),
    art: M({ map: tArt, envMapIntensity: IN }), roof: M({ color: 0xd09a80, map: tBrick, roughness: .95 }), city: M({ map: tWin(false), emissive: 0xffffff, emissiveMap: tWin(true), emissiveIntensity: 0, vertexColors: true }),
    blob: new T3.MeshBasicMaterial({ map: tBlob, transparent: true, depthWrite: false, opacity: .8 }),
    mark: new T3.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .42, depthWrite: false }),
    hill: M({ color: 0x6d8466, roughness: 1 })
  };
  const NOSHADOW = new Set([m.glass, m.clear, m.blob, m.bulb, m.strip, m.curtain, m.city, m.hill, m.ceil]);

  /* ---------- spajanje kutija po materijalu ---------- */
  const queue = new Map();
  function bx(g, mat, w, h, d, x, y, z, ry = 0, col) { // y = donja ivica
    if (!queue.has(g)) queue.set(g, new Map());
    const q = queue.get(g); if (!q.has(mat)) q.set(mat, { p: [], n: [], u: [], c: [], i: [] });
    const o = q.get(mat), c = Math.cos(ry), s = Math.sin(ry), X = w / 2, Z = d / 2;
    const f = [[[0, 0, 1], [1, 0, 0], [0, 1, 0], w, h], [[0, 0, -1], [-1, 0, 0], [0, 1, 0], w, h], [[1, 0, 0], [0, 0, -1], [0, 1, 0], d, h], [[-1, 0, 0], [0, 0, 1], [0, 1, 0], d, h], [[0, 1, 0], [1, 0, 0], [0, 0, -1], w, d], [[0, -1, 0], [1, 0, 0], [0, 0, 1], w, d]];
    const ox = x * .37 + z * .61, oy = y;
    for (const [n, a, b, A, B] of f) {
      const k = o.p.length / 3;
      for (const [e, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const px = n[0] * X + a[0] * e * A / 2 + b[0] * v * B / 2, py = n[1] * h / 2 + b[1] * v * B / 2, pz = n[2] * Z + a[2] * e * A / 2 + b[2] * v * B / 2;
        o.p.push(x + px * c + pz * s, y + h / 2 + py, z - px * s + pz * c); o.n.push(n[0] * c + n[2] * s, n[1], -n[0] * s + n[2] * c);
        let U = e * A / 2 + ox, V = v * B / 2 + (n[1] ? z : oy + h / 2);
        if ((mat === m.oak || mat === m.walnut) && h > w && h > d) { const t = U; U = V; V = t; }
        o.u.push(U, V); if (col) o.c.push(...col);
      }
      o.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
  }
  function flush() {
    for (const [g, q] of queue) for (const [mat, o] of q) {
      const b = new T3.BufferGeometry();
      b.setAttribute('position', new T3.Float32BufferAttribute(o.p, 3)); b.setAttribute('normal', new T3.Float32BufferAttribute(o.n, 3)); b.setAttribute('uv', new T3.Float32BufferAttribute(o.u, 2));
      if (o.c.length) b.setAttribute('color', new T3.Float32BufferAttribute(o.c, 3));
      b.setIndex(o.i); add(g, b, mat);
    }
    queue.clear();
  }
  function add(g, geo, mat, x = 0, y = 0, z = 0, ry = 0) { const o = new T3.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = !NOSHADOW.has(mat); o.receiveShadow = !(mat.isMeshBasicMaterial); g.add(o); return o; }
  function plane(g, mat, w, d, x, y, z, meters = true) { const p = new T3.PlaneGeometry(w, d); p.rotateX(-Math.PI / 2); if (meters) { const u = p.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * w, u.getY(i) * d); } const o = add(g, p, mat, x, y, z); o.castShadow = false; return o; }
  function soft(w, h, d, r = .07) { // mekana kutija za nameštaj, dno na y=0
    const s = new T3.Shape(), X = w / 2 - r, Y = h - 2 * r, k = Math.min(r * 1.2, X * .9, Y * .45);
    s.moveTo(-X + k, 0); s.lineTo(X - k, 0); s.quadraticCurveTo(X, 0, X, k); s.lineTo(X, Y - k); s.quadraticCurveTo(X, Y, X - k, Y); s.lineTo(-X + k, Y); s.quadraticCurveTo(-X, Y, -X, Y - k); s.lineTo(-X, k); s.quadraticCurveTo(-X, 0, -X + k, 0);
    const g = new T3.ExtrudeGeometry(s, { depth: Math.max(.01, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 4, curveSegments: 5 });
    g.translate(0, r, -d / 2 + r); return g;
  }
  const cyl = (a, b, h, n = 24) => { const g = new T3.CylinderGeometry(a, b, h, n); g.translate(0, h / 2, 0); return g; };
  const lathe = pts => new T3.LatheGeometry(pts.map(p => new T3.Vector2(p[0], p[1])), 28);
  const group = (p = scene, x = 0, y = 0, z = 0, ry = 0) => { const g = new T3.Group(); g.position.set(x, y, z); g.rotation.y = ry; p.add(g); return g; };
  function foliage(n, rx, ry, size, h0, s0 = 30) { // krošnja od listova sa loptastim normalama
    const p = [], N = [], c = [], ix = [], a = new T3.Vector3(), b = new T3.Vector3(), d = new T3.Vector3(), col = new T3.Color();
    for (let i = 0; i < n; i++) {
      const th = rnd() * 6.283, ph = Math.acos(2 * rnd() - 1), r = Math.pow(rnd(), .38) * (.82 + .25 * Math.sin(th * 3 + ph * 4));
      d.set(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th));
      const C = [d.x * rx * r, d.y * ry * r, d.z * rx * r];
      a.set(rnd() - .5, rnd() - .5, rnd() - .5).normalize(); b.crossVectors(a, d).normalize(); const S = size * (.6 + rnd() * .8), k = p.length / 3;
      col.setHSL((74 + rnd() * 24) / 360, s0 / 100 + .06 + rnd() * .12, .1 + r * .1 + d.y * .05 + rnd() * .07);
      for (const [e, v] of [[-1, 0], [0, -.55], [1, 0], [0, .55]]) { p.push(C[0] + (a.x * e + b.x * v) * S, C[1] + h0 + (a.y * e + b.y * v) * S, C[2] + (a.z * e + b.z * v) * S); N.push(d.x, d.y * .8 + .35, d.z); c.push(col.r, col.g, col.b); }
      ix.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
    const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T3.Float32BufferAttribute(c, 3)); g.setIndex(ix); return g;
  }
  function inst(g, geo, mat, list) { const o = new T3.InstancedMesh(geo, mat, list.length), M4 = new T3.Matrix4(), q = new T3.Quaternion(), Y = new T3.Vector3(0, 1, 0); list.forEach(([x, y, z, s, r], i) => o.setMatrixAt(i, M4.compose(new T3.Vector3(x, y, z), q.setFromAxisAngle(Y, r || 0), new T3.Vector3(s, s, s)))); o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; g.add(o); return o; }

  /* ---------- nebo i svetlo ---------- */
  const SKY = [ // jutro, podne, zlatni sat, sumrak
    { t: 0, top: '#5b8cc0', hor: '#f3cfae', sun: '#ffd0a0', si: 2.5, el: 17, az: 72, he: .55, on: 0 },
    { t: .4, top: '#3a78c2', hor: '#c9dfee', sun: '#fff1dc', si: 3.3, el: 46, az: 48, he: .75, on: 0 },
    { t: .75, top: '#6f97c2', hor: '#ecd9c0', sun: '#ffb26b', si: 3.4, el: 15, az: 27, he: .5, on: .45 },
    { t: 1, top: '#263763', hor: '#f39365', sun: '#ff8148', si: 1.3, el: 4.2, az: 9, he: .42, on: 1 }
  ].map(k => ({ ...k, top: new T3.Color(k.top), hor: new T3.Color(k.hor), sun: new T3.Color(k.sun) }));
  const skyU = { top: { value: new T3.Color() }, hor: { value: new T3.Color() }, sunC: { value: new T3.Color() }, dir: { value: new T3.Vector3() } };
  const skyMat = new T3.ShaderMaterial({
    side: T3.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying vec3 v;void main(){v=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `varying vec3 v;uniform vec3 top,hor,sunC,dir;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
      void main(){vec3 d=normalize(v);float y=max(d.y,0.);vec3 c=mix(hor,top,pow(clamp(y*1.5,0.,1.),.55));
        float s=max(dot(d,dir),0.);c+=sunC*(pow(s,900.)*5.+pow(s,60.)*.35+pow(s,7.)*.16);
        vec2 q=d.xz/(d.y+.16)*vec2(.55,1.25);float k=smoothstep(.5,.82,fb(q+3.))*smoothstep(.02,.22,d.y);
        c=mix(c,mix(hor*1.05,sunC,.35+.4*pow(s,3.)),k*.62);
        if(d.y<0.)c=mix(hor,hor*.55,clamp(-d.y*4.,0.,1.));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const sky = new T3.Mesh(new T3.SphereGeometry(1, 40, 24), skyMat); sky.frustumCulled = false; sky.renderOrder = -1; scene.add(sky);
  const envScene = new T3.Scene(), envSky = new T3.Mesh(new T3.SphereGeometry(50, 32, 20), skyMat); envSky.frustumCulled = false; envScene.add(envSky);
  const pm = new T3.PMREMGenerator(R), envs = {};
  const sun = new T3.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.mapSize.set(window.LAKO ? 1024 : 2048, window.LAKO ? 1024 : 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .04; scene.add(sun, sun.target);
  const hemi = new T3.HemisphereLight(0xffffff, 0x8a7a66, .6); scene.add(hemi);

  /* ---------- okolina ---------- */
  const world = group();
  plane(world, m.grass, 900, 420, 0, -.06, -160);
  plane(world, m.pave, 400, 12, 0, -.03, 43);
  bx(world, m.conc, 400, 3, 1.2, 0, -3, 49.4);
  plane(world, m.road, 400, 9, 0, -.02, -22);
  for (let i = -20; i < 20; i++) bx(world, m.line, 3, .02, .16, i * 8, -.015, -22);
  const water = plane(world, M({ color: 0x3d5f6b, roughness: .13, metalness: .25, normalMap: tWave, normalScale: new T3.Vector2(.2, .2), envMapIntensity: 1.25 }), 2400, 620, 0, -2, 360);
  tWave.repeat.set(1 / 47, 1 / 31);
  plane(world, m.grass, 2400, 500, 0, -1.5, 900);
  for (let i = 0; i < 26; i++) { // brda na obzoru
    const far = i < 14, g = new T3.SphereGeometry(1, 28, 12, 0, 6.3, 0, 1.6), r = 130 + rnd() * 170;
    const o = add(world, g, m.hill, far ? -700 + i * 108 : -760 + (i - 14) * 135, -8, far ? 880 + rnd() * 160 : -430 - rnd() * 130); o.scale.set(r, 24 + rnd() * 42, r * .5); o.castShadow = o.receiveShadow = false;
  }
  const pal = [[.8, .7, .52], [.74, .62, .47], [.8, .74, .65], [.66, .54, .43], [.7, .6, .5], [.62, .55, .46]];
  const bld = (x, z, w, h, d) => { const c = pal[Math.floor(rnd() * pal.length)]; bx(world, m.city, w, h, d, x, -.1, z, 0, c); bx(world, m.conc, w + .5, .5, d + .5, x, h - .1, z); };
  // kuce na istim mestima kao na renderima: x, z, sirina, dubina, spratovi
  const KUCE = [[-142.7,-38.3,14.6,11.5,3.0],[-118.7,-39.6,21.4,11.5,3.0],[-99.9,-39.5,15.2,11.5,4.0],[-81.7,-38.4,20.5,11.5,3.0],[-54.5,-39.5,21.9,11.5,4.0],[-30.2,-39.3,14.6,11.5,5.0],[-13.0,-39.2,18.9,11.5,5.0],[9.5,-39.0,14.2,11.5,4.0],[24.9,-39.6,15.8,11.5,4.0],[46.1,-39.5,14.5,11.5,3.0],[61.1,-40.0,14.8,11.5,5.0],[76.9,-39.1,16.1,11.5,5.0],[93.9,-38.7,17.2,11.5,4.0],[116.2,-38.3,15.4,11.5,3.0],[137.6,-38.2,15.4,11.5,4.0],[-180.3,-61.7,19.4,12.0,3.0],[-152.4,-62.4,17.1,12.0,5.0],[-122.9,-60.9,18.7,12.0,7.0],[-95.8,-62.8,22.0,12.0,3.0],[-67.5,-61.5,16.5,12.0,5.0],[-41.9,-61.6,20.5,12.0,4.0],[-16.5,-62.7,19.4,12.0,3.0],[11.4,-62.7,20.6,12.0,6.0],[42.5,-64.1,21.6,12.0,4.0],[68.9,-61.9,21.0,12.0,3.0],[94.9,-62.6,22.1,12.0,3.0],[120.3,-60.7,16.0,12.0,7.0],[148.3,-63.2,18.7,12.0,7.0],[171.4,-62.8,19.6,12.0,3.0],[200.9,-64.7,22.4,12.0,7.0],[-181.8,-91.3,16.4,12.0,6.0],[-157.9,-89.2,15.4,12.0,7.0],[-132.0,-90.5,23.9,12.0,5.0],[-103.4,-90.2,19.9,12.0,5.0],[-74.9,-87.9,22.4,12.0,4.0],[-48.1,-89.0,15.4,12.0,7.0],[-25.3,-87.6,20.2,12.0,4.0],[4.7,-91.9,23.8,12.0,4.0],[28.1,-91.6,15.5,12.0,5.0],[58.2,-88.8,20.7,12.0,4.0],[88.2,-88.1,19.3,12.0,7.0],[111.5,-90.4,15.1,12.0,5.0],[136.0,-91.8,20.8,12.0,4.0],[163.8,-89.5,19.4,12.0,5.0],[190.2,-89.4,21.0,12.0,7.0],[-180.0,-115.2,20.0,12.0,3.0],[-155.3,-116.8,22.2,12.0,4.0],[-133.4,-116.8,15.3,12.0,6.0],[-103.7,-117.2,22.1,12.0,5.0],[-71.8,-116.2,21.2,12.0,7.0],[-45.4,-117.0,19.7,12.0,3.0],[-21.8,-115.1,18.1,12.0,6.0],[2.2,-115.5,21.9,12.0,4.0],[35.2,-118.7,21.6,12.0,3.0],[65.2,-115.2,22.6,12.0,4.0],[91.4,-116.4,21.8,12.0,4.0],[120.1,-115.1,22.5,12.0,3.0],[148.6,-116.9,24.0,12.0,5.0],[178.6,-114.6,15.8,12.0,5.0],[-50.0,2.7,17.0,13.0,3.0],[-75.0,2.0,17.0,13.0,3.0],[-100.0,1.6,17.0,13.0,5.0],[-125.0,0.2,17.0,13.0,4.0],[50.0,-0.4,17.0,13.0,5.0],[75.0,0.8,17.0,13.0,5.0],[100.0,1.2,17.0,13.0,3.0],[125.0,2.8,17.0,13.0,3.0]], rp = [], rn = [], ru = [];
  for (const [x, z, w, d, n] of KUCE) {
    const h = n * 3.1 + .6; bx(world, m.city, w, h, d, x, -.1, z, 0, pal[Math.floor(rnd() * pal.length)]); bx(world, m.white, w + .5, .22, d + .5, x, h - .1, z);
    const X = w / 2 + .55, Z = d / 2 + .55, k = Math.max(X - Z, .01), H1 = Math.min(w, d) * .36, y = h + .1, A = [x - X, y, z + Z], B = [x + X, y, z + Z], C = [x + X, y, z - Z], D = [x - X, y, z - Z], E = [x - k, y + H1, z], F2 = [x + k, y + H1, z];
    for (const t of [[A, B, F2], [A, F2, E], [C, D, E], [C, E, F2], [B, C, F2], [D, A, E]]) { const u = new T3.Vector3(...t[1]).sub(new T3.Vector3(...t[0])), v = new T3.Vector3(...t[2]).sub(new T3.Vector3(...t[0])), q = u.cross(v).normalize(); for (const p of t) { rp.push(...p); rn.push(q.x, q.y, q.z); ru.push(p[0] + p[2], p[1] * 1.6); } }
  }
  { const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(rp, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(rn, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(ru, 2)); add(world, g, m.roof); }
  for (let i = 0; i < 64; i++) bld(-560 + i * 18 + rnd() * 8, 690 + rnd() * 60, 11 + rnd() * 7, 8 + Math.pow(rnd(), 3) * 62, 12);
  const treeG = foliage(window.LAKO ? 900 : 2400, 2.5, 2.6, window.LAKO ? .27 : .17, 5.1, 26), trunkG = cyl(.13, .22, 4.4, 8), tl = [];
  for (let i = 0; i < 34; i++) { const x = -132 + i * 8; tl.push([x + rnd() * 2, 0, 38.2 + rnd(), .8 + rnd() * .35, rnd() * 6]); if (Math.abs(x) > 24) tl.push([x, 0, -14.6, .75 + rnd() * .35, rnd() * 6]); }
  for (let i = 0; i < 34; i++) { const s = i % 2 ? 1 : -1; tl.push([s * (24 + rnd() * 50), 0, 12 + rnd() * 20, .7 + rnd() * .6, rnd() * 6]); }
  const clear = tl.filter(([x, , z]) => !(z > 30 && x > -34 && x < 40) && !(x < -20 && x > -52 && z > 14)); // čist pogled ka zgradi
  inst(world, treeG, m.leaf, clear); inst(world, trunkG, m.bark, clear);

  /* ---------- zgrada ---------- */
  const H = 3.4, N = 8, BASE = .4, W = 26, P = BASE + (N - 1) * H;
  const site = group(), done = group(), floors = [];
  // gradilište
  plane(site, m.dirt, 46, 34, 0, -.01, 4);
  bx(site, m.conc, W + 1, BASE, 16.6, 0, 0, .3);
  for (let x = -12; x <= 12; x += 1.2) for (const z of [-7, .3, 7.4]) bx(site, m.rebar, .05, .9 + rnd() * .3, .05, x, BASE, z);
  for (let i = 0; i < 46; i++) bx(site, i % 2 ? m.cabin : m.red, 1, 1.5, .06, -23 + i, 0, 21);
  for (let i = 0; i < 33; i++) for (const s of [-1, 1]) bx(site, i % 2 ? m.cabin : m.red, .06, 1.5, 1, s * 23, 0, -12 + i);
  bx(site, m.cabin, 7, 2.7, 2.6, -18, .1, -8.5); bx(site, m.cabin, 7, 2.7, 2.6, -18, 2.95, -8.5); for (let i = 0; i < 3; i++) for (const y of [1, 3.85]) bx(site, m.steel, 1.2, 1, .05, -20.2 + i * 2.2, y, -7.17);
  for (let k = 0; k < 4; k++) for (let i = 0; i < 6 - k; i++) add(site, cyl(.28, .28, 5, 12).rotateX(Math.PI / 2), m.conc, 15.5 + i * .6 + k * .3, .3 + k * .52, 12);
  for (let k = 0; k < 7; k++) bx(site, m.form, 3, .16, 1.6, 18.6, .05 + k * .2, 6.5, k * .02);
  { const g = add(site, new T3.SphereGeometry(1, 20, 9, 0, 6.3, 0, 1.5), m.dirt, -17, -.1, 12.5); g.scale.set(4.6, 2.3, 3.4); const g2 = add(site, new T3.SphereGeometry(1, 20, 9, 0, 6.3, 0, 1.5), m.dirt, -13.5, -.1, 15.4); g2.scale.set(3, 1.4, 2.4); }
  { // bager
    const e = group(site, 9, 0, 15.2, -.5);
    for (const s of [-1, 1]) add(e, soft(3.6, .85, .6, .16), m.steel, 0, .02, s * 1.05);
    add(e, soft(3, 1.15, 2.3, .12), m.crane, -.2, 1, 0); add(e, soft(1.3, 1.5, 1, .08), m.steel, .75, 1.7, .6);
    const arm = (l, t, x, y, r) => { const a = new T3.Mesh(new T3.BoxGeometry(l, t, .36).translate(l / 2, 0, 0), m.crane); a.position.set(x, y, -.35); a.rotation.z = r; a.castShadow = true; e.add(a); };
    arm(3.6, .5, 1, 1.9, .75); arm(2.7, .38, 3.6, 4.3, -1.05); const b = add(e, soft(.9, .8, 1, .1), m.steel, 5, 1.2, -.35); b.rotation.z = -.4;
  }
  // kran
  const crane = group(scene, -19.5, 0, -3), jib = group(crane, 0, 40, 0);
  for (const a of [-.8, .8]) for (const b of [-.8, .8]) bx(crane, m.crane, .16, 40, .16, a, 0, b);
  for (let y = 0; y < 40; y += 1.6) { for (const s of [-.8, .8]) { bx(crane, m.crane, 1.6, .08, .08, 0, y, s); bx(crane, m.crane, .08, .08, 1.6, s, y, 0); } }
  bx(crane, m.conc, 4, .8, 4, 0, 0, 0);
  bx(jib, m.crane, 38, .14, .14, 14, 0, -.6); bx(jib, m.crane, 38, .14, .14, 14, 0, .6); bx(jib, m.crane, 36, .12, .12, 14, 1.2, 0);
  for (let x = -4; x < 33; x += 1.3) { bx(jib, m.crane, .07, .07, 1.2, x, 0, 0); bx(jib, m.crane, .07, 1.2, .07, x, 0, (x * 10 | 0) % 2 ? .3 : -.3); }
  bx(jib, m.crane, 1.6, 6, .2, 0, 0, 0); bx(jib, m.cabin, 1.4, 1.7, 1.2, 1.6, -1.8, .9); bx(jib, m.conc, 2.2, 2, 1.6, -4.4, -1.6, 0);
  bx(jib, m.steel, .05, 9, .05, 19, -9, 0); bx(jib, m.form, 3, .2, 1.4, 19, -9.2, 0);

  // etaže: konstrukcija pa fasada
  const bay = W / 8, pat = [];
  for (let i = 0; i < N; i++) {
    const y = BASE + i * H, col = group(scene, 0, y, 0), slab = group(scene, 0, y + H - .32, 0), fac = group(scene, 0, y, 0), top = i === N - 1;
    if (!top) {
      for (let a = 0; a < 5; a++) for (const z of [-6.6, 0, 5.2]) bx(col, m.conc, .5, H - .32, .5, -12 + a * 6, 0, z);
      bx(col, m.conc, 6, H - .32, 4, 0, 0, -3.6);
      const pent = i === N - 2;
      bx(slab, m.white, W + .5, .32, pent ? 16.4 : 15.2, 0, 0, pent ? .5 : 0);
      if (!pent) for (let b = 0; b < 8; b += 2) bx(slab, m.white, bay * 2 - .25, .26, 2.2, -W / 2 + bay * (b + 1), .03, 8.3); // lođe
      // fasada
      for (let b = 0; b < 8; b++) {
        const x = -W / 2 + bay * (b + .5), k = (b + i * 3) % 4;
        if (i === 0) { bx(fac, m.brick, .7, H - .32, .6, x - bay / 2 + .35, 0, 6.6); }
        else {
          if (k === 0 || k === 2) bx(fac, m.brick, bay * .42, H - .32, .34, x - bay * .29, 0, 6.75);
          if (k === 1) for (let s = 0; s < 9; s++) bx(fac, m.oak, .07, H - .36, .12, x - .75 + s * .19, 0, 9.05);
          if (b % 2 === 0) { bx(fac, m.clear, bay * 2 - .3, 1, .03, x + bay / 2, .02, 9.3); bx(fac, m.steel, bay * 2 - .3, .05, .06, x + bay / 2, 1.02, 9.3); bx(fac, m.brick, .22, H - .32, 2.4, x - bay / 2 + .02, 0, 8); }
        }
        for (const e of [0, .5]) bx(fac, m.steel, .07, H - .32, .1, x - bay / 2 + bay * e, 0, 6.45);
        // zadnja i bočne strane
        bx(fac, m.brick, bay * .5, H - .32, .3, x - bay * .25, 0, -7.35); bx(fac, m.brick, bay * .5, .9, .3, x + bay * .25, 0, -7.35); bx(fac, m.glass, bay * .5, H - 1.2, .06, x + bay * .25, .9, -7.3);
      }
      bx(fac, m.steel, W, .09, .1, 0, 0, 6.45); bx(fac, m.glass, W - .1, H - .34, .04, 0, 0, 6.42);
      for (const s of [-1, 1]) { for (let b = 0; b < 4; b++) { const z = -5.6 + b * 3.6, o = (b + i) % 3 === 0; bx(fac, m.brick, .3, H - .32, o ? 3.6 : 2.1, s * 12.9, 0, o ? z : z - .75); if (!o) { bx(fac, m.glass, .05, H - .32, 1.5, s * 12.9, 0, z + 1.05); bx(fac, m.steel, .1, H - .32, .07, s * 12.92, 0, z + 1.05); } } }
      const rp = new T3.PlaneGeometry(W - .6, H - .34); const u = rp.attributes.uv; for (let q = 0; q < u.count; q++) u.setX(q, u.getX(q) + i * .375);
      fac.userData.r = [add(fac, rp, m.rooms, 0, (H - .34) / 2, 4.4)];
      for (const s of [-1, 1]) fac.userData.r.push(add(fac, new T3.PlaneGeometry(13, H - .34), m.rooms, s * 12.4, (H - .34) / 2, -.6, s * Math.PI / 2));
    }
    floors.push({ col, slab, fac, y });
  }
  // završeno prizemlje
  plane(done, m.pave, 46, 34, 0, .01, 4); for (const s of [-1, 1]) { bx(done, m.white, 13, .5, 6, s * 14.5, 0, 16); plane(done, m.grass, 12.4, 5.4, s * 14.5, .53, 16); }
  { const l = [], t = []; for (let i = 0; i < 46; i++) { const s = i % 2 ? 1 : -1; l.push([s * (9.4 + rnd() * 10.5), .5, 14 + rnd() * 4, .25 + rnd() * .3, rnd() * 6]); } for (const x of [-18, -12.5, 13, 18.5]) t.push([x, .4, 16, .62, x]); inst(done, foliage(300, 1.6, 1.5, .26, 1), m.leaf, l); inst(done, treeG, m.leaf, t); inst(done, trunkG, m.bark, t); }
  for (const x of [-5, 5]) { bx(done, m.oak, 2.6, .1, .7, x, .45, 14.5); bx(done, m.white, 2.2, .45, .5, x, 0, 14.5); }

  /* ---------- stan na vrhu ---------- */
  const pent = floors[N - 1].fac, roof = floors[N - 1].slab, h = H - .32;
  bx(roof, m.white, 23.6, .34, 13, 0, 0, -.4); bx(roof, m.conc, 5, 1.6, 4, 0, .34, -3);
  const G = pent;
  plane(G, m.floor, 22, 10, 0, .012, -1); plane(G, m.deck, W + .3, 4.6, 0, .012, 6.3); plane(G, m.pave, 2, 12, -12.1, .011, -1.6); plane(G, m.pave, 2, 12, 12.1, .011, -1.6);
  { const c = new T3.PlaneGeometry(22, 10); c.rotateX(Math.PI / 2); add(G, c, m.ceil, 0, h - .1, -1); }
  bx(G, m.plaster, 22.3, h, .25, 0, 0, -6.12); bx(G, m.brick, 22.4, h, .1, 0, 0, -6.3);
  for (const s of [-1, 1]) { bx(G, m.brick, .12, h, 10.2, s * 11.2, 0, -1); }
  bx(G, m.stone, .12, h, 10, -11.06, 0, -1); bx(G, m.plaster, .12, h, 10, 11.06, 0, -1);
  // staklena strana sa otvorenim kliznim vratima
  for (const [a, b] of [[-11, -1.7], [1.7, 11]]) { bx(G, m.clear, b - a, h - .12, .03, (a + b) / 2, .04, 4); for (let x = a; x <= b + .01; x += (b - a) / 3) bx(G, m.steel, .07, h, .1, x, 0, 4); }
  bx(G, m.clear, 3.1, h - .15, .03, 3.4, .04, 3.88); bx(G, m.steel, 22, .1, .12, 0, h - .1, 4); bx(G, m.steel, 22, .03, .14, 0, 0, 4);
  // svetlosna traka u plafonu
  for (const [x, w] of [[-6.2, 7.4], [5.4, 9]]) { bx(G, m.plaster, w, .1, .3, x, h - .2, -4.4); bx(G, m.plaster, w, .1, .3, x, h - .2, 2); bx(G, m.plaster, .3, .1, 6.7, x - w / 2, h - .2, -1.2); bx(G, m.plaster, .3, .1, 6.7, x + w / 2, h - .2, -1.2); bx(G, m.strip, w - .4, .03, .04, x, h - .13, -4.2); bx(G, m.strip, w - .4, .03, .04, x, h - .13, 1.8); }
  for (let x = -9.5; x <= 10; x += 2.4) for (const z of [-5.2, 3]) add(G, cyl(.06, .06, .02, 16), m.bulb, x, h - .125, z);
  const blob = (w, d, x, z, y = .03) => { const o = plane(G, m.blob, w, d, x, y, z, false); o.renderOrder = 2; };
  // dnevna soba: zid od letvica, kamin, slika
  bx(G, m.dark, 9.6, h - .12, .06, -6.2, 0, -5.96); for (let x = -10.95; x < -1.45; x += .13) bx(G, m.walnut, .07, h - .12, .07, x, 0, -5.9);
  bx(G, m.stone, 4.6, 1.25, .5, -6, 0, -5.72); bx(G, m.dark, 3.4, .56, .06, -6, .42, -5.47); add(G, new T3.PlaneGeometry(3.2, .42), m.fire, -6, .7, -5.43);
  bx(G, m.dark, 2.08, 1.4, .06, -6, 1.45, -5.83); add(G, new T3.PlaneGeometry(1.98, 1.3), m.art, -6, 2.15, -5.79);
  { const r = add(G, soft(5.6, .04, 4.4, .015), m.rug, -7.1, .01, -1.3); const u = r.geometry.attributes.uv, p = r.geometry.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) / 5.6 + .5, p.getZ(i) / 4.4 + .5); }
  { // garnitura uz levi zid
    const s = group(G, -9.75, 0, -1.2, Math.PI / 2); blob(2, 5.4, -9.7, -1.2);
    add(s, soft(4.6, .3, 1.15, .06), m.sofa, 0, .12, 0); add(s, soft(4.6, .72, .3, .1), m.sofa, 0, .14, -.5);
    for (const x of [-1.42, 0, 1.42]) { add(s, soft(1.38, .24, .92, .09), m.sofa, x, .38, .1); const b = add(s, soft(1.3, .5, .24, .1), m.sofa, x, .56, -.26); b.rotation.x = -.16; }
    for (const x of [-2.35, 2.35]) add(s, soft(.28, .58, 1.2, .1), m.sofa, x, .12, 0);
    for (const [x, mt, r] of [[-1.75, m.sofa2, .3], [-1.3, m.throwp, -.2], [1.6, m.sofa3, -.3], [1.15, m.throwp, .15]]) { const p = add(s, soft(.5, .46, .16, .075), mt, x, .62, .02, r); p.rotation.x = -.35; }
    bx(G, m.dark, .8, .1, 4, -9.75, .02, -1.2);
  }
  const chair = (x, z, r, mt) => { const c = group(G, x, 0, z, r); blob(1.5, 1.5, x, z); add(c, soft(.86, .24, .82, .09), mt, 0, .28, .02); const b = add(c, soft(.86, .62, .2, .09), mt, 0, .44, -.38); b.rotation.x = -.22; for (const s of [-1, 1]) { add(c, soft(.12, .34, .78, .05), mt, s * .43, .36, 0); for (const q of [-.3, .32]) add(c, cyl(.018, .014, .3, 8), m.brass, s * .34, 0, q); } };
  chair(-4.5, -2.5, -1.75, m.sofa2); chair(-6.7, 1.6, 2.85, m.sofa3);
  add(G, cyl(.62, .62, .06, 40), m.marble, -7.2, .34, -1.5); add(G, cyl(.3, .36, .34, 28), m.walnut, -7.2, .02, -1.5); add(G, cyl(.4, .4, .05, 36), m.walnut, -6.5, .24, -.8); add(G, cyl(.05, .2, .24, 20), m.brass, -6.5, .02, -.8); blob(1.9, 1.9, -7, -1.3, .056);
  bx(G, m.ceram, .34, .04, .26, -7.35, .4, -1.45, .4); bx(G, m.sofa2, .3, .03, .22, -7.35, .44, -1.45, .55); add(G, lathe([[.001, 0], [.07, 0], [.12, .08], [.11, .16], [.05, .24], [.045, .3], [.06, .32]]), m.ceram, -6.95, .4, -1.7);
  { // lučna lampa
    const c = new T3.CatmullRomCurve3([[-10.4, .05, -4.7], [-10.4, 1.5, -4.7], [-10, 2.35, -4.2], [-9, 2.45, -3.3], [-8.5, 2.15, -2.9]].map(p => new T3.Vector3(...p)));
    add(G, new T3.TubeGeometry(c, 40, .02, 8), m.brass); add(G, cyl(.24, .26, .06), m.marble, -10.4, 0, -4.7); add(G, lathe([[.04, .2], [.12, .18], [.24, 0]]), m.brass, -8.5, 1.97, -2.9); add(G, new T3.SphereGeometry(.09, 16, 12), m.bulb, -8.5, 2, -2.9);
  }
  // police u kamenom zidu
  for (const y of [1.35, 1.85]) { bx(G, m.walnut, .3, .05, 3.4, -10.86, y, -1.2); bx(G, m.strip, .02, .015, 3.3, -10.98, y - .02, -1.2); for (let i = 0; i < 11; i++) { const z = -2.7 + i * .3 + rnd() * .08; if (rnd() > .35) bx(G, [m.sofa2, m.sofa3, m.ceram, m.dark][i % 4], .17, .16 + rnd() * .12, .05 + rnd() * .05, -10.86, y + .05, z); else add(G, lathe([[.001, 0], [.05, 0], [.08, .07], [.03, .16], [.04, .2]]), m.ceram, -10.86, y + .05, z); } }
  // trpezarija
  { const x = 2.7, z = -1.3; blob(4.2, 2.6, x, z); add(G, soft(3.2, .07, 1.1, .03), m.oak, x, .7, z); for (const s of [-1, 1]) { bx(G, m.dark, .08, .7, .8, x + s * 1.15, 0, z); }
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const c = group(G, x - 1.15 + i * .77, 0, z + s * .82, s > 0 ? Math.PI : 0); add(c, soft(.48, .07, .46, .03), i % 3 ? m.sofa : m.sofa2, 0, .42, 0); const b = add(c, soft(.48, .4, .05, .022), i % 3 ? m.sofa : m.sofa2, 0, .5, -.23); b.rotation.x = -.12; for (const a of [-.2, .2]) for (const q of [-.18, .18]) add(c, cyl(.014, .011, .43, 8), m.dark, a, 0, q); }
    bx(G, m.dark, 2.6, .03, .05, x, h - .16, z);
    for (let i = 0; i < 5; i++) { const Y = 1.62 + [.16, 0, .22, .05, .18][i], X = x - 1.1 + i * .55; bx(G, m.brass, .008, h - .16 - Y, .008, X, Y, z); add(G, new T3.SphereGeometry(.105, 22, 16), m.bulb, X, Y - .05, z); add(G, cyl(.035, .035, .06), m.brass, X, Y + .04, z); }
    add(G, lathe([[.001, 0], [.12, .0], [.24, .1], [.26, .13], [.23, .11], [.001, .03]]), m.ceram, x + .5, .77, z); for (let i = 0; i < 5; i++) add(G, new T3.SphereGeometry(.045, 12, 10), m.sofa2, x + .43 + (i % 3) * .07, .86, z - .05 + (i % 2) * .09); add(G, lathe([[.001, 0], [.06, 0], [.1, .12], [.05, .26], [.06, .3]]), m.dark, x - .5, .77, z); add(G, foliage(70, .2, .22, .06, .5), m.leaf, x - .5, .77, z);
  }
  // kuhinja
  bx(G, m.walnut, 6.2, h - .12, .62, 7.9, 0, -5.68); bx(G, m.marble, 4.2, .62, .1, 7.5, .92, -5.35); bx(G, m.dark, 4.2, .62, .02, 7.5, .92, -5.36); bx(G, m.marble, 4.2, .05, .75, 7.5, .88, -5.6); bx(G, m.strip, 4.1, .02, .03, 7.5, 1.52, -5.3);
  for (let x = 5; x < 11; x += .62) bx(G, m.dark, .012, h - .12, .01, x, 0, -5.365);
  bx(G, m.dark, .6, .6, .03, 10.4, 1, -5.36); bx(G, m.steel, .5, .02, .04, 10.4, 1.52, -5.33);
  add(G, soft(3.3, .06, 1.15, .02), m.marble, 7.9, .9, -2.6); bx(G, m.stone, 3.1, .88, .8, 7.9, .02, -2.75); blob(4.2, 2.1, 7.9, -2.6);
  for (let i = 0; i < 3; i++) { const x = 6.9 + i; add(G, cyl(.19, .19, .06, 26), m.sofa, x, .64, -1.75); add(G, cyl(.02, .02, .64, 10), m.brass, x, 0, -1.75); add(G, cyl(.17, .19, .02, 26), m.brass, x, .01, -1.75); add(G, lathe([[.03, .24], [.05, .2], [.2, 0]]), m.dark, x, 1.95, -2.6); add(G, new T3.SphereGeometry(.05, 12, 10), m.bulb, x, 1.97, -2.6); bx(G, m.dark, .008, h - 2.35, .008, x, 2.19, -2.6); }
  add(G, lathe([[.001, 0], [.09, 0], [.13, .1], [.06, .26], [.07, .3]]), m.ceram, 8.9, .96, -2.7); add(G, foliage(60, .18, .2, .06, .48), m.leaf, 8.9, .96, -2.7);
  bx(G, m.steel, .03, .32, .03, 7.6, .96, -2.95); bx(G, m.steel, .03, .03, .22, 7.6, 1.26, -2.85);
  // desni zid: slika i niska komoda
  bx(G, m.dark, .05, 1.5, 2.3, 10.97, 1.15, .6); add(G, new T3.PlaneGeometry(2.2, 1.4), m.art, 10.94, 1.9, .6, -Math.PI / 2);
  bx(G, m.walnut, .45, .55, 2.8, 10.75, .16, .6); bx(G, m.dark, .35, .16, 2.4, 10.8, 0, .6); add(G, lathe([[.001, 0], [.1, 0], [.15, .12], [.07, .3], [.08, .36]]), m.ceram, 10.72, .71, 1.5); add(G, foliage(80, .22, .24, .06, .55), m.leaf, 10.72, .71, 1.5); bx(G, m.sofa3, .24, .05, .34, 10.74, .71, -.2); bx(G, m.sofa2, .22, .04, .3, 10.74, .76, -.2);
  // zavese i biljke
  const drape = (x0, w) => { const g = new T3.PlaneGeometry(w, h - .14, 70, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 21) * .07 + Math.sin(p.getX(i) * 9) * .03); g.computeVertexNormals(); add(G, g, m.curtain, x0, (h - .1) / 2, 3.62); };
  drape(-10.2, 1.5); drape(10.2, 1.5); drape(-2.6, 1.1); drape(5.4, 1);
  const olive = (g, x, z, s) => { const o = group(g, x, 0, z); o.scale.setScalar(s); add(o, lathe([[.001, 0], [.2, 0], [.27, .3], [.25, .5], [.22, .47]]), m.ceram, 0, 0, 0); add(o, cyl(.02, .035, 1.2, 8), m.bark, 0, .4, 0); add(o, foliage(420, .5, .55, .065, 1.75, 14), m.leaf); };
  olive(G, -10.1, 2.6, 1.05); olive(G, 6.6, 2.7, 1.1); blob(1.1, 1.1, 6.6, 2.7); blob(1, 1, -10.1, 2.6);
  // terasa
  const rail = (w, x, z, r) => { bx(G, m.clear, w, 1.02, .03, x, .02, z, r); bx(G, m.steel, w, .05, .07, x, 1.04, z, r); };
  rail(W + .3, 0, 8.55, 0); rail(15.6, -13.1, .7, Math.PI / 2); rail(15.6, 13.1, .7, Math.PI / 2);
  for (const [x, w] of [[-10.6, 4.2], [10, 5]]) { bx(G, m.white, w, .5, .5, x, .01, 8.1); const l = []; for (let i = 0; i < w * 5; i++) l.push([x - w / 2 + .25 + rnd() * (w - .5), .45, 8.02 + rnd() * .16, .2 + rnd() * .12, rnd() * 6]); inst(G, foliage(150, 1, 1.4, .16, 1), m.leaf, l); }
  for (const x of [2.7, 4.5]) { const g = group(G, x, 0, 6.5, .12); add(g, soft(.78, .1, 1.95, .04), m.throwp, 0, .3, .1); const b = add(g, soft(.78, .1, .85, .04), m.throwp, 0, .36, -1.1); b.rotation.x = .75; b.position.y = .62; for (const s of [-1, 1]) { bx(g, m.oak, .05, .28, 1.9, s * .33, .03, .1); } blob(1.5, 2.7, x, 6.4, .025); }
  add(G, cyl(.24, .24, .04, 26), m.oak, 3.6, .4, 6.2); add(G, cyl(.03, .12, .4, 14), m.steel, 3.6, .01, 6.2);
  { const g = group(G, -3.8, 0, 6.6); add(g, soft(2.6, .34, .95, .08), m.sofa, 0, .06, .7, Math.PI); add(g, soft(2.6, .5, .24, .09), m.sofa, 0, .3, 1.15); add(g, soft(.5, .42, .16, .07), m.sofa2, -.85, .42, .95); add(g, soft(.5, .42, .16, .07), m.sofa3, .8, .42, .95); add(g, lathe([[.001, .1], [.2, .1], [.44, .34], [.46, .38], [.4, .36], [.2, .26], [.001, .24]]), m.dark, 2.2, 0, -.3); const fm = new T3.MeshBasicMaterial({ color: 0xff8a2c, transparent: true, opacity: .55, blending: T3.AdditiveBlending, depthWrite: false }); for (let i = 0; i < 9; i++) { const k = .6 + rnd() * .7, a = i * .7, f = add(g, lathe([[.001, 0], [.06, .05], [.075, .12], [.05, .22], [.02, .33], [.001, .42]]), fm, 2.2 + Math.cos(a) * .15 * (i % 3) * .6, .26, -.3 + Math.sin(a) * .15 * (i % 3) * .6, a); f.scale.set(1, k, 1); f.rotation.z = (rnd() - .5) * .35; f.castShadow = false; } }
  olive(G, 1.9 + 5.8, 6.4, 1.2);
  const lamps = [[-7.5, 2.2, -2.2, 15], [2.7, 1.9, -1.3, 13], [7.9, 2, -2.9, 13], [-6, .9, -4.6, 7], [-1.6, .9, 6.3, 5]].map(([x, y, z, I]) => { const l = new T3.PointLight(0xffc27d, 0, 13, 1.9); l.position.set(x, P + y, z); l.userData.I = I; scene.add(l); return l; });

  /* ---------- stan na spratovima 1-6: desna strana ka reci, levi je odraz u ogledalu ---------- */
  const apt = group(), Q = apt; apt.visible = false;
  {
    const X0 = 6.65, X1 = 12.72, C = .02, box = (mt, w, hh, d, x, y, z, ry) => bx(Q, mt, w, hh, d, x, y + C, z, ry), put = (g, mt, x, y, z, ry = 0) => add(Q, g, mt, x, y + C, z, ry);
    const shade = (w, d, x, z, y = .02) => { const o = plane(Q, m.blob, w, d, x, y + C, z, false); o.renderOrder = 2; };
    plane(Q, m.floor, 9.5, 8.8, 7.95, C, 2); plane(Q, m.deck, 6.3, 2.4, 9.85, .03, 8.05);
    { const c = new T3.PlaneGeometry(9.5, 8.8); c.rotateX(Math.PI / 2); add(Q, c, m.ceil, 7.95, h - .06, 2); }
    bx(Q, m.plaster, 9.6, h, .12, 7.95, 0, -2.46); bx(Q, m.plaster, .1, h, 8.8, 3.2, 0, 2);
    // pregrada sa vratima ka spavacoj
    bx(Q, m.plaster, .12, h, 3.85, 6.58, 0, -.48); bx(Q, m.plaster, .12, h, 4.05, 6.58, 0, 4.4); bx(Q, m.plaster, .12, h - 2.2, .93, 6.58, 2.2, 1.91); bx(Q, m.plaster, 3.3, h, .1, 4.9, 0, 1.38);
    for (const z of [1.45, 2.37]) box(m.oak, .16, 2.2, .05, 6.58, 0, z); box(m.oak, .16, .05, .97, 6.58, 2.18, 1.91);
    for (const [a, b] of [[-2.4, -.35], [.35, 1.9], [3.4, 4.9]]) bx(Q, m.plaster, .06, h, b - a, 12.7, 0, (a + b) / 2);
    // kuhinja uz pregradu
    box(m.walnut, .6, h - .1, .66, 6.96, 0, -2.05); box(m.throwp, .6, .84, 2.7, 6.96, .06, -.36); box(m.dark, .5, .08, 2.7, 6.96, 0, -.36); box(m.marble, .64, .04, 2.74, 6.97, .9, -.36); box(m.stone, .03, .55, 2.74, 6.66, .94, -.36); box(m.walnut, .36, .72, 2.7, 6.84, 1.5, -.36); box(m.strip, .02, .015, 2.6, 6.98, 1.485, -.36);
    for (let i = 0; i < 5; i++) box(m.dark, .005, .8, .008, 7.262, .08, -1.7 + i * .67); box(m.dark, .015, .5, .56, 7.262, .2, -.36); box(m.marble, .4, .015, .56, 6.97, .94, -.36);
    put(lathe([[.001, 0], [.09, 0], [.13, .1], [.06, .24], [.07, .28]]), m.ceram, 6.95, .94, .7); put(foliage(60, .17, .18, .05, .42), m.leaf, 6.95, .94, .7); put(cyl(.05, .05, .2), m.sofa2, 6.9, .94, -1.3); box(m.oak, .03, .34, .24, 6.72, .94, -1.02);
    // trpezarijski sto za cetvoro
    shade(2, 2.6, 9.1, -.45); put(soft(.95, .05, 1.8, .02), m.oak, 9.1, .7, -.45); for (const a of [-.36, .36]) for (const b of [-.75, .75]) box(m.oak, .06, .7, .06, 9.1 + a, 0, -.45 + b);
    for (const a of [-1, 1]) for (const b of [-.42, .42]) { const c = group(Q, 9.1 + a * .68, C, -.45 + b, a < 0 ? Math.PI / 2 : -Math.PI / 2); add(c, soft(.46, .06, .45, .025), b * a > 0 ? m.sofa3 : m.sofa, 0, .43, 0); const k = add(c, soft(.46, .36, .05, .022), b * a > 0 ? m.sofa3 : m.sofa, 0, .54, -.22); k.rotation.x = -.12; for (const e of [-.19, .19]) for (const f of [-.18, .18]) add(c, cyl(.014, .011, .44, 8), m.oak, e, 0, f); }
    put(lathe([[.03, .26], [.06, .25], [.28, .02], [.29, 0]]), m.sofa2, 9.1, 1.62, -.45); put(new T3.SphereGeometry(.07, 16, 12), m.bulb, 9.1, 1.68, -.45); box(m.dark, .008, h - 1.96, .008, 9.1, 1.88, -.45); put(lathe([[.001, 0], [.12, 0], [.2, .08], [.21, .1], [.001, .03]]), m.ceram, 9.1, .75, -.2); for (let i = 0; i < 4; i++) put(new T3.SphereGeometry(.042, 12, 10), i % 2 ? m.brass : m.sofa2, 9.04 + (i % 2) * .1, .83, -.25 + (i >> 1) * .1);
    // sofa, tepih, stocic, tv
    put(soft(2.6, .02, 3, .008), m.rug, 8.7, 0, 4.05); shade(1.4, 3, 7.3, 4.05, .03);
    { const g = group(Q, 7.28, C, 4.05, Math.PI / 2); add(g, soft(2.7, .28, 1, .06), m.sofa, 0, .12, 0); add(g, soft(2.7, .62, .26, .1), m.sofa, 0, .14, -.42); for (const x of [-.62, .62]) { add(g, soft(1.2, .22, .82, .08), m.sofa, x, .36, .08); const b = add(g, soft(1.14, .44, .22, .09), m.sofa, x, .52, -.22); b.rotation.x = -.16; } for (const x of [-1.42, 1.42]) add(g, soft(.24, .52, 1.02, .09), m.sofa, x, .12, 0); for (const [x, mt, q] of [[-.95, m.sofa3, .3], [.98, m.sofa2, -.25], [.55, m.throwp, .1]]) { const p = add(g, soft(.46, .42, .15, .07), mt, x, .58, .04, q); p.rotation.x = -.35; } }
    put(soft(.62, .05, 1.1, .02), m.walnut, 9, .32, 4.05); for (const b of [-.42, .42]) box(m.dark, .5, .32, .04, 9, 0, 4.05 + b); box(m.sofa2, .2, .03, .28, 9, .37, 3.85, .3); put(cyl(.05, .04, .1), m.ceram, 9.05, .37, 4.35);
    box(m.dark, .05, .95, 1.3, 6.68, 1.28, 4.05); { const a = put(new T3.PlaneGeometry(1.22, .87), m.art, 6.71, 1.755, 4.05, Math.PI / 2); }
    box(m.walnut, .4, .42, 1.5, 12.45, .12, 4.15); box(m.dark, .04, .78, 1.36, 12.64, .85, 4.15);
    box(m.brass, .02, 1.5, .02, 7.05, 0, 2.55); put(cyl(.13, .14, .03), m.brass, 7.05, 0, 2.55); put(lathe([[.1, .26], [.17, 0]]), m.throwp, 7.05, 1.4, 2.55); put(new T3.SphereGeometry(.05, 12, 10), m.bulb, 7.05, 1.52, 2.55);
    olive(Q, 11.9, 5.75, .95); shade(.9, .9, 11.9, 5.75);
    // zavese
    const dr = (x, w) => { const g = new T3.PlaneGeometry(w, h - .12, 60, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 23) * .06 + Math.sin(p.getX(i) * 9) * .03); g.computeVertexNormals(); add(Q, g, m.curtain, x, (h - .08) / 2, 6.15); };
    dr(7.3, 1.1); dr(12.3, .7); dr(3.7, .8); dr(6.1, .7);
    // spavaca soba
    shade(2.6, 2.4, 4.5, 4.1, .02); put(soft(3, .02, 2.6, .008), m.rug, 4.9, 0, 4.1);
    box(m.walnut, .08, 1.15, 2.9, 3.3, 0, 4.1); for (let i = 0; i < 22; i++) box(m.walnut, .03, 1.15, .07, 3.35, 0, 2.72 + i * .131);
    put(soft(2.05, .26, 1.72, .05), m.oak, 4.4, .08, 4.1); put(soft(2, .24, 1.64, .09), m.throwp, 4.4, .32, 4.1); put(soft(1.45, .13, 1.76, .06), m.sofa, 4.72, .47, 4.1); put(soft(.62, .15, 1.8, .07), m.sofa3, 5.1, .475, 4.1);
    for (const b of [-.42, .42]) { const p = put(soft(.2, .46, .7, .09), m.throwp, 3.62, .52, 4.1 + b); p.rotation.z = .35; const q = put(soft(.16, .38, .5, .07), b < 0 ? m.sofa2 : m.sofa, 3.84, .54, 4.1 + b * .8); q.rotation.z = .4; }
    for (const b of [-1.16, 1.16]) { put(soft(.4, .38, .42, .03), m.walnut, 3.6, .1, 4.1 + b); put(lathe([[.001, 0], [.07, 0], [.09, .08], [.03, .2]]), m.ceram, 3.6, .48, 4.1 + b); put(lathe([[.09, .2], [.14, 0]]), m.curtain, 3.6, .68, 4.1 + b); put(new T3.SphereGeometry(.045, 12, 10), m.bulb, 3.6, .76, 4.1 + b); }
    box(m.dark, .03, .62, .9, 3.27, 1.5, 4.1); { put(new T3.PlaneGeometry(.84, .56), m.art, 3.29, 1.81, 4.1, Math.PI / 2); }
    // lodja
    for (const [x, z, q] of [[10.3, 7.7, -.5], [12, 7.6, -.9]]) { const c = group(Q, x, .04, z, q); add(c, soft(.72, .1, .7, .04), m.throwp, 0, .36, 0); const b = add(c, soft(.72, .5, .1, .04), m.throwp, 0, .44, -.34); b.rotation.x = -.25; for (const a of [-.36, .36]) { bx(c, m.oak, .05, .56, .7, a, 0, 0); } }
    put(cyl(.26, .26, .03, 28), m.oak, 11.1, .46, 8.15); put(cyl(.03, .16, .46, 14), m.steel, 11.1, .01, 8.15); put(cyl(.035, .03, .09), m.ceram, 11.05, .49, 8.1);
    { const o = group(Q, 12.5, .03, 8.75); add(o, lathe([[.001, 0], [.16, 0], [.22, .3], [.2, .34]]), m.sofa2); add(o, foliage(260, .32, .42, .07, .7), m.leaf); const o2 = group(Q, 8.2, .03, 9); add(o2, lathe([[.001, 0], [.14, 0], [.19, .26], [.17, .3]]), m.ceram); add(o2, foliage(200, .26, .3, .06, .55), m.leaf); }
  }
  const aLamp = [[9.1, 1.7, -.4, 9], [8, 1.6, 3, 8], [4, .95, 4.1, 6]].map(([x, y, z, I]) => { const l = new T3.PointLight(0xffc27d, 0, 8, 1.9); l.userData = { x, y, z, I }; scene.add(l); return l; });
  flush();

  /* ---------- stanje scene po fazama ---------- */
  function build(b) {
    const showSite = b < .93; site.visible = showSite; done.visible = !showSite; done.scale.y = lerp(.02, 1, ss(.93, 1, b));
    crane.visible = b < .97; crane.scale.y = 1 - ss(.84, .97, b); jib.rotation.y = -.35 + Math.sin(b * 9) * .7;
    floors.forEach((f, i) => {
      const t0 = .04 + i * .066, c = ss(t0, t0 + .05, b), s = ss(t0 + .035, t0 + .095, b), q = ss(.55 + i * .045, .67 + i * .045, b);
      f.col.visible = c > 0; f.col.scale.y = Math.max(c, .001);
      const last = i === N - 1; const S = last ? q : s;
      f.slab.visible = S > 0; f.slab.position.y = f.y + H - .32 + (1 - S) * 5;
      f.fac.visible = q > 0; f.fac.scale.y = Math.max(q, .001);
    });
  }
  let envKey = -1;
  function day(t, inside) {
    let i = 0; while (i < SKY.length - 2 && t > SKY[i + 1].t) i++;
    const a = SKY[i], b = SKY[i + 1], k = clamp((t - a.t) / (b.t - a.t)), L = n => lerp(a[n], b[n], k);
    skyU.top.value.lerpColors(a.top, b.top, k); skyU.hor.value.lerpColors(a.hor, b.hor, k); skyU.sunC.value.lerpColors(a.sun, b.sun, k);
    const el = L('el') * Math.PI / 180, az = L('az') * Math.PI / 180; skyU.dir.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    sun.color.copy(skyU.sunC.value); sun.intensity = L('si'); const r = inside ? 15 : 36; sun.target.position.set(0, inside ? inY + 1 : 11, inside ? 0 : 4); sun.position.copy(sun.target.position).addScaledVector(skyU.dir.value, 90);
    const sc = sun.shadow.camera; if (sc.right !== r) { sc.left = sc.bottom = -r; sc.right = sc.top = r; sc.near = 20; sc.far = 170; sc.updateProjectionMatrix(); }
    hemi.color.copy(skyU.hor.value).lerp(skyU.top.value, .35); hemi.intensity = L('he');
    scene.fog.color.copy(skyU.hor.value).multiplyScalar(.92);
    const on = L('on'); m.rooms.emissiveIntensity = on * .85; m.city.emissiveIntensity = on * 1.1; lamps.forEach(l => l.intensity = l.userData.I * (.25 + .75 * on)); aLamp.forEach(l => l.intensity = sel && inside ? l.userData.I * .7 : 0);
    const key = Math.round(t * 10); if (key !== envKey) { envKey = key; scene.environment = (envs[key] = envs[key] || pm.fromScene(envScene, 0, .1, 100)).texture; }
  }

  // kamera: s = faza (0–7), položaj, pogled, ugao
  const K = [
    [0, 33, 8, 52, 0, 13.2, 0, 38], [.5, 45, 22, 42, 0, 9, 0, 40], [1, 34, 17, 36, 0, 3.6, 2, 40], [1.5, 6, 21, 47, 0, 8, 0, 40], [2, -31, 15, 41, -1, 12.5, 0, 42], [2.6, -31, 7, 36, 0, 14, 0, 45],
    [3, -19, 2.6, 33, 0, 14.5, 2, 52], [3.5, -4, 9, 46, 0, 14, 0, 42], [4, 13, 17, 54, 0, 14.4, 0, 39], [4.5, 7, P + 3.6, 26, -.3, P + 1.6, 0, 46], [4.8, 1, P + 1.9, 10.5, -1.6, P + 1.4, -1, 58],
    [5, .9, P + 1.62, 2.5, -7.4, P + 1.05, -2.5, 60], [5.45, -1.7, P + 1.62, .6, -3.4, P + 1.2, -6, 60], [6, -2.9, P + 1.66, 1.9, 6, P + 1.05, -2.4, 58], [6.35, -1.2, P + 1.66, 1.7, 5, P + 1.2, 6, 60], [6.62, -.1, P + 1.68, 4.1, 2.4, P + 1.3, 16, 60], [7, -9.6, P + 2.1, 4.7, -2.2, P + .7, 12.5, 62]
  ];
  const KP = K.slice(), Kapt = (y, sg) => [...KP.filter(k => k[0] <= 4), [4.45, 13, y + 2.6, 25, 9.5, y + 1.5, 0, 44], [4.72, 11.6, y + 1.75, 10.5, 9.6, y + 1.4, 0, 56], [4.86, 11.5, y + 1.62, 4.4, 8.4, y + 1.2, -.6, 62], [5, 11.35, y + 1.58, -1.95, 7.7, y + 1.0, 3.7, 62], [5.4, 9.7, y + 1.6, 1.3, 6.2, y + 1.15, 2.4, 62], [5.7, 7.3, y + 1.6, 1.9, 4, y + 1.1, 2.7, 62], [6, 6.25, y + 1.56, 1.8, 4.2, y + .92, 5.2, 62], [6.3, 7.2, y + 1.6, 1.95, 9.4, y + 1.2, 4.6, 62], [6.65, 10.8, y + 1.62, 4.6, 11.2, y + 1.3, 10, 62], [7, 7.35, y + 1.66, 7.35, 11.6, y + .95, 9.4, 60]].map(k => k[0] > 4 ? [k[0], k[1] * sg, k[2], k[3], k[4] * sg, ...k.slice(5)] : k);
  let inY = P, sel = null, dirty = true, lastT = -1;
  // sprat 1-6 i strana (-1 levo, 1 desno); bez argumenata vodi u stan na vrhu
  window.setApt = (i, sg = 1) => { const n = i > 0 && i < 7 ? [i, sg] : null; sel = n; const k = n ? Kapt(floors[i].y, sg) : KP; K.length = 0; K.push(...k); inY = n ? floors[i].y : P; apt.scale.x = sg; apt.position.y = inY; aLamp.forEach(l => l.position.set(l.userData.x * sg, inY + l.userData.y, l.userData.z)); lastT = -1; dirty = true; };
  const out = new Array(7);
  function path(s) {
    let i = 0; while (i < K.length - 2 && s > K[i + 1][0]) i++;
    const A = K[i], B = K[i + 1], Z = K[Math.max(0, i - 1)], C = K[Math.min(K.length - 1, i + 2)], d = B[0] - A[0], t = clamp((s - A[0]) / d), t2 = t * t, t3 = t2 * t;
    for (let j = 1; j < 8; j++) { const ma = i ? (B[j] - Z[j]) / (B[0] - Z[0]) * d * .8 : 0, mb = i < K.length - 2 ? (C[j] - A[j]) / (C[0] - A[0]) * d * .8 : 0; out[j - 1] = (2 * t3 - 3 * t2 + 1) * A[j] + (t3 - 2 * t2 + t) * ma + (-2 * t3 + 3 * t2) * B[j] + (t3 - t2) * mb; }
    return out;
  }
  const track = (keys, s) => { let i = 0; while (i < keys.length - 2 && s > keys[i + 1][0]) i++; const [a, x] = keys[i], [b, y] = keys[i + 1]; return lerp(x, y, clamp((s - a) / (b - a))); };
  const Bk = [[0, 1], [.12, 1], [.85, .02], [1.1, .02], [2, .55], [2.95, 1], [9, 1]], Tk = [[0, .76], [.15, .76], [.9, .06], [2, .3], [3, .42], [4, .7], [5, .74], [6, .8], [7, .96]];

  /* ---------- crtanje; skrol i slike vodi site.js ---------- */
  let vw = 0, vh = 0, lastB = -1, lastIn = null, shT = -1, last = '', dpr = Math.min(devicePixelRatio || 1, window.LAKO ? 1.25 : 1.75);
  const pano = new T3.Scene(), ball = new T3.Mesh(new T3.SphereGeometry(10, 64, 40).scale(-1, 1, 1), new T3.MeshBasicMaterial({ toneMapped: false })), panos = {};
  pano.add(ball);
  const UP = new T3.Vector3(0, 1, 0);
  function aim(s, yaw, pitch) {
    const [x, y, z, lx, ly, lz, f] = path(s), tall = vw / vh < 1, wide = vw > 820, ext = 1 - ss(4.2, 4.8, s), far = tall ? 1 + .34 * ext : 1;
    cam.position.set(lx + (x - lx) * far, ly + (y - ly) * far, lz + (z - lz) * far); if (ext > .5) cam.position.y = Math.max(cam.position.y, 2.2);
    cam.fov = tall ? Math.min(f * 1.32, 74) : f; cam.aspect = vw / vh; cam.lookAt(lx, ly, lz); cam.rotateOnWorldAxis(UP, yaw); cam.rotateX(pitch);
    cam.setViewOffset(vw, vh, wide ? -vw * .13 * ext : 0, wide ? 0 : vh * lerp(.1, .15, ext), vw, vh); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }
  window.sceneSize = (w, h2) => { if (w === vw && h2 === vh) return; vw = w; vh = h2; R.setPixelRatio(dpr); R.setSize(w, h2, false); dirty = true; };
  window.sceneDraw = (s, yaw = 0, pitch = 0, room = 0) => {
    const key = [s, yaw, pitch, room].join(); if (!dirty && key === last) return; last = key; dirty = false;
    aim(s, yaw, pitch);
    if (room && panos[room]) { ball.material.map = panos[room]; ball.material.needsUpdate = true; ball.position.copy(cam.position); R.render(pano, cam); return; }
    const b = track(Bk, s), t = track(Tk, s), inside = s > 4.72;
    if (b !== lastB) build(b);
    apt.visible = !!sel && s > 4.3; floors.forEach((f, i) => f.fac.userData.r?.forEach((o, j) => o.visible = !(apt.visible && i === sel[0] && (j === 0 || j === (sel[1] < 0 ? 1 : 2)))));
    if (t !== lastT || inside !== lastIn) day(t, inside);
    if (b !== lastB || Math.abs(t - shT) > .004 || inside !== lastIn) { R.shadowMap.needsUpdate = true; shT = t; }
    lastB = b; lastT = t; lastIn = inside; sky.position.copy(cam.position); R.render(scene, cam);
  };
  // panorame 360 stepeni za osvrtanje po stanu
  window.loadPano = (n, url) => { if (panos[n] !== undefined) return; panos[n] = null; new T3.TextureLoader().load(url, t => { t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 8; panos[n] = t; dirty = true; }, undefined, () => {}); };
  // obris sprata u pikselima, za oznaku preko slike
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); window.sceneDraw = null; });
}
}
