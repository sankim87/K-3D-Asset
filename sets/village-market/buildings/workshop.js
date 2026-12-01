import * as THREE from 'three';
import { buildNormalFromRelief } from './surfaces.js';

export const TAU = Math.PI * 2;
export const clamp = x => Math.max(0, Math.min(1, x));
export const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
export const easeOutBack = x => {
  const t = clamp(x) - 1;
  const c = 1.70158;
  return 1 + (c + 1) * t * t * t + c * t * t;
};
// Gag envelope (0 -> 1 -> 0). Instead of a symmetric sine "rewind", the motion snaps
// out with a small overshoot, holds, then settles back with a light damped wobble.
// It never goes below 0, so parts that rest on the ground never dip under it.
export const pulse = (t, start, end) => {
  const x = clamp((t - start) / (end - start));
  if (x <= 0 || x >= 1) return 0;
  if (x < 0.34) {
    const q = x / 0.34, c = 1.4;
    return 1 + (c + 1) * (q - 1) ** 3 + c * (q - 1) ** 2;
  }
  if (x < 0.56) return 1;
  const q = (x - 0.56) / 0.44;
  const settle = 1 - q * q * (3 - 2 * q);
  return Math.max(0, settle + 0.08 * Math.sin(TAU * q) * (1 - q));
};
export const wave = (t, hz) => Math.sin(TAU * hz * t);
export const v = a => new THREE.Vector3(...a);

// Serif first so signs look hand-painted; the list covers macOS, Windows, Android/Linux and the web.
export const SIGN_FONT = '"Nanum Myeongjo","Noto Serif KR","Noto Serif CJK KR","AppleMyungjo","Batang",serif';

export const PALETTE = {
  beige: '#D8C9A8',
  olive: '#8A8F5A',
  wood: '#8B5E3C',
  galv: '#9AA0A3',
  stone: '#9C907B',
  rust: '#9A6342',
  soil: '#B6A083',
  cream: '#EFE7D2',
  darkWood: '#5A3E2A'
};

export const paint = (color, props = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.84, flatShading: true, ...props });

export function group(parent, name, x = 0, y = 0, z = 0) {
  const g = new THREE.Group();
  g.name = name;
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

export function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const mat = typeof material === 'object' ? material : paint(material);
  const m = new THREE.Mesh(geometry, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  m.name = parent.name + '-surface-' + (parent.children.length + 1);
  parent.add(m);
  return m;
}

export const box = (p, w, h, d, m, x = 0, y = 0, z = 0) =>
  mesh(p, new THREE.BoxGeometry(w, h, d), m, x, y, z);

export const cyl = (p, rt, rb, h, m, x = 0, y = 0, z = 0, n = 10) =>
  mesh(p, new THREE.CylinderGeometry(rt, rb, h, n), m, x, y, z);

export const cone = (p, r, h, m, x = 0, y = 0, z = 0, n = 8) =>
  mesh(p, new THREE.ConeGeometry(r, h, n), m, x, y, z);

export function bulb(p, w, h, d, m, x = 0, y = 0, z = 0, n = 10, rings = 5) {
  const o = mesh(p, new THREE.SphereGeometry(1, n, rings), m, x, y, z);
  o.scale.set(w / 2, h / 2, d / 2);
  return o;
}

export function rod(p, a, b, r, m, n = 6, r2 = r) {
  const A = v(a), B = v(b), delta = B.clone().sub(A), mid = A.clone().lerp(B, 0.5);
  const o = cyl(p, r2, r, delta.length(), m, mid.x, mid.y, mid.z, n);
  if (delta.lengthSq() > 1e-8) {
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize());
  }
  return o;
}

export function wire(p, points, r, m, steps = 14, sides = 5) {
  return mesh(
    p,
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(v)), steps, r, sides, false),
    m
  );
}

export const lathe = (p, profile, m, n = 14, x = 0, y = 0, z = 0) =>
  mesh(p, new THREE.LatheGeometry(profile.map(a => new THREE.Vector2(...a)), n), m, x, y, z);

export const ring = (p, r, t, m, x = 0, y = 0, z = 0, n = 16, sides = 5) =>
  mesh(p, new THREE.TorusGeometry(r, t, sides, n), m, x, y, z);

export function gablePrism(parent, width, height, depth, m, x = 0, y = 0, z = 0) {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(width / 2, 0);
  shape.lineTo(0, height);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, steps: 1 });
  geo.translate(0, 0, -depth / 2);
  return mesh(parent, geo, m, x, y, z);
}

export function corrugatedRoof(parent, w, d, thickness, ribs, m, x = 0, y = 0, z = 0) {
  const cols = Math.max(4, ribs * 2);
  const amp = Math.max(0.016, thickness * 0.65);
  const halfT = thickness * 0.5;
  const pos = [];
  const uv = [];
  const idx = [];
  const waveY = i => (i % 2 === 0 ? amp : -amp);

  for (let side = 0; side < 2; side++) {
    const offY = side === 0 ? halfT : -halfT;
    for (let iz = 0; iz <= 1; iz++) {
      const pz = (iz === 0 ? -0.5 : 0.5) * d;
      for (let ix = 0; ix <= cols; ix++) {
        const u = ix / cols;
        const px = (-0.5 + u) * w;
        pos.push(px, waveY(ix) + offY, pz);
        uv.push(u, iz);
      }
    }
  }

  const stride = cols + 1;
  const topBase = 0;
  const botBase = stride * 2;
  for (let ix = 0; ix < cols; ix++) {
    const t00 = topBase + ix;
    const t01 = topBase + ix + 1;
    const t10 = topBase + stride + ix;
    const t11 = topBase + stride + ix + 1;
    idx.push(t00, t10, t11, t00, t11, t01);

    const b00 = botBase + ix;
    const b01 = botBase + ix + 1;
    const b10 = botBase + stride + ix;
    const b11 = botBase + stride + ix + 1;
    idx.push(b00, b11, b10, b00, b01, b11);

    idx.push(t00, t01, b01, t00, b01, b00);
    idx.push(t10, b11, t11, t10, b10, b11);
  }
  idx.push(topBase, botBase, botBase + stride, topBase, botBase + stride, topBase + stride);
  idx.push(
    topBase + cols,
    topBase + stride + cols,
    botBase + stride + cols,
    topBase + cols,
    botBase + stride + cols,
    botBase + cols
  );

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return mesh(parent, geo, m, x, y, z);
}

export function saggingRoof(parent, w, d, sag = 0.08, segsX = 10, segsZ = 8, m, x = 0, y = 0, z = 0) {
  const pos = [];
  const uv = [];
  const idx = [];
  for (let iz = 0; iz <= segsZ; iz++) {
    const vCoord = iz / segsZ;
    const pz = (vCoord - 0.5) * d;
    for (let ix = 0; ix <= segsX; ix++) {
      const uCoord = ix / segsX;
      const px = (uCoord - 0.5) * w;
      const edgeArch = Math.sin(uCoord * Math.PI) * Math.sin(vCoord * Math.PI);
      const ripple = 0.01 * Math.sin(uCoord * Math.PI * 5) * Math.sin(vCoord * Math.PI);
      const py = -sag * edgeArch + ripple;
      pos.push(px, py, pz);
      uv.push(uCoord, vCoord);
    }
  }
  const stride = segsX + 1;
  for (let iz = 0; iz < segsZ; iz++) {
    for (let ix = 0; ix < segsX; ix++) {
      const a = iz * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const dIdx = c + 1;
      idx.push(a, c, dIdx, a, dIdx, b);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return mesh(parent, geo, m, x, y, z);
}

export function contactShadow() {
  // Handled at scene level by studio.js makeContactShadow(root) so asset roots stay pure geometry.
  return null;
}

export function texture(draw, size = 256, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  draw(canvas.getContext('2d'), size);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = opts.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  if (opts.repeat) {
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(opts.repeat[0], opts.repeat[1]);
  }
  map.anisotropy = opts.anisotropy ?? 4;
  map.needsUpdate = true;
  return map;
}

const gVal = (v01) => {
  const c = Math.max(0, Math.min(255, Math.round(v01 * 255)));
  return `rgb(${c},${c},${c})`;
};

function pbrMaps(size, drawAlbedo, drawRough, drawBump, opts = {}) {
  const texOpts = opts.repeat ? { repeat: opts.repeat } : {};
  const map = texture(drawAlbedo, size, texOpts);
  const roughnessMap = texture(drawRough, size, { ...texOpts, linear: true });
  const bumpMap = texture(drawBump, size, { ...texOpts, linear: true });
  const normalCanvas = buildNormalFromRelief(bumpMap.image, opts.normalStrength ?? 1.5);
  const normalMap = new THREE.CanvasTexture(normalCanvas);
  normalMap.colorSpace = THREE.NoColorSpace;
  if (opts.repeat) {
    normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;
    normalMap.repeat.set(opts.repeat[0], opts.repeat[1]);
  }
  normalMap.anisotropy = 8;
  normalMap.needsUpdate = true;
  const ns = opts.normalScale ?? 0.65;
  return new THREE.MeshStandardMaterial({
    color: opts.tint ?? '#ffffff',
    map,
    roughnessMap,
    bumpMap,
    bumpScale: opts.bumpScale ?? 0.018,
    normalMap,
    normalScale: new THREE.Vector2(ns, ns),
    roughness: 1.0,
    metalness: opts.metalness ?? 0.0,
    flatShading: opts.flatShading ?? true,
    ...(opts.props || {})
  });
}

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 2-3 hairline cracks per texture; each has 2-4 bends of 8-30 px in its own direction.
function drawCracks(c, s, seed) {
  const rand = seeded(seed);
  const count = 2 + Math.floor(rand() * 2);
  for (let k = 0; k < count; k++) {
    let x = s * (0.15 + 0.7 * rand());
    let y = s * (0.1 + 0.6 * rand());
    let heading = Math.PI * (0.25 + 0.5 * rand());
    c.beginPath();
    c.moveTo(x, y);
    const bends = 2 + Math.floor(rand() * 3);
    for (let b = 0; b < bends; b++) {
      heading += (rand() - 0.5) * 1.4;
      const len = 8 + rand() * 22;
      x += Math.cos(heading) * len;
      y += Math.sin(heading) * len;
      c.lineTo(x, y);
    }
    c.stroke();
  }
}

let crackCounter = 0;

export function plasterPbr(base = '#DED0B2', stain = '#B5A37D', opts = {}) {
  const crackSeed = 9173 + 7919 * (crackCounter++);
  return pbrMaps(
    256,
    (c, s) => {
      c.fillStyle = base;
      c.fillRect(0, 0, s, s);
      // Troweled lime-mud mottling
      for (let i = 0; i < 48; i++) {
        c.fillStyle = i % 3 === 0 ? '#EFE5CC' : stain;
        c.globalAlpha = 0.08 + (i % 5) * 0.03;
        c.beginPath();
        c.arc((i * 53) % s, (i * 89) % s, 12 + (i % 7) * 8, 0, TAU);
        c.fill();
      }
      // Top eave rain streaks
      c.globalAlpha = 0.14;
      c.fillStyle = stain;
      for (let i = 0; i < 14; i++) {
        const rx = (i * 23 + 7) % s;
        c.fillRect(rx, 0, 2 + (i % 3), 24 + (i % 5) * 14);
      }
      // Hairline cracks: each one has its own seeded path so no shape repeats
      c.globalAlpha = 0.24;
      c.strokeStyle = '#8F7E5F';
      c.lineWidth = 1.2;
      drawCracks(c, s, crackSeed);
      // Bottom moisture & mud-splash gradient
      c.globalAlpha = 1;
      const g = c.createLinearGradient(0, s * 0.72, 0, s);
      g.addColorStop(0, 'rgba(95, 82, 62, 0)');
      g.addColorStop(1, 'rgba(95, 82, 62, 0.34)');
      c.fillStyle = g;
      c.fillRect(0, s * 0.72, s, s * 0.28);
    },
    (c, s) => {
      c.fillStyle = gVal(0.90);
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 42; i++) {
        c.fillStyle = gVal(0.84 + (i % 4) * 0.03);
        c.beginPath();
        c.arc((i * 47) % s, (i * 71) % s, 14 + (i % 5) * 6, 0, TAU);
        c.fill();
      }
      c.fillStyle = gVal(0.96);
      c.fillRect(0, s * 0.84, s, s * 0.16);
    },
    (c, s) => {
      c.fillStyle = gVal(0.5);
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 180; i++) {
        c.fillStyle = gVal(i % 2 === 0 ? 0.62 : 0.38);
        c.fillRect((i * 37) % s, (i * 59) % s, 3 + (i % 4), 2 + (i % 3));
      }
      c.strokeStyle = gVal(0.18);
      c.lineWidth = 2;
      drawCracks(c, s, crackSeed);
    },
    { bumpScale: 0.018, ...opts }
  );
}

export function woodPbr(base = '#8B5E3C', grain = '#5C3A21', opts = {}) {
  const planks = opts.planks ?? 6;
  return pbrMaps(
    256,
    (c, s) => {
      const ph = s / planks;
      for (let p = 0; p < planks; p++) {
        c.fillStyle = base;
        c.fillRect(0, p * ph, s, ph);
        c.fillStyle = p % 2 === 0 ? 'rgba(255,240,210,0.06)' : 'rgba(40,22,10,0.08)';
        c.fillRect(0, p * ph, s, ph);
      }
      c.strokeStyle = grain;
      for (let i = 0; i < 34; i++) {
        c.globalAlpha = 0.18 + (i % 4) * 0.06;
        c.lineWidth = 1.5 + (i % 3);
        const y = (i / 34) * s;
        c.beginPath();
        c.moveTo(0, y);
        c.bezierCurveTo(s * 0.33, y + Math.sin(i) * 7, s * 0.66, y - Math.cos(i) * 7, s, y);
        c.stroke();
      }
      c.globalAlpha = 1;
      for (let p = 0; p < planks; p++) {
        c.fillStyle = 'rgba(38,22,12,0.45)';
        c.fillRect(0, p * ph, s, 2.5);
        c.fillStyle = 'rgba(235,210,175,0.14)';
        c.fillRect(0, p * ph + 2.5, s, 2);
      }
    },
    (c, s) => {
      c.fillStyle = gVal(0.78);
      c.fillRect(0, 0, s, s);
      const ph = s / planks;
      for (let i = 0; i < 28; i++) {
        c.strokeStyle = gVal(0.68 + (i % 3) * 0.07);
        c.lineWidth = 2;
        const y = (i / 28) * s;
        c.beginPath();
        c.moveTo(0, y);
        c.lineTo(s, y);
        c.stroke();
      }
      for (let p = 0; p < planks; p++) {
        c.fillStyle = gVal(0.94);
        c.fillRect(0, p * ph, s, 3);
      }
    },
    (c, s) => {
      c.fillStyle = gVal(0.54);
      c.fillRect(0, 0, s, s);
      const ph = s / planks;
      for (let i = 0; i < 34; i++) {
        c.strokeStyle = gVal(i % 2 ? 0.64 : 0.44);
        c.lineWidth = 1.5;
        const y = (i / 34) * s;
        c.beginPath();
        c.moveTo(0, y);
        c.bezierCurveTo(s * 0.35, y + Math.sin(i) * 6, s * 0.7, y - Math.cos(i) * 6, s, y);
        c.stroke();
      }
      for (let p = 0; p < planks; p++) {
        c.fillStyle = gVal(0.18);
        c.fillRect(0, p * ph, s, 3);
      }
    },
    { bumpScale: 0.02, ...opts }
  );
}

export function slateRoofPbr(base = '#2E6896', rust = '#8C5435', opts = {}) {
  return pbrMaps(
    256,
    (c, s) => {
      const g = c.createLinearGradient(0, 0, 0, s);
      g.addColorStop(0, base);
      g.addColorStop(0.5, base);
      g.addColorStop(1, new THREE.Color(base).multiplyScalar(0.8).getStyle());
      c.fillStyle = g;
      c.fillRect(0, 0, s, s);
      // Sun-bleached blotches
      for (let i = 0; i < 22; i++) {
        c.fillStyle = 'rgba(220, 232, 240, 0.08)';
        c.beginPath();
        c.arc((i * 61) % s, (i * 43) % (s * 0.7), 10 + (i % 5) * 6, 0, TAU);
        c.fill();
      }
      // Rust streaks along valleys & lower eaves
      for (let i = 0; i < 10; i++) {
        const rx = (i * 29 + 11) % s;
        c.fillStyle = rust;
        c.globalAlpha = 0.28 + (i % 3) * 0.12;
        c.fillRect(rx, s * 0.55 + (i % 4) * 14, 5 + (i % 4) * 3, 28 + (i % 3) * 16);
      }
      // Lichen patches (이끼) on the lower slope
      c.globalAlpha = 0.22;
      c.fillStyle = '#7C8556';
      for (const [mx, my, mr] of [[0.18, 0.74, 14], [0.62, 0.81, 18], [0.86, 0.69, 11]]) {
        c.beginPath();
        c.ellipse(s * mx, s * my, mr * 1.6, mr, 0, 0, TAU);
        c.fill();
      }
      // Moss & grime edge at bottom eaves
      c.globalAlpha = 0.25;
      c.fillStyle = '#5D6641';
      c.fillRect(0, s * 0.88, s, s * 0.12);
    },
    (c, s) => {
      // Matte painted slate: high roughness so the studio light does not paint white bands
      c.fillStyle = gVal(0.9);
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 10; i++) {
        c.fillStyle = gVal(0.95);
        c.fillRect((i * 29 + 11) % s, s * 0.55 + (i % 4) * 14, 7, 36);
      }
      c.fillStyle = gVal(0.55);
      for (let i = 0; i < 14; i++) c.fillRect((i * 41) % s, (i * 23) % s, 10, 4);
    },
    (c, s) => {
      c.fillStyle = gVal(0.5);
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 120; i++) {
        c.fillStyle = gVal(i % 2 ? 0.62 : 0.36);
        c.fillRect((i * 31) % s, (i * 47) % s, 3, 6);
      }
    },
    { bumpScale: 0.016, metalness: 0.02, ...opts }
  );
}

export function brickPbr(brick = '#965840', mortar = '#BFB39B', opts = {}) {
  return pbrMaps(
    256,
    (c, s) => {
      c.fillStyle = mortar;
      c.fillRect(0, 0, s, s);
      const rows = 8;
      const cols = 4;
      const rh = s / rows;
      const cw = s / cols;
      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (cw * 0.5);
        for (let k = -1; k <= cols; k++) {
          c.fillStyle = (r + k) % 3 === 0 ? '#7E4531' : (r * 3 + k) % 4 === 0 ? '#A56348' : brick;
          c.fillRect(k * cw + off + 3, r * rh + 3, cw - 6, rh - 6);
        }
      }
      const g = c.createLinearGradient(0, 0, 0, s * 0.32);
      g.addColorStop(0, 'rgba(35,30,26,0.34)');
      g.addColorStop(1, 'rgba(35,30,26,0)');
      c.fillStyle = g;
      c.fillRect(0, 0, s, s * 0.32);
    },
    (c, s) => {
      c.fillStyle = gVal(0.95);
      c.fillRect(0, 0, s, s);
      const rows = 8, cols = 4, rh = s / rows, cw = s / cols;
      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (cw * 0.5);
        for (let k = -1; k <= cols; k++) {
          c.fillStyle = gVal(0.80 + ((r + k) % 3) * 0.04);
          c.fillRect(k * cw + off + 3, r * rh + 3, cw - 6, rh - 6);
        }
      }
    },
    (c, s) => {
      c.fillStyle = gVal(0.22);
      c.fillRect(0, 0, s, s);
      const rows = 8, cols = 4, rh = s / rows, cw = s / cols;
      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (cw * 0.5);
        for (let k = -1; k <= cols; k++) {
          c.fillStyle = gVal(0.76);
          c.fillRect(k * cw + off + 3, r * rh + 3, cw - 6, rh - 6);
        }
      }
    },
    { bumpScale: 0.025, ...opts }
  );
}

export function tilePbr(base = '#DFD7C4', grout = '#9D9584', cols = 8, rows = 6, opts = {}) {
  return pbrMaps(
    256,
    (c, s) => {
      c.fillStyle = grout;
      c.fillRect(0, 0, s, s);
      const cw = s / cols, ch = s / rows;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          c.fillStyle = (x + y) % 3 === 0 ? '#D4CCB7' : (x * 2 + y) % 5 === 0 ? '#EAE3D2' : base;
          c.fillRect(x * cw + 2.5, y * ch + 2.5, cw - 5, ch - 5);
        }
      }
      const g = c.createLinearGradient(0, s * 0.72, 0, s);
      g.addColorStop(0, 'rgba(70,62,48,0)');
      g.addColorStop(1, 'rgba(70,62,48,0.22)');
      c.fillStyle = g;
      c.fillRect(0, s * 0.72, s, s * 0.28);
    },
    (c, s) => {
      c.fillStyle = gVal(0.92);
      c.fillRect(0, 0, s, s);
      const cw = s / cols, ch = s / rows;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          c.fillStyle = gVal(0.34 + ((x + y) % 3) * 0.04);
          c.fillRect(x * cw + 2.5, y * ch + 2.5, cw - 5, ch - 5);
        }
      }
    },
    (c, s) => {
      c.fillStyle = gVal(0.2);
      c.fillRect(0, 0, s, s);
      const cw = s / cols, ch = s / rows;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          c.fillStyle = gVal(0.75);
          c.fillRect(x * cw + 2.5, y * ch + 2.5, cw - 5, ch - 5);
        }
      }
    },
    { bumpScale: 0.018, ...opts }
  );
}

export function stoneWallPbr(mortar = '#B29F81', stone = '#877D6C', opts = {}) {
  return pbrMaps(
    256,
    (c, s) => {
      c.fillStyle = mortar;
      c.fillRect(0, 0, s, s);
      // Coursed fieldstones: rows of rounded stones packed side by side with mortar gaps,
      // so the wall reads as stacked stone instead of scattered spots.
      const rand = seeded(4021);
      const shades = ['#797062', stone, '#9B917E', '#8A8171'];
      let y = 6;
      while (y < s) {
        const rh = 26 + rand() * 14;
        let x = -rand() * 20;
        while (x < s) {
          const rw = 30 + rand() * 26;
          c.fillStyle = shades[Math.floor(rand() * 4)];
          c.beginPath();
          c.ellipse(x + rw / 2, y + rh / 2, rw / 2 - 2.5, rh / 2 - 2.5, (rand() - 0.5) * 0.3, 0, TAU);
          c.fill();
          c.fillStyle = 'rgba(255,248,230,0.10)';
          c.beginPath();
          c.ellipse(x + rw / 2 - 3, y + rh / 2 - 4, rw / 3, rh / 5, 0, 0, TAU);
          c.fill();
          x += rw;
        }
        y += rh;
      }
      c.fillStyle = 'rgba(84, 96, 52, 0.26)';
      c.fillRect(0, s * 0.82, s, s * 0.18);
    },
    (c, s) => {
      c.fillStyle = gVal(0.93);
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 36; i++) {
        c.fillStyle = gVal(0.84 + (i % 3) * 0.04);
        c.beginPath();
        c.arc((i * 67) % s, (i * 43) % s, 12, 0, TAU);
        c.fill();
      }
    },
    (c, s) => {
      c.fillStyle = gVal(0.35);
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 36; i++) {
        c.fillStyle = gVal(0.72);
        c.beginPath();
        c.ellipse((i * 67) % s, (i * 43) % s, 13 + (i % 5) * 3, 9 + (i % 4) * 3, 0, 0, TAU);
        c.fill();
      }
    },
    { bumpScale: 0.024, ...opts }
  );
}

export function tarpPbr(base = '#2B857D', opts = {}) {
  return pbrMaps(
    256,
    (c, s) => {
      c.fillStyle = base;
      c.fillRect(0, 0, s, s);
      c.strokeStyle = 'rgba(255,255,255,0.08)';
      c.lineWidth = 1;
      for (let i = 0; i < s; i += 8) {
        c.beginPath(); c.moveTo(i, 0); c.lineTo(i, s); c.stroke();
        c.beginPath(); c.moveTo(0, i); c.lineTo(s, i); c.stroke();
      }
      c.strokeStyle = 'rgba(18, 52, 48, 0.18)';
      c.lineWidth = 3;
      for (let k = 0; k < 5; k++) {
        c.beginPath();
        c.moveTo(0, 30 + k * 48);
        c.lineTo(s, 45 + k * 46);
        c.stroke();
      }
      const g = c.createLinearGradient(0, s * 0.78, 0, s);
      g.addColorStop(0, 'rgba(92, 82, 64, 0)');
      g.addColorStop(1, 'rgba(92, 82, 64, 0.28)');
      c.fillStyle = g;
      c.fillRect(0, s * 0.78, s, s * 0.22);
    },
    (c, s) => {
      c.fillStyle = gVal(0.68);
      c.fillRect(0, 0, s, s);
      c.fillStyle = gVal(0.88);
      c.fillRect(0, s * 0.84, s, s * 0.16);
    },
    (c, s) => {
      c.fillStyle = gVal(0.5);
      c.fillRect(0, 0, s, s);
      c.strokeStyle = gVal(0.62);
      c.lineWidth = 1;
      for (let i = 0; i < s; i += 8) {
        c.beginPath(); c.moveTo(i, 0); c.lineTo(i, s); c.stroke();
        c.beginPath(); c.moveTo(0, i); c.lineTo(s, i); c.stroke();
      }
    },
    { bumpScale: 0.012, props: { side: THREE.DoubleSide }, ...opts }
  );
}

export function galvMetalPbr(base = '#969C9F', opts = {}) {
  return pbrMaps(
    256,
    (c, s) => {
      c.fillStyle = base;
      c.fillRect(0, 0, s, s);
      // Galvanized zinc spangles
      for (let i = 0; i < 70; i++) {
        c.fillStyle = i % 2 === 0 ? 'rgba(235,240,244,0.09)' : 'rgba(65,70,74,0.08)';
        c.fillRect((i * 37) % s, (i * 53) % s, 10 + (i % 5) * 3, 10 + (i % 4) * 3);
      }
      // Rust drips
      for (let i = 0; i < 8; i++) {
        c.fillStyle = 'rgba(146, 86, 48, 0.32)';
        c.fillRect((i * 34 + 9) % s, (i * 41) % s, 4 + (i % 3), 26 + (i % 4) * 14);
      }
    },
    (c, s) => {
      c.fillStyle = gVal(0.48);
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 8; i++) {
        c.fillStyle = gVal(0.86);
        c.fillRect((i * 34 + 9) % s, (i * 41) % s, 6, 30);
      }
    },
    (c, s) => {
      c.fillStyle = gVal(0.5);
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 60; i++) {
        c.fillStyle = gVal(i % 2 ? 0.58 : 0.42);
        c.fillRect((i * 37) % s, (i * 53) % s, 8, 8);
      }
    },
    { bumpScale: 0.012, metalness: opts.metalness ?? 0.34, ...opts }
  );
}

// Legacy aliases kept for full compatibility
export function woodTex(base = '#8B5E3C', grain = '#684327') {
  return texture((c, s) => {
    c.fillStyle = base;
    c.fillRect(0, 0, s, s);
    c.strokeStyle = grain;
    for (let i = 0; i < 26; i++) {
      c.globalAlpha = 0.16 + (i % 4) * 0.06;
      c.lineWidth = 2 + (i % 3);
      const y = (i / 26) * s;
      c.beginPath();
      c.moveTo(0, y);
      c.bezierCurveTo(s * 0.33, y + Math.sin(i) * 8, s * 0.66, y - Math.cos(i) * 8, s, y + ((i % 3) - 1) * 4);
      c.stroke();
    }
  });
}

export function plasterTex(base = '#D8C9A8', stain = '#B9A782') {
  return texture((c, s) => {
    c.fillStyle = base;
    c.fillRect(0, 0, s, s);
    for (let i = 0; i < 42; i++) {
      c.fillStyle = i % 3 === 0 ? '#EFE5CC' : stain;
      c.globalAlpha = 0.09 + (i % 5) * 0.03;
      c.beginPath();
      c.arc((i * 53) % s, (i * 89) % s, 14 + (i % 7) * 9, 0, TAU);
      c.fill();
    }
  });
}

export function tileTex(base = '#DFD7C4', grout = '#9D9584', cols = 8, rows = 8) {
  return texture((c, s) => {
    c.fillStyle = grout;
    c.fillRect(0, 0, s, s);
    const cw = s / cols, ch = s / rows;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        c.fillStyle = (x + y) % 3 === 0 ? '#D3CAB5' : base;
        c.fillRect(x * cw + 2, y * ch + 2, cw - 4, ch - 4);
      }
    }
  });
}

export function brickTex(brick = '#965840', mortar = '#BFB39B') {
  return texture((c, s) => {
    c.fillStyle = mortar;
    c.fillRect(0, 0, s, s);
    const rows = 8, cols = 4, rh = s / rows, cw = s / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let k = -1; k <= cols; k++) {
        c.fillStyle = (r + k) % 3 === 0 ? '#844B36' : brick;
        c.fillRect(k * cw + off + 3, r * rh + 3, cw - 6, rh - 6);
      }
    }
  });
}

export function stripedTex(c1 = '#D45D2A', c2 = '#EFE7D2', count = 8) {
  return texture((c, s) => {
    const step = s / count;
    for (let i = 0; i < count; i++) {
      c.fillStyle = i % 2 === 0 ? c1 : c2;
      c.fillRect(i * step, 0, step + 1, s);
    }
    c.fillStyle = 'rgba(65, 45, 25, 0.16)';
    c.fillRect(0, s * 0.78, s, s * 0.22);
  });
}

export function barberTex() {
  return texture((c, s) => {
    c.fillStyle = '#EFE7D2';
    c.fillRect(0, 0, s, s);
    const stripes = [
      ['#CC3333', 0],
      ['#2E5E99', 0.34],
      ['#CC3333', 0.68],
      ['#2E5E99', 1.02]
    ];
    for (const [col, t] of stripes) {
      c.fillStyle = col;
      const x = t * s;
      c.beginPath();
      c.moveTo(x - s * 0.25, 0);
      c.lineTo(x - s * 0.08, 0);
      c.lineTo(x + s * 0.38, s);
      c.lineTo(x + s * 0.21, s);
      c.closePath();
      c.fill();
    }
  });
}

export function signTex(text, opts = {}) {
  const {
    bg = '#EFE7D2',
    fg = '#2B241D',
    border = '#5A3E2A',
    vertical = false,
    sub = ''
  } = opts;
  return texture((c, s) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, s, s);
    // Subtle wood/enamel plank seams & weathered fade
    c.fillStyle = 'rgba(130, 100, 65, 0.08)';
    c.fillRect(0, 0, s, s * 0.16);
    c.fillRect(0, s * 0.84, s, s * 0.16);
    c.fillStyle = 'rgba(60, 42, 26, 0.06)';
    for (let y = 44; y < s; y += 52) c.fillRect(0, y, s, 2);

    // Rust stains at 4 corners
    for (const [rx, ry] of [[18, 18], [s - 18, 18], [18, s - 18], [s - 18, s - 18]]) {
      const g = c.createRadialGradient(rx, ry, 2, rx, ry, 24);
      g.addColorStop(0, 'rgba(130, 68, 32, 0.35)');
      g.addColorStop(1, 'rgba(130, 68, 32, 0)');
      c.fillStyle = g;
      c.beginPath();
      c.arc(rx, ry, 24, 0, TAU);
      c.fill();
    }

    c.strokeStyle = border;
    c.lineWidth = 11;
    c.strokeRect(10, 10, s - 20, s - 20);
    c.lineWidth = 3;
    c.strokeRect(22, 22, s - 44, s - 44);

    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if (vertical) {
      const chars = [...text];
      const step = (s - 64) / Math.max(1, chars.length);
      const fontSize = Math.min(82, Math.floor(step * 0.85));
      c.font = `900 ${fontSize}px ${SIGN_FONT}`;
      chars.forEach((ch, idx) => {
        c.fillStyle = 'rgba(0,0,0,0.22)';
        c.fillText(ch, s * 0.5 + 2, 38 + step * (idx + 0.5), s - 60);
        c.fillStyle = fg;
        c.fillText(ch, s * 0.5, 36 + step * (idx + 0.5), s - 60);
      });
    } else {
      c.save();
      c.scale(1, sub ? 1.35 : 1.72);
      const len = [...text].length;
      const fontSize = len <= 3 ? 68 : len === 4 ? 54 : 44;
      c.font = `900 ${fontSize}px ${SIGN_FONT}`;
      // Hand-lettered look: every glyph gets its own small tilt (+/-1.5 deg) and size (+/-4%).
      const chars = [...text];
      const jitter = seeded([...text].reduce((h, ch) => h * 31 + ch.charCodeAt(0), 7));
      const widths = chars.map(ch => c.measureText(ch).width);
      const total = widths.reduce((a, b) => a + b, 0);
      const squeeze = Math.min(1, (s - 56) / total);
      const ty = sub ? s * 0.31 : s * 0.295;
      let cursor = s * 0.5 - (total * squeeze) / 2;
      chars.forEach((ch, idx) => {
        const cx = cursor + (widths[idx] * squeeze) / 2;
        cursor += widths[idx] * squeeze;
        const tilt = (jitter() - 0.5) * 0.052;
        const size = 1 + (jitter() - 0.5) * 0.08;
        c.save();
        c.translate(cx, ty);
        c.rotate(tilt);
        c.scale(squeeze * size, size);
        c.fillStyle = 'rgba(0,0,0,0.22)';
        c.fillText(ch, 2, 2);
        c.fillStyle = fg;
        c.fillText(ch, 0, 0);
        c.restore();
      });
      c.restore();
      if (sub) {
        c.fillStyle = fg;
        c.font = `700 22px ${SIGN_FONT}`;
        c.fillText(sub, s * 0.5, s * 0.78, s - 60);
      }
    }
  });
}

export function signBoard(parent, text, w, h, d, style = {}, x = 0, y = 0, z = 0) {
  const g = group(parent, 'sign-' + text, x, y, z);
  const frameColor = style.frame ?? PALETTE.darkWood;
  box(g, w, h, d, frameColor, 0, 0, 0);
  // 4-piece outer beveled molding frame
  const fw = 0.036;
  const fz = d * 0.5 + 0.008;
  box(g, w + 0.02, fw, 0.026, frameColor, 0, h / 2 - fw / 2, fz);
  box(g, w + 0.02, fw, 0.026, frameColor, 0, -h / 2 + fw / 2, fz);
  box(g, fw, h, 0.026, frameColor, -w / 2 + fw / 2, 0, fz);
  box(g, fw, h, 0.026, frameColor, w / 2 - fw / 2, 0, fz);

  const plateMat = paint('#ffffff', { map: signTex(text, style), roughness: 0.72 });
  box(g, w - 0.05, h - 0.05, 0.008, plateMat, 0, 0, d * 0.5 + 0.003);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      bulb(g, 0.026, 0.026, 0.022, PALETTE.rust, sx * (w * 0.44), sy * (h * 0.41), d * 0.5 + 0.01, 6, 3);
    }
  }
  return g;
}

export function windowUnit(parent, w, h, cols, rows, frameColor, addLight, x = 0, y = 0, z = 0) {
  const g = group(parent, 'win', x, y, z);
  const paneMat = paint('#4c6068', { roughness: 0.24, metalness: 0.12 });
  addLight?.(paneMat, '#ffbe62', 0.92, '#2b3338', 0.06);
  box(g, w - 0.05, h - 0.05, 0.02, paneMat, 0, 0, -0.014);

  const ft = 0.05;
  box(g, w, ft, 0.075, frameColor, 0, h / 2 - ft / 2, 0.012);
  box(g, w, ft, 0.075, frameColor, 0, -h / 2 + ft / 2, 0.012);
  box(g, ft, h, 0.075, frameColor, -w / 2 + ft / 2, 0, 0.012);
  box(g, ft, h, 0.075, frameColor, w / 2 - ft / 2, 0, 0.012);

  for (let c = 1; c < cols; c++) {
    const px = -w / 2 + (w * c) / cols;
    box(g, 0.024, h - ft, 0.04, frameColor, px, 0, 0.008);
  }
  for (let r = 1; r < rows; r++) {
    const py = -h / 2 + (h * r) / rows;
    box(g, w - ft, 0.024, 0.04, frameColor, 0, py, 0.008);
  }
  box(g, w + 0.10, 0.055, 0.13, frameColor, 0, -h / 2 - 0.018, 0.04);
  return g;
}

export function grassTuft(parent, x = 0, y = 0, z = 0, scale = 1) {
  const g = group(parent, 'tuft', x, y, z);
  const blades = [
    [-0.04, 0.13, 0.02, '#7E8552'],
    [0.03, 0.16, -0.02, '#8A8F5A'],
    [0.01, 0.11, 0.04, '#6F7748'],
    [-0.02, 0.10, -0.03, '#919560']
  ];
  blades.forEach(([dx, h, dz, col]) => {
    rod(g, [0, 0, 0], [dx * scale, h * scale, dz * scale], 0.016 * scale, col, 4, 0.002);
  });
  return g;
}

export function wear(object, amount = 0.08) {
  const g = object.geometry;
  const a = g.attributes.position;
  const colors = [];
  for (let i = 0; i < a.count; i++) {
    const k = 1 - amount * (0.5 + 0.5 * Math.sin(a.getX(i) * 163 + a.getY(i) * 91 + a.getZ(i) * 67));
    colors.push(k, k, k);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  if (Array.isArray(object.material)) {
    object.material = object.material.map(mat => {
      const m = mat.clone();
      m.vertexColors = true;
      return m;
    });
  } else {
    object.material = object.material.clone();
    object.material.vertexColors = true;
  }
  return object;
}

const groundSamplers = new WeakMap();

export function checkGround(api, steps = 60) {
  const sample = groundSamplers.get(api);
  if (!sample || !Number.isInteger(steps) || steps < 1) {
    throw new RangeError('Expected a live building API and positive integer steps');
  }
  return sample(steps);
}

export function setup(name, options = {}) {
  const root = new THREE.Group();
  root.name = name;
  const stage = group(root, 'motion');
  const parts = {};
  const nightLights = [];

  function part(n, p = stage, x = 0, y = 0, z = 0) {
    return (parts[n] = group(p, n, x, y, z));
  }

  function addLight(material, duskColor = '#ffbe66', duskIntensity = 0.85, dayColor = '#000000', dayIntensity = 0) {
    const dayC = new THREE.Color(dayColor);
    const duskC = new THREE.Color(duskColor);
    material.emissive.copy(dayC);
    material.emissiveIntensity = dayIntensity;
    nightLights.push({
      material,
      dayColor: dayC,
      dayIntensity,
      duskColor: duskC,
      duskIntensity
    });
    return material;
  }

  function finish(seconds, animate) {
    const poses = [];
    const geo = new Set();
    const mats = new Set();
    const textures = new Set();
    let triangles = 0;

    stage.traverse(o => {
      if (o.isGroup) poses.push([o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]);
      if (!o.isMesh) return;
      geo.add(o.geometry);
      triangles += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3;
      for (const m of [].concat(o.material)) {
        mats.add(m);
        for (const value of Object.values(m)) {
          if (value?.isTexture) textures.add(value);
        }
      }
    });

    let idle = 0;
    let elapsed = null;
    let resolve = null;
    let disposed = false;
    let groundShift = 0;

    // Gags may brighten lamps or tint materials. Snapshot every material while idle and
    // restore it before each gag frame (and on the first frame after), so nothing stays lit.
    const matState = [...mats].filter(m => m.color).map(m => [m, m.color.clone(), m.emissive?.clone(), m.emissiveIntensity]);
    let wasActive = false;
    function pose(t, u, active) {
      for (const [o, p, q, s] of poses) {
        o.position.copy(p);
        o.quaternion.copy(q);
        o.scale.copy(s);
      }
      if (active || wasActive) {
        for (const [m, c, e, i] of matState) {
          m.color.copy(c);
          if (e) { m.emissive.copy(e); m.emissiveIntensity = i; }
        }
      } else {
        for (const st of matState) {
          st[1].copy(st[0].color);
          if (st[2]) { st[2].copy(st[0].emissive); st[3] = st[0].emissiveIntensity; }
        }
      }
      wasActive = active;
      animate(t, u, active);
      stage.position.y += groundShift;
    }

    const api = {
      root,
      parts,
      triangles: Math.round(triangles),
      idleEnabled: options.idle !== false,
      update(dt) {
        if (disposed || !Number.isFinite(dt) || dt < 0) return;
        if (api.idleEnabled) idle += dt;
        if (elapsed !== null) {
          elapsed += dt;
          if (elapsed >= seconds) {
            elapsed = null;
            resolve?.();
            resolve = null;
          }
        }
        pose(api.idleEnabled ? idle : 0, elapsed === null ? 0 : elapsed / seconds, elapsed !== null);
      },
      playGag() {
        if (disposed) return Promise.resolve();
        resolve?.();
        elapsed = 0;
        const task = new Promise(done => { resolve = done; });
        api.update(0);
        return task;
      },
      stopGag() {
        if (disposed) return;
        elapsed = null;
        resolve?.();
        resolve = null;
        api.update(0);
      },
      dispose() {
        groundSamplers.delete(api);
        disposed = true;
        resolve?.();
        resolve = null;
        root.removeFromParent();
        for (const x of [...geo, ...mats, ...textures]) x.dispose();
      }
    };

    root.userData.sculptRuntime = {
      parts: Object.keys(parts),
      front: '+Z',
      metersPerUnit: 1,
      category: 'building'
    };
    root.userData.nightLights = nightLights;

    api.update(0);
    root.updateMatrixWorld(true);
    const vertex = new THREE.Vector3();
    let lowest = Infinity;
    root.traverseVisible(o => {
      if (!o.isMesh || o.material.depthWrite === false || (o.material.transparent && o.material.opacity < 0.4)) return;
      const positions = o.geometry.attributes.position;
      for (let i = 0; i < positions.count; i++) {
        lowest = Math.min(lowest, vertex.fromBufferAttribute(positions, i).applyMatrix4(o.matrixWorld).y);
      }
    });
    groundShift = Number.isFinite(lowest) && lowest < 0 ? -lowest : 0;

    groundSamplers.set(api, steps => {
      const bounds = new THREE.Box3();
      let minY = Infinity;
      try {
        for (let i = 0; i <= steps; i++) {
          pose(0, i / steps, true);
          root.updateWorldMatrix(true, true);
          bounds.makeEmpty();
          root.traverseVisible(o => {
            if (!o.isMesh || o.material.depthWrite === false || (o.material.transparent && o.material.opacity < 0.4)) return;
            const positions = o.geometry.attributes.position;
            for (let j = 0; j < positions.count; j++) {
              bounds.expandByPoint(vertex.fromBufferAttribute(positions, j).applyMatrix4(o.matrixWorld));
            }
          });
          if (!bounds.isEmpty()) minY = Math.min(minY, bounds.min.y);
        }
      } finally {
        api.update(0);
        root.updateWorldMatrix(true, true);
      }
      return minY;
    });

    console.info(name, api.triangles, 'triangles');
    api.update(0);
    return api;
  }

  return { root, stage, parts, part, nightLights, addLight, finish };
}
