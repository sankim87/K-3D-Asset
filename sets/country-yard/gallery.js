import * as THREE from 'three';
import {OrbitControls} from './vendor/OrbitControls.js';
import {lightStudio,cameraDirection,makeContactShadow} from './studio.js';
import {catalog} from './catalog.js';
import {box,rod,cyl,paint} from './props/workshop.js';

const $=id=>document.getElementById(id),prefix=document.body.dataset.prefix;
const initial=catalog.find(x=>x.id===document.body.dataset.item);
const panel=$('stage'),canvas=$('scene'),renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.04;renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(32,1,.003,80);
const controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.maxPolarAngle=Math.PI*.48;
const {key:sun}=lightStudio(scene,renderer);sun.shadow.intensity=.38;
const ground=new THREE.Mesh(new THREE.PlaneGeometry(120,120),paint('#e0dfd4'));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;ground.position.y=-.012;scene.add(ground);
const yard=new THREE.Group();yard.name='yard';scene.add(yard);
// A shallow packed-earth yard with a low back fence leaves the foreground open for inspection.
box(yard,6.75,.12,4.85,'#b6a083',0,-.072,0);
const post='#927757',slat='#aa8b67';
for(let i=0;i<10;i++){const x=-3.15+i*.70;cyl(yard,.031,.046,.47,post,x,.235,-2.24,7);}
for(const y of [.18,.36])rod(yard,[-3.16,y,-2.24],[3.16,y,-2.24],.026,slat,6);
for(let i=0;i<33;i++){const x=-3.14+((i*71)%621)*.010,z=-2.12+((i*31)%19)*.008;const h=.05+(i%4)*.018;
  for(const s of [-1,1])rod(yard,[x,0,z],[x+s*.025,h,z-.014],.009,'#888b63',3,.001);}
const all=catalog.map(meta=>{const api=meta.create();scene.add(api.root);const contact=new THREE.Group();contact.add(makeContactShadow(api.root).mesh);scene.add(contact);return {...meta,api,contact};});
const list=$('list'),rows=new Map();let current=null,idle=true,exploded=false,selection=null,framingAction=false,actionSequence=0;
for(const e of all){
  const b=document.createElement('button');b.className='row';b.setAttribute('aria-pressed','false');
  const image=new Image();image.src=prefix+'references/'+e.ref;image.alt='';const name=document.createElement('b');name.textContent=e.name;
  const count=document.createElement('small');count.textContent=e.api.triangles.toLocaleString()+' △';b.append(image,name,count);
  b.onclick=()=>select(e);list.append(b);rows.set(e,b);
}
function partLabels(api){
  const names=new Set();api.root.traverse(o=>{if(o.isGroup&&!['motion',api.root.name].includes(o.name))names.add(o.name);});return [...names];
}
function placeCamera(){
  const target=new THREE.Vector3(),size=new THREE.Vector3();
  if(current){new THREE.Box3().setFromObject(current.api.root).getSize(size);new THREE.Box3().setFromObject(current.api.root).getCenter(target);}
  else{target.set(0,.48,-.18);size.set(6.75,2.2,4.8);}
  if(current&&framingAction){
    if(current.id==='walker-cart'){target.z+=.50;size.z+=1.1;size.y=Math.max(size.y,1.24);}
    else if(current.id==='kimchi'){target.x=.065;size.x=.78;size.z=.68;}
    else if(current.id==='popper'){target.x+=.22;size.x+=.55;size.y=Math.max(size.y,1.35);}
    else if(current.id==='handcart'){target.y+=.18;size.y=Math.max(size.y,1.35);}
    else {size.multiplyScalar(current.id==='darai'?1.46:1.24);target.y+=size.y*.055;}
  }
  const dir=current?cameraDirection(current.id):new THREE.Vector3(2.8,3.25,6.45);
  const span=current?Math.max(size.y,size.x/camera.aspect,size.z*.72/camera.aspect,(size.x+size.z)*.49):Math.max(4.55,7.05/camera.aspect);
  const distance=(current?1.32:1.13)*span/(2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2)))+(current?.id==='walker-cart'?.44:0);
  controls.target.copy(target);camera.position.copy(target).addScaledVector(dir.normalize(),distance);
  controls.minDistance=distance*.20;controls.maxDistance=distance*3.2;controls.update();
  const s=current?Math.max(span*1.25,1.2):5;
  Object.assign(sun.shadow.camera,{left:-s,right:s,top:s,bottom:-s});sun.shadow.camera.updateProjectionMatrix();
}
function select(e){
  current=e;exploded=false;selection=null;framingAction=false;actionSequence++;
  for(const item of all){item.api.root.visible=!e||item===e;item.api.root.position.fromArray(e?[0,0,0]:item.position);item.api.root.rotation.y=!e&&item.id==='tiller'?-.68:0;
    item.contact.position.copy(item.api.root.position);item.contact.rotation.copy(item.api.root.rotation);item.contact.visible=item.api.root.visible;
    item.api.idleEnabled=idle;item.api.update(0);rows.get(item).setAttribute('aria-pressed',String(item===e));}
  yard.visible=!e;ground.position.y=e?-.0006:-.135;scene.background=new THREE.Color(e?'#eeeee7':'#e2e2d4');ground.material.color.set(e?'#e3e3d7':'#d4d4c1');
  $('label').textContent=e?e.name:`소품 ${all.length}종이 놓인 마당`;$('gag').textContent=e?'개그!':'모두 개그!';
  $('explode').hidden=!e;$('explode').setAttribute('aria-pressed','false');$('explode').textContent='부품 펼치기';
  $('stats').textContent=e?e.api.triangles.toLocaleString()+' / '+e.budget.toLocaleString()+' △':all.reduce((n,x)=>n+x.api.triangles,0).toLocaleString()+' △';
  const details=$('detail');details.replaceChildren();
  if(e){
    const a=document.createElement('a');a.href=prefix+'references/'+e.ref;a.target='_blank';
    const im=new Image();im.src=a.href;im.alt=e.name+' 생성 레퍼런스';a.append(im);
    const text=document.createElement('div');const title=document.createElement('h2');title.textContent=e.name;
    const spec=document.createElement('p');spec.className='muted';spec.textContent=e.size;const gag=document.createElement('p');gag.textContent=e.gag;
    const preview=document.createElement('a');preview.href=prefix+'props/'+e.id+'/'+e.id+'.preview.html';preview.textContent='개별 미리보기';
    const reference=document.createElement('a');reference.href=a.href;reference.target='_blank';reference.textContent='레퍼런스 원본';
    const fold=document.createElement('details');const summary=document.createElement('summary');summary.textContent='부품과 레퍼런스 차이';
    const names=document.createElement('p');names.textContent=partLabels(e.api).join(' · ');const diff=document.createElement('p');diff.textContent=e.difference;fold.append(summary,diff,names);
    text.append(title,spec,gag,reference,preview,fold);details.append(a,text);
  }else{
    const text=document.createElement('div'),title=document.createElement('h2'),p=document.createElement('p');
    title.textContent='한 마당에 놓고 보는 실제 크기';p.textContent='소품을 누르면 가까이서 돌려 보고, 생성 이미지와 게임 모델을 비교할 수 있습니다.';text.append(title,p);details.append(text);
  }
  placeCamera();
}
$('yard').onclick=()=>select(null);$('gag').onclick=()=>{
  exploded=false;updateExplodeButton();const token=++actionSequence;
  if(current&&!framingAction){framingAction=true;placeCamera();}
  Promise.all((current?[current]:all).map(e=>{e.contact.visible=false;return e.api.playGag();})).then(()=>{
    if(token===actionSequence)for(const e of current?[current]:all)e.contact.visible=e.api.root.visible&&!exploded;
    if(token===actionSequence&&framingAction){framingAction=false;placeCamera();}
  });
};
$('idle').onclick=()=>{idle=!idle;all.forEach(e=>e.api.idleEnabled=idle);$('idle').setAttribute('aria-pressed',String(idle));$('idle').textContent='대기 동작 '+(idle?'켜짐':'꺼짐');};
function updateExplodeButton(){$('explode').setAttribute('aria-pressed',String(exploded));$('explode').textContent=exploded?'부품 모으기':'부품 펼치기';}
$('explode').onclick=()=>{exploded=!exploded;current.contact.visible=!exploded;updateExplodeButton();};
$('reset').onclick=placeCamera;
const ray=new THREE.Raycaster(),mouse=new THREE.Vector2();let down=null;
canvas.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
canvas.addEventListener('pointerup',e=>{
  if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;
  const rect=canvas.getBoundingClientRect();mouse.set(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height);
  ray.setFromCamera(mouse,camera);
  const objs=[];for(const item of current?[current]:all)item.api.root.traverseVisible(o=>{if(o.isMesh)objs.push(o);});
  const hit=ray.intersectObjects(objs,false)[0];if(!hit)return;let obj=hit.object;
  if(current){selection=obj.parent.name;$('label').textContent=current.name+' · '+selection;return;}
  while(obj.parent&&obj.parent!==scene)obj=obj.parent;const item=all.find(e=>e.api.root===obj);if(item)select(item);
});
function resize(){const {width,height}=panel.getBoundingClientRect();renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();placeCamera();}
resize();select(initial?all.find(e=>e.id===initial.id):null);new ResizeObserver(resize).observe(panel);
let last=0;
renderer.setAnimationLoop(now=>{
  const dt=last?Math.min((now-last)/1000,.12):0;last=now;
  for(const e of current?[current]:all)e.api.update(dt);
  if(current&&exploded){const center=new THREE.Box3().setFromObject(current.api.root).getCenter(new THREE.Vector3());
    current.api.root.updateMatrixWorld(true);const stage=current.api.root.children[0];
    stage.traverse(g=>{if(!g.isGroup||g===stage)return;
      if(g.parent===stage)g.position.sub(center).multiplyScalar(1.47).add(center);
      else g.position.multiplyScalar(1.29);});}
  controls.update();renderer.render(scene,camera);
});
