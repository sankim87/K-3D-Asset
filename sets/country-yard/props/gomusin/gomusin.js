import * as THREE from 'three';
import {setup,mesh,paint,wire,hop,seg} from '../workshop.js';

// Each loop runs from the heel (-Z) to the closed toe (+Z).
// Shrinking and moving the top loop rearward forms the vamp over the toes.
function rubberUpper(parent,side,metric){
  const rubber=paint('#302e2b',{roughness:.57,side:THREE.DoubleSide});
  const sole=paint('#49443e',{roughness:.81});
  const rows=[
    [.001,.039,.116,0],[.006,.045,.125,0],[.013,.046,.127,0],
    [.027,.046,.125,0],[.036,.043,.115,-.004],[.040,.035,.080,-.028],
    [.041,.033,.077,-.029],[.034,.032,.076,-.029],[.012,.030,.072,-.028],
    [.013,0,0,-.036]
  ];
  const pos=[],index=[],sides=32;
  function point(row,a){
    const [y,rx,rz,center]=rows[row], end=Math.cos(a), across=Math.sin(a);
    const toe=Math.max(0,end), heel=Math.max(0,-end);
    const toeLift=.004*toe**3;
    return [rx*Math.sign(across)*Math.abs(across)**.80*(1+.13*end-.035*Math.cos(2*a))+side*.006*toe**2,
      y+toeLift+(row>=4 && row<=7?.009*heel**2:0),
      (center+rz*(end+.30*toe*(1-toe)))*(metric?1:1.01)];
  }
  for(let j=0;j<rows.length;j++)for(let i=0;i<=sides;i++){
    pos.push(...point(j,2*Math.PI*i/sides));
    if(j&&i){const b=j*(sides+1)+i;index.push(b-sides-2,b-sides-1,b,b-sides-2,b,b-1);}
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(index);
  g.addGroup(0,2*sides*6,0);g.addGroup(2*sides*6,index.length-2*sides*6,1);
  g.computeVertexNormals();mesh(parent,g,[sole,rubber]);
  // Close the tread face with downward-facing triangles.
  const floor=new THREE.BufferGeometry(),outline=[0,.001,0],fan=[];
  for(let i=0;i<=sides;i++){
    outline.push(...point(0,2*Math.PI*i/sides));
    if(i)fan.push(0,i+1,i);
  }
  floor.setAttribute('position',new THREE.Float32BufferAttribute(outline,3));floor.setIndex(fan);
  floor.computeVertexNormals();mesh(parent,floor,sole);
  for(const row of [2,6]){
    const points=Array.from({length:41},(_,i)=>point(row,2*Math.PI*i/40));
    wire(parent,points,.0017,sole,48,5);
  }
  // A flattened rubber band follows the back wall and merges into both quarters.
  const bandVertices=[], bandIndices=[];
  const section=[[0,0],[0,.007],[.003,.008],[.004,.001]];
  for(let i=0;i<=12;i++){
    const t=i/12, a=Math.PI+(t-.5)*1.8, arch=Math.sin(Math.PI*t);
    const [x,y,z]=point(4,a);
    for(const [inset,height] of section){
      bandVertices.push(x-inset*Math.sin(a),y-.004+.021*arch+height,z-inset*Math.cos(a));
    }
    if(i===0)continue;
    for(let j=0;j<4;j++){
      const front=4*i+j, next=4*i+(j+1)%4;
      bandIndices.push(front-4,front,next,next,next-4,front-4);
    }
  }
  const band=new THREE.BufferGeometry();
  band.setAttribute('position',new THREE.Float32BufferAttribute(bandVertices,3));
  band.setIndex(bandIndices);band.computeVertexNormals();mesh(parent,band,rubber);
  // Crosswise ribs follow the crown and wrap down the sides of the toe.
  for(const fraction of [.64,.74,.84]){
    const points=Array.from({length:13},(_,i)=>{
      const t=(i-6)/6;
      const a=t*Math.acos(fraction);
      const ribZ=point(3,0)[2]*(fraction-.085*t*t);
      const shoulder=point(4,a);
      const [outer,inner]=ribZ>shoulder[2]?[point(3,a),shoulder]:[shoulder,point(5,a)];
      const blend=(outer[2]-ribZ)/(outer[2]-inner[2]);
      return [outer[0]+(inner[0]-outer[0])*blend,outer[1]+(inner[1]-outer[1])*blend+.001,ribZ];
    });
    wire(parent,points,.0017,sole,16,5);
  }
}

export function createGomusin(options={}){
  const {stage,part,finish}=setup('gomusin',options);
  const shoes=[-1,1].map(side=>{
    const shoe=part(side<0?'left':'right',stage,side*.049,0,side*.008);
    shoe.rotation.y=side*.012;
    rubberUpper(shoe,side,options.proportions==='metric');
    return shoe;
  });
  return finish(1.7,(_t,u)=>{
    shoes.forEach((shoe,i)=>{
      const start=.08+i*.23, step=hop(seg(u,start,start+.34));
      shoe.position.y=.040*step;
      shoe.rotation.x=-.20*step;
    });
  });
}
