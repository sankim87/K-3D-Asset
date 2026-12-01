import * as THREE from 'three';
import {setup,paint,bevelBox,box,bulb,wire,mesh,texture,seg,ease,TAU} from '../workshop.js';

function plumInlay(){
  return texture((c,n)=>{
    c.fillStyle='#151c1c';c.fillRect(0,0,n,n);
    c.scale(n/300,n/180);
    c.strokeStyle='#859792';c.lineWidth=2;c.lineCap='round';
    const twigs=[[18,150,80,116,127,55],[59,125,100,110,175,108],[90,92,150,88,224,33],[126,78,170,58,174,31],[156,65,206,74,261,55]];
    for(const [x,y,cx,cy,ex,ey] of twigs){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(cx,cy,ex,ey);c.stroke();}
    const nacre=['#b5ddd3','#c6aad1','#ebc0ca','#a5c1cf','#d9d2b9'];
    for(const [x,y,radius] of [[85,106,8],[119,68,10],[139,106,8],[168,37,8],[215,38,10],[196,68,6],[252,59,7]]){
      const r=radius*1.48;
    for(let i=0;i<5;i++){
        const a=i*TAU/5+x;c.fillStyle=nacre[(i+x)%5];c.beginPath();
        c.ellipse(x+r*.52*Math.cos(a),y+r*.52*Math.sin(a),r*.54,r*.34,a,0,TAU);c.fill();
      }
      c.fillStyle='#dfce91';c.fillRect(x-1,y-1,2,2);
    }
    c.lineWidth=.8;c.strokeStyle='#a6bbb0';c.strokeRect(5,5,290,170);
  });
}

export function createNajeonBox(options={}){
  const {stage,part,finish}=setup('najeon-box',options);
  const lacquer=paint('#17201f',{roughness:.26}), velvet=paint('#773f46'), brass=paint('#9e8557',{metalness:.56});
  const body=part('case',stage), lid=part('lid',body,0,.089,-.082);
  if(options.proportions!=='metric')body.scale.y=1.06;
  bevelBox(body,.248,.014,.17,.005,lacquer,0,.009,0);
  for(const s of [-1,1]){
    bevelBox(body,.249,.075,.008,.003,lacquer,0,.051,s*.081);
    bevelBox(body,.008,.075,.154,.003,lacquer,s*.120,.051,0);
    box(body,.003,.056,.146,velvet,s*.115,.046,0);
    box(body,.230,.056,.003,velvet,0,.046,s*.076);
  }
  box(body,.231,.005,.151,velvet,0,.020,0);
  bevelBox(lid,.254,.016,.174,.005,lacquer,0,.008,.082);
  const art=mesh(lid,new THREE.PlaneGeometry(.242,.16),paint('white',{map:plumInlay(),roughness:.29}),0,.0162,.082);
  art.rotation.x=-Math.PI/2;
  bevelBox(lid,.23,.003,.15,.001,velvet,0,-.001,.082);
  for(const x of [-.075,.075])bevelBox(body,.032,.022,.004,.001,brass,x,.083,-.086);
  bevelBox(body,.029,.029,.004,.002,brass,0,.081,.086);
  bulb(lid,.012,.014,.006,brass,0,-.010,.169,12,6);
  wire(lid,[[-.013,.003,.17],[-.010,-.015,.17],[.01,-.015,.17],[.013,.003,.17]],.0017,brass,10,5);
  return finish(2,(_t,u)=>{lid.rotation.x=-1.20*ease(seg(u,.10,.39))*(1-ease(seg(u,.60,.90)));});
}
