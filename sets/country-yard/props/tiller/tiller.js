import * as THREE from 'three';
import {finishMaterial} from '../surfaces.js';
import {setup,group,paint,bevelBox,box,cyl,rod,ring,wire,bulb,lathe,wear,seg,ease,spring,hop,wave,TAU} from '../workshop.js';

export function createTiller(options={}) {
  const {stage,part,finish}=setup('tiller',options);
  const green=finishMaterial('#4d7344','enamel',{age:.7,fade:.18,flatShading:true,metalness:.36,normalScale:0.35});
  const iron=finishMaterial('#7d7768','iron',{metalness:.55,normalScale:0.42});
  const mud=finishMaterial('#60533d','rubber',{age:.7,normalScale:0.36});
  const deepMud=finishMaterial('#514937','rubber',{age:.6,normalScale:0.32});
  const black=finishMaterial('#433c32','rubber',{normalScale:0.34});
  const rust=finishMaterial('#8f6142','iron',{metalness:.30,normalScale:0.45});
  const reference=options.proportions!=='metric';

  // Compact chassis frame aligned flush under the front radiator
  const chassis=part('chassis',stage,0,reference?.345:.325);
  wear(bevelBox(chassis,.35,.13,.70,.014,green,0,.055,.28,2),.14);
  const gearbox=bulb(chassis,.37,.32,.48,'#5f6b4a',0,.04,.07,16,8);
  rod(chassis,[-.36,0,0],[.36,0,0],.058,iron,16);

  // Front tow loop mounted at the front edge of the chassis
  for(const x of [-.15,.15])rod(chassis,[x,-.005,.58],[x,.010,.72],.017,iron,10);
  wire(chassis,[[-.15,.006,.705],[-.12,-.052,.725],[.12,-.052,.725],[.15,.006,.705]],.016,iron,12,8);

  // Engine block, cooling fins, fuel tank & front radiator
  const engine=part('engine',chassis,0,reference?.28:.19,reference?.46:.60);
  if(reference)engine.scale.set(1.22,1.25,1.12);

  wear(bevelBox(engine,.34,.27,.41,.015,black,0,.075,.02,2),.12);
  bevelBox(engine,.356,.217,.383,.004,'#2b2822',0,.071,.01,1);
  for(let i=0;i<6;i++)bevelBox(engine,.40,.014,.39,.004,iron,0,-.024+i*.036,.01,1);

  // Rolled upper shoulder above a narrower flange at the base of the tank.
  bevelBox(engine,.405,.030,.424,.010,green,0,.208,.002,2);
  const tank=bevelBox(engine,.393,.153,.417,.052,green,0,.290,.006,3);
  wear(tank,.12);
  cyl(engine,.056,.064,.026,iron,0,.371,.050,8);

  // Rear valve cover / air filter box seated cleanly on engine top
  bevelBox(engine,.22,.085,.17,.014,iron,0,.333,-.14,2);

  const radiator=part('radiator',engine,0,.12,.305);
  wear(bevelBox(radiator,.40,.362,.20,.036,green,0,-.016,0,3),.10);
  wear(bevelBox(radiator,.383,.070,.207,.026,green,0,.167,-.009,2),.09);
  cyl(radiator,.045,.048,.027,iron,0,.212,-.016,12);
  // Metal perimeter grille frame + recessed ribbed radiator core + cooling fan shroud + wire mesh
  bevelBox(radiator,.365,.325,.022,.005,iron,0,-.006,.098,2);
  box(radiator,.325,.285,.016,'#2b2822',0,-.006,.100);
  cyl(radiator,.115,.115,.014,'#1c1a16',0,-.006,.104,20).rotation.x=Math.PI/2;
  for(let i=0;i<8;i++)box(radiator,.010,.282,.010,iron,(i-3.5)*.041,-.006,.112);
  for(let i=0;i<9;i++)box(radiator,.320,.009,.008,'#7b7160',0,(i-4)*.032,.114);
  for(const x of [-.162,.162])for(const y of [-.148,.148])cyl(radiator,.010,.010,.012,iron,x,y,.110,6).rotation.x=Math.PI/2;

  // Heavy cast-iron 6-spoke flywheel
  const fly=part('flywheel',engine,.295,.068,.045);fly.rotation.y=Math.PI/2;
  ring(fly,.25,.028,iron,0,0,0,32,10);
  for(let i=0;i<6;i++){
    const a=i*TAU/6;
    rod(fly,[0,0,0],[.244*Math.cos(a),.244*Math.sin(a),0],.018,iron,8,.013);
  }
  cyl(fly,.060,.060,.074,rust,0,0,0,16).rotation.x=Math.PI/2;
  cyl(fly,.028,.028,.092,iron,0,0,0,6).rotation.x=Math.PI/2;

  // Twin V-belts and rear pulley transmission cover
  // Build in engine space so vibration preserves both V-belt contact patches.
  const belt=part('belt',engine,fly.position.x,fly.position.y,fly.position.z);
  const backZ=(.075-engine.position.z)/engine.scale.z-fly.position.z;
  const frontR=.25*.90, backR=.086, backY=.12;
  const distance=Math.hypot(backY,backZ);
  const tangent=Math.atan2(backY,-backZ);
  const spread=Math.asin((frontR-backR)/distance);
  const rear=cyl(belt,backR,backR,.07,iron,.031,backY,backZ,18);
  rear.rotation.z=Math.PI/2;
  const groove=ring(belt,frontR,.011,iron,.036,0,0,36,6);
  groove.rotation.y=Math.PI/2;
  for(const x of [.033,.055]){
    const points=[];
    for(const [y,z,r,start,end] of [[0,0,frontR,tangent-spread,Math.PI+tangent+spread],[backY,backZ,backR,Math.PI+tangent+spread,TAU+tangent-spread]]){
      for(let i=0;i<=14;i++){
        const a=start+(end-start)*i/14;
        points.push(new THREE.Vector3(x,y+r*Math.cos(a),z+r*Math.sin(a)));
      }
    }
    const path=new THREE.CurvePath();
    points.forEach((point,i)=>path.add(new THREE.LineCurve3(point,points[(i+1)%points.length])));
    const loop=new THREE.Mesh(new THREE.TubeGeometry(path,72,.008,6,true),black);
    loop.castShadow=true;belt.add(loop);
  }

  // Exhaust elbow, weathered hollow muffler with soot bore, and hinged conical rain cap
  const exhaust=part('exhaust',engine,.148,.18,-.185);
  wire(exhaust,[[0,.02,.04],[0,.09,0],[0,.16,-.01]],.036,iron,10,12);
  cyl(exhaust,.042,.046,.28,iron,0,.20,-.01,18);
  cyl(exhaust,.046,.048,.10,rust,0,.18,-.01,18);
  ring(exhaust,.039,.005,iron,0,.340,-.01,20,8).rotation.x=Math.PI/2;
  cyl(exhaust,.034,.034,.012,'#191714',0,.338,-.01,18);
  if(reference)exhaust.scale.y=1.24;
  const cap=part('exhaustCap',exhaust,0,.35,-.038);
  cyl(cap,.024,.062,.028,iron,0,.018,.028,16);
  bevelBox(cap,.014,.012,.038,.002,iron,0,-.002,.018,1);
  for(const s of [-1,1])rod(cap,[s*.022,-.01,.028],[s*.022,.012,.028],.005,iron,6);

  // Handlebars, braces, grips, bracketed clutch levers, cables & shift levers
  const bars=part('handlebars',chassis,0,.108,-.010);
  if(reference)bars.scale.set(1.02,1.06,.82);
  for(const s of [-1,1]){
    const points=[[s*.12,0,0],[s*.18,.12,-.28],[s*.245,.35,-.72],[s*.281,.63,-1.16],[s*.293,.70,-1.33]];
    wire(bars,points,.031,green,24,10);
    rod(bars,points.at(-1),[s*.298,.73,-1.43],.036,black,16);
    for(let r=0;r<4;r++)ring(bars,.036,.004,black,s*(.294+r*.001),.708+r*.007,-1.35-r*.022,16,6).rotation.x=1.25;
    // Clutch clamp bracket connecting lever and cable ferrule cleanly to the handlebar
    bevelBox(bars,.044,.044,.048,.006,iron,s*.282,.630,-1.18,2);
    rod(bars,[s*.282,.618,-1.18],[s*.29,.57,-1.38],.012,iron,8);
    wire(bars,[[s*.282,.612,-1.18],[s*.25,.36,-.93],[s*.18,.16,-.45],[s*.13,.04,-.1]],.006,black,16,6);
    const brace=bevelBox(bars,.058,.078,.60,.008,green,s*.176,.185,-.39,2);
    brace.rotation.x=.46;brace.rotation.y=-s*.12;
  }
  rod(bars,[-.195,.225,-.46],[.195,.225,-.46],.015,green,10);
  rod(bars,[0,.077,-.21],[0,.36,-.34],.010,iron,10);
  bulb(bars,.048,.048,.048,black,0,.36,-.34,14,8);

  if(reference){
    const gear=bulb(chassis,.42,.33,.64,green,0,.26,-.04,18,10);gear.rotation.x=-.27;
    rod(chassis,[.08,.36,-.12],[.10,.65,-.30],.011,iron,10);
    bevelBox(chassis,.042,.054,.032,.008,'#b2553a',.10,.65,-.30,2);
  }

  // Agricultural wheels with thick tire carcass, molded dark-mud chevron tread lugs, dished rim & 6 wheel bolts
  for(const [label,s] of [['L',-1],['R',1]]){
    const wheel=part('wheel'+label,stage,s*(reference?.381:.350),chassis.position.y);
    wheel.rotation.y=Math.PI/2;
    const radialScale=reference?1.44:1.13;
    wheel.scale.set(radialScale,radialScale,reference?1.18:1);

    const tyre=lathe(wheel,[
      [.142,-.074],[.176,-.098],[.245,-.099],[.276,-.067],
      [.276,.067],[.245,.099],[.176,.098],[.142,.074]
    ],black,32);
    tyre.rotation.x=Math.PI/2;

    // Green dished steel wheel rim & center octagonal hub
    cyl(wheel,.154,.154,.044,green,0,0,0,28).rotation.x=Math.PI/2;
    ring(wheel,.164,.022,green,0,0,s*.014,28,8);
    cyl(wheel,.074,.084,.114,green,0,0,0,8).rotation.x=Math.PI/2;
    for(let j=0;j<6;j++){
      const a=j*TAU/6;
      cyl(wheel,.013,.013,.026,iron,.106*Math.cos(a),.106*Math.sin(a),s*.028,6).rotation.x=Math.PI/2;
    }

    // Each V is two shoulder lugs meeting near the tread crown. The inner
    // edges sit inside the carcass, and only the raised wear faces protrude.
    for(let i=0;i<15;i++){
      const a=(i+(s<0?.5:0))*TAU/15;
      for(const side of [-1,1]){
        const lug=bevelBox(wheel,.046,.033,.117,.008,(i+side)%3===0?deepMud:mud,
          .277*Math.sin(a),.277*Math.cos(a),side*.042,1);
        lug.rotation.z=-a;
        lug.rotateY(side*.62);
        lug.rotateX(-side*.19);
      }
    }
  }

  const puffs=[];
  for(let i=0;i<6;i++){
    const g=group(exhaust,'puff'+i,0,.35);
    const m=paint(['#2e2b27','#47433c','#605b53','#787369','#8f8a80','#3a3631'][i],{transparent:true,depthWrite:false});
    const size=i===5?.105:.040+i*.002;
    for(const [x,y,z,k] of [[0,0,0,1],[.32,.21,.09,.82],[-.25,.18,-.18,.74],[.04,.34,.23,.68]]){
      bulb(g,size*k,size*k,size*k,m,x*size,y*size,z*size,10,7);
    }
    puffs.push([g,m]);
  }

  const sparks=[.20,.298,.396,.494,.592,.69], engineY=engine.position.y;
  return finish(2.5,(_t,u)=>{
    const accel=seg(u,.08,.20), coast=seg(u,.20,.69), brake=seg(u,.69,.85);
    // Integrate the trapezoidal angular velocity profile; four full turns.
    const angle=TAU*4*(.06*accel**2+.49*coast+.16*(brake-.5*brake**2))/.63;
    fly.rotation.z=(u<.85?angle:0)-.60*hop(seg(u,0,.08));
    const rpm=accel*(1-brake);
    engine.position.y=engineY+.004*rpm*wave(u,35);
    bars.rotation.x=.02*rpm*wave(u,35);
    const kick=sparks.reduce((sum,start)=>sum+hop(seg(u,start,start+.048)),0);
    engine.rotation.x=.020*kick;
    const bang=seg(u,.69,.88);
    chassis.rotation.x=.05*ease(seg(u,.68,.69))*spring(bang,2,5)*(1-ease(bang));
    cap.rotation.x=-.50*kick;
    puffs.forEach(([g,m],i)=>{
      const q=seg(u,sparks[i],sparks[i]+.24);
      g.visible=q>0 && q<1;m.opacity=g.visible?.70*(1-q):0;
      if(!g.visible)return;
      g.position.set(.12*q,.344+q*(i===5?.49:.31),-.01);
      g.scale.setScalar((.6+.4*Math.min(1,q/.2))*(1+1.5*q));
    });
  });
}
