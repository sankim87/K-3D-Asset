import * as THREE from 'three';
import { finishMaterial } from '../surfaces.js';
import {
  setup, group, paint, texture, box, bevelBox, cyl, rod, ring, wear,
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

export function createPhoneBooth(options = {}) {
  const rand = mulberry32(options.seed ?? 87);
  const { root, stage, part, finish } = setup('phone-booth', options);

  // Materials: muted silver aluminum frame with lower 15 cm rust/grime, dark navy enamel roof,
  // concrete base, ivory rotary bakelite phone, translucent glass with torn flyer marks.
  const concreteMat = finishMaterial('#a49d8d', 'concrete', {
    age: 0.50, fade: 0.14, flatShading: true, normalScale: 0.45
  });

  const postTex = texture((c, s) => {
    c.fillStyle = '#a7a49b';
    c.fillRect(0, 0, s, s);
    // Bottom ~15 cm grime & rust streaks (bottom of box UV is y near s)
    const g = c.createLinearGradient(0, s * 0.80, 0, s);
    g.addColorStop(0, 'rgba(116,74,46,0)');
    g.addColorStop(0.45, 'rgba(118,78,48,0.42)');
    g.addColorStop(1, 'rgba(96,66,44,0.72)');
    c.fillStyle = g;
    c.fillRect(0, s * 0.80, s, s * 0.20);
    for (let i = 0; i < 36; i++) {
      const x = ((i * 89) % 499) / 499 * s;
      const y = s * (0.76 + ((i * 37) % 100) / 420);
      c.fillStyle = i % 2 ? 'rgba(132,74,40,0.48)' : 'rgba(92,82,66,0.36)';
      c.fillRect(x, y, 4 + (i % 5) * 3, 10 + (i % 6) * 6);
    }
    // Subtle vertical aluminum brush scuffs
    for (let i = 0; i < 28; i++) {
      const x = ((i * 151) % 503) / 503 * s;
      c.fillStyle = 'rgba(210,208,200,0.16)';
      c.fillRect(x, 0, 2, s);
    }
  }, 512);
  const frameMat = finishMaterial(paint('#ffffff', { map: postTex, flatShading: true }), 'zinc', {
    age: 0.55, fade: 0.14, flatShading: true, metalness: 0.50, normalScale: 0.30
  });
  const panelMat = finishMaterial('#9b988f', 'zinc', {
    age: 0.56, fade: 0.15, flatShading: true, metalness: 0.48, normalScale: 0.32
  });
  const chromeMat = finishMaterial('#b8b4aa', 'zinc', {
    age: 0.32, fade: 0.10, flatShading: true, metalness: 0.62, normalScale: 0.22
  });

  // Dark navy roof panel (#34578a) with chipped silver edge wear
  const roofTex = texture((c, s) => {
    c.fillStyle = '#34578a';
    c.fillRect(0, 0, s, s);
    // Worn silver bare-metal chips along edges & corners
    c.strokeStyle = 'rgba(182,182,176,0.65)';
    c.lineWidth = 10;
    c.strokeRect(5, 5, s - 10, s - 10);
    for (let i = 0; i < 40; i++) {
      const edge = i % 4;
      const t = ((i * 113) % 487) / 487 * s;
      const x = edge === 0 ? 4 : edge === 1 ? s - 18 : t;
      const y = edge === 2 ? 4 : edge === 3 ? s - 18 : t;
      c.fillStyle = i % 3 === 0 ? 'rgba(138,80,46,0.55)' : 'rgba(188,188,182,0.62)';
      c.fillRect(x, y, 8 + (i % 4) * 5, 6 + (i % 3) * 4);
    }
  }, 512);
  const roofMat = finishMaterial(paint('#ffffff', { map: roofTex, flatShading: true }), 'enamel', {
    age: 0.45, fade: 0.16, flatShading: true, metalness: 0.30, normalScale: 0.28
  });

  // Front signboard texture: white handset pictogram + "공중전화" (no real carrier logo)
  const signTex = texture((c, s) => {
    c.fillStyle = '#34578a';
    c.fillRect(0, 0, s, s);
    // Silver edge chips along fascia perimeter
    c.strokeStyle = 'rgba(190,188,180,0.58)';
    c.lineWidth = 12;
    c.strokeRect(6, 6, s - 12, s - 12);
    // Inner muted border line
    c.strokeStyle = 'rgba(235,232,222,0.48)';
    c.lineWidth = 5;
    c.strokeRect(24, 34, s - 48, s - 68);

    // Simple white handset pictogram on the left (aspect-compensated for 0.84 x 0.155 panel ~ 5.4:1)
    c.save();
    c.translate(s * 0.19, s * 0.50);
    c.scale(0.32, 1.75);
    c.rotate(-0.55);
    c.fillStyle = '#f0ede3';
    c.beginPath();
    c.roundRect(-52, -16, 104, 24, 10);
    c.fill();
    c.beginPath();
    c.roundRect(-56, -4, 30, 34, 8);
    c.roundRect(26, -4, 30, 34, 8);
    c.fill();
    c.restore();

    // Clean "공중전화" lettering (aspect-compensated so letters look natural on 5.4:1 signboard)
    c.save();
    c.fillStyle = '#f2efe5';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.translate(s * 0.58, s * 0.51);
    c.scale(0.40, 2.05);
    c.font = 'bold 126px "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif';
    c.fillText('공중전화', 0, 0);
    c.restore();

    // Subtle rain grime & corner paint chips
    for (let i = 0; i < 24; i++) {
      const x = ((i * 127) % 491) / 491 * s;
      const y = i % 2 ? 6 : s - 16;
      c.fillStyle = i % 3 ? 'rgba(182,180,174,0.55)' : 'rgba(136,78,44,0.48)';
      c.fillRect(x, y, 10 + (i % 4) * 5, 7);
    }
  }, 512);
  const signMat = finishMaterial(paint('#ffffff', { map: signTex, flatShading: true }), 'enamel', {
    age: 0.42, fade: 0.14, flatShading: true, metalness: 0.28, normalScale: 0.24
  });

  // Translucent glass with 2-3 torn white flyer adhesive patches (depthWrite: false)
  const glassTex = texture((c, s) => {
    c.fillStyle = '#cfe0dc';
    c.fillRect(0, 0, s, s);
    // Subtle dust haze near lower glass edge
    const haze = c.createLinearGradient(0, s * 0.78, 0, s);
    haze.addColorStop(0, 'rgba(165,160,145,0)');
    haze.addColorStop(1, 'rgba(165,160,145,0.42)');
    c.fillStyle = haze;
    c.fillRect(0, s * 0.78, s, s * 0.22);
    // 3 torn white flyer remnants
    for (const [fx, fy, fw, fh, rot] of [
      [0.24, 0.56, 0.17, 0.21, -0.05],
      [0.72, 0.36, 0.14, 0.16, 0.08],
      [0.64, 0.72, 0.12, 0.10, -0.04]
    ]) {
      c.save();
      c.translate(fx * s, fy * s);
      c.rotate(rot);
      c.fillStyle = 'rgba(246,243,235,0.88)';
      c.beginPath();
      c.moveTo(-fw * s / 2, -fh * s / 2);
      c.lineTo(fw * s * 0.46, -fh * s * 0.48);
      c.lineTo(fw * s * 0.50, fh * s * 0.25);
      c.lineTo(fw * s * 0.12, fh * s * 0.46);
      c.lineTo(-fw * s * 0.38, fh * s * 0.38);
      c.closePath();
      c.fill();
      c.fillStyle = 'rgba(182,175,160,0.45)';
      c.fillRect(-fw * s * 0.34, -fh * s * 0.22, fw * s * 0.55, 6);
      c.fillRect(-fw * s * 0.34, -fh * s * 0.04, fw * s * 0.42, 5);
      c.restore();
    }
  }, 512);
  const glassMat = paint('#ffffff', {
    map: glassTex,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    roughness: 0.15,
    metalness: 0.06,
    side: THREE.DoubleSide
  });
  const flyerMat = paint('#ece7d8', {
    transparent: true, opacity: 0.72, depthWrite: false, roughness: 0.85, side: THREE.DoubleSide
  });

  // Ivory bakelite coin telephone with hand-grime darkening around dial & return slot
  const phoneTex = texture((c, s) => {
    c.fillStyle = '#e3d8bd';
    c.fillRect(0, 0, s, s);
    // Darkened finger-grime aura around dial center & lower coin pocket
    const dialGrime = c.createRadialGradient(s * 0.50, s * 0.48, s * 0.08, s * 0.50, s * 0.48, s * 0.30);
    dialGrime.addColorStop(0, 'rgba(72,62,48,0.42)');
    dialGrime.addColorStop(1, 'rgba(72,62,48,0)');
    c.fillStyle = dialGrime;
    c.fillRect(0, 0, s, s);
    // Small coin instruction strip at upper front
    c.fillStyle = '#3c4c63';
    c.fillRect(s * 0.18, s * 0.10, s * 0.64, s * 0.10);
    c.fillStyle = '#eae4d4';
    c.fillRect(s * 0.24, s * 0.135, s * 0.52, s * 0.03);
  }, 512);
  const phoneMat = finishMaterial(paint('#ffffff', { map: phoneTex, flatShading: true }), 'bakelite', {
    age: 0.40, fade: 0.14, flatShading: true, normalScale: 0.24
  });
  const blackBakeMat = finishMaterial('#2e2b28', 'bakelite', {
    age: 0.35, fade: 0.12, flatShading: true, normalScale: 0.22
  });
  const cordMat = finishMaterial('#282624', 'rubber', {
    age: 0.30, fade: 0.10, flatShading: false, normalScale: 0.25
  });
  const bookTex = texture((c, s) => {
    c.fillStyle = '#cdb66a';
    c.fillRect(0, 0, s, s);
    c.fillStyle = '#484336';
    c.fillRect(0, 0, s * 0.14, s);
    c.strokeStyle = 'rgba(74,64,46,0.65)';
    c.lineWidth = 6;
    c.strokeRect(s * 0.22, s * 0.14, s * 0.66, s * 0.72);
    c.fillStyle = '#433a2c';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'bold 46px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    c.fillText('전화번호부', s * 0.55, s * 0.42);
  }, 256);
  const bookMat = finishMaterial(paint('#ffffff', { map: bookTex, flatShading: true }), 'textile', {
    age: 0.45, fade: 0.16, flatShading: true, normalScale: 0.25
  });
  const coinMat = finishMaterial('#b49a5a', 'zinc', {
    age: 0.25, fade: 0.08, flatShading: true, metalness: 0.68, normalScale: 0.18
  });

  // Rotary dial face texture
  const dialTex = texture((c, s) => {
    c.fillStyle = '#2c2926';
    c.fillRect(0, 0, s, s);
    c.fillStyle = '#d9d0b8';
    c.beginPath();
    c.arc(s / 2, s / 2, s * 0.42, 0, TAU);
    c.fill();
    c.fillStyle = '#2e2b28';
    c.beginPath();
    c.arc(s / 2, s / 2, s * 0.19, 0, TAU);
    c.fill();
    for (let i = 0; i < 10; i++) {
      const a = -0.35 + i * 0.44;
      c.fillStyle = '#25221f';
      c.beginPath();
      c.arc(s / 2 + Math.cos(a) * s * 0.31, s / 2 + Math.sin(a) * s * 0.31, s * 0.052, 0, TAU);
      c.fill();
    }
  }, 256);
  const dialMat = paint('#ffffff', { map: dialTex, roughness: 0.42, flatShading: true });

  // 1) Concrete floor slab base (0.98 x 0.06 x 0.98 m)
  const base = part('base', stage);
  const slab = bevelBox(base, 0.98, 0.06, 0.98, 0.012, concreteMat, 0, 0.03, 0, 1);
  wear(slab, 0.07);

  // 2) Aluminum frame (0.95 x 1.96 x 0.95 m above base y=0.06 -> top y=2.02)
  const frame = part('frame', stage);
  const BASE_TOP = 0.06;
  const FRAME_H = 1.96;
  const FRAME_MID_Y = BASE_TOP + FRAME_H / 2;
  const HALF = 0.445;

  // 4 corner posts
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const p = bevelBox(frame, 0.056, FRAME_H, 0.056, 0.005, frameMat, sx * HALF, FRAME_MID_Y, sz * HALF, 1);
      wear(p, 0.06);
    }
  }
  // Top, waist (y=0.88), and bottom horizontal rails on L, R, Back
  const WAIST_Y = 0.88;
  for (const ry of [BASE_TOP + 0.024, WAIST_Y, BASE_TOP + FRAME_H - 0.022]) {
    bevelBox(frame, 0.84, 0.044, 0.044, 0.004, frameMat, 0, ry, -HALF, 1);
    for (const sx of [-1, 1]) {
      bevelBox(frame, 0.044, 0.044, 0.84, 0.004, frameMat, sx * HALF, ry, 0, 1);
    }
  }
  // Front top header, low threshold sill, and narrow side jambs framing the 0.70 m door
  bevelBox(frame, 0.84, 0.044, 0.044, 0.004, frameMat, 0, BASE_TOP + FRAME_H - 0.022, HALF, 1);
  bevelBox(frame, 0.84, 0.020, 0.048, 0.003, panelMat, 0, BASE_TOP + 0.010, HALF, 1);
  for (const sx of [-1, 1]) {
    bevelBox(frame, 0.036, FRAME_H - 0.04, 0.044, 0.004, frameMat, sx * 0.368, FRAME_MID_Y, HALF, 1);
    box(frame, 0.054, FRAME_H - 0.06, 0.018, panelMat, sx * 0.405, FRAME_MID_Y, HALF);
  }

  // 3) Dark navy roof panel + front signboard (y = 2.02 .. 2.25)
  const roof = part('roof', frame, 0, BASE_TOP + FRAME_H, 0);
  const roofBox = bevelBox(roof, 0.96, 0.20, 0.96, 0.010, roofMat, 0, 0.10, 0, 1);
  wear(roofBox, 0.06);
  // Slight raised rain cap on top -> reaches 2.25 m
  bevelBox(roof, 0.90, 0.034, 0.90, 0.008, roofMat, 0, 0.213, 0, 1);
  // Front & side illuminated-style signboards (front with pictogram + "공중전화")
  box(roof, 0.84, 0.155, 0.010, signMat, 0, 0.10, 0.483);
  box(roof, 0.010, 0.155, 0.84, signMat, 0.483, 0.10, 0);
  box(roof, 0.010, 0.155, 0.84, signMat, -0.483, 0.10, 0);

  // 4) Ceiling fluorescent lamp & shade (registered in root.userData.nightLights)
  const lamp = part('lamp', roof, 0, -0.018, 0);
  bevelBox(lamp, 0.56, 0.024, 0.14, 0.004, chromeMat, 0, 0.012, 0, 1);
  const lampMat = paint('#f3f0e0', { emissive: '#000000', emissiveIntensity: 0, roughness: 0.35, flatShading: true });
  const tube = cyl(lamp, 0.018, 0.018, 0.48, lampMat, 0, -0.008, 0, 10);
  tube.rotation.z = Math.PI / 2;
  // Separate overlapping translucent flicker cover mesh toggled only during gag (never mutates lampMat)
  const flickerMat = paint('#fff8d6', {
    transparent: true, opacity: 0.72, emissive: '#f6efc8', emissiveIntensity: 0.9, depthWrite: false
  });
  const flickerCover = box(lamp, 0.50, 0.044, 0.056, flickerMat, 0, -0.008, 0);
  flickerCover.castShadow = false;
  flickerCover.visible = false;

  root.userData.nightLights = [{
    material: lampMat,
    dayColor: new THREE.Color('#000000'),
    dayIntensity: 0,
    duskColor: new THREE.Color('#f6f1d8'),
    duskIntensity: 1.1
  }];

  // 5) Three walls: upper glass + lower opaque zinc kick-panel (glassL, glassR, glassBack)
  const GLASS_H = 1.07;
  const GLASS_Y = WAIST_Y + 0.02 + GLASS_H / 2;
  const KICK_H = 0.77;
  const KICK_Y = BASE_TOP + 0.044 + KICK_H / 2;

  const glassL = part('glassL', frame, -HALF, 0, 0);
  box(glassL, 0.008, GLASS_H, 0.83, glassMat, 0, GLASS_Y, 0).castShadow = false;
  wear(box(glassL, 0.018, KICK_H, 0.83, panelMat, 0, KICK_Y, 0), 0.06);
  const f1 = box(glassL, 0.002, 0.17, 0.13, flyerMat, -0.006, 1.36, 0.14); f1.rotation.x = 0.06; f1.castShadow = false;
  const f2 = box(glassL, 0.002, 0.11, 0.09, flyerMat, -0.006, 1.12, -0.18); f2.rotation.x = -0.08; f2.castShadow = false;

  const glassR = part('glassR', frame, HALF, 0, 0);
  box(glassR, 0.008, GLASS_H, 0.83, glassMat, 0, GLASS_Y, 0).castShadow = false;
  wear(box(glassR, 0.018, KICK_H, 0.83, panelMat, 0, KICK_Y, 0), 0.06);
  const f3 = box(glassR, 0.002, 0.15, 0.11, flyerMat, 0.006, 1.48, 0.10); f3.rotation.x = -0.05; f3.castShadow = false;

  const glassBack = part('glassBack', frame, 0, 0, -HALF);
  box(glassBack, 0.83, GLASS_H, 0.008, glassMat, 0, GLASS_Y, 0).castShadow = false;
  wear(box(glassBack, 0.83, KICK_H, 0.018, panelMat, 0, KICK_Y, 0), 0.06);

  // 6) Hinged front glass door (width 0.70 m, origin at left hinge axis)
  const DOOR_W = 0.70;
  const DOOR_H = 1.90;
  const door = part('door', frame, -0.35, BASE_TOP + 0.02, HALF);
  // Door stiles & rails in local x: [0 .. 0.70], y: [0 .. 1.90]
  bevelBox(door, 0.036, DOOR_H, 0.036, 0.004, frameMat, 0.018, DOOR_H / 2, 0, 1);
  bevelBox(door, 0.036, DOOR_H, 0.036, 0.004, frameMat, DOOR_W - 0.018, DOOR_H / 2, 0, 1);
  bevelBox(door, DOOR_W - 0.04, 0.036, 0.036, 0.004, frameMat, DOOR_W / 2, DOOR_H - 0.018, 0, 1);
  bevelBox(door, DOOR_W - 0.04, 0.040, 0.036, 0.004, frameMat, DOOR_W / 2, 0.020, 0, 1);
  bevelBox(door, DOOR_W - 0.04, 0.036, 0.036, 0.004, frameMat, DOOR_W / 2, 0.80, 0, 1);
  // Door upper glass & lower zinc panel
  box(door, DOOR_W - 0.072, 1.04, 0.008, glassMat, DOOR_W / 2, 1.34, 0).castShadow = false;
  wear(box(door, DOOR_W - 0.072, 0.74, 0.016, panelMat, DOOR_W / 2, 0.41, 0), 0.06);
  // Vertical exterior/interior door pull handles + hinge barrels
  for (const sz of [-1, 1]) {
    rod(door, [DOOR_W - 0.065, 0.90, sz * 0.036], [DOOR_W - 0.065, 1.18, sz * 0.036], 0.009, chromeMat, 8);
    rod(door, [DOOR_W - 0.065, 0.92, 0], [DOOR_W - 0.065, 0.92, sz * 0.036], 0.007, chromeMat, 6);
    rod(door, [DOOR_W - 0.065, 1.16, 0], [DOOR_W - 0.065, 1.16, sz * 0.036], 0.007, chromeMat, 6);
  }
  for (const hy of [0.28, 0.96, 1.64]) {
    cyl(door, 0.010, 0.010, 0.048, chromeMat, 0, hy, 0.018, 8);
  }

  // 7) Back-wall ivory rotary coin telephone
  const PHONE_Y = 1.38;
  const PHONE_Z = -0.352;
  const phone = part('phone', frame, 0, PHONE_Y, PHONE_Z);
  // Mounting backplate anchored to rear wall
  bevelBox(phone, 0.28, 0.42, 0.020, 0.004, panelMat, 0, 0, -0.082, 1);
  // Main ivory bakelite body
  const phoneBody = bevelBox(phone, 0.235, 0.355, 0.148, 0.014, phoneMat, 0, 0, 0, 1);
  wear(phoneBody, 0.05);
  // Upper coin slot metal bezel & top slot
  bevelBox(phone, 0.072, 0.036, 0.022, 0.004, chromeMat, 0.052, 0.145, 0.070, 1);
  box(phone, 0.006, 0.022, 0.008, '#1f1d1b', 0.052, 0.145, 0.080);
  // Rotary dial disc + center finger stop
  const dial = cyl(phone, 0.058, 0.062, 0.018, dialMat, 0, -0.005, 0.078, 16);
  dial.rotation.x = Math.PI / 2;
  rod(phone, [0.036, -0.042, 0.088], [0.056, -0.028, 0.092], 0.004, chromeMat, 6);
  // Lower recessed coin return chute & flap
  bevelBox(phone, 0.082, 0.064, 0.020, 0.004, chromeMat, 0.036, -0.118, 0.072, 1);
  box(phone, 0.062, 0.046, 0.010, '#221f1c', 0.036, -0.118, 0.080);
  // Left-side metal cradle hook
  bevelBox(phone, 0.026, 0.044, 0.026, 0.003, chromeMat, -0.125, 0.055, 0.010, 1);
  rod(phone, [-0.132, 0.055, 0.010], [-0.155, 0.075, 0.025], 0.006, chromeMat, 6);
  rod(phone, [-0.132, 0.055, 0.010], [-0.155, 0.075, -0.005], 0.006, chromeMat, 6);

  // 8) Black bakelite handset (origin at cradle hook position)
  const HANDSET_BASE = [-0.148, 0.065, 0.010];
  const handset = part('handset', phone, HANDSET_BASE[0], HANDSET_BASE[1], HANDSET_BASE[2]);
  bevelBox(handset, 0.028, 0.175, 0.028, 0.006, blackBakeMat, -0.004, -0.055, 0.002, 1);
  // Upper earpiece cup
  const ear = cyl(handset, 0.026, 0.030, 0.034, blackBakeMat, 0.012, 0.032, 0.002, 12);
  ear.rotation.z = -Math.PI / 2 - 0.18;
  // Lower mouthpiece cup
  const mouth = cyl(handset, 0.026, 0.029, 0.034, blackBakeMat, 0.012, -0.145, 0.002, 12);
  mouth.rotation.z = -Math.PI / 2 + 0.18;

  // 9) Coiled black rubber cord (11 stacked rings anchored near phone bottom)
  const CORD_BASE = [-0.105, -0.165, 0.012];
  const cord = part('cord', phone, CORD_BASE[0], CORD_BASE[1], CORD_BASE[2]);
  for (let i = 0; i < 11; i++) {
    const r = ring(cord, 0.011, 0.0038, cordMat, -0.022 * Math.sin((i / 10) * Math.PI), -i * 0.013, 0.004 * Math.cos(i), 8, 4);
    r.rotation.x = Math.PI / 2 + 0.16;
  }

  // 10) Small metal shelf + worn yellow phone book
  const shelf = part('shelf', frame, 0, 0.96, -0.325);
  wear(bevelBox(shelf, 0.46, 0.022, 0.22, 0.004, panelMat, 0, 0, 0, 1), 0.06);
  for (const sx of [-0.18, 0.18]) {
    rod(shelf, [sx, -0.008, 0.07], [sx, -0.085, -0.10], 0.008, frameMat, 6);
  }
  const book = bevelBox(shelf, 0.20, 0.042, 0.26, 0.004, bookMat, -0.08, 0.032, 0.015, 1);
  book.rotation.y = 0.14;
  wear(book, 0.05);
  // Off-white page block edge hint
  const pages = box(shelf, 0.188, 0.032, 0.248, '#e3dac2', -0.078, 0.032, 0.016);
  pages.rotation.y = 0.14;

  // 11) 8 gag coins with deterministic pre-simulated ballistic bounces (2 roll out through open door)
  const coins = part('coins', stage);
  const COIN_R = 0.014;
  const COIN_H = 0.0035;
  const COIN_SPAWN = [0.036, PHONE_Y - 0.118, PHONE_Z + 0.088];
  const COIN_DT = 1 / 60;
  const COIN_STEPS = 140;
  const coinList = [];

  for (let i = 0; i < 8; i++) {
    const m = cyl(coins, COIN_R, COIN_R, COIN_H, coinMat, COIN_SPAWN[0], COIN_SPAWN[1], COIN_SPAWN[2], 12);
    m.visible = false;
    const isEscaper = i === 2 || i === 5;
    const spawnT = 0.50 + i * 0.04;
    const dieT = 1.65 + (i % 4) * 0.16 + Math.floor(i / 4) * 0.22; // staggered 1.65..2.35s
    let px = COIN_SPAWN[0], py = COIN_SPAWN[1], pz = COIN_SPAWN[2];
    let vx = isEscaper ? (i === 2 ? -0.06 : 0.14) : (rand() - 0.5) * 0.55;
    let vy = 0.35 + rand() * 0.45;
    let vz = isEscaper ? (1.18 + (i === 5 ? 0.22 : 0)) : (0.38 + rand() * 0.52);
    const spinRx = 4 + rand() * 8;
    const spinRz = (rand() - 0.5) * 10;
    const frames = [[px, py, pz, 0, 0]];
    let rx = 0, rz = 0;
    for (let st = 1; st <= COIN_STEPS; st++) {
      vy -= 9.8 * COIN_DT;
      px += vx * COIN_DT;
      py += vy * COIN_DT;
      pz += vz * COIN_DT;
      // Keep non-escapers inside booth glass walls
      if (!isEscaper) {
        if (px < -0.40) { px = -0.40; vx = Math.abs(vx) * 0.45; }
        if (px > 0.40) { px = 0.40; vx = -Math.abs(vx) * 0.45; }
        if (pz > 0.40) { pz = 0.40; vz = -Math.abs(vz) * 0.45; }
      } else {
        if (px < -0.28) { px = -0.28; vx = Math.abs(vx) * 0.4; }
        if (px > 0.30) { px = 0.30; vx = -Math.abs(vx) * 0.4; }
      }
      const onSlab = Math.abs(px) < 0.49 && Math.abs(pz) < 0.49;
      const moving = Math.hypot(vx, vy, vz) > 0.05;
      if (moving) {
        rx += spinRx * COIN_DT;
        rz += spinRz * COIN_DT;
      } else {
        rx *= 0.55;
        rz *= 0.55;
      }
      // Account for tilted coin rim radius so a tumbling coin never dips below floorY
      const tiltExtent = (Math.abs(Math.sin(rx)) + Math.abs(Math.sin(rz))) * COIN_R;
      const floorY = (onSlab ? BASE_TOP : 0) + Math.max(COIN_H * 0.5, Math.min(COIN_R, tiltExtent)) + 0.0015;
      if (py <= floorY) {
        py = floorY;
        if (Math.abs(vy) > 0.14) {
          vy = -vy * 0.30;
          vx *= 0.78;
          vz *= 0.80;
        } else {
          vy = 0;
          vx *= 0.90;
          vz *= 0.90;
          if (Math.hypot(vx, vz) < 0.04) { vx = 0; vz = 0; }
        }
      }
      frames.push([px, py, pz, rx, rz]);
    }
    coinList.push({ mesh: m, spawnT, dieT, frames });
  }

  const GAG_SEC = 2.6;

  return finish(GAG_SEC, (t, u, active, idleWeight = 1) => {
    const idleW = active ? idleWeight : 1;
    const ts = u * GAG_SEC;

    // Idle: subtle handset clack (0.02 rad) every 4.6s, weighted by idleWeight
    const idleCycle = t > 0 ? t % 4.6 : 0;
    const idleClack = idleW > 0 && idleCycle > 4.32 && idleCycle < 4.52
      ? 0.02 * idleW * hop(seg(idleCycle, 4.32, 4.52))
      : 0;

    if (!active) {
      handset.rotation.z = idleClack;
      flickerCover.visible = false;
      coinList.forEach(c => {
        c.mesh.visible = false;
        c.mesh.position.set(COIN_SPAWN[0], COIN_SPAWN[1], COIN_SPAWN[2]);
        c.mesh.scale.setScalar(0.0001);
      });
      return;
    }

    // 1) Anticipation (0.00-0.40s): two handset clacks (second larger) + 0.004 m phone ring vibration
    const clack1 = 0.032 * hop(seg(ts, 0.03, 0.16));
    const clack2 = 0.048 * hop(seg(ts, 0.20, 0.37));
    const ringEnv = ease(seg(ts, 0.0, 0.08)) * (1 - ease(seg(ts, 0.36, 0.55)));
    const vibX = 0.004 * ringEnv * Math.sin(ts * 96);
    const vibZ = 0.003 * ringEnv * Math.cos(ts * 112);
    phone.position.set(vibX, PHONE_Y + Math.abs(vibX) * 0.4, PHONE_Z + vibZ);
    frame.position.set(vibX * 0.5, 0, vibZ * 0.5);

    // 2) Handset jump & forward surge (0.40-0.85s easeOutBack) -> spring settle (0.85-1.90s) -> rest (2.45-2.60s)
    const launch = easeOutBack(seg(ts, 0.40, 0.85), 1.5);
    const retH = ease(seg(ts, 0.85, 1.90));
    const hsSpring = ts > 0.85 && ts < 2.25
      ? spring(seg(ts, 0.85, 2.25), 2.8, 4.8) * (1 - ease(seg(ts, 1.90, 2.25))) * 0.16
      : 0;
    const hOut = Math.max(0, launch * (1 - retH) + hsSpring);
    handset.position.set(
      HANDSET_BASE[0] + 0.05 * hOut,
      HANDSET_BASE[1] + 0.12 * hOut,
      HANDSET_BASE[2] + 0.35 * hOut
    );
    handset.rotation.set(-0.32 * hOut, 0.28 * hOut, idleClack + clack1 + clack2 - 0.42 * hOut);

    // Coiled cord stretches up to 2.5x in Y following handset surge
    const cordStretch = 1 + 1.5 * Math.min(1, hOut);
    cord.scale.set(1 / Math.sqrt(cordStretch), cordStretch, 1 / Math.sqrt(cordStretch));
    cord.rotation.x = -0.58 * hOut;
    cord.rotation.z = 0.15 * hOut;

    // 3) Door swings outward (+Z => negative rotation.y around left hinge) at 0.45s -> spring settle
    const doorOpen = easeOutBack(seg(ts, 0.45, 0.85), 1.45);
    const doorClose = ease(seg(ts, 0.90, 1.95));
    const doorOsc = ts > 0.90 && ts < 2.30
      ? spring(seg(ts, 0.90, 2.30), 2.5, 4.4) * (1 - ease(seg(ts, 1.95, 2.30))) * 0.18
      : 0;
    const doorAng = Math.max(0, 0.60 * doorOpen * (1 - doorClose) + doorOsc);
    door.rotation.y = -doorAng;

    // 4) Lamp flicker overlay: 3 flashes in 0.50-1.00s (without touching lampMat emissive)
    const flashOn =
      (ts >= 0.52 && ts < 0.60) ||
      (ts >= 0.68 && ts < 0.76) ||
      (ts >= 0.86 && ts < 0.96);
    flickerCover.visible = flashOn;

    // 5) 8 coins ejected from 0.50s every 0.04s, staggered vanish 1.65-2.45s
    coinList.forEach(c => {
      if (ts < c.spawnT || ts >= c.dieT || u >= 0.95) {
        c.mesh.visible = false;
        c.mesh.position.set(COIN_SPAWN[0], COIN_SPAWN[1], COIN_SPAWN[2]);
        c.mesh.scale.setScalar(0.0001);
        return;
      }
      const el = ts - c.spawnT;
      const idx = Math.min(COIN_STEPS, Math.max(0, Math.floor(el / COIN_DT)));
      const [fx, fy, fz, frx, frz] = c.frames[idx];
      const vanish = ease(seg(ts, c.dieT - 0.18, c.dieT));
      const sc = Math.max(0.001, 1 - vanish);
      c.mesh.visible = true;
      c.mesh.position.set(fx, fy, fz);
      c.mesh.rotation.set(frx, 0, frz);
      c.mesh.scale.setScalar(sc);
    });
  });
}
