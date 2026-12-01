import * as THREE from 'three';
import {
  setup, group, paint, box, cyl, cone, bulb, rod, lathe,
  corrugatedRoof, signBoard, grassTuft, wear, contactShadow,
  plasterPbr, woodPbr, galvMetalPbr, stripedTex,
  PALETTE, pulse, wave, ease, texture, SIGN_FONT, TAU
} from '../workshop.js';

export function createGeneralStore(options = {}) {
  const { stage, part, addLight, finish } = setup('general-store', options);

  contactShadow(stage, 5.8, 4.8, 0, 0.2, 0.24);

  const plaster = plasterPbr('#DED0B2', '#B7A581');
  const wood = woodPbr('#895C3A', '#623E25', { planks: 6 });
  const darkWood = woodPbr('#533723', '#352214', { planks: 4 });
  const galvMat = galvMetalPbr('#969C9F');
  const awningMat = paint('#ffffff', { map: stripedTex('#C8743F', '#E6DCC4', 10), roughness: 0.84, side: THREE.DoubleSide });

  // 1. Concrete curb base + downspout + grass tufts
  const base = part('base');
  wear(box(base, 4.86, 0.18, 3.82, '#A59B8A', 0, 0.09, 0.02), 0.12);
  box(base, 2.24, 0.10, 0.44, '#9A9080', -0.58, 0.05, 1.98);
  cyl(base, 0.034, 0.034, 2.85, galvMat, 2.28, 1.48, 1.58, 8);
  for (const [gx, gz] of [[-2.42, 1.92], [2.42, 1.90], [-2.38, -1.86], [2.40, -1.86]]) {
    grassTuft(base, gx, 0, gz, 0.95);
  }

  // 2. Shop body + wooden wainscot + display window + retro parapet + corrugated roof
  const body = part('body', stage, 0, 0.18, -0.10);
  wear(box(body, 4.56, 2.74, 3.32, plaster, 0, 1.37, 0), 0.06);
  wear(box(body, 4.60, 0.86, 3.36, wood, 0, 0.43, 0), 0.08);
  wear(box(body, 4.64, 0.66, 0.24, '#D3C5A6', 0, 3.04, 1.56), 0.09);
  box(body, 2.98, 0.22, 0.24, '#CBBBA0', 0, 3.44, 1.56);
  box(body, 4.74, 0.09, 0.30, '#8D8473', 0, 3.38, 1.56);

  // Side display window (right front bay) with visible interior shelf & snack boxes
  const winGlow = paint('#4c4134', { roughness: 0.9 });
  addLight(winGlow, '#ffbe60', 1.05, '#2b241d', 0.05);
  box(body, 1.24, 1.00, 0.14, winGlow, 1.34, 1.48, 1.61);
  box(body, 1.32, 1.08, 0.08, darkWood, 1.34, 1.48, 1.66);
  box(body, 1.16, 0.04, 0.14, wood, 1.34, 1.32, 1.64);
  for (const [bx, col] of [[1.04, '#D64B3A'], [1.32, '#E2B33C'], [1.60, '#2E6896']]) {
    box(body, 0.18, 0.24, 0.10, col, bx, 1.46, 1.66);
  }
  const dispGlass = paint('#88a1a8', { roughness: 0.18, metalness: 0.12, transparent: true, opacity: 0.42 });
  box(body, 1.20, 0.96, 0.016, dispGlass, 1.34, 1.48, 1.69);

  // Vintage wall placard ("얼음과자") on left pier
  signBoard(body, '얼음과자', 0.46, 0.72, 0.025, {
    bg: '#EFE7D2',
    fg: '#2B5B84',
    border: '#C8743F',
    vertical: true
  }, -1.98, 1.42, 1.68);

  const roofPitch = group(body, 'tinRoof', 0, 2.82, -0.08);
  roofPitch.rotation.x = -0.16;
  wear(corrugatedRoof(roofPitch, 4.88, 3.55, 0.045, 14, galvMat, 0, 0, 0), 0.10);

  // 3. Signboard ("만물상회") + twin gooseneck lamps
  const signboard = part('signboard', stage, 0, 3.16, 1.62);
  signBoard(signboard, '만물상회', 2.72, 0.68, 0.08, {
    bg: '#EFE7D2',
    fg: '#33261C',
    border: '#C8743F',
    sub: '과자 · 문방구 · 잡화'
  }, 0, 0, 0);
  for (const sx of [-0.92, 0.92]) {
    rod(signboard, [sx, 0.36, 0.02], [sx, 0.46, 0.28], 0.016, '#4C4A46', 5);
    cone(signboard, 0.09, 0.08, '#4E5B52', sx, 0.43, 0.30, 8);
    const bulbMat = paint('#EFE7CE', { roughness: 0.3 });
    addLight(bulbMat, '#ffd070', 1.65, '#000000', 0);
    bulb(signboard, 0.07, 0.07, 0.07, bulbMat, sx, 0.39, 0.30, 7, 4);
  }

  // 4. Striped orange awning + individual scalloped valance flaps + hand crank
  const awning = part('awning', stage, 0, 2.52, 1.56);
  const canopy = box(awning, 4.44, 0.045, 1.06, awningMat, 0, -0.16, 0.48);
  canopy.rotation.x = 0.32;
  const valance = group(awning, 'valance', 0, -0.32, 0.98);
  for (let i = 0; i < 8; i++) {
    const fx = -1.94 + i * 0.555;
    box(valance, 0.54, 0.18, 0.024, i % 2 === 0 ? '#C8743F' : '#EFE7D2', fx, -0.09, 0);
  }
  for (const sx of [-2.12, 2.12]) {
    rod(awning, [sx, -0.45, 0.02], [sx, -0.30, 0.92], 0.015, '#595753', 5);
  }
  rod(awning, [2.16, -0.02, 0.04], [2.16, -0.78, 0.04], 0.012, '#6A6E72', 5);

  // 5. Sliding glass doors + interior glow
  const shopGlow = paint('#4c4134', { roughness: 0.9 });
  addLight(shopGlow, '#ffbd60', 1.15, '#332c24', 0.05);
  box(body, 2.14, 1.88, 0.14, shopGlow, -0.58, 0.98, 1.61);
  box(body, 2.26, 1.96, 0.10, darkWood, -0.58, 0.98, 1.65);

  const glassMat = paint('#9FB4B8', { roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.45 });
  addLight(glassMat, '#ffd68a', 0.65, '#000000', 0);
  // 80s aluminium sash sliding doors with a red vinyl lettering sheet on the glass
  const sashMat = galvMetalPbr('#B8B6AE', { metalness: 0.45 });
  const letterMat = paint('#ffffff', {
    map: texture((c, s) => {
      c.clearRect(0, 0, s, s);
      c.fillStyle = 'rgba(176, 52, 40, 0.92)';
      c.font = `900 ${Math.round(s * 0.2)}px ${SIGN_FONT}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      const words = ['과자', '라면', '담배'];
      words.forEach((w, i) => c.fillText(w, s * 0.5, s * (0.22 + i * 0.28)));
    }, 256),
    transparent: true,
    depthWrite: false,
    roughness: 0.6
  });

  const makeDoor = (name, x, z, lettered) => {
    const d = part(name, stage, x, 1.16, z);
    for (const sx of [-0.51, 0.51]) box(d, 0.06, 1.88, 0.06, sashMat, sx, 0, 0);
    box(d, 1.08, 0.07, 0.06, sashMat, 0, 0.905, 0);
    box(d, 1.08, 0.07, 0.06, sashMat, 0, 0.12, 0);
    box(d, 0.96, 0.98, 0.02, glassMat, 0, 0.55, 0.004);
    box(d, 0.96, 0.74, 0.03, sashMat, 0, -0.52, 0.004);
    box(d, 1.08, 0.08, 0.06, sashMat, 0, -0.9, 0);
    box(d, 0.04, 0.18, 0.04, '#7F7C74', -0.40, 0.1, 0.036);
    if (lettered) box(d, 0.62, 0.62, 0.004, letterMat, 0.05, 0.55, 0.018);
    return d;
  };
  makeDoor('doorL', -1.08, 1.56, true);
  const doorR = makeDoor('doorR', -0.06, 1.59, false);

  // Round red "담배" tobacco sign sticking out at the right corner (80s corner-shop staple)
  const tobacco = group(body, 'tobaccoSign', 2.36, 2.62, 1.70);
  rod(tobacco, [-0.06, 0, 0], [0.18, 0, 0], 0.014, '#4C4A46', 5);
  const tobaccoFace = paint('#ffffff', {
    map: texture((c, s) => {
      c.fillStyle = '#B23B2E';
      c.beginPath(); c.arc(s / 2, s / 2, s * 0.48, 0, TAU); c.fill();
      c.strokeStyle = '#E6DCC4'; c.lineWidth = s * 0.04;
      c.beginPath(); c.arc(s / 2, s / 2, s * 0.4, 0, TAU); c.stroke();
      c.fillStyle = '#F1E8D2';
      c.font = `900 ${Math.round(s * 0.3)}px ${SIGN_FONT}`;
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('담배', s / 2, s / 2 + 4);
    }, 256),
    roughness: 0.7
  });
  const disc = cyl(tobacco, 0.24, 0.24, 0.04, tobaccoFace, 0.32, 0, 0, 16);
  disc.rotation.z = Math.PI / 2;
  wear(disc, 0.12);

  // Stacked yellow plastic beer crates against the right side wall
  const sideStack = group(base, 'beerCrates', 2.62, 0.18, -0.6);
  for (const [cx, cy, cz, ry] of [[0, 0, 0, 0.04], [0, 0, 0.44, -0.06], [0.02, 0.3, 0.2, 0.1]]) {
    const cr = box(sideStack, 0.36, 0.28, 0.42, '#C9A63C', cx, cy + 0.14, cz);
    cr.rotation.y = ry;
    wear(cr, 0.12);
    for (let k = 0; k < 3; k++) cyl(sideStack, 0.03, 0.03, 0.1, '#6E4B2A', cx - 0.1 + k * 0.1, cy + 0.31, cz, 6);
  }

  // 6. Display counter + lathe candy jars + bottle crate + coin gacha dispenser (뽑기)
  const stallDisplay = part('stallDisplay', stage, 1.38, 0.18, 1.84);
  box(stallDisplay, 1.48, 0.72, 0.54, wood, 0, 0.36, 0);
  const tilt = box(stallDisplay, 1.52, 0.06, 0.64, '#9B6C47', 0, 0.74, 0.04);
  tilt.rotation.x = 0.18;

  const jars = [];
  const candyColors = ['#D64B3A', '#E2B33C', '#5CA06B'];
  const jarGlass = paint('#E2ECEB', { roughness: 0.16, metalness: 0.08, transparent: true, opacity: 0.52 });
  for (let i = 0; i < 3; i++) {
    const j = group(stallDisplay, 'jar' + i, -0.44 + i * 0.44, 0.78, 0.02);
    lathe(j, [[0.01, 0], [0.095, 0], [0.108, 0.04], [0.108, 0.19], [0.075, 0.23], [0.075, 0.25]], jarGlass, 10);
    bulb(j, 0.14, 0.14, 0.14, candyColors[i], 0, 0.10, 0, 7, 4);
    cyl(j, 0.084, 0.088, 0.045, '#C44536', 0, 0.26, 0, 9);
    jars.push(j);
  }
  const crates = [];
  for (let i = 0; i < 2; i++) {
    const c = group(stallDisplay, 'crate' + i, -0.36 + i * 0.72, 0, 0.42);
    wear(box(c, 0.52, 0.32, 0.38, '#A67A4F', 0, 0.16, 0), 0.10);
    if (i === 0) {
      // Wooden soda bottle crate with 6 bottles
      for (let bx = 0; bx < 3; bx++) {
        for (let bz = 0; bz < 2; bz++) {
          const bCol = (bx + bz) % 2 ? '#4D8053' : '#8C522E';
          cyl(c, 0.028, 0.032, 0.18, bCol, -0.14 + bx * 0.14, 0.36, -0.07 + bz * 0.14, 7);
        }
      }
    } else {
      bulb(c, 0.16, 0.14, 0.16, '#588B53', -0.10, 0.33, 0, 7, 3);
      bulb(c, 0.15, 0.13, 0.15, '#E2BA4B', 0.10, 0.32, 0.02, 7, 3);
    }
    crates.push(c);
  }

  // Retro coin capsule dispenser (뽑기 기계) beside display stand
  const gacha = group(stallDisplay, 'gacha', 0.96, 0, 0.04);
  box(gacha, 0.28, 0.54, 0.28, '#C83B2B', 0, 0.27, 0);
  box(gacha, 0.10, 0.10, 0.03, '#AEB4B7', 0, 0.36, 0.145);
  cyl(gacha, 0.13, 0.13, 0.24, jarGlass, 0, 0.66, 0, 10);
  for (let k = 0; k < 5; k++) {
    bulb(gacha, 0.08, 0.08, 0.08, ['#E68A3E', '#3A7CA5', '#E2B33C', '#D64B3A', '#588B53'][k], Math.cos(k * 1.3) * 0.05, 0.60 + (k % 2) * 0.07, Math.sin(k * 1.3) * 0.05, 6, 3);
  }
  cyl(gacha, 0.14, 0.14, 0.04, '#C83B2B', 0, 0.80, 0, 10);

  // 7. Side wooden bench
  const bench = part('bench', stage, -1.62, 0.18, 2.02);
  box(bench, 1.18, 0.05, 0.36, wood, 0, 0.38, 0);
  for (const bx of [-0.46, 0.46]) box(bench, 0.07, 0.38, 0.32, darkWood, bx, 0.19, 0);

  return finish(2.4, (t, u, playing) => {
    valance.rotation.x = 0.05 * wave(t, 0.55) + 0.22 * pulse(u, 0.15, 0.85) * wave(u, 3.2);
    if (!playing) return;

    const open = pulse(u, 0.08, 0.86);
    doorR.position.x = -0.06 - 0.72 * ease(Math.min(1, open * 1.3));
    signboard.rotation.z = 0.04 * pulse(u, 0.1, 0.75) * wave(u, 4);
    awning.scale.set(1, 1 + 0.12 * pulse(u, 0.12, 0.72), 1 + 0.08 * pulse(u, 0.12, 0.72));

    jars.forEach((j, i) => {
      const h = pulse(u, 0.14 + i * 0.08, 0.58 + i * 0.08);
      j.position.y = 0.78 + h * 0.40;
      j.scale.set(1 - h * 0.1, 1 + h * 0.18, 1 - h * 0.1);
    });
    crates.forEach((c, i) => {
      const h = pulse(u, 0.28 + i * 0.10, 0.72 + i * 0.10);
      c.position.y = h * 0.14;
    });
    gacha.rotation.z = 0.07 * pulse(u, 0.16, 0.76) * wave(u, 5);
  });
}
