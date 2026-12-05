import * as THREE from 'three';
import {setup,mesh,paint,bulb,wire,texture,seg,hop,ease,wave,TAU} from '../workshop.js';

// 고추잠자리 (Sympetrum 계열 수컷). 실제 크기: 몸길이 약 4.4 cm, 날개 편 너비 약 7 cm.
// 앞쪽(+Z)이 머리예요. 날개는 가슴 위 경첩 네 개(parts.wingFL·wingFR·wingHL·wingHR)에 달려 있어요.
// perch:false면 마른 갈대 줄기 없이 잠자리만 만들어요(게임에서 날려 보낼 때).

const L_FORE=.034, L_HIND=.033;

// 날개 막: 밑동의 호박색, 세로맥·가로맥, 앞 가장자리 굵은 맥, 끝의 연지(검붉은 점)
function wingTexture(){
  return texture((c,s)=>{
    const w=s,h=s/4;c.canvas.height=h;
    c.clearRect(0,0,w,h);
    c.fillStyle='rgba(236,246,255,.32)';c.fillRect(0,0,w,h);
    const g=c.createLinearGradient(0,0,w*.32,0);g.addColorStop(0,'rgba(232,140,48,.62)');g.addColorStop(1,'rgba(232,140,48,0)');
    c.fillStyle=g;c.fillRect(0,0,w*.32,h);
    c.strokeStyle='rgba(60,40,30,.8)';
    c.lineWidth=5;c.beginPath();c.moveTo(0,3);c.lineTo(w,4);c.stroke(); // 앞 가장자리
    c.lineWidth=1.6;
    for(const y of [.18,.3,.44,.6,.76]){c.beginPath();c.moveTo(0,h*y*.7);for(let x=0;x<=w;x+=32)c.lineTo(x,h*(y+(x/w)*(y-.1)*.25));c.stroke();}
    c.lineWidth=.9;c.strokeStyle='rgba(60,40,30,.55)';
    for(let x=10;x<w;x+=9){const y0=h*(.08+((x*7)%11)/100);c.beginPath();c.moveTo(x,y0);c.lineTo(x+2,h*(.5+((x*13)%30)/100));c.stroke();}
    c.fillStyle='rgba(120,30,22,.95)';c.fillRect(w*.83,1,w*.07,h*.13); // 연지
  },512);
}

// 날개 모양: (x 바깥쪽, y 꼬리 쪽) 점을 이어 부드럽게 닫고, 가슴 위에 수평으로 눕혀요.
function wingGeometry(points){
  const shape=new THREE.Shape();
  shape.moveTo(...points[0]);shape.splineThru(points.slice(1).map(p=>new THREE.Vector2(...p)));shape.closePath();
  const g=new THREE.ShapeGeometry(shape,14);
  g.computeBoundingBox();const b=g.boundingBox,p=g.attributes.position,uv=g.attributes.uv;
  for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)-b.min.x)/(b.max.x-b.min.x),1-(p.getY(i)-b.min.y)/(b.max.y-b.min.y));
  g.rotateX(-Math.PI/2); // y(꼬리 쪽) → -z
  // 날개 막이 살짝 휘어 있어요(끝으로 갈수록 아래로)
  for(let i=0;i<p.count;i++){const x=p.getX(i);p.setY(i,-.06*x*x/.034);}
  g.computeVertexNormals();return g;
}
const FORE=[[0,-.0012],[.009,-.0019],[.02,-.0018],[.03,-.0011],[.0342,.0013],[.0322,.0042],[.024,.0058],[.014,.0063],[.006,.0054],[.0012,.0028]];
const HIND=[[0,-.0016],[.01,-.0024],[.021,-.0021],[.0302,-.0011],[.0332,.0014],[.031,.0054],[.0225,.0079],[.012,.0104],[.0045,.0108],[.0008,.006]];

export function createDragonfly(options={}){
  const perch=options.perch!==false;
  const {stage,part,finish,parts}=setup('dragonfly',options);
  const red=paint('#d2321d',{roughness:.42});
  const redDark=paint('#8f2617',{roughness:.5});
  const thoraxMat=paint('#a5442b',{roughness:.55});
  const eyeMat=paint('#7a2418',{roughness:.18,metalness:.1});
  const faceMat=paint('#e2a07a',{roughness:.5});
  const legMat=paint('#2a201c',{roughness:.6});
  const wingMat=new THREE.MeshStandardMaterial({map:wingTexture(),transparent:true,side:THREE.DoubleSide,depthWrite:false,roughness:.15,metalness:.05});

  // 줄기 꼭대기 높이에 잠자리가 앉아요
  const TOP=perch?.17:0;
  if(perch){
    const reed=part('reed');
    const tan=paint('#c8ab76',{roughness:.85}),node=paint('#9c7f4f',{roughness:.85});
    const pts=[[0,0,0],[.004,.045,.002],[.006,.095,.001],[.004,.135,-.002],[0,TOP,-.004]];
    wire(reed,pts,.0028,tan,20,8);
    for(const [i,y] of [[1,.045],[2,.095],[3,.135]]){const [x,,z]=pts[i];const n=mesh(reed,new THREE.TorusGeometry(.0031,.0011,6,12),node,x,y,z);n.rotation.x=Math.PI/2;}
    // 줄기 중간의 마른 잎 한 장
    const leaf=new THREE.Shape();leaf.moveTo(0,0);leaf.quadraticCurveTo(.012,.05,.004,.12);leaf.quadraticCurveTo(-.004,.05,0,0);
    const lm=mesh(reed,new THREE.ShapeGeometry(leaf,6),paint('#b39a63',{side:THREE.DoubleSide,roughness:.9}),.005,.07,.002);lm.rotation.set(.2,.5,-.7);
  }

  const fly=part('fly',stage,0,TOP+.0055,-.012);       // 잠자리 전체(날아오를 때 움직여요)
  const body=part('body',fly);
  // 가슴: 앞뒤로 긴 타원, 옆구리 검은 줄 두 개
  bulb(body,.0066,.0076,.0095,thoraxMat,0,.0005,.012,14,10);
  for(const s of [-1,1])for(const dz of [.0095,.0135]){const st=mesh(body,new THREE.BoxGeometry(.0004,.0058,.0009),legMat,s*.0031,.0005,dz);st.rotation.x=-.5;}
  // 머리: 맞닿은 큰 겹눈 두 개 + 얼굴
  const head=part('head',body,0,.0012,.0172);
  for(const s of [-1,1])bulb(head,.0082,.0075,.0072,eyeMat,s*.0026,.0006,.0012,14,10);
  bulb(head,.006,.0042,.0034,faceMat,0,-.0012,.0034,12,8);
  // 배: 마디 9개. 가늘어졌다가 끝에서 살짝 굵어지고, 마디 사이마다 검붉은 고리
  const abd=part('abdomen',body,0,.0002,.0075);
  const radii=[.0026,.0021,.0017,.0016,.0016,.0016,.0017,.0017,.0013];
  let z=0;
  radii.forEach((r,i)=>{
    const len=i===0?.0034:.0037,rn=radii[i+1]??r*.75;
    const c=mesh(abd,new THREE.CylinderGeometry(r,rn,len-.00035,10),red,0,0,z-len/2);c.rotation.x=Math.PI/2;
    const ring=mesh(abd,new THREE.CylinderGeometry(rn*1.02,rn*1.02,.00035,10),redDark,0,0,z-len+.00017);ring.rotation.x=Math.PI/2;
    if(i>0 && i<8){const k=mesh(abd,new THREE.BoxGeometry(.0006,.0004,len*.55),redDark,0,r*.92,z-len/2);} // 등 가운데 줄
    z-=len;
  });
  for(const s of [-1,1]){const cl=mesh(abd,new THREE.ConeGeometry(.0004,.0026,5),legMat,s*.0006,-.0002,z-.0011);cl.rotation.x=-Math.PI/2;} // 꼬리 집게
  // 다리 세 쌍: 가슴 아래에서 앞으로 모아 줄기를 움켜쥐어요
  for(const s of [-1,1])for(const [k,dz] of [[0,.0148],[1,.0122],[2,.0098]]){
    const a=[s*.0016,-.0026,dz],b=[s*(.0042+k*.0004),-.0044,dz+.0018-k*.0016],cc=[s*.0012,-.0058,.0122+(1-k)*.0012];
    wire(body,[a,b,cc],.00034,legMat,6,4);
  }
  // 날개 네 장
  const foreGeo=wingGeometry(FORE),hindGeo=wingGeometry(HIND);
  const hinges={};
  for(const [n,geo,zz] of [['F',foreGeo,.0135],['H',hindGeo,.0098]])for(const [sn,s] of [['L',1],['R',-1]]){
    const h=part('wing'+n+sn,body,s*.0018,.0038,zz);h.scale.x=s;
    mesh(h,geo,wingMat).castShadow=false;
    hinges['wing'+n+sn]=h;
  }
  // 앉아 쉬는 자세: 날개를 펴서 살짝 앞으로, 끝은 아래로
  // [아래로 처짐, 앞으로 쓸림] — 왼쪽(+x) 기준이고 오른쪽은 거울로 뒤집어요
  const rest={wingFL:[.12,.12],wingFR:[.12,.12],wingHL:[.14,-.05],wingHR:[.14,-.05]};
  const side=k=>k.endsWith('L')?1:-1;
  const restPose=k=>{const [dz,sw]=rest[k],s=side(k);hinges[k].rotation.set(0,-s*sw,-s*dz);};
  for(const k of Object.keys(rest))restPose(k);

  const seconds=3.6;
  return finish(seconds,(t,u,active,w=1)=>{
    const idle=active?w:1;
    // 대기: 고개 갸웃, 날개 떨림, 배 끝 까딱
    head.rotation.y=.28*idle*Math.sin(t*.55)*Math.max(0,Math.sin(t*.21));
    abd.rotation.x=.04*idle*wave(t,.3);
    for(const k of Object.keys(rest)){restPose(k);hinges[k].rotation.z+=side(k)*.02*idle*wave(t,.9+(k[4]==='H'?.13:0));}
    if(!active||u<=0)return;
    // 개그: 날개를 치켜들었다가 붕 날아올라 8자를 그리고, 같은 줄기 끝에 다시 앉아요
    const up=ease(seg(u,.08,.25)),down=ease(seg(u,.78,.97)),air=up*(1-down);
    const k=seg(u,.2,.85),a=k*TAU*2;
    fly.position.x+=air*.09*Math.sin(a);
    fly.position.y+=air*(.1+.035*Math.sin(a*2))+.01*hop(seg(u,0,.1));
    fly.position.z+=air*.06*Math.sin(a*2)/2;
    fly.rotation.y=air*(Math.cos(a)*.9);
    fly.rotation.x=air*-.18;
    const buzz=Math.sin(u*seconds*TAU*22);
    for(const k2 of Object.keys(rest)){
      const ph=k2[4]==='H'?Math.PI*.5:0, s2=k2.endsWith('L')?1:-1;
      hinges[k2].rotation.z+=s2*air*(.15+.55*Math.sin(u*seconds*TAU*22+ph));
    }
    head.rotation.y+=air*.2*buzz;
  });
}
