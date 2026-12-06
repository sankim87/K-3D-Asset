// I · 골목의 아이 (Blender full-body rigged GLB). +Z is forward, feet rest strictly at y = 0.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createSkaterRig, SKATER_POSES } from './skater-rig.js';

export { SKATER_POSES };

export async function createSkater({
  url = new URL('./skater.glb', import.meta.url).href,
  height = 1.54,
  defaultPose = 'pocket',
} = {}) {
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(url);

  const root = new THREE.Group();
  root.name = 'alley-skater';
  root.scale.setScalar(height / 1.54);

  const rigScene = gltf.scene;
  rigScene.name = 'skater-rig-scene';
  root.add(rigScene);

  const bones = {};
  let bodyMesh = null;
  let faceMesh = null;
  let headMesh = null;

  rigScene.traverse(obj => {
    if (obj.isBone) {
      bones[obj.name] = obj;
    }
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = false;
      if (obj.isSkinnedMesh) {
        // Rest-pose bounds are too small when arms raise high, crouching, or detaching limbs.
        obj.frustumCulled = false;
      }
      // Enforce crisp low-poly flat shading on clothing/body while keeping glowing eyes smooth.
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (!m) continue;
        if (m.name === 'Mat_Eye') {
          m.flatShading = false;
          m.roughness = 0.35;
        } else {
          m.flatShading = true;
          m.roughness = Math.max(m.roughness ?? 0.9, 0.88);
          m.metalness = 0.0;
        }
        m.needsUpdate = true;
      }
    }
    if (obj.name === 'Skater_Body') bodyMesh = obj;
    if (obj.name === 'Skater_Face') faceMesh = obj;
    if (obj.name === 'Skater_Head') headMesh = obj;
  });

  // Fallback mesh lookup in case GLTFLoader grouped multi-material primitives under a parent node
  const findFirstSkinned = node => {
    if (!node) return null;
    if (node.isSkinnedMesh) return node;
    let found = null;
    node.traverse(c => { if (!found && c.isSkinnedMesh) found = c; });
    return found;
  };
  const bodySkinned = findFirstSkinned(bodyMesh) ?? findFirstSkinned(rigScene);

  const rig = createSkaterRig(root, {
    rigScene,
    bones,
    faceMesh,
    headMesh,
    bodyMesh: bodySkinned,
    bodyRoot: bodyMesh ?? rigScene,
    defaultPose,
  });

  return {
    root,
    rig,
    height,
    update(time) {
      rig.update(time);
    },
  };
}
