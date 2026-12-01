import * as THREE from 'three';
import {
  setup, group, paint, box, cyl, cone, bulb, rod,
  signBoard, grassTuft, wear, contactShadow,
  plasterPbr, stoneWallPbr, woodPbr, PALETTE, clamp, pulse, wave
} from '../workshop.js';

export function createStoneGate(options = {}) {
  const { stage, part, addLight, finish } = setup('stone-gate', options);

  contactShadow(stage, 6.2, 1.8, 0, 0, 0.22);

  const greenGate = paint('#3E7C59', { roughness: 0.64, metalness: 0.22 });
  const rustMat = paint(PALETTE.rust, { roughness: 0.86, metalness: 0.2 });
  const pillarMat = plasterPbr('#ACA493', '#8B816F');
  const mudMat = stoneWallPbr('#B39F82', '#867C6B');
  const tileMat = paint('#575B5F', { roughness: 0.85 });
  const milkWood = woodPbr('#8B603C', '#5C3C23', { planks: 3 });

  // 1. Stone & mud walls with curved clay ridge tiles & lime mortar trim
  const buildWall = (name, xCenter, dir) => {
    const w = part(name, stage, xCenter, 0, 0);
    wear(box(w, 1.78, 1.48, 0.44, mudMat, 0, 0.74, 0), 0.10);
    const stoneShades = ['#8F8676', '#9D9382', '#7E7668', '#A69C8B'];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 5; col++) {
        const sx = -0.68 + col * 0.34 + (row % 2 ? 0.08 : -0.05);
        const sy = 0.20 + row * 0.33;
        const k = (row * 7 + col * 3) % 5;
        const st = cyl(w, 0.13, 0.16, 0.24, stoneShades[(row + col) % 4], sx, sy, col % 2 ? 0.15 : -0.15, 6);
        st.scale.set(0.95 + k * 0.1, 0.7 + ((k * 2) % 5) * 0.08, 1.04);
        st.rotation.z = (((row * 3 + col) % 5) - 2) * 0.12;
        wear(st, 0.14);
      }
    }
    // White lime-mortar under-band + sloped dark tile coping + ridge tiles
    box(w, 1.82, 0.04, 0.48, '#D6D0C0', 0, 1.49, 0);
    const copingF = box(w, 1.88, 0.065, 0.36, tileMat, 0, 1.55, 0.14);
    copingF.rotation.x = 0.22;
    const copingB = box(w, 1.88, 0.065, 0.36, tileMat, 0, 1.55, -0.14);
    copingB.rotation.x = -0.22;
    box(w, 1.90, 0.08, 0.14, '#4B4E52', 0, 1.61, 0);
    // Alternating round cover tiles (수키와) with dark end caps (막새) read as a tiled coping
    for (let k = 0; k < 12; k++) {
      const tx = -0.83 + k * 0.15;
      cyl(w, 0.036, 0.04, 0.64, k % 2 ? '#5E6266' : '#55595D', tx, 1.585, 0, 7).rotation.x = Math.PI / 2;
      // street-side end caps only (the yard side is rarely seen) to stay inside 5,000 tris
      cyl(w, 0.042, 0.042, 0.02, '#4A4D50', tx, 1.585, 0.32, 7).rotation.x = Math.PI / 2;
    }
    grassTuft(w, dir * 0.62, 0, 0.28, 1.15);
    grassTuft(w, -dir * 0.45, 0, 0.26, 0.95);
    return w;
  };
  buildWall('wallL', -1.90, -1);
  buildWall('wallR', 1.90, 1);

  // 2. Concrete gate pillars + address nameplate + mailbox + milk box + lamp
  const pillarL = part('pillarL', stage, -0.94, 0, 0);
  wear(box(pillarL, 0.32, 1.98, 0.36, pillarMat, 0, 0.99, 0), 0.10);
  box(pillarL, 0.40, 0.08, 0.44, '#8E8677', 0, 2.02, 0);
  cone(pillarL, 0.22, 0.16, '#867E6F', 0, 2.14, 0, 4).rotation.y = Math.PI / 4;
  // Blue enamel Korean address nameplate ("14-2")
  signBoard(pillarL, '14-2', 0.24, 0.14, 0.02, {
    bg: '#2A5585',
    fg: '#F3EEE2',
    border: '#EAE3D2',
    frame: '#4B4E52'
  }, 0, 1.46, 0.19);

  const pillarR = part('pillarR', stage, 0.94, 0, 0);
  wear(box(pillarR, 0.32, 1.98, 0.36, pillarMat, 0, 0.99, 0), 0.10);
  box(pillarR, 0.40, 0.08, 0.44, '#8E8677', 0, 2.02, 0);
  cone(pillarR, 0.22, 0.16, '#867E6F', 0, 2.14, 0, 4).rotation.y = Math.PI / 4;

  cyl(pillarR, 0.025, 0.03, 0.14, '#4C4A46', 0, 2.24, 0, 8);
  const lampGlass = paint('#ECE4CC', { roughness: 0.28 });
  addLight(lampGlass, '#ffca6b', 1.45, '#000000', 0);
  bulb(pillarR, 0.20, 0.22, 0.20, lampGlass, 0, 2.38, 0, 10, 5);

  const mailbox = group(pillarR, 'mailbox', -0.02, 1.28, 0.23);
  wear(box(mailbox, 0.20, 0.26, 0.11, '#A2573B', 0, 0, 0), 0.14);
  const mailLid = group(mailbox, 'mailLid', 0, 0.13, -0.05);
  box(mailLid, 0.22, 0.03, 0.13, rustMat, 0, 0, 0.06);

  // Wooden milk box ("우유") mounted below mailbox on pillarR
  signBoard(pillarR, '우유', 0.18, 0.22, 0.11, {
    bg: '#EFE7D2',
    fg: '#2B5B84',
    border: '#5A3E2A',
    frame: '#6B482C'
  }, 0.02, 0.88, 0.23);
  box(pillarR, 0.20, 0.03, 0.13, milkWood, 0.02, 1.00, 0.23);

  // 3. Green pressed-steel double doors with diamond relief moldings, finials & sliding bolt
  const buildGateLeaf = (name, hingeX, dir) => {
    const gate = part(name, stage, hingeX, 0, 0);
    const cx = dir * 0.38;
    box(gate, 0.76, 0.07, 0.055, greenGate, cx, 1.68, 0);
    box(gate, 0.76, 0.07, 0.055, greenGate, cx, 0.08, 0);
    box(gate, 0.06, 1.66, 0.055, greenGate, dir * 0.03, 0.86, 0);
    box(gate, 0.06, 1.66, 0.055, greenGate, dir * 0.73, 0.86, 0);

    // Lower pressed steel panel + stamped diamond relief + rust chip along bottom edge
    wear(box(gate, 0.66, 0.92, 0.03, greenGate, cx, 0.56, 0), 0.10);
    box(gate, 0.44, 0.64, 0.044, '#33694A', cx, 0.56, 0);
    const diamond = box(gate, 0.26, 0.26, 0.056, '#488C64', cx, 0.56, 0);
    diamond.rotation.z = Math.PI / 4;
    box(gate, 0.24, 0.06, 0.036, rustMat, cx - dir * 0.14, 0.13, 0);

    // Upper vertical bars with spear finials
    box(gate, 0.72, 0.05, 0.045, greenGate, cx, 1.06, 0);
    for (let i = 1; i <= 5; i++) {
      const bx = dir * (0.04 + i * 0.115);
      cyl(gate, 0.014, 0.014, 0.64, greenGate, bx, 1.40, 0, 6);
      cone(gate, 0.024, 0.07, greenGate, bx, 1.75, 0, 6);
    }
    // Latch handle + horizontal sliding bolt
    box(gate, 0.05, 0.16, 0.09, rustMat, dir * 0.70, 0.96, 0);
    if (dir > 0) rod(gate, [0.56, 1.02, 0.04], [0.80, 1.02, 0.04], 0.014, '#736D63', 6);
    for (const hy of [0.34, 1.46]) cyl(gate, 0.022, 0.022, 0.09, rustMat, 0, hy, 0, 7);
    return gate;
  };
  const gateL = buildGateLeaf('gateL', -0.78, 1);
  const gateR = buildGateLeaf('gateR', 0.78, -1);

  // 4. Persimmon branch arching over wallL with calyx caps
  const persimmonBranch = part('persimmonBranch', stage, -2.35, 1.25, -0.32);
  rod(persimmonBranch, [0, -0.4, 0], [0.22, 0.48, 0.14], 0.08, PALETTE.darkWood, 6, 0.055);
  rod(persimmonBranch, [0.22, 0.48, 0.14], [0.95, 0.86, 0.45], 0.052, PALETTE.darkWood, 6, 0.025);
  rod(persimmonBranch, [0.42, 0.62, 0.24], [0.68, 1.02, 0.10], 0.032, PALETTE.darkWood, 5, 0.015);
  for (const [fx, fy, fz, s, col] of [
    [0.58, 0.92, 0.26, 0.56, PALETTE.olive],
    [0.92, 0.88, 0.44, 0.52, '#998E55'],
    [0.32, 0.76, 0.18, 0.46, PALETTE.olive]
  ]) {
    wear(bulb(persimmonBranch, s, s * 0.72, s, col, fx, fy, fz, 7, 4), 0.12);
  }
  const persimmons = [];
  for (const [px, py, pz] of [
    [0.64, 0.70, 0.34],
    [0.98, 0.68, 0.50],
    [0.82, 0.78, 0.22],
    [0.42, 0.62, 0.28]
  ]) {
    const p = group(persimmonBranch, 'persimmon', px, py, pz);
    bulb(p, 0.095, 0.08, 0.095, '#E07428', 0, 0, 0, 8, 4);
    box(p, 0.036, 0.014, 0.036, '#485932', 0, 0.04, 0);
    persimmons.push(p);
  }

  return finish(2.2, (t, u, playing) => {
    persimmonBranch.rotation.z = 0.024 * wave(t, 0.42) + 0.08 * pulse(u, 0.2, 0.85) * wave(u, 3);
    persimmonBranch.rotation.x = 0.018 * wave(t + 0.3, 0.35);

    if (!playing) {
      gateL.rotation.y = 0.02 * wave(t, 0.28);
    } else {
      const swing = pulse(u, 0.06, 0.86);
      const bounce = Math.sin(clamp((u - 0.06) / 0.80) * Math.PI) + 0.18 * Math.sin(clamp((u - 0.15) / 0.65) * Math.PI * 3) * swing;
      gateL.rotation.y = 1.28 * clamp(bounce);
      gateR.rotation.y = -1.28 * clamp(bounce);

      const lidRattle = pulse(u, 0.18, 0.78) * Math.abs(wave(u, 4.5));
      mailLid.rotation.x = -0.68 * lidRattle;

      persimmons.forEach((p, idx) => {
        p.position.y += 0.035 * pulse(u, 0.15, 0.85) * wave(u + idx * 0.12, 3.2);
      });
    }
  });
}
