import * as THREE from 'three';
import {finishMaterial} from '../surfaces.js';
import {setup,paint,group,bevelBox,box,bulb,cyl,lathe,wire,texture,mesh,seg,ease,easeOutCubic,spring,wave,TAU,wear} from '../workshop.js';

export function createRiceCooker(options={}) {
  const {stage,part,finish}=setup('rice-cooker',options);
  const body=part('body'), cream='#e2cc98';
  const shell=finishMaterial(cream,'bakelite',{age:.40,fade:.18,flatShading:true,normalScale:.20});
  const olive=finishMaterial('#7d744b','bakelite',{normalScale:0.22});
  const iron=finishMaterial('#a49b89','zinc',{metalness:.58,normalScale:0.28});
  const rust=finishMaterial('#936444','iron',{metalness:.30,normalScale:0.45});
  if(options.proportions!=='metric')body.scale.y=1.18;

  // Four tapered olive feet
  for(const x of [-.090,.090])for(const z of [-.070,.070])cyl(body,.020,.015,.022,olive,x,.011,z,14);

  // Faceted cylindrical body & graduated inner aluminum pot
  wear(lathe(body,[
    [.001,.018],[.131,.018],[.149,.030],[.155,.052],[.156,.177],[.150,.190],[.142,.194]
  ],shell,18),.05);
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
    roughness:.28, clearcoat:.55, clearcoatRoughness:.20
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

    const aspect=.100*body.scale.y*4/(TAU*.1572);
    const drawFlower=(cx,cy,R,leafSide)=>{
      c.save();c.translate(cx,cy);c.scale(aspect,1);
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
    drawFlower(w*.19,h*.50,h*.36,1);
    drawFlower(w*.55,h*.55,h*.30,-1);
    drawFlower(w*.83,h*.49,h*.22,1);
  },1024);
  floral.wrapS=THREE.RepeatWrapping;floral.repeat.x=4;floral.offset.x=.12;
  lathe(band,[[.1566,.066],[.1572,.166]],finishMaterial(paint('#ffffff',{map:floral}),'bakelite',{age:.40,fade:.18,flatShading:true,normalScale:.20}),18);

  // Smooth plump domed lid, stainless steel rim, inner pressure plate + silicone gasket & hinge
  const lid=part('lid',body,0,.188,-.144);
  lathe(lid,[
    [.001,-.004],[.153,-.004],[.158,.004],[.154,.016],[.142,.035],[.108,.051],[.046,.058],[.001,.059]
  ],shell,18,0,0,.144);
  lathe(lid,[[.152,-.008],[.158,-.006],[.159,.003],[.154,.009]],iron,18,0,0,.144);
  // Underside clean brushed stainless inner lid plate, center nut, dark rubber sealing gasket & hinge clasp
  const cleanStainless=paint('#bcb7aa',{metalness:.70,roughness:.28});
  cyl(lid,.130,.130,.005,cleanStainless,0,-.004,.144,36);
  cyl(lid,.014,.014,.008,cleanStainless,0,-.007,.144,12);
  mesh(lid,new THREE.TorusGeometry(.134,.0055,8,36),paint('#3a3832',{roughness:.68}),0,-.005,.144).rotation.x=Math.PI/2;
  bevelBox(lid,.038,.018,.018,.003,iron,0,-.002,0,2);
  cyl(body,.012,.012,.048,iron,0,.188,-.152,12).rotation.z=Math.PI/2;
  bevelBox(lid,.036,.024,.014,.003,olive,0,.006,.297,2);

  // Arched olive carrying handle, smooth brown bakelite grip, and side metal hinge bosses
  const handle=part('handle',body,0,.168,0);
  const handlePath=new THREE.CurvePath();
  const v=(x,y)=>new THREE.Vector3(x,y,0);
  const corners=[v(-.188,0),v(-.153,.197),v(.153,.197),v(.188,0)];
  let from=corners[0];
  for(let i=1;i<=2;i++){
    const corner=corners[i];
    const enter=corner.clone().addScaledVector(corners[i-1].clone().sub(corner).normalize(),.012);
    const leave=corner.clone().addScaledVector(corners[i+1].clone().sub(corner).normalize(),.012);
    handlePath.add(new THREE.LineCurve3(from,enter));
    handlePath.add(new THREE.QuadraticBezierCurve3(enter,corner,leave));
    from=leave;
  }
  handlePath.add(new THREE.LineCurve3(from,corners[3]));
  mesh(handle,new THREE.TubeGeometry(handlePath,48,.012,10,false),olive);
  const grip=finishMaterial('#885a3e','veneer',{age:.35,normalScale:.18});
  cyl(handle,.017,.017,.148,grip,0,.197,0,16).rotation.z=Math.PI/2;
  for(const side of [-1,1]){
    bevelBox(body,.05,.06,.012,.003,iron,side*.159,.159,0,2).rotation.y=Math.PI/2;
    cyl(handle,.014,.014,.032,olive,side*.176,0,0,16).rotation.z=Math.PI/2;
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
  bevelBox(button,.080,.085,.016,.006,olive,0,0,0,2);
  bevelBox(button,.040,.018,.018,.004,'#e6d7ae',0,-.014,.010,2);
  const lamp=part('lamp',button,0,.014,.010);
  const light=new THREE.MeshPhysicalMaterial({color:'#fa8f3b',emissive:'#f47418',emissiveIntensity:.75,roughness:.18,clearcoat:.55});
  bevelBox(lamp,.026,.012,.006,.002,light,0,0,0,2);

  const steam=part('steam',vent),puffs=[];
  for(let i=0;i<10;i++){
    const g=group(steam,'wisp'+i);
    const m=paint('#fff5dc',{transparent:true,depthWrite:false});
    bulb(g,.031,.042,.030,m,0,0,0,10,6);puffs.push([g,m]);
  }

  return finish(2,(t,u,active)=>{
    const pressure=ease(seg(u,.05,.16))*(1-ease(seg(u,.46,.50)));
    lid.position.y=.188+.004*pressure*Math.abs(wave(u,22));
    const lidRise=easeOutCubic(seg(u,.53,.60)), close=seg(u,.60,.82);
    lid.rotation.x=-.52*lidRise*Math.max(0,spring(close,1.3,4))*(1-ease(close));
    const release=seg(u,.82,.95);
    handle.rotation.x=.12*pressure*wave(u,16)-.50*ease(seg(u,.50,.55))*spring(release,3,5)*(1-ease(release));
    light.emissiveIntensity=.75+.34*pressure*wave(u*2,2);
    puffs.forEach(([g,m],i)=>{
      const burst=active && u>=.46 && u<.90;
      const q=burst?seg(u,.46+i*.009,.80+i*.009):(t*.45+i/3)%1;
      const warm=1-ease(seg(u,.36,.46))+ease(seg(u,.90,.95));
      g.visible=q>0 && q<1 && (burst || (i<3 && warm>0));
      m.opacity=g.visible?(burst?.45:.23*warm)*Math.sin(Math.PI*q)*(1-.5*q):0;
      if(!g.visible)return;
      const size=(1+.30*Math.sin(i*2.4))*(burst?1:.48);
      g.position.set(.03*q*Math.sin(q*7+i),.027+q*(burst?.23:.082),.03*q*Math.cos(q*5+i));
      g.scale.setScalar(size*(.6+1.6*q));
    });
  });
}
