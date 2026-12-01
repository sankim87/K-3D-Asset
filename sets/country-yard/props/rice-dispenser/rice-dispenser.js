// rice-dispenser.js — 계량 쌀통 (Rural Grandma Gag Props set, sample 11) · v2
// Low-poly procedural Three.js prop. 1 unit = 1 m, origin bottom-center, front = +Z.
// API: createRiceDispenser(options) -> { root, parts, update(dt), playGag(), setDrawer(open), toggleDrawer(), isDrawerOpen(), dispose(), triangleCount }
import * as THREE from 'three';

const C = {
  cream: 0xd8c9a8, creamLight: 0xe4d6b4, grey: 0x9aa0a3, greyDark: 0x6f7577, blue: 0x4fa3d9, blueDark: 0x3a82b4,
  wear: 0xd9bf72, recess: 0x352f26,
};
const RICE = ['#fbf9f2', '#f6f2e6', '#f1ecdc', '#fdfcf8', '#e9dfc4']; // last = slightly yellowed/broken grain
const W = 0.40, D = 0.32;
const Y = { foot: 0.04, bandB: 0.055, lowerTop: 0.20, bandM: 0.218, upperTop: 0.56, rimTop: 0.578 };
const DRAWER_OUT = 0.12;

function mulberry32(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const ease = { out: t => 1 - (1 - t) ** 3, inOut: t => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2), back: t => { const c = 2.2; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; } };
const clamp01 = t => Math.min(1, Math.max(0, t));
const seg = (t, a, b) => clamp01((t - a) / (b - a));

// One rice grain: 8-triangle ellipsoid with true ellipsoid normals, so smooth shading reads as a rounded grain.
function grainGeometry(a = 0.0055, b = 0.0024, c = 0.0026) {
  const g = new THREE.BufferGeometry();
  const P = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const pos = [], nor = [];
  for (const [x, y, z] of P) { pos.push(x * a, y * b, z * c); const n = new THREE.Vector3(x / a, y / b, z / c).normalize(); nor.push(n.x, n.y, n.z); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex([0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 4, 2, 1, 3, 4, 1, 5, 3, 1, 2, 5]);
  return g;
}

export function createRiceDispenser(options = {}) {
  const rand = mulberry32(options.seed ?? 7);
  const disposables = [];
  const mat = (color, extra = {}) => { const m = new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.82, ...extra }); disposables.push(m); return m; };
  const M = {
    cream: mat(C.cream, { vertexColors: true }), lid: mat(C.creamLight, { vertexColors: true }),
    grey: mat(C.grey, { metalness: 0.45, roughness: 0.5 }), greyDark: mat(C.greyDark, { metalness: 0.4, roughness: 0.6 }),
    blue: mat(C.blue, { roughness: 0.55 }), blueDark: mat(C.blueDark, { roughness: 0.7 }),
    wear: mat(C.wear, { roughness: 0.7 }), recess: mat(C.recess, { roughness: 1 }),
    grain: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, metalness: 0, emissive: 0x2a2418, emissiveIntensity: 0.25 }),
  };
  disposables.push(M.grain);
  const geo = g => { disposables.push(g); return g; };

  // Paint: uneven sun-faded cream, and yellowed wear concentrated on chamfered vertical edges.
  const tint = (g, amp = 0.05) => {
    const p = g.attributes.position, n = p.count, col = new Float32Array(n * 3);
    const nonIndexed = !g.index; const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), nn = new THREE.Vector3();
    for (let i = 0; i < n; i++) { const v = 1 - rand() * amp; col.set([v, v, v * 0.985], i * 3); }
    if (nonIndexed) for (let i = 0; i < n; i += 3) {
      a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
      nn.subVectors(c, b).cross(a.clone().sub(b)).normalize();
      if (Math.abs(nn.x) > 0.3 && Math.abs(nn.z) > 0.3) for (let k = 0; k < 3; k++) { // chamfer strip
        const w = 0.55 + rand() * 0.45; col.set([1.02 * w + (1 - w), 0.95 * w + (1 - w) * 0.98, 0.66 * w + (1 - w) * 0.96], (i + k) * 3);
      }
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return g;
  };
  const box = (w, h, d, m, x = 0, y = 0, z = 0, parent) => { const g = geo(new THREE.BoxGeometry(w, h, d)); if (m.vertexColors) tint(g); const mesh = new THREE.Mesh(g, m); mesh.position.set(x, y, z); (parent || root).add(mesh); return mesh; };
  const chamferBox = (w, h, d, c, m, y0, parent, name) => {
    const s = new THREE.Shape(), x = w / 2, z = d / 2;
    s.moveTo(-x + c, -z); s.lineTo(x - c, -z); s.lineTo(x, -z + c); s.lineTo(x, z - c); s.lineTo(x - c, z); s.lineTo(-x + c, z); s.lineTo(-x, z - c); s.lineTo(-x, -z + c); s.closePath();
    const g = geo(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false })); g.rotateX(-Math.PI / 2); if (m.vertexColors) tint(g);
    const mesh = new THREE.Mesh(g, m); mesh.position.y = y0; mesh.name = name || ''; (parent || root).add(mesh); return mesh;
  };
  const canvasTex = (w, h, draw, repeat, nearest = true) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; if (nearest) t.magFilter = THREE.NearestFilter; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; disposables.push(t); return t; };
  // little oval grains with a highlight: used for the window, the rice under the lid and the mound skin
  const drawGrains = (g, w, h, count, size, bg) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < count; i++) {
      const x = rand() * w, y = rand() * h, r = rand() * Math.PI, s = size * (0.8 + rand() * 0.4);
      g.save(); g.translate(x, y); g.rotate(r);
      g.fillStyle = 'rgba(80,70,50,.25)'; g.beginPath(); g.ellipse(0.6, 0.8, s, s * 0.45, 0, 0, 7); g.fill();
      g.fillStyle = RICE[Math.floor(rand() * RICE.length)]; g.beginPath(); g.ellipse(0, 0, s, s * 0.45, 0, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.ellipse(-s * 0.25, -s * 0.12, s * 0.35, s * 0.12, 0, 0, 7); g.fill();
      g.restore();
    }
  };

  const root = new THREE.Group(); root.name = 'riceDispenser';
  const body = new THREE.Group(); body.name = 'body'; root.add(body);
  const parts = { body };

  // ── feet, bands, shells ──────────────────────────────
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const f = chamferBox(0.062, Y.foot, 0.062, 0.012, M.cream, 0, body); f.position.set(sx * (W / 2 - 0.05), 0, sz * (D / 2 - 0.05)); }
  chamferBox(W + 0.012, Y.bandB - Y.foot, D + 0.012, 0.02, M.grey, Y.foot, body, 'bandBottom');
  chamferBox(W, Y.lowerTop - Y.bandB, D, 0.018, M.cream, Y.bandB, body, 'lowerShell');
  chamferBox(W + 0.012, Y.bandM - Y.lowerTop, D + 0.012, 0.02, M.grey, Y.lowerTop, body, 'bandMiddle');
  chamferBox(W, Y.upperTop - Y.bandM, D, 0.018, M.cream, Y.bandM, body, 'upperShell');
  chamferBox(W + 0.016, Y.rimTop - Y.upperTop, D + 0.016, 0.022, M.grey, Y.upperTop, body, 'rimTop');
  // rivets on the front of each metal band
  const rivetG = geo(new THREE.CylinderGeometry(0.0045, 0.0045, 0.004, 6)); rivetG.rotateX(Math.PI / 2);
  for (const [y, inset] of [[(Y.bandB + Y.foot) / 2, 0.03], [(Y.lowerTop + Y.bandM) / 2, 0.03], [(Y.upperTop + Y.rimTop) / 2, 0.034]]) for (const sx of [-1, 1]) {
    const r = new THREE.Mesh(rivetG, M.greyDark); r.position.set(sx * (W / 2 - inset), y, D / 2 + 0.008); body.add(r);
  }
  // drawer opening (dark recess) + rice spout just under the middle band
  box(0.31, 0.118, 0.004, M.recess, 0, Y.bandB + 0.0725, D / 2 + 0.001, body);
  const spout = new THREE.Group(); spout.name = 'spout'; spout.position.set(0, Y.lowerTop - 0.006, D / 2 - 0.004); body.add(spout);
  box(0.07, 0.01, 0.034, M.grey, 0, 0, 0, spout); box(0.05, 0.012, 0.03, M.greyDark, 0, -0.01, 0.002, spout); box(0.036, 0.003, 0.022, M.recess, 0, -0.0165, 0.004, spout);
  // a few flush chips of yellowed paint near edges
  for (const y of [Y.bandB + 0.012, Y.lowerTop - 0.014, Y.bandM + 0.014, Y.upperTop - 0.016]) for (const sx of [-1, 1]) {
    const chip = box(0.014 + rand() * 0.01, 0.008 + rand() * 0.008, 0.002, M.wear, sx * (W / 2 - 0.024 - rand() * 0.01), y, D / 2 + 0.0012, body); chip.rotation.z = (rand() - 0.5) * 0.8;
  }

  // ── rice under the lid (seen when it pops) ───────────
  box(W - 0.05, 0.002, D - 0.05, M.recess, 0, Y.rimTop + 0.001, 0, body);
  const topTex = canvasTex(128, 128, (g, w, h) => drawGrains(g, w, h, 260, 4.2, '#e6dfcb'), true, false); topTex.repeat.set(2.4, 2);
  const riceTop = new THREE.Mesh(geo(new THREE.PlaneGeometry(W - 0.07, D - 0.07)), mat(0xffffff, { map: topTex, flatShading: false }));
  riceTop.rotation.x = -Math.PI / 2; riceTop.position.y = Y.rimTop + 0.0025; body.add(riceTop);

  // ── flower band (front + sides) ──────────────────────
  const WINDOW_X = 0; // window and lever share the front centre line
  const bandTex = canvasTex(512, 64, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = '#4fa3d9'; g.fillRect(0, 6, w, 4); g.fillRect(0, h - 10, w, 4);
    const gap = ((WINDOW_X + W / 2) / W) * w;
    for (let i = 0, x = 26; x < w; i++, x += 64) {
      if (Math.abs(x - gap) < 40) continue;
      const r = i % 2 ? 9 : 13, cy = h / 2;
      g.fillStyle = '#4fa3d9'; for (let p = 0; p < 5; p++) { const a = (p / 5) * Math.PI * 2 - Math.PI / 2; g.beginPath(); g.arc(x + Math.cos(a) * r * 0.8, cy + Math.sin(a) * r * 0.8, r * 0.55, 0, 7); g.fill(); }
      g.fillStyle = '#d8c9a8'; g.beginPath(); g.arc(x, cy, r * 0.32, 0, 7); g.fill();
      g.fillStyle = '#6fb6e2'; g.beginPath(); g.ellipse(x + 30, cy + 6, 8, 3.5, -0.5, 0, 7); g.fill();
    }
  }, false, false);
  const bandMat = mat(0xffffff, { map: bandTex, transparent: true, flatShading: false, roughness: 0.8 });
  const bandY = 0.30, bandH = 0.06;
  const front = new THREE.Mesh(geo(new THREE.PlaneGeometry(W - 0.036, bandH)), bandMat); front.position.set(0, bandY, D / 2 + 0.0015); body.add(front);
  for (const sx of [-1, 1]) { const side = new THREE.Mesh(geo(new THREE.PlaneGeometry(D - 0.036, bandH)), bandMat); side.position.set(sx * (W / 2 + 0.0015), bandY, 0); side.rotation.y = sx * Math.PI / 2; body.add(side); }

  // ── rice window: dark empty glass + rice column whose level can drop ──
  const WIN_H = 0.15, WIN_W = 0.03, LEVEL_IDLE = 0.74;
  const winTex = canvasTex(32, 128, (g, w, h) => drawGrains(g, w, h, 150, 4, '#d9d1bb'), true, false);
  const windowGrp = new THREE.Group(); windowGrp.name = 'window'; windowGrp.position.set(WINDOW_X, 0.335, D / 2); body.add(windowGrp);
  const winBack = new THREE.Mesh(geo(new THREE.PlaneGeometry(WIN_W, WIN_H)), mat(0x4b4a44, { flatShading: false, roughness: 0.3 })); winBack.position.z = 0.0015; windowGrp.add(winBack);
  const winRice = new THREE.Mesh(geo(new THREE.PlaneGeometry(WIN_W, WIN_H)), mat(0xffffff, { map: winTex, flatShading: false })); winRice.position.z = 0.002; windowGrp.add(winRice);
  const glassShine = new THREE.Mesh(geo(new THREE.PlaneGeometry(0.008, WIN_H * 0.9)), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 })); disposables.push(glassShine.material);
  glassShine.position.set(-0.007, 0, 0.0028); windowGrp.add(glassShine);
  for (const [w, h, x, y] of [[0.044, 0.008, 0, 0.079], [0.044, 0.008, 0, -0.079], [0.007, 0.166, 0.0185, 0], [0.007, 0.166, -0.0185, 0]]) box(w, h, 0.008, M.grey, x, y, 0.004, windowGrp);
  const setLevel = L => { winRice.scale.y = L; winRice.position.y = -WIN_H / 2 + (WIN_H * L) / 2; winTex.repeat.set(1, L); winTex.offset.y = 0; };
  parts.window = windowGrp;

  // ── lever push-button with a darker blue frame ───────
  const lever = new THREE.Group(); lever.name = 'lever'; lever.position.set(0, 0.538, D / 2); body.add(lever);
  chamferBox(0.13, 0.006, 0.122, 0.012, M.blueDark, 0, lever).rotation.x = Math.PI / 2; lever.children.at(-1).position.set(0, -0.049, 0.0);
  const prof = new THREE.Shape();
  prof.moveTo(0, 0); prof.lineTo(0.042, -0.01); prof.lineTo(0.048, -0.028); prof.lineTo(0.048, -0.07); prof.lineTo(0.028, -0.092); prof.lineTo(0, -0.095); prof.closePath();
  const pg = geo(new THREE.ExtrudeGeometry(prof, { depth: 0.1, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 1 }));
  pg.rotateY(-Math.PI / 2); pg.translate(0.05, -0.002, 0.008);
  lever.add(new THREE.Mesh(pg, M.blue));
  parts.lever = lever;

  // ── measuring dial on the right side (cups selector) ─
  const dial = new THREE.Group(); dial.name = 'dial'; dial.position.set(W / 2 + 0.002, 0.43, 0.02); body.add(dial);
  const dialPlate = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.036, 0.038, 0.006, 12)), M.grey); dialPlate.rotation.z = Math.PI / 2; dial.add(dialPlate);
  const knob = new THREE.Group(); knob.position.x = 0.006; dial.add(knob);
  const knobCore = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.016, 0.018, 0.014, 8)), M.blue); knobCore.rotation.z = Math.PI / 2; knob.add(knobCore);
  box(0.008, 0.05, 0.012, M.blue, 0.006, 0, 0, knob);
  for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.45; box(0.002, 0.006, 0.003, M.greyDark, 0.004, Math.cos(a) * 0.03, Math.sin(a) * 0.03, dial); }
  knob.rotation.x = -0.45;
  parts.dial = dial;

  // ── lid with raised panel and handle ─────────────────
  const lid = new THREE.Group(); lid.name = 'lid'; lid.position.set(0, Y.rimTop, -D / 2 + 0.01); body.add(lid);
  const lidSlab = chamferBox(0.37, 0.024, 0.29, 0.02, M.lid, 0, lid, 'lidSlab'); lidSlab.position.z = D / 2 - 0.01;
  const lidPanel = chamferBox(0.33, 0.008, 0.25, 0.016, M.lid, 0.024, lid, 'lidPanel'); lidPanel.position.z = D / 2 - 0.01;
  const hz = D / 2 - 0.02;
  box(0.012, 0.03, 0.022, M.lid, -0.045, 0.045, hz, lid); box(0.012, 0.03, 0.022, M.lid, 0.045, 0.045, hz, lid); box(0.104, 0.014, 0.024, M.lid, 0, 0.062, hz, lid);
  box(0.07, 0.01, 0.016, M.lid, 0, 0.01, D / 2 - 0.01 + 0.15, lid);
  parts.lid = lid;

  // ── drawer ───────────────────────────────────────────
  const drawer = new THREE.Group(); drawer.name = 'drawer'; drawer.position.set(0, Y.bandB + 0.012, DRAWER_OUT); body.add(drawer);
  const dw = 0.29, dh = 0.105, dd = 0.27, t = 0.012, dz = D / 2 - dd / 2;
  const IX = dw - 2 * t - 0.004, IZ = dd - 2 * t - 0.004; // interior floor size
  box(dw, t, dd, M.cream, 0, t / 2, dz, drawer);
  box(dw + 0.012, dh + 0.012, t, M.cream, 0, dh / 2, dz + dd / 2, drawer);
  box(dw, dh, t, M.cream, 0, dh / 2, dz - dd / 2, drawer);
  box(t, dh, dd, M.cream, -dw / 2, dh / 2, dz, drawer); box(t, dh, dd, M.cream, dw / 2, dh / 2, dz, drawer);
  const fz = dz + dd / 2 + t / 2;
  const handlePath = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.065, 0, 0), new THREE.Vector3(-0.06, 0, 0.026), new THREE.Vector3(-0.035, 0, 0.034), new THREE.Vector3(0.035, 0, 0.034), new THREE.Vector3(0.06, 0, 0.026), new THREE.Vector3(0.065, 0, 0)]);
  const handle = new THREE.Mesh(geo(new THREE.TubeGeometry(handlePath, 10, 0.009, 6, false)), mat(C.cream, { flatShading: false, roughness: 0.75 }));
  handle.position.set(0, dh / 2, fz); handle.scale.y = 1.4; drawer.add(handle);
  for (const sx of [-1, 1]) { const ch = box(0.018, 0.012, 0.002, M.wear, sx * (dw / 2 - 0.012), dh - 0.004, fz + 0.001, drawer); ch.rotation.z = sx * 0.4; }

  // mound of rice inside the drawer: a heightfield that can swell
  const PEAK = { x: 0.0, z: 0.0 };
  let fill = 0;
  const heightAt = (x, z, f = fill) => { // drawer-interior coords (centre = 0,0)
    const s = 0.082 + 0.032 * f, peak = 0.072 + 0.062 * f, base = 0.01 + 0.012 * f;
    const r2 = (x - PEAK.x) ** 2 + (z - PEAK.z) ** 2;
    const edge = Math.min(1, (IX / 2 - Math.abs(x)) / 0.02, (IZ / 2 - Math.abs(z)) / 0.02); // pull down at walls
    return base + peak * Math.exp(-r2 / (s * s)) * (0.55 + 0.45 * Math.max(0, edge)) + 0.0025 * Math.sin(x * 140 + 1.3) * Math.cos(z * 120);
  };
  const moundTex = canvasTex(128, 128, (g, w, h) => drawGrains(g, w, h, 320, 4.4, '#e9e2cf'), true, false); moundTex.repeat.set(2.2, 2);
  const moundG = geo(new THREE.PlaneGeometry(IX, IZ, 10, 10)); moundG.rotateX(-Math.PI / 2);
  const mound = new THREE.Mesh(moundG, mat(0xffffff, { map: moundTex, flatShading: false, roughness: 0.7 })); mound.name = 'riceMound';
  mound.position.set(0, t, dz); drawer.add(mound);
  const moundBase = moundG.attributes.position.array.slice();
  const shapeMound = () => { const p = moundG.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, heightAt(moundBase[i * 3], moundBase[i * 3 + 2])); p.needsUpdate = true; moundG.computeVertexNormals(); };
  parts.drawer = drawer; parts.riceMound = mound;

  // ── grains: shared look (size + colour vary per grain) ──
  const grainG = geo(grainGeometry());
  const ricePalette = RICE.map(c => new THREE.Color(c));
  const pickColor = () => ricePalette[rand() < 0.08 ? 4 : Math.floor(rand() * 4)];
  const dummy = new THREE.Object3D();

  // loose grains resting on the mound surface (move with the mound as it swells)
  const NS = 60;
  const surf = new THREE.InstancedMesh(grainG, M.grain, NS); surf.name = 'surfaceGrains'; drawer.add(surf);
  const surfData = Array.from({ length: NS }, () => {
    const r = Math.sqrt(rand()) * 0.11, a = rand() * Math.PI * 2;
    return { x: Math.max(-IX / 2 + 0.01, Math.min(IX / 2 - 0.01, Math.cos(a) * r * 1.1)), z: Math.max(-IZ / 2 + 0.01, Math.min(IZ / 2 - 0.01, Math.sin(a) * r * 0.9)), yaw: rand() * Math.PI * 2, tilt: (rand() - 0.5) * 0.6, s: 0.8 + rand() * 0.45 };
  });
  surfData.forEach((d, i) => surf.setColorAt(i, pickColor()));
  const placeSurface = () => {
    for (let i = 0; i < NS; i++) { const d = surfData[i]; dummy.position.set(d.x, t + heightAt(d.x, d.z) + 0.0012, dz + d.z); dummy.rotation.set(d.tilt, d.yaw, d.tilt * 0.5); dummy.scale.setScalar(d.s); dummy.updateMatrix(); surf.setMatrixAt(i, dummy.matrix); }
    surf.instanceMatrix.needsUpdate = true;
  };

  // flying grains: physics pool
  const N = 140;
  const fly = new THREE.InstancedMesh(grainG, M.grain, N); fly.name = 'grains'; fly.frustumCulled = false; root.add(fly);
  for (let i = 0; i < N; i++) fly.setColorAt(i, pickColor());
  const gp = Array.from({ length: N }, () => ({ state: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), rot: new THREE.Euler(), spin: new THREE.Vector3(), s: 1, base: 1, lx: 0, lz: 0, roll: 0, die: 0 }));
  // state: 0 hidden · 1 flying · 2 rolling on mound · 3 resting on mound · 4 resting on floor
  const hideAll = () => { dummy.scale.setScalar(0); dummy.updateMatrix(); for (let i = 0; i < N; i++) { fly.setMatrixAt(i, dummy.matrix); gp[i].state = 0; } fly.instanceMatrix.needsUpdate = true; };
  hideAll();
  let spawned = 0;
  const spawn = () => {
    if (spawned >= N) return; const g = gp[spawned++];
    g.state = 1; g.base = 0.8 + rand() * 0.45; g.s = g.base; g.die = 2.0 + rand() * 0.5;
    g.p.set((rand() - 0.5) * 0.026, Y.lowerTop - 0.026 - rand() * 0.006, D / 2 + 0.002);
    g.v.set((rand() - 0.5) * 0.12, -0.05 - rand() * 0.15, 0.06 + rand() * 0.22);
    g.rot.set(rand() * 6, rand() * 6, rand() * 6); g.spin.set((rand() - 0.5) * 30, (rand() - 0.5) * 30, (rand() - 0.5) * 30);
  };
  const toLocal = (g) => { g.lx = g.p.x; g.lz = g.p.z - drawer.position.z - dz; };
  const inDrawer = (x, z) => Math.abs(x) < IX / 2 && Math.abs(z) < IZ / 2;
  const grad = new THREE.Vector2();
  const slopeAt = (x, z) => { const e = 0.004; grad.set((heightAt(x + e, z) - heightAt(x - e, z)) / (2 * e), (heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e)); return grad; };

  const stepGrains = (dt, gagTime) => {
    const dy = drawer.position.y + t, dzw = drawer.position.z + dz;
    for (let i = 0; i < N; i++) {
      const g = gp[i]; if (!g.state) continue;
      if (g.state === 1) { // flying
        g.v.y -= 9.8 * dt; g.p.addScaledVector(g.v, dt);
        g.rot.x += g.spin.x * dt; g.rot.y += g.spin.y * dt; g.rot.z += g.spin.z * dt;
        const lx = g.p.x, lz = g.p.z - dzw;
        if (inDrawer(lx, lz)) {
          const surfY = dy + heightAt(lx, lz) + 0.0015;
          if (g.p.y < surfY) {
            g.p.y = surfY; toLocal(g);
            const sl = slopeAt(g.lx, g.lz);
            if (fill > 0.55 && rand() < 0.38) { // heap is overflowing: grain tumbles off over the rim
              const len = Math.hypot(sl.x, sl.y) || 1; g.v.set(-sl.x / len * (0.4 + rand() * 0.35), 0.45 + rand() * 0.3, Math.abs(sl.y / len) * (0.3 + rand() * 0.3) + 0.45 + rand() * 0.3); g.spin.multiplyScalar(1.3);
            } else if (-g.v.y > 0.45) { g.v.y *= -0.28; g.v.x = g.v.x * 0.5 - sl.x * 0.15; g.v.z = g.v.z * 0.5 - sl.y * 0.15; g.spin.multiplyScalar(0.5); }
            else { g.state = 2; g.roll = 0.25 + rand() * 0.35; }
          }
        } else if (g.p.y < 0.0021) { // floor
          g.p.y = 0.0021;
          if (-g.v.y > 0.35) { g.v.y *= -0.3; g.v.x *= 0.55; g.v.z *= 0.55; g.spin.multiplyScalar(0.4); }
          else { g.state = 4; g.rot.set(0, g.rot.y, (rand() - 0.5) * 0.3); }
        }
      } else if (g.state === 2) { // roll down the slope a little, then settle
        const sl = slopeAt(g.lx, g.lz), k = Math.min(1, Math.hypot(sl.x, sl.y));
        g.lx -= sl.x * 0.06 * dt * 4; g.lz -= sl.y * 0.06 * dt * 4;
        g.lx = Math.max(-IX / 2 + 0.006, Math.min(IX / 2 - 0.006, g.lx)); g.lz = Math.max(-IZ / 2 + 0.006, Math.min(IZ / 2 - 0.006, g.lz));
        g.rot.y += dt * 6 * k; g.rot.x *= 0.85; g.rot.z *= 0.85;
        g.roll -= dt; if (g.roll <= 0 || k < 0.15) g.state = 3;
      }
      if (g.state === 2 || g.state === 3) { g.p.set(g.lx, dy + heightAt(g.lx, g.lz) + 0.0015, dzw + g.lz); }
      if (gagTime > g.die) g.s = Math.max(0, g.s - dt * 3.5); // staggered fade: every grain leaves at its own moment
      if (gagTime > g.die && g.s <= 0) g.state = 0;
      dummy.position.copy(g.p); dummy.rotation.copy(g.rot); dummy.scale.setScalar(g.state ? g.s : 0); dummy.updateMatrix(); fly.setMatrixAt(i, dummy.matrix);
    }
    fly.instanceMatrix.needsUpdate = true;
  };

  // ── motion ───────────────────────────────────────────
  let time = 0, gagT = -1, resolveGag = null, spawnAcc = 0;
  // drawer: 0 = closed (flush), 1 = open. Animated with a little overshoot, and a bump on the body when it shuts.
  let drawerAmt = options.drawerOpen === false ? 0 : 1, drawerFrom = drawerAmt, drawerTo = drawerAmt, drawerT = 1, resolveDrawer = null;
  const DRAWER_TIME = 0.5;
  const drawerZ = a => DRAWER_OUT * a;
  const stepDrawer = dt => {
    if (drawerT >= 1) return 0;
    drawerT = Math.min(1, drawerT + dt / DRAWER_TIME);
    drawerAmt = drawerFrom + (drawerTo - drawerFrom) * ease.back(drawerT);
    if (drawerT >= 1) { drawerAmt = drawerTo; const r = resolveDrawer; resolveDrawer = null; r && r(); }
    return drawerTo === 0 && drawerT > 0.55 ? Math.sin(seg(drawerT, 0.55, 1) * Math.PI) * 0.004 : 0; // shut bump
  };
  function setDrawer(open) {
    const target = open ? 1 : 0;
    if (resolveDrawer) { resolveDrawer(); resolveDrawer = null; }
    if (target === drawerTo && drawerT >= 1) return Promise.resolve();
    drawerFrom = drawerAmt; drawerTo = target; drawerT = 0;
    return new Promise(res => { resolveDrawer = res; });
  }
  const GAG_LEN = 2.7;
  let bump = 0;
  function applyIdle() {
    lever.rotation.x = Math.sin(time * 2.1) * 0.012;
    const tick = time % 3.4; lid.rotation.x = tick < 0.18 ? -Math.sin((tick / 0.18) * Math.PI) * 0.05 : 0;
    body.position.set(0, bump, 0); body.scale.set(1, 1, 1); body.rotation.set(0, 0, 0);
    drawer.position.z = drawerZ(drawerAmt); knob.rotation.x = -0.45;
    setLevel(LEVEL_IDLE + Math.sin(time * 0.6) * 0.004);
    if (fill !== 0) { fill = 0; shapeMound(); placeSurface(); }
  }
  function applyGag(t) {
    const press = t < 0.22 ? ease.out(seg(t, 0, 0.22)) : 1 - ease.back(seg(t, 1.7, 2.3));
    lever.rotation.x = 0.35 * press;
    knob.rotation.x = -0.45 + Math.PI * 2 * ease.inOut(seg(t, 0.05, 0.9)); // dial spins a full turn
    const squash = t < 0.3 ? Math.sin(seg(t, 0, 0.3) * Math.PI) * 0.035 : 0;
    const pour = t > 0.25 && t < 1.5 ? 1 : 0;
    const shake = pour * 0.004 * Math.sin(t * 95) + (t > 1.5 && t < 1.9 ? 0.003 * Math.sin(t * 60) * (1 - seg(t, 1.5, 1.9)) : 0);
    body.position.set(shake, Math.abs(shake) * 0.5, 0); body.scale.set(1 + squash * 0.5, 1 - squash, 1 + squash * 0.5); body.rotation.z = shake * 2;
    setLevel(LEVEL_IDLE - 0.3 * ease.inOut(seg(t, 0.25, 1.5)) * (1 - ease.inOut(seg(t, 2.0, 2.65))));
    const openForGag = drawerAmt + (1 - drawerAmt) * ease.back(seg(t, 0.0, 0.3)) * (1 - ease.inOut(seg(t, 1.95, 2.55)));
    drawer.position.z = drawerZ(openForGag) + 0.06 * ease.back(seg(t, 0.3, 0.7)) * (1 - ease.inOut(seg(t, 1.95, 2.55)));
    fill = ease.out(seg(t, 0.35, 1.45)) * (1 - ease.inOut(seg(t, 1.95, 2.6)));
    shapeMound(); placeSurface();
    const pop = seg(t, 1.35, 1.95);
    lid.rotation.x = -Math.sin(pop * Math.PI) * 0.75 * (1 - pop * 0.3) - (pop > 0.85 ? Math.sin(seg(pop, 0.85, 1) * Math.PI) * 0.06 : 0);
  }

  function update(dt) {
    dt = Math.min(dt, 1 / 20); time += dt;
    if (gagT < 0) bump = stepDrawer(dt);
    if (gagT >= 0) {
      gagT += dt;
      if (gagT > 0.25 && gagT < 1.5) { spawnAcc += dt * 115; while (spawnAcc >= 1) { spawnAcc -= 1; spawn(); } }
      applyGag(gagT);
      const sub = 2; for (let k = 0; k < sub; k++) stepGrains(dt / sub, gagT);
      if (gagT >= GAG_LEN) { gagT = -1; hideAll(); applyIdle(); const r = resolveGag; resolveGag = null; r && r(); }
    } else applyIdle();
  }
  function playGag() {
    if (resolveGag) { resolveGag(); resolveGag = null; }
    if (drawerT < 1) { drawerAmt = drawerTo; drawerT = 1; const r = resolveDrawer; resolveDrawer = null; r && r(); }
    hideAll(); spawned = 0; spawnAcc = 0; gagT = 0;
    return new Promise(res => { resolveGag = res; });
  }
  function dispose() { disposables.forEach(d => d.dispose()); root.removeFromParent(); }

  shapeMound(); placeSurface(); applyIdle();
  let triangleCount = 0;
  root.traverse(o => { if (o.isMesh) { const g = o.geometry, tri = (g.index ? g.index.count : g.attributes.position.count) / 3; triangleCount += o.isInstancedMesh ? tri * o.count : tri; } });
  return { root, parts, update, playGag, setDrawer, toggleDrawer: () => setDrawer(drawerTo === 0), isDrawerOpen: () => drawerTo === 1, dispose, triangleCount: Math.round(triangleCount) };
}
