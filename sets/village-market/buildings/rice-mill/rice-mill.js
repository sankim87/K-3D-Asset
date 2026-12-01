import * as THREE from 'three';
import {
  setup, group, paint, box, cyl, cone, bulb, rod, wire, gablePrism,
  corrugatedRoof, signBoard, grassTuft, wear, contactShadow,
  woodPbr, galvMetalPbr, texture, PALETTE, pulse, wave, TAU, SIGN_FONT
} from '../workshop.js';

export function createRiceMill(options = {}) {
  const { stage, part, addLight, finish } = setup('rice-mill', options);

  contactShadow(stage, 6.2, 5.0, 0, -0.05, 0.25);

  const clapboard = woodPbr('#8C6342', '#644228', { planks: 8 });
  const darkWood = woodPbr('#4D3421', '#2E1E12', { planks: 4 });
  const sidingMat = galvMetalPbr('#9CA1A4', { metalness: 0.26 });
  const roofMat = galvMetalPbr('#8F9598', { metalness: 0.34 });
  const ironMat = galvMetalPbr('#575550', { metalness: 0.48 });

  const sackTex = (label) => paint('#ffffff', {
    map: texture((c, s) => {
      c.fillStyle = '#C8B287';
      c.fillRect(0, 0, s, s);
      c.strokeStyle = 'rgba(92, 72, 42, 0.2)';
      for (let i = 0; i < s; i += 10) {
        c.beginPath(); c.moveTo(i, 0); c.lineTo(i, s); c.stroke();
        c.beginPath(); c.moveTo(0, i); c.lineTo(s, i); c.stroke();
      }
      c.fillStyle = '#8F3C2C';
      c.fillRect(24, 92, s - 48, 8);
      c.fillRect(24, 156, s - 48, 8);
      c.fillStyle = '#2B241D';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = `900 44px ${SIGN_FONT}`;
      c.fillText(label, s * 0.5, s * 0.5);
    }),
    roughness: 0.94
  });

  // 1. Stone foundation + loading step + wooden pallet + sack hand-truck (구루마)
  const base = part('base');
  wear(box(base, 4.76, 0.22, 3.82, '#999080', 0, 0.11, -0.10), 0.12);
  box(base, 2.38, 0.11, 0.44, '#8E8677', -0.45, 0.055, 1.98);
  box(base, 1.24, 0.09, 0.88, darkWood, 1.56, 0.045, 2.08);
  for (const [gx, gz] of [[-2.38, 1.82], [2.36, 1.82], [-2.36, -2.02], [2.36, -2.02]]) {
    grassTuft(base, gx, 0, gz, 1.0);
  }
  // Wooden sack hand-truck (구루마) leaning against right front wall
  const truck = group(base, 'handTruck', 2.44, 0, 1.38);
  truck.rotation.y = -0.35;
  truck.rotation.x = -0.18;
  for (const sx of [-0.18, 0.18]) {
    rod(truck, [sx, 0.12, 0], [sx, 1.18, 0], 0.022, '#6E4C2F', 6);
    cyl(truck, 0.11, 0.11, 0.04, '#3B3936', sx + (sx < 0 ? -0.04 : 0.04), 0.12, 0, 10).rotation.z = Math.PI / 2;
  }
  box(truck, 0.44, 0.04, 0.26, ironMat, 0, 0.12, 0.13);
  box(truck, 0.38, 0.04, 0.04, '#6E4C2F', 0, 0.65, 0);
  box(truck, 0.38, 0.04, 0.04, '#6E4C2F', 0, 0.96, 0);

  // 2. Tall mill body + timber knee-braces + louvered cupola + corrugated roof
  const body = part('body', stage, 0, 0.22, -0.10);
  wear(box(body, 4.42, 1.22, 3.48, clapboard, 0, 0.61, 0), 0.07);
  wear(box(body, 4.44, 1.44, 3.50, sidingMat, 0, 1.94, 0), 0.07);
  wear(gablePrism(body, 4.44, 1.04, 3.50, sidingMat, 0, 2.66, 0), 0.07);

  for (const sx of [-2.20, 2.20]) {
    for (const sz of [-1.72, 1.72]) {
      box(body, 0.13, 2.66, 0.13, darkWood, sx, 1.33, sz);
    }
    // Exposed diagonal timber knee-braces under front eaves
    rod(body, [sx, 2.18, 1.72], [sx * 0.85, 2.66, 1.72], 0.042, darkWood, 5);
  }

  // Interior grain hopper visible through the open barn doorway gap
  const millGlow = paint('#42372c', { roughness: 0.9 });
  addLight(millGlow, '#ffba5a', 1.25, '#2b241d', 0.06);
  box(body, 2.12, 2.02, 0.08, millGlow, -0.45, 1.01, 1.70);
  box(body, 2.26, 2.08, 0.08, darkWood, -0.45, 1.04, 1.72);
  // Mill machine + hopper set inside the doorway (flattened relief so it sits behind the door plane)
  const hopper = part('hopper', stage, -0.45, 0.22, 1.655);
  hopper.scale.z = 0.06;
  box(hopper, 0.56, 0.72, 0.34, '#6A472B', 0, 0.36, 0);
  cone(hopper, 0.44, 0.58, '#8C623D', 0, 0.98, 0, 4).rotation.x = Math.PI;
  box(hopper, 0.64, 0.08, 0.46, '#C8B287', 0, 1.29, 0);
  cyl(hopper, 0.16, 0.16, 0.2, '#4A4642', 0.30, 0.52, 0, 10).rotation.x = Math.PI / 2;
  box(hopper, 0.04, 1.1, 0.1, '#2F2C29', 0.30, 1.05, 0);

  const slope = Math.atan2(1.04, 2.22);
  const pitchL = group(body, 'roofL', -1.24, 3.12, 0);
  pitchL.rotation.z = slope;
  const sheetL = corrugatedRoof(pitchL, 3.92, 2.68, 0.045, 13, roofMat, 0, 0, 0);
  sheetL.rotation.y = Math.PI / 2;
  wear(sheetL, 0.09);

  const pitchR = group(body, 'roofR', 1.24, 3.12, 0);
  pitchR.rotation.z = -slope;
  const sheetR = corrugatedRoof(pitchR, 3.92, 2.68, 0.045, 13, roofMat, 0, 0, 0);
  sheetR.rotation.y = Math.PI / 2;
  wear(sheetR, 0.09);

  // Louvered ventilation cupola
  const cupola = group(body, 'cupola', 0, 3.62, -0.15);
  box(cupola, 0.88, 0.34, 0.88, darkWood, 0, 0.17, 0);
  for (let l = 0; l < 3; l++) {
    box(cupola, 0.72, 0.04, 0.92, '#7E8487', 0, 0.08 + l * 0.09, 0);
  }
  box(cupola, 0.96, 0.06, 0.96, '#7E8487', 0, 0.36, 0);
  cone(cupola, 0.68, 0.24, roofMat, 0, 0.50, 0, 4).rotation.y = Math.PI / 4;

  // 3. Mustard-yellow signboard ("떡방앗간")
  const signboard = part('signboard', stage, 0, 2.94, 1.72);
  signBoard(signboard, '떡방앗간', 2.44, 0.62, 0.08, {
    bg: '#D99B26',
    fg: '#2B241D',
    border: '#5A3E2A',
    sub: '방아 · 참기름 · 고추빻기'
  }, 0, 0, 0);

  // 4. Sliding barn doors with overhead iron rail + roller hangers
  const rail = group(stage, 'rail', -0.45, 2.34, 1.78);
  rod(rail, [-1.50, 0, 0], [1.50, 0, 0], 0.022, ironMat, 6);

  // Door boards run vertically: same wood maps turned 90 degrees
  const doorWood = woodPbr('#8C6342', '#644228', { planks: 5 });
  for (const key of ['map', 'roughnessMap', 'bumpMap', 'normalMap']) {
    const tex = doorWood[key];
    if (tex) { tex.center.set(0.5, 0.5); tex.rotation = Math.PI / 2; }
  }
  const makeBarnDoor = (name, x, z) => {
    const d = part(name, stage, x, 1.24, z);
    wear(box(d, 1.08, 2.04, 0.06, doorWood, 0, 0, 0), 0.09);
    box(d, 1.08, 0.08, 0.075, darkWood, 0, 0.94, 0);
    box(d, 1.08, 0.08, 0.075, darkWood, 0, -0.94, 0);
    // Vertical plank seams + two horizontal ledgers (Korean sliding plank door, no X-brace)
    for (const px of [-0.36, -0.12, 0.12, 0.36]) box(d, 0.014, 1.80, 0.066, '#3B2A1C', px, 0, 0);
    for (const ly of [-0.42, 0.42]) box(d, 1.08, 0.10, 0.08, darkWood, 0, ly, 0);
    for (const hx of [-0.36, 0.36]) {
      box(d, 0.05, 0.20, 0.03, ironMat, hx, 1.02, 0.035);
      cyl(d, 0.04, 0.04, 0.04, '#8A6242', hx, 1.11, 0.045, 8).rotation.x = Math.PI / 2;
    }
    return d;
  };
  makeBarnDoor('barnDoorL', -1.24, 1.72);
  const barnDoorR = makeBarnDoor('barnDoorR', 0.34, 1.76);

  // 5. Dual exterior pulleys + V-belt + rusted iron belt-guard frame
  const pulley = part('pulley', stage, -2.32, 1.46, 0.35);
  pulley.rotation.y = Math.PI / 2;
  cyl(pulley, 0.42, 0.42, 0.11, ironMat, 0, 0, 0, 14).rotation.x = Math.PI / 2;
  cyl(pulley, 0.12, 0.12, 0.18, PALETTE.rust, 0, 0, 0, 8).rotation.x = Math.PI / 2;
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 6;
    rod(pulley, [0, 0, 0.06], [0.38 * Math.cos(a), 0.38 * Math.sin(a), 0.06], 0.022, '#6E685F', 5);
  }
  const beltGroup = group(stage, 'beltDrive', -2.32, 0, 0);
  const smallPulley = group(beltGroup, 'smallPulley', 0, 0.88, 1.18);
  smallPulley.rotation.y = Math.PI / 2;
  cyl(smallPulley, 0.18, 0.18, 0.09, ironMat, 0, 0, 0, 10).rotation.x = Math.PI / 2;
  wire(beltGroup, [[-0.02, 1.84, 0.35], [-0.02, 1.05, 1.18], [-0.02, 0.72, 1.18], [-0.02, 1.08, 0.35], [-0.02, 1.84, 0.35]], 0.018, '#3B3935', 16, 4);
  // Rusted safety rail around belt
  rod(beltGroup, [-0.14, 0.72, 1.38], [-0.14, 1.86, 0.12], 0.016, PALETTE.rust, 5);
  rod(beltGroup, [-0.14, 0.72, 1.38], [0, 0.72, 1.38], 0.016, PALETTE.rust, 5);

  // 6. Side steam exhaust pipe with wall-collar brackets + steam pool
  const steamPipe = part('steamPipe', stage, -2.42, 0, -0.75);
  rod(steamPipe, [0.22, 1.65, 0], [0, 1.65, 0], 0.085, roofMat, 8);
  cyl(steamPipe, 0.08, 0.095, 2.24, roofMat, 0, 2.74, 0, 9);
  cyl(steamPipe, 0.11, 0.09, 0.12, PALETTE.rust, 0, 3.84, 0, 9);
  for (const cy of [2.15, 3.10]) cyl(steamPipe, 0.11, 0.11, 0.04, PALETTE.rust, 0, cy, 0, 8);

  const puffs = [];
  for (let i = 0; i < 4; i++) {
    const g = group(steamPipe, 'steam' + i, 0, 3.92, 0);
    const m = paint('#F4F2EC', { transparent: true, opacity: 0.6, roughness: 0.95 });
    bulb(g, 0.26, 0.24, 0.26, m, 0, 0, 0, 10, 6);
    puffs.push([g, m]);
  }

  // 7. Stenciled burlap rice sacks ("쌀" / "떡쌀") + open grain sack & scoop
  const sacks = part('sacks', stage, 1.56, 0.09, 2.08);
  const sackList = [];
  const sackMatA = sackTex('쌀');
  const sackMatB = sackTex('떡쌀');
  // Pillow-shaped sacks (0.55 x 0.18 x 0.35 m) laid flat in two tiers + one open sack
  for (const [idx, [sx, sy, sz, ry, kind]] of [
    [-0.29, 0.09, 0.12, 0.06, 'pillow'],
    [0.29, 0.09, 0.10, -0.08, 'pillow'],
    [0.00, 0.26, 0.11, 0.12, 'pillow'],
    [0.06, 0.15, -0.34, 0.20, 'open']
  ].entries()) {
    const s = group(sacks, 'sack', sx, sy, sz);
    s.rotation.y = ry;
    const mat = idx % 2 === 0 ? sackMatA : sackMatB;
    if (kind === 'pillow') {
      wear(bulb(s, 0.55, 0.18, 0.35, mat, 0, 0, 0, 10, 4), 0.10);
      for (const ex of [-0.27, 0.27]) bulb(s, 0.08, 0.1, 0.2, '#B09971', ex, 0, 0, 6, 3);
    } else {
      wear(bulb(s, 0.40, 0.30, 0.40, mat, 0, 0, 0, 8, 4), 0.10);
      // Open rice sack showing white rice grains & wooden scoop (되박)
      cyl(s, 0.13, 0.10, 0.06, '#F4EFE4', 0, 0.13, 0, 8);
      box(s, 0.09, 0.06, 0.09, '#A6784C', 0.05, 0.17, 0.02);
    }
    sackList.push(s);
  }

  return finish(2.5, (t, u, playing) => {
    if (!playing) {
      pulley.rotation.x = t * 2.2;
      smallPulley.rotation.x = t * 4.4;
      body.position.y = 0.22 + 0.004 * Math.abs(wave(t, 5));
      puffs.forEach(([g, m], i) => {
        const q = (t * 0.45 + i / 4) % 1;
        g.visible = i < 3;
        if (g.visible) {
          g.position.set(-q * 0.14, 3.92 + q * 0.95, 0);
          g.scale.setScalar(0.55 + q * 1.15);
          m.opacity = 0.42 * (1 - q);
        }
      });
    } else {
      pulley.rotation.x = t * 2.2 + TAU * 5 * u;
      smallPulley.rotation.x = t * 4.4 + TAU * 10 * u;
      const thump = pulse(u, 0.06, 0.86) * Math.abs(wave(u, 3.2));
      body.scale.set(1 + thump * 0.035, 1 - thump * 0.045, 1 + thump * 0.035);
      body.position.y = 0.22 + thump * 0.03;

      barnDoorR.position.x = 0.34 + 0.42 * pulse(u, 0.08, 0.85);
      signboard.rotation.z = 0.03 * pulse(u, 0.08, 0.82) * wave(u, 4);

      sackList.forEach((s, i) => {
        const hop = pulse(u, 0.12 + i * 0.08, 0.62 + i * 0.08);
        s.position.y += hop * 0.18;
      });

      puffs.forEach(([g, m], i) => {
        // each puff lives 0.8 s (0.32 of 2.5 s): scale 1 -> 2.5, opacity 0.6 -> 0
        const q = (u - 0.08 - i * 0.14) / 0.32;
        g.visible = q > 0 && q < 1;
        if (g.visible) {
          g.position.set(-q * 0.26, 3.92 + q * 1.5, q * 0.12);
          g.scale.setScalar(1 + q * 1.5);
          m.opacity = 0.6 * (1 - q);
        }
      });
    }
  });
}
