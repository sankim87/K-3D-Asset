import * as THREE from 'three';
import {finishMaterial} from '../surfaces.js';
import {setup,paint,clothPattern,shell,rod,box,bevelBox,group,wire,cyl,ring,bulb,mesh,wear,wave,seg,easeOutCubic,hop,ease,TAU} from '../workshop.js';

export function createMompe(options={}) {
  const {stage,parts,part,finish}=setup('mompe',options);
  const reference=options.proportions!=='metric';

  const print=clothPattern();
  print.wrapT=print.wrapS=THREE.RepeatWrapping;
  print.repeat.set(1.32,1.32);
  const fabric=finishMaterial(paint('#ffffff',{map:print,side:THREE.DoubleSide,flatShading:false}),'textile',{normalScale:0.35,fade:.05});
  // The inside of the garment sits in its own shade; without this the open waist
  // shows the print as brightly as the outside.
  for(const m of [fabric]){
    m.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n  if(!gl_FrontFacing) diffuseColor.rgb*=.42;');
    };
    m.customProgramCacheKey=()=>'mompe-inner-shade';
  }
  const bandMat=finishMaterial(paint('#cc2257',{side:THREE.DoubleSide,flatShading:false}),'textile',{normalScale:0.42});
  const timber=finishMaterial('#9a7751','timber',{normalScale:0.65,flatShading:true,age:.55,fade:.16});
  const pegWood=finishMaterial('#c49f72','timber',{normalScale:0.40});
  const ropeMat=finishMaterial('#b39a6d','canvas',{normalScale:0.55});
  const rockMat=finishMaterial('#9f937d','stone',{flatShading:true,normalScale:0.65});
  const grassMat=paint('#7e894c',{roughness:.82});

  // Two weathered timber posts with wrapped hemp rope coils, base stones, and grass tufts.
  for(const [suffix,x] of [['L',-.64],['R',.64]]) {
    const post=part('post'+suffix,stage,x);
    const shaft=cyl(post,.072,.088,1.60,timber,0,.80,0,9);
    const bark=shaft.geometry.attributes.position;
    for(let i=0;i<bark.count;i++){
      const x=bark.getX(i),z=bark.getZ(i);
      const irregular=1+.08*Math.sin(4*Math.atan2(z,x)+bark.getY(i)*3);
      bark.setXYZ(i,x*irregular,bark.getY(i),z*irregular);
    }
    shaft.geometry.computeVertexNormals();
    for(let j=0;j<5;j++){
      const a=j*2.4;
      bulb(post,.045,.064,.034,'#6f7a3c',.078*Math.sin(a),.07+j*.073,.078*Math.cos(a),7,4);
    }
    shaft.rotation.z=x*.045;
    wear(shaft,.14);

    // Subtle bark knots & weathered pegs on post sides
    for(const [ky,side,r] of [[.68,1,.018],[1.06,-1,.016]]){
      bulb(post,r*2.1,r*1.8,r*2.0,'#7b5d40',side*.075,ky,.012,10,6);
    }

    // Top 3-loop rope coil + knotted hanging tails
    const topX=-x*.045*0.72;
    for(let i=0;i<3;i++){
      const coil=mesh(post,new THREE.TorusGeometry(.082,.014,10,24),ropeMat,topX,1.46+i*.024,0);
      coil.rotation.x=Math.PI/2 + (i-1)*.04;
    }
    const sgn=Math.sign(x);
    wire(post,[[topX+sgn*.065,1.48,.042],[topX+sgn*.090,1.43,.056],[topX+sgn*.104,1.35,.040]],.0095,ropeMat,10,7);
    wire(post,[[topX+sgn*.055,1.46,.052],[topX+sgn*.075,1.40,.066],[topX+sgn*.084,1.33,.058]],.008,ropeMat,10,7);

    // Base rocks and grass blades
    for(let k=0;k<6;k++){
      const a=k*TAU/6 + (x<0?.2:.8);
      const rad=.092 + (k%2)*.024;
      const stone=bulb(post,.078+(k%3)*.020,.048+(k%2)*.016,.070,rockMat,rad*Math.cos(a),.024,rad*Math.sin(a),7,4);
      stone.rotation.y=a;
    }
    for(let k=0;k<7;k++){
      const a=k*.85 + (x<0?0:1.2);
      const gx=.074*Math.cos(a), gz=.074*Math.sin(a);
      rod(post,[gx,.01,gz],[gx*1.45,.085+(k%3)*.026,gz*1.45],.008,grassMat,5,.001);
    }
  }

  // Sagging twisted clothesline with tiny stray fibers
  const line=part('line',stage,0,1.51);
  const sag=x=>-.133*(1-(x/.67)**2);
  for(const phase of [0,Math.PI]){
    const points=Array.from({length:101},(_,i)=>{
      const x=-.67+1.34*i/100, twist=x*8*TAU+phase;
      return [x,sag(x)+.005*Math.cos(twist),.005*Math.sin(twist)];
    });
    wire(line,points,.006,ropeMat,120,5);
  }
  for(const fx of [-.42,.40]){
    const fy=sag(fx);
    rod(line,[fx,fy,0],[fx-.014,fy-.028,.006],.0024,ropeMat,4,.0006);
    rod(line,[fx,fy,0],[fx+.016,fy-.024,-.005],.0024,ropeMat,4,.0006);
  }

  // Pants root and gathered elastic waistband
  const gripX=reference?.240:.202, gripY=sag(gripX);
  const clothes=part('pants',line,gripX,gripY);
  const waist=group(clothes,'waist',-gripX/(reference?1.34:1),-.002);
  clothes.scale.set(reference?1.34:1,reference?1.36:1,1);
  parts.pants.waist=waist;

  // Elastic casing sewn like a real waistband: the outer fabric runs up, folds
  // over a rounded top edge and comes back down inside, with a stitch line that
  // closes the casing. The waist stays an open oval; only the two clothespins
  // squeeze the front and back layers together where they bite.
  const liningMat=finishMaterial(paint('#f07d9f',{side:THREE.DoubleSide}),'textile',{normalScale:0.25});
  const reverseMat=finishMaterial(paint('#d65a82',{side:THREE.DoubleSide,flatShading:false}),'textile',{normalScale:0.30,fade:.10});
  const stitchMat=paint('#8e1640',{roughness:.9});
  const pinAt=gripX/(reference?1.34:1);
  function tailor(m,depthScale=1){
    const v=m.geometry.attributes.position;
    for(let i=0;i<v.count;i++){
      const x=v.getX(i),y=v.getY(i),z=v.getZ(i);
      const a=Math.atan2(x/.214,z/.090);
      // Shirring from the elastic, shared by every layer so they stay parallel.
      const f=1+.040*Math.cos(a*24)+.010*Math.sin(a*9);
      // Each pin pinches the top of the casing; the middle and sides gape open.
      const bite=Math.exp(-(((Math.abs(x)-pinAt)/.034)**2))*ease((y+.034)/.036);
      const open=1+.10*Math.cos(Math.PI*x/.43)**2;
      v.setXYZ(i,x*f,y+.003*Math.sin(a*12)*ease((y+.02)/.024),z*f*depthScale*open*(1-.80*bite));
    }
    m.geometry.computeVertexNormals();
    return m;
  }
  const casing=tailor(shell(waist,[
    [-.054,.214,.092],
    [-.040,.220,.096],
    [-.022,.218,.094],
    [-.006,.219,.093],
    [.001,.214,.089],
    [.005,.208,.085]
  ],bandMat,48));
  const casingInside=tailor(shell(waist,[
    [.005,.208,.085],
    [.001,.203,.081],
    [-.024,.200,.079],
    [-.050,.198,.078]
  ],reverseMat,48));
  // Topstitching that closes the elastic casing, just above its lower edge.
  const stitch=tailor(shell(waist,[[-.043,.2235,.0975],[-.039,.2235,.0975]],stitchMat,48));

  // One body from the waist to the crotch (rise), then two gathered balloon
  // legs. Each leg owns half of the rise: its inner half is squared off into a
  // flat wall on the centre seam, so the two halves read as a single front panel
  // until the crotch, where the walls peel apart into the inseam.
  const chains=[],skins=[],length=.89,segments=6,sides=28,crotch=.40;
  const smoothMax=(p,q,k)=>(p+q+Math.sqrt((p-q)*(p-q)+k*k))/2;
  function profile(t){
    const gather=ease((t-.84)/.16);
    const outer=.204+.128*ease(t/.80)-.058*gather;
    const inner=-.004+.072*ease((t-crotch)/.48)+.064*gather;
    const depth=(.090+.040*Math.sin(Math.PI*Math.min(1,t/.86)**.9))*(1-.46*gather);
    return {outer,inner,depth,gather,square:1-ease((t-crotch+.06)/.30)};
  }
  const cuffProfile=profile(1),cuffCenter=(cuffProfile.outer+cuffProfile.inner)/2;
  for(const [side,sign] of [['L',-1],['R',1]]){
    const chain=[],panels=[];let parent=waist;
    function ringPoint(t,a){
      const {outer,inner,depth,gather,square}=profile(t);
      // Work in leg-local space where +sin always points away from the centre seam.
      const sin=sign*Math.sin(a), cos=Math.cos(a), out=sin>0;
      // Vertical elastic folds at the waist and cuff, a few soft drapes between.
      const drape=Math.cos(7*a+2.0*t+sign*.6);
      const pleat=(.10*(1-ease(t/.26))+.12*gather+.035)*drape*(out?1:.5);
      const cx=(outer+inner)/2, rx=(outer-inner)/2;
      // The inner half squares off (p<1) so its front stays full depth up to the seam.
      const p=out?1:.28+.72*(1-square);
      const sx=Math.sign(sin)*Math.abs(sin)**p, sz=Math.sign(cos)*Math.abs(cos)**(out?1:p);
      let x=cx+rx*sx*(1+pleat*.35);
      if(!out)x=-smoothMax(-x,-inner,.010*(1-square)+.002);
      let z=depth*sz*(1+pleat*.5);
      const hem=.008*Math.sin(6*a+t*7+sign)*Math.sin(Math.PI*t);
      let y=-.044-length*t+hem;
      // Above the crotch the inner wall would split the waist opening in two.
      // Fold it down onto the inside of the front and back panels instead, so it
      // meets its twin only along the crotch seam, as the sewn panels do.
      const wall=out?0:Math.max(0,1-Math.abs(cos)/.5);
      if(wall>0&&t<crotch){
        const blend=Math.min(1,(crotch-t)/.08);
        y+=(-.044-length*crotch-y)*Math.min(1,wall/.45)*blend;
        const sunk=Math.sign(cos)*.9*depth*(1-Math.max(0,(wall-.45)/.55));
        z+=(sunk-z)*blend;
      }
      return [sign*x,y,z];
    }
    for(let i=0;i<segments;i++){
      const centerX=sign*.150;
      const g=group(parent,'leg'+side+i,i?0:centerX,i?-length/segments:-.044,0);
      const pos=[],uv=[],ind=[];
      for(let row=0;row<4;row++){
        const t=(i+row/3)/segments;
        for(let j=0;j<=sides;j++){
          const a=Math.PI+j*TAU/sides,[x,y,z]=ringPoint(t,a);
          pos.push(x-centerX,y+.044+i*length/segments,z);
          uv.push(.5+x/.52+.035*Math.sin(2*a), 1.0+y/.56);
          if(row&&j){
            const end=row*(sides+1)+j;
            ind.push(end-sides-2,end,end-sides-1,end-sides-2,end-1,end);
          }
        }
      }
      const geo=new THREE.BufferGeometry();
      geo.setIndex(ind);
      geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
      geo.computeVertexNormals();
      const panel=mesh(g,geo,fabric);
      panels.push(panel);
      panel.frustumCulled=false;
      if(i===segments-1){
        const cuff=shell(g,[
          [0,.078,.054],
          [-.025,.082,.057],
          [-.050,.078,.054]
        ],bandMat,48);
        cuff.position.set(sign*cuffCenter-centerX,-length/segments+.018,0);
        const cp=cuff.geometry.attributes.position;
        for(let n=0;n<cp.count;n++){
          const ca=Math.atan2(cp.getX(n),cp.getZ(n));
          const cf=1+.055*Math.cos(ca*22);
          cp.setXYZ(n,cp.getX(n)*cf,cp.getY(n),cp.getZ(n)*cf);
        }
        cuff.geometry.computeVertexNormals();
        // Inner ankle cuff cotton lining & stitched seam lip sealed seamlessly to leg end
        const innerCuff=cyl(g,.071,.067,.030,liningMat,sign*cuffCenter-centerX,-length/segments+.002,0,20);
        innerCuff.scale.z=.70;
      }
      chain.push(g);
      parent=g;
    }
    clothes['leg'+side]=chain;
    chains.push(chain);
    skins.push(panels);
  }

  // Wooden clothespins with beveled jaws, gripping notches, and coiled steel wire spring
  const leftJaws=[];
  for(const [k,x] of [['L',-gripX],['R',gripX]]){
    const peg=part('pin'+k,line,x,gripY,0);
    for(const z of [-.009,.009]){
      const hinge=group(peg,'jaw',0,.026,0);
      if(k==='L')leftJaws.push(hinge);
      const jaw=bevelBox(hinge,.030,.122,.016,.003,pegWood,0,-.001,z,2);
      jaw.rotation.x=z*7.5;
      box(hinge,.026,.016,.004,'#8f6e49',0,-.042,z*.45);
    }
    const spring=cyl(peg,.012,.012,.036,'#7a7368',0,.026,.002,14);
    spring.rotation.z=Math.PI/2;
    for(const sx of [-.017,.017]){
      ring(peg,.012,.0025,'#635d53',sx,.026,.002,16,6).rotation.y=Math.PI/2;
      wire(peg,[[sx,.034,.008],[sx,.016,.014],[sx,-.002,.010]],.0022,'#635d53',8,5);
    }
  }

  function gustAt(u){
    return easeOutCubic(seg(u,.12,.32))*(1-ease(seg(u,.40,.64)));
  }
  const bends=[.16,.22,.28,.32,.35,.38];
  const anchors=skins.map(panels=>panels[0].geometry.attributes.position.array.slice(0,3*(sides+1)));
  return finish(2.5,(t,u,active,idleWeight)=>{
    const gust=gustAt(u)-.07*hop(seg(u,0,.12)), release=easeOutCubic(seg(u,.24,.34))*(1-ease(seg(u,.60,.83)));
    const breeze=idleWeight*Math.min(1,t*3);
    line.rotation.x=.12*gust+.020*breeze*wave(t,.58);
    clothes.rotation.z=.49*release;
    chains.forEach((chain,k)=>chain.forEach((g,i)=>{
      const local=u-.06*i;
      const gust=gustAt(local)-.07*hop(seg(local,0,.12));
      g.rotation.x=bends[i]*gust+(.05+.04*i)*gust*wave(u*2.5-i*.09,3)
        +.018*breeze*wave(t-i*.12+k*.7,.57);
    }));
    const seam=new THREE.Vector3();
    skins.forEach((panels,k)=>{
      const top=panels[0].geometry.attributes.position;
      const inverse=chains[k][0].quaternion.clone().invert();
      for(let v=0;v<=sides;v++){
        seam.fromArray(anchors[k],3*v).applyQuaternion(inverse);
        top.setXYZ(v,seam.x,seam.y,seam.z);
      }
      for(let j=0;j<panels.length-1;j++){
      const dest=panels[j].geometry.attributes.position,src=panels[j+1].geometry.attributes.position;
      const joint=chains[k][j+1];joint.updateMatrix();
      for(let v=0;v<=sides;v++){
        seam.fromBufferAttribute(src,v).applyMatrix4(joint.matrix);
        dest.setXYZ(3*(sides+1)+v,seam.x,seam.y,seam.z);
      }
      dest.needsUpdate=true;panels[j].geometry.computeVertexNormals();
      panels[j].geometry.computeBoundingSphere();
    }});
    parts.pinL.position.y=gripY+.06*release;
    parts.pinL.rotation.z=.60*release;
    const snap=.10*hop(seg(u,.83,.862));
    parts.pinL.scale.set(1+snap/2,1-snap,1+snap/2);
    leftJaws.forEach((jaw,i)=>jaw.rotation.x=(i?1:-1)*.35*release);
  });
}
