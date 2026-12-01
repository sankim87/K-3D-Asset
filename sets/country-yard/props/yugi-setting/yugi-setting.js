import * as THREE from 'three';
import {texture,setup,lathe,paint,rod,hop,ease,seg} from '../workshop.js';

export function createYugiSetting(options={}){
  const {stage,part,finish}=setup('yugi-setting',options);
  const set=part('setting',stage);
  if(options.proportions!=='metric')set.scale.y=1.05;
  const brushing=texture((c,n)=>{
    c.fillStyle='#d4d4d4';c.fillRect(0,0,n,n);
    for(let i=0;i<2600;i++){
      const x=i*71%n, y=(i*163+Math.floor(i/n)*77)%n;
      c.fillStyle=i%4?'#b8b8b8':'#ececec';c.fillRect(x,y,4+i%39,1);
    }
  });
  brushing.colorSpace=THREE.NoColorSpace;
  const brass=paint('#ad874f',{metalness:.78,roughness:.55,roughnessMap:brushing});
  const satin=paint('#ac914f',{metalness:.68,roughness:.46});
  const bowl=part('riceBowl',set,-.078,0,0);
  const soup=part('soupBowl',set,.077,0,.004);
  function vessel(parent,r,h){
    const profile=[[0,0],[.40,0],[.41,.08],[.61,.12],[.84,.29],[.96,.54],[.985,.84],[1,.97],[.98,1],[.95,.98],[.94,.86],[.85,.57],[.67,.36],[.40,.20],[0,.17]];
    lathe(parent,profile.map(([x,y])=>[r*x,h*y]),brass,24);
    lathe(parent,[[r*.39,.001],[r*.425,.002],[r*.41,h*.09]],satin,24);
  }
  vessel(bowl,.064,.074);vessel(soup,.071,.058);
  const lid=part('cover',bowl,0,.073);
  lathe(lid,[[0,.002],[.059,.002],[.066,.001],[.067,.004],[.064,.010],[.055,.021],[.038,.028],[.018,.031],[.011,.031],[.011,.036],[.017,.037],[.017,.043],[0,.044]],brass,24);
  const spoon=part('spoon',set,-.014,0,.105);
  const scoop=lathe(spoon,[[0,0],[.55,.14],[.86,.52],[1,.94],[.98,1],[.82,.65],[.48,.34],[0,.24]],satin,20,-.084,.001,0);
  scoop.scale.set(.026,.007,.017);
  rod(spoon,[-.065,.007,0],[.103,.004,0],.0034,brass,10,.0044);
  for(const z of [.134,.142])rod(set,[-.115,.003,z],[.094,.003,z],.0018,brass,8,.003);
  return finish(1.9,(_t,u)=>{
    const open=ease(seg(u,.12,.39))*(1-ease(seg(u,.56,.83)));
    lid.position.y=.073+.057*open+.005*hop(seg(u,.83,.92));
    lid.rotation.z=.17*open;
  });
}
