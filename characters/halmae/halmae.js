// 동네 대소동 — 할매 캐릭터
// 기본 모델: KayKit Adventurers 1.0 "Rogue" (CC0, Kay Lousberg). 원본 메시·뼈대·동작은 그대로 쓰고,
// 머리카락을 떼어 낸 뒤 머리·얼굴·옷·소품을 코드로 덧붙여 할매로 바꿔요.
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const KEEP=/^Rogue_(ArmLeft|ArmRight|Body|Head|LegLeft|LegRight)$/;
const CELL=(c,r)=>`${c},${r}`;
// 원본 팔레트 칸(8×4) 용도
// 0,0 피부 · 1,0 머리카락 · 2,0 눈·눈썹 · 3,0 귀걸이·버클 · 5,0 어깨·허리 가죽 · 6,0 가방끈
// 0,1 웃옷·소매 · 1,1 목도리·소맷부리 · 7,1 바지(몸통 아래+다리) · 5,2 장갑 · 3,2 신발

const VARIANTS={
  A:{ // 시장 패셔니스타
    label:'A 시장 패셔니스타',
    cells:{'0,0':'#ffe3d2','2,0':'#2a1d1a','3,0':'#e0b13a','5,0':'#1fb3a5','6,0':'#1fb3a5',
      '0,1':'#ff3d8b','1,1':'#21c7b5','7,1':'#ffffff','5,2':'#ffdcc6','3,2':'#f4f1ea'},
    pattern:{cell:'7,1',kind:'mompe',scale:3.2},
    hair:'perm'
  },
  D:{
    label:'D 동네 양장점 할머니',
    cells:{'0,0':'#fde0cc','2,0':'#39302e','3,0':'#af8b54','5,0':'#843952','6,0':'#843952',
      '0,1':'#8e3854','1,1':'#eadac4','7,1':'#474044','5,2':'#fbd8c2','3,2':'#613849'},
    hair:'chignon'
  },
  C:{ // 로큰롤 농사 할매
    label:'C 로큰롤 농사 할매',
    cells:{'0,0':'#fde0cc','2,0':'#2a1d1a','3,0':'#c9c9c9','5,0':'#3f5f8f','6,0':'#e9dcc0',
      '0,1':'#5d86bd','1,1':'#d8342c','7,1':'#8a7a55','5,2':'#fbd8c2','3,2':'#d62828'},
    pattern:null,
    hair:'short'
  }
};

function lum(r,g,b){return .2126*r+.7152*g+.0722*b;}

function recolorTexture(img,cells,encodeSRGB=false){
  const S=img.width,cw=S/8,ch=S/4;
  const cv=document.createElement('canvas');cv.width=S;cv.height=S;
  const cx=cv.getContext('2d');cx.drawImage(img,0,0);
  for(const key in cells){
    const [c,r]=key.split(',').map(Number);const x0=c*cw,y0=r*ch;
    const d=cx.getImageData(x0,y0,cw,ch);const px=d.data;
    let sum=0;for(let i=0;i<px.length;i+=4)sum+=lum(px[i],px[i+1],px[i+2]);const avg=sum/(px.length/4)||1;
    const col=new THREE.Color(cells[key]);if(encodeSRGB && key!=='0,0' && key!=='5,2')col.convertLinearToSRGB();const tr=col.r*255,tg=col.g*255,tb=col.b*255;
    for(let i=0;i<px.length;i+=4){const k=Math.min(1.15,Math.max(.85,lum(px[i],px[i+1],px[i+2])/avg));
      px[i]=Math.min(255,tr*k);px[i+1]=Math.min(255,tg*k);px[i+2]=Math.min(255,tb*k);}
    cx.putImageData(d,x0,y0);
  }
  const t=new THREE.CanvasTexture(cv);t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;
  t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;
  return t;
}

// 꽃무늬 천 (몸빼·앞치마·팔토시)
export function floralTexture({bg='#c2185b',petal='#ff8fc8',center='#ffe14d',leaf='#2e7d32',size=256,count=9,seed=7}={}){
  const cv=document.createElement('canvas');cv.width=cv.height=size;const c=cv.getContext('2d');
  c.fillStyle=bg;c.fillRect(0,0,size,size);
  let s=seed;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  const flower=(x,y,r)=>{
    for(const ox of [-size,0,size])for(const oy of [-size,0,size]){
      const X=x+ox,Y=y+oy;
      c.fillStyle=leaf;c.beginPath();c.ellipse(X+r*1.1,Y+r*.5,r*.55,r*.25,.6,0,7);c.fill();
      c.fillStyle=petal;for(let k=0;k<5;k++){const a=k*1.2566;c.beginPath();c.arc(X+Math.cos(a)*r*.55,Y+Math.sin(a)*r*.55,r*.45,0,7);c.fill();}
      c.fillStyle=center;c.beginPath();c.arc(X,Y,r*.28,0,7);c.fill();}
  };
  for(let i=0;i<count;i++)flower(rnd()*size,rnd()*size,size*(.07+rnd()*.05));
  for(let i=0;i<count*2;i++){c.fillStyle=petal;c.globalAlpha=.6;c.beginPath();c.arc(rnd()*size,rnd()*size,size*.015,0,7);c.fill();c.globalAlpha=1;}
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t;
}

// 지정한 팔레트 칸에만 물체공간 삼면투영 무늬를 입혀요 (원본 UV는 칸마다 한 점이라 무늬를 못 받아요).
function patchPattern(mat,{cell,tex,scale}){
  const [pc,pr]=cell.split(',').map(Number);
  mat.onBeforeCompile=(sh)=>{
    sh.uniforms.patTex={value:tex};sh.uniforms.patScale={value:scale};
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vPatP;varying vec3 vPatN;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvPatP=position;vPatN=normal;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D patTex;uniform float patScale;varying vec3 vPatP;varying vec3 vPatN;')
      .replace('#include <map_fragment>',`#include <map_fragment>
      { vec2 cc=floor(vMapUv*vec2(8.,4.));
        if(abs(cc.x-${pc}.)<.5&&abs(cc.y-${pr}.)<.5){
          vec3 n=abs(normalize(vPatN));n/=(n.x+n.y+n.z);vec3 p=vPatP*patScale;
          vec3 pat=texture2D(patTex,p.zy).rgb*n.x+texture2D(patTex,p.xz).rgb*n.y+texture2D(patTex,p.xy).rgb*n.z;
          diffuseColor.rgb*=pat;
        } }`);
  };
  mat.customProgramCacheKey=()=>'pat'+cell+scale;
}

const M=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:o.r??.75,metalness:o.m??0,flatShading:o.flat??true,
  transparent:o.opacity!=null,opacity:o.opacity??1,map:o.map??null});

function dropHair(mesh){
  const g=mesh.geometry,uv=g.attributes.uv,idx=g.index;const keep=[];
  const isHair=i=>{const c=Math.floor(uv.getX(i)*8);return (c===1||c===2||c===3)&&Math.floor(uv.getY(i)*4)===0;}; // 머리카락(1,0)·원래 눈썹/눈(2,0)·원래 귀걸이(3,0)
  for(let t=0;t<idx.count;t+=3){const a=idx.getX(t),b=idx.getX(t+1),c=idx.getX(t+2);
    if(isHair(a)&&isHair(b)&&isHair(c))continue;keep.push(a,b,c);}
  const ng=g.clone();ng.setIndex(keep);mesh.geometry=ng;
}

// ---------- 머리 소품 (head 뼈 공간: 원점=목 위 y1.241, +Y 위, +Z 얼굴 앞) ----------
// 머리 덩어리가 이어지는 두피 표면과 목덜미 경계
const STRAW_HAT_POSITION = new THREE.Vector3(0,.78,-.04);
const STRAW_HAT_ROTATION = new THREE.Euler(-.08,0,.04);

function buildHair(style) {
  const silver = style === 'short';
  const swept = style === 'chignon';
  const hair = new THREE.Group();
  hair.name = style;
  const top = new THREE.Group();
  top.name = 'perm-crown';
  hair.userData.top = top;

  const shadow = new THREE.Color(swept ? '#514b4e' : silver ? '#898380' : '#272124');
  const mid = new THREE.Color(swept ? '#8c8486' : silver ? '#cecac3' : '#635453');
  const material = new THREE.MeshStandardMaterial({vertexColors:true,roughness:.86,flatShading:true});
  const height = silver ? .401 : .463;
  const width = silver ? .482 : .497;
  const depth = silver ? .476 : .487;
  const centerY = .502;
  const centerZ = -.074;
  const tau = 2*Math.PI;
  const cap = {positions:[],colors:[],indices:[]};
  const crown = {positions:[],colors:[],indices:[]};
  const hatInverse = new THREE.Quaternion().setFromEuler(STRAW_HAT_ROTATION).invert();
  const hatLocal = new THREE.Vector3();

  function hairline(angle) {
    const front = Math.max(0,Math.cos(angle));
    const temple = Math.abs(Math.sin(angle))**9;
    const bend = (.015*Math.sin(angle*6)+.011*Math.sin(angle*11+.8))*front;
    const templeDip = (silver ? .237 : .164)*front**.45*Math.sin(angle)**2;
    const part = swept ? .064*Math.sin(2*angle+.3)*front**2 : .032*Math.cos(8*angle+.6)*front;
    const hem = part + (silver ? .182 : .148) + .431*front**.55 + .208*temple + bend
      + .018*Math.sin(angle+.5)*front-templeDip;
    return Math.acos((hem-centerY)/height);
  }

  const napeWeight = angle => THREE.MathUtils.smoothstep(-Math.cos(angle),.03,.78);

  function scalp(angle, polar, hem, target) {
    const sinPolar = Math.sin(polar);
    const x = Math.sin(angle)*sinPolar;
    const z = Math.cos(angle)*sinPolar;
    // Broad lobes give the crown and rear a soft, asymmetric silhouette.
    const phase = lockPhase(angle,polar);
    const ridge = (.5+.5*Math.cos(phase))**.7;
    const wave = sinPolar**1.4 * (swept ? .045 : .098) * (ridge-.20);
    const edge = THREE.MathUtils.smoothstep(polar/hem,.56,1);
    const nape = napeWeight(angle)*edge;
    const rear = -Math.cos(angle);
    const behindEar = THREE.MathUtils.smoothstep(rear,-.15,.13)
      *(1-THREE.MathUtils.smoothstep(rear,.34,.76))*edge;
    const scallop = .022*Math.sin(7*angle+.45)+.013*Math.cos(12*angle-.7);
    // Continue the hairline into the ear line on both sides of the temple.
    const templeJoin = THREE.MathUtils.smoothstep(rear,-.68,-.45)
      *(1-THREE.MathUtils.smoothstep(rear,-.11,.20))*edge;
    const drop = nape*((silver ? .111 : .099)+scallop) + .157*behindEar + .042*templeJoin;
    const taper = nape*nape*.041; // tuck the lower hair in toward the neck
    return target.set(
      (width+wave-taper)*x + (silver ? .020 : -.019)*Math.cos(polar)**2,
      centerY+height*Math.cos(polar) + .023*x + wave*.8 - drop,
      centerZ+(depth+wave-taper)*z
    );
  }

  function addVertex(surface, p, color) {
    surface.positions.push(p.x,p.y,p.z);
    surface.colors.push(color.r,color.g,color.b);
  }

  // Broad continuous ridges sweep over the skull and soften into the nape.
  function lockPhase(angle, polar) {
    if(swept)return 6*angle+6.8*polar+2.2*Math.cos(angle-.4)*Math.sin(polar);
    return (silver ? 9 : 8)*angle + (silver ? -1 : 1)*
      (2.4*Math.sin(2.8*polar+.75*Math.sin(angle)) + .8*Math.sin(2*angle+polar));
  }

  const sides = swept ? 36 : 64, rows = swept ? 11 : 16;
  const point = new THREE.Vector3(), color = new THREE.Color();
  for(let row=0;row<=rows+1;row++){
    const u = Math.min(1,row/rows);
    for(let i=0;i<sides;i++){
      const angle = i*tau/sides, hem = hairline(angle);
      const polar = .001+u*(hem-.001);
      scalp(angle,polar,hem,point);
      if(row>rows){
        const inset = silver ? .94 : .83;
        point.x*=inset;
        point.z=centerZ+(point.z-centerZ)*inset;
        point.y-=THREE.MathUtils.lerp(silver ? .086 : .061,.024,napeWeight(angle));
      }
      const ridge = .5+.5*Math.cos(lockPhase(angle,polar));
      color.copy(shadow).lerp(mid,.30+.69*ridge);
      addVertex(cap,point,color);
      if(row>0){
        const a=(row-1)*sides+i, b=(row-1)*sides+(i+1)%sides;
        cap.indices.push(a,a+sides,b,b,a+sides,b+sides);
      }
    }
  }
  // Split faces at the crown for the removable straw hat. Duplicate the seam
  // vertices into the second mesh so both pieces retain the same silhouette.
  if(silver){
    const bodyIndices=[], remap=new Map();
    const inBrim = Array.from({length:cap.positions.length/3},(_,i)=>
      hatLocal.fromArray(cap.positions,i*3).sub(STRAW_HAT_POSITION).applyQuaternion(hatInverse).y>-.012);
    for(let i=0;i<cap.indices.length;i+=3){
      const tri=cap.indices.slice(i,i+3);
      if(!tri.some(k=>inBrim[k])){bodyIndices.push(...tri);continue;}
      for(const k of tri){
        if(!remap.has(k)){
          remap.set(k,crown.positions.length/3);
          crown.positions.push(...cap.positions.slice(k*3,k*3+3));
          crown.colors.push(...cap.colors.slice(k*3,k*3+3));
        }
        crown.indices.push(remap.get(k));
      }
    }
    const used=[...new Set(bodyIndices)];
    const bodyMap=new Map(used.map((vertex,index)=>[vertex,index]));
    cap.positions=used.flatMap(k=>cap.positions.slice(3*k,3*k+3));
    cap.colors=used.flatMap(k=>cap.colors.slice(3*k,3*k+3));
    cap.indices=bodyIndices.map(k=>bodyMap.get(k));
  }
  if(swept){
    const coil=new THREE.SphereGeometry(1,24,10);
    const knot=coil.attributes.position;
    for(let i=0;i<knot.count;i++){
      const x=knot.getX(i),y=knot.getY(i),z=knot.getZ(i);
      const radius=1+.075*(1-y*y)*Math.cos(4*Math.atan2(x,z)+4.5*y);
      knot.setXYZ(i,x*radius,y,z*radius);
    }
    coil.computeVertexNormals();
    const bun=new THREE.Mesh(coil,M('#74696b'));
    bun.name='low-chignon';
    bun.scale.set(.275,.209,.219);bun.position.set(.145,.226,-.498);
    bun.rotation.z=.35;hair.add(bun);
  }

  for(const [surface,parent,name] of [[cap,hair,'sculpted-hair'],[crown,top,'crown-waves']]){
    if(!surface.indices.length)continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(surface.positions,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(surface.colors,3));
    geo.setIndex(surface.indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo,material);
    mesh.name = name;
    parent.add(mesh);
  }
  hair.add(top);
  return hair;
}

// ---------- 호미: 나무 자루 + 쇠테 + ㄱ자로 굽은 목 + 끝이 뾰족한 세모 날 ----------
function buildHoe(){
  const grp=new THREE.Group();grp.name='hoe';
  const wood=M('#9a6a3c',{flat:false,r:.8}),woodD=M('#6e4726',{flat:false}),iron=M('#62666d',{r:.5,m:.5}),edge=M('#d7dadf',{r:.3,m:.8});
  // 자루 (손잡이 끝이 둥근 살짝 굵은 막대) y -0.1 ~ 0.3
  const handle=new THREE.Mesh(new THREE.LatheGeometry([[0,-.12],[.03,-.115],[.04,-.09],[.036,0],[.033,.2],[.03,.29],[0,.3]].map(p=>new THREE.Vector2(p[0],p[1])),12),wood);grp.add(handle);
  for(const y of [-.03,.06,.15]){const g=new THREE.Mesh(new THREE.TorusGeometry(.036,.003,4,12),woodD);g.rotation.x=Math.PI/2;g.position.y=y;grp.add(g);} // 나뭇결 띠
  const ferrule=new THREE.Mesh(new THREE.CylinderGeometry(.034,.036,.05,12),iron);ferrule.position.y=.3;grp.add(ferrule);
  // 굽은 쇠목: 위로 올라갔다 앞(+Z)으로 꺾여 아래로 내려와요
  const neckCurve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,.32,0),new THREE.Vector3(0,.4,.01),new THREE.Vector3(0,.45,.06),new THREE.Vector3(0,.44,.13),new THREE.Vector3(0,.4,.17)]);
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(neckCurve,16,.012,6,false),iron));
  // 날: 끝이 뾰족한 세모(호미 특유의 비대칭 삼각형), 살짝 오목하게 휘게 정점을 밀어요
  const sh=new THREE.Shape();sh.moveTo(-.05,0);sh.quadraticCurveTo(-.075,-.07,-.02,-.17);sh.lineTo(.0,-.2);sh.quadraticCurveTo(.07,-.1,.07,-.01);sh.quadraticCurveTo(.01,.02,-.05,0);
  const bg=new THREE.ExtrudeGeometry(sh,{depth:.008,bevelEnabled:true,bevelThickness:.003,bevelSize:.003,bevelSegments:1,curveSegments:8});
  const pa=bg.attributes.position;for(let i=0;i<pa.count;i++){const x=pa.getX(i);pa.setZ(i,pa.getZ(i)+x*x*2.2);}bg.computeVertexNormals();
  const blade=new THREE.Mesh(bg,iron);blade.position.set(0,.405,.17);blade.rotation.set(-.35,Math.PI/2,0);grp.add(blade);
  // 날 끝의 닳아서 반짝이는 테두리
  const eg=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-.065,-.07,0),new THREE.Vector3(-.03,-.15,0),new THREE.Vector3(0,-.198,0),new THREE.Vector3(.045,-.13,0),new THREE.Vector3(.066,-.04,0)]),14,.004,4,false);
  const ed=new THREE.Mesh(eg,edge);ed.position.copy(blade.position);ed.rotation.copy(blade.rotation);ed.translateZ(.006);grp.add(ed);
  grp.scale.setScalar(1.25);return grp;
}

// ---------- 얼굴 장치: 눈·눈썹·코·입·볼·주름을 한 묶음으로, 표정 값으로 함께 바뀌어요 ----------
const EXPR={
  //        눈뜸L  눈뜸R  눈썹기울기L/R  눈썹높이L/R   눈동자  시선x  입        볼    이마주름 코찡긋 눈웃음
  neutral:{oL:.93,oR:.93,bT:[.14,.14],bY:[0,0],     iris:1,  lx:0,  mouth:'smile', blush:.22, fw:.6, sc:0, happy:0},
  sleep:  {oL:0,  oR:0,  bT:[.05,.05],bY:[-.01,-.01],iris:1, lx:0,  mouth:'snore', blush:.6, fw:.3, sc:0, happy:0},
  stir:   {oL:.18,oR:.12,bT:[.32,.32],bY:[.01,.01], iris:1,  lx:0,  mouth:'frown', blush:.5, fw:.8, sc:.3,happy:0},
  oing:   {oL:0,  oR:1.12,bT:[.05,.32],bY:[-.015,.06],iris:.72,lx:-.012,mouth:'o',  blush:.5, fw:.9, sc:0, happy:0},
  shock:  {oL:1.15,oR:1.15,bT:[.28,.28],bY:[.07,.07],iris:.7, lx:0,  mouth:'shout', blush:.4, fw:1.4,sc:0, happy:0},
  angry:  {oL:.72,oR:.72,bT:[-.45,-.45],bY:[-.02,-.02],iris:.9,lx:0, mouth:'shout', blush:1,  fw:.4, sc:1, happy:0},
  grumble:{oL:.6, oR:.6, bT:[-.35,-.35],bY:[-.015,-.015],iris:1,lx:.01,mouth:'frown',blush:.8, fw:.4, sc:.6,happy:0},
  pleased:{oL:0,  oR:0,  bT:[.22,.22],bY:[.02,.02], iris:1,  lx:0,  mouth:'grin',  blush:.9, fw:.5, sc:0, happy:1},
  smug:   {oL:.6, oR:.85,bT:[-.1,.2], bY:[-.01,.05],iris:1,  lx:.012,mouth:'smirk',blush:.6, fw:.5, sc:.2,happy:0},
};
// All five strips follow one convex eye surface. The iris stays round as the
// aperture closes; both lid margins meet on exactly the same curve.
function makeEye(side, variant, materials) {
  const group = new THREE.Group();
  group.position.set(side * .168, .37, .418);
  group.rotation.y = side * .16;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f4ece0';
  ctx.fillRect(0, 0, 128, 128);
  for (const [x,y,r,color] of [[64,64,29,'#49382d'],[64,64,25,'#795638'],
    [64,64,15,'#241b19'],[56,55,5,'#fff8e7']]) {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const sclera = new THREE.MeshStandardMaterial({map, roughness:.48});
  const width = variant === 'A' ? .077 : .073;
  const height = variant === 'A' ? .050 : .054;
  // Bottom to top: lower lid, exposed eye, lash, upper lid, fold and brow pad.
  const bands = [materials.lid, sclera, materials.lash, materials.lid, materials.fold, materials.lid];
  const columns = 16;
  const rows = 3;
  const geometry = new THREE.BufferGeometry();
  const position = new THREE.Float32BufferAttribute(new Float32Array(bands.length*(columns+1)*(rows+1)*3),3);
  const uv = new THREE.Float32BufferAttribute(new Float32Array(position.count*2),2);
  const indices = [];
  bands.forEach((_,band)=>{
    const start = indices.length;
    for(let x=0;x<columns;x++) for(let y=0;y<rows;y++){
      const i=(band*(columns+1)+x)*(rows+1)+y, j=i+rows+1;
      indices.push(i,j,i+1,j,j+1,i+1);
    }
    geometry.addGroup(start, indices.length-start, band);
  });
  geometry.setIndex(indices); geometry.setAttribute('position',position); geometry.setAttribute('uv',uv);
  const mesh = new THREE.Mesh(geometry,bands);
  // Analytic normals stay smooth across strip boundaries and at full closure.
  const normal = new THREE.Float32BufferAttribute(new Float32Array(position.count*3),3);
  geometry.setAttribute('normal',normal);
  group.add(mesh);
  function pose(open, happy, gaze, iris) {
    const v = new THREE.Vector3();
    for(let col=0;col<=columns;col++){
      const x=2*col/columns-1, arc=Math.max(0,1-x*x);
      const seam=(-.24+1.02*happy)*arc-.10*side*x;
      const lower=seam-.36*arc*open, upper=seam+.84*arc*open;
      const edge=[seam-arc*.94,lower,upper,upper+(.09+.16*happy*(1-open))*arc,
        upper+(.36-.16*open)*arc,upper+(.40-.16*open)*arc,seam+1.5*arc];
      bands.forEach((_,band)=>{
        for(let row=0;row<=rows;row++){
          const i=(band*(columns+1)+col)*(rows+1)+row;
          const y=THREE.MathUtils.lerp(edge[band],edge[band+1],row/rows);
          position.setXYZ(i,width*x,height*y,.046-.026*x*x-.010*y*y);
          v.set(.052*x/width,.020*y/height,1).normalize();
          normal.setXYZ(i,v.x,v.y,v.z);
          uv.setXY(i,.5+(width*x-gaze)/(.14*iris),.5+height*y/(.14*iris));
        }
      });
    }
    position.needsUpdate=uv.needsUpdate=normal.needsUpdate=true;
  }
  return {group,pose};
}

function buildFaceRig(variant,skinMat){
  // 얼굴 살은 몸 텍스처의 피부 칸을 그대로 써서 색·명암이 이어지게 해요
  const sk=(g)=>{const n=g.attributes.position.count;const uv=new Float32Array(n*2);for(let i=0;i<n;i++){uv[i*2]=.0625;uv[i*2+1]=.17;}g.setAttribute('uv',new THREE.BufferAttribute(uv,2));return g;};
  const grp=new THREE.Group();grp.name='face-rig';
  const skinHex=variant==='A'?'#ffe0cc':'#fbdcc6';
  const skin=skinMat,skinS=M(variant==='A'?'#f3c2aa':'#eebfa5',{flat:false,opacity:.55});
  const line=M('#bb8972',{flat:false}),lip=M('#ac6565',{flat:false}),dark=M('#5a1f26',{flat:false}),tooth=M('#fff8ec',{flat:false});
  const lidM=M(variant==='A'?'#f4c9ad':'#edc2a5',{flat:false}),lash=M('#513a34',{flat:false}),browM=M(variant==='A'?'#493b39':'#95877c');
  // --- 코: 미간에서 내려오는 콧대 + 둥근 코끝 + 콧방울 + 콧구멍. 눈머리 쪽 그늘로 눈과 이어요.
  const nose=new THREE.Group();nose.name='nose';grp.add(nose);
  const bridge=new THREE.Mesh(sk(new THREE.CapsuleGeometry(.028,.12,4,8)),skin);bridge.position.set(0,.335,.47);bridge.rotation.x=-.42;nose.add(bridge);
  const tip=new THREE.Mesh(sk(new THREE.SphereGeometry(.048,14,10)),skin);tip.scale.set(1,.92,.85);tip.position.set(0,.262,.528);nose.add(tip);
  for(const sd of [-1,1]){const al=new THREE.Mesh(sk(new THREE.SphereGeometry(.029,10,8)),skin);al.position.set(sd*.043,.238,.505);nose.add(al);
    const nh=new THREE.Mesh(new THREE.CircleGeometry(.009,8),dark);nh.position.set(sd*.022,.218,.522);nh.rotation.x=Math.PI/2+.15;nh.scale.set(1.4,1,1);nose.add(nh);
    const sh=new THREE.Mesh(new THREE.CircleGeometry(.05,14),skinS);sh.position.set(sd*.09,.35,.448);sh.rotation.y=sd*.45;sh.scale.set(.6,1,1);grp.add(sh);} // 눈머리 그늘
  const scrunch=new THREE.Group();scrunch.visible=false;nose.add(scrunch); // 코 찡긋 주름
  for(const k of [0,1]){const w=new THREE.Mesh(new THREE.TorusGeometry(.03,.006,4,8,Math.PI*.8),line);w.position.set(0,.36+k*.022,.49);w.rotation.z=Math.PI*.1;scrunch.add(w);}
  const reliefStart=grp.children.length;
  // --- 볼 홍조
  const tint=document.createElement('canvas');tint.width=tint.height=64;
  const paint=tint.getContext('2d'),fade=paint.createRadialGradient(32,32,0,32,32,32);
  fade.addColorStop(0,'rgba(250,128,120,1)');fade.addColorStop(.55,'rgba(250,128,120,.75)');fade.addColorStop(1,'rgba(250,128,120,0)');
  paint.fillStyle=fade;paint.fillRect(0,0,64,64);
  const blushM=M('#ffffff',{opacity:.5,flat:false});blushM.map=new THREE.CanvasTexture(tint);
  blushM.map.colorSpace=THREE.SRGBColorSpace;blushM.depthWrite=false;
  blushM.polygonOffset=true;blushM.polygonOffsetFactor=-4;blushM.polygonOffsetUnits=-4; // 볼 곡면 사이로 파고들어 조각나 보이지 않게
  const cheeks=[];
  for(const x of [-.29,.29]){const b=new THREE.Mesh(new THREE.PlaneGeometry(.15,.13,5,4),blushM);b.position.set(x,.22,.425);b.rotation.y=x*1.1;grp.add(b);cheeks.push(b);}
  // --- 이마 주름 (놀라면 진해지고 많아져요)
  const fw=[];for(const [y,w] of [[.5,.17],[.555,.13],[.6,.1]]){const t=new THREE.Mesh(new THREE.TorusGeometry(w,.004,4,18,Math.PI*.5),line);t.position.set(0,y-w*.8,.455);t.rotation.z=Math.PI*.25;grp.add(t);fw.push(t);}
  for(const x of [-.14,.14]){const t=new THREE.Mesh(new THREE.TorusGeometry(.08,.008,4,10,Math.PI*.45),line);t.position.set(x*1.05,.17,.47);t.rotation.z=x>0?-.35:Math.PI*.8;grp.add(t);}
  const crows=[];for(const sd of [-1,1]){for(const k of [-1,0,1]){const c=new THREE.Mesh(new THREE.BoxGeometry(.041,.004,.005),line);c.position.set(sd*.275,.37+k*.028,.39);c.rotation.set(0,sd*.9,k*.35*sd);grp.add(c);crows.push(c);}
    const bag=new THREE.Mesh(new THREE.TorusGeometry(.055,.008,4,10,Math.PI*.6),line);bag.position.set(sd*.175,.31,.448);bag.rotation.z=Math.PI*1.2;grp.add(bag);}
  const chin=new THREE.Mesh(new THREE.TorusGeometry(.06,.008,4,10,Math.PI*.6),line);chin.position.set(0,.045,.4);chin.rotation.z=Math.PI*1.2;grp.add(chin);
  const relief=grp.children.slice(reliefStart);
  // --- 눈
  const eyes=[];
  for(const sd of [-1,1]){
    const eye=makeEye(sd,variant,{lid:lidM,lash,fold:line});
    grp.add(eye.group);
    const b=new THREE.Group();b.position.set(sd*.175,.475,.425);grp.add(b);
    // 눈썹: 숱이 많은 쪽(눈머리)이 굵고 끝이 가늘어지는 세 마디
    for(const [k,r] of [[-1,.024],[0,.021],[1,.016]]){const m=new THREE.Mesh(new THREE.SphereGeometry(r,8,6),browM);m.scale.set(1.9,1,1);m.position.x=k*.04*sd;b.add(m);}
    eyes.push({eye,brow:b,sd});
  }
  // --- 입
  const mouth=new THREE.Group();mouth.name='mouth';mouth.position.set(0,.115,.43);grp.add(mouth);
  const shapes={};
  // Two tapered lips share the corner points; the central groove stays in shadow.
  for(const [name,bend,tilt] of [['smile',.017,0],['frown',-.015,0],['smirk',.010,.014]]){
    const lips=new THREE.Group();
    for(const upper of [false,true]){
      const vertices=[],indices=[];
      for(let i=0;i<=16;i++){
        const x=i/8-1, pad=1-x*x, y=bend*x*x+tilt*x;
        const thick=upper ? .012*(1-.4*Math.exp(-25*x*x)) : -.016;
        for(const [dy,z] of [[0,0],[thick*.5,.007],[thick,-.002]])
          vertices.push(x*.064,y+dy*pad,z*pad-.005*x*x);
        if(i>0) for(let j=0;j<2;j++){
          const n=3*i+j;
          if(upper) indices.push(n-3,n,n-2,n,n+1,n-2);
          else indices.push(n-3,n-2,n,n,n-2,n+1);
        }
      }
      const g=new THREE.BufferGeometry();g.setIndex(indices);
      g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.computeVertexNormals();
      lips.add(new THREE.Mesh(g,lip));
    }
    shapes[name]=lips;
  }
  shapes.snore=new THREE.Group();{const o=new THREE.Mesh(new THREE.CircleGeometry(.026,12),dark);shapes.snore.add(o);shapes.snore.add(new THREE.Mesh(new THREE.TorusGeometry(.028,.009,5,12),lip));}
  shapes.o=new THREE.Group();{const o=new THREE.Mesh(new THREE.CircleGeometry(.016,10),dark);shapes.o.add(o);shapes.o.add(new THREE.Mesh(new THREE.TorusGeometry(.018,.008,5,10),lip));}
  shapes.shout=new THREE.Group();{const h=new THREE.Mesh(new THREE.CircleGeometry(.06,14),dark);h.scale.set(1.25,.85,1);shapes.shout.add(h);
    const tt=new THREE.Mesh(new THREE.BoxGeometry(.1,.022,.01),tooth);tt.position.set(0,.036,.004);shapes.shout.add(tt);
    const tg=new THREE.Mesh(new THREE.CircleGeometry(.03,10),M('#d76b7b',{flat:false}));tg.position.set(0,-.025,.003);tg.scale.set(1.4,.7,1);shapes.shout.add(tg);
    const r=new THREE.Mesh(new THREE.TorusGeometry(.062,.011,5,16),lip);r.scale.set(1.25,.85,1);shapes.shout.add(r);}
  // The base head already has a raised mouth plane. Follow its ridge so
  // the upper lip, curved tooth line and lower lip read as one silhouette.
  const grin=new THREE.BufferGeometry();
  const points=[], triangles=[];
  const smileSegments=20;
  const smileMaterials=[lip,dark,tooth,lip];
  const crossSection=[
    [-.046,.001],[-.034,.007],[-.016,.005],[-.003,.006],[.007,.002]
  ];
  for(let i=0;i<=smileSegments;i++){
    const x=2*i/smileSegments-1, fullness=1-x*x;
    const smileY=.047+.019*x*x;
    const front=.010-.021*x*x;
    for(const [y,z] of crossSection) points.push(.091*x,smileY+y*fullness,front+z*fullness);
  }
  for(let band=0;band<smileMaterials.length;band++){
    const start=triangles.length;
    for(let i=0;i<smileSegments;i++){
      const v=i*5+band;
      triangles.push(v,v+5,v+1,v+5,v+6,v+1);
    }
    grin.addGroup(start,triangles.length-start,band);
  }
  grin.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  grin.setIndex(triangles);grin.computeVertexNormals();
  shapes.grin=new THREE.Mesh(grin,smileMaterials);
  for(const k in shapes){shapes[k].position.z+=.005;mouth.add(shapes[k]);}
  // --- 표정 적용 (값 사이를 부드럽게 섞어요; 입 모양은 중간에 바뀌어요)
  const cur={...EXPR.neutral,bT:[...EXPR.neutral.bT],bY:[...EXPR.neutral.bY]};
  let blinkWeight=0;
  const apply=(P)=>{
    for(const E of eyes){const L=E.sd<0;const o=L?P.oL:P.oR;
      E.eye.pose(o*(1-blinkWeight),P.happy,P.lx,P.iris);const i=L?0:1;
      E.brow.rotation.z=P.bT[i]*E.sd*-1;E.brow.position.y=.475+P.bY[i];}
    for(const k in shapes)shapes[k].visible=k===P.mouth;
    for(const c of cheeks){c.material.opacity=Math.min(1,.4+.6*P.blush);}
    fw.forEach((t,i)=>{t.visible=P.fw>i*.5;t.scale.setScalar(1+(P.fw-1)*.08);});
    scrunch.visible=P.sc>.5;nose.position.y=P.sc*.008;crows.forEach(c=>c.scale.x=1+P.happy*.6+P.sc*.3);
  };
  let target=EXPR.neutral,blend=1,from=null,dur=.15;
  grp.userData.set=(name,d=.15)=>{const T=EXPR[name]||EXPR.neutral;from={...cur,bT:[...cur.bT],bY:[...cur.bY]};target={...T};blend=d>0?0:1;dur=d;if(d<=0){Object.assign(cur,T,{bT:[...T.bT],bY:[...T.bY]});apply(cur);}};
  grp.userData.tick=(dt)=>{if(blend>=1||!from)return;blend=Math.min(1,blend+dt/dur);const k=blend*blend*(3-2*blend);
    for(const key of ['oL','oR','iris','lx','blush','fw','sc','happy'])cur[key]=THREE.MathUtils.lerp(from[key],target[key],k);
    for(const i of [0,1]){cur.bT[i]=THREE.MathUtils.lerp(from.bT[i],target.bT[i],k);cur.bY[i]=THREE.MathUtils.lerp(from.bY[i],target.bY[i],k);}
    cur.mouth=k<.5?from.mouth:target.mouth;apply(cur);};
  grp.userData.setBlink=(weight)=>{blinkWeight=THREE.MathUtils.clamp(weight,0,1);apply(cur);};
  // Fit each relief to the skinned cheek/forehead once in bind pose.
  grp.userData.fitRelief=(headMesh)=>{
    grp.updateWorldMatrix(true,true);
    const ray=new THREE.Raycaster(), local=new THREE.Vector3(), dir=new THREE.Vector3(0,0,-1).transformDirection(grp.matrixWorld);
    for(const mark of relief){
      const pos=mark.geometry.attributes.position;
      for(let i=0;i<pos.count;i++){
        local.fromBufferAttribute(pos,i);
        const depth=local.z;
        grp.worldToLocal(mark.localToWorld(local));local.z=1.4;
        ray.set(grp.localToWorld(local),dir);
        const hit=ray.intersectObject(headMesh,false)[0];
        if(!hit)continue;
        grp.worldToLocal(hit.point);hit.point.z+=.004+depth*.55;
        mark.worldToLocal(grp.localToWorld(hit.point));pos.setXYZ(i,hit.point.x,hit.point.y,hit.point.z);
      }
      pos.needsUpdate=true;mark.geometry.computeVertexNormals();mark.geometry.computeBoundingSphere();
    }
  };
  grp.userData.mouth=mouth;grp.userData.expr=EXPR;
  apply(cur);
  return grp;
}

function buildSunglasses(){
  const grp=new THREE.Group();grp.name='sunglasses';
  const gold=M('#e2b43c',{r:.35,m:.6,flat:false}),lens=M('#5a2a12',{opacity:.78,r:.2,flat:false});
  for(const x of [-.15,.15]){
    const rim=new THREE.Mesh(new THREE.TorusGeometry(.13,.018,6,20),gold);rim.position.set(x,0,0);grp.add(rim);
    const l=new THREE.Mesh(new THREE.CircleGeometry(.125,20),lens);l.position.set(x,0,-.005);grp.add(l);}
  const br=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.06,6),gold);br.rotation.z=Math.PI/2;grp.add(br);
  for(const s of [-1,1]){const arm=new THREE.Mesh(new THREE.BoxGeometry(.02,.02,.42),gold);arm.position.set(s*.28,0,-.21);grp.add(arm);}
  return grp;
}
function buildRoundGlasses(tailor=false){
  const grp=new THREE.Group();grp.name='round-glasses';
  const wire=M('#3a3a3a',{r:.4,m:.5,flat:false}),lens=M('#dff3ff',{opacity:.25,r:.05,flat:false});
  for(const x of [-.14,.14]){const rim=new THREE.Mesh(new THREE.TorusGeometry(.1,.012,6,20),wire);rim.position.x=x;grp.add(rim);
    const l=new THREE.Mesh(new THREE.CircleGeometry(.095,20),lens);l.position.set(x,0,-.004);grp.add(l);}
  const br=new THREE.Mesh(new THREE.TorusGeometry(.04,.01,4,8,Math.PI),wire);br.position.y=.01;grp.add(br);
  const temples=tailor ? M('#ac864d',{m:.48,r:.38}) : wire;
  for(const side of [-1,1]){
    if(tailor){
      const path=new THREE.CatmullRomCurve3([[.24,0,0],[.32,.004,-.08],[.42,.006,-.25],
        [.45,.006,-.38],[.439,-.025,-.43]].map(([x,y,z])=>new THREE.Vector3(side*x,y,z)));
      grp.add(new THREE.Mesh(new THREE.TubeGeometry(path,10,.008,5,false),temples));
    }else{
      const arm=new THREE.Mesh(new THREE.BoxGeometry(.015,.015,.42),wire);
      arm.position.set(side*.25,0,-.21);grp.add(arm);
    }
  }
  return grp;
}
function buildStrawHat(){
  const grp=new THREE.Group();grp.name='straw-hat';
  const straw=M('#e3c27a'),strawD=M('#c9a45a'),band=M('#d8342c');
  const brim=new THREE.Mesh(new THREE.CylinderGeometry(.95,1.0,.05,18),straw);grp.add(brim);
  const crown=new THREE.Mesh(new THREE.CylinderGeometry(.42,.52,.36,14),strawD);crown.position.y=.2;grp.add(crown);
  const top=new THREE.Mesh(new THREE.SphereGeometry(.42,14,6,0,Math.PI*2,0,Math.PI/2),strawD);top.scale.y=.35;top.position.y=.38;grp.add(top);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(.535,.535,.12,14,1,true),band);b.position.y=.09;grp.add(b);
  // 두건 매듭 꼬리
  for(const r of [-.35,.35]){const tail=new THREE.Mesh(new THREE.BoxGeometry(.1,.26,.03),band);tail.position.set(-.5,-.02,-.2+r*.3);tail.rotation.set(0,Math.PI/2,r);grp.add(tail);}
  return grp;
}
function buildGoldChain(){
  const g=new THREE.Group();g.name='gold-chain';const gold=M('#e2b43c',{r:.3,m:.7,flat:false});
  const t=new THREE.Mesh(new THREE.TorusGeometry(.2,.022,6,20,Math.PI),gold);t.rotation.z=Math.PI;g.add(t);
  const pend=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.02,12),gold);pend.rotation.x=Math.PI/2;pend.position.y=-.24;g.add(pend);return g;
}
function buildPatches(){
  const grp=new THREE.Group();grp.name='denim-patches';
  const defs=[['#ffd23f',[.17,.06,.36],'flower'],['#d62828',[-.2,-.06,.37],'pepper'],['#ffffff',[.05,-.24,.37],'bowl']];
  for(const [col,p,k] of defs){
    let m;if(k==='pepper'){m=new THREE.Mesh(new THREE.ConeGeometry(.05,.16,8),M(col));m.rotation.z=2.4;}
    else if(k==='bowl'){m=new THREE.Mesh(new THREE.SphereGeometry(.07,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),M(col));}
    else{m=new THREE.Mesh(new THREE.CircleGeometry(.07,5),M(col));}
    m.position.set(...p);grp.add(m);}
  return grp;
}
function buildApron(tex){
  const g=new THREE.CylinderGeometry(.4,.47,.5,16,1,true,-Math.PI*.42,Math.PI*.84);
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:tex,roughness:.85,side:THREE.DoubleSide,flatShading:true}));
  m.name='apron';return m;
}
function buildTosi(tex){
  const g=new THREE.CylinderGeometry(.115,.13,.26,10,1,true);
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:tex,roughness:.85,side:THREE.DoubleSide,flatShading:true}));
  m.rotation.z=Math.PI/2;m.name='tosi';return m;
}
function buildSpeech(){
  const cv=document.createElement('canvas');cv.width=1024;cv.height=320;
  const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false}));
  sp.scale.set(2.6,.81,1);sp.visible=false;sp.renderOrder=10;sp.name='speech';
  sp.userData.draw=(text,angry=false)=>{const c=cv.getContext('2d');c.clearRect(0,0,1024,320);
    c.fillStyle=angry?'#fff1c9':'#ffffff';c.strokeStyle='#2a1d1a';c.lineWidth=10;
    c.beginPath();c.roundRect(20,20,984,220,60);c.fill();c.stroke();
    c.beginPath();c.moveTo(470,236);c.lineTo(520,310);c.lineTo(560,236);c.fill();c.stroke();
    c.fillStyle='#fff';c.fillRect(474,226,82,16);c.fillStyle=angry?'#fff1c9':'#ffffff';c.fillRect(474,226,82,16);
    c.fillStyle='#2a1d1a';c.font='bold 64px "Noto Sans KR","Noto Sans CJK KR",sans-serif';c.textAlign='center';c.textBaseline='middle';
    const lines=String(text).split('\n');lines.forEach((l,i)=>c.fillText(l,512,130+(i-(lines.length-1)/2)*72));
    tex.needsUpdate=true;sp.visible=!!text;};
  return sp;
}

// ---------- 몸 표면에 붙이는 디테일 (바인드 자세에서 레이캐스트로 표면을 찾고 가장 가까운 뼈에 붙여요) ----------
function surfaceKit(model,bones){
  const rc=new THREE.Raycaster();
  const hit=(mesh,x,y,back=false)=>{rc.set(new THREE.Vector3(x,y,back?-3:3),new THREE.Vector3(0,0,back?1:-1));
    const h=rc.intersectObject(mesh,false)[0];if(!h)return null;
    const n=h.face.normal.clone().transformDirection(mesh.matrixWorld);if((back?-1:1)*n.z<0)n.negate();return {p:h.point,n};};
  const boneFor=y=>y>.9?bones.chest:y>.6?bones.spine:bones.hips;
  const place=(obj,bone)=>{model.add(obj);obj.updateMatrixWorld(true);bone.attach(obj);obj.traverse(m=>{if(m.isMesh)m.castShadow=true;});return obj;};
  // 표면 위 한 점에 납작한 물체를 법선 방향으로 붙여요
  const stick=(mesh,x,y,obj,{back=false,off=.006,bone=null,spin=0}={})=>{const h=hit(mesh,x,y,back);if(!h)return null;
    obj.position.copy(h.p).addScaledVector(h.n,off);obj.lookAt(h.p.clone().add(h.n));obj.rotateZ(spin);return place(obj,bone||boneFor(y));};
  // 표면을 따라가는 띠·선 (2D 점 목록 → 표면 위 튜브)
  const strip=(mesh,pts,mat,{r=.012,back=false,off=.008,bone=null,seg=6}={})=>{const vs=[];
    for(const [x,y] of pts){const h=hit(mesh,x,y,back);if(h)vs.push(h.p.clone().addScaledVector(h.n,off));}
    if(vs.length<2)return null;const curve=new THREE.CatmullRomCurve3(vs);
    const m=new THREE.Mesh(new THREE.TubeGeometry(curve,vs.length*6,r,seg,false),mat);
    const yAvg=pts.reduce((a,p)=>a+p[1],0)/pts.length;return place(m,bone||boneFor(yAvg));};
  // 점선 바느질 (표면을 따라 짧은 막대)
  const stitch=(mesh,pts,mat,{back=false,step=.035,bone=null}={})=>{const vs=[];
    for(const [x,y] of pts){const h=hit(mesh,x,y,back);if(h)vs.push([h.p.clone().addScaledVector(h.n,.009),h.n]);}
    if(vs.length<2)return;const curve=new THREE.CatmullRomCurve3(vs.map(v=>v[0]));const L=curve.getLength();const geos=[];const o=new THREE.Object3D();
    for(let d=0;d<L;d+=step){const t=d/L,p=curve.getPointAt(t),tan=curve.getTangentAt(t);
      o.position.copy(p);o.lookAt(p.clone().add(tan));o.updateMatrix();geos.push(new THREE.BoxGeometry(.006,.006,step*.55).applyMatrix4(o.matrix));}
    const g=new THREE.Mesh(mergeGeometries(geos),mat); // 바늘땀은 한 덩어리로 합쳐 그리기 횟수를 줄여요
    const yAvg=pts.reduce((a,p)=>a+p[1],0)/pts.length;model.add(g);g.updateMatrixWorld(true);(bone||boneFor(yAvg)).attach(g);};
  return {hit,stick,strip,stitch,place};
}
const ring=(r,t,mat)=>new THREE.Mesh(new THREE.TorusGeometry(r,t,6,18),mat);

function detailA(model,bones,K){
  const body=model.getObjectByName('Rogue_Body');
  const teal=M('#1fb3a5'),yellow=M('#ffd23f'),white=M('#f7f4ee'),metal=M('#d8dde2',{r:.3,m:.7,flat:false}),pink=M('#c81e62');
  // 지퍼: 이빨 + 손잡이
  for(let y=.66;y<=.95;y+=.022){const z=new THREE.Mesh(new THREE.BoxGeometry(.03,.009,.008),metal);K.stick(body,0,y,z,{off:.004});}
  const pull=new THREE.Mesh(new THREE.BoxGeometry(.03,.07,.012),metal);K.stick(body,.025,.9,pull,{off:.012});
  // 90년대 배색 갈매기 줄 (청록·노랑)
  K.strip(body,[[-.34,.92],[-.2,.82],[0,.76],[.2,.82],[.34,.92]],teal,{r:.028});
  K.strip(body,[[-.35,.86],[-.2,.755],[0,.7],[.2,.755],[.35,.86]],yellow,{r:.014});
  K.strip(body,[[-.34,.92],[-.2,.82],[0,.76],[.2,.82],[.34,.92]],teal,{r:.028,back:true});
  // 가슴 주머니 덮개 + 똑딱단추
  const flap=new THREE.Mesh(new THREE.BoxGeometry(.13,.045,.02),pink);K.stick(body,.2,.71,flap,{off:.012});
  const snap=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.012,10),metal);snap.rotation.x=Math.PI/2;K.stick(body,.2,.7,snap,{off:.024});
  // 소매 끝 고무단 줄무늬
  for(const sd of ['l','r']){const b=bones['lowerarm'+sd];const x=(sd==='l'?1:-1)*.6;
    for(const dx of [0,.035]){const r=ring(.112,.012,dx?yellow:teal);r.rotation.y=Math.PI/2;r.position.set(x-(sd==='l'?dx:-dx),1.107,0);K.place(r,b);}}
  // 운동화 밑창·줄·끈
  for(const sd of ['l','r']){const x=sd==='l'?.168:-.168;const f=bones['foot'+sd];
    const sole=new THREE.Mesh(new THREE.BoxGeometry(.25,.045,.4),M('#e9e2d6'));sole.position.set(x,.022,.065);K.place(sole,f);
    const st=new THREE.Mesh(new THREE.BoxGeometry(.012,.04,.22),pink);st.position.set(x+(sd==='l'?.122:-.122),.1,.08);st.rotation.x=-.25;K.place(st,f);
    for(const k of [0,1,2]){const l=new THREE.Mesh(new THREE.BoxGeometry(.11,.012,.016),pink);l.position.set(x,.17-k*.02,.17+k*.03);l.rotation.x=-.6;K.place(l,f);}}
}
function detailC(model,bones,K){
  const body=model.getObjectByName('Rogue_Body');
  const thread=M('#e8a33d'),btn=M('#b9b2a4',{r:.35,m:.6,flat:false}),denimD=M('#3d5f94');
  // 앞여밈 띠 + 단추
  K.strip(body,[[.035,.66],[.035,.8],[.035,.95]],denimD,{r:.016});
  for(const y of [.7,.78,.86]){const b=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.012,10),btn);b.rotation.x=Math.PI/2;K.stick(body,.035,y,b,{off:.02});}
  // 가슴 주머니 2개 (덮개 + 바느질 + 단추)
  for(const sd of [-1,1]){const fx=sd*.2;
    const flap=new THREE.Mesh(new THREE.BoxGeometry(.13,.05,.02),denimD);K.stick(body,fx,.86,flap,{off:.012});
    K.stitch(body,[[fx-.07,.84],[fx-.07,.74],[fx+.07,.74],[fx+.07,.84]],thread);
    const b=new THREE.Mesh(new THREE.CylinderGeometry(.013,.013,.012,10),btn);b.rotation.x=Math.PI/2;K.stick(body,fx,.85,b,{off:.026});}
  // 어깨 요크 바느질 (앞·뒤)
  K.stitch(body,[[-.36,.93],[-.15,.9],[.15,.9],[.36,.93]],thread);
  K.stitch(body,[[-.36,.93],[0,.88],[.36,.93]],thread,{back:true});
  // 앞치마 허리끈과 뒤 리본
  K.strip(body,[[-.36,.6],[-.2,.62],[0,.62],[.2,.62],[.36,.6]],M('#fbf1c7'),{r:.02});
  const bow=new THREE.Group();for(const sd of [-1,1]){const lp=new THREE.Mesh(new THREE.TorusGeometry(.045,.016,5,10),M('#fbf1c7'));lp.position.x=sd*.05;lp.scale.y=.7;bow.add(lp);}
  K.stick(body,0,.61,bow,{back:true,off:.02});
  // 장화 윗단
  for(const sd of ['l','r']){const x=sd==='l'?.168:-.168;const r=ring(.12,.022,M('#a81d1d'));r.rotation.x=Math.PI/2;r.position.set(x,.215,.04);K.place(r,bones['lowerleg'+sd]);}
}

function detailTailor(model,bones,K){
  const body=model.getObjectByName('Rogue_Body');
  const mint=M('#91c8ac'),ink=M('#386354'),brass=M('#c99e60');
  const button=new THREE.SphereGeometry(1,8,5);
  const box=(w,h,d,mat)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
  // Elliptical sections follow the Rogue torso measurements in bind pose.
  // The opening, hem and measuring tape follow the same fitted surface.
  const fabric=M('#843857',{flat:false}), rib=M('#71304d'), blouse=M('#e4d2b6');
  const outline=[[.425,.402,.36],[.50,.424,.38],[.66,.436,.385],
    [.82,.422,.389],[.96,.378,.370],[1.08,.31,.355],[1.15,.230,.292],[1.175,.192,.229]];
  function surface(angle,y,offset){
    const i=outline.findIndex(row=>row[0]>=y);
    const upper=outline[i<0 ? outline.length-1 : i], lower=outline[Math.max(0,i-1)];
    const t=upper===lower ? 0 : THREE.MathUtils.clamp((y-lower[0])/(upper[0]-lower[0]),0,1);
    const w=THREE.MathUtils.lerp(lower[1],upper[1],t);
    const d=THREE.MathUtils.lerp(lower[2],upper[2],t);
    return new THREE.Vector3((w+offset)*Math.sin(angle),y,-.032+(d+offset)*Math.cos(angle));
  }
  function panel(rows,steps,material,offset){
    const positions=[],indices=[];
    for(const [j,[y,start,end]] of rows.entries()){
      for(let k=0;k<=steps;k++){
        const angle=THREE.MathUtils.lerp(start,end,k/steps);
        positions.push(...surface(angle,y,offset).toArray());
        if(j && k){
          const v=j*(steps+1)+k;
          indices.push(v-steps-2,v-steps-1,v,v-steps-2,v,v-1);
        }
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geo.setIndex(indices);geo.computeVertexNormals();material.side=THREE.DoubleSide;
    K.place(new THREE.Mesh(geo,material),bones.chest);
  }
  const opening=[[.425,.12],[.485,.12],[.56,.12],[.65,.12],[.74,.14],[.84,.21],
    [.94,.32],[1.02,.47],[1.10,.65],[1.15,.73]];
  panel(opening.map(([y,a])=>[y,a,2*Math.PI-a]),48,fabric,.032);
  panel(opening.slice(0,2).map(([y,a])=>[y,a,2*Math.PI-a]),48,rib,.034);
  panel(opening.map(([y,a])=>[y,-a-.04,a+.04]),8,blouse,.030);
  for(const side of [-1,1]){
    const collar=M('#f0dfc6');
    const rows=[[.973,side*.24,side*.28],[1.050,side*.06,side*.45],[1.105,side*.04,side*.54]];
    panel(rows,4,collar,.040);
  }
  function pin(object,angle,y,offset){
    object.position.copy(surface(angle,y,offset));
    object.rotation.y=angle;
    return K.place(object,bones.chest);
  }
  for(const side of [-1,1]){
    const end=side===1 ? .746 : .69;
    const rows=[];
    for(let i=0;i<=14;i++){
      const t=i/14, y=end+(1.145-end)*t, a=side*(.60+.10*Math.sin(t*Math.PI));
      rows.push([y,a-.081,a+.081]);
      if(i%2===0)pin(box(.022,.006,.004,ink),a-.024,y+.004,.066);
    }
    panel(rows,3,mint,.060);
    const knit=new THREE.CylinderGeometry(.132,.137,.105,36);
    const loops=knit.attributes.position;
    for(let i=0;i<loops.count;i++){
      const x=loops.getX(i),z=loops.getZ(i);
      const relief=1+.025*Math.cos(18*Math.atan2(z,x));
      loops.setXYZ(i,x*relief,loops.getY(i),z*relief);
    }
    knit.computeVertexNormals();
    const cuff=new THREE.Mesh(knit,rib);
    cuff.rotation.z=Math.PI/2;cuff.position.set(side*.535,1.105,0);
    K.place(cuff,bones[side>0?'lowerarml':'lowerarmr']);
    const x=side*.168, gold=box(.113,.018,.02,brass);
    const foot=bones[side>0?'footl':'footr'];
    const shoe=model.getObjectByName(side>0?'Rogue_LegLeft':'Rogue_LegRight');
    const vamp=K.hit(shoe,x,.123);
    const front=vamp ? vamp.p.z : .20;
    gold.position.set(x,.123,front+.005);K.place(gold,foot);
    for(const end of [-1,1]){
      const clasp=ring(.018,.005,brass);
      clasp.position.set(x+end*.051,.123,front);K.place(clasp,foot);
    }
  }
  panel([[1.12,.67,2*Math.PI-.67],[1.145,.67,2*Math.PI-.67]],40,mint,.060);
  for(const y of [.527,.677,.83]){
    const stud=new THREE.Mesh(button,brass);stud.scale.set(.024,.024,.012);
    pin(stud,.20,y,.052);
  }
  const position=new THREE.Vector3(), source=body.geometry;
  const covered=Array.from({length:source.attributes.position.count},(_,i)=>{
    body.getVertexPosition(i,position).applyMatrix4(body.matrixWorld);
    return position.y>.42 && position.y<1.12;
  });
  const indices=[];
  for(let i=0;i<source.index.count;i+=3){
    const tri=[source.index.getX(i),source.index.getX(i+1),source.index.getX(i+2)];
    if(!tri.every(vertex=>covered[vertex]))indices.push(...tri);
  }
  body.geometry=source.clone();body.geometry.setIndex(indices);
  // Ease the upper back of the cardigan into the existing neckline.
  const collarBack=M('#863c58');
  panel([[1.115,.72,2*Math.PI-.72],[1.15,.72,2*Math.PI-.72],
    [1.175,.74,2*Math.PI-.74]],36,collarBack,.026);
  panel([[.44,-.036,.036],[.65,-.036,.036],[.85,-.036,.036],[1.035,-.036,.036]],3,M('#d8c4a7'),.038);
  for(const y of [.54,.71,.88,1.025]){
    const pearl=new THREE.Mesh(button,blouse);pearl.scale.set(.015,.015,.007);
    pin(pearl,0,y,.046);
  }
  const pocket=M('#73324c');
  for(const side of [-1,1]){
    const a=.70*side;
    panel([[.535,a-.21,a+.21],[.55,a-.235,a+.235],[.675,a-.235,a+.235]],6,pocket,.058);
  }
  const cloth=document.createElement('canvas');cloth.width=cloth.height=32;
  const brush=cloth.getContext('2d');
  brush.fillStyle='#f3ccb0';brush.fillRect(0,0,32,32);
  brush.fillStyle='rgba(180,53,56,.68)';
  brush.fillRect(0,0,16,32);brush.fillRect(0,0,32,16);
  const checks=new THREE.CanvasTexture(cloth);checks.colorSpace=THREE.SRGBColorSpace;
  checks.wrapS=checks.wrapT=THREE.RepeatWrapping;checks.repeat.set(8,4);
  const cushion=new THREE.Mesh(button,M('#ffffff',{map:checks}));cushion.scale.set(.059,.040,.038);
  pin(cushion,.69,.687,.064);
  for(const [a,y] of [[.60,.736],[.70,.749],[.81,.737]]){
    pin(box(.005,.057,.005,brass),a,y,.068);
    const tip=new THREE.Mesh(button,M('#edbf81'));tip.scale.setScalar(.011);
    pin(tip,a,y+.030,.068);
  }
  // Overlap the two trouser pieces at the animated knee.
  const charcoal=M('#49444a');
  for(const side of ['l','r']){
    const x=side==='l'?.168:-.168;
    for(const [bone,profile] of [
      ['upperleg',[[.125,.285],[.141,.34],[.16,.50],[.14,.56]]],
      ['lowerleg',[[.124,.13],[.135,.14],[.138,.182],[.131,.187],[.125,.26],[.13,.335]]]
    ]){
      const leg=new THREE.Mesh(new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),10),charcoal);
      leg.position.x=x;K.place(leg,bones[bone+side]);
    }
  }

}

export async function createHalmae({url=new URL('./Rogue.glb',import.meta.url).href,variant='A',height=1.45,onSfx=null}={}){
  const V=VARIANTS[variant];if(!V)throw new Error('unknown variant '+variant);
  const gltf=await new GLTFLoader().loadAsync(url);
  const model=gltf.scene;const root=new THREE.Group();root.name='halmae-'+variant;root.add(model);
  const bones={};let mat=null;
  model.traverse(o=>{if(o.isBone)bones[o.name]=o;
    if(o.isMesh){if(!KEEP.test(o.name)){o.visible=false;return;}o.castShadow=true;mat=o.material;}});
  const newMat=mat.clone();newMat.map=recolorTexture(mat.map.image,V.cells,variant==='D');newMat.roughness=.8;
  if(V.pattern)patchPattern(newMat,{cell:V.pattern.cell,tex:floralTexture(),scale:V.pattern.scale});
  model.traverse(o=>{if(o.isMesh&&KEEP.test(o.name)){o.material=newMat;if(o.name==='Rogue_Head')dropHair(o);}});
  model.updateMatrixWorld(true);
  const K=surfaceKit(model,bones);

  const head=bones.head,chest=bones.chest,spine=bones.spine,hips=bones.hips;
  const restRot={spine:spine.rotation.x,chest:chest.rotation.x,head:head.rotation.x};
  const add=(bone,obj,p,r=[0,0,0],s=1)=>{obj.position.set(...p);obj.rotation.set(...r);if(typeof s==='number')obj.scale.setScalar(s);else obj.scale.set(...s);
    obj.traverse(m=>{if(m.isMesh)m.castShadow=bone!==head;});bone.add(obj);return obj;};
  const parts={};
  if(variant==='D')head.scale.x*=1.09;
  parts.face=add(head,buildFaceRig(variant,newMat),[0,0,0]);parts.mouth=parts.face.userData.mouth;
  const headMesh=model.getObjectByName('Rogue_Head');
  parts.face.userData.fitRelief(headMesh);
  // 레이캐스트가 서 있는 자세의 경계 구를 남겨요. 누우면 머리가 그 구 밖으로 나가 가까운 카메라에서 잘려요.
  headMesh.boundingSphere=null;headMesh.boundingBox=null;headMesh.frustumCulled=false;
  parts.hair=add(head,buildHair(V.hair),[0,0,0]);
  if(variant==='A'){
    parts.glasses=add(head,buildSunglasses(),[0,.33,.53],[.12,0,0]);
    parts.glasses.userData.nose=parts.glasses.position.clone();parts.glasses.userData.forehead=new THREE.Vector3(0,.66,.46);
    parts.chain=add(chest,buildGoldChain(),[0,.24,.3],[-.35,0,0]);
    detailA(model,bones,K);
    const ft=floralTexture();ft.repeat.set(2,1);const fm=new THREE.MeshStandardMaterial({map:ft,roughness:.85,flatShading:true});
    const cuffM=M('#a0144e');
    for(const sd of ['l','r']){const x=sd==='l'?.171:-.171;
      const thigh=new THREE.Mesh(new THREE.LatheGeometry([[.13,.29],[.185,.34],[.19,.43],[.165,.53]].map(p=>new THREE.Vector2(p[0],p[1])),12),fm);
      thigh.position.set(x,0,0);
      const shin=new THREE.Group();
      const sm=new THREE.Mesh(new THREE.LatheGeometry([[.115,.2],[.165,.25],[.17,.3],[.15,.34]].map(p=>new THREE.Vector2(p[0],p[1])),12),fm);shin.add(sm);
      const cuff=ring(.115,.022,cuffM);cuff.rotation.x=Math.PI/2;cuff.position.y=.205;shin.add(cuff);
      // 몸빼 고무줄 주름 (허벅지 위)
      for(const k of [0,1,2,3,4,5]){const a=k/6*Math.PI*2;const pl=new THREE.Mesh(new THREE.BoxGeometry(.012,.12,.02),M('#9c1450'));pl.position.set(Math.cos(a)*.188,.44,Math.sin(a)*.188);pl.rotation.y=-a;thigh.add(pl);}
      shin.position.set(x,0,0);
      K.place(thigh,bones['upperleg'+sd]);K.place(shin,bones['lowerleg'+sd]);}
  }else if(variant==='D'){
    parts.glasses=add(head,buildRoundGlasses(true),[0,.365,.5]);
    detailTailor(model,bones,K);
  }else{
    parts.glasses=add(head,buildRoundGlasses(),[0,.365,.5]);
    parts.patches=add(chest,buildPatches(),[0,0,0]);
    detailC(model,bones,K);
    const ap=floralTexture({bg:'#fbf1c7',petal:'#ef6f6c',center:'#ffd23f',leaf:'#6aa84f',seed:3});ap.repeat.set(2,1);
    parts.apron=add(hips,buildApron(ap),[0,.05,.02]);
    // 앞치마 밑단 프릴 + 주머니
    const fr=new THREE.Group();for(let k=0;k<11;k++){const a=-Math.PI*.42+k*(Math.PI*.84/10);const sc=new THREE.Mesh(new THREE.SphereGeometry(.04,8,4,0,Math.PI*2,0,Math.PI/2),M('#ef6f6c'));
      sc.position.set(Math.sin(a)*.475,-.25,Math.cos(a)*.475);sc.rotation.x=Math.PI;fr.add(sc);}parts.apron.add(fr);
    const pk=new THREE.Mesh(new THREE.BoxGeometry(.18,.11,.02),M('#ef6f6c'));pk.position.set(.12,-.06,.45);pk.rotation.y=.25;parts.apron.add(pk);
    const tt=floralTexture({bg:'#2f6db5',petal:'#ffd23f',center:'#ffffff',leaf:'#ff8fc8',seed:5,count:7});tt.repeat.set(2,1);
    parts.tosiL=add(bones.lowerarml,buildTosi(tt),[0,.13,0]);parts.tosiR=add(bones.lowerarmr,buildTosi(tt),[0,.13,0]);
    for(const t of [parts.tosiL,parts.tosiR])for(const y of [-.13,.13]){const r=ring(.12,.014,M('#ffd23f'));r.rotation.x=Math.PI/2;r.position.y=y;t.add(r);}
    parts.hat=buildStrawHat();parts.hat.traverse(m=>{if(m.isMesh)m.castShadow=true;});
    parts.hat.userData.onHead={p:STRAW_HAT_POSITION.clone(),r:STRAW_HAT_ROTATION.clone()};
    add(head,parts.hat,STRAW_HAT_POSITION.toArray(),STRAW_HAT_ROTATION.toArray());parts.hair.userData.top.visible=false;
    parts.hoe=buildHoe();parts.hoe.traverse(m=>{if(m.isMesh)m.castShadow=true;});model.add(parts.hoe);
  }
  model.scale.setScalar(height/2.25);
  parts.speech=buildSpeech();parts.speech.position.set(0,2.75,0);model.add(parts.speech);

  // 동작
  const mixer=new THREE.AnimationMixer(model);const clips={};for(const c of gltf.animations)clips[c.name]=c;
  let current=null;
  const play=(name,{loop=true,fade=.2,speed=1}={})=>{const a=mixer.clipAction(clips[name]);a.reset();a.setLoop(loop?THREE.LoopRepeat:THREE.LoopOnce,Infinity);
    a.clampWhenFinished=!loop;a.timeScale=speed;if(current&&current!==a){if(fade>0)a.crossFadeFrom(current,fade,false);else current.stop();}a.play();current=a;return a;};
  const sfx=(n)=>{if(onSfx)onSfx(n);};
  const expr=(name,d=.15)=>parts.face.userData.set(name,d);

  // 호미 쥐는 자세: 오른손에서 몸 바깥쪽(-X)으로 비스듬히 위로 뻗게, 기준 자세(Idle)에서 한 번 계산해요
  const settle=(name,time=0)=>{mixer.stopAllAction();const a=mixer.clipAction(clips[name]);a.reset().play();mixer.setTime(time);current=a;root.updateMatrixWorld(true);};
  // 호미는 손 위치만 따라가고 방향은 늘 몸 바깥쪽을 향해요 (손목이 돌아도 얼굴·몸을 가로지르지 않게)
  const hoeDir={idle:new THREE.Vector3(-1,1.5,.3).normalize(),cheer:new THREE.Vector3(-1.4,.55,.3).normalize(),cur:new THREE.Vector3(-1,1.5,.3).normalize()};
  const hoeTarget=()=>{const hp=bones.handslotr.getWorldPosition(new THREE.Vector3());const rq=root.getWorldQuaternion(new THREE.Quaternion());
    const d=hoeDir.cur.clone().applyQuaternion(rq);const q=rq.clone().premultiply(new THREE.Quaternion()).multiply(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),hoeDir.cur));
    return {w:hp.addScaledVector(d,.15*height/2.25),q};};
  const setWorld=(obj,w,q)=>{const pq=obj.parent.getWorldQuaternion(new THREE.Quaternion()).invert();obj.position.copy(obj.parent.worldToLocal(w.clone()));obj.quaternion.copy(pq.multiply(q));};
  if(parts.hoe){parts.hoe.userData.held=true;
    parts.hoe.userData.grab=()=>{model.add(parts.hoe);parts.hoe.scale.setScalar(1);parts.hoe.userData.held=true;root.updateMatrixWorld(true);const T=hoeTarget();setWorld(parts.hoe,T.w,T.q);};}
  // 물건을 몸 옆 평상 위에 내려놓기 (모델 공간)
  const putDown=(obj,along,side,quat)=>{root.updateMatrixWorld(true);const hp=head.getWorldPosition(new THREE.Vector3());
    const up=new THREE.Vector3(0,1,0).transformDirection(head.matrixWorld);up.y=0;up.normalize();
    const fw=new THREE.Vector3(0,0,1).transformDirection(head.matrixWorld);fw.y=0;fw.normalize();
    const wp=hp.clone().addScaledVector(up,along*height/1.45).addScaledVector(fw,side*height/1.45);wp.y=root.getWorldPosition(new THREE.Vector3()).y+.02;
    obj.userData.held=false;model.attach(obj);const lp=model.worldToLocal(wp.clone());obj.position.copy(lp);obj.quaternion.copy(quat);obj.scale.setScalar(1);
    obj.userData.rest={w:wp.clone(),q:obj.getWorldQuaternion(new THREE.Quaternion())};};
  // 날아와서 손/머리에 붙기
  const fly=(obj,k,targetBone,localP,localQ,lift=.6)=>{const tw=targetBone.localToWorld(localP.clone());
    const tq=targetBone.getWorldQuaternion(new THREE.Quaternion()).multiply(localQ);
    const e=1-Math.pow(1-k,3);const w=obj.userData.rest.w.clone().lerp(tw,e);w.y+=Math.sin(k*Math.PI)*lift;
    const q=obj.userData.rest.q.clone().slerp(tq,e);
    const pw=obj.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
    obj.position.copy(obj.parent.worldToLocal(w));obj.quaternion.copy(pw.multiply(q));};

  let hunch=1,state='idle',t=0,gag=null,react=null;
  const api={root,model,bones,parts,clips:Object.keys(clips),mixer,variant,label:V.label,play,
    say:(text,angry)=>parts.speech.userData.draw(text,angry),
    setBlink:parts.face.userData.setBlink,
    expr,expressions:Object.keys(EXPR),
    nap(){state='nap';hunch=0;settle('Lie_Idle',.5);play('Lie_Idle',{fade:0});
      expr('sleep',0);
      if(variant==='A'){parts.glasses.position.copy(parts.glasses.userData.forehead);parts.glasses.rotation.set(-.35,0,0);}
      if(parts.hat){parts.hair.userData.top.visible=true;}
      if(parts.hat)putDown(parts.hat,.9,-.1,new THREE.Quaternion()); // 머리맡에 벗어 둔 밀짚모자
      if(parts.hoe)putDown(parts.hoe,-.55,-.45,new THREE.Quaternion().setFromEuler(new THREE.Euler(0,.4,Math.PI/2))); // 등 뒤에 눕혀 둔 호미
      api.say('');},
    stand(){state='idle';hunch=1;play('Idle');expr('neutral',0);
      if(parts.hat){parts.hair.userData.top.visible=false;head.add(parts.hat);parts.hat.position.copy(parts.hat.userData.onHead.p);parts.hat.rotation.copy(parts.hat.userData.onHead.r);parts.hat.scale.setScalar(1);}
      if(parts.hoe)parts.hoe.userData.grab();
      if(variant==='A'){parts.glasses.position.copy(parts.glasses.userData.nose);parts.glasses.rotation.set(.12,0,0);}},
    // 깨기 직전 반응: level 1 = 뒤척 "음…?", level 2 = 한쪽 눈 번쩍 "오잉?"
    react(level=2){if(state!=='nap')return;react={t:0,level};sfx(level===2?'oing':'stir');
      api.say(level===2?'오잉?':'음…?');},
    // 벌떡 깨기: 눈 번쩍 → 튕겨 일어남(모자·호미 집기) → 호통 → 대기
    playGag(line='아이고 이 문디 자식아!\n할매 잠 다 깼다 아이가!'){
      return new Promise(res=>{state='gag';t=0;hunch=0;react=null;parts.mouth.scale.setScalar(1);api.say('');expr('shock',.08);sfx('wake');
        gag={line,res,phase:-1};});
    },
    update(dt){
      spine.rotation.x=restRot.spine;chest.rotation.x=restRot.chest;head.rotation.x=restRot.head; // 애니메이션이 안 건드리는 뼈도 매 프레임 원위치
      mixer.update(dt);parts.face.userData.tick(dt);
      if(state==='nap'){t+=dt;
        if(react){react.t+=dt;const r=react.t;
          if(react.level===2){if(!react.on){react.on=1;expr('oing',.1);}if(r>1.1&&react.on===1){react.on=2;expr('sleep',.4);}} // 한쪽 눈만 번쩍
          else{model.position.y=Math.sin(r*20)*.01*Math.max(0,1-r);if(!react.on){react.on=1;expr('stir',.15);}if(r>.8&&react.on===1){react.on=2;expr('sleep',.4);}}
          if(r>1.4){react=null;api.say('');model.position.y=0;}}
        else parts.mouth.scale.setScalar(1+Math.sin(t*2.2)*.25); // 코골이 숨
      }
      if(state==='gag'&&gag){t+=dt;
        if(gag.phase===-1&&t>.35){gag.phase=0;play('Lie_StandUp',{loop:false,fade:.05,speed:2.4});}
        const g=Math.max(0,t-.35);
        model.position.y=g>0?Math.sin(Math.min(1,g/.6)*Math.PI)*.7*(height/2.25):0;
        if(parts.hat&&g>0){const k=Math.min(1,Math.max(0,(g-.25)/.55));
          if(k<1)fly(parts.hat,k,head,parts.hat.userData.onHead.p,new THREE.Quaternion().setFromEuler(parts.hat.userData.onHead.r),.9);
          else if(parts.hat.parent!==head){parts.hair.userData.top.visible=false;head.add(parts.hat);parts.hat.position.copy(parts.hat.userData.onHead.p);parts.hat.rotation.copy(parts.hat.userData.onHead.r);parts.hat.scale.setScalar(1);}}
        if(parts.hoe&&g>0){const k=Math.min(1,Math.max(0,(g-.35)/.5));
          if(k<1){const T=hoeTarget();const e=1-Math.pow(1-k,3);const w=parts.hoe.userData.rest.w.clone().lerp(T.w,e);w.y+=Math.sin(k*Math.PI)*.5;setWorld(parts.hoe,w,parts.hoe.userData.rest.q.clone().slerp(T.q,e));}
          else if(!parts.hoe.userData.held)parts.hoe.userData.held=true;}
        if(variant==='A'){const s=Math.min(1,Math.max(0,(g-.5)/.25));
          parts.glasses.position.lerpVectors(parts.glasses.userData.forehead,parts.glasses.userData.nose,s);parts.glasses.rotation.x=-.35+.47*s;}
        hunch=Math.min(1,Math.max(0,(g-.6)/.4));
        if(gag.phase===0&&g>.95){gag.phase=1;play('Cheer',{speed:1.4});api.say(gag.line,true);expr('angry',.12);}
        if(gag.phase===1&&g>2.7){gag.phase=2;play('Idle');expr('grumble',.3);}
        if(gag.phase===2&&g>3.7){state='idle';model.position.y=0;expr('neutral',.4);const r=gag.res;gag=null;r();}
      }
      spine.rotation.x+=.16*hunch;chest.rotation.x+=.08*hunch;head.rotation.x-=.16*hunch;
      if(parts.hoe&&parts.hoe.userData.held){root.updateMatrixWorld(true);const want=current&&current.getClip().name==='Cheer'?hoeDir.cheer:hoeDir.idle;
        hoeDir.cur.lerp(want,Math.min(1,dt*8)).normalize();const T=hoeTarget();setWorld(parts.hoe,T.w,T.q);}
    }
  };
  settle('Idle',0);play('Idle',{fade:0});
  if(parts.hoe)parts.hoe.userData.grab();
  return api;
}
