(()=>{var _r={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},vr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},P0=0,fc=1,I0=2;var Ta=1,jo=2,Ts=3,Es=0,Nn=1,ye=2,Di=0,Ea=1,mc=2,gc=3,_c=4,L0=5;var ws=100,D0=101,N0=102,U0=103,F0=104,O0=200,B0=201,z0=202,k0=203,G0=204,H0=205,V0=206,W0=207,X0=208,j0=209,q0=210,Y0=211,Z0=212,J0=213,K0=214,vc=0,yc=1,xc=2,qo=3,Mc=4,bc=5,Sc=6,Tc=7,$0=0,Q0=1,tu=2,_i=0,Ec=1,wc=2,Ac=3,wa=4,Rc=5,Cc=6,Pc=7;var Ic=300,As=301,Or=302,Yo=303,Zo=304,Aa=306,wn=1e3,Ri=1001,ho=1002,Dn=1003,eu=1004;var Ra=1005;var Mn=1006,Jo=1007;var Br=1008;var ti=1009,Lc=1010,Dc=1011,Rs=1012,Ko=1013,$i=1014,oi=1015,Ni=1016,$o=1017,Qo=1018,Cs=1020,Nc=35902,Uc=35899,nu=1021,iu=1022,vi=1023,yr=1026,zr=1027,tl=1028,el=1029,Ps=1030,Fc=1031;var Oc=1033,nl=33776,il=33777,rl=33778,sl=33779,Bc=35840,zc=35841,kc=35842,Gc=35843,Hc=36196,Vc=37492,Wc=37496,Xc=37488,jc=37489,qc=37490,Yc=37491,Zc=37808,Jc=37809,Kc=37810,$c=37811,Qc=37812,th=37813,eh=37814,nh=37815,ih=37816,rh=37817,sh=37818,ah=37819,oh=37820,lh=37821,ch=36492,hh=36494,uh=36495,dh=36283,ph=36284,fh=36285,mh=36286;var ta=2300,uo=2301,co=2302,ec=2303,nc=2400,ic=2401,rc=2402;var ru=0,su=1,yi="",rn="srgb",Ir="srgb-linear",ea="linear",ke="srgb";var Pr=7680;var au=512,ou=513,lu=514,al=515,cu=516,hu=517,ol=518,uu=519,sc=35044;var gh="300 es",Yi=2e3,cs=2001;function Xd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function na(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function du(){let r=na("canvas");return r.style.display="block",r}var t0={},hs=null;function _h(...r){let t="THREE."+r.shift();hs?hs("log",t,...r):console.log(t,...r)}function pu(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function pe(...r){let t="THREE."+(r=pu(r)).shift();if(hs)hs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function de(...r){let t="THREE."+(r=pu(r)).shift();if(hs)hs("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function ia(...r){let t=r.join(" ");t in t0||(t0[t]=!0,pe(...r))}function fu(r,t,e){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}},e)})}var mu={[vc]:1,[xc]:6,[Mc]:7,[qo]:5,[yc]:0,[Sc]:2,[Tc]:4,[bc]:3},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n!==void 0&&n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],e0=1234567,os=Math.PI/180,us=180/Math.PI;function kr(){let r=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Pn[255&r]+Pn[r>>8&255]+Pn[r>>16&255]+Pn[r>>24&255]+"-"+Pn[255&t]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[63&e|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[255&n]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function Ae(r,t,e){return Math.max(t,Math.min(e,r))}function ac(r,t){return(r%t+t)%t}function Ks(r,t,e){return(1-e)*r+e*t}function as(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function zn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var xi={DEG2RAD:os,RAD2DEG:us,generateUUID:kr,clamp:Ae,euclideanModulo:ac,mapLinear:function(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)},inverseLerp:function(r,t,e){return r!==t?(e-r)/(t-r):0},lerp:Ks,damp:function(r,t,e,n){return Ks(r,t,1-Math.exp(-e*n))},pingpong:function(r,t=1){return t-Math.abs(ac(r,2*t)-t)},smoothstep:function(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t))*r*(3-2*r)},smootherstep:function(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t))*r*r*(r*(6*r-15)+10)},randInt:function(r,t){return r+Math.floor(Math.random()*(t-r+1))},randFloat:function(r,t){return r+Math.random()*(t-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(e0=r);let t=e0+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(r){return r*os},radToDeg:function(r){return r*us},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,t,e,n,i){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),d=a((t-n)/2),m=s((n-t)/2),_=a((n-t)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*_,l*m,o*c);break;case"YXY":r.set(l*m,o*h,l*_,o*c);break;case"ZYZ":r.set(l*_,l*m,o*h,o*c);break;default:pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:zn,denormalize:as},Nt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],m=s[a+1],_=s[a+2],p=s[a+3];if(u!==p||l!==d||c!==m||h!==_){let v=l*d+c*m+h*_+u*p;v<0&&(d=-d,m=-m,_=-_,p=-p,v=-v);let f=1-o;if(v<.9995){let g=Math.acos(v),y=Math.sin(g);f=Math.sin(f*g)/y,l=l*f+d*(o=Math.sin(o*g)/y),c=c*f+m*o,h=h*f+_*o,u=u*f+p*o}else{l=l*f+d*o,c=c*f+m*o,h=h*f+_*o,u=u*f+p*o;let g=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=g,c*=g,h*=g,u*=g}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],m=s[a+2],_=s[a+3];return t[e]=o*_+h*u+l*m-c*d,t[e+1]=l*_+h*d+c*u-o*m,t[e+2]=c*_+h*m+o*d-l*u,t[e+3]=h*_-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),m=l(i/2),_=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*m*_,this._y=c*m*u-d*h*_,this._z=c*h*_+d*m*u,this._w=c*h*u-d*m*_;break;case"YXZ":this._x=d*h*u+c*m*_,this._y=c*m*u-d*h*_,this._z=c*h*_-d*m*u,this._w=c*h*u+d*m*_;break;case"ZXY":this._x=d*h*u-c*m*_,this._y=c*m*u+d*h*_,this._z=c*h*_+d*m*u,this._w=c*h*u-d*m*_;break;case"ZYX":this._x=d*h*u-c*m*_,this._y=c*m*u+d*h*_,this._z=c*h*_-d*m*u,this._w=c*h*u+d*m*_;break;case"YZX":this._x=d*h*u+c*m*_,this._y=c*m*u+d*h*_,this._z=c*h*_-d*m*u,this._w=c*h*u-d*m*_;break;case"XZY":this._x=d*h*u-c*m*_,this._y=c*m*u-d*h*_,this._z=c*h*_+d*m*u,this._w=c*h*u+d*m*_;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-i)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(s+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(s-c)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-i)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(n0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(n0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rl.copy(this).projectOnVector(t),this.sub(Rl)}reflect(t){return this.sub(Rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new F,n0=new bn,Re=class r{constructor(t,e,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],_=n[8],p=i[0],v=i[3],f=i[6],g=i[1],y=i[4],M=i[7],x=i[2],S=i[5],L=i[8];return s[0]=a*p+o*g+l*x,s[3]=a*v+o*y+l*S,s[6]=a*f+o*M+l*L,s[1]=c*p+h*g+u*x,s[4]=c*v+h*y+u*S,s[7]=c*f+h*M+u*L,s[2]=d*p+m*g+_*x,s[5]=d*v+m*y+_*S,s[8]=d*f+m*M+_*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,m=c*s-a*l,_=e*u+n*d+i*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/_;return t[0]=u*p,t[1]=(i*c-h*n)*p,t[2]=(o*n-i*a)*p,t[3]=d*p,t[4]=(h*e-i*l)*p,t[5]=(i*s-o*e)*p,t[6]=m*p,t[7]=(n*l-c*e)*p,t[8]=(a*e-n*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new Re,i0=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r0=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){let r={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===ke&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ke&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?ea:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ia("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ia("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ir]:{primaries:t,whitePoint:n,transfer:ea,toXYZ:i0,fromXYZ:r0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:i0,fromXYZ:r0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),r}var Ue=jd();function qi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function ls(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Yr,po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yr===void 0&&(Yr=na("canvas")),Yr.width=t.width,Yr.height=t.height;let i=Yr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=na("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*qi(s[a]/255);return n.putImageData(i,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*qi(e[n]/255)):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qd=0,ds=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Pl(i[a].image)):s.push(Pl(i[a]))}else s=Pl(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Pl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?po.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}var Yd=0,Il=new F,kn=class r extends Ci{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=kr(),this.name="",this.source=new ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n:pe(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wn:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case wn:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null,kn.DEFAULT_MAPPING=Ic,kn.DEFAULT_ANISOTROPY=1;var Ke=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],_=l[9],p=l[2],v=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-p)<.01&&Math.abs(_-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+p)<.1&&Math.abs(_+v)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(m+1)/2,x=(f+1)/2,S=(h+d)/4,L=(u+p)/4,D=(_+v)/4;return y>M&&y>x?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=S/n,s=L/n):M>x?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=S/i,s=D/i):x<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(x),n=L/s,i=D/s),this.set(n,i,s,e),this}let g=Math.sqrt((v-_)*(v-_)+(u-p)*(u-p)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(v-_)/g,this.y=(u-p)/g,this.z=(d-h)/g,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fo=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},s=new kn(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ds(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ra=class extends kn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends kn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var we=class r{constructor(t,e,n,i,s,a,o,l,c,h,u,d,m,_,p,v){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,d,m,_,p,v)}set(t,e,n,i,s,a,o,l,c,h,u,d,m,_,p,v){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=_,f[11]=p,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Zr.setFromMatrixColumn(t,0).length(),s=1/Zr.setFromMatrixColumn(t,1).length(),a=1/Zr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*h,m=a*u,_=o*h,p=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+_*c,e[5]=d-p*c,e[9]=-o*l,e[2]=p-d*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*u,_=c*h,p=c*u;e[0]=d+p*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=p+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*u,_=c*h,p=c*u;e[0]=d-p*o,e[4]=-a*u,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=p-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*u,_=o*h,p=o*u;e[0]=l*h,e[4]=_*c-m,e[8]=d*c+p,e[1]=l*u,e[5]=p*c+d,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,_=o*l,p=o*c;e[0]=l*h,e[4]=p-d*u,e[8]=_*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+_,e[10]=d-p*u}else if(t.order==="XZY"){let d=a*l,m=a*c,_=o*l,p=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+p,e[5]=a*h,e[9]=m*u-_,e[2]=_*u-m,e[6]=o*h,e[10]=p*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,Jd)}lookAt(t,e,n){let i=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),nr.crossVectors(n,jn),nr.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),nr.crossVectors(n,jn)),nr.normalize(),Fa.crossVectors(jn,nr),i[0]=nr.x,i[4]=Fa.x,i[8]=jn.x,i[1]=nr.y,i[5]=Fa.y,i[9]=jn.y,i[2]=nr.z,i[6]=Fa.z,i[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],_=n[2],p=n[6],v=n[10],f=n[14],g=n[3],y=n[7],M=n[11],x=n[15],S=i[0],L=i[4],D=i[8],A=i[12],B=i[1],R=i[5],P=i[9],N=i[13],k=i[2],j=i[6],z=i[10],T=i[14],Z=i[3],ct=i[7],at=i[11],J=i[15];return s[0]=a*S+o*B+l*k+c*Z,s[4]=a*L+o*R+l*j+c*ct,s[8]=a*D+o*P+l*z+c*at,s[12]=a*A+o*N+l*T+c*J,s[1]=h*S+u*B+d*k+m*Z,s[5]=h*L+u*R+d*j+m*ct,s[9]=h*D+u*P+d*z+m*at,s[13]=h*A+u*N+d*T+m*J,s[2]=_*S+p*B+v*k+f*Z,s[6]=_*L+p*R+v*j+f*ct,s[10]=_*D+p*P+v*z+f*at,s[14]=_*A+p*N+v*T+f*J,s[3]=g*S+y*B+M*k+x*Z,s[7]=g*L+y*R+M*j+x*ct,s[11]=g*D+y*P+M*z+x*at,s[15]=g*A+y*N+M*T+x*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],_=t[3],p=t[7],v=t[11],f=t[15],g=l*m-c*d,y=o*m-c*u,M=o*d-l*u,x=a*m-c*h,S=a*d-l*h,L=a*u-o*h;return e*(p*g-v*y+f*M)-n*(_*g-v*x+f*S)+i*(_*y-p*x+f*L)-s*(_*M-p*S+v*L)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],_=t[12],p=t[13],v=t[14],f=t[15],g=e*o-n*a,y=e*l-i*a,M=e*c-s*a,x=n*l-i*o,S=n*c-s*o,L=i*c-s*l,D=h*p-u*_,A=h*v-d*_,B=h*f-m*_,R=u*v-d*p,P=u*f-m*p,N=d*f-m*v,k=g*N-y*P+M*R+x*B-S*A+L*D;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/k;return t[0]=(o*N-l*P+c*R)*j,t[1]=(i*P-n*N-s*R)*j,t[2]=(p*L-v*S+f*x)*j,t[3]=(d*S-u*L-m*x)*j,t[4]=(l*B-a*N-c*A)*j,t[5]=(e*N-i*B+s*A)*j,t[6]=(v*M-_*L-f*y)*j,t[7]=(h*L-d*M+m*y)*j,t[8]=(a*P-o*B+c*D)*j,t[9]=(n*B-e*P-s*D)*j,t[10]=(_*S-p*M+f*g)*j,t[11]=(u*M-h*S-m*g)*j,t[12]=(o*A-a*R-l*D)*j,t[13]=(e*R-n*A+i*D)*j,t[14]=(p*y-_*x-v*g)*j,t[15]=(h*x-u*y+d*g)*j,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,m=s*h,_=s*u,p=a*h,v=a*u,f=o*u,g=l*c,y=l*h,M=l*u,x=n.x,S=n.y,L=n.z;return i[0]=(1-(p+f))*x,i[1]=(m+M)*x,i[2]=(_-y)*x,i[3]=0,i[4]=(m-M)*S,i[5]=(1-(d+f))*S,i[6]=(v+g)*S,i[7]=0,i[8]=(_+y)*L,i[9]=(v-g)*L,i[10]=(1-(d+p))*L,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Zr.set(i[0],i[1],i[2]).length(),o=Zr.set(i[4],i[5],i[6]).length(),l=Zr.set(i[8],i[9],i[10]).length();s<0&&(a=-a),pi.copy(this);let c=1/a,h=1/o,u=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,e.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),m=(n+i)/(n-i),_,p;if(l)_=s/(a-s),p=a*s/(a-s);else if(o===Yi)_=-(a+s)/(a-s),p=-2*a*s/(a-s);else{if(o!==cs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);_=-a/(a-s),p=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),m=-(n+i)/(n-i),_,p;if(l)_=1/(a-s),p=a/(a-s);else if(o===Yi)_=-2/(a-s),p=-(a+s)/(a-s);else{if(o!==cs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);_=-1/(a-s),p=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zr=new F,pi=new we,Zd=new F(0,0,0),Jd=new F(1,1,1),nr=new F,Fa=new F,jn=new F,s0=new we,a0=new bn,Vn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return s0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(s0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return a0.setFromEuler(this),this.setFromQuaternion(a0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var ps=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},Kd=0,o0=new F,Jr=new bn,Gi=new we,Oa=new F,Ws=new F,$d=new F,Qd=new bn,l0=new F(1,0,0),c0=new F(0,1,0),h0=new F(0,0,1),u0={type:"added"},tp={type:"removed"},Kr={type:"childadded",child:null},Ll={type:"childremoved",child:null},dn=class r extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new F,e=new Vn,n=new bn,i=new F(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new we},normalMatrix:{value:new Re}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(l0,t)}rotateY(t){return this.rotateOnAxis(c0,t)}rotateZ(t){return this.rotateOnAxis(h0,t)}translateOnAxis(t,e){return o0.copy(t).applyQuaternion(this.quaternion),this.position.add(o0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(l0,t)}translateY(t){return this.translateOnAxis(c0,t)}translateZ(t){return this.translateOnAxis(h0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oa.copy(t):Oa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Ws,Oa,this.up):Gi.lookAt(Oa,Ws,this.up),this.quaternion.setFromRotationMatrix(Gi),i&&(Gi.extractRotation(i.matrixWorld),Jr.setFromRotationMatrix(Gi),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(u0),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tp),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(u0),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};dn.DEFAULT_UP=new F(0,1,0),dn.DEFAULT_MATRIX_AUTO_UPDATE=!0,dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ep={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let p of t.hand.values()){let v=e.getJointPose(p,n),f=this._getHandJoint(c,p);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,_=.005;c.inputState.pinching&&d>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Dl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+6*(t-r)*e:e<.5?t:e<2/3?r+6*(t-r)*(2/3-e):r}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ue.workingColorSpace){if(t=ac(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Dl(a,s,t+1/3),this.g=Dl(a,s,t),this.b=Dl(a,s,t-1/3)}return Ue.colorSpaceToWorking(this,i),this}setStyle(t,e=rn){function n(s){s!==void 0&&parseFloat(s)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Ue.workingToColorSpace(In.copy(this),t),65536*Math.round(Ae(255*In.r,0,255))+256*Math.round(Ae(255*In.g,0,255))+Math.round(Ae(255*In.b,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(In.copy(this),e);let n=In.r,i=In.g,s=In.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=rn){Ue.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,i=In.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(t,e,n){return this.getHSL(ir),this.setHSL(ir.h+t,ir.s+e,ir.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ir),t.getHSL(Ba);let n=Ks(ir.h,Ba.h,e),i=Ks(ir.s,Ba.s,e),s=Ks(ir.l,Ba.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ue;ue.NAMES=gu;var Lr=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},fi=new F,Hi=new F,Nl=new F,Vi=new F,$r=new F,Qr=new F,d0=new F,Ul=new F,Fl=new F,Ol=new F,Bl=new Ke,zl=new Ke,kl=new Ke,ji=class r{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),fi.subVectors(t,e),i.cross(fi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){fi.subVectors(i,e),Hi.subVectors(n,e),Nl.subVectors(t,e);let a=fi.dot(fi),o=fi.dot(Hi),l=fi.dot(Nl),c=Hi.dot(Hi),h=Hi.dot(Nl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,m=(c*l-o*h)*d,_=(a*h-o*l)*d;return s.set(1-m-_,_,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vi)!==null&&Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Bl.setScalar(0),zl.setScalar(0),kl.setScalar(0),Bl.fromBufferAttribute(t,e),zl.fromBufferAttribute(t,n),kl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Bl,s.x),a.addScaledVector(zl,s.y),a.addScaledVector(kl,s.z),a}static isFrontFacing(t,e,n,i){return fi.subVectors(n,e),Hi.subVectors(t,e),fi.cross(Hi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),.5*fi.cross(Hi).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;$r.subVectors(i,n),Qr.subVectors(s,n),Ul.subVectors(t,n);let l=$r.dot(Ul),c=Qr.dot(Ul);if(l<=0&&c<=0)return e.copy(n);Fl.subVectors(t,i);let h=$r.dot(Fl),u=Qr.dot(Fl);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector($r,a);Ol.subVectors(t,s);let m=$r.dot(Ol),_=Qr.dot(Ol);if(_>=0&&m<=_)return e.copy(s);let p=m*c-l*_;if(p<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Qr,o);let v=h*_-m*u;if(v<=0&&u-h>=0&&m-_>=0)return d0.subVectors(s,i),o=(u-h)/(u-h+(m-_)),e.copy(i).addScaledVector(d0,o);let f=1/(v+p+d);return a=p*f,o=d*f,e.copy(n).addScaledVector($r,a).addScaledVector(Qr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mi):mi.fromBufferAttribute(s,a),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),za.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(t.matrixWorld),this.union(za)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),ka.subVectors(this.max,Xs),ts.subVectors(t.a,Xs),es.subVectors(t.b,Xs),ns.subVectors(t.c,Xs),rr.subVectors(es,ts),sr.subVectors(ns,es),wr.subVectors(ts,ns);let e=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-wr.z,wr.y,rr.z,0,-rr.x,sr.z,0,-sr.x,wr.z,0,-wr.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-wr.y,wr.x,0];return!!Gl(e,ts,es,ns,ka)&&(e=[1,0,0,0,1,0,0,0,1],!!Gl(e,ts,es,ns,ka)&&(Ga.crossVectors(rr,sr),e=[Ga.x,Ga.y,Ga.z],Gl(e,ts,es,ns,ka)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(mi).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new F,new F,new F,new F,new F,new F,new F,new F],mi=new F,za=new pn,ts=new F,es=new F,ns=new F,rr=new F,sr=new F,wr=new F,Xs=new F,ka=new F,Ga=new F,Ar=new F;function Gl(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ar.fromArray(r,s);let o=i.x*Math.abs(Ar.x)+i.y*Math.abs(Ar.y)+i.z*Math.abs(Ar.z),l=t.dot(Ar),c=e.dot(Ar),h=n.dot(Ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Hm=np();function np(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var un=new F,Ha=new Nt,ip=0,Ln=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sc,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=as(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=zn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=as(e,this.array)),e}setX(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=as(e,this.array)),e}setY(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=as(e,this.array)),e}setZ(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=as(e,this.array)),e}setW(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),n=zn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),n=zn(n,this.array),i=zn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),n=zn(n,this.array),i=zn(i,this.array),s=zn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sc&&(t.usage=this.usage),t}};var sa=class extends Ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var aa=class extends Ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends Ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},rp=new pn,js=new F,Hl=new F,si=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=.5*(n-this.radius);this.center.addScaledVector(js,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(Hl)),this.expandByPoint(js.copy(t.center).sub(Hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sp=0,ii=new we,Vl=new dn,is=new F,qn=new pn,qs=new pn,xn=new F,be=class r extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new((function(e){for(let n=e.length-1;n>=0;--n)if(e[n]>=65535)return!0;return!1})(t)?aa:sa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Re().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return Vl.lookAt(t),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new F,1/0);if(t){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];qs.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(qn.min,qs.min),qn.expandByPoint(xn),xn.addVectors(qn.max,qs.max),qn.expandByPoint(xn)):(qn.expandByPoint(qs.min),qn.expandByPoint(qs.max))}qn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)xn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(xn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xn.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(t,c),xn.add(is)),i=Math.max(i,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new F,l[D]=new F;let c=new F,h=new F,u=new F,d=new Nt,m=new Nt,_=new Nt,p=new F,v=new F;function f(D,A,B){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,B),d.fromBufferAttribute(s,D),m.fromBufferAttribute(s,A),_.fromBufferAttribute(s,B),h.sub(c),u.sub(c),m.sub(d),_.sub(d);let R=1/(m.x*_.y-_.x*m.y);isFinite(R)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(R),v.copy(u).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(R),o[D].add(p),o[A].add(p),o[B].add(p),l[D].add(v),l[A].add(v),l[B].add(v))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let D=0,A=g.length;D<A;++D){let B=g[D],R=B.start;for(let P=R,N=R+B.count;P<N;P+=3)f(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new F,M=new F,x=new F,S=new F;function L(D){x.fromBufferAttribute(i,D),S.copy(x);let A=o[D];y.copy(A),y.sub(x.multiplyScalar(x.dot(A))).normalize(),M.crossVectors(S,A);let B=M.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,B)}for(let D=0,A=g.length;D<A;++D){let B=g[D],R=B.start;for(let P=R,N=R+B.count;P<N;P+=3)L(t.getX(P+0)),L(t.getX(P+1)),L(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ln(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,m=t.count;d<m;d+=3){let _=t.getX(d+0),p=t.getX(d+1),v=t.getX(d+2);i.fromBufferAttribute(e,_),s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,_=0;for(let p=0,v=l.length;p<v;p++){m=o.isInterleavedBufferAttribute?l[p]*o.data.stride+o.offset:l[p]*h;for(let f=0;f<h;f++)d[_++]=c[m++]}return new Ln(d,h,u)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=t(i[o],n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=t(c[h],n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vm=new F;var ap=0,Zi=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:pe(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wm=new F,Xm=new F,jm=new F,qm=new Nt,Ym=new Nt,Zm=new we,Jm=new F,Km=new F,$m=new F,Qm=new Nt,tg=new Nt,eg=new Nt;var ng=new F,ig=new F;var Xi=new F,Wl=new F,Va=new F,ar=new F,Xl=new F,Wa=new F,jl=new F,Pi=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Wl.copy(t).add(e).multiplyScalar(.5),Va.copy(e).sub(t).normalize(),ar.copy(this.origin).sub(Wl);let s=.5*t.distanceTo(e),a=-this.direction.dot(Va),o=ar.dot(this.direction),l=-ar.dot(Va),c=ar.lengthSq(),h=Math.abs(1-a*a),u,d,m,_;if(h>0)if(u=a*l-o,d=a*o-l,_=s*h,u>=0)if(d>=-_)if(d<=_){let p=1/h;u*=p,d*=p,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Wl).addScaledVector(Va,d),m}intersectSphere(t,e){Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),i=Xi.dot(Xi)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,i,s){Xl.subVectors(e,t),Wa.subVectors(n,t),jl.crossVectors(Xl,Wa);let a,o=this.direction.dot(jl);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}ar.subVectors(this.origin,t);let l=a*this.direction.dot(Wa.crossVectors(ar,Wa));if(l<0)return null;let c=a*this.direction.dot(Xl.cross(ar));if(c<0||l+c>o)return null;let h=-a*ar.dot(jl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ji=class extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},p0=new we,Rr=new Pi,Xa=new si,f0=new F,ja=new F,qa=new F,Ya=new F,ql=new F,Za=new F,m0=new F,Ja=new F,oe=class extends dn{constructor(t=new be,e=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){Za.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(ql.fromBufferAttribute(u,t),a?Za.addScaledVector(ql,h):Za.addScaledVector(ql.sub(e),h))}e.add(Za)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(s),Rr.copy(t.ray).recast(t.near),Xa.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(Xa,f0)===null||Rr.origin.distanceToSquared(f0)>(t.far-t.near)**2))return;p0.copy(s).invert(),Rr.copy(t.ray).applyMatrix4(p0),n.boundingBox!==null&&Rr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,Rr)}}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,p=d.length;_<p;_++){let v=d[_],f=a[v.materialIndex];for(let g=Math.max(v.start,m.start),y=Math.min(o.count,Math.min(v.start+v.count,m.start+m.count));g<y;g+=3)i=Ka(this,f,t,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=v.materialIndex,e.push(i))}else for(let _=Math.max(0,m.start),p=Math.min(o.count,m.start+m.count);_<p;_+=3)i=Ka(this,a,t,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),e.push(i));else if(l!==void 0)if(Array.isArray(a))for(let _=0,p=d.length;_<p;_++){let v=d[_],f=a[v.materialIndex];for(let g=Math.max(v.start,m.start),y=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));g<y;g+=3)i=Ka(this,f,t,n,c,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=v.materialIndex,e.push(i))}else for(let _=Math.max(0,m.start),p=Math.min(l.count,m.start+m.count);_<p;_+=3)i=Ka(this,a,t,n,c,h,u,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}};function Ka(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,ja),r.getVertexPosition(l,qa),r.getVertexPosition(c,Ya);let h=(function(u,d,m,_,p,v,f,g){let y;if(y=d.side===1?_.intersectTriangle(f,v,p,!0,g):_.intersectTriangle(p,v,f,d.side===0,g),y===null)return null;Ja.copy(g),Ja.applyMatrix4(u.matrixWorld);let M=m.ray.origin.distanceTo(Ja);return M<m.near||M>m.far?null:{distance:M,point:Ja.clone(),object:u}})(r,t,e,n,ja,qa,Ya,m0);if(h){let u=new F;ji.getBarycoord(m0,ja,qa,Ya,u),i&&(h.uv=ji.getInterpolatedAttribute(i,o,l,c,u,new Nt)),s&&(h.uv1=ji.getInterpolatedAttribute(s,o,l,c,u,new Nt)),a&&(h.normal=ji.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};ji.getNormal(ja,qa,Ya,d.normal),h.face=d,h.barycoord=u}return h}var rg=new F,sg=new Ke,ag=new Ke,og=new F,lg=new we,cg=new F,hg=new si,ug=new we,dg=new Pi;var oa=class extends kn{constructor(t=null,e=1,n=1,i,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pg=new we,fg=new we;var la=class extends Ln{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rs=new we,g0=new we,$a=[],_0=new pn,op=new we,Ys=new oe,Zs=new si,hr=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new la(new Float32Array(16*n),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,op)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),_0.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(_0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),Zs.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),t.ray.intersectsSphere(Zs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,rs),g0.multiplyMatrices(n,rs),Ys.matrixWorld=g0,Ys.raycast(t,$a);for(let a=0,o=$a.length;a<o;a++){let l=$a[a];l.instanceId=s,l.object=this,e.push(l)}$a.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new la(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(i*this.count),i,this.count,tl,oi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yl=new F,lp=new F,cp=new Re,ri=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Yl.subVectors(n,e).cross(lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Yl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cp.getNormalMatrix(t),i=this.coplanarPoint(Yl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cr=new si,hp=new Nt(.5,.5),Qa=new F,ur=class{constructor(t=new ri,e=new ri,n=new ri,i=new ri,s=new ri,a=new ri){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],m=s[7],_=s[8],p=s[9],v=s[10],f=s[11],g=s[12],y=s[13],M=s[14],x=s[15];if(i[0].setComponents(c-a,m-h,f-_,x-g).normalize(),i[1].setComponents(c+a,m+h,f+_,x+g).normalize(),i[2].setComponents(c+o,m+u,f+p,x+y).normalize(),i[3].setComponents(c-o,m-u,f-p,x-y).normalize(),n)i[4].setComponents(l,d,v,M).normalize(),i[5].setComponents(c-l,m-d,f-v,x-M).normalize();else if(i[4].setComponents(c-l,m-d,f-v,x-M).normalize(),e===Yi)i[5].setComponents(c+l,m+d,f+v,x+M).normalize();else{if(e!==cs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);i[5].setComponents(l,d,v,M).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(t){Cr.center.set(0,0,0);let e=hp.distanceTo(t.center);return Cr.radius=.7071067811865476+e,Cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Qa.x=i.normal.x>0?t.max.x:t.min.x,Qa.y=i.normal.y>0?t.max.y:t.min.y,Qa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ti=new we,Ei=new ur,go=class r{constructor(){this.coordinateSystem=Yi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ei.setFromProjectionMatrix(Ti,i.coordinateSystem,i.reversedDepth),Ei.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ei.setFromProjectionMatrix(Ti,i.coordinateSystem,i.reversedDepth),Ei.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ei.setFromProjectionMatrix(Ti,i.coordinateSystem,i.reversedDepth),Ei.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ei.setFromProjectionMatrix(Ti,i.coordinateSystem,i.reversedDepth),Ei.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ei.setFromProjectionMatrix(Ti,i.coordinateSystem,i.reversedDepth),Ei.containsPoint(t))return!0}return!1}clone(){return new r}};var oc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},mg=new we,gg=new ue(1,1,1),_g=new ur,vg=new go,yg=new pn,xg=new si,Mg=new F,bg=new F,Sg=new F,Tg=new oc,Eg=new oe;var wg=new F,Ag=new F,Rg=new we,Cg=new Pi,Pg=new si,Ig=new F,Lg=new F;var Dg=new F,Ng=new F;var Ug=new we,Fg=new Pi,Og=new si,Bg=new F;var ca=class extends kn{constructor(t=[],e=301,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jn=class extends kn{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},dr=class extends kn{constructor(t,e,n=1014,i,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==yr&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},_o=class extends dr{constructor(t,e=1014,n=301,i,s,a=1003,o=1003,l,c=1026){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kn=class r extends be{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;function _(p,v,f,g,y,M,x,S,L,D,A){let B=M/L,R=x/D,P=M/2,N=x/2,k=S/2,j=L+1,z=D+1,T=0,Z=0,ct=new F;for(let at=0;at<z;at++){let J=at*R-N;for(let K=0;K<j;K++){let tt=K*B-P;ct[p]=tt*g,ct[v]=J*y,ct[f]=k,c.push(ct.x,ct.y,ct.z),ct[p]=0,ct[v]=0,ct[f]=S>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(K/L),u.push(1-at/D),T+=1}}for(let at=0;at<D;at++)for(let J=0;J<L;J++){let K=d+J+j*at,tt=d+J+j*(at+1),Q=d+(J+1)+j*(at+1),H=d+(J+1)+j*at;l.push(K,tt,H),l.push(tt,Q,H),Z+=6}o.addGroup(m,Z,A),m+=Z,d+=T}_("z","y","x",-1,-1,n,e,t,a,s,0),_("z","y","x",1,-1,n,e,-t,a,s,1),_("x","z","y",1,1,t,n,e,i,a,2),_("x","z","y",1,-1,t,n,-e,i,a,3),_("x","y","z",1,-1,t,e,n,i,s,4),_("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vo=class r extends be{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,m=2*u+d,_=2*n+s,p=i+1,v=new F,f=new F;for(let g=0;g<=_;g++){let y=0,M=0,x=0,S=0;if(g<=n){let A=g/n,B=A*Math.PI/2;M=-h-t*Math.cos(B),x=t*Math.sin(B),S=-t*Math.cos(B),y=A*u}else if(g<=n+s){let A=(g-n)/s;M=A*e-h,x=t,S=0,y=u+A*d}else{let A=(g-n-s)/n,B=A*Math.PI/2;M=h+t*Math.sin(B),x=t*Math.cos(B),S=t*Math.sin(B),y=u+d+A*u}let L=Math.max(0,Math.min(1,y/m)),D=0;g===0?D=.5/i:g===_&&(D=-.5/i);for(let A=0;A<=i;A++){let B=A/i,R=B*Math.PI*2,P=Math.sin(R),N=Math.cos(R);f.x=-x*N,f.y=M,f.z=x*P,o.push(f.x,f.y,f.z),v.set(-x*N,S,x*P),v.normalize(),l.push(v.x,v.y,v.z),c.push(B+D,L)}if(g>0){let A=(g-1)*p;for(let B=0;B<i;B++){let R=A+B,P=A+B+1,N=g*p+B,k=g*p+B+1;a.push(R,P,N),a.push(P,k,N)}}}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},pr=class r extends be{constructor(t=1,e=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new F,h=new Nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let m=n+u/e*i;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wn=class r extends be{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],m=[],_=0,p=[],v=n/2,f=0;function g(y){let M=_,x=new Nt,S=new F,L=0,D=y===!0?t:e,A=y===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,v*A,0),d.push(0,A,0),m.push(.5,.5),_++;let B=_;for(let R=0;R<=i;R++){let P=R/i*l+o,N=Math.cos(P),k=Math.sin(P);S.x=D*k,S.y=v*A,S.z=D*N,u.push(S.x,S.y,S.z),d.push(0,A,0),x.x=.5*N+.5,x.y=.5*k*A+.5,m.push(x.x,x.y),_++}for(let R=0;R<i;R++){let P=M+R,N=B+R;y===!0?h.push(N,N+1,P):h.push(N+1,N,P),L+=3}c.addGroup(f,L,y===!0?1:2),f+=L}(function(){let y=new F,M=new F,x=0,S=(e-t)/n;for(let L=0;L<=s;L++){let D=[],A=L/s,B=A*(e-t)+t;for(let R=0;R<=i;R++){let P=R/i,N=P*l+o,k=Math.sin(N),j=Math.cos(N);M.x=B*k,M.y=-A*n+v,M.z=B*j,u.push(M.x,M.y,M.z),y.set(k,S,j).normalize(),d.push(y.x,y.y,y.z),m.push(P,1-A),D.push(_++)}p.push(D)}for(let L=0;L<i;L++)for(let D=0;D<s;D++){let A=p[D][L],B=p[D+1][L],R=p[D+1][L+1],P=p[D][L+1];(t>0||D!==0)&&(h.push(A,B,P),x+=3),(e>0||D!==s-1)&&(h.push(B,R,P),x+=3)}c.addGroup(f,x,0),f+=x})(),a===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ms=class r extends Wn{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fr=class r extends be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],a=[];function o(m,_,p,v){let f=v+1,g=[];for(let y=0;y<=f;y++){g[y]=[];let M=m.clone().lerp(p,y/f),x=_.clone().lerp(p,y/f),S=f-y;for(let L=0;L<=S;L++)g[y][L]=L===0&&y===f?M:M.clone().lerp(x,L/S)}for(let y=0;y<f;y++)for(let M=0;M<2*(f-y)-1;M++){let x=Math.floor(M/2);M%2==0?(l(g[y][x+1]),l(g[y+1][x]),l(g[y][x])):(l(g[y][x+1]),l(g[y+1][x+1]),l(g[y+1][x]))}}function l(m){s.push(m.x,m.y,m.z)}function c(m,_){let p=3*m;_.x=t[p+0],_.y=t[p+1],_.z=t[p+2]}function h(m,_,p,v){v<0&&m.x===1&&(a[_]=m.x-1),p.x===0&&p.z===0&&(a[_]=v/2/Math.PI+.5)}function u(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}(function(m){let _=new F,p=new F,v=new F;for(let f=0;f<e.length;f+=3)c(e[f+0],_),c(e[f+1],p),c(e[f+2],v),o(_,p,v,m)})(i),(function(m){let _=new F;for(let p=0;p<s.length;p+=3)_.x=s[p+0],_.y=s[p+1],_.z=s[p+2],_.normalize().multiplyScalar(m),s[p+0]=_.x,s[p+1]=_.y,s[p+2]=_.z})(n),(function(){let m=new F;for(let _=0;_<s.length;_+=3){m.x=s[_+0],m.y=s[_+1],m.z=s[_+2];let p=u(m)/2/Math.PI+.5,v=d(m)/Math.PI+.5;a.push(p,1-v)}(function(){let _=new F,p=new F,v=new F,f=new F,g=new Nt,y=new Nt,M=new Nt;for(let x=0,S=0;x<s.length;x+=9,S+=6){_.set(s[x+0],s[x+1],s[x+2]),p.set(s[x+3],s[x+4],s[x+5]),v.set(s[x+6],s[x+7],s[x+8]),g.set(a[S+0],a[S+1]),y.set(a[S+2],a[S+3]),M.set(a[S+4],a[S+5]),f.copy(_).add(p).add(v).divideScalar(3);let L=u(f);h(g,S+0,_,L),h(y,S+2,p,L),h(M,S+4,v,L)}})(),(function(){for(let _=0;_<a.length;_+=6){let p=a[_+0],v=a[_+2],f=a[_+4],g=Math.max(p,v,f),y=Math.min(p,v,f);g>.9&&y<.1&&(p<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),f<.2&&(a[_+4]+=1))}})()})(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}},yo=class r extends fr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},to=new F,eo=new F,Zl=new F,no=new ji,xo=class extends be{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),s=Math.cos(os*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},m=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:p,b:v,c:f}=no;if(p.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),no.getNormal(Zl),u[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,u[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let y=(g+1)%3,M=u[g],x=u[y],S=no[h[g]],L=no[h[y]],D=`${M}_${x}`,A=`${x}_${M}`;A in d&&d[A]?(Zl.dot(d[A].normal)<=s&&(m.push(S.x,S.y,S.z),m.push(L.x,L.y,L.z)),d[A]=null):D in d||(d[D]={index0:c[g],index1:c[y],normal:Zl.clone()})}}for(let _ in d)if(d[_]){let{index0:p,index1:v}=d[_];to.fromBufferAttribute(o,p),eo.fromBufferAttribute(o,v),m.push(to.x,to.y,to.z),m.push(eo.x,eo.y,eo.z)}this.setAttribute("position",new Xt(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,a;a=e||t*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new Nt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,i=[],s=[],a=[],o=new F,l=new we;for(let m=0;m<=t;m++){let _=m/t;i[m]=this.getTangentAt(_,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(i[m-1],i[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Ae(i[m-1].dot(i[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(i[m],s[m])}if(e===!0){let m=Math.acos(Ae(s[0].dot(s[t]),-1,1));m/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(m=-m);for(let _=1;_<=t;_++)s[_].applyMatrix4(l.makeRotationAxis(i[_],m*_)),a[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},gs=class extends $n{constructor(t=0,e=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Nt){let n=e,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mo=class extends gs{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,m*=h,i(a,o,d,m)},calc:function(s){let a=s*s;return r+t*s+e*a+n*(a*s)}}}var io=new F,Jl=new vh,Kl=new vh,$l=new vh,Ii=class extends $n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new F){let n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(io.subVectors(i[0],i[1]).add(i[0]),o=io);let u=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(io.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=io),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(o.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(l),m);p<1e-4&&(p=1),_<1e-4&&(_=p),v<1e-4&&(v=p),Jl.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,_,p,v),Kl.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,_,p,v),$l.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,_,p,v)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Kl.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),$l.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Jl.calc(h),Kl.calc(h),$l.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new F().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function v0(r,t,e,n,i){let s=.5*(n-t),a=.5*(i-e),o=r*r;return(2*e-2*n+s+a)*(r*o)+(-3*e+3*n-2*s-a)*o+s*r+e}function $s(r,t,e,n){return(function(i,s){let a=1-i;return a*a*s})(r,t)+(function(i,s){return 2*(1-i)*i*s})(r,e)+(function(i,s){return i*i*s})(r,n)}function Qs(r,t,e,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,t)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,e)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var ua=class extends $n{constructor(t=new Nt,e=new Nt,n=new Nt,i=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Nt){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,i.x,s.x,a.x,o.x),Qs(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bo=class extends $n{constructor(t=new F,e=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new F){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,i.x,s.x,a.x,o.x),Qs(t,i.y,s.y,a.y,o.y),Qs(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends $n{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ki=class extends $n{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends $n{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set($s(t,i.x,s.x,a.x),$s(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends $n{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set($s(t,i.x,s.x,a.x),$s(t,i.y,s.y,a.y),$s(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(v0(o,l.x,c.x,h.x,u.x),v0(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Nt().fromArray(i))}return this}},So=Object.freeze({__proto__:null,ArcCurve:Mo,CatmullRomCurve3:Ii,CubicBezierCurve:ua,CubicBezierCurve3:bo,EllipseCurve:gs,LineCurve:da,LineCurve3:Ki,QuadraticBezierCurve:pa,QuadraticBezierCurve3:Dr,SplineCurve:fa}),mr=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new So[i.type]().fromJSON(i))}return this}},Nr=class extends mr{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new da(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new pa(this.currentPoint.clone(),new Nt(t,e),new Nt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){let o=new ua(this.currentPoint.clone(),new Nt(t,e),new Nt(n,i),new Nt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){let c=new gs(t,e,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},He=class extends Nr{constructor(t){super(t),this.uuid=kr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Nr().fromJSON(i))}return this}};function up(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=y0(r,0,i,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,u,d,m){let _=[];for(let p=0,v=u.length;p<v;p++){let f=y0(h,u[p]*m,p<v-1?u[p+1]*m:h.length,m,!1);f===f.next&&(f.steiner=!0),_.push(yp(f))}_.sort(gp);for(let p=0;p<_.length;p++)d=_p(_[p],d);return d})(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let h=o,u=l;for(let d=e;d<i;d+=e){let m=r[d],_=r[d+1];m<o&&(o=m),_<l&&(l=_),m>h&&(h=m),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ma(s,a,e,o,l,c,0),a}function y0(r,t,e,n,i){let s;if(i===(function(a,o,l,c){let h=0;for(let u=o,d=l-c;u<l;u+=c)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=x0(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=x0(a/n|0,r[a],r[a+1],s);return s&&_s(s,s.next)&&(_a(s),s=s.next),s}function Ur(r,t){if(!r)return r;t||(t=r);let e,n=r;do if(e=!1,n.steiner||!_s(n,n.next)&&sn(n.prev,n,n.next)!==0)n=n.next;else{if(_a(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function ma(r,t,e,n,i,s,a){if(!r)return;!a&&s&&(function(l,c,h,u){let d=l;do d.z===0&&(d.z=lc(d.x,d.y,c,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(m){let _,p=1;do{let v,f=m;m=null;let g=null;for(_=0;f;){_++;let y=f,M=0;for(let S=0;S<p&&(M++,y=y.nextZ,y);S++);let x=p;for(;M>0||x>0&&y;)M!==0&&(x===0||!y||f.z<=y.z)?(v=f,f=f.nextZ,M--):(v=y,y=y.nextZ,x--),g?g.nextZ=v:m=v,v.prevZ=g,g=v;f=y}g.nextZ=null,p*=2}while(_>1)})(d)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?pp(r,n,i,s):dp(r))t.push(l.i,r.i,c.i),_a(r),r=c.next,o=c.next;else if((r=c)===o){a?a===1?ma(r=fp(Ur(r),t),t,e,n,i,s,2):a===2&&mp(r,t,e,n,i,s):ma(Ur(r),t,e,n,i,s,1);break}}}function dp(r){let t=r.prev,e=r,n=r.next;if(sn(t,e,n)>=0)return!1;let i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),d=Math.max(i,s,a),m=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=m&&Js(i,o,s,l,a,c,_.x,_.y)&&sn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function pp(r,t,e,n){let i=r.prev,s=r,a=r.next;if(sn(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,m=Math.min(o,l,c),_=Math.min(h,u,d),p=Math.max(o,l,c),v=Math.max(h,u,d),f=lc(m,_,t,e,n),g=lc(p,v,t,e,n),y=r.prevZ,M=r.nextZ;for(;y&&y.z>=f&&M&&M.z<=g;){if(y.x>=m&&y.x<=p&&y.y>=_&&y.y<=v&&y!==i&&y!==a&&Js(o,h,l,u,c,d,y.x,y.y)&&sn(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=m&&M.x<=p&&M.y>=_&&M.y<=v&&M!==i&&M!==a&&Js(o,h,l,u,c,d,M.x,M.y)&&sn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=f;){if(y.x>=m&&y.x<=p&&y.y>=_&&y.y<=v&&y!==i&&y!==a&&Js(o,h,l,u,c,d,y.x,y.y)&&sn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=g;){if(M.x>=m&&M.x<=p&&M.y>=_&&M.y<=v&&M!==i&&M!==a&&Js(o,h,l,u,c,d,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function fp(r,t){let e=r;do{let n=e.prev,i=e.next.next;!_s(n,i)&&vu(n,e,e.next,i)&&ga(n,i)&&ga(i,n)&&(t.push(n.i,e.i,i.i),_a(e),_a(e.next),e=r=i),e=e.next}while(e!==r);return Ur(e)}function mp(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xp(a,o)){let l=yu(a,o);return a=Ur(a,a.next),l=Ur(l,l.next),ma(a,t,e,n,i,s,0),void ma(l,t,e,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function gp(r,t){let e=r.x-t.x;return e===0&&(e=r.y-t.y,e===0)&&(e=(r.next.y-r.y)/(r.next.x-r.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function _p(r,t){let e=(function(i,s){let a=s,o=i.x,l=i.y,c,h=-1/0;if(_s(i,a))return a;do{if(_s(i,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let p=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(p<=o&&p>h&&(h=p,c=a.x<a.next.x?a:a.next,p===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,d=c.x,m=c.y,_=1/0;a=c;do{if(o>=a.x&&a.x>=d&&o!==a.x&&_u(l<m?o:h,l,d,m,l<m?h:o,l,a.x,a.y)){let p=Math.abs(l-a.y)/(o-a.x);ga(a,i)&&(p<_||p===_&&(a.x>c.x||a.x===c.x&&vp(c,a)))&&(c=a,_=p)}a=a.next}while(a!==u);return c})(r,t);if(!e)return t;let n=yu(e,r);return Ur(n,n.next),Ur(e,e.next)}function vp(r,t){return sn(r.prev,r,t.prev)<0&&sn(t.next,r,r.next)<0}function lc(r,t,e,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-e)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*i|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function yp(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function _u(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function Js(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&_u(r,t,e,n,i,s,a,o)}function xp(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!(function(e,n){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==n.i&&i.next.i!==n.i&&vu(i,i.next,e,n))return!0;i=i.next}while(i!==e);return!1})(r,t)&&(ga(r,t)&&ga(t,r)&&(function(e,n){let i=e,s=!1,a=(e.x+n.x)/2,o=(e.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==e);return s})(r,t)&&(sn(r.prev,r,t.prev)||sn(r,t.prev,t))||_s(r,t)&&sn(r.prev,r,r.next)>0&&sn(t.prev,t,t.next)>0)}function sn(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function _s(r,t){return r.x===t.x&&r.y===t.y}function vu(r,t,e,n){let i=so(sn(r,t,e)),s=so(sn(r,t,n)),a=so(sn(e,n,r)),o=so(sn(e,n,t));return i!==s&&a!==o||!(i!==0||!ro(r,e,t))||!(s!==0||!ro(r,n,t))||!(a!==0||!ro(e,r,n))||!(o!==0||!ro(e,t,n))}function ro(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function so(r){return r>0?1:r<0?-1:0}function ga(r,t){return sn(r.prev,r,r.next)<0?sn(r,t,r.next)>=0&&sn(r,r.prev,t)>=0:sn(r,t,r.prev)<0||sn(r,r.next,t)<0}function yu(r,t){let e=cc(r.i,r.x,r.y),n=cc(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function x0(r,t,e,n){let i=cc(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _a(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function cc(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var hc=class{static triangulate(t,e,n=2){return up(t,e,n)}},Ai=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return .5*n}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];M0(t),b0(n,t);let a=t.length;e.forEach(M0);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,b0(n,e[l]);let o=hc.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function M0(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function b0(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Xe=class r extends be{constructor(t=new He([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++)a(t[o]);function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled===void 0||e.bevelEnabled,m=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:m-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:Mp,y,M,x,S,L,D=!1;if(f){y=f.getSpacedPoints(h),D=!0,d=!1;let O=!!f.isCatmullRomCurve3&&f.closed;M=f.computeFrenetFrames(h,O),x=new F,S=new F,L=new F}d||(v=0,m=0,_=0,p=0);let A=o.extractPoints(c),B=A.shape,R=A.holes;if(!Ai.isClockWise(B)){B=B.reverse();for(let O=0,b=R.length;O<b;O++){let C=R[O];Ai.isClockWise(C)&&(R[O]=C.reverse())}}function P(O){let b=10000000000000001e-36,C=O[0];for(let X=1;X<=O.length;X++){let G=X%O.length,Y=O[G],$=Y.x-C.x,I=Y.y-C.y,dt=$*$+I*I,it=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(C.x),Math.abs(C.y));dt<=b*it*it?(O.splice(G,1),X--):C=Y}}P(B),R.forEach(P);let N=R.length,k=B;for(let O=0;O<N;O++){let b=R[O];B=B.concat(b)}function j(O,b,C){return b||de("ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(b,C)}let z=B.length;function T(O,b,C){let X,G,Y,$=O.x-b.x,I=O.y-b.y,dt=C.x-O.x,it=C.y-O.y,et=$*$+I*I,ot=$*it-I*dt;if(Math.abs(ot)>Number.EPSILON){let pt=Math.sqrt(et),Dt=Math.sqrt(dt*dt+it*it),Tt=b.x-I/pt,ut=b.y+$/pt,St=((C.x-it/Dt-Tt)*it-(C.y+dt/Dt-ut)*dt)/($*it-I*dt);X=Tt+$*St-O.x,G=ut+I*St-O.y;let ft=X*X+G*G;if(ft<=2)return new Nt(X,G);Y=Math.sqrt(ft/2)}else{let pt=!1;$>Number.EPSILON?dt>Number.EPSILON&&(pt=!0):$<-Number.EPSILON?dt<-Number.EPSILON&&(pt=!0):Math.sign(I)===Math.sign(it)&&(pt=!0),pt?(X=-I,G=$,Y=Math.sqrt(et)):(X=$,G=I,Y=Math.sqrt(et/2))}return new Nt(X/Y,G/Y)}let Z=[];for(let O=0,b=k.length,C=b-1,X=O+1;O<b;O++,C++,X++)C===b&&(C=0),X===b&&(X=0),Z[O]=T(k[O],k[C],k[X]);let ct=[],at,J,K=Z.concat();for(let O=0,b=N;O<b;O++){let C=R[O];at=[];for(let X=0,G=C.length,Y=G-1,$=X+1;X<G;X++,Y++,$++)Y===G&&(Y=0),$===G&&($=0),at[X]=T(C[X],C[Y],C[$]);ct.push(at),K=K.concat(at)}if(v===0)J=Ai.triangulateShape(k,R);else{let O=[],b=[];for(let C=0;C<v;C++){let X=C/v,G=m*Math.cos(X*Math.PI/2),Y=_*Math.sin(X*Math.PI/2)+p;for(let $=0,I=k.length;$<I;$++){let dt=j(k[$],Z[$],Y);nt(dt.x,dt.y,-G),X===0&&O.push(dt)}for(let $=0,I=N;$<I;$++){let dt=R[$];at=ct[$];let it=[];for(let et=0,ot=dt.length;et<ot;et++){let pt=j(dt[et],at[et],Y);nt(pt.x,pt.y,-G),X===0&&it.push(pt)}X===0&&b.push(it)}}J=Ai.triangulateShape(O,b)}let tt=J.length,Q=_+p;for(let O=0;O<z;O++){let b=d?j(B[O],K[O],Q):B[O];D?(S.copy(M.normals[0]).multiplyScalar(b.x),x.copy(M.binormals[0]).multiplyScalar(b.y),L.copy(y[0]).add(S).add(x),nt(L.x,L.y,L.z)):nt(b.x,b.y,0)}for(let O=1;O<=h;O++)for(let b=0;b<z;b++){let C=d?j(B[b],K[b],Q):B[b];D?(S.copy(M.normals[O]).multiplyScalar(C.x),x.copy(M.binormals[O]).multiplyScalar(C.y),L.copy(y[O]).add(S).add(x),nt(L.x,L.y,L.z)):nt(C.x,C.y,u/h*O)}for(let O=v-1;O>=0;O--){let b=O/v,C=m*Math.cos(b*Math.PI/2),X=_*Math.sin(b*Math.PI/2)+p;for(let G=0,Y=k.length;G<Y;G++){let $=j(k[G],Z[G],X);nt($.x,$.y,u+C)}for(let G=0,Y=R.length;G<Y;G++){let $=R[G];at=ct[G];for(let I=0,dt=$.length;I<dt;I++){let it=j($[I],at[I],X);D?nt(it.x,it.y+y[h-1].y,y[h-1].x+C):nt(it.x,it.y,u+C)}}}function H(O,b){let C=O.length;for(;--C>=0;){let X=C,G=C-1;G<0&&(G=O.length-1);for(let Y=0,$=h+2*v;Y<$;Y++){let I=z*Y,dt=z*(Y+1);E(b+X+I,b+G+I,b+G+dt,b+X+dt)}}}function nt(O,b,C){l.push(O),l.push(b),l.push(C)}function st(O,b,C){w(O),w(b),w(C);let X=i.length/3,G=g.generateTopUV(n,i,X-3,X-2,X-1);W(G[0]),W(G[1]),W(G[2])}function E(O,b,C,X){w(O),w(b),w(X),w(b),w(C),w(X);let G=i.length/3,Y=g.generateSideWallUV(n,i,G-6,G-3,G-2,G-1);W(Y[0]),W(Y[1]),W(Y[3]),W(Y[1]),W(Y[2]),W(Y[3])}function w(O){i.push(l[3*O+0]),i.push(l[3*O+1]),i.push(l[3*O+2])}function W(O){s.push(O.x),s.push(O.y)}(function(){let O=i.length/3;if(d){let b=0,C=z*b;for(let X=0;X<tt;X++){let G=J[X];st(G[2]+C,G[1]+C,G[0]+C)}b=h+2*v,C=z*b;for(let X=0;X<tt;X++){let G=J[X];st(G[0]+C,G[1]+C,G[2]+C)}}else{for(let b=0;b<tt;b++){let C=J[b];st(C[2],C[1],C[0])}for(let b=0;b<tt;b++){let C=J[b];st(C[0]+z*h,C[1]+z*h,C[2]+z*h)}}n.addGroup(O,i.length/3-O,0)})(),(function(){let O=i.length/3,b=0;H(k,b),b+=k.length;for(let C=0,X=R.length;C<X;C++){let G=R[C];H(G,b),b+=G.length}n.addGroup(O,i.length/3-O,1)})()}this.setAttribute("position",new Xt(i,3)),this.setAttribute("uv",new Xt(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n,i){if(i.shapes=[],Array.isArray(e))for(let s=0,a=e.length;s<a;s++){let o=e[s];i.shapes.push(o.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new So[i.type]().fromJSON(i)),new r(n,t.options)}},Mp={generateTopUV:function(r,t,e,n,i){let s=t[3*e],a=t[3*e+1],o=t[3*n],l=t[3*n+1],c=t[3*i],h=t[3*i+1];return[new Nt(s,a),new Nt(o,l),new Nt(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let a=t[3*e],o=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],u=t[3*n+2],d=t[3*i],m=t[3*i+1],_=t[3*i+2],p=t[3*s],v=t[3*s+1],f=t[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new Nt(a,1-l),new Nt(c,1-u),new Nt(d,1-_),new Nt(p,1-f)]:[new Nt(o,1-l),new Nt(h,1-u),new Nt(m,1-_),new Nt(v,1-f)]}},To=class r extends fr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},vs=class r extends be{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ae(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new F,d=new Nt,m=new F,_=new F,p=new F,v=0,f=0;for(let g=0;g<=t.length-1;g++)switch(g){case 0:v=t[g+1].x-t[g].x,f=t[g+1].y-t[g].y,m.x=1*f,m.y=-v,m.z=0*f,p.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(p.x,p.y,p.z);break;default:v=t[g+1].x-t[g].x,f=t[g+1].y-t[g].y,m.x=1*f,m.y=-v,m.z=0*f,_.copy(m),m.x+=p.x,m.y+=p.y,m.z+=p.z,m.normalize(),l.push(m.x,m.y,m.z),p.copy(_)}for(let g=0;g<=e;g++){let y=n+g*h*i,M=Math.sin(y),x=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*x,a.push(u.x,u.y,u.z),d.x=g/e,d.y=S/(t.length-1),o.push(d.x,d.y);let L=l[3*S+0]*M,D=l[3*S+1],A=l[3*S+0]*x;c.push(L,D,A)}}for(let g=0;g<e;g++)for(let y=0;y<t.length-1;y++){let M=y+g*t.length,x=M,S=M+t.length,L=M+t.length+1,D=M+1;s.push(x,S,D),s.push(L,D,S)}this.setIndex(s),this.setAttribute("position",new Xt(a,3)),this.setAttribute("uv",new Xt(o,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},Eo=class r extends fr{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},tn=class r extends be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,m=[],_=[],p=[],v=[];for(let f=0;f<h;f++){let g=f*d-a;for(let y=0;y<c;y++){let M=y*u-s;_.push(M,-g,0),p.push(0,0,1),v.push(y/o),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let g=0;g<o;g++){let y=g+c*f,M=g+c*(f+1),x=g+1+c*(f+1),S=g+1+c*f;m.push(y,M,S),m.push(M,x,S)}this.setIndex(m),this.setAttribute("position",new Xt(_,3)),this.setAttribute("normal",new Xt(p,3)),this.setAttribute("uv",new Xt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},ys=class r extends be{constructor(t=.5,e=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/(i=Math.max(1,i)),m=new F,_=new Nt;for(let p=0;p<=i;p++){for(let v=0;v<=n;v++){let f=s+v/n*a;m.x=u*Math.cos(f),m.y=u*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,h.push(_.x,_.y)}u+=d}for(let p=0;p<i;p++){let v=p*(n+1);for(let f=0;f<n;f++){let g=f+v,y=g,M=g+n+1,x=g+n+2,S=g+1;o.push(y,M,S),o.push(M,x,S)}}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},wo=class r extends be{constructor(t=new He([new Nt(0,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(e),m=d.shape,_=d.holes;Ai.isClockWise(m)===!1&&(m=m.reverse());for(let v=0,f=_.length;v<f;v++){let g=_[v];Ai.isClockWise(g)===!0&&(_[v]=g.reverse())}let p=Ai.triangulateShape(m,_);for(let v=0,f=_.length;v<f;v++){let g=_[v];m=m.concat(g)}for(let v=0,f=m.length;v<f;v++){let g=m[v];i.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let v=0,f=p.length;v<f;v++){let g=p[v],y=g[0]+u,M=g[1]+u,x=g[2]+u;n.push(y,M,x),l+=3}}this.setIndex(n),this.setAttribute("position",new Xt(i,3)),this.setAttribute("normal",new Xt(s,3)),this.setAttribute("uv",new Xt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let a=e[i];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n})(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let a=e[t.shapes[i]];n.push(a)}return new r(n,t.curveSegments)}},gi=class r extends be{constructor(t=1,e=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,m=[],_=[],p=[],v=[];for(let f=0;f<=n;f++){let g=[],y=f/n,M=0;f===0&&a===0?M=.5/e:f===n&&l===Math.PI&&(M=-.5/e);for(let x=0;x<=e;x++){let S=x/e;u.x=-t*Math.cos(i+S*s)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+S*s)*Math.sin(a+y*o),_.push(u.x,u.y,u.z),d.copy(u).normalize(),p.push(d.x,d.y,d.z),v.push(S+M,1-y),g.push(c++)}h.push(g)}for(let f=0;f<n;f++)for(let g=0;g<e;g++){let y=h[f][g+1],M=h[f][g],x=h[f+1][g],S=h[f+1][g+1];(f!==0||a>0)&&m.push(y,M,S),(f!==n-1||l<Math.PI)&&m.push(M,x,S)}this.setIndex(m),this.setAttribute("position",new Xt(_,3)),this.setAttribute("normal",new Xt(p,3)),this.setAttribute("uv",new Xt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ao=class r extends fr{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Li=class r extends be{constructor(t=1,e=.4,n=12,i=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new F,m=new F,_=new F;for(let p=0;p<=n;p++){let v=a+p/n*o;for(let f=0;f<=i;f++){let g=f/i*s;m.x=(t+e*Math.cos(v))*Math.cos(g),m.y=(t+e*Math.cos(v))*Math.sin(g),m.z=e*Math.sin(v),c.push(m.x,m.y,m.z),d.x=t*Math.cos(g),d.y=t*Math.sin(g),_.subVectors(m,d).normalize(),h.push(_.x,_.y,_.z),u.push(f/i),u.push(p/n)}}for(let p=1;p<=n;p++)for(let v=1;v<=i;v++){let f=(i+1)*p+v-1,g=(i+1)*(p-1)+v-1,y=(i+1)*(p-1)+v,M=(i+1)*p+v;l.push(f,g,M),l.push(g,y,M)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ro=class r extends be{constructor(t=1,e=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new F,d=new F,m=new F,_=new F,p=new F,v=new F,f=new F;for(let y=0;y<=n;++y){let M=y/n*s*Math.PI*2;g(M,s,a,t,m),g(M+.01,s,a,t,_),v.subVectors(_,m),f.addVectors(_,m),p.crossVectors(v,f),f.crossVectors(p,v),p.normalize(),f.normalize();for(let x=0;x<=i;++x){let S=x/i*Math.PI*2,L=-e*Math.cos(S),D=e*Math.sin(S);u.x=m.x+(L*f.x+D*p.x),u.y=m.y+(L*f.y+D*p.y),u.z=m.z+(L*f.z+D*p.z),l.push(u.x,u.y,u.z),d.subVectors(u,m).normalize(),c.push(d.x,d.y,d.z),h.push(y/n),h.push(x/i)}}for(let y=1;y<=n;y++)for(let M=1;M<=i;M++){let x=(i+1)*(y-1)+(M-1),S=(i+1)*y+(M-1),L=(i+1)*y+M,D=(i+1)*(y-1)+M;o.push(x,S,D),o.push(S,L,D)}function g(y,M,x,S,L){let D=Math.cos(y),A=Math.sin(y),B=x/M*y,R=Math.cos(B);L.x=S*(2+R)*.5*D,L.y=S*(2+R)*A*.5,L.z=S*Math.sin(B)*.5}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},ai=class r extends be{constructor(t=new Dr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new Nt,h=new F,u=[],d=[],m=[],_=[];function p(v){h=t.getPointAt(v/e,h);let f=a.normals[v],g=a.binormals[v];for(let y=0;y<=i;y++){let M=y/i*Math.PI*2,x=Math.sin(M),S=-Math.cos(M);l.x=S*f.x+x*g.x,l.y=S*f.y+x*g.y,l.z=S*f.z+x*g.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)p(v);p(s===!1?e:0),(function(){for(let v=0;v<=e;v++)for(let f=0;f<=i;f++)c.x=v/e,c.y=f/i,m.push(c.x,c.y)})(),(function(){for(let v=1;v<=e;v++)for(let f=1;f<=i;f++){let g=(i+1)*(v-1)+(f-1),y=(i+1)*v+(f-1),M=(i+1)*v+f,x=(i+1)*(v-1)+f;_.push(g,y,x),_.push(y,M,x)}})()})(),this.setIndex(_),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new So[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Co=class extends be{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new F,s=new F;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let m=d,_=d+u.count;m<_;m+=3)for(let p=0;p<3;p++){let v=o.getX(m+p),f=o.getX(m+(p+1)%3);i.fromBufferAttribute(a,v),s.fromBufferAttribute(a,f),S0(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),S0(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Xt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function S0(r,t,e){let n=`${r.x},${r.y},${r.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${r.x},${r.y},${r.z}`;return e.has(n)!==!0&&e.has(i)!==!0&&(e.add(n),e.add(i),!0)}var zg=Object.freeze({__proto__:null,BoxGeometry:Kn,CapsuleGeometry:vo,CircleGeometry:pr,ConeGeometry:ms,CylinderGeometry:Wn,DodecahedronGeometry:yo,EdgesGeometry:xo,ExtrudeGeometry:Xe,IcosahedronGeometry:To,LatheGeometry:vs,OctahedronGeometry:Eo,PlaneGeometry:tn,PolyhedronGeometry:fr,RingGeometry:ys,ShapeGeometry:wo,SphereGeometry:gi,TetrahedronGeometry:Ao,TorusGeometry:Li,TorusKnotGeometry:Ro,TubeGeometry:ai,WireframeGeometry:Co});function Gr(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Un(r){let t={};for(let e=0;e<r.length;e++){let n=Gr(r[e]);for(let i in n)t[i]=n[i]}return t}function yh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var xu={clone:Gr,merge:Un},Qn=class extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=(function(e){let n=[];for(let i=0;i<e.length;i++)n.push(e[i].clone());return n})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Po=class extends Qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},An=class extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$e=class extends An{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var va=class extends Zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Io=class extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ao(r,t){return r&&r.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r):r}var gr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Do=class extends gr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ic:s=t,o=2*e-n;break;case rc:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:a=t,l=2*n-e;break;case rc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(n-e)/(i-e),p=_*_,v=p*_,f=-d*v+2*d*p-d*_,g=(1+d)*v+(-1.5-2*d)*p+(-.5+d)*_+1,y=(-1-m)*v+(1.5+m)*p+.5*_,M=m*v-m*p;for(let x=0;x!==o;++x)s[x]=f*a[h+x]+g*a[c+x]+y*a[l+x]+M*a[u+x];return s}},No=class extends gr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Uo=class extends gr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Fo=class extends gr{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,d=h.outTangents;if(!u||!d){let p=(n-e)/(i-e),v=1-p;for(let f=0;f!==o;++f)s[f]=a[c+f]*v+a[l+f]*p;return s}let m=2*o,_=t-1;for(let p=0;p!==o;++p){let v=a[c+p],f=a[l+p],g=_*m+2*p,y=d[g],M=d[g+1],x=t*m+2*p,S=u[x],L=u[x+1],D,A,B,R,P,N=(n-e)/(i-e);for(let k=0;k<8;k++){D=N*N,A=D*N,B=1-N,R=B*B,P=R*B;let j=P*e+3*R*N*y+3*B*D*S+A*i-n;if(Math.abs(j)<1e-10)break;let z=3*R*(y-e)+6*B*N*(S-y)+3*D*(i-S);if(Math.abs(z)<1e-10)break;N-=j/z,N=Math.max(0,Math.min(1,N))}s[p]=P*v+3*R*N*M+3*B*D*L+A*f}return s}},Yn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(e,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case uo:e=this.InterpolantFactoryMethodLinear;break;case co:e=this.InterpolantFactoryMethodSmooth;break;case ec:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return pe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return co;case this.InterpolantFactoryMethodBezier:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){de("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){de("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Xd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){de("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===co,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o];if(c!==t[o+1]&&(o!==1||c!==t[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let _=e[h+m];if(_!==e[u+m]||_!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Yn.prototype.ValueTypeName="",Yn.prototype.TimeBufferType=Float32Array,Yn.prototype.ValueBufferType=Float32Array,Yn.prototype.DefaultInterpolation=uo;var lr=class extends Yn{constructor(t,e,n){super(t,e,n)}};lr.prototype.ValueTypeName="bool",lr.prototype.ValueBufferType=Array,lr.prototype.DefaultInterpolation=ta,lr.prototype.InterpolantFactoryMethodLinear=void 0,lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Yn{constructor(t,e,n,i){super(t,e,n,i)}};Oo.prototype.ValueTypeName="color";var Bo=class extends Yn{constructor(t,e,n,i){super(t,e,n,i)}};Bo.prototype.ValueTypeName="number";var zo=class extends gr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(s,0,a,c-o,a,c,l);return s}},ya=class extends Yn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion",ya.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Yn{constructor(t,e,n){super(t,e,n)}};cr.prototype.ValueTypeName="string",cr.prototype.ValueBufferType=Array,cr.prototype.DefaultInterpolation=ta,cr.prototype.InterpolantFactoryMethodLinear=void 0,cr.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Yn{constructor(t,e,n,i){super(t,e,n,i)}};ko.prototype.ValueTypeName="vector";var Go=class{constructor(t,e,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],_=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mu=new Go,Ho=class{constructor(t){this.manager=t!==void 0?t:Mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xa=class extends xs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ql=new we,T0=new F,E0=new F,Vo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;T0.setFromMatrixPosition(t.matrixWorld),e.position.copy(T0),E0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(E0),e.updateMatrixWorld(),Ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===cs||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oo=new F,lo=new bn,wi=new F,Ms=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oo,lo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(oo,lo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},or=new F,w0=new Nt,A0=new Nt,En=class extends Ms{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*us*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*os*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*us*Math.atan(Math.tan(.5*os*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(or.x,or.y).multiplyScalar(-t/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-t/or.z)}getViewSize(t,e){return this.getViewBounds(t,w0,A0),e.subVectors(A0,w0)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*os*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var uc=class extends Vo{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},Ma=class extends xs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uc}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},bs=class extends Ms{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dc=class extends Vo{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends xs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new dc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var kg=new we,Gg=new we,Hg=new we;var ss=-90,Wo=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new En(ss,1,t,e);i.layers=this.layers,this.add(i);let s=new En(ss,1,t,e);s.layers=this.layers,this.add(s);let a=new En(ss,1,t,e);a.layers=this.layers,this.add(a);let o=new En(ss,1,t,e);o.layers=this.layers,this.add(o);let l=new En(ss,1,t,e);l.layers=this.layers,this.add(l);let c=new En(ss,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==cs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(n,0,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=p,t.setRenderTarget(n,5,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Xo=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Vg=new F,Wg=new bn,Xg=new F,jg=new F,qg=new F;var Yg=new F,Zg=new bn,Jg=new F,Kg=new F;var xh="\\[\\]\\.:\\/",bp=new RegExp("["+xh+"]","g"),tc="[^"+xh+"]",Sp="[^"+xh.replace("\\.","")+"]",Tp=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",tc)+/(WCOD+)?/.source.replace("WCOD",Sp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc)+"$"),Ep=["material","materials","bones","map"],Je=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bp,"")}static parseTrackName(t){let e=Tp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Ep.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void pe("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void de("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void de("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void de("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let a=t[i];if(a===void 0)return void de("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+i+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry)return void de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=class{constructor(r,t,e){let n=e||Je.parseTrackName(t);this._targetGroup=r,this._bindings=r.subscribe_(t,n)}getValue(r,t){this.bind();let e=this._targetGroup.nCachedObjects_,n=this._bindings[e];n!==void 0&&n.getValue(r,t)}setValue(r,t){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].setValue(r,t)}bind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].bind()}unbind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].unbind()}},Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray],Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $g=new Float32Array(1);var R0=new we,ba=class{constructor(t,e,n=0,i=1/0){this.ray=new Pi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):de("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return R0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(R0),this}intersectObject(t,e=!0,n=[]){return pc(t,this,n,e),n.sort(C0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)pc(t[i],this,n,e);return n.sort(C0),n}};function C0(r,t){return r.distance-t.distance}function pc(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)pc(s[a],t,e,!0)}}var Ss=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Qg=new Nt;var t1=new F,e1=new F,n1=new F,i1=new F,r1=new F,s1=new F,a1=new F;var o1=new F;var l1=new F,c1=new we,h1=new we;var u1=new F,d1=new ue,p1=new ue;var f1=new F,m1=new F,g1=new F;var _1=new F,v1=new Ms;var y1=new pn;var x1=new F;var Sa=class extends Ci{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){t!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=t):pe("Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function Mh(r,t,e,n){let i=(function(s){switch(s){case ti:case Lc:return{byteLength:1,components:1};case Rs:case Dc:case Ni:return{byteLength:2,components:1};case $o:case Qo:return{byteLength:2,components:4};case $i:case Ko:case oi:return{byteLength:4,components:1};case Nc:case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(e){case 1021:return r*t;case tl:case el:return r*t/i.components*i.byteLength;case 1030:case 1031:return r*t*2/i.components*i.byteLength;case 1022:return r*t*3/i.components*i.byteLength;case vi:case 1033:return r*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}})),typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Wu(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Ap(r){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(r.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let i=t.get(e);if(i===void 0)t.set(e,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(e,n));else if(i.version<e.version){if(i.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],m=c[u];m.start<=d.start+d.count+1?d.count=Math.max(d.count,m.start+m.count-d.start):(++h,c[h]=m)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let m=c[u];r.bufferSubData(o,m.start*l.BYTES_PER_ELEMENT,l,m.start,m.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,e,n),i.version=e.version}}}}var Pe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Kt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},Fi={basic:{uniforms:Un([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:Un([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:Un([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:Un([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:Un([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:Un([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:Un([Kt.points,Kt.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:Un([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:Un([Kt.common,Kt.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:Un([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:Un([Kt.sprite,Kt.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distance:{uniforms:Un([Kt.common,Kt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distance_vert,fragmentShader:Pe.distance_frag},shadow:{uniforms:Un([Kt.lights,Kt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};Fi.physical={uniforms:Un([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var ll={r:0,b:0,g:0},Hr=new Vn,Rp=new we;function Cp(r,t,e,n,i,s){let a=new ue(0),o,l,c=i===!0?0:1,h=null,u=0,d=null;function m(p){let v=p.isScene===!0?p.background:null;if(v&&v.isTexture){let f=p.backgroundBlurriness>0;v=t.get(v,f)}return v}function _(p,v){p.getRGB(ll,yh(r)),e.buffers.color.setClear(ll.r,ll.g,ll.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(p,v=1){a.set(p),c=v,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(a,c)},render:function(p){let v=!1,f=m(p);f===null?_(a,c):f&&f.isColor&&(_(f,1),v=!0);let g=r.xr.getEnvironmentBlendMode();g==="additive"?e.buffers.color.setClear(0,0,0,1,s):g==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(p,v){let f=m(v);f&&(f.isCubeTexture||f.mapping===Aa)?(l===void 0&&(l=new oe(new Kn(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Gr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(g,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),Hr.copy(v.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,f.isCubeTexture&&f.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),l.material.uniforms.envMap.value=f,l.material.uniforms.flipEnvMap.value=f.isCubeTexture&&f.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rp.makeRotationFromEuler(Hr)),l.material.toneMapped=Ue.getTransfer(f.colorSpace)!==ke,h===f&&u===f.version&&d===r.toneMapping||(l.material.needsUpdate=!0,h=f,u=f.version,d=r.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new oe(new tn(2,2),new Qn({name:"BackgroundMaterial",uniforms:Gr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=Ue.getTransfer(f.colorSpace)!==ke,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),h===f&&u===f.version&&d===r.toneMapping||(o.material.needsUpdate=!0,h=f,u=f.version,d=r.toneMapping),o.layers.enableAll(),p.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function Pp(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(f){return r.bindVertexArray(f)}function l(f){return r.deleteVertexArray(f)}function c(f){let g=[],y=[],M=[];for(let x=0;x<e;x++)g[x]=0,y[x]=0,M[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:y,attributeDivisors:M,object:f,attributes:{},index:null}}function h(){let f=s.newAttributes;for(let g=0,y=f.length;g<y;g++)f[g]=0}function u(f){d(f,0)}function d(f,g){let y=s.newAttributes,M=s.enabledAttributes,x=s.attributeDivisors;y[f]=1,M[f]===0&&(r.enableVertexAttribArray(f),M[f]=1),x[f]!==g&&(r.vertexAttribDivisor(f,g),x[f]=g)}function m(){let f=s.newAttributes,g=s.enabledAttributes;for(let y=0,M=g.length;y<M;y++)g[y]!==f[y]&&(r.disableVertexAttribArray(y),g[y]=0)}function _(f,g,y,M,x,S,L){L===!0?r.vertexAttribIPointer(f,g,y,x,S):r.vertexAttribPointer(f,g,y,M,x,S)}function p(){v(),a=!0,s!==i&&(s=i,o(s.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(f,g,y,M,x){let S=!1,L=(function(D,A,B,R){let P=R.wireframe===!0,N=n[A.id];N===void 0&&(N={},n[A.id]=N);let k=D.isInstancedMesh===!0?D.id:0,j=N[k];j===void 0&&(j={},N[k]=j);let z=j[B.id];z===void 0&&(z={},j[B.id]=z);let T=z[P];return T===void 0&&(T=c(r.createVertexArray()),z[P]=T),T})(f,M,y,g);s!==L&&(s=L,o(s.object)),S=(function(D,A,B,R){let P=s.attributes,N=A.attributes,k=0,j=B.getAttributes();for(let z in j)if(j[z].location>=0){let T=P[z],Z=N[z];if(Z===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),T===void 0||T.attribute!==Z||Z&&T.data!==Z.data)return!0;k++}return s.attributesNum!==k||s.index!==R})(f,M,y,x),S&&(function(D,A,B,R){let P={},N=A.attributes,k=0,j=B.getAttributes();for(let z in j)if(j[z].location>=0){let T=N[z];T===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(T=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(T=D.instanceColor));let Z={};Z.attribute=T,T&&T.data&&(Z.data=T.data),P[z]=Z,k++}s.attributes=P,s.attributesNum=k,s.index=R})(f,M,y,x),x!==null&&t.update(x,r.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,(function(D,A,B,R){h();let P=R.attributes,N=B.getAttributes(),k=A.defaultAttributeValues;for(let j in N){let z=N[j];if(z.location>=0){let T=P[j];if(T===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(T=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(T=D.instanceColor)),T!==void 0){let Z=T.normalized,ct=T.itemSize,at=t.get(T);if(at===void 0)continue;let J=at.buffer,K=at.type,tt=at.bytesPerElement,Q=K===r.INT||K===r.UNSIGNED_INT||T.gpuType===Ko;if(T.isInterleavedBufferAttribute){let H=T.data,nt=H.stride,st=T.offset;if(H.isInstancedInterleavedBuffer){for(let E=0;E<z.locationSize;E++)d(z.location+E,H.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let E=0;E<z.locationSize;E++)u(z.location+E);r.bindBuffer(r.ARRAY_BUFFER,J);for(let E=0;E<z.locationSize;E++)_(z.location+E,ct/z.locationSize,K,Z,nt*tt,(st+ct/z.locationSize*E)*tt,Q)}else{if(T.isInstancedBufferAttribute){for(let H=0;H<z.locationSize;H++)d(z.location+H,T.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let H=0;H<z.locationSize;H++)u(z.location+H);r.bindBuffer(r.ARRAY_BUFFER,J);for(let H=0;H<z.locationSize;H++)_(z.location+H,ct/z.locationSize,K,Z,ct*tt,ct/z.locationSize*H*tt,Q)}}else if(k!==void 0){let Z=k[j];if(Z!==void 0)switch(Z.length){case 2:r.vertexAttrib2fv(z.location,Z);break;case 3:r.vertexAttrib3fv(z.location,Z);break;case 4:r.vertexAttrib4fv(z.location,Z);break;default:r.vertexAttrib1fv(z.location,Z)}}}}m()})(f,g,y,M),x!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(x).buffer))},reset:p,resetDefaultState:v,dispose:function(){p();for(let f in n){let g=n[f];for(let y in g){let M=g[y];for(let x in M){let S=M[x];for(let L in S)l(S[L].object),delete S[L];delete M[x]}}delete n[f]}},releaseStatesOfGeometry:function(f){if(n[f.id]===void 0)return;let g=n[f.id];for(let y in g){let M=g[y];for(let x in M){let S=M[x];for(let L in S)l(S[L].object),delete S[L];delete M[x]}}delete n[f.id]},releaseStatesOfObject:function(f){for(let g in n){let y=n[g],M=f.isInstancedMesh===!0?f.id:0,x=y[M];if(x!==void 0){for(let S in x){let L=x[S];for(let D in L)l(L[D].object),delete L[D];delete x[S]}delete y[M],Object.keys(y).length===0&&delete n[g]}}},releaseStatesOfProgram:function(f){for(let g in n){let y=n[g];for(let M in y){let x=y[M];if(x[f.id]===void 0)continue;let S=x[f.id];for(let L in S)l(S[L].object),delete S[L];delete x[f.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:m}}function Ip(r,t,e){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),e.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),e.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];e.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];e.update(h,n,1)}}}function Lp(r,t,e,n){let i;function s(l){if(l==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);return o!==a&&(pe("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o),{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let l=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(l){return l===vi||n.convert(l)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(l){let c=l===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(l!==ti&&n.convert(l)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&l!==oi&&!c)},precision:a,logarithmicDepthBuffer:e.logarithmicDepthBuffer===!0,reversedDepthBuffer:e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),maxTextures:r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:r.getParameter(r.MAX_SAMPLES),samples:r.getParameter(r.SAMPLES)}}function Dp(r){let t=this,e=null,n=0,i=!1,s=!1,a=new ri,o=new Re,l={value:null,needsUpdate:!1};function c(h,u,d,m){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let v=d+4*_,f=u.matrixWorldInverse;o.getNormalMatrix(f),(p===null||p.length<v)&&(p=new Float32Array(v));for(let g=0,y=d;g!==_;++g,y+=4)a.copy(h[g]).applyMatrix4(f,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,v=r.get(h);if(!i||m===null||m.length===0||s&&!p)s?c(null):(function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0})();else{let f=s?0:n,g=4*f,y=v.clippingState||null;l.value=y,y=c(m,u,g,d);for(let M=0;M!==g;++M)y[M]=e[M];v.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=f}}}var bu=[.125,.215,.35,.446,.526,.582],Ca=20,Pa=new bs,Su=new ue,bh=null,Sh=0,Th=0,Eh=!1,Np=new F,Ds=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:a=256,position:o=Np}=s;bh=this._renderer.getRenderTarget(),Sh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(bh,Sh,Th),this._renderer.xr.enabled=Eh,t.scissorTest=!1,Is(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bh=this._renderer.getRenderTarget(),Sh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Ni,format:vi,colorSpace:Ir,depthBuffer:!1},i=Tu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+bu.length;for(let d=0;d<u;d++){let m=Math.pow(2,h);o.push(m);let _=1/m;d>a-4?_=bu[d-a+4-1]:d===0&&(_=0),l.push(_);let p=1/(m-2),v=-p,f=1+p,g=[v,v,f,v,f,f,v,v,f,f,v,f],y=6,M=6,x=3,S=2,L=1,D=new Float32Array(x*M*y),A=new Float32Array(S*M*y),B=new Float32Array(L*M*y);for(let P=0;P<y;P++){let N=P%3*2/3-1,k=P>2?0:-1,j=[N,k,0,N+2/3,k,0,N+2/3,k+1,0,N,k,0,N+2/3,k+1,0,N,k+1,0];D.set(j,x*M*P),A.set(g,S*M*P);let z=[P,P,P,P,P,P];B.set(z,L*M*P)}let R=new be;R.setAttribute("position",new Ln(D,x)),R.setAttribute("uv",new Ln(A,S)),R.setAttribute("faceIndex",new Ln(B,L)),c.push(new oe(R,null)),h>4&&h--}return{lodMeshes:c,sizeLods:o,sigmas:l}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ca),h=new F(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:Ca,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})})(s,t,e),this._ggxMaterial=(function(a,o,l){return new Qn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:hl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Di,depthTest:!1,depthWrite:!1})})(s,t,e)}return i}_compileMaterial(t){let e=new oe(new be,t);this._renderer.compile(e,Pa)}_sceneToCubeUV(t,e,n,i,s){let a=new En(90,1,e,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(Su),c.toneMapping=_i,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new oe(new Kn,new Ji({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,m=d.material,_=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(Su),_=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[v],s.y,s.z)):f===1?(a.up.set(0,0,o[v]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[v],s.z)):(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[v]));let g=this._cubeSize;Is(i,f*g,v>2?g:0,g,g),c.setRenderTarget(i),_&&c.render(d,a),c.render(t,a)}c.toneMapping=u,c.autoClear=h,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===As||t.mapping===Or;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let s=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=t;let o=this._cubeSize;Is(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,Pa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h)*(0+1.25*c),{_lodMax:d}=this,m=this._sizeLods[n],_=3*m*(n>d-4?n-d+4:0),p=4*(this._cubeSize-m);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=d-e,Is(s,_,p,3*m,2*m),i.setRenderTarget(s),i.render(o,Pa),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=d-n,Is(t,_,p,3*m,2*m),i.setRenderTarget(t),i.render(o,Pa)}_blur(t,e,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&de("blur direction must be either latitudinal or longitudinal!");let h=this._lodMeshes[i];h.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,_=s/m,p=isFinite(s)?1+Math.floor(3*_):Ca;p>Ca&&pe(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to 20`);let v=[],f=0;for(let M=0;M<Ca;++M){let x=M/_,S=Math.exp(-x*x/2);v.push(S),M===0?f+=S:M<p&&(f+=2*S)}for(let M=0;M<v.length;M++)v[M]=v[M]/f;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:g}=this;u.dTheta.value=m,u.mipInt.value=g-n;let y=this._sizeLods[i];Is(e,3*y*(i>g-4?i-g+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(e),l.render(h,Pa)}};function Tu(r,t,e){let n=new Zn(r,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Is(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Eu(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function wu(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function hl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var ul=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ca(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Kn(5,5,5),s=new Qn({name:"CubemapFromEquirect",uniforms:Gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Di});s.uniforms.tEquirect.value=e;let a=new oe(i,s),o=e.minFilter;return e.minFilter===Br&&(e.minFilter=Mn),new Wo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}};function Up(r){let t=new WeakMap,e=new WeakMap,n=null;function i(o,l){return l===Yo?o.mapping=As:l===Zo&&(o.mapping=Or),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture){let h=c.mapping,u=h===Yo||h===Zo,d=h===As||h===Or;if(u||d){let m=e.get(c),_=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==_)return n===null&&(n=new Ds(r)),m=u?n.fromEquirectangular(c,m):n.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),m.texture;if(m!==void 0)return m.texture;{let p=c.image;return u&&p&&p.height>0||d&&p&&(function(v){let f=0,g=6;for(let y=0;y<g;y++)v[y]!==void 0&&f++;return f===g})(p)?(n===null&&(n=new Ds(r)),m=u?n.fromEquirectangular(c):n.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),c.addEventListener("dispose",a),m.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===Yo||h===Zo){if(t.has(c))return i(t.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let d=new ul(u.height);return d.fromEquirectangularTexture(r,c),t.set(c,d),c.addEventListener("dispose",s),i(d.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function Fp(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ia("WebGLRenderer: "+n+" extension not supported."),i}}}function Op(r,t,e,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let u in c.attributes)t.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(t.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(u===void 0)return;if(h!==null){let p=h.array;d=h.version;for(let v=0,f=p.length;v<f;v+=3){let g=p[v+0],y=p[v+1],M=p[v+2];c.push(g,y,y,M,M,g)}}else{let p=u.array;d=u.version;for(let v=0,f=p.length/3-1;v<f;v+=3){let g=v+0,y=v+1,M=v+2;c.push(g,y,y,M,M,g)}}let m=new(u.count>=65535?aa:sa)(c,1);m.version=d;let _=s.get(l);_&&t.remove(_),s.set(l,m)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,e.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)t.update(c[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Bp(r,t,e){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),e.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),e.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];e.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let m=0;m<c;m++)d+=l[m]*h[m];e.update(d,n,1)}}}function zp(r){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,i){switch(t.calls++,n){case r.TRIANGLES:t.triangles+=i*(e/3);break;case r.LINES:t.lines+=i*(e/2);break;case r.LINE_STRIP:t.lines+=i*(e-1);break;case r.LINE_LOOP:t.lines+=i*e;break;case r.POINTS:t.points+=i*e;break;default:de("WebGLInfo: Unknown draw mode:",n)}}}}function kp(r,t,e){let n=new WeakMap,i=new Ke;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let D=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],f=a.morphAttributes.color||[],g=0;d===!0&&(g=1),m===!0&&(g=2),_===!0&&(g=3);let y=a.attributes.position.count*g,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let x=new Float32Array(y*M*4*h),S=new ra(x,y,M,h);S.type=oi,S.needsUpdate=!0;let L=4*g;for(let A=0;A<h;A++){let B=p[A],R=v[A],P=f[A],N=y*M*4*A;for(let k=0;k<B.count;k++){let j=k*L;d===!0&&(i.fromBufferAttribute(B,k),x[N+j+0]=i.x,x[N+j+1]=i.y,x[N+j+2]=i.z,x[N+j+3]=0),m===!0&&(i.fromBufferAttribute(R,k),x[N+j+4]=i.x,x[N+j+5]=i.y,x[N+j+6]=i.z,x[N+j+7]=0),_===!0&&(i.fromBufferAttribute(P,k),x[N+j+8]=i.x,x[N+j+9]=i.y,x[N+j+10]=i.z,x[N+j+11]=P.itemSize===4?i.w:1)}}u={count:h,texture:S,size:new Nt(y,M)},n.set(a,u),a.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let m=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",m),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function Gp(r,t,e,n,i){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:function(o){let l=i.render.frame,c=o.geometry,h=t.get(o,c);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(e.update(o.instanceMatrix,r.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,r.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h},dispose:function(){s=new WeakMap}}}var Hp={[Ec]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[wa]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function Vp(r,t,e,n,i){let s=new Zn(t,e,{type:r,depthBuffer:n,stencilBuffer:i}),a=new Zn(t,e,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),o=new be;o.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let l=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new oe(o,l),h=new bs(-1,1,1,-1,0,1),u,d=null,m=null,_=!1,p=null,v=[],f=!1;this.setSize=function(g,y){s.setSize(g,y),a.setSize(g,y);for(let M=0;M<v.length;M++){let x=v[M];x.setSize&&x.setSize(g,y)}},this.setEffects=function(g){v=g,f=v.length>0&&v[0].isRenderPass===!0;let y=s.width,M=s.height;for(let x=0;x<v.length;x++){let S=v[x];S.setSize&&S.setSize(y,M)}},this.begin=function(g,y){if(_||g.toneMapping===_i&&v.length===0)return!1;if(p=y,y!==null){let M=y.width,x=y.height;s.width===M&&s.height===x||this.setSize(M,x)}return f===!1&&g.setRenderTarget(s),u=g.toneMapping,g.toneMapping=_i,!0},this.hasRenderPass=function(){return f},this.end=function(g,y){g.toneMapping=u,_=!0;let M=s,x=a;for(let S=0;S<v.length;S++){let L=v[S];if(L.enabled!==!1&&(L.render(g,x,M,y),L.needsSwap!==!1)){let D=M;M=x,x=D}}if(d!==g.outputColorSpace||m!==g.toneMapping){d=g.outputColorSpace,m=g.toneMapping,l.defines={},Ue.getTransfer(d)===ke&&(l.defines.SRGB_TRANSFER="");let S=Hp[m];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,g.setRenderTarget(p),g.render(c,h),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Xu=new kn,Rh=new dr(1,1),ju=new ra,qu=new mo,Yu=new ca,Au=[],Ru=[],Cu=new Float32Array(16),Pu=new Float32Array(9),Iu=new Float32Array(4);function Ns(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Au[i];if(s===void 0&&(s=new Float32Array(i),Au[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function _n(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function vn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function pl(r,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Wp(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Xp(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;r.uniform2fv(this.addr,t),vn(e,t)}}function jp(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;r.uniform3fv(this.addr,t),vn(e,t)}}function qp(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;r.uniform4fv(this.addr,t),vn(e,t)}}function Yp(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;Iu.set(n),r.uniformMatrix2fv(this.addr,!1,Iu),vn(e,n)}}function Zp(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;Pu.set(n),r.uniformMatrix3fv(this.addr,!1,Pu),vn(e,n)}}function Jp(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;Cu.set(n),r.uniformMatrix4fv(this.addr,!1,Cu),vn(e,n)}}function Kp(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function $p(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;r.uniform2iv(this.addr,t),vn(e,t)}}function Qp(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;r.uniform3iv(this.addr,t),vn(e,t)}}function tf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;r.uniform4iv(this.addr,t),vn(e,t)}}function ef(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function nf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;r.uniform2uiv(this.addr,t),vn(e,t)}}function rf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;r.uniform3uiv(this.addr,t),vn(e,t)}}function sf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;r.uniform4uiv(this.addr,t),vn(e,t)}}function af(r,t,e){let n=this.cache,i=e.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Rh.compareFunction=e.isReversedDepthBuffer()?ol:al,s=Rh):s=Xu,e.setTexture2D(t||s,i)}function of(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||qu,i)}function lf(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Yu,i)}function cf(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ju,i)}function hf(r,t){r.uniform1fv(this.addr,t)}function uf(r,t){let e=Ns(t,this.size,2);r.uniform2fv(this.addr,e)}function df(r,t){let e=Ns(t,this.size,3);r.uniform3fv(this.addr,e)}function pf(r,t){let e=Ns(t,this.size,4);r.uniform4fv(this.addr,e)}function ff(r,t){let e=Ns(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function mf(r,t){let e=Ns(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function gf(r,t){let e=Ns(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function _f(r,t){r.uniform1iv(this.addr,t)}function vf(r,t){r.uniform2iv(this.addr,t)}function yf(r,t){r.uniform3iv(this.addr,t)}function xf(r,t){r.uniform4iv(this.addr,t)}function Mf(r,t){r.uniform1uiv(this.addr,t)}function bf(r,t){r.uniform2uiv(this.addr,t)}function Sf(r,t){r.uniform3uiv(this.addr,t)}function Tf(r,t){r.uniform4uiv(this.addr,t)}function Ef(r,t,e){let n=this.cache,i=t.length,s=pl(e,i),a;_n(n,s)||(r.uniform1iv(this.addr,s),vn(n,s)),a=this.type===r.SAMPLER_2D_SHADOW?Rh:Xu;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function wf(r,t,e){let n=this.cache,i=t.length,s=pl(e,i);_n(n,s)||(r.uniform1iv(this.addr,s),vn(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||qu,s[a])}function Af(r,t,e){let n=this.cache,i=t.length,s=pl(e,i);_n(n,s)||(r.uniform1iv(this.addr,s),vn(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Yu,s[a])}function Rf(r,t,e){let n=this.cache,i=t.length,s=pl(e,i);_n(n,s)||(r.uniform1iv(this.addr,s),vn(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ju,s[a])}var Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=(function(i){switch(i){case 5126:return Wp;case 35664:return Xp;case 35665:return jp;case 35666:return qp;case 35674:return Yp;case 35675:return Zp;case 35676:return Jp;case 5124:case 35670:return Kp;case 35667:case 35671:return $p;case 35668:case 35672:return Qp;case 35669:case 35673:return tf;case 5125:return ef;case 36294:return nf;case 36295:return rf;case 36296:return sf;case 35678:case 36198:case 36298:case 36306:case 35682:return af;case 35679:case 36299:case 36307:return of;case 35680:case 36300:case 36308:case 36293:return lf;case 36289:case 36303:case 36311:case 36292:return cf}})(e.type)}},Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(i){switch(i){case 5126:return hf;case 35664:return uf;case 35665:return df;case 35666:return pf;case 35674:return ff;case 35675:return mf;case 35676:return gf;case 5124:case 35670:return _f;case 35667:case 35671:return vf;case 35668:case 35672:return yf;case 35669:case 35673:return xf;case 5125:return Mf;case 36294:return bf;case 36295:return Sf;case 36296:return Tf;case 35678:case 36198:case 36298:case 36306:case 35682:return Ef;case 35679:case 36299:case 36307:return wf;case 35680:case 36300:case 36308:case 36293:return Af;case 36289:case 36303:case 36311:case 36292:return Rf}})(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(t,e[o.id],n)}}},wh=/(\w+)(\])?(\[|\.)?/g;function Lu(r,t){r.seq.push(t),r.map[t.id]=t}function Cf(r,t,e){let n=r.name,i=n.length;for(wh.lastIndex=0;;){let s=wh.exec(n),a=wh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){Lu(e,c===void 0?new Ch(o,r,t):new Ph(o,r,t));break}{let h=e.map[o];h===void 0&&(h=new Ih(o),Lu(e,h)),e=h}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a);Cf(o,t.getUniformLocation(e,o.name),this)}let i=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Du(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Pf=0,Nu=new Re;function Uu(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=(r.getShaderInfoLog(t)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let m=u;m<d;m++){let _=m+1;h.push(`${_===l?">":" "} ${_}: ${c[m]}`)}return h.join(`
`)})(r.getShaderSource(t),a)}return i}function If(r,t){let e=(function(n){Ue._getMatrix(Nu,Ue.workingColorSpace,n);let i=`mat3( ${Nu.elements.map(s=>s.toFixed(4))} )`;switch(Ue.getTransfer(n)){case ea:return[i,"LinearTransferOETF"];case ke:return[i,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Lf={[Ec]:"Linear",[wc]:"Reinhard",[Ac]:"Cineon",[wa]:"ACESFilmic",[Cc]:"AgX",[Pc]:"Neutral",[Rc]:"Custom"};function Df(r,t){let e=Lf[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cl=new F;function Nf(){return Ue.getLuminanceCoefficients(cl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${cl.x.toFixed(4)}, ${cl.y.toFixed(4)}, ${cl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ia(r){return r!==""}function Fu(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ou(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(r){return r.replace(Uf,Of)}var Ff=new Map;function Of(r,t){let e=Pe[t];if(e===void 0){let n=Ff.get(t);if(n===void 0)throw new Error("Can not resolve #include <"+t+">");e=Pe[n],pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n)}return Lh(e)}var Bf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(r){return r.replace(Bf,zf)}function zf(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function zu(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var kf={[Ta]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"},Gf={[As]:"ENVMAP_TYPE_CUBE",[Or]:"ENVMAP_TYPE_CUBE",[Aa]:"ENVMAP_TYPE_CUBE_UV"},Hf={[Or]:"ENVMAP_MODE_REFRACTION"},Vf={[$0]:"ENVMAP_BLENDING_MULTIPLY",[Q0]:"ENVMAP_BLENDING_MIX",[tu]:"ENVMAP_BLENDING_ADD"};function Wf(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=(function(R){return kf[R.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(e),c=(function(R){return R.envMap===!1?"ENVMAP_TYPE_CUBE":Gf[R.envMapMode]||"ENVMAP_TYPE_CUBE"})(e),h=(function(R){return R.envMap===!1?"ENVMAP_MODE_REFLECTION":Hf[R.envMapMode]||"ENVMAP_MODE_REFLECTION"})(e),u=(function(R){return R.envMap===!1?"ENVMAP_BLENDING_NONE":Vf[R.combine]||"ENVMAP_BLENDING_NONE"})(e),d=(function(R){let P=R.envMapCubeUVHeight;if(P===null)return null;let N=Math.log2(P)-2,k=1/P;return{texelWidth:1/(3*Math.max(Math.pow(2,N),112)),texelHeight:k,maxMip:N}})(e),m=(function(R){return[R.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",R.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)})(e),_=(function(R){let P=[];for(let N in R){let k=R[N];k!==!1&&P.push("#define "+N+" "+k)}return P.join(`
`)})(s),p=i.createProgram(),v,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ia).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ia).join(`
`),f.length>0&&(f+=`
`)):(v=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),f=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Pe.tonemapping_pars_fragment:"",e.toneMapping!==_i?Df("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,If("linearToOutputTexel",e.outputColorSpace),Nf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),a=Lh(a),a=Fu(a,e),a=Ou(a,e),o=Lh(o),o=Fu(o,e),o=Ou(o,e),a=Bu(a),o=Bu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=g+v+a,M=g+f+o,x=Du(i,i.VERTEX_SHADER,y),S=Du(i,i.FRAGMENT_SHADER,M);function L(R){if(r.debug.checkShaderErrors){let P=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(x)||"",k=i.getShaderInfoLog(S)||"",j=P.trim(),z=N.trim(),T=k.trim(),Z=!0,ct=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,x,S);else{let at=Uu(i,x,"vertex"),J=Uu(i,S,"fragment");de("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+j+`
`+at+`
`+J)}else j!==""?pe("WebGLProgram: Program Info Log:",j):z!==""&&T!==""||(ct=!1);ct&&(R.diagnostics={runnable:Z,programLog:j,vertexShader:{log:z,prefix:v},fragmentShader:{log:T,prefix:f}})}i.deleteShader(x),i.deleteShader(S),D=new Ls(i,p),A=(function(P,N){let k={},j=P.getProgramParameter(N,P.ACTIVE_ATTRIBUTES);for(let z=0;z<j;z++){let T=P.getActiveAttrib(N,z),Z=T.name,ct=1;T.type===P.FLOAT_MAT2&&(ct=2),T.type===P.FLOAT_MAT3&&(ct=3),T.type===P.FLOAT_MAT4&&(ct=4),k[Z]={type:T.type,location:P.getAttribLocation(N,Z),locationSize:ct}}return k})(i,p)}let D,A;i.attachShader(p,x),i.attachShader(p,S),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p),this.getUniforms=function(){return D===void 0&&L(this),D},this.getAttributes=function(){return A===void 0&&L(this),A};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=i.getProgramParameter(p,37297)),B},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pf++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=S,this}var Xf=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nh(t),e.set(t,n)),n}},Nh=class{constructor(t){this.id=Xf++,this.code=t,this.usedTimes=0}};function jf(r,t,e,n,i,s){let a=new ps,o=new Dh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,v,f,g,y){let M=g.fog,x=y.geometry,S=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?g.environment:null,L=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,D=t.get(p.envMap||S,L),A=D&&D.mapping===Aa?D.image.height:null,B=m[p.type];p.precision!==null&&(d=n.getMaxPrecision(p.precision),d!==p.precision&&pe("WebGLProgram.getParameters:",p.precision,"not supported, using",d,"instead."));let R=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,P=R!==void 0?R.length:0,N,k,j,z,T=0;if(x.morphAttributes.position!==void 0&&(T=1),x.morphAttributes.normal!==void 0&&(T=2),x.morphAttributes.color!==void 0&&(T=3),B){let Lt=Fi[B];N=Lt.vertexShader,k=Lt.fragmentShader}else N=p.vertexShader,k=p.fragmentShader,o.update(p),j=o.getVertexShaderID(p),z=o.getFragmentShaderID(p);let Z=r.getRenderTarget(),ct=r.state.buffers.depth.getReversed(),at=y.isInstancedMesh===!0,J=y.isBatchedMesh===!0,K=!!p.map,tt=!!p.matcap,Q=!!D,H=!!p.aoMap,nt=!!p.lightMap,st=!!p.bumpMap,E=!!p.normalMap,w=!!p.displacementMap,W=!!p.emissiveMap,O=!!p.metalnessMap,b=!!p.roughnessMap,C=p.anisotropy>0,X=p.clearcoat>0,G=p.dispersion>0,Y=p.iridescence>0,$=p.sheen>0,I=p.transmission>0,dt=C&&!!p.anisotropyMap,it=X&&!!p.clearcoatMap,et=X&&!!p.clearcoatNormalMap,ot=X&&!!p.clearcoatRoughnessMap,pt=Y&&!!p.iridescenceMap,Dt=Y&&!!p.iridescenceThicknessMap,Tt=$&&!!p.sheenColorMap,ut=$&&!!p.sheenRoughnessMap,St=!!p.specularMap,ft=!!p.specularColorMap,Ut=!!p.specularIntensityMap,Pt=I&&!!p.transmissionMap,Yt=I&&!!p.thicknessMap,vt=!!p.gradientMap,jt=!!p.alphaMap,Vt=p.alphaTest>0,ae=!!p.alphaHash,Mt=!!p.extensions,Ft=_i;p.toneMapped&&(Z!==null&&Z.isXRRenderTarget!==!0||(Ft=r.toneMapping));let Gt={shaderID:B,shaderType:p.type,shaderName:p.name,vertexShader:N,fragmentShader:k,defines:p.defines,customVertexShaderID:j,customFragmentShaderID:z,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:d,batching:J,batchingColor:J&&y._colorsTexture!==null,instancing:at,instancingColor:at&&y.instanceColor!==null,instancingMorph:at&&y.morphTexture!==null,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ir,alphaToCoverage:!!p.alphaToCoverage,map:K,matcap:tt,envMap:Q,envMapMode:Q&&D.mapping,envMapCubeUVHeight:A,aoMap:H,lightMap:nt,bumpMap:st,normalMap:E,displacementMap:w,emissiveMap:W,normalMapObjectSpace:E&&p.normalMapType===su,normalMapTangentSpace:E&&p.normalMapType===ru,metalnessMap:O,roughnessMap:b,anisotropy:C,anisotropyMap:dt,clearcoat:X,clearcoatMap:it,clearcoatNormalMap:et,clearcoatRoughnessMap:ot,dispersion:G,iridescence:Y,iridescenceMap:pt,iridescenceThicknessMap:Dt,sheen:$,sheenColorMap:Tt,sheenRoughnessMap:ut,specularMap:St,specularColorMap:ft,specularIntensityMap:Ut,transmission:I,transmissionMap:Pt,thicknessMap:Yt,gradientMap:vt,opaque:p.transparent===!1&&p.blending===Ea&&p.alphaToCoverage===!1,alphaMap:jt,alphaTest:Vt,alphaHash:ae,combine:p.combine,mapUv:K&&_(p.map.channel),aoMapUv:H&&_(p.aoMap.channel),lightMapUv:nt&&_(p.lightMap.channel),bumpMapUv:st&&_(p.bumpMap.channel),normalMapUv:E&&_(p.normalMap.channel),displacementMapUv:w&&_(p.displacementMap.channel),emissiveMapUv:W&&_(p.emissiveMap.channel),metalnessMapUv:O&&_(p.metalnessMap.channel),roughnessMapUv:b&&_(p.roughnessMap.channel),anisotropyMapUv:dt&&_(p.anisotropyMap.channel),clearcoatMapUv:it&&_(p.clearcoatMap.channel),clearcoatNormalMapUv:et&&_(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&_(p.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&_(p.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(p.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&_(p.sheenColorMap.channel),sheenRoughnessMapUv:ut&&_(p.sheenRoughnessMap.channel),specularMapUv:St&&_(p.specularMap.channel),specularColorMapUv:ft&&_(p.specularColorMap.channel),specularIntensityMapUv:Ut&&_(p.specularIntensityMap.channel),transmissionMapUv:Pt&&_(p.transmissionMap.channel),thicknessMapUv:Yt&&_(p.thicknessMap.channel),alphaMapUv:jt&&_(p.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(E||C),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!x.attributes.uv&&(K||jt),fog:!!M,useFog:p.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||x.attributes.normal===void 0&&E===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:y.isSkinnedMesh===!0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:T,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:r.shadowMap.enabled&&f.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ft,decodeVideoTexture:K&&p.map.isVideoTexture===!0&&Ue.getTransfer(p.map.colorSpace)===ke,decodeVideoTextureEmissive:W&&p.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(p.emissiveMap.colorSpace)===ke,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ye,flipSided:p.side===Nn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Mt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&p.extensions.multiDraw===!0||J)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt},getProgramCacheKey:function(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let f in p.defines)v.push(f),v.push(p.defines[f]);return p.isRawShaderMaterial===!1&&((function(f,g){f.push(g.precision),f.push(g.outputColorSpace),f.push(g.envMapMode),f.push(g.envMapCubeUVHeight),f.push(g.mapUv),f.push(g.alphaMapUv),f.push(g.lightMapUv),f.push(g.aoMapUv),f.push(g.bumpMapUv),f.push(g.normalMapUv),f.push(g.displacementMapUv),f.push(g.emissiveMapUv),f.push(g.metalnessMapUv),f.push(g.roughnessMapUv),f.push(g.anisotropyMapUv),f.push(g.clearcoatMapUv),f.push(g.clearcoatNormalMapUv),f.push(g.clearcoatRoughnessMapUv),f.push(g.iridescenceMapUv),f.push(g.iridescenceThicknessMapUv),f.push(g.sheenColorMapUv),f.push(g.sheenRoughnessMapUv),f.push(g.specularMapUv),f.push(g.specularColorMapUv),f.push(g.specularIntensityMapUv),f.push(g.transmissionMapUv),f.push(g.thicknessMapUv),f.push(g.combine),f.push(g.fogExp2),f.push(g.sizeAttenuation),f.push(g.morphTargetsCount),f.push(g.morphAttributeCount),f.push(g.numDirLights),f.push(g.numPointLights),f.push(g.numSpotLights),f.push(g.numSpotLightMaps),f.push(g.numHemiLights),f.push(g.numRectAreaLights),f.push(g.numDirLightShadows),f.push(g.numPointLightShadows),f.push(g.numSpotLightShadows),f.push(g.numSpotLightShadowsWithMaps),f.push(g.numLightProbes),f.push(g.shadowMapType),f.push(g.toneMapping),f.push(g.numClippingPlanes),f.push(g.numClipIntersection),f.push(g.depthPacking)})(v,p),(function(f,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),f.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),f.push(a.mask)})(v,p),v.push(r.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()},getUniforms:function(p){let v=m[p.type],f;if(v){let g=Fi[v];f=xu.clone(g.uniforms)}else f=p.uniforms;return f},acquireProgram:function(p,v){let f=h.get(v);return f!==void 0?++f.usedTimes:(f=new Wf(r,v,p,i),c.push(f),h.set(v,f)),f},releaseProgram:function(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:c,dispose:function(){o.dispose()}}}function qf(){let r=new WeakMap;return{has:function(t){return r.has(t)},get:function(t){let e=r.get(t);return e===void 0&&(e={},r.set(t,e)),e},remove:function(t){r.delete(t)},update:function(t,e,n){r.get(t)[e]=n},dispose:function(){r=new WeakMap}}}function Yf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function ku(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Gu(){let r=[],t=0,e=[],n=[],i=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,d){let m=r[t];return m===void 0?(m={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:d},r[t]=m):(m.id=o.id,m.object=o,m.geometry=l,m.material=c,m.materialVariant=s(o),m.groupOrder=h,m.renderOrder=o.renderOrder,m.z=u,m.group=d),t++,m}return{opaque:e,transmissive:n,transparent:i,init:function(){t=0,e.length=0,n.length=0,i.length=0},push:function(o,l,c,h,u,d){let m=a(o,l,c,h,u,d);c.transmission>0?n.push(m):c.transparent===!0?i.push(m):e.push(m)},unshift:function(o,l,c,h,u,d){let m=a(o,l,c,h,u,d);c.transmission>0?n.unshift(m):c.transparent===!0?i.unshift(m):e.unshift(m)},finish:function(){for(let o=t,l=r.length;o<l;o++){let c=r[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){e.length>1&&e.sort(o||Yf),n.length>1&&n.sort(l||ku),i.length>1&&i.sort(l||ku)}}}function Zf(){let r=new WeakMap;return{get:function(t,e){let n=r.get(t),i;return n===void 0?(i=new Gu,r.set(t,[i])):e>=n.length?(i=new Gu,n.push(i)):i=n[e],i},dispose:function(){r=new WeakMap}}}function Jf(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ue};break;case"SpotLight":e={position:new F,direction:new F,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new F,halfWidth:new F,halfHeight:new F}}return r[t.id]=e,e}}}var Kf=0;function $f(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Qf(r){let t=new Jf,e=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new F);let i=new F,s=new we,a=new we;return{setup:function(o){let l=0,c=0,h=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let u=0,d=0,m=0,_=0,p=0,v=0,f=0,g=0,y=0,M=0,x=0;o.sort($f);for(let L=0,D=o.length;L<D;L++){let A=o[L],B=A.color,R=A.intensity,P=A.distance,N=null;if(A.shadow&&A.shadow.map&&(N=A.shadow.map.texture.format===Ps?A.shadow.map.texture:A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)l+=B.r*R,c+=B.g*R,h+=B.b*R;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],R);x++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let j=A.shadow,z=e.get(A);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.directionalShadow[u]=z,n.directionalShadowMap[u]=N,n.directionalShadowMatrix[u]=A.shadow.matrix,v++}n.directional[u]=k,u++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(B).multiplyScalar(R),k.distance=P,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[m]=k;let j=A.shadow;if(A.map&&(n.spotLightMap[y]=A.map,y++,j.updateMatrices(A),A.castShadow&&M++),n.spotLightMatrix[m]=j.matrix,A.castShadow){let z=e.get(A);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.spotShadow[m]=z,n.spotShadowMap[m]=N,g++}m++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(B).multiplyScalar(R),k.halfWidth.set(.5*A.width,0,0),k.halfHeight.set(0,.5*A.height,0),n.rectArea[_]=k,_++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let j=A.shadow,z=e.get(A);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,n.pointShadow[d]=z,n.pointShadowMap[d]=N,n.pointShadowMatrix[d]=A.shadow.matrix,f++}n.point[d]=k,d++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(R),k.groundColor.copy(A.groundColor).multiplyScalar(R),n.hemi[p]=k,p++}}_>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Kt.LTC_FLOAT_1,n.rectAreaLTC2=Kt.LTC_FLOAT_2):(n.rectAreaLTC1=Kt.LTC_HALF_1,n.rectAreaLTC2=Kt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let S=n.hash;S.directionalLength===u&&S.pointLength===d&&S.spotLength===m&&S.rectAreaLength===_&&S.hemiLength===p&&S.numDirectionalShadows===v&&S.numPointShadows===f&&S.numSpotShadows===g&&S.numSpotMaps===y&&S.numLightProbes===x||(n.directional.length=u,n.spot.length=m,n.rectArea.length=_,n.point.length=d,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=f,n.pointShadowMap.length=f,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=f,n.spotLightMatrix.length=g+y-M,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=x,S.directionalLength=u,S.pointLength=d,S.spotLength=m,S.rectAreaLength=_,S.hemiLength=p,S.numDirectionalShadows=v,S.numPointShadows=f,S.numSpotShadows=g,S.numSpotMaps=y,S.numLightProbes=x,n.version=Kf++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,m=0,_=l.matrixWorldInverse;for(let p=0,v=o.length;p<v;p++){let f=o[p];if(f.isDirectionalLight){let g=n.directional[c];g.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(_),c++}else if(f.isSpotLight){let g=n.spot[u];g.position.setFromMatrixPosition(f.matrixWorld),g.position.applyMatrix4(_),g.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(_),u++}else if(f.isRectAreaLight){let g=n.rectArea[d];g.position.setFromMatrixPosition(f.matrixWorld),g.position.applyMatrix4(_),a.identity(),s.copy(f.matrixWorld),s.premultiply(_),a.extractRotation(s),g.halfWidth.set(.5*f.width,0,0),g.halfHeight.set(0,.5*f.height,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),d++}else if(f.isPointLight){let g=n.point[h];g.position.setFromMatrixPosition(f.matrixWorld),g.position.applyMatrix4(_),h++}else if(f.isHemisphereLight){let g=n.hemi[m];g.direction.setFromMatrixPosition(f.matrixWorld),g.direction.transformDirection(_),m++}}},state:n}}function Hu(r){let t=new Qf(r),e=[],n=[],i={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,e.length=0,n.length=0},state:i,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){n.push(s)}}}function tm(r){let t=new WeakMap;return{get:function(e,n=0){let i=t.get(e),s;return i===void 0?(s=new Hu(r),t.set(e,[s])):n>=i.length?(s=new Hu(r),i.push(s)):s=i[n],s},dispose:function(){t=new WeakMap}}}var em=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],nm=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Vu=new we,La=new F,Ah=new F;function im(r,t,e){let n=new ur,i=new Nt,s=new Nt,a=new Ke,o=new Io,l=new Lo,c={},h=e.maxTextureSize,u={[Es]:Nn,[Nn]:Es,[ye]:ye},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new be;_.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new oe(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let f=this.type;function g(S,L){let D=t.update(p);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Zn(i.x,i.y,{format:Ps,type:Ni})),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(L,null,D,d,p,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(L,null,D,m,p,null)}function y(S,L,D,A){let B=null,R=D.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)B=R;else if(B=D.isPointLight===!0?l:o,r.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let P=B.uuid,N=L.uuid,k=c[P];k===void 0&&(k={},c[P]=k);let j=k[N];j===void 0&&(j=B.clone(),k[N]=j,L.addEventListener("dispose",x)),B=j}return B.visible=L.visible,B.wireframe=L.wireframe,B.side=A===Ts?L.shadowSide!==null?L.shadowSide:L.side:L.shadowSide!==null?L.shadowSide:u[L.side],B.alphaMap=L.alphaMap,B.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,B.map=L.map,B.clipShadows=L.clipShadows,B.clippingPlanes=L.clippingPlanes,B.clipIntersection=L.clipIntersection,B.displacementMap=L.displacementMap,B.displacementScale=L.displacementScale,B.displacementBias=L.displacementBias,B.wireframeLinewidth=L.wireframeLinewidth,B.linewidth=L.linewidth,D.isPointLight===!0&&B.isMeshDistanceMaterial===!0&&(r.properties.get(B).light=D),B}function M(S,L,D,A,B){if(S.visible===!1)return;if(S.layers.test(L.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===Ts)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,S.matrixWorld);let P=t.update(S),N=S.material;if(Array.isArray(N)){let k=P.groups;for(let j=0,z=k.length;j<z;j++){let T=k[j],Z=N[T.materialIndex];if(Z&&Z.visible){let ct=y(S,Z,A,B);S.onBeforeShadow(r,S,L,D,P,ct,T),r.renderBufferDirect(D,null,P,ct,S,T),S.onAfterShadow(r,S,L,D,P,ct,T)}}}else if(N.visible){let k=y(S,N,A,B);S.onBeforeShadow(r,S,L,D,P,k,null),r.renderBufferDirect(D,null,P,k,S,null),S.onAfterShadow(r,S,L,D,P,k,null)}}let R=S.children;for(let P=0,N=R.length;P<N;P++)M(R[P],L,D,A,B)}function x(S){S.target.removeEventListener("dispose",x);for(let L in c){let D=c[L],A=S.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}this.render=function(S,L,D){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===jo&&(pe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ta);let A=r.getRenderTarget(),B=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),P=r.state;P.setBlending(Di),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=f!==this.type;N&&L.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(j=>j.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,j=S.length;k<j;k++){let z=S[k],T=z.shadow;if(T===void 0){pe("WebGLShadowMap:",z,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;i.copy(T.mapSize);let Z=T.getFrameExtents();i.multiply(Z),s.copy(T.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,T.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,T.mapSize.y=s.y));let ct=r.state.buffers.depth.getReversed();if(T.camera._reversedDepth=ct,T.map===null||N===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===Ts){if(z.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new Zn(i.x,i.y,{format:Ps,type:Ni,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),T.map.texture.name=z.name+".shadowMap",T.map.depthTexture=new dr(i.x,i.y,oi),T.map.depthTexture.name=z.name+".shadowMapDepth",T.map.depthTexture.format=yr,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Dn,T.map.depthTexture.magFilter=Dn}else z.isPointLight?(T.map=new ul(i.x),T.map.depthTexture=new _o(i.x,$i)):(T.map=new Zn(i.x,i.y),T.map.depthTexture=new dr(i.x,i.y,$i)),T.map.depthTexture.name=z.name+".shadowMap",T.map.depthTexture.format=yr,this.type===Ta?(T.map.depthTexture.compareFunction=ct?ol:al,T.map.depthTexture.minFilter=Mn,T.map.depthTexture.magFilter=Mn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Dn,T.map.depthTexture.magFilter=Dn);T.camera.updateProjectionMatrix()}let at=T.map.isWebGLCubeRenderTarget?6:1;for(let J=0;J<at;J++){if(T.map.isWebGLCubeRenderTarget)r.setRenderTarget(T.map,J),r.clear();else{J===0&&(r.setRenderTarget(T.map),r.clear());let K=T.getViewport(J);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),P.viewport(a)}if(z.isPointLight){let K=T.camera,tt=T.matrix,Q=z.distance||K.far;Q!==K.far&&(K.far=Q,K.updateProjectionMatrix()),La.setFromMatrixPosition(z.matrixWorld),K.position.copy(La),Ah.copy(K.position),Ah.add(em[J]),K.up.copy(nm[J]),K.lookAt(Ah),K.updateMatrixWorld(),tt.makeTranslation(-La.x,-La.y,-La.z),Vu.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),T._frustum.setFromProjectionMatrix(Vu,K.coordinateSystem,K.reversedDepth)}else T.updateMatrices(z);n=T.getFrustum(),M(L,D,T.camera,z,this.type)}T.isPointLightShadow!==!0&&this.type===Ts&&g(T,D),T.needsUpdate=!1}f=this.type,v.needsUpdate=!1,r.setRenderTarget(A,B,R)}}function rm(r,t){let e=new function(){let b=!1,C=new Ke,X=null,G=new Ke(0,0,0,0);return{setMask:function(Y){X===Y||b||(r.colorMask(Y,Y,Y,Y),X=Y)},setLocked:function(Y){b=Y},setClear:function(Y,$,I,dt,it){it===!0&&(Y*=dt,$*=dt,I*=dt),C.set(Y,$,I,dt),G.equals(C)===!1&&(r.clearColor(Y,$,I,dt),G.copy(C))},reset:function(){b=!1,X=null,G.set(-1,0,0,0)}}},n=new function(){let b=!1,C=!1,X=null,G=null,Y=null;return{setReversed:function($){if(C!==$){let I=t.get("EXT_clip_control");$?I.clipControlEXT(I.LOWER_LEFT_EXT,I.ZERO_TO_ONE_EXT):I.clipControlEXT(I.LOWER_LEFT_EXT,I.NEGATIVE_ONE_TO_ONE_EXT),C=$;let dt=Y;Y=null,this.setClear(dt)}},getReversed:function(){return C},setTest:function($){$?Q(r.DEPTH_TEST):H(r.DEPTH_TEST)},setMask:function($){X===$||b||(r.depthMask($),X=$)},setFunc:function($){if(C&&($=mu[$]),G!==$){switch($){case vc:r.depthFunc(r.NEVER);break;case yc:r.depthFunc(r.ALWAYS);break;case xc:r.depthFunc(r.LESS);break;case qo:r.depthFunc(r.LEQUAL);break;case Mc:r.depthFunc(r.EQUAL);break;case bc:r.depthFunc(r.GEQUAL);break;case Sc:r.depthFunc(r.GREATER);break;case Tc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}G=$}},setLocked:function($){b=$},setClear:function($){Y!==$&&(Y=$,C&&($=1-$),r.clearDepth($))},reset:function(){b=!1,X=null,G=null,Y=null,C=!1}}},i=new function(){let b=!1,C=null,X=null,G=null,Y=null,$=null,I=null,dt=null,it=null;return{setTest:function(et){b||(et?Q(r.STENCIL_TEST):H(r.STENCIL_TEST))},setMask:function(et){C===et||b||(r.stencilMask(et),C=et)},setFunc:function(et,ot,pt){X===et&&G===ot&&Y===pt||(r.stencilFunc(et,ot,pt),X=et,G=ot,Y=pt)},setOp:function(et,ot,pt){$===et&&I===ot&&dt===pt||(r.stencilOp(et,ot,pt),$=et,I=ot,dt=pt)},setLocked:function(et){b=et},setClear:function(et){it!==et&&(r.clearStencil(et),it=et)},reset:function(){b=!1,C=null,X=null,G=null,Y=null,$=null,I=null,dt=null,it=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,m=null,_=null,p=null,v=null,f=null,g=null,y=null,M=new ue(0,0,0),x=0,S=!1,L=null,D=null,A=null,B=null,R=null,P=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,j=r.getParameter(r.VERSION);j.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(j)[1]),N=k>=1):j.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),N=k>=2);let z=null,T={},Z=r.getParameter(r.SCISSOR_BOX),ct=r.getParameter(r.VIEWPORT),at=new Ke().fromArray(Z),J=new Ke().fromArray(ct);function K(b,C,X,G){let Y=new Uint8Array(4),$=r.createTexture();r.bindTexture(b,$),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let I=0;I<X;I++)b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?r.texImage3D(C,0,r.RGBA,1,1,G,0,r.RGBA,r.UNSIGNED_BYTE,Y):r.texImage2D(C+I,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Y);return $}let tt={};function Q(b){o[b]!==!0&&(r.enable(b),o[b]=!0)}function H(b){o[b]!==!1&&(r.disable(b),o[b]=!1)}tt[r.TEXTURE_2D]=K(r.TEXTURE_2D,r.TEXTURE_2D,1),tt[r.TEXTURE_CUBE_MAP]=K(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[r.TEXTURE_2D_ARRAY]=K(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),tt[r.TEXTURE_3D]=K(r.TEXTURE_3D,r.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),i.setClear(0),Q(r.DEPTH_TEST),n.setFunc(qo),w(!1),W(fc),Q(r.CULL_FACE),E(Di);let nt={[ws]:r.FUNC_ADD,[D0]:r.FUNC_SUBTRACT,[N0]:r.FUNC_REVERSE_SUBTRACT};nt[U0]=r.MIN,nt[F0]=r.MAX;let st={[O0]:r.ZERO,[B0]:r.ONE,[z0]:r.SRC_COLOR,[G0]:r.SRC_ALPHA,[q0]:r.SRC_ALPHA_SATURATE,[X0]:r.DST_COLOR,[V0]:r.DST_ALPHA,[k0]:r.ONE_MINUS_SRC_COLOR,[H0]:r.ONE_MINUS_SRC_ALPHA,[j0]:r.ONE_MINUS_DST_COLOR,[W0]:r.ONE_MINUS_DST_ALPHA,[Y0]:r.CONSTANT_COLOR,[Z0]:r.ONE_MINUS_CONSTANT_COLOR,[J0]:r.CONSTANT_ALPHA,[K0]:r.ONE_MINUS_CONSTANT_ALPHA};function E(b,C,X,G,Y,$,I,dt,it,et){if(b!==Di){if(d===!1&&(Q(r.BLEND),d=!0),b===L0)Y=Y||C,$=$||X,I=I||G,C===_&&Y===f||(r.blendEquationSeparate(nt[C],nt[Y]),_=C,f=Y),X===p&&G===v&&$===g&&I===y||(r.blendFuncSeparate(st[X],st[G],st[$],st[I]),p=X,v=G,g=$,y=I),dt.equals(M)!==!1&&it===x||(r.blendColor(dt.r,dt.g,dt.b,it),M.copy(dt),x=it),m=b,S=!1;else if(b!==m||et!==S){if(_===ws&&f===ws||(r.blendEquation(r.FUNC_ADD),_=ws,f=ws),et)switch(b){case Ea:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mc:r.blendFunc(r.ONE,r.ONE);break;case gc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _c:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:de("WebGLState: Invalid blending: ",b)}else switch(b){case Ea:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case gc:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",b)}p=null,v=null,g=null,y=null,M.set(0,0,0),x=0,m=b,S=et}}else d===!0&&(H(r.BLEND),d=!1)}function w(b){L!==b&&(b?r.frontFace(r.CW):r.frontFace(r.CCW),L=b)}function W(b){b!==P0?(Q(r.CULL_FACE),b!==D&&(b===fc?r.cullFace(r.BACK):b===I0?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):H(r.CULL_FACE),D=b}function O(b,C,X){b?(Q(r.POLYGON_OFFSET_FILL),B===C&&R===X||(B=C,R=X,n.getReversed()&&(C=-C),r.polygonOffset(C,X))):H(r.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:i},enable:Q,disable:H,bindFramebuffer:function(b,C){return l[b]!==C&&(r.bindFramebuffer(b,C),l[b]=C,b===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=C),b===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=C),!0)},drawBuffers:function(b,C){let X=h,G=!1;if(b){X=c.get(C),X===void 0&&(X=[],c.set(C,X));let Y=b.textures;if(X.length!==Y.length||X[0]!==r.COLOR_ATTACHMENT0){for(let $=0,I=Y.length;$<I;$++)X[$]=r.COLOR_ATTACHMENT0+$;X.length=Y.length,G=!0}}else X[0]!==r.BACK&&(X[0]=r.BACK,G=!0);G&&r.drawBuffers(X)},useProgram:function(b){return u!==b&&(r.useProgram(b),u=b,!0)},setBlending:E,setMaterial:function(b,C){b.side===ye?H(r.CULL_FACE):Q(r.CULL_FACE);let X=b.side===Nn;C&&(X=!X),w(X),b.blending===Ea&&b.transparent===!1?E(Di):E(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),e.setMask(b.colorWrite);let G=b.stencilWrite;i.setTest(G),G&&(i.setMask(b.stencilWriteMask),i.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),i.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),O(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):H(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:W,setLineWidth:function(b){b!==A&&(N&&r.lineWidth(b),A=b)},setPolygonOffset:O,setScissorTest:function(b){b?Q(r.SCISSOR_TEST):H(r.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=r.TEXTURE0+P-1),z!==b&&(r.activeTexture(b),z=b)},bindTexture:function(b,C,X){X===void 0&&(X=z===null?r.TEXTURE0+P-1:z);let G=T[X];G===void 0&&(G={type:void 0,texture:void 0},T[X]=G),G.type===b&&G.texture===C||(z!==X&&(r.activeTexture(X),z=X),r.bindTexture(b,C||tt[b]),G.type=b,G.texture=C)},unbindTexture:function(){let b=T[z];b!==void 0&&b.type!==void 0&&(r.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(b){de("WebGLState:",b)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(b){de("WebGLState:",b)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(b){de("WebGLState:",b)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(b){de("WebGLState:",b)}},updateUBOMapping:function(b,C){let X=a.get(C);X===void 0&&(X=new WeakMap,a.set(C,X));let G=X.get(b);G===void 0&&(G=r.getUniformBlockIndex(C,b.name),X.set(b,G))},uniformBlockBinding:function(b,C){let X=a.get(C).get(b);s.get(C)!==X&&(r.uniformBlockBinding(C,X,b.__bindingPointIndex),s.set(C,X))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(b){de("WebGLState:",b)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(b){de("WebGLState:",b)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(b){de("WebGLState:",b)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(b){de("WebGLState:",b)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(b){de("WebGLState:",b)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(b){de("WebGLState:",b)}},scissor:function(b){at.equals(b)===!1&&(r.scissor(b.x,b.y,b.z,b.w),at.copy(b))},viewport:function(b){J.equals(b)===!1&&(r.viewport(b.x,b.y,b.z,b.w),J.copy(b))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},z=null,T={},l={},c=new WeakMap,h=[],u=null,d=!1,m=null,_=null,p=null,v=null,f=null,g=null,y=null,M=new ue(0,0,0),x=0,S=!1,L=null,D=null,A=null,B=null,R=null,at.set(0,0,r.canvas.width,r.canvas.height),J.set(0,0,r.canvas.width,r.canvas.height),e.reset(),n.reset(),i.reset()}}}function sm(r,t,e,n,i,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,w){return m?new OffscreenCanvas(E,w):na("canvas")}function p(E,w,W){let O=1,b=st(E);if((b.width>W||b.height>W)&&(O=W/Math.max(b.width,b.height)),O<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let C=Math.floor(O*b.width),X=Math.floor(O*b.height);u===void 0&&(u=_(C,X));let G=w?_(C,X):u;return G.width=C,G.height=X,G.getContext("2d").drawImage(E,0,0,C,X),pe("WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+C+"x"+X+")."),G}return"data"in E&&pe("WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),E}return E}function v(E){return E.generateMipmaps}function f(E){r.generateMipmap(E)}function g(E){return E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?r.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(E,w,W,O,b=!1){if(E!==null){if(r[E]!==void 0)return r[E];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let C=w;if(w===r.RED&&(W===r.FLOAT&&(C=r.R32F),W===r.HALF_FLOAT&&(C=r.R16F),W===r.UNSIGNED_BYTE&&(C=r.R8)),w===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(C=r.R8UI),W===r.UNSIGNED_SHORT&&(C=r.R16UI),W===r.UNSIGNED_INT&&(C=r.R32UI),W===r.BYTE&&(C=r.R8I),W===r.SHORT&&(C=r.R16I),W===r.INT&&(C=r.R32I)),w===r.RG&&(W===r.FLOAT&&(C=r.RG32F),W===r.HALF_FLOAT&&(C=r.RG16F),W===r.UNSIGNED_BYTE&&(C=r.RG8)),w===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(C=r.RG8UI),W===r.UNSIGNED_SHORT&&(C=r.RG16UI),W===r.UNSIGNED_INT&&(C=r.RG32UI),W===r.BYTE&&(C=r.RG8I),W===r.SHORT&&(C=r.RG16I),W===r.INT&&(C=r.RG32I)),w===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(C=r.RGB8UI),W===r.UNSIGNED_SHORT&&(C=r.RGB16UI),W===r.UNSIGNED_INT&&(C=r.RGB32UI),W===r.BYTE&&(C=r.RGB8I),W===r.SHORT&&(C=r.RGB16I),W===r.INT&&(C=r.RGB32I)),w===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(C=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(C=r.RGBA16UI),W===r.UNSIGNED_INT&&(C=r.RGBA32UI),W===r.BYTE&&(C=r.RGBA8I),W===r.SHORT&&(C=r.RGBA16I),W===r.INT&&(C=r.RGBA32I)),w===r.RGB&&(W===r.UNSIGNED_INT_5_9_9_9_REV&&(C=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(C=r.R11F_G11F_B10F)),w===r.RGBA){let X=b?ea:Ue.getTransfer(O);W===r.FLOAT&&(C=r.RGBA32F),W===r.HALF_FLOAT&&(C=r.RGBA16F),W===r.UNSIGNED_BYTE&&(C=X===ke?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(C=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(C=r.RGB5_A1)}return C!==r.R16F&&C!==r.R32F&&C!==r.RG16F&&C!==r.RG32F&&C!==r.RGBA16F&&C!==r.RGBA32F||t.get("EXT_color_buffer_float"),C}function M(E,w){let W;return E?w===null||w===$i||w===Cs?W=r.DEPTH24_STENCIL8:w===oi?W=r.DEPTH32F_STENCIL8:w===Rs&&(W=r.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===$i||w===Cs?W=r.DEPTH_COMPONENT24:w===oi?W=r.DEPTH_COMPONENT32F:w===Rs&&(W=r.DEPTH_COMPONENT16),W}function x(E,w){return v(E)===!0||E.isFramebufferTexture&&E.minFilter!==Dn&&E.minFilter!==Mn?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function S(E){let w=E.target;w.removeEventListener("dispose",S),(function(W){let O=n.get(W);if(O.__webglInit===void 0)return;let b=W.source,C=d.get(b);if(C){let X=C[O.__cacheKey];X.usedTimes--,X.usedTimes===0&&D(W),Object.keys(C).length===0&&d.delete(b)}n.remove(W)})(w),w.isVideoTexture&&h.delete(w)}function L(E){let w=E.target;w.removeEventListener("dispose",L),(function(W){let O=n.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),n.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(O.__webglFramebuffer[C]))for(let X=0;X<O.__webglFramebuffer[C].length;X++)r.deleteFramebuffer(O.__webglFramebuffer[C][X]);else r.deleteFramebuffer(O.__webglFramebuffer[C]);O.__webglDepthbuffer&&r.deleteRenderbuffer(O.__webglDepthbuffer[C])}else{if(Array.isArray(O.__webglFramebuffer))for(let C=0;C<O.__webglFramebuffer.length;C++)r.deleteFramebuffer(O.__webglFramebuffer[C]);else r.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&r.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&r.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let C=0;C<O.__webglColorRenderbuffer.length;C++)O.__webglColorRenderbuffer[C]&&r.deleteRenderbuffer(O.__webglColorRenderbuffer[C]);O.__webglDepthRenderbuffer&&r.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let b=W.textures;for(let C=0,X=b.length;C<X;C++){let G=n.get(b[C]);G.__webglTexture&&(r.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(b[C])}n.remove(W)})(w)}function D(E){let w=n.get(E);r.deleteTexture(w.__webglTexture);let W=E.source;delete d.get(W)[w.__cacheKey],a.memory.textures--}let A=0;function B(E,w){let W=n.get(E);if(E.isVideoTexture&&(function(O){let b=a.render.frame;h.get(O)!==b&&(h.set(O,b),O.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&W.__version!==E.version){let O=E.image;if(O===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else{if(O.complete!==!1)return void T(W,E,w);pe("WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+w)}let R={[wn]:r.REPEAT,[Ri]:r.CLAMP_TO_EDGE,[ho]:r.MIRRORED_REPEAT},P={[Dn]:r.NEAREST,[eu]:r.NEAREST_MIPMAP_NEAREST,[Ra]:r.NEAREST_MIPMAP_LINEAR,[Mn]:r.LINEAR,[Jo]:r.LINEAR_MIPMAP_NEAREST,[Br]:r.LINEAR_MIPMAP_LINEAR},N={[au]:r.NEVER,[uu]:r.ALWAYS,[ou]:r.LESS,[al]:r.LEQUAL,[lu]:r.EQUAL,[ol]:r.GEQUAL,[cu]:r.GREATER,[hu]:r.NOTEQUAL};function k(E,w){if(w.type!==oi||t.has("OES_texture_float_linear")!==!1||w.magFilter!==Mn&&w.magFilter!==Jo&&w.magFilter!==Ra&&w.magFilter!==Br&&w.minFilter!==Mn&&w.minFilter!==Jo&&w.minFilter!==Ra&&w.minFilter!==Br||pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(E,r.TEXTURE_WRAP_S,R[w.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,R[w.wrapT]),E!==r.TEXTURE_3D&&E!==r.TEXTURE_2D_ARRAY||r.texParameteri(E,r.TEXTURE_WRAP_R,R[w.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,P[w.magFilter]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,P[w.minFilter]),w.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,N[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dn||w.minFilter!==Ra&&w.minFilter!==Br||w.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");r.texParameterf(E,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function j(E,w){let W=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",S));let O=w.source,b=d.get(O);b===void 0&&(b={},d.set(O,b));let C=(function(X){let G=[];return G.push(X.wrapS),G.push(X.wrapT),G.push(X.wrapR||0),G.push(X.magFilter),G.push(X.minFilter),G.push(X.anisotropy),G.push(X.internalFormat),G.push(X.format),G.push(X.type),G.push(X.generateMipmaps),G.push(X.premultiplyAlpha),G.push(X.flipY),G.push(X.unpackAlignment),G.push(X.colorSpace),G.join()})(w);if(C!==E.__cacheKey){b[C]===void 0&&(b[C]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,W=!0),b[C].usedTimes++;let X=b[E.__cacheKey];X!==void 0&&(b[E.__cacheKey].usedTimes--,X.usedTimes===0&&D(w)),E.__cacheKey=C,E.__webglTexture=b[C].texture}return W}function z(E,w,W){return Math.floor(Math.floor(E/W)/w)}function T(E,w,W){let O=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(O=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(O=r.TEXTURE_3D);let b=j(E,w),C=w.source;e.bindTexture(O,E.__webglTexture,r.TEXTURE0+W);let X=n.get(C);if(C.version!==X.__version||b===!0){e.activeTexture(r.TEXTURE0+W);let G=Ue.getPrimaries(Ue.workingColorSpace),Y=w.colorSpace===yi?null:Ue.getPrimaries(w.colorSpace),$=w.colorSpace===yi||G===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let I=p(w.image,!1,i.maxTextureSize);I=nt(w,I);let dt=s.convert(w.format,w.colorSpace),it=s.convert(w.type),et,ot=y(w.internalFormat,dt,it,w.colorSpace,w.isVideoTexture);k(O,w);let pt=w.mipmaps,Dt=w.isVideoTexture!==!0,Tt=X.__version===void 0||b===!0,ut=C.dataReady,St=x(w,I);if(w.isDepthTexture)ot=M(w.format===zr,w.type),Tt&&(Dt?e.texStorage2D(r.TEXTURE_2D,1,ot,I.width,I.height):e.texImage2D(r.TEXTURE_2D,0,ot,I.width,I.height,0,dt,it,null));else if(w.isDataTexture)if(pt.length>0){Dt&&Tt&&e.texStorage2D(r.TEXTURE_2D,St,ot,pt[0].width,pt[0].height);for(let ft=0,Ut=pt.length;ft<Ut;ft++)et=pt[ft],Dt?ut&&e.texSubImage2D(r.TEXTURE_2D,ft,0,0,et.width,et.height,dt,it,et.data):e.texImage2D(r.TEXTURE_2D,ft,ot,et.width,et.height,0,dt,it,et.data);w.generateMipmaps=!1}else Dt?(Tt&&e.texStorage2D(r.TEXTURE_2D,St,ot,I.width,I.height),ut&&(function(ft,Ut,Pt,Yt){let vt=ft.updateRanges;if(vt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,Ut.width,Ut.height,Pt,Yt,Ut.data);else{vt.sort((Ft,Gt)=>Ft.start-Gt.start);let jt=0;for(let Ft=1;Ft<vt.length;Ft++){let Gt=vt[jt],Lt=vt[Ft],qt=Gt.start+Gt.count,q=z(Lt.start,Ut.width,4),he=z(Gt.start,Ut.width,4);Lt.start<=qt+1&&q===he&&z(Lt.start+Lt.count-1,Ut.width,4)===q?Gt.count=Math.max(Gt.count,Lt.start+Lt.count-Gt.start):(++jt,vt[jt]=Lt)}vt.length=jt+1;let Vt=r.getParameter(r.UNPACK_ROW_LENGTH),ae=r.getParameter(r.UNPACK_SKIP_PIXELS),Mt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,Ut.width);for(let Ft=0,Gt=vt.length;Ft<Gt;Ft++){let Lt=vt[Ft],qt=Math.floor(Lt.start/4),q=Math.ceil(Lt.count/4),he=qt%Ut.width,Ne=Math.floor(qt/Ut.width),me=q;r.pixelStorei(r.UNPACK_SKIP_PIXELS,he),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ne),e.texSubImage2D(r.TEXTURE_2D,0,he,Ne,me,1,Pt,Yt,Ut.data)}ft.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Vt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,ae),r.pixelStorei(r.UNPACK_SKIP_ROWS,Mt)}})(w,I,dt,it)):e.texImage2D(r.TEXTURE_2D,0,ot,I.width,I.height,0,dt,it,I.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Dt&&Tt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,ot,pt[0].width,pt[0].height,I.depth);for(let ft=0,Ut=pt.length;ft<Ut;ft++)if(et=pt[ft],w.format!==vi)if(dt!==null)if(Dt){if(ut)if(w.layerUpdates.size>0){let Pt=Mh(et.width,et.height,w.format,w.type);for(let Yt of w.layerUpdates){let vt=et.data.subarray(Yt*Pt/et.data.BYTES_PER_ELEMENT,(Yt+1)*Pt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ft,0,0,Yt,et.width,et.height,1,dt,vt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,I.depth,dt,et.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ft,ot,et.width,et.height,I.depth,0,et.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?ut&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,I.depth,dt,it,et.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ft,ot,et.width,et.height,I.depth,0,dt,it,et.data)}else{Dt&&Tt&&e.texStorage2D(r.TEXTURE_2D,St,ot,pt[0].width,pt[0].height);for(let ft=0,Ut=pt.length;ft<Ut;ft++)et=pt[ft],w.format!==vi?dt!==null?Dt?ut&&e.compressedTexSubImage2D(r.TEXTURE_2D,ft,0,0,et.width,et.height,dt,et.data):e.compressedTexImage2D(r.TEXTURE_2D,ft,ot,et.width,et.height,0,et.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?ut&&e.texSubImage2D(r.TEXTURE_2D,ft,0,0,et.width,et.height,dt,it,et.data):e.texImage2D(r.TEXTURE_2D,ft,ot,et.width,et.height,0,dt,it,et.data)}else if(w.isDataArrayTexture)if(Dt){if(Tt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,ot,I.width,I.height,I.depth),ut)if(w.layerUpdates.size>0){let ft=Mh(I.width,I.height,w.format,w.type);for(let Ut of w.layerUpdates){let Pt=I.data.subarray(Ut*ft/I.data.BYTES_PER_ELEMENT,(Ut+1)*ft/I.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ut,I.width,I.height,1,dt,it,Pt)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,dt,it,I.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,ot,I.width,I.height,I.depth,0,dt,it,I.data);else if(w.isData3DTexture)Dt?(Tt&&e.texStorage3D(r.TEXTURE_3D,St,ot,I.width,I.height,I.depth),ut&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,dt,it,I.data)):e.texImage3D(r.TEXTURE_3D,0,ot,I.width,I.height,I.depth,0,dt,it,I.data);else if(w.isFramebufferTexture){if(Tt)if(Dt)e.texStorage2D(r.TEXTURE_2D,St,ot,I.width,I.height);else{let ft=I.width,Ut=I.height;for(let Pt=0;Pt<St;Pt++)e.texImage2D(r.TEXTURE_2D,Pt,ot,ft,Ut,0,dt,it,null),ft>>=1,Ut>>=1}}else if(pt.length>0){if(Dt&&Tt){let ft=st(pt[0]);e.texStorage2D(r.TEXTURE_2D,St,ot,ft.width,ft.height)}for(let ft=0,Ut=pt.length;ft<Ut;ft++)et=pt[ft],Dt?ut&&e.texSubImage2D(r.TEXTURE_2D,ft,0,0,dt,it,et):e.texImage2D(r.TEXTURE_2D,ft,ot,dt,it,et);w.generateMipmaps=!1}else if(Dt){if(Tt){let ft=st(I);e.texStorage2D(r.TEXTURE_2D,St,ot,ft.width,ft.height)}ut&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,dt,it,I)}else e.texImage2D(r.TEXTURE_2D,0,ot,dt,it,I);v(w)&&f(O),X.__version=C.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function Z(E,w,W,O,b,C){let X=s.convert(W.format,W.colorSpace),G=s.convert(W.type),Y=y(W.internalFormat,X,G,W.colorSpace),$=n.get(w),I=n.get(W);if(I.__renderTarget=w,!$.__hasExternalTextures){let dt=Math.max(1,w.width>>C),it=Math.max(1,w.height>>C);b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?e.texImage3D(b,C,Y,dt,it,w.depth,0,X,G,null):e.texImage2D(b,C,Y,dt,it,0,X,G,null)}e.bindFramebuffer(r.FRAMEBUFFER,E),H(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,O,b,I.__webglTexture,0,Q(w)):(b===r.TEXTURE_2D||b>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,O,b,I.__webglTexture,C),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(E,w,W){if(r.bindRenderbuffer(r.RENDERBUFFER,E),w.depthBuffer){let O=w.depthTexture,b=O&&O.isDepthTexture?O.type:null,C=M(w.stencilBuffer,b),X=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;H(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q(w),C,w.width,w.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q(w),C,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,C,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,X,r.RENDERBUFFER,E)}else{let O=w.textures;for(let b=0;b<O.length;b++){let C=O[b],X=s.convert(C.format,C.colorSpace),G=s.convert(C.type),Y=y(C.internalFormat,X,G,C.colorSpace);H(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q(w),Y,w.width,w.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q(w),Y,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Y,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function at(E,w,W){let O=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,E),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let b=n.get(w.depthTexture);if(b.__renderTarget=w,b.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O){if(b.__webglInit===void 0&&(b.__webglInit=!0,w.depthTexture.addEventListener("dispose",S)),b.__webglTexture===void 0){b.__webglTexture=r.createTexture(),e.bindTexture(r.TEXTURE_CUBE_MAP,b.__webglTexture),k(r.TEXTURE_CUBE_MAP,w.depthTexture);let $=s.convert(w.depthTexture.format),I=s.convert(w.depthTexture.type),dt;w.depthTexture.format===yr?dt=r.DEPTH_COMPONENT24:w.depthTexture.format===zr&&(dt=r.DEPTH24_STENCIL8);for(let it=0;it<6;it++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,dt,w.width,w.height,0,$,I,null)}}else B(w.depthTexture,0);let C=b.__webglTexture,X=Q(w),G=O?r.TEXTURE_CUBE_MAP_POSITIVE_X+W:r.TEXTURE_2D,Y=w.depthTexture.format===zr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===yr)H(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Y,G,C,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,Y,G,C,0);else{if(w.depthTexture.format!==zr)throw new Error("Unknown depthTexture format");H(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Y,G,C,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,Y,G,C,0)}}function J(E){let w=n.get(E),W=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){let O=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),O){let b=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,O.removeEventListener("dispose",b)};O.addEventListener("dispose",b),w.__depthDisposeCallback=b}w.__boundDepthTexture=O}if(E.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let O=0;O<6;O++)at(w.__webglFramebuffer[O],E,O);else{let O=E.texture.mipmaps;O&&O.length>0?at(w.__webglFramebuffer[0],E,0):at(w.__webglFramebuffer,E,0)}else if(W){w.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[O]),w.__webglDepthbuffer[O]===void 0)w.__webglDepthbuffer[O]=r.createRenderbuffer(),ct(w.__webglDepthbuffer[O],E,!1);else{let b=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer[O];r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,C)}}else{let O=E.texture.mipmaps;if(O&&O.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),ct(w.__webglDepthbuffer,E,!1);else{let b=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,C)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}let K=[],tt=[];function Q(E){return Math.min(i.maxSamples,E.samples)}function H(E){let w=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function nt(E,w){let W=E.colorSpace,O=E.format,b=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||W!==Ir&&W!==yi&&(Ue.getTransfer(W)===ke?O===vi&&b===ti||pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",W)),w}function st(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=A;return E>=i.maxTextures&&pe("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),A+=1,E},this.resetTextureUnits=function(){A=0},this.setTexture2D=B,this.setTexture2DArray=function(E,w){let W=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version?T(W,E,w):(E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null),e.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+w))},this.setTexture3D=function(E,w){let W=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version?T(W,E,w):e.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+w)},this.setTextureCube=function(E,w){let W=n.get(E);E.isCubeDepthTexture!==!0&&E.version>0&&W.__version!==E.version?(function(O,b,C){if(b.image.length!==6)return;let X=j(O,b),G=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+C);let Y=n.get(G);if(G.version!==Y.__version||X===!0){e.activeTexture(r.TEXTURE0+C);let $=Ue.getPrimaries(Ue.workingColorSpace),I=b.colorSpace===yi?null:Ue.getPrimaries(b.colorSpace),dt=b.colorSpace===yi||$===I?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let it=b.isCompressedTexture||b.image[0].isCompressedTexture,et=b.image[0]&&b.image[0].isDataTexture,ot=[];for(let vt=0;vt<6;vt++)ot[vt]=it||et?et?b.image[vt].image:b.image[vt]:p(b.image[vt],!0,i.maxCubemapSize),ot[vt]=nt(b,ot[vt]);let pt=ot[0],Dt=s.convert(b.format,b.colorSpace),Tt=s.convert(b.type),ut=y(b.internalFormat,Dt,Tt,b.colorSpace),St=b.isVideoTexture!==!0,ft=Y.__version===void 0||X===!0,Ut=G.dataReady,Pt,Yt=x(b,pt);if(k(r.TEXTURE_CUBE_MAP,b),it){St&&ft&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Yt,ut,pt.width,pt.height);for(let vt=0;vt<6;vt++){Pt=ot[vt].mipmaps;for(let jt=0;jt<Pt.length;jt++){let Vt=Pt[jt];b.format!==vi?Dt!==null?St?Ut&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,0,0,Vt.width,Vt.height,Dt,Vt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,ut,Vt.width,Vt.height,0,Vt.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?Ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,0,0,Vt.width,Vt.height,Dt,Tt,Vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,ut,Vt.width,Vt.height,0,Dt,Tt,Vt.data)}}}else{if(Pt=b.mipmaps,St&&ft){Pt.length>0&&Yt++;let vt=st(ot[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Yt,ut,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(et){St?Ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ot[vt].width,ot[vt].height,Dt,Tt,ot[vt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,ot[vt].width,ot[vt].height,0,Dt,Tt,ot[vt].data);for(let jt=0;jt<Pt.length;jt++){let Vt=Pt[jt].image[vt].image;St?Ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,0,0,Vt.width,Vt.height,Dt,Tt,Vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,ut,Vt.width,Vt.height,0,Dt,Tt,Vt.data)}}else{St?Ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Dt,Tt,ot[vt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,Dt,Tt,ot[vt]);for(let jt=0;jt<Pt.length;jt++){let Vt=Pt[jt];St?Ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,0,0,Dt,Tt,Vt.image[vt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,ut,Dt,Tt,Vt.image[vt])}}}v(b)&&f(r.TEXTURE_CUBE_MAP),Y.__version=G.version,b.onUpdate&&b.onUpdate(b)}O.__version=b.version})(W,E,w):e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+w)},this.rebindTextures=function(E,w,W){let O=n.get(E);w!==void 0&&Z(O.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&J(E)},this.setupRenderTarget=function(E){let w=E.texture,W=n.get(E),O=n.get(w);E.addEventListener("dispose",L);let b=E.textures,C=E.isWebGLCubeRenderTarget===!0,X=b.length>1;if(X||(O.__webglTexture===void 0&&(O.__webglTexture=r.createTexture()),O.__version=w.version,a.memory.textures++),C){W.__webglFramebuffer=[];for(let G=0;G<6;G++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[G]=[];for(let Y=0;Y<w.mipmaps.length;Y++)W.__webglFramebuffer[G][Y]=r.createFramebuffer()}else W.__webglFramebuffer[G]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let G=0;G<w.mipmaps.length;G++)W.__webglFramebuffer[G]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(X)for(let G=0,Y=b.length;G<Y;G++){let $=n.get(b[G]);$.__webglTexture===void 0&&($.__webglTexture=r.createTexture(),a.memory.textures++)}if(E.samples>0&&H(E)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let G=0;G<b.length;G++){let Y=b[G];W.__webglColorRenderbuffer[G]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[G]);let $=s.convert(Y.format,Y.colorSpace),I=s.convert(Y.type),dt=y(Y.internalFormat,$,I,Y.colorSpace,E.isXRRenderTarget===!0),it=Q(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,it,dt,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+G,r.RENDERBUFFER,W.__webglColorRenderbuffer[G])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(W.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(C){e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture),k(r.TEXTURE_CUBE_MAP,w);for(let G=0;G<6;G++)if(w.mipmaps&&w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)Z(W.__webglFramebuffer[G][Y],E,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+G,Y);else Z(W.__webglFramebuffer[G],E,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);v(w)&&f(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(X){for(let G=0,Y=b.length;G<Y;G++){let $=b[G],I=n.get($),dt=r.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(dt=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(dt,I.__webglTexture),k(dt,$),Z(W.__webglFramebuffer,E,$,r.COLOR_ATTACHMENT0+G,dt,0),v($)&&f(dt)}e.unbindTexture()}else{let G=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(G=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(G,O.__webglTexture),k(G,w),w.mipmaps&&w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)Z(W.__webglFramebuffer[Y],E,w,r.COLOR_ATTACHMENT0,G,Y);else Z(W.__webglFramebuffer,E,w,r.COLOR_ATTACHMENT0,G,0);v(w)&&f(G),e.unbindTexture()}E.depthBuffer&&J(E)},this.updateRenderTargetMipmap=function(E){let w=E.textures;for(let W=0,O=w.length;W<O;W++){let b=w[W];if(v(b)){let C=g(E),X=n.get(b).__webglTexture;e.bindTexture(C,X),f(C),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(H(E)===!1){let w=E.textures,W=E.width,O=E.height,b=r.COLOR_BUFFER_BIT,C=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=n.get(E),G=w.length>1;if(G)for(let $=0;$<w.length;$++)e.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,X.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer);let Y=E.texture.mipmaps;Y&&Y.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,X.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let $=0;$<w.length;$++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(b|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(b|=r.STENCIL_BUFFER_BIT)),G){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,X.__webglColorRenderbuffer[$]);let I=n.get(w[$]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,I,0)}r.blitFramebuffer(0,0,W,O,0,0,W,O,b,r.NEAREST),l===!0&&(K.length=0,tt.length=0,K.push(r.COLOR_ATTACHMENT0+$),E.depthBuffer&&E.resolveDepthBuffer===!1&&(K.push(C),tt.push(C),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,tt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),G)for(let $=0;$<w.length;$++){e.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,X.__webglColorRenderbuffer[$]);let I=n.get(w[$]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,X.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.TEXTURE_2D,I,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let w=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=H,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function am(r,t){return{convert:function(e,n=yi){let i,s=Ue.getTransfer(n);if(e===ti)return r.UNSIGNED_BYTE;if(e===$o)return r.UNSIGNED_SHORT_4_4_4_4;if(e===Qo)return r.UNSIGNED_SHORT_5_5_5_1;if(e===Nc)return r.UNSIGNED_INT_5_9_9_9_REV;if(e===Uc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(e===Lc)return r.BYTE;if(e===Dc)return r.SHORT;if(e===Rs)return r.UNSIGNED_SHORT;if(e===Ko)return r.INT;if(e===$i)return r.UNSIGNED_INT;if(e===oi)return r.FLOAT;if(e===Ni)return r.HALF_FLOAT;if(e===nu)return r.ALPHA;if(e===iu)return r.RGB;if(e===vi)return r.RGBA;if(e===yr)return r.DEPTH_COMPONENT;if(e===zr)return r.DEPTH_STENCIL;if(e===tl)return r.RED;if(e===el)return r.RED_INTEGER;if(e===Ps)return r.RG;if(e===Fc)return r.RG_INTEGER;if(e===Oc)return r.RGBA_INTEGER;if(e===nl||e===il||e===rl||e===sl)if(s===ke){if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(e===nl)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===il)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===rl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===sl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=t.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(e===nl)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===il)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===rl)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===sl)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===Bc||e===zc||e===kc||e===Gc){if(i=t.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(e===Bc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===zc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===kc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Gc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===Hc||e===Vc||e===Wc||e===Xc||e===jc||e===qc||e===Yc){if(i=t.get("WEBGL_compressed_texture_etc"),i===null)return null;if(e===Hc||e===Vc)return s===ke?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(e===Wc)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(e===Xc)return i.COMPRESSED_R11_EAC;if(e===jc)return i.COMPRESSED_SIGNED_R11_EAC;if(e===qc)return i.COMPRESSED_RG11_EAC;if(e===Yc)return i.COMPRESSED_SIGNED_RG11_EAC}if(e===Zc||e===Jc||e===Kc||e===$c||e===Qc||e===th||e===eh||e===nh||e===ih||e===rh||e===sh||e===ah||e===oh||e===lh){if(i=t.get("WEBGL_compressed_texture_astc"),i===null)return null;if(e===Zc)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Jc)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Kc)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===$c)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Qc)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===th)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===eh)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===nh)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===ih)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===rh)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===sh)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===ah)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===oh)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===lh)return s===ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===ch||e===hh||e===uh){if(i=t.get("EXT_texture_compression_bptc"),i===null)return null;if(e===ch)return s===ke?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===hh)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===uh)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===dh||e===ph||e===fh||e===mh){if(i=t.get("EXT_texture_compression_rgtc"),i===null)return null;if(e===dh)return i.COMPRESSED_RED_RGTC1_EXT;if(e===ph)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===fh)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===mh)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===Cs?r.UNSIGNED_INT_24_8:r[e]!==void 0?r[e]:null}}}var Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends Ci{constructor(t,e){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,_=null,p=typeof XRWebGLBinding<"u",v=new Uh,f={},g=e.getContextAttributes(),y=null,M=null,x=[],S=[],L=new Nt,D=null,A=new En;A.viewport=new Ke;let B=new En;B.viewport=new Ke;let R=[A,B],P=new Xo,N=null,k=null;function j(tt){let Q=S.indexOf(tt.inputSource);if(Q===-1)return;let H=x[Q];H!==void 0&&(H.update(tt.inputSource,tt.frame,c||a),H.dispatchEvent({type:tt.type,data:tt.inputSource}))}function z(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",T);for(let tt=0;tt<x.length;tt++){let Q=S[tt];Q!==null&&(S[tt]=null,x[tt].disconnect(Q))}N=null,k=null,v.reset();for(let tt in f)delete f[tt];t.setRenderTarget(y),m=null,d=null,u=null,i=null,M=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}function T(tt){for(let Q=0;Q<tt.removed.length;Q++){let H=tt.removed[Q],nt=S.indexOf(H);nt>=0&&(S[nt]=null,x[nt].disconnect(H))}for(let Q=0;Q<tt.added.length;Q++){let H=tt.added[Q],nt=S.indexOf(H);if(nt===-1){for(let E=0;E<x.length;E++){if(E>=S.length){S.push(H),nt=E;break}if(S[E]===null){S[E]=H,nt=E;break}}if(nt===-1)break}let st=x[nt];st&&st.connect(H)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let Q=x[tt];return Q===void 0&&(Q=new fs,x[tt]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(tt){let Q=x[tt];return Q===void 0&&(Q=new fs,x[tt]=Q),Q.getGripSpace()},this.getHand=function(tt){let Q=x[tt];return Q===void 0&&(Q=new fs,x[tt]=Q),Q.getHandSpace()},this.setFramebufferScaleFactor=function(tt){s=tt,n.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",z),i.addEventListener("inputsourceschange",T),g.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(L),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,H=null,nt=null;g.depth&&(nt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=g.stencil?zr:yr,H=g.stencil?Cs:$i);let st={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(st),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Zn(d.textureWidth,d.textureHeight,{format:vi,type:ti,depthTexture:new dr(d.textureWidth,d.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Zn(m.framebufferWidth,m.framebufferHeight,{format:vi,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let Z=new F,ct=new F;function at(tt,Q){Q===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(Q.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;let Q=tt.near,H=tt.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(H=v.depthFar)),P.near=B.near=A.near=Q,P.far=B.far=A.far=H,N===P.near&&k===P.far||(i.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,k=P.far),P.layers.mask=6|tt.layers.mask,A.layers.mask=-5&P.layers.mask,B.layers.mask=-3&P.layers.mask;let nt=tt.parent,st=P.cameras;at(P,nt);for(let E=0;E<st.length;E++)at(st[E],nt);st.length===2?(function(E,w,W){Z.setFromMatrixPosition(w.matrixWorld),ct.setFromMatrixPosition(W.matrixWorld);let O=Z.distanceTo(ct),b=w.projectionMatrix.elements,C=W.projectionMatrix.elements,X=b[14]/(b[10]-1),G=b[14]/(b[10]+1),Y=(b[9]+1)/b[5],$=(b[9]-1)/b[5],I=(b[8]-1)/b[0],dt=(C[8]+1)/C[0],it=X*I,et=X*dt,ot=O/(-I+dt),pt=ot*-I;if(w.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(pt),E.translateZ(ot),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),b[10]===-1)E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let Dt=X+ot,Tt=G+ot,ut=it-pt,St=et+(O-pt),ft=Y*G/Tt*Dt,Ut=$*G/Tt*Dt;E.projectionMatrix.makePerspective(ut,St,ft,Ut,Dt,Tt),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(P,A,B):P.projectionMatrix.copy(A.projectionMatrix),(function(E,w,W){W===null?E.matrix.copy(w.matrixWorld):(E.matrix.copy(W.matrixWorld),E.matrix.invert(),E.matrix.multiply(w.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*us*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(tt,P,nt)},this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||m!==null)return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=tt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(P)},this.getCameraTexture=function(tt){return f[tt]};let J=null,K=new Wu;K.setAnimationLoop(function(tt,Q){if(h=Q.getViewerPose(c||a),_=Q,h!==null){let H=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let nt=!1;H.length!==P.cameras.length&&(P.cameras.length=0,nt=!0);for(let E=0;E<H.length;E++){let w=H[E],W=null;if(m!==null)W=m.getViewport(w);else{let b=u.getViewSubImage(d,w);W=b.viewport,E===0&&(t.setRenderTargetTextures(M,b.colorTexture,b.depthStencilTexture),t.setRenderTarget(M))}let O=R[E];O===void 0&&(O=new En,O.layers.enable(E),O.viewport=new Ke,R[E]=O),O.matrix.fromArray(w.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(w.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(W.x,W.y,W.width,W.height),E===0&&(P.matrix.copy(O.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),nt===!0&&P.cameras.push(O)}let st=i.enabledFeatures;if(st&&st.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){u=n.getBinding();let E=u.getDepthInformation(H[0]);E&&E.isValid&&E.texture&&v.init(E,i.renderState)}if(st&&st.includes("camera-access")&&p){t.state.unbindTexture(),u=n.getBinding();for(let E=0;E<H.length;E++){let w=H[E].camera;if(w){let W=f[w];W||(W=new ha,f[w]=W);let O=u.getCameraImage(w);W.sourceTexture=O}}}}for(let H=0;H<x.length;H++){let nt=S[H],st=x[H];nt!==null&&st!==void 0&&st.update(nt,Q,c||a)}J&&J(tt,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),_=null}),this.setAnimationLoop=function(tt){J=tt},this.dispose=function(){}}},Vr=new Vn,om=new we;function lm(r,t){function e(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,e(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,e(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,e(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Nn&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,e(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Nn&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,e(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,e(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,Vr.copy(l),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),i.envMapRotation.value.setFromMatrix4(om.makeRotationFromEuler(Vr)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,yh(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial?n(i,s):s.isMeshLambertMaterial?(n(i,s),s.envMap&&(i.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s),s.envMap&&(i.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Nn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function cm(r,t,e,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,m,_){let p=u.value,v=d+"_"+m;if(_[v]===void 0)return _[v]=typeof p=="number"||typeof p=="boolean"?p:p.clone(),!0;{let f=_[v];if(typeof p=="number"||typeof p=="boolean"){if(f!==p)return _[v]=p,!0}else if(f.equals(p)===!1)return f.copy(p),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):pe("WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=a.indexOf(d.__bindingPointIndex);a.splice(m,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let m=d.program;n.uniformBlockBinding(u,m)},update:function(u,d){let m=i[u.id];m===void 0&&((function(v){let f=v.uniforms,g=0,y=16;for(let x=0,S=f.length;x<S;x++){let L=Array.isArray(f[x])?f[x]:[f[x]];for(let D=0,A=L.length;D<A;D++){let B=L[D],R=Array.isArray(B.value)?B.value:[B.value];for(let P=0,N=R.length;P<N;P++){let k=c(R[P]),j=g%y,z=j%k.boundary,T=j+z;g+=z,T!==0&&y-T<k.storage&&(g+=y-T),B.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=g,g+=k.storage}}}let M=g%y;M>0&&(g+=y-M),v.__size=g,v.__cache={}})(u),m=(function(v){let f=(function(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return de("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=f;let g=r.createBuffer(),y=v.__size,M=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,y,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,f,g),g})(u),i[u.id]=m,u.addEventListener("dispose",h));let _=d.program;n.updateUBOMapping(u,_);let p=t.render.frame;s[u.id]!==p&&((function(v){let f=i[v.id],g=v.uniforms,y=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,f);for(let M=0,x=g.length;M<x;M++){let S=Array.isArray(g[M])?g[M]:[g[M]];for(let L=0,D=S.length;L<D;L++){let A=S[L];if(l(A,M,L,y)===!0){let B=A.__offset,R=Array.isArray(A.value)?A.value:[A.value],P=0;for(let N=0;N<R.length;N++){let k=R[N],j=c(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,B+P,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,P),P+=j.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,A.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=p)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var hm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null,dl=class{constructor(t={}){let{canvas:e=du(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=ti}=t,_;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let p=m,v=new Set([Oc,Fc,el]),f=new Set([ti,$i,Rs,Cs,$o,Qo]),g=new Uint32Array(4),y=new Int32Array(4),M=null,x=null,S=[],L=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,B=!1;this._outputColorSpace=rn;let R=0,P=0,N=null,k=-1,j=null,z=new Ke,T=new Ke,Z=null,ct=new ue(0),at=0,J=e.width,K=e.height,tt=1,Q=null,H=null,nt=new Ke(0,0,J,K),st=new Ke(0,0,J,K),E=!1,w=new ur,W=!1,O=!1,b=new we,C=new F,X=new Ke,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y=!1;function $(){return N===null?tt:1}let I,dt,it,et,ot,pt,Dt,Tt,ut,St,ft,Ut,Pt,Yt,vt,jt,Vt,ae,Mt,Ft,Gt,Lt,qt,q=n;function he(V,_t){return e.getContext(V,_t)}try{let V={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),q===null){let _t="webgl2";if(q=he(_t,V),q===null)throw he(_t)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw de("WebGLRenderer: "+V.message),V}function Ne(){I=new Fp(q),I.init(),Gt=new am(q,I),dt=new Lp(q,I,t,Gt),it=new rm(q,I),dt.reversedDepthBuffer&&d&&it.buffers.depth.setReversed(!0),et=new zp(q),ot=new qf,pt=new sm(q,I,it,ot,dt,Gt,et),Dt=new Up(A),Tt=new Ap(q),Lt=new Pp(q,Tt),ut=new Op(q,Tt,et,Lt),St=new Gp(q,ut,Tt,Lt,et),ae=new kp(q,dt,pt),vt=new Dp(ot),ft=new jf(A,Dt,I,dt,Lt,vt),Ut=new lm(A,ot),Pt=new Zf,Yt=new tm(I),Vt=new Cp(A,Dt,it,St,_,l),jt=new im(A,St,dt),qt=new cm(q,et,dt,it),Mt=new Ip(q,I,et),Ft=new Bp(q,I,et),et.programs=ft.programs,A.capabilities=dt,A.extensions=I,A.properties=ot,A.renderLists=Pt,A.shadowMap=jt,A.state=it,A.info=et}Ne(),p!==ti&&(D=new Vp(p,e.width,e.height,i,s));let me=new Fh(A,q);function gt(V){V.preventDefault(),_h("WebGLRenderer: Context Lost."),B=!0}function bt(){_h("WebGLRenderer: Context Restored."),B=!1;let V=et.autoReset,_t=jt.enabled,U=jt.autoUpdate,rt=jt.needsUpdate,ht=jt.type;Ne(),et.autoReset=V,jt.enabled=_t,jt.autoUpdate=U,jt.needsUpdate=rt,jt.type=ht}function yt(V){de("WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function zt(V){let _t=V.target;_t.removeEventListener("dispose",zt),(function(U){(function(rt){let ht=ot.get(rt).programs;ht!==void 0&&(ht.forEach(function(Ct){ft.releaseProgram(Ct)}),rt.isShaderMaterial&&ft.releaseShaderCache(rt))})(U),ot.remove(U)})(_t)}function re(V,_t,U){V.transparent===!0&&V.side===ye&&V.forceSinglePass===!1?(V.side=Nn,V.needsUpdate=!0,gn(V,_t,U),V.side=Es,V.needsUpdate=!0,gn(V,_t,U),V.side=ye):gn(V,_t,U)}this.xr=me,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let V=I.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=I.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(V){V!==void 0&&(tt=V,this.setSize(J,K,!1))},this.getSize=function(V){return V.set(J,K)},this.setSize=function(V,_t,U=!0){me.isPresenting?pe("WebGLRenderer: Can't change size while VR device is presenting."):(J=V,K=_t,e.width=Math.floor(V*tt),e.height=Math.floor(_t*tt),U===!0&&(e.style.width=V+"px",e.style.height=_t+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,V,_t))},this.getDrawingBufferSize=function(V){return V.set(J*tt,K*tt).floor()},this.setDrawingBufferSize=function(V,_t,U){J=V,K=_t,tt=U,e.width=Math.floor(V*U),e.height=Math.floor(_t*U),this.setViewport(0,0,V,_t)},this.setEffects=function(V){if(p!==ti){if(V){for(let _t=0;_t<V.length;_t++)if(V[_t].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(V||[])}else console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(V){return V.copy(z)},this.getViewport=function(V){return V.copy(nt)},this.setViewport=function(V,_t,U,rt){V.isVector4?nt.set(V.x,V.y,V.z,V.w):nt.set(V,_t,U,rt),it.viewport(z.copy(nt).multiplyScalar(tt).round())},this.getScissor=function(V){return V.copy(st)},this.setScissor=function(V,_t,U,rt){V.isVector4?st.set(V.x,V.y,V.z,V.w):st.set(V,_t,U,rt),it.scissor(T.copy(st).multiplyScalar(tt).round())},this.getScissorTest=function(){return E},this.setScissorTest=function(V){it.setScissorTest(E=V)},this.setOpaqueSort=function(V){Q=V},this.setTransparentSort=function(V){H=V},this.getClearColor=function(V){return V.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(V=!0,_t=!0,U=!0){let rt=0;if(V){let ht=!1;if(N!==null){let Ct=N.texture.format;ht=v.has(Ct)}if(ht){let Ct=N.texture.type,Bt=f.has(Ct),mt=Vt.getClearColor(),It=Vt.getClearAlpha(),Zt=mt.r,Qt=mt.g,$t=mt.b;Bt?(g[0]=Zt,g[1]=Qt,g[2]=$t,g[3]=It,q.clearBufferuiv(q.COLOR,0,g)):(y[0]=Zt,y[1]=Qt,y[2]=$t,y[3]=It,q.clearBufferiv(q.COLOR,0,y))}else rt|=q.COLOR_BUFFER_BIT}_t&&(rt|=q.DEPTH_BUFFER_BIT),U&&(rt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&q.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Vt.dispose(),Pt.dispose(),Yt.dispose(),ot.dispose(),Dt.dispose(),St.dispose(),Lt.dispose(),qt.dispose(),ft.dispose(),me.dispose(),me.removeEventListener("sessionstart",ce),me.removeEventListener("sessionend",ie),ge.stop()},this.renderBufferDirect=function(V,_t,U,rt,ht,Ct){_t===null&&(_t=G);let Bt=ht.isMesh&&ht.matrixWorld.determinant()<0,mt=(function(De,en,Tn,Me,Ee){en.isScene!==!0&&(en=G),pt.resetTextureUnits();let hi=en.fog,Sl=Me.isMeshStandardMaterial||Me.isMeshLambertMaterial||Me.isMeshPhongMaterial?en.environment:null,Ua=N===null?A.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ir,Hs=Me.isMeshStandardMaterial||Me.isMeshLambertMaterial&&!Me.envMap||Me.isMeshPhongMaterial&&!Me.envMap,bi=Dt.get(Me.envMap||Sl,Hs),jr=Me.vertexColors===!0&&!!Tn.attributes.color&&Tn.attributes.color.itemSize===4,ki=!!Tn.attributes.tangent&&(!!Me.normalMap||Me.anisotropy>0),Tl=!!Tn.morphAttributes.position,qr=!!Tn.morphAttributes.normal,Hd=!!Tn.morphAttributes.color,Jh=_i;Me.toneMapped&&(N!==null&&N.isXRRenderTarget!==!0||(Jh=A.toneMapping));let Kh=Tn.morphAttributes.position||Tn.morphAttributes.normal||Tn.morphAttributes.color,Vd=Kh!==void 0?Kh.length:0,Le=ot.get(Me),Tr=x.state.lights;if(W===!0&&(O===!0||De!==j)){let ni=De===j&&Me.id===k;vt.setState(Me,De,ni)}let ui=!1;Me.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Tr.state.version||Le.outputColorSpace!==Ua||Ee.isBatchedMesh&&Le.batching===!1?ui=!0:Ee.isBatchedMesh||Le.batching!==!0?Ee.isBatchedMesh&&Le.batchingColor===!0&&Ee.colorTexture===null||Ee.isBatchedMesh&&Le.batchingColor===!1&&Ee.colorTexture!==null||Ee.isInstancedMesh&&Le.instancing===!1?ui=!0:Ee.isInstancedMesh||Le.instancing!==!0?Ee.isSkinnedMesh&&Le.skinning===!1?ui=!0:Ee.isSkinnedMesh||Le.skinning!==!0?Ee.isInstancedMesh&&Le.instancingColor===!0&&Ee.instanceColor===null||Ee.isInstancedMesh&&Le.instancingColor===!1&&Ee.instanceColor!==null||Ee.isInstancedMesh&&Le.instancingMorph===!0&&Ee.morphTexture===null||Ee.isInstancedMesh&&Le.instancingMorph===!1&&Ee.morphTexture!==null||Le.envMap!==bi||Me.fog===!0&&Le.fog!==hi?ui=!0:Le.numClippingPlanes===void 0||Le.numClippingPlanes===vt.numPlanes&&Le.numIntersection===vt.numIntersection?(Le.vertexAlphas!==jr||Le.vertexTangents!==ki||Le.morphTargets!==Tl||Le.morphNormals!==qr||Le.morphColors!==Hd||Le.toneMapping!==Jh||Le.morphTargetsCount!==Vd)&&(ui=!0):ui=!0:ui=!0:ui=!0:ui=!0:(ui=!0,Le.__version=Me.version);let Er=Le.currentProgram;ui===!0&&(Er=gn(Me,en,Ee));let $h=!1,Vs=!1,El=!1,nn=Er.getUniforms(),er=Le.uniforms;if(it.useProgram(Er.program)&&($h=!0,Vs=!0,El=!0),Me.id!==k&&(k=Me.id,Vs=!0),$h||j!==De){it.buffers.depth.getReversed()&&De.reversedDepth!==!0&&(De._reversedDepth=!0,De.updateProjectionMatrix()),nn.setValue(q,"projectionMatrix",De.projectionMatrix),nn.setValue(q,"viewMatrix",De.matrixWorldInverse);let ni=nn.map.cameraPosition;ni!==void 0&&ni.setValue(q,C.setFromMatrixPosition(De.matrixWorld)),dt.logarithmicDepthBuffer&&nn.setValue(q,"logDepthBufFC",2/(Math.log(De.far+1)/Math.LN2)),(Me.isMeshPhongMaterial||Me.isMeshToonMaterial||Me.isMeshLambertMaterial||Me.isMeshBasicMaterial||Me.isMeshStandardMaterial||Me.isShaderMaterial)&&nn.setValue(q,"isOrthographic",De.isOrthographicCamera===!0),j!==De&&(j=De,Vs=!0,El=!0)}if(Le.needsLights&&(Tr.state.directionalShadowMap.length>0&&nn.setValue(q,"directionalShadowMap",Tr.state.directionalShadowMap,pt),Tr.state.spotShadowMap.length>0&&nn.setValue(q,"spotShadowMap",Tr.state.spotShadowMap,pt),Tr.state.pointShadowMap.length>0&&nn.setValue(q,"pointShadowMap",Tr.state.pointShadowMap,pt)),Ee.isSkinnedMesh){nn.setOptional(q,Ee,"bindMatrix"),nn.setOptional(q,Ee,"bindMatrixInverse");let ni=Ee.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),nn.setValue(q,"boneTexture",ni.boneTexture,pt))}Ee.isBatchedMesh&&(nn.setOptional(q,Ee,"batchingTexture"),nn.setValue(q,"batchingTexture",Ee._matricesTexture,pt),nn.setOptional(q,Ee,"batchingIdTexture"),nn.setValue(q,"batchingIdTexture",Ee._indirectTexture,pt),nn.setOptional(q,Ee,"batchingColorTexture"),Ee._colorsTexture!==null&&nn.setValue(q,"batchingColorTexture",Ee._colorsTexture,pt));let wl=Tn.morphAttributes;wl.position===void 0&&wl.normal===void 0&&wl.color===void 0||ae.update(Ee,Tn,Er),(Vs||Le.receiveShadow!==Ee.receiveShadow)&&(Le.receiveShadow=Ee.receiveShadow,nn.setValue(q,"receiveShadow",Ee.receiveShadow)),(Me.isMeshStandardMaterial||Me.isMeshLambertMaterial||Me.isMeshPhongMaterial)&&Me.envMap===null&&en.environment!==null&&(er.envMapIntensity.value=en.environmentIntensity),er.dfgLUT!==void 0&&(er.dfgLUT.value=(Ui===null&&(Ui=new oa(hm,16,16,Ps,Ni),Ui.name="DFG_LUT",Ui.minFilter=Mn,Ui.magFilter=Mn,Ui.wrapS=Ri,Ui.wrapT=Ri,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui)),Vs&&(nn.setValue(q,"toneMappingExposure",A.toneMappingExposure),Le.needsLights&&(di=El,(Si=er).ambientLightColor.needsUpdate=di,Si.lightProbe.needsUpdate=di,Si.directionalLights.needsUpdate=di,Si.directionalLightShadows.needsUpdate=di,Si.pointLights.needsUpdate=di,Si.pointLightShadows.needsUpdate=di,Si.spotLights.needsUpdate=di,Si.spotLightShadows.needsUpdate=di,Si.rectAreaLights.needsUpdate=di,Si.hemisphereLights.needsUpdate=di),hi&&Me.fog===!0&&Ut.refreshFogUniforms(er,hi),Ut.refreshMaterialUniforms(er,Me,tt,K,x.state.transmissionRenderTarget[De.id]),Ls.upload(q,cn(Le),er,pt));var Si,di;if(Me.isShaderMaterial&&Me.uniformsNeedUpdate===!0&&(Ls.upload(q,cn(Le),er,pt),Me.uniformsNeedUpdate=!1),Me.isSpriteMaterial&&nn.setValue(q,"center",Ee.center),nn.setValue(q,"modelViewMatrix",Ee.modelViewMatrix),nn.setValue(q,"normalMatrix",Ee.normalMatrix),nn.setValue(q,"modelMatrix",Ee.matrixWorld),Me.isShaderMaterial||Me.isRawShaderMaterial){let ni=Me.uniformsGroups;for(let Al=0,Wd=ni.length;Al<Wd;Al++){let Qh=ni[Al];qt.update(Qh,Er),qt.bind(Qh,Er)}}return Er})(V,_t,U,rt,ht);it.setMaterial(rt,Bt);let It=U.index,Zt=1;if(rt.wireframe===!0){if(It=ut.getWireframeAttribute(U),It===void 0)return;Zt=2}let Qt=U.drawRange,$t=U.attributes.position,Wt=Qt.start*Zt,Se=(Qt.start+Qt.count)*Zt;Ct!==null&&(Wt=Math.max(Wt,Ct.start*Zt),Se=Math.min(Se,(Ct.start+Ct.count)*Zt)),It!==null?(Wt=Math.max(Wt,0),Se=Math.min(Se,It.count)):$t!=null&&(Wt=Math.max(Wt,0),Se=Math.min(Se,$t.count));let ze=Se-Wt;if(ze<0||ze===1/0)return;let hn;Lt.setup(ht,rt,mt,U,It);let Qe=Mt;if(It!==null&&(hn=Tt.get(It),Qe=Ft,Qe.setIndex(hn)),ht.isMesh)rt.wireframe===!0?(it.setLineWidth(rt.wireframeLinewidth*$()),Qe.setMode(q.LINES)):Qe.setMode(q.TRIANGLES);else if(ht.isLine){let De=rt.linewidth;De===void 0&&(De=1),it.setLineWidth(De*$()),ht.isLineSegments?Qe.setMode(q.LINES):ht.isLineLoop?Qe.setMode(q.LINE_LOOP):Qe.setMode(q.LINE_STRIP)}else ht.isPoints?Qe.setMode(q.POINTS):ht.isSprite&&Qe.setMode(q.TRIANGLES);if(ht.isBatchedMesh)if(ht._multiDrawInstances!==null)ia("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount,ht._multiDrawInstances);else if(I.get("WEBGL_multi_draw"))Qe.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let De=ht._multiDrawStarts,en=ht._multiDrawCounts,Tn=ht._multiDrawCount,Me=It?Tt.get(It).bytesPerElement:1,Ee=ot.get(rt).currentProgram.getUniforms();for(let hi=0;hi<Tn;hi++)Ee.setValue(q,"_gl_DrawID",hi),Qe.render(De[hi]/Me,en[hi])}else if(ht.isInstancedMesh)Qe.renderInstances(Wt,ze,ht.count);else if(U.isInstancedBufferGeometry){let De=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,en=Math.min(U.instanceCount,De);Qe.renderInstances(Wt,ze,en)}else Qe.render(Wt,ze)},this.compile=function(V,_t,U=null){U===null&&(U=V),x=Yt.get(U),x.init(_t),L.push(x),U.traverseVisible(function(ht){ht.isLight&&ht.layers.test(_t.layers)&&(x.pushLight(ht),ht.castShadow&&x.pushShadow(ht))}),V!==U&&V.traverseVisible(function(ht){ht.isLight&&ht.layers.test(_t.layers)&&(x.pushLight(ht),ht.castShadow&&x.pushShadow(ht))}),x.setupLights();let rt=new Set;return V.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Ct=ht.material;if(Ct)if(Array.isArray(Ct))for(let Bt=0;Bt<Ct.length;Bt++){let mt=Ct[Bt];re(mt,U,ht),rt.add(mt)}else re(Ct,U,ht),rt.add(Ct)}),x=L.pop(),rt},this.compileAsync=function(V,_t,U=null){let rt=this.compile(V,_t,U);return new Promise(ht=>{function Ct(){rt.forEach(function(Bt){ot.get(Bt).currentProgram.isReady()&&rt.delete(Bt)}),rt.size!==0?setTimeout(Ct,10):ht(V)}I.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Ht=null;function ce(){ge.stop()}function ie(){ge.start()}let ge=new Wu;function Oe(V,_t,U,rt){if(V.visible===!1)return;if(V.layers.test(_t.layers)){if(V.isGroup)U=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(_t);else if(V.isLight)x.pushLight(V),V.castShadow&&x.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||w.intersectsSprite(V)){rt&&X.setFromMatrixPosition(V.matrixWorld).applyMatrix4(b);let Ct=St.update(V),Bt=V.material;Bt.visible&&M.push(V,Ct,Bt,U,X.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||w.intersectsObject(V))){let Ct=St.update(V),Bt=V.material;if(rt&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),X.copy(V.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),X.copy(Ct.boundingSphere.center)),X.applyMatrix4(V.matrixWorld).applyMatrix4(b)),Array.isArray(Bt)){let mt=Ct.groups;for(let It=0,Zt=mt.length;It<Zt;It++){let Qt=mt[It],$t=Bt[Qt.materialIndex];$t&&$t.visible&&M.push(V,Ct,$t,U,X.z,Qt)}}else Bt.visible&&M.push(V,Ct,Bt,U,X.z,null)}}let ht=V.children;for(let Ct=0,Bt=ht.length;Ct<Bt;Ct++)Oe(ht[Ct],_t,U,rt)}function Ye(V,_t,U,rt){let{opaque:ht,transmissive:Ct,transparent:Bt}=V;x.setupLightsView(U),W===!0&&vt.setGlobalState(A.clippingPlanes,U),rt&&it.viewport(z.copy(rt)),ht.length>0&&Rn(ht,_t,U),Ct.length>0&&Rn(Ct,_t,U),Bt.length>0&&Rn(Bt,_t,U),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function mn(V,_t,U,rt){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[rt.id]===void 0){let $t=I.has("EXT_color_buffer_half_float")||I.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[rt.id]=new Zn(1,1,{generateMipmaps:!0,type:$t?Ni:ti,minFilter:Br,samples:Math.max(4,dt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}let ht=x.state.transmissionRenderTarget[rt.id],Ct=rt.viewport||z;ht.setSize(Ct.z*A.transmissionResolutionScale,Ct.w*A.transmissionResolutionScale);let Bt=A.getRenderTarget(),mt=A.getActiveCubeFace(),It=A.getActiveMipmapLevel();A.setRenderTarget(ht),A.getClearColor(ct),at=A.getClearAlpha(),at<1&&A.setClearColor(16777215,.5),A.clear(),Y&&Vt.render(U);let Zt=A.toneMapping;A.toneMapping=_i;let Qt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),x.setupLightsView(rt),W===!0&&vt.setGlobalState(A.clippingPlanes,rt),Rn(V,U,rt),pt.updateMultisampleRenderTarget(ht),pt.updateRenderTargetMipmap(ht),I.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Wt=0,Se=_t.length;Wt<Se;Wt++){let ze=_t[Wt],{object:hn,geometry:Qe,material:De,group:en}=ze;if(De.side===ye&&hn.layers.test(rt.layers)){let Tn=De.side;De.side=Nn,De.needsUpdate=!0,Bn(hn,U,rt,Qe,De,en),De.side=Tn,De.needsUpdate=!0,$t=!0}}$t===!0&&(pt.updateMultisampleRenderTarget(ht),pt.updateRenderTargetMipmap(ht))}A.setRenderTarget(Bt,mt,It),A.setClearColor(ct,at),Qt!==void 0&&(rt.viewport=Qt),A.toneMapping=Zt}function Rn(V,_t,U){let rt=_t.isScene===!0?_t.overrideMaterial:null;for(let ht=0,Ct=V.length;ht<Ct;ht++){let Bt=V[ht],{object:mt,geometry:It,group:Zt}=Bt,Qt=Bt.material;Qt.allowOverride===!0&&rt!==null&&(Qt=rt),mt.layers.test(U.layers)&&Bn(mt,_t,U,It,Qt,Zt)}}function Bn(V,_t,U,rt,ht,Ct){V.onBeforeRender(A,_t,U,rt,ht,Ct),V.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),ht.onBeforeRender(A,_t,U,rt,V,Ct),ht.transparent===!0&&ht.side===ye&&ht.forceSinglePass===!1?(ht.side=Nn,ht.needsUpdate=!0,A.renderBufferDirect(U,_t,rt,ht,V,Ct),ht.side=Es,ht.needsUpdate=!0,A.renderBufferDirect(U,_t,rt,ht,V,Ct),ht.side=ye):A.renderBufferDirect(U,_t,rt,ht,V,Ct),V.onAfterRender(A,_t,U,rt,ht,Ct)}function gn(V,_t,U){_t.isScene!==!0&&(_t=G);let rt=ot.get(V),ht=x.state.lights,Ct=x.state.shadowsArray,Bt=ht.state.version,mt=ft.getParameters(V,ht.state,Ct,_t,U),It=ft.getProgramCacheKey(mt),Zt=rt.programs;rt.environment=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?_t.environment:null,rt.fog=_t.fog;let Qt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap;rt.envMap=Dt.get(V.envMap||rt.environment,Qt),rt.envMapRotation=rt.environment!==null&&V.envMap===null?_t.environmentRotation:V.envMapRotation,Zt===void 0&&(V.addEventListener("dispose",zt),Zt=new Map,rt.programs=Zt);let $t=Zt.get(It);if($t!==void 0){if(rt.currentProgram===$t&&rt.lightsStateVersion===Bt)return Ze(V,mt),$t}else mt.uniforms=ft.getUniforms(V),V.onBeforeCompile(mt,A),$t=ft.acquireProgram(mt,It),Zt.set(It,$t),rt.uniforms=mt.uniforms;let Wt=rt.uniforms;return(V.isShaderMaterial||V.isRawShaderMaterial)&&V.clipping!==!0||(Wt.clippingPlanes=vt.uniform),Ze(V,mt),rt.needsLights=(function(Se){return Se.isMeshLambertMaterial||Se.isMeshToonMaterial||Se.isMeshPhongMaterial||Se.isMeshStandardMaterial||Se.isShadowMaterial||Se.isShaderMaterial&&Se.lights===!0})(V),rt.lightsStateVersion=Bt,rt.needsLights&&(Wt.ambientLightColor.value=ht.state.ambient,Wt.lightProbe.value=ht.state.probe,Wt.directionalLights.value=ht.state.directional,Wt.directionalLightShadows.value=ht.state.directionalShadow,Wt.spotLights.value=ht.state.spot,Wt.spotLightShadows.value=ht.state.spotShadow,Wt.rectAreaLights.value=ht.state.rectArea,Wt.ltc_1.value=ht.state.rectAreaLTC1,Wt.ltc_2.value=ht.state.rectAreaLTC2,Wt.pointLights.value=ht.state.point,Wt.pointLightShadows.value=ht.state.pointShadow,Wt.hemisphereLights.value=ht.state.hemi,Wt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,Wt.spotLightMatrix.value=ht.state.spotLightMatrix,Wt.spotLightMap.value=ht.state.spotLightMap,Wt.pointShadowMatrix.value=ht.state.pointShadowMatrix),rt.currentProgram=$t,rt.uniformsList=null,$t}function cn(V){if(V.uniformsList===null){let _t=V.currentProgram.getUniforms();V.uniformsList=Ls.seqWithValue(_t.seq,V.uniforms)}return V.uniformsList}function Ze(V,_t){let U=ot.get(V);U.outputColorSpace=_t.outputColorSpace,U.batching=_t.batching,U.batchingColor=_t.batchingColor,U.instancing=_t.instancing,U.instancingColor=_t.instancingColor,U.instancingMorph=_t.instancingMorph,U.skinning=_t.skinning,U.morphTargets=_t.morphTargets,U.morphNormals=_t.morphNormals,U.morphColors=_t.morphColors,U.morphTargetsCount=_t.morphTargetsCount,U.numClippingPlanes=_t.numClippingPlanes,U.numIntersection=_t.numClipIntersection,U.vertexAlphas=_t.vertexAlphas,U.vertexTangents=_t.vertexTangents,U.toneMapping=_t.toneMapping}ge.setAnimationLoop(function(V){Ht&&Ht(V)}),typeof self<"u"&&ge.setContext(self),this.setAnimationLoop=function(V){Ht=V,me.setAnimationLoop(V),V===null?ge.stop():ge.start()},me.addEventListener("sessionstart",ce),me.addEventListener("sessionend",ie),this.render=function(V,_t){if(_t!==void 0&&_t.isCamera!==!0)return void de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(B===!0)return;let U=me.enabled===!0&&me.isPresenting===!0,rt=D!==null&&(N===null||U)&&D.begin(A,N);if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_t.parent===null&&_t.matrixWorldAutoUpdate===!0&&_t.updateMatrixWorld(),me.enabled!==!0||me.isPresenting!==!0||D!==null&&D.isCompositing()!==!1||(me.cameraAutoUpdate===!0&&me.updateCamera(_t),_t=me.getCamera()),V.isScene===!0&&V.onBeforeRender(A,V,_t,N),x=Yt.get(V,L.length),x.init(_t),L.push(x),b.multiplyMatrices(_t.projectionMatrix,_t.matrixWorldInverse),w.setFromProjectionMatrix(b,Yi,_t.reversedDepth),O=this.localClippingEnabled,W=vt.init(this.clippingPlanes,O),M=Pt.get(V,S.length),M.init(),S.push(M),me.enabled===!0&&me.isPresenting===!0){let Ct=A.xr.getDepthSensingMesh();Ct!==null&&Oe(Ct,_t,-1/0,A.sortObjects)}Oe(V,_t,0,A.sortObjects),M.finish(),A.sortObjects===!0&&M.sort(Q,H),Y=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Y&&Vt.addToRenderList(M,V),this.info.render.frame++,W===!0&&vt.beginShadows();let ht=x.state.shadowsArray;if(jt.render(ht,V,_t),W===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(rt&&D.hasRenderPass())===!1){let Ct=M.opaque,Bt=M.transmissive;if(x.setupLights(),_t.isArrayCamera){let mt=_t.cameras;if(Bt.length>0)for(let It=0,Zt=mt.length;It<Zt;It++)mn(Ct,Bt,V,mt[It]);Y&&Vt.render(V);for(let It=0,Zt=mt.length;It<Zt;It++){let Qt=mt[It];Ye(M,V,Qt,Qt.viewport)}}else Bt.length>0&&mn(Ct,Bt,V,_t),Y&&Vt.render(V),Ye(M,V,_t)}N!==null&&P===0&&(pt.updateMultisampleRenderTarget(N),pt.updateRenderTargetMipmap(N)),rt&&D.end(A),V.isScene===!0&&V.onAfterRender(A,V,_t),Lt.resetDefaultState(),k=-1,j=null,L.pop(),L.length>0?(x=L[L.length-1],W===!0&&vt.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,S.pop(),M=S.length>0?S[S.length-1]:null},this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(V,_t,U){let rt=ot.get(V);rt.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ot.get(V.texture).__webglTexture=_t,ot.get(V.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:U,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,_t){let U=ot.get(V);U.__webglFramebuffer=_t,U.__useDefaultFramebuffer=_t===void 0};let Sn=q.createFramebuffer();this.setRenderTarget=function(V,_t=0,U=0){N=V,R=_t,P=U;let rt=null,ht=!1,Ct=!1;if(V){let Bt=ot.get(V);if(Bt.__useDefaultFramebuffer!==void 0)return it.bindFramebuffer(q.FRAMEBUFFER,Bt.__webglFramebuffer),z.copy(V.viewport),T.copy(V.scissor),Z=V.scissorTest,it.viewport(z),it.scissor(T),it.setScissorTest(Z),void(k=-1);if(Bt.__webglFramebuffer===void 0)pt.setupRenderTarget(V);else if(Bt.__hasExternalTextures)pt.rebindTextures(V,ot.get(V.texture).__webglTexture,ot.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let Zt=V.depthTexture;if(Bt.__boundDepthTexture!==Zt){if(Zt!==null&&ot.has(Zt)&&(V.width!==Zt.image.width||V.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(V)}}let mt=V.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(Ct=!0);let It=ot.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(rt=Array.isArray(It[_t])?It[_t][U]:It[_t],ht=!0):rt=V.samples>0&&pt.useMultisampledRTT(V)===!1?ot.get(V).__webglMultisampledFramebuffer:Array.isArray(It)?It[U]:It,z.copy(V.viewport),T.copy(V.scissor),Z=V.scissorTest}else z.copy(nt).multiplyScalar(tt).floor(),T.copy(st).multiplyScalar(tt).floor(),Z=E;if(U!==0&&(rt=Sn),it.bindFramebuffer(q.FRAMEBUFFER,rt)&&it.drawBuffers(V,rt),it.viewport(z),it.scissor(T),it.setScissorTest(Z),ht){let Bt=ot.get(V.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Bt.__webglTexture,U)}else if(Ct){let Bt=_t;for(let mt=0;mt<V.textures.length;mt++){let It=ot.get(V.textures[mt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+mt,It.__webglTexture,U,Bt)}}else if(V!==null&&U!==0){let Bt=ot.get(V.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Bt.__webglTexture,U)}k=-1},this.readRenderTargetPixels=function(V,_t,U,rt,ht,Ct,Bt,mt=0){if(!V||!V.isWebGLRenderTarget)return void de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=ot.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Bt!==void 0&&(It=It[Bt]),It){it.bindFramebuffer(q.FRAMEBUFFER,It);try{let Zt=V.textures[mt],Qt=Zt.format,$t=Zt.type;if(V.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+mt),!dt.textureFormatReadable(Qt))return void de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable($t))return void de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");_t>=0&&_t<=V.width-rt&&U>=0&&U<=V.height-ht&&q.readPixels(_t,U,rt,ht,Gt.convert(Qt),Gt.convert($t),Ct)}finally{let Zt=N!==null?ot.get(N).__webglFramebuffer:null;it.bindFramebuffer(q.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(V,_t,U,rt,ht,Ct,Bt,mt=0){if(!V||!V.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=ot.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Bt!==void 0&&(It=It[Bt]),It){if(_t>=0&&_t<=V.width-rt&&U>=0&&U<=V.height-ht){it.bindFramebuffer(q.FRAMEBUFFER,It);let Zt=V.textures[mt],Qt=Zt.format,$t=Zt.type;if(V.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+mt),!dt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Wt),q.bufferData(q.PIXEL_PACK_BUFFER,Ct.byteLength,q.STREAM_READ),q.readPixels(_t,U,rt,ht,Gt.convert(Qt),Gt.convert($t),0);let Se=N!==null?ot.get(N).__webglFramebuffer:null;it.bindFramebuffer(q.FRAMEBUFFER,Se);let ze=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await fu(q,ze,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Wt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ct),q.deleteBuffer(Wt),q.deleteSync(ze),Ct}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(V,_t=null,U=0){let rt=Math.pow(2,-U),ht=Math.floor(V.image.width*rt),Ct=Math.floor(V.image.height*rt),Bt=_t!==null?_t.x:0,mt=_t!==null?_t.y:0;pt.setTexture2D(V,0),q.copyTexSubImage2D(q.TEXTURE_2D,U,0,0,Bt,mt,ht,Ct),it.unbindTexture()};let We=q.createFramebuffer(),Cn=q.createFramebuffer();this.copyTextureToTexture=function(V,_t,U=null,rt=null,ht=0,Ct=0){let Bt,mt,It,Zt,Qt,$t,Wt,Se,ze,hn=V.isCompressedTexture?V.mipmaps[Ct]:V.image;if(U!==null)Bt=U.max.x-U.min.x,mt=U.max.y-U.min.y,It=U.isBox3?U.max.z-U.min.z:1,Zt=U.min.x,Qt=U.min.y,$t=U.isBox3?U.min.z:0;else{let bi=Math.pow(2,-ht);Bt=Math.floor(hn.width*bi),mt=Math.floor(hn.height*bi),It=V.isDataArrayTexture?hn.depth:V.isData3DTexture?Math.floor(hn.depth*bi):1,Zt=0,Qt=0,$t=0}rt!==null?(Wt=rt.x,Se=rt.y,ze=rt.z):(Wt=0,Se=0,ze=0);let Qe=Gt.convert(_t.format),De=Gt.convert(_t.type),en;_t.isData3DTexture?(pt.setTexture3D(_t,0),en=q.TEXTURE_3D):_t.isDataArrayTexture||_t.isCompressedArrayTexture?(pt.setTexture2DArray(_t,0),en=q.TEXTURE_2D_ARRAY):(pt.setTexture2D(_t,0),en=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,_t.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_t.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,_t.unpackAlignment);let Tn=q.getParameter(q.UNPACK_ROW_LENGTH),Me=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Ee=q.getParameter(q.UNPACK_SKIP_PIXELS),hi=q.getParameter(q.UNPACK_SKIP_ROWS),Sl=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,hn.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,hn.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Zt),q.pixelStorei(q.UNPACK_SKIP_ROWS,Qt),q.pixelStorei(q.UNPACK_SKIP_IMAGES,$t);let Ua=V.isDataArrayTexture||V.isData3DTexture,Hs=_t.isDataArrayTexture||_t.isData3DTexture;if(V.isDepthTexture){let bi=ot.get(V),jr=ot.get(_t),ki=ot.get(bi.__renderTarget),Tl=ot.get(jr.__renderTarget);it.bindFramebuffer(q.READ_FRAMEBUFFER,ki.__webglFramebuffer),it.bindFramebuffer(q.DRAW_FRAMEBUFFER,Tl.__webglFramebuffer);for(let qr=0;qr<It;qr++)Ua&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ot.get(V).__webglTexture,ht,$t+qr),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ot.get(_t).__webglTexture,Ct,ze+qr)),q.blitFramebuffer(Zt,Qt,Bt,mt,Wt,Se,Bt,mt,q.DEPTH_BUFFER_BIT,q.NEAREST);it.bindFramebuffer(q.READ_FRAMEBUFFER,null),it.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ht!==0||V.isRenderTargetTexture||ot.has(V)){let bi=ot.get(V),jr=ot.get(_t);it.bindFramebuffer(q.READ_FRAMEBUFFER,We),it.bindFramebuffer(q.DRAW_FRAMEBUFFER,Cn);for(let ki=0;ki<It;ki++)Ua?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,bi.__webglTexture,ht,$t+ki):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,bi.__webglTexture,ht),Hs?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jr.__webglTexture,Ct,ze+ki):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,jr.__webglTexture,Ct),ht!==0?q.blitFramebuffer(Zt,Qt,Bt,mt,Wt,Se,Bt,mt,q.COLOR_BUFFER_BIT,q.NEAREST):Hs?q.copyTexSubImage3D(en,Ct,Wt,Se,ze+ki,Zt,Qt,Bt,mt):q.copyTexSubImage2D(en,Ct,Wt,Se,Zt,Qt,Bt,mt);it.bindFramebuffer(q.READ_FRAMEBUFFER,null),it.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Hs?V.isDataTexture||V.isData3DTexture?q.texSubImage3D(en,Ct,Wt,Se,ze,Bt,mt,It,Qe,De,hn.data):_t.isCompressedArrayTexture?q.compressedTexSubImage3D(en,Ct,Wt,Se,ze,Bt,mt,It,Qe,hn.data):q.texSubImage3D(en,Ct,Wt,Se,ze,Bt,mt,It,Qe,De,hn):V.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ct,Wt,Se,Bt,mt,Qe,De,hn.data):V.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ct,Wt,Se,hn.width,hn.height,Qe,hn.data):q.texSubImage2D(q.TEXTURE_2D,Ct,Wt,Se,Bt,mt,Qe,De,hn);q.pixelStorei(q.UNPACK_ROW_LENGTH,Tn),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Me),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ee),q.pixelStorei(q.UNPACK_SKIP_ROWS,hi),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Sl),Ct===0&&_t.generateMipmaps&&q.generateMipmap(en),it.unbindTexture()},this.initRenderTarget=function(V){ot.get(V).__webglFramebuffer===void 0&&pt.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?pt.setTextureCube(V,0):V.isData3DTexture?pt.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?pt.setTexture2DArray(V,0):pt.setTexture2D(V,0),it.unbindTexture()},this.resetState=function(){R=0,P=0,N=null,it.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};var Zu={type:"change"},Bh={type:"start"},Ku={type:"end"},fl=new Pi,Ju=new ri,um=Math.cos(70*xi.DEG2RAD),yn=new F,Xn=2*Math.PI,qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oh=1e-6,ml=class extends Sa{constructor(t,e=null){super(t,e),this.state=qe.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_r.ROTATE,MIDDLE:_r.DOLLY,RIGHT:_r.PAN},this.touches={ONE:vr.ROTATE,TWO:vr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new bn,this._lastTargetPosition=new F,this._quat=new bn().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ss,this._sphericalDelta=new Ss,this._scale=1,this._panOffset=new F,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new F,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pm.bind(this),this._onPointerDown=dm.bind(this),this._onPointerUp=fm.bind(this),this._onContextMenu=Mm.bind(this),this._onMouseWheel=_m.bind(this),this._onKeyDown=vm.bind(this),this._onTouchStart=ym.bind(this),this._onTouchMove=xm.bind(this),this._onMouseDown=mm.bind(this),this._onMouseMove=gm.bind(this),this._interceptControlDown=bm.bind(this),this._interceptControlUp=Sm.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zu),this.update(),this.state=qe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;yn.copy(e).sub(this.target),yn.applyQuaternion(this._quat),this._spherical.setFromVector3(yn),this.autoRotate&&this.state===qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Xn:n>Math.PI&&(n-=Xn),i<-Math.PI?i+=Xn:i>Math.PI&&(i-=Xn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(yn.setFromSpherical(this._spherical),yn.applyQuaternion(this._quatInverse),e.copy(this.target).add(yn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=yn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=yn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(fl.origin.copy(this.object.position),fl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fl.direction))<um?this.object.lookAt(this.target):(Ju.setFromNormalAndCoplanarPoint(this.object.up,this.target),fl.intersectPlane(Ju,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Oh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oh||this._lastTargetPosition.distanceToSquared(this.target)>Oh?(this.dispatchEvent(Zu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Xn/60*this.autoRotateSpeed*t:Xn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){yn.setFromMatrixColumn(e,0),yn.multiplyScalar(-t),this._panOffset.add(yn)}_panUp(t,e){this.screenSpacePanning===!0?yn.setFromMatrixColumn(e,1):(yn.setFromMatrixColumn(e,0),yn.crossVectors(this.object.up,yn)),yn.multiplyScalar(t),this._panOffset.add(yn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;yn.copy(i).sub(this.target);let s=yn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function dm(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function pm(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function fm(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ku),this.state=qe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function mm(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _r.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=qe.DOLLY;break;case _r.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=qe.ROTATE}break;case _r.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=qe.PAN}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(Bh)}function gm(r){switch(this.state){case qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function _m(r){this.enabled===!1||this.enableZoom===!1||this.state!==qe.NONE||(r.preventDefault(),this.dispatchEvent(Bh),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(Ku))}function vm(r){this.enabled!==!1&&this._handleKeyDown(r)}function ym(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case vr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=qe.TOUCH_ROTATE;break;case vr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=qe.TOUCH_PAN;break;default:this.state=qe.NONE}break;case 2:switch(this.touches.TWO){case vr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=qe.TOUCH_DOLLY_PAN;break;case vr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=qe.TOUCH_DOLLY_ROTATE;break;default:this.state=qe.NONE}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(Bh)}function xm(r){switch(this._trackPointer(r),this.state){case qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=qe.NONE}}function Mm(r){this.enabled!==!1&&r.preventDefault()}function bm(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Sm(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var gl=class extends Lr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Kn;t.deleteAttribute("uv");let e=new An({side:Nn}),n=new An,i=new Ma(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new oe(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new hr(t,n,6),o=new dn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new oe(t,Us(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new oe(t,Us(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new oe(t,Us(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new oe(t,Us(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new oe(t,Us(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let m=new oe(t,Us(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Us(r){return new va({color:0,emissive:16777215,emissiveIntensity:r})}function $u(r,t){let e=new gl,n=new Ds(t),i=n.fromScene(e,.04);r.environment=i.texture,r.environmentIntensity=.55,e.dispose(),n.dispose();let s=new xa(16775923,12298643,.48),a=new Fr(16774891,1.42);a.position.set(-2.4,8,3.1),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.0014,a.shadow.bias=-18e-5,a.shadow.radius=3.5,a.shadow.blurSamples=8;let o=new Fr(16771021,.38);o.position.set(2.8,2.4,2.6);let l=new Fr(15003903,.34);return l.position.set(2.2,4.5,-3.6),r.add(s,a,a.target,o,l),{key:a,dispose(){r.environment=null,i.dispose(),a.dispose(),o.dispose(),l.dispose(),r.remove(s,a,a.target,o,l)}}}var Tm={mompe:[-3,7],"walker-cart":[24,18],kimchi:[-58,21],tiller:[40,17],"village-speaker":[-10,8],jangdok:[18,18],darai:[17,32],"crt-tv":[15,13],"rice-cooker":[-8,16],"stand-fan":[40,16],"rice-dispenser":[24,16],"yeontan-stove":[22,18],handcart:[34,18],popper:[26,17],hojokban:[-30,37],"najeon-box":[-21,44],"yugi-setting":[-10,32],gomusin:[41,39],dosirak:[-18,47],"numeric-pager":[-24,15],"portable-cassette":[-20,17],"phone-booth":[22,14],"cargo-bike":[28,16],nureongi:[34,21]};function Qu(r){let[t,e]=Tm[r].map(xi.degToRad);return new F(Math.sin(t)*Math.cos(e),Math.sin(e),Math.cos(t)*Math.cos(e))}function td(r){r.updateMatrixWorld(!0);let t=new pn,e=new F,n=[];r.traverseVisible(f=>{if(!f.isMesh||f.material.transparent&&f.material.opacity<.4)return;let g=f.geometry.attributes.position,y=new Float32Array(g.count*3);for(let M=0;M<g.count;M++)e.fromBufferAttribute(g,M).applyMatrix4(f.matrixWorld),t.expandByPoint(e),e.toArray(y,M*3);n.push([y,f.geometry.index?.array])});let i=t.getSize(new F),s=t.getCenter(new F),a=Math.max(i.x,i.z,i.y*.48)*1.55,o=192,l=new Float32Array(o*o).fill(1/0);for(let[f,g]of n){let y=g?.length??f.length/3;for(let M=0;M<y;M+=3){let x=[0,1,2].map(z=>{let T=3*(g?g[M+z]:M+z);return[(f[T]-s.x)/a*o+o/2,(f[T+2]-s.z)/a*o+o/2,f[T+1]-t.min.y]}),[[S,L,D],[A,B,R],[P,N,k]]=x,j=(B-N)*(S-P)+(P-A)*(L-N);if(!(Math.abs(j)<1e-6))for(let z=Math.max(0,Math.floor(Math.min(L,B,N)));z<=Math.min(o-1,Math.ceil(Math.max(L,B,N)));z++)for(let T=Math.max(0,Math.floor(Math.min(S,A,P)));T<=Math.min(o-1,Math.ceil(Math.max(S,A,P)));T++){let Z=((B-N)*(T+.5-P)+(P-A)*(z+.5-N))/j,ct=((N-L)*(T+.5-P)+(S-P)*(z+.5-N))/j;if(Z<0||ct<0||Z+ct>1)continue;let at=z*o+T;l[at]=Math.min(l[at],D*Z+R*ct+k*(1-Z-ct))}}}let c=()=>{let f=document.createElement("canvas");return f.width=f.height=o,f},h=c(),u=c(),d=h.getContext("2d"),m=u.getContext("2d");for(let[f,g,y]of[[.035,.33,1.65],[.15,.24,4.2],[.4,.15,7.3],[1,.08,10.5]]){let M=d.createImageData(o,o);for(let x=0;x<l.length;x++){let S=Math.max(0,1-l[x]/(a*f));M.data[x*4+3]=255*g*S}d.putImageData(M,0,0),m.filter="blur("+y+"px)",m.drawImage(h,0,0)}let _=new Jn(u),p=new Ji({map:_,transparent:!0,depthWrite:!1,toneMapped:!1}),v=new oe(new tn(a,a),p);return v.rotation.x=-Math.PI/2,v.position.set(s.x,t.min.y-4e-4,s.z),{mesh:v,dispose(){v.removeFromParent(),v.geometry.dispose(),p.dispose(),_.dispose()}}}var ed=new F;function Em(r){let t=1/0;return r.traverseVisible(e=>{if(!e.isMesh)return;let n=e.geometry.attributes.position;for(let i=0;i<n.count;i++)t=Math.min(t,ed.fromBufferAttribute(n,i).applyMatrix4(e.matrixWorld).y)}),t}function nd(r,t,e,n=0){r.updateMatrixWorld(!0);let i=r.children[0];if(!i)return;let s=i.worldToLocal(new pn().setFromObject(r).getCenter(new F));i.traverse(o=>{!o.isGroup||o===i||(o.parent===i?o.position.sub(s).multiplyScalar(t).add(s):o.position.multiplyScalar(e))}),i.updateMatrixWorld(!0);let a=i.getWorldScale(ed).y||1;for(let o of i.children){if(!o.isGroup||!o.visible)continue;let l=Em(o);l<n&&(o.position.y+=(n-l)/a,o.updateMatrixWorld(!0))}}var Ot=Math.PI*2,_l=r=>Math.max(0,Math.min(1,r)),kt=r=>(r=_l(r),r*r*(3-2*r)),kh=(r,t,e)=>Math.sin(Math.PI*_l((r-t)/(e-t))),lt=(r,t,e)=>_l((r-t)/(e-t)),Fs=r=>r**3,Ve=r=>1-(1-r)**3,Gn=(r,t=1.70158)=>1+(t+1)*(r-1)**3+t*(r-1)**2,on=(r,t=3,e=5)=>Math.exp(-e*r)*Math.cos(Ot*t*r),Jt=r=>4*r*(1-r),Ge=(r,t)=>Math.sin(Ot*t*r),zh=r=>new F(...r),xt=(r,t={})=>new An({color:r,roughness:.76,flatShading:!1,...t});function Ie(r,t,e=0,n=0,i=0){let s=new an;return s.name=t,s.position.set(e,n,i),r.add(s),s}function _e(r,t,e,n=0,i=0,s=0){let a=new oe(t,typeof e=="object"?e:xt(e));return a.position.set(n,i,s),a.castShadow=!0,a.receiveShadow=!0,a.name=r.name+"-surface-"+(r.children.length+1),r.add(a),a}var ne=(r,t,e,n,i,s=0,a=0,o=0)=>_e(r,new Kn(t,e,n),i,s,a,o);function Rt(r,t,e,n,i,s,a=0,o=0,l=0,c=3){let h=Math.min(i,t*.35,e*.35,n*.35),u=Math.max(1e-4,t-2*h),d=Math.max(1e-4,e-2*h),m=Math.max(1e-4,n-2*h),_=new He,p=u/2,v=d/2;_.moveTo(-p,-v),_.lineTo(p,-v),_.lineTo(p,v),_.lineTo(-p,v),_.closePath();let f=new Xe(_,{depth:m,bevelEnabled:!0,bevelThickness:h,bevelSize:h,bevelSegments:c,curveSegments:c});f.translate(0,0,-m/2),f.computeVertexNormals();let g=f.attributes.position,y=f.attributes.normal,M=f.attributes.uv;for(let x=0;x<g.count;x++){let S=g.getX(x),L=g.getY(x),D=g.getZ(x),A=Math.abs(y.getX(x)),B=Math.abs(y.getY(x)),R=Math.abs(y.getZ(x));A>=B&&A>=R?M.setXY(x,D/n+.5,L/e+.5):B>=A&&B>=R?M.setXY(x,S/t+.5,D/n+.5):M.setXY(x,S/t+.5,L/e+.5)}return M.needsUpdate=!0,_e(r,f,s,a,o,l)}var At=(r,t,e,n,i,s=0,a=0,o=0,l=24)=>_e(r,new Wn(t,e,n,l),i,s,a,o);function te(r,t,e,n,i,s=0,a=0,o=0,l=24,c=14){let h=_e(r,new gi(1,l,c),i,s,a,o);return h.scale.set(t/2,e/2,n/2),h}function Et(r,t,e,n,i,s=12,a=n){let o=zh(t),l=zh(e),c=l.clone().sub(o),h=o.clone().lerp(l,.5),u=At(r,a,n,c.length(),i,h.x,h.y,h.z,s);return u.quaternion.setFromUnitVectors(new F(0,1,0),c.normalize()),u}function fe(r,t,e,n,i=24,s=10){return _e(r,new ai(new Ii(t.map(zh)),i,e,s,!1),n)}var Ce=(r,t,e,n=36,i=0,s=0,a=0)=>_e(r,new vs(t.map(o=>new Nt(...o)),n),e,i,s,a),le=(r,t,e,n,i=0,s=0,a=0,o=36,l=12)=>_e(r,new Li(t,e,l,o),n,i,s,a);function se(r,t=512){let e=document.createElement("canvas");e.width=e.height=t,r(e.getContext("2d"),t);let n=new Jn(e);return n.colorSpace=rn,n.anisotropy=8,n}function rd(){return se((r,t)=>{r.fillStyle="#d8285e",r.fillRect(0,0,t,t);for(let n=0;n<160;n++){let i=n*193%499/499*t,s=n*317%503/503*t,a=16+n%5*9;r.fillStyle=n%2?"rgba(244,70,120,.08)":"rgba(140,16,56,.07)",r.beginPath(),r.arc(i,s,a,0,Ot),r.fill()}let e=t/256;for(let[n,i,s,a]of[[46,58,38,.3],[170,146,41,1.2],[218,30,28,.7],[50,206,33,1.5]]){r.save(),r.translate(n*e,i*e),r.rotate(a);let o=s*e;for(let[l,c,h]of[[o*.94,o*.75,-.7],[-o*.9,-o*.73,-.6]])r.fillStyle="#3f9a48",r.beginPath(),r.ellipse(l,c,o*.32,o*.72,h,0,Ot),r.fill();for(let l=0;l<5;l++)r.rotate(Ot/5),r.fillStyle="#fffaf0",r.beginPath(),r.ellipse(0,-o*.54,o*.4,o*.58,0,0,Ot),r.fill();r.fillStyle="#ffbf1a",r.beginPath(),r.arc(0,0,o*.26,0,Ot),r.fill(),r.restore()}},512)}function Oi(r,t,e,n=24,i=s=>s/(t.length-1)){let s=[],a=[],o=[];t.forEach(([c,h,u,d=0,m=0],_)=>{for(let p=0;p<=n;p++){let v=p/n*Ot;if(s.push(d+h*Math.sin(v),c,m+u*Math.cos(v)),a.push(p/n,i(_)),_&&p){let f=_*(n+1)+p;o.push(f-n-2,f-n-1,f,f-n-2,f,f-1)}}});let l=new be;return l.setIndex(o),l.setAttribute("position",new Xt(s,3)),l.setAttribute("uv",new Xt(a,2)),l.computeVertexNormals(),_e(r,l,e)}function ee(r,t=.07){r.material=r.material.clone();let e=r.geometry,n=e.attributes.position,i=[];for(let s=0;s<n.count;s++){let a=n.getX(s),o=n.getY(s),l=n.getZ(s),c=.5+.35*Math.sin(a*113+o*71+l*53)+.15*Math.cos(a*23-o*47+l*89),h=1-t*c;i.push(h,h,h)}e.setAttribute("color",new Xt(i,3)),r.material.vertexColors=!0}var id=new WeakMap;function xe(r,t={}){let e=new an;e.name=r;let n=Ie(e,"motion"),i={};function s(o,l=n,c=0,h=0,u=0){return i[o]=Ie(l,o,c,h,u)}function a(o,l,c){let h=[],u=new Set,d=new Set,m=new Set,_=0;e.traverse(R=>{if(R!==e&&R.isGroup&&h.push([R,R.position.clone(),R.quaternion.clone(),R.scale.clone()]),!!R.isMesh){u.add(R.geometry),_+=(R.geometry.index?.count??R.geometry.attributes.position.count)/3;for(let P of[].concat(R.material)){d.add(P);for(let N of Object.values(P))N?.isTexture&&m.add(N)}}});let p=0,v=null,f=null,g=!1,y=0,M=.15,x=R=>1-_l(Math.min(R,o-R)/M);function S(R){let P=Math.min(R,M),N=Math.max(0,R-o+M);return P-P*P/(2*M)+N*N/(2*M)}function L(R,P,N){for(let[k,j,z,T]of h)k.position.copy(j),k.quaternion.copy(z),k.scale.copy(T);l(R,P,N,N?x(P*o):1),n.position.y+=y}let D={root:e,parts:i,triangles:_,idleEnabled:t.idle!==!1,update(R){g||!Number.isFinite(R)||R<0||(D.idleEnabled&&(p+=v===null?R:S(Math.min(o,v+R))-S(v)+Math.max(0,v+R-o)),v!==null&&(v+=R,v>=o&&(v=null,f?.(),f=null)),L(D.idleEnabled?p:0,v===null?0:v/o,v!==null))},playGag(){if(g)return Promise.resolve();c?.(D.idleEnabled?p:0),f?.(),v=0;let R=new Promise(P=>{f=P});return D.update(0),R},dispose(){id.delete(D),g=!0,f?.(),f=null,e.removeFromParent();for(let R of[...u,...d,...m])R.dispose()}};e.userData.sculptRuntime={parts:Object.keys(i),front:"+Z",metersPerUnit:1},D.update(0),e.updateMatrixWorld(!0);let A=new F,B=1/0;return e.traverseVisible(R=>{if(!R.isMesh)return;let P=R.geometry.attributes.position;for(let N=0;N<P.count;N++)B=Math.min(B,A.fromBufferAttribute(P,N).applyMatrix4(R.matrixWorld).y)}),y=Number.isFinite(B)?-B:0,id.set(D,R=>{let P=new pn,N=1/0;try{for(let k=0;k<=R;k++)L(0,k/R,!0),e.updateWorldMatrix(!0,!0),P.makeEmpty(),e.traverseVisible(j=>{if(!j.isMesh)return;let z=j.geometry.attributes.position;for(let T=0;T<z.count;T++)P.expandByPoint(A.fromBufferAttribute(z,T).applyMatrix4(j.matrixWorld))}),N=Math.min(N,P.min.y),P.min.y<-.002&&console.warn(r,"below ground at",k/R,P.min.y)}finally{D.update(0),e.updateWorldMatrix(!0,!0)}return N}),console.info(r,_,"triangles"),D.update(0),D}return{root:e,stage:n,parts:i,part:s,finish:a}}function Fn(r,t,e,n,i,s,a,o,l){let c=t/2,h=e/2,u=new He;u.moveTo(-c+i,-h),u.lineTo(c-i,-h),u.quadraticCurveTo(c,-h,c,-h+i),u.lineTo(c,h-i),u.quadraticCurveTo(c,h,c-i,h),u.lineTo(-c+i,h),u.quadraticCurveTo(-c,h,-c,h-i),u.lineTo(-c,-h+i),u.quadraticCurveTo(-c,-h,-c+i,-h);let d=Math.min(n*.17,i*.22),m=new Xe(u,{depth:n-2*d,curveSegments:4,bevelEnabled:!0,bevelSize:d,bevelThickness:d,bevelSegments:1});return m.translate(0,0,d-n/2),_e(r,m,s,a,o,l)}function xr(r,t,e,n,i,s,a){let o=se(a,256),l=xt("white",{map:o,transparent:!0,depthWrite:!1,roughness:.72});return _e(r,new tn(t,e),l,n,i,s)}function sd(r){return(t,e)=>{let n=[[3,2,17,2],[18,3,18,12],[18,15,18,24],[3,25,17,25],[2,15,2,24],[2,3,2,12],[3,13.5,17,13.5]],i={0:"012345",1:"12",2:"01643",8:"0123456"};t.scale(e/110,e/35);for(let s=0;s<r.length;s++)t.save(),t.translate(6+s*25,3),t.transform(1,0,-.06,1,1,0),n.forEach(([a,o,l,c],h)=>{t.strokeStyle=i[r[s]].includes(String(h))?"#303426":"rgba(52,60,41,.10)",t.lineWidth=2.6,t.beginPath(),t.moveTo(a,o),t.lineTo(l,c),t.stroke()}),t.restore()}}function ad(r={}){let{stage:t,part:e,finish:n}=xe("numeric-pager",r),i=e("receiver",t),s=e("beltClip",i);r.proportions!=="metric"&&(i.scale.y=1.05);let a=xt("#49303e",{roughness:.48}),o=xt("#2a2229"),l=xt("#a89e89",{metalness:.58});Fn(i,.065,.044,.015,.006,a,0,.022,0),Fn(i,.063,.042,.004,.005,o,0,.022,-.009),ne(i,.053,.011,.001,"#352c33",0,.007,-.0113);for(let u of[-.018,-.015,-.012])ne(i,.0011,.004,5e-4,o,u,.007,-.012);for(let u of[-.025,.025])ne(i,.003,7e-4,6e-4,l,u,.037,-.0114);for(let u of[-.017,.017])ne(s,.008,.005,.006,o,u,.039,-.013);Fn(s,.043,.03,.0025,.004,o,0,.026,-.016),Fn(s,.028,.009,.003,.002,o,0,.0435,-.013),ne(s,.036,.002,.004,o,0,.012,-.014),Fn(i,.041,.018,.002,.0035,o,0,.029,.0081),Fn(i,.037,.014,.001,.002,xt("#a6ac85",{roughness:.32}),0,.029,.0095);let c=xr(i,.035,.0135,0,.029,.0102,sd("1208")),h=xr(i,.035,.0135,0,.029,.0103,sd("8282"));for(let u of[-.008,.008])Fn(i,.011,.006,.002,.0016,o,u,.01,.0087);return fe(i,[[-.01,.009,.01],[-.008,.0115,.01],[-.006,.009,.01]],32e-5,l,4,4),ne(i,.004,.002,3e-4,l,.008,.01,.01),xr(i,.062,.041,0,.022,.0079,(u,d)=>{for(let m=0;m<200;m++){let _=m*71%d,p=m*113%d;Math.min(_,d-_,p,d-p)>12||(u.fillStyle="rgba(190,154,134,.34)",u.fillRect(_,p,1+m%3,.8))}}),n(1.8,(u,d)=>{let m=kh(d,.08,.29)+kh(d,.34,.55);i.position.x=.0016*m*Math.sin(10*Ot*d),i.rotation.y=.045*m*Math.sin(10*Ot*d),h.visible=d>.16&&d<.9,c.visible=!h.visible})}function od(r={}){let{stage:t,part:e,finish:n}=xe("portable-cassette",r),i=e("player",t,-.065,0,0),s=e("headphones",t,.069,0,-.009);r.proportions!=="metric"&&i.scale.set(.94,1.18,1);let a=xt("#273955",{roughness:.52}),o=xt("#292929"),l=xt("#bdb5a2",{metalness:.55,roughness:.47});Fn(i,.12,.1,.032,.006,a,0,.05,0),Fn(i,.116,.096,.003,.004,o,0,.05,.016),Fn(i,.113,.087,.002,.0038,l,0,.048,.018),xr(i,.111,.085,0,.048,.01965,(f,g)=>{for(let y=0;y<420;y++){let M=y*53%g,x=(y*137+Math.floor(y/g)*33)%g;Math.min(M,g-M,x,g-x)>8&&y%9||(f.fillStyle=y%4?"rgba(73,65,53,.36)":"rgba(222,209,178,.65)",f.fillRect(M,x,1+y%5,1))}});for(let f of[.018,.0215])ne(i,.108,.0013,4e-4,a,0,f,.0196);xr(i,.062,.01,-.019,.079,.02,(f,g)=>{f.fillStyle="#364455",f.scale(1,3),f.font="bold 24px sans-serif",f.fillText("STEREO",7,g*.21)}),Fn(i,.077,.026,.0018,.004,o,0,.054,.0195),Fn(i,.103,.027,.0018,.0035,a,0,.018,-.0165);for(let f of[-.037,-.034,-.031])ne(i,.001,.009,8e-4,o,f,.019,-.0178);let c=Et(i,[.059,.074,-.007],[.062,.074,-.007],.007,o,16);for(let f=0;f<12;f++){let g=f*Ot/12,y=ne(c,.001,.003,.0016,l,.0064*Math.cos(g),0,.0064*Math.sin(g));y.rotation.y=-g}let h=xt("#563e30",{roughness:.64}),u=xt("#d6c5a2",{roughness:.53}),d=[-.022,.022].map((f,g)=>{let y=e("reel"+g,i,f,.054,.021),M=_e(y,new ys(.0076,g===0?.0113:.0091,20),h,0,0,-7e-4);M.receiveShadow=!1,le(y,.0072,.0015,u,0,0,0,12,4);for(let x=0;x<3;x++){let S=x*Ot/3,L=ne(y,.002,.0052,.001,u,-.0036*Math.sin(S),.0036*Math.cos(S),0);L.rotation.z=S}return y});Fn(i,.074,.023,8e-4,.003,xt("#858c87",{transparent:!0,opacity:.16,depthWrite:!1,roughness:.2}),0,.054,.0228);for(let f of[-.05,.05])le(i,.0016,4e-4,a,f,.011,.0198,8,3),ne(i,.002,32e-5,4e-4,o,f,.011,.02);let m=[-.04,-.019,.002,.023].map((f,g)=>{let y=e("transportKey"+g,i,f,.102,0);Fn(y,.017,.006,.018,.0015,g===3?xt("#9c4835"):l,0,0,0);let M=xr(y,.012,.011,0,.0034,0,(x,S)=>{if(x.fillStyle="#342f2d",x.beginPath(),g===3){x.fillRect(60,60,136,136);return}let L=g===0?[128]:[75,170];for(let D of L){let A=g===1?-1:1;x.moveTo(D-42*A,44),x.lineTo(D+52*A,128),x.lineTo(D-42*A,212),x.closePath()}x.fill()});return M.rotation.x=-Math.PI/2,y});for(let f of[.029,.036,.043,.05,.057])ne(i,8e-4,.0018,.015,o,-.0606,f,-.001);Et(i,[.06,.068,.002],[.071,.068,.002],.0032,o,8);let _=new Ii([[-.04,.028],[-.045,.082],[-.032,.117],[0,.134],[.032,.117],[.045,.082],[.04,.028]].map(([f,g])=>new F(f,g,0))),p=new He;p.moveTo(-9e-4,-.003),p.lineTo(9e-4,-.003),p.lineTo(9e-4,.003),p.lineTo(-9e-4,.003),p.closePath(),_e(s,new Xe(p,{steps:32,bevelEnabled:!1,extrudePath:_}),l);let v=xt("#ab582d",{roughness:1,bumpScale:18e-5,bumpMap:se((f,g)=>{f.fillStyle="#969696",f.fillRect(0,0,g,g);let y=1979;for(let M=0;M<7e3;M++)y=Math.imul(y,1664525)+1013904223>>>0,f.fillStyle=M%3?"#686868":"#bdbdbd",f.fillRect(y%g,(y>>>12)%g,1,1)},128)});for(let f of[-1,1]){Et(s,[f*.043,.058,0],[f*.041,.026,0],.0034,o,8),te(s,.011,.035,.032,o,f*.041,.021,0,12,7);let g=te(s,.021,.043,.04,v,f*.032,.022,.003,16,9);g.rotation.y=f*.38}return fe(t,[[i.position.x+.071*i.scale.x,.068*i.scale.y,.002],[.014,.054,.01],[.011,.008,.043],[.027,.0015,.071],[.08,.0015,.079],[.126,.002,.048],[.115,.01,.005],[.11,.026,-.009]],.00125,o,36,5),n(2.4,(f,g)=>{let y=kt(lt(g,.06,.18))*(1-kt(lt(g,.74,.84)));m[0].position.y=.102-.004*y,m[3].position.y=.102-.003*Math.sin(Math.PI*lt(g,.7,.88));let M=kt(lt(g,.16,.77));for(let x of d)x.rotation.z=-Ot*2*M})}function ld(r={}){let{stage:t,part:e,finish:n}=xe("hojokban",r),i=e("table",t),s=se((_,p)=>{_.fillStyle="#53281e",_.fillRect(0,0,p,p);for(let v=0;v<440;v++){let f=v*137%p,g=v*103%p,y=18+v*43%210;_.strokeStyle=v%3?"rgba(49,20,15,.24)":"rgba(194,110,71,.32)",_.lineWidth=.6+v%3*.38,_.beginPath(),_.moveTo(g,f),_.bezierCurveTo(g+y*.3,f+3,g+y*.7,f-4,g+y,f+1),_.stroke()}}),a=xt("#ffffff",{map:s,roughness:.44,side:ye}),o=xt("#693a26",{roughness:.49});r.proportions!=="metric"&&(i.scale.y=.86);let l=e("tray",i),c=Ce(l,[[0,.257],[.214,.249],[.226,.254],[.228,.274],[.225,.28],[.218,.28],[.214,.273],[0,.273]],a,12),{position:h,uv:u}=c.geometry.attributes;for(let _=0;_<h.count;_++)u.setXY(_,.5+h.getX(_)/.46,.5+h.getZ(_)/.46);Ce(l,[[.215,.248],[.222,.251],[.223,.254]],o,12);for(let _ of[-1,1]){Et(i,[_*.149,.02,-.137],[_*.149,.02,.137],.0075,a,8);for(let p of[-1,1]){let v=e("leg"+_+p,i,_*.135,0,p*.126);Oi(v,[[0,.018,.014],[.006,.023,.016],[.019,.023,.014],[.034,.016,.003],[.08,.014,-.006],[.117,.016,-.009],[.153,.022,-.001],[.189,.027,.014],[.219,.028,.017],[.239,.026,.014],[.258,.024,.004]].map(([g,y,M])=>[g,y,y*.88,_*M,p*M]),a,12)}}for(let _ of[-1,1])Et(i,[-.149,.02,_*.137],[.149,.02,_*.137],.0075,a,8);let d=new He;d.moveTo(-.132,.256),d.lineTo(.132,.256),d.lineTo(.132,.165),d.bezierCurveTo(.109,.173,.102,.194,.077,.19),d.bezierCurveTo(.042,.177,.035,.201,0,.178),d.bezierCurveTo(-.035,.201,-.042,.177,-.077,.19),d.bezierCurveTo(-.102,.194,-.109,.173,-.132,.165),d.closePath();let m=new Xe(d,{depth:.008,bevelEnabled:!1,curveSegments:4});for(let _=0;_<4;_++){let p=_*Math.PI/2,v=_e(i,m,a,.136*Math.sin(p),0,.136*Math.cos(p));v.rotation.y=p}return n(1.6,(_,p)=>{let v=.055*Jt(lt(p,.09,.43))-.023*Jt(lt(p,.43,.64))+.009*Jt(lt(p,.64,.84));i.rotation.z=v,i.position.y=.167*Math.abs(Math.sin(v))})}function wm(){return se((r,t)=>{r.fillStyle="#171413",r.fillRect(0,0,t,t),r.scale(t/300,t/180);for(let i=1;i<700;i++){let s=i*83%300,a=i*47%179;Math.min(s,300-s,a,180-a)>5&&i%11||(r.fillStyle=i%3?"rgba(146,105,72,.46)":"rgba(198,158,104,.41)",r.fillRect(s,a,1+i%4,.55+i%2))}r.strokeStyle="#a49871",r.lineWidth=1.6,r.lineCap="round";let e=[[8,171,66,140,106,92],[18,150,80,116,127,55],[59,125,100,110,175,108],[90,92,150,88,224,33],[126,78,170,58,174,31],[156,65,206,74,261,55]];for(let[i,s,a,o,l,c]of e)r.beginPath(),r.moveTo(i,s),r.quadraticCurveTo(a,o,l,c),r.stroke();let n=["#b5ddd3","#c6aad1","#ebc0ca","#a5c1cf","#d9d2b9"];for(let[i,s,a]of[[36,140,8],[58,123,5],[104,84,5],[153,71,6],[85,106,8],[119,68,10],[139,106,8],[168,37,8],[215,38,10],[196,68,6],[252,59,7]]){let o=a*1.52;for(let l=0;l<5;l++){let c=l*Ot/5+i,h=r.createLinearGradient(i-o,s-o,i+o,s+o);h.addColorStop(0,"#e7cabb"),h.addColorStop(.52,n[(l+i)%5]),h.addColorStop(1,"#8a788c"),r.fillStyle=h,r.beginPath(),r.ellipse(i+o*.52*Math.cos(c),s+o*.52*Math.sin(c),o*.54,o*.34,c,0,Ot),r.fill()}r.fillStyle="#dfce91",r.fillRect(i-1,s-1,2,2)}r.lineWidth=.8,r.strokeStyle="#a6bbb0",r.strokeRect(5,5,290,170)})}function cd(r={}){let{stage:t,part:e,finish:n}=xe("najeon-box",r),i=xt("#201c19",{roughness:.26}),s=xt("#773f46"),a=xt("#9e8557",{metalness:.56}),o=e("case",t),l=e("lid",o,0,.089,-.091);r.proportions!=="metric"&&(o.scale.y=1.1);for(let d of[-.1,.1])for(let m of[-.072,.072])Rt(o,.044,.008,.038,.002,i,d,-.001,m);Rt(o,.248,.014,.188,.005,i,0,.009,0);for(let d of[-1,1])Rt(o,.249,.075,.008,.003,i,0,.051,d*.09),Rt(o,.008,.075,.172,.003,i,d*.12,.051,0),ne(o,.003,.056,.164,s,d*.115,.046,0),ne(o,.23,.056,.003,s,0,.046,d*.085);ne(o,.231,.005,.169,s,0,.02,0),Rt(l,.254,.016,.192,.005,i,0,.008,.091);let c=_e(l,new tn(.242,.18),xt("white",{map:wm(),roughness:.29}),0,.0162,.091);c.rotation.x=-Math.PI/2,Rt(l,.23,.003,.168,.001,s,0,-.001,.091);for(let d of[-.075,.075])Rt(o,.032,.022,.004,.001,a,d,.083,-.095);let h=new He;h.moveTo(-.025,-.006),h.bezierCurveTo(-.034,.006,-.025,.016,-.014,.012),h.bezierCurveTo(-.007,.021,.007,.021,.014,.012),h.bezierCurveTo(.031,.016,.035,-.002,.024,-.006),h.bezierCurveTo(.017,-.019,.009,-.01,0,-.014),h.bezierCurveTo(-.012,-.01,-.018,-.019,-.025,-.006),_e(o,new Xe(h,{depth:.002,curveSegments:4,bevelEnabled:!1}),a,0,.078,.094).scale.set(1.1,1.1,1);for(let d of[-.022,.022])te(o,.003,.003,.002,a,d,.08,.097,6,4);return te(l,.014,.018,.008,a,0,-.011,.189,12,6),fe(l,[[-.013,.003,.19],[-.01,-.021,.194],[.006,-.025,.194],[.013,-.003,.19]],.0023,a,10,5),n(2,(d,m)=>{l.rotation.x=-1.2*kt(lt(m,.1,.39))*(1-kt(lt(m,.6,.9)))})}function hd(r={}){let{stage:t,part:e,finish:n}=xe("yugi-setting",r),i=e("setting",t);r.proportions!=="metric"&&(i.scale.y=1.11);let s=se((p,v)=>{p.fillStyle="#d4d4d4",p.fillRect(0,0,v,v);for(let f=0;f<2600;f++){let g=f*71%v,y=(f*163+Math.floor(f/v)*77)%v;p.fillStyle=f%4?"#b8b8b8":"#ececec",p.fillRect(g,y,4+f%39,1)}});s.colorSpace=yi;let a=xt("#ad874f",{metalness:.78,roughness:.55,roughnessMap:s}),o=xt("#ac914f",{metalness:.68,roughness:.46}),l=e("riceBowl",i,-.065,0,0),c=e("soupBowl",i,.068,0,.013);function h(p,v,f){Ce(p,[[0,0],[.4,0],[.41,.08],[.63,.12],[.92,.29],[1.025,.54],[1.02,.84],[1,.97],[.98,1],[.95,.98],[.94,.86],[.85,.57],[.67,.36],[.4,.2],[0,.17]].map(([y,M])=>[v*y,f*M]),a,24),Ce(p,[[v*.39,.001],[v*.425,.002],[v*.41,f*.09]],o,24)}h(l,.065,.074),h(c,.061,.061);let u=e("cover",l,0,.073);Ce(u,[[0,.002],[.062,.002],[.068,.002],[.068,.006],[.064,.011],[.055,.023],[.038,.033],[.017,.039],[.01,.039],[.01,.045],[.019,.047],[.019,.052],[0,.053]],a,24);let d=e("spoon",i,0,0,.083),m=Ce(d,[[0,0],[.55,.14],[.86,.52],[1,.94],[.98,1],[.82,.65],[.48,.34],[0,.24]],o,20,-.093,.001,0),_=m.geometry.attributes.position;for(let p=0;p<_.count;p++){let v=_.getX(p);_.setZ(p,_.getZ(p)*(1-.23*v)-.16*v)}m.geometry.computeVertexNormals(),m.scale.set(.031,.009,.021),Et(d,[-.068,.008,-.003],[.105,.004,.005],.0035,a,10,.0044);for(let p of[.11,.124])Et(i,[-.118,.003,p],[.103,.003,p],.0022,a,8,.003);return n(1.9,(p,v)=>{let f=kt(lt(v,.12,.39))*(1-kt(lt(v,.56,.83)));u.position.y=.073+.057*f+.005*Jt(lt(v,.83,.92)),u.rotation.z=.17*f})}function Am(r,t,e){let n=xt("#302e2b",{roughness:.57,side:ye}),i=xt("#49443e",{roughness:.81}),s=[[.001,.039,.116,0],[.006,.045,.125,0],[.013,.046,.127,0],[.027,.046,.125,0],[.036,.043,.115,-.004],[.04,.035,.08,-.028],[.041,.033,.077,-.029],[.034,.032,.076,-.029],[.012,.03,.072,-.028],[.013,0,0,-.036]],a=[],o=[],l=32;function c(g,y){let[M,x,S,L]=s[g],D=Math.cos(y),A=Math.sin(y),B=Math.max(0,D),R=Math.max(0,-D),P=.004*B**3;return[x*Math.sign(A)*Math.abs(A)**.8*(1+.13*D-.035*Math.cos(2*y))+t*.006*B**2,M+P+(g>=4&&g<=7?.009*R**2:0),(L+S*(D+.3*B*(1-B)))*(e?1:1.01)]}for(let g=0;g<s.length;g++)for(let y=0;y<=l;y++)if(a.push(...c(g,2*Math.PI*y/l)),g&&y){let M=g*(l+1)+y;o.push(M-l-2,M-l-1,M,M-l-2,M,M-1)}let h=new be;h.setAttribute("position",new Xt(a,3)),h.setIndex(o),h.addGroup(0,2*l*6,0),h.addGroup(2*l*6,o.length-2*l*6,1),h.computeVertexNormals(),_e(r,h,[i,n]);let u=new be,d=[0,.001,0],m=[];for(let g=0;g<=l;g++)d.push(...c(0,2*Math.PI*g/l)),g&&m.push(0,g+1,g);u.setAttribute("position",new Xt(d,3)),u.setIndex(m),u.computeVertexNormals(),_e(r,u,i);for(let g of[2,6]){let y=Array.from({length:41},(M,x)=>c(g,2*Math.PI*x/40));fe(r,y,.0017,i,48,5)}let _=[],p=[],v=[[0,0],[0,.007],[.003,.008],[.004,.001]];for(let g=0;g<=12;g++){let y=g/12,M=Math.PI+(y-.5)*1.8,x=Math.sin(Math.PI*y),[S,L,D]=c(4,M);for(let[A,B]of v)_.push(S-A*Math.sin(M),L-.004+.021*x+B,D-A*Math.cos(M));if(g!==0)for(let A=0;A<4;A++){let B=4*g+A,R=4*g+(A+1)%4;p.push(B-4,B,R,R,R-4,B-4)}}let f=new be;f.setAttribute("position",new Xt(_,3)),f.setIndex(p),f.computeVertexNormals(),_e(r,f,n);for(let g of[.64,.74,.84]){let y=Array.from({length:13},(M,x)=>{let S=(x-6)/6,L=S*Math.acos(g),D=c(3,0)[2]*(g-.085*S*S),A=c(4,L),[B,R]=D>A[2]?[c(3,L),A]:[A,c(5,L)],P=(B[2]-D)/(B[2]-R[2]);return[B[0]+(R[0]-B[0])*P,B[1]+(R[1]-B[1])*P+.001,D]});fe(r,y,.0017,i,16,5)}}function ud(r={}){let{stage:t,part:e,finish:n}=xe("gomusin",r),i=[-1,1].map(s=>{let a=e(s<0?"left":"right",t,s*.049,0,s*.008);return a.rotation.y=s*.012,Am(a,s,r.proportions==="metric"),a});return n(1.7,(s,a)=>{i.forEach((o,l)=>{let c=.08+l*.23,h=Jt(lt(a,c,c+.34));o.position.y=.04*h,o.rotation.x=-.2*h})})}function dd(r,t,e){let n=[],i=[],s=[];for(let[c,[h,u,d,m]]of t.entries())for(let _=0;_<4;_++){let p=[1,-1,-1,1][_],v=[1,1,-1,-1][_];for(let f=0;f<=6;f++){let g=(_+f/6)*Math.PI/2,y=p*(h/2-m)+m*Math.cos(g),M=v*(u/2-m)+m*Math.sin(g);if(n.push(y,d,M),s.push(.5+y/.2,.5+M/.14+d*.9),c){let x=_*7+f,S=c*28+x,L=c*28+(x+1)%28;i.push(S-28,S,L,L,L-28,S-28)}}}let l=new be;l.setAttribute("position",new Xt(n,3)),l.setAttribute("uv",new Xt(s,2)),l.setIndex(i),l.computeVertexNormals(),_e(r,l,e)}function pd(r={}){let{stage:t,part:e,finish:n}=xe("dosirak",r),i=e("tray",t),s=se((v,f)=>{v.fillStyle="#ba944c",v.fillRect(0,0,f,f);for(let g=0;g<6200;g++){let y=(g*193+Math.floor(g/f)*31)%f,M=(g*139+Math.floor(g/f)*71)%f;v.fillStyle=g%5?"rgba(72,53,29,.20)":"rgba(231,208,165,.42)",v.fillRect(y,M,g%13===0?7:1.5,1)}}),a=xt("#ffffff",{map:s,metalness:.67,roughness:.48,side:ye});r.proportions!=="metric"&&i.scale.set(1,1.34,1.12),dd(i,[[.002,.002,.002,6e-4],[.177,.109,.002,.02],[.184,.116,.007,.022],[.188,.12,.038,.023],[.19,.122,.04,.024],[.188,.121,.042,.023],[.184,.116,.039,.022],[.179,.111,.008,.02],[.002,.002,.006,6e-4]],a);let o=xt("#eee5cc"),l=xt("#f6edce");te(i,.115,.035,.099,o,-.031,.025,0,20,9);for(let v=0;v<90;v++){let f=v*2.39996,g=Math.sqrt((v+.5)/90),y=te(i,.0065,.003,.0038,o,-.031+.05*g*Math.cos(f),.026+.017*Math.sqrt(1-g*g*.84),.044*g*Math.sin(f),6,4);y.rotation.y=f}let c=xt("#ffffff",{side:ye,roughness:.52,vertexColors:!0}),h=["#963515","#b3421e","#c05927","#a9431b"],u=new ue("#dc9454");for(let v=0;v<10;v++){let f=new tn(.041,.022,4,2);f.rotateX(-Math.PI/2);let g=f.attributes.position,y=[],M=new ue(h[v%h.length]);for(let S=0;S<g.count;S++){let L=g.getX(S),D=g.getZ(S),A=M.clone().lerp(u,Math.abs(D)<.001?.64:.08*(S%3));y.push(A.r,A.g,A.b),g.setXYZ(S,L,.004*Math.sin(L*160+v)+.004*Math.cos(D*210+v),D*(1+.14*Math.cos(L*350+v)))}f.setAttribute("color",new Xt(y,3)),f.computeVertexNormals();let x=_e(i,f,c,.048+.012*Math.sin(v*3),.024+.002*(v%4),-.035+.008*v);x.rotation.y=v*.71}let d=e("egg",i,-.012,.043,.02),m=te(d,.09,.009,.065,l,0,0,0,20,8),_=m.geometry.attributes.position;for(let v=0;v<_.count;v++){let f=_.getX(v),g=_.getZ(v),y=Math.atan2(g,f),M=1+.062*Math.sin(5*y)+.047*Math.cos(3*y);_.setXYZ(v,M*f,_.getY(v),M*g)}m.geometry.computeVertexNormals(),te(d,.036,.013,.034,"#e8a12d",-.004,.005,.002,16,7);let p=e("lid",i,.017,.046,-.064);return dd(p,[[.194,.126,-.004,.026],[.194,.126,.001,.026],[.188,.12,.005,.024],[.161,.093,.005,.014],[.158,.09,.004,.014],[.155,.087,.004,.013],[.152,.084,.007,.013],[.148,.08,.007,.012],[.002,.002,.007,6e-4]],a),p.rotation.y=.015,n(2,(v,f)=>{let g=kt(lt(f,.08,.43))*(1-kt(lt(f,.62,.9)));p.position.set(.017+.064*g,.046+.053*g,-.064-.035*g),p.rotation.z=-.22*g,p.rotation.y=.015-.18*g,d.position.y=.043+.01*Jt(lt(f,.43,.61))})}var ve=512,li=2*Math.PI,Te=r=>Math.max(0,Math.min(1,r)),vl=r=>r*r*(3-2*r),Gh=new Map;function Mr(r,t,e){let n=Math.imul(r+37,1597334677)^Math.imul(t+73,3812015801)^Math.imul(e,1103515245);return n=Math.imul(n^n>>>16,2246822519),((n^n>>>13)>>>0)/4294967296}function ei(r,t,e,n,i){let s=r*e,a=t*n,o=Math.floor(s),l=Math.floor(a),c=vl(s-o),h=vl(a-l),u=(d,m)=>Mr(((o+d)%e+e)%e,((l+m)%n+n)%n,i);return(u(0,0)*(1-c)+u(1,0)*c)*(1-h)+(u(0,1)*(1-c)+u(1,1)*c)*h}function br(){let r=document.createElement("canvas");return r.width=r.height=ve,r}var Os={timber:[.82,.0026,2,0],veneer:[.38,6e-4,.9,0],textile:[.88,8e-4,1.3,0],canvas:[.9,.0012,1.6,0],zinc:[.4,6e-4,1,.65],enamel:[.34,6e-4,1,.2],concrete:[.9,.0024,2.2,0],stone:[.88,.0028,2.4,0],glaze:[.18,5e-4,.75,.04],rubber:[.72,8e-4,1.15,0],bakelite:[.34,4e-4,.75,0],cabbage:[.32,9e-4,1.8,0],iron:[.62,.0018,2,.58]};function Rm(r,t){let e=br(),n=e.getContext("2d"),i=r.getContext("2d").getImageData(0,0,ve,ve).data,s=n.createImageData(ve,ve),a=s.data,o=(l,c)=>i[4*((c%ve+ve)%ve*ve+(l%ve+ve)%ve)]/255;for(let l=0;l<ve;l++)for(let c=0;c<ve;c++){let h=o(c-1,l-1),u=o(c,l-1),d=o(c+1,l-1),m=o(c-1,l),_=o(c+1,l),p=o(c-1,l+1),v=o(c,l+1),f=o(c+1,l+1),g=d+2*_+f-(h+2*m+p),y=p+2*v+f-(h+2*u+d),M=-g*t,x=y*t,S=1,L=1/Math.hypot(M,x,S),D=4*(l*ve+c);a[D]=Math.round((M*L*.5+.5)*255),a[D+1]=Math.round((x*L*.5+.5)*255),a[D+2]=Math.round((S*L*.5+.5)*255),a[D+3]=255}return n.putImageData(s,0,0),e}function Cm(r){if(Gh.has(r))return Gh.get(r);let t=br(),e=br(),n=br(),i=br(),s=br(),a=[t,e,n,i,s],o=a.map(d=>d.getContext("2d")),l=o.map(d=>d.createImageData(ve,ve)),c=Object.keys(Os).indexOf(r)+29;for(let d=0;d<ve;d++)for(let m=0;m<ve;m++){let _=m/ve,p=d/ve,v=Mr(m,d,c),f=ei(_,p,6,8,c),g=ei(_,p,28,32,c+1),y=ei(_,p,96,88,c+2),M=ei(_,p,192,192,c+3),x=(f-.5)*.62+(g-.5)*.3+(y-.5)*.16+(M-.5)*.08,S=1-Math.min(1,Math.min(p,1-p)*15),L=1-Math.min(1,Math.min(_,1-_)*15),D=v-.5,A=1,B=.5,R=Os[r][0],P=0,N=153,k=126,j=94,z=Os[r][3];if(r==="timber"||r==="veneer"){let tt=r==="timber"?_:p,Q=r==="timber"?p:_,H=.03*Math.sin(li*Q)+.014*Math.sin(li*(2*Q+tt)),nt=Math.exp(-((tt-.4)**2/.012+(Q-.43)**2/.009)),st=Math.pow(.5+.5*Math.sin(li*(tt*(r==="veneer"?14:18)+18*H+.95*nt+.94*f)),3.5),E=Te((ei(tt+H,Q,128,6,c)-.7)*4.2);r==="timber"?(A=1.04-st*.2-E*.36+x*.52+D*.08,B=.46+.22*st-.32*E+.12*y,P=Te((f-.54)*2.2+S*.22)*.58,[N,k,j]=[122,126,82],R=Te(.76+.18*g-st*.06)):(A=1.03-st*.14-E*.08+x*.24+D*.04,B=.48+.12*st-.06*E+.06*y,P=Te((Math.max(S,L)*.65+g*.55-.92)*2.6)*.55,[N,k,j]=[206,166,112],R=Te(.38+.12*g+P*.22))}else if(r==="textile"||r==="canvas"){let tt=r==="canvas"?1:1.25,Q=.5+.5*Math.sin(m*Math.PI*.55*tt),H=.5+.5*Math.cos(d*Math.PI*.55*tt),nt=(Q-.5)*(H-.5)*2,st=Math.sin(li*(3*_+.18*Math.sin(li*p)+f*.28));A=1.01+x*.3+nt*.1+D*.04+st*(r==="canvas"?.07:.04),B=.48+nt*.3+.12*y+st*.06,P=.14*f+.15*S,[N,k,j]=r==="canvas"?[176,158,125]:[195,180,148],R=Te(R+.1*(g-.5))}else if(r==="glaze"){let tt=Math.sin(li*(p*34+.08*Math.sin(li*_)+.14*g)),Q=ei(_,p,84,6,c+8);A=1.06+x*.46+tt*.018+D*.04,P=Te((p-.66)*4.2)*Te((Q*.48+y*.26+v*.26-.52)*6.5)*.55+Te((v+.34*y-1.26)*6)*.24,[N,k,j]=[186,168,142],R=Te(.38+.22*g+.35*P),B=.48+tt*.03+Q*.06+P*.14}else if(r==="rubber"){let tt=Math.pow(.5+.5*Math.sin(li*(p*48+f*1.4)),12)*Te((y-.45)*3),Q=Te((p-.68)*2.4+g*.6-.28);A=1.01+x*.36+D*.1,P=.3*Q+.24*S*g+.12*tt,[N,k,j]=[192,158,134],R=Te(.68+.22*g+.12*P),B=.48+.08*y+tt*.06-.06*Te((.18-v)*4)}else if(r==="concrete"||r==="stone"){let tt=Te((.24-v)*4.5)*(.5+.5*y),Q=ei(_,p,24,4,c+5);A=1.07+x*.74+D*.2-.24*tt-(r==="concrete"?.1*Te((Q-.6)*3):0),P=Te((g+.45*f-.86)*2.1)*.45,[N,k,j]=r==="stone"?[108,112,72]:[132,120,94],B=.46+y*.2+.22*g-.34*tt,R=Te(R+.1*(g-.5))}else if(r==="cabbage"){let tt=Math.pow(.5+.5*Math.cos(li*(_*10+p*1.8+.28*f)),6),Q=Te((g*.44+v*.34+f*.22-.57)*5);A=1.1+x*.46-.14*tt,P=Q*(.38+.58*(1-p)),[N,k,j]=[164,42,16],B=.34+.34*tt+.22*y+.22*Q,R=Te(.18+.22*g-.08*Q)}else{let tt=r==="iron"?.58:r==="zinc"?.74:r==="enamel"?.76:.9,Q=Te((.48*g+.34*y+.18*v+.36*Math.max(S,L*.5)-tt)*6),H=Math.pow(.5+.5*Math.sin(li*(_*68+p*4+.34*f)),18)*Te((g-.55)*3);if(A=1.02+x*(r==="bakelite"?.12:r==="enamel"?.18:r==="zinc"?.22:.32)+D*.04-H*.05,[N,k,j]=r==="bakelite"?[176,152,106]:r==="enamel"?[146,102,68]:[136,90,56],P=Q*(r==="bakelite"?.22:.72),r==="enamel"){let st=Te((Math.max(S,L*.6)+y*.5-.94)*4.5)*(1-Q);z=Te(.14+st*.86-Q*.14),R=Te(R+.1*(g-.5)+Q*.38-st*.14)}else r==="zinc"||r==="iron"?(z=Te(Os[r][3]*(1-Q*.76)+H*.2),R=Te(R+.12*(g-.5)+Q*.34-H*.1)):R=Te(R+.1*(g-.5)+P*.24);B=.48+.08*y+P*.18-H*.12}let T=4*(d*ve+m),Z=l[0].data,ct=l[1].data,at=l[2].data,J=l[3].data,K=l[4].data;Z[T]=Z[T+1]=Z[T+2]=Math.round(Math.min(255,199*A)),Z[T+3]=255,ct[T]=ct[T+1]=ct[T+2]=Math.round(255*Te(B)),ct[T+3]=255,at[T]=at[T+1]=at[T+2]=Math.round(255*Te(R)),at[T+3]=255,J[T]=N,J[T+1]=k,J[T+2]=j,J[T+3]=Math.round(255*Te(P)),K[T]=K[T+1]=K[T+2]=Math.round(255*Te(z)),K[T+3]=255}if(o.forEach((d,m)=>d.putImageData(l[m],0,0)),["enamel","rubber","zinc","bakelite","veneer","iron"].includes(r)){let d=o[3],m=o[1],_=o[2],p=o[4],v=r==="rubber"?70:28;for(let f=0;f<v;f++){let g=Mr(f,2,c)*ve,y=Mr(f,3,c)*ve,M=3+Math.pow(Mr(f,4,c),2.8)*24,x=(Mr(f,5,c)-.5)*M*.55,S=(D,A,B)=>{D.strokeStyle=A,D.lineWidth=B,D.beginPath(),D.moveTo(g,y),D.quadraticCurveTo(g+M*.45,y+x*.7+1.2,g+M,y+x),D.stroke()},L=.5+Mr(f,6,c)*.75;S(d,r==="rubber"?"rgba(220,185,160,.28)":r==="enamel"?"rgba(210,196,170,.24)":"rgba(199,181,150,.26)",L),S(m,"rgba(80,80,80,.28)",L),(r==="enamel"||r==="zinc"||r==="iron")&&(S(_,"rgba(95,95,95,.35)",L),S(p,"rgba(220,220,220,.50)",L))}}let h=Rm(e,Os[r][2]),u={albedo:t,relief:e,gloss:n,pigment:i,metal:s,normal:h};return Gh.set(r,u),u}function Bs(r,t,e=!1){let n=new Jn(r);return n.colorSpace=e?rn:yi,n.anisotropy=8,n.wrapS=t?t.wrapS:wn,n.wrapT=t?t.wrapT:wn,t&&(n.repeat.copy(t.repeat),n.offset.copy(t.offset)),n}function wt(r,t,{metalness:e,depth:n,flatShading:i,clearcoat:s,clearcoatRoughness:a,normalScale:o,age:l=0,fade:c=0}={}){let h=typeof r=="string"?new An({color:r,flatShading:i??!1}):r,u=h;i!==void 0?u.flatShading=i:typeof r=="string"&&(u.flatShading=!1),(t==="glaze"||s!==void 0)&&(u=new $e({color:h.color.clone(),map:h.map??null,side:h.side,flatShading:i??!1,transparent:h.transparent,opacity:h.opacity,depthWrite:h.depthWrite,metalness:t==="glaze"?.04:h.metalness??0,clearcoat:s??(t==="glaze"?.88:.45),clearcoatRoughness:a??(t==="glaze"?.13:.22),ior:1.52,envMapIntensity:t==="glaze"?1.35:1.15}));let d=u.map,m=Cm(t),_=br(),p=_.getContext("2d");p.fillStyle="#"+u.color.getHexString(),p.fillRect(0,0,ve,ve),d&&p.drawImage(d.image,0,0,ve,ve);let v=p.getImageData(0,0,ve,ve),f=m.albedo.getContext("2d").getImageData(0,0,ve,ve).data;for(let y=0;y<v.data.length;y+=4){let M=f[y]/199;v.data[y]=Math.min(255,v.data[y]*M),v.data[y+1]=Math.min(255,v.data[y+1]*M),v.data[y+2]=Math.min(255,v.data[y+2]*M)}if(p.putImageData(v,0,0),p.drawImage(m.pigment,0,0),l>0||c>0){let y=p.getImageData(0,0,ve,ve),M=y.data,x=Te(l),S=Te(c),L=["iron","zinc","enamel"].includes(t),D=t==="veneer"||t==="timber",A=t==="veneer"||L?[104,94,82]:D?[200,167,122]:[239,230,207],B=L||D||t==="bakelite";for(let R=0;R<ve;R++)for(let P=0;P<ve;P++){let N=(R*ve+P)*4,k=P/ve,j=1-R/ve,z=ei(k,j,18,12,67),T=1-Te(Math.min(k,1-k,j,1-j)*14),Z=B?ei(k,j,36,24,67):0,ct=ei(k,j,8,8,71),at=B&&ct>.6?Te((Z-1+x*(.06+.19*T))*28):0,J=.35*x*Te(1-j/.2)*(.48+.52*z),K=L?.3*x*Te((ei(k,j,56,3,92)-.6)*3):0,tt=.299*M[N]+.587*M[N+1]+.114*M[N+2],Q=S?1+.06*(2*z-1):1;for(let H=0;H<3;H++){let nt=(M[N+H]*(1-S)+tt*S)*Q;nt=nt*(1-at)+A[H]*at,nt*=1-J*(1-[107,90,67][H]/255),M[N+H]=nt*(1-K)+[138,75,42][H]*K}}p.putImageData(y,0,0)}u.color.set(16777215),u.map=Bs(_,d,!0),u.bumpMap=Bs(m.relief,d),u.normalMap=Bs(m.normal,d);let g=o??(n?n*320:.65);return u.normalScale=new Nt(g,g),u.roughnessMap=Bs(m.gloss,d),u.roughness=1,u.bumpScale=n??Os[t][1],["enamel","zinc","iron"].includes(t)?(u.metalnessMap=Bs(m.metal,d),u.metalness=e??(t==="enamel"?.58:t==="zinc"?.75:.68)):e!==void 0&&(u.metalness=e),u.userData.surface=t,u}function yl(r){let t=br(),e=t.getContext("2d"),n=e.createImageData(ve,ve),i=n.data;for(let o=0;o<ve;o++)for(let l=0;l<ve;l++){let c=o/(ve-1),h=l/(ve-1)*2-1,u=l/ve,d=o/ve,m=ei(u,d,6,8,r+22),_=ei(u,d,32,38,r),p=Mr(l,o,r),v=Math.abs(h+.035*Math.sin(c*9+r)),f=vl(Te((c-.67)/.07)),g=Math.pow(.5+.5*Math.cos(li*(v*3.1-c*6+.34*m)),8),y=Te((v-.35+.24*vl(Te((c-.52)/.16)))*16),M=.5+.5*Math.sin(li*(h*3.2+c*1.4+.42*m)),x=y*Te((m*.38+_*.24+M*.2+.26)*2.4-.54);x*=1-f*(.78+.2*_);let S=x*Te((p+.42*_-1.08)*4.5),L=Te((c-.7)/.3),D=[239+(125+44*L-239)*f,230+(154+30*L-230)*f,204+(60+30*L-204)*f],A=[158+30*m,42+18*_,23+10*_],B=1-.15*M**5*(.24+.76*c),R=4*(o*ve+l);for(let P=0;P<3;P++){let N=D[P]*(.88+.15*_+.11*g);i[R+P]=Math.min(255,(N*(1-x)+A[P]*x)*(1-.28*S)*B)}i[R+3]=255}e.putImageData(n,0,0);let s=Bs(t,null,!0),a=wt(new An({map:s,side:ye,flatShading:!1}),"cabbage",{clearcoat:.35,clearcoatRoughness:.38,normalScale:.78});return s.dispose(),a}function fd(r={}){let{stage:t,parts:e,part:n,finish:i}=xe("mompe",r),s=r.proportions!=="metric",a=rd();a.wrapT=a.wrapS=wn,a.repeat.set(1.32,1.32);let o=wt(xt("#ffffff",{map:a,side:ye,flatShading:!1}),"textile",{normalScale:.35,fade:.05});for(let nt of[o])nt.onBeforeCompile=st=>{st.fragmentShader=st.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  if(!gl_FrontFacing) diffuseColor.rgb*=.42;`)},nt.customProgramCacheKey=()=>"mompe-inner-shade";let l=wt(xt("#cc2257",{side:ye,flatShading:!1}),"textile",{normalScale:.42}),c=wt("#9a7751","timber",{normalScale:.65,flatShading:!0,age:.55,fade:.16}),h=wt("#c49f72","timber",{normalScale:.4}),u=wt("#b39a6d","canvas",{normalScale:.55}),d=wt("#9f937d","stone",{flatShading:!0,normalScale:.65}),m=xt("#7e894c",{roughness:.82});for(let[nt,st]of[["L",-.64],["R",.64]]){let E=n("post"+nt,t,st),w=At(E,.072,.088,1.6,c,0,.8,0,9),W=w.geometry.attributes.position;for(let C=0;C<W.count;C++){let X=W.getX(C),G=W.getZ(C),Y=1+.08*Math.sin(4*Math.atan2(G,X)+W.getY(C)*3);W.setXYZ(C,X*Y,W.getY(C),G*Y)}w.geometry.computeVertexNormals();for(let C=0;C<5;C++){let X=C*2.4;te(E,.045,.064,.034,"#6f7a3c",.078*Math.sin(X),.07+C*.073,.078*Math.cos(X),7,4)}w.rotation.z=st*.045,ee(w,.14);for(let[C,X,G]of[[.68,1,.018],[1.06,-1,.016]])te(E,G*2.1,G*1.8,G*2,"#7b5d40",X*.075,C,.012,10,6);let O=-st*.045*.72;for(let C=0;C<3;C++){let X=_e(E,new Li(.082,.014,10,24),u,O,1.46+C*.024,0);X.rotation.x=Math.PI/2+(C-1)*.04}let b=Math.sign(st);fe(E,[[O+b*.065,1.48,.042],[O+b*.09,1.43,.056],[O+b*.104,1.35,.04]],.0095,u,10,7),fe(E,[[O+b*.055,1.46,.052],[O+b*.075,1.4,.066],[O+b*.084,1.33,.058]],.008,u,10,7);for(let C=0;C<6;C++){let X=C*Ot/6+(st<0?.2:.8),G=.092+C%2*.024,Y=te(E,.078+C%3*.02,.048+C%2*.016,.07,d,G*Math.cos(X),.024,G*Math.sin(X),7,4);Y.rotation.y=X}for(let C=0;C<7;C++){let X=C*.85+(st<0?0:1.2),G=.074*Math.cos(X),Y=.074*Math.sin(X);Et(E,[G,.01,Y],[G*1.45,.085+C%3*.026,Y*1.45],.008,m,5,.001)}}let _=n("line",t,0,1.51),p=nt=>-.133*(1-(nt/.67)**2);for(let nt of[0,Math.PI]){let st=Array.from({length:101},(E,w)=>{let W=-.67+1.34*w/100,O=W*8*Ot+nt;return[W,p(W)+.005*Math.cos(O),.005*Math.sin(O)]});fe(_,st,.006,u,120,5)}for(let nt of[-.42,.4]){let st=p(nt);Et(_,[nt,st,0],[nt-.014,st-.028,.006],.0024,u,4,6e-4),Et(_,[nt,st,0],[nt+.016,st-.024,-.005],.0024,u,4,6e-4)}let v=s?.24:.202,f=p(v),g=n("pants",_,v,f),y=Ie(g,"waist",-v/(s?1.34:1),-.002);g.scale.set(s?1.34:1,s?1.36:1,1),e.pants.waist=y;let M=wt(xt("#f07d9f",{side:ye}),"textile",{normalScale:.25}),x=wt(xt("#d65a82",{side:ye,flatShading:!1}),"textile",{normalScale:.3,fade:.1}),S=xt("#8e1640",{roughness:.9}),L=v/(s?1.34:1);function D(nt,st=1){let E=nt.geometry.attributes.position;for(let w=0;w<E.count;w++){let W=E.getX(w),O=E.getY(w),b=E.getZ(w),C=Math.atan2(W/.214,b/.09),X=1+.04*Math.cos(C*24)+.01*Math.sin(C*9),G=Math.exp(-(((Math.abs(W)-L)/.034)**2))*kt((O+.034)/.036),Y=1+.1*Math.cos(Math.PI*W/.43)**2;E.setXYZ(w,W*X,O+.003*Math.sin(C*12)*kt((O+.02)/.024),b*X*st*Y*(1-.8*G))}return nt.geometry.computeVertexNormals(),nt}let A=D(Oi(y,[[-.054,.214,.092],[-.04,.22,.096],[-.022,.218,.094],[-.006,.219,.093],[.001,.214,.089],[.005,.208,.085]],l,48)),B=D(Oi(y,[[.005,.208,.085],[.001,.203,.081],[-.024,.2,.079],[-.05,.198,.078]],x,48)),R=D(Oi(y,[[-.043,.2235,.0975],[-.039,.2235,.0975]],S,48)),P=[],N=[],k=.89,j=6,z=28,T=.4,Z=(nt,st,E)=>(nt+st+Math.sqrt((nt-st)*(nt-st)+E*E))/2;function ct(nt){let st=kt((nt-.84)/.16),E=.204+.128*kt(nt/.8)-.058*st,w=-.004+.072*kt((nt-T)/.48)+.064*st,W=(.09+.04*Math.sin(Math.PI*Math.min(1,nt/.86)**.9))*(1-.46*st);return{outer:E,inner:w,depth:W,gather:st,square:1-kt((nt-T+.06)/.3)}}let at=ct(1),J=(at.outer+at.inner)/2;for(let[nt,st]of[["L",-1],["R",1]]){let O=function(b,C){let{outer:X,inner:G,depth:Y,gather:$,square:I}=ct(b),dt=st*Math.sin(C),it=Math.cos(C),et=dt>0,ot=Math.cos(7*C+2*b+st*.6),pt=(.1*(1-kt(b/.26))+.12*$+.035)*ot*(et?1:.5),Dt=(X+G)/2,Tt=(X-G)/2,ut=et?1:.28+.72*(1-I),St=Math.sign(dt)*Math.abs(dt)**ut,ft=Math.sign(it)*Math.abs(it)**(et?1:ut),Ut=Dt+Tt*St*(1+pt*.35);et||(Ut=-Z(-Ut,-G,.01*(1-I)+.002));let Pt=Y*ft*(1+pt*.5),Yt=.008*Math.sin(6*C+b*7+st)*Math.sin(Math.PI*b),vt=-.044-k*b+Yt,jt=et?0:Math.max(0,1-Math.abs(it)/.5);if(jt>0&&b<T){let Vt=Math.min(1,(T-b)/.08);vt+=(-.044-k*T-vt)*Math.min(1,jt/.45)*Vt;let ae=Math.sign(it)*.9*Y*(1-Math.max(0,(jt-.45)/.55));Pt+=(ae-Pt)*Vt}return[st*Ut,vt,Pt]},E=[],w=[],W=y;for(let b=0;b<j;b++){let C=st*.15,X=Ie(W,"leg"+nt+b,b?0:C,b?-k/j:-.044,0),G=[],Y=[],$=[];for(let it=0;it<4;it++){let et=(b+it/3)/j;for(let ot=0;ot<=z;ot++){let pt=Math.PI+ot*Ot/z,[Dt,Tt,ut]=O(et,pt);if(G.push(Dt-C,Tt+.044+b*k/j,ut),Y.push(.5+Dt/.52+.035*Math.sin(2*pt),1+Tt/.56),it&&ot){let St=it*(z+1)+ot;$.push(St-z-2,St,St-z-1,St-z-2,St-1,St)}}}let I=new be;I.setIndex($),I.setAttribute("position",new Xt(G,3)),I.setAttribute("uv",new Xt(Y,2)),I.computeVertexNormals();let dt=_e(X,I,o);if(w.push(dt),dt.frustumCulled=!1,b===j-1){let it=Oi(X,[[0,.078,.054],[-.025,.082,.057],[-.05,.078,.054]],l,48);it.position.set(st*J-C,-k/j+.018,0);let et=it.geometry.attributes.position;for(let pt=0;pt<et.count;pt++){let Dt=Math.atan2(et.getX(pt),et.getZ(pt)),Tt=1+.055*Math.cos(Dt*22);et.setXYZ(pt,et.getX(pt)*Tt,et.getY(pt),et.getZ(pt)*Tt)}it.geometry.computeVertexNormals();let ot=At(X,.071,.067,.03,M,st*J-C,-k/j+.002,0,20);ot.scale.z=.7}E.push(X),W=X}g["leg"+nt]=E,P.push(E),N.push(w)}let K=[];for(let[nt,st]of[["L",-v],["R",v]]){let E=n("pin"+nt,_,st,f,0);for(let W of[-.009,.009]){let O=Ie(E,"jaw",0,.026,0);nt==="L"&&K.push(O);let b=Rt(O,.03,.122,.016,.003,h,0,-.001,W,2);b.rotation.x=W*7.5,ne(O,.026,.016,.004,"#8f6e49",0,-.042,W*.45)}let w=At(E,.012,.012,.036,"#7a7368",0,.026,.002,14);w.rotation.z=Math.PI/2;for(let W of[-.017,.017])le(E,.012,.0025,"#635d53",W,.026,.002,16,6).rotation.y=Math.PI/2,fe(E,[[W,.034,.008],[W,.016,.014],[W,-.002,.01]],.0022,"#635d53",8,5)}function tt(nt){return Ve(lt(nt,.12,.32))*(1-kt(lt(nt,.4,.64)))}let Q=[.16,.22,.28,.32,.35,.38],H=N.map(nt=>nt[0].geometry.attributes.position.array.slice(0,3*(z+1)));return i(2.5,(nt,st,E,w)=>{let W=tt(st)-.07*Jt(lt(st,0,.12)),O=Ve(lt(st,.24,.34))*(1-kt(lt(st,.6,.83))),b=w*Math.min(1,nt*3);_.rotation.x=.12*W+.02*b*Ge(nt,.58),g.rotation.z=.49*O,P.forEach((G,Y)=>G.forEach(($,I)=>{let dt=st-.06*I,it=tt(dt)-.07*Jt(lt(dt,0,.12));$.rotation.x=Q[I]*it+(.05+.04*I)*it*Ge(st*2.5-I*.09,3)+.018*b*Ge(nt-I*.12+Y*.7,.57)}));let C=new F;N.forEach((G,Y)=>{let $=G[0].geometry.attributes.position,I=P[Y][0].quaternion.clone().invert();for(let dt=0;dt<=z;dt++)C.fromArray(H[Y],3*dt).applyQuaternion(I),$.setXYZ(dt,C.x,C.y,C.z);for(let dt=0;dt<G.length-1;dt++){let it=G[dt].geometry.attributes.position,et=G[dt+1].geometry.attributes.position,ot=P[Y][dt+1];ot.updateMatrix();for(let pt=0;pt<=z;pt++)C.fromBufferAttribute(et,pt).applyMatrix4(ot.matrix),it.setXYZ(3*(z+1)+pt,C.x,C.y,C.z);it.needsUpdate=!0,G[dt].geometry.computeVertexNormals(),G[dt].geometry.computeBoundingSphere()}}),e.pinL.position.y=f+.06*O,e.pinL.rotation.z=.6*O;let X=.1*Jt(lt(st,.83,.862));e.pinL.scale.set(1+X/2,1-X,1+X/2),K.forEach((G,Y)=>G.rotation.x=(Y?1:-1)*.35*O)})}function md(r={}){let{stage:t,parts:e,part:n,finish:i}=xe("walker-cart",r),s=n("body",t,0,.155),a=wt("#a9a8a0","zinc",{age:.6,fade:.16,metalness:.46,normalScale:.3}),o=wt("#8f8e86","iron",{age:.6,metalness:.5,normalScale:.35}),l=wt("#433f3a","rubber",{normalScale:.4}),c=wt("#855e42","rubber",{normalScale:.35}),h=wt("#ad905e","zinc",{metalness:.65,normalScale:.25});function u(H,nt,st,E,w,W,O,b){let C=Math.min(.028,st*.42),X=new He,G=nt/2-C,Y=E/2-C;X.moveTo(-G+C,-Y),X.lineTo(G-C,-Y),X.quadraticCurveTo(G,-Y,G,-Y+C),X.lineTo(G,Y-C),X.quadraticCurveTo(G,Y,G-C,Y),X.lineTo(-G+C,Y),X.quadraticCurveTo(-G,Y,-G,Y-C),X.lineTo(-G,-Y+C),X.quadraticCurveTo(-G,-Y,-G+C,-Y);let $=new Xe(X,{depth:Math.max(.004,st-2*C),bevelEnabled:!0,bevelSize:C,bevelThickness:C,bevelSegments:4,curveSegments:6});$.rotateX(-Math.PI/2),$.translate(0,-st/2+C,0),$.computeVertexNormals();let I=$.attributes.uv,dt=$.attributes.position;for(let et=0;et<dt.count;et++)I.setXY(et,dt.getX(et)/nt+.5+.08*dt.getY(et)/st,.5+dt.getZ(et)/E);let it=new oe($,b);return it.position.set(w,W,O),it.name=H.name+"-upholstery",it.castShadow=it.receiveShadow=!0,H.add(it),it}let d=se((H,nt)=>{H.fillStyle="#34426b",H.fillRect(0,0,nt,nt);let st=nt/256;for(let[E,w,W,O]of[[60,82,34,.18],[180,162,36,1.05],[220,44,24,.75],[46,214,28,1.45]]){H.save(),H.translate(E*st,w*st),H.rotate(O);let b=1.2*W*st;H.strokeStyle="#7a8656",H.lineWidth=3.2*st,H.beginPath(),H.moveTo(0,0),H.quadraticCurveTo(b*.65,b*.65,b*1.15,b*1.05),H.stroke(),H.fillStyle="#7c8856",H.beginPath(),H.ellipse(b*.92,b*.74,13*st,31*st,-.75,0,Ot),H.fill(),H.beginPath(),H.ellipse(b*.45,b*1.04,12*st,26*st,.35,0,Ot),H.fill(),H.fillStyle="#b9ab8a";for(let C=0;C<5;C++)H.rotate(Ot/5),H.beginPath(),H.ellipse(0,-b*.5,b*.42,b*.48,0,0,Ot),H.fill();H.fillStyle="#8d8063",H.beginPath(),H.arc(0,0,6.2*st,0,Ot),H.fill(),H.restore()}},512),m=wt(xt("#ffffff",{map:d}),"canvas",{normalScale:.42,fade:.2}),_=wt("#2b334f","canvas",{normalScale:.35});for(let H of[-.188,.206])Rt(s,.472,.258,.018,.006,m,0,.167,H,2);for(let H of[-.228,.228])Rt(s,.018,.258,.396,.006,m,H,.167,.009,2);ne(s,.462,.018,.402,_,0,.042,.009),ne(s,.438,.01,.378,"#3a415b",0,.052,.009);let p=n("basketContents",s,0,.058,.009),v=wt("#8da356","cabbage",{normalScale:.55});te(p,.18,.13,.15,v,-.09,.075,-.06,14,10);let f=At(p,.04,.034,.18,"#ece5ce",.08,.055,-.08,16);f.rotation.z=1.18,f.rotation.y=.3;let g=At(p,.04,.028,.045,"#7da350",.015,.082,-.06,14);g.rotation.z=1.18,g.rotation.y=.3,Rt(p,.16,.09,.13,.01,wt("#b99768","canvas",{normalScale:.6}),.09,.05,.07,2),Rt(p,.15,.055,.12,.014,wt("#8f4a53","textile",{normalScale:.5}),-.08,.035,.09,2);let y=new $e({color:"#c43928",roughness:.28,clearcoat:.55}),M=new $e({color:"#df6d26",roughness:.32,clearcoat:.45});te(p,.075,.072,.075,y,-.08,.09,.09,12,8),te(p,.072,.07,.072,y,-.01,.085,.11,12,8),te(p,.068,.056,.068,M,.07,.105,.06,12,8);for(let H of[-.24,.24]){let nt=Rt(s,.018,.142,.235,.007,m,H,.146,.015,2);nt.rotation.z=Math.sign(H)*.05,fe(s,[[H,.215,-.105],[H+.006*Math.sign(H),.211,0],[H,.215,.135]],.006,m,10,6)}let x=n("lid",s,0,.304,-.194);u(x,.496,.062,.436,0,0,.212,m),Rt(x,.44,.012,.38,.003,_,0,-.027,.212,1),Et(x,[-.2,-.028,.025],[.2,-.028,.025],.009,o,10),Rt(x,.046,.078,.016,.004,c,0,-.022,.432,2),At(x,.01,.01,.01,h,0,-.038,.441,14).rotation.x=Math.PI/2;for(let H of[-.248,.248])Et(s,[H,0,.218],[H,.592,-.198],.0145,a,12),Et(s,[H,0,-.22],[H,.246,.174],.0135,a,12),Rt(s,.028,.028,.028,.004,o,H,.244,.172,2),Et(s,[H,.018,-.252],[H,.018,.244],.0145,a,12),Rt(s,.034,.034,.034,.005,o,H,.018,.22,2),Rt(s,.032,.032,.032,.005,o,H,.018,-.216,2);for(let H of[-.21,.228])Et(s,[-.248,.034,H],[.248,.034,H],.0145,a,12);let S=n("handle",s);fe(S,[[-.248,.018,-.216],[-.242,.31,-.135],[-.236,.645,-.238],[-.19,.69,-.245],[0,.69,-.245],[.19,.69,-.245],[.236,.645,-.238],[.242,.31,-.135],[.248,.018,-.216]],.0165,a,44,12);for(let H of[-.108,.108])Et(S,[H-.088,.69,-.245],[H+.088,.69,-.245],.025,l,16),le(S,.025,.003,l,H-.086,.69,-.245,16,8).rotation.y=Math.PI/2,le(S,.025,.003,l,H+.086,.69,-.245,16,8).rotation.y=Math.PI/2;let L=u(S,.416,.172,.05,0,.498,-.174,m);L.rotation.x=-.16;for(let H of[-.222,.222]){Rt(S,.038,.092,.048,.006,o,H,.492,-.186,2);let nt=At(S,.012,.012,.014,o,H*1.08,.492,-.186,8);nt.rotation.z=Math.PI/2}let D=wt("#79786f","textile");for(let H of[-1,1])fe(s,[[H*.232,.043,.202],[H*.236,.102,.208],[H*.236,.268,.208],[H*.228,.292,.203]],.004,D,10,6);let A=wt("#6a655c","rubber",{age:.32}),B=[];for(let[H,nt,st,E]of[["FL",-.244,.224,!0],["FR",.244,.224,!0],["BL",-.248,-.214,!1],["BR",.248,-.214,!1]]){let w=E?.08:.105,W=n("wheel"+H,t,nt,w,st),O=Ie(W,"spin");if(W.spin=O,E){At(W,.026,.026,.022,o,0,.095,-.018,16);for(let G of[-1,1])Et(W,[G*.028,0,0],[G*.024,.086,-.018],.0095,a,8);Rt(W,.064,.015,.034,.004,a,0,.085,-.018,2)}else for(let G of[-1,1])Et(W,[G*.027,0,0],[G*.023,.082,0],.0095,a,8);let b=At(O,w,w,E?.044:.05,A,0,0,0,28);b.material=[A,l,l],b.rotation.z=Math.PI/2;let C=At(O,w*.56,w*.56,E?.048:.054,"#635f56",0,0,0,20);C.rotation.z=Math.PI/2,At(O,.019,.019,E?.056:.062,h,0,0,0,14).rotation.z=Math.PI/2;let X=E?4:5;for(let G=0;G<X;G++){let Y=G*Ot/X;for(let $ of[-1,1])Et(O,[$*.025,0,0],[$*.025,w*.56*Math.cos(Y),w*.56*Math.sin(Y)],.0058,"#7f796d",6)}B.push({swivel:W,R:w})}let R=n("bundle",x,0,.03,.215),P=se((H,nt)=>{H.fillStyle="#b08f63",H.fillRect(0,0,nt,nt),H.fillStyle="#6f6a3a";for(let st=0;st<nt;st+=nt/7)H.fillRect(st,0,3,nt),H.fillRect(0,st,nt,3),H.fillRect(st+7,0,1,nt),H.fillRect(0,st+7,nt,1);H.fillStyle="rgba(155,134,98,.18)";for(let st=0;st<nt;st+=4)H.fillRect(0,st,nt,1.3)},512);P.center.set(.5,.5),P.rotation=.36;let N=wt(xt("#ffffff",{map:P}),"canvas",{normalScale:.35,flatShading:!0,fade:.16}),k=r.proportions==="metric"?.345:.365,j=te(R,k,.19,.278,N,0,.084,0,14,9),z=j.geometry.attributes.position;for(let H=0;H<z.count;H++){let nt=z.getX(H),st=z.getY(H),E=z.getZ(H),w=Math.atan2(E,nt),O=1+(.1*Math.cos(7*w+st*2.8)+.045*Math.sin(11*w))*(.42+.58*st)+.075*Math.sin(nt*17+st*11+E*5);z.setXYZ(H,nt*O,st*(1-.08*Math.max(0,st)),E*O)}j.geometry.computeVertexNormals();let T=te(R,.076,.052,.068,N,0,.165,.004,16,10);T.rotation.y=.22;for(let H of[-1,1]){let nt=te(R,.09,.024,.07,N,H*.051,.17,-.01,18,10);nt.rotation.z=H*.16,nt.rotation.y=-H*.34,nt.rotation.x=-.08,fe(R,[[H*.018,.142,.016],[H*.062,.122,.052],[H*.104,.088,.076]],.008,N,10,6)}let Z=e.onions=[],ct=xt("#f3efd8",{roughness:.58}),at=xt("#e8e7c5",{roughness:.55}),J=xt("#8fb053",{roughness:.5}),K=xt("#486830",{roughness:.48}),tt=xt("#d8ceb0",{roughness:.75});for(let H=0;H<3;H++){let nt=Ie(R,"onion"+H,.009,.159,.012-H*.012),st=[0,0,0],E=te(nt,.03,.024,.024,ct,st[0],st[1],st[2],12,8);E.rotation.z=.45;for(let O=0;O<7;O++){let b=O*Ot/7,C=.0075;fe(nt,[[st[0]-.008,st[1]-.004,st[2]],[st[0]-.026,st[1]-.012+.006*Math.sin(b),st[2]+C*Math.cos(b)],[st[0]-.044,st[1]-.022+.008*Math.cos(b),st[2]+C*1.3*Math.sin(b)]],.0014,tt,6,5)}let w=[.065,.034,-.005],W=[.105,.054,-.008];Et(nt,st,w,.0105,at,12,.0115),Et(nt,w,W,.01,J,12,.0105);for(let O=0;O<3;O++){let b=(O-1)*.012,C=(O-1)*.013,X=[.225+H*.012+O*.008,.105+H*.018+b,-.018+C];Et(nt,W,X,.0095,K,10,.004),te(nt,.005,.006,.006,"#2d421d",X[0],X[1],X[2],6,4)}Z.push(nt)}function Q(H){return H<.1?H*H/(2*.1*(1-.1)):H>1-.1?1-(1-H)**2/(2*.1*(1-.1)):(H-.1/2)/(1-.1)}return i(2,(H,nt)=>{let st=-.03*kt(lt(nt,0,.1))+1.03*Fs(lt(nt,.1,.4))-Q(lt(nt,.7,.95)),E=Ve(lt(nt,.4,.43))*(1-kt(lt(nt,.45,.57))),w=Jt(lt(nt,.22,.31))+.55*Jt(lt(nt,.31,.4)),W=.025*w,O=-.248;t.rotation.order="ZXY",t.rotation.z=W,t.rotation.x=.08*E;let b=t.rotation.x,C=.224,X=C*Math.sin(b);t.position.set(O*(1-Math.cos(W))-X*Math.sin(W),-O*Math.sin(W)+X*Math.cos(W)+.008*w,st+C*(1-Math.cos(b)));let G=lt(nt,.43,.69);B.forEach(({swivel:I,R:dt},it)=>{I.spin.rotation.x=st/dt,it<2&&(I.rotation.y=(it?1:-1)*.25*Ve(lt(nt,.4,.43))*on(G,3,4)*(1-kt(G)))});let Y=Ve(lt(nt,.4,.44))*(1-kt(lt(nt,.44,.51)));x.rotation.x=-.45*Y-.12*Jt(lt(nt,.51,.57))-.04*Jt(lt(nt,.57,.62)),p.rotation.z=.035*w;let $=Ve(lt(nt,.4,.43))*on(G,2.5,4)*(1-kt(G));Z.forEach(I=>{I.rotation.y=-.9*$})})}function Hh(r,t=1){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=i.createImageData(512,512),a=s.data,o=h=>Math.max(0,Math.min(1,h));for(let h=0;h<512;h++)for(let u=0;u<512;u++){let d=h/511,m=u/511*2-1,_=Math.sin(d*18+m*5+r)*.5+.5,p=o(1-Math.abs(m)/(.66-.36*d)),v=o((d-.16)*1.5)*o(Math.abs(m)*1.35+.24*_-.36)*1.45,f=o((d-.35)*2)*(1-p*.62),g=245-10*f+5*p,y=234-14*f*t+8*p,M=182-72*f*t+30*p,x=156+32*_,S=24+16*_,L=10,D=Math.min(.9,v*(.95-.25*t)),A=1-.15*Math.pow(Math.sin(m*15+d*10+r)*.5+.5,4),B=4*(h*512+u);a[B]=Math.min(255,(g*(1-D)+x*D)*A),a[B+1]=Math.min(255,(y*(1-D)+S*D)*A),a[B+2]=Math.min(255,(M*(1-D)+L*D)*A),a[B+3]=255}i.putImageData(s,0,0);let l=new Jn(n);l.colorSpace=rn;let c=wt(new An({map:l,side:ye,flatShading:!1}),"cabbage",{clearcoat:.55,clearcoatRoughness:.22,normalScale:.52});return l.dispose(),c}function gd(r={}){let{root:t,stage:e,parts:n,part:i,finish:s}=xe("kimchi",r),a=i("core",e,0,.029),o=n.leaves=[];r.proportions!=="metric"&&a.scale.set(1,1.03,1.02);let l=xt("#efe3bd",{roughness:.4}),c=xt("#f5e59c",{roughness:.34,side:ye}),h=new $e({color:"#a61b0a",roughness:.45,clearcoat:.35,clearcoatRoughness:.14}),u=new $e({color:"#eab082",roughness:.28,clearcoat:.55}),d=new $e({color:"#43642a",roughness:.34,clearcoat:.42}),m=xt("#f2e6c8",{roughness:.45}),_=xt("#e6cfa0",{roughness:.5}),p=Ie(a,"innerCore",.015,0,0),v=At(p,.011,.034,.16,l,.085,0,0,18);v.rotation.z=-Math.PI/2,te(p,.135,.046,.048,c,.125,0,0,18,10),te(a,.052,.056,.058,"#dfd0ac",.027,0,0,18,10);let f=te(a,.012,.049,.051,"#cbb58b",.007,0,0,18,8);f.rotation.x=.18;let g=se((J,K)=>{let tt=K/256;J.fillStyle="#cba66f",J.fillRect(0,0,K,K);for(let Q=0;Q<10;Q++){J.beginPath();for(let H=0;H<=80;H++){let nt=H*Ot/80,st=K*(.1+Q*.038+.014*Math.sin(5*nt+Q)+.008*Math.sin(11*nt)),E=K*.5+st*Math.cos(nt),w=K*.5+st*Math.sin(nt);H?J.lineTo(E,w):J.moveTo(E,w)}J.strokeStyle=Q%3?"rgba(155,104,54,.48)":"rgba(242,218,168,.84)",J.lineWidth=(1.8+Q%3)*tt,J.stroke()}for(let Q=0;Q<2400;Q++){let H=Q*197%2411/2411*K,nt=(Q*603+Q*Q*19)%2411/2411*K;J.fillStyle=Q%4?"rgba(242,214,158,.45)":"rgba(128,84,38,.42)",J.fillRect(H,nt,1.5*tt,2*tt)}},512),y=_e(a,new pr(1,24),xt("#ffffff",{map:g}),.0012,0,0);y.rotation.y=-Math.PI/2,y.scale.set(.025,.024,1);let M=Hh(1,1.15),x=[Hh(3,.95),Hh(9,.85)],S=[yl(7),yl(11),yl(15)],L=[],D=[];function A(J,K,tt,Q,H,nt,st,E,w=0){for(let W=0;W<K;W++){let I=function(ot,pt){let Dt=Math.sin(ot*Math.PI*.8)+.1*Math.pow(ot,2),Tt=X?kt((ot-.7)/.3):0,St=.004*Math.max(0,1-Math.abs(pt)/.2)+.3*C*Math.sin(.25)*Tt+(1+.15*Tt)*(.026+.046*Dt)*Q*(1-w*Math.pow(ot,3)),ft=b+pt*(.54+.44*Math.sin(ot*2.1))+.2*Math.sin(ot*3+W)*ot,Ut=Q<.9?.55:1,Pt=((.0014+.0075*ot*ot)*Math.sin(ot*22+W*1.3+pt*4)*Math.pow(Math.abs(pt),1.3)+.0018*Math.sin(pt*9+ot*14+W))*Ut;return[C*ot-.01*Math.pow(Math.abs(pt),2)+.006*Math.cos(pt*6+W)*ot*ot,Math.max(-.027,(St+Pt)*Math.cos(ft)+.04*Math.sin(Math.PI*ot*.88)+.003*Math.sin(ot*5+W)),(St+Pt)*Math.sin(ft)]},O=Ie(a,J+W,.015,0,0);E.push(O);let b=W*Ot/K+H,C=tt+.014*Math.sin(W*7.3),X=J==="leaf";L.push({leaf:O,a:b,spread:Q*.45});let G=[],Y=[],$=[];X&&Math.cos(b)>-.3&&D.push({leaf:O,point:new F(...I(.8,.38))});let dt=16,it=10;for(let ot=0;ot<=dt;ot++)for(let pt=0;pt<=it;pt++){let Dt=ot/dt,Tt=(pt-it/2)/(it/2);if(G.push(...I(Dt,Tt)),$.push(pt/it,1-Dt),ot&&pt){let ut=ot*(it+1)+pt;Y.push(ut-it-2,ut-it-1,ut,ut-it-2,ut,ut-1)}}let et=new be;et.setAttribute("uv",new Xt($,2)),et.setIndex(Y),et.setAttribute("position",new Xt(G,3)),et.computeVertexNormals(),_e(O,et,nt[W%nt.length]);for(let ot=0;ot<st;ot++){let pt=.26+ot/Math.max(1,st)*.56,Dt=(ot%2?1:-1)*(.12+ot%3*.17),Tt=I(pt,Dt),ut=I(Math.min(.95,pt+.13),Dt*.72),St=te(O,.048,.011,.024,h,(Tt[0]+ut[0])*.5,Tt[1]*.89,Tt[2]*.89,7,5);if(St.rotation.x=b,ot%2===0){let ft=ut[0]-Tt[0],Ut=(ut[1]-Tt[1])*.9,Pt=(ut[2]-Tt[2])*.9,Yt=Rt(O,Math.hypot(ft,Ut,Pt),.005,.006,.001,u,(Tt[0]+ut[0])*.5,Tt[1]*.9,Tt[2]*.9,1);Yt.rotation.z=Math.atan2(Ut,ft),Yt.rotation.y=-Math.atan2(Pt,ft)}else Et(O,[Tt[0],Tt[1]*.89,Tt[2]*.89],[Tt[0]+.022,Tt[1]*.89,Tt[2]*.89],.0034,d,6),te(O,.0048,.0036,.0045,m,Tt[0]+.009,Tt[1]*.88,Tt[2]*.88,5,3);te(O,.0028,.0018,.0026,_,ut[0],ut[1]*.89,ut[2]*.89,4,3)}}}let B=n.budLeaves=[];A("budLeaf",5,.175,.34,.4,[M],1,B,.25);let R=n.heartLeaves=[];A("heartLeaf",7,.238,.56,.24,x,2,R,.12);let P=n.midLeaves=[];A("midLeaf",9,.278,.74,.18,x,4,P,.06),A("leaf",10,.314,1.07,0,S,4,o,0);let N=i("seasoningBits",a);for(let J=0;J<24;J++){let K=J*2.38,tt=.22+.64*(J*13%23)/23,Q=.028+.045*Math.sin(tt*Math.PI*.86)-.01*tt*tt,H=Math.max(-.02,.04*Math.sin(Math.PI*tt*.88)+Q*Math.cos(K)),nt=Q*Math.sin(K);if(J%4===0)Et(N,[tt*.31+.016,H,nt],[tt*.31+.038,H+.004,nt+.005],.0034,d,6);else if(J%4===2){let st=Rt(N,.034,.0055,.0065,.0012,u,tt*.31+.026,H*1.01,nt*1.01,1);st.rotation.y=-K*.25,st.rotation.z=.15*Math.cos(K)}else te(N,.0065,.0045,.0055,h,tt*.31+.02,H*1.02,nt*1.02,6,4)}let k=xt("#6e2a14",{roughness:.72,transparent:!0,opacity:.6,depthWrite:!1});for(let[J,K,tt]of[[.025,.04,.036],[.072,-.043,.044],[-.01,-.012,.032]]){let Q=At(e,tt,tt,.002,k,J,.001,K,18),H=Q.geometry.attributes.position;for(let nt=0;nt<H.count;nt++){let st=H.getX(nt),E=H.getZ(nt),w=Math.atan2(E,st),W=.93+.12*Math.cos(3*w+tt*90)+.05*Math.sin(5*w);H.setXYZ(nt,st*W,H.getY(nt),E*W)}Q.geometry.computeVertexNormals(),Q.scale.z=.7}let j=1.6,z=9.8;function T(J){if(J<.15)return-.3*kt(lt(J,0,.15));if(J<.55)return-.3+1.9*Ve(lt(J,.15,.55));let K=lt(J,.55,.95);return 1.6*on(K,3,5)*(1-kt(K))}function Z(J){a.rotation.y=T(J);let K=Ve(lt(J,.16,.54))*(1-kt(lt(J,.54,.9)));for(let{leaf:tt,a:Q,spread:H}of L){let nt=Math.cos(Q),st=Math.sin(Q),E=K*H*(nt<0?.2:1);tt.rotation.z=E*Math.max(0,nt),tt.rotation.y=-E*(nt<0&&Math.abs(st)<.25?.35:st)}}let ct=Array.from({length:14},(J,K)=>{let tt=Ie(e,"flake"+K,0,.003,0),Q=h.clone();return Q.transparent=!0,Q.depthWrite=!1,te(tt,.0085,.0045,.007,Q,0,0,0,7,4),tt.visible=!1,{g:tt,material:Q,onset:.21+K*.009,fadeEnd:.9+K*.0036}}),at=s(j,(J,K)=>{Z(K);for(let tt of ct){let{g:Q,material:H,onset:nt,fadeEnd:st,origin:E,velocity:w,impact:W,rebound:O}=tt;if(Q.visible=!!E&&K>=nt&&K<st,H.opacity=Q.visible?1-kt(lt(K,.85,st)):0,!Q.visible)continue;let b=(K-nt)*j,C=Math.max(0,b-W),X=Math.min(C,2*O/z),Y=Math.min(b,W)+.28*X;Q.position.copy(E).addScaledVector(w,Y);let I=C>0&&X>=2*O/z?1:0;Q.scale.set(1+.35*I,1-.68*I,1+.35*I),Q.position.y=C>0?.00225*Q.scale.y+O*X-.5*z*X**2:E.y+w.y*b-.5*z*b**2}});return ct.forEach((J,K)=>{let{point:tt,leaf:Q}=D[K%D.length];function H(E){return Z(E),t.updateMatrixWorld(!0),e.worldToLocal(tt.clone().applyMatrix4(Q.matrixWorld))}let nt=1e-4;J.origin=H(J.onset),J.velocity=H(J.onset+nt).sub(J.origin).divideScalar(nt*j),J.velocity.y+=.56+.08*(K%4);let st=J.velocity.y;J.impact=(st+Math.sqrt(st*st+2*z*(J.origin.y-.00225)))/z,J.rebound=.28*(z*J.impact-st)}),at.update(0),at}function _d(r={}){let{stage:t,part:e,finish:n}=xe("tiller",r),i=wt("#4d7344","enamel",{age:.7,fade:.18,flatShading:!0,metalness:.36,normalScale:.35}),s=wt("#7d7768","iron",{metalness:.55,normalScale:.42}),a=wt("#685942","rubber",{age:.7,normalScale:.36}),o=wt("#433c32","rubber",{normalScale:.34}),l=wt("#8f6142","iron",{metalness:.3,normalScale:.45}),c=r.proportions!=="metric",h=e("chassis",t,0,c?.345:.325);ee(Rt(h,.35,.13,.7,.014,i,0,.055,.28,2),.14);let u=te(h,.37,.32,.48,"#5f6b4a",0,.04,.07,16,8);Et(h,[-.36,0,0],[.36,0,0],.058,s,16);for(let z of[-.15,.15])Et(h,[z,-.005,.58],[z,.01,.72],.017,s,10);fe(h,[[-.15,.006,.705],[-.12,-.052,.725],[.12,-.052,.725],[.15,.006,.705]],.016,s,12,8);let d=e("engine",h,0,c?.28:.19,c?.46:.6);c&&d.scale.set(1.22,1.25,1.12),ee(Rt(d,.34,.27,.41,.015,o,0,.075,.02,2),.12),Rt(d,.356,.217,.383,.004,"#2b2822",0,.071,.01,1);for(let z=0;z<6;z++)Rt(d,.4,.014,.39,.004,s,0,-.024+z*.036,.01,1);let m=Rt(d,.4,.145,.44,.032,i,0,.272,.012,3);ee(m,.12),At(d,.056,.064,.026,s,0,.356,.05,8),Rt(d,.22,.085,.17,.014,s,0,.296,-.12,2);let _=e("radiator",d,0,.12,.305);ee(Rt(_,.4,.375,.2,.016,i,0,0,0,3),.1),At(_,.05,.05,.04,s,0,.201,0,12),Rt(_,.365,.325,.022,.005,s,0,-.006,.098,2),ne(_,.325,.285,.016,"#2b2822",0,-.006,.1),At(_,.115,.115,.014,"#1c1a16",0,-.006,.104,20).rotation.x=Math.PI/2;for(let z=0;z<8;z++)ne(_,.01,.282,.01,s,(z-3.5)*.041,-.006,.112);for(let z=0;z<9;z++)ne(_,.32,.009,.008,"#7b7160",0,(z-4)*.032,.114);for(let z of[-.162,.162])for(let T of[-.148,.148])At(_,.01,.01,.012,s,z,T,.11,6).rotation.x=Math.PI/2;let p=e("flywheel",d,.295,.068,.045);p.rotation.y=Math.PI/2,le(p,.25,.028,s,0,0,0,32,10);for(let z=0;z<6;z++){let T=z*Ot/6;Et(p,[0,0,0],[.244*Math.cos(T),.244*Math.sin(T),0],.018,s,8,.013)}At(p,.06,.06,.074,l,0,0,0,16).rotation.x=Math.PI/2,At(p,.028,.028,.092,s,0,0,0,6).rotation.x=Math.PI/2;let v=e("belt",d,p.position.x,p.position.y,p.position.z),f=(.075-d.position.z)/d.scale.z-p.position.z,g=.25*.9,y=.086,M=.12,x=Math.hypot(M,f),S=Math.atan2(M,-f),L=Math.asin((g-y)/x),D=At(v,y,y,.07,s,.031,M,f,18);D.rotation.z=Math.PI/2;let A=le(v,g,.011,s,.036,0,0,36,6);A.rotation.y=Math.PI/2;for(let z of[.033,.055]){let T=[];for(let[at,J,K,tt,Q]of[[0,0,g,S-L,Math.PI+S+L],[M,f,y,Math.PI+S+L,Ot+S-L]])for(let H=0;H<=14;H++){let nt=tt+(Q-tt)*H/14;T.push(new F(z,at+K*Math.cos(nt),J+K*Math.sin(nt)))}let Z=new mr;T.forEach((at,J)=>Z.add(new Ki(at,T[(J+1)%T.length])));let ct=new oe(new ai(Z,72,.008,6,!0),o);ct.castShadow=!0,v.add(ct)}let B=e("exhaust",d,.148,.18,-.185);fe(B,[[0,.02,.04],[0,.09,0],[0,.16,-.01]],.036,s,10,12),At(B,.042,.046,.28,s,0,.2,-.01,18),At(B,.046,.048,.1,l,0,.18,-.01,18),le(B,.039,.005,s,0,.34,-.01,20,8).rotation.x=Math.PI/2,At(B,.034,.034,.012,"#191714",0,.338,-.01,18),c&&(B.scale.y=1.24);let R=e("exhaustCap",B,0,.35,-.038);At(R,.024,.062,.028,s,0,.018,.028,16),Rt(R,.014,.012,.038,.002,s,0,-.002,.018,1);for(let z of[-1,1])Et(R,[z*.022,-.01,.028],[z*.022,.012,.028],.005,s,6);let P=e("handlebars",h,0,.108,-.01);c&&P.scale.set(1.02,1.06,.82);for(let z of[-1,1]){let T=[[z*.12,0,0],[z*.18,.12,-.28],[z*.245,.35,-.72],[z*.281,.63,-1.16],[z*.293,.7,-1.33]];fe(P,T,.028,i,24,10),Et(P,T.at(-1),[z*.298,.73,-1.43],.036,o,16);for(let ct=0;ct<4;ct++)le(P,.036,.004,o,z*(.294+ct*.001),.708+ct*.007,-1.35-ct*.022,16,6).rotation.x=1.25;Rt(P,.044,.044,.048,.006,s,z*.282,.63,-1.18,2),Et(P,[z*.282,.618,-1.18],[z*.29,.57,-1.38],.012,s,8),fe(P,[[z*.282,.612,-1.18],[z*.25,.36,-.93],[z*.18,.16,-.45],[z*.13,.04,-.1]],.006,o,16,6);let Z=Rt(P,.058,.078,.6,.008,i,z*.176,.185,-.39,2);Z.rotation.x=.46,Z.rotation.y=-z*.12}if(Et(P,[-.195,.225,-.46],[.195,.225,-.46],.015,i,10),Et(P,[0,.077,-.21],[0,.36,-.34],.01,s,10),te(P,.048,.048,.048,o,0,.36,-.34,14,8),c){let z=te(h,.42,.33,.64,i,0,.26,-.04,18,10);z.rotation.x=-.27,Et(h,[.08,.36,-.12],[.1,.65,-.3],.011,s,10),Rt(h,.042,.054,.032,.008,"#b2553a",.1,.65,-.3,2)}for(let[z,T]of[["L",-1],["R",1]]){let Z=e("wheel"+z,t,T*(c?.358:.342),c?.395:.3155);Z.rotation.y=Math.PI/2,Z.scale.set(c?1.38:1.12,c?1.38:1.12,c?1.14:1);let ct=Ce(Z,[[.142,-.072],[.176,-.095],[.25,-.092],[.274,-.066],[.278,.066],[.25,.092],[.176,.095],[.142,.072]],o,32);ct.rotation.x=Math.PI/2,At(Z,.154,.154,.044,i,0,0,0,28).rotation.x=Math.PI/2,le(Z,.164,.022,i,0,0,T*.014,28,8),At(Z,.074,.084,.114,i,0,0,0,8).rotation.x=Math.PI/2;for(let at=0;at<6;at++){let J=at*Ot/6;At(Z,.013,.013,.026,s,.106*Math.cos(J),.106*Math.sin(J),T*.028,6).rotation.x=Math.PI/2}for(let at=0;at<16;at++){let J=at*Ot/16,K=at%2?1:-1,tt=Rt(Z,.042,.016,.092,.005,a,.27*Math.sin(J),.27*Math.cos(J),K*.036,2);tt.rotation.z=-J,tt.rotateY(K*.48)}}let N=[];for(let z=0;z<6;z++){let T=Ie(B,"puff"+z,0,.35),Z=xt(["#2e2b27","#47433c","#605b53","#787369","#8f8a80","#3a3631"][z],{transparent:!0,depthWrite:!1}),ct=z===5?.105:.04+z*.002;for(let[at,J,K,tt]of[[0,0,0,1],[.32,.21,.09,.82],[-.25,.18,-.18,.74],[.04,.34,.23,.68]])te(T,ct*tt,ct*tt,ct*tt,Z,at*ct,J*ct,K*ct,10,7);N.push([T,Z])}let k=[.2,.298,.396,.494,.592,.69],j=d.position.y;return n(2.5,(z,T)=>{let Z=lt(T,.08,.2),ct=lt(T,.2,.69),at=lt(T,.69,.85),J=Ot*4*(.06*Z**2+.49*ct+.16*(at-.5*at**2))/.63;p.rotation.z=(T<.85?J:0)-.6*Jt(lt(T,0,.08));let K=Z*(1-at);d.position.y=j+.004*K*Ge(T,35),P.rotation.x=.02*K*Ge(T,35);let tt=k.reduce((H,nt)=>H+Jt(lt(T,nt,nt+.048)),0);d.rotation.x=.02*tt;let Q=lt(T,.69,.88);h.rotation.x=.05*kt(lt(T,.68,.69))*on(Q,2,5)*(1-kt(Q)),R.rotation.x=-.5*tt,N.forEach(([H,nt],st)=>{let E=lt(T,k[st],k[st]+.24);H.visible=E>0&&E<1,nt.opacity=H.visible?.7*(1-E):0,H.visible&&(H.position.set(.12*E,.344+E*(st===5?.49:.31),-.01),H.scale.setScalar((.6+.4*Math.min(1,E/.2))*(1+1.5*E)))})})}function vd(r={}){let{stage:t,part:e,finish:n}=xe("village-speaker",r),i=e("pole"),s=wt("#a09682","concrete",{flatShading:!0,age:.45,fade:.16,normalScale:.55}),a=wt("#87643e","timber",{normalScale:.62}),o=wt("#a9a499","zinc",{flatShading:!0,age:.5,fade:.16,metalness:.56,normalScale:.25}),l=wt("#8c5d3d","iron",{metalness:.35,normalScale:.5}),c=new $e({color:"#efe9d8",roughness:.22,clearcoat:.55,clearcoatRoughness:.15}),h=r.proportions!=="metric",u=h?.208:.132,d=h?.242:.164,m=2.08,_=R=>d+(u-d)*(R/m);ee(Ce(i,[[.001,0],[d,0],[_(2.02),2.02],[u*.95,2.065],[u*.78,m],[.001,m]],s,18),.12),fe(i,[[.045,m-.02,-.01],[.055,m+.11,-.01],[0,m+.14,-.01],[-.055,m+.11,-.01],[-.045,m-.02,-.01]],.012,l,16,8);let p=se((R,P)=>{R.fillStyle="#e4af1f",R.fillRect(0,0,P,P),R.fillStyle="#35322b";let N=P/4;for(let k=-3;k<8;k++)R.beginPath(),R.moveTo(k*N,0),R.lineTo(k*N+N*.46,0),R.lineTo(k*N-P+N*.46,P),R.lineTo(k*N-P,P),R.fill()},512);p.wrapS=wn,p.wrapT=Ri,At(i,_(.73)+.005,_(.31)+.005,.42,wt(xt("#ffffff",{map:p}),"concrete",{flatShading:!0,age:.45,normalScale:.65}),0,.52,0,18);for(let R of[.92,1.58,1.9]){let P=_(R)+.005;At(i,P,P,.036,l,0,R,0,24);for(let N of[-.09,.09])At(i,.015,.015,.018,l,N,R,P,6).rotation.x=Math.PI/2}let v=h?1.48:1.72,f=e("crossarm",i,0,v);ee(Rt(f,h?1.56:.92,.125,.165,.01,a,0,0,0,2),.15);for(let R of[-1,1]){Et(f,[R*.08,-.34,0],[R*(h?.55:.36),-.034,0],.038,a,10),At(f,.018,.018,.02,l,R*(h?.66:.38),0,.085,6).rotation.x=Math.PI/2;for(let P=0;P<2;P++)At(f,.038-P*.005,.038-P*.005,.034,c,R*.27,.082+P*.034,0,20);At(f,.02,.02,.022,c,R*.27,.13,0,16)}let g=_(1.08)+.014,y=e("sign",i,0,1.08,g);Rt(y,.45,.24,.024,.005,l,0,0,0,2);let M=se((R,P)=>{R.fillStyle="#c5ae80",R.fillRect(0,0,P,P),R.strokeStyle="#7b5234",R.lineWidth=16,R.strokeRect(8,8,P-16,P-16),R.fillStyle="#2e2820",R.textAlign="center",R.textBaseline="middle",R.save(),R.scale(1,1.88),R.font='bold 104px "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "NanumGothic", sans-serif',R.fillText("\uB9C8\uC744\uBC29\uC1A1",P/2,P/3.7,P*.86),R.restore(),R.fillStyle="#efe8d6";for(let N=0;N<8;N++)R.fillRect(18+N*67%(P-40),N%2?10:P-17,4+N%5,3+N%3)},512);ne(y,.415,.21,.004,wt(xt("#ffffff",{map:M}),"enamel",{normalScale:.45}),0,0,.012);for(let R of[-.185,.185])for(let P of[-.085,.085])At(y,.01,.01,.008,l,R,P,.015,6).rotation.x=Math.PI/2;Rt(y,.22,.038,.018,.003,l,0,0,-.016,1);let x=[],S=[],L=[];for(let[R,P]of[["hornA",-1],["hornB",1]]){let N=P*(h?.575:.32),k=h?.132:.085,j=P<0?-.65:1.8,z=e(R,f,N,k,0);z.rotation.y=j,Rt(z,.12,.016,.09,.003,l,0,h?-.07:-.022,0,2);for(let K of[-.052,.052])Et(z,[K,h?-.065:-.018,0],[K,.138,0],.011,l,8);Et(z,[-.056,.138,0],[.056,.138,0],.01,l,8);let T=Ie(z,"bell",0,.138);z.bell=T,x.push(T);let Z=Ce(T,[[.034,-.105],[.064,-.082],[.06,.025],[.076,.098],[.12,.168],[.16,.216],[.166,.232],[.154,.234],[.108,.165],[.062,.092],[.034,.05]],o,8);Z.material.side=ye,Z.rotation.x=Math.PI/2;let ct=At(T,.062,.065,.166,o,0,0,-.105,16);ct.rotation.x=Math.PI/2,le(T,.16,.006,o,0,0,.232,8,6),At(T,.026,.042,.075,o,0,0,.12,14).rotation.x=Math.PI/2,le(T,.046,.007,xt("#2c2924",{roughness:.85}),0,0,.045,20,8),At(T,.03,.03,.025,xt("#3b3730",{roughness:.7}),0,0,.025,16).rotation.x=Math.PI/2;let at=h?1.68:1.2,J=-.2*at;At(z,.016,.019,.046*at,l,0,.138,J+.012*at,10).rotation.x=Math.PI/2,T.scale.set(h?1.95:1.48,h?1.84:1.48,at),L.push([P,N+J*Math.sin(j),k+.138,J*Math.cos(j)]);for(let K=0;K<4;K++){let tt=Ie(T,"soundRing"+K),Q=xt("#d9c27f",{transparent:!0,opacity:0,depthWrite:!1});le(tt,.159,.005,Q,0,0,0,24,6),S.push([tt,Q,K])}}let D=e("cables",f),A=(R,P,N=.01)=>{let k=_(v+R)+N;return[k*Math.sin(P),R,k*Math.cos(P)]};for(let[R,P,N,k]of L){let j=R*.27;R<0?fe(D,[[P,N,k],[P*.84,N-.08,k*.9],[j,.112,-.02],[j,.105,.048],[.1,.06,_(v+.06)+.018],A(-.06,.95,.016),A(-.24,1.22,.012),A(-.52,1.24,.012),A(-.78,1.24,.012)],.008,"#3a362f",32,8):fe(D,[[P,N,k],[P*.9,N-.08,k-.03],[j,.112,.01],[j,.105,.045],A(-.04,1.18,.015),A(-.24,1.32,.012),A(-.52,1.34,.012),A(-.78,1.34,.012)],.008,"#3a362f",28,8)}for(let R of[-.24,-.5,-.74]){let P=v+R,N=1.28,k=_(P)+.011,j=Rt(i,.056,.022,.024,.003,l,k*Math.sin(N),P,k*Math.cos(N),1);j.rotation.y=N}let B=[.1,.22,.34,.5];return n(2,(R,P)=>{let N=B.reduce((k,j)=>k+Ve(lt(P,j,j+.018))*(1-kt(lt(P,j+.018,j+.11))),0);f.rotation.z=.005*N;for(let k of x)k.position.z=-.012*N+.001*kt(lt(P,.04,.08))*(1-kt(lt(P,.08,.1))),k.scale.x=(h?1.95:1.48)*(1+.08*N),k.scale.y=(h?1.84:1.48)*(1+.08*N);S.forEach(([k,j,z])=>{let T=lt(P,B[z],B[z]+.39);k.visible=T>0&&T<1,j.opacity=k.visible?.66*(1-T):0,k.visible&&(k.position.z=.236+T*.5,k.scale.setScalar(1+T*1.55))})})}function yd(r={}){let{stage:t,part:e,finish:n}=xe("jangdok",r),i=r.proportions!=="metric",s=e("platform");s.scale.set(1.15,i?1.25:1,1.15);let a=["#847560","#92836c","#786b56","#9b8c74"].map(M=>wt(M,"stone",{flatShading:!0,normalScale:.95})),o=wt("#737e41","concrete",{normalScale:.85}),l=xt("#748640",{roughness:.78});[[[-.42,-.16,.31,.26,.052,.12],[-.11,-.17,.33,.28,.055,-.08],[.22,-.15,.34,.28,.052,.07],[.49,-.14,.25,.26,.048,-.14],[-.4,.16,.29,.27,.05,-.09],[-.09,.18,.34,.28,.055,.06],[.24,.17,.32,.27,.052,-.07],[.49,.16,.24,.24,.046,.11]],[[-.39,-.14,.3,.26,.056,-.06],[-.08,-.15,.32,.27,.058,.08],[.24,-.14,.33,.28,.056,-.05],[.47,-.12,.23,.25,.05,.1],[-.37,.14,.28,.26,.054,.07],[-.06,.16,.33,.28,.058,-.05],[.25,.15,.31,.26,.054,.08],[.47,.14,.21,.22,.048,-.12]]].forEach((M,x)=>{M.forEach(([S,L,D,A,B,R],P)=>{let k=new He;for(let at=0;at<8;at++){let J=at*Ot/8,K=1+.11*Math.sin(at*3.1+P*2.7+x*4.1)+.06*Math.cos(at*5.3+P),tt=D*.56*K*Math.cos(J),Q=A*.68*K*Math.sin(J);at===0?k.moveTo(tt,Q):k.lineTo(tt,Q)}k.closePath();let j=new Xe(k,{depth:B,bevelEnabled:!0,bevelThickness:.009,bevelSize:.007,bevelSegments:1,curveSegments:1});j.rotateX(-Math.PI/2);let z=_e(s,j,a[(P+x*2)%4],S*1.1,.014+x*.064,L*1.6);z.rotation.y=R;let T=z.geometry.attributes.position,Z=z.geometry.attributes.uv,ct=z.geometry.attributes.normal;for(let at=0;at<T.count;at++){let J=T.getX(at),K=T.getY(at),tt=T.getZ(at);T.setY(at,K+.005*Math.sin(J*14+tt*11+P))}z.geometry.computeVertexNormals();for(let at=0;at<T.count;at++){let J=Math.abs(ct.getY(at))>.62,K=Math.abs(ct.getZ(at))>.58;Z.setXY(at,.5+(J||K?T.getX(at):T.getZ(at))*2.5,.48+(J?T.getZ(at):T.getY(at))*2.5)}ee(z,.15)})});for(let[M,x,S,L,D]of[[-.24,.068,.24,.09,.06],[.08,.066,.26,.11,.05],[.35,.068,.22,.08,.06],[-.46,.058,.02,.08,.09]])te(s,L,.024,D,o,M,x,S,10,5);for(let[M,x]of[[-.52,-.22],[-.5,.2],[.5,.22],[.48,-.2]])for(let S=0;S<6;S++){let L=S*.95;Et(s,[M,.03,x],[M+.038*Math.cos(L),.115+S%3*.025,x+.038*Math.sin(L)],.0065,l,5,.001)}let h=[],u=i?[.62,.5,.34]:[.75,.55,.4],d=i?[[-.345,-.13],[.298,-.165],[.028,.275]]:[[-.3,-.125],[.285,-.15],[.02,.23]],m=i?[.31,.25,.18]:[.265,.215,.163],_=["L","M","S"],p=wt("#9c8056","canvas",{normalScale:.55}),v,f,g;for(let M=0;M<3;M++){let x=u[M],S=m[M],[L,D]=d[M],A=e("jar"+_[M],t,L,i?.168:.116,D),B=wt(xt(["#4c2818","#563120","#4f2a1b"][M],{side:ye}),"glaze",{age:.38,fade:.16,flatShading:!0,clearcoat:.55,clearcoatRoughness:.48,normalScale:.18}),R=wt(xt(["#643d29","#6d4631","#663f2b"][M],{side:ye}),"glaze",{flatShading:!0,clearcoat:.47,clearcoatRoughness:.38,normalScale:.22}),P=B.map.image.getContext("2d"),N=B.map.image.width;for(let Z=0;Z<14;Z++){let ct=N*(Z+.25*Math.sin(3*Z))/14,at=N*.28,J=N*(.08+.1*(.5+.5*Math.cos(Z*7))),K=P.createLinearGradient(0,at,0,at+J);K.addColorStop(0,"rgba(216,207,192,.25)"),K.addColorStop(1,"rgba(216,207,192,0)"),P.fillStyle=K,P.fillRect(ct,at,2+Z%4,J)}let k=[[.02,0],[.55,.008],[.71,.06],[.86,.22],[.96,.38],[1,.6],[.98,.64],[.9,.76],[.77,.85],[.71,.88],[.74,.9],[.72,.92],[.61,.92],[.61,.86],[.64,.78]];ee(Ce(A,k.map(([Z,ct])=>[Z*S,ct*x]),B,18),.08);for(let Z of[.49,.53,.73]){let ct=k.findIndex(([,H])=>H>=Z),[at,J]=k[ct-1],[K,tt]=k[ct],Q=(at+(K-at)*(Z-J)/(tt-J))*S;Ce(A,[[Q,Z*x-.004],[Q+.0022,Z*x],[Q,Z*x+.005]],B,18)}let j=e("lid"+_[M],A,0,.902*x);h.push(j);let z=Ce(j,[[.001,-.016*x],[.56*S,-.016*x],[.58*S,-.003*x],[.77*S,0],[.85*S,.014*x],[.8*S,.046*x],[.6*S,.082*x],[.22*S,.09*x],[.001,.09*x]],R,18),T=z.geometry.attributes.position;for(let Z=0;Z<T.count;Z++){let ct=T.getX(Z),at=T.getY(Z),J=T.getZ(Z);[1,8,14].includes(Z%19)&&Math.hypot(ct,J)>.76*S&&T.setXYZ(Z,ct*.96,at-.009,J*.96)}if(z.geometry.computeVertexNormals(),At(j,.17*S,.13*S,.056*x,R,0,.108*x,0,24),M===0){let Z=new $e({color:"#1c0d07",roughness:.08,clearcoat:.55,clearcoatRoughness:.05,ior:1.45});At(A,.64*S,.64*S,.022*x,Z,0,.76*x,0,32);let ct=wt("#242220","stone",{flatShading:!0,normalScale:.7}),at=At(A,.028,.032,.11,ct,-.03,.775*x,.02,7);at.rotation.z=1.42,at.rotation.y=.45;let J=new $e({color:"#a62014",roughness:.26,clearcoat:.5});fe(A,[[.03,.778*x,-.02],[.055,.782*x,.015],[.075,.776*x,.045]],.008,J,8,6),fe(A,[[-.04,.777*x,-.05],[-.015,.781*x,-.075],[.015,.776*x,-.082]],.007,J,8,6)}else if(M===1){let Z=se((at,J)=>{at.fillStyle="#86180d",at.fillRect(0,0,J,J);for(let K=0;K<9;K++)at.strokeStyle=K%2?"rgba(175,38,16,.38)":"rgba(95,12,6,.36)",at.lineWidth=14,at.beginPath(),at.arc(J/2,J/2,16+K*24,0,Ot),at.stroke()},256),ct=new $e({map:Z,roughness:.18,clearcoat:.55,clearcoatRoughness:.12});At(A,.64*S,.64*S,.022*x,ct,0,.76*x,0,32)}else{let Z=se((at,J)=>{at.fillStyle="#8c592a",at.fillRect(0,0,J,J);for(let K=0;K<420;K++){let tt=K*137%251/251*J,Q=K*293%251/251*J;at.fillStyle=K%3?"rgba(168,116,58,.45)":"rgba(96,54,22,.42)",at.beginPath(),at.arc(tt,Q,2+K%5,0,Ot),at.fill()}},256),ct=wt(xt("#ffffff",{map:Z}),"concrete",{normalScale:.55});At(A,.64*S,.64*S,.022*x,ct,0,.76*x,0,32)}if(M===0){v=e("cloth",j);let Z=[],ct=[],at=[],J=48,K=7;for(let Q=0;Q<K;Q++){let H=Q/(K-1);for(let nt=0;nt<J;nt++){let st=nt*Ot/J,E=.023*Math.cos(st*10)+.011*Math.sin(st*16),w=[.001,.18,.23,.6,.8,.87,.895][Q],W=[.075,.075,.06,.052,.032,.012,0][Q],O=Q===K-1?.018*x-.05+.003*Math.sin(6*st):W*x+.002,b=S*(w+(Q===K-1?.35*E:0));if(Z.push(b*Math.sin(st),O,b*Math.cos(st)),at.push(nt/J,H),Q){let C=Q*J+nt,X=Q*J+(nt+1)%J;ct.push(C-J,C,X,X,X-J,C-J)}}}let tt=new be;tt.setAttribute("uv",new Xt(at,2)),tt.setAttribute("position",new Xt(Z,3)),f=tt.attributes.position,g=f.array.slice(),tt.setIndex(ct),tt.computeVertexNormals(),_e(v,tt,wt(xt("#d9cfb4",{side:ye,flatShading:!1}),"canvas",{normalScale:.35})),le(v,S*.858,.0095,p,0,-.016,0,40,10).rotation.x=Math.PI/2,te(v,.017,.014,.015,p,.078,-.016,.206,8,6);for(let Q of[-1,1])fe(v,[[.078,-.016,.202],[.078+Q*.046,.01,.218],[.076+Q*.058,-.024,.222],[.078,-.018,.208],[.082+Q*.028,-.096,.234],[.086+Q*.038,-.178,.244]],.0085,p,16,8)}}let y=h.map(M=>M.position.y);return n(2,(M,x,S,L)=>{h.forEach((A,B)=>{let R=[.27,.16,.06][B],P=[.64,.71,.78][B],N=Ve(lt(x,R,R+.13))*(1-Fs(lt(x,R+.13,P))),k=Jt(lt(x,P,P+.078)),j=Jt(lt(x,P+.078,P+.132));A.position.y=y[B]+[.18,.13,.09][B]*N+.012*k+.004*j,A.rotation.x=.2*N*Ge(x+B*.21,2.4)+.035*k,A.rotation.z=.13*N*Ge(x+B*.31,3.2)-.02*j-.015*Jt(lt(x,R-.045,R));let z=.04*Jt(lt(x,P,P+.04));A.scale.set(1+z/2,1-z,1+z/2)});let D=v.children[0].geometry.attributes.uv;for(let A=0;A<f.count;A++){let B=Math.max(0,2*D.getY(A)-1),R=L*.006*B*Ge(M,.2)*Math.cos(D.getX(A)*Ot);f.setX(A,g[3*A]+R)}f.needsUpdate=!0})}function xd(r={}){let{stage:t,part:e,finish:n}=xe("darai",r),i=e("basin"),s=e("rim",i),a=e("dustPuffs",t);r.proportions==="metric"&&t.scale.set(.4/.412,1,.4/.412);let o=se((y,M)=>{let x=M,S=M;y.fillStyle="#bd3128",y.fillRect(0,0,x,S);let L=y.createLinearGradient(0,0,0,S);L.addColorStop(0,"rgba(92,48,36,.38)"),L.addColorStop(.24,"rgba(189,49,40,0)"),L.addColorStop(.45,"rgba(220,165,140,.14)"),L.addColorStop(.6,"rgba(189,49,40,0)"),L.addColorStop(1,"rgba(107,90,67,.35)"),y.fillStyle=L,y.fillRect(0,0,x,S);let D=A=>A-Math.floor(A);for(let A=0;A<2200;A++){let B=D(Math.sin(A*17.7)*43873)*x,R=D(Math.sin(A*7.3+.2)*6313),P=Math.sin(B/x*Ot*4)*.003*S+Math.cos(B/x*Ot*9)*.002*S,N=S*.25+P+(R-.5)*S*.018;Math.sin(B*.04)+R<-.35||(y.fillStyle=A%4?"rgba(218,184,168,.36)":"rgba(235,208,194,.52)",y.fillRect(B,N,1.5+A%2,1.5+A%2))}for(let A=0;A<360;A++){let B=D(Math.sin(A*31.1)*19381)*x,R=(.1+.86*D(Math.sin(A*13.7)*8219))*S,P=10+D(Math.sin(A*5.9)*4311)*44,N=D(Math.sin(A*23.3)*9913)*Ot;y.strokeStyle=A%3?"rgba(232,188,168,.28)":"rgba(155,48,38,.22)",y.lineWidth=.8+A%2*.5,y.beginPath(),y.moveTo(B,R),y.lineTo(B+Math.cos(N)*P,R+Math.sin(N)*P*.5),y.stroke()}},1024),l=wt(xt("#ffffff",{map:o,side:ye,flatShading:!1}),"rubber",{age:.5,fade:.18,normalScale:.16}),c=wt(xt("#bf332a",{side:ye,flatShading:!1}),"rubber",{age:.4,fade:.18,normalScale:.18});function h(y,M=!1){let x=y.geometry.attributes.position;for(let S=0;S<x.count;S++){let L=x.getX(S),D=x.getY(S),A=x.getZ(S),B=Math.atan2(L,A),R=Math.pow(Math.max(0,D)/.3,2),P=R*(.01*Math.cos(3*B+.65)+.007*Math.sin(5*B)),N=L*(1+P),k=D+R*(.0045*Math.sin(B*3)+.0025*Math.cos(B*5)),j=A*(1+P),z=Math.exp(-Math.pow(B-2.4,2)/.09)*R*.018;if(k-=z,M){let T=Math.hypot(L,A);S%11>=2&&S%11<=5&&(N+=.004*Math.cos(16*B)*Math.sin(B),j+=.004*Math.cos(16*B)*Math.cos(B));let Z=Math.exp(-((B-.62)**2/.025+(D-.095)**2/.0012))*(T>.28?1:0);N-=Math.sin(B)*Z*.014,j-=Math.cos(B)*Z*.014}x.setXYZ(S,N,k,j)}y.geometry.computeVertexNormals(),ee(y,.08)}h(Ce(i,[[.001,0],[.264,0],[.282,.009],[.293,.035],[.373,.265],[.389,.285],[.367,.28],[.352,.251],[.275,.047],[.26,.027],[.001,.026]],l,48),!0),h(Ce(s,[[.369,.27],[.391,.265],[.412,.277],[.412,.301],[.394,.31],[.372,.306],[.364,.288],[.368,.276]],c,48),!1);for(let y of[.252,.165]){let M=le(i,y,.0055,c,0,.003,0,48,8);M.rotation.x=Math.PI/2}for(let y=0;y<8;y++){let M=y*Ot/8;Et(i,[.03*Math.sin(M),.002,.03*Math.cos(M)],[.25*Math.sin(M),.002,.25*Math.cos(M)],.004,c,6)}At(i,.022,.024,.005,c,0,.002,0,16);let u=[];for(let y=0;y<4;y++){let M=Ie(a,"dust"+y,0,.027),x=xt("#bdac8e",{transparent:!0,depthWrite:!1});for(let[S,L,D,A]of[[0,0,0,.095],[.04,.02,.02,.065],[-.035,.015,-.02,.06]])te(M,A,A*.58,A*.8,x,S,L,D,10,6);u.push([M,x])}i.updateMatrixWorld(!0);let d=[];i.traverse(y=>{if(!y.isMesh)return;let M=y.geometry.attributes.position;for(let x=0;x<M.count;x++)d.push(new F().fromBufferAttribute(M,x).applyMatrix4(y.matrixWorld))});let m=Math.min(...d.map(y=>y.y)),_=new F(0,1,0),p=new F(0,0,1),v=new bn,f=new bn,g=new F;return n(2.5,(y,M)=>{let x=lt(M,.19,.8),S=1.2*kt(lt(M,.07,.23))*(1-x)-.07*Jt(lt(M,0,.07)),L=Ot*5*Fs(x);v.setFromAxisAngle(_,L),f.setFromAxisAngle(p,S),i.quaternion.copy(v).multiply(f).multiply(v.invert());let D=.1*Jt(lt(M,.8,.832));if(i.scale.set(1+D/2,1-D,1+D/2),S||D){g.copy(_).applyQuaternion(v.copy(i.quaternion).invert()).multiply(i.scale);let A=1/0;for(let B of d)A=Math.min(A,g.dot(B));i.position.y=m-A}u.forEach(([A,B],R)=>{let P=lt(M,.8+R*.008,.925+R*.008);if(A.visible=P>0&&P<1,B.opacity=A.visible?.6*(1-P):0,!A.visible)return;let N=R*Ot/4+.3;A.position.set((.32+.16*P)*Math.sin(N),.027+.06*P,(.32+.16*P)*Math.cos(N)),A.scale.setScalar(.5+P)})})}function Md(r={}){let{stage:t,parts:e,part:n,finish:i}=xe("crt-tv",r),s=wt("#966443","veneer",{age:.62,fade:.16,flatShading:!0,normalScale:.24});for(let J of[s.map,s.normalMap,s.bumpMap,s.roughnessMap])J.center.set(.5,.5),J.rotation=Math.PI/2,J.repeat.set(3,3);let a=wt("#aa967b","enamel",{metalness:.36,normalScale:.28}),o=wt("#3d3a31","bakelite",{normalScale:.25}),l=wt("#bbb7aa","zinc",{metalness:.7,normalScale:.25}),c=wt("#7d7a72","zinc",{metalness:.62,normalScale:.28}),h=n("cabinet");r.proportions!=="metric"&&(h.scale.y=1.145),ee(Rt(h,.7,.53,.478,.016,s,0,.44,-.012,3),.06),Rt(h,.55,.36,.014,.004,"#6d523c",0,.438,-.255,2);for(let J=0;J<14;J++)ne(h,.012,.072,.004,"#3e362c",(J-6.5)*.029,.531,-.263);for(let J of[-.035,.035])At(h,.005,.005,.008,l,J,.31,-.264,8).rotation.x=Math.PI/2;At(h,.012,.012,.014,o,-.16,.3,-.264,10).rotation.x=Math.PI/2;let u=n("internals",h,0,.44,-.02),d=At(u,.045,.165,.22,xt("#3b3e42",{roughness:.45}),-.077,0,-.06,24);d.rotation.x=Math.PI/2;let m=At(u,.055,.065,.065,xt("#9e542a",{metalness:.45,roughness:.38}),-.077,0,-.15,20);m.rotation.x=Math.PI/2,Rt(u,.38,.012,.22,.003,xt("#346b46",{roughness:.55}),.02,-.14,-.04,1);for(let[J,K,tt]of[[.12,-.08,.06],[.06,-.02,.045],[.16,.02,.055]])At(u,.016,.016,tt,l,J,-.14+tt/2,K,12);At(u,.045,.022,.03,xt("#262420",{roughness:.85}),.246,-.11,.2,18).rotation.x=Math.PI/2;let _=e.legs=[];for(let J of[-1,1])for(let K of[-1,1]){let tt=Ie(h,"leg"+_.length,J*.256,.191,K*.17);Et(tt,[0,0,0],[J*.038,-.172,K*.027],.034,s,14,.021),Et(tt,[J*.033,-.152,K*.023],[J*.04,-.19,K*.029],.024,o,14,.021),_.push(tt)}let p=n("screen",h,-.077,.445,.247);Rt(h,.516,.442,.024,.008,a,-.077,.445,.232,2),Rt(h,.472,.396,.02,.008,xt("#786954",{roughness:.52}),-.077,.445,.236,2);let v=[],f=[],g=[[.257,.222,.002],[.244,.208,.014],[.232,.192,.021],[.226,.186,.024]],y=48;for(let J=0;J<g.length;J++){let[K,tt,Q]=g[J];for(let H=0;H<y;H++){let nt=H*Ot/y,st=Math.cos(nt),E=Math.sin(nt);if(v.push(K*Math.sign(st)*Math.pow(Math.abs(st),.31),tt*Math.sign(E)*Math.pow(Math.abs(E),.31),Q),J){let w=(J-1)*y+H,W=(J-1)*y+(H+1)%y;f.push(w,W,W+y,w,W+y,w+y)}}}let M=new be;M.setAttribute("position",new Xt(v,3)),M.setIndex(f),M.computeVertexNormals(),_e(p,M,xt("#93836b",{side:ye,metalness:.18,roughness:.52}),0,0,-.01);let x=se(()=>{},64);x.magFilter=Dn,x.minFilter=Mn,x.wrapT=wn;let S=x.image.getContext("2d"),L=S.createImageData(64,64),D="",A=new $e({color:"#cbfff0",map:x,emissive:"#7cdcd0",emissiveMap:x,emissiveIntensity:.52,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.06,ior:1.52,envMapIntensity:1.6}),B=[],R=[],P=[],N=48;for(let J=0;J<6;J++){let K=[.001,.32,.58,.78,.92,1][J];for(let tt=0;tt<N;tt++){let Q=Ot*tt/N,H=Math.cos(Q),nt=Math.sin(Q),st=Math.sign(H)*Math.pow(Math.abs(H),.4)*K,E=Math.sign(nt)*Math.pow(Math.abs(nt),.4)*K;if(B.push(st*.231,E*.19,.01+.032*(1-K*K)),R.push((st+1)/2,(E+1)/2),J){let w=(J-1)*N+tt,W=(J-1)*N+(tt+1)%N;P.push(w,w+N,W+N,w,W+N,W)}}}let k=new be;k.setAttribute("position",new Xt(B,3)),k.setAttribute("uv",new Xt(R,2)),k.setIndex(P),k.computeVertexNormals(),_e(p,k,A),Rt(h,.118,.436,.022,.005,a,.245,.446,.232,2);let j=[];for(let[J,K]of[["A",.596],["B",.503]]){let tt=n("dial"+J,h,.246,K,.247);At(tt,.041,.044,.022,o,0,0,0,24).rotation.x=Math.PI/2,At(tt,.035,.037,.02,"#bdb096",0,0,.015,24).rotation.x=Math.PI/2,Rt(tt,.013,.054,.014,.003,"#7a6b5b",0,0,.028,2).rotation.z=-.55,j.push(tt)}for(let J of[.596,.503])for(let K=0;K<11;K++){let tt=(K/10*1.55-.775)*Math.PI,Q=ne(h,.0025,.0075,.002,"#4e4334",.246+.046*Math.sin(tt),J+.046*Math.cos(tt),.245);Q.rotation.z=-tt}let z=n("buttons",h,.244,.421,.249);Rt(z,.094,.025,.008,.002,o,0,0,-.004,1);for(let J=0;J<4;J++)Rt(z,.017,.019,.015,.003,"#dfd3b8",(J-1.5)*.022,0,.002,2);Rt(h,.098,.124,.01,.003,o,.246,.332,.249,2);for(let J=0;J<9;J++)ne(h,.094,.0042,.014,"#8c7f69",.246,.276+J*.014,.255);for(let J=0;J<4;J++){let K=J%2?.294:.197,tt=J<2?.642:.454;At(h,.0045,.0045,.006,l,K,tt,.246,10).rotation.x=Math.PI/2}let T=At(h,.048,.068,.034,c,0,.718,-.015,4);T.rotation.y=Math.PI/4,T.scale.set(1.45,1,1),Rt(h,.128,.01,.092,.003,c,0,.704,-.015,2);for(let J of[-.052,.052])for(let K of[-.034,.034])At(h,.004,.004,.008,o,J,.711,K-.015,8);let Z=[];for(let[J,K]of[["L",-1],["R",1]]){let tt=n("antenna"+J,h,K*.032,.732,-.014),Q=Ie(tt,"middle",K*.052,.082,-.01),H=Ie(Q,"tip",K*.04,.064,-.008);Et(tt,[0,0,0],[K*.052,.082,-.01],.01,l,12,.008),Et(Q,[0,0,0],[K*.04,.064,-.008],.0065,l,12,.0052),Et(H,[0,0,0],[K*.032,.052,-.006],.004,l,10,.0032),te(H,.014,.014,.014,l,K*.032,.052,-.006,10,6),Z.push([tt,Q,H])}let ct=[];h.updateMatrixWorld(!0);for(let J of _){let K=J.children[1],tt=K.geometry.attributes.position;for(let Q=0;Q<tt.count;Q++)ct.push(new F().fromBufferAttribute(tt,Q).applyMatrix4(K.matrixWorld))}let at=Math.min(...ct.map(J=>J.y));return i(2,(J,K)=>{let Q=.1*Jt(lt(K,.12,.49))-.03*Jt(lt(K,.49,.65))+.01*Jt(lt(K,.65,.77))-.008*Jt(lt(K,0,.12)),H=Math.sin(Q),nt=Math.cos(Q),st=Q>=0?-.294:.294;h.rotation.z=Q,h.position.x=st*(1-nt)+at*H,h.position.y=at-Math.min(...ct.map(b=>b.y*nt+b.x*H)),Z.forEach((b,C)=>b.forEach((X,G)=>{let Y=lt(K,.13+G*.04,.79+G*.04);X.rotation.z=(C?1:-1)*[.1,.18,.28][G]*Math.sin(5*Math.PI*Y)*Math.exp(-3*Y)*(1-kt(Y))})),j[0].rotation.z=.487*Ve(lt(K,.515,.535))*(1-kt(lt(K,.75,.92)));let E=K>=.52&&K<.72,w=K>=.49&&K<.52;A.color.set(E?"#ffffff":"#cbfff0"),A.emissive.set(E?"#ffffff":"#7cdcd0"),x.offset.y=K>=.12&&K<.49?2*lt(K,.12,.49):0;let W=Math.floor((J+(K?K*2:0))*12),O=E?"bars":w?"flash":"n"+W;if(O!==D){if(D=O,w)S.fillStyle="#f8fff3",S.fillRect(0,0,64,64);else if(E)["#bfbfbf","#bfbf00","#00bfbf","#00bf00","#bf00bf","#bf0000","#0000bf"].forEach((b,C)=>{S.fillStyle=b,S.fillRect(C*64/7,0,10,64)});else{let b=(W+1)*97321;for(let C=0;C<4096;C++){b=Math.imul(b,1664525)+1013904223>>>0;let X=(b>>>24)/255,G=C%64,Y=Math.floor(C/64),$=1-.28*((G/32-1)**2+(Y/32-1)**2),I=(.92+.08*Math.sin((Y+W*(K?9:1))*.22))*$;L.data.set([(20+X*62)*I,(108+X*122)*I,(102+X*114)*I,255],C*4)}S.putImageData(L,0,0)}x.needsUpdate=!0}})}function bd(r={}){let{stage:t,part:e,finish:n}=xe("rice-cooker",r),i=e("body"),s="#e2cc98",a=wt(s,"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),o=wt("#7d744b","bakelite",{normalScale:.22}),l=wt("#a49b89","zinc",{metalness:.58,normalScale:.28}),c=wt("#936444","iron",{metalness:.3,normalScale:.45});r.proportions!=="metric"&&(i.scale.y=1.18);for(let T of[-.09,.09])for(let Z of[-.07,.07])At(i,.02,.015,.022,o,T,.011,Z,14);ee(Ce(i,[[.001,.018],[.131,.018],[.149,.03],[.155,.052],[.156,.177],[.15,.19],[.142,.194]],a,18),.05);let h=se((T,Z)=>{T.fillStyle="#8d887a",T.fillRect(0,0,Z,Z),T.strokeStyle="rgba(235,230,215,.48)",T.lineWidth=3;for(let ct of[Z*.28,Z*.46,Z*.64])T.beginPath(),T.moveTo(Z*.18,ct),T.lineTo(Z*.36,ct),T.stroke(),T.beginPath(),T.moveTo(Z*.68,ct),T.lineTo(Z*.86,ct),T.stroke()},256),u=xt("#ffffff",{map:h,metalness:.46,roughness:.44,side:ye});Ce(i,[[.143,.193],[.138,.19],[.129,.169],[.116,.057],[.089,.043],[.001,.043]],u,40);let d=se((T,Z)=>{T.fillStyle="#f6f3e8",T.fillRect(0,0,Z,Z);for(let ct=0;ct<2200;ct++){let at=ct*173%509/509*Z,J=ct*311%509/509*Z,K=ct%12*Ot/12;T.save(),T.translate(at,J),T.rotate(K),T.fillStyle=ct%3?"rgba(255,255,252,.85)":"rgba(222,216,198,.62)",T.beginPath(),T.ellipse(0,0,5.2,2.5,0,0,Ot),T.fill(),T.restore()}},512),m=new $e({map:d,bumpMap:d,bumpScale:.0028,roughness:.28,clearcoat:.55,clearcoatRoughness:.2}),_=e("riceMound",i,0,.124,0),p=te(_,.252,.11,.252,m,0,0,0,28,14),v=p.geometry.attributes.position;for(let T=0;T<v.count;T++){let Z=v.getX(T),ct=v.getY(T),at=v.getZ(T);ct>0&&v.setY(T,ct+.004*Math.sin(Z*55)*Math.cos(at*55))}p.geometry.computeVertexNormals();let f=e("flowerBand",i),g=se((T,Z)=>{let ct=Z,at=Z;T.fillStyle=s,T.fillRect(0,0,ct,at),T.fillStyle="#78794e",T.fillRect(0,at*.07,ct,at*.028),T.fillRect(0,at*.9,ct,at*.028),T.strokeStyle="#828152",T.lineWidth=7,T.beginPath(),T.moveTo(0,at*.62),T.bezierCurveTo(ct*.28,at*.74,ct*.54,at*.48,ct,at*.62),T.stroke();let J=.1*i.scale.y*4/(Ot*.1572),K=(tt,Q,H,nt)=>{T.save(),T.translate(tt,Q),T.scale(J,1),T.fillStyle="#7d804c",T.beginPath(),T.ellipse(H*.95*nt,H*.42,H*.24,H*.54,-.75*nt,0,Ot),T.fill(),T.beginPath(),T.ellipse(-H*.88*nt,H*.3,H*.2,H*.46,.65*nt,0,Ot),T.fill(),T.fillStyle="#e0651c";for(let st=0;st<5;st++)T.save(),T.rotate(st*Ot/5),T.beginPath(),T.ellipse(0,-H*.5,H*.34,H*.43,0,0,Ot),T.fill(),T.restore();T.fillStyle="#dfd1a7",T.beginPath(),T.arc(0,0,H*.2,0,Ot),T.fill(),T.restore()};K(ct*.19,at*.5,at*.36,1),K(ct*.55,at*.55,at*.3,-1),K(ct*.83,at*.49,at*.22,1)},1024);g.wrapS=wn,g.repeat.x=4,g.offset.x=.12,Ce(f,[[.1566,.066],[.1572,.166]],wt(xt("#ffffff",{map:g}),"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),18);let y=e("lid",i,0,.188,-.144);Ce(y,[[.001,-.004],[.153,-.004],[.158,.004],[.154,.016],[.142,.035],[.108,.051],[.046,.058],[.001,.059]],a,18,0,0,.144),Ce(y,[[.152,-.008],[.158,-.006],[.159,.003],[.154,.009]],l,18,0,0,.144);let M=xt("#bcb7aa",{metalness:.7,roughness:.28});At(y,.13,.13,.005,M,0,-.004,.144,36),At(y,.014,.014,.008,M,0,-.007,.144,12),_e(y,new Li(.134,.0055,8,36),xt("#3a3832",{roughness:.68}),0,-.005,.144).rotation.x=Math.PI/2,Rt(y,.038,.018,.018,.003,l,0,-.002,0,2),At(i,.012,.012,.048,l,0,.188,-.152,12).rotation.z=Math.PI/2,Rt(y,.036,.024,.014,.003,o,0,.006,.297,2);let x=e("handle",i,0,.168,0),S=new mr,L=(T,Z)=>new F(T,Z,0),D=[L(-.188,0),L(-.153,.197),L(.153,.197),L(.188,0)],A=D[0];for(let T=1;T<=2;T++){let Z=D[T],ct=Z.clone().addScaledVector(D[T-1].clone().sub(Z).normalize(),.012),at=Z.clone().addScaledVector(D[T+1].clone().sub(Z).normalize(),.012);S.add(new Ki(A,ct)),S.add(new Dr(ct,Z,at)),A=at}S.add(new Ki(A,D[3])),_e(x,new ai(S,48,.012,10,!1),o);let B=wt("#885a3e","veneer",{age:.35,normalScale:.18});At(x,.017,.017,.148,B,0,.197,0,16).rotation.z=Math.PI/2;for(let T of[-1,1])Rt(i,.05,.06,.012,.003,l,T*.159,.159,0,2).rotation.y=Math.PI/2,At(x,.014,.014,.032,o,T*.176,0,0,16).rotation.z=Math.PI/2;let R=e("vent",y,.055,.05,.12);At(R,.026,.028,.007,c,0,.002,0,20),At(R,.02,.022,.025,l,0,.014,0,20);for(let T=0;T<8;T++){let Z=T*Ot/8,ct=ne(R,.0038,.014,.003,"#3e3b32",.0205*Math.sin(Z),.014,.0205*Math.cos(Z));ct.rotation.y=Z}let P=e("button",i,0,.056,.153);Rt(P,.08,.085,.016,.006,o,0,0,0,2),Rt(P,.04,.018,.018,.004,"#e6d7ae",0,-.014,.01,2);let N=e("lamp",P,0,.014,.01),k=new $e({color:"#fa8f3b",emissive:"#f47418",emissiveIntensity:.75,roughness:.18,clearcoat:.55});Rt(N,.026,.012,.006,.002,k,0,0,0,2);let j=e("steam",R),z=[];for(let T=0;T<10;T++){let Z=Ie(j,"wisp"+T),ct=xt("#fff5dc",{transparent:!0,depthWrite:!1});te(Z,.031,.042,.03,ct,0,0,0,10,6),z.push([Z,ct])}return n(2,(T,Z,ct,at)=>{let J=kt(lt(Z,.05,.16))*(1-kt(lt(Z,.46,.5)));y.position.y=.188+.004*J*Math.abs(Ge(Z,22));let K=Ve(lt(Z,.53,.6)),tt=lt(Z,.6,.82);y.rotation.x=-.52*K*Math.max(0,on(tt,1.3,4))*(1-kt(tt));let Q=lt(Z,.82,.95);x.rotation.x=.12*J*Ge(Z,16)-.5*kt(lt(Z,.5,.55))*on(Q,3,5)*(1-kt(Q)),k.emissiveIntensity=.75+.34*J*Ge(Z*2,2),z.forEach(([H,nt],st)=>{let E=ct&&Z>=.46&&Z<.9,w=E?lt(Z,.46+st*.009,.8+st*.009):(T*.45+st/3)%1,W=at;if(H.visible=w>0&&w<1&&(E||st<3&&W>0),nt.opacity=H.visible?(E?.45:.23*W)*Math.sin(Math.PI*w)*(1-.5*w):0,!H.visible)return;let O=(1+.3*Math.sin(st*2.4))*(E?1:.48);H.position.set(.03*w*Math.sin(w*7+st),.027+w*(E?.23:.082),.03*w*Math.cos(w*5+st)),H.scale.setScalar(O*(.6+1.6*w))})})}function Sd(r={}){let{stage:t,parts:e,part:n,finish:i}=xe("stand-fan",r),s=wt("#8dbda2","enamel",{age:.48,fade:.18,flatShading:!0,metalness:.3,normalScale:.26}),a=wt("#e2d6b3","bakelite",{normalScale:.22}),o=wt("#b6b0a3","zinc",{metalness:.65,normalScale:.28}),l=wt("#4d4941","rubber",{normalScale:.35}),c=wt("#8c6b43","iron",{metalness:.48,normalScale:.3}),h=r.proportions!=="metric",u=n("base");ee(Ce(u,[[.001,.008],[.17,.008],[.19,.018],[.194,.034],[.186,.058],[.15,.08],[.052,.094],[.001,.095]],s,18),.07),Ce(u,[[.172,.006],[.188,.014],[.191,.021]],l,18),At(u,.155,.155,.006,xt("#36332d",{metalness:.55,roughness:.6}),0,.005,0,32),At(u,.016,.016,.01,o,0,.003,0,6);for(let T of[.7,2.4,4,5.5])At(u,.018,.016,.01,l,.152*Math.cos(T),.005,.152*Math.sin(T),10);let d=e.keys=[],m=Rt(u,.17,.026,.064,.003,"#6d7e70",0,.073,.107,2);m.rotation.x=.26;for(let T=0;T<4;T++){let Z=Ie(u,"key"+T,(T-1.5)*.04,.088,.107);Rt(Z,.034,.016,.05,.003,T===0?"#d5c59c":a,0,0,0,2),Z.rotation.x=.26,d.push(Z)}if(h)for(let T of u.children)T.isMesh?(T.scale.x*=1.22,T.scale.z*=1.22,T.scale.y*=1.18,T.position.y*=1.18):(T.position.x*=1.18,T.position.z*=1.18,T.position.y*=1.18);let _=n("pole",u,0,h?.104:.088,-.036);At(_,.038,.054,.058,s,0,.028,0,28),At(_,.031,.035,.235,a,0,.158,0,28),At(_,.039,.04,.048,s,0,.268,0,24),le(_,.039,.0035,s,0,.29,0,24,8).rotation.x=Math.PI/2,le(_,.04,.0035,s,0,.246,0,24,8).rotation.x=Math.PI/2;let p=h?.472:.8,v=.28,f=p+.018,g=f-v;At(_,h?.023:.02,h?.025:.021,g,o,0,v+g/2,0,24);let y=n("head",_,0,p,0);h&&y.scale.setScalar(1.4);let M=n("tilt",y,0,.09,0),x=n("motor",M),S=Ce(x,[[.001,-.1],[.064,-.1],[.073,-.092],[.073,-.002],[.066,.025],[.044,.042],[.001,.044]],s,18);S.rotation.x=Math.PI/2,At(x,.038,.038,.04,xt("#93542d",{metalness:.45,roughness:.45}),0,0,-.058,18).rotation.x=Math.PI/2,At(x,.008,.008,.042,o,0,0,.048,12).rotation.x=Math.PI/2,At(x,.02,.02,.012,xt("#b4995f",{metalness:.6}),0,0,.04,16).rotation.x=Math.PI/2,At(x,.011,.011,.012,o,0,.066,-.06,14),At(x,.018,.014,.024,a,0,.08,-.06,16);for(let T=0;T<6;T++){let Z=T*Ot/6;ne(x,.0028,.02,.0028,a,.0155*Math.sin(Z),.08,-.06+.0155*Math.cos(Z)).rotation.y=Z}for(let T=0;T<8;T++){let Z=(T-3.5)*.32,ct=ne(x,.0045,.018,.0025,"#485749",.056*Math.sin(Z),.056*Math.cos(Z),.016);ct.rotation.z=-Z,ct.rotateX(-.38)}for(let T=0;T<10;T++){let Z=T*Ot/10,ct=ne(x,.0042,.018,.002,"#485749",.052*Math.sin(Z),.052*Math.cos(Z),-.101);ct.rotation.z=-Z,ct.rotateX(.4)}let L=n("blades",M,0,0,.058),D=new $e({color:"#e3d5a4",transparent:!0,opacity:.72,roughness:.2,clearcoat:.52,clearcoatRoughness:.16,side:ye,depthWrite:!1});for(let T=0;T<3;T++){let Z=Ie(L,"blade"+T);Z.rotation.z=T*Ot/3;let ct=new He;ct.moveTo(.011,.016),ct.bezierCurveTo(.022,.078,.066,.168,.01,.176),ct.bezierCurveTo(-.05,.188,-.108,.138,-.098,.104),ct.bezierCurveTo(-.082,.068,-.028,.062,-.012,.014),ct.closePath();let at=new Xe(ct,{depth:.0035,bevelEnabled:!0,bevelThickness:.001,bevelSize:.001,bevelSegments:2,curveSegments:14});_e(Z,at,D).rotation.y=.22}let A=xt("#e3d5a4",{transparent:!0,opacity:.25,depthWrite:!1,side:ye});_e(M,new pr(.183,32),A,0,0,.086);let B=n("guard",M,0,0,.066);for(let[T,Z]of[[.198,0],[.17,.042],[.102,.06],[.184,-.028]])le(B,T,.0023,o,0,0,Z,48,8);for(let T=0;T<14;T++){let Z=T*Ot/14,ct=(at,J)=>[at*Math.sin(Z),at*Math.cos(Z),J];for(let[at,J,K,tt]of[[.05,.064,.17,.042],[.17,.042,.198,0],[.198,0,.184,-.028],[.184,-.028,.058,-.046]])Et(B,ct(at,J),ct(K,tt),.0028,o,6)}Ce(B,[[.001,.074],[.038,.073],[.044,.067],[.042,.055],[.001,.053]],s,36).rotation.x=Math.PI/2,le(B,.041,.0021,o,0,0,.071,32,8);for(let T of[0,Math.PI/2,Math.PI,1.5*Math.PI]){let Z=Rt(B,.0085,.013,.014,.0018,o,.198*Math.sin(T),.198*Math.cos(T),-.001,1);Z.rotation.z=-T,At(B,.0032,.0032,.004,a,.201*Math.sin(T),.201*Math.cos(T),.004,8).rotation.x=Math.PI/2}let R=Ie(y,"tiltBracket");At(R,.028,.03,.04,a,0,.002,0,20),le(R,.029,.003,o,0,-.016,0,20,8).rotation.x=Math.PI/2;for(let T of[-1,1]){fe(R,[[0,.01,0],[T*.044,.014,0],[T*.08,.038,0],[T*.092,.09,0]],.009,a,16,10);let Z=At(x,.017,.017,.038,a,T*.08,0,0,16);Z.rotation.z=Math.PI/2;let ct=At(x,.011,.011,.012,c,T*.1,0,0,12);ct.rotation.z=Math.PI/2}let P=d[2].position.y;M.rotation.x=-.14;let N=0,k=0,j=0,z=0;return i(2,(T,Z,ct)=>{let at=Ve(lt(Z,.18,.3))*(1-kt(lt(Z,.76,.95)));d[2].position.y=P-.009*kt(lt(Z,.1,.18))*(1-kt(lt(Z,.74,.85)));let J=Jt(lt(Z,.3,.48)),K=Jt(lt(Z,.48,.62)),tt=.08*(Jt(lt(Z,.48,.52))+Jt(lt(Z,.62,.66)));u.position.set(0,.05*J+.025*K,-.02*at),u.scale.set(1+tt/2,1-tt,1+tt/2),y.rotation.y=.611*Ge(T,.117)+(ct?N-.611*Ge(j,.117):0),M.rotation.x=-.14+.19*J+.1*K;let Q=kt(lt(Z,.18,.88));L.rotation.z=ct?k-Ot*(4*(T-j)+7*Q):z-Ot*4*T,D.opacity=.72-.37*at,A.opacity=.25+.2*at},T=>{N=y.rotation.y,k=L.rotation.z,j=T,z=k+Ot*4*T-Ot*7})}var Qi={cream:14207400,creamLight:14997172,grey:10133667,greyDark:7304567,blue:5219289,blueDark:3834548,wear:14270322,recess:3485478},Vh=["#fbf9f2","#f6f2e6","#f1ecdc","#fdfcf8","#e9dfc4"],Hn=.4,ln=.32,Fe={foot:.04,bandB:.055,lowerTop:.2,bandM:.218,upperTop:.56,rimTop:.578},Td=.12;function Pm(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ci={out:r=>1-(1-r)**3,inOut:r=>r<.5?4*r**3:1-(-2*r+2)**3/2,back:r=>1+(2.2+1)*(r-1)**3+2.2*(r-1)**2},Im=r=>Math.min(1,Math.max(0,r)),On=(r,t,e)=>Im((r-t)/(e-t));function Lm(r=.0055,t=.0024,e=.0026){let n=new be,i=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],s=[],a=[];for(let[o,l,c]of i){s.push(o*r,l*t,c*e);let h=new F(o/r,l/t,c/e).normalize();a.push(h.x,h.y,h.z)}return n.setAttribute("position",new Xt(s,3)),n.setAttribute("normal",new Xt(a,3)),n.setIndex([0,2,4,0,4,3,0,3,5,0,5,2,1,4,2,1,3,4,1,5,3,1,2,5]),n}function Ed(r={}){let t=Pm(r.seed??7),e=[],n=(U,rt={})=>{let ht=new An({color:U,flatShading:!0,roughness:.82,...rt});return e.push(ht),ht},i={cream:n(Qi.cream,{vertexColors:!0}),lid:n(Qi.creamLight,{vertexColors:!0}),grey:n(Qi.grey,{metalness:.45,roughness:.5}),greyDark:n(Qi.greyDark,{metalness:.4,roughness:.6}),blue:n(Qi.blue,{roughness:.55}),blueDark:n(Qi.blueDark,{roughness:.7}),wear:n(Qi.wear,{roughness:.7}),recess:n(Qi.recess,{roughness:1}),grain:new An({color:16777215,roughness:.45,metalness:0,emissive:2761752,emissiveIntensity:.25})};e.push(i.grain);let s=U=>(e.push(U),U),a=(U,rt=.05)=>{let ht=U.attributes.position,Ct=ht.count,Bt=new Float32Array(Ct*3),mt=!U.index,It=new F,Zt=new F,Qt=new F,$t=new F;for(let Wt=0;Wt<Ct;Wt++){let Se=1-t()*rt;Bt.set([Se,Se,Se*.985],Wt*3)}if(mt){for(let Wt=0;Wt<Ct;Wt+=3)if(It.fromBufferAttribute(ht,Wt),Zt.fromBufferAttribute(ht,Wt+1),Qt.fromBufferAttribute(ht,Wt+2),$t.subVectors(Qt,Zt).cross(It.clone().sub(Zt)).normalize(),Math.abs($t.x)>.3&&Math.abs($t.z)>.3)for(let Se=0;Se<3;Se++){let ze=.55+t()*.45;Bt.set([1.02*ze+(1-ze),.95*ze+(1-ze)*.98,.66*ze+(1-ze)*.96],(Wt+Se)*3)}}return U.setAttribute("color",new Ln(Bt,3)),U},o=(U,rt,ht,Ct,Bt=0,mt=0,It=0,Zt)=>{let Qt=s(new Kn(U,rt,ht));Ct.vertexColors&&a(Qt);let $t=new oe(Qt,Ct);return $t.position.set(Bt,mt,It),(Zt||u).add($t),$t},l=(U,rt,ht,Ct,Bt,mt,It,Zt)=>{let Qt=new He,$t=U/2,Wt=ht/2;Qt.moveTo(-$t+Ct,-Wt),Qt.lineTo($t-Ct,-Wt),Qt.lineTo($t,-Wt+Ct),Qt.lineTo($t,Wt-Ct),Qt.lineTo($t-Ct,Wt),Qt.lineTo(-$t+Ct,Wt),Qt.lineTo(-$t,Wt-Ct),Qt.lineTo(-$t,-Wt+Ct),Qt.closePath();let Se=s(new Xe(Qt,{depth:rt,bevelEnabled:!1}));Se.rotateX(-Math.PI/2),Bt.vertexColors&&a(Se);let ze=new oe(Se,Bt);return ze.position.y=mt,ze.name=Zt||"",(It||u).add(ze),ze},c=(U,rt,ht,Ct,Bt=!0)=>{let mt=document.createElement("canvas");mt.width=U,mt.height=rt,ht(mt.getContext("2d"),U,rt);let It=new Jn(mt);return It.colorSpace=rn,Bt&&(It.magFilter=Dn),Ct&&(It.wrapS=It.wrapT=wn),e.push(It),It},h=(U,rt,ht,Ct,Bt,mt)=>{U.fillStyle=mt,U.fillRect(0,0,rt,ht);for(let It=0;It<Ct;It++){let Zt=t()*rt,Qt=t()*ht,$t=t()*Math.PI,Wt=Bt*(.8+t()*.4);U.save(),U.translate(Zt,Qt),U.rotate($t),U.fillStyle="rgba(80,70,50,.25)",U.beginPath(),U.ellipse(.6,.8,Wt,Wt*.45,0,0,7),U.fill(),U.fillStyle=Vh[Math.floor(t()*Vh.length)],U.beginPath(),U.ellipse(0,0,Wt,Wt*.45,0,0,7),U.fill(),U.fillStyle="rgba(255,255,255,.8)",U.beginPath(),U.ellipse(-Wt*.25,-Wt*.12,Wt*.35,Wt*.12,0,0,7),U.fill(),U.restore()}},u=new an;u.name="riceDispenser";let d=new an;d.name="body",u.add(d);let m={body:d};for(let[U,rt]of[[-1,-1],[1,-1],[-1,1],[1,1]])l(.062,Fe.foot,.062,.012,i.cream,0,d).position.set(U*(Hn/2-.05),0,rt*(ln/2-.05));l(Hn+.012,Fe.bandB-Fe.foot,ln+.012,.02,i.grey,Fe.foot,d,"bandBottom"),l(Hn,Fe.lowerTop-Fe.bandB,ln,.018,i.cream,Fe.bandB,d,"lowerShell"),l(Hn+.012,Fe.bandM-Fe.lowerTop,ln+.012,.02,i.grey,Fe.lowerTop,d,"bandMiddle"),l(Hn,Fe.upperTop-Fe.bandM,ln,.018,i.cream,Fe.bandM,d,"upperShell"),l(Hn+.016,Fe.rimTop-Fe.upperTop,ln+.016,.022,i.grey,Fe.upperTop,d,"rimTop");let _=s(new Wn(.0045,.0045,.004,6));_.rotateX(Math.PI/2);for(let[U,rt]of[[(Fe.bandB+Fe.foot)/2,.03],[(Fe.lowerTop+Fe.bandM)/2,.03],[(Fe.upperTop+Fe.rimTop)/2,.034]])for(let ht of[-1,1]){let Ct=new oe(_,i.greyDark);Ct.position.set(ht*(Hn/2-rt),U,ln/2+.008),d.add(Ct)}o(.31,.118,.004,i.recess,0,Fe.bandB+.0725,ln/2+.001,d);let p=new an;p.name="spout",p.position.set(0,Fe.lowerTop-.006,ln/2-.004),d.add(p),o(.07,.01,.034,i.grey,0,0,0,p),o(.05,.012,.03,i.greyDark,0,-.01,.002,p),o(.036,.003,.022,i.recess,0,-.0165,.004,p);for(let U of[Fe.bandB+.012,Fe.lowerTop-.014,Fe.bandM+.014,Fe.upperTop-.016])for(let rt of[-1,1]){let ht=o(.014+t()*.01,.008+t()*.008,.002,i.wear,rt*(Hn/2-.024-t()*.01),U,ln/2+.0012,d);ht.rotation.z=(t()-.5)*.8}o(Hn-.05,.002,ln-.05,i.recess,0,Fe.rimTop+.001,0,d);let v=c(128,128,(U,rt,ht)=>h(U,rt,ht,260,4.2,"#e6dfcb"),!0,!1);v.repeat.set(2.4,2);let f=new oe(s(new tn(Hn-.07,ln-.07)),n(16777215,{map:v,flatShading:!1}));f.rotation.x=-Math.PI/2,f.position.y=Fe.rimTop+.0025,d.add(f);let g=0,y=c(512,64,(U,rt,ht)=>{U.clearRect(0,0,rt,ht),U.fillStyle="#4fa3d9",U.fillRect(0,6,rt,4),U.fillRect(0,ht-10,rt,4);let Ct=(g+Hn/2)/Hn*rt;for(let Bt=0,mt=26;mt<rt;Bt++,mt+=64){if(Math.abs(mt-Ct)<40)continue;let It=Bt%2?9:13,Zt=ht/2;U.fillStyle="#4fa3d9";for(let Qt=0;Qt<5;Qt++){let $t=Qt/5*Math.PI*2-Math.PI/2;U.beginPath(),U.arc(mt+Math.cos($t)*It*.8,Zt+Math.sin($t)*It*.8,It*.55,0,7),U.fill()}U.fillStyle="#d8c9a8",U.beginPath(),U.arc(mt,Zt,It*.32,0,7),U.fill(),U.fillStyle="#6fb6e2",U.beginPath(),U.ellipse(mt+30,Zt+6,8,3.5,-.5,0,7),U.fill()}},!1,!1),M=n(16777215,{map:y,transparent:!0,flatShading:!1,roughness:.8}),x=.3,S=.06,L=new oe(s(new tn(Hn-.036,S)),M);L.position.set(0,x,ln/2+.0015),d.add(L);for(let U of[-1,1]){let rt=new oe(s(new tn(ln-.036,S)),M);rt.position.set(U*(Hn/2+.0015),x,0),rt.rotation.y=U*Math.PI/2,d.add(rt)}let D=.15,A=.03,B=.74,R=c(32,128,(U,rt,ht)=>h(U,rt,ht,150,4,"#d9d1bb"),!0,!1),P=new an;P.name="window",P.position.set(g,.335,ln/2),d.add(P);let N=new oe(s(new tn(A,D)),n(4934212,{flatShading:!1,roughness:.3}));N.position.z=.0015,P.add(N);let k=new oe(s(new tn(A,D)),n(16777215,{map:R,flatShading:!1}));k.position.z=.002,P.add(k);let j=new oe(s(new tn(.008,D*.9)),new Ji({color:16777215,transparent:!0,opacity:.22}));e.push(j.material),j.position.set(-.007,0,.0028),P.add(j);for(let[U,rt,ht,Ct]of[[.044,.008,0,.079],[.044,.008,0,-.079],[.007,.166,.0185,0],[.007,.166,-.0185,0]])o(U,rt,.008,i.grey,ht,Ct,.004,P);let z=U=>{k.scale.y=U,k.position.y=-D/2+D*U/2,R.repeat.set(1,U),R.offset.y=0};m.window=P;let T=new an;T.name="lever",T.position.set(0,.538,ln/2),d.add(T),l(.13,.006,.122,.012,i.blueDark,0,T).rotation.x=Math.PI/2,T.children.at(-1).position.set(0,-.049,0);let Z=new He;Z.moveTo(0,0),Z.lineTo(.042,-.01),Z.lineTo(.048,-.028),Z.lineTo(.048,-.07),Z.lineTo(.028,-.092),Z.lineTo(0,-.095),Z.closePath();let ct=s(new Xe(Z,{depth:.1,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}));ct.rotateY(-Math.PI/2),ct.translate(.05,-.002,.008),T.add(new oe(ct,i.blue)),m.lever=T;let at=new an;at.name="dial",at.position.set(Hn/2+.002,.43,.02),d.add(at);let J=new oe(s(new Wn(.036,.038,.006,12)),i.grey);J.rotation.z=Math.PI/2,at.add(J);let K=new an;K.position.x=.006,at.add(K);let tt=new oe(s(new Wn(.016,.018,.014,8)),i.blue);tt.rotation.z=Math.PI/2,K.add(tt),o(.008,.05,.012,i.blue,.006,0,0,K);for(let U=0;U<5;U++){let rt=-.9+U*.45;o(.002,.006,.003,i.greyDark,.004,Math.cos(rt)*.03,Math.sin(rt)*.03,at)}K.rotation.x=-.45,m.dial=at;let Q=new an;Q.name="lid",Q.position.set(0,Fe.rimTop,-ln/2+.01),d.add(Q);let H=l(.37,.024,.29,.02,i.lid,0,Q,"lidSlab");H.position.z=ln/2-.01;let nt=l(.33,.008,.25,.016,i.lid,.024,Q,"lidPanel");nt.position.z=ln/2-.01;let st=ln/2-.02;o(.012,.03,.022,i.lid,-.045,.045,st,Q),o(.012,.03,.022,i.lid,.045,.045,st,Q),o(.104,.014,.024,i.lid,0,.062,st,Q),o(.07,.01,.016,i.lid,0,.01,ln/2-.01+.15,Q),m.lid=Q;let E=new an;E.name="drawer",E.position.set(0,Fe.bandB+.012,Td),d.add(E);let w=.29,W=.105,O=.27,b=.012,C=ln/2-O/2,X=w-2*b-.004,G=O-2*b-.004;o(w,b,O,i.cream,0,b/2,C,E),o(w+.012,W+.012,b,i.cream,0,W/2,C+O/2,E),o(w,W,b,i.cream,0,W/2,C-O/2,E),o(b,W,O,i.cream,-w/2,W/2,C,E),o(b,W,O,i.cream,w/2,W/2,C,E);let Y=C+O/2+b/2,$=new Ii([new F(-.065,0,0),new F(-.06,0,.026),new F(-.035,0,.034),new F(.035,0,.034),new F(.06,0,.026),new F(.065,0,0)]),I=new oe(s(new ai($,10,.009,6,!1)),n(Qi.cream,{flatShading:!1,roughness:.75}));I.position.set(0,W/2,Y),I.scale.y=1.4,E.add(I);for(let U of[-1,1]){let rt=o(.018,.012,.002,i.wear,U*(w/2-.012),W-.004,Y+.001,E);rt.rotation.z=U*.4}let dt={x:0,z:0},it=0,et=(U,rt,ht=it)=>{let Ct=.082+.032*ht,Bt=.072+.062*ht,mt=.01+.012*ht,It=(U-dt.x)**2+(rt-dt.z)**2,Zt=Math.min(1,(X/2-Math.abs(U))/.02,(G/2-Math.abs(rt))/.02);return mt+Bt*Math.exp(-It/(Ct*Ct))*(.55+.45*Math.max(0,Zt))+.0025*Math.sin(U*140+1.3)*Math.cos(rt*120)},ot=c(128,128,(U,rt,ht)=>h(U,rt,ht,320,4.4,"#e9e2cf"),!0,!1);ot.repeat.set(2.2,2);let pt=s(new tn(X,G,10,10));pt.rotateX(-Math.PI/2);let Dt=new oe(pt,n(16777215,{map:ot,flatShading:!1,roughness:.7}));Dt.name="riceMound",Dt.position.set(0,b,C),E.add(Dt);let Tt=pt.attributes.position.array.slice(),ut=()=>{let U=pt.attributes.position;for(let rt=0;rt<U.count;rt++)U.setY(rt,et(Tt[rt*3],Tt[rt*3+2]));U.needsUpdate=!0,pt.computeVertexNormals()};m.drawer=E,m.riceMound=Dt;let St=s(Lm()),ft=Vh.map(U=>new ue(U)),Ut=()=>ft[t()<.08?4:Math.floor(t()*4)],Pt=new dn,Yt=60,vt=new hr(St,i.grain,Yt);vt.name="surfaceGrains",E.add(vt);let jt=Array.from({length:Yt},()=>{let U=Math.sqrt(t())*.11,rt=t()*Math.PI*2;return{x:Math.max(-X/2+.01,Math.min(X/2-.01,Math.cos(rt)*U*1.1)),z:Math.max(-G/2+.01,Math.min(G/2-.01,Math.sin(rt)*U*.9)),yaw:t()*Math.PI*2,tilt:(t()-.5)*.6,s:.8+t()*.45}});jt.forEach((U,rt)=>vt.setColorAt(rt,Ut()));let Vt=()=>{for(let U=0;U<Yt;U++){let rt=jt[U];Pt.position.set(rt.x,b+et(rt.x,rt.z)+.0012,C+rt.z),Pt.rotation.set(rt.tilt,rt.yaw,rt.tilt*.5),Pt.scale.setScalar(rt.s),Pt.updateMatrix(),vt.setMatrixAt(U,Pt.matrix)}vt.instanceMatrix.needsUpdate=!0},ae=140,Mt=new hr(St,i.grain,ae);Mt.name="grains",Mt.frustumCulled=!1,u.add(Mt);for(let U=0;U<ae;U++)Mt.setColorAt(U,Ut());let Ft=Array.from({length:ae},()=>({state:0,p:new F,v:new F,rot:new Vn,spin:new F,s:1,base:1,lx:0,lz:0,roll:0,die:0})),Gt=()=>{Pt.scale.setScalar(0),Pt.updateMatrix();for(let U=0;U<ae;U++)Mt.setMatrixAt(U,Pt.matrix),Ft[U].state=0;Mt.instanceMatrix.needsUpdate=!0};Gt();let Lt=0,qt=()=>{if(Lt>=ae)return;let U=Ft[Lt++];U.state=1,U.base=.8+t()*.45,U.s=U.base,U.die=2+t()*.5,U.p.set((t()-.5)*.026,Fe.lowerTop-.026-t()*.006,ln/2+.002),U.v.set((t()-.5)*.12,-.05-t()*.15,.06+t()*.22),U.rot.set(t()*6,t()*6,t()*6),U.spin.set((t()-.5)*30,(t()-.5)*30,(t()-.5)*30)},q=U=>{U.lx=U.p.x,U.lz=U.p.z-E.position.z-C},he=(U,rt)=>Math.abs(U)<X/2&&Math.abs(rt)<G/2,Ne=new Nt,me=(U,rt)=>(Ne.set((et(U+.004,rt)-et(U-.004,rt))/(2*.004),(et(U,rt+.004)-et(U,rt-.004))/(2*.004)),Ne),gt=(U,rt)=>{let ht=E.position.y+b,Ct=E.position.z+C;for(let Bt=0;Bt<ae;Bt++){let mt=Ft[Bt];if(mt.state){if(mt.state===1){mt.v.y-=9.8*U,mt.p.addScaledVector(mt.v,U),mt.rot.x+=mt.spin.x*U,mt.rot.y+=mt.spin.y*U,mt.rot.z+=mt.spin.z*U;let It=mt.p.x,Zt=mt.p.z-Ct;if(he(It,Zt)){let Qt=ht+et(It,Zt)+.0015;if(mt.p.y<Qt){mt.p.y=Qt,q(mt);let $t=me(mt.lx,mt.lz);if(it>.55&&t()<.38){let Wt=Math.hypot($t.x,$t.y)||1;mt.v.set(-$t.x/Wt*(.4+t()*.35),.45+t()*.3,Math.abs($t.y/Wt)*(.3+t()*.3)+.45+t()*.3),mt.spin.multiplyScalar(1.3)}else-mt.v.y>.45?(mt.v.y*=-.28,mt.v.x=mt.v.x*.5-$t.x*.15,mt.v.z=mt.v.z*.5-$t.y*.15,mt.spin.multiplyScalar(.5)):(mt.state=2,mt.roll=.25+t()*.35)}}else mt.p.y<.0021&&(mt.p.y=.0021,-mt.v.y>.35?(mt.v.y*=-.3,mt.v.x*=.55,mt.v.z*=.55,mt.spin.multiplyScalar(.4)):(mt.state=4,mt.rot.set(0,mt.rot.y,(t()-.5)*.3)))}else if(mt.state===2){let It=me(mt.lx,mt.lz),Zt=Math.min(1,Math.hypot(It.x,It.y));mt.lx-=It.x*.06*U*4,mt.lz-=It.y*.06*U*4,mt.lx=Math.max(-X/2+.006,Math.min(X/2-.006,mt.lx)),mt.lz=Math.max(-G/2+.006,Math.min(G/2-.006,mt.lz)),mt.rot.y+=U*6*Zt,mt.rot.x*=.85,mt.rot.z*=.85,mt.roll-=U,(mt.roll<=0||Zt<.15)&&(mt.state=3)}(mt.state===2||mt.state===3)&&mt.p.set(mt.lx,ht+et(mt.lx,mt.lz)+.0015,Ct+mt.lz),rt>mt.die&&(mt.s=Math.max(0,mt.s-U*3.5)),rt>mt.die&&mt.s<=0&&(mt.state=0),Pt.position.copy(mt.p),Pt.rotation.copy(mt.rot),Pt.scale.setScalar(mt.state?mt.s:0),Pt.updateMatrix(),Mt.setMatrixAt(Bt,Pt.matrix)}}Mt.instanceMatrix.needsUpdate=!0},bt=0,yt=-1,zt=null,re=0,Ht=r.drawerOpen===!1?0:1,ce=Ht,ie=Ht,ge=1,Oe=null,Ye=.5,mn=U=>Td*U,Rn=U=>{if(ge>=1)return 0;if(ge=Math.min(1,ge+U/Ye),Ht=ce+(ie-ce)*ci.back(ge),ge>=1){Ht=ie;let rt=Oe;Oe=null,rt&&rt()}return ie===0&&ge>.55?Math.sin(On(ge,.55,1)*Math.PI)*.004:0};function Bn(U){let rt=U?1:0;return Oe&&(Oe(),Oe=null),rt===ie&&ge>=1?Promise.resolve():(ce=Ht,ie=rt,ge=0,new Promise(ht=>{Oe=ht}))}let gn=2.7,cn=0;function Ze(){T.rotation.x=Math.sin(bt*2.1)*.012;let U=bt%3.4;Q.rotation.x=U<.18?-Math.sin(U/.18*Math.PI)*.05:0,d.position.set(0,cn,0),d.scale.set(1,1,1),d.rotation.set(0,0,0),E.position.z=mn(Ht),K.rotation.x=-.45,z(B+Math.sin(bt*.6)*.004),it!==0&&(it=0,ut(),Vt())}function Sn(U){let rt=U<.22?ci.out(On(U,0,.22)):1-ci.back(On(U,1.7,2.3));T.rotation.x=.35*rt,K.rotation.x=-.45+Math.PI*2*ci.inOut(On(U,.05,.9));let ht=U<.3?Math.sin(On(U,0,.3)*Math.PI)*.035:0,Bt=(U>.25&&U<1.5?1:0)*.004*Math.sin(U*95)+(U>1.5&&U<1.9?.003*Math.sin(U*60)*(1-On(U,1.5,1.9)):0);d.position.set(Bt,Math.abs(Bt)*.5,0),d.scale.set(1+ht*.5,1-ht,1+ht*.5),d.rotation.z=Bt*2,z(B-.3*ci.inOut(On(U,.25,1.5))*(1-ci.inOut(On(U,2,2.65))));let mt=Ht+(1-Ht)*ci.back(On(U,0,.3))*(1-ci.inOut(On(U,1.95,2.55)));E.position.z=mn(mt)+.06*ci.back(On(U,.3,.7))*(1-ci.inOut(On(U,1.95,2.55))),it=ci.out(On(U,.35,1.45))*(1-ci.inOut(On(U,1.95,2.6))),ut(),Vt();let It=On(U,1.35,1.95);Q.rotation.x=-Math.sin(It*Math.PI)*.75*(1-It*.3)-(It>.85?Math.sin(On(It,.85,1)*Math.PI)*.06:0)}function We(U){if(U=Math.min(U,1/20),bt+=U,yt<0&&(cn=Rn(U)),yt>=0){if(yt+=U,yt>.25&&yt<1.5)for(re+=U*115;re>=1;)re-=1,qt();Sn(yt);let rt=2;for(let ht=0;ht<rt;ht++)gt(U/rt,yt);if(yt>=gn){yt=-1,Gt(),Ze();let ht=zt;zt=null,ht&&ht()}}else Ze()}function Cn(){if(zt&&(zt(),zt=null),ge<1){Ht=ie,ge=1;let U=Oe;Oe=null,U&&U()}return Gt(),Lt=0,re=0,yt=0,new Promise(U=>{zt=U})}function V(){e.forEach(U=>U.dispose()),u.removeFromParent()}ut(),Vt(),Ze();let _t=0;return u.traverse(U=>{if(U.isMesh){let rt=U.geometry,ht=(rt.index?rt.index.count:rt.attributes.position.count)/3;_t+=U.isInstancedMesh?ht*U.count:ht}}),{root:u,parts:m,update:We,playGag:Cn,setDrawer:Bn,toggleDrawer:()=>Bn(ie===0),isDrawerOpen:()=>ie===1,dispose:V,triangleCount:Math.round(_t)}}function Dm(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Wh(r,t,e=null){return se((n,i)=>{n.fillStyle=r,n.fillRect(0,0,i,i);let s=i/2,a=i/2,o=[[0,0]];for(let l=0;l<7;l++){let c=l/7*Ot;o.push([Math.cos(c)*i*.145,Math.sin(c)*i*.145])}for(let l=0;l<14;l++){let c=l/14*Ot+.12;o.push([Math.cos(c)*i*.305,Math.sin(c)*i*.305])}for(let l=0;l<420;l++){let c=l*173%509/509*i,h=l*317%503/503*i;n.fillStyle=l%2?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",n.fillRect(c,h,3,3)}for(let l=0;l<o.length;l++){let[c,h]=o[l];e&&l<8&&(n.fillStyle=e,n.beginPath(),n.arc(s+c,a+h,i*.048,0,Ot),n.fill()),n.fillStyle=t,n.beginPath(),n.arc(s+c,a+h,i*.036,0,Ot),n.fill()}},512)}function wd(r={}){let t=Dm(r.seed??19),{stage:e,part:n,finish:i}=xe("yeontan-stove",r),s=se((it,et)=>{it.fillStyle="#a8a69d",it.fillRect(0,0,et,et);let ot=it.createLinearGradient(0,et*.55,0,et);ot.addColorStop(0,"rgba(55,48,42,0)"),ot.addColorStop(.55,"rgba(55,48,42,0.34)"),ot.addColorStop(1,"rgba(38,32,28,0.62)"),it.fillStyle=ot,it.fillRect(0,et*.55,et,et*.45),it.fillStyle="rgba(65,58,50,0.48)",it.fillRect(et*.14,0,5,et),it.fillStyle="rgba(220,216,205,0.45)",it.fillRect(et*.14+5,0,2,et);for(let pt=et*.1;pt<et*.92;pt+=et*.14)it.fillStyle="rgba(72,64,56,0.6)",it.beginPath(),it.arc(et*.14+2.5,pt,4.5,0,Ot),it.fill();for(let pt of[.28,.54,.78])it.fillStyle="rgba(68,62,55,0.28)",it.fillRect(0,et*pt,et,4)},512),a=wt(xt("#ffffff",{map:s,flatShading:!0}),"zinc",{age:.65,fade:.16,flatShading:!0,metalness:.56,normalScale:.36}),o=wt("#57524b","iron",{age:.58,fade:.14,flatShading:!0,metalness:.56,normalScale:.42}),l=wt("#9b9384","concrete",{age:.45,fade:.14,flatShading:!0,normalScale:.44}),c=se((it,et)=>{it.fillStyle="#c5bfb1",it.fillRect(0,0,et,et);let ot=it.createLinearGradient(0,et*.65,0,et);ot.addColorStop(0,"rgba(42,36,32,0)"),ot.addColorStop(.5,"rgba(42,36,32,0.42)"),ot.addColorStop(1,"rgba(28,24,22,0.72)"),it.fillStyle=ot,it.fillRect(0,et*.65,et,et*.35),it.fillStyle="rgba(165,132,96,0.12)",it.fillRect(0,et*.42,et,et*.25)},512),h=wt(xt("#cfc9bb",{map:c,flatShading:!0}),"zinc",{age:.35,fade:.14,flatShading:!0,metalness:.64,normalScale:.28}),u=wt("#3a332d","bakelite",{age:.25,flatShading:!0,normalScale:.22}),d=Wh("#2f2c2a","#161413"),m=Wh("#3a2a23","#19100c","#e0793a"),_=Wh("#cfc6b4","#7e7667"),p=wt("#2f2c2a","concrete",{age:.25,fade:.12,flatShading:!0,normalScale:.35}),v=wt(xt("#ffffff",{map:d,flatShading:!0}),"concrete",{age:.22,fade:.12,flatShading:!0,normalScale:.32}),f=wt(xt("#ffffff",{map:m,flatShading:!0}),"concrete",{age:.2,fade:.12,flatShading:!0,normalScale:.32}),g=wt("#cfc6b4","concrete",{age:.5,fade:.16,flatShading:!0,normalScale:.42}),y=wt(xt("#ffffff",{map:_,flatShading:!0}),"concrete",{age:.42,fade:.14,flatShading:!0,normalScale:.38}),M=-.02,x=n("stove",e,0,0,M),S=new oe(new Wn(.172,.174,.3,16,6,!0),a);S.position.set(0,.15,0),S.castShadow=!0,S.receiveShadow=!0,x.add(S);let L=S.geometry.attributes.position;for(let it=0;it<L.count;it++){let et=L.getX(it),ot=L.getY(it),pt=L.getZ(it),Dt=Math.atan2(et,pt),Tt=Math.exp(-((Dt-.55)**2/.14+(ot-.01)**2/.0022))*.014,ut=Math.exp(-((Dt+1.15)**2/.12+(ot+.04)**2/.0025))*.012,St=Math.hypot(et,pt)||1;L.setX(it,et-et/St*(Tt+ut)),L.setZ(it,pt-pt/St*(Tt+ut))}S.geometry.computeVertexNormals(),ee(S,.07),Ce(x,[[.116,.298],[.168,.298],[.168,.004],[.001,.004],[.001,.045],[.116,.045],[.116,.298]],l,16);let D=le(x,.171,.009,a,0,.3,0,16,6);D.rotation.x=Math.PI/2;let A=le(x,.174,.008,o,0,.008,0,16,6);A.rotation.x=Math.PI/2,Rt(x,.095,.068,.014,.003,o,0,.056,.171,1),Rt(x,.062,.046,.014,.002,a,-.008,.056,.176,1),Et(x,[.02,.056,.184],[.036,.056,.184],.004,o,6);let B=n("grate",x,0,.298,0);At(B,.078,.078,.04,[p,f,p],0,-.025,0,16);let R=le(B,.155,.012,o,0,.038,0,16,6);R.rotation.x=Math.PI/2;for(let it=0;it<4;it++){let et=it/4*Ot+Math.PI/4;Et(B,[Math.cos(et)*.155,.006,Math.sin(et)*.155],[Math.cos(et)*.145,.038,Math.sin(et)*.145],.007,o,6)}for(let it of[-.075,-.025,.025,.075])Et(B,[-.148,.04,it],[.148,.04,it],.006,o,6);let P=n("ember",B,0,-.003,0),N=xt("#e0793a",{emissive:"#e0793a",emissiveIntensity:.6,flatShading:!0});At(P,.052,.052,.005,N,0,0,0,12);let k=.343,j=n("kettle",e,0,k,M);ee(Ce(j,[[.001,0],[.09,0],[.118,.024],[.128,.068],[.116,.118],[.082,.146],[.068,.148],[.07,.14]],h,18),.06);let z=[-.158,.148,.048];Et(j,[-.104,.074,.032],z,.017,h,12,.011),le(j,.012,.0035,h,z[0],z[1],z[2],12,5).rotation.z=.7,fe(j,[[0,.132,-.102],[0,.215,-.088],[0,.254,0],[0,.215,.088],[0,.132,.102]],.0065,h,18,8),At(j,.012,.012,.066,u,0,.252,0,12).rotation.x=Math.PI/2;let T=n("kettleLid",j,0,.148,-.068);Ce(T,[[.069,0],[.066,.01],[.038,.022],[.001,.025]],h,18,0,0,.068),At(T,.014,.01,.018,u,0,.031,.068,12);function Z(it,et=.06){it.material=it.material.map(Tt=>{let ut=Tt.clone();return ut.vertexColors=!0,ut});let ot=it.geometry,pt=ot.attributes.position,Dt=[];for(let Tt=0;Tt<pt.count;Tt++){let ut=pt.getX(Tt),St=pt.getY(Tt),ft=pt.getZ(Tt),Ut=.5+.35*Math.sin(ut*113+St*71+ft*53)+.15*Math.cos(ut*23-St*47+ft*89),Pt=1-et*Ut;Dt.push(Pt,Pt,Pt)}ot.setAttribute("color",new Xt(Dt,3))}let ct=n("stack",e,.34,0,-.05),at=[[0,0,0,.02],[-.155,0,.04,-.1],[.06,0,.155,.08],[-.095,0,.165,-.05],[-.075,.14,.045,.11],[.03,.14,.1,-.09],[-.02,.28,.075,.06]];for(let[it,et,ot,pt]of at){let Dt=At(ct,.075,.075,.14,[p,v,v],it,et+.07,ot,16);Dt.rotation.y=pt,Z(Dt,.06)}function J(it,et,ot,pt){let Dt=new Wn(et,et,ot,16,3),Tt=Dt.attributes.position;for(let St=0;St<Tt.count;St++){let ft=Tt.getX(St),Ut=Tt.getY(St),Pt=Tt.getZ(St),Yt=Math.atan2(Pt,ft);if(Ut>.02){let vt=Math.exp(-((Yt-pt)**2/.45))*.022;Tt.setY(St,Ut-vt),Tt.setX(St,ft*(1-vt*1.4))}if(Ut<-.02){let vt=Math.exp(-((Yt+pt)**2/.35))*.008;Tt.setX(St,ft*(1-vt*1.5))}}Dt.computeVertexNormals();let ut=new oe(Dt,[g,y,y]);return ut.castShadow=!0,ut.receiveShadow=!0,Z(ut,.07),it.add(ut),ut}let K=n("ash",e,-.32,0,.06);J(K,.075,.14,.9).position.set(-.04,.07,-.03);let Q=J(K,.075,.14,-1.2),H=.28;Q.rotation.z=H,Q.position.set(.085,.07*Math.cos(H)+.075*Math.sin(H)+.002,.06);let nt=-.17,st=.37,E=n("rollAsh",e,nt,.07,st);J(E,.075,.14,.4);let w=n("tongs",e,.165,0,.05);fe(w,[[.038,.005,.028],[.024,.18,.016],[.012,.34,0],[.003,.355,-.006]],.0055,o,14,6),fe(w,[[.028,.005,-.028],[.018,.18,-.016],[.009,.34,0],[.003,.355,-.006]],.0055,o,14,6),At(w,.009,.009,.016,o,.006,.342,0,8).rotation.z=Math.PI/2;let W=n("steam",e),O=new gi(1,8,6),b=[z[0],k+z[1],M+z[2]],C=[];for(let it=0;it<8;it++){let et=xt("#f4f1ea",{transparent:!0,depthWrite:!1,opacity:.45}),ot=new oe(O,et);ot.castShadow=!1,ot.position.set(b[0],b[1],b[2]),ot.scale.setScalar(1e-4),ot.visible=!1,W.add(ot),C.push([ot,et,.85+t()*.4])}let X=.9,G=1/120,Y=120,$=[];for(let it=0;it<5;it++){let et=xt("#c2b9a8",{transparent:!0,depthWrite:!1,opacity:.55}),ot=new oe(O,et);ot.castShadow=!1,ot.position.set(nt,.05,st),ot.scale.setScalar(1e-4),ot.visible=!1,W.add(ot);let pt=it/5*Ot+t()*.6,Dt=.35+t()*.35,Tt=nt+.08+Math.cos(pt)*.02,ut=.06,St=st+Math.sin(pt)*.02,ft=Math.cos(pt)*Dt+.25,Ut=.65+t()*.45,Pt=Math.sin(pt)*Dt,Yt=[];for(let vt=0;vt<=Y;vt++)Yt.push([Tt,ut,St]),Ut-=9.8*G,Tt+=ft*G,ut+=Ut*G,St+=Pt*G,ut<.036&&(ut=.036,-Ut>.25?(Ut*=-.28,ft*=.55,Pt*=.55):(Ut=0,ft*=.7,Pt*=.7));$.push({mesh:ot,mat:et,frames:Yt,baseR:.022+t()*.012,dieT:X+.62+t()*.25})}let I=Array.from({length:8},()=>[(t()-.5)*.08,(t()-.5)*.06]),dt=2.6;return i(dt,(it,et,ot,pt=1)=>{let Dt=ot?pt:1,Tt=et*dt,ut=ot?.04*Jt(lt(et,.13,.2)):0;if(x.scale.set(1+ut*.5,1-ut,1+ut*.5),ot){let ft=kt(lt(et,.1,.22))*(1-kt(lt(et,.42,.78)));N.emissiveIntensity=.6+.8*ft}else N.emissiveIntensity=.575+.075*Ge(it,1.35)+.05*Ge(it,2.85);let St=ot?.004*kt(lt(et,0,.06))*(1-kt(lt(et,.2,.36))):0;if(j.position.set(St*Math.sin(Tt*75),k*(1-ut)+Math.abs(St)*.5*Math.cos(Tt*62),M+St*.6*Math.cos(Tt*88)),ot){let ft=.03*(Jt(lt(et,.02,.07))+Jt(lt(et,.07,.115))),Ut=Gn(lt(et,.115,.24)),Pt=lt(et,.365,.692),Yt=Ut*(1-kt(lt(et,.365,.58))),vt=Pt>0&&Pt<1?Math.abs(on(Pt,2.6,5.2))*(1-kt(lt(Pt,.75,1)))*.22:0,jt=Math.min(.68,ft+.6*Yt+vt);T.rotation.x=-jt}if(ot&&et>.211&&et<.95){let ft=kt(lt(et,.212,.346)),Pt=.45*Ve(lt(et,.346,.692)),Yt=ft*(Math.PI/2)+Pt/.075,vt=1,jt=nt+ft*.055+Pt,Vt=Yt;if(et>=.692){let Ft=kt(lt(et,.692,.788)),Gt=Gn(lt(et,.81,.942));et<.79?vt=Math.max(.001,1-Ft):et<.81?(vt=.001,jt=nt,Vt=0):(vt=Math.max(.001,Math.min(1,Gt)),jt=nt,Vt=0)}let ae=Vt,Mt=.07*Math.abs(Math.cos(ae))+.075*Math.abs(Math.sin(ae));E.scale.setScalar(vt),E.rotation.z=-ae,E.position.set(jt,vt*(Mt+.0015),st)}C.forEach(([ft,Ut,Pt],Yt)=>{let vt=ot&&et>=.115&&et<=.78,jt=!vt&&Dt>0&&it>0&&Yt<4;if(!vt&&!jt){ft.visible=!1,ft.position.set(b[0],b[1],b[2]),ft.scale.setScalar(1e-4);return}let Vt=vt?lt(et,.115+Yt*.025,.56+Yt*.025):(it*.48+Yt/4)%1;if(Vt<=0||Vt>=1){ft.visible=!1,ft.position.set(b[0],b[1],b[2]),ft.scale.setScalar(1e-4);return}ft.visible=!0;let ae=vt?.7:.4,Mt=vt?.06:.028;ft.position.set(b[0]-Vt*Mt+Math.sin(Vt*6+Yt*2.3)*.03+I[Yt][0]*Vt,b[1]+.015+Vt*ae,b[2]+Math.cos(Vt*5+Yt*1.3)*.026+I[Yt][1]*Vt);let Ft=(vt?.036:.018)*Pt*(.65+1.6*Vt);ft.scale.setScalar(Ft),Ut.opacity=(vt?.52:.28*Dt)*Math.sin(Math.PI*Vt)*(1-.35*Vt)}),$.forEach(ft=>{if(!ot||Tt<X||Tt>=ft.dieT){ft.mesh.visible=!1,ft.mesh.position.set(nt,.05,st),ft.mesh.scale.setScalar(1e-4);return}let Ut=Tt-X,Pt=Math.min(Y,Math.max(0,Math.floor(Ut/G))),[Yt,vt,jt]=ft.frames[Pt],Vt=lt(Tt,ft.dieT-.18,ft.dieT);ft.mesh.visible=!0,ft.mesh.position.set(Yt,vt,jt),ft.mesh.scale.setScalar(ft.baseR*(1-Vt*.85)),ft.mat.opacity=.55*(1-Vt)})})}function Nm(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ad(r={}){let t=Nm(r.seed??31),{stage:e,part:n,finish:i}=xe("handcart",r),s=se((Y,$)=>{Y.fillStyle="#5f7480",Y.fillRect(0,0,$,$);for(let I=0;I<42;I++){let dt=I*97%499/499*$,it=I*193%503/503*$;Y.fillStyle=I%3===0?"rgba(138,76,44,0.45)":"rgba(168,162,152,0.38)",Y.fillRect(dt,it,8+I%4*5,4+I%3*3)}Y.fillStyle="rgba(155,152,145,0.34)",Y.fillRect(0,$*.72,$,$*.14)},512),a=wt(xt("#ffffff",{map:s,flatShading:!0}),"enamel",{age:.6,fade:.16,flatShading:!0,metalness:.34,normalScale:.34}),o=wt("#5a554c","iron",{age:.55,fade:.14,flatShading:!0,metalness:.55,normalScale:.4}),l=se((Y,$)=>{Y.fillStyle="#3a3632",Y.fillRect(0,0,$,$);for(let I=0;I<110;I++){let dt=I*131%509/509*$,it=I*73%499/499*$;Y.fillStyle=I%2?"rgba(136,114,88,0.16)":"rgba(164,142,110,0.12)",Y.beginPath(),Y.ellipse(it,dt,10+I%6*4,4+I%3*2,.2,0,Ot),Y.fill()}},512),c=wt(xt("#ffffff",{map:l,flatShading:!1}),"rubber",{age:.55,fade:.14,flatShading:!1,normalScale:.28}),u=["#a1825c","#aa8b64","#b1926b","#a5865f","#9e7f5a"].map(Y=>wt(Y,"timber",{age:.55,fade:.16,flatShading:!0,normalScale:.36})),d=wt("#cdb98e","canvas",{age:.38,fade:.14,flatShading:!1,normalScale:.26}),m=se((Y,$)=>{Y.fillStyle="#cdb98e",Y.fillRect(0,0,$,$),Y.fillStyle="rgba(162,56,44,0.78)",Y.fillRect(0,$*.3,$,$*.036),Y.fillRect(0,$*.66,$,$*.036),Y.font=`bold ${Math.round($*.14)}px "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`,Y.textAlign="center",Y.textBaseline="middle",Y.fillStyle="rgba(156,50,40,0.82)";for(let I of[.28,.78])Y.save(),Y.translate($*I,$*.48),Y.rotate(Math.PI/2),Y.fillText("\uBC31 \uBBF8",0,0),Y.restore()},512),_=wt(xt("#ffffff",{map:m,flatShading:!1}),"canvas",{age:.36,fade:.14,flatShading:!1,normalScale:.26}),p=.275,v=.475,f=.24,g=.042;function y(Y,$){let I=n(Y,e,$,p,0),dt=le(I,f,g,c,0,0,0,24,10);dt.rotation.y=Math.PI/2,ee(dt,.07);let it=le(I,.205,.012,o,0,0,0,18,6);it.rotation.y=Math.PI/2;let et=At(I,.034,.034,.072,o,0,0,0,12);et.rotation.z=Math.PI/2;for(let ot=0;ot<12;ot++){let pt=ot/12*Ot,Dt=ot%2?.018:-.018;Et(I,[Dt,Math.sin(pt)*.025,Math.cos(pt)*.025],[0,Math.sin(pt)*.202,Math.cos(pt)*.202],.0055,o,6)}return I}let M=y("wheelL",-v),x=y("wheelR",v),S=n("cart",e,0,p,0),L=n("bed",S),D=n("frame",S),A=n("stand",S),B=n("load",S),R=.055,P=1.2,N=.85,k=(N-.04)/5;for(let Y=0;Y<5;Y++){let $=-N/2+k/2+Y*(k+.01),I=Rt(L,k,.026,P,.006,u[Y],$,R,0,1);ee(I,.06)}for(let[Y,$]of[[-1,u[1]],[1,u[3]]])for(let[I,dt]of[[R+.05,.088],[R+.141,.088]]){let it=Rt(L,dt,.024,P,.005,$,Y*(N/2-.012),I,0,1);it.rotation.z=Math.PI/2,ee(it,.06)}for(let Y of[R+.05,R+.141]){let $=Rt(L,.088,.024,N,.005,u[0],0,Y,-P/2+.012,1);$.quaternion.setFromRotationMatrix(new we().makeBasis(new F(0,1,0),new F(0,0,1),new F(1,0,0))),ee($,.06)}let j=1.5;At(D,.016,.016,v*2+.04,o,0,0,0,12).rotation.z=Math.PI/2;for(let Y of[-1,1]){let $=Y*(N/2+.012);Rt(D,.028,.028,P+.04,.004,a,$,R-.022,0,1),Et(D,[$,R+.195,-P/2-.01],[$,R+.195,P/2-.02],.013,a,8);for(let I of[-P/2,0,P/2-.04])Et(D,[$,R-.02,I],[$,R+.195,I],.013,a,8);fe(D,[[$,R-.022,P/2-.02],[Y*.36,R-.025,.92],[Y*.31,.002,j]],.015,a,14,8),Et(D,[Y*.36,0,0],[$,R-.022,.16],.012,o,6),Et(D,[Y*.36,0,0],[$,R-.022,-.16],.012,o,6)}Rt(D,N+.04,.026,.026,.004,a,0,R-.022,-P/2,1),Rt(D,N+.04,.026,.026,.004,a,0,R-.022,P/2-.02,1),Et(D,[-.36,R-.024,.92],[.36,R-.024,.92],.012,a,8),Et(D,[-.31,.002,j],[.31,.002,j],.014,a,8);for(let Y of[-1,1])Et(A,[Y*.34,R-.02,-P/2+.05],[Y*.34,R-.105,-P/2+.03],.013,o,8);Et(A,[-.34,R-.085,-P/2+.035],[.34,R-.085,-P/2+.035],.01,o,6);function z(Y,$,I,dt,it,et=0){let ot=Ie(Y,"sack_"+Y.children.length,I,dt,it);ot.rotation.y=et;let pt=te(ot,.52,.17,.34,$,0,.085,0,16,10);pt.geometry.rotateZ(Math.PI/2);let Dt=pt.geometry.attributes.position;for(let Tt=0;Tt<Dt.count;Tt++){let ut=Dt.getX(Tt),St=Dt.getY(Tt),ft=Dt.getZ(Tt),Ut=Math.max(0,(Math.abs(ut)-.62)/.38),Pt=1-.5*Ut*Ut,Yt=St<-.45?-.45+(St+.45)*.3:St,vt=1+.12*(1-Math.abs(ut));Dt.setXYZ(Tt,ut,Yt*Pt,ft*Pt*vt)}pt.geometry.computeVertexNormals(),ee(pt,.06);for(let Tt of[-1,1])te(ot,.05,.035,.07,$,Tt*.262,.07,0,8,5);return ot}let T=R+.013,Z=z(B,_,-.04,T,-.36,.06),ct=z(B,d,.03,T,-.01,-.08),at=te(B,.34,.03,.28,d,.12,T+.012,.36,12,6);at.rotation.y=.12,ee(at,.06);let J=te(B,.3,.024,.2,d,.1,T+.032,.33,12,6);J.rotation.y=-.1;let K=n("extraSack",B,-.01,T+.165,-.19);z(K,_,0,0,0,-.18),K.scale.setScalar(1e-4),K.visible=!1;let tt=n("dust",e),Q=[];for(let Y=0;Y<4;Y++){let $=Ie(tt,"dust"+Y,0,.03,-.62),I=xt("#bdac8e",{transparent:!0,depthWrite:!1,opacity:.55});for(let[dt,it,et,ot]of[[0,0,0,.09],[.04,.02,.02,.06],[-.035,.015,-.02,.055]])te($,ot,ot*.6,ot*.8,I,dt,it,et,8,5);$.scale.setScalar(1e-4),$.visible=!1,Q.push([$,I])}S.updateMatrixWorld(!0);let H=S.matrixWorld.clone().invert(),nt=[],st=new F;for(let Y of[L,D,A])Y.traverse($=>{if(!$.isMesh)return;let I=$.geometry.attributes.position;for(let dt=0;dt<I.count;dt++)st.fromBufferAttribute(I,dt).applyMatrix4($.matrixWorld).applyMatrix4(H),nt.push(st.clone())});function E(Y){let $=Math.cos(Y),I=Math.sin(Y),dt=1/0;for(let it=0;it<nt.length;it++){let et=nt[it].y*$-nt[it].z*I;et<dt&&(dt=et)}return dt}let w=0,W=.4;for(let Y=0;Y<28;Y++){let $=(w+W)*.5;p+E($)>.002?w=$:W=$}let O=w,b=-.75,C=0;for(let Y=0;Y<28;Y++){let $=(b+C)*.5;p+E($)>.002?C=$:b=$}let X=C;return i(2.8,(Y,$,I)=>{if(!I){S.rotation.x=O,S.position.y=p,K.visible=!1,K.scale.setScalar(1e-4),Q.forEach(([ae])=>{ae.visible=!1,ae.scale.setScalar(1e-4)});return}let dt=lt($,0,.125),it=lt($,.75,.91),et=$>.005&&$<.91;if(K.visible=et,et){let ae=(1-dt*dt)*.85,Mt=.1*Jt(lt($,.118,.15)),Ft=.055*Jt(lt($,.375,.455)),Gt=1-kt(it);K.position.y=T+.165+ae+Ft,K.scale.set(Gt*(1+Mt*.5),Gt*(1-Mt),Gt*(1+Mt*.5))}else K.scale.setScalar(1e-4);let ot=.05*Jt(lt($,.375,.455));Z.position.y=T+ot,ct.position.y=T+ot*.88;let pt=.03*Jt(lt($,.143,.196)),Dt=Gn(lt($,.196,.429),1.35),Tt=$>.429&&$<.75?Math.sin(Ot*2.2*lt($,.429,.75))*Math.exp(-3.4*lt($,.429,.75))*.09:0,ut=kt(lt($,.75,.945)),St=Math.max(0,Math.min(1.06,Dt*(1-ut)+Tt)),ft=O+pt+(X-O)*St,Ut=.04*Jt(lt($,.375,.405)),Pt=.035*Jt(lt($,.925,.955)),Yt=1-Ut-Pt,vt=1+(Ut+Pt)*.5;S.scale.set(vt,Yt,vt),ft<X&&(ft=X),S.rotation.x=ft;let jt=E(ft)*Yt;S.position.y=Math.max(p,.002-jt);let Vt=-.15*St;M.rotation.x=Vt,x.rotation.x=Vt,Q.forEach(([ae,Mt],Ft)=>{let Gt=lt($,.375+Ft*.01,.56+Ft*.01);if(ae.visible=Gt>0&&Gt<1,!ae.visible)return;let Lt=(Ft-1.5)*.16;ae.position.set(Lt+(Ft%2?.06:-.06)*Gt,.035+.09*Gt,-.6-.14*Gt),ae.scale.setScalar(.55+Gt*1.15),Mt.opacity=.55*(1-Gt)})})}function Um(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Rd(r={}){let t=Um(r.seed??47),{stage:e,part:n,finish:i}=xe("popper",r),s=se((ut,St)=>{ut.fillStyle="#3a3734",ut.fillRect(0,0,St,St);let ft=ut.createLinearGradient(0,St*.25,0,St*.85);ft.addColorStop(0,"rgba(20,18,16,0.1)"),ft.addColorStop(.5,"rgba(18,16,14,0.55)"),ft.addColorStop(1,"rgba(42,36,30,0.2)"),ut.fillStyle=ft,ut.fillRect(0,0,St,St);for(let Ut of[.3,.7])for(let Pt=0;Pt<16;Pt++)ut.fillStyle="rgba(120,70,44,0.28)",ut.fillRect(St*Ut+(Pt%3-1)*3,Pt/16*St,3,St*.03)},512),a=wt(xt("#ffffff",{map:s,flatShading:!0}),"iron",{age:.36,fade:.14,flatShading:!0,metalness:.56,normalScale:.44}),o=wt("#58534b","iron",{age:.6,fade:.14,flatShading:!0,metalness:.55,normalScale:.4}),l=wt("#b9673f","enamel",{age:.55,fade:.2,flatShading:!0,metalness:.32,normalScale:.34}),c=wt("#d4a43a","enamel",{age:.35,fade:.15,flatShading:!0,normalScale:.28}),h=wt("#8c6645","timber",{age:.45,fade:.14,flatShading:!0,normalScale:.32}),u=wt("#2e2c2a","rubber",{age:.35,flatShading:!1,normalScale:.24}),d=wt("#c9b58a","canvas",{age:.42,fade:.15,flatShading:!1,normalScale:.26}),m=se((ut,St)=>{ut.fillStyle="#e8dfc8",ut.fillRect(0,0,St,St);let ft=St/2,Ut=St/2,Pt=St*.4;ut.strokeStyle="#a8392c",ut.lineWidth=St*.045,ut.beginPath(),ut.arc(ft,Ut,Pt*.76,-.35,.85),ut.stroke(),ut.strokeStyle="#332d26";for(let Yt=0;Yt<=10;Yt++){let vt=-Math.PI*1.2+Yt/10*Math.PI*1.45;ut.lineWidth=Yt%2===0?5:3,ut.beginPath(),ut.moveTo(ft+Math.cos(vt)*Pt*.64,Ut+Math.sin(vt)*Pt*.64),ut.lineTo(ft+Math.cos(vt)*Pt*.86,Ut+Math.sin(vt)*Pt*.86),ut.stroke()}},256),_=xt("#ffffff",{map:m,flatShading:!1}),p=xt("#a8392c",{flatShading:!0}),v=se((ut,St)=>{ut.fillStyle="#f2ede0",ut.fillRect(0,0,St,St);for(let ft=0;ft<650;ft++){let Ut=ft*193%509/509*St,Pt=ft*317%503/503*St;ut.fillStyle=ft%3===0?"#e5dcc3":ft%2===0?"#fbfaf5":"#f4efe2",ut.beginPath(),ut.ellipse(Ut,Pt,5.5,3.2,ft%7*.45,0,Ot),ut.fill()}},256),f=wt(xt("#ffffff",{map:v,flatShading:!1}),"rubber",{age:.1,flatShading:!1,normalScale:.25}),g=-.22,y=.56,M=n("stand",e,g,0,0),x=.22,S=.18,L=.47;for(let ut of[-1,1])for(let St of[-1,1])Et(M,[ut*(x+.02),.008,St*(S+.02)],[ut*x,L,St*S],.014,o,6),ee(ne(M,.044,.012,.044,o,ut*(x+.02),.006,St*(S+.02)),.08);Rt(M,x*2+.04,.026,.028,.003,o,0,L,-S,1),Rt(M,x*2+.04,.026,.028,.003,o,0,L,S,1);for(let ut of[-1,1])Rt(M,.028,.026,S*2+.03,.003,o,ut*x,L,0,1),Et(M,[ut*(x+.01),.16,-S],[ut*(x+.01),.16,S],.011,o,6);Et(M,[-x,.26,-S],[x,.26,-S],.011,o,6),Et(M,[-x,.26,S],[x,.26,S],.011,o,6);for(let ut of[-1,1]){let St=ut*.255;Et(M,[St,L,-.055],[St,y,0],.013,o,6),Et(M,[St,L,.055],[St,y,0],.013,o,6),At(M,.022,.022,.032,o,St,y,0,10).rotation.z=Math.PI/2}Et(M,[-.255,y+.01,-.03],[-.255,y+.22,-.03],.011,o,6),Et(M,[-.255,y+.22,-.03],[0,y+.22,0],.011,o,6),Et(M,[0,y+.22,0],[0,y+.26,0],.01,o,6);let D=n("gauge",M,0,y+.295,0),A=At(D,.068,.068,.028,c,0,0,0,16);A.rotation.x=Math.PI/2;let B=At(D,.058,.058,.004,_,0,0,.014,16);B.rotation.x=Math.PI/2;let R=n("needle",D,0,0,.019);ne(R,.006,.044,.003,p,0,.018,0),At(R,.009,.009,.005,o,0,0,0,8).rotation.x=Math.PI/2,R.rotation.z=.72;let P=n("drum",M,0,y,0),N=n("drumBody",P),k=Ce(N,[[.001,-.275],[.095,-.275],[.125,-.225],[.132,-.14],[.132,.14],[.122,.235],[.112,.265],[.095,.265],[.095,.245]],a,18);k.rotation.z=-Math.PI/2,ee(k,.07),At(N,.014,.014,.6,o,-.02,0,0,10).rotation.z=Math.PI/2;for(let ut of[-.11,.11]){let St=le(N,.133,.011,o,ut,0,0,18,6);St.rotation.y=Math.PI/2;for(let ft=0;ft<4;ft++){let Ut=ft/4*Ot+.35,Pt=At(N,.009,.009,.02,o,ut,Math.cos(Ut)*.142,Math.sin(Ut)*.142,6);Pt.rotation.x=-Ut}}let j=n("drumLid",P,.265,-.112,0),z=Ce(j,[[.114,0],[.112,.016],[.088,.044],[.042,.062],[.001,.066]],o,18,0,.112,0);z.rotation.z=-Math.PI/2,At(j,.012,.012,.045,o,0,0,0,8).rotation.x=Math.PI/2,Rt(j,.022,.028,.026,.003,o,.015,.215,0,1);let T=n("crank",M,-.3,y,0);Et(T,[0,0,0],[-.045,0,0],.011,o,8),Et(T,[-.045,0,0],[-.045,-.14,0],.01,o,8),At(T,.016,.014,.095,h,-.095,-.14,0,12).rotation.z=Math.PI/2;let Z=n("burner",M,0,.29,0);At(Z,.082,.062,.045,o,0,.022,0,14),le(Z,.072,.012,o,0,.045,0,14,6).rotation.x=Math.PI/2,Et(Z,[-.14,.015,-.06],[0,.015,0],.01,o,8);let ct=xt("#6f8fd8",{emissive:"#6f8fd8",emissiveIntensity:.85,transparent:!0,opacity:.7,flatShading:!0}),at=[];for(let[ut,St,ft]of[[-.032,.024,.055],[.036,.012,.05],[-.005,-.035,.052]]){let Ut=new oe(new ms(.022,ft,8),ct);Ut.position.set(ut,.072,St),Ut.castShadow=!1,Z.add(Ut),at.push([Ut,ft])}let J=-.66,K=-.14,tt=.145,Q=n("tank",e,J,0,K);ee(Ce(Q,[[.092,0],[.112,.005],[.112,.042],[.145,.065],[.145,.34],[.132,.41],[.068,.46],[.042,.465]],l,18),.06);for(let ut of[.85,2.3,-2.3,-.85])Et(Q,[Math.cos(ut)*.088,.455,Math.sin(ut)*.088],[Math.cos(ut)*.086,.545,Math.sin(ut)*.086],.011,l,6);le(Q,.088,.011,l,0,.545,0,16,6).rotation.x=Math.PI/2,At(Q,.014,.016,.055,o,0,.49,0,8),At(Q,.028,.028,.01,o,0,.522,0,10),fe(Q,[[.02,.5,.01],[.18,.44,.05],[.24,.22,.08],[.3,.3,.08]],.01,u,16,6);let H=.1,nt=.9,st=.5,E=.3,w=.2,W=n("cage",e,st,0,0);for(let ut of[-.3,.3])Et(W,[ut,.006,-.17],[ut,.135,-.11],.008,o,5),Et(W,[ut,.006,.17],[ut,.135,.11],.008,o,5),Et(W,[ut,.008,-.17],[ut,.008,.17],.007,o,5);for(let ut=0;ut<6;ut++){let St=-.4+ut/5*.8,ft=le(W,w,.006,o,St,E,0,16,5);ft.rotation.y=Math.PI/2}for(let ut=0;ut<8;ut++){let St=ut/8*Ot+.15,ft=E+Math.sin(St)*w,Ut=Math.cos(St)*w;Et(W,[-.4,ft,Ut],[.4,ft,Ut],.0055,o,5)}let O=n("sack",e,.54,0,.31);ee(Ce(O,[[.001,0],[.13,0],[.155,.08],[.145,.22],[.132,.3],[.148,.32],[.125,.29]],d,14),.06);let b=le(O,.138,.022,d,0,.31,0,14,6);b.rotation.x=Math.PI/2,te(O,.24,.11,.24,f,0,.295,0,12,7);let C=n("puffs",e),X=new gi(1,6,4),G=[xt("#fcfaf4",{roughness:.65}),xt("#efe7d2",{roughness:.68}),xt("#e2d6b6",{roughness:.72})],Y=.55,$=2.75,I=1/120,dt=Math.round(($-Y)/I),it=90,et=[];for(let ut=0;ut<it;ut++){let St=G[ut<8?2:ut%2],ft=new oe(X,St);ft.castShadow=!1,ft.position.set(g+.275,y,0),ft.scale.setScalar(1e-4),ft.visible=!1,C.add(ft);let Ut=.8+t()*.45,Pt=t()*.07,Yt=1.65+t()*1,vt=g+.275+(t()-.5)*.02,jt=y+(t()-.5)*.08,Vt=(t()-.5)*.08,ae=1.2+t()*1,Mt=.5+t()*1.1,Ft=(t()-.5)*.5,Gt=t()*Ot,Lt=t()*Ot,qt=(t()-.5)*14,q=[];for(let he=0;he<=dt;he++){if(he*I<Pt){q.push([vt,jt,Vt]);continue}q.push([vt,jt,Vt]);let me=jt;Mt-=9.8*I,vt+=ae*I,jt+=Mt*I,Vt+=Ft*I,vt>nt-.03&&vt-ae*I<=nt-.03&&jt<E+w&&(vt=nt-.03,ae=-Math.abs(ae)*.3),vt>=H&&vt<=nt&&Math.abs(Vt)<=.165&&me>=.095&&jt<.105?(jt=.105,-Mt>.35?(Mt*=-.28,ae*=.65,Ft*=.65):(Mt=0,ae*=.6,Ft*=.6)):jt<.024&&(jt=.024,-Mt>.35?(Mt*=-.28,ae*=.58,Ft*=.58):(Mt=0,ae*=.82,Ft*=.82))}et.push({mesh:ft,sizeMul:Ut,delay:Pt,dieT:Yt,yaw:Gt,pitch:Lt,spin:qt,frames:q})}let ot=n("smoke",e),pt=new gi(1,7,5),Dt=[];for(let ut=0;ut<5;ut++){let St=xt("#dcd4c4",{transparent:!0,depthWrite:!1,opacity:.62}),ft=new oe(pt,St);ft.castShadow=!1,ft.position.set(g+.275,y,0),ft.scale.setScalar(1e-4),ft.visible=!1,ot.add(ft),Dt.push({mesh:ft,mat:St,ox:.12+ut*.11,oy:y-.02+(t()-.5)*.1,oz:(t()-.5)*.18,baseR:.08+t()*.05})}let Tt=2.9;return i(Tt,(ut,St,ft,Ut=1)=>{let Pt=Ot*.25*ut;P.rotation.x=Pt,T.rotation.x=Pt;let Yt=ft?Ut:1;if(!ft){R.rotation.z=.72+.03*Ge(ut,4.5),at.forEach(([Lt,qt],q)=>{let he=1+.1*Ge(ut+q*.21,5.2);Lt.scale.set(he,he,he),Lt.position.y=.048+qt*he*.45}),et.forEach(Lt=>{Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4)}),Dt.forEach(Lt=>{Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4)});return}let vt=St*Tt;if(vt<.55)R.rotation.z=.72+.03*Ge(ut,4.5)*Yt-1.6*Ve(lt(vt,0,.45));else if(vt<1.35){let Lt=lt(vt,.55,.68),qt=lt(vt,.68,1.35),q=Math.abs(Math.sin(Ot*1.4*qt))*Math.exp(-3.8*qt)*.25;R.rotation.z=(.72-1.6)*(1-kt(Lt))+.72*kt(Lt)-q}else R.rotation.z=.72+.03*Ge(ut,4.5)*Yt;let jt=vt<.45?.005*kt(lt(vt,.05,.45))*Math.sin(vt*95):0,Vt=vt>=.45&&vt<.55?-.01*kt(lt(vt,.45,.55)):0,ae=lt(vt,.55,1.55),Mt=vt>=.55&&vt<1.6?-.08*Math.exp(-3.6*ae)*Math.cos(Ot*1.15*ae)*(1-kt(lt(ae,.75,1))):0,Ft=.06*Jt(lt(vt,.55,.65));if(M.scale.set(1+Ft*.5,1-Ft,1+Ft*.5),M.position.set(g+jt+Vt+Mt,Math.abs(jt)*.25,jt*.4),vt>=.55&&vt<2.75){let Lt=Gn(lt(vt,.55,.67)),qt=lt(vt,.67,1.55),q=qt>0&&qt<1?on(qt,2.4,4.6)*.35:0,he=kt(lt(vt,1.65,2.68)),Ne=(1.9*Lt*(1-.48*kt(lt(vt,.67,1.15)))+q)*(1-he);j.rotation.z=-Math.max(0,Math.min(2.05,Ne))}if(vt>=.55&&vt<1.65){let Lt=lt(vt,.55,1.65),qt=.08*on(Lt,2,4)*(1-kt(lt(Lt,.72,1)));Q.rotation.z=qt,Q.position.y=tt*Math.abs(Math.sin(qt))}let Gt=1-kt(lt(St,.92,.98));at.forEach(([Lt,qt],q)=>{let he=1+.09*Gt*Math.sin(vt*18+q*2.1);Lt.scale.set(he,he,he),Lt.position.y=.048+qt*he*.45}),Dt.forEach((Lt,qt)=>{let q=lt(vt,.55+qt*.02,2.35+qt*.04);if(q<=0||q>=1){Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4);return}Lt.mesh.visible=!0,Lt.mesh.position.set(Lt.ox+q*.55,Lt.oy+q*.42,Lt.oz*(.6+q)),Lt.mesh.scale.setScalar(Lt.baseR*(.65+2.2*q)),Lt.mat.opacity=.62*Math.sin(Math.PI*q)*(1-.5*q)}),et.forEach(Lt=>{let qt=vt-Y;if(qt<Lt.delay||vt>=Lt.dieT){Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4);return}let q=Math.min(dt,Math.max(0,Math.floor(qt/I))),[he,Ne,me]=Lt.frames[q],gt=lt(vt,Lt.dieT-.25,Lt.dieT),bt=Lt.sizeMul*(1-gt);if(bt<=.02){Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4);return}Lt.mesh.visible=!0,Lt.mesh.position.set(he,Ne,me),Lt.mesh.rotation.set(Lt.pitch+qt*Lt.spin,Lt.yaw+qt*Lt.spin*.7,0),Lt.mesh.scale.set(.0176*bt,.0096*bt,.0104*bt)})})}function Fm(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Cd(r={}){let t=Fm(r.seed??87),{root:e,stage:n,part:i,finish:s}=xe("phone-booth",r),a=wt("#a49d8d","concrete",{age:.5,fade:.14,flatShading:!0,normalScale:.45}),o=se((gt,bt)=>{gt.fillStyle="#9aa3a6",gt.fillRect(0,0,bt,bt);let yt=gt.createLinearGradient(0,bt*.8,0,bt);yt.addColorStop(0,"rgba(116,74,46,0)"),yt.addColorStop(.45,"rgba(118,78,48,0.44)"),yt.addColorStop(1,"rgba(92,62,42,0.74)"),gt.fillStyle=yt,gt.fillRect(0,bt*.8,bt,bt*.2);for(let zt=0;zt<36;zt++){let re=zt*89%499/499*bt,Ht=bt*(.76+zt*37%100/420);gt.fillStyle=zt%2?"rgba(132,74,40,0.48)":"rgba(92,82,66,0.36)",gt.fillRect(re,Ht,4+zt%5*3,10+zt%6*6)}for(let zt=0;zt<32;zt++){let re=zt*151%503/503*bt;gt.fillStyle=zt%2?"rgba(218,224,228,0.20)":"rgba(110,118,122,0.16)",gt.fillRect(re,0,2,bt)}},512),l=wt(xt("#ffffff",{map:o,flatShading:!0}),"zinc",{age:.52,fade:.12,flatShading:!0,metalness:.6,normalScale:.3}),c=wt("#929a9e","zinc",{age:.48,fade:.12,flatShading:!0,metalness:.58,normalScale:.28}),h=wt("#b6bcc0","zinc",{age:.28,fade:.08,flatShading:!0,metalness:.66,normalScale:.22}),u=se((gt,bt)=>{gt.fillStyle="#2b3f66",gt.fillRect(0,0,bt,bt);for(let yt=0;yt<30;yt++){let zt=yt%4,re=yt*113%487/487*bt,Ht=zt===0?3:zt===1?bt-16:re,ce=zt===2?3:zt===3?bt-16:re;gt.fillStyle=yt%3===0?"rgba(136,78,44,0.42)":"rgba(166,174,182,0.40)",gt.fillRect(Ht,ce,7+yt%4*4,5+yt%3*3)}},512),d=wt(xt("#ffffff",{map:u,flatShading:!0}),"enamel",{age:.4,fade:.15,flatShading:!0,metalness:.28,normalScale:.24}),m=se((gt,bt)=>{gt.fillStyle="#2b3f66",gt.fillRect(0,0,bt,bt),gt.save(),gt.translate(bt*.2,bt*.5),gt.scale(.28,1.85),gt.rotate(-.55),gt.fillStyle="#edeae0",gt.beginPath(),gt.roundRect(-52,-16,104,24,10),gt.fill(),gt.beginPath(),gt.roundRect(-56,-4,30,34,8),gt.roundRect(26,-4,30,34,8),gt.fill(),gt.restore(),gt.save(),gt.fillStyle="#efeae0",gt.textAlign="center",gt.textBaseline="middle",gt.translate(bt*.58,bt*.51),gt.scale(.36,2.25),gt.font='bold 124px "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif',gt.fillText("\uACF5\uC911\uC804\uD654",0,0),gt.restore();for(let yt=0;yt<18;yt++){let zt=yt*127%491/491*bt,re=yt%2?4:bt-12;gt.fillStyle=yt%3?"rgba(164,170,178,0.40)":"rgba(136,78,44,0.38)",gt.fillRect(zt,re,9+yt%4*4,5)}},512),_=wt(xt("#ffffff",{map:m,flatShading:!0}),"enamel",{age:.38,fade:.15,flatShading:!0,metalness:.24,normalScale:.22}),p=se((gt,bt)=>{gt.fillStyle="#cfe0df",gt.fillRect(0,0,bt,bt),gt.save();for(let[zt,re,Ht]of[[.18,.075,.36],[.34,.035,.26],[.76,.055,.3]])gt.fillStyle=`rgba(255,255,255,${Ht})`,gt.beginPath(),gt.moveTo((zt-.16)*bt,0),gt.lineTo((zt-.16+re)*bt,0),gt.lineTo((zt+.24+re)*bt,bt),gt.lineTo((zt+.24)*bt,bt),gt.closePath(),gt.fill();gt.restore();let yt=gt.createLinearGradient(0,bt*.84,0,bt);yt.addColorStop(0,"rgba(155,150,136,0)"),yt.addColorStop(1,"rgba(155,150,136,0.32)"),gt.fillStyle=yt,gt.fillRect(0,bt*.84,bt,bt*.16);for(let[zt,re,Ht,ce,ie]of[[.24,.42,.16,.17,-.05],[.72,.3,.13,.14,.08],[.64,.72,.12,.09,-.04]])gt.save(),gt.translate(zt*bt,re*bt),gt.rotate(ie),gt.fillStyle="rgba(246,243,235,0.88)",gt.beginPath(),gt.moveTo(-Ht*bt/2,-ce*bt/2),gt.lineTo(Ht*bt*.46,-ce*bt*.48),gt.lineTo(Ht*bt*.5,ce*bt*.25),gt.lineTo(Ht*bt*.12,ce*bt*.46),gt.lineTo(-Ht*bt*.38,ce*bt*.38),gt.closePath(),gt.fill(),gt.fillStyle="rgba(182,175,160,0.45)",gt.fillRect(-Ht*bt*.34,-ce*bt*.22,Ht*bt*.55,6),gt.fillRect(-Ht*bt*.34,-ce*bt*.04,Ht*bt*.42,5),gt.restore()},512),v=xt("#ffffff",{map:p,transparent:!0,opacity:.2,depthWrite:!1,roughness:.12,metalness:.08,side:ye}),f=xt("#ece7d8",{transparent:!0,opacity:.74,depthWrite:!1,roughness:.85,side:ye}),g=se((gt,bt)=>{gt.fillStyle="#e3d8bd",gt.fillRect(0,0,bt,bt);let yt=gt.createRadialGradient(bt*.5,bt*.48,bt*.08,bt*.5,bt*.48,bt*.3);yt.addColorStop(0,"rgba(72,62,48,0.44)"),yt.addColorStop(1,"rgba(72,62,48,0)"),gt.fillStyle=yt,gt.fillRect(0,0,bt,bt),gt.fillStyle="#2b3f66",gt.fillRect(bt*.18,bt*.1,bt*.64,bt*.1),gt.fillStyle="#eae4d4",gt.fillRect(bt*.24,bt*.135,bt*.52,bt*.03)},512),y=wt(xt("#ffffff",{map:g,flatShading:!0}),"bakelite",{age:.4,fade:.14,flatShading:!0,normalScale:.24}),M=wt("#2e2b28","bakelite",{age:.35,fade:.12,flatShading:!0,normalScale:.22}),x=wt("#282624","rubber",{age:.3,fade:.1,flatShading:!1,normalScale:.25}),S=se((gt,bt)=>{gt.fillStyle="#cdb66a",gt.fillRect(0,0,bt,bt),gt.fillStyle="#484336",gt.fillRect(0,0,bt*.14,bt),gt.strokeStyle="rgba(74,64,46,0.65)",gt.lineWidth=6,gt.strokeRect(bt*.22,bt*.14,bt*.66,bt*.72),gt.fillStyle="#433a2c",gt.textAlign="center",gt.textBaseline="middle",gt.font='bold 46px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',gt.fillText("\uC804\uD654\uBC88\uD638\uBD80",bt*.55,bt*.42)},256),L=wt(xt("#ffffff",{map:S,flatShading:!0}),"textile",{age:.45,fade:.16,flatShading:!0,normalScale:.25}),D=wt("#b49a5a","zinc",{age:.25,fade:.08,flatShading:!0,metalness:.68,normalScale:.18}),A=se((gt,bt)=>{gt.fillStyle="#2c2926",gt.fillRect(0,0,bt,bt),gt.fillStyle="#d9d0b8",gt.beginPath(),gt.arc(bt/2,bt/2,bt*.42,0,Ot),gt.fill(),gt.fillStyle="#2e2b28",gt.beginPath(),gt.arc(bt/2,bt/2,bt*.19,0,Ot),gt.fill();for(let yt=0;yt<10;yt++){let zt=-.35+yt*.44;gt.fillStyle="#25221f",gt.beginPath(),gt.arc(bt/2+Math.cos(zt)*bt*.31,bt/2+Math.sin(zt)*bt*.31,bt*.052,0,Ot),gt.fill()}},256),B=xt("#ffffff",{map:A,roughness:.42,flatShading:!0}),R=i("base",n),P=Rt(R,.98,.06,.98,.012,a,0,.03,0,1);ee(P,.07);let N=i("frame",n),k=.06,j=2.03,z=k+j/2,T=.445;for(let gt of[-1,1])for(let bt of[-1,1]){let yt=Rt(N,.056,j,.056,.005,l,gt*T,z,bt*T,1);ee(yt,.06)}ee(Rt(N,.25,j,.056,.005,l,0,z,-T,1),.06);let Z=.45,ct=.88;for(let gt of[k+.024,Z,ct,k+j-.022]){Rt(N,.84,.042,.042,.004,l,0,gt,-T,1);for(let bt of[-1,1])Rt(N,.042,.042,.84,.004,l,bt*T,gt,0,1)}Rt(N,.84,.042,.044,.004,l,0,k+j-.022,T,1),Rt(N,.84,.02,.048,.003,c,0,k+.01,T,1);for(let gt of[-1,1])Rt(N,.036,j-.04,.044,.004,l,gt*.368,z,T,1),ne(N,.054,j-.06,.018,c,gt*.405,z,T);let at=i("roof",N,0,k+j,0),J=Rt(at,1.03,.16,1.03,.008,d,0,.08,0,1);ee(J,.05),ne(at,.9,.132,.008,_,0,.08,.517);let K=i("lamp",at,0,-.018,0);Rt(K,.56,.024,.14,.004,h,0,.012,0,1);let tt=xt("#f3f0e0",{emissive:"#000000",emissiveIntensity:0,roughness:.35,flatShading:!0}),Q=At(K,.018,.018,.48,tt,0,-.008,0,10);Q.rotation.z=Math.PI/2;let H=xt("#fff8d6",{transparent:!0,opacity:.72,emissive:"#f6efc8",emissiveIntensity:.9,depthWrite:!1}),nt=ne(K,.5,.044,.056,H,0,-.008,0);nt.castShadow=!1,nt.visible=!1,e.userData.nightLights=[{material:tt,dayColor:new ue("#000000"),dayIntensity:0,duskColor:new ue("#f6f1d8"),duskIntensity:1.1}];let st=j-.06,E=k+j/2,w=i("glassL",N,-T,0,0);ne(w,.008,st,.83,v,0,E,0).castShadow=!1;let W=ne(w,.002,.17,.13,f,-.006,1.38,.14);W.rotation.x=.06,W.castShadow=!1;let O=ne(w,.002,.11,.09,f,-.006,1.06,-.18);O.rotation.x=-.08,O.castShadow=!1;let b=i("glassR",N,T,0,0);ne(b,.008,st,.83,v,0,E,0).castShadow=!1;let C=ne(b,.002,.15,.11,f,.006,1.48,.1);C.rotation.x=-.05,C.castShadow=!1;let X=i("glassBack",N,0,0,-T);ne(X,.83,st,.008,v,0,E,0).castShadow=!1;let G=.7,Y=1.96,$=i("door",N,-.35,k+.02,T);Rt($,.036,Y,.036,.004,l,.018,Y/2,0,1),Rt($,.036,Y,.036,.004,l,G-.018,Y/2,0,1),Rt($,G-.04,.036,.036,.004,l,G/2,Y-.018,0,1),Rt($,G-.04,.04,.036,.004,l,G/2,.02,0,1),Rt($,G-.04,.036,.036,.004,l,G/2,Z-(k+.02),0,1),Rt($,G-.04,.036,.036,.004,l,G/2,ct-(k+.02),0,1),ne($,G-.072,Y-.076,.008,v,G/2,Y/2,0).castShadow=!1;for(let gt of[-1,1])Et($,[G-.065,.9,gt*.036],[G-.065,1.18,gt*.036],.009,h,8),Et($,[G-.065,.92,0],[G-.065,.92,gt*.036],.007,h,6),Et($,[G-.065,1.16,0],[G-.065,1.16,gt*.036],.007,h,6);for(let gt of[.28,.96,1.64])At($,.01,.01,.048,h,0,gt,.018,8);let I=1.15,dt=1.38,it=-T+.028+.012+.074*I,et=i("phone",N,0,dt,it);Rt(et,.28*I,.42*I,.02,.004,c,0,0,-.074*I-.01,1);let ot=Rt(et,.235*I,.355*I,.148*I,.014,y,0,0,0,1);ee(ot,.05),Rt(et,.072*I,.036*I,.022*I,.004,h,.052*I,.145*I,.07*I,1),ne(et,.006*I,.022*I,.008*I,"#1f1d1b",.052*I,.145*I,.08*I);let pt=At(et,.058*I,.062*I,.018*I,B,0,-.005*I,.078*I,16);pt.rotation.x=Math.PI/2,Et(et,[.036*I,-.042*I,.088*I],[.056*I,-.028*I,.092*I],.004*I,h,6),Rt(et,.082*I,.064*I,.02*I,.004,h,.036*I,-.118*I,.072*I,1),ne(et,.062*I,.046*I,.01*I,"#221f1c",.036*I,-.118*I,.08*I),Rt(et,.026*I,.044*I,.026*I,.003,h,-.125*I,.055*I,.01*I,1),Et(et,[-.132*I,.055*I,.01*I],[-.155*I,.075*I,.025*I],.006*I,h,6),Et(et,[-.132*I,.055*I,.01*I],[-.155*I,.075*I,-.005*I],.006*I,h,6);let Dt=[];for(let gt=0;gt<2;gt++){let bt=xt("#e8dec4",{transparent:!0,opacity:0,depthWrite:!1}),yt=le(et,.045,.0032,bt,0,.02,.12*I,20,6);yt.castShadow=!1,yt.visible=!1,yt.scale.setScalar(1e-4),Dt.push([yt,bt,gt])}let Tt=[-.148*I,.065*I,.01*I],ut=i("handset",et,Tt[0],Tt[1],Tt[2]);Rt(ut,.028*I,.175*I,.028*I,.006,M,-.004*I,-.055*I,.002,1);let St=At(ut,.026*I,.03*I,.034*I,M,.012*I,.032*I,.002,12);St.rotation.z=-Math.PI/2-.18;let ft=At(ut,.026*I,.029*I,.034*I,M,.012*I,-.145*I,.002,12);ft.rotation.z=-Math.PI/2+.18;let Ut=[-.105*I,-.165*I,.012*I],Pt=i("cord",et,Ut[0],Ut[1],Ut[2]);for(let gt=0;gt<11;gt++){let bt=le(Pt,.011*I,.0038*I,x,-.022*I*Math.sin(gt/10*Math.PI),-gt*.013*I,.004*Math.cos(gt),8,4);bt.rotation.x=Math.PI/2+.16}let Yt=i("shelf",N,0,.94,-T+.028),vt=new He;vt.moveTo(-.27,0),vt.absarc(0,0,.27,Math.PI,Ot,!1),vt.closePath();let jt=new Xe(vt,{depth:.016,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:1,curveSegments:12});jt.rotateX(-Math.PI/2);let Vt=new oe(jt,c);Vt.castShadow=!0,Vt.receiveShadow=!0,Yt.add(Vt),ee(Vt,.06),Et(Yt,[0,-.004,.17],[0,-.095,.015],.009,l,6);let ae=Rt(Yt,.19,.04,.24,.004,L,.04,.036,.12,1);ae.rotation.y=.28,ee(ae,.05);let Mt=ne(Yt,.178,.03,.228,"#e3dac2",.04,.036,.12);Mt.rotation.y=.28;let Ft=i("coins",n),Gt=.014,Lt=.0035,qt=[.036*I,dt-.118*I,it+.088*I],q=1/60,he=140,Ne=[];for(let gt=0;gt<8;gt++){let bt=At(Ft,Gt,Gt,Lt,D,qt[0],qt[1],qt[2],12);bt.visible=!1,bt.scale.setScalar(1e-4);let yt=gt===2||gt===5,zt=.5+gt*.04,re=1.65+gt%4*.16+Math.floor(gt/4)*.22,Ht=qt[0],ce=qt[1],ie=qt[2],ge=yt?gt===2?-.06:.14:(t()-.5)*.55,Oe=.35+t()*.45,Ye=yt?1.18+(gt===5?.22:0):.38+t()*.52,mn=4+t()*8,Rn=(t()-.5)*10,Bn=[[Ht,ce,ie,0,0]],gn=0,cn=0;for(let Ze=1;Ze<=he;Ze++){Oe-=9.8*q,Ht+=ge*q,ce+=Oe*q,ie+=Ye*q,yt?(Ht<-.28&&(Ht=-.28,ge=Math.abs(ge)*.4),Ht>.3&&(Ht=.3,ge=-Math.abs(ge)*.4)):(Ht<-.4&&(Ht=-.4,ge=Math.abs(ge)*.45),Ht>.4&&(Ht=.4,ge=-Math.abs(ge)*.45),ie>.4&&(ie=.4,Ye=-Math.abs(Ye)*.45));let Sn=Math.abs(Ht)<.49&&Math.abs(ie)<.49;Math.hypot(ge,Oe,Ye)>.05?(gn+=mn*q,cn+=Rn*q):(gn*=.55,cn*=.55);let Cn=(Math.abs(Math.sin(gn))+Math.abs(Math.sin(cn)))*Gt,V=(Sn?k:0)+Math.max(Lt*.5,Math.min(Gt,Cn))+.0015;ce<=V&&(ce=V,Math.abs(Oe)>.14?(Oe=-Oe*.3,ge*=.78,Ye*=.8):(Oe=0,ge*=.9,Ye*=.9,Math.hypot(ge,Ye)<.04&&(ge=0,Ye=0))),Bn.push([Ht,ce,ie,gn,cn])}Ne.push({mesh:bt,spawnT:zt,dieT:re,frames:Bn})}let me=2.6;return s(me,(gt,bt,yt,zt=1)=>{let re=yt?zt:1,Ht=bt*me,ce=gt>0?gt%4.6:0,ie=re>0&&ce>4.32&&ce<4.52?.02*re*Jt(lt(ce,4.32,4.52)):0;if(!yt){et.position.set(0,dt,it),N.position.set(0,0,0),ut.position.set(Tt[0],Tt[1],Tt[2]),ut.rotation.set(0,0,ie),Pt.scale.set(1,1,1),Pt.rotation.set(0,0,0),$.rotation.y=0,nt.visible=!1,Dt.forEach(([rt,ht])=>{rt.visible=!1,rt.position.set(0,.02,.12*I),rt.scale.setScalar(1e-4),ht.opacity=0}),Ne.forEach(rt=>{rt.mesh.visible=!1,rt.mesh.position.set(qt[0],qt[1],qt[2]),rt.mesh.rotation.set(0,0,0),rt.mesh.scale.setScalar(1e-4)});return}let ge=.032*Jt(lt(Ht,.03,.16)),Oe=.048*Jt(lt(Ht,.2,.37)),Ye=kt(lt(Ht,0,.08))*(1-kt(lt(Ht,.36,.55))),mn=.004*Ye*Math.sin(Ht*96),Rn=.003*Ye*Math.cos(Ht*112);et.position.set(mn,dt+Math.abs(mn)*.4,it+Rn),N.position.set(mn*.5,0,Rn*.5),Dt.forEach(([rt,ht,Ct])=>{let It=lt(Ht,Ct===0?.02:.14,Ct===0?.28:.4);if(It<=0||It>=1||Ht>=.4){rt.visible=!1,rt.position.set(0,.02,.12*I),rt.scale.setScalar(1e-4),ht.opacity=0;return}rt.visible=!0,rt.position.set(0,.02,.12*I+It*.22),rt.scale.setScalar(.65+It*2.12),ht.opacity=.68*(1-It)});let Bn=Gn(lt(Ht,.4,.85),1.5),gn=kt(lt(Ht,.85,1.9)),cn=Ht>.85&&Ht<2.25?on(lt(Ht,.85,2.25),2.8,4.8)*(1-kt(lt(Ht,1.9,2.25)))*.16:0,Ze=Math.max(0,Bn*(1-gn)+cn);ut.position.set(Tt[0]+.05*Ze,Tt[1]+.12*Ze,Tt[2]+.35*Ze),ut.rotation.set(-.32*Ze,.28*Ze,ie+ge+Oe-.42*Ze);let Sn=1+1.5*Math.min(1,Ze);Pt.scale.set(1/Math.sqrt(Sn),Sn,1/Math.sqrt(Sn)),Pt.rotation.x=-.58*Ze,Pt.rotation.z=.15*Ze;let We=Gn(lt(Ht,.45,.85),1.45),Cn=kt(lt(Ht,.9,1.95)),V=Ht>.9&&Ht<2.3?on(lt(Ht,.9,2.3),2.5,4.4)*(1-kt(lt(Ht,1.95,2.3)))*.18:0,_t=Math.max(0,.6*We*(1-Cn)+V);$.rotation.y=-_t;let U=Ht>=.52&&Ht<.6||Ht>=.68&&Ht<.76||Ht>=.86&&Ht<.96;nt.visible=U,Ne.forEach(rt=>{if(Ht<rt.spawnT||Ht>=rt.dieT||bt>=.95){rt.mesh.visible=!1,rt.mesh.position.set(qt[0],qt[1],qt[2]),rt.mesh.scale.setScalar(1e-4);return}let ht=Ht-rt.spawnT,Ct=Math.min(he,Math.max(0,Math.floor(ht/q))),[Bt,mt,It,Zt,Qt]=rt.frames[Ct],$t=kt(lt(Ht,rt.dieT-.18,rt.dieT)),Wt=Math.max(.001,1-$t);rt.mesh.visible=!0,rt.mesh.position.set(Bt,mt,It),rt.mesh.rotation.set(Zt,0,Qt),rt.mesh.scale.setScalar(Wt)})})}function Pd(r={}){let{stage:t,part:e,finish:n}=xe("cargo-bike",r),i=se((Mt,Ft)=>{Mt.fillStyle="#2d2b29",Mt.fillRect(0,0,Ft,Ft);for(let Lt=0;Lt<48;Lt++){let qt=Lt*101%499/499*Ft,q=Lt*179%503/503*Ft;Mt.fillStyle=Lt%3===0?"rgba(142,78,42,0.58)":"rgba(138,136,128,0.44)",Mt.fillRect(qt,q,7+Lt%5*4,4+Lt%3*3)}let Gt=Mt.createLinearGradient(0,Ft*.76,0,Ft);Gt.addColorStop(0,"rgba(128,108,82,0)"),Gt.addColorStop(1,"rgba(124,104,78,0.52)"),Mt.fillStyle=Gt,Mt.fillRect(0,Ft*.76,Ft,Ft*.24)},512),s=wt(xt("#ffffff",{map:i,flatShading:!0}),"enamel",{age:.6,fade:.14,flatShading:!0,metalness:.36,normalScale:.3}),a=se((Mt,Ft)=>{Mt.fillStyle="#2d2b29",Mt.fillRect(0,0,Ft,Ft),Mt.fillStyle="#6b2e2c",Mt.fillRect(0,Ft*.3,Ft,Ft*.07),Mt.fillRect(0,Ft*.63,Ft,Ft*.07),Mt.fillStyle="rgba(204,188,158,0.34)",Mt.fillRect(0,Ft*.48,Ft,Ft*.03);for(let Gt=0;Gt<24;Gt++){let Lt=Gt*131%499/499*Ft,qt=Gt*67%499/499*Ft;Mt.fillStyle="rgba(136,78,44,0.42)",Mt.fillRect(Lt,qt,9,5)}},512),o=wt(xt("#ffffff",{map:a,flatShading:!0}),"enamel",{age:.52,fade:.18,flatShading:!0,metalness:.32,normalScale:.26}),l=wt("#34312d","iron",{age:.48,fade:.12,flatShading:!0,metalness:.5,normalScale:.36}),c=wt("#423f3a","iron",{age:.58,fade:.14,flatShading:!0,metalness:.52,normalScale:.36}),h=wt("#8e8a82","zinc",{age:.34,fade:.1,flatShading:!0,metalness:.7,normalScale:.22}),u=wt("#7d7a73","zinc",{age:.32,fade:.1,flatShading:!0,metalness:.62,normalScale:.22}),d=se((Mt,Ft)=>{Mt.fillStyle="#272522",Mt.fillRect(0,0,Ft,Ft);for(let Gt=0;Gt<85;Gt++){let Lt=Gt*83%499/499*Ft,qt=Gt*139%509/509*Ft;Mt.fillStyle=Gt%2?"rgba(130,108,84,0.18)":"rgba(148,128,100,0.12)",Mt.beginPath(),Mt.ellipse(Lt,qt,10+Gt%5*4,4+Gt%3*2,.25,0,Ot),Mt.fill()}},512),m=wt(xt("#ffffff",{map:d,flatShading:!1}),"rubber",{age:.48,fade:.12,flatShading:!1,normalScale:.26}),_=wt("#2a2825","rubber",{age:.32,fade:.1,flatShading:!1,normalScale:.24}),p=wt("#6b2e2c","rubber",{age:.45,fade:.2,flatShading:!1,normalScale:.28}),v=wt("#e8e2d2","bakelite",{age:.34,fade:.12,flatShading:!0,normalScale:.22}),f=se((Mt,Ft)=>{Mt.fillStyle="#e8e2d2",Mt.fillRect(0,0,Ft,Ft);let Gt=Mt.createLinearGradient(0,Ft*.78,0,Ft);Gt.addColorStop(0,"rgba(138,118,90,0)"),Gt.addColorStop(1,"rgba(138,118,90,0.34)"),Mt.fillStyle=Gt,Mt.fillRect(0,Ft*.78,Ft,Ft*.22),Mt.save(),Mt.fillStyle="rgba(168,38,30,0.92)",Mt.textAlign="center",Mt.textBaseline="middle",Mt.font='bold 148px "AppleMyungjo", "Batang", "Malgun Gothic", serif',Mt.translate(Ft*.5,Ft*.5),Mt.scale(.86,1.12),Mt.rotate(-.03),Mt.fillText("\uB9C9\uAC78\uB9AC",0,0),Mt.restore()},512),g=wt(xt("#ffffff",{map:f,flatShading:!0}),"bakelite",{age:.32,fade:.12,flatShading:!0,normalScale:.22}),y=wt("#6b2e2c","bakelite",{age:.35,fade:.16,flatShading:!0,normalScale:.18}),M=.355,x=.022,S=M-x,L=.57,D=-.57,A=L-D,B=.02,R=-Math.atan2(B,A);function P(Mt,Ft,Gt,Lt,qt){let q=e(Mt,Ft,Gt,Lt,qt),he=le(q,S,x,m,0,0,0,20,7);ee(he,.06),le(q,S-.022,.009,u,0,0,0,18,5);let Ne=At(q,.02,.02,.072,u,0,0,0,10);Ne.rotation.x=Math.PI/2;for(let me=0;me<18;me++){let gt=me/18*Ot,bt=me%2?.022:-.022;Et(q,[Math.cos(gt)*.018,Math.sin(gt)*.018,bt],[Math.cos(gt)*(S-.024),Math.sin(gt)*(S-.024),0],.0026,u,5)}return q}function N(Mt,Ft,Gt,Lt,qt,q){let he=[];for(let gt=0;gt<=10;gt++){let bt=Lt+(qt-Lt)*(gt/10);he.push([Ft+Math.cos(bt)*(M+.022),Gt+Math.sin(bt)*(M+.022),0])}let me=fe(Mt,he,.022,q,10,5);me.scale.z=1.15,ee(me,.06);for(let gt of[-.044,.044]){let bt=he[0];Et(Mt,[Ft,Gt,gt],[bt[0],bt[1],gt*.55],.004,u,5)}}let k=e("bike",t,0,0,0),j=e("frame",k),z=[-.06,.315,0],T=[-.24,.79,0],Z=[.39,.59,0],ct=[.34,.81,0];ee(Et(j,z,T,.018,s,8),.06),ee(Et(j,z,Z,.02,s,8),.06),ee(Et(j,[-.225,.75,0],[.35,.77,0],.017,s,8),.06),ee(Et(j,[-.205,.67,0],[.37,.68,0],.015,s,8),.06),ee(Et(j,Z,ct,.023,s,10),.06);let at=At(j,.028,.028,.085,s,z[0],z[1],0,10);at.rotation.x=Math.PI/2;for(let Mt of[-.056,.056])Et(j,[z[0],z[1],Mt*.65],[D,M,Mt],.012,s,6),Et(j,[-.22,.74,Mt*.35],[D,M,Mt],.011,s,6);let J=Rt(j,.54,.135,.036,.008,o,-.31,.335,.052,1);J.rotation.z=-.075,ee(J,.06);let K=At(j,.095,.095,.038,s,z[0],z[1],.052,14);K.rotation.x=Math.PI/2,le(j,.072,.004,p,z[0],z[1],.07,14,4);let tt=At(j,.052,.052,.036,s,D,M,.052,12);tt.rotation.x=Math.PI/2,N(j,D,M,Math.PI*.15,Math.PI*1.04,s);let Q=P("wheelR",j,D,M,0),H=.755,nt=-.55,st=e("rack",j,nt,H,0);for(let Mt of[-.18,.18])Rt(st,.5,.02,.022,.004,l,0,0,Mt,1);for(let Mt of[-.24,0,.24])Rt(st,.022,.018,.36,.003,l,Mt,0,0,1);for(let Mt of[-.128,-.064,0,.064,.128])ne(st,.48,.012,.018,l,0,.003,Mt);Rt(st,.018,.052,.36,.003,l,.245,.026,0,1);for(let Mt of[-1,1])Et(st,[.09,-.008,Mt*.145],[D-nt,M-H,Mt*.062],.01,l,6),Et(st,[-.15,-.008,Mt*.145],[D-nt,M-H,Mt*.062],.01,l,6),Et(st,[.22,-.005,Mt*.1],[-.22-nt,.74-H,Mt*.025],.009,l,6);let E=e("load",st,0,.012,0);function w(Mt,Ft,Gt,Lt,qt,q,he){let Ne=Ie(Mt,Ft,Gt,0,Lt);Ne.rotation.y=he,ee(Rt(Ne,.22,.215,.15,.022,qt,0,.108,0,1),.05);for(let me of[.072,.144])Rt(Ne,.226,.014,.156,.004,qt,0,me,0,1);return Rt(Ne,.11,.042,.122,.012,qt,.045,.226,0,1),fe(Ne,[[-.082,.205,0],[-.08,.278,0],[-.022,.29,0],[.015,.242,0]],.013,qt,12,6),At(Ne,.022,.024,.032,qt,.058,.262,0,10),At(Ne,.026,.026,.024,q,.058,.286,0,10),Ne}let W=w(E,"jugLeft",0,-.09,v,v,.06),O=w(E,"jugRight",0,.09,g,y,-.06),b=fe(E,[[.06,-.012,-.185],[.06,.14,-.172],[.06,.26,-.09],[.06,.26,.09],[.06,.14,.172],[.06,-.012,.185]],.0065,_,16,5),C=fe(E,[[-.05,-.012,-.185],[-.05,.14,-.172],[-.05,.26,-.09],[-.05,.26,.09],[-.05,.14,.172],[-.05,-.012,.185]],.0065,_,16,5),X=[.365,.7,0],G=e("steer",j,X[0],X[1],X[2]),Y=L-X[0],$=M-X[1];Rt(G,.044,.03,.118,.005,h,.032,-.098,0,1);for(let Mt of[-.052,.052])fe(G,[[.032,-.1,Mt],[.105,-.22,Mt*1.04],[Y,$,Mt]],.012,s,10,6);N(G,Y,$,Math.PI*.18,Math.PI*1.02,s);let I=P("wheelF",G,Y,$,0);Et(G,[-.015,.09,0],[-.055,.32,0],.014,h,8),Et(G,[-.055,.32,0],[-.025,.34,0],.016,h,8),fe(G,[[-.14,.39,-.3],[-.07,.39,-.22],[-.025,.34,-.09],[-.025,.34,0],[-.025,.34,.09],[-.07,.39,.22],[-.14,.39,.3]],.011,h,18,6);for(let Mt of[-1,1])Et(G,[-.082,.39,Mt*.232],[-.172,.39,Mt*.312],.018,_,10),Et(G,[-.075,.375,Mt*.22],[-.125,.335,Mt*.285],.0055,h,5);let dt=[-.055,.405,.18],it=e("bell",G,dt[0],dt[1],dt[2]);At(it,.024,.026,.012,c,0,0,0,12);let et=te(it,.056,.036,.056,h,0,.014,0,12,6),ot=Ie(it,"bellLever",.016,.002,.016);Et(ot,[0,0,0],[.02,.004,.024],.004,h,5);let pt=[];for(let Mt=0;Mt<2;Mt++){let Ft=xt("#e8dec4",{transparent:!0,opacity:0,depthWrite:!1}),Gt=le(it,.022,.0022,Ft,0,.032,.035,16,5);Gt.castShadow=!1,Gt.visible=!1,Gt.scale.setScalar(1e-4),pt.push([Gt,Ft,Mt])}let Dt=e("saddle",j,-.25,.85,0);Et(Dt,[.01,-.07,0],[-.01,.02,0],.013,h,8);let Tt=te(Dt,.28,.075,.2,p,-.01,.048,0,14,8),ut=Tt.geometry.attributes.position;for(let Mt=0;Mt<ut.count;Mt++){let Ft=ut.getX(Mt),Gt=ut.getY(Mt),Lt=ut.getZ(Mt),q=1-.56*Math.max(0,Ft),he=Gt>0?Gt*.72+.14*Math.max(0,-Ft):Gt*.65;ut.setXYZ(Mt,Ft,he,Lt*q)}Tt.geometry.computeVertexNormals(),ee(Tt,.06);for(let Mt of[-.052,.052])At(Dt,.016,.018,.048,c,-.085,.01,Mt,8);let St=e("crank",j,z[0],z[1],0),ft=At(St,.078,.078,.01,c,0,0,.046,14);ft.rotation.x=Math.PI/2,Et(St,[0,0,.068],[.02,-.155,.076],.01,h,6),Rt(St,.092,.024,.068,.004,_,.02,-.155,.125,1),Et(St,[0,0,-.068],[-.02,.155,-.076],.01,h,6),Rt(St,.092,.024,.068,.004,_,-.02,.155,-.125,1);let Pt=e("stand",j,D,.33,0),Yt=-.35;for(let Mt of[-1,1])Et(Pt,[0,0,Mt*.075],[-.045,Yt,Mt*.145],.01,c,6),Et(Pt,[-.045,Yt,Mt*.145],[.015,Yt,Mt*.145],.01,c,6);Et(Pt,[-.045,Yt,-.145],[-.045,Yt,.145],.01,c,6),Et(Pt,[-.018,-.18,-.11],[-.018,-.18,.11],.008,c,6);let vt=2.8,jt=new F,Vt=[];for(let Mt of[I,Q,Pt])Mt.traverse(Ft=>{Ft.isMesh&&Vt.push(Ft)});function ae(){k.updateMatrixWorld(!0);let Mt=1/0;for(let Ft=0;Ft<Vt.length;Ft++){let Gt=Vt[Ft],Lt=Gt.geometry.attributes.position,qt=Gt.matrixWorld;for(let q=0;q<Lt.count;q++){let he=jt.fromBufferAttribute(Lt,q).applyMatrix4(qt).y;he<Mt&&(Mt=he)}}Mt<.001&&(k.position.y+=.001-Mt)}return n(vt,(Mt,Ft,Gt,Lt=1)=>{let qt=Gt?Lt:1,q=Ft*vt,he=Mt>0?Mt%5.2:0,Ne=qt>0&&he>4.92&&he<5.14?.02*qt*Jt(lt(he,4.92,5.14)):0;if(!Gt){k.position.set(0,B*.5,0),k.rotation.set(0,0,R),G.rotation.y=Ne,pt.forEach(([We,Cn])=>{We.visible=!1,We.position.set(0,.032,.035),We.scale.setScalar(1e-4),Cn.opacity=0});return}let me=Jt(lt(q,.04,.15))+Jt(lt(q,.18,.3));ot.rotation.y=-.55*me;let gt=kt(lt(q,.04,.1))*(1-kt(lt(q,.26,.4)));et.position.set(.004*gt*Math.sin(q*110),.014+.003*gt*Math.cos(q*95),0);let bt=.01*(Jt(lt(q,.08,.2))+.7*Jt(lt(q,.22,.34)));pt.forEach(([We,Cn,V])=>{let rt=lt(q,V===0?.03:.15,V===0?.23:.35);if(rt<=0||rt>=1||q>=.35){We.visible=!1,We.position.set(0,.032,.035),We.scale.setScalar(1e-4),Cn.opacity=0;return}We.visible=!0,We.position.set(0,.032+rt*.03,.035+rt*.09),We.scale.setScalar(.65+rt*2.07),Cn.opacity=.68*(1-rt)});let yt=Ve(lt(q,.35,.55)),zt=Ve(lt(q,2.1,2.45)),re=yt*(1-zt);Pt.rotation.z=-1.4*re;let Ht=R*(1-re),ce=B*.5*(1-re),ie=.035*Jt(lt(q,.5,.59)),ge=.035*Jt(lt(q,2.38,2.48)),Oe=ie+ge;k.scale.set(1+Oe*.5,1-Oe,1+Oe*.5);let Ye=0;if(q>=.55&&q<1.25)Ye=.38*Gn(lt(q,.55,1.25),1.35);else if(q>=1.25&&q<2.12){let We=lt(q,1.25,2.12);Ye=.38*on(We,1.85,3.6)*(1-kt(lt(We,.78,1)))}let mn=Ne;if(q>=.55&&q<1.25)mn+=-.5*Gn(lt(q,.55,1.25),1.2);else if(q>=1.25&&q<2.12){let We=lt(q,1.25,2.12);mn+=-.5*on(We,1.85,3.8)*(1-kt(lt(We,.78,1)))}G.rotation.y=mn;let Rn=Ve(lt(q,.55,1.25)),Bn=kt(lt(q,2.45,2.62)),gn=.15*Rn*(1-Bn),cn=-gn/M;I.rotation.z=cn,Q.rotation.z=cn;let Ze=.06*Jt(lt(q,.76,1.28));O.position.set(0,bt,.09+Ze),O.rotation.x=.16*(Ze/.06),W.position.set(0,bt*.8,-.09+Ze*.22);let Sn=1+Ze/.37*.45;b.scale.z=Sn,C.scale.z=Sn,k.rotation.set(Ye,0,Ht),k.position.set(gn,ce,0),ae()})}function Id(r,t,e,n=8){let i=[],s=[],a=[];t.forEach(([d,m,_,p,v],f)=>{for(let g=0;g<=n;g++){let y=g/n*Ot;if(i.push(d+Math.sin(y)*p,m+Math.cos(y)*v,_),s.push(g/n,f/(t.length-1)),f&&g){let M=f*(n+1)+g;a.push(M-n-2,M,M-n-1,M-n-2,M-1,M)}}});let o=i.length/3;i.push(t[0][0],t[0][1],t[0][2]),s.push(.5,0);for(let d=0;d<n;d++)a.push(o,d,d+1);let l=i.length/3,c=(t.length-1)*(n+1),h=t[t.length-1];i.push(h[0],h[1],h[2]),s.push(.5,1);for(let d=0;d<n;d++)a.push(l,c+d+1,c+d);let u=new be;return u.setIndex(a),u.setAttribute("position",new Xt(i,3)),u.setAttribute("uv",new Xt(s,2)),u.computeVertexNormals(),_e(r,u,e)}function Ld(r,t,e,n=!1){let i=new He;if(i.moveTo(-.34,.03),i.lineTo(.34,.03),i.lineTo(.34,.4),i.lineTo(0,.67),i.lineTo(-.34,.4),i.closePath(),n){let l=new Nr;l.moveTo(-.145,.03),l.lineTo(-.145,.23),l.absarc(0,.23,.145,Math.PI,0,!0),l.lineTo(.145,.03),l.closePath(),i.holes.push(l)}let s=new Xe(i,{depth:.032,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:1,curveSegments:10});s.translate(0,0,-.016),s.computeVertexNormals();let a=s.attributes.position,o=s.attributes.uv;for(let l=0;l<a.count;l++)o.setXY(l,a.getX(l)/.68+.5,a.getY(l)/.7);return o.needsUpdate=!0,_e(r,s,e,0,0,t)}function Dd(r,t,e,n,i,s,a){let o=new He;o.moveTo(t[0][0],t[0][1]);for(let c=1;c<t.length;c++)o.lineTo(t[c][0],t[c][1]);o.closePath();let l=new Xe(o,{depth:e,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:1});return l.translate(0,0,-e/2),l.computeVertexNormals(),_e(r,l,n,i,s,a)}function Nd(r={}){let{stage:t,part:e,finish:n}=xe("nureongi",r),i=wt("#aa845c","timber",{age:.5,fade:.14,flatShading:!0,normalScale:.28}),s=wt("#9b7751","timber",{age:.54,fade:.14,flatShading:!0,normalScale:.24}),a=se((yt,zt)=>{yt.fillStyle="#a47e56",yt.fillRect(0,0,zt,zt);for(let re=0;re<18;re++)yt.fillStyle=re%2?"rgba(64,44,24,0.14)":"rgba(220,192,150,0.10)",yt.fillRect(0,re*29%256/256*zt,zt,4+re%3*3)},256),o=wt(xt("#ffffff",{map:a,flatShading:!0}),"timber",{age:.45,fade:.12,flatShading:!0,normalScale:.16}),l=wt("#745538","timber",{age:.58,fade:.15,flatShading:!0,normalScale:.28}),c=se((yt,zt)=>{yt.fillStyle="#929699",yt.fillRect(0,0,zt,zt);for(let Ht=0;Ht<4;Ht++){let ce=(Ht+.5)*(zt/4),ie=yt.createLinearGradient(ce-18,0,ce+18,0);ie.addColorStop(0,"rgba(72,62,56,0)"),ie.addColorStop(.5,"rgba(96,62,42,0.34)"),ie.addColorStop(1,"rgba(72,62,56,0)"),yt.fillStyle=ie,yt.fillRect(ce-18,0,36,zt)}let re=[[.18,.2,.2],[.46,.14,.16],[.78,.24,.22],[.24,.78,.18],[.64,.72,.21],[.85,.84,.16],[.5,.48,.14]];for(let[Ht,ce,ie]of re){let ge=yt.createRadialGradient(Ht*zt,ce*zt,2,Ht*zt,ce*zt,ie*zt);ge.addColorStop(0,"rgba(136,72,38,0.68)"),ge.addColorStop(.55,"rgba(132,76,46,0.34)"),ge.addColorStop(1,"rgba(132,76,46,0)"),yt.fillStyle=ge,yt.fillRect(0,0,zt,zt)}},512),h=wt(xt("#ffffff",{map:c,flatShading:!0}),"zinc",{age:.48,fade:.1,flatShading:!0,metalness:.48,normalScale:.28}),u=se((yt,zt)=>{yt.fillStyle="#b49068",yt.fillRect(0,0,zt,zt),yt.fillStyle="rgba(78,54,32,0.25)";for(let re=0;re<zt;re+=22)yt.fillRect(0,re,zt,3);yt.save(),yt.fillStyle="rgba(46,34,24,0.72)",yt.textAlign="center",yt.textBaseline="middle",yt.translate(zt*.5,zt*.52),yt.rotate(-.02),yt.scale(.66,1.25),yt.font='bold 104px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',yt.fillText("\uB204\uB801\uC774",0,0),yt.restore()},256),d=wt(xt("#ffffff",{map:u,flatShading:!0}),"timber",{age:.46,fade:.12,flatShading:!0,normalScale:.22}),m=wt("#ca842e","canvas",{age:.07,fade:.04,flatShading:!0,normalScale:.12}),_=wt("#e8d5aa","canvas",{age:.05,fade:.03,flatShading:!0,normalScale:.1}),p=wt("#5c3c24","canvas",{age:.1,fade:.04,flatShading:!0,normalScale:.14}),v=xt("#181311",{roughness:.12,flatShading:!1}),f=xt("#2d2623",{roughness:.3,flatShading:!0}),g=xt("#362216",{roughness:.72,flatShading:!0}),y=xt("#cf7d76",{roughness:.68,flatShading:!0}),M=wt("#8f3834","textile",{age:.18,fade:.06,flatShading:!0,normalScale:.16}),x=wt("#4a453f","iron",{age:.52,fade:.12,flatShading:!0,metalness:.58,normalScale:.34}),S=wt("#b8b0a6","zinc",{age:.44,fade:.1,flatShading:!0,metalness:.65,normalScale:.26}),L=xt("#f3ede0",{roughness:.56,flatShading:!0}),D=xt("#dbb656",{roughness:.88,flatShading:!0}),A=-.2,B=-.05,R=e("house",t,A,0,B);for(let yt of[-.3,.3])ne(R,.048,.036,.48,l,yt,.018,0);for(let yt=0;yt<6;yt++){let zt=-.26+yt*.104;ne(R,.094,.024,.46,l,zt,.036,0)}for(let yt=0;yt<16;yt++){let zt=-.1+yt*37%100/100*.2,re=0+yt*61%100/100*.19,Ht=yt*53%100/100*1.6-.8,ce=Et(R,[zt-.08,.054+yt%3*.005,re-.03],[zt+.08,.058+yt%2*.006,re+.04],.005,D,4);ce.rotation.y=Ht}ee(Ld(R,.22,i,!0),.06),ee(Ld(R,-.22,s,!1),.06);for(let yt of[-.315,.315])for(let zt of[-.22,.22])ee(Rt(R,.056,.38,.048,.004,s,yt,.22,zt,1),.05);for(let yt of[-.325,.325])for(let zt=0;zt<4;zt++){let re=.08+zt*.092;ee(Rt(R,.03,.084,.4,.004,o,yt,re,0,1),.04)}for(let yt of[-1,1])ne(R,.018,.2,.06,l,yt*.155,.13,.185);let P=e("nameplate",R,0,.45,.248),N=Rt(P,.3,.078,.02,.004,d,0,0,0,1);N.rotation.z=-.055,ee(N,.05);let k=le(R,.015,.005,x,.342,.15,.232,10,5);k.rotation.y=Math.PI/2;let j=e("roof",R,0,.395,0),z=.66,T=Rt(j,.47,.02,.56,.003,h,-.182,.15,0,1);T.rotation.z=z,ee(T,.06);for(let yt of[-.15,0,.15])ne(T,.46,.018,.016,h,0,.014,yt);let Z=Ie(j,"looseSheet",.01,.278,0),ct=Rt(Z,.47,.02,.56,.003,h,.172,-.128,0,1);ct.rotation.z=-z,ee(ct,.06);for(let yt of[-.15,0,.15])ne(ct,.46,.018,.016,h,0,.014,yt);Rt(j,.062,.036,.57,.005,h,0,.286,0,1);let at=.255,J=.2,K=.9,tt=e("dog",t,at,0,J);tt.rotation.y=-.32,tt.scale.setScalar(K);let Q=e("body",tt,0,0,0),H=Oi(Q,[[.012,.124,.142,0,-.07],[.09,.126,.144,0,-.058],[.172,.114,.126,0,-.024],[.246,.096,.102,0,.024],[.306,.068,.07,0,.056],[.344,.054,.054,0,.066]],m,8);ee(H,.04);let nt=Oi(Q,[[.074,.044,.034,0,.058],[.174,.082,.048,0,.076],[.256,.074,.042,0,.092],[.296,.048,.028,0,.09]],_,6);ee(nt,.03);let st=e("legs",Q);for(let yt of[-1,1]){Et(st,[yt*.056,.244,.064],[yt*.05,.086,.084],.025,m,7,.021),Et(st,[yt*.05,.09,.084],[yt*.048,.022,.09],.022,_,7,.019),Rt(st,.042,.024,.06,.006,_,yt*.048,.013,.108,1);let zt=te(st,.098,.146,.164,m,yt*.096,.098,-.052,8,5);zt.rotation.x=.28,zt.rotation.z=-yt*.1,Et(st,[yt*.1,.074,-.03],[yt*.096,.022,.022],.022,m,7,.018),Rt(st,.042,.022,.062,.006,_,yt*.096,.012,.034,1)}let E=e("collar",Q,0,.29,.06),w=le(E,.068,.014,M,0,0,0,12,5);w.rotation.x=Math.PI/2+.34;let W=le(E,.012,.0038,x,-.042,-.018,.048,8,4);W.rotation.y=.6;let O=e("head",Q,0,.322,.068),b=.16;O.rotation.y=b;let C=Id(O,[[0,.054,-.07,.062,.056],[0,.072,-.026,.082,.074],[0,.072,.036,.08,.072],[0,.048,.056,.046,.038],[0,.046,.09,.035,.031],[0,.044,.118,.025,.023]],m,8);ee(C,.03),te(O,.03,.024,.024,f,0,.049,.122,6,4);for(let yt of[-1,1])te(O,.017,.018,.016,v,yt*.036,.08,.056,8,5),Et(O,[yt*.018,.023,.106],[yt*.037,.031,.064],.0036,g,5);Et(O,[-.018,.023,.106],[.018,.023,.106],.0036,g,5);let X=e("jaw",O,0,.022,.046),G=Id(X,[[0,0,.004,.028,.012],[0,0,.036,.024,.011],[0,0,.062,.018,.009]],m,6);ee(G,.02);let Y=ne(X,.02,.005,.032,y,0,.003,.032);Y.visible=!1;let $=e("earL",O,-.074,.114,-.008);Dd($,[[.006,.016],[-.046,-.014],[-.02,-.056]],.012,p,0,0,0).rotation.set(.28,.16,-.14);let dt=e("earR",O,.074,.114,-.008);Dd(dt,[[-.006,.016],[.046,-.014],[.02,-.056]],.012,p,0,0,0).rotation.set(.28,-.16,.14);let et=e("tail",Q,0,.156,-.132),ot=[0,0,0],pt=[.036,.006,-.042],Dt=[.066,.026,-.062],Tt=[.078,.066,-.056],ut=[.064,.102,-.038];Et(et,ot,pt,.025,m,7,.024),te(et,.048,.048,.048,m,pt[0],pt[1],pt[2],7,4),Et(et,pt,Dt,.024,m,7,.023),te(et,.046,.046,.046,p,Dt[0],Dt[1],Dt[2],7,4),Et(et,Dt,Tt,.023,p,7,.021),te(et,.042,.042,.042,p,Tt[0],Tt[1],Tt[2],7,4),Et(et,Tt,ut,.021,p,7,.015),te(et,.03,.03,.03,p,ut[0],ut[1],ut[2],7,4);let St=e("chain",t),ft=13,Ut=[];for(let yt=0;yt<ft;yt++){let zt=le(St,.014,.0042,x,.14,.15,.18,8,4);Ut.push(zt)}let Pt=new F(A+.342,.15,B+.232),Yt=Math.cos(tt.rotation.y),vt=Math.sin(tt.rotation.y),jt=-.042*K,Vt=(.06+.048)*K,ae=new F(at+jt*Yt+Vt*vt,.272*K,J-jt*vt+Vt*Yt);function Mt(yt,zt,re,Ht=0){for(let ce=0;ce<ft;ce++){let ie=(ce+.5)/ft,ge=xi.lerp(Pt.x,yt,ie),Oe=xi.lerp(Pt.z,re,ie)+Math.sin(ie*Math.PI)*.038,Ye=xi.lerp(Pt.y,zt,ie)-Math.sin(ie*Math.PI)*.115+Math.sin(ie*Math.PI)*Ht;Ut[ce].position.set(ge,Math.max(.022,Ye),Oe),Ut[ce].rotation.set(ce%2?.55:-.55,ce%2?.75:.12,0)}}Mt(ae.x,ae.y,ae.z,0);let Ft=-.01,Gt=.36,Lt=.09,qt=e("bowl",t,Ft,0,Gt),q=Ce(qt,[[.001,0],[.09,0],[.09,.01],[.078,.048],[.07,.05],[.064,.044],[.058,.013],[.001,.013]],S,14),he=q.geometry.attributes.position;for(let yt=0;yt<he.count;yt++){let zt=he.getX(yt),re=he.getY(yt),Ht=he.getZ(yt);if(re>.018){let ce=Math.atan2(Ht,zt),ie=Math.exp(-((ce-.7)**2/.25))*.01;he.setX(yt,zt*(1-ie*4)),he.setZ(yt,Ht*(1-ie*4))}}q.geometry.computeVertexNormals(),ee(q,.05);for(let yt=0;yt<14;yt++){let zt=yt*2.39996,re=.009+yt*31%100/100*.036,Ht=te(qt,.013,.007,.009,L,Math.cos(zt)*re,.015,Math.sin(zt)*re,5,3);Ht.rotation.y=zt}let Ne=e("rings",t),me=[];for(let yt=0;yt<3;yt++){let zt=xt("#f4efe2",{transparent:!0,opacity:0,depthWrite:!1}),re=le(Ne,.075,.005,zt,at,.36,J+.18,20,6);re.castShadow=!1,re.visible=!1,re.scale.setScalar(1e-4),me.push([re,zt])}let gt=2.8,bt=[.58,.92,1.26];return n(gt,(yt,zt,re,Ht=1)=>{let ce=re?Ht:1,ie=zt*gt,ge=1+.015*ce*Ge(yt,.4),Oe=.12*ce*Ge(yt,1.2),Ye=yt>0?yt%3.4:0,mn=yt>0?yt%4.7:0,Rn=ce>0&&Ye>3.12&&Ye<3.36?.14*ce*Jt(lt(Ye,3.12,3.36)):0,Bn=ce>0&&mn>4.42&&mn<4.66?.14*ce*Jt(lt(mn,4.42,4.66)):0,gn=.07*ce*Ge(yt,1/6);if(!re){tt.position.set(at,0,J),tt.scale.setScalar(K),Q.scale.set(1,ge,1),et.rotation.set(0,Oe,0),$.rotation.set(0,0,-Rn),dt.rotation.set(0,0,Bn),O.rotation.set(0,b+gn,0),X.rotation.set(0,0,0),Y.visible=!1,R.position.set(A,0,B),Z.rotation.z=0,qt.position.set(Ft,0,Gt),qt.rotation.z=0,qt.scale.set(1,1,1),Mt(ae.x,ae.y,ae.z,0),me.forEach(([mt,It])=>{mt.visible=!1,mt.position.set(at,.36,J+.18),mt.scale.setScalar(1e-4),It.opacity=0});return}let cn=kt(lt(ie,0,.26))*(1-kt(lt(ie,.3,.55))),Ze=.1*cn,Sn=Gn(lt(ie,.3,.52),1.4)*(1-kt(lt(ie,1.95,2.35)));if($.rotation.set(-.22*Sn,0,-Rn-.45*Sn),dt.rotation.set(-.22*Sn,0,Bn+.45*Sn),ie>=.32&&ie<2.25){let mt=0;if(ie<1.6){let It=lt(ie,.32,1.6);mt=Ot*4*It*It}else{let It=lt(ie,1.6,2.25);mt=Ot*4+Math.PI*on(It,1.6,3.8)*(1-kt(lt(It,.72,1)))}et.rotation.set(0,Oe,mt)}else et.rotation.set(0,Oe,0);let We=0,Cn=0,V=0;bt.forEach((mt,It)=>{let Zt=Jt(lt(ie,mt,mt+.26));We+=Zt;let Qt=.55**It;Cn+=.05*Qt*Zt,V+=.03*Qt*Zt});let _t=.05*(Jt(lt(ie,.82,.9))+.7*Jt(lt(ie,1.16,1.24))+.5*Jt(lt(ie,1.5,1.58)));tt.position.set(at,Cn,J),tt.scale.set(K*(1+_t*.5),K*(1-_t),K*(1+_t*.5)),Q.scale.set(1+.03*cn,ge*(1-.06*cn),1+.03*cn),X.rotation.x=.46*Math.min(1,We),Y.visible=X.rotation.x>.06;let U=.2*Jt(lt(ie,2.2,2.65));O.rotation.set(Ze-.06*Math.min(1,We),b+gn,U),R.position.set(A,V,B),Z.rotation.z=.08*Math.min(1,We);let rt=ie>.55&&ie<2.25?.025*Math.sin(ie*18)*(1-kt(lt(ie,1.6,2.25))):0;Mt(ae.x,ae.y+Cn-.015*cn,ae.z,rt);let ht=Jt(lt(ie,.6,1.06)),Ct=.4*ht,Bt=.08*Jt(lt(ie,1.04,1.14));qt.scale.set(1+Bt*.5,1-Bt,1+Bt*.5),qt.rotation.z=Ct,qt.position.set(Ft,Math.max(.08*ht,Lt*Math.abs(Math.sin(Ct))*.92),Gt),me.forEach(([mt,It],Zt)=>{let Qt=bt[Zt],$t=lt(ie,Qt+.04,Qt+.62);if($t<=0||$t>=1||zt>=.95){mt.visible=!1,mt.position.set(at,.36,J+.18),mt.scale.setScalar(1e-4),It.opacity=0;return}mt.visible=!0,mt.position.set(at-.04*$t,.36+.05*$t,J+.18+.42*$t),mt.scale.setScalar(1+3*$t),It.opacity=.68*(1-$t)})})}function Om(r={}){let t=Ed(r),e=[];t.root.traverse(s=>{s.isGroup&&s!==t.root&&e.push([s,s.position.clone()])});let n=!1,i={root:t.root,parts:t.parts,triangles:t.triangleCount,idleEnabled:r.idle!==!1,update(s){for(let[a,o]of e)a.position.copy(o);i.idleEnabled||n?t.update(s):t.update(0)},playGag(){return n=!0,t.playGag().finally(()=>{n=!1})},setDrawer:t.setDrawer,toggleDrawer:t.toggleDrawer,isDrawerOpen:t.isDrawerOpen,dispose(){t.dispose()}};return i}var Xh=[["numeric-pager","\uC22B\uC790 \uC090\uC090",ad,1800,"\uB108\uBE44 0.065 m \xB7 \uB192\uC774 0.044 m","\uB450 \uBC88 \uC9E7\uAC8C \uB5A8\uB9B0 \uB4A4 \uC561\uC815\uC5D0 8282\uAC00 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.","\uC790\uC8FC\uC0C9 \uCF00\uC774\uC2A4 \uB4A4\uC5D0 \uBCA8\uD2B8 \uD074\uB9BD\uC744 \uB2EC\uACE0 \uB179\uD68C\uC0C9 \uC22B\uC790\uCC3D\uACFC \uB450 \uAC1C\uC758 \uD0A4\uB97C \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.",[-.76,0,1.56]],["portable-cassette","\uD734\uB300\uC6A9 \uCE74\uC138\uD2B8\uC640 \uD5E4\uB4DC\uD3F0",od,4500,"\uBCF8\uCCB4 \uB108\uBE44 0.12 m \xB7 \uB192\uC774 0.10 m","\uC7AC\uC0DD \uD0A4\uAC00 \uB20C\uB9AC\uBA74 \uB450 \uB9B4\uC774 \uAC10\uAE30\uACE0 \uC815\uC9C0 \uD0A4\uAC00 \uB0B4\uB824\uC635\uB2C8\uB2E4.","\uC740\uC0C9 \uC55E\uBB38\uACFC \uB0A8\uC0C9 \uBAB8\uCCB4 \uC606\uC5D0 \uC8FC\uD669 \uC2A4\uD380\uC9C0 \uD5E4\uB4DC\uD3F0\uACFC \uD50C\uB7EC\uADF8\uB97C \uC120\uC73C\uB85C \uC5F0\uACB0\uD588\uC2B5\uB2C8\uB2E4.",[-.49,0,1.64]],["mompe","\uAF43\uBB34\uB2AC \uBAB8\uBE7C",fd,14e3,"\uAE30\uB465 1.6 m \xB7 \uBC14\uC9C0 \uC57D 1.3 m","\uBC14\uB78C\uC774 \uBD88\uBA74 \uD5C8\uB9AC\uC5D0 \uACE0\uC815\uB41C \uBC14\uC9D3\uB2E8\uC774 \uC544\uB798\uB85C \uAC08\uC218\uB85D \uD06C\uAC8C \uD718\uACE0 \uC67C\uCABD \uC9D1\uAC8C\uAC00 \uBC8C\uC5B4\uC9D1\uB2C8\uB2E4.","\uCC44\uB3C4\uB97C \uB192\uC778 \uC9C4\uBD84\uD64D 512px \uB0A0\uC5FC\xB7\uC9C1\uC870 \uB178\uBA40\uB9F5, \uD5C8\uB9AC\uC5D0\uC11C \uBC11\uC704\uAE4C\uC9C0 \uD55C \uBAB8\uD310\uC73C\uB85C \uC774\uC5B4\uC9C0\uB2E4 \uAC00\uB791\uC774\uC5D0\uC11C \uB450 \uB2E4\uB9AC\uB85C \uAC08\uB77C\uC9C0\uB294 28\uAC01 \uACE1\uBA74 \uC2E4\uB8E8\uC5E3, \uBC1C\uBAA9 \uACE0\uBB34\uC904\uB85C \uC624\uBBC0\uB9B0 \uD48D\uC120\uD615 \uB2E4\uB9AC\uD1B5, \uAC89\uAC10\uC744 \uC548\uC73C\uB85C \uC811\uC5B4 \uBC15\uC740 \uD5C8\uB9AC \uACE0\uBB34\uC904 \uC811\uB2E8\uACFC \uC5F4\uB9B0 \uD5C8\uB9AC \uC785\uAD6C, \uAE30\uB465 \uBC27\uC904\xB7\uB3CC\xB7\uD480\uC78E\uACFC \uD568\uAED8 \uB4E4\uB9B4 \uB54C \uBCF4\uC774\uB294 \uD5C8\uB9AC\xB7\uBC1C\uBAA9 \uC548\uAC10 \uD14C\uB450\uB9AC\uC640 \uBB3C\uB9BC \uD648\xB7\uC2A4\uD504\uB9C1\uC774 \uC788\uB294 \uC785\uCCB4 \uBE68\uB798\uC9D1\uAC8C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-2.2,0,-1.25]],["walker-cart","\uD560\uBA38\uB2C8 \uC720\uBAA8\uCC28",md,18e3,"\uB108\uBE44 0.55 m \xB7 \uB192\uC774 0.85 m","\uC720\uBAA8\uCC28\uAC00 1 m\uB97C \uB0B4\uB2EC\uB824 \uAE09\uC815\uAC70\uD55C \uB4A4 \uCC9C\uCC9C\uD788 \uC81C\uC790\uB9AC\uB85C \uB3CC\uC544\uC635\uB2C8\uB2E4.","\uCFE0\uC158 \uB4F1\uBC1B\uC774\xB7\uCE90\uC2A4\uD130 \uD3EC\uD06C\xB75\uC2A4\uD3EC\uD06C \uBC14\uD034\uC640 \uD568\uAED8 \uBCF4\uC790\uAE30 \uC18D \uD770 \uBFCC\uB9AC\xB7\uC794\uBFCC\uB9AC\xB7\uD770 \uB300\uAE4C\uC9C0 \uC774\uC5B4\uC9C4 \uD1B5\uB300\uD30C, \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC14\uAD6C\uB2C8 \uC548\uCABD \uBC30\uCD94\xB7\uBB34\xB7\uC0AC\uACFC\xB7\uBCF4\uB530\uB9AC\uB97C \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[-1.52,0,.35]],["kimchi","\uD3EC\uAE30\uAE40\uCE58",gd,28e3,"\uAE38\uC774 \uC57D 0.35 m","\uBC11\uB3D9\uC744 \uCD95\uC73C\uB85C \uAE40\uCE58\uB97C \uD718\uB450\uB974\uBA74 \uBC30\uCDA7\uC78E\uC774 \uBC8C\uC5B4\uC9C0\uACE0 \uC591\uB150 \uBC29\uC6B8\uC774 \uBC14\uB2E5\uC5D0 \uD291\uB2C8\uB2E4.","\uB0B4\uBD80 \uB808\uD37C\uB7F0\uC2A4(kimchi-inside)\uC5D0 \uB9DE\uCD98 4\uB2E8 \uB3D9\uC2EC\uC6D0 \uAD6C\uC870(\uC18D\uB300\xB7\uBC84\uD130\uC610\uB85C\uC6B0 \uC18D\uC2EC \uBD09\uC624\uB9AC\xB7\uB0B4/\uC911/\uAC89\uC78E)\uC640 \uCD08\uC2B9\uB2EC\uD615 \uC591\uB150 \uD328\uB4DC\xB7\uBB34\uCC44\xB7\uCABD\uD30C\xB7\uB9C8\uB298\xB7\uCC38\uAE68 \uC18C\uB97C \uCC44\uC6B0\uACE0, \uC6D0\uC2EC\uB825\xB7\uAC10\uC1E0 \uD0C4\uC131\xB7\uD3EC\uBB3C\uC120 \uB099\uD558 \uBB3C\uB9AC \uB3D9\uC791\uC744 \uC801\uC6A9\uD588\uC2B5\uB2C8\uB2E4.",[.22,0,1.39]],["tiller","\uACBD\uC6B4\uAE30",_d,24e3,"\uCC38\uC870\uD615 \uAE38\uC774 \uC57D 2.3 m","\uC2DC\uB3D9\uC774 \uAC78\uB9AC\uBA74 \uBC30\uAE30\uAD6C\uC5D0\uC11C \uC791\uC740 \uB9E4\uC5F0 \uB2E4\uC12F \uBC88\uACFC \uD070 \uB9E4\uC5F0 \uD55C \uBC88\uC774 \uD53C\uC5B4\uC624\uB985\uB2C8\uB2E4.","V\uC790 \uC250\uBE0C\uB860 \uD0C0\uC774\uC5B4, 6\uC2A4\uD3EC\uD06C \uD50C\uB77C\uC774\uD720, \uC774\uC911 \uBCA8\uD2B8\uC640 \uD568\uAED8 \uB808\uC778\uCEA1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC18D\uBE48 \uBC30\uAE30\uAD00 \uADF8\uC744\uC74C \uAD6C\uBA4D\xB7\uD78C\uC9C0 \uC554, \uB77C\uB514\uC5D0\uC774\uD130 \uB0B4\uBD80 \uCF54\uC5B4\xB7\uB465\uADFC \uB9E4\uC5F0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[1.83,0,-.12]],["village-speaker","\uB9C8\uC744 \uBC29\uC1A1 \uD655\uC131\uAE30",vd,16e3,"\uC804\uBD07\uB300 2.2 m \xB7 \uAC00\uB85C\uB300 1.55 m","\uB450 \uB098\uD314\uC5D0\uC11C \uBC29\uC1A1 \uCC28\uC784\uC5D0 \uB9DE\uCDB0 \uB124 \uCC28\uB840 \uC74C\uD30C \uACE0\uB9AC\uAC00 \uD37C\uC9D1\uB2C8\uB2E4.","\uB3C4\uC790\uAE30 \uC560\uC790\xB7\uB9C8\uC744\uBC29\uC1A1 \uD45C\uC9C0\uD310\xB7\uC544\uC5F0 \uB098\uD314\uACFC \uD568\uAED8 \uB098\uD314 \uB0B4\uBD80 \uC74C\uD5A5 \uD0C0\uACF5 \uB9C1\xB7\uB3C4\uD30C\uAD00 \uBAA9, \uD6C4\uBA74 \uBC29\uC218 \uCF00\uC774\uBE14 \uAE00\uB79C\uB4DC \uCEE4\uB125\uD130, \uD45C\uC9C0\uD310 \uB4B7\uBA74 \uCCA0\uC81C \uBE0C\uB798\uD0B7\uC744 \uCD94\uAC00\uD588\uC2B5\uB2C8\uB2E4.",[-.32,0,-1.62]],["jangdok","\uC7A5\uB3C5\uB300",yd,2e4,"\uCC38\uC870\uD615 \uD070 \uB3C5 \uC57D 0.64 m","\uC791\uC740 \uB3C5\uBD80\uD130 \uB69C\uAED1\uC774 \uC19F\uACE0 \uD070 \uB3C5\uBD80\uD130 \uB0B4\uB824\uC549\uC544 \uB450 \uBC88 \uB2EC\uADF8\uB77D\uAC70\uB9BD\uB2C8\uB2E4.","18\uAC01 \uC720\uC57D \uC639\uAE30\xB7\uC790\uC5F0\uC11D \uB3CC\uB2E8\xB7\uB204\uB7F0 \uBB34\uBA85\uCC9C \uB36E\uAC1C\uC640 \uB9E4\uB4ED\uACFC \uD568\uAED8 \uB69C\uAED1 \uC548\uCABD \uD14C\uB450\uB9AC \uD131, \uD070 \uB3C5(\uAC04\uC7A5\xB7\uCC38\uC22F\xB7\uAC74\uACE0\uCD94)\xB7\uC911\uAC04 \uB3C5(\uACE0\uCD94\uC7A5)\xB7\uC791\uC740 \uB3C5(\uB41C\uC7A5) \uB0B4\uBD80 \uC7A5\uB958 \uD45C\uBA74\uC744 \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[1.04,0,-1.73]],["darai","\uBE68\uAC04 \uACE0\uBB34 \uB2E4\uB77C\uC774",xd,12e3,"\uC9C0\uB984 0.80 m \xB7 \uAE4A\uC774 0.30 m","\uB2E4\uB77C\uC774\uAC00 \uBAA8\uC11C\uB9AC\uB85C \uC77C\uC5B4\uC120 \uB4A4 \uAE30\uC6B8\uAE30 \uBC29\uD5A5\uC774 \uB3CC\uBA70 \uBA3C\uC9C0\uB97C \uB0B4\uACE0 \uC8FC\uC800\uC549\uC2B5\uB2C8\uB2E4.","48\uAC01 \uACE0\uBB34 \uBAB8\uCCB4\xB71024px \uBB3C\uB54C\uC640 \uAE01\uD798\uC5D0 \uB354\uD574 \uB4A4\uC9D1\uD600 \uD68C\uC804\uD560 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC11\uBC14\uB2E5 2\uB2E8 \uB3D9\uC2EC\uC6D0 \uBC14\uB2E5 \uB9C1, 8\uAC1C \uBC29\uC0AC\uD615 \uBCF4\uAC15 \uB9AC\uBE0C, \uC0AC\uCD9C \uAC8C\uC774\uD2B8 \uD754\uC801\uACFC 3\uACB9 \uBA3C\uC9C0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-.57,0,1.12]],["crt-tv","\uBE0C\uB77C\uC6B4\uAD00 TV",Md,18e3,"\uB108\uBE44 0.70 m \xB7 \uC548\uD14C\uB098 \uD3EC\uD568 \uC57D 1.04 m","TV\uAC00 \uBC1C\uB05D\uC5D0\uC11C \uB35C\uCEF9\uD558\uACE0 \uD654\uBA74\uC774 \uB450 \uBC88 \uAD6C\uB978 \uB4A4 \uCEEC\uB7EC\uBC14\uAC00 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.","\uACE0\uAD11\uD0DD \uCCAD\uB85D \uC720\uB9AC\xB7\uBCA0\uBCA8 \uD569\uD310 \uCE90\uBE44\uB2DB\xB73\uB2E8 \uC548\uD14C\uB098\uC640 \uD568\uAED8 \uBD80\uD488 \uD3BC\uCE58\uAE30 \uBC0F \uD1B5\uD48D\uAD6C\uC5D0\uC11C \uBCF4\uC774\uB294 \uB0B4\uBD80 CRT \uAE54\uB54C\uAE30, \uAD6C\uB9AC \uD3B8\uD5A5 \uCF54\uC77C, \uB179\uC0C9 PCB \uAE30\uD310\uACFC \uC2A4\uD53C\uCEE4 \uCF58\uC744 \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.",[-2.33,0,1.22]],["rice-cooker","\uAF43\uBB34\uB2AC \uBCF4\uC628\uBC25\uC1A5",bd,16e3,"\uC9C0\uB984 \uC57D 0.32 m \xB7 \uC190\uC7A1\uC774 \uD3EC\uD568 \uC57D 0.37 m","\uC555\uB825\uC774 \uCC28\uBA74 \uC190\uC7A1\uC774\uAC00 \uB4A4\uB85C \uC816\uD600\uC9C0\uACE0 \uB69C\uAED1\uC774 \uB4E4\uB9AC\uBA70 \uAE40\uC774 \uCE58\uC19F\uC2B5\uB2C8\uB2E4.","\uC815\uBA74 \uC911\uC559 \uAF43\uBB34\uB2AC \uB760\xB7\uC2AC\uB86F \uC99D\uAE30\uAD6C\uC640 \uD568\uAED8 \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC218\uC704 \uB208\uAE08 \uB0B4\uC1A5 \uC18D \uC724\uAE30 \uB098\uB294 \uACE0\uBD09 \uD770\uC300\uBC25, \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uC18D\uB69C\uAED1\xB7\uACE0\uBB34 \uD328\uD0B9\xB7\uACBD\uCCA9\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.13,0,.76]],["stand-fan","\uC2A4\uD0E0\uB4DC \uC120\uD48D\uAE30",Sd,2e4,"\uB192\uC774 \uC57D 1.2 m \xB7 \uB9DD \uC9C0\uB984 0.62 m","\uB0A0\uAC1C\uAC00 \uD130\uBCF4\uB85C \uAC00\uC18D\uD558\uACE0 \uBC1B\uCE68\uC774 \uB450 \uBC88 \uB6F0\uBA70, \uB450 \uBC88\uC9F8 \uC810\uD504\uAC00 \uB354 \uB0AE\uC2B5\uB2C8\uB2E4.","\uB808\uD37C\uB7F0\uC2A4 \uBE44\uC728\uC5D0 \uB9DE\uCD98 \uBBFC\uD2B8 \uB3D4\xB7\uBC18\uD22C\uBA85 \uB0A0\uAC1C\xB714\uC0B4 \uCCA0\uB9DD\uACFC \uD568\uAED8 \uC810\uD504 \uC2DC \uBCF4\uC774\uB294 \uBC11\uBA74 \uC8FC\uCCA0 \uBB34\uAC8C\uCD94\xB7\uCCB4\uACB0 \uBCFC\uD2B8, \uBAA8\uD130 \uB0B4\uBD80 \uAD6C\uB9AC \uCF54\uC77C \uD78C\uD2B8\uC640 \uD68C\uC804\uCD95 \uBD80\uC2F1\uC744 \uBCF4\uAC15\uD588\uC2B5\uB2C8\uB2E4.",[.6,0,-.22]],["rice-dispenser","\uACC4\uB7C9 \uC300\uD1B5",Om,3e3,"\uAC00\uB85C 0.40 m \xB7 \uB192\uC774 0.62 m","\uB808\uBC84\uB97C \uB204\uB974\uBA74 \uC300\uC774 \uC3DF\uC544\uC838 \uC11C\uB78D\uC774 \uB118\uCE58\uACE0 \uB69C\uAED1\uC774 \uD401 \uC5F4\uB9BD\uB2C8\uB2E4.","\uBAA8\uC11C\uB9AC\uB97C \uAE4E\uC740 \uD06C\uB9BC\uC0C9 2\uB2E8 \uBAB8\uD1B5\xB7\uAE08\uC18D \uB760\uC640 \uB9AC\uBCB3, \uD558\uB298\uC0C9 \uB808\uBC84\xB7\uAF43\uBB34\uB2AC \uB760, \uC300 \uCC3D \uC218\uC704, \uC606\uBA74 \uACC4\uB7C9 \uB2E4\uC774\uC5BC, \uC11C\uB78D \uC18D \uC300\uB354\uBBF8\uC640 200\uC54C \uB0B1\uC54C \uBB3C\uB9AC\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.8,0,.7],"rice-dispenser.jpg"],["yeontan-stove","\uC5F0\uD0C4 \uD654\uB355",wd,8e3,"\uD654\uB355 \uB192\uC774 0.38 m \xB7 \uC8FC\uC804\uC790 \uD3EC\uD568 0.62 m","\uC8FC\uC804\uC790\uAC00 \uB053\uC5B4 \uB69C\uAED1\uC774 \uD280\uACE0, \uC5F0\uD0C4\uC7AC\uAC00 \uB370\uAD74\uB370\uAD74 \uAD74\uB7EC\uAC11\uB2C8\uB2E4.","\uD568\uC11D \uC6D0\uD1B5 \uD654\uB355\xB722\uAD6C\uBA4D \uC5F0\uD0C4 \uB354\uBBF8\xB7\uAE68\uC9C4 \uC5F0\uD0C4\uC7AC\xB7\uC5F0\uD0C4\uC9D1\uAC8C\xB7\uC591\uC740 \uC8FC\uC804\uC790\uC640 \uBD88\uC528 \uBC1C\uAD11, \uADF8\uC744\uC74C\uACFC \uCC0C\uADF8\uB7EC\uC9D0\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-1.2,0,-.75]],["handcart","\uB9AC\uC5B4\uCE74",Ad,9e3,"\uAE38\uC774 2.1 m \xB7 \uB108\uBE44 1.0 m","\uC9D0\uC744 \uD558\uB098 \uB354 \uC5B9\uC790 \uC190\uC7A1\uC774\uAC00 \uD558\uB298\uB85C \uC19F\uACE0 \uC9D0\uCE78 \uB4A4\uAC00 \uCFF5 \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4.","\uB098\uBB34 \uD310\uC7AC \uC9D0\uCE78\xB7\uD68C\uCCAD\uC0C9 \uCCA0\uC81C \uD504\uB808\uC784\xB712\uC2A4\uD3EC\uD06C \uACE0\uBB34\uBC14\uD034\xB7\uC300\uC790\uB8E8 \uB450 \uD3EC\uB300\uC640 \uBE48 \uB9C8\uB300, \uC190\uC7A1\uC774 \uD398\uC778\uD2B8 \uBC97\uACA8\uC9D0\uACFC \uBC14\uD034 \uD759\uB54C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[2.25,0,1.15]],["popper","\uBEE5\uD280\uAE30 \uAE30\uACC4",Rd,1e4,"\uAC00\uB85C 1.6 m \xB7 \uB192\uC774 0.95 m","\uC555\uB825\uACC4\uAC00 \uB05D\uAE4C\uC9C0 \uC624\uB974\uBA74 \uBEE5! \uC18C\uB9AC\uC640 \uD568\uAED8 \uB69C\uAED1\uC774 \uC5F4\uB9AC\uACE0 \uD280\uBC25\uC774 \uC3DF\uC544\uC9D1\uB2C8\uB2E4.","\uADF8\uC744\uB9B0 \uBB34\uC1E0 \uC555\uB825\uD1B5\xB7\uD06C\uB7AD\uD06C\xB7\uB178\uB780 \uD14C \uC555\uB825\uACC4\xB7\uAC00\uC2A4 \uD654\uAD6C\uC640 \uC8FC\uD669 \uAC00\uC2A4\uD1B5\xB7\uCCA0\uB9DD \uD1B5\xB7\uD280\uBC25 \uC790\uB8E8, \uD280\uBC25 90\uC54C \uBB3C\uB9AC\uC640 \uBC18\uB3D9 \uBC00\uB9BC\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[2.38,0,-1.65]],["hojokban","\uC5F4\uB450 \uBAA8 \uD638\uC871\uBC18",ld,4e3,"\uC0C1\uD310 \uB108\uBE44 \uC57D 0.46 m","\uD55C\uCABD \uBC1C\uC774 \uB4E4\uC369\uC774\uACE0 \uBC18\uB300\uCABD\uC73C\uB85C \uD55C \uBC88 \uB354 \uD754\uB4E4\uB9B0 \uB4A4 \uC790\uB9AC\uB97C \uC7A1\uC2B5\uB2C8\uB2E4.","\uBD89\uC740 \uAC08\uC0C9 \uC5F4\uB450 \uBAA8 \uC0C1\uD310 \uC544\uB798\uC5D0 S\uC790\uB85C \uD71C \uB124 \uB2E4\uB9AC\uC640 \uC871\uB300\uB97C \uC9F0\uC2B5\uB2C8\uB2E4.",[-1.24,0,1.65]],["najeon-box","\uB9E4\uD654 \uC790\uAC1C\uD568",cd,4e3,"\uB108\uBE44 \uC57D 0.25 m","\uC55E \uC7A5\uC11D\uC774 \uB2EC\uB9B0 \uB69C\uAED1\uC774 \uC5F4\uB9AC\uBA74\uC11C \uC790\uC90F\uBE5B \uC548\uAC10\uC774 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.","\uAC80\uC740 \uCE60 \uC704\uC758 \uAC00\uC9C0\uC640 \uB2E4\uC12F \uC78E \uAF43\uC744 \uCF54\uB4DC\uB85C \uADF8\uB9AC\uACE0 \uAF43\uC78E\uB9C8\uB2E4 \uC790\uAC1C\uC758 \uBE5B\uAE54\uC744 \uB2EC\uB9AC\uD588\uC2B5\uB2C8\uB2E4.",[-1.77,0,1.77]],["yugi-setting","\uB18B\uC8FC\uBC1C\uACFC \uC218\uC800",hd,5e3,"\uC8FC\uBC1C \uC9C0\uB984 \uC57D 0.13 m","\uC190\uC7A1\uC774 \uB2EC\uB9B0 \uB69C\uAED1\uC774 \uB4E4\uB824 \uC8FC\uBC1C \uC548\uCABD\uC744 \uBCF4\uC5EC \uC8FC\uACE0 \uC0B4\uC9DD \uB2EC\uADF8\uB77D\uAC70\uB9BD\uB2C8\uB2E4.","\uB69C\uAED1 \uC788\uB294 \uC8FC\uBC1C\uACFC \uC5F4\uB9B0 \uAD6D\uB300\uC811\uC744 \uB098\uB780\uD788 \uB193\uACE0 \uAE34 \uC21F\uAC00\uB77D\uACFC \uC813\uAC00\uB77D\uC744 \uD55C \uBC8C\uB85C \uB9DE\uCDC4\uC2B5\uB2C8\uB2E4.",[-.95,0,2.05]],["gomusin","\uB313\uB3CC \uAC80\uC815 \uACE0\uBB34\uC2E0",ud,6500,"\uD55C \uC9DD \uAE38\uC774 \uC57D 0.25 m","\uBE48 \uACE0\uBB34\uC2E0 \uB450 \uC9DD\uC774 \uD55C \uBC1C\uC529 \uC5C7\uAC08\uB824 \uD3F4\uC9DD \uB701\uB2C8\uB2E4.","\uCF54\uC640 \uB4A4\uCD95\uC744 \uC62C\uB9AC\uACE0, \uBC1C\uB4F1\uC758 \uAC00\uB85C\uC904\uACFC \uAE4A\uAC8C \uD30C\uC778 \uC2E0 \uC548\uCABD\uC744 \uD55C \uC30D\uC73C\uB85C \uBE5A\uC5C8\uC2B5\uB2C8\uB2E4.",[-2.7,0,.65]],["dosirak","\uB09C\uB86F\uAC00 \uC591\uC740 \uB3C4\uC2DC\uB77D",pd,8e3,"\uBAB8\uD1B5 \uB108\uBE44 \uC57D 0.19 m","\uB36E\uAC1C\uAC00 \uC606\uC73C\uB85C \uB4E4\uB9AC\uACE0 \uD770\uBC25 \uC704 \uB2EC\uAC40\uD504\uB77C\uC774\uAC00 \uD55C \uBC88 \uB4E4\uC369\uC785\uB2C8\uB2E4.","\uBAA8\uC11C\uB9AC\uB97C \uB465\uAE00\uB9B0 \uB178\uB780 \uAE08\uC18D \uD1B5, \uB9D0\uC544 \uC811\uC740 \uD14C\uB450\uB9AC, \uB20C\uB7EC \uCC0D\uC740 \uB69C\uAED1\uACFC \uAE40\uCE58 \uCE78\uC744 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4.",[-.18,0,1.95]],["phone-booth","\uACF5\uC911\uC804\uD654 \uBD80\uC2A4",Cd,6e3,"\uB192\uC774 2.25 m \xB7 \uAC00\uB85C 0.95 m","\uC544\uBB34\uB3C4 \uC5C6\uB294\uB370 \uBCA8\uC774 \uC6B8\uB9AC\uACE0, \uC218\uD654\uAE30\uAC00 \uD280\uC5B4 \uC624\uB974\uBA70 \uBC18\uD658\uAD6C\uC5D0\uC11C \uB3D9\uC804\uC774 \uC3DF\uC544\uC9D1\uB2C8\uB2E4.","\uC740\uD68C\uC0C9 \uC544\uC5F0\uB3C4\uAE08 \uC54C\uB8E8\uBBF8\uB284 \uD2C0\xB7\uC9C4\uCCAD \uC624\uBC84\uD589 \uC9C0\uBD95\uD310\xB73\uBA74 \uD1B5\uC720\uB9AC(\uBAA8\uC11C\uB9AC \uBE57\uC0B4 \uBC18\uC0AC)\uC640 \uC5EC\uB2EB\uC774\uBB38\xB7\uD6C4\uBA74 \uC911\uC559 \uC7A5\uCC29\uAE30\uB465 \uC704 \uB2E4\uC774\uC5BC \uACF5\uC911\uC804\uD654\xB7\uBC18\uC6D0\uD615 \uC804\uD654\uBC88\uD638\uBD80 \uC120\uBC18\xB7\uAF2C\uC778 \uC804\uD654\uC904, \uC804\uB2E8\uC9C0 \uC790\uAD6D\uACFC \uD558\uB2E8 \uB179\uBB3C, \uB178\uC744 \uD615\uAD11\uB4F1 \uC810\uB4F1\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[3.25,0,.05]],["cargo-bike","\uC9D0\uC790\uC804\uAC70",Pd,9e3,"\uAE38\uC774 1.85 m \xB7 \uD578\uB4E4 \uB192\uC774 1.10 m","\uB530\uB974\uB989 \uBCA8\uC774 \uC6B8\uB9AC\uC790 \uBC1B\uCE68\uB300\uAC00 \uD480\uB824 \uC790\uC804\uAC70\uAC00 \uD718\uCCAD\uAC70\uB9AC\uB2E4 \uACA8\uC6B0 \uB2E4\uC2DC \uC12D\uB2C8\uB2E4.","\uAC80\uC815 \uB2E4\uC774\uC544\uBAAC\uB4DC \uD504\uB808\uC784\xB728\uC778\uCE58 \uB450\uD23C\uD55C \uD0C0\uC774\uC5B4\uC640 18\uC2A4\uD3EC\uD06C\xB7\uC591\uBC1C \uBC1B\uCE68\uB300\xB7\uD6C4\uB95C \uB4A4 5\uB2E8 \uCCA0\uC81C \uD3C9\uD310 \uC9D0\uBC1B\uC774\uC640 \uACE0\uBB34\uC904\uB85C \uBB36\uC740 \uB9C9\uAC78\uB9AC \uB9D0\uD1B5 \uB450 \uAC1C\xB7\uC9C4\uAC08\uC0C9 \uBC84\uAC74\uB514 \uC548\uC7A5\uACFC \uD06C\uB86C \uD578\uB4E4\uBC14\xB7\uBCA8, \uCE60 \uBC97\uACA8\uC9D0\uACFC \uD759\uBC1B\uC774 \uD759\uB54C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-2.95,0,-.4]],["nureongi","\uB204\uB801\uC774\uC640 \uB098\uBB34 \uAC1C\uC9D1",Nd,8e3,"\uAC1C\uC9D1 \uAC00\uB85C 0.68 m \xB7 \uAE4A\uC774 0.54 m","\uC0B4\uC9DD \uC6C5\uD06C\uB9B0 \uB204\uB801\uC774\uAC00 \uADC0\uB97C \uCAD1\uAE0B \uC138\uC6B0\uACE0 \uAF2C\uB9AC\uB97C \uD504\uB85C\uD3A0\uB7EC\uCC98\uB7FC \uB3CC\uB9AC\uBA70 \uC138 \uBC88 \uC648\uC648 \uC9D6\uC5B4 \uAC1C\uC9D1\uACFC \uC591\uC740 \uBC25\uADF8\uB987\uC744 \uB4E4\uC369\uC778 \uB4A4, \uACE0\uAC1C\uB97C \uAC38\uC6C3\uD558\uBA70 \uB3CC\uC544\uC635\uB2C8\uB2E4.","\uC544\uCE58\uD615 \uCD9C\uC785\uAD6C\uC640 \uC9DA\uB2E8\uC774 \uAE54\uB9B0 \uB098\uBB34 \uD310\uC790 \uBC15\uACF5 \uAC1C\uC9D1, \uB179\uC2A8 \uACE8\uD310 \uD568\uC11D \uC9C0\uBD95, \uBC18\uC811\uD798 \uAC08\uC0C9 \uADC0\xB7\uD06C\uB9BC\uC0C9 \uAC00\uC2B4\uACFC \uC591\uB9D0\xB7\uB465\uADFC C\uC790 \uAF2C\uB9AC\uB97C \uAC16\uCD98 \uB85C\uC6B0\uD3F4\uB9AC \uB204\uB801\uC774, \uBAA8\uC11C\uB9AC \uC544\uC774\uBCFC\uD2B8 13\uB2E8 \uC1E0\uC0AC\uC2AC\uACFC \uC0AC\uB2E4\uB9AC\uAF34 \uC591\uC740 \uBC25\uADF8\uB987\xB7\uD770\uBC25 \uC54C\uAC31\uC774\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-3.2,0,1.7]]].map(([r,t,e,n,i,s,a,o,l=r+".png"])=>({id:r,name:t,create:e,budget:n,size:i,gag:s,difference:a,position:o,ref:l}));var fn=r=>document.getElementById(r),qh=document.body.dataset.prefix,Ud=Xh.find(r=>r.id===document.body.dataset.item),Bd=fn("stage"),Da=fn("scene"),zi=new dl({canvas:Da,antialias:!0,alpha:!1});zi.setPixelRatio(Math.min(devicePixelRatio,2));zi.shadowMap.enabled=!0;zi.shadowMap.type=jo;zi.toneMapping=wa;zi.toneMappingExposure=1.04;zi.outputColorSpace=rn;var Sr=new Lr,Bi=new En(32,1,.003,80),Wr=new ml(Bi,Da);Wr.enableDamping=!0;Wr.maxPolarAngle=Math.PI*.48;var{key:Yh}=$u(Sr,zi);Yh.shadow.intensity=.38;var Gs=new oe(new tn(120,120),xt("#e0dfd4"));Gs.rotation.x=-Math.PI/2;Gs.receiveShadow=!0;Gs.position.y=-.012;Sr.add(Gs);var Xr=new an;Xr.name="yard";Sr.add(Xr);ne(Xr,6.75,.12,4.85,"#b6a083",0,-.072,0);var Bm="#927757",zm="#aa8b67";for(let r=0;r<10;r++){let t=-3.15+r*.7;At(Xr,.031,.046,.47,Bm,t,.235,-2.24,7)}for(let r of[.18,.36])Et(Xr,[-3.16,r,-2.24],[3.16,r,-2.24],.026,zm,6);for(let r=0;r<33;r++){let t=-3.14+r*71%621*.01,e=-2.12+r*31%19*.008,n=.05+r%4*.018;for(let i of[-1,1])Et(Xr,[t,0,e],[t+i*.025,n,e-.014],.009,"#888b63",3,.001)}var Mi=Xh.map(r=>{let t=r.create();Sr.add(t.root);let e=new an;return e.add(td(t.root).mesh),Sr.add(e),{...r,api:t,contact:e}}),km=fn("list"),zd=new Map,Be=null,zs=!0,tr=!1,Zh=null,ks=!1,xl=0;for(let r of Mi){let t=document.createElement("button");t.className="row",t.setAttribute("aria-pressed","false");let e=new Image;e.src=qh+"references/"+r.ref,e.alt="";let n=document.createElement("b");n.textContent=r.name;let i=document.createElement("small");i.textContent=r.api.triangles.toLocaleString()+" \u25B3",t.append(e,n,i),t.onclick=()=>bl(r),km.append(t),zd.set(r,t)}function Gm(r){let t=new Set;return r.root.traverse(e=>{e.isGroup&&!["motion",r.root.name].includes(e.name)&&t.add(e.name)}),[...t]}function Na(){let r=new F,t=new F;Be?(new pn().setFromObject(Be.api.root).getSize(t),new pn().setFromObject(Be.api.root).getCenter(r)):(r.set(0,.48,-.18),t.set(6.75,2.2,4.8)),Be&&ks&&(Be.id==="walker-cart"?(r.z+=.5,t.z+=1.1,t.y=Math.max(t.y,1.24)):Be.id==="kimchi"?(r.x=.065,t.x=.78,t.z=.68):Be.id==="popper"?(r.x+=.22,t.x+=.55,t.y=Math.max(t.y,1.35)):Be.id==="handcart"?(r.y+=.18,t.y=Math.max(t.y,1.35)):Be.id==="phone-booth"?(r.z+=.2,t.z+=.75):Be.id==="cargo-bike"?(r.z+=.14,t.z+=.55,t.x+=.3):(t.multiplyScalar(Be.id==="darai"?1.46:1.24),r.y+=t.y*.055));let e=Be?Qu(Be.id):new F(2.8,3.25,6.45),n=Be?Math.max(t.y,t.x/Bi.aspect,t.z*.72/Bi.aspect,(t.x+t.z)*.49):Math.max(4.55,7.05/Bi.aspect),i=(Be?1.32:1.13)*n/(2*Math.tan(xi.degToRad(Bi.fov/2)))+(Be?.id==="walker-cart"?.44:0);Wr.target.copy(r),Bi.position.copy(r).addScaledVector(e.normalize(),i),Wr.minDistance=i*.2,Wr.maxDistance=i*3.2,Wr.update();let s=Be?Math.max(n*1.25,1.2):5;Object.assign(Yh.shadow.camera,{left:-s,right:s,top:s,bottom:-s}),Yh.shadow.camera.updateProjectionMatrix()}function bl(r){Be=r,tr=!1,Zh=null,ks=!1,xl++;for(let e of Mi)e.api.root.visible=!r||e===r,e.api.root.position.fromArray(r?[0,0,0]:e.position),e.api.root.rotation.y=r?0:e.id==="tiller"?-.68:e.id==="cargo-bike"?1.57:0,e.contact.position.copy(e.api.root.position),e.contact.rotation.copy(e.api.root.rotation),e.contact.visible=e.api.root.visible,e.api.idleEnabled=zs,e.api.update(0),zd.get(e).setAttribute("aria-pressed",String(e===r));Xr.visible=!r,Gs.position.y=r?-6e-4:-.135,Sr.background=new ue(r?"#eeeee7":"#e2e2d4"),Gs.material.color.set(r?"#e3e3d7":"#d4d4c1"),fn("label").textContent=r?r.name:`\uC18C\uD488 ${Mi.length}\uC885\uC774 \uB193\uC778 \uB9C8\uB2F9`,fn("gag").textContent=r?"\uAC1C\uADF8!":"\uBAA8\uB450 \uAC1C\uADF8!",fn("explode").hidden=!r,fn("explode").setAttribute("aria-pressed","false"),fn("explode").textContent="\uBD80\uD488 \uD3BC\uCE58\uAE30",fn("stats").textContent=r?r.api.triangles.toLocaleString()+" / "+r.budget.toLocaleString()+" \u25B3":Mi.reduce((e,n)=>e+n.api.triangles,0).toLocaleString()+" \u25B3";let t=fn("detail");if(t.replaceChildren(),r){let e=document.createElement("a");e.href=qh+"references/"+r.ref,e.target="_blank";let n=new Image;n.src=e.href,n.alt=r.name+" \uC0DD\uC131 \uB808\uD37C\uB7F0\uC2A4",e.append(n);let i=document.createElement("div"),s=document.createElement("h2");s.textContent=r.name;let a=document.createElement("p");a.className="muted",a.textContent=r.size;let o=document.createElement("p");o.textContent=r.gag;let l=document.createElement("a");l.href=qh+"props/"+r.id+"/"+r.id+".preview.html",l.textContent="\uAC1C\uBCC4 \uBBF8\uB9AC\uBCF4\uAE30";let c=document.createElement("a");c.href=e.href,c.target="_blank",c.textContent="\uB808\uD37C\uB7F0\uC2A4 \uC6D0\uBCF8";let h=document.createElement("details"),u=document.createElement("summary");u.textContent="\uBD80\uD488\uACFC \uB808\uD37C\uB7F0\uC2A4 \uCC28\uC774";let d=document.createElement("p");d.textContent=Gm(r.api).join(" \xB7 ");let m=document.createElement("p");m.textContent=r.difference,h.append(u,m,d),i.append(s,a,o,c,l,h),t.append(e,i)}else{let e=document.createElement("div"),n=document.createElement("h2"),i=document.createElement("p");n.textContent="\uD55C \uB9C8\uB2F9\uC5D0 \uB193\uACE0 \uBCF4\uB294 \uC2E4\uC81C \uD06C\uAE30",i.textContent="\uC18C\uD488\uC744 \uB204\uB974\uBA74 \uAC00\uAE4C\uC774\uC11C \uB3CC\uB824 \uBCF4\uACE0, \uC0DD\uC131 \uC774\uBBF8\uC9C0\uC640 \uAC8C\uC784 \uBAA8\uB378\uC744 \uBE44\uAD50\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",e.append(n,i),t.append(e)}Na()}fn("yard").onclick=()=>bl(null);fn("gag").onclick=()=>{tr=!1,kd();let r=++xl;Be&&!ks&&(ks=!0,Na()),Promise.all((Be?[Be]:Mi).map(t=>(t.contact.visible=!1,t.api.playGag()))).then(()=>{if(r===xl)for(let t of Be?[Be]:Mi)t.contact.visible=t.api.root.visible&&!tr;r===xl&&ks&&(ks=!1,Na())})};fn("idle").onclick=()=>{zs=!zs,Mi.forEach(r=>r.api.idleEnabled=zs),fn("idle").setAttribute("aria-pressed",String(zs)),fn("idle").textContent="\uB300\uAE30 \uB3D9\uC791 "+(zs?"\uCF1C\uC9D0":"\uAEBC\uC9D0")};function kd(){fn("explode").setAttribute("aria-pressed",String(tr)),fn("explode").textContent=tr?"\uBD80\uD488 \uBAA8\uC73C\uAE30":"\uBD80\uD488 \uD3BC\uCE58\uAE30"}fn("explode").onclick=()=>{tr=!tr,Be.contact.visible=!tr,kd()};fn("reset").onclick=Na;var Fd=new ba,Od=new Nt,Ml=null;Da.addEventListener("pointerdown",r=>Ml=[r.clientX,r.clientY]);Da.addEventListener("pointerup",r=>{if(!Ml||Math.hypot(r.clientX-Ml[0],r.clientY-Ml[1])>5)return;let t=Da.getBoundingClientRect();Od.set(2*(r.clientX-t.left)/t.width-1,1-2*(r.clientY-t.top)/t.height),Fd.setFromCamera(Od,Bi);let e=[];for(let a of Be?[Be]:Mi)a.api.root.traverseVisible(o=>{o.isMesh&&e.push(o)});let n=Fd.intersectObjects(e,!1)[0];if(!n)return;let i=n.object;if(Be){Zh=i.parent.name,fn("label").textContent=Be.name+" \xB7 "+Zh;return}for(;i.parent&&i.parent!==Sr;)i=i.parent;let s=Mi.find(a=>a.api.root===i);s&&bl(s)});function Gd(){let{width:r,height:t}=Bd.getBoundingClientRect();zi.setSize(r,t,!1),Bi.aspect=r/t,Bi.updateProjectionMatrix(),Na()}Gd();bl(Ud?Mi.find(r=>r.id===Ud.id):null);new ResizeObserver(Gd).observe(Bd);var jh=0;zi.setAnimationLoop(r=>{let t=jh?Math.min((r-jh)/1e3,.12):0;jh=r;for(let e of Be?[Be]:Mi)e.api.update(t);Be&&tr&&nd(Be.api.root,1.47,1.29),Wr.update(),zi.render(Sr,Bi)});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
