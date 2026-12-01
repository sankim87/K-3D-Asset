import * as THREE from 'three';
import {setup,paint,bevelBox,box,bulb,wire,mesh,texture,seg,ease,TAU} from '../workshop.js';

function plumInlay(){
  return texture((c,n)=>{
    c.fillStyle='#171413';c.fillRect(0,0,n,n);
    c.scale(n/300,n/180);
    // Hairline rubs along the corners expose the warm ground under the lacquer.
    for(let i=1;i<700;i++){
      const x=(i*83)%300, y=(i*47)%179;
      const edge=Math.min(x,300-x,y,180-y);
      if(edge>5 && i%11)continue;
      c.fillStyle=i%3?'rgba(146,105,72,.46)':'rgba(198,158,104,.41)';
      c.fillRect(x,y,1+i%4,.55+i%2);
    }
    c.strokeStyle='#a49871';c.lineWidth=1.6;c.lineCap='round';
    const twigs=[[8,171,66,140,106,92],[18,150,80,116,127,55],[59,125,100,110,175,108],[90,92,150,88,224,33],[126,78,170,58,174,31],[156,65,206,74,261,55]];
    for(const [x,y,cx,cy,ex,ey] of twigs){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(cx,cy,ex,ey);c.stroke();}
    const nacre=['#b5ddd3','#c6aad1','#ebc0ca','#a5c1cf','#d9d2b9'];
    for(const [x,y,radius] of [[36,140,8],[58,123,5],[104,84,5],[153,71,6],[85,106,8],[119,68,10],[139,106,8],[168,37,8],[215,38,10],[196,68,6],[252,59,7]]){
      const r=radius*1.52;
      for(let i=0;i<5;i++){
        const a=i*TAU/5+x;
        const gleam=c.createLinearGradient(x-r,y-r,x+r,y+r);
        gleam.addColorStop(0,'#e7cabb');gleam.addColorStop(.52,nacre[(i+x)%5]);gleam.addColorStop(1,'#8a788c');
        c.fillStyle=gleam;c.beginPath();
        c.ellipse(x+r*.52*Math.cos(a),y+r*.52*Math.sin(a),r*.54,r*.34,a,0,TAU);c.fill();
      }
      c.fillStyle='#dfce91';c.fillRect(x-1,y-1,2,2);
    }
    c.lineWidth=.8;c.strokeStyle='#a6bbb0';c.strokeRect(5,5,290,170);
  });
}

export function createNajeonBox(options={}){
  const {stage,part,finish}=setup('najeon-box',options);
  const lacquer=paint('#201c19',{roughness:.26}), velvet=paint('#773f46'), brass=paint('#9e8557',{metalness:.56});
  const body=part('case',stage), lid=part('lid',body,0,.089,-.091);
  if(options.proportions!=='metric')body.scale.y=1.10;
  for(const x of [-.100,.100])for(const z of [-.072,.072]){
    bevelBox(body,.044,.008,.038,.002,lacquer,x,-.001,z);
  }
  bevelBox(body,.248,.014,.188,.005,lacquer,0,.009,0);
  for(const s of [-1,1]){
    bevelBox(body,.249,.075,.008,.003,lacquer,0,.051,s*.090);
    bevelBox(body,.008,.075,.172,.003,lacquer,s*.120,.051,0);
    box(body,.003,.056,.164,velvet,s*.115,.046,0);
    box(body,.230,.056,.003,velvet,0,.046,s*.085);
  }
  box(body,.231,.005,.169,velvet,0,.020,0);
  bevelBox(lid,.254,.016,.192,.005,lacquer,0,.008,.091);
  const art=mesh(lid,new THREE.PlaneGeometry(.242,.180),paint('white',{map:plumInlay(),roughness:.29}),0,.0162,.091);
  art.rotation.x=-Math.PI/2;
  bevelBox(lid,.23,.003,.168,.001,velvet,0,-.001,.091);
  for(const x of [-.075,.075])bevelBox(body,.032,.022,.004,.001,brass,x,.083,-.095);
  const plate=new THREE.Shape();
  plate.moveTo(-.025,-.006);
  plate.bezierCurveTo(-.034,.006,-.025,.016,-.014,.012);
  plate.bezierCurveTo(-.007,.021,.007,.021,.014,.012);
  plate.bezierCurveTo(.031,.016,.035,-.002,.024,-.006);
  plate.bezierCurveTo(.017,-.019,.009,-.010,0,-.014);
  plate.bezierCurveTo(-.012,-.010,-.018,-.019,-.025,-.006);
  const escutcheon=mesh(body,new THREE.ExtrudeGeometry(plate,{depth:.002,curveSegments:4,bevelEnabled:false}),brass,0,.078,.094);
  escutcheon.scale.set(1.10,1.10,1);
  for(const x of [-.022,.022])bulb(body,.003,.003,.002,brass,x,.080,.097,6,4);
  bulb(lid,.014,.018,.008,brass,0,-.011,.189,12,6);
  wire(lid,[[-.013,.003,.190],[-.010,-.021,.194],[.006,-.025,.194],[.013,-.003,.190]],.0023,brass,10,5);
  return finish(2,(_t,u)=>{lid.rotation.x=-1.20*ease(seg(u,.10,.39))*(1-ease(seg(u,.60,.90)));});
}
