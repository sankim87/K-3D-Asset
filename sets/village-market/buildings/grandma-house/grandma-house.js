import * as THREE from 'three';
import {
  setup, group, paint, box, cyl, cone, bulb, rod, lathe, ring, gablePrism,
  corrugatedRoof, windowUnit, grassTuft, wear, contactShadow,
  plasterPbr, woodPbr, slateRoofPbr, brickPbr, galvMetalPbr,
  PALETTE, pulse, wave, ease, TAU
} from '../workshop.js';

export function createGrandmaHouse(options = {}) {
  const { stage, part, addLight, finish } = setup('grandma-house', options);

  contactShadow(stage, 7.2, 5.3, 0, -0.08, 0.24);

  const roofBlue = slateRoofPbr('#4D6F88', '#8C5234');
  const plaster = plasterPbr('#DED0B2', '#B5A37D');
  const wood = woodPbr('#855836', '#56361F', { planks: 6 });
  const darkWood = woodPbr('#4D3422', '#2E1E13', { planks: 4 });
  const stoneMat = paint('#968B78', { roughness: 0.92 });
  const galvMat = galvMetalPbr('#9AA0A3');
  const brickMat = brickPbr('#97573E', '#BDB29C');

  // 1. Stone foundation + stepping stone (댓돌) + curved black rubber shoes (검정 고무신)
  const foundation = part('foundation');
  wear(box(foundation, 5.92, 0.24, 3.72, stoneMat, 0, 0.12, -0.20), 0.14);
  for (let i = 0; i < 6; i++) {
    const sx = -2.4 + i * 0.96;
    wear(box(foundation, 0.68, 0.08, 0.13, '#877C6A', sx, 0.08, 1.66), 0.16);
  }
  wear(box(foundation, 1.54, 0.16, 0.58, '#9B9281', 0.65, 0.08, 2.28), 0.15);
  for (const sx of [-0.11, 0.11]) {
    const shoe = group(foundation, 'gomusin', 0.65 + sx, 0.165, 2.28);
    shoe.rotation.y = sx < 0 ? 0.12 : -0.09;
    lathe(shoe, [[0.01, 0], [0.044, 0.012], [0.048, 0.045], [0.036, 0.052]], '#1F2022', 8, 0, 0.01, 0).scale.set(1, 0.75, 2.35);
    bulb(shoe, 0.058, 0.025, 0.14, '#3B3936', 0, 0.024, -0.015, 7, 3);
  }
  for (const [gx, gz] of [[-2.94, 1.68], [2.94, 1.68], [-2.88, -2.06], [2.88, -2.06], [-0.18, 2.40]]) {
    grassTuft(foundation, gx, 0, gz, 1.1);
  }

  // 2. Main plaster walls, side gables, timber posts & electric meter box
  const walls = part('walls', stage, 0, 0.24, -0.20);
  wear(box(walls, 5.60, 2.12, 3.40, plaster, 0, 1.06, 0), 0.06);
  const gable = gablePrism(walls, 3.40, 0.98, 5.60, plaster, 0, 2.12, 0);
  gable.rotation.y = Math.PI / 2;
  wear(gable, 0.06);

  for (const px of [-2.78, -0.75, 2.78]) {
    box(walls, 0.14, 2.14, 0.14, darkWood, px, 1.07, 1.68);
  }
  for (const px of [-2.78, 0, 2.78]) {
    box(walls, 0.14, 2.14, 0.14, darkWood, px, 1.07, -1.68);
  }
  box(walls, 5.74, 0.12, 0.15, darkWood, 0, 2.08, 1.68);
  box(walls, 5.74, 0.12, 0.15, darkWood, 0, 0.08, 1.68);
  box(walls, 0.36, 0.22, 0.02, '#A78763', -2.18, 0.42, 1.71);
  box(walls, 0.26, 0.18, 0.02, '#9C7E5C', 2.28, 0.65, 1.71);

  // Electric meter box & ceramic insulators on right front post
  box(walls, 0.22, 0.30, 0.10, galvMat, 2.78, 1.46, 1.78);
  box(walls, 0.11, 0.10, 0.02, '#3D4849', 2.78, 1.50, 1.83);
  for (const iy of [1.86, 1.98]) cyl(walls, 0.032, 0.032, 0.04, '#EDE7D4', 2.86, iy, 1.75, 8);

  // Warm interior room glow behind sliding doors + sliding rail tracks
  const roomGlowMat = paint('#4c3d2e', { roughness: 0.9 });
  addLight(roomGlowMat, '#ffb85c', 1.25, '#3b3024', 0.05);
  box(walls, 1.80, 1.48, 0.14, roomGlowMat, 0.65, 0.96, 1.63);
  box(walls, 1.96, 1.58, 0.10, darkWood, 0.65, 0.96, 1.67);
  box(walls, 1.92, 0.04, 0.09, darkWood, 0.65, 1.74, 1.72);
  box(walls, 1.92, 0.04, 0.09, darkWood, 0.65, 0.20, 1.72);

  // 3. Raised wooden 툇마루 (maru) with skirting slats, cushion & enamel teapot
  const maru = part('maru', stage, 0.65, 0, 1.82);
  for (const lx of [-1.52, -0.52, 0.52, 1.52]) {
    box(maru, 0.11, 0.40, 0.11, darkWood, lx, 0.20, 0.22);
    box(maru, 0.16, 0.07, 0.16, stoneMat, lx, 0.035, 0.22);
  }
  box(maru, 3.24, 0.18, 0.04, darkWood, 0, 0.16, 0.26);
  box(maru, 3.40, 0.06, 0.74, wood, 0, 0.39, 0);
  for (let i = 0; i < 4; i++) {
    box(maru, 3.38, 0.012, 0.012, darkWood, 0, 0.422, -0.24 + i * 0.16);
  }
  wear(box(maru, 1.36, 0.015, 0.58, '#CBB881', 0.72, 0.428, 0.02), 0.08);
  // Cushion (방석) & small enamel teapot on maru
  bulb(maru, 0.42, 0.06, 0.40, '#A8423B', 0.98, 0.455, 0.04, 8, 3);
  lathe(maru, [[0.01, 0], [0.075, 0.01], [0.08, 0.07], [0.045, 0.12], [0.055, 0.135]], '#D6A438', 10, 0.42, 0.44, 0.06);

  // 4. True open-frame sliding 창호지 doors (4-rail stiles + visible cream paper + fine lattice)
  const doorPaper = paint('#F4EDE0', { roughness: 0.88 });
  addLight(doorPaper, '#ffd382', 0.72, '#000000', 0);

  const makeSlidingDoor = (name, xPos, zPos) => {
    const d = part(name, stage, xPos, 1.20, zPos);
    const dw = 0.90, dh = 1.52, st = 0.065;
    // Open 4-rail wooden perimeter frame (paper inside is unobstructed!)
    box(d, dw, st, 0.046, darkWood, 0, dh / 2 - st / 2, 0);
    box(d, dw, st * 1.4, 0.046, darkWood, 0, -dh / 2 + st * 0.7, 0);
    box(d, st, dh, 0.046, darkWood, -dw / 2 + st / 2, 0, 0);
    box(d, st, dh, 0.046, darkWood, dw / 2 - st / 2, 0, 0);
    // Visible Changhoji paper pane
    box(d, dw - st * 1.8, dh - st * 2.2, 0.014, doorPaper, 0, 0.01, 0);
    // Fine traditional Korean lattice grid (문살)
    for (let c = -1; c <= 1; c++) {
      box(d, 0.016, dh - st * 2.2, 0.024, darkWood, c * 0.20, 0.01, 0);
    }
    for (let r = -2; r <= 2; r++) {
      box(d, dw - st * 1.8, 0.016, 0.024, darkWood, 0, r * 0.23 + 0.02, 0);
    }
    // Brass ring door pull (문고리)
    ring(d, 0.025, 0.006, '#C49A45', -0.32, -0.05, 0.032, 8, 4);
    return d;
  };
  makeSlidingDoor('doorL', 0.22, 1.51);
  const doorR = makeSlidingDoor('doorR', 1.08, 1.55);

  // 5. Left bay lattice window
  const windowGrp = part('window', stage, -1.76, 1.38, 1.52);
  windowUnit(windowGrp, 1.28, 0.96, 4, 3, '#4C3422', addLight, 0, 0, 0);

  // 6. Sloped blue corrugated slate roof + bargeboards + corner bricks + rafters + gutter
  const roof = part('roof', stage, 0, 2.36, -0.20);
  const slopeAngle = Math.atan2(0.98, 1.70);
  const roofPitchF = group(roof, 'pitchF', 0, 0.56, 1.08);
  roofPitchF.rotation.x = slopeAngle;
  wear(corrugatedRoof(roofPitchF, 6.48, 2.60, 0.048, 15, roofBlue, 0, 0, 0), 0.09);
  // Two weathered bricks weighting front corner against wind
  box(roofPitchF, 0.20, 0.08, 0.11, brickMat, 2.75, 0.06, 0.88);
  box(roofPitchF, 0.20, 0.08, 0.11, brickMat, 2.48, 0.06, 0.94);

  const roofPitchB = group(roof, 'pitchB', 0, 0.56, -1.08);
  roofPitchB.rotation.x = -slopeAngle;
  wear(corrugatedRoof(roofPitchB, 6.48, 2.60, 0.048, 15, roofBlue, 0, 0, 0), 0.09);

  wear(box(roof, 6.54, 0.11, 0.24, '#3D5A70', 0, 1.05, 0), 0.08);
  // Gable bargeboards (박공널) on left and right sides
  for (const bx of [-3.16, 3.16]) {
    const bf = box(roof, 0.06, 0.11, 2.52, darkWood, bx, 0.48, 1.04);
    bf.rotation.x = slopeAngle;
    const bb = box(roof, 0.06, 0.11, 2.52, darkWood, bx, 0.48, -1.04);
    bb.rotation.x = -slopeAngle;
  }
  for (let i = 0; i < 9; i++) {
    const rx = -2.88 + i * 0.72;
    const rafter = box(roof, 0.075, 0.09, 0.74, darkWood, rx, 0.05, 1.92);
    rafter.rotation.x = slopeAngle;
  }
  box(roof, 6.48, 0.075, 0.095, galvMat, 0, -0.18, 2.24);
  cyl(roof, 0.036, 0.036, 2.20, galvMat, 3.06, -1.25, 2.16, 8);

  // 7. Hanging eaves props (dried red chili string + corn cobs)
  const eavesProps = part('eavesProps', stage, -1.75, 2.18, 1.98);
  // Strings are drawn at 1/1.8 scale below; scaling the group makes them read from the yard.
  const EAVES_SCALE = 1.8;
  rod(eavesProps, [-0.52, 0, 0], [0.52, 0, 0], 0.012, '#8F7B58', 5);
  for (let i = 0; i < 5; i++) {
    const px = -0.44 + i * 0.14;
    const c = cone(eavesProps, 0.025, 0.14, '#B93424', px, -0.11, 0, 6);
    c.rotation.z = Math.PI + (i % 2 ? 0.12 : -0.12);
  }
  for (let i = 0; i < 3; i++) {
    const cx = 0.22 + i * 0.14;
    const cob = cyl(eavesProps, 0.024, 0.034, 0.18, '#DFB442', cx, -0.13, 0, 7);
    cob.rotation.z = (i - 1) * 0.08;
  }

  // 8. Side brick chimney + furnace mouth (아궁이) + stacked firewood (장작더미) + smoke pool
  // Right gable side, so the 3/4 front camera sees the chimney and its smoke
  const chimney = part('chimney', stage, 3.04, 0, -0.58);
  wear(box(chimney, 0.56, 0.76, 0.62, stoneMat, 0, 0.38, 0), 0.14);
  // Agungi furnace mouth + soot stain + iron fire door on front of chimney base
  box(chimney, 0.32, 0.34, 0.08, '#3B3631', 0, 0.24, 0.30);
  box(chimney, 0.24, 0.24, 0.04, '#59524B', 0, 0.21, 0.34);
  // Stacked firewood logs next to chimney
  for (let row = 0; row < 3; row++) {
    for (let k = 0; k < 3 - (row % 2); k++) {
      const lx = -0.12 + k * 0.13 + (row % 2 ? 0.06 : 0);
      const ly = 0.07 + row * 0.10;
      const log = cyl(chimney, 0.055, 0.055, 0.42, k % 2 ? '#7E5434' : '#6A4428', lx, ly, 0.76, 7);
      log.rotation.z = Math.PI / 2;
    }
  }
  wear(box(chimney, 0.42, 2.52, 0.42, brickMat, 0, 1.98, 0), 0.08);
  box(chimney, 0.50, 0.08, 0.50, '#8C8170', 0, 3.26, 0);
  const cap = group(chimney, 'chimneyCap', 0, 3.40, 0);
  for (const sx of [-0.15, 0.15]) cyl(cap, 0.016, 0.016, 0.14, galvMat, sx, -0.06, 0, 6);
  cone(cap, 0.30, 0.13, galvMat, 0, 0.04, 0, 8);

  const puffs = [];
  for (let i = 0; i < 6; i++) {
    const g = group(chimney, 'smoke' + i, 0, 3.38, 0);
    const m = paint('#DDD8CE', { transparent: true, depthWrite: false, opacity: 0.4 });
    bulb(g, 0.40, 0.32, 0.40, m, 0, 0, 0, 7, 4);
    puffs.push([g, m]);
  }

  return finish(2.5, (t, u, playing) => {
    eavesProps.scale.setScalar(EAVES_SCALE);
    eavesProps.rotation.z = 0.035 * wave(t, 0.45) + 0.14 * pulse(u, 0.12, 0.85) * wave(u, 2.6);
    eavesProps.rotation.x = 0.025 * wave(t + 0.4, 0.38);

    if (!playing) {
      puffs.forEach(([g, m], i) => {
        const q = (t * 0.28 + i / 6) % 1;
        g.visible = i < 3;
        if (g.visible) {
          g.position.set(q * 0.18, 3.38 + q * 0.95, q * 0.08);
          g.scale.setScalar(0.45 + q * 1.15);
          m.opacity = 0.42 * (1 - q) * Math.sin(q * Math.PI);
        }
      });
    } else {
      const doorOpen = pulse(u, 0.08, 0.88);
      doorR.position.x = 1.08 - 0.68 * ease(Math.min(1, doorOpen * 1.25));

      const bigCap = pulse(u, 0.62, 0.90);
      cap.position.y = 3.40 + bigCap * 0.24;
      cap.rotation.z = bigCap * 0.36;

      const bounce = pulse(u, 0.60, 0.86) * Math.abs(wave(u, 3));
      roof.position.y = 2.36 + bounce * 0.04;
      roof.scale.set(1 + bounce * 0.012, 1 - bounce * 0.025, 1 + bounce * 0.012);

      puffs.forEach(([g, m], i) => {
        const start = [0.06, 0.18, 0.30, 0.42, 0.54, 0.65][i];
        const dur = i === 5 ? 0.32 : 0.26;
        const q = (u - start) / dur;
        g.visible = q > 0 && q < 1;
        if (g.visible) {
          g.position.set(q * 0.22, 3.38 + q * (i === 5 ? 1.55 : 1.05), q * 0.12);
          g.scale.setScalar(0.55 + q * (i === 5 ? 2.8 : 1.5));
          m.opacity = 0.62 * (1 - q);
        }
      });
    }
  });
}
