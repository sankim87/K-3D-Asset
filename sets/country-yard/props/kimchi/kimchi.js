import * as THREE from 'three';
import {seasonedLeaf, finishMaterial} from '../surfaces.js';
import {setup,group,paint,texture,bulb,bevelBox,cyl,rod,mesh,pulse,wave,TAU} from '../workshop.js';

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
  const {stage,parts,part,finish}=setup('kimchi',options);
  const core=part('core',stage,0,.076), leaves=parts.leaves=[];
  if(options.proportions!=='metric')core.scale.set(1,1.03,1.02);

  const stemMat=paint('#efe3bd',{roughness:.40});
  const heartMat=paint('#f5e59c',{roughness:.34,side:THREE.DoubleSide});
  const chiliMat=new THREE.MeshPhysicalMaterial({color:'#a61b0a',roughness:.17,clearcoat:.86,clearcoatRoughness:.14});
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
  function buildLayer(prefix, count, lenBase, radScale, phase, matPool, stuffingDensity, targetList, tipCurlIn=0) {
    for(let k=0;k<count;k++){
      const leaf=group(core,prefix+k,.015,0,0);
      targetList.push(leaf);
      const a=k*TAU/count+phase, len=lenBase+.014*Math.sin(k*7.3);
      const pos=[], idx=[], uv=[];
      function surface(t,h){
        const arch=Math.sin(t*Math.PI*.80)+.10*Math.pow(t,2.0);
        const radius=(.026+.046*arch)*radScale*(1-tipCurlIn*Math.pow(t,3));
        const th=a+h*(.54+.44*Math.sin(t*2.1))+.20*Math.sin(t*3.0+k)*t;
        const amp=radScale<0.9 ? 0.55 : 1.0;
        const curl=((.0014+.0075*t*t)*Math.sin(t*22+k*1.3+h*4.0)*Math.pow(Math.abs(h),1.3)+.0018*Math.sin(h*9+t*14+k))*amp;
        return [
          len*t-.010*Math.pow(Math.abs(h),2)+.006*Math.cos(h*6+k)*t*t,
          (radius+curl)*Math.cos(th)+.003*Math.sin(t*5+k),
          (radius+curl)*Math.sin(th)
        ];
      }
      const rows=16, cols=8;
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

  // Layer 3 (Outer seasoned leaves): 10 rich seasoned leaves keeping the outer silhouette identical at rest
  buildLayer('leaf',10,.314,1.07,0,leafMats,4,leaves,0);

  // Exterior seasoning bits, crisp radish sticks & scallions + subtle sauce oil rim tucked tightly under base
  const bits=part('seasoningBits',core);
  for(let i=0;i<24;i++){
    const a=i*2.38, t=.22+.64*((i*13)%23)/23, r=.028+.045*Math.sin(t*Math.PI*.86)-.010*t*t;
    const y=r*Math.cos(a), z=r*Math.sin(a);
    if(i%4===0) rod(bits,[t*.31+.016,y,z],[t*.31+.038,y+.004,z+.005],.0034,scallionMat,6);
    else if(i%4===2){
      const st=bevelBox(bits,.034,.0055,.0065,.0012,radishMat,t*.31+.026,y*1.01,z*1.01,1);
      st.rotation.y=-a*.25;st.rotation.z=.15*Math.cos(a);
    }
    else bulb(bits,.0065,.0045,.0055,chiliMat,t*.31+.020,y*1.02,z*1.02,6,4);
  }
  for(let i=0;i<5;i++){
    const px=.09+i*.042, pz=(i%2?1:-1)*(.020+(i%2)*.012);
    bulb(bits,.022,.0025,.018,chiliMat,px,-.071,pz,10,4);
  }

  // 14 ballistic chili paste & pepper droplets launched tangentially with gravity + ground flatten
  const flecks=Array.from({length:14},(_,i)=>{
    const g=group(bits,'flake'+i);
    bulb(g,.0085,.0045,.007,chiliMat,0,0,0,7,4);
    return g;
  });

  return finish(1.6,(t,u,active)=>{
    // Physics-style inertial windup, centrifugal swipe, and damped spring settling
    const wind=pulse(u,0,.28);
    const swipe=pulse(u,.16,.76);
    const settle=u>.48 ? Math.exp(-5.5*(u-.48))*Math.sin(24*(u-.48)) : 0;
    stage.rotation.y=-.58*wind + 1.82*swipe + .20*settle;

    // Staggered centrifugal leaf opening with damped spring rebound and strict non-interpenetration
    const openEnv=Math.max(0, pulse(u,.18,.68) + .12*Math.max(0,settle));
    const fanOuter=.56*openEnv;
    const fanMid=.36*Math.max(0, pulse(u,.21,.71) + .09*Math.max(0,settle));
    const fanHeart=.18*Math.max(0, pulse(u,.24,.73) + .05*Math.max(0,settle));
    const fanBud=.07*Math.max(0, pulse(u,.26,.75));

    // Keep bottom opened leaves strictly above ground (zero ground penetration)
    core.position.y=.082 + .27*fanOuter;

    leaves.forEach((g,i)=>{
      const a=i*TAU/10, spr=.016*wave(t+i*.12,1)+fanOuter;
      g.rotation.z=spr*Math.cos(a);g.rotation.y=-spr*Math.sin(a);
    });
    midLeaves.forEach((g,i)=>{
      const a=i*TAU/9+.18, spr=.011*wave(t+i*.14,1)+fanMid;
      g.rotation.z=spr*Math.cos(a);g.rotation.y=-spr*Math.sin(a);
    });
    heartLeaves.forEach((g,i)=>{
      const a=i*TAU/7+.24, spr=.006*wave(t+i*.16,1)+fanHeart;
      g.rotation.z=spr*Math.cos(a);g.rotation.y=-spr*Math.sin(a);
    });
    budLeaves.forEach((g,i)=>{
      const a=i*TAU/5+.40, spr=.003*wave(t+i*.18,1)+fanBud;
      g.rotation.z=spr*Math.cos(a);g.rotation.y=-spr*Math.sin(a);
    });

    // Ballistic droplets: parabolic gravity arc + floor collision splat
    flecks.forEach((g,i)=>{
      const q=(u-.32-(i%7)*.018)/.55;
      g.visible=active && q>0 && q<1;
      if(g.visible){
        const vx=.16+(i%4)*.055, vy=.24+(i%3)*.06, vz=(i-6.5)*.032;
        const yRaw=.04 + vy*q - .46*q*q;
        const floorY=-core.position.y+.004;
        const landed=yRaw<=floorY;
        g.position.set(.20+vx*q, Math.max(floorY, yRaw), vz*q);
        if(landed) g.scale.set(1.35,.32,1.35);
        else g.scale.setScalar(1.0-.35*q);
      }
    });
  });
}
