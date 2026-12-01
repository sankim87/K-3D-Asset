import * as THREE from 'three';
import {
  setup, group, paint, box, cyl, cone, bulb, rod, lathe, wire, ring,
  grassTuft, wear, contactShadow, woodPbr, galvMetalPbr,
  PALETTE, clamp, pulse, wave
} from '../workshop.js';

export function createVillagePump(options = {}) {
  const { stage, part, finish } = setup('village-pump', options);

  contactShadow(stage, 5.2, 4.2, 0.1, -0.1, 0.22);
  // Pump sits 0.2 m closer to the 평상 so the two read as one rest spot.
  const PUMP_X = -0.97;

  const pumpBlue = galvMetalPbr('#3F566E', { metalness: 0.30 });
  const ironMat = galvMetalPbr('#63676B', { metalness: 0.48 });
  const stoneMat = paint('#968D7D', { roughness: 0.92 });
  const wood = woodPbr('#8C5F3B', '#603E23', { planks: 5 });
  const darkWood = woodPbr('#4E3522', '#2E1E12', { planks: 4 });
  const waterMat = paint('#6EAEC4', { roughness: 0.16, metalness: 0.18 });

  // 1. Flagstone apron + stone trough + wet stain + gourd dipper + metal water bucket
  const apron = part('apron', stage, PUMP_X + 0.05, 0, 0.20);
  wear(cyl(apron, 0.96, 1.02, 0.10, stoneMat, 0, 0.05, 0, 8), 0.14);
  // Dark wet-stone splash zone around trough
  cyl(apron, 0.62, 0.64, 0.015, '#6F685B', -0.05, 0.102, 0.40, 10);

  const trough = group(apron, 'trough', -0.05, 0.10, 0.40);
  wear(box(trough, 0.74, 0.06, 0.58, '#7A7163', 0, 0.03, 0), 0.12);
  box(trough, 0.74, 0.20, 0.07, '#8E8474', 0, 0.12, 0.255);
  box(trough, 0.74, 0.20, 0.07, '#8E8474', 0, 0.12, -0.255);
  box(trough, 0.07, 0.20, 0.44, '#8E8474', -0.335, 0.12, 0);
  box(trough, 0.07, 0.20, 0.44, '#8E8474', 0.335, 0.12, 0);
  const waterSurface = box(trough, 0.60, 0.02, 0.44, waterMat, 0, 0.155, 0);
  // Enamel gourd dipper (바가지) resting on trough rim
  lathe(trough, [[0.01, 0], [0.09, 0.02], [0.11, 0.08], [0.10, 0.08]], '#E8E2CE', 10, 0.22, 0.22, 0.22);
  rod(trough, [0.30, 0.27, 0.22], [0.42, 0.29, 0.28], 0.014, '#E8E2CE', 5);

  // Galvanized water bucket (양동이) beside trough
  const bucket = group(apron, 'bucket', -0.62, 0.10, 0.36);
  lathe(bucket, [[0.01, 0], [0.13, 0], [0.17, 0.28], [0.16, 0.28], [0.12, 0.01]], ironMat, 12);
  wire(bucket, [[-0.17, 0.26, 0], [-0.11, 0.38, 0.08], [0.11, 0.38, 0.08], [0.17, 0.26, 0]], 0.008, '#54575B', 10, 4);

  grassTuft(apron, -0.94, 0, 0.46, 1.0);
  grassTuft(apron, 0.88, 0, -0.45, 0.95);

  // 2. Lathe cast-iron cobalt-blue hand water pump (작두펌프) + bolted flange + ribbed spout
  const pumpBody = part('pumpBody', stage, PUMP_X, 0.10, -0.18);
  lathe(
    pumpBody,
    [
      [0.01, 0], [0.21, 0], [0.21, 0.05], [0.13, 0.09],
      [0.105, 0.15], [0.115, 0.48], [0.095, 0.56],
      [0.13, 0.72], [0.16, 0.84], [0.15, 0.88], [0.01, 0.88]
    ],
    pumpBlue,
    12
  );
  // 4 base flange hex bolts
  for (let i = 0; i < 4; i++) {
    const a = i * 1.57 + 0.78;
    cyl(pumpBody, 0.018, 0.018, 0.04, '#876342', Math.cos(a) * 0.16, 0.06, Math.sin(a) * 0.16, 6);
  }
  box(pumpBody, 0.09, 0.17, 0.12, '#4A4D52', 0, 0.95, -0.02);
  // Ribbed spout with strengthening fin & bucket hook
  rod(pumpBody, [0, 0.64, 0.09], [0, 0.54, 0.43], 0.046, pumpBlue, 8, 0.038);
  box(pumpBody, 0.024, 0.10, 0.22, pumpBlue, 0, 0.54, 0.22);
  cyl(pumpBody, 0.045, 0.045, 0.07, '#34495E', 0, 0.52, 0.44, 8);
  rod(pumpBody, [0, 0.58, 0.36], [0, 0.65, 0.40], 0.008, '#4A4D52', 5);

  // 3. Lever handle pivoted at top fulcrum axle
  const pumpHandle = part('pumpHandle', stage, PUMP_X, 1.07, -0.20);
  cyl(pumpHandle, 0.028, 0.028, 0.15, '#595957', 0, 0, 0, 8).rotation.z = Math.PI / 2;
  rod(pumpHandle, [0, 0, 0], [0, 0.08, -0.66], 0.024, '#34495E', 7);
  bulb(pumpHandle, 0.095, 0.095, 0.13, '#4B3A2C', 0, 0.09, -0.68, 8, 4);
  rod(pumpHandle, [0, 0, 0.04], [0, -0.22, 0.04], 0.016, '#8B8F92', 6);

  // 4. Water droplet pool arcing from spout to trough
  const waterDrops = [];
  for (let i = 0; i < 8; i++) {
    const g = group(stage, 'waterDrop' + i, PUMP_X, 0.60, 0.25);
    const m = paint('#BBE7FA', { roughness: 0.2, transparent: true, opacity: 0.88 });
    bulb(g, 0.075, 0.095, 0.075, m, 0, 0, 0, 6, 4);
    waterDrops.push([g, m]);
  }

  // Continuous water stream from the spout lip into the trough (shown while pumping)
  const streamMat = paint('#BBE0EE', { roughness: 0.18, transparent: true, opacity: 0.0, depthWrite: false });
  const waterStream = group(stage, 'waterStream', PUMP_X, 0, 0);
  wire(waterStream, [[0, 0.60, 0.27], [0, 0.52, 0.35], [0, 0.40, 0.42], [0, 0.27, 0.47]], 0.024, streamMat, 10, 6);
  waterStream.visible = false;
  const ripples = [];
  for (let i = 0; i < 2; i++) {
    const rm = paint('#E4F3F8', { transparent: true, opacity: 0, depthWrite: false });
    const rg = group(stage, 'ripple' + i, PUMP_X, 0.27, 0.50);
    ring(rg, 0.06, 0.006, rm, 0, 0, 0, 16, 3).rotation.x = Math.PI / 2;
    rg.visible = false;
    ripples.push([rg, rm]);
  }

  // 5. Wooden village platform (평상) + diagonal braces + watermelon & bamboo fan
  const pyeongsang = part('pyeongsang', stage, 0.92, 0, 0.24);
  for (const lx of [-0.94, 0.94]) {
    for (const lz of [-0.68, 0.68]) {
      box(pyeongsang, 0.11, 0.42, 0.11, darkWood, lx, 0.21, lz);
    }
    rod(pyeongsang, [lx, 0.18, -0.68], [lx, 0.39, -0.40], 0.025, darkWood, 5);
    rod(pyeongsang, [lx, 0.18, 0.68], [lx, 0.39, 0.40], 0.025, darkWood, 5);
  }
  box(pyeongsang, 2.04, 0.06, 0.06, darkWood, 0, 0.18, 0.68);
  box(pyeongsang, 2.04, 0.06, 0.06, darkWood, 0, 0.18, -0.68);
  box(pyeongsang, 2.16, 0.07, 1.62, darkWood, 0, 0.42, 0);
  for (let i = 0; i < 6; i++) {
    wear(box(pyeongsang, 2.12, 0.025, 0.22, wood, 0, 0.465, -0.64 + i * 0.256), 0.08);
  }
  box(pyeongsang, 1.38, 0.016, 1.05, '#CBB782', -0.18, 0.485, 0.04);
  // Bamboo hand fan (부채) on reed mat
  cyl(pyeongsang, 0.12, 0.12, 0.01, '#DFCC96', -0.62, 0.496, 0.28, 8);
  rod(pyeongsang, [-0.62, 0.496, 0.38], [-0.62, 0.496, 0.54], 0.01, '#755331', 5);

  // Small soban tray with kettle, cups & half watermelon!
  cyl(pyeongsang, 0.29, 0.26, 0.04, '#593922', 0.22, 0.62, 0.06, 10);
  for (let k = 0; k < 4; k++) {
    const a = k * 1.57 + 0.78;
    box(pyeongsang, 0.035, 0.12, 0.035, '#4A2F1C', 0.22 + Math.cos(a) * 0.18, 0.54, 0.06 + Math.sin(a) * 0.18);
  }
  lathe(pyeongsang, [[0.01, 0], [0.09, 0.01], [0.10, 0.08], [0.06, 0.14], [0.07, 0.16]], '#D6A438', 10, 0.14, 0.64, 0.0);
  cyl(pyeongsang, 0.03, 0.024, 0.045, '#EFE7D2', 0.04, 0.66, 0.15, 8);
  cyl(pyeongsang, 0.03, 0.024, 0.045, '#EFE7D2', 0.38, 0.66, 0.14, 8);
  // Watermelon half & slice on white plate
  cyl(pyeongsang, 0.11, 0.09, 0.015, '#EFE7D2', 0.30, 0.648, 0.02, 10);
  bulb(pyeongsang, 0.15, 0.10, 0.15, '#3E6E3B', 0.30, 0.665, 0.02, 8, 4);
  cyl(pyeongsang, 0.065, 0.065, 0.012, '#D9433D', 0.30, 0.708, 0.02, 8);

  // 6. Shade persimmon tree with flared roots grounded at y=0 & calyx-capped fruit
  const trellisTree = part('trellisTree', stage, 1.55, 0, -1.06);
  for (let r = 0; r < 3; r++) {
    const ang = r * 2.1 + 0.4;
    rod(trellisTree, [Math.cos(ang) * 0.24, 0.04, Math.sin(ang) * 0.24], [0, 0.26, 0], 0.075, darkWood, 5, 0.05);
  }
  wear(rod(trellisTree, [0, 0.015, 0], [-0.15, 1.55, 0.15], 0.16, darkWood, 7, 0.12), 0.14);
  rod(trellisTree, [-0.15, 1.55, 0.15], [-0.85, 2.38, 0.78], 0.10, darkWood, 6, 0.055);
  rod(trellisTree, [-0.15, 1.55, 0.15], [0.55, 2.25, 0.35], 0.09, darkWood, 6, 0.05);
  for (const [fx, fy, fz, s, col] of [
    [-0.78, 2.48, 0.85, 1.32, PALETTE.olive],
    [-0.12, 2.66, 0.36, 1.48, '#7A824D'],
    [0.54, 2.34, 0.40, 1.24, '#929158'],
    [-1.22, 2.24, 0.96, 0.95, PALETTE.olive]
  ]) {
    wear(bulb(trellisTree, s, s * 0.74, s * 0.95, col, fx, fy, fz, 7, 4), 0.12);
  }
  for (const [px, py, pz] of [
    [-0.86, 2.08, 0.96],
    [-0.42, 2.20, 0.62],
    [0.24, 2.15, 0.56],
    [-1.08, 1.98, 0.82],
    [0.55, 2.02, 0.42]
  ]) {
    // pushed 25% outward from the trunk line so they hang outside the leaf clumps
    const ox = px * 1.25 + 0.04, oz = pz * 1.25 + 0.12;
    bulb(trellisTree, 0.13, 0.11, 0.13, '#D9792E', ox, py - 0.05, oz, 7, 4);
    box(trellisTree, 0.04, 0.016, 0.04, '#485932', ox, py + 0.007, oz);
  }
  grassTuft(trellisTree, 0.22, 0, 0.18, 1.1);

  return finish(2.3, (t, u, playing) => {
    trellisTree.rotation.z = 0.016 * wave(t, 0.38) + 0.04 * pulse(u, 0.1, 0.85) * wave(u, 3);
    // Lift by the root spread x tilt so the flared roots never dip under the ground
    trellisTree.position.y = 0.3 * Math.abs(trellisTree.rotation.z);
    waterSurface.position.y = 0.155 + 0.004 * wave(t, 0.8);

    if (!playing) {
      waterDrops.forEach(([g]) => { g.visible = false; });
      waterStream.visible = false;
      ripples.forEach(([g]) => { g.visible = false; });
    } else {
      const flow = pulse(u, 0.14, 0.86);
      waterStream.visible = flow > 0.02;
      streamMat.opacity = 0.75 * flow;
      waterStream.scale.set(1, 1, 1);
      ripples.forEach(([g, m], i) => {
        const q = ((u - 0.18) * 3 + i * 0.5) % 1;
        g.visible = flow > 0.05 && u > 0.18;
        g.scale.setScalar(0.6 + q * 2.4);
        m.opacity = 0.6 * (1 - q) * flow;
      });
      const stroke = pulse(u, 0.06, 0.84) * Math.sin(clamp((u - 0.06) / 0.78) * Math.PI * 6);
      pumpHandle.rotation.x = -0.45 * stroke;
      const squash = Math.max(0, -stroke);
      pumpBody.scale.set(1 + squash * 0.08, 1 - squash * 0.09, 1 + squash * 0.08);
      waterSurface.scale.set(1 + 0.05 * pulse(u, 0.2, 0.85), 1, 1 + 0.05 * pulse(u, 0.2, 0.85));

      waterDrops.forEach(([g, m], i) => {
        const q = (u - 0.14 - i * 0.08) / 0.34;
        g.visible = q > 0 && q < 1;
        if (g.visible) {
          g.position.set(
            PUMP_X + Math.sin(i * 1.9) * 0.05,
            0.60 - 0.42 * q * q + 0.04 * Math.sin(q * Math.PI),
            0.25 + q * 0.36
          );
          g.scale.setScalar(0.85 + Math.sin(q * Math.PI) * 0.45);
          m.opacity = 0.9 * (1 - q * 0.6);
        }
      });
    }
  });
}
