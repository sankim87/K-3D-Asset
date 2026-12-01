import * as THREE from 'three';
import {finishMaterial} from '../surfaces.js';
import {setup,group,paint,texture,wear,bevelBox,box,cyl,bulb,rod,mesh,pulse,wave,TAU} from '../workshop.js';

export function createCrtTv(options={}) {
  const {stage,parts,part,finish}=setup('crt-tv',options);
  const wood=finishMaterial('#966443','veneer',{normalScale:0.24});
  if(wood.map){wood.map.center.set(.5,.5);wood.map.rotation=Math.PI/2;}
  if(wood.normalMap){wood.normalMap.center.set(.5,.5);wood.normalMap.rotation=Math.PI/2;}
  if(wood.roughnessMap){wood.roughnessMap.center.set(.5,.5);wood.roughnessMap.rotation=Math.PI/2;}
  const brass=finishMaterial('#aa967b','enamel',{metalness:.36,normalScale:0.28});
  const dark=finishMaterial('#3d3a31','bakelite',{normalScale:0.25});
  const silver=finishMaterial('#bbb7aa','zinc',{metalness:.70,normalScale:0.25});
  const gunmetal=finishMaterial('#7d7a72','zinc',{metalness:.62,normalScale:0.28});

  // Smooth beveled walnut veneer cabinet (zero floating sticker chips)
  const cabinet=part('cabinet');
  if(options.proportions!=='metric')cabinet.scale.y=1.145;
  wear(bevelBox(cabinet,.70,.53,.478,.016,wood,0,.44,-.012,3),.06);

  // Rear service panel, ventilation louvers, antenna screw terminals & coiled power cord
  bevelBox(cabinet,.55,.36,.014,.004,'#6d523c',0,.438,-.255,2);
  for(let k=0;k<14;k++)box(cabinet,.012,.072,.004,'#3e362c',(k-6.5)*.029,.531,-.263);
  for(const sx of [-.035,.035])cyl(cabinet,.005,.005,.008,silver,sx,.31,-.264,8).rotation.x=Math.PI/2;
  cyl(cabinet,.012,.012,.014,dark,-.16,.30,-.264,10).rotation.x=Math.PI/2;

  // Internal CRT funnel, copper deflection yoke, green PCB chassis & speaker driver
  // (revealed in explode mode and subtly visible behind louvers)
  const internals=part('internals',cabinet,0,.44,-.02);
  const funnel=cyl(internals,.045,.165,.22,paint('#3b3e42',{roughness:.45}),-.077,0,-.06,24);
  funnel.rotation.x=Math.PI/2;
  const yoke=cyl(internals,.055,.065,.065,paint('#9e542a',{metalness:.45,roughness:.38}),-.077,0,-.15,20);
  yoke.rotation.x=Math.PI/2;
  bevelBox(internals,.38,.012,.22,.003,paint('#346b46',{roughness:.55}),.02,-.14,-.04,1);
  for(const [cx,cz,ch] of [[.12,-.08,.06],[.06,-.02,.045],[.16,.02,.055]]){
    cyl(internals,.016,.016,ch,silver,cx,-.14+ch/2,cz,12);
  }
  cyl(internals,.045,.022,.030,paint('#262420',{roughness:.85}),.246,-.11,.20,18).rotation.x=Math.PI/2;

  // Four splayed mid-century tapered wood legs with dark rubber foot caps
  const legs=parts.legs=[];
  for(const s of [-1,1])for(const f of [-1,1]){
    const leg=group(cabinet,'leg'+legs.length,s*.256,.191,f*.17);
    rod(leg,[0,0,0],[s*.038,-.172,f*.027],.034,wood,14,.021);
    rod(leg,[s*.033,-.152,f*.023],[s*.040,-.190,f*.029],.024,dark,14,.021);
    legs.push(leg);
  }

  // Molded front escutcheon & recessed curved screen bezel (warmed surround & tight outer trim)
  const screen=part('screen',cabinet,-.077,.445,.247);
  bevelBox(cabinet,.516,.442,.024,.008,brass,-.077,.445,.232,2);
  bevelBox(cabinet,.472,.396,.020,.008,paint('#786954',{roughness:.52}),-.077,.445,.236,2);

  const edgePos=[],edgeIdx=[],rings=[[.257,.222,.002],[.244,.208,.014],[.232,.192,.021],[.226,.186,.024]],segments=48;
  for(let j=0;j<rings.length;j++){
    const [w,h,z]=rings[j];
    for(let i=0;i<segments;i++){
      const a=i*TAU/segments,x=Math.cos(a),y=Math.sin(a);
      edgePos.push(w*Math.sign(x)*Math.pow(Math.abs(x),.31),h*Math.sign(y)*Math.pow(Math.abs(y),.31),z);
      if(j){const v=(j-1)*segments+i,q=(j-1)*segments+(i+1)%segments;edgeIdx.push(v,q,q+segments,v,q+segments,v+segments);}
    }
  }
  const surround=new THREE.BufferGeometry();
  surround.setAttribute('position',new THREE.Float32BufferAttribute(edgePos,3));
  surround.setIndex(edgeIdx);
  surround.computeVertexNormals();
  mesh(screen,surround,paint('#93836b',{side:THREE.DoubleSide,metalness:.18,roughness:.52}),0,0,-.010);

  // High-gloss curved cyan-teal phosphor CRT glass with clearcoat reflection
  const display=texture(()=>{},64);display.magFilter=THREE.NearestFilter;display.minFilter=THREE.LinearFilter;
  const ctx=display.image.getContext('2d'),noise=ctx.createImageData(64,64);let last='';
  const face=new THREE.MeshPhysicalMaterial({
    color:'#cbfff0', map:display, emissive:'#7cdcd0', emissiveMap:display,
    emissiveIntensity:.52, roughness:.12, metalness:.05,
    clearcoat:1.0, clearcoatRoughness:.06, ior:1.52, envMapIntensity:1.6
  });

  const pos=[],uv=[],index=[],n=48;
  for(let j=0;j<6;j++){
    const r=[.001,.32,.58,.78,.92,1][j];
    for(let i=0;i<n;i++){
      const a=TAU*i/n,rx=Math.cos(a),ry=Math.sin(a);
      const x=Math.sign(rx)*Math.pow(Math.abs(rx),.40)*r,y=Math.sign(ry)*Math.pow(Math.abs(ry),.40)*r;
      pos.push(x*.231,y*.190,.010+.032*(1-r*r));uv.push((x+1)/2,(y+1)/2);
      if(j){const b=(j-1)*n+i,c=(j-1)*n+(i+1)%n;index.push(b,b+n,c+n,b,c+n,c);}
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(index);
  g.computeVertexNormals();
  mesh(screen,g,face);

  // Right control panel with rotary dials, tick marks, 4 buttons, speaker louvers & corner screws
  bevelBox(cabinet,.118,.436,.022,.005,brass,.245,.446,.232,2);
  const knobs=[];
  for(const [k,y] of [['A',.596],['B',.503]]){
    const dial=part('dial'+k,cabinet,.246,y,.247);
    cyl(dial,.041,.044,.022,dark,0,0,0,24).rotation.x=Math.PI/2;
    cyl(dial,.035,.037,.020,'#bdb096',0,0,.015,24).rotation.x=Math.PI/2;
    bevelBox(dial,.013,.054,.014,.003,'#7a6b5b',0,0,.028,2).rotation.z=-.55;
    knobs.push(dial);
  }
  for(const y of [.596,.503])for(let i=0;i<11;i++){
    const a=(i/10*1.55-.775)*Math.PI;
    const tick=box(cabinet,.0025,.0075,.002,'#4e4334',.246+.046*Math.sin(a),y+.046*Math.cos(a),.245);tick.rotation.z=-a;
  }
  const buttons=part('buttons',cabinet,.244,.421,.249);
  bevelBox(buttons,.094,.025,.008,.002,dark,0,0,-.004,1);
  for(let i=0;i<4;i++)bevelBox(buttons,.017,.019,.015,.003,'#dfd3b8',(i-1.5)*.022,0,.002,2);

  bevelBox(cabinet,.098,.124,.010,.003,dark,.246,.332,.249,2);
  for(let i=0;i<9;i++)box(cabinet,.094,.0042,.014,'#8c7f69',.246,.276+i*.014,.255);
  for(let i=0;i<4;i++){
    const x=i%2?.294:.197, y=i<2?.642:.454;
    cyl(cabinet,.0045,.0045,.006,silver,x,y,.246,10).rotation.x=Math.PI/2;
  }

  // Trapezoidal cast-metal antenna base + 4 corner screws + 3-stage telescoping rabbit ears
  const antBase=cyl(cabinet,.048,.068,.034,gunmetal,0,.718,-.015,4);
  antBase.rotation.y=Math.PI/4;
  antBase.scale.set(1.45,1,1.0);
  bevelBox(cabinet,.128,.010,.092,.003,gunmetal,0,.704,-.015,2);
  for(const sx of [-.052,.052])for(const sz of [-.034,.034])cyl(cabinet,.004,.004,.008,dark,sx,.711,sz-.015,8);

  const aerial=[];
  for(const [k,s] of [['L',-1],['R',1]]){
    const a=part('antenna'+k,cabinet,s*.032,.732,-.014);
    rod(a,[0,0,0],[s*.052,.082,-.010],.010,silver,12,.008);
    rod(a,[s*.052,.082,-.010],[s*.092,.146,-.018],.0065,silver,12,.0052);
    rod(a,[s*.092,.146,-.018],[s*.124,.198,-.024],.0040,silver,10,.0032);
    bulb(a,.014,.014,.014,silver,s*.124,.198,-.024,10,6);
    aerial.push(a);
  }

  return finish(2,(t,u)=>{
    const hit=pulse(u,.12,.61);
    cabinet.position.x=.043*hit*wave(u,4);
    cabinet.rotation.z=.12*hit*wave(u,3);
    cabinet.position.y=Math.abs(Math.sin(cabinet.rotation.z))*.295;
    aerial.forEach((a,i)=>a.rotation.z=.021*wave(t+i*.36,.6)+.41*hit*wave(u+i*.017,7));
    knobs[0].rotation.z=.09*Math.pow(Math.max(0,wave(t,.36)),16);
    const bars=u>=.52&&u<.72,flash=u>=.49&&u<.52;
    const frame=Math.floor((t+(u?u*2:0))*12),key=bars?'bars':flash?'flash':'n'+frame;
    if(key===last)return;last=key;
    if(flash){ctx.fillStyle='#f8fff3';ctx.fillRect(0,0,64,64);}
    else if(bars){['#d9d7bf','#ccba63','#70b8aa','#71916d','#a77b94','#b96c58','#7084a6'].forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(i*64/7,0,10,64);});}
    else {
      let seed=(frame+1)*97321;
      for(let i=0;i<4096;i++){
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        const l=(seed>>>24)/255;
        const x=i%64, y=Math.floor(i/64);
        const vig=1-.28*((x/32-1)**2+(y/32-1)**2);
        const band=(.92+.08*Math.sin((y+frame*(u?9:1))*.22))*vig;
        noise.data.set([(20+l*62)*band,(108+l*122)*band,(102+l*114)*band,255],i*4);
      }
      ctx.putImageData(noise,0,0);
    }
    display.needsUpdate=true;
  });
}
