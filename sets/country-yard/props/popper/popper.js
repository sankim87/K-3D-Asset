import * as THREE from 'three';
import { finishMaterial } from '../surfaces.js';
import {
  setup, group, paint, texture, bevelBox, box, cyl, lathe, rod, wire, bulb, ring, wear,
  seg, ease, easeOutCubic, easeOutBack, spring, hop, wave, TAU
} from '../workshop.js';

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createPopper(options = {}) {
  const rand = mulberry32(options.seed ?? 47);
  const { stage, part, finish } = setup('popper', options);

  // Materials (semi-low-poly matte/aged finishes, no sky blue)
  const drumTex = texture((c, s) => {
    c.fillStyle = '#3a3734';
    c.fillRect(0, 0, s, s);
    // Darker fire soot along heated drum belly
    const soot = c.createLinearGradient(0, s * 0.25, 0, s * 0.85);
    soot.addColorStop(0, 'rgba(20,18,16,0.1)');
    soot.addColorStop(0.5, 'rgba(18,16,14,0.55)');
    soot.addColorStop(1, 'rgba(42,36,30,0.2)');
    c.fillStyle = soot;
    c.fillRect(0, 0, s, s);
    // Rust streaks around band seams
    for (const bx of [0.30, 0.70]) {
      for (let i = 0; i < 16; i++) {
        c.fillStyle = 'rgba(120,70,44,0.28)';
        c.fillRect(s * bx + (i % 3 - 1) * 3, (i / 16) * s, 3, s * 0.03);
      }
    }
  }, 512);
  const drumMat = finishMaterial(paint('#ffffff', { map: drumTex, flatShading: true }), 'iron', {
    age: 0.23, fade: 0.10, flatShading: true, metalness: 0.56, normalScale: 0.37
  });
  const ironMat = finishMaterial('#58534b', 'iron', {
    age: 0.60, fade: 0.14, flatShading: true, metalness: 0.55, normalScale: 0.40
  });
  const tankMat = finishMaterial('#b9673f', 'enamel', {
    age: 0.55, fade: 0.20, flatShading: true, metalness: 0.32, normalScale: 0.34
  });
  const yellowRimMat = finishMaterial('#d4a43a', 'enamel', {
    age: 0.35, fade: 0.15, flatShading: true, normalScale: 0.28
  });
  const woodMat = finishMaterial('#8c6645', 'timber', {
    age: 0.45, fade: 0.14, flatShading: true, normalScale: 0.32
  });
  const rubberMat = finishMaterial('#2e2c2a', 'rubber', {
    age: 0.35, flatShading: false, normalScale: 0.24
  });
  const sackMat = finishMaterial('#c9b58a', 'canvas', {
    age: 0.42, fade: 0.15, flatShading: false, normalScale: 0.26
  });

  // Gauge face texture
  const gaugeTex = texture((c, s) => {
    c.fillStyle = '#e8dfc8';
    c.fillRect(0, 0, s, s);
    const cx = s / 2, cy = s / 2, r = s * 0.40;
    // Red danger arc
    c.strokeStyle = '#a8392c';
    c.lineWidth = s * 0.045;
    c.beginPath();
    c.arc(cx, cy, r * 0.76, -0.35, 0.85);
    c.stroke();
    // Dial ticks
    c.strokeStyle = '#332d26';
    for (let i = 0; i <= 10; i++) {
      const a = -Math.PI * 1.2 + (i / 10) * Math.PI * 1.45;
      c.lineWidth = i % 2 === 0 ? 5 : 3;
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * r * 0.64, cy + Math.sin(a) * r * 0.64);
      c.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
      c.stroke();
    }
  }, 256);
  const dialFaceMat = paint('#ffffff', { map: gaugeTex, flatShading: false });
  const needleMat = paint('#a8392c', { flatShading: true });

  // Puffed rice mound texture for open sack
  const riceMoundTex = texture((c, s) => {
    c.fillStyle = '#f2ede0';
    c.fillRect(0, 0, s, s);
    for (let i = 0; i < 650; i++) {
      const x = ((i * 193) % 509) / 509 * s;
      const y = ((i * 317) % 503) / 503 * s;
      c.fillStyle = i % 3 === 0 ? '#e5dcc3' : i % 2 === 0 ? '#fbfaf5' : '#f4efe2';
      c.beginPath();
      c.ellipse(x, y, 5.5, 3.2, (i % 7) * 0.45, 0, TAU);
      c.fill();
    }
  }, 256);
  const riceMoundMat = finishMaterial(paint('#ffffff', { map: riceMoundTex, flatShading: false }), 'rubber', {
    age: 0.1, flatShading: false, normalScale: 0.25
  });

  // 1) Stand (centered around x = -0.22, z = 0)
  const STAND_X = -0.22;
  const reference = options.proportions !== 'metric';
  const drumRadiusScale = reference ? 1.37 : 1.24;
  const DRUM_Y = 0.53;
  const MOUTH_X = 0.265;
  const stand = part('stand', stage, STAND_X, 0, 0);

  // 4 steel legs with splayed angle & lower mud wear, foot pads touching y=0
  const LX = 0.22, LZ = 0.18, TOP_Y = 0.415;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      rod(stand, [sx * (LX + 0.02), 0.008, sz * (LZ + 0.02)], [sx * LX, TOP_Y, sz * LZ], 0.014, ironMat, 6);
      wear(box(stand, 0.044, 0.012, 0.044, ironMat, sx * (LX + 0.02), 0.006, sz * (LZ + 0.02)), 0.08);
    }
  }
  // Top rectangular frame & lower tie bars
  bevelBox(stand, LX * 2 + 0.04, 0.026, 0.028, 0.003, ironMat, 0, TOP_Y, -LZ, 1);
  bevelBox(stand, LX * 2 + 0.04, 0.026, 0.028, 0.003, ironMat, 0, TOP_Y, LZ, 1);
  for (const sx of [-1, 1]) {
    bevelBox(stand, 0.028, 0.026, LZ * 2 + 0.03, 0.003, ironMat, sx * LX, TOP_Y, 0, 1);
    rod(stand, [sx * (LX + 0.01), 0.16, -LZ], [sx * (LX + 0.01), 0.16, LZ], 0.011, ironMat, 6);
  }
  rod(stand, [-LX, 0.26, -LZ], [LX, 0.26, -LZ], 0.011, ironMat, 6);
  rod(stand, [-LX, 0.26, LZ], [LX, 0.26, LZ], 0.011, ironMat, 6);

  // Two Y-shaped axle bearing brackets at x = ±0.255 rising from TOP_Y to DRUM_Y
  for (const sx of [-1, 1]) {
    const bx = sx * 0.255;
    rod(stand, [bx, TOP_Y, -0.055], [bx, DRUM_Y, 0], 0.013, ironMat, 6);
    rod(stand, [bx, TOP_Y, 0.055], [bx, DRUM_Y, 0], 0.013, ironMat, 6);
    cyl(stand, 0.022, 0.022, 0.032, ironMat, bx, DRUM_Y, 0, 10).rotation.z = Math.PI / 2;
  }

  // The stationary pressure gauge sits just above the rotating barrel.
  const gaugeY = DRUM_Y + 0.144 * drumRadiusScale + 0.068;
  rod(stand, [-0.255, DRUM_Y, -0.05], [-0.255, gaugeY - 0.05, -0.05], 0.009, ironMat, 6);
  rod(stand, [-0.255, gaugeY - 0.05, -0.05], [-0.13, gaugeY - 0.05, -0.05], 0.009, ironMat, 6);
  const gauge = part('gauge', stand, -0.13, gaugeY, -0.05);
  gauge.rotation.y = Math.PI;
  const gRim = cyl(gauge, 0.068, 0.068, 0.028, yellowRimMat, 0, 0, 0, 16);
  gRim.rotation.x = Math.PI / 2;
  const gFace = cyl(gauge, 0.058, 0.058, 0.004, dialFaceMat, 0, 0, 0.014, 16);
  gFace.rotation.x = Math.PI / 2;
  const needle = part('needle', gauge, 0, 0, 0.019);
  box(needle, 0.006, 0.044, 0.003, needleMat, 0, 0.018, 0);
  cyl(needle, 0.009, 0.009, 0.005, ironMat, 0, 0, 0, 8).rotation.x = Math.PI / 2;
  needle.rotation.z = 0.72; // resting low-pressure left side

  // 3) Rotating pressure drum (axis along X at y = DRUM_Y)
  const drum = part('drum', stand, 0, DRUM_Y, 0);
  const drumBody = part('drumBody', drum);
  drumBody.scale.set(1, drumRadiusScale, drumRadiusScale);
  // Horizontal barrel lathe (rotate Z -90 deg so lathe axis +Y aligns with +X)
  const barrel = lathe(drumBody, [
    [0.001, -0.275], [0.095, -0.275], [0.125, -0.225], [0.132, -0.14],
    [0.132, 0.14], [0.122, 0.235], [0.112, 0.265], [0.095, 0.265], [0.095, 0.245]
  ], drumMat, 18);
  barrel.rotation.z = -Math.PI / 2;
  wear(barrel, 0.07);
  // Axle stub through bearings
  cyl(drumBody, 0.014, 0.014, 0.60, ironMat, -0.02, 0, 0, 10).rotation.z = Math.PI / 2;
  // Two reinforcing iron bands & 8 bolts
  for (const bx of [-0.11, 0.11]) {
    const band = ring(drumBody, 0.133, 0.011, ironMat, bx, 0, 0, 18, 6);
    band.rotation.y = Math.PI / 2;
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * TAU + 0.35;
      const bolt = cyl(drumBody, 0.009, 0.009, 0.020, ironMat, bx, Math.cos(a) * 0.142, Math.sin(a) * 0.142, 6);
      bolt.rotation.x = -a;
    }
  }

  // Domed front lid on the lower edge of the scaled barrel.
  const drumLid = part('drumLid', drum, MOUTH_X, -0.112 * drumRadiusScale, 0);
  drumLid.scale.set(1, drumRadiusScale, drumRadiusScale);
  const lidDome = lathe(drumLid, [
    [0.114, 0], [0.112, 0.016], [0.088, 0.044], [0.042, 0.062], [0.001, 0.066]
  ], ironMat, 18, 0, 0.112, 0);
  lidDome.rotation.z = -Math.PI / 2;
  // Hinge pin at bottom & latch loop at top
  cyl(drumLid, 0.012, 0.012, 0.045, ironMat, 0, 0, 0, 8).rotation.x = Math.PI / 2;
  bevelBox(drumLid, 0.022, 0.028, 0.026, 0.003, ironMat, 0.015, 0.215, 0, 1);

  // 4) Rear hand crank on -X end of drum axle
  const crank = part('crank', stand, -0.30, DRUM_Y, 0);
  rod(crank, [0, 0, 0], [-0.045, 0, 0], 0.011, ironMat, 8);
  rod(crank, [-0.045, 0, 0], [-0.045, -0.14, 0], 0.010, ironMat, 8);
  cyl(crank, 0.016, 0.014, 0.095, woodMat, -0.095, -0.14, 0, 12).rotation.z = Math.PI / 2;

  // 5) Gas burner & translucent blue flame cones beneath barrel
  const burner = part('burner', stand, 0, 0.215, 0);
  cyl(burner, 0.082, 0.062, 0.045, ironMat, 0, 0.022, 0, 14);
  ring(burner, 0.072, 0.012, ironMat, 0, 0.045, 0, 14, 6).rotation.x = Math.PI / 2;
  rod(burner, [-0.14, 0.015, -0.06], [0, 0.015, 0], 0.010, ironMat, 8);
  const flameMat = paint('#6f8fd8', {
    emissive: '#6f8fd8', emissiveIntensity: 0.85, transparent: true, opacity: 0.70, flatShading: true
  });
  const flames = [];
  for (const [fx, fz, fh] of [[-0.032, 0.024, 0.055], [0.036, 0.012, 0.050], [-0.005, -0.035, 0.052]]) {
    const fc = new THREE.Mesh(new THREE.ConeGeometry(0.022, fh, 8), flameMat);
    fc.position.set(fx, 0.072, fz);
    fc.castShadow = false;
    burner.add(fc);
    flames.push([fc, fh]);
  }

  // 6) Faded orange LPG tank on -X side (x = -0.59, z = -0.23) + rubber hose
  const TANK_X = -0.59, TANK_Z = -0.23, TANK_R = 0.145;
  const tank = part('tank', stage, TANK_X, 0, TANK_Z);
  wear(lathe(tank, [
    [0.092, 0], [0.112, 0.005], [0.112, 0.042], [0.145, 0.065],
    [0.145, 0.34], [0.132, 0.41], [0.068, 0.46], [0.042, 0.465]
  ], tankMat, 18), 0.06);
  // Top protective open collar uprights & handle ring around valve
  for (const a of [0.85, 2.3, -2.3, -0.85]) {
    rod(tank, [Math.cos(a) * 0.088, 0.455, Math.sin(a) * 0.088], [Math.cos(a) * 0.086, 0.545, Math.sin(a) * 0.086], 0.011, tankMat, 6);
  }
  ring(tank, 0.088, 0.011, tankMat, 0, 0.545, 0, 16, 6).rotation.x = Math.PI / 2;
  cyl(tank, 0.014, 0.016, 0.055, ironMat, 0, 0.49, 0, 8);
  cyl(tank, 0.028, 0.028, 0.010, ironMat, 0, 0.522, 0, 10);
  wire(tank, [
    [0.02, 0.50, 0.01], [0.16, 0.43, 0.09], [0.20, 0.17, 0.145],
    [STAND_X - TANK_X - 0.14, 0.230, -TANK_Z - 0.06]
  ], 0.010, rubberMat, 16, 6);

  // Short catch cage resting in front of the mouth. The fine mesh is a
  // punched surface; only the end hoops and spine rods need geometry.
  const CAGE_X0 = 0.10, CAGE_X1 = 0.70, CAGE_Y = 0.167, CAGE_R = 0.157, CAGE_Z = 0.089;
  const cageHalf = (CAGE_X1 - CAGE_X0) / 2;
  const cage = part('cage', stage, CAGE_X0 + cageHalf, 0, CAGE_Z);
  const gridMap = texture((ctx, size) => {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 42; i++) {
      const x = i * size / 42;
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
    }
    for (let i = 0; i <= 23; i++) {
      const y = i * size / 23;
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
    }
    ctx.stroke();
  }, 256);
  const cageMat = paint('#594b3a', {map:gridMap, alphaTest:0.38, side:THREE.DoubleSide, metalness:0.36});
  const net = new THREE.Mesh(new THREE.CylinderGeometry(CAGE_R, CAGE_R, 2 * cageHalf, 20, 1, true), cageMat);
  net.rotation.z = Math.PI / 2;
  net.position.y = CAGE_Y;
  cage.add(net);
  for (const x of [-cageHalf, 0, cageHalf]) {
    ring(cage, CAGE_R, 0.005, ironMat, x, CAGE_Y, 0, 20, 5).rotation.y = Math.PI / 2;
  }
  const end = new THREE.Mesh(new THREE.CircleGeometry(CAGE_R, 20), cageMat);
  end.rotation.y = Math.PI / 2;
  end.position.set(cageHalf, CAGE_Y, 0);
  cage.add(end);
  for (const z of [-0.082, 0.082]) {
    rod(cage, [-cageHalf, 0.014, z], [cageHalf, 0.014, z], 0.009, ironMat, 6);
  }

  // Low burlap sack and rice beside the end of the cage.
  const sack = part('sack', stage, 0.59, 0, -0.191);
  sack.scale.set(0.84, 0.74, 0.84);
  wear(lathe(sack, [
    [0.001, 0], [0.13, 0], [0.155, 0.08], [0.145, 0.22], [0.132, 0.30], [0.148, 0.32], [0.125, 0.29]
  ], sackMat, 14), 0.06);
  const rolledTop = ring(sack, 0.138, 0.022, sackMat, 0, 0.31, 0, 14, 6);
  rolledTop.rotation.x = Math.PI / 2;
  bulb(sack, 0.24, 0.11, 0.24, riceMoundMat, 0, 0.295, 0, 12, 7);

  // 9) 90 puffed-rice grains (shared BufferGeometry, pre-simulated ballistic trajectory, individual Meshes hidden when inactive)
  const puffs = part('puffs', stage);
  const grainGeo = new THREE.SphereGeometry(1, 6, 4);
  const grainMats = [
    paint('#fcfaf4', { roughness: 0.65 }),
    paint('#efe7d2', { roughness: 0.68 }),
    paint('#e2d6b6', { roughness: 0.72 })
  ];
  const POP_T = 0.55;
  const SIM_END = 2.75;
  const SIM_DT = 1 / 120;
  const SIM_STEPS = Math.round((SIM_END - POP_T) / SIM_DT);
  const PUFF_COUNT = 90;
  const grains = [];

  for (let i = 0; i < PUFF_COUNT; i++) {
    const mat = grainMats[i < 8 ? 2 : i % 2];
    const m = new THREE.Mesh(grainGeo, mat);
    m.castShadow = false;
    m.position.set(STAND_X + MOUTH_X, DRUM_Y, 0);
    m.scale.setScalar(0.0001);
    m.visible = false;
    puffs.add(m);

    const sizeMul = 0.80 + rand() * 0.45;
    const delay = rand() * 0.07;
    const dieT = 1.65 + rand() * 1.00; // staggered disappear before 2.70s
    let px = STAND_X + MOUTH_X + (rand() - 0.5) * 0.02;
    let py = DRUM_Y + (rand() - 0.5) * 0.08;
    let pz = (rand() - 0.5) * 0.08;
    // Most grains land inside the catch cage below the mouth.
    let vx = 0.72 + rand() * 0.76;
    let vy = 0.5 + rand() * 1.1;
    let vz = 0.16 + (rand() - 0.5) * 0.38;
    const yaw = rand() * TAU;
    const pitch = rand() * TAU;
    const spin = (rand() - 0.5) * 14;
    const frames = [];

    for (let s = 0; s <= SIM_STEPS; s++) {
      const simT = s * SIM_DT;
      if (simT < delay) {
        frames.push([px, py, pz]);
        continue;
      }
      frames.push([px, py, pz]);
      const prevY = py;
      vy -= 9.8 * SIM_DT;
      px += vx * SIM_DT;
      py += vy * SIM_DT;
      pz += vz * SIM_DT;
      // Closed far end of the catch cage: grains bounce back instead of rolling out.
      if (px > CAGE_X1 - 0.03 && px - vx * SIM_DT <= CAGE_X1 - 0.03 && py < CAGE_Y + CAGE_R && Math.abs(pz - CAGE_Z) <= CAGE_R) {
        px = CAGE_X1 - 0.03;
        vx = -Math.abs(vx) * 0.3;
      }

      // The cylinder rises at the sides. Bounce above the wire surface.
      const lateral = Math.abs(pz - CAGE_Z);
      const inCageXZ = px >= CAGE_X0 && px <= CAGE_X1 && lateral <= CAGE_R * 0.92;
      const cageFloor = CAGE_Y - Math.sqrt(Math.max(0, CAGE_R ** 2 - lateral ** 2)) + 0.024;
      if (inCageXZ && prevY >= cageFloor && py < cageFloor) {
        py = cageFloor;
        if (-vy > 0.35) {
          vy *= -0.28;
          vx *= 0.65;
          vz *= 0.65;
        } else {
          vy = 0;
          vx *= 0.6;
          vz *= 0.6;
        }
      } else if (py < 0.024) {
        // grain radius is up to ~0.022 m once scaled and tumbled
        py = 0.024;
        if (-vy > 0.35) {
          vy *= -0.28;
          vx *= 0.58;
          vz *= 0.58;
        } else {
          vy = 0;
          vx *= 0.82;
          vz *= 0.82;
        }
      }
    }

    grains.push({ mesh: m, sizeMul, delay, dieT, yaw, pitch, spin, frames });
  }

  // 10) White smoke cloud burst from mouth into catch cage
  const smoke = part('smoke', stage);
  const smokeGeo = new THREE.SphereGeometry(1, 7, 5);
  const smokeClouds = [];
  for (let i = 0; i < 5; i++) {
    const smMat = paint('#dcd4c4', { transparent: true, depthWrite: false, opacity: 0.62 });
    const smMesh = new THREE.Mesh(smokeGeo, smMat);
    smMesh.castShadow = false;
    smMesh.position.set(STAND_X + MOUTH_X, DRUM_Y, 0);
    smMesh.scale.setScalar(0.0001);
    smMesh.visible = false;
    smoke.add(smMesh);
    smokeClouds.push({
      mesh: smMesh,
      mat: smMat,
      ox: 0.12 + i * 0.11,
      oy: DRUM_Y - 0.02 + (rand() - 0.5) * 0.10,
      oz: (rand() - 0.5) * 0.18,
      baseR: 0.08 + rand() * 0.05
    });
  }

  const GAG_SEC = 2.9;

  return finish(GAG_SEC, (t, u, active, idleWeight = 1) => {
    // The idle clock slows to a stop over the first 0.15 s of the gag and ramps
    // back over the last 0.15 s, so the drum stops where it was and restarts from there.
    const spinAngle = TAU * 0.25 * t;
    drum.rotation.x = spinAngle;
    crank.rotation.x = spinAngle;
    const idleW = active ? idleWeight : 1;
    if (!active) {
      // Idle behavior: barrel + crank spin 0.25 Hz, flames flicker, needle trembles
      needle.rotation.z = 0.72 + 0.03 * wave(t, 4.5);
      flames.forEach(([fc, fh], idx) => {
        const sc = 1.0 + 0.10 * wave(t + idx * 0.21, 5.2);
        fc.scale.set(sc, sc, sc);
        fc.position.y = 0.048 + fh * sc * 0.45;
      });
      grains.forEach(g => {
        g.mesh.visible = false;
        g.mesh.position.set(STAND_X + MOUTH_X, DRUM_Y, 0);
        g.mesh.scale.setScalar(0.0001);
      });
      smokeClouds.forEach(s => {
        s.mesh.visible = false;
        s.mesh.position.set(STAND_X + MOUTH_X, DRUM_Y, 0);
        s.mesh.scale.setScalar(0.0001);
      });
      return;
    }

    const ts = u * GAG_SEC;

    // 1) Pressure needle rises to danger zone (0.00-0.45s), slams to 0 & bounces twice at 0.55-1.15s
    if (ts < 0.55) {
      needle.rotation.z = 0.72 + 0.03 * wave(t, 4.5) * idleW - 1.60 * easeOutCubic(seg(ts, 0.0, 0.45));
    } else if (ts < 1.35) {
      const drop = seg(ts, 0.55, 0.68);
      const bounce = seg(ts, 0.68, 1.35);
      const bWave = Math.abs(Math.sin(TAU * 1.4 * bounce)) * Math.exp(-3.8 * bounce) * 0.25;
      needle.rotation.z = (0.72 - 1.60) * (1 - ease(drop)) + 0.72 * ease(drop) - bWave;
    } else {
      needle.rotation.z = 0.72 + 0.03 * wave(t, 4.5) * idleW;
    }

    // 2) Stand & barrel tremble before pop (0.00-0.45s), pre-anticipation -X 0.01m (0.45-0.55s),
    //    recoil -X 0.08m & y -6% squash at 0.55s, spring recovery 0.70-1.60s
    const preVib = ts < 0.45 ? 0.005 * ease(seg(ts, 0.05, 0.45)) * Math.sin(ts * 95) : 0;
    const ant = ts >= 0.45 && ts < 0.55 ? -0.01 * ease(seg(ts, 0.45, 0.55)) : 0;
    const recoilQ = seg(ts, 0.55, 1.55);
    const recoil = ts >= 0.55 && ts < 1.60
      ? -0.08 * Math.exp(-3.6 * recoilQ) * Math.cos(TAU * 1.15 * recoilQ) * (1 - ease(seg(recoilQ, 0.75, 1)))
      : 0;
    const sq = 0.06 * hop(seg(ts, 0.55, 0.65));
    stand.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5);
    stand.position.set(STAND_X + preVib + ant + recoil, Math.abs(preVib) * 0.25, preVib * 0.4);

    // 3) Drum & crank keep the idle angle (set above); no extra spin that would unwind.

    // 4) Drum lid pops open 1.9 rad in 0.12s, bounces via spring, rests half-open, smoothly closes by 2.75s
    if (ts >= 0.55 && ts < 2.75) {
      const openQ = easeOutBack(seg(ts, 0.55, 0.67));
      const springQ = seg(ts, 0.67, 1.55);
      const osc = springQ > 0 && springQ < 1 ? spring(springQ, 2.4, 4.6) * 0.35 : 0;
      const closeQ = ease(seg(ts, 1.65, 2.68));
      const angle = (1.90 * openQ * (1 - 0.48 * ease(seg(ts, 0.67, 1.15))) + osc) * (1 - closeQ);
      drumLid.rotation.z = -Math.max(0, Math.min(2.05, angle));
    }

    // 5) LPG tank wobble (ground-guarded around rim radius)
    if (ts >= 0.55 && ts < 1.65) {
      const tq = seg(ts, 0.55, 1.65);
      const tilt = 0.08 * spring(tq, 2.0, 4.0) * (1 - ease(seg(tq, 0.72, 1)));
      tank.rotation.z = tilt;
      tank.position.y = TANK_R * Math.abs(Math.sin(tilt));
    }

    // 6) Match the idle flicker at both clip boundaries.
    flames.forEach(([fc, fh], idx) => {
      const sc = 1 + 0.10 * idleW * wave(t + idx * 0.21, 5.2)
        + 0.09 * (1 - idleW) * Math.sin(ts * 18 + idx * 2.1);
      fc.scale.set(sc, sc, sc);
      fc.position.y = 0.048 + fh * sc * 0.45;
    });

    // 7) Smoke clouds burst & fade out before 2.55s
    smokeClouds.forEach((s, idx) => {
      const q = seg(ts, 0.55 + idx * 0.02, 2.35 + idx * 0.04);
      if (q <= 0 || q >= 1) {
        s.mesh.visible = false;
        s.mesh.position.set(STAND_X + MOUTH_X, DRUM_Y, 0);
        s.mesh.scale.setScalar(0.0001);
        return;
      }
      s.mesh.visible = true;
      s.mesh.position.set(s.ox + q * 0.55, s.oy + q * 0.42, s.oz * (0.6 + q));
      s.mesh.scale.setScalar(s.baseR * (0.65 + 2.2 * q));
      s.mat.opacity = 0.62 * Math.sin(Math.PI * q) * (1 - 0.5 * q);
    });

    // 8) 90 pre-simulated puffed rice grains
    grains.forEach(g => {
      const relT = ts - POP_T;
      if (relT < g.delay || ts >= g.dieT) {
        g.mesh.visible = false;
        g.mesh.position.set(STAND_X + MOUTH_X, DRUM_Y, 0);
        g.mesh.scale.setScalar(0.0001);
        return;
      }
      const idx = Math.min(SIM_STEPS, Math.max(0, Math.floor(relT / SIM_DT)));
      const [fx, fy, fz] = g.frames[idx];
      const fade = seg(ts, g.dieT - 0.25, g.dieT);
      const s = g.sizeMul * (1 - fade);
      if (s <= 0.02) {
        g.mesh.visible = false;
        g.mesh.position.set(STAND_X + MOUTH_X, DRUM_Y, 0);
        g.mesh.scale.setScalar(0.0001);
        return;
      }
      g.mesh.visible = true;
      g.mesh.position.set(fx, fy, fz);
      g.mesh.rotation.set(g.pitch + relT * g.spin, g.yaw + relT * g.spin * 0.7, 0);
      g.mesh.scale.set(0.0176 * s, 0.0096 * s, 0.0104 * s);
    });
  });
}
