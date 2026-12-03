import * as THREE from 'three';
import { finishMaterial } from '../surfaces.js';
import {
  setup, group, paint, texture, bevelBox, cyl, rod, wire, bulb, lathe, ring, wear,
  seg, ease, easeOutCubic, easeOutBack, spring, hop, TAU
} from '../workshop.js';

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createHandcart(options = {}) {
  const rand = mulberry32(options.seed ?? 31);
  const { stage, part, finish } = setup('handcart', options);

  // Materials: muted faded blue-grey steel (#5f7480), weathered timber (#a98a63), canvas sacks, muddy rubber
  const frameTex = texture((c, s) => {
    c.fillStyle = '#5f7480';
    c.fillRect(0, 0, s, s);
    // Worn handle grip scuffs & chipped edge rust streaks
    for (let i = 0; i < 42; i++) {
      const x = ((i * 97) % 499) / 499 * s;
      const y = ((i * 193) % 503) / 503 * s;
      c.fillStyle = i % 3 === 0 ? 'rgba(138,76,44,0.45)' : 'rgba(168,162,152,0.38)';
      c.fillRect(x, y, 8 + (i % 4) * 5, 4 + (i % 3) * 3);
    }
    // Concentrated bare steel wear at handle zones
    c.fillStyle = 'rgba(155,152,145,0.34)';
    c.fillRect(0, s * 0.72, s, s * 0.14);
  }, 512);

  const frameMat = finishMaterial(paint('#ffffff', { map: frameTex, flatShading: true }), 'enamel', {
    age: 0.60, fade: 0.16, flatShading: true, metalness: 0.34, normalScale: 0.34
  });
  const ironMat = finishMaterial('#5a554c', 'iron', {
    age: 0.55, fade: 0.14, flatShading: true, metalness: 0.55, normalScale: 0.40
  });

  const tireTex = texture((c, s) => {
    c.fillStyle = '#3a3632';
    c.fillRect(0, 0, s, s);
    for (let i = 0; i < 110; i++) {
      const y = ((i * 131) % 509) / 509 * s;
      const x = ((i * 73) % 499) / 499 * s;
      c.fillStyle = i % 2 ? 'rgba(136,114,88,0.16)' : 'rgba(164,142,110,0.12)';
      c.beginPath();
      c.ellipse(x, y, 10 + (i % 6) * 4, 4 + (i % 3) * 2, 0.2, 0, TAU);
      c.fill();
    }
  }, 512);
  const tireMat = finishMaterial(paint('#ffffff', { map: tireTex, flatShading: false }), 'rubber', {
    age: 0.55, fade: 0.14, flatShading: false, normalScale: 0.28
  });

  // Planks with +/-6% tonal variety
  const plankColors = ['#a1825c', '#aa8b64', '#b1926b', '#a5865f', '#9e7f5a'];
  const plankMats = plankColors.map(col =>
    finishMaterial(col, 'timber', { age: 0.55, fade: 0.16, flatShading: true, normalScale: 0.36 })
  );

  // Burlap sacks: plain + red "백미" stripe texture
  const sackPlainMat = finishMaterial('#cdb98e', 'canvas', {
    age: 0.38, fade: 0.14, flatShading: false, normalScale: 0.26
  });
  const sackPrintTex = texture((c, s) => {
    c.fillStyle = '#cdb98e';
    c.fillRect(0, 0, s, s);
    // Muted red market bands + bold "백미" emblem on front belly
    c.fillStyle = 'rgba(162,56,44,0.78)';
    c.fillRect(0, s * 0.30, s, s * 0.036);
    c.fillRect(0, s * 0.66, s, s * 0.036);
    c.font = `bold ${Math.round(s * 0.14)}px "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = 'rgba(156,50,40,0.82)';
    // The sack lies on its side with v running along its length, so the label is drawn
    // turned 90 degrees to read along the top of the sack.
    for (const x of [0.28, 0.78]) {
      c.save(); c.translate(s * x, s * 0.48); c.rotate(Math.PI / 2);
      c.fillText('백 미', 0, 0);
      c.restore();
    }
  }, 512);
  const sackPrintMat = finishMaterial(paint('#ffffff', { map: sackPrintTex, flatShading: false }), 'canvas', {
    age: 0.36, fade: 0.14, flatShading: false, normalScale: 0.26
  });

  // Wheel & axle dimensions
  const AXLE_Y = 0.275; // wheel d = 0.55m
  const WHEEL_X = 0.475;
  const TIRE_R = 0.240;
  const TIRE_TUBE = 0.042;

  // 1) Wheels (wheelL, wheelR) + axle bar (in wheel axis)
  function buildWheel(name, xPos) {
    const w = part(name, stage, xPos, AXLE_Y, 0);
    const tire = ring(w, TIRE_R, TIRE_TUBE, tireMat, 0, 0, 0, 24, 10);
    tire.rotation.y = Math.PI / 2;
    wear(tire, 0.07);
    const rim = ring(w, 0.205, 0.012, ironMat, 0, 0, 0, 18, 6);
    rim.rotation.y = Math.PI / 2;
    const hub = cyl(w, 0.034, 0.034, 0.072, ironMat, 0, 0, 0, 12);
    hub.rotation.z = Math.PI / 2;
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * TAU;
      const sx = k % 2 ? 0.018 : -0.018;
      rod(w, [sx, Math.sin(a) * 0.025, Math.cos(a) * 0.025], [0, Math.sin(a) * 0.202, Math.cos(a) * 0.202], 0.0055, ironMat, 6);
    }
    return w;
  }
  const wheelL = buildWheel('wheelL', -WHEEL_X);
  const wheelR = buildWheel('wheelR', WHEEL_X);

  // 2) Pivoted cart body around wheel axle (0, AXLE_Y, 0)
  const cart = part('cart', stage, 0, AXLE_Y, 0);
  const bed = part('bed', cart);
  const frame = part('frame', cart);
  const stand = part('stand', cart);
  const load = part('load', cart);

  // Wooden plank bed: 5 floor planks (0.01 m gaps) + 3 side boards (height 0.18 m), front (+Z) open
  const BED_Y = 0.055;
  const BED_LEN = 1.20;
  const BED_W = 0.85;
  const PLANK_W = (BED_W - 0.04) / 5; // 0.162m + 4*0.01m gaps = 0.85m
  for (let i = 0; i < 5; i++) {
    const px = -BED_W / 2 + PLANK_W / 2 + i * (PLANK_W + 0.01);
    const m = bevelBox(bed, PLANK_W, 0.026, BED_LEN, 0.006, plankMats[i], px, BED_Y, 0, 1);
    wear(m, 0.06);
  }
  // Left, right, rear side boards
  // Each side is two planks built lying flat (grain runs along the plank's long axis on the
  // top face) and then stood on edge, so the grain never gets squeezed into zigzags.
  for (const [side, mat] of [[-1, plankMats[1]], [1, plankMats[3]]]) {
    for (const [py, ph] of [[BED_Y + 0.05, 0.088], [BED_Y + 0.141, 0.088]]) {
      const b = bevelBox(bed, ph, 0.024, BED_LEN, 0.005, mat, side * (BED_W / 2 - 0.012), py, 0, 1);
      b.rotation.z = Math.PI / 2;
      wear(b, 0.06);
    }
  }
  for (const py of [BED_Y + 0.05, BED_Y + 0.141]) {
    const b = bevelBox(bed, 0.088, 0.024, BED_W, 0.005, plankMats[0], 0, py, -BED_LEN / 2 + 0.012, 1);
    // local x (plank height) -> up, local y (thickness) -> +z, local z (length) -> x
    b.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(
      new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0)));
    wear(b, 0.06);
  }

  // Steel frame rails, crossbars, handle poles extending forward (+Z to +1.50)
  const HANDLE_TIP_Z = 1.50; // total length ~0.60 + 1.50 = 2.10m
  // Axle bar & leaf bracket under bed
  cyl(frame, 0.016, 0.016, WHEEL_X * 2 + 0.04, ironMat, 0, 0, 0, 12).rotation.z = Math.PI / 2;
  for (const sx of [-1, 1]) {
    const rx = sx * (BED_W / 2 + 0.012);
    // Main longitudinal square-pipe under-rail
    bevelBox(frame, 0.028, 0.028, BED_LEN + 0.04, 0.004, frameMat, rx, BED_Y - 0.022, 0, 1);
    // Upper guardrail outside wooden side board
    rod(frame, [rx, BED_Y + 0.235, -BED_LEN / 2 - 0.01], [rx, BED_Y + 0.235, BED_LEN / 2 - 0.02], 0.013, frameMat, 8);
    // Vertical posts on rear, mid, front
    for (const pz of [-BED_LEN / 2, 0, BED_LEN / 2 - 0.04]) {
      rod(frame, [rx, BED_Y - 0.02, pz], [rx, BED_Y + 0.235, pz], 0.013, frameMat, 8);
    }
    // Pull handle extending from bed front rail (+0.58) inward to +1.50, y=0 at tip
    wire(frame, [
      [rx, BED_Y - 0.022, BED_LEN / 2 - 0.02],
      [sx * 0.36, BED_Y - 0.025, 0.92],
      [sx * 0.31, 0.002, HANDLE_TIP_Z]
    ], 0.015, frameMat, 14, 8);
    // Gusset brace from axle up to under-rail
    rod(frame, [sx * 0.36, 0, 0], [rx, BED_Y - 0.022, 0.16], 0.012, ironMat, 6);
    rod(frame, [sx * 0.36, 0, 0], [rx, BED_Y - 0.022, -0.16], 0.012, ironMat, 6);
  }
  // Crossbars: rear rail, mid rail, front handle crossbar
  bevelBox(frame, BED_W + 0.04, 0.026, 0.026, 0.004, frameMat, 0, BED_Y - 0.022, -BED_LEN / 2, 1);
  bevelBox(frame, BED_W + 0.04, 0.026, 0.026, 0.004, frameMat, 0, BED_Y - 0.022, BED_LEN / 2 - 0.02, 1);
  rod(frame, [-0.36, BED_Y - 0.024, 0.92], [0.36, BED_Y - 0.024, 0.92], 0.012, frameMat, 8);
  // Separate grips project past the brace and dip toward the ground.
  for (const side of [-1, 1]) {
    rod(frame, [side * 0.318, 0.010, HANDLE_TIP_Z - 0.14],
      [side * 0.31, 0.002, HANDLE_TIP_Z], 0.016, frameMat, 8);
  }

  // Rear support legs under bed (short angled rods)
  for (const sx of [-1, 1]) {
    rod(stand, [sx * 0.34, BED_Y - 0.02, -BED_LEN / 2 + 0.05], [sx * 0.34, BED_Y - 0.105, -BED_LEN / 2 + 0.03], 0.013, ironMat, 8);
  }
  rod(stand, [-0.34, BED_Y - 0.085, -BED_LEN / 2 + 0.035], [0.34, BED_Y - 0.085, -BED_LEN / 2 + 0.035], 0.010, ironMat, 6);

  // Helper to build a plump burlap rice sack centered around local y=0 (resting bottom at 0)
  function createRiceSack(parent, mat, x, y, z, ry = 0) {
    const g = group(parent, 'sack_' + parent.children.length, x, y, z);
    g.rotation.y = ry;
    // 20 kg rice sack lying flat like a pillow (0.52 x 0.17 x 0.34 m). The sphere's poles
    // point along x so the printed band wraps over the top of the sack.
    const body = bulb(g, 0.52, 0.17, 0.34, mat, 0, 0.085, 0, 16, 10);
    body.geometry.rotateZ(Math.PI / 2);
    const pos = body.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i), py = pos.getY(i), pz = pos.getZ(i);
      const end = Math.max(0, (Math.abs(px) - 0.62) / 0.38);
      const pinch = 1 - 0.5 * end * end;
      const flat = py < -0.45 ? -0.45 + (py + 0.45) * 0.3 : py;
      // Square the sack off a little so it reads as a filled sack, not a ball.
      const fill = 1 + 0.12 * (1 - Math.abs(px));
      pos.setXYZ(i, px, flat * pinch, pz * pinch * fill);
    }
    body.geometry.computeVertexNormals();
    wear(body, 0.06);
    // Gathered corner ears
    for (const sx of [-1, 1]) bulb(g, 0.05, 0.035, 0.07, mat, sx * 0.262, 0.07, 0, 8, 5);
    return g;
  }

  // 3) Load: 2 main sacks + 1 folded empty sack + 1 gag extraSack (hidden at u=0 & u=1)
  const BED_SURFACE_Y = BED_Y + 0.013;
  const [sack1, sack2] = [[-.19, -.22, .28, .31], [.10, -.31, -.25, .28]].map(([x, z, turn, height], i) => {
    const sack = group(load, 'sack_' + i, x, BED_SURFACE_Y, z);
    sack.rotation.y = turn;
    const body = lathe(sack, [
      [.001, 0], [.094, 0], [.124, .041], [.125, .37 * height],
      [.107, .68 * height], [.065, .82 * height], [.032, .90 * height],
      [.047, .97 * height], [.035, height], [.001, height]
    ], sackPlainMat, 16);
    body.scale.z = .84;
    const vertices = body.geometry.attributes.position;
    for (let i = 0; i < vertices.count; i++) {
      const x = vertices.getX(i), y = vertices.getY(i), z = vertices.getZ(i);
      const angle = Math.atan2(z, x);
      const fold = 1 + (.045 + .14 * (y / height) ** 3) * Math.cos(7 * angle + y * 5);
      vertices.setXYZ(i, x * fold + .027 * (y / height) ** 2, y, z * fold);
    }
    body.geometry.computeVertexNormals();
    ring(sack, .032, .005, sackPlainMat, .022, .9 * height, 0, 12, 5).rotation.x = Math.PI / 2;
    wire(sack, [[.045,.90*height,0],[.065,.88*height,.014],[.070,.79*height,.019]], .004, sackPlainMat, 8, 5);
    wear(body, .04);
    return sack;
  });
  // Folded empty burlap sack in front-right bed
  // Folded empty sack: two soft cloth layers with sagging edges
  const folded = bulb(load, 0.34, 0.03, 0.28, sackPlainMat, 0.12, BED_SURFACE_Y + 0.012, 0.36, 12, 6);
  folded.rotation.y = 0.12;
  wear(folded, 0.06);
  const fold2 = bulb(load, 0.30, 0.024, 0.20, sackPlainMat, 0.10, BED_SURFACE_Y + 0.032, 0.33, 12, 6);
  fold2.rotation.y = -0.1;

  const extraSackY = BED_SURFACE_Y + 0.02;
  const extraSack = part('extraSack', load, -0.01, extraSackY, 0.078);
  createRiceSack(extraSack, sackPrintMat, 0, 0, 0, -0.18);
  extraSack.scale.setScalar(0.0001);
  extraSack.visible = false;

  // 4) Dust clouds bursting on rear impact
  const dust = part('dust', stage);
  const dustPuffs = [];
  for (let i = 0; i < 4; i++) {
    const g = group(dust, 'dust' + i, 0, 0.03, -0.62);
    const m = paint('#bdac8e', { transparent: true, depthWrite: false, opacity: 0.55 });
    for (const [ox, oy, oz, sr] of [[0, 0, 0, 0.09], [0.04, 0.02, 0.02, 0.06], [-0.035, 0.015, -0.02, 0.055]]) {
      bulb(g, sr, sr * 0.6, sr * 0.8, m, ox, oy, oz, 8, 5);
    }
    g.scale.setScalar(0.0001);
    g.visible = false;
    dustPuffs.push([g, m]);
  }

  // Collect exact support vertices from bed, frame, stand in cart-local space to prevent floor penetration
  cart.updateMatrixWorld(true);
  const invCart = cart.matrixWorld.clone().invert();
  const support = [];
  const tmpV = new THREE.Vector3();
  for (const grp of [bed, frame, stand]) {
    grp.traverse(o => {
      if (!o.isMesh) return;
      const p = o.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        tmpV.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).applyMatrix4(invCart);
        support.push(tmpV.clone());
      }
    });
  }

  function lowestLocalY(rx) {
    const c = Math.cos(rx), s = Math.sin(rx);
    let minY = Infinity;
    for (let i = 0; i < support.length; i++) {
      const vy = support[i].y * c - support[i].z * s;
      if (vy < minY) minY = vy;
    }
    return minY;
  }

  // Solve restPitch (>0 tilts +Z handle down onto floor) and maxBackPitch (<0 lifts handles up)
  let lo = 0, hi = 0.40;
  for (let it = 0; it < 28; it++) {
    const mid = (lo + hi) * 0.5;
    if (AXLE_Y + lowestLocalY(mid) > 0.002) lo = mid;
    else hi = mid;
  }
  const REST_PITCH = lo; // ~ +0.185 rad, front handle sits cleanly at y ≈ 0.002m

  let blo = -0.75, bhi = 0;
  for (let it = 0; it < 28; it++) {
    const mid = (blo + bhi) * 0.5;
    if (AXLE_Y + lowestLocalY(mid) > 0.002) bhi = mid;
    else blo = mid;
  }
  const BACK_PITCH = bhi; // rear contact point rests cleanly at y ≈ 0.002m

  const GAG_SEC = 2.8;

  return finish(GAG_SEC, (t, u, active) => {
    if (!active) {
      cart.rotation.x = REST_PITCH;
      cart.position.y = AXLE_Y;
      extraSack.visible = false;
      extraSack.scale.setScalar(0.0001);
      dustPuffs.forEach(([g]) => { g.visible = false; g.scale.setScalar(0.0001); });
      return;
    }

    // 1) Extra sack drops in (0.00-0.40s), hops with others at rear slam (1.05s), vanishes (2.10-2.55s)
    const dropT = seg(u, 0.0, 0.125); // 0..0.35s
    const fadeT = seg(u, 0.75, 0.91);  // 2.10..2.55s
    const extraShow = u > 0.005 && u < 0.91;
    extraSack.visible = extraShow;
    if (extraShow) {
      const yDrop = (1 - dropT * dropT) * 0.85;
      const landSq = 0.10 * hop(seg(u, 0.118, 0.150));
      const slamHop = 0.055 * hop(seg(u, 0.375, 0.455));
      const shrink = 1 - ease(fadeT);
      extraSack.position.y = extraSackY + yDrop + slamHop;
      extraSack.scale.set(
        shrink * (1 + landSq * 0.5),
        shrink * (1 - landSq),
        shrink * (1 + landSq * 0.5)
      );
    } else {
      extraSack.scale.setScalar(0.0001);
    }

    // Main sacks hop on rear slam (1.05s)
    const mainHop = 0.05 * hop(seg(u, 0.375, 0.455));
    sack1.position.y = BED_SURFACE_Y + mainHop;
    sack2.position.y = BED_SURFACE_Y + mainHop * 0.88;

    // 2) Cart pitch: anticipation forward dip (0.40-0.55s -> u 0.143..0.196), backward surge (0.55-1.20s -> u 0.196..0.429),
    //    spring oscillation (1.20-2.10s -> u 0.429..0.750), smooth return + touchdown squash (2.10-2.66s -> u 0.750..0.950)
    const dip = 0.03 * hop(seg(u, 0.143, 0.196));
    const liftUp = easeOutBack(seg(u, 0.196, 0.429), 1.35);
    const osc = u > 0.429 && u < 0.750 ? Math.sin(TAU * 2.2 * seg(u, 0.429, 0.750)) * Math.exp(-3.4 * seg(u, 0.429, 0.750)) * 0.09 : 0;
    const ret = ease(seg(u, 0.750, 0.945));
    const backAmt = Math.max(0, Math.min(1.06, liftUp * (1 - ret) + osc));
    let pitch = REST_PITCH + dip + (BACK_PITCH - REST_PITCH) * backAmt;

    // 3) Squash on rear slam (~1.05s -> u 0.375..0.405) & handle return touchdown (~2.60s -> u 0.925..0.955)
    const rearSq = 0.04 * hop(seg(u, 0.375, 0.405));
    const frontSq = 0.035 * hop(seg(u, 0.925, 0.955));
    const sy = 1 - rearSq - frontSq;
    const sxz = 1 + (rearSq + frontSq) * 0.5;
    cart.scale.set(sxz, sy, sxz);

    // Clamp pitch and lift cart.y dynamically so no vertex ever penetrates y < 0.001
    if (pitch < BACK_PITCH) pitch = BACK_PITCH;
    cart.rotation.x = pitch;
    const minYAfter = lowestLocalY(pitch) * sy;
    cart.position.y = Math.max(AXLE_Y, 0.002 - minYAfter);

    // Subtle wheel roll matching tilt
    const wheelSpin = -0.15 * backAmt;
    wheelL.rotation.x = wheelSpin;
    wheelR.rotation.x = wheelSpin;

    // 4) Dust puffs at rear impact (~1.05s -> u 0.375..0.58)
    dustPuffs.forEach(([g, m], i) => {
      const q = seg(u, 0.375 + i * 0.01, 0.56 + i * 0.01);
      g.visible = q > 0 && q < 1;
      if (!g.visible) return;
      const side = (i - 1.5) * 0.16;
      g.position.set(side + (i % 2 ? 0.06 : -0.06) * q, 0.035 + 0.09 * q, -0.60 - 0.14 * q);
      g.scale.setScalar(0.55 + q * 1.15);
      m.opacity = 0.55 * (1 - q);
    });
  });
}
