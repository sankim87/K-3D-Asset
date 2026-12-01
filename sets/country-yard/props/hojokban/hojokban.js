import * as THREE from 'three';
import {setup,lathe,shell,bevelBox,paint,hop,seg} from '../workshop.js';
import {finishMaterial} from '../surfaces.js';

export function createHojokban(options={}) {
  const {stage,part,finish}=setup('hojokban',options);
  const body=part('table',stage);
  const wood=finishMaterial('#783e26','veneer',{age:.18,normalScale:.22});
  wood.side=THREE.DoubleSide;
  const rim=paint('#57301e',{roughness:.46});
  if(options.proportions!=='metric')body.scale.y=.94;
  const tray=part('tray',body);
  const top=lathe(tray,[[0,.257],[.214,.257],[.226,.264],[.228,.274],[.225,.280],[.218,.280],[.214,.273],[0,.273]],wood,12);
  const {position,uv}=top.geometry.attributes;
  for(let i=0;i<position.count;i++){
    uv.setXY(i,.5+position.getX(i)/.46,.5+position.getZ(i)/.46);
  }
  lathe(tray,[[.215,.255],[.222,.259],[.223,.262]],rim,12);
  for(const sx of [-1,1]){
    bevelBox(body,.042,.012,.282,.005,wood,sx*.132,.006,0);
    for(const sz of [-1,1]){
      const leg=part('leg'+sx+sz,body,sx*.128,.012,sz*.118);
      const profile=[[0,.015,.007],[.009,.018,.011],[.032,.012,.002],[.088,.013,-.011],[.138,.018,-.007],[.195,.027,.021],[.221,.030,.023],[.246,.024,0]];
      shell(leg,profile.map(([h,r,d])=>[h,r,r*.88,sx*d,sz*d]),wood,12);
    }
  }
  for(const s of [-1,1]){
    bevelBox(body,.255,.033,.015,.005,wood,0,.236,s*.119);
    bevelBox(body,.015,.033,.238,.005,wood,s*.129,.236,0);
  }
  return finish(1.6,(_t,u)=>{
    const rock=.055*hop(seg(u,.09,.43))-.023*hop(seg(u,.43,.64))+.009*hop(seg(u,.64,.84));
    body.rotation.z=rock;
    body.position.y=.154*Math.abs(Math.sin(rock));
  });
}
