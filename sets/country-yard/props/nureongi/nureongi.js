import * as THREE from 'three';
import { finishMaterial } from '../surfaces.js';
import {
  setup, group, paint, texture, box, bevelBox, cyl, lathe, rod, bulb, ring, wear,
  seg, ease, easeOutCubic, easeOutBack, spring, hop, wave, TAU
} from '../workshop.js';

export function createNureongi(options = {}) {
  const { stage, part, finish } = setup('nureongi', options);

  // Materials: weathered timber planks (±6% shades), rusty tin roof, faceted ochre nureongi fur,
  // darker back/ear/tail fur, lighter cream muzzle/chest/paws, red textile collar, iron chain, dented aluminum bowl.
  const woodColors = ['#9c7c57', '#a6855e', '#92734e', '#ad8c64', '#977853', '#a1805a'];
  const woodMats = woodColors.map(col =>
    finishMaterial(col, 'timber', { age: 0.55, fade: 0.16, flatShading: true, normalScale: 0.34 })
  );
  const darkWoodMat = finishMaterial('#695038', 'timber', {
    age: 0.60, fade: 0.16, flatShading: true, normalScale: 0.36
  });
  const roofTex = texture((c, s) => {
    c.fillStyle = '#969c9f';
    c.fillRect(0, 0, s, s);
    for (let i = 0; i < 6; i++) {
      c.fillStyle = 'rgba(65,68,70,0.22)';
      c.fillRect(0, (i / 6) * s, s, 6);
    }
    for (let i = 0; i < 24; i++) {
      const x = ((i * 89) % 499) / 499 * s;
      const y = ((i * 157) % 503) / 503 * s;
      c.fillStyle = i % 2 ? 'rgba(138,76,42,0.48)' : 'rgba(116,66,38,0.34)';
      c.fillRect(x, y, 16 + (i % 5) * 8, 8 + (i % 3) * 6);
    }
  }, 512);
  const roofMat = finishMaterial(paint('#ffffff', { map: roofTex, flatShading: true }), 'zinc', {
    age: 0.60, fade: 0.14, flatShading: true, metalness: 0.56, normalScale: 0.34
  });

  const signTex = texture((c, s) => {
    c.fillStyle = '#b49269';
    c.fillRect(0, 0, s, s);
    c.fillStyle = 'rgba(84,58,34,0.32)';
    for (let y = 0; y < s; y += 22) c.fillRect(0, y, s, 3);
    c.save();
    c.fillStyle = '#2d231b';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.translate(s * 0.50, s * 0.52);
    c.rotate(-0.04);
    c.scale(0.65, 1.35);
    c.font = 'bold 116px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    c.fillText('누렁이', 0, 0);
    c.restore();
  }, 256);
  const nameMat = finishMaterial(paint('#ffffff', { map: signTex, flatShading: true }), 'timber', {
    age: 0.45, fade: 0.14, flatShading: true, normalScale: 0.24
  });

  // Faceted low-poly fur materials (#c99a55 ochre accent, darker #b5853f, lighter #e3c99a)
  const furMainMat = finishMaterial('#c99a55', 'canvas', {
    age: 0.18, fade: 0.12, flatShading: true, normalScale: 0.18
  });
  const furDarkMat = finishMaterial('#b5853f', 'canvas', {
    age: 0.18, fade: 0.12, flatShading: true, normalScale: 0.18
  });
  const furCreamMat = finishMaterial('#e3c99a', 'canvas', {
    age: 0.12, fade: 0.10, flatShading: true, normalScale: 0.16
  });
  const eyeMat = paint('#1e1916', { roughness: 0.25, flatShading: true });
  const highlightMat = paint('#f7f4ec', { emissive: '#ffffff', emissiveIntensity: 0.25 });
  const noseMat = paint('#241e1a', { roughness: 0.35, flatShading: true });
  const mouthPinkMat = paint('#c9827a', { roughness: 0.72, flatShading: true });
  const collarMat = finishMaterial('#9e3b32', 'textile', {
    age: 0.35, fade: 0.14, flatShading: true, normalScale: 0.22
  });
  const ironMat = finishMaterial('#524d46', 'iron', {
    age: 0.58, fade: 0.14, flatShading: true, metalness: 0.56, normalScale: 0.36
  });
  const bowlMat = finishMaterial('#b9b3a4', 'zinc', {
    age: 0.50, fade: 0.14, flatShading: true, metalness: 0.62, normalScale: 0.28
  });
  const riceMat = paint('#f0eadb', { roughness: 0.62, flatShading: true });
  const strawMat = paint('#d4b45c', { roughness: 0.88, flatShading: true });

  // 1) Wooden doghouse (width 0.70, depth 0.80, ridge height 0.72; anchored at (-0.24, 0, -0.06))
  const HX = -0.24;
  const HZ = -0.06;
  const house = part('house', stage, HX, 0, HZ);

  // Dark floor platform + base skids
  for (const sx of [-0.30, 0.30]) {
    box(house, 0.045, 0.04, 0.76, darkWoodMat, sx, 0.02, 0);
  }
  box(house, 0.64, 0.028, 0.72, darkWoodMat, 0, 0.036, 0);

  // Golden straw stalks visible inside front arch opening
  for (let i = 0; i < 8; i++) {
    const sx = -0.12 + (i % 4) * 0.08;
    const sz = 0.04 + Math.floor(i / 4) * 0.12;
    const st = rod(house, [sx - 0.09, 0.055, sz - 0.04], [sx + 0.09, 0.058, sz + 0.05], 0.006, strawMat, 4);
    st.rotation.y = (i % 3 - 1) * 0.45;
  }

  // Side walls (vertical planks, ±6% shades, h = 0.44)
  for (const sideX of [-0.32, 0.32]) {
    for (let i = 0; i < 6; i++) {
      const pz = -0.31 + i * 0.124;
      wear(bevelBox(house, 0.030, 0.43, 0.116, 0.004, woodMats[i], sideX, 0.245, pz, 1), 0.06);
    }
  }
  // Back wall (6 vertical planks shaped cleanly to the roof gable height)
  for (let i = 0; i < 6; i++) {
    const px = -0.275 + i * 0.11;
    const roofAtX = 0.675 - Math.abs(px) * 0.64;
    const ph = Math.max(0.39, roofAtX - 0.03);
    wear(bevelBox(house, 0.102, ph, 0.030, 0.004, woodMats[(i + 2) % 6], px, 0.03 + ph / 2, -0.37, 1), 0.06);
  }
  // Front wall around doorway (+Z = +0.36): full outer & inner jamb planks flush under roof + solid doorway lintel
  for (const sx of [-1, 1]) {
    const phOuter = 0.675 - 0.275 * 0.64 - 0.03;
    const phInner = 0.675 - 0.18 * 0.64 - 0.03;
    wear(bevelBox(house, 0.11, phOuter, 0.030, 0.004, woodMats[sx > 0 ? 1 : 4], sx * 0.275, 0.03 + phOuter / 2, 0.36, 1), 0.06);
    wear(bevelBox(house, 0.095, phInner, 0.030, 0.004, woodMats[sx > 0 ? 3 : 0], sx * 0.18, 0.03 + phInner / 2, 0.36, 1), 0.06);
  }
  // Solid vertical doorway jambs + top gable lintel planks (doorway opening top at y = 0.39)
  for (const sx of [-1, 1]) {
    box(house, 0.024, 0.36, 0.036, darkWoodMat, sx * 0.132, 0.21, 0.362);
  }
  box(house, 0.28, 0.032, 0.036, darkWoodMat, 0, 0.395, 0.362);
  for (const [px, ph] of [[-0.08, 0.21], [0, 0.26], [0.08, 0.21]]) {
    wear(bevelBox(house, 0.084, ph, 0.030, 0.004, woodMats[2], px, 0.40 + ph / 2, 0.36, 1), 0.05);
  }

  // Crooked "누렁이" wooden nameplate above doorway
  const nameplate = part('nameplate', house, 0, 0.50, 0.382);
  const npMesh = bevelBox(nameplate, 0.24, 0.075, 0.016, 0.003, nameMat, 0, 0, 0, 1);
  npMesh.rotation.z = -0.045;
  wear(npMesh, 0.05);

  // Two-slope gabled tin roof (roof height peaks at y = 0.72 m) with loose rattling right panel
  const roof = part('roof', house, 0, 0.44, 0);
  // Left slope (fixed)
  const roofL = bevelBox(roof, 0.46, 0.018, 0.84, 0.003, roofMat, -0.195, 0.16, 0, 1);
  roofL.rotation.z = 0.58;
  wear(roofL, 0.07);
  // Right slope (separate subgroup pivoted near ridge so it rattles loosely on bark)
  const looseRoof = group(roof, 'looseSheet', 0.01, 0.265, 0);
  const roofR = bevelBox(looseRoof, 0.46, 0.018, 0.84, 0.003, roofMat, 0.185, -0.105, 0, 1);
  roofR.rotation.z = -0.58;
  wear(roofR, 0.07);
  // Ridge cap
  bevelBox(roof, 0.065, 0.035, 0.85, 0.005, roofMat, 0, 0.275, 0, 1);

  // 2) Seated faceted low-poly nureongi dog at front-right (0.28, 0, 0.22) facing +Z
  const DOG_X = 0.28;
  const DOG_Z = 0.22;
  const dog = part('dog', stage, DOG_X, 0, DOG_Z);
  dog.rotation.y = -0.18; // slightly turned toward viewer / front-right

  const body = part('body', dog, 0, 0, 0);
  // Lower seated haunch & taller chest barrel (<= 9x6 segments, flatShading: true)
  const haunch = bulb(body, 0.20, 0.20, 0.22, furMainMat, 0, 0.125, -0.05, 9, 6);
  wear(haunch, 0.05);
  const chest = bulb(body, 0.19, 0.24, 0.20, furMainMat, 0, 0.235, 0.04, 9, 6);
  wear(chest, 0.05);
  // Cream chest ruff
  bulb(body, 0.135, 0.17, 0.12, furCreamMat, 0, 0.215, 0.098, 7, 5);

  // Legs resting cleanly at y = 0.002 m
  const legs = part('legs', body);
  for (const sx of [-1, 1]) {
    // Straight front forelegs
    rod(legs, [sx * 0.055, 0.22, 0.075], [sx * 0.052, 0.030, 0.095], 0.025, furMainMat, 6, 0.020);
    // Light cream front paw grounded cleanly
    bulb(legs, 0.050, 0.036, 0.064, furCreamMat, sx * 0.052, 0.020, 0.110, 6, 4);
    // Folded hind thigh, connecting lower hind leg/ankle & resting hind paw
    const thigh = bulb(legs, 0.085, 0.13, 0.13, furMainMat, sx * 0.088, 0.105, -0.055, 7, 5);
    thigh.rotation.x = 0.35;
    rod(legs, [sx * 0.088, 0.078, -0.042], [sx * 0.086, 0.024, 0.006], 0.022, furMainMat, 6, 0.017);
    bulb(legs, 0.054, 0.036, 0.072, furCreamMat, sx * 0.086, 0.020, 0.015, 6, 4);
  }

  // Red textile collar around neck + iron D-ring
  const collar = part('collar', body, 0, 0.31, 0.065);
  const collarRing = ring(collar, 0.082, 0.018, collarMat, 0, 0, 0, 12, 5);
  collarRing.rotation.x = Math.PI / 2 + 0.24;
  cyl(collar, 0.012, 0.012, 0.018, ironMat, -0.075, -0.012, 0.025, 6).rotation.z = Math.PI / 2;

  // Neck joint head (head top ~ 0.55 m)
  const head = part('head', body, 0, 0.365, 0.082);
  const skull = bulb(head, 0.165, 0.155, 0.165, furMainMat, 0, 0.065, 0, 9, 6);
  wear(skull, 0.05);
  // Upper cream muzzle + black nose
  bevelBox(head, 0.082, 0.056, 0.086, 0.014, furCreamMat, 0, 0.034, 0.086, 1);
  bulb(head, 0.036, 0.028, 0.032, noseMat, 0, 0.054, 0.128, 6, 4);
  // Cute dark eyes + tiny white highlight dots
  for (const sx of [-1, 1]) {
    bulb(head, 0.024, 0.026, 0.020, eyeMat, sx * 0.044, 0.082, 0.068, 6, 4);
    bulb(head, 0.008, 0.008, 0.008, highlightMat, sx * 0.041, 0.088, 0.077, 5, 3);
  }

  // Hinged lower jaw (rotates +X down when barking)
  const jaw = part('jaw', head, 0, 0.014, 0.048);
  bevelBox(jaw, 0.068, 0.026, 0.068, 0.008, furCreamMat, 0, -0.006, 0.032, 1);
  box(jaw, 0.044, 0.010, 0.050, mouthPinkMat, 0, 0.006, 0.026);

  // Two 4-sided triangular-pyramid ears (#b5853f dark fur) pivoted at ear roots
  const earL = part('earL', head, -0.066, 0.125, -0.008);
  const coneL = cyl(earL, 0.002, 0.044, 0.095, furDarkMat, -0.014, 0.015, 0.018, 4);
  coneL.rotation.set(0.45, 0.25, 0.55);

  const earR = part('earR', head, 0.066, 0.125, -0.008);
  const coneR = cyl(earR, 0.002, 0.044, 0.095, furDarkMat, 0.014, 0.015, 0.018, 4);
  coneR.rotation.set(0.45, -0.25, -0.55);

  // Curled 3-segment tail (origin at rump root (0, 0.17, -0.13); radial extent <= 0.11 m so spin never touches ground!)
  const tail = part('tail', body, 0, 0.17, -0.13);
  rod(tail, [0, 0, 0], [0, 0.045, -0.055], 0.018, furDarkMat, 6, 0.016);
  rod(tail, [0, 0.045, -0.055], [0.022, 0.088, -0.082], 0.016, furDarkMat, 6, 0.014);
  rod(tail, [0.022, 0.088, -0.082], [0.015, 0.115, -0.048], 0.014, furDarkMat, 6, 0.009);

  // 3) Iron chain linking ground-driven iron stake in front of doghouse to dog's collar D-ring
  const chain = part('chain', stage);
  // Hammered iron tether stake anchored cleanly on the ground at (0.09, 0, 0.34)
  cyl(chain, 0.013, 0.015, 0.10, ironMat, 0.09, 0.05, 0.34, 8);
  cyl(chain, 0.022, 0.022, 0.016, ironMat, 0.09, 0.096, 0.34, 8);
  const CHAIN_N = 11;
  const chainLinks = [];
  for (let i = 0; i < CHAIN_N; i++) {
    const r = ring(chain, 0.016, 0.0045, ironMat, 0.09, 0.12, 0.34, 8, 4);
    chainLinks.push(r);
  }
  const ANCHOR_PT = new THREE.Vector3(0.09, 0.095, 0.34);
  const COLLAR_REST = new THREE.Vector3(
    DOG_X - 0.072 * Math.cos(dog.rotation.y) + 0.075 * Math.sin(dog.rotation.y),
    0.295,
    DOG_Z + 0.075 * Math.cos(dog.rotation.y) + 0.072 * Math.sin(dog.rotation.y)
  );
  function positionChain(collarEndX, collarEndY, collarEndZ, sway = 0) {
    for (let i = 0; i < CHAIN_N; i++) {
      const s = (i + 0.5) / CHAIN_N;
      const px = THREE.MathUtils.lerp(ANCHOR_PT.x, collarEndX, s);
      const pz = THREE.MathUtils.lerp(ANCHOR_PT.z, collarEndZ, s) + Math.sin(s * Math.PI) * 0.035;
      const py = THREE.MathUtils.lerp(ANCHOR_PT.y, collarEndY, s) - Math.sin(s * Math.PI) * 0.085 + Math.sin(s * Math.PI) * sway;
      chainLinks[i].position.set(px, Math.max(0.022, py), pz);
      chainLinks[i].rotation.set(i % 2 ? 0.5 : -0.5, i % 2 ? 0.8 : 0.1, 0);
    }
  }
  positionChain(COLLAR_REST.x, COLLAR_REST.y, COLLAR_REST.z, 0);

  // 4) Dented aluminum food bowl with leftover white rice in front
  const BOWL_X = -0.02;
  const BOWL_Z = 0.42;
  const BOWL_R = 0.115;
  const bowl = part('bowl', stage, BOWL_X, 0, BOWL_Z);
  const bowlMesh = lathe(bowl, [
    [0.001, 0], [0.088, 0], [0.112, 0.058], [0.115, 0.068],
    [0.105, 0.068], [0.080, 0.012], [0.001, 0.012]
  ], bowlMat, 16);
  // Deterministic side dent matching reference
  const bp = bowlMesh.geometry.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const px = bp.getX(i), py = bp.getY(i), pz = bp.getZ(i);
    if (py > 0.025) {
      const ang = Math.atan2(pz, px);
      const dent = Math.exp(-((ang - 0.7) ** 2 / 0.25)) * 0.016;
      bp.setX(i, px * (1 - dent * 4.5));
      bp.setZ(i, pz * (1 - dent * 4.5));
    }
  }
  bowlMesh.geometry.computeVertexNormals();
  wear(bowlMesh, 0.06);
  bulb(bowl, 0.135, 0.042, 0.125, riceMat, 0.008, 0.022, -0.005, 8, 5);

  // 5) 3 white bark sound rings (hidden & scale 0.0001 when inactive)
  const rings = part('rings', stage);
  const barkRings = [];
  for (let i = 0; i < 3; i++) {
    const rm = paint('#f4efe2', { transparent: true, opacity: 0, depthWrite: false });
    const rMesh = ring(rings, 0.075, 0.005, rm, DOG_X, 0.39, DOG_Z + 0.22, 20, 6);
    rMesh.castShadow = false;
    rMesh.visible = false;
    rMesh.scale.setScalar(0.0001);
    barkRings.push([rMesh, rm]);
  }

  const GAG_SEC = 2.8;
  const BARK_STARTS = [0.58, 0.92, 1.26];

  return finish(GAG_SEC, (t, u, active, idleWeight = 1) => {
    const idleW = active ? idleWeight : 1;
    const ts = u * GAG_SEC;

    // Idle behaviors (creature exception, scaled by idleWeight for smooth transition):
    // 1. Breathing body y ±1.5% @ 0.4 Hz
    const breath = 1 + 0.015 * idleW * wave(t, 0.40);
    // 2. Tail wag ±0.12 rad @ 1.2 Hz
    const tailWag = 0.12 * idleW * wave(t, 1.20);
    // 3. Different-period ear twitches every 3.4s / 4.7s (0.15 rad)
    const cL = t > 0 ? t % 3.4 : 0;
    const cR = t > 0 ? t % 4.7 : 0;
    const eIdleL = idleW > 0 && cL > 3.12 && cL < 3.36 ? 0.15 * idleW * hop(seg(cL, 3.12, 3.36)) : 0;
    const eIdleR = idleW > 0 && cR > 4.42 && cR < 4.66 ? 0.15 * idleW * hop(seg(cR, 4.42, 4.66)) : 0;
    // 4. Slow head look-around ±0.08 rad @ 6s period
    const headScan = 0.08 * idleW * wave(t, 1 / 6);

    if (!active) {
      body.scale.set(1, breath, 1);
      tail.rotation.y = tailWag;
      earL.rotation.z = -eIdleL;
      earR.rotation.z = eIdleR;
      head.rotation.y = headScan;
      positionChain(COLLAR_REST.x, COLLAR_REST.y, COLLAR_REST.z, 0);
      barkRings.forEach(([rMesh, rMat]) => {
        rMesh.visible = false;
        rMesh.position.set(DOG_X, 0.39, DOG_Z + 0.22);
        rMesh.scale.setScalar(0.0001);
        rMat.opacity = 0;
      });
      return;
    }

    // 1) Pre-crouch anticipation (0.00-0.30s): head lowers 0.10 rad, body compresses down (-6% y, ground-safe)
    const crouchEnv = ease(seg(ts, 0.0, 0.26)) * (1 - ease(seg(ts, 0.30, 0.55)));
    const headDown = 0.10 * crouchEnv;

    // 2) Ears perk +0.35 rad during bark sequence (0.30-2.00s)
    const perk = easeOutBack(seg(ts, 0.30, 0.52), 1.4) * (1 - ease(seg(ts, 1.95, 2.35)));
    earL.rotation.z = -eIdleL - 0.35 * perk;
    earR.rotation.z = eIdleR + 0.35 * perk;

    // 3) Propeller tail spin (accelerates up to 4 rev/s during 0.40-1.60s -> spring half-turn rebound 1.60-2.20s)
    if (ts >= 0.32 && ts < 2.25) {
      let propAng = 0;
      if (ts < 1.60) {
        const spinQ = seg(ts, 0.32, 1.60);
        propAng = TAU * 4.0 * spinQ * spinQ;
      } else {
        const decelQ = seg(ts, 1.60, 2.25);
        propAng = TAU * 4.0 + Math.PI * spring(decelQ, 1.6, 3.8) * (1 - ease(seg(decelQ, 0.72, 1)));
      }
      tail.rotation.z = propAng;
      tail.rotation.y = tailWag;
    } else {
      tail.rotation.y = tailWag;
    }

    // 4) Three barks at 0.58s, 0.92s, 1.26s -> jaw open +0.45, head tilt up -0.06, dog hops (0.05, 0.0275, 0.015), house hop
    let barkSum = 0;
    let dogHopY = 0;
    let houseHopY = 0;
    BARK_STARTS.forEach((bStart, idx) => {
      const bq = hop(seg(ts, bStart, bStart + 0.26));
      barkSum += bq;
      const decay = 0.55 ** idx;
      dogHopY += 0.05 * decay * bq;
      houseHopY += 0.03 * decay * bq;
    });
    const dogSq = 0.05 * (hop(seg(ts, 0.82, 0.90)) + 0.7 * hop(seg(ts, 1.16, 1.24)) + 0.5 * hop(seg(ts, 1.50, 1.58)));
    dog.position.set(DOG_X, dogHopY, DOG_Z);
    dog.scale.set(1 + dogSq * 0.5, 1 - dogSq, 1 + dogSq * 0.5);

    body.scale.set(1 + 0.03 * crouchEnv, breath * (1 - 0.06 * crouchEnv), 1 + 0.03 * crouchEnv);
    jaw.rotation.x = 0.45 * Math.min(1, barkSum);

    // Cute head tilt (0.20 rad -> center) during recovery (2.20-2.65s)
    const cuteTilt = 0.20 * hop(seg(ts, 2.20, 2.65));
    head.rotation.set(headDown - 0.06 * Math.min(1, barkSum), headScan, cuteTilt);

    // House & loose tin roof rattle on each bark
    house.position.set(HX, houseHopY, HZ);
    looseRoof.rotation.z = -0.10 * Math.min(1, barkSum);

    // Chain tracks dog hop smoothly + settles via wave
    const chainSway = ts > 0.55 && ts < 2.25 ? 0.025 * Math.sin(ts * 18) * (1 - ease(seg(ts, 1.60, 2.25))) : 0;
    positionChain(COLLAR_REST.x, COLLAR_REST.y + dogHopY - 0.015 * crouchEnv, COLLAR_REST.z, chainSway);

    // 5) Bowl jumps 0.08 m + tilts 0.40 rad on bark 1 -> -8% landing squash
    const bJump = hop(seg(ts, 0.60, 1.06));
    const bTilt = 0.40 * bJump;
    const bSq = 0.08 * hop(seg(ts, 1.04, 1.14));
    bowl.scale.set(1 + bSq * 0.5, 1 - bSq, 1 + bSq * 0.5);
    bowl.rotation.z = bTilt;
    bowl.position.set(BOWL_X, Math.max(0.08 * bJump, BOWL_R * Math.abs(Math.sin(bTilt)) * 0.92), BOWL_Z);

    // 6) Bark sound-wave rings (1 per bark, diameter 0.15 -> 0.60 m, all gone by 2.20s)
    barkRings.forEach(([rMesh, rMat], idx) => {
      const bStart = BARK_STARTS[idx];
      const rq = seg(ts, bStart + 0.04, bStart + 0.62);
      if (rq <= 0 || rq >= 1 || u >= 0.95) {
        rMesh.visible = false;
        rMesh.position.set(DOG_X, 0.39, DOG_Z + 0.22);
        rMesh.scale.setScalar(0.0001);
        rMat.opacity = 0;
        return;
      }
      rMesh.visible = true;
      rMesh.position.set(DOG_X - 0.04 * rq, 0.39 + 0.05 * rq, DOG_Z + 0.22 + 0.42 * rq);
      // Base radius 0.075 (diameter 0.15 m) -> scale 4.0 gives diameter 0.60 m
      rMesh.scale.setScalar(1 + 3.0 * rq);
      rMat.opacity = 0.68 * (1 - rq);
    });
  });
}
