import * as THREE from 'three';
import {RoomEnvironment} from './vendor/RoomEnvironment.js';

// A window-sized highlight reveals the difference between fired glaze, rubber and bare metal.
export function lightStudio(scene,renderer) {
  const room=new RoomEnvironment(),pmrem=new THREE.PMREMGenerator(renderer);
  const environment=pmrem.fromScene(room,.04);
  scene.environment=environment.texture;scene.environmentIntensity=.55;
  room.dispose();pmrem.dispose();
  const fill=new THREE.HemisphereLight(0xfffaf3,0xbba993,.48);
  const key=new THREE.DirectionalLight(0xfff6eb,1.42);
  key.position.set(-2.4,8,3.1);key.castShadow=true;
  key.shadow.mapSize.set(2048,2048);key.shadow.normalBias=.0014;key.shadow.bias=-.00018;
  key.shadow.radius=3.5;key.shadow.blurSamples=8;
  const bounce=new THREE.DirectionalLight(0xffe7cd,.38);
  bounce.position.set(2.8,2.4,2.6);
  const rim=new THREE.DirectionalLight(0xe4f0ff,.34);
  rim.position.set(2.2,4.5,-3.6);
  scene.add(fill,key,key.target,bounce,rim);
  return {key,dispose(){scene.environment=null;environment.dispose();key.dispose();bounce.dispose();rim.dispose();scene.remove(fill,key,key.target,bounce,rim);}};
}
export const referenceAngles={
  mompe:[-3,7], 'walker-cart':[24,18], kimchi:[-53,33], tiller:[40,17],
  'village-speaker':[-10,8], jangdok:[18,18], darai:[17,32],
  'crt-tv':[15,13], 'rice-cooker':[-8,16], 'stand-fan':[40,16], 'rice-dispenser':[24,16],
  'yeontan-stove':[22,18], handcart:[32,32], popper:[133,19],
  'hojokban':[-30, 37], 'najeon-box':[-21, 44], 'yugi-setting':[-10, 32], 'gomusin':[41, 39], 'dosirak':[-18, 47],
  'numeric-pager':[-24,15], 'portable-cassette':[-20,17],
  'phone-booth':[22, 14], 'cargo-bike':[28, 16], 'nureongi':[34, 21],
  'dragonfly':[35, 22], 'butterfly':[35, 28],
};
export function cameraDirection(id){
  const [a,b]=referenceAngles[id].map(THREE.MathUtils.degToRad);
  return new THREE.Vector3(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b));
}

// Integrate a top-down height field into a contact shadow. A low wheel has a
// smaller penumbra than a basket suspended over it. The source is the live mesh.
export function makeContactShadow(root) {
  root.updateMatrixWorld(true);
  const box=new THREE.Box3(),v=new THREE.Vector3(),pieces=[];
  root.traverseVisible(o=>{
    if(!o.isMesh||o.material.transparent&&o.material.opacity<.4)return;
    const pts=o.geometry.attributes.position,world=new Float32Array(pts.count*3);
    for(let i=0;i<pts.count;i++){v.fromBufferAttribute(pts,i).applyMatrix4(o.matrixWorld);box.expandByPoint(v);v.toArray(world,i*3);}
    pieces.push([world,o.geometry.index?.array]);
  });
  const sz=box.getSize(new THREE.Vector3()),ctr=box.getCenter(new THREE.Vector3());
  const span=Math.max(sz.x,sz.z,sz.y*.48)*1.55,n=192,depth=new Float32Array(n*n).fill(Infinity);
  for(const [world,index] of pieces){
    const count=index?.length??world.length/3;
    for(let i=0;i<count;i+=3){
      const pts=[0,1,2].map(k=>{const j=3*(index?index[i+k]:i+k);return [(world[j]-ctr.x)/span*n+n/2,(world[j+2]-ctr.z)/span*n+n/2,world[j+1]-box.min.y];});
      const [[ax,ay,az],[bx,by,bz],[cx,cy,cz]]=pts,det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
      if(Math.abs(det)<1e-6)continue;
      for(let y=Math.max(0,Math.floor(Math.min(ay,by,cy)));y<=Math.min(n-1,Math.ceil(Math.max(ay,by,cy)));y++)
        for(let x=Math.max(0,Math.floor(Math.min(ax,bx,cx)));x<=Math.min(n-1,Math.ceil(Math.max(ax,bx,cx)));x++){
          const l=((by-cy)*(x+.5-cx)+(cx-bx)*(y+.5-cy))/det,m=((cy-ay)*(x+.5-cx)+(ax-cx)*(y+.5-cy))/det;
          if(l<0||m<0||l+m>1)continue;
          const k=y*n+x;depth[k]=Math.min(depth[k],az*l+bz*m+cz*(1-l-m));
        }
    }
  }
  const create=()=>{const c=document.createElement('canvas');c.width=c.height=n;return c;};
  const layer=create(),final=create(),ctx=layer.getContext('2d'),out=final.getContext('2d');
  for(const [height,opacity,blur] of [[.035,.33,1.65],[.15,.24,4.2],[.40,.15,7.3],[1,.08,10.5]]){
    const image=ctx.createImageData(n,n);for(let i=0;i<depth.length;i++){
      const a=Math.max(0,1-depth[i]/(span*height));image.data[i*4+3]=255*opacity*a;
    }
    ctx.putImageData(image,0,0);out.filter='blur('+blur+'px)';out.drawImage(layer,0,0);
  }
  const tex=new THREE.CanvasTexture(final);const material=new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,toneMapped:false});
  const shadow=new THREE.Mesh(new THREE.PlaneGeometry(span,span),material);shadow.rotation.x=-Math.PI/2;shadow.position.set(ctr.x,box.min.y-.0004,ctr.z);
  return {mesh:shadow,dispose(){shadow.removeFromParent();shadow.geometry.dispose();material.dispose();tex.dispose();}};
}

// Exploded view: top-level parts spread out from the prop's centre and nested parts
// spread inside their parent. Each top-level part is then lifted so its lowest visible
// vertex never sinks below the floor (y = 0), so nothing disappears under the ground.
const explodeVertex = new THREE.Vector3();
function lowestVisibleY(object) {
  let lowest = Infinity;
  object.traverseVisible(o => {
    if (!o.isMesh) return;
    const positions = o.geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      lowest = Math.min(lowest, explodeVertex.fromBufferAttribute(positions, i).applyMatrix4(o.matrixWorld).y);
    }
  });
  return lowest;
}
export function explodeParts(root, outer, inner, floor = 0) {
  root.updateMatrixWorld(true);
  const stage = root.children[0];
  if (!stage) return;
  // The centre is measured in world space but part positions live in the stage's space.
  const center = stage.worldToLocal(new THREE.Box3().setFromObject(root).getCenter(new THREE.Vector3()));
  stage.traverse(g => {
    if (!g.isGroup || g === stage) return;
    if (g.parent === stage) g.position.sub(center).multiplyScalar(outer).add(center);
    else g.position.multiplyScalar(inner);
  });
  stage.updateMatrixWorld(true);
  const scaleY = stage.getWorldScale(explodeVertex).y || 1;
  for (const g of stage.children) {
    if (!g.isGroup || !g.visible) continue;
    const lowest = lowestVisibleY(g);
    if (lowest < floor) {
      g.position.y += (floor - lowest) / scaleY;
      g.updateMatrixWorld(true);
    }
  }
}
