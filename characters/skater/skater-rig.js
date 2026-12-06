import * as THREE from 'three';

// Degrees relative to the relaxed A-pose rest skeleton. Left (+X) and right (-X) are the character's sides.
export const SKATER_POSE_LIMITS = Object.freeze({
  // Upper body (backwards-compatible channel names with expanded anatomical range)
  torsoPitch: [-28, 48],
  torsoYaw: [-36, 36],
  torsoRoll: [-22, 22],
  neckPitch: [-24, 28],
  headPitch: [-30, 45],
  headYaw: [-55, 55],
  headRoll: [-24, 24],
  leftShoulderRaise: [-15, 148],
  rightShoulderRaise: [-15, 148],
  leftShoulderPitch: [-65, 135],
  rightShoulderPitch: [-65, 135],
  leftShoulderYaw: [-95, 120],
  rightShoulderYaw: [-95, 120],
  leftElbowBend: [0, 135],
  rightElbowBend: [0, 135],
  leftWristPitch: [-55, 55],
  rightWristPitch: [-55, 55],
  // Lower body & stance channels for everyday poses (walk, crouch, balance, pocket stance)
  hipYaw: [-35, 35],
  hipRoll: [-18, 18],
  leftHipPitch: [-45, 118],
  rightHipPitch: [-45, 118],
  leftHipSpread: [-14, 36],
  rightHipSpread: [-14, 36],
  leftHipYaw: [-35, 35],
  rightHipYaw: [-35, 35],
  leftKneeBend: [0, 138],
  rightKneeBend: [0, 138],
  leftAnklePitch: [-38, 45],
  rightAnklePitch: [-38, 45],
  leftAnkleRoll: [-24, 24],
  rightAnkleRoll: [-24, 24],
});

const POCKET_STANCE = Object.freeze({
  torsoPitch: 1,
  torsoYaw: 0,
  torsoRoll: 0,
  neckPitch: 1,
  headPitch: 1,
  headYaw: 0,
  headRoll: 0,
  leftShoulderRaise: -2,
  rightShoulderRaise: -2,
  leftShoulderPitch: -4,
  rightShoulderPitch: -4,
  leftShoulderYaw: -29,
  rightShoulderYaw: -29,
  leftElbowBend: 31,
  rightElbowBend: 31,
  leftWristPitch: 26,
  rightWristPitch: 26,
  hipYaw: 0,
  leftHipPitch: 4,
  rightHipPitch: -2,
  leftHipSpread: 4,
  rightHipSpread: 3,
  leftHipYaw: 12,
  rightHipYaw: 10,
  leftKneeBend: 4,
  rightKneeBend: 2,
  leftAnklePitch: 0,
  rightAnklePitch: 3,
  leftAnkleRoll: 4,
  rightAnkleRoll: 3,
});

// Named pose presets matching skater-I.webp (pocket/idle) and references/skater-poses-concept.webp.
export const SKATER_POSES = Object.freeze({
  idle: POCKET_STANCE,
  pocket: POCKET_STANCE,
  relaxed: Object.freeze({
    torsoPitch: 1,
    headPitch: 1,
    headYaw: 0,
    headRoll: 0,
    leftShoulderRaise: 8,
    rightShoulderRaise: 8,
    leftShoulderPitch: 3,
    rightShoulderPitch: 3,
    leftElbowBend: 8,
    rightElbowBend: 8,
    leftWristPitch: -4,
    rightWristPitch: -4,
    leftHipSpread: 3,
    rightHipSpread: 3,
    leftHipYaw: 10,
    rightHipYaw: 10,
    leftAnkleRoll: 3,
    rightAnkleRoll: 3,
  }),
  walk: Object.freeze({
    torsoPitch: 6,
    torsoYaw: -10,
    torsoRoll: 2,
    headYaw: 8,
    headPitch: 2,
    leftShoulderRaise: 6,
    rightShoulderRaise: 6,
    leftShoulderPitch: -24,
    rightShoulderPitch: 28,
    leftElbowBend: 18,
    rightElbowBend: 26,
    leftWristPitch: -8,
    rightWristPitch: -6,
    hipYaw: 8,
    leftHipPitch: 28,
    rightHipPitch: -22,
    leftHipSpread: 2,
    rightHipSpread: 2,
    leftHipYaw: 4,
    rightHipYaw: 4,
    leftKneeBend: 10,
    rightKneeBend: 24,
    leftAnklePitch: 16,
    rightAnklePitch: -18,
  }),
  wave: Object.freeze({
    torsoRoll: -5,
    torsoYaw: 6,
    headYaw: -10,
    headRoll: -5,
    headPitch: -3,
    leftShoulderRaise: 134,
    leftShoulderPitch: 12,
    leftShoulderYaw: 78,
    leftElbowBend: 10,
    leftWristPitch: -6,
    rightShoulderRaise: 5,
    rightShoulderPitch: -2,
    rightElbowBend: 10,
    rightWristPitch: -4,
    leftHipSpread: 4,
    rightHipSpread: 4,
    leftHipYaw: 10,
    rightHipYaw: 8,
    leftAnkleRoll: 4,
    rightAnkleRoll: 4,
  }),
  crouch: Object.freeze({
    torsoPitch: 34,
    neckPitch: -14,
    headPitch: -20,
    headYaw: -6,
    leftShoulderRaise: 6,
    rightShoulderRaise: 10,
    leftShoulderPitch: 56,
    rightShoulderPitch: 68,
    leftShoulderYaw: -26,
    rightShoulderYaw: -16,
    leftElbowBend: 62,
    rightElbowBend: 14,
    leftWristPitch: 22,
    rightWristPitch: 10,
    leftHipPitch: 96,
    rightHipPitch: 96,
    leftHipSpread: 24,
    rightHipSpread: 24,
    leftHipYaw: 18,
    rightHipYaw: 18,
    leftKneeBend: 118,
    rightKneeBend: 118,
    leftAnklePitch: 22,
    rightAnklePitch: 22,
    leftAnkleRoll: 12,
    rightAnkleRoll: 12,
  }),
  behindHead: Object.freeze({
    torsoPitch: -2,
    headPitch: 3,
    headYaw: -3,
    leftShoulderRaise: 140,
    rightShoulderRaise: 140,
    leftShoulderPitch: 12,
    rightShoulderPitch: 12,
    leftShoulderYaw: 96,
    rightShoulderYaw: 96,
    leftElbowBend: 126,
    rightElbowBend: 126,
    leftWristPitch: 12,
    rightWristPitch: 12,
    leftHipSpread: 4,
    rightHipSpread: 4,
    leftHipYaw: 10,
    rightHipYaw: 10,
    leftAnkleRoll: 4,
    rightAnkleRoll: 4,
  }),
  balance: Object.freeze({
    torsoPitch: 14,
    torsoRoll: -2,
    neckPitch: -6,
    headPitch: -6,
    headYaw: -4,
    leftShoulderRaise: 74,
    rightShoulderRaise: 74,
    leftShoulderPitch: 6,
    rightShoulderPitch: 6,
    leftElbowBend: 10,
    rightElbowBend: 10,
    leftWristPitch: -14,
    rightWristPitch: -14,
    leftHipPitch: 32,
    rightHipPitch: 32,
    leftHipSpread: 22,
    rightHipSpread: 22,
    leftHipYaw: 16,
    rightHipYaw: 16,
    leftKneeBend: 44,
    rightKneeBend: 44,
    leftAnklePitch: 12,
    rightAnklePitch: 12,
    leftAnkleRoll: 20,
    rightAnkleRoll: 20,
  }),
  bow: Object.freeze({
    torsoPitch: 16,
    neckPitch: 16,
    headPitch: 32,
    leftShoulderRaise: -2,
    rightShoulderRaise: -2,
    leftShoulderPitch: 8,
    rightShoulderPitch: 8,
    leftElbowBend: 16,
    rightElbowBend: 16,
    leftHipSpread: 3,
    rightHipSpread: 3,
    leftHipYaw: 8,
    rightHipYaw: 8,
  }),
  raise: Object.freeze({
    torsoPitch: -2,
    headPitch: -6,
    leftShoulderRaise: 76,
    rightShoulderRaise: 76,
    leftShoulderPitch: 14,
    rightShoulderPitch: 14,
    leftElbowBend: 14,
    rightElbowBend: 14,
    leftHipSpread: 4,
    rightHipSpread: 4,
    leftHipYaw: 10,
    rightHipYaw: 10,
  }),
  bend: Object.freeze({
    leftShoulderRaise: 34,
    rightShoulderRaise: 34,
    leftShoulderPitch: 24,
    rightShoulderPitch: 24,
    leftElbowBend: 82,
    rightElbowBend: 82,
    leftWristPitch: 12,
    rightWristPitch: 12,
    leftHipSpread: 4,
    rightHipSpread: 4,
    leftHipYaw: 10,
    rightHipYaw: 10,
  }),
  look: Object.freeze({
    torsoYaw: 18,
    headYaw: 34,
    headPitch: -8,
    leftShoulderRaise: 14,
    leftElbowBend: 24,
    rightShoulderPitch: -18,
    rightShoulderYaw: -40,
    rightElbowBend: 58,
    leftHipSpread: 4,
    rightHipSpread: 3,
    leftHipYaw: 12,
    rightHipYaw: 8,
  }),
});

export function createSkaterRig(root, { rigScene, bones, faceMesh, headMesh, bodyMesh, bodyRoot, defaultPose = 'pocket' }) {
  const joints = { ...bones };
  const sockets = new Map();
  const detachedRoot = new THREE.Group();
  detachedRoot.name = 'skater-detached-parts';
  root.add(detachedRoot);

  // Record exact GLTF rest transforms BEFORE wrapping sockets so character-space deltas stay twist-free.
  root.updateMatrixWorld(true);
  const rootQuatInv = root.getWorldQuaternion(new THREE.Quaternion()).invert();
  const restLocalQuat = {};
  const restLocalPos = {};
  const parentWorldRest = {};
  const parentWorldRestInv = {};
  const worldRestQuat = {};

  for (const [name, bone] of Object.entries(joints)) {
    restLocalQuat[name] = bone.quaternion.clone();
    restLocalPos[name] = bone.position.clone();
    const wq = bone.getWorldQuaternion(new THREE.Quaternion()).premultiply(rootQuatInv);
    worldRestQuat[name] = wq;
    const pwq = bone.parent
      ? bone.parent.getWorldQuaternion(new THREE.Quaternion()).premultiply(rootQuatInv)
      : new THREE.Quaternion();
    parentWorldRest[name] = pwq;
    parentWorldRestInv[name] = pwq.clone().invert();
  }

  // Extract sole contact sample points across ALL bodyMesh primitives in leftAnkle / rightAnkle local space.
  const soleSamples = [];
  const sampleRoot = bodyRoot ?? bodyMesh ?? rigScene;
  if (sampleRoot && joints.leftAnkle && joints.rightAnkle) {
    const tmpV = new THREE.Vector3();
    const minBySide = { left: [], right: [] };
    sampleRoot.traverse(obj => {
      if (!obj.isMesh) return;
      const posAttr = obj.geometry.getAttribute('position');
      if (!posAttr) return;
      for (let i = 0; i < posAttr.count; i++) {
        tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(obj.matrixWorld);
        if (tmpV.y <= 0.014) {
          const sideKey = tmpV.x >= 0 ? 'left' : 'right';
          minBySide[sideKey].push(tmpV.clone());
        }
      }
    });
    for (const [sideKey, bone] of [['left', joints.leftAnkle], ['right', joints.rightAnkle]]) {
      const pts = minBySide[sideKey];
      if (!pts.length) continue;
      let minZ = pts[0], maxZ = pts[0], minX = pts[0], maxX = pts[0], minY = pts[0];
      for (const p of pts) {
        if (p.z < minZ.z) minZ = p;
        if (p.z > maxZ.z) maxZ = p;
        if (p.x < minX.x) minX = p;
        if (p.x > maxX.x) maxX = p;
        if (p.y < minY.y) minY = p;
      }
      const invAnkle = bone.matrixWorld.clone().invert();
      for (const p of [minZ, maxZ, minX, maxX, minY]) {
        soleSamples.push({ bone, local: p.clone().applyMatrix4(invAnkle) });
      }
    }
  }

  // Wrap bone subtrees into detachable sockets without altering world rest transforms (preserves boneInverses!).
  function wrapBoneSocket(bone, name, offset) {
    const parent = bone.parent;
    const mount = new THREE.Group();
    mount.name = name + '-socket';
    mount.position.copy(bone.position);
    parent.add(mount);
    const part = new THREE.Group();
    part.name = name + '-assembly';
    mount.add(part);
    bone.position.set(0, 0, 0);
    part.add(bone);
    sockets.set(name, { mount, part, offset: new THREE.Vector3(...offset) });
    return part;
  }

  wrapBoneSocket(joints.neckBase, 'neck', [0, 0.235, 0.02]);
  wrapBoneSocket(joints.head, 'head', [0.36, 0.15, 0]);
  wrapBoneSocket(joints.leftShoulderBase, 'leftArm', [0.36, 0.02, 0]);
  wrapBoneSocket(joints.rightShoulderBase, 'rightArm', [-0.36, 0.02, 0]);

  // Mount head hair/cap and detachable face under joints.head in upright character-aligned head-local space.
  const headFrame = new THREE.Group();
  headFrame.name = 'head-frame';
  headFrame.quaternion.copy(worldRestQuat.head).invert();
  joints.head.add(headFrame);

  if (headMesh) {
    headMesh.position.set(0, 0, 0);
    headMesh.rotation.set(0, 0, 0);
    headFrame.add(headMesh);
  }
  const faceMount = new THREE.Group();
  faceMount.name = 'face-socket';
  headFrame.add(faceMount);
  const facePart = new THREE.Group();
  facePart.name = 'face-assembly';
  faceMount.add(facePart);
  if (faceMesh) {
    faceMesh.position.set(0, 0, 0);
    faceMesh.rotation.set(0, 0, 0);
    facePart.add(faceMesh);
  }
  sockets.set('face', { mount: faceMount, part: facePart, offset: new THREE.Vector3(-0.35, 0.15, 0.06) });

  const zeroPose = Object.fromEntries(Object.keys(SKATER_POSE_LIMITS).map(k => [k, 0]));
  const initialPose = { ...zeroPose, ...(SKATER_POSES[defaultPose] ?? {}) };
  const target = { ...initialPose };
  const current = { ...initialPose };
  let lastTime;

  const _euler = new THREE.Euler();
  const _qChar = new THREE.Quaternion();
  const _qParent = new THREE.Quaternion();
  const _vTmp = new THREE.Vector3();
  const _rootInv = new THREE.Matrix4();

  function setBoneCharDelta(name, rx, ry, rz, order = 'XYZ') {
    const bone = joints[name];
    if (!bone) return;
    _euler.set(rx, ry, rz, order);
    _qChar.setFromEuler(_euler);
    _qParent.copy(parentWorldRestInv[name]).multiply(_qChar).multiply(parentWorldRest[name]);
    bone.quaternion.copy(_qParent).multiply(restLocalQuat[name]);
  }

  function applyPose(time = 0) {
    const r = THREE.MathUtils.degToRad;
    const breathe = time === 0 ? 0 : Math.sin(time * 1.45);
    const headDrift = time === 0 ? 0 : Math.sin(time * 0.9);

    if (joints.hips) {
      joints.hips.position.copy(restLocalPos.hips);
      setBoneCharDelta('hips', 0, r(current.hipYaw), r(current.hipRoll), 'YXZ');
    }

    const tp = r(current.torsoPitch) + 0.008 * breathe;
    const ty = r(current.torsoYaw);
    const tr = r(current.torsoRoll);
    setBoneCharDelta('spine', tp * 0.35, ty * 0.35, tr * 0.35, 'YXZ');
    setBoneCharDelta('chest', tp * 0.65, ty * 0.65, tr * 0.65, 'YXZ');

    setBoneCharDelta('neck', r(current.neckPitch), 0, 0, 'XYZ');
    setBoneCharDelta(
      'head',
      r(current.headPitch) + 0.010 * breathe,
      r(current.headYaw) + 0.032 * headDrift,
      r(current.headRoll),
      'YXZ',
    );

    for (const [sideName, side] of [['left', 1], ['right', -1]]) {
      const shRaise = r(current[sideName + 'ShoulderRaise']);
      const shPitch = r(current[sideName + 'ShoulderPitch']);
      const shYaw = r(current[sideName + 'ShoulderYaw']);
      const elBend = r(current[sideName + 'ElbowBend']);
      const wrPitch = r(current[sideName + 'WristPitch']);

      // Split arm lift smoothly across ShoulderBase (44%) and Shoulder (56%) for seamless short-sleeve drape!
      setBoneCharDelta(sideName + 'ShoulderBase', -shPitch * 0.34, 0, side * shRaise * 0.44, 'ZXY');
      setBoneCharDelta(sideName + 'Shoulder', -shPitch * 0.66, side * shYaw, side * shRaise * 0.56, 'ZXY');
      setBoneCharDelta(sideName + 'Elbow', -elBend, 0, 0, 'XYZ');
      setBoneCharDelta(sideName + 'Wrist', wrPitch, 0, 0, 'XYZ');

      // Tuck fingers smoothly inside the shorts slash pocket ONLY when the arm is in pocket stance!
      const wristBone = joints[sideName + 'Wrist'];
      if (wristBone) {
        const dRaise = Math.abs(current[sideName + 'ShoulderRaise'] - POCKET_STANCE[sideName + 'ShoulderRaise']);
        const dPitch = Math.abs(current[sideName + 'ShoulderPitch'] - POCKET_STANCE[sideName + 'ShoulderPitch']);
        const dYaw = Math.abs(current[sideName + 'ShoulderYaw'] - POCKET_STANCE[sideName + 'ShoulderYaw']);
        const dElbow = Math.abs(current[sideName + 'ElbowBend'] - POCKET_STANCE[sideName + 'ElbowBend']);
        const armDiff = Math.max(dRaise, dPitch, dYaw, dElbow);
        const tuck = isPartDetached(sideName + 'Arm') ? 0 : 1 - THREE.MathUtils.smoothstep(armDiff, 4, 16);
        wristBone.scale.set(
          THREE.MathUtils.lerp(1, 0.72, tuck),
          THREE.MathUtils.lerp(1, 0.22, tuck),
          THREE.MathUtils.lerp(1, 0.72, tuck),
        );
      }
    }

    // Legs: Hip -> Knee -> Ankle
    for (const [sideName, side] of [['left', 1], ['right', -1]]) {
      const hipPitch = r(current[sideName + 'HipPitch']);
      const hipSpread = r(current[sideName + 'HipSpread']);
      const hipYaw = r(current[sideName + 'HipYaw']);
      const kneeBend = r(current[sideName + 'KneeBend']);
      const anklePitch = r(current[sideName + 'AnklePitch']);
      const ankleRoll = r(current[sideName + 'AnkleRoll']);

      setBoneCharDelta(sideName + 'Hip', -hipPitch, side * hipYaw, side * hipSpread, 'ZXY');
      setBoneCharDelta(sideName + 'Knee', kneeBend, 0, 0, 'XYZ');
      setBoneCharDelta(sideName + 'Ankle', -anklePitch, 0, -side * ankleRoll, 'XZY');
    }

    // Automatic floor grounding: keep lowest sneaker sole contact point strictly at y = 0.000!
    if (soleSamples.length && joints.hips) {
      root.updateMatrixWorld(true);
      _rootInv.copy(root.matrixWorld).invert();
      let minY = Infinity;
      for (let i = 0; i < soleSamples.length; i++) {
        const s = soleSamples[i];
        _vTmp.copy(s.local).applyMatrix4(s.bone.matrixWorld).applyMatrix4(_rootInv);
        if (_vTmp.y < minY) minY = _vTmp.y;
      }
      if (Number.isFinite(minY)) {
        joints.hips.position.y -= minY;
      }
    }
  }

  function setPose(pose, { immediate = false } = {}) {
    const values = {};
    for (const [key, value] of Object.entries(pose)) {
      if (!Object.hasOwn(SKATER_POSE_LIMITS, key)) throw new RangeError('Unknown skater pose channel: ' + key);
      if (!Number.isFinite(value)) throw new TypeError('Expected finite degrees for ' + key);
      values[key] = THREE.MathUtils.clamp(value, ...SKATER_POSE_LIMITS[key]);
    }
    Object.assign(target, values);
    if (immediate) {
      Object.assign(current, target);
      applyPose(lastTime ?? 0);
    }
  }

  function applyPreset(name, { immediate = false } = {}) {
    if (!Object.hasOwn(SKATER_POSES, name)) throw new RangeError('Unknown skater preset: ' + name);
    setPose({ ...zeroPose, ...SKATER_POSES[name] }, { immediate });
  }

  function update(time) {
    const dt = lastTime === undefined ? 1 / 60 : THREE.MathUtils.clamp(time - lastTime, 0, 0.10);
    lastTime = time;
    const blend = 1 - Math.exp(-14 * dt);
    for (const key of Object.keys(current)) {
      current[key] = THREE.MathUtils.lerp(current[key], target[key], blend);
    }
    applyPose(time);
  }

  function getSocket(name) {
    const entry = sockets.get(name);
    if (!entry) throw new RangeError('Unknown skater part: ' + name);
    return entry;
  }

  function isPartDetached(name) {
    return getSocket(name).part.parent === detachedRoot;
  }

  function setPartDetached(name, detached = true) {
    const { part, mount, offset } = getSocket(name);
    if (isPartDetached(name) === detached) return part;
    if (detached) {
      root.updateWorldMatrix(true, true);
      const transform = detachedRoot.matrixWorld.clone().invert().multiply(part.matrixWorld);
      transform.setPosition(new THREE.Vector3().setFromMatrixPosition(transform).add(offset));
      detachedRoot.add(part);
      part.matrixAutoUpdate = false;
      part.matrix.copy(transform);
    } else {
      mount.add(part);
      part.matrixAutoUpdate = true;
      part.position.set(0, 0, 0);
      part.quaternion.identity();
      part.scale.set(1, 1, 1);
    }
    part.updateWorldMatrix(true, true);
    return part;
  }

  function reset({ immediate = false } = {}) {
    for (const name of sockets.keys()) setPartDetached(name, false);
    setPose(initialPose, { immediate });
  }

  // Apply initial pose immediately so the very first rendered frame is posed & grounded cleanly.
  applyPose(0);

  return {
    joints,
    rigScene,
    update,
    get skeleton() { return bodyMesh?.skeleton ?? null; },
    getPose: () => ({ ...target }),
    getNeutralPose: () => ({ ...zeroPose }),
    setPose,
    applyPreset,
    isPartDetached,
    setPartDetached,
    reset,
  };
}
