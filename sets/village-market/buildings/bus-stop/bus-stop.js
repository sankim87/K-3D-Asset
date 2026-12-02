import * as THREE from 'three';
import {
  setup, group, paint, box, cyl, cone, bulb, rod, ring,
  corrugatedRoof, signBoard, grassTuft, wear,
  woodPbr, galvMetalPbr, plasterPbr, texture, PALETTE, TAU, ease, easeOutBack, pulse, wave
} from '../workshop.js';

const clamp01 = x => Math.max(0, Math.min(1, x));
const seg = (u, a, b) => clamp01((u - a) / (b - a));
const easeOutCubic = x => { const t = clamp01(x); return 1 - (1 - t) ** 3; };
const spring = (x, hz = 3, damp = 5) => Math.exp(-damp * x) * Math.cos(TAU * hz * x);
const hop = x => { const t = clamp01(x); return 4 * t * (1 - t); };

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createBusStop(options = {}) {
  const rand = mulberry32(options.seed ?? 61);
  const { stage, part, addLight, finish } = setup('bus-stop', options);

  // 1) Weathered concrete platform (2.6 x 0.08 x 1.5 m)
  const baseTex = texture((c, s) => {
    c.fillStyle = '#bcb39f';
    c.fillRect(0, 0, s, s);
    // Fine concrete speckle & subtle hairline weathering
    for (let i = 0; i < 140; i++) {
      c.fillStyle = i % 2 ? 'rgba(92,84,70,0.16)' : 'rgba(222,216,200,0.22)';
      c.fillRect((i * 73) % s, (i * 131) % s, 2 + (i % 3), 2 + (i % 2));
    }
    c.strokeStyle = 'rgba(84,76,64,0.24)';
    c.lineWidth = 1.5;
    for (const pts of [
      [[0.20, 0.24], [0.27, 0.35], [0.29, 0.44]],
      [[0.70, 0.18], [0.73, 0.31], [0.69, 0.42]]
    ]) {
      c.beginPath();
      pts.forEach(([px, py], i) => (i === 0 ? c.moveTo(px * s, py * s) : c.lineTo(px * s, py * s)));
      c.stroke();
    }
  }, 256);
  const baseMat = plasterPbr('#b9b09c', '#988c74');
  baseMat.map = baseTex;

  const postTex = texture((c, s) => {
    c.fillStyle = '#8b7b66';
    c.fillRect(0, 0, s, s);
    // Lower ~20 cm mud & moisture grime band
    const mud = c.createLinearGradient(0, s * 0.78, 0, s);
    mud.addColorStop(0, 'rgba(76,62,46,0)');
    mud.addColorStop(1, 'rgba(66,52,38,0.68)');
    c.fillStyle = mud;
    c.fillRect(0, s * 0.78, s, s * 0.22);
    for (let i = 0; i < 16; i++) {
      c.fillStyle = 'rgba(62,48,34,0.22)';
      c.fillRect((i / 16) * s, 0, 2, s);
    }
  }, 256);
  const postMat = woodPbr('#8b7b66', '#5e503f');
  postMat.map = postTex;

  const plankMat = woodPbr('#8c785f', '#604f3b', { planks: 4 });
  const benchMat = woodPbr('#9c8669', '#6e5a42', { planks: 3 });
  const benchWornMat = woodPbr('#b59f80', '#7e6a50', { planks: 2 });

  const tinRoofMat = galvMetalPbr('#8c9295');
  const poleMat = galvMetalPbr('#92989b');

  // 1. Concrete base pad
  const base = part('base', stage);
  wear(box(base, 2.60, 0.08, 1.50, baseMat, -0.18, 0.04, 0), 0.06);

  // 2. Timber shelter structure (2.4 x 2.3 x 1.3 m open +Z), anchored at shelter center x = -0.18
  const SX = -0.18;
  const posts = part('posts', stage, SX, 0, 0);
  const postCoords = [
    [-1.14, 0.08, 0.56, 2.26],
    [1.14, 0.08, 0.56, 2.26],
    [-1.14, 0.08, -0.56, 2.12],
    [1.14, 0.08, -0.56, 2.12]
  ];
  for (const [px, py, pz, ph] of postCoords) {
    wear(box(posts, 0.09, ph, 0.09, postMat, px, py + ph / 2, pz), 0.06);
  }
  // Waist/chest rear plank wall (up to 1.50 m so posters & timetable hang cleanly) & 2 side waist walls
  for (let row = 0; row < 5; row++) {
    const wy = 0.24 + row * 0.27;
    wear(box(posts, 2.24, 0.24, 0.036, plankMat, 0, wy, -0.56), 0.05);
  }
  for (const sideX of [-1.14, 1.14]) {
    for (let row = 0; row < 3; row++) {
      const wy = 0.24 + row * 0.27;
      wear(box(posts, 0.036, 0.24, 1.06, plankMat, sideX, wy, 0), 0.05);
    }
    // Diagonal wind brace
    rod(posts, [sideX, 1.65, -0.52], [sideX, 2.18, 0.05], 0.025, postMat, 6);
  }
  // Top roof rafters / headers
  box(posts, 2.36, 0.08, 0.08, postMat, 0, 2.24, 0.56);
  box(posts, 2.36, 0.08, 0.08, postMat, 0, 2.10, -0.56);

  // 3. Corrugated galvanized roof (tilted backward -0.10 rad, 0.25 m front eave, dented rear corner + rust)
  const ROOF_Y = 2.24;
  const ROOF_Z = 0.08;
  const roof = part('roof', stage, SX, ROOF_Y, ROOF_Z);
  roof.rotation.x = -0.10;
  const roofMesh = corrugatedRoof(roof, 2.60, 1.58, 0.045, 14, tinRoofMat, 0, 0, 0);
  // Deterministic slight dent on one roof corner
  const rp = roofMesh.geometry.attributes.position;
  for (let i = 0; i < rp.count; i++) {
    const px = rp.getX(i), py = rp.getY(i), pz = rp.getZ(i);
    if (px > 1.02 && pz < -0.52) {
      rp.setY(i, py - 0.045 * ((px - 1.02) / 0.28));
    }
  }
  roofMesh.geometry.computeVertexNormals();
  // Rust patch trim strips along eave edges
  box(roof, 2.60, 0.015, 0.04, '#8c5332', 0, -0.01, 0.78);
  box(roof, 0.04, 0.015, 1.56, '#8c5332', -1.28, -0.01, 0);

  // 4. Long weathered wooden bench (3 seat planks, middle plank brighter worn patina, 3 leg pairs)
  const bench = part('bench', posts, 0, 0.08, -0.26);
  for (const lx of [-0.82, 0, 0.82]) {
    for (const lz of [-0.15, 0.15]) {
      box(bench, 0.06, 0.36, 0.06, postMat, lx, 0.18, lz);
    }
    box(bench, 0.05, 0.045, 0.38, postMat, lx, 0.36, 0);
  }
  box(bench, 1.92, 0.032, 0.125, plankMat, 0, 0.395, -0.14);
  box(bench, 1.92, 0.032, 0.125, benchWornMat, 0, 0.395, 0);
  const frontPlank = box(bench, 1.92, 0.032, 0.125, plankMat, 0, 0.393, 0.14);
  frontPlank.rotation.z = -0.012; // subtle sag/warp on one plank

  // 5. Three torn paper posters on rear plank wall
  const posters = part('posters', posts, 0, 1.02, -0.535);
  for (const [px, py, pw, ph, rot, col] of [
    [-0.78, 0.04, 0.24, 0.32, 0.05, '#ddd3bc'],
    [-0.48, -0.04, 0.20, 0.26, -0.06, '#cfc4ab'],
    [0.64, 0.02, 0.26, 0.30, -0.04, '#e2dac6']
  ]) {
    const pTex = texture((c, s) => {
      c.fillStyle = col;
      c.fillRect(0, 0, s, s);
      c.fillStyle = 'rgba(72,62,52,0.52)';
      c.fillRect(s * 0.15, s * 0.20, s * 0.65, s * 0.08);
      c.fillStyle = 'rgba(84,74,62,0.36)';
      c.fillRect(s * 0.15, s * 0.38, s * 0.55, s * 0.05);
      c.fillRect(s * 0.15, s * 0.50, s * 0.45, s * 0.05);
      // Torn bottom-right corner hint
      c.fillStyle = '#7b6852';
      c.beginPath();
      c.moveTo(s * 0.70, s);
      c.lineTo(s, s * 0.62);
      c.lineTo(s, s);
      c.closePath();
      c.fill();
    }, 128);
    const pm = paint('#ffffff', { map: pTex, roughness: 0.9 });
    const poster = box(posters, pw, ph, 0.004, pm, px, py, 0);
    poster.rotation.z = rot;
  }

  // 6. Timetable board on rear wall ("버스 시간표" + 4 generic handwritten times)
  const timetable = part('timetable', posts, 0.06, 1.04, -0.532);
  box(timetable, 0.46, 0.54, 0.024, '#6e5238', 0, 0, 0);
  const ttTex = texture((c, s) => {
    c.fillStyle = '#ece4cf';
    c.fillRect(0, 0, s, s);
    c.strokeStyle = '#5a4634';
    c.lineWidth = 6;
    c.strokeRect(8, 8, s - 16, s - 16);
    c.fillStyle = '#334d35';
    c.fillRect(14, 14, s - 28, s * 0.20);
    c.fillStyle = '#f2ede0';
    c.font = 'bold 34px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('버스 시간표', s / 2, 14 + s * 0.10);
    c.fillStyle = '#383028';
    c.font = 'bold 30px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    const times = ['06 : 40', '09 : 10', '13 : 30', '17 : 50'];
    times.forEach((txt, idx) => {
      const y = s * 0.36 + idx * s * 0.15;
      c.fillText(txt, s * 0.50, y);
      c.fillStyle = 'rgba(90,74,58,0.28)';
      c.fillRect(s * 0.14, y + s * 0.065, s * 0.72, 2);
      c.fillStyle = '#383028';
    });
  }, 256);
  box(timetable, 0.40, 0.48, 0.008, paint('#ffffff', { map: ttTex, roughness: 0.75 }), 0, 0, 0.012);

  // 7. Sign pole & rotatable circular sign disc (+0.3 m right of shelter, pole origin on floor)
  const signPole = part('signPole', stage, 1.44, 0, 0.20);
  cyl(signPole, 0.095, 0.105, 0.06, baseMat, 0, 0.03, 0, 10);
  cyl(signPole, 0.032, 0.035, 2.38, poleMat, 0, 1.19, 0, 10);

  // Round green bus-stop sign (#5f8a5a) with 2 chipped bare-metal patches & bus pictogram + "버스 정류장"
  const sign = part('sign', signPole, 0, 2.30, 0);
  const discTex = texture((c, s) => {
    const cx = s / 2, cy = s / 2, r = s * 0.46;
    c.fillStyle = '#5f8a5a';
    c.fillRect(0, 0, s, s);
    // White inner border circle
    c.strokeStyle = '#efe9d8';
    c.lineWidth = 10;
    c.beginPath();
    c.arc(cx, cy, r * 0.86, 0, TAU);
    c.stroke();
    // Simple generic bus icon (no company branding)
    c.fillStyle = '#efe9d8';
    c.beginPath();
    c.roundRect(cx - s * 0.16, cy - s * 0.22, s * 0.32, s * 0.21, 14);
    c.fill();
    c.fillStyle = '#5f8a5a';
    c.fillRect(cx - s * 0.12, cy - s * 0.18, s * 0.24, s * 0.09);
    // "버스 정류장" text
    c.fillStyle = '#efe9d8';
    c.font = 'bold 42px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('버스 정류장', cx, cy + s * 0.14);
    // 2 bare-metal paint chips exposing grey metal underneath
    c.fillStyle = '#9aa0a3';
    c.beginPath();
    c.ellipse(cx - s * 0.24, cy + s * 0.02, 18, 12, 0.3, 0, TAU);
    c.fill();
    c.beginPath();
    c.ellipse(cx + s * 0.22, cy - s * 0.20, 15, 10, -0.4, 0, TAU);
    c.fill();
  }, 256);
  const signFaceMat = paint('#ffffff', { map: discTex, roughness: 0.48, metalness: 0.22 });
  const signBackMat = paint('#5f8a5a', { roughness: 0.55, metalness: 0.25 });
  const discMount = group(sign, 'discMount', 0, 0, 0.036);
  discMount.rotation.x = Math.PI / 2;
  const signDisc = cyl(discMount, 0.25, 0.25, 0.026, [poleMat, signFaceMat, signBackMat], 0, 0, 0, 18);
  signDisc.rotation.y = Math.PI / 2;
  // Bracket clamping sign disc cleanly onto front of pole shaft
  box(sign, 0.08, 0.04, 0.04, poleMat, 0, -0.26, 0.018);
  box(sign, 0.06, 0.16, 0.026, poleMat, 0, 0, 0.014);

  // 8. Eave incandescent lamp (registered with addLight for Sunset toggle)
  const lamp = part('lamp', roof, 0, -0.05, 0.65);
  rod(lamp, [0, 0.04, 0], [0, -0.06, 0], 0.012, poleMat, 6);
  cone(lamp, 0.11, 0.065, poleMat, 0, -0.075, 0, 12);
  const bulbMat = addLight(paint('#efe5c4', { roughness: 0.28 }), '#ffba52', 2.4);
  bulb(lamp, 0.072, 0.078, 0.072, bulbMat, 0, -0.105, 0, 8, 5);

  // 9. Grass tufts around base perimeter
  const grass = part('grass', stage);
  for (const [gx, gz, sc] of [
    [-1.42, 0.68, 1.0], [-1.36, -0.64, 0.95], [1.08, 0.74, 0.85], [1.46, 0.16, 1.1], [0.88, -0.76, 0.9]
  ]) {
    grassTuft(grass, gx, 0, gz, sc);
  }

  // 10. Hidden gag chicken under bench + 6 fluttering feathers (collapsed at rest u=0 & u=1)
  const chicken = part('chicken', stage, SX, 0.08, -0.15);
  const whiteHenMat = paint('#ece5d6', { roughness: 0.78 });
  const combRedMat = paint('#b8402f', { roughness: 0.62 });
  const beakMat = paint('#d49a38', { roughness: 0.65 });
  bulb(chicken, 0.20, 0.17, 0.26, whiteHenMat, 0, 0.14, 0, 8, 5);
  bulb(chicken, 0.10, 0.10, 0.11, whiteHenMat, 0, 0.24, 0.11, 8, 5);
  cone(chicken, 0.022, 0.055, beakMat, 0, 0.23, 0.18, 5).rotation.x = Math.PI / 2;
  box(chicken, 0.024, 0.045, 0.07, combRedMat, 0, 0.30, 0.11);
  // Tail fan
  const cTail = cone(chicken, 0.045, 0.11, whiteHenMat, 0, 0.22, -0.13, 6);
  cTail.rotation.x = -0.65;
  // Two chicken legs resting at local y = 0
  for (const sx of [-0.04, 0.04]) {
    rod(chicken, [sx, 0.08, 0], [sx, 0.004, 0.01], 0.010, beakMat, 5);
  }
  chicken.visible = false;
  chicken.scale.setScalar(0.0001);

  const feathers = part('feathers', stage);
  const featherMat = paint('#f4f1ea', { transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const featherList = [];
  for (let i = 0; i < 6; i++) {
    const f = box(feathers, 0.065, 0.006, 0.024, featherMat, SX, 0.25, -0.15);
    f.castShadow = false;
    f.visible = false;
    f.scale.setScalar(0.0001);
    featherList.push({
      mesh: f,
      vx: (rand() - 0.5) * 0.65,
      vy: 0.35 + rand() * 0.35,
      vz: 0.25 + rand() * 0.55,
      spin: (rand() - 0.5) * 8,
      delay: i * 0.04,
      dieT: 1.85 + rand() * 0.50
    });
  }

  const GAG_SEC = 2.6;

  return finish(GAG_SEC, (t, u, playing) => {
    const ts = u * GAG_SEC;

    if (!playing) {
      lamp.rotation.z = 0.03 * wave(t, 0.30);
      chicken.visible = false;
      chicken.position.set(SX, 0.08, -0.15);
      chicken.scale.setScalar(0.0001);
      featherList.forEach(f => {
        f.mesh.visible = false;
        f.mesh.position.set(SX, 0.25, -0.15);
        f.mesh.scale.setScalar(0.0001);
      });
      featherMat.opacity = 0;
      return;
    }

    // 1) Sign: 0.00-0.35s counter-twist (-0.15 rad), 0.35-1.20s 2.5 turns spin (easeOutCubic),
    //    1.20-1.90s spring settle back to 0
    if (ts < 0.35) {
      sign.rotation.y = -0.15 * ease(seg(ts, 0.0, 0.35));
    } else if (ts < 1.20) {
      const spinQ = easeOutCubic(seg(ts, 0.35, 1.20));
      sign.rotation.y = -0.15 + (TAU * 2.5 + 0.15) * spinQ;
    } else if (ts < 1.95) {
      const sq = seg(ts, 1.20, 1.95);
      sign.rotation.y = 0.28 * spring(sq, 2.2, 4.2) * (1 - ease(seg(sq, 0.72, 1)));
    }

    // Wind roof vibration (0.00-0.35s)
    if (ts < 0.45) {
      const env = ease(seg(ts, 0, 0.10)) * (1 - ease(seg(ts, 0.30, 0.45)));
      roof.position.y = ROOF_Y + 0.004 * env * Math.sin(ts * 75);
    }

    // 2) Eave lamp swing (0.20 rad during 1.20-1.90s) + 2 bulb flashes during 0.35-1.20s
    const lampOsc = ts >= 0.35 && ts < 2.15
      ? 0.20 * Math.sin(TAU * 2.2 * seg(ts, 0.35, 2.15)) * Math.exp(-2.4 * seg(ts, 0.35, 2.15))
      : 0;
    lamp.rotation.z = 0.03 * wave(t, 0.30) + lampOsc;

    const flash =
      (ts >= 0.42 && ts < 0.56) ||
      (ts >= 0.78 && ts < 0.94)
        ? 1 : 0;
    if (flash) {
      bulbMat.emissive.lerp(new THREE.Color('#ffe49a'), 0.9);
      bulbMat.emissiveIntensity += 1.65;
    }

    // 3) Chicken bursts from under bench at 0.50s (+0.9 m forward, hop 0.35 m),
    //    lands at 0.95s (-10% squash), 2 decaying hops (0.55x), exits by 2.45s
    const cShow = ts >= 0.50 && ts < 2.45;
    chicken.visible = cShow;
    if (cShow) {
      let cx = SX;
      let cy = 0.08;
      let cz = -0.15;
      let csy = 1;
      let csxz = 1;
      let cScale = 1;

      if (ts < 0.95) {
        const h1 = seg(ts, 0.50, 0.95);
        cz = -0.15 + 0.90 * easeOutCubic(h1);
        cy = 0.08 + 0.35 * hop(h1);
      } else if (ts < 1.38) {
        const h2 = seg(ts, 0.95, 1.38);
        const sq = 0.10 * hop(seg(ts, 0.95, 1.04));
        csy = 1 - sq;
        csxz = 1 + sq * 0.5;
        cz = 0.75 + 0.18 * h2;
        cy = 0.004 + (0.076 * (1 - ease(seg(ts, 0.95, 1.05)))) + (0.35 * 0.55) * hop(h2);
      } else if (ts < 1.85) {
        const h3 = seg(ts, 1.38, 1.85);
        const sq = 0.08 * hop(seg(ts, 1.38, 1.46));
        csy = 1 - sq;
        csxz = 1 + sq * 0.5;
        cz = 0.93 + 0.14 * h3;
        cy = 0.004 + (0.35 * 0.55 * 0.55) * hop(h3);
      } else {
        const exitQ = seg(ts, 1.85, 2.45);
        cx = SX + 0.35 * exitQ;
        cz = 1.07 + 0.35 * exitQ;
        cy = 0.004 + 0.03 * Math.abs(Math.sin(exitQ * TAU * 4));
        cScale = Math.max(0.0001, 1 - ease(seg(ts, 2.12, 2.45)));
      }
      chicken.position.set(cx, cy, cz);
      chicken.rotation.y = ts >= 1.85 ? 0.65 * ease(seg(ts, 1.85, 2.15)) : 0;
      chicken.scale.set(csxz * cScale, csy * cScale, csxz * cScale);
    } else {
      chicken.position.set(SX, 0.08, -0.15);
      chicken.scale.setScalar(0.0001);
    }

    // 4) 6 feathers scatter at 0.50s and vanish cleanly by 2.40s
    let maxOp = 0;
    featherList.forEach(f => {
      const ft = ts - (0.50 + f.delay);
      if (ft <= 0 || ts >= f.dieT) {
        f.mesh.visible = false;
        f.mesh.position.set(SX, 0.25, -0.15);
        f.mesh.scale.setScalar(0.0001);
        return;
      }
      f.mesh.visible = true;
      const fx = SX + f.vx * ft + Math.sin(ft * 6) * 0.04;
      const fy = Math.max(0.025, 0.25 + f.vy * ft - 0.5 * 1.4 * ft * ft);
      const fz = 0.15 + f.vz * ft;
      const fade = 1 - ease(seg(ts, f.dieT - 0.35, f.dieT));
      f.mesh.position.set(fx, fy, fz);
      f.mesh.rotation.set(Math.sin(ft * 5) * 0.6, ft * f.spin, Math.cos(ft * 4) * 0.5);
      f.mesh.scale.setScalar(Math.max(0.0001, fade));
      maxOp = Math.max(maxOp, 0.85 * fade);
    });
    featherMat.opacity = maxOp;
  });
}
