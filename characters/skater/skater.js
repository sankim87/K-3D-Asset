// I · 골목의 아이. +Z is forward, feet rest at y=0.
import * as THREE from 'three';

export function createSkater({height=1.54}={}){
  const root=new THREE.Group();
  root.name='alley-skater';
  root.scale.set(0.86,1,.90).multiplyScalar(height/1.54);
  const palette={hand:0x967862,skin:0x282124,hair:0x19171b,cap:0x52484a,band:0x685a55,
    shirt:0x4a4241,sleeve:0x302b2c,shorts:0x3e3735,pocket:0x403c42,
    shoes:0x332f35,sole:0x9f897b,sock:0x998779,eye:0xf2e7ce};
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
  const torso=group(root,0.004,.682,.015);
  profile(torso,'shorts',0,-.05,0,[[.153,0],[.17,.11],[.139,.16]],.75);
  const tee=profile(torso,'shirt',0,0,0,[[.200,0],[.202,.057],[.181,.14],[.170,.23],[.187,.36],[.085,.422]],.78);
  // Break the hem and fold the cloth above the pocketed hands.
  const cloth=tee.geometry.attributes.position;
  for(let i=0;i<cloth.count;i++){
    const x=cloth.getX(i),y=cloth.getY(i),z=cloth.getZ(i);
    const a=Math.atan2(x,z),fold=Math.max(0,1-y/.24);
    cloth.setXYZ(i,x+.010*fold*Math.sin(a*3),y+fold*(.036*Math.sin(2*a+.4)-.024*Math.cos(a)),z+.033*fold*Math.cos(3*a+19*y));
  }
  tee.geometry.computeVertexNormals();
  profile(torso,'skin',0,.394,0,[[.065,0],[.060,.096]]);
  profile(torso,'shirt',0,.394,0,[[.111,0],[.112,.006],[.087,.025],[.078,.026]],.88);
  for(const side of [-1,1]){
    const leg=group(root,side*.098,0,side*0.06-.032);
    leg.rotation.y=side*.39;
    profile(leg,'skin',0,.135,0,[[.036,0],[.044,.084],[.05,.19]],.95);
    profile(leg,'sock',0,.095,0,[[.039,0],[.045,.055],[.042,.066],
      [.050,.078],[.046,.088],[.051,.096],[.048,.108]]);
    const trouser=profile(leg,'shorts',0,.321,.017,[[.111,0],[.118,.024],[.125,.30],[.084,.392]],.98);
    trouser.rotation.z=side*.065-.045;
    trouser.rotation.x=.18;
    trouser.scale.x=.92;
    const pocket=mesh(trouser,new THREE.BoxGeometry(.026,.124,.117),'pocket',side*.116,.117,.018);
    pocket.rotation.z=-side*.05;
    const pleat=mesh(pocket,new THREE.BoxGeometry(.009,.108,.015),'shorts',side*.013,0,0);
    pleat.rotation.x=.035;
    const flap=mesh(trouser,new THREE.BoxGeometry(.036,.041,.129),'pocket',side*.122,.187,.024);
    flap.rotation.z=-side*.14;
    pocket.rotation.y=flap.rotation.y=side*.25;
    oval(leg,'sole',0,.027,.024,.094,.027,.168);
    oval(leg,'shoes',0,.061,.028,.092,.052,.155);
    profile(leg,'shoes',0,.057,-.011,[[.066,0],[.066,.079],[.058,.093]],1.05);
    oval(leg,'sole',0,.060,.132,.081,.045,.065);
    // Keep the straps against the sloping tongue as the shoe turns.
    const tongue=mesh(leg,new THREE.BoxGeometry(.083,.101,.025),'shoes',0,.107,.079);
    tongue.rotation.x=-.73;
    for(const [i,y] of [-.030,-.003,.024].entries()){
      const lace=mesh(tongue,new THREE.BoxGeometry(.086,.012,.008),'sole',0,y,.015);
      lace.rotation.z=i===1 ? -.23 : .20;
    }
    const upper=group(torso,side*.148,.359,.006);
    upper.rotation.z=side*.28;
    profile(upper,'shirt',0,-.154,0,[[.102,0],[.10,.021],[.074,.13],[.050,.17]],.9);
    const forearm=group(upper,0,-.128,0);
    forearm.rotation.z=-side*.48;forearm.rotation.x=-.49;
    profile(forearm,'sleeve',0,-.205,0,[[.046,0],[.062,.026],[.072,.063],[.060,.16],[.056,.192]],.9);
    profile(forearm,'sleeve',0,-.212,0,[[.046,0],[.052,.007],[.056,.036],[.051,.041]],.86);
    const wrist=oval(forearm,'hand',0,-.210,.018,.032,.046,.028);
    wrist.rotation.z=-side*.37;
    const welt=mesh(torso,new THREE.BoxGeometry(.026,.071,.025),'pocket',side*.163,.030,.086);
    welt.rotation.z=-side*.38;
  }
  const head=group(torso,-0.027,.486,.014);
  head.scale.set(.83,.79,.84);
  const face=oval(head,'skin',0,.159,.017,.184,.188,.163);
  const cheeks=face.geometry.attributes.position;
  for(let i=0;i<cheeks.count;i++){
    const y=cheeks.getY(i);
    const jaw=THREE.MathUtils.smoothstep(-y,.15,.94);
    cheeks.setXYZ(i,cheeks.getX(i)*(1-.09*jaw),y+.055*jaw,cheeks.getZ(i)+.045*jaw);
  }
  face.geometry.computeVertexNormals();
  for(const side of [-1,1]){
    oval(head,'skin',side*.169,.146,-.005,.034,.048,.027);
    const eye=oval(head,'eye',side*.065,.163,.168,.014,.024,.007);
    eye.rotation.y=side*.31;
  }
  oval(head,'hair',0,.23,-.018,.186,.150,.157);
  for(const [x,y,z,tilt,length] of [[-.133,.205,.077,-.38,.084],[-.091,.250,.122,-.65,.076],
    [-.010,.263,.134,-.65,.075],[.090,.247,.118,-.63,.067],[.148,.208,.059,.28,.082],
    [-.150,.166,-.064,-.22,.062],[.145,.172,-.081,.32,.063],[.025,.159,-.136,.40,.074]]){
    const lock=mesh(head,new THREE.IcosahedronGeometry(1,0),'hair',x,y,z);
    lock.scale.set(.059,length*1.16,.046);lock.rotation.z=tilt;
  }
  // A larger side lock interrupts the outline below the turned cap.
  const fringe=mesh(head,new THREE.IcosahedronGeometry(1,0),'hair',-.162,.194,.056);
  fringe.scale.set(.051,.085,.042);fringe.rotation.z=-.49;
  const hat=group(head,0,.250,-.008);hat.rotation.z=.12;hat.rotation.x=-.49;hat.rotation.y=0.06;
  profile(hat,'cap',0,0,0,[[.182,0],[.191,.023],[.183,.078],[.148,.128],[.077,.157],[.023,.161]],.92);
  // Panel seams follow the actual crown rings, including the sloped rear panel.
  const seamRings=[[.192,.023],[.184,.078],[.149,.128],[.078,.157],[.023,.162]];
  for(const angle of [-2,-1,1,2].map(n=>n*Math.PI/3)){
    const points=seamRings.map(([r,y])=>new THREE.Vector3(r*Math.sin(angle),y,r*.92*Math.cos(angle)));
    mesh(hat,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),6,.0016,3,false),'band',0,0,0);
  }
  oval(hat,'cap',0,.162,0,.016,.006,.016);
  const brim=oval(hat,'cap',0,-.032,-.217,.157,.021,.192);
  brim.rotation.x=-.40;
  const opening=oval(hat,'hair',0,.049,.164,.064,.037,.009);
  opening.rotation.x=-.28;
  const strap=mesh(hat,new THREE.BoxGeometry(.12,.026,.012),'band',0,.027,.177);
  for(const x of [-.034,0,.034])oval(strap,'hair',x,0,.006,.004,.004,.002);
  head.rotation.y=-.08;head.rotation.z=-.04;
  return {root,head,update(time){
    torso.rotation.x=.045;
    torso.rotation.z=-0.048+.015*Math.sin(time*1.7);
    head.rotation.y=-.08+.075*Math.sin(time*.9);
  }};
}
