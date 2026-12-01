import * as THREE from 'three';
import {setup,lathe,shell,rod,texture,mesh,paint,hop,seg} from '../workshop.js';


export function createHojokban(options={}) {
  const {stage,part,finish}=setup('hojokban',options);
  const body=part('table',stage);
  const grain=texture((c,n)=>{
    c.fillStyle='#53281e';c.fillRect(0,0,n,n);
    for(let i=0;i<440;i++){
      const y=(i*137)%n, x=(i*103)%n, span=18+(i*43)%210;
      c.strokeStyle=i%3?'rgba(49,20,15,.24)':'rgba(194,110,71,.32)';
      c.lineWidth=.6+(i%3)*.38;c.beginPath();c.moveTo(x,y);
      c.bezierCurveTo(x+span*.3,y+3,x+span*.7,y-4,x+span,y+1);c.stroke();
    }
  });
  const wood=paint('#ffffff',{map:grain,roughness:.44,side:THREE.DoubleSide});
  const rim=paint('#693a26',{roughness:.49});
  if(options.proportions!=='metric')body.scale.y=.94;
  const tray=part('tray',body);
  const top=lathe(tray,[[0,.257],[.214,.257],[.226,.264],[.228,.274],[.225,.280],[.218,.280],[.214,.273],[0,.273]],wood,12);
  const {position,uv}=top.geometry.attributes;
  for(let i=0;i<position.count;i++){
    uv.setXY(i,.5+position.getX(i)/.46,.5+position.getZ(i)/.46);
  }
  lathe(tray,[[.215,.255],[.222,.259],[.223,.262]],rim,12);
  for(const sx of [-1,1]){
    rod(body,[sx*.140,.019,-.123],[sx*.140,.019,.123],.006,wood,8);
    for(const sz of [-1,1]){
      const leg=part('leg'+sx+sz,body,sx*.128,0,sz*.118);
      const profile=[[0,.018,.014],[.006,.021,.016],[.019,.021,.014],[.034,.011,.002],[.080,.011,-.008],[.117,.014,-.010],[.153,.020,-.001],[.189,.029,.019],[.219,.031,.021],[.239,.026,.014],[.258,.024,.004]];
      shell(leg,profile.map(([h,r,d])=>[h,r,r*.88,sx*d,sz*d]),wood,12);
    }
  }
  // The pierced-looking skirt is cut from a single board on each side.
  const outline=new THREE.Shape();
  outline.moveTo(-.132,.256);outline.lineTo(.132,.256);outline.lineTo(.132,.187);
  outline.bezierCurveTo(.105,.193,.11,.218,.077,.216);
  outline.bezierCurveTo(.043,.215,.037,.229,0,.224);
  outline.bezierCurveTo(-.037,.229,-.043,.215,-.077,.216);
  outline.bezierCurveTo(-.11,.218,-.105,.193,-.132,.187);outline.closePath();
  const skirt=new THREE.ExtrudeGeometry(outline,{depth:.008,bevelEnabled:false,curveSegments:4});
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2, panel=mesh(body,skirt,wood,.121*Math.sin(a),0,.121*Math.cos(a));
    panel.rotation.y=a;
  }
  return finish(1.6,(_t,u)=>{
    const rock=.055*hop(seg(u,.09,.43))-.023*hop(seg(u,.43,.64))+.009*hop(seg(u,.64,.84));
    body.rotation.z=rock;
    body.position.y=.160*Math.abs(Math.sin(rock));
  });
}
