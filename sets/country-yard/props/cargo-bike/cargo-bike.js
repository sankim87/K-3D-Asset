import * as THREE from 'three';
import { finishMaterial } from '../surfaces.js';
import {
  setup, group, paint, texture, box, bevelBox, cyl, rod, wire, bulb, ring, wear,
  seg, ease, easeOutCubic, easeOutBack, spring, hop, TAU
} from '../workshop.js';

export function createCargoBike(options = {}) {
  const { stage, part, finish } = setup('cargo-bike', options);

  // Materials: weathered black steel frame (#2d2b29, age 0.6), dark iron rack/stand (#34312d),
  // CB1: dark burgundy saddle (#6b2e2c, fade 0.2, age 0.45) & subtle narrow guard stripe,
  // CB2: darkened chrome handlebar (#8e8a82, metalness 0.7), CB3: darker rims/spokes (#7d7a73) & chunky black tires.
  const frameTex = texture((c, s) => {
    c.fillStyle = '#2d2b29';
    c.fillRect(0, 0, s, s);
    for (let i = 0; i < 48; i++) {
      const x = ((i * 101) % 499) / 499 * s;
      const y = ((i * 179) % 503) / 503 * s;
      c.fillStyle = i % 3 === 0 ? 'rgba(142,78,42,0.58)' : 'rgba(138,136,128,0.44)';
      c.fillRect(x, y, 7 + (i % 5) * 4, 4 + (i % 3) * 3);
    }
    const grime = c.createLinearGradient(0, s * 0.76, 0, s);
    grime.addColorStop(0, 'rgba(128,108,82,0)');
    grime.addColorStop(1, 'rgba(124,104,78,0.52)');
    c.fillStyle = grime;
    c.fillRect(0, s * 0.76, s, s * 0.24);
  }, 512);
  const frameMat = finishMaterial(paint('#ffffff', { map: frameTex, flatShading: true }), 'enamel', {
    age: 0.60, fade: 0.14, flatShading: true, metalness: 0.36, normalScale: 0.30
  });

  // CB1: Chain guard texture with muted dark burgundy (#6b2e2c) stripe at half width
  const guardTex = texture((c, s) => {
    c.fillStyle = '#2d2b29';
    c.fillRect(0, 0, s, s);
    c.fillStyle = '#6b2e2c';
    c.fillRect(0, s * 0.30, s, s * 0.07);
    c.fillRect(0, s * 0.63, s, s * 0.07);
    c.fillStyle = 'rgba(204,188,158,0.34)';
    c.fillRect(0, s * 0.48, s, s * 0.03);
    for (let i = 0; i < 24; i++) {
      const x = ((i * 131) % 499) / 499 * s;
      const y = ((i * 67) % 499) / 499 * s;
      c.fillStyle = 'rgba(136,78,44,0.42)';
      c.fillRect(x, y, 9, 5);
    }
  }, 512);
  const guardMat = finishMaterial(paint('#ffffff', { map: guardTex, flatShading: true }), 'enamel', {
    age: 0.52, fade: 0.18, flatShading: true, metalness: 0.32, normalScale: 0.26
  });

  // CB4: Black iron rack (#34312d) + general dark iron kickstand
  const rackMat = finishMaterial('#34312d', 'iron', {
    age: 0.48, fade: 0.12, flatShading: true, metalness: 0.50, normalScale: 0.36
  });
  const ironMat = finishMaterial('#423f3a', 'iron', {
    age: 0.58, fade: 0.14, flatShading: true, metalness: 0.52, normalScale: 0.36
  });
  // CB2: Darkened chrome handlebar & fork crown (#8e8a82, metalness 0.70)
  const chromeMat = finishMaterial('#8e8a82', 'zinc', {
    age: 0.34, fade: 0.10, flatShading: true, metalness: 0.70, normalScale: 0.22
  });
  // CB3: Darker metallic silver rims, hubs & spokes (#7d7a73)
  const rimMat = finishMaterial('#7d7a73', 'zinc', {
    age: 0.32, fade: 0.10, flatShading: true, metalness: 0.62, normalScale: 0.22
  });

  // CB3: Bold black tire sidewall with muted dust grime
  const tireTex = texture((c, s) => {
    c.fillStyle = '#272522';
    c.fillRect(0, 0, s, s);
    for (let i = 0; i < 85; i++) {
      const x = ((i * 83) % 499) / 499 * s;
      const y = ((i * 139) % 509) / 509 * s;
      c.fillStyle = i % 2 ? 'rgba(130,108,84,0.18)' : 'rgba(148,128,100,0.12)';
      c.beginPath();
      c.ellipse(x, y, 10 + (i % 5) * 4, 4 + (i % 3) * 2, 0.25, 0, TAU);
      c.fill();
    }
  }, 512);
  const tireMat = finishMaterial(paint('#ffffff', { map: tireTex, flatShading: false }), 'rubber', {
    age: 0.48, fade: 0.12, flatShading: false, normalScale: 0.26
  });
  const rubberMat = finishMaterial('#2a2825', 'rubber', {
    age: 0.32, fade: 0.10, flatShading: false, normalScale: 0.24
  });
  // CB1: Dark aged burgundy leather saddle (#6b2e2c, fade 0.20, age 0.45)
  const saddleMat = finishMaterial('#6b2e2c', 'rubber', {
    age: 0.45, fade: 0.20, flatShading: false, normalScale: 0.28
  });

  // CB5: White makgeolli jugs with prominent red "막걸리" (~40% jug wall height) + subtle ribbing
  const jugPlainMat = finishMaterial('#e8e2d2', 'bakelite', {
    age: 0.34, fade: 0.12, flatShading: true, normalScale: 0.22
  });
  const jugLabelTex = texture((c, s) => {
    c.fillStyle = '#e8e2d2';
    c.fillRect(0, 0, s, s);
    const gr = c.createLinearGradient(0, s * 0.78, 0, s);
    gr.addColorStop(0, 'rgba(138,118,90,0)');
    gr.addColorStop(1, 'rgba(138,118,90,0.34)');
    c.fillStyle = gr;
    c.fillRect(0, s * 0.78, s, s * 0.22);
    // Bold crimson "막걸리" sized ~40% of jug side wall height
    c.save();
    c.fillStyle = 'rgba(168,38,30,0.92)';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'bold 148px "AppleMyungjo", "Batang", "Malgun Gothic", serif';
    c.translate(s * 0.50, s * 0.50);
    c.scale(0.86, 1.12);
    c.rotate(-0.03);
    c.fillText('막걸리', 0, 0);
    c.restore();
  }, 512);
  const jugLabelMat = finishMaterial(paint('#ffffff', { map: jugLabelTex, flatShading: true }), 'bakelite', {
    age: 0.32, fade: 0.12, flatShading: true, normalScale: 0.22
  });
  const jugCapRedMat = finishMaterial('#6b2e2c', 'bakelite', {
    age: 0.35, fade: 0.16, flatShading: true, normalScale: 0.18
  });

  // Dimensions: +X is front wheel; wheel diameter = 0.71 m (R = 0.355 m), total length <= 1.85 m
  const WHEEL_R = 0.355;
  const TIRE_TUBE = 0.022; // CB3: thicker black tire cross-section
  const TIRE_R = WHEEL_R - TIRE_TUBE; // 0.333 m
  const AXLE_FX = 0.57;
  const AXLE_RX = -0.57;
  const WHEEL_BASE = AXLE_FX - AXLE_RX;
  const REST_LIFT = 0.020;
  const REST_PITCH_Z = -Math.atan2(REST_LIFT, WHEEL_BASE);

  // CB3: Build 28-inch wheel with chunky black tire, darkened silver rimMat, hub, and 18 spokes
  function buildWheel(name, parent, x, y, z) {
    const w = part(name, parent, x, y, z);
    const tire = ring(w, TIRE_R, TIRE_TUBE, tireMat, 0, 0, 0, 20, 7);
    wear(tire, 0.06);
    ring(w, TIRE_R - 0.022, 0.009, rimMat, 0, 0, 0, 18, 5);
    const hub = cyl(w, 0.020, 0.020, 0.072, rimMat, 0, 0, 0, 10);
    hub.rotation.x = Math.PI / 2;
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * TAU;
      const sz = k % 2 ? 0.022 : -0.022;
      rod(w, [Math.cos(a) * 0.018, Math.sin(a) * 0.018, sz], [Math.cos(a) * (TIRE_R - 0.024), Math.sin(a) * (TIRE_R - 0.024), 0], 0.0026, rimMat, 5);
    }
    return w;
  }

  function buildMudguard(parent, cx, cy, startAng, endAng, mat) {
    const pts = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const a = startAng + (endAng - startAng) * (i / steps);
      pts.push([cx + Math.cos(a) * (WHEEL_R + 0.022), cy + Math.sin(a) * (WHEEL_R + 0.022), 0]);
    }
    const mg = wire(parent, pts, 0.022, mat, 10, 5);
    mg.scale.z = 1.15;
    wear(mg, 0.06);
    for (const sz of [-0.044, 0.044]) {
      const endPt = pts[0];
      rod(parent, [cx, cy, sz], [endPt[0], endPt[1], sz * 0.55], 0.004, rimMat, 5);
    }
  }

  // 1) Bike pivot group at floor midpoint (y=0)
  const bike = part('bike', stage, 0, 0, 0);

  // 2) Diamond frame, enclosed chain guard, stays, mudguard
  const frame = part('frame', bike);
  const BB = [-0.06, 0.315, 0];
  const SEAT_TOP = [-0.24, 0.79, 0];
  const HEAD_BOT = [0.39, 0.59, 0];
  const HEAD_TOP = [0.34, 0.81, 0];

  wear(rod(frame, BB, SEAT_TOP, 0.018, frameMat, 8), 0.06);
  wear(rod(frame, BB, HEAD_BOT, 0.020, frameMat, 8), 0.06);
  wear(rod(frame, [-0.225, 0.75, 0], [0.35, 0.77, 0], 0.017, frameMat, 8), 0.06);
  wear(rod(frame, [-0.205, 0.67, 0], [0.37, 0.68, 0], 0.015, frameMat, 8), 0.06);
  wear(rod(frame, HEAD_BOT, HEAD_TOP, 0.023, frameMat, 10), 0.06);
  const bbCyl = cyl(frame, 0.028, 0.028, 0.085, frameMat, BB[0], BB[1], 0, 10);
  bbCyl.rotation.x = Math.PI / 2;
  for (const sz of [-0.056, 0.056]) {
    rod(frame, [BB[0], BB[1], sz * 0.65], [AXLE_RX, WHEEL_R, sz], 0.012, frameMat, 6);
    rod(frame, [-0.22, 0.74, sz * 0.35], [AXLE_RX, WHEEL_R, sz], 0.011, frameMat, 6);
  }
  const guardBar = bevelBox(frame, 0.54, 0.135, 0.036, 0.008, guardMat, -0.31, 0.335, 0.052, 1);
  guardBar.rotation.z = -0.075;
  wear(guardBar, 0.06);
  const guardFront = cyl(frame, 0.095, 0.095, 0.038, frameMat, BB[0], BB[1], 0.052, 14);
  guardFront.rotation.x = Math.PI / 2;
  ring(frame, 0.072, 0.004, saddleMat, BB[0], BB[1], 0.070, 14, 4);
  const guardRear = cyl(frame, 0.052, 0.052, 0.036, frameMat, AXLE_RX, WHEEL_R, 0.052, 12);
  guardRear.rotation.x = Math.PI / 2;

  buildMudguard(frame, AXLE_RX, WHEEL_R, Math.PI * 0.15, Math.PI * 1.04, frameMat);

  // 3) Rear wheel
  const wheelR = buildWheel('wheelR', frame, AXLE_RX, WHEEL_R, 0);

  // 4) CB4: Compact black iron slatted rack (rear edge <= 0.25 m behind rear axle -> -0.80 m) with 5 longitudinal slats
  const RACK_Y = 0.755;
  const RACK_X = -0.55; // rack spans [-0.80 .. -0.30]; rear overhang behind axle (-0.57) is 0.23 m <= 0.25 m
  const rack = part('rack', frame, RACK_X, RACK_Y, 0);
  // Outer perimeter rails (black iron)
  for (const sz of [-0.18, 0.18]) {
    bevelBox(rack, 0.50, 0.020, 0.022, 0.004, rackMat, 0, 0, sz, 1);
  }
  for (const sx of [-0.24, 0, 0.24]) {
    bevelBox(rack, 0.022, 0.018, 0.36, 0.003, rackMat, sx, 0, 0, 1);
  }
  // 5 visible longitudinal slats running along X inside grid
  for (const sz of [-0.128, -0.064, 0, 0.064, 0.128]) {
    box(rack, 0.48, 0.012, 0.018, rackMat, 0, 0.003, sz);
  }
  // Front stop lip + 4 struts down to stays & rear axle
  bevelBox(rack, 0.018, 0.052, 0.36, 0.003, rackMat, 0.245, 0.026, 0, 1);
  for (const sz of [-1, 1]) {
    rod(rack, [0.09, -0.008, sz * 0.145], [AXLE_RX - RACK_X, WHEEL_R - RACK_Y, sz * 0.062], 0.010, rackMat, 6);
    rod(rack, [-0.15, -0.008, sz * 0.145], [AXLE_RX - RACK_X, WHEEL_R - RACK_Y, sz * 0.062], 0.010, rackMat, 6);
    rod(rack, [0.22, -0.005, sz * 0.10], [-0.22 - RACK_X, 0.74 - RACK_Y, sz * 0.025], 0.009, rackMat, 6);
  }

  // 5) CB5: Load — 2 ribbed plastic makgeolli jugs with clear top handle loop, large red "막걸리", ±0.06 rad twist
  const load = part('load', rack, 0, 0.012, 0);
  function buildJug(parent, name, x, z, bodyMat, capMat, rotY) {
    const g = group(parent, name, x, 0, z);
    g.rotation.y = rotY;
    // Beveled jug body (0.22 x 0.22 x 0.15 m)
    wear(bevelBox(g, 0.22, 0.215, 0.150, 0.022, bodyMat, 0, 0.108, 0, 1), 0.05);
    // 2 horizontal molded rib bands around jug waist
    for (const ry of [0.072, 0.144]) {
      bevelBox(g, 0.226, 0.014, 0.156, 0.004, bodyMat, 0, ry, 0, 1);
    }
    // Asymmetric stepped shoulder leaving open space under handle arch on -X half
    bevelBox(g, 0.11, 0.042, 0.122, 0.012, bodyMat, 0.045, 0.226, 0, 1);
    // Molded arched carry handle loop with clear finger hole
    wire(g, [
      [-0.082, 0.205, 0],
      [-0.080, 0.278, 0],
      [-0.022, 0.290, 0],
      [0.015, 0.242, 0]
    ], 0.013, bodyMat, 12, 6);
    // Neck & threaded cap on +X shoulder
    cyl(g, 0.022, 0.024, 0.032, bodyMat, 0.058, 0.262, 0, 10);
    cyl(g, 0.026, 0.026, 0.024, capMat, 0.058, 0.286, 0, 10);
    return g;
  }
  const jugLeft = buildJug(load, 'jugLeft', 0.0, -0.090, jugPlainMat, jugPlainMat, 0.06);
  const jugRight = buildJug(load, 'jugRight', 0.0, 0.090, jugLabelMat, jugCapRedMat, -0.06);

  const strap1 = wire(load, [
    [0.06, -0.012, -0.185], [0.06, 0.14, -0.172], [0.06, 0.260, -0.09],
    [0.06, 0.260, 0.09], [0.06, 0.14, 0.172], [0.06, -0.012, 0.185]
  ], 0.0065, rubberMat, 16, 5);
  const strap2 = wire(load, [
    [-0.05, -0.012, -0.185], [-0.05, 0.14, -0.172], [-0.05, 0.260, -0.09],
    [-0.05, 0.260, 0.09], [-0.05, 0.14, 0.172], [-0.05, -0.012, 0.185]
  ], 0.0065, rubberMat, 16, 5);

  // 6) Steering assembly
  const STEER_ORIGIN = [0.365, 0.70, 0];
  const steer = part('steer', frame, STEER_ORIGIN[0], STEER_ORIGIN[1], STEER_ORIGIN[2]);
  const FX_LOC = AXLE_FX - STEER_ORIGIN[0];
  const FY_LOC = WHEEL_R - STEER_ORIGIN[1];
  bevelBox(steer, 0.044, 0.030, 0.118, 0.005, chromeMat, 0.032, -0.098, 0, 1);
  for (const sz of [-0.052, 0.052]) {
    wire(steer, [
      [0.032, -0.10, sz],
      [0.105, -0.22, sz * 1.04],
      [FX_LOC, FY_LOC, sz]
    ], 0.012, frameMat, 10, 6);
  }
  buildMudguard(steer, FX_LOC, FY_LOC, Math.PI * 0.18, Math.PI * 1.02, frameMat);
  const wheelF = buildWheel('wheelF', steer, FX_LOC, FY_LOC, 0);

  // CB2: Darkened chrome stem + handlebar + prominent 0.12 m black rubber grips (#2a2825)
  rod(steer, [-0.015, 0.09, 0], [-0.055, 0.32, 0], 0.014, chromeMat, 8);
  rod(steer, [-0.055, 0.32, 0], [-0.025, 0.34, 0], 0.016, chromeMat, 8);
  wire(steer, [
    [-0.14, 0.39, -0.30], [-0.07, 0.39, -0.22], [-0.025, 0.34, -0.09],
    [-0.025, 0.34, 0],
    [-0.025, 0.34, 0.09], [-0.07, 0.39, 0.22], [-0.14, 0.39, 0.30]
  ], 0.011, chromeMat, 18, 6);
  for (const sz of [-1, 1]) {
    // Grip length = hypot(0.090, 0.080) = 0.1204 m (~0.12 m)
    rod(steer, [-0.082, 0.39, sz * 0.232], [-0.172, 0.39, sz * 0.312], 0.018, rubberMat, 10);
    rod(steer, [-0.075, 0.375, sz * 0.22], [-0.125, 0.335, sz * 0.285], 0.0055, chromeMat, 5);
  }

  // 7) Chrome bell + CB6 small sound wave rings (max diameter 0.12 m during 0.00-0.35s)
  const BELL_POS = [-0.055, 0.405, 0.18];
  const bell = part('bell', steer, BELL_POS[0], BELL_POS[1], BELL_POS[2]);
  cyl(bell, 0.024, 0.026, 0.012, ironMat, 0, 0, 0, 12);
  const bellDome = bulb(bell, 0.056, 0.036, 0.056, chromeMat, 0, 0.014, 0, 12, 6);
  const bellLever = group(bell, 'bellLever', 0.016, 0.002, 0.016);
  rod(bellLever, [0, 0, 0], [0.020, 0.004, 0.024], 0.004, chromeMat, 5);

  const bellRings = [];
  for (let i = 0; i < 2; i++) {
    const rm = paint('#e8dec4', { transparent: true, opacity: 0, depthWrite: false });
    const rMesh = ring(bell, 0.022, 0.0022, rm, 0, 0.032, 0.035, 16, 5);
    rMesh.castShadow = false;
    rMesh.visible = false;
    rMesh.scale.setScalar(0.0001);
    bellRings.push([rMesh, rm, i]);
  }

  // 8) CB1: Dark aged burgundy leather saddle + rear springs
  const saddle = part('saddle', frame, -0.25, 0.85, 0);
  rod(saddle, [0.01, -0.07, 0], [-0.01, 0.02, 0], 0.013, chromeMat, 8);
  const seatBulb = bulb(saddle, 0.28, 0.075, 0.20, saddleMat, -0.01, 0.048, 0, 14, 8);
  const sp = seatBulb.geometry.attributes.position;
  for (let i = 0; i < sp.count; i++) {
    const px = sp.getX(i), py = sp.getY(i), pz = sp.getZ(i);
    const nose = Math.max(0, px);
    const zScale = 1 - 0.56 * nose;
    const yFlat = py > 0 ? py * 0.72 + 0.14 * Math.max(0, -px) : py * 0.65;
    sp.setXYZ(i, px, yFlat, pz * zScale);
  }
  seatBulb.geometry.computeVertexNormals();
  wear(seatBulb, 0.06);
  for (const sz of [-0.052, 0.052]) {
    cyl(saddle, 0.016, 0.018, 0.048, ironMat, -0.085, 0.010, sz, 8);
  }

  // 9) Crank, chainring, arms & 2 pedals
  const crank = part('crank', frame, BB[0], BB[1], 0);
  const ringDisc = cyl(crank, 0.078, 0.078, 0.010, ironMat, 0, 0, 0.046, 14);
  ringDisc.rotation.x = Math.PI / 2;
  rod(crank, [0, 0, 0.068], [0.02, -0.155, 0.076], 0.010, chromeMat, 6);
  bevelBox(crank, 0.092, 0.024, 0.068, 0.004, rubberMat, 0.02, -0.155, 0.125, 1);
  rod(crank, [0, 0, -0.068], [-0.02, 0.155, -0.076], 0.010, chromeMat, 6);
  bevelBox(crank, 0.092, 0.024, 0.068, 0.004, rubberMat, -0.02, 0.155, -0.125, 1);

  // 10) Heavy double U-kickstand
  const STAND_HINGE_Y = 0.33;
  const stand = part('stand', frame, AXLE_RX, STAND_HINGE_Y, 0);
  const FOOT_Y = -0.350;
  for (const sz of [-1, 1]) {
    rod(stand, [0, 0, sz * 0.075], [-0.045, FOOT_Y, sz * 0.145], 0.010, ironMat, 6);
    rod(stand, [-0.045, FOOT_Y, sz * 0.145], [0.015, FOOT_Y, sz * 0.145], 0.010, ironMat, 6);
  }
  rod(stand, [-0.045, FOOT_Y, -0.145], [-0.045, FOOT_Y, 0.145], 0.010, ironMat, 6);
  rod(stand, [-0.018, -0.18, -0.11], [-0.018, -0.18, 0.11], 0.008, ironMat, 6);

  const GAG_SEC = 2.8;

  const wheelProbe = new THREE.Vector3();
  const groundMeshes = [];
  for (const grp of [wheelF, wheelR, stand]) {
    grp.traverse(o => { if (o.isMesh) groundMeshes.push(o); });
  }
  function clampBikeAboveGround() {
    bike.updateMatrixWorld(true);
    let minY = Infinity;
    for (let m = 0; m < groundMeshes.length; m++) {
      const mesh = groundMeshes[m];
      const pos = mesh.geometry.attributes.position;
      const mw = mesh.matrixWorld;
      for (let i = 0; i < pos.count; i++) {
        const y = wheelProbe.fromBufferAttribute(pos, i).applyMatrix4(mw).y;
        if (y < minY) minY = y;
      }
    }
    if (minY < 0.001) bike.position.y += (0.001 - minY);
  }

  return finish(GAG_SEC, (t, u, active, idleWeight = 1) => {
    const idleW = active ? idleWeight : 1;
    const ts = u * GAG_SEC;

    // Idle: subtle 0.02 rad handlebar twitch every 5.2s, multiplied by idleWeight
    const idleCycle = t > 0 ? t % 5.2 : 0;
    const idleTwitch = idleW > 0 && idleCycle > 4.92 && idleCycle < 5.14
      ? 0.02 * idleW * hop(seg(idleCycle, 4.92, 5.14))
      : 0;

    if (!active) {
      bike.position.set(0, REST_LIFT * 0.5, 0);
      bike.rotation.set(0, 0, REST_PITCH_Z);
      steer.rotation.y = idleTwitch;
      bellRings.forEach(([rMesh, rMat]) => {
        rMesh.visible = false;
        rMesh.position.set(0, 0.032, 0.035);
        rMesh.scale.setScalar(0.0001);
        rMat.opacity = 0;
      });
      return;
    }

    // 1) Anticipation (0.00-0.35s): bell lever flicks twice, dome vibrates, 2 small sound rings, jugs jitter
    const flick = hop(seg(ts, 0.04, 0.15)) + hop(seg(ts, 0.18, 0.30));
    bellLever.rotation.y = -0.55 * flick;
    const bellEnv = ease(seg(ts, 0.04, 0.10)) * (1 - ease(seg(ts, 0.26, 0.40)));
    bellDome.position.set(0.004 * bellEnv * Math.sin(ts * 110), 0.014 + 0.003 * bellEnv * Math.cos(ts * 95), 0);
    const loadJitter = 0.01 * (hop(seg(ts, 0.08, 0.20)) + 0.7 * hop(seg(ts, 0.22, 0.34)));

    // CB6: 2 small sound rings expanding to diameter 0.12 m during 0.00-0.35s
    bellRings.forEach(([rMesh, rMat, idx]) => {
      const startT = idx === 0 ? 0.03 : 0.15;
      const endT = idx === 0 ? 0.23 : 0.35;
      const q = seg(ts, startT, endT);
      if (q <= 0 || q >= 1 || ts >= 0.35) {
        rMesh.visible = false;
        rMesh.position.set(0, 0.032, 0.035);
        rMesh.scale.setScalar(0.0001);
        rMat.opacity = 0;
        return;
      }
      rMesh.visible = true;
      rMesh.position.set(0, 0.032 + q * 0.03, 0.035 + q * 0.09);
      // base diameter 0.044; scale 2.72 reaches diameter ~0.12 m
      rMesh.scale.setScalar(0.65 + q * 2.07);
      rMat.opacity = 0.68 * (1 - q);
    });

    // 2) Kickstand retracts (0.35-0.55s) -> stays folded -> deploys back (2.10-2.45s)
    const standFold = easeOutCubic(seg(ts, 0.35, 0.55));
    const standDown = easeOutCubic(seg(ts, 2.10, 2.45));
    const foldedAmt = standFold * (1 - standDown);
    stand.rotation.z = -1.40 * foldedAmt;

    const levelPitch = REST_PITCH_Z * (1 - foldedAmt);
    const baseLift = (REST_LIFT * 0.5) * (1 - foldedAmt);

    const sq1 = 0.035 * hop(seg(ts, 0.50, 0.59));
    const sq2 = 0.035 * hop(seg(ts, 2.38, 2.48));
    const sq = sq1 + sq2;
    bike.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5);

    // 3) Main lean & damped spring rebound
    let lean = 0;
    if (ts >= 0.55 && ts < 1.25) {
      lean = 0.38 * easeOutBack(seg(ts, 0.55, 1.25), 1.35);
    } else if (ts >= 1.25 && ts < 2.12) {
      const q = seg(ts, 1.25, 2.12);
      lean = 0.38 * spring(q, 1.85, 3.6) * (1 - ease(seg(q, 0.78, 1.0)));
    }

    // 4) Handlebar steer into lean
    let steerAng = idleTwitch;
    if (ts >= 0.55 && ts < 1.25) {
      steerAng += -0.50 * easeOutBack(seg(ts, 0.55, 1.25), 1.2);
    } else if (ts >= 1.25 && ts < 2.12) {
      const q = seg(ts, 1.25, 2.12);
      steerAng += -0.50 * spring(q, 1.85, 3.8) * (1 - ease(seg(q, 0.78, 1.0)));
    }
    steer.rotation.y = steerAng;

    // 5) Forward roll (+0.15 m along +X during 0.55-1.25s) & return
    const rollFwd = easeOutCubic(seg(ts, 0.55, 1.25));
    const rollBack = ease(seg(ts, 2.45, 2.62));
    const dx = 0.15 * rollFwd * (1 - rollBack);
    const wheelRotZ = -dx / WHEEL_R;
    wheelF.rotation.z = wheelRotZ;
    wheelR.rotation.z = wheelRotZ;

    // 6) CB5: Judder + sliding jug on leaning side while preserving ±0.06 rad opposite twist
    const jugSlide = 0.06 * hop(seg(ts, 0.76, 1.28));
    jugRight.position.set(0.0, loadJitter, 0.090 + jugSlide);
    jugRight.rotation.x = 0.16 * (jugSlide / 0.06);
    jugLeft.position.set(0.0, loadJitter * 0.8, -0.090 + jugSlide * 0.22);
    const bandS = 1 + (jugSlide / 0.37) * 0.45;
    strap1.scale.z = bandS;
    strap2.scale.z = bandS;

    bike.rotation.set(lean, 0, levelPitch);
    bike.position.set(dx, baseLift, 0);
    clampBikeAboveGround();
  });
}
