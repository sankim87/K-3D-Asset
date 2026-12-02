(()=>{var Ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Eu=0,Yl=1,Tu=2;var Ys=1,bo=2,Yr=3,Zr=0,Xe=1,ke=2,Wn=0,Zs=1,Zl=2,Jl=3,Kl=4,wu=5;var Jr=100,Au=101,Cu=102,Ru=103,Pu=104,Iu=200,Du=201,Lu=202,Nu=203,Uu=204,Fu=205,Ou=206,Bu=207,zu=208,ku=209,Gu=210,Vu=211,Hu=212,Wu=213,Xu=214,$l=0,Ql=1,tc=2,Eo=3,ec=4,nc=5,ic=6,rc=7,ju=0,qu=1,Yu=2,In=0,sc=1,ac=2,oc=3,Js=4,lc=5,cc=6,hc=7;var uc=300,Kr=301,tr=302,To=303,wo=304,Ks=306,Ti=1e3,wi=1001,Oa=1002,vn=1003,Zu=1004;var $s=1005;var We=1006,Ao=1007;var er=1008;var dn=1009,dc=1010,pc=1011,$r=1012,Co=1013,di=1014,Mn=1015,Xn=1016,Ro=1017,Po=1018,Qr=1020,mc=35902,fc=35899,Ju=1021,Ku=1022,Dn=1023,Li=1026,nr=1027,Io=1028,Do=1029,ts=1030,gc=1031;var _c=1033,Lo=33776,No=33777,Uo=33778,Fo=33779,vc=35840,yc=35841,xc=35842,Mc=35843,Sc=36196,bc=37492,Ec=37496,Tc=37488,wc=37489,Ac=37490,Cc=37491,Rc=37808,Pc=37809,Ic=37810,Dc=37811,Lc=37812,Nc=37813,Uc=37814,Fc=37815,Oc=37816,Bc=37817,zc=37818,kc=37819,Gc=37820,Vc=37821,Hc=36492,Wc=36494,Xc=36495,jc=36283,qc=36284,Yc=36285,Zc=36286;var Ms=2300,Ba=2301,Fa=2302,Ul=2303,Fl=2400,Ol=2401,Bl=2402;var $u=0,Qu=1,Ln="",Le="srgb",qi="srgb-linear",Ss="linear",re="srgb";var ji=7680;var td=512,ed=513,nd=514,Oo=515,id=516,rd=517,Bo=518,sd=519,zl=35044;var Jc="300 es",ci=2e3,Cr=2001;function Up(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function bs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ad(){let r=bs("canvas");return r.style.display="block",r}var Yh={},Rr=null;function Kc(...r){let t="THREE."+r.shift();Rr?Rr("log",t,...r):console.log(t,...r)}function od(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Rt(...r){let t="THREE."+(r=od(r)).shift();if(Rr)Rr("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Ct(...r){let t="THREE."+(r=od(r)).shift();if(Rr)Rr("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Es(...r){let t=r.join(" ");t in Yh||(Yh[t]=!0,Rt(...r))}function ld(r,t,e){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}},e)})}var cd={[$l]:1,[tc]:6,[ec]:7,[Eo]:5,[Ql]:0,[ic]:2,[rc]:4,[nc]:3},kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n!==void 0&&n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,wr=Math.PI/180,Pr=180/Math.PI;function ir(){let r=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Ge[255&r]+Ge[r>>8&255]+Ge[r>>16&255]+Ge[r>>24&255]+"-"+Ge[255&t]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[63&e|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[255&n]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Gt(r,t,e){return Math.max(t,Math.min(e,r))}function kl(r,t){return(r%t+t)%t}function vs(r,t,e){return(1-e)*r+e*t}function Tr(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ke(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var rr={DEG2RAD:wr,RAD2DEG:Pr,generateUUID:ir,clamp:Gt,euclideanModulo:kl,mapLinear:function(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)},inverseLerp:function(r,t,e){return r!==t?(e-r)/(t-r):0},lerp:vs,damp:function(r,t,e,n){return vs(r,t,1-Math.exp(-e*n))},pingpong:function(r,t=1){return t-Math.abs(kl(r,2*t)-t)},smoothstep:function(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t))*r*(3-2*r)},smootherstep:function(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t))*r*r*(r*(6*r-15)+10)},randInt:function(r,t){return r+Math.floor(Math.random()*(t-r+1))},randFloat:function(r,t){return r+Math.random()*(t-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Zh=r);let t=Zh+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(r){return r*wr},radToDeg:function(r){return r*Pr},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,t,e,n,i){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),p=a((t-n)/2),d=s((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":r.set(o*h,l*u,l*p,o*c);break;case"YZY":r.set(l*p,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*p,o*h,o*c);break;case"XZX":r.set(o*h,l*g,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*g,o*c);break;case"ZYZ":r.set(l*g,l*d,o*h,o*c);break;default:Rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Ke,denormalize:Tr},st=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=s[a+0],d=s[a+1],g=s[a+2],m=s[a+3];if(u!==m||l!==p||c!==d||h!==g){let v=l*p+c*d+h*g+u*m;v<0&&(p=-p,d=-d,g=-g,m=-m,v=-v);let f=1-o;if(v<.9995){let _=Math.acos(v),x=Math.sin(_);f=Math.sin(f*_)/x,l=l*f+p*(o=Math.sin(o*_)/x),c=c*f+d*o,h=h*f+g*o,u=u*f+m*o}else{l=l*f+p*o,c=c*f+d*o,h=h*f+g*o,u=u*f+m*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],p=s[a+1],d=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*d-c*p,t[e+1]=l*g+h*p+c*u-o*d,t[e+2]=c*g+h*d+o*p-l*u,t[e+3]=h*g-o*u-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),p=l(n/2),d=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"YZX":this._x=p*h*u+c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u-p*d*g;break;case"XZY":this._x=p*h*u-c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u+p*d*g;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ll.copy(this).projectOnVector(t),this.sub(ll)}reflect(t){return this.sub(ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ll=new I,Jh=new Qe,zt=class r{constructor(t,e,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],g=n[8],m=i[0],v=i[3],f=i[6],_=i[1],x=i[4],S=i[7],M=i[2],E=i[5],C=i[8];return s[0]=a*m+o*_+l*M,s[3]=a*v+o*x+l*E,s[6]=a*f+o*S+l*C,s[1]=c*m+h*_+u*M,s[4]=c*v+h*x+u*E,s[7]=c*f+h*S+u*C,s[2]=p*m+d*_+g*M,s[5]=p*v+d*x+g*E,s[8]=p*f+d*S+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*s,d=c*s-a*l,g=e*u+n*p+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return t[0]=u*m,t[1]=(i*c-h*n)*m,t[2]=(o*n-i*a)*m,t[3]=p*m,t[4]=(h*e-i*l)*m,t[5]=(i*s-o*e)*m,t[6]=d*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(cl.makeScale(t,e)),this}rotate(t){return this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cl=new zt,Kh=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fp(){let r={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===re&&(i.r=li(i.r),i.g=li(i.g),i.b=li(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(i.r=Ar(i.r),i.g=Ar(i.g),i.b=Ar(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Ss:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Es("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Es("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[qi]:{primaries:t,whitePoint:n,transfer:Ss,toXYZ:Kh,fromXYZ:$h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:re,toXYZ:Kh,fromXYZ:$h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),r}var ee=Fp();function li(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Ar(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var pr,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{pr===void 0&&(pr=bs("canvas")),pr.width=t.width,pr.height=t.height;let i=pr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=pr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*li(s[a]/255);return n.putImageData(i,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*li(e[n]/255)):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Op=0,Ir=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(hl(i[a].image)):s.push(hl(i[a]))}else s=hl(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function hl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?za.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}var Bp=0,ul=new I,$e=class r extends kn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ir(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n:Rt(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ti:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case Ti:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null,$e.DEFAULT_MAPPING=uc,$e.DEFAULT_ANISOTROPY=1;var de=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],g=l[9],m=l[2],v=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-m)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+m)<.1&&Math.abs(g+v)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,S=(d+1)/2,M=(f+1)/2,E=(h+p)/4,C=(u+m)/4,L=(g+v)/4;return x>S&&x>M?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=E/n,s=C/n):S>M?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=E/i,s=L/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=C/s,i=L/s),this.set(n,i,s,e),this}let _=Math.sqrt((v-g)*(v-g)+(u-m)*(u-m)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(v-g)/_,this.y=(u-m)/_,this.z=(p-h)/_,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},s=new $e(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ts=class extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vt=class r{constructor(t,e,n,i,s,a,o,l,c,h,u,p,d,g,m,v){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,p,d,g,m,v)}set(t,e,n,i,s,a,o,l,c,h,u,p,d,g,m,v){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=g,f[11]=m,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,i=1/mr.setFromMatrixColumn(t,0).length(),s=1/mr.setFromMatrixColumn(t,1).length(),a=1/mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let p=a*h,d=a*u,g=o*h,m=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=p-m*c,e[9]=-o*l,e[2]=m-p*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,d=l*u,g=c*h,m=c*u;e[0]=p+m*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=m+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,d=l*u,g=c*h,m=c*u;e[0]=p-m*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=m-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,d=a*u,g=o*h,m=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=p*c+m,e[1]=l*u,e[5]=m*c+p,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,d=a*c,g=o*l,m=o*c;e[0]=l*h,e[4]=m-p*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=p-m*u}else if(t.order==="XZY"){let p=a*l,d=a*c,g=o*l,m=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+m,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=m*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,kp)}lookAt(t,e,n){let i=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),_i.crossVectors(n,an),_i.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),_i.crossVectors(n,an)),_i.normalize(),ca.crossVectors(an,_i),i[0]=_i.x,i[4]=ca.x,i[8]=an.x,i[1]=_i.y,i[5]=ca.y,i[9]=an.y,i[2]=_i.z,i[6]=ca.z,i[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],g=n[2],m=n[6],v=n[10],f=n[14],_=n[3],x=n[7],S=n[11],M=n[15],E=i[0],C=i[4],L=i[8],y=i[12],T=i[1],D=i[5],N=i[9],U=i[13],R=i[2],O=i[6],z=i[10],j=i[14],ot=i[3],ut=i[7],$=i[11],G=i[15];return s[0]=a*E+o*T+l*R+c*ot,s[4]=a*C+o*D+l*O+c*ut,s[8]=a*L+o*N+l*z+c*$,s[12]=a*y+o*U+l*j+c*G,s[1]=h*E+u*T+p*R+d*ot,s[5]=h*C+u*D+p*O+d*ut,s[9]=h*L+u*N+p*z+d*$,s[13]=h*y+u*U+p*j+d*G,s[2]=g*E+m*T+v*R+f*ot,s[6]=g*C+m*D+v*O+f*ut,s[10]=g*L+m*N+v*z+f*$,s[14]=g*y+m*U+v*j+f*G,s[3]=_*E+x*T+S*R+M*ot,s[7]=_*C+x*D+S*O+M*ut,s[11]=_*L+x*N+S*z+M*$,s[15]=_*y+x*U+S*j+M*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],d=t[14],g=t[3],m=t[7],v=t[11],f=t[15],_=l*d-c*p,x=o*d-c*u,S=o*p-l*u,M=a*d-c*h,E=a*p-l*h,C=a*u-o*h;return e*(m*_-v*x+f*S)-n*(g*_-v*M+f*E)+i*(g*x-m*M+f*C)-s*(g*S-m*E+v*C)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],d=t[11],g=t[12],m=t[13],v=t[14],f=t[15],_=e*o-n*a,x=e*l-i*a,S=e*c-s*a,M=n*l-i*o,E=n*c-s*o,C=i*c-s*l,L=h*m-u*g,y=h*v-p*g,T=h*f-d*g,D=u*v-p*m,N=u*f-d*m,U=p*f-d*v,R=_*U-x*N+S*D+M*T-E*y+C*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/R;return t[0]=(o*U-l*N+c*D)*O,t[1]=(i*N-n*U-s*D)*O,t[2]=(m*C-v*E+f*M)*O,t[3]=(p*E-u*C-d*M)*O,t[4]=(l*T-a*U-c*y)*O,t[5]=(e*U-i*T+s*y)*O,t[6]=(v*S-g*C-f*x)*O,t[7]=(h*C-p*S+d*x)*O,t[8]=(a*N-o*T+c*L)*O,t[9]=(n*T-e*N-s*L)*O,t[10]=(g*E-m*S+f*_)*O,t[11]=(u*S-h*E-d*_)*O,t[12]=(o*y-a*D-l*L)*O,t[13]=(e*D-n*y+i*L)*O,t[14]=(m*x-g*M-v*_)*O,t[15]=(h*M-u*x+p*_)*O,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,p=s*c,d=s*h,g=s*u,m=a*h,v=a*u,f=o*u,_=l*c,x=l*h,S=l*u,M=n.x,E=n.y,C=n.z;return i[0]=(1-(m+f))*M,i[1]=(d+S)*M,i[2]=(g-x)*M,i[3]=0,i[4]=(d-S)*E,i[5]=(1-(p+f))*E,i[6]=(v+_)*E,i[7]=0,i[8]=(g+x)*C,i[9]=(v-_)*C,i[10]=(1-(p+m))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let a=mr.set(i[0],i[1],i[2]).length(),o=mr.set(i[4],i[5],i[6]).length(),l=mr.set(i[8],i[9],i[10]).length();s<0&&(a=-a),An.copy(this);let c=1/a,h=1/o,u=1/l;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),p=(e+t)/(e-t),d=(n+i)/(n-i),g,m;if(l)g=s/(a-s),m=a*s/(a-s);else if(o===ci)g=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(o!==Cr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);g=-a/(a-s),m=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),p=-(e+t)/(e-t),d=-(n+i)/(n-i),g,m;if(l)g=1/(a-s),m=a/(a-s);else if(o===ci)g=-2/(a-s),m=-(a+s)/(a-s);else{if(o!==Cr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=-1/(a-s),m=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},mr=new I,An=new Vt,zp=new I(0,0,0),kp=new I(1,1,1),_i=new I,ca=new I,an=new I,Qh=new Vt,tu=new Qe,yn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},Gp=0,eu=new I,fr=new Qe,ni=new Vt,ha=new I,us=new I,Vp=new I,Hp=new Qe,nu=new I(1,0,0),iu=new I(0,1,0),ru=new I(0,0,1),su={type:"added"},Wp={type:"removed"},gr={type:"childadded",child:null},dl={type:"childremoved",child:null},Ne=class r extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new I,e=new yn,n=new Qe,i=new I(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Vt},normalMatrix:{value:new zt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ha.copy(t):ha.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(us,ha,this.up):ni.lookAt(ha,us,this.up),this.quaternion.setFromRotationMatrix(ni),i&&(ni.extractRotation(i.matrixWorld),fr.setFromRotationMatrix(ni),this.quaternion.premultiply(fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(su),gr.child=t,this.dispatchEvent(gr),gr.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),dl.child=t,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(su),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,Vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ne.DEFAULT_UP=new I(0,1,0),Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var He=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let m of t.hand.values()){let v=e.getJointPose(m,n),f=this._getHandJoint(c,m);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},ua={h:0,s:0,l:0};function pl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+6*(t-r)*e:e<.5?t:e<2/3?r+6*(t-r)*(2/3-e):r}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=kl(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=pl(a,s,t+1/3),this.g=pl(a,s,t),this.b=pl(a,s,t-1/3)}return ee.colorSpaceToWorking(this,i),this}setStyle(t,e=Le){function n(s){s!==void 0&&parseFloat(s)<1&&Rt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Rt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=hd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return ee.workingToColorSpace(Ve.copy(this),t),65536*Math.round(Gt(255*Ve.r,0,255))+256*Math.round(Gt(255*Ve.g,0,255))+Math.round(Gt(255*Ve.b,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,i=Ve.g,s=Ve.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Le){ee.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,i=Ve.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(ua);let n=vs(vi.h,ua.h,e),i=vs(vi.s,ua.s,e),s=vs(vi.l,ua.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Pt;Pt.NAMES=hd;var Nr=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yi=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Cn=new I,ii=new I,ml=new I,ri=new I,_r=new I,vr=new I,au=new I,fl=new I,gl=new I,_l=new I,vl=new de,yl=new de,xl=new de,oi=class r{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Cn.subVectors(t,e),i.cross(Cn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Cn.subVectors(i,e),ii.subVectors(n,e),ml.subVectors(t,e);let a=Cn.dot(Cn),o=Cn.dot(ii),l=Cn.dot(ml),c=ii.dot(ii),h=ii.dot(ml),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let p=1/u,d=(c*l-o*h)*p,g=(a*h-o*l)*p;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ri)!==null&&ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return vl.setScalar(0),yl.setScalar(0),xl.setScalar(0),vl.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,n),xl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(vl,s.x),a.addScaledVector(yl,s.y),a.addScaledVector(xl,s.z),a}static isFrontFacing(t,e,n,i){return Cn.subVectors(n,e),ii.subVectors(t,e),Cn.cross(ii).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),.5*Cn.cross(ii).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;_r.subVectors(i,n),vr.subVectors(s,n),fl.subVectors(t,n);let l=_r.dot(fl),c=vr.dot(fl);if(l<=0&&c<=0)return e.copy(n);gl.subVectors(t,i);let h=_r.dot(gl),u=vr.dot(gl);if(h>=0&&u<=h)return e.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(_r,a);_l.subVectors(t,s);let d=_r.dot(_l),g=vr.dot(_l);if(g>=0&&d<=g)return e.copy(s);let m=d*c-l*g;if(m<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(vr,o);let v=h*g-d*u;if(v<=0&&u-h>=0&&d-g>=0)return au.subVectors(s,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(au,o);let f=1/(v+m+p);return a=m*f,o=p*f,e.copy(n).addScaledVector(_r,a).addScaledVector(vr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ae=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(s,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(t.matrixWorld),this.union(da)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),pa.subVectors(this.max,ds),yr.subVectors(t.a,ds),xr.subVectors(t.b,ds),Mr.subVectors(t.c,ds),yi.subVectors(xr,yr),xi.subVectors(Mr,xr),Vi.subVectors(yr,Mr);let e=[0,-yi.z,yi.y,0,-xi.z,xi.y,0,-Vi.z,Vi.y,yi.z,0,-yi.x,xi.z,0,-xi.x,Vi.z,0,-Vi.x,-yi.y,yi.x,0,-xi.y,xi.x,0,-Vi.y,Vi.x,0];return!!Ml(e,yr,xr,Mr,pa)&&(e=[1,0,0,0,1,0,0,0,1],!!Ml(e,yr,xr,Mr,pa)&&(ma.crossVectors(yi,xi),e=[ma.x,ma.y,ma.z],Ml(e,yr,xr,Mr,pa)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Rn).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},si=[new I,new I,new I,new I,new I,new I,new I,new I],Rn=new I,da=new Ae,yr=new I,xr=new I,Mr=new I,yi=new I,xi=new I,Vi=new I,ds=new I,pa=new I,ma=new I,Hi=new I;function Ml(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Hi.fromArray(r,s);let o=i.x*Math.abs(Hi.x)+i.y*Math.abs(Hi.y)+i.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rf=jp();function jp(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var Ee=new I,fa=new st,qp=0,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zl,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),i=Ke(i,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zl&&(t.usage=this.usage),t}};var ws=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var As=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var wt=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yp=new Ae,ps=new I,Sl=new I,xn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);let e=ps.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=.5*(n-this.radius);this.center.addScaledVector(ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(Sl)),this.expandByPoint(ps.copy(t.center).sub(Sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zp=0,gn=new Vt,bl=new Ne,Sr=new I,on=new Ae,ms=new Ae,De=new I,le=class r extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new((function(e){for(let n=e.length-1;n>=0;--n)if(e[n]>=65535)return!0;return!1})(t)?As:ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ae);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];on.setFromBufferAttribute(s),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new I,1/0);if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(on.min,ms.min),on.expandByPoint(De),De.addVectors(on.max,ms.max),on.expandByPoint(De)):(on.expandByPoint(ms.min),on.expandByPoint(ms.max))}on.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)De.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(De));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)De.fromBufferAttribute(o,c),l&&(Sr.fromBufferAttribute(t,c),De.add(Sr)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;let c=new I,h=new I,u=new I,p=new st,d=new st,g=new st,m=new I,v=new I;function f(L,y,T){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,T),p.fromBufferAttribute(s,L),d.fromBufferAttribute(s,y),g.fromBufferAttribute(s,T),h.sub(c),u.sub(c),d.sub(p),g.sub(p);let D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),v.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),o[L].add(m),o[y].add(m),o[T].add(m),l[L].add(v),l[y].add(v),l[T].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,y=_.length;L<y;++L){let T=_[L],D=T.start;for(let N=D,U=D+T.count;N<U;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let x=new I,S=new I,M=new I,E=new I;function C(L){M.fromBufferAttribute(i,L),E.copy(M);let y=o[L];x.copy(y),x.sub(M.multiplyScalar(M.dot(y))).normalize(),S.crossVectors(E,y);let T=S.dot(l[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,T)}for(let L=0,y=_.length;L<y;++L){let T=_[L],D=T.start;for(let N=D,U=D+T.count;N<U;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let i=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let p=0,d=t.count;p<d;p+=3){let g=t.getX(p+0),m=t.getX(p+1),v=t.getX(p+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,v),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)i.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),d=0,g=0;for(let m=0,v=l.length;m<v;m++){d=o.isInterleavedBufferAttribute?l[m]*o.data.stride+o.offset:l[m]*h;for(let f=0;f<h;f++)p[g++]=c[d++]}return new nn(p,h,u)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=t(i[o],n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let p=t(c[h],n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pf=new I;var Jp=0,hi=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Rt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:Rt(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var If=new I,Df=new I,Lf=new I,Nf=new st,Uf=new st,Ff=new Vt,Of=new I,Bf=new I,zf=new I,kf=new st,Gf=new st,Vf=new st;var Hf=new I,Wf=new I;var ai=new I,El=new I,ga=new I,Mi=new I,Tl=new I,_a=new I,wl=new I,Gn=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){El.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(El);let s=.5*t.distanceTo(e),a=-this.direction.dot(ga),o=Mi.dot(this.direction),l=-Mi.dot(ga),c=Mi.lengthSq(),h=Math.abs(1-a*a),u,p,d,g;if(h>0)if(u=a*l-o,p=a*o-l,g=s*h,u>=0)if(p>=-g)if(p<=g){let m=1/h;u*=m,p*=m,d=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*s+o)),p=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(u=Math.max(0,-(a*s+o)),p=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c);else p=a>0?-s:s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(El).addScaledVector(ga,p),d}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),i=ai.dot(ai)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(s=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,i,s){Tl.subVectors(e,t),_a.subVectors(n,t),wl.crossVectors(Tl,_a);let a,o=this.direction.dot(wl);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Mi.subVectors(this.origin,t);let l=a*this.direction.dot(_a.crossVectors(Mi,_a));if(l<0)return null;let c=a*this.direction.dot(Tl.cross(Mi));if(c<0||l+c>o)return null;let h=-a*Mi.dot(wl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zi=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ou=new Vt,Wi=new Gn,va=new xn,lu=new I,ya=new I,xa=new I,Ma=new I,Al=new I,Sa=new I,cu=new I,ba=new I,ae=class extends Ne{constructor(t=new le,e=new Zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){Sa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Al.fromBufferAttribute(u,t),a?Sa.addScaledVector(Al,h):Sa.addScaledVector(Al.sub(e),h))}e.add(Sa)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),Wi.copy(t.ray).recast(t.near),va.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(va,lu)===null||Wi.origin.distanceToSquared(lu)>(t.far-t.near)**2))return;ou.copy(s).invert(),Wi.copy(t.ray).applyMatrix4(ou),n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,Wi)}}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=p.length;g<m;g++){let v=p[g],f=a[v.materialIndex];for(let _=Math.max(v.start,d.start),x=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));_<x;_+=3)i=Ea(this,f,t,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,e.push(i))}else for(let g=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);g<m;g+=3)i=Ea(this,a,t,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),e.push(i));else if(l!==void 0)if(Array.isArray(a))for(let g=0,m=p.length;g<m;g++){let v=p[g],f=a[v.materialIndex];for(let _=Math.max(v.start,d.start),x=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));_<x;_+=3)i=Ea(this,f,t,n,c,h,u,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,e.push(i))}else for(let g=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);g<m;g+=3)i=Ea(this,a,t,n,c,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}};function Ea(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,ya),r.getVertexPosition(l,xa),r.getVertexPosition(c,Ma);let h=(function(u,p,d,g,m,v,f,_){let x;if(x=p.side===1?g.intersectTriangle(f,v,m,!0,_):g.intersectTriangle(m,v,f,p.side===0,_),x===null)return null;ba.copy(_),ba.applyMatrix4(u.matrixWorld);let S=d.ray.origin.distanceTo(ba);return S<d.near||S>d.far?null:{distance:S,point:ba.clone(),object:u}})(r,t,e,n,ya,xa,Ma,cu);if(h){let u=new I;oi.getBarycoord(cu,ya,xa,Ma,u),i&&(h.uv=oi.getInterpolatedAttribute(i,o,l,c,u,new st)),s&&(h.uv1=oi.getInterpolatedAttribute(s,o,l,c,u,new st)),a&&(h.normal=oi.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new I,materialIndex:0};oi.getNormal(ya,xa,Ma,p.normal),h.face=p,h.barycoord=u}return h}var Xf=new I,jf=new de,qf=new de,Yf=new I,Zf=new Vt,Jf=new I,Kf=new xn,$f=new Vt,Qf=new Gn;var Cs=class extends $e{constructor(t=null,e=1,n=1,i,s,a,o,l,c=1003,h=1003,u,p){super(null,a,o,l,c,h,i,s,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tg=new Vt,eg=new Vt;var Rs=class extends nn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new Vt,hu=new Vt,Ta=[],uu=new Ae,Kp=new Vt,fs=new ae,gs=new xn,Ps=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(16*n),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ae),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),uu.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),gs.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),t.ray.intersectsSphere(gs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,br),hu.multiplyMatrices(n,br),fs.matrixWorld=hu,fs.raycast(t,Ta);for(let a=0,o=Ta.length;a<o;a++){let l=Ta[a];l.instanceId=s,l.object=this,e.push(l)}Ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(i*this.count),i,this.count,Io,Mn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cl=new I,$p=new I,Qp=new zt,_n=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Cl.subVectors(n,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Cl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qp.getNormalMatrix(t),i=this.coplanarPoint(Cl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new xn,t0=new st(.5,.5),wa=new I,Ai=class{constructor(t=new _n,e=new _n,n=new _n,i=new _n,s=new _n,a=new _n){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],p=s[6],d=s[7],g=s[8],m=s[9],v=s[10],f=s[11],_=s[12],x=s[13],S=s[14],M=s[15];if(i[0].setComponents(c-a,d-h,f-g,M-_).normalize(),i[1].setComponents(c+a,d+h,f+g,M+_).normalize(),i[2].setComponents(c+o,d+u,f+m,M+x).normalize(),i[3].setComponents(c-o,d-u,f-m,M-x).normalize(),n)i[4].setComponents(l,p,v,S).normalize(),i[5].setComponents(c-l,d-p,f-v,M-S).normalize();else if(i[4].setComponents(c-l,d-p,f-v,M-S).normalize(),e===ci)i[5].setComponents(c+l,d+p,f+v,M+S).normalize();else{if(e!==Cr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);i[5].setComponents(l,p,v,S).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);let e=t0.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(wa.x=i.normal.x>0?t.max.x:t.min.x,wa.y=i.normal.y>0?t.max.y:t.min.y,wa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fn=new Vt,On=new Ai,Va=class r{constructor(){this.coordinateSystem=ci}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Fn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),On.setFromProjectionMatrix(Fn,i.coordinateSystem,i.reversedDepth),On.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Fn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),On.setFromProjectionMatrix(Fn,i.coordinateSystem,i.reversedDepth),On.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Fn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),On.setFromProjectionMatrix(Fn,i.coordinateSystem,i.reversedDepth),On.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Fn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),On.setFromProjectionMatrix(Fn,i.coordinateSystem,i.reversedDepth),On.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Fn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),On.setFromProjectionMatrix(Fn,i.coordinateSystem,i.reversedDepth),On.containsPoint(t))return!0}return!1}clone(){return new r}};var Gl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},ng=new Vt,ig=new Pt(1,1,1),rg=new Ai,sg=new Va,ag=new Ae,og=new xn,lg=new I,cg=new I,hg=new I,ug=new Gl,dg=new ae;var pg=new I,mg=new I,fg=new Vt,gg=new Gn,_g=new xn,vg=new I,yg=new I;var xg=new I,Mg=new I;var Sg=new Vt,bg=new Gn,Eg=new xn,Tg=new I;var Is=class extends $e{constructor(t=[],e=301,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ui=class extends $e{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ci=class extends $e{constructor(t,e,n=1014,i,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==Li&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ha=class extends Ci{constructor(t,e=1014,n=301,i,s,a=1003,o=1003,l,c=1026){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ds=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class r extends le{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,d=0;function g(m,v,f,_,x,S,M,E,C,L,y){let T=S/C,D=M/L,N=S/2,U=M/2,R=E/2,O=C+1,z=L+1,j=0,ot=0,ut=new I;for(let $=0;$<z;$++){let G=$*D-U;for(let q=0;q<O;q++){let Z=q*T-N;ut[m]=Z*_,ut[v]=G*x,ut[f]=R,c.push(ut.x,ut.y,ut.z),ut[m]=0,ut[v]=0,ut[f]=E>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(q/C),u.push(1-$/L),j+=1}}for(let $=0;$<L;$++)for(let G=0;G<C;G++){let q=p+G+O*$,Z=p+G+O*($+1),et=p+(G+1)+O*($+1),it=p+(G+1)+O*$;l.push(q,Z,it),l.push(Z,et,it),ot+=6}o.addGroup(d,ot,y),d+=ot,p+=j}g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wa=class r extends le{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,d=2*u+p,g=2*n+s,m=i+1,v=new I,f=new I;for(let _=0;_<=g;_++){let x=0,S=0,M=0,E=0;if(_<=n){let y=_/n,T=y*Math.PI/2;S=-h-t*Math.cos(T),M=t*Math.sin(T),E=-t*Math.cos(T),x=y*u}else if(_<=n+s){let y=(_-n)/s;S=y*e-h,M=t,E=0,x=u+y*p}else{let y=(_-n-s)/n,T=y*Math.PI/2;S=h+t*Math.sin(T),M=t*Math.cos(T),E=t*Math.sin(T),x=u+p+y*u}let C=Math.max(0,Math.min(1,x/d)),L=0;_===0?L=.5/i:_===g&&(L=-.5/i);for(let y=0;y<=i;y++){let T=y/i,D=T*Math.PI*2,N=Math.sin(D),U=Math.cos(D);f.x=-M*U,f.y=S,f.z=M*N,o.push(f.x,f.y,f.z),v.set(-M*U,E,M*N),v.normalize(),l.push(v.x,v.y,v.z),c.push(T+L,C)}if(_>0){let y=(_-1)*m;for(let T=0;T<i;T++){let D=y+T,N=y+T+1,U=_*m+T,R=_*m+T+1;a.push(D,N,U),a.push(N,R,U)}}}this.setIndex(a),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Xa=class r extends le{constructor(t=1,e=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new I,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ji=class r extends le{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],p=[],d=[],g=0,m=[],v=n/2,f=0;function _(x){let S=g,M=new st,E=new I,C=0,L=x===!0?t:e,y=x===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,v*y,0),p.push(0,y,0),d.push(.5,.5),g++;let T=g;for(let D=0;D<=i;D++){let N=D/i*l+o,U=Math.cos(N),R=Math.sin(N);E.x=L*R,E.y=v*y,E.z=L*U,u.push(E.x,E.y,E.z),p.push(0,y,0),M.x=.5*U+.5,M.y=.5*R*y+.5,d.push(M.x,M.y),g++}for(let D=0;D<i;D++){let N=S+D,U=T+D;x===!0?h.push(U,U+1,N):h.push(U+1,U,N),C+=3}c.addGroup(f,C,x===!0?1:2),f+=C}(function(){let x=new I,S=new I,M=0,E=(e-t)/n;for(let C=0;C<=s;C++){let L=[],y=C/s,T=y*(e-t)+t;for(let D=0;D<=i;D++){let N=D/i,U=N*l+o,R=Math.sin(U),O=Math.cos(U);S.x=T*R,S.y=-y*n+v,S.z=T*O,u.push(S.x,S.y,S.z),x.set(R,E,O).normalize(),p.push(x.x,x.y,x.z),d.push(N,1-y),L.push(g++)}m.push(L)}for(let C=0;C<i;C++)for(let L=0;L<s;L++){let y=m[L][C],T=m[L+1][C],D=m[L+1][C+1],N=m[L][C+1];(t>0||L!==0)&&(h.push(y,T,N),M+=3),(e>0||L!==s-1)&&(h.push(T,D,N),M+=3)}c.addGroup(f,M,0),f+=M})(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(p,3)),this.setAttribute("uv",new wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ur=class r extends Ji{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ri=class r extends le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],a=[];function o(d,g,m,v){let f=v+1,_=[];for(let x=0;x<=f;x++){_[x]=[];let S=d.clone().lerp(m,x/f),M=g.clone().lerp(m,x/f),E=f-x;for(let C=0;C<=E;C++)_[x][C]=C===0&&x===f?S:S.clone().lerp(M,C/E)}for(let x=0;x<f;x++)for(let S=0;S<2*(f-x)-1;S++){let M=Math.floor(S/2);S%2==0?(l(_[x][M+1]),l(_[x+1][M]),l(_[x][M])):(l(_[x][M+1]),l(_[x+1][M+1]),l(_[x+1][M]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,g){let m=3*d;g.x=t[m+0],g.y=t[m+1],g.z=t[m+2]}function h(d,g,m,v){v<0&&d.x===1&&(a[g]=d.x-1),m.x===0&&m.z===0&&(a[g]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}function p(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}(function(d){let g=new I,m=new I,v=new I;for(let f=0;f<e.length;f+=3)c(e[f+0],g),c(e[f+1],m),c(e[f+2],v),o(g,m,v,d)})(i),(function(d){let g=new I;for(let m=0;m<s.length;m+=3)g.x=s[m+0],g.y=s[m+1],g.z=s[m+2],g.normalize().multiplyScalar(d),s[m+0]=g.x,s[m+1]=g.y,s[m+2]=g.z})(n),(function(){let d=new I;for(let g=0;g<s.length;g+=3){d.x=s[g+0],d.y=s[g+1],d.z=s[g+2];let m=u(d)/2/Math.PI+.5,v=p(d)/Math.PI+.5;a.push(m,1-v)}(function(){let g=new I,m=new I,v=new I,f=new I,_=new st,x=new st,S=new st;for(let M=0,E=0;M<s.length;M+=9,E+=6){g.set(s[M+0],s[M+1],s[M+2]),m.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),_.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),f.copy(g).add(m).add(v).divideScalar(3);let C=u(f);h(_,E+0,g,C),h(x,E+2,m,C),h(S,E+4,v,C)}})(),(function(){for(let g=0;g<a.length;g+=6){let m=a[g+0],v=a[g+2],f=a[g+4],_=Math.max(m,v,f),x=Math.min(m,v,f);_>.9&&x<.1&&(m<.2&&(a[g+0]+=1),v<.2&&(a[g+2]+=1),f<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(s.slice(),3)),this.setAttribute("uv",new wt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}},ja=class r extends Ri{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Aa=new I,Ca=new I,Rl=new I,Ra=new oi,qa=class extends le{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),s=Math.cos(wr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p={},d=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:m,b:v,c:f}=Ra;if(m.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),Ra.getNormal(Rl),u[0]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let x=(_+1)%3,S=u[_],M=u[x],E=Ra[h[_]],C=Ra[h[x]],L=`${S}_${M}`,y=`${M}_${S}`;y in p&&p[y]?(Rl.dot(p[y].normal)<=s&&(d.push(E.x,E.y,E.z),d.push(C.x,C.y,C.z)),p[y]=null):L in p||(p[L]={index0:c[_],index1:c[x],normal:Rl.clone()})}}for(let g in p)if(p[g]){let{index0:m,index1:v}=p[g];Aa.fromBufferAttribute(o,m),Ca.fromBufferAttribute(o,v),d.push(Aa.x,Aa.y,Aa.z),d.push(Ca.x,Ca.y,Ca.z)}this.setAttribute("position",new wt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Rt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,a;a=e||t*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new st:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,i=[],s=[],a=[],o=new I,l=new Vt;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new I)}s[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Gt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Gt(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fr=class extends hn{constructor(t=0,e=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let n=e,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ya=class extends Fr{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,d*=h,i(a,o,p,d)},calc:function(s){let a=s*s;return r+t*s+e*a+n*(a*s)}}}var Pa=new I,Pl=new $c,Il=new $c,Dl=new $c,Or=class extends hn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Pa.subVectors(i[0],i[1]).add(i[0]),o=Pa);let u=i[c%s],p=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Pa.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Pa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(l),d);m<1e-4&&(m=1),g<1e-4&&(g=m),v<1e-4&&(v=m),Pl.initNonuniformCatmullRom(o.x,u.x,p.x,l.x,g,m,v),Il.initNonuniformCatmullRom(o.y,u.y,p.y,l.y,g,m,v),Dl.initNonuniformCatmullRom(o.z,u.z,p.z,l.z,g,m,v)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(o.x,u.x,p.x,l.x,this.tension),Il.initCatmullRom(o.y,u.y,p.y,l.y,this.tension),Dl.initCatmullRom(o.z,u.z,p.z,l.z,this.tension));return n.set(Pl.calc(h),Il.calc(h),Dl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function du(r,t,e,n,i){let s=.5*(n-t),a=.5*(i-e),o=r*r;return(2*e-2*n+s+a)*(r*o)+(-3*e+3*n-2*s-a)*o+s*r+e}function ys(r,t,e,n){return(function(i,s){let a=1-i;return a*a*s})(r,t)+(function(i,s){return 2*(1-i)*i*s})(r,e)+(function(i,s){return i*i*s})(r,n)}function xs(r,t,e,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,t)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,e)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Ls=class extends hn{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(xs(t,i.x,s.x,a.x,o.x),xs(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends hn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(xs(t,i.x,s.x,a.x,o.x),xs(t,i.y,s.y,a.y,o.y),xs(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ns=class extends hn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends hn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Us=class extends hn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(ys(t,i.x,s.x,a.x),ys(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fs=class extends hn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(ys(t,i.x,s.x,a.x),ys(t,i.y,s.y,a.y),ys(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Os=class extends hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(du(o,l.x,c.x,h.x,u.x),du(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new st().fromArray(i))}return this}},Ka=Object.freeze({__proto__:null,ArcCurve:Ya,CatmullRomCurve3:Or,CubicBezierCurve:Ls,CubicBezierCurve3:Za,EllipseCurve:Fr,LineCurve:Ns,LineCurve3:Ja,QuadraticBezierCurve:Us,QuadraticBezierCurve3:Fs,SplineCurve:Os}),$a=class extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ka[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ka[i.type]().fromJSON(i))}return this}},Bs=class extends $a{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ns(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Us(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){let o=new Ls(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Os(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){let c=new Fr(t,e,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ki=class extends Bs{constructor(t){super(t),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Bs().fromJSON(i))}return this}};function e0(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=pu(r,0,i,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,u,p,d){let g=[];for(let m=0,v=u.length;m<v;m++){let f=pu(h,u[m]*d,m<v-1?u[m+1]*d:h.length,d,!1);f===f.next&&(f.steiner=!0),g.push(c0(f))}g.sort(a0);for(let m=0;m<g.length;m++)p=o0(g[m],p);return p})(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let h=o,u=l;for(let p=e;p<i;p+=e){let d=r[p],g=r[p+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return zs(s,a,e,o,l,c,0),a}function pu(r,t,e,n,i){let s;if(i===(function(a,o,l,c){let h=0;for(let u=o,p=l-c;u<l;u+=c)h+=(a[p]-a[u])*(a[u+1]+a[p+1]),p=u;return h})(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=mu(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=mu(a/n|0,r[a],r[a+1],s);return s&&Br(s,s.next)&&(Gs(s),s=s.next),s}function $i(r,t){if(!r)return r;t||(t=r);let e,n=r;do if(e=!1,n.steiner||!Br(n,n.next)&&ge(n.prev,n,n.next)!==0)n=n.next;else{if(Gs(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function zs(r,t,e,n,i,s,a){if(!r)return;!a&&s&&(function(l,c,h,u){let p=l;do p.z===0&&(p.z=Vl(p.x,p.y,c,h,u)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==l);p.prevZ.nextZ=null,p.prevZ=null,(function(d){let g,m=1;do{let v,f=d;d=null;let _=null;for(g=0;f;){g++;let x=f,S=0;for(let E=0;E<m&&(S++,x=x.nextZ,x);E++);let M=m;for(;S>0||M>0&&x;)S!==0&&(M===0||!x||f.z<=x.z)?(v=f,f=f.nextZ,S--):(v=x,x=x.nextZ,M--),_?_.nextZ=v:d=v,v.prevZ=_,_=v;f=x}_.nextZ=null,m*=2}while(g>1)})(p)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?i0(r,n,i,s):n0(r))t.push(l.i,r.i,c.i),Gs(r),r=c.next,o=c.next;else if((r=c)===o){a?a===1?zs(r=r0($i(r),t),t,e,n,i,s,2):a===2&&s0(r,t,e,n,i,s):zs($i(r),t,e,n,i,s,1);break}}}function n0(r){let t=r.prev,e=r,n=r.next;if(ge(t,e,n)>=0)return!1;let i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),p=Math.max(i,s,a),d=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=d&&_s(i,o,s,l,a,c,g.x,g.y)&&ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function i0(r,t,e,n){let i=r.prev,s=r,a=r.next;if(ge(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,p=a.y,d=Math.min(o,l,c),g=Math.min(h,u,p),m=Math.max(o,l,c),v=Math.max(h,u,p),f=Vl(d,g,t,e,n),_=Vl(m,v,t,e,n),x=r.prevZ,S=r.nextZ;for(;x&&x.z>=f&&S&&S.z<=_;){if(x.x>=d&&x.x<=m&&x.y>=g&&x.y<=v&&x!==i&&x!==a&&_s(o,h,l,u,c,p,x.x,x.y)&&ge(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=d&&S.x<=m&&S.y>=g&&S.y<=v&&S!==i&&S!==a&&_s(o,h,l,u,c,p,S.x,S.y)&&ge(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=f;){if(x.x>=d&&x.x<=m&&x.y>=g&&x.y<=v&&x!==i&&x!==a&&_s(o,h,l,u,c,p,x.x,x.y)&&ge(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=_;){if(S.x>=d&&S.x<=m&&S.y>=g&&S.y<=v&&S!==i&&S!==a&&_s(o,h,l,u,c,p,S.x,S.y)&&ge(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function r0(r,t){let e=r;do{let n=e.prev,i=e.next.next;!Br(n,i)&&dd(n,e,e.next,i)&&ks(n,i)&&ks(i,n)&&(t.push(n.i,e.i,i.i),Gs(e),Gs(e.next),e=r=i),e=e.next}while(e!==r);return $i(e)}function s0(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&h0(a,o)){let l=pd(a,o);return a=$i(a,a.next),l=$i(l,l.next),zs(a,t,e,n,i,s,0),void zs(l,t,e,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function a0(r,t){let e=r.x-t.x;return e===0&&(e=r.y-t.y,e===0)&&(e=(r.next.y-r.y)/(r.next.x-r.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function o0(r,t){let e=(function(i,s){let a=s,o=i.x,l=i.y,c,h=-1/0;if(Br(i,a))return a;do{if(Br(i,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let m=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(m<=o&&m>h&&(h=m,c=a.x<a.next.x?a:a.next,m===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,p=c.x,d=c.y,g=1/0;a=c;do{if(o>=a.x&&a.x>=p&&o!==a.x&&ud(l<d?o:h,l,p,d,l<d?h:o,l,a.x,a.y)){let m=Math.abs(l-a.y)/(o-a.x);ks(a,i)&&(m<g||m===g&&(a.x>c.x||a.x===c.x&&l0(c,a)))&&(c=a,g=m)}a=a.next}while(a!==u);return c})(r,t);if(!e)return t;let n=pd(e,r);return $i(n,n.next),$i(e,e.next)}function l0(r,t){return ge(r.prev,r,t.prev)<0&&ge(t.next,r,r.next)<0}function Vl(r,t,e,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-e)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*i|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function c0(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function ud(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function _s(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&ud(r,t,e,n,i,s,a,o)}function h0(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!(function(e,n){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==n.i&&i.next.i!==n.i&&dd(i,i.next,e,n))return!0;i=i.next}while(i!==e);return!1})(r,t)&&(ks(r,t)&&ks(t,r)&&(function(e,n){let i=e,s=!1,a=(e.x+n.x)/2,o=(e.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==e);return s})(r,t)&&(ge(r.prev,r,t.prev)||ge(r,t.prev,t))||Br(r,t)&&ge(r.prev,r,r.next)>0&&ge(t.prev,t,t.next)>0)}function ge(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Br(r,t){return r.x===t.x&&r.y===t.y}function dd(r,t,e,n){let i=Da(ge(r,t,e)),s=Da(ge(r,t,n)),a=Da(ge(e,n,r)),o=Da(ge(e,n,t));return i!==s&&a!==o||!(i!==0||!Ia(r,e,t))||!(s!==0||!Ia(r,n,t))||!(a!==0||!Ia(e,r,n))||!(o!==0||!Ia(e,t,n))}function Ia(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Da(r){return r>0?1:r<0?-1:0}function ks(r,t){return ge(r.prev,r,r.next)<0?ge(r,t,r.next)>=0&&ge(r,r.prev,t)>=0:ge(r,t,r.prev)<0||ge(r,r.next,t)<0}function pd(r,t){let e=Hl(r.i,r.x,r.y),n=Hl(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function mu(r,t,e,n){let i=Hl(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Gs(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Hl(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Wl=class{static triangulate(t,e,n=2){return e0(t,e,n)}},zn=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return .5*n}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];fu(t),gu(n,t);let a=t.length;e.forEach(fu);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,gu(n,e[l]);let o=Wl.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function fu(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function gu(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var zr=class r extends le{constructor(t=new Ki([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++)a(t[o]);function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled===void 0||e.bevelEnabled,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:u0,x,S,M,E,C,L=!1;if(f){x=f.getSpacedPoints(h),L=!0,p=!1;let k=!!f.isCatmullRomCurve3&&f.closed;S=f.computeFrenetFrames(h,k),M=new I,E=new I,C=new I}p||(v=0,d=0,g=0,m=0);let y=o.extractPoints(c),T=y.shape,D=y.holes;if(!zn.isClockWise(T)){T=T.reverse();for(let k=0,b=D.length;k<b;k++){let F=D[k];zn.isClockWise(F)&&(D[k]=F.reverse())}}function N(k){let b=10000000000000001e-36,F=k[0];for(let V=1;V<=k.length;V++){let X=V%k.length,Q=k[X],tt=Q.x-F.x,J=Q.y-F.y,lt=tt*tt+J*J,rt=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(F.x),Math.abs(F.y));lt<=b*rt*rt?(k.splice(X,1),V--):F=Q}}N(T),D.forEach(N);let U=D.length,R=T;for(let k=0;k<U;k++){let b=D[k];T=T.concat(b)}function O(k,b,F){return b||Ct("ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(b,F)}let z=T.length;function j(k,b,F){let V,X,Q,tt=k.x-b.x,J=k.y-b.y,lt=F.x-k.x,rt=F.y-k.y,ht=tt*tt+J*J,ct=tt*rt-J*lt;if(Math.abs(ct)>Number.EPSILON){let mt=Math.sqrt(ht),Nt=Math.sqrt(lt*lt+rt*rt),Xt=b.x-J/mt,ie=b.y+tt/mt,Qt=((F.x-rt/Nt-Xt)*rt-(F.y+lt/Nt-ie)*lt)/(tt*rt-J*lt);V=Xt+tt*Qt-k.x,X=ie+J*Qt-k.y;let xt=V*V+X*X;if(xt<=2)return new st(V,X);Q=Math.sqrt(xt/2)}else{let mt=!1;tt>Number.EPSILON?lt>Number.EPSILON&&(mt=!0):tt<-Number.EPSILON?lt<-Number.EPSILON&&(mt=!0):Math.sign(J)===Math.sign(rt)&&(mt=!0),mt?(V=-J,X=tt,Q=Math.sqrt(ht)):(V=tt,X=J,Q=Math.sqrt(ht/2))}return new st(V/Q,X/Q)}let ot=[];for(let k=0,b=R.length,F=b-1,V=k+1;k<b;k++,F++,V++)F===b&&(F=0),V===b&&(V=0),ot[k]=j(R[k],R[F],R[V]);let ut=[],$,G,q=ot.concat();for(let k=0,b=U;k<b;k++){let F=D[k];$=[];for(let V=0,X=F.length,Q=X-1,tt=V+1;V<X;V++,Q++,tt++)Q===X&&(Q=0),tt===X&&(tt=0),$[V]=j(F[V],F[Q],F[tt]);ut.push($),q=q.concat($)}if(v===0)G=zn.triangulateShape(R,D);else{let k=[],b=[];for(let F=0;F<v;F++){let V=F/v,X=d*Math.cos(V*Math.PI/2),Q=g*Math.sin(V*Math.PI/2)+m;for(let tt=0,J=R.length;tt<J;tt++){let lt=O(R[tt],ot[tt],Q);dt(lt.x,lt.y,-X),V===0&&k.push(lt)}for(let tt=0,J=U;tt<J;tt++){let lt=D[tt];$=ut[tt];let rt=[];for(let ht=0,ct=lt.length;ht<ct;ht++){let mt=O(lt[ht],$[ht],Q);dt(mt.x,mt.y,-X),V===0&&rt.push(mt)}V===0&&b.push(rt)}}G=zn.triangulateShape(k,b)}let Z=G.length,et=g+m;for(let k=0;k<z;k++){let b=p?O(T[k],q[k],et):T[k];L?(E.copy(S.normals[0]).multiplyScalar(b.x),M.copy(S.binormals[0]).multiplyScalar(b.y),C.copy(x[0]).add(E).add(M),dt(C.x,C.y,C.z)):dt(b.x,b.y,0)}for(let k=1;k<=h;k++)for(let b=0;b<z;b++){let F=p?O(T[b],q[b],et):T[b];L?(E.copy(S.normals[k]).multiplyScalar(F.x),M.copy(S.binormals[k]).multiplyScalar(F.y),C.copy(x[k]).add(E).add(M),dt(C.x,C.y,C.z)):dt(F.x,F.y,u/h*k)}for(let k=v-1;k>=0;k--){let b=k/v,F=d*Math.cos(b*Math.PI/2),V=g*Math.sin(b*Math.PI/2)+m;for(let X=0,Q=R.length;X<Q;X++){let tt=O(R[X],ot[X],V);dt(tt.x,tt.y,u+F)}for(let X=0,Q=D.length;X<Q;X++){let tt=D[X];$=ut[X];for(let J=0,lt=tt.length;J<lt;J++){let rt=O(tt[J],$[J],V);L?dt(rt.x,rt.y+x[h-1].y,x[h-1].x+F):dt(rt.x,rt.y,u+F)}}}function it(k,b){let F=k.length;for(;--F>=0;){let V=F,X=F-1;X<0&&(X=k.length-1);for(let Q=0,tt=h+2*v;Q<tt;Q++){let J=z*Q,lt=z*(Q+1);A(b+V+J,b+X+J,b+X+lt,b+V+lt)}}}function dt(k,b,F){l.push(k),l.push(b),l.push(F)}function St(k,b,F){w(k),w(b),w(F);let V=i.length/3,X=_.generateTopUV(n,i,V-3,V-2,V-1);H(X[0]),H(X[1]),H(X[2])}function A(k,b,F,V){w(k),w(b),w(V),w(b),w(F),w(V);let X=i.length/3,Q=_.generateSideWallUV(n,i,X-6,X-3,X-2,X-1);H(Q[0]),H(Q[1]),H(Q[3]),H(Q[1]),H(Q[2]),H(Q[3])}function w(k){i.push(l[3*k+0]),i.push(l[3*k+1]),i.push(l[3*k+2])}function H(k){s.push(k.x),s.push(k.y)}(function(){let k=i.length/3;if(p){let b=0,F=z*b;for(let V=0;V<Z;V++){let X=G[V];St(X[2]+F,X[1]+F,X[0]+F)}b=h+2*v,F=z*b;for(let V=0;V<Z;V++){let X=G[V];St(X[0]+F,X[1]+F,X[2]+F)}}else{for(let b=0;b<Z;b++){let F=G[b];St(F[2],F[1],F[0])}for(let b=0;b<Z;b++){let F=G[b];St(F[0]+z*h,F[1]+z*h,F[2]+z*h)}}n.addGroup(k,i.length/3-k,0)})(),(function(){let k=i.length/3,b=0;it(R,b),b+=R.length;for(let F=0,V=D.length;F<V;F++){let X=D[F];it(X,b),b+=X.length}n.addGroup(k,i.length/3-k,1)})()}this.setAttribute("position",new wt(i,3)),this.setAttribute("uv",new wt(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n,i){if(i.shapes=[],Array.isArray(e))for(let s=0,a=e.length;s<a;s++){let o=e[s];i.shapes.push(o.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ka[i.type]().fromJSON(i)),new r(n,t.options)}},u0={generateTopUV:function(r,t,e,n,i){let s=t[3*e],a=t[3*e+1],o=t[3*n],l=t[3*n+1],c=t[3*i],h=t[3*i+1];return[new st(s,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let a=t[3*e],o=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],u=t[3*n+2],p=t[3*i],d=t[3*i+1],g=t[3*i+2],m=t[3*s],v=t[3*s+1],f=t[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-u),new st(p,1-g),new st(m,1-f)]:[new st(o,1-l),new st(h,1-u),new st(d,1-g),new st(v,1-f)]}},Qa=class r extends Ri{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},kr=class r extends le{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Gt(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,p=new st,d=new I,g=new I,m=new I,v=0,f=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,d.x=1*f,d.y=-v,d.z=0*f,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(m.x,m.y,m.z);break;default:v=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,d.x=1*f,d.y=-v,d.z=0*f,g.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(g)}for(let _=0;_<=e;_++){let x=n+_*h*i,S=Math.sin(x),M=Math.cos(x);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*S,u.y=t[E].y,u.z=t[E].x*M,a.push(u.x,u.y,u.z),p.x=_/e,p.y=E/(t.length-1),o.push(p.x,p.y);let C=l[3*E+0]*S,L=l[3*E+1],y=l[3*E+0]*M;c.push(C,L,y)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let S=x+_*t.length,M=S,E=S+t.length,C=S+t.length+1,L=S+1;s.push(M,E,L),s.push(C,L,E)}this.setIndex(s),this.setAttribute("position",new wt(a,3)),this.setAttribute("uv",new wt(o,2)),this.setAttribute("normal",new wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},to=class r extends Ri{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Vn=class r extends le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,p=e/l,d=[],g=[],m=[],v=[];for(let f=0;f<h;f++){let _=f*p-a;for(let x=0;x<c;x++){let S=x*u-s;g.push(S,-_,0),m.push(0,0,1),v.push(x/o),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){let x=_+c*f,S=_+c*(f+1),M=_+1+c*(f+1),E=_+1+c*f;d.push(x,S,E),d.push(S,M,E)}this.setIndex(d),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(m,3)),this.setAttribute("uv",new wt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},eo=class r extends le{constructor(t=.5,e=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=t,p=(e-t)/(i=Math.max(1,i)),d=new I,g=new st;for(let m=0;m<=i;m++){for(let v=0;v<=n;v++){let f=s+v/n*a;d.x=u*Math.cos(f),d.y=u*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=p}for(let m=0;m<i;m++){let v=m*(n+1);for(let f=0;f<n;f++){let _=f+v,x=_,S=_+n+1,M=_+n+2,E=_+1;o.push(x,S,E),o.push(S,M,E)}}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},no=class r extends le{constructor(t=new Ki([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,p=h.extractPoints(e),d=p.shape,g=p.holes;zn.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,f=g.length;v<f;v++){let _=g[v];zn.isClockWise(_)===!0&&(g[v]=_.reverse())}let m=zn.triangulateShape(d,g);for(let v=0,f=g.length;v<f;v++){let _=g[v];d=d.concat(_)}for(let v=0,f=d.length;v<f;v++){let _=d[v];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let v=0,f=m.length;v<f;v++){let _=m[v],x=_[0]+u,S=_[1]+u,M=_[2]+u;n.push(x,S,M),l+=3}}this.setIndex(n),this.setAttribute("position",new wt(i,3)),this.setAttribute("normal",new wt(s,3)),this.setAttribute("uv",new wt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let a=e[i];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n})(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let a=e[t.shapes[i]];n.push(a)}return new r(n,t.curveSegments)}},Gr=class r extends le{constructor(t=1,e=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,p=new I,d=[],g=[],m=[],v=[];for(let f=0;f<=n;f++){let _=[],x=f/n,S=0;f===0&&a===0?S=.5/e:f===n&&l===Math.PI&&(S=-.5/e);for(let M=0;M<=e;M++){let E=M/e;u.x=-t*Math.cos(i+E*s)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(i+E*s)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),m.push(p.x,p.y,p.z),v.push(E+S,1-x),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){let x=h[f][_+1],S=h[f][_],M=h[f+1][_],E=h[f+1][_+1];(f!==0||a>0)&&d.push(x,S,E),(f!==n-1||l<Math.PI)&&d.push(S,M,E)}this.setIndex(d),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(m,3)),this.setAttribute("uv",new wt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},io=class r extends Ri{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Vr=class r extends le{constructor(t=1,e=.4,n=12,i=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],p=new I,d=new I,g=new I;for(let m=0;m<=n;m++){let v=a+m/n*o;for(let f=0;f<=i;f++){let _=f/i*s;d.x=(t+e*Math.cos(v))*Math.cos(_),d.y=(t+e*Math.cos(v))*Math.sin(_),d.z=e*Math.sin(v),c.push(d.x,d.y,d.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),g.subVectors(d,p).normalize(),h.push(g.x,g.y,g.z),u.push(f/i),u.push(m/n)}}for(let m=1;m<=n;m++)for(let v=1;v<=i;v++){let f=(i+1)*m+v-1,_=(i+1)*(m-1)+v-1,x=(i+1)*(m-1)+v,S=(i+1)*m+v;l.push(f,_,S),l.push(_,x,S)}this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},ro=class r extends le{constructor(t=1,e=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new I,p=new I,d=new I,g=new I,m=new I,v=new I,f=new I;for(let x=0;x<=n;++x){let S=x/n*s*Math.PI*2;_(S,s,a,t,d),_(S+.01,s,a,t,g),v.subVectors(g,d),f.addVectors(g,d),m.crossVectors(v,f),f.crossVectors(m,v),m.normalize(),f.normalize();for(let M=0;M<=i;++M){let E=M/i*Math.PI*2,C=-e*Math.cos(E),L=e*Math.sin(E);u.x=d.x+(C*f.x+L*m.x),u.y=d.y+(C*f.y+L*m.y),u.z=d.z+(C*f.z+L*m.z),l.push(u.x,u.y,u.z),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),h.push(x/n),h.push(M/i)}}for(let x=1;x<=n;x++)for(let S=1;S<=i;S++){let M=(i+1)*(x-1)+(S-1),E=(i+1)*x+(S-1),C=(i+1)*x+S,L=(i+1)*(x-1)+S;o.push(M,E,L),o.push(E,C,L)}function _(x,S,M,E,C){let L=Math.cos(x),y=Math.sin(x),T=M/S*x,D=Math.cos(T);C.x=E*(2+D)*.5*L,C.y=E*(2+D)*y*.5,C.z=E*Math.sin(T)*.5}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Hr=class r extends le{constructor(t=new Fs(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new st,h=new I,u=[],p=[],d=[],g=[];function m(v){h=t.getPointAt(v/e,h);let f=a.normals[v],_=a.binormals[v];for(let x=0;x<=i;x++){let S=x/i*Math.PI*2,M=Math.sin(S),E=-Math.cos(S);l.x=E*f.x+M*_.x,l.y=E*f.y+M*_.y,l.z=E*f.z+M*_.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)m(v);m(s===!1?e:0),(function(){for(let v=0;v<=e;v++)for(let f=0;f<=i;f++)c.x=v/e,c.y=f/i,d.push(c.x,c.y)})(),(function(){for(let v=1;v<=e;v++)for(let f=1;f<=i;f++){let _=(i+1)*(v-1)+(f-1),x=(i+1)*v+(f-1),S=(i+1)*v+f,M=(i+1)*(v-1)+f;g.push(_,x,M),g.push(x,S,M)}})()})(),this.setIndex(g),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(p,3)),this.setAttribute("uv",new wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Ka[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},so=class extends le{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new I,s=new I;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],p=u.start;for(let d=p,g=p+u.count;d<g;d+=3)for(let m=0;m<3;m++){let v=o.getX(d+m),f=o.getX(d+(m+1)%3);i.fromBufferAttribute(a,v),s.fromBufferAttribute(a,f),_u(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),_u(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new wt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function _u(r,t,e){let n=`${r.x},${r.y},${r.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${r.x},${r.y},${r.z}`;return e.has(n)!==!0&&e.has(i)!==!0&&(e.add(n),e.add(i),!0)}var wg=Object.freeze({__proto__:null,BoxGeometry:Pn,CapsuleGeometry:Wa,CircleGeometry:Xa,ConeGeometry:Ur,CylinderGeometry:Ji,DodecahedronGeometry:ja,EdgesGeometry:qa,ExtrudeGeometry:zr,IcosahedronGeometry:Qa,LatheGeometry:kr,OctahedronGeometry:to,PlaneGeometry:Vn,PolyhedronGeometry:Ri,RingGeometry:eo,ShapeGeometry:no,SphereGeometry:Gr,TetrahedronGeometry:io,TorusGeometry:Vr,TorusKnotGeometry:ro,TubeGeometry:Hr,WireframeGeometry:so});function sr(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(r){let t={};for(let e=0;e<r.length;e++){let n=sr(r[e]);for(let i in n)t[i]=n[i]}return t}function Qc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var md={clone:sr,merge:je},un=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=(function(e){let n=[];for(let i=0;i<e.length;i++)n.push(e[i].clone());return n})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ao=class extends un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hn=class extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Vs=class extends hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},oo=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lo=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function La(r,t){return r&&r.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r):r}var Pi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},co=class extends Pi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fl,endingEnd:Fl}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ol:s=t,o=2*e-n;break;case Bl:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ol:a=t,l=2*n-e;break;case Bl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),m=g*g,v=m*g,f=-p*v+2*p*m-p*g,_=(1+p)*v+(-1.5-2*p)*m+(-.5+p)*g+1,x=(-1-d)*v+(1.5+d)*m+.5*g,S=d*v-d*m;for(let M=0;M!==o;++M)s[M]=f*a[h+M]+_*a[c+M]+x*a[l+M]+S*a[u+M];return s}},ho=class extends Pi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*u+a[l+p]*h;return s}},uo=class extends Pi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},po=class extends Pi{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,p=h.outTangents;if(!u||!p){let m=(n-e)/(i-e),v=1-m;for(let f=0;f!==o;++f)s[f]=a[c+f]*v+a[l+f]*m;return s}let d=2*o,g=t-1;for(let m=0;m!==o;++m){let v=a[c+m],f=a[l+m],_=g*d+2*m,x=p[_],S=p[_+1],M=t*d+2*m,E=u[M],C=u[M+1],L,y,T,D,N,U=(n-e)/(i-e);for(let R=0;R<8;R++){L=U*U,y=L*U,T=1-U,D=T*T,N=D*T;let O=N*e+3*D*U*x+3*T*L*E+y*i-n;if(Math.abs(O)<1e-10)break;let z=3*D*(x-e)+6*T*U*(E-x)+3*L*(i-E);if(Math.abs(z)<1e-10)break;U-=O/z,U=Math.max(0,Math.min(1,U))}s[m]=N*v+3*D*U*S+3*T*L*C+y*f}return s}},ln=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=La(e,this.TimeBufferType),this.values=La(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:La(t.times,Array),values:La(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new po(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case Ms:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Fa:e=this.InterpolantFactoryMethodSmooth;break;case Ul:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Rt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return Ul}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ct("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Up(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fa,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o];if(c!==t[o+1]&&(o!==1||c!==t[0]))if(i)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let d=0;d!==n;++d){let g=e[h+d];if(g!==e[u+d]||g!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[h+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};ln.prototype.ValueTypeName="",ln.prototype.TimeBufferType=Float32Array,ln.prototype.ValueBufferType=Float32Array,ln.prototype.DefaultInterpolation=Ba;var bi=class extends ln{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="bool",bi.prototype.ValueBufferType=Array,bi.prototype.DefaultInterpolation=Ms,bi.prototype.InterpolantFactoryMethodLinear=void 0,bi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}};mo.prototype.ValueTypeName="color";var fo=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}};fo.prototype.ValueTypeName="number";var go=class extends Pi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Qe.slerpFlat(s,0,a,c-o,a,c,l);return s}},Hs=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}};Hs.prototype.ValueTypeName="quaternion",Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends ln{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="string",Ei.prototype.ValueBufferType=Array,Ei.prototype.DefaultInterpolation=Ms,Ei.prototype.InterpolantFactoryMethodLinear=void 0,Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}};_o.prototype.ValueTypeName="vector";var vo=class{constructor(t,e,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fd=new vo,yo=class{constructor(t){this.manager=t!==void 0?t:fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ws=class extends Wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ll=new Vt,vu=new I,yu=new I,xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(vu),yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yu),e.updateMatrixWorld(),Ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Cr||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Na=new I,Ua=new Qe,Bn=new I,Xr=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Na,Ua,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,Bn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Na,Ua,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Si=new I,xu=new st,Mu=new st,ze=class extends Xr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*Pr*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*wr*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*Pr*Math.atan(Math.tan(.5*wr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,xu,Mu),e.subVectors(Mu,xu)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*wr*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xl=class extends xo{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0}},Xs=class extends Wr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xl}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},jr=class extends Xr{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jl=class extends xo{constructor(){super(new jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new jl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ag=new Vt,Cg=new Vt,Rg=new Vt;var Er=-90,Mo=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ze(Er,1,t,e);i.layers=this.layers,this.add(i);let s=new ze(Er,1,t,e);s.layers=this.layers,this.add(s);let a=new ze(Er,1,t,e);a.layers=this.layers,this.add(a);let o=new ze(Er,1,t,e);o.layers=this.layers,this.add(o);let l=new ze(Er,1,t,e);l.layers=this.layers,this.add(l);let c=new ze(Er,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==Cr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(n,0,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},So=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Pg=new I,Ig=new Qe,Dg=new I,Lg=new I,Ng=new I;var Ug=new I,Fg=new Qe,Og=new I,Bg=new I;var th="\\[\\]\\.:\\/",d0=new RegExp("["+th+"]","g"),Nl="[^"+th+"]",p0="[^"+th.replace("\\.","")+"]",m0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Nl)+/(WCOD+)?/.source.replace("WCOD",p0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl)+"$"),f0=["material","materials","bones","map"],ue=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(t){let e=m0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);f0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void Rt("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let a=t[i];if(a===void 0)return void Ct("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+i+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry)return void Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=class{constructor(r,t,e){let n=e||ue.parseTrackName(t);this._targetGroup=r,this._bindings=r.subscribe_(t,n)}getValue(r,t){this.bind();let e=this._targetGroup.nCachedObjects_,n=this._bindings[e];n!==void 0&&n.getValue(r,t)}setValue(r,t){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].setValue(r,t)}bind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].bind()}unbind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].unbind()}},ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray],ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zg=new Float32Array(1);var Su=new Vt,js=class{constructor(t,e,n=0,i=1/0){this.ray=new Gn(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ct("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Su.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Su),this}intersectObject(t,e=!0,n=[]){return ql(t,this,n,e),n.sort(bu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)ql(t[i],this,n,e);return n.sort(bu),n}};function bu(r,t){return r.distance-t.distance}function ql(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)ql(s[a],t,e,!0)}}var qr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Gt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Gt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var kg=new st;var Gg=new I,Vg=new I,Hg=new I,Wg=new I,Xg=new I,jg=new I,qg=new I;var Yg=new I;var Zg=new I,Jg=new Vt,Kg=new Vt;var $g=new I,Qg=new Pt,t1=new Pt;var e1=new I,n1=new I,i1=new I;var r1=new I,s1=new Xr;var a1=new Ae;var o1=new I;var qs=class extends kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){t!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=t):Rt("Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function eh(r,t,e,n){let i=(function(s){switch(s){case dn:case dc:return{byteLength:1,components:1};case $r:case pc:case Xn:return{byteLength:2,components:1};case Ro:case Po:return{byteLength:2,components:4};case di:case Co:case Mn:return{byteLength:4,components:1};case mc:case fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(e){case 1021:return r*t;case Io:case Do:return r*t/i.components*i.byteLength;case 1030:case 1031:return r*t*2/i.components*i.byteLength;case 1022:return r*t*3/i.components*i.byteLength;case Dn:case 1033:return r*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}})),typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Bd(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function v0(r){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(r.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let i=t.get(e);if(i===void 0)t.set(e,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(e,n));else if(i.version<e.version){if(i.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<c.length;u++){let p=c[h],d=c[u];d.start<=p.start+p.count+1?p.count=Math.max(p.count,d.start+d.count-p.start):(++h,c[h]=d)}c.length=h+1;for(let u=0,p=c.length;u<p;u++){let d=c[u];r.bufferSubData(o,d.start*l.BYTES_PER_ELEMENT,l,d.start,d.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,e,n),i.version=e.version}}}}var Wt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ft={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},qn={basic:{uniforms:je([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:je([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:je([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:je([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:je([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:je([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:je([ft.points,ft.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:je([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:je([ft.common,ft.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:je([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:je([ft.sprite,ft.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:je([ft.common,ft.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:je([ft.lights,ft.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};qn.physical={uniforms:je([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var zo={r:0,b:0,g:0},ar=new yn,y0=new Vt;function x0(r,t,e,n,i,s){let a=new Pt(0),o,l,c=i===!0?0:1,h=null,u=0,p=null;function d(m){let v=m.isScene===!0?m.background:null;if(v&&v.isTexture){let f=m.backgroundBlurriness>0;v=t.get(v,f)}return v}function g(m,v){m.getRGB(zo,Qc(r)),e.buffers.color.setClear(zo.r,zo.g,zo.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(m,v=1){a.set(m),c=v,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(a,c)},render:function(m){let v=!1,f=d(m);f===null?g(a,c):f&&f.isColor&&(g(f,1),v=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,v){let f=d(v);f&&(f.isCubeTexture||f.mapping===Ks)?(l===void 0&&(l=new ae(new Pn(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:sr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,x,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),ar.copy(v.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,f.isCubeTexture&&f.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),l.material.uniforms.envMap.value=f,l.material.uniforms.flipEnvMap.value=f.isCubeTexture&&f.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(y0.makeRotationFromEuler(ar)),l.material.toneMapped=ee.getTransfer(f.colorSpace)!==re,h===f&&u===f.version&&p===r.toneMapping||(l.material.needsUpdate=!0,h=f,u=f.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new ae(new Vn(2,2),new un({name:"BackgroundMaterial",uniforms:sr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=ee.getTransfer(f.colorSpace)!==re,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),h===f&&u===f.version&&p===r.toneMapping||(o.material.needsUpdate=!0,h=f,u=f.version,p=r.toneMapping),o.layers.enableAll(),m.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function M0(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(f){return r.bindVertexArray(f)}function l(f){return r.deleteVertexArray(f)}function c(f){let _=[],x=[],S=[];for(let M=0;M<e;M++)_[M]=0,x[M]=0,S[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:S,object:f,attributes:{},index:null}}function h(){let f=s.newAttributes;for(let _=0,x=f.length;_<x;_++)f[_]=0}function u(f){p(f,0)}function p(f,_){let x=s.newAttributes,S=s.enabledAttributes,M=s.attributeDivisors;x[f]=1,S[f]===0&&(r.enableVertexAttribArray(f),S[f]=1),M[f]!==_&&(r.vertexAttribDivisor(f,_),M[f]=_)}function d(){let f=s.newAttributes,_=s.enabledAttributes;for(let x=0,S=_.length;x<S;x++)_[x]!==f[x]&&(r.disableVertexAttribArray(x),_[x]=0)}function g(f,_,x,S,M,E,C){C===!0?r.vertexAttribIPointer(f,_,x,M,E):r.vertexAttribPointer(f,_,x,S,M,E)}function m(){v(),a=!0,s!==i&&(s=i,o(s.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(f,_,x,S,M){let E=!1,C=(function(L,y,T,D){let N=D.wireframe===!0,U=n[y.id];U===void 0&&(U={},n[y.id]=U);let R=L.isInstancedMesh===!0?L.id:0,O=U[R];O===void 0&&(O={},U[R]=O);let z=O[T.id];z===void 0&&(z={},O[T.id]=z);let j=z[N];return j===void 0&&(j=c(r.createVertexArray()),z[N]=j),j})(f,S,x,_);s!==C&&(s=C,o(s.object)),E=(function(L,y,T,D){let N=s.attributes,U=y.attributes,R=0,O=T.getAttributes();for(let z in O)if(O[z].location>=0){let j=N[z],ot=U[z];if(ot===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(ot=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(ot=L.instanceColor)),j===void 0||j.attribute!==ot||ot&&j.data!==ot.data)return!0;R++}return s.attributesNum!==R||s.index!==D})(f,S,x,M),E&&(function(L,y,T,D){let N={},U=y.attributes,R=0,O=T.getAttributes();for(let z in O)if(O[z].location>=0){let j=U[z];j===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));let ot={};ot.attribute=j,j&&j.data&&(ot.data=j.data),N[z]=ot,R++}s.attributes=N,s.attributesNum=R,s.index=D})(f,S,x,M),M!==null&&t.update(M,r.ELEMENT_ARRAY_BUFFER),(E||a)&&(a=!1,(function(L,y,T,D){h();let N=D.attributes,U=T.getAttributes(),R=y.defaultAttributeValues;for(let O in U){let z=U[O];if(z.location>=0){let j=N[O];if(j===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let ot=j.normalized,ut=j.itemSize,$=t.get(j);if($===void 0)continue;let G=$.buffer,q=$.type,Z=$.bytesPerElement,et=q===r.INT||q===r.UNSIGNED_INT||j.gpuType===Co;if(j.isInterleavedBufferAttribute){let it=j.data,dt=it.stride,St=j.offset;if(it.isInstancedInterleavedBuffer){for(let A=0;A<z.locationSize;A++)p(z.location+A,it.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let A=0;A<z.locationSize;A++)u(z.location+A);r.bindBuffer(r.ARRAY_BUFFER,G);for(let A=0;A<z.locationSize;A++)g(z.location+A,ut/z.locationSize,q,ot,dt*Z,(St+ut/z.locationSize*A)*Z,et)}else{if(j.isInstancedBufferAttribute){for(let it=0;it<z.locationSize;it++)p(z.location+it,j.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let it=0;it<z.locationSize;it++)u(z.location+it);r.bindBuffer(r.ARRAY_BUFFER,G);for(let it=0;it<z.locationSize;it++)g(z.location+it,ut/z.locationSize,q,ot,ut*Z,ut/z.locationSize*it*Z,et)}}else if(R!==void 0){let ot=R[O];if(ot!==void 0)switch(ot.length){case 2:r.vertexAttrib2fv(z.location,ot);break;case 3:r.vertexAttrib3fv(z.location,ot);break;case 4:r.vertexAttrib4fv(z.location,ot);break;default:r.vertexAttrib1fv(z.location,ot)}}}}d()})(f,_,x,S),M!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(M).buffer))},reset:m,resetDefaultState:v,dispose:function(){m();for(let f in n){let _=n[f];for(let x in _){let S=_[x];for(let M in S){let E=S[M];for(let C in E)l(E[C].object),delete E[C];delete S[M]}}delete n[f]}},releaseStatesOfGeometry:function(f){if(n[f.id]===void 0)return;let _=n[f.id];for(let x in _){let S=_[x];for(let M in S){let E=S[M];for(let C in E)l(E[C].object),delete E[C];delete S[M]}}delete n[f.id]},releaseStatesOfObject:function(f){for(let _ in n){let x=n[_],S=f.isInstancedMesh===!0?f.id:0,M=x[S];if(M!==void 0){for(let E in M){let C=M[E];for(let L in C)l(C[L].object),delete C[L];delete M[E]}delete x[S],Object.keys(x).length===0&&delete n[_]}}},releaseStatesOfProgram:function(f){for(let _ in n){let x=n[_];for(let S in x){let M=x[S];if(M[f.id]===void 0)continue;let E=M[f.id];for(let C in E)l(E[C].object),delete E[C];delete M[f.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:d}}function S0(r,t,e){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),e.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),e.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];e.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];e.update(h,n,1)}}}function b0(r,t,e,n){let i;function s(l){if(l==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);return o!==a&&(Rt("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o),{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let l=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(l){return l===Dn||n.convert(l)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(l){let c=l===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(l!==dn&&n.convert(l)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&l!==Mn&&!c)},precision:a,logarithmicDepthBuffer:e.logarithmicDepthBuffer===!0,reversedDepthBuffer:e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),maxTextures:r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:r.getParameter(r.MAX_SAMPLES),samples:r.getParameter(r.SAMPLES)}}function E0(r){let t=this,e=null,n=0,i=!1,s=!1,a=new _n,o=new zt,l={value:null,needsUpdate:!1};function c(h,u,p,d){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,d!==!0||m===null){let v=p+4*g,f=u.matrixWorldInverse;o.getNormalMatrix(f),(m===null||m.length<v)&&(m=new Float32Array(v));for(let _=0,x=p;_!==g;++_,x+=4)a.copy(h[_]).applyMatrix4(f,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||i;return i=u,n=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,p){let d=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,v=r.get(h);if(!i||d===null||d.length===0||s&&!m)s?c(null):(function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0})();else{let f=s?0:n,_=4*f,x=v.clippingState||null;l.value=x,x=c(d,u,_,p);for(let S=0;S!==_;++S)x[S]=e[S];v.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=f}}}var gd=[.125,.215,.35,.446,.526,.582],Qs=20,ta=new jr,_d=new Pt,nh=null,ih=0,rh=0,sh=!1,T0=new I,is=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:a=256,position:o=T0}=s;nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(nh,ih,rh),this._renderer.xr.enabled=sh,t.scissorTest=!1,es(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Kr||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:Xn,format:Dn,colorSpace:qi,depthBuffer:!1},i=vd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vd(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+gd.length;for(let p=0;p<u;p++){let d=Math.pow(2,h);o.push(d);let g=1/d;p>a-4?g=gd[p-a+4-1]:p===0&&(g=0),l.push(g);let m=1/(d-2),v=-m,f=1+m,_=[v,v,f,v,f,f,v,v,f,f,v,f],x=6,S=6,M=3,E=2,C=1,L=new Float32Array(M*S*x),y=new Float32Array(E*S*x),T=new Float32Array(C*S*x);for(let N=0;N<x;N++){let U=N%3*2/3-1,R=N>2?0:-1,O=[U,R,0,U+2/3,R,0,U+2/3,R+1,0,U,R,0,U+2/3,R+1,0,U,R+1,0];L.set(O,M*S*N),y.set(_,E*S*N);let z=[N,N,N,N,N,N];T.set(z,C*S*N)}let D=new le;D.setAttribute("position",new nn(L,M)),D.setAttribute("uv",new nn(y,E)),D.setAttribute("faceIndex",new nn(T,C)),c.push(new ae(D,null)),h>4&&h--}return{lodMeshes:c,sizeLods:o,sigmas:l}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Qs),h=new I(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Go(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})})(s,t,e),this._ggxMaterial=(function(a,o,l){return new un({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Go(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})})(s,t,e)}return i}_compileMaterial(t){let e=new ae(new le,t);this._renderer.compile(e,ta)}_sceneToCubeUV(t,e,n,i,s){let a=new ze(90,1,e,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(_d),c.toneMapping=In,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ae(new Pn,new Zi({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1})));let p=this._backgroundBox,d=p.material,g=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,g=!0):(d.color.copy(_d),g=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[v],s.y,s.z)):f===1?(a.up.set(0,0,o[v]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[v],s.z)):(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[v]));let _=this._cubeSize;es(i,f*_,v>2?_:0,_,_),c.setRenderTarget(i),g&&c.render(p,a),c.render(t,a)}c.toneMapping=u,c.autoClear=h,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Kr||t.mapping===tr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yd());let s=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=t;let o=this._cubeSize;es(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,ta)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h)*(0+1.25*c),{_lodMax:p}=this,d=this._sizeLods[n],g=3*d*(n>p-4?n-p+4:0),m=4*(this._cubeSize-d);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=p-e,es(s,g,m,3*d,2*d),i.setRenderTarget(s),i.render(o,ta),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=p-n,es(t,g,m,3*d,2*d),i.setRenderTarget(t),i.render(o,ta)}_blur(t,e,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ct("blur direction must be either latitudinal or longitudinal!");let h=this._lodMeshes[i];h.material=c;let u=c.uniforms,p=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,g=s/d,m=isFinite(s)?1+Math.floor(3*g):Qs;m>Qs&&Rt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);let v=[],f=0;for(let S=0;S<Qs;++S){let M=S/g,E=Math.exp(-M*M/2);v.push(E),S===0?f+=E:S<m&&(f+=2*E)}for(let S=0;S<v.length;S++)v[S]=v[S]/f;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=d,u.mipInt.value=_-n;let x=this._sizeLods[i];es(e,3*x*(i>_-4?i-_+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(e),l.render(h,ta)}};function vd(r,t,e){let n=new cn(r,t,e);return n.texture.mapping=Ks,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function es(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function yd(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Go(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function xd(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Go(){return`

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
	`}var Vo=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Is(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Pn(5,5,5),s=new un({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Wn});s.uniforms.tEquirect.value=e;let a=new ae(i,s),o=e.minFilter;return e.minFilter===er&&(e.minFilter=We),new Mo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}};function w0(r){let t=new WeakMap,e=new WeakMap,n=null;function i(o,l){return l===To?o.mapping=Kr:l===wo&&(o.mapping=tr),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture){let h=c.mapping,u=h===To||h===wo,p=h===Kr||h===tr;if(u||p){let d=e.get(c),g=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return n===null&&(n=new is(r)),d=u?n.fromEquirectangular(c,d):n.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,e.set(c,d),d.texture;if(d!==void 0)return d.texture;{let m=c.image;return u&&m&&m.height>0||p&&m&&(function(v){let f=0,_=6;for(let x=0;x<_;x++)v[x]!==void 0&&f++;return f===_})(m)?(n===null&&(n=new is(r)),d=u?n.fromEquirectangular(c):n.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,e.set(c,d),c.addEventListener("dispose",a),d.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===To||h===wo){if(t.has(c))return i(t.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let p=new Vo(u.height);return p.fromEquirectangularTexture(r,c),t.set(c,p),c.addEventListener("dispose",s),i(p.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function A0(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Es("WebGLRenderer: "+n+" extension not supported."),i}}}function C0(r,t,e,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let u in c.attributes)t.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(t.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,p=0;if(u===void 0)return;if(h!==null){let m=h.array;p=h.version;for(let v=0,f=m.length;v<f;v+=3){let _=m[v+0],x=m[v+1],S=m[v+2];c.push(_,x,x,S,S,_)}}else{let m=u.array;p=u.version;for(let v=0,f=m.length/3-1;v<f;v+=3){let _=v+0,x=v+1,S=v+2;c.push(_,x,x,S,S,_)}}let d=new(u.count>=65535?As:ws)(c,1);d.version=p;let g=s.get(l);g&&t.remove(g),s.set(l,d)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,e.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)t.update(c[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function R0(r,t,e){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),e.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),e.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];e.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<o.length;p++)a(o[p]/s,l[p],h[p]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let p=0;for(let d=0;d<c;d++)p+=l[d]*h[d];e.update(p,n,1)}}}function P0(r){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,i){switch(t.calls++,n){case r.TRIANGLES:t.triangles+=i*(e/3);break;case r.LINES:t.lines+=i*(e/2);break;case r.LINE_STRIP:t.lines+=i*(e-1);break;case r.LINE_LOOP:t.lines+=i*e;break;case r.POINTS:t.points+=i*e;break;default:Ct("WebGLInfo: Unknown draw mode:",n)}}}}function I0(r,t,e){let n=new WeakMap,i=new de;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let L=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],f=a.morphAttributes.color||[],_=0;p===!0&&(_=1),d===!0&&(_=2),g===!0&&(_=3);let x=a.attributes.position.count*_,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let M=new Float32Array(x*S*4*h),E=new Ts(M,x,S,h);E.type=Mn,E.needsUpdate=!0;let C=4*_;for(let y=0;y<h;y++){let T=m[y],D=v[y],N=f[y],U=x*S*4*y;for(let R=0;R<T.count;R++){let O=R*C;p===!0&&(i.fromBufferAttribute(T,R),M[U+O+0]=i.x,M[U+O+1]=i.y,M[U+O+2]=i.z,M[U+O+3]=0),d===!0&&(i.fromBufferAttribute(D,R),M[U+O+4]=i.x,M[U+O+5]=i.y,M[U+O+6]=i.z,M[U+O+7]=0),g===!0&&(i.fromBufferAttribute(N,R),M[U+O+8]=i.x,M[U+O+9]=i.y,M[U+O+10]=i.z,M[U+O+11]=N.itemSize===4?i.w:1)}}u={count:h,texture:E,size:new st(x,S)},n.set(a,u),a.addEventListener("dispose",L)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let d=a.morphTargetsRelative?1:1-p;o.getUniforms().setValue(r,"morphTargetBaseInfluence",d),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function D0(r,t,e,n,i){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:function(o){let l=i.render.frame,c=o.geometry,h=t.get(o,c);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(e.update(o.instanceMatrix,r.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,r.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h},dispose:function(){s=new WeakMap}}}var L0={[sc]:"LINEAR_TONE_MAPPING",[ac]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[Js]:"ACES_FILMIC_TONE_MAPPING",[cc]:"AGX_TONE_MAPPING",[hc]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function N0(r,t,e,n,i){let s=new cn(t,e,{type:r,depthBuffer:n,stencilBuffer:i}),a=new cn(t,e,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),o=new le;o.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new wt([0,2,0,0,2,0],2));let l=new ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new ae(o,l),h=new jr(-1,1,1,-1,0,1),u,p=null,d=null,g=!1,m=null,v=[],f=!1;this.setSize=function(_,x){s.setSize(_,x),a.setSize(_,x);for(let S=0;S<v.length;S++){let M=v[S];M.setSize&&M.setSize(_,x)}},this.setEffects=function(_){v=_,f=v.length>0&&v[0].isRenderPass===!0;let x=s.width,S=s.height;for(let M=0;M<v.length;M++){let E=v[M];E.setSize&&E.setSize(x,S)}},this.begin=function(_,x){if(g||_.toneMapping===In&&v.length===0)return!1;if(m=x,x!==null){let S=x.width,M=x.height;s.width===S&&s.height===M||this.setSize(S,M)}return f===!1&&_.setRenderTarget(s),u=_.toneMapping,_.toneMapping=In,!0},this.hasRenderPass=function(){return f},this.end=function(_,x){_.toneMapping=u,g=!0;let S=s,M=a;for(let E=0;E<v.length;E++){let C=v[E];if(C.enabled!==!1&&(C.render(_,M,S,x),C.needsSwap!==!1)){let L=S;S=M,M=L}}if(p!==_.outputColorSpace||d!==_.toneMapping){p=_.outputColorSpace,d=_.toneMapping,l.defines={},ee.getTransfer(p)===re&&(l.defines.SRGB_TRANSFER="");let E=L0[d];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(m),_.render(c,h),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var zd=new $e,lh=new Ci(1,1),kd=new Ts,Gd=new Ga,Vd=new Is,Md=[],Sd=[],bd=new Float32Array(16),Ed=new Float32Array(9),Td=new Float32Array(4);function rs(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Md[i];if(s===void 0&&(s=new Float32Array(i),Md[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ce(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Re(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Wo(r,t){let e=Sd[t];e===void 0&&(e=new Int32Array(t),Sd[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function U0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function F0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2fv(this.addr,t),Re(e,t)}}function O0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;r.uniform3fv(this.addr,t),Re(e,t)}}function B0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4fv(this.addr,t),Re(e,t)}}function z0(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Td.set(n),r.uniformMatrix2fv(this.addr,!1,Td),Re(e,n)}}function k0(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Ed.set(n),r.uniformMatrix3fv(this.addr,!1,Ed),Re(e,n)}}function G0(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;bd.set(n),r.uniformMatrix4fv(this.addr,!1,bd),Re(e,n)}}function V0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function H0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2iv(this.addr,t),Re(e,t)}}function W0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;r.uniform3iv(this.addr,t),Re(e,t)}}function X0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4iv(this.addr,t),Re(e,t)}}function j0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function q0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2uiv(this.addr,t),Re(e,t)}}function Y0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;r.uniform3uiv(this.addr,t),Re(e,t)}}function Z0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4uiv(this.addr,t),Re(e,t)}}function J0(r,t,e){let n=this.cache,i=e.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(lh.compareFunction=e.isReversedDepthBuffer()?Bo:Oo,s=lh):s=zd,e.setTexture2D(t||s,i)}function K0(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Gd,i)}function $0(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Vd,i)}function Q0(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||kd,i)}function tm(r,t){r.uniform1fv(this.addr,t)}function em(r,t){let e=rs(t,this.size,2);r.uniform2fv(this.addr,e)}function nm(r,t){let e=rs(t,this.size,3);r.uniform3fv(this.addr,e)}function im(r,t){let e=rs(t,this.size,4);r.uniform4fv(this.addr,e)}function rm(r,t){let e=rs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function sm(r,t){let e=rs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function am(r,t){let e=rs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function om(r,t){r.uniform1iv(this.addr,t)}function lm(r,t){r.uniform2iv(this.addr,t)}function cm(r,t){r.uniform3iv(this.addr,t)}function hm(r,t){r.uniform4iv(this.addr,t)}function um(r,t){r.uniform1uiv(this.addr,t)}function dm(r,t){r.uniform2uiv(this.addr,t)}function pm(r,t){r.uniform3uiv(this.addr,t)}function mm(r,t){r.uniform4uiv(this.addr,t)}function fm(r,t,e){let n=this.cache,i=t.length,s=Wo(e,i),a;Ce(n,s)||(r.uniform1iv(this.addr,s),Re(n,s)),a=this.type===r.SAMPLER_2D_SHADOW?lh:zd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function gm(r,t,e){let n=this.cache,i=t.length,s=Wo(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Gd,s[a])}function _m(r,t,e){let n=this.cache,i=t.length,s=Wo(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Vd,s[a])}function vm(r,t,e){let n=this.cache,i=t.length,s=Wo(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||kd,s[a])}var ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=(function(i){switch(i){case 5126:return U0;case 35664:return F0;case 35665:return O0;case 35666:return B0;case 35674:return z0;case 35675:return k0;case 35676:return G0;case 5124:case 35670:return V0;case 35667:case 35671:return H0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return j0;case 36294:return q0;case 36295:return Y0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return Q0}})(e.type)}},hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(i){switch(i){case 5126:return tm;case 35664:return em;case 35665:return nm;case 35666:return im;case 35674:return rm;case 35675:return sm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return dm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return vm}})(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(t,e[o.id],n)}}},ah=/(\w+)(\])?(\[|\.)?/g;function wd(r,t){r.seq.push(t),r.map[t.id]=t}function ym(r,t,e){let n=r.name,i=n.length;for(ah.lastIndex=0;;){let s=ah.exec(n),a=ah.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){wd(e,c===void 0?new ch(o,r,t):new hh(o,r,t));break}{let h=e.map[o];h===void 0&&(h=new uh(o),wd(e,h)),e=h}}}var ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a);ym(o,t.getUniformLocation(e,o.name),this)}let i=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Ad(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var xm=0,Cd=new zt;function Rd(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=(r.getShaderInfoLog(t)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),p=Math.min(l+6,c.length);for(let d=u;d<p;d++){let g=d+1;h.push(`${g===l?">":" "} ${g}: ${c[d]}`)}return h.join(`
`)})(r.getShaderSource(t),a)}return i}function Mm(r,t){let e=(function(n){ee._getMatrix(Cd,ee.workingColorSpace,n);let i=`mat3( ${Cd.elements.map(s=>s.toFixed(4))} )`;switch(ee.getTransfer(n)){case Ss:return[i,"LinearTransferOETF"];case re:return[i,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Sm={[sc]:"Linear",[ac]:"Reinhard",[oc]:"Cineon",[Js]:"ACESFilmic",[cc]:"AgX",[hc]:"Neutral",[lc]:"Custom"};function bm(r,t){let e=Sm[t];return e===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ko=new I;function Em(){return ee.getLuminanceCoefficients(ko),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ko.x.toFixed(4)}, ${ko.y.toFixed(4)}, ${ko.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ea(r){return r!==""}function Pd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Id(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(r){return r.replace(Tm,Am)}var wm=new Map;function Am(r,t){let e=Wt[t];if(e===void 0){let n=wm.get(t);if(n===void 0)throw new Error("Can not resolve #include <"+t+">");e=Wt[n],Rt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n)}return dh(e)}var Cm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(r){return r.replace(Cm,Rm)}function Rm(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ld(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var Pm={[Ys]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"},Im={[Kr]:"ENVMAP_TYPE_CUBE",[tr]:"ENVMAP_TYPE_CUBE",[Ks]:"ENVMAP_TYPE_CUBE_UV"},Dm={[tr]:"ENVMAP_MODE_REFRACTION"},Lm={[ju]:"ENVMAP_BLENDING_MULTIPLY",[qu]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function Nm(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=(function(D){return Pm[D.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(e),c=(function(D){return D.envMap===!1?"ENVMAP_TYPE_CUBE":Im[D.envMapMode]||"ENVMAP_TYPE_CUBE"})(e),h=(function(D){return D.envMap===!1?"ENVMAP_MODE_REFLECTION":Dm[D.envMapMode]||"ENVMAP_MODE_REFLECTION"})(e),u=(function(D){return D.envMap===!1?"ENVMAP_BLENDING_NONE":Lm[D.combine]||"ENVMAP_BLENDING_NONE"})(e),p=(function(D){let N=D.envMapCubeUVHeight;if(N===null)return null;let U=Math.log2(N)-2,R=1/N;return{texelWidth:1/(3*Math.max(Math.pow(2,U),112)),texelHeight:R,maxMip:U}})(e),d=(function(D){return[D.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",D.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)})(e),g=(function(D){let N=[];for(let U in D){let R=D[U];R!==!1&&N.push("#define "+U+" "+R)}return N.join(`
`)})(s),m=i.createProgram(),v,f,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ea).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ea).join(`
`),f.length>0&&(f+=`
`)):(v=[Ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),f=[Ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?Wt.tonemapping_pars_fragment:"",e.toneMapping!==In?bm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Mm("linearToOutputTexel",e.outputColorSpace),Em(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ea).join(`
`)),a=dh(a),a=Pd(a,e),a=Id(a,e),o=dh(o),o=Pd(o,e),o=Id(o,e),a=Dd(a),o=Dd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=_+v+a,S=_+f+o,M=Ad(i,i.VERTEX_SHADER,x),E=Ad(i,i.FRAGMENT_SHADER,S);function C(D){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(m)||"",U=i.getShaderInfoLog(M)||"",R=i.getShaderInfoLog(E)||"",O=N.trim(),z=U.trim(),j=R.trim(),ot=!0,ut=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(ot=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,M,E);else{let $=Rd(i,M,"vertex"),G=Rd(i,E,"fragment");Ct("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+$+`
`+G)}else O!==""?Rt("WebGLProgram: Program Info Log:",O):z!==""&&j!==""||(ut=!1);ut&&(D.diagnostics={runnable:ot,programLog:O,vertexShader:{log:z,prefix:v},fragmentShader:{log:j,prefix:f}})}i.deleteShader(M),i.deleteShader(E),L=new ns(i,m),y=(function(N,U){let R={},O=N.getProgramParameter(U,N.ACTIVE_ATTRIBUTES);for(let z=0;z<O;z++){let j=N.getActiveAttrib(U,z),ot=j.name,ut=1;j.type===N.FLOAT_MAT2&&(ut=2),j.type===N.FLOAT_MAT3&&(ut=3),j.type===N.FLOAT_MAT4&&(ut=4),R[ot]={type:j.type,location:N.getAttribLocation(U,ot),locationSize:ut}}return R})(i,m)}let L,y;i.attachShader(m,M),i.attachShader(m,E),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),this.getUniforms=function(){return L===void 0&&C(this),L},this.getAttributes=function(){return y===void 0&&C(this),y};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,37297)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}var Um=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mh(t),e.set(t,n)),n}},mh=class{constructor(t){this.id=Um++,this.code=t,this.usedTimes=0}};function Fm(r,t,e,n,i,s){let a=new Dr,o=new ph,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,f,_,x){let S=_.fog,M=x.geometry,E=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?_.environment:null,C=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,L=t.get(m.envMap||E,C),y=L&&L.mapping===Ks?L.image.height:null,T=d[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&Rt("WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let D=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,N=D!==void 0?D.length:0,U,R,O,z,j=0;if(M.morphAttributes.position!==void 0&&(j=1),M.morphAttributes.normal!==void 0&&(j=2),M.morphAttributes.color!==void 0&&(j=3),T){let ve=qn[T];U=ve.vertexShader,R=ve.fragmentShader}else U=m.vertexShader,R=m.fragmentShader,o.update(m),O=o.getVertexShaderID(m),z=o.getFragmentShaderID(m);let ot=r.getRenderTarget(),ut=r.state.buffers.depth.getReversed(),$=x.isInstancedMesh===!0,G=x.isBatchedMesh===!0,q=!!m.map,Z=!!m.matcap,et=!!L,it=!!m.aoMap,dt=!!m.lightMap,St=!!m.bumpMap,A=!!m.normalMap,w=!!m.displacementMap,H=!!m.emissiveMap,k=!!m.metalnessMap,b=!!m.roughnessMap,F=m.anisotropy>0,V=m.clearcoat>0,X=m.dispersion>0,Q=m.iridescence>0,tt=m.sheen>0,J=m.transmission>0,lt=F&&!!m.anisotropyMap,rt=V&&!!m.clearcoatMap,ht=V&&!!m.clearcoatNormalMap,ct=V&&!!m.clearcoatRoughnessMap,mt=Q&&!!m.iridescenceMap,Nt=Q&&!!m.iridescenceThicknessMap,Xt=tt&&!!m.sheenColorMap,ie=tt&&!!m.sheenRoughnessMap,Qt=!!m.specularMap,xt=!!m.specularColorMap,kt=!!m.specularIntensityMap,se=J&&!!m.transmissionMap,Ie=J&&!!m.thicknessMap,_t=!!m.gradientMap,Ht=!!m.alphaMap,jt=m.alphaTest>0,hr=!!m.alphaHash,Oi=!!m.extensions,Je=In;m.toneMapped&&(ot!==null&&ot.isXRRenderTarget!==!0||(Je=r.toneMapping));let he={shaderID:T,shaderType:m.type,shaderName:m.name,vertexShader:U,fragmentShader:R,defines:m.defines,customVertexShaderID:O,customFragmentShaderID:z,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:G,batchingColor:G&&x._colorsTexture!==null,instancing:$,instancingColor:$&&x.instanceColor!==null,instancingMorph:$&&x.morphTexture!==null,outputColorSpace:ot===null?r.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:qi,alphaToCoverage:!!m.alphaToCoverage,map:q,matcap:Z,envMap:et,envMapMode:et&&L.mapping,envMapCubeUVHeight:y,aoMap:it,lightMap:dt,bumpMap:St,normalMap:A,displacementMap:w,emissiveMap:H,normalMapObjectSpace:A&&m.normalMapType===Qu,normalMapTangentSpace:A&&m.normalMapType===$u,metalnessMap:k,roughnessMap:b,anisotropy:F,anisotropyMap:lt,clearcoat:V,clearcoatMap:rt,clearcoatNormalMap:ht,clearcoatRoughnessMap:ct,dispersion:X,iridescence:Q,iridescenceMap:mt,iridescenceThicknessMap:Nt,sheen:tt,sheenColorMap:Xt,sheenRoughnessMap:ie,specularMap:Qt,specularColorMap:xt,specularIntensityMap:kt,transmission:J,transmissionMap:se,thicknessMap:Ie,gradientMap:_t,opaque:m.transparent===!1&&m.blending===Zs&&m.alphaToCoverage===!1,alphaMap:Ht,alphaTest:jt,alphaHash:hr,combine:m.combine,mapUv:q&&g(m.map.channel),aoMapUv:it&&g(m.aoMap.channel),lightMapUv:dt&&g(m.lightMap.channel),bumpMapUv:St&&g(m.bumpMap.channel),normalMapUv:A&&g(m.normalMap.channel),displacementMapUv:w&&g(m.displacementMap.channel),emissiveMapUv:H&&g(m.emissiveMap.channel),metalnessMapUv:k&&g(m.metalnessMap.channel),roughnessMapUv:b&&g(m.roughnessMap.channel),anisotropyMapUv:lt&&g(m.anisotropyMap.channel),clearcoatMapUv:rt&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:ht&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:ie&&g(m.sheenRoughnessMap.channel),specularMapUv:Qt&&g(m.specularMap.channel),specularColorMapUv:xt&&g(m.specularColorMap.channel),specularIntensityMapUv:kt&&g(m.specularIntensityMap.channel),transmissionMapUv:se&&g(m.transmissionMap.channel),thicknessMapUv:Ie&&g(m.thicknessMap.channel),alphaMapUv:Ht&&g(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(A||F),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!M.attributes.uv&&(q||Ht),fog:!!S,useFog:m.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||M.attributes.normal===void 0&&A===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:x.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:j,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&f.length>0,shadowMapType:r.shadowMap.type,toneMapping:Je,decodeVideoTexture:q&&m.map.isVideoTexture===!0&&ee.getTransfer(m.map.colorSpace)===re,decodeVideoTextureEmissive:H&&m.emissiveMap.isVideoTexture===!0&&ee.getTransfer(m.emissiveMap.colorSpace)===re,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ke,flipSided:m.side===Xe,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Oi&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oi&&m.extensions.multiDraw===!0||G)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let f in m.defines)v.push(f),v.push(m.defines[f]);return m.isRawShaderMaterial===!1&&((function(f,_){f.push(_.precision),f.push(_.outputColorSpace),f.push(_.envMapMode),f.push(_.envMapCubeUVHeight),f.push(_.mapUv),f.push(_.alphaMapUv),f.push(_.lightMapUv),f.push(_.aoMapUv),f.push(_.bumpMapUv),f.push(_.normalMapUv),f.push(_.displacementMapUv),f.push(_.emissiveMapUv),f.push(_.metalnessMapUv),f.push(_.roughnessMapUv),f.push(_.anisotropyMapUv),f.push(_.clearcoatMapUv),f.push(_.clearcoatNormalMapUv),f.push(_.clearcoatRoughnessMapUv),f.push(_.iridescenceMapUv),f.push(_.iridescenceThicknessMapUv),f.push(_.sheenColorMapUv),f.push(_.sheenRoughnessMapUv),f.push(_.specularMapUv),f.push(_.specularColorMapUv),f.push(_.specularIntensityMapUv),f.push(_.transmissionMapUv),f.push(_.thicknessMapUv),f.push(_.combine),f.push(_.fogExp2),f.push(_.sizeAttenuation),f.push(_.morphTargetsCount),f.push(_.morphAttributeCount),f.push(_.numDirLights),f.push(_.numPointLights),f.push(_.numSpotLights),f.push(_.numSpotLightMaps),f.push(_.numHemiLights),f.push(_.numRectAreaLights),f.push(_.numDirLightShadows),f.push(_.numPointLightShadows),f.push(_.numSpotLightShadows),f.push(_.numSpotLightShadowsWithMaps),f.push(_.numLightProbes),f.push(_.shadowMapType),f.push(_.toneMapping),f.push(_.numClippingPlanes),f.push(_.numClipIntersection),f.push(_.depthPacking)})(v,m),(function(f,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),f.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),f.push(a.mask)})(v,m),v.push(r.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=d[m.type],f;if(v){let _=qn[v];f=md.clone(_.uniforms)}else f=m.uniforms;return f},acquireProgram:function(m,v){let f=h.get(v);return f!==void 0?++f.usedTimes:(f=new Nm(r,v,m,i),c.push(f),h.set(v,f)),f},releaseProgram:function(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}},releaseShaderCache:function(m){o.remove(m)},programs:c,dispose:function(){o.dispose()}}}function Om(){let r=new WeakMap;return{has:function(t){return r.has(t)},get:function(t){let e=r.get(t);return e===void 0&&(e={},r.set(t,e)),e},remove:function(t){r.delete(t)},update:function(t,e,n){r.get(t)[e]=n},dispose:function(){r=new WeakMap}}}function Bm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Nd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Ud(){let r=[],t=0,e=[],n=[],i=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,p){let d=r[t];return d===void 0?(d={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:p},r[t]=d):(d.id=o.id,d.object=o,d.geometry=l,d.material=c,d.materialVariant=s(o),d.groupOrder=h,d.renderOrder=o.renderOrder,d.z=u,d.group=p),t++,d}return{opaque:e,transmissive:n,transparent:i,init:function(){t=0,e.length=0,n.length=0,i.length=0},push:function(o,l,c,h,u,p){let d=a(o,l,c,h,u,p);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):e.push(d)},unshift:function(o,l,c,h,u,p){let d=a(o,l,c,h,u,p);c.transmission>0?n.unshift(d):c.transparent===!0?i.unshift(d):e.unshift(d)},finish:function(){for(let o=t,l=r.length;o<l;o++){let c=r[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){e.length>1&&e.sort(o||Bm),n.length>1&&n.sort(l||Nd),i.length>1&&i.sort(l||Nd)}}}function zm(){let r=new WeakMap;return{get:function(t,e){let n=r.get(t),i;return n===void 0?(i=new Ud,r.set(t,[i])):e>=n.length?(i=new Ud,n.push(i)):i=n[e],i},dispose:function(){r=new WeakMap}}}function km(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Pt};break;case"SpotLight":e={position:new I,direction:new I,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new I,halfWidth:new I,halfHeight:new I}}return r[t.id]=e,e}}}var Gm=0;function Vm(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Hm(r){let t=new km,e=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new I);let i=new I,s=new Vt,a=new Vt;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,p=0,d=0,g=0,m=0,v=0,f=0,_=0,x=0,S=0,M=0;o.sort(Vm);for(let C=0,L=o.length;C<L;C++){let y=o[C],T=y.color,D=y.intensity,N=y.distance,U=null;if(y.shadow&&y.shadow.map&&(U=y.shadow.map.texture.format===ts?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)l+=T.r*D,c+=T.g*D,h+=T.b*D;else if(y.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(y.sh.coefficients[R],D);M++}else if(y.isDirectionalLight){let R=t.get(y);if(R.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let O=y.shadow,z=e.get(y);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.directionalShadow[u]=z,n.directionalShadowMap[u]=U,n.directionalShadowMatrix[u]=y.shadow.matrix,v++}n.directional[u]=R,u++}else if(y.isSpotLight){let R=t.get(y);R.position.setFromMatrixPosition(y.matrixWorld),R.color.copy(T).multiplyScalar(D),R.distance=N,R.coneCos=Math.cos(y.angle),R.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),R.decay=y.decay,n.spot[d]=R;let O=y.shadow;if(y.map&&(n.spotLightMap[x]=y.map,x++,O.updateMatrices(y),y.castShadow&&S++),n.spotLightMatrix[d]=O.matrix,y.castShadow){let z=e.get(y);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.spotShadow[d]=z,n.spotShadowMap[d]=U,_++}d++}else if(y.isRectAreaLight){let R=t.get(y);R.color.copy(T).multiplyScalar(D),R.halfWidth.set(.5*y.width,0,0),R.halfHeight.set(0,.5*y.height,0),n.rectArea[g]=R,g++}else if(y.isPointLight){let R=t.get(y);if(R.color.copy(y.color).multiplyScalar(y.intensity),R.distance=y.distance,R.decay=y.decay,y.castShadow){let O=y.shadow,z=e.get(y);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=y.shadow.matrix,f++}n.point[p]=R,p++}else if(y.isHemisphereLight){let R=t.get(y);R.skyColor.copy(y.color).multiplyScalar(D),R.groundColor.copy(y.groundColor).multiplyScalar(D),n.hemi[m]=R,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let E=n.hash;E.directionalLength===u&&E.pointLength===p&&E.spotLength===d&&E.rectAreaLength===g&&E.hemiLength===m&&E.numDirectionalShadows===v&&E.numPointShadows===f&&E.numSpotShadows===_&&E.numSpotMaps===x&&E.numLightProbes===M||(n.directional.length=u,n.spot.length=d,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=f,n.pointShadowMap.length=f,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=f,n.spotLightMatrix.length=_+x-S,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=M,E.directionalLength=u,E.pointLength=p,E.spotLength=d,E.rectAreaLength=g,E.hemiLength=m,E.numDirectionalShadows=v,E.numPointShadows=f,E.numSpotShadows=_,E.numSpotMaps=x,E.numLightProbes=M,n.version=Gm++)},setupView:function(o,l){let c=0,h=0,u=0,p=0,d=0,g=l.matrixWorldInverse;for(let m=0,v=o.length;m<v;m++){let f=o[m];if(f.isDirectionalLight){let _=n.directional[c];_.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),c++}else if(f.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(f.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(f.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(.5*f.width,0,0),_.halfHeight.set(0,.5*f.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(f.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),h++}else if(f.isHemisphereLight){let _=n.hemi[d];_.direction.setFromMatrixPosition(f.matrixWorld),_.direction.transformDirection(g),d++}}},state:n}}function Fd(r){let t=new Hm(r),e=[],n=[],i={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,e.length=0,n.length=0},state:i,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){n.push(s)}}}function Wm(r){let t=new WeakMap;return{get:function(e,n=0){let i=t.get(e),s;return i===void 0?(s=new Fd(r),t.set(e,[s])):n>=i.length?(s=new Fd(r),i.push(s)):s=i[n],s},dispose:function(){t=new WeakMap}}}var Xm=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],jm=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Od=new Vt,na=new I,oh=new I;function qm(r,t,e){let n=new Ai,i=new st,s=new st,a=new de,o=new oo,l=new lo,c={},h=e.maxTextureSize,u={[Zr]:Xe,[Xe]:Zr,[ke]:ke},p=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:`void main() {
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
}`}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ae(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let f=this.type;function _(E,C){let L=t.update(m);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new cn(i.x,i.y,{format:ts,type:Xn})),p.uniforms.shadow_pass.value=E.map.depthTexture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(C,null,L,p,m,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(C,null,L,d,m,null)}function x(E,C,L,y){let T=null,D=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)T=D;else if(T=L.isPointLight===!0?l:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=T.uuid,U=C.uuid,R=c[N];R===void 0&&(R={},c[N]=R);let O=R[U];O===void 0&&(O=T.clone(),R[U]=O,C.addEventListener("dispose",M)),T=O}return T.visible=C.visible,T.wireframe=C.wireframe,T.side=y===Yr?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:u[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,L.isPointLight===!0&&T.isMeshDistanceMaterial===!0&&(r.properties.get(T).light=L),T}function S(E,C,L,y,T){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===Yr)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let N=t.update(E),U=E.material;if(Array.isArray(U)){let R=N.groups;for(let O=0,z=R.length;O<z;O++){let j=R[O],ot=U[j.materialIndex];if(ot&&ot.visible){let ut=x(E,ot,y,T);E.onBeforeShadow(r,E,C,L,N,ut,j),r.renderBufferDirect(L,null,N,ut,E,j),E.onAfterShadow(r,E,C,L,N,ut,j)}}}else if(U.visible){let R=x(E,U,y,T);E.onBeforeShadow(r,E,C,L,N,R,null),r.renderBufferDirect(L,null,N,R,E,null),E.onAfterShadow(r,E,C,L,N,R,null)}}let D=E.children;for(let N=0,U=D.length;N<U;N++)S(D[N],C,L,y,T)}function M(E){E.target.removeEventListener("dispose",M);for(let C in c){let L=c[C],y=E.target.uuid;y in L&&(L[y].dispose(),delete L[y])}}this.render=function(E,C,L){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===bo&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ys);let y=r.getRenderTarget(),T=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Wn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=f!==this.type;U&&C.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(O=>O.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,O=E.length;R<O;R++){let z=E[R],j=z.shadow;if(j===void 0){Rt("WebGLShadowMap:",z,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);let ot=j.getFrameExtents();i.multiply(ot),s.copy(j.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ot.x),i.x=s.x*ot.x,j.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ot.y),i.y=s.y*ot.y,j.mapSize.y=s.y));let ut=r.state.buffers.depth.getReversed();if(j.camera._reversedDepth=ut,j.map===null||U===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Yr){if(z.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new cn(i.x,i.y,{format:ts,type:Xn,minFilter:We,magFilter:We,generateMipmaps:!1}),j.map.texture.name=z.name+".shadowMap",j.map.depthTexture=new Ci(i.x,i.y,Mn),j.map.depthTexture.name=z.name+".shadowMapDepth",j.map.depthTexture.format=Li,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=vn,j.map.depthTexture.magFilter=vn}else z.isPointLight?(j.map=new Vo(i.x),j.map.depthTexture=new Ha(i.x,di)):(j.map=new cn(i.x,i.y),j.map.depthTexture=new Ci(i.x,i.y,di)),j.map.depthTexture.name=z.name+".shadowMap",j.map.depthTexture.format=Li,this.type===Ys?(j.map.depthTexture.compareFunction=ut?Bo:Oo,j.map.depthTexture.minFilter=We,j.map.depthTexture.magFilter=We):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=vn,j.map.depthTexture.magFilter=vn);j.camera.updateProjectionMatrix()}let $=j.map.isWebGLCubeRenderTarget?6:1;for(let G=0;G<$;G++){if(j.map.isWebGLCubeRenderTarget)r.setRenderTarget(j.map,G),r.clear();else{G===0&&(r.setRenderTarget(j.map),r.clear());let q=j.getViewport(G);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),N.viewport(a)}if(z.isPointLight){let q=j.camera,Z=j.matrix,et=z.distance||q.far;et!==q.far&&(q.far=et,q.updateProjectionMatrix()),na.setFromMatrixPosition(z.matrixWorld),q.position.copy(na),oh.copy(q.position),oh.add(Xm[G]),q.up.copy(jm[G]),q.lookAt(oh),q.updateMatrixWorld(),Z.makeTranslation(-na.x,-na.y,-na.z),Od.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Od,q.coordinateSystem,q.reversedDepth)}else j.updateMatrices(z);n=j.getFrustum(),S(C,L,j.camera,z,this.type)}j.isPointLightShadow!==!0&&this.type===Yr&&_(j,L),j.needsUpdate=!1}f=this.type,v.needsUpdate=!1,r.setRenderTarget(y,T,D)}}function Ym(r,t){let e=new function(){let b=!1,F=new de,V=null,X=new de(0,0,0,0);return{setMask:function(Q){V===Q||b||(r.colorMask(Q,Q,Q,Q),V=Q)},setLocked:function(Q){b=Q},setClear:function(Q,tt,J,lt,rt){rt===!0&&(Q*=lt,tt*=lt,J*=lt),F.set(Q,tt,J,lt),X.equals(F)===!1&&(r.clearColor(Q,tt,J,lt),X.copy(F))},reset:function(){b=!1,V=null,X.set(-1,0,0,0)}}},n=new function(){let b=!1,F=!1,V=null,X=null,Q=null;return{setReversed:function(tt){if(F!==tt){let J=t.get("EXT_clip_control");tt?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),F=tt;let lt=Q;Q=null,this.setClear(lt)}},getReversed:function(){return F},setTest:function(tt){tt?et(r.DEPTH_TEST):it(r.DEPTH_TEST)},setMask:function(tt){V===tt||b||(r.depthMask(tt),V=tt)},setFunc:function(tt){if(F&&(tt=cd[tt]),X!==tt){switch(tt){case $l:r.depthFunc(r.NEVER);break;case Ql:r.depthFunc(r.ALWAYS);break;case tc:r.depthFunc(r.LESS);break;case Eo:r.depthFunc(r.LEQUAL);break;case ec:r.depthFunc(r.EQUAL);break;case nc:r.depthFunc(r.GEQUAL);break;case ic:r.depthFunc(r.GREATER);break;case rc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}X=tt}},setLocked:function(tt){b=tt},setClear:function(tt){Q!==tt&&(Q=tt,F&&(tt=1-tt),r.clearDepth(tt))},reset:function(){b=!1,V=null,X=null,Q=null,F=!1}}},i=new function(){let b=!1,F=null,V=null,X=null,Q=null,tt=null,J=null,lt=null,rt=null;return{setTest:function(ht){b||(ht?et(r.STENCIL_TEST):it(r.STENCIL_TEST))},setMask:function(ht){F===ht||b||(r.stencilMask(ht),F=ht)},setFunc:function(ht,ct,mt){V===ht&&X===ct&&Q===mt||(r.stencilFunc(ht,ct,mt),V=ht,X=ct,Q=mt)},setOp:function(ht,ct,mt){tt===ht&&J===ct&&lt===mt||(r.stencilOp(ht,ct,mt),tt=ht,J=ct,lt=mt)},setLocked:function(ht){b=ht},setClear:function(ht){rt!==ht&&(r.clearStencil(ht),rt=ht)},reset:function(){b=!1,F=null,V=null,X=null,Q=null,tt=null,J=null,lt=null,rt=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,p=!1,d=null,g=null,m=null,v=null,f=null,_=null,x=null,S=new Pt(0,0,0),M=0,E=!1,C=null,L=null,y=null,T=null,D=null,N=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,R=0,O=r.getParameter(r.VERSION);O.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=R>=1):O.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=R>=2);let z=null,j={},ot=r.getParameter(r.SCISSOR_BOX),ut=r.getParameter(r.VIEWPORT),$=new de().fromArray(ot),G=new de().fromArray(ut);function q(b,F,V,X){let Q=new Uint8Array(4),tt=r.createTexture();r.bindTexture(b,tt),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let J=0;J<V;J++)b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?r.texImage3D(F,0,r.RGBA,1,1,X,0,r.RGBA,r.UNSIGNED_BYTE,Q):r.texImage2D(F+J,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Q);return tt}let Z={};function et(b){o[b]!==!0&&(r.enable(b),o[b]=!0)}function it(b){o[b]!==!1&&(r.disable(b),o[b]=!1)}Z[r.TEXTURE_2D]=q(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=q(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=q(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=q(r.TEXTURE_3D,r.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),i.setClear(0),et(r.DEPTH_TEST),n.setFunc(Eo),w(!1),H(Yl),et(r.CULL_FACE),A(Wn);let dt={[Jr]:r.FUNC_ADD,[Au]:r.FUNC_SUBTRACT,[Cu]:r.FUNC_REVERSE_SUBTRACT};dt[Ru]=r.MIN,dt[Pu]=r.MAX;let St={[Iu]:r.ZERO,[Du]:r.ONE,[Lu]:r.SRC_COLOR,[Uu]:r.SRC_ALPHA,[Gu]:r.SRC_ALPHA_SATURATE,[zu]:r.DST_COLOR,[Ou]:r.DST_ALPHA,[Nu]:r.ONE_MINUS_SRC_COLOR,[Fu]:r.ONE_MINUS_SRC_ALPHA,[ku]:r.ONE_MINUS_DST_COLOR,[Bu]:r.ONE_MINUS_DST_ALPHA,[Vu]:r.CONSTANT_COLOR,[Hu]:r.ONE_MINUS_CONSTANT_COLOR,[Wu]:r.CONSTANT_ALPHA,[Xu]:r.ONE_MINUS_CONSTANT_ALPHA};function A(b,F,V,X,Q,tt,J,lt,rt,ht){if(b!==Wn){if(p===!1&&(et(r.BLEND),p=!0),b===wu)Q=Q||F,tt=tt||V,J=J||X,F===g&&Q===f||(r.blendEquationSeparate(dt[F],dt[Q]),g=F,f=Q),V===m&&X===v&&tt===_&&J===x||(r.blendFuncSeparate(St[V],St[X],St[tt],St[J]),m=V,v=X,_=tt,x=J),lt.equals(S)!==!1&&rt===M||(r.blendColor(lt.r,lt.g,lt.b,rt),S.copy(lt),M=rt),d=b,E=!1;else if(b!==d||ht!==E){if(g===Jr&&f===Jr||(r.blendEquation(r.FUNC_ADD),g=Jr,f=Jr),ht)switch(b){case Zs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zl:r.blendFunc(r.ONE,r.ONE);break;case Jl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Kl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ct("WebGLState: Invalid blending: ",b)}else switch(b){case Zs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Jl:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",b)}m=null,v=null,_=null,x=null,S.set(0,0,0),M=0,d=b,E=ht}}else p===!0&&(it(r.BLEND),p=!1)}function w(b){C!==b&&(b?r.frontFace(r.CW):r.frontFace(r.CCW),C=b)}function H(b){b!==Eu?(et(r.CULL_FACE),b!==L&&(b===Yl?r.cullFace(r.BACK):b===Tu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):it(r.CULL_FACE),L=b}function k(b,F,V){b?(et(r.POLYGON_OFFSET_FILL),T===F&&D===V||(T=F,D=V,n.getReversed()&&(F=-F),r.polygonOffset(F,V))):it(r.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:i},enable:et,disable:it,bindFramebuffer:function(b,F){return l[b]!==F&&(r.bindFramebuffer(b,F),l[b]=F,b===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=F),b===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=F),!0)},drawBuffers:function(b,F){let V=h,X=!1;if(b){V=c.get(F),V===void 0&&(V=[],c.set(F,V));let Q=b.textures;if(V.length!==Q.length||V[0]!==r.COLOR_ATTACHMENT0){for(let tt=0,J=Q.length;tt<J;tt++)V[tt]=r.COLOR_ATTACHMENT0+tt;V.length=Q.length,X=!0}}else V[0]!==r.BACK&&(V[0]=r.BACK,X=!0);X&&r.drawBuffers(V)},useProgram:function(b){return u!==b&&(r.useProgram(b),u=b,!0)},setBlending:A,setMaterial:function(b,F){b.side===ke?it(r.CULL_FACE):et(r.CULL_FACE);let V=b.side===Xe;F&&(V=!V),w(V),b.blending===Zs&&b.transparent===!1?A(Wn):A(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),e.setMask(b.colorWrite);let X=b.stencilWrite;i.setTest(X),X&&(i.setMask(b.stencilWriteMask),i.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),i.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),k(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?et(r.SAMPLE_ALPHA_TO_COVERAGE):it(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:H,setLineWidth:function(b){b!==y&&(U&&r.lineWidth(b),y=b)},setPolygonOffset:k,setScissorTest:function(b){b?et(r.SCISSOR_TEST):it(r.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=r.TEXTURE0+N-1),z!==b&&(r.activeTexture(b),z=b)},bindTexture:function(b,F,V){V===void 0&&(V=z===null?r.TEXTURE0+N-1:z);let X=j[V];X===void 0&&(X={type:void 0,texture:void 0},j[V]=X),X.type===b&&X.texture===F||(z!==V&&(r.activeTexture(V),z=V),r.bindTexture(b,F||Z[b]),X.type=b,X.texture=F)},unbindTexture:function(){let b=j[z];b!==void 0&&b.type!==void 0&&(r.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(b){Ct("WebGLState:",b)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(b){Ct("WebGLState:",b)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(b){Ct("WebGLState:",b)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(b){Ct("WebGLState:",b)}},updateUBOMapping:function(b,F){let V=a.get(F);V===void 0&&(V=new WeakMap,a.set(F,V));let X=V.get(b);X===void 0&&(X=r.getUniformBlockIndex(F,b.name),V.set(b,X))},uniformBlockBinding:function(b,F){let V=a.get(F).get(b);s.get(F)!==V&&(r.uniformBlockBinding(F,V,b.__bindingPointIndex),s.set(F,V))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(b){Ct("WebGLState:",b)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(b){Ct("WebGLState:",b)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(b){Ct("WebGLState:",b)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(b){Ct("WebGLState:",b)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(b){Ct("WebGLState:",b)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(b){Ct("WebGLState:",b)}},scissor:function(b){$.equals(b)===!1&&(r.scissor(b.x,b.y,b.z,b.w),$.copy(b))},viewport:function(b){G.equals(b)===!1&&(r.viewport(b.x,b.y,b.z,b.w),G.copy(b))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},z=null,j={},l={},c=new WeakMap,h=[],u=null,p=!1,d=null,g=null,m=null,v=null,f=null,_=null,x=null,S=new Pt(0,0,0),M=0,E=!1,C=null,L=null,y=null,T=null,D=null,$.set(0,0,r.canvas.width,r.canvas.height),G.set(0,0,r.canvas.width,r.canvas.height),e.reset(),n.reset(),i.reset()}}}function Zm(r,t,e,n,i,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return d?new OffscreenCanvas(A,w):bs("canvas")}function m(A,w,H){let k=1,b=St(A);if((b.width>H||b.height>H)&&(k=H/Math.max(b.width,b.height)),k<1){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let F=Math.floor(k*b.width),V=Math.floor(k*b.height);u===void 0&&(u=g(F,V));let X=w?g(F,V):u;return X.width=F,X.height=V,X.getContext("2d").drawImage(A,0,0,F,V),Rt("WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+F+"x"+V+")."),X}return"data"in A&&Rt("WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),A}return A}function v(A){return A.generateMipmaps}function f(A){r.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(A,w,H,k,b=!1){if(A!==null){if(r[A]!==void 0)return r[A];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let F=w;if(w===r.RED&&(H===r.FLOAT&&(F=r.R32F),H===r.HALF_FLOAT&&(F=r.R16F),H===r.UNSIGNED_BYTE&&(F=r.R8)),w===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(F=r.R8UI),H===r.UNSIGNED_SHORT&&(F=r.R16UI),H===r.UNSIGNED_INT&&(F=r.R32UI),H===r.BYTE&&(F=r.R8I),H===r.SHORT&&(F=r.R16I),H===r.INT&&(F=r.R32I)),w===r.RG&&(H===r.FLOAT&&(F=r.RG32F),H===r.HALF_FLOAT&&(F=r.RG16F),H===r.UNSIGNED_BYTE&&(F=r.RG8)),w===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(F=r.RG8UI),H===r.UNSIGNED_SHORT&&(F=r.RG16UI),H===r.UNSIGNED_INT&&(F=r.RG32UI),H===r.BYTE&&(F=r.RG8I),H===r.SHORT&&(F=r.RG16I),H===r.INT&&(F=r.RG32I)),w===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(F=r.RGB8UI),H===r.UNSIGNED_SHORT&&(F=r.RGB16UI),H===r.UNSIGNED_INT&&(F=r.RGB32UI),H===r.BYTE&&(F=r.RGB8I),H===r.SHORT&&(F=r.RGB16I),H===r.INT&&(F=r.RGB32I)),w===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(F=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(F=r.RGBA16UI),H===r.UNSIGNED_INT&&(F=r.RGBA32UI),H===r.BYTE&&(F=r.RGBA8I),H===r.SHORT&&(F=r.RGBA16I),H===r.INT&&(F=r.RGBA32I)),w===r.RGB&&(H===r.UNSIGNED_INT_5_9_9_9_REV&&(F=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(F=r.R11F_G11F_B10F)),w===r.RGBA){let V=b?Ss:ee.getTransfer(k);H===r.FLOAT&&(F=r.RGBA32F),H===r.HALF_FLOAT&&(F=r.RGBA16F),H===r.UNSIGNED_BYTE&&(F=V===re?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(F=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(F=r.RGB5_A1)}return F!==r.R16F&&F!==r.R32F&&F!==r.RG16F&&F!==r.RG32F&&F!==r.RGBA16F&&F!==r.RGBA32F||t.get("EXT_color_buffer_float"),F}function S(A,w){let H;return A?w===null||w===di||w===Qr?H=r.DEPTH24_STENCIL8:w===Mn?H=r.DEPTH32F_STENCIL8:w===$r&&(H=r.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===di||w===Qr?H=r.DEPTH_COMPONENT24:w===Mn?H=r.DEPTH_COMPONENT32F:w===$r&&(H=r.DEPTH_COMPONENT16),H}function M(A,w){return v(A)===!0||A.isFramebufferTexture&&A.minFilter!==vn&&A.minFilter!==We?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function E(A){let w=A.target;w.removeEventListener("dispose",E),(function(H){let k=n.get(H);if(k.__webglInit===void 0)return;let b=H.source,F=p.get(b);if(F){let V=F[k.__cacheKey];V.usedTimes--,V.usedTimes===0&&L(H),Object.keys(F).length===0&&p.delete(b)}n.remove(H)})(w),w.isVideoTexture&&h.delete(w)}function C(A){let w=A.target;w.removeEventListener("dispose",C),(function(H){let k=n.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),n.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(k.__webglFramebuffer[F]))for(let V=0;V<k.__webglFramebuffer[F].length;V++)r.deleteFramebuffer(k.__webglFramebuffer[F][V]);else r.deleteFramebuffer(k.__webglFramebuffer[F]);k.__webglDepthbuffer&&r.deleteRenderbuffer(k.__webglDepthbuffer[F])}else{if(Array.isArray(k.__webglFramebuffer))for(let F=0;F<k.__webglFramebuffer.length;F++)r.deleteFramebuffer(k.__webglFramebuffer[F]);else r.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&r.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&r.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let F=0;F<k.__webglColorRenderbuffer.length;F++)k.__webglColorRenderbuffer[F]&&r.deleteRenderbuffer(k.__webglColorRenderbuffer[F]);k.__webglDepthRenderbuffer&&r.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let b=H.textures;for(let F=0,V=b.length;F<V;F++){let X=n.get(b[F]);X.__webglTexture&&(r.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(b[F])}n.remove(H)})(w)}function L(A){let w=n.get(A);r.deleteTexture(w.__webglTexture);let H=A.source;delete p.get(H)[w.__cacheKey],a.memory.textures--}let y=0;function T(A,w){let H=n.get(A);if(A.isVideoTexture&&(function(k){let b=a.render.frame;h.get(k)!==b&&(h.set(k,b),k.update())})(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let k=A.image;if(k===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void j(H,A,w);Rt("WebGLRenderer: Texture marked for update but image is incomplete")}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+w)}let D={[Ti]:r.REPEAT,[wi]:r.CLAMP_TO_EDGE,[Oa]:r.MIRRORED_REPEAT},N={[vn]:r.NEAREST,[Zu]:r.NEAREST_MIPMAP_NEAREST,[$s]:r.NEAREST_MIPMAP_LINEAR,[We]:r.LINEAR,[Ao]:r.LINEAR_MIPMAP_NEAREST,[er]:r.LINEAR_MIPMAP_LINEAR},U={[td]:r.NEVER,[sd]:r.ALWAYS,[ed]:r.LESS,[Oo]:r.LEQUAL,[nd]:r.EQUAL,[Bo]:r.GEQUAL,[id]:r.GREATER,[rd]:r.NOTEQUAL};function R(A,w){if(w.type!==Mn||t.has("OES_texture_float_linear")!==!1||w.magFilter!==We&&w.magFilter!==Ao&&w.magFilter!==$s&&w.magFilter!==er&&w.minFilter!==We&&w.minFilter!==Ao&&w.minFilter!==$s&&w.minFilter!==er||Rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,D[w.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,D[w.wrapT]),A!==r.TEXTURE_3D&&A!==r.TEXTURE_2D_ARRAY||r.texParameteri(A,r.TEXTURE_WRAP_R,D[w.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,N[w.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,N[w.minFilter]),w.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,U[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===vn||w.minFilter!==$s&&w.minFilter!==er||w.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function O(A,w){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",E));let k=w.source,b=p.get(k);b===void 0&&(b={},p.set(k,b));let F=(function(V){let X=[];return X.push(V.wrapS),X.push(V.wrapT),X.push(V.wrapR||0),X.push(V.magFilter),X.push(V.minFilter),X.push(V.anisotropy),X.push(V.internalFormat),X.push(V.format),X.push(V.type),X.push(V.generateMipmaps),X.push(V.premultiplyAlpha),X.push(V.flipY),X.push(V.unpackAlignment),X.push(V.colorSpace),X.join()})(w);if(F!==A.__cacheKey){b[F]===void 0&&(b[F]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),b[F].usedTimes++;let V=b[A.__cacheKey];V!==void 0&&(b[A.__cacheKey].usedTimes--,V.usedTimes===0&&L(w)),A.__cacheKey=F,A.__webglTexture=b[F].texture}return H}function z(A,w,H){return Math.floor(Math.floor(A/H)/w)}function j(A,w,H){let k=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(k=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(k=r.TEXTURE_3D);let b=O(A,w),F=w.source;e.bindTexture(k,A.__webglTexture,r.TEXTURE0+H);let V=n.get(F);if(F.version!==V.__version||b===!0){e.activeTexture(r.TEXTURE0+H);let X=ee.getPrimaries(ee.workingColorSpace),Q=w.colorSpace===Ln?null:ee.getPrimaries(w.colorSpace),tt=w.colorSpace===Ln||X===Q?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let J=m(w.image,!1,i.maxTextureSize);J=dt(w,J);let lt=s.convert(w.format,w.colorSpace),rt=s.convert(w.type),ht,ct=x(w.internalFormat,lt,rt,w.colorSpace,w.isVideoTexture);R(k,w);let mt=w.mipmaps,Nt=w.isVideoTexture!==!0,Xt=V.__version===void 0||b===!0,ie=F.dataReady,Qt=M(w,J);if(w.isDepthTexture)ct=S(w.format===nr,w.type),Xt&&(Nt?e.texStorage2D(r.TEXTURE_2D,1,ct,J.width,J.height):e.texImage2D(r.TEXTURE_2D,0,ct,J.width,J.height,0,lt,rt,null));else if(w.isDataTexture)if(mt.length>0){Nt&&Xt&&e.texStorage2D(r.TEXTURE_2D,Qt,ct,mt[0].width,mt[0].height);for(let xt=0,kt=mt.length;xt<kt;xt++)ht=mt[xt],Nt?ie&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,ht.width,ht.height,lt,rt,ht.data):e.texImage2D(r.TEXTURE_2D,xt,ct,ht.width,ht.height,0,lt,rt,ht.data);w.generateMipmaps=!1}else Nt?(Xt&&e.texStorage2D(r.TEXTURE_2D,Qt,ct,J.width,J.height),ie&&(function(xt,kt,se,Ie){let _t=xt.updateRanges;if(_t.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,kt.width,kt.height,se,Ie,kt.data);else{_t.sort((Je,he)=>Je.start-he.start);let Ht=0;for(let Je=1;Je<_t.length;Je++){let he=_t[Ht],ve=_t[Je],ti=he.start+he.count,W=z(ve.start,kt.width,4),Bi=z(he.start,kt.width,4);ve.start<=ti+1&&W===Bi&&z(ve.start+ve.count-1,kt.width,4)===W?he.count=Math.max(he.count,ve.start+ve.count-he.start):(++Ht,_t[Ht]=ve)}_t.length=Ht+1;let jt=r.getParameter(r.UNPACK_ROW_LENGTH),hr=r.getParameter(r.UNPACK_SKIP_PIXELS),Oi=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,kt.width);for(let Je=0,he=_t.length;Je<he;Je++){let ve=_t[Je],ti=Math.floor(ve.start/4),W=Math.ceil(ve.count/4),Bi=ti%kt.width,ls=Math.floor(ti/kt.width),ye=W;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Bi),r.pixelStorei(r.UNPACK_SKIP_ROWS,ls),e.texSubImage2D(r.TEXTURE_2D,0,Bi,ls,ye,1,se,Ie,kt.data)}xt.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,jt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,hr),r.pixelStorei(r.UNPACK_SKIP_ROWS,Oi)}})(w,J,lt,rt)):e.texImage2D(r.TEXTURE_2D,0,ct,J.width,J.height,0,lt,rt,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Nt&&Xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Qt,ct,mt[0].width,mt[0].height,J.depth);for(let xt=0,kt=mt.length;xt<kt;xt++)if(ht=mt[xt],w.format!==Dn)if(lt!==null)if(Nt){if(ie)if(w.layerUpdates.size>0){let se=eh(ht.width,ht.height,w.format,w.type);for(let Ie of w.layerUpdates){let _t=ht.data.subarray(Ie*se/ht.data.BYTES_PER_ELEMENT,(Ie+1)*se/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,Ie,ht.width,ht.height,1,lt,_t)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,0,ht.width,ht.height,J.depth,lt,ht.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,xt,ct,ht.width,ht.height,J.depth,0,ht.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?ie&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,0,ht.width,ht.height,J.depth,lt,rt,ht.data):e.texImage3D(r.TEXTURE_2D_ARRAY,xt,ct,ht.width,ht.height,J.depth,0,lt,rt,ht.data)}else{Nt&&Xt&&e.texStorage2D(r.TEXTURE_2D,Qt,ct,mt[0].width,mt[0].height);for(let xt=0,kt=mt.length;xt<kt;xt++)ht=mt[xt],w.format!==Dn?lt!==null?Nt?ie&&e.compressedTexSubImage2D(r.TEXTURE_2D,xt,0,0,ht.width,ht.height,lt,ht.data):e.compressedTexImage2D(r.TEXTURE_2D,xt,ct,ht.width,ht.height,0,ht.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?ie&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,ht.width,ht.height,lt,rt,ht.data):e.texImage2D(r.TEXTURE_2D,xt,ct,ht.width,ht.height,0,lt,rt,ht.data)}else if(w.isDataArrayTexture)if(Nt){if(Xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Qt,ct,J.width,J.height,J.depth),ie)if(w.layerUpdates.size>0){let xt=eh(J.width,J.height,w.format,w.type);for(let kt of w.layerUpdates){let se=J.data.subarray(kt*xt/J.data.BYTES_PER_ELEMENT,(kt+1)*xt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,kt,J.width,J.height,1,lt,rt,se)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,rt,J.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,ct,J.width,J.height,J.depth,0,lt,rt,J.data);else if(w.isData3DTexture)Nt?(Xt&&e.texStorage3D(r.TEXTURE_3D,Qt,ct,J.width,J.height,J.depth),ie&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,rt,J.data)):e.texImage3D(r.TEXTURE_3D,0,ct,J.width,J.height,J.depth,0,lt,rt,J.data);else if(w.isFramebufferTexture){if(Xt)if(Nt)e.texStorage2D(r.TEXTURE_2D,Qt,ct,J.width,J.height);else{let xt=J.width,kt=J.height;for(let se=0;se<Qt;se++)e.texImage2D(r.TEXTURE_2D,se,ct,xt,kt,0,lt,rt,null),xt>>=1,kt>>=1}}else if(mt.length>0){if(Nt&&Xt){let xt=St(mt[0]);e.texStorage2D(r.TEXTURE_2D,Qt,ct,xt.width,xt.height)}for(let xt=0,kt=mt.length;xt<kt;xt++)ht=mt[xt],Nt?ie&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,lt,rt,ht):e.texImage2D(r.TEXTURE_2D,xt,ct,lt,rt,ht);w.generateMipmaps=!1}else if(Nt){if(Xt){let xt=St(J);e.texStorage2D(r.TEXTURE_2D,Qt,ct,xt.width,xt.height)}ie&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,lt,rt,J)}else e.texImage2D(r.TEXTURE_2D,0,ct,lt,rt,J);v(w)&&f(k),V.__version=F.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function ot(A,w,H,k,b,F){let V=s.convert(H.format,H.colorSpace),X=s.convert(H.type),Q=x(H.internalFormat,V,X,H.colorSpace),tt=n.get(w),J=n.get(H);if(J.__renderTarget=w,!tt.__hasExternalTextures){let lt=Math.max(1,w.width>>F),rt=Math.max(1,w.height>>F);b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?e.texImage3D(b,F,Q,lt,rt,w.depth,0,V,X,null):e.texImage2D(b,F,Q,lt,rt,0,V,X,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),it(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,k,b,J.__webglTexture,0,et(w)):(b===r.TEXTURE_2D||b>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,k,b,J.__webglTexture,F),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ut(A,w,H){if(r.bindRenderbuffer(r.RENDERBUFFER,A),w.depthBuffer){let k=w.depthTexture,b=k&&k.isDepthTexture?k.type:null,F=S(w.stencilBuffer,b),V=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;it(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,et(w),F,w.width,w.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,et(w),F,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,F,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,V,r.RENDERBUFFER,A)}else{let k=w.textures;for(let b=0;b<k.length;b++){let F=k[b],V=s.convert(F.format,F.colorSpace),X=s.convert(F.type),Q=x(F.internalFormat,V,X,F.colorSpace);it(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,et(w),Q,w.width,w.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,et(w),Q,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Q,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function $(A,w,H){let k=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,A),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let b=n.get(w.depthTexture);if(b.__renderTarget=w,b.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),k){if(b.__webglInit===void 0&&(b.__webglInit=!0,w.depthTexture.addEventListener("dispose",E)),b.__webglTexture===void 0){b.__webglTexture=r.createTexture(),e.bindTexture(r.TEXTURE_CUBE_MAP,b.__webglTexture),R(r.TEXTURE_CUBE_MAP,w.depthTexture);let tt=s.convert(w.depthTexture.format),J=s.convert(w.depthTexture.type),lt;w.depthTexture.format===Li?lt=r.DEPTH_COMPONENT24:w.depthTexture.format===nr&&(lt=r.DEPTH24_STENCIL8);for(let rt=0;rt<6;rt++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,lt,w.width,w.height,0,tt,J,null)}}else T(w.depthTexture,0);let F=b.__webglTexture,V=et(w),X=k?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,Q=w.depthTexture.format===nr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Li)it(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,X,F,0,V):r.framebufferTexture2D(r.FRAMEBUFFER,Q,X,F,0);else{if(w.depthTexture.format!==nr)throw new Error("Unknown depthTexture format");it(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,X,F,0,V):r.framebufferTexture2D(r.FRAMEBUFFER,Q,X,F,0)}}function G(A){let w=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let k=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),k){let b=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,k.removeEventListener("dispose",b)};k.addEventListener("dispose",b),w.__depthDisposeCallback=b}w.__boundDepthTexture=k}if(A.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let k=0;k<6;k++)$(w.__webglFramebuffer[k],A,k);else{let k=A.texture.mipmaps;k&&k.length>0?$(w.__webglFramebuffer[0],A,0):$(w.__webglFramebuffer,A,0)}else if(H){w.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[k]),w.__webglDepthbuffer[k]===void 0)w.__webglDepthbuffer[k]=r.createRenderbuffer(),ut(w.__webglDepthbuffer[k],A,!1);else{let b=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,F=w.__webglDepthbuffer[k];r.bindRenderbuffer(r.RENDERBUFFER,F),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,F)}}else{let k=A.texture.mipmaps;if(k&&k.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),ut(w.__webglDepthbuffer,A,!1);else{let b=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,F=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,F),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,F)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}let q=[],Z=[];function et(A){return Math.min(i.maxSamples,A.samples)}function it(A){let w=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function dt(A,w){let H=A.colorSpace,k=A.format,b=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==qi&&H!==Ln&&(ee.getTransfer(H)===re?k===Dn&&b===dn||Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",H)),w}function St(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=function(){let A=y;return A>=i.maxTextures&&Rt("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),y+=1,A},this.resetTextureUnits=function(){y=0},this.setTexture2D=T,this.setTexture2DArray=function(A,w){let H=n.get(A);A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version?j(H,A,w):(A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null),e.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+w))},this.setTexture3D=function(A,w){let H=n.get(A);A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version?j(H,A,w):e.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+w)},this.setTextureCube=function(A,w){let H=n.get(A);A.isCubeDepthTexture!==!0&&A.version>0&&H.__version!==A.version?(function(k,b,F){if(b.image.length!==6)return;let V=O(k,b),X=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+F);let Q=n.get(X);if(X.version!==Q.__version||V===!0){e.activeTexture(r.TEXTURE0+F);let tt=ee.getPrimaries(ee.workingColorSpace),J=b.colorSpace===Ln?null:ee.getPrimaries(b.colorSpace),lt=b.colorSpace===Ln||tt===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let rt=b.isCompressedTexture||b.image[0].isCompressedTexture,ht=b.image[0]&&b.image[0].isDataTexture,ct=[];for(let _t=0;_t<6;_t++)ct[_t]=rt||ht?ht?b.image[_t].image:b.image[_t]:m(b.image[_t],!0,i.maxCubemapSize),ct[_t]=dt(b,ct[_t]);let mt=ct[0],Nt=s.convert(b.format,b.colorSpace),Xt=s.convert(b.type),ie=x(b.internalFormat,Nt,Xt,b.colorSpace),Qt=b.isVideoTexture!==!0,xt=Q.__version===void 0||V===!0,kt=X.dataReady,se,Ie=M(b,mt);if(R(r.TEXTURE_CUBE_MAP,b),rt){Qt&&xt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Ie,ie,mt.width,mt.height);for(let _t=0;_t<6;_t++){se=ct[_t].mipmaps;for(let Ht=0;Ht<se.length;Ht++){let jt=se[Ht];b.format!==Dn?Nt!==null?Qt?kt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht,0,0,jt.width,jt.height,Nt,jt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht,ie,jt.width,jt.height,0,jt.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?kt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht,0,0,jt.width,jt.height,Nt,Xt,jt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht,ie,jt.width,jt.height,0,Nt,Xt,jt.data)}}}else{if(se=b.mipmaps,Qt&&xt){se.length>0&&Ie++;let _t=St(ct[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Ie,ie,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(ht){Qt?kt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ct[_t].width,ct[_t].height,Nt,Xt,ct[_t].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ie,ct[_t].width,ct[_t].height,0,Nt,Xt,ct[_t].data);for(let Ht=0;Ht<se.length;Ht++){let jt=se[Ht].image[_t].image;Qt?kt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht+1,0,0,jt.width,jt.height,Nt,Xt,jt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht+1,ie,jt.width,jt.height,0,Nt,Xt,jt.data)}}else{Qt?kt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Nt,Xt,ct[_t]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ie,Nt,Xt,ct[_t]);for(let Ht=0;Ht<se.length;Ht++){let jt=se[Ht];Qt?kt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht+1,0,0,Nt,Xt,jt.image[_t]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht+1,ie,Nt,Xt,jt.image[_t])}}}v(b)&&f(r.TEXTURE_CUBE_MAP),Q.__version=X.version,b.onUpdate&&b.onUpdate(b)}k.__version=b.version})(H,A,w):e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+w)},this.rebindTextures=function(A,w,H){let k=n.get(A);w!==void 0&&ot(k.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&G(A)},this.setupRenderTarget=function(A){let w=A.texture,H=n.get(A),k=n.get(w);A.addEventListener("dispose",C);let b=A.textures,F=A.isWebGLCubeRenderTarget===!0,V=b.length>1;if(V||(k.__webglTexture===void 0&&(k.__webglTexture=r.createTexture()),k.__version=w.version,a.memory.textures++),F){H.__webglFramebuffer=[];for(let X=0;X<6;X++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[X]=[];for(let Q=0;Q<w.mipmaps.length;Q++)H.__webglFramebuffer[X][Q]=r.createFramebuffer()}else H.__webglFramebuffer[X]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let X=0;X<w.mipmaps.length;X++)H.__webglFramebuffer[X]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(V)for(let X=0,Q=b.length;X<Q;X++){let tt=n.get(b[X]);tt.__webglTexture===void 0&&(tt.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&it(A)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let X=0;X<b.length;X++){let Q=b[X];H.__webglColorRenderbuffer[X]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[X]);let tt=s.convert(Q.format,Q.colorSpace),J=s.convert(Q.type),lt=x(Q.internalFormat,tt,J,Q.colorSpace,A.isXRRenderTarget===!0),rt=et(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,lt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+X,r.RENDERBUFFER,H.__webglColorRenderbuffer[X])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),ut(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(F){e.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture),R(r.TEXTURE_CUBE_MAP,w);for(let X=0;X<6;X++)if(w.mipmaps&&w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)ot(H.__webglFramebuffer[X][Q],A,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,Q);else ot(H.__webglFramebuffer[X],A,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);v(w)&&f(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(V){for(let X=0,Q=b.length;X<Q;X++){let tt=b[X],J=n.get(tt),lt=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(lt,J.__webglTexture),R(lt,tt),ot(H.__webglFramebuffer,A,tt,r.COLOR_ATTACHMENT0+X,lt,0),v(tt)&&f(lt)}e.unbindTexture()}else{let X=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(X=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(X,k.__webglTexture),R(X,w),w.mipmaps&&w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)ot(H.__webglFramebuffer[Q],A,w,r.COLOR_ATTACHMENT0,X,Q);else ot(H.__webglFramebuffer,A,w,r.COLOR_ATTACHMENT0,X,0);v(w)&&f(X),e.unbindTexture()}A.depthBuffer&&G(A)},this.updateRenderTargetMipmap=function(A){let w=A.textures;for(let H=0,k=w.length;H<k;H++){let b=w[H];if(v(b)){let F=_(A),V=n.get(b).__webglTexture;e.bindTexture(F,V),f(F),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(it(A)===!1){let w=A.textures,H=A.width,k=A.height,b=r.COLOR_BUFFER_BIT,F=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,V=n.get(A),X=w.length>1;if(X)for(let tt=0;tt<w.length;tt++)e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+tt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,V.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+tt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer);let Q=A.texture.mipmaps;Q&&Q.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let tt=0;tt<w.length;tt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(b|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(b|=r.STENCIL_BUFFER_BIT)),X){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,V.__webglColorRenderbuffer[tt]);let J=n.get(w[tt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,J,0)}r.blitFramebuffer(0,0,H,k,0,0,H,k,b,r.NEAREST),l===!0&&(q.length=0,Z.length=0,q.push(r.COLOR_ATTACHMENT0+tt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(q.push(F),Z.push(F),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Z)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),X)for(let tt=0;tt<w.length;tt++){e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+tt,r.RENDERBUFFER,V.__webglColorRenderbuffer[tt]);let J=n.get(w[tt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,V.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+tt,r.TEXTURE_2D,J,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let w=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=it,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Jm(r,t){return{convert:function(e,n=Ln){let i,s=ee.getTransfer(n);if(e===dn)return r.UNSIGNED_BYTE;if(e===Ro)return r.UNSIGNED_SHORT_4_4_4_4;if(e===Po)return r.UNSIGNED_SHORT_5_5_5_1;if(e===mc)return r.UNSIGNED_INT_5_9_9_9_REV;if(e===fc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(e===dc)return r.BYTE;if(e===pc)return r.SHORT;if(e===$r)return r.UNSIGNED_SHORT;if(e===Co)return r.INT;if(e===di)return r.UNSIGNED_INT;if(e===Mn)return r.FLOAT;if(e===Xn)return r.HALF_FLOAT;if(e===Ju)return r.ALPHA;if(e===Ku)return r.RGB;if(e===Dn)return r.RGBA;if(e===Li)return r.DEPTH_COMPONENT;if(e===nr)return r.DEPTH_STENCIL;if(e===Io)return r.RED;if(e===Do)return r.RED_INTEGER;if(e===ts)return r.RG;if(e===gc)return r.RG_INTEGER;if(e===_c)return r.RGBA_INTEGER;if(e===Lo||e===No||e===Uo||e===Fo)if(s===re){if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(e===Lo)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===No)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Uo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===Fo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=t.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(e===Lo)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===No)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Uo)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===Fo)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===vc||e===yc||e===xc||e===Mc){if(i=t.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(e===vc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===yc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===xc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Mc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===Sc||e===bc||e===Ec||e===Tc||e===wc||e===Ac||e===Cc){if(i=t.get("WEBGL_compressed_texture_etc"),i===null)return null;if(e===Sc||e===bc)return s===re?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(e===Ec)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(e===Tc)return i.COMPRESSED_R11_EAC;if(e===wc)return i.COMPRESSED_SIGNED_R11_EAC;if(e===Ac)return i.COMPRESSED_RG11_EAC;if(e===Cc)return i.COMPRESSED_SIGNED_RG11_EAC}if(e===Rc||e===Pc||e===Ic||e===Dc||e===Lc||e===Nc||e===Uc||e===Fc||e===Oc||e===Bc||e===zc||e===kc||e===Gc||e===Vc){if(i=t.get("WEBGL_compressed_texture_astc"),i===null)return null;if(e===Rc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Pc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Ic)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Dc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Lc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Nc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===Uc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Fc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Oc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Bc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===zc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===kc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===Gc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===Vc)return s===re?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===Hc||e===Wc||e===Xc){if(i=t.get("EXT_texture_compression_bptc"),i===null)return null;if(e===Hc)return s===re?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===Wc)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===Xc)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===jc||e===qc||e===Yc||e===Zc){if(i=t.get("EXT_texture_compression_rgtc"),i===null)return null;if(e===jc)return i.COMPRESSED_RED_RGTC1_EXT;if(e===qc)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===Yc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===Zc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===Qr?r.UNSIGNED_INT_24_8:r[e]!==void 0?r[e]:null}}}var fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ds(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new un({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends kn{constructor(t,e){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,g=null,m=typeof XRWebGLBinding<"u",v=new fh,f={},_=e.getContextAttributes(),x=null,S=null,M=[],E=[],C=new st,L=null,y=new ze;y.viewport=new de;let T=new ze;T.viewport=new de;let D=[y,T],N=new So,U=null,R=null;function O(Z){let et=E.indexOf(Z.inputSource);if(et===-1)return;let it=M[et];it!==void 0&&(it.update(Z.inputSource,Z.frame,c||a),it.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",j);for(let Z=0;Z<M.length;Z++){let et=E[Z];et!==null&&(E[Z]=null,M[Z].disconnect(et))}U=null,R=null,v.reset();for(let Z in f)delete f[Z];t.setRenderTarget(x),d=null,p=null,u=null,i=null,S=null,q.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}function j(Z){for(let et=0;et<Z.removed.length;et++){let it=Z.removed[et],dt=E.indexOf(it);dt>=0&&(E[dt]=null,M[dt].disconnect(it))}for(let et=0;et<Z.added.length;et++){let it=Z.added[et],dt=E.indexOf(it);if(dt===-1){for(let A=0;A<M.length;A++){if(A>=E.length){E.push(it),dt=A;break}if(E[A]===null){E[A]=it,dt=A;break}}if(dt===-1)break}let St=M[dt];St&&St.connect(it)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let et=M[Z];return et===void 0&&(et=new Lr,M[Z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Z){let et=M[Z];return et===void 0&&(et=new Lr,M[Z]=et),et.getGripSpace()},this.getHand=function(Z){let et=M[Z];return et===void 0&&(et=new Lr,M[Z]=et),et.getHandSpace()},this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",z),i.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(C),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,it=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=_.stencil?nr:Li,it=_.stencil?Qr:di);let St={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(St),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new cn(p.textureWidth,p.textureHeight,{format:Dn,type:dn,depthTexture:new Ci(p.textureWidth,p.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new cn(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),q.setContext(i),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let ot=new I,ut=new I;function $(Z,et){et===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(et.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let et=Z.near,it=Z.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(it=v.depthFar)),N.near=T.near=y.near=et,N.far=T.far=y.far=it,U===N.near&&R===N.far||(i.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,R=N.far),N.layers.mask=6|Z.layers.mask,y.layers.mask=-5&N.layers.mask,T.layers.mask=-3&N.layers.mask;let dt=Z.parent,St=N.cameras;$(N,dt);for(let A=0;A<St.length;A++)$(St[A],dt);St.length===2?(function(A,w,H){ot.setFromMatrixPosition(w.matrixWorld),ut.setFromMatrixPosition(H.matrixWorld);let k=ot.distanceTo(ut),b=w.projectionMatrix.elements,F=H.projectionMatrix.elements,V=b[14]/(b[10]-1),X=b[14]/(b[10]+1),Q=(b[9]+1)/b[5],tt=(b[9]-1)/b[5],J=(b[8]-1)/b[0],lt=(F[8]+1)/F[0],rt=V*J,ht=V*lt,ct=k/(-J+lt),mt=ct*-J;if(w.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(mt),A.translateZ(ct),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),b[10]===-1)A.projectionMatrix.copy(w.projectionMatrix),A.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let Nt=V+ct,Xt=X+ct,ie=rt-mt,Qt=ht+(k-mt),xt=Q*X/Xt*Nt,kt=tt*X/Xt*Nt;A.projectionMatrix.makePerspective(ie,Qt,xt,kt,Nt,Xt),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(N,y,T):N.projectionMatrix.copy(y.projectionMatrix),(function(A,w,H){H===null?A.matrix.copy(w.matrixWorld):(A.matrix.copy(H.matrixWorld),A.matrix.invert(),A.matrix.multiply(w.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(w.projectionMatrix),A.projectionMatrixInverse.copy(w.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*Pr*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})(Z,N,dt)},this.getCamera=function(){return N},this.getFoveation=function(){if(p!==null||d!==null)return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)},this.getCameraTexture=function(Z){return f[Z]};let G=null,q=new Bd;q.setAnimationLoop(function(Z,et){if(h=et.getViewerPose(c||a),g=et,h!==null){let it=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let dt=!1;it.length!==N.cameras.length&&(N.cameras.length=0,dt=!0);for(let A=0;A<it.length;A++){let w=it[A],H=null;if(d!==null)H=d.getViewport(w);else{let b=u.getViewSubImage(p,w);H=b.viewport,A===0&&(t.setRenderTargetTextures(S,b.colorTexture,b.depthStencilTexture),t.setRenderTarget(S))}let k=D[A];k===void 0&&(k=new ze,k.layers.enable(A),k.viewport=new de,D[A]=k),k.matrix.fromArray(w.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(w.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(H.x,H.y,H.width,H.height),A===0&&(N.matrix.copy(k.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),dt===!0&&N.cameras.push(k)}let St=i.enabledFeatures;if(St&&St.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let A=u.getDepthInformation(it[0]);A&&A.isValid&&A.texture&&v.init(A,i.renderState)}if(St&&St.includes("camera-access")&&m){t.state.unbindTexture(),u=n.getBinding();for(let A=0;A<it.length;A++){let w=it[A].camera;if(w){let H=f[w];H||(H=new Ds,f[w]=H);let k=u.getCameraImage(w);H.sourceTexture=k}}}}for(let it=0;it<M.length;it++){let dt=E[it],St=M[it];dt!==null&&St!==void 0&&St.update(dt,et,c||a)}G&&G(Z,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}),this.setAnimationLoop=function(Z){G=Z},this.dispose=function(){}}},or=new yn,Km=new Vt;function $m(r,t){function e(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,e(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,e(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,e(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Xe&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,e(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Xe&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,e(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,e(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,or.copy(l),or.x*=-1,or.y*=-1,or.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),i.envMapRotation.value.setFromMatrix4(Km.makeRotationFromEuler(or)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Qc(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial?n(i,s):s.isMeshLambertMaterial?(n(i,s),s.envMap&&(i.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s),s.envMap&&(i.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Xe&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*p,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Qm(r,t,e,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,p,d,g){let m=u.value,v=p+"_"+d;if(g[v]===void 0)return g[v]=typeof m=="number"||typeof m=="boolean"?m:m.clone(),!0;{let f=g[v];if(typeof m=="number"||typeof m=="boolean"){if(f!==m)return g[v]=m,!0}else if(f.equals(m)===!1)return f.copy(m),!0}return!1}function c(u){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=48,p.storage=48):u.isMatrix4?(p.boundary=64,p.storage=64):u.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Rt("WebGLRenderer: Unsupported uniform value type.",u),p}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=a.indexOf(p.__bindingPointIndex);a.splice(d,1),r.deleteBuffer(i[p.id]),delete i[p.id],delete s[p.id]}return{bind:function(u,p){let d=p.program;n.uniformBlockBinding(u,d)},update:function(u,p){let d=i[u.id];d===void 0&&((function(v){let f=v.uniforms,_=0,x=16;for(let M=0,E=f.length;M<E;M++){let C=Array.isArray(f[M])?f[M]:[f[M]];for(let L=0,y=C.length;L<y;L++){let T=C[L],D=Array.isArray(T.value)?T.value:[T.value];for(let N=0,U=D.length;N<U;N++){let R=c(D[N]),O=_%x,z=O%R.boundary,j=O+z;_+=z,j!==0&&x-j<R.storage&&(_+=x-j),T.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=_,_+=R.storage}}}let S=_%x;S>0&&(_+=x-S),v.__size=_,v.__cache={}})(u),d=(function(v){let f=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Ct("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=f;let _=r.createBuffer(),x=v.__size,S=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,x,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,f,_),_})(u),i[u.id]=d,u.addEventListener("dispose",h));let g=p.program;n.updateUBOMapping(u,g);let m=t.render.frame;s[u.id]!==m&&((function(v){let f=i[v.id],_=v.uniforms,x=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,f);for(let S=0,M=_.length;S<M;S++){let E=Array.isArray(_[S])?_[S]:[_[S]];for(let C=0,L=E.length;C<L;C++){let y=E[C];if(l(y,S,C,x)===!0){let T=y.__offset,D=Array.isArray(y.value)?y.value:[y.value],N=0;for(let U=0;U<D.length;U++){let R=D[U],O=c(R);typeof R=="number"||typeof R=="boolean"?(y.__data[0]=R,r.bufferSubData(r.UNIFORM_BUFFER,T+N,y.__data)):R.isMatrix3?(y.__data[0]=R.elements[0],y.__data[1]=R.elements[1],y.__data[2]=R.elements[2],y.__data[3]=0,y.__data[4]=R.elements[3],y.__data[5]=R.elements[4],y.__data[6]=R.elements[5],y.__data[7]=0,y.__data[8]=R.elements[6],y.__data[9]=R.elements[7],y.__data[10]=R.elements[8],y.__data[11]=0):(R.toArray(y.__data,N),N+=O.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,T,y.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=m)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var tf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null,Ho=class{constructor(t={}){let{canvas:e=ad(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:d=dn}=t,g;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let m=d,v=new Set([_c,gc,Do]),f=new Set([dn,di,$r,Qr,Ro,Po]),_=new Uint32Array(4),x=new Int32Array(4),S=null,M=null,E=[],C=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Le;let D=0,N=0,U=null,R=-1,O=null,z=new de,j=new de,ot=null,ut=new Pt(0),$=0,G=e.width,q=e.height,Z=1,et=null,it=null,dt=new de(0,0,G,q),St=new de(0,0,G,q),A=!1,w=new Ai,H=!1,k=!1,b=new Vt,F=new I,V=new de,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function tt(){return U===null?Z:1}let J,lt,rt,ht,ct,mt,Nt,Xt,ie,Qt,xt,kt,se,Ie,_t,Ht,jt,hr,Oi,Je,he,ve,ti,W=n;function Bi(P,Y){return e.getContext(P,Y)}try{let P={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",tl,!1),e.addEventListener("webglcontextrestored",Lh,!1),e.addEventListener("webglcontextcreationerror",Nh,!1),W===null){let Y="webgl2";if(W=Bi(Y,P),W===null)throw Bi(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw Ct("WebGLRenderer: "+P.message),P}function ls(){J=new A0(W),J.init(),he=new Jm(W,J),lt=new b0(W,J,t,he),rt=new Ym(W,J),lt.reversedDepthBuffer&&p&&rt.buffers.depth.setReversed(!0),ht=new P0(W),ct=new Om,mt=new Zm(W,J,rt,ct,lt,he,ht),Nt=new w0(y),Xt=new v0(W),ve=new M0(W,Xt),ie=new C0(W,Xt,ht,ve),Qt=new D0(W,ie,Xt,ve,ht),hr=new I0(W,lt,mt),_t=new E0(ct),xt=new Fm(y,Nt,J,lt,ve,_t),kt=new $m(y,ct),se=new zm,Ie=new Wm(J),jt=new x0(y,Nt,rt,Qt,g,l),Ht=new qm(y,Qt,lt),ti=new Qm(W,ht,lt,rt),Oi=new S0(W,J,ht),Je=new R0(W,J,ht),ht.programs=xt.programs,y.capabilities=lt,y.extensions=J,y.properties=ct,y.renderLists=se,y.shadowMap=Ht,y.state=rt,y.info=ht}ls(),m!==dn&&(L=new N0(m,e.width,e.height,i,s));let ye=new gh(y,W);function tl(P){P.preventDefault(),Kc("WebGLRenderer: Context Lost."),T=!0}function Lh(){Kc("WebGLRenderer: Context Restored."),T=!1;let P=ht.autoReset,Y=Ht.enabled,K=Ht.autoUpdate,at=Ht.needsUpdate,nt=Ht.type;ls(),ht.autoReset=P,Ht.enabled=Y,Ht.autoUpdate=K,Ht.needsUpdate=at,Ht.type=nt}function Nh(P){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Uh(P){let Y=P.target;Y.removeEventListener("dispose",Uh),(function(K){(function(at){let nt=ct.get(at).programs;nt!==void 0&&(nt.forEach(function(pt){xt.releaseProgram(pt)}),at.isShaderMaterial&&xt.releaseShaderCache(at))})(K),ct.remove(K)})(Y)}function Fh(P,Y,K){P.transparent===!0&&P.side===ke&&P.forceSinglePass===!1?(P.side=Xe,P.needsUpdate=!0,oa(P,Y,K),P.side=Zr,P.needsUpdate=!0,oa(P,Y,K),P.side=ke):oa(P,Y,K)}this.xr=ye,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let P=J.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=J.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(P){P!==void 0&&(Z=P,this.setSize(G,q,!1))},this.getSize=function(P){return P.set(G,q)},this.setSize=function(P,Y,K=!0){ye.isPresenting?Rt("WebGLRenderer: Can't change size while VR device is presenting."):(G=P,q=Y,e.width=Math.floor(P*Z),e.height=Math.floor(Y*Z),K===!0&&(e.style.width=P+"px",e.style.height=Y+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,Y))},this.getDrawingBufferSize=function(P){return P.set(G*Z,q*Z).floor()},this.setDrawingBufferSize=function(P,Y,K){G=P,q=Y,Z=K,e.width=Math.floor(P*K),e.height=Math.floor(Y*K),this.setViewport(0,0,P,Y)},this.setEffects=function(P){if(m!==dn){if(P){for(let Y=0;Y<P.length;Y++)if(P[Y].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])}else console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(P){return P.copy(z)},this.getViewport=function(P){return P.copy(dt)},this.setViewport=function(P,Y,K,at){P.isVector4?dt.set(P.x,P.y,P.z,P.w):dt.set(P,Y,K,at),rt.viewport(z.copy(dt).multiplyScalar(Z).round())},this.getScissor=function(P){return P.copy(St)},this.setScissor=function(P,Y,K,at){P.isVector4?St.set(P.x,P.y,P.z,P.w):St.set(P,Y,K,at),rt.scissor(j.copy(St).multiplyScalar(Z).round())},this.getScissorTest=function(){return A},this.setScissorTest=function(P){rt.setScissorTest(A=P)},this.setOpaqueSort=function(P){et=P},this.setTransparentSort=function(P){it=P},this.getClearColor=function(P){return P.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,K=!0){let at=0;if(P){let nt=!1;if(U!==null){let pt=U.texture.format;nt=v.has(pt)}if(nt){let pt=U.texture.type,gt=f.has(pt),Et=jt.getClearColor(),Tt=jt.getClearAlpha(),Ut=Et.r,$t=Et.g,te=Et.b;gt?(_[0]=Ut,_[1]=$t,_[2]=te,_[3]=Tt,W.clearBufferuiv(W.COLOR,0,_)):(x[0]=Ut,x[1]=$t,x[2]=te,x[3]=Tt,W.clearBufferiv(W.COLOR,0,x))}else at|=W.COLOR_BUFFER_BIT}Y&&(at|=W.DEPTH_BUFFER_BIT),K&&(at|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&W.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tl,!1),e.removeEventListener("webglcontextrestored",Lh,!1),e.removeEventListener("webglcontextcreationerror",Nh,!1),jt.dispose(),se.dispose(),Ie.dispose(),ct.dispose(),Nt.dispose(),Qt.dispose(),ve.dispose(),ti.dispose(),xt.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Oh),ye.removeEventListener("sessionend",Bh),zi.stop()},this.renderBufferDirect=function(P,Y,K,at,nt,pt){Y===null&&(Y=X);let gt=nt.isMesh&&nt.matrixWorld.determinant()<0,Et=(function(Kt,me,Be,Ft,Bt){me.isScene!==!0&&(me=X),mt.resetTextureUnits();let En=me.fog,il=Ft.isMeshStandardMaterial||Ft.isMeshLambertMaterial||Ft.isMeshPhongMaterial?me.environment:null,la=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:qi,cs=Ft.isMeshStandardMaterial||Ft.isMeshLambertMaterial&&!Ft.envMap||Ft.isMeshPhongMaterial&&!Ft.envMap,Nn=Nt.get(Ft.envMap||il,cs),ur=Ft.vertexColors===!0&&!!Be.attributes.color&&Be.attributes.color.itemSize===4,ei=!!Be.attributes.tangent&&(!!Ft.normalMap||Ft.anisotropy>0),rl=!!Be.morphAttributes.position,dr=!!Be.morphAttributes.normal,Dp=!!Be.morphAttributes.color,Wh=In;Ft.toneMapped&&(U!==null&&U.isXRRenderTarget!==!0||(Wh=y.toneMapping));let Xh=Be.morphAttributes.position||Be.morphAttributes.normal||Be.morphAttributes.color,Lp=Xh!==void 0?Xh.length:0,Zt=ct.get(Ft),ki=M.state.lights;if(H===!0&&(k===!0||Kt!==O)){let fn=Kt===O&&Ft.id===R;_t.setState(Ft,Kt,fn)}let Tn=!1;Ft.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==ki.state.version||Zt.outputColorSpace!==la||Bt.isBatchedMesh&&Zt.batching===!1?Tn=!0:Bt.isBatchedMesh||Zt.batching!==!0?Bt.isBatchedMesh&&Zt.batchingColor===!0&&Bt.colorTexture===null||Bt.isBatchedMesh&&Zt.batchingColor===!1&&Bt.colorTexture!==null||Bt.isInstancedMesh&&Zt.instancing===!1?Tn=!0:Bt.isInstancedMesh||Zt.instancing!==!0?Bt.isSkinnedMesh&&Zt.skinning===!1?Tn=!0:Bt.isSkinnedMesh||Zt.skinning!==!0?Bt.isInstancedMesh&&Zt.instancingColor===!0&&Bt.instanceColor===null||Bt.isInstancedMesh&&Zt.instancingColor===!1&&Bt.instanceColor!==null||Bt.isInstancedMesh&&Zt.instancingMorph===!0&&Bt.morphTexture===null||Bt.isInstancedMesh&&Zt.instancingMorph===!1&&Bt.morphTexture!==null||Zt.envMap!==Nn||Ft.fog===!0&&Zt.fog!==En?Tn=!0:Zt.numClippingPlanes===void 0||Zt.numClippingPlanes===_t.numPlanes&&Zt.numIntersection===_t.numIntersection?(Zt.vertexAlphas!==ur||Zt.vertexTangents!==ei||Zt.morphTargets!==rl||Zt.morphNormals!==dr||Zt.morphColors!==Dp||Zt.toneMapping!==Wh||Zt.morphTargetsCount!==Lp)&&(Tn=!0):Tn=!0:Tn=!0:Tn=!0:Tn=!0:(Tn=!0,Zt.__version=Ft.version);let Gi=Zt.currentProgram;Tn===!0&&(Gi=oa(Ft,me,Bt));let jh=!1,hs=!1,sl=!1,fe=Gi.getUniforms(),gi=Zt.uniforms;if(rt.useProgram(Gi.program)&&(jh=!0,hs=!0,sl=!0),Ft.id!==R&&(R=Ft.id,hs=!0),jh||O!==Kt){rt.buffers.depth.getReversed()&&Kt.reversedDepth!==!0&&(Kt._reversedDepth=!0,Kt.updateProjectionMatrix()),fe.setValue(W,"projectionMatrix",Kt.projectionMatrix),fe.setValue(W,"viewMatrix",Kt.matrixWorldInverse);let fn=fe.map.cameraPosition;fn!==void 0&&fn.setValue(W,F.setFromMatrixPosition(Kt.matrixWorld)),lt.logarithmicDepthBuffer&&fe.setValue(W,"logDepthBufFC",2/(Math.log(Kt.far+1)/Math.LN2)),(Ft.isMeshPhongMaterial||Ft.isMeshToonMaterial||Ft.isMeshLambertMaterial||Ft.isMeshBasicMaterial||Ft.isMeshStandardMaterial||Ft.isShaderMaterial)&&fe.setValue(W,"isOrthographic",Kt.isOrthographicCamera===!0),O!==Kt&&(O=Kt,hs=!0,sl=!0)}if(Zt.needsLights&&(ki.state.directionalShadowMap.length>0&&fe.setValue(W,"directionalShadowMap",ki.state.directionalShadowMap,mt),ki.state.spotShadowMap.length>0&&fe.setValue(W,"spotShadowMap",ki.state.spotShadowMap,mt),ki.state.pointShadowMap.length>0&&fe.setValue(W,"pointShadowMap",ki.state.pointShadowMap,mt)),Bt.isSkinnedMesh){fe.setOptional(W,Bt,"bindMatrix"),fe.setOptional(W,Bt,"bindMatrixInverse");let fn=Bt.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),fe.setValue(W,"boneTexture",fn.boneTexture,mt))}Bt.isBatchedMesh&&(fe.setOptional(W,Bt,"batchingTexture"),fe.setValue(W,"batchingTexture",Bt._matricesTexture,mt),fe.setOptional(W,Bt,"batchingIdTexture"),fe.setValue(W,"batchingIdTexture",Bt._indirectTexture,mt),fe.setOptional(W,Bt,"batchingColorTexture"),Bt._colorsTexture!==null&&fe.setValue(W,"batchingColorTexture",Bt._colorsTexture,mt));let al=Be.morphAttributes;al.position===void 0&&al.normal===void 0&&al.color===void 0||hr.update(Bt,Be,Gi),(hs||Zt.receiveShadow!==Bt.receiveShadow)&&(Zt.receiveShadow=Bt.receiveShadow,fe.setValue(W,"receiveShadow",Bt.receiveShadow)),(Ft.isMeshStandardMaterial||Ft.isMeshLambertMaterial||Ft.isMeshPhongMaterial)&&Ft.envMap===null&&me.environment!==null&&(gi.envMapIntensity.value=me.environmentIntensity),gi.dfgLUT!==void 0&&(gi.dfgLUT.value=(jn===null&&(jn=new Cs(tf,16,16,ts,Xn),jn.name="DFG_LUT",jn.minFilter=We,jn.magFilter=We,jn.wrapS=wi,jn.wrapT=wi,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn)),hs&&(fe.setValue(W,"toneMappingExposure",y.toneMappingExposure),Zt.needsLights&&(wn=sl,(Un=gi).ambientLightColor.needsUpdate=wn,Un.lightProbe.needsUpdate=wn,Un.directionalLights.needsUpdate=wn,Un.directionalLightShadows.needsUpdate=wn,Un.pointLights.needsUpdate=wn,Un.pointLightShadows.needsUpdate=wn,Un.spotLights.needsUpdate=wn,Un.spotLightShadows.needsUpdate=wn,Un.rectAreaLights.needsUpdate=wn,Un.hemisphereLights.needsUpdate=wn),En&&Ft.fog===!0&&kt.refreshFogUniforms(gi,En),kt.refreshMaterialUniforms(gi,Ft,Z,q,M.state.transmissionRenderTarget[Kt.id]),ns.upload(W,Vh(Zt),gi,mt));var Un,wn;if(Ft.isShaderMaterial&&Ft.uniformsNeedUpdate===!0&&(ns.upload(W,Vh(Zt),gi,mt),Ft.uniformsNeedUpdate=!1),Ft.isSpriteMaterial&&fe.setValue(W,"center",Bt.center),fe.setValue(W,"modelViewMatrix",Bt.modelViewMatrix),fe.setValue(W,"normalMatrix",Bt.normalMatrix),fe.setValue(W,"modelMatrix",Bt.matrixWorld),Ft.isShaderMaterial||Ft.isRawShaderMaterial){let fn=Ft.uniformsGroups;for(let ol=0,Np=fn.length;ol<Np;ol++){let qh=fn[ol];ti.update(qh,Gi),ti.bind(qh,Gi)}}return Gi})(P,Y,K,at,nt);rt.setMaterial(at,gt);let Tt=K.index,Ut=1;if(at.wireframe===!0){if(Tt=ie.getWireframeAttribute(K),Tt===void 0)return;Ut=2}let $t=K.drawRange,te=K.attributes.position,It=$t.start*Ut,ne=($t.start+$t.count)*Ut;pt!==null&&(It=Math.max(It,pt.start*Ut),ne=Math.min(ne,(pt.start+pt.count)*Ut)),Tt!==null?(It=Math.max(It,0),ne=Math.min(ne,Tt.count)):te!=null&&(It=Math.max(It,0),ne=Math.min(ne,te.count));let we=ne-It;if(we<0||we===1/0)return;let be;ve.setup(nt,at,Et,K,Tt);let pe=Oi;if(Tt!==null&&(be=Xt.get(Tt),pe=Je,pe.setIndex(be)),nt.isMesh)at.wireframe===!0?(rt.setLineWidth(at.wireframeLinewidth*tt()),pe.setMode(W.LINES)):pe.setMode(W.TRIANGLES);else if(nt.isLine){let Kt=at.linewidth;Kt===void 0&&(Kt=1),rt.setLineWidth(Kt*tt()),nt.isLineSegments?pe.setMode(W.LINES):nt.isLineLoop?pe.setMode(W.LINE_LOOP):pe.setMode(W.LINE_STRIP)}else nt.isPoints?pe.setMode(W.POINTS):nt.isSprite&&pe.setMode(W.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)Es("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))pe.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Kt=nt._multiDrawStarts,me=nt._multiDrawCounts,Be=nt._multiDrawCount,Ft=Tt?Xt.get(Tt).bytesPerElement:1,Bt=ct.get(at).currentProgram.getUniforms();for(let En=0;En<Be;En++)Bt.setValue(W,"_gl_DrawID",En),pe.render(Kt[En]/Ft,me[En])}else if(nt.isInstancedMesh)pe.renderInstances(It,we,nt.count);else if(K.isInstancedBufferGeometry){let Kt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,me=Math.min(K.instanceCount,Kt);pe.renderInstances(It,we,me)}else pe.render(It,we)},this.compile=function(P,Y,K=null){K===null&&(K=P),M=Ie.get(K),M.init(Y),C.push(M),K.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Y.layers)&&(M.pushLight(nt),nt.castShadow&&M.pushShadow(nt))}),P!==K&&P.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Y.layers)&&(M.pushLight(nt),nt.castShadow&&M.pushShadow(nt))}),M.setupLights();let at=new Set;return P.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let pt=nt.material;if(pt)if(Array.isArray(pt))for(let gt=0;gt<pt.length;gt++){let Et=pt[gt];Fh(Et,K,nt),at.add(Et)}else Fh(pt,K,nt),at.add(pt)}),M=C.pop(),at},this.compileAsync=function(P,Y,K=null){let at=this.compile(P,Y,K);return new Promise(nt=>{function pt(){at.forEach(function(gt){ct.get(gt).currentProgram.isReady()&&at.delete(gt)}),at.size!==0?setTimeout(pt,10):nt(P)}J.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let el=null;function Oh(){zi.stop()}function Bh(){zi.start()}let zi=new Bd;function nl(P,Y,K,at){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)M.pushLight(P),P.castShadow&&M.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||w.intersectsSprite(P)){at&&V.setFromMatrixPosition(P.matrixWorld).applyMatrix4(b);let pt=Qt.update(P),gt=P.material;gt.visible&&S.push(P,pt,gt,K,V.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||w.intersectsObject(P))){let pt=Qt.update(P),gt=P.material;if(at&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),V.copy(P.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),V.copy(pt.boundingSphere.center)),V.applyMatrix4(P.matrixWorld).applyMatrix4(b)),Array.isArray(gt)){let Et=pt.groups;for(let Tt=0,Ut=Et.length;Tt<Ut;Tt++){let $t=Et[Tt],te=gt[$t.materialIndex];te&&te.visible&&S.push(P,pt,te,K,V.z,$t)}}else gt.visible&&S.push(P,pt,gt,K,V.z,null)}}let nt=P.children;for(let pt=0,gt=nt.length;pt<gt;pt++)nl(nt[pt],Y,K,at)}function zh(P,Y,K,at){let{opaque:nt,transmissive:pt,transparent:gt}=P;M.setupLightsView(K),H===!0&&_t.setGlobalState(y.clippingPlanes,K),at&&rt.viewport(z.copy(at)),nt.length>0&&aa(nt,Y,K),pt.length>0&&aa(pt,Y,K),gt.length>0&&aa(gt,Y,K),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function kh(P,Y,K,at){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[at.id]===void 0){let te=J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[at.id]=new cn(1,1,{generateMipmaps:!0,type:te?Xn:dn,minFilter:er,samples:Math.max(4,lt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let nt=M.state.transmissionRenderTarget[at.id],pt=at.viewport||z;nt.setSize(pt.z*y.transmissionResolutionScale,pt.w*y.transmissionResolutionScale);let gt=y.getRenderTarget(),Et=y.getActiveCubeFace(),Tt=y.getActiveMipmapLevel();y.setRenderTarget(nt),y.getClearColor(ut),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),Q&&jt.render(K);let Ut=y.toneMapping;y.toneMapping=In;let $t=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),M.setupLightsView(at),H===!0&&_t.setGlobalState(y.clippingPlanes,at),aa(P,K,at),mt.updateMultisampleRenderTarget(nt),mt.updateRenderTargetMipmap(nt),J.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let It=0,ne=Y.length;It<ne;It++){let we=Y[It],{object:be,geometry:pe,material:Kt,group:me}=we;if(Kt.side===ke&&be.layers.test(at.layers)){let Be=Kt.side;Kt.side=Xe,Kt.needsUpdate=!0,Gh(be,K,at,pe,Kt,me),Kt.side=Be,Kt.needsUpdate=!0,te=!0}}te===!0&&(mt.updateMultisampleRenderTarget(nt),mt.updateRenderTargetMipmap(nt))}y.setRenderTarget(gt,Et,Tt),y.setClearColor(ut,$),$t!==void 0&&(at.viewport=$t),y.toneMapping=Ut}function aa(P,Y,K){let at=Y.isScene===!0?Y.overrideMaterial:null;for(let nt=0,pt=P.length;nt<pt;nt++){let gt=P[nt],{object:Et,geometry:Tt,group:Ut}=gt,$t=gt.material;$t.allowOverride===!0&&at!==null&&($t=at),Et.layers.test(K.layers)&&Gh(Et,Y,K,Tt,$t,Ut)}}function Gh(P,Y,K,at,nt,pt){P.onBeforeRender(y,Y,K,at,nt,pt),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),nt.onBeforeRender(y,Y,K,at,P,pt),nt.transparent===!0&&nt.side===ke&&nt.forceSinglePass===!1?(nt.side=Xe,nt.needsUpdate=!0,y.renderBufferDirect(K,Y,at,nt,P,pt),nt.side=Zr,nt.needsUpdate=!0,y.renderBufferDirect(K,Y,at,nt,P,pt),nt.side=ke):y.renderBufferDirect(K,Y,at,nt,P,pt),P.onAfterRender(y,Y,K,at,nt,pt)}function oa(P,Y,K){Y.isScene!==!0&&(Y=X);let at=ct.get(P),nt=M.state.lights,pt=M.state.shadowsArray,gt=nt.state.version,Et=xt.getParameters(P,nt.state,pt,Y,K),Tt=xt.getProgramCacheKey(Et),Ut=at.programs;at.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Y.environment:null,at.fog=Y.fog;let $t=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;at.envMap=Nt.get(P.envMap||at.environment,$t),at.envMapRotation=at.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,Ut===void 0&&(P.addEventListener("dispose",Uh),Ut=new Map,at.programs=Ut);let te=Ut.get(Tt);if(te!==void 0){if(at.currentProgram===te&&at.lightsStateVersion===gt)return Hh(P,Et),te}else Et.uniforms=xt.getUniforms(P),P.onBeforeCompile(Et,y),te=xt.acquireProgram(Et,Tt),Ut.set(Tt,te),at.uniforms=Et.uniforms;let It=at.uniforms;return(P.isShaderMaterial||P.isRawShaderMaterial)&&P.clipping!==!0||(It.clippingPlanes=_t.uniform),Hh(P,Et),at.needsLights=(function(ne){return ne.isMeshLambertMaterial||ne.isMeshToonMaterial||ne.isMeshPhongMaterial||ne.isMeshStandardMaterial||ne.isShadowMaterial||ne.isShaderMaterial&&ne.lights===!0})(P),at.lightsStateVersion=gt,at.needsLights&&(It.ambientLightColor.value=nt.state.ambient,It.lightProbe.value=nt.state.probe,It.directionalLights.value=nt.state.directional,It.directionalLightShadows.value=nt.state.directionalShadow,It.spotLights.value=nt.state.spot,It.spotLightShadows.value=nt.state.spotShadow,It.rectAreaLights.value=nt.state.rectArea,It.ltc_1.value=nt.state.rectAreaLTC1,It.ltc_2.value=nt.state.rectAreaLTC2,It.pointLights.value=nt.state.point,It.pointLightShadows.value=nt.state.pointShadow,It.hemisphereLights.value=nt.state.hemi,It.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,It.spotLightMatrix.value=nt.state.spotLightMatrix,It.spotLightMap.value=nt.state.spotLightMap,It.pointShadowMatrix.value=nt.state.pointShadowMatrix),at.currentProgram=te,at.uniformsList=null,te}function Vh(P){if(P.uniformsList===null){let Y=P.currentProgram.getUniforms();P.uniformsList=ns.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function Hh(P,Y){let K=ct.get(P);K.outputColorSpace=Y.outputColorSpace,K.batching=Y.batching,K.batchingColor=Y.batchingColor,K.instancing=Y.instancing,K.instancingColor=Y.instancingColor,K.instancingMorph=Y.instancingMorph,K.skinning=Y.skinning,K.morphTargets=Y.morphTargets,K.morphNormals=Y.morphNormals,K.morphColors=Y.morphColors,K.morphTargetsCount=Y.morphTargetsCount,K.numClippingPlanes=Y.numClippingPlanes,K.numIntersection=Y.numClipIntersection,K.vertexAlphas=Y.vertexAlphas,K.vertexTangents=Y.vertexTangents,K.toneMapping=Y.toneMapping}zi.setAnimationLoop(function(P){el&&el(P)}),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(P){el=P,ye.setAnimationLoop(P),P===null?zi.stop():zi.start()},ye.addEventListener("sessionstart",Oh),ye.addEventListener("sessionend",Bh),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0)return void Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;let K=ye.enabled===!0&&ye.isPresenting===!0,at=L!==null&&(U===null||K)&&L.begin(y,U);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ye.enabled!==!0||ye.isPresenting!==!0||L!==null&&L.isCompositing()!==!1||(ye.cameraAutoUpdate===!0&&ye.updateCamera(Y),Y=ye.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,Y,U),M=Ie.get(P,C.length),M.init(Y),C.push(M),b.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),w.setFromProjectionMatrix(b,ci,Y.reversedDepth),k=this.localClippingEnabled,H=_t.init(this.clippingPlanes,k),S=se.get(P,E.length),S.init(),E.push(S),ye.enabled===!0&&ye.isPresenting===!0){let pt=y.xr.getDepthSensingMesh();pt!==null&&nl(pt,Y,-1/0,y.sortObjects)}nl(P,Y,0,y.sortObjects),S.finish(),y.sortObjects===!0&&S.sort(et,it),Q=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Q&&jt.addToRenderList(S,P),this.info.render.frame++,H===!0&&_t.beginShadows();let nt=M.state.shadowsArray;if(Ht.render(nt,P,Y),H===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset(),(at&&L.hasRenderPass())===!1){let pt=S.opaque,gt=S.transmissive;if(M.setupLights(),Y.isArrayCamera){let Et=Y.cameras;if(gt.length>0)for(let Tt=0,Ut=Et.length;Tt<Ut;Tt++)kh(pt,gt,P,Et[Tt]);Q&&jt.render(P);for(let Tt=0,Ut=Et.length;Tt<Ut;Tt++){let $t=Et[Tt];zh(S,P,$t,$t.viewport)}}else gt.length>0&&kh(pt,gt,P,Y),Q&&jt.render(P),zh(S,P,Y)}U!==null&&N===0&&(mt.updateMultisampleRenderTarget(U),mt.updateRenderTargetMipmap(U)),at&&L.end(y),P.isScene===!0&&P.onAfterRender(y,P,Y),ve.resetDefaultState(),R=-1,O=null,C.pop(),C.length>0?(M=C[C.length-1],H===!0&&_t.setGlobalState(y.clippingPlanes,M.state.camera)):M=null,E.pop(),S=E.length>0?E[E.length-1]:null},this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(P,Y,K){let at=ct.get(P);at.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),ct.get(P.texture).__webglTexture=Y,ct.get(P.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:K,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){let K=ct.get(P);K.__webglFramebuffer=Y,K.__useDefaultFramebuffer=Y===void 0};let Rp=W.createFramebuffer();this.setRenderTarget=function(P,Y=0,K=0){U=P,D=Y,N=K;let at=null,nt=!1,pt=!1;if(P){let gt=ct.get(P);if(gt.__useDefaultFramebuffer!==void 0)return rt.bindFramebuffer(W.FRAMEBUFFER,gt.__webglFramebuffer),z.copy(P.viewport),j.copy(P.scissor),ot=P.scissorTest,rt.viewport(z),rt.scissor(j),rt.setScissorTest(ot),void(R=-1);if(gt.__webglFramebuffer===void 0)mt.setupRenderTarget(P);else if(gt.__hasExternalTextures)mt.rebindTextures(P,ct.get(P.texture).__webglTexture,ct.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ut=P.depthTexture;if(gt.__boundDepthTexture!==Ut){if(Ut!==null&&ct.has(Ut)&&(P.width!==Ut.image.width||P.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(P)}}let Et=P.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(pt=!0);let Tt=ct.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(at=Array.isArray(Tt[Y])?Tt[Y][K]:Tt[Y],nt=!0):at=P.samples>0&&mt.useMultisampledRTT(P)===!1?ct.get(P).__webglMultisampledFramebuffer:Array.isArray(Tt)?Tt[K]:Tt,z.copy(P.viewport),j.copy(P.scissor),ot=P.scissorTest}else z.copy(dt).multiplyScalar(Z).floor(),j.copy(St).multiplyScalar(Z).floor(),ot=A;if(K!==0&&(at=Rp),rt.bindFramebuffer(W.FRAMEBUFFER,at)&&rt.drawBuffers(P,at),rt.viewport(z),rt.scissor(j),rt.setScissorTest(ot),nt){let gt=ct.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Y,gt.__webglTexture,K)}else if(pt){let gt=Y;for(let Et=0;Et<P.textures.length;Et++){let Tt=ct.get(P.textures[Et]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Et,Tt.__webglTexture,K,gt)}}else if(P!==null&&K!==0){let gt=ct.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,gt.__webglTexture,K)}R=-1},this.readRenderTargetPixels=function(P,Y,K,at,nt,pt,gt,Et=0){if(!P||!P.isWebGLRenderTarget)return void Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){rt.bindFramebuffer(W.FRAMEBUFFER,Tt);try{let Ut=P.textures[Et],$t=Ut.format,te=Ut.type;if(P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et),!lt.textureFormatReadable($t))return void Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(te))return void Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Y>=0&&Y<=P.width-at&&K>=0&&K<=P.height-nt&&W.readPixels(Y,K,at,nt,he.convert($t),he.convert(te),pt)}finally{let Ut=U!==null?ct.get(U).__webglFramebuffer:null;rt.bindFramebuffer(W.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(P,Y,K,at,nt,pt,gt,Et=0){if(!P||!P.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){if(Y>=0&&Y<=P.width-at&&K>=0&&K<=P.height-nt){rt.bindFramebuffer(W.FRAMEBUFFER,Tt);let Ut=P.textures[Et],$t=Ut.format,te=Ut.type;if(P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et),!lt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,It),W.bufferData(W.PIXEL_PACK_BUFFER,pt.byteLength,W.STREAM_READ),W.readPixels(Y,K,at,nt,he.convert($t),he.convert(te),0);let ne=U!==null?ct.get(U).__webglFramebuffer:null;rt.bindFramebuffer(W.FRAMEBUFFER,ne);let we=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await ld(W,we,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,It),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,pt),W.deleteBuffer(It),W.deleteSync(we),pt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,Y=null,K=0){let at=Math.pow(2,-K),nt=Math.floor(P.image.width*at),pt=Math.floor(P.image.height*at),gt=Y!==null?Y.x:0,Et=Y!==null?Y.y:0;mt.setTexture2D(P,0),W.copyTexSubImage2D(W.TEXTURE_2D,K,0,0,gt,Et,nt,pt),rt.unbindTexture()};let Pp=W.createFramebuffer(),Ip=W.createFramebuffer();this.copyTextureToTexture=function(P,Y,K=null,at=null,nt=0,pt=0){let gt,Et,Tt,Ut,$t,te,It,ne,we,be=P.isCompressedTexture?P.mipmaps[pt]:P.image;if(K!==null)gt=K.max.x-K.min.x,Et=K.max.y-K.min.y,Tt=K.isBox3?K.max.z-K.min.z:1,Ut=K.min.x,$t=K.min.y,te=K.isBox3?K.min.z:0;else{let Nn=Math.pow(2,-nt);gt=Math.floor(be.width*Nn),Et=Math.floor(be.height*Nn),Tt=P.isDataArrayTexture?be.depth:P.isData3DTexture?Math.floor(be.depth*Nn):1,Ut=0,$t=0,te=0}at!==null?(It=at.x,ne=at.y,we=at.z):(It=0,ne=0,we=0);let pe=he.convert(Y.format),Kt=he.convert(Y.type),me;Y.isData3DTexture?(mt.setTexture3D(Y,0),me=W.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(mt.setTexture2DArray(Y,0),me=W.TEXTURE_2D_ARRAY):(mt.setTexture2D(Y,0),me=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment);let Be=W.getParameter(W.UNPACK_ROW_LENGTH),Ft=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Bt=W.getParameter(W.UNPACK_SKIP_PIXELS),En=W.getParameter(W.UNPACK_SKIP_ROWS),il=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,be.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,be.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ut),W.pixelStorei(W.UNPACK_SKIP_ROWS,$t),W.pixelStorei(W.UNPACK_SKIP_IMAGES,te);let la=P.isDataArrayTexture||P.isData3DTexture,cs=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){let Nn=ct.get(P),ur=ct.get(Y),ei=ct.get(Nn.__renderTarget),rl=ct.get(ur.__renderTarget);rt.bindFramebuffer(W.READ_FRAMEBUFFER,ei.__webglFramebuffer),rt.bindFramebuffer(W.DRAW_FRAMEBUFFER,rl.__webglFramebuffer);for(let dr=0;dr<Tt;dr++)la&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ct.get(P).__webglTexture,nt,te+dr),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ct.get(Y).__webglTexture,pt,we+dr)),W.blitFramebuffer(Ut,$t,gt,Et,It,ne,gt,Et,W.DEPTH_BUFFER_BIT,W.NEAREST);rt.bindFramebuffer(W.READ_FRAMEBUFFER,null),rt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(nt!==0||P.isRenderTargetTexture||ct.has(P)){let Nn=ct.get(P),ur=ct.get(Y);rt.bindFramebuffer(W.READ_FRAMEBUFFER,Pp),rt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ip);for(let ei=0;ei<Tt;ei++)la?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Nn.__webglTexture,nt,te+ei):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Nn.__webglTexture,nt),cs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ur.__webglTexture,pt,we+ei):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ur.__webglTexture,pt),nt!==0?W.blitFramebuffer(Ut,$t,gt,Et,It,ne,gt,Et,W.COLOR_BUFFER_BIT,W.NEAREST):cs?W.copyTexSubImage3D(me,pt,It,ne,we+ei,Ut,$t,gt,Et):W.copyTexSubImage2D(me,pt,It,ne,Ut,$t,gt,Et);rt.bindFramebuffer(W.READ_FRAMEBUFFER,null),rt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else cs?P.isDataTexture||P.isData3DTexture?W.texSubImage3D(me,pt,It,ne,we,gt,Et,Tt,pe,Kt,be.data):Y.isCompressedArrayTexture?W.compressedTexSubImage3D(me,pt,It,ne,we,gt,Et,Tt,pe,be.data):W.texSubImage3D(me,pt,It,ne,we,gt,Et,Tt,pe,Kt,be):P.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,pt,It,ne,gt,Et,pe,Kt,be.data):P.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,pt,It,ne,be.width,be.height,pe,be.data):W.texSubImage2D(W.TEXTURE_2D,pt,It,ne,gt,Et,pe,Kt,be);W.pixelStorei(W.UNPACK_ROW_LENGTH,Be),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ft),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Bt),W.pixelStorei(W.UNPACK_SKIP_ROWS,En),W.pixelStorei(W.UNPACK_SKIP_IMAGES,il),pt===0&&Y.generateMipmaps&&W.generateMipmap(me),rt.unbindTexture()},this.initRenderTarget=function(P){ct.get(P).__webglFramebuffer===void 0&&mt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?mt.setTextureCube(P,0):P.isData3DTexture?mt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?mt.setTexture2DArray(P,0):mt.setTexture2D(P,0),rt.unbindTexture()},this.resetState=function(){D=0,N=0,U=null,rt.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Hd={type:"change"},vh={type:"start"},Xd={type:"end"},Xo=new Gn,Wd=new _n,ef=Math.cos(70*rr.DEG2RAD),Pe=new I,rn=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_h=1e-6,jo=class extends qs{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:Di.ROTATE,TWO:Di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Qe,this._lastTargetPosition=new I,this._quat=new Qe().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qr,this._sphericalDelta=new qr,this._scale=1,this._panOffset=new I,this._rotateStart=new st,this._rotateEnd=new st,this._rotateDelta=new st,this._panStart=new st,this._panEnd=new st,this._panDelta=new st,this._dollyStart=new st,this._dollyEnd=new st,this._dollyDelta=new st,this._dollyDirection=new I,this._mouse=new st,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=rf.bind(this),this._onPointerDown=nf.bind(this),this._onPointerUp=sf.bind(this),this._onContextMenu=df.bind(this),this._onMouseWheel=lf.bind(this),this._onKeyDown=cf.bind(this),this._onTouchStart=hf.bind(this),this._onTouchMove=uf.bind(this),this._onMouseDown=af.bind(this),this._onMouseMove=of.bind(this),this._interceptControlDown=pf.bind(this),this._interceptControlUp=mf.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Hd),this.update(),this.state=oe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=rn:n>Math.PI&&(n-=rn),i<-Math.PI?i+=rn:i>Math.PI&&(i-=rn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Pe.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Xo.origin.copy(this.object.position),Xo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xo.direction))<ef?this.object.lookAt(this.target):(Wd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xo.intersectPlane(Wd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>_h||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_h||this._lastTargetPosition.distanceToSquared(this.target)>_h?(this.dispatchEvent(Hd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?rn/60*this.autoRotateSpeed*t:rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Pe.copy(i).sub(this.target);let s=Pe.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new st,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function nf(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function rf(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function sf(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xd),this.state=oe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function af(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=oe.DOLLY;break;case Ii.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=oe.ROTATE}break;case Ii.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(vh)}function of(r){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function lf(r){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(r.preventDefault(),this.dispatchEvent(vh),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(Xd))}function cf(r){this.enabled!==!1&&this._handleKeyDown(r)}function hf(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Di.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=oe.TOUCH_ROTATE;break;case Di.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case Di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=oe.TOUCH_DOLLY_PAN;break;case Di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(vh)}function uf(r){switch(this._trackPointer(r),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=oe.NONE}}function df(r){this.enabled!==!1&&r.preventDefault()}function pf(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mf(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var qo=class extends Yi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Pn;t.deleteAttribute("uv");let e=new Hn({side:Xe}),n=new Hn,i=new Xs(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new ae(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Ps(t,n,6),o=new Ne;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ae(t,as(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ae(t,as(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ae(t,as(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ae(t,as(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let p=new ae(t,as(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let d=new ae(t,as(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function as(r){return new Vs({color:0,emissive:16777215,emissiveIntensity:r})}function jd(r,t){let e=new qo,n=new is(t),i=n.fromScene(e,.04);r.environment=i.texture,r.environmentIntensity=.5,e.dispose(),n.dispose();let s=new Ws(14216447,10389608,1.38),a=new Qi(16773332,2.35);a.position.set(-10,16,12),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.008,a.shadow.bias=-18e-5,a.shadow.radius=3,a.shadow.blurSamples=8;let o=new Qi(16771021,.36);o.position.set(6,3.2,8);let l=new Qi(16774110,.68);l.position.set(11,8,-12),r.add(s,a,a.target,o,l);function c(h){h?(r.environmentIntensity=.36,s.color.setHex(16758136),s.groundColor.setHex(5061436),s.intensity=1.18,a.color.setHex(16749639),a.intensity=2.48,a.position.set(-14,7.2,11),o.color.setHex(16757102),o.intensity=.32,l.color.setHex(16746043),l.intensity=.92):(r.environmentIntensity=.5,s.color.setHex(14216447),s.groundColor.setHex(10389608),s.intensity=1.38,a.color.setHex(16773332),a.intensity=2.35,a.position.set(-10,16,12),o.color.setHex(16771021),o.intensity=.36,l.color.setHex(16774110),l.intensity=.68)}return{key:a,fill:s,bounce:o,rim:l,setMood:c,dispose(){r.environment=null,i.dispose(),a.dispose(),o.dispose(),l.dispose(),r.remove(s,a,a.target,o,l)}}}var ff={"grandma-house":[24,17],"stone-gate":[16,15],"village-pump":[22,18],"general-store":[24,16],barbershop:[22,16],"rice-mill":[-26,18],"market-stall":[24,18],"market-arch":[18,13]};function qd(r){let[t,e]=(ff[r]||[22,16]).map(rr.degToRad);return new I(Math.sin(t)*Math.cos(e),Math.sin(e),Math.cos(t)*Math.cos(e))}function Yd(r){r.updateMatrixWorld(!0);let t=new Ae,e=new I,n=[];r.traverseVisible(f=>{if(!f.isMesh||f.material.transparent&&f.material.opacity<.4)return;let _=f.geometry.attributes.position,x=new Float32Array(_.count*3);for(let S=0;S<_.count;S++)e.fromBufferAttribute(_,S).applyMatrix4(f.matrixWorld),t.expandByPoint(e),e.toArray(x,S*3);n.push([x,f.geometry.index?.array])});let i=t.getSize(new I),s=t.getCenter(new I),a=Math.max(i.x,i.z,i.y*.48)*1.48,o=192,l=new Float32Array(o*o).fill(1/0);for(let[f,_]of n){let x=_?.length??f.length/3;for(let S=0;S<x;S+=3){let M=[0,1,2].map(z=>{let j=3*(_?_[S+z]:S+z);return[(f[j]-s.x)/a*o+o/2,(f[j+2]-s.z)/a*o+o/2,f[j+1]-t.min.y]}),[[E,C,L],[y,T,D],[N,U,R]]=M,O=(T-U)*(E-N)+(N-y)*(C-U);if(!(Math.abs(O)<1e-6))for(let z=Math.max(0,Math.floor(Math.min(C,T,U)));z<=Math.min(o-1,Math.ceil(Math.max(C,T,U)));z++)for(let j=Math.max(0,Math.floor(Math.min(E,y,N)));j<=Math.min(o-1,Math.ceil(Math.max(E,y,N)));j++){let ot=((T-U)*(j+.5-N)+(N-y)*(z+.5-U))/O,ut=((U-C)*(j+.5-N)+(E-N)*(z+.5-U))/O;if(ot<0||ut<0||ot+ut>1)continue;let $=z*o+j;l[$]=Math.min(l[$],L*ot+D*ut+R*(1-ot-ut))}}}let c=()=>{let f=document.createElement("canvas");return f.width=f.height=o,f},h=c(),u=c(),p=h.getContext("2d"),d=u.getContext("2d");for(let[f,_,x]of[[.035,.33,1.65],[.15,.24,4.2],[.4,.15,7.3],[1,.08,10.5]]){let S=p.createImageData(o,o);for(let M=0;M<l.length;M++){let E=Math.max(0,1-l[M]/(a*f));S.data[M*4+3]=255*_*E}p.putImageData(S,0,0),d.filter="blur("+x+"px)",d.drawImage(h,0,0)}let g=new ui(u),m=new Zi({map:g,transparent:!0,depthWrite:!1,toneMapped:!1}),v=new ae(new Vn(a,a),m);return v.rotation.x=-Math.PI/2,v.position.set(s.x,t.min.y-4e-4,s.z),{mesh:v,dispose(){v.removeFromParent(),v.geometry.dispose(),m.dispose(),g.dispose()}}}var Zd=new I;function gf(r){let t=1/0;return r.traverseVisible(e=>{if(!e.isMesh)return;let n=e.geometry.attributes.position;for(let i=0;i<n.count;i++)t=Math.min(t,Zd.fromBufferAttribute(n,i).applyMatrix4(e.matrixWorld).y)}),t}function Jd(r,t,e,n=0){r.updateMatrixWorld(!0);let i=r.children[0];if(!i)return;let s=i.worldToLocal(new Ae().setFromObject(r).getCenter(new I));i.traverse(o=>{!o.isGroup||o===i||(o.parent===i?o.position.sub(s).multiplyScalar(t).add(s):o.position.multiplyScalar(e))}),i.updateMatrixWorld(!0);let a=i.getWorldScale(Zd).y||1;for(let o of i.children){if(!o.isGroup||!o.visible)continue;let l=gf(o);l<n&&(o.position.y+=(n-l)/a,o.updateMatrixWorld(!0))}}var ay=2*Math.PI;function Kd(r,t){let e=r.width,n=r.height,i=document.createElement("canvas");i.width=e,i.height=n;let s=i.getContext("2d"),a=r.getContext("2d").getImageData(0,0,e,n).data,o=s.createImageData(e,n),l=o.data,c=(h,u)=>a[4*((u%n+n)%n*e+(h%e+e)%e)]/255;for(let h=0;h<n;h++)for(let u=0;u<e;u++){let p=c(u-1,h-1),d=c(u,h-1),g=c(u+1,h-1),m=c(u-1,h),v=c(u+1,h),f=c(u-1,h+1),_=c(u,h+1),x=c(u+1,h+1),S=g+2*v+x-(p+2*m+f),M=f+2*_+x-(p+2*d+g),E=-S*t,C=M*t,L=1,y=1/Math.hypot(E,C,L),T=4*(h*e+u);l[T]=Math.round((E*y*.5+.5)*255),l[T+1]=Math.round((C*y*.5+.5)*255),l[T+2]=Math.round((L*y*.5+.5)*255),l[T+3]=255}return s.putImageData(o,0,0),i}var ce=Math.PI*2,pi=r=>Math.max(0,Math.min(1,r)),Yo=r=>(r=pi(r),r*r*(3-2*r));var Ot=(r,t,e)=>{let n=pi((r-t)/(e-t));if(n<=0||n>=1)return 0;if(n<.34){let a=n/.34,o=1.4;return 1+(o+1)*(a-1)**3+o*(a-1)**2}if(n<.56)return 1;let i=(n-.56)/.44,s=1-i*i*(3-2*i);return Math.max(0,s+.08*Math.sin(ce*i)*(1-i))},qt=(r,t)=>Math.sin(ce*t*r),yh=r=>new I(...r),Yn='"Nanum Myeongjo","Noto Serif KR","Noto Serif CJK KR","AppleMyungjo","Batang",serif',Fe={beige:"#D8C9A8",olive:"#8A8F5A",wood:"#8B5E3C",galv:"#9AA0A3",stone:"#9C907B",rust:"#9A6342",soil:"#B6A083",cream:"#EFE7D2",darkWood:"#5A3E2A"},Mt=(r,t={})=>new Hn({color:r,roughness:.84,flatShading:!0,...t});function At(r,t,e=0,n=0,i=0){let s=new He;return s.name=t,s.position.set(e,n,i),r.add(s),s}function Zn(r,t,e,n=0,i=0,s=0){let a=typeof e=="object"?e:Mt(e),o=new ae(t,a);return o.position.set(n,i,s),o.castShadow=!0,o.receiveShadow=!0,o.name=r.name+"-surface-"+(r.children.length+1),r.add(o),o}var B=(r,t,e,n,i,s=0,a=0,o=0)=>Zn(r,new Pn(t,e,n),i,s,a,o),vt=(r,t,e,n,i,s=0,a=0,o=0,l=10)=>Zn(r,new Ji(t,e,n,l),i,s,a,o),Te=(r,t,e,n,i=0,s=0,a=0,o=8)=>Zn(r,new Ur(t,e,o),n,i,s,a);function Dt(r,t,e,n,i,s=0,a=0,o=0,l=10,c=5){let h=Zn(r,new Gr(1,l,c),i,s,a,o);return h.scale.set(t/2,e/2,n/2),h}function bt(r,t,e,n,i,s=6,a=n){let o=yh(t),l=yh(e),c=l.clone().sub(o),h=o.clone().lerp(l,.5),u=vt(r,a,n,c.length(),i,h.x,h.y,h.z,s);return c.lengthSq()>1e-8&&u.quaternion.setFromUnitVectors(new I(0,1,0),c.normalize()),u}function pn(r,t,e,n,i=14,s=5){return Zn(r,new Hr(new Or(t.map(yh)),i,e,s,!1),n)}var qe=(r,t,e,n=14,i=0,s=0,a=0)=>Zn(r,new kr(t.map(o=>new st(...o)),n),e,i,s,a),Ni=(r,t,e,n,i=0,s=0,a=0,o=16,l=5)=>Zn(r,new Vr(t,e,l,o),n,i,s,a);function Zo(r,t,e,n,i,s=0,a=0,o=0){let l=new Ki;l.moveTo(-t/2,0),l.lineTo(t/2,0),l.lineTo(0,e),l.closePath();let c=new zr(l,{depth:n,bevelEnabled:!1,steps:1});return c.translate(0,0,-n/2),Zn(r,c,i,s,a,o)}function Jn(r,t,e,n,i,s,a=0,o=0,l=0){let c=Math.max(4,i*2),h=Math.max(.016,n*.65),u=n*.5,p=[],d=[],g=[],m=S=>S%2===0?h:-h;for(let S=0;S<2;S++){let M=S===0?u:-u;for(let E=0;E<=1;E++){let C=(E===0?-.5:.5)*e;for(let L=0;L<=c;L++){let y=L/c,T=(-.5+y)*t;p.push(T,m(L)+M,C),d.push(y,E)}}}let v=c+1,f=0,_=v*2;for(let S=0;S<c;S++){let M=f+S,E=f+S+1,C=f+v+S,L=f+v+S+1;g.push(M,C,L,M,L,E);let y=_+S,T=_+S+1,D=_+v+S,N=_+v+S+1;g.push(y,N,D,y,T,N),g.push(M,E,T,M,T,y),g.push(C,N,L,C,D,N)}g.push(f,_,_+v,f,_+v,f+v),g.push(f+c,f+v+c,_+v+c,f+c,_+v+c,_+c);let x=new le;return x.setAttribute("position",new wt(p,3)),x.setAttribute("uv",new wt(d,2)),x.setIndex(g),x.computeVertexNormals(),Zn(r,x,s,a,o,l)}function Mh(r,t,e,n=.08,i=10,s=8,a,o=0,l=0,c=0){let h=[],u=[],p=[];for(let m=0;m<=s;m++){let v=m/s,f=(v-.5)*e;for(let _=0;_<=i;_++){let x=_/i,S=(x-.5)*t,M=Math.sin(x*Math.PI)*Math.sin(v*Math.PI),E=.01*Math.sin(x*Math.PI*5)*Math.sin(v*Math.PI),C=-n*M+E;h.push(S,C,f),u.push(x,v)}}let d=i+1;for(let m=0;m<s;m++)for(let v=0;v<i;v++){let f=m*d+v,_=f+1,x=f+d,S=x+1;p.push(f,x,S,f,S,_)}let g=new le;return g.setAttribute("position",new wt(h,3)),g.setAttribute("uv",new wt(u,2)),g.setIndex(p),g.computeVertexNormals(),Zn(r,g,a,o,l,c)}function Ye(){return null}function Ue(r,t=256,e={}){let n=document.createElement("canvas");n.width=n.height=t,r(n.getContext("2d"),t);let i=new ui(n);return i.colorSpace=e.linear?Ln:Le,e.repeat&&(i.wrapS=i.wrapT=Ti,i.repeat.set(e.repeat[0],e.repeat[1])),i.anisotropy=e.anisotropy??4,i.needsUpdate=!0,i}var Jt=r=>{let t=Math.max(0,Math.min(255,Math.round(r*255)));return`rgb(${t},${t},${t})`};function Ui(r,t,e,n,i={}){let s=i.repeat?{repeat:i.repeat}:{},a=Ue(t,r,s),o=Ue(e,r,{...s,linear:!0}),l=Ue(n,r,{...s,linear:!0}),c=Kd(l.image,i.normalStrength??1.5),h=new ui(c);h.colorSpace=Ln,i.repeat&&(h.wrapS=h.wrapT=Ti,h.repeat.set(i.repeat[0],i.repeat[1])),h.anisotropy=8,h.needsUpdate=!0;let u=i.normalScale??.65;return new Hn({color:i.tint??"#ffffff",map:a,roughnessMap:o,bumpMap:l,bumpScale:i.bumpScale??.018,normalMap:h,normalScale:new st(u,u),roughness:1,metalness:i.metalness??0,flatShading:i.flatShading??!0,...i.props||{}})}function Sh(r){let t=r>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function $d(r,t,e){let n=Sh(e),i=2+Math.floor(n()*2);for(let s=0;s<i;s++){let a=t*(.15+.7*n()),o=t*(.1+.6*n()),l=Math.PI*(.25+.5*n());r.beginPath(),r.moveTo(a,o);let c=2+Math.floor(n()*3);for(let h=0;h<c;h++){l+=(n()-.5)*1.4;let u=8+n()*22;a+=Math.cos(l)*u,o+=Math.sin(l)*u,r.lineTo(a,o)}r.stroke()}}var _f=0;function Fi(r="#DED0B2",t="#B5A37D",e={}){let n=9173+7919*_f++;return Ui(256,(i,s)=>{i.fillStyle=r,i.fillRect(0,0,s,s);for(let o=0;o<48;o++)i.fillStyle=o%3===0?"#EFE5CC":t,i.globalAlpha=.08+o%5*.03,i.beginPath(),i.arc(o*53%s,o*89%s,12+o%7*8,0,ce),i.fill();i.globalAlpha=.14,i.fillStyle=t;for(let o=0;o<14;o++){let l=(o*23+7)%s;i.fillRect(l,0,2+o%3,24+o%5*14)}i.globalAlpha=.24,i.strokeStyle="#8F7E5F",i.lineWidth=1.2,$d(i,s,n),i.globalAlpha=1;let a=i.createLinearGradient(0,s*.72,0,s);a.addColorStop(0,"rgba(95, 82, 62, 0)"),a.addColorStop(1,"rgba(95, 82, 62, 0.34)"),i.fillStyle=a,i.fillRect(0,s*.72,s,s*.28)},(i,s)=>{i.fillStyle=Jt(.9),i.fillRect(0,0,s,s);for(let a=0;a<42;a++)i.fillStyle=Jt(.84+a%4*.03),i.beginPath(),i.arc(a*47%s,a*71%s,14+a%5*6,0,ce),i.fill();i.fillStyle=Jt(.96),i.fillRect(0,s*.84,s,s*.16)},(i,s)=>{i.fillStyle=Jt(.5),i.fillRect(0,0,s,s);for(let a=0;a<180;a++)i.fillStyle=Jt(a%2===0?.62:.38),i.fillRect(a*37%s,a*59%s,3+a%4,2+a%3);i.strokeStyle=Jt(.18),i.lineWidth=2,$d(i,s,n)},{bumpScale:.018,...e})}function Me(r="#8B5E3C",t="#5C3A21",e={}){let n=e.planks??6;return Ui(256,(i,s)=>{let a=s/n;for(let o=0;o<n;o++)i.fillStyle=r,i.fillRect(0,o*a,s,a),i.fillStyle=o%2===0?"rgba(255,240,210,0.06)":"rgba(40,22,10,0.08)",i.fillRect(0,o*a,s,a);i.strokeStyle=t;for(let o=0;o<34;o++){i.globalAlpha=.18+o%4*.06,i.lineWidth=1.5+o%3;let l=o/34*s;i.beginPath(),i.moveTo(0,l),i.bezierCurveTo(s*.33,l+Math.sin(o)*7,s*.66,l-Math.cos(o)*7,s,l),i.stroke()}i.globalAlpha=1;for(let o=0;o<n;o++)i.fillStyle="rgba(38,22,12,0.45)",i.fillRect(0,o*a,s,2.5),i.fillStyle="rgba(235,210,175,0.14)",i.fillRect(0,o*a+2.5,s,2)},(i,s)=>{i.fillStyle=Jt(.78),i.fillRect(0,0,s,s);let a=s/n;for(let o=0;o<28;o++){i.strokeStyle=Jt(.68+o%3*.07),i.lineWidth=2;let l=o/28*s;i.beginPath(),i.moveTo(0,l),i.lineTo(s,l),i.stroke()}for(let o=0;o<n;o++)i.fillStyle=Jt(.94),i.fillRect(0,o*a,s,3)},(i,s)=>{i.fillStyle=Jt(.54),i.fillRect(0,0,s,s);let a=s/n;for(let o=0;o<34;o++){i.strokeStyle=Jt(o%2?.64:.44),i.lineWidth=1.5;let l=o/34*s;i.beginPath(),i.moveTo(0,l),i.bezierCurveTo(s*.35,l+Math.sin(o)*6,s*.7,l-Math.cos(o)*6,s,l),i.stroke()}for(let o=0;o<n;o++)i.fillStyle=Jt(.18),i.fillRect(0,o*a,s,3)},{bumpScale:.02,...e})}function Qd(r="#2E6896",t="#8C5435",e={}){return Ui(256,(n,i)=>{let s=n.createLinearGradient(0,0,0,i);s.addColorStop(0,r),s.addColorStop(.5,r),s.addColorStop(1,new Pt(r).multiplyScalar(.8).getStyle()),n.fillStyle=s,n.fillRect(0,0,i,i);for(let a=0;a<22;a++)n.fillStyle="rgba(220, 232, 240, 0.08)",n.beginPath(),n.arc(a*61%i,a*43%(i*.7),10+a%5*6,0,ce),n.fill();for(let a=0;a<10;a++){let o=(a*29+11)%i;n.fillStyle=t,n.globalAlpha=.28+a%3*.12,n.fillRect(o,i*.55+a%4*14,5+a%4*3,28+a%3*16)}n.globalAlpha=.22,n.fillStyle="#7C8556";for(let[a,o,l]of[[.18,.74,14],[.62,.81,18],[.86,.69,11]])n.beginPath(),n.ellipse(i*a,i*o,l*1.6,l,0,0,ce),n.fill();n.globalAlpha=.25,n.fillStyle="#5D6641",n.fillRect(0,i*.88,i,i*.12)},(n,i)=>{n.fillStyle=Jt(.9),n.fillRect(0,0,i,i);for(let s=0;s<10;s++)n.fillStyle=Jt(.95),n.fillRect((s*29+11)%i,i*.55+s%4*14,7,36);n.fillStyle=Jt(.55);for(let s=0;s<14;s++)n.fillRect(s*41%i,s*23%i,10,4)},(n,i)=>{n.fillStyle=Jt(.5),n.fillRect(0,0,i,i);for(let s=0;s<120;s++)n.fillStyle=Jt(s%2?.62:.36),n.fillRect(s*31%i,s*47%i,3,6)},{bumpScale:.016,metalness:.02,...e})}function tp(r="#965840",t="#BFB39B",e={}){return Ui(256,(n,i)=>{n.fillStyle=t,n.fillRect(0,0,i,i);let s=8,a=4,o=i/s,l=i/a;for(let h=0;h<s;h++){let u=h%2*(l*.5);for(let p=-1;p<=a;p++)n.fillStyle=(h+p)%3===0?"#7E4531":(h*3+p)%4===0?"#A56348":r,n.fillRect(p*l+u+3,h*o+3,l-6,o-6)}let c=n.createLinearGradient(0,0,0,i*.32);c.addColorStop(0,"rgba(35,30,26,0.34)"),c.addColorStop(1,"rgba(35,30,26,0)"),n.fillStyle=c,n.fillRect(0,0,i,i*.32)},(n,i)=>{n.fillStyle=Jt(.95),n.fillRect(0,0,i,i);let s=8,a=4,o=i/s,l=i/a;for(let c=0;c<s;c++){let h=c%2*(l*.5);for(let u=-1;u<=a;u++)n.fillStyle=Jt(.8+(c+u)%3*.04),n.fillRect(u*l+h+3,c*o+3,l-6,o-6)}},(n,i)=>{n.fillStyle=Jt(.22),n.fillRect(0,0,i,i);let s=8,a=4,o=i/s,l=i/a;for(let c=0;c<s;c++){let h=c%2*(l*.5);for(let u=-1;u<=a;u++)n.fillStyle=Jt(.76),n.fillRect(u*l+h+3,c*o+3,l-6,o-6)}},{bumpScale:.025,...e})}function ep(r="#DFD7C4",t="#9D9584",e=8,n=6,i={}){return Ui(256,(s,a)=>{s.fillStyle=t,s.fillRect(0,0,a,a);let o=a/e,l=a/n;for(let h=0;h<n;h++)for(let u=0;u<e;u++)s.fillStyle=(u+h)%3===0?"#D4CCB7":(u*2+h)%5===0?"#EAE3D2":r,s.fillRect(u*o+2.5,h*l+2.5,o-5,l-5);let c=s.createLinearGradient(0,a*.72,0,a);c.addColorStop(0,"rgba(70,62,48,0)"),c.addColorStop(1,"rgba(70,62,48,0.22)"),s.fillStyle=c,s.fillRect(0,a*.72,a,a*.28)},(s,a)=>{s.fillStyle=Jt(.92),s.fillRect(0,0,a,a);let o=a/e,l=a/n;for(let c=0;c<n;c++)for(let h=0;h<e;h++)s.fillStyle=Jt(.34+(h+c)%3*.04),s.fillRect(h*o+2.5,c*l+2.5,o-5,l-5)},(s,a)=>{s.fillStyle=Jt(.2),s.fillRect(0,0,a,a);let o=a/e,l=a/n;for(let c=0;c<n;c++)for(let h=0;h<e;h++)s.fillStyle=Jt(.75),s.fillRect(h*o+2.5,c*l+2.5,o-5,l-5)},{bumpScale:.018,...i})}function np(r="#B29F81",t="#877D6C",e={}){return Ui(256,(n,i)=>{n.fillStyle=r,n.fillRect(0,0,i,i);let s=Sh(4021),a=["#797062",t,"#9B917E","#8A8171"],o=6;for(;o<i;){let l=26+s()*14,c=-s()*20;for(;c<i;){let h=30+s()*26;n.fillStyle=a[Math.floor(s()*4)],n.beginPath(),n.ellipse(c+h/2,o+l/2,h/2-2.5,l/2-2.5,(s()-.5)*.3,0,ce),n.fill(),n.fillStyle="rgba(255,248,230,0.10)",n.beginPath(),n.ellipse(c+h/2-3,o+l/2-4,h/3,l/5,0,0,ce),n.fill(),c+=h}o+=l}n.fillStyle="rgba(84, 96, 52, 0.26)",n.fillRect(0,i*.82,i,i*.18)},(n,i)=>{n.fillStyle=Jt(.93),n.fillRect(0,0,i,i);for(let s=0;s<36;s++)n.fillStyle=Jt(.84+s%3*.04),n.beginPath(),n.arc(s*67%i,s*43%i,12,0,ce),n.fill()},(n,i)=>{n.fillStyle=Jt(.35),n.fillRect(0,0,i,i);for(let s=0;s<36;s++)n.fillStyle=Jt(.72),n.beginPath(),n.ellipse(s*67%i,s*43%i,13+s%5*3,9+s%4*3,0,0,ce),n.fill()},{bumpScale:.024,...e})}function ip(r="#2B857D",t={}){return Ui(256,(e,n)=>{e.fillStyle=r,e.fillRect(0,0,n,n),e.strokeStyle="rgba(255,255,255,0.08)",e.lineWidth=1;for(let s=0;s<n;s+=8)e.beginPath(),e.moveTo(s,0),e.lineTo(s,n),e.stroke(),e.beginPath(),e.moveTo(0,s),e.lineTo(n,s),e.stroke();e.strokeStyle="rgba(18, 52, 48, 0.18)",e.lineWidth=3;for(let s=0;s<5;s++)e.beginPath(),e.moveTo(0,30+s*48),e.lineTo(n,45+s*46),e.stroke();let i=e.createLinearGradient(0,n*.78,0,n);i.addColorStop(0,"rgba(92, 82, 64, 0)"),i.addColorStop(1,"rgba(92, 82, 64, 0.28)"),e.fillStyle=i,e.fillRect(0,n*.78,n,n*.22)},(e,n)=>{e.fillStyle=Jt(.68),e.fillRect(0,0,n,n),e.fillStyle=Jt(.88),e.fillRect(0,n*.84,n,n*.16)},(e,n)=>{e.fillStyle=Jt(.5),e.fillRect(0,0,n,n),e.strokeStyle=Jt(.62),e.lineWidth=1;for(let i=0;i<n;i+=8)e.beginPath(),e.moveTo(i,0),e.lineTo(i,n),e.stroke(),e.beginPath(),e.moveTo(0,i),e.lineTo(n,i),e.stroke()},{bumpScale:.012,props:{side:ke},...t})}function Oe(r="#969C9F",t={}){return Ui(256,(e,n)=>{e.fillStyle=r,e.fillRect(0,0,n,n);for(let i=0;i<70;i++)e.fillStyle=i%2===0?"rgba(235,240,244,0.09)":"rgba(65,70,74,0.08)",e.fillRect(i*37%n,i*53%n,10+i%5*3,10+i%4*3);for(let i=0;i<8;i++)e.fillStyle="rgba(146, 86, 48, 0.32)",e.fillRect((i*34+9)%n,i*41%n,4+i%3,26+i%4*14)},(e,n)=>{e.fillStyle=Jt(.48),e.fillRect(0,0,n,n);for(let i=0;i<8;i++)e.fillStyle=Jt(.86),e.fillRect((i*34+9)%n,i*41%n,6,30)},(e,n)=>{e.fillStyle=Jt(.5),e.fillRect(0,0,n,n);for(let i=0;i<60;i++)e.fillStyle=Jt(i%2?.58:.42),e.fillRect(i*37%n,i*53%n,8,8)},{bumpScale:.012,metalness:t.metalness??.34,...t})}function rp(r="#D45D2A",t="#EFE7D2",e=8){return Ue((n,i)=>{let s=i/e;for(let a=0;a<e;a++)n.fillStyle=a%2===0?r:t,n.fillRect(a*s,0,s+1,i);n.fillStyle="rgba(65, 45, 25, 0.16)",n.fillRect(0,i*.78,i,i*.22)})}function sp(){return Ue((r,t)=>{r.fillStyle="#EFE7D2",r.fillRect(0,0,t,t);let e=[["#CC3333",0],["#2E5E99",.34],["#CC3333",.68],["#2E5E99",1.02]];for(let[n,i]of e){r.fillStyle=n;let s=i*t;r.beginPath(),r.moveTo(s-t*.25,0),r.lineTo(s-t*.08,0),r.lineTo(s+t*.38,t),r.lineTo(s+t*.21,t),r.closePath(),r.fill()}})}function vf(r,t={}){let{bg:e="#EFE7D2",fg:n="#2B241D",border:i="#5A3E2A",vertical:s=!1,sub:a=""}=t;return Ue((o,l)=>{o.fillStyle=e,o.fillRect(0,0,l,l),o.fillStyle="rgba(130, 100, 65, 0.08)",o.fillRect(0,0,l,l*.16),o.fillRect(0,l*.84,l,l*.16),o.fillStyle="rgba(60, 42, 26, 0.06)";for(let c=44;c<l;c+=52)o.fillRect(0,c,l,2);for(let[c,h]of[[18,18],[l-18,18],[18,l-18],[l-18,l-18]]){let u=o.createRadialGradient(c,h,2,c,h,24);u.addColorStop(0,"rgba(130, 68, 32, 0.35)"),u.addColorStop(1,"rgba(130, 68, 32, 0)"),o.fillStyle=u,o.beginPath(),o.arc(c,h,24,0,ce),o.fill()}if(o.strokeStyle=i,o.lineWidth=11,o.strokeRect(10,10,l-20,l-20),o.lineWidth=3,o.strokeRect(22,22,l-44,l-44),o.textAlign="center",o.textBaseline="middle",s){let c=[...r],h=(l-64)/Math.max(1,c.length),u=Math.min(82,Math.floor(h*.85));o.font=`900 ${u}px ${Yn}`,c.forEach((p,d)=>{o.fillStyle="rgba(0,0,0,0.22)",o.fillText(p,l*.5+2,38+h*(d+.5),l-60),o.fillStyle=n,o.fillText(p,l*.5,36+h*(d+.5),l-60)})}else{o.save(),o.scale(1,a?1.35:1.72);let c=[...r].length,h=c<=3?68:c===4?54:44;o.font=`900 ${h}px ${Yn}`;let u=[...r],p=Sh([...r].reduce((_,x)=>_*31+x.charCodeAt(0),7)),d=u.map(_=>o.measureText(_).width),g=d.reduce((_,x)=>_+x,0),m=Math.min(1,(l-56)/g),v=a?l*.31:l*.295,f=l*.5-g*m/2;u.forEach((_,x)=>{let S=f+d[x]*m/2;f+=d[x]*m;let M=(p()-.5)*.052,E=1+(p()-.5)*.08;o.save(),o.translate(S,v),o.rotate(M),o.scale(m*E,E),o.fillStyle="rgba(0,0,0,0.22)",o.fillText(_,2,2),o.fillStyle=n,o.fillText(_,0,0),o.restore()}),o.restore(),a&&(o.fillStyle=n,o.font=`700 22px ${Yn}`,o.fillText(a,l*.5,l*.78,l-60))}})}function Se(r,t,e,n,i,s={},a=0,o=0,l=0){let c=At(r,"sign-"+t,a,o,l),h=s.frame??Fe.darkWood;B(c,e,n,i,h,0,0,0);let u=.036,p=i*.5+.008;B(c,e+.02,u,.026,h,0,n/2-u/2,p),B(c,e+.02,u,.026,h,0,-n/2+u/2,p),B(c,u,n,.026,h,-e/2+u/2,0,p),B(c,u,n,.026,h,e/2-u/2,0,p);let d=Mt("#ffffff",{map:vf(t,s),roughness:.72});B(c,e-.05,n-.05,.008,d,0,0,i*.5+.003);for(let g of[-1,1])for(let m of[-1,1])Dt(c,.026,.026,.022,Fe.rust,g*(e*.44),m*(n*.41),i*.5+.01,6,3);return c}function ap(r,t,e,n,i,s,a,o=0,l=0,c=0){let h=At(r,"win",o,l,c),u=Mt("#4c6068",{roughness:.24,metalness:.12});a?.(u,"#ffbe62",.92,"#2b3338",.06),B(h,t-.05,e-.05,.02,u,0,0,-.014);let p=.05;B(h,t,p,.075,s,0,e/2-p/2,.012),B(h,t,p,.075,s,0,-e/2+p/2,.012),B(h,p,e,.075,s,-t/2+p/2,0,.012),B(h,p,e,.075,s,t/2-p/2,0,.012);for(let d=1;d<n;d++){let g=-t/2+t*d/n;B(h,.024,e-p,.04,s,g,0,.008)}for(let d=1;d<i;d++){let g=-e/2+e*d/i;B(h,t-p,.024,.04,s,0,g,.008)}return B(h,t+.1,.055,.13,s,0,-e/2-.018,.04),h}function xe(r,t=0,e=0,n=0,i=1){let s=At(r,"tuft",t,e,n);return[[-.04,.13,.02,"#7E8552"],[.03,.16,-.02,"#8A8F5A"],[.01,.11,.04,"#6F7748"],[-.02,.1,-.03,"#919560"]].forEach(([o,l,c,h])=>{bt(s,[0,0,0],[o*i,l*i,c*i],.016*i,h,4,.002)}),s}function yt(r,t=.08){let e=r.geometry,n=e.attributes.position,i=[];for(let s=0;s<n.count;s++){let a=1-t*(.5+.5*Math.sin(n.getX(s)*163+n.getY(s)*91+n.getZ(s)*67));i.push(a,a,a)}return e.setAttribute("color",new wt(i,3)),Array.isArray(r.material)?r.material=r.material.map(s=>{let a=s.clone();return a.vertexColors=!0,a}):(r.material=r.material.clone(),r.material.vertexColors=!0),r}var xh=new WeakMap;function op(r,t=60){let e=xh.get(r);if(!e||!Number.isInteger(t)||t<1)throw new RangeError("Expected a live building API and positive integer steps");return e(t)}function Ze(r,t={}){let e=new He;e.name=r;let n=At(e,"motion"),i={},s=[];function a(c,h=n,u=0,p=0,d=0){return i[c]=At(h,c,u,p,d)}function o(c,h="#ffbe66",u=.85,p="#000000",d=0){let g=new Pt(p),m=new Pt(h);return c.emissive.copy(g),c.emissiveIntensity=d,s.push({material:c,dayColor:g,dayIntensity:d,duskColor:m,duskIntensity:u}),c}function l(c,h){let u=[],p=new Set,d=new Set,g=new Set,m=0;n.traverse(D=>{if(D.isGroup&&u.push([D,D.position.clone(),D.quaternion.clone(),D.scale.clone()]),!!D.isMesh){p.add(D.geometry),m+=(D.geometry.index?.count??D.geometry.attributes.position.count)/3;for(let N of[].concat(D.material)){d.add(N);for(let U of Object.values(N))U?.isTexture&&g.add(U)}}});let v=0,f=null,_=null,x=!1,S=0,M=[...d].filter(D=>D.color).map(D=>[D,D.color.clone(),D.emissive?.clone(),D.emissiveIntensity]),E=!1;function C(D,N,U){for(let[R,O,z,j]of u)R.position.copy(O),R.quaternion.copy(z),R.scale.copy(j);if(U||E)for(let[R,O,z,j]of M)R.color.copy(O),z&&(R.emissive.copy(z),R.emissiveIntensity=j);else for(let R of M)R[1].copy(R[0].color),R[2]&&(R[2].copy(R[0].emissive),R[3]=R[0].emissiveIntensity);E=U,h(D,N,U),n.position.y+=S}let L={root:e,parts:i,triangles:Math.round(m),idleEnabled:t.idle!==!1,update(D){x||!Number.isFinite(D)||D<0||(L.idleEnabled&&(v+=D),f!==null&&(f+=D,f>=c&&(f=null,_?.(),_=null)),C(L.idleEnabled?v:0,f===null?0:f/c,f!==null))},playGag(){if(x)return Promise.resolve();_?.(),f=0;let D=new Promise(N=>{_=N});return L.update(0),D},stopGag(){x||(f=null,_?.(),_=null,L.update(0))},dispose(){xh.delete(L),x=!0,_?.(),_=null,e.removeFromParent();for(let D of[...p,...d,...g])D.dispose()}};e.userData.sculptRuntime={parts:Object.keys(i),front:"+Z",metersPerUnit:1,category:"building"},e.userData.nightLights=s,L.update(0),e.updateMatrixWorld(!0);let y=new I,T=1/0;return e.traverseVisible(D=>{if(!D.isMesh||D.material.depthWrite===!1||D.material.transparent&&D.material.opacity<.4)return;let N=D.geometry.attributes.position;for(let U=0;U<N.count;U++)T=Math.min(T,y.fromBufferAttribute(N,U).applyMatrix4(D.matrixWorld).y)}),S=Number.isFinite(T)&&T<0?-T:0,xh.set(L,D=>{let N=new Ae,U=1/0;try{for(let R=0;R<=D;R++)C(0,R/D,!0),e.updateWorldMatrix(!0,!0),N.makeEmpty(),e.traverseVisible(O=>{if(!O.isMesh||O.material.depthWrite===!1||O.material.transparent&&O.material.opacity<.4)return;let z=O.geometry.attributes.position;for(let j=0;j<z.count;j++)N.expandByPoint(y.fromBufferAttribute(z,j).applyMatrix4(O.matrixWorld))}),N.isEmpty()||(U=Math.min(U,N.min.y))}finally{L.update(0),e.updateWorldMatrix(!0,!0)}return U}),console.info(r,L.triangles,"triangles"),L.update(0),L}return{root:e,stage:n,parts:i,part:a,nightLights:s,addLight:o,finish:l}}function lp(r={}){let{stage:t,part:e,addLight:n,finish:i}=Ze("grandma-house",r);Ye(t,7.2,5.3,0,-.08,.24);let s=Qd("#4D6F88","#8C5234"),a=Fi("#DED0B2","#B5A37D"),o=Me("#855836","#56361F",{planks:6}),l=Me("#4D3422","#2E1E13",{planks:4}),c=Mt("#968B78",{roughness:.92}),h=Oe("#9AA0A3"),u=tp("#97573E","#BDB29C"),p=e("foundation");yt(B(p,5.92,.24,3.72,c,0,.12,-.2),.14);for(let R=0;R<6;R++){let O=-2.4+R*.96;yt(B(p,.68,.08,.13,"#877C6A",O,.08,1.66),.16)}yt(B(p,1.54,.16,.58,"#9B9281",.65,.08,2.28),.15);for(let R of[-.11,.11]){let O=At(p,"gomusin",.65+R,.165,2.28);O.rotation.y=R<0?.12:-.09,qe(O,[[.01,0],[.044,.012],[.048,.045],[.036,.052]],"#1F2022",8,0,.01,0).scale.set(1,.75,2.35),Dt(O,.058,.025,.14,"#3B3936",0,.024,-.015,7,3)}for(let[R,O]of[[-2.94,1.68],[2.94,1.68],[-2.88,-2.06],[2.88,-2.06],[-.18,2.4]])xe(p,R,0,O,1.1);let d=e("walls",t,0,.24,-.2);yt(B(d,5.6,2.12,3.4,a,0,1.06,0),.06);let g=Zo(d,3.4,.98,5.6,a,0,2.12,0);g.rotation.y=Math.PI/2,yt(g,.06);for(let R of[-2.78,-.75,2.78])B(d,.14,2.14,.14,l,R,1.07,1.68);for(let R of[-2.78,0,2.78])B(d,.14,2.14,.14,l,R,1.07,-1.68);B(d,5.74,.12,.15,l,0,2.08,1.68),B(d,5.74,.12,.15,l,0,.08,1.68),B(d,.36,.22,.02,"#A78763",-2.18,.42,1.71),B(d,.26,.18,.02,"#9C7E5C",2.28,.65,1.71),B(d,.22,.3,.1,h,2.78,1.46,1.78),B(d,.11,.1,.02,"#3D4849",2.78,1.5,1.83);for(let R of[1.86,1.98])vt(d,.032,.032,.04,"#EDE7D4",2.86,R,1.75,8);let m=Mt("#4c3d2e",{roughness:.9});n(m,"#ffb85c",1.25,"#3b3024",.05),B(d,1.8,1.48,.14,m,.65,.96,1.63),B(d,1.96,1.58,.1,l,.65,.96,1.67),B(d,1.92,.04,.09,l,.65,1.74,1.72),B(d,1.92,.04,.09,l,.65,.2,1.72);let v=e("maru",t,.65,0,1.82);for(let R of[-1.52,-.52,.52,1.52])B(v,.11,.4,.11,l,R,.2,.22),B(v,.16,.07,.16,c,R,.035,.22);B(v,3.24,.18,.04,l,0,.16,.26),B(v,3.4,.06,.74,o,0,.39,0);for(let R=0;R<4;R++)B(v,3.38,.012,.012,l,0,.422,-.24+R*.16);yt(B(v,1.36,.015,.58,"#CBB881",.72,.428,.02),.08),Dt(v,.42,.06,.4,"#A8423B",.98,.455,.04,8,3),qe(v,[[.01,0],[.075,.01],[.08,.07],[.045,.12],[.055,.135]],"#D6A438",10,.42,.44,.06);let f=Mt("#F4EDE0",{roughness:.88});n(f,"#ffd382",.72,"#000000",0);let _=(R,O,z)=>{let j=e(R,t,O,1.2,z),ot=.9,ut=1.52,$=.065;B(j,ot,$,.046,l,0,ut/2-$/2,0),B(j,ot,$*1.4,.046,l,0,-ut/2+$*.7,0),B(j,$,ut,.046,l,-ot/2+$/2,0,0),B(j,$,ut,.046,l,ot/2-$/2,0,0),B(j,ot-$*1.8,ut-$*2.2,.014,f,0,.01,0);for(let G=-1;G<=1;G++)B(j,.016,ut-$*2.2,.024,l,G*.2,.01,0);for(let G=-2;G<=2;G++)B(j,ot-$*1.8,.016,.024,l,0,G*.23+.02,0);return Ni(j,.025,.006,"#C49A45",-.32,-.05,.032,8,4),j};_("doorL",.22,1.51);let x=_("doorR",1.08,1.55),S=e("window",t,-1.76,1.38,1.52);ap(S,1.28,.96,4,3,"#4C3422",n,0,0,0);let M=e("roof",t,0,2.36,-.2),E=Math.atan2(.98,1.7),C=At(M,"pitchF",0,.56,1.08);C.rotation.x=E,yt(Jn(C,6.48,2.6,.048,15,s,0,0,0),.09),B(C,.2,.08,.11,u,2.75,.06,.88),B(C,.2,.08,.11,u,2.48,.06,.94);let L=At(M,"pitchB",0,.56,-1.08);L.rotation.x=-E,yt(Jn(L,6.48,2.6,.048,15,s,0,0,0),.09),yt(B(M,6.54,.11,.24,"#3D5A70",0,1.05,0),.08);for(let R of[-3.16,3.16]){let O=B(M,.06,.11,2.52,l,R,.48,1.04);O.rotation.x=E;let z=B(M,.06,.11,2.52,l,R,.48,-1.04);z.rotation.x=-E}for(let R=0;R<9;R++){let O=-2.88+R*.72,z=B(M,.075,.09,.74,l,O,.05,1.92);z.rotation.x=E}B(M,6.48,.075,.095,h,0,-.18,2.24),vt(M,.036,.036,2.2,h,3.06,-1.25,2.16,8);let y=e("eavesProps",t,-1.75,2.18,1.98),T=1.8;bt(y,[-.52,0,0],[.52,0,0],.012,"#8F7B58",5);for(let R=0;R<5;R++){let O=-.44+R*.14,z=Te(y,.025,.14,"#B93424",O,-.11,0,6);z.rotation.z=Math.PI+(R%2?.12:-.12)}for(let R=0;R<3;R++){let O=.22+R*.14,z=vt(y,.024,.034,.18,"#DFB442",O,-.13,0,7);z.rotation.z=(R-1)*.08}let D=e("chimney",t,3.04,0,-.58);yt(B(D,.56,.76,.62,c,0,.38,0),.14),B(D,.32,.34,.08,"#3B3631",0,.24,.3),B(D,.24,.24,.04,"#59524B",0,.21,.34);for(let R=0;R<3;R++)for(let O=0;O<3-R%2;O++){let z=-.12+O*.13+(R%2?.06:0),j=.07+R*.1,ot=vt(D,.055,.055,.42,O%2?"#7E5434":"#6A4428",z,j,.76,7);ot.rotation.z=Math.PI/2}yt(B(D,.42,2.52,.42,u,0,1.98,0),.08),B(D,.5,.08,.5,"#8C8170",0,3.26,0);let N=At(D,"chimneyCap",0,3.4,0);for(let R of[-.15,.15])vt(N,.016,.016,.14,h,R,-.06,0,6);Te(N,.3,.13,h,0,.04,0,8);let U=[];for(let R=0;R<6;R++){let O=At(D,"smoke"+R,0,3.38,0),z=Mt("#DDD8CE",{transparent:!0,depthWrite:!1,opacity:.4});Dt(O,.4,.32,.4,z,0,0,0,7,4),U.push([O,z])}return i(2.5,(R,O,z)=>{if(y.scale.setScalar(T),y.rotation.z=.035*qt(R,.45)+.14*Ot(O,.12,.85)*qt(O,2.6),y.rotation.x=.025*qt(R+.4,.38),!z)U.forEach(([j,ot],ut)=>{let $=(R*.28+ut/6)%1;j.visible=ut<3,j.visible&&(j.position.set($*.18,3.38+$*.95,$*.08),j.scale.setScalar(.45+$*1.15),ot.opacity=.42*(1-$)*Math.sin($*Math.PI))});else{let j=Ot(O,.08,.88);x.position.x=1.08-.68*Yo(Math.min(1,j*1.25));let ot=Ot(O,.62,.9);N.position.y=3.4+ot*.24,N.rotation.z=ot*.36;let ut=Ot(O,.6,.86)*Math.abs(qt(O,3));M.position.y=2.36+ut*.04,M.scale.set(1+ut*.012,1-ut*.025,1+ut*.012),U.forEach(([$,G],q)=>{let Z=[.06,.18,.3,.42,.54,.65][q],et=q===5?.32:.26,it=(O-Z)/et;$.visible=it>0&&it<1,$.visible&&($.position.set(it*.22,3.38+it*(q===5?1.55:1.05),it*.12),$.scale.setScalar(.55+it*(q===5?2.8:1.5)),G.opacity=.62*(1-it))})}})}function cp(r={}){let{stage:t,part:e,addLight:n,finish:i}=Ze("stone-gate",r);Ye(t,6.2,1.8,0,0,.22);let s=Mt("#3E7C59",{roughness:.64,metalness:.22}),a=Mt(Fe.rust,{roughness:.86,metalness:.2}),o=Fi("#ACA493","#8B816F"),l=np("#B39F82","#867C6B"),c=Mt("#575B5F",{roughness:.85}),h=Me("#8B603C","#5C3C23",{planks:3}),u=(E,C,L)=>{let y=e(E,t,C,0,0);yt(B(y,1.78,1.48,.44,l,0,.74,0),.1);let T=["#8F8676","#9D9382","#7E7668","#A69C8B"];for(let U=0;U<4;U++)for(let R=0;R<5;R++){let O=-.68+R*.34+(U%2?.08:-.05),z=.2+U*.33,j=(U*7+R*3)%5,ot=vt(y,.13,.16,.24,T[(U+R)%4],O,z,R%2?.15:-.15,6);ot.scale.set(.95+j*.1,.7+j*2%5*.08,1.04),ot.rotation.z=((U*3+R)%5-2)*.12,yt(ot,.14)}B(y,1.82,.04,.48,"#D6D0C0",0,1.49,0);let D=B(y,1.88,.065,.36,c,0,1.55,.14);D.rotation.x=.22;let N=B(y,1.88,.065,.36,c,0,1.55,-.14);N.rotation.x=-.22,B(y,1.9,.08,.14,"#4B4E52",0,1.61,0);for(let U=0;U<12;U++){let R=-.83+U*.15;vt(y,.036,.04,.64,U%2?"#5E6266":"#55595D",R,1.585,0,7).rotation.x=Math.PI/2,vt(y,.042,.042,.02,"#4A4D50",R,1.585,.32,7).rotation.x=Math.PI/2}return xe(y,L*.62,0,.28,1.15),xe(y,-L*.45,0,.26,.95),y};u("wallL",-1.9,-1),u("wallR",1.9,1);let p=e("pillarL",t,-.94,0,0);yt(B(p,.32,1.98,.36,o,0,.99,0),.1),B(p,.4,.08,.44,"#8E8677",0,2.02,0),Te(p,.22,.16,"#867E6F",0,2.14,0,4).rotation.y=Math.PI/4,Se(p,"14-2",.24,.14,.02,{bg:"#2A5585",fg:"#F3EEE2",border:"#EAE3D2",frame:"#4B4E52"},0,1.46,.19);let d=e("pillarR",t,.94,0,0);yt(B(d,.32,1.98,.36,o,0,.99,0),.1),B(d,.4,.08,.44,"#8E8677",0,2.02,0),Te(d,.22,.16,"#867E6F",0,2.14,0,4).rotation.y=Math.PI/4,vt(d,.025,.03,.14,"#4C4A46",0,2.24,0,8);let g=Mt("#ECE4CC",{roughness:.28});n(g,"#ffca6b",1.45,"#000000",0),Dt(d,.2,.22,.2,g,0,2.38,0,10,5);let m=At(d,"mailbox",-.02,1.28,.23);yt(B(m,.2,.26,.11,"#A2573B",0,0,0),.14);let v=At(m,"mailLid",0,.13,-.05);B(v,.22,.03,.13,a,0,0,.06),Se(d,"\uC6B0\uC720",.18,.22,.11,{bg:"#EFE7D2",fg:"#2B5B84",border:"#5A3E2A",frame:"#6B482C"},.02,.88,.23),B(d,.2,.03,.13,h,.02,1,.23);let f=(E,C,L)=>{let y=e(E,t,C,0,0),T=L*.38;B(y,.76,.07,.055,s,T,1.68,0),B(y,.76,.07,.055,s,T,.08,0),B(y,.06,1.66,.055,s,L*.03,.86,0),B(y,.06,1.66,.055,s,L*.73,.86,0),yt(B(y,.66,.92,.03,s,T,.56,0),.1),B(y,.44,.64,.044,"#33694A",T,.56,0);let D=B(y,.26,.26,.056,"#488C64",T,.56,0);D.rotation.z=Math.PI/4,B(y,.24,.06,.036,a,T-L*.14,.13,0),B(y,.72,.05,.045,s,T,1.06,0);for(let N=1;N<=5;N++){let U=L*(.04+N*.115);vt(y,.014,.014,.64,s,U,1.4,0,6),Te(y,.024,.07,s,U,1.75,0,6)}B(y,.05,.16,.09,a,L*.7,.96,0),L>0&&bt(y,[.56,1.02,.04],[.8,1.02,.04],.014,"#736D63",6);for(let N of[.34,1.46])vt(y,.022,.022,.09,a,0,N,0,7);return y},_=f("gateL",-.78,1),x=f("gateR",.78,-1),S=e("persimmonBranch",t,-2.35,1.25,-.32);bt(S,[0,-.4,0],[.22,.48,.14],.08,Fe.darkWood,6,.055),bt(S,[.22,.48,.14],[.95,.86,.45],.052,Fe.darkWood,6,.025),bt(S,[.42,.62,.24],[.68,1.02,.1],.032,Fe.darkWood,5,.015);for(let[E,C,L,y,T]of[[.58,.92,.26,.56,Fe.olive],[.92,.88,.44,.52,"#998E55"],[.32,.76,.18,.46,Fe.olive]])yt(Dt(S,y,y*.72,y,T,E,C,L,7,4),.12);let M=[];for(let[E,C,L]of[[.64,.7,.34],[.98,.68,.5],[.82,.78,.22],[.42,.62,.28]]){let y=At(S,"persimmon",E,C,L);Dt(y,.095,.08,.095,"#E07428",0,0,0,8,4),B(y,.036,.014,.036,"#485932",0,.04,0),M.push(y)}return i(2.2,(E,C,L)=>{if(S.rotation.z=.024*qt(E,.42)+.08*Ot(C,.2,.85)*qt(C,3),S.rotation.x=.018*qt(E+.3,.35),!L)_.rotation.y=.02*qt(E,.28);else{let y=Ot(C,.06,.86),T=Math.sin(pi((C-.06)/.8)*Math.PI)+.18*Math.sin(pi((C-.15)/.65)*Math.PI*3)*y;_.rotation.y=1.28*pi(T),x.rotation.y=-1.28*pi(T);let D=Ot(C,.18,.78)*Math.abs(qt(C,4.5));v.rotation.x=-.68*D,M.forEach((N,U)=>{N.position.y+=.035*Ot(C,.15,.85)*qt(C+U*.12,3.2)})}})}function hp(r={}){let{stage:t,part:e,addLight:n,finish:i}=Ze("general-store",r);Ye(t,5.8,4.8,0,.2,.24);let s=Fi("#DED0B2","#B7A581"),a=Me("#895C3A","#623E25",{planks:6}),o=Me("#533723","#352214",{planks:4}),l=Oe("#969C9F"),c=Mt("#ffffff",{map:rp("#C8743F","#E6DCC4",10),roughness:.84,side:ke}),h=e("base");yt(B(h,4.86,.18,3.82,"#A59B8A",0,.09,.02),.12),B(h,2.24,.1,.44,"#9A9080",-.58,.05,1.98),vt(h,.034,.034,2.85,l,2.28,1.48,1.58,8);for(let[G,q]of[[-2.42,1.92],[2.42,1.9],[-2.38,-1.86],[2.4,-1.86]])xe(h,G,0,q,.95);let u=e("body",t,0,.18,-.1);yt(B(u,4.56,2.74,3.32,s,0,1.37,0),.06),yt(B(u,4.6,.86,3.36,a,0,.43,0),.08),yt(B(u,4.64,.66,.24,"#D3C5A6",0,3.04,1.56),.09),B(u,2.98,.22,.24,"#CBBBA0",0,3.44,1.56),B(u,4.74,.09,.3,"#8D8473",0,3.38,1.56);let p=Mt("#4c4134",{roughness:.9});n(p,"#ffbe60",1.05,"#2b241d",.05),B(u,1.24,1,.14,p,1.34,1.48,1.61),B(u,1.32,1.08,.08,o,1.34,1.48,1.66),B(u,1.16,.04,.14,a,1.34,1.32,1.64);for(let[G,q]of[[1.04,"#D64B3A"],[1.32,"#E2B33C"],[1.6,"#2E6896"]])B(u,.18,.24,.1,q,G,1.46,1.66);let d=Mt("#88a1a8",{roughness:.18,metalness:.12,transparent:!0,opacity:.42});B(u,1.2,.96,.016,d,1.34,1.48,1.69),Se(u,"\uC5BC\uC74C\uACFC\uC790",.46,.72,.025,{bg:"#EFE7D2",fg:"#2B5B84",border:"#C8743F",vertical:!0},-1.98,1.42,1.68);let g=At(u,"tinRoof",0,2.82,-.08);g.rotation.x=-.16,yt(Jn(g,4.88,3.55,.045,14,l,0,0,0),.1);let m=e("signboard",t,0,3.16,1.62);Se(m,"\uB9CC\uBB3C\uC0C1\uD68C",2.72,.68,.08,{bg:"#EFE7D2",fg:"#33261C",border:"#C8743F",sub:"\uACFC\uC790 \xB7 \uBB38\uBC29\uAD6C \xB7 \uC7A1\uD654"},0,0,0);for(let G of[-.92,.92]){bt(m,[G,.36,.02],[G,.46,.28],.016,"#4C4A46",5),Te(m,.09,.08,"#4E5B52",G,.43,.3,8);let q=Mt("#EFE7CE",{roughness:.3});n(q,"#ffd070",1.65,"#000000",0),Dt(m,.07,.07,.07,q,G,.39,.3,7,4)}let v=e("awning",t,0,2.52,1.56),f=B(v,4.44,.045,1.06,c,0,-.16,.48);f.rotation.x=.32;let _=At(v,"valance",0,-.32,.98);for(let G=0;G<8;G++){let q=-1.94+G*.555;B(_,.54,.18,.024,G%2===0?"#C8743F":"#EFE7D2",q,-.09,0)}for(let G of[-2.12,2.12])bt(v,[G,-.45,.02],[G,-.3,.92],.015,"#595753",5);bt(v,[2.16,-.02,.04],[2.16,-.78,.04],.012,"#6A6E72",5);let x=Mt("#4c4134",{roughness:.9});n(x,"#ffbd60",1.15,"#332c24",.05),B(u,2.14,1.88,.14,x,-.58,.98,1.61),B(u,2.26,1.96,.1,o,-.58,.98,1.65);let S=Mt("#9FB4B8",{roughness:.2,metalness:.1,transparent:!0,opacity:.45});n(S,"#ffd68a",.65,"#000000",0);let M=Oe("#B8B6AE",{metalness:.45}),E=Mt("#ffffff",{map:Ue((G,q)=>{G.clearRect(0,0,q,q),G.fillStyle="rgba(176, 52, 40, 0.92)",G.font=`900 ${Math.round(q*.2)}px ${Yn}`,G.textAlign="center",G.textBaseline="middle",["\uACFC\uC790","\uB77C\uBA74","\uB2F4\uBC30"].forEach((et,it)=>G.fillText(et,q*.5,q*(.22+it*.28)))},256),transparent:!0,depthWrite:!1,roughness:.6}),C=(G,q,Z,et)=>{let it=e(G,t,q,1.16,Z);for(let dt of[-.51,.51])B(it,.06,1.88,.06,M,dt,0,0);return B(it,1.08,.07,.06,M,0,.905,0),B(it,1.08,.07,.06,M,0,.12,0),B(it,.96,.98,.02,S,0,.55,.004),B(it,.96,.74,.03,M,0,-.52,.004),B(it,1.08,.08,.06,M,0,-.9,0),B(it,.04,.18,.04,"#7F7C74",-.4,.1,.036),et&&B(it,.62,.62,.004,E,.05,.55,.018),it};C("doorL",-1.08,1.56,!0);let L=C("doorR",-.06,1.59,!1),y=At(u,"tobaccoSign",2.36,2.62,1.7);bt(y,[-.06,0,0],[.18,0,0],.014,"#4C4A46",5);let T=Mt("#ffffff",{map:Ue((G,q)=>{G.fillStyle="#B23B2E",G.beginPath(),G.arc(q/2,q/2,q*.48,0,ce),G.fill(),G.strokeStyle="#E6DCC4",G.lineWidth=q*.04,G.beginPath(),G.arc(q/2,q/2,q*.4,0,ce),G.stroke(),G.fillStyle="#F1E8D2",G.font=`900 ${Math.round(q*.3)}px ${Yn}`,G.textAlign="center",G.textBaseline="middle",G.fillText("\uB2F4\uBC30",q/2,q/2+4)},256),roughness:.7}),D=vt(y,.24,.24,.04,T,.32,0,0,16);D.rotation.z=Math.PI/2,yt(D,.12);let N=At(h,"beerCrates",2.62,.18,-.6);for(let[G,q,Z,et]of[[0,0,0,.04],[0,0,.44,-.06],[.02,.3,.2,.1]]){let it=B(N,.36,.28,.42,"#C9A63C",G,q+.14,Z);it.rotation.y=et,yt(it,.12);for(let dt=0;dt<3;dt++)vt(N,.03,.03,.1,"#6E4B2A",G-.1+dt*.1,q+.31,Z,6)}let U=e("stallDisplay",t,1.38,.18,1.84);B(U,1.48,.72,.54,a,0,.36,0);let R=B(U,1.52,.06,.64,"#9B6C47",0,.74,.04);R.rotation.x=.18;let O=[],z=["#D64B3A","#E2B33C","#5CA06B"],j=Mt("#E2ECEB",{roughness:.16,metalness:.08,transparent:!0,opacity:.52});for(let G=0;G<3;G++){let q=At(U,"jar"+G,-.44+G*.44,.78,.02);qe(q,[[.01,0],[.095,0],[.108,.04],[.108,.19],[.075,.23],[.075,.25]],j,10),Dt(q,.14,.14,.14,z[G],0,.1,0,7,4),vt(q,.084,.088,.045,"#C44536",0,.26,0,9),O.push(q)}let ot=[];for(let G=0;G<2;G++){let q=At(U,"crate"+G,-.36+G*.72,0,.42);if(yt(B(q,.52,.32,.38,"#A67A4F",0,.16,0),.1),G===0)for(let Z=0;Z<3;Z++)for(let et=0;et<2;et++){let it=(Z+et)%2?"#4D8053":"#8C522E";vt(q,.028,.032,.18,it,-.14+Z*.14,.36,-.07+et*.14,7)}else Dt(q,.16,.14,.16,"#588B53",-.1,.33,0,7,3),Dt(q,.15,.13,.15,"#E2BA4B",.1,.32,.02,7,3);ot.push(q)}let ut=At(U,"gacha",.96,0,.04);B(ut,.28,.54,.28,"#C83B2B",0,.27,0),B(ut,.1,.1,.03,"#AEB4B7",0,.36,.145),vt(ut,.13,.13,.24,j,0,.66,0,10);for(let G=0;G<5;G++)Dt(ut,.08,.08,.08,["#E68A3E","#3A7CA5","#E2B33C","#D64B3A","#588B53"][G],Math.cos(G*1.3)*.05,.6+G%2*.07,Math.sin(G*1.3)*.05,6,3);vt(ut,.14,.14,.04,"#C83B2B",0,.8,0,10);let $=e("bench",t,-1.62,.18,2.02);B($,1.18,.05,.36,a,0,.38,0);for(let G of[-.46,.46])B($,.07,.38,.32,o,G,.19,0);return i(2.4,(G,q,Z)=>{if(_.rotation.x=.05*qt(G,.55)+.22*Ot(q,.15,.85)*qt(q,3.2),!Z)return;let et=Ot(q,.08,.86);L.position.x=-.06-.72*Yo(Math.min(1,et*1.3)),m.rotation.z=.04*Ot(q,.1,.75)*qt(q,4),v.scale.set(1,1+.12*Ot(q,.12,.72),1+.08*Ot(q,.12,.72)),O.forEach((it,dt)=>{let St=Ot(q,.14+dt*.08,.58+dt*.08);it.position.y=.78+St*.4,it.scale.set(1-St*.1,1+St*.18,1-St*.1)}),ot.forEach((it,dt)=>{let St=Ot(q,.28+dt*.1,.72+dt*.1);it.position.y=St*.14}),ut.rotation.z=.07*Ot(q,.16,.76)*qt(q,5)})}function up(r={}){let{stage:t,part:e,addLight:n,finish:i}=Ze("barbershop",r);Ye(t,4.9,4.3,0,.1,.24);let s=ep("#DFD8C6","#9A9180",8,5),a=Fi("#DCD2BC","#B5A88C"),o=Me("#7C5234","#543520",{planks:5}),l=Me("#4C3422","#2E1E12",{planks:4}),c=Oe("#969C9E"),h=Mt("#C8CFD2",{roughness:.22,metalness:.78}),u=e("base");yt(B(u,4.1,.16,3.45,"#A29A8B",0,.08,0),.12),B(u,1.22,.09,.4,"#948B7B",.98,.045,1.78);for(let[G,q]of[[-2.04,1.7],[2.04,1.7],[-2.02,-1.7],[2.02,-1.7]])xe(u,G,0,q,.9);let p=At(u,"pottedPlant",.4,.16,1.7);qe(p,[[.01,0],[.11,0],[.15,.24],[.16,.26],[.13,.26]],"#B26444",10),vt(p,.13,.13,.03,"#574231",0,.22,0,8);for(let[G,q,Z]of[[-.04,.36,.02],[.05,.38,-.02],[0,.42,.04],[-.02,.32,-.04]])bt(p,[0,.22,0],[G,.22+q,Z],.018,"#5D8049",5,.004);let d=At(u,"sidewalkSign",-1.58,0,1.96);d.rotation.y=.22;let g=Se(d,"\uC774\uBC1C\xB7\uBA74\uB3C4",.46,.64,.03,{bg:"#EFE7D2",fg:"#2E5E99",border:"#CC3333",frame:"#5A3E2A"},0,.36,.08);g.rotation.x=-.18;let m=B(d,.46,.64,.03,l,0,.36,-.08);m.rotation.x=.18;let v=e("body",t,0,.16,-.08);yt(B(v,3.8,2.94,3.08,a,0,1.47,0),.06),yt(B(v,3.84,1.04,3.12,s,0,.52,0),.04),B(v,2.54,.08,3.16,"#8F8778",-.69,1.05,0),B(v,.4,.08,3.16,"#8F8778",1.76,1.05,0),B(v,.92,.08,3.02,"#8F8778",1.08,1.05,-.07),yt(B(v,3.88,.68,.24,"#D2C8B2",0,3.24,1.44),.08),B(v,2.38,.24,.24,"#C8BDA4",0,3.66,1.44),B(v,3.98,.09,.3,"#8C8373",0,3.58,1.44);let f=At(v,"tinRoof",0,2.98,-.06);f.rotation.x=-.15,yt(Jn(f,4.06,3.26,.042,12,c,0,0,0),.1);let _=e("signMain",t,0,3.4,1.48);Se(_,"\uC774\uBC1C\uAD00",2.34,.6,.075,{bg:"#EFE7D2",fg:"#2B241D",border:"#CC3333",sub:"\uC0BC\uAC70\uB9AC \uC774\uC6A9\uC6D0"},0,0,0);let x=e("signVert",t,2.04,2.26,1.32);bt(x,[-.14,.42,0],[.06,.42,0],.018,"#54514C",6),bt(x,[-.14,-.42,0],[.06,-.42,0],.018,"#54514C",6),Se(x,"\uC774\uBC1C\uAD00",.34,1.1,.07,{bg:"#EFE7D2",fg:"#CC3333",border:"#2E5E99",vertical:!0},.1,0,0);let S=e("barberPole",t,1.86,.16,1.64);vt(S,.17,.19,.06,"#5E5A54",0,.03,0,12),vt(S,.05,.06,.32,h,0,.22,0,8),vt(S,.135,.145,.08,h,0,.42,0,12),vt(S,.145,.135,.08,h,0,1.12,0,12);let M=Mt("#F4E6C8",{roughness:.3});n(M,"#ffe2a0",.9,"#000000",0),Dt(S,.2,.16,.2,M,0,1.22,0,10,5);let E=Mt("#F4E6C8",{roughness:.3});n(E,"#ffe2a0",.6,"#000000",0),vt(S,.12,.12,.03,E,0,.475,0,12);let C=At(S,"poleDrum",0,.77,0),L=Mt("#ffffff",{map:sp(),roughness:.35});n(L,"#ff9a76",.72,"#000000",0),vt(C,.1,.1,.6,L,0,0,0,16);let y=Mt("#E8F1F4",{roughness:.14,metalness:.1,transparent:!0,opacity:.32});vt(S,.125,.125,.62,y,0,.77,0,14);let T=e("windowFront",t,-.56,1.72,1.47),D=Mt("#54483c",{roughness:.9});n(D,"#ffcb74",.98,"#383028",.06),B(T,1.74,1.2,.16,D,0,0,-.1),B(T,.62,.64,.02,"#B6C7CC",-.38,.14,-.16),B(T,.34,.38,.2,"#9E382E",.35,-.22,-.11);let N=Mt("#7A9298",{roughness:.16,metalness:.14,transparent:!0,opacity:.42});B(T,1.72,1.18,.014,N,0,0,-.01);let U=.055;B(T,1.8,U,.08,l,0,.62-U/2,.01),B(T,1.8,U,.08,l,0,-.62+U/2,.01),B(T,U,1.24,.08,l,-.9+U/2,0,.01),B(T,U,1.24,.08,l,.9-U/2,0,.01);for(let G of[-.3,.3])B(T,.024,1.18,.04,l,G,0,.008);B(T,1.72,.024,.04,l,0,.05,.008),B(T,1.9,.06,.14,l,0,-.635,.04);let R=At(T,"curtain",0,-.32,.016);bt(R,[-.84,.22,0],[.84,.22,0],.009,"#C49A45",6);for(let G=0;G<9;G++)B(R,.17,.42,.016,G%2?"#EFE7D2":"#E5DCC3",-.74+G*.185,0,G%2*.006);let O=Mt("#473b2f",{roughness:.9});n(O,"#ffca78",1.15,"#2b241d",.04),B(v,.92,1.92,.12,O,1.08,.96,1.52);let z=e("door",t,.62,.16,1.535);B(z,.92,.09,.055,l,.46,1.895,0),B(z,.92,.16,.055,l,.46,.84,0),B(z,.11,1.94,.055,l,.055,.97,0),B(z,.11,1.94,.055,l,.865,.97,0),B(z,.72,.78,.048,o,.46,.39,0),B(z,.48,.48,.058,"#6A452A",.46,.4,0);let j=Mt("#a9c3c9",{roughness:.16,metalness:.1,transparent:!0,opacity:.55});n(j,"#ffd480",.55,"#000000",0),B(z,.7,.94,.022,j,.46,1.38,0);let ot=Mt("#ffffff",{map:Ue((G,q)=>{G.clearRect(0,0,q,q),G.fillStyle="rgba(250, 248, 240, 0.95)",G.font=`900 ${Math.round(q*.34)}px ${Yn}`,G.textAlign="center",G.textBaseline="middle",G.fillText("\uC774\uBC1C",q*.5,q*.5)},256),alphaTest:.5,roughness:.6}),ut=B(z,.52,.52,.002,ot,.46,1.52,.016);ut.castShadow=!1,B(z,.04,.18,.04,h,.82,.94,.036),Se(z,"\uC601\uC5C5\uC911",.34,.16,.02,{bg:"#EFE7D2",fg:"#2E5E99",border:"#5A3E2A"},.46,1.15,.024);let $=[];for(let G=0;G<6;G++){let q=At(t,"bubble"+G,1.08,1.1,1.72),Z=Mt("#EAF4F8",{roughness:.08,metalness:.1,transparent:!0,opacity:.25,depthWrite:!1});Dt(q,.18,.18,.18,Z,0,0,0,10,6);let et=Mt("#cfe6f0",{roughness:.1,transparent:!0,opacity:.9,depthWrite:!1});n(et,"#cfe6f0",.4,"#cfe6f0",.25),Ni(q,.088,.006,et,0,0,0,16,4),$.push([q,Z,et])}return i(2.2,(G,q,Z)=>{if(R.rotation.x=.03*qt(G,.5),!Z)C.rotation.y=G*2.4,$.forEach(([et])=>{et.visible=!1});else{C.rotation.y=G*2.4+ce*9*q;let et=(Math.sin(ce*6*q)>0?1:.25)*Ot(q,.05,.9);M.emissiveIntensity+=1.4*et,E.emissiveIntensity+=1.2*et;let it=Ot(q,.08,.85);C.scale.set(1-it*.08,1+it*.16,1-it*.08),z.rotation.y=-.95*Ot(q,.08,.78),$.forEach(([dt,St,A],w)=>{let H=(q-.12-w*.08)/.52;dt.visible=H>0&&H<1,dt.visible&&(dt.position.set(1.08+Math.sin(H*6+w)*.22,1.05+H*1.55,1.8+H*.3),dt.scale.setScalar(.5+H*1.25),dt.rotation.y=H*2+w,St.opacity=.25*(1-H),A.opacity=.9*(1-H))})}})}function dp(r={}){let{stage:t,part:e,addLight:n,finish:i}=Ze("rice-mill",r);Ye(t,6.2,5,0,-.05,.25);let s=Me("#8C6342","#644228",{planks:8}),a=Me("#4D3421","#2E1E12",{planks:4}),o=Oe("#9CA1A4",{metalness:.26}),l=Oe("#8F9598",{metalness:.34}),c=Oe("#575550",{metalness:.48}),h=$=>Mt("#ffffff",{map:Ue((G,q)=>{G.fillStyle="#C8B287",G.fillRect(0,0,q,q),G.strokeStyle="rgba(92, 72, 42, 0.2)";for(let Z=0;Z<q;Z+=10)G.beginPath(),G.moveTo(Z,0),G.lineTo(Z,q),G.stroke(),G.beginPath(),G.moveTo(0,Z),G.lineTo(q,Z),G.stroke();G.fillStyle="#8F3C2C",G.fillRect(24,92,q-48,8),G.fillRect(24,156,q-48,8),G.fillStyle="#2B241D",G.textAlign="center",G.textBaseline="middle",G.font=`900 44px ${Yn}`,G.fillText($,q*.5,q*.5)}),roughness:.94}),u=e("base");yt(B(u,4.76,.22,3.82,"#999080",0,.11,-.1),.12),B(u,2.38,.11,.44,"#8E8677",-.45,.055,1.98),B(u,1.24,.09,.88,a,1.56,.045,2.08);for(let[$,G]of[[-2.38,1.82],[2.36,1.82],[-2.36,-2.02],[2.36,-2.02]])xe(u,$,0,G,1);let p=At(u,"handTruck",2.44,0,1.38);p.rotation.y=-.35,p.rotation.x=-.18;for(let $ of[-.18,.18])bt(p,[$,.12,0],[$,1.18,0],.022,"#6E4C2F",6),vt(p,.11,.11,.04,"#3B3936",$+($<0?-.04:.04),.12,0,10).rotation.z=Math.PI/2;B(p,.44,.04,.26,c,0,.12,.13),B(p,.38,.04,.04,"#6E4C2F",0,.65,0),B(p,.38,.04,.04,"#6E4C2F",0,.96,0);let d=e("body",t,0,.22,-.1);yt(B(d,4.42,1.22,3.48,s,0,.61,0),.07),yt(B(d,4.44,1.44,3.5,o,0,1.94,0),.07),yt(Zo(d,4.44,1.04,3.5,o,0,2.66,0),.07);for(let $ of[-2.2,2.2]){for(let G of[-1.72,1.72])B(d,.13,2.66,.13,a,$,1.33,G);bt(d,[$,2.18,1.72],[$*.85,2.66,1.72],.042,a,5)}let g=Mt("#42372c",{roughness:.9});n(g,"#ffba5a",1.25,"#2b241d",.06),B(d,2.12,2.02,.08,g,-.45,1.01,1.7),B(d,2.26,2.08,.08,a,-.45,1.04,1.72);let m=e("hopper",t,-.45,.22,1.655);m.scale.z=.06,B(m,.56,.72,.34,"#6A472B",0,.36,0),Te(m,.44,.58,"#8C623D",0,.98,0,4).rotation.x=Math.PI,B(m,.64,.08,.46,"#C8B287",0,1.29,0),vt(m,.16,.16,.2,"#4A4642",.3,.52,0,10).rotation.x=Math.PI/2,B(m,.04,1.1,.1,"#2F2C29",.3,1.05,0);let v=Math.atan2(1.04,2.22),f=At(d,"roofL",-1.24,3.12,0);f.rotation.z=v;let _=Jn(f,3.92,2.68,.045,13,l,0,0,0);_.rotation.y=Math.PI/2,yt(_,.09);let x=At(d,"roofR",1.24,3.12,0);x.rotation.z=-v;let S=Jn(x,3.92,2.68,.045,13,l,0,0,0);S.rotation.y=Math.PI/2,yt(S,.09);let M=At(d,"cupola",0,3.62,-.15);B(M,.88,.34,.88,a,0,.17,0);for(let $=0;$<3;$++)B(M,.72,.04,.92,"#7E8487",0,.08+$*.09,0);B(M,.96,.06,.96,"#7E8487",0,.36,0),Te(M,.68,.24,l,0,.5,0,4).rotation.y=Math.PI/4;let E=e("signboard",t,0,2.94,1.72);Se(E,"\uB5A1\uBC29\uC557\uAC04",2.44,.62,.08,{bg:"#D99B26",fg:"#2B241D",border:"#5A3E2A",sub:"\uBC29\uC544 \xB7 \uCC38\uAE30\uB984 \xB7 \uACE0\uCD94\uBE7B\uAE30"},0,0,0);let C=At(t,"rail",-.45,2.34,1.78);bt(C,[-1.5,0,0],[1.5,0,0],.022,c,6);let L=Me("#8C6342","#644228",{planks:5});for(let $ of["map","roughnessMap","bumpMap","normalMap"]){let G=L[$];G&&(G.center.set(.5,.5),G.rotation=Math.PI/2)}let y=($,G,q)=>{let Z=e($,t,G,1.24,q);yt(B(Z,1.08,2.04,.06,L,0,0,0),.09),B(Z,1.08,.08,.075,a,0,.94,0),B(Z,1.08,.08,.075,a,0,-.94,0);for(let et of[-.36,-.12,.12,.36])B(Z,.014,1.8,.066,"#3B2A1C",et,0,0);for(let et of[-.42,.42])B(Z,1.08,.1,.08,a,0,et,0);for(let et of[-.36,.36])B(Z,.05,.2,.03,c,et,1.02,.035),vt(Z,.04,.04,.04,"#8A6242",et,1.11,.045,8).rotation.x=Math.PI/2;return Z};y("barnDoorL",-1.24,1.72);let T=y("barnDoorR",.34,1.76),D=e("pulley",t,-2.32,1.46,.35);D.rotation.y=Math.PI/2,vt(D,.42,.42,.11,c,0,0,0,14).rotation.x=Math.PI/2,vt(D,.12,.12,.18,Fe.rust,0,0,0,8).rotation.x=Math.PI/2;for(let $=0;$<6;$++){let G=$*ce/6;bt(D,[0,0,.06],[.38*Math.cos(G),.38*Math.sin(G),.06],.022,"#6E685F",5)}let N=At(t,"beltDrive",-2.32,0,0),U=At(N,"smallPulley",0,.88,1.18);U.rotation.y=Math.PI/2,vt(U,.18,.18,.09,c,0,0,0,10).rotation.x=Math.PI/2,pn(N,[[-.02,1.84,.35],[-.02,1.05,1.18],[-.02,.72,1.18],[-.02,1.08,.35],[-.02,1.84,.35]],.018,"#3B3935",16,4),bt(N,[-.14,.72,1.38],[-.14,1.86,.12],.016,Fe.rust,5),bt(N,[-.14,.72,1.38],[0,.72,1.38],.016,Fe.rust,5);let R=e("steamPipe",t,-2.42,0,-.75);bt(R,[.22,1.65,0],[0,1.65,0],.085,l,8),vt(R,.08,.095,2.24,l,0,2.74,0,9),vt(R,.11,.09,.12,Fe.rust,0,3.84,0,9);for(let $ of[2.15,3.1])vt(R,.11,.11,.04,Fe.rust,0,$,0,8);let O=[];for(let $=0;$<4;$++){let G=At(R,"steam"+$,0,3.92,0),q=Mt("#F4F2EC",{transparent:!0,opacity:.6,roughness:.95});Dt(G,.26,.24,.26,q,0,0,0,10,6),O.push([G,q])}let z=e("sacks",t,1.56,.09,2.08),j=[],ot=h("\uC300"),ut=h("\uB5A1\uC300");for(let[$,[G,q,Z,et,it]]of[[-.29,.09,.12,.06,"pillow"],[.29,.09,.1,-.08,"pillow"],[0,.26,.11,.12,"pillow"],[.06,.15,-.34,.2,"open"]].entries()){let dt=At(z,"sack",G,q,Z);dt.rotation.y=et;let St=$%2===0?ot:ut;if(it==="pillow"){yt(Dt(dt,.55,.18,.35,St,0,0,0,10,4),.1);for(let A of[-.27,.27])Dt(dt,.08,.1,.2,"#B09971",A,0,0,6,3)}else yt(Dt(dt,.4,.3,.4,St,0,0,0,8,4),.1),vt(dt,.13,.1,.06,"#F4EFE4",0,.13,0,8),B(dt,.09,.06,.09,"#A6784C",.05,.17,.02);j.push(dt)}return i(2.5,($,G,q)=>{if(!q)D.rotation.x=$*2.2,U.rotation.x=$*4.4,d.position.y=.22+.004*Math.abs(qt($,5)),O.forEach(([Z,et],it)=>{let dt=($*.45+it/4)%1;Z.visible=it<3,Z.visible&&(Z.position.set(-dt*.14,3.92+dt*.95,0),Z.scale.setScalar(.55+dt*1.15),et.opacity=.42*(1-dt))});else{D.rotation.x=$*2.2+ce*5*G,U.rotation.x=$*4.4+ce*10*G;let Z=Ot(G,.06,.86)*Math.abs(qt(G,3.2));d.scale.set(1+Z*.035,1-Z*.045,1+Z*.035),d.position.y=.22+Z*.03,T.position.x=.34+.42*Ot(G,.08,.85),E.rotation.z=.03*Ot(G,.08,.82)*qt(G,4),j.forEach((et,it)=>{let dt=Ot(G,.12+it*.08,.62+it*.08);et.position.y+=dt*.18}),O.forEach(([et,it],dt)=>{let St=(G-.08-dt*.14)/.32;et.visible=St>0&&St<1,et.visible&&(et.position.set(-St*.26,3.92+St*1.5,St*.12),et.scale.setScalar(1+St*1.5),it.opacity=.6*(1-St))})}})}function pp(r={}){let{stage:t,part:e,addLight:n,finish:i}=Ze("market-stall",r);Ye(t,4.4,3,0,.1,.24);let s=ip("#5d8a82"),a=Oe("#878D90"),o=Me("#8C613D","#624024",{planks:5}),l=Me("#573B25","#3A2616",{planks:4}),c=Mt("#C19F66",{roughness:.88,side:ke}),h=e("frame");for(let y of[-1.62,1.62]){for(let T of[-.92,.92])yt(vt(h,.13,.15,.16,"#968E7E",y,.08,T,7),.14),vt(h,.026,.026,T>0?2.15:2.38,a,y,(T>0?2.15:2.38)*.5+.08,T,7);bt(h,[y,2.44,-.92],[y,2.22,.92],.022,a,6),pn(h,[[y*1.08,2.22,.96],[y*1.06,1.25,.95],[y,.16,.92]],.008,"#96866A",8,4)}bt(h,[-1.72,2.74,0],[1.72,2.74,0],.024,a,6),bt(h,[-1.68,2.22,.92],[1.68,2.22,.92],.022,a,6),bt(h,[-1.68,2.44,-.92],[1.68,2.44,-.92],.022,a,6);for(let y of[-1.62,1.62])bt(h,[y,2.74,0],[y,2.22,.92],.02,a,6),bt(h,[y,2.74,0],[y,2.44,-.92],.02,a,6);xe(h,-1.78,0,.98,.9),xe(h,1.76,0,-.96,.85);let u=e("canopy",t,0,2.52,0),p=Mh(u,3.58,1.2,.075,10,5,s,0,-.04,.52);p.rotation.x=.44;let d=Mh(u,3.58,1.2,.065,10,5,s,0,.06,-.52);d.rotation.x=-.28;let g=At(u,"frontFlap",0,-.34,1.05);for(let y=0;y<8;y++)B(g,.43,.22,.018,s,-1.52+y*.434,-.1,y%2*.008);B(u,.02,.36,2.02,s,-1.76,-.24,.04),B(u,.02,.36,2.02,s,1.76,-.24,.04);for(let y of[-1.76,1.76])for(let[T,D]of[[.25,.088],[-.2,.152],[-.65,.023]])bt(u,[y,-.08,T],[y*1.004,D-.01,T],.007,"#C8B48A",4),Dt(u,.035,.03,.035,"#C8B48A",y,-.07,T,5,3);let m=e("lamp",t,-.15,2.71,.04);bt(m,[0,0,0],[0,-.52,0],.01,"#3D3B37",5),Te(m,.17,.09,"#3A634C",0,-.535,0,10),Te(m,.15,.07,"#EFECE2",0,-.555,0,10);let v=Mt("#F4ECCE",{roughness:.22});n(v,"#ffd46b",1.85,"#4c4636",.12),Dt(m,.11,.13,.11,v,0,-.6,0,8,4);let f=e("counter",t,-.15,0,.15);for(let y of[-1.25,0,1.25])B(f,.08,.72,.08,l,y,.36,.36),B(f,.08,.84,.08,l,y,.42,-.36);let _=B(f,2.86,.055,.98,o,0,.78,0);_.rotation.x=.14,yt(B(f,.64,.34,.52,"#A57C4F",-.78,.17,.06),.1),yt(B(f,.64,.34,.52,"#997146",.56,.17,.08),.1),Se(f,"\uC2DC\uACE8\uCC44\uC18C",.72,.3,.025,{bg:"#EFE7D2",fg:"#2B241D",border:"#2B857D"},-.82,.58,.48),Se(f,"\uCC9C\uC6D0",.28,.16,.02,{bg:"#F4E5AE",fg:"#B83424",border:"#5A3E2A"},.72,.92,.44);let x=At(f,"chiliBox",1.24,.8,-.08);x.rotation.x=.14,B(x,.36,.12,.32,"#9B6F46",0,.06,0);for(let y=0;y<6;y++){let T=Te(x,.024,.11,"#C43828",-.09+y%3*.09,.14,y<3?-.06:.06,5);T.rotation.z=1.3+y%2*.3}let S=[],M=(y,T,D)=>{let N=e(y,t,T,.8,.18);N.rotation.x=.14,yt(qe(N,[[.01,0],[.22,0],[.32,.13],[.35,.18],[.32,.18],[.2,.02]],c,12),.08),Ni(N,.335,.018,"#A9854E",0,.18,0,12,4).rotation.x=Math.PI/2,D(N),S.push(N)};M("basket0",-1.04,y=>{for(let[T,D,N]of[[-.08,0,.4],[.09,.05,-.3],[0,-.09,.2]]){let U=vt(y,.05,.065,.2,"#EDE9DB",T,.11,D,8);U.rotation.z=N,Dt(y,.09,.07,.09,"#5E8A47",T-N*.09,.19,D,6,3)}}),M("basket1",-.16,y=>{for(let[T,D]of[[-.1,.04],[.1,-.02],[0,-.1]])Dt(y,.19,.17,.18,"#8DA868",T,.13,D,7,4);for(let T=0;T<3;T++)bt(y,[-.14,.2,.08+T*.03],[.16,.25,.06+T*.03],.016,"#5D8A46",5)}),M("basket2",.7,y=>{for(let T=0;T<7;T++){let D=T*1.05,N=T===0?0:.13;Dt(y,.11,.095,.11,T%2?"#E06E27":"#D4482A",Math.cos(D)*N,T===0?.18:.12,Math.sin(D)*N,7,4)}});let E=e("darai",t,-.62,0,1.02);qe(E,[[.01,0],[.24,0],[.29,.19],[.305,.21],[.29,.215],[.235,.03]],"#B8352A",16);for(let[y,T]of[[-.1,.02],[.1,-.04],[0,.1]])Dt(E,.17,.15,.17,"#9CB873",y,.17,T,7,4);let C=Mt("#ffffff",{map:Ue((y,T)=>{y.fillStyle="#EFE7D2",y.fillRect(0,0,T,T),y.strokeStyle="#332C24",y.lineWidth=8,y.beginPath(),y.arc(T/2,T/2,T*.42,0,ce),y.stroke();for(let D=0;D<12;D++){let N=D*ce/12;y.lineWidth=3,y.beginPath(),y.moveTo(T/2+Math.cos(N)*T*.3,T/2+Math.sin(N)*T*.3),y.lineTo(T/2+Math.cos(N)*T*.4,T/2+Math.sin(N)*T*.4),y.stroke()}y.strokeStyle="#C83B2B",y.lineWidth=5,y.beginPath(),y.moveTo(T/2,T/2),y.lineTo(T/2+48,T/2-42),y.stroke()}),roughness:.5}),L=e("scale",t,1.38,2.2,.88);bt(L,[0,0,0],[0,-.22,0],.008,"#4E4C47",4),vt(L,.115,.115,.045,"#595753",0,-.32,0,10).rotation.x=Math.PI/2,vt(L,.095,.095,.01,C,0,-.32,.025,10).rotation.x=Math.PI/2;for(let y=0;y<3;y++){let T=y*ce/3;bt(L,[0,-.43,0],[Math.cos(T)*.16,-.6,Math.sin(T)*.16],.005,"#5C5A55",4)}return qe(L,[[.01,-.68],[.16,-.66],[.2,-.6]],"#9AA0A3",10),i(2.2,(y,T,D)=>{if(m.rotation.z=.06*qt(y,.48)+.34*Ot(T,.08,.86)*qt(T,3.1),L.rotation.z=.04*qt(y+.3,.42)+.22*Ot(T,.1,.84)*qt(T,2.7),g.rotation.x=-.06+.06*qt(y,.65),D){let N=Ot(T,.08,.78);u.position.y=2.52+N*.12,u.scale.set(1,1+N*.16,1);let U=Ot(T,.12,.72)*(.5+.5*Math.abs(qt(T,6)));v.emissive.lerp(new Pt("#ffd46b"),Math.min(1,U*1.5)),v.emissiveIntensity+=U*2,S.forEach((R,O)=>{let z=Ot(T,.12+O*.1,.64+O*.1);R.position.y=.8+z*.28,R.scale.set(1+z*.12,1-z*.14,1+z*.12)})}})}function mp(r={}){let{stage:t,part:e,addLight:n,finish:i}=Ze("market-arch",r);Ye(t,7.6,2.2,0,.1,.24);let s=Oe("#6F7D84",{metalness:.32}),a=Mt("#9E9584",{roughness:.9}),o=Mt("#A9463B",{roughness:.72}),l=Mt("#C9A85A",{roughness:.48,metalness:.28}),c=Mt("#54585C",{roughness:.85}),h=(y,T)=>{let D=e(y,t,T,0,0);yt(B(D,.66,.44,.66,a,0,.22,0),.14),yt(B(D,.68,.28,.68,"#948B7B",0,.56,0),.12),B(D,.74,.1,.74,"#8A8272",0,.75,0);for(let N of[-.18,.18])for(let U of[-.18,.18])vt(D,.032,.036,3.04,s,N,2.32,U,6);for(let N=0;N<5;N++){let U=.92+N*.56,R=U+.56;bt(D,[-.18,U,.18],[.18,R,.18],.015,s,5),bt(D,[.18,U,-.18],[-.18,R,-.18],.015,s,5),B(D,.42,.04,.42,s,0,R,0)}return xe(D,T<0?-.42:.42,0,.36,1),D};h("pillarL",-2.86);let u=h("pillarR",2.86);Se(u,"\uC624\uC77C\uC7A5",.28,.68,.04,{bg:"#EFE7D2",fg:"#A9463B",border:"#4F3523",vertical:!0},0,1.85,.24);let p=e("archBeam",t,0,3.74,0),d=[],g=[];for(let y=0;y<=8;y++){let T=y/8,D=-3.05+T*6.1,N=.32*Math.sin(T*Math.PI);d.push([D,.32+N,0]),g.push([D,-.2+N*.72,0])}for(let y of[-.18,.18]){pn(p,d.map(([T,D])=>[T,D,y]),.036,s,16,5),pn(p,g.map(([T,D])=>[T,D,y]),.034,s,16,5);for(let T=0;T<8;T++)bt(p,[g[T][0],g[T][1],y],[d[T+1][0],d[T+1][1],y],.018,s,5)}for(let y=1;y<8;y++)bt(p,[d[y][0],d[y][1],-.18],[d[y][0],d[y][1],.18],.018,s,5);let m=e("signMain",t,0,3.92,.28);yt(B(m,4.24,1.06,.18,o,0,0,0),.08),Se(m,"\uC74D\uB0B4\uC2DC\uC7A5",4.02,.9,.14,{bg:"#A9463B",fg:"#EFE7D2",border:"#C9A85A",frame:"#4F3523",sub:"\uC804\uD1B5\uC624\uC77C\uC7A5 \xB7 \uD658\uC601"},0,0,.05);let v=B(m,4.54,.07,.28,c,0,.59,.1);v.rotation.x=.26;let f=B(m,4.54,.07,.28,c,0,.59,-.06);f.rotation.x=-.26,B(m,4.58,.08,.12,"#3D4044",0,.65,.02),Te(m,.14,.28,l,0,.8,.02,6);for(let y of[-2.02,2.02])Dt(m,.14,.18,.14,l,y,.72,.02,6,4);let _=[];for(let y=0;y<10;y++){let T=-1.8+y%5*.9,D=y<5?.48:-.48,N=Mt("#F6E8BE",{roughness:.25});n(N,"#ffd260",1.45,"#000000",0),Dt(m,.075,.075,.06,N,T,D,.135,6,4),_.push(N)}let x=[];for(let[y,T]of[["lampL",-2.56],["lampR",2.56]]){let D=e(y,t,T,3.44,.22);bt(D,[0,0,-.18],[0,.14,.16],.022,"#4C4A46",6),Te(D,.18,.1,"#4F5A52",0,.12,.16,8);let N=Mt("#EFE7CE",{roughness:.28});n(N,"#ffd166",1.7,"#000000",0),x.push(N),Dt(D,.24,.26,.24,N,0,-.02,.16,9,5)}let S=e("pennants",t,0,3.24,.22),M=[];for(let y=0;y<=12;y++){let T=y/12,D=-2.55+T*5.1,N=-.34*Math.sin(T*Math.PI);M.push([D,N,0])}pn(S,M,.01,"#8C7A5C",16,4);let E=[],C=["#EFE7D2","#8A8F5A","#C84B31","#D99B26"];for(let y=0;y<11;y++){let T=(y+1)/12,D=-2.55+T*5.1,N=-.34*Math.sin(T*Math.PI),U=At(S,"flag"+y,D,N,0),R=Te(U,.11,.27,C[y%4],0,-.135,0,3);R.rotation.x=Math.PI,R.scale.set(1,1,.15),E.push(U)}let L=[];for(let y=0;y<6;y++){let T=At(t,"sparkle"+y,-1.5+y*.6,4.65,.3),D=Mt("#F4CB58",{emissive:"#ffcf54",emissiveIntensity:.9,transparent:!0,opacity:.9});Dt(T,.15,.2,.15,D,0,0,0,4,2),L.push([T,D])}return i(2.4,(y,T,D)=>{if(E.forEach((N,U)=>{let R=.09*qt(y+U*.18,.65),O=D?.58*Ot(T,.08,.88)*qt(T-U*.06,3.6):0;N.rotation.x=R+O}),!D)L.forEach(([N])=>{N.visible=!1});else{let N=Ot(T,.06,.78);m.position.y=3.92+N*.14,m.scale.set(1+N*.04,1-N*.04,1),x.forEach((U,R)=>{let O=Math.max(0,qt(T+R*.25,3.5))*Ot(T,.06,.88);U.emissive.set("#ffd166"),U.emissiveIntensity=Math.max(U.emissiveIntensity,O*1.9)}),_.forEach((U,R)=>{let O=Math.max(0,qt(T-R*.08,4))*Ot(T,.04,.9);U.emissive.set("#ffd260"),U.emissiveIntensity=Math.max(U.emissiveIntensity,O*2.1)}),L.forEach(([U,R],O)=>{let z=(T-.1-O*.07)/.45;U.visible=z>0&&z<1,U.visible&&(U.position.set(-1.5+O*.6+Math.sin(z*6)*.12,4.65+z*.82,.3),U.rotation.y=z*6,U.scale.setScalar(Math.sin(z*Math.PI)*2.2),R.opacity=1-z)})}})}function fp(r={}){let{stage:t,part:e,finish:n}=Ze("village-pump",r);Ye(t,5.2,4.2,.1,-.1,.22);let i=-.97,s=Oe("#3F566E",{metalness:.3}),a=Oe("#63676B",{metalness:.48}),o=Mt("#968D7D",{roughness:.92}),l=Me("#8C5F3B","#603E23",{planks:5}),c=Me("#4E3522","#2E1E12",{planks:4}),h=Mt("#6EAEC4",{roughness:.16,metalness:.18}),u=e("apron",t,i+.05,0,.2);yt(vt(u,.96,1.02,.1,o,0,.05,0,8),.14),vt(u,.62,.64,.015,"#6F685B",-.05,.102,.4,10);let p=At(u,"trough",-.05,.1,.4);yt(B(p,.74,.06,.58,"#7A7163",0,.03,0),.12),B(p,.74,.2,.07,"#8E8474",0,.12,.255),B(p,.74,.2,.07,"#8E8474",0,.12,-.255),B(p,.07,.2,.44,"#8E8474",-.335,.12,0),B(p,.07,.2,.44,"#8E8474",.335,.12,0);let d=B(p,.6,.02,.44,h,0,.155,0);qe(p,[[.01,0],[.09,.02],[.11,.08],[.1,.08]],"#E8E2CE",10,.22,.22,.22),bt(p,[.3,.27,.22],[.42,.29,.28],.014,"#E8E2CE",5);let g=At(u,"bucket",-.62,.1,.36);qe(g,[[.01,0],[.13,0],[.17,.28],[.16,.28],[.12,.01]],a,12),pn(g,[[-.17,.26,0],[-.11,.38,.08],[.11,.38,.08],[.17,.26,0]],.008,"#54575B",10,4),xe(u,-.94,0,.46,1),xe(u,.88,0,-.45,.95);let m=e("pumpBody",t,i,.1,-.18);qe(m,[[.01,0],[.21,0],[.21,.05],[.13,.09],[.105,.15],[.115,.48],[.095,.56],[.13,.72],[.16,.84],[.15,.88],[.01,.88]],s,12);for(let C=0;C<4;C++){let L=C*1.57+.78;vt(m,.018,.018,.04,"#876342",Math.cos(L)*.16,.06,Math.sin(L)*.16,6)}B(m,.09,.17,.12,"#4A4D52",0,.95,-.02),bt(m,[0,.64,.09],[0,.54,.43],.046,s,8,.038),B(m,.024,.1,.22,s,0,.54,.22),vt(m,.045,.045,.07,"#34495E",0,.52,.44,8),bt(m,[0,.58,.36],[0,.65,.4],.008,"#4A4D52",5);let v=e("pumpHandle",t,i,1.07,-.2);vt(v,.028,.028,.15,"#595957",0,0,0,8).rotation.z=Math.PI/2,bt(v,[0,0,0],[0,.08,-.66],.024,"#34495E",7),Dt(v,.095,.095,.13,"#4B3A2C",0,.09,-.68,8,4),bt(v,[0,0,.04],[0,-.22,.04],.016,"#8B8F92",6);let f=[];for(let C=0;C<8;C++){let L=At(t,"waterDrop"+C,i,.6,.25),y=Mt("#BBE7FA",{roughness:.2,transparent:!0,opacity:.88});Dt(L,.075,.095,.075,y,0,0,0,6,4),f.push([L,y])}let _=Mt("#BBE0EE",{roughness:.18,transparent:!0,opacity:0,depthWrite:!1}),x=At(t,"waterStream",i,0,0);pn(x,[[0,.6,.27],[0,.52,.35],[0,.4,.42],[0,.27,.47]],.024,_,10,6),x.visible=!1;let S=[];for(let C=0;C<2;C++){let L=Mt("#E4F3F8",{transparent:!0,opacity:0,depthWrite:!1}),y=At(t,"ripple"+C,i,.27,.5);Ni(y,.06,.006,L,0,0,0,16,3).rotation.x=Math.PI/2,y.visible=!1,S.push([y,L])}let M=e("pyeongsang",t,.92,0,.24);for(let C of[-.94,.94]){for(let L of[-.68,.68])B(M,.11,.42,.11,c,C,.21,L);bt(M,[C,.18,-.68],[C,.39,-.4],.025,c,5),bt(M,[C,.18,.68],[C,.39,.4],.025,c,5)}B(M,2.04,.06,.06,c,0,.18,.68),B(M,2.04,.06,.06,c,0,.18,-.68),B(M,2.16,.07,1.62,c,0,.42,0);for(let C=0;C<6;C++)yt(B(M,2.12,.025,.22,l,0,.465,-.64+C*.256),.08);B(M,1.38,.016,1.05,"#CBB782",-.18,.485,.04),vt(M,.12,.12,.01,"#DFCC96",-.62,.496,.28,8),bt(M,[-.62,.496,.38],[-.62,.496,.54],.01,"#755331",5),vt(M,.29,.26,.04,"#593922",.22,.62,.06,10);for(let C=0;C<4;C++){let L=C*1.57+.78;B(M,.035,.12,.035,"#4A2F1C",.22+Math.cos(L)*.18,.54,.06+Math.sin(L)*.18)}qe(M,[[.01,0],[.09,.01],[.1,.08],[.06,.14],[.07,.16]],"#D6A438",10,.14,.64,0),vt(M,.03,.024,.045,"#EFE7D2",.04,.66,.15,8),vt(M,.03,.024,.045,"#EFE7D2",.38,.66,.14,8),vt(M,.11,.09,.015,"#EFE7D2",.3,.648,.02,10),Dt(M,.15,.1,.15,"#3E6E3B",.3,.665,.02,8,4),vt(M,.065,.065,.012,"#D9433D",.3,.708,.02,8);let E=e("trellisTree",t,1.55,0,-1.06);for(let C=0;C<3;C++){let L=C*2.1+.4;bt(E,[Math.cos(L)*.24,.04,Math.sin(L)*.24],[0,.26,0],.075,c,5,.05)}yt(bt(E,[0,.015,0],[-.15,1.55,.15],.16,c,7,.12),.14),bt(E,[-.15,1.55,.15],[-.85,2.38,.78],.1,c,6,.055),bt(E,[-.15,1.55,.15],[.55,2.25,.35],.09,c,6,.05);for(let[C,L,y,T,D]of[[-.78,2.48,.85,1.32,Fe.olive],[-.12,2.66,.36,1.48,"#7A824D"],[.54,2.34,.4,1.24,"#929158"],[-1.22,2.24,.96,.95,Fe.olive]])yt(Dt(E,T,T*.74,T*.95,D,C,L,y,7,4),.12);for(let[C,L,y]of[[-.86,2.08,.96],[-.42,2.2,.62],[.24,2.15,.56],[-1.08,1.98,.82],[.55,2.02,.42]]){let T=C*1.25+.04,D=y*1.25+.12;Dt(E,.13,.11,.13,"#D9792E",T,L-.05,D,7,4),B(E,.04,.016,.04,"#485932",T,L+.007,D)}return xe(E,.22,0,.18,1.1),n(2.3,(C,L,y)=>{if(E.rotation.z=.016*qt(C,.38)+.04*Ot(L,.1,.85)*qt(L,3),E.position.y=.3*Math.abs(E.rotation.z),d.position.y=.155+.004*qt(C,.8),!y)f.forEach(([T])=>{T.visible=!1}),x.visible=!1,S.forEach(([T])=>{T.visible=!1});else{let T=Ot(L,.14,.86);x.visible=T>.02,_.opacity=.75*T,x.scale.set(1,1,1),S.forEach(([U,R],O)=>{let z=((L-.18)*3+O*.5)%1;U.visible=T>.05&&L>.18,U.scale.setScalar(.6+z*2.4),R.opacity=.6*(1-z)*T});let D=Ot(L,.06,.84)*Math.sin(pi((L-.06)/.78)*Math.PI*6);v.rotation.x=-.45*D;let N=Math.max(0,-D);m.scale.set(1+N*.08,1-N*.09,1+N*.08),d.scale.set(1+.05*Ot(L,.2,.85),1,1+.05*Ot(L,.2,.85)),f.forEach(([U,R],O)=>{let z=(L-.14-O*.08)/.34;U.visible=z>0&&z<1,U.visible&&(U.position.set(i+Math.sin(O*1.9)*.05,.6-.42*z*z+.04*Math.sin(z*Math.PI),.25+z*.36),U.scale.setScalar(.85+Math.sin(z*Math.PI)*.45),R.opacity=.9*(1-z*.6))})}})}var bh=[{id:"grandma-house",name:"\uD560\uBA38\uB2C8 \uC2AC\uB808\uC774\uD2B8\uC9D1",zone:"\uC2DC\uACE8 \uB9C8\uB2F9",accent:"#2E6896",create:lp,budget:8e3,size:"\uB108\uBE44 6.4 m \xB7 \uB192\uC774 3.45 m \xB7 \uAE4A\uC774 4.6 m",gag:"\uBBF8\uB2EB\uC774 \uCC3D\uD638\uC9C0 \uBB38\uC774 \uC5F4\uB9AC\uACE0 \uAD74\uB69D\uC5D0\uC11C 5\uC5F0\uD0C0 \uC5F0\uAE30 \uACE0\uB9AC\uC640 \uD070 \uB9E4\uC5F0\uC774 \uD130\uC9C0\uBA70 \uCC98\uB9C8\uC758 \uACE0\uCD94\xB7\uC625\uC218\uC218\uAC00 \uD754\uB4E4\uB9BD\uB2C8\uB2E4.",note:"\uC0C8\uB9C8\uC744 \uD30C\uB791 \uACE8\uC2AC\uB808\uC774\uD2B8 \uC9C0\uBD95, \uD207\uB9C8\uB8E8\uC640 \uB3D7\uC790\uB9AC, \uB313\uB3CC \uC704 \uAC80\uC815 \uACE0\uBB34\uC2E0 \uD55C \uCF24\uB808\uAE4C\uC9C0 \uB2F4\uC558\uC2B5\uB2C8\uB2E4.",position:[-6.8,0,-4.6],rotationY:.14},{id:"stone-gate",name:"\uB3CC\uB2F4\uACFC \uCCA0\uB300\uBB38",zone:"\uC2DC\uACE8 \uB9C8\uB2F9",accent:"#3E7C59",create:cp,budget:5e3,size:"\uB108\uBE44 5.6 m \xB7 \uB192\uC774 2.35 m \xB7 \uAE4A\uC774 0.85 m",gag:"\uC591\uCABD \uCD08\uB85D \uCCA0\uB300\uBB38\uC774 \uACBD\uCCA9\uC744 \uCD95\uC73C\uB85C \uD65C\uC9DD \uC5F4\uB838\uB2E4\uAC00 \uD241\uACA8 \uB2EB\uD788\uBA70 \uC6B0\uCCB4\uD1B5 \uB69C\uAED1\uC774 \uC138 \uBC88 \uB35C\uCEF9\uAC70\uB9BD\uB2C8\uB2E4.",note:"\uAE30\uC640\uB97C \uC5B9\uC740 \uB3CC\uB2F4, \uB0A1\uC740 \uC6B0\uCCB4\uD1B5\uACFC \uB300\uBB38 \uB4F1, \uB2F4\uC7A5 \uB108\uBA38\uB85C \uBED7\uC740 \uAC10\uB098\uBB34 \uAC00\uC9C0\uB97C \uBC30\uCE58\uD588\uC2B5\uB2C8\uB2E4.",position:[-6.4,0,2.6],rotationY:.12},{id:"village-pump",name:"\uB9C8\uC744 \uD3C9\uC0C1\uACFC \uC791\uB450\uD38C\uD504",zone:"\uC2DC\uACE8 \uB9C8\uB2F9",accent:"#3A5998",create:fp,budget:6e3,size:"\uB108\uBE44 4.4 m \xB7 \uB192\uC774 3.25 m \xB7 \uAE4A\uC774 3.4 m",gag:"\uC791\uB450\uD38C\uD504 \uC190\uC7A1\uC774\uAC00 \uC138 \uBC88 \uC529\uC529\uD558\uAC8C \uC6C0\uC9C1\uC774\uACE0 \uBB3C\uC904\uAE30\uAC00 \uB3CC\uAD6C\uC720\uB85C \uD3EC\uBB3C\uC120\uC744 \uADF8\uB9AC\uBA70 \uC3DF\uC544\uC9D1\uB2C8\uB2E4.",note:"\uB0A8\uC0C9 \uBB34\uC1E0 \uC791\uB450\uD38C\uD504, \uBB3C\uAD6C\uC720, \uC18C\uBC18\uACFC \uC591\uC740\uC8FC\uC804\uC790\uAC00 \uB193\uC778 \uB098\uBB34 \uD3C9\uC0C1, \uADF8\uB298 \uAC10\uB098\uBB34\uB97C \uD55C \uC138\uD2B8\uB85C \uBB36\uC5C8\uC2B5\uB2C8\uB2E4.",position:[-.85,0,-4.2],rotationY:-.06},{id:"general-store",name:"\uB9CC\uBB3C\uC0C1\uD68C (\uAD6C\uBA4D\uAC00\uAC8C)",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#D45D2A",create:hp,budget:8e3,size:"\uB108\uBE44 5.2 m \xB7 \uB192\uC774 3.65 m \xB7 \uAE4A\uC774 4.2 m",gag:"\uC720\uB9AC \uBBF8\uB2EB\uC774\uBB38\uC774 \uC5F4\uB9AC\uACE0 \uAC04\uD310\uC774 \uD754\uB4E4\uB9AC\uBA70 \uC55E\uCABD \uC0AC\uD0D5 \uBCD1\uACFC \uACFC\uC77C \uC0C1\uC790\uAC00 \uCC28\uB840\uB85C \uAED1\uCDA9 \uB701\uB2C8\uB2E4.",note:"\uC8FC\uD669 \uC904\uBB34\uB2AC \uCC28\uC591, \uC30D \uAC13\uB4F1, \uB9CC\uBB3C\uC0C1\uD68C \uD604\uD310, \uB098\uBB34 \uD3C9\uBCA4\uCE58\uC640 \uC88C\uD310\uC758 \uC0AC\uD0D5 \uBCD1 \uC138 \uAC1C\uB97C \uD45C\uD604\uD588\uC2B5\uB2C8\uB2E4.",position:[1.35,0,1.25],rotationY:.48},{id:"barbershop",name:"\uC0BC\uAC70\uB9AC \uC774\uBC1C\uAD00",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#CC3333",create:up,budget:7e3,size:"\uB108\uBE44 4.4 m \xB7 \uB192\uC774 3.85 m \xB7 \uAE4A\uC774 3.8 m",gag:"\uC0BC\uC0C9 \uD68C\uC804\uB4F1\uC774 \uACE0\uC18D \uD68C\uC804\uD558\uBA70 \uC5EC\uB2EB\uC774\uBB38\uC774 \uC5F4\uB9AC\uACE0 \uCD9C\uC785\uBB38\uC5D0\uC11C \uBE44\uB217\uBC29\uC6B8 \uC5EC\uC12F \uAC1C\uAC00 \uB465\uC2E4 \uB5A0\uC624\uB985\uB2C8\uB2E4.",note:"\uD0C0\uC77C \uD5C8\uB9AC\uBCBD\uACFC \uBC14\uB79C \uBBF8\uC7A5\uBCBD, \uAC00\uB85C\xB7\uC138\uB85C \uC774\uBC1C\uAD00 \uAC04\uD310, \uC601\uC5C5\uC911 \uD33B\uB9D0\uACFC \uD68C\uC804\uB4F1\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",position:[8.6,0,-1],rotationY:-.52},{id:"rice-mill",name:"\uB5A1\uBC29\uC557\uAC04",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#D99B26",create:dp,budget:7500,size:"\uB108\uBE44 5.4 m \xB7 \uB192\uC774 4.15 m \xB7 \uAE4A\uC774 4.4 m",gag:"\uAC74\uBB3C\uC774 \uBC29\uC544 \uCC27\uB4EF \uC138 \uBC88 \uB4E4\uC369\uC774\uACE0 \uAD74\uB69D\uC5D0\uC11C \uD558\uC580 \uAE40\uC774 \uC19F\uAD6C\uCE58\uBA70 \uC300\uC790\uB8E8\uB4E4\uC774 \uD30C\uB81B\uD2B8 \uC704\uC5D0\uC11C \uB701\uB2C8\uB2E4.",note:"\uB178\uB780 \uB5A1\uBC29\uC557\uAC04 \uD604\uD310, \uC678\uBCBD \uD68C\uC804 \uD480\uB9AC, \uD5DB\uAC04\uD615 \uBBF8\uB2EB\uC774\uBB38, \uB9C8\uB300\uC790\uB8E8 \uB124 \uD3EC\uB300\uC640 \uC9C0\uBD95 \uD658\uAE30\uAD6C\uB97C \uB2F4\uC558\uC2B5\uB2C8\uB2E4.",position:[5,0,-5.6],rotationY:-.05},{id:"market-stall",name:"\uC624\uC77C\uC7A5 \uC88C\uD310 \uCC9C\uB9C9",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#2B857D",create:pp,budget:5500,size:"\uB108\uBE44 3.6 m \xB7 \uB192\uC774 2.85 m \xB7 \uAE4A\uC774 2.4 m",gag:"\uCCAD\uB85D \uCC9C\uB9C9\uC774 \uBC14\uB78C\uC5D0 \uBD80\uD480\uACE0 \uC54C\uC804\uAD6C \uAC13\uB4F1\uC774 \uD754\uB4E4\uB9AC\uBA70 \uCC44\uC18C\xB7\uAC10 \uBC14\uAD6C\uB2C8 \uC138 \uAC1C\uAC00 \uBC88\uAC08\uC544 \uD280\uC5B4 \uC624\uB985\uB2C8\uB2E4.",note:"\uAE30\uC6B8\uC5B4\uC9C4 \uB098\uBB34 \uC9C4\uC5F4\uB300, \uBB34\xB7\uBC30\uCD94\xB7\uAC10\uC774 \uB2F4\uAE34 \uB300\uBC14\uAD6C\uB2C8, \uB9E4\uB2EC\uB9B0 \uC190\uC800\uC6B8\uACFC \uC2DC\uACE8\uCC44\uC18C \uD33B\uB9D0\uC744 \uBC30\uCE58\uD588\uC2B5\uB2C8\uB2E4.",position:[6.8,0,2.6],rotationY:-.82},{id:"market-arch",name:"\uC74D\uB0B4\uC2DC\uC7A5 \uC785\uAD6C \uC544\uCE58",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#A83248",create:mp,budget:5e3,size:"\uB108\uBE44 6.8 m \xB7 \uB192\uC774 4.65 m \xB7 \uAE4A\uC774 1.15 m",gag:"\uC74D\uB0B4\uC2DC\uC7A5 \uAC04\uD310\uC774 \uB4E4\uC369\uC774\uACE0 \uB9CC\uAD6D\uAE30 \uC5F4\uD55C \uC7A5\uC774 \uD384\uB7ED\uC774\uBA70 \uC591\uCABD \uB465\uADFC \uAC00\uB85C\uB4F1\uC774 \uBC88\uAC08\uC544 \uBC18\uC9DD\uC785\uB2C8\uB2E4.",note:"\uCF58\uD06C\uB9AC\uD2B8 \uC8FC\uCDA7\uB3CC \uC704 \uCCA0\uC81C \uD2B8\uB7EC\uC2A4 \uAE30\uB465, \uC8FC\uD64D\uBE5B \uC74D\uB0B4\uC2DC\uC7A5 \uC544\uCE58 \uAC04\uD310, \uC904\uC5D0 \uB9E4\uB2E8 \uC624\uC77C\uC7A5 \uAE43\uBC1C\uC744 \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.",position:[4.5,0,5.4],rotationY:-.18}];var Yt=r=>document.getElementById(r),Th=document.body.dataset.prefix||"./",gp=bh.find(r=>r.id===document.body.dataset.item),xp=Yt("stage"),os=Yt("scene"),_p=Yt("announcer");function fi(r){_p&&(_p.textContent=r)}var en;try{en=new Ho({canvas:os,antialias:!0,alpha:!1})}catch(r){throw Yt("label").textContent="WebGL\uC744 \uCD08\uAE30\uD654\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",Yt("detail").innerHTML='<p class="notice">\uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C WebGL \uB80C\uB354\uB9C1\uC744 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544 3D \uC7A5\uBA74\uC744 \uD45C\uC2DC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.</p>',r}en.setPixelRatio(Math.min(devicePixelRatio,2));en.shadowMap.enabled=!0;en.shadowMap.type=bo;en.toneMapping=Js;en.toneMappingExposure=1.04;en.outputColorSpace=Le;var sn=new Yi,Sn=new ze(34,1,.05,160),mi=new jo(Sn,os);mi.enableDamping=!0;mi.maxPolarAngle=Math.PI*.48;var{key:wh,setMood:yf}=jd(sn,en);wh.shadow.intensity=.44;var xf=Mt("#d4d4c1",{roughness:.94}),cr=new ae(new Vn(180,180),xf);cr.rotation.x=-Math.PI/2;cr.receiveShadow=!0;cr.position.y=-.015;sn.add(cr);var _e=new He;_e.name="villageEnv";sn.add(_e);var Mf=Ue((r,t)=>{r.fillStyle="#BDA888",r.fillRect(0,0,t,t);for(let e=0;e<160;e++)r.fillStyle=e%3===0?"#CEBC9D":e%2===0?"#A99474":"#968264",r.globalAlpha=.14+e%4*.05,r.beginPath(),r.arc(e*73%t,e*131%t,4+e%7*5,0,ce),r.fill();r.globalAlpha=.35;for(let e=0;e<240;e++)r.fillStyle=e%2===0?"#7D6E59":"#D5C6AA",r.fillRect(e*47%t,e*89%t,2+e%3,2+e%2)},512,{repeat:[4,3]}),Mp=Ue((r,t)=>{r.fillStyle="#808080",r.fillRect(0,0,t,t);for(let e=0;e<280;e++)r.fillStyle=e%2===0?"#a8a8a8":"#585858",r.fillRect(e*47%t,e*89%t,3+e%4,3+e%3)},512,{repeat:[4,3],linear:!0}),Sf=Mt("#ffffff",{map:Mf,bumpMap:Mp,bumpScale:.016,roughness:.94});yt(B(_e,27.5,.14,18.8,Sf,.8,-.085,-.4),.05);B(_e,12.2,.025,10.6,"#C4AF90",-5.4,-.004,-1.2);var Sp=Mt("#A89479",{bumpMap:Mp,bumpScale:.02,roughness:.95}),bf=B(_e,4.4,.025,13.8,Sp,4.3,-.003,.2);bf.rotation.y=-.22;for(let r of[-.85,.85]){let t=B(_e,.45,.012,13.2,"#97836A",4.3+r*Math.cos(-.22),.005,.2-r*Math.sin(-.22));t.rotation.y=-.22}var Ef=B(_e,15.8,.024,3.1,Sp,.2,-.004,-.8);Ef.rotation.y=.08;for(let r=0;r<10;r++){let t=-4.2+r*1.15,e=B(_e,.56,.09,.22,r%2?"#8E8575":"#9B9281",1.65-t*.22,.03,t);e.rotation.y=-.22+(r%3-1)*.05}for(let r=0;r<7;r++)B(_e,.62,.1,.24,"#8A8070",-10.8+r*1.45,.03,-7.85);var ra=new He;ra.position.set(-2.5,0,1.9);ra.rotation.y=.25;_e.add(ra);vt(ra,.055,.07,1.55,"#68472C",0,.775,0,7);Se(ra,"\uC74D\uB0B4\uC2DC\uC7A5 \u2192",.88,.26,.04,{bg:"#EFE7D2",fg:"#33261C",border:"#8B5E3C",frame:"#5A3E2A"},.12,1.38,.06);for(let r=0;r<20;r++){let t=-11.4+r*1.24;vt(_e,.045,.06,.68,"#8B5E3C",t,.34,-8.8,6)}bt(_e,[-11.5,.24,-8.8],[12.3,.24,-8.8],.032,"#9E734E",6);bt(_e,[-11.5,.5,-8.8],[12.3,.5,-8.8],.032,"#9E734E",6);for(let[r,t,e,n]of[[-11.2,-7.8,1.18,!0],[1.8,-8.4,1,!1],[11,-6.8,1.12,!0]]){let i=new He;if(i.position.set(r,0,t),_e.add(i),vt(i,.14*e,.23*e,1.9*e,"#5A3E2A",0,.95*e,0,7),n)yt(Dt(i,2.3*e,1.5*e,2.2*e,"#6E7949",0,2.2*e,0,8,5),.1),yt(Dt(i,1.8*e,1.3*e,1.7*e,"#7F8853",.45*e,2.65*e,.25*e,7,4),.1),yt(Dt(i,1.5*e,1.1*e,1.4*e,"#8A8F5A",-.55*e,2.35*e,-.2*e,7,4),.1);else{yt(Dt(i,2.2*e,1.7*e,2.1*e,"#7F8654",0,2.3*e,0,8,5),.1),yt(Dt(i,1.6*e,1.3*e,1.5*e,"#8A8F5A",.65*e,2*e,.35*e,7,4),.1);for(let[s,a,o]of[[-.5,1.9,.7],[.6,1.8,.5],[.1,2.1,.8]])Dt(i,.11,.095,.11,"#E07428",s*e,a*e,o*e,6,3)}}var Ah=[-10.4,0,4.6],Ch=[11.6,0,-4.6];for(let[r,,t]of[Ah,Ch]){vt(_e,.09,.12,5.4,"#a69e8c",r,2.7,t,8),B(_e,1.06,.08,.09,"#7a593c",r,4.95,t),bt(_e,[r-.36,4.95,t],[r,4.62,t],.018,"#6B4D33",5),bt(_e,[r+.36,4.95,t],[r,4.62,t],.018,"#6B4D33",5);for(let e of[-.36,.36])vt(_e,.034,.038,.07,"#EAE4D0",r+e,5.02,t,8)}pn(_e,[[Ah[0]+.36,5.02,Ah[2]],[-3,4.1,1.6],[4.4,4.05,-1.6],[Ch[0]-.36,5.02,Ch[2]]],.015,"#423d35",18,4);for(let[r,t]of[[-10.6,5.2],[-9.4,-7.2],[-3.2,-7.6],[2.4,-7.4],[9.8,-7.8],[11.8,4.8],[-2.8,5.2],[8.8,5.6]])xe(_e,r,0,t,1.25);var bp=[];for(let r=0;r<16;r++){let t=Mt("#ffe6a3",{emissive:"#ffcf66",emissiveIntensity:.9,transparent:!0,opacity:.45}),e=Dt(_e,.06,.06,.06,t,-9+r*1.2,1+r%4*.7,-5+r*3%10,5,3);e.castShadow=!1,bp.push([e,t,e.position.clone(),r])}var mn=bh.map(r=>{let t=r.create();sn.add(t.root);let e=new He;return e.add(Yd(t.root).mesh),sn.add(e),{...r,api:t,contact:e}}),lr=new He;lr.name="companionProps";lr.visible=!1;sn.add(lr);var bn=null,Kn=!1,$o="",Tf={mompe:{pos:[-9.2,0,-2],rotY:.36},jangdok:{pos:[-3.9,0,-4.2],rotY:-.25},darai:{pos:[-5.6,0,-1.4],rotY:.2},kimchi:{pos:[-5.6,.14,-1.35],rotY:.5},"rice-cooker":{pos:[-5.95,.43,-2.65],rotY:.14},"rice-dispenser":{pos:[-5.45,.43,-2.65],rotY:.14},"crt-tv":{pos:[-7.05,.43,-2.8],rotY:.14},"stand-fan":{pos:[-1.1,.49,-4.55],rotY:-.2},"walker-cart":{pos:[-4.4,0,1.6],rotY:.9},tiller:{pos:[-9.4,0,1],rotY:.85},"village-speaker":{pos:[-2.4,0,-.4],rotY:.25},"yeontan-stove":{pos:[-3.3,0,-2.4],rotY:.3},handcart:{pos:[3.6,0,-2.6],rotY:-.5},popper:{pos:[3.9,0,3.9],rotY:.4},hojokban:{pos:[-5.25,.43,-2.15],rotY:.14},"najeon-box":{pos:[-6.4,.43,-2.25],rotY:.14},"yugi-setting":{pos:[-5.25,.43+.273*.86,-2.15],rotY:.14},gomusin:{pos:[-5.2,0,-1.7],rotY:.14},dosirak:{pos:[3.35,0,2.35],rotY:.14},"phone-booth":{pos:[-1.9,0,2.9],rotY:.3},"cargo-bike":{pos:[-4.6,0,3.25],rotY:0}};function wf(r){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");return t.setAttribute("viewBox","0 0 32 32"),t.setAttribute("width","26"),t.setAttribute("height","26"),t.setAttribute("aria-hidden","true"),t.innerHTML=`<polygon points="4,15 16,5 28,15" fill="${r}"/><rect x="7" y="15" width="18" height="12" fill="#e7dec8" stroke="#5a3e2a" stroke-width="1.5"/><rect x="13" y="19" width="6" height="8" fill="#7c5334"/>`,t}var Af=Yt("list"),Ep=new Map,Lt=null,$n=!0,tn=!1,Qn=!1,Jo=null,Rh=0;for(let r of mn){let t=document.createElement("li"),e=document.createElement("button");e.className="row",e.type="button",e.setAttribute("aria-pressed","false");let n=document.createElement("span");n.className="thumb",n.append(wf(r.accent));let i=document.createElement("span");i.className="row-text";let s=document.createElement("b");s.textContent=r.name;let a=document.createElement("span");a.className="row-zone",a.textContent=r.zone,i.append(s,a);let o=document.createElement("small");o.textContent=r.api.triangles.toLocaleString()+" \u25B3",e.append(n,i,o),e.onclick=()=>sa(r),t.append(e),Af.append(t),Ep.set(r,e)}function Cf(r){let t=new Set;return r.root.traverse(e=>{e.isGroup&&!["motion",r.root.name].includes(e.name)&&t.add(e.name)}),[...t]}function Qo(){yf(tn),tn?(sn.background=new Pt(Lt?"#e6b894":"#dca277"),sn.fog=Lt?null:new Nr(14261103,.014),en.toneMappingExposure=1.02,cr.material.color.set(Lt?"#c9a585":"#b99374")):(sn.background=new Pt(Lt?"#eeeee7":"#e5e0d0"),sn.fog=Lt?null:new Nr(15065296,.011),en.toneMappingExposure=1.04,cr.material.color.set(Lt?"#e3e3d7":"#d4d4c1"));for(let r of mn){let t=r.api.root.userData.nightLights||[];for(let e of t)e.material.emissive.copy(tn?e.duskColor:e.dayColor),e.material.emissiveIntensity=tn?e.duskIntensity:e.dayIntensity}if(bn)for(let r of bn){let t=r.api.root.userData.nightLights||[];for(let e of t)e.material.emissive.copy(tn?e.duskColor:e.dayColor),e.material.emissiveIntensity=tn?e.duskIntensity:e.dayIntensity}}function Ih(){let r=new I,t=new I;if(Lt){let a=new Ae().setFromObject(Lt.api.root);a.getSize(t),a.getCenter(r)}else r.set(.6,1.1,-.5),t.set(24.5,5.2,15.5);let e=Lt?qd(Lt.id):new I(2,4.2,7.6),n=Lt?Math.max(t.y,t.x/Sn.aspect,t.z/Sn.aspect,(t.x+t.z)*.52):Math.max(9.8,24/Sn.aspect),i=(Lt?1.38:1.24)*n/(2*Math.tan(rr.degToRad(Sn.fov/2)));mi.target.copy(r),Sn.position.copy(r).addScaledVector(e.normalize(),i),mi.minDistance=i*.18,mi.maxDistance=i*3.2,mi.update();let s=Lt?Math.max(n*1.35,3):16.5;Object.assign(wh.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:1,far:60}),wh.shadow.camera.updateProjectionMatrix()}function Ph(){let r=Yt("detail");if(r.replaceChildren(),Lt){let t=document.createElement("h2");t.textContent=`${Lt.name} (${Lt.zone})`;let e=document.createElement("p");e.className="muted",e.textContent=`${Lt.size} \xB7 \uC0BC\uAC01\uD615 ${Lt.api.triangles.toLocaleString()} / ${Lt.budget.toLocaleString()} \u25B3`;let n=document.createElement("p");n.textContent=Lt.note;let i=document.createElement("p");i.textContent="\uC5F0\uCD9C: "+Lt.gag;let s=document.createElement("div");s.className="detail-links";let a=document.createElement("a");a.href=`${Th}buildings/${Lt.id}/${Lt.id}.preview.html`,a.textContent="\uAC1C\uBCC4 \uBBF8\uB9AC\uBCF4\uAE30 \uD398\uC774\uC9C0 \uC5F4\uAE30",s.append(a);let o=document.createElement("details"),l=document.createElement("summary");l.textContent="\uC870\uB9BD \uBD80\uD488 \uBAA9\uB85D \uBCF4\uAE30";let c=document.createElement("p");c.textContent=Cf(Lt.api).join(" \xB7 "),o.append(l,c),r.append(t,e,n,i,s,o)}else{let t=document.createElement("h2");t.textContent="1980\u201390\uB144\uB300 \uC2DC\uACE8 \uB9C8\uC744\uACFC \uC74D\uB0B4 \uC2DC\uC7A5 \uBC30\uCE58";let e=document.createElement("p");if(e.textContent="\uC67C\uCABD\uC5D0\uB294 \uD560\uBA38\uB2C8 \uC2AC\uB808\uC774\uD2B8\uC9D1\uACFC \uB3CC\uB2F4\xB7\uB300\uBB38\xB7\uB9C8\uC744 \uD3C9\uC0C1 \uB9C8\uB2F9\uC774, \uC624\uB978\uCABD\uC5D0\uB294 \uB9CC\uBB3C\uC0C1\uD68C\xB7\uC0BC\uAC70\uB9AC \uC774\uBC1C\uAD00\xB7\uB5A1\uBC29\uC557\uAC04\xB7\uC624\uC77C\uC7A5 \uCC9C\uB9C9\uACFC \uC74D\uB0B4\uC2DC\uC7A5 \uC544\uCE58\uAC00 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uAC74\uBB3C\uC744 \uD074\uB9AD\uD558\uBA74 \uAC00\uAE4C\uC774\uC11C \uBD80\uD488\uC744 \uC0B4\uD3B4\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.",r.append(t,e),$o){let n=document.createElement("p");n.className="notice",n.textContent=$o,r.append(n)}}}function Dh(){Yt("explode").setAttribute("aria-pressed",String(Qn)),Yt("explode").textContent=Qn?"\uBD80\uD488 \uBAA8\uC73C\uAE30":"\uBD80\uD488 \uD3BC\uCE58\uAE30"}function sa(r){Lt=r,Qn=!1,Jo=null,Rh++;for(let n of mn)n.api.root.visible=!r||n===r,r?(n.api.root.position.set(0,0,0),n.api.root.rotation.y=0):(n.api.root.position.fromArray(n.position),n.api.root.rotation.y=n.rotationY||0),n.contact.position.copy(n.api.root.position),n.contact.rotation.copy(n.api.root.rotation),n.contact.visible=!!r&&n===r,n.api.idleEnabled=$n,n.api.stopGag?.(),Ep.get(n).setAttribute("aria-pressed",String(n===r));_e.visible=!r,cr.position.y=r?-.0012:-.155,lr.visible=!r&&Kn;let t=Yt("main-heading");t&&(t.textContent=r?r.name:"\uC2DC\uACE8\uB3D9\uB124 \xB7 \uC74D\uB0B4\uC2DC\uC7A5 \uC804\uCCB4 \uBC30\uCE58"),Yt("label").textContent=r?r.name:"\uC2DC\uACE8\uB3D9\uB124 \xB7 \uC74D\uB0B4\uC2DC\uC7A5 (8\uAC1C \uC7A5\uC18C)",Yt("gag").textContent=r?"\uC5F0\uCD9C!":"\uB9C8\uC744 \uC804\uCCB4 \uC5F0\uCD9C!",Yt("explode").hidden=!r,Dh(),Yt("props-toggle").hidden=!!r;let e=mn.reduce((n,i)=>n+i.api.triangles,0);Yt("stats").textContent=r?`${r.api.triangles.toLocaleString()} / ${r.budget.toLocaleString()} \u25B3`:`\uCD1D ${e.toLocaleString()} \u25B3 (8\uAC1C \uAC74\uBB3C)`,Qo(),Ph(),Ih(),fi(r?`${r.name} \uC120\uD0DD\uB428`:"\uB9C8\uC744 \uC804\uCCB4 \uBCF4\uAE30\uB85C \uC804\uD658\uB428")}Yt("village").onclick=()=>sa(null);function Tp(){Qn=!1,Dh();let r=++Rh,t=Lt?[Lt]:mn,e=t.map(n=>(n.contact.visible=!1,n.api.playGag()));if(!Lt&&Kn&&bn)for(let n of bn)e.push(n.api.playGag());Promise.all(e).then(()=>{if(r===Rh)for(let n of t)n.contact.visible=!!Lt&&n===Lt&&!Qn}),fi(Lt?`${Lt.name} \uC5F0\uCD9C \uC2E4\uD589`:"\uB9C8\uC744 \uC804\uCCB4 \uC5F0\uCD9C \uC2E4\uD589")}Yt("gag").onclick=Tp;Yt("idle").onclick=()=>{$n=!$n,mn.forEach(r=>{r.api.idleEnabled=$n}),bn&&bn.forEach(r=>{r.api.idleEnabled=$n}),Yt("idle").setAttribute("aria-pressed",String($n)),Yt("idle").textContent="\uB300\uAE30 \uB3D9\uC791 "+($n?"\uCF1C\uC9D0":"\uAEBC\uC9D0"),fi("\uB300\uAE30 \uB3D9\uC791 "+($n?"\uCF1C\uC9D0":"\uAEBC\uC9D0"))};Yt("sunset").onclick=()=>{tn=!tn,Yt("sunset").setAttribute("aria-pressed",String(tn)),Yt("sunset").textContent=tn?"\uB0AE \uD587\uC0B4":"\uB178\uC744 \uBD84\uC704\uAE30",Qo(),fi(tn?"\uB178\uC744 \uBD84\uC704\uAE30\uB85C \uC804\uD658":"\uB0AE \uD587\uC0B4\uB85C \uC804\uD658")};Yt("explode").onclick=()=>{Qn=!Qn,Lt&&(Lt.contact.visible=!Qn),Dh(),fi(Qn?"\uBD80\uD488 \uD3BC\uCE58\uAE30 \uCF1C\uC9D0":"\uBD80\uD488 \uBAA8\uC73C\uAE30")};async function wp(){if(bn)return Kn=!Kn,lr.visible=!Lt&&Kn,Yt("props-toggle").setAttribute("aria-pressed",String(Kn)),Yt("props-toggle").textContent=Kn?"\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uC228\uAE30\uAE30":"\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uBD88\uB7EC\uC624\uAE30",fi(Kn?"\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uD45C\uC2DC\uB428":"\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uC228\uAE40"),!0;Yt("props-toggle").disabled=!0,Yt("props-toggle").textContent="\uC18C\uD488 \uBD88\uB7EC\uC624\uB294 \uC911\u2026";try{let r=[`${Th}../country-yard/catalog.js`,`${Th}../\uC2DC\uACE8\uB9C8\uB2F9/catalog.js`],t=null;for(let e of r)try{t=await import(e);break}catch{}if(!t)throw new Error("Companion set catalog not found");return bn=t.catalog.map(e=>{let n=e.create({idle:$n}),i=Tf[e.id]||{pos:e.position,rotY:0};return n.root.position.fromArray(i.pos),n.root.rotation.y=i.rotY,lr.add(n.root),{id:e.id,api:n}}),Kn=!0,lr.visible=!Lt,Qo(),$o=`\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 ${bn.length}\uC885\uC744 \uD560\uBA38\uB2C8 \uB9C8\uB2F9\uACFC \uD207\uB9C8\uB8E8, \uC2DC\uC7A5 \uAE38\uAC00\uC5D0 \uD568\uAED8 \uBC30\uCE58\uD588\uC2B5\uB2C8\uB2E4.`,Yt("props-toggle").setAttribute("aria-pressed","true"),Yt("props-toggle").textContent="\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uC228\uAE30\uAE30",Ph(),fi(`\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 ${bn.length}\uC885\uC744 \uBD88\uB7EC\uC654\uC2B5\uB2C8\uB2E4`),!0}catch(r){return console.warn("Companion props not loaded:",r),$o="\uC0C1\uC704 \uD3F4\uB354(../country-yard/catalog.js \uB610\uB294 ../\uC2DC\uACE8\uB9C8\uB2F9/catalog.js)\uC5D0\uC11C \uC2E4\uD589\uD558\uBA74 \uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488\uB3C4 \uD568\uAED8 \uBD88\uB7EC\uC62C \uC218 \uC788\uC2B5\uB2C8\uB2E4.",Yt("props-toggle").setAttribute("aria-pressed","false"),Yt("props-toggle").textContent="\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uC5C6\uC74C",Ph(),fi("\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uD3F4\uB354\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"),!1}finally{Yt("props-toggle").disabled=!1}}Yt("props-toggle").onclick=wp;Yt("reset").onclick=Ih;var vp=new js,yp=new st,Ko=null;os.addEventListener("pointerdown",r=>{Ko=[r.clientX,r.clientY]});os.addEventListener("pointerup",r=>{if(!Ko||Math.hypot(r.clientX-Ko[0],r.clientY-Ko[1])>5)return;let t=os.getBoundingClientRect();yp.set(2*(r.clientX-t.left)/t.width-1,1-2*(r.clientY-t.top)/t.height),vp.setFromCamera(yp,Sn);let e=[];for(let a of Lt?[Lt]:mn)a.api.root.traverseVisible(o=>{o.isMesh&&!o.name.endsWith("-contactShadow")&&e.push(o)});let n=vp.intersectObjects(e,!1)[0];if(!n)return;let i=n.object;if(Lt){let a=i.parent;for(;a&&a.parent&&a.parent.name!=="motion"&&a.parent!==Lt.api.root;)a=a.parent;Jo=a?a.name:i.parent.name,Yt("label").textContent=`${Lt.name} \xB7 ${Jo}`,fi(`${Lt.name} \uBD80\uD488 ${Jo}`);return}for(;i.parent&&i.parent!==sn;)i=i.parent;let s=mn.find(a=>a.api.root===i);s&&sa(s)});function Ap(){let{width:r,height:t}=xp.getBoundingClientRect();r<2||t<2||(en.setSize(r,t,!1),Sn.aspect=r/t,Sn.updateProjectionMatrix(),Ih())}Ap();sa(gp?mn.find(r=>r.id===gp.id):null);new ResizeObserver(Ap).observe(xp);var Eh=0,ia=0;function Cp(r){$n&&(ia+=r);for(let t of Lt?[Lt]:mn)t.api.update(r);if(!Lt&&Kn&&bn)for(let t of bn)t.api.update(r);if(!Lt)for(let[t,e,n,i]of bp)t.position.set(n.x+Math.sin(ia*.4+i)*.45,n.y+Math.sin(ia*.7+i*1.3)*.25,n.z+Math.cos(ia*.35+i)*.45),e.opacity=(tn?.85:.28)*(.55+.45*Math.sin(ia*2.1+i));Lt&&Qn&&Jd(Lt.api.root,1.42,1.22),mi.update(),en.render(sn,Sn)}en.setAnimationLoop(r=>{let t=Eh?Math.min((r-Eh)/1e3,.12):0;Eh=r,Cp(t)});window.__k3dVillage={selectById(r){sa(r&&mn.find(t=>t.id===r)||null)},setSunset(r){tn=!!r,Yt("sunset").setAttribute("aria-pressed",String(tn)),Yt("sunset").textContent=tn?"\uB0AE \uD587\uC0B4":"\uB178\uC744 \uBD84\uC704\uAE30",Qo()},playGag:Tp,step:Cp,renderFrame(){mi.update(),en.render(sn,Sn)},capturePng(){return mi.update(),en.render(sn,Sn),os.toDataURL("image/png")},checkAllGround(){return mn.map(r=>({id:r.id,name:r.name,triangles:r.api.triangles,budget:r.budget,minY:Number(op(r.api,40).toFixed(4))}))},loadProps:wp,getStats(){return mn.map(r=>({id:r.id,name:r.name,triangles:r.api.triangles,budget:r.budget}))}};})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
