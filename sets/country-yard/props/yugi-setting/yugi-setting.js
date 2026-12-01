import {setup,lathe,paint,bulb,rod,hop,ease,seg} from '../workshop.js';

export function createYugiSetting(options={}){
  const {stage,part,finish}=setup('yugi-setting',options);
  const set=part('setting',stage);
  if(options.proportions!=='metric')set.scale.y=1.05;
  const brass=paint('#b89a58',{metalness:.74,roughness:.37});
  const satin=paint('#ac914f',{metalness:.68,roughness:.46});
  const bowl=part('riceBowl',set,-.078,0,0);
  const soup=part('soupBowl',set,.077,0,.004);
  function vessel(parent,r,h){
    const profile=[[0,0],[.40,0],[.41,.08],[.51,.12],[.73,.29],[.90,.54],[.99,.84],[1,.97],[.98,1],[.95,.98],[.94,.86],[.85,.57],[.67,.36],[.40,.20],[0,.17]];
    lathe(parent,profile.map(([x,y])=>[r*x,h*y]),brass,32);
    lathe(parent,[[r*.39,.001],[r*.425,.002],[r*.41,h*.09]],satin,32);
  }
  vessel(bowl,.064,.074);vessel(soup,.071,.058);
  const lid=part('cover',bowl,0,.073);
  lathe(lid,[[0,.002],[.059,.002],[.066,.001],[.067,.004],[.062,.009],[.046,.017],[.021,.022],[.008,.022],[.008,.027],[.013,.028],[.013,.032],[0,.032]],brass,32);
  const spoon=part('spoon',set,-.014,0,.105);
  bulb(spoon,.049,.009,.032,satin,-.084,.006,0,16,8);
  rod(spoon,[-.065,.007,0],[.103,.004,0],.0034,brass,10,.0044);
  for(const z of [.134,.142])rod(set,[-.115,.003,z],[.094,.003,z],.0018,brass,8,.003);
  return finish(1.9,(_t,u)=>{
    const open=ease(seg(u,.12,.39))*(1-ease(seg(u,.56,.83)));
    lid.position.y=.073+.057*open+.005*hop(seg(u,.83,.92));
    lid.rotation.z=.17*open;
  });
}
