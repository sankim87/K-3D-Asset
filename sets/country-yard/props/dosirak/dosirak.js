import * as THREE from 'three';
import {setup,mesh,paint,bulb,bevelBox,ease,seg,hop} from '../workshop.js';

// Rounded rectangular loops form a thin pressed wall and a rolled lip.
function tin(parent,rows,material){
  const vertices=[],indices=[],corners=6, count=4*(corners+1);
  for(const [row,[w,d,y,r]] of rows.entries()){
    for(let c=0;c<4;c++){
      const sx=[1,-1,-1,1][c],sz=[1,1,-1,-1][c];
      for(let i=0;i<=corners;i++){
        const a=(c+i/corners)*Math.PI/2;
        vertices.push(sx*(w/2-r)+r*Math.cos(a),y,sz*(d/2-r)+r*Math.sin(a));
        if(row){
          const n=c*(corners+1)+i,b=row*count+n,next=row*count+(n+1)%count;
          indices.push(b-count,b,next,next,next-count,b-count);
        }
      }
    }
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  g.setIndex(indices);g.computeVertexNormals();mesh(parent,g,material);
}

export function createDosirak(options={}){
  const {stage,part,finish}=setup('dosirak',options),tray=part('tray',stage);
  const gold=paint('#bd9a4d',{metalness:.63,roughness:.37,side:THREE.DoubleSide});
  if(options.proportions!=='metric')tray.scale.y=1.08;
  tin(tray,[[.002,.002,.002,.0006],[.177,.109,.002,.014],[.184,.116,.007,.017],[.188,.120,.038,.017],[.190,.122,.040,.018],[.188,.121,.042,.017],[.184,.116,.039,.016],[.179,.111,.008,.015],[.002,.002,.006,.0006]],gold);
  const rice=paint('#eee5cc'),white=paint('#f6edce'),kimchi=paint('#a64225');
  bulb(tray,.115,.035,.099,rice,-.031,.025,0,20,9);
  for(let i=0;i<38;i++){
    const a=i*2.39996,r=Math.sqrt((i+.5)/38);
    const grain=bulb(tray,.006,.002,.003,rice,-.031+.05*r*Math.cos(a),.025+.017*Math.sqrt(1-r*r),.044*r*Math.sin(a),6,4);
    grain.rotation.y=a;
  }
  for(let i=0;i<10;i++){
    const leaf=bevelBox(tray,.035,.007,.020,.002,kimchi,.045+.014*Math.sin(i*3),.019+.002*(i%4),-.035+.008*i);
    leaf.rotation.y=i*.9;
  }
  const egg=part('egg',tray,-.034,.040,.020);
  bulb(egg,.070,.008,.052,white,0,0,0,20,8);
  bulb(egg,.027,.013,.026,'#e8a12d',-.004,.005,.002,16,7);
  const lid=part('lid',tray,.028,.047,-.048);
  tin(lid,[[.194,.126,-.004,.019],[.194,.126,.001,.019],[.188,.120,.005,.017],[.159,.091,.005,.014],[.153,.085,.007,.013],[.002,.002,.007,.0006]],gold);
  lid.rotation.y=-.08;
  return finish(2,(_t,u)=>{
    const open=ease(seg(u,.08,.43))*(1-ease(seg(u,.62,.90)));
    lid.position.set(.028+.064*open,.047+.053*open,-.048-.035*open);
    lid.rotation.z=-.22*open;lid.rotation.y=-.08-.18*open;
    egg.position.y=.040+.010*hop(seg(u,.43,.61));
  });
}
