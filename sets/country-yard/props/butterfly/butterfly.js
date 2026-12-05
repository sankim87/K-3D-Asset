import * as THREE from 'three';
import {setup,mesh,paint,bulb,wire,texture,seg,hop,ease,wave,TAU} from '../workshop.js';

// 시골 마당 나비 세 종. 앞쪽(+Z)이 머리예요.
//   variant 'swallowtail' 호랑나비(기본, 날개 편 너비 약 8 cm), 'white' 배추흰나비(약 5 cm), 'yellow' 노랑나비(약 5 cm)
// 날개 네 장은 가슴 경첩(parts.wingFL·wingFR·wingHL·wingHR)에 달려 있고, Z축으로 돌리면 접혔다 펴져요.
// perch:false면 코스모스 없이 나비만 만들어요(게임에서 날려 보낼 때).

const SPECIES={
  swallowtail:{scale:1,tail:true,body:'#22201d',stripe:'#e8d36a'},
  white:{scale:.64,tail:false,body:'#3a3a38',stripe:'#d9d6cc'},
  yellow:{scale:.64,tail:false,body:'#4a3d22',stripe:'#e9cf4c'},
};

// 날개 그림. u는 밑동→끝, v는 앞 가장자리→뒤 가장자리예요.
function drawWing(kind,fore){
  return texture((c,s)=>{
    const w=s,h=s;
    const vein=(pts,lw)=>{c.lineWidth=lw;c.beginPath();c.moveTo(pts[0][0]*w,pts[0][1]*h);for(const p of pts.slice(1))c.lineTo(p[0]*w,p[1]*h);c.stroke();};
    if(kind==='swallowtail'){
      c.fillStyle='#f3e48a';c.fillRect(0,0,w,h);
      c.strokeStyle='#1d1b18';
      if(fore){
        for(let i=0;i<6;i++)vein([[0,.15+i*.03],[.98,.05+i*.18]],7); // 가로 검은 띠
        c.fillStyle='#1d1b18';c.fillRect(0,0,.14*w,h);                // 밑동 검은 부분
        for(let i=0;i<5;i++){c.fillRect(.18*w+i*.1*w,0,.035*w,(.25+i*.08)*h);} // 앞 가장자리 줄무늬
        c.beginPath();c.moveTo(.72*w,0);c.lineTo(w,0);c.lineTo(w,h);c.lineTo(.6*w,h);c.closePath();c.fill(); // 바깥 검은 테
        c.fillStyle='#f3e48a';for(let i=0;i<8;i++){const t=i/7;c.beginPath();c.ellipse((.9-.22*t)*w,(.1+.82*t)*h,.03*w,.022*h,0,0,TAU);c.fill();}
      }else{
        c.fillStyle='#1d1b18';c.fillRect(0,0,.12*w,h);
        for(let i=0;i<5;i++)vein([[.05,.2+i*.12],[.8,.1+i*.2]],6);
        c.beginPath();c.moveTo(.55*w,0);c.lineTo(w,0);c.lineTo(w,h);c.lineTo(.42*w,h);c.closePath();c.fill();
        c.fillStyle='#4f7bd1';for(let i=0;i<5;i++){c.beginPath();c.ellipse((.66+.03*i)*w,(.2+.15*i)*h,.04*w,.03*h,0,0,TAU);c.fill();} // 파란 점
        c.fillStyle='#f3e48a';for(let i=0;i<6;i++){c.beginPath();c.arc((.85+.02*i)*w,(.12+.14*i)*h,.028*w,0,TAU);c.fill();}
        c.fillStyle='#e8762b';c.beginPath();c.arc(.5*w,.9*h,.05*w,0,TAU);c.fill();c.fillStyle='#1d1b18';c.beginPath();c.arc(.5*w,.9*h,.022*w,0,TAU);c.fill(); // 주황 눈알 무늬
      }
    }else{
      const base=kind==='white'?'#f6f4ee':'#f2d649',dark=kind==='white'?'#2f2e2c':'#3b2f1c';
      const g=c.createLinearGradient(0,0,w*.4,0);g.addColorStop(0,kind==='white'?'#b9bab4':'#c9a93a');g.addColorStop(1,base);
      c.fillStyle=base;c.fillRect(0,0,w,h);c.fillStyle=g;c.fillRect(0,0,w*.4,h);
      c.strokeStyle=kind==='white'?'rgba(120,120,110,.35)':'rgba(140,110,40,.4)';
      for(let i=0;i<6;i++)vein([[0,.3],[1,.05+i*.17]],2);
      c.fillStyle=dark;
      if(fore){
        if(kind==='white'){c.beginPath();c.moveTo(.68*w,0);c.lineTo(w,0);c.lineTo(w,.45*h);c.quadraticCurveTo(.8*w,.3*h,.68*w,0);c.fill();for(const [x,y] of [[.62,.55],[.62,.8]]){c.beginPath();c.arc(x*w,y*h,.05*w,0,TAU);c.fill();}}
        else{c.beginPath();c.moveTo(.6*w,0);c.lineTo(w,0);c.lineTo(w,h);c.lineTo(.75*w,h);c.quadraticCurveTo(.7*w,.4*h,.6*w,0);c.fill();c.beginPath();c.arc(.45*w,.35*h,.04*w,0,TAU);c.fill();c.fillStyle=base;for(let i=0;i<4;i++){c.beginPath();c.arc((.83+.02*i)*w,(.25+.18*i)*h,.025*w,0,TAU);c.fill();}}
      }else if(kind==='white'){c.beginPath();c.arc(.35*w,.05*h,.05*w,0,TAU);c.fill();}
      else{c.fillRect(.88*w,0,.12*w,h);c.fillStyle='#e8892f';c.beginPath();c.arc(.5*w,.45*h,.05*w,0,TAU);c.fill();}
    }
  },256);
}

function wingGeometry(points){
  const shape=new THREE.Shape();
  shape.moveTo(...points[0]);shape.splineThru(points.slice(1).map(p=>new THREE.Vector2(...p)));shape.closePath();
  const g=new THREE.ShapeGeometry(shape,10);
  g.computeBoundingBox();const b=g.boundingBox,p=g.attributes.position,uv=g.attributes.uv;
  for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)-b.min.x)/(b.max.x-b.min.x),1-(p.getY(i)-b.min.y)/(b.max.y-b.min.y));
  g.rotateX(-Math.PI/2); // y(꼬리 쪽) → -z
  for(let i=0;i<p.count;i++){const x=p.getX(i);p.setY(i,.08*x*x/.04);} // 끝이 살짝 들려요
  g.computeVertexNormals();return g;
}
const FORE=[[0,-.0025],[.011,-.009],[.023,-.0125],[.033,-.0125],[.0385,-.0085],[.036,-.002],[.031,.0045],[.023,.0095],[.012,.0095],[.0035,.006],[.0005,.002]];
const HIND_TAIL=[[0,.0005],[.011,-.0015],[.021,.0015],[.0265,.0085],[.027,.0155],[.0235,.0215],[.0215,.0255],[.0205,.0325],[.0175,.0335],[.0165,.026],[.0115,.027],[.0055,.0215],[.0015,.012]];
const HIND_ROUND=[[0,.0005],[.012,-.0015],[.022,.003],[.0265,.011],[.0235,.019],[.0145,.0235],[.006,.02],[.0012,.01]];

export function createButterfly(options={}){
  const kind=SPECIES[options.variant]?options.variant:'swallowtail',sp=SPECIES[kind];
  const perch=options.perch!==false;
  const {stage,part,finish}=setup('butterfly',options);
  const bodyMat=paint(sp.body,{roughness:.9});
  const stripe=paint(sp.stripe,{roughness:.8});
  const eyeMat=paint('#3a3328',{roughness:.25});

  const TOP=perch?.18:0;
  if(perch){ // 코스모스 한 송이: 가는 줄기, 실 같은 잎, 분홍 꽃잎 여덟 장, 노란 꽃술
    const flower=part('cosmos');
    const green=paint('#5c8f3a',{roughness:.8}),petal=paint('#f29bbf',{roughness:.6,side:THREE.DoubleSide}),disc=paint('#e7b62c',{roughness:.9});
    wire(flower,[[0,0,0],[.006,.06,.003],[.002,.12,-.002],[0,TOP-.006,0]],.0022,green,18,6);
    for(const [y,a] of [[.05,.4],[.09,2.6],[.13,4.4]]){
      wire(flower,[[.004,y,.002],[.004+Math.cos(a)*.02,y+.012,Math.sin(a)*.02],[.004+Math.cos(a)*.045,y+.006,Math.sin(a)*.045]],.0008,green,8,4);
      wire(flower,[[.004+Math.cos(a)*.02,y+.012,Math.sin(a)*.02],[.004+Math.cos(a+.5)*.035,y+.022,Math.sin(a+.5)*.035]],.0006,green,6,4);
    }
    const ps=new THREE.Shape();ps.moveTo(0,0);ps.bezierCurveTo(.007,.006,.009,.018,.0075,.026);ps.lineTo(.004,.024);ps.lineTo(.002,.027);ps.lineTo(0,.024);ps.lineTo(-.002,.027);ps.lineTo(-.004,.024);ps.lineTo(-.0075,.026);ps.bezierCurveTo(-.009,.018,-.007,.006,0,0);
    const pg=new THREE.ShapeGeometry(ps,6);
    for(let i=0;i<8;i++){const m=mesh(flower,pg,petal,0,TOP-.002,0);m.rotation.set(-Math.PI/2+.18,i*TAU/8,0,'YXZ');}
    const d=bulb(flower,.014,.006,.014,disc,0,TOP,0,14,8);
  }

  const fly=part('fly',stage,0,TOP+.004*sp.scale,0);
  const S=sp.scale;
  const body=part('body',fly);body.scale.setScalar(S);
  // 몸: 털이 보송한 가슴, 가는 배와 옆 줄, 동그란 눈, 곤봉 더듬이, 말린 대롱 입
  bulb(body,.0058,.0058,.0095,bodyMat,0,.0012,.0035,12,9);
  bulb(body,.0042,.0042,.0175,bodyMat,0,.0006,-.0085,10,8);
  for(const s of [-1,1]){const st=bulb(body,.0008,.0012,.014,stripe,s*.0019,.0004,-.008,6,5);}
  const head=part('head',body,0,.0016,.0092);
  bulb(head,.0042,.004,.004,bodyMat,0,0,0,10,8);
  for(const s of [-1,1]){bulb(head,.0022,.0026,.0024,eyeMat,s*.0017,.0004,.0006,10,8);
    wire(head,[[s*.0008,.0016,.0012],[s*.004,.0075,.008],[s*.0062,.0105,.0145]],.00028,bodyMat,8,4);
    bulb(head,.0012,.0012,.0022,bodyMat,s*.0063,.0107,.0152,6,5);}
  const pro=mesh(head,new THREE.TorusGeometry(.0011,.00025,4,10,TAU*.8),bodyMat,0,-.0022,.0016);pro.rotation.y=Math.PI/2;
  for(const s of [-1,1])for(const k of [0,1,2]){const z0=.006-k*.0028;wire(body,[[s*.0012,-.0012,z0],[s*.0042,-.0034,z0+.001],[s*.0032,-.0052,z0+.002-k*.001]],.00026,bodyMat,5,3);}
  // 날개
  const foreGeo=wingGeometry(FORE),hindGeo=wingGeometry(sp.tail?HIND_TAIL:HIND_ROUND);
  const mats={F:paint('#ffffff',{map:drawWing(kind,true),roughness:.75,side:THREE.DoubleSide}),H:paint('#ffffff',{map:drawWing(kind,false),roughness:.75,side:THREE.DoubleSide})};
  const hinges={};
  for(const [n,geo,zz] of [['F',foreGeo,.0052],['H',hindGeo,.0022]])for(const [sn,s] of [['L',1],['R',-1]]){
    const h=part('wing'+n+sn,body,s*.0014,.0034,zz);h.scale.x=s;
    mesh(h,geo,mats[n]);hinges['wing'+n+sn]=h;
  }
  const side=k=>k.endsWith('L')?1:-1;
  // 펼침 각도 open(0=수평, 1.45=거의 맞닿게 세움)
  const setWings=(open,sweep=0)=>{for(const k of Object.keys(hinges)){const s=side(k),hind=k[4]==='H';hinges[k].rotation.set(0,-s*(hind?-.08:.1+sweep),s*(open-(hind?.06:0)));}};
  setWings(.95);

  const seconds=3.2;
  return finish(seconds,(t,u,active,w=1)=>{
    const idle=active?w:1;
    // 대기: 꽃 위에서 날개를 천천히 폈다 접어요
    const breathe=.5+.5*Math.sin(t*1.3);
    setWings(.95-.55*idle*breathe*breathe);
    head.rotation.x=.05*idle*wave(t,.4);
    if(!active||u<=0)return;
    // 개그: 팔랑팔랑 떠올라 꽃 둘레를 한 바퀴 돌고 다시 앉아요
    const up=ease(seg(u,.05,.2)),down=ease(seg(u,.8,.98)),air=up*(1-down);
    const a=seg(u,.15,.85)*TAU;
    fly.position.x+=air*.07*Math.sin(a);
    fly.position.z+=air*.07*(1-Math.cos(a))*.6;
    fly.position.y+=air*(.08+.02*Math.sin(u*seconds*TAU*2.2))+.006*hop(seg(u,0,.08));
    fly.rotation.y=air*(a+Math.PI/2)*.5;
    const flap=Math.abs(Math.sin(u*seconds*TAU*4.5));
    if(air>0)setWings((.95-.55*idle*breathe*breathe)*(1-air)+air*(.1+1.3*flap));
  });
}
