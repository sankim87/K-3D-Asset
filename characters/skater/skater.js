// I · 골목의 아이. +Z is forward, feet rest at y=0.
import * as THREE from 'three';
import { createSkaterRig } from './skater-rig.js';

function loft(rings, {closed=true, capBottom=false, capTop=false, flip=false}={}) {
  const n = rings[0].length;
  const rows = rings.length;
  const pos = [];
  const idx = [];
  for (const ring of rings) {
    for (const p of ring) pos.push(p[0], p[1], p[2]);
  }
  const cols = closed ? n : n - 1;
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols; c++) {
      const cNext = (c + 1) % n;
      const a = r * n + c;
      const b = r * n + cNext;
      const d = (r + 1) * n + c;
      const e = (r + 1) * n + cNext;
      if (flip) idx.push(a, d, b, b, d, e);
      else idx.push(a, b, d, b, e, d);
    }
  }
  if (capBottom && closed) {
    const center = [0, 0, 0];
    for (const p of rings[0]) { center[0] += p[0]; center[1] += p[1]; center[2] += p[2]; }
    const ci = pos.length / 3;
    pos.push(center[0] / n, center[1] / n, center[2] / n);
    for (let c = 0; c < n; c++) {
      if (flip) idx.push(ci, c, (c + 1) % n);
      else idx.push(ci, (c + 1) % n, c);
    }
  }
  if (capTop && closed) {
    const last = rings[rows - 1];
    const center = [0, 0, 0];
    for (const p of last) { center[0] += p[0]; center[1] += p[1]; center[2] += p[2]; }
    const ci = pos.length / 3;
    pos.push(center[0] / n, center[1] / n, center[2] / n);
    const base = (rows - 1) * n;
    for (let c = 0; c < n; c++) {
      if (flip) idx.push(ci, base + (c + 1) % n, base + c);
      else idx.push(ci, base + c, base + (c + 1) % n);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// Sculpted curved low-poly hair spike tapering smoothly to a crisp point.
function hairSpike(length, width, thickness, {bendX=0, bendY=0, bendZ=0, tipSharp=0.05}={}) {
  const sections = 5;
  const rings = [];
  for (let i = 0; i <= sections; i++) {
    const t = i / sections;
    const w = width * Math.pow(1 - t, 0.68) * (1 - 0.12 * t) + tipSharp * width * t;
    const th = thickness * Math.pow(1 - t, 0.80) + tipSharp * thickness * t;
    const cx = bendX * t * t;
    const cy = -length * t + bendY * t * t;
    const cz = bendZ * t * t;
    // Outward winding around -Y axis
    rings.push([
      [cx, cy, cz + th],
      [cx - w, cy, cz - th * 0.12],
      [cx, cy, cz - th * 0.72],
      [cx + w, cy, cz - th * 0.12],
    ]);
  }
  return loft(rings, {closed: true, capBottom: true, capTop: true});
}

// Curved beveled baseball-cap visor extending strictly from the rear half of the crown.
function buildCapVisor() {
  const segs = 14;
  const rows = 5;
  const topRings = [];
  const botRings = [];
  // Tight baseball-cap bill arc (~118 degrees around rear -Z) so it never looks like a wide sunhat
  const startA = Math.PI * 0.67;
  const endA = Math.PI * 1.33;
  for (let r = 0; r <= rows; r++) {
    const u = r / rows;
    const tRing = [];
    const bRing = [];
    for (let s = 0; s <= segs; s++) {
      const v = s / segs;
      const a = THREE.MathUtils.lerp(startA, endA, v);
      const centerWeight = Math.sin(v * Math.PI);
      // Rounded baseball bill silhouette peaking cleanly at rear center
      const reach = -0.014 + u * (0.043 + 0.168 * Math.pow(centerWeight, 0.58));
      // Slight gentle pinch inward in X near the tip like a real curved baseball bill
      const xRad = 0.184 + reach * (0.72 + 0.18 * centerWeight);
      const zRad = 0.178 + reach;
      // Gently cupped transversely & sloped cleanly downward
      const cup = -0.022 * u * (1 - centerWeight * centerWeight);
      const slope = -u * (0.040 + 0.026 * centerWeight) - 0.058 * u * u * centerWeight;
      const thick = THREE.MathUtils.lerp(0.013, 0.008, u) * (0.6 + 0.4 * centerWeight);
      const x = Math.sin(a) * xRad;
      const z = Math.cos(a) * zRad;
      const y = 0.014 + slope + cup;
      tRing.push([x, y + thick * 0.55, z]);
      bRing.push([x, y - thick * 0.45, z]);
    }
    topRings.push(tRing);
    botRings.push(bRing);
  }
  const pos = [];
  const idx = [];
  const cols = segs + 1;
  const countPerSide = (rows + 1) * cols;
  for (const ring of topRings) for (const p of ring) pos.push(p[0], p[1], p[2]);
  for (const ring of botRings) for (const p of ring) pos.push(p[0], p[1], p[2]);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < segs; c++) {
      const a = r * cols + c, b = a + 1, d = (r + 1) * cols + c, e = d + 1;
      idx.push(a, d, b, b, d, e);
      const ba = countPerSide + a, bb = countPerSide + b, bd = countPerSide + d, be = countPerSide + e;
      idx.push(ba, bb, bd, bb, be, bd);
    }
  }
  for (let c = 0; c < segs; c++) {
    const t0 = rows * cols + c, t1 = t0 + 1;
    const b0 = countPerSide + t0, b1 = countPerSide + t1;
    idx.push(t0, b0, t1, t1, b0, b1);
  }
  for (let c = 0; c < segs; c++) {
    const t0 = c, t1 = c + 1;
    const b0 = countPerSide + t0, b1 = countPerSide + t1;
    idx.push(t0, t1, b0, t1, b1, b0);
  }
  for(let row=0;row<rows;row++){
    const left=row*cols, right=left+segs;
    idx.push(left, left+countPerSide, left+cols, left+cols, left+countPerSide, left+cols+countPerSide);
    idx.push(right, right+cols, right+countPerSide, right+cols, right+cols+countPerSide, right+countPerSide);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// 6-panel cap crown with a true geometric arched cutout at the front (+Z) for the snapback strap.
function crownPoint(angle,u){
  const distance=Math.abs(Math.atan2(Math.sin(angle),Math.cos(angle)));
  const arch=distance<.42 ? .34*Math.cos(distance*Math.PI/.84) : 0;
  const phi=THREE.MathUtils.lerp(arch,Math.PI*.495,u);
  const swell=Math.sin(u*Math.PI);
  const rib=1+.012*Math.abs(Math.sin(3*angle))*swell;
  return new THREE.Vector3(
    Math.sin(angle)*(.186*Math.cos(phi)+.008*swell)*rib,
    .004+.168*Math.pow(Math.sin(phi),.88),
    Math.cos(angle)*(.180*Math.cos(phi)+.008*swell)*rib);
}
function buildCapCrown() {
  const rings=[];
  for(let r=0;r<=7;r++){
    const ring=[];
    for(let s=0;s<24;s++)ring.push(crownPoint(s*Math.PI/12,r/7).toArray());
    rings.push(ring);
  }
  return loft(rings, {closed: true, capBottom: false, capTop: true});
}

// Chunky platform high-top sneaker grounded cleanly at y = 0.
function buildHighTop(materials, side) {
  const shoe = new THREE.Group();
  shoe.name = side < 0 ? 'shoe-right' : 'shoe-left';

  // 1. Thick vulcanized rubber platform sole (strictly grounded at y = 0)
  const soleShape = new THREE.Shape();
  soleShape.moveTo(0, -0.098);
  soleShape.bezierCurveTo(0.062, -0.098, 0.074, -0.050, 0.071, 0.015);
  soleShape.bezierCurveTo(0.075, 0.080, 0.078, 0.145, 0.052, 0.175);
  soleShape.bezierCurveTo(0.028, 0.194, -0.028, 0.194, -0.052, 0.175);
  soleShape.bezierCurveTo(-0.078, 0.145, -0.075, 0.080, -0.071, 0.015);
  soleShape.bezierCurveTo(-0.074, -0.050, -0.062, -0.098, 0, -0.098);

  const soleH = 0.035;
  const soleGeo = new THREE.ExtrudeGeometry(soleShape, {
    depth: soleH,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.0035,
    bevelSegments: 1,
    curveSegments: 8,
  });
  soleGeo.rotateX(Math.PI / 2);
  soleGeo.translate(0, soleH + 0.004, 0);
  const soleMesh = new THREE.Mesh(soleGeo, materials.sole);
  soleMesh.castShadow = true;
  shoe.add(soleMesh);

  const treadGeo = new THREE.ExtrudeGeometry(soleShape, {
    depth: 0.006, bevelEnabled: false, curveSegments: 8,
  });
  treadGeo.rotateX(Math.PI / 2);
  treadGeo.translate(0, 0.006, 0);
  const tread = new THREE.Mesh(treadGeo, materials.soleDark);
  tread.scale.set(0.98, 1, 0.98);
  shoe.add(tread);

  // 2. Sculpted rounded rubber toe cap flush on forefoot
  const toeRings = [];
  const toeSegs = 12;
  const toeLevels = [
    [0.037, 0.071, 0.066, 0.118],
    [0.054, 0.068, 0.061, 0.115],
    [0.072, 0.060, 0.051, 0.107],
    [0.086, 0.045, 0.035, 0.098],
    [0.092, 0.022, 0.015, 0.088],
  ];
  for (const [y, rx, rz, cz] of toeLevels) {
    const ring = [];
    for (let i = 0; i < toeSegs; i++) {
      const a = (i / toeSegs) * Math.PI * 2;
      const sx = Math.sin(a), czCos = Math.cos(a);
      const zOff = czCos >= 0 ? rz * czCos : rz * 0.55 * czCos;
      ring.push([sx * rx, y, cz + zOff]);
    }
    toeRings.push(ring);
  }
  const toeMesh = new THREE.Mesh(loft(toeRings, {closed: true, capTop: true}), materials.sole);
  toeMesh.castShadow = true;
  shoe.add(toeMesh);

  // 3. Structured canvas upper & high-top ankle collar
  const upperRings = [];
  const uSegs = 14;
  const uLevels = [
    [0.035, 0.069, 0.128, -0.091, 0.000],
    [0.062, 0.068, 0.120, -0.089, 0.000],
    [0.090, 0.064, 0.096, -0.085, 0.010],
    [0.120, 0.060, 0.078, -0.080, 0.022],
    [0.152, 0.058, 0.064, -0.076, 0.026],
    [0.165, 0.057, 0.058, -0.074, 0.022],
    [0.163, 0.048, 0.048, -0.064, 0.020],
    [0.132, 0.045, 0.042, -0.059, 0.016],
  ];
  for (const [y, rx, zF, zB, dip] of uLevels) {
    const ring = [];
    for (let i = 0; i < uSegs; i++) {
      const a = (i / uSegs) * Math.PI * 2;
      const sx = Math.sin(a), cz = Math.cos(a);
      const z = cz >= 0 ? zF * cz : -zB * cz;
      const yAdj = y - dip * Math.pow(Math.max(0, cz), 2.2);
      ring.push([sx * rx, yAdj, z]);
    }
    upperRings.push(ring);
  }
  const upperMesh = new THREE.Mesh(loft(upperRings, {closed: true}), materials.shoes);
  upperMesh.castShadow = true;
  shoe.add(upperMesh);

  // Rear heel counter strip
  const heelTab = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.090, 0.013), materials.shoeTrim);
  heelTab.position.set(0, 0.095, -0.081);
  heelTab.rotation.x = 0.12;
  heelTab.castShadow = true;
  shoe.add(heelTab);

  // 4. Padded canvas tongue
  const tongueRings = [
    [[-0.032, 0.080, 0.099], [0, 0.082, 0.107], [0.032, 0.080, 0.099]],
    [[-0.034, 0.110, 0.081], [0, 0.113, 0.090], [0.034, 0.110, 0.081]],
    [[-0.035, 0.142, 0.064], [0, 0.146, 0.073], [0.035, 0.142, 0.064]],
    [[-0.031, 0.171, 0.053], [0, 0.177, 0.060], [0.031, 0.171, 0.053]],
  ];
  const tongueMat = materials.shoeTrim.clone();
  tongueMat.side = THREE.DoubleSide;
  const tongue=new THREE.Mesh(loft(tongueRings, {closed: false}), tongueMat);
  shoe.add(tongue);

  // 5. Crisscrossed flat cream shoelaces + eyelets
  const laceRows = [
    {y: 0.094, z: 0.099, w: 0.076},
    {y: 0.114, z: 0.087, w: 0.078},
    {y: 0.134, z: 0.075, w: 0.078},
    {y: 0.153, z: 0.065, w: 0.076},
  ];
  const ray=new THREE.Raycaster();
  const towardHeel=new THREE.Vector3(0,0,-1);
  function upperDepth(x,y,fallback){
    ray.set(new THREE.Vector3(x,y,.4),towardHeel);
    return ray.intersectObjects([upperMesh,tongue],false)[0]?.point.z ?? fallback;
  }
  for (const row of laceRows) {
    for (const s of [-1, 1]) {
      const eyelet = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.006, 6), materials.sole);
      eyelet.rotation.x = Math.PI / 2;
      const x=s*row.w*.49, y=row.y+.002;
      eyelet.position.set(x,y,upperDepth(x,y,row.z)+.002);
      shoe.add(eyelet);
    }
  }
  for(let i=1;i<laceRows.length;i++){
    const lower=laceRows[i-1], upper=laceRows[i];
    for(const side of [-1,1]){
      const rings=[];
      for(let k=0;k<=6;k++){
        const t=k/6, arch=Math.sin(Math.PI*t);
        const x=THREE.MathUtils.lerp(side*lower.w*.49,-side*upper.w*.49,t);
        const y=THREE.MathUtils.lerp(lower.y,upper.y,t)+.002;
        const depth=upperDepth(x,y,THREE.MathUtils.lerp(lower.z,upper.z,t));
        const z=depth+.004+arch*(side>0?.007:.001);
        rings.push([[x,y-.006,z-.002],[x,y+.006,z-.002],[x,y+.006,z+.002],[x,y-.006,z+.002]]);
      }
      shoe.add(new THREE.Mesh(loft(rings,{flip:side>0}),materials.lace));
    }
  }
  return shoe;
}

export function createSkater({height=1.54}={}) {
  const root = new THREE.Group();
  root.name = 'alley-skater';
  root.scale.set(1.16,1,.93).multiplyScalar(height / 1.54);

  const palette = {
    hand:     0xd8b194,
    skin:     0x2b2222,
    hair:     0x2e2424,
    hairLight:0x473a38,
    cap:      0x86726a,
    capDark:  0x5d4f49,
    band:     0x9a867c,
    shirt:    0x655752,
    shirtIn:  0x231b1b,
    sleeve:   0x342a28,
    shorts:   0x544743,
    pocket:   0x5b4d48,
    flap:     0x72615a,
    shoes:    0x4a3d3b,
    shoeTrim: 0x453b3d,
    sole:     0xcab6a3,
    soleDark: 0xa48f7d,
    lace:     0xefe3d2,
    sock:     0xdfd0be,
  };
  const materials = Object.fromEntries(
    Object.entries(palette).map(([name, color]) => [
      name,
      new THREE.MeshStandardMaterial({color, roughness: 0.90, metalness: 0.0, flatShading: true}),
    ])
  );
  materials.eye = new THREE.MeshStandardMaterial({
    color: 0xf9efd8,
    emissive: 0x62543a,
    emissiveIntensity: 0.48,
    roughness: 0.4,
    flatShading: false,
  });

  const addMesh = (parent, geo, matKey, x=0, y=0, z=0) => {
    const m = new THREE.Mesh(geo, materials[matKey]);
    m.position.set(x, y, z);
    m.castShadow = true;
    parent.add(m);
    return m;
  };
  const group = (parent, x=0, y=0, z=0) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  };

  // ==================== LEGS, SOCKS & HIGH-TOPS (y = 0 .. 0.68) ====================
  const legsRoot = group(root, 0, 0, 0);
  // Relaxed athletic stance matching skater-I.webp (left leg slightly forward-out, right planted)
  const legSpecs = [
    {side: -1, x: -0.117, z: 0.019, yaw: -0.28, leanZ: -0.068, leanX:  0.035},
    {side:  1, x:  0.119, z: -0.009, yaw:  0.22, leanZ:  0.072, leanX: -0.045},
  ];
  for (const spec of legSpecs) {
    const leg = group(legsRoot, spec.x, 0, spec.z);
    leg.rotation.y = spec.yaw;

    const shoe = buildHighTop(materials, spec.side);
    shoe.rotation.y=spec.side>0 ? .53 : -.10;
    shoe.scale.set(1.18,1.05,1.08);
    shoe.position.z=-.018;
    leg.add(shoe);

    // Keep the sole planted while the unloaded leg leans in from the ankle.
    const calfAxis=group(leg,0,.15,0);
    calfAxis.rotation.z=spec.side<0 ? -.115 : -.025;
    calfAxis.rotation.x=spec.side<0 ? .075 : .025;
    const legCloth=group(calfAxis,0,-.15,0);
    // Slim dark lower calf
    const calfRings = [];
    for (const [y, r] of [[0.14, 0.031], [0.22, 0.033], [0.34, 0.039], [0.46, 0.045]]) {
      const ring = [];
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        ring.push([Math.sin(a) * r, y, Math.cos(a) * r * 1.04]);
      }
      calfRings.push(ring);
    }
    addMesh(legCloth, loft(calfRings, {closed: true}), 'skin');

    // Crinkled slouched cream socks
    const sockRings = [];
    const sockProfile = [
      [0.145, 0.041, 0.000],
      [0.164, 0.052, 0.004],
      [0.177, 0.044, -0.002],
      [0.192, 0.053, 0.005],
      [0.206, 0.043, -0.003],
      [0.220, 0.050, 0.003],
      [0.233, 0.041, 0.000],
      [0.239, 0.035, 0.000],
    ];
    for (const [y, r, tilt] of sockProfile) {
      const ring = [];
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const wrinkle = 1 + 0.06 * Math.sin(a * 3 + y * 35);
        ring.push([Math.sin(a) * r * wrinkle, y + tilt * Math.sin(a + spec.side), Math.cos(a) * r * 1.06 * wrinkle]);
      }
      sockRings.push(ring);
    }
    addMesh(legCloth, loft(sockRings, {closed: true}), 'sock');

    // Wide A-line boxy cargo shorts leg with flared hem & vertical pleats
    const shortsLeg = group(legCloth, 0, 0.350, 0.004);
    shortsLeg.scale.set(.94,.88,.98);
    shortsLeg.position.x+=spec.side>0 ? .006 : .024;
    shortsLeg.position.z+=.017;
    shortsLeg.rotation.z = spec.leanZ;
    shortsLeg.rotation.x = spec.leanX;
    const sRings = [];
    const legSegments=12;
    const sLevels = [
      [0.030, 0.094, 0.100, 0.7],
      [0.007, 0.106, 0.112, 1.0],
      [0.000, 0.116, 0.122, 1.0],
      [0.022, 0.115, 0.121, 1.0],
      [0.105, 0.109, 0.116, 1.0],
      [0.225, 0.100, 0.108, 0.85],
      [0.335, 0.090, 0.098, 0.5],
      [0.388, 0.080, 0.088, 0.2],
    ];
    for (const [y, rx, rz, pleatAmt] of sLevels) {
      const ring = [];
      for (let i = 0; i < legSegments; i++) {
        const a = (i / legSegments) * Math.PI * 2;
        const sx = Math.sin(a), cz = Math.cos(a);
        const crease = 1 + 0.105 * pleatAmt * Math.cos(a * 3 - spec.side * 0.5 + y*2.8);
        const boxy = 1 + 0.04 * Math.cos(a * 4);
        ring.push([sx * rx * crease * boxy, y, cz * rz * crease * boxy]);
      }
      sRings.push(ring);
    }
    const shorts=addMesh(shortsLeg,loft(sRings,{closed:true,capTop:true}),'shorts');
    const shade=[];
    const pos=shorts.geometry.attributes.position;
    for(let i=0;i<pos.count;i++){
      const a=Math.atan2(pos.getX(i),pos.getZ(i));
      const pleat=.5+.5*Math.cos(3*a-spec.side*.5+pos.getY(i)*2.8);
      const inseam=Math.max(0,-spec.side*Math.sin(a));
      const y=pos.getY(i);
      const hem=1-THREE.MathUtils.smoothstep(y,.006,.032);
      const inside=i<2*legSegments ? .23 : 0;
      const value=1-.23*(1-pleat)**3-.18*inseam**4-.15*hem-inside;
      shade.push(value,value,value);
    }
    shorts.geometry.setAttribute('color',new THREE.Float32BufferAttribute(shade,3));
    shorts.material=materials.shorts.clone();
    shorts.material.vertexColors=true;

    // 3D Bellows Cargo Pocket seated flush along the A-line outer thigh slope
    const pocketGroup = group(shortsLeg, spec.side * 0.098, 0.148, 0.008);
    pocketGroup.rotation.z = spec.side * 0.095;
    pocketGroup.rotation.y = spec.side * 0.08;
    addMesh(pocketGroup, new THREE.BoxGeometry(0.022, 0.128, 0.112), 'pocket', 0, 0, 0);
    for (const zHalf of [-0.028, 0.028]) {
      addMesh(pocketGroup, new THREE.BoxGeometry(0.018, 0.120, 0.042), 'pocket', spec.side * 0.009, -0.002, zHalf);
    }
    addMesh(pocketGroup, new THREE.BoxGeometry(0.007, 0.118, 0.013), 'shorts', spec.side * 0.013, -0.002, 0);
    const flap = addMesh(pocketGroup, new THREE.BoxGeometry(0.036, 0.038, 0.120), 'flap', spec.side * 0.009, 0.056, 0);
    flap.rotation.z = -spec.side * 0.16;
  }

  // ==================== TORSO, PELVIS, OVERSIZED TEE & LAYERED SLEEVES ====================
  const torso = group(root, .023, 0.652, .028);
  torso.scale.set(.982,1,.97);
  const rig = createSkaterRig(root, torso);
  const chest = rig.joints.chest;

  // Unified shorts waistband + hip/crotch bridge
  const hipRings = [];
  const hipLevels = [
    [-0.075, 0.100, 0.088],
    [-0.032, 0.144, 0.110],
    [ 0.028, 0.152, 0.116],
    [ 0.090, 0.142, 0.110],
    [ 0.140, 0.128, 0.102],
  ];
  for (const [y, rx, rz] of hipLevels) {
    const ring = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const crease = 1 + 0.03 * Math.cos(a * 4);
      ring.push([Math.sin(a) * rx * crease, y, Math.cos(a) * rz * crease]);
    }
    hipRings.push(ring);
  }
  addMesh(chest, loft(hipRings, {closed: true, capBottom: true, capTop: true}), 'shorts');

  // Sculpted Oversized Boxy T-Shirt (smooth sloped shoulders + clean front/rear drape folds)
  const teeRings = [];
  const clothColors=[];
  const teeSegs = 18;
  const teeLevels = [
    {y:  0.036, rx: 0.132, rz: 0.104, hem: 0.0, crease: 0.0},
    {y: -0.008, rx: 0.164, rz: 0.130, hem: 1.0, crease: 0.9},
    {y:  0.056, rx: 0.172, rz: 0.136, hem: 0.7, crease: 1.0},
    {y:  0.140, rx: 0.162, rz: 0.128, hem: 0.3, crease: 0.85},
    {y:  0.245, rx: 0.158, rz: 0.122, hem: 0.1, crease: 0.50},
    {y:  0.340, rx: 0.164, rz: 0.118, hem: 0.0, crease: 0.20},
    {y:  0.402, rx: 0.146, rz: 0.104, hem: 0.0, crease: 0.05},
    {y:  0.436, rx: 0.104, rz: 0.088, hem: 0.0, crease: 0.0},
    {y:  0.452, rx: 0.078, rz: 0.072, hem: 0.0, crease: 0.0},
  ];
  for (const lv of teeLevels) {
    const ring = [];
    const frontTurn=Math.asin(THREE.MathUtils.clamp(3.8*lv.y-.58,-.7,.7));
    const backTurn=Math.asin(THREE.MathUtils.clamp(.69-3.6*lv.y,-.7,.7));
    for (let i = 0; i < teeSegs; i++) {
      const angle = (i / teeSegs) * Math.PI * 2;
      const front = Math.max(0,Math.cos(angle));
      const back = Math.max(0,-Math.cos(angle));
      const a=angle+lv.crease*(frontTurn*front**2-backTurn*back**2)*.78;
      const sx = Math.sin(a), cz = Math.cos(a);
      const sidePocketLift = lv.hem * 0.048 * Math.pow(Math.abs(sx), 1.5);
      const backDrape = lv.hem * (-0.024 * Math.max(0, -cz));
      const frontDrape = lv.hem * (-0.016 * Math.max(0, cz));
      const diagFold = lv.crease * 0.011 * Math.sin(a * 2 + lv.y * 8.5 + 0.5);
      const rearBag = Math.max(0, -cz) * (lv.hem * 0.026 + lv.crease * 0.014);
      const frontLine=sx+.58-3.8*lv.y;
      const backLine=sx-.69+3.6*lv.y;
      const frontFold=Math.max(0,1-Math.abs(frontLine)*1.9)*front;
      const backFold=Math.max(0,1-Math.abs(backLine)*1.9)*back;
      const x = sx * (lv.rx + diagFold * 0.45);
      const z = cz * lv.rz - rearBag + diagFold * 0.65 + lv.crease*(frontFold*.063-backFold*.066);
      const y = lv.y + lv.hem * (.046 * Math.sin(2*a+.65)-.023*cz) + sidePocketLift + backDrape + frontDrape;
      ring.push([x, y, z]);
      const frontReturn=front*Math.exp(-((frontLine+.39)**2)/.12);
      const backReturn=back*Math.exp(-((backLine-.40)**2)/.13);
      const underarm=Math.abs(sx)**4*THREE.MathUtils.smoothstep(lv.y,.10,.22)
        *(1-THREE.MathUtils.smoothstep(lv.y,.28,.39));
      const value=1-lv.crease*(.42*frontReturn+.46*backReturn)-.24*underarm;
      clothColors.push(value,value,value);
    }
    teeRings.push(ring);
  }
  const teeGeometry=loft(teeRings,{closed:true});
  teeGeometry.setAttribute('color',new THREE.Float32BufferAttribute(clothColors,3));
  const tee=addMesh(chest,teeGeometry,'shirt');
  tee.material=materials.shirt.clone();
  tee.material.vertexColors=true;

  // Ribbed crewneck collar band + sealed inner collar well (zero see-through hole when neck detaches!)
  const collarRings = [];
  for (const [y, rx, rz] of [
    [0.440, 0.088, 0.082],
    [0.456, 0.085, 0.079],
    [0.468, 0.070, 0.065],
    [0.456, 0.058, 0.054],
    [0.422, 0.054, 0.050],
  ]) {
    const ring = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      ring.push([Math.sin(a) * rx, y - 0.008 * Math.cos(a), Math.cos(a) * rz]);
    }
    collarRings.push(ring);
  }
  addMesh(chest, loft(collarRings, {closed: true, capBottom: true}), 'shirt');
  const collarWell = addMesh(chest, new THREE.CylinderGeometry(0.056, 0.056, 0.024, 12), 'shirtIn', 0, 0.436, 0);
  collarWell.castShadow = false;

  // The lower rings stay seated in the collar as the upper neck bends.
  const neckRings = [];
  for (const [y, r, z] of [
    [.428, .051, 0], [.458, .052, .001], [.489, .047, .004],
    [.524, .049, .004], [.552, .053, -.004], [.570, .045, -.009],
  ]) {
    const ring = [];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ring.push([Math.sin(a) * r, y, z + Math.cos(a) * r]);
    }
    neckRings.push(ring);
  }
  const neckGeometry = loft(neckRings, { capBottom: true, capTop: true }).translate(0, -.454, -.004);
  rig.skin(rig.neckPart, 'neck-skin', neckGeometry, materials.skin, (index, position) => {
    const bend = THREE.MathUtils.smoothstep(position.getY(index), -.013, .080);
    return [[rig.neckBase, 1 - bend], [rig.neck, bend]];
  });

  // ==================== SMOOTH DROPPED SHORT SLEEVES, BAGGY LONG SLEEVES & SCULPTED HANDS ====================
  for (const [name, arm] of Object.entries(rig.arms)) {
    const { side, part, anchor, shoulder, elbow, wrist } = arm;
    // Closed torso shoulder socket plug tucked cleanly under the tee shoulder slope
    const socketCap = addMesh(chest, new THREE.SphereGeometry(1, 10, 8), 'shirt', side * 0.106, 0.348, 0);
    socketCap.scale.set(0.044, 0.052, 0.054);

    // 1. Wide flared dropped short sleeve with smooth shoulder-ball skinning (zero pinching when raised!)
    const shAnchor = group(part);
    shAnchor.rotation.z = side * 0.30;
    shAnchor.rotation.y = side * 0.04;
    const ssRings = [];
    const sleeveSegments=12;
    const ssLevels = [
      [-0.145, 0.072, 0.074],
      [-0.184, 0.091, 0.088],
      [-0.192, 0.100, 0.097],
      [-0.118, 0.087, 0.089],
      [-0.046, 0.074, 0.080],
      [ 0.008, 0.056, 0.068],
      [ 0.032, 0.032, 0.046],
    ];
    for (const [y, rx, rz] of ssLevels) {
      const ring = [];
      for (let i = 0; i < sleeveSegments; i++) {
        const a = (i / sleeveSegments) * Math.PI * 2;
        const flare = 1 + 0.03 * Math.cos(a * 3);
        const drape=.012*THREE.MathUtils.smoothstep(-y,.04,.19)*Math.sin(a)*side;
        ring.push([Math.sin(a) * rx * flare, y+drape, Math.cos(a) * rz * flare]);
      }
      ssRings.push(ring);
    }
    const sleeve=loft(ssRings,{closed:true,capTop:true});
    const liningCount=2*sleeveSegments*6;
    sleeve.addGroup(0,liningCount,0);
    sleeve.addGroup(liningCount,sleeve.index.count-liningCount,1);
    rig.skin(shAnchor, name + '-shirt-sleeve', sleeve, [materials.shirtIn, materials.shirt], (index, position) => {
      // Follow shoulder smoothly across the cap so raising the arm never creates a sharp crease spike.
      const follow = 0.42 + 0.58 * (1 - THREE.MathUtils.smoothstep(position.getY(index), -.110, .035));
      return [[anchor, 1 - follow], [shoulder, follow]];
    });

    // 2. Twist-free baggy dark long-sleeve undershirt curving smoothly from inside short sleeve -> bloused forearm -> cuff!
    const armStations = [
      [side * 0.157, 0.315, -0.006, 0.046, 0.048, -0.05,  side * 0.20],
      [side * 0.168, 0.275, -0.008, 0.051, 0.053, -0.05,  side * 0.16],
      [side * 0.194, 0.205, -0.012, 0.059, 0.061,  0.04,  side * 0.10],
      [side * 0.206, 0.142,  0.002, 0.069, 0.073,  0.22, -side * 0.14], // bloused puff above wrist
      [side * 0.190, 0.094,  0.034, 0.061, 0.065,  0.46, -side * 0.34],
      [side * 0.166, 0.062,  0.058, 0.047, 0.049,  0.54, -side * 0.42], // gathered cuff top
      [side * 0.150, 0.038,  0.072, 0.036, 0.038,  0.56, -side * 0.44], // cuff rim
    ];
    const lsRings = [];
    const eRot = new THREE.Euler();
    const vTmp = new THREE.Vector3();
    for (let k = 0; k < armStations.length; k++) {
      const [cx, cy, cz, rx, rz, tx, tz] = armStations[k];
      eRot.set(tx, 0, tz);
      const ring = [];
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const station = k - 1;
        const wrinkle = 1 + (station === 2 || station === 3 ? .065 * Math.sin(a * 3 + station) : .02 * Math.cos(a * 2));
        vTmp.set(Math.sin(a) * rx * wrinkle, 0, Math.cos(a) * rz * wrinkle).applyEuler(eRot);
        ring.push([cx + vTmp.x, cy + vTmp.y, cz + vTmp.z]);
      }
      lsRings.push(ring);
    }
    const longSleeve = loft(lsRings, { capBottom: true, capTop: true, flip: true }).translate(-side * .109, -.386, 0);
    const sleeveWeights = [
      [[shoulder, 1]],
      [[shoulder, .94], [elbow, .06]],
      [[shoulder, .68], [elbow, .32]],
      [[shoulder, .28], [elbow, .72]],
      [[elbow, .92], [wrist, .08]],
      [[elbow, .55], [wrist, .45]],
      [[wrist, 1]],
    ];
    const ringSize = lsRings[0].length;
    rig.skin(part, name + '-long-sleeve', longSleeve, materials.sleeve, index => {
      const row = Math.floor(index / ringSize);
      if (row < sleeveWeights.length) return sleeveWeights[row];
      return index === ringSize * sleeveWeights.length ? sleeveWeights[0] : sleeveWeights.at(-1);
    });

    // 3. Sculpted stylized low-poly hand (wrist + tapered palm + 4 curled fingers + articulated thumb)
    //    Reads cleanly tucked into hip pocket in idle AND looks solid & crisp when raised/waving!
    const hand = group(wrist, 0, 0, 0);
    hand.name = name + '-hand';
    // Orient hand along the forearm/cuff exit axis (down-inward-forward toward pocket)
    hand.rotation.set(0.56, 0, -side * 0.44);
    // Wrist plug seated inside cuff rim (zero gap when bending wrist!)
    addMesh(hand, new THREE.CylinderGeometry(0.022, 0.024, 0.030, 8), 'hand', 0, 0.004, 0);
    // Tapered low-poly palm
    const palmRings = [
      [[0.018, -0.008, 0.014], [-0.018, -0.008, 0.014], [-0.018, -0.008, -0.013], [0.018, -0.008, -0.013]],
      [[0.024, -0.044, 0.014], [-0.024, -0.044, 0.014], [-0.022, -0.044, -0.012], [0.022, -0.044, -0.012]],
      [[0.022, -0.060, 0.011], [-0.022, -0.060, 0.011], [-0.020, -0.060, -0.010], [0.020, -0.060, -0.010]],
    ];
    addMesh(hand, loft(palmRings, { closed: true, capBottom: true, capTop: true, flip: true }), 'hand');
    // Four relaxed low-poly fingers (subtle curl toward palm)
    for (let f = 0; f < 4; f++) {
      const fx = (-0.015 + f * 0.010) * side;
      const flen = [0.034, 0.039, 0.036, 0.029][f];
      const fGeo = new THREE.BoxGeometry(0.009, flen, 0.011);
      const fm = addMesh(hand, fGeo, 'hand', fx, -0.060 - flen * 0.45, -0.003);
      fm.rotation.x = 0.24;
    }
    // Articulated angled thumb cleanly clearing cuff edge
    const thumbPivot = group(hand, -side * 0.022, -0.026, 0.009);
    thumbPivot.rotation.set(0.22, 0, -side * 0.48);
    addMesh(thumbPivot, new THREE.BoxGeometry(0.012, 0.028, 0.013), 'hand', 0, -0.012, 0);

    // Clean recessed slanted slash-pocket trim seated flush on shorts hip
    const pocketFrame = group(chest, side * 0.140, 0.008, 0.080);
    pocketFrame.rotation.set(0.22, side * 0.56, -side * 0.36);
    addMesh(pocketFrame, new THREE.BoxGeometry(0.008, 0.062, 0.010), 'shirtIn', 0.0, -0.004, 0.002);
  }

  // ==================== HEAD, EARS, GLOWING EYES, SPIKY HAIR & BACKWARD CAP ====================
  const head = rig.head;
  head.scale.set(.815,.814,.825);

  // Stylized low-poly head (rounded cranium, crisp jaw taper)
  const faceGeo = new THREE.SphereGeometry(1, 16, 12);
  const fPos = faceGeo.attributes.position;
  for (let i = 0; i < fPos.count; i++) {
    let x = fPos.getX(i), y = fPos.getY(i), z = fPos.getZ(i);
    const jaw = THREE.MathUtils.smoothstep(-y, 0.10, 0.95);
    const front=Math.max(0,z);
    const cheek=Math.exp(-((Math.abs(x)-.55)**2/.08+(y+.12)**2/.10));
    const socket=Math.exp(-((Math.abs(x)-.36)**2/.04+(y-.09)**2/.025));
    z+=front*(.064*cheek-.025*socket+.052*Math.exp(-(x*x/.035+(y+.04)**2/.075)));
    x *= 0.165 * (1 - 0.18 * jaw);
    y = 0.155 + y * 0.170 + 0.024 * jaw;
    z = 0.012 + z * 0.158 * (1 - 0.08 * jaw) + 0.022 * jaw * Math.max(0, z);
    fPos.setXYZ(i, x, y, z);
  }
  faceGeo.computeVertexNormals();
  const face=addMesh(rig.face, faceGeo, 'skin');
  const eyeRay=new THREE.Raycaster();

  for (const side of [-1, 1]) {
    const ear = addMesh(rig.face, new THREE.SphereGeometry(1, 10, 8), 'skin', side * 0.158, 0.130, -0.008);
    ear.scale.set(0.032, 0.048, 0.030);
    ear.rotation.set(0, -side * 0.25, -side * 0.15);

    const eye = addMesh(rig.face, new THREE.SphereGeometry(1, 12, 8), 'eye', side * 0.058, 0.146, 0.164);
    eye.scale.set(0.016, 0.028, 0.007);
    // Raycast in head-local space before posing the rig.
    eyeRay.set(new THREE.Vector3(eye.position.x,eye.position.y,.4),new THREE.Vector3(0,0,-1));
    const contact=eyeRay.intersectObject(face,false)[0];
    eye.position.copy(contact.point).addScaledVector(contact.face.normal,.002);
    eye.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),contact.face.normal);
    eye.castShadow = false;
  }

  // Full under-cap hair dome (fills the snapback cutout completely with zero gap)
  const hairBase = addMesh(head, new THREE.SphereGeometry(1, 16, 12), 'hair', 0, 0.222, -0.010);
  hairBase.scale.set(0.182, 0.168, 0.174);

  // Expressive spiky stylized hair tufts framing brow, cheeks, and nape
  const spikes = [
    // Crisp layered forehead bangs draping slightly above the glowing eyes
    {pos: [-0.034, 0.256,  0.134], len: 0.138, w: 0.048, t: 0.030, bendX: -0.036, bendZ:  0.055, rot: [0.24, -0.10, -0.14]},
    {pos: [ 0.044, 0.254,  0.130], len: 0.136, w: 0.046, t: 0.028, bendX:  0.038, bendZ:  0.052, rot: [0.22,  0.20,  0.22]},
    {pos: [-0.098, 0.244,  0.106], len: 0.140, w: 0.044, t: 0.028, bendX: -0.052, bendZ:  0.042, rot: [0.16, -0.42, -0.36]},
    {pos: [ 0.104, 0.240,  0.100], len: 0.138, w: 0.044, t: 0.028, bendX:  0.052, bendZ:  0.038, rot: [0.16,  0.44,  0.36]},
    {pos: [ 0.006, 0.264,  0.142], len: 0.118, w: 0.038, t: 0.024, bendX:  0.012, bendZ:  0.048, rot: [0.26,  0.05,  0.05]},
    // The shorter tips tuck under the main bangs and finish above the eyes.
    {pos: [-0.116, 0.242, 0.105], len: 0.092, w: 0.029, t: 0.025, bendX: -0.044, bendZ: 0.047, rot: [0.14,-0.34,-0.48]},
    {pos: [ 0.122, 0.237, 0.095], len: 0.090, w: 0.028, t: 0.024, bendX:  0.047, bendZ: 0.034, rot: [0.16, 0.37, 0.48]},
    // Downward-sweeping side tufts framing the ears/cheeks (not sticking straight out)
    {pos: [-0.144, 0.214,  0.048], len: 0.138, w: 0.042, t: 0.028, bendX: -0.048, bendZ:  0.018, rot: [0.08, -0.78, -0.32]},
    {pos: [ 0.144, 0.212,  0.046], len: 0.136, w: 0.042, t: 0.028, bendX:  0.048, bendZ:  0.018, rot: [0.08,  0.78,  0.32]},
    {pos: [-0.148, 0.180, -0.024], len: 0.126, w: 0.040, t: 0.026, bendX: -0.042, bendZ: -0.024, rot: [-0.12, -1.25, -0.26]},
    {pos: [ 0.148, 0.180, -0.024], len: 0.124, w: 0.040, t: 0.026, bendX:  0.042, bendZ: -0.024, rot: [-0.12,  1.25,  0.26]},
    // Nape spiky flicks peeking cleanly under the rear cap brim
    {pos: [-0.094, 0.162, -0.114], len: 0.132, w: 0.042, t: 0.026, bendX: -0.038, bendZ: -0.058, rot: [-0.34, -2.2, -0.24]},
    {pos: [ 0.094, 0.162, -0.114], len: 0.130, w: 0.042, t: 0.026, bendX:  0.038, bendZ: -0.058, rot: [-0.34,  2.2,  0.24]},
    {pos: [-0.036, 0.154, -0.130], len: 0.130, w: 0.040, t: 0.025, bendX: -0.018, bendZ: -0.062, rot: [-0.38, -2.8, -0.14]},
    {pos: [ 0.038, 0.154, -0.130], len: 0.128, w: 0.040, t: 0.025, bendX:  0.018, bendZ: -0.062, rot: [-0.38,  2.8,  0.14]},
    {pos: [ 0.000, 0.140, -0.134], len: 0.112, w: 0.036, t: 0.024, bendX:  0.000, bendZ: -0.052, rot: [-0.34,  Math.PI, 0]},
  ];
  for (const s of spikes) {
    const geo = hairSpike(s.len, s.w, s.t, {bendX: s.bendX, bendZ: s.bendZ});
    // Fold each broad forelock into a swept ridge and a narrower return plane.
    const pos=geo.attributes.position;
    for(let row=0;row<=5;row++){
      const t=row/5, i=row*4;
      pos.setX(i,pos.getX(i)+s.w*.29*Math.sin(Math.PI*t));
      pos.setZ(i,pos.getZ(i)+s.t*.44*Math.sin(Math.PI*t));
    }
    geo.computeVertexNormals();
    const lit=s.pos[2]>.07 && (s.pos[0]<-.02 || s.pos[0]>.08);
    const m = addMesh(head, geo, lit ? 'hairLight' : 'hair', ...s.pos);
    m.rotation.set(...s.rot);
  }

  // Backward Snapback Cap sitting snugly on the hair dome
  const hat = group(head, 0, 0.222, -0.010);
  hat.rotation.set(-0.37, .38, 0.13);

  addMesh(hat, buildCapCrown(), 'cap');
  // Hair immediately behind the adjustment opening follows the cap's tilt.
  const backing=addMesh(hat,new THREE.SphereGeometry(1,24,14),'hair',0,.012,-.002);
  backing.scale.set(.186,.149,.184);
  addMesh(hat, buildCapVisor(), 'cap');

  // 6-panel seam ridges converging at top button
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
    const pts = [];
    for(let r=0;r<=7;r++)pts.push(crownPoint(a,r/7));
    const seam=new THREE.CurvePath();
    for(let i=1;i<pts.length;i++)seam.add(new THREE.LineCurve3(pts[i-1],pts[i]));
    addMesh(hat,new THREE.TubeGeometry(seam,14,.0028,4,false),'capDark');
  }
  const capBtn = addMesh(hat, new THREE.CylinderGeometry(0.017, 0.020, 0.011, 8), 'capDark', 0, 0.175, 0);
  capBtn.castShadow = false;

  // Lower cap sweatband trim + rectangular side tabs
  const bandPts = [];
  for (let i = 0; i <= 18; i++) {
    const a = THREE.MathUtils.lerp(0.41, Math.PI * 2 - 0.41, i / 18);
    bandPts.push(new THREE.Vector3(Math.sin(a) * 0.188, 0.010, Math.cos(a) * 0.182));
  }
  addMesh(hat, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bandPts), 22, 0.007, 5, false), 'capDark');
  for (const s of [-1, 1]) {
    const tab = addMesh(hat, new THREE.BoxGeometry(0.012, 0.028, 0.044), 'capDark', s * 0.187, 0.024, 0.012);
    tab.rotation.y = s * 0.06;
  }

  // Arched front snapback cutout border
  const archPts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const a = THREE.MathUtils.lerp(-0.42, 0.42, t);
    const phi = Math.cos((Math.abs(a) / 0.42) * (Math.PI / 2)) * 0.34;
    const rx = 0.188 * Math.cos(phi);
    const rz = 0.182 * Math.cos(phi);
    const y = 0.005 + 0.168 * Math.pow(Math.sin(phi), 0.88);
    archPts.push(new THREE.Vector3(Math.sin(a) * rx, y, Math.cos(a) * rz));
  }
  addMesh(hat, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(archPts), 12, 0.006, 5, false), 'capDark');

  // Curved notched snapback strap + 5 snap studs
  const strapRings = [];
  for (let i = 0; i <= 10; i++) {
    const angle = THREE.MathUtils.lerp(-0.44, 0.44, i / 10);
    strapRings.push([[0.003,0.178],[0.027,0.178],[0.027,0.187],[0.003,0.187]].map(([y,r])=>
      [Math.sin(angle)*(r+0.006),y,Math.cos(angle)*r]));
  }
  addMesh(hat,loft(strapRings,{closed:true,capBottom:true,capTop:true}),'band');
  for (const frac of [-0.28, -0.14, 0, 0.14, 0.28]) {
    const hole = addMesh(hat, new THREE.CylinderGeometry(0.0042, 0.0042, 0.012, 6), 'hair',
      Math.sin(frac) * 0.190, 0.015, Math.cos(frac) * 0.188);
    hole.rotation.set(Math.PI / 2, 0, -frac);
  }

  rig.bind();
  rig.update(0);

  return {
    root,
    head,
    rig,
    update(time) {
      torso.rotation.x = 0.035;
      torso.rotation.y = .22;
      torso.rotation.z = -.024 + 0.014 * Math.sin(time * 1.7);
      rig.update(time);
    },
  };
}
