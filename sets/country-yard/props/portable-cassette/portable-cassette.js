import * as THREE from 'three';
import {mesh,texture,setup,paint,box,wire,rod,bulb,ring,seg,ease,TAU} from '../workshop.js';
import {casing,printFace} from '../pocket-case.js';

export function createPortableCassette(options={}) {
  const {stage,part,finish}=setup('portable-cassette',options);
  const deck=part('player',stage,-.065,0,0),phones=part('headphones',stage,.069,0,-.009);
  if(options.proportions!=='metric') deck.scale.set(.94,1.18,1);
  const navy=paint('#273955',{roughness:.52}),black=paint('#292929'),alloy=paint('#bdb5a2',{metalness:.55,roughness:.47});
  casing(deck,.120,.100,.032,.006,navy,0,.050,0);
  casing(deck,.116,.096,.003,.004,black,0,.050,.016);
  casing(deck,.113,.087,.002,.0038,alloy,0,.048,.018);
  printFace(deck,.111,.085,0,.048,.01965,(c,n)=>{
    for(let i=0;i<420;i++){
      const x=i*53%n,y=(i*137+Math.floor(i/n)*33)%n;
      if(Math.min(x,n-x,y,n-y)>8 && i%9)continue;
      c.fillStyle=i%4?'rgba(73,65,53,.36)':'rgba(222,209,178,.65)';
      c.fillRect(x,y,1+i%5,1);
    }
  });
  for(const y of [.018,.0215]) box(deck,.108,.0013,.0004,navy,0,y,.0196);
  printFace(deck,.062,.010,-.019,.079,.020,(c,n)=>{
    c.fillStyle='#364455';c.scale(1,3);c.font='bold 24px sans-serif';c.fillText('STEREO',7,n*.21);
  });
  casing(deck,.077,.026,.0018,.004,black,0,.054,.0195);
  casing(deck,.103,.027,.0018,.0035,navy,0,.018,-.0165);
  for(const x of [-.037,-.034,-.031]) box(deck,.001,.009,.0008,black,x,.019,-.0178);
  const volume=rod(deck,[.059,.074,-.007],[.062,.074,-.007],.007,black,16);
  for(let i=0;i<12;i++){
    const a=i*TAU/12;
    const notch=box(volume,.001,.003,.0016,alloy,.0064*Math.cos(a),0,.0064*Math.sin(a));
    notch.rotation.y=-a;
  }
  const tapeStock=paint('#563e30',{roughness:.64});
  const hubs=paint('#d6c5a2',{roughness:.53});
  const reels=[-.022,.022].map((x,i)=>{
    const reel=part('reel'+i,deck,x,.054,.021);
    const winding=mesh(reel,new THREE.RingGeometry(.0076,i===0?.0113:.0091,20),tapeStock,0,0,-.0007);
    winding.receiveShadow=false;
    ring(reel,.0072,.0015,hubs,0,0,0,12,4);
    for(let j=0;j<3;j++){
      const a=j*TAU/3;
      const spoke=box(reel,.002,.0052,.001,hubs,-.0036*Math.sin(a),.0036*Math.cos(a),0);
      spoke.rotation.z=a;
    }
    return reel;
  });
  casing(deck,.074,.023,.0008,.003,paint('#858c87',{transparent:true,opacity:.16,depthWrite:false,roughness:.20}),0,.054,.0228);
  for(const x of [-.050,.050]){
    ring(deck,.0016,.0004,navy,x,.011,.0198,8,3);
    box(deck,.002,.00032,.0004,black,x,.011,.020);
  }
  const keys=[-.040,-.019,.002,.023].map((x,i)=>{
    const key=part('transportKey'+i,deck,x,.102,0);
    casing(key,.017,.006,.018,.0015,i===3?paint('#9c4835'):alloy,0,0,0);
    const symbol=printFace(key,.012,.011,0,.0034,0,(c,n)=>{
      c.fillStyle='#342f2d';c.beginPath();
      if(i===3){c.fillRect(60,60,136,136);return;}
      const centers=i===0?[128]:[75,170];
      for(const x of centers){
        const sign=i===1?-1:1;c.moveTo(x-42*sign,44);c.lineTo(x+52*sign,128);c.lineTo(x-42*sign,212);c.closePath();
      }
      c.fill();
    });
    symbol.rotation.x=-Math.PI/2;
    return key;
  });
  for(const y of [.029,.036,.043,.050,.057]) box(deck,.0008,.0018,.015,black,-.0606,y,-.001);
  rod(deck,[.060,.068,.002],[.071,.068,.002],.0032,black,8);
  const arch=new THREE.CatmullRomCurve3([[-.040,.028],[-.045,.082],[-.032,.117],[0,.134],[.032,.117],[.045,.082],[.040,.028]].map(([x,y])=>new THREE.Vector3(x,y,0)));
  const strap=new THREE.Shape();
  strap.moveTo(-.0009,-.003);strap.lineTo(.0009,-.003);strap.lineTo(.0009,.003);strap.lineTo(-.0009,.003);strap.closePath();
  mesh(phones,new THREE.ExtrudeGeometry(strap,{steps:32,bevelEnabled:false,extrudePath:arch}),alloy);
  const foam=paint('#ab582d',{roughness:1,bumpScale:.00018,bumpMap:texture((c,n)=>{
    c.fillStyle='#969696';c.fillRect(0,0,n,n);
    let seed=1979;
    for(let i=0;i<7000;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      c.fillStyle=i%3?'#686868':'#bdbdbd';c.fillRect(seed%n,(seed>>>12)%n,1,1);
    }
  },128)});
  for(const s of [-1,1]){
    rod(phones,[s*.043,.058,0],[s*.041,.026,0],.0034,black,8);
    bulb(phones,.011,.035,.032,black,s*.041,.021,0,12,7);
    const pad=bulb(phones,.021,.043,.040,foam,s*.032,.022,.003,16,9);
    pad.rotation.y=s*.38;
  }
  wire(stage,[[deck.position.x+.071*deck.scale.x,.068*deck.scale.y,.002],[.014,.054,.010],[.011,.008,.043],[.027,.0015,.071],[.080,.0015,.079],[.126,.002,.048],[.115,.010,.005],[.110,.026,-.009]],.00125,black,36,5);
  return finish(2.4,(_t,u)=>{
    const pressed=ease(seg(u,.06,.18))*(1-ease(seg(u,.74,.84)));
    keys[0].position.y=.102-.004*pressed;
    keys[3].position.y=.102-.003*Math.sin(Math.PI*seg(u,.70,.88));
    const turns=ease(seg(u,.16,.77));
    for(const reel of reels) reel.rotation.z=-TAU*2*turns;
  });
}
