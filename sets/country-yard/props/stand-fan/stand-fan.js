import * as THREE from 'three';
import {finishMaterial} from '../surfaces.js';
import {setup,paint,bevelBox,box,cyl,rod,lathe,ring,wire,mesh,group,bulb,wear,hop,seg,easeOutCubic,wave,ease,TAU} from '../workshop.js';

export function createStandFan(options={}) {
  const {stage,parts,part,finish}=setup('stand-fan',options);
  const mint=finishMaterial('#8dbda2','enamel',{age:.48,fade:.18,flatShading:true,metalness:.30,normalScale:0.26});
  const ivory=finishMaterial('#e2d6b3','bakelite',{normalScale:0.22});
  const steel=finishMaterial('#b6b0a3','zinc',{metalness:.65,normalScale:0.28});
  const darkRubber=finishMaterial('#4d4941','rubber',{normalScale:0.35});
  const brassBolt=finishMaterial('#8c6b43','iron',{metalness:.48,normalScale:0.30});
  const reference=options.proportions!=='metric';

  // Broad smooth mint enamel dome base + bottom rubber rim, cast-iron weight plate & 4 rubber feet
  const base=part('base');
  wear(lathe(base,[
    [.001,.008],[.170,.008],[.190,.018],[.194,.034],[.186,.058],[.150,.080],[.052,.094],[.001,.095]
  ],mint,18),.07);
  lathe(base,[[.172,.006],[.188,.014],[.191,.021]],darkRubber,18);
  // Underside cast-iron ballast plate, central lock nut & power cord exit (visible during base jump)
  cyl(base,.155,.155,.006,paint('#36332d',{metalness:.55,roughness:.6}),0,.005,0,32);
  cyl(base,.016,.016,.010,steel,0,.003,0,6);
  for(const a of [.7,2.4,4.0,5.5])cyl(base,.018,.016,.010,darkRubber,.152*Math.cos(a),.005,.152*Math.sin(a),10);

  // Recessed button bezel sunk cleanly into dome so no corner pokes out
  const keys=parts.keys=[];
  const plate=bevelBox(base,.170,.026,.064,.003,'#6d7e70',0,.073,.107,2);plate.rotation.x=.26;
  for(let i=0;i<4;i++){
    const g=group(base,'key'+i,(i-1.5)*.040,.088,.107);
    bevelBox(g,.034,.016,.050,.003,i===0?'#d5c59c':ivory,0,0,0,2);
    g.rotation.x=.26;keys.push(g);
  }
  if(reference){
    for(const m of base.children){
      if(m.isMesh){m.scale.x*=1.22;m.scale.z*=1.22;m.scale.y*=1.18;m.position.y*=1.18;}
      else{m.position.x*=1.18;m.position.z*=1.18;m.position.y*=1.18;}
    }
  }

  // Stocky, sturdy column rising continuously into the ivory neck socket (zero gap in any mode)
  const pole=part('pole',base,0,reference?.104:.088,-.036);
  // Mint base neck collar
  cyl(pole,.038,.054,.058,mint,0,.028,0,28);
  // Cream lower sleeve
  cyl(pole,.031,.035,.235,ivory,0,.158,0,28);
  // Ribbed mint height-adjustment collar with crisp top/bottom step rings
  cyl(pole,.039,.040,.048,mint,0,.268,0,24);
  ring(pole,.039,.0035,mint,0,.290,0,24,8).rotation.x=Math.PI/2;
  ring(pole,.040,.0035,mint,0,.246,0,24,8).rotation.x=Math.PI/2;

  const headY=reference?.472:.80;
  // Continuous brushed steel upper shaft anchored inside lower collar up into the ivory neck socket
  const shaftBottom=.280, shaftTop=headY+.018, shaftH=shaftTop-shaftBottom;
  cyl(pole,reference?.023:.020,reference?.025:.021,shaftH,steel,0,shaftBottom+shaftH/2,0,24);

  const head=part('head',pole,0,headY,0);
  if(reference)head.scale.setScalar(1.40);

  const tilt=part('tilt',head,0,.090,0);
  const motor=part('motor',tilt);

  // Clean smooth mint chamfered motor housing aligned directly over the pole
  const casing=lathe(motor,[
    [.001,-.100],[.064,-.100],[.073,-.092],[.073,-.002],[.066,.025],[.044,.042],[.001,.044]
  ],mint,18);
  casing.rotation.x=Math.PI/2;
  cyl(motor,.038,.038,.040,paint('#93542d',{metalness:.45,roughness:.45}),0,0,-.058,18).rotation.x=Math.PI/2;
  cyl(motor,.008,.008,.042,steel,0,0,.048,12).rotation.x=Math.PI/2;
  cyl(motor,.020,.020,.012,paint('#b4995f',{metalness:.6}),0,0,.040,16).rotation.x=Math.PI/2;
  // Prominent top oscillation knob with fluted collar
  cyl(motor,.011,.011,.012,steel,0,.066,-.060,14);
  cyl(motor,.018,.014,.024,ivory,0,.080,-.060,16);
  for(let k=0;k<6;k++){
    const a=k*TAU/6;
    box(motor,.0028,.020,.0028,ivory,.0155*Math.sin(a),.080,-.060+.0155*Math.cos(a)).rotation.y=a;
  }
  // Curved front-shoulder cooling vents visible through blades & flush rear louvers
  for(let i=0;i<8;i++){
    const a=(i-3.5)*.32;
    const slot=box(motor,.0045,.018,.0025,'#485749',.056*Math.sin(a),.056*Math.cos(a),.016);
    slot.rotation.z=-a;slot.rotateX(-.38);
  }
  for(let i=0;i<10;i++){
    const a=i*TAU/10;
    const slot=box(motor,.0042,.018,.002,'#485749',.052*Math.sin(a),.052*Math.cos(a),-.101);
    slot.rotation.z=-a;slot.rotateX(.40);
  }

  // Translucent cream-amber 3-blade rotor with glossy physical clearcoat
  const blades=part('blades',tilt,0,0,.058);
  const bladeMat=new THREE.MeshPhysicalMaterial({
    color:'#e3d5a4', transparent:true, opacity:.72, roughness:.20,
    clearcoat:.52, clearcoatRoughness:.16, side:THREE.DoubleSide, depthWrite:false
  });
  for(let i=0;i<3;i++){
    const blade=group(blades,'blade'+i);blade.rotation.z=i*TAU/3;
    const shape=new THREE.Shape();shape.moveTo(.011,.016);
    shape.bezierCurveTo(.022,.078,.066,.168,.010,.176);
    shape.bezierCurveTo(-.050,.188,-.108,.138,-.098,.104);
    shape.bezierCurveTo(-.082,.068,-.028,.062,-.012,.014);shape.closePath();
    const g=new THREE.ExtrudeGeometry(shape,{depth:.0035,bevelEnabled:true,bevelThickness:.001,bevelSize:.001,bevelSegments:2,curveSegments:14});
    mesh(blade,g,bladeMat).rotation.y=.22;
  }

  const blur=paint('#e3d5a4',{transparent:true,opacity:.25,depthWrite:false,side:THREE.DoubleSide});
  mesh(tilt,new THREE.CircleGeometry(.183,32),blur,0,0,.086);

  // 14-spoke galvanized steel wire guard + mint nose cone + 4 small round screw-clasp clips
  const guard=part('guard',tilt,0,0,.066);
  for(const [r,z] of [[.198,0],[.170,.042],[.102,.060],[.184,-.028]]){
    ring(guard,r,.0023,steel,0,0,z,48,8);
  }
  for(let i=0;i<14;i++){
    const a=i*TAU/14, pt=(r,z)=>[r*Math.sin(a),r*Math.cos(a),z];
    for(const [r1,z1,r2,z2] of [[.050,.064,.170,.042],[.170,.042,.198,0],[.198,0,.184,-.028],[.184,-.028,.058,-.046]]){
      rod(guard,pt(r1,z1),pt(r2,z2),.0028,steel,6);
    }
  }
  lathe(guard,[[.001,.074],[.038,.073],[.044,.067],[.042,.055],[.001,.053]],mint,36).rotation.x=Math.PI/2;
  ring(guard,.041,.0021,steel,0,0,.071,32,8);

  // 4 neat small perimeter guard clips at 12, 3, 6, 9 o'clock
  for(const a of [0,Math.PI/2,Math.PI,1.5*Math.PI]){
    const clasp=bevelBox(guard,.0085,.013,.014,.0018,steel,.198*Math.sin(a),.198*Math.cos(a),-.001,1);
    clasp.rotation.z=-a;
    cyl(guard,.0032,.0032,.004,ivory,.201*Math.sin(a),.201*Math.cos(a),.004,8).rotation.x=Math.PI/2;
  }

  // Curved ivory neck collar & U-shaped tilt yoke meeting the motor side pivot bosses cleanly
  const yoke=group(head,'tiltBracket');
  cyl(yoke,.028,.030,.040,ivory,0,.002,0,20);
  ring(yoke,.029,.003,steel,0,-.016,0,20,8).rotation.x=Math.PI/2;
  for(const side of [-1,1]){
    wire(yoke,[[0,.010,0],[side*.044,.014,0],[side*.080,.038,0],[side*.092,.090,0]],.009,ivory,16,10);
    const boss=cyl(motor,.017,.017,.038,ivory,side*.080,0,0,16);boss.rotation.z=Math.PI/2;
    const cap=cyl(motor,.011,.011,.012,brassBolt,side*.100,0,0,12);cap.rotation.z=Math.PI/2;
  }

  const keyY=keys[2].position.y;
  tilt.rotation.x=-.14;
  let startHead=0,startBlade=0,startTime=0,bladeOffset=0;
  return finish(2,(t,u,active)=>{
    const power=easeOutCubic(seg(u,.18,.30))*(1-ease(seg(u,.76,.95)));
    keys[2].position.y=keyY-.009*ease(seg(u,.10,.18))*(1-ease(seg(u,.74,.85)));
    const first=hop(seg(u,.30,.48)), second=hop(seg(u,.48,.62));
    const squash=.08*(hop(seg(u,.48,.52))+hop(seg(u,.62,.66)));
    base.position.set(0,.05*first+.025*second,-.02*power);
    base.scale.set(1+squash/2,1-squash,1+squash/2);
    head.rotation.y=.611*wave(t,.117)+(active?startHead-.611*wave(startTime,.117):0);
    tilt.rotation.x=-.14+.19*first+.10*second;
    const turns=ease(seg(u,.18,.88));
    blades.rotation.z=active?startBlade-TAU*(4*(t-startTime)+7*turns):bladeOffset-TAU*4*t;
    bladeMat.opacity=.72-.37*power;blur.opacity=.25+.20*power;
  },t=>{
    startHead=head.rotation.y;startBlade=blades.rotation.z;startTime=t;
    bladeOffset=startBlade+TAU*4*t-TAU*7;
  });
}
