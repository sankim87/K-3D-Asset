import * as THREE from 'three';
import {finishMaterial} from '../surfaces.js';
import {setup,paint,group,box,bevelBox,cyl,rod,lathe,wire,ring,texture,wear,seg,easeOutCubic,ease} from '../workshop.js';

export function createVillageSpeaker(options={}) {
  const {stage,part,finish}=setup('village-speaker',options);
  const pole=part('pole');
  const concrete=finishMaterial('#a09682','concrete',{flatShading:true,age:.45,fade:.16,normalScale:.55});
  const timber=finishMaterial('#87643e','timber',{normalScale:0.62});
  const zinc=finishMaterial('#918a7f','zinc',{flatShading:true,age:.5,fade:.16,metalness:.56,normalScale:0.25});
  const throat=paint('#5d5950',{roughness:.74,side:THREE.DoubleSide});
  const rust=finishMaterial('#8c5d3d','iron',{metalness:.35,normalScale:0.50});
  const porcelain=new THREE.MeshPhysicalMaterial({color:'#efe9d8',roughness:.22,clearcoat:.55,clearcoatRoughness:.15});
  const reference=options.proportions!=='metric';

  // Smooth concrete pole with chamfered top, lifting loop, rusty iron bands, and seamless hazard band
  const poleRTop=reference?.208:.132, poleRBot=reference?.242:.164;
  const poleH=2.08;
  const poleRAt=y=>poleRBot+(poleRTop-poleRBot)*(y/poleH);
  wear(lathe(pole,[
    [.001,0],[poleRBot,0],[poleRAt(2.02),2.02],[poleRTop*.95,2.065],[poleRTop*.78,poleH],[.001,poleH]
  ],concrete,18),.12);

  // Top U-shaped iron lifting hook anchored directly in the pole top
  wire(pole,[[.045,poleH-.02,-.01],[.055,poleH+.11,-.01],[0,poleH+.14,-.01],[-.055,poleH+.11,-.01],[-.045,poleH-.02,-.01]],.012,rust,16,8);

  // Seamless yellow/black diagonal hazard band cleanly proud of the pole surface
  const stripes=texture((c,s)=>{
    c.fillStyle='#e4af1f';c.fillRect(0,0,s,s);
    c.fillStyle='#35322b';
    const w=s/4;
    for(let i=-3;i<8;i++){
      c.beginPath();c.moveTo(i*w,0);c.lineTo(i*w+w*.46,0);c.lineTo(i*w-s+w*.46,s);c.lineTo(i*w-s,s);c.fill();
    }
  },512);
  stripes.wrapS=THREE.RepeatWrapping;stripes.wrapT=THREE.ClampToEdgeWrapping;
  cyl(pole,poleRAt(.73)+.005,poleRAt(.31)+.005,.42,finishMaterial(paint('#ffffff',{map:stripes}),'concrete',{flatShading:true,age:.45,normalScale:.65}),0,.52,0,18);

  // Rusty iron pole bands with hex bolts
  for(const y of [.92,1.58,1.90]){
    const r=poleRAt(y)+.005;
    cyl(pole,r,r,.036,rust,0,y,0,24);
    for(const sx of [-.09,.09])cyl(pole,.015,.015,.018,rust,sx,y,r,6).rotation.x=Math.PI/2;
  }

  // Timber crossarm & diagonal braces
  const crossY=reference?1.56:1.72;
  const cross=part('crossarm',pole,0,crossY);
  wear(bevelBox(cross,reference?1.56:.92,.125,.165,.010,timber,0,0,0,2),.15);
  for(const s of [-1,1]){
    rod(cross,[s*.08,-.34,0],[s*(reference?.55:.36),-.034,0],.038,timber,10);
    cyl(cross,.018,.018,.020,rust,s*(reference?.66:.38),0,.085,6).rotation.x=Math.PI/2;
    // Two glossy white ribbed porcelain insulators standing visibly on top of crossarm
    for(let k=0;k<2;k++){
      cyl(cross,.038-k*.005,.038-k*.005,.034,porcelain,s*.27,.082+k*.034,0,20);
    }
    cyl(cross,.020,.020,.022,porcelain,s*.27,.130,0,16);
  }

  // Enamel nameplate sign mounted cleanly in front of the pole with narrow rear bracket
  const signZ=poleRAt(1.08)+.014;
  const sign=part('sign',pole,0,1.08,signZ);
  bevelBox(sign,.45,.24,.024,.005,rust,0,0,0,2);
  const label=texture((c,s)=>{
    c.fillStyle='#c5ae80';c.fillRect(0,0,s,s);
    c.strokeStyle='#7b5234';c.lineWidth=16;c.strokeRect(8,8,s-16,s-16);
    c.fillStyle='#2e2820';c.textAlign='center';c.textBaseline='middle';
    c.save();c.scale(1,1.88);
    c.font='bold 104px "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "NanumGothic", sans-serif';
    c.fillText('마을방송',s/2,s/3.7,s*.86);
    c.restore();
    c.fillStyle='#efe8d6';
    for(let i=0;i<8;i++)c.fillRect(18+(i*67)%(s-40),i%2?10:s-17,4+i%5,3+i%3);
  },512);
  box(sign,.415,.21,.004,finishMaterial(paint('#ffffff',{map:label}),'enamel',{normalScale:0.45}),0,0,.012);
  for(const sx of [-.185,.185])for(const sy of [-.085,.085])cyl(sign,.010,.010,.008,rust,sx,sy,.015,6).rotation.x=Math.PI/2;
  bevelBox(sign,.22,.038,.018,.003,rust,0,0,-.016,1);

  // Two large spun-zinc megaphone horns on U-yoke brackets with acoustic throat & cable gland
  const horns=[], rings=[], glandPoints=[];
  for(const [n,s] of [['hornA',-1],['hornB',1]]){
    const hx=s*(reference?.585:.32);
    const footY=.063, bellY=reference?(s<0?.328:.303):.227;
    const ry=s<0?-.31:1.43;
    const horn=part(n,cross,hx,footY,0);
    horn.rotation.y=ry;
    bevelBox(horn,.129,.022,.115,.005,rust,0,.010,0,2);
    const trunnion=bellY-footY;
    for(const x of [-.055,.055]){
      rod(horn,[x,.018,0],[x,trunnion,-.018],.014,rust,8);
      cyl(horn,.020,.020,.025,rust,x,trunnion,-.018,8).rotation.z=Math.PI/2;
    }
    const bell=group(horn,'bell',0,trunnion);horn.bell=bell;
    const flare=[
      [.034,-.105],[.064,-.082],[.060,.025],[.076,.098],[.120,.168],
      [.160,.216],[.166,.232],[.154,.234]
    ];
    const body=lathe(bell,flare,zinc,8);
    body.material.side=THREE.DoubleSide;body.rotation.x=Math.PI/2;
    lathe(bell,[[.154,.234],[.108,.165],[.062,.092],[.034,.050]],throat,8).rotation.x=Math.PI/2;
    const driver=cyl(bell,.062,.065,.166,zinc,0,0,-.105,16);driver.rotation.x=Math.PI/2;
    ring(bell,.160,.006,zinc,0,0,.232,8,6);
    cyl(bell,.026,.042,.075,zinc,0,0,.12,14).rotation.x=Math.PI/2;
    ring(bell,.046,.007,paint('#2c2924',{roughness:.85}),0,0,.045,20,8);
    cyl(bell,.030,.030,.025,paint('#3b3730',{roughness:.7}),0,0,.025,16).rotation.x=Math.PI/2;


    // Exact world-in-cross coordinate of the rear cable gland tip so cable plugs right into it
    const bScale=reference?(s<0?1.50:1.34):1.20;
    const sx=reference?(s<0?1.95:1.67):1.48;
    const sy=reference?(s<0?1.84:1.59):1.48;
    const localZ=-.20*bScale;
    cyl(horn,.016,.019,.046*bScale,rust,0,trunnion,localZ+.012*bScale,10).rotation.x=Math.PI/2;
    bell.scale.set(sx,sy,bScale);
    horns.push({bell,sx,sy});
    glandPoints.push([s, hx + localZ*Math.sin(ry), bellY, localZ*Math.cos(ry)]);

    for(let i=0;i<4;i++){
      const g=group(bell,'soundRing'+i);
      const m=paint('#d9c27f',{transparent:true,opacity:0,depthWrite:false});
      ring(g,.159,.005,m,0,0,0,24,6);rings.push([g,m,i]);
    }
  }

  // Power cables: plug cleanly into rear horn glands -> loop over porcelain insulators ->
  // route around the right outer flank of the pole (theta = 1.24..1.35 rad) completely clear of the sign!
  const cables=part('cables',cross);
  const polePt=(yLocal, theta, dr=.010)=>{
    const r=poleRAt(crossY+yLocal)+dr;
    return [r*Math.sin(theta), yLocal, r*Math.cos(theta)];
  };
  for(const [s, gx, gy, gz] of glandPoints){
    const insX=s*.27;
    if(s<0){
      // Left cable passes cleanly behind crossarm/pole above the sign over to the right flank
      wire(cables,[
        [gx, gy, gz],
        [gx, gy-.135, gz*.90],
        [insX, .112, -.02],
        [insX, .105, .048],
        [.10, .06, poleRAt(crossY+.06)+.018],
        polePt(-.06, .95, .016),
        polePt(-.24, 1.22, .012),
        polePt(-.52, 1.24, .012),
        polePt(-.78, 1.24, .012)
      ],.008,'#3a362f',32,8);
    }else{
      wire(cables,[
        [gx, gy, gz],
        [gx*.94, gy-.13, gz-.03],
        [insX, .112, .01],
        [insX, .105, .045],
        polePt(-.04, 1.18, .015),
        polePt(-.24, 1.32, .012),
        polePt(-.52, 1.34, .012),
        polePt(-.78, 1.34, .012)
      ],.008,'#3a362f',28,8);
    }
  }
  // U-clamps mounted directly onto the pole surface holding the two parallel flank cables
  for(const cy of [-.24, -.50, -.74]){
    const yWorld=crossY+cy, theta=1.28, r=poleRAt(yWorld)+.011;
    const clamp=bevelBox(pole,.056,.022,.024,.003,rust,r*Math.sin(theta),yWorld,r*Math.cos(theta),1);
    clamp.rotation.y=theta;
  }

  const beats=[.10,.22,.34,.50];
  return finish(2,(_t,u)=>{
    const kick=beats.reduce((sum,start)=>sum+easeOutCubic(seg(u,start,start+.018))*(1-ease(seg(u,start+.018,start+.11))),0);
    cross.rotation.z=.005*kick;
    for(const {bell,sx,sy} of horns){
      bell.position.z=-.012*kick+.001*ease(seg(u,.04,.08))*(1-ease(seg(u,.08,.10)));
      bell.scale.x=sx*(1+.08*kick);
      bell.scale.y=sy*(1+.08*kick);
    }
    rings.forEach(([g,m,i])=>{
      const q=seg(u,beats[i],beats[i]+.39);
      g.visible=q>0 && q<1;m.opacity=g.visible?.66*(1-q):0;
      if(!g.visible)return;
      g.position.z=.236+q*.50;
      g.scale.setScalar(1+q*1.55);
    });
  });
}
