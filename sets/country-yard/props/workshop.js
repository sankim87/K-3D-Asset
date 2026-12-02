import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const clamp = x => Math.max(0, Math.min(1, x));
export const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
export const pulse = (t, start, end) => Math.sin(Math.PI * clamp((t-start)/(end-start)));
export const seg = (u, start, end) => clamp((u-start)/(end-start));
export const easeInCubic = x => x ** 3;
export const easeOutCubic = x => 1 - (1-x) ** 3;
export const easeOutBack = (x, s=1.70158) => 1 + (s+1)*(x-1)**3 + s*(x-1)**2;
export const spring = (x, hz=3, damp=5) => Math.exp(-damp*x)*Math.cos(TAU*hz*x);
export const hop = x => 4*x*(1-x);
export const wave = (t, hz) => Math.sin(TAU * hz * t);
export const v = a => new THREE.Vector3(...a);
export const paint = (color, props={}) => new THREE.MeshStandardMaterial({color, roughness:.76, flatShading:false, ...props});

export function group(parent, name, x=0,y=0,z=0) {
  const g = new THREE.Group(); g.name=name; g.position.set(x,y,z); parent.add(g); return g;
}

export function mesh(parent, geometry, material, x=0,y=0,z=0) {
  const m=new THREE.Mesh(geometry, typeof material==='object'?material:paint(material));
  m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true;
  m.name=parent.name+'-surface-'+(parent.children.length+1); parent.add(m); return m;
}

export function smoothNormals(o) {
  o.geometry.computeVertexNormals();
  return o;
}

export const box = (p,w,h,d,m,x=0,y=0,z=0) => mesh(p,new THREE.BoxGeometry(w,h,d),m,x,y,z);

export function bevelBox(p,w,h,d,r,m,x=0,y=0,z=0,segs=3) {
  const rr=Math.min(r, w*.35, h*.35, d*.35);
  const iw=Math.max(1e-4, w-2*rr), ih=Math.max(1e-4, h-2*rr), id=Math.max(1e-4, d-2*rr);
  const shape=new THREE.Shape(), hx=iw/2, hy=ih/2;
  shape.moveTo(-hx,-hy); shape.lineTo(hx,-hy); shape.lineTo(hx,hy); shape.lineTo(-hx,hy); shape.closePath();
  const g=new THREE.ExtrudeGeometry(shape,{depth:id,bevelEnabled:true,bevelThickness:rr,bevelSize:rr,bevelSegments:segs,curveSegments:segs});
  g.translate(0,0,-id/2);
  g.computeVertexNormals();
  const pos=g.attributes.position, norm=g.attributes.normal, uv=g.attributes.uv;
  for(let i=0;i<pos.count;i++){
    const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i);
    const nx=Math.abs(norm.getX(i)), ny=Math.abs(norm.getY(i)), nz=Math.abs(norm.getZ(i));
    if(nx>=ny && nx>=nz) uv.setXY(i, pz/d+.5, py/h+.5);
    else if(ny>=nx && ny>=nz) uv.setXY(i, px/w+.5, pz/d+.5);
    else uv.setXY(i, px/w+.5, py/h+.5);
  }
  uv.needsUpdate=true;
  return mesh(p,g,m,x,y,z);
}

export const cyl = (p,rt,rb,h,m,x=0,y=0,z=0,n=24) => mesh(p,new THREE.CylinderGeometry(rt,rb,h,n),m,x,y,z);

export function bulb(p,w,h,d,m,x=0,y=0,z=0,n=24,rings=14) {
  const o=mesh(p,new THREE.SphereGeometry(1,n,rings),m,x,y,z);o.scale.set(w/2,h/2,d/2);return o;
}

export function rod(p,a,b,r,m,n=12,r2=r) {
  const A=v(a), B=v(b), delta=B.clone().sub(A), mid=A.clone().lerp(B,.5);
  const o=cyl(p,r2,r,delta.length(),m,mid.x,mid.y,mid.z,n);
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());return o;
}

export function wire(p,points,r,m,steps=24,sides=10) {
  return mesh(p,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(v)),steps,r,sides,false),m);
}

export const lathe = (p,profile,m,n=36,x=0,y=0,z=0) => mesh(p,new THREE.LatheGeometry(profile.map(a=>new THREE.Vector2(...a)),n),m,x,y,z);
export const ring = (p,r,t,m,x=0,y=0,z=0,n=36,sides=12) => mesh(p,new THREE.TorusGeometry(r,t,sides,n),m,x,y,z);

export function texture(draw,size=512) {
  const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
  draw(canvas.getContext('2d'),size);const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8;return map;
}

export function clothPattern() {
  return texture((c,s)=>{
    // Saturated raspberry cotton: 80s market-stall mompe prints were loud, not pastel.
    c.fillStyle='#d8285e';c.fillRect(0,0,s,s);
    // Subtle mottled dye variation across the printed cotton
    for(let i=0;i<160;i++){
      const fx=((i*193)%499)/499*s, fy=((i*317)%503)/503*s, rad=16+(i%5)*9;
      c.fillStyle=i%2?'rgba(244,70,120,.08)':'rgba(140,16,56,.07)';
      c.beginPath();c.arc(fx,fy,rad,0,TAU);c.fill();
    }
    const sc=s/256;
    for(const [x,y,r,ang] of [[46,58,38,.3],[170,146,41,1.2],[218,30,28,.7],[50,206,33,1.5]]) {
      c.save();c.translate(x*sc,y*sc);c.rotate(ang);
      const R=r*sc;
      for(const [dx,dy,a] of [[R*.94,R*.75,-.7],[-R*.90,-R*.73,-.6]]) {
        c.fillStyle='#3f9a48';c.beginPath();c.ellipse(dx,dy,R*.32,R*.72,a,0,TAU);c.fill();
      }
      for(let i=0;i<5;i++){
        c.rotate(TAU/5);
        c.fillStyle='#fffaf0';c.beginPath();c.ellipse(0,-R*.54,R*.40,R*.58,0,0,TAU);c.fill();
      }
      c.fillStyle='#ffbf1a';c.beginPath();c.arc(0,0,R*.26,0,TAU);c.fill();
      c.restore();
    }
  },512);
}

// Ring profiles are ordered vertically; shared UV bands keep prints continuous over hinges.
export function shell(p, rows, material, sides=24, uvAt=i=>i/(rows.length-1)) {
  const pos=[],uv=[],indices=[];
  rows.forEach(([y,rx,rz,dx=0,dz=0],j)=>{
    for(let i=0;i<=sides;i++){
      const a=i/sides*TAU;pos.push(dx+rx*Math.sin(a),y,dz+rz*Math.cos(a));uv.push(i/sides,uvAt(j));
      if(j&&i){const b=j*(sides+1)+i;indices.push(b-sides-2,b-sides-1,b,b-sides-2,b,b-1);}
    }
  });
  const geo=new THREE.BufferGeometry();geo.setIndex(indices);geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
  return mesh(p,geo,material);
}

export function wear(object, amount=.07) {
  object.material=object.material.clone();
  const g=object.geometry, a=g.attributes.position, colors=[];
  for(let i=0;i<a.count;i++){
    const px=a.getX(i), py=a.getY(i), pz=a.getZ(i);
    const n=.5+.35*Math.sin(px*113+py*71+pz*53)+.15*Math.cos(px*23-py*47+pz*89);
    const k=1-amount*n;
    colors.push(k,k,k);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));object.material.vertexColors=true;
}

const groundSamplers = new WeakMap();

// Sample the active clip without advancing the caller's clock or resolving its promise.
export function checkGround(api, steps=90) {
  const sample=groundSamplers.get(api);
  if (!sample || !Number.isInteger(steps) || steps<1) throw new RangeError('Expected a live prop and positive integer steps');
  return sample(steps);
}

export function setup(name, options={}) {
  const root=new THREE.Group();root.name=name;
  const stage=group(root,'motion');const parts={};
  function part(n,p=stage,x=0,y=0,z=0){return parts[n]=group(p,n,x,y,z);}
  function finish(seconds,animate,onStart) {
    const poses=[],geo=new Set(),mats=new Set(),textures=new Set(); let triangles=0;
    root.traverse(o=>{
      if(o!==root && o.isGroup)poses.push([o,o.position.clone(),o.quaternion.clone(),o.scale.clone()]);
      if(!o.isMesh)return;
      geo.add(o.geometry);triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;
      for(const m of [].concat(o.material)){mats.add(m);for(const value of Object.values(m))if(value?.isTexture)textures.add(value);}
    });
    let idle=0,elapsed=null,resolve=null,disposed=false,groundShift=0;
    const fade=.15;
    const idleWeight=s=>1-clamp(Math.min(s,seconds-s)/fade);
    // Integral of the two linear ramps, independent of frame rate.
    function idleTime(s){
      const enter=Math.min(s,fade), leave=Math.max(0,s-seconds+fade);
      return enter-enter*enter/(2*fade)+leave*leave/(2*fade);
    }
    function pose(t,u,active){
      for(const [o,p,q,s] of poses){o.position.copy(p);o.quaternion.copy(q);o.scale.copy(s);}
      animate(t,u,active,active?idleWeight(u*seconds):1);
      stage.position.y+=groundShift;
    }
    const api={root,parts,triangles,idleEnabled:options.idle!==false,
      update(dt){
        if(disposed||!Number.isFinite(dt)||dt<0)return;
        if(api.idleEnabled){
          idle+=elapsed===null?dt:idleTime(Math.min(seconds,elapsed+dt))-idleTime(elapsed)+Math.max(0,elapsed+dt-seconds);
        }
        if(elapsed!==null){elapsed+=dt;if(elapsed>=seconds){elapsed=null;resolve?.();resolve=null;}}
        pose(api.idleEnabled?idle:0,elapsed===null?0:elapsed/seconds,elapsed!==null);
      },
      playGag(){
        if(disposed)return Promise.resolve();
        onStart?.(api.idleEnabled?idle:0);resolve?.();elapsed=0;
        const task=new Promise(done=>{resolve=done;});api.update(0);return task;
      },
      dispose(){groundSamplers.delete(api);disposed=true;resolve?.();resolve=null;root.removeFromParent();for(const x of [...geo,...mats,...textures])x.dispose();}
    };
    root.userData.sculptRuntime={parts:Object.keys(parts),front:'+Z',metersPerUnit:1};
    api.update(0);root.updateMatrixWorld(true);
    const vertex=new THREE.Vector3();let lowest=Infinity;
    root.traverseVisible(o=>{
      if(!o.isMesh)return;
      const positions=o.geometry.attributes.position;
      for(let i=0;i<positions.count;i++)lowest=Math.min(lowest,vertex.fromBufferAttribute(positions,i).applyMatrix4(o.matrixWorld).y);
    });
    groundShift=Number.isFinite(lowest)?-lowest:0;
    groundSamplers.set(api,steps=>{
      const bounds=new THREE.Box3();
      let minY=Infinity;
      try{
        for(let i=0;i<=steps;i++){
          pose(0,i/steps,true);
          root.updateWorldMatrix(true,true);
          bounds.makeEmpty();
          root.traverseVisible(o=>{
            if(!o.isMesh)return;
            const positions=o.geometry.attributes.position;
            for(let j=0;j<positions.count;j++)bounds.expandByPoint(vertex.fromBufferAttribute(positions,j).applyMatrix4(o.matrixWorld));
          });
          minY=Math.min(minY,bounds.min.y);
          if(bounds.min.y < -.002)console.warn(name,'below ground at',i/steps,bounds.min.y);
        }
      }finally{api.update(0);root.updateWorldMatrix(true,true);}
      return minY;
    });
    console.info(name,triangles,'triangles');api.update(0);return api;
  }
  return {root,stage,parts,part,finish};
}

// Beveled casing without floating triangle artifacts.
export function chippedBox(parent,w,h,d,material,x=0,y=0,z=0,chipColor='#b19672',count=22) {
  const r=Math.min(w,h,d)*.028;
  return bevelBox(parent,w,h,d,r,material,x,y,z,2);
}
