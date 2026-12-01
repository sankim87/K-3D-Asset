import * as THREE from 'three';
import {texture,setup,lathe,paint,rod,hop,ease,seg} from '../workshop.js';

export function createYugiSetting(options={}){
  const {stage,part,finish}=setup('yugi-setting',options);
  const set=part('setting',stage);
  if(options.proportions!=='metric')set.scale.y=1.11;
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
  const bowl=part('riceBowl',set,-.065,0,0);
  const soup=part('soupBowl',set,.068,0,.013);
  function vessel(parent,r,h){
    const profile=[[0,0],[.40,0],[.41,.08],[.63,.12],[.92,.29],[1.025,.54],[1.020,.84],[1,.97],[.98,1],[.95,.98],[.94,.86],[.85,.57],[.67,.36],[.40,.20],[0,.17]];
    lathe(parent,profile.map(([x,y])=>[r*x,h*y]),brass,24);
    lathe(parent,[[r*.39,.001],[r*.425,.002],[r*.41,h*.09]],satin,24);
  }
  vessel(bowl,.065,.074);vessel(soup,.061,.061);
  const lid=part('cover',bowl,0,.073);
  lathe(lid,[[0,.002],[.062,.002],[.068,.002],[.068,.006],[.064,.011],[.055,.023],[.038,.033],[.017,.039],[.010,.039],[.010,.045],[.019,.047],[.019,.052],[0,.053]],brass,24);
  const spoon=part('spoon',set,0,0,.083);
  const scoop=lathe(spoon,[[0,0],[.55,.14],[.86,.52],[1,.94],[.98,1],[.82,.65],[.48,.34],[0,.24]],satin,20,-.093,.001,0);
  // The oval scoop narrows into the handle at its positive X end.
  const lip=scoop.geometry.attributes.position;
  for(let i=0;i<lip.count;i++){
    const x=lip.getX(i);
    lip.setZ(i,lip.getZ(i)*(1-.23*x)-.16*x);
  }
  scoop.geometry.computeVertexNormals();
  scoop.scale.set(.031,.009,.021);
  rod(spoon,[-.068,.008,-.003],[.105,.004,.005],.0035,brass,10,.0044);
  for(const z of [.110,.124])rod(set,[-.118,.003,z],[.103,.003,z],.0022,brass,8,.003);
  return finish(1.9,(_t,u)=>{
    const open=ease(seg(u,.12,.39))*(1-ease(seg(u,.56,.83)));
    lid.position.y=.073+.057*open+.005*hop(seg(u,.83,.92));
    lid.rotation.z=.17*open;
  });
}
