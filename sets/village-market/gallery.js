import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';
import { lightStudio, cameraDirection, makeContactShadow, explodeParts } from './studio.js';
import { catalog } from './catalog.js';
import {
  box, rod, cyl, bulb, wire, paint, grassTuft, wear,
  signBoard, texture, checkGround, TAU
} from './buildings/workshop.js';

const $ = id => document.getElementById(id);
const prefix = document.body.dataset.prefix || './';
const initial = catalog.find(x => x.id === document.body.dataset.item);
const panel = $('stage');
const canvas = $('scene');
const announcer = $('announcer');

function announce(text) {
  if (announcer) announcer.textContent = text;
}

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
} catch (err) {
  $('label').textContent = 'WebGL을 초기화할 수 없습니다.';
  $('detail').innerHTML = '<p class="notice">브라우저에서 WebGL 렌더링을 지원하지 않아 3D 장면을 표시할 수 없습니다.</p>';
  throw err;
}

renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.04;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 160);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI * 0.48;

const { key: sun, setMood } = lightStudio(scene, renderer);
sun.shadow.intensity = 0.44;

const groundMat = paint('#d4d4c1', { roughness: 0.94 });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), groundMat);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
ground.position.y = -0.015;
scene.add(ground);

// Village & eupnae market environment (only visible in full village view)
const villageEnv = new THREE.Group();
villageEnv.name = 'villageEnv';
scene.add(villageEnv);

const earthMap = texture((c, s) => {
  c.fillStyle = '#BDA888';
  c.fillRect(0, 0, s, s);
  for (let i = 0; i < 160; i++) {
    c.fillStyle = i % 3 === 0 ? '#CEBC9D' : i % 2 === 0 ? '#A99474' : '#968264';
    c.globalAlpha = 0.14 + (i % 4) * 0.05;
    c.beginPath();
    c.arc((i * 73) % s, (i * 131) % s, 4 + (i % 7) * 5, 0, TAU);
    c.fill();
  }
  c.globalAlpha = 0.35;
  for (let i = 0; i < 240; i++) {
    c.fillStyle = i % 2 === 0 ? '#7D6E59' : '#D5C6AA';
    c.fillRect((i * 47) % s, (i * 89) % s, 2 + (i % 3), 2 + (i % 2));
  }
}, 512, { repeat: [4, 3] });

const earthBump = texture((c, s) => {
  c.fillStyle = '#808080';
  c.fillRect(0, 0, s, s);
  for (let i = 0; i < 280; i++) {
    c.fillStyle = i % 2 === 0 ? '#a8a8a8' : '#585858';
    c.fillRect((i * 47) % s, (i * 89) % s, 3 + (i % 4), 3 + (i % 3));
  }
}, 512, { repeat: [4, 3], linear: true });

const earthMat = paint('#ffffff', {
  map: earthMap,
  bumpMap: earthBump,
  bumpScale: 0.016,
  roughness: 0.94
});

wear(box(villageEnv, 27.5, 0.14, 18.8, earthMat, 0.8, -0.085, -0.4), 0.05);
box(villageEnv, 12.2, 0.025, 10.6, '#C4AF90', -5.4, -0.004, -1.2);
const roadMat = paint('#A89479', { bumpMap: earthBump, bumpScale: 0.02, roughness: 0.95 });
const mainRoad = box(villageEnv, 4.4, 0.025, 13.8, roadMat, 4.3, -0.003, 0.2);
mainRoad.rotation.y = -0.22;
for (const rx of [-0.85, 0.85]) {
  const rut = box(villageEnv, 0.45, 0.012, 13.2, '#97836A', 4.3 + rx * Math.cos(-0.22), 0.005, 0.2 - rx * Math.sin(-0.22));
  rut.rotation.y = -0.22;
}
const crossLane = box(villageEnv, 15.8, 0.024, 3.1, roadMat, 0.2, -0.004, -0.8);
crossLane.rotation.y = 0.08;

for (let i = 0; i < 10; i++) {
  const t = -4.2 + i * 1.15;
  const st = box(villageEnv, 0.56, 0.09, 0.22, i % 2 ? '#8E8575' : '#9B9281', 1.65 - t * 0.22, 0.03, t);
  st.rotation.y = -0.22 + (i % 3 - 1) * 0.05;
}
for (let i = 0; i < 7; i++) {
  box(villageEnv, 0.62, 0.10, 0.24, '#8A8070', -10.8 + i * 1.45, 0.03, -7.85);
}

const milepost = new THREE.Group();
milepost.position.set(-2.5, 0, 1.9);
milepost.rotation.y = 0.25;
villageEnv.add(milepost);
cyl(milepost, 0.055, 0.07, 1.55, '#68472C', 0, 0.775, 0, 7);
signBoard(milepost, '읍내시장 →', 0.88, 0.26, 0.04, {
  bg: '#EFE7D2',
  fg: '#33261C',
  border: '#8B5E3C',
  frame: '#5A3E2A'
}, 0.12, 1.38, 0.06);

for (let i = 0; i < 20; i++) {
  const fx = -11.4 + i * 1.24;
  cyl(villageEnv, 0.045, 0.06, 0.68, '#8B5E3C', fx, 0.34, -8.8, 6);
}
rod(villageEnv, [-11.5, 0.24, -8.8], [12.3, 0.24, -8.8], 0.032, '#9E734E', 6);
rod(villageEnv, [-11.5, 0.50, -8.8], [12.3, 0.50, -8.8], 0.032, '#9E734E', 6);

for (const [tx, tz, scale, isPine] of [
  [-11.2, -7.8, 1.18, true],
  [1.8, -8.4, 1.0, false],
  [11.0, -6.8, 1.12, true]
]) {
  const tree = new THREE.Group();
  tree.position.set(tx, 0, tz);
  villageEnv.add(tree);
  cyl(tree, 0.14 * scale, 0.23 * scale, 1.9 * scale, '#5A3E2A', 0, 0.95 * scale, 0, 7);
  if (isPine) {
    wear(bulb(tree, 2.3 * scale, 1.5 * scale, 2.2 * scale, '#6E7949', 0, 2.2 * scale, 0, 8, 5), 0.10);
    wear(bulb(tree, 1.8 * scale, 1.3 * scale, 1.7 * scale, '#7F8853', 0.45 * scale, 2.65 * scale, 0.25 * scale, 7, 4), 0.10);
    wear(bulb(tree, 1.5 * scale, 1.1 * scale, 1.4 * scale, '#8A8F5A', -0.55 * scale, 2.35 * scale, -0.2 * scale, 7, 4), 0.10);
  } else {
    wear(bulb(tree, 2.2 * scale, 1.7 * scale, 2.1 * scale, '#7F8654', 0, 2.3 * scale, 0, 8, 5), 0.10);
    wear(bulb(tree, 1.6 * scale, 1.3 * scale, 1.5 * scale, '#8A8F5A', 0.65 * scale, 2.0 * scale, 0.35 * scale, 7, 4), 0.10);
    for (const [px, py, pz] of [[-0.5, 1.9, 0.7], [0.6, 1.8, 0.5], [0.1, 2.1, 0.8]]) {
      bulb(tree, 0.11, 0.095, 0.11, '#E07428', px * scale, py * scale, pz * scale, 6, 3);
    }
  }
}

const poleA = [-10.4, 0, 4.6];
const poleB = [11.6, 0, -4.6];
for (const [px, , pz] of [poleA, poleB]) {
  cyl(villageEnv, 0.09, 0.12, 5.4, '#a69e8c', px, 2.7, pz, 8);
  box(villageEnv, 1.06, 0.08, 0.09, '#7a593c', px, 4.95, pz);
  rod(villageEnv, [px - 0.36, 4.95, pz], [px, 4.62, pz], 0.018, '#6B4D33', 5);
  rod(villageEnv, [px + 0.36, 4.95, pz], [px, 4.62, pz], 0.018, '#6B4D33', 5);
  for (const ix of [-0.36, 0.36]) {
    cyl(villageEnv, 0.034, 0.038, 0.07, '#EAE4D0', px + ix, 5.02, pz, 8);
  }
}
wire(
  villageEnv,
  [
    [poleA[0] + 0.36, 5.02, poleA[2]],
    [-3.0, 4.10, 1.6],
    [4.4, 4.05, -1.6],
    [poleB[0] - 0.36, 5.02, poleB[2]]
  ],
  0.015,
  '#423d35',
  18,
  4
);

for (const [gx, gz] of [
  [-10.6, 5.2], [-9.4, -7.2], [-3.2, -7.6], [2.4, -7.4],
  [9.8, -7.8], [11.8, 4.8], [-2.8, 5.2], [8.8, 5.6]
]) {
  grassTuft(villageEnv, gx, 0, gz, 1.25);
}

const motes = [];
for (let i = 0; i < 16; i++) {
  const mm = paint('#ffe6a3', { emissive: '#ffcf66', emissiveIntensity: 0.9, transparent: true, opacity: 0.45 });
  const m = bulb(villageEnv, 0.06, 0.06, 0.06, mm, -9 + (i * 1.2), 1.0 + (i % 4) * 0.7, -5 + ((i * 3) % 10), 5, 3);
  m.castShadow = false;
  motes.push([m, mm, m.position.clone(), i]);
}

const all = catalog.map(meta => {
  const api = meta.create();
  scene.add(api.root);
  const contact = new THREE.Group();
  contact.add(makeContactShadow(api.root).mesh);
  scene.add(contact);
  return { ...meta, api, contact };
});

// Optional companion props loaded lazily from Set 01 (../country-yard/catalog.js or ../시골마당/catalog.js)
const propsGroup = new THREE.Group();
propsGroup.name = 'companionProps';
propsGroup.visible = false;
scene.add(propsGroup);
let loadedProps = null;
let propsVisible = false;
let propsStatusMessage = '';

const PROP_LAYOUT = {
  // The rental shop's outside counter is 1.115 m above ground.
  'numeric-pager': { pos: [10.56, 1.115, -4.60], rotY: -0.20 },
  'portable-cassette': { pos: [10.91, 1.115, -4.60], rotY: 0.06 },
  'mompe': { pos: [-9.2, 0, -2.0], rotY: 0.36 },
  'jangdok': { pos: [-3.9, 0, -4.2], rotY: -0.25 },
  'darai': { pos: [-5.6, 0, -1.4], rotY: 0.2 },
  'kimchi': { pos: [-5.6, 0.14, -1.35], rotY: 0.5 },
  'rice-cooker': { pos: [-5.95, 0.43, -2.65], rotY: 0.14 },
  'rice-dispenser': { pos: [-5.45, 0.43, -2.65], rotY: 0.14 },
  'crt-tv': { pos: [-7.05, 0.43, -2.8], rotY: 0.14 },
  'stand-fan': { pos: [-1.1, 0.49, -4.55], rotY: -0.2 },
  'walker-cart': { pos: [-4.4, 0, 1.6], rotY: 0.9 },
  'tiller': { pos: [-9.4, 0, 1.0], rotY: 0.85 },
  'village-speaker': { pos: [-2.4, 0, -0.4], rotY: 0.25 },
  'yeontan-stove': { pos: [-3.3, 0, -2.4], rotY: 0.3 },
  'handcart': { pos: [3.6, 0, -2.6], rotY: -0.5 },
  'popper': { pos: [3.9, 0, 3.9], rotY: 0.4 },
  'hojokban': { pos: [-5.25, 0.43, -2.15], rotY: 0.14 },
  'najeon-box': { pos: [-6.4, 0.43, -2.25], rotY: 0.14 },
  // Place the bowls on the recessed eating surface inside the hojokban rim.
  'yugi-setting': { pos: [-5.25, 0.43 + 0.273 * 0.86, -2.15], rotY: 0.14 },
  'gomusin': { pos: [-5.2, 0, -1.7], rotY: 0.14 },
  'dosirak': { pos: [3.35, 0, 2.35], rotY: 0.14 },
  'phone-booth': { pos: [-1.9, 0, 2.9], rotY: 0.3 },
  'cargo-bike': { pos: [-4.6, 0, 3.25], rotY: 0 },
  'nureongi': { pos: [-7.5, 0, 3.8], rotY: 0.25 }
};

function makeBuildingIconSvg(accent) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 32 32');
  svg.setAttribute('width', '26');
  svg.setAttribute('height', '26');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML =
    `<polygon points="4,15 16,5 28,15" fill="${accent}"/>` +
    `<rect x="7" y="15" width="18" height="12" fill="#e7dec8" stroke="#5a3e2a" stroke-width="1.5"/>` +
    `<rect x="13" y="19" width="6" height="8" fill="#7c5334"/>`;
  return svg;
}

const list = $('list');
const rows = new Map();
let current = null;
let idle = true;
let isSunset = false;
let exploded = false;
let selection = null;
let actionSequence = 0;

for (const e of all) {
  const li = document.createElement('li');
  const b = document.createElement('button');
  b.className = 'row';
  b.type = 'button';
  b.setAttribute('aria-pressed', 'false');

  const thumb = document.createElement('span');
  thumb.className = 'thumb';
  thumb.append(makeBuildingIconSvg(e.accent));

  const textWrap = document.createElement('span');
  textWrap.className = 'row-text';
  const name = document.createElement('b');
  name.textContent = e.name;
  const zone = document.createElement('span');
  zone.className = 'row-zone';
  zone.textContent = e.zone;
  textWrap.append(name, zone);

  const count = document.createElement('small');
  count.textContent = e.api.triangles.toLocaleString() + ' △';

  b.append(thumb, textWrap, count);
  b.onclick = () => select(e);
  li.append(b);
  list.append(li);
  rows.set(e, b);
}

function partLabels(api) {
  const names = new Set();
  api.root.traverse(o => {
    if (o.isGroup && !['motion', api.root.name].includes(o.name)) {
      names.add(o.name);
    }
  });
  return [...names];
}

function applyLighting() {
  setMood(isSunset);
  if (isSunset) {
    scene.background = new THREE.Color(current ? '#e6b894' : '#dca277');
    scene.fog = current ? null : new THREE.FogExp2(0xd99b6f, 0.014);
    renderer.toneMappingExposure = 1.02;
    ground.material.color.set(current ? '#c9a585' : '#b99374');
  } else {
    scene.background = new THREE.Color(current ? '#eeeee7' : '#e5e0d0');
    scene.fog = current ? null : new THREE.FogExp2(0xe5e0d0, 0.011);
    renderer.toneMappingExposure = 1.04;
    ground.material.color.set(current ? '#e3e3d7' : '#d4d4c1');
  }

  for (const item of all) {
    const lights = item.api.root.userData.nightLights || [];
    for (const l of lights) {
      l.material.emissive.copy(isSunset ? l.duskColor : l.dayColor);
      l.material.emissiveIntensity = isSunset ? l.duskIntensity : l.dayIntensity;
    }
  }
  if (loadedProps) {
    for (const p of loadedProps) {
      const lights = p.api.root.userData.nightLights || [];
      for (const l of lights) {
        l.material.emissive.copy(isSunset ? l.duskColor : l.dayColor);
        l.material.emissiveIntensity = isSunset ? l.duskIntensity : l.dayIntensity;
      }
    }
  }
}

function placeCamera() {
  const target = new THREE.Vector3();
  const size = new THREE.Vector3();
  if (current) {
    const box3 = new THREE.Box3().setFromObject(current.api.root);
    box3.getSize(size);
    box3.getCenter(target);
  } else {
    target.set(0.6, 1.1, -0.5);
    size.set(24.5, 5.2, 15.5);
  }

  const dir = current
    ? cameraDirection(current.id)
    : new THREE.Vector3(2.0, 4.2, 7.6);
  const span = current
    ? Math.max(size.y, size.x / camera.aspect, size.z / camera.aspect, (size.x + size.z) * 0.52)
    : Math.max(9.8, 24.0 / camera.aspect);
  const distance = (current ? 1.38 : 1.24) * span / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));

  controls.target.copy(target);
  camera.position.copy(target).addScaledVector(dir.normalize(), distance);
  controls.minDistance = distance * 0.18;
  controls.maxDistance = distance * 3.2;
  controls.update();

  const s = current ? Math.max(span * 1.35, 3.0) : 16.5;
  Object.assign(sun.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 60 });
  sun.shadow.camera.updateProjectionMatrix();
}

function updateDetail() {
  const details = $('detail');
  details.replaceChildren();
  if (current) {
    const title = document.createElement('h2');
    title.textContent = `${current.name} (${current.zone})`;
    const spec = document.createElement('p');
    spec.className = 'muted';
    spec.textContent = `${current.size} · 삼각형 ${current.api.triangles.toLocaleString()} / ${current.budget.toLocaleString()} △`;
    const note = document.createElement('p');
    note.textContent = current.note;
    const gag = document.createElement('p');
    gag.textContent = '연출: ' + current.gag;

    const links = document.createElement('div');
    links.className = 'detail-links';
    const preview = document.createElement('a');
    preview.href = `${prefix}buildings/${current.id}/${current.id}.preview.html`;
    preview.textContent = '개별 미리보기 페이지 열기';
    links.append(preview);

    const fold = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = '조립 부품 목록 보기';
    const names = document.createElement('p');
    names.textContent = partLabels(current.api).join(' · ');
    fold.append(summary, names);

    details.append(title, spec, note, gag, links, fold);
  } else {
    const title = document.createElement('h2');
    title.textContent = '1980–90년대 시골 마을과 읍내 시장 배치';
    const p = document.createElement('p');
    p.textContent = '왼쪽에는 할머니 슬레이트집과 돌담·대문·마을 평상 마당이, 오른쪽에는 만물상회·삼거리 이발관·떡방앗간·오일장 천막과 읍내시장 아치가 이어집니다. 건물을 클릭하면 가까이서 부품을 살펴볼 수 있습니다.';
    details.append(title, p);
    if (propsStatusMessage) {
      const notice = document.createElement('p');
      notice.className = 'notice';
      notice.textContent = propsStatusMessage;
      details.append(notice);
    }
  }
}

function updateExplodeButton() {
  $('explode').setAttribute('aria-pressed', String(exploded));
  $('explode').textContent = exploded ? '부품 모으기' : '부품 펼치기';
}

function select(e) {
  current = e;
  exploded = false;
  selection = null;
  actionSequence++;
  for (const item of all) {
    item.api.root.visible = !e || item === e;
    if (e) {
      item.api.root.position.set(0, 0, 0);
      item.api.root.rotation.y = 0;
    } else {
      item.api.root.position.fromArray(item.position);
      item.api.root.rotation.y = item.rotationY || 0;
    }
    item.contact.position.copy(item.api.root.position);
    item.contact.rotation.copy(item.api.root.rotation);
    item.contact.visible = !!e && item === e;
    item.api.idleEnabled = idle;
    item.api.stopGag?.();
    rows.get(item).setAttribute('aria-pressed', String(item === e));
  }

  villageEnv.visible = !e;
  ground.position.y = e ? -0.0012 : -0.155;
  propsGroup.visible = !e && propsVisible;

  const heading = $('main-heading');
  if (heading) heading.textContent = e ? e.name : '시골동네 · 읍내시장 전체 배치';
  $('label').textContent = e ? e.name : `시골동네 · 읍내시장 (${all.length}개 장소)`;
  $('gag').textContent = e ? '연출!' : '마을 전체 연출!';
  $('explode').hidden = !e;
  updateExplodeButton();
  $('props-toggle').hidden = !!e;

  const totalTri = all.reduce((n, x) => n + x.api.triangles, 0);
  $('stats').textContent = e
    ? `${e.api.triangles.toLocaleString()} / ${e.budget.toLocaleString()} △`
    : `총 ${totalTri.toLocaleString()} △ (${all.length}개 건물)`;

  applyLighting();
  updateDetail();
  placeCamera();
  announce(e ? `${e.name} 선택됨` : '마을 전체 보기로 전환됨');
}

$('village').onclick = () => select(null);

function triggerGag() {
  exploded = false;
  updateExplodeButton();
  const token = ++actionSequence;
  const targets = current ? [current] : all;
  const jobs = targets.map(e => {
    e.contact.visible = false;
    return e.api.playGag();
  });
  if (!current && propsVisible && loadedProps) {
    for (const p of loadedProps) jobs.push(p.api.playGag());
  }
  Promise.all(jobs).then(() => {
    if (token === actionSequence) {
      for (const e of targets) {
        e.contact.visible = !!current && e === current && !exploded;
      }
    }
  });
  announce(current ? `${current.name} 연출 실행` : '마을 전체 연출 실행');
}

$('gag').onclick = triggerGag;

$('idle').onclick = () => {
  idle = !idle;
  all.forEach(e => { e.api.idleEnabled = idle; });
  if (loadedProps) loadedProps.forEach(p => { p.api.idleEnabled = idle; });
  $('idle').setAttribute('aria-pressed', String(idle));
  $('idle').textContent = '대기 동작 ' + (idle ? '켜짐' : '꺼짐');
  announce('대기 동작 ' + (idle ? '켜짐' : '꺼짐'));
};

$('sunset').onclick = () => {
  isSunset = !isSunset;
  $('sunset').setAttribute('aria-pressed', String(isSunset));
  $('sunset').textContent = isSunset ? '낮 햇살' : '노을 분위기';
  applyLighting();
  announce(isSunset ? '노을 분위기로 전환' : '낮 햇살로 전환');
};

$('explode').onclick = () => {
  exploded = !exploded;
  if (current) current.contact.visible = !exploded;
  updateExplodeButton();
  announce(exploded ? '부품 펼치기 켜짐' : '부품 모으기');
};

async function loadCompanionProps() {
  if (loadedProps) {
    propsVisible = !propsVisible;
    propsGroup.visible = !current && propsVisible;
    $('props-toggle').setAttribute('aria-pressed', String(propsVisible));
    $('props-toggle').textContent = propsVisible ? '시골마당 소품 숨기기' : '시골마당 소품 불러오기';
    announce(propsVisible ? '시골마당 소품 표시됨' : '시골마당 소품 숨김');
    return true;
  }

  $('props-toggle').disabled = true;
  $('props-toggle').textContent = '소품 불러오는 중…';
  try {
    let mod;
    try {
      mod = await import('../country-yard/catalog.js');
    } catch {
      const alternate = '../시골마당/catalog.js';
      mod = await import(/* @vite-ignore */ alternate);
    }

    loadedProps = mod.catalog.map(meta => {
      const api = meta.create({ idle });
      const placement = PROP_LAYOUT[meta.id] || { pos: meta.position, rotY: 0 };
      api.root.position.fromArray(placement.pos);
      api.root.rotation.y = placement.rotY;
      propsGroup.add(api.root);
      return { id: meta.id, api };
    });
    propsVisible = true;
    propsGroup.visible = !current;
    applyLighting();
    propsStatusMessage = `시골마당 소품 ${loadedProps.length}종을 할머니 마당과 툇마루, 시장 길가에 함께 배치했습니다.`;
    $('props-toggle').setAttribute('aria-pressed', 'true');
    $('props-toggle').textContent = '시골마당 소품 숨기기';
    updateDetail();
    announce(`시골마당 소품 ${loadedProps.length}종을 불러왔습니다`);
    return true;
  } catch (err) {
    console.warn('Companion props not loaded:', err);
    propsStatusMessage = '상위 폴더(../country-yard/catalog.js 또는 ../시골마당/catalog.js)에서 실행하면 시골마당 소품도 함께 불러올 수 있습니다.';
    $('props-toggle').setAttribute('aria-pressed', 'false');
    $('props-toggle').textContent = '시골마당 소품 없음';
    updateDetail();
    announce('시골마당 소품 폴더를 찾을 수 없습니다');
    return false;
  } finally {
    $('props-toggle').disabled = false;
  }
}

$('props-toggle').onclick = loadCompanionProps;
$('reset').onclick = placeCamera;

const ray = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let down = null;
canvas.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
canvas.addEventListener('pointerup', e => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
  const rect = canvas.getBoundingClientRect();
  mouse.set(
    2 * (e.clientX - rect.left) / rect.width - 1,
    1 - 2 * (e.clientY - rect.top) / rect.height
  );
  ray.setFromCamera(mouse, camera);
  const objs = [];
  for (const item of current ? [current] : all) {
    item.api.root.traverseVisible(o => {
      if (o.isMesh && !o.name.endsWith('-contactShadow')) objs.push(o);
    });
  }
  const hit = ray.intersectObjects(objs, false)[0];
  if (!hit) return;
  let obj = hit.object;
  if (current) {
    let p = obj.parent;
    while (p && p.parent && p.parent.name !== 'motion' && p.parent !== current.api.root) {
      p = p.parent;
    }
    selection = p ? p.name : obj.parent.name;
    $('label').textContent = `${current.name} · ${selection}`;
    announce(`${current.name} 부품 ${selection}`);
    return;
  }
  while (obj.parent && obj.parent !== scene) obj = obj.parent;
  const item = all.find(x => x.api.root === obj);
  if (item) select(item);
});

function resize() {
  const { width, height } = panel.getBoundingClientRect();
  if (width < 2 || height < 2) return;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  placeCamera();
}

resize();
select(initial ? all.find(x => x.id === initial.id) : null);
new ResizeObserver(resize).observe(panel);

let last = 0;
let moteClock = 0;
function step(dt) {
  if (idle) moteClock += dt;
  for (const e of current ? [current] : all) e.api.update(dt);
  if (!current && propsVisible && loadedProps) {
    for (const p of loadedProps) p.api.update(dt);
  }
  if (!current) {
    for (const [m, mm, basePos, idx] of motes) {
      m.position.set(
        basePos.x + Math.sin(moteClock * 0.4 + idx) * 0.45,
        basePos.y + Math.sin(moteClock * 0.7 + idx * 1.3) * 0.25,
        basePos.z + Math.cos(moteClock * 0.35 + idx) * 0.45
      );
      mm.opacity = (isSunset ? 0.85 : 0.28) * (0.55 + 0.45 * Math.sin(moteClock * 2.1 + idx));
    }
  }
  if (current && exploded) explodeParts(current.api.root, 1.42, 1.22);
  controls.update();
  renderer.render(scene, camera);
}

renderer.setAnimationLoop(now => {
  const dt = last ? Math.min((now - last) / 1000, 0.12) : 0;
  last = now;
  step(dt);
});

window.__k3dVillage = {
  selectById(id) {
    select(id ? all.find(x => x.id === id) || null : null);
  },
  setSunset(flag) {
    isSunset = !!flag;
    $('sunset').setAttribute('aria-pressed', String(isSunset));
    $('sunset').textContent = isSunset ? '낮 햇살' : '노을 분위기';
    applyLighting();
  },
  playGag: triggerGag,
  step,
  renderFrame() {
    controls.update();
    renderer.render(scene, camera);
  },
  capturePng() {
    controls.update();
    renderer.render(scene, camera);
    return canvas.toDataURL('image/png');
  },
  checkAllGround() {
    return all.map(x => ({
      id: x.id,
      name: x.name,
      triangles: x.api.triangles,
      budget: x.budget,
      minY: Number(checkGround(x.api, 40).toFixed(4))
    }));
  },
  loadProps: loadCompanionProps,
  getStats() {
    return all.map(x => ({ id: x.id, name: x.name, triangles: x.api.triangles, budget: x.budget }));
  }
};
