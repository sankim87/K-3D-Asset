import * as THREE from 'three';
import { finishMaterial } from '../surfaces.js';
import {
  setup, group, mesh, paint, texture, box, bevelBox, cyl, lathe, rod, bulb, ring, shell, wear,
  seg, ease, easeOutBack, spring, hop, wave, TAU
} from '../workshop.js';

// Loft elliptical/faceted cross-sections along Z (preserves clean right/up axes without gimbal twist).
function loftZ(parent, rings, material, sides = 8) {
  const pos = [];
  const uv = [];
  const indices = [];

  rings.forEach(([cx, cy, cz, rx, ry], j) => {
    for (let i = 0; i <= sides; i++) {
      const a = (i / sides) * TAU;
      pos.push(cx + Math.sin(a) * rx, cy + Math.cos(a) * ry, cz);
      uv.push(i / sides, j / (rings.length - 1));
      if (j && i) {
        const b = j * (sides + 1) + i;
        // Outward CCW winding when progressing along +Z with clockwise XY rings
        indices.push(b - sides - 2, b, b - sides - 1, b - sides - 2, b - 1, b);
      }
    }
  });

  const firstCenter = pos.length / 3;
  pos.push(rings[0][0], rings[0][1], rings[0][2]);
  uv.push(0.5, 0);
  for (let i = 0; i < sides; i++) indices.push(firstCenter, i, i + 1);

  const lastCenter = pos.length / 3;
  const lastBase = (rings.length - 1) * (sides + 1);
  const rn = rings[rings.length - 1];
  pos.push(rn[0], rn[1], rn[2]);
  uv.push(0.5, 1);
  for (let i = 0; i < sides; i++) indices.push(lastCenter, lastBase + i + 1, lastBase + i);

  const geo = new THREE.BufferGeometry();
  geo.setIndex(indices);
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  return mesh(parent, geo, material);
}

// Build extruded pentagonal gable wall matching exact roof pitch, with optional curved arched doorway hole.
function buildGableWall(parent, zPos, mat, withArch = false) {
  const shape = new THREE.Shape();
  shape.moveTo(-0.34, 0.03);
  shape.lineTo(0.34, 0.03);
  shape.lineTo(0.34, 0.40);
  shape.lineTo(0, 0.67);
  shape.lineTo(-0.34, 0.40);
  shape.closePath();

  if (withArch) {
    const hole = new THREE.Path();
    hole.moveTo(-0.145, 0.03);
    hole.lineTo(-0.145, 0.23);
    hole.absarc(0, 0.23, 0.145, Math.PI, 0, true);
    hole.lineTo(0.145, 0.03);
    hole.closePath();
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.032,
    bevelEnabled: true,
    bevelThickness: 0.003,
    bevelSize: 0.003,
    bevelSegments: 1,
    curveSegments: 10
  });
  geo.translate(0, 0, -0.016);
  geo.computeVertexNormals();

  const p = geo.attributes.position;
  const u = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    u.setXY(i, p.getX(i) / 0.68 + 0.5, p.getY(i) / 0.70);
  }
  u.needsUpdate = true;
  return mesh(parent, geo, mat, 0, 0, zPos);
}

// Extruded triangular folded ear fin for crisp low-poly canine ears.
function buildEarMesh(parent, pts, thickness, mat, x, y, z) {
  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.003,
    bevelSize: 0.003,
    bevelSegments: 1
  });
  geo.translate(0, 0, -thickness / 2);
  geo.computeVertexNormals();
  return mesh(parent, geo, mat, x, y, z);
}

export function createNureongi(options = {}) {
  const { stage, part, finish } = setup('nureongi', options);

  // Palette closely matched to reference artwork
  const woodMainMat = finishMaterial('#aa845c', 'timber', { age: 0.50, fade: 0.14, flatShading: true, normalScale: 0.28 });
  const woodAltMat = finishMaterial('#9b7751', 'timber', { age: 0.54, fade: 0.14, flatShading: true, normalScale: 0.24 });
  const sidePlankTex = texture((c, s) => {
    c.fillStyle = '#a47e56';
    c.fillRect(0, 0, s, s);
    for (let i = 0; i < 18; i++) {
      c.fillStyle = i % 2 ? 'rgba(64,44,24,0.14)' : 'rgba(220,192,150,0.10)';
      c.fillRect(0, ((i * 29) % 256) / 256 * s, s, 4 + (i % 3) * 3);
    }
  }, 256);
  const sidePlankMat = finishMaterial(paint('#ffffff', { map: sidePlankTex, flatShading: true }), 'timber', {
    age: 0.45, fade: 0.12, flatShading: true, normalScale: 0.16
  });
  const woodDarkMat = finishMaterial('#745538', 'timber', { age: 0.58, fade: 0.15, flatShading: true, normalScale: 0.28 });

  // Soft weathered galvanized tin texture with feathered organic rust blooms
  const roofTex = texture((c, s) => {
    c.fillStyle = '#929699';
    c.fillRect(0, 0, s, s);
    for (let i = 0; i < 4; i++) {
      const gx = (i + 0.5) * (s / 4);
      const grad = c.createLinearGradient(gx - 18, 0, gx + 18, 0);
      grad.addColorStop(0, 'rgba(72,62,56,0)');
      grad.addColorStop(0.5, 'rgba(96,62,42,0.34)');
      grad.addColorStop(1, 'rgba(72,62,56,0)');
      c.fillStyle = grad;
      c.fillRect(gx - 18, 0, 36, s);
    }
    const blooms = [
      [0.18, 0.20, 0.20], [0.46, 0.14, 0.16], [0.78, 0.24, 0.22],
      [0.24, 0.78, 0.18], [0.64, 0.72, 0.21], [0.85, 0.84, 0.16], [0.50, 0.48, 0.14]
    ];
    for (const [bx, by, br] of blooms) {
      const rg = c.createRadialGradient(bx * s, by * s, 2, bx * s, by * s, br * s);
      rg.addColorStop(0, 'rgba(136,72,38,0.68)');
      rg.addColorStop(0.55, 'rgba(132,76,46,0.34)');
      rg.addColorStop(1, 'rgba(132,76,46,0)');
      c.fillStyle = rg;
      c.fillRect(0, 0, s, s);
    }
  }, 512);
  const roofMat = finishMaterial(paint('#ffffff', { map: roofTex, flatShading: true }), 'zinc', {
    age: 0.48, fade: 0.10, flatShading: true, metalness: 0.48, normalScale: 0.28
  });

  // Subtle weathered plank nameplate above arch
  const signTex = texture((c, s) => {
    c.fillStyle = '#b49068';
    c.fillRect(0, 0, s, s);
    c.fillStyle = 'rgba(78,54,32,0.25)';
    for (let y = 0; y < s; y += 22) c.fillRect(0, y, s, 3);
    c.save();
    c.fillStyle = 'rgba(46,34,24,0.72)';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.translate(s * 0.50, s * 0.52);
    c.rotate(-0.02);
    c.scale(0.66, 1.25);
    c.font = 'bold 104px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    c.fillText('누렁이', 0, 0);
    c.restore();
  }, 256);
  const nameMat = finishMaterial(paint('#ffffff', { map: signTex, flatShading: true }), 'timber', {
    age: 0.46, fade: 0.12, flatShading: true, normalScale: 0.22
  });

  // Faceted low-poly dog fur materials matched closely to reference RGB swatches
  const furMainMat = finishMaterial('#ca842e', 'canvas', {
    age: 0.07, fade: 0.04, flatShading: true, normalScale: 0.12
  });
  const furCreamMat = finishMaterial('#e8d5aa', 'canvas', {
    age: 0.05, fade: 0.03, flatShading: true, normalScale: 0.10
  });
  const furDarkMat = finishMaterial('#5c3c24', 'canvas', {
    age: 0.10, fade: 0.04, flatShading: true, normalScale: 0.14
  });
  const eyeMat = paint('#181311', { roughness: 0.12, flatShading: false });
  const noseMat = paint('#2d2623', { roughness: 0.30, flatShading: true });
  const smileMat = paint('#362216', { roughness: 0.72, flatShading: true });
  const mouthPinkMat = paint('#cf7d76', { roughness: 0.68, flatShading: true });
  const collarMat = finishMaterial('#8f3834', 'textile', {
    age: 0.18, fade: 0.06, flatShading: true, normalScale: 0.16
  });
  const ironMat = finishMaterial('#4a453f', 'iron', {
    age: 0.52, fade: 0.12, flatShading: true, metalness: 0.58, normalScale: 0.34
  });
  const bowlMat = finishMaterial('#b8b0a6', 'zinc', {
    age: 0.44, fade: 0.10, flatShading: true, metalness: 0.65, normalScale: 0.26
  });
  const riceMat = paint('#f3ede0', { roughness: 0.56, flatShading: true });
  const strawMat = paint('#dbb656', { roughness: 0.88, flatShading: true });

  // 1) Compact Rustic Wooden Doghouse (HX = -0.20, HZ = -0.05, W = 0.68, D = 0.54, ridge H = 0.68)
  const HX = -0.20;
  const HZ = -0.05;
  const house = part('house', stage, HX, 0, HZ);

  // Raised slatted wooden floor base + skids resting at y = 0
  for (const sx of [-0.30, 0.30]) {
    box(house, 0.048, 0.036, 0.48, woodDarkMat, sx, 0.018, 0);
  }
  for (let i = 0; i < 6; i++) {
    const px = -0.26 + i * 0.104;
    box(house, 0.094, 0.024, 0.46, woodDarkMat, px, 0.036, 0);
  }

  // Crisscrossed golden straw bed inside doorway & peeking cleanly over threshold
  for (let i = 0; i < 16; i++) {
    const sx = -0.10 + ((i * 37) % 100) / 100 * 0.20;
    const sz = 0.00 + ((i * 61) % 100) / 100 * 0.19;
    const ang = ((i * 53) % 100) / 100 * 1.6 - 0.8;
    const st = rod(house, [sx - 0.08, 0.054 + (i % 3) * 0.005, sz - 0.03], [sx + 0.08, 0.058 + (i % 2) * 0.006, sz + 0.04], 0.005, strawMat, 4);
    st.rotation.y = ang;
  }

  // Front arched gable wall & solid back gable wall (flush with roof pitch)
  wear(buildGableWall(house, 0.22, woodMainMat, true), 0.06);
  wear(buildGableWall(house, -0.22, woodAltMat, false), 0.06);

  // Corner posts + 4 horizontal side planks per side
  for (const sx of [-0.315, 0.315]) {
    for (const sz of [-0.22, 0.22]) {
      wear(bevelBox(house, 0.056, 0.38, 0.048, 0.004, woodAltMat, sx, 0.220, sz, 1), 0.05);
    }
  }
  for (const sideX of [-0.325, 0.325]) {
    for (let r = 0; r < 4; r++) {
      const py = 0.080 + r * 0.092;
      wear(bevelBox(house, 0.030, 0.084, 0.40, 0.004, sidePlankMat, sideX, py, 0, 1), 0.04);
    }
  }

  // Subtle recessed dark jamb liner tucked flush behind outer arch cutout
  for (const sx of [-1, 1]) {
    box(house, 0.018, 0.20, 0.06, woodDarkMat, sx * 0.155, 0.130, 0.185);
  }

  // Slightly tilted plank nameplate above arched entrance
  const nameplate = part('nameplate', house, 0, 0.450, 0.248);
  const npMesh = bevelBox(nameplate, 0.30, 0.078, 0.020, 0.004, nameMat, 0, 0, 0, 1);
  npMesh.rotation.z = -0.055;
  wear(npMesh, 0.05);

  // Iron U-ring eye-bolt mounted low on the right front corner post for the tether chain
  const ringPost = ring(house, 0.015, 0.005, ironMat, 0.342, 0.150, 0.232, 10, 5);
  ringPost.rotation.y = Math.PI / 2;

  // Standing-seam gabled galvanized tin roof (slope ~0.66 rad, overhangs eaves cleanly)
  const roof = part('roof', house, 0, 0.395, 0);
  const SLOPE_ANG = 0.66;
  const roofL = bevelBox(roof, 0.47, 0.020, 0.56, 0.003, roofMat, -0.182, 0.150, 0, 1);
  roofL.rotation.z = SLOPE_ANG;
  wear(roofL, 0.06);
  for (const rz of [-0.15, 0, 0.15]) {
    box(roofL, 0.46, 0.018, 0.016, roofMat, 0, 0.014, rz);
  }

  const looseRoof = group(roof, 'looseSheet', 0.01, 0.278, 0);
  const roofR = bevelBox(looseRoof, 0.47, 0.020, 0.56, 0.003, roofMat, 0.172, -0.128, 0, 1);
  roofR.rotation.z = -SLOPE_ANG;
  wear(roofR, 0.06);
  for (const rz of [-0.15, 0, 0.15]) {
    box(roofR, 0.46, 0.018, 0.016, roofMat, 0, 0.014, rz);
  }
  bevelBox(roof, 0.062, 0.036, 0.57, 0.005, roofMat, 0, 0.286, 0, 1);

  // 2) Sculpted Faceted Low-Poly Nureongi Dog seated cleanly clear of roof eave
  const DOG_X = 0.255;
  const DOG_Z = 0.20;
  const DOG_SCALE = 0.90;
  const dog = part('dog', stage, DOG_X, 0, DOG_Z);
  dog.rotation.y = -0.32;
  dog.scale.setScalar(DOG_SCALE);

  const body = part('body', dog, 0, 0, 0);
  // Continuous 8-sided sculpted torso with fuller seated back/rump profile
  const torsoMesh = shell(body, [
    [0.012, 0.124, 0.142, 0, -0.070],
    [0.090, 0.126, 0.144, 0, -0.058],
    [0.172, 0.114, 0.126, 0, -0.024],
    [0.246, 0.096, 0.102, 0,  0.024],
    [0.306, 0.068, 0.070, 0,  0.056],
    [0.344, 0.054, 0.054, 0,  0.066]
  ], furMainMat, 8);
  wear(torsoMesh, 0.04);

  // V-shaped cream chest bib sitting flush across upper front chest facets
  const chestBib = shell(body, [
    [0.074, 0.044, 0.034, 0, 0.058],
    [0.174, 0.082, 0.048, 0, 0.076],
    [0.256, 0.074, 0.042, 0, 0.092],
    [0.296, 0.048, 0.028, 0, 0.090]
  ], furCreamMat, 6);
  wear(chestBib, 0.03);

  // Legs with golden thighs/upper forelegs, cream lower socks, and flat-grounded wedge paws
  const legs = part('legs', body);
  for (const sx of [-1, 1]) {
    rod(legs, [sx * 0.056, 0.244, 0.064], [sx * 0.050, 0.086, 0.084], 0.025, furMainMat, 7, 0.021);
    rod(legs, [sx * 0.050, 0.090, 0.084], [sx * 0.048, 0.022, 0.090], 0.022, furCreamMat, 7, 0.019);
    bevelBox(legs, 0.042, 0.024, 0.060, 0.006, furCreamMat, sx * 0.048, 0.013, 0.108, 1);

    const thigh = bulb(legs, 0.098, 0.146, 0.164, furMainMat, sx * 0.096, 0.098, -0.052, 8, 5);
    thigh.rotation.x = 0.28;
    thigh.rotation.z = -sx * 0.10;
    rod(legs, [sx * 0.100, 0.074, -0.030], [sx * 0.096, 0.022, 0.022], 0.022, furMainMat, 7, 0.018);
    bevelBox(legs, 0.042, 0.022, 0.062, 0.006, furCreamMat, sx * 0.096, 0.012, 0.034, 1);
  }

  // Snug faceted burgundy leather collar + front-left iron D-ring
  const collar = part('collar', body, 0, 0.290, 0.060);
  const collarRing = ring(collar, 0.068, 0.014, collarMat, 0, 0, 0, 12, 5);
  collarRing.rotation.x = Math.PI / 2 + 0.34;
  const dRing = ring(collar, 0.012, 0.0038, ironMat, -0.042, -0.018, 0.048, 8, 4);
  dRing.rotation.y = 0.6;

  // Neck-pivoted sculpted canine head (turns subtly toward viewer)
  const head = part('head', body, 0, 0.322, 0.068);
  const HEAD_BASE_Y = 0.16;
  head.rotation.y = HEAD_BASE_Y;

  // Continuous Z-axis sculpted cranium -> distinct brow stop -> flat-topped golden-ochre snout
  const skullMesh = loftZ(head, [
    [0, 0.054, -0.070, 0.062, 0.056],
    [0, 0.072, -0.026, 0.082, 0.074],
    [0, 0.072,  0.036, 0.080, 0.072],
    [0, 0.048,  0.056, 0.046, 0.038],
    [0, 0.046,  0.090, 0.035, 0.031],
    [0, 0.044,  0.118, 0.025, 0.023]
  ], furMainMat, 8);
  wear(skullMesh, 0.03);

  // Charcoal nose pad + glossy dark eyes half-embedded on front brow face + smiling muzzle seam
  bulb(head, 0.030, 0.024, 0.024, noseMat, 0, 0.049, 0.122, 6, 4);
  for (const sx of [-1, 1]) {
    bulb(head, 0.017, 0.018, 0.016, eyeMat, sx * 0.036, 0.080, 0.056, 8, 5);
    rod(head, [sx * 0.018, 0.023, 0.106], [sx * 0.037, 0.031, 0.064], 0.0036, smileMat, 5);
  }
  rod(head, [-0.018, 0.023, 0.106], [0.018, 0.023, 0.106], 0.0036, smileMat, 5);

  // Snugly tucked hinged lower jaw; inner pink tongue concealed cleanly until mouth opens on bark
  const jaw = part('jaw', head, 0, 0.022, 0.046);
  const jawBody = loftZ(jaw, [
    [0, 0.000, 0.004, 0.028, 0.012],
    [0, 0.000, 0.036, 0.024, 0.011],
    [0, 0.000, 0.062, 0.018, 0.009]
  ], furMainMat, 6);
  wear(jawBody, 0.02);
  const tongue = box(jaw, 0.020, 0.005, 0.032, mouthPinkMat, 0, 0.003, 0.032);
  tongue.visible = false;

  // Semi-flopped dark chocolate triangular ears smoothly folding outward-down over upper temples
  const earL = part('earL', head, -0.074, 0.114, -0.008);
  const earMeshL = buildEarMesh(earL, [[0.006, 0.016], [-0.046, -0.014], [-0.020, -0.056]], 0.012, furDarkMat, 0, 0, 0);
  earMeshL.rotation.set(0.28, 0.16, -0.14);

  const earR = part('earR', head, 0.074, 0.114, -0.008);
  const earMeshR = buildEarMesh(earR, [[-0.006, 0.016], [0.046, -0.014], [0.020, -0.056]], 0.012, furDarkMat, 0, 0, 0);
  earMeshR.rotation.set(0.28, -0.16, 0.14);

  // Chunky plush two-tone curved C-tail curving outward right & gently curling tip back up
  // Pivot (0, 0.156, -0.132) keeps full 360° propeller spin strictly above ground (minY >= +0.01 m)!
  const tail = part('tail', body, 0, 0.156, -0.132);
  const t0 = [0.000, 0.000, 0.000];
  const t1 = [0.036, 0.006, -0.042];
  const t2 = [0.066, 0.026, -0.062];
  const t3 = [0.078, 0.066, -0.056];
  const t4 = [0.064, 0.102, -0.038];
  rod(tail, t0, t1, 0.025, furMainMat, 7, 0.024);
  bulb(tail, 0.048, 0.048, 0.048, furMainMat, t1[0], t1[1], t1[2], 7, 4);
  rod(tail, t1, t2, 0.024, furMainMat, 7, 0.023);
  bulb(tail, 0.046, 0.046, 0.046, furDarkMat, t2[0], t2[1], t2[2], 7, 4);
  rod(tail, t2, t3, 0.023, furDarkMat, 7, 0.021);
  bulb(tail, 0.042, 0.042, 0.042, furDarkMat, t3[0], t3[1], t3[2], 7, 4);
  rod(tail, t3, t4, 0.021, furDarkMat, 7, 0.015);
  bulb(tail, 0.030, 0.030, 0.030, furDarkMat, t4[0], t4[1], t4[2], 7, 4);

  // 3) U-Draped Iron Chain from doghouse corner eye-bolt cleanly into collar D-ring
  const chain = part('chain', stage);
  const CHAIN_N = 13;
  const chainLinks = [];
  for (let i = 0; i < CHAIN_N; i++) {
    const r = ring(chain, 0.014, 0.0042, ironMat, 0.14, 0.15, 0.18, 8, 4);
    chainLinks.push(r);
  }
  const ANCHOR_PT = new THREE.Vector3(HX + 0.342, 0.150, HZ + 0.232);
  const cosD = Math.cos(dog.rotation.y);
  const sinD = Math.sin(dog.rotation.y);
  const RING_LX = -0.042 * DOG_SCALE;
  const RING_LZ = (0.060 + 0.048) * DOG_SCALE;
  const COLLAR_REST = new THREE.Vector3(
    DOG_X + RING_LX * cosD + RING_LZ * sinD,
    0.272 * DOG_SCALE,
    DOG_Z - RING_LX * sinD + RING_LZ * cosD
  );
  function positionChain(collarEndX, collarEndY, collarEndZ, sway = 0) {
    for (let i = 0; i < CHAIN_N; i++) {
      const s = (i + 0.5) / CHAIN_N;
      const px = THREE.MathUtils.lerp(ANCHOR_PT.x, collarEndX, s);
      const pz = THREE.MathUtils.lerp(ANCHOR_PT.z, collarEndZ, s) + Math.sin(s * Math.PI) * 0.038;
      const py = THREE.MathUtils.lerp(ANCHOR_PT.y, collarEndY, s) - Math.sin(s * Math.PI) * 0.115 + Math.sin(s * Math.PI) * sway;
      chainLinks[i].position.set(px, Math.max(0.022, py), pz);
      chainLinks[i].rotation.set(i % 2 ? 0.55 : -0.55, i % 2 ? 0.75 : 0.12, 0);
    }
  }
  positionChain(COLLAR_REST.x, COLLAR_REST.y, COLLAR_REST.z, 0);

  // 4) Flared-Base Trapezoidal Aluminum Food Bowl + Scattered Rice Grains inside
  const BOWL_X = -0.01;
  const BOWL_Z = 0.36;
  const BOWL_R = 0.090;
  const bowl = part('bowl', stage, BOWL_X, 0, BOWL_Z);
  const bowlMesh = lathe(bowl, [
    [0.001, 0], [0.090, 0], [0.090, 0.010], [0.078, 0.048], [0.070, 0.050],
    [0.064, 0.044], [0.058, 0.013], [0.001, 0.013]
  ], bowlMat, 14);
  const bp = bowlMesh.geometry.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const px = bp.getX(i), py = bp.getY(i), pz = bp.getZ(i);
    if (py > 0.018) {
      const ang = Math.atan2(pz, px);
      const dent = Math.exp(-((ang - 0.7) ** 2 / 0.25)) * 0.010;
      bp.setX(i, px * (1 - dent * 4.0));
      bp.setZ(i, pz * (1 - dent * 4.0));
    }
  }
  bowlMesh.geometry.computeVertexNormals();
  wear(bowlMesh, 0.05);
  for (let i = 0; i < 14; i++) {
    const a = i * 2.39996;
    const rad = 0.009 + ((i * 31) % 100) / 100 * 0.036;
    const gr = bulb(bowl, 0.013, 0.007, 0.009, riceMat, Math.cos(a) * rad, 0.015, Math.sin(a) * rad, 5, 3);
    gr.rotation.y = a;
  }

  // 5) 3 white bark sound rings (hidden & scale 0.0001 when inactive)
  const rings = part('rings', stage);
  const barkRings = [];
  for (let i = 0; i < 3; i++) {
    const rm = paint('#f4efe2', { transparent: true, opacity: 0, depthWrite: false });
    const rMesh = ring(rings, 0.075, 0.005, rm, DOG_X, 0.36, DOG_Z + 0.18, 20, 6);
    rMesh.castShadow = false;
    rMesh.visible = false;
    rMesh.scale.setScalar(0.0001);
    barkRings.push([rMesh, rm]);
  }

  const GAG_SEC = 2.8;
  const BARK_STARTS = [0.58, 0.92, 1.26];

  return finish(GAG_SEC, (t, u, active, idleWeight = 1) => {
    const idleW = active ? idleWeight : 1;
    const ts = u * GAG_SEC;

    const breath = 1 + 0.015 * idleW * wave(t, 0.40);
    const tailWag = 0.12 * idleW * wave(t, 1.20);
    const cL = t > 0 ? t % 3.4 : 0;
    const cR = t > 0 ? t % 4.7 : 0;
    const eIdleL = idleW > 0 && cL > 3.12 && cL < 3.36 ? 0.14 * idleW * hop(seg(cL, 3.12, 3.36)) : 0;
    const eIdleR = idleW > 0 && cR > 4.42 && cR < 4.66 ? 0.14 * idleW * hop(seg(cR, 4.42, 4.66)) : 0;
    const headScan = 0.07 * idleW * wave(t, 1 / 6);

    if (!active) {
      dog.position.set(DOG_X, 0, DOG_Z);
      dog.scale.setScalar(DOG_SCALE);
      body.scale.set(1, breath, 1);
      tail.rotation.set(0, tailWag, 0);
      earL.rotation.set(0, 0, -eIdleL);
      earR.rotation.set(0, 0, eIdleR);
      head.rotation.set(0, HEAD_BASE_Y + headScan, 0);
      jaw.rotation.set(0, 0, 0);
      tongue.visible = false;
      house.position.set(HX, 0, HZ);
      looseRoof.rotation.z = 0;
      bowl.position.set(BOWL_X, 0, BOWL_Z);
      bowl.rotation.z = 0;
      bowl.scale.set(1, 1, 1);
      positionChain(COLLAR_REST.x, COLLAR_REST.y, COLLAR_REST.z, 0);
      barkRings.forEach(([rMesh, rMat]) => {
        rMesh.visible = false;
        rMesh.position.set(DOG_X, 0.36, DOG_Z + 0.18);
        rMesh.scale.setScalar(0.0001);
        rMat.opacity = 0;
      });
      return;
    }

    const crouchEnv = ease(seg(ts, 0.0, 0.26)) * (1 - ease(seg(ts, 0.30, 0.55)));
    const headDown = 0.10 * crouchEnv;

    const perk = easeOutBack(seg(ts, 0.30, 0.52), 1.4) * (1 - ease(seg(ts, 1.95, 2.35)));
    earL.rotation.set(-0.22 * perk, 0, -eIdleL - 0.45 * perk);
    earR.rotation.set(-0.22 * perk, 0, eIdleR + 0.45 * perk);

    if (ts >= 0.32 && ts < 2.25) {
      let propAng = 0;
      if (ts < 1.60) {
        const spinQ = seg(ts, 0.32, 1.60);
        propAng = TAU * 4.0 * spinQ * spinQ;
      } else {
        const decelQ = seg(ts, 1.60, 2.25);
        propAng = TAU * 4.0 + Math.PI * spring(decelQ, 1.6, 3.8) * (1 - ease(seg(decelQ, 0.72, 1)));
      }
      tail.rotation.set(0, tailWag, propAng);
    } else {
      tail.rotation.set(0, tailWag, 0);
    }

    let barkSum = 0;
    let dogHopY = 0;
    let houseHopY = 0;
    BARK_STARTS.forEach((bStart, idx) => {
      const bq = hop(seg(ts, bStart, bStart + 0.26));
      barkSum += bq;
      const decay = 0.55 ** idx;
      dogHopY += 0.05 * decay * bq;
      houseHopY += 0.03 * decay * bq;
    });
    const dogSq = 0.05 * (hop(seg(ts, 0.82, 0.90)) + 0.7 * hop(seg(ts, 1.16, 1.24)) + 0.5 * hop(seg(ts, 1.50, 1.58)));
    dog.position.set(DOG_X, dogHopY, DOG_Z);
    dog.scale.set(DOG_SCALE * (1 + dogSq * 0.5), DOG_SCALE * (1 - dogSq), DOG_SCALE * (1 + dogSq * 0.5));

    body.scale.set(1 + 0.03 * crouchEnv, breath * (1 - 0.06 * crouchEnv), 1 + 0.03 * crouchEnv);
    jaw.rotation.x = 0.46 * Math.min(1, barkSum);
    tongue.visible = jaw.rotation.x > 0.06;

    const cuteTilt = 0.20 * hop(seg(ts, 2.20, 2.65));
    head.rotation.set(headDown - 0.06 * Math.min(1, barkSum), HEAD_BASE_Y + headScan, cuteTilt);

    house.position.set(HX, houseHopY, HZ);
    looseRoof.rotation.z = 0.08 * Math.min(1, barkSum);

    const chainSway = ts > 0.55 && ts < 2.25 ? 0.025 * Math.sin(ts * 18) * (1 - ease(seg(ts, 1.60, 2.25))) : 0;
    positionChain(COLLAR_REST.x, COLLAR_REST.y + dogHopY - 0.015 * crouchEnv, COLLAR_REST.z, chainSway);

    const bJump = hop(seg(ts, 0.60, 1.06));
    const bTilt = 0.40 * bJump;
    const bSq = 0.08 * hop(seg(ts, 1.04, 1.14));
    bowl.scale.set(1 + bSq * 0.5, 1 - bSq, 1 + bSq * 0.5);
    bowl.rotation.z = bTilt;
    bowl.position.set(BOWL_X, Math.max(0.08 * bJump, BOWL_R * Math.abs(Math.sin(bTilt)) * 0.92), BOWL_Z);

    barkRings.forEach(([rMesh, rMat], idx) => {
      const bStart = BARK_STARTS[idx];
      const rq = seg(ts, bStart + 0.04, bStart + 0.62);
      if (rq <= 0 || rq >= 1 || u >= 0.95) {
        rMesh.visible = false;
        rMesh.position.set(DOG_X, 0.36, DOG_Z + 0.18);
        rMesh.scale.setScalar(0.0001);
        rMat.opacity = 0;
        return;
      }
      rMesh.visible = true;
      rMesh.position.set(DOG_X - 0.04 * rq, 0.36 + 0.05 * rq, DOG_Z + 0.18 + 0.42 * rq);
      rMesh.scale.setScalar(1 + 3.0 * rq);
      rMat.opacity = 0.68 * (1 - rq);
    });
  });
}
