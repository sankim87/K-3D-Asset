import * as THREE from 'three';
import {finishMaterial} from '../surfaces.js';
import {setup,paint,box,cyl,bulb,lathe,ring,wire,rod,texture,wear,seg,easeInCubic,easeOutCubic,hop,wave,TAU,mesh} from '../workshop.js';

export function createJangdok(options={}) {
  const {stage,part,finish}=setup('jangdok',options);
  const reference=options.proportions!=='metric';
  const platform=part('platform');
  platform.scale.set(1.15,reference?1.25:1,1.15);

  const stones=['#847560','#92836c','#786b56','#9b8c74'].map(c=>finishMaterial(c,'stone',{flatShading:true,normalScale:0.95}));
  const mossMat=finishMaterial('#737e41','concrete',{normalScale:0.85});
  const grassMat=paint('#748640',{roughness:.78});

  // Two staggered courses of varied, irregular natural fieldstones (no uniform hexagons)
  const slabLayouts=[
    // Bottom course (right stones widened to firmly seat the medium jar from every angle)
    [[-.42,-.16,.31,.26,.052,.12],[-.11,-.17,.33,.28,.055,-.08],[.22,-.15,.34,.28,.052,.07],[.49,-.14,.25,.26,.048,-.14],
     [-.40,.16,.29,.27,.050,-.09],[-.09,.18,.34,.28,.055,.06],[.24,.17,.32,.27,.052,-.07],[.49,.16,.24,.24,.046,.11]],
    // Top course
    [[-.39,-.14,.30,.26,.056,-.06],[-.08,-.15,.32,.27,.058,.08],[.24,-.14,.33,.28,.056,-.05],[.47,-.12,.23,.25,.050,.10],
     [-.37,.14,.28,.26,.054,.07],[-.06,.16,.33,.28,.058,-.05],[.25,.15,.31,.26,.054,.08],[.47,.14,.21,.22,.048,-.12]]
  ];

  slabLayouts.forEach((course,row)=>{
    course.forEach(([px,pz,sw,sd,sh,rot],idx)=>{
      const pts=8, shape=new THREE.Shape();
      for(let n=0;n<pts;n++){
        const a=n*TAU/pts, rJitter=1+.11*Math.sin(n*3.1+idx*2.7+row*4.1)+.06*Math.cos(n*5.3+idx);
        const vx=(sw*.56)*rJitter*Math.cos(a), vz=(sd*.68)*rJitter*Math.sin(a);
        if(n===0)shape.moveTo(vx,vz);else shape.lineTo(vx,vz);
      }
      shape.closePath();
      const geom=new THREE.ExtrudeGeometry(shape,{depth:sh,bevelEnabled:true,bevelThickness:.009,bevelSize:.007,bevelSegments:1,curveSegments:1});
      geom.rotateX(-Math.PI/2);
      const stone=mesh(platform,geom,stones[(idx+row*2)%4],px*1.10,.014+row*.064,pz*1.60);
      stone.rotation.y=rot;
      const p=stone.geometry.attributes.position, uv=stone.geometry.attributes.uv, norm=stone.geometry.attributes.normal;
      for(let n=0;n<p.count;n++){
        const x=p.getX(n),y=p.getY(n),z=p.getZ(n);
        p.setY(n, y+.005*Math.sin(x*14+z*11+idx));
      }
      stone.geometry.computeVertexNormals();
      for(let n=0;n<p.count;n++){
        const top=Math.abs(norm.getY(n))>.62, front=Math.abs(norm.getZ(n))>.58;
        uv.setXY(n,.50+(top||front?p.getX(n):p.getZ(n))*2.5,.48+(top?p.getZ(n):p.getY(n))*2.5);
      }
      wear(stone,.15);
    });
  });

  // Small wedged moss cushions tucked into crevices and crisp grass tufts at corners
  for(const [mx,my,mz,mw,md] of [[-.24,.068,.24,.09,.06],[.08,.066,.26,.11,.05],[.35,.068,.22,.08,.06],[-.46,.058,.02,.08,.09]]){
    bulb(platform,mw,.024,md,mossMat,mx,my,mz,10,5);
  }
  for(const [gx,gz] of [[-.52,-.22],[-.50,.20],[.50,.22],[.48,-.20]]){
    for(let k=0;k<6;k++){
      const a=k*.95;
      rod(platform,[gx,.03,gz],[gx+.038*Math.cos(a),.115+(k%3)*.025,gz+.038*Math.sin(a)],.0065,grassMat,5,.001);
    }
  }

  // Three traditional glossy brown glazed earthenware jars (onggi)
  const lids=[], heights=reference?[.62,.50,.34]:[.75,.55,.40];
  const locations=reference?[[-.345,-.13],[.298,-.165],[.028,.275]]:[[-.30,-.125],[.285,-.15],[.020,.23]];
  const radii=reference?[.31,.25,.18]:[.265,.215,.163], keys=['L','M','S'];
  const cordMat=finishMaterial('#9c8056','canvas',{normalScale:0.55});
  let cloth, hemPosition, hemRest;

  for(let i=0;i<3;i++){
    const h=heights[i], r=radii[i], [x,z]=locations[i], jar=part('jar'+keys[i],stage,x,reference?.168:.116,z);
    const glaze=finishMaterial(paint(['#4c2818','#563120','#4f2a1b'][i],{side:THREE.DoubleSide}),'glaze',{age:.38,fade:.16,flatShading:true,clearcoat:.55,clearcoatRoughness:.48,normalScale:0.18});
    const lidMat=finishMaterial(paint(['#643d29','#6d4631','#663f2b'][i],{side:THREE.DoubleSide}),'glaze',{flatShading:true,clearcoat:.47,clearcoatRoughness:.38,normalScale:0.22});

    const salt=glaze.map.image.getContext('2d'), n=glaze.map.image.width;
    for(let j=0;j<14;j++){
      const x=n*(j+.25*Math.sin(3*j))/14;
      const top=n*.28, length=n*(.08+.10*(.5+.5*Math.cos(j*7)));
      const drip=salt.createLinearGradient(0,top,0,top+length);
      drip.addColorStop(0,'rgba(216,207,192,.25)');drip.addColorStop(1,'rgba(216,207,192,0)');
      salt.fillStyle=drip;salt.fillRect(x,top,2+j%4,length);
    }
    const profile=[
      [.02,0],[.55,.008],[.71,.06],[.86,.22],[.96,.38],[1.0,.60],
      [.98,.64],[.90,.76],[.77,.85],[.71,.88],[.74,.90],[.72,.92],[.61,.92],[.61,.86],[.64,.78]
    ];
    wear(lathe(jar,profile.map(([a,b])=>[a*r,b*h]),glaze,18),.08);

    // Subtle potter's wheel raised bands around the belly and shoulder
    for(const frac of [.49,.53,.73]){
      const j=profile.findIndex(([,v])=>v>=frac);
      const [r0,y0]=profile[j-1],[r1,y1]=profile[j];
      const rr=(r0+(r1-r0)*(frac-y0)/(y1-y0))*r;
      lathe(jar,[[rr,frac*h-.004],[rr+.0022,frac*h],[rr,frac*h+.005]],glaze,18);
    }

    // Smoothly sculpted lid with angled rim, tapered knob, and underside ceramic flange
    const lid=part('lid'+keys[i],jar,0,.902*h);lids.push(lid);
    const lidShell=lathe(lid,[
      [.001,-.016*h],[.56*r,-.016*h],[.58*r,-.003*h],[.77*r,0],[.85*r,.014*h],[.80*r,.046*h],[.60*r,.082*h],[.22*r,.090*h],[.001,.090*h]
    ],lidMat,18);
    const lip=lidShell.geometry.attributes.position;
    for(let j=0;j<lip.count;j++){
      const x=lip.getX(j),y=lip.getY(j),z=lip.getZ(j);
      const notch=[1,8,14].includes(j%19) && Math.hypot(x,z)>.76*r;
      if(notch)lip.setXYZ(j,x*.96,y-.009,z*.96);
    }
    lidShell.geometry.computeVertexNormals();
    cyl(lid,.17*r,.13*r,.056*h,lidMat,0,.108*h,0,24);

    // Interior fermented contents revealed when lids lift during playGag()
    if(i===0){
      // Soy sauce (간장) mirror surface + floating charcoal piece & 2 dried red chilies
      const soyMat=new THREE.MeshPhysicalMaterial({color:'#1c0d07',roughness:.08,clearcoat:.55,clearcoatRoughness:.05,ior:1.45});
      cyl(jar,.64*r,.64*r,.022*h,soyMat,0,.76*h,0,32);
      const charMat=finishMaterial('#242220','stone',{flatShading:true,normalScale:0.7});
      const charcoal=cyl(jar,.028,.032,.11,charMat,-.03,.775*h,.02,7);
      charcoal.rotation.z=1.42;charcoal.rotation.y=.45;
      const chiliPodMat=new THREE.MeshPhysicalMaterial({color:'#a62014',roughness:.26,clearcoat:.5});
      wire(jar,[[.03,.778*h,-.02],[.055,.782*h,.015],[.075,.776*h,.045]],.008,chiliPodMat,8,6);
      wire(jar,[[-.04,.777*h,-.05],[-.015,.781*h,-.075],[.015,.776*h,-.082]],.007,chiliPodMat,8,6);
    } else if(i===1){
      // Glossy red gochujang (고추장) paste surface
      const gochuTex=texture((c,s)=>{
        c.fillStyle='#86180d';c.fillRect(0,0,s,s);
        for(let k=0;k<9;k++){
          c.strokeStyle=k%2?'rgba(175,38,16,.38)':'rgba(95,12,6,.36)';
          c.lineWidth=14;c.beginPath();c.arc(s/2,s/2,16+k*24,0,TAU);c.stroke();
        }
      },256);
      const gochuMat=new THREE.MeshPhysicalMaterial({map:gochuTex,roughness:.18,clearcoat:.55,clearcoatRoughness:.12});
      cyl(jar,.64*r,.64*r,.022*h,gochuMat,0,.76*h,0,32);
    } else {
      // Coarse savory brown doenjang (된장) soybean paste surface
      const doenTex=texture((c,s)=>{
        c.fillStyle='#8c592a';c.fillRect(0,0,s,s);
        for(let k=0;k<420;k++){
          const x=((k*137)%251)/251*s, y=((k*293)%251)/251*s;
          c.fillStyle=k%3?'rgba(168,116,58,.45)':'rgba(96,54,22,.42)';
          c.beginPath();c.arc(x,y,2+(k%5),0,TAU);c.fill();
        }
      },256);
      const doenMat=finishMaterial(paint('#ffffff',{map:doenTex}),'concrete',{normalScale:0.55});
      cyl(jar,.64*r,.64*r,.022*h,doenMat,0,.76*h,0,32);
    }

    if(i===0){
      // Soft pleated cotton cloth cover (광목천) cinched at the neck under the hemp rope
      cloth=part('cloth',jar,0,h*.894);
      const pos=[], idx=[], uv=[], segs=48, rings=7;
      const wall=profile.slice(0,12);
      for(let level=0;level<rings;level++){
        const lv=level/(rings-1);
        for(let k=0;k<segs;k++){
          const a=k*TAU/segs;
          const pleat=.023*Math.cos(a*10)+.011*Math.sin(a*16);
          const flair=Math.max(0,(lv-.18)/.82);
          const drop=lv===0?.008:lv<=1/6?-.010:-.014-.14*Math.pow(flair,1.15)-.062*flair*(.5+.5*Math.cos(a*4))-.016*flair*Math.sin(a*10);
          const yFraction=.894+drop/h;
          const j=wall.findIndex(([,y])=>y>=yFraction);
          const [r0,y0]=wall[j-1], [r1,y1]=wall[j];
          const wallRadius=r*(r0+(r1-r0)*(yFraction-y0)/(y1-y0));
          const rr=Math.max(wallRadius+.010,r*(.755+.30*flair+flair**2*(.048*Math.cos(a*4)+pleat)));
          pos.push(rr*Math.sin(a), drop, rr*Math.cos(a));
          uv.push(k/segs, lv);
          if(level){
            const b=level*segs+k, c=level*segs+(k+1)%segs;
            idx.push(b-segs,b,c,c,c-segs,b-segs);
          }
        }
      }
      const g=new THREE.BufferGeometry();
      g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
      g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      hemPosition=g.attributes.position;
      hemRest=hemPosition.array.slice();
      g.setIndex(idx);
      g.computeVertexNormals();
      mesh(cloth,g,finishMaterial(paint('#f2ece0',{side:THREE.DoubleSide,flatShading:false}),'canvas',{normalScale:0.35}));

      // Wrapped hemp cord + prominent double-loop bow knot + two thick hanging tails positioned proud of cloth pleats
      ring(cloth,r*.748,.0095,cordMat,0,-.016,0,40,10).rotation.x=Math.PI/2;
      bulb(cloth,.017,.014,.015,cordMat,.078,-.016,.206,8,6);
      for(const s of [-1,1]){
        wire(cloth,[
          [.078,-.016,.202],[.078+s*.046,.010,.218],[.076+s*.058,-.024,.222],[.078,-.018,.208],
          [.082+s*.028,-.096,.234],[.086+s*.038,-.178,.244]
        ],.0085,cordMat,16,8);
      }
    }
  }

  const lidY=lids.map(lid=>lid.position.y);
  return finish(2,(t,u,active)=>{
    lids.forEach((lid,i)=>{
      const start=[.27,.16,.06][i], land=[.64,.71,.78][i];
      const rise=easeOutCubic(seg(u,start,start+.13))*(1-easeInCubic(seg(u,start+.13,land)));
      const first=hop(seg(u,land,land+.078)), second=hop(seg(u,land+.078,land+.132));
      lid.position.y=lidY[i]+[.18,.13,.09][i]*rise+.012*first+.004*second;
      lid.rotation.x=.20*rise*wave(u+i*.21,2.4)+.035*first;
      lid.rotation.z=.13*rise*wave(u+i*.31,3.2)-.02*second-.015*hop(seg(u,start-.045,start));
      const squash=.04*hop(seg(u,land,land+.04));
      lid.scale.set(1+squash/2,1-squash,1+squash/2);
    });
    const uv=cloth.children[0].geometry.attributes.uv;
    for(let i=0;i<hemPosition.count;i++){
      const weight=Math.max(0,2*uv.getY(i)-1);
      const sway=active?0:.006*weight*wave(t,.2)*Math.cos(uv.getX(i)*TAU);
      hemPosition.setX(i,hemRest[3*i]+sway);
    }
    hemPosition.needsUpdate=true;
  });
}
