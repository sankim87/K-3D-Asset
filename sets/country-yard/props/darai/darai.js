import * as THREE from 'three';
import {finishMaterial} from '../surfaces.js';
import {setup,group,paint,texture,lathe,ring,rod,cyl,wear,bulb,seg,ease,easeInCubic,hop,TAU} from '../workshop.js';

export function createDarai(options={}) {
  const {stage,part,finish}=setup('darai',options);
  const basin=part('basin'), rim=part('rim',basin), dust=part('dustPuffs',stage);

  if(options.proportions==='metric')stage.scale.set(.40/.412,1,.40/.412);

  // Procedural UV-mapped rubber tub texture:
  // Lathe UV v goes from 0 (outer bottom center) -> outer wall -> rim -> inner wall -> 1 (inner bottom center).
  const daraiMap=texture((c,s)=>{
    const w=s, h=s;
    c.fillStyle='#bd3128';c.fillRect(0,0,w,h);

    // Subtle weathered fading along outer bottom & rim
    const grad=c.createLinearGradient(0,0,0,h);
    grad.addColorStop(0.0,'rgba(92,48,36,.38)');
    grad.addColorStop(0.24,'rgba(189,49,40,0)');
    grad.addColorStop(0.45,'rgba(220,165,140,.14)');
    grad.addColorStop(0.60,'rgba(189,49,40,0)');
    grad.addColorStop(1.0,'rgba(107,90,67,.35)');
    c.fillStyle=grad;c.fillRect(0,0,w,h);

    // Fine realistic chalky mineral tide mark ~65% up the inner wall (canvas y ~ 0.25)
    const frac=x=>x-Math.floor(x);
    for(let i=0;i<2200;i++){
      const rx=frac(Math.sin(i*17.7)*43873)*w;
      const ht=frac(Math.sin(i*7.3+.2)*6313);
      const waveY=Math.sin(rx/w*TAU*4)*.003*h + Math.cos(rx/w*TAU*9)*.002*h;
      const bandY=h*.25 + waveY + (ht-.5)*h*.018;
      if(Math.sin(rx*.04)+ht<-.35)continue;
      c.fillStyle=i%4?'rgba(218,184,168,.36)':'rgba(235,208,194,.52)';
      c.fillRect(rx,bandY,1.5+(i%2),1.5+(i%2));
    }

    // Crisp multi-directional scuff scratches on floor & walls
    for(let i=0;i<360;i++){
      const x1=frac(Math.sin(i*31.1)*19381)*w;
      const y1=(.10+.86*frac(Math.sin(i*13.7)*8219))*h;
      const len=10+frac(Math.sin(i*5.9)*4311)*44;
      const ang=frac(Math.sin(i*23.3)*9913)*TAU;
      c.strokeStyle=i%3?'rgba(232,188,168,.28)':'rgba(155,48,38,.22)';
      c.lineWidth=.8+(i%2)*.5;
      c.beginPath();c.moveTo(x1,y1);c.lineTo(x1+Math.cos(ang)*len,y1+Math.sin(ang)*len*.5);c.stroke();
    }
  },1024);

  const red=finishMaterial(paint('#ffffff',{map:daraiMap,side:THREE.DoubleSide,flatShading:false}),'rubber',{age:.5,fade:.18,normalScale:.16});
  const rimRed=finishMaterial(paint('#bf332a',{side:THREE.DoubleSide,flatShading:false}),'rubber',{age:.40,fade:.18,normalScale:.18});

  function distort(o, withDimple=false) {
    const a=o.geometry.attributes.position;
    for(let i=0;i<a.count;i++){
      const x=a.getX(i), y=a.getY(i), z=a.getZ(i), t=Math.atan2(x,z), w=Math.pow(Math.max(0,y)/.30,2);
      const wobble=w*(.010*Math.cos(3*t+.65)+.007*Math.sin(5*t));
      let nx=x*(1+wobble), ny=y+w*(.0045*Math.sin(t*3)+.0025*Math.cos(t*5)), nz=z*(1+wobble);
      // Slight inward dip on back-right rim & small thumb dent on lower front-right side matching reference
      const backDip=Math.exp(-Math.pow(t-2.4,2)/.09)*w*.018;
      ny-=backDip;
      if(withDimple){
        const r=Math.hypot(x,z);
        if(i%11>=2 && i%11<=5){
          nx+=.004*Math.cos(16*t)*Math.sin(t);
          nz+=.004*Math.cos(16*t)*Math.cos(t);
        }
        const dent=Math.exp(-((t-.62)**2/.025 + (y-.095)**2/.0012))*(r>.28?1:0);
        nx-=Math.sin(t)*dent*.014;nz-=Math.cos(t)*dent*.014;
      }
      a.setXYZ(i,nx,ny,nz);
    }
    o.geometry.computeVertexNormals();
    wear(o,.08);
  }

  distort(lathe(basin,[
    [.001,0],[.264,0],[.282,.009],[.293,.035],[.373,.265],[.389,.285],
    [.367,.280],[.352,.251],[.275,.047],[.260,.027],[.001,.026]
  ],red,48),true);

  distort(lathe(rim,[
    [.369,.270],[.391,.265],[.412,.277],[.412,.301],[.394,.310],[.372,.306],[.364,.288],[.368,.276]
  ],rimRed,48),false);

  // Molded underside foot rings, 8 radial structural ribs & central injection gate boss
  // Exposed as the basin rolls up on its rim.
  for(const rr of [.252,.165]){
    const foot=ring(basin,rr,.0055,rimRed,0,.003,0,48,8);
    foot.rotation.x=Math.PI/2;
  }
  for(let k=0;k<8;k++){
    const a=k*TAU/8;
    rod(basin,[.030*Math.sin(a),.002,.030*Math.cos(a)],[.250*Math.sin(a),.002,.250*Math.cos(a)],.004,rimRed,6);
  }
  cyl(basin,.022,.024,.005,rimRed,0,.002,0,16);

  const puffs=[];
  for(let i=0;i<4;i++){
    const g=group(dust,'dust'+i,0,.027);
    const m=paint('#bdac8e',{transparent:true,depthWrite:false});
    for(const [ox,oy,oz,sr] of [[0,0,0,.095],[.04,.02,.02,.065],[-.035,.015,-.02,.060]]){
      bulb(g,sr,sr*.58,sr*.8,m,ox,oy,oz,10,6);
    }
    puffs.push([g,m]);
  }

  // Use the actual rim, foot and ribs, including the asymmetric thumb dent.
  // Sample the profile vertices once, then project them on the floor normal.
  basin.updateMatrixWorld(true);
  const support=[];
  basin.traverse(o=>{
    if(!o.isMesh)return;
    const p=o.geometry.attributes.position;
    for(let i=0;i<p.count;i++)support.push(new THREE.Vector3().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld));
  });
  const floor=Math.min(...support.map(p=>p.y));
  const axisY=new THREE.Vector3(0,1,0), axisZ=new THREE.Vector3(0,0,1);
  const turn=new THREE.Quaternion(), tilt=new THREE.Quaternion(), normal=new THREE.Vector3();
  return finish(2.5,(_t,u)=>{
    const spin=seg(u,.19,.80);
    const angle=1.2*ease(seg(u,.07,.23))*(1-spin)-.07*hop(seg(u,0,.07));
    const phi=TAU*5*easeInCubic(spin);
    turn.setFromAxisAngle(axisY,phi);tilt.setFromAxisAngle(axisZ,angle);
    basin.quaternion.copy(turn).multiply(tilt).multiply(turn.invert());
    const squash=.10*hop(seg(u,.80,.832));
    basin.scale.set(1+squash/2,1-squash,1+squash/2);
    if(angle || squash){
      normal.copy(axisY).applyQuaternion(turn.copy(basin.quaternion).invert()).multiply(basin.scale);
      let low=Infinity;
      for(const p of support)low=Math.min(low,normal.dot(p));
      basin.position.y=floor-low;
    }
    puffs.forEach(([g,m],i)=>{
      const q=seg(u,.80+i*.008,.925+i*.008);
      g.visible=q>0 && q<1;m.opacity=g.visible?.6*(1-q):0;
      if(!g.visible)return;
      const a=i*TAU/4+.3;
      g.position.set((.32+.16*q)*Math.sin(a),.027+.06*q,(.32+.16*q)*Math.cos(a));
      g.scale.setScalar(.5+q);
    });
  });
}
