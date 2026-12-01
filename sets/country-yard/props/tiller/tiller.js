import * as THREE from 'three';
import {finishMaterial} from '../surfaces.js';
import {setup,group,paint,bevelBox,box,cyl,rod,ring,wire,bulb,lathe,wear,pulse,wave,TAU} from '../workshop.js';

export function createTiller(options={}) {
  const {stage,part,finish}=setup('tiller',options);
  const green=finishMaterial('#4d7344','enamel',{metalness:.36,normalScale:0.35});
  const iron=finishMaterial('#7d7768','iron',{metalness:.55,normalScale:0.42});
  const mud=finishMaterial('#685942','rubber',{normalScale:0.36});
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
  for(let i=0;i<6;i++)bevelBox(engine,.36,.014,.39,.004,iron,0,-.024+i*.036,.01,1);

  const tank=bevelBox(engine,.40,.145,.44,.032,green,0,.272,.012,3);
  wear(tank,.12);
  cyl(engine,.056,.064,.026,iron,0,.356,.050,8);

  // Rear valve cover / air filter box seated cleanly on engine top
  bevelBox(engine,.22,.085,.17,.014,iron,0,.296,-.12,2);

  const radiator=part('radiator',engine,0,.12,.305);
  wear(bevelBox(radiator,.40,.375,.20,.016,green,0,0,0,3),.10);
  // Metal perimeter grille frame + recessed ribbed radiator core + cooling fan shroud + wire mesh
  bevelBox(radiator,.365,.325,.022,.005,iron,0,-.006,.098,2);
  box(radiator,.325,.285,.016,'#2b2822',0,-.006,.100);
  cyl(radiator,.115,.115,.014,'#1c1a16',0,-.006,.104,20).rotation.x=Math.PI/2;
  for(let i=0;i<8;i++)box(radiator,.010,.282,.010,iron,(i-3.5)*.041,-.006,.112);
  for(let i=0;i<9;i++)box(radiator,.320,.009,.008,'#7b7160',0,(i-4)*.032,.114);
  for(const x of [-.162,.162])for(const y of [-.148,.148])cyl(radiator,.010,.010,.012,iron,x,y,.110,6).rotation.x=Math.PI/2;

  // Heavy cast-iron 6-spoke flywheel
  const fly=part('flywheel',engine,.235,.068,.045);fly.rotation.y=Math.PI/2;
  ring(fly,.186,.028,iron,0,0,0,32,10);
  for(let i=0;i<6;i++){
    const a=i*TAU/6;
    rod(fly,[0,0,0],[.172*Math.cos(a),.172*Math.sin(a),0],.018,iron,8,.013);
  }
  cyl(fly,.060,.060,.074,rust,0,0,0,16).rotation.x=Math.PI/2;
  cyl(fly,.028,.028,.092,iron,0,0,0,6).rotation.x=Math.PI/2;

  // Twin V-belts and rear pulley transmission cover
  const belt=part('belt',chassis,reference?.312:.265,reference?.382:.265,0);
  if(reference)belt.scale.z=.82;
  const backZ=.075,frontZ=.68;
  const pulley=cyl(belt,.086,.086,.042,iron,0,.024,backZ,24);pulley.rotation.z=Math.PI/2;
  const axleCover=cyl(belt,.106,.108,.076,iron,0,.026,backZ,20);axleCover.rotation.z=Math.PI/2;
  for(const dx of [-.012,.012]){
    wire(belt,[
      [dx,.10,backZ],[dx,.108,backZ+.09],[dx,.118,frontZ],[dx,.086,frontZ+.095],
      [dx,0,frontZ+.12],[dx,-.096,frontZ+.075],[dx,-.108,frontZ],[dx,-.068,backZ],
      [dx,-.042,backZ-.060],[dx,.042,backZ-.072],[dx,.10,backZ]
    ],.010,black,36,8);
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
    wire(bars,points,.028,green,24,10);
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
    const wheel=part('wheel'+label,stage,s*(reference?.358:.342),reference?.395:.3155);
    wheel.rotation.y=Math.PI/2;
    wheel.scale.set(reference?1.38:1.12,reference?1.38:1.12,reference?1.14:1);

    const tyre=lathe(wheel,[
      [.142,-.072],[.176,-.095],[.250,-.092],[.274,-.066],
      [.278,.066],[.250,.092],[.176,.095],[.142,.072]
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

    // 16 pairs of molded dark-muddy chevron agricultural tread ribs sitting flush on the shoulder
    for(let i=0;i<16;i++){
      const a=i*TAU/16, side=i%2?1:-1;
      const lug=bevelBox(wheel,.042,.016,.092,.005,mud,
        .270*Math.sin(a),.270*Math.cos(a),side*.036,2);
      lug.rotation.z=-a;
      lug.rotateY(side*.48);
    }
  }

  const puffs=[];
  for(let i=0;i<6;i++){
    const g=group(exhaust,'puff'+i,0,.35);
    const m=paint('#595347',{transparent:true,depthWrite:false});
    if(i<5){const r=ring(g,.059,.015,m,0,0,0,16,6);r.rotation.x=Math.PI/2;}
    else{
      for(const [ox,oy,oz,sr] of [[0,0,0,.13],[.06,.04,.02,.095],[-.05,.03,-.02,.09],[.01,-.03,.05,.085]]){
        bulb(g,sr,sr*.9,sr,m,ox,oy,oz,12,8);
      }
    }
    puffs.push([g,m]);
  }

  return finish(2.5,(t,u)=>{
    const shake=pulse(u,.04,.84);stage.position.y=.067*shake*Math.abs(wave(u,5));chassis.rotation.x=.035*shake*wave(u,5);
    engine.rotation.z=.008*wave(t,9)+.042*shake*wave(u,13);bars.rotation.x=.009*wave(t,7)+.055*shake*wave(u,6);
    fly.rotateZ(t*8+TAU*4*u);cap.rotation.x=-.075*Math.abs(wave(t,6))-1.22*pulse(u,.65,.90);
    puffs.forEach(([g,m],i)=>{
      const q=(u-[.08,.20,.32,.44,.56,.69][i])/(i===5?.29:.22);
      g.visible=q>0&&q<1;
      if(g.visible){g.position.y+=q*(i===5?.49:.31);g.position.x=q*q*.09;g.scale.setScalar(.45+q*(i===5?2.8:1.4));m.opacity=.68*(1-q);}
    });
  });
}
