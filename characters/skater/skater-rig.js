import * as THREE from 'three';

// Degrees relative to the original pocket stance. Left and right are the character's sides.
export const SKATER_POSE_LIMITS = Object.freeze({
  torsoPitch: [-16, 22],
  torsoYaw: [-28, 28],
  torsoRoll: [-14, 14],
  neckPitch: [-16, 23],
  headPitch: [-24, 42],
  headYaw: [-45, 45],
  headRoll: [-18, 18],
  leftShoulderRaise: [0, 82],
  rightShoulderRaise: [0, 82],
  leftShoulderPitch: [-22, 58],
  rightShoulderPitch: [-22, 58],
  leftShoulderYaw: [-36, 42],
  rightShoulderYaw: [-36, 42],
  leftElbowBend: [0, 95],
  rightElbowBend: [0, 95],
  leftWristPitch: [-26, 26],
  rightWristPitch: [-26, 26],
});

export function createSkaterRig(root, torso) {
  const joints = {};
  const sockets = new Map();
  const skinnedMeshes = [];
  const detachedRoot = new THREE.Group();
  detachedRoot.name = 'skater-detached-parts';
  root.add(detachedRoot);

  function bone(parent, name, x = 0, y = 0, z = 0) {
    const joint = new THREE.Bone();
    joint.name = name;
    joint.position.set(x, y, z);
    joints[name] = joint;
    parent.add(joint);
    return joint;
  }

  function socket(parent, name, position, offset) {
    const mount = new THREE.Group();
    mount.name = name + '-socket';
    mount.position.set(...position);
    parent.add(mount);
    const part = new THREE.Group();
    part.name = name + '-assembly';
    mount.add(part);
    sockets.set(name, { mount, part, offset: new THREE.Vector3(...offset) });
    return part;
  }

  const chest = bone(torso, 'chest');
  // Non-overlapping exploded-view offsets so all 5 detached parts read clearly at once.
  const neckPart = socket(chest, 'neck', [0, .454, .004], [0, .235, .02]);
  const neckBase = bone(neckPart, 'neckBase', 0, -.020, 0);
  const neck = bone(neckBase, 'neck', 0, .020, 0);
  const headPart = socket(neck, 'head', [-.036, .064, -.024], [.36, .15, 0]);
  const head = bone(headPart, 'head');
  const face = socket(head, 'face', [0, 0, 0], [-.35, .15, .06]);

  const arms = {};
  for (const [name, side] of [['left', 1], ['right', -1]]) {
    const part = socket(chest, name + 'Arm', [side * .109, .386, 0], [side * .34, .01, 0]);
    const anchor = bone(part, name + 'ShoulderBase', 0, .022, 0);
    const shoulder = bone(anchor, name + 'Shoulder', 0, -.022, 0);
    const elbow = bone(shoulder, name + 'Elbow', side * .091, -.224, -.004);
    const wrist = bone(elbow, name + 'Wrist', side * -.050, -.124, .076);
    arms[name] = { part, anchor, shoulder, elbow, wrist, side };
  }

  const bones = Object.values(joints);
  const indexByBone = new Map(bones.map((joint, index) => [joint, index]));
  let skeleton;

  function skin(parent, name, geometry, material, weightsAt) {
    const position = geometry.getAttribute('position');
    const indices = new Uint16Array(position.count * 4);
    const weights = new Float32Array(position.count * 4);
    for (let vertex = 0; vertex < position.count; vertex++) {
      weightsAt(vertex, position).forEach(([joint, weight], slot) => {
        indices[vertex * 4 + slot] = indexByBone.get(joint);
        weights[vertex * 4 + slot] = weight;
      });
    }
    geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(indices, 4));
    geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(weights, 4));
    const mesh = new THREE.SkinnedMesh(geometry, material);
    mesh.name = name;
    mesh.castShadow = true;
    // Rest-pose bounds are too small for sleeves raised high or lifted off the rig.
    mesh.frustumCulled = false;
    parent.add(mesh);
    skinnedMeshes.push(mesh);
    return mesh;
  }

  function bind() {
    root.updateMatrixWorld(true);
    skeleton = new THREE.Skeleton(bones);
    for (const mesh of skinnedMeshes) mesh.bind(skeleton, mesh.matrixWorld);
  }

  const neutral = Object.fromEntries(Object.keys(SKATER_POSE_LIMITS).map(key => [key, 0]));
  const target = { ...neutral };
  const current = { ...neutral };
  let lastTime;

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

  function applyPose(time) {
    const r = THREE.MathUtils.degToRad;
    chest.rotation.set(
      r(current.torsoPitch),
      r(current.torsoYaw),
      r(current.torsoRoll),
    );
    neck.rotation.x = r(current.neckPitch);
    head.rotation.set(
      .03 + .012 * Math.sin(time * 1.3) + r(current.headPitch),
      -.23 + .075 * Math.sin(time * .9) + r(current.headYaw),
      -.02 + r(current.headRoll),
    );
    for (const [name, arm] of Object.entries(arms)) {
      arm.shoulder.rotation.set(
        -r(current[name + 'ShoulderPitch']),
        arm.side * r(current[name + 'ShoulderYaw']),
        arm.side * r(current[name + 'ShoulderRaise']),
      );
      arm.elbow.rotation.x = -r(current[name + 'ElbowBend']);
      arm.wrist.rotation.x = r(current[name + 'WristPitch']);
    }
  }

  function update(time) {
    const dt = lastTime === undefined ? 1 / 60 : THREE.MathUtils.clamp(time - lastTime, 0, .10);
    lastTime = time;
    const blend = 1 - Math.exp(-15 * dt);
    for (const key of Object.keys(current)) current[key] = THREE.MathUtils.lerp(current[key], target[key], blend);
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
      // Keep the full transform, including inherited scale, when the part leaves its socket.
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
    setPose(neutral, { immediate });
  }

  return {
    joints, arms, neckPart, neckBase, neck, head, face, skin, bind, update,
    get skeleton() { return skeleton; },
    getPose: () => ({ ...target }),
    setPose, isPartDetached, setPartDetached, reset,
  };
}
