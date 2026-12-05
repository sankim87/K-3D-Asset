// I · 골목의 아이. +Z is forward, feet rest at y=0.
import * as THREE from 'three';

export function createSkater({height=1.54}={}){
  const root=new THREE.Group();
  root.name='alley-skater';
  root.scale.setScalar(height/1.54);
  const palette={skin:0x242124,hair:0x19171b,cap:0x39343a,band:0x50474a,
    shirt:0x48464c,sleeve:0x2d2c32,shorts:0x36333a,pocket:0x403c42,
    shoes:0x332f35,sole:0x655d5c,sock:0x736b67,eye:0xf2e7ce};
  const materials=Object.fromEntries(Object.entries(palette).map(([name,color])=>
    [name,new THREE.MeshStandardMaterial({color,roughness:.92,flatShading:true})]));
  function mesh(parent,geometry,color,x,y,z){
    const m=new THREE.Mesh(geometry,materials[color]);
    m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m;
  }
  function oval(parent,color,x,y,z,w,h,d){
    const m=mesh(parent,new THREE.SphereGeometry(1,12,8),color,x,y,z);
    m.scale.set(w,h,d);return m;
  }
  function profile(parent,color,x,y,z,rings,depth=1,sides=12){
    const points=rings.map(([r,h])=>new THREE.Vector2(r,h));
    points.unshift(new THREE.Vector2(0,rings[0][1]));
    points.push(new THREE.Vector2(0,rings.at(-1)[1]));
    const m=mesh(parent,new THREE.LatheGeometry(points,sides),color,x,y,z);
    m.scale.z=depth;return m;
  }
  function group(parent,x,y,z){
    const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g;
  }
  const torso=group(root,0,.61,0);
  profile(torso,'shorts',0,-.05,0,[[.153,0],[.17,.11],[.139,.16]],.75);
  profile(torso,'shirt',0,0,0,[[.188,0],[.19,.027],[.169,.22],[.19,.37],[.085,.426]],.74);
  profile(torso,'skin',0,.394,0,[[.065,0],[.060,.096]]);
  profile(torso,'sleeve',0,.392,0,[[.089,0],[.083,.027]],.9);
  for(const side of [-1,1]){
    const leg=group(root,side*.098,0,side*.012);
    profile(leg,'skin',0,.135,0,[[.036,0],[.044,.084],[.05,.19]],.95);
    profile(leg,'sock',0,.095,0,[[.039,0],[.043,.087],[.046,.093],[.045,.106]]);
    profile(leg,'shorts',0,.285,0,[[.097,0],[.103,.024],[.111,.22],[.086,.336]],.98);
    const pocket=mesh(leg,new THREE.BoxGeometry(.022,.100,.095),'pocket',side*.102,.411,0);
    pocket.rotation.z=-side*.05;
    oval(leg,'sole',0,.027,.024,.063,.027,.113);
    oval(leg,'shoes',0,.061,.028,.063,.044,.108);
    profile(leg,'shoes',0,.057,-.011,[[.057,0],[.057,.066],[.049,.083]],1.05);
    for(const y of [.079,.094]){
      const lace=mesh(leg,new THREE.BoxGeometry(.057,.009,.014),'sole',0,y,.075-(y-.079));
      lace.rotation.x=-.25;
    }
    const upper=group(torso,side*.157,.359,.006);
    upper.rotation.z=side*.37;
    profile(upper,'shirt',0,-.154,0,[[.087,0],[.088,.021],[.074,.13],[.050,.17]],.9);
    const forearm=group(upper,0,-.128,0);
    forearm.rotation.z=-side*.69;forearm.rotation.x=-.42;
    profile(forearm,'sleeve',0,-.178,0,[[.047,0],[.057,.022],[.060,.16],[.056,.192]],.9);
    oval(forearm,'skin',0,-.184,.006,.043,.036,.037);
    const welt=mesh(torso,new THREE.BoxGeometry(.026,.071,.025),'pocket',side*.163,.030,.086);
    welt.rotation.z=-side*.38;
  }
  const head=group(torso,0,.457,0);
  oval(head,'skin',0,.159,.012,.183,.195,.156);
  for(const side of [-1,1]){
    oval(head,'skin',side*.169,.146,-.005,.034,.048,.027);
    const eye=oval(head,'eye',side*.065,.161,.155,.013,.023,.006);
    eye.rotation.y=side*.31;
  }
  oval(head,'hair',0,.23,-.018,.186,.150,.157);
  for(const [x,y,z,tilt,length] of [[-.133,.205,.077,-.38,.084],[-.091,.250,.122,-.65,.076],
    [-.010,.263,.134,-.65,.075],[.090,.247,.118,-.63,.067],[.148,.208,.059,.28,.082],
    [-.150,.166,-.064,-.22,.062],[.145,.172,-.081,.32,.063],[.025,.159,-.136,.40,.074]]){
    const lock=mesh(head,new THREE.IcosahedronGeometry(1,0),'hair',x,y,z);
    lock.scale.set(.052,length,.035);lock.rotation.z=tilt;
  }
  const hat=group(head,0,.250,-.008);hat.rotation.z=-.075;hat.rotation.x=-.10;
  profile(hat,'cap',0,0,0,[[.182,0],[.191,.023],[.183,.078],[.148,.128],[.077,.157],[.023,.161]],.92);
  const brim=oval(hat,'cap',0,.008,-.157,.153,.020,.134);
  brim.rotation.x=-.12;
  const strap=mesh(hat,new THREE.BoxGeometry(.12,.026,.012),'band',0,.016,.168);
  for(const x of [-.034,0,.034])oval(strap,'hair',x,0,.006,.004,.004,.002);
  head.rotation.y=.12;head.rotation.z=-.04;
  return {root,head,update(time){
    torso.rotation.z=.015*Math.sin(time*1.7);
    head.rotation.y=.12+.075*Math.sin(time*.9);
  }};
}
