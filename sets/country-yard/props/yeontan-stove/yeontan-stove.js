import * as THREE from 'three';
import { finishMaterial } from '../surfaces.js';
import {
  setup, group, paint, texture, bevelBox, cyl, lathe, rod, wire, bulb, ring, wear,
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

function makeBriquetteFaceTex(color, holeColor, glowColor = null) {
  return texture((c, s) => {
    c.fillStyle = color;
    c.fillRect(0, 0, s, s);
    const cx = s / 2, cy = s / 2;
    const holes = [[0, 0]];
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * TAU;
      holes.push([Math.cos(a) * s * 0.145, Math.sin(a) * s * 0.145]);
    }
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU + 0.12;
      holes.push([Math.cos(a) * s * 0.305, Math.sin(a) * s * 0.305]);
    }
    // Subtle coal grit
    for (let k = 0; k < 420; k++) {
      const px = ((k * 173) % 509) / 509 * s;
      const py = ((k * 317) % 503) / 503 * s;
      c.fillStyle = k % 2 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.12)';
      c.fillRect(px, py, 3, 3);
    }
    for (let idx = 0; idx < holes.length; idx++) {
      const [hx, hy] = holes[idx];
      if (glowColor && idx < 8) {
        c.fillStyle = glowColor;
        c.beginPath();
        c.arc(cx + hx, cy + hy, s * 0.048, 0, TAU);
        c.fill();
      }
      c.fillStyle = holeColor;
      c.beginPath();
      c.arc(cx + hx, cy + hy, s * 0.036, 0, TAU);
      c.fill();
    }
  }, 512);
}

export function createYeontanStove(options = {}) {
  const rand = mulberry32(options.seed ?? 19);
  const { stage, part, finish } = setup('yeontan-stove', options);

  // Materials (muted 1980s palette, no sky blue)
  const tinTex = texture((c, s) => {
    c.fillStyle = '#a8a69d';
    c.fillRect(0, 0, s, s);
    // Lower 10cm soot gradient (top in canvas y is bottom if mapped normally, cover lower half band cleanly)
    const soot = c.createLinearGradient(0, s * 0.55, 0, s);
    soot.addColorStop(0, 'rgba(55,48,42,0)');
    soot.addColorStop(0.55, 'rgba(55,48,42,0.34)');
    soot.addColorStop(1, 'rgba(38,32,28,0.62)');
    c.fillStyle = soot;
    c.fillRect(0, s * 0.55, s, s * 0.45);
    // Vertical galvanized sheet seam & rivets
    c.fillStyle = 'rgba(65,58,50,0.48)';
    c.fillRect(s * 0.14, 0, 5, s);
    c.fillStyle = 'rgba(220,216,205,0.45)';
    c.fillRect(s * 0.14 + 5, 0, 2, s);
    for (let y = s * 0.1; y < s * 0.92; y += s * 0.14) {
      c.fillStyle = 'rgba(72,64,56,0.6)';
      c.beginPath();
      c.arc(s * 0.14 + 2.5, y, 4.5, 0, TAU);
      c.fill();
    }
    // Horizontal crimp ribs
    for (const ry of [0.28, 0.54, 0.78]) {
      c.fillStyle = 'rgba(68,62,55,0.28)';
      c.fillRect(0, s * ry, s, 4);
    }
  }, 512);

  const tinMat = finishMaterial(paint('#ffffff', { map: tinTex, flatShading: true }), 'zinc', {
    age: 0.65, fade: 0.16, flatShading: true, metalness: 0.56, normalScale: 0.36
  });
  const ironMat = finishMaterial('#57524b', 'iron', {
    age: 0.58, fade: 0.14, flatShading: true, metalness: 0.56, normalScale: 0.42
  });
  const cementMat = finishMaterial('#9b9384', 'concrete', {
    age: 0.45, fade: 0.14, flatShading: true, normalScale: 0.44
  });

  const kettleTex = texture((c, s) => {
    c.fillStyle = '#c5bfb1';
    c.fillRect(0, 0, s, s);
    const g = c.createLinearGradient(0, s * 0.65, 0, s);
    g.addColorStop(0, 'rgba(42,36,32,0)');
    g.addColorStop(0.5, 'rgba(42,36,32,0.42)');
    g.addColorStop(1, 'rgba(28,24,22,0.72)');
    c.fillStyle = g;
    c.fillRect(0, s * 0.65, s, s * 0.35);
    // Faint heat tint
    c.fillStyle = 'rgba(165,132,96,0.12)';
    c.fillRect(0, s * 0.42, s, s * 0.25);
  }, 512);
  const kettleMat = finishMaterial(paint('#cfc9bb', { map: kettleTex, flatShading: true }), 'zinc', {
    age: 0.35, fade: 0.14, flatShading: true, metalness: 0.64, normalScale: 0.28
  });
  const bakeliteMat = finishMaterial('#3a332d', 'bakelite', { age: 0.25, flatShading: true, normalScale: 0.22 });

  const briqTopTex = makeBriquetteFaceTex('#2f2c2a', '#161413');
  const briqBurningTex = makeBriquetteFaceTex('#3a2a23', '#19100c', '#e0793a');
  const ashTopTex = makeBriquetteFaceTex('#cfc6b4', '#7e7667');

  const coalSideMat = finishMaterial('#2f2c2a', 'concrete', {
    age: 0.25, fade: 0.12, flatShading: true, normalScale: 0.35
  });
  const coalTopMat = finishMaterial(paint('#ffffff', { map: briqTopTex, flatShading: true }), 'concrete', {
    age: 0.22, fade: 0.12, flatShading: true, normalScale: 0.32
  });
  const coalBurnTopMat = finishMaterial(paint('#ffffff', { map: briqBurningTex, flatShading: true }), 'concrete', {
    age: 0.20, fade: 0.12, flatShading: true, normalScale: 0.32
  });
  const ashSideMat = finishMaterial('#cfc6b4', 'concrete', {
    age: 0.50, fade: 0.16, flatShading: true, normalScale: 0.42
  });
  const ashTopMat = finishMaterial(paint('#ffffff', { map: ashTopTex, flatShading: true }), 'concrete', {
    age: 0.42, fade: 0.14, flatShading: true, normalScale: 0.38
  });

  // 1) stove body (at center, shifted slightly back -Z = -0.02)
  const STOVE_Z = -0.02;
  const stove = part('stove', stage, 0, 0, STOVE_Z);
  const shellCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.172, 0.174, 0.30, 16, 6, true), tinMat);
  shellCyl.position.set(0, 0.15, 0);
  shellCyl.castShadow = true;
  shellCyl.receiveShadow = true;
  stove.add(shellCyl);
  // Add 2 deterministic dents on tin wall
  const sp = shellCyl.geometry.attributes.position;
  for (let i = 0; i < sp.count; i++) {
    const px = sp.getX(i), py = sp.getY(i), pz = sp.getZ(i);
    const a = Math.atan2(px, pz);
    const d1 = Math.exp(-((a - 0.55) ** 2 / 0.14 + (py - 0.01) ** 2 / 0.0022)) * 0.014;
    const d2 = Math.exp(-((a + 1.15) ** 2 / 0.12 + (py + 0.04) ** 2 / 0.0025)) * 0.012;
    const r = Math.hypot(px, pz) || 1;
    sp.setX(i, px - (px / r) * (d1 + d2));
    sp.setZ(i, pz - (pz / r) * (d1 + d2));
  }
  shellCyl.geometry.computeVertexNormals();
  wear(shellCyl, 0.07);

  // Inner refractory cement lining & floor plate
  lathe(stove, [
    [0.116, 0.298], [0.168, 0.298], [0.168, 0.004], [0.001, 0.004],
    [0.001, 0.045], [0.116, 0.045], [0.116, 0.298]
  ], cementMat, 16);
  // Top & bottom rolled rims
  const topRim = ring(stove, 0.171, 0.009, tinMat, 0, 0.30, 0, 16, 6);
  topRim.rotation.x = Math.PI / 2;
  const botRim = ring(stove, 0.174, 0.008, ironMat, 0, 0.008, 0, 16, 6);
  botRim.rotation.x = Math.PI / 2;
  // Lower air draft sliding door on +Z front
  bevelBox(stove, 0.095, 0.068, 0.014, 0.003, ironMat, 0, 0.056, 0.171, 1);
  bevelBox(stove, 0.062, 0.046, 0.014, 0.002, tinMat, -0.008, 0.056, 0.176, 1);
  rod(stove, [0.020, 0.056, 0.184], [0.036, 0.056, 0.184], 0.004, ironMat, 6);

  // 2) grate + seated burning briquette + glowing ember
  const grate = part('grate', stove, 0, 0.298, 0);
  // Seated briquette top visible inside stove well
  cyl(grate, 0.078, 0.078, 0.04, [coalSideMat, coalBurnTopMat, coalSideMat], 0, -0.025, 0, 16);
  const grateRing = ring(grate, 0.155, 0.012, ironMat, 0, 0.038, 0, 16, 6);
  grateRing.rotation.x = Math.PI / 2;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + Math.PI / 4;
    rod(grate, [Math.cos(a) * 0.155, 0.006, Math.sin(a) * 0.155], [Math.cos(a) * 0.145, 0.038, Math.sin(a) * 0.145], 0.007, ironMat, 6);
  }
  for (const z of [-0.075, -0.025, 0.025, 0.075]) {
    rod(grate, [-0.148, 0.040, z], [0.148, 0.040, z], 0.006, ironMat, 6);
  }
  const ember = part('ember', grate, 0, -0.003, 0);
  const emberMat = paint('#e0793a', { emissive: '#e0793a', emissiveIntensity: 0.60, flatShading: true });
  cyl(ember, 0.052, 0.052, 0.005, emberMat, 0, 0, 0, 12);

  // 3) kettle sitting on grate (grate top is at y = 0.344)
  const KETTLE_BASE_Y = 0.343;
  const kettle = part('kettle', stage, 0, KETTLE_BASE_Y, STOVE_Z);
  wear(lathe(kettle, [
    [0.001, 0], [0.090, 0], [0.118, 0.024], [0.128, 0.068],
    [0.116, 0.118], [0.082, 0.146], [0.068, 0.148], [0.070, 0.140]
  ], kettleMat, 18), 0.06);
  // Spout pointing front-left (-X, +Z)
  const spoutEnd = [-0.158, 0.148, 0.048];
  rod(kettle, [-0.104, 0.074, 0.032], spoutEnd, 0.017, kettleMat, 12, 0.011);
  ring(kettle, 0.012, 0.0035, kettleMat, spoutEnd[0], spoutEnd[1], spoutEnd[2], 12, 5).rotation.z = 0.7;
  // Overhead handle wire + bakelite grip
  wire(kettle, [
    [0, 0.132, -0.102], [0, 0.215, -0.088], [0, 0.254, 0], [0, 0.215, 0.088], [0, 0.132, 0.102]
  ], 0.0065, kettleMat, 18, 8);
  cyl(kettle, 0.012, 0.012, 0.066, bakeliteMat, 0, 0.252, 0, 12).rotation.x = Math.PI / 2;

  const kettleLid = part('kettleLid', kettle, 0, 0.148, -0.068);
  lathe(kettleLid, [
    [0.069, 0], [0.066, 0.010], [0.038, 0.022], [0.001, 0.025]
  ], kettleMat, 18, 0, 0, 0.068);
  cyl(kettleLid, 0.014, 0.010, 0.018, bakeliteMat, 0, 0.031, 0.068, 12);

  // 4) stack of 7 new black 22-hole briquettes on right side
  function wearMulti(object, amount = 0.06) {
    object.material = object.material.map(mt => {
      const c = mt.clone();
      c.vertexColors = true;
      return c;
    });
    const g = object.geometry, a = g.attributes.position, colors = [];
    for (let i = 0; i < a.count; i++) {
      const px = a.getX(i), py = a.getY(i), pz = a.getZ(i);
      const n = 0.5 + 0.35 * Math.sin(px * 113 + py * 71 + pz * 53) + 0.15 * Math.cos(px * 23 - py * 47 + pz * 89);
      const k = 1 - amount * n;
      colors.push(k, k, k);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  }

  const stack = part('stack', stage, 0.34, 0, -0.05);
  const stackSlots = [
    [0, 0, 0, 0.02], [-0.155, 0, 0.04, -0.10], [0.06, 0, 0.155, 0.08], [-0.095, 0, 0.165, -0.05],
    [-0.075, 0.14, 0.045, 0.11], [0.03, 0.14, 0.10, -0.09], [-0.02, 0.28, 0.075, 0.06]
  ];
  for (const [bx, by, bz, ry] of stackSlots) {
    const m = cyl(stack, 0.075, 0.075, 0.14, [coalSideMat, coalTopMat, coalTopMat], bx, by + 0.07, bz, 16);
    m.rotation.y = ry;
    wearMulti(m, 0.06);
  }

  // Helper for broken/chipped spent ash briquette geometry
  function buildAshBriquette(parent, r, h, seedShift) {
    const g = new THREE.CylinderGeometry(r, r, h, 16, 3);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i), py = pos.getY(i), pz = pos.getZ(i);
      const ang = Math.atan2(pz, px);
      if (py > 0.02) {
        const chip = Math.exp(-((ang - seedShift) ** 2 / 0.45)) * 0.022;
        pos.setY(i, py - chip);
        pos.setX(i, px * (1 - chip * 1.4));
      }
      if (py < -0.02) {
        const chipB = Math.exp(-((ang + seedShift) ** 2 / 0.35)) * 0.008;
        pos.setX(i, px * (1 - chipB * 1.5));
      }
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, [ashSideMat, ashTopMat, ashTopMat]);
    m.castShadow = true;
    m.receiveShadow = true;
    wearMulti(m, 0.07);
    parent.add(m);
    return m;
  }

  // 5) two spent ash briquettes at front-left
  const ash = part('ash', stage, -0.32, 0, 0.06);
  const ashStanding = buildAshBriquette(ash, 0.075, 0.14, 0.9);
  ashStanding.position.set(-0.04, 0.07, -0.03);
  const ashLean = buildAshBriquette(ash, 0.075, 0.14, -1.2);
  const leanAngle = 0.28;
  ashLean.rotation.z = leanAngle;
  ashLean.position.set(0.085, 0.07 * Math.cos(leanAngle) + 0.075 * Math.sin(leanAngle) + 0.002, 0.06);

  // 6) rolling spent ash briquette (separate part so it animates without disturbing stack)
  const ROLL_START_X = -0.17;
  const ROLL_Z = 0.37; // in front of the stove and the coal stack so the roll path never crosses them
  const rollAsh = part('rollAsh', stage, ROLL_START_X, 0.07, ROLL_Z);
  buildAshBriquette(rollAsh, 0.075, 0.14, 0.4);

  // 7) coal tongs leaning on stove right-front
  const tongs = part('tongs', stage, 0.165, 0, 0.05);
  wire(tongs, [[0.038, 0.005, 0.028], [0.024, 0.18, 0.016], [0.012, 0.34, 0], [0.003, 0.355, -0.006]], 0.0055, ironMat, 14, 6);
  wire(tongs, [[0.028, 0.005, -0.028], [0.018, 0.18, -0.016], [0.009, 0.34, 0], [0.003, 0.355, -0.006]], 0.0055, ironMat, 14, 6);
  cyl(tongs, 0.009, 0.009, 0.016, ironMat, 0.006, 0.342, 0, 8).rotation.z = Math.PI / 2;

  // 8) steam & ash-dust particle groups (all visible=false at u=0 & u=1)
  const steam = part('steam', stage);
  const puffGeo = new THREE.SphereGeometry(1, 8, 6);
  const SPOUT_WORLD = [spoutEnd[0], KETTLE_BASE_Y + spoutEnd[1], STOVE_Z + spoutEnd[2]];
  const steamWisps = [];
  for (let i = 0; i < 8; i++) {
    const m = paint('#f4f1ea', { transparent: true, depthWrite: false, opacity: 0.45 });
    const mesh = new THREE.Mesh(puffGeo, m);
    mesh.castShadow = false;
    mesh.position.set(SPOUT_WORLD[0], SPOUT_WORLD[1], SPOUT_WORLD[2]);
    mesh.scale.setScalar(0.0001);
    mesh.visible = false;
    steam.add(mesh);
    steamWisps.push([mesh, m, 0.85 + rand() * 0.4]);
  }

  // Pre-simulate 5 grey ash dust puffs from rollAsh impact at t = 0.90s
  const IMPACT_T = 0.90;
  const ASH_DT = 1 / 120;
  const ASH_STEPS = 120;
  const ashDust = [];
  for (let i = 0; i < 5; i++) {
    const m = paint('#c2b9a8', { transparent: true, depthWrite: false, opacity: 0.55 });
    const mesh = new THREE.Mesh(puffGeo, m);
    mesh.castShadow = false;
    mesh.position.set(ROLL_START_X, 0.05, ROLL_Z);
    mesh.scale.setScalar(0.0001);
    mesh.visible = false;
    steam.add(mesh);
    const a = (i / 5) * TAU + rand() * 0.6;
    const spd = 0.35 + rand() * 0.35;
    let px = ROLL_START_X + 0.08 + Math.cos(a) * 0.02;
    let py = 0.06;
    let pz = ROLL_Z + Math.sin(a) * 0.02;
    let vx = Math.cos(a) * spd + 0.25;
    let vy = 0.65 + rand() * 0.45;
    let vz = Math.sin(a) * spd;
    const frames = [];
    for (let k = 0; k <= ASH_STEPS; k++) {
      frames.push([px, py, pz]);
      vy -= 9.8 * ASH_DT;
      px += vx * ASH_DT;
      py += vy * ASH_DT;
      pz += vz * ASH_DT;
      if (py < 0.036) {
        py = 0.036;
        if (-vy > 0.25) { vy *= -0.28; vx *= 0.55; vz *= 0.55; }
        else { vy = 0; vx *= 0.7; vz *= 0.7; }
      }
    }
    ashDust.push({ mesh, mat: m, frames, baseR: 0.022 + rand() * 0.012, dieT: IMPACT_T + 0.62 + rand() * 0.25 });
  }

  // Per-wisp sideways drift so the plume does not read as a string of beads.
  const wispJitter = Array.from({ length: 8 }, () => [(rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06]);

  const GAG_SEC = 2.6;

  return finish(GAG_SEC, (t, u, active, idleWeight = 1) => {
    const idleW = active ? idleWeight : 1;
    const ts = u * GAG_SEC;

    // Stove squash at ~0.40s
    const stoveSq = active ? 0.04 * hop(seg(u, 0.13, 0.20)) : 0;
    stove.scale.set(1 + stoveSq * 0.5, 1 - stoveSq, 1 + stoveSq * 0.5);

    // Ember glow: gentle flicker in idle, flare to 1.4 during boil gag
    if (active) {
      const flare = ease(seg(u, 0.10, 0.22)) * (1 - ease(seg(u, 0.42, 0.78)));
      emberMat.emissiveIntensity = 0.60 + 0.80 * flare;
    } else {
      emberMat.emissiveIntensity = 0.575 + 0.075 * wave(t, 1.35) + 0.05 * wave(t, 2.85);
    }

    // Kettle anticipation shake & tracking stove squash
    const shake = active ? 0.004 * ease(seg(u, 0.0, 0.06)) * (1 - ease(seg(u, 0.20, 0.36))) : 0;
    kettle.position.set(
      shake * Math.sin(ts * 75),
      KETTLE_BASE_Y * (1 - stoveSq) + Math.abs(shake) * 0.5 * Math.cos(ts * 62),
      STOVE_Z + shake * 0.6 * Math.cos(ts * 88)
    );

    // Lid: two pre-clacks (0.00-0.30s), big pop (0.30-0.95s), spring bounce (0.95-1.80s)
    if (active) {
      const preClack = 0.03 * (hop(seg(u, 0.02, 0.07)) + hop(seg(u, 0.07, 0.115)));
      const rise = easeOutBack(seg(u, 0.115, 0.24));
      const settle = seg(u, 0.365, 0.692);
      const popLift = rise * (1 - ease(seg(u, 0.365, 0.58)));
      const bounce = settle > 0 && settle < 1 ? Math.abs(spring(settle, 2.6, 5.2)) * (1 - ease(seg(settle, 0.75, 1))) * 0.22 : 0;
      const openAngle = Math.min(0.68, preClack + 0.60 * popLift + bounce);
      kettleLid.rotation.x = -openAngle;
    }

    // RollAsh tip (0.55-0.90s), roll (0.90-1.80s), shrink/reset/regrow (1.80-2.47s), hold rest (2.47-2.60s)
    if (active && u > 0.211 && u < 0.950) {
      const tipQ = ease(seg(u, 0.212, 0.346));
      const rollQ = easeOutCubic(seg(u, 0.346, 0.692));
      const dx = 0.45 * rollQ;
      const theta = tipQ * (Math.PI / 2) + dx / 0.075;
      let sc = 1;
      let posX = ROLL_START_X + tipQ * 0.055 + dx;
      let rotVal = theta;
      if (u >= 0.692) {
        const shrink = ease(seg(u, 0.692, 0.788));
        const regrow = easeOutBack(seg(u, 0.810, 0.942));
        if (u < 0.790) {
          sc = Math.max(0.001, 1 - shrink);
        } else if (u < 0.810) {
          sc = 0.001;
          posX = ROLL_START_X;
          rotVal = 0;
        } else {
          sc = Math.max(0.001, Math.min(1, regrow));
          posX = ROLL_START_X;
          rotVal = 0;
        }
      }
      const effTheta = rotVal;
      const hLow = 0.07 * Math.abs(Math.cos(effTheta)) + 0.075 * Math.abs(Math.sin(effTheta));
      rollAsh.scale.setScalar(sc);
      rollAsh.rotation.z = -effTheta;
      rollAsh.position.set(posX, sc * (hLow + 0.0015), ROLL_Z);
    }

    // Steam wisps (idle: 4 wisps if t>0; gag: 8 puffs 0.30-1.95s; u=0 or u>=0.95 hidden)
    steamWisps.forEach(([mMesh, mMat, sizeMul], i) => {
      const gagBurst = active && u >= 0.115 && u <= 0.78;
      const idleLive = !gagBurst && idleW > 0 && t > 0 && i < 4;
      if (!gagBurst && !idleLive) {
        mMesh.visible = false;
        mMesh.position.set(SPOUT_WORLD[0], SPOUT_WORLD[1], SPOUT_WORLD[2]);
        mMesh.scale.setScalar(0.0001);
        return;
      }
      const q = gagBurst ? seg(u, 0.115 + i * 0.025, 0.56 + i * 0.025) : ((t * 0.48 + i / 4) % 1);
      if (q <= 0 || q >= 1) {
        mMesh.visible = false;
        mMesh.position.set(SPOUT_WORLD[0], SPOUT_WORLD[1], SPOUT_WORLD[2]);
        mMesh.scale.setScalar(0.0001);
        return;
      }
      mMesh.visible = true;
      const maxH = gagBurst ? 0.70 : 0.40;
      const drift = gagBurst ? 0.06 : 0.028;
      mMesh.position.set(
        SPOUT_WORLD[0] - q * drift + Math.sin(q * 6 + i * 2.3) * 0.03 + wispJitter[i][0] * q,
        SPOUT_WORLD[1] + 0.015 + q * maxH,
        SPOUT_WORLD[2] + Math.cos(q * 5 + i * 1.3) * 0.026 + wispJitter[i][1] * q
      );
      const rad = (gagBurst ? 0.036 : 0.018) * sizeMul * (0.65 + 1.6 * q);
      mMesh.scale.setScalar(rad);
      mMat.opacity = (gagBurst ? 0.52 : 0.28 * idleW) * Math.sin(Math.PI * q) * (1 - 0.35 * q);
    });

    // Ash dust burst on rollAsh touchdown
    ashDust.forEach(p => {
      if (!active || ts < IMPACT_T || ts >= p.dieT) {
        p.mesh.visible = false;
        p.mesh.position.set(ROLL_START_X, 0.05, ROLL_Z);
        p.mesh.scale.setScalar(0.0001);
        return;
      }
      const elapsedImpact = ts - IMPACT_T;
      const idx = Math.min(ASH_STEPS, Math.max(0, Math.floor(elapsedImpact / ASH_DT)));
      const [fx, fy, fz] = p.frames[idx];
      const fadeQ = seg(ts, p.dieT - 0.18, p.dieT);
      p.mesh.visible = true;
      p.mesh.position.set(fx, fy, fz);
      p.mesh.scale.setScalar(p.baseR * (1 - fadeQ * 0.85));
      p.mat.opacity = 0.55 * (1 - fadeQ);
    });
  });
}
