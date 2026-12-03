import * as THREE from 'three';
import {seasonedLeaf, finishMaterial} from '../surfaces.js';
import {setup,group,paint,texture,bulb,bevelBox,cyl,rod,mesh,ease,easeOutCubic,spring,seg,TAU} from '../workshop.js';

// Procedural 512px butter-yellow to ivory inner cabbage leaf texture with chili paste in folds.
function createInnerLeafMat(seed, yellowBias=1.0) {
  const N=512, c=document.createElement('canvas'); c.width=c.height=N;
  const ctx=c.getContext('2d'), img=ctx.createImageData(N,N), d=img.data;
  const clamp01=x=>Math.max(0,Math.min(1,x));
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const t=y/(N-1), h=x/(N-1)*2-1;
    const wave1=Math.sin(t*18+h*5+seed)*.5+.5;
    const rib=clamp01(1-Math.abs(h)/(.66-.36*t));
    const paste=clamp01((t-.16)*1.5)*clamp01(Math.abs(h)*1.35+.24*wave1-.36)*1.45;
    const edgeYellow=clamp01((t-.35)*2.0)*(1-rib*.62);
    const r0=245-10*edgeYellow+5*rib, g0=234-14*edgeYellow*yellowBias+8*rib, b0=182-72*edgeYellow*yellowBias+30*rib;
    const pr=156+32*wave1, pg=24+16*wave1, pb=10;
    const k=Math.min(.90, paste*(.95-.25*yellowBias));
    const fold=1-.15*Math.pow(Math.sin(h*15+t*10+seed)*.5+.5, 4);
    const i=4*(y*N+x);
    d[i]=Math.min(255,(r0*(1-k)+pr*k)*fold);
    d[i+1]=Math.min(255,(g0*(1-k)+pg*k)*fold);
    d[i+2]=Math.min(255,(b0*(1-k)+pb*k)*fold);
    d[i+3]=255;
  }
  ctx.putImageData(img,0,0);
  const src=new THREE.CanvasTexture(c);
  src.colorSpace=THREE.SRGBColorSpace;
  const mat=finishMaterial(new THREE.MeshStandardMaterial({map:src,side:THREE.DoubleSide,flatShading:false}),'cabbage',{
    clearcoat:0.55, clearcoatRoughness:0.22, normalScale:0.52
  });
  src.dispose();
  return mat;
}

export function createKimchi(options={}) {
  const {root,stage,parts,part,finish}=setup('kimchi',options);
  const core=part('core',stage,0,.029), leaves=parts.leaves=[];
  if(options.proportions!=='metric')core.scale.set(1,1.03,1.02);

  const stemMat=paint('#efe3bd',{roughness:.40});
  const heartMat=paint('#f5e59c',{roughness:.34,side:THREE.DoubleSide});
  const chiliMat=new THREE.MeshPhysicalMaterial({color:'#a61b0a',roughness:.45,clearcoat:.35,clearcoatRoughness:.14});
  const radishMat=new THREE.MeshPhysicalMaterial({color:'#eab082',roughness:.28,clearcoat:.55});
  const scallionMat=new THREE.MeshPhysicalMaterial({color:'#43642a',roughness:.34,clearcoat:.42});
  const garlicMat=paint('#f2e6c8',{roughness:.45});
  const sesameMat=paint('#e6cfa0',{roughness:.50});

  // Firm tapered inner stem core inside the cabbage head + snug cut base
  const innerCore=group(core,'innerCore',.015,0,0);
  const coreCone=cyl(innerCore,.011,.034,.16,stemMat,.085,0,0,18);
  coreCone.rotation.z=-Math.PI/2;
  bulb(innerCore,.135,.046,.048,heartMat,.125,0,0,18,10);
  bulb(core,.052,.056,.058,'#dfd0ac',.027,0,0,18,10);
  const cut=bulb(core,.012,.049,.051,'#cbb58b',.007,0,0,18,8);
  cut.rotation.x=.18;

  // High-res organic fibrous cross-section of the cut cabbage core
  const crossSection=texture((c,n)=>{
    const s=n/256;
    c.fillStyle='#cba66f';c.fillRect(0,0,n,n);
    for(let j=0;j<10;j++){
      c.beginPath();
      for(let k=0;k<=80;k++){
        const a=k*TAU/80, r=n*(.10+j*.038+.014*Math.sin(5*a+j)+.008*Math.sin(11*a));
        const x=n*.5+r*Math.cos(a), y=n*.5+r*Math.sin(a);
        if(k)c.lineTo(x,y);else c.moveTo(x,y);
      }
      c.strokeStyle=j%3?'rgba(155,104,54,.48)':'rgba(242,218,168,.84)';
      c.lineWidth=(1.8+j%3)*s;c.stroke();
    }
    for(let j=0;j<2400;j++){
      const x=((j*197)%2411)/2411*n, y=((j*603+j*j*19)%2411)/2411*n;
      c.fillStyle=j%4?'rgba(242,214,158,.45)':'rgba(128,84,38,.42)';
      c.fillRect(x,y,1.5*s,2*s);
    }
  },512);
  const stemFace=mesh(core,new THREE.CircleGeometry(1,24),paint('#ffffff',{map:crossSection}),.0012,0,0);
  stemFace.rotation.y=-Math.PI/2;stemFace.scale.set(.025,.024,1);

  const budLeafMat=createInnerLeafMat(1, 1.15);
  const innerLeafMats=[createInnerLeafMat(3, 0.95), createInnerLeafMat(9, 0.85)];
  const leafMats=[seasonedLeaf(7), seasonedLeaf(11), seasonedLeaf(15)];

  // Helper to build a ruffled concentric cabbage leaf layer + flush crescent kimchi stuffing
  const movingLeaves=[], emitters=[];
  function buildLayer(prefix, count, lenBase, radScale, phase, matPool, stuffingDensity, targetList, tipCurlIn=0) {
    for(let k=0;k<count;k++){
      const leaf=group(core,prefix+k,.015,0,0);
      targetList.push(leaf);
      const a=k*TAU/count+phase, outer=prefix==='leaf';
      const len=lenBase+(outer?.033:.020)*Math.sin(k*7.3)+.008*Math.cos(k*2.1);
      movingLeaves.push({leaf,a,spread:radScale*.45});
      const pos=[], idx=[], uv=[];
      function surface(t,h){
        const arch=Math.sin(t*Math.PI*.86);
        const flare=outer?ease((t-.67)/.33):0;
        const rib=.004*Math.max(0,1-Math.abs(h)/.18);
        const radius=rib+.021*flare+(.023+.062*arch)*radScale*(1-tipCurlIn*t**3);
        const th=a+h*(.52+.47*Math.sin(t*2.1))+.22*Math.sin(t*4.4+k)*t;
        const edge=Math.abs(h)**1.3;
        const fold=(.002+.018*t*t)*Math.sin(t*19+k*1.9+h*4.5)*edge;
        const curl=fold*(outer?1:.47)+.0025*Math.sin(h*9+t*14+k);
        const scallop=outer?(.006+.009*flare)*Math.cos(h*10+k*1.4)*t**2:0;
        return [
          len*t-.014*edge+scallop,
          Math.max(-.027,(radius+curl)*Math.cos(th)+.048*arch+.004*Math.sin(t*5+k)),
          (radius+curl)*Math.sin(th)
        ];
      }
      if(outer && Math.cos(a)>-.3)emitters.push({leaf,point:new THREE.Vector3(...surface(.80,.38))});
      const rows=16, cols=10;
      for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
        const t=i/rows, h=(j-cols/2)/(cols/2);
        pos.push(...surface(t,h));uv.push(j/cols,1-t);
        if(i&&j){const b=i*(cols+1)+j;idx.push(b-cols-2,b-cols-1,b,b-cols-2,b,b-1);}
      }
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
      geo.setIndex(idx);
      geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      geo.computeVertexNormals();
      mesh(leaf,geo,matPool[k%matPool.length]);

      // The paste and vegetable strips on the outside follow the moving leaf.
      if(outer && Math.cos(a)>.25){
        for(const [t,h,material] of [[.43,-.33,radishMat],[.65,.44,scallionMat],[.74,-.39,radishMat]]){
          const p=surface(t,h), q=surface(t+.085,h*.76);
          p[1]+=.002; q[1]+=.002;
          rod(leaf,p,q,material===scallionMat?.0027:.0023,material,5,.0014);
        }
      }

      // Flush crescent-shaped kimchi stuffing cushions, beveled radish sticks, scallions, garlic & sesame
      for(let s=0;s<stuffingDensity;s++){
        const ts=.26+(s/Math.max(1,stuffingDensity))*.56;
        const hs=(s%2?1:-1)*(.12+(s%3)*.17);
        const p0=surface(ts,hs), p1=surface(Math.min(.95,ts+.13),hs*.72);
        const pad=bulb(leaf,.048,.011,.024,chiliMat,(p0[0]+p1[0])*.5,p0[1]*.89,p0[2]*.89,7,5);
        pad.rotation.x=a;
        if(s%2===0){
          const dx=p1[0]-p0[0], dy=(p1[1]-p0[1])*.90, dz=(p1[2]-p0[2])*.90;
          const stick=bevelBox(leaf,Math.hypot(dx,dy,dz),.005,.006,.001,radishMat,(p0[0]+p1[0])*.5,p0[1]*.90,p0[2]*.90,1);
          stick.rotation.z=Math.atan2(dy,dx);stick.rotation.y=-Math.atan2(dz,dx);
        } else {
          rod(leaf,[p0[0],p0[1]*.89,p0[2]*.89],[p0[0]+.022,p0[1]*.89,p0[2]*.89],.0034,scallionMat,6);
          bulb(leaf,.0048,.0036,.0045,garlicMat,p0[0]+.009,p0[1]*.88,p0[2]*.88,5,3);
        }
        bulb(leaf,.0028,.0018,.0026,sesameMat,p1[0],p1[1]*.89,p1[2]*.89,4,3);
      }
    }
  }

  // Layer 0 (Innermost bud): 5 tender butter-yellow leaves curving gently inward around stem core
  const budLeaves=parts.budLeaves=[];
  buildLayer('budLeaf',5,.175,.34,.40,[budLeafMat],1,budLeaves,0.25);

  // Layer 1 (Inner heart): 7 pale yellow-ivory leaves
  const heartLeaves=parts.heartLeaves=[];
  buildLayer('heartLeaf',7,.238,.56,.24,innerLeafMats,2,heartLeaves,0.12);

  // Layer 2 (Mid layers): 9 ruffled leaves generously packed with radish & chili stuffing
  const midLeaves=parts.midLeaves=[];
  buildLayer('midLeaf',9,.278,.74,.18,innerLeafMats,4,midLeaves,0.06);

  // Layer 3 (Outer seasoned leaves): 10 seasoned leaves with a flared tip and raised central rib
  buildLayer('leaf',10,.314,1.13,0,leafMats,4,leaves,.13);

  // Exterior seasoning bits, crisp radish sticks & scallions + subtle sauce oil rim tucked tightly under base
  const bits=part('seasoningBits',core);
  for(let i=0;i<24;i++){
    const a=i*2.38, t=.22+.64*((i*13)%23)/23, r=.028+.045*Math.sin(t*Math.PI*.86)-.010*t*t;
    const y=Math.max(-.020,.040*Math.sin(Math.PI*t*.88)+r*Math.cos(a)), z=r*Math.sin(a);
    if(i%4===0) rod(bits,[t*.31+.016,y,z],[t*.31+.038,y+.004,z+.005],.0034,scallionMat,6);
    else if(i%4===2){
      const st=bevelBox(bits,.034,.0055,.0065,.0012,radishMat,t*.31+.026,y*1.01,z*1.01,1);
      st.rotation.y=-a*.25;st.rotation.z=.15*Math.cos(a);
    }
    else bulb(bits,.0065,.0045,.0055,chiliMat,t*.31+.020,y*1.02,z*1.02,6,4);
  }
  const juice=paint('#702d15',{roughness:.72,transparent:true,opacity:.51,depthWrite:false});
  for(const [x,z,r] of [[.046,.041,.025],[.078,-.049,.034],[.020,-.012,.025]]){
    const puddle=cyl(stage,r,r,.002,juice,x,.001,z,18);
    const rim=puddle.geometry.attributes.position;
    for(let i=0;i<rim.count;i++){
      const x=rim.getX(i),z=rim.getZ(i),a=Math.atan2(z,x);
      const edge=.93+.12*Math.cos(3*a+r*90)+.05*Math.sin(5*a);
      rim.setXYZ(i,x*edge,rim.getY(i),z*edge);
    }
    puddle.geometry.computeVertexNormals();
    puddle.scale.z=.70;
  }

  const seconds=1.6, gravity=9.8;
  function swing(u){
    if(u<.15)return -.30*ease(seg(u,0,.15));
    if(u<.55)return -.30+1.90*easeOutCubic(seg(u,.15,.55));
    const q=seg(u,.55,.95);
    return 1.60*spring(q,3,5)*(1-ease(q));
  }
  function poseLeaves(u){
    core.rotation.y=swing(u);
    const open=easeOutCubic(seg(u,.16,.54))*(1-ease(seg(u,.54,.90)));
    for(const {leaf,a,spread} of movingLeaves){
      const up=Math.cos(a), sideways=Math.sin(a);
      const angle=open*spread*(up<0?.2:1);
      leaf.rotation.z=angle*Math.max(0,up);
      leaf.rotation.y=-angle*(up<0 && Math.abs(sideways)<.25?.35:sideways);
    }
  }

  // These groups live in the prop's floor space. Each trajectory is baked at
  // release, including both the yaw of the core and the opening of its leaf.
  const flecks=Array.from({length:14},(_,i)=>{
    const g=group(stage,'flake'+i,0,.003,0), material=chiliMat.clone();
    material.transparent=true;material.depthWrite=false;
    bulb(g,.0085,.0045,.007,material,0,0,0,7,4);
    g.visible=false;
    return {g,material,onset:.21+i*.009,fadeEnd:.90+i*.0036};
  });
  const api=finish(seconds,(_t,u)=>{
    poseLeaves(u);
    for(const drop of flecks){
      const {g,material,onset,fadeEnd,origin,velocity,impact,rebound}=drop;
      g.visible=!!origin && u>=onset && u<fadeEnd;
      material.opacity=g.visible?1-ease(seg(u,.85,fadeEnd)):0;
      if(!g.visible)continue;
      const time=(u-onset)*seconds, after=Math.max(0,time-impact);
      const rolling=Math.min(after,2*rebound/gravity);
      const flight=Math.min(time,impact);
      const travelled=flight+.28*rolling;
      g.position.copy(origin).addScaledVector(velocity,travelled);
      const settled=after>0 && rolling>=2*rebound/gravity;
      const squash=settled?1:0;
      g.scale.set(1+.35*squash,1-.68*squash,1+.35*squash);
      g.position.y=after>0?.00225*g.scale.y+rebound*rolling-.5*gravity*rolling**2:
        origin.y+velocity.y*time-.5*gravity*time**2;
    }
  });
  flecks.forEach((drop,i)=>{
    const {point,leaf}=emitters[i%emitters.length];
    function sample(u){
      poseLeaves(u);root.updateMatrixWorld(true);
      return stage.worldToLocal(point.clone().applyMatrix4(leaf.matrixWorld));
    }
    const dt=.0001;
    drop.origin=sample(drop.onset);
    drop.velocity=sample(drop.onset+dt).sub(drop.origin).divideScalar(dt*seconds);
    drop.velocity.y+=.56+.08*(i%4);
    const vy=drop.velocity.y;
    drop.impact=(vy+Math.sqrt(vy*vy+2*gravity*(drop.origin.y-.00225)))/gravity;
    drop.rebound=.28*(gravity*drop.impact-vy);
  });
  api.update(0);
  return api;
}
