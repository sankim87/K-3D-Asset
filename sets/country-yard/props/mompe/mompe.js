import * as THREE from 'three';
import {finishMaterial} from '../surfaces.js';
import {setup,paint,clothPattern,shell,rod,box,bevelBox,group,wire,cyl,ring,bulb,mesh,wear,wave,pulse,ease,TAU} from '../workshop.js';

export function createMompe(options={}) {
  const {stage,parts,part,finish}=setup('mompe',options);
  const reference=options.proportions!=='metric';

  const print=clothPattern();
  print.wrapT=print.wrapS=THREE.RepeatWrapping;
  print.repeat.set(1.45,1.45);
  const fabric=finishMaterial(paint('#ffffff',{map:print,side:THREE.DoubleSide,flatShading:false}),'textile',{normalScale:0.35});
  const bandMat=finishMaterial(paint('#b83e64',{side:THREE.DoubleSide,flatShading:false}),'textile',{normalScale:0.42});
  const timber=finishMaterial('#9a7751','timber',{normalScale:0.65});
  const pegWood=finishMaterial('#c49f72','timber',{normalScale:0.40});
  const ropeMat=finishMaterial('#b39a6d','canvas',{normalScale:0.55});
  const rockMat=finishMaterial('#9f937d','stone',{flatShading:true,normalScale:0.65});
  const grassMat=paint('#7e894c',{roughness:.82});

  // Two weathered timber posts with wrapped hemp rope coils, base stones, and grass tufts.
  for(const [suffix,x] of [['L',-.64],['R',.64]]) {
    const post=part('post'+suffix,stage,x);
    const shaft=cyl(post,.072,.088,1.60,timber,0,.80,0,16);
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
  wire(line,[[-.67,0,0],[-.33,-.132,0],[0,-.172,0],[.33,-.132,0],[.67,0,0]],.011,ropeMat,32,10);
  for(const fx of [-.42,.40]){
    const fy=-.172*(1-(fx/.67)**2);
    rod(line,[fx,fy,0],[fx-.014,fy-.028,.006],.0024,ropeMat,4,.0006);
    rod(line,[fx,fy,0],[fx+.016,fy-.024,-.005],.0024,ropeMat,4,.0006);
  }

  // Pants root and gathered elastic waistband
  const clothes=part('pants',stage,reference?.295:.220,1.365);
  const waist=group(clothes,'waist',-.220);
  clothes.scale.set(reference?1.34:1,reference?1.36:1,1);
  parts.pants.waist=waist;

  const bandMesh=shell(waist,[
    [-.052,.250,.086],
    [-.038,.258,.092],
    [-.022,.254,.088],
    [-.006,.260,.091],
    [.004,.248,.084]
  ],bandMat,40);
  // Inner cotton waistband lining ring visible when wind lifts the pants
  const liningMat=finishMaterial(paint('#e3a7b9',{side:THREE.DoubleSide}),'textile',{normalScale:0.25});
  shell(waist,[[-.048,.230,.076],[-.002,.236,.078]],liningMat,32);
  const bp=bandMesh.geometry.attributes.position;
  for(let i=0;i<bp.count;i++){
    const a=Math.atan2(bp.getX(i)/.248,bp.getZ(i)/.090);
    const f=1+.042*Math.cos(a*24)+.012*Math.sin(a*9);
    bp.setXYZ(i,bp.getX(i)*f,bp.getY(i)+.004*Math.sin(a*12),bp.getZ(i)*f);
  }
  bandMesh.geometry.computeVertexNormals();

  // Smooth, voluminous A-line/balloon legs matching reference silhouette
  const chains=[],skins=[],length=.89,segments=6,sides=28;
  for(const [side,sign] of [['L',-1],['R',1]]){
    const chain=[],panels=[];let parent=waist;
    function ringPoint(t,a){
      // Keep top 28% joined cleanly at center crotch seam before separating cleanly into left/right legs
      const split=ease((t-.14)/.42);
      const gather=ease((t-.78)/.22);
      const bell=Math.sin(Math.PI*Math.pow(t,.92));
      const rad=.118 + .014*bell - .044*gather;
      const half=.114 + .042*split + .014*Math.sin(t*2.4);
      const sin=Math.sin(a), cos=Math.cos(a);
      const drape=Math.cos(7*a+2.0*t+sign*.6);
      const pleat=(.018*(1-ease(t/.30)) + .018*gather + .010)*drape + .006*Math.cos(4*a-5*t);
      const innerOver=sign>0 ? .248*(sin+.86)/1.86 - .015 : .248*(sin-.86)/1.86 + .015;
      const atLeg=sign*half + sin*(rad+pleat);
      const x=innerOver*(1-split) + atLeg*split;
      const z=cos*(.088 + .026*bell + pleat*(.5+.5*split))*(1-.36*gather);
      const hem=(.008*Math.sin(6*a+t*7+sign)*Math.sin(Math.PI*t));
      return [x,-.044-length*t+hem,z];
    }
    for(let i=0;i<segments;i++){
      const centerX=sign*.138;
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
          [0,.064,.052],
          [-.016,.069,.056],
          [-.034,.065,.052]
        ],bandMat,24);
        cuff.position.set(sign*.018,-length/segments+.018,0);
        const cp=cuff.geometry.attributes.position;
        for(let n=0;n<cp.count;n++){
          const ca=Math.atan2(cp.getX(n),cp.getZ(n));
          const cf=1+.055*Math.cos(ca*18);
          cp.setXYZ(n,cp.getX(n)*cf,cp.getY(n),cp.getZ(n)*cf);
        }
        cuff.geometry.computeVertexNormals();
        // Inner ankle cuff cotton lining & stitched seam lip sealed seamlessly to leg end
        const innerCuff=cyl(g,.060,.056,.030,liningMat,sign*.018,-length/segments+.002,0,20);
        innerCuff.scale.z=.78;
      }
      chain.push(g);
      parent=g;
    }
    clothes['leg'+side]=chain;
    chains.push(chain);
    skins.push(panels);
  }

  // Wooden clothespins with beveled jaws, gripping notches, and coiled steel wire spring
  for(const [k,x] of [['L',-.235],['R',.235]]){
    const peg=part('pin'+k,stage,x*(reference?1.02:.86),1.395,.012);
    for(const z of [-.009,.009]){
      const jaw=bevelBox(peg,.030,.122,.016,.003,pegWood,0,.025,z,2);
      jaw.rotation.x=z*7.5;
      box(peg,.026,.016,.004,'#8f6e49',0,-.016,z*.45);
    }
    const spring=cyl(peg,.012,.012,.036,'#7a7368',0,.026,.002,14);
    spring.rotation.z=Math.PI/2;
    for(const sx of [-.017,.017]){
      ring(peg,.012,.0025,'#635d53',sx,.026,.002,16,6).rotation.y=Math.PI/2;
      wire(peg,[[sx,.034,.008],[sx,.016,.014],[sx,-.002,.010]],.0022,'#635d53',8,5);
    }
  }

  return finish(2.5,(t,u)=>{
    const gust=pulse(u,.09,.79), release=pulse(u,.26,.85);
    line.scale.y=1+.03*wave(t,.58)+.14*gust;
    clothes.rotation.z=-.65*release+.014*wave(t,.55);
    waist.scale.set(1+.18*gust,1-.05*gust,1+.38*gust);
    chains.forEach((chain,k)=>chain.forEach((g,i)=>{
      g.rotation.x=(i?.020:.048)*wave(t-i*.12+k*.7,.57)+(i?.14:1.48)*gust+.22*gust*wave(u*2.5-i*.09,4);
      g.rotation.z=(k?1:-1)*.022*wave(t-i*.1,.6);
    }));
    const seam=new THREE.Vector3();
    skins.forEach((panels,k)=>{for(let j=0;j<panels.length-1;j++){
      const dest=panels[j].geometry.attributes.position,src=panels[j+1].geometry.attributes.position;
      const joint=chains[k][j+1];joint.updateMatrix();
      for(let v=0;v<=sides;v++){
        seam.fromBufferAttribute(src,v).applyMatrix4(joint.matrix);
        dest.setXYZ(3*(sides+1)+v,seam.x,seam.y,seam.z);
      }
      dest.needsUpdate=true;panels[j].geometry.computeVertexNormals();
    }});
    parts.pinL.position.y+=.39*release;parts.pinL.position.x-=.16*release;parts.pinL.rotation.z=2*Math.PI*ease((u-.25)/.56);
  });
}
