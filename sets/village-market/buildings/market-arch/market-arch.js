import * as THREE from 'three';
import {
  setup, group, paint, box, cyl, cone, bulb, rod, wire,
  signBoard, grassTuft, wear, contactShadow,
  galvMetalPbr, texture, PALETTE, pulse, wave
} from '../workshop.js';

export function createMarketArch(options = {}) {
  const { stage, part, addLight, finish } = setup('market-arch', options);

  contactShadow(stage, 7.6, 2.2, 0, 0.1, 0.24);

  const trussMat = galvMetalPbr('#757B7E', { metalness: 0.40 });
  const pedMat = paint('#9E9584', { roughness: 0.9 });
  const crimsonMat = paint('#A83248', { roughness: 0.72 });
  const goldMat = paint('#E2B44B', { roughness: 0.48, metalness: 0.28 });
  const tileMat = paint('#54585C', { roughness: 0.85 });

  const hazardMat = paint('#ffffff', {
    map: texture((c, s) => {
      c.fillStyle = '#E6B422';
      c.fillRect(0, 0, s, s);
      c.fillStyle = '#36332D';
      for (let i = -2; i < 7; i++) {
        c.beginPath();
        c.moveTo(i * 64, 0);
        c.lineTo(i * 64 + 30, 0);
        c.lineTo(i * 64 - 64, s);
        c.lineTo(i * 64 - 94, s);
        c.closePath();
        c.fill();
      }
    }),
    roughness: 0.86
  });

  // 1. Concrete pedestals with yellow/black hazard bumper bands + open steel truss pillars
  const buildPillar = (name, x) => {
    const p = part(name, stage, x, 0, 0);
    wear(box(p, 0.66, 0.44, 0.66, pedMat, 0, 0.22, 0), 0.14);
    box(p, 0.68, 0.28, 0.68, hazardMat, 0, 0.56, 0);
    box(p, 0.74, 0.10, 0.74, '#8A8272', 0, 0.75, 0);
    for (const sx of [-0.18, 0.18]) {
      for (const sz of [-0.18, 0.18]) {
        cyl(p, 0.032, 0.036, 3.04, trussMat, sx, 2.32, sz, 6);
      }
    }
    for (let k = 0; k < 5; k++) {
      const y0 = 0.92 + k * 0.56;
      const y1 = y0 + 0.56;
      rod(p, [-0.18, y0, 0.18], [0.18, y1, 0.18], 0.015, trussMat, 5);
      rod(p, [0.18, y0, -0.18], [-0.18, y1, -0.18], 0.015, trussMat, 5);
      box(p, 0.42, 0.04, 0.42, trussMat, 0, y1, 0);
    }
    grassTuft(p, x < 0 ? -0.42 : 0.42, 0, 0.36, 1.0);
    return p;
  };
  buildPillar('pillarL', -2.86);
  const pillarR = buildPillar('pillarR', 2.86);
  // Side vertical plaque ("오일장 · 2·7일") on pillarR
  signBoard(pillarR, '오일장', 0.28, 0.68, 0.04, {
    bg: '#EFE7D2',
    fg: '#A83248',
    border: '#4F3523',
    vertical: true
  }, 0, 1.85, 0.24);

  // 2. Gently cambered arched steel truss beam
  const archBeam = part('archBeam', stage, 0, 3.74, 0);
  const topArch = [];
  const botArch = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const x = -3.05 + t * 6.10;
    const camber = 0.32 * Math.sin(t * Math.PI);
    topArch.push([x, 0.32 + camber, 0]);
    botArch.push([x, -0.20 + camber * 0.72, 0]);
  }
  for (const sz of [-0.18, 0.18]) {
    wire(archBeam, topArch.map(([x, y]) => [x, y, sz]), 0.036, trussMat, 16, 5);
    wire(archBeam, botArch.map(([x, y]) => [x, y, sz]), 0.034, trussMat, 16, 5);
    for (let i = 0; i < 8; i++) {
      rod(archBeam, [botArch[i][0], botArch[i][1], sz], [topArch[i + 1][0], topArch[i + 1][1], sz], 0.018, trussMat, 5);
    }
  }
  for (let i = 1; i < 8; i++) {
    rod(archBeam, [topArch[i][0], topArch[i][1], -0.18], [topArch[i][0], topArch[i][1], 0.18], 0.018, trussMat, 5);
  }

  // 3. Main crimson signboard ("읍내시장") + tile eaves crown + 10 marquee bulbs (mounted cleanly forward at z = 0.28)
  const signMain = part('signMain', stage, 0, 3.92, 0.28);
  wear(box(signMain, 4.24, 1.06, 0.18, crimsonMat, 0, 0, 0), 0.08);
  signBoard(signMain, '읍내시장', 4.02, 0.90, 0.14, {
    bg: '#A83248',
    fg: '#EFE7D2',
    border: '#E2B44B',
    frame: '#4F3523',
    sub: '전통오일장 · 환영'
  }, 0, 0, 0.05);

  // Miniature clay-tile eaves roof on top of signboard
  const eaveF = box(signMain, 4.54, 0.07, 0.28, tileMat, 0, 0.59, 0.10);
  eaveF.rotation.x = 0.26;
  const eaveB = box(signMain, 4.54, 0.07, 0.28, tileMat, 0, 0.59, -0.06);
  eaveB.rotation.x = -0.26;
  box(signMain, 4.58, 0.08, 0.12, '#3D4044', 0, 0.65, 0.02);
  cone(signMain, 0.14, 0.28, goldMat, 0, 0.80, 0.02, 6);
  for (const sx of [-2.02, 2.02]) bulb(signMain, 0.14, 0.18, 0.14, goldMat, sx, 0.72, 0.02, 6, 4);

  // 10 warm glowing marquee perimeter bulbs along top/bottom of signboard
  const marqueeMats = [];
  for (let i = 0; i < 10; i++) {
    const bx = -1.80 + (i % 5) * 0.90;
    const by = i < 5 ? 0.48 : -0.48;
    const bm = paint('#F6E8BE', { roughness: 0.25 });
    addLight(bm, '#ffd260', 1.45, '#000000', 0);
    bulb(signMain, 0.075, 0.075, 0.06, bm, bx, by, 0.135, 6, 4);
    marqueeMats.push(bm);
  }

  // 4. Twin vintage globe street lamps
  const lampMats = [];
  for (const [n, sx] of [['lampL', -2.56], ['lampR', 2.56]]) {
    const l = part(n, stage, sx, 3.44, 0.22);
    rod(l, [0, 0, -0.18], [0, 0.14, 0.16], 0.022, '#4C4A46', 6);
    cone(l, 0.18, 0.10, '#4F5A52', 0, 0.12, 0.16, 8);
    const gm = paint('#EFE7CE', { roughness: 0.28 });
    addLight(gm, '#ffd166', 1.7, '#000000', 0);
    lampMats.push(gm);
    bulb(l, 0.24, 0.26, 0.24, gm, 0, -0.02, 0.16, 9, 5);
  }

  // 5. Sagging rope with 11 hinged triangular pennant flags
  const pennants = part('pennants', stage, 0, 3.24, 0.22);
  const ropePts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const x = -2.55 + t * 5.10;
    const y = -0.34 * Math.sin(t * Math.PI);
    ropePts.push([x, y, 0]);
  }
  wire(pennants, ropePts, 0.01, '#8C7A5C', 16, 4);

  const flags = [];
  const flagCols = ['#EFE7D2', '#8A8F5A', '#C84B31', '#D99B26'];
  for (let i = 0; i < 11; i++) {
    const t = (i + 1) / 12;
    const x = -2.55 + t * 5.10;
    const y = -0.34 * Math.sin(t * Math.PI);
    const f = group(pennants, 'flag' + i, x, y, 0);
    const c = cone(f, 0.11, 0.27, flagCols[i % 4], 0, -0.135, 0, 3);
    c.rotation.x = Math.PI;
    c.scale.set(1, 1, 0.15);
    flags.push(f);
  }

  // 6. Sparkle pool above signboard
  const sparkles = [];
  for (let i = 0; i < 6; i++) {
    const g = group(stage, 'sparkle' + i, -1.5 + i * 0.6, 4.65, 0.30);
    const m = paint('#F4CB58', { emissive: '#ffcf54', emissiveIntensity: 0.9, transparent: true, opacity: 0.9 });
    bulb(g, 0.15, 0.20, 0.15, m, 0, 0, 0, 4, 2);
    sparkles.push([g, m]);
  }

  return finish(2.4, (t, u, playing) => {
    flags.forEach((f, i) => {
      const idleSwing = 0.09 * wave(t + i * 0.18, 0.65);
      const gagSwing = playing ? 0.58 * pulse(u, 0.08, 0.88) * wave(u - i * 0.06, 3.6) : 0;
      f.rotation.x = idleSwing + gagSwing;
    });

    if (!playing) {
      sparkles.forEach(([g]) => { g.visible = false; });
    } else {
      const pop = pulse(u, 0.06, 0.78);
      signMain.position.y = 3.92 + pop * 0.14;
      signMain.scale.set(1 + pop * 0.04, 1 - pop * 0.04, 1);

      lampMats.forEach((m, i) => {
        const blink = Math.max(0, wave(u + i * 0.25, 3.5)) * pulse(u, 0.06, 0.88);
        m.emissive.set('#ffd166');
        m.emissiveIntensity = Math.max(m.emissiveIntensity, blink * 1.9);
      });

      marqueeMats.forEach((m, i) => {
        const chase = Math.max(0, wave(u - i * 0.08, 4.0)) * pulse(u, 0.04, 0.90);
        m.emissive.set('#ffd260');
        m.emissiveIntensity = Math.max(m.emissiveIntensity, chase * 2.1);
      });

      sparkles.forEach(([g, m], i) => {
        const q = (u - 0.10 - i * 0.07) / 0.45;
        g.visible = q > 0 && q < 1;
        if (g.visible) {
          g.position.set(-1.5 + i * 0.6 + Math.sin(q * 6) * 0.12, 4.65 + q * 0.82, 0.30);
          g.rotation.y = q * 6;
          g.scale.setScalar(Math.sin(q * Math.PI) * 1.25);
          m.opacity = 1 - q;
        }
      });
    }
  });
}
