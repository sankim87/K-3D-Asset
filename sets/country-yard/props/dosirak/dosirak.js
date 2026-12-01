import * as THREE from 'three';
import {setup,mesh,paint,texture,bulb,ease,seg,hop} from '../workshop.js';

// Rounded rectangular loops form a thin pressed wall and a rolled lip.
function tin(parent,rows,material){
  const vertices=[],indices=[],uv=[],corners=6, count=4*(corners+1);
  for(const [row,[w,d,y,r]] of rows.entries()){
    for(let c=0;c<4;c++){
      const sx=[1,-1,-1,1][c],sz=[1,1,-1,-1][c];
      for(let i=0;i<=corners;i++){
        const a=(c+i/corners)*Math.PI/2;
        const x=sx*(w/2-r)+r*Math.cos(a), z=sz*(d/2-r)+r*Math.sin(a);
        vertices.push(x,y,z);uv.push(.5+x/.2,.5+z/.14+y*.9);
        if(row){
          const n=c*(corners+1)+i,b=row*count+n,next=row*count+(n+1)%count;
          indices.push(b-count,b,next,next,next-count,b-count);
        }
      }
    }
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(indices);g.computeVertexNormals();mesh(parent,g,material);
}

export function createDosirak(options={}){
  const {stage,part,finish}=setup('dosirak',options),tray=part('tray',stage);
  const patina=texture((c,n)=>{
    c.fillStyle='#ba944c';c.fillRect(0,0,n,n);
    for(let i=0;i<6200;i++){
      const x=(i*193+Math.floor(i/n)*31)%n,y=(i*139+Math.floor(i/n)*71)%n;
      c.fillStyle=i%5?'rgba(72,53,29,.20)':'rgba(231,208,165,.42)';
      c.fillRect(x,y,i%13===0?7:1.5,1);
    }
  });
  const gold=paint('#ffffff',{map:patina,metalness:.67,roughness:.48,side:THREE.DoubleSide});
  if(options.proportions!=='metric')tray.scale.set(1,1.34,1.12);
  tin(tray,[[.002,.002,.002,.0006],[.177,.109,.002,.020],[.184,.116,.007,.022],[.188,.120,.038,.023],[.190,.122,.040,.024],[.188,.121,.042,.023],[.184,.116,.039,.022],[.179,.111,.008,.020],[.002,.002,.006,.0006]],gold);
  const rice=paint('#eee5cc'),white=paint('#f6edce');
  bulb(tray,.115,.035,.099,rice,-.031,.025,0,20,9);
  for(let i=0;i<90;i++){
    const a=i*2.39996,r=Math.sqrt((i+.5)/90);
    const grain=bulb(tray,.0065,.003,.0038,rice,-.031+.05*r*Math.cos(a),.026+.017*Math.sqrt(1-r*r*.84),.044*r*Math.sin(a),6,4);
    grain.rotation.y=a;
  }
  const kimchi=paint('#ffffff',{side:THREE.DoubleSide,roughness:.52,vertexColors:true});
  const leafColours=['#963515','#b3421e','#c05927','#a9431b'];
  const midrib=new THREE.Color('#dc9454');
  for(let i=0;i<10;i++){
    const ribbon=new THREE.PlaneGeometry(.041,.022,4,2);
    ribbon.rotateX(-Math.PI/2);
    const v=ribbon.attributes.position;
    const colours=[],leafColour=new THREE.Color(leafColours[i%leafColours.length]);
    for(let j=0;j<v.count;j++){
      const x=v.getX(j),z=v.getZ(j);
      const colour=leafColour.clone().lerp(midrib,Math.abs(z)<.001?.64:.08*(j%3));
      colours.push(colour.r,colour.g,colour.b);
      v.setXYZ(j,x,.004*Math.sin(x*160+i)+.004*Math.cos(z*210+i),z*(1+.14*Math.cos(x*350+i)));
    }
    ribbon.setAttribute('color',new THREE.Float32BufferAttribute(colours,3));
    ribbon.computeVertexNormals();
    const leaf=mesh(tray,ribbon,kimchi,.048+.012*Math.sin(i*3),.024+.002*(i%4),-.035+.008*i);
    leaf.rotation.y=i*.71;
  }
  const egg=part('egg',tray,-.012,.043,.020);
  const albumen=bulb(egg,.090,.009,.065,white,0,0,0,20,8);
  const edge=albumen.geometry.attributes.position;
  for(let i=0;i<edge.count;i++){
    const x=edge.getX(i),z=edge.getZ(i),a=Math.atan2(z,x);
    const r=1+.062*Math.sin(5*a)+.047*Math.cos(3*a);
    edge.setXYZ(i,r*x,edge.getY(i),r*z);
  }
  albumen.geometry.computeVertexNormals();
  bulb(egg,.036,.013,.034,'#e8a12d',-.004,.005,.002,16,7);
  const lid=part('lid',tray,.017,.046,-.064);
  tin(lid,[[.194,.126,-.004,.026],[.194,.126,.001,.026],[.188,.120,.005,.024],[.161,.093,.005,.014],[.158,.090,.004,.014],[.155,.087,.004,.013],[.152,.084,.007,.013],[.148,.080,.007,.012],[.002,.002,.007,.0006]],gold);
  lid.rotation.y=.015;
  return finish(2,(_t,u)=>{
    const open=ease(seg(u,.08,.43))*(1-ease(seg(u,.62,.90)));
    lid.position.set(.017+.064*open,.046+.053*open,-.064-.035*open);
    lid.rotation.z=-.22*open;lid.rotation.y=.015-.18*open;
    egg.position.y=.043+.010*hop(seg(u,.43,.61));
  });
}
