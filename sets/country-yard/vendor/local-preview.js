(()=>{var _r={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},vr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},P0=0,fc=1,I0=2;var Ta=1,Yo=2,Ts=3,Es=0,Un=1,_e=2,Ni=0,Ea=1,mc=2,gc=3,_c=4,L0=5;var ws=100,D0=101,N0=102,U0=103,F0=104,O0=200,B0=201,z0=202,k0=203,H0=204,G0=205,V0=206,W0=207,X0=208,j0=209,Y0=210,q0=211,Z0=212,J0=213,K0=214,vc=0,yc=1,xc=2,qo=3,Mc=4,bc=5,Sc=6,Tc=7,$0=0,Q0=1,tu=2,_i=0,Ec=1,wc=2,Ac=3,wa=4,Rc=5,Cc=6,Pc=7;var Ic=300,As=301,Or=302,Zo=303,Jo=304,Aa=306,wn=1e3,Ri=1001,uo=1002,Dn=1003,eu=1004;var Ra=1005;var Mn=1006,Ko=1007;var Br=1008;var ti=1009,Lc=1010,Dc=1011,Rs=1012,$o=1013,Qi=1014,oi=1015,Ui=1016,Qo=1017,tl=1018,Cs=1020,Nc=35902,Uc=35899,nu=1021,iu=1022,vi=1023,yr=1026,zr=1027,el=1028,nl=1029,Ps=1030,Fc=1031;var Oc=1033,il=33776,rl=33777,sl=33778,al=33779,Bc=35840,zc=35841,kc=35842,Hc=35843,Gc=36196,Vc=37492,Wc=37496,Xc=37488,jc=37489,Yc=37490,qc=37491,Zc=37808,Jc=37809,Kc=37810,$c=37811,Qc=37812,th=37813,eh=37814,nh=37815,ih=37816,rh=37817,sh=37818,ah=37819,oh=37820,lh=37821,ch=36492,hh=36494,uh=36495,dh=36283,ph=36284,fh=36285,mh=36286;var ta=2300,po=2301,ho=2302,ec=2303,nc=2400,ic=2401,rc=2402;var ru=0,su=1,yi="",sn="srgb",Ir="srgb-linear",ea="linear",He="srgb";var Pr=7680;var au=512,ou=513,lu=514,ol=515,cu=516,hu=517,ll=518,uu=519,sc=35044;var gh="300 es",Zi=2e3,cs=2001;function Xd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function na(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function du(){let r=na("canvas");return r.style.display="block",r}var t0={},hs=null;function _h(...r){let t="THREE."+r.shift();hs?hs("log",t,...r):console.log(t,...r)}function pu(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ge(...r){let t="THREE."+(r=pu(r)).shift();if(hs)hs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function me(...r){let t="THREE."+(r=pu(r)).shift();if(hs)hs("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function ia(...r){let t=r.join(" ");t in t0||(t0[t]=!0,ge(...r))}function fu(r,t,e){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}},e)})}var mu={[vc]:1,[xc]:6,[Mc]:7,[qo]:5,[yc]:0,[Sc]:2,[Tc]:4,[bc]:3},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n!==void 0&&n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],e0=1234567,os=Math.PI/180,us=180/Math.PI;function kr(){let r=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Pn[255&r]+Pn[r>>8&255]+Pn[r>>16&255]+Pn[r>>24&255]+"-"+Pn[255&t]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[63&e|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[255&n]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function Re(r,t,e){return Math.max(t,Math.min(e,r))}function ac(r,t){return(r%t+t)%t}function Ks(r,t,e){return(1-e)*r+e*t}function as(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function kn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var xi={DEG2RAD:os,RAD2DEG:us,generateUUID:kr,clamp:Re,euclideanModulo:ac,mapLinear:function(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)},inverseLerp:function(r,t,e){return r!==t?(e-r)/(t-r):0},lerp:Ks,damp:function(r,t,e,n){return Ks(r,t,1-Math.exp(-e*n))},pingpong:function(r,t=1){return t-Math.abs(ac(r,2*t)-t)},smoothstep:function(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t))*r*(3-2*r)},smootherstep:function(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t))*r*r*(r*(6*r-15)+10)},randInt:function(r,t){return r+Math.floor(Math.random()*(t-r+1))},randFloat:function(r,t){return r+Math.random()*(t-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(e0=r);let t=e0+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(r){return r*os},radToDeg:function(r){return r*us},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,t,e,n,i){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),d=a((t-n)/2),f=s((n-t)/2),_=a((n-t)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*_,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*_,o*c);break;case"ZYZ":r.set(l*_,l*f,o*h,o*c);break;default:ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:kn,denormalize:as},Ut=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],_=s[a+2],p=s[a+3];if(u!==p||l!==d||c!==f||h!==_){let v=l*d+c*f+h*_+u*p;v<0&&(d=-d,f=-f,_=-_,p=-p,v=-v);let m=1-o;if(v<.9995){let g=Math.acos(v),y=Math.sin(g);m=Math.sin(m*g)/y,l=l*m+d*(o=Math.sin(o*g)/y),c=c*m+f*o,h=h*m+_*o,u=u*m+p*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+_*o,u=u*m+p*o;let g=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=g,c*=g,h*=g,u*=g}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],_=s[a+3];return t[e]=o*_+h*u+l*f-c*d,t[e+1]=l*_+h*d+c*u-o*f,t[e+2]=c*_+h*f+o*d-l*u,t[e+3]=h*_-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),_=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(n0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(n0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rl.copy(this).projectOnVector(t),this.sub(Rl)}reflect(t){return this.sub(Rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new O,n0=new bn,Ce=class r{constructor(t,e,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],p=i[0],v=i[3],m=i[6],g=i[1],y=i[4],b=i[7],M=i[2],E=i[5],I=i[8];return s[0]=a*p+o*g+l*M,s[3]=a*v+o*y+l*E,s[6]=a*m+o*b+l*I,s[1]=c*p+h*g+u*M,s[4]=c*v+h*y+u*E,s[7]=c*m+h*b+u*I,s[2]=d*p+f*g+_*M,s[5]=d*v+f*y+_*E,s[8]=d*m+f*b+_*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,_=e*u+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/_;return t[0]=u*p,t[1]=(i*c-h*n)*p,t[2]=(o*n-i*a)*p,t[3]=d*p,t[4]=(h*e-i*l)*p,t[5]=(i*s-o*e)*p,t[6]=f*p,t[7]=(n*l-c*e)*p,t[8]=(a*e-n*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new Ce,i0=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r0=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){let r={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===He&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?ea:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ia("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ia("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ir]:{primaries:t,whitePoint:n,transfer:ea,toXYZ:i0,fromXYZ:r0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:He,toXYZ:i0,fromXYZ:r0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),r}var Fe=jd();function qi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function ls(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var qr,fo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qr===void 0&&(qr=na("canvas")),qr.width=t.width,qr.height=t.height;let i=qr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=qr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=na("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*qi(s[a]/255);return n.putImageData(i,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*qi(e[n]/255)):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yd=0,ds=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Pl(i[a].image)):s.push(Pl(i[a]))}else s=Pl(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Pl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?fo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}var qd=0,Il=new O,Hn=class r extends Ci{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=kr(),this.name="",this.source=new ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n:ge(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wn:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case wn:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null,Hn.DEFAULT_MAPPING=Ic,Hn.DEFAULT_ANISOTROPY=1;var Ke=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],p=l[2],v=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-p)<.01&&Math.abs(_-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+p)<.1&&Math.abs(_+v)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,b=(f+1)/2,M=(m+1)/2,E=(h+d)/4,I=(u+p)/4,L=(_+v)/4;return y>b&&y>M?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=E/n,s=I/n):b>M?b<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),n=E/i,s=L/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=I/s,i=L/s),this.set(n,i,s,e),this}let g=Math.sqrt((v-_)*(v-_)+(u-p)*(u-p)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(v-_)/g,this.y=(u-p)/g,this.z=(d-h)/g,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mo=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},s=new Hn(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ds(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends mo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ra=class extends Hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends Hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ae=class r{constructor(t,e,n,i,s,a,o,l,c,h,u,d,f,_,p,v){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,d,f,_,p,v)}set(t,e,n,i,s,a,o,l,c,h,u,d,f,_,p,v){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=_,m[11]=p,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Zr.setFromMatrixColumn(t,0).length(),s=1/Zr.setFromMatrixColumn(t,1).length(),a=1/Zr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*h,f=a*u,_=o*h,p=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+_*c,e[5]=d-p*c,e[9]=-o*l,e[2]=p-d*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,_=c*h,p=c*u;e[0]=d+p*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=p+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,_=c*h,p=c*u;e[0]=d-p*o,e[4]=-a*u,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=p-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,_=o*h,p=o*u;e[0]=l*h,e[4]=_*c-f,e[8]=d*c+p,e[1]=l*u,e[5]=p*c+d,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,_=o*l,p=o*c;e[0]=l*h,e[4]=p-d*u,e[8]=_*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+_,e[10]=d-p*u}else if(t.order==="XZY"){let d=a*l,f=a*c,_=o*l,p=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+p,e[5]=a*h,e[9]=f*u-_,e[2]=_*u-f,e[6]=o*h,e[10]=p*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,Jd)}lookAt(t,e,n){let i=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),ir.crossVectors(n,jn),ir.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),ir.crossVectors(n,jn)),ir.normalize(),Oa.crossVectors(jn,ir),i[0]=ir.x,i[4]=Oa.x,i[8]=jn.x,i[1]=ir.y,i[5]=Oa.y,i[9]=jn.y,i[2]=ir.z,i[6]=Oa.z,i[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],p=n[6],v=n[10],m=n[14],g=n[3],y=n[7],b=n[11],M=n[15],E=i[0],I=i[4],L=i[8],A=i[12],k=i[1],N=i[5],P=i[9],D=i[13],H=i[2],G=i[6],K=i[10],T=i[14],j=i[3],lt=i[7],nt=i[11],Y=i[15];return s[0]=a*E+o*k+l*H+c*j,s[4]=a*I+o*N+l*G+c*lt,s[8]=a*L+o*P+l*K+c*nt,s[12]=a*A+o*D+l*T+c*Y,s[1]=h*E+u*k+d*H+f*j,s[5]=h*I+u*N+d*G+f*lt,s[9]=h*L+u*P+d*K+f*nt,s[13]=h*A+u*D+d*T+f*Y,s[2]=_*E+p*k+v*H+m*j,s[6]=_*I+p*N+v*G+m*lt,s[10]=_*L+p*P+v*K+m*nt,s[14]=_*A+p*D+v*T+m*Y,s[3]=g*E+y*k+b*H+M*j,s[7]=g*I+y*N+b*G+M*lt,s[11]=g*L+y*P+b*K+M*nt,s[15]=g*A+y*D+b*T+M*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],_=t[3],p=t[7],v=t[11],m=t[15],g=l*f-c*d,y=o*f-c*u,b=o*d-l*u,M=a*f-c*h,E=a*d-l*h,I=a*u-o*h;return e*(p*g-v*y+m*b)-n*(_*g-v*M+m*E)+i*(_*y-p*M+m*I)-s*(_*b-p*E+v*I)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],_=t[12],p=t[13],v=t[14],m=t[15],g=e*o-n*a,y=e*l-i*a,b=e*c-s*a,M=n*l-i*o,E=n*c-s*o,I=i*c-s*l,L=h*p-u*_,A=h*v-d*_,k=h*m-f*_,N=u*v-d*p,P=u*m-f*p,D=d*m-f*v,H=g*D-y*P+b*N+M*k-E*A+I*L;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/H;return t[0]=(o*D-l*P+c*N)*G,t[1]=(i*P-n*D-s*N)*G,t[2]=(p*I-v*E+m*M)*G,t[3]=(d*E-u*I-f*M)*G,t[4]=(l*k-a*D-c*A)*G,t[5]=(e*D-i*k+s*A)*G,t[6]=(v*b-_*I-m*y)*G,t[7]=(h*I-d*b+f*y)*G,t[8]=(a*P-o*k+c*L)*G,t[9]=(n*k-e*P-s*L)*G,t[10]=(_*E-p*b+m*g)*G,t[11]=(u*b-h*E-f*g)*G,t[12]=(o*A-a*N-l*L)*G,t[13]=(e*N-n*A+i*L)*G,t[14]=(p*y-_*M-v*g)*G,t[15]=(h*M-u*y+d*g)*G,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,_=s*u,p=a*h,v=a*u,m=o*u,g=l*c,y=l*h,b=l*u,M=n.x,E=n.y,I=n.z;return i[0]=(1-(p+m))*M,i[1]=(f+b)*M,i[2]=(_-y)*M,i[3]=0,i[4]=(f-b)*E,i[5]=(1-(d+m))*E,i[6]=(v+g)*E,i[7]=0,i[8]=(_+y)*I,i[9]=(v-g)*I,i[10]=(1-(d+p))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Zr.set(i[0],i[1],i[2]).length(),o=Zr.set(i[4],i[5],i[6]).length(),l=Zr.set(i[8],i[9],i[10]).length();s<0&&(a=-a),pi.copy(this);let c=1/a,h=1/o,u=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,e.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),_,p;if(l)_=s/(a-s),p=a*s/(a-s);else if(o===Zi)_=-(a+s)/(a-s),p=-2*a*s/(a-s);else{if(o!==cs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);_=-a/(a-s),p=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),_,p;if(l)_=1/(a-s),p=a/(a-s);else if(o===Zi)_=-2/(a-s),p=-(a+s)/(a-s);else{if(o!==cs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);_=-1/(a-s),p=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zr=new O,pi=new Ae,Zd=new O(0,0,0),Jd=new O(1,1,1),ir=new O,Oa=new O,jn=new O,s0=new Ae,a0=new bn,Wn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return s0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(s0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return a0.setFromEuler(this),this.setFromQuaternion(a0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var ps=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},Kd=0,o0=new O,Jr=new bn,Gi=new Ae,Ba=new O,Ws=new O,$d=new O,Qd=new bn,l0=new O(1,0,0),c0=new O(0,1,0),h0=new O(0,0,1),u0={type:"added"},tp={type:"removed"},Kr={type:"childadded",child:null},Ll={type:"childremoved",child:null},pn=class r extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new O,e=new Wn,n=new bn,i=new O(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Ce}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(l0,t)}rotateY(t){return this.rotateOnAxis(c0,t)}rotateZ(t){return this.rotateOnAxis(h0,t)}translateOnAxis(t,e){return o0.copy(t).applyQuaternion(this.quaternion),this.position.add(o0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(l0,t)}translateY(t){return this.translateOnAxis(c0,t)}translateZ(t){return this.translateOnAxis(h0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ba.copy(t):Ba.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Ws,Ba,this.up):Gi.lookAt(Ba,Ws,this.up),this.quaternion.setFromRotationMatrix(Gi),i&&(Gi.extractRotation(i.matrixWorld),Jr.setFromRotationMatrix(Gi),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(u0),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tp),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(u0),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};pn.DEFAULT_UP=new O(0,1,0),pn.DEFAULT_MATRIX_AUTO_UPDATE=!0,pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ep={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let p of t.hand.values()){let v=e.getJointPose(p,n),m=this._getHandJoint(c,p);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},za={h:0,s:0,l:0};function Dl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+6*(t-r)*e:e<.5?t:e<2/3?r+6*(t-r)*(2/3-e):r}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Fe.workingColorSpace){if(t=ac(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Dl(a,s,t+1/3),this.g=Dl(a,s,t),this.b=Dl(a,s,t-1/3)}return Fe.colorSpaceToWorking(this,i),this}setStyle(t,e=sn){function n(s){s!==void 0&&parseFloat(s)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ge("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Fe.workingToColorSpace(In.copy(this),t),65536*Math.round(Re(255*In.r,0,255))+256*Math.round(Re(255*In.g,0,255))+Math.round(Re(255*In.b,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(In.copy(this),e);let n=In.r,i=In.g,s=In.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=sn){Fe.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,i=In.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(t,e,n){return this.getHSL(rr),this.setHSL(rr.h+t,rr.s+e,rr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rr),t.getHSL(za);let n=Ks(rr.h,za.h,e),i=Ks(rr.s,za.s,e),s=Ks(rr.l,za.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ue;ue.NAMES=gu;var Lr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},fi=new O,Vi=new O,Nl=new O,Wi=new O,$r=new O,Qr=new O,d0=new O,Ul=new O,Fl=new O,Ol=new O,Bl=new Ke,zl=new Ke,kl=new Ke,Yi=class r{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),fi.subVectors(t,e),i.cross(fi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){fi.subVectors(i,e),Vi.subVectors(n,e),Nl.subVectors(t,e);let a=fi.dot(fi),o=fi.dot(Vi),l=fi.dot(Nl),c=Vi.dot(Vi),h=Vi.dot(Nl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,_=(a*h-o*l)*d;return s.set(1-f-_,_,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Wi)!==null&&Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Bl.setScalar(0),zl.setScalar(0),kl.setScalar(0),Bl.fromBufferAttribute(t,e),zl.fromBufferAttribute(t,n),kl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Bl,s.x),a.addScaledVector(zl,s.y),a.addScaledVector(kl,s.z),a}static isFrontFacing(t,e,n,i){return fi.subVectors(n,e),Vi.subVectors(t,e),fi.cross(Vi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),.5*fi.cross(Vi).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;$r.subVectors(i,n),Qr.subVectors(s,n),Ul.subVectors(t,n);let l=$r.dot(Ul),c=Qr.dot(Ul);if(l<=0&&c<=0)return e.copy(n);Fl.subVectors(t,i);let h=$r.dot(Fl),u=Qr.dot(Fl);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector($r,a);Ol.subVectors(t,s);let f=$r.dot(Ol),_=Qr.dot(Ol);if(_>=0&&f<=_)return e.copy(s);let p=f*c-l*_;if(p<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Qr,o);let v=h*_-f*u;if(v<=0&&u-h>=0&&f-_>=0)return d0.subVectors(s,i),o=(u-h)/(u-h+(f-_)),e.copy(i).addScaledVector(d0,o);let m=1/(v+p+d);return a=p*m,o=d*m,e.copy(n).addScaledVector($r,a).addScaledVector(Qr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mi):mi.fromBufferAttribute(s,a),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),Ha.subVectors(this.max,Xs),ts.subVectors(t.a,Xs),es.subVectors(t.b,Xs),ns.subVectors(t.c,Xs),sr.subVectors(es,ts),ar.subVectors(ns,es),wr.subVectors(ts,ns);let e=[0,-sr.z,sr.y,0,-ar.z,ar.y,0,-wr.z,wr.y,sr.z,0,-sr.x,ar.z,0,-ar.x,wr.z,0,-wr.x,-sr.y,sr.x,0,-ar.y,ar.x,0,-wr.y,wr.x,0];return!!Hl(e,ts,es,ns,Ha)&&(e=[1,0,0,0,1,0,0,0,1],!!Hl(e,ts,es,ns,Ha)&&(Ga.crossVectors(sr,ar),e=[Ga.x,Ga.y,Ga.z],Hl(e,ts,es,ns,Ha)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(mi).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new O,new O,new O,new O,new O,new O,new O,new O],mi=new O,ka=new fn,ts=new O,es=new O,ns=new O,sr=new O,ar=new O,wr=new O,Xs=new O,Ha=new O,Ga=new O,Ar=new O;function Hl(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ar.fromArray(r,s);let o=i.x*Math.abs(Ar.x)+i.y*Math.abs(Ar.y)+i.z*Math.abs(Ar.z),l=t.dot(Ar),c=e.dot(Ar),h=n.dot(Ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Gm=np();function np(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var dn=new O,Va=new Ut,ip=0,Ln=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sc,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=as(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=kn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=as(e,this.array)),e}setX(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=as(e,this.array)),e}setY(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=as(e,this.array)),e}setZ(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=as(e,this.array)),e}setW(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=kn(e,this.array),n=kn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=kn(e,this.array),n=kn(n,this.array),i=kn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=kn(e,this.array),n=kn(n,this.array),i=kn(i,this.array),s=kn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sc&&(t.usage=this.usage),t}};var sa=class extends Ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var aa=class extends Ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},rp=new fn,js=new O,Gl=new O,si=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=.5*(n-this.radius);this.center.addScaledVector(js,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(Gl)),this.expandByPoint(js.copy(t.center).sub(Gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sp=0,ii=new Ae,Vl=new pn,is=new O,Yn=new fn,Ys=new fn,xn=new O,be=class r extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new((function(e){for(let n=e.length-1;n>=0;--n)if(e[n]>=65535)return!0;return!1})(t)?aa:sa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ce().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return Vl.lookAt(t),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new O,1/0);if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(Yn.min,Ys.min),Yn.expandByPoint(xn),xn.addVectors(Yn.max,Ys.max),Yn.expandByPoint(xn)):(Yn.expandByPoint(Ys.min),Yn.expandByPoint(Ys.max))}Yn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)xn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(xn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xn.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(t,c),xn.add(is)),i=Math.max(i,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new O,l[L]=new O;let c=new O,h=new O,u=new O,d=new Ut,f=new Ut,_=new Ut,p=new O,v=new O;function m(L,A,k){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,k),d.fromBufferAttribute(s,L),f.fromBufferAttribute(s,A),_.fromBufferAttribute(s,k),h.sub(c),u.sub(c),f.sub(d),_.sub(d);let N=1/(f.x*_.y-_.x*f.y);isFinite(N)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(N),v.copy(u).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(N),o[L].add(p),o[A].add(p),o[k].add(p),l[L].add(v),l[A].add(v),l[k].add(v))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let L=0,A=g.length;L<A;++L){let k=g[L],N=k.start;for(let P=N,D=N+k.count;P<D;P+=3)m(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new O,b=new O,M=new O,E=new O;function I(L){M.fromBufferAttribute(i,L),E.copy(M);let A=o[L];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),b.crossVectors(E,A);let k=b.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,k)}for(let L=0,A=g.length;L<A;++L){let k=g[L],N=k.start;for(let P=N,D=N+k.count;P<D;P+=3)I(t.getX(P+0)),I(t.getX(P+1)),I(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ln(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new O,s=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let _=t.getX(d+0),p=t.getX(d+1),v=t.getX(d+2);i.fromBufferAttribute(e,_),s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,_=0;for(let p=0,v=l.length;p<v;p++){f=o.isInterleavedBufferAttribute?l[p]*o.data.stride+o.offset:l[p]*h;for(let m=0;m<h;m++)d[_++]=c[f++]}return new Ln(d,h,u)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=t(i[o],n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=t(c[h],n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vm=new O;var ap=0,Ji=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ge(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:ge(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wm=new O,Xm=new O,jm=new O,Ym=new Ut,qm=new Ut,Zm=new Ae,Jm=new O,Km=new O,$m=new O,Qm=new Ut,tg=new Ut,eg=new Ut;var ng=new O,ig=new O;var ji=new O,Wl=new O,Wa=new O,or=new O,Xl=new O,Xa=new O,jl=new O,Pi=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Wl.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),or.copy(this.origin).sub(Wl);let s=.5*t.distanceTo(e),a=-this.direction.dot(Wa),o=or.dot(this.direction),l=-or.dot(Wa),c=or.lengthSq(),h=Math.abs(1-a*a),u,d,f,_;if(h>0)if(u=a*l-o,d=a*o-l,_=s*h,u>=0)if(d>=-_)if(d<=_){let p=1/h;u*=p,d*=p,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Wl).addScaledVector(Wa,d),f}intersectSphere(t,e){ji.subVectors(t.center,this.origin);let n=ji.dot(this.direction),i=ji.dot(ji)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,n,i,s){Xl.subVectors(e,t),Xa.subVectors(n,t),jl.crossVectors(Xl,Xa);let a,o=this.direction.dot(jl);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}or.subVectors(this.origin,t);let l=a*this.direction.dot(Xa.crossVectors(or,Xa));if(l<0)return null;let c=a*this.direction.dot(Xl.cross(or));if(c<0||l+c>o)return null;let h=-a*or.dot(jl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ki=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},p0=new Ae,Rr=new Pi,ja=new si,f0=new O,Ya=new O,qa=new O,Za=new O,Yl=new O,Ja=new O,m0=new O,Ka=new O,le=class extends pn{constructor(t=new be,e=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){Ja.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Yl.fromBufferAttribute(u,t),a?Ja.addScaledVector(Yl,h):Ja.addScaledVector(Yl.sub(e),h))}e.add(Ja)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),Rr.copy(t.ray).recast(t.near),ja.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(ja,f0)===null||Rr.origin.distanceToSquared(f0)>(t.far-t.near)**2))return;p0.copy(s).invert(),Rr.copy(t.ray).applyMatrix4(p0),n.boundingBox!==null&&Rr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,Rr)}}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,p=d.length;_<p;_++){let v=d[_],m=a[v.materialIndex];for(let g=Math.max(v.start,f.start),y=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));g<y;g+=3)i=$a(this,m,t,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=v.materialIndex,e.push(i))}else for(let _=Math.max(0,f.start),p=Math.min(o.count,f.start+f.count);_<p;_+=3)i=$a(this,a,t,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),e.push(i));else if(l!==void 0)if(Array.isArray(a))for(let _=0,p=d.length;_<p;_++){let v=d[_],m=a[v.materialIndex];for(let g=Math.max(v.start,f.start),y=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));g<y;g+=3)i=$a(this,m,t,n,c,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=v.materialIndex,e.push(i))}else for(let _=Math.max(0,f.start),p=Math.min(l.count,f.start+f.count);_<p;_+=3)i=$a(this,a,t,n,c,h,u,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}};function $a(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,Ya),r.getVertexPosition(l,qa),r.getVertexPosition(c,Za);let h=(function(u,d,f,_,p,v,m,g){let y;if(y=d.side===1?_.intersectTriangle(m,v,p,!0,g):_.intersectTriangle(p,v,m,d.side===0,g),y===null)return null;Ka.copy(g),Ka.applyMatrix4(u.matrixWorld);let b=f.ray.origin.distanceTo(Ka);return b<f.near||b>f.far?null:{distance:b,point:Ka.clone(),object:u}})(r,t,e,n,Ya,qa,Za,m0);if(h){let u=new O;Yi.getBarycoord(m0,Ya,qa,Za,u),i&&(h.uv=Yi.getInterpolatedAttribute(i,o,l,c,u,new Ut)),s&&(h.uv1=Yi.getInterpolatedAttribute(s,o,l,c,u,new Ut)),a&&(h.normal=Yi.getInterpolatedAttribute(a,o,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};Yi.getNormal(Ya,qa,Za,d.normal),h.face=d,h.barycoord=u}return h}var rg=new O,sg=new Ke,ag=new Ke,og=new O,lg=new Ae,cg=new O,hg=new si,ug=new Ae,dg=new Pi;var oa=class extends Hn{constructor(t=null,e=1,n=1,i,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pg=new Ae,fg=new Ae;var la=class extends Ln{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rs=new Ae,g0=new Ae,Qa=[],_0=new fn,op=new Ae,qs=new le,Zs=new si,ur=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new la(new Float32Array(16*n),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,op)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),_0.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(_0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),Zs.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),t.ray.intersectsSphere(Zs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,rs),g0.multiplyMatrices(n,rs),qs.matrixWorld=g0,qs.raycast(t,Qa);for(let a=0,o=Qa.length;a<o;a++){let l=Qa[a];l.instanceId=s,l.object=this,e.push(l)}Qa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new la(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(i*this.count),i,this.count,el,oi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ql=new O,lp=new O,cp=new Ce,ri=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ql.subVectors(n,e).cross(lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ql),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cp.getNormalMatrix(t),i=this.coplanarPoint(ql).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cr=new si,hp=new Ut(.5,.5),to=new O,dr=class{constructor(t=new ri,e=new ri,n=new ri,i=new ri,s=new ri,a=new ri){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],_=s[8],p=s[9],v=s[10],m=s[11],g=s[12],y=s[13],b=s[14],M=s[15];if(i[0].setComponents(c-a,f-h,m-_,M-g).normalize(),i[1].setComponents(c+a,f+h,m+_,M+g).normalize(),i[2].setComponents(c+o,f+u,m+p,M+y).normalize(),i[3].setComponents(c-o,f-u,m-p,M-y).normalize(),n)i[4].setComponents(l,d,v,b).normalize(),i[5].setComponents(c-l,f-d,m-v,M-b).normalize();else if(i[4].setComponents(c-l,f-d,m-v,M-b).normalize(),e===Zi)i[5].setComponents(c+l,f+d,m+v,M+b).normalize();else{if(e!==cs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);i[5].setComponents(l,d,v,b).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(t){Cr.center.set(0,0,0);let e=hp.distanceTo(t.center);return Cr.radius=.7071067811865476+e,Cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(to.x=i.normal.x>0?t.max.x:t.min.x,to.y=i.normal.y>0?t.max.y:t.min.y,to.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ti=new Ae,Ei=new dr,_o=class r{constructor(){this.coordinateSystem=Zi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ei.setFromProjectionMatrix(Ti,i.coordinateSystem,i.reversedDepth),Ei.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ei.setFromProjectionMatrix(Ti,i.coordinateSystem,i.reversedDepth),Ei.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ei.setFromProjectionMatrix(Ti,i.coordinateSystem,i.reversedDepth),Ei.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ei.setFromProjectionMatrix(Ti,i.coordinateSystem,i.reversedDepth),Ei.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ei.setFromProjectionMatrix(Ti,i.coordinateSystem,i.reversedDepth),Ei.containsPoint(t))return!0}return!1}clone(){return new r}};var oc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},mg=new Ae,gg=new ue(1,1,1),_g=new dr,vg=new _o,yg=new fn,xg=new si,Mg=new O,bg=new O,Sg=new O,Tg=new oc,Eg=new le;var wg=new O,Ag=new O,Rg=new Ae,Cg=new Pi,Pg=new si,Ig=new O,Lg=new O;var Dg=new O,Ng=new O;var Ug=new Ae,Fg=new Pi,Og=new si,Bg=new O;var ca=class extends Hn{constructor(t=[],e=301,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jn=class extends Hn{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pr=class extends Hn{constructor(t,e,n=1014,i,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==yr&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vo=class extends pr{constructor(t,e=1014,n=301,i,s,a=1003,o=1003,l,c=1026){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kn=class r extends be{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;function _(p,v,m,g,y,b,M,E,I,L,A){let k=b/I,N=M/L,P=b/2,D=M/2,H=E/2,G=I+1,K=L+1,T=0,j=0,lt=new O;for(let nt=0;nt<K;nt++){let Y=nt*N-D;for(let $=0;$<G;$++){let Z=$*k-P;lt[p]=Z*g,lt[v]=Y*y,lt[m]=H,c.push(lt.x,lt.y,lt.z),lt[p]=0,lt[v]=0,lt[m]=E>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push($/I),u.push(1-nt/L),T+=1}}for(let nt=0;nt<L;nt++)for(let Y=0;Y<I;Y++){let $=d+Y+G*nt,Z=d+Y+G*(nt+1),Q=d+(Y+1)+G*(nt+1),ht=d+(Y+1)+G*nt;l.push($,Z,ht),l.push(Z,Q,ht),j+=6}o.addGroup(f,j,A),f+=j,d+=T}_("z","y","x",-1,-1,n,e,t,a,s,0),_("z","y","x",1,-1,n,e,-t,a,s,1),_("x","z","y",1,1,t,n,e,i,a,2),_("x","z","y",1,-1,t,n,-e,i,a,3),_("x","y","z",1,-1,t,e,n,i,s,4),_("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yo=class r extends be{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,_=2*n+s,p=i+1,v=new O,m=new O;for(let g=0;g<=_;g++){let y=0,b=0,M=0,E=0;if(g<=n){let A=g/n,k=A*Math.PI/2;b=-h-t*Math.cos(k),M=t*Math.sin(k),E=-t*Math.cos(k),y=A*u}else if(g<=n+s){let A=(g-n)/s;b=A*e-h,M=t,E=0,y=u+A*d}else{let A=(g-n-s)/n,k=A*Math.PI/2;b=h+t*Math.sin(k),M=t*Math.cos(k),E=t*Math.sin(k),y=u+d+A*u}let I=Math.max(0,Math.min(1,y/f)),L=0;g===0?L=.5/i:g===_&&(L=-.5/i);for(let A=0;A<=i;A++){let k=A/i,N=k*Math.PI*2,P=Math.sin(N),D=Math.cos(N);m.x=-M*D,m.y=b,m.z=M*P,o.push(m.x,m.y,m.z),v.set(-M*D,E,M*P),v.normalize(),l.push(v.x,v.y,v.z),c.push(k+L,I)}if(g>0){let A=(g-1)*p;for(let k=0;k<i;k++){let N=A+k,P=A+k+1,D=g*p+k,H=g*p+k+1;a.push(N,P,D),a.push(P,H,D)}}}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ii=class r extends be{constructor(t=1,e=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new O,h=new Ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Nn=class r extends be{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],_=0,p=[],v=n/2,m=0;function g(y){let b=_,M=new Ut,E=new O,I=0,L=y===!0?t:e,A=y===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,v*A,0),d.push(0,A,0),f.push(.5,.5),_++;let k=_;for(let N=0;N<=i;N++){let P=N/i*l+o,D=Math.cos(P),H=Math.sin(P);E.x=L*H,E.y=v*A,E.z=L*D,u.push(E.x,E.y,E.z),d.push(0,A,0),M.x=.5*D+.5,M.y=.5*H*A+.5,f.push(M.x,M.y),_++}for(let N=0;N<i;N++){let P=b+N,D=k+N;y===!0?h.push(D,D+1,P):h.push(D+1,D,P),I+=3}c.addGroup(m,I,y===!0?1:2),m+=I}(function(){let y=new O,b=new O,M=0,E=(e-t)/n;for(let I=0;I<=s;I++){let L=[],A=I/s,k=A*(e-t)+t;for(let N=0;N<=i;N++){let P=N/i,D=P*l+o,H=Math.sin(D),G=Math.cos(D);b.x=k*H,b.y=-A*n+v,b.z=k*G,u.push(b.x,b.y,b.z),y.set(H,E,G).normalize(),d.push(y.x,y.y,y.z),f.push(P,1-A),L.push(_++)}p.push(L)}for(let I=0;I<i;I++)for(let L=0;L<s;L++){let A=p[L][I],k=p[L+1][I],N=p[L+1][I+1],P=p[L][I+1];(t>0||L!==0)&&(h.push(A,k,P),M+=3),(e>0||L!==s-1)&&(h.push(k,N,P),M+=3)}c.addGroup(m,M,0),m+=M})(),a===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ms=class r extends Nn{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fr=class r extends be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],a=[];function o(f,_,p,v){let m=v+1,g=[];for(let y=0;y<=m;y++){g[y]=[];let b=f.clone().lerp(p,y/m),M=_.clone().lerp(p,y/m),E=m-y;for(let I=0;I<=E;I++)g[y][I]=I===0&&y===m?b:b.clone().lerp(M,I/E)}for(let y=0;y<m;y++)for(let b=0;b<2*(m-y)-1;b++){let M=Math.floor(b/2);b%2==0?(l(g[y][M+1]),l(g[y+1][M]),l(g[y][M])):(l(g[y][M+1]),l(g[y+1][M+1]),l(g[y+1][M]))}}function l(f){s.push(f.x,f.y,f.z)}function c(f,_){let p=3*f;_.x=t[p+0],_.y=t[p+1],_.z=t[p+2]}function h(f,_,p,v){v<0&&f.x===1&&(a[_]=f.x-1),p.x===0&&p.z===0&&(a[_]=v/2/Math.PI+.5)}function u(f){return Math.atan2(f.z,-f.x)}function d(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}(function(f){let _=new O,p=new O,v=new O;for(let m=0;m<e.length;m+=3)c(e[m+0],_),c(e[m+1],p),c(e[m+2],v),o(_,p,v,f)})(i),(function(f){let _=new O;for(let p=0;p<s.length;p+=3)_.x=s[p+0],_.y=s[p+1],_.z=s[p+2],_.normalize().multiplyScalar(f),s[p+0]=_.x,s[p+1]=_.y,s[p+2]=_.z})(n),(function(){let f=new O;for(let _=0;_<s.length;_+=3){f.x=s[_+0],f.y=s[_+1],f.z=s[_+2];let p=u(f)/2/Math.PI+.5,v=d(f)/Math.PI+.5;a.push(p,1-v)}(function(){let _=new O,p=new O,v=new O,m=new O,g=new Ut,y=new Ut,b=new Ut;for(let M=0,E=0;M<s.length;M+=9,E+=6){_.set(s[M+0],s[M+1],s[M+2]),p.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),g.set(a[E+0],a[E+1]),y.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),m.copy(_).add(p).add(v).divideScalar(3);let I=u(m);h(g,E+0,_,I),h(y,E+2,p,I),h(b,E+4,v,I)}})(),(function(){for(let _=0;_<a.length;_+=6){let p=a[_+0],v=a[_+2],m=a[_+4],g=Math.max(p,v,m),y=Math.min(p,v,m);g>.9&&y<.1&&(p<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),m<.2&&(a[_+4]+=1))}})()})(),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(s.slice(),3)),this.setAttribute("uv",new Yt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}},xo=class r extends fr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},eo=new O,no=new O,Zl=new O,io=new Yi,Mo=class extends be{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),s=Math.cos(os*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:p,b:v,c:m}=io;if(p.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),io.getNormal(Zl),u[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,u[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let y=(g+1)%3,b=u[g],M=u[y],E=io[h[g]],I=io[h[y]],L=`${b}_${M}`,A=`${M}_${b}`;A in d&&d[A]?(Zl.dot(d[A].normal)<=s&&(f.push(E.x,E.y,E.z),f.push(I.x,I.y,I.z)),d[A]=null):L in d||(d[L]={index0:c[g],index1:c[y],normal:Zl.clone()})}}for(let _ in d)if(d[_]){let{index0:p,index1:v}=d[_];eo.fromBufferAttribute(o,p),no.fromBufferAttribute(o,v),f.push(eo.x,eo.y,eo.z),f.push(no.x,no.y,no.z)}this.setAttribute("position",new Yt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ge("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,a;a=e||t*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new Ut:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,i=[],s=[],a=[],o=new O,l=new Ae;for(let f=0;f<=t;f++){let _=f/t;i[f]=this.getTangentAt(_,new O)}s[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Re(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Re(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let _=1;_<=t;_++)s[_].applyMatrix4(l.makeRotationAxis(i[_],f*_)),a[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},gs=class extends $n{constructor(t=0,e=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ut){let n=e,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bo=class extends gs{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(s){let a=s*s;return r+t*s+e*a+n*(a*s)}}}var ro=new O,Jl=new vh,Kl=new vh,$l=new vh,Li=class extends $n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new O){let n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(ro.subVectors(i[0],i[1]).add(i[0]),o=ro);let u=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(ro.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=ro),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(o.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(l),f);p<1e-4&&(p=1),_<1e-4&&(_=p),v<1e-4&&(v=p),Jl.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,_,p,v),Kl.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,_,p,v),$l.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,_,p,v)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Kl.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),$l.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Jl.calc(h),Kl.calc(h),$l.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new O().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function v0(r,t,e,n,i){let s=.5*(n-t),a=.5*(i-e),o=r*r;return(2*e-2*n+s+a)*(r*o)+(-3*e+3*n-2*s-a)*o+s*r+e}function $s(r,t,e,n){return(function(i,s){let a=1-i;return a*a*s})(r,t)+(function(i,s){return 2*(1-i)*i*s})(r,e)+(function(i,s){return i*i*s})(r,n)}function Qs(r,t,e,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,t)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,e)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var ua=class extends $n{constructor(t=new Ut,e=new Ut,n=new Ut,i=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ut){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,i.x,s.x,a.x,o.x),Qs(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},So=class extends $n{constructor(t=new O,e=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new O){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,i.x,s.x,a.x,o.x),Qs(t,i.y,s.y,a.y,o.y),Qs(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends $n{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$i=class extends $n{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends $n{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set($s(t,i.x,s.x,a.x),$s(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends $n{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set($s(t,i.x,s.x,a.x),$s(t,i.y,s.y,a.y),$s(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(v0(o,l.x,c.x,h.x,u.x),v0(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Ut().fromArray(i))}return this}},To=Object.freeze({__proto__:null,ArcCurve:bo,CatmullRomCurve3:Li,CubicBezierCurve:ua,CubicBezierCurve3:So,EllipseCurve:gs,LineCurve:da,LineCurve3:$i,QuadraticBezierCurve:pa,QuadraticBezierCurve3:Dr,SplineCurve:fa}),mr=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new To[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new To[i.type]().fromJSON(i))}return this}},Nr=class extends mr{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new da(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new pa(this.currentPoint.clone(),new Ut(t,e),new Ut(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){let o=new ua(this.currentPoint.clone(),new Ut(t,e),new Ut(n,i),new Ut(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){let c=new gs(t,e,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ge=class extends Nr{constructor(t){super(t),this.uuid=kr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Nr().fromJSON(i))}return this}};function up(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=y0(r,0,i,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,u,d,f){let _=[];for(let p=0,v=u.length;p<v;p++){let m=y0(h,u[p]*f,p<v-1?u[p+1]*f:h.length,f,!1);m===m.next&&(m.steiner=!0),_.push(yp(m))}_.sort(gp);for(let p=0;p<_.length;p++)d=_p(_[p],d);return d})(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let h=o,u=l;for(let d=e;d<i;d+=e){let f=r[d],_=r[d+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ma(s,a,e,o,l,c,0),a}function y0(r,t,e,n,i){let s;if(i===(function(a,o,l,c){let h=0;for(let u=o,d=l-c;u<l;u+=c)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=x0(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=x0(a/n|0,r[a],r[a+1],s);return s&&_s(s,s.next)&&(_a(s),s=s.next),s}function Ur(r,t){if(!r)return r;t||(t=r);let e,n=r;do if(e=!1,n.steiner||!_s(n,n.next)&&an(n.prev,n,n.next)!==0)n=n.next;else{if(_a(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function ma(r,t,e,n,i,s,a){if(!r)return;!a&&s&&(function(l,c,h,u){let d=l;do d.z===0&&(d.z=lc(d.x,d.y,c,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(f){let _,p=1;do{let v,m=f;f=null;let g=null;for(_=0;m;){_++;let y=m,b=0;for(let E=0;E<p&&(b++,y=y.nextZ,y);E++);let M=p;for(;b>0||M>0&&y;)b!==0&&(M===0||!y||m.z<=y.z)?(v=m,m=m.nextZ,b--):(v=y,y=y.nextZ,M--),g?g.nextZ=v:f=v,v.prevZ=g,g=v;m=y}g.nextZ=null,p*=2}while(_>1)})(d)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?pp(r,n,i,s):dp(r))t.push(l.i,r.i,c.i),_a(r),r=c.next,o=c.next;else if((r=c)===o){a?a===1?ma(r=fp(Ur(r),t),t,e,n,i,s,2):a===2&&mp(r,t,e,n,i,s):ma(Ur(r),t,e,n,i,s,1);break}}}function dp(r){let t=r.prev,e=r,n=r.next;if(an(t,e,n)>=0)return!1;let i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),d=Math.max(i,s,a),f=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&Js(i,o,s,l,a,c,_.x,_.y)&&an(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function pp(r,t,e,n){let i=r.prev,s=r,a=r.next;if(an(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,f=Math.min(o,l,c),_=Math.min(h,u,d),p=Math.max(o,l,c),v=Math.max(h,u,d),m=lc(f,_,t,e,n),g=lc(p,v,t,e,n),y=r.prevZ,b=r.nextZ;for(;y&&y.z>=m&&b&&b.z<=g;){if(y.x>=f&&y.x<=p&&y.y>=_&&y.y<=v&&y!==i&&y!==a&&Js(o,h,l,u,c,d,y.x,y.y)&&an(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=f&&b.x<=p&&b.y>=_&&b.y<=v&&b!==i&&b!==a&&Js(o,h,l,u,c,d,b.x,b.y)&&an(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=p&&y.y>=_&&y.y<=v&&y!==i&&y!==a&&Js(o,h,l,u,c,d,y.x,y.y)&&an(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=g;){if(b.x>=f&&b.x<=p&&b.y>=_&&b.y<=v&&b!==i&&b!==a&&Js(o,h,l,u,c,d,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function fp(r,t){let e=r;do{let n=e.prev,i=e.next.next;!_s(n,i)&&vu(n,e,e.next,i)&&ga(n,i)&&ga(i,n)&&(t.push(n.i,e.i,i.i),_a(e),_a(e.next),e=r=i),e=e.next}while(e!==r);return Ur(e)}function mp(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xp(a,o)){let l=yu(a,o);return a=Ur(a,a.next),l=Ur(l,l.next),ma(a,t,e,n,i,s,0),void ma(l,t,e,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function gp(r,t){let e=r.x-t.x;return e===0&&(e=r.y-t.y,e===0)&&(e=(r.next.y-r.y)/(r.next.x-r.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function _p(r,t){let e=(function(i,s){let a=s,o=i.x,l=i.y,c,h=-1/0;if(_s(i,a))return a;do{if(_s(i,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let p=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(p<=o&&p>h&&(h=p,c=a.x<a.next.x?a:a.next,p===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,d=c.x,f=c.y,_=1/0;a=c;do{if(o>=a.x&&a.x>=d&&o!==a.x&&_u(l<f?o:h,l,d,f,l<f?h:o,l,a.x,a.y)){let p=Math.abs(l-a.y)/(o-a.x);ga(a,i)&&(p<_||p===_&&(a.x>c.x||a.x===c.x&&vp(c,a)))&&(c=a,_=p)}a=a.next}while(a!==u);return c})(r,t);if(!e)return t;let n=yu(e,r);return Ur(n,n.next),Ur(e,e.next)}function vp(r,t){return an(r.prev,r,t.prev)<0&&an(t.next,r,r.next)<0}function lc(r,t,e,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-e)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*i|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function yp(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function _u(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function Js(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&_u(r,t,e,n,i,s,a,o)}function xp(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!(function(e,n){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==n.i&&i.next.i!==n.i&&vu(i,i.next,e,n))return!0;i=i.next}while(i!==e);return!1})(r,t)&&(ga(r,t)&&ga(t,r)&&(function(e,n){let i=e,s=!1,a=(e.x+n.x)/2,o=(e.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==e);return s})(r,t)&&(an(r.prev,r,t.prev)||an(r,t.prev,t))||_s(r,t)&&an(r.prev,r,r.next)>0&&an(t.prev,t,t.next)>0)}function an(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function _s(r,t){return r.x===t.x&&r.y===t.y}function vu(r,t,e,n){let i=ao(an(r,t,e)),s=ao(an(r,t,n)),a=ao(an(e,n,r)),o=ao(an(e,n,t));return i!==s&&a!==o||!(i!==0||!so(r,e,t))||!(s!==0||!so(r,n,t))||!(a!==0||!so(e,r,n))||!(o!==0||!so(e,t,n))}function so(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function ao(r){return r>0?1:r<0?-1:0}function ga(r,t){return an(r.prev,r,r.next)<0?an(r,t,r.next)>=0&&an(r,r.prev,t)>=0:an(r,t,r.prev)<0||an(r,r.next,t)<0}function yu(r,t){let e=cc(r.i,r.x,r.y),n=cc(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function x0(r,t,e,n){let i=cc(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _a(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function cc(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var hc=class{static triangulate(t,e,n=2){return up(t,e,n)}},Ai=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return .5*n}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];M0(t),b0(n,t);let a=t.length;e.forEach(M0);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,b0(n,e[l]);let o=hc.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function M0(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function b0(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var je=class r extends be{constructor(t=new Ge([new Ut(.5,.5),new Ut(-.5,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++)a(t[o]);function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled===void 0||e.bevelEnabled,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:Mp,y,b,M,E,I,L=!1;if(m){y=m.getSpacedPoints(h),L=!0,d=!1;let B=!!m.isCatmullRomCurve3&&m.closed;b=m.computeFrenetFrames(h,B),M=new O,E=new O,I=new O}d||(v=0,f=0,_=0,p=0);let A=o.extractPoints(c),k=A.shape,N=A.holes;if(!Ai.isClockWise(k)){k=k.reverse();for(let B=0,S=N.length;B<S;B++){let C=N[B];Ai.isClockWise(C)&&(N[B]=C.reverse())}}function P(B){let S=10000000000000001e-36,C=B[0];for(let V=1;V<=B.length;V++){let z=V%B.length,st=B[z],J=st.x-C.x,R=st.y-C.y,rt=J*J+R*R,q=Math.max(Math.abs(st.x),Math.abs(st.y),Math.abs(C.x),Math.abs(C.y));rt<=S*q*q?(B.splice(z,1),V--):C=st}}P(k),N.forEach(P);let D=N.length,H=k;for(let B=0;B<D;B++){let S=N[B];k=k.concat(S)}function G(B,S,C){return S||me("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(S,C)}let K=k.length;function T(B,S,C){let V,z,st,J=B.x-S.x,R=B.y-S.y,rt=C.x-B.x,q=C.y-B.y,tt=J*J+R*R,it=J*q-R*rt;if(Math.abs(it)>Number.EPSILON){let dt=Math.sqrt(tt),Tt=Math.sqrt(rt*rt+q*q),xt=S.x-R/dt,It=S.y+J/dt,kt=((C.x-q/Tt-xt)*q-(C.y+rt/Tt-It)*rt)/(J*q-R*rt);V=xt+J*kt-B.x,z=It+R*kt-B.y;let bt=V*V+z*z;if(bt<=2)return new Ut(V,z);st=Math.sqrt(bt/2)}else{let dt=!1;J>Number.EPSILON?rt>Number.EPSILON&&(dt=!0):J<-Number.EPSILON?rt<-Number.EPSILON&&(dt=!0):Math.sign(R)===Math.sign(q)&&(dt=!0),dt?(V=-R,z=J,st=Math.sqrt(tt)):(V=J,z=R,st=Math.sqrt(tt/2))}return new Ut(V/st,z/st)}let j=[];for(let B=0,S=H.length,C=S-1,V=B+1;B<S;B++,C++,V++)C===S&&(C=0),V===S&&(V=0),j[B]=T(H[B],H[C],H[V]);let lt=[],nt,Y,$=j.concat();for(let B=0,S=D;B<S;B++){let C=N[B];nt=[];for(let V=0,z=C.length,st=z-1,J=V+1;V<z;V++,st++,J++)st===z&&(st=0),J===z&&(J=0),nt[V]=T(C[V],C[st],C[J]);lt.push(nt),$=$.concat(nt)}if(v===0)Y=Ai.triangulateShape(H,N);else{let B=[],S=[];for(let C=0;C<v;C++){let V=C/v,z=f*Math.cos(V*Math.PI/2),st=_*Math.sin(V*Math.PI/2)+p;for(let J=0,R=H.length;J<R;J++){let rt=G(H[J],j[J],st);ct(rt.x,rt.y,-z),V===0&&B.push(rt)}for(let J=0,R=D;J<R;J++){let rt=N[J];nt=lt[J];let q=[];for(let tt=0,it=rt.length;tt<it;tt++){let dt=G(rt[tt],nt[tt],st);ct(dt.x,dt.y,-z),V===0&&q.push(dt)}V===0&&S.push(q)}}Y=Ai.triangulateShape(B,S)}let Z=Y.length,Q=_+p;for(let B=0;B<K;B++){let S=d?G(k[B],$[B],Q):k[B];L?(E.copy(b.normals[0]).multiplyScalar(S.x),M.copy(b.binormals[0]).multiplyScalar(S.y),I.copy(y[0]).add(E).add(M),ct(I.x,I.y,I.z)):ct(S.x,S.y,0)}for(let B=1;B<=h;B++)for(let S=0;S<K;S++){let C=d?G(k[S],$[S],Q):k[S];L?(E.copy(b.normals[B]).multiplyScalar(C.x),M.copy(b.binormals[B]).multiplyScalar(C.y),I.copy(y[B]).add(E).add(M),ct(I.x,I.y,I.z)):ct(C.x,C.y,u/h*B)}for(let B=v-1;B>=0;B--){let S=B/v,C=f*Math.cos(S*Math.PI/2),V=_*Math.sin(S*Math.PI/2)+p;for(let z=0,st=H.length;z<st;z++){let J=G(H[z],j[z],V);ct(J.x,J.y,u+C)}for(let z=0,st=N.length;z<st;z++){let J=N[z];nt=lt[z];for(let R=0,rt=J.length;R<rt;R++){let q=G(J[R],nt[R],V);L?ct(q.x,q.y+y[h-1].y,y[h-1].x+C):ct(q.x,q.y,u+C)}}}function ht(B,S){let C=B.length;for(;--C>=0;){let V=C,z=C-1;z<0&&(z=B.length-1);for(let st=0,J=h+2*v;st<J;st++){let R=K*st,rt=K*(st+1);x(S+V+R,S+z+R,S+z+rt,S+V+rt)}}}function ct(B,S,C){l.push(B),l.push(S),l.push(C)}function ut(B,S,C){w(B),w(S),w(C);let V=i.length/3,z=g.generateTopUV(n,i,V-3,V-2,V-1);U(z[0]),U(z[1]),U(z[2])}function x(B,S,C,V){w(B),w(S),w(V),w(S),w(C),w(V);let z=i.length/3,st=g.generateSideWallUV(n,i,z-6,z-3,z-2,z-1);U(st[0]),U(st[1]),U(st[3]),U(st[1]),U(st[2]),U(st[3])}function w(B){i.push(l[3*B+0]),i.push(l[3*B+1]),i.push(l[3*B+2])}function U(B){s.push(B.x),s.push(B.y)}(function(){let B=i.length/3;if(d){let S=0,C=K*S;for(let V=0;V<Z;V++){let z=Y[V];ut(z[2]+C,z[1]+C,z[0]+C)}S=h+2*v,C=K*S;for(let V=0;V<Z;V++){let z=Y[V];ut(z[0]+C,z[1]+C,z[2]+C)}}else{for(let S=0;S<Z;S++){let C=Y[S];ut(C[2],C[1],C[0])}for(let S=0;S<Z;S++){let C=Y[S];ut(C[0]+K*h,C[1]+K*h,C[2]+K*h)}}n.addGroup(B,i.length/3-B,0)})(),(function(){let B=i.length/3,S=0;ht(H,S),S+=H.length;for(let C=0,V=N.length;C<V;C++){let z=N[C];ht(z,S),S+=z.length}n.addGroup(B,i.length/3-B,1)})()}this.setAttribute("position",new Yt(i,3)),this.setAttribute("uv",new Yt(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n,i){if(i.shapes=[],Array.isArray(e))for(let s=0,a=e.length;s<a;s++){let o=e[s];i.shapes.push(o.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new To[i.type]().fromJSON(i)),new r(n,t.options)}},Mp={generateTopUV:function(r,t,e,n,i){let s=t[3*e],a=t[3*e+1],o=t[3*n],l=t[3*n+1],c=t[3*i],h=t[3*i+1];return[new Ut(s,a),new Ut(o,l),new Ut(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let a=t[3*e],o=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],u=t[3*n+2],d=t[3*i],f=t[3*i+1],_=t[3*i+2],p=t[3*s],v=t[3*s+1],m=t[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ut(a,1-l),new Ut(c,1-u),new Ut(d,1-_),new Ut(p,1-m)]:[new Ut(o,1-l),new Ut(h,1-u),new Ut(f,1-_),new Ut(v,1-m)]}},Eo=class r extends fr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},vs=class r extends be{constructor(t=[new Ut(0,-.5),new Ut(.5,0),new Ut(0,.5)],e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Re(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new O,d=new Ut,f=new O,_=new O,p=new O,v=0,m=0;for(let g=0;g<=t.length-1;g++)switch(g){case 0:v=t[g+1].x-t[g].x,m=t[g+1].y-t[g].y,f.x=1*m,f.y=-v,f.z=0*m,p.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(p.x,p.y,p.z);break;default:v=t[g+1].x-t[g].x,m=t[g+1].y-t[g].y,f.x=1*m,f.y=-v,f.z=0*m,_.copy(f),f.x+=p.x,f.y+=p.y,f.z+=p.z,f.normalize(),l.push(f.x,f.y,f.z),p.copy(_)}for(let g=0;g<=e;g++){let y=n+g*h*i,b=Math.sin(y),M=Math.cos(y);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*b,u.y=t[E].y,u.z=t[E].x*M,a.push(u.x,u.y,u.z),d.x=g/e,d.y=E/(t.length-1),o.push(d.x,d.y);let I=l[3*E+0]*b,L=l[3*E+1],A=l[3*E+0]*M;c.push(I,L,A)}}for(let g=0;g<e;g++)for(let y=0;y<t.length-1;y++){let b=y+g*t.length,M=b,E=b+t.length,I=b+t.length+1,L=b+1;s.push(M,E,L),s.push(I,L,E)}this.setIndex(s),this.setAttribute("position",new Yt(a,3)),this.setAttribute("uv",new Yt(o,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},wo=class r extends fr{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},tn=class r extends be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],_=[],p=[],v=[];for(let m=0;m<h;m++){let g=m*d-a;for(let y=0;y<c;y++){let b=y*u-s;_.push(b,-g,0),p.push(0,0,1),v.push(y/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let g=0;g<o;g++){let y=g+c*m,b=g+c*(m+1),M=g+1+c*(m+1),E=g+1+c*m;f.push(y,b,E),f.push(b,M,E)}this.setIndex(f),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(p,3)),this.setAttribute("uv",new Yt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},ys=class r extends be{constructor(t=.5,e=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/(i=Math.max(1,i)),f=new O,_=new Ut;for(let p=0;p<=i;p++){for(let v=0;v<=n;v++){let m=s+v/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,h.push(_.x,_.y)}u+=d}for(let p=0;p<i;p++){let v=p*(n+1);for(let m=0;m<n;m++){let g=m+v,y=g,b=g+n+1,M=g+n+2,E=g+1;o.push(y,b,E),o.push(b,M,E)}}this.setIndex(o),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ao=class r extends be{constructor(t=new Ge([new Ut(0,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(e),f=d.shape,_=d.holes;Ai.isClockWise(f)===!1&&(f=f.reverse());for(let v=0,m=_.length;v<m;v++){let g=_[v];Ai.isClockWise(g)===!0&&(_[v]=g.reverse())}let p=Ai.triangulateShape(f,_);for(let v=0,m=_.length;v<m;v++){let g=_[v];f=f.concat(g)}for(let v=0,m=f.length;v<m;v++){let g=f[v];i.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let v=0,m=p.length;v<m;v++){let g=p[v],y=g[0]+u,b=g[1]+u,M=g[2]+u;n.push(y,b,M),l+=3}}this.setIndex(n),this.setAttribute("position",new Yt(i,3)),this.setAttribute("normal",new Yt(s,3)),this.setAttribute("uv",new Yt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let a=e[i];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n})(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let a=e[t.shapes[i]];n.push(a)}return new r(n,t.curveSegments)}},gi=class r extends be{constructor(t=1,e=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,d=new O,f=[],_=[],p=[],v=[];for(let m=0;m<=n;m++){let g=[],y=m/n,b=0;m===0&&a===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let M=0;M<=e;M++){let E=M/e;u.x=-t*Math.cos(i+E*s)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+E*s)*Math.sin(a+y*o),_.push(u.x,u.y,u.z),d.copy(u).normalize(),p.push(d.x,d.y,d.z),v.push(E+b,1-y),g.push(c++)}h.push(g)}for(let m=0;m<n;m++)for(let g=0;g<e;g++){let y=h[m][g+1],b=h[m][g],M=h[m+1][g],E=h[m+1][g+1];(m!==0||a>0)&&f.push(y,b,E),(m!==n-1||l<Math.PI)&&f.push(b,M,E)}this.setIndex(f),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(p,3)),this.setAttribute("uv",new Yt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ro=class r extends fr{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Di=class r extends be{constructor(t=1,e=.4,n=12,i=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new O,f=new O,_=new O;for(let p=0;p<=n;p++){let v=a+p/n*o;for(let m=0;m<=i;m++){let g=m/i*s;f.x=(t+e*Math.cos(v))*Math.cos(g),f.y=(t+e*Math.cos(v))*Math.sin(g),f.z=e*Math.sin(v),c.push(f.x,f.y,f.z),d.x=t*Math.cos(g),d.y=t*Math.sin(g),_.subVectors(f,d).normalize(),h.push(_.x,_.y,_.z),u.push(m/i),u.push(p/n)}}for(let p=1;p<=n;p++)for(let v=1;v<=i;v++){let m=(i+1)*p+v-1,g=(i+1)*(p-1)+v-1,y=(i+1)*(p-1)+v,b=(i+1)*p+v;l.push(m,g,b),l.push(g,y,b)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Co=class r extends be{constructor(t=1,e=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new O,d=new O,f=new O,_=new O,p=new O,v=new O,m=new O;for(let y=0;y<=n;++y){let b=y/n*s*Math.PI*2;g(b,s,a,t,f),g(b+.01,s,a,t,_),v.subVectors(_,f),m.addVectors(_,f),p.crossVectors(v,m),m.crossVectors(p,v),p.normalize(),m.normalize();for(let M=0;M<=i;++M){let E=M/i*Math.PI*2,I=-e*Math.cos(E),L=e*Math.sin(E);u.x=f.x+(I*m.x+L*p.x),u.y=f.y+(I*m.y+L*p.y),u.z=f.z+(I*m.z+L*p.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(y/n),h.push(M/i)}}for(let y=1;y<=n;y++)for(let b=1;b<=i;b++){let M=(i+1)*(y-1)+(b-1),E=(i+1)*y+(b-1),I=(i+1)*y+b,L=(i+1)*(y-1)+b;o.push(M,E,L),o.push(E,I,L)}function g(y,b,M,E,I){let L=Math.cos(y),A=Math.sin(y),k=M/b*y,N=Math.cos(k);I.x=E*(2+N)*.5*L,I.y=E*(2+N)*A*.5,I.z=E*Math.sin(k)*.5}this.setIndex(o),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},ai=class r extends be{constructor(t=new Dr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new Ut,h=new O,u=[],d=[],f=[],_=[];function p(v){h=t.getPointAt(v/e,h);let m=a.normals[v],g=a.binormals[v];for(let y=0;y<=i;y++){let b=y/i*Math.PI*2,M=Math.sin(b),E=-Math.cos(b);l.x=E*m.x+M*g.x,l.y=E*m.y+M*g.y,l.z=E*m.z+M*g.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)p(v);p(s===!1?e:0),(function(){for(let v=0;v<=e;v++)for(let m=0;m<=i;m++)c.x=v/e,c.y=m/i,f.push(c.x,c.y)})(),(function(){for(let v=1;v<=e;v++)for(let m=1;m<=i;m++){let g=(i+1)*(v-1)+(m-1),y=(i+1)*v+(m-1),b=(i+1)*v+m,M=(i+1)*(v-1)+m;_.push(g,y,M),_.push(y,b,M)}})()})(),this.setIndex(_),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new To[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Po=class extends be{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new O,s=new O;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let f=d,_=d+u.count;f<_;f+=3)for(let p=0;p<3;p++){let v=o.getX(f+p),m=o.getX(f+(p+1)%3);i.fromBufferAttribute(a,v),s.fromBufferAttribute(a,m),S0(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),S0(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Yt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function S0(r,t,e){let n=`${r.x},${r.y},${r.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${r.x},${r.y},${r.z}`;return e.has(n)!==!0&&e.has(i)!==!0&&(e.add(n),e.add(i),!0)}var zg=Object.freeze({__proto__:null,BoxGeometry:Kn,CapsuleGeometry:yo,CircleGeometry:Ii,ConeGeometry:ms,CylinderGeometry:Nn,DodecahedronGeometry:xo,EdgesGeometry:Mo,ExtrudeGeometry:je,IcosahedronGeometry:Eo,LatheGeometry:vs,OctahedronGeometry:wo,PlaneGeometry:tn,PolyhedronGeometry:fr,RingGeometry:ys,ShapeGeometry:Ao,SphereGeometry:gi,TetrahedronGeometry:Ro,TorusGeometry:Di,TorusKnotGeometry:Co,TubeGeometry:ai,WireframeGeometry:Po});function Hr(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Fn(r){let t={};for(let e=0;e<r.length;e++){let n=Hr(r[e]);for(let i in n)t[i]=n[i]}return t}function yh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var xu={clone:Hr,merge:Fn},Qn=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hr(t.uniforms),this.uniformsGroups=(function(e){let n=[];for(let i=0;i<e.length;i++)n.push(e[i].clone());return n})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Io=class extends Qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},An=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$e=class extends An{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var va=class extends Ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lo=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Do=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function oo(r,t){return r&&r.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r):r}var gr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},No=class extends gr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ic:s=t,o=2*e-n;break;case rc:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:a=t,l=2*n-e;break;case rc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-e)/(i-e),p=_*_,v=p*_,m=-d*v+2*d*p-d*_,g=(1+d)*v+(-1.5-2*d)*p+(-.5+d)*_+1,y=(-1-f)*v+(1.5+f)*p+.5*_,b=f*v-f*p;for(let M=0;M!==o;++M)s[M]=m*a[h+M]+g*a[c+M]+y*a[l+M]+b*a[u+M];return s}},Uo=class extends gr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Fo=class extends gr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Oo=class extends gr{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,d=h.outTangents;if(!u||!d){let p=(n-e)/(i-e),v=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*v+a[l+m]*p;return s}let f=2*o,_=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=_*f+2*p,y=d[g],b=d[g+1],M=t*f+2*p,E=u[M],I=u[M+1],L,A,k,N,P,D=(n-e)/(i-e);for(let H=0;H<8;H++){L=D*D,A=L*D,k=1-D,N=k*k,P=N*k;let G=P*e+3*N*D*y+3*k*L*E+A*i-n;if(Math.abs(G)<1e-10)break;let K=3*N*(y-e)+6*k*D*(E-y)+3*L*(i-E);if(Math.abs(K)<1e-10)break;D-=G/K,D=Math.max(0,Math.min(1,D))}s[p]=P*v+3*N*D*b+3*k*L*I+A*m}return s}},qn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oo(e,this.TimeBufferType),this.values=oo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:oo(t.times,Array),values:oo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case po:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case ec:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return ge("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){me("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){me("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Xd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){me("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ho,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o];if(c!==t[o+1]&&(o!==1||c!==t[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){let _=e[h+f];if(_!==e[u+f]||_!==e[d+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};qn.prototype.ValueTypeName="",qn.prototype.TimeBufferType=Float32Array,qn.prototype.ValueBufferType=Float32Array,qn.prototype.DefaultInterpolation=po;var cr=class extends qn{constructor(t,e,n){super(t,e,n)}};cr.prototype.ValueTypeName="bool",cr.prototype.ValueBufferType=Array,cr.prototype.DefaultInterpolation=ta,cr.prototype.InterpolantFactoryMethodLinear=void 0,cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends qn{constructor(t,e,n,i){super(t,e,n,i)}};Bo.prototype.ValueTypeName="color";var zo=class extends qn{constructor(t,e,n,i){super(t,e,n,i)}};zo.prototype.ValueTypeName="number";var ko=class extends gr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(s,0,a,c-o,a,c,l);return s}},ya=class extends qn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion",ya.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends qn{constructor(t,e,n){super(t,e,n)}};hr.prototype.ValueTypeName="string",hr.prototype.ValueBufferType=Array,hr.prototype.DefaultInterpolation=ta,hr.prototype.InterpolantFactoryMethodLinear=void 0,hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends qn{constructor(t,e,n,i){super(t,e,n,i)}};Ho.prototype.ValueTypeName="vector";var Go=class{constructor(t,e,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mu=new Go,Vo=class{constructor(t){this.manager=t!==void 0?t:Mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xa=class extends xs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ql=new Ae,T0=new O,E0=new O,Wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;T0.setFromMatrixPosition(t.matrixWorld),e.position.copy(T0),E0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(E0),e.updateMatrixWorld(),Ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===cs||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},lo=new O,co=new bn,wi=new O,Ms=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,co,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(lo,co,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},lr=new O,w0=new Ut,A0=new Ut,En=class extends Ms{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*us*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*os*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*us*Math.atan(Math.tan(.5*os*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(lr.x,lr.y).multiplyScalar(-t/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-t/lr.z)}getViewSize(t,e){return this.getViewBounds(t,w0,A0),e.subVectors(A0,w0)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*os*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var uc=class extends Wo{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},Ma=class extends xs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uc}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},bs=class extends Ms{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dc=class extends Wo{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends xs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new dc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var kg=new Ae,Hg=new Ae,Gg=new Ae;var ss=-90,Xo=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new En(ss,1,t,e);i.layers=this.layers,this.add(i);let s=new En(ss,1,t,e);s.layers=this.layers,this.add(s);let a=new En(ss,1,t,e);a.layers=this.layers,this.add(a);let o=new En(ss,1,t,e);o.layers=this.layers,this.add(o);let l=new En(ss,1,t,e);l.layers=this.layers,this.add(l);let c=new En(ss,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Zi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==cs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(n,0,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=p,t.setRenderTarget(n,5,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},jo=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Vg=new O,Wg=new bn,Xg=new O,jg=new O,Yg=new O;var qg=new O,Zg=new bn,Jg=new O,Kg=new O;var xh="\\[\\]\\.:\\/",bp=new RegExp("["+xh+"]","g"),tc="[^"+xh+"]",Sp="[^"+xh.replace("\\.","")+"]",Tp=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",tc)+/(WCOD+)?/.source.replace("WCOD",Sp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc)+"$"),Ep=["material","materials","bones","map"],Je=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bp,"")}static parseTrackName(t){let e=Tp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Ep.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void ge("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void me("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void me("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void me("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let a=t[i];if(a===void 0)return void me("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+i+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry)return void me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=class{constructor(r,t,e){let n=e||Je.parseTrackName(t);this._targetGroup=r,this._bindings=r.subscribe_(t,n)}getValue(r,t){this.bind();let e=this._targetGroup.nCachedObjects_,n=this._bindings[e];n!==void 0&&n.getValue(r,t)}setValue(r,t){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].setValue(r,t)}bind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].bind()}unbind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].unbind()}},Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray],Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $g=new Float32Array(1);var R0=new Ae,ba=class{constructor(t,e,n=0,i=1/0){this.ray=new Pi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return R0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(R0),this}intersectObject(t,e=!0,n=[]){return pc(t,this,n,e),n.sort(C0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)pc(t[i],this,n,e);return n.sort(C0),n}};function C0(r,t){return r.distance-t.distance}function pc(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)pc(s[a],t,e,!0)}}var Ss=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Qg=new Ut;var t1=new O,e1=new O,n1=new O,i1=new O,r1=new O,s1=new O,a1=new O;var o1=new O;var l1=new O,c1=new Ae,h1=new Ae;var u1=new O,d1=new ue,p1=new ue;var f1=new O,m1=new O,g1=new O;var _1=new O,v1=new Ms;var y1=new fn;var x1=new O;var Sa=class extends Ci{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){t!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=t):ge("Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function Mh(r,t,e,n){let i=(function(s){switch(s){case ti:case Lc:return{byteLength:1,components:1};case Rs:case Dc:case Ui:return{byteLength:2,components:1};case Qo:case tl:return{byteLength:2,components:4};case Qi:case $o:case oi:return{byteLength:4,components:1};case Nc:case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(e){case 1021:return r*t;case el:case nl:return r*t/i.components*i.byteLength;case 1030:case 1031:return r*t*2/i.components*i.byteLength;case 1022:return r*t*3/i.components*i.byteLength;case vi:case 1033:return r*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}})),typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Wu(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Ap(r){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(r.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let i=t.get(e);if(i===void 0)t.set(e,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(e,n));else if(i.version<e.version){if(i.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],f=c[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let f=c[u];r.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,e,n),i.version=e.version}}}}var Ie={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Jt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},Oi={basic:{uniforms:Fn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Fn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Fn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Fn([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Fn([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Fn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Fn([Jt.points,Jt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Fn([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Fn([Jt.common,Jt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Fn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Fn([Jt.sprite,Jt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Fn([Jt.common,Jt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Fn([Jt.lights,Jt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Oi.physical={uniforms:Fn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var cl={r:0,b:0,g:0},Gr=new Wn,Rp=new Ae;function Cp(r,t,e,n,i,s){let a=new ue(0),o,l,c=i===!0?0:1,h=null,u=0,d=null;function f(p){let v=p.isScene===!0?p.background:null;if(v&&v.isTexture){let m=p.backgroundBlurriness>0;v=t.get(v,m)}return v}function _(p,v){p.getRGB(cl,yh(r)),e.buffers.color.setClear(cl.r,cl.g,cl.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(p,v=1){a.set(p),c=v,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(a,c)},render:function(p){let v=!1,m=f(p);m===null?_(a,c):m&&m.isColor&&(_(m,1),v=!0);let g=r.xr.getEnvironmentBlendMode();g==="additive"?e.buffers.color.setClear(0,0,0,1,s):g==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(p,v){let m=f(v);m&&(m.isCubeTexture||m.mapping===Aa)?(l===void 0&&(l=new le(new Kn(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Hr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(g,y,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),Gr.copy(v.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),l.material.uniforms.envMap.value=m,l.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rp.makeRotationFromEuler(Gr)),l.material.toneMapped=Fe.getTransfer(m.colorSpace)!==He,h===m&&u===m.version&&d===r.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,d=r.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new le(new tn(2,2),new Qn({name:"BackgroundMaterial",uniforms:Hr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=Fe.getTransfer(m.colorSpace)!==He,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&d===r.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,d=r.toneMapping),o.layers.enableAll(),p.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function Pp(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(m){return r.bindVertexArray(m)}function l(m){return r.deleteVertexArray(m)}function c(m){let g=[],y=[],b=[];for(let M=0;M<e;M++)g[M]=0,y[M]=0,b[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:y,attributeDivisors:b,object:m,attributes:{},index:null}}function h(){let m=s.newAttributes;for(let g=0,y=m.length;g<y;g++)m[g]=0}function u(m){d(m,0)}function d(m,g){let y=s.newAttributes,b=s.enabledAttributes,M=s.attributeDivisors;y[m]=1,b[m]===0&&(r.enableVertexAttribArray(m),b[m]=1),M[m]!==g&&(r.vertexAttribDivisor(m,g),M[m]=g)}function f(){let m=s.newAttributes,g=s.enabledAttributes;for(let y=0,b=g.length;y<b;y++)g[y]!==m[y]&&(r.disableVertexAttribArray(y),g[y]=0)}function _(m,g,y,b,M,E,I){I===!0?r.vertexAttribIPointer(m,g,y,M,E):r.vertexAttribPointer(m,g,y,b,M,E)}function p(){v(),a=!0,s!==i&&(s=i,o(s.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(m,g,y,b,M){let E=!1,I=(function(L,A,k,N){let P=N.wireframe===!0,D=n[A.id];D===void 0&&(D={},n[A.id]=D);let H=L.isInstancedMesh===!0?L.id:0,G=D[H];G===void 0&&(G={},D[H]=G);let K=G[k.id];K===void 0&&(K={},G[k.id]=K);let T=K[P];return T===void 0&&(T=c(r.createVertexArray()),K[P]=T),T})(m,b,y,g);s!==I&&(s=I,o(s.object)),E=(function(L,A,k,N){let P=s.attributes,D=A.attributes,H=0,G=k.getAttributes();for(let K in G)if(G[K].location>=0){let T=P[K],j=D[K];if(j===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),T===void 0||T.attribute!==j||j&&T.data!==j.data)return!0;H++}return s.attributesNum!==H||s.index!==N})(m,b,y,M),E&&(function(L,A,k,N){let P={},D=A.attributes,H=0,G=k.getAttributes();for(let K in G)if(G[K].location>=0){let T=D[K];T===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(T=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(T=L.instanceColor));let j={};j.attribute=T,T&&T.data&&(j.data=T.data),P[K]=j,H++}s.attributes=P,s.attributesNum=H,s.index=N})(m,b,y,M),M!==null&&t.update(M,r.ELEMENT_ARRAY_BUFFER),(E||a)&&(a=!1,(function(L,A,k,N){h();let P=N.attributes,D=k.getAttributes(),H=A.defaultAttributeValues;for(let G in D){let K=D[G];if(K.location>=0){let T=P[G];if(T===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(T=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(T=L.instanceColor)),T!==void 0){let j=T.normalized,lt=T.itemSize,nt=t.get(T);if(nt===void 0)continue;let Y=nt.buffer,$=nt.type,Z=nt.bytesPerElement,Q=$===r.INT||$===r.UNSIGNED_INT||T.gpuType===$o;if(T.isInterleavedBufferAttribute){let ht=T.data,ct=ht.stride,ut=T.offset;if(ht.isInstancedInterleavedBuffer){for(let x=0;x<K.locationSize;x++)d(K.location+x,ht.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let x=0;x<K.locationSize;x++)u(K.location+x);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let x=0;x<K.locationSize;x++)_(K.location+x,lt/K.locationSize,$,j,ct*Z,(ut+lt/K.locationSize*x)*Z,Q)}else{if(T.isInstancedBufferAttribute){for(let ht=0;ht<K.locationSize;ht++)d(K.location+ht,T.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let ht=0;ht<K.locationSize;ht++)u(K.location+ht);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let ht=0;ht<K.locationSize;ht++)_(K.location+ht,lt/K.locationSize,$,j,lt*Z,lt/K.locationSize*ht*Z,Q)}}else if(H!==void 0){let j=H[G];if(j!==void 0)switch(j.length){case 2:r.vertexAttrib2fv(K.location,j);break;case 3:r.vertexAttrib3fv(K.location,j);break;case 4:r.vertexAttrib4fv(K.location,j);break;default:r.vertexAttrib1fv(K.location,j)}}}}f()})(m,g,y,b),M!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(M).buffer))},reset:p,resetDefaultState:v,dispose:function(){p();for(let m in n){let g=n[m];for(let y in g){let b=g[y];for(let M in b){let E=b[M];for(let I in E)l(E[I].object),delete E[I];delete b[M]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let g=n[m.id];for(let y in g){let b=g[y];for(let M in b){let E=b[M];for(let I in E)l(E[I].object),delete E[I];delete b[M]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let g in n){let y=n[g],b=m.isInstancedMesh===!0?m.id:0,M=y[b];if(M!==void 0){for(let E in M){let I=M[E];for(let L in I)l(I[L].object),delete I[L];delete M[E]}delete y[b],Object.keys(y).length===0&&delete n[g]}}},releaseStatesOfProgram:function(m){for(let g in n){let y=n[g];for(let b in y){let M=y[b];if(M[m.id]===void 0)continue;let E=M[m.id];for(let I in E)l(E[I].object),delete E[I];delete M[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function Ip(r,t,e){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),e.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),e.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];e.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];e.update(h,n,1)}}}function Lp(r,t,e,n){let i;function s(l){if(l==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);return o!==a&&(ge("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o),{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let l=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(l){return l===vi||n.convert(l)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(l){let c=l===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(l!==ti&&n.convert(l)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&l!==oi&&!c)},precision:a,logarithmicDepthBuffer:e.logarithmicDepthBuffer===!0,reversedDepthBuffer:e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),maxTextures:r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:r.getParameter(r.MAX_SAMPLES),samples:r.getParameter(r.SAMPLES)}}function Dp(r){let t=this,e=null,n=0,i=!1,s=!1,a=new ri,o=new Ce,l={value:null,needsUpdate:!1};function c(h,u,d,f){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,f!==!0||p===null){let v=d+4*_,m=u.matrixWorldInverse;o.getNormalMatrix(m),(p===null||p.length<v)&&(p=new Float32Array(v));for(let g=0,y=d;g!==_;++g,y+=4)a.copy(h[g]).applyMatrix4(m,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,v=r.get(h);if(!i||f===null||f.length===0||s&&!p)s?c(null):(function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0})();else{let m=s?0:n,g=4*m,y=v.clippingState||null;l.value=y,y=c(f,u,g,d);for(let b=0;b!==g;++b)y[b]=e[b];v.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=m}}}var bu=[.125,.215,.35,.446,.526,.582],Ca=20,Pa=new bs,Su=new ue,bh=null,Sh=0,Th=0,Eh=!1,Np=new O,Ds=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:a=256,position:o=Np}=s;bh=this._renderer.getRenderTarget(),Sh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(bh,Sh,Th),this._renderer.xr.enabled=Eh,t.scissorTest=!1,Is(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bh=this._renderer.getRenderTarget(),Sh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Ui,format:vi,colorSpace:Ir,depthBuffer:!1},i=Tu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+bu.length;for(let d=0;d<u;d++){let f=Math.pow(2,h);o.push(f);let _=1/f;d>a-4?_=bu[d-a+4-1]:d===0&&(_=0),l.push(_);let p=1/(f-2),v=-p,m=1+p,g=[v,v,m,v,m,m,v,v,m,m,v,m],y=6,b=6,M=3,E=2,I=1,L=new Float32Array(M*b*y),A=new Float32Array(E*b*y),k=new Float32Array(I*b*y);for(let P=0;P<y;P++){let D=P%3*2/3-1,H=P>2?0:-1,G=[D,H,0,D+2/3,H,0,D+2/3,H+1,0,D,H,0,D+2/3,H+1,0,D,H+1,0];L.set(G,M*b*P),A.set(g,E*b*P);let K=[P,P,P,P,P,P];k.set(K,I*b*P)}let N=new be;N.setAttribute("position",new Ln(L,M)),N.setAttribute("uv",new Ln(A,E)),N.setAttribute("faceIndex",new Ln(k,I)),c.push(new le(N,null)),h>4&&h--}return{lodMeshes:c,sizeLods:o,sigmas:l}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ca),h=new O(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:Ca,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:ul(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})})(s,t,e),this._ggxMaterial=(function(a,o,l){return new Qn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ul(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})})(s,t,e)}return i}_compileMaterial(t){let e=new le(new be,t);this._renderer.compile(e,Pa)}_sceneToCubeUV(t,e,n,i,s){let a=new En(90,1,e,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(Su),c.toneMapping=_i,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new le(new Kn,new Ki({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,_=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(Su),_=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[v],s.y,s.z)):m===1?(a.up.set(0,0,o[v]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[v],s.z)):(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[v]));let g=this._cubeSize;Is(i,m*g,v>2?g:0,g,g),c.setRenderTarget(i),_&&c.render(d,a),c.render(t,a)}c.toneMapping=u,c.autoClear=h,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===As||t.mapping===Or;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let s=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=t;let o=this._cubeSize;Is(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,Pa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h)*(0+1.25*c),{_lodMax:d}=this,f=this._sizeLods[n],_=3*f*(n>d-4?n-d+4:0),p=4*(this._cubeSize-f);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=d-e,Is(s,_,p,3*f,2*f),i.setRenderTarget(s),i.render(o,Pa),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=d-n,Is(t,_,p,3*f,2*f),i.setRenderTarget(t),i.render(o,Pa)}_blur(t,e,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&me("blur direction must be either latitudinal or longitudinal!");let h=this._lodMeshes[i];h.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,_=s/f,p=isFinite(s)?1+Math.floor(3*_):Ca;p>Ca&&ge(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to 20`);let v=[],m=0;for(let b=0;b<Ca;++b){let M=b/_,E=Math.exp(-M*M/2);v.push(E),b===0?m+=E:b<p&&(m+=2*E)}for(let b=0;b<v.length;b++)v[b]=v[b]/m;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:g}=this;u.dTheta.value=f,u.mipInt.value=g-n;let y=this._sizeLods[i];Is(e,3*y*(i>g-4?i-g+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(e),l.render(h,Pa)}};function Tu(r,t,e){let n=new Zn(r,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Is(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Eu(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ul(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function wu(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function ul(){return`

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
	`}var dl=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ca(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Kn(5,5,5),s=new Qn({name:"CubemapFromEquirect",uniforms:Hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:Ni});s.uniforms.tEquirect.value=e;let a=new le(i,s),o=e.minFilter;return e.minFilter===Br&&(e.minFilter=Mn),new Xo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}};function Up(r){let t=new WeakMap,e=new WeakMap,n=null;function i(o,l){return l===Zo?o.mapping=As:l===Jo&&(o.mapping=Or),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture){let h=c.mapping,u=h===Zo||h===Jo,d=h===As||h===Or;if(u||d){let f=e.get(c),_=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==_)return n===null&&(n=new Ds(r)),f=u?n.fromEquirectangular(c,f):n.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),f.texture;if(f!==void 0)return f.texture;{let p=c.image;return u&&p&&p.height>0||d&&p&&(function(v){let m=0,g=6;for(let y=0;y<g;y++)v[y]!==void 0&&m++;return m===g})(p)?(n===null&&(n=new Ds(r)),f=u?n.fromEquirectangular(c):n.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),c.addEventListener("dispose",a),f.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===Zo||h===Jo){if(t.has(c))return i(t.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let d=new dl(u.height);return d.fromEquirectangularTexture(r,c),t.set(c,d),c.addEventListener("dispose",s),i(d.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function Fp(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ia("WebGLRenderer: "+n+" extension not supported."),i}}}function Op(r,t,e,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let u in c.attributes)t.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(t.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(u===void 0)return;if(h!==null){let p=h.array;d=h.version;for(let v=0,m=p.length;v<m;v+=3){let g=p[v+0],y=p[v+1],b=p[v+2];c.push(g,y,y,b,b,g)}}else{let p=u.array;d=u.version;for(let v=0,m=p.length/3-1;v<m;v+=3){let g=v+0,y=v+1,b=v+2;c.push(g,y,y,b,b,g)}}let f=new(u.count>=65535?aa:sa)(c,1);f.version=d;let _=s.get(l);_&&t.remove(_),s.set(l,f)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,e.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)t.update(c[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Bp(r,t,e){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),e.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),e.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];e.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f]*h[f];e.update(d,n,1)}}}function zp(r){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,i){switch(t.calls++,n){case r.TRIANGLES:t.triangles+=i*(e/3);break;case r.LINES:t.lines+=i*(e/2);break;case r.LINE_STRIP:t.lines+=i*(e-1);break;case r.LINE_LOOP:t.lines+=i*e;break;case r.POINTS:t.points+=i*e;break;default:me("WebGLInfo: Unknown draw mode:",n)}}}}function kp(r,t,e){let n=new WeakMap,i=new Ke;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let L=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],g=0;d===!0&&(g=1),f===!0&&(g=2),_===!0&&(g=3);let y=a.attributes.position.count*g,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*b*4*h),E=new ra(M,y,b,h);E.type=oi,E.needsUpdate=!0;let I=4*g;for(let A=0;A<h;A++){let k=p[A],N=v[A],P=m[A],D=y*b*4*A;for(let H=0;H<k.count;H++){let G=H*I;d===!0&&(i.fromBufferAttribute(k,H),M[D+G+0]=i.x,M[D+G+1]=i.y,M[D+G+2]=i.z,M[D+G+3]=0),f===!0&&(i.fromBufferAttribute(N,H),M[D+G+4]=i.x,M[D+G+5]=i.y,M[D+G+6]=i.z,M[D+G+7]=0),_===!0&&(i.fromBufferAttribute(P,H),M[D+G+8]=i.x,M[D+G+9]=i.y,M[D+G+10]=i.z,M[D+G+11]=P.itemSize===4?i.w:1)}}u={count:h,texture:E,size:new Ut(y,b)},n.set(a,u),a.addEventListener("dispose",L)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let f=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",f),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function Hp(r,t,e,n,i){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:function(o){let l=i.render.frame,c=o.geometry,h=t.get(o,c);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(e.update(o.instanceMatrix,r.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,r.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h},dispose:function(){s=new WeakMap}}}var Gp={[Ec]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[wa]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function Vp(r,t,e,n,i){let s=new Zn(t,e,{type:r,depthBuffer:n,stencilBuffer:i}),a=new Zn(t,e,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),o=new be;o.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let l=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new le(o,l),h=new bs(-1,1,1,-1,0,1),u,d=null,f=null,_=!1,p=null,v=[],m=!1;this.setSize=function(g,y){s.setSize(g,y),a.setSize(g,y);for(let b=0;b<v.length;b++){let M=v[b];M.setSize&&M.setSize(g,y)}},this.setEffects=function(g){v=g,m=v.length>0&&v[0].isRenderPass===!0;let y=s.width,b=s.height;for(let M=0;M<v.length;M++){let E=v[M];E.setSize&&E.setSize(y,b)}},this.begin=function(g,y){if(_||g.toneMapping===_i&&v.length===0)return!1;if(p=y,y!==null){let b=y.width,M=y.height;s.width===b&&s.height===M||this.setSize(b,M)}return m===!1&&g.setRenderTarget(s),u=g.toneMapping,g.toneMapping=_i,!0},this.hasRenderPass=function(){return m},this.end=function(g,y){g.toneMapping=u,_=!0;let b=s,M=a;for(let E=0;E<v.length;E++){let I=v[E];if(I.enabled!==!1&&(I.render(g,M,b,y),I.needsSwap!==!1)){let L=b;b=M,M=L}}if(d!==g.outputColorSpace||f!==g.toneMapping){d=g.outputColorSpace,f=g.toneMapping,l.defines={},Fe.getTransfer(d)===He&&(l.defines.SRGB_TRANSFER="");let E=Gp[f];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=b.texture,g.setRenderTarget(p),g.render(c,h),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Xu=new Hn,Rh=new pr(1,1),ju=new ra,Yu=new go,qu=new ca,Au=[],Ru=[],Cu=new Float32Array(16),Pu=new Float32Array(9),Iu=new Float32Array(4);function Ns(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Au[i];if(s===void 0&&(s=new Float32Array(i),Au[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function _n(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function vn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function fl(r,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Wp(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Xp(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;r.uniform2fv(this.addr,t),vn(e,t)}}function jp(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;r.uniform3fv(this.addr,t),vn(e,t)}}function Yp(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;r.uniform4fv(this.addr,t),vn(e,t)}}function qp(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;Iu.set(n),r.uniformMatrix2fv(this.addr,!1,Iu),vn(e,n)}}function Zp(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;Pu.set(n),r.uniformMatrix3fv(this.addr,!1,Pu),vn(e,n)}}function Jp(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;Cu.set(n),r.uniformMatrix4fv(this.addr,!1,Cu),vn(e,n)}}function Kp(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function $p(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;r.uniform2iv(this.addr,t),vn(e,t)}}function Qp(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;r.uniform3iv(this.addr,t),vn(e,t)}}function tf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;r.uniform4iv(this.addr,t),vn(e,t)}}function ef(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function nf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;r.uniform2uiv(this.addr,t),vn(e,t)}}function rf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;r.uniform3uiv(this.addr,t),vn(e,t)}}function sf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;r.uniform4uiv(this.addr,t),vn(e,t)}}function af(r,t,e){let n=this.cache,i=e.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Rh.compareFunction=e.isReversedDepthBuffer()?ll:ol,s=Rh):s=Xu,e.setTexture2D(t||s,i)}function of(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Yu,i)}function lf(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||qu,i)}function cf(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ju,i)}function hf(r,t){r.uniform1fv(this.addr,t)}function uf(r,t){let e=Ns(t,this.size,2);r.uniform2fv(this.addr,e)}function df(r,t){let e=Ns(t,this.size,3);r.uniform3fv(this.addr,e)}function pf(r,t){let e=Ns(t,this.size,4);r.uniform4fv(this.addr,e)}function ff(r,t){let e=Ns(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function mf(r,t){let e=Ns(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function gf(r,t){let e=Ns(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function _f(r,t){r.uniform1iv(this.addr,t)}function vf(r,t){r.uniform2iv(this.addr,t)}function yf(r,t){r.uniform3iv(this.addr,t)}function xf(r,t){r.uniform4iv(this.addr,t)}function Mf(r,t){r.uniform1uiv(this.addr,t)}function bf(r,t){r.uniform2uiv(this.addr,t)}function Sf(r,t){r.uniform3uiv(this.addr,t)}function Tf(r,t){r.uniform4uiv(this.addr,t)}function Ef(r,t,e){let n=this.cache,i=t.length,s=fl(e,i),a;_n(n,s)||(r.uniform1iv(this.addr,s),vn(n,s)),a=this.type===r.SAMPLER_2D_SHADOW?Rh:Xu;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function wf(r,t,e){let n=this.cache,i=t.length,s=fl(e,i);_n(n,s)||(r.uniform1iv(this.addr,s),vn(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Yu,s[a])}function Af(r,t,e){let n=this.cache,i=t.length,s=fl(e,i);_n(n,s)||(r.uniform1iv(this.addr,s),vn(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||qu,s[a])}function Rf(r,t,e){let n=this.cache,i=t.length,s=fl(e,i);_n(n,s)||(r.uniform1iv(this.addr,s),vn(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ju,s[a])}var Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=(function(i){switch(i){case 5126:return Wp;case 35664:return Xp;case 35665:return jp;case 35666:return Yp;case 35674:return qp;case 35675:return Zp;case 35676:return Jp;case 5124:case 35670:return Kp;case 35667:case 35671:return $p;case 35668:case 35672:return Qp;case 35669:case 35673:return tf;case 5125:return ef;case 36294:return nf;case 36295:return rf;case 36296:return sf;case 35678:case 36198:case 36298:case 36306:case 35682:return af;case 35679:case 36299:case 36307:return of;case 35680:case 36300:case 36308:case 36293:return lf;case 36289:case 36303:case 36311:case 36292:return cf}})(e.type)}},Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(i){switch(i){case 5126:return hf;case 35664:return uf;case 35665:return df;case 35666:return pf;case 35674:return ff;case 35675:return mf;case 35676:return gf;case 5124:case 35670:return _f;case 35667:case 35671:return vf;case 35668:case 35672:return yf;case 35669:case 35673:return xf;case 5125:return Mf;case 36294:return bf;case 36295:return Sf;case 36296:return Tf;case 35678:case 36198:case 36298:case 36306:case 35682:return Ef;case 35679:case 36299:case 36307:return wf;case 35680:case 36300:case 36308:case 36293:return Af;case 36289:case 36303:case 36311:case 36292:return Rf}})(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(t,e[o.id],n)}}},wh=/(\w+)(\])?(\[|\.)?/g;function Lu(r,t){r.seq.push(t),r.map[t.id]=t}function Cf(r,t,e){let n=r.name,i=n.length;for(wh.lastIndex=0;;){let s=wh.exec(n),a=wh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){Lu(e,c===void 0?new Ch(o,r,t):new Ph(o,r,t));break}{let h=e.map[o];h===void 0&&(h=new Ih(o),Lu(e,h)),e=h}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a);Cf(o,t.getUniformLocation(e,o.name),this)}let i=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Du(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Pf=0,Nu=new Ce;function Uu(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=(r.getShaderInfoLog(t)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=u;f<d;f++){let _=f+1;h.push(`${_===l?">":" "} ${_}: ${c[f]}`)}return h.join(`
`)})(r.getShaderSource(t),a)}return i}function If(r,t){let e=(function(n){Fe._getMatrix(Nu,Fe.workingColorSpace,n);let i=`mat3( ${Nu.elements.map(s=>s.toFixed(4))} )`;switch(Fe.getTransfer(n)){case ea:return[i,"LinearTransferOETF"];case He:return[i,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Lf={[Ec]:"Linear",[wc]:"Reinhard",[Ac]:"Cineon",[wa]:"ACESFilmic",[Cc]:"AgX",[Pc]:"Neutral",[Rc]:"Custom"};function Df(r,t){let e=Lf[t];return e===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hl=new O;function Nf(){return Fe.getLuminanceCoefficients(hl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${hl.x.toFixed(4)}, ${hl.y.toFixed(4)}, ${hl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ia(r){return r!==""}function Fu(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ou(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(r){return r.replace(Uf,Of)}var Ff=new Map;function Of(r,t){let e=Ie[t];if(e===void 0){let n=Ff.get(t);if(n===void 0)throw new Error("Can not resolve #include <"+t+">");e=Ie[n],ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n)}return Lh(e)}var Bf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(r){return r.replace(Bf,zf)}function zf(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function zu(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var kf={[Ta]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"},Hf={[As]:"ENVMAP_TYPE_CUBE",[Or]:"ENVMAP_TYPE_CUBE",[Aa]:"ENVMAP_TYPE_CUBE_UV"},Gf={[Or]:"ENVMAP_MODE_REFRACTION"},Vf={[$0]:"ENVMAP_BLENDING_MULTIPLY",[Q0]:"ENVMAP_BLENDING_MIX",[tu]:"ENVMAP_BLENDING_ADD"};function Wf(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=(function(N){return kf[N.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(e),c=(function(N){return N.envMap===!1?"ENVMAP_TYPE_CUBE":Hf[N.envMapMode]||"ENVMAP_TYPE_CUBE"})(e),h=(function(N){return N.envMap===!1?"ENVMAP_MODE_REFLECTION":Gf[N.envMapMode]||"ENVMAP_MODE_REFLECTION"})(e),u=(function(N){return N.envMap===!1?"ENVMAP_BLENDING_NONE":Vf[N.combine]||"ENVMAP_BLENDING_NONE"})(e),d=(function(N){let P=N.envMapCubeUVHeight;if(P===null)return null;let D=Math.log2(P)-2,H=1/P;return{texelWidth:1/(3*Math.max(Math.pow(2,D),112)),texelHeight:H,maxMip:D}})(e),f=(function(N){return[N.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",N.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)})(e),_=(function(N){let P=[];for(let D in N){let H=N[D];H!==!1&&P.push("#define "+D+" "+H)}return P.join(`
`)})(s),p=i.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ia).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ia).join(`
`),m.length>0&&(m+=`
`)):(v=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),m=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Ie.tonemapping_pars_fragment:"",e.toneMapping!==_i?Df("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,If("linearToOutputTexel",e.outputColorSpace),Nf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),a=Lh(a),a=Fu(a,e),a=Ou(a,e),o=Lh(o),o=Fu(o,e),o=Ou(o,e),a=Bu(a),o=Bu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+a,b=g+m+o,M=Du(i,i.VERTEX_SHADER,y),E=Du(i,i.FRAGMENT_SHADER,b);function I(N){if(r.debug.checkShaderErrors){let P=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(M)||"",H=i.getShaderInfoLog(E)||"",G=P.trim(),K=D.trim(),T=H.trim(),j=!0,lt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(j=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,M,E);else{let nt=Uu(i,M,"vertex"),Y=Uu(i,E,"fragment");me("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+G+`
`+nt+`
`+Y)}else G!==""?ge("WebGLProgram: Program Info Log:",G):K!==""&&T!==""||(lt=!1);lt&&(N.diagnostics={runnable:j,programLog:G,vertexShader:{log:K,prefix:v},fragmentShader:{log:T,prefix:m}})}i.deleteShader(M),i.deleteShader(E),L=new Ls(i,p),A=(function(P,D){let H={},G=P.getProgramParameter(D,P.ACTIVE_ATTRIBUTES);for(let K=0;K<G;K++){let T=P.getActiveAttrib(D,K),j=T.name,lt=1;T.type===P.FLOAT_MAT2&&(lt=2),T.type===P.FLOAT_MAT3&&(lt=3),T.type===P.FLOAT_MAT4&&(lt=4),H[j]={type:T.type,location:P.getAttribLocation(D,j),locationSize:lt}}return H})(i,p)}let L,A;i.attachShader(p,M),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p),this.getUniforms=function(){return L===void 0&&I(this),L},this.getAttributes=function(){return A===void 0&&I(this),A};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=i.getProgramParameter(p,37297)),k},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pf++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var Xf=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nh(t),e.set(t,n)),n}},Nh=class{constructor(t){this.id=Xf++,this.code=t,this.usedTimes=0}};function jf(r,t,e,n,i,s){let a=new ps,o=new Dh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,v,m,g,y){let b=g.fog,M=y.geometry,E=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?g.environment:null,I=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,L=t.get(p.envMap||E,I),A=L&&L.mapping===Aa?L.image.height:null,k=f[p.type];p.precision!==null&&(d=n.getMaxPrecision(p.precision),d!==p.precision&&ge("WebGLProgram.getParameters:",p.precision,"not supported, using",d,"instead."));let N=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,P=N!==void 0?N.length:0,D,H,G,K,T=0;if(M.morphAttributes.position!==void 0&&(T=1),M.morphAttributes.normal!==void 0&&(T=2),M.morphAttributes.color!==void 0&&(T=3),k){let Vt=Oi[k];D=Vt.vertexShader,H=Vt.fragmentShader}else D=p.vertexShader,H=p.fragmentShader,o.update(p),G=o.getVertexShaderID(p),K=o.getFragmentShaderID(p);let j=r.getRenderTarget(),lt=r.state.buffers.depth.getReversed(),nt=y.isInstancedMesh===!0,Y=y.isBatchedMesh===!0,$=!!p.map,Z=!!p.matcap,Q=!!L,ht=!!p.aoMap,ct=!!p.lightMap,ut=!!p.bumpMap,x=!!p.normalMap,w=!!p.displacementMap,U=!!p.emissiveMap,B=!!p.metalnessMap,S=!!p.roughnessMap,C=p.anisotropy>0,V=p.clearcoat>0,z=p.dispersion>0,st=p.iridescence>0,J=p.sheen>0,R=p.transmission>0,rt=C&&!!p.anisotropyMap,q=V&&!!p.clearcoatMap,tt=V&&!!p.clearcoatNormalMap,it=V&&!!p.clearcoatRoughnessMap,dt=st&&!!p.iridescenceMap,Tt=st&&!!p.iridescenceThicknessMap,xt=J&&!!p.sheenColorMap,It=J&&!!p.sheenRoughnessMap,kt=!!p.specularMap,bt=!!p.specularColorMap,Gt=!!p.specularIntensityMap,Bt=R&&!!p.transmissionMap,$t=R&&!!p.thicknessMap,Rt=!!p.gradientMap,Kt=!!p.alphaMap,jt=p.alphaTest>0,Lt=!!p.alphaHash,ft=!!p.extensions,Mt=_i;p.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(Mt=r.toneMapping));let Dt={shaderID:k,shaderType:p.type,shaderName:p.name,vertexShader:D,fragmentShader:H,defines:p.defines,customVertexShaderID:G,customFragmentShaderID:K,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:d,batching:Y,batchingColor:Y&&y._colorsTexture!==null,instancing:nt,instancingColor:nt&&y.instanceColor!==null,instancingMorph:nt&&y.morphTexture!==null,outputColorSpace:j===null?r.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ir,alphaToCoverage:!!p.alphaToCoverage,map:$,matcap:Z,envMap:Q,envMapMode:Q&&L.mapping,envMapCubeUVHeight:A,aoMap:ht,lightMap:ct,bumpMap:ut,normalMap:x,displacementMap:w,emissiveMap:U,normalMapObjectSpace:x&&p.normalMapType===su,normalMapTangentSpace:x&&p.normalMapType===ru,metalnessMap:B,roughnessMap:S,anisotropy:C,anisotropyMap:rt,clearcoat:V,clearcoatMap:q,clearcoatNormalMap:tt,clearcoatRoughnessMap:it,dispersion:z,iridescence:st,iridescenceMap:dt,iridescenceThicknessMap:Tt,sheen:J,sheenColorMap:xt,sheenRoughnessMap:It,specularMap:kt,specularColorMap:bt,specularIntensityMap:Gt,transmission:R,transmissionMap:Bt,thicknessMap:$t,gradientMap:Rt,opaque:p.transparent===!1&&p.blending===Ea&&p.alphaToCoverage===!1,alphaMap:Kt,alphaTest:jt,alphaHash:Lt,combine:p.combine,mapUv:$&&_(p.map.channel),aoMapUv:ht&&_(p.aoMap.channel),lightMapUv:ct&&_(p.lightMap.channel),bumpMapUv:ut&&_(p.bumpMap.channel),normalMapUv:x&&_(p.normalMap.channel),displacementMapUv:w&&_(p.displacementMap.channel),emissiveMapUv:U&&_(p.emissiveMap.channel),metalnessMapUv:B&&_(p.metalnessMap.channel),roughnessMapUv:S&&_(p.roughnessMap.channel),anisotropyMapUv:rt&&_(p.anisotropyMap.channel),clearcoatMapUv:q&&_(p.clearcoatMap.channel),clearcoatNormalMapUv:tt&&_(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(p.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&_(p.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&_(p.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&_(p.sheenColorMap.channel),sheenRoughnessMapUv:It&&_(p.sheenRoughnessMap.channel),specularMapUv:kt&&_(p.specularMap.channel),specularColorMapUv:bt&&_(p.specularColorMap.channel),specularIntensityMapUv:Gt&&_(p.specularIntensityMap.channel),transmissionMapUv:Bt&&_(p.transmissionMap.channel),thicknessMapUv:$t&&_(p.thicknessMap.channel),alphaMapUv:Kt&&_(p.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(x||C),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!M.attributes.uv&&($||Kt),fog:!!b,useFog:p.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||M.attributes.normal===void 0&&x===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:T,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:r.shadowMap.enabled&&m.length>0,shadowMapType:r.shadowMap.type,toneMapping:Mt,decodeVideoTexture:$&&p.map.isVideoTexture===!0&&Fe.getTransfer(p.map.colorSpace)===He,decodeVideoTextureEmissive:U&&p.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(p.emissiveMap.colorSpace)===He,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===_e,flipSided:p.side===Un,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ft&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&p.extensions.multiDraw===!0||Y)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt},getProgramCacheKey:function(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let m in p.defines)v.push(m),v.push(p.defines[m]);return p.isRawShaderMaterial===!1&&((function(m,g){m.push(g.precision),m.push(g.outputColorSpace),m.push(g.envMapMode),m.push(g.envMapCubeUVHeight),m.push(g.mapUv),m.push(g.alphaMapUv),m.push(g.lightMapUv),m.push(g.aoMapUv),m.push(g.bumpMapUv),m.push(g.normalMapUv),m.push(g.displacementMapUv),m.push(g.emissiveMapUv),m.push(g.metalnessMapUv),m.push(g.roughnessMapUv),m.push(g.anisotropyMapUv),m.push(g.clearcoatMapUv),m.push(g.clearcoatNormalMapUv),m.push(g.clearcoatRoughnessMapUv),m.push(g.iridescenceMapUv),m.push(g.iridescenceThicknessMapUv),m.push(g.sheenColorMapUv),m.push(g.sheenRoughnessMapUv),m.push(g.specularMapUv),m.push(g.specularColorMapUv),m.push(g.specularIntensityMapUv),m.push(g.transmissionMapUv),m.push(g.thicknessMapUv),m.push(g.combine),m.push(g.fogExp2),m.push(g.sizeAttenuation),m.push(g.morphTargetsCount),m.push(g.morphAttributeCount),m.push(g.numDirLights),m.push(g.numPointLights),m.push(g.numSpotLights),m.push(g.numSpotLightMaps),m.push(g.numHemiLights),m.push(g.numRectAreaLights),m.push(g.numDirLightShadows),m.push(g.numPointLightShadows),m.push(g.numSpotLightShadows),m.push(g.numSpotLightShadowsWithMaps),m.push(g.numLightProbes),m.push(g.shadowMapType),m.push(g.toneMapping),m.push(g.numClippingPlanes),m.push(g.numClipIntersection),m.push(g.depthPacking)})(v,p),(function(m,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),m.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),m.push(a.mask)})(v,p),v.push(r.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()},getUniforms:function(p){let v=f[p.type],m;if(v){let g=Oi[v];m=xu.clone(g.uniforms)}else m=p.uniforms;return m},acquireProgram:function(p,v){let m=h.get(v);return m!==void 0?++m.usedTimes:(m=new Wf(r,v,p,i),c.push(m),h.set(v,m)),m},releaseProgram:function(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:c,dispose:function(){o.dispose()}}}function Yf(){let r=new WeakMap;return{has:function(t){return r.has(t)},get:function(t){let e=r.get(t);return e===void 0&&(e={},r.set(t,e)),e},remove:function(t){r.delete(t)},update:function(t,e,n){r.get(t)[e]=n},dispose:function(){r=new WeakMap}}}function qf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function ku(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Hu(){let r=[],t=0,e=[],n=[],i=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,d){let f=r[t];return f===void 0?(f={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:d},r[t]=f):(f.id=o.id,f.object=o,f.geometry=l,f.material=c,f.materialVariant=s(o),f.groupOrder=h,f.renderOrder=o.renderOrder,f.z=u,f.group=d),t++,f}return{opaque:e,transmissive:n,transparent:i,init:function(){t=0,e.length=0,n.length=0,i.length=0},push:function(o,l,c,h,u,d){let f=a(o,l,c,h,u,d);c.transmission>0?n.push(f):c.transparent===!0?i.push(f):e.push(f)},unshift:function(o,l,c,h,u,d){let f=a(o,l,c,h,u,d);c.transmission>0?n.unshift(f):c.transparent===!0?i.unshift(f):e.unshift(f)},finish:function(){for(let o=t,l=r.length;o<l;o++){let c=r[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){e.length>1&&e.sort(o||qf),n.length>1&&n.sort(l||ku),i.length>1&&i.sort(l||ku)}}}function Zf(){let r=new WeakMap;return{get:function(t,e){let n=r.get(t),i;return n===void 0?(i=new Hu,r.set(t,[i])):e>=n.length?(i=new Hu,n.push(i)):i=n[e],i},dispose:function(){r=new WeakMap}}}function Jf(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new ue};break;case"SpotLight":e={position:new O,direction:new O,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new O,halfWidth:new O,halfHeight:new O}}return r[t.id]=e,e}}}var Kf=0;function $f(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Qf(r){let t=new Jf,e=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new O);let i=new O,s=new Ae,a=new Ae;return{setup:function(o){let l=0,c=0,h=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let u=0,d=0,f=0,_=0,p=0,v=0,m=0,g=0,y=0,b=0,M=0;o.sort($f);for(let I=0,L=o.length;I<L;I++){let A=o[I],k=A.color,N=A.intensity,P=A.distance,D=null;if(A.shadow&&A.shadow.map&&(D=A.shadow.map.texture.format===Ps?A.shadow.map.texture:A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)l+=k.r*N,c+=k.g*N,h+=k.b*N;else if(A.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(A.sh.coefficients[H],N);M++}else if(A.isDirectionalLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let G=A.shadow,K=e.get(A);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.directionalShadow[u]=K,n.directionalShadowMap[u]=D,n.directionalShadowMatrix[u]=A.shadow.matrix,v++}n.directional[u]=H,u++}else if(A.isSpotLight){let H=t.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(k).multiplyScalar(N),H.distance=P,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,n.spot[f]=H;let G=A.shadow;if(A.map&&(n.spotLightMap[y]=A.map,y++,G.updateMatrices(A),A.castShadow&&b++),n.spotLightMatrix[f]=G.matrix,A.castShadow){let K=e.get(A);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.spotShadow[f]=K,n.spotShadowMap[f]=D,g++}f++}else if(A.isRectAreaLight){let H=t.get(A);H.color.copy(k).multiplyScalar(N),H.halfWidth.set(.5*A.width,0,0),H.halfHeight.set(0,.5*A.height,0),n.rectArea[_]=H,_++}else if(A.isPointLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){let G=A.shadow,K=e.get(A);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,K.shadowCameraNear=G.camera.near,K.shadowCameraFar=G.camera.far,n.pointShadow[d]=K,n.pointShadowMap[d]=D,n.pointShadowMatrix[d]=A.shadow.matrix,m++}n.point[d]=H,d++}else if(A.isHemisphereLight){let H=t.get(A);H.skyColor.copy(A.color).multiplyScalar(N),H.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[p]=H,p++}}_>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Jt.LTC_FLOAT_1,n.rectAreaLTC2=Jt.LTC_FLOAT_2):(n.rectAreaLTC1=Jt.LTC_HALF_1,n.rectAreaLTC2=Jt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let E=n.hash;E.directionalLength===u&&E.pointLength===d&&E.spotLength===f&&E.rectAreaLength===_&&E.hemiLength===p&&E.numDirectionalShadows===v&&E.numPointShadows===m&&E.numSpotShadows===g&&E.numSpotMaps===y&&E.numLightProbes===M||(n.directional.length=u,n.spot.length=f,n.rectArea.length=_,n.point.length=d,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=m,n.pointShadowMap.length=m,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=m,n.spotLightMatrix.length=g+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=M,E.directionalLength=u,E.pointLength=d,E.spotLength=f,E.rectAreaLength=_,E.hemiLength=p,E.numDirectionalShadows=v,E.numPointShadows=m,E.numSpotShadows=g,E.numSpotMaps=y,E.numLightProbes=M,n.version=Kf++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,f=0,_=l.matrixWorldInverse;for(let p=0,v=o.length;p<v;p++){let m=o[p];if(m.isDirectionalLight){let g=n.directional[c];g.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(_),c++}else if(m.isSpotLight){let g=n.spot[u];g.position.setFromMatrixPosition(m.matrixWorld),g.position.applyMatrix4(_),g.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(_),u++}else if(m.isRectAreaLight){let g=n.rectArea[d];g.position.setFromMatrixPosition(m.matrixWorld),g.position.applyMatrix4(_),a.identity(),s.copy(m.matrixWorld),s.premultiply(_),a.extractRotation(s),g.halfWidth.set(.5*m.width,0,0),g.halfHeight.set(0,.5*m.height,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),d++}else if(m.isPointLight){let g=n.point[h];g.position.setFromMatrixPosition(m.matrixWorld),g.position.applyMatrix4(_),h++}else if(m.isHemisphereLight){let g=n.hemi[f];g.direction.setFromMatrixPosition(m.matrixWorld),g.direction.transformDirection(_),f++}}},state:n}}function Gu(r){let t=new Qf(r),e=[],n=[],i={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,e.length=0,n.length=0},state:i,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){n.push(s)}}}function tm(r){let t=new WeakMap;return{get:function(e,n=0){let i=t.get(e),s;return i===void 0?(s=new Gu(r),t.set(e,[s])):n>=i.length?(s=new Gu(r),i.push(s)):s=i[n],s},dispose:function(){t=new WeakMap}}}var em=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],nm=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Vu=new Ae,La=new O,Ah=new O;function im(r,t,e){let n=new dr,i=new Ut,s=new Ut,a=new Ke,o=new Lo,l=new Do,c={},h=e.maxTextureSize,u={[Es]:Un,[Un]:Es,[_e]:_e},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new be;_.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new le(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let m=this.type;function g(E,I){let L=t.update(p);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Zn(i.x,i.y,{format:Ps,type:Ui})),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(I,null,L,d,p,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(I,null,L,f,p,null)}function y(E,I,L,A){let k=null,N=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)k=N;else if(k=L.isPointLight===!0?l:o,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let P=k.uuid,D=I.uuid,H=c[P];H===void 0&&(H={},c[P]=H);let G=H[D];G===void 0&&(G=k.clone(),H[D]=G,I.addEventListener("dispose",M)),k=G}return k.visible=I.visible,k.wireframe=I.wireframe,k.side=A===Ts?I.shadowSide!==null?I.shadowSide:I.side:I.shadowSide!==null?I.shadowSide:u[I.side],k.alphaMap=I.alphaMap,k.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,k.map=I.map,k.clipShadows=I.clipShadows,k.clippingPlanes=I.clippingPlanes,k.clipIntersection=I.clipIntersection,k.displacementMap=I.displacementMap,k.displacementScale=I.displacementScale,k.displacementBias=I.displacementBias,k.wireframeLinewidth=I.wireframeLinewidth,k.linewidth=I.linewidth,L.isPointLight===!0&&k.isMeshDistanceMaterial===!0&&(r.properties.get(k).light=L),k}function b(E,I,L,A,k){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&k===Ts)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let P=t.update(E),D=E.material;if(Array.isArray(D)){let H=P.groups;for(let G=0,K=H.length;G<K;G++){let T=H[G],j=D[T.materialIndex];if(j&&j.visible){let lt=y(E,j,A,k);E.onBeforeShadow(r,E,I,L,P,lt,T),r.renderBufferDirect(L,null,P,lt,E,T),E.onAfterShadow(r,E,I,L,P,lt,T)}}}else if(D.visible){let H=y(E,D,A,k);E.onBeforeShadow(r,E,I,L,P,H,null),r.renderBufferDirect(L,null,P,H,E,null),E.onAfterShadow(r,E,I,L,P,H,null)}}let N=E.children;for(let P=0,D=N.length;P<D;P++)b(N[P],I,L,A,k)}function M(E){E.target.removeEventListener("dispose",M);for(let I in c){let L=c[I],A=E.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}this.render=function(E,I,L){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===Yo&&(ge("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ta);let A=r.getRenderTarget(),k=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),P=r.state;P.setBlending(Ni),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=m!==this.type;D&&I.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(G=>G.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,G=E.length;H<G;H++){let K=E[H],T=K.shadow;if(T===void 0){ge("WebGLShadowMap:",K,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;i.copy(T.mapSize);let j=T.getFrameExtents();i.multiply(j),s.copy(T.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/j.x),i.x=s.x*j.x,T.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/j.y),i.y=s.y*j.y,T.mapSize.y=s.y));let lt=r.state.buffers.depth.getReversed();if(T.camera._reversedDepth=lt,T.map===null||D===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===Ts){if(K.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new Zn(i.x,i.y,{format:Ps,type:Ui,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),T.map.texture.name=K.name+".shadowMap",T.map.depthTexture=new pr(i.x,i.y,oi),T.map.depthTexture.name=K.name+".shadowMapDepth",T.map.depthTexture.format=yr,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Dn,T.map.depthTexture.magFilter=Dn}else K.isPointLight?(T.map=new dl(i.x),T.map.depthTexture=new vo(i.x,Qi)):(T.map=new Zn(i.x,i.y),T.map.depthTexture=new pr(i.x,i.y,Qi)),T.map.depthTexture.name=K.name+".shadowMap",T.map.depthTexture.format=yr,this.type===Ta?(T.map.depthTexture.compareFunction=lt?ll:ol,T.map.depthTexture.minFilter=Mn,T.map.depthTexture.magFilter=Mn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Dn,T.map.depthTexture.magFilter=Dn);T.camera.updateProjectionMatrix()}let nt=T.map.isWebGLCubeRenderTarget?6:1;for(let Y=0;Y<nt;Y++){if(T.map.isWebGLCubeRenderTarget)r.setRenderTarget(T.map,Y),r.clear();else{Y===0&&(r.setRenderTarget(T.map),r.clear());let $=T.getViewport(Y);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),P.viewport(a)}if(K.isPointLight){let $=T.camera,Z=T.matrix,Q=K.distance||$.far;Q!==$.far&&($.far=Q,$.updateProjectionMatrix()),La.setFromMatrixPosition(K.matrixWorld),$.position.copy(La),Ah.copy($.position),Ah.add(em[Y]),$.up.copy(nm[Y]),$.lookAt(Ah),$.updateMatrixWorld(),Z.makeTranslation(-La.x,-La.y,-La.z),Vu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),T._frustum.setFromProjectionMatrix(Vu,$.coordinateSystem,$.reversedDepth)}else T.updateMatrices(K);n=T.getFrustum(),b(I,L,T.camera,K,this.type)}T.isPointLightShadow!==!0&&this.type===Ts&&g(T,L),T.needsUpdate=!1}m=this.type,v.needsUpdate=!1,r.setRenderTarget(A,k,N)}}function rm(r,t){let e=new function(){let S=!1,C=new Ke,V=null,z=new Ke(0,0,0,0);return{setMask:function(st){V===st||S||(r.colorMask(st,st,st,st),V=st)},setLocked:function(st){S=st},setClear:function(st,J,R,rt,q){q===!0&&(st*=rt,J*=rt,R*=rt),C.set(st,J,R,rt),z.equals(C)===!1&&(r.clearColor(st,J,R,rt),z.copy(C))},reset:function(){S=!1,V=null,z.set(-1,0,0,0)}}},n=new function(){let S=!1,C=!1,V=null,z=null,st=null;return{setReversed:function(J){if(C!==J){let R=t.get("EXT_clip_control");J?R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT):R.clipControlEXT(R.LOWER_LEFT_EXT,R.NEGATIVE_ONE_TO_ONE_EXT),C=J;let rt=st;st=null,this.setClear(rt)}},getReversed:function(){return C},setTest:function(J){J?Q(r.DEPTH_TEST):ht(r.DEPTH_TEST)},setMask:function(J){V===J||S||(r.depthMask(J),V=J)},setFunc:function(J){if(C&&(J=mu[J]),z!==J){switch(J){case vc:r.depthFunc(r.NEVER);break;case yc:r.depthFunc(r.ALWAYS);break;case xc:r.depthFunc(r.LESS);break;case qo:r.depthFunc(r.LEQUAL);break;case Mc:r.depthFunc(r.EQUAL);break;case bc:r.depthFunc(r.GEQUAL);break;case Sc:r.depthFunc(r.GREATER);break;case Tc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}z=J}},setLocked:function(J){S=J},setClear:function(J){st!==J&&(st=J,C&&(J=1-J),r.clearDepth(J))},reset:function(){S=!1,V=null,z=null,st=null,C=!1}}},i=new function(){let S=!1,C=null,V=null,z=null,st=null,J=null,R=null,rt=null,q=null;return{setTest:function(tt){S||(tt?Q(r.STENCIL_TEST):ht(r.STENCIL_TEST))},setMask:function(tt){C===tt||S||(r.stencilMask(tt),C=tt)},setFunc:function(tt,it,dt){V===tt&&z===it&&st===dt||(r.stencilFunc(tt,it,dt),V=tt,z=it,st=dt)},setOp:function(tt,it,dt){J===tt&&R===it&&rt===dt||(r.stencilOp(tt,it,dt),J=tt,R=it,rt=dt)},setLocked:function(tt){S=tt},setClear:function(tt){q!==tt&&(r.clearStencil(tt),q=tt)},reset:function(){S=!1,C=null,V=null,z=null,st=null,J=null,R=null,rt=null,q=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,_=null,p=null,v=null,m=null,g=null,y=null,b=new ue(0,0,0),M=0,E=!1,I=null,L=null,A=null,k=null,N=null,P=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,H=0,G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=H>=2);let K=null,T={},j=r.getParameter(r.SCISSOR_BOX),lt=r.getParameter(r.VIEWPORT),nt=new Ke().fromArray(j),Y=new Ke().fromArray(lt);function $(S,C,V,z){let st=new Uint8Array(4),J=r.createTexture();r.bindTexture(S,J),r.texParameteri(S,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(S,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let R=0;R<V;R++)S===r.TEXTURE_3D||S===r.TEXTURE_2D_ARRAY?r.texImage3D(C,0,r.RGBA,1,1,z,0,r.RGBA,r.UNSIGNED_BYTE,st):r.texImage2D(C+R,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,st);return J}let Z={};function Q(S){o[S]!==!0&&(r.enable(S),o[S]=!0)}function ht(S){o[S]!==!1&&(r.disable(S),o[S]=!1)}Z[r.TEXTURE_2D]=$(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=$(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=$(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=$(r.TEXTURE_3D,r.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),i.setClear(0),Q(r.DEPTH_TEST),n.setFunc(qo),w(!1),U(fc),Q(r.CULL_FACE),x(Ni);let ct={[ws]:r.FUNC_ADD,[D0]:r.FUNC_SUBTRACT,[N0]:r.FUNC_REVERSE_SUBTRACT};ct[U0]=r.MIN,ct[F0]=r.MAX;let ut={[O0]:r.ZERO,[B0]:r.ONE,[z0]:r.SRC_COLOR,[H0]:r.SRC_ALPHA,[Y0]:r.SRC_ALPHA_SATURATE,[X0]:r.DST_COLOR,[V0]:r.DST_ALPHA,[k0]:r.ONE_MINUS_SRC_COLOR,[G0]:r.ONE_MINUS_SRC_ALPHA,[j0]:r.ONE_MINUS_DST_COLOR,[W0]:r.ONE_MINUS_DST_ALPHA,[q0]:r.CONSTANT_COLOR,[Z0]:r.ONE_MINUS_CONSTANT_COLOR,[J0]:r.CONSTANT_ALPHA,[K0]:r.ONE_MINUS_CONSTANT_ALPHA};function x(S,C,V,z,st,J,R,rt,q,tt){if(S!==Ni){if(d===!1&&(Q(r.BLEND),d=!0),S===L0)st=st||C,J=J||V,R=R||z,C===_&&st===m||(r.blendEquationSeparate(ct[C],ct[st]),_=C,m=st),V===p&&z===v&&J===g&&R===y||(r.blendFuncSeparate(ut[V],ut[z],ut[J],ut[R]),p=V,v=z,g=J,y=R),rt.equals(b)!==!1&&q===M||(r.blendColor(rt.r,rt.g,rt.b,q),b.copy(rt),M=q),f=S,E=!1;else if(S!==f||tt!==E){if(_===ws&&m===ws||(r.blendEquation(r.FUNC_ADD),_=ws,m=ws),tt)switch(S){case Ea:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mc:r.blendFunc(r.ONE,r.ONE);break;case gc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _c:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:me("WebGLState: Invalid blending: ",S)}else switch(S){case Ea:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case gc:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",S)}p=null,v=null,g=null,y=null,b.set(0,0,0),M=0,f=S,E=tt}}else d===!0&&(ht(r.BLEND),d=!1)}function w(S){I!==S&&(S?r.frontFace(r.CW):r.frontFace(r.CCW),I=S)}function U(S){S!==P0?(Q(r.CULL_FACE),S!==L&&(S===fc?r.cullFace(r.BACK):S===I0?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ht(r.CULL_FACE),L=S}function B(S,C,V){S?(Q(r.POLYGON_OFFSET_FILL),k===C&&N===V||(k=C,N=V,n.getReversed()&&(C=-C),r.polygonOffset(C,V))):ht(r.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:i},enable:Q,disable:ht,bindFramebuffer:function(S,C){return l[S]!==C&&(r.bindFramebuffer(S,C),l[S]=C,S===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=C),S===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=C),!0)},drawBuffers:function(S,C){let V=h,z=!1;if(S){V=c.get(C),V===void 0&&(V=[],c.set(C,V));let st=S.textures;if(V.length!==st.length||V[0]!==r.COLOR_ATTACHMENT0){for(let J=0,R=st.length;J<R;J++)V[J]=r.COLOR_ATTACHMENT0+J;V.length=st.length,z=!0}}else V[0]!==r.BACK&&(V[0]=r.BACK,z=!0);z&&r.drawBuffers(V)},useProgram:function(S){return u!==S&&(r.useProgram(S),u=S,!0)},setBlending:x,setMaterial:function(S,C){S.side===_e?ht(r.CULL_FACE):Q(r.CULL_FACE);let V=S.side===Un;C&&(V=!V),w(V),S.blending===Ea&&S.transparent===!1?x(Ni):x(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),n.setFunc(S.depthFunc),n.setTest(S.depthTest),n.setMask(S.depthWrite),e.setMask(S.colorWrite);let z=S.stencilWrite;i.setTest(z),z&&(i.setMask(S.stencilWriteMask),i.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),i.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),B(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):ht(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:U,setLineWidth:function(S){S!==A&&(D&&r.lineWidth(S),A=S)},setPolygonOffset:B,setScissorTest:function(S){S?Q(r.SCISSOR_TEST):ht(r.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=r.TEXTURE0+P-1),K!==S&&(r.activeTexture(S),K=S)},bindTexture:function(S,C,V){V===void 0&&(V=K===null?r.TEXTURE0+P-1:K);let z=T[V];z===void 0&&(z={type:void 0,texture:void 0},T[V]=z),z.type===S&&z.texture===C||(K!==V&&(r.activeTexture(V),K=V),r.bindTexture(S,C||Z[S]),z.type=S,z.texture=C)},unbindTexture:function(){let S=T[K];S!==void 0&&S.type!==void 0&&(r.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(S){me("WebGLState:",S)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(S){me("WebGLState:",S)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(S){me("WebGLState:",S)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(S){me("WebGLState:",S)}},updateUBOMapping:function(S,C){let V=a.get(C);V===void 0&&(V=new WeakMap,a.set(C,V));let z=V.get(S);z===void 0&&(z=r.getUniformBlockIndex(C,S.name),V.set(S,z))},uniformBlockBinding:function(S,C){let V=a.get(C).get(S);s.get(C)!==V&&(r.uniformBlockBinding(C,V,S.__bindingPointIndex),s.set(C,V))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(S){me("WebGLState:",S)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(S){me("WebGLState:",S)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(S){me("WebGLState:",S)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(S){me("WebGLState:",S)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(S){me("WebGLState:",S)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(S){me("WebGLState:",S)}},scissor:function(S){nt.equals(S)===!1&&(r.scissor(S.x,S.y,S.z,S.w),nt.copy(S))},viewport:function(S){Y.equals(S)===!1&&(r.viewport(S.x,S.y,S.z,S.w),Y.copy(S))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},K=null,T={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,_=null,p=null,v=null,m=null,g=null,y=null,b=new ue(0,0,0),M=0,E=!1,I=null,L=null,A=null,k=null,N=null,nt.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),e.reset(),n.reset(),i.reset()}}}function sm(r,t,e,n,i,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(x,w){return f?new OffscreenCanvas(x,w):na("canvas")}function p(x,w,U){let B=1,S=ut(x);if((S.width>U||S.height>U)&&(B=U/Math.max(S.width,S.height)),B<1){if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let C=Math.floor(B*S.width),V=Math.floor(B*S.height);u===void 0&&(u=_(C,V));let z=w?_(C,V):u;return z.width=C,z.height=V,z.getContext("2d").drawImage(x,0,0,C,V),ge("WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+C+"x"+V+")."),z}return"data"in x&&ge("WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),x}return x}function v(x){return x.generateMipmaps}function m(x){r.generateMipmap(x)}function g(x){return x.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?r.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(x,w,U,B,S=!1){if(x!==null){if(r[x]!==void 0)return r[x];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let C=w;if(w===r.RED&&(U===r.FLOAT&&(C=r.R32F),U===r.HALF_FLOAT&&(C=r.R16F),U===r.UNSIGNED_BYTE&&(C=r.R8)),w===r.RED_INTEGER&&(U===r.UNSIGNED_BYTE&&(C=r.R8UI),U===r.UNSIGNED_SHORT&&(C=r.R16UI),U===r.UNSIGNED_INT&&(C=r.R32UI),U===r.BYTE&&(C=r.R8I),U===r.SHORT&&(C=r.R16I),U===r.INT&&(C=r.R32I)),w===r.RG&&(U===r.FLOAT&&(C=r.RG32F),U===r.HALF_FLOAT&&(C=r.RG16F),U===r.UNSIGNED_BYTE&&(C=r.RG8)),w===r.RG_INTEGER&&(U===r.UNSIGNED_BYTE&&(C=r.RG8UI),U===r.UNSIGNED_SHORT&&(C=r.RG16UI),U===r.UNSIGNED_INT&&(C=r.RG32UI),U===r.BYTE&&(C=r.RG8I),U===r.SHORT&&(C=r.RG16I),U===r.INT&&(C=r.RG32I)),w===r.RGB_INTEGER&&(U===r.UNSIGNED_BYTE&&(C=r.RGB8UI),U===r.UNSIGNED_SHORT&&(C=r.RGB16UI),U===r.UNSIGNED_INT&&(C=r.RGB32UI),U===r.BYTE&&(C=r.RGB8I),U===r.SHORT&&(C=r.RGB16I),U===r.INT&&(C=r.RGB32I)),w===r.RGBA_INTEGER&&(U===r.UNSIGNED_BYTE&&(C=r.RGBA8UI),U===r.UNSIGNED_SHORT&&(C=r.RGBA16UI),U===r.UNSIGNED_INT&&(C=r.RGBA32UI),U===r.BYTE&&(C=r.RGBA8I),U===r.SHORT&&(C=r.RGBA16I),U===r.INT&&(C=r.RGBA32I)),w===r.RGB&&(U===r.UNSIGNED_INT_5_9_9_9_REV&&(C=r.RGB9_E5),U===r.UNSIGNED_INT_10F_11F_11F_REV&&(C=r.R11F_G11F_B10F)),w===r.RGBA){let V=S?ea:Fe.getTransfer(B);U===r.FLOAT&&(C=r.RGBA32F),U===r.HALF_FLOAT&&(C=r.RGBA16F),U===r.UNSIGNED_BYTE&&(C=V===He?r.SRGB8_ALPHA8:r.RGBA8),U===r.UNSIGNED_SHORT_4_4_4_4&&(C=r.RGBA4),U===r.UNSIGNED_SHORT_5_5_5_1&&(C=r.RGB5_A1)}return C!==r.R16F&&C!==r.R32F&&C!==r.RG16F&&C!==r.RG32F&&C!==r.RGBA16F&&C!==r.RGBA32F||t.get("EXT_color_buffer_float"),C}function b(x,w){let U;return x?w===null||w===Qi||w===Cs?U=r.DEPTH24_STENCIL8:w===oi?U=r.DEPTH32F_STENCIL8:w===Rs&&(U=r.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Qi||w===Cs?U=r.DEPTH_COMPONENT24:w===oi?U=r.DEPTH_COMPONENT32F:w===Rs&&(U=r.DEPTH_COMPONENT16),U}function M(x,w){return v(x)===!0||x.isFramebufferTexture&&x.minFilter!==Dn&&x.minFilter!==Mn?Math.log2(Math.max(w.width,w.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?w.mipmaps.length:1}function E(x){let w=x.target;w.removeEventListener("dispose",E),(function(U){let B=n.get(U);if(B.__webglInit===void 0)return;let S=U.source,C=d.get(S);if(C){let V=C[B.__cacheKey];V.usedTimes--,V.usedTimes===0&&L(U),Object.keys(C).length===0&&d.delete(S)}n.remove(U)})(w),w.isVideoTexture&&h.delete(w)}function I(x){let w=x.target;w.removeEventListener("dispose",I),(function(U){let B=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(B.__webglFramebuffer[C]))for(let V=0;V<B.__webglFramebuffer[C].length;V++)r.deleteFramebuffer(B.__webglFramebuffer[C][V]);else r.deleteFramebuffer(B.__webglFramebuffer[C]);B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer[C])}else{if(Array.isArray(B.__webglFramebuffer))for(let C=0;C<B.__webglFramebuffer.length;C++)r.deleteFramebuffer(B.__webglFramebuffer[C]);else r.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&r.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let C=0;C<B.__webglColorRenderbuffer.length;C++)B.__webglColorRenderbuffer[C]&&r.deleteRenderbuffer(B.__webglColorRenderbuffer[C]);B.__webglDepthRenderbuffer&&r.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let S=U.textures;for(let C=0,V=S.length;C<V;C++){let z=n.get(S[C]);z.__webglTexture&&(r.deleteTexture(z.__webglTexture),a.memory.textures--),n.remove(S[C])}n.remove(U)})(w)}function L(x){let w=n.get(x);r.deleteTexture(w.__webglTexture);let U=x.source;delete d.get(U)[w.__cacheKey],a.memory.textures--}let A=0;function k(x,w){let U=n.get(x);if(x.isVideoTexture&&(function(B){let S=a.render.frame;h.get(B)!==S&&(h.set(B,S),B.update())})(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&U.__version!==x.version){let B=x.image;if(B===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else{if(B.complete!==!1)return void T(U,x,w);ge("WebGLRenderer: Texture marked for update but image is incomplete")}}else x.isExternalTexture&&(U.__webglTexture=x.sourceTexture?x.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,U.__webglTexture,r.TEXTURE0+w)}let N={[wn]:r.REPEAT,[Ri]:r.CLAMP_TO_EDGE,[uo]:r.MIRRORED_REPEAT},P={[Dn]:r.NEAREST,[eu]:r.NEAREST_MIPMAP_NEAREST,[Ra]:r.NEAREST_MIPMAP_LINEAR,[Mn]:r.LINEAR,[Ko]:r.LINEAR_MIPMAP_NEAREST,[Br]:r.LINEAR_MIPMAP_LINEAR},D={[au]:r.NEVER,[uu]:r.ALWAYS,[ou]:r.LESS,[ol]:r.LEQUAL,[lu]:r.EQUAL,[ll]:r.GEQUAL,[cu]:r.GREATER,[hu]:r.NOTEQUAL};function H(x,w){if(w.type!==oi||t.has("OES_texture_float_linear")!==!1||w.magFilter!==Mn&&w.magFilter!==Ko&&w.magFilter!==Ra&&w.magFilter!==Br&&w.minFilter!==Mn&&w.minFilter!==Ko&&w.minFilter!==Ra&&w.minFilter!==Br||ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(x,r.TEXTURE_WRAP_S,N[w.wrapS]),r.texParameteri(x,r.TEXTURE_WRAP_T,N[w.wrapT]),x!==r.TEXTURE_3D&&x!==r.TEXTURE_2D_ARRAY||r.texParameteri(x,r.TEXTURE_WRAP_R,N[w.wrapR]),r.texParameteri(x,r.TEXTURE_MAG_FILTER,P[w.magFilter]),r.texParameteri(x,r.TEXTURE_MIN_FILTER,P[w.minFilter]),w.compareFunction&&(r.texParameteri(x,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(x,r.TEXTURE_COMPARE_FUNC,D[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dn||w.minFilter!==Ra&&w.minFilter!==Br||w.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");r.texParameterf(x,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function G(x,w){let U=!1;x.__webglInit===void 0&&(x.__webglInit=!0,w.addEventListener("dispose",E));let B=w.source,S=d.get(B);S===void 0&&(S={},d.set(B,S));let C=(function(V){let z=[];return z.push(V.wrapS),z.push(V.wrapT),z.push(V.wrapR||0),z.push(V.magFilter),z.push(V.minFilter),z.push(V.anisotropy),z.push(V.internalFormat),z.push(V.format),z.push(V.type),z.push(V.generateMipmaps),z.push(V.premultiplyAlpha),z.push(V.flipY),z.push(V.unpackAlignment),z.push(V.colorSpace),z.join()})(w);if(C!==x.__cacheKey){S[C]===void 0&&(S[C]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,U=!0),S[C].usedTimes++;let V=S[x.__cacheKey];V!==void 0&&(S[x.__cacheKey].usedTimes--,V.usedTimes===0&&L(w)),x.__cacheKey=C,x.__webglTexture=S[C].texture}return U}function K(x,w,U){return Math.floor(Math.floor(x/U)/w)}function T(x,w,U){let B=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(B=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(B=r.TEXTURE_3D);let S=G(x,w),C=w.source;e.bindTexture(B,x.__webglTexture,r.TEXTURE0+U);let V=n.get(C);if(C.version!==V.__version||S===!0){e.activeTexture(r.TEXTURE0+U);let z=Fe.getPrimaries(Fe.workingColorSpace),st=w.colorSpace===yi?null:Fe.getPrimaries(w.colorSpace),J=w.colorSpace===yi||z===st?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let R=p(w.image,!1,i.maxTextureSize);R=ct(w,R);let rt=s.convert(w.format,w.colorSpace),q=s.convert(w.type),tt,it=y(w.internalFormat,rt,q,w.colorSpace,w.isVideoTexture);H(B,w);let dt=w.mipmaps,Tt=w.isVideoTexture!==!0,xt=V.__version===void 0||S===!0,It=C.dataReady,kt=M(w,R);if(w.isDepthTexture)it=b(w.format===zr,w.type),xt&&(Tt?e.texStorage2D(r.TEXTURE_2D,1,it,R.width,R.height):e.texImage2D(r.TEXTURE_2D,0,it,R.width,R.height,0,rt,q,null));else if(w.isDataTexture)if(dt.length>0){Tt&&xt&&e.texStorage2D(r.TEXTURE_2D,kt,it,dt[0].width,dt[0].height);for(let bt=0,Gt=dt.length;bt<Gt;bt++)tt=dt[bt],Tt?It&&e.texSubImage2D(r.TEXTURE_2D,bt,0,0,tt.width,tt.height,rt,q,tt.data):e.texImage2D(r.TEXTURE_2D,bt,it,tt.width,tt.height,0,rt,q,tt.data);w.generateMipmaps=!1}else Tt?(xt&&e.texStorage2D(r.TEXTURE_2D,kt,it,R.width,R.height),It&&(function(bt,Gt,Bt,$t){let Rt=bt.updateRanges;if(Rt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,Gt.width,Gt.height,Bt,$t,Gt.data);else{Rt.sort((Mt,Dt)=>Mt.start-Dt.start);let Kt=0;for(let Mt=1;Mt<Rt.length;Mt++){let Dt=Rt[Kt],Vt=Rt[Mt],ee=Dt.start+Dt.count,X=K(Vt.start,Gt.width,4),fe=K(Dt.start,Gt.width,4);Vt.start<=ee+1&&X===fe&&K(Vt.start+Vt.count-1,Gt.width,4)===X?Dt.count=Math.max(Dt.count,Vt.start+Vt.count-Dt.start):(++Kt,Rt[Kt]=Vt)}Rt.length=Kt+1;let jt=r.getParameter(r.UNPACK_ROW_LENGTH),Lt=r.getParameter(r.UNPACK_SKIP_PIXELS),ft=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,Gt.width);for(let Mt=0,Dt=Rt.length;Mt<Dt;Mt++){let Vt=Rt[Mt],ee=Math.floor(Vt.start/4),X=Math.ceil(Vt.count/4),fe=ee%Gt.width,De=Math.floor(ee/Gt.width),ce=X;r.pixelStorei(r.UNPACK_SKIP_PIXELS,fe),r.pixelStorei(r.UNPACK_SKIP_ROWS,De),e.texSubImage2D(r.TEXTURE_2D,0,fe,De,ce,1,Bt,$t,Gt.data)}bt.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,jt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Lt),r.pixelStorei(r.UNPACK_SKIP_ROWS,ft)}})(w,R,rt,q)):e.texImage2D(r.TEXTURE_2D,0,it,R.width,R.height,0,rt,q,R.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Tt&&xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,kt,it,dt[0].width,dt[0].height,R.depth);for(let bt=0,Gt=dt.length;bt<Gt;bt++)if(tt=dt[bt],w.format!==vi)if(rt!==null)if(Tt){if(It)if(w.layerUpdates.size>0){let Bt=Mh(tt.width,tt.height,w.format,w.type);for(let $t of w.layerUpdates){let Rt=tt.data.subarray($t*Bt/tt.data.BYTES_PER_ELEMENT,($t+1)*Bt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,bt,0,0,$t,tt.width,tt.height,1,rt,Rt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,bt,0,0,0,tt.width,tt.height,R.depth,rt,tt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,bt,it,tt.width,tt.height,R.depth,0,tt.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?It&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,bt,0,0,0,tt.width,tt.height,R.depth,rt,q,tt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,bt,it,tt.width,tt.height,R.depth,0,rt,q,tt.data)}else{Tt&&xt&&e.texStorage2D(r.TEXTURE_2D,kt,it,dt[0].width,dt[0].height);for(let bt=0,Gt=dt.length;bt<Gt;bt++)tt=dt[bt],w.format!==vi?rt!==null?Tt?It&&e.compressedTexSubImage2D(r.TEXTURE_2D,bt,0,0,tt.width,tt.height,rt,tt.data):e.compressedTexImage2D(r.TEXTURE_2D,bt,it,tt.width,tt.height,0,tt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?It&&e.texSubImage2D(r.TEXTURE_2D,bt,0,0,tt.width,tt.height,rt,q,tt.data):e.texImage2D(r.TEXTURE_2D,bt,it,tt.width,tt.height,0,rt,q,tt.data)}else if(w.isDataArrayTexture)if(Tt){if(xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,kt,it,R.width,R.height,R.depth),It)if(w.layerUpdates.size>0){let bt=Mh(R.width,R.height,w.format,w.type);for(let Gt of w.layerUpdates){let Bt=R.data.subarray(Gt*bt/R.data.BYTES_PER_ELEMENT,(Gt+1)*bt/R.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Gt,R.width,R.height,1,rt,q,Bt)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,rt,q,R.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,it,R.width,R.height,R.depth,0,rt,q,R.data);else if(w.isData3DTexture)Tt?(xt&&e.texStorage3D(r.TEXTURE_3D,kt,it,R.width,R.height,R.depth),It&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,rt,q,R.data)):e.texImage3D(r.TEXTURE_3D,0,it,R.width,R.height,R.depth,0,rt,q,R.data);else if(w.isFramebufferTexture){if(xt)if(Tt)e.texStorage2D(r.TEXTURE_2D,kt,it,R.width,R.height);else{let bt=R.width,Gt=R.height;for(let Bt=0;Bt<kt;Bt++)e.texImage2D(r.TEXTURE_2D,Bt,it,bt,Gt,0,rt,q,null),bt>>=1,Gt>>=1}}else if(dt.length>0){if(Tt&&xt){let bt=ut(dt[0]);e.texStorage2D(r.TEXTURE_2D,kt,it,bt.width,bt.height)}for(let bt=0,Gt=dt.length;bt<Gt;bt++)tt=dt[bt],Tt?It&&e.texSubImage2D(r.TEXTURE_2D,bt,0,0,rt,q,tt):e.texImage2D(r.TEXTURE_2D,bt,it,rt,q,tt);w.generateMipmaps=!1}else if(Tt){if(xt){let bt=ut(R);e.texStorage2D(r.TEXTURE_2D,kt,it,bt.width,bt.height)}It&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,rt,q,R)}else e.texImage2D(r.TEXTURE_2D,0,it,rt,q,R);v(w)&&m(B),V.__version=C.version,w.onUpdate&&w.onUpdate(w)}x.__version=w.version}function j(x,w,U,B,S,C){let V=s.convert(U.format,U.colorSpace),z=s.convert(U.type),st=y(U.internalFormat,V,z,U.colorSpace),J=n.get(w),R=n.get(U);if(R.__renderTarget=w,!J.__hasExternalTextures){let rt=Math.max(1,w.width>>C),q=Math.max(1,w.height>>C);S===r.TEXTURE_3D||S===r.TEXTURE_2D_ARRAY?e.texImage3D(S,C,st,rt,q,w.depth,0,V,z,null):e.texImage2D(S,C,st,rt,q,0,V,z,null)}e.bindFramebuffer(r.FRAMEBUFFER,x),ht(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,B,S,R.__webglTexture,0,Q(w)):(S===r.TEXTURE_2D||S>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,B,S,R.__webglTexture,C),e.bindFramebuffer(r.FRAMEBUFFER,null)}function lt(x,w,U){if(r.bindRenderbuffer(r.RENDERBUFFER,x),w.depthBuffer){let B=w.depthTexture,S=B&&B.isDepthTexture?B.type:null,C=b(w.stencilBuffer,S),V=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ht(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q(w),C,w.width,w.height):U?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q(w),C,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,C,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,V,r.RENDERBUFFER,x)}else{let B=w.textures;for(let S=0;S<B.length;S++){let C=B[S],V=s.convert(C.format,C.colorSpace),z=s.convert(C.type),st=y(C.internalFormat,V,z,C.colorSpace);ht(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q(w),st,w.width,w.height):U?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q(w),st,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,st,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function nt(x,w,U){let B=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,x),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let S=n.get(w.depthTexture);if(S.__renderTarget=w,S.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B){if(S.__webglInit===void 0&&(S.__webglInit=!0,w.depthTexture.addEventListener("dispose",E)),S.__webglTexture===void 0){S.__webglTexture=r.createTexture(),e.bindTexture(r.TEXTURE_CUBE_MAP,S.__webglTexture),H(r.TEXTURE_CUBE_MAP,w.depthTexture);let J=s.convert(w.depthTexture.format),R=s.convert(w.depthTexture.type),rt;w.depthTexture.format===yr?rt=r.DEPTH_COMPONENT24:w.depthTexture.format===zr&&(rt=r.DEPTH24_STENCIL8);for(let q=0;q<6;q++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,rt,w.width,w.height,0,J,R,null)}}else k(w.depthTexture,0);let C=S.__webglTexture,V=Q(w),z=B?r.TEXTURE_CUBE_MAP_POSITIVE_X+U:r.TEXTURE_2D,st=w.depthTexture.format===zr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===yr)ht(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,z,C,0,V):r.framebufferTexture2D(r.FRAMEBUFFER,st,z,C,0);else{if(w.depthTexture.format!==zr)throw new Error("Unknown depthTexture format");ht(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,z,C,0,V):r.framebufferTexture2D(r.FRAMEBUFFER,st,z,C,0)}}function Y(x){let w=n.get(x),U=x.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==x.depthTexture){let B=x.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),B){let S=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,B.removeEventListener("dispose",S)};B.addEventListener("dispose",S),w.__depthDisposeCallback=S}w.__boundDepthTexture=B}if(x.depthTexture&&!w.__autoAllocateDepthBuffer)if(U)for(let B=0;B<6;B++)nt(w.__webglFramebuffer[B],x,B);else{let B=x.texture.mipmaps;B&&B.length>0?nt(w.__webglFramebuffer[0],x,0):nt(w.__webglFramebuffer,x,0)}else if(U){w.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[B]),w.__webglDepthbuffer[B]===void 0)w.__webglDepthbuffer[B]=r.createRenderbuffer(),lt(w.__webglDepthbuffer[B],x,!1);else{let S=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer[B];r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,S,r.RENDERBUFFER,C)}}else{let B=x.texture.mipmaps;if(B&&B.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),lt(w.__webglDepthbuffer,x,!1);else{let S=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,S,r.RENDERBUFFER,C)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}let $=[],Z=[];function Q(x){return Math.min(i.maxSamples,x.samples)}function ht(x){let w=n.get(x);return x.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ct(x,w){let U=x.colorSpace,B=x.format,S=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||U!==Ir&&U!==yi&&(Fe.getTransfer(U)===He?B===vi&&S===ti||ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",U)),w}function ut(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(c.width=x.naturalWidth||x.width,c.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(c.width=x.displayWidth,c.height=x.displayHeight):(c.width=x.width,c.height=x.height),c}this.allocateTextureUnit=function(){let x=A;return x>=i.maxTextures&&ge("WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+i.maxTextures),A+=1,x},this.resetTextureUnits=function(){A=0},this.setTexture2D=k,this.setTexture2DArray=function(x,w){let U=n.get(x);x.isRenderTargetTexture===!1&&x.version>0&&U.__version!==x.version?T(U,x,w):(x.isExternalTexture&&(U.__webglTexture=x.sourceTexture?x.sourceTexture:null),e.bindTexture(r.TEXTURE_2D_ARRAY,U.__webglTexture,r.TEXTURE0+w))},this.setTexture3D=function(x,w){let U=n.get(x);x.isRenderTargetTexture===!1&&x.version>0&&U.__version!==x.version?T(U,x,w):e.bindTexture(r.TEXTURE_3D,U.__webglTexture,r.TEXTURE0+w)},this.setTextureCube=function(x,w){let U=n.get(x);x.isCubeDepthTexture!==!0&&x.version>0&&U.__version!==x.version?(function(B,S,C){if(S.image.length!==6)return;let V=G(B,S),z=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+C);let st=n.get(z);if(z.version!==st.__version||V===!0){e.activeTexture(r.TEXTURE0+C);let J=Fe.getPrimaries(Fe.workingColorSpace),R=S.colorSpace===yi?null:Fe.getPrimaries(S.colorSpace),rt=S.colorSpace===yi||J===R?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let q=S.isCompressedTexture||S.image[0].isCompressedTexture,tt=S.image[0]&&S.image[0].isDataTexture,it=[];for(let Rt=0;Rt<6;Rt++)it[Rt]=q||tt?tt?S.image[Rt].image:S.image[Rt]:p(S.image[Rt],!0,i.maxCubemapSize),it[Rt]=ct(S,it[Rt]);let dt=it[0],Tt=s.convert(S.format,S.colorSpace),xt=s.convert(S.type),It=y(S.internalFormat,Tt,xt,S.colorSpace),kt=S.isVideoTexture!==!0,bt=st.__version===void 0||V===!0,Gt=z.dataReady,Bt,$t=M(S,dt);if(H(r.TEXTURE_CUBE_MAP,S),q){kt&&bt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,$t,It,dt.width,dt.height);for(let Rt=0;Rt<6;Rt++){Bt=it[Rt].mipmaps;for(let Kt=0;Kt<Bt.length;Kt++){let jt=Bt[Kt];S.format!==vi?Tt!==null?kt?Gt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Kt,0,0,jt.width,jt.height,Tt,jt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Kt,It,jt.width,jt.height,0,jt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?Gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Kt,0,0,jt.width,jt.height,Tt,xt,jt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Kt,It,jt.width,jt.height,0,Tt,xt,jt.data)}}}else{if(Bt=S.mipmaps,kt&&bt){Bt.length>0&&$t++;let Rt=ut(it[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,$t,It,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(tt){kt?Gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,it[Rt].width,it[Rt].height,Tt,xt,it[Rt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,It,it[Rt].width,it[Rt].height,0,Tt,xt,it[Rt].data);for(let Kt=0;Kt<Bt.length;Kt++){let jt=Bt[Kt].image[Rt].image;kt?Gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Kt+1,0,0,jt.width,jt.height,Tt,xt,jt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Kt+1,It,jt.width,jt.height,0,Tt,xt,jt.data)}}else{kt?Gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,Tt,xt,it[Rt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,It,Tt,xt,it[Rt]);for(let Kt=0;Kt<Bt.length;Kt++){let jt=Bt[Kt];kt?Gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Kt+1,0,0,Tt,xt,jt.image[Rt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Kt+1,It,Tt,xt,jt.image[Rt])}}}v(S)&&m(r.TEXTURE_CUBE_MAP),st.__version=z.version,S.onUpdate&&S.onUpdate(S)}B.__version=S.version})(U,x,w):e.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+w)},this.rebindTextures=function(x,w,U){let B=n.get(x);w!==void 0&&j(B.__webglFramebuffer,x,x.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),U!==void 0&&Y(x)},this.setupRenderTarget=function(x){let w=x.texture,U=n.get(x),B=n.get(w);x.addEventListener("dispose",I);let S=x.textures,C=x.isWebGLCubeRenderTarget===!0,V=S.length>1;if(V||(B.__webglTexture===void 0&&(B.__webglTexture=r.createTexture()),B.__version=w.version,a.memory.textures++),C){U.__webglFramebuffer=[];for(let z=0;z<6;z++)if(w.mipmaps&&w.mipmaps.length>0){U.__webglFramebuffer[z]=[];for(let st=0;st<w.mipmaps.length;st++)U.__webglFramebuffer[z][st]=r.createFramebuffer()}else U.__webglFramebuffer[z]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){U.__webglFramebuffer=[];for(let z=0;z<w.mipmaps.length;z++)U.__webglFramebuffer[z]=r.createFramebuffer()}else U.__webglFramebuffer=r.createFramebuffer();if(V)for(let z=0,st=S.length;z<st;z++){let J=n.get(S[z]);J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture(),a.memory.textures++)}if(x.samples>0&&ht(x)===!1){U.__webglMultisampledFramebuffer=r.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let z=0;z<S.length;z++){let st=S[z];U.__webglColorRenderbuffer[z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,U.__webglColorRenderbuffer[z]);let J=s.convert(st.format,st.colorSpace),R=s.convert(st.type),rt=y(st.internalFormat,J,R,st.colorSpace,x.isXRRenderTarget===!0),q=Q(x);r.renderbufferStorageMultisample(r.RENDERBUFFER,q,rt,x.width,x.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.RENDERBUFFER,U.__webglColorRenderbuffer[z])}r.bindRenderbuffer(r.RENDERBUFFER,null),x.depthBuffer&&(U.__webglDepthRenderbuffer=r.createRenderbuffer(),lt(U.__webglDepthRenderbuffer,x,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(C){e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture),H(r.TEXTURE_CUBE_MAP,w);for(let z=0;z<6;z++)if(w.mipmaps&&w.mipmaps.length>0)for(let st=0;st<w.mipmaps.length;st++)j(U.__webglFramebuffer[z][st],x,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,st);else j(U.__webglFramebuffer[z],x,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);v(w)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(V){for(let z=0,st=S.length;z<st;z++){let J=S[z],R=n.get(J),rt=r.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(rt=x.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(rt,R.__webglTexture),H(rt,J),j(U.__webglFramebuffer,x,J,r.COLOR_ATTACHMENT0+z,rt,0),v(J)&&m(rt)}e.unbindTexture()}else{let z=r.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(z=x.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(z,B.__webglTexture),H(z,w),w.mipmaps&&w.mipmaps.length>0)for(let st=0;st<w.mipmaps.length;st++)j(U.__webglFramebuffer[st],x,w,r.COLOR_ATTACHMENT0,z,st);else j(U.__webglFramebuffer,x,w,r.COLOR_ATTACHMENT0,z,0);v(w)&&m(z),e.unbindTexture()}x.depthBuffer&&Y(x)},this.updateRenderTargetMipmap=function(x){let w=x.textures;for(let U=0,B=w.length;U<B;U++){let S=w[U];if(v(S)){let C=g(x),V=n.get(S).__webglTexture;e.bindTexture(C,V),m(C),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(x){if(x.samples>0){if(ht(x)===!1){let w=x.textures,U=x.width,B=x.height,S=r.COLOR_BUFFER_BIT,C=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,V=n.get(x),z=w.length>1;if(z)for(let J=0;J<w.length;J++)e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,V.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer);let st=x.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let J=0;J<w.length;J++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(S|=r.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(S|=r.STENCIL_BUFFER_BIT)),z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let R=n.get(w[J]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,R,0)}r.blitFramebuffer(0,0,U,B,0,0,U,B,S,r.NEAREST),l===!0&&($.length=0,Z.length=0,$.push(r.COLOR_ATTACHMENT0+J),x.depthBuffer&&x.resolveDepthBuffer===!1&&($.push(C),Z.push(C),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Z)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),z)for(let J=0;J<w.length;J++){e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let R=n.get(w[J]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,V.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.TEXTURE_2D,R,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&l){let w=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=j,this.useMultisampledRTT=ht,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function am(r,t){return{convert:function(e,n=yi){let i,s=Fe.getTransfer(n);if(e===ti)return r.UNSIGNED_BYTE;if(e===Qo)return r.UNSIGNED_SHORT_4_4_4_4;if(e===tl)return r.UNSIGNED_SHORT_5_5_5_1;if(e===Nc)return r.UNSIGNED_INT_5_9_9_9_REV;if(e===Uc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(e===Lc)return r.BYTE;if(e===Dc)return r.SHORT;if(e===Rs)return r.UNSIGNED_SHORT;if(e===$o)return r.INT;if(e===Qi)return r.UNSIGNED_INT;if(e===oi)return r.FLOAT;if(e===Ui)return r.HALF_FLOAT;if(e===nu)return r.ALPHA;if(e===iu)return r.RGB;if(e===vi)return r.RGBA;if(e===yr)return r.DEPTH_COMPONENT;if(e===zr)return r.DEPTH_STENCIL;if(e===el)return r.RED;if(e===nl)return r.RED_INTEGER;if(e===Ps)return r.RG;if(e===Fc)return r.RG_INTEGER;if(e===Oc)return r.RGBA_INTEGER;if(e===il||e===rl||e===sl||e===al)if(s===He){if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(e===il)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===rl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===sl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===al)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=t.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(e===il)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===rl)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===sl)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===al)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===Bc||e===zc||e===kc||e===Hc){if(i=t.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(e===Bc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===zc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===kc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Hc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===Gc||e===Vc||e===Wc||e===Xc||e===jc||e===Yc||e===qc){if(i=t.get("WEBGL_compressed_texture_etc"),i===null)return null;if(e===Gc||e===Vc)return s===He?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(e===Wc)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(e===Xc)return i.COMPRESSED_R11_EAC;if(e===jc)return i.COMPRESSED_SIGNED_R11_EAC;if(e===Yc)return i.COMPRESSED_RG11_EAC;if(e===qc)return i.COMPRESSED_SIGNED_RG11_EAC}if(e===Zc||e===Jc||e===Kc||e===$c||e===Qc||e===th||e===eh||e===nh||e===ih||e===rh||e===sh||e===ah||e===oh||e===lh){if(i=t.get("WEBGL_compressed_texture_astc"),i===null)return null;if(e===Zc)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Jc)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Kc)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===$c)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Qc)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===th)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===eh)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===nh)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===ih)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===rh)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===sh)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===ah)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===oh)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===lh)return s===He?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===ch||e===hh||e===uh){if(i=t.get("EXT_texture_compression_bptc"),i===null)return null;if(e===ch)return s===He?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===hh)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===uh)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===dh||e===ph||e===fh||e===mh){if(i=t.get("EXT_texture_compression_rgtc"),i===null)return null;if(e===dh)return i.COMPRESSED_RED_RGTC1_EXT;if(e===ph)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===fh)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===mh)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===Cs?r.UNSIGNED_INT_24_8:r[e]!==void 0?r[e]:null}}}var Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends Ci{constructor(t,e){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null,p=typeof XRWebGLBinding<"u",v=new Uh,m={},g=e.getContextAttributes(),y=null,b=null,M=[],E=[],I=new Ut,L=null,A=new En;A.viewport=new Ke;let k=new En;k.viewport=new Ke;let N=[A,k],P=new jo,D=null,H=null;function G(Z){let Q=E.indexOf(Z.inputSource);if(Q===-1)return;let ht=M[Q];ht!==void 0&&(ht.update(Z.inputSource,Z.frame,c||a),ht.dispatchEvent({type:Z.type,data:Z.inputSource}))}function K(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",T);for(let Z=0;Z<M.length;Z++){let Q=E[Z];Q!==null&&(E[Z]=null,M[Z].disconnect(Q))}D=null,H=null,v.reset();for(let Z in m)delete m[Z];t.setRenderTarget(y),f=null,d=null,u=null,i=null,b=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}function T(Z){for(let Q=0;Q<Z.removed.length;Q++){let ht=Z.removed[Q],ct=E.indexOf(ht);ct>=0&&(E[ct]=null,M[ct].disconnect(ht))}for(let Q=0;Q<Z.added.length;Q++){let ht=Z.added[Q],ct=E.indexOf(ht);if(ct===-1){for(let x=0;x<M.length;x++){if(x>=E.length){E.push(ht),ct=x;break}if(E[x]===null){E[x]=ht,ct=x;break}}if(ct===-1)break}let ut=M[ct];ut&&ut.connect(ht)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=M[Z];return Q===void 0&&(Q=new fs,M[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=M[Z];return Q===void 0&&(Q=new fs,M[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=M[Z];return Q===void 0&&(Q=new fs,M[Z]=Q),Q.getHandSpace()},this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",K),i.addEventListener("inputsourceschange",T),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(I),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ht=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=g.stencil?zr:yr,ht=g.stencil?Cs:Qi);let ut={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ut),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Zn(d.textureWidth,d.textureHeight,{format:vi,type:ti,depthTexture:new pr(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Zn(f.framebufferWidth,f.framebufferHeight,{format:vi,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),$.setContext(i),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let j=new O,lt=new O;function nt(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let Q=Z.near,ht=Z.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(ht=v.depthFar)),P.near=k.near=A.near=Q,P.far=k.far=A.far=ht,D===P.near&&H===P.far||(i.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,H=P.far),P.layers.mask=6|Z.layers.mask,A.layers.mask=-5&P.layers.mask,k.layers.mask=-3&P.layers.mask;let ct=Z.parent,ut=P.cameras;nt(P,ct);for(let x=0;x<ut.length;x++)nt(ut[x],ct);ut.length===2?(function(x,w,U){j.setFromMatrixPosition(w.matrixWorld),lt.setFromMatrixPosition(U.matrixWorld);let B=j.distanceTo(lt),S=w.projectionMatrix.elements,C=U.projectionMatrix.elements,V=S[14]/(S[10]-1),z=S[14]/(S[10]+1),st=(S[9]+1)/S[5],J=(S[9]-1)/S[5],R=(S[8]-1)/S[0],rt=(C[8]+1)/C[0],q=V*R,tt=V*rt,it=B/(-R+rt),dt=it*-R;if(w.matrixWorld.decompose(x.position,x.quaternion,x.scale),x.translateX(dt),x.translateZ(it),x.matrixWorld.compose(x.position,x.quaternion,x.scale),x.matrixWorldInverse.copy(x.matrixWorld).invert(),S[10]===-1)x.projectionMatrix.copy(w.projectionMatrix),x.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let Tt=V+it,xt=z+it,It=q-dt,kt=tt+(B-dt),bt=st*z/xt*Tt,Gt=J*z/xt*Tt;x.projectionMatrix.makePerspective(It,kt,bt,Gt,Tt,xt),x.projectionMatrixInverse.copy(x.projectionMatrix).invert()}})(P,A,k):P.projectionMatrix.copy(A.projectionMatrix),(function(x,w,U){U===null?x.matrix.copy(w.matrixWorld):(x.matrix.copy(U.matrixWorld),x.matrix.invert(),x.matrix.multiply(w.matrixWorld)),x.matrix.decompose(x.position,x.quaternion,x.scale),x.updateMatrixWorld(!0),x.projectionMatrix.copy(w.projectionMatrix),x.projectionMatrixInverse.copy(w.projectionMatrixInverse),x.isPerspectiveCamera&&(x.fov=2*us*Math.atan(1/x.projectionMatrix.elements[5]),x.zoom=1)})(Z,P,ct)},this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(P)},this.getCameraTexture=function(Z){return m[Z]};let Y=null,$=new Wu;$.setAnimationLoop(function(Z,Q){if(h=Q.getViewerPose(c||a),_=Q,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let ct=!1;ht.length!==P.cameras.length&&(P.cameras.length=0,ct=!0);for(let x=0;x<ht.length;x++){let w=ht[x],U=null;if(f!==null)U=f.getViewport(w);else{let S=u.getViewSubImage(d,w);U=S.viewport,x===0&&(t.setRenderTargetTextures(b,S.colorTexture,S.depthStencilTexture),t.setRenderTarget(b))}let B=N[x];B===void 0&&(B=new En,B.layers.enable(x),B.viewport=new Ke,N[x]=B),B.matrix.fromArray(w.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(w.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(U.x,U.y,U.width,U.height),x===0&&(P.matrix.copy(B.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ct===!0&&P.cameras.push(B)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){u=n.getBinding();let x=u.getDepthInformation(ht[0]);x&&x.isValid&&x.texture&&v.init(x,i.renderState)}if(ut&&ut.includes("camera-access")&&p){t.state.unbindTexture(),u=n.getBinding();for(let x=0;x<ht.length;x++){let w=ht[x].camera;if(w){let U=m[w];U||(U=new ha,m[w]=U);let B=u.getCameraImage(w);U.sourceTexture=B}}}}for(let ht=0;ht<M.length;ht++){let ct=E[ht],ut=M[ht];ct!==null&&ut!==void 0&&ut.update(ct,Q,c||a)}Y&&Y(Z,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),_=null}),this.setAnimationLoop=function(Z){Y=Z},this.dispose=function(){}}},Vr=new Wn,om=new Ae;function lm(r,t){function e(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,e(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,e(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,e(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Un&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,e(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Un&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,e(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,e(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,Vr.copy(l),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),i.envMapRotation.value.setFromMatrix4(om.makeRotationFromEuler(Vr)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,yh(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial?n(i,s):s.isMeshLambertMaterial?(n(i,s),s.envMap&&(i.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s),s.envMap&&(i.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Un&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function cm(r,t,e,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,f,_){let p=u.value,v=d+"_"+f;if(_[v]===void 0)return _[v]=typeof p=="number"||typeof p=="boolean"?p:p.clone(),!0;{let m=_[v];if(typeof p=="number"||typeof p=="boolean"){if(m!==p)return _[v]=p,!0}else if(m.equals(p)===!1)return m.copy(p),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ge("WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=a.indexOf(d.__bindingPointIndex);a.splice(f,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let f=d.program;n.uniformBlockBinding(u,f)},update:function(u,d){let f=i[u.id];f===void 0&&((function(v){let m=v.uniforms,g=0,y=16;for(let M=0,E=m.length;M<E;M++){let I=Array.isArray(m[M])?m[M]:[m[M]];for(let L=0,A=I.length;L<A;L++){let k=I[L],N=Array.isArray(k.value)?k.value:[k.value];for(let P=0,D=N.length;P<D;P++){let H=c(N[P]),G=g%y,K=G%H.boundary,T=G+K;g+=K,T!==0&&y-T<H.storage&&(g+=y-T),k.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=g,g+=H.storage}}}let b=g%y;b>0&&(g+=y-b),v.__size=g,v.__cache={}})(u),f=(function(v){let m=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return me("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=m;let g=r.createBuffer(),y=v.__size,b=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,y,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,m,g),g})(u),i[u.id]=f,u.addEventListener("dispose",h));let _=d.program;n.updateUBOMapping(u,_);let p=t.render.frame;s[u.id]!==p&&((function(v){let m=i[v.id],g=v.uniforms,y=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,m);for(let b=0,M=g.length;b<M;b++){let E=Array.isArray(g[b])?g[b]:[g[b]];for(let I=0,L=E.length;I<L;I++){let A=E[I];if(l(A,b,I,y)===!0){let k=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],P=0;for(let D=0;D<N.length;D++){let H=N[D],G=c(H);typeof H=="number"||typeof H=="boolean"?(A.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,k+P,A.__data)):H.isMatrix3?(A.__data[0]=H.elements[0],A.__data[1]=H.elements[1],A.__data[2]=H.elements[2],A.__data[3]=0,A.__data[4]=H.elements[3],A.__data[5]=H.elements[4],A.__data[6]=H.elements[5],A.__data[7]=0,A.__data[8]=H.elements[6],A.__data[9]=H.elements[7],A.__data[10]=H.elements[8],A.__data[11]=0):(H.toArray(A.__data,P),P+=G.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,k,A.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=p)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var hm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null,pl=class{constructor(t={}){let{canvas:e=du(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ti}=t,_;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let p=f,v=new Set([Oc,Fc,nl]),m=new Set([ti,Qi,Rs,Cs,Qo,tl]),g=new Uint32Array(4),y=new Int32Array(4),b=null,M=null,E=[],I=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,k=!1;this._outputColorSpace=sn;let N=0,P=0,D=null,H=-1,G=null,K=new Ke,T=new Ke,j=null,lt=new ue(0),nt=0,Y=e.width,$=e.height,Z=1,Q=null,ht=null,ct=new Ke(0,0,Y,$),ut=new Ke(0,0,Y,$),x=!1,w=new dr,U=!1,B=!1,S=new Ae,C=new O,V=new Ke,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function J(){return D===null?Z:1}let R,rt,q,tt,it,dt,Tt,xt,It,kt,bt,Gt,Bt,$t,Rt,Kt,jt,Lt,ft,Mt,Dt,Vt,ee,X=n;function fe(W,_t){return e.getContext(W,_t)}try{let W={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",at,!1),X===null){let _t="webgl2";if(X=fe(_t,W),X===null)throw fe(_t)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(W){throw me("WebGLRenderer: "+W.message),W}function De(){R=new Fp(X),R.init(),Dt=new am(X,R),rt=new Lp(X,R,t,Dt),q=new rm(X,R),rt.reversedDepthBuffer&&d&&q.buffers.depth.setReversed(!0),tt=new zp(X),it=new Yf,dt=new sm(X,R,q,it,rt,Dt,tt),Tt=new Up(A),xt=new Ap(X),Vt=new Pp(X,xt),It=new Op(X,xt,tt,Vt),kt=new Hp(X,It,xt,Vt,tt),Lt=new kp(X,rt,dt),Rt=new Dp(it),bt=new jf(A,Tt,R,rt,Vt,Rt),Gt=new lm(A,it),Bt=new Zf,$t=new tm(R),jt=new Cp(A,Tt,q,kt,_,l),Kt=new im(A,kt,rt),ee=new cm(X,tt,rt,q),ft=new Ip(X,R,tt),Mt=new Bp(X,R,tt),tt.programs=bt.programs,A.capabilities=rt,A.extensions=R,A.properties=it,A.renderLists=Bt,A.shadowMap=Kt,A.state=q,A.info=tt}De(),p!==ti&&(L=new Vp(p,e.width,e.height,i,s));let ce=new Fh(A,X);function mt(W){W.preventDefault(),_h("WebGLRenderer: Context Lost."),k=!0}function yt(){_h("WebGLRenderer: Context Restored."),k=!1;let W=tt.autoReset,_t=Kt.enabled,F=Kt.autoUpdate,et=Kt.needsUpdate,pt=Kt.type;De(),tt.autoReset=W,Kt.enabled=_t,Kt.autoUpdate=F,Kt.needsUpdate=et,Kt.type=pt}function at(W){me("WebGLRenderer: A WebGL context could not be created. Reason: ",W.statusMessage)}function Ct(W){let _t=W.target;_t.removeEventListener("dispose",Ct),(function(F){(function(et){let pt=it.get(et).programs;pt!==void 0&&(pt.forEach(function(Pt){bt.releaseProgram(Pt)}),et.isShaderMaterial&&bt.releaseShaderCache(et))})(F),it.remove(F)})(_t)}function Wt(W,_t,F){W.transparent===!0&&W.side===_e&&W.forceSinglePass===!1?(W.side=Un,W.needsUpdate=!0,gn(W,_t,F),W.side=Es,W.needsUpdate=!0,gn(W,_t,F),W.side=_e):gn(W,_t,F)}this.xr=ce,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let W=R.get("WEBGL_lose_context");W&&W.loseContext()},this.forceContextRestore=function(){let W=R.get("WEBGL_lose_context");W&&W.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(W){W!==void 0&&(Z=W,this.setSize(Y,$,!1))},this.getSize=function(W){return W.set(Y,$)},this.setSize=function(W,_t,F=!0){ce.isPresenting?ge("WebGLRenderer: Can't change size while VR device is presenting."):(Y=W,$=_t,e.width=Math.floor(W*Z),e.height=Math.floor(_t*Z),F===!0&&(e.style.width=W+"px",e.style.height=_t+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,W,_t))},this.getDrawingBufferSize=function(W){return W.set(Y*Z,$*Z).floor()},this.setDrawingBufferSize=function(W,_t,F){Y=W,$=_t,Z=F,e.width=Math.floor(W*F),e.height=Math.floor(_t*F),this.setViewport(0,0,W,_t)},this.setEffects=function(W){if(p!==ti){if(W){for(let _t=0;_t<W.length;_t++)if(W[_t].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(W||[])}else console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(W){return W.copy(K)},this.getViewport=function(W){return W.copy(ct)},this.setViewport=function(W,_t,F,et){W.isVector4?ct.set(W.x,W.y,W.z,W.w):ct.set(W,_t,F,et),q.viewport(K.copy(ct).multiplyScalar(Z).round())},this.getScissor=function(W){return W.copy(ut)},this.setScissor=function(W,_t,F,et){W.isVector4?ut.set(W.x,W.y,W.z,W.w):ut.set(W,_t,F,et),q.scissor(T.copy(ut).multiplyScalar(Z).round())},this.getScissorTest=function(){return x},this.setScissorTest=function(W){q.setScissorTest(x=W)},this.setOpaqueSort=function(W){Q=W},this.setTransparentSort=function(W){ht=W},this.getClearColor=function(W){return W.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(W=!0,_t=!0,F=!0){let et=0;if(W){let pt=!1;if(D!==null){let Pt=D.texture.format;pt=v.has(Pt)}if(pt){let Pt=D.texture.type,zt=m.has(Pt),gt=jt.getClearColor(),Nt=jt.getClearAlpha(),qt=gt.r,ne=gt.g,Qt=gt.b;zt?(g[0]=qt,g[1]=ne,g[2]=Qt,g[3]=Nt,X.clearBufferuiv(X.COLOR,0,g)):(y[0]=qt,y[1]=ne,y[2]=Qt,y[3]=Nt,X.clearBufferiv(X.COLOR,0,y))}else et|=X.COLOR_BUFFER_BIT}_t&&(et|=X.DEPTH_BUFFER_BIT),F&&(et|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&X.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),jt.dispose(),Bt.dispose(),$t.dispose(),it.dispose(),Tt.dispose(),kt.dispose(),Vt.dispose(),ee.dispose(),bt.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ae),ce.removeEventListener("sessionend",re),de.stop()},this.renderBufferDirect=function(W,_t,F,et,pt,Pt){_t===null&&(_t=z);let zt=pt.isMesh&&pt.matrixWorld.determinant()<0,gt=(function(Ue,nn,Tn,Me,we){nn.isScene!==!0&&(nn=z),dt.resetTextureUnits();let hi=nn.fog,Sl=Me.isMeshStandardMaterial||Me.isMeshLambertMaterial||Me.isMeshPhongMaterial?nn.environment:null,Fa=D===null?A.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ir,Gs=Me.isMeshStandardMaterial||Me.isMeshLambertMaterial&&!Me.envMap||Me.isMeshPhongMaterial&&!Me.envMap,bi=Tt.get(Me.envMap||Sl,Gs),jr=Me.vertexColors===!0&&!!Tn.attributes.color&&Tn.attributes.color.itemSize===4,Hi=!!Tn.attributes.tangent&&(!!Me.normalMap||Me.anisotropy>0),Tl=!!Tn.morphAttributes.position,Yr=!!Tn.morphAttributes.normal,Gd=!!Tn.morphAttributes.color,Jh=_i;Me.toneMapped&&(D!==null&&D.isXRRenderTarget!==!0||(Jh=A.toneMapping));let Kh=Tn.morphAttributes.position||Tn.morphAttributes.normal||Tn.morphAttributes.color,Vd=Kh!==void 0?Kh.length:0,Ne=it.get(Me),Tr=M.state.lights;if(U===!0&&(B===!0||Ue!==G)){let ni=Ue===G&&Me.id===H;Rt.setState(Me,Ue,ni)}let ui=!1;Me.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Tr.state.version||Ne.outputColorSpace!==Fa||we.isBatchedMesh&&Ne.batching===!1?ui=!0:we.isBatchedMesh||Ne.batching!==!0?we.isBatchedMesh&&Ne.batchingColor===!0&&we.colorTexture===null||we.isBatchedMesh&&Ne.batchingColor===!1&&we.colorTexture!==null||we.isInstancedMesh&&Ne.instancing===!1?ui=!0:we.isInstancedMesh||Ne.instancing!==!0?we.isSkinnedMesh&&Ne.skinning===!1?ui=!0:we.isSkinnedMesh||Ne.skinning!==!0?we.isInstancedMesh&&Ne.instancingColor===!0&&we.instanceColor===null||we.isInstancedMesh&&Ne.instancingColor===!1&&we.instanceColor!==null||we.isInstancedMesh&&Ne.instancingMorph===!0&&we.morphTexture===null||we.isInstancedMesh&&Ne.instancingMorph===!1&&we.morphTexture!==null||Ne.envMap!==bi||Me.fog===!0&&Ne.fog!==hi?ui=!0:Ne.numClippingPlanes===void 0||Ne.numClippingPlanes===Rt.numPlanes&&Ne.numIntersection===Rt.numIntersection?(Ne.vertexAlphas!==jr||Ne.vertexTangents!==Hi||Ne.morphTargets!==Tl||Ne.morphNormals!==Yr||Ne.morphColors!==Gd||Ne.toneMapping!==Jh||Ne.morphTargetsCount!==Vd)&&(ui=!0):ui=!0:ui=!0:ui=!0:ui=!0:(ui=!0,Ne.__version=Me.version);let Er=Ne.currentProgram;ui===!0&&(Er=gn(Me,nn,we));let $h=!1,Vs=!1,El=!1,rn=Er.getUniforms(),nr=Ne.uniforms;if(q.useProgram(Er.program)&&($h=!0,Vs=!0,El=!0),Me.id!==H&&(H=Me.id,Vs=!0),$h||G!==Ue){q.buffers.depth.getReversed()&&Ue.reversedDepth!==!0&&(Ue._reversedDepth=!0,Ue.updateProjectionMatrix()),rn.setValue(X,"projectionMatrix",Ue.projectionMatrix),rn.setValue(X,"viewMatrix",Ue.matrixWorldInverse);let ni=rn.map.cameraPosition;ni!==void 0&&ni.setValue(X,C.setFromMatrixPosition(Ue.matrixWorld)),rt.logarithmicDepthBuffer&&rn.setValue(X,"logDepthBufFC",2/(Math.log(Ue.far+1)/Math.LN2)),(Me.isMeshPhongMaterial||Me.isMeshToonMaterial||Me.isMeshLambertMaterial||Me.isMeshBasicMaterial||Me.isMeshStandardMaterial||Me.isShaderMaterial)&&rn.setValue(X,"isOrthographic",Ue.isOrthographicCamera===!0),G!==Ue&&(G=Ue,Vs=!0,El=!0)}if(Ne.needsLights&&(Tr.state.directionalShadowMap.length>0&&rn.setValue(X,"directionalShadowMap",Tr.state.directionalShadowMap,dt),Tr.state.spotShadowMap.length>0&&rn.setValue(X,"spotShadowMap",Tr.state.spotShadowMap,dt),Tr.state.pointShadowMap.length>0&&rn.setValue(X,"pointShadowMap",Tr.state.pointShadowMap,dt)),we.isSkinnedMesh){rn.setOptional(X,we,"bindMatrix"),rn.setOptional(X,we,"bindMatrixInverse");let ni=we.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),rn.setValue(X,"boneTexture",ni.boneTexture,dt))}we.isBatchedMesh&&(rn.setOptional(X,we,"batchingTexture"),rn.setValue(X,"batchingTexture",we._matricesTexture,dt),rn.setOptional(X,we,"batchingIdTexture"),rn.setValue(X,"batchingIdTexture",we._indirectTexture,dt),rn.setOptional(X,we,"batchingColorTexture"),we._colorsTexture!==null&&rn.setValue(X,"batchingColorTexture",we._colorsTexture,dt));let wl=Tn.morphAttributes;wl.position===void 0&&wl.normal===void 0&&wl.color===void 0||Lt.update(we,Tn,Er),(Vs||Ne.receiveShadow!==we.receiveShadow)&&(Ne.receiveShadow=we.receiveShadow,rn.setValue(X,"receiveShadow",we.receiveShadow)),(Me.isMeshStandardMaterial||Me.isMeshLambertMaterial||Me.isMeshPhongMaterial)&&Me.envMap===null&&nn.environment!==null&&(nr.envMapIntensity.value=nn.environmentIntensity),nr.dfgLUT!==void 0&&(nr.dfgLUT.value=(Fi===null&&(Fi=new oa(hm,16,16,Ps,Ui),Fi.name="DFG_LUT",Fi.minFilter=Mn,Fi.magFilter=Mn,Fi.wrapS=Ri,Fi.wrapT=Ri,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi)),Vs&&(rn.setValue(X,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&(di=El,(Si=nr).ambientLightColor.needsUpdate=di,Si.lightProbe.needsUpdate=di,Si.directionalLights.needsUpdate=di,Si.directionalLightShadows.needsUpdate=di,Si.pointLights.needsUpdate=di,Si.pointLightShadows.needsUpdate=di,Si.spotLights.needsUpdate=di,Si.spotLightShadows.needsUpdate=di,Si.rectAreaLights.needsUpdate=di,Si.hemisphereLights.needsUpdate=di),hi&&Me.fog===!0&&Gt.refreshFogUniforms(nr,hi),Gt.refreshMaterialUniforms(nr,Me,Z,$,M.state.transmissionRenderTarget[Ue.id]),Ls.upload(X,hn(Ne),nr,dt));var Si,di;if(Me.isShaderMaterial&&Me.uniformsNeedUpdate===!0&&(Ls.upload(X,hn(Ne),nr,dt),Me.uniformsNeedUpdate=!1),Me.isSpriteMaterial&&rn.setValue(X,"center",we.center),rn.setValue(X,"modelViewMatrix",we.modelViewMatrix),rn.setValue(X,"normalMatrix",we.normalMatrix),rn.setValue(X,"modelMatrix",we.matrixWorld),Me.isShaderMaterial||Me.isRawShaderMaterial){let ni=Me.uniformsGroups;for(let Al=0,Wd=ni.length;Al<Wd;Al++){let Qh=ni[Al];ee.update(Qh,Er),ee.bind(Qh,Er)}}return Er})(W,_t,F,et,pt);q.setMaterial(et,zt);let Nt=F.index,qt=1;if(et.wireframe===!0){if(Nt=It.getWireframeAttribute(F),Nt===void 0)return;qt=2}let ne=F.drawRange,Qt=F.attributes.position,Xt=ne.start*qt,Te=(ne.start+ne.count)*qt;Pt!==null&&(Xt=Math.max(Xt,Pt.start*qt),Te=Math.min(Te,(Pt.start+Pt.count)*qt)),Nt!==null?(Xt=Math.max(Xt,0),Te=Math.min(Te,Nt.count)):Qt!=null&&(Xt=Math.max(Xt,0),Te=Math.min(Te,Qt.count));let ze=Te-Xt;if(ze<0||ze===1/0)return;let un;Vt.setup(pt,et,gt,F,Nt);let Qe=ft;if(Nt!==null&&(un=xt.get(Nt),Qe=Mt,Qe.setIndex(un)),pt.isMesh)et.wireframe===!0?(q.setLineWidth(et.wireframeLinewidth*J()),Qe.setMode(X.LINES)):Qe.setMode(X.TRIANGLES);else if(pt.isLine){let Ue=et.linewidth;Ue===void 0&&(Ue=1),q.setLineWidth(Ue*J()),pt.isLineSegments?Qe.setMode(X.LINES):pt.isLineLoop?Qe.setMode(X.LINE_LOOP):Qe.setMode(X.LINE_STRIP)}else pt.isPoints?Qe.setMode(X.POINTS):pt.isSprite&&Qe.setMode(X.TRIANGLES);if(pt.isBatchedMesh)if(pt._multiDrawInstances!==null)ia("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount,pt._multiDrawInstances);else if(R.get("WEBGL_multi_draw"))Qe.renderMultiDraw(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount);else{let Ue=pt._multiDrawStarts,nn=pt._multiDrawCounts,Tn=pt._multiDrawCount,Me=Nt?xt.get(Nt).bytesPerElement:1,we=it.get(et).currentProgram.getUniforms();for(let hi=0;hi<Tn;hi++)we.setValue(X,"_gl_DrawID",hi),Qe.render(Ue[hi]/Me,nn[hi])}else if(pt.isInstancedMesh)Qe.renderInstances(Xt,ze,pt.count);else if(F.isInstancedBufferGeometry){let Ue=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,nn=Math.min(F.instanceCount,Ue);Qe.renderInstances(Xt,ze,nn)}else Qe.render(Xt,ze)},this.compile=function(W,_t,F=null){F===null&&(F=W),M=$t.get(F),M.init(_t),I.push(M),F.traverseVisible(function(pt){pt.isLight&&pt.layers.test(_t.layers)&&(M.pushLight(pt),pt.castShadow&&M.pushShadow(pt))}),W!==F&&W.traverseVisible(function(pt){pt.isLight&&pt.layers.test(_t.layers)&&(M.pushLight(pt),pt.castShadow&&M.pushShadow(pt))}),M.setupLights();let et=new Set;return W.traverse(function(pt){if(!(pt.isMesh||pt.isPoints||pt.isLine||pt.isSprite))return;let Pt=pt.material;if(Pt)if(Array.isArray(Pt))for(let zt=0;zt<Pt.length;zt++){let gt=Pt[zt];Wt(gt,F,pt),et.add(gt)}else Wt(Pt,F,pt),et.add(Pt)}),M=I.pop(),et},this.compileAsync=function(W,_t,F=null){let et=this.compile(W,_t,F);return new Promise(pt=>{function Pt(){et.forEach(function(zt){it.get(zt).currentProgram.isReady()&&et.delete(zt)}),et.size!==0?setTimeout(Pt,10):pt(W)}R.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Ft=null;function ae(){de.stop()}function re(){de.start()}let de=new Wu;function Pe(W,_t,F,et){if(W.visible===!1)return;if(W.layers.test(_t.layers)){if(W.isGroup)F=W.renderOrder;else if(W.isLOD)W.autoUpdate===!0&&W.update(_t);else if(W.isLight)M.pushLight(W),W.castShadow&&M.pushShadow(W);else if(W.isSprite){if(!W.frustumCulled||w.intersectsSprite(W)){et&&V.setFromMatrixPosition(W.matrixWorld).applyMatrix4(S);let Pt=kt.update(W),zt=W.material;zt.visible&&b.push(W,Pt,zt,F,V.z,null)}}else if((W.isMesh||W.isLine||W.isPoints)&&(!W.frustumCulled||w.intersectsObject(W))){let Pt=kt.update(W),zt=W.material;if(et&&(W.boundingSphere!==void 0?(W.boundingSphere===null&&W.computeBoundingSphere(),V.copy(W.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),V.copy(Pt.boundingSphere.center)),V.applyMatrix4(W.matrixWorld).applyMatrix4(S)),Array.isArray(zt)){let gt=Pt.groups;for(let Nt=0,qt=gt.length;Nt<qt;Nt++){let ne=gt[Nt],Qt=zt[ne.materialIndex];Qt&&Qt.visible&&b.push(W,Pt,Qt,F,V.z,ne)}}else zt.visible&&b.push(W,Pt,zt,F,V.z,null)}}let pt=W.children;for(let Pt=0,zt=pt.length;Pt<zt;Pt++)Pe(pt[Pt],_t,F,et)}function We(W,_t,F,et){let{opaque:pt,transmissive:Pt,transparent:zt}=W;M.setupLightsView(F),U===!0&&Rt.setGlobalState(A.clippingPlanes,F),et&&q.viewport(K.copy(et)),pt.length>0&&Rn(pt,_t,F),Pt.length>0&&Rn(Pt,_t,F),zt.length>0&&Rn(zt,_t,F),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function en(W,_t,F,et){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[et.id]===void 0){let Qt=R.has("EXT_color_buffer_half_float")||R.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[et.id]=new Zn(1,1,{generateMipmaps:!0,type:Qt?Ui:ti,minFilter:Br,samples:Math.max(4,rt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let pt=M.state.transmissionRenderTarget[et.id],Pt=et.viewport||K;pt.setSize(Pt.z*A.transmissionResolutionScale,Pt.w*A.transmissionResolutionScale);let zt=A.getRenderTarget(),gt=A.getActiveCubeFace(),Nt=A.getActiveMipmapLevel();A.setRenderTarget(pt),A.getClearColor(lt),nt=A.getClearAlpha(),nt<1&&A.setClearColor(16777215,.5),A.clear(),st&&jt.render(F);let qt=A.toneMapping;A.toneMapping=_i;let ne=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),M.setupLightsView(et),U===!0&&Rt.setGlobalState(A.clippingPlanes,et),Rn(W,F,et),dt.updateMultisampleRenderTarget(pt),dt.updateRenderTargetMipmap(pt),R.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Xt=0,Te=_t.length;Xt<Te;Xt++){let ze=_t[Xt],{object:un,geometry:Qe,material:Ue,group:nn}=ze;if(Ue.side===_e&&un.layers.test(et.layers)){let Tn=Ue.side;Ue.side=Un,Ue.needsUpdate=!0,zn(un,F,et,Qe,Ue,nn),Ue.side=Tn,Ue.needsUpdate=!0,Qt=!0}}Qt===!0&&(dt.updateMultisampleRenderTarget(pt),dt.updateRenderTargetMipmap(pt))}A.setRenderTarget(zt,gt,Nt),A.setClearColor(lt,nt),ne!==void 0&&(et.viewport=ne),A.toneMapping=qt}function Rn(W,_t,F){let et=_t.isScene===!0?_t.overrideMaterial:null;for(let pt=0,Pt=W.length;pt<Pt;pt++){let zt=W[pt],{object:gt,geometry:Nt,group:qt}=zt,ne=zt.material;ne.allowOverride===!0&&et!==null&&(ne=et),gt.layers.test(F.layers)&&zn(gt,_t,F,Nt,ne,qt)}}function zn(W,_t,F,et,pt,Pt){W.onBeforeRender(A,_t,F,et,pt,Pt),W.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,W.matrixWorld),W.normalMatrix.getNormalMatrix(W.modelViewMatrix),pt.onBeforeRender(A,_t,F,et,W,Pt),pt.transparent===!0&&pt.side===_e&&pt.forceSinglePass===!1?(pt.side=Un,pt.needsUpdate=!0,A.renderBufferDirect(F,_t,et,pt,W,Pt),pt.side=Es,pt.needsUpdate=!0,A.renderBufferDirect(F,_t,et,pt,W,Pt),pt.side=_e):A.renderBufferDirect(F,_t,et,pt,W,Pt),W.onAfterRender(A,_t,F,et,pt,Pt)}function gn(W,_t,F){_t.isScene!==!0&&(_t=z);let et=it.get(W),pt=M.state.lights,Pt=M.state.shadowsArray,zt=pt.state.version,gt=bt.getParameters(W,pt.state,Pt,_t,F),Nt=bt.getProgramCacheKey(gt),qt=et.programs;et.environment=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?_t.environment:null,et.fog=_t.fog;let ne=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap;et.envMap=Tt.get(W.envMap||et.environment,ne),et.envMapRotation=et.environment!==null&&W.envMap===null?_t.environmentRotation:W.envMapRotation,qt===void 0&&(W.addEventListener("dispose",Ct),qt=new Map,et.programs=qt);let Qt=qt.get(Nt);if(Qt!==void 0){if(et.currentProgram===Qt&&et.lightsStateVersion===zt)return Ze(W,gt),Qt}else gt.uniforms=bt.getUniforms(W),W.onBeforeCompile(gt,A),Qt=bt.acquireProgram(gt,Nt),qt.set(Nt,Qt),et.uniforms=gt.uniforms;let Xt=et.uniforms;return(W.isShaderMaterial||W.isRawShaderMaterial)&&W.clipping!==!0||(Xt.clippingPlanes=Rt.uniform),Ze(W,gt),et.needsLights=(function(Te){return Te.isMeshLambertMaterial||Te.isMeshToonMaterial||Te.isMeshPhongMaterial||Te.isMeshStandardMaterial||Te.isShadowMaterial||Te.isShaderMaterial&&Te.lights===!0})(W),et.lightsStateVersion=zt,et.needsLights&&(Xt.ambientLightColor.value=pt.state.ambient,Xt.lightProbe.value=pt.state.probe,Xt.directionalLights.value=pt.state.directional,Xt.directionalLightShadows.value=pt.state.directionalShadow,Xt.spotLights.value=pt.state.spot,Xt.spotLightShadows.value=pt.state.spotShadow,Xt.rectAreaLights.value=pt.state.rectArea,Xt.ltc_1.value=pt.state.rectAreaLTC1,Xt.ltc_2.value=pt.state.rectAreaLTC2,Xt.pointLights.value=pt.state.point,Xt.pointLightShadows.value=pt.state.pointShadow,Xt.hemisphereLights.value=pt.state.hemi,Xt.directionalShadowMatrix.value=pt.state.directionalShadowMatrix,Xt.spotLightMatrix.value=pt.state.spotLightMatrix,Xt.spotLightMap.value=pt.state.spotLightMap,Xt.pointShadowMatrix.value=pt.state.pointShadowMatrix),et.currentProgram=Qt,et.uniformsList=null,Qt}function hn(W){if(W.uniformsList===null){let _t=W.currentProgram.getUniforms();W.uniformsList=Ls.seqWithValue(_t.seq,W.uniforms)}return W.uniformsList}function Ze(W,_t){let F=it.get(W);F.outputColorSpace=_t.outputColorSpace,F.batching=_t.batching,F.batchingColor=_t.batchingColor,F.instancing=_t.instancing,F.instancingColor=_t.instancingColor,F.instancingMorph=_t.instancingMorph,F.skinning=_t.skinning,F.morphTargets=_t.morphTargets,F.morphNormals=_t.morphNormals,F.morphColors=_t.morphColors,F.morphTargetsCount=_t.morphTargetsCount,F.numClippingPlanes=_t.numClippingPlanes,F.numIntersection=_t.numClipIntersection,F.vertexAlphas=_t.vertexAlphas,F.vertexTangents=_t.vertexTangents,F.toneMapping=_t.toneMapping}de.setAnimationLoop(function(W){Ft&&Ft(W)}),typeof self<"u"&&de.setContext(self),this.setAnimationLoop=function(W){Ft=W,ce.setAnimationLoop(W),W===null?de.stop():de.start()},ce.addEventListener("sessionstart",ae),ce.addEventListener("sessionend",re),this.render=function(W,_t){if(_t!==void 0&&_t.isCamera!==!0)return void me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(k===!0)return;let F=ce.enabled===!0&&ce.isPresenting===!0,et=L!==null&&(D===null||F)&&L.begin(A,D);if(W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),_t.parent===null&&_t.matrixWorldAutoUpdate===!0&&_t.updateMatrixWorld(),ce.enabled!==!0||ce.isPresenting!==!0||L!==null&&L.isCompositing()!==!1||(ce.cameraAutoUpdate===!0&&ce.updateCamera(_t),_t=ce.getCamera()),W.isScene===!0&&W.onBeforeRender(A,W,_t,D),M=$t.get(W,I.length),M.init(_t),I.push(M),S.multiplyMatrices(_t.projectionMatrix,_t.matrixWorldInverse),w.setFromProjectionMatrix(S,Zi,_t.reversedDepth),B=this.localClippingEnabled,U=Rt.init(this.clippingPlanes,B),b=Bt.get(W,E.length),b.init(),E.push(b),ce.enabled===!0&&ce.isPresenting===!0){let Pt=A.xr.getDepthSensingMesh();Pt!==null&&Pe(Pt,_t,-1/0,A.sortObjects)}Pe(W,_t,0,A.sortObjects),b.finish(),A.sortObjects===!0&&b.sort(Q,ht),st=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,st&&jt.addToRenderList(b,W),this.info.render.frame++,U===!0&&Rt.beginShadows();let pt=M.state.shadowsArray;if(Kt.render(pt,W,_t),U===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(et&&L.hasRenderPass())===!1){let Pt=b.opaque,zt=b.transmissive;if(M.setupLights(),_t.isArrayCamera){let gt=_t.cameras;if(zt.length>0)for(let Nt=0,qt=gt.length;Nt<qt;Nt++)en(Pt,zt,W,gt[Nt]);st&&jt.render(W);for(let Nt=0,qt=gt.length;Nt<qt;Nt++){let ne=gt[Nt];We(b,W,ne,ne.viewport)}}else zt.length>0&&en(Pt,zt,W,_t),st&&jt.render(W),We(b,W,_t)}D!==null&&P===0&&(dt.updateMultisampleRenderTarget(D),dt.updateRenderTargetMipmap(D)),et&&L.end(A),W.isScene===!0&&W.onAfterRender(A,W,_t),Vt.resetDefaultState(),H=-1,G=null,I.pop(),I.length>0?(M=I[I.length-1],U===!0&&Rt.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,E.pop(),b=E.length>0?E[E.length-1]:null},this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(W,_t,F){let et=it.get(W);et.__autoAllocateDepthBuffer=W.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),it.get(W.texture).__webglTexture=_t,it.get(W.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:F,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(W,_t){let F=it.get(W);F.__webglFramebuffer=_t,F.__useDefaultFramebuffer=_t===void 0};let Sn=X.createFramebuffer();this.setRenderTarget=function(W,_t=0,F=0){D=W,N=_t,P=F;let et=null,pt=!1,Pt=!1;if(W){let zt=it.get(W);if(zt.__useDefaultFramebuffer!==void 0)return q.bindFramebuffer(X.FRAMEBUFFER,zt.__webglFramebuffer),K.copy(W.viewport),T.copy(W.scissor),j=W.scissorTest,q.viewport(K),q.scissor(T),q.setScissorTest(j),void(H=-1);if(zt.__webglFramebuffer===void 0)dt.setupRenderTarget(W);else if(zt.__hasExternalTextures)dt.rebindTextures(W,it.get(W.texture).__webglTexture,it.get(W.depthTexture).__webglTexture);else if(W.depthBuffer){let qt=W.depthTexture;if(zt.__boundDepthTexture!==qt){if(qt!==null&&it.has(qt)&&(W.width!==qt.image.width||W.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(W)}}let gt=W.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(Pt=!0);let Nt=it.get(W).__webglFramebuffer;W.isWebGLCubeRenderTarget?(et=Array.isArray(Nt[_t])?Nt[_t][F]:Nt[_t],pt=!0):et=W.samples>0&&dt.useMultisampledRTT(W)===!1?it.get(W).__webglMultisampledFramebuffer:Array.isArray(Nt)?Nt[F]:Nt,K.copy(W.viewport),T.copy(W.scissor),j=W.scissorTest}else K.copy(ct).multiplyScalar(Z).floor(),T.copy(ut).multiplyScalar(Z).floor(),j=x;if(F!==0&&(et=Sn),q.bindFramebuffer(X.FRAMEBUFFER,et)&&q.drawBuffers(W,et),q.viewport(K),q.scissor(T),q.setScissorTest(j),pt){let zt=it.get(W.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt.__webglTexture,F)}else if(Pt){let zt=_t;for(let gt=0;gt<W.textures.length;gt++){let Nt=it.get(W.textures[gt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+gt,Nt.__webglTexture,F,zt)}}else if(W!==null&&F!==0){let zt=it.get(W.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,zt.__webglTexture,F)}H=-1},this.readRenderTargetPixels=function(W,_t,F,et,pt,Pt,zt,gt=0){if(!W||!W.isWebGLRenderTarget)return void me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=it.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&zt!==void 0&&(Nt=Nt[zt]),Nt){q.bindFramebuffer(X.FRAMEBUFFER,Nt);try{let qt=W.textures[gt],ne=qt.format,Qt=qt.type;if(W.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+gt),!rt.textureFormatReadable(ne))return void me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Qt))return void me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");_t>=0&&_t<=W.width-et&&F>=0&&F<=W.height-pt&&X.readPixels(_t,F,et,pt,Dt.convert(ne),Dt.convert(Qt),Pt)}finally{let qt=D!==null?it.get(D).__webglFramebuffer:null;q.bindFramebuffer(X.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(W,_t,F,et,pt,Pt,zt,gt=0){if(!W||!W.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=it.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&zt!==void 0&&(Nt=Nt[zt]),Nt){if(_t>=0&&_t<=W.width-et&&F>=0&&F<=W.height-pt){q.bindFramebuffer(X.FRAMEBUFFER,Nt);let qt=W.textures[gt],ne=qt.format,Qt=qt.type;if(W.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+gt),!rt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Xt),X.bufferData(X.PIXEL_PACK_BUFFER,Pt.byteLength,X.STREAM_READ),X.readPixels(_t,F,et,pt,Dt.convert(ne),Dt.convert(Qt),0);let Te=D!==null?it.get(D).__webglFramebuffer:null;q.bindFramebuffer(X.FRAMEBUFFER,Te);let ze=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await fu(X,ze,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Xt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Pt),X.deleteBuffer(Xt),X.deleteSync(ze),Pt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(W,_t=null,F=0){let et=Math.pow(2,-F),pt=Math.floor(W.image.width*et),Pt=Math.floor(W.image.height*et),zt=_t!==null?_t.x:0,gt=_t!==null?_t.y:0;dt.setTexture2D(W,0),X.copyTexSubImage2D(X.TEXTURE_2D,F,0,0,zt,gt,pt,Pt),q.unbindTexture()};let Xe=X.createFramebuffer(),Cn=X.createFramebuffer();this.copyTextureToTexture=function(W,_t,F=null,et=null,pt=0,Pt=0){let zt,gt,Nt,qt,ne,Qt,Xt,Te,ze,un=W.isCompressedTexture?W.mipmaps[Pt]:W.image;if(F!==null)zt=F.max.x-F.min.x,gt=F.max.y-F.min.y,Nt=F.isBox3?F.max.z-F.min.z:1,qt=F.min.x,ne=F.min.y,Qt=F.isBox3?F.min.z:0;else{let bi=Math.pow(2,-pt);zt=Math.floor(un.width*bi),gt=Math.floor(un.height*bi),Nt=W.isDataArrayTexture?un.depth:W.isData3DTexture?Math.floor(un.depth*bi):1,qt=0,ne=0,Qt=0}et!==null?(Xt=et.x,Te=et.y,ze=et.z):(Xt=0,Te=0,ze=0);let Qe=Dt.convert(_t.format),Ue=Dt.convert(_t.type),nn;_t.isData3DTexture?(dt.setTexture3D(_t,0),nn=X.TEXTURE_3D):_t.isDataArrayTexture||_t.isCompressedArrayTexture?(dt.setTexture2DArray(_t,0),nn=X.TEXTURE_2D_ARRAY):(dt.setTexture2D(_t,0),nn=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,_t.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_t.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,_t.unpackAlignment);let Tn=X.getParameter(X.UNPACK_ROW_LENGTH),Me=X.getParameter(X.UNPACK_IMAGE_HEIGHT),we=X.getParameter(X.UNPACK_SKIP_PIXELS),hi=X.getParameter(X.UNPACK_SKIP_ROWS),Sl=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,un.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,un.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,qt),X.pixelStorei(X.UNPACK_SKIP_ROWS,ne),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Qt);let Fa=W.isDataArrayTexture||W.isData3DTexture,Gs=_t.isDataArrayTexture||_t.isData3DTexture;if(W.isDepthTexture){let bi=it.get(W),jr=it.get(_t),Hi=it.get(bi.__renderTarget),Tl=it.get(jr.__renderTarget);q.bindFramebuffer(X.READ_FRAMEBUFFER,Hi.__webglFramebuffer),q.bindFramebuffer(X.DRAW_FRAMEBUFFER,Tl.__webglFramebuffer);for(let Yr=0;Yr<Nt;Yr++)Fa&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,it.get(W).__webglTexture,pt,Qt+Yr),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,it.get(_t).__webglTexture,Pt,ze+Yr)),X.blitFramebuffer(qt,ne,zt,gt,Xt,Te,zt,gt,X.DEPTH_BUFFER_BIT,X.NEAREST);q.bindFramebuffer(X.READ_FRAMEBUFFER,null),q.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(pt!==0||W.isRenderTargetTexture||it.has(W)){let bi=it.get(W),jr=it.get(_t);q.bindFramebuffer(X.READ_FRAMEBUFFER,Xe),q.bindFramebuffer(X.DRAW_FRAMEBUFFER,Cn);for(let Hi=0;Hi<Nt;Hi++)Fa?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,bi.__webglTexture,pt,Qt+Hi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,bi.__webglTexture,pt),Gs?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,jr.__webglTexture,Pt,ze+Hi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,jr.__webglTexture,Pt),pt!==0?X.blitFramebuffer(qt,ne,zt,gt,Xt,Te,zt,gt,X.COLOR_BUFFER_BIT,X.NEAREST):Gs?X.copyTexSubImage3D(nn,Pt,Xt,Te,ze+Hi,qt,ne,zt,gt):X.copyTexSubImage2D(nn,Pt,Xt,Te,qt,ne,zt,gt);q.bindFramebuffer(X.READ_FRAMEBUFFER,null),q.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Gs?W.isDataTexture||W.isData3DTexture?X.texSubImage3D(nn,Pt,Xt,Te,ze,zt,gt,Nt,Qe,Ue,un.data):_t.isCompressedArrayTexture?X.compressedTexSubImage3D(nn,Pt,Xt,Te,ze,zt,gt,Nt,Qe,un.data):X.texSubImage3D(nn,Pt,Xt,Te,ze,zt,gt,Nt,Qe,Ue,un):W.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Pt,Xt,Te,zt,gt,Qe,Ue,un.data):W.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Pt,Xt,Te,un.width,un.height,Qe,un.data):X.texSubImage2D(X.TEXTURE_2D,Pt,Xt,Te,zt,gt,Qe,Ue,un);X.pixelStorei(X.UNPACK_ROW_LENGTH,Tn),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Me),X.pixelStorei(X.UNPACK_SKIP_PIXELS,we),X.pixelStorei(X.UNPACK_SKIP_ROWS,hi),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Sl),Pt===0&&_t.generateMipmaps&&X.generateMipmap(nn),q.unbindTexture()},this.initRenderTarget=function(W){it.get(W).__webglFramebuffer===void 0&&dt.setupRenderTarget(W)},this.initTexture=function(W){W.isCubeTexture?dt.setTextureCube(W,0):W.isData3DTexture?dt.setTexture3D(W,0):W.isDataArrayTexture||W.isCompressedArrayTexture?dt.setTexture2DArray(W,0):dt.setTexture2D(W,0),q.unbindTexture()},this.resetState=function(){N=0,P=0,D=null,q.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var Zu={type:"change"},Bh={type:"start"},Ku={type:"end"},ml=new Pi,Ju=new ri,um=Math.cos(70*xi.DEG2RAD),yn=new O,Xn=2*Math.PI,qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oh=1e-6,gl=class extends Sa{constructor(t,e=null){super(t,e),this.state=qe.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_r.ROTATE,MIDDLE:_r.DOLLY,RIGHT:_r.PAN},this.touches={ONE:vr.ROTATE,TWO:vr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new bn,this._lastTargetPosition=new O,this._quat=new bn().setFromUnitVectors(t.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ss,this._sphericalDelta=new Ss,this._scale=1,this._panOffset=new O,this._rotateStart=new Ut,this._rotateEnd=new Ut,this._rotateDelta=new Ut,this._panStart=new Ut,this._panEnd=new Ut,this._panDelta=new Ut,this._dollyStart=new Ut,this._dollyEnd=new Ut,this._dollyDelta=new Ut,this._dollyDirection=new O,this._mouse=new Ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pm.bind(this),this._onPointerDown=dm.bind(this),this._onPointerUp=fm.bind(this),this._onContextMenu=Mm.bind(this),this._onMouseWheel=_m.bind(this),this._onKeyDown=vm.bind(this),this._onTouchStart=ym.bind(this),this._onTouchMove=xm.bind(this),this._onMouseDown=mm.bind(this),this._onMouseMove=gm.bind(this),this._interceptControlDown=bm.bind(this),this._interceptControlUp=Sm.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zu),this.update(),this.state=qe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;yn.copy(e).sub(this.target),yn.applyQuaternion(this._quat),this._spherical.setFromVector3(yn),this.autoRotate&&this.state===qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Xn:n>Math.PI&&(n-=Xn),i<-Math.PI?i+=Xn:i>Math.PI&&(i-=Xn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(yn.setFromSpherical(this._spherical),yn.applyQuaternion(this._quatInverse),e.copy(this.target).add(yn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=yn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=yn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ml.origin.copy(this.object.position),ml.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ml.direction))<um?this.object.lookAt(this.target):(Ju.setFromNormalAndCoplanarPoint(this.object.up,this.target),ml.intersectPlane(Ju,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Oh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oh||this._lastTargetPosition.distanceToSquared(this.target)>Oh?(this.dispatchEvent(Zu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Xn/60*this.autoRotateSpeed*t:Xn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){yn.setFromMatrixColumn(e,0),yn.multiplyScalar(-t),this._panOffset.add(yn)}_panUp(t,e){this.screenSpacePanning===!0?yn.setFromMatrixColumn(e,1):(yn.setFromMatrixColumn(e,0),yn.crossVectors(this.object.up,yn)),yn.multiplyScalar(t),this._panOffset.add(yn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;yn.copy(i).sub(this.target);let s=yn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function dm(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function pm(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function fm(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ku),this.state=qe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function mm(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _r.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=qe.DOLLY;break;case _r.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=qe.ROTATE}break;case _r.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=qe.PAN}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(Bh)}function gm(r){switch(this.state){case qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function _m(r){this.enabled===!1||this.enableZoom===!1||this.state!==qe.NONE||(r.preventDefault(),this.dispatchEvent(Bh),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(Ku))}function vm(r){this.enabled!==!1&&this._handleKeyDown(r)}function ym(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case vr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=qe.TOUCH_ROTATE;break;case vr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=qe.TOUCH_PAN;break;default:this.state=qe.NONE}break;case 2:switch(this.touches.TWO){case vr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=qe.TOUCH_DOLLY_PAN;break;case vr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=qe.TOUCH_DOLLY_ROTATE;break;default:this.state=qe.NONE}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(Bh)}function xm(r){switch(this._trackPointer(r),this.state){case qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=qe.NONE}}function Mm(r){this.enabled!==!1&&r.preventDefault()}function bm(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Sm(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var _l=class extends Lr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Kn;t.deleteAttribute("uv");let e=new An({side:Un}),n=new An,i=new Ma(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new le(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new ur(t,n,6),o=new pn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new le(t,Us(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new le(t,Us(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new le(t,Us(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new le(t,Us(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new le(t,Us(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new le(t,Us(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Us(r){return new va({color:0,emissive:16777215,emissiveIntensity:r})}function $u(r,t){let e=new _l,n=new Ds(t),i=n.fromScene(e,.04);r.environment=i.texture,r.environmentIntensity=.55,e.dispose(),n.dispose();let s=new xa(16775923,12298643,.48),a=new Fr(16774891,1.42);a.position.set(-2.4,8,3.1),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.0014,a.shadow.bias=-18e-5,a.shadow.radius=3.5,a.shadow.blurSamples=8;let o=new Fr(16771021,.38);o.position.set(2.8,2.4,2.6);let l=new Fr(15003903,.34);return l.position.set(2.2,4.5,-3.6),r.add(s,a,a.target,o,l),{key:a,dispose(){r.environment=null,i.dispose(),a.dispose(),o.dispose(),l.dispose(),r.remove(s,a,a.target,o,l)}}}var Tm={mompe:[-3,7],"walker-cart":[24,18],kimchi:[-53,33],tiller:[40,17],"village-speaker":[-10,8],jangdok:[18,18],darai:[17,32],"crt-tv":[15,13],"rice-cooker":[-8,16],"stand-fan":[40,16],"rice-dispenser":[24,16],"yeontan-stove":[22,18],handcart:[32,32],popper:[133,19],hojokban:[-30,37],"najeon-box":[-21,44],"yugi-setting":[-10,32],gomusin:[41,39],dosirak:[-18,47],"numeric-pager":[-24,15],"portable-cassette":[-20,17],"phone-booth":[22,14],"cargo-bike":[28,16],nureongi:[34,21]};function Qu(r){let[t,e]=Tm[r].map(xi.degToRad);return new O(Math.sin(t)*Math.cos(e),Math.sin(e),Math.cos(t)*Math.cos(e))}function td(r){r.updateMatrixWorld(!0);let t=new fn,e=new O,n=[];r.traverseVisible(m=>{if(!m.isMesh||m.material.transparent&&m.material.opacity<.4)return;let g=m.geometry.attributes.position,y=new Float32Array(g.count*3);for(let b=0;b<g.count;b++)e.fromBufferAttribute(g,b).applyMatrix4(m.matrixWorld),t.expandByPoint(e),e.toArray(y,b*3);n.push([y,m.geometry.index?.array])});let i=t.getSize(new O),s=t.getCenter(new O),a=Math.max(i.x,i.z,i.y*.48)*1.55,o=192,l=new Float32Array(o*o).fill(1/0);for(let[m,g]of n){let y=g?.length??m.length/3;for(let b=0;b<y;b+=3){let M=[0,1,2].map(K=>{let T=3*(g?g[b+K]:b+K);return[(m[T]-s.x)/a*o+o/2,(m[T+2]-s.z)/a*o+o/2,m[T+1]-t.min.y]}),[[E,I,L],[A,k,N],[P,D,H]]=M,G=(k-D)*(E-P)+(P-A)*(I-D);if(!(Math.abs(G)<1e-6))for(let K=Math.max(0,Math.floor(Math.min(I,k,D)));K<=Math.min(o-1,Math.ceil(Math.max(I,k,D)));K++)for(let T=Math.max(0,Math.floor(Math.min(E,A,P)));T<=Math.min(o-1,Math.ceil(Math.max(E,A,P)));T++){let j=((k-D)*(T+.5-P)+(P-A)*(K+.5-D))/G,lt=((D-I)*(T+.5-P)+(E-P)*(K+.5-D))/G;if(j<0||lt<0||j+lt>1)continue;let nt=K*o+T;l[nt]=Math.min(l[nt],L*j+N*lt+H*(1-j-lt))}}}let c=()=>{let m=document.createElement("canvas");return m.width=m.height=o,m},h=c(),u=c(),d=h.getContext("2d"),f=u.getContext("2d");for(let[m,g,y]of[[.035,.33,1.65],[.15,.24,4.2],[.4,.15,7.3],[1,.08,10.5]]){let b=d.createImageData(o,o);for(let M=0;M<l.length;M++){let E=Math.max(0,1-l[M]/(a*m));b.data[M*4+3]=255*g*E}d.putImageData(b,0,0),f.filter="blur("+y+"px)",f.drawImage(h,0,0)}let _=new Jn(u),p=new Ki({map:_,transparent:!0,depthWrite:!1,toneMapped:!1}),v=new le(new tn(a,a),p);return v.rotation.x=-Math.PI/2,v.position.set(s.x,t.min.y-4e-4,s.z),{mesh:v,dispose(){v.removeFromParent(),v.geometry.dispose(),p.dispose(),_.dispose()}}}var ed=new O;function Em(r){let t=1/0;return r.traverseVisible(e=>{if(!e.isMesh)return;let n=e.geometry.attributes.position;for(let i=0;i<n.count;i++)t=Math.min(t,ed.fromBufferAttribute(n,i).applyMatrix4(e.matrixWorld).y)}),t}function nd(r,t,e,n=0){r.updateMatrixWorld(!0);let i=r.children[0];if(!i)return;let s=i.worldToLocal(new fn().setFromObject(r).getCenter(new O));i.traverse(o=>{!o.isGroup||o===i||(o.parent===i?o.position.sub(s).multiplyScalar(t).add(s):o.position.multiplyScalar(e))}),i.updateMatrixWorld(!0);let a=i.getWorldScale(ed).y||1;for(let o of i.children){if(!o.isGroup||!o.visible)continue;let l=Em(o);l<n&&(o.position.y+=(n-l)/a,o.updateMatrixWorld(!0))}}var Ot=Math.PI*2,vl=r=>Math.max(0,Math.min(1,r)),Ht=r=>(r=vl(r),r*r*(3-2*r)),kh=(r,t,e)=>Math.sin(Math.PI*vl((r-t)/(e-t))),ot=(r,t,e)=>vl((r-t)/(e-t)),Fs=r=>r**3,Ve=r=>1-(1-r)**3,Gn=(r,t=1.70158)=>1+(t+1)*(r-1)**3+t*(r-1)**2,ln=(r,t=3,e=5)=>Math.exp(-e*r)*Math.cos(Ot*t*r),Zt=r=>4*r*(1-r),ke=(r,t)=>Math.sin(Ot*t*r),zh=r=>new O(...r),vt=(r,t={})=>new An({color:r,roughness:.76,flatShading:!1,...t});function Le(r,t,e=0,n=0,i=0){let s=new on;return s.name=t,s.position.set(e,n,i),r.add(s),s}function ve(r,t,e,n=0,i=0,s=0){let a=new le(t,typeof e=="object"?e:vt(e));return a.position.set(n,i,s),a.castShadow=!0,a.receiveShadow=!0,a.name=r.name+"-surface-"+(r.children.length+1),r.add(a),a}var se=(r,t,e,n,i,s=0,a=0,o=0)=>ve(r,new Kn(t,e,n),i,s,a,o);function At(r,t,e,n,i,s,a=0,o=0,l=0,c=3){let h=Math.min(i,t*.35,e*.35,n*.35),u=Math.max(1e-4,t-2*h),d=Math.max(1e-4,e-2*h),f=Math.max(1e-4,n-2*h),_=new Ge,p=u/2,v=d/2;_.moveTo(-p,-v),_.lineTo(p,-v),_.lineTo(p,v),_.lineTo(-p,v),_.closePath();let m=new je(_,{depth:f,bevelEnabled:!0,bevelThickness:h,bevelSize:h,bevelSegments:c,curveSegments:c});m.translate(0,0,-f/2),m.computeVertexNormals();let g=m.attributes.position,y=m.attributes.normal,b=m.attributes.uv;for(let M=0;M<g.count;M++){let E=g.getX(M),I=g.getY(M),L=g.getZ(M),A=Math.abs(y.getX(M)),k=Math.abs(y.getY(M)),N=Math.abs(y.getZ(M));A>=k&&A>=N?b.setXY(M,L/n+.5,I/e+.5):k>=A&&k>=N?b.setXY(M,E/t+.5,L/n+.5):b.setXY(M,E/t+.5,I/e+.5)}return b.needsUpdate=!0,ve(r,m,s,a,o,l)}var Et=(r,t,e,n,i,s=0,a=0,o=0,l=24)=>ve(r,new Nn(t,e,n,l),i,s,a,o);function ie(r,t,e,n,i,s=0,a=0,o=0,l=24,c=14){let h=ve(r,new gi(1,l,c),i,s,a,o);return h.scale.set(t/2,e/2,n/2),h}function wt(r,t,e,n,i,s=12,a=n){let o=zh(t),l=zh(e),c=l.clone().sub(o),h=o.clone().lerp(l,.5),u=Et(r,a,n,c.length(),i,h.x,h.y,h.z,s);return u.quaternion.setFromUnitVectors(new O(0,1,0),c.normalize()),u}function pe(r,t,e,n,i=24,s=10){return ve(r,new ai(new Li(t.map(zh)),i,e,s,!1),n)}var Se=(r,t,e,n=36,i=0,s=0,a=0)=>ve(r,new vs(t.map(o=>new Ut(...o)),n),e,i,s,a),he=(r,t,e,n,i=0,s=0,a=0,o=36,l=12)=>ve(r,new Di(t,e,l,o),n,i,s,a);function oe(r,t=512){let e=document.createElement("canvas");e.width=e.height=t,r(e.getContext("2d"),t);let n=new Jn(e);return n.colorSpace=sn,n.anisotropy=8,n}function rd(){return oe((r,t)=>{r.fillStyle="#d8285e",r.fillRect(0,0,t,t);for(let n=0;n<160;n++){let i=n*193%499/499*t,s=n*317%503/503*t,a=16+n%5*9;r.fillStyle=n%2?"rgba(244,70,120,.08)":"rgba(140,16,56,.07)",r.beginPath(),r.arc(i,s,a,0,Ot),r.fill()}let e=t/256;for(let[n,i,s,a]of[[46,58,38,.3],[170,146,41,1.2],[218,30,28,.7],[50,206,33,1.5]]){r.save(),r.translate(n*e,i*e),r.rotate(a);let o=s*e;for(let[l,c,h]of[[o*.94,o*.75,-.7],[-o*.9,-o*.73,-.6]])r.fillStyle="#3f9a48",r.beginPath(),r.ellipse(l,c,o*.32,o*.72,h,0,Ot),r.fill();for(let l=0;l<5;l++)r.rotate(Ot/5),r.fillStyle="#fffaf0",r.beginPath(),r.ellipse(0,-o*.54,o*.4,o*.58,0,0,Ot),r.fill();r.fillStyle="#ffbf1a",r.beginPath(),r.arc(0,0,o*.26,0,Ot),r.fill(),r.restore()}},512)}function Bi(r,t,e,n=24,i=s=>s/(t.length-1)){let s=[],a=[],o=[];t.forEach(([c,h,u,d=0,f=0],_)=>{for(let p=0;p<=n;p++){let v=p/n*Ot;if(s.push(d+h*Math.sin(v),c,f+u*Math.cos(v)),a.push(p/n,i(_)),_&&p){let m=_*(n+1)+p;o.push(m-n-2,m-n-1,m,m-n-2,m,m-1)}}});let l=new be;return l.setIndex(o),l.setAttribute("position",new Yt(s,3)),l.setAttribute("uv",new Yt(a,2)),l.computeVertexNormals(),ve(r,l,e)}function te(r,t=.07){r.material=r.material.clone();let e=r.geometry,n=e.attributes.position,i=[];for(let s=0;s<n.count;s++){let a=n.getX(s),o=n.getY(s),l=n.getZ(s),c=.5+.35*Math.sin(a*113+o*71+l*53)+.15*Math.cos(a*23-o*47+l*89),h=1-t*c;i.push(h,h,h)}e.setAttribute("color",new Yt(i,3)),r.material.vertexColors=!0}var id=new WeakMap;function xe(r,t={}){let e=new on;e.name=r;let n=Le(e,"motion"),i={};function s(o,l=n,c=0,h=0,u=0){return i[o]=Le(l,o,c,h,u)}function a(o,l,c){let h=[],u=new Set,d=new Set,f=new Set,_=0;e.traverse(N=>{if(N!==e&&N.isGroup&&h.push([N,N.position.clone(),N.quaternion.clone(),N.scale.clone()]),!!N.isMesh){u.add(N.geometry),_+=(N.geometry.index?.count??N.geometry.attributes.position.count)/3;for(let P of[].concat(N.material)){d.add(P);for(let D of Object.values(P))D?.isTexture&&f.add(D)}}});let p=0,v=null,m=null,g=!1,y=0,b=.15,M=N=>1-vl(Math.min(N,o-N)/b);function E(N){let P=Math.min(N,b),D=Math.max(0,N-o+b);return P-P*P/(2*b)+D*D/(2*b)}function I(N,P,D){for(let[H,G,K,T]of h)H.position.copy(G),H.quaternion.copy(K),H.scale.copy(T);l(N,P,D,D?M(P*o):1),n.position.y+=y}let L={root:e,parts:i,triangles:_,idleEnabled:t.idle!==!1,update(N){g||!Number.isFinite(N)||N<0||(L.idleEnabled&&(p+=v===null?N:E(Math.min(o,v+N))-E(v)+Math.max(0,v+N-o)),v!==null&&(v+=N,v>=o&&(v=null,m?.(),m=null)),I(L.idleEnabled?p:0,v===null?0:v/o,v!==null))},playGag(){if(g)return Promise.resolve();c?.(L.idleEnabled?p:0),m?.(),v=0;let N=new Promise(P=>{m=P});return L.update(0),N},dispose(){id.delete(L),g=!0,m?.(),m=null,e.removeFromParent();for(let N of[...u,...d,...f])N.dispose()}};e.userData.sculptRuntime={parts:Object.keys(i),front:"+Z",metersPerUnit:1},L.update(0),e.updateMatrixWorld(!0);let A=new O,k=1/0;return e.traverseVisible(N=>{if(!N.isMesh)return;let P=N.geometry.attributes.position;for(let D=0;D<P.count;D++)k=Math.min(k,A.fromBufferAttribute(P,D).applyMatrix4(N.matrixWorld).y)}),y=Number.isFinite(k)?-k:0,id.set(L,N=>{let P=new fn,D=1/0;try{for(let H=0;H<=N;H++)I(0,H/N,!0),e.updateWorldMatrix(!0,!0),P.makeEmpty(),e.traverseVisible(G=>{if(!G.isMesh)return;let K=G.geometry.attributes.position;for(let T=0;T<K.count;T++)P.expandByPoint(A.fromBufferAttribute(K,T).applyMatrix4(G.matrixWorld))}),D=Math.min(D,P.min.y),P.min.y<-.002&&console.warn(r,"below ground at",H/N,P.min.y)}finally{L.update(0),e.updateWorldMatrix(!0,!0)}return D}),console.info(r,_,"triangles"),L.update(0),L}return{root:e,stage:n,parts:i,part:s,finish:a}}function On(r,t,e,n,i,s,a,o,l){let c=t/2,h=e/2,u=new Ge;u.moveTo(-c+i,-h),u.lineTo(c-i,-h),u.quadraticCurveTo(c,-h,c,-h+i),u.lineTo(c,h-i),u.quadraticCurveTo(c,h,c-i,h),u.lineTo(-c+i,h),u.quadraticCurveTo(-c,h,-c,h-i),u.lineTo(-c,-h+i),u.quadraticCurveTo(-c,-h,-c+i,-h);let d=Math.min(n*.17,i*.22),f=new je(u,{depth:n-2*d,curveSegments:4,bevelEnabled:!0,bevelSize:d,bevelThickness:d,bevelSegments:1});return f.translate(0,0,d-n/2),ve(r,f,s,a,o,l)}function xr(r,t,e,n,i,s,a){let o=oe(a,256),l=vt("white",{map:o,transparent:!0,depthWrite:!1,roughness:.72});return ve(r,new tn(t,e),l,n,i,s)}function sd(r){return(t,e)=>{let n=[[3,2,17,2],[18,3,18,12],[18,15,18,24],[3,25,17,25],[2,15,2,24],[2,3,2,12],[3,13.5,17,13.5]],i={0:"012345",1:"12",2:"01643",8:"0123456"};t.scale(e/110,e/35);for(let s=0;s<r.length;s++)t.save(),t.translate(6+s*25,3),t.transform(1,0,-.06,1,1,0),n.forEach(([a,o,l,c],h)=>{t.strokeStyle=i[r[s]].includes(String(h))?"#303426":"rgba(52,60,41,.10)",t.lineWidth=2.6,t.beginPath(),t.moveTo(a,o),t.lineTo(l,c),t.stroke()}),t.restore()}}function ad(r={}){let{stage:t,part:e,finish:n}=xe("numeric-pager",r),i=e("receiver",t),s=e("beltClip",i);r.proportions!=="metric"&&(i.scale.y=1.05);let a=vt("#49303e",{roughness:.48}),o=vt("#2a2229"),l=vt("#a89e89",{metalness:.58});On(i,.065,.044,.015,.006,a,0,.022,0),On(i,.063,.042,.004,.005,o,0,.022,-.009),se(i,.053,.011,.001,"#352c33",0,.007,-.0113);for(let u of[-.018,-.015,-.012])se(i,.0011,.004,5e-4,o,u,.007,-.012);for(let u of[-.025,.025])se(i,.003,7e-4,6e-4,l,u,.037,-.0114);for(let u of[-.017,.017])se(s,.008,.005,.006,o,u,.039,-.013);On(s,.043,.03,.0025,.004,o,0,.026,-.016),On(s,.028,.009,.003,.002,o,0,.0435,-.013),se(s,.036,.002,.004,o,0,.012,-.014),On(i,.041,.018,.002,.0035,o,0,.029,.0081),On(i,.037,.014,.001,.002,vt("#a6ac85",{roughness:.32}),0,.029,.0095);let c=xr(i,.035,.0135,0,.029,.0102,sd("1208")),h=xr(i,.035,.0135,0,.029,.0103,sd("8282"));for(let u of[-.008,.008])On(i,.011,.006,.002,.0016,o,u,.01,.0087);return pe(i,[[-.01,.009,.01],[-.008,.0115,.01],[-.006,.009,.01]],32e-5,l,4,4),se(i,.004,.002,3e-4,l,.008,.01,.01),xr(i,.062,.041,0,.022,.0079,(u,d)=>{for(let f=0;f<200;f++){let _=f*71%d,p=f*113%d;Math.min(_,d-_,p,d-p)>12||(u.fillStyle="rgba(190,154,134,.34)",u.fillRect(_,p,1+f%3,.8))}}),n(1.8,(u,d)=>{let f=kh(d,.08,.29)+kh(d,.34,.55);i.position.x=.0016*f*Math.sin(10*Ot*d),i.rotation.y=.045*f*Math.sin(10*Ot*d),h.visible=d>.16&&d<.9,c.visible=!h.visible})}function od(r={}){let{stage:t,part:e,finish:n}=xe("portable-cassette",r),i=e("player",t,-.065,0,0),s=e("headphones",t,.069,0,-.009);r.proportions!=="metric"&&i.scale.set(.94,1.18,1);let a=vt("#273955",{roughness:.52}),o=vt("#292929"),l=vt("#bdb5a2",{metalness:.55,roughness:.47});On(i,.12,.1,.032,.006,a,0,.05,0),On(i,.116,.096,.003,.004,o,0,.05,.016),On(i,.113,.087,.002,.0038,l,0,.048,.018),xr(i,.111,.085,0,.048,.01965,(m,g)=>{for(let y=0;y<420;y++){let b=y*53%g,M=(y*137+Math.floor(y/g)*33)%g;Math.min(b,g-b,M,g-M)>8&&y%9||(m.fillStyle=y%4?"rgba(73,65,53,.36)":"rgba(222,209,178,.65)",m.fillRect(b,M,1+y%5,1))}});for(let m of[.018,.0215])se(i,.108,.0013,4e-4,a,0,m,.0196);xr(i,.062,.01,-.019,.079,.02,(m,g)=>{m.fillStyle="#364455",m.scale(1,3),m.font="bold 24px sans-serif",m.fillText("STEREO",7,g*.21)}),On(i,.077,.026,.0018,.004,o,0,.054,.0195),On(i,.103,.027,.0018,.0035,a,0,.018,-.0165);for(let m of[-.037,-.034,-.031])se(i,.001,.009,8e-4,o,m,.019,-.0178);let c=wt(i,[.059,.074,-.007],[.062,.074,-.007],.007,o,16);for(let m=0;m<12;m++){let g=m*Ot/12,y=se(c,.001,.003,.0016,l,.0064*Math.cos(g),0,.0064*Math.sin(g));y.rotation.y=-g}let h=vt("#563e30",{roughness:.64}),u=vt("#d6c5a2",{roughness:.53}),d=[-.022,.022].map((m,g)=>{let y=e("reel"+g,i,m,.054,.021),b=ve(y,new ys(.0076,g===0?.0113:.0091,20),h,0,0,-7e-4);b.receiveShadow=!1,he(y,.0072,.0015,u,0,0,0,12,4);for(let M=0;M<3;M++){let E=M*Ot/3,I=se(y,.002,.0052,.001,u,-.0036*Math.sin(E),.0036*Math.cos(E),0);I.rotation.z=E}return y});On(i,.074,.023,8e-4,.003,vt("#858c87",{transparent:!0,opacity:.16,depthWrite:!1,roughness:.2}),0,.054,.0228);for(let m of[-.05,.05])he(i,.0016,4e-4,a,m,.011,.0198,8,3),se(i,.002,32e-5,4e-4,o,m,.011,.02);let f=[-.04,-.019,.002,.023].map((m,g)=>{let y=e("transportKey"+g,i,m,.102,0);On(y,.017,.006,.018,.0015,g===3?vt("#9c4835"):l,0,0,0);let b=xr(y,.012,.011,0,.0034,0,(M,E)=>{if(M.fillStyle="#342f2d",M.beginPath(),g===3){M.fillRect(60,60,136,136);return}let I=g===0?[128]:[75,170];for(let L of I){let A=g===1?-1:1;M.moveTo(L-42*A,44),M.lineTo(L+52*A,128),M.lineTo(L-42*A,212),M.closePath()}M.fill()});return b.rotation.x=-Math.PI/2,y});for(let m of[.029,.036,.043,.05,.057])se(i,8e-4,.0018,.015,o,-.0606,m,-.001);wt(i,[.06,.068,.002],[.071,.068,.002],.0032,o,8);let _=new Li([[-.04,.028],[-.045,.082],[-.032,.117],[0,.134],[.032,.117],[.045,.082],[.04,.028]].map(([m,g])=>new O(m,g,0))),p=new Ge;p.moveTo(-9e-4,-.003),p.lineTo(9e-4,-.003),p.lineTo(9e-4,.003),p.lineTo(-9e-4,.003),p.closePath(),ve(s,new je(p,{steps:32,bevelEnabled:!1,extrudePath:_}),l);let v=vt("#ab582d",{roughness:1,bumpScale:18e-5,bumpMap:oe((m,g)=>{m.fillStyle="#969696",m.fillRect(0,0,g,g);let y=1979;for(let b=0;b<7e3;b++)y=Math.imul(y,1664525)+1013904223>>>0,m.fillStyle=b%3?"#686868":"#bdbdbd",m.fillRect(y%g,(y>>>12)%g,1,1)},128)});for(let m of[-1,1]){wt(s,[m*.043,.058,0],[m*.041,.026,0],.0034,o,8),ie(s,.011,.035,.032,o,m*.041,.021,0,12,7);let g=ie(s,.021,.043,.04,v,m*.032,.022,.003,16,9);g.rotation.y=m*.38}return pe(t,[[i.position.x+.071*i.scale.x,.068*i.scale.y,.002],[.014,.054,.01],[.011,.008,.043],[.027,.0015,.071],[.08,.0015,.079],[.126,.002,.048],[.115,.01,.005],[.11,.026,-.009]],.00125,o,36,5),n(2.4,(m,g)=>{let y=Ht(ot(g,.06,.18))*(1-Ht(ot(g,.74,.84)));f[0].position.y=.102-.004*y,f[3].position.y=.102-.003*Math.sin(Math.PI*ot(g,.7,.88));let b=Ht(ot(g,.16,.77));for(let M of d)M.rotation.z=-Ot*2*b})}function ld(r={}){let{stage:t,part:e,finish:n}=xe("hojokban",r),i=e("table",t),s=oe((_,p)=>{_.fillStyle="#53281e",_.fillRect(0,0,p,p);for(let v=0;v<440;v++){let m=v*137%p,g=v*103%p,y=18+v*43%210;_.strokeStyle=v%3?"rgba(49,20,15,.24)":"rgba(194,110,71,.32)",_.lineWidth=.6+v%3*.38,_.beginPath(),_.moveTo(g,m),_.bezierCurveTo(g+y*.3,m+3,g+y*.7,m-4,g+y,m+1),_.stroke()}}),a=vt("#ffffff",{map:s,roughness:.44,side:_e}),o=vt("#693a26",{roughness:.49});r.proportions!=="metric"&&(i.scale.y=.86);let l=e("tray",i),c=Se(l,[[0,.257],[.214,.249],[.226,.254],[.228,.274],[.225,.28],[.218,.28],[.214,.273],[0,.273]],a,12),{position:h,uv:u}=c.geometry.attributes;for(let _=0;_<h.count;_++)u.setXY(_,.5+h.getX(_)/.46,.5+h.getZ(_)/.46);Se(l,[[.215,.248],[.222,.251],[.223,.254]],o,12);for(let _ of[-1,1]){wt(i,[_*.149,.02,-.137],[_*.149,.02,.137],.0075,a,8);for(let p of[-1,1]){let v=e("leg"+_+p,i,_*.135,0,p*.126);Bi(v,[[0,.018,.014],[.006,.023,.016],[.019,.023,.014],[.034,.016,.003],[.08,.014,-.006],[.117,.016,-.009],[.153,.022,-.001],[.189,.027,.014],[.219,.028,.017],[.239,.026,.014],[.258,.024,.004]].map(([g,y,b])=>[g,y,y*.88,_*b,p*b]),a,12)}}for(let _ of[-1,1])wt(i,[-.149,.02,_*.137],[.149,.02,_*.137],.0075,a,8);let d=new Ge;d.moveTo(-.132,.256),d.lineTo(.132,.256),d.lineTo(.132,.165),d.bezierCurveTo(.109,.173,.102,.194,.077,.19),d.bezierCurveTo(.042,.177,.035,.201,0,.178),d.bezierCurveTo(-.035,.201,-.042,.177,-.077,.19),d.bezierCurveTo(-.102,.194,-.109,.173,-.132,.165),d.closePath();let f=new je(d,{depth:.008,bevelEnabled:!1,curveSegments:4});for(let _=0;_<4;_++){let p=_*Math.PI/2,v=ve(i,f,a,.136*Math.sin(p),0,.136*Math.cos(p));v.rotation.y=p}return n(1.6,(_,p)=>{let v=.055*Zt(ot(p,.09,.43))-.023*Zt(ot(p,.43,.64))+.009*Zt(ot(p,.64,.84));i.rotation.z=v,i.position.y=.167*Math.abs(Math.sin(v))})}function wm(){return oe((r,t)=>{r.fillStyle="#171413",r.fillRect(0,0,t,t),r.scale(t/300,t/180);for(let i=1;i<700;i++){let s=i*83%300,a=i*47%179;Math.min(s,300-s,a,180-a)>5&&i%11||(r.fillStyle=i%3?"rgba(146,105,72,.46)":"rgba(198,158,104,.41)",r.fillRect(s,a,1+i%4,.55+i%2))}r.strokeStyle="#a49871",r.lineWidth=1.6,r.lineCap="round";let e=[[8,171,66,140,106,92],[18,150,80,116,127,55],[59,125,100,110,175,108],[90,92,150,88,224,33],[126,78,170,58,174,31],[156,65,206,74,261,55]];for(let[i,s,a,o,l,c]of e)r.beginPath(),r.moveTo(i,s),r.quadraticCurveTo(a,o,l,c),r.stroke();let n=["#b5ddd3","#c6aad1","#ebc0ca","#a5c1cf","#d9d2b9"];for(let[i,s,a]of[[36,140,8],[58,123,5],[104,84,5],[153,71,6],[85,106,8],[119,68,10],[139,106,8],[168,37,8],[215,38,10],[196,68,6],[252,59,7]]){let o=a*1.52;for(let l=0;l<5;l++){let c=l*Ot/5+i,h=r.createLinearGradient(i-o,s-o,i+o,s+o);h.addColorStop(0,"#e7cabb"),h.addColorStop(.52,n[(l+i)%5]),h.addColorStop(1,"#8a788c"),r.fillStyle=h,r.beginPath(),r.ellipse(i+o*.52*Math.cos(c),s+o*.52*Math.sin(c),o*.54,o*.34,c,0,Ot),r.fill()}r.fillStyle="#dfce91",r.fillRect(i-1,s-1,2,2)}r.lineWidth=.8,r.strokeStyle="#a6bbb0",r.strokeRect(5,5,290,170)})}function cd(r={}){let{stage:t,part:e,finish:n}=xe("najeon-box",r),i=vt("#201c19",{roughness:.26}),s=vt("#773f46"),a=vt("#9e8557",{metalness:.56}),o=e("case",t),l=e("lid",o,0,.089,-.091);r.proportions!=="metric"&&(o.scale.y=1.1);for(let d of[-.1,.1])for(let f of[-.072,.072])At(o,.044,.008,.038,.002,i,d,-.001,f);At(o,.248,.014,.188,.005,i,0,.009,0);for(let d of[-1,1])At(o,.249,.075,.008,.003,i,0,.051,d*.09),At(o,.008,.075,.172,.003,i,d*.12,.051,0),se(o,.003,.056,.164,s,d*.115,.046,0),se(o,.23,.056,.003,s,0,.046,d*.085);se(o,.231,.005,.169,s,0,.02,0),At(l,.254,.016,.192,.005,i,0,.008,.091);let c=ve(l,new tn(.242,.18),vt("white",{map:wm(),roughness:.29}),0,.0162,.091);c.rotation.x=-Math.PI/2,At(l,.23,.003,.168,.001,s,0,-.001,.091);for(let d of[-.075,.075])At(o,.032,.022,.004,.001,a,d,.083,-.095);let h=new Ge;h.moveTo(-.025,-.006),h.bezierCurveTo(-.034,.006,-.025,.016,-.014,.012),h.bezierCurveTo(-.007,.021,.007,.021,.014,.012),h.bezierCurveTo(.031,.016,.035,-.002,.024,-.006),h.bezierCurveTo(.017,-.019,.009,-.01,0,-.014),h.bezierCurveTo(-.012,-.01,-.018,-.019,-.025,-.006),ve(o,new je(h,{depth:.002,curveSegments:4,bevelEnabled:!1}),a,0,.078,.094).scale.set(1.1,1.1,1);for(let d of[-.022,.022])ie(o,.003,.003,.002,a,d,.08,.097,6,4);return ie(l,.014,.018,.008,a,0,-.011,.189,12,6),pe(l,[[-.013,.003,.19],[-.01,-.021,.194],[.006,-.025,.194],[.013,-.003,.19]],.0023,a,10,5),n(2,(d,f)=>{l.rotation.x=-1.2*Ht(ot(f,.1,.39))*(1-Ht(ot(f,.6,.9)))})}function hd(r={}){let{stage:t,part:e,finish:n}=xe("yugi-setting",r),i=e("setting",t);r.proportions!=="metric"&&(i.scale.y=1.11);let s=oe((p,v)=>{p.fillStyle="#d4d4d4",p.fillRect(0,0,v,v);for(let m=0;m<2600;m++){let g=m*71%v,y=(m*163+Math.floor(m/v)*77)%v;p.fillStyle=m%4?"#b8b8b8":"#ececec",p.fillRect(g,y,4+m%39,1)}});s.colorSpace=yi;let a=vt("#ad874f",{metalness:.78,roughness:.55,roughnessMap:s}),o=vt("#ac914f",{metalness:.68,roughness:.46}),l=e("riceBowl",i,-.065,0,0),c=e("soupBowl",i,.068,0,.013);function h(p,v,m){Se(p,[[0,0],[.4,0],[.41,.08],[.63,.12],[.92,.29],[1.025,.54],[1.02,.84],[1,.97],[.98,1],[.95,.98],[.94,.86],[.85,.57],[.67,.36],[.4,.2],[0,.17]].map(([y,b])=>[v*y,m*b]),a,24),Se(p,[[v*.39,.001],[v*.425,.002],[v*.41,m*.09]],o,24)}h(l,.065,.074),h(c,.061,.061);let u=e("cover",l,0,.073);Se(u,[[0,.002],[.062,.002],[.068,.002],[.068,.006],[.064,.011],[.055,.023],[.038,.033],[.017,.039],[.01,.039],[.01,.045],[.019,.047],[.019,.052],[0,.053]],a,24);let d=e("spoon",i,0,0,.083),f=Se(d,[[0,0],[.55,.14],[.86,.52],[1,.94],[.98,1],[.82,.65],[.48,.34],[0,.24]],o,20,-.093,.001,0),_=f.geometry.attributes.position;for(let p=0;p<_.count;p++){let v=_.getX(p);_.setZ(p,_.getZ(p)*(1-.23*v)-.16*v)}f.geometry.computeVertexNormals(),f.scale.set(.031,.009,.021),wt(d,[-.068,.008,-.003],[.105,.004,.005],.0035,a,10,.0044);for(let p of[.11,.124])wt(i,[-.118,.003,p],[.103,.003,p],.0022,a,8,.003);return n(1.9,(p,v)=>{let m=Ht(ot(v,.12,.39))*(1-Ht(ot(v,.56,.83)));u.position.y=.073+.057*m+.005*Zt(ot(v,.83,.92)),u.rotation.z=.17*m})}function Am(r,t,e){let n=vt("#302e2b",{roughness:.57,side:_e}),i=vt("#49443e",{roughness:.81}),s=[[.001,.039,.116,0],[.006,.045,.125,0],[.013,.046,.127,0],[.027,.046,.125,0],[.036,.043,.115,-.004],[.04,.035,.08,-.028],[.041,.033,.077,-.029],[.034,.032,.076,-.029],[.012,.03,.072,-.028],[.013,0,0,-.036]],a=[],o=[],l=32;function c(g,y){let[b,M,E,I]=s[g],L=Math.cos(y),A=Math.sin(y),k=Math.max(0,L),N=Math.max(0,-L),P=.004*k**3;return[M*Math.sign(A)*Math.abs(A)**.8*(1+.13*L-.035*Math.cos(2*y))+t*.006*k**2,b+P+(g>=4&&g<=7?.009*N**2:0),(I+E*(L+.3*k*(1-k)))*(e?1:1.01)]}for(let g=0;g<s.length;g++)for(let y=0;y<=l;y++)if(a.push(...c(g,2*Math.PI*y/l)),g&&y){let b=g*(l+1)+y;o.push(b-l-2,b-l-1,b,b-l-2,b,b-1)}let h=new be;h.setAttribute("position",new Yt(a,3)),h.setIndex(o),h.addGroup(0,2*l*6,0),h.addGroup(2*l*6,o.length-2*l*6,1),h.computeVertexNormals(),ve(r,h,[i,n]);let u=new be,d=[0,.001,0],f=[];for(let g=0;g<=l;g++)d.push(...c(0,2*Math.PI*g/l)),g&&f.push(0,g+1,g);u.setAttribute("position",new Yt(d,3)),u.setIndex(f),u.computeVertexNormals(),ve(r,u,i);for(let g of[2,6]){let y=Array.from({length:41},(b,M)=>c(g,2*Math.PI*M/40));pe(r,y,.0017,i,48,5)}let _=[],p=[],v=[[0,0],[0,.007],[.003,.008],[.004,.001]];for(let g=0;g<=12;g++){let y=g/12,b=Math.PI+(y-.5)*1.8,M=Math.sin(Math.PI*y),[E,I,L]=c(4,b);for(let[A,k]of v)_.push(E-A*Math.sin(b),I-.004+.021*M+k,L-A*Math.cos(b));if(g!==0)for(let A=0;A<4;A++){let k=4*g+A,N=4*g+(A+1)%4;p.push(k-4,k,N,N,N-4,k-4)}}let m=new be;m.setAttribute("position",new Yt(_,3)),m.setIndex(p),m.computeVertexNormals(),ve(r,m,n);for(let g of[.64,.74,.84]){let y=Array.from({length:13},(b,M)=>{let E=(M-6)/6,I=E*Math.acos(g),L=c(3,0)[2]*(g-.085*E*E),A=c(4,I),[k,N]=L>A[2]?[c(3,I),A]:[A,c(5,I)],P=(k[2]-L)/(k[2]-N[2]);return[k[0]+(N[0]-k[0])*P,k[1]+(N[1]-k[1])*P+.001,L]});pe(r,y,.0017,i,16,5)}}function ud(r={}){let{stage:t,part:e,finish:n}=xe("gomusin",r),i=[-1,1].map(s=>{let a=e(s<0?"left":"right",t,s*.049,0,s*.008);return a.rotation.y=s*.012,Am(a,s,r.proportions==="metric"),a});return n(1.7,(s,a)=>{i.forEach((o,l)=>{let c=.08+l*.23,h=Zt(ot(a,c,c+.34));o.position.y=.04*h,o.rotation.x=-.2*h})})}function dd(r,t,e){let n=[],i=[],s=[];for(let[c,[h,u,d,f]]of t.entries())for(let _=0;_<4;_++){let p=[1,-1,-1,1][_],v=[1,1,-1,-1][_];for(let m=0;m<=6;m++){let g=(_+m/6)*Math.PI/2,y=p*(h/2-f)+f*Math.cos(g),b=v*(u/2-f)+f*Math.sin(g);if(n.push(y,d,b),s.push(.5+y/.2,.5+b/.14+d*.9),c){let M=_*7+m,E=c*28+M,I=c*28+(M+1)%28;i.push(E-28,E,I,I,I-28,E-28)}}}let l=new be;l.setAttribute("position",new Yt(n,3)),l.setAttribute("uv",new Yt(s,2)),l.setIndex(i),l.computeVertexNormals(),ve(r,l,e)}function pd(r={}){let{stage:t,part:e,finish:n}=xe("dosirak",r),i=e("tray",t),s=oe((v,m)=>{v.fillStyle="#ba944c",v.fillRect(0,0,m,m);for(let g=0;g<6200;g++){let y=(g*193+Math.floor(g/m)*31)%m,b=(g*139+Math.floor(g/m)*71)%m;v.fillStyle=g%5?"rgba(72,53,29,.20)":"rgba(231,208,165,.42)",v.fillRect(y,b,g%13===0?7:1.5,1)}}),a=vt("#ffffff",{map:s,metalness:.67,roughness:.48,side:_e});r.proportions!=="metric"&&i.scale.set(1,1.34,1.12),dd(i,[[.002,.002,.002,6e-4],[.177,.109,.002,.02],[.184,.116,.007,.022],[.188,.12,.038,.023],[.19,.122,.04,.024],[.188,.121,.042,.023],[.184,.116,.039,.022],[.179,.111,.008,.02],[.002,.002,.006,6e-4]],a);let o=vt("#eee5cc"),l=vt("#f6edce");ie(i,.115,.035,.099,o,-.031,.025,0,20,9);for(let v=0;v<90;v++){let m=v*2.39996,g=Math.sqrt((v+.5)/90),y=ie(i,.0065,.003,.0038,o,-.031+.05*g*Math.cos(m),.026+.017*Math.sqrt(1-g*g*.84),.044*g*Math.sin(m),6,4);y.rotation.y=m}let c=vt("#ffffff",{side:_e,roughness:.52,vertexColors:!0}),h=["#963515","#b3421e","#c05927","#a9431b"],u=new ue("#dc9454");for(let v=0;v<10;v++){let m=new tn(.041,.022,4,2);m.rotateX(-Math.PI/2);let g=m.attributes.position,y=[],b=new ue(h[v%h.length]);for(let E=0;E<g.count;E++){let I=g.getX(E),L=g.getZ(E),A=b.clone().lerp(u,Math.abs(L)<.001?.64:.08*(E%3));y.push(A.r,A.g,A.b),g.setXYZ(E,I,.004*Math.sin(I*160+v)+.004*Math.cos(L*210+v),L*(1+.14*Math.cos(I*350+v)))}m.setAttribute("color",new Yt(y,3)),m.computeVertexNormals();let M=ve(i,m,c,.048+.012*Math.sin(v*3),.024+.002*(v%4),-.035+.008*v);M.rotation.y=v*.71}let d=e("egg",i,-.012,.043,.02),f=ie(d,.09,.009,.065,l,0,0,0,20,8),_=f.geometry.attributes.position;for(let v=0;v<_.count;v++){let m=_.getX(v),g=_.getZ(v),y=Math.atan2(g,m),b=1+.062*Math.sin(5*y)+.047*Math.cos(3*y);_.setXYZ(v,b*m,_.getY(v),b*g)}f.geometry.computeVertexNormals(),ie(d,.036,.013,.034,"#e8a12d",-.004,.005,.002,16,7);let p=e("lid",i,.017,.046,-.064);return dd(p,[[.194,.126,-.004,.026],[.194,.126,.001,.026],[.188,.12,.005,.024],[.161,.093,.005,.014],[.158,.09,.004,.014],[.155,.087,.004,.013],[.152,.084,.007,.013],[.148,.08,.007,.012],[.002,.002,.007,6e-4]],a),p.rotation.y=.015,n(2,(v,m)=>{let g=Ht(ot(m,.08,.43))*(1-Ht(ot(m,.62,.9)));p.position.set(.017+.064*g,.046+.053*g,-.064-.035*g),p.rotation.z=-.22*g,p.rotation.y=.015-.18*g,d.position.y=.043+.01*Zt(ot(m,.43,.61))})}var ye=512,li=2*Math.PI,Ee=r=>Math.max(0,Math.min(1,r)),Da=r=>r*r*(3-2*r),Hh=new Map;function Mr(r,t,e){let n=Math.imul(r+37,1597334677)^Math.imul(t+73,3812015801)^Math.imul(e,1103515245);return n=Math.imul(n^n>>>16,2246822519),((n^n>>>13)>>>0)/4294967296}function ei(r,t,e,n,i){let s=r*e,a=t*n,o=Math.floor(s),l=Math.floor(a),c=Da(s-o),h=Da(a-l),u=(d,f)=>Mr(((o+d)%e+e)%e,((l+f)%n+n)%n,i);return(u(0,0)*(1-c)+u(1,0)*c)*(1-h)+(u(0,1)*(1-c)+u(1,1)*c)*h}function br(){let r=document.createElement("canvas");return r.width=r.height=ye,r}var Os={timber:[.82,.0026,2,0],veneer:[.38,6e-4,.9,0],textile:[.88,8e-4,1.3,0],canvas:[.9,.0012,1.6,0],zinc:[.4,6e-4,1,.65],enamel:[.34,6e-4,1,.2],concrete:[.9,.0024,2.2,0],stone:[.88,.0028,2.4,0],glaze:[.18,5e-4,.75,.04],rubber:[.72,8e-4,1.15,0],bakelite:[.34,4e-4,.75,0],cabbage:[.32,9e-4,1.8,0],iron:[.62,.0018,2,.58]};function Rm(r,t){let e=br(),n=e.getContext("2d"),i=r.getContext("2d").getImageData(0,0,ye,ye).data,s=n.createImageData(ye,ye),a=s.data,o=(l,c)=>i[4*((c%ye+ye)%ye*ye+(l%ye+ye)%ye)]/255;for(let l=0;l<ye;l++)for(let c=0;c<ye;c++){let h=o(c-1,l-1),u=o(c,l-1),d=o(c+1,l-1),f=o(c-1,l),_=o(c+1,l),p=o(c-1,l+1),v=o(c,l+1),m=o(c+1,l+1),g=d+2*_+m-(h+2*f+p),y=p+2*v+m-(h+2*u+d),b=-g*t,M=y*t,E=1,I=1/Math.hypot(b,M,E),L=4*(l*ye+c);a[L]=Math.round((b*I*.5+.5)*255),a[L+1]=Math.round((M*I*.5+.5)*255),a[L+2]=Math.round((E*I*.5+.5)*255),a[L+3]=255}return n.putImageData(s,0,0),e}function Cm(r){if(Hh.has(r))return Hh.get(r);let t=br(),e=br(),n=br(),i=br(),s=br(),a=[t,e,n,i,s],o=a.map(d=>d.getContext("2d")),l=o.map(d=>d.createImageData(ye,ye)),c=Object.keys(Os).indexOf(r)+29;for(let d=0;d<ye;d++)for(let f=0;f<ye;f++){let _=f/ye,p=d/ye,v=Mr(f,d,c),m=ei(_,p,6,8,c),g=ei(_,p,28,32,c+1),y=ei(_,p,96,88,c+2),b=ei(_,p,192,192,c+3),M=(m-.5)*.62+(g-.5)*.3+(y-.5)*.16+(b-.5)*.08,E=1-Math.min(1,Math.min(p,1-p)*15),I=1-Math.min(1,Math.min(_,1-_)*15),L=v-.5,A=1,k=.5,N=Os[r][0],P=0,D=153,H=126,G=94,K=Os[r][3];if(r==="timber"||r==="veneer"){let Z=r==="timber"?_:p,Q=r==="timber"?p:_,ht=.03*Math.sin(li*Q)+.014*Math.sin(li*(2*Q+Z)),ct=Math.exp(-((Z-.4)**2/.012+(Q-.43)**2/.009)),ut=Math.pow(.5+.5*Math.sin(li*(Z*(r==="veneer"?14:18)+18*ht+.95*ct+.94*m)),3.5),x=Ee((ei(Z+ht,Q,128,6,c)-.7)*4.2);r==="timber"?(A=1.04-ut*.2-x*.36+M*.52+L*.08,k=.46+.22*ut-.32*x+.12*y,P=Ee((m-.54)*2.2+E*.22)*.58,[D,H,G]=[122,126,82],N=Ee(.76+.18*g-ut*.06)):(A=1.03-ut*.14-x*.08+M*.24+L*.04,k=.48+.12*ut-.06*x+.06*y,P=Ee((Math.max(E,I)*.65+g*.55-.92)*2.6)*.55,[D,H,G]=[206,166,112],N=Ee(.38+.12*g+P*.22))}else if(r==="textile"||r==="canvas"){let Z=r==="canvas"?1:1.25,Q=.5+.5*Math.sin(f*Math.PI*.55*Z),ht=.5+.5*Math.cos(d*Math.PI*.55*Z),ct=(Q-.5)*(ht-.5)*2,ut=Math.sin(li*(3*_+.18*Math.sin(li*p)+m*.28));A=1.01+M*.3+ct*.1+L*.04+ut*(r==="canvas"?.07:.04),k=.48+ct*.3+.12*y+ut*.06,P=.14*m+.15*E,[D,H,G]=r==="canvas"?[176,158,125]:[195,180,148],N=Ee(N+.1*(g-.5))}else if(r==="glaze"){let Z=Math.sin(li*(p*34+.08*Math.sin(li*_)+.14*g)),Q=ei(_,p,84,6,c+8);A=1.06+M*.46+Z*.018+L*.04,P=Ee((p-.66)*4.2)*Ee((Q*.48+y*.26+v*.26-.52)*6.5)*.55+Ee((v+.34*y-1.26)*6)*.24,[D,H,G]=[186,168,142],N=Ee(.38+.22*g+.35*P),k=.48+Z*.03+Q*.06+P*.14}else if(r==="rubber"){let Z=Math.pow(.5+.5*Math.sin(li*(p*48+m*1.4)),12)*Ee((y-.45)*3),Q=Ee((p-.68)*2.4+g*.6-.28);A=1.01+M*.36+L*.1,P=.3*Q+.24*E*g+.12*Z,[D,H,G]=[192,158,134],N=Ee(.68+.22*g+.12*P),k=.48+.08*y+Z*.06-.06*Ee((.18-v)*4)}else if(r==="concrete"||r==="stone"){let Z=Ee((.24-v)*4.5)*(.5+.5*y),Q=ei(_,p,24,4,c+5);A=1.07+M*.74+L*.2-.24*Z-(r==="concrete"?.1*Ee((Q-.6)*3):0),P=Ee((g+.45*m-.86)*2.1)*.45,[D,H,G]=r==="stone"?[108,112,72]:[132,120,94],k=.46+y*.2+.22*g-.34*Z,N=Ee(N+.1*(g-.5))}else if(r==="cabbage"){let Z=Math.pow(.5+.5*Math.cos(li*(_*10+p*1.8+.28*m)),6),Q=Ee((g*.44+v*.34+m*.22-.57)*5);A=1.1+M*.46-.14*Z,P=Q*(.38+.58*(1-p)),[D,H,G]=[164,42,16],k=.34+.34*Z+.22*y+.22*Q,N=Ee(.18+.22*g-.08*Q)}else{let Z=r==="iron"?.58:r==="zinc"?.74:r==="enamel"?.76:.9,Q=Ee((.48*g+.34*y+.18*v+.36*Math.max(E,I*.5)-Z)*6),ht=Math.pow(.5+.5*Math.sin(li*(_*68+p*4+.34*m)),18)*Ee((g-.55)*3);if(A=1.02+M*(r==="bakelite"?.12:r==="enamel"?.18:r==="zinc"?.22:.32)+L*.04-ht*.05,[D,H,G]=r==="bakelite"?[176,152,106]:r==="enamel"?[146,102,68]:[136,90,56],P=Q*(r==="bakelite"?.22:.72),r==="enamel"){let ut=Ee((Math.max(E,I*.6)+y*.5-.94)*4.5)*(1-Q);K=Ee(.14+ut*.86-Q*.14),N=Ee(N+.1*(g-.5)+Q*.38-ut*.14)}else r==="zinc"||r==="iron"?(K=Ee(Os[r][3]*(1-Q*.76)+ht*.2),N=Ee(N+.12*(g-.5)+Q*.34-ht*.1)):N=Ee(N+.1*(g-.5)+P*.24);k=.48+.08*y+P*.18-ht*.12}let T=4*(d*ye+f),j=l[0].data,lt=l[1].data,nt=l[2].data,Y=l[3].data,$=l[4].data;j[T]=j[T+1]=j[T+2]=Math.round(Math.min(255,199*A)),j[T+3]=255,lt[T]=lt[T+1]=lt[T+2]=Math.round(255*Ee(k)),lt[T+3]=255,nt[T]=nt[T+1]=nt[T+2]=Math.round(255*Ee(N)),nt[T+3]=255,Y[T]=D,Y[T+1]=H,Y[T+2]=G,Y[T+3]=Math.round(255*Ee(P)),$[T]=$[T+1]=$[T+2]=Math.round(255*Ee(K)),$[T+3]=255}if(o.forEach((d,f)=>d.putImageData(l[f],0,0)),["enamel","rubber","zinc","bakelite","veneer","iron"].includes(r)){let d=o[3],f=o[1],_=o[2],p=o[4],v=r==="rubber"?70:28;for(let m=0;m<v;m++){let g=Mr(m,2,c)*ye,y=Mr(m,3,c)*ye,b=3+Math.pow(Mr(m,4,c),2.8)*24,M=(Mr(m,5,c)-.5)*b*.55,E=(L,A,k)=>{L.strokeStyle=A,L.lineWidth=k,L.beginPath(),L.moveTo(g,y),L.quadraticCurveTo(g+b*.45,y+M*.7+1.2,g+b,y+M),L.stroke()},I=.5+Mr(m,6,c)*.75;E(d,r==="rubber"?"rgba(220,185,160,.28)":r==="enamel"?"rgba(210,196,170,.24)":"rgba(199,181,150,.26)",I),E(f,"rgba(80,80,80,.28)",I),(r==="enamel"||r==="zinc"||r==="iron")&&(E(_,"rgba(95,95,95,.35)",I),E(p,"rgba(220,220,220,.50)",I))}}let h=Rm(e,Os[r][2]),u={albedo:t,relief:e,gloss:n,pigment:i,metal:s,normal:h};return Hh.set(r,u),u}function Bs(r,t,e=!1){let n=new Jn(r);return n.colorSpace=e?sn:yi,n.anisotropy=8,n.wrapS=t?t.wrapS:wn,n.wrapT=t?t.wrapT:wn,t&&(n.repeat.copy(t.repeat),n.offset.copy(t.offset)),n}function St(r,t,{metalness:e,depth:n,flatShading:i,clearcoat:s,clearcoatRoughness:a,normalScale:o,age:l=0,fade:c=0}={}){let h=typeof r=="string"?new An({color:r,flatShading:i??!1}):r,u=h;i!==void 0?u.flatShading=i:typeof r=="string"&&(u.flatShading=!1),(t==="glaze"||s!==void 0)&&(u=new $e({color:h.color.clone(),map:h.map??null,side:h.side,flatShading:i??!1,transparent:h.transparent,opacity:h.opacity,depthWrite:h.depthWrite,metalness:t==="glaze"?.04:h.metalness??0,clearcoat:s??(t==="glaze"?.88:.45),clearcoatRoughness:a??(t==="glaze"?.13:.22),ior:1.52,envMapIntensity:t==="glaze"?1.35:1.15}));let d=u.map,f=Cm(t),_=br(),p=_.getContext("2d");p.fillStyle="#"+u.color.getHexString(),p.fillRect(0,0,ye,ye),d&&p.drawImage(d.image,0,0,ye,ye);let v=p.getImageData(0,0,ye,ye),m=f.albedo.getContext("2d").getImageData(0,0,ye,ye).data;for(let y=0;y<v.data.length;y+=4){let b=m[y]/199;v.data[y]=Math.min(255,v.data[y]*b),v.data[y+1]=Math.min(255,v.data[y+1]*b),v.data[y+2]=Math.min(255,v.data[y+2]*b)}if(p.putImageData(v,0,0),p.drawImage(f.pigment,0,0),l>0||c>0){let y=p.getImageData(0,0,ye,ye),b=y.data,M=Ee(l),E=Ee(c),I=["iron","zinc","enamel"].includes(t),L=t==="veneer"||t==="timber",A=t==="veneer"||I?[104,94,82]:L?[200,167,122]:[239,230,207],k=I||L||t==="bakelite";for(let N=0;N<ye;N++)for(let P=0;P<ye;P++){let D=(N*ye+P)*4,H=P/ye,G=1-N/ye,K=ei(H,G,18,12,67),T=1-Ee(Math.min(H,1-H,G,1-G)*14),j=k?ei(H,G,36,24,67):0,lt=ei(H,G,8,8,71),nt=k&&lt>.6?Ee((j-1+M*(.06+.19*T))*28):0,Y=.35*M*Ee(1-G/.2)*(.48+.52*K),$=I?.3*M*Ee((ei(H,G,56,3,92)-.6)*3):0,Z=.299*b[D]+.587*b[D+1]+.114*b[D+2],Q=E?1+.06*(2*K-1):1;for(let ht=0;ht<3;ht++){let ct=(b[D+ht]*(1-E)+Z*E)*Q;ct=ct*(1-nt)+A[ht]*nt,ct*=1-Y*(1-[107,90,67][ht]/255),b[D+ht]=ct*(1-$)+[138,75,42][ht]*$}}p.putImageData(y,0,0)}u.color.set(16777215),u.map=Bs(_,d,!0),u.bumpMap=Bs(f.relief,d),u.normalMap=Bs(f.normal,d);let g=o??(n?n*320:.65);return u.normalScale=new Ut(g,g),u.roughnessMap=Bs(f.gloss,d),u.roughness=1,u.bumpScale=n??Os[t][1],["enamel","zinc","iron"].includes(t)?(u.metalnessMap=Bs(f.metal,d),u.metalness=e??(t==="enamel"?.58:t==="zinc"?.75:.68)):e!==void 0&&(u.metalness=e),u.userData.surface=t,u}function yl(r){let t=br(),e=t.getContext("2d"),n=e.createImageData(ye,ye),i=n.data;for(let o=0;o<ye;o++)for(let l=0;l<ye;l++){let c=o/(ye-1),h=l/(ye-1)*2-1,u=l/ye,d=o/ye,f=ei(u,d,6,8,r+22),_=ei(u,d,32,38,r),p=Mr(l,o,r),v=Math.abs(h+.035*Math.sin(c*9+r)),m=Da(Ee((c-.72+.085*f+.042*Math.sin(h*9+r))/.2)),g=Math.pow(.5+.5*Math.cos(li*(v*3.1-c*6+.34*f)),8),y=Da(Ee((v-.1+.3*Da(Ee((c-.22)/.55)))*3.8)),b=.5+.5*Math.sin(li*(h*3.2+c*1.4+.42*f)),M=(.23+.77*y)*Ee((f*.38+_*.24+b*.2+.49)*2.4-.42);M*=1-m*(.6+.25*_);let E=M*Ee((p+.42*_-1.08)*4.5),I=Ee((c-.7)/.3),L=[232+(92+24*I-232)*m,216+(103+32*I-216)*m,178+(38+17*I-178)*m],A=[158+34*f,37+17*_,15+10*_],k=1-.24*b**5*(.24+.76*c),N=4*(o*ye+l);for(let P=0;P<3;P++){let D=L[P]*(.88+.15*_+.11*g);i[N+P]=Math.min(255,(D*(1-M)+A[P]*M)*(1-.28*E)*k)}i[N+3]=255}e.putImageData(n,0,0);let s=Bs(t,null,!0),a=St(new An({map:s,side:_e,flatShading:!1}),"cabbage",{clearcoat:.35,clearcoatRoughness:.38,normalScale:.78});return s.dispose(),a}function fd(r={}){let{stage:t,parts:e,part:n,finish:i}=xe("mompe",r),s=r.proportions!=="metric",a=rd();a.wrapT=a.wrapS=wn,a.repeat.set(1.32,1.32);let o=St(vt("#ffffff",{map:a,side:_e,flatShading:!1}),"textile",{normalScale:.35,fade:.05});for(let ct of[o])ct.onBeforeCompile=ut=>{ut.fragmentShader=ut.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  if(!gl_FrontFacing) diffuseColor.rgb*=.42;`)},ct.customProgramCacheKey=()=>"mompe-inner-shade";let l=St(vt("#cc2257",{side:_e,flatShading:!1}),"textile",{normalScale:.42}),c=St("#9a7751","timber",{normalScale:.65,flatShading:!0,age:.55,fade:.16}),h=St("#c49f72","timber",{normalScale:.4}),u=St("#b39a6d","canvas",{normalScale:.55}),d=St("#9f937d","stone",{flatShading:!0,normalScale:.65}),f=vt("#7e894c",{roughness:.82});for(let[ct,ut]of[["L",-.64],["R",.64]]){let x=n("post"+ct,t,ut),w=Et(x,.072,.088,1.6,c,0,.8,0,9),U=w.geometry.attributes.position;for(let C=0;C<U.count;C++){let V=U.getX(C),z=U.getZ(C),st=1+.08*Math.sin(4*Math.atan2(z,V)+U.getY(C)*3);U.setXYZ(C,V*st,U.getY(C),z*st)}w.geometry.computeVertexNormals();for(let C=0;C<5;C++){let V=C*2.4;ie(x,.045,.064,.034,"#6f7a3c",.078*Math.sin(V),.07+C*.073,.078*Math.cos(V),7,4)}w.rotation.z=ut*.045,te(w,.14);for(let[C,V,z]of[[.68,1,.018],[1.06,-1,.016]])ie(x,z*2.1,z*1.8,z*2,"#7b5d40",V*.075,C,.012,10,6);let B=-ut*.045*.72;for(let C=0;C<3;C++){let V=ve(x,new Di(.082,.014,10,24),u,B,1.46+C*.024,0);V.rotation.x=Math.PI/2+(C-1)*.04}let S=Math.sign(ut);pe(x,[[B+S*.065,1.48,.042],[B+S*.09,1.43,.056],[B+S*.104,1.35,.04]],.0095,u,10,7),pe(x,[[B+S*.055,1.46,.052],[B+S*.075,1.4,.066],[B+S*.084,1.33,.058]],.008,u,10,7);for(let C=0;C<6;C++){let V=C*Ot/6+(ut<0?.2:.8),z=.092+C%2*.024,st=ie(x,.078+C%3*.02,.048+C%2*.016,.07,d,z*Math.cos(V),.024,z*Math.sin(V),7,4);st.rotation.y=V}for(let C=0;C<7;C++){let V=C*.85+(ut<0?0:1.2),z=.074*Math.cos(V),st=.074*Math.sin(V);wt(x,[z,.01,st],[z*1.45,.085+C%3*.026,st*1.45],.008,f,5,.001)}}let _=n("line",t,0,1.51),p=ct=>-.133*(1-(ct/.67)**2);for(let ct of[0,Math.PI]){let ut=Array.from({length:101},(x,w)=>{let U=-.67+1.34*w/100,B=U*8*Ot+ct;return[U,p(U)+.005*Math.cos(B),.005*Math.sin(B)]});pe(_,ut,.006,u,120,5)}for(let ct of[-.42,.4]){let ut=p(ct);wt(_,[ct,ut,0],[ct-.014,ut-.028,.006],.0024,u,4,6e-4),wt(_,[ct,ut,0],[ct+.016,ut-.024,-.005],.0024,u,4,6e-4)}let v=s?.24:.202,m=p(v),g=n("pants",_,v,m),y=Le(g,"waist",-v/(s?1.34:1),-.002);g.scale.set(s?1.34:1,s?1.36:1,1),e.pants.waist=y;let b=St(vt("#f07d9f",{side:_e}),"textile",{normalScale:.25}),M=St(vt("#d65a82",{side:_e,flatShading:!1}),"textile",{normalScale:.3,fade:.1}),E=vt("#8e1640",{roughness:.9}),I=v/(s?1.34:1);function L(ct,ut=1){let x=ct.geometry.attributes.position;for(let w=0;w<x.count;w++){let U=x.getX(w),B=x.getY(w),S=x.getZ(w),C=Math.atan2(U/.214,S/.09),V=1+.04*Math.cos(C*24)+.01*Math.sin(C*9),z=Math.exp(-(((Math.abs(U)-I)/.034)**2))*Ht((B+.034)/.036),st=1+.1*Math.cos(Math.PI*U/.43)**2;x.setXYZ(w,U*V,B+.003*Math.sin(C*12)*Ht((B+.02)/.024),S*V*ut*st*(1-.8*z))}return ct.geometry.computeVertexNormals(),ct}let A=L(Bi(y,[[-.054,.214,.092],[-.04,.22,.096],[-.022,.218,.094],[-.006,.219,.093],[.001,.214,.089],[.005,.208,.085]],l,48)),k=L(Bi(y,[[.005,.208,.085],[.001,.203,.081],[-.024,.2,.079],[-.05,.198,.078]],M,48)),N=L(Bi(y,[[-.043,.2235,.0975],[-.039,.2235,.0975]],E,48)),P=[],D=[],H=.89,G=6,K=28,T=.4,j=(ct,ut,x)=>(ct+ut+Math.sqrt((ct-ut)*(ct-ut)+x*x))/2;function lt(ct){let ut=Ht((ct-.84)/.16),x=.204+.128*Ht(ct/.8)-.058*ut,w=-.004+.072*Ht((ct-T)/.48)+.064*ut,U=(.09+.04*Math.sin(Math.PI*Math.min(1,ct/.86)**.9))*(1-.46*ut);return{outer:x,inner:w,depth:U,gather:ut,square:1-Ht((ct-T+.06)/.3)}}let nt=lt(1),Y=(nt.outer+nt.inner)/2;for(let[ct,ut]of[["L",-1],["R",1]]){let B=function(S,C){let{outer:V,inner:z,depth:st,gather:J,square:R}=lt(S),rt=ut*Math.sin(C),q=Math.cos(C),tt=rt>0,it=Math.cos(7*C+2*S+ut*.6),dt=(.1*(1-Ht(S/.26))+.12*J+.035)*it*(tt?1:.5),Tt=(V+z)/2,xt=(V-z)/2,It=tt?1:.28+.72*(1-R),kt=Math.sign(rt)*Math.abs(rt)**It,bt=Math.sign(q)*Math.abs(q)**(tt?1:It),Gt=Tt+xt*kt*(1+dt*.35);tt||(Gt=-j(-Gt,-z,.01*(1-R)+.002));let Bt=st*bt*(1+dt*.5),$t=.008*Math.sin(6*C+S*7+ut)*Math.sin(Math.PI*S),Rt=-.044-H*S+$t,Kt=tt?0:Math.max(0,1-Math.abs(q)/.5);if(Kt>0&&S<T){let jt=Math.min(1,(T-S)/.08);Rt+=(-.044-H*T-Rt)*Math.min(1,Kt/.45)*jt;let Lt=Math.sign(q)*.9*st*(1-Math.max(0,(Kt-.45)/.55));Bt+=(Lt-Bt)*jt}return[ut*Gt,Rt,Bt]},x=[],w=[],U=y;for(let S=0;S<G;S++){let C=ut*.15,V=Le(U,"leg"+ct+S,S?0:C,S?-H/G:-.044,0),z=[],st=[],J=[];for(let q=0;q<4;q++){let tt=(S+q/3)/G;for(let it=0;it<=K;it++){let dt=Math.PI+it*Ot/K,[Tt,xt,It]=B(tt,dt);if(z.push(Tt-C,xt+.044+S*H/G,It),st.push(.5+Tt/.52+.035*Math.sin(2*dt),1+xt/.56),q&&it){let kt=q*(K+1)+it;J.push(kt-K-2,kt,kt-K-1,kt-K-2,kt-1,kt)}}}let R=new be;R.setIndex(J),R.setAttribute("position",new Yt(z,3)),R.setAttribute("uv",new Yt(st,2)),R.computeVertexNormals();let rt=ve(V,R,o);if(w.push(rt),rt.frustumCulled=!1,S===G-1){let q=Bi(V,[[0,.078,.054],[-.025,.082,.057],[-.05,.078,.054]],l,48);q.position.set(ut*Y-C,-H/G+.018,0);let tt=q.geometry.attributes.position;for(let dt=0;dt<tt.count;dt++){let Tt=Math.atan2(tt.getX(dt),tt.getZ(dt)),xt=1+.055*Math.cos(Tt*22);tt.setXYZ(dt,tt.getX(dt)*xt,tt.getY(dt),tt.getZ(dt)*xt)}q.geometry.computeVertexNormals();let it=Et(V,.071,.067,.03,b,ut*Y-C,-H/G+.002,0,20);it.scale.z=.7}x.push(V),U=V}g["leg"+ct]=x,P.push(x),D.push(w)}let $=[];for(let[ct,ut]of[["L",-v],["R",v]]){let x=n("pin"+ct,_,ut,m,0);for(let U of[-.009,.009]){let B=Le(x,"jaw",0,.026,0);ct==="L"&&$.push(B);let S=At(B,.03,.122,.016,.003,h,0,-.001,U,2);S.rotation.x=U*7.5,se(B,.026,.016,.004,"#8f6e49",0,-.042,U*.45)}let w=Et(x,.012,.012,.036,"#7a7368",0,.026,.002,14);w.rotation.z=Math.PI/2;for(let U of[-.017,.017])he(x,.012,.0025,"#635d53",U,.026,.002,16,6).rotation.y=Math.PI/2,pe(x,[[U,.034,.008],[U,.016,.014],[U,-.002,.01]],.0022,"#635d53",8,5)}function Z(ct){return Ve(ot(ct,.12,.32))*(1-Ht(ot(ct,.4,.64)))}let Q=[.16,.22,.28,.32,.35,.38],ht=D.map(ct=>ct[0].geometry.attributes.position.array.slice(0,3*(K+1)));return i(2.5,(ct,ut,x,w)=>{let U=Z(ut)-.07*Zt(ot(ut,0,.12)),B=Ve(ot(ut,.24,.34))*(1-Ht(ot(ut,.6,.83))),S=w*Math.min(1,ct*3);_.rotation.x=.12*U+.02*S*ke(ct,.58),g.rotation.z=.49*B,P.forEach((z,st)=>z.forEach((J,R)=>{let rt=ut-.06*R,q=Z(rt)-.07*Zt(ot(rt,0,.12));J.rotation.x=Q[R]*q+(.05+.04*R)*q*ke(ut*2.5-R*.09,3)+.018*S*ke(ct-R*.12+st*.7,.57)}));let C=new O;D.forEach((z,st)=>{let J=z[0].geometry.attributes.position,R=P[st][0].quaternion.clone().invert();for(let rt=0;rt<=K;rt++)C.fromArray(ht[st],3*rt).applyQuaternion(R),J.setXYZ(rt,C.x,C.y,C.z);for(let rt=0;rt<z.length-1;rt++){let q=z[rt].geometry.attributes.position,tt=z[rt+1].geometry.attributes.position,it=P[st][rt+1];it.updateMatrix();for(let dt=0;dt<=K;dt++)C.fromBufferAttribute(tt,dt).applyMatrix4(it.matrix),q.setXYZ(3*(K+1)+dt,C.x,C.y,C.z);q.needsUpdate=!0,z[rt].geometry.computeVertexNormals(),z[rt].geometry.computeBoundingSphere()}}),e.pinL.position.y=m+.06*B,e.pinL.rotation.z=.6*B;let V=.1*Zt(ot(ut,.83,.862));e.pinL.scale.set(1+V/2,1-V,1+V/2),$.forEach((z,st)=>z.rotation.x=(st?1:-1)*.35*B)})}function md(r={}){let{stage:t,parts:e,part:n,finish:i}=xe("walker-cart",r),s=r.proportions!=="metric",a=n("body",t,0,.155),o=St("#a9a8a0","zinc",{age:.6,fade:.16,metalness:.46,normalScale:.3}),l=St("#8f8e86","iron",{age:.6,metalness:.5,normalScale:.35}),c=St("#433f3a","rubber",{normalScale:.4}),h=St("#855e42","rubber",{normalScale:.35}),u=St("#ad905e","zinc",{metalness:.65,normalScale:.25});function d(x,w,U,B,S,C,V,z){let st=Math.min(.028,U*.42),J=new Ge,R=w/2-st,rt=B/2-st;J.moveTo(-R+st,-rt),J.lineTo(R-st,-rt),J.quadraticCurveTo(R,-rt,R,-rt+st),J.lineTo(R,rt-st),J.quadraticCurveTo(R,rt,R-st,rt),J.lineTo(-R+st,rt),J.quadraticCurveTo(-R,rt,-R,rt-st),J.lineTo(-R,-rt+st),J.quadraticCurveTo(-R,-rt,-R+st,-rt);let q=new je(J,{depth:Math.max(.004,U-2*st),bevelEnabled:!0,bevelSize:st,bevelThickness:st,bevelSegments:4,curveSegments:6});q.rotateX(-Math.PI/2),q.translate(0,-U/2+st,0),q.computeVertexNormals();let tt=q.attributes.uv,it=q.attributes.position;for(let Tt=0;Tt<it.count;Tt++)tt.setXY(Tt,it.getX(Tt)/w+.5+.08*it.getY(Tt)/U,.5+it.getZ(Tt)/B);let dt=new le(q,z);return dt.position.set(S,C,V),dt.name=x.name+"-upholstery",dt.castShadow=dt.receiveShadow=!0,x.add(dt),dt}let f=oe((x,w)=>{x.fillStyle="#34426b",x.fillRect(0,0,w,w);let U=w/256;for(let[B,S,C,V]of[[60,82,34,.18],[180,162,36,1.05],[220,44,24,.75],[46,214,28,1.45]]){x.save(),x.translate(B*U,S*U),x.rotate(V);let z=1.2*C*U;x.strokeStyle="#7a8656",x.lineWidth=3.2*U,x.beginPath(),x.moveTo(0,0),x.quadraticCurveTo(z*.65,z*.65,z*1.15,z*1.05),x.stroke(),x.fillStyle="#7c8856",x.beginPath(),x.ellipse(z*.92,z*.74,13*U,31*U,-.75,0,Ot),x.fill(),x.beginPath(),x.ellipse(z*.45,z*1.04,12*U,26*U,.35,0,Ot),x.fill(),x.fillStyle="#b9ab8a";for(let st=0;st<5;st++)x.rotate(Ot/5),x.beginPath(),x.ellipse(0,-z*.5,z*.42,z*.48,0,0,Ot),x.fill();x.fillStyle="#8d8063",x.beginPath(),x.arc(0,0,6.2*U,0,Ot),x.fill(),x.restore()}},512),_=St(vt("#ffffff",{map:f}),"canvas",{normalScale:.42,fade:.2}),p=St("#2b334f","canvas",{normalScale:.35});for(let x of[-.188,.206])At(a,.472,.258,.018,.006,_,0,.167,x,2);for(let x of[-.228,.228])At(a,.018,.258,.396,.006,_,x,.167,.009,2);se(a,.462,.018,.402,p,0,.042,.009),se(a,.438,.01,.378,"#3a415b",0,.052,.009);let v=n("basketContents",a,0,.058,.009),m=St("#8da356","cabbage",{normalScale:.55});ie(v,.18,.13,.15,m,-.09,.075,-.06,14,10);let g=Et(v,.04,.034,.18,"#ece5ce",.08,.055,-.08,16);g.rotation.z=1.18,g.rotation.y=.3;let y=Et(v,.04,.028,.045,"#7da350",.015,.082,-.06,14);y.rotation.z=1.18,y.rotation.y=.3,At(v,.16,.09,.13,.01,St("#b99768","canvas",{normalScale:.6}),.09,.05,.07,2),At(v,.15,.055,.12,.014,St("#8f4a53","textile",{normalScale:.5}),-.08,.035,.09,2);let b=new $e({color:"#c43928",roughness:.28,clearcoat:.55}),M=new $e({color:"#df6d26",roughness:.32,clearcoat:.45});ie(v,.075,.072,.075,b,-.08,.09,.09,12,8),ie(v,.072,.07,.072,b,-.01,.085,.11,12,8),ie(v,.068,.056,.068,M,.07,.105,.06,12,8);for(let x of[-.24,.24]){let w=At(a,.018,.142,.235,.007,_,x,.146,.015,2);w.rotation.z=Math.sign(x)*.05,pe(a,[[x,.215,-.105],[x+.006*Math.sign(x),.211,0],[x,.215,.135]],.006,_,10,6)}let E=n("lid",a,0,.304,-.194);d(E,.496,.062,.436,0,0,.212,_),At(E,.44,.012,.38,.003,p,0,-.027,.212,1),wt(E,[-.2,-.028,.025],[.2,-.028,.025],.009,l,10),At(E,.046,.078,.016,.004,h,0,-.022,.432,2),Et(E,.01,.01,.01,u,0,-.038,.441,14).rotation.x=Math.PI/2;for(let x of[-.248,.248])wt(a,[x,0,.218],[x,.592,-.198],.0145,o,12),wt(a,[x,0,-.22],[x,.246,.174],.0135,o,12),At(a,.028,.028,.028,.004,l,x,.244,.172,2),wt(a,[x,.018,-.252],[x,.018,.244],.0145,o,12),At(a,.034,.034,.034,.005,l,x,.018,.22,2),At(a,.032,.032,.032,.005,l,x,.018,-.216,2);for(let x of[-.21,.228])wt(a,[-.248,.034,x],[.248,.034,x],.0145,o,12);let I=s?.728:.69,L=s?.515:.498,A=n("handle",a);pe(A,[[-.248,.018,-.216],[-.242,.31,-.135],[-.236,I-.045,-.238],[-.19,I,-.245],[0,I,-.245],[.19,I,-.245],[.236,I-.045,-.238],[.242,.31,-.135],[.248,.018,-.216]],.0165,o,44,12);for(let x of[-.108,.108])wt(A,[x-.088,I,-.245],[x+.088,I,-.245],.025,c,16),he(A,.025,.003,c,x-.086,I,-.245,16,8).rotation.y=Math.PI/2,he(A,.025,.003,c,x+.086,I,-.245,16,8).rotation.y=Math.PI/2;let k=d(A,.416,.172,.05,0,L,-.174,_);k.rotation.x=-.16;for(let x of[-.222,.222]){At(A,.038,.092,.048,.006,l,x,L-.006,-.186,2);let w=Et(A,.012,.012,.014,l,x*1.08,L-.006,-.186,8);w.rotation.z=Math.PI/2}let N=St("#79786f","textile");for(let x of[-1,1])pe(a,[[x*.232,.043,.202],[x*.236,.102,.208],[x*.236,.268,.208],[x*.228,.292,.203]],.004,N,10,6);let P=St("#6a655c","rubber",{age:.32}),D=[];for(let[x,w,U,B]of[["FL",-.244,.224,!0],["FR",.244,.224,!0],["BL",-.248,-.214,!1],["BR",.248,-.214,!1]]){let S=B?s?.092:.085:.105,C=n("wheel"+x,t,w,S,U),V=Le(C,"spin");if(C.spin=V,B){let R=.166-S;Et(C,.026,.026,.022,l,0,R+.012,-.018,16);for(let rt of[-1,1])wt(C,[rt*.037,0,0],[rt*.028,R,-.018],.0095,o,8);At(C,.074,.017,.034,.004,o,0,R,-.018,2)}else for(let R of[-1,1])wt(C,[R*.027,0,0],[R*.023,.082,0],.0095,o,8);let z=Et(V,S,S,B?.061:.05,P,0,0,0,28);z.material=[P,c,c],z.rotation.z=Math.PI/2;let st=Et(V,S*.56,S*.56,B?.066:.054,"#635f56",0,0,0,20);st.rotation.z=Math.PI/2,Et(V,.019,.019,B?.076:.062,u,0,0,0,14).rotation.z=Math.PI/2;let J=B?4:5;for(let R=0;R<J;R++){let rt=R*Ot/J;for(let q of[-1,1])wt(V,[q*(B?.034:.025),0,0],[q*(B?.034:.025),S*.56*Math.cos(rt),S*.56*Math.sin(rt)],.0058,"#7f796d",6)}D.push({swivel:C,R:S})}let H=n("bundle",E,0,.03,.271),G=oe((x,w)=>{x.fillStyle="#a6865d",x.fillRect(0,0,w,w),x.fillStyle="rgba(93,91,48,.47)";for(let U=0;U<w;U+=w/7)x.fillRect(U,0,3,w),x.fillRect(0,U,w,3),x.fillRect(U+7,0,1,w),x.fillRect(0,U+7,w,1);x.fillStyle="rgba(155,134,98,.18)";for(let U=0;U<w;U+=4)x.fillRect(0,U,w,1.3)},512);G.center.set(.5,.5),G.rotation=.36;let K=St(vt("#ffffff",{map:G}),"canvas",{normalScale:.35,flatShading:!0,fade:.16}),j=ie(H,s?.35:.334,.235,.282,K,0,.106,0,18,11),lt=j.geometry.attributes.position;for(let x=0;x<lt.count;x++){let w=lt.getX(x),U=lt.getY(x),B=lt.getZ(x),S=Math.atan2(B,w),C=Math.max(0,U),V=Math.max(0,-U),z=(.07+.14*C)*Math.cos(7*S+U*2.8)+.042*Math.sin(11*S),st=1-.56*C**3;lt.setXYZ(x,w*(1+z)*st-.16*C,U+.12*V**3,B*(1+z)*st+.08*C)}j.geometry.computeVertexNormals(),ie(H,.074,.062,.07,K,-.032,.215,.012,14,8).rotation.set(.16,.34,.23);for(let x of[-1,1])ie(H,.096,.031,.064,K,-.03+x*.046,.22-x*.007,-.003,14,8).rotation.set(-.17,-x*.49,x*.29),pe(H,[[-.033+x*.023,.205,.028],[x*.057,.167,.065],[x*.106,.103,.094]],.008,K,10,6);let Y=e.onions=[],$=vt("#f3efd8",{roughness:.58}),Z=vt("#e8e7c5",{roughness:.55}),Q=vt("#8fb053",{roughness:.5}),ht=vt("#486830",{roughness:.48}),ct=vt("#d8ceb0",{roughness:.75});for(let x=0;x<3;x++){let w=Le(H,"onion"+x,-.003,.208,.015-x*.012),U=[0,0,0],B=ie(w,.03,.024,.024,$,U[0],U[1],U[2],12,8);B.rotation.z=.45;for(let V=0;V<7;V++){let z=V*Ot/7,st=.0075;pe(w,[[U[0]-.008,U[1]-.004,U[2]],[U[0]-.026,U[1]-.012+.006*Math.sin(z),U[2]+st*Math.cos(z)],[U[0]-.044,U[1]-.022+.008*Math.cos(z),U[2]+st*1.3*Math.sin(z)]],.0014,ct,6,5)}let S=[.065,.034,-.005],C=[.105,.054,-.008];wt(w,U,S,.0105,Z,12,.0115),wt(w,S,C,.01,Q,12,.0105);for(let V=0;V<3;V++){let z=(V-1)*.012,st=(V-1)*.013,J=[.197+x*.01+V*.008,.079+x*.017+z,-.018+st];wt(w,C,J,.0095,ht,10,.004),ie(w,.005,.006,.006,"#2d421d",J[0],J[1],J[2],6,4)}Y.push(w)}function ut(x){return x<.1?x*x/(2*.1*(1-.1)):x>1-.1?1-(1-x)**2/(2*.1*(1-.1)):(x-.1/2)/(1-.1)}return i(2,(x,w)=>{let U=-.03*Ht(ot(w,0,.1))+1.03*Fs(ot(w,.1,.4))-ut(ot(w,.7,.95)),B=Ve(ot(w,.4,.43))*(1-Ht(ot(w,.45,.57))),S=Zt(ot(w,.22,.31))+.55*Zt(ot(w,.31,.4)),C=.025*S,V=-.248;t.rotation.order="ZXY",t.rotation.z=C,t.rotation.x=.08*B;let z=t.rotation.x,st=.224,J=st*Math.sin(z),R=.042*Math.abs(Math.sin(z))+.02*Math.abs(Math.sin(C));t.position.set(V*(1-Math.cos(C))-J*Math.sin(C),-V*Math.sin(C)+J*Math.cos(C)+.008*S+R,U+st*(1-Math.cos(z)));let rt=ot(w,.43,.69);D.forEach(({swivel:it,R:dt},Tt)=>{it.spin.rotation.x=U/dt,Tt<2&&(it.rotation.y=(Tt?1:-1)*.25*Ve(ot(w,.4,.43))*ln(rt,3,4)*(1-Ht(rt)))});let q=Ve(ot(w,.4,.44))*(1-Ht(ot(w,.44,.51)));E.rotation.x=-.45*q-.12*Zt(ot(w,.51,.57))-.04*Zt(ot(w,.57,.62)),v.rotation.z=.035*S;let tt=Ve(ot(w,.4,.43))*ln(rt,2.5,4)*(1-Ht(rt));Y.forEach(it=>{it.rotation.y=-.9*tt})})}function Gh(r,t=1){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=i.createImageData(512,512),a=s.data,o=h=>Math.max(0,Math.min(1,h));for(let h=0;h<512;h++)for(let u=0;u<512;u++){let d=h/511,f=u/511*2-1,_=Math.sin(d*18+f*5+r)*.5+.5,p=o(1-Math.abs(f)/(.66-.36*d)),v=o((d-.16)*1.5)*o(Math.abs(f)*1.35+.24*_-.36)*1.45,m=o((d-.35)*2)*(1-p*.62),g=245-10*m+5*p,y=234-14*m*t+8*p,b=182-72*m*t+30*p,M=156+32*_,E=24+16*_,I=10,L=Math.min(.9,v*(.95-.25*t)),A=1-.15*Math.pow(Math.sin(f*15+d*10+r)*.5+.5,4),k=4*(h*512+u);a[k]=Math.min(255,(g*(1-L)+M*L)*A),a[k+1]=Math.min(255,(y*(1-L)+E*L)*A),a[k+2]=Math.min(255,(b*(1-L)+I*L)*A),a[k+3]=255}i.putImageData(s,0,0);let l=new Jn(n);l.colorSpace=sn;let c=St(new An({map:l,side:_e,flatShading:!1}),"cabbage",{clearcoat:.55,clearcoatRoughness:.22,normalScale:.52});return l.dispose(),c}function gd(r={}){let{root:t,stage:e,parts:n,part:i,finish:s}=xe("kimchi",r),a=i("core",e,0,.029),o=n.leaves=[];r.proportions!=="metric"&&a.scale.set(1,1.03,1.02);let l=vt("#efe3bd",{roughness:.4}),c=vt("#f5e59c",{roughness:.34,side:_e}),h=new $e({color:"#a61b0a",roughness:.45,clearcoat:.35,clearcoatRoughness:.14}),u=new $e({color:"#eab082",roughness:.28,clearcoat:.55}),d=new $e({color:"#43642a",roughness:.34,clearcoat:.42}),f=vt("#f2e6c8",{roughness:.45}),_=vt("#e6cfa0",{roughness:.5}),p=Le(a,"innerCore",.015,0,0),v=Et(p,.011,.034,.16,l,.085,0,0,18);v.rotation.z=-Math.PI/2,ie(p,.135,.046,.048,c,.125,0,0,18,10),ie(a,.052,.056,.058,"#dfd0ac",.027,0,0,18,10);let m=ie(a,.012,.049,.051,"#cbb58b",.007,0,0,18,8);m.rotation.x=.18;let g=oe((Y,$)=>{let Z=$/256;Y.fillStyle="#cba66f",Y.fillRect(0,0,$,$);for(let Q=0;Q<10;Q++){Y.beginPath();for(let ht=0;ht<=80;ht++){let ct=ht*Ot/80,ut=$*(.1+Q*.038+.014*Math.sin(5*ct+Q)+.008*Math.sin(11*ct)),x=$*.5+ut*Math.cos(ct),w=$*.5+ut*Math.sin(ct);ht?Y.lineTo(x,w):Y.moveTo(x,w)}Y.strokeStyle=Q%3?"rgba(155,104,54,.48)":"rgba(242,218,168,.84)",Y.lineWidth=(1.8+Q%3)*Z,Y.stroke()}for(let Q=0;Q<2400;Q++){let ht=Q*197%2411/2411*$,ct=(Q*603+Q*Q*19)%2411/2411*$;Y.fillStyle=Q%4?"rgba(242,214,158,.45)":"rgba(128,84,38,.42)",Y.fillRect(ht,ct,1.5*Z,2*Z)}},512),y=ve(a,new Ii(1,24),vt("#ffffff",{map:g}),.0012,0,0);y.rotation.y=-Math.PI/2,y.scale.set(.025,.024,1);let b=Gh(1,1.15),M=[Gh(3,.95),Gh(9,.85)],E=[yl(7),yl(11),yl(15)],I=[],L=[];function A(Y,$,Z,Q,ht,ct,ut,x,w=0){for(let U=0;U<$;U++){let R=function(it,dt){let Tt=Math.sin(it*Math.PI*.86),xt=C?Ht((it-.67)/.33):0,kt=.004*Math.max(0,1-Math.abs(dt)/.18)+.021*xt+(.023+.062*Tt)*Q*(1-w*it**3),bt=S+dt*(.52+.47*Math.sin(it*2.1))+.22*Math.sin(it*4.4+U)*it,Gt=Math.abs(dt)**1.3,$t=(.002+.018*it*it)*Math.sin(it*19+U*1.9+dt*4.5)*Gt*(C?1:.47)+.0025*Math.sin(dt*9+it*14+U),Rt=C?(.006+.009*xt)*Math.cos(dt*10+U*1.4)*it**2:0;return[V*it-.014*Gt+Rt,Math.max(-.027,(kt+$t)*Math.cos(bt)+.048*Tt+.004*Math.sin(it*5+U)),(kt+$t)*Math.sin(bt)]},B=Le(a,Y+U,.015,0,0);x.push(B);let S=U*Ot/$+ht,C=Y==="leaf",V=Z+(C?.033:.02)*Math.sin(U*7.3)+.008*Math.cos(U*2.1);I.push({leaf:B,a:S,spread:Q*.45});let z=[],st=[],J=[];C&&Math.cos(S)>-.3&&L.push({leaf:B,point:new O(...R(.8,.38))});let rt=16,q=10;for(let it=0;it<=rt;it++)for(let dt=0;dt<=q;dt++){let Tt=it/rt,xt=(dt-q/2)/(q/2);if(z.push(...R(Tt,xt)),J.push(dt/q,1-Tt),it&&dt){let It=it*(q+1)+dt;st.push(It-q-2,It-q-1,It,It-q-2,It,It-1)}}let tt=new be;if(tt.setAttribute("uv",new Yt(J,2)),tt.setIndex(st),tt.setAttribute("position",new Yt(z,3)),tt.computeVertexNormals(),ve(B,tt,ct[U%ct.length]),C&&Math.cos(S)>.25)for(let[it,dt,Tt]of[[.43,-.33,u],[.65,.44,d],[.74,-.39,u]]){let xt=R(it,dt),It=R(it+.085,dt*.76);xt[1]+=.002,It[1]+=.002,wt(B,xt,It,Tt===d?.0027:.0023,Tt,5,.0014)}for(let it=0;it<ut;it++){let dt=.26+it/Math.max(1,ut)*.56,Tt=(it%2?1:-1)*(.12+it%3*.17),xt=R(dt,Tt),It=R(Math.min(.95,dt+.13),Tt*.72),kt=ie(B,.048,.011,.024,h,(xt[0]+It[0])*.5,xt[1]*.89,xt[2]*.89,7,5);if(kt.rotation.x=S,it%2===0){let bt=It[0]-xt[0],Gt=(It[1]-xt[1])*.9,Bt=(It[2]-xt[2])*.9,$t=At(B,Math.hypot(bt,Gt,Bt),.005,.006,.001,u,(xt[0]+It[0])*.5,xt[1]*.9,xt[2]*.9,1);$t.rotation.z=Math.atan2(Gt,bt),$t.rotation.y=-Math.atan2(Bt,bt)}else wt(B,[xt[0],xt[1]*.89,xt[2]*.89],[xt[0]+.022,xt[1]*.89,xt[2]*.89],.0034,d,6),ie(B,.0048,.0036,.0045,f,xt[0]+.009,xt[1]*.88,xt[2]*.88,5,3);ie(B,.0028,.0018,.0026,_,It[0],It[1]*.89,It[2]*.89,4,3)}}}let k=n.budLeaves=[];A("budLeaf",5,.175,.34,.4,[b],1,k,.25);let N=n.heartLeaves=[];A("heartLeaf",7,.238,.56,.24,M,2,N,.12);let P=n.midLeaves=[];A("midLeaf",9,.278,.74,.18,M,4,P,.06),A("leaf",10,.314,1.13,0,E,4,o,.13);let D=i("seasoningBits",a);for(let Y=0;Y<24;Y++){let $=Y*2.38,Z=.22+.64*(Y*13%23)/23,Q=.028+.045*Math.sin(Z*Math.PI*.86)-.01*Z*Z,ht=Math.max(-.02,.04*Math.sin(Math.PI*Z*.88)+Q*Math.cos($)),ct=Q*Math.sin($);if(Y%4===0)wt(D,[Z*.31+.016,ht,ct],[Z*.31+.038,ht+.004,ct+.005],.0034,d,6);else if(Y%4===2){let ut=At(D,.034,.0055,.0065,.0012,u,Z*.31+.026,ht*1.01,ct*1.01,1);ut.rotation.y=-$*.25,ut.rotation.z=.15*Math.cos($)}else ie(D,.0065,.0045,.0055,h,Z*.31+.02,ht*1.02,ct*1.02,6,4)}let H=vt("#702d15",{roughness:.72,transparent:!0,opacity:.51,depthWrite:!1});for(let[Y,$,Z]of[[.046,.041,.025],[.078,-.049,.034],[.02,-.012,.025]]){let Q=Et(e,Z,Z,.002,H,Y,.001,$,18),ht=Q.geometry.attributes.position;for(let ct=0;ct<ht.count;ct++){let ut=ht.getX(ct),x=ht.getZ(ct),w=Math.atan2(x,ut),U=.93+.12*Math.cos(3*w+Z*90)+.05*Math.sin(5*w);ht.setXYZ(ct,ut*U,ht.getY(ct),x*U)}Q.geometry.computeVertexNormals(),Q.scale.z=.7}let G=1.6,K=9.8;function T(Y){if(Y<.15)return-.3*Ht(ot(Y,0,.15));if(Y<.55)return-.3+1.9*Ve(ot(Y,.15,.55));let $=ot(Y,.55,.95);return 1.6*ln($,3,5)*(1-Ht($))}function j(Y){a.rotation.y=T(Y);let $=Ve(ot(Y,.16,.54))*(1-Ht(ot(Y,.54,.9)));for(let{leaf:Z,a:Q,spread:ht}of I){let ct=Math.cos(Q),ut=Math.sin(Q),x=$*ht*(ct<0?.2:1);Z.rotation.z=x*Math.max(0,ct),Z.rotation.y=-x*(ct<0&&Math.abs(ut)<.25?.35:ut)}}let lt=Array.from({length:14},(Y,$)=>{let Z=Le(e,"flake"+$,0,.003,0),Q=h.clone();return Q.transparent=!0,Q.depthWrite=!1,ie(Z,.0085,.0045,.007,Q,0,0,0,7,4),Z.visible=!1,{g:Z,material:Q,onset:.21+$*.009,fadeEnd:.9+$*.0036}}),nt=s(G,(Y,$)=>{j($);for(let Z of lt){let{g:Q,material:ht,onset:ct,fadeEnd:ut,origin:x,velocity:w,impact:U,rebound:B}=Z;if(Q.visible=!!x&&$>=ct&&$<ut,ht.opacity=Q.visible?1-Ht(ot($,.85,ut)):0,!Q.visible)continue;let S=($-ct)*G,C=Math.max(0,S-U),V=Math.min(C,2*B/K),st=Math.min(S,U)+.28*V;Q.position.copy(x).addScaledVector(w,st);let R=C>0&&V>=2*B/K?1:0;Q.scale.set(1+.35*R,1-.68*R,1+.35*R),Q.position.y=C>0?.00225*Q.scale.y+B*V-.5*K*V**2:x.y+w.y*S-.5*K*S**2}});return lt.forEach((Y,$)=>{let{point:Z,leaf:Q}=L[$%L.length];function ht(x){return j(x),t.updateMatrixWorld(!0),e.worldToLocal(Z.clone().applyMatrix4(Q.matrixWorld))}let ct=1e-4;Y.origin=ht(Y.onset),Y.velocity=ht(Y.onset+ct).sub(Y.origin).divideScalar(ct*G),Y.velocity.y+=.56+.08*($%4);let ut=Y.velocity.y;Y.impact=(ut+Math.sqrt(ut*ut+2*K*(Y.origin.y-.00225)))/K,Y.rebound=.28*(K*Y.impact-ut)}),nt.update(0),nt}function _d(r={}){let{stage:t,part:e,finish:n}=xe("tiller",r),i=St("#4d7344","enamel",{age:.7,fade:.18,flatShading:!0,metalness:.36,normalScale:.35}),s=St("#7d7768","iron",{metalness:.55,normalScale:.42}),a=St("#60533d","rubber",{age:.7,normalScale:.36}),o=St("#514937","rubber",{age:.6,normalScale:.32}),l=St("#433c32","rubber",{normalScale:.34}),c=St("#8f6142","iron",{metalness:.3,normalScale:.45}),h=r.proportions!=="metric",u=e("chassis",t,0,h?.345:.325);te(At(u,.35,.13,.7,.014,i,0,.055,.28,2),.14);let d=ie(u,.37,.32,.48,"#5f6b4a",0,.04,.07,16,8);wt(u,[-.36,0,0],[.36,0,0],.058,s,16);for(let T of[-.15,.15])wt(u,[T,-.005,.58],[T,.01,.72],.017,s,10);pe(u,[[-.15,.006,.705],[-.12,-.052,.725],[.12,-.052,.725],[.15,.006,.705]],.016,s,12,8);let f=e("engine",u,0,h?.28:.19,h?.46:.6);h&&f.scale.set(1.22,1.25,1.12),te(At(f,.34,.27,.41,.015,l,0,.075,.02,2),.12),At(f,.356,.217,.383,.004,"#2b2822",0,.071,.01,1);for(let T=0;T<6;T++)At(f,.4,.014,.39,.004,s,0,-.024+T*.036,.01,1);At(f,.405,.03,.424,.01,i,0,.208,.002,2);let _=At(f,.393,.153,.417,.052,i,0,.29,.006,3);te(_,.12),Et(f,.056,.064,.026,s,0,.371,.05,8),At(f,.22,.085,.17,.014,s,0,.333,-.14,2);let p=e("radiator",f,0,.12,.305);te(At(p,.4,.362,.2,.036,i,0,-.016,0,3),.1),te(At(p,.383,.07,.207,.026,i,0,.167,-.009,2),.09),Et(p,.045,.048,.027,s,0,.212,-.016,12),At(p,.365,.325,.022,.005,s,0,-.006,.098,2),se(p,.325,.285,.016,"#2b2822",0,-.006,.1),Et(p,.115,.115,.014,"#1c1a16",0,-.006,.104,20).rotation.x=Math.PI/2;for(let T=0;T<8;T++)se(p,.01,.282,.01,s,(T-3.5)*.041,-.006,.112);for(let T=0;T<9;T++)se(p,.32,.009,.008,"#7b7160",0,(T-4)*.032,.114);for(let T of[-.162,.162])for(let j of[-.148,.148])Et(p,.01,.01,.012,s,T,j,.11,6).rotation.x=Math.PI/2;let v=e("flywheel",f,.295,.068,.045);v.rotation.y=Math.PI/2,he(v,.25,.028,s,0,0,0,32,10);for(let T=0;T<6;T++){let j=T*Ot/6;wt(v,[0,0,0],[.244*Math.cos(j),.244*Math.sin(j),0],.018,s,8,.013)}Et(v,.06,.06,.074,c,0,0,0,16).rotation.x=Math.PI/2,Et(v,.028,.028,.092,s,0,0,0,6).rotation.x=Math.PI/2;let m=e("belt",f,v.position.x,v.position.y,v.position.z),g=(.075-f.position.z)/f.scale.z-v.position.z,y=.25*.9,b=.086,M=.12,E=Math.hypot(M,g),I=Math.atan2(M,-g),L=Math.asin((y-b)/E),A=Et(m,b,b,.07,s,.031,M,g,18);A.rotation.z=Math.PI/2;let k=he(m,y,.011,s,.036,0,0,36,6);k.rotation.y=Math.PI/2;for(let T of[.033,.055]){let j=[];for(let[Y,$,Z,Q,ht]of[[0,0,y,I-L,Math.PI+I+L],[M,g,b,Math.PI+I+L,Ot+I-L]])for(let ct=0;ct<=14;ct++){let ut=Q+(ht-Q)*ct/14;j.push(new O(T,Y+Z*Math.cos(ut),$+Z*Math.sin(ut)))}let lt=new mr;j.forEach((Y,$)=>lt.add(new $i(Y,j[($+1)%j.length])));let nt=new le(new ai(lt,72,.008,6,!0),l);nt.castShadow=!0,m.add(nt)}let N=e("exhaust",f,.148,.18,-.185);pe(N,[[0,.02,.04],[0,.09,0],[0,.16,-.01]],.036,s,10,12),Et(N,.042,.046,.28,s,0,.2,-.01,18),Et(N,.046,.048,.1,c,0,.18,-.01,18),he(N,.039,.005,s,0,.34,-.01,20,8).rotation.x=Math.PI/2,Et(N,.034,.034,.012,"#191714",0,.338,-.01,18),h&&(N.scale.y=1.24);let P=e("exhaustCap",N,0,.35,-.038);Et(P,.024,.062,.028,s,0,.018,.028,16),At(P,.014,.012,.038,.002,s,0,-.002,.018,1);for(let T of[-1,1])wt(P,[T*.022,-.01,.028],[T*.022,.012,.028],.005,s,6);let D=e("handlebars",u,0,.108,-.01);h&&D.scale.set(1.02,1.06,.82);for(let T of[-1,1]){let j=[[T*.12,0,0],[T*.18,.12,-.28],[T*.245,.35,-.72],[T*.281,.63,-1.16],[T*.293,.7,-1.33]];pe(D,j,.031,i,24,10),wt(D,j.at(-1),[T*.298,.73,-1.43],.036,l,16);for(let nt=0;nt<4;nt++)he(D,.036,.004,l,T*(.294+nt*.001),.708+nt*.007,-1.35-nt*.022,16,6).rotation.x=1.25;At(D,.044,.044,.048,.006,s,T*.282,.63,-1.18,2),wt(D,[T*.282,.618,-1.18],[T*.29,.57,-1.38],.012,s,8),pe(D,[[T*.282,.612,-1.18],[T*.25,.36,-.93],[T*.18,.16,-.45],[T*.13,.04,-.1]],.006,l,16,6);let lt=At(D,.058,.078,.6,.008,i,T*.176,.185,-.39,2);lt.rotation.x=.46,lt.rotation.y=-T*.12}if(wt(D,[-.195,.225,-.46],[.195,.225,-.46],.015,i,10),wt(D,[0,.077,-.21],[0,.36,-.34],.01,s,10),ie(D,.048,.048,.048,l,0,.36,-.34,14,8),h){let T=ie(u,.42,.33,.64,i,0,.26,-.04,18,10);T.rotation.x=-.27,wt(u,[.08,.36,-.12],[.1,.65,-.3],.011,s,10),At(u,.042,.054,.032,.008,"#b2553a",.1,.65,-.3,2)}for(let[T,j]of[["L",-1],["R",1]]){let lt=e("wheel"+T,t,j*(h?.381:.35),u.position.y);lt.rotation.y=Math.PI/2;let nt=h?1.44:1.13;lt.scale.set(nt,nt,h?1.18:1);let Y=Se(lt,[[.142,-.074],[.176,-.098],[.245,-.099],[.276,-.067],[.276,.067],[.245,.099],[.176,.098],[.142,.074]],l,32);Y.rotation.x=Math.PI/2,Et(lt,.154,.154,.044,i,0,0,0,28).rotation.x=Math.PI/2,he(lt,.164,.022,i,0,0,j*.014,28,8),Et(lt,.074,.084,.114,i,0,0,0,8).rotation.x=Math.PI/2;for(let $=0;$<6;$++){let Z=$*Ot/6;Et(lt,.013,.013,.026,s,.106*Math.cos(Z),.106*Math.sin(Z),j*.028,6).rotation.x=Math.PI/2}for(let $=0;$<15;$++){let Z=($+(j<0?.5:0))*Ot/15;for(let Q of[-1,1]){let ht=At(lt,.046,.033,.117,.008,($+Q)%3===0?o:a,.277*Math.sin(Z),.277*Math.cos(Z),Q*.042,1);ht.rotation.z=-Z,ht.rotateY(Q*.62),ht.rotateX(-Q*.19)}}}let H=[];for(let T=0;T<6;T++){let j=Le(N,"puff"+T,0,.35),lt=vt(["#2e2b27","#47433c","#605b53","#787369","#8f8a80","#3a3631"][T],{transparent:!0,depthWrite:!1}),nt=T===5?.105:.04+T*.002;for(let[Y,$,Z,Q]of[[0,0,0,1],[.32,.21,.09,.82],[-.25,.18,-.18,.74],[.04,.34,.23,.68]])ie(j,nt*Q,nt*Q,nt*Q,lt,Y*nt,$*nt,Z*nt,10,7);H.push([j,lt])}let G=[.2,.298,.396,.494,.592,.69],K=f.position.y;return n(2.5,(T,j)=>{let lt=ot(j,.08,.2),nt=ot(j,.2,.69),Y=ot(j,.69,.85),$=Ot*4*(.06*lt**2+.49*nt+.16*(Y-.5*Y**2))/.63;v.rotation.z=(j<.85?$:0)-.6*Zt(ot(j,0,.08));let Z=lt*(1-Y);f.position.y=K+.004*Z*ke(j,35),D.rotation.x=.02*Z*ke(j,35);let Q=G.reduce((ct,ut)=>ct+Zt(ot(j,ut,ut+.048)),0);f.rotation.x=.02*Q;let ht=ot(j,.69,.88);u.rotation.x=.05*Ht(ot(j,.68,.69))*ln(ht,2,5)*(1-Ht(ht)),P.rotation.x=-.5*Q,H.forEach(([ct,ut],x)=>{let w=ot(j,G[x],G[x]+.24);ct.visible=w>0&&w<1,ut.opacity=ct.visible?.7*(1-w):0,ct.visible&&(ct.position.set(.12*w,.344+w*(x===5?.49:.31),-.01),ct.scale.setScalar((.6+.4*Math.min(1,w/.2))*(1+1.5*w)))})})}function vd(r={}){let{stage:t,part:e,finish:n}=xe("village-speaker",r),i=e("pole"),s=St("#a09682","concrete",{flatShading:!0,age:.45,fade:.16,normalScale:.55}),a=St("#87643e","timber",{normalScale:.62}),o=St("#918a7f","zinc",{flatShading:!0,age:.5,fade:.16,metalness:.56,normalScale:.25}),l=vt("#5d5950",{roughness:.74,side:_e}),c=St("#8c5d3d","iron",{metalness:.35,normalScale:.5}),h=new $e({color:"#efe9d8",roughness:.22,clearcoat:.55,clearcoatRoughness:.15}),u=r.proportions!=="metric",d=u?.208:.132,f=u?.242:.164,_=2.08,p=P=>f+(d-f)*(P/_);te(Se(i,[[.001,0],[f,0],[p(2.02),2.02],[d*.95,2.065],[d*.78,_],[.001,_]],s,18),.12),pe(i,[[.045,_-.02,-.01],[.055,_+.11,-.01],[0,_+.14,-.01],[-.055,_+.11,-.01],[-.045,_-.02,-.01]],.012,c,16,8);let v=oe((P,D)=>{P.fillStyle="#e4af1f",P.fillRect(0,0,D,D),P.fillStyle="#35322b";let H=D/4;for(let G=-3;G<8;G++)P.beginPath(),P.moveTo(G*H,0),P.lineTo(G*H+H*.46,0),P.lineTo(G*H-D+H*.46,D),P.lineTo(G*H-D,D),P.fill()},512);v.wrapS=wn,v.wrapT=Ri,Et(i,p(.73)+.005,p(.31)+.005,.42,St(vt("#ffffff",{map:v}),"concrete",{flatShading:!0,age:.45,normalScale:.65}),0,.52,0,18);for(let P of[.92,1.58,1.9]){let D=p(P)+.005;Et(i,D,D,.036,c,0,P,0,24);for(let H of[-.09,.09])Et(i,.015,.015,.018,c,H,P,D,6).rotation.x=Math.PI/2}let m=u?1.56:1.72,g=e("crossarm",i,0,m);te(At(g,u?1.56:.92,.125,.165,.01,a,0,0,0,2),.15);for(let P of[-1,1]){wt(g,[P*.08,-.34,0],[P*(u?.55:.36),-.034,0],.038,a,10),Et(g,.018,.018,.02,c,P*(u?.66:.38),0,.085,6).rotation.x=Math.PI/2;for(let D=0;D<2;D++)Et(g,.038-D*.005,.038-D*.005,.034,h,P*.27,.082+D*.034,0,20);Et(g,.02,.02,.022,h,P*.27,.13,0,16)}let y=p(1.08)+.014,b=e("sign",i,0,1.08,y);At(b,.45,.24,.024,.005,c,0,0,0,2);let M=oe((P,D)=>{P.fillStyle="#c5ae80",P.fillRect(0,0,D,D),P.strokeStyle="#7b5234",P.lineWidth=16,P.strokeRect(8,8,D-16,D-16),P.fillStyle="#2e2820",P.textAlign="center",P.textBaseline="middle",P.save(),P.scale(1,1.88),P.font='bold 104px "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "NanumGothic", sans-serif',P.fillText("\uB9C8\uC744\uBC29\uC1A1",D/2,D/3.7,D*.86),P.restore(),P.fillStyle="#efe8d6";for(let H=0;H<8;H++)P.fillRect(18+H*67%(D-40),H%2?10:D-17,4+H%5,3+H%3)},512);se(b,.415,.21,.004,St(vt("#ffffff",{map:M}),"enamel",{normalScale:.45}),0,0,.012);for(let P of[-.185,.185])for(let D of[-.085,.085])Et(b,.01,.01,.008,c,P,D,.015,6).rotation.x=Math.PI/2;At(b,.22,.038,.018,.003,c,0,0,-.016,1);let E=[],I=[],L=[];for(let[P,D]of[["hornA",-1],["hornB",1]]){let H=D*(u?.585:.32),G=.063,K=u?D<0?.328:.303:.227,T=D<0?-.31:1.43,j=e(P,g,H,G,0);j.rotation.y=T,At(j,.129,.022,.115,.005,c,0,.01,0,2);let lt=K-G;for(let x of[-.055,.055])wt(j,[x,.018,0],[x,lt,-.018],.014,c,8),Et(j,.02,.02,.025,c,x,lt,-.018,8).rotation.z=Math.PI/2;let nt=Le(j,"bell",0,lt);j.bell=nt;let $=Se(nt,[[.034,-.105],[.064,-.082],[.06,.025],[.076,.098],[.12,.168],[.16,.216],[.166,.232],[.154,.234]],o,8);$.material.side=_e,$.rotation.x=Math.PI/2,Se(nt,[[.154,.234],[.108,.165],[.062,.092],[.034,.05]],l,8).rotation.x=Math.PI/2;let Z=Et(nt,.062,.065,.166,o,0,0,-.105,16);Z.rotation.x=Math.PI/2,he(nt,.16,.006,o,0,0,.232,8,6),Et(nt,.026,.042,.075,o,0,0,.12,14).rotation.x=Math.PI/2,he(nt,.046,.007,vt("#2c2924",{roughness:.85}),0,0,.045,20,8),Et(nt,.03,.03,.025,vt("#3b3730",{roughness:.7}),0,0,.025,16).rotation.x=Math.PI/2;let Q=u?D<0?1.5:1.34:1.2,ht=u?D<0?1.95:1.67:1.48,ct=u?D<0?1.84:1.59:1.48,ut=-.2*Q;Et(j,.016,.019,.046*Q,c,0,lt,ut+.012*Q,10).rotation.x=Math.PI/2,nt.scale.set(ht,ct,Q),E.push({bell:nt,sx:ht,sy:ct}),L.push([D,H+ut*Math.sin(T),K,ut*Math.cos(T)]);for(let x=0;x<4;x++){let w=Le(nt,"soundRing"+x),U=vt("#d9c27f",{transparent:!0,opacity:0,depthWrite:!1});he(w,.159,.005,U,0,0,0,24,6),I.push([w,U,x])}}let A=e("cables",g),k=(P,D,H=.01)=>{let G=p(m+P)+H;return[G*Math.sin(D),P,G*Math.cos(D)]};for(let[P,D,H,G]of L){let K=P*.27;P<0?pe(A,[[D,H,G],[D,H-.135,G*.9],[K,.112,-.02],[K,.105,.048],[.1,.06,p(m+.06)+.018],k(-.06,.95,.016),k(-.24,1.22,.012),k(-.52,1.24,.012),k(-.78,1.24,.012)],.008,"#3a362f",32,8):pe(A,[[D,H,G],[D*.94,H-.13,G-.03],[K,.112,.01],[K,.105,.045],k(-.04,1.18,.015),k(-.24,1.32,.012),k(-.52,1.34,.012),k(-.78,1.34,.012)],.008,"#3a362f",28,8)}for(let P of[-.24,-.5,-.74]){let D=m+P,H=1.28,G=p(D)+.011,K=At(i,.056,.022,.024,.003,c,G*Math.sin(H),D,G*Math.cos(H),1);K.rotation.y=H}let N=[.1,.22,.34,.5];return n(2,(P,D)=>{let H=N.reduce((G,K)=>G+Ve(ot(D,K,K+.018))*(1-Ht(ot(D,K+.018,K+.11))),0);g.rotation.z=.005*H;for(let{bell:G,sx:K,sy:T}of E)G.position.z=-.012*H+.001*Ht(ot(D,.04,.08))*(1-Ht(ot(D,.08,.1))),G.scale.x=K*(1+.08*H),G.scale.y=T*(1+.08*H);I.forEach(([G,K,T])=>{let j=ot(D,N[T],N[T]+.39);G.visible=j>0&&j<1,K.opacity=G.visible?.66*(1-j):0,G.visible&&(G.position.z=.236+j*.5,G.scale.setScalar(1+j*1.55))})})}function yd(r={}){let{stage:t,part:e,finish:n}=xe("jangdok",r),i=r.proportions!=="metric",s=e("platform");s.scale.set(1.15,i?1.25:1,1.15);let a=["#847560","#92836c","#786b56","#9b8c74"].map(b=>St(b,"stone",{flatShading:!0,normalScale:.95})),o=St("#737e41","concrete",{normalScale:.85}),l=vt("#748640",{roughness:.78});[[[-.42,-.16,.31,.26,.052,.12],[-.11,-.17,.33,.28,.055,-.08],[.22,-.15,.34,.28,.052,.07],[.49,-.14,.25,.26,.048,-.14],[-.4,.16,.29,.27,.05,-.09],[-.09,.18,.34,.28,.055,.06],[.24,.17,.32,.27,.052,-.07],[.49,.16,.24,.24,.046,.11]],[[-.39,-.14,.3,.26,.056,-.06],[-.08,-.15,.32,.27,.058,.08],[.24,-.14,.33,.28,.056,-.05],[.47,-.12,.23,.25,.05,.1],[-.37,.14,.28,.26,.054,.07],[-.06,.16,.33,.28,.058,-.05],[.25,.15,.31,.26,.054,.08],[.47,.14,.21,.22,.048,-.12]]].forEach((b,M)=>{b.forEach(([E,I,L,A,k,N],P)=>{let H=new Ge;for(let nt=0;nt<8;nt++){let Y=nt*Ot/8,$=1+.11*Math.sin(nt*3.1+P*2.7+M*4.1)+.06*Math.cos(nt*5.3+P),Z=L*.56*$*Math.cos(Y),Q=A*.68*$*Math.sin(Y);nt===0?H.moveTo(Z,Q):H.lineTo(Z,Q)}H.closePath();let G=new je(H,{depth:k,bevelEnabled:!0,bevelThickness:.009,bevelSize:.007,bevelSegments:1,curveSegments:1});G.rotateX(-Math.PI/2);let K=ve(s,G,a[(P+M*2)%4],E*1.1,.014+M*.064,I*1.6);K.rotation.y=N;let T=K.geometry.attributes.position,j=K.geometry.attributes.uv,lt=K.geometry.attributes.normal;for(let nt=0;nt<T.count;nt++){let Y=T.getX(nt),$=T.getY(nt),Z=T.getZ(nt);T.setY(nt,$+.005*Math.sin(Y*14+Z*11+P))}K.geometry.computeVertexNormals();for(let nt=0;nt<T.count;nt++){let Y=Math.abs(lt.getY(nt))>.62,$=Math.abs(lt.getZ(nt))>.58;j.setXY(nt,.5+(Y||$?T.getX(nt):T.getZ(nt))*2.5,.48+(Y?T.getZ(nt):T.getY(nt))*2.5)}te(K,.15)})});for(let[b,M,E,I,L]of[[-.24,.068,.24,.09,.06],[.08,.066,.26,.11,.05],[.35,.068,.22,.08,.06],[-.46,.058,.02,.08,.09]])ie(s,I,.024,L,o,b,M,E,10,5);for(let[b,M]of[[-.52,-.22],[-.5,.2],[.5,.22],[.48,-.2]])for(let E=0;E<6;E++){let I=E*.95;wt(s,[b,.03,M],[b+.038*Math.cos(I),.115+E%3*.025,M+.038*Math.sin(I)],.0065,l,5,.001)}let h=[],u=i?[.62,.5,.34]:[.75,.55,.4],d=i?[[-.345,-.13],[.298,-.165],[.028,.275]]:[[-.3,-.125],[.285,-.15],[.02,.23]],f=i?[.31,.25,.18]:[.265,.215,.163],_=["L","M","S"],p=St("#9c8056","canvas",{normalScale:.55}),v,m,g;for(let b=0;b<3;b++){let M=u[b],E=f[b],[I,L]=d[b],A=e("jar"+_[b],t,I,i?.168:.116,L),k=St(vt(["#4c2818","#563120","#4f2a1b"][b],{side:_e}),"glaze",{age:.38,fade:.16,flatShading:!0,clearcoat:.55,clearcoatRoughness:.48,normalScale:.18}),N=St(vt(["#643d29","#6d4631","#663f2b"][b],{side:_e}),"glaze",{flatShading:!0,clearcoat:.47,clearcoatRoughness:.38,normalScale:.22}),P=k.map.image.getContext("2d"),D=k.map.image.width;for(let j=0;j<14;j++){let lt=D*(j+.25*Math.sin(3*j))/14,nt=D*.28,Y=D*(.08+.1*(.5+.5*Math.cos(j*7))),$=P.createLinearGradient(0,nt,0,nt+Y);$.addColorStop(0,"rgba(216,207,192,.25)"),$.addColorStop(1,"rgba(216,207,192,0)"),P.fillStyle=$,P.fillRect(lt,nt,2+j%4,Y)}let H=[[.02,0],[.55,.008],[.71,.06],[.86,.22],[.96,.38],[1,.6],[.98,.64],[.9,.76],[.77,.85],[.71,.88],[.74,.9],[.72,.92],[.61,.92],[.61,.86],[.64,.78]];te(Se(A,H.map(([j,lt])=>[j*E,lt*M]),k,18),.08);for(let j of[.49,.53,.73]){let lt=H.findIndex(([,ht])=>ht>=j),[nt,Y]=H[lt-1],[$,Z]=H[lt],Q=(nt+($-nt)*(j-Y)/(Z-Y))*E;Se(A,[[Q,j*M-.004],[Q+.0022,j*M],[Q,j*M+.005]],k,18)}let G=e("lid"+_[b],A,0,.902*M);h.push(G);let K=Se(G,[[.001,-.016*M],[.56*E,-.016*M],[.58*E,-.003*M],[.77*E,0],[.85*E,.014*M],[.8*E,.046*M],[.6*E,.082*M],[.22*E,.09*M],[.001,.09*M]],N,18),T=K.geometry.attributes.position;for(let j=0;j<T.count;j++){let lt=T.getX(j),nt=T.getY(j),Y=T.getZ(j);[1,8,14].includes(j%19)&&Math.hypot(lt,Y)>.76*E&&T.setXYZ(j,lt*.96,nt-.009,Y*.96)}if(K.geometry.computeVertexNormals(),Et(G,.17*E,.13*E,.056*M,N,0,.108*M,0,24),b===0){let j=new $e({color:"#1c0d07",roughness:.08,clearcoat:.55,clearcoatRoughness:.05,ior:1.45});Et(A,.64*E,.64*E,.022*M,j,0,.76*M,0,32);let lt=St("#242220","stone",{flatShading:!0,normalScale:.7}),nt=Et(A,.028,.032,.11,lt,-.03,.775*M,.02,7);nt.rotation.z=1.42,nt.rotation.y=.45;let Y=new $e({color:"#a62014",roughness:.26,clearcoat:.5});pe(A,[[.03,.778*M,-.02],[.055,.782*M,.015],[.075,.776*M,.045]],.008,Y,8,6),pe(A,[[-.04,.777*M,-.05],[-.015,.781*M,-.075],[.015,.776*M,-.082]],.007,Y,8,6)}else if(b===1){let j=oe((nt,Y)=>{nt.fillStyle="#86180d",nt.fillRect(0,0,Y,Y);for(let $=0;$<9;$++)nt.strokeStyle=$%2?"rgba(175,38,16,.38)":"rgba(95,12,6,.36)",nt.lineWidth=14,nt.beginPath(),nt.arc(Y/2,Y/2,16+$*24,0,Ot),nt.stroke()},256),lt=new $e({map:j,roughness:.18,clearcoat:.55,clearcoatRoughness:.12});Et(A,.64*E,.64*E,.022*M,lt,0,.76*M,0,32)}else{let j=oe((nt,Y)=>{nt.fillStyle="#8c592a",nt.fillRect(0,0,Y,Y);for(let $=0;$<420;$++){let Z=$*137%251/251*Y,Q=$*293%251/251*Y;nt.fillStyle=$%3?"rgba(168,116,58,.45)":"rgba(96,54,22,.42)",nt.beginPath(),nt.arc(Z,Q,2+$%5,0,Ot),nt.fill()}},256),lt=St(vt("#ffffff",{map:j}),"concrete",{normalScale:.55});Et(A,.64*E,.64*E,.022*M,lt,0,.76*M,0,32)}if(b===0){v=e("cloth",G);let j=[],lt=[],nt=[],Y=48,$=7;for(let Q=0;Q<$;Q++){let ht=Q/($-1);for(let ct=0;ct<Y;ct++){let ut=ct*Ot/Y,x=.023*Math.cos(ut*10)+.011*Math.sin(ut*16),w=[.001,.18,.23,.6,.8,.87,.895][Q],U=[.075,.075,.06,.052,.032,.012,0][Q],B=Q===$-1?.018*M-.05+.003*Math.sin(6*ut):U*M+.002,S=E*(w+(Q===$-1?.35*x:0));if(j.push(S*Math.sin(ut),B,S*Math.cos(ut)),nt.push(ct/Y,ht),Q){let C=Q*Y+ct,V=Q*Y+(ct+1)%Y;lt.push(C-Y,C,V,V,V-Y,C-Y)}}}let Z=new be;Z.setAttribute("uv",new Yt(nt,2)),Z.setAttribute("position",new Yt(j,3)),m=Z.attributes.position,g=m.array.slice(),Z.setIndex(lt),Z.computeVertexNormals(),ve(v,Z,St(vt("#d9cfb4",{side:_e,flatShading:!1}),"canvas",{normalScale:.35})),he(v,E*.858,.0095,p,0,-.016,0,40,10).rotation.x=Math.PI/2,ie(v,.017,.014,.015,p,.078,-.016,.206,8,6);for(let Q of[-1,1])pe(v,[[.078,-.016,.202],[.078+Q*.046,.01,.218],[.076+Q*.058,-.024,.222],[.078,-.018,.208],[.082+Q*.028,-.096,.234],[.086+Q*.038,-.178,.244]],.0085,p,16,8)}}let y=h.map(b=>b.position.y);return n(2,(b,M,E,I)=>{h.forEach((A,k)=>{let N=[.27,.16,.06][k],P=[.64,.71,.78][k],D=Ve(ot(M,N,N+.13))*(1-Fs(ot(M,N+.13,P))),H=Zt(ot(M,P,P+.078)),G=Zt(ot(M,P+.078,P+.132));A.position.y=y[k]+[.18,.13,.09][k]*D+.012*H+.004*G,A.rotation.x=.2*D*ke(M+k*.21,2.4)+.035*H,A.rotation.z=.13*D*ke(M+k*.31,3.2)-.02*G-.015*Zt(ot(M,N-.045,N));let K=.04*Zt(ot(M,P,P+.04));A.scale.set(1+K/2,1-K,1+K/2)});let L=v.children[0].geometry.attributes.uv;for(let A=0;A<m.count;A++){let k=Math.max(0,2*L.getY(A)-1),N=I*.006*k*ke(b,.2)*Math.cos(L.getX(A)*Ot);m.setX(A,g[3*A]+N)}m.needsUpdate=!0})}function xd(r={}){let{stage:t,part:e,finish:n}=xe("darai",r),i=e("basin"),s=e("rim",i),a=e("dustPuffs",t);r.proportions==="metric"&&t.scale.set(.4/.412,1,.4/.412);let o=oe((y,b)=>{let M=b,E=b;y.fillStyle="#bd3128",y.fillRect(0,0,M,E);let I=y.createLinearGradient(0,0,0,E);I.addColorStop(0,"rgba(92,48,36,.38)"),I.addColorStop(.24,"rgba(189,49,40,0)"),I.addColorStop(.45,"rgba(220,165,140,.14)"),I.addColorStop(.6,"rgba(189,49,40,0)"),I.addColorStop(1,"rgba(107,90,67,.35)"),y.fillStyle=I,y.fillRect(0,0,M,E);let L=A=>A-Math.floor(A);for(let A=0;A<2200;A++){let k=L(Math.sin(A*17.7)*43873)*M,N=L(Math.sin(A*7.3+.2)*6313),P=Math.sin(k/M*Ot*4)*.003*E+Math.cos(k/M*Ot*9)*.002*E,D=E*.25+P+(N-.5)*E*.018;Math.sin(k*.04)+N<-.35||(y.fillStyle=A%4?"rgba(218,184,168,.36)":"rgba(235,208,194,.52)",y.fillRect(k,D,1.5+A%2,1.5+A%2))}for(let A=0;A<360;A++){let k=L(Math.sin(A*31.1)*19381)*M,N=(.1+.86*L(Math.sin(A*13.7)*8219))*E,P=10+L(Math.sin(A*5.9)*4311)*44,D=L(Math.sin(A*23.3)*9913)*Ot;y.strokeStyle=A%3?"rgba(232,188,168,.28)":"rgba(155,48,38,.22)",y.lineWidth=.8+A%2*.5,y.beginPath(),y.moveTo(k,N),y.lineTo(k+Math.cos(D)*P,N+Math.sin(D)*P*.5),y.stroke()}},1024),l=St(vt("#ffffff",{map:o,side:_e,flatShading:!1}),"rubber",{age:.5,fade:.18,normalScale:.16}),c=St(vt("#bf332a",{side:_e,flatShading:!1}),"rubber",{age:.4,fade:.18,normalScale:.18});function h(y,b=!1){let M=y.geometry.attributes.position;for(let E=0;E<M.count;E++){let I=M.getX(E),L=M.getY(E),A=M.getZ(E),k=Math.atan2(I,A),N=Math.pow(Math.max(0,L)/.3,2),P=N*(.01*Math.cos(3*k+.65)+.007*Math.sin(5*k)),D=I*(1+P),H=L+N*(.0045*Math.sin(k*3)+.0025*Math.cos(k*5)),G=A*(1+P),K=Math.exp(-Math.pow(k-2.4,2)/.09)*N*.018;if(H-=K,b){let T=Math.hypot(I,A);E%11>=2&&E%11<=5&&(D+=.004*Math.cos(16*k)*Math.sin(k),G+=.004*Math.cos(16*k)*Math.cos(k));let j=Math.exp(-((k-.62)**2/.025+(L-.095)**2/.0012))*(T>.28?1:0);D-=Math.sin(k)*j*.014,G-=Math.cos(k)*j*.014}M.setXYZ(E,D,H,G)}y.geometry.computeVertexNormals(),te(y,.08)}h(Se(i,[[.001,0],[.264,0],[.282,.009],[.293,.035],[.373,.265],[.389,.285],[.367,.28],[.352,.251],[.275,.047],[.26,.027],[.001,.026]],l,48),!0),h(Se(s,[[.369,.27],[.391,.265],[.412,.277],[.412,.301],[.394,.31],[.372,.306],[.364,.288],[.368,.276]],c,48),!1);for(let y of[.252,.165]){let b=he(i,y,.0055,c,0,.003,0,48,8);b.rotation.x=Math.PI/2}for(let y=0;y<8;y++){let b=y*Ot/8;wt(i,[.03*Math.sin(b),.002,.03*Math.cos(b)],[.25*Math.sin(b),.002,.25*Math.cos(b)],.004,c,6)}Et(i,.022,.024,.005,c,0,.002,0,16);let u=[];for(let y=0;y<4;y++){let b=Le(a,"dust"+y,0,.027),M=vt("#bdac8e",{transparent:!0,depthWrite:!1});for(let[E,I,L,A]of[[0,0,0,.095],[.04,.02,.02,.065],[-.035,.015,-.02,.06]])ie(b,A,A*.58,A*.8,M,E,I,L,10,6);u.push([b,M])}i.updateMatrixWorld(!0);let d=[];i.traverse(y=>{if(!y.isMesh)return;let b=y.geometry.attributes.position;for(let M=0;M<b.count;M++)d.push(new O().fromBufferAttribute(b,M).applyMatrix4(y.matrixWorld))});let f=Math.min(...d.map(y=>y.y)),_=new O(0,1,0),p=new O(0,0,1),v=new bn,m=new bn,g=new O;return n(2.5,(y,b)=>{let M=ot(b,.19,.8),E=1.2*Ht(ot(b,.07,.23))*(1-M)-.07*Zt(ot(b,0,.07)),I=Ot*5*Fs(M);v.setFromAxisAngle(_,I),m.setFromAxisAngle(p,E),i.quaternion.copy(v).multiply(m).multiply(v.invert());let L=.1*Zt(ot(b,.8,.832));if(i.scale.set(1+L/2,1-L,1+L/2),E||L){g.copy(_).applyQuaternion(v.copy(i.quaternion).invert()).multiply(i.scale);let A=1/0;for(let k of d)A=Math.min(A,g.dot(k));i.position.y=f-A}u.forEach(([A,k],N)=>{let P=ot(b,.8+N*.008,.925+N*.008);if(A.visible=P>0&&P<1,k.opacity=A.visible?.6*(1-P):0,!A.visible)return;let D=N*Ot/4+.3;A.position.set((.32+.16*P)*Math.sin(D),.027+.06*P,(.32+.16*P)*Math.cos(D)),A.scale.setScalar(.5+P)})})}function Md(r={}){let{stage:t,parts:e,part:n,finish:i}=xe("crt-tv",r),s=St("#966443","veneer",{age:.62,fade:.16,flatShading:!0,normalScale:.24});for(let Y of[s.map,s.normalMap,s.bumpMap,s.roughnessMap])Y.center.set(.5,.5),Y.rotation=Math.PI/2,Y.repeat.set(3,3);let a=St("#aa967b","enamel",{metalness:.36,normalScale:.28}),o=St("#3d3a31","bakelite",{normalScale:.25}),l=St("#bbb7aa","zinc",{metalness:.7,normalScale:.25}),c=St("#7d7a72","zinc",{metalness:.62,normalScale:.28}),h=n("cabinet");r.proportions!=="metric"&&(h.scale.y=1.145),te(At(h,.7,.53,.478,.016,s,0,.44,-.012,3),.06),At(h,.55,.36,.014,.004,"#6d523c",0,.438,-.255,2);for(let Y=0;Y<14;Y++)se(h,.012,.072,.004,"#3e362c",(Y-6.5)*.029,.531,-.263);for(let Y of[-.035,.035])Et(h,.005,.005,.008,l,Y,.31,-.264,8).rotation.x=Math.PI/2;Et(h,.012,.012,.014,o,-.16,.3,-.264,10).rotation.x=Math.PI/2;let u=n("internals",h,0,.44,-.02),d=Et(u,.045,.165,.22,vt("#3b3e42",{roughness:.45}),-.077,0,-.06,24);d.rotation.x=Math.PI/2;let f=Et(u,.055,.065,.065,vt("#9e542a",{metalness:.45,roughness:.38}),-.077,0,-.15,20);f.rotation.x=Math.PI/2,At(u,.38,.012,.22,.003,vt("#346b46",{roughness:.55}),.02,-.14,-.04,1);for(let[Y,$,Z]of[[.12,-.08,.06],[.06,-.02,.045],[.16,.02,.055]])Et(u,.016,.016,Z,l,Y,-.14+Z/2,$,12);Et(u,.045,.022,.03,vt("#262420",{roughness:.85}),.246,-.11,.2,18).rotation.x=Math.PI/2;let _=e.legs=[];for(let Y of[-1,1])for(let $ of[-1,1]){let Z=Le(h,"leg"+_.length,Y*.256,.191,$*.17);wt(Z,[0,0,0],[Y*.038,-.172,$*.027],.034,s,14,.021),wt(Z,[Y*.033,-.152,$*.023],[Y*.04,-.19,$*.029],.024,o,14,.021),_.push(Z)}let p=n("screen",h,-.077,.445,.247);At(h,.516,.442,.024,.008,a,-.077,.445,.232,2),At(h,.472,.396,.02,.008,vt("#786954",{roughness:.52}),-.077,.445,.236,2);let v=[],m=[],g=[[.257,.222,.002],[.244,.208,.014],[.232,.192,.021],[.226,.186,.024]],y=48;for(let Y=0;Y<g.length;Y++){let[$,Z,Q]=g[Y];for(let ht=0;ht<y;ht++){let ct=ht*Ot/y,ut=Math.cos(ct),x=Math.sin(ct);if(v.push($*Math.sign(ut)*Math.pow(Math.abs(ut),.31),Z*Math.sign(x)*Math.pow(Math.abs(x),.31),Q),Y){let w=(Y-1)*y+ht,U=(Y-1)*y+(ht+1)%y;m.push(w,U,U+y,w,U+y,w+y)}}}let b=new be;b.setAttribute("position",new Yt(v,3)),b.setIndex(m),b.computeVertexNormals(),ve(p,b,vt("#93836b",{side:_e,metalness:.18,roughness:.52}),0,0,-.01);let M=oe(()=>{},64);M.magFilter=Dn,M.minFilter=Mn,M.wrapT=wn;let E=M.image.getContext("2d"),I=E.createImageData(64,64),L="",A=new $e({color:"#cbfff0",map:M,emissive:"#7cdcd0",emissiveMap:M,emissiveIntensity:.52,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.06,ior:1.52,envMapIntensity:1.6}),k=[],N=[],P=[],D=48;for(let Y=0;Y<6;Y++){let $=[.001,.32,.58,.78,.92,1][Y];for(let Z=0;Z<D;Z++){let Q=Ot*Z/D,ht=Math.cos(Q),ct=Math.sin(Q),ut=Math.sign(ht)*Math.pow(Math.abs(ht),.4)*$,x=Math.sign(ct)*Math.pow(Math.abs(ct),.4)*$;if(k.push(ut*.231,x*.19,.01+.032*(1-$*$)),N.push((ut+1)/2,(x+1)/2),Y){let w=(Y-1)*D+Z,U=(Y-1)*D+(Z+1)%D;P.push(w,w+D,U+D,w,U+D,U)}}}let H=new be;H.setAttribute("position",new Yt(k,3)),H.setAttribute("uv",new Yt(N,2)),H.setIndex(P),H.computeVertexNormals(),ve(p,H,A),At(h,.118,.436,.022,.005,a,.245,.446,.232,2);let G=[];for(let[Y,$]of[["A",.596],["B",.503]]){let Z=n("dial"+Y,h,.246,$,.247);Et(Z,.041,.044,.022,o,0,0,0,24).rotation.x=Math.PI/2,Et(Z,.035,.037,.02,"#bdb096",0,0,.015,24).rotation.x=Math.PI/2,At(Z,.013,.054,.014,.003,"#7a6b5b",0,0,.028,2).rotation.z=-.55,G.push(Z)}for(let Y of[.596,.503])for(let $=0;$<11;$++){let Z=($/10*1.55-.775)*Math.PI,Q=se(h,.0025,.0075,.002,"#4e4334",.246+.046*Math.sin(Z),Y+.046*Math.cos(Z),.245);Q.rotation.z=-Z}let K=n("buttons",h,.244,.421,.249);At(K,.094,.025,.008,.002,o,0,0,-.004,1);for(let Y=0;Y<4;Y++)At(K,.017,.019,.015,.003,"#dfd3b8",(Y-1.5)*.022,0,.002,2);At(h,.098,.124,.01,.003,o,.246,.332,.249,2);for(let Y=0;Y<9;Y++)se(h,.094,.0042,.014,"#8c7f69",.246,.276+Y*.014,.255);for(let Y=0;Y<4;Y++){let $=Y%2?.294:.197,Z=Y<2?.642:.454;Et(h,.0045,.0045,.006,l,$,Z,.246,10).rotation.x=Math.PI/2}let T=Et(h,.048,.068,.034,c,0,.718,-.015,4);T.rotation.y=Math.PI/4,T.scale.set(1.45,1,1),At(h,.128,.01,.092,.003,c,0,.704,-.015,2);for(let Y of[-.052,.052])for(let $ of[-.034,.034])Et(h,.004,.004,.008,o,Y,.711,$-.015,8);let j=[];for(let[Y,$]of[["L",-1],["R",1]]){let Z=n("antenna"+Y,h,$*.032,.732,-.014),Q=Le(Z,"middle",$*.052,.082,-.01),ht=Le(Q,"tip",$*.04,.064,-.008);wt(Z,[0,0,0],[$*.052,.082,-.01],.01,l,12,.008),wt(Q,[0,0,0],[$*.04,.064,-.008],.0065,l,12,.0052),wt(ht,[0,0,0],[$*.032,.052,-.006],.004,l,10,.0032),ie(ht,.014,.014,.014,l,$*.032,.052,-.006,10,6),j.push([Z,Q,ht])}let lt=[];h.updateMatrixWorld(!0);for(let Y of _){let $=Y.children[1],Z=$.geometry.attributes.position;for(let Q=0;Q<Z.count;Q++)lt.push(new O().fromBufferAttribute(Z,Q).applyMatrix4($.matrixWorld))}let nt=Math.min(...lt.map(Y=>Y.y));return i(2,(Y,$)=>{let Q=.1*Zt(ot($,.12,.49))-.03*Zt(ot($,.49,.65))+.01*Zt(ot($,.65,.77))-.008*Zt(ot($,0,.12)),ht=Math.sin(Q),ct=Math.cos(Q),ut=Q>=0?-.294:.294;h.rotation.z=Q,h.position.x=ut*(1-ct)+nt*ht,h.position.y=nt-Math.min(...lt.map(S=>S.y*ct+S.x*ht)),j.forEach((S,C)=>S.forEach((V,z)=>{let st=ot($,.13+z*.04,.79+z*.04);V.rotation.z=(C?1:-1)*[.1,.18,.28][z]*Math.sin(5*Math.PI*st)*Math.exp(-3*st)*(1-Ht(st))})),G[0].rotation.z=.487*Ve(ot($,.515,.535))*(1-Ht(ot($,.75,.92)));let x=$>=.52&&$<.72,w=$>=.49&&$<.52;A.color.set(x?"#ffffff":"#cbfff0"),A.emissive.set(x?"#ffffff":"#7cdcd0"),M.offset.y=$>=.12&&$<.49?2*ot($,.12,.49):0;let U=Math.floor((Y+($?$*2:0))*12),B=x?"bars":w?"flash":"n"+U;if(B!==L){if(L=B,w)E.fillStyle="#f8fff3",E.fillRect(0,0,64,64);else if(x)["#bfbfbf","#bfbf00","#00bfbf","#00bf00","#bf00bf","#bf0000","#0000bf"].forEach((S,C)=>{E.fillStyle=S,E.fillRect(C*64/7,0,10,64)});else{let S=(U+1)*97321;for(let C=0;C<4096;C++){S=Math.imul(S,1664525)+1013904223>>>0;let V=(S>>>24)/255,z=C%64,st=Math.floor(C/64),J=1-.28*((z/32-1)**2+(st/32-1)**2),R=(.92+.08*Math.sin((st+U*($?9:1))*.22))*J;I.data.set([(20+V*62)*R,(108+V*122)*R,(102+V*114)*R,255],C*4)}E.putImageData(I,0,0)}M.needsUpdate=!0}})}function bd(r={}){let{stage:t,part:e,finish:n}=xe("rice-cooker",r),i=e("body"),s="#e2cc98",a=St(s,"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),o=St("#7d744b","bakelite",{normalScale:.22}),l=St("#a49b89","zinc",{metalness:.58,normalScale:.28}),c=St("#936444","iron",{metalness:.3,normalScale:.45});r.proportions!=="metric"&&(i.scale.y=1.18);for(let T of[-.09,.09])for(let j of[-.07,.07])Et(i,.02,.015,.022,o,T,.011,j,14);te(Se(i,[[.001,.018],[.131,.018],[.149,.03],[.155,.052],[.156,.177],[.15,.19],[.142,.194]],a,18),.05);let h=oe((T,j)=>{T.fillStyle="#8d887a",T.fillRect(0,0,j,j),T.strokeStyle="rgba(235,230,215,.48)",T.lineWidth=3;for(let lt of[j*.28,j*.46,j*.64])T.beginPath(),T.moveTo(j*.18,lt),T.lineTo(j*.36,lt),T.stroke(),T.beginPath(),T.moveTo(j*.68,lt),T.lineTo(j*.86,lt),T.stroke()},256),u=vt("#ffffff",{map:h,metalness:.46,roughness:.44,side:_e});Se(i,[[.143,.193],[.138,.19],[.129,.169],[.116,.057],[.089,.043],[.001,.043]],u,40);let d=oe((T,j)=>{T.fillStyle="#f6f3e8",T.fillRect(0,0,j,j);for(let lt=0;lt<2200;lt++){let nt=lt*173%509/509*j,Y=lt*311%509/509*j,$=lt%12*Ot/12;T.save(),T.translate(nt,Y),T.rotate($),T.fillStyle=lt%3?"rgba(255,255,252,.85)":"rgba(222,216,198,.62)",T.beginPath(),T.ellipse(0,0,5.2,2.5,0,0,Ot),T.fill(),T.restore()}},512),f=new $e({map:d,bumpMap:d,bumpScale:.0028,roughness:.28,clearcoat:.55,clearcoatRoughness:.2}),_=e("riceMound",i,0,.124,0),p=ie(_,.252,.11,.252,f,0,0,0,28,14),v=p.geometry.attributes.position;for(let T=0;T<v.count;T++){let j=v.getX(T),lt=v.getY(T),nt=v.getZ(T);lt>0&&v.setY(T,lt+.004*Math.sin(j*55)*Math.cos(nt*55))}p.geometry.computeVertexNormals();let m=e("flowerBand",i),g=oe((T,j)=>{let lt=j,nt=j;T.fillStyle=s,T.fillRect(0,0,lt,nt),T.fillStyle="#78794e",T.fillRect(0,nt*.07,lt,nt*.028),T.fillRect(0,nt*.9,lt,nt*.028),T.strokeStyle="#828152",T.lineWidth=7,T.beginPath(),T.moveTo(0,nt*.62),T.bezierCurveTo(lt*.28,nt*.74,lt*.54,nt*.48,lt,nt*.62),T.stroke();let Y=.1*i.scale.y*4/(Ot*.1572),$=(Z,Q,ht,ct)=>{T.save(),T.translate(Z,Q),T.scale(Y,1),T.fillStyle="#7d804c",T.beginPath(),T.ellipse(ht*.95*ct,ht*.42,ht*.24,ht*.54,-.75*ct,0,Ot),T.fill(),T.beginPath(),T.ellipse(-ht*.88*ct,ht*.3,ht*.2,ht*.46,.65*ct,0,Ot),T.fill(),T.fillStyle="#e0651c";for(let ut=0;ut<5;ut++)T.save(),T.rotate(ut*Ot/5),T.beginPath(),T.ellipse(0,-ht*.5,ht*.34,ht*.43,0,0,Ot),T.fill(),T.restore();T.fillStyle="#dfd1a7",T.beginPath(),T.arc(0,0,ht*.2,0,Ot),T.fill(),T.restore()};$(lt*.19,nt*.5,nt*.36,1),$(lt*.55,nt*.55,nt*.3,-1),$(lt*.83,nt*.49,nt*.22,1)},1024);g.wrapS=wn,g.repeat.x=4,g.offset.x=.12,Se(m,[[.1566,.066],[.1572,.166]],St(vt("#ffffff",{map:g}),"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),18);let y=e("lid",i,0,.188,-.144);Se(y,[[.001,-.004],[.153,-.004],[.158,.004],[.154,.016],[.142,.035],[.108,.051],[.046,.058],[.001,.059]],a,18,0,0,.144),Se(y,[[.152,-.008],[.158,-.006],[.159,.003],[.154,.009]],l,18,0,0,.144);let b=vt("#bcb7aa",{metalness:.7,roughness:.28});Et(y,.13,.13,.005,b,0,-.004,.144,36),Et(y,.014,.014,.008,b,0,-.007,.144,12),ve(y,new Di(.134,.0055,8,36),vt("#3a3832",{roughness:.68}),0,-.005,.144).rotation.x=Math.PI/2,At(y,.038,.018,.018,.003,l,0,-.002,0,2),Et(i,.012,.012,.048,l,0,.188,-.152,12).rotation.z=Math.PI/2,At(y,.036,.024,.014,.003,o,0,.006,.297,2);let M=e("handle",i,0,.168,0),E=new mr,I=(T,j)=>new O(T,j,0),L=[I(-.188,0),I(-.153,.197),I(.153,.197),I(.188,0)],A=L[0];for(let T=1;T<=2;T++){let j=L[T],lt=j.clone().addScaledVector(L[T-1].clone().sub(j).normalize(),.012),nt=j.clone().addScaledVector(L[T+1].clone().sub(j).normalize(),.012);E.add(new $i(A,lt)),E.add(new Dr(lt,j,nt)),A=nt}E.add(new $i(A,L[3])),ve(M,new ai(E,48,.012,10,!1),o);let k=St("#885a3e","veneer",{age:.35,normalScale:.18});Et(M,.017,.017,.148,k,0,.197,0,16).rotation.z=Math.PI/2;for(let T of[-1,1])At(i,.05,.06,.012,.003,l,T*.159,.159,0,2).rotation.y=Math.PI/2,Et(M,.014,.014,.032,o,T*.176,0,0,16).rotation.z=Math.PI/2;let N=e("vent",y,.055,.05,.12);Et(N,.026,.028,.007,c,0,.002,0,20),Et(N,.02,.022,.025,l,0,.014,0,20);for(let T=0;T<8;T++){let j=T*Ot/8,lt=se(N,.0038,.014,.003,"#3e3b32",.0205*Math.sin(j),.014,.0205*Math.cos(j));lt.rotation.y=j}let P=e("button",i,0,.056,.153);At(P,.08,.085,.016,.006,o,0,0,0,2),At(P,.04,.018,.018,.004,"#e6d7ae",0,-.014,.01,2);let D=e("lamp",P,0,.014,.01),H=new $e({color:"#fa8f3b",emissive:"#f47418",emissiveIntensity:.75,roughness:.18,clearcoat:.55});At(D,.026,.012,.006,.002,H,0,0,0,2);let G=e("steam",N),K=[];for(let T=0;T<10;T++){let j=Le(G,"wisp"+T),lt=vt("#fff5dc",{transparent:!0,depthWrite:!1});ie(j,.031,.042,.03,lt,0,0,0,10,6),K.push([j,lt])}return n(2,(T,j,lt,nt)=>{let Y=Ht(ot(j,.05,.16))*(1-Ht(ot(j,.46,.5)));y.position.y=.188+.004*Y*Math.abs(ke(j,22));let $=Ve(ot(j,.53,.6)),Z=ot(j,.6,.82);y.rotation.x=-.52*$*Math.max(0,ln(Z,1.3,4))*(1-Ht(Z));let Q=ot(j,.82,.95);M.rotation.x=.12*Y*ke(j,16)-.5*Ht(ot(j,.5,.55))*ln(Q,3,5)*(1-Ht(Q)),H.emissiveIntensity=.75+.34*Y*ke(j*2,2),K.forEach(([ht,ct],ut)=>{let x=lt&&j>=.46&&j<.9,w=x?ot(j,.46+ut*.009,.8+ut*.009):(T*.45+ut/3)%1,U=nt;if(ht.visible=w>0&&w<1&&(x||ut<3&&U>0),ct.opacity=ht.visible?(x?.45:.23*U)*Math.sin(Math.PI*w)*(1-.5*w):0,!ht.visible)return;let B=(1+.3*Math.sin(ut*2.4))*(x?1:.48);ht.position.set(.03*w*Math.sin(w*7+ut),.027+w*(x?.23:.082),.03*w*Math.cos(w*5+ut)),ht.scale.setScalar(B*(.6+1.6*w))})})}function Sd(r={}){let{stage:t,parts:e,part:n,finish:i}=xe("stand-fan",r),s=St("#8dbda2","enamel",{age:.48,fade:.18,flatShading:!0,metalness:.3,normalScale:.26}),a=St("#e2d6b3","bakelite",{normalScale:.22}),o=St("#b6b0a3","zinc",{metalness:.65,normalScale:.28}),l=St("#4d4941","rubber",{normalScale:.35}),c=St("#8c6b43","iron",{metalness:.48,normalScale:.3}),h=r.proportions!=="metric",u=n("base");te(Se(u,[[.001,.008],[.17,.008],[.19,.018],[.194,.034],[.186,.058],[.15,.08],[.052,.094],[.001,.095]],s,18),.07),Se(u,[[.172,.006],[.188,.014],[.191,.021]],l,18),Et(u,.155,.155,.006,vt("#36332d",{metalness:.55,roughness:.6}),0,.005,0,32),Et(u,.016,.016,.01,o,0,.003,0,6);for(let T of[.7,2.4,4,5.5])Et(u,.018,.016,.01,l,.152*Math.cos(T),.005,.152*Math.sin(T),10);let d=e.keys=[],f=At(u,.17,.026,.064,.003,"#6d7e70",0,.073,.107,2);f.rotation.x=.26;for(let T=0;T<4;T++){let j=Le(u,"key"+T,(T-1.5)*.04,.088,.107);At(j,.034,.016,.05,.003,T===0?"#d5c59c":a,0,0,0,2),j.rotation.x=.26,d.push(j)}if(h)for(let T of u.children)T.isMesh?(T.scale.x*=1.22,T.scale.z*=1.22,T.scale.y*=1.18,T.position.y*=1.18):(T.position.x*=1.18,T.position.z*=1.18,T.position.y*=1.18);let _=n("pole",u,0,h?.104:.088,-.036);Et(_,.038,.054,.058,s,0,.028,0,28),Et(_,.031,.035,.235,a,0,.158,0,28),Et(_,.039,.04,.048,s,0,.268,0,24),he(_,.039,.0035,s,0,.29,0,24,8).rotation.x=Math.PI/2,he(_,.04,.0035,s,0,.246,0,24,8).rotation.x=Math.PI/2;let p=h?.472:.8,v=.28,m=p+.018,g=m-v;Et(_,h?.023:.02,h?.025:.021,g,o,0,v+g/2,0,24);let y=n("head",_,0,p,0);h&&y.scale.setScalar(1.4);let b=n("tilt",y,0,.09,0),M=n("motor",b),E=Se(M,[[.001,-.1],[.064,-.1],[.073,-.092],[.073,-.002],[.066,.025],[.044,.042],[.001,.044]],s,18);E.rotation.x=Math.PI/2,Et(M,.038,.038,.04,vt("#93542d",{metalness:.45,roughness:.45}),0,0,-.058,18).rotation.x=Math.PI/2,Et(M,.008,.008,.042,o,0,0,.048,12).rotation.x=Math.PI/2,Et(M,.02,.02,.012,vt("#b4995f",{metalness:.6}),0,0,.04,16).rotation.x=Math.PI/2,Et(M,.011,.011,.012,o,0,.066,-.06,14),Et(M,.018,.014,.024,a,0,.08,-.06,16);for(let T=0;T<6;T++){let j=T*Ot/6;se(M,.0028,.02,.0028,a,.0155*Math.sin(j),.08,-.06+.0155*Math.cos(j)).rotation.y=j}for(let T=0;T<8;T++){let j=(T-3.5)*.32,lt=se(M,.0045,.018,.0025,"#485749",.056*Math.sin(j),.056*Math.cos(j),.016);lt.rotation.z=-j,lt.rotateX(-.38)}for(let T=0;T<10;T++){let j=T*Ot/10,lt=se(M,.0042,.018,.002,"#485749",.052*Math.sin(j),.052*Math.cos(j),-.101);lt.rotation.z=-j,lt.rotateX(.4)}let I=n("blades",b,0,0,.058),L=new $e({color:"#e3d5a4",transparent:!0,opacity:.72,roughness:.2,clearcoat:.52,clearcoatRoughness:.16,side:_e,depthWrite:!1});for(let T=0;T<3;T++){let j=Le(I,"blade"+T);j.rotation.z=T*Ot/3;let lt=new Ge;lt.moveTo(.011,.016),lt.bezierCurveTo(.022,.078,.066,.168,.01,.176),lt.bezierCurveTo(-.05,.188,-.108,.138,-.098,.104),lt.bezierCurveTo(-.082,.068,-.028,.062,-.012,.014),lt.closePath();let nt=new je(lt,{depth:.0035,bevelEnabled:!0,bevelThickness:.001,bevelSize:.001,bevelSegments:2,curveSegments:14});ve(j,nt,L).rotation.y=.22}let A=vt("#e3d5a4",{transparent:!0,opacity:.25,depthWrite:!1,side:_e});ve(b,new Ii(.183,32),A,0,0,.086);let k=n("guard",b,0,0,.066);for(let[T,j]of[[.198,0],[.17,.042],[.102,.06],[.184,-.028]])he(k,T,.0023,o,0,0,j,48,8);for(let T=0;T<14;T++){let j=T*Ot/14,lt=(nt,Y)=>[nt*Math.sin(j),nt*Math.cos(j),Y];for(let[nt,Y,$,Z]of[[.05,.064,.17,.042],[.17,.042,.198,0],[.198,0,.184,-.028],[.184,-.028,.058,-.046]])wt(k,lt(nt,Y),lt($,Z),.0028,o,6)}Se(k,[[.001,.074],[.038,.073],[.044,.067],[.042,.055],[.001,.053]],s,36).rotation.x=Math.PI/2,he(k,.041,.0021,o,0,0,.071,32,8);for(let T of[0,Math.PI/2,Math.PI,1.5*Math.PI]){let j=At(k,.0085,.013,.014,.0018,o,.198*Math.sin(T),.198*Math.cos(T),-.001,1);j.rotation.z=-T,Et(k,.0032,.0032,.004,a,.201*Math.sin(T),.201*Math.cos(T),.004,8).rotation.x=Math.PI/2}let N=Le(y,"tiltBracket");Et(N,.028,.03,.04,a,0,.002,0,20),he(N,.029,.003,o,0,-.016,0,20,8).rotation.x=Math.PI/2;for(let T of[-1,1]){pe(N,[[0,.01,0],[T*.044,.014,0],[T*.08,.038,0],[T*.092,.09,0]],.009,a,16,10);let j=Et(M,.017,.017,.038,a,T*.08,0,0,16);j.rotation.z=Math.PI/2;let lt=Et(M,.011,.011,.012,c,T*.1,0,0,12);lt.rotation.z=Math.PI/2}let P=d[2].position.y;b.rotation.x=-.14;let D=0,H=0,G=0,K=0;return i(2,(T,j,lt)=>{let nt=Ve(ot(j,.18,.3))*(1-Ht(ot(j,.76,.95)));d[2].position.y=P-.009*Ht(ot(j,.1,.18))*(1-Ht(ot(j,.74,.85)));let Y=Zt(ot(j,.3,.48)),$=Zt(ot(j,.48,.62)),Z=.08*(Zt(ot(j,.48,.52))+Zt(ot(j,.62,.66)));u.position.set(0,.05*Y+.025*$,-.02*nt),u.scale.set(1+Z/2,1-Z,1+Z/2),y.rotation.y=.611*ke(T,.117)+(lt?D-.611*ke(G,.117):0),b.rotation.x=-.14+.19*Y+.1*$;let Q=Ht(ot(j,.18,.88));I.rotation.z=lt?H-Ot*(4*(T-G)+7*Q):K-Ot*4*T,L.opacity=.72-.37*nt,A.opacity=.25+.2*nt},T=>{D=y.rotation.y,H=I.rotation.z,G=T,K=H+Ot*4*T-Ot*7})}var tr={cream:14207400,creamLight:14997172,grey:10133667,greyDark:7304567,blue:5219289,blueDark:3834548,wear:14270322,recess:3485478},Vh=["#fbf9f2","#f6f2e6","#f1ecdc","#fdfcf8","#e9dfc4"],Vn=.4,cn=.32,Oe={foot:.04,bandB:.055,lowerTop:.2,bandM:.218,upperTop:.56,rimTop:.578},Td=.12;function Pm(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ci={out:r=>1-(1-r)**3,inOut:r=>r<.5?4*r**3:1-(-2*r+2)**3/2,back:r=>1+(2.2+1)*(r-1)**3+2.2*(r-1)**2},Im=r=>Math.min(1,Math.max(0,r)),Bn=(r,t,e)=>Im((r-t)/(e-t));function Lm(r=.0055,t=.0024,e=.0026){let n=new be,i=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],s=[],a=[];for(let[o,l,c]of i){s.push(o*r,l*t,c*e);let h=new O(o/r,l/t,c/e).normalize();a.push(h.x,h.y,h.z)}return n.setAttribute("position",new Yt(s,3)),n.setAttribute("normal",new Yt(a,3)),n.setIndex([0,2,4,0,4,3,0,3,5,0,5,2,1,4,2,1,3,4,1,5,3,1,2,5]),n}function Ed(r={}){let t=Pm(r.seed??7),e=[],n=(F,et={})=>{let pt=new An({color:F,flatShading:!0,roughness:.82,...et});return e.push(pt),pt},i={cream:n(tr.cream,{vertexColors:!0}),lid:n(tr.creamLight,{vertexColors:!0}),grey:n(tr.grey,{metalness:.45,roughness:.5}),greyDark:n(tr.greyDark,{metalness:.4,roughness:.6}),blue:n(tr.blue,{roughness:.55}),blueDark:n(tr.blueDark,{roughness:.7}),wear:n(tr.wear,{roughness:.7}),recess:n(tr.recess,{roughness:1}),grain:new An({color:16777215,roughness:.45,metalness:0,emissive:2761752,emissiveIntensity:.25})};e.push(i.grain);let s=F=>(e.push(F),F),a=(F,et=.05)=>{let pt=F.attributes.position,Pt=pt.count,zt=new Float32Array(Pt*3),gt=!F.index,Nt=new O,qt=new O,ne=new O,Qt=new O;for(let Xt=0;Xt<Pt;Xt++){let Te=1-t()*et;zt.set([Te,Te,Te*.985],Xt*3)}if(gt){for(let Xt=0;Xt<Pt;Xt+=3)if(Nt.fromBufferAttribute(pt,Xt),qt.fromBufferAttribute(pt,Xt+1),ne.fromBufferAttribute(pt,Xt+2),Qt.subVectors(ne,qt).cross(Nt.clone().sub(qt)).normalize(),Math.abs(Qt.x)>.3&&Math.abs(Qt.z)>.3)for(let Te=0;Te<3;Te++){let ze=.55+t()*.45;zt.set([1.02*ze+(1-ze),.95*ze+(1-ze)*.98,.66*ze+(1-ze)*.96],(Xt+Te)*3)}}return F.setAttribute("color",new Ln(zt,3)),F},o=(F,et,pt,Pt,zt=0,gt=0,Nt=0,qt)=>{let ne=s(new Kn(F,et,pt));Pt.vertexColors&&a(ne);let Qt=new le(ne,Pt);return Qt.position.set(zt,gt,Nt),(qt||u).add(Qt),Qt},l=(F,et,pt,Pt,zt,gt,Nt,qt)=>{let ne=new Ge,Qt=F/2,Xt=pt/2;ne.moveTo(-Qt+Pt,-Xt),ne.lineTo(Qt-Pt,-Xt),ne.lineTo(Qt,-Xt+Pt),ne.lineTo(Qt,Xt-Pt),ne.lineTo(Qt-Pt,Xt),ne.lineTo(-Qt+Pt,Xt),ne.lineTo(-Qt,Xt-Pt),ne.lineTo(-Qt,-Xt+Pt),ne.closePath();let Te=s(new je(ne,{depth:et,bevelEnabled:!1}));Te.rotateX(-Math.PI/2),zt.vertexColors&&a(Te);let ze=new le(Te,zt);return ze.position.y=gt,ze.name=qt||"",(Nt||u).add(ze),ze},c=(F,et,pt,Pt,zt=!0)=>{let gt=document.createElement("canvas");gt.width=F,gt.height=et,pt(gt.getContext("2d"),F,et);let Nt=new Jn(gt);return Nt.colorSpace=sn,zt&&(Nt.magFilter=Dn),Pt&&(Nt.wrapS=Nt.wrapT=wn),e.push(Nt),Nt},h=(F,et,pt,Pt,zt,gt)=>{F.fillStyle=gt,F.fillRect(0,0,et,pt);for(let Nt=0;Nt<Pt;Nt++){let qt=t()*et,ne=t()*pt,Qt=t()*Math.PI,Xt=zt*(.8+t()*.4);F.save(),F.translate(qt,ne),F.rotate(Qt),F.fillStyle="rgba(80,70,50,.25)",F.beginPath(),F.ellipse(.6,.8,Xt,Xt*.45,0,0,7),F.fill(),F.fillStyle=Vh[Math.floor(t()*Vh.length)],F.beginPath(),F.ellipse(0,0,Xt,Xt*.45,0,0,7),F.fill(),F.fillStyle="rgba(255,255,255,.8)",F.beginPath(),F.ellipse(-Xt*.25,-Xt*.12,Xt*.35,Xt*.12,0,0,7),F.fill(),F.restore()}},u=new on;u.name="riceDispenser";let d=new on;d.name="body",u.add(d);let f={body:d};for(let[F,et]of[[-1,-1],[1,-1],[-1,1],[1,1]])l(.062,Oe.foot,.062,.012,i.cream,0,d).position.set(F*(Vn/2-.05),0,et*(cn/2-.05));l(Vn+.012,Oe.bandB-Oe.foot,cn+.012,.02,i.grey,Oe.foot,d,"bandBottom"),l(Vn,Oe.lowerTop-Oe.bandB,cn,.018,i.cream,Oe.bandB,d,"lowerShell"),l(Vn+.012,Oe.bandM-Oe.lowerTop,cn+.012,.02,i.grey,Oe.lowerTop,d,"bandMiddle"),l(Vn,Oe.upperTop-Oe.bandM,cn,.018,i.cream,Oe.bandM,d,"upperShell"),l(Vn+.016,Oe.rimTop-Oe.upperTop,cn+.016,.022,i.grey,Oe.upperTop,d,"rimTop");let _=s(new Nn(.0045,.0045,.004,6));_.rotateX(Math.PI/2);for(let[F,et]of[[(Oe.bandB+Oe.foot)/2,.03],[(Oe.lowerTop+Oe.bandM)/2,.03],[(Oe.upperTop+Oe.rimTop)/2,.034]])for(let pt of[-1,1]){let Pt=new le(_,i.greyDark);Pt.position.set(pt*(Vn/2-et),F,cn/2+.008),d.add(Pt)}o(.31,.118,.004,i.recess,0,Oe.bandB+.0725,cn/2+.001,d);let p=new on;p.name="spout",p.position.set(0,Oe.lowerTop-.006,cn/2-.004),d.add(p),o(.07,.01,.034,i.grey,0,0,0,p),o(.05,.012,.03,i.greyDark,0,-.01,.002,p),o(.036,.003,.022,i.recess,0,-.0165,.004,p);for(let F of[Oe.bandB+.012,Oe.lowerTop-.014,Oe.bandM+.014,Oe.upperTop-.016])for(let et of[-1,1]){let pt=o(.014+t()*.01,.008+t()*.008,.002,i.wear,et*(Vn/2-.024-t()*.01),F,cn/2+.0012,d);pt.rotation.z=(t()-.5)*.8}o(Vn-.05,.002,cn-.05,i.recess,0,Oe.rimTop+.001,0,d);let v=c(128,128,(F,et,pt)=>h(F,et,pt,260,4.2,"#e6dfcb"),!0,!1);v.repeat.set(2.4,2);let m=new le(s(new tn(Vn-.07,cn-.07)),n(16777215,{map:v,flatShading:!1}));m.rotation.x=-Math.PI/2,m.position.y=Oe.rimTop+.0025,d.add(m);let g=0,y=c(512,64,(F,et,pt)=>{F.clearRect(0,0,et,pt),F.fillStyle="#4fa3d9",F.fillRect(0,6,et,4),F.fillRect(0,pt-10,et,4);let Pt=(g+Vn/2)/Vn*et;for(let zt=0,gt=26;gt<et;zt++,gt+=64){if(Math.abs(gt-Pt)<40)continue;let Nt=zt%2?9:13,qt=pt/2;F.fillStyle="#4fa3d9";for(let ne=0;ne<5;ne++){let Qt=ne/5*Math.PI*2-Math.PI/2;F.beginPath(),F.arc(gt+Math.cos(Qt)*Nt*.8,qt+Math.sin(Qt)*Nt*.8,Nt*.55,0,7),F.fill()}F.fillStyle="#d8c9a8",F.beginPath(),F.arc(gt,qt,Nt*.32,0,7),F.fill(),F.fillStyle="#6fb6e2",F.beginPath(),F.ellipse(gt+30,qt+6,8,3.5,-.5,0,7),F.fill()}},!1,!1),b=n(16777215,{map:y,transparent:!0,flatShading:!1,roughness:.8}),M=.3,E=.06,I=new le(s(new tn(Vn-.036,E)),b);I.position.set(0,M,cn/2+.0015),d.add(I);for(let F of[-1,1]){let et=new le(s(new tn(cn-.036,E)),b);et.position.set(F*(Vn/2+.0015),M,0),et.rotation.y=F*Math.PI/2,d.add(et)}let L=.15,A=.03,k=.74,N=c(32,128,(F,et,pt)=>h(F,et,pt,150,4,"#d9d1bb"),!0,!1),P=new on;P.name="window",P.position.set(g,.335,cn/2),d.add(P);let D=new le(s(new tn(A,L)),n(4934212,{flatShading:!1,roughness:.3}));D.position.z=.0015,P.add(D);let H=new le(s(new tn(A,L)),n(16777215,{map:N,flatShading:!1}));H.position.z=.002,P.add(H);let G=new le(s(new tn(.008,L*.9)),new Ki({color:16777215,transparent:!0,opacity:.22}));e.push(G.material),G.position.set(-.007,0,.0028),P.add(G);for(let[F,et,pt,Pt]of[[.044,.008,0,.079],[.044,.008,0,-.079],[.007,.166,.0185,0],[.007,.166,-.0185,0]])o(F,et,.008,i.grey,pt,Pt,.004,P);let K=F=>{H.scale.y=F,H.position.y=-L/2+L*F/2,N.repeat.set(1,F),N.offset.y=0};f.window=P;let T=new on;T.name="lever",T.position.set(0,.538,cn/2),d.add(T),l(.13,.006,.122,.012,i.blueDark,0,T).rotation.x=Math.PI/2,T.children.at(-1).position.set(0,-.049,0);let j=new Ge;j.moveTo(0,0),j.lineTo(.042,-.01),j.lineTo(.048,-.028),j.lineTo(.048,-.07),j.lineTo(.028,-.092),j.lineTo(0,-.095),j.closePath();let lt=s(new je(j,{depth:.1,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}));lt.rotateY(-Math.PI/2),lt.translate(.05,-.002,.008),T.add(new le(lt,i.blue)),f.lever=T;let nt=new on;nt.name="dial",nt.position.set(Vn/2+.002,.43,.02),d.add(nt);let Y=new le(s(new Nn(.036,.038,.006,12)),i.grey);Y.rotation.z=Math.PI/2,nt.add(Y);let $=new on;$.position.x=.006,nt.add($);let Z=new le(s(new Nn(.016,.018,.014,8)),i.blue);Z.rotation.z=Math.PI/2,$.add(Z),o(.008,.05,.012,i.blue,.006,0,0,$);for(let F=0;F<5;F++){let et=-.9+F*.45;o(.002,.006,.003,i.greyDark,.004,Math.cos(et)*.03,Math.sin(et)*.03,nt)}$.rotation.x=-.45,f.dial=nt;let Q=new on;Q.name="lid",Q.position.set(0,Oe.rimTop,-cn/2+.01),d.add(Q);let ht=l(.37,.024,.29,.02,i.lid,0,Q,"lidSlab");ht.position.z=cn/2-.01;let ct=l(.33,.008,.25,.016,i.lid,.024,Q,"lidPanel");ct.position.z=cn/2-.01;let ut=cn/2-.02;o(.012,.03,.022,i.lid,-.045,.045,ut,Q),o(.012,.03,.022,i.lid,.045,.045,ut,Q),o(.104,.014,.024,i.lid,0,.062,ut,Q),o(.07,.01,.016,i.lid,0,.01,cn/2-.01+.15,Q),f.lid=Q;let x=new on;x.name="drawer",x.position.set(0,Oe.bandB+.012,Td),d.add(x);let w=.29,U=.105,B=.27,S=.012,C=cn/2-B/2,V=w-2*S-.004,z=B-2*S-.004;o(w,S,B,i.cream,0,S/2,C,x),o(w+.012,U+.012,S,i.cream,0,U/2,C+B/2,x),o(w,U,S,i.cream,0,U/2,C-B/2,x),o(S,U,B,i.cream,-w/2,U/2,C,x),o(S,U,B,i.cream,w/2,U/2,C,x);let st=C+B/2+S/2,J=new Li([new O(-.065,0,0),new O(-.06,0,.026),new O(-.035,0,.034),new O(.035,0,.034),new O(.06,0,.026),new O(.065,0,0)]),R=new le(s(new ai(J,10,.009,6,!1)),n(tr.cream,{flatShading:!1,roughness:.75}));R.position.set(0,U/2,st),R.scale.y=1.4,x.add(R);for(let F of[-1,1]){let et=o(.018,.012,.002,i.wear,F*(w/2-.012),U-.004,st+.001,x);et.rotation.z=F*.4}let rt={x:0,z:0},q=0,tt=(F,et,pt=q)=>{let Pt=.082+.032*pt,zt=.072+.062*pt,gt=.01+.012*pt,Nt=(F-rt.x)**2+(et-rt.z)**2,qt=Math.min(1,(V/2-Math.abs(F))/.02,(z/2-Math.abs(et))/.02);return gt+zt*Math.exp(-Nt/(Pt*Pt))*(.55+.45*Math.max(0,qt))+.0025*Math.sin(F*140+1.3)*Math.cos(et*120)},it=c(128,128,(F,et,pt)=>h(F,et,pt,320,4.4,"#e9e2cf"),!0,!1);it.repeat.set(2.2,2);let dt=s(new tn(V,z,10,10));dt.rotateX(-Math.PI/2);let Tt=new le(dt,n(16777215,{map:it,flatShading:!1,roughness:.7}));Tt.name="riceMound",Tt.position.set(0,S,C),x.add(Tt);let xt=dt.attributes.position.array.slice(),It=()=>{let F=dt.attributes.position;for(let et=0;et<F.count;et++)F.setY(et,tt(xt[et*3],xt[et*3+2]));F.needsUpdate=!0,dt.computeVertexNormals()};f.drawer=x,f.riceMound=Tt;let kt=s(Lm()),bt=Vh.map(F=>new ue(F)),Gt=()=>bt[t()<.08?4:Math.floor(t()*4)],Bt=new pn,$t=60,Rt=new ur(kt,i.grain,$t);Rt.name="surfaceGrains",x.add(Rt);let Kt=Array.from({length:$t},()=>{let F=Math.sqrt(t())*.11,et=t()*Math.PI*2;return{x:Math.max(-V/2+.01,Math.min(V/2-.01,Math.cos(et)*F*1.1)),z:Math.max(-z/2+.01,Math.min(z/2-.01,Math.sin(et)*F*.9)),yaw:t()*Math.PI*2,tilt:(t()-.5)*.6,s:.8+t()*.45}});Kt.forEach((F,et)=>Rt.setColorAt(et,Gt()));let jt=()=>{for(let F=0;F<$t;F++){let et=Kt[F];Bt.position.set(et.x,S+tt(et.x,et.z)+.0012,C+et.z),Bt.rotation.set(et.tilt,et.yaw,et.tilt*.5),Bt.scale.setScalar(et.s),Bt.updateMatrix(),Rt.setMatrixAt(F,Bt.matrix)}Rt.instanceMatrix.needsUpdate=!0},Lt=140,ft=new ur(kt,i.grain,Lt);ft.name="grains",ft.frustumCulled=!1,u.add(ft);for(let F=0;F<Lt;F++)ft.setColorAt(F,Gt());let Mt=Array.from({length:Lt},()=>({state:0,p:new O,v:new O,rot:new Wn,spin:new O,s:1,base:1,lx:0,lz:0,roll:0,die:0})),Dt=()=>{Bt.scale.setScalar(0),Bt.updateMatrix();for(let F=0;F<Lt;F++)ft.setMatrixAt(F,Bt.matrix),Mt[F].state=0;ft.instanceMatrix.needsUpdate=!0};Dt();let Vt=0,ee=()=>{if(Vt>=Lt)return;let F=Mt[Vt++];F.state=1,F.base=.8+t()*.45,F.s=F.base,F.die=2+t()*.5,F.p.set((t()-.5)*.026,Oe.lowerTop-.026-t()*.006,cn/2+.002),F.v.set((t()-.5)*.12,-.05-t()*.15,.06+t()*.22),F.rot.set(t()*6,t()*6,t()*6),F.spin.set((t()-.5)*30,(t()-.5)*30,(t()-.5)*30)},X=F=>{F.lx=F.p.x,F.lz=F.p.z-x.position.z-C},fe=(F,et)=>Math.abs(F)<V/2&&Math.abs(et)<z/2,De=new Ut,ce=(F,et)=>(De.set((tt(F+.004,et)-tt(F-.004,et))/(2*.004),(tt(F,et+.004)-tt(F,et-.004))/(2*.004)),De),mt=(F,et)=>{let pt=x.position.y+S,Pt=x.position.z+C;for(let zt=0;zt<Lt;zt++){let gt=Mt[zt];if(gt.state){if(gt.state===1){gt.v.y-=9.8*F,gt.p.addScaledVector(gt.v,F),gt.rot.x+=gt.spin.x*F,gt.rot.y+=gt.spin.y*F,gt.rot.z+=gt.spin.z*F;let Nt=gt.p.x,qt=gt.p.z-Pt;if(fe(Nt,qt)){let ne=pt+tt(Nt,qt)+.0015;if(gt.p.y<ne){gt.p.y=ne,X(gt);let Qt=ce(gt.lx,gt.lz);if(q>.55&&t()<.38){let Xt=Math.hypot(Qt.x,Qt.y)||1;gt.v.set(-Qt.x/Xt*(.4+t()*.35),.45+t()*.3,Math.abs(Qt.y/Xt)*(.3+t()*.3)+.45+t()*.3),gt.spin.multiplyScalar(1.3)}else-gt.v.y>.45?(gt.v.y*=-.28,gt.v.x=gt.v.x*.5-Qt.x*.15,gt.v.z=gt.v.z*.5-Qt.y*.15,gt.spin.multiplyScalar(.5)):(gt.state=2,gt.roll=.25+t()*.35)}}else gt.p.y<.0021&&(gt.p.y=.0021,-gt.v.y>.35?(gt.v.y*=-.3,gt.v.x*=.55,gt.v.z*=.55,gt.spin.multiplyScalar(.4)):(gt.state=4,gt.rot.set(0,gt.rot.y,(t()-.5)*.3)))}else if(gt.state===2){let Nt=ce(gt.lx,gt.lz),qt=Math.min(1,Math.hypot(Nt.x,Nt.y));gt.lx-=Nt.x*.06*F*4,gt.lz-=Nt.y*.06*F*4,gt.lx=Math.max(-V/2+.006,Math.min(V/2-.006,gt.lx)),gt.lz=Math.max(-z/2+.006,Math.min(z/2-.006,gt.lz)),gt.rot.y+=F*6*qt,gt.rot.x*=.85,gt.rot.z*=.85,gt.roll-=F,(gt.roll<=0||qt<.15)&&(gt.state=3)}(gt.state===2||gt.state===3)&&gt.p.set(gt.lx,pt+tt(gt.lx,gt.lz)+.0015,Pt+gt.lz),et>gt.die&&(gt.s=Math.max(0,gt.s-F*3.5)),et>gt.die&&gt.s<=0&&(gt.state=0),Bt.position.copy(gt.p),Bt.rotation.copy(gt.rot),Bt.scale.setScalar(gt.state?gt.s:0),Bt.updateMatrix(),ft.setMatrixAt(zt,Bt.matrix)}}ft.instanceMatrix.needsUpdate=!0},yt=0,at=-1,Ct=null,Wt=0,Ft=r.drawerOpen===!1?0:1,ae=Ft,re=Ft,de=1,Pe=null,We=.5,en=F=>Td*F,Rn=F=>{if(de>=1)return 0;if(de=Math.min(1,de+F/We),Ft=ae+(re-ae)*ci.back(de),de>=1){Ft=re;let et=Pe;Pe=null,et&&et()}return re===0&&de>.55?Math.sin(Bn(de,.55,1)*Math.PI)*.004:0};function zn(F){let et=F?1:0;return Pe&&(Pe(),Pe=null),et===re&&de>=1?Promise.resolve():(ae=Ft,re=et,de=0,new Promise(pt=>{Pe=pt}))}let gn=2.7,hn=0;function Ze(){T.rotation.x=Math.sin(yt*2.1)*.012;let F=yt%3.4;Q.rotation.x=F<.18?-Math.sin(F/.18*Math.PI)*.05:0,d.position.set(0,hn,0),d.scale.set(1,1,1),d.rotation.set(0,0,0),x.position.z=en(Ft),$.rotation.x=-.45,K(k+Math.sin(yt*.6)*.004),q!==0&&(q=0,It(),jt())}function Sn(F){let et=F<.22?ci.out(Bn(F,0,.22)):1-ci.back(Bn(F,1.7,2.3));T.rotation.x=.35*et,$.rotation.x=-.45+Math.PI*2*ci.inOut(Bn(F,.05,.9));let pt=F<.3?Math.sin(Bn(F,0,.3)*Math.PI)*.035:0,zt=(F>.25&&F<1.5?1:0)*.004*Math.sin(F*95)+(F>1.5&&F<1.9?.003*Math.sin(F*60)*(1-Bn(F,1.5,1.9)):0);d.position.set(zt,Math.abs(zt)*.5,0),d.scale.set(1+pt*.5,1-pt,1+pt*.5),d.rotation.z=zt*2,K(k-.3*ci.inOut(Bn(F,.25,1.5))*(1-ci.inOut(Bn(F,2,2.65))));let gt=Ft+(1-Ft)*ci.back(Bn(F,0,.3))*(1-ci.inOut(Bn(F,1.95,2.55)));x.position.z=en(gt)+.06*ci.back(Bn(F,.3,.7))*(1-ci.inOut(Bn(F,1.95,2.55))),q=ci.out(Bn(F,.35,1.45))*(1-ci.inOut(Bn(F,1.95,2.6))),It(),jt();let Nt=Bn(F,1.35,1.95);Q.rotation.x=-Math.sin(Nt*Math.PI)*.75*(1-Nt*.3)-(Nt>.85?Math.sin(Bn(Nt,.85,1)*Math.PI)*.06:0)}function Xe(F){if(F=Math.min(F,1/20),yt+=F,at<0&&(hn=Rn(F)),at>=0){if(at+=F,at>.25&&at<1.5)for(Wt+=F*115;Wt>=1;)Wt-=1,ee();Sn(at);let et=2;for(let pt=0;pt<et;pt++)mt(F/et,at);if(at>=gn){at=-1,Dt(),Ze();let pt=Ct;Ct=null,pt&&pt()}}else Ze()}function Cn(){if(Ct&&(Ct(),Ct=null),de<1){Ft=re,de=1;let F=Pe;Pe=null,F&&F()}return Dt(),Vt=0,Wt=0,at=0,new Promise(F=>{Ct=F})}function W(){e.forEach(F=>F.dispose()),u.removeFromParent()}It(),jt(),Ze();let _t=0;return u.traverse(F=>{if(F.isMesh){let et=F.geometry,pt=(et.index?et.index.count:et.attributes.position.count)/3;_t+=F.isInstancedMesh?pt*F.count:pt}}),{root:u,parts:f,update:Xe,playGag:Cn,setDrawer:zn,toggleDrawer:()=>zn(re===0),isDrawerOpen:()=>re===1,dispose:W,triangleCount:Math.round(_t)}}function Dm(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Wh(r,t,e=null){return oe((n,i)=>{n.fillStyle=r,n.fillRect(0,0,i,i);let s=i/2,a=i/2,o=[[0,0]];for(let l=0;l<7;l++){let c=l/7*Ot;o.push([Math.cos(c)*i*.145,Math.sin(c)*i*.145])}for(let l=0;l<14;l++){let c=l/14*Ot+.12;o.push([Math.cos(c)*i*.305,Math.sin(c)*i*.305])}for(let l=0;l<420;l++){let c=l*173%509/509*i,h=l*317%503/503*i;n.fillStyle=l%2?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",n.fillRect(c,h,3,3)}for(let l=0;l<o.length;l++){let[c,h]=o[l];e&&l<8&&(n.fillStyle=e,n.beginPath(),n.arc(s+c,a+h,i*.048,0,Ot),n.fill()),n.fillStyle=t,n.beginPath(),n.arc(s+c,a+h,i*.036,0,Ot),n.fill()}},512)}function wd(r={}){let t=Dm(r.seed??19),{stage:e,part:n,finish:i}=xe("yeontan-stove",r),s=oe((q,tt)=>{q.fillStyle="#a8a69d",q.fillRect(0,0,tt,tt);let it=q.createLinearGradient(0,tt*.55,0,tt);it.addColorStop(0,"rgba(55,48,42,0)"),it.addColorStop(.55,"rgba(55,48,42,0.34)"),it.addColorStop(1,"rgba(38,32,28,0.62)"),q.fillStyle=it,q.fillRect(0,tt*.55,tt,tt*.45),q.fillStyle="rgba(65,58,50,0.48)",q.fillRect(tt*.14,0,5,tt),q.fillStyle="rgba(220,216,205,0.45)",q.fillRect(tt*.14+5,0,2,tt);for(let dt=tt*.1;dt<tt*.92;dt+=tt*.14)q.fillStyle="rgba(72,64,56,0.6)",q.beginPath(),q.arc(tt*.14+2.5,dt,4.5,0,Ot),q.fill();for(let dt of[.28,.54,.78])q.fillStyle="rgba(68,62,55,0.28)",q.fillRect(0,tt*dt,tt,4)},512),a=St(vt("#ffffff",{map:s,flatShading:!0}),"zinc",{age:.65,fade:.16,flatShading:!0,metalness:.56,normalScale:.36}),o=St("#57524b","iron",{age:.58,fade:.14,flatShading:!0,metalness:.56,normalScale:.42}),l=St("#9b9384","concrete",{age:.45,fade:.14,flatShading:!0,normalScale:.44}),c=oe((q,tt)=>{q.fillStyle="#c5bfb1",q.fillRect(0,0,tt,tt);let it=q.createLinearGradient(0,tt*.65,0,tt);it.addColorStop(0,"rgba(42,36,32,0)"),it.addColorStop(.5,"rgba(42,36,32,0.42)"),it.addColorStop(1,"rgba(28,24,22,0.72)"),q.fillStyle=it,q.fillRect(0,tt*.65,tt,tt*.35),q.fillStyle="rgba(165,132,96,0.12)",q.fillRect(0,tt*.42,tt,tt*.25)},512),h=St(vt("#cfc9bb",{map:c,flatShading:!0}),"zinc",{age:.35,fade:.14,flatShading:!0,metalness:.64,normalScale:.28}),u=St("#3a332d","bakelite",{age:.25,flatShading:!0,normalScale:.22}),d=Wh("#2f2c2a","#161413"),f=Wh("#3a2a23","#19100c","#e0793a"),_=Wh("#cfc6b4","#7e7667"),p=St("#2f2c2a","concrete",{age:.25,fade:.12,flatShading:!0,normalScale:.35}),v=St(vt("#ffffff",{map:d,flatShading:!0}),"concrete",{age:.22,fade:.12,flatShading:!0,normalScale:.32}),m=St(vt("#ffffff",{map:f,flatShading:!0}),"concrete",{age:.2,fade:.12,flatShading:!0,normalScale:.32}),g=St("#cfc6b4","concrete",{age:.5,fade:.16,flatShading:!0,normalScale:.42}),y=St(vt("#ffffff",{map:_,flatShading:!0}),"concrete",{age:.42,fade:.14,flatShading:!0,normalScale:.38}),b=-.02,M=n("stove",e,0,0,b),E=new le(new Nn(.172,.174,.3,16,6,!0),a);E.position.set(0,.15,0),E.castShadow=!0,E.receiveShadow=!0,M.add(E);let I=E.geometry.attributes.position;for(let q=0;q<I.count;q++){let tt=I.getX(q),it=I.getY(q),dt=I.getZ(q),Tt=Math.atan2(tt,dt),xt=Math.exp(-((Tt-.55)**2/.14+(it-.01)**2/.0022))*.014,It=Math.exp(-((Tt+1.15)**2/.12+(it+.04)**2/.0025))*.012,kt=Math.hypot(tt,dt)||1;I.setX(q,tt-tt/kt*(xt+It)),I.setZ(q,dt-dt/kt*(xt+It))}E.geometry.computeVertexNormals(),te(E,.07),Se(M,[[.116,.298],[.168,.298],[.168,.004],[.001,.004],[.001,.045],[.116,.045],[.116,.298]],l,16);let L=he(M,.171,.009,a,0,.3,0,16,6);L.rotation.x=Math.PI/2;let A=he(M,.174,.008,o,0,.008,0,16,6);A.rotation.x=Math.PI/2,At(M,.095,.068,.014,.003,o,0,.056,.171,1),At(M,.062,.046,.014,.002,a,-.008,.056,.176,1),wt(M,[.02,.056,.184],[.036,.056,.184],.004,o,6);let k=n("grate",M,0,.298,0);Et(k,.078,.078,.04,[p,m,p],0,-.025,0,16);let N=he(k,.155,.012,o,0,.038,0,16,6);N.rotation.x=Math.PI/2;for(let q=0;q<4;q++){let tt=q/4*Ot+Math.PI/4;wt(k,[Math.cos(tt)*.155,.006,Math.sin(tt)*.155],[Math.cos(tt)*.145,.038,Math.sin(tt)*.145],.007,o,6)}for(let q of[-.075,-.025,.025,.075])wt(k,[-.148,.04,q],[.148,.04,q],.006,o,6);let P=n("ember",k,0,-.003,0),D=vt("#e0793a",{emissive:"#e0793a",emissiveIntensity:.6,flatShading:!0});Et(P,.052,.052,.005,D,0,0,0,12);let H=.343,G=n("kettle",e,0,H,b);te(Se(G,[[.001,0],[.09,0],[.118,.024],[.128,.068],[.116,.118],[.082,.146],[.068,.148],[.07,.14]],h,18),.06);let K=[-.158,.148,.048];wt(G,[-.104,.074,.032],K,.017,h,12,.011),he(G,.012,.0035,h,K[0],K[1],K[2],12,5).rotation.z=.7,pe(G,[[0,.132,-.102],[0,.215,-.088],[0,.254,0],[0,.215,.088],[0,.132,.102]],.0065,h,18,8),Et(G,.012,.012,.066,u,0,.252,0,12).rotation.x=Math.PI/2;let T=n("kettleLid",G,0,.148,-.068);Se(T,[[.069,0],[.066,.01],[.038,.022],[.001,.025]],h,18,0,0,.068),Et(T,.014,.01,.018,u,0,.031,.068,12);function j(q,tt=.06){q.material=q.material.map(xt=>{let It=xt.clone();return It.vertexColors=!0,It});let it=q.geometry,dt=it.attributes.position,Tt=[];for(let xt=0;xt<dt.count;xt++){let It=dt.getX(xt),kt=dt.getY(xt),bt=dt.getZ(xt),Gt=.5+.35*Math.sin(It*113+kt*71+bt*53)+.15*Math.cos(It*23-kt*47+bt*89),Bt=1-tt*Gt;Tt.push(Bt,Bt,Bt)}it.setAttribute("color",new Yt(Tt,3))}let lt=n("stack",e,.34,0,-.05),nt=[[0,0,0,.02],[-.155,0,.04,-.1],[.06,0,.155,.08],[-.095,0,.165,-.05],[-.075,.14,.045,.11],[.03,.14,.1,-.09],[-.02,.28,.075,.06]];for(let[q,tt,it,dt]of nt){let Tt=Et(lt,.075,.075,.14,[p,v,v],q,tt+.07,it,16);Tt.rotation.y=dt,j(Tt,.06)}function Y(q,tt,it,dt){let Tt=new Nn(tt,tt,it,16,3),xt=Tt.attributes.position;for(let kt=0;kt<xt.count;kt++){let bt=xt.getX(kt),Gt=xt.getY(kt),Bt=xt.getZ(kt),$t=Math.atan2(Bt,bt);if(Gt>.02){let Rt=Math.exp(-(($t-dt)**2/.45))*.022;xt.setY(kt,Gt-Rt),xt.setX(kt,bt*(1-Rt*1.4))}if(Gt<-.02){let Rt=Math.exp(-(($t+dt)**2/.35))*.008;xt.setX(kt,bt*(1-Rt*1.5))}}Tt.computeVertexNormals();let It=new le(Tt,[g,y,y]);return It.castShadow=!0,It.receiveShadow=!0,j(It,.07),q.add(It),It}let $=n("ash",e,-.32,0,.06);Y($,.075,.14,.9).position.set(-.04,.07,-.03);let Q=Y($,.075,.14,-1.2),ht=.28;Q.rotation.z=ht,Q.position.set(.085,.07*Math.cos(ht)+.075*Math.sin(ht)+.002,.06);let ct=-.17,ut=.37,x=n("rollAsh",e,ct,.07,ut);Y(x,.075,.14,.4);let w=n("tongs",e,.165,0,.05);pe(w,[[.038,.005,.028],[.024,.18,.016],[.012,.34,0],[.003,.355,-.006]],.0055,o,14,6),pe(w,[[.028,.005,-.028],[.018,.18,-.016],[.009,.34,0],[.003,.355,-.006]],.0055,o,14,6),Et(w,.009,.009,.016,o,.006,.342,0,8).rotation.z=Math.PI/2;let U=n("steam",e),B=new gi(1,8,6),S=[K[0],H+K[1],b+K[2]],C=[];for(let q=0;q<8;q++){let tt=vt("#f4f1ea",{transparent:!0,depthWrite:!1,opacity:.45}),it=new le(B,tt);it.castShadow=!1,it.position.set(S[0],S[1],S[2]),it.scale.setScalar(1e-4),it.visible=!1,U.add(it),C.push([it,tt,.85+t()*.4])}let V=.9,z=1/120,st=120,J=[];for(let q=0;q<5;q++){let tt=vt("#c2b9a8",{transparent:!0,depthWrite:!1,opacity:.55}),it=new le(B,tt);it.castShadow=!1,it.position.set(ct,.05,ut),it.scale.setScalar(1e-4),it.visible=!1,U.add(it);let dt=q/5*Ot+t()*.6,Tt=.35+t()*.35,xt=ct+.08+Math.cos(dt)*.02,It=.06,kt=ut+Math.sin(dt)*.02,bt=Math.cos(dt)*Tt+.25,Gt=.65+t()*.45,Bt=Math.sin(dt)*Tt,$t=[];for(let Rt=0;Rt<=st;Rt++)$t.push([xt,It,kt]),Gt-=9.8*z,xt+=bt*z,It+=Gt*z,kt+=Bt*z,It<.036&&(It=.036,-Gt>.25?(Gt*=-.28,bt*=.55,Bt*=.55):(Gt=0,bt*=.7,Bt*=.7));J.push({mesh:it,mat:tt,frames:$t,baseR:.022+t()*.012,dieT:V+.62+t()*.25})}let R=Array.from({length:8},()=>[(t()-.5)*.08,(t()-.5)*.06]),rt=2.6;return i(rt,(q,tt,it,dt=1)=>{let Tt=it?dt:1,xt=tt*rt,It=it?.04*Zt(ot(tt,.13,.2)):0;if(M.scale.set(1+It*.5,1-It,1+It*.5),it){let bt=Ht(ot(tt,.1,.22))*(1-Ht(ot(tt,.42,.78)));D.emissiveIntensity=.6+.8*bt}else D.emissiveIntensity=.575+.075*ke(q,1.35)+.05*ke(q,2.85);let kt=it?.004*Ht(ot(tt,0,.06))*(1-Ht(ot(tt,.2,.36))):0;if(G.position.set(kt*Math.sin(xt*75),H*(1-It)+Math.abs(kt)*.5*Math.cos(xt*62),b+kt*.6*Math.cos(xt*88)),it){let bt=.03*(Zt(ot(tt,.02,.07))+Zt(ot(tt,.07,.115))),Gt=Gn(ot(tt,.115,.24)),Bt=ot(tt,.365,.692),$t=Gt*(1-Ht(ot(tt,.365,.58))),Rt=Bt>0&&Bt<1?Math.abs(ln(Bt,2.6,5.2))*(1-Ht(ot(Bt,.75,1)))*.22:0,Kt=Math.min(.68,bt+.6*$t+Rt);T.rotation.x=-Kt}if(it&&tt>.211&&tt<.95){let bt=Ht(ot(tt,.212,.346)),Bt=.45*Ve(ot(tt,.346,.692)),$t=bt*(Math.PI/2)+Bt/.075,Rt=1,Kt=ct+bt*.055+Bt,jt=$t;if(tt>=.692){let Mt=Ht(ot(tt,.692,.788)),Dt=Gn(ot(tt,.81,.942));tt<.79?Rt=Math.max(.001,1-Mt):tt<.81?(Rt=.001,Kt=ct,jt=0):(Rt=Math.max(.001,Math.min(1,Dt)),Kt=ct,jt=0)}let Lt=jt,ft=.07*Math.abs(Math.cos(Lt))+.075*Math.abs(Math.sin(Lt));x.scale.setScalar(Rt),x.rotation.z=-Lt,x.position.set(Kt,Rt*(ft+.0015),ut)}C.forEach(([bt,Gt,Bt],$t)=>{let Rt=it&&tt>=.115&&tt<=.78,Kt=!Rt&&Tt>0&&q>0&&$t<4;if(!Rt&&!Kt){bt.visible=!1,bt.position.set(S[0],S[1],S[2]),bt.scale.setScalar(1e-4);return}let jt=Rt?ot(tt,.115+$t*.025,.56+$t*.025):(q*.48+$t/4)%1;if(jt<=0||jt>=1){bt.visible=!1,bt.position.set(S[0],S[1],S[2]),bt.scale.setScalar(1e-4);return}bt.visible=!0;let Lt=Rt?.7:.4,ft=Rt?.06:.028;bt.position.set(S[0]-jt*ft+Math.sin(jt*6+$t*2.3)*.03+R[$t][0]*jt,S[1]+.015+jt*Lt,S[2]+Math.cos(jt*5+$t*1.3)*.026+R[$t][1]*jt);let Mt=(Rt?.036:.018)*Bt*(.65+1.6*jt);bt.scale.setScalar(Mt),Gt.opacity=(Rt?.52:.28*Tt)*Math.sin(Math.PI*jt)*(1-.35*jt)}),J.forEach(bt=>{if(!it||xt<V||xt>=bt.dieT){bt.mesh.visible=!1,bt.mesh.position.set(ct,.05,ut),bt.mesh.scale.setScalar(1e-4);return}let Gt=xt-V,Bt=Math.min(st,Math.max(0,Math.floor(Gt/z))),[$t,Rt,Kt]=bt.frames[Bt],jt=ot(xt,bt.dieT-.18,bt.dieT);bt.mesh.visible=!0,bt.mesh.position.set($t,Rt,Kt),bt.mesh.scale.setScalar(bt.baseR*(1-jt*.85)),bt.mat.opacity=.55*(1-jt)})})}function Nm(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ad(r={}){let t=Nm(r.seed??31),{stage:e,part:n,finish:i}=xe("handcart",r),s=oe((J,R)=>{J.fillStyle="#5f7480",J.fillRect(0,0,R,R);for(let rt=0;rt<42;rt++){let q=rt*97%499/499*R,tt=rt*193%503/503*R;J.fillStyle=rt%3===0?"rgba(138,76,44,0.45)":"rgba(168,162,152,0.38)",J.fillRect(q,tt,8+rt%4*5,4+rt%3*3)}J.fillStyle="rgba(155,152,145,0.34)",J.fillRect(0,R*.72,R,R*.14)},512),a=St(vt("#ffffff",{map:s,flatShading:!0}),"enamel",{age:.6,fade:.16,flatShading:!0,metalness:.34,normalScale:.34}),o=St("#5a554c","iron",{age:.55,fade:.14,flatShading:!0,metalness:.55,normalScale:.4}),l=oe((J,R)=>{J.fillStyle="#3a3632",J.fillRect(0,0,R,R);for(let rt=0;rt<110;rt++){let q=rt*131%509/509*R,tt=rt*73%499/499*R;J.fillStyle=rt%2?"rgba(136,114,88,0.16)":"rgba(164,142,110,0.12)",J.beginPath(),J.ellipse(tt,q,10+rt%6*4,4+rt%3*2,.2,0,Ot),J.fill()}},512),c=St(vt("#ffffff",{map:l,flatShading:!1}),"rubber",{age:.55,fade:.14,flatShading:!1,normalScale:.28}),u=["#a1825c","#aa8b64","#b1926b","#a5865f","#9e7f5a"].map(J=>St(J,"timber",{age:.55,fade:.16,flatShading:!0,normalScale:.36})),d=St("#cdb98e","canvas",{age:.38,fade:.14,flatShading:!1,normalScale:.26}),f=oe((J,R)=>{J.fillStyle="#cdb98e",J.fillRect(0,0,R,R),J.fillStyle="rgba(162,56,44,0.78)",J.fillRect(0,R*.3,R,R*.036),J.fillRect(0,R*.66,R,R*.036),J.font=`bold ${Math.round(R*.14)}px "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`,J.textAlign="center",J.textBaseline="middle",J.fillStyle="rgba(156,50,40,0.82)";for(let rt of[.28,.78])J.save(),J.translate(R*rt,R*.48),J.rotate(Math.PI/2),J.fillText("\uBC31 \uBBF8",0,0),J.restore()},512),_=St(vt("#ffffff",{map:f,flatShading:!1}),"canvas",{age:.36,fade:.14,flatShading:!1,normalScale:.26}),p=.275,v=.475,m=.24,g=.042;function y(J,R){let rt=n(J,e,R,p,0),q=he(rt,m,g,c,0,0,0,24,10);q.rotation.y=Math.PI/2,te(q,.07);let tt=he(rt,.205,.012,o,0,0,0,18,6);tt.rotation.y=Math.PI/2;let it=Et(rt,.034,.034,.072,o,0,0,0,12);it.rotation.z=Math.PI/2;for(let dt=0;dt<12;dt++){let Tt=dt/12*Ot,xt=dt%2?.018:-.018;wt(rt,[xt,Math.sin(Tt)*.025,Math.cos(Tt)*.025],[0,Math.sin(Tt)*.202,Math.cos(Tt)*.202],.0055,o,6)}return rt}let b=y("wheelL",-v),M=y("wheelR",v),E=n("cart",e,0,p,0),I=n("bed",E),L=n("frame",E),A=n("stand",E),k=n("load",E),N=.055,P=1.2,D=.85,H=(D-.04)/5;for(let J=0;J<5;J++){let R=-D/2+H/2+J*(H+.01),rt=At(I,H,.026,P,.006,u[J],R,N,0,1);te(rt,.06)}for(let[J,R]of[[-1,u[1]],[1,u[3]]])for(let[rt,q]of[[N+.05,.088],[N+.141,.088]]){let tt=At(I,q,.024,P,.005,R,J*(D/2-.012),rt,0,1);tt.rotation.z=Math.PI/2,te(tt,.06)}for(let J of[N+.05,N+.141]){let R=At(I,.088,.024,D,.005,u[0],0,J,-P/2+.012,1);R.quaternion.setFromRotationMatrix(new Ae().makeBasis(new O(0,1,0),new O(0,0,1),new O(1,0,0))),te(R,.06)}let G=1.5;Et(L,.016,.016,v*2+.04,o,0,0,0,12).rotation.z=Math.PI/2;for(let J of[-1,1]){let R=J*(D/2+.012);At(L,.028,.028,P+.04,.004,a,R,N-.022,0,1),wt(L,[R,N+.235,-P/2-.01],[R,N+.235,P/2-.02],.013,a,8);for(let rt of[-P/2,0,P/2-.04])wt(L,[R,N-.02,rt],[R,N+.235,rt],.013,a,8);pe(L,[[R,N-.022,P/2-.02],[J*.36,N-.025,.92],[J*.31,.002,G]],.015,a,14,8),wt(L,[J*.36,0,0],[R,N-.022,.16],.012,o,6),wt(L,[J*.36,0,0],[R,N-.022,-.16],.012,o,6)}At(L,D+.04,.026,.026,.004,a,0,N-.022,-P/2,1),At(L,D+.04,.026,.026,.004,a,0,N-.022,P/2-.02,1),wt(L,[-.36,N-.024,.92],[.36,N-.024,.92],.012,a,8);for(let J of[-1,1])wt(L,[J*.318,.01,G-.14],[J*.31,.002,G],.016,a,8);for(let J of[-1,1])wt(A,[J*.34,N-.02,-P/2+.05],[J*.34,N-.105,-P/2+.03],.013,o,8);wt(A,[-.34,N-.085,-P/2+.035],[.34,N-.085,-P/2+.035],.01,o,6);function K(J,R,rt,q,tt,it=0){let dt=Le(J,"sack_"+J.children.length,rt,q,tt);dt.rotation.y=it;let Tt=ie(dt,.52,.17,.34,R,0,.085,0,16,10);Tt.geometry.rotateZ(Math.PI/2);let xt=Tt.geometry.attributes.position;for(let It=0;It<xt.count;It++){let kt=xt.getX(It),bt=xt.getY(It),Gt=xt.getZ(It),Bt=Math.max(0,(Math.abs(kt)-.62)/.38),$t=1-.5*Bt*Bt,Rt=bt<-.45?-.45+(bt+.45)*.3:bt,Kt=1+.12*(1-Math.abs(kt));xt.setXYZ(It,kt,Rt*$t,Gt*$t*Kt)}Tt.geometry.computeVertexNormals(),te(Tt,.06);for(let It of[-1,1])ie(dt,.05,.035,.07,R,It*.262,.07,0,8,5);return dt}let T=N+.013,[j,lt]=[[-.19,-.22,.28,.31],[.1,-.31,-.25,.28]].map(([J,R,rt,q],tt)=>{let it=Le(k,"sack_"+tt,J,T,R);it.rotation.y=rt;let dt=Se(it,[[.001,0],[.094,0],[.124,.041],[.125,.37*q],[.107,.68*q],[.065,.82*q],[.032,.9*q],[.047,.97*q],[.035,q],[.001,q]],d,16);dt.scale.z=.84;let Tt=dt.geometry.attributes.position;for(let xt=0;xt<Tt.count;xt++){let It=Tt.getX(xt),kt=Tt.getY(xt),bt=Tt.getZ(xt),Gt=Math.atan2(bt,It),Bt=1+(.045+.14*(kt/q)**3)*Math.cos(7*Gt+kt*5);Tt.setXYZ(xt,It*Bt+.027*(kt/q)**2,kt,bt*Bt)}return dt.geometry.computeVertexNormals(),he(it,.032,.005,d,.022,.9*q,0,12,5).rotation.x=Math.PI/2,pe(it,[[.045,.9*q,0],[.065,.88*q,.014],[.07,.79*q,.019]],.004,d,8,5),te(dt,.04),it}),nt=ie(k,.34,.03,.28,d,.12,T+.012,.36,12,6);nt.rotation.y=.12,te(nt,.06);let Y=ie(k,.3,.024,.2,d,.1,T+.032,.33,12,6);Y.rotation.y=-.1;let $=T+.02,Z=n("extraSack",k,-.01,$,.078);K(Z,_,0,0,0,-.18),Z.scale.setScalar(1e-4),Z.visible=!1;let Q=n("dust",e),ht=[];for(let J=0;J<4;J++){let R=Le(Q,"dust"+J,0,.03,-.62),rt=vt("#bdac8e",{transparent:!0,depthWrite:!1,opacity:.55});for(let[q,tt,it,dt]of[[0,0,0,.09],[.04,.02,.02,.06],[-.035,.015,-.02,.055]])ie(R,dt,dt*.6,dt*.8,rt,q,tt,it,8,5);R.scale.setScalar(1e-4),R.visible=!1,ht.push([R,rt])}E.updateMatrixWorld(!0);let ct=E.matrixWorld.clone().invert(),ut=[],x=new O;for(let J of[I,L,A])J.traverse(R=>{if(!R.isMesh)return;let rt=R.geometry.attributes.position;for(let q=0;q<rt.count;q++)x.fromBufferAttribute(rt,q).applyMatrix4(R.matrixWorld).applyMatrix4(ct),ut.push(x.clone())});function w(J){let R=Math.cos(J),rt=Math.sin(J),q=1/0;for(let tt=0;tt<ut.length;tt++){let it=ut[tt].y*R-ut[tt].z*rt;it<q&&(q=it)}return q}let U=0,B=.4;for(let J=0;J<28;J++){let R=(U+B)*.5;p+w(R)>.002?U=R:B=R}let S=U,C=-.75,V=0;for(let J=0;J<28;J++){let R=(C+V)*.5;p+w(R)>.002?V=R:C=R}let z=V;return i(2.8,(J,R,rt)=>{if(!rt){E.rotation.x=S,E.position.y=p,Z.visible=!1,Z.scale.setScalar(1e-4),ht.forEach(([ft])=>{ft.visible=!1,ft.scale.setScalar(1e-4)});return}let q=ot(R,0,.125),tt=ot(R,.75,.91),it=R>.005&&R<.91;if(Z.visible=it,it){let ft=(1-q*q)*.85,Mt=.1*Zt(ot(R,.118,.15)),Dt=.055*Zt(ot(R,.375,.455)),Vt=1-Ht(tt);Z.position.y=$+ft+Dt,Z.scale.set(Vt*(1+Mt*.5),Vt*(1-Mt),Vt*(1+Mt*.5))}else Z.scale.setScalar(1e-4);let dt=.05*Zt(ot(R,.375,.455));j.position.y=T+dt,lt.position.y=T+dt*.88;let Tt=.03*Zt(ot(R,.143,.196)),xt=Gn(ot(R,.196,.429),1.35),It=R>.429&&R<.75?Math.sin(Ot*2.2*ot(R,.429,.75))*Math.exp(-3.4*ot(R,.429,.75))*.09:0,kt=Ht(ot(R,.75,.945)),bt=Math.max(0,Math.min(1.06,xt*(1-kt)+It)),Gt=S+Tt+(z-S)*bt,Bt=.04*Zt(ot(R,.375,.405)),$t=.035*Zt(ot(R,.925,.955)),Rt=1-Bt-$t,Kt=1+(Bt+$t)*.5;E.scale.set(Kt,Rt,Kt),Gt<z&&(Gt=z),E.rotation.x=Gt;let jt=w(Gt)*Rt;E.position.y=Math.max(p,.002-jt);let Lt=-.15*bt;b.rotation.x=Lt,M.rotation.x=Lt,ht.forEach(([ft,Mt],Dt)=>{let Vt=ot(R,.375+Dt*.01,.56+Dt*.01);if(ft.visible=Vt>0&&Vt<1,!ft.visible)return;let ee=(Dt-1.5)*.16;ft.position.set(ee+(Dt%2?.06:-.06)*Vt,.035+.09*Vt,-.6-.14*Vt),ft.scale.setScalar(.55+Vt*1.15),Mt.opacity=.55*(1-Vt)})})}function Um(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Rd(r={}){let t=Um(r.seed??47),{stage:e,part:n,finish:i}=xe("popper",r),s=oe((Lt,ft)=>{Lt.fillStyle="#3a3734",Lt.fillRect(0,0,ft,ft);let Mt=Lt.createLinearGradient(0,ft*.25,0,ft*.85);Mt.addColorStop(0,"rgba(20,18,16,0.1)"),Mt.addColorStop(.5,"rgba(18,16,14,0.55)"),Mt.addColorStop(1,"rgba(42,36,30,0.2)"),Lt.fillStyle=Mt,Lt.fillRect(0,0,ft,ft);for(let Dt of[.3,.7])for(let Vt=0;Vt<16;Vt++)Lt.fillStyle="rgba(120,70,44,0.28)",Lt.fillRect(ft*Dt+(Vt%3-1)*3,Vt/16*ft,3,ft*.03)},512),a=St(vt("#ffffff",{map:s,flatShading:!0}),"iron",{age:.23,fade:.1,flatShading:!0,metalness:.56,normalScale:.37}),o=St("#58534b","iron",{age:.6,fade:.14,flatShading:!0,metalness:.55,normalScale:.4}),l=St("#b9673f","enamel",{age:.55,fade:.2,flatShading:!0,metalness:.32,normalScale:.34}),c=St("#d4a43a","enamel",{age:.35,fade:.15,flatShading:!0,normalScale:.28}),h=St("#8c6645","timber",{age:.45,fade:.14,flatShading:!0,normalScale:.32}),u=St("#2e2c2a","rubber",{age:.35,flatShading:!1,normalScale:.24}),d=St("#c9b58a","canvas",{age:.42,fade:.15,flatShading:!1,normalScale:.26}),f=oe((Lt,ft)=>{Lt.fillStyle="#e8dfc8",Lt.fillRect(0,0,ft,ft);let Mt=ft/2,Dt=ft/2,Vt=ft*.4;Lt.strokeStyle="#a8392c",Lt.lineWidth=ft*.045,Lt.beginPath(),Lt.arc(Mt,Dt,Vt*.76,-.35,.85),Lt.stroke(),Lt.strokeStyle="#332d26";for(let ee=0;ee<=10;ee++){let X=-Math.PI*1.2+ee/10*Math.PI*1.45;Lt.lineWidth=ee%2===0?5:3,Lt.beginPath(),Lt.moveTo(Mt+Math.cos(X)*Vt*.64,Dt+Math.sin(X)*Vt*.64),Lt.lineTo(Mt+Math.cos(X)*Vt*.86,Dt+Math.sin(X)*Vt*.86),Lt.stroke()}},256),_=vt("#ffffff",{map:f,flatShading:!1}),p=vt("#a8392c",{flatShading:!0}),v=oe((Lt,ft)=>{Lt.fillStyle="#f2ede0",Lt.fillRect(0,0,ft,ft);for(let Mt=0;Mt<650;Mt++){let Dt=Mt*193%509/509*ft,Vt=Mt*317%503/503*ft;Lt.fillStyle=Mt%3===0?"#e5dcc3":Mt%2===0?"#fbfaf5":"#f4efe2",Lt.beginPath(),Lt.ellipse(Dt,Vt,5.5,3.2,Mt%7*.45,0,Ot),Lt.fill()}},256),m=St(vt("#ffffff",{map:v,flatShading:!1}),"rubber",{age:.1,flatShading:!1,normalScale:.25}),g=-.22,b=r.proportions!=="metric"?1.37:1.24,M=.53,E=.265,I=n("stand",e,g,0,0),L=.22,A=.18,k=.415;for(let Lt of[-1,1])for(let ft of[-1,1])wt(I,[Lt*(L+.02),.008,ft*(A+.02)],[Lt*L,k,ft*A],.014,o,6),te(se(I,.044,.012,.044,o,Lt*(L+.02),.006,ft*(A+.02)),.08);At(I,L*2+.04,.026,.028,.003,o,0,k,-A,1),At(I,L*2+.04,.026,.028,.003,o,0,k,A,1);for(let Lt of[-1,1])At(I,.028,.026,A*2+.03,.003,o,Lt*L,k,0,1),wt(I,[Lt*(L+.01),.16,-A],[Lt*(L+.01),.16,A],.011,o,6);wt(I,[-L,.26,-A],[L,.26,-A],.011,o,6),wt(I,[-L,.26,A],[L,.26,A],.011,o,6);for(let Lt of[-1,1]){let ft=Lt*.255;wt(I,[ft,k,-.055],[ft,M,0],.013,o,6),wt(I,[ft,k,.055],[ft,M,0],.013,o,6),Et(I,.022,.022,.032,o,ft,M,0,10).rotation.z=Math.PI/2}let N=M+.144*b+.068;wt(I,[-.255,M,-.05],[-.255,N-.05,-.05],.009,o,6),wt(I,[-.255,N-.05,-.05],[-.13,N-.05,-.05],.009,o,6);let P=n("gauge",I,-.13,N,-.05);P.rotation.y=Math.PI;let D=Et(P,.068,.068,.028,c,0,0,0,16);D.rotation.x=Math.PI/2;let H=Et(P,.058,.058,.004,_,0,0,.014,16);H.rotation.x=Math.PI/2;let G=n("needle",P,0,0,.019);se(G,.006,.044,.003,p,0,.018,0),Et(G,.009,.009,.005,o,0,0,0,8).rotation.x=Math.PI/2,G.rotation.z=.72;let K=n("drum",I,0,M,0),T=n("drumBody",K);T.scale.set(1,b,b);let j=Se(T,[[.001,-.275],[.095,-.275],[.125,-.225],[.132,-.14],[.132,.14],[.122,.235],[.112,.265],[.095,.265],[.095,.245]],a,18);j.rotation.z=-Math.PI/2,te(j,.07),Et(T,.014,.014,.6,o,-.02,0,0,10).rotation.z=Math.PI/2;for(let Lt of[-.11,.11]){let ft=he(T,.133,.011,o,Lt,0,0,18,6);ft.rotation.y=Math.PI/2;for(let Mt=0;Mt<4;Mt++){let Dt=Mt/4*Ot+.35,Vt=Et(T,.009,.009,.02,o,Lt,Math.cos(Dt)*.142,Math.sin(Dt)*.142,6);Vt.rotation.x=-Dt}}let lt=n("drumLid",K,E,-.112*b,0);lt.scale.set(1,b,b);let nt=Se(lt,[[.114,0],[.112,.016],[.088,.044],[.042,.062],[.001,.066]],o,18,0,.112,0);nt.rotation.z=-Math.PI/2,Et(lt,.012,.012,.045,o,0,0,0,8).rotation.x=Math.PI/2,At(lt,.022,.028,.026,.003,o,.015,.215,0,1);let Y=n("crank",I,-.3,M,0);wt(Y,[0,0,0],[-.045,0,0],.011,o,8),wt(Y,[-.045,0,0],[-.045,-.14,0],.01,o,8),Et(Y,.016,.014,.095,h,-.095,-.14,0,12).rotation.z=Math.PI/2;let $=n("burner",I,0,.215,0);Et($,.082,.062,.045,o,0,.022,0,14),he($,.072,.012,o,0,.045,0,14,6).rotation.x=Math.PI/2,wt($,[-.14,.015,-.06],[0,.015,0],.01,o,8);let Z=vt("#6f8fd8",{emissive:"#6f8fd8",emissiveIntensity:.85,transparent:!0,opacity:.7,flatShading:!0}),Q=[];for(let[Lt,ft,Mt]of[[-.032,.024,.055],[.036,.012,.05],[-.005,-.035,.052]]){let Dt=new le(new ms(.022,Mt,8),Z);Dt.position.set(Lt,.072,ft),Dt.castShadow=!1,$.add(Dt),Q.push([Dt,Mt])}let ht=-.59,ct=-.23,ut=.145,x=n("tank",e,ht,0,ct);te(Se(x,[[.092,0],[.112,.005],[.112,.042],[.145,.065],[.145,.34],[.132,.41],[.068,.46],[.042,.465]],l,18),.06);for(let Lt of[.85,2.3,-2.3,-.85])wt(x,[Math.cos(Lt)*.088,.455,Math.sin(Lt)*.088],[Math.cos(Lt)*.086,.545,Math.sin(Lt)*.086],.011,l,6);he(x,.088,.011,l,0,.545,0,16,6).rotation.x=Math.PI/2,Et(x,.014,.016,.055,o,0,.49,0,8),Et(x,.028,.028,.01,o,0,.522,0,10),pe(x,[[.02,.5,.01],[.16,.43,.09],[.2,.17,.145],[g-ht-.14,.23,-ct-.06]],.01,u,16,6);let w=.1,U=.7,B=.167,S=.157,C=.089,V=(U-w)/2,z=n("cage",e,w+V,0,C),st=oe((Lt,ft)=>{Lt.strokeStyle="#ffffff",Lt.lineWidth=2.4,Lt.beginPath();for(let Mt=0;Mt<=42;Mt++){let Dt=Mt*ft/42;Lt.moveTo(Dt,0),Lt.lineTo(Dt,ft)}for(let Mt=0;Mt<=23;Mt++){let Dt=Mt*ft/23;Lt.moveTo(0,Dt),Lt.lineTo(ft,Dt)}Lt.stroke()},256),J=vt("#594b3a",{map:st,alphaTest:.38,side:_e,metalness:.36}),R=new le(new Nn(S,S,2*V,20,1,!0),J);R.rotation.z=Math.PI/2,R.position.y=B,z.add(R);for(let Lt of[-V,0,V])he(z,S,.005,o,Lt,B,0,20,5).rotation.y=Math.PI/2;let rt=new le(new Ii(S,20),J);rt.rotation.y=Math.PI/2,rt.position.set(V,B,0),z.add(rt);for(let Lt of[-.082,.082])wt(z,[-V,.014,Lt],[V,.014,Lt],.009,o,6);let q=n("sack",e,.59,0,-.191);q.scale.set(.84,.74,.84),te(Se(q,[[.001,0],[.13,0],[.155,.08],[.145,.22],[.132,.3],[.148,.32],[.125,.29]],d,14),.06);let tt=he(q,.138,.022,d,0,.31,0,14,6);tt.rotation.x=Math.PI/2,ie(q,.24,.11,.24,m,0,.295,0,12,7);let it=n("puffs",e),dt=new gi(1,6,4),Tt=[vt("#fcfaf4",{roughness:.65}),vt("#efe7d2",{roughness:.68}),vt("#e2d6b6",{roughness:.72})],xt=.55,It=2.75,kt=1/120,bt=Math.round((It-xt)/kt),Gt=90,Bt=[];for(let Lt=0;Lt<Gt;Lt++){let ft=Tt[Lt<8?2:Lt%2],Mt=new le(dt,ft);Mt.castShadow=!1,Mt.position.set(g+E,M,0),Mt.scale.setScalar(1e-4),Mt.visible=!1,it.add(Mt);let Dt=.8+t()*.45,Vt=t()*.07,ee=1.65+t()*1,X=g+E+(t()-.5)*.02,fe=M+(t()-.5)*.08,De=(t()-.5)*.08,ce=.72+t()*.76,mt=.5+t()*1.1,yt=.16+(t()-.5)*.38,at=t()*Ot,Ct=t()*Ot,Wt=(t()-.5)*14,Ft=[];for(let ae=0;ae<=bt;ae++){if(ae*kt<Vt){Ft.push([X,fe,De]);continue}Ft.push([X,fe,De]);let de=fe;mt-=9.8*kt,X+=ce*kt,fe+=mt*kt,De+=yt*kt,X>U-.03&&X-ce*kt<=U-.03&&fe<B+S&&Math.abs(De-C)<=S&&(X=U-.03,ce=-Math.abs(ce)*.3);let Pe=Math.abs(De-C),We=X>=w&&X<=U&&Pe<=S*.92,en=B-Math.sqrt(Math.max(0,S**2-Pe**2))+.024;We&&de>=en&&fe<en?(fe=en,-mt>.35?(mt*=-.28,ce*=.65,yt*=.65):(mt=0,ce*=.6,yt*=.6)):fe<.024&&(fe=.024,-mt>.35?(mt*=-.28,ce*=.58,yt*=.58):(mt=0,ce*=.82,yt*=.82))}Bt.push({mesh:Mt,sizeMul:Dt,delay:Vt,dieT:ee,yaw:at,pitch:Ct,spin:Wt,frames:Ft})}let $t=n("smoke",e),Rt=new gi(1,7,5),Kt=[];for(let Lt=0;Lt<5;Lt++){let ft=vt("#dcd4c4",{transparent:!0,depthWrite:!1,opacity:.62}),Mt=new le(Rt,ft);Mt.castShadow=!1,Mt.position.set(g+E,M,0),Mt.scale.setScalar(1e-4),Mt.visible=!1,$t.add(Mt),Kt.push({mesh:Mt,mat:ft,ox:.12+Lt*.11,oy:M-.02+(t()-.5)*.1,oz:(t()-.5)*.18,baseR:.08+t()*.05})}let jt=2.9;return i(jt,(Lt,ft,Mt,Dt=1)=>{let Vt=Ot*.25*Lt;K.rotation.x=Vt,Y.rotation.x=Vt;let ee=Mt?Dt:1;if(!Mt){G.rotation.z=.72+.03*ke(Lt,4.5),Q.forEach(([at,Ct],Wt)=>{let Ft=1+.1*ke(Lt+Wt*.21,5.2);at.scale.set(Ft,Ft,Ft),at.position.y=.048+Ct*Ft*.45}),Bt.forEach(at=>{at.mesh.visible=!1,at.mesh.position.set(g+E,M,0),at.mesh.scale.setScalar(1e-4)}),Kt.forEach(at=>{at.mesh.visible=!1,at.mesh.position.set(g+E,M,0),at.mesh.scale.setScalar(1e-4)});return}let X=ft*jt;if(X<.55)G.rotation.z=.72+.03*ke(Lt,4.5)*ee-1.6*Ve(ot(X,0,.45));else if(X<1.35){let at=ot(X,.55,.68),Ct=ot(X,.68,1.35),Wt=Math.abs(Math.sin(Ot*1.4*Ct))*Math.exp(-3.8*Ct)*.25;G.rotation.z=(.72-1.6)*(1-Ht(at))+.72*Ht(at)-Wt}else G.rotation.z=.72+.03*ke(Lt,4.5)*ee;let fe=X<.45?.005*Ht(ot(X,.05,.45))*Math.sin(X*95):0,De=X>=.45&&X<.55?-.01*Ht(ot(X,.45,.55)):0,ce=ot(X,.55,1.55),mt=X>=.55&&X<1.6?-.08*Math.exp(-3.6*ce)*Math.cos(Ot*1.15*ce)*(1-Ht(ot(ce,.75,1))):0,yt=.06*Zt(ot(X,.55,.65));if(I.scale.set(1+yt*.5,1-yt,1+yt*.5),I.position.set(g+fe+De+mt,Math.abs(fe)*.25,fe*.4),X>=.55&&X<2.75){let at=Gn(ot(X,.55,.67)),Ct=ot(X,.67,1.55),Wt=Ct>0&&Ct<1?ln(Ct,2.4,4.6)*.35:0,Ft=Ht(ot(X,1.65,2.68)),ae=(1.9*at*(1-.48*Ht(ot(X,.67,1.15)))+Wt)*(1-Ft);lt.rotation.z=-Math.max(0,Math.min(2.05,ae))}if(X>=.55&&X<1.65){let at=ot(X,.55,1.65),Ct=.08*ln(at,2,4)*(1-Ht(ot(at,.72,1)));x.rotation.z=Ct,x.position.y=ut*Math.abs(Math.sin(Ct))}Q.forEach(([at,Ct],Wt)=>{let Ft=1+.1*ee*ke(Lt+Wt*.21,5.2)+.09*(1-ee)*Math.sin(X*18+Wt*2.1);at.scale.set(Ft,Ft,Ft),at.position.y=.048+Ct*Ft*.45}),Kt.forEach((at,Ct)=>{let Wt=ot(X,.55+Ct*.02,2.35+Ct*.04);if(Wt<=0||Wt>=1){at.mesh.visible=!1,at.mesh.position.set(g+E,M,0),at.mesh.scale.setScalar(1e-4);return}at.mesh.visible=!0,at.mesh.position.set(at.ox+Wt*.55,at.oy+Wt*.42,at.oz*(.6+Wt)),at.mesh.scale.setScalar(at.baseR*(.65+2.2*Wt)),at.mat.opacity=.62*Math.sin(Math.PI*Wt)*(1-.5*Wt)}),Bt.forEach(at=>{let Ct=X-xt;if(Ct<at.delay||X>=at.dieT){at.mesh.visible=!1,at.mesh.position.set(g+E,M,0),at.mesh.scale.setScalar(1e-4);return}let Wt=Math.min(bt,Math.max(0,Math.floor(Ct/kt))),[Ft,ae,re]=at.frames[Wt],de=ot(X,at.dieT-.25,at.dieT),Pe=at.sizeMul*(1-de);if(Pe<=.02){at.mesh.visible=!1,at.mesh.position.set(g+E,M,0),at.mesh.scale.setScalar(1e-4);return}at.mesh.visible=!0,at.mesh.position.set(Ft,ae,re),at.mesh.rotation.set(at.pitch+Ct*at.spin,at.yaw+Ct*at.spin*.7,0),at.mesh.scale.set(.0176*Pe,.0096*Pe,.0104*Pe)})})}function Fm(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Cd(r={}){let t=Fm(r.seed??87),{root:e,stage:n,part:i,finish:s}=xe("phone-booth",r),a=St("#a49d8d","concrete",{age:.5,fade:.14,flatShading:!0,normalScale:.45}),o=oe((mt,yt)=>{mt.fillStyle="#9aa3a6",mt.fillRect(0,0,yt,yt);let at=mt.createLinearGradient(0,yt*.8,0,yt);at.addColorStop(0,"rgba(116,74,46,0)"),at.addColorStop(.45,"rgba(118,78,48,0.44)"),at.addColorStop(1,"rgba(92,62,42,0.74)"),mt.fillStyle=at,mt.fillRect(0,yt*.8,yt,yt*.2);for(let Ct=0;Ct<36;Ct++){let Wt=Ct*89%499/499*yt,Ft=yt*(.76+Ct*37%100/420);mt.fillStyle=Ct%2?"rgba(132,74,40,0.48)":"rgba(92,82,66,0.36)",mt.fillRect(Wt,Ft,4+Ct%5*3,10+Ct%6*6)}for(let Ct=0;Ct<32;Ct++){let Wt=Ct*151%503/503*yt;mt.fillStyle=Ct%2?"rgba(218,224,228,0.20)":"rgba(110,118,122,0.16)",mt.fillRect(Wt,0,2,yt)}},512),l=St(vt("#ffffff",{map:o,flatShading:!0}),"zinc",{age:.52,fade:.12,flatShading:!0,metalness:.6,normalScale:.3}),c=St("#929a9e","zinc",{age:.48,fade:.12,flatShading:!0,metalness:.58,normalScale:.28}),h=St("#b6bcc0","zinc",{age:.28,fade:.08,flatShading:!0,metalness:.66,normalScale:.22}),u=oe((mt,yt)=>{mt.fillStyle="#2b3f66",mt.fillRect(0,0,yt,yt);for(let at=0;at<30;at++){let Ct=at%4,Wt=at*113%487/487*yt,Ft=Ct===0?3:Ct===1?yt-16:Wt,ae=Ct===2?3:Ct===3?yt-16:Wt;mt.fillStyle=at%3===0?"rgba(136,78,44,0.42)":"rgba(166,174,182,0.40)",mt.fillRect(Ft,ae,7+at%4*4,5+at%3*3)}},512),d=St(vt("#ffffff",{map:u,flatShading:!0}),"enamel",{age:.4,fade:.15,flatShading:!0,metalness:.28,normalScale:.24}),f=oe((mt,yt)=>{mt.fillStyle="#2b3f66",mt.fillRect(0,0,yt,yt),mt.save(),mt.translate(yt*.2,yt*.5),mt.scale(.28,1.85),mt.rotate(-.55),mt.fillStyle="#edeae0",mt.beginPath(),mt.roundRect(-52,-16,104,24,10),mt.fill(),mt.beginPath(),mt.roundRect(-56,-4,30,34,8),mt.roundRect(26,-4,30,34,8),mt.fill(),mt.restore(),mt.save(),mt.fillStyle="#efeae0",mt.textAlign="center",mt.textBaseline="middle",mt.translate(yt*.58,yt*.51),mt.scale(.36,2.25),mt.font='bold 124px "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif',mt.fillText("\uACF5\uC911\uC804\uD654",0,0),mt.restore();for(let at=0;at<18;at++){let Ct=at*127%491/491*yt,Wt=at%2?4:yt-12;mt.fillStyle=at%3?"rgba(164,170,178,0.40)":"rgba(136,78,44,0.38)",mt.fillRect(Ct,Wt,9+at%4*4,5)}},512),_=St(vt("#ffffff",{map:f,flatShading:!0}),"enamel",{age:.38,fade:.15,flatShading:!0,metalness:.24,normalScale:.22}),p=oe((mt,yt)=>{mt.fillStyle="#cfe0df",mt.fillRect(0,0,yt,yt),mt.save();for(let[Ct,Wt,Ft]of[[.18,.075,.36],[.34,.035,.26],[.76,.055,.3]])mt.fillStyle=`rgba(255,255,255,${Ft})`,mt.beginPath(),mt.moveTo((Ct-.16)*yt,0),mt.lineTo((Ct-.16+Wt)*yt,0),mt.lineTo((Ct+.24+Wt)*yt,yt),mt.lineTo((Ct+.24)*yt,yt),mt.closePath(),mt.fill();mt.restore();let at=mt.createLinearGradient(0,yt*.84,0,yt);at.addColorStop(0,"rgba(155,150,136,0)"),at.addColorStop(1,"rgba(155,150,136,0.32)"),mt.fillStyle=at,mt.fillRect(0,yt*.84,yt,yt*.16);for(let[Ct,Wt,Ft,ae,re]of[[.24,.42,.16,.17,-.05],[.72,.3,.13,.14,.08],[.64,.72,.12,.09,-.04]])mt.save(),mt.translate(Ct*yt,Wt*yt),mt.rotate(re),mt.fillStyle="rgba(246,243,235,0.88)",mt.beginPath(),mt.moveTo(-Ft*yt/2,-ae*yt/2),mt.lineTo(Ft*yt*.46,-ae*yt*.48),mt.lineTo(Ft*yt*.5,ae*yt*.25),mt.lineTo(Ft*yt*.12,ae*yt*.46),mt.lineTo(-Ft*yt*.38,ae*yt*.38),mt.closePath(),mt.fill(),mt.fillStyle="rgba(182,175,160,0.45)",mt.fillRect(-Ft*yt*.34,-ae*yt*.22,Ft*yt*.55,6),mt.fillRect(-Ft*yt*.34,-ae*yt*.04,Ft*yt*.42,5),mt.restore()},512),v=vt("#ffffff",{map:p,transparent:!0,opacity:.2,depthWrite:!1,roughness:.12,metalness:.08,side:_e}),m=vt("#ece7d8",{transparent:!0,opacity:.74,depthWrite:!1,roughness:.85,side:_e}),g=oe((mt,yt)=>{mt.fillStyle="#e3d8bd",mt.fillRect(0,0,yt,yt);let at=mt.createRadialGradient(yt*.5,yt*.48,yt*.08,yt*.5,yt*.48,yt*.3);at.addColorStop(0,"rgba(72,62,48,0.44)"),at.addColorStop(1,"rgba(72,62,48,0)"),mt.fillStyle=at,mt.fillRect(0,0,yt,yt),mt.fillStyle="#2b3f66",mt.fillRect(yt*.18,yt*.1,yt*.64,yt*.1),mt.fillStyle="#eae4d4",mt.fillRect(yt*.24,yt*.135,yt*.52,yt*.03)},512),y=St(vt("#ffffff",{map:g,flatShading:!0}),"bakelite",{age:.4,fade:.14,flatShading:!0,normalScale:.24}),b=St("#2e2b28","bakelite",{age:.35,fade:.12,flatShading:!0,normalScale:.22}),M=St("#282624","rubber",{age:.3,fade:.1,flatShading:!1,normalScale:.25}),E=oe((mt,yt)=>{mt.fillStyle="#cdb66a",mt.fillRect(0,0,yt,yt),mt.fillStyle="#484336",mt.fillRect(0,0,yt*.14,yt),mt.strokeStyle="rgba(74,64,46,0.65)",mt.lineWidth=6,mt.strokeRect(yt*.22,yt*.14,yt*.66,yt*.72),mt.fillStyle="#433a2c",mt.textAlign="center",mt.textBaseline="middle",mt.font='bold 46px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',mt.fillText("\uC804\uD654\uBC88\uD638\uBD80",yt*.55,yt*.42)},256),I=St(vt("#ffffff",{map:E,flatShading:!0}),"textile",{age:.45,fade:.16,flatShading:!0,normalScale:.25}),L=St("#b49a5a","zinc",{age:.25,fade:.08,flatShading:!0,metalness:.68,normalScale:.18}),A=oe((mt,yt)=>{mt.fillStyle="#2c2926",mt.fillRect(0,0,yt,yt),mt.fillStyle="#d9d0b8",mt.beginPath(),mt.arc(yt/2,yt/2,yt*.42,0,Ot),mt.fill(),mt.fillStyle="#2e2b28",mt.beginPath(),mt.arc(yt/2,yt/2,yt*.19,0,Ot),mt.fill();for(let at=0;at<10;at++){let Ct=-.35+at*.44;mt.fillStyle="#25221f",mt.beginPath(),mt.arc(yt/2+Math.cos(Ct)*yt*.31,yt/2+Math.sin(Ct)*yt*.31,yt*.052,0,Ot),mt.fill()}},256),k=vt("#ffffff",{map:A,roughness:.42,flatShading:!0}),N=i("base",n),P=At(N,.98,.06,.98,.012,a,0,.03,0,1);te(P,.07);let D=i("frame",n),H=.06,G=2.03,K=H+G/2,T=.445;for(let mt of[-1,1])for(let yt of[-1,1]){let at=At(D,.056,G,.056,.005,l,mt*T,K,yt*T,1);te(at,.06)}te(At(D,.25,G,.056,.005,l,0,K,-T,1),.06);let j=.45,lt=.88;for(let mt of[H+.024,j,lt,H+G-.022]){At(D,.84,.042,.042,.004,l,0,mt,-T,1);for(let yt of[-1,1])At(D,.042,.042,.84,.004,l,yt*T,mt,0,1)}At(D,.84,.042,.044,.004,l,0,H+G-.022,T,1),At(D,.84,.02,.048,.003,c,0,H+.01,T,1);for(let mt of[-1,1])At(D,.036,G-.04,.044,.004,l,mt*.368,K,T,1),se(D,.054,G-.06,.018,c,mt*.405,K,T);let nt=i("roof",D,0,H+G,0),Y=At(nt,1.03,.16,1.03,.008,d,0,.08,0,1);te(Y,.05),se(nt,.9,.132,.008,_,0,.08,.517);let $=i("lamp",nt,0,-.018,0);At($,.56,.024,.14,.004,h,0,.012,0,1);let Z=vt("#f3f0e0",{emissive:"#000000",emissiveIntensity:0,roughness:.35,flatShading:!0}),Q=Et($,.018,.018,.48,Z,0,-.008,0,10);Q.rotation.z=Math.PI/2;let ht=vt("#fff8d6",{transparent:!0,opacity:.72,emissive:"#f6efc8",emissiveIntensity:.9,depthWrite:!1}),ct=se($,.5,.044,.056,ht,0,-.008,0);ct.castShadow=!1,ct.visible=!1,e.userData.nightLights=[{material:Z,dayColor:new ue("#000000"),dayIntensity:0,duskColor:new ue("#f6f1d8"),duskIntensity:1.1}];let ut=G-.06,x=H+G/2,w=i("glassL",D,-T,0,0);se(w,.008,ut,.83,v,0,x,0).castShadow=!1;let U=se(w,.002,.17,.13,m,-.006,1.38,.14);U.rotation.x=.06,U.castShadow=!1;let B=se(w,.002,.11,.09,m,-.006,1.06,-.18);B.rotation.x=-.08,B.castShadow=!1;let S=i("glassR",D,T,0,0);se(S,.008,ut,.83,v,0,x,0).castShadow=!1;let C=se(S,.002,.15,.11,m,.006,1.48,.1);C.rotation.x=-.05,C.castShadow=!1;let V=i("glassBack",D,0,0,-T);se(V,.83,ut,.008,v,0,x,0).castShadow=!1;let z=.7,st=1.96,J=i("door",D,-.35,H+.02,T);At(J,.036,st,.036,.004,l,.018,st/2,0,1),At(J,.036,st,.036,.004,l,z-.018,st/2,0,1),At(J,z-.04,.036,.036,.004,l,z/2,st-.018,0,1),At(J,z-.04,.04,.036,.004,l,z/2,.02,0,1),At(J,z-.04,.036,.036,.004,l,z/2,j-(H+.02),0,1),At(J,z-.04,.036,.036,.004,l,z/2,lt-(H+.02),0,1),se(J,z-.072,st-.076,.008,v,z/2,st/2,0).castShadow=!1;for(let mt of[-1,1])wt(J,[z-.065,.9,mt*.036],[z-.065,1.18,mt*.036],.009,h,8),wt(J,[z-.065,.92,0],[z-.065,.92,mt*.036],.007,h,6),wt(J,[z-.065,1.16,0],[z-.065,1.16,mt*.036],.007,h,6);for(let mt of[.28,.96,1.64])Et(J,.01,.01,.048,h,0,mt,.018,8);let R=1.15,rt=1.38,q=-T+.028+.012+.074*R,tt=i("phone",D,0,rt,q);At(tt,.28*R,.42*R,.02,.004,c,0,0,-.074*R-.01,1);let it=At(tt,.235*R,.355*R,.148*R,.014,y,0,0,0,1);te(it,.05),At(tt,.072*R,.036*R,.022*R,.004,h,.052*R,.145*R,.07*R,1),se(tt,.006*R,.022*R,.008*R,"#1f1d1b",.052*R,.145*R,.08*R);let dt=Et(tt,.058*R,.062*R,.018*R,k,0,-.005*R,.078*R,16);dt.rotation.x=Math.PI/2,wt(tt,[.036*R,-.042*R,.088*R],[.056*R,-.028*R,.092*R],.004*R,h,6),At(tt,.082*R,.064*R,.02*R,.004,h,.036*R,-.118*R,.072*R,1),se(tt,.062*R,.046*R,.01*R,"#221f1c",.036*R,-.118*R,.08*R),At(tt,.026*R,.044*R,.026*R,.003,h,-.125*R,.055*R,.01*R,1),wt(tt,[-.132*R,.055*R,.01*R],[-.155*R,.075*R,.025*R],.006*R,h,6),wt(tt,[-.132*R,.055*R,.01*R],[-.155*R,.075*R,-.005*R],.006*R,h,6);let Tt=[];for(let mt=0;mt<2;mt++){let yt=vt("#e8dec4",{transparent:!0,opacity:0,depthWrite:!1}),at=he(tt,.045,.0032,yt,0,.02,.12*R,20,6);at.castShadow=!1,at.visible=!1,at.scale.setScalar(1e-4),Tt.push([at,yt,mt])}let xt=[-.148*R,.065*R,.01*R],It=i("handset",tt,xt[0],xt[1],xt[2]);At(It,.028*R,.175*R,.028*R,.006,b,-.004*R,-.055*R,.002,1);let kt=Et(It,.026*R,.03*R,.034*R,b,.012*R,.032*R,.002,12);kt.rotation.z=-Math.PI/2-.18;let bt=Et(It,.026*R,.029*R,.034*R,b,.012*R,-.145*R,.002,12);bt.rotation.z=-Math.PI/2+.18;let Gt=[-.105*R,-.165*R,.012*R],Bt=i("cord",tt,Gt[0],Gt[1],Gt[2]);for(let mt=0;mt<11;mt++){let yt=he(Bt,.011*R,.0038*R,M,-.022*R*Math.sin(mt/10*Math.PI),-mt*.013*R,.004*Math.cos(mt),8,4);yt.rotation.x=Math.PI/2+.16}let $t=i("shelf",D,0,.94,-T+.028),Rt=new Ge;Rt.moveTo(-.27,0),Rt.absarc(0,0,.27,Math.PI,Ot,!1),Rt.closePath();let Kt=new je(Rt,{depth:.016,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:1,curveSegments:12});Kt.rotateX(-Math.PI/2);let jt=new le(Kt,c);jt.castShadow=!0,jt.receiveShadow=!0,$t.add(jt),te(jt,.06),wt($t,[0,-.004,.17],[0,-.095,.015],.009,l,6);let Lt=At($t,.19,.04,.24,.004,I,.04,.036,.12,1);Lt.rotation.y=.28,te(Lt,.05);let ft=se($t,.178,.03,.228,"#e3dac2",.04,.036,.12);ft.rotation.y=.28;let Mt=i("coins",n),Dt=.014,Vt=.0035,ee=[.036*R,rt-.118*R,q+.088*R],X=1/60,fe=140,De=[];for(let mt=0;mt<8;mt++){let yt=Et(Mt,Dt,Dt,Vt,L,ee[0],ee[1],ee[2],12);yt.visible=!1,yt.scale.setScalar(1e-4);let at=mt===2||mt===5,Ct=.5+mt*.04,Wt=1.65+mt%4*.16+Math.floor(mt/4)*.22,Ft=ee[0],ae=ee[1],re=ee[2],de=at?mt===2?-.06:.14:(t()-.5)*.55,Pe=.35+t()*.45,We=at?1.18+(mt===5?.22:0):.38+t()*.52,en=4+t()*8,Rn=(t()-.5)*10,zn=[[Ft,ae,re,0,0]],gn=0,hn=0;for(let Ze=1;Ze<=fe;Ze++){Pe-=9.8*X,Ft+=de*X,ae+=Pe*X,re+=We*X,at?(Ft<-.28&&(Ft=-.28,de=Math.abs(de)*.4),Ft>.3&&(Ft=.3,de=-Math.abs(de)*.4)):(Ft<-.4&&(Ft=-.4,de=Math.abs(de)*.45),Ft>.4&&(Ft=.4,de=-Math.abs(de)*.45),re>.4&&(re=.4,We=-Math.abs(We)*.45));let Sn=Math.abs(Ft)<.49&&Math.abs(re)<.49;Math.hypot(de,Pe,We)>.05?(gn+=en*X,hn+=Rn*X):(gn*=.55,hn*=.55);let Cn=(Math.abs(Math.sin(gn))+Math.abs(Math.sin(hn)))*Dt,W=(Sn?H:0)+Math.max(Vt*.5,Math.min(Dt,Cn))+.0015;ae<=W&&(ae=W,Math.abs(Pe)>.14?(Pe=-Pe*.3,de*=.78,We*=.8):(Pe=0,de*=.9,We*=.9,Math.hypot(de,We)<.04&&(de=0,We=0))),zn.push([Ft,ae,re,gn,hn])}De.push({mesh:yt,spawnT:Ct,dieT:Wt,frames:zn})}let ce=2.6;return s(ce,(mt,yt,at,Ct=1)=>{let Wt=at?Ct:1,Ft=yt*ce,ae=mt>0?mt%4.6:0,re=Wt>0&&ae>4.32&&ae<4.52?.02*Wt*Zt(ot(ae,4.32,4.52)):0;if(!at){tt.position.set(0,rt,q),D.position.set(0,0,0),It.position.set(xt[0],xt[1],xt[2]),It.rotation.set(0,0,re),Bt.scale.set(1,1,1),Bt.rotation.set(0,0,0),J.rotation.y=0,ct.visible=!1,Tt.forEach(([et,pt])=>{et.visible=!1,et.position.set(0,.02,.12*R),et.scale.setScalar(1e-4),pt.opacity=0}),De.forEach(et=>{et.mesh.visible=!1,et.mesh.position.set(ee[0],ee[1],ee[2]),et.mesh.rotation.set(0,0,0),et.mesh.scale.setScalar(1e-4)});return}let de=.032*Zt(ot(Ft,.03,.16)),Pe=.048*Zt(ot(Ft,.2,.37)),We=Ht(ot(Ft,0,.08))*(1-Ht(ot(Ft,.36,.55))),en=.004*We*Math.sin(Ft*96),Rn=.003*We*Math.cos(Ft*112);tt.position.set(en,rt+Math.abs(en)*.4,q+Rn),D.position.set(en*.5,0,Rn*.5),Tt.forEach(([et,pt,Pt])=>{let Nt=ot(Ft,Pt===0?.02:.14,Pt===0?.28:.4);if(Nt<=0||Nt>=1||Ft>=.4){et.visible=!1,et.position.set(0,.02,.12*R),et.scale.setScalar(1e-4),pt.opacity=0;return}et.visible=!0,et.position.set(0,.02,.12*R+Nt*.22),et.scale.setScalar(.65+Nt*2.12),pt.opacity=.68*(1-Nt)});let zn=Gn(ot(Ft,.4,.85),1.5),gn=Ht(ot(Ft,.85,1.9)),hn=Ft>.85&&Ft<2.25?ln(ot(Ft,.85,2.25),2.8,4.8)*(1-Ht(ot(Ft,1.9,2.25)))*.16:0,Ze=Math.max(0,zn*(1-gn)+hn);It.position.set(xt[0]+.05*Ze,xt[1]+.12*Ze,xt[2]+.35*Ze),It.rotation.set(-.32*Ze,.28*Ze,re+de+Pe-.42*Ze);let Sn=1+1.5*Math.min(1,Ze);Bt.scale.set(1/Math.sqrt(Sn),Sn,1/Math.sqrt(Sn)),Bt.rotation.x=-.58*Ze,Bt.rotation.z=.15*Ze;let Xe=Gn(ot(Ft,.45,.85),1.45),Cn=Ht(ot(Ft,.9,1.95)),W=Ft>.9&&Ft<2.3?ln(ot(Ft,.9,2.3),2.5,4.4)*(1-Ht(ot(Ft,1.95,2.3)))*.18:0,_t=Math.max(0,.6*Xe*(1-Cn)+W);J.rotation.y=-_t;let F=Ft>=.52&&Ft<.6||Ft>=.68&&Ft<.76||Ft>=.86&&Ft<.96;ct.visible=F,De.forEach(et=>{if(Ft<et.spawnT||Ft>=et.dieT||yt>=.95){et.mesh.visible=!1,et.mesh.position.set(ee[0],ee[1],ee[2]),et.mesh.scale.setScalar(1e-4);return}let pt=Ft-et.spawnT,Pt=Math.min(fe,Math.max(0,Math.floor(pt/X))),[zt,gt,Nt,qt,ne]=et.frames[Pt],Qt=Ht(ot(Ft,et.dieT-.18,et.dieT)),Xt=Math.max(.001,1-Qt);et.mesh.visible=!0,et.mesh.position.set(zt,gt,Nt),et.mesh.rotation.set(qt,0,ne),et.mesh.scale.setScalar(Xt)})})}function Pd(r={}){let{stage:t,part:e,finish:n}=xe("cargo-bike",r),i=oe((ft,Mt)=>{ft.fillStyle="#2d2b29",ft.fillRect(0,0,Mt,Mt);for(let Vt=0;Vt<48;Vt++){let ee=Vt*101%499/499*Mt,X=Vt*179%503/503*Mt;ft.fillStyle=Vt%3===0?"rgba(142,78,42,0.58)":"rgba(138,136,128,0.44)",ft.fillRect(ee,X,7+Vt%5*4,4+Vt%3*3)}let Dt=ft.createLinearGradient(0,Mt*.76,0,Mt);Dt.addColorStop(0,"rgba(128,108,82,0)"),Dt.addColorStop(1,"rgba(124,104,78,0.52)"),ft.fillStyle=Dt,ft.fillRect(0,Mt*.76,Mt,Mt*.24)},512),s=St(vt("#ffffff",{map:i,flatShading:!0}),"enamel",{age:.6,fade:.14,flatShading:!0,metalness:.36,normalScale:.3}),a=oe((ft,Mt)=>{ft.fillStyle="#2d2b29",ft.fillRect(0,0,Mt,Mt),ft.fillStyle="#6b2e2c",ft.fillRect(0,Mt*.3,Mt,Mt*.07),ft.fillRect(0,Mt*.63,Mt,Mt*.07),ft.fillStyle="rgba(204,188,158,0.34)",ft.fillRect(0,Mt*.48,Mt,Mt*.03);for(let Dt=0;Dt<24;Dt++){let Vt=Dt*131%499/499*Mt,ee=Dt*67%499/499*Mt;ft.fillStyle="rgba(136,78,44,0.42)",ft.fillRect(Vt,ee,9,5)}},512),o=St(vt("#ffffff",{map:a,flatShading:!0}),"enamel",{age:.52,fade:.18,flatShading:!0,metalness:.32,normalScale:.26}),l=St("#34312d","iron",{age:.48,fade:.12,flatShading:!0,metalness:.5,normalScale:.36}),c=St("#423f3a","iron",{age:.58,fade:.14,flatShading:!0,metalness:.52,normalScale:.36}),h=St("#8e8a82","zinc",{age:.34,fade:.1,flatShading:!0,metalness:.7,normalScale:.22}),u=St("#7d7a73","zinc",{age:.32,fade:.1,flatShading:!0,metalness:.62,normalScale:.22}),d=oe((ft,Mt)=>{ft.fillStyle="#272522",ft.fillRect(0,0,Mt,Mt);for(let Dt=0;Dt<85;Dt++){let Vt=Dt*83%499/499*Mt,ee=Dt*139%509/509*Mt;ft.fillStyle=Dt%2?"rgba(130,108,84,0.18)":"rgba(148,128,100,0.12)",ft.beginPath(),ft.ellipse(Vt,ee,10+Dt%5*4,4+Dt%3*2,.25,0,Ot),ft.fill()}},512),f=St(vt("#ffffff",{map:d,flatShading:!1}),"rubber",{age:.48,fade:.12,flatShading:!1,normalScale:.26}),_=St("#2a2825","rubber",{age:.32,fade:.1,flatShading:!1,normalScale:.24}),p=St("#6b2e2c","rubber",{age:.45,fade:.2,flatShading:!1,normalScale:.28}),v=St("#e8e2d2","bakelite",{age:.34,fade:.12,flatShading:!0,normalScale:.22}),m=oe((ft,Mt)=>{ft.fillStyle="#e8e2d2",ft.fillRect(0,0,Mt,Mt);let Dt=ft.createLinearGradient(0,Mt*.78,0,Mt);Dt.addColorStop(0,"rgba(138,118,90,0)"),Dt.addColorStop(1,"rgba(138,118,90,0.34)"),ft.fillStyle=Dt,ft.fillRect(0,Mt*.78,Mt,Mt*.22),ft.save(),ft.fillStyle="rgba(168,38,30,0.92)",ft.textAlign="center",ft.textBaseline="middle",ft.font='bold 148px "AppleMyungjo", "Batang", "Malgun Gothic", serif',ft.translate(Mt*.5,Mt*.5),ft.scale(.86,1.12),ft.rotate(-.03),ft.fillText("\uB9C9\uAC78\uB9AC",0,0),ft.restore()},512),g=St(vt("#ffffff",{map:m,flatShading:!0}),"bakelite",{age:.32,fade:.12,flatShading:!0,normalScale:.22}),y=St("#6b2e2c","bakelite",{age:.35,fade:.16,flatShading:!0,normalScale:.18}),b=.355,M=.022,E=b-M,I=.57,L=-.57,A=I-L,k=.02,N=-Math.atan2(k,A);function P(ft,Mt,Dt,Vt,ee){let X=e(ft,Mt,Dt,Vt,ee),fe=he(X,E,M,f,0,0,0,20,7);te(fe,.06),he(X,E-.022,.009,u,0,0,0,18,5);let De=Et(X,.02,.02,.072,u,0,0,0,10);De.rotation.x=Math.PI/2;for(let ce=0;ce<18;ce++){let mt=ce/18*Ot,yt=ce%2?.022:-.022;wt(X,[Math.cos(mt)*.018,Math.sin(mt)*.018,yt],[Math.cos(mt)*(E-.024),Math.sin(mt)*(E-.024),0],.0026,u,5)}return X}function D(ft,Mt,Dt,Vt,ee,X){let fe=[];for(let mt=0;mt<=10;mt++){let yt=Vt+(ee-Vt)*(mt/10);fe.push([Mt+Math.cos(yt)*(b+.022),Dt+Math.sin(yt)*(b+.022),0])}let ce=pe(ft,fe,.022,X,10,5);ce.scale.z=1.15,te(ce,.06);for(let mt of[-.044,.044]){let yt=fe[0];wt(ft,[Mt,Dt,mt],[yt[0],yt[1],mt*.55],.004,u,5)}}let H=e("bike",t,0,0,0),G=e("frame",H),K=[-.06,.315,0],T=[-.24,.79,0],j=[.39,.59,0],lt=[.34,.81,0];te(wt(G,K,T,.018,s,8),.06),te(wt(G,K,j,.02,s,8),.06),te(wt(G,[-.225,.75,0],[.35,.77,0],.017,s,8),.06),te(wt(G,[-.205,.67,0],[.37,.68,0],.015,s,8),.06),te(wt(G,j,lt,.023,s,10),.06);let nt=Et(G,.028,.028,.085,s,K[0],K[1],0,10);nt.rotation.x=Math.PI/2;for(let ft of[-.056,.056])wt(G,[K[0],K[1],ft*.65],[L,b,ft],.012,s,6),wt(G,[-.22,.74,ft*.35],[L,b,ft],.011,s,6);let Y=At(G,.54,.135,.036,.008,o,-.31,.335,.052,1);Y.rotation.z=-.075,te(Y,.06);let $=Et(G,.095,.095,.038,s,K[0],K[1],.052,14);$.rotation.x=Math.PI/2,he(G,.072,.004,p,K[0],K[1],.07,14,4);let Z=Et(G,.052,.052,.036,s,L,b,.052,12);Z.rotation.x=Math.PI/2,D(G,L,b,Math.PI*.15,Math.PI*1.04,s);let Q=P("wheelR",G,L,b,0),ht=.755,ct=-.55,ut=e("rack",G,ct,ht,0);for(let ft of[-.18,.18])At(ut,.5,.02,.022,.004,l,0,0,ft,1);for(let ft of[-.24,0,.24])At(ut,.022,.018,.36,.003,l,ft,0,0,1);for(let ft of[-.128,-.064,0,.064,.128])se(ut,.48,.012,.018,l,0,.003,ft);At(ut,.018,.052,.36,.003,l,.245,.026,0,1);for(let ft of[-1,1])wt(ut,[.09,-.008,ft*.145],[L-ct,b-ht,ft*.062],.01,l,6),wt(ut,[-.15,-.008,ft*.145],[L-ct,b-ht,ft*.062],.01,l,6),wt(ut,[.22,-.005,ft*.1],[-.22-ct,.74-ht,ft*.025],.009,l,6);let x=e("load",ut,0,.012,0);function w(ft,Mt,Dt,Vt,ee,X,fe){let De=Le(ft,Mt,Dt,0,Vt);De.rotation.y=fe,te(At(De,.22,.215,.15,.022,ee,0,.108,0,1),.05);for(let ce of[.072,.144])At(De,.226,.014,.156,.004,ee,0,ce,0,1);return At(De,.11,.042,.122,.012,ee,.045,.226,0,1),pe(De,[[-.082,.205,0],[-.08,.278,0],[-.022,.29,0],[.015,.242,0]],.013,ee,12,6),Et(De,.022,.024,.032,ee,.058,.262,0,10),Et(De,.026,.026,.024,X,.058,.286,0,10),De}let U=w(x,"jugLeft",0,-.09,v,v,.06),B=w(x,"jugRight",0,.09,g,y,-.06),S=pe(x,[[.06,-.012,-.185],[.06,.14,-.172],[.06,.26,-.09],[.06,.26,.09],[.06,.14,.172],[.06,-.012,.185]],.0065,_,16,5),C=pe(x,[[-.05,-.012,-.185],[-.05,.14,-.172],[-.05,.26,-.09],[-.05,.26,.09],[-.05,.14,.172],[-.05,-.012,.185]],.0065,_,16,5),V=[.365,.7,0],z=e("steer",G,V[0],V[1],V[2]),st=I-V[0],J=b-V[1];At(z,.044,.03,.118,.005,h,.032,-.098,0,1);for(let ft of[-.052,.052])pe(z,[[.032,-.1,ft],[.105,-.22,ft*1.04],[st,J,ft]],.012,s,10,6);D(z,st,J,Math.PI*.18,Math.PI*1.02,s);let R=P("wheelF",z,st,J,0);wt(z,[-.015,.09,0],[-.055,.32,0],.014,h,8),wt(z,[-.055,.32,0],[-.025,.34,0],.016,h,8),pe(z,[[-.14,.39,-.3],[-.07,.39,-.22],[-.025,.34,-.09],[-.025,.34,0],[-.025,.34,.09],[-.07,.39,.22],[-.14,.39,.3]],.011,h,18,6);for(let ft of[-1,1])wt(z,[-.082,.39,ft*.232],[-.172,.39,ft*.312],.018,_,10),wt(z,[-.075,.375,ft*.22],[-.125,.335,ft*.285],.0055,h,5);let rt=[-.055,.405,.18],q=e("bell",z,rt[0],rt[1],rt[2]);Et(q,.024,.026,.012,c,0,0,0,12);let tt=ie(q,.056,.036,.056,h,0,.014,0,12,6),it=Le(q,"bellLever",.016,.002,.016);wt(it,[0,0,0],[.02,.004,.024],.004,h,5);let dt=[];for(let ft=0;ft<2;ft++){let Mt=vt("#e8dec4",{transparent:!0,opacity:0,depthWrite:!1}),Dt=he(q,.022,.0022,Mt,0,.032,.035,16,5);Dt.castShadow=!1,Dt.visible=!1,Dt.scale.setScalar(1e-4),dt.push([Dt,Mt,ft])}let Tt=e("saddle",G,-.25,.85,0);wt(Tt,[.01,-.07,0],[-.01,.02,0],.013,h,8);let xt=ie(Tt,.28,.075,.2,p,-.01,.048,0,14,8),It=xt.geometry.attributes.position;for(let ft=0;ft<It.count;ft++){let Mt=It.getX(ft),Dt=It.getY(ft),Vt=It.getZ(ft),X=1-.56*Math.max(0,Mt),fe=Dt>0?Dt*.72+.14*Math.max(0,-Mt):Dt*.65;It.setXYZ(ft,Mt,fe,Vt*X)}xt.geometry.computeVertexNormals(),te(xt,.06);for(let ft of[-.052,.052])Et(Tt,.016,.018,.048,c,-.085,.01,ft,8);let kt=e("crank",G,K[0],K[1],0),bt=Et(kt,.078,.078,.01,c,0,0,.046,14);bt.rotation.x=Math.PI/2,wt(kt,[0,0,.068],[.02,-.155,.076],.01,h,6),At(kt,.092,.024,.068,.004,_,.02,-.155,.125,1),wt(kt,[0,0,-.068],[-.02,.155,-.076],.01,h,6),At(kt,.092,.024,.068,.004,_,-.02,.155,-.125,1);let Bt=e("stand",G,L,.33,0),$t=-.35;for(let ft of[-1,1])wt(Bt,[0,0,ft*.075],[-.045,$t,ft*.145],.01,c,6),wt(Bt,[-.045,$t,ft*.145],[.015,$t,ft*.145],.01,c,6);wt(Bt,[-.045,$t,-.145],[-.045,$t,.145],.01,c,6),wt(Bt,[-.018,-.18,-.11],[-.018,-.18,.11],.008,c,6);let Rt=2.8,Kt=new O,jt=[];for(let ft of[R,Q,Bt])ft.traverse(Mt=>{Mt.isMesh&&jt.push(Mt)});function Lt(){H.updateMatrixWorld(!0);let ft=1/0;for(let Mt=0;Mt<jt.length;Mt++){let Dt=jt[Mt],Vt=Dt.geometry.attributes.position,ee=Dt.matrixWorld;for(let X=0;X<Vt.count;X++){let fe=Kt.fromBufferAttribute(Vt,X).applyMatrix4(ee).y;fe<ft&&(ft=fe)}}ft<.001&&(H.position.y+=.001-ft)}return n(Rt,(ft,Mt,Dt,Vt=1)=>{let ee=Dt?Vt:1,X=Mt*Rt,fe=ft>0?ft%5.2:0,De=ee>0&&fe>4.92&&fe<5.14?.02*ee*Zt(ot(fe,4.92,5.14)):0;if(!Dt){H.position.set(0,k*.5,0),H.rotation.set(0,0,N),z.rotation.y=De,dt.forEach(([Xe,Cn])=>{Xe.visible=!1,Xe.position.set(0,.032,.035),Xe.scale.setScalar(1e-4),Cn.opacity=0});return}let ce=Zt(ot(X,.04,.15))+Zt(ot(X,.18,.3));it.rotation.y=-.55*ce;let mt=Ht(ot(X,.04,.1))*(1-Ht(ot(X,.26,.4)));tt.position.set(.004*mt*Math.sin(X*110),.014+.003*mt*Math.cos(X*95),0);let yt=.01*(Zt(ot(X,.08,.2))+.7*Zt(ot(X,.22,.34)));dt.forEach(([Xe,Cn,W])=>{let et=ot(X,W===0?.03:.15,W===0?.23:.35);if(et<=0||et>=1||X>=.35){Xe.visible=!1,Xe.position.set(0,.032,.035),Xe.scale.setScalar(1e-4),Cn.opacity=0;return}Xe.visible=!0,Xe.position.set(0,.032+et*.03,.035+et*.09),Xe.scale.setScalar(.65+et*2.07),Cn.opacity=.68*(1-et)});let at=Ve(ot(X,.35,.55)),Ct=Ve(ot(X,2.1,2.45)),Wt=at*(1-Ct);Bt.rotation.z=-1.4*Wt;let Ft=N*(1-Wt),ae=k*.5*(1-Wt),re=.035*Zt(ot(X,.5,.59)),de=.035*Zt(ot(X,2.38,2.48)),Pe=re+de;H.scale.set(1+Pe*.5,1-Pe,1+Pe*.5);let We=0;if(X>=.55&&X<1.25)We=.38*Gn(ot(X,.55,1.25),1.35);else if(X>=1.25&&X<2.12){let Xe=ot(X,1.25,2.12);We=.38*ln(Xe,1.85,3.6)*(1-Ht(ot(Xe,.78,1)))}let en=De;if(X>=.55&&X<1.25)en+=-.5*Gn(ot(X,.55,1.25),1.2);else if(X>=1.25&&X<2.12){let Xe=ot(X,1.25,2.12);en+=-.5*ln(Xe,1.85,3.8)*(1-Ht(ot(Xe,.78,1)))}z.rotation.y=en;let Rn=Ve(ot(X,.55,1.25)),zn=Ht(ot(X,2.45,2.62)),gn=.15*Rn*(1-zn),hn=-gn/b;R.rotation.z=hn,Q.rotation.z=hn;let Ze=.06*Zt(ot(X,.76,1.28));B.position.set(0,yt,.09+Ze),B.rotation.x=.16*(Ze/.06),U.position.set(0,yt*.8,-.09+Ze*.22);let Sn=1+Ze/.37*.45;S.scale.z=Sn,C.scale.z=Sn,H.rotation.set(We,0,Ft),H.position.set(gn,ae,0),Lt()})}function Id(r,t,e,n=8){let i=[],s=[],a=[];t.forEach(([d,f,_,p,v],m)=>{for(let g=0;g<=n;g++){let y=g/n*Ot;if(i.push(d+Math.sin(y)*p,f+Math.cos(y)*v,_),s.push(g/n,m/(t.length-1)),m&&g){let b=m*(n+1)+g;a.push(b-n-2,b,b-n-1,b-n-2,b-1,b)}}});let o=i.length/3;i.push(t[0][0],t[0][1],t[0][2]),s.push(.5,0);for(let d=0;d<n;d++)a.push(o,d,d+1);let l=i.length/3,c=(t.length-1)*(n+1),h=t[t.length-1];i.push(h[0],h[1],h[2]),s.push(.5,1);for(let d=0;d<n;d++)a.push(l,c+d+1,c+d);let u=new be;return u.setIndex(a),u.setAttribute("position",new Yt(i,3)),u.setAttribute("uv",new Yt(s,2)),u.computeVertexNormals(),ve(r,u,e)}function Ld(r,t,e,n=!1){let i=new Ge;if(i.moveTo(-.34,.03),i.lineTo(.34,.03),i.lineTo(.34,.4),i.lineTo(0,.67),i.lineTo(-.34,.4),i.closePath(),n){let l=new Nr;l.moveTo(-.145,.03),l.lineTo(-.145,.23),l.absarc(0,.23,.145,Math.PI,0,!0),l.lineTo(.145,.03),l.closePath(),i.holes.push(l)}let s=new je(i,{depth:.032,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:1,curveSegments:10});s.translate(0,0,-.016),s.computeVertexNormals();let a=s.attributes.position,o=s.attributes.uv;for(let l=0;l<a.count;l++)o.setXY(l,a.getX(l)/.68+.5,a.getY(l)/.7);return o.needsUpdate=!0,ve(r,s,e,0,0,t)}function Dd(r,t,e,n,i,s,a){let o=new Ge;o.moveTo(t[0][0],t[0][1]);for(let c=1;c<t.length;c++)o.lineTo(t[c][0],t[c][1]);o.closePath();let l=new je(o,{depth:e,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:1});return l.translate(0,0,-e/2),l.computeVertexNormals(),ve(r,l,n,i,s,a)}function Nd(r={}){let{stage:t,part:e,finish:n}=xe("nureongi",r),i=St("#aa845c","timber",{age:.5,fade:.14,flatShading:!0,normalScale:.28}),s=St("#9b7751","timber",{age:.54,fade:.14,flatShading:!0,normalScale:.24}),a=oe((at,Ct)=>{at.fillStyle="#a47e56",at.fillRect(0,0,Ct,Ct);for(let Wt=0;Wt<18;Wt++)at.fillStyle=Wt%2?"rgba(64,44,24,0.14)":"rgba(220,192,150,0.10)",at.fillRect(0,Wt*29%256/256*Ct,Ct,4+Wt%3*3)},256),o=St(vt("#ffffff",{map:a,flatShading:!0}),"timber",{age:.45,fade:.12,flatShading:!0,normalScale:.16}),l=St("#745538","timber",{age:.58,fade:.15,flatShading:!0,normalScale:.28}),c=oe((at,Ct)=>{at.fillStyle="#929699",at.fillRect(0,0,Ct,Ct);for(let Ft=0;Ft<4;Ft++){let ae=(Ft+.5)*(Ct/4),re=at.createLinearGradient(ae-18,0,ae+18,0);re.addColorStop(0,"rgba(72,62,56,0)"),re.addColorStop(.5,"rgba(96,62,42,0.34)"),re.addColorStop(1,"rgba(72,62,56,0)"),at.fillStyle=re,at.fillRect(ae-18,0,36,Ct)}let Wt=[[.18,.2,.2],[.46,.14,.16],[.78,.24,.22],[.24,.78,.18],[.64,.72,.21],[.85,.84,.16],[.5,.48,.14]];for(let[Ft,ae,re]of Wt){let de=at.createRadialGradient(Ft*Ct,ae*Ct,2,Ft*Ct,ae*Ct,re*Ct);de.addColorStop(0,"rgba(136,72,38,0.68)"),de.addColorStop(.55,"rgba(132,76,46,0.34)"),de.addColorStop(1,"rgba(132,76,46,0)"),at.fillStyle=de,at.fillRect(0,0,Ct,Ct)}},512),h=St(vt("#ffffff",{map:c,flatShading:!0}),"zinc",{age:.48,fade:.1,flatShading:!0,metalness:.48,normalScale:.28}),u=oe((at,Ct)=>{at.fillStyle="#b49068",at.fillRect(0,0,Ct,Ct),at.fillStyle="rgba(78,54,32,0.25)";for(let Wt=0;Wt<Ct;Wt+=22)at.fillRect(0,Wt,Ct,3);at.save(),at.fillStyle="rgba(46,34,24,0.72)",at.textAlign="center",at.textBaseline="middle",at.translate(Ct*.5,Ct*.52),at.rotate(-.02),at.scale(.66,1.25),at.font='bold 104px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',at.fillText("\uB204\uB801\uC774",0,0),at.restore()},256),d=St(vt("#ffffff",{map:u,flatShading:!0}),"timber",{age:.46,fade:.12,flatShading:!0,normalScale:.22}),f=St("#ca842e","canvas",{age:.07,fade:.04,flatShading:!0,normalScale:.12}),_=St("#e8d5aa","canvas",{age:.05,fade:.03,flatShading:!0,normalScale:.1}),p=St("#5c3c24","canvas",{age:.1,fade:.04,flatShading:!0,normalScale:.14}),v=vt("#181311",{roughness:.12,flatShading:!1}),m=vt("#2d2623",{roughness:.3,flatShading:!0}),g=vt("#362216",{roughness:.72,flatShading:!0}),y=vt("#cf7d76",{roughness:.68,flatShading:!0}),b=St("#8f3834","textile",{age:.18,fade:.06,flatShading:!0,normalScale:.16}),M=St("#4a453f","iron",{age:.52,fade:.12,flatShading:!0,metalness:.58,normalScale:.34}),E=St("#b8b0a6","zinc",{age:.44,fade:.1,flatShading:!0,metalness:.65,normalScale:.26}),I=vt("#f3ede0",{roughness:.56,flatShading:!0}),L=vt("#dbb656",{roughness:.88,flatShading:!0}),A=-.2,k=-.05,N=e("house",t,A,0,k);for(let at of[-.3,.3])se(N,.048,.036,.48,l,at,.018,0);for(let at=0;at<6;at++){let Ct=-.26+at*.104;se(N,.094,.024,.46,l,Ct,.036,0)}for(let at=0;at<16;at++){let Ct=-.1+at*37%100/100*.2,Wt=0+at*61%100/100*.19,Ft=at*53%100/100*1.6-.8,ae=wt(N,[Ct-.08,.054+at%3*.005,Wt-.03],[Ct+.08,.058+at%2*.006,Wt+.04],.005,L,4);ae.rotation.y=Ft}te(Ld(N,.22,i,!0),.06),te(Ld(N,-.22,s,!1),.06);for(let at of[-.315,.315])for(let Ct of[-.22,.22])te(At(N,.056,.38,.048,.004,s,at,.22,Ct,1),.05);for(let at of[-.325,.325])for(let Ct=0;Ct<4;Ct++){let Wt=.08+Ct*.092;te(At(N,.03,.084,.4,.004,o,at,Wt,0,1),.04)}for(let at of[-1,1])se(N,.018,.2,.06,l,at*.155,.13,.185);let P=e("nameplate",N,0,.45,.248),D=At(P,.3,.078,.02,.004,d,0,0,0,1);D.rotation.z=-.055,te(D,.05);let H=he(N,.015,.005,M,.342,.15,.232,10,5);H.rotation.y=Math.PI/2;let G=e("roof",N,0,.395,0),K=.66,T=At(G,.47,.02,.56,.003,h,-.182,.15,0,1);T.rotation.z=K,te(T,.06);for(let at of[-.15,0,.15])se(T,.46,.018,.016,h,0,.014,at);let j=Le(G,"looseSheet",.01,.278,0),lt=At(j,.47,.02,.56,.003,h,.172,-.128,0,1);lt.rotation.z=-K,te(lt,.06);for(let at of[-.15,0,.15])se(lt,.46,.018,.016,h,0,.014,at);At(G,.062,.036,.57,.005,h,0,.286,0,1);let nt=.255,Y=.2,$=.9,Z=e("dog",t,nt,0,Y);Z.rotation.y=-.32,Z.scale.setScalar($);let Q=e("body",Z,0,0,0),ht=Bi(Q,[[.012,.124,.142,0,-.07],[.09,.126,.144,0,-.058],[.172,.114,.126,0,-.024],[.246,.096,.102,0,.024],[.306,.068,.07,0,.056],[.344,.054,.054,0,.066]],f,8);te(ht,.04);let ct=Bi(Q,[[.074,.044,.034,0,.058],[.174,.082,.048,0,.076],[.256,.074,.042,0,.092],[.296,.048,.028,0,.09]],_,6);te(ct,.03);let ut=e("legs",Q);for(let at of[-1,1]){wt(ut,[at*.056,.244,.064],[at*.05,.086,.084],.025,f,7,.021),wt(ut,[at*.05,.09,.084],[at*.048,.022,.09],.022,_,7,.019),At(ut,.042,.024,.06,.006,_,at*.048,.013,.108,1);let Ct=ie(ut,.098,.146,.164,f,at*.096,.098,-.052,8,5);Ct.rotation.x=.28,Ct.rotation.z=-at*.1,wt(ut,[at*.1,.074,-.03],[at*.096,.022,.022],.022,f,7,.018),At(ut,.042,.022,.062,.006,_,at*.096,.012,.034,1)}let x=e("collar",Q,0,.29,.06),w=he(x,.068,.014,b,0,0,0,12,5);w.rotation.x=Math.PI/2+.34;let U=he(x,.012,.0038,M,-.042,-.018,.048,8,4);U.rotation.y=.6;let B=e("head",Q,0,.322,.068),S=.16;B.rotation.y=S;let C=Id(B,[[0,.054,-.07,.062,.056],[0,.072,-.026,.082,.074],[0,.072,.036,.08,.072],[0,.048,.056,.046,.038],[0,.046,.09,.035,.031],[0,.044,.118,.025,.023]],f,8);te(C,.03),ie(B,.03,.024,.024,m,0,.049,.122,6,4);for(let at of[-1,1])ie(B,.017,.018,.016,v,at*.036,.08,.056,8,5),wt(B,[at*.018,.023,.106],[at*.037,.031,.064],.0036,g,5);wt(B,[-.018,.023,.106],[.018,.023,.106],.0036,g,5);let V=e("jaw",B,0,.022,.046),z=Id(V,[[0,0,.004,.028,.012],[0,0,.036,.024,.011],[0,0,.062,.018,.009]],f,6);te(z,.02);let st=se(V,.02,.005,.032,y,0,.003,.032);st.visible=!1;let J=e("earL",B,-.074,.114,-.008);Dd(J,[[.006,.016],[-.046,-.014],[-.02,-.056]],.012,p,0,0,0).rotation.set(.28,.16,-.14);let rt=e("earR",B,.074,.114,-.008);Dd(rt,[[-.006,.016],[.046,-.014],[.02,-.056]],.012,p,0,0,0).rotation.set(.28,-.16,.14);let tt=e("tail",Q,0,.156,-.132),it=[0,0,0],dt=[.036,.006,-.042],Tt=[.066,.026,-.062],xt=[.078,.066,-.056],It=[.064,.102,-.038];wt(tt,it,dt,.025,f,7,.024),ie(tt,.048,.048,.048,f,dt[0],dt[1],dt[2],7,4),wt(tt,dt,Tt,.024,f,7,.023),ie(tt,.046,.046,.046,p,Tt[0],Tt[1],Tt[2],7,4),wt(tt,Tt,xt,.023,p,7,.021),ie(tt,.042,.042,.042,p,xt[0],xt[1],xt[2],7,4),wt(tt,xt,It,.021,p,7,.015),ie(tt,.03,.03,.03,p,It[0],It[1],It[2],7,4);let kt=e("chain",t),bt=13,Gt=[];for(let at=0;at<bt;at++){let Ct=he(kt,.014,.0042,M,.14,.15,.18,8,4);Gt.push(Ct)}let Bt=new O(A+.342,.15,k+.232),$t=Math.cos(Z.rotation.y),Rt=Math.sin(Z.rotation.y),Kt=-.042*$,jt=(.06+.048)*$,Lt=new O(nt+Kt*$t+jt*Rt,.272*$,Y-Kt*Rt+jt*$t);function ft(at,Ct,Wt,Ft=0){for(let ae=0;ae<bt;ae++){let re=(ae+.5)/bt,de=xi.lerp(Bt.x,at,re),Pe=xi.lerp(Bt.z,Wt,re)+Math.sin(re*Math.PI)*.038,We=xi.lerp(Bt.y,Ct,re)-Math.sin(re*Math.PI)*.115+Math.sin(re*Math.PI)*Ft;Gt[ae].position.set(de,Math.max(.022,We),Pe),Gt[ae].rotation.set(ae%2?.55:-.55,ae%2?.75:.12,0)}}ft(Lt.x,Lt.y,Lt.z,0);let Mt=-.01,Dt=.36,Vt=.09,ee=e("bowl",t,Mt,0,Dt),X=Se(ee,[[.001,0],[.09,0],[.09,.01],[.078,.048],[.07,.05],[.064,.044],[.058,.013],[.001,.013]],E,14),fe=X.geometry.attributes.position;for(let at=0;at<fe.count;at++){let Ct=fe.getX(at),Wt=fe.getY(at),Ft=fe.getZ(at);if(Wt>.018){let ae=Math.atan2(Ft,Ct),re=Math.exp(-((ae-.7)**2/.25))*.01;fe.setX(at,Ct*(1-re*4)),fe.setZ(at,Ft*(1-re*4))}}X.geometry.computeVertexNormals(),te(X,.05);for(let at=0;at<14;at++){let Ct=at*2.39996,Wt=.009+at*31%100/100*.036,Ft=ie(ee,.013,.007,.009,I,Math.cos(Ct)*Wt,.015,Math.sin(Ct)*Wt,5,3);Ft.rotation.y=Ct}let De=e("rings",t),ce=[];for(let at=0;at<3;at++){let Ct=vt("#f4efe2",{transparent:!0,opacity:0,depthWrite:!1}),Wt=he(De,.075,.005,Ct,nt,.36,Y+.18,20,6);Wt.castShadow=!1,Wt.visible=!1,Wt.scale.setScalar(1e-4),ce.push([Wt,Ct])}let mt=2.8,yt=[.58,.92,1.26];return n(mt,(at,Ct,Wt,Ft=1)=>{let ae=Wt?Ft:1,re=Ct*mt,de=1+.015*ae*ke(at,.4),Pe=.12*ae*ke(at,1.2),We=at>0?at%3.4:0,en=at>0?at%4.7:0,Rn=ae>0&&We>3.12&&We<3.36?.14*ae*Zt(ot(We,3.12,3.36)):0,zn=ae>0&&en>4.42&&en<4.66?.14*ae*Zt(ot(en,4.42,4.66)):0,gn=.07*ae*ke(at,1/6);if(!Wt){Z.position.set(nt,0,Y),Z.scale.setScalar($),Q.scale.set(1,de,1),tt.rotation.set(0,Pe,0),J.rotation.set(0,0,-Rn),rt.rotation.set(0,0,zn),B.rotation.set(0,S+gn,0),V.rotation.set(0,0,0),st.visible=!1,N.position.set(A,0,k),j.rotation.z=0,ee.position.set(Mt,0,Dt),ee.rotation.z=0,ee.scale.set(1,1,1),ft(Lt.x,Lt.y,Lt.z,0),ce.forEach(([gt,Nt])=>{gt.visible=!1,gt.position.set(nt,.36,Y+.18),gt.scale.setScalar(1e-4),Nt.opacity=0});return}let hn=Ht(ot(re,0,.26))*(1-Ht(ot(re,.3,.55))),Ze=.1*hn,Sn=Gn(ot(re,.3,.52),1.4)*(1-Ht(ot(re,1.95,2.35)));if(J.rotation.set(-.22*Sn,0,-Rn-.45*Sn),rt.rotation.set(-.22*Sn,0,zn+.45*Sn),re>=.32&&re<2.25){let gt=0;if(re<1.6){let Nt=ot(re,.32,1.6);gt=Ot*4*Nt*Nt}else{let Nt=ot(re,1.6,2.25);gt=Ot*4+Math.PI*ln(Nt,1.6,3.8)*(1-Ht(ot(Nt,.72,1)))}tt.rotation.set(0,Pe,gt)}else tt.rotation.set(0,Pe,0);let Xe=0,Cn=0,W=0;yt.forEach((gt,Nt)=>{let qt=Zt(ot(re,gt,gt+.26));Xe+=qt;let ne=.55**Nt;Cn+=.05*ne*qt,W+=.03*ne*qt});let _t=.05*(Zt(ot(re,.82,.9))+.7*Zt(ot(re,1.16,1.24))+.5*Zt(ot(re,1.5,1.58)));Z.position.set(nt,Cn,Y),Z.scale.set($*(1+_t*.5),$*(1-_t),$*(1+_t*.5)),Q.scale.set(1+.03*hn,de*(1-.06*hn),1+.03*hn),V.rotation.x=.46*Math.min(1,Xe),st.visible=V.rotation.x>.06;let F=.2*Zt(ot(re,2.2,2.65));B.rotation.set(Ze-.06*Math.min(1,Xe),S+gn,F),N.position.set(A,W,k),j.rotation.z=.08*Math.min(1,Xe);let et=re>.55&&re<2.25?.025*Math.sin(re*18)*(1-Ht(ot(re,1.6,2.25))):0;ft(Lt.x,Lt.y+Cn-.015*hn,Lt.z,et);let pt=Zt(ot(re,.6,1.06)),Pt=.4*pt,zt=.08*Zt(ot(re,1.04,1.14));ee.scale.set(1+zt*.5,1-zt,1+zt*.5),ee.rotation.z=Pt,ee.position.set(Mt,Math.max(.08*pt,Vt*Math.abs(Math.sin(Pt))*.92),Dt),ce.forEach(([gt,Nt],qt)=>{let ne=yt[qt],Qt=ot(re,ne+.04,ne+.62);if(Qt<=0||Qt>=1||Ct>=.95){gt.visible=!1,gt.position.set(nt,.36,Y+.18),gt.scale.setScalar(1e-4),Nt.opacity=0;return}gt.visible=!0,gt.position.set(nt-.04*Qt,.36+.05*Qt,Y+.18+.42*Qt),gt.scale.setScalar(1+3*Qt),Nt.opacity=.68*(1-Qt)})})}function Om(r={}){let t=Ed(r),e=[];t.root.traverse(s=>{s.isGroup&&s!==t.root&&e.push([s,s.position.clone()])});let n=!1,i={root:t.root,parts:t.parts,triangles:t.triangleCount,idleEnabled:r.idle!==!1,update(s){for(let[a,o]of e)a.position.copy(o);i.idleEnabled||n?t.update(s):t.update(0)},playGag(){return n=!0,t.playGag().finally(()=>{n=!1})},setDrawer:t.setDrawer,toggleDrawer:t.toggleDrawer,isDrawerOpen:t.isDrawerOpen,dispose(){t.dispose()}};return i}var Xh=[["numeric-pager","\uC22B\uC790 \uC090\uC090",ad,1800,"\uB108\uBE44 0.065 m \xB7 \uB192\uC774 0.044 m","\uB450 \uBC88 \uC9E7\uAC8C \uB5A8\uB9B0 \uB4A4 \uC561\uC815\uC5D0 8282\uAC00 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.","\uC790\uC8FC\uC0C9 \uCF00\uC774\uC2A4 \uB4A4\uC5D0 \uBCA8\uD2B8 \uD074\uB9BD\uC744 \uB2EC\uACE0 \uB179\uD68C\uC0C9 \uC22B\uC790\uCC3D\uACFC \uB450 \uAC1C\uC758 \uD0A4\uB97C \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.",[-.76,0,1.56]],["portable-cassette","\uD734\uB300\uC6A9 \uCE74\uC138\uD2B8\uC640 \uD5E4\uB4DC\uD3F0",od,4500,"\uBCF8\uCCB4 \uB108\uBE44 0.12 m \xB7 \uB192\uC774 0.10 m","\uC7AC\uC0DD \uD0A4\uAC00 \uB20C\uB9AC\uBA74 \uB450 \uB9B4\uC774 \uAC10\uAE30\uACE0 \uC815\uC9C0 \uD0A4\uAC00 \uB0B4\uB824\uC635\uB2C8\uB2E4.","\uC740\uC0C9 \uC55E\uBB38\uACFC \uB0A8\uC0C9 \uBAB8\uCCB4 \uC606\uC5D0 \uC8FC\uD669 \uC2A4\uD380\uC9C0 \uD5E4\uB4DC\uD3F0\uACFC \uD50C\uB7EC\uADF8\uB97C \uC120\uC73C\uB85C \uC5F0\uACB0\uD588\uC2B5\uB2C8\uB2E4.",[-.49,0,1.64]],["mompe","\uAF43\uBB34\uB2AC \uBAB8\uBE7C",fd,14e3,"\uAE30\uB465 1.6 m \xB7 \uBC14\uC9C0 \uC57D 1.3 m","\uBC14\uB78C\uC774 \uBD88\uBA74 \uD5C8\uB9AC\uC5D0 \uACE0\uC815\uB41C \uBC14\uC9D3\uB2E8\uC774 \uC544\uB798\uB85C \uAC08\uC218\uB85D \uD06C\uAC8C \uD718\uACE0 \uC67C\uCABD \uC9D1\uAC8C\uAC00 \uBC8C\uC5B4\uC9D1\uB2C8\uB2E4.","\uCC44\uB3C4\uB97C \uB192\uC778 \uC9C4\uBD84\uD64D 512px \uB0A0\uC5FC\xB7\uC9C1\uC870 \uB178\uBA40\uB9F5, \uD5C8\uB9AC\uC5D0\uC11C \uBC11\uC704\uAE4C\uC9C0 \uD55C \uBAB8\uD310\uC73C\uB85C \uC774\uC5B4\uC9C0\uB2E4 \uAC00\uB791\uC774\uC5D0\uC11C \uB450 \uB2E4\uB9AC\uB85C \uAC08\uB77C\uC9C0\uB294 28\uAC01 \uACE1\uBA74 \uC2E4\uB8E8\uC5E3, \uBC1C\uBAA9 \uACE0\uBB34\uC904\uB85C \uC624\uBBC0\uB9B0 \uD48D\uC120\uD615 \uB2E4\uB9AC\uD1B5, \uAC89\uAC10\uC744 \uC548\uC73C\uB85C \uC811\uC5B4 \uBC15\uC740 \uD5C8\uB9AC \uACE0\uBB34\uC904 \uC811\uB2E8\uACFC \uC5F4\uB9B0 \uD5C8\uB9AC \uC785\uAD6C, \uAE30\uB465 \uBC27\uC904\xB7\uB3CC\xB7\uD480\uC78E\uACFC \uD568\uAED8 \uB4E4\uB9B4 \uB54C \uBCF4\uC774\uB294 \uD5C8\uB9AC\xB7\uBC1C\uBAA9 \uC548\uAC10 \uD14C\uB450\uB9AC\uC640 \uBB3C\uB9BC \uD648\xB7\uC2A4\uD504\uB9C1\uC774 \uC788\uB294 \uC785\uCCB4 \uBE68\uB798\uC9D1\uAC8C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-2.2,0,-1.25]],["walker-cart","\uD560\uBA38\uB2C8 \uC720\uBAA8\uCC28",md,18e3,"\uB108\uBE44 0.55 m \xB7 \uB192\uC774 0.85 m","\uC720\uBAA8\uCC28\uAC00 1 m\uB97C \uB0B4\uB2EC\uB824 \uAE09\uC815\uAC70\uD55C \uB4A4 \uCC9C\uCC9C\uD788 \uC81C\uC790\uB9AC\uB85C \uB3CC\uC544\uC635\uB2C8\uB2E4.","\uB113\uC740 \uC55E \uCE90\uC2A4\uD130\uC640 \uB192\uC778 \uC190\uC7A1\uC774, \uAC10\uC0C9 \uAF43\uBB34\uB2AC \uBC14\uAD6C\uB2C8, \uBE44\uB300\uCE6D \uB9E4\uB4ED\uACFC \uD1B5\uB300\uD30C\uAC00 \uBCF4\uC774\uB294 \uBCF4\uC790\uAE30.",[-1.52,0,.35]],["kimchi","\uD3EC\uAE30\uAE40\uCE58",gd,28e3,"\uAE38\uC774 \uC57D 0.35 m","\uBC11\uB3D9\uC744 \uCD95\uC73C\uB85C \uAE40\uCE58\uB97C \uD718\uB450\uB974\uBA74 \uBC30\uCDA7\uC78E\uC774 \uBC8C\uC5B4\uC9C0\uACE0 \uC591\uB150 \uBC29\uC6B8\uC774 \uBC14\uB2E5\uC5D0 \uD291\uB2C8\uB2E4.","\uBB3C\uACB0\uCE58\uB294 \uBD89\uC740 \uAC89\uC78E\uACFC \uB178\uB780 \uC18D\uC78E, \uC78E \uC0AC\uC774 \uBB34\uCC44\xB7\uCABD\uD30C, \uD718\uB450\uB97C \uB54C \uBC8C\uC5B4\uC9C0\uB294 \uB124 \uACB9\uC758 \uD3EC\uAE30.",[.22,0,1.39]],["tiller","\uACBD\uC6B4\uAE30",_d,24e3,"\uCC38\uC870\uD615 \uAE38\uC774 \uC57D 2.3 m","\uC2DC\uB3D9\uC774 \uAC78\uB9AC\uBA74 \uBC30\uAE30\uAD6C\uC5D0\uC11C \uC791\uC740 \uB9E4\uC5F0 \uB2E4\uC12F \uBC88\uACFC \uD070 \uB9E4\uC5F0 \uD55C \uBC88\uC774 \uD53C\uC5B4\uC624\uB985\uB2C8\uB2E4.","\uB2E8\uCC28\uAC00 \uC788\uB294 \uB465\uADFC \uC5D4\uC9C4 \uB36E\uAC1C, \uD55C \uC30D\uC529 \uB9DE\uBB3C\uB9B0 V\uC790 \uD2B8\uB808\uB4DC, 6\uC2A4\uD3EC\uD06C \uD50C\uB77C\uC774\uD720\uACFC \uC774\uC911 \uBCA8\uD2B8.",[1.83,0,-.12]],["village-speaker","\uB9C8\uC744 \uBC29\uC1A1 \uD655\uC131\uAE30",vd,16e3,"\uC804\uBD07\uB300 2.2 m \xB7 \uAC00\uB85C\uB300 1.55 m","\uB450 \uB098\uD314\uC5D0\uC11C \uBC29\uC1A1 \uCC28\uC784\uC5D0 \uB9DE\uCDB0 \uB124 \uCC28\uB840 \uC74C\uD30C \uACE0\uB9AC\uAC00 \uD37C\uC9D1\uB2C8\uB2E4.","\uAC00\uB85C\uBAA9 \uC704 \uCCA0\uC81C \uBC1B\uCE68\uACFC \uC815\uBA74 \uCABD \uD070 \uB098\uD314, \uC5B4\uB450\uC6B4 \uBAA9, \uB3C4\uC790\uAE30 \uC560\uC790\uB97C \uB530\uB77C \uB0B4\uB824\uC624\uB294 \uC804\uC120.",[-.32,0,-1.62]],["jangdok","\uC7A5\uB3C5\uB300",yd,2e4,"\uCC38\uC870\uD615 \uD070 \uB3C5 \uC57D 0.64 m","\uC791\uC740 \uB3C5\uBD80\uD130 \uB69C\uAED1\uC774 \uC19F\uACE0 \uD070 \uB3C5\uBD80\uD130 \uB0B4\uB824\uC549\uC544 \uB450 \uBC88 \uB2EC\uADF8\uB77D\uAC70\uB9BD\uB2C8\uB2E4.","18\uAC01 \uC720\uC57D \uC639\uAE30\xB7\uC790\uC5F0\uC11D \uB3CC\uB2E8\xB7\uB204\uB7F0 \uBB34\uBA85\uCC9C \uB36E\uAC1C\uC640 \uB9E4\uB4ED\uACFC \uD568\uAED8 \uB69C\uAED1 \uC548\uCABD \uD14C\uB450\uB9AC \uD131, \uD070 \uB3C5(\uAC04\uC7A5\xB7\uCC38\uC22F\xB7\uAC74\uACE0\uCD94)\xB7\uC911\uAC04 \uB3C5(\uACE0\uCD94\uC7A5)\xB7\uC791\uC740 \uB3C5(\uB41C\uC7A5) \uB0B4\uBD80 \uC7A5\uB958 \uD45C\uBA74\uC744 \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[1.04,0,-1.73]],["darai","\uBE68\uAC04 \uACE0\uBB34 \uB2E4\uB77C\uC774",xd,12e3,"\uC9C0\uB984 0.80 m \xB7 \uAE4A\uC774 0.30 m","\uB2E4\uB77C\uC774\uAC00 \uBAA8\uC11C\uB9AC\uB85C \uC77C\uC5B4\uC120 \uB4A4 \uAE30\uC6B8\uAE30 \uBC29\uD5A5\uC774 \uB3CC\uBA70 \uBA3C\uC9C0\uB97C \uB0B4\uACE0 \uC8FC\uC800\uC549\uC2B5\uB2C8\uB2E4.","48\uAC01 \uACE0\uBB34 \uBAB8\uCCB4\xB71024px \uBB3C\uB54C\uC640 \uAE01\uD798\uC5D0 \uB354\uD574 \uB4A4\uC9D1\uD600 \uD68C\uC804\uD560 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC11\uBC14\uB2E5 2\uB2E8 \uB3D9\uC2EC\uC6D0 \uBC14\uB2E5 \uB9C1, 8\uAC1C \uBC29\uC0AC\uD615 \uBCF4\uAC15 \uB9AC\uBE0C, \uC0AC\uCD9C \uAC8C\uC774\uD2B8 \uD754\uC801\uACFC 3\uACB9 \uBA3C\uC9C0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-.57,0,1.12]],["crt-tv","\uBE0C\uB77C\uC6B4\uAD00 TV",Md,18e3,"\uB108\uBE44 0.70 m \xB7 \uC548\uD14C\uB098 \uD3EC\uD568 \uC57D 1.04 m","TV\uAC00 \uBC1C\uB05D\uC5D0\uC11C \uB35C\uCEF9\uD558\uACE0 \uD654\uBA74\uC774 \uB450 \uBC88 \uAD6C\uB978 \uB4A4 \uCEEC\uB7EC\uBC14\uAC00 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.","\uACE0\uAD11\uD0DD \uCCAD\uB85D \uC720\uB9AC\xB7\uBCA0\uBCA8 \uD569\uD310 \uCE90\uBE44\uB2DB\xB73\uB2E8 \uC548\uD14C\uB098\uC640 \uD568\uAED8 \uBD80\uD488 \uD3BC\uCE58\uAE30 \uBC0F \uD1B5\uD48D\uAD6C\uC5D0\uC11C \uBCF4\uC774\uB294 \uB0B4\uBD80 CRT \uAE54\uB54C\uAE30, \uAD6C\uB9AC \uD3B8\uD5A5 \uCF54\uC77C, \uB179\uC0C9 PCB \uAE30\uD310\uACFC \uC2A4\uD53C\uCEE4 \uCF58\uC744 \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.",[-2.33,0,1.22]],["rice-cooker","\uAF43\uBB34\uB2AC \uBCF4\uC628\uBC25\uC1A5",bd,16e3,"\uC9C0\uB984 \uC57D 0.32 m \xB7 \uC190\uC7A1\uC774 \uD3EC\uD568 \uC57D 0.37 m","\uC555\uB825\uC774 \uCC28\uBA74 \uC190\uC7A1\uC774\uAC00 \uB4A4\uB85C \uC816\uD600\uC9C0\uACE0 \uB69C\uAED1\uC774 \uB4E4\uB9AC\uBA70 \uAE40\uC774 \uCE58\uC19F\uC2B5\uB2C8\uB2E4.","\uC815\uBA74 \uC911\uC559 \uAF43\uBB34\uB2AC \uB760\xB7\uC2AC\uB86F \uC99D\uAE30\uAD6C\uC640 \uD568\uAED8 \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC218\uC704 \uB208\uAE08 \uB0B4\uC1A5 \uC18D \uC724\uAE30 \uB098\uB294 \uACE0\uBD09 \uD770\uC300\uBC25, \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uC18D\uB69C\uAED1\xB7\uACE0\uBB34 \uD328\uD0B9\xB7\uACBD\uCCA9\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.13,0,.76]],["stand-fan","\uC2A4\uD0E0\uB4DC \uC120\uD48D\uAE30",Sd,2e4,"\uB192\uC774 \uC57D 1.2 m \xB7 \uB9DD \uC9C0\uB984 0.62 m","\uB0A0\uAC1C\uAC00 \uD130\uBCF4\uB85C \uAC00\uC18D\uD558\uACE0 \uBC1B\uCE68\uC774 \uB450 \uBC88 \uB6F0\uBA70, \uB450 \uBC88\uC9F8 \uC810\uD504\uAC00 \uB354 \uB0AE\uC2B5\uB2C8\uB2E4.","\uB808\uD37C\uB7F0\uC2A4 \uBE44\uC728\uC5D0 \uB9DE\uCD98 \uBBFC\uD2B8 \uB3D4\xB7\uBC18\uD22C\uBA85 \uB0A0\uAC1C\xB714\uC0B4 \uCCA0\uB9DD\uACFC \uD568\uAED8 \uC810\uD504 \uC2DC \uBCF4\uC774\uB294 \uBC11\uBA74 \uC8FC\uCCA0 \uBB34\uAC8C\uCD94\xB7\uCCB4\uACB0 \uBCFC\uD2B8, \uBAA8\uD130 \uB0B4\uBD80 \uAD6C\uB9AC \uCF54\uC77C \uD78C\uD2B8\uC640 \uD68C\uC804\uCD95 \uBD80\uC2F1\uC744 \uBCF4\uAC15\uD588\uC2B5\uB2C8\uB2E4.",[.6,0,-.22]],["rice-dispenser","\uACC4\uB7C9 \uC300\uD1B5",Om,3e3,"\uAC00\uB85C 0.40 m \xB7 \uB192\uC774 0.62 m","\uB808\uBC84\uB97C \uB204\uB974\uBA74 \uC300\uC774 \uC3DF\uC544\uC838 \uC11C\uB78D\uC774 \uB118\uCE58\uACE0 \uB69C\uAED1\uC774 \uD401 \uC5F4\uB9BD\uB2C8\uB2E4.","\uBAA8\uC11C\uB9AC\uB97C \uAE4E\uC740 \uD06C\uB9BC\uC0C9 2\uB2E8 \uBAB8\uD1B5\xB7\uAE08\uC18D \uB760\uC640 \uB9AC\uBCB3, \uD558\uB298\uC0C9 \uB808\uBC84\xB7\uAF43\uBB34\uB2AC \uB760, \uC300 \uCC3D \uC218\uC704, \uC606\uBA74 \uACC4\uB7C9 \uB2E4\uC774\uC5BC, \uC11C\uB78D \uC18D \uC300\uB354\uBBF8\uC640 200\uC54C \uB0B1\uC54C \uBB3C\uB9AC\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.8,0,.7],"rice-dispenser.jpg"],["yeontan-stove","\uC5F0\uD0C4 \uD654\uB355",wd,8e3,"\uD654\uB355 \uB192\uC774 0.38 m \xB7 \uC8FC\uC804\uC790 \uD3EC\uD568 0.62 m","\uC8FC\uC804\uC790\uAC00 \uB053\uC5B4 \uB69C\uAED1\uC774 \uD280\uACE0, \uC5F0\uD0C4\uC7AC\uAC00 \uB370\uAD74\uB370\uAD74 \uAD74\uB7EC\uAC11\uB2C8\uB2E4.","\uD568\uC11D \uC6D0\uD1B5 \uD654\uB355\xB722\uAD6C\uBA4D \uC5F0\uD0C4 \uB354\uBBF8\xB7\uAE68\uC9C4 \uC5F0\uD0C4\uC7AC\xB7\uC5F0\uD0C4\uC9D1\uAC8C\xB7\uC591\uC740 \uC8FC\uC804\uC790\uC640 \uBD88\uC528 \uBC1C\uAD11, \uADF8\uC744\uC74C\uACFC \uCC0C\uADF8\uB7EC\uC9D0\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-1.2,0,-.75]],["handcart","\uB9AC\uC5B4\uCE74",Ad,9e3,"\uAE38\uC774 2.1 m \xB7 \uB108\uBE44 1.0 m","\uC9D0\uC744 \uD558\uB098 \uB354 \uC5B9\uC790 \uC190\uC7A1\uC774\uAC00 \uD558\uB298\uB85C \uC19F\uACE0 \uC9D0\uCE78 \uB4A4\uAC00 \uCFF5 \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4.","\uB450 \uAC08\uB798 \uC190\uC7A1\uC774, \uB192\uC778 \uC606 \uB09C\uAC04, \uCC28\uCD95 \uC704 \uC9D0\uCE78\uACFC \uC138\uC6CC \uBB36\uC740 \uB9C8\uB300 \uB450 \uD3EC\uB300.",[2.25,0,1.15]],["popper","\uBEE5\uD280\uAE30 \uAE30\uACC4",Rd,1e4,"\uAC00\uB85C 1.6 m \xB7 \uB192\uC774 0.95 m","\uC555\uB825\uACC4\uAC00 \uB05D\uAE4C\uC9C0 \uC624\uB974\uBA74 \uBEE5! \uC18C\uB9AC\uC640 \uD568\uAED8 \uB69C\uAED1\uC774 \uC5F4\uB9AC\uACE0 \uD280\uBC25\uC774 \uC3DF\uC544\uC9D1\uB2C8\uB2E4.","\uAD75\uC740 \uBB34\uC1E0 \uC555\uB825\uD1B5, \uB0AE\uC740 \uCCA0\uC81C \uBC1B\uCE68, \uBC14\uB2E5\uC758 \uCD18\uCD18\uD55C \uC6D0\uD1B5 \uCCA0\uB9DD, \uC8FC\uD669 \uAC00\uC2A4\uD1B5\uACFC \uD280\uBC25 \uC790\uB8E8.",[2.38,0,-1.65]],["hojokban","\uC5F4\uB450 \uBAA8 \uD638\uC871\uBC18",ld,4e3,"\uC0C1\uD310 \uB108\uBE44 \uC57D 0.46 m","\uD55C\uCABD \uBC1C\uC774 \uB4E4\uC369\uC774\uACE0 \uBC18\uB300\uCABD\uC73C\uB85C \uD55C \uBC88 \uB354 \uD754\uB4E4\uB9B0 \uB4A4 \uC790\uB9AC\uB97C \uC7A1\uC2B5\uB2C8\uB2E4.","\uBD89\uC740 \uAC08\uC0C9 \uC5F4\uB450 \uBAA8 \uC0C1\uD310 \uC544\uB798\uC5D0 S\uC790\uB85C \uD71C \uB124 \uB2E4\uB9AC\uC640 \uC871\uB300\uB97C \uC9F0\uC2B5\uB2C8\uB2E4.",[-1.24,0,1.65]],["najeon-box","\uB9E4\uD654 \uC790\uAC1C\uD568",cd,4e3,"\uB108\uBE44 \uC57D 0.25 m","\uC55E \uC7A5\uC11D\uC774 \uB2EC\uB9B0 \uB69C\uAED1\uC774 \uC5F4\uB9AC\uBA74\uC11C \uC790\uC90F\uBE5B \uC548\uAC10\uC774 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.","\uAC80\uC740 \uCE60 \uC704\uC758 \uAC00\uC9C0\uC640 \uB2E4\uC12F \uC78E \uAF43\uC744 \uCF54\uB4DC\uB85C \uADF8\uB9AC\uACE0 \uAF43\uC78E\uB9C8\uB2E4 \uC790\uAC1C\uC758 \uBE5B\uAE54\uC744 \uB2EC\uB9AC\uD588\uC2B5\uB2C8\uB2E4.",[-1.77,0,1.77]],["yugi-setting","\uB18B\uC8FC\uBC1C\uACFC \uC218\uC800",hd,5e3,"\uC8FC\uBC1C \uC9C0\uB984 \uC57D 0.13 m","\uC190\uC7A1\uC774 \uB2EC\uB9B0 \uB69C\uAED1\uC774 \uB4E4\uB824 \uC8FC\uBC1C \uC548\uCABD\uC744 \uBCF4\uC5EC \uC8FC\uACE0 \uC0B4\uC9DD \uB2EC\uADF8\uB77D\uAC70\uB9BD\uB2C8\uB2E4.","\uB69C\uAED1 \uC788\uB294 \uC8FC\uBC1C\uACFC \uC5F4\uB9B0 \uAD6D\uB300\uC811\uC744 \uB098\uB780\uD788 \uB193\uACE0 \uAE34 \uC21F\uAC00\uB77D\uACFC \uC813\uAC00\uB77D\uC744 \uD55C \uBC8C\uB85C \uB9DE\uCDC4\uC2B5\uB2C8\uB2E4.",[-.95,0,2.05]],["gomusin","\uB313\uB3CC \uAC80\uC815 \uACE0\uBB34\uC2E0",ud,6500,"\uD55C \uC9DD \uAE38\uC774 \uC57D 0.25 m","\uBE48 \uACE0\uBB34\uC2E0 \uB450 \uC9DD\uC774 \uD55C \uBC1C\uC529 \uC5C7\uAC08\uB824 \uD3F4\uC9DD \uB701\uB2C8\uB2E4.","\uCF54\uC640 \uB4A4\uCD95\uC744 \uC62C\uB9AC\uACE0, \uBC1C\uB4F1\uC758 \uAC00\uB85C\uC904\uACFC \uAE4A\uAC8C \uD30C\uC778 \uC2E0 \uC548\uCABD\uC744 \uD55C \uC30D\uC73C\uB85C \uBE5A\uC5C8\uC2B5\uB2C8\uB2E4.",[-2.7,0,.65]],["dosirak","\uB09C\uB86F\uAC00 \uC591\uC740 \uB3C4\uC2DC\uB77D",pd,8e3,"\uBAB8\uD1B5 \uB108\uBE44 \uC57D 0.19 m","\uB36E\uAC1C\uAC00 \uC606\uC73C\uB85C \uB4E4\uB9AC\uACE0 \uD770\uBC25 \uC704 \uB2EC\uAC40\uD504\uB77C\uC774\uAC00 \uD55C \uBC88 \uB4E4\uC369\uC785\uB2C8\uB2E4.","\uBAA8\uC11C\uB9AC\uB97C \uB465\uAE00\uB9B0 \uB178\uB780 \uAE08\uC18D \uD1B5, \uB9D0\uC544 \uC811\uC740 \uD14C\uB450\uB9AC, \uB20C\uB7EC \uCC0D\uC740 \uB69C\uAED1\uACFC \uAE40\uCE58 \uCE78\uC744 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4.",[-.18,0,1.95]],["phone-booth","\uACF5\uC911\uC804\uD654 \uBD80\uC2A4",Cd,6e3,"\uB192\uC774 2.25 m \xB7 \uAC00\uB85C 0.95 m","\uC544\uBB34\uB3C4 \uC5C6\uB294\uB370 \uBCA8\uC774 \uC6B8\uB9AC\uACE0, \uC218\uD654\uAE30\uAC00 \uD280\uC5B4 \uC624\uB974\uBA70 \uBC18\uD658\uAD6C\uC5D0\uC11C \uB3D9\uC804\uC774 \uC3DF\uC544\uC9D1\uB2C8\uB2E4.","\uC740\uD68C\uC0C9 \uC544\uC5F0\uB3C4\uAE08 \uC54C\uB8E8\uBBF8\uB284 \uD2C0\xB7\uC9C4\uCCAD \uC624\uBC84\uD589 \uC9C0\uBD95\uD310\xB73\uBA74 \uD1B5\uC720\uB9AC(\uBAA8\uC11C\uB9AC \uBE57\uC0B4 \uBC18\uC0AC)\uC640 \uC5EC\uB2EB\uC774\uBB38\xB7\uD6C4\uBA74 \uC911\uC559 \uC7A5\uCC29\uAE30\uB465 \uC704 \uB2E4\uC774\uC5BC \uACF5\uC911\uC804\uD654\xB7\uBC18\uC6D0\uD615 \uC804\uD654\uBC88\uD638\uBD80 \uC120\uBC18\xB7\uAF2C\uC778 \uC804\uD654\uC904, \uC804\uB2E8\uC9C0 \uC790\uAD6D\uACFC \uD558\uB2E8 \uB179\uBB3C, \uB178\uC744 \uD615\uAD11\uB4F1 \uC810\uB4F1\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[3.25,0,.05]],["cargo-bike","\uC9D0\uC790\uC804\uAC70",Pd,9e3,"\uAE38\uC774 1.85 m \xB7 \uD578\uB4E4 \uB192\uC774 1.10 m","\uB530\uB974\uB989 \uBCA8\uC774 \uC6B8\uB9AC\uC790 \uBC1B\uCE68\uB300\uAC00 \uD480\uB824 \uC790\uC804\uAC70\uAC00 \uD718\uCCAD\uAC70\uB9AC\uB2E4 \uACA8\uC6B0 \uB2E4\uC2DC \uC12D\uB2C8\uB2E4.","\uAC80\uC815 \uB2E4\uC774\uC544\uBAAC\uB4DC \uD504\uB808\uC784\xB728\uC778\uCE58 \uB450\uD23C\uD55C \uD0C0\uC774\uC5B4\uC640 18\uC2A4\uD3EC\uD06C\xB7\uC591\uBC1C \uBC1B\uCE68\uB300\xB7\uD6C4\uB95C \uB4A4 5\uB2E8 \uCCA0\uC81C \uD3C9\uD310 \uC9D0\uBC1B\uC774\uC640 \uACE0\uBB34\uC904\uB85C \uBB36\uC740 \uB9C9\uAC78\uB9AC \uB9D0\uD1B5 \uB450 \uAC1C\xB7\uC9C4\uAC08\uC0C9 \uBC84\uAC74\uB514 \uC548\uC7A5\uACFC \uD06C\uB86C \uD578\uB4E4\uBC14\xB7\uBCA8, \uCE60 \uBC97\uACA8\uC9D0\uACFC \uD759\uBC1B\uC774 \uD759\uB54C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-2.95,0,-.4]],["nureongi","\uB204\uB801\uC774\uC640 \uB098\uBB34 \uAC1C\uC9D1",Nd,8e3,"\uAC1C\uC9D1 \uAC00\uB85C 0.68 m \xB7 \uAE4A\uC774 0.54 m","\uC0B4\uC9DD \uC6C5\uD06C\uB9B0 \uB204\uB801\uC774\uAC00 \uADC0\uB97C \uCAD1\uAE0B \uC138\uC6B0\uACE0 \uAF2C\uB9AC\uB97C \uD504\uB85C\uD3A0\uB7EC\uCC98\uB7FC \uB3CC\uB9AC\uBA70 \uC138 \uBC88 \uC648\uC648 \uC9D6\uC5B4 \uAC1C\uC9D1\uACFC \uC591\uC740 \uBC25\uADF8\uB987\uC744 \uB4E4\uC369\uC778 \uB4A4, \uACE0\uAC1C\uB97C \uAC38\uC6C3\uD558\uBA70 \uB3CC\uC544\uC635\uB2C8\uB2E4.","\uC544\uCE58\uD615 \uCD9C\uC785\uAD6C\uC640 \uC9DA\uB2E8\uC774 \uAE54\uB9B0 \uB098\uBB34 \uD310\uC790 \uBC15\uACF5 \uAC1C\uC9D1, \uB179\uC2A8 \uACE8\uD310 \uD568\uC11D \uC9C0\uBD95, \uBC18\uC811\uD798 \uAC08\uC0C9 \uADC0\xB7\uD06C\uB9BC\uC0C9 \uAC00\uC2B4\uACFC \uC591\uB9D0\xB7\uB465\uADFC C\uC790 \uAF2C\uB9AC\uB97C \uAC16\uCD98 \uB85C\uC6B0\uD3F4\uB9AC \uB204\uB801\uC774, \uBAA8\uC11C\uB9AC \uC544\uC774\uBCFC\uD2B8 13\uB2E8 \uC1E0\uC0AC\uC2AC\uACFC \uC0AC\uB2E4\uB9AC\uAF34 \uC591\uC740 \uBC25\uADF8\uB987\xB7\uD770\uBC25 \uC54C\uAC31\uC774\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-3.2,0,1.7]]].map(([r,t,e,n,i,s,a,o,l=r+".png"])=>({id:r,name:t,create:e,budget:n,size:i,gag:s,difference:a,position:o,ref:l}));var mn=r=>document.getElementById(r),Yh=document.body.dataset.prefix,Ud=Xh.find(r=>r.id===document.body.dataset.item),Bd=mn("stage"),Na=mn("scene"),ki=new pl({canvas:Na,antialias:!0,alpha:!1});ki.setPixelRatio(Math.min(devicePixelRatio,2));ki.shadowMap.enabled=!0;ki.shadowMap.type=Yo;ki.toneMapping=wa;ki.toneMappingExposure=1.04;ki.outputColorSpace=sn;var Sr=new Lr,zi=new En(32,1,.003,80),Wr=new gl(zi,Na);Wr.enableDamping=!0;Wr.maxPolarAngle=Math.PI*.48;var{key:qh}=$u(Sr,ki);qh.shadow.intensity=.38;var Hs=new le(new tn(120,120),vt("#e0dfd4"));Hs.rotation.x=-Math.PI/2;Hs.receiveShadow=!0;Hs.position.y=-.012;Sr.add(Hs);var Xr=new on;Xr.name="yard";Sr.add(Xr);se(Xr,6.75,.12,4.85,"#b6a083",0,-.072,0);var Bm="#927757",zm="#aa8b67";for(let r=0;r<10;r++){let t=-3.15+r*.7;Et(Xr,.031,.046,.47,Bm,t,.235,-2.24,7)}for(let r of[.18,.36])wt(Xr,[-3.16,r,-2.24],[3.16,r,-2.24],.026,zm,6);for(let r=0;r<33;r++){let t=-3.14+r*71%621*.01,e=-2.12+r*31%19*.008,n=.05+r%4*.018;for(let i of[-1,1])wt(Xr,[t,0,e],[t+i*.025,n,e-.014],.009,"#888b63",3,.001)}var Mi=Xh.map(r=>{let t=r.create();Sr.add(t.root);let e=new on;return e.add(td(t.root).mesh),Sr.add(e),{...r,api:t,contact:e}}),km=mn("list"),zd=new Map,Be=null,zs=!0,er=!1,Zh=null,ks=!1,xl=0;for(let r of Mi){let t=document.createElement("button");t.className="row",t.setAttribute("aria-pressed","false");let e=new Image;e.src=Yh+"references/"+r.ref,e.alt="";let n=document.createElement("b");n.textContent=r.name;let i=document.createElement("small");i.textContent=r.api.triangles.toLocaleString()+" \u25B3",t.append(e,n,i),t.onclick=()=>bl(r),km.append(t),zd.set(r,t)}function Hm(r){let t=new Set;return r.root.traverse(e=>{e.isGroup&&!["motion",r.root.name].includes(e.name)&&t.add(e.name)}),[...t]}function Ua(){let r=new O,t=new O;Be?(new fn().setFromObject(Be.api.root).getSize(t),new fn().setFromObject(Be.api.root).getCenter(r)):(r.set(0,.48,-.18),t.set(6.75,2.2,4.8)),Be&&ks&&(Be.id==="walker-cart"?(r.z+=.5,t.z+=1.1,t.y=Math.max(t.y,1.24)):Be.id==="kimchi"?(r.x=.065,t.x=.78,t.z=.68):Be.id==="popper"?(r.x+=.22,t.x+=.55,t.y=Math.max(t.y,1.35)):Be.id==="handcart"?(r.y+=.18,t.y=Math.max(t.y,1.35)):Be.id==="phone-booth"?(r.z+=.2,t.z+=.75):Be.id==="cargo-bike"?(r.z+=.14,t.z+=.55,t.x+=.3):(t.multiplyScalar(Be.id==="darai"?1.46:1.24),r.y+=t.y*.055));let e=Be?Qu(Be.id):new O(2.8,3.25,6.45),n=Be?Math.max(t.y,t.x/zi.aspect,t.z*.72/zi.aspect,(t.x+t.z)*.49):Math.max(4.55,7.05/zi.aspect),i=(Be?1.32:1.13)*n/(2*Math.tan(xi.degToRad(zi.fov/2)))+(Be?.id==="walker-cart"?.44:0);Wr.target.copy(r),zi.position.copy(r).addScaledVector(e.normalize(),i),Wr.minDistance=i*.2,Wr.maxDistance=i*3.2,Wr.update();let s=Be?Math.max(n*1.25,1.2):5;Object.assign(qh.shadow.camera,{left:-s,right:s,top:s,bottom:-s}),qh.shadow.camera.updateProjectionMatrix()}function bl(r){Be=r,er=!1,Zh=null,ks=!1,xl++;for(let e of Mi)e.api.root.visible=!r||e===r,e.api.root.position.fromArray(r?[0,0,0]:e.position),e.api.root.rotation.y=r?0:e.id==="tiller"?-.68:e.id==="cargo-bike"?1.57:0,e.contact.position.copy(e.api.root.position),e.contact.rotation.copy(e.api.root.rotation),e.contact.visible=e.api.root.visible,e.api.idleEnabled=zs,e.api.update(0),zd.get(e).setAttribute("aria-pressed",String(e===r));Xr.visible=!r,Hs.position.y=r?-6e-4:-.135,Sr.background=new ue(r?"#eeeee7":"#e2e2d4"),Hs.material.color.set(r?"#e3e3d7":"#d4d4c1"),mn("label").textContent=r?r.name:`\uC18C\uD488 ${Mi.length}\uC885\uC774 \uB193\uC778 \uB9C8\uB2F9`,mn("gag").textContent=r?"\uAC1C\uADF8!":"\uBAA8\uB450 \uAC1C\uADF8!",mn("explode").hidden=!r,mn("explode").setAttribute("aria-pressed","false"),mn("explode").textContent="\uBD80\uD488 \uD3BC\uCE58\uAE30",mn("stats").textContent=r?r.api.triangles.toLocaleString()+" / "+r.budget.toLocaleString()+" \u25B3":Mi.reduce((e,n)=>e+n.api.triangles,0).toLocaleString()+" \u25B3";let t=mn("detail");if(t.replaceChildren(),r){let e=document.createElement("a");e.href=Yh+"references/"+r.ref,e.target="_blank";let n=new Image;n.src=e.href,n.alt=r.name+" \uC0DD\uC131 \uB808\uD37C\uB7F0\uC2A4",e.append(n);let i=document.createElement("div"),s=document.createElement("h2");s.textContent=r.name;let a=document.createElement("p");a.className="muted",a.textContent=r.size;let o=document.createElement("p");o.textContent=r.gag;let l=document.createElement("a");l.href=Yh+"props/"+r.id+"/"+r.id+".preview.html",l.textContent="\uAC1C\uBCC4 \uBBF8\uB9AC\uBCF4\uAE30";let c=document.createElement("a");c.href=e.href,c.target="_blank",c.textContent="\uB808\uD37C\uB7F0\uC2A4 \uC6D0\uBCF8";let h=document.createElement("details"),u=document.createElement("summary");u.textContent="\uBD80\uD488\uACFC \uB808\uD37C\uB7F0\uC2A4 \uCC28\uC774";let d=document.createElement("p");d.textContent=Hm(r.api).join(" \xB7 ");let f=document.createElement("p");f.textContent=r.difference,h.append(u,f,d),i.append(s,a,o,c,l,h),t.append(e,i)}else{let e=document.createElement("div"),n=document.createElement("h2"),i=document.createElement("p");n.textContent="\uD55C \uB9C8\uB2F9\uC5D0 \uB193\uACE0 \uBCF4\uB294 \uC2E4\uC81C \uD06C\uAE30",i.textContent="\uC18C\uD488\uC744 \uB204\uB974\uBA74 \uAC00\uAE4C\uC774\uC11C \uB3CC\uB824 \uBCF4\uACE0, \uC0DD\uC131 \uC774\uBBF8\uC9C0\uC640 \uAC8C\uC784 \uBAA8\uB378\uC744 \uBE44\uAD50\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",e.append(n,i),t.append(e)}Ua()}mn("yard").onclick=()=>bl(null);mn("gag").onclick=()=>{er=!1,kd();let r=++xl;Be&&!ks&&(ks=!0,Ua()),Promise.all((Be?[Be]:Mi).map(t=>(t.contact.visible=!1,t.api.playGag()))).then(()=>{if(r===xl)for(let t of Be?[Be]:Mi)t.contact.visible=t.api.root.visible&&!er;r===xl&&ks&&(ks=!1,Ua())})};mn("idle").onclick=()=>{zs=!zs,Mi.forEach(r=>r.api.idleEnabled=zs),mn("idle").setAttribute("aria-pressed",String(zs)),mn("idle").textContent="\uB300\uAE30 \uB3D9\uC791 "+(zs?"\uCF1C\uC9D0":"\uAEBC\uC9D0")};function kd(){mn("explode").setAttribute("aria-pressed",String(er)),mn("explode").textContent=er?"\uBD80\uD488 \uBAA8\uC73C\uAE30":"\uBD80\uD488 \uD3BC\uCE58\uAE30"}mn("explode").onclick=()=>{er=!er,Be.contact.visible=!er,kd()};mn("reset").onclick=Ua;var Fd=new ba,Od=new Ut,Ml=null;Na.addEventListener("pointerdown",r=>Ml=[r.clientX,r.clientY]);Na.addEventListener("pointerup",r=>{if(!Ml||Math.hypot(r.clientX-Ml[0],r.clientY-Ml[1])>5)return;let t=Na.getBoundingClientRect();Od.set(2*(r.clientX-t.left)/t.width-1,1-2*(r.clientY-t.top)/t.height),Fd.setFromCamera(Od,zi);let e=[];for(let a of Be?[Be]:Mi)a.api.root.traverseVisible(o=>{o.isMesh&&e.push(o)});let n=Fd.intersectObjects(e,!1)[0];if(!n)return;let i=n.object;if(Be){Zh=i.parent.name,mn("label").textContent=Be.name+" \xB7 "+Zh;return}for(;i.parent&&i.parent!==Sr;)i=i.parent;let s=Mi.find(a=>a.api.root===i);s&&bl(s)});function Hd(){let{width:r,height:t}=Bd.getBoundingClientRect();ki.setSize(r,t,!1),zi.aspect=r/t,zi.updateProjectionMatrix(),Ua()}Hd();bl(Ud?Mi.find(r=>r.id===Ud.id):null);new ResizeObserver(Hd).observe(Bd);var jh=0;ki.setAnimationLoop(r=>{let t=jh?Math.min((r-jh)/1e3,.12):0;jh=r;for(let e of Be?[Be]:Mi)e.api.update(t);Be&&er&&nd(Be.api.root,1.47,1.29),Wr.update(),ki.render(Sr,zi)});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
