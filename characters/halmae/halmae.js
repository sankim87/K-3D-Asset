// 동네 대소동 — 할매 캐릭터
// 기본 모델: KayKit Adventurers 1.0 "Rogue" (CC0, Kay Lousberg). 원본 메시·뼈대·동작은 그대로 쓰고,
// 머리카락을 떼어 낸 뒤 머리·얼굴·옷·소품을 코드로 덧붙여 할매로 바꿔요.
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const KEEP=/^Rogue_(ArmLeft|ArmRight|Body|Head|LegLeft|LegRight)$/;
// 원본 팔레트 칸(8×4) 용도
// 0,0 피부 · 1,0 머리카락 · 2,0 눈·눈썹 · 3,0 귀걸이·버클 · 5,0 어깨·허리 가죽 · 6,0 가방끈
// 0,1 웃옷·소매 · 1,1 목도리·소맷부리 · 7,1 바지(몸통 아래+다리) · 5,2 장갑 · 3,2 신발

const VARIANTS={
  A:{ // 시장 패셔니스타
    label:'A 시장 패셔니스타',
    cells:{'0,0':'#faddc8','2,0':'#2a1d1a','7,1':'#a34073','5,2':'#f6d1b5'},
    hair:'perm'
  },
  D:{
    label:'D 동네 양장점 할머니',
    cells:{'0,0':'#ffe8d3','2,0':'#39302e','3,0':'#c79a4e','5,0':'#862e4e','6,0':'#862e4e',
      '0,1':'#8b3050','1,1':'#8b3050','7,1':'#473f42','5,2':'#fbd8c2','3,2':'#6a304e'},
    hair:'chignon'
  },
  C:{ // 로큰롤 농사 할매
    label:'C 로큰롤 농사 할매',
    cells:{'0,0':'#faddc8','2,0':'#2a1d1a','7,1':'#5c7473','5,2':'#f6d1b5'},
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
export function floralTexture({bg='#c2185b',petal='#ff8fc8',petals=[petal],center='#ffe14d',leaf='#2e7d32',size=256,count=9,seed=7}={}){
  const cv=document.createElement('canvas');cv.width=cv.height=size;const c=cv.getContext('2d');
  c.fillStyle=bg;c.fillRect(0,0,size,size);
  let s=seed;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  const flower=(x,y,r,color)=>{
    for(const ox of [-size,0,size])for(const oy of [-size,0,size]){
      const X=x+ox,Y=y+oy;
      c.fillStyle=leaf;c.beginPath();c.ellipse(X+r*1.1,Y+r*.5,r*.55,r*.25,.6,0,7);c.fill();
      c.fillStyle=color;for(let k=0;k<5;k++){const a=k*1.2566;c.beginPath();c.arc(X+Math.cos(a)*r*.55,Y+Math.sin(a)*r*.55,r*.45,0,7);c.fill();}
      c.fillStyle=center;c.beginPath();c.arc(X,Y,r*.28,0,7);c.fill();}
  };
  for(let i=0;i<count;i++)flower(rnd()*size,rnd()*size,size*(.07+rnd()*.05),petals[i%petals.length]??petal);
  for(let i=0;i<count*2;i++){c.fillStyle=petal;c.globalAlpha=.6;c.beginPath();c.arc(rnd()*size,rnd()*size,size*.015,0,7);c.fill();c.globalAlpha=1;}
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t;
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

// Work in the head bone's bind space so the sculpt follows every facial pose.
function sculptCheeks(mesh,head,variant){
  const headIndex=mesh.skeleton.bones.indexOf(head);
  const toHead=mesh.skeleton.boneInverses[headIndex].clone().multiply(mesh.bindMatrix);
  const toMesh=toHead.clone().invert(), point=new THREE.Vector3();
  const geometry=mesh.geometry, positions=geometry.attributes.position;
  const fullness=variant==='A' ? .032 : variant==='C' ? .020 : .027;
  for(let i=0;i<positions.count;i++){
    point.fromBufferAttribute(positions,i).applyMatrix4(toHead);
    const x=Math.abs(point.x), y=point.y;
    if(variant!=='D'){
      // The illustrations carry the cheek into a broad, short chin.
      const lower=1-THREE.MathUtils.smoothstep(y,.005,.36);
      point.x*=1+.044*lower;
      point.y+=.038*lower*Math.max(0,1-x/.38);
      point.z-=.024*THREE.MathUtils.smoothstep(point.z,.454,.515)*Math.exp(-((x/.085)**2+((y-.28)/.080)**2));
    }
    const cheek=Math.exp(-(((x-.265)/.098)**2+((y-.225)/.082)**2));
    const jaw=Math.exp(-(((x-.245)/.13)**2+((y-.098)/.072)**2));
    const front=THREE.MathUtils.smoothstep(point.z,.18,.35);
    point.x+=Math.sign(point.x)*front*(.012*cheek-.010*jaw);
    point.z+=front*(fullness*cheek-.010*jaw);
    point.applyMatrix4(toMesh);positions.setXYZ(i,point.x,point.y,point.z);
  }
  positions.needsUpdate=true;
  geometry.computeVertexNormals();geometry.computeBoundingSphere();geometry.computeBoundingBox();
}

// Rogue's hair shares an opening with the face. Reconstruct the missing skin
// from the retained triangle edges, including the smaller ear-root openings.
function closeHeadCuts(mesh,head){
  const geometry=mesh.geometry, pos=geometry.attributes.position;
  const frame=mesh.skeleton.boneInverses[mesh.skeleton.bones.indexOf(head)].clone().multiply(mesh.bindMatrix);
  const points=[], normals=[], welded=new Map();
  const normalFrame=new THREE.Matrix3().getNormalMatrix(frame);
  const ids=Array.from({length:pos.count},(_,i)=>{
    const p=new THREE.Vector3().fromBufferAttribute(pos,i).applyMatrix4(frame);
    const key=p.toArray().map(v=>Math.round(v*10000)).join(',');
    if(!welded.has(key)){
      welded.set(key,points.length);points.push(p);normals.push(new THREE.Vector3());
    }
    return welded.get(key);
  });
  const boundary=new Map();
  const cornerNormal=new THREE.Vector3();
  const index=geometry.index;
  for(let i=0;i<index.count;i+=3){
    const tri=[ids[index.getX(i)],ids[index.getX(i+1)],ids[index.getX(i+2)]];
    if(tri[0]===tri[1] || tri[1]===tri[2] || tri[2]===tri[0])continue;
    for(let k=0;k<3;k++){
      cornerNormal.fromBufferAttribute(geometry.attributes.normal,index.getX(i+k)).applyMatrix3(normalFrame);
      normals[tri[k]].add(cornerNormal);
    }
    for(let k=0;k<3;k++){
      const a=tri[k],b=tri[(k+1)%3],key=Math.min(a,b)+','+Math.max(a,b);
      if(boundary.has(key))boundary.delete(key);
      else boundary.set(key,[a,b]);
    }
  }
  const next=new Map(boundary.values()), vertices=[], triangles=[], rimNormals=new Map();
  while(next.size){
    const start=next.keys().next().value, loopIds=[];
    let i=start;
    while(next.has(i)){
      loopIds.push(i);const end=next.get(i);next.delete(i);i=end;
    }
    if(i!==start || loopIds.length<3)continue;
    const loop=loopIds.map((id,k)=>{
      rimNormals.set(vertices.length/3+k,normals[id].clone().normalize());
      return points[id];
    });
    const bounds=new THREE.Box3().setFromPoints(loop);
    const center=bounds.getCenter(new THREE.Vector3());
    const scalp=bounds.max.x-bounds.min.x>.55;
    const first=vertices.length/3,n=loop.length;
    for(const p of loop)vertices.push(p.x,p.y,p.z);
    if(scalp){
      for(const p of loop)vertices.push(p.x*.86,.68+(p.y-.4)*.10,-.055+(p.z+.055)*.86);
      for(let k=0;k<n;k++){
        const a=first+k,b=first+(k+1)%n;
        triangles.push(b,a,a+n,b,a+n,b+n);
      }
      center.set(0,.80,-.055);
    }
    const end=vertices.length/3, rim=scalp ? first+n : first;
    vertices.push(center.x,center.y,center.z);
    for(let k=0;k<n;k++)triangles.push(rim+(k+1)%n,rim+k,end);
  }
  // Bridge each recessed ear root to the cheek behind the visible ear rim.
  for(const side of [-1,1]){
    const base=new THREE.SphereGeometry(1,10,6);
    base.scale(.050,.080,.092).translate(side*.351,.235,.118);
    const first=vertices.length/3;
    vertices.push(...base.attributes.position.array);
    for(const index of base.index.array)triangles.push(first+index);
    base.dispose();
  }
  if(!triangles.length)return;
  const back=new THREE.BufferGeometry(), uv=[];
  for(let i=0;i<vertices.length;i+=3)uv.push(.0625,.17);
  back.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  back.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  back.setIndex(triangles);back.computeVertexNormals();
  for(const [id,n] of rimNormals)back.attributes.normal.setXYZ(id,n.x,n.y,n.z);
  const skin=new THREE.Mesh(back,mesh.material);skin.name='hairline-skin';head.add(skin);
}

// ---------- 머리 소품 (head 뼈 공간: 원점=목 위 y1.241, +Y 위, +Z 얼굴 앞) ----------
// 머리 덩어리가 이어지는 두피 표면과 목덜미 경계
const STRAW_HAT_POSITION = new THREE.Vector3(0,.735,-.03);
const STRAW_HAT_ROTATION = new THREE.Euler(-.06,0,.04);

function buildHair(style) {
  const silver = style === 'short';
  const swept = style === 'chignon';
  const hair = new THREE.Group();
  hair.name = style;
  const top = new THREE.Group();
  top.name = 'perm-crown';
  hair.userData.top = top;

  const shadow = new THREE.Color(swept ? '#4e4140' : silver ? '#6c6570' : '#262227');
  const mid = new THREE.Color(swept ? '#82716d' : silver ? '#b1aab3' : '#49474e');
  const highlight = new THREE.Color(swept ? '#b1a099' : silver ? '#e0d9df' : '#787681');
  const material = new THREE.MeshStandardMaterial({vertexColors:true,roughness:.86,flatShading:swept});
  const height = swept ? .475 : silver ? .394 : .421;
  const width = swept ? .542 : silver ? .488 : .539;
  const depth = swept ? .518 : silver ? .480 : .494;
  const centerY = swept ? .508 : .502;
  const centerZ = swept ? -.072 : -.074;
  const tau = 2*Math.PI;
  const cap = {positions:[],colors:[],indices:[]};
  const crown = {positions:[],colors:[],indices:[]};
  const hatInverse = new THREE.Quaternion().setFromEuler(STRAW_HAT_ROTATION).invert();
  const hatLocal = new THREE.Vector3();

  function hairline(angle) {
    angle=Math.atan2(Math.sin(angle),Math.cos(angle));
    const front = Math.max(0,Math.cos(angle));
    const temple = Math.abs(Math.sin(angle))**9;
    const bend = (.014*Math.sin(angle*6)+.010*Math.sin(angle*11+.8))*front;
    const templeDip = (swept ? .195 : silver ? .235 : .164)*front**.45*Math.sin(angle)**2;
    // D gets an asymmetric curved side-part framing the forehead like tailor-D.webp
    const part = swept
      ? (.139*Math.exp(-((angle - .18)**2)/.27) - .065*Math.exp(-((angle + .90)**2)/.22))*front
      : ((silver ? .061 : .057)*Math.exp(-((angle-.22)**2)/.37)+.025*Math.cos(7*angle+.5))*front;
    const hem = part + (swept ? .115 : silver ? .182 : .148) + (swept ? .425 : .431)*front**.55
      + (swept ? .155 : .208)*temple + bend + .018*Math.sin(angle+.5)*front - templeDip;
    return Math.acos(THREE.MathUtils.clamp((hem-centerY)/height,-.98,.98));
  }

  const napeWeight = angle => THREE.MathUtils.smoothstep(-Math.cos(angle),.03,.78);

  // Organic 3D curl field for A/C (no radial pole pinching!) and directional combed wave for D.
  function waveValue(angle, polar) {
    const sinP = Math.sin(polar), cosP = Math.cos(polar);
    const sx = Math.sin(angle)*sinP, sy = cosP, sz = Math.cos(angle)*sinP;
    if (swept) {
      angle=Math.atan2(Math.sin(angle),Math.cos(angle));
      // Tilt the combed sections from the side part toward the low bun.
      const poleFade = THREE.MathUtils.smoothstep(polar, .08, .52);
      const rear = THREE.MathUtils.smoothstep(-sz, .22, .73);
      const frontStreak = Math.cos(6.5*sx + 10.5*sy - 4.2*sz + 2.6*Math.sin(2.3*sx+sz));
      // Broad diagonal sections converge into the bun from both sides.
      const section = 15*sy + 5.4*sx + 5*sz - 3.5*sx*sx;
      const streak = THREE.MathUtils.lerp(frontStreak, Math.cos(section), rear);
      const sideWave = Math.sin(3.8*sz - 4.8*sy + 2.5*sx) * poleFade;
      // Lush wavy crest above the right-front & left-front temples (tailor-D silhouette!)
      const frontLobeL = Math.exp(-((angle + .54)**2)/.42) * Math.exp(-((polar - .78)**2)/.26);
      const frontLobeR = Math.exp(-((angle + .95)**2)/.36) * Math.exp(-((polar - .82)**2)/.24);
      const partDip = Math.exp(-((angle - .18)**2)/.09) * Math.exp(-((polar - .68)**2)/.22);
      const volume = THREE.MathUtils.lerp(.028,.020,rear)*streak + .033*sideWave + .074*frontLobeL + .056*frontLobeR - .046*partDip;
      const shade = THREE.MathUtils.clamp(.52 + .34*streak + .15*sideWave
        - .23*rear*(.5-.5*Math.cos(section))**4, 0, 1);
      return {disp: volume, shade};
    }
    // Organic multi-directional 3D perm curl clusters for A & C — completely pole-free!
    const f1 = silver ? 6.4 : 5.8;
    const f2 = silver ? 9.8 : 8.8;
    const c1 = Math.sin(f1*sx + 4.4*sz + .8*sy) * Math.cos(f1*sy - 4.2*sx + .6*sz);
    const c2 = Math.sin(f2*sz - 5.4*sy + 3.6*sx) * Math.cos(5.2*sx + 4.8*sz);
    const c3 = Math.cos(7.2*(sx - sz) + 4.5*sy);
    // Curved ridges and narrow shaded returns within each continuous curl clump.
    const curlPhase=(silver ? 12 : 10)*sx + 6*sz + 2.2*Math.sin(5*sy-3*sz)
      + 1.8*Math.cos(4*sx+3*sy);
    const curl=Math.cos(curlPhase);
    const puffs=.49*c1+.26*c2+.13*c3+.25*curl;
    // Gentle side-swept top loft over the forehead like halmae-perm-study.webp
    const crownLoft = Math.max(0, sy) * (.028 + .022*Math.sin(angle + .6));
    const amp = silver ? .028 : .036;
    const disp = amp * (puffs + .22) * (.45 + .55*sinP) + crownLoft;
    const shade = THREE.MathUtils.clamp(.52 + .60*puffs + .14*Math.cos(2*curlPhase-.65), 0, 1);
    return {disp, shade};
  }

  // Sculpt the partings into a continuous surface so the locks meet cleanly.
  function lockRelief(angle,u){
    const count=swept ? 7 : silver ? 10 : 8;
    const sweep=swept ? 1.32*Math.cos(angle+.45)*u :
      .26*Math.sin(u*tau*1.20+angle)+.12*Math.sin(2*angle-u*3);
    const phase=count*(angle-sweep);
    const envelope=THREE.MathUtils.smoothstep(u,.05,.31);
    const lobe=(.5+.5*Math.cos(phase))**.72;
    const groove=(.5+.5*Math.cos(phase+Math.PI))**4;
    return envelope*(lobe-.57*groove);
  }

  function scalp(angle, polar, hem, target) {
    const sinPolar = Math.sin(polar);
    const x = Math.sin(angle)*sinPolar;
    const z = Math.cos(angle)*sinPolar;
    const disp=waveValue(angle,polar).disp+(swept ? .014 : .007)*lockRelief(angle,polar/hem);
    const edge = THREE.MathUtils.smoothstep(polar/hem,.56,1);
    const nape = napeWeight(angle)*edge;
    const rear = -Math.cos(angle);
    const behindEar = THREE.MathUtils.smoothstep(rear, swept ? -.04 : -.18, swept ? .22 : .12)
      *(1-THREE.MathUtils.smoothstep(rear, swept ? .44 : .38, .80))*edge;
    const scallop = swept ? .012*Math.sin(5*angle+.3) : (.020*Math.sin(7*angle+.45)+.012*Math.cos(12*angle-.7));
    const templeJoin = THREE.MathUtils.smoothstep(rear,-.68,-.45)
      *(1-THREE.MathUtils.smoothstep(rear,-.11,.20))*edge;
    const drop = nape*((swept ? .110 : silver ? .111 : .099)+scallop) + (swept ? .142 : .157)*behindEar + .042*templeJoin;
    const taper = nape*nape*(swept ? .052 : .041);
    // Slight cozy cheek-framing fullness on D's sides
    const sideFull = swept ? .032*Math.abs(x)*sinPolar :
      (silver ? .015 : .047)*Math.exp(-((polar-1.29)**2)/.15)
      -.055*THREE.MathUtils.smoothstep(polar,1.83,2.55);
    return target.set(
      (width+disp+sideFull-taper)*x + (swept ? .008 : silver ? .020 : -.019)*Math.cos(polar)**2,
      centerY+height*Math.cos(polar) + (swept ? .014 : .023)*x + disp*.75 - drop,
      centerZ+(depth+disp-taper)*z
    );
  }

  function addVertex(surface, p, color) {
    surface.positions.push(p.x,p.y,p.z);
    surface.colors.push(color.r,color.g,color.b);
  }

  const sides=swept ? 36 : 64, rows=swept ? 14 : 18;
  const point = new THREE.Vector3(), color = new THREE.Color();
  for(let row=0;row<=rows+1;row++){
    const u = Math.min(1,row/rows);
    for(let i=0;i<sides;i++){
      const angle = i*tau/sides, hem = hairline(angle);
      const polar = u*hem;
      scalp(row===0 ? 0 : angle,polar,hem,point);
      if(!swept){
        const recess=.036*(1-.85*THREE.MathUtils.smoothstep(u,.79,1));
        point.x*=1-recess/width;
        point.z=centerZ+(point.z-centerZ)*(1-recess/depth);
        point.y-=recess*Math.cos(polar);
      }
      if(row>rows){
        const inset = silver ? .93 : swept ? .86 : .84;
        point.x*=inset;
        point.z=centerZ+(point.z-centerZ)*inset;
        point.y-=THREE.MathUtils.lerp(silver ? .078 : .052,.022,napeWeight(angle));
      }
      const shade=THREE.MathUtils.clamp(waveValue(angle,polar).shade+.16*lockRelief(angle,u),0,1);
      if (shade > .65) color.copy(mid).lerp(highlight, (shade - .65)/.35);
      else color.copy(shadow).lerp(mid, .18 + .82*(shade/.65));
      addVertex(cap,point,color);
      if(row>0){
        const a=(row-1)*sides+i, b=(row-1)*sides+(i+1)%sides;
        cap.indices.push(a,a+sides,b,b,a+sides,b+sides);
      }
    }
  }
  const innerRim=(rows+1)*sides;
  const underside=cap.positions.length/3;
  addVertex(cap,point.set(0,.36,centerZ),shadow);
  for(let i=0;i<sides;i++)cap.indices.push(innerRim+i,underside,innerRim+(i+1)%sides);
  if(!swept){
    // Each overlapping lock is a little carved dome with a raised spiral.
    // They share the cap geometry so the curls move/occlude with the scalp.
    const normal=new THREE.Vector3(), tangent=new THREE.Vector3(), across=new THREE.Vector3();
    const hub=new THREE.Vector3();
    const bands=[[.13,6,.158],[.38,10,.149],[.64,12,.145],[.89,14,.136]];
    const segments=16, rings=4;
    for(const [u,count,radius] of bands){
      for(let j=0;j<count;j++){
        const a=tau*(j+(u<.5 ? .15 : .53))/count+.11*Math.sin(j*5+u*9);
        const hem=hairline(a),polar=u*hem;
        scalp(a,polar,hem,hub);
        normal.set(Math.sin(a)*Math.sin(polar),Math.cos(polar),Math.cos(a)*Math.sin(polar));
        tangent.set(Math.cos(a),0,-Math.sin(a));
        across.crossVectors(normal,tangent);
        const width=radius*(silver ? .85 : 1)*(.92+.13*Math.cos(j*4.6+u))
          *(1+.16*THREE.MathUtils.smoothstep(-Math.cos(a),.15,.8));
        const relief=width*(silver ? .48 : .67);
        const first=cap.positions.length/3;
        for(let row=0;row<=rings+2;row++){
          // Return the visible edge into the scalp. A flat edge left in the
          // tangent plane can show daylight when viewed from the nape.
          const buried=row>rings;
          const r=buried ? (row===rings+1 ? .80 : 0) : row/rings;
          for(let k=0;k<segments;k++){
            const theta=tau*k/segments;
            const spiral=(.5+.5*Math.cos(theta-9.2*r+.86*j))**2.8;
            const edge=Math.sqrt(Math.max(0,1-r*r));
            const groove=r*edge*(spiral-.23);
            point.copy(hub)
              .addScaledVector(tangent,width*r*Math.cos(theta))
              .addScaledVector(across,width*.91*r*Math.sin(theta))
              .addScaledVector(normal,buried ? -.122 : -.018+relief*edge+.086*groove);
            color.copy(shadow).lerp(mid,.60+.30*edge).lerp(highlight,spiral*(.18+.66*edge)*Math.min(1,r*3));
            if(buried)color.copy(shadow);
            addVertex(cap,point,color);
            if(row){
              const p=first+(row-1)*segments+k, q=first+(row-1)*segments+(k+1)%segments;
              cap.indices.push(p,p+segments,q,q,p+segments,q+segments);
            }
          }
        }
      }
    }
  }
  // Split faces cleanly INSIDE the straw hat crown so no sky gap leaks below the brim.
  if(silver){
    const bodyIndices=[], remap=new Map();
    const inBrim = Array.from({length:cap.positions.length/3},(_,i)=>
      hatLocal.fromArray(cap.positions,i*3).sub(STRAW_HAT_POSITION).applyQuaternion(hatInverse).y > .048);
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
    // Broad wrapped planes on the low chignon. Its front is buried in the nape.
    const coil=new THREE.SphereGeometry(1,18,10);
    const knot=coil.attributes.position;
    const cols=[];
    const cTmp=new THREE.Color();
    for(let i=0;i<knot.count;i++){
      const x=knot.getX(i),y=knot.getY(i),z=knot.getZ(i);
      const wrap=Math.cos(12*(.78*x+.42*y-.24*z)+2.1*y*y);
      const fold=(.5-.5*wrap)**3;
      const radius=1+.062*wrap-.057*fold;
      knot.setXYZ(i,x*radius,y*radius,z*radius);
      const sh=THREE.MathUtils.clamp(.52+.32*wrap-.25*fold+.12*y,0,1);
      if(sh>.65) cTmp.copy(mid).lerp(highlight,(sh-.65)/.35);
      else cTmp.copy(shadow).lerp(mid,.20+.80*(sh/.65));
      cols.push(cTmp.r,cTmp.g,cTmp.b);
    }
    coil.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));
    coil.computeVertexNormals();
    const bun=new THREE.Mesh(coil,material);
    bun.name='low-chignon';
    bun.scale.set(.315,.228,.246);
    bun.position.set(.063,.244,-.498);
    bun.rotation.set(-.10,.08,.18);
    hair.add(bun);
    const tie=new THREE.Mesh(new THREE.TorusGeometry(.168,.028,6,18),M('#453c3d'));
    tie.position.set(.046,.240,-.400);
    tie.rotation.set(.18,.08,.12);
    hair.add(tie);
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
  const height = variant === 'D' ? .054 : .049;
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
  // The animated lid patch projects above the cheek. Return both margins
  // into the skin, including at full closure and when the smile lifts the lids.
  const skirt=new THREE.BufferGeometry(), skirtIndices=[];
  const rimPosition=new THREE.Float32BufferAttribute(new Float32Array((columns+1)*4*3),3);
  for(let col=0;col<columns;col++){
    const i=4*col;
    skirtIndices.push(i,i+1,i+4,i+4,i+1,i+5,i+2,i+6,i+3,i+3,i+6,i+7);
  }
  skirt.setAttribute('position',rimPosition);skirt.setIndex(skirtIndices);
  const margin=new THREE.Mesh(skirt,materials.lid);
  margin.frustumCulled=false;group.add(margin);
  function pose(open, happy, gaze, iris) {
    const v = new THREE.Vector3();
    for(let col=0;col<=columns;col++){
      const x=2*col/columns-1, arc=Math.max(0,1-x*x);
      const seam=(-.24+1.02*happy)*arc-.10*side*x;
      const lower=seam-.36*arc*open, upper=seam+.84*arc*open;
      const edge=[seam-arc*.94,lower,upper,upper+(.09+.16*happy*(1-open))*arc,
        upper+(.36-.16*open)*arc,upper+(.40-.16*open)*arc,seam+1.5*arc];
      for(const [k,y] of [[0,edge[0]],[2,edge[edge.length-1]]]){
        const z=.046-.026*x*x-.010*y*y;
        rimPosition.setXYZ(4*col+k,width*x,height*y,z);
        rimPosition.setXYZ(4*col+k+1,width*x,height*y,-.045);
      }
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
    rimPosition.needsUpdate=true;skirt.computeVertexNormals();
    position.needsUpdate=uv.needsUpdate=normal.needsUpdate=true;
  }
  return {group,pose};
}

function buildFaceRig(variant,skinMat){
  // 얼굴 살은 몸 텍스처의 피부 칸을 그대로 써서 색·명암이 이어지게 해요
  const sk=(g)=>{const n=g.attributes.position.count;const uv=new Float32Array(n*2);for(let i=0;i<n;i++){uv[i*2]=.0625;uv[i*2+1]=.17;}g.setAttribute('uv',new THREE.BufferAttribute(uv,2));return g;};
  const grp=new THREE.Group();grp.name='face-rig';
  const skin=skinMat,skinS=M(variant==='A'?'#f3c2aa':'#eebfa5',{flat:false,opacity:.55});
  const line=M('#bb8972',{flat:false}),lip=M('#ac6565',{flat:false}),dark=M('#5a1f26',{flat:false}),tooth=M('#fff8ec',{flat:false});
  const lidM=M(variant==='D'?'#edc2a5':'#d7af95',{flat:false}),lash=M('#513a34',{flat:false}),browM=M(variant==='A'?'#493b39':'#95877c');
  // --- 코: 미간에서 내려오는 콧대 + 둥근 코끝 + 콧방울 + 콧구멍. 눈머리 쪽 그늘로 눈과 이어요.
  const nose=new THREE.Group();nose.name='nose';grp.add(nose);
  if(variant==='D'){
    const bridge=new THREE.Mesh(sk(new THREE.CapsuleGeometry(.028,.12,4,8)),skin);bridge.position.set(0,.335,.47);bridge.rotation.x=-.42;nose.add(bridge);
  }
  const tip=new THREE.Mesh(sk(new THREE.SphereGeometry(.048,14,10)),skin);
  tip.scale.set(variant==='D' ? 1 : 1.16,variant==='D' ? .92 : .73,.85);
  tip.position.set(0,.262,variant==='D' ? .528 : .494);nose.add(tip);
  for(const sd of [-1,1]){const al=new THREE.Mesh(sk(new THREE.SphereGeometry(.029,10,8)),skin);al.position.set(sd*.043,.238,.505);nose.add(al);
    const nh=new THREE.Mesh(new THREE.CircleGeometry(.009,8),dark);nh.position.set(sd*.022,.218,.522);nh.rotation.x=Math.PI/2+.15;nh.scale.set(1.4,1,1);nose.add(nh);
    if(variant==='D'){
      const sh=new THREE.Mesh(new THREE.CircleGeometry(.05,14),skinS);sh.position.set(sd*.09,.35,.448);sh.rotation.y=sd*.45;sh.scale.set(.6,1,1);grp.add(sh);
    }
  }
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
  for(const x of [-.29,.29]){const b=new THREE.Mesh(new THREE.PlaneGeometry(variant==='D' ? .15 : .207,variant==='D' ? .13 : .154,5,4),blushM);b.position.set(x,.22,.425);b.rotation.y=x*1.1;grp.add(b);cheeks.push(b);}
  // --- 이마 주름 (놀라면 진해지고 많아져요)
  const fw=[];for(const [y,w] of [[.5,.17],[.555,.13],[.6,.1]]){const t=new THREE.Mesh(new THREE.TorusGeometry(w,.004,4,18,Math.PI*.5),line);t.position.set(0,y-w*.8,.455);t.rotation.z=Math.PI*.25;grp.add(t);fw.push(t);}
  for(const x of [-.14,.14]){const t=new THREE.Mesh(new THREE.TorusGeometry(.08,.008,4,10,Math.PI*.45),line);t.position.set(x*1.05,.17,.47);t.rotation.z=x>0?-.35:Math.PI*.8;grp.add(t);}
  const crows=[];for(const sd of [-1,1]){for(const k of [-1,0,1]){const c=new THREE.Mesh(new THREE.BoxGeometry(.041,.004,.005),line);c.position.set(sd*.275,(variant==='D' ? .37 : .405)+k*.028,.39);c.rotation.set(0,sd*.9,k*.35*sd);grp.add(c);crows.push(c);}
    // A shallow under-eye fold, tapered into the cheek at both ends.
    const pad=new THREE.PlaneGeometry(.122,.032,8,4);
    const pos=pad.attributes.position;
    for(let i=0;i<pos.count;i++){
      const u=pos.getX(i)/.061, v=pos.getY(i)/.016;
      const taper=Math.max(0,1-u*u);
      pos.setXYZ(i,pos.getX(i),v*.015*taper+.015*u*u+.005*sd*u,
        .022*taper*(1-v*v)-.007);
    }
    const bag=new THREE.Mesh(sk(pad),skin);bag.position.set(sd*.175,variant==='D' ? .292 : .326,.45);
    grp.add(bag);
  }
  if(variant==='D'){
    const chin=new THREE.Mesh(new THREE.TorusGeometry(.06,.008,4,10,Math.PI*.6),line);
    chin.position.set(0,.045,.4);chin.rotation.z=Math.PI*1.2;grp.add(chin);
  }
  const relief=grp.children.slice(reliefStart);
  // --- 눈
  const eyes=[];
  const eyeLift=0;
  for(const sd of [-1,1]){
    const eye=makeEye(sd,variant,{lid:lidM,lash,fold:line});
    eye.group.position.y+=eyeLift;
    grp.add(eye.group);
    const b=new THREE.Group();b.position.set(sd*.175,.475+eyeLift,.425);grp.add(b);
    // One raised arch per brow with a fuller inner end and a fine tail.
    const arch=new THREE.CatmullRomCurve3([[-.058,0],[-.027,.012],[.009,.016],[.043,.010],[.066,-.001]]
      .map(([x,y])=>new THREE.Vector3(x*sd,y,-.09*x)));
    const browGeo=new THREE.TubeGeometry(arch,10,.016,6,false);
    const browPos=browGeo.attributes.position, vertex=new THREE.Vector3();
    for(let row=0;row<=10;row++){
      const t=row/10, center=arch.getPointAt(t);
      const taper=.15+.85*Math.sin(Math.PI*t)**.55*(1-.50*t);
      for(let k=0;k<=6;k++){
        const i=row*7+k;
        vertex.fromBufferAttribute(browPos,i).sub(center).multiplyScalar(taper).add(center);
        browPos.setXYZ(i,vertex.x,vertex.y,vertex.z);
      }
    }
    browGeo.computeVertexNormals();b.add(new THREE.Mesh(browGeo,browM));
    eyes.push({eye,brow:b,sd});
  }
  // --- 입
  const mouth=new THREE.Group();mouth.name='mouth';mouth.position.set(0,.115,.421);grp.add(mouth);
  const shapes={};
  // Two tapered lips share the corner points; the central groove stays in shadow.
  for(const [name,bend,tilt] of [['smile',.017,0],['frown',-.015,0],['smirk',.010,.014]]){
    const lips=new THREE.Group();
    const tailorSmile=variant==='D' && name==='smile';
    for(const upper of [false,true]){
      const vertices=[],indices=[];
      for(let i=0;i<=16;i++){
        const x=i/8-1, pad=1-x*x, y=(tailorSmile ? .030 : bend)*x*x+tilt*x;
        const thick=upper ? .012*(1-.4*Math.exp(-25*x*x)) : -.016;
        for(const [dy,z] of [[0,0],[thick*.5,.007],[thick,-.002]])
          vertices.push(x*(tailorSmile || variant!=='D' ? .082 : .064),y+dy*pad,z*pad-.005*x*x);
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
  const crossSection=variant==='C' ? [
    [-.064,.001],[-.049,.007],[.006,.005],[.023,.006],[.029,.002]
  ] : [
    [-.046,.001],[-.034,.007],[-.016,.005],[-.003,.006],[.007,.002]
  ];
  for(let i=0;i<=smileSegments;i++){
    const x=2*i/smileSegments-1, fullness=1-x*x;
    const smileY=variant==='C' ? .018+.045*x*x : .047+.019*x*x;
    const front=.010-.021*x*x;
    for(const [y,z] of crossSection) points.push((variant==='C' ? .134 : .091)*x,smileY+y*fullness*(variant==='C' ? 1.42 : 1),front+z*fullness);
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
  const neutral=variant==='A'
    ? {...EXPR.neutral,oL:.76,oR:.87,bY:[-.008,.017],mouth:'smirk',blush:.40,fw:.38}
    : variant==='C' ? {...EXPR.neutral,oL:.74,oR:.74,blush:.60,fw:.38} : EXPR.neutral;
  const cur={...neutral,bT:[...neutral.bT],bY:[...neutral.bY]};
  let blinkWeight=0;
  const apply=(P)=>{
    for(const E of eyes){const L=E.sd<0;const o=L?P.oL:P.oR;
      E.eye.pose(o*(variant==='D' ? 1 : .84)*(1-blinkWeight),P.happy,P.lx,P.iris);const i=L?0:1;
      E.brow.rotation.z=P.bT[i]*E.sd*-1;E.brow.position.y=.475+eyeLift+P.bY[i];}
    for(const k in shapes)shapes[k].visible=k===P.mouth;
    for(const c of cheeks){c.material.opacity=Math.min(1,.4+.6*P.blush);}
    fw.forEach((t,i)=>{t.visible=P.fw>i*.5;t.scale.setScalar(1+(P.fw-1)*.08);});
    scrunch.visible=P.sc>.5;nose.position.y=P.sc*.008;crows.forEach(c=>c.scale.x=1+P.happy*.6+P.sc*.3);
  };
  let target=neutral,blend=1,from=null,dur=.15;
  grp.userData.set=(name,d=.15)=>{const T=name==='neutral' ? neutral : EXPR[name]||neutral;from={...cur,bT:[...cur.bT],bY:[...cur.bY]};target={...T};blend=d>0?0:1;dur=d;if(d<=0){Object.assign(cur,T,{bT:[...T.bT],bY:[...T.bY]});apply(cur);}};
  grp.userData.tick=(dt)=>{if(blend>=1||!from)return;blend=Math.min(1,blend+dt/dur);const k=blend*blend*(3-2*blend);
    for(const key of ['oL','oR','iris','lx','blush','fw','sc','happy'])cur[key]=THREE.MathUtils.lerp(from[key],target[key],k);
    for(const i of [0,1]){cur.bT[i]=THREE.MathUtils.lerp(from.bT[i],target.bT[i],k);cur.bY[i]=THREE.MathUtils.lerp(from.bY[i],target.bY[i],k);}
    cur.mouth=k<.5?from.mouth:target.mouth;apply(cur);};
  grp.userData.setBlink=(weight)=>{blinkWeight=THREE.MathUtils.clamp(weight,0,1);apply(cur);};
  // Fit each relief to the skinned cheek/forehead once in bind pose.
  grp.userData.fitRelief=(headMesh)=>{
    grp.updateWorldMatrix(true,true);
    const ray=new THREE.Raycaster(), local=new THREE.Vector3(), dir=new THREE.Vector3(0,0,-1).transformDirection(grp.matrixWorld);
    const skinSurfaces=[headMesh,grp.parent.getObjectByName('hairline-skin')].filter(Boolean);
    grp.parent.updateWorldMatrix(true,true);
    for(const {brow} of eyes){
      local.copy(brow.position);local.z=1.4;
      ray.set(grp.localToWorld(local),dir);
      const hit=ray.intersectObjects(skinSurfaces,false)[0];
      if(hit)brow.position.z=grp.worldToLocal(hit.point).z-(variant==='C' ? .012 : 0);
    }
    if(variant!=='D'){
      ray.set(grp.localToWorld(local.set(0,mouth.position.y,1.4)),dir);
      const hit=ray.intersectObjects(skinSurfaces,false)[0];
      if(hit)mouth.position.z=grp.worldToLocal(hit.point).z+.010;
    }
    if(variant==='C'){
      const pos=shapes.grin.geometry.attributes.position;
      for(let i=0;i<pos.count;i++){
        const height=mouth.position.y+pos.getY(i);
        ray.set(grp.localToWorld(local.set(pos.getX(i),height,1.4)),dir);
        const hit=ray.intersectObjects(skinSurfaces,false)[0];
        if(hit)pos.setZ(i,grp.worldToLocal(hit.point).z-mouth.position.z+.011+pos.getZ(i));
      }
      shapes.grin.geometry.computeVertexNormals();
      shapes.grin.geometry.computeBoundingSphere();
    }
    for(const mark of relief){
      const geometry=mark.geometry,pos=geometry.attributes.position;
      const projected=new Set();
      for(let i=0;i<pos.count;i++){
        local.fromBufferAttribute(pos,i);
        const depth=local.z;
        grp.worldToLocal(mark.localToWorld(local));local.z=1.4;
        ray.set(grp.localToWorld(local),dir);
        const hit=ray.intersectObjects(skinSurfaces,false)[0];
        if(!hit)continue;
        grp.worldToLocal(hit.point);
        if(variant!=='D' && hit.point.z<.22)continue;
        projected.add(i);
        hit.point.z+=.004+depth*.55;
        mark.worldToLocal(grp.localToWorld(hit.point));pos.setXYZ(i,hit.point.x,hit.point.y,hit.point.z);
      }
      if(variant!=='D' && projected.size<pos.count){
        // An unprojected corner outside the rounded cheek would stretch
        // the relief into a line when it was seen at a grazing angle.
        const indices=[];
        for(let i=0;i<geometry.index.count;i+=3){
          const a=geometry.index.getX(i),b=geometry.index.getX(i+1),c=geometry.index.getX(i+2);
          if(projected.has(a) && projected.has(b) && projected.has(c))indices.push(a,b,c);
        }
        geometry.setIndex(indices);
      }
      pos.needsUpdate=true;geometry.computeVertexNormals();geometry.computeBoundingSphere();
    }
  };
  grp.userData.mouth=mouth;grp.userData.expr=EXPR;
  apply(cur);
  return grp;
}

function buildSunglasses(){
  const grp=new THREE.Group();grp.name='sunglasses';
  const bronze=M('#8b634b',{r:.34,m:.38,flat:false}),lens=M('#5e433d',{opacity:.50,r:.22,flat:false});
  lens.depthWrite=false;
  for(const x of [-.172,.172]){
    const rim=new THREE.Mesh(new THREE.TorusGeometry(.148,.014,8,24),bronze);rim.position.set(x,0,0);grp.add(rim);
    const l=new THREE.Mesh(new THREE.CircleGeometry(.144,24),lens);l.position.set(x,0,-.004);grp.add(l);}
  const br=new THREE.Mesh(new THREE.TorusGeometry(.032,.009,6,10,Math.PI),bronze);br.position.y=-.007;grp.add(br);
  for(const s of [-1,1]){
    const wing=clothTrim([[s*.318,.024,0],[s*.378,.020,-.138],[s*.426,.004,-.35],[s*.419,-.026,-.46]]
      .map(p=>new THREE.Vector3(...p)),bronze,.010);
    grp.add(wing);
  }
  return grp;
}
function buildRoundGlasses(tailor=false){
  const grp=new THREE.Group();grp.name='round-glasses';
  const rimMat=tailor ? M('#252022',{r:.42,m:.25,flat:false}) : M('#3a3a3a',{r:.4,m:.5,flat:false});
  const lens=M('#e8f4ff',{opacity:.22,r:.05,flat:false});
  const gold=M('#c99c52',{m:.58,r:.32,flat:false});
  const radius=tailor ? .119 : .074, tube=tailor ? .0145 : .0085, sep=tailor ? .146 : .107;
  for(const x of [-sep,sep]){
    const rim=new THREE.Mesh(new THREE.TorusGeometry(radius,tube,8,24),rimMat);rim.position.x=x;grp.add(rim);
    const l=new THREE.Mesh(new THREE.CircleGeometry(radius-.005,22),lens);l.position.set(x,0,-.004);grp.add(l);
  }
  const br=new THREE.Mesh(new THREE.TorusGeometry(.042,tailor?.009:.01,6,10,Math.PI),tailor?gold:rimMat);
  br.position.y=tailor?.005:.01;grp.add(br);
  const temples=tailor ? gold : rimMat;
  for(const side of [-1,1]){
    if(tailor){
      // Gold hinge endpiece bridging the round rim cleanly into the temple wire
      const hinge=new THREE.Mesh(new THREE.BoxGeometry(.024,.014,.014),gold);
      hinge.position.set(side*(sep+radius+.006),.004,-.002);grp.add(hinge);
      const path=new THREE.CatmullRomCurve3([[sep+radius+.012,.004,-.004],[.33,.005,-.09],[.42,.007,-.26],
        [.448,.006,-.39],[.435,-.030,-.445]].map(([x,y,z])=>new THREE.Vector3(side*x,y,z)));
      grp.add(new THREE.Mesh(new THREE.TubeGeometry(path,14,.0085,6,false),temples));
    }else{
      const path=[[sep+radius,.017,0],[.255,.031,-.095],[.376,.051,-.24],[.437,.030,-.405]];
      grp.add(clothTrim(path.map(([x,y,z])=>new THREE.Vector3(x*side,y,z)),rimMat,.007));
    }
  }
  return grp;
}
function buildStrawHat(){
  const grp=new THREE.Group();grp.name='straw-hat';
  const straw=M('#e8c174'),band=M('#b9322c');
  const brim=garmentLathe([[0,-.028],[.52,-.028],[.80,-.044],[1.015,-.020],[1.023,.003],[.88,.025],[.58,.055],[0,.055]],straw,36);
  const bp=brim.geometry.attributes.position;
  for(let i=0;i<bp.count;i++){
    const x=bp.getX(i),z=bp.getZ(i),r=Math.hypot(x,z);
    bp.setY(i,bp.getY(i)+.055*r*r*Math.sin(2*Math.atan2(x,z)+.7));
  }
  brim.geometry.computeVertexNormals();grp.add(brim);
  const crown=garmentLathe([[.53,.033],[.518,.139],[.482,.270],[.421,.379],[.29,.46],[.12,.504],[0,.511]],straw,26);
  grp.add(crown);
  grp.add(garmentLathe([[.537,.05],[.532,.087],[.520,.151],[.508,.169]],band,26));
  const knot=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),band);knot.scale.set(.073,.069,.048);knot.position.set(.04,.105,-.528);grp.add(knot);
  for(const sd of [-1,1]){
    const tail=new THREE.Mesh(new THREE.SphereGeometry(1,10,7),band);
    tail.scale.set(.064,.154,.019);
    tail.position.set(sd*.116,.054,-.59);tail.rotation.set(-.44,0,-sd*.77);grp.add(tail);
  }
  const weave=M('#c99f5e',{r:.9});
  for(const r of [.625,.704,.787,.877,.957]){
    const rim=new THREE.TorusGeometry(r,.003,4,36);rim.rotateX(Math.PI/2);
    const p=rim.attributes.position;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),z=p.getZ(i);
      const height=r<=.88 ? .055-.030*(r-.58)/.30 : .025-.022*(r-.88)/.143;
      p.setY(i,p.getY(i)+height+.055*r*r*Math.sin(2*Math.atan2(x,z)+.7));
    }
    grp.add(new THREE.Mesh(rim,weave));
  }
  return grp;
}

function buildForeheadScarf(){
  const scarf=new THREE.Group();scarf.name='red-forehead-scarf';
  const red=M('#a42d2d',{flat:false});
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.439,.461,.105,28,1,true,-1.34,2.68),red);
  band.position.set(0,.655,-.065);
  band.scale.z=1.05;scarf.add(band);
  const edge=clothTrim(Array.from({length:13},(_,i)=>{
    const a=-1.30+i*2.6/12;
    return new THREE.Vector3(.451*Math.sin(a),.686,-.060+.47*Math.cos(a));
  }),M('#d85951'),.008);
  scarf.add(edge);
  return scarf;
}

function buildPaperFan(){
  const fan=new THREE.Group();fan.name='nap-paper-fan';
  const geo=new THREE.CircleGeometry(.240,24,.15,Math.PI-.30);
  const rgb=[], cream=new THREE.Color('#f4e4bf'), shadow=new THREE.Color('#bfa47a');
  for(let i=0;i<geo.attributes.position.count;i++){
    const tint=i%2 ? cream : shadow;
    rgb.push(tint.r,tint.g,tint.b);
  }
  geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  fan.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92,side:THREE.DoubleSide})));
  const grip=new THREE.Mesh(new THREE.BoxGeometry(.026,.139,.024),M('#8d6848'));
  grip.position.y=-.049;fan.add(grip);
  fan.visible=false;
  return fan;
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
function surfaceKit(model){
  const place=(obj,bone)=>{
    model.add(obj);obj.updateMatrixWorld(true);bone.attach(obj);
    obj.traverse(m=>{if(m.isMesh)m.castShadow=true;});
    return obj;
  };
  return {place};
}

// The approved A/C concepts use broad blocks of fabric on the same joints.
function coatTexture(market,apronMap){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=512;
  const ctx=canvas.getContext('2d');
  ctx.scale(512,512);
  const polygon=(fill,points)=>{
    ctx.fillStyle=fill;ctx.beginPath();
    points.forEach(([x,y],i)=>i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.closePath();ctx.fill();
  };
  ctx.fillStyle=market ? '#24a9a6' : '#54758a';
  ctx.fillRect(0,0,1,1);
  if(market){
    polygon('#287c9a',[[.15,0],[.85,0],[.79,.48],[.78,.93],[.22,.93],[.21,.48]]);
    polygon('#ee4a94',[[.25,.36],[.39,.28],[.42,0],[.58,0],[.62,.28],[.75,.36],[.75,.64],[.25,.64]]);
    polygon('#29b9af',[[.30,0],[.425,0],[.385,.50],[.30,.46]]);
    polygon('#29b9af',[[.575,0],[.70,0],[.70,.46],[.615,.50]]);
    polygon('#20a4a7',[[.25,.64],[.75,.64],[.74,.96],[.26,.96]]);
    polygon('#f1e3c9',[[.425,0],[.575,0],[.536,.18],[.5,.36],[.464,.18]]);
    ctx.fillStyle='#187a85';ctx.fillRect(0,.93,1,.07);
  }else{
    // A light collar, dark wash at the seams and an open front over the apron.
    const wash=ctx.createLinearGradient(0,0,1,1);
    wash.addColorStop(0,'#3f5a6a');wash.addColorStop(.38,'#7292a2');wash.addColorStop(.76,'#526f82');wash.addColorStop(1,'#3f5a6a');
    ctx.fillStyle=wash;ctx.fillRect(0,0,1,1);
    polygon('#e8dec4',[[.327,0],[.673,0],[.59,.29],[.563,.39],[.56,1],[.44,1],[.437,.39],[.41,.29]]);
    for(let y=.40;y<1;y+=.15)ctx.drawImage(apronMap.image,.441,y,.118,.151);
    for(const x of [.15,.30,.37,.63,.70,.85]){
      ctx.fillStyle='#394f60';ctx.fillRect(x,.26,.006,.71);
      ctx.fillStyle='#8ca1a8';ctx.fillRect(x+.006,.26,.003,.71);
    }
    ctx.fillStyle='#415d6d';ctx.fillRect(0,.91,1,.035);
    ctx.fillStyle='#8ca1a8';ctx.fillRect(0,.93,1,.008);
  }
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  texture.anisotropy=4;
  return texture;
}

function clothTrim(points,material,radius){
  return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),points.length*3,radius,6,false),material);
}

function coatPanel(points,material){
  const geometry=new THREE.BufferGeometry();
  geometry.setFromPoints(points);
  geometry.setIndex([0,1,2,0,2,3]);
  geometry.computeVertexNormals();
  return new THREE.Mesh(geometry,material);
}

function buildStreetCoat(market,apronMap){
  const coat=new THREE.Group();
  coat.name=market ? 'color-block-windbreaker' : 'denim-jacket';
  const profile=[
    [.475,.398,.335],[.51,.424,.357],[.57,.458,.385],[.70,.463,.389],
    [.86,.449,.373],[1.01,.424,.355],[1.11,.365,.320],[1.18,.264,.236],[1.225,.191,.178]
  ];
  const trim=M(market ? '#2b8595' : '#9baeb6',{flat:false});
  const seam=M(market ? '#226174' : '#364e61');
  const lapel=M(market ? '#e44190' : '#7796a6');
  const steps=48;
  const pos=[],uv=[],idx=[];
  function surface(angle,y,offset=0){
    const i=Math.max(1,profile.findIndex(row=>row[0]>=y));
    const [y0,w0,d0]=profile[i-1], [y1,w1,d1]=profile[i];
    const t=THREE.MathUtils.clamp((y-y0)/(y1-y0),0,1);
    const puff=.018*Math.cos(5*angle+.65)*Math.exp(-((y-.57)**2)/.009);
    return new THREE.Vector3(
      (THREE.MathUtils.lerp(w0,w1,t)+offset+puff)*Math.sin(angle),
      y+.039*(1-THREE.MathUtils.smoothstep(y,.57,.88)),
      -.023+(THREE.MathUtils.lerp(d0,d1,t)+offset+puff)*Math.cos(angle)
    );
  }
  profile.forEach(([y],row)=>{
    for(let i=0;i<=steps;i++){
      const f=i/steps,a=(f-.5)*Math.PI*2;
      pos.push(...surface(a,y).toArray());uv.push(f,(y-.475)/.75);
      if(row && i){
        const p=row*(steps+1)+i;
        idx.push(p-steps-2,p-steps-1,p,p-steps-2,p,p-1);
      }
    }
  });
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setIndex(idx);geometry.computeVertexNormals();
  coat.add(new THREE.Mesh(geometry,M('#ffffff',{map:coatTexture(market,apronMap),r:.91,flat:false})));

  for(const side of [-1,1]){
    const collar=[
      surface(side*1.18,1.215,.006),surface(side*.42,1.18,.016),
      surface(side*.14,market ? .968 : 1.02,.018),surface(side*.60,1.065,.076)
    ];
    const collarTop=coatPanel(collar,lapel);
    collarTop.material.side=THREE.DoubleSide;coat.add(collarTop);
    coat.add(clothTrim(collar.slice(0,3),trim,.012));
    const pocketY=market ? .64 : .875;
    const b=side*(market ? .51 : .48);
    const pocket=[
      surface(b-.16,pocketY+.043,.017),surface(b+.16,pocketY+.043,.017),
      surface(b+.15,pocketY-.04,.016),surface(b-.15,pocketY-.056,.017)
    ];
    if(market){
      coat.add(clothTrim([surface(side*.48,.727,.011),surface(side*.62,.668,.015),surface(side*.78,.602,.014)],trim,.015));
    }else{
      const flap=coatPanel(pocket,seam);
      flap.material.side=THREE.DoubleSide;coat.add(flap);
      coat.add(clothTrim(pocket.slice(0,2),trim,.006));
      const stud=new THREE.Mesh(new THREE.SphereGeometry(.015,8,6),M('#cbb591',{r:.46,m:.3}));
      stud.position.copy(surface(b,pocketY,.025));coat.add(stud);
    }
  }
  if(market){
    coat.add(clothTrim([.51,.68,.82,.955].map(y=>surface(0,y,.010)),seam,.013));
    const pull=new THREE.Mesh(new THREE.BoxGeometry(.024,.049,.015),trim);
    pull.position.copy(surface(.025,.94,.023));coat.add(pull);
    const chain=new THREE.Group();chain.name='gold-chain';
    const links=[];
    for(let i=0;i<17;i++){
      const t=i/16,a=THREE.MathUtils.lerp(-.79,.79,t);
      const point=surface(a,1.185-.11*Math.sin(Math.PI*t),.028);
      const link=new THREE.TorusGeometry(.021,.006,5,9);
      link.scale(1.25,.8,1);link.rotateY(i%2 ? .49 : -.24);
      link.rotateZ(.62*(t-.5));
      link.translate(...point.toArray());links.push(link);
    }
    chain.add(new THREE.Mesh(mergeGeometries(links),M('#dfa931',{r:.37,m:.55,flat:false})));
    for(const g of links)g.dispose();
    coat.add(chain);
    return {coat,chain};
  }
  const patches=new THREE.Group();patches.name='denim-patches';
  for(const [a,y,tint] of [[-.83,1.011,'#db5227'],[.79,1.012,'#f579a7'],[-.63,.754,'#f0c366'],[.72,.66,'#aec9d8']]){
    const patch=new THREE.Group();
    const background=new THREE.Mesh(new THREE.CircleGeometry(.047,8),M('#ece1b2'));
    patch.add(background);
    if(tint==='#f579a7'){
      for(let i=0;i<5;i++){
        const theta=i*Math.PI*2/5,petal=new THREE.Mesh(new THREE.CircleGeometry(.020,8),M(tint));
        petal.position.set(.027*Math.cos(theta),.027*Math.sin(theta),.001);patch.add(petal);
      }
      const center=new THREE.Mesh(new THREE.CircleGeometry(.015,10),M('#f3c34d'));center.position.z=.003;patch.add(center);
    }else{
      const badge=new THREE.Mesh(new THREE.CircleGeometry(.039,9),M(tint));
      badge.position.z=.002;patch.add(badge);
    }
    patch.position.copy(surface(a,y,.015));patch.rotation.y=a;patches.add(patch);
  }
  coat.add(patches);
  return {coat,patches};
}

function garmentLathe(profile,material,sides=16){
  return new THREE.Mesh(new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),sides),material);
}

function roundedShape(material,{x=0,y,z,width,height,length,bottom=0}){
  const geo=new THREE.SphereGeometry(1,16,8);
  const p=geo.attributes.position;
  for(let i=0;i<p.count;i++)p.setXYZ(i,x+width*p.getX(i),Math.max(bottom,y+height*p.getY(i)),z+length*p.getZ(i));
  geo.computeVertexNormals();
  return new THREE.Mesh(geo,material);
}

function buildStreetFoot(market,side){
  const shoe=new THREE.Group();
  shoe.name=market ? 'color-block-trainer' : 'red-rubber-boot';
  const white=M('#f1eadc',{flat:false}), sole=M(market ? '#4d454e' : '#a47945');
  const upper=M(market ? '#eee4d9' : '#c23f39',{r:market ? .86 : .54,flat:false});
  shoe.add(roundedShape(sole,{y:.022,z:.071,width:.154,height:.038,length:.224}));
  shoe.add(roundedShape(market ? white : upper,{y:.067,z:.07,width:.154,height:.056,length:.226,bottom:.025}));
  shoe.add(roundedShape(upper,{y:.111,z:.086,width:.143,height:.085,length:.204,bottom:.054}));
  if(market){
    const heel=roundedShape(M('#824994'),{y:.137,z:-.083,width:.134,height:.060,length:.081,bottom:.092});
    shoe.add(heel);
    const ankle=garmentLathe([[.09,.13],[.104,.166],[.101,.205],[.087,.216]],white);
    shoe.add(ankle);
    const tongue=roundedShape(M('#df6961'),{y:.165,z:.072,width:.071,height:.037,length:.073,bottom:.148});
    shoe.add(tongue);
    for(const sign of [-1,1]){
      shoe.add(roundedShape(M('#239e9d'),{x:sign*.117,y:.104,z:.091,width:.032,height:.033,length:.084,bottom:.078}));
    }
    for(let i=0;i<3;i++){
      const z=.116+i*.029,y=.207-i*.011;
      shoe.add(clothTrim([[-.063,y-.013,z],[0,y,z+.012],[.063,y-.013,z]].map(p=>new THREE.Vector3(...p)),white,.013));
    }
  }else{
    const shaft=garmentLathe([[.097,.077],[.133,.119],[.121,.19],[.129,.257],[.126,.269],[.107,.269],[.103,.236]],upper);
    shaft.position.z=-.016;shoe.add(shaft);
  }
  shoe.position.x=side*.170;
  return shoe;
}

function buildStreetClothes(model,bones,K,variant){
  const market=variant==='A';
  const body=model.getObjectByName('Rogue_Body');
  body.visible=false;
  const apronMap=market ? null : floralTexture({bg:'#5a5440',petals:['#e69565','#e6c276','#d46a53','#f4d9aa'],center:'#f2c755',leaf:'#85824b',count:26,seed:14});
  const outfit=buildStreetCoat(market,apronMap);
  K.place(outfit.coat,bones.chest);
  const neck=garmentLathe([[.163,1.12],[.175,1.21],[.164,1.26],[.134,1.34],[0,1.36]],body.material);
  const neckUV=neck.geometry.attributes.uv;
  for(let i=0;i<neckUV.count;i++)neckUV.setXY(i,.0625,.17);
  K.place(neck,bones.chest);
  const trousersMap=market ? floralTexture({bg:'#82305f',petals:['#cb689f','#b46cbe','#de789b'],center:'#e39960',leaf:'#769147',count:16,seed:23}) : null;
  if(trousersMap)trousersMap.repeat.set(1.5,1);
  const cloth=M(market ? '#ffffff' : '#536e73',{map:trousersMap,r:.92,flat:false});
  const seat=garmentLathe([[0,.378],[.219,.398],[.310,.455],[.339,.53],[.329,.587]],cloth,20);
  seat.name='trouser-seat';seat.scale.z=.79;K.place(seat,bones.hips);
  const cuff=M(market ? '#852a5d' : '#94a3a6');
  const sky=M(market ? '#278eaa' : '#5f8096',{flat:false});
  const pink=M('#e74591',{flat:false});
  const tosiMap=market ? null : floralTexture({bg:'#a95365',petals:['#f6b557','#e4879a','#e9dab2'],center:'#e88e3f',leaf:'#609554',count:14,seed:19});
  if(tosiMap)tosiMap.repeat.set(1.6,.77);
  const forearm=market ? pink : M('#ffffff',{map:tosiMap,flat:false});
  const cuffSleeve=M(market ? '#239c9e' : '#8da2ac');
  const tosi={};
  for(const arm of ['ArmLeft','ArmRight']){
    const hand=model.getObjectByName('Rogue_'+arm);
    stripCells(hand,new Set(['5,0','6,0','0,1','1,1','3,0']));
    const pos=hand.geometry.attributes.position;
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i);
      const taper=.78+.22*THREE.MathUtils.smoothstep(Math.abs(x),.69,.83);
      pos.setY(i,1.106+(pos.getY(i)-1.106)*taper);
      pos.setZ(i,pos.getZ(i)*taper);
    }
    hand.geometry.computeVertexNormals();
    hand.geometry.computeBoundingSphere();
  }
  for(const side of [-1,1]){
    const sd=side>0 ? 'l' : 'r';
    model.getObjectByName(side>0 ? 'Rogue_LegLeft' : 'Rogue_LegRight').visible=false;
    const hip=garmentLathe([[.144,.283],[.17,.311],[.197,.400],[.188,.526],[.151,.639]],cloth);
    hip.scale.z=1.02;hip.position.x=side*.170;K.place(hip,bones['upperleg'+sd]);
    const shin=garmentLathe([[.115,.169],[.132,.197],[.171,.228],[.180,.276],[.157,.340],[.139,.373]],cloth);
    shin.scale.z=1.05;shin.position.x=side*.170;K.place(shin,bones['lowerleg'+sd]);
    const trouserCuff=garmentLathe([[.113,.175],[.131,.180],[.138,.213],[.131,.222]],cuff);
    trouserCuff.position.x=side*.170;K.place(trouserCuff,bones['lowerleg'+sd]);

    const shoulder=garmentLathe([[0,-.061],[.137,-.034],[.178,.057],[.174,.172],[.149,.270]],sky);
    shoulder.position.set(side*.242,1.106,0);
    shoulder.rotation.z=-side*Math.PI/2;K.place(shoulder,bones['upperarm'+sd]);
    const shoulderLining=roundedShape(sky,{x:side*.349,y:1.087,z:-.007,width:.127,height:.133,length:.158});
    K.place(shoulderLining,bones.chest);
    const sleeve=garmentLathe([[.134,0],[.169,.061],[.163,.162],[.145,.243],[.131,.275]],forearm);
    sleeve.position.set(side*.455,1.106,0);
    sleeve.rotation.z=-side*Math.PI/2;K.place(sleeve,bones['lowerarm'+sd]);
    tosi[sd]=sleeve;
    const wrist=garmentLathe([[.131,0],[.134,.017],[.116,.044],[.092,.044]],cuffSleeve);
    wrist.position.set(side*.714,1.106,0);
    wrist.rotation.z=-side*Math.PI/2;K.place(wrist,bones['lowerarm'+sd]);
    if(market){
      const elbow=roundedShape(sky,{y:1.11,z:-.135,width:.061,height:.080,length:.021,x:side*.552});
      K.place(elbow,bones['lowerarm'+sd]);
    }
    K.place(buildStreetFoot(market,side),bones['foot'+sd]);
  }
  if(market)return {coat:outfit.coat,chain:outfit.chain};
  apronMap.repeat.set(1.55,1.2);
  const apron=new THREE.Mesh(new THREE.LatheGeometry([[.442,.307],[.454,.334],[.403,.451],[.361,.573]]
    .map(p=>new THREE.Vector2(...p)),22,-1.04,2.08),M('#ffffff',{map:apronMap,r:.92,flat:false}));
  apron.name='floral-apron';
  apron.material.side=THREE.DoubleSide;
  K.place(apron,bones.hips);
  const tieMat=M('#a67d4c');
  const belt=garmentLathe([[.382,.538],[.385,.565]],tieMat,28);
  K.place(belt,bones.hips);
  for(const side of [-1,1]){
    const bow=clothTrim([[0,.555,-.392],[side*.112,.603,-.412],[side*.100,.537,-.427],[0,.555,-.392],
      [side*.045,.455,-.414]].map(p=>new THREE.Vector3(...p)),tieMat,.018);
    K.place(bow,bones.hips);
  }
  return {coat:outfit.coat,patches:outfit.patches,apron,tosiL:tosi.l,tosiR:tosi.r};
}

function stripCells(mesh, dropSet){
  const g=mesh.geometry,uv=g.attributes.uv,idx=g.index;
  const isDrop=i=>dropSet.has(`${Math.floor(uv.getX(i)*8)},${Math.floor(uv.getY(i)*4)}`);
  const keep=[];
  for(let t=0;t<idx.count;t+=3){
    const a=idx.getX(t),b=idx.getX(t+1),c=idx.getX(t+2);
    if(isDrop(a)&&isDrop(b)&&isDrop(c))continue;
    keep.push(a,b,c);
  }
  const ng=g.clone();ng.setIndex(keep);mesh.geometry=ng;
}

function makeKnitTextures({base='#8c2f4f',dark='#6b203a',light='#a84266',ribbed=false,repeatX=6,repeatY=4}={}){
  const S=256;
  const cv=document.createElement('canvas');cv.width=cv.height=S;
  const cx=cv.getContext('2d');
  const bv=document.createElement('canvas');bv.width=bv.height=S;
  const bx=bv.getContext('2d');
  cx.fillStyle=base;cx.fillRect(0,0,S,S);
  bx.fillStyle='#808080';bx.fillRect(0,0,S,S);
  if(ribbed){
    const cols=16,cw=S/cols;
    for(let i=0;i<cols;i++){
      const x=i*cw;
      cx.fillStyle=dark;cx.fillRect(x,0,cw*.36,S);
      cx.fillStyle=light;cx.fillRect(x+cw*.46,0,cw*.32,S);
      bx.fillStyle='#242424';bx.fillRect(x,0,cw*.36,S);
      bx.fillStyle='#ececec';bx.fillRect(x+cw*.46,0,cw*.38,S);
      // Subtle knit horizontal stitches inside each rib wale
      cx.strokeStyle='rgba(40,10,20,.18)';cx.lineWidth=1.4;
      for(let y=0;y<S;y+=10){cx.beginPath();cx.moveTo(x+cw*.4,y);cx.lineTo(x+cw*.85,y+3);cx.stroke();}
    }
  }else{
    // Alternating raised stitches follow the grain across the back and sleeves.
    const wales=18,rows=26,cw=S/wales,rh=S/rows;
    for(let c=0;c<wales;c++){
      const x=c*cw, cable=(c%4===1||c%4===2);
      cx.globalAlpha=1;
      if(cable){
        cx.fillStyle='rgba(255,210,225,.07)';cx.fillRect(x,0,cw,S);
        bx.fillStyle='#9e9e9e';bx.fillRect(x+1,0,cw-2,S);
      }else{
        cx.fillStyle='rgba(35,8,18,.09)';cx.fillRect(x,0,cw*.25,S);
        bx.fillStyle='#626262';bx.fillRect(x,0,cw*.28,S);
      }
      for(let r=0;r<rows;r++){
        const y=r*rh;
        for(const [ctx,tint,width,alpha,offset] of [
          [cx,dark,4,.78,1.2],[cx,light,2.2,.82,0],[bx,'#dfdfdf',3,1,0]
        ]){
          ctx.strokeStyle=tint;ctx.globalAlpha=alpha;ctx.lineWidth=width;ctx.lineCap='round';
          ctx.beginPath();
          ctx.moveTo(x+2,y+1.6+offset);
          ctx.quadraticCurveTo(x+cw*.24,y+rh*.70+offset,x+cw*.5,y+rh-1.7+offset);
          ctx.quadraticCurveTo(x+cw*.76,y+rh*.70+offset,x+cw-2,y+1.6+offset);
          ctx.stroke();
        }
      }
    }
    cx.globalAlpha=1;
  }
  const map=new THREE.CanvasTexture(cv);map.wrapS=map.wrapT=THREE.RepeatWrapping;map.repeat.set(repeatX,repeatY);map.colorSpace=THREE.SRGBColorSpace;
  const bump=new THREE.CanvasTexture(bv);bump.wrapS=bump.wrapT=THREE.RepeatWrapping;bump.repeat.set(repeatX,repeatY);
  return {map,bump};
}

function makeTapeTexture(){
  const W=1024,H=128;
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const c=cv.getContext('2d');
  c.fillStyle='#8fd0b5';c.fillRect(0,0,W,H);
  // Subtle woven edge borders
  c.fillStyle='#78bfa1';c.fillRect(0,0,W,7);c.fillRect(0,H-7,W,7);
  c.fillStyle='#245746';
  c.font='bold 26px ui-monospace,monospace';c.textAlign='center';c.textBaseline='middle';
  const step=16;
  for(let i=0;i*step<W;i++){
    const x=i*step+4;
    const major=i%5===0, cm=i%10===0;
    const len=cm?40:major?28:18;
    const w=cm?3.6:2.2;
    c.fillRect(x,6,w,len);
    c.fillRect(x,H-6-len,w,len*.55);
    if(cm&&i>0&&i<62){
      c.save();c.translate(x+2,H*.56);c.fillText(String(i),0,0);c.restore();
    }
  }
  const t=new THREE.CanvasTexture(cv);t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;
  return t;
}

function makeGinghamTexture(){
  const S=128;
  const cv=document.createElement('canvas');cv.width=cv.height=S;
  const c=cv.getContext('2d');
  c.fillStyle='#f8e8d4';c.fillRect(0,0,S,S);
  const cell=32;
  c.fillStyle='rgba(208,62,56,.46)';
  for(let x=0;x<S;x+=cell*2)c.fillRect(x,0,cell,S);
  for(let y=0;y<S;y+=cell*2)c.fillRect(0,y,S,cell);
  c.fillStyle='rgba(176,34,34,.55)';
  for(let x=0;x<S;x+=cell*2)for(let y=0;y<S;y+=cell*2)c.fillRect(x,y,cell,cell);
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3.5,2.5);t.colorSpace=THREE.SRGBColorSpace;
  return t;
}

function makeSlacksTexture(){
  const S=128;
  const cv=document.createElement('canvas');cv.width=cv.height=S;
  const c=cv.getContext('2d');
  c.fillStyle='#554943';c.fillRect(0,0,S,S);
  c.strokeStyle='rgba(255,245,235,.06)';c.lineWidth=1;
  for(let i=-S;i<S*2;i+=6){c.beginPath();c.moveTo(i,0);c.lineTo(i+S,S);c.stroke();}
  c.strokeStyle='rgba(15,10,12,.09)';
  for(let i=-S;i<S*2;i+=6){c.beginPath();c.moveTo(i+3,0);c.lineTo(i+3+S,S);c.stroke();}
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);t.colorSpace=THREE.SRGBColorSpace;
  return t;
}

// Sculpted plum leather horsebit loafer grounded strictly at y = 0 in bind pose.
function buildLoafer(side,xCenter){
  const g=new THREE.Group();g.name=side>0?'loafer-left':'loafer-right';
  g.position.set(xCenter,0,0);
  const soleM=M('#4f243b',{r:.72,flat:false});
  const upperM=M('#733352',{r:.54,flat:false});
  const weltM=M('#5b2843',{r:.62,flat:false});
  const goldM=M('#d6a84c',{r:.26,m:.68,flat:false});

  // Rounded loafer footprint (min y = 0.000 exactly)
  const sh=new THREE.Shape();
  sh.moveTo(0,-.125);
  sh.bezierCurveTo(.098,-.125,.118,-.065,.114,.025);
  sh.bezierCurveTo(.118,.115,.116,.205,.072,.242);
  sh.bezierCurveTo(.035,.264,-.035,.264,-.072,.242);
  sh.bezierCurveTo(-.116,.205,-.118,.115,-.114,.025);
  sh.bezierCurveTo(-.118,-.065,-.098,-.125,0,-.125);

  const soleH=.032;
  const soleGeo=new THREE.ExtrudeGeometry(sh,{depth:soleH,bevelEnabled:true,bevelThickness:.004,bevelSize:.004,bevelSegments:1,curveSegments:12});
  soleGeo.rotateX(Math.PI/2);soleGeo.translate(0,soleH+.004,0);
  g.add(new THREE.Mesh(soleGeo,soleM));

  // Smooth rounded leather loafer body (lofted levels)
  const segs=18, rings=[];
  const levels=[
    [.034,.114,.248,-.122],
    [.064,.112,.242,-.118],
    [.094,.104,.215,-.112],
    [.118,.092,.152,-.104],
    [.134,.082,.092,-.096],
  ];
  for(const [y,rx,zF,zB] of levels){
    const ringPts=[];
    for(let i=0;i<segs;i++){
      const a=i/segs*Math.PI*2, sx=Math.sin(a), cz=Math.cos(a);
      const z=cz>=0 ? zF*cz : -zB*cz;
      ringPts.push([sx*rx,y,z]);
    }
    rings.push(ringPts);
  }
  const pos=[], idx=[];
  for(const r of rings)for(const p of r)pos.push(...p);
  for(let r=0;r<rings.length-1;r++){
    for(let c=0;c<segs;c++){
      const cn=(c+1)%segs, a=r*segs+c, b=r*segs+cn, d=(r+1)*segs+c, e=(r+1)*segs+cn;
      idx.push(a,b,d,b,e,d);
    }
  }
  // Cap top cleanly
  const topC=pos.length/3;pos.push(0,.136,.01);
  const base=(rings.length-1)*segs;
  for(let c=0;c<segs;c++)idx.push(topC,base+c,base+(c+1)%segs);
  const upGeo=new THREE.BufferGeometry();
  upGeo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  upGeo.setIndex(idx);upGeo.computeVertexNormals();
  g.add(new THREE.Mesh(upGeo,upperM));

  // Raised moccasin apron seam ridge around forefoot vamp
  const apronPts=[];
  for(let i=0;i<=16;i++){
    const a=THREE.MathUtils.lerp(-Math.PI*.48,Math.PI*.48,i/16);
    apronPts.push(new THREE.Vector3(Math.sin(a)*.092,.106-.012*Math.cos(a),.075+Math.cos(a)*.128));
  }
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(apronPts),18,.0065,5,false),weltM));

  // Leather instep keeper strap + crisp seated gold horsebit hardware
  const strapPts=[];
  for(let i=0;i<=8;i++){
    const t=i/8, x=THREE.MathUtils.lerp(-.095,.095,t);
    strapPts.push(new THREE.Vector3(x,.118-.014*(x/.095)**2,.135-.016*(x/.095)**2));
  }
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strapPts),10,.010,6,false),weltM));

  // Gold horsebit: central horizontal bar + two sculpted side C-stirrups seated flush on instep!
  const bit=new THREE.Group();
  bit.position.set(0,.126,.144);bit.rotation.x=.32;
  const bar=new THREE.Mesh(new THREE.CylinderGeometry(.0075,.0075,.088,8),goldM);
  bar.rotation.z=Math.PI/2;bit.add(bar);
  for(const s of [-1,1]){
    const loop=new THREE.Mesh(new THREE.TorusGeometry(.016,.006,6,14,Math.PI*1.35),goldM);
    loop.position.set(s*.048,0,0);
    loop.rotation.z=s>0?-Math.PI*.68:Math.PI*.32;
    bit.add(loop);
    const keeper=new THREE.Mesh(new THREE.BoxGeometry(.016,.018,.012),weltM);
    keeper.position.set(s*.060,0,-.002);bit.add(keeper);
  }
  g.add(bit);
  return g;
}

function detailTailor(model,bones,K){
  // Strip raw Rogue tunic, belt, strap, bulky neck scarf, arm shoulder-pads/cream-cuffs, and blocky boots
  const body=model.getObjectByName('Rogue_Body');
  stripCells(body,new Set(['0,1','1,1','5,0','6,0','3,0']));
  for(const armName of ['Rogue_ArmLeft','Rogue_ArmRight']){
    const arm=model.getObjectByName(armName);
    if(arm)stripCells(arm,new Set(['5,0','1,1']));
  }
  for(const legName of ['Rogue_LegLeft','Rogue_LegRight']){
    const leg=model.getObjectByName(legName);
    if(leg)stripCells(leg,new Set(['3,2']));
  }

  const knit=makeKnitTextures({base:'#91334e',dark:'#691d37',light:'#b24b68',repeatX:1.9,repeatY:1.4});
  const ribTex=makeKnitTextures({base:'#7d2746',dark:'#5d1a32',light:'#9d3b5d',ribbed:true,repeatX:3,repeatY:1.5});
  const cuffTex=makeKnitTextures({base:'#7d2746',dark:'#5d1a32',light:'#9d3b5d',ribbed:true,repeatX:2,repeatY:1.2});
  const sleeveTex=makeKnitTextures({base:'#91334e',dark:'#691d37',light:'#b24b68',repeatX:1.3,repeatY:.55});
  const tapeTex=makeTapeTexture();
  const ginghamTex=makeGinghamTexture();
  const slacksTex=makeSlacksTexture();

  const fabric=new THREE.MeshStandardMaterial({map:knit.map,bumpMap:knit.bump,bumpScale:.020,roughness:.88,flatShading:false,side:THREE.DoubleSide});
  const ribMat=new THREE.MeshStandardMaterial({map:ribTex.map,bumpMap:ribTex.bump,bumpScale:.018,roughness:.88,flatShading:false,side:THREE.DoubleSide});
  const sleeveMat=new THREE.MeshStandardMaterial({map:sleeveTex.map,bumpMap:sleeveTex.bump,bumpScale:.013,roughness:.88,flatShading:false});
  const cuffMat=new THREE.MeshStandardMaterial({map:cuffTex.map,bumpMap:cuffTex.bump,bumpScale:.018,roughness:.88,flatShading:false});
  const blouseMat=M('#f0e1c9',{flat:false,r:.82});
  const blousePlacket=M('#e5d2b5',{flat:false,r:.82});
  const collarMat=M('#f5e8d3',{flat:false,r:.80});
  const brass=M('#d4a54c',{r:.34,m:.55,flat:false});
  const silver=M('#cfd4da',{r:.30,m:.72,flat:false});
  const buttonGeo=new THREE.SphereGeometry(1,12,8);

  // Fitted torso contour matching Rogue bind pose cleanly from hip hem up to neck base
  const outline=[
    [.420,.406,.356],[.495,.428,.376],[.640,.440,.384],
    [.800,.426,.386],[.950,.384,.368],[1.075,.324,.344],
    [1.148,.244,.276],[1.195,.186,.210],[1.228,.168,.182]
  ];
  // Short cardigan rises above the trouser hips. Keep the pockets, buttons
  // and tape on that same fitted surface as the hem is raised.
  function coatHeight(y){
    return y+.080*(1-THREE.MathUtils.smoothstep(y,.43,.96));
  }
  function surface(angle,y,offset){
    y=coatHeight(y);
    const i=outline.findIndex(row=>row[0]>=y);
    const upper=outline[i<0?outline.length-1:i], lower=outline[Math.max(0,i-1)];
    const t=upper===lower?0:THREE.MathUtils.clamp((y-lower[0])/(upper[0]-lower[0]),0,1);
    const w=THREE.MathUtils.lerp(lower[1],upper[1],t);
    const back=Math.max(0,-Math.cos(angle));
    const gather=Math.exp(-((y-.62)**2)/.019)*back;
    const d=THREE.MathUtils.lerp(lower[2],upper[2],t)
      + .027*gather*Math.cos(7*angle+y*3);
    return new THREE.Vector3((w+offset)*Math.sin(angle),y,-.028+(d+offset)*Math.cos(angle));
  }
  function panel(rows,steps,material,offset,{uvU=1,uvV=1,thick=0}={}){
    const positions=[], uvs=[], indices=[];
    const yMin=rows[0][0], yMax=rows[rows.length-1][0], ySpan=Math.max(.001,yMax-yMin);
    for(const [j,[y,start,end]] of rows.entries()){
      const v=(y-yMin)/ySpan*uvV;
      for(let k=0;k<=steps;k++){
        const frac=k/steps;
        const angle=THREE.MathUtils.lerp(start,end,frac);
        positions.push(...surface(angle,y,offset).toArray());
        uvs.push(frac*uvU,v);
        if(j&&k){
          const idxV=j*(steps+1)+k;
          indices.push(idxV-steps-2,idxV-steps-1,idxV,idxV-steps-2,idxV,idxV-1);
        }
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
    geo.setIndex(indices);geo.computeVertexNormals();
    const mesh=new THREE.Mesh(geo,material);
    K.place(mesh,bones.chest);
    // Optional bottom/outer rim cap if thick > 0
    if(thick>0){
      const rimPos=[], rimIdx=[];
      const buildEdge=(rowIdx,flip)=>{
        const [y,start,end]=rows[rowIdx];
        const baseI=rimPos.length/3;
        for(let k=0;k<=steps;k++){
          const angle=THREE.MathUtils.lerp(start,end,k/steps);
          rimPos.push(...surface(angle,y,offset).toArray());
          rimPos.push(...surface(angle,y,offset-thick).toArray());
          if(k){
            const a=baseI+(k-1)*2,b=a+1,c=a+2,d=a+3;
            if(flip)rimIdx.push(a,b,c,b,d,c);else rimIdx.push(a,c,b,b,c,d);
          }
        }
      };
      buildEdge(0,false);
      buildEdge(rows.length-1,true);
      const rg=new THREE.BufferGeometry();
      rg.setAttribute('position',new THREE.Float32BufferAttribute(rimPos,3));
      rg.setIndex(rimIdx);rg.computeVertexNormals();
      K.place(new THREE.Mesh(rg,material),bones.chest);
    }
    return mesh;
  }
  function pin(object,angle,y,offset){
    object.position.copy(surface(angle,y,offset));
    object.rotation.y=angle;
    return K.place(object,bones.chest);
  }

  // 1. Cardigan torso + chunky ribbed bottom hem + vertical ribbed V-neck front plackets
  const opening=[
    [.430,.12],[.495,.12],[.580,.12],[.675,.12],[.770,.145],
    [.865,.22],[.960,.34],[1.055,.50],[1.135,.66],[1.185,.74]
  ];
  panel(opening.map(([y,a])=>[y,a,2*Math.PI-a]),52,fabric,.032,{uvU:1,uvV:1,thick:.016});
  // Chunky ribbed bottom hem wrapping front & back with slight outward fullness
  panel(opening.slice(0,2).map(([y,a])=>[y,a-.01,2*Math.PI-a+.01]),56,ribMat,.039,{uvU:1,uvV:1,thick:.014});
  // Raised vertical ribbed button placket bands along both V-neck edges
  for(const side of [-1,1]){
    const placketRows=opening.map(([y,a])=>side>0?[y,a-.015,a+.085]:[y,2*Math.PI-a-.085,2*Math.PI-a+.015]);
    panel(placketRows,4,ribMat,.041,{uvU:.16,uvV:1,thick:.009});
  }
  // Smooth upper-back neck trim (strictly behind the collar sides so no dark strip shows under the chin)
  panel([[1.135,.86,2*Math.PI-.86],[1.185,.92,2*Math.PI-.92],[1.220,.98,2*Math.PI-.98]],30,fabric,.026,{uvU:.8,uvV:.2});

  // 3 matte-gold cardigan buttons along the left front placket (viewer's right, matching tailor-D)
  for(const [y,a] of [[.505,.16],[.660,.16],[.815,.22]]){
    const stud=new THREE.Mesh(buttonGeo,brass);stud.scale.set(.027,.027,.012);
    pin(stud,a,y,.048);
  }

  // 2. Warm cream blouse + center shirt placket + 4 pearl buttons + ribbed blouse hem
  const blouseRows=opening.map(([y,a])=>[y,-a-.06,a+.06]);
  blouseRows.push([1.242,-.86,.86]);
  panel(blouseRows,12,blouseMat,.029);
  // Subtle cream hem band at bottom of blouse
  panel([[.426,-.16,.16],[.488,-.16,.16]],6,blousePlacket,.033);
  // Center blouse placket & 4 delicate pearl buttons
  panel([[.44,-.038,.038],[.66,-.038,.038],[.88,-.038,.038],[1.12,-.038,.038]],4,blousePlacket,.035);
  for(const y of [.54,.70,.86,1.02]){
    const pearl=new THREE.Mesh(buttonGeo,collarMat);pearl.scale.set(.014,.014,.007);
    pin(pearl,0,y,.042);
  }
  // Cute scalloped Peter Pan blouse collar hugging right under the chin smoothly!
  for(const side of [-1,1]){
    const collarPts=[];
    const cSegs=14;
    for(let i=0;i<=cSegs;i++){
      const t=i/cSegs;
      const a=side*THREE.MathUtils.lerp(.04,.68,t);
      // 3 gentle rounded scallops along the lower collar edge
      const scallop=.020*Math.abs(Math.sin(t*Math.PI*3));
      const yTop=THREE.MathUtils.lerp(1.225,1.228,t);
      const yBot=THREE.MathUtils.lerp(1.072,1.125,t)-scallop*Math.sin(t*Math.PI);
      collarPts.push({a,yTop,yBot});
    }
    const cPos=[], cIdx=[];
    for(let i=0;i<=cSegs;i++){
      const {a,yTop,yBot}=collarPts[i];
      const pT=surface(a,yTop,.040), pB=surface(a,yBot,.046);
      const pT2=surface(a,yTop,.028), pB2=surface(a,yBot,.032);
      cPos.push(...pT.toArray(),...pB.toArray(),...pT2.toArray(),...pB2.toArray());
      if(i>0){
        const k=(i-1)*4, n=i*4;
        if(side>0){
          cIdx.push(k,n,k+1,n,n+1,k+1, k+2,k+3,n+2,n+2,k+3,n+3, k+1,n+1,k+3,n+1,n+3,k+3);
        }else{
          cIdx.push(k,k+1,n,n,k+1,n+1, k+2,n+2,k+3,n+2,n+3,k+3, k+1,k+3,n+1,n+1,k+3,n+3);
        }
      }
    }
    const cg=new THREE.BufferGeometry();
    cg.setAttribute('position',new THREE.Float32BufferAttribute(cPos,3));
    cg.setIndex(cIdx);cg.computeVertexNormals();
    K.place(new THREE.Mesh(cg,collarMat),bones.chest);
  }

  // 3. Two 3D knitted patch pockets with ribbed top trim + plump gingham pincushion tucked INSIDE left pocket!
  for(const side of [-1,1]){
    const a=.64*side;
    const pRows=[[.498,a-.21,a+.21],[.535,a-.235,a+.235],[.645,a-.235,a+.235]];
    panel(pRows,8,fabric,.055,{uvU:.28,uvV:.24,thick:.022});
    panel([[.638,a-.238,a+.238],[.676,a-.238,a+.238]],8,ribMat,.060,{uvU:.28,uvV:.3,thick:.024});
    for(const edgeA of [a-.235,a+.235]){
      const wall=new THREE.Mesh(new THREE.BoxGeometry(.014,.175,.026),ribMat);
      pin(wall,edgeA,.586,.048);
    }
  }
  const cushionMat=new THREE.MeshStandardMaterial({map:ginghamTex,roughness:.84,flatShading:false});
  const cushionGeo=new THREE.SphereGeometry(1,18,12);
  const cAttr=cushionGeo.attributes.position;
  for(let i=0;i<cAttr.count;i++){
    const x=cAttr.getX(i),y=cAttr.getY(i),z=cAttr.getZ(i);
    const pleat=1+.045*Math.cos(6*Math.atan2(x,z))*(1-y*y);
    cAttr.setXYZ(i,x*pleat,y,z*pleat);
  }
  cushionGeo.computeVertexNormals();
  const cushion=new THREE.Mesh(cushionGeo,cushionMat);
  cushion.scale.set(.078,.058,.052);
  pin(cushion,.64,.696,.048);
  const pinSpecs=[
    {a:.54,y:.748,rz:.32,head:'#e6b64c'},
    {a:.64,y:.764,rz:.02,head:'#e05246'},
    {a:.74,y:.748,rz:-.30,head:'#f0c965'},
  ];
  for(const sp of pinSpecs){
    const needle=new THREE.Group();
    const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.003,.003,.076,6),brass);
    needle.add(shaft);
    const tip=new THREE.Mesh(buttonGeo,M(sp.head,{r:.30,flat:false}));
    tip.scale.setScalar(.0145);tip.position.y=.042;needle.add(tip);
    needle.rotation.z=sp.rz;
    pin(needle,sp.a,sp.y,.054);
  }

  // 4. Smoothly draped, kink-free PRINTED mint measuring tape wrapping around neck & shoulders!
  const tapeMat=new THREE.MeshStandardMaterial({map:tapeTex,roughness:.76,flatShading:false,side:THREE.DoubleSide});
  // Smooth control points in (angle, y, offset) -> interpolated smoothly with CatmullRomCurve3 so shoulders never kink!
  const tapeCtrl=[
    [-.58, .635, .052],
    [-.64, .820, .055],
    [-.68, 1.010, .055],
    [-.78, 1.135, .052],
    [-1.25, 1.182, .048],
    [-Math.PI, 1.192, .046],
    [-2*Math.PI+1.25, 1.182, .048],
    [-2*Math.PI+.78, 1.135, .052],
    [-2*Math.PI+.68, 1.010, .055],
    [-2*Math.PI+.48, .860, .050],
    [-2*Math.PI+.38, .725, .047],
  ];
  const ctrlCurve=new THREE.CatmullRomCurve3(tapeCtrl.map(([a,y,o])=>new THREE.Vector3(a,y,o)));
  const tapeSamples=64;
  const tapeSpine=[];
  for(let i=0;i<=tapeSamples;i++){
    const s=i/tapeSamples;
    const ayo=ctrlCurve.getPoint(s);
    const p=surface(ayo.x,ayo.y,ayo.z);
    const n=surface(ayo.x,ayo.y,ayo.z+.05).sub(p).normalize();
    tapeSpine.push({p,n,s});
  }
  const tPos=[], tUv=[], tIdx=[];
  const halfW=.044, thickT=.009;
  for(let i=0;i<=tapeSamples;i++){
    const cur=tapeSpine[i];
    const prev=tapeSpine[Math.max(0,i-1)].p;
    const next=tapeSpine[Math.min(tapeSamples,i+1)].p;
    const tang=next.clone().sub(prev).normalize();
    const sideV=new THREE.Vector3().crossVectors(cur.n,tang).normalize();
    const tl=cur.p.clone().addScaledVector(sideV,-halfW).addScaledVector(cur.n,thickT);
    const tr=cur.p.clone().addScaledVector(sideV, halfW).addScaledVector(cur.n,thickT);
    const br=cur.p.clone().addScaledVector(sideV, halfW);
    const bl=cur.p.clone().addScaledVector(sideV,-halfW);
    tPos.push(...tl.toArray(),...tr.toArray(),...br.toArray(),...bl.toArray());
    const u=cur.s*2.0;
    tUv.push(u,0, u,1, u,1, u,0);
    if(i>0){
      const k=(i-1)*4, n=i*4;
      tIdx.push(k,k+1,n, n,k+1,n+1, k+1,k+2,n+1, n+1,k+2,n+2, k+2,k+3,n+2, n+2,k+3,n+3, k+3,k,n+3, n+3,k,n);
    }
  }
  const tapeGeo=new THREE.BufferGeometry();
  tapeGeo.setAttribute('position',new THREE.Float32BufferAttribute(tPos,3));
  tapeGeo.setAttribute('uv',new THREE.Float32BufferAttribute(tUv,2));
  tapeGeo.setIndex(tIdx);tapeGeo.computeVertexNormals();
  K.place(new THREE.Mesh(tapeGeo,tapeMat),bones.chest);

  // Metal end-ferrule clamps at both hanging tips of the measuring tape
  for(const endIdx of [0,tapeSamples]){
    const end=tapeSpine[endIdx];
    const adj=tapeSpine[endIdx===0?1:tapeSamples-1];
    const tang=end.p.clone().sub(adj.p);
    tang.addScaledVector(end.n,-tang.dot(end.n)).normalize();
    const ferrule=new THREE.Mesh(new THREE.BoxGeometry(halfW*2.06,.016,thickT*1.35),silver);
    ferrule.position.copy(end.p).addScaledVector(end.n,thickT*.5);
    const m4=new THREE.Matrix4().makeBasis(
      new THREE.Vector3().crossVectors(tang,end.n).normalize(),
      tang,
      end.n
    );
    ferrule.quaternion.setFromRotationMatrix(m4).normalize();
    K.place(ferrule,bones.chest);
  }

  // 5. Seamless knitted cardigan sleeves + chunky ribbed maroon wrist cuffs (zero wrist skin clipping!)
  for(const side of [-1,1]){
    const bUp=bones[side>0?'upperarml':'upperarmr'];
    const bLo=bones[side>0?'lowerarml':'lowerarmr'];
    const upSleeveGeo=new THREE.CylinderGeometry(.138,.150,.28,20,4);
    const upSleeve=new THREE.Mesh(upSleeveGeo,sleeveMat);
    upSleeve.rotation.z=side*Math.PI/2;
    upSleeve.position.set(side*.355,1.106,0);
    K.place(upSleeve,bUp);

    const loSleeveGeo=new THREE.CylinderGeometry(.134,.140,.18,20,3);
    const loSleeve=new THREE.Mesh(loSleeveGeo,sleeveMat);
    loSleeve.rotation.z=side*Math.PI/2;
    loSleeve.position.set(side*.510,1.106,0);
    K.place(loSleeve,bLo);

    // Chunky 18-ribbed maroon wrist cuff cleanly clearing the wrist mesh (radius .145-.148, x = .618)
    const knitCuff=new THREE.CylinderGeometry(.146,.149,.132,36);
    const loops=knitCuff.attributes.position;
    for(let i=0;i<loops.count;i++){
      const x=loops.getX(i),z=loops.getZ(i);
      const relief=1+.026*Math.cos(18*Math.atan2(z,x));
      loops.setXYZ(i,x*relief,loops.getY(i),z*relief);
    }
    knitCuff.computeVertexNormals();
    const cuff=new THREE.Mesh(knitCuff,cuffMat);
    cuff.rotation.z=side*Math.PI/2;
    cuff.position.set(side*.618,1.106,0);
    K.place(cuff,bLo);
  }

  // Subtle dark inner lining inside cardigan waist so lying-down (nap) views don't see hollow interior
  const liner=new THREE.Mesh(new THREE.CylinderGeometry(.39,.40,.04,24),M('#3a2c31',{flat:false}));
  liner.position.set(0,coatHeight(.445),-.028);liner.scale.set(1,1,.88);
  K.place(liner,bones.chest);

  // 6. Tailored charcoal-brown wool slacks with knee-joint overlap & turned-up trouser cuffs + sculpted plum horsebit loafers!
  const charcoal=new THREE.MeshStandardMaterial({map:slacksTex,roughness:.88,flatShading:false});
  for(const side of ['l','r']){
    const sSign=side==='l'?1:-1;
    const x=sSign*.170;
    for(const [bone,profile] of [
      ['upperleg',[[.01,.245],[.124,.258],[.136,.285],[.150,.345],[.174,.535],[.156,.635]]],
      ['lowerleg',[[.136,.130],[.146,.136],[.148,.190],[.136,.196],[.135,.270],[.140,.330],[.124,.358],[.01,.368]]]
    ]){
      const legGeo=new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),16);
      const legMesh=new THREE.Mesh(legGeo,charcoal);
      legMesh.scale.set(1.12,1,1.10);
      legMesh.position.x=x;
      K.place(legMesh,bones[bone+side]);
    }
    // Rounded knee joint bridge on lowerleg so extreme bends in Cheer / Lie_StandUp stay completely sealed
    const knee=new THREE.Mesh(new THREE.SphereGeometry(.138,14,10),charcoal);
    knee.position.set(x,.292,.006);
    K.place(knee,bones['lowerleg'+side]);
    // Proper plum leather horsebit loafer attached cleanly to foot bone
    const loafer=buildLoafer(sSign,x);
    // Leave the trouser hem free to rotate while a stocking fills the ankle.
    const ankle=new THREE.Mesh(new THREE.LatheGeometry(
      [[.066,.10],[.084,.13],[.084,.185],[.076,.225]].map(([r,y])=>new THREE.Vector2(r,y)),12),charcoal);
    loafer.add(ankle);
    K.place(loafer,bones['foot'+side]);
  }
}

function attachBlenderVariant(variantGltf, model, rigParent, bones, parts, variant){
  variantGltf.scene.updateMatrixWorld(true);
  const skinned = [];
  const rigNode = variantGltf.scene.getObjectByName('Rig');
  if(rigNode){
    rigNode.traverse(o=>{
      if(o.isSkinnedMesh)skinned.push(o);
    });
  }
  const boundMeshes = [];
  for(const mesh of skinned){
    const mappedBones = mesh.skeleton.bones.map(b=>bones[b.name] || b);
    const inverses = mesh.skeleton.boneInverses.map(m=>m.clone());
    const bindMatrix = mesh.bindMatrix.clone();
    mesh.removeFromParent();
    mesh.position.set(0,0,0);
    mesh.quaternion.identity();
    mesh.scale.set(1,1,1);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    rigParent.add(mesh);
    mesh.bind(new THREE.Skeleton(mappedBones, inverses), bindMatrix);
    boundMeshes.push(mesh);
  }
  // Helper to grab a rigid prop node (Mesh or multi-material Group) by name
  const takeProp = name=>{
    const obj = variantGltf.scene.getObjectByName(name);
    if(!obj)return null;
    obj.removeFromParent();
    obj.position.set(0,0,0);
    obj.quaternion.identity();
    obj.scale.set(1,1,1);
    obj.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;}});
    return obj;
  };
  parts.blenderMeshes = boundMeshes;
  return {takeProp};
}

export async function createHalmae({url=new URL('./Rogue.glb',import.meta.url).href,variant='A',height=1.45,onSfx=null}={}){
  const V=VARIANTS[variant];if(!V)throw new Error('unknown variant '+variant);
  const loader=new GLTFLoader();
  const variantUrl=new URL(`./halmae-${variant.toLowerCase()}.glb`,import.meta.url).href;
  const [gltf,variantGltf]=await Promise.all([loader.loadAsync(url),loader.loadAsync(variantUrl)]);
  const model=gltf.scene;const root=new THREE.Group();root.name='halmae-'+variant;root.add(model);
  const bones={};let mat=null;
  model.traverse(o=>{if(o.isBone)bones[o.name]=o;
    if(o.isMesh){if(!KEEP.test(o.name)){o.visible=false;return;}o.castShadow=true;mat=o.material;}});
  const newMat=mat.clone();newMat.map=recolorTexture(mat.map.image,V.cells,variant==='D');newMat.roughness=.8;
  model.traverse(o=>{if(o.isMesh&&KEEP.test(o.name)){o.material=newMat;if(o.name==='Rogue_Head')dropHair(o);}});
  // Hide base Rogue torso & legs (replaced by smoothly skinned Blender garments); keep only Rogue bare hands
  for(const hideName of ['Rogue_Body','Rogue_LegLeft','Rogue_LegRight']){
    const m=model.getObjectByName(hideName);if(m)m.visible=false;
  }
  for(const armName of ['Rogue_ArmLeft','Rogue_ArmRight']){
    const hand=model.getObjectByName(armName);
    if(!hand)continue;
    stripCells(hand,new Set(['5,0','6,0','0,1','1,1','3,0']));
    const pos=hand.geometry.attributes.position;
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i);
      const taper=.82+.18*THREE.MathUtils.smoothstep(Math.abs(x),.70,.84);
      pos.setY(i,1.106+(pos.getY(i)-1.106)*taper);
      pos.setZ(i,pos.getZ(i)*taper);
    }
    hand.geometry.computeVertexNormals();
    hand.geometry.computeBoundingSphere();
  }
  model.updateMatrixWorld(true);
  const K=surfaceKit(model);

  const head=bones.head,chest=bones.chest,spine=bones.spine;
  const restRot={spine:spine.rotation.x,chest:chest.rotation.x,head:head.rotation.x};
  const add=(bone,obj,p,r=[0,0,0],s=1)=>{obj.position.set(...p);obj.rotation.set(...r);if(typeof s==='number')obj.scale.setScalar(s);else obj.scale.set(...s);
    obj.traverse(m=>{if(m.isMesh)m.castShadow=bone!==head;});bone.add(obj);return obj;};
  const parts={};
  if(variant==='D')root.scale.set(1.025,1,.92);
  parts.face=add(head,buildFaceRig(variant,newMat),[0,0,0]);parts.mouth=parts.face.userData.mouth;
  const headMesh=model.getObjectByName('Rogue_Head');
  sculptCheeks(headMesh,head,variant);
  closeHeadCuts(headMesh,head);
  parts.face.userData.fitRelief(headMesh);
  // 레이캐스트가 서 있는 자세의 경계 구를 남겨요. 누우면 머리가 그 구 밖으로 나가 가까운 카메라에서 잘려요.
  headMesh.boundingSphere=null;headMesh.boundingBox=null;headMesh.frustumCulled=false;

  const rigParent=headMesh.parent || model;
  const {takeProp}=attachBlenderVariant(variantGltf,model,rigParent,bones,parts,variant);
  parts.hair=new THREE.Group();parts.hair.name='hair-proxy';parts.hair.userData.top=new THREE.Group();
  head.add(parts.hair);

  if(variant==='A'){
    parts.glasses=add(head,buildSunglasses(),[0,.352,.520],[.10,0,0]);
    parts.glasses.userData.nose=parts.glasses.position.clone();parts.glasses.userData.forehead=new THREE.Vector3(0,.66,.46);
    const fan=takeProp('A_PaperFan') || buildPaperFan();
    fan.visible=false;
    fan.position.set(-.04,.84,.55);
    fan.rotation.set(-.22,.16,-.38);
    parts.fan=fan;
    K.place(parts.fan,bones.chest);
  }else if(variant==='D'){
    parts.glasses=add(head,buildRoundGlasses(true),[0,.365,.5]);
  }else{
    parts.glasses=add(head,buildRoundGlasses(),[0,.325,.505]);
    const hairTop=takeProp('C_HairTop');
    if(hairTop){parts.hair.userData.top=hairTop;hairTop.visible=false;head.add(hairTop);}
    const bandana=takeProp('C_Bandana');
    if(bandana){parts.headScarf=add(head,bandana,[0,0,0]);}
    const hat=takeProp('C_StrawHat') || buildStrawHat();
    parts.hat=hat;
    parts.hat.userData.onHead={p:STRAW_HAT_POSITION.clone(),r:STRAW_HAT_ROTATION.clone()};
    add(head,parts.hat,STRAW_HAT_POSITION.toArray(),STRAW_HAT_ROTATION.toArray());
    const hoe=takeProp('C_Hoe') || buildHoe();
    parts.hoe=hoe;parts.hoe.traverse(m=>{if(m.isMesh)m.castShadow=true;});model.add(parts.hoe);
  }
  model.scale.setScalar(height/2.25);
  parts.speech=buildSpeech();parts.speech.position.set(0,2.75,0);model.add(parts.speech);

  // 동작
  // The GLB animates head.scale even in Idle. Apply the portrait proportions
  // to every scale key so blending, naps and wake-up retain the same face.
  const portraitScale=variant==='D' ? [1.015,1.02,.98] : variant==='A' ? [.86,.85,.92] : [.90,.88,.93];
  head.scale.multiply(new THREE.Vector3(...portraitScale));
  const mixer=new THREE.AnimationMixer(model), clips={};
  for(const clip of gltf.animations){
    const track=clip.tracks.find(track=>track.name===head.name+'.scale');
    if(track){
      // GLTFLoader can share a sampler's values across animations.
      track.values=track.values.slice();
      for(let i=0;i<track.values.length;i++)track.values[i]*=portraitScale[i%3];
    }
    clips[clip.name]=clip;
  }
  let current=null;
  const play=(name,{loop=true,fade=.2,speed=1}={})=>{const a=mixer.clipAction(clips[name]);a.reset();a.setLoop(loop?THREE.LoopRepeat:THREE.LoopOnce,Infinity);
    a.clampWhenFinished=!loop;a.timeScale=speed;if(current&&current!==a){if(fade>0)a.crossFadeFrom(current,fade,false);else current.stop();}a.play();current=a;return a;};
  const sfx=(n)=>{if(onSfx)onSfx(n);};
  const expr=(name,d=.15)=>parts.face.userData.set(name,d);

  // 호미 쥐는 자세: 오른손에서 몸 바깥쪽(-X)으로 비스듬히 위로 뻗게, 기준 자세(Idle)에서 한 번 계산해요
  const settle=(name,time=0)=>{mixer.stopAllAction();const a=mixer.clipAction(clips[name]);a.reset().play();mixer.setTime(time);current=a;root.updateMatrixWorld(true);};
  // 호미는 손 위치만 따라가고 방향은 늘 몸 바깥쪽을 향해요 (손목이 돌아도 얼굴·몸을 가로지르지 않게)
  const hoeDir={idle:new THREE.Vector3(-1.4,1.3,.55).normalize(),cheer:new THREE.Vector3(-1.4,.55,.3).normalize(),cur:new THREE.Vector3(-1.4,1.3,.55).normalize()};
  const hoeRoll=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),-Math.PI/2);
  const hoeTarget=()=>{const hp=bones.handslotr.getWorldPosition(new THREE.Vector3());const rq=root.getWorldQuaternion(new THREE.Quaternion());
    const q=rq.clone().multiply(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),hoeDir.cur));
    // Turn the hooked blade toward the outside of the grip.
    q.multiply(hoeRoll);
    return {w:hp,q};};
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
      if(parts.fan)parts.fan.visible=true;
      if(parts.headScarf)parts.headScarf.visible=false;
      if(variant==='A'){parts.glasses.position.copy(parts.glasses.userData.forehead);parts.glasses.rotation.set(-.35,0,0);}
      if(parts.hat){parts.hair.userData.top.visible=true;}
      if(parts.hat)putDown(parts.hat,.9,-.1,new THREE.Quaternion()); // 머리맡에 벗어 둔 밀짚모자
      if(parts.hoe)putDown(parts.hoe,-.55,-.45,new THREE.Quaternion().setFromEuler(new THREE.Euler(0,.4,Math.PI/2))); // 등 뒤에 눕혀 둔 호미
      api.say('');},
    stand(){state='idle';hunch=1;play('Idle');expr('neutral',0);
      if(parts.fan)parts.fan.visible=false;
      if(parts.headScarf)parts.headScarf.visible=true;
      if(parts.hat){parts.hair.userData.top.visible=false;head.add(parts.hat);parts.hat.position.copy(parts.hat.userData.onHead.p);parts.hat.rotation.copy(parts.hat.userData.onHead.r);parts.hat.scale.setScalar(1);}
      if(parts.hoe)parts.hoe.userData.grab();
      if(variant==='A'){parts.glasses.position.copy(parts.glasses.userData.nose);parts.glasses.rotation.set(.12,0,0);}},
    // 깨기 직전 반응: level 1 = 뒤척 "음…?", level 2 = 한쪽 눈 번쩍 "오잉?"
    react(level=2){if(state!=='nap')return;react={t:0,level};sfx(level===2?'oing':'stir');
      api.say(level===2?'오잉?':'음…?');},
    // 벌떡 깨기: 눈 번쩍 → 튕겨 일어남(모자·호미 집기) → 호통 → 대기
    playGag(line='아이고 이 문디 자식아!\n할매 잠 다 깼다 아이가!'){
      return new Promise(res=>{state='gag';t=0;hunch=0;react=null;parts.mouth.scale.setScalar(1);api.say('');expr('shock',.08);sfx('wake');
        if(parts.fan)parts.fan.visible=false;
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
          else if(parts.hat.parent!==head){parts.hair.userData.top.visible=false;parts.headScarf.visible=true;head.add(parts.hat);parts.hat.position.copy(parts.hat.userData.onHead.p);parts.hat.rotation.copy(parts.hat.userData.onHead.r);parts.hat.scale.setScalar(1);}}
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
