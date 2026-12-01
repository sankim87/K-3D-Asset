import * as THREE from 'three';
import {setup,mesh,paint,wire,hop,seg} from '../workshop.js';

// Each loop runs from the heel (-Z) to the closed toe (+Z).
// Shrinking and moving the top loop rearward forms the vamp over the toes.
function rubberUpper(parent,side,metric){
  const rubber=paint('#282825',{roughness:.57,side:THREE.DoubleSide});
  const sole=paint('#393833',{roughness:.81});
  const rows=[
    [.001,.039,.116,0],[.006,.045,.125,0],[.013,.046,.127,0],
    [.027,.046,.125,0],[.039,.043,.113,-.004],[.044,.031,.072,-.035],
    [.045,.029,.068,-.037],[.038,.027,.065,-.037],[.014,.025,.064,-.036],
    [.013,0,0,-.036]
  ];
  const pos=[],index=[],sides=40;
  function point(row,a){
    const [y,rx,rz,center]=rows[row], end=Math.cos(a), across=Math.sin(a);
    const toe=Math.max(0,end), heel=Math.max(0,-end);
    const toeLift=.013*toe**3;
    return [rx*across*(1+.19*end)+side*.006*toe**2,
      y+toeLift+(row>=4 && row<=7?.009*heel**2:0),
      (center+rz*end)*(metric?1:.96)];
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
  for(const k of [.54,.63,.72]){
    const points=Array.from({length:13},(_,i)=>{
      const a=(i/12-.5)*2.35;
      return new THREE.Vector3(...point(4,a)).lerp(new THREE.Vector3(...point(5,a)),k).add(new THREE.Vector3(0,.001,0)).toArray();
    });
    wire(parent,points,.0013,rubber,16,5);
  }
}

export function createGomusin(options={}){
  const {stage,part,finish}=setup('gomusin',options);
  const shoes=[-1,1].map(side=>{
    const shoe=part(side<0?'left':'right',stage,side*.060,0,side*.018);
    shoe.rotation.y=side*.075;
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
