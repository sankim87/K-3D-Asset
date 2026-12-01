import * as THREE from 'three';
import {
  setup, group, paint, box, cyl, cone, bulb, rod, lathe, wire, ring,
  saggingRoof, signBoard, grassTuft, wear, contactShadow,
  tarpPbr, woodPbr, galvMetalPbr, texture, PALETTE, TAU, pulse, wave
} from '../workshop.js';

export function createMarketStall(options = {}) {
  const { stage, part, addLight, finish } = setup('market-stall', options);

  contactShadow(stage, 4.4, 3.0, 0, 0.1, 0.24);

  const tealTarp = tarpPbr('#5d8a82');
  const pipeMat = galvMetalPbr('#878D90');
  const wood = woodPbr('#8C613D', '#624024', { planks: 5 });
  const darkWood = woodPbr('#573B25', '#3A2616', { planks: 4 });
  const bambooMat = paint('#C19F66', { roughness: 0.88, side: THREE.DoubleSide });

  // 1. Pipe frame + concrete anchor weights + tie-down ropes + grass tufts
  const frame = part('frame');
  for (const sx of [-1.62, 1.62]) {
    for (const sz of [-0.92, 0.92]) {
      wear(cyl(frame, 0.13, 0.15, 0.16, '#968E7E', sx, 0.08, sz, 7), 0.14);
      cyl(frame, 0.026, 0.026, sz > 0 ? 2.15 : 2.38, pipeMat, sx, (sz > 0 ? 2.15 : 2.38) * 0.5 + 0.08, sz, 7);
    }
    rod(frame, [sx, 2.44, -0.92], [sx, 2.22, 0.92], 0.022, pipeMat, 6);
    wire(frame, [[sx * 1.08, 2.22, 0.96], [sx * 1.06, 1.25, 0.95], [sx, 0.16, 0.92]], 0.008, '#96866A', 8, 4);
  }
  rod(frame, [-1.72, 2.74, 0], [1.72, 2.74, 0], 0.024, pipeMat, 6);
  rod(frame, [-1.68, 2.22, 0.92], [1.68, 2.22, 0.92], 0.022, pipeMat, 6);
  rod(frame, [-1.68, 2.44, -0.92], [1.68, 2.44, -0.92], 0.022, pipeMat, 6);
  for (const sx of [-1.62, 1.62]) {
    rod(frame, [sx, 2.74, 0], [sx, 2.22, 0.92], 0.02, pipeMat, 6);
    rod(frame, [sx, 2.74, 0], [sx, 2.44, -0.92], 0.02, pipeMat, 6);
  }
  grassTuft(frame, -1.78, 0, 0.98, 0.9);
  grassTuft(frame, 1.76, 0, -0.96, 0.85);

  // 2. Catenary-draped sagging teal tarp canopy + scalloped valence flaps
  const canopy = part('canopy', stage, 0, 2.52, 0);
  const frontRoof = saggingRoof(canopy, 3.58, 1.20, 0.075, 10, 5, tealTarp, 0, -0.04, 0.52);
  frontRoof.rotation.x = 0.44;
  const backRoof = saggingRoof(canopy, 3.58, 1.20, 0.065, 10, 5, tealTarp, 0, 0.06, -0.52);
  backRoof.rotation.x = -0.28;

  const frontFlap = group(canopy, 'frontFlap', 0, -0.34, 1.05);
  for (let i = 0; i < 8; i++) {
    box(frontFlap, 0.43, 0.22, 0.018, tealTarp, -1.52 + i * 0.434, -0.10, (i % 2) * 0.008);
  }
  box(canopy, 0.02, 0.36, 2.02, tealTarp, -1.76, -0.24, 0.04);
  box(canopy, 0.02, 0.36, 2.02, tealTarp, 1.76, -0.24, 0.04);
  // Side flaps are lashed to the roof edge with three rope ties per side
  for (const sx of [-1.76, 1.76]) {
    for (const [tz, ty] of [[0.25, 0.088], [-0.2, 0.152], [-0.65, 0.023]]) {
      rod(canopy, [sx, -0.08, tz], [sx * 1.004, ty - 0.01, tz], 0.007, '#C8B48A', 4);
      bulb(canopy, 0.035, 0.03, 0.035, '#C8B48A', sx, -0.07, tz, 5, 3);
    }
  }

  // 3. Classic green-enameled / white-lined market lamp pivoted cleanly under ridge pole
  const lamp = part('lamp', stage, -0.15, 2.71, 0.04);
  rod(lamp, [0, 0, 0], [0, -0.52, 0], 0.01, '#3D3B37', 5);
  cone(lamp, 0.17, 0.09, '#3A634C', 0, -0.535, 0, 10);
  cone(lamp, 0.15, 0.07, '#EFECE2', 0, -0.555, 0, 10);
  const bulbMat = paint('#F4ECCE', { roughness: 0.22 });
  addLight(bulbMat, '#ffd46b', 1.85, '#4c4636', 0.12);
  bulb(lamp, 0.11, 0.13, 0.11, bulbMat, 0, -0.60, 0, 8, 4);

  // 4. Slanted wooden counter + crates + "시골채소" & "천원" signs + red chili crate
  const counter = part('counter', stage, -0.15, 0, 0.15);
  for (const cx of [-1.25, 0, 1.25]) {
    box(counter, 0.08, 0.72, 0.08, darkWood, cx, 0.36, 0.36);
    box(counter, 0.08, 0.84, 0.08, darkWood, cx, 0.42, -0.36);
  }
  const plankTop = box(counter, 2.86, 0.055, 0.98, wood, 0, 0.78, 0);
  plankTop.rotation.x = 0.14;
  wear(box(counter, 0.64, 0.34, 0.52, '#A57C4F', -0.78, 0.17, 0.06), 0.10);
  wear(box(counter, 0.64, 0.34, 0.52, '#997146', 0.56, 0.17, 0.08), 0.10);

  signBoard(counter, '시골채소', 0.72, 0.30, 0.025, {
    bg: '#EFE7D2',
    fg: '#2B241D',
    border: '#2B857D'
  }, -0.82, 0.58, 0.48);

  signBoard(counter, '천원', 0.28, 0.16, 0.02, {
    bg: '#F4E5AE',
    fg: '#B83424',
    border: '#5A3E2A'
  }, 0.72, 0.92, 0.44);

  // Small 4th wooden chili crate on far right counter edge
  const chiliBox = group(counter, 'chiliBox', 1.24, 0.80, -0.08);
  chiliBox.rotation.x = 0.14;
  box(chiliBox, 0.36, 0.12, 0.32, '#9B6F46', 0, 0.06, 0);
  for (let k = 0; k < 6; k++) {
    const ch = cone(chiliBox, 0.024, 0.11, '#C43828', -0.09 + (k % 3) * 0.09, 0.14, (k < 3 ? -0.06 : 0.06), 5);
    ch.rotation.z = 1.3 + (k % 2) * 0.3;
  }

  // 5. Three woven bamboo 소쿠리 baskets with braided rim coils + abundant produce
  const baskets = [];
  const makeBasket = (name, x, fillFn) => {
    const b = part(name, stage, x, 0.80, 0.18);
    b.rotation.x = 0.14;
    wear(lathe(b, [[0.01, 0], [0.22, 0], [0.32, 0.13], [0.35, 0.18], [0.32, 0.18], [0.20, 0.02]], bambooMat, 12), 0.08);
    ring(b, 0.335, 0.018, '#A9854E', 0, 0.18, 0, 12, 4).rotation.x = Math.PI / 2;
    fillFn(b);
    baskets.push(b);
  };
  makeBasket('basket0', -1.04, b => {
    for (const [rx, rz, a] of [[-0.08, 0, 0.4], [0.09, 0.05, -0.3], [0, -0.09, 0.2]]) {
      const r = cyl(b, 0.05, 0.065, 0.20, '#EDE9DB', rx, 0.11, rz, 8);
      r.rotation.z = a;
      bulb(b, 0.09, 0.07, 0.09, '#5E8A47', rx - a * 0.09, 0.19, rz, 6, 3);
    }
  });
  makeBasket('basket1', -0.16, b => {
    for (const [cx, cz] of [[-0.10, 0.04], [0.10, -0.02], [0, -0.10]]) {
      bulb(b, 0.19, 0.17, 0.18, '#8DA868', cx, 0.13, cz, 7, 4);
    }
    // Green onion stalks bundle
    for (let k = 0; k < 3; k++) {
      rod(b, [-0.14, 0.20, 0.08 + k * 0.03], [0.16, 0.25, 0.06 + k * 0.03], 0.016, '#5D8A46', 5);
    }
  });
  makeBasket('basket2', 0.70, b => {
    for (let k = 0; k < 7; k++) {
      const ang = k * 1.05;
      const rr = k === 0 ? 0 : 0.13;
      bulb(b, 0.11, 0.095, 0.11, k % 2 ? '#E06E27' : '#D4482A', Math.cos(ang) * rr, k === 0 ? 0.18 : 0.12, Math.sin(ang) * rr, 7, 4);
    }
  });

  // Red rubber 다라이 (0.6 m) of cabbages on the ground in front of the counter
  const darai = part('darai', stage, -0.62, 0, 1.02);
  lathe(darai, [[0.01, 0], [0.24, 0], [0.29, 0.19], [0.305, 0.21], [0.29, 0.215], [0.235, 0.03]], '#B8352A', 16);
  for (const [cx, cz] of [[-0.1, 0.02], [0.1, -0.04], [0.0, 0.1]]) bulb(darai, 0.17, 0.15, 0.17, '#9CB873', cx, 0.17, cz, 7, 4);

  // 6. Hanging spring scale with printed circular dial face + 3 chains
  const dialMat = paint('#ffffff', {
    map: texture((c, s) => {
      c.fillStyle = '#EFE7D2';
      c.fillRect(0, 0, s, s);
      c.strokeStyle = '#332C24';
      c.lineWidth = 8;
      c.beginPath(); c.arc(s / 2, s / 2, s * 0.42, 0, TAU); c.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i * TAU) / 12;
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(s / 2 + Math.cos(a) * s * 0.3, s / 2 + Math.sin(a) * s * 0.3);
        c.lineTo(s / 2 + Math.cos(a) * s * 0.4, s / 2 + Math.sin(a) * s * 0.4);
        c.stroke();
      }
      c.strokeStyle = '#C83B2B';
      c.lineWidth = 5;
      c.beginPath(); c.moveTo(s / 2, s / 2); c.lineTo(s / 2 + 48, s / 2 - 42); c.stroke();
    }),
    roughness: 0.5
  });
  const scale = part('scale', stage, 1.38, 2.20, 0.88);
  rod(scale, [0, 0, 0], [0, -0.22, 0], 0.008, '#4E4C47', 4);
  cyl(scale, 0.115, 0.115, 0.045, '#595753', 0, -0.32, 0, 10).rotation.x = Math.PI / 2;
  cyl(scale, 0.095, 0.095, 0.01, dialMat, 0, -0.32, 0.025, 10).rotation.x = Math.PI / 2;
  for (let i = 0; i < 3; i++) {
    const a = (i * TAU) / 3;
    rod(scale, [0, -0.43, 0], [Math.cos(a) * 0.16, -0.60, Math.sin(a) * 0.16], 0.005, '#5C5A55', 4);
  }
  lathe(scale, [[0.01, -0.68], [0.16, -0.66], [0.20, -0.60]], '#9AA0A3', 10);

  return finish(2.2, (t, u, playing) => {
    lamp.rotation.z = 0.06 * wave(t, 0.48) + 0.34 * pulse(u, 0.08, 0.86) * wave(u, 3.1);
    scale.rotation.z = 0.04 * wave(t + 0.3, 0.42) + 0.22 * pulse(u, 0.1, 0.84) * wave(u, 2.7);
    frontFlap.rotation.x = -0.06 + 0.06 * wave(t, 0.65);

    // Lamp material is restored to its idle (day or dusk) values by finish() every gag frame,
    // so the flash below is added on top and never sticks after the gag.
    if (playing) {
      const billow = pulse(u, 0.08, 0.78);
      canopy.position.y = 2.52 + billow * 0.12;
      canopy.scale.set(1, 1 + billow * 0.16, 1);

      const flash = pulse(u, 0.12, 0.72) * (0.5 + 0.5 * Math.abs(wave(u, 6)));
      bulbMat.emissive.lerp(new THREE.Color('#ffd46b'), Math.min(1, flash * 1.5));
      bulbMat.emissiveIntensity += flash * 2.0;

      baskets.forEach((b, i) => {
        const hop = pulse(u, 0.12 + i * 0.10, 0.64 + i * 0.10);
        b.position.y = 0.80 + hop * 0.28;
        b.scale.set(1 + hop * 0.12, 1 - hop * 0.14, 1 + hop * 0.12);
      });
    }
  });
}
