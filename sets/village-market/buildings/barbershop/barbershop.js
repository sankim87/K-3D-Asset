import * as THREE from 'three';
import {
  setup, group, paint, box, cyl, cone, bulb, rod, lathe,
  corrugatedRoof, signBoard, grassTuft, wear, contactShadow,
  tilePbr, plasterPbr, woodPbr, galvMetalPbr, barberTex,
  PALETTE, pulse, wave, TAU
} from '../workshop.js';

export function createBarbershop(options = {}) {
  const { stage, part, addLight, finish } = setup('barbershop', options);

  contactShadow(stage, 4.9, 4.3, 0, 0.1, 0.24);

  const tileMat = tilePbr('#DFD8C6', '#9A9180', 8, 5);
  const stucco = plasterPbr('#DCD2BC', '#B5A88C');
  const wood = woodPbr('#7C5234', '#543520', { planks: 5 });
  const darkWood = woodPbr('#4C3422', '#2E1E12', { planks: 4 });
  const galvMat = galvMetalPbr('#969C9E');
  const chromeMat = paint('#C8CFD2', { roughness: 0.22, metalness: 0.78 });

  // 1. Terrazzo step base + terracotta potted plant + A-frame sidewalk sign + grass tufts
  const base = part('base');
  wear(box(base, 4.10, 0.16, 3.45, '#A29A8B', 0, 0.08, 0), 0.12);
  box(base, 1.22, 0.09, 0.40, '#948B7B', 0.98, 0.045, 1.78);
  for (const [gx, gz] of [[-2.04, 1.70], [2.04, 1.70], [-2.02, -1.70], [2.02, -1.70]]) {
    grassTuft(base, gx, 0, gz, 0.9);
  }
  // Terracotta potted plant beside door step
  const pot = group(base, 'pottedPlant', 1.74, 0.16, 1.66);
  lathe(pot, [[0.01, 0], [0.11, 0], [0.15, 0.24], [0.16, 0.26], [0.13, 0.26]], '#B26444', 10);
  cyl(pot, 0.13, 0.13, 0.03, '#574231', 0, 0.22, 0, 8);
  for (const [dx, h, dz] of [[-0.04, 0.36, 0.02], [0.05, 0.38, -0.02], [0, 0.42, 0.04], [-0.02, 0.32, -0.04]]) {
    rod(pot, [0, 0.22, 0], [dx, 0.22 + h, dz], 0.018, '#5D8049', 5, 0.004);
  }
  // Wooden A-frame sidewalk sign ("이발·면도")
  const aFrame = group(base, 'sidewalkSign', -1.58, 0, 1.96);
  aFrame.rotation.y = 0.22;
  const fBoard = signBoard(aFrame, '이발·면도', 0.46, 0.64, 0.03, {
    bg: '#EFE7D2',
    fg: '#2E5E99',
    border: '#CC3333',
    frame: '#5A3E2A'
  }, 0, 0.36, 0.08);
  fBoard.rotation.x = -0.18;
  const bBoard = box(aFrame, 0.46, 0.64, 0.03, darkWood, 0, 0.36, -0.08);
  bBoard.rotation.x = 0.18;

  // 2. Storefront body + glossy tile wainscot + Art-Deco cornice trim + tin roof
  const body = part('body', stage, 0, 0.16, -0.08);
  wear(box(body, 3.80, 2.94, 3.08, stucco, 0, 1.47, 0), 0.06);
  wear(box(body, 3.84, 1.04, 3.12, tileMat, 0, 0.52, 0), 0.04);
  // Concrete cornice trim & retro parapet
  box(body, 3.92, 0.08, 3.16, '#8F8778', 0, 1.05, 0);
  wear(box(body, 3.88, 0.68, 0.24, '#D2C8B2', 0, 3.24, 1.44), 0.08);
  box(body, 2.38, 0.24, 0.24, '#C8BDA4', 0, 3.66, 1.44);
  box(body, 3.98, 0.09, 0.30, '#8C8373', 0, 3.58, 1.44);
  const roofPitch = group(body, 'tinRoof', 0, 2.98, -0.06);
  roofPitch.rotation.x = -0.15;
  wear(corrugatedRoof(roofPitch, 4.06, 3.26, 0.042, 12, galvMat, 0, 0, 0), 0.10);

  // 3. Horizontal & vertical signs ("이발관")
  const signMain = part('signMain', stage, 0, 3.40, 1.48);
  signBoard(signMain, '이발관', 2.34, 0.60, 0.075, {
    bg: '#EFE7D2',
    fg: '#2B241D',
    border: '#CC3333',
    sub: '삼거리 이용원'
  }, 0, 0, 0);

  const signVert = part('signVert', stage, 2.04, 2.26, 1.32);
  rod(signVert, [-0.14, 0.42, 0], [0.06, 0.42, 0], 0.018, '#54514C', 6);
  rod(signVert, [-0.14, -0.42, 0], [0.06, -0.42, 0], 0.018, '#54514C', 6);
  signBoard(signVert, '이발관', 0.34, 1.10, 0.07, {
    bg: '#EFE7D2',
    fg: '#CC3333',
    border: '#2E5E99',
    vertical: true
  }, 0.10, 0, 0);

  // 4. Spinning tricolor barber pole inside glossy glass cylinder + chrome caps
  const barberPole = part('barberPole', stage, -1.78, 1.88, 1.56);
  box(barberPole, 0.08, 0.64, 0.14, '#7E7970', 0, 0, -0.10);
  rod(barberPole, [0, 0.28, -0.06], [0, 0.32, 0.02], 0.016, chromeMat, 6);
  rod(barberPole, [0, -0.28, -0.06], [0, -0.32, 0.02], 0.016, chromeMat, 6);
  cyl(barberPole, 0.115, 0.125, 0.07, chromeMat, 0, 0.32, 0.02, 10);
  cyl(barberPole, 0.125, 0.115, 0.07, chromeMat, 0, -0.32, 0.02, 10);
  bulb(barberPole, 0.15, 0.12, 0.15, chromeMat, 0, 0.38, 0.02, 8, 4);

  const poleDrum = group(barberPole, 'poleDrum', 0, 0, 0.02);
  const poleMat = paint('#ffffff', { map: barberTex(), roughness: 0.35 });
  addLight(poleMat, '#ff9a76', 0.72, '#000000', 0);
  cyl(poleDrum, 0.078, 0.078, 0.58, poleMat, 0, 0, 0, 14);
  const glassSleeve = paint('#E8F1F4', { roughness: 0.14, metalness: 0.1, transparent: true, opacity: 0.36 });
  cyl(barberPole, 0.102, 0.102, 0.58, glassSleeve, 0, 0, 0.02, 12);

  // 5. Cozy barbershop interior + wide gridded window + pleated cream half-curtain
  const windowFront = part('windowFront', stage, -0.56, 1.72, 1.47);
  const shopInterior = paint('#54483c', { roughness: 0.9 });
  addLight(shopInterior, '#ffcb74', 0.98, '#383028', 0.06);
  box(windowFront, 1.74, 1.20, 0.16, shopInterior, 0, 0, -0.10);
  // Framed mirror + red leather barber chair silhouette inside
  box(windowFront, 0.62, 0.64, 0.02, '#B6C7CC', -0.38, 0.14, -0.16);
  box(windowFront, 0.34, 0.38, 0.20, '#9E382E', 0.35, -0.22, -0.11);
  // Glossy front glass + perimeter frame + muntins
  const frontGlass = paint('#7A9298', { roughness: 0.16, metalness: 0.14, transparent: true, opacity: 0.42 });
  box(windowFront, 1.72, 1.18, 0.014, frontGlass, 0, 0, -0.01);
  const ft = 0.055;
  box(windowFront, 1.80, ft, 0.08, darkWood, 0, 0.62 - ft / 2, 0.01);
  box(windowFront, 1.80, ft, 0.08, darkWood, 0, -0.62 + ft / 2, 0.01);
  box(windowFront, ft, 1.24, 0.08, darkWood, -0.90 + ft / 2, 0, 0.01);
  box(windowFront, ft, 1.24, 0.08, darkWood, 0.90 - ft / 2, 0, 0.01);
  for (const px of [-0.30, 0.30]) box(windowFront, 0.024, 1.18, 0.04, darkWood, px, 0, 0.008);
  box(windowFront, 1.72, 0.024, 0.04, darkWood, 0, 0.05, 0.008);
  box(windowFront, 1.90, 0.06, 0.14, darkWood, 0, -0.635, 0.04);

  const curtain = group(windowFront, 'curtain', 0, -0.32, 0.016);
  rod(curtain, [-0.84, 0.22, 0], [0.84, 0.22, 0], 0.009, '#C49A45', 6);
  for (let i = 0; i < 9; i++) {
    box(curtain, 0.17, 0.42, 0.016, i % 2 ? '#EFE7D2' : '#E5DCC3', -0.74 + i * 0.185, 0, (i % 2) * 0.006);
  }

  // 6. Hinged frosted-glass wooden door (open upper frame so frosted glass glows warmly)
  const roomGlow = paint('#473b2f', { roughness: 0.9 });
  addLight(roomGlow, '#ffca78', 1.15, '#2b241d', 0.04);
  box(body, 0.92, 1.92, 0.12, roomGlow, 1.08, 0.96, 1.52);

  const door = part('door', stage, 0.62, 0.16, 1.48);
  // Perimeter frame + middle rail + lower wood panel
  box(door, 0.92, 0.09, 0.055, darkWood, 0.46, 1.895, 0);
  box(door, 0.92, 0.16, 0.055, darkWood, 0.46, 0.84, 0);
  box(door, 0.11, 1.94, 0.055, darkWood, 0.055, 0.97, 0);
  box(door, 0.11, 1.94, 0.055, darkWood, 0.865, 0.97, 0);
  box(door, 0.72, 0.78, 0.048, wood, 0.46, 0.39, 0);
  box(door, 0.48, 0.48, 0.058, '#6A452A', 0.46, 0.40, 0);
  const frostGlass = paint('#d8e2e4', { roughness: 0.28, metalness: 0.08 });
  addLight(frostGlass, '#ffd480', 0.95, '#000000', 0);
  box(door, 0.70, 0.94, 0.022, frostGlass, 0.46, 1.38, 0);
  box(door, 0.04, 0.18, 0.04, chromeMat, 0.82, 0.94, 0.036);
  signBoard(door, '영업중', 0.34, 0.16, 0.02, {
    bg: '#EFE7D2',
    fg: '#2E5E99',
    border: '#5A3E2A'
  }, 0.46, 1.15, 0.024);

  // 7. Soap bubble pool
  const bubbles = [];
  for (let i = 0; i < 6; i++) {
    const g = group(stage, 'bubble' + i, 1.08, 1.10, 1.72);
    const m = paint('#F4F8FA', { roughness: 0.18, transparent: true, opacity: 0.78 });
    bulb(g, 0.18, 0.18, 0.18, m, 0, 0, 0, 8, 5);
    bubbles.push([g, m]);
  }

  return finish(2.2, (t, u, playing) => {
    curtain.rotation.x = 0.03 * wave(t, 0.5);
    if (!playing) {
      poleDrum.rotation.y = t * 2.4;
      bubbles.forEach(([g]) => { g.visible = false; });
    } else {
      poleDrum.rotation.y = t * 2.4 + TAU * 6 * u;
      const stretch = pulse(u, 0.08, 0.85);
      poleDrum.scale.set(1 - stretch * 0.08, 1 + stretch * 0.16, 1 - stretch * 0.08);
      door.rotation.y = -0.95 * pulse(u, 0.08, 0.78);

      bubbles.forEach(([g, m], i) => {
        const q = (u - 0.12 - i * 0.08) / 0.52;
        g.visible = q > 0 && q < 1;
        if (g.visible) {
          g.position.set(1.08 + Math.sin(q * 6 + i) * 0.22, 1.05 + q * 1.55, 1.70 + q * 0.42);
          g.scale.setScalar(0.5 + q * 1.25);
          m.opacity = 0.78 * (1 - q);
        }
      });
    }
  });
}
