import * as THREE from 'three';
import {mesh, texture, paint} from './workshop.js';

// Extrude the front outline independently of depth so thin bezels retain rounded corners.
export function casing(parent,w,h,d,r,m,x,y,z) {
  const a=w/2,b=h/2,s=new THREE.Shape();
  s.moveTo(-a+r,-b); s.lineTo(a-r,-b); s.quadraticCurveTo(a,-b,a,-b+r);
  s.lineTo(a,b-r); s.quadraticCurveTo(a,b,a-r,b);
  s.lineTo(-a+r,b); s.quadraticCurveTo(-a,b,-a,b-r);
  s.lineTo(-a,-b+r); s.quadraticCurveTo(-a,-b,-a+r,-b);
  const bevel=Math.min(d*.17,r*.22);
  const g=new THREE.ExtrudeGeometry(s,{depth:d-2*bevel,curveSegments:4,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1});
  g.translate(0,0,bevel-d/2);
  return mesh(parent,g,m,x,y,z);
}

export function printFace(parent,w,h,x,y,z,draw) {
  const map=texture(draw,256);
  const material=paint('white',{map,transparent:true,depthWrite:false,roughness:.72});
  return mesh(parent,new THREE.PlaneGeometry(w,h),material,x,y,z);
}
