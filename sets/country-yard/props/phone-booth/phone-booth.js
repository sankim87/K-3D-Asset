import * as THREE from 'three';
import { finishMaterial } from '../surfaces.js';
import {
  setup, paint, texture, box, bevelBox, cyl, rod, ring, wear,
  seg, ease, easeOutBack, spring, hop, TAU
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

  // PB1: Cool silver-grey aluminum posts (#9aa3a6, zinc metalness 0.60) with lower 15 cm rust/grime.
  const concreteMat = finishMaterial('#a49d8d', 'concrete', {
    age: 0.50, fade: 0.14, flatShading: true, normalScale: 0.45
  });

  const postTex = texture((c, s) => {
    c.fillStyle = '#9aa3a6';
    c.fillRect(0, 0, s, s);
    // Lower ~15 cm grime & rust streaks
    const g = c.createLinearGradient(0, s * 0.80, 0, s);
    g.addColorStop(0, 'rgba(116,74,46,0)');
    g.addColorStop(0.45, 'rgba(118,78,48,0.44)');
    g.addColorStop(1, 'rgba(92,62,42,0.74)');
    c.fillStyle = g;
    c.fillRect(0, s * 0.80, s, s * 0.20);
    for (let i = 0; i < 36; i++) {
      const x = ((i * 89) % 499) / 499 * s;
      const y = s * (0.76 + ((i * 37) % 100) / 420);
      c.fillStyle = i % 2 ? 'rgba(132,74,40,0.48)' : 'rgba(92,82,66,0.36)';
      c.fillRect(x, y, 4 + (i % 5) * 3, 10 + (i % 6) * 6);
    }
    // Brushed metallic vertical streaks
    for (let i = 0; i < 32; i++) {
      const x = ((i * 151) % 503) / 503 * s;
      c.fillStyle = i % 2 ? 'rgba(218,224,228,0.20)' : 'rgba(110,118,122,0.16)';
      c.fillRect(x, 0, 2, s);
    }
  }, 512);
  const frameMat = finishMaterial(paint('#ffffff', { map: postTex, flatShading: true }), 'zinc', {
    age: 0.52, fade: 0.12, flatShading: true, metalness: 0.60, normalScale: 0.30
  });
  const panelMat = finishMaterial('#929a9e', 'zinc', {
    age: 0.48, fade: 0.12, flatShading: true, metalness: 0.58, normalScale: 0.28
  });
  const chromeMat = finishMaterial('#b6bcc0', 'zinc', {
    age: 0.28, fade: 0.08, flatShading: true, metalness: 0.66, normalScale: 0.22
  });

  // PB5: Dark navy roof (#2b3f66, fade 0.15) with no white border stripes; weathered silver corner wear
  const roofTex = texture((c, s) => {
    c.fillStyle = '#2b3f66';
    c.fillRect(0, 0, s, s);
    for (let i = 0; i < 30; i++) {
      const edge = i % 4;
      const t = ((i * 113) % 487) / 487 * s;
      const x = edge === 0 ? 3 : edge === 1 ? s - 16 : t;
      const y = edge === 2 ? 3 : edge === 3 ? s - 16 : t;
      c.fillStyle = i % 3 === 0 ? 'rgba(136,78,44,0.42)' : 'rgba(166,174,182,0.40)';
      c.fillRect(x, y, 7 + (i % 4) * 4, 5 + (i % 3) * 3);
    }
  }, 512);
  const roofMat = finishMaterial(paint('#ffffff', { map: roofTex, flatShading: true }), 'enamel', {
    age: 0.40, fade: 0.15, flatShading: true, metalness: 0.28, normalScale: 0.24
  });

  // PB5: Front-only signboard with white handset pictogram + "공중전화" and NO white border lines
  const signTex = texture((c, s) => {
    c.fillStyle = '#2b3f66';
    c.fillRect(0, 0, s, s);

    // Simple white handset pictogram on the left (aspect-compensated for 0.88 x 0.13 panel ~ 6.7:1)
    c.save();
    c.translate(s * 0.20, s * 0.50);
    c.scale(0.28, 1.85);
    c.rotate(-0.55);
    c.fillStyle = '#edeae0';
    c.beginPath();
    c.roundRect(-52, -16, 104, 24, 10);
    c.fill();
    c.beginPath();
    c.roundRect(-56, -4, 30, 34, 8);
    c.roundRect(26, -4, 30, 34, 8);
    c.fill();
    c.restore();

    // Clean "공중전화" lettering
    c.save();
    c.fillStyle = '#efeae0';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.translate(s * 0.58, s * 0.51);
    c.scale(0.36, 2.25);
    c.font = 'bold 124px "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif';
    c.fillText('공중전화', 0, 0);
    c.restore();

    // Subtle rain grime & corner paint chips
    for (let i = 0; i < 18; i++) {
      const x = ((i * 127) % 491) / 491 * s;
      const y = i % 2 ? 4 : s - 12;
      c.fillStyle = i % 3 ? 'rgba(164,170,178,0.40)' : 'rgba(136,78,44,0.38)';
      c.fillRect(x, y, 9 + (i % 4) * 4, 5);
    }
  }, 512);
  const signMat = finishMaterial(paint('#ffffff', { map: signTex, flatShading: true }), 'enamel', {
    age: 0.38, fade: 0.15, flatShading: true, metalness: 0.24, normalScale: 0.22
  });

  // PB4: Clearer translucent glass (opacity 0.20) with diagonal reflection streaks + torn flyer marks
  const glassTex = texture((c, s) => {
    c.fillStyle = '#cfe0df';
    c.fillRect(0, 0, s, s);
    // Diagonal white semi-transparent reflection streaks
    c.save();
    for (const [rx, rw, alpha] of [[0.18, 0.075, 0.36], [0.34, 0.035, 0.26], [0.76, 0.055, 0.30]]) {
      c.fillStyle = `rgba(255,255,255,${alpha})`;
      c.beginPath();
      c.moveTo((rx - 0.16) * s, 0);
      c.lineTo((rx - 0.16 + rw) * s, 0);
      c.lineTo((rx + 0.24 + rw) * s, s);
      c.lineTo((rx + 0.24) * s, s);
      c.closePath();
      c.fill();
    }
    c.restore();
    // Subtle dust haze near lower glass edge
    const haze = c.createLinearGradient(0, s * 0.84, 0, s);
    haze.addColorStop(0, 'rgba(155,150,136,0)');
    haze.addColorStop(1, 'rgba(155,150,136,0.32)');
    c.fillStyle = haze;
    c.fillRect(0, s * 0.84, s, s * 0.16);
    // 3 torn white flyer remnants
    for (const [fx, fy, fw, fh, rot] of [
      [0.24, 0.42, 0.16, 0.17, -0.05],
      [0.72, 0.30, 0.13, 0.14, 0.08],
      [0.64, 0.72, 0.12, 0.09, -0.04]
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
    opacity: 0.20,
    depthWrite: false,
    roughness: 0.12,
    metalness: 0.08,
    side: THREE.DoubleSide
  });
  const flyerMat = paint('#ece7d8', {
    transparent: true, opacity: 0.74, depthWrite: false, roughness: 0.85, side: THREE.DoubleSide
  });

  // Ivory bakelite coin telephone with hand-grime darkening around dial & return slot
  const phoneTex = texture((c, s) => {
    c.fillStyle = '#e3d8bd';
    c.fillRect(0, 0, s, s);
    const dialGrime = c.createRadialGradient(s * 0.50, s * 0.48, s * 0.08, s * 0.50, s * 0.48, s * 0.30);
    dialGrime.addColorStop(0, 'rgba(72,62,48,0.44)');
    dialGrime.addColorStop(1, 'rgba(72,62,48,0)');
    c.fillStyle = dialGrime;
    c.fillRect(0, 0, s, s);
    c.fillStyle = '#2b3f66';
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

  // 2) Aluminum frame (0.95 x 2.03 x 0.95 m above base y=0.06 -> top y=2.09)
  const frame = part('frame', stage);
  const BASE_TOP = 0.06;
  const FRAME_H = 2.03;
  const FRAME_MID_Y = BASE_TOP + FRAME_H / 2;
  const HALF = 0.445;

  // 4 corner posts + PB3 center back-wall mounting post
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const p = bevelBox(frame, 0.056, FRAME_H, 0.056, 0.005, frameMat, sx * HALF, FRAME_MID_Y, sz * HALF, 1);
      wear(p, 0.06);
    }
  }
  wear(bevelBox(frame, 0.25, FRAME_H, 0.056, 0.005, frameMat, 0, FRAME_MID_Y, -HALF, 1), 0.06);

  // PB2: Bottom, knee (y=0.45 m), waist (y=0.88 m), and top horizontal rails on L, R, Back
  const KNEE_Y = 0.45;
  const WAIST_Y = 0.88;
  for (const ry of [BASE_TOP + 0.024, KNEE_Y, WAIST_Y, BASE_TOP + FRAME_H - 0.022]) {
    bevelBox(frame, 0.84, 0.042, 0.042, 0.004, frameMat, 0, ry, -HALF, 1);
    for (const sx of [-1, 1]) {
      bevelBox(frame, 0.042, 0.042, 0.84, 0.004, frameMat, sx * HALF, ry, 0, 1);
    }
  }
  // Front top header, threshold sill, narrow jambs framing 0.70 m door
  bevelBox(frame, 0.84, 0.042, 0.044, 0.004, frameMat, 0, BASE_TOP + FRAME_H - 0.022, HALF, 1);
  bevelBox(frame, 0.84, 0.020, 0.048, 0.003, panelMat, 0, BASE_TOP + 0.010, HALF, 1);
  for (const sx of [-1, 1]) {
    bevelBox(frame, 0.036, FRAME_H - 0.04, 0.044, 0.004, frameMat, sx * 0.368, FRAME_MID_Y, HALF, 1);
    box(frame, 0.054, FRAME_H - 0.06, 0.018, panelMat, sx * 0.405, FRAME_MID_Y, HALF);
  }

  // 3) PB5: 0.16 m overhanging dark navy roof box (+0.04 m overhang on all sides -> 1.03 m) + front signboard ONLY
  const roof = part('roof', frame, 0, BASE_TOP + FRAME_H, 0);
  const roofBox = bevelBox(roof, 1.03, 0.16, 1.03, 0.008, roofMat, 0, 0.08, 0, 1);
  wear(roofBox, 0.05);
  // Front signboard ONLY (no side signboards)
  box(roof, 0.90, 0.132, 0.008, signMat, 0, 0.08, 0.517);

  // 4) Ceiling fluorescent lamp & shade (registered in root.userData.nightLights)
  const lamp = part('lamp', roof, 0, -0.018, 0);
  bevelBox(lamp, 0.56, 0.024, 0.14, 0.004, chromeMat, 0, 0.012, 0, 1);
  const lampMat = paint('#f3f0e0', { emissive: '#000000', emissiveIntensity: 0, roughness: 0.35, flatShading: true });
  const tube = cyl(lamp, 0.018, 0.018, 0.48, lampMat, 0, -0.008, 0, 10);
  tube.rotation.z = Math.PI / 2;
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

  // 5) PB2 + PB4: Full-height translucent glass on L, R, Back (no opaque kick panels)
  const FULL_GLASS_H = FRAME_H - 0.06;
  const FULL_GLASS_Y = BASE_TOP + FRAME_H / 2;

  const glassL = part('glassL', frame, -HALF, 0, 0);
  box(glassL, 0.008, FULL_GLASS_H, 0.83, glassMat, 0, FULL_GLASS_Y, 0).castShadow = false;
  const f1 = box(glassL, 0.002, 0.17, 0.13, flyerMat, -0.006, 1.38, 0.14); f1.rotation.x = 0.06; f1.castShadow = false;
  const f2 = box(glassL, 0.002, 0.11, 0.09, flyerMat, -0.006, 1.06, -0.18); f2.rotation.x = -0.08; f2.castShadow = false;

  const glassR = part('glassR', frame, HALF, 0, 0);
  box(glassR, 0.008, FULL_GLASS_H, 0.83, glassMat, 0, FULL_GLASS_Y, 0).castShadow = false;
  const f3 = box(glassR, 0.002, 0.15, 0.11, flyerMat, 0.006, 1.48, 0.10); f3.rotation.x = -0.05; f3.castShadow = false;

  const glassBack = part('glassBack', frame, 0, 0, -HALF);
  box(glassBack, 0.83, FULL_GLASS_H, 0.008, glassMat, 0, FULL_GLASS_Y, 0).castShadow = false;

  // 6) PB2: Hinged full-height glass door with waist + knee horizontal rails
  const DOOR_W = 0.70;
  const DOOR_H = 1.96;
  const door = part('door', frame, -0.35, BASE_TOP + 0.02, HALF);
  bevelBox(door, 0.036, DOOR_H, 0.036, 0.004, frameMat, 0.018, DOOR_H / 2, 0, 1);
  bevelBox(door, 0.036, DOOR_H, 0.036, 0.004, frameMat, DOOR_W - 0.018, DOOR_H / 2, 0, 1);
  bevelBox(door, DOOR_W - 0.04, 0.036, 0.036, 0.004, frameMat, DOOR_W / 2, DOOR_H - 0.018, 0, 1);
  bevelBox(door, DOOR_W - 0.04, 0.040, 0.036, 0.004, frameMat, DOOR_W / 2, 0.020, 0, 1);
  bevelBox(door, DOOR_W - 0.04, 0.036, 0.036, 0.004, frameMat, DOOR_W / 2, KNEE_Y - (BASE_TOP + 0.02), 0, 1);
  bevelBox(door, DOOR_W - 0.04, 0.036, 0.036, 0.004, frameMat, DOOR_W / 2, WAIST_Y - (BASE_TOP + 0.02), 0, 1);
  // Full-height door glass
  box(door, DOOR_W - 0.072, DOOR_H - 0.076, 0.008, glassMat, DOOR_W / 2, DOOR_H / 2, 0).castShadow = false;
  // Pull handles & hinge barrels
  for (const sz of [-1, 1]) {
    rod(door, [DOOR_W - 0.065, 0.90, sz * 0.036], [DOOR_W - 0.065, 1.18, sz * 0.036], 0.009, chromeMat, 8);
    rod(door, [DOOR_W - 0.065, 0.92, 0], [DOOR_W - 0.065, 0.92, sz * 0.036], 0.007, chromeMat, 6);
    rod(door, [DOOR_W - 0.065, 1.16, 0], [DOOR_W - 0.065, 1.16, sz * 0.036], 0.007, chromeMat, 6);
  }
  for (const hy of [0.28, 0.96, 1.64]) {
    cyl(door, 0.010, 0.010, 0.048, chromeMat, 0, hy, 0.018, 8);
  }

  // 7) PB3: Back-wall center column phone, scaled 1.15x and brought slightly forward for front clarity
  const PS = 1.15;
  const PHONE_Y = 1.38;
  const PHONE_Z = -HALF + 0.028 + 0.012 + 0.074 * PS; // flush on center back post front face (-0.320)
  const phone = part('phone', frame, 0, PHONE_Y, PHONE_Z);
  bevelBox(phone, 0.28 * PS, 0.42 * PS, 0.020, 0.004, panelMat, 0, 0, -0.074 * PS - 0.010, 1);
  const phoneBody = bevelBox(phone, 0.235 * PS, 0.355 * PS, 0.148 * PS, 0.014, phoneMat, 0, 0, 0, 1);
  wear(phoneBody, 0.05);
  bevelBox(phone, 0.072 * PS, 0.036 * PS, 0.022 * PS, 0.004, chromeMat, 0.052 * PS, 0.145 * PS, 0.070 * PS, 1);
  box(phone, 0.006 * PS, 0.022 * PS, 0.008 * PS, '#1f1d1b', 0.052 * PS, 0.145 * PS, 0.080 * PS);
  const dial = cyl(phone, 0.058 * PS, 0.062 * PS, 0.018 * PS, dialMat, 0, -0.005 * PS, 0.078 * PS, 16);
  dial.rotation.x = Math.PI / 2;
  rod(phone, [0.036 * PS, -0.042 * PS, 0.088 * PS], [0.056 * PS, -0.028 * PS, 0.092 * PS], 0.004 * PS, chromeMat, 6);
  bevelBox(phone, 0.082 * PS, 0.064 * PS, 0.020 * PS, 0.004, chromeMat, 0.036 * PS, -0.118 * PS, 0.072 * PS, 1);
  box(phone, 0.062 * PS, 0.046 * PS, 0.010 * PS, '#221f1c', 0.036 * PS, -0.118 * PS, 0.080 * PS);
  bevelBox(phone, 0.026 * PS, 0.044 * PS, 0.026 * PS, 0.003, chromeMat, -0.125 * PS, 0.055 * PS, 0.010 * PS, 1);
  rod(phone, [-0.132 * PS, 0.055 * PS, 0.010 * PS], [-0.155 * PS, 0.075 * PS, 0.025 * PS], 0.006 * PS, chromeMat, 6);
  rod(phone, [-0.132 * PS, 0.055 * PS, 0.010 * PS], [-0.155 * PS, 0.075 * PS, -0.005 * PS], 0.006 * PS, chromeMat, 6);

  // PB6: 2 small sound-wave rings in front of phone during 0.00-0.40s anticipation (max diameter 0.25 m)
  const phoneRings = [];
  for (let i = 0; i < 2; i++) {
    const rm = paint('#e8dec4', { transparent: true, opacity: 0, depthWrite: false });
    const rMesh = ring(phone, 0.045, 0.0032, rm, 0, 0.02, 0.12 * PS, 20, 6);
    rMesh.castShadow = false;
    rMesh.visible = false;
    rMesh.scale.setScalar(0.0001);
    phoneRings.push([rMesh, rm, i]);
  }

  // 8) Black bakelite handset (scaled 1.15x, origin at cradle hook)
  const HANDSET_BASE = [-0.148 * PS, 0.065 * PS, 0.010 * PS];
  const handset = part('handset', phone, HANDSET_BASE[0], HANDSET_BASE[1], HANDSET_BASE[2]);
  bevelBox(handset, 0.028 * PS, 0.175 * PS, 0.028 * PS, 0.006, blackBakeMat, -0.004 * PS, -0.055 * PS, 0.002, 1);
  const ear = cyl(handset, 0.026 * PS, 0.030 * PS, 0.034 * PS, blackBakeMat, 0.012 * PS, 0.032 * PS, 0.002, 12);
  ear.rotation.z = -Math.PI / 2 - 0.18;
  const mouth = cyl(handset, 0.026 * PS, 0.029 * PS, 0.034 * PS, blackBakeMat, 0.012 * PS, -0.145 * PS, 0.002, 12);
  mouth.rotation.z = -Math.PI / 2 + 0.18;

  // 9) Coiled black rubber cord (11 rings anchored near enlarged phone bottom)
  const CORD_BASE = [-0.105 * PS, -0.165 * PS, 0.012 * PS];
  const cord = part('cord', phone, CORD_BASE[0], CORD_BASE[1], CORD_BASE[2]);
  for (let i = 0; i < 11; i++) {
    const r = ring(cord, 0.011 * PS, 0.0038 * PS, cordMat, -0.022 * PS * Math.sin((i / 10) * Math.PI), -i * 0.013 * PS, 0.004 * Math.cos(i), 8, 4);
    r.rotation.x = Math.PI / 2 + 0.16;
  }

  // 10) PB3: Semicircular metal shelf mounted cleanly on back center post + worn yellow phone book
  const shelf = part('shelf', frame, 0, 0.94, -HALF + 0.028);
  const shelfShape = new THREE.Shape();
  shelfShape.moveTo(-0.27, 0);
  shelfShape.absarc(0, 0, 0.27, Math.PI, TAU, false);
  shelfShape.closePath();
  const shelfGeo = new THREE.ExtrudeGeometry(shelfShape, {
    depth: 0.016, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 1, curveSegments: 12
  });
  shelfGeo.rotateX(-Math.PI / 2);
  const shelfMesh = new THREE.Mesh(shelfGeo, panelMat);
  shelfMesh.castShadow = true;
  shelfMesh.receiveShadow = true;
  shelf.add(shelfMesh);
  wear(shelfMesh, 0.06);
  // Center underside bracket anchored to back post
  rod(shelf, [0, -0.004, 0.17], [0, -0.095, 0.015], 0.009, frameMat, 6);

  const book = bevelBox(shelf, 0.19, 0.040, 0.24, 0.004, bookMat, 0.04, 0.036, 0.12, 1);
  book.rotation.y = 0.28;
  wear(book, 0.05);
  const pages = box(shelf, 0.178, 0.030, 0.228, '#e3dac2', 0.04, 0.036, 0.12);
  pages.rotation.y = 0.28;

  // 11) 8 gag coins with deterministic pre-simulated ballistic bounces (2 roll out through open door)
  const coins = part('coins', stage);
  const COIN_R = 0.014;
  const COIN_H = 0.0035;
  const COIN_SPAWN = [0.036 * PS, PHONE_Y - 0.118 * PS, PHONE_Z + 0.088 * PS];
  const COIN_DT = 1 / 60;
  const COIN_STEPS = 140;
  const coinList = [];

  for (let i = 0; i < 8; i++) {
    const m = cyl(coins, COIN_R, COIN_R, COIN_H, coinMat, COIN_SPAWN[0], COIN_SPAWN[1], COIN_SPAWN[2], 12);
    m.visible = false;
    m.scale.setScalar(0.0001);
    const isEscaper = i === 2 || i === 5;
    const spawnT = 0.50 + i * 0.04;
    const dieT = 1.65 + (i % 4) * 0.16 + Math.floor(i / 4) * 0.22;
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
      phone.position.set(0, PHONE_Y, PHONE_Z);
      frame.position.set(0, 0, 0);
      handset.position.set(HANDSET_BASE[0], HANDSET_BASE[1], HANDSET_BASE[2]);
      handset.rotation.set(0, 0, idleClack);
      cord.scale.set(1, 1, 1);
      cord.rotation.set(0, 0, 0);
      door.rotation.y = 0;
      flickerCover.visible = false;
      phoneRings.forEach(([rMesh, rMat]) => {
        rMesh.visible = false;
        rMesh.position.set(0, 0.02, 0.12 * PS);
        rMesh.scale.setScalar(0.0001);
        rMat.opacity = 0;
      });
      coinList.forEach(c => {
        c.mesh.visible = false;
        c.mesh.position.set(COIN_SPAWN[0], COIN_SPAWN[1], COIN_SPAWN[2]);
        c.mesh.rotation.set(0, 0, 0);
        c.mesh.scale.setScalar(0.0001);
      });
      return;
    }

    // 1) Anticipation (0.00-0.40s): two handset clacks + phone ring vibration + 2 small ring waves
    const clack1 = 0.032 * hop(seg(ts, 0.03, 0.16));
    const clack2 = 0.048 * hop(seg(ts, 0.20, 0.37));
    const ringEnv = ease(seg(ts, 0.0, 0.08)) * (1 - ease(seg(ts, 0.36, 0.55)));
    const vibX = 0.004 * ringEnv * Math.sin(ts * 96);
    const vibZ = 0.003 * ringEnv * Math.cos(ts * 112);
    phone.position.set(vibX, PHONE_Y + Math.abs(vibX) * 0.4, PHONE_Z + vibZ);
    frame.position.set(vibX * 0.5, 0, vibZ * 0.5);

    // PB6: 2 small sound-wave rings expanding in front of phone (diam -> 0.25 m) and vanishing by 0.40s
    phoneRings.forEach(([rMesh, rMat, idx]) => {
      const startT = idx === 0 ? 0.02 : 0.14;
      const endT = idx === 0 ? 0.28 : 0.40;
      const q = seg(ts, startT, endT);
      if (q <= 0 || q >= 1 || ts >= 0.40) {
        rMesh.visible = false;
        rMesh.position.set(0, 0.02, 0.12 * PS);
        rMesh.scale.setScalar(0.0001);
        rMat.opacity = 0;
        return;
      }
      rMesh.visible = true;
      rMesh.position.set(0, 0.02, 0.12 * PS + q * 0.22);
      // base radius 0.045 -> diameter 0.09; scale 1 -> 2.77 reaches diameter ~0.25 m
      rMesh.scale.setScalar(0.65 + q * 2.12);
      rMat.opacity = 0.68 * (1 - q);
    });

    // 2) Handset jump & forward surge (0.40-0.85s easeOutBack) -> spring settle -> rest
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

    const cordStretch = 1 + 1.5 * Math.min(1, hOut);
    cord.scale.set(1 / Math.sqrt(cordStretch), cordStretch, 1 / Math.sqrt(cordStretch));
    cord.rotation.x = -0.58 * hOut;
    cord.rotation.z = 0.15 * hOut;

    // 3) Door swings outward (+Z) at 0.45s -> spring settle
    const doorOpen = easeOutBack(seg(ts, 0.45, 0.85), 1.45);
    const doorClose = ease(seg(ts, 0.90, 1.95));
    const doorOsc = ts > 0.90 && ts < 2.30
      ? spring(seg(ts, 0.90, 2.30), 2.5, 4.4) * (1 - ease(seg(ts, 1.95, 2.30))) * 0.18
      : 0;
    const doorAng = Math.max(0, 0.60 * doorOpen * (1 - doorClose) + doorOsc);
    door.rotation.y = -doorAng;

    // 4) Lamp flicker overlay (3 flashes in 0.50-1.00s)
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
