import * as THREE from 'three';
import {finishMaterial} from '../surfaces.js';
import {setup,paint,group,bevelBox,box,bulb,cyl,lathe,wire,texture,mesh,pulse,wave,TAU,wear} from '../workshop.js';

export function createRiceCooker(options={}) {
  const {stage,part,finish}=setup('rice-cooker',options);
  const body=part('body'), cream='#e2cc98';
  const shell=finishMaterial(cream,'bakelite',{normalScale:0.20});
  const olive=finishMaterial('#7d744b','bakelite',{normalScale:0.22});
  const iron=finishMaterial('#a49b89','zinc',{metalness:.58,normalScale:0.28});
  const rust=finishMaterial('#936444','iron',{metalness:.30,normalScale:0.45});
  if(options.proportions!=='metric')body.scale.y=1.18;

  // Four tapered olive feet
  for(const x of [-.090,.090])for(const z of [-.070,.070])cyl(body,.020,.015,.022,olive,x,.011,z,14);

  // Smooth 48-segment cylindrical body & graduated inner aluminum pot
  wear(lathe(body,[
    [.001,.018],[.131,.018],[.149,.030],[.155,.052],[.156,.177],[.150,.190],[.142,.194]
  ],shell,48),.05);
  const innerTex=texture((c,s)=>{
    c.fillStyle='#8d887a';c.fillRect(0,0,s,s);
    c.strokeStyle='rgba(235,230,215,.48)';c.lineWidth=3;
    for(const y of [s*.28,s*.46,s*.64]){
      c.beginPath();c.moveTo(s*.18,y);c.lineTo(s*.36,y);c.stroke();
      c.beginPath();c.moveTo(s*.68,y);c.lineTo(s*.86,y);c.stroke();
    }
  },256);
  const inner=paint('#ffffff',{map:innerTex,metalness:.46,roughness:.44,side:THREE.DoubleSide});
  lathe(body,[[.143,.193],[.138,.19],[.129,.169],[.116,.057],[.089,.043],[.001,.043]],inner,40);

  // Plump glossy cooked white rice mound (흰쌀밥) inside the inner pot
  const riceTex=texture((c,s)=>{
    c.fillStyle='#f6f3e8';c.fillRect(0,0,s,s);
    for(let k=0;k<2200;k++){
      const x=((k*173)%509)/509*s, y=((k*311)%509)/509*s, a=(k%12)*TAU/12;
      c.save();c.translate(x,y);c.rotate(a);
      c.fillStyle=k%3?'rgba(255,255,252,.85)':'rgba(222,216,198,.62)';
      c.beginPath();c.ellipse(0,0,5.2,2.5,0,0,TAU);c.fill();
      c.restore();
    }
  },512);
  const riceMat=new THREE.MeshPhysicalMaterial({
    map:riceTex, bumpMap:riceTex, bumpScale:.0028,
    roughness:.28, clearcoat:.62, clearcoatRoughness:.20
  });
  const riceMound=part('riceMound',body,0,.124,0);
  const riceMesh=bulb(riceMound,.252,.110,.252,riceMat,0,0,0,28,14);
  const rp=riceMesh.geometry.attributes.position;
  for(let i=0;i<rp.count;i++){
    const px=rp.getX(i), py=rp.getY(i), pz=rp.getZ(i);
    if(py>0) rp.setY(i, py + .004*Math.sin(px*55)*Math.cos(pz*55));
  }
  riceMesh.geometry.computeVertexNormals();

  // Seamless 1024x1024 retro orange floral band aspect-corrected for cylinder circumference vs band height
  const band=part('flowerBand',body);
  const floral=texture((c,s)=>{
    const w=s, h=s;
    c.fillStyle=cream;c.fillRect(0,0,w,h);
    // Top & bottom olive trim lines
    c.fillStyle='#78794e';
    c.fillRect(0,h*.07,w,h*.028);
    c.fillRect(0,h*.90,w,h*.028);
    // Flowing curved vine stem
    c.strokeStyle='#828152';c.lineWidth=7;
    c.beginPath();c.moveTo(0,h*.62);c.bezierCurveTo(w*.28,h*.74,w*.54,h*.48,w,h*.62);c.stroke();

    // Cylinder circumference / repeat.x (3) ~ 0.328m vs band height 0.11m -> ~3:1 horizontal stretch;
    // draw flowers horizontally compressed by 0.36 so they render perfectly circular in 3D!
    const drawFlower=(cx,cy,R,leafSide)=>{
      c.save();c.translate(cx,cy);c.scale(0.36, 1.0);
      // Olive leaves
      c.fillStyle='#7d804c';
      c.beginPath();c.ellipse(R*.95*leafSide,R*.42,R*.24,R*.54,-.75*leafSide,0,TAU);c.fill();
      c.beginPath();c.ellipse(-R*.88*leafSide,R*.30,R*.20,R*.46,.65*leafSide,0,TAU);c.fill();
      // 5 warm-tangerine petals with clean crisp separation
      c.fillStyle='#e0651c';
      for(let k=0;k<5;k++){
        c.save();c.rotate(k*TAU/5);
        c.beginPath();c.ellipse(0,-R*.50,R*.34,R*.43,0,0,TAU);c.fill();
        c.restore();
      }
      // Pale cream flower center
      c.fillStyle='#dfd1a7';c.beginPath();c.arc(0,0,R*.20,0,TAU);c.fill();
      c.restore();
    };
    drawFlower(w*.28,h*.50,h*.36,1);
    drawFlower(w*.74,h*.56,h*.24,-1);
  },1024);
  floral.wrapS=THREE.RepeatWrapping;floral.repeat.x=3;floral.offset.x=.12;
  lathe(band,[[.1566,.066],[.1572,.166]],finishMaterial(paint('#ffffff',{map:floral}),'bakelite',{normalScale:0.20}),48);

  // Smooth plump domed lid, stainless steel rim, inner pressure plate + silicone gasket & hinge
  const lid=part('lid',body,0,.188,-.144);
  lathe(lid,[
    [.001,-.004],[.153,-.004],[.158,.004],[.154,.016],[.142,.035],[.108,.051],[.046,.058],[.001,.059]
  ],shell,48,0,0,.144);
  lathe(lid,[[.152,-.008],[.158,-.006],[.159,.003],[.154,.009]],iron,48,0,0,.144);
  // Underside clean brushed stainless inner lid plate, center nut, dark rubber sealing gasket & hinge clasp
  const cleanStainless=paint('#bcb7aa',{metalness:.70,roughness:.28});
  cyl(lid,.130,.130,.005,cleanStainless,0,-.004,.144,36);
  cyl(lid,.014,.014,.008,cleanStainless,0,-.007,.144,12);
  mesh(lid,new THREE.TorusGeometry(.134,.0055,8,36),paint('#3a3832',{roughness:.68}),0,-.005,.144).rotation.x=Math.PI/2;
  bevelBox(lid,.038,.018,.018,.003,iron,0,-.002,0,2);
  cyl(body,.012,.012,.048,iron,0,.188,-.152,12).rotation.z=Math.PI/2;
  bevelBox(lid,.036,.024,.014,.003,olive,0,.006,.297,2);

  // Arched olive carrying handle, smooth brown bakelite grip, and side metal hinge bosses
  const handle=part('handle',body,0,.19,0);
  wire(handle,[[-.156,0,0],[-.148,.068,0],[-.106,.122,0],[0,.130,0],[.106,.122,0],[.148,.068,0],[.156,0,0]],.0135,olive,28,10);
  const grip=finishMaterial('#885a3e','veneer',{normalScale:0.18});
  wire(handle,[[-.076,.122,0],[-.066,.131,0],[0,.137,0],[.066,.131,0],[.076,.122,0]],.020,grip,20,12);
  for(const s of [-1,1]){
    const joint=cyl(handle,.022,.024,.015,iron,s*.159,0,0,20);joint.rotation.z=Math.PI/2;
    cyl(handle,.012,.012,.019,olive,s*.161,0,0,16).rotation.z=Math.PI/2;
  }

  // Stainless steam vent cap with vertical side slots & rusty base collar
  const vent=part('vent',lid,.055,.050,.12);
  cyl(vent,.026,.028,.007,rust,0,.002,0,20);
  cyl(vent,.020,.022,.025,iron,0,.014,0,20);
  for(let i=0;i<8;i++){
    const a=i*TAU/8;
    const slot=box(vent,.0038,.014,.003,'#3e3b32',.0205*Math.sin(a),.014,.0205*Math.cos(a));
    slot.rotation.y=a;
  }

  // Beveled olive switch housing sitting cleanly below the upper floral band, glowing amber pilot lamp & ivory toggle
  const button=part('button',body,0,.056,.153);
  bevelBox(button,.066,.064,.016,.006,olive,0,0,0,2);
  bevelBox(button,.040,.018,.018,.004,'#e6d7ae',0,-.014,.010,2);
  const lamp=part('lamp',button,0,.014,.010);
  const light=new THREE.MeshPhysicalMaterial({color:'#fa8f3b',emissive:'#f47418',emissiveIntensity:.75,roughness:.18,clearcoat:.8});
  bevelBox(lamp,.026,.012,.006,.002,light,0,0,0,2);

  const steam=part('steam',vent),puffs=[];
  for(let i=0;i<7;i++){
    const g=group(steam,'wisp'+i);
    const m=paint('#fff5dc',{transparent:true,depthWrite:false});
    bulb(g,.031,.042,.030,m,0,0,0,10,6);puffs.push([g,m]);
  }

  return finish(2,(t,u,active)=>{
    const tremble=pulse(u,.05,.59),pop=pulse(u,.53,.82);
    body.rotation.z=.025*tremble*wave(u,11);
    body.position.y=Math.abs(Math.sin(body.rotation.z))*.11;
    lid.position.y+=.009*tremble*Math.abs(wave(u*u,10));
    lid.rotation.x=-.52*pop;handle.rotation.x=1.12*pulse(u,.55,.92);light.emissiveIntensity=.65+.15*wave(t,.55)+tremble;
    puffs.forEach(([g,m],i)=>{
      const q=active?(u-.46-i*.025)/.36:(t*.45+i/3)%1;
      g.visible=q>0&&q<1&&(active||i<3);
      if(g.visible){g.position.set(.014*Math.sin(q*5+i)*q,.016+q*(active?.23:.074),-.025*q+.008*Math.sin(q*4+i));g.scale.setScalar((active?.8:.28)+q*.8);m.opacity=(active?.73:.27)*Math.sin(Math.PI*q);}
    });
  });
}
