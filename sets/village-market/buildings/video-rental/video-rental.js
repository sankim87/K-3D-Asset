import * as THREE from 'three';
import {
  setup, paint, box, rod, mesh, texture, signBoard, woodPbr, plasterPbr,
  galvMetalPbr, wear, ease, SIGN_FONT
} from '../workshop.js';

const titles=['종착역','달의 편지','여름소나기','밤 기차','파도','서울 오후','종이별','우산 둘'];
const inks=['#804238','#344a5b','#d2aa62','#798075','#9d6756','#494451','#c0aa90','#3c615a'];

function shelfArt(row) {
  return paint('white',{map:texture((c,n)=>{
    const count=40,w=n/count;
    c.fillStyle='#252526';c.fillRect(0,0,n,n);
    for(let i=0;i<count;i++){
      const k=(i*5+row*3+Math.floor(i/5))%8, left=i*w+1, h=n*(.88+.022*(i%4)), top=n-h;
      c.fillStyle=inks[k];c.fillRect(left,top,w-1.8,h);
      c.fillStyle='#dcc8a3';c.fillRect(left+1,top+h*.11,w-4,h*.07);
      c.fillStyle='#302d30';c.fillRect(left+1,n-h*.20,w-3,h*.13);
      c.save();c.translate(left+w*.56,top+h*.23);c.scale(w/18,h/99);
      c.textAlign='center';c.font='bold 12px '+SIGN_FONT;
      c.fillStyle=k===2||k===6?'#3d3731':'#f0e2c1';
      [...titles[(i+row)%8]].forEach((ch,j)=>c.fillText(ch,0,12+j*12));c.restore();
    }
  },512),roughness:.66});
}

// Lay out lettering in physical sign proportions before mapping onto the frontage.
function paintedSign() {
  return paint('white',{roughness:.78,map:texture((c,n)=>{
    c.scale(n/760,n/106);
    c.fillStyle='#224f48';c.fillRect(0,0,760,106);
    c.strokeStyle='#aa9674';c.lineWidth=2;c.strokeRect(6,5,748,96);
    c.textAlign='center';c.textBaseline='middle';c.fillStyle='#f3dfad';
    c.font='900 76px '+SIGN_FONT;
    [...'은하비디오'].forEach((ch,i)=>c.fillText(ch,112+i*134,54));
    for(let i=0;i<620;i++){
      const x=(i*139)%759, y=(i*83+Math.floor(i/41)*13)%106;
      if(Math.min(x,760-x,y,106-y)>6 && i%8) continue;
      c.fillStyle=i%3?'#78694e':'#a18b67';c.fillRect(x,y,2+i%5,1+i%2);
    }
  },1024)});
}

export function createVideoRental(options={}) {
  const {stage,part,addLight,finish}=setup('video-rental',options);
  const shell=part('building',stage), display=part('shelves',shell);
  const wall=plasterPbr('#c9bfa9','#9e927d'),teal=woodPbr('#35645c','#284e48',{planks:6});
  const oak=woodPbr('#806348','#48392e'),alu=galvMetalPbr('#aba99e');
  const dark=paint('#3a3430'),glass=paint('#aabcb7',{roughness:.2,transparent:true,opacity:.12,depthWrite:false});
  const lamp=addLight(paint('#e6d8ad'),'#ffd593',1.8,'#fff0be',.28);
  wear(box(shell,4.2,.14,2.65,'#998f7e',0,.07,.08),.09);
  box(shell,4.16,2.76,.15,wall,0,1.5,-1.13);
  for(const x of [-2,2]) box(shell,.14,2.78,2.36,wall,x,1.51,0);
  box(shell,4.2,.14,2.55,alu,0,3.13,0);
  box(shell,4.05,.12,2.32,'#6c6356',0,2.78,0);
  box(shell,4.16,.58,.15,'#534c42',0,2.86,1.16);
  mesh(shell,new THREE.PlaneGeometry(4.10,.55),paintedSign(),0,2.86,1.241);
  // The right wall faces the approach from the market. Keep the side window shallow.
  box(shell,.024,.88,.95,alu,2.08,1.8,-.13);
  box(shell,.03,.78,.84,'#535c58',2.094,1.8,-.13);
  box(shell,.04,.79,.035,alu,2.11,1.8,-.13);
  rod(shell,[-2.07,.15,-.93],[-2.07,3.07,-.93],.035,alu,8);

  // A service entrance and weather hood finish the rear elevation.
  box(shell,.87,1.98,.055,teal,-1.24,1.13,-1.223);
  box(shell,1.0,.065,.29,alu,-1.24,2.18,-1.32);
  box(shell,.085,.035,.038,alu,-.94,1.15,-1.267);
  box(shell,.72,.43,.04,dark,.91,2.04,-1.22);
  for(let i=0;i<5;i++){
    const slat=box(shell,.73,.048,.09,alu,.91,1.87+i*.079,-1.25);
    slat.rotation.x=-.28;
  }

  // Recess a real counter behind the storefront glass.
  box(display,2.78,1.14,.43,teal,.56,.71,.87);
  box(display,2.82,.055,.53,oak,.56,1.30,.90);
  box(display,2.82,1.27,.05,dark,.56,1.96,.42);
  // A second bank of tapes is visible through the glazed entrance.
  box(display,1.06,2.36,.09,'#504236',-1.39,1.35,-.56);
  for(let i=0;i<4;i++){
    mesh(display,new THREE.PlaneGeometry(.95,.24),shelfArt(i),-1.39,.76+i*.37,-.50);
    box(display,1.02,.034,.22,oak,-1.39,.62+i*.37,-.47);
  }
  for(let i=0;i<3;i++){
    const y=1.48+i*.355;
    box(display,2.72,.034,.35,oak,.56,y-.14,.71);
    const row=mesh(display,new THREE.PlaneGeometry(2.64,.26),shelfArt(i),.56,y,.72);
    row.castShadow=false;
    for(let j=0;j<7;j++){
      const x=-.62+j*.38+.022*(i%2);
      const caseMesh=box(display,.045,.23,.13,inks[(j+2*i)%8],x,y-.014,.77);
      caseMesh.rotation.z=(j%3-1)*.045;
      box(display,.028,.035,.008,'#dfd2aa',x,y+.048,.84);
    }
  }
  box(display,2.66,.035,.085,lamp,.56,2.51,.83);
  box(shell,2.81,1.47,.018,glass,.56,1.86,1.15);
  for(const x of [-1.93,-.84,1.97])box(shell,.062,2.46,.085,alu,x,1.37,1.15);
  for(const y of [1.14,2.55])box(shell,2.84,.045,.08,alu,.56,y,1.15);
  const door=part('entrance',shell,-1.39,.14,1.13);
  box(door,.97,2.32,.035,glass,0,1.16,0);
  box(door,.96,.46,.06,teal,0,.23,0);
  for(const x of [-.48,.48])box(door,.048,2.36,.07,alu,x,1.18,0);
  for(const y of [.46,2.34])box(door,.98,.045,.07,alu,0,y,0);
  rod(door,[.39,.94,.075],[.39,1.18,.075],.014,alu,8);
  for(const y of [.94,1.18])box(door,.025,.026,.068,alu,.39,y,.046);
  const poster=paint('white',{map:texture((c,n)=>{
    c.fillStyle='#293c50';c.fillRect(0,0,n,n);
    c.fillStyle='#d89258';c.beginPath();c.arc(172,74,49,0,Math.PI*2);c.fill();
    for(const [x,y,h] of [[0,157,39],[30,134,70],[78,162,54],[112,129,72],[159,156,62],[205,140,60]]){
      c.fillStyle='#3b303d';c.fillRect(x,y,42,h);
    }
    c.fillStyle='#f0d7a3';c.font='bold 35px '+SIGN_FONT;c.fillText('밤 기차',21,226);
  })});
  mesh(door,new THREE.PlaneGeometry(.46,.58),poster,-.08,1.30,.047);
  signBoard(door,'영업중',.34,.19,.014,{bg:'#e0cba2',fg:'#833b32'},0,1.85,.044);

  // A cutout in the timber frontage keeps the VHS path clear through the fascia.
  box(shell,1.10,.05,.32,oak,.18,1.09,1.33);
  for(const x of [-.21,.57]) rod(shell,[x,.88,1.19],[x,1.068,1.45],.018,alu,6);
  const slotX=1.29, slotY=.77, z=1.18;
  box(shell,2.84,.56,.07,teal,.56,.42,z);
  box(shell,2.84,.32,.07,teal,.56,.995,z);
  box(shell,2.02,.135,.07,teal,.15,slotY,z);
  box(shell,.54,.135,.07,teal,1.71,slotY,z);
  box(shell,.29,.14,.012,dark,slotX,slotY,1.105);
  signBoard(shell,'반납',.37,.15,.018,{bg:'#e6d9bf',fg:'#473d30'},slotX,.98,1.23);
  const flap=part('returnFlap',shell,slotX,.835,1.22);
  box(flap,.252,.119,.013,alu,0,-.0595,0);
  box(shell,.38,.035,.32,alu,slotX,.741,1.36);
  const tape=part('vhs',shell,slotX,.772,1.425);
  box(tape,.187,.026,.103,'#2c2b29');
  box(tape,.10,.001,.039,'#d6c49d',0,.0134,0);
  for(const x of [-.061,.061])box(tape,.032,.001,.034,'#8c8679',x,.0133,0);
  const progress=(u,a,b)=>ease((u-a)/(b-a));
  return finish(2.2,(_t,u)=>{
    const entry=progress(u,.12,.45)*(1-progress(u,.62,.85));
    const swing=progress(u,.06,.24)*(1-progress(u,.82,.98));
    tape.position.z=1.425-.32*entry;
    flap.rotation.x=1.45*swing;
  });
}
