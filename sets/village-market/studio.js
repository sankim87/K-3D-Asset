import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

export function lightStudio(scene, renderer) {
  const room = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.50;
  room.dispose();
  pmrem.dispose();

  const fill = new THREE.HemisphereLight(0xd8ecff, 0x9e8868, 1.38);
  const key = new THREE.DirectionalLight(0xfff0d4, 2.35);
  key.position.set(-10, 16, 12);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.normalBias = 0.008;
  key.shadow.bias = -0.00018;
  key.shadow.radius = 3.0;
  key.shadow.blurSamples = 8;

  const bounce = new THREE.DirectionalLight(0xffe7cd, 0.36);
  bounce.position.set(6, 3.2, 8);

  const rim = new THREE.DirectionalLight(0xfff3de, 0.68);
  rim.position.set(11, 8, -12);

  scene.add(fill, key, key.target, bounce, rim);

  function setMood(isSunset) {
    if (isSunset) {
      scene.environmentIntensity = 0.36;
      fill.color.setHex(0xffb578);
      fill.groundColor.setHex(0x4d3b3c);
      fill.intensity = 1.18;
      key.color.setHex(0xff9447);
      key.intensity = 2.48;
      key.position.set(-14, 7.2, 11);
      bounce.color.setHex(0xffb16e);
      bounce.intensity = 0.32;
      rim.color.setHex(0xff863b);
      rim.intensity = 0.92;
    } else {
      scene.environmentIntensity = 0.50;
      fill.color.setHex(0xd8ecff);
      fill.groundColor.setHex(0x9e8868);
      fill.intensity = 1.38;
      key.color.setHex(0xfff0d4);
      key.intensity = 2.35;
      key.position.set(-10, 16, 12);
      bounce.color.setHex(0xffe7cd);
      bounce.intensity = 0.36;
      rim.color.setHex(0xfff3de);
      rim.intensity = 0.68;
    }
  }

  return {
    key,
    fill,
    bounce,
    rim,
    setMood,
    dispose() {
      scene.environment = null;
      environment.dispose();
      key.dispose();
      bounce.dispose();
      rim.dispose();
      scene.remove(fill, key, key.target, bounce, rim);
    }
  };
}

export const referenceAngles = {
  'grandma-house': [24, 17],
  'stone-gate': [16, 15],
  'village-pump': [22, 18],
  'general-store': [24, 16],
  'video-rental': [16, 9],
  'barbershop': [22, 16],
  'rice-mill': [-26, 18],
  'market-stall': [24, 18],
  'market-arch': [18, 13],
  'bus-stop': [22, 16]
};

export function cameraDirection(id) {
  const [a, b] = (referenceAngles[id] || [22, 16]).map(THREE.MathUtils.degToRad);
  return new THREE.Vector3(
    Math.sin(a) * Math.cos(b),
    Math.sin(b),
    Math.cos(a) * Math.cos(b)
  );
}

// Integrate a top-down height field into a contact shadow matching Set 01.
export function makeContactShadow(root) {
  root.updateMatrixWorld(true);
  const box = new THREE.Box3();
  const vec = new THREE.Vector3();
  const pieces = [];
  root.traverseVisible(o => {
    if (!o.isMesh || (o.material.transparent && o.material.opacity < 0.4)) return;
    const pts = o.geometry.attributes.position;
    const world = new Float32Array(pts.count * 3);
    for (let i = 0; i < pts.count; i++) {
      vec.fromBufferAttribute(pts, i).applyMatrix4(o.matrixWorld);
      box.expandByPoint(vec);
      vec.toArray(world, i * 3);
    }
    pieces.push([world, o.geometry.index?.array]);
  });

  const sz = box.getSize(new THREE.Vector3());
  const ctr = box.getCenter(new THREE.Vector3());
  const span = Math.max(sz.x, sz.z, sz.y * 0.48) * 1.48;
  const n = 192;
  const depth = new Float32Array(n * n).fill(Infinity);

  for (const [world, index] of pieces) {
    const count = index?.length ?? world.length / 3;
    for (let i = 0; i < count; i += 3) {
      const pts = [0, 1, 2].map(k => {
        const j = 3 * (index ? index[i + k] : i + k);
        return [
          ((world[j] - ctr.x) / span) * n + n / 2,
          ((world[j + 2] - ctr.z) / span) * n + n / 2,
          world[j + 1] - box.min.y
        ];
      });
      const [[ax, ay, az], [bx, by, bz], [cx, cy, cz]] = pts;
      const det = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
      if (Math.abs(det) < 1e-6) continue;
      for (let y = Math.max(0, Math.floor(Math.min(ay, by, cy))); y <= Math.min(n - 1, Math.ceil(Math.max(ay, by, cy))); y++) {
        for (let x = Math.max(0, Math.floor(Math.min(ax, bx, cx))); x <= Math.min(n - 1, Math.ceil(Math.max(ax, bx, cx))); x++) {
          const l = ((by - cy) * (x + 0.5 - cx) + (cx - bx) * (y + 0.5 - cy)) / det;
          const m = ((cy - ay) * (x + 0.5 - cx) + (ax - cx) * (y + 0.5 - cy)) / det;
          if (l < 0 || m < 0 || l + m > 1) continue;
          const k = y * n + x;
          depth[k] = Math.min(depth[k], az * l + bz * m + cz * (1 - l - m));
        }
      }
    }
  }

  const create = () => {
    const c = document.createElement('canvas');
    c.width = c.height = n;
    return c;
  };
  const layer = create();
  const final = create();
  const ctx = layer.getContext('2d');
  const out = final.getContext('2d');
  for (const [height, opacity, blur] of [[0.035, 0.33, 1.65], [0.15, 0.24, 4.2], [0.40, 0.15, 7.3], [1, 0.08, 10.5]]) {
    const image = ctx.createImageData(n, n);
    for (let i = 0; i < depth.length; i++) {
      const a = Math.max(0, 1 - depth[i] / (span * height));
      image.data[i * 4 + 3] = 255 * opacity * a;
    }
    ctx.putImageData(image, 0, 0);
    out.filter = 'blur(' + blur + 'px)';
    out.drawImage(layer, 0, 0);
  }

  const tex = new THREE.CanvasTexture(final);
  const material = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false });
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(span, span), material);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(ctr.x, box.min.y - 0.0004, ctr.z);
  return {
    mesh: shadow,
    dispose() {
      shadow.removeFromParent();
      shadow.geometry.dispose();
      material.dispose();
      tex.dispose();
    }
  };
}

// Exploded view: top-level parts spread out from the prop's centre and nested parts
// spread inside their parent. Each top-level part is then lifted so its lowest visible
// vertex never sinks below the floor (y = 0), so nothing disappears under the ground.
const explodeVertex = new THREE.Vector3();
function lowestVisibleY(object) {
  let lowest = Infinity;
  object.traverseVisible(o => {
    if (!o.isMesh) return;
    const positions = o.geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      lowest = Math.min(lowest, explodeVertex.fromBufferAttribute(positions, i).applyMatrix4(o.matrixWorld).y);
    }
  });
  return lowest;
}
export function explodeParts(root, outer, inner, floor = 0) {
  root.updateMatrixWorld(true);
  const stage = root.children[0];
  if (!stage) return;
  // The centre is measured in world space but part positions live in the stage's space.
  const center = stage.worldToLocal(new THREE.Box3().setFromObject(root).getCenter(new THREE.Vector3()));
  stage.traverse(g => {
    if (!g.isGroup || g === stage) return;
    if (g.parent === stage) g.position.sub(center).multiplyScalar(outer).add(center);
    else g.position.multiplyScalar(inner);
  });
  stage.updateMatrixWorld(true);
  const scaleY = stage.getWorldScale(explodeVertex).y || 1;
  for (const g of stage.children) {
    if (!g.isGroup || !g.visible) continue;
    const lowest = lowestVisibleY(g);
    if (lowest < floor) {
      g.position.y += (floor - lowest) / scaleY;
      g.updateMatrixWorld(true);
    }
  }
}
