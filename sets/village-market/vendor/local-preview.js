(()=>{var Ni={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Au=0,Jl=1,Cu=2;var Js=1,wo=2,Kr=3,$r=0,qe=1,Pe=2,qn=0,Ks=1,Kl=2,$l=3,Ql=4,Ru=5;var Qr=100,Pu=101,Iu=102,Du=103,Lu=104,Nu=200,Uu=201,Fu=202,Ou=203,Bu=204,zu=205,ku=206,Gu=207,Vu=208,Hu=209,Wu=210,Xu=211,ju=212,qu=213,Yu=214,tc=0,ec=1,nc=2,Ao=3,ic=4,rc=5,sc=6,ac=7,Zu=0,Ju=1,Ku=2,Nn=0,oc=1,lc=2,cc=3,$s=4,hc=5,uc=6,dc=7;var pc=300,ts=301,nr=302,Co=303,Ro=304,Qs=306,Ci=1e3,Ri=1001,ka=1002,xn=1003,$u=1004;var ta=1005;var je=1006,Po=1007;var ir=1008;var fn=1009,fc=1010,mc=1011,es=1012,Io=1013,mi=1014,bn=1015,Yn=1016,Do=1017,Lo=1018,ns=1020,gc=35902,_c=35899,Qu=1021,td=1022,Un=1023,Fi=1026,rr=1027,No=1028,Uo=1029,is=1030,vc=1031;var yc=1033,Fo=33776,Oo=33777,Bo=33778,zo=33779,xc=35840,Mc=35841,Sc=35842,bc=35843,Ec=36196,Tc=37492,wc=37496,Ac=37488,Cc=37489,Rc=37490,Pc=37491,Ic=37808,Dc=37809,Lc=37810,Nc=37811,Uc=37812,Fc=37813,Oc=37814,Bc=37815,zc=37816,kc=37817,Gc=37818,Vc=37819,Hc=37820,Wc=37821,Xc=36492,jc=36494,qc=36495,Yc=36283,Zc=36284,Jc=36285,Kc=36286;var bs=2300,Ga=2301,za=2302,Ol=2303,Bl=2400,zl=2401,kl=2402;var ed=0,nd=1,Fn="",Fe="srgb",Zi="srgb-linear",Es="linear",se="srgb";var Yi=7680;var id=512,rd=513,sd=514,ko=515,ad=516,od=517,Go=518,ld=519,Gl=35044;var $c="300 es",di=2e3,Ir=2001;function kp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ts(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function cd(){let r=Ts("canvas");return r.style.display="block",r}var Kh={},Dr=null;function Qc(...r){let t="THREE."+r.shift();Dr?Dr("log",t,...r):console.log(t,...r)}function hd(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Dt(...r){let t="THREE."+(r=hd(r)).shift();if(Dr)Dr("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function It(...r){let t="THREE."+(r=hd(r)).shift();if(Dr)Dr("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function ws(...r){let t=r.join(" ");t in Kh||(Kh[t]=!0,Dt(...r))}function ud(r,t,e){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}},e)})}var dd={[tc]:1,[nc]:6,[ic]:7,[Ao]:5,[ec]:0,[sc]:2,[ac]:4,[rc]:3},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n!==void 0&&n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,Rr=Math.PI/180,Lr=180/Math.PI;function sr(){let r=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(He[255&r]+He[r>>8&255]+He[r>>16&255]+He[r>>24&255]+"-"+He[255&t]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[63&e|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[255&n]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Wt(r,t,e){return Math.max(t,Math.min(e,r))}function Vl(r,t){return(r%t+t)%t}function xs(r,t,e){return(1-e)*r+e*t}function Cr(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function $e(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ar={DEG2RAD:Rr,RAD2DEG:Lr,generateUUID:sr,clamp:Wt,euclideanModulo:Vl,mapLinear:function(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)},inverseLerp:function(r,t,e){return r!==t?(e-r)/(t-r):0},lerp:xs,damp:function(r,t,e,n){return xs(r,t,1-Math.exp(-e*n))},pingpong:function(r,t=1){return t-Math.abs(Vl(r,2*t)-t)},smoothstep:function(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t))*r*(3-2*r)},smootherstep:function(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t))*r*r*(r*(6*r-15)+10)},randInt:function(r,t){return r+Math.floor(Math.random()*(t-r+1))},randFloat:function(r,t){return r+Math.random()*(t-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&($h=r);let t=$h+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(r){return r*Rr},radToDeg:function(r){return r*Lr},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,t,e,n,i){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),p=a((t-n)/2),d=s((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":r.set(o*h,l*u,l*p,o*c);break;case"YZY":r.set(l*p,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*p,o*h,o*c);break;case"XZX":r.set(o*h,l*g,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*g,o*c);break;case"ZYZ":r.set(l*g,l*d,o*h,o*c);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:$e,denormalize:Cr},ot=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=s[a+0],d=s[a+1],g=s[a+2],f=s[a+3];if(u!==f||l!==p||c!==d||h!==g){let v=l*p+c*d+h*g+u*f;v<0&&(p=-p,d=-d,g=-g,f=-f,v=-v);let m=1-o;if(v<.9995){let _=Math.acos(v),M=Math.sin(_);m=Math.sin(m*_)/M,l=l*m+p*(o=Math.sin(o*_)/M),c=c*m+d*o,h=h*m+g*o,u=u*m+f*o}else{l=l*m+p*o,c=c*m+d*o,h=h*m+g*o,u=u*m+f*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],p=s[a+1],d=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*d-c*p,t[e+1]=l*g+h*p+c*u-o*d,t[e+2]=c*g+h*d+o*p-l*u,t[e+3]=h*g-o*u-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),p=l(n/2),d=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"YZX":this._x=p*h*u+c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u-p*d*g;break;case"XZY":this._x=p*h*u-c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u+p*d*g;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hl.copy(this).projectOnVector(t),this.sub(hl)}reflect(t){return this.sub(hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hl=new L,Qh=new tn,Gt=class r{constructor(t,e,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],g=n[8],f=i[0],v=i[3],m=i[6],_=i[1],M=i[4],b=i[7],S=i[2],E=i[5],C=i[8];return s[0]=a*f+o*_+l*S,s[3]=a*v+o*M+l*E,s[6]=a*m+o*b+l*C,s[1]=c*f+h*_+u*S,s[4]=c*v+h*M+u*E,s[7]=c*m+h*b+u*C,s[2]=p*f+d*_+g*S,s[5]=p*v+d*M+g*E,s[8]=p*m+d*b+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*s,d=c*s-a*l,g=e*u+n*p+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/g;return t[0]=u*f,t[1]=(i*c-h*n)*f,t[2]=(o*n-i*a)*f,t[3]=p*f,t[4]=(h*e-i*l)*f,t[5]=(i*s-o*e)*f,t[6]=d*f,t[7]=(n*l-c*e)*f,t[8]=(a*e-n*s)*f,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ul.makeScale(t,e)),this}rotate(t){return this.premultiply(ul.makeRotation(-t)),this}translate(t,e){return this.premultiply(ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ul=new Gt,tu=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let r={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===se&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(i.r=Pr(i.r),i.g=Pr(i.g),i.b=Pr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Es:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ws("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ws("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Zi]:{primaries:t,whitePoint:n,transfer:Es,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:se,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),r}var ie=Gp();function ui(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Pr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var gr,Va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gr===void 0&&(gr=Ts("canvas")),gr.width=t.width,gr.height=t.height;let i=gr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ts("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*ui(s[a]/255);return n.putImageData(i,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*ui(e[n]/255)):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vp=0,Nr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(dl(i[a].image)):s.push(dl(i[a]))}else s=dl(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function dl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Va.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Hp=0,pl=new L,Qe=class r extends Hn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=sr(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pl).x}get height(){return this.source.getSize(pl).y}get depth(){return this.source.getSize(pl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n:Dt(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ci:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case Ci:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null,Qe.DEFAULT_MAPPING=pc,Qe.DEFAULT_ANISOTROPY=1;var pe=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],g=l[9],f=l[2],v=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-f)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+f)<.1&&Math.abs(g+v)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(d+1)/2,S=(m+1)/2,E=(h+p)/4,C=(u+f)/4,D=(g+v)/4;return M>b&&M>S?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=E/n,s=C/n):b>S?b<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),n=E/i,s=D/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=C/s,i=D/s),this.set(n,i,s,e),this}let _=Math.sqrt((v-g)*(v-g)+(u-f)*(u-f)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(v-g)/_,this.y=(u-f)/_,this.z=(p-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends Hn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},s=new Qe(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Nr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ha{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},As=class extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xt=class r{constructor(t,e,n,i,s,a,o,l,c,h,u,p,d,g,f,v){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,p,d,g,f,v)}set(t,e,n,i,s,a,o,l,c,h,u,p,d,g,f,v){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=d,m[7]=g,m[11]=f,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,i=1/_r.setFromMatrixColumn(t,0).length(),s=1/_r.setFromMatrixColumn(t,1).length(),a=1/_r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let p=a*h,d=a*u,g=o*h,f=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=p-f*c,e[9]=-o*l,e[2]=f-p*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,d=l*u,g=c*h,f=c*u;e[0]=p+f*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=f+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,d=l*u,g=c*h,f=c*u;e[0]=p-f*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=f-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,d=a*u,g=o*h,f=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=p*c+f,e[1]=l*u,e[5]=f*c+p,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,d=a*c,g=o*l,f=o*c;e[0]=l*h,e[4]=f-p*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=p-f*u}else if(t.order==="XZY"){let p=a*l,d=a*c,g=o*l,f=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+f,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=f*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wp,t,Xp)}lookAt(t,e,n){let i=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),xi.crossVectors(n,ln),xi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),xi.crossVectors(n,ln)),xi.normalize(),da.crossVectors(ln,xi),i[0]=xi.x,i[4]=da.x,i[8]=ln.x,i[1]=xi.y,i[5]=da.y,i[9]=ln.y,i[2]=xi.z,i[6]=da.z,i[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],g=n[2],f=n[6],v=n[10],m=n[14],_=n[3],M=n[7],b=n[11],S=n[15],E=i[0],C=i[4],D=i[8],x=i[12],T=i[1],N=i[5],U=i[9],F=i[13],P=i[2],z=i[6],G=i[10],j=i[14],ht=i[3],ut=i[7],tt=i[11],H=i[15];return s[0]=a*E+o*T+l*P+c*ht,s[4]=a*C+o*N+l*z+c*ut,s[8]=a*D+o*U+l*G+c*tt,s[12]=a*x+o*F+l*j+c*H,s[1]=h*E+u*T+p*P+d*ht,s[5]=h*C+u*N+p*z+d*ut,s[9]=h*D+u*U+p*G+d*tt,s[13]=h*x+u*F+p*j+d*H,s[2]=g*E+f*T+v*P+m*ht,s[6]=g*C+f*N+v*z+m*ut,s[10]=g*D+f*U+v*G+m*tt,s[14]=g*x+f*F+v*j+m*H,s[3]=_*E+M*T+b*P+S*ht,s[7]=_*C+M*N+b*z+S*ut,s[11]=_*D+M*U+b*G+S*tt,s[15]=_*x+M*F+b*j+S*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],d=t[14],g=t[3],f=t[7],v=t[11],m=t[15],_=l*d-c*p,M=o*d-c*u,b=o*p-l*u,S=a*d-c*h,E=a*p-l*h,C=a*u-o*h;return e*(f*_-v*M+m*b)-n*(g*_-v*S+m*E)+i*(g*M-f*S+m*C)-s*(g*b-f*E+v*C)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],d=t[11],g=t[12],f=t[13],v=t[14],m=t[15],_=e*o-n*a,M=e*l-i*a,b=e*c-s*a,S=n*l-i*o,E=n*c-s*o,C=i*c-s*l,D=h*f-u*g,x=h*v-p*g,T=h*m-d*g,N=u*v-p*f,U=u*m-d*f,F=p*m-d*v,P=_*F-M*U+b*N+S*T-E*x+C*D;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/P;return t[0]=(o*F-l*U+c*N)*z,t[1]=(i*U-n*F-s*N)*z,t[2]=(f*C-v*E+m*S)*z,t[3]=(p*E-u*C-d*S)*z,t[4]=(l*T-a*F-c*x)*z,t[5]=(e*F-i*T+s*x)*z,t[6]=(v*b-g*C-m*M)*z,t[7]=(h*C-p*b+d*M)*z,t[8]=(a*U-o*T+c*D)*z,t[9]=(n*T-e*U-s*D)*z,t[10]=(g*E-f*b+m*_)*z,t[11]=(u*b-h*E-d*_)*z,t[12]=(o*x-a*N-l*D)*z,t[13]=(e*N-n*x+i*D)*z,t[14]=(f*M-g*S-v*_)*z,t[15]=(h*S-u*M+p*_)*z,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,p=s*c,d=s*h,g=s*u,f=a*h,v=a*u,m=o*u,_=l*c,M=l*h,b=l*u,S=n.x,E=n.y,C=n.z;return i[0]=(1-(f+m))*S,i[1]=(d+b)*S,i[2]=(g-M)*S,i[3]=0,i[4]=(d-b)*E,i[5]=(1-(p+m))*E,i[6]=(v+_)*E,i[7]=0,i[8]=(g+M)*C,i[9]=(v-_)*C,i[10]=(1-(p+f))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let a=_r.set(i[0],i[1],i[2]).length(),o=_r.set(i[4],i[5],i[6]).length(),l=_r.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Pn.copy(this);let c=1/a,h=1/o,u=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),p=(e+t)/(e-t),d=(n+i)/(n-i),g,f;if(l)g=s/(a-s),f=a*s/(a-s);else if(o===di)g=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==Ir)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);g=-a/(a-s),f=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),p=-(e+t)/(e-t),d=-(n+i)/(n-i),g,f;if(l)g=1/(a-s),f=a/(a-s);else if(o===di)g=-2/(a-s),f=-(a+s)/(a-s);else{if(o!==Ir)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=-1/(a-s),f=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_r=new L,Pn=new Xt,Wp=new L(0,0,0),Xp=new L(1,1,1),xi=new L,da=new L,ln=new L,nu=new Xt,iu=new tn,Mn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},jp=0,ru=new L,vr=new tn,si=new Xt,pa=new L,ps=new L,qp=new L,Yp=new tn,su=new L(1,0,0),au=new L(0,1,0),ou=new L(0,0,1),lu={type:"added"},Zp={type:"removed"},yr={type:"childadded",child:null},fl={type:"childremoved",child:null},Oe=class r extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new L,e=new Mn,n=new tn,i=new L(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Gt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(su,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(su,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pa.copy(t):pa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(ps,pa,this.up):si.lookAt(pa,ps,this.up),this.quaternion.setFromRotationMatrix(si),i&&(si.extractRotation(i.matrixWorld),vr.setFromRotationMatrix(si),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),yr.child=t,this.dispatchEvent(yr),yr.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zp),fl.child=t,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Oe.DEFAULT_UP=new L(0,1,0),Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0,Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xe=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jp={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let f of t.hand.values()){let v=e.getJointPose(f,n),m=this._getHandJoint(c,f);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},fa={h:0,s:0,l:0};function ml(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+6*(t-r)*e:e<.5?t:e<2/3?r+6*(t-r)*(2/3-e):r}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=Vl(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=ml(a,s,t+1/3),this.g=ml(a,s,t),this.b=ml(a,s,t-1/3)}return ie.colorSpaceToWorking(this,i),this}setStyle(t,e=Fe){function n(s){s!==void 0&&parseFloat(s)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return ie.workingToColorSpace(We.copy(this),t),65536*Math.round(Wt(255*We.r,0,255))+256*Math.round(Wt(255*We.g,0,255))+Math.round(Wt(255*We.b,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(We.copy(this),e);let n=We.r,i=We.g,s=We.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Fe){ie.workingToColorSpace(We.copy(this),t);let e=We.r,n=We.g,i=We.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(fa);let n=xs(Mi.h,fa.h,e),i=xs(Mi.s,fa.s,e),s=xs(Mi.l,fa.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new Pt;Pt.NAMES=pd;var Or=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ji=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},In=new L,ai=new L,gl=new L,oi=new L,xr=new L,Mr=new L,cu=new L,_l=new L,vl=new L,yl=new L,xl=new pe,Ml=new pe,Sl=new pe,hi=class r{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),In.subVectors(t,e),i.cross(In);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){In.subVectors(i,e),ai.subVectors(n,e),gl.subVectors(t,e);let a=In.dot(In),o=In.dot(ai),l=In.dot(gl),c=ai.dot(ai),h=ai.dot(gl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let p=1/u,d=(c*l-o*h)*p,g=(a*h-o*l)*p;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,oi)!==null&&oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return xl.setScalar(0),Ml.setScalar(0),Sl.setScalar(0),xl.fromBufferAttribute(t,e),Ml.fromBufferAttribute(t,n),Sl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(xl,s.x),a.addScaledVector(Ml,s.y),a.addScaledVector(Sl,s.z),a}static isFrontFacing(t,e,n,i){return In.subVectors(n,e),ai.subVectors(t,e),In.cross(ai).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),.5*In.cross(ai).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;xr.subVectors(i,n),Mr.subVectors(s,n),_l.subVectors(t,n);let l=xr.dot(_l),c=Mr.dot(_l);if(l<=0&&c<=0)return e.copy(n);vl.subVectors(t,i);let h=xr.dot(vl),u=Mr.dot(vl);if(h>=0&&u<=h)return e.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(xr,a);yl.subVectors(t,s);let d=xr.dot(yl),g=Mr.dot(yl);if(g>=0&&d<=g)return e.copy(s);let f=d*c-l*g;if(f<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Mr,o);let v=h*g-d*u;if(v<=0&&u-h>=0&&d-g>=0)return cu.subVectors(s,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(cu,o);let m=1/(v+f+p);return a=f*m,o=p*m,e.copy(n).addScaledVector(xr,a).addScaledVector(Mr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Re=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(s,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),ga.subVectors(this.max,fs),Sr.subVectors(t.a,fs),br.subVectors(t.b,fs),Er.subVectors(t.c,fs),Si.subVectors(br,Sr),bi.subVectors(Er,br),Wi.subVectors(Sr,Er);let e=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Wi.z,Wi.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Wi.z,0,-Wi.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Wi.y,Wi.x,0];return!!bl(e,Sr,br,Er,ga)&&(e=[1,0,0,0,1,0,0,0,1],!!bl(e,Sr,br,Er,ga)&&(_a.crossVectors(Si,bi),e=[_a.x,_a.y,_a.z],bl(e,Sr,br,Er,ga)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Dn).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new L,new L,new L,new L,new L,new L,new L,new L],Dn=new L,ma=new Re,Sr=new L,br=new L,Er=new L,Si=new L,bi=new L,Wi=new L,fs=new L,ga=new L,_a=new L,Xi=new L;function bl(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Xi.fromArray(r,s);let o=i.x*Math.abs(Xi.x)+i.y*Math.abs(Xi.y)+i.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Fm=Kp();function Kp(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var Ae=new L,va=new ot,$p=0,sn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gl,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)va.fromBufferAttribute(this,e),va.applyMatrix3(t),this.setXY(e,va.x,va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cr(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cr(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cr(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gl&&(t.usage=this.usage),t}};var Cs=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rs=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var wt=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qp=new Re,ms=new L,El=new L,Sn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);let e=ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=.5*(n-this.radius);this.center.addScaledVector(ms,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(El.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(El)),this.expandByPoint(ms.copy(t.center).sub(El))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},t0=0,vn=new Xt,Tl=new Oe,Tr=new L,cn=new Re,gs=new Re,Ue=new L,ce=class r extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new((function(e){for(let n=e.length-1;n>=0;--n)if(e[n]>=65535)return!0;return!1})(t)?Rs:Cs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Gt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Tl.lookAt(t),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Re);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new L,1/0);if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(cn.min,gs.min),cn.expandByPoint(Ue),Ue.addVectors(cn.max,gs.max),cn.expandByPoint(Ue)):(cn.expandByPoint(gs.min),cn.expandByPoint(gs.max))}cn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Ue.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ue));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ue.fromBufferAttribute(o,c),l&&(Tr.fromBufferAttribute(t,c),Ue.add(Tr)),i=Math.max(i,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new L,l[D]=new L;let c=new L,h=new L,u=new L,p=new ot,d=new ot,g=new ot,f=new L,v=new L;function m(D,x,T){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,T),p.fromBufferAttribute(s,D),d.fromBufferAttribute(s,x),g.fromBufferAttribute(s,T),h.sub(c),u.sub(c),d.sub(p),g.sub(p);let N=1/(d.x*g.y-g.x*d.y);isFinite(N)&&(f.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(N),v.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(N),o[D].add(f),o[x].add(f),o[T].add(f),l[D].add(v),l[x].add(v),l[T].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,x=_.length;D<x;++D){let T=_[D],N=T.start;for(let U=N,F=N+T.count;U<F;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new L,b=new L,S=new L,E=new L;function C(D){S.fromBufferAttribute(i,D),E.copy(S);let x=o[D];M.copy(x),M.sub(S.multiplyScalar(S.dot(x))).normalize(),b.crossVectors(E,x);let T=b.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,T)}for(let D=0,x=_.length;D<x;++D){let T=_[D],N=T.start;for(let U=N,F=N+T.count;U<F;U+=3)C(t.getX(U+0)),C(t.getX(U+1)),C(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let i=new L,s=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let p=0,d=t.count;p<d;p+=3){let g=t.getX(p+0),f=t.getX(p+1),v=t.getX(p+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,f),a.fromBufferAttribute(e,v),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,f),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)i.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),d=0,g=0;for(let f=0,v=l.length;f<v;f++){d=o.isInterleavedBufferAttribute?l[f]*o.data.stride+o.offset:l[f]*h;for(let m=0;m<h;m++)p[g++]=c[d++]}return new sn(p,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=t(i[o],n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let p=t(c[h],n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Om=new L;var e0=0,pi=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:Dt(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bm=new L,zm=new L,km=new L,Gm=new ot,Vm=new ot,Hm=new Xt,Wm=new L,Xm=new L,jm=new L,qm=new ot,Ym=new ot,Zm=new ot;var Jm=new L,Km=new L;var ci=new L,wl=new L,ya=new L,Ei=new L,Al=new L,xa=new L,Cl=new L,Wn=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){wl.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(wl);let s=.5*t.distanceTo(e),a=-this.direction.dot(ya),o=Ei.dot(this.direction),l=-Ei.dot(ya),c=Ei.lengthSq(),h=Math.abs(1-a*a),u,p,d,g;if(h>0)if(u=a*l-o,p=a*o-l,g=s*h,u>=0)if(p>=-g)if(p<=g){let f=1/h;u*=f,p*=f,d=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*s+o)),p=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(u=Math.max(0,-(a*s+o)),p=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c);else p=a>0?-s:s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(wl).addScaledVector(ya,p),d}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),i=ci.dot(ci)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(s=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,i,s){Al.subVectors(e,t),xa.subVectors(n,t),Cl.crossVectors(Al,xa);let a,o=this.direction.dot(Cl);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ei.subVectors(this.origin,t);let l=a*this.direction.dot(xa.crossVectors(Ei,xa));if(l<0)return null;let c=a*this.direction.dot(Al.cross(Ei));if(c<0||l+c>o)return null;let h=-a*Ei.dot(Cl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ki=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hu=new Xt,ji=new Wn,Ma=new Sn,uu=new L,Sa=new L,ba=new L,Ea=new L,Rl=new L,Ta=new L,du=new L,wa=new L,oe=class extends Oe{constructor(t=new ce,e=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){Ta.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Rl.fromBufferAttribute(u,t),a?Ta.addScaledVector(Rl,h):Ta.addScaledVector(Rl.sub(e),h))}e.add(Ta)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),ji.copy(t.ray).recast(t.near),Ma.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Ma,uu)===null||ji.origin.distanceToSquared(uu)>(t.far-t.near)**2))return;hu.copy(s).invert(),ji.copy(t.ray).applyMatrix4(hu),n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,ji)}}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,f=p.length;g<f;g++){let v=p[g],m=a[v.materialIndex];for(let _=Math.max(v.start,d.start),M=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));_<M;_+=3)i=Aa(this,m,t,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,e.push(i))}else for(let g=Math.max(0,d.start),f=Math.min(o.count,d.start+d.count);g<f;g+=3)i=Aa(this,a,t,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),e.push(i));else if(l!==void 0)if(Array.isArray(a))for(let g=0,f=p.length;g<f;g++){let v=p[g],m=a[v.materialIndex];for(let _=Math.max(v.start,d.start),M=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));_<M;_+=3)i=Aa(this,m,t,n,c,h,u,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,e.push(i))}else for(let g=Math.max(0,d.start),f=Math.min(l.count,d.start+d.count);g<f;g+=3)i=Aa(this,a,t,n,c,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}};function Aa(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,Sa),r.getVertexPosition(l,ba),r.getVertexPosition(c,Ea);let h=(function(u,p,d,g,f,v,m,_){let M;if(M=p.side===1?g.intersectTriangle(m,v,f,!0,_):g.intersectTriangle(f,v,m,p.side===0,_),M===null)return null;wa.copy(_),wa.applyMatrix4(u.matrixWorld);let b=d.ray.origin.distanceTo(wa);return b<d.near||b>d.far?null:{distance:b,point:wa.clone(),object:u}})(r,t,e,n,Sa,ba,Ea,du);if(h){let u=new L;hi.getBarycoord(du,Sa,ba,Ea,u),i&&(h.uv=hi.getInterpolatedAttribute(i,o,l,c,u,new ot)),s&&(h.uv1=hi.getInterpolatedAttribute(s,o,l,c,u,new ot)),a&&(h.normal=hi.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new L,materialIndex:0};hi.getNormal(Sa,ba,Ea,p.normal),h.face=p,h.barycoord=u}return h}var $m=new L,Qm=new pe,tg=new pe,eg=new L,ng=new Xt,ig=new L,rg=new Sn,sg=new Xt,ag=new Wn;var Ps=class extends Qe{constructor(t=null,e=1,n=1,i,s,a,o,l,c=1003,h=1003,u,p){super(null,a,o,l,c,h,i,s,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},og=new Xt,lg=new Xt;var Is=class extends sn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wr=new Xt,pu=new Xt,Ca=[],fu=new Re,n0=new Xt,_s=new oe,vs=new Sn,Ds=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(16*n),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,n0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Re),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),fu.copy(t.boundingBox).applyMatrix4(wr),this.boundingBox.union(fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),vs.copy(t.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),t.ray.intersectsSphere(vs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,wr),pu.multiplyMatrices(n,wr),_s.matrixWorld=pu,_s.raycast(t,Ca);for(let a=0,o=Ca.length;a<o;a++){let l=Ca[a];l.instanceId=s,l.object=this,e.push(l)}Ca.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ps(new Float32Array(i*this.count),i,this.count,No,bn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pl=new L,i0=new L,r0=new Gt,yn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Pl.subVectors(n,e).cross(i0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Pl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||r0.getNormalMatrix(t),i=this.coplanarPoint(Pl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Sn,s0=new ot(.5,.5),Ra=new L,Pi=class{constructor(t=new yn,e=new yn,n=new yn,i=new yn,s=new yn,a=new yn){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],p=s[6],d=s[7],g=s[8],f=s[9],v=s[10],m=s[11],_=s[12],M=s[13],b=s[14],S=s[15];if(i[0].setComponents(c-a,d-h,m-g,S-_).normalize(),i[1].setComponents(c+a,d+h,m+g,S+_).normalize(),i[2].setComponents(c+o,d+u,m+f,S+M).normalize(),i[3].setComponents(c-o,d-u,m-f,S-M).normalize(),n)i[4].setComponents(l,p,v,b).normalize(),i[5].setComponents(c-l,d-p,m-v,S-b).normalize();else if(i[4].setComponents(c-l,d-p,m-v,S-b).normalize(),e===di)i[5].setComponents(c+l,d+p,m+v,S+b).normalize();else{if(e!==Ir)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);i[5].setComponents(l,p,v,b).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=s0.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ra.x=i.normal.x>0?t.max.x:t.min.x,Ra.y=i.normal.y>0?t.max.y:t.min.y,Ra.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zn=new Xt,kn=new Pi,Xa=class r{constructor(){this.coordinateSystem=di}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),kn.setFromProjectionMatrix(zn,i.coordinateSystem,i.reversedDepth),kn.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),kn.setFromProjectionMatrix(zn,i.coordinateSystem,i.reversedDepth),kn.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),kn.setFromProjectionMatrix(zn,i.coordinateSystem,i.reversedDepth),kn.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),kn.setFromProjectionMatrix(zn,i.coordinateSystem,i.reversedDepth),kn.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),kn.setFromProjectionMatrix(zn,i.coordinateSystem,i.reversedDepth),kn.containsPoint(t))return!0}return!1}clone(){return new r}};var Hl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},cg=new Xt,hg=new Pt(1,1,1),ug=new Pi,dg=new Xa,pg=new Re,fg=new Sn,mg=new L,gg=new L,_g=new L,vg=new Hl,yg=new oe;var xg=new L,Mg=new L,Sg=new Xt,bg=new Wn,Eg=new Sn,Tg=new L,wg=new L;var Ag=new L,Cg=new L;var Rg=new Xt,Pg=new Wn,Ig=new Sn,Dg=new L;var Ls=class extends Qe{constructor(t=[],e=301,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fi=class extends Qe{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ii=class extends Qe{constructor(t,e,n=1014,i,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==Fi&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ja=class extends Ii{constructor(t,e=1014,n=301,i,s,a=1003,o=1003,l,c=1026){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ns=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ln=class r extends ce{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,d=0;function g(f,v,m,_,M,b,S,E,C,D,x){let T=b/C,N=S/D,U=b/2,F=S/2,P=E/2,z=C+1,G=D+1,j=0,ht=0,ut=new L;for(let tt=0;tt<G;tt++){let H=tt*N-F;for(let Y=0;Y<z;Y++){let q=Y*T-U;ut[f]=q*_,ut[v]=H*M,ut[m]=P,c.push(ut.x,ut.y,ut.z),ut[f]=0,ut[v]=0,ut[m]=E>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(Y/C),u.push(1-tt/D),j+=1}}for(let tt=0;tt<D;tt++)for(let H=0;H<C;H++){let Y=p+H+z*tt,q=p+H+z*(tt+1),et=p+(H+1)+z*(tt+1),st=p+(H+1)+z*tt;l.push(Y,q,st),l.push(q,et,st),ht+=6}o.addGroup(d,ht,x),d+=ht,p+=j}g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},qa=class r extends ce{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,d=2*u+p,g=2*n+s,f=i+1,v=new L,m=new L;for(let _=0;_<=g;_++){let M=0,b=0,S=0,E=0;if(_<=n){let x=_/n,T=x*Math.PI/2;b=-h-t*Math.cos(T),S=t*Math.sin(T),E=-t*Math.cos(T),M=x*u}else if(_<=n+s){let x=(_-n)/s;b=x*e-h,S=t,E=0,M=u+x*p}else{let x=(_-n-s)/n,T=x*Math.PI/2;b=h+t*Math.sin(T),S=t*Math.cos(T),E=t*Math.sin(T),M=u+p+x*u}let C=Math.max(0,Math.min(1,M/d)),D=0;_===0?D=.5/i:_===g&&(D=-.5/i);for(let x=0;x<=i;x++){let T=x/i,N=T*Math.PI*2,U=Math.sin(N),F=Math.cos(N);m.x=-S*F,m.y=b,m.z=S*U,o.push(m.x,m.y,m.z),v.set(-S*F,E,S*U),v.normalize(),l.push(v.x,v.y,v.z),c.push(T+D,C)}if(_>0){let x=(_-1)*f;for(let T=0;T<i;T++){let N=x+T,U=x+T+1,F=_*f+T,P=_*f+T+1;a.push(N,U,F),a.push(U,P,F)}}}this.setIndex(a),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ya=class r extends ce{constructor(t=1,e=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new L,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$i=class r extends ce{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],p=[],d=[],g=0,f=[],v=n/2,m=0;function _(M){let b=g,S=new ot,E=new L,C=0,D=M===!0?t:e,x=M===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,v*x,0),p.push(0,x,0),d.push(.5,.5),g++;let T=g;for(let N=0;N<=i;N++){let U=N/i*l+o,F=Math.cos(U),P=Math.sin(U);E.x=D*P,E.y=v*x,E.z=D*F,u.push(E.x,E.y,E.z),p.push(0,x,0),S.x=.5*F+.5,S.y=.5*P*x+.5,d.push(S.x,S.y),g++}for(let N=0;N<i;N++){let U=b+N,F=T+N;M===!0?h.push(F,F+1,U):h.push(F+1,F,U),C+=3}c.addGroup(m,C,M===!0?1:2),m+=C}(function(){let M=new L,b=new L,S=0,E=(e-t)/n;for(let C=0;C<=s;C++){let D=[],x=C/s,T=x*(e-t)+t;for(let N=0;N<=i;N++){let U=N/i,F=U*l+o,P=Math.sin(F),z=Math.cos(F);b.x=T*P,b.y=-x*n+v,b.z=T*z,u.push(b.x,b.y,b.z),M.set(P,E,z).normalize(),p.push(M.x,M.y,M.z),d.push(U,1-x),D.push(g++)}f.push(D)}for(let C=0;C<i;C++)for(let D=0;D<s;D++){let x=f[D][C],T=f[D+1][C],N=f[D+1][C+1],U=f[D][C+1];(t>0||D!==0)&&(h.push(x,T,U),S+=3),(e>0||D!==s-1)&&(h.push(T,N,U),S+=3)}c.addGroup(m,S,0),m+=S})(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(p,3)),this.setAttribute("uv",new wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Br=class r extends $i{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Di=class r extends ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],a=[];function o(d,g,f,v){let m=v+1,_=[];for(let M=0;M<=m;M++){_[M]=[];let b=d.clone().lerp(f,M/m),S=g.clone().lerp(f,M/m),E=m-M;for(let C=0;C<=E;C++)_[M][C]=C===0&&M===m?b:b.clone().lerp(S,C/E)}for(let M=0;M<m;M++)for(let b=0;b<2*(m-M)-1;b++){let S=Math.floor(b/2);b%2==0?(l(_[M][S+1]),l(_[M+1][S]),l(_[M][S])):(l(_[M][S+1]),l(_[M+1][S+1]),l(_[M+1][S]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,g){let f=3*d;g.x=t[f+0],g.y=t[f+1],g.z=t[f+2]}function h(d,g,f,v){v<0&&d.x===1&&(a[g]=d.x-1),f.x===0&&f.z===0&&(a[g]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}function p(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}(function(d){let g=new L,f=new L,v=new L;for(let m=0;m<e.length;m+=3)c(e[m+0],g),c(e[m+1],f),c(e[m+2],v),o(g,f,v,d)})(i),(function(d){let g=new L;for(let f=0;f<s.length;f+=3)g.x=s[f+0],g.y=s[f+1],g.z=s[f+2],g.normalize().multiplyScalar(d),s[f+0]=g.x,s[f+1]=g.y,s[f+2]=g.z})(n),(function(){let d=new L;for(let g=0;g<s.length;g+=3){d.x=s[g+0],d.y=s[g+1],d.z=s[g+2];let f=u(d)/2/Math.PI+.5,v=p(d)/Math.PI+.5;a.push(f,1-v)}(function(){let g=new L,f=new L,v=new L,m=new L,_=new ot,M=new ot,b=new ot;for(let S=0,E=0;S<s.length;S+=9,E+=6){g.set(s[S+0],s[S+1],s[S+2]),f.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),_.set(a[E+0],a[E+1]),M.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),m.copy(g).add(f).add(v).divideScalar(3);let C=u(m);h(_,E+0,g,C),h(M,E+2,f,C),h(b,E+4,v,C)}})(),(function(){for(let g=0;g<a.length;g+=6){let f=a[g+0],v=a[g+2],m=a[g+4],_=Math.max(f,v,m),M=Math.min(f,v,m);_>.9&&M<.1&&(f<.2&&(a[g+0]+=1),v<.2&&(a[g+2]+=1),m<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(s.slice(),3)),this.setAttribute("uv",new wt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}},Za=class r extends Di{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Pa=new L,Ia=new L,Il=new L,Da=new hi,Ja=class extends ce{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),s=Math.cos(Rr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p={},d=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:f,b:v,c:m}=Da;if(f.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Da.getNormal(Il),u[0]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let M=(_+1)%3,b=u[_],S=u[M],E=Da[h[_]],C=Da[h[M]],D=`${b}_${S}`,x=`${S}_${b}`;x in p&&p[x]?(Il.dot(p[x].normal)<=s&&(d.push(E.x,E.y,E.z),d.push(C.x,C.y,C.z)),p[x]=null):D in p||(p[D]={index0:c[_],index1:c[M],normal:Il.clone()})}}for(let g in p)if(p[g]){let{index0:f,index1:v}=p[g];Pa.fromBufferAttribute(o,f),Ia.fromBufferAttribute(o,v),d.push(Pa.x,Pa.y,Pa.z),d.push(Ia.x,Ia.y,Ia.z)}this.setAttribute("position",new wt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,a;a=e||t*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new ot:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],s=[],a=[],o=new L,l=new Xt;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new L)}s[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Wt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Wt(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},zr=class extends dn{constructor(t=0,e=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ka=class extends zr{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,d*=h,i(a,o,p,d)},calc:function(s){let a=s*s;return r+t*s+e*a+n*(a*s)}}}var La=new L,Dl=new th,Ll=new th,Nl=new th,kr=class extends dn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(La.subVectors(i[0],i[1]).add(i[0]),o=La);let u=i[c%s],p=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(La.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=La),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),d),f=Math.pow(u.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(l),d);f<1e-4&&(f=1),g<1e-4&&(g=f),v<1e-4&&(v=f),Dl.initNonuniformCatmullRom(o.x,u.x,p.x,l.x,g,f,v),Ll.initNonuniformCatmullRom(o.y,u.y,p.y,l.y,g,f,v),Nl.initNonuniformCatmullRom(o.z,u.z,p.z,l.z,g,f,v)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(o.x,u.x,p.x,l.x,this.tension),Ll.initCatmullRom(o.y,u.y,p.y,l.y,this.tension),Nl.initCatmullRom(o.z,u.z,p.z,l.z,this.tension));return n.set(Dl.calc(h),Ll.calc(h),Nl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mu(r,t,e,n,i){let s=.5*(n-t),a=.5*(i-e),o=r*r;return(2*e-2*n+s+a)*(r*o)+(-3*e+3*n-2*s-a)*o+s*r+e}function Ms(r,t,e,n){return(function(i,s){let a=1-i;return a*a*s})(r,t)+(function(i,s){return 2*(1-i)*i*s})(r,e)+(function(i,s){return i*i*s})(r,n)}function Ss(r,t,e,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,t)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,e)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Us=class extends dn{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ss(t,i.x,s.x,a.x,o.x),Ss(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$a=class extends dn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ss(t,i.x,s.x,a.x,o.x),Ss(t,i.y,s.y,a.y,o.y),Ss(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fs=class extends dn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends dn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Os=class extends dn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Ms(t,i.x,s.x,a.x),Ms(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bs=class extends dn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Ms(t,i.x,s.x,a.x),Ms(t,i.y,s.y,a.y),Ms(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zs=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(mu(o,l.x,c.x,h.x,u.x),mu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},to=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:kr,CubicBezierCurve:Us,CubicBezierCurve3:$a,EllipseCurve:zr,LineCurve:Fs,LineCurve3:Qa,QuadraticBezierCurve:Os,QuadraticBezierCurve3:Bs,SplineCurve:zs}),eo=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new to[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new to[i.type]().fromJSON(i))}return this}},ks=class extends eo{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fs(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Os(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){let o=new Us(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new zs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){let c=new zr(t,e,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qi=class extends ks{constructor(t){super(t),this.uuid=sr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ks().fromJSON(i))}return this}};function a0(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=gu(r,0,i,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,u,p,d){let g=[];for(let f=0,v=u.length;f<v;f++){let m=gu(h,u[f]*d,f<v-1?u[f+1]*d:h.length,d,!1);m===m.next&&(m.steiner=!0),g.push(f0(m))}g.sort(u0);for(let f=0;f<g.length;f++)p=d0(g[f],p);return p})(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let h=o,u=l;for(let p=e;p<i;p+=e){let d=r[p],g=r[p+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Gs(s,a,e,o,l,c,0),a}function gu(r,t,e,n,i){let s;if(i===(function(a,o,l,c){let h=0;for(let u=o,p=l-c;u<l;u+=c)h+=(a[p]-a[u])*(a[u+1]+a[p+1]),p=u;return h})(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=_u(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=_u(a/n|0,r[a],r[a+1],s);return s&&Gr(s,s.next)&&(Hs(s),s=s.next),s}function tr(r,t){if(!r)return r;t||(t=r);let e,n=r;do if(e=!1,n.steiner||!Gr(n,n.next)&&xe(n.prev,n,n.next)!==0)n=n.next;else{if(Hs(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function Gs(r,t,e,n,i,s,a){if(!r)return;!a&&s&&(function(l,c,h,u){let p=l;do p.z===0&&(p.z=Wl(p.x,p.y,c,h,u)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==l);p.prevZ.nextZ=null,p.prevZ=null,(function(d){let g,f=1;do{let v,m=d;d=null;let _=null;for(g=0;m;){g++;let M=m,b=0;for(let E=0;E<f&&(b++,M=M.nextZ,M);E++);let S=f;for(;b>0||S>0&&M;)b!==0&&(S===0||!M||m.z<=M.z)?(v=m,m=m.nextZ,b--):(v=M,M=M.nextZ,S--),_?_.nextZ=v:d=v,v.prevZ=_,_=v;m=M}_.nextZ=null,f*=2}while(g>1)})(p)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?l0(r,n,i,s):o0(r))t.push(l.i,r.i,c.i),Hs(r),r=c.next,o=c.next;else if((r=c)===o){a?a===1?Gs(r=c0(tr(r),t),t,e,n,i,s,2):a===2&&h0(r,t,e,n,i,s):Gs(tr(r),t,e,n,i,s,1);break}}}function o0(r){let t=r.prev,e=r,n=r.next;if(xe(t,e,n)>=0)return!1;let i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),p=Math.max(i,s,a),d=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=d&&ys(i,o,s,l,a,c,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function l0(r,t,e,n){let i=r.prev,s=r,a=r.next;if(xe(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,p=a.y,d=Math.min(o,l,c),g=Math.min(h,u,p),f=Math.max(o,l,c),v=Math.max(h,u,p),m=Wl(d,g,t,e,n),_=Wl(f,v,t,e,n),M=r.prevZ,b=r.nextZ;for(;M&&M.z>=m&&b&&b.z<=_;){if(M.x>=d&&M.x<=f&&M.y>=g&&M.y<=v&&M!==i&&M!==a&&ys(o,h,l,u,c,p,M.x,M.y)&&xe(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=d&&b.x<=f&&b.y>=g&&b.y<=v&&b!==i&&b!==a&&ys(o,h,l,u,c,p,b.x,b.y)&&xe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=f&&M.y>=g&&M.y<=v&&M!==i&&M!==a&&ys(o,h,l,u,c,p,M.x,M.y)&&xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=_;){if(b.x>=d&&b.x<=f&&b.y>=g&&b.y<=v&&b!==i&&b!==a&&ys(o,h,l,u,c,p,b.x,b.y)&&xe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function c0(r,t){let e=r;do{let n=e.prev,i=e.next.next;!Gr(n,i)&&md(n,e,e.next,i)&&Vs(n,i)&&Vs(i,n)&&(t.push(n.i,e.i,i.i),Hs(e),Hs(e.next),e=r=i),e=e.next}while(e!==r);return tr(e)}function h0(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&m0(a,o)){let l=gd(a,o);return a=tr(a,a.next),l=tr(l,l.next),Gs(a,t,e,n,i,s,0),void Gs(l,t,e,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function u0(r,t){let e=r.x-t.x;return e===0&&(e=r.y-t.y,e===0)&&(e=(r.next.y-r.y)/(r.next.x-r.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function d0(r,t){let e=(function(i,s){let a=s,o=i.x,l=i.y,c,h=-1/0;if(Gr(i,a))return a;do{if(Gr(i,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let f=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(f<=o&&f>h&&(h=f,c=a.x<a.next.x?a:a.next,f===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,p=c.x,d=c.y,g=1/0;a=c;do{if(o>=a.x&&a.x>=p&&o!==a.x&&fd(l<d?o:h,l,p,d,l<d?h:o,l,a.x,a.y)){let f=Math.abs(l-a.y)/(o-a.x);Vs(a,i)&&(f<g||f===g&&(a.x>c.x||a.x===c.x&&p0(c,a)))&&(c=a,g=f)}a=a.next}while(a!==u);return c})(r,t);if(!e)return t;let n=gd(e,r);return tr(n,n.next),tr(e,e.next)}function p0(r,t){return xe(r.prev,r,t.prev)<0&&xe(t.next,r,r.next)<0}function Wl(r,t,e,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-e)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*i|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function f0(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function fd(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function ys(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&fd(r,t,e,n,i,s,a,o)}function m0(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!(function(e,n){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==n.i&&i.next.i!==n.i&&md(i,i.next,e,n))return!0;i=i.next}while(i!==e);return!1})(r,t)&&(Vs(r,t)&&Vs(t,r)&&(function(e,n){let i=e,s=!1,a=(e.x+n.x)/2,o=(e.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==e);return s})(r,t)&&(xe(r.prev,r,t.prev)||xe(r,t.prev,t))||Gr(r,t)&&xe(r.prev,r,r.next)>0&&xe(t.prev,t,t.next)>0)}function xe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Gr(r,t){return r.x===t.x&&r.y===t.y}function md(r,t,e,n){let i=Ua(xe(r,t,e)),s=Ua(xe(r,t,n)),a=Ua(xe(e,n,r)),o=Ua(xe(e,n,t));return i!==s&&a!==o||!(i!==0||!Na(r,e,t))||!(s!==0||!Na(r,n,t))||!(a!==0||!Na(e,r,n))||!(o!==0||!Na(e,t,n))}function Na(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Ua(r){return r>0?1:r<0?-1:0}function Vs(r,t){return xe(r.prev,r,r.next)<0?xe(r,t,r.next)>=0&&xe(r,r.prev,t)>=0:xe(r,t,r.prev)<0||xe(r,r.next,t)<0}function gd(r,t){let e=Xl(r.i,r.x,r.y),n=Xl(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function _u(r,t,e,n){let i=Xl(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Hs(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Xl(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var jl=class{static triangulate(t,e,n=2){return a0(t,e,n)}},Vn=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return .5*n}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];vu(t),yu(n,t);let a=t.length;e.forEach(vu);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,yu(n,e[l]);let o=jl.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function vu(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function yu(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Vr=class r extends ce{constructor(t=new Qi([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++)a(t[o]);function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled===void 0||e.bevelEnabled,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,f=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:g0,M,b,S,E,C,D=!1;if(m){M=m.getSpacedPoints(h),D=!0,p=!1;let V=!!m.isCatmullRomCurve3&&m.closed;b=m.computeFrenetFrames(h,V),S=new L,E=new L,C=new L}p||(v=0,d=0,g=0,f=0);let x=o.extractPoints(c),T=x.shape,N=x.holes;if(!Vn.isClockWise(T)){T=T.reverse();for(let V=0,y=N.length;V<y;V++){let w=N[V];Vn.isClockWise(w)&&(N[V]=w.reverse())}}function U(V){let y=10000000000000001e-36,w=V[0];for(let k=1;k<=V.length;k++){let O=k%V.length,$=V[O],Q=$.x-w.x,J=$.y-w.y,lt=Q*Q+J*J,K=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(w.x),Math.abs(w.y));lt<=y*K*K?(V.splice(O,1),k--):w=$}}U(T),N.forEach(U);let F=N.length,P=T;for(let V=0;V<F;V++){let y=N[V];T=T.concat(y)}function z(V,y,w){return y||It("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(y,w)}let G=T.length;function j(V,y,w){let k,O,$,Q=V.x-y.x,J=V.y-y.y,lt=w.x-V.x,K=w.y-V.y,nt=Q*Q+J*J,rt=Q*K-J*lt;if(Math.abs(rt)>Number.EPSILON){let pt=Math.sqrt(nt),At=Math.sqrt(lt*lt+K*K),Ut=y.x-J/pt,zt=y.y+Q/pt,jt=((w.x-K/At-Ut)*K-(w.y+lt/At-zt)*lt)/(Q*K-J*lt);k=Ut+Q*jt-V.x,O=zt+J*jt-V.y;let bt=k*k+O*O;if(bt<=2)return new ot(k,O);$=Math.sqrt(bt/2)}else{let pt=!1;Q>Number.EPSILON?lt>Number.EPSILON&&(pt=!0):Q<-Number.EPSILON?lt<-Number.EPSILON&&(pt=!0):Math.sign(J)===Math.sign(K)&&(pt=!0),pt?(k=-J,O=Q,$=Math.sqrt(nt)):(k=Q,O=J,$=Math.sqrt(nt/2))}return new ot(k/$,O/$)}let ht=[];for(let V=0,y=P.length,w=y-1,k=V+1;V<y;V++,w++,k++)w===y&&(w=0),k===y&&(k=0),ht[V]=j(P[V],P[w],P[k]);let ut=[],tt,H,Y=ht.concat();for(let V=0,y=F;V<y;V++){let w=N[V];tt=[];for(let k=0,O=w.length,$=O-1,Q=k+1;k<O;k++,$++,Q++)$===O&&($=0),Q===O&&(Q=0),tt[k]=j(w[k],w[$],w[Q]);ut.push(tt),Y=Y.concat(tt)}if(v===0)H=Vn.triangulateShape(P,N);else{let V=[],y=[];for(let w=0;w<v;w++){let k=w/v,O=d*Math.cos(k*Math.PI/2),$=g*Math.sin(k*Math.PI/2)+f;for(let Q=0,J=P.length;Q<J;Q++){let lt=z(P[Q],ht[Q],$);dt(lt.x,lt.y,-O),k===0&&V.push(lt)}for(let Q=0,J=F;Q<J;Q++){let lt=N[Q];tt=ut[Q];let K=[];for(let nt=0,rt=lt.length;nt<rt;nt++){let pt=z(lt[nt],tt[nt],$);dt(pt.x,pt.y,-O),k===0&&K.push(pt)}k===0&&y.push(K)}}H=Vn.triangulateShape(V,y)}let q=H.length,et=g+f;for(let V=0;V<G;V++){let y=p?z(T[V],Y[V],et):T[V];D?(E.copy(b.normals[0]).multiplyScalar(y.x),S.copy(b.binormals[0]).multiplyScalar(y.y),C.copy(M[0]).add(E).add(S),dt(C.x,C.y,C.z)):dt(y.x,y.y,0)}for(let V=1;V<=h;V++)for(let y=0;y<G;y++){let w=p?z(T[y],Y[y],et):T[y];D?(E.copy(b.normals[V]).multiplyScalar(w.x),S.copy(b.binormals[V]).multiplyScalar(w.y),C.copy(M[V]).add(E).add(S),dt(C.x,C.y,C.z)):dt(w.x,w.y,u/h*V)}for(let V=v-1;V>=0;V--){let y=V/v,w=d*Math.cos(y*Math.PI/2),k=g*Math.sin(y*Math.PI/2)+f;for(let O=0,$=P.length;O<$;O++){let Q=z(P[O],ht[O],k);dt(Q.x,Q.y,u+w)}for(let O=0,$=N.length;O<$;O++){let Q=N[O];tt=ut[O];for(let J=0,lt=Q.length;J<lt;J++){let K=z(Q[J],tt[J],k);D?dt(K.x,K.y+M[h-1].y,M[h-1].x+w):dt(K.x,K.y,u+w)}}}function st(V,y){let w=V.length;for(;--w>=0;){let k=w,O=w-1;O<0&&(O=V.length-1);for(let $=0,Q=h+2*v;$<Q;$++){let J=G*$,lt=G*($+1);R(y+k+J,y+O+J,y+O+lt,y+k+lt)}}}function dt(V,y,w){l.push(V),l.push(y),l.push(w)}function St(V,y,w){A(V),A(y),A(w);let k=i.length/3,O=_.generateTopUV(n,i,k-3,k-2,k-1);W(O[0]),W(O[1]),W(O[2])}function R(V,y,w,k){A(V),A(y),A(k),A(y),A(w),A(k);let O=i.length/3,$=_.generateSideWallUV(n,i,O-6,O-3,O-2,O-1);W($[0]),W($[1]),W($[3]),W($[1]),W($[2]),W($[3])}function A(V){i.push(l[3*V+0]),i.push(l[3*V+1]),i.push(l[3*V+2])}function W(V){s.push(V.x),s.push(V.y)}(function(){let V=i.length/3;if(p){let y=0,w=G*y;for(let k=0;k<q;k++){let O=H[k];St(O[2]+w,O[1]+w,O[0]+w)}y=h+2*v,w=G*y;for(let k=0;k<q;k++){let O=H[k];St(O[0]+w,O[1]+w,O[2]+w)}}else{for(let y=0;y<q;y++){let w=H[y];St(w[2],w[1],w[0])}for(let y=0;y<q;y++){let w=H[y];St(w[0]+G*h,w[1]+G*h,w[2]+G*h)}}n.addGroup(V,i.length/3-V,0)})(),(function(){let V=i.length/3,y=0;st(P,y),y+=P.length;for(let w=0,k=N.length;w<k;w++){let O=N[w];st(O,y),y+=O.length}n.addGroup(V,i.length/3-V,1)})()}this.setAttribute("position",new wt(i,3)),this.setAttribute("uv",new wt(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n,i){if(i.shapes=[],Array.isArray(e))for(let s=0,a=e.length;s<a;s++){let o=e[s];i.shapes.push(o.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new to[i.type]().fromJSON(i)),new r(n,t.options)}},g0={generateTopUV:function(r,t,e,n,i){let s=t[3*e],a=t[3*e+1],o=t[3*n],l=t[3*n+1],c=t[3*i],h=t[3*i+1];return[new ot(s,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let a=t[3*e],o=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],u=t[3*n+2],p=t[3*i],d=t[3*i+1],g=t[3*i+2],f=t[3*s],v=t[3*s+1],m=t[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-u),new ot(p,1-g),new ot(f,1-m)]:[new ot(o,1-l),new ot(h,1-u),new ot(d,1-g),new ot(v,1-m)]}},no=class r extends Di{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Hr=class r extends ce{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Wt(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,p=new ot,d=new L,g=new L,f=new L,v=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=1*m,d.y=-v,d.z=0*m,f.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(f.x,f.y,f.z);break;default:v=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=1*m,d.y=-v,d.z=0*m,g.copy(d),d.x+=f.x,d.y+=f.y,d.z+=f.z,d.normalize(),l.push(d.x,d.y,d.z),f.copy(g)}for(let _=0;_<=e;_++){let M=n+_*h*i,b=Math.sin(M),S=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*b,u.y=t[E].y,u.z=t[E].x*S,a.push(u.x,u.y,u.z),p.x=_/e,p.y=E/(t.length-1),o.push(p.x,p.y);let C=l[3*E+0]*b,D=l[3*E+1],x=l[3*E+0]*S;c.push(C,D,x)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let b=M+_*t.length,S=b,E=b+t.length,C=b+t.length+1,D=b+1;s.push(S,E,D),s.push(C,D,E)}this.setIndex(s),this.setAttribute("position",new wt(a,3)),this.setAttribute("uv",new wt(o,2)),this.setAttribute("normal",new wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},io=class r extends Di{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Xn=class r extends ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,p=e/l,d=[],g=[],f=[],v=[];for(let m=0;m<h;m++){let _=m*p-a;for(let M=0;M<c;M++){let b=M*u-s;g.push(b,-_,0),f.push(0,0,1),v.push(M/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let M=_+c*m,b=_+c*(m+1),S=_+1+c*(m+1),E=_+1+c*m;d.push(M,b,E),d.push(b,S,E)}this.setIndex(d),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},ro=class r extends ce{constructor(t=.5,e=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=t,p=(e-t)/(i=Math.max(1,i)),d=new L,g=new ot;for(let f=0;f<=i;f++){for(let v=0;v<=n;v++){let m=s+v/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=p}for(let f=0;f<i;f++){let v=f*(n+1);for(let m=0;m<n;m++){let _=m+v,M=_,b=_+n+1,S=_+n+2,E=_+1;o.push(M,b,E),o.push(b,S,E)}}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},so=class r extends ce{constructor(t=new Qi([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,p=h.extractPoints(e),d=p.shape,g=p.holes;Vn.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,m=g.length;v<m;v++){let _=g[v];Vn.isClockWise(_)===!0&&(g[v]=_.reverse())}let f=Vn.triangulateShape(d,g);for(let v=0,m=g.length;v<m;v++){let _=g[v];d=d.concat(_)}for(let v=0,m=d.length;v<m;v++){let _=d[v];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let v=0,m=f.length;v<m;v++){let _=f[v],M=_[0]+u,b=_[1]+u,S=_[2]+u;n.push(M,b,S),l+=3}}this.setIndex(n),this.setAttribute("position",new wt(i,3)),this.setAttribute("normal",new wt(s,3)),this.setAttribute("uv",new wt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let a=e[i];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n})(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let a=e[t.shapes[i]];n.push(a)}return new r(n,t.curveSegments)}},Wr=class r extends ce{constructor(t=1,e=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,p=new L,d=[],g=[],f=[],v=[];for(let m=0;m<=n;m++){let _=[],M=m/n,b=0;m===0&&a===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let S=0;S<=e;S++){let E=S/e;u.x=-t*Math.cos(i+E*s)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(i+E*s)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),f.push(p.x,p.y,p.z),v.push(E+b,1-M),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let M=h[m][_+1],b=h[m][_],S=h[m+1][_],E=h[m+1][_+1];(m!==0||a>0)&&d.push(M,b,E),(m!==n-1||l<Math.PI)&&d.push(b,S,E)}this.setIndex(d),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ao=class r extends Di{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Xr=class r extends ce{constructor(t=1,e=.4,n=12,i=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],p=new L,d=new L,g=new L;for(let f=0;f<=n;f++){let v=a+f/n*o;for(let m=0;m<=i;m++){let _=m/i*s;d.x=(t+e*Math.cos(v))*Math.cos(_),d.y=(t+e*Math.cos(v))*Math.sin(_),d.z=e*Math.sin(v),c.push(d.x,d.y,d.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),g.subVectors(d,p).normalize(),h.push(g.x,g.y,g.z),u.push(m/i),u.push(f/n)}}for(let f=1;f<=n;f++)for(let v=1;v<=i;v++){let m=(i+1)*f+v-1,_=(i+1)*(f-1)+v-1,M=(i+1)*(f-1)+v,b=(i+1)*f+v;l.push(m,_,b),l.push(_,M,b)}this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},oo=class r extends ce{constructor(t=1,e=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new L,p=new L,d=new L,g=new L,f=new L,v=new L,m=new L;for(let M=0;M<=n;++M){let b=M/n*s*Math.PI*2;_(b,s,a,t,d),_(b+.01,s,a,t,g),v.subVectors(g,d),m.addVectors(g,d),f.crossVectors(v,m),m.crossVectors(f,v),f.normalize(),m.normalize();for(let S=0;S<=i;++S){let E=S/i*Math.PI*2,C=-e*Math.cos(E),D=e*Math.sin(E);u.x=d.x+(C*m.x+D*f.x),u.y=d.y+(C*m.y+D*f.y),u.z=d.z+(C*m.z+D*f.z),l.push(u.x,u.y,u.z),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),h.push(M/n),h.push(S/i)}}for(let M=1;M<=n;M++)for(let b=1;b<=i;b++){let S=(i+1)*(M-1)+(b-1),E=(i+1)*M+(b-1),C=(i+1)*M+b,D=(i+1)*(M-1)+b;o.push(S,E,D),o.push(E,C,D)}function _(M,b,S,E,C){let D=Math.cos(M),x=Math.sin(M),T=S/b*M,N=Math.cos(T);C.x=E*(2+N)*.5*D,C.y=E*(2+N)*x*.5,C.z=E*Math.sin(T)*.5}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},jr=class r extends ce{constructor(t=new Bs(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new ot,h=new L,u=[],p=[],d=[],g=[];function f(v){h=t.getPointAt(v/e,h);let m=a.normals[v],_=a.binormals[v];for(let M=0;M<=i;M++){let b=M/i*Math.PI*2,S=Math.sin(b),E=-Math.cos(b);l.x=E*m.x+S*_.x,l.y=E*m.y+S*_.y,l.z=E*m.z+S*_.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)f(v);f(s===!1?e:0),(function(){for(let v=0;v<=e;v++)for(let m=0;m<=i;m++)c.x=v/e,c.y=m/i,d.push(c.x,c.y)})(),(function(){for(let v=1;v<=e;v++)for(let m=1;m<=i;m++){let _=(i+1)*(v-1)+(m-1),M=(i+1)*v+(m-1),b=(i+1)*v+m,S=(i+1)*(v-1)+m;g.push(_,M,S),g.push(M,b,S)}})()})(),this.setIndex(g),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(p,3)),this.setAttribute("uv",new wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new to[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},lo=class extends ce{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new L,s=new L;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],p=u.start;for(let d=p,g=p+u.count;d<g;d+=3)for(let f=0;f<3;f++){let v=o.getX(d+f),m=o.getX(d+(f+1)%3);i.fromBufferAttribute(a,v),s.fromBufferAttribute(a,m),xu(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),xu(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new wt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function xu(r,t,e){let n=`${r.x},${r.y},${r.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${r.x},${r.y},${r.z}`;return e.has(n)!==!0&&e.has(i)!==!0&&(e.add(n),e.add(i),!0)}var Lg=Object.freeze({__proto__:null,BoxGeometry:Ln,CapsuleGeometry:qa,CircleGeometry:Ya,ConeGeometry:Br,CylinderGeometry:$i,DodecahedronGeometry:Za,EdgesGeometry:Ja,ExtrudeGeometry:Vr,IcosahedronGeometry:no,LatheGeometry:Hr,OctahedronGeometry:io,PlaneGeometry:Xn,PolyhedronGeometry:Di,RingGeometry:ro,ShapeGeometry:so,SphereGeometry:Wr,TetrahedronGeometry:ao,TorusGeometry:Xr,TorusKnotGeometry:oo,TubeGeometry:jr,WireframeGeometry:lo});function or(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(r){let t={};for(let e=0;e<r.length;e++){let n=or(r[e]);for(let i in n)t[i]=n[i]}return t}function eh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var _d={clone:or,merge:Ye},pn=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=(function(e){let n=[];for(let i=0;i<e.length;i++)n.push(e[i].clone());return n})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},co=class extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jn=class extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ws=class extends pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ho=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uo=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fa(r,t){return r&&r.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r):r}var Li=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},po=class extends Li{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case zl:s=t,o=2*e-n;break;case kl:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zl:a=t,l=2*n-e;break;case kl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),f=g*g,v=f*g,m=-p*v+2*p*f-p*g,_=(1+p)*v+(-1.5-2*p)*f+(-.5+p)*g+1,M=(-1-d)*v+(1.5+d)*f+.5*g,b=d*v-d*f;for(let S=0;S!==o;++S)s[S]=m*a[h+S]+_*a[c+S]+M*a[l+S]+b*a[u+S];return s}},fo=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*u+a[l+p]*h;return s}},mo=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},go=class extends Li{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,p=h.outTangents;if(!u||!p){let f=(n-e)/(i-e),v=1-f;for(let m=0;m!==o;++m)s[m]=a[c+m]*v+a[l+m]*f;return s}let d=2*o,g=t-1;for(let f=0;f!==o;++f){let v=a[c+f],m=a[l+f],_=g*d+2*f,M=p[_],b=p[_+1],S=t*d+2*f,E=u[S],C=u[S+1],D,x,T,N,U,F=(n-e)/(i-e);for(let P=0;P<8;P++){D=F*F,x=D*F,T=1-F,N=T*T,U=N*T;let z=U*e+3*N*F*M+3*T*D*E+x*i-n;if(Math.abs(z)<1e-10)break;let G=3*N*(M-e)+6*T*F*(E-M)+3*D*(i-E);if(Math.abs(G)<1e-10)break;F-=z/G,F=Math.max(0,Math.min(1,F))}s[f]=U*v+3*N*F*b+3*T*D*C+x*m}return s}},hn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fa(e,this.TimeBufferType),this.values=Fa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fa(t.times,Array),values:Fa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new go(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case bs:e=this.InterpolantFactoryMethodDiscrete;break;case Ga:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break;case Ol:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return Ol}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){It("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){It("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&kp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===za,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o];if(c!==t[o+1]&&(o!==1||c!==t[0]))if(i)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let d=0;d!==n;++d){let g=e[h+d];if(g!==e[u+d]||g!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[h+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};hn.prototype.ValueTypeName="",hn.prototype.TimeBufferType=Float32Array,hn.prototype.ValueBufferType=Float32Array,hn.prototype.DefaultInterpolation=Ga;var wi=class extends hn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool",wi.prototype.ValueBufferType=Array,wi.prototype.DefaultInterpolation=bs,wi.prototype.InterpolantFactoryMethodLinear=void 0,wi.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};_o.prototype.ValueTypeName="color";var vo=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};vo.prototype.ValueTypeName="number";var yo=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)tn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Xs=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new yo(this.times,this.values,this.getValueSize(),t)}};Xs.prototype.ValueTypeName="quaternion",Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends hn{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string",Ai.prototype.ValueBufferType=Array,Ai.prototype.DefaultInterpolation=bs,Ai.prototype.InterpolantFactoryMethodLinear=void 0,Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};xo.prototype.ValueTypeName="vector";var Mo=class{constructor(t,e,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vd=new Mo,So=class{constructor(t){this.manager=t!==void 0?t:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};So.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},js=class extends qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ul=new Xt,Mu=new L,Su=new L,bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mu),Su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Su),e.updateMatrixWorld(),Ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Ir||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oa=new L,Ba=new tn,Gn=new L,Yr=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,Ba,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Oa,Ba,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ti=new L,bu=new ot,Eu=new ot,Ve=class extends Yr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*Lr*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*Rr*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*Lr*Math.atan(Math.tan(.5*Rr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,bu,Eu),e.subVectors(Eu,bu)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*Rr*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ql=class extends bo{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0}},qs=class extends qr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ql}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Zr=class extends Yr{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yl=class extends bo{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Yl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ng=new Xt,Ug=new Xt,Fg=new Xt;var Ar=-90,Eo=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ve(Ar,1,t,e);i.layers=this.layers,this.add(i);let s=new Ve(Ar,1,t,e);s.layers=this.layers,this.add(s);let a=new Ve(Ar,1,t,e);a.layers=this.layers,this.add(a);let o=new Ve(Ar,1,t,e);o.layers=this.layers,this.add(o);let l=new Ve(Ar,1,t,e);l.layers=this.layers,this.add(l);let c=new Ve(Ar,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==Ir)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let f=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(n,0,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=f,t.setRenderTarget(n,5,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},To=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Og=new L,Bg=new tn,zg=new L,kg=new L,Gg=new L;var Vg=new L,Hg=new tn,Wg=new L,Xg=new L;var nh="\\[\\]\\.:\\/",_0=new RegExp("["+nh+"]","g"),Fl="[^"+nh+"]",v0="[^"+nh.replace("\\.","")+"]",y0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Fl)+/(WCOD+)?/.source.replace("WCOD",v0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl)+"$"),x0=["material","materials","bones","map"],de=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_0,"")}static parseTrackName(t){let e=y0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);x0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void Dt("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void It("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void It("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void It("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let a=t[i];if(a===void 0)return void It("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+i+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry)return void It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=class{constructor(r,t,e){let n=e||de.parseTrackName(t);this._targetGroup=r,this._bindings=r.subscribe_(t,n)}getValue(r,t){this.bind();let e=this._targetGroup.nCachedObjects_,n=this._bindings[e];n!==void 0&&n.getValue(r,t)}setValue(r,t){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].setValue(r,t)}bind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].bind()}unbind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].unbind()}},de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray],de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jg=new Float32Array(1);var Tu=new Xt,Ys=class{constructor(t,e,n=0,i=1/0){this.ray=new Wn(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):It("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(t,e=!0,n=[]){return Zl(t,this,n,e),n.sort(wu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Zl(t[i],this,n,e);return n.sort(wu),n}};function wu(r,t){return r.distance-t.distance}function Zl(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)Zl(s[a],t,e,!0)}}var Jr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Wt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Wt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var qg=new ot;var Yg=new L,Zg=new L,Jg=new L,Kg=new L,$g=new L,Qg=new L,t1=new L;var e1=new L;var n1=new L,i1=new Xt,r1=new Xt;var s1=new L,a1=new Pt,o1=new Pt;var l1=new L,c1=new L,h1=new L;var u1=new L,d1=new Yr;var p1=new Re;var f1=new L;var Zs=class extends Hn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){t!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=t):Dt("Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function ih(r,t,e,n){let i=(function(s){switch(s){case fn:case fc:return{byteLength:1,components:1};case es:case mc:case Yn:return{byteLength:2,components:1};case Do:case Lo:return{byteLength:2,components:4};case mi:case Io:case bn:return{byteLength:4,components:1};case gc:case _c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(e){case 1021:return r*t;case No:case Uo:return r*t/i.components*i.byteLength;case 1030:case 1031:return r*t*2/i.components*i.byteLength;case 1022:return r*t*3/i.components*i.byteLength;case Un:case 1033:return r*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}})),typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Gd(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function b0(r){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(r.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let i=t.get(e);if(i===void 0)t.set(e,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(e,n));else if(i.version<e.version){if(i.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<c.length;u++){let p=c[h],d=c[u];d.start<=p.start+p.count+1?p.count=Math.max(p.count,d.start+d.count-p.start):(++h,c[h]=d)}c.length=h+1;for(let u=0,p=c.length;u<p;u++){let d=c[u];r.bufferSubData(o,d.start*l.BYTES_PER_ELEMENT,l,d.start,d.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,e,n),i.version=e.version}}}}var Yt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},mt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Jn={basic:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ye([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ye([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ye([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ye([mt.points,mt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ye([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ye([mt.common,mt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ye([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ye([mt.sprite,mt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:Ye([mt.common,mt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:Ye([mt.lights,mt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Jn.physical={uniforms:Ye([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Vo={r:0,b:0,g:0},lr=new Mn,E0=new Xt;function T0(r,t,e,n,i,s){let a=new Pt(0),o,l,c=i===!0?0:1,h=null,u=0,p=null;function d(f){let v=f.isScene===!0?f.background:null;if(v&&v.isTexture){let m=f.backgroundBlurriness>0;v=t.get(v,m)}return v}function g(f,v){f.getRGB(Vo,eh(r)),e.buffers.color.setClear(Vo.r,Vo.g,Vo.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(f,v=1){a.set(f),c=v,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(f){c=f,g(a,c)},render:function(f){let v=!1,m=d(f);m===null?g(a,c):m&&m.isColor&&(g(m,1),v=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,v){let m=d(v);m&&(m.isCubeTexture||m.mapping===Qs)?(l===void 0&&(l=new oe(new Ln(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:or(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),lr.copy(v.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),l.material.uniforms.envMap.value=m,l.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(lr)),l.material.toneMapped=ie.getTransfer(m.colorSpace)!==se,h===m&&u===m.version&&p===r.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new oe(new Xn(2,2),new pn({name:"BackgroundMaterial",uniforms:or(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:$r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=ie.getTransfer(m.colorSpace)!==se,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&p===r.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,p=r.toneMapping),o.layers.enableAll(),f.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function w0(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(m){return r.bindVertexArray(m)}function l(m){return r.deleteVertexArray(m)}function c(m){let _=[],M=[],b=[];for(let S=0;S<e;S++)_[S]=0,M[S]=0,b[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:M,attributeDivisors:b,object:m,attributes:{},index:null}}function h(){let m=s.newAttributes;for(let _=0,M=m.length;_<M;_++)m[_]=0}function u(m){p(m,0)}function p(m,_){let M=s.newAttributes,b=s.enabledAttributes,S=s.attributeDivisors;M[m]=1,b[m]===0&&(r.enableVertexAttribArray(m),b[m]=1),S[m]!==_&&(r.vertexAttribDivisor(m,_),S[m]=_)}function d(){let m=s.newAttributes,_=s.enabledAttributes;for(let M=0,b=_.length;M<b;M++)_[M]!==m[M]&&(r.disableVertexAttribArray(M),_[M]=0)}function g(m,_,M,b,S,E,C){C===!0?r.vertexAttribIPointer(m,_,M,S,E):r.vertexAttribPointer(m,_,M,b,S,E)}function f(){v(),a=!0,s!==i&&(s=i,o(s.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(m,_,M,b,S){let E=!1,C=(function(D,x,T,N){let U=N.wireframe===!0,F=n[x.id];F===void 0&&(F={},n[x.id]=F);let P=D.isInstancedMesh===!0?D.id:0,z=F[P];z===void 0&&(z={},F[P]=z);let G=z[T.id];G===void 0&&(G={},z[T.id]=G);let j=G[U];return j===void 0&&(j=c(r.createVertexArray()),G[U]=j),j})(m,b,M,_);s!==C&&(s=C,o(s.object)),E=(function(D,x,T,N){let U=s.attributes,F=x.attributes,P=0,z=T.getAttributes();for(let G in z)if(z[G].location>=0){let j=U[G],ht=F[G];if(ht===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor)),j===void 0||j.attribute!==ht||ht&&j.data!==ht.data)return!0;P++}return s.attributesNum!==P||s.index!==N})(m,b,M,S),E&&(function(D,x,T,N){let U={},F=x.attributes,P=0,z=T.getAttributes();for(let G in z)if(z[G].location>=0){let j=F[G];j===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(j=D.instanceColor));let ht={};ht.attribute=j,j&&j.data&&(ht.data=j.data),U[G]=ht,P++}s.attributes=U,s.attributesNum=P,s.index=N})(m,b,M,S),S!==null&&t.update(S,r.ELEMENT_ARRAY_BUFFER),(E||a)&&(a=!1,(function(D,x,T,N){h();let U=N.attributes,F=T.getAttributes(),P=x.defaultAttributeValues;for(let z in F){let G=F[z];if(G.location>=0){let j=U[z];if(j===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let ht=j.normalized,ut=j.itemSize,tt=t.get(j);if(tt===void 0)continue;let H=tt.buffer,Y=tt.type,q=tt.bytesPerElement,et=Y===r.INT||Y===r.UNSIGNED_INT||j.gpuType===Io;if(j.isInterleavedBufferAttribute){let st=j.data,dt=st.stride,St=j.offset;if(st.isInstancedInterleavedBuffer){for(let R=0;R<G.locationSize;R++)p(G.location+R,st.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let R=0;R<G.locationSize;R++)u(G.location+R);r.bindBuffer(r.ARRAY_BUFFER,H);for(let R=0;R<G.locationSize;R++)g(G.location+R,ut/G.locationSize,Y,ht,dt*q,(St+ut/G.locationSize*R)*q,et)}else{if(j.isInstancedBufferAttribute){for(let st=0;st<G.locationSize;st++)p(G.location+st,j.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let st=0;st<G.locationSize;st++)u(G.location+st);r.bindBuffer(r.ARRAY_BUFFER,H);for(let st=0;st<G.locationSize;st++)g(G.location+st,ut/G.locationSize,Y,ht,ut*q,ut/G.locationSize*st*q,et)}}else if(P!==void 0){let ht=P[z];if(ht!==void 0)switch(ht.length){case 2:r.vertexAttrib2fv(G.location,ht);break;case 3:r.vertexAttrib3fv(G.location,ht);break;case 4:r.vertexAttrib4fv(G.location,ht);break;default:r.vertexAttrib1fv(G.location,ht)}}}}d()})(m,_,M,b),S!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))},reset:f,resetDefaultState:v,dispose:function(){f();for(let m in n){let _=n[m];for(let M in _){let b=_[M];for(let S in b){let E=b[S];for(let C in E)l(E[C].object),delete E[C];delete b[S]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let _=n[m.id];for(let M in _){let b=_[M];for(let S in b){let E=b[S];for(let C in E)l(E[C].object),delete E[C];delete b[S]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let _ in n){let M=n[_],b=m.isInstancedMesh===!0?m.id:0,S=M[b];if(S!==void 0){for(let E in S){let C=S[E];for(let D in C)l(C[D].object),delete C[D];delete S[E]}delete M[b],Object.keys(M).length===0&&delete n[_]}}},releaseStatesOfProgram:function(m){for(let _ in n){let M=n[_];for(let b in M){let S=M[b];if(S[m.id]===void 0)continue;let E=S[m.id];for(let C in E)l(E[C].object),delete E[C];delete S[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:d}}function A0(r,t,e){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),e.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),e.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];e.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];e.update(h,n,1)}}}function C0(r,t,e,n){let i;function s(l){if(l==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);return o!==a&&(Dt("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o),{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let l=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(l){return l===Un||n.convert(l)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(l){let c=l===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(l!==fn&&n.convert(l)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&l!==bn&&!c)},precision:a,logarithmicDepthBuffer:e.logarithmicDepthBuffer===!0,reversedDepthBuffer:e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),maxTextures:r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:r.getParameter(r.MAX_SAMPLES),samples:r.getParameter(r.SAMPLES)}}function R0(r){let t=this,e=null,n=0,i=!1,s=!1,a=new yn,o=new Gt,l={value:null,needsUpdate:!1};function c(h,u,p,d){let g=h!==null?h.length:0,f=null;if(g!==0){if(f=l.value,d!==!0||f===null){let v=p+4*g,m=u.matrixWorldInverse;o.getNormalMatrix(m),(f===null||f.length<v)&&(f=new Float32Array(v));for(let _=0,M=p;_!==g;++_,M+=4)a.copy(h[_]).applyMatrix4(m,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,f}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||i;return i=u,n=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,p){let d=h.clippingPlanes,g=h.clipIntersection,f=h.clipShadows,v=r.get(h);if(!i||d===null||d.length===0||s&&!f)s?c(null):(function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0})();else{let m=s?0:n,_=4*m,M=v.clippingState||null;l.value=M,M=c(d,u,_,p);for(let b=0;b!==_;++b)M[b]=e[b];v.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=m}}}var yd=[.125,.215,.35,.446,.526,.582],ea=20,na=new Zr,xd=new Pt,rh=null,sh=0,ah=0,oh=!1,P0=new L,as=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:a=256,position:o=P0}=s;rh=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(rh,sh,ah),this._renderer.xr.enabled=oh,t.scissorTest=!1,rs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ts||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rh=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:Yn,format:Un,colorSpace:Zi,depthBuffer:!1},i=Md(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Md(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+yd.length;for(let p=0;p<u;p++){let d=Math.pow(2,h);o.push(d);let g=1/d;p>a-4?g=yd[p-a+4-1]:p===0&&(g=0),l.push(g);let f=1/(d-2),v=-f,m=1+f,_=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,b=6,S=3,E=2,C=1,D=new Float32Array(S*b*M),x=new Float32Array(E*b*M),T=new Float32Array(C*b*M);for(let U=0;U<M;U++){let F=U%3*2/3-1,P=U>2?0:-1,z=[F,P,0,F+2/3,P,0,F+2/3,P+1,0,F,P,0,F+2/3,P+1,0,F,P+1,0];D.set(z,S*b*U),x.set(_,E*b*U);let G=[U,U,U,U,U,U];T.set(G,C*b*U)}let N=new ce;N.setAttribute("position",new sn(D,S)),N.setAttribute("uv",new sn(x,E)),N.setAttribute("faceIndex",new sn(T,C)),c.push(new oe(N,null)),h>4&&h--}return{lodMeshes:c,sizeLods:o,sigmas:l}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(ea),h=new L(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:ea,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})})(s,t,e),this._ggxMaterial=(function(a,o,l){return new pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})})(s,t,e)}return i}_compileMaterial(t){let e=new oe(new ce,t);this._renderer.compile(e,na)}_sceneToCubeUV(t,e,n,i,s){let a=new Ve(90,1,e,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(xd),c.toneMapping=Nn,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new oe(new Ln,new Ki({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1})));let p=this._backgroundBox,d=p.material,g=!1,f=t.background;f?f.isColor&&(d.color.copy(f),t.background=null,g=!0):(d.color.copy(xd),g=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[v],s.y,s.z)):m===1?(a.up.set(0,0,o[v]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[v],s.z)):(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[v]));let _=this._cubeSize;rs(i,m*_,v>2?_:0,_,_),c.setRenderTarget(i),g&&c.render(p,a),c.render(t,a)}c.toneMapping=u,c.autoClear=h,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ts||t.mapping===nr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());let s=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=t;let o=this._cubeSize;rs(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,na)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h)*(0+1.25*c),{_lodMax:p}=this,d=this._sizeLods[n],g=3*d*(n>p-4?n-p+4:0),f=4*(this._cubeSize-d);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=p-e,rs(s,g,f,3*d,2*d),i.setRenderTarget(s),i.render(o,na),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=p-n,rs(t,g,f,3*d,2*d),i.setRenderTarget(t),i.render(o,na)}_blur(t,e,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&It("blur direction must be either latitudinal or longitudinal!");let h=this._lodMeshes[i];h.material=c;let u=c.uniforms,p=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,g=s/d,f=isFinite(s)?1+Math.floor(3*g):ea;f>ea&&Dt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to 20`);let v=[],m=0;for(let b=0;b<ea;++b){let S=b/g,E=Math.exp(-S*S/2);v.push(E),b===0?m+=E:b<f&&(m+=2*E)}for(let b=0;b<v.length;b++)v[b]=v[b]/m;u.envMap.value=t.texture,u.samples.value=f,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=d,u.mipInt.value=_-n;let M=this._sizeLods[i];rs(e,3*M*(i>_-4?i-_+4:0),4*(this._cubeSize-M),3*M,2*M),l.setRenderTarget(e),l.render(h,na)}};function Md(r,t,e){let n=new un(r,t,e);return n.texture.mapping=Qs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rs(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Sd(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function bd(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Wo(){return`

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
	`}var Xo=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ls(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ln(5,5,5),s=new pn({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:qn});s.uniforms.tEquirect.value=e;let a=new oe(i,s),o=e.minFilter;return e.minFilter===ir&&(e.minFilter=je),new Eo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}};function I0(r){let t=new WeakMap,e=new WeakMap,n=null;function i(o,l){return l===Co?o.mapping=ts:l===Ro&&(o.mapping=nr),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture){let h=c.mapping,u=h===Co||h===Ro,p=h===ts||h===nr;if(u||p){let d=e.get(c),g=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return n===null&&(n=new as(r)),d=u?n.fromEquirectangular(c,d):n.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,e.set(c,d),d.texture;if(d!==void 0)return d.texture;{let f=c.image;return u&&f&&f.height>0||p&&f&&(function(v){let m=0,_=6;for(let M=0;M<_;M++)v[M]!==void 0&&m++;return m===_})(f)?(n===null&&(n=new as(r)),d=u?n.fromEquirectangular(c):n.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,e.set(c,d),c.addEventListener("dispose",a),d.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===Co||h===Ro){if(t.has(c))return i(t.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let p=new Xo(u.height);return p.fromEquirectangularTexture(r,c),t.set(c,p),c.addEventListener("dispose",s),i(p.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function D0(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ws("WebGLRenderer: "+n+" extension not supported."),i}}}function L0(r,t,e,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let u in c.attributes)t.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(t.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,p=0;if(u===void 0)return;if(h!==null){let f=h.array;p=h.version;for(let v=0,m=f.length;v<m;v+=3){let _=f[v+0],M=f[v+1],b=f[v+2];c.push(_,M,M,b,b,_)}}else{let f=u.array;p=u.version;for(let v=0,m=f.length/3-1;v<m;v+=3){let _=v+0,M=v+1,b=v+2;c.push(_,M,M,b,b,_)}}let d=new(u.count>=65535?Rs:Cs)(c,1);d.version=p;let g=s.get(l);g&&t.remove(g),s.set(l,d)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,e.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)t.update(c[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function N0(r,t,e){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),e.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),e.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];e.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<o.length;p++)a(o[p]/s,l[p],h[p]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let p=0;for(let d=0;d<c;d++)p+=l[d]*h[d];e.update(p,n,1)}}}function U0(r){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,i){switch(t.calls++,n){case r.TRIANGLES:t.triangles+=i*(e/3);break;case r.LINES:t.lines+=i*(e/2);break;case r.LINE_STRIP:t.lines+=i*(e-1);break;case r.LINE_LOOP:t.lines+=i*e;break;case r.POINTS:t.points+=i*e;break;default:It("WebGLInfo: Unknown draw mode:",n)}}}}function F0(r,t,e){let n=new WeakMap,i=new pe;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let D=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],_=0;p===!0&&(_=1),d===!0&&(_=2),g===!0&&(_=3);let M=a.attributes.position.count*_,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*h),E=new As(S,M,b,h);E.type=bn,E.needsUpdate=!0;let C=4*_;for(let x=0;x<h;x++){let T=f[x],N=v[x],U=m[x],F=M*b*4*x;for(let P=0;P<T.count;P++){let z=P*C;p===!0&&(i.fromBufferAttribute(T,P),S[F+z+0]=i.x,S[F+z+1]=i.y,S[F+z+2]=i.z,S[F+z+3]=0),d===!0&&(i.fromBufferAttribute(N,P),S[F+z+4]=i.x,S[F+z+5]=i.y,S[F+z+6]=i.z,S[F+z+7]=0),g===!0&&(i.fromBufferAttribute(U,P),S[F+z+8]=i.x,S[F+z+9]=i.y,S[F+z+10]=i.z,S[F+z+11]=U.itemSize===4?i.w:1)}}u={count:h,texture:E,size:new ot(M,b)},n.set(a,u),a.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let d=a.morphTargetsRelative?1:1-p;o.getUniforms().setValue(r,"morphTargetBaseInfluence",d),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function O0(r,t,e,n,i){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:function(o){let l=i.render.frame,c=o.geometry,h=t.get(o,c);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(e.update(o.instanceMatrix,r.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,r.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h},dispose:function(){s=new WeakMap}}}var B0={[oc]:"LINEAR_TONE_MAPPING",[lc]:"REINHARD_TONE_MAPPING",[cc]:"CINEON_TONE_MAPPING",[$s]:"ACES_FILMIC_TONE_MAPPING",[uc]:"AGX_TONE_MAPPING",[dc]:"NEUTRAL_TONE_MAPPING",[hc]:"CUSTOM_TONE_MAPPING"};function z0(r,t,e,n,i){let s=new un(t,e,{type:r,depthBuffer:n,stencilBuffer:i}),a=new un(t,e,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),o=new ce;o.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new wt([0,2,0,0,2,0],2));let l=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new oe(o,l),h=new Zr(-1,1,1,-1,0,1),u,p=null,d=null,g=!1,f=null,v=[],m=!1;this.setSize=function(_,M){s.setSize(_,M),a.setSize(_,M);for(let b=0;b<v.length;b++){let S=v[b];S.setSize&&S.setSize(_,M)}},this.setEffects=function(_){v=_,m=v.length>0&&v[0].isRenderPass===!0;let M=s.width,b=s.height;for(let S=0;S<v.length;S++){let E=v[S];E.setSize&&E.setSize(M,b)}},this.begin=function(_,M){if(g||_.toneMapping===Nn&&v.length===0)return!1;if(f=M,M!==null){let b=M.width,S=M.height;s.width===b&&s.height===S||this.setSize(b,S)}return m===!1&&_.setRenderTarget(s),u=_.toneMapping,_.toneMapping=Nn,!0},this.hasRenderPass=function(){return m},this.end=function(_,M){_.toneMapping=u,g=!0;let b=s,S=a;for(let E=0;E<v.length;E++){let C=v[E];if(C.enabled!==!1&&(C.render(_,S,b,M),C.needsSwap!==!1)){let D=b;b=S,S=D}}if(p!==_.outputColorSpace||d!==_.toneMapping){p=_.outputColorSpace,d=_.toneMapping,l.defines={},ie.getTransfer(p)===se&&(l.defines.SRGB_TRANSFER="");let E=B0[d];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(f),_.render(c,h),f=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Vd=new Qe,hh=new Ii(1,1),Hd=new As,Wd=new Wa,Xd=new Ls,Ed=[],Td=[],wd=new Float32Array(16),Ad=new Float32Array(9),Cd=new Float32Array(4);function os(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Ed[i];if(s===void 0&&(s=new Float32Array(i),Ed[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ie(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function De(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function qo(r,t){let e=Td[t];e===void 0&&(e=new Int32Array(t),Td[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function k0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function G0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2fv(this.addr,t),De(e,t)}}function V0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;r.uniform3fv(this.addr,t),De(e,t)}}function H0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4fv(this.addr,t),De(e,t)}}function W0(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;Cd.set(n),r.uniformMatrix2fv(this.addr,!1,Cd),De(e,n)}}function X0(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;Ad.set(n),r.uniformMatrix3fv(this.addr,!1,Ad),De(e,n)}}function j0(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;wd.set(n),r.uniformMatrix4fv(this.addr,!1,wd),De(e,n)}}function q0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Y0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2iv(this.addr,t),De(e,t)}}function Z0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;r.uniform3iv(this.addr,t),De(e,t)}}function J0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4iv(this.addr,t),De(e,t)}}function K0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function $0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2uiv(this.addr,t),De(e,t)}}function Q0(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;r.uniform3uiv(this.addr,t),De(e,t)}}function tf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4uiv(this.addr,t),De(e,t)}}function ef(r,t,e){let n=this.cache,i=e.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(hh.compareFunction=e.isReversedDepthBuffer()?Go:ko,s=hh):s=Vd,e.setTexture2D(t||s,i)}function nf(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Wd,i)}function rf(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Xd,i)}function sf(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Hd,i)}function af(r,t){r.uniform1fv(this.addr,t)}function of(r,t){let e=os(t,this.size,2);r.uniform2fv(this.addr,e)}function lf(r,t){let e=os(t,this.size,3);r.uniform3fv(this.addr,e)}function cf(r,t){let e=os(t,this.size,4);r.uniform4fv(this.addr,e)}function hf(r,t){let e=os(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function uf(r,t){let e=os(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function df(r,t){let e=os(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function pf(r,t){r.uniform1iv(this.addr,t)}function ff(r,t){r.uniform2iv(this.addr,t)}function mf(r,t){r.uniform3iv(this.addr,t)}function gf(r,t){r.uniform4iv(this.addr,t)}function _f(r,t){r.uniform1uiv(this.addr,t)}function vf(r,t){r.uniform2uiv(this.addr,t)}function yf(r,t){r.uniform3uiv(this.addr,t)}function xf(r,t){r.uniform4uiv(this.addr,t)}function Mf(r,t,e){let n=this.cache,i=t.length,s=qo(e,i),a;Ie(n,s)||(r.uniform1iv(this.addr,s),De(n,s)),a=this.type===r.SAMPLER_2D_SHADOW?hh:Vd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function Sf(r,t,e){let n=this.cache,i=t.length,s=qo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Wd,s[a])}function bf(r,t,e){let n=this.cache,i=t.length,s=qo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Xd,s[a])}function Ef(r,t,e){let n=this.cache,i=t.length,s=qo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Hd,s[a])}var uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=(function(i){switch(i){case 5126:return k0;case 35664:return G0;case 35665:return V0;case 35666:return H0;case 35674:return W0;case 35675:return X0;case 35676:return j0;case 5124:case 35670:return q0;case 35667:case 35671:return Y0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return K0;case 36294:return $0;case 36295:return Q0;case 36296:return tf;case 35678:case 36198:case 36298:case 36306:case 35682:return ef;case 35679:case 36299:case 36307:return nf;case 35680:case 36300:case 36308:case 36293:return rf;case 36289:case 36303:case 36311:case 36292:return sf}})(e.type)}},dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(i){switch(i){case 5126:return af;case 35664:return of;case 35665:return lf;case 35666:return cf;case 35674:return hf;case 35675:return uf;case 35676:return df;case 5124:case 35670:return pf;case 35667:case 35671:return ff;case 35668:case 35672:return mf;case 35669:case 35673:return gf;case 5125:return _f;case 36294:return vf;case 36295:return yf;case 36296:return xf;case 35678:case 36198:case 36298:case 36306:case 35682:return Mf;case 35679:case 36299:case 36307:return Sf;case 35680:case 36300:case 36308:case 36293:return bf;case 36289:case 36303:case 36311:case 36292:return Ef}})(e.type)}},ph=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(t,e[o.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function Rd(r,t){r.seq.push(t),r.map[t.id]=t}function Tf(r,t,e){let n=r.name,i=n.length;for(lh.lastIndex=0;;){let s=lh.exec(n),a=lh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){Rd(e,c===void 0?new uh(o,r,t):new dh(o,r,t));break}{let h=e.map[o];h===void 0&&(h=new ph(o),Rd(e,h)),e=h}}}var ss=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a);Tf(o,t.getUniformLocation(e,o.name),this)}let i=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Pd(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var wf=0,Id=new Gt;function Dd(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=(r.getShaderInfoLog(t)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),p=Math.min(l+6,c.length);for(let d=u;d<p;d++){let g=d+1;h.push(`${g===l?">":" "} ${g}: ${c[d]}`)}return h.join(`
`)})(r.getShaderSource(t),a)}return i}function Af(r,t){let e=(function(n){ie._getMatrix(Id,ie.workingColorSpace,n);let i=`mat3( ${Id.elements.map(s=>s.toFixed(4))} )`;switch(ie.getTransfer(n)){case Es:return[i,"LinearTransferOETF"];case se:return[i,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Cf={[oc]:"Linear",[lc]:"Reinhard",[cc]:"Cineon",[$s]:"ACESFilmic",[uc]:"AgX",[dc]:"Neutral",[hc]:"Custom"};function Rf(r,t){let e=Cf[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ho=new L;function Pf(){return ie.getLuminanceCoefficients(Ho),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ho.x.toFixed(4)}, ${Ho.y.toFixed(4)}, ${Ho.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ia(r){return r!==""}function Ld(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var If=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(r){return r.replace(If,Lf)}var Df=new Map;function Lf(r,t){let e=Yt[t];if(e===void 0){let n=Df.get(t);if(n===void 0)throw new Error("Can not resolve #include <"+t+">");e=Yt[n],Dt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n)}return fh(e)}var Nf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(r){return r.replace(Nf,Uf)}function Uf(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Fd(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var Ff={[Js]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"},Of={[ts]:"ENVMAP_TYPE_CUBE",[nr]:"ENVMAP_TYPE_CUBE",[Qs]:"ENVMAP_TYPE_CUBE_UV"},Bf={[nr]:"ENVMAP_MODE_REFRACTION"},zf={[Zu]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function kf(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=(function(N){return Ff[N.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(e),c=(function(N){return N.envMap===!1?"ENVMAP_TYPE_CUBE":Of[N.envMapMode]||"ENVMAP_TYPE_CUBE"})(e),h=(function(N){return N.envMap===!1?"ENVMAP_MODE_REFLECTION":Bf[N.envMapMode]||"ENVMAP_MODE_REFLECTION"})(e),u=(function(N){return N.envMap===!1?"ENVMAP_BLENDING_NONE":zf[N.combine]||"ENVMAP_BLENDING_NONE"})(e),p=(function(N){let U=N.envMapCubeUVHeight;if(U===null)return null;let F=Math.log2(U)-2,P=1/U;return{texelWidth:1/(3*Math.max(Math.pow(2,F),112)),texelHeight:P,maxMip:F}})(e),d=(function(N){return[N.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",N.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)})(e),g=(function(N){let U=[];for(let F in N){let P=N[F];P!==!1&&U.push("#define "+F+" "+P)}return U.join(`
`)})(s),f=i.createProgram(),v,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ia).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ia).join(`
`),m.length>0&&(m+=`
`)):(v=[Fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),m=[Fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Nn?Rf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Af("linearToOutputTexel",e.outputColorSpace),Pf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),a=fh(a),a=Ld(a,e),a=Nd(a,e),o=fh(o),o=Ld(o,e),o=Nd(o,e),a=Ud(a),o=Ud(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=_+v+a,b=_+m+o,S=Pd(i,i.VERTEX_SHADER,M),E=Pd(i,i.FRAGMENT_SHADER,b);function C(N){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(f)||"",F=i.getShaderInfoLog(S)||"",P=i.getShaderInfoLog(E)||"",z=U.trim(),G=F.trim(),j=P.trim(),ht=!0,ut=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(ht=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,f,S,E);else{let tt=Dd(i,S,"vertex"),H=Dd(i,E,"fragment");It("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+z+`
`+tt+`
`+H)}else z!==""?Dt("WebGLProgram: Program Info Log:",z):G!==""&&j!==""||(ut=!1);ut&&(N.diagnostics={runnable:ht,programLog:z,vertexShader:{log:G,prefix:v},fragmentShader:{log:j,prefix:m}})}i.deleteShader(S),i.deleteShader(E),D=new ss(i,f),x=(function(U,F){let P={},z=U.getProgramParameter(F,U.ACTIVE_ATTRIBUTES);for(let G=0;G<z;G++){let j=U.getActiveAttrib(F,G),ht=j.name,ut=1;j.type===U.FLOAT_MAT2&&(ut=2),j.type===U.FLOAT_MAT3&&(ut=3),j.type===U.FLOAT_MAT4&&(ut=4),P[ht]={type:j.type,location:U.getAttribLocation(F,ht),locationSize:ut}}return P})(i,f)}let D,x;i.attachShader(f,S),i.attachShader(f,E),e.index0AttributeName!==void 0?i.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f),this.getUniforms=function(){return D===void 0&&C(this),D},this.getAttributes=function(){return x===void 0&&C(this),x};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(f,37297)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wf++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=E,this}var Gf=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gh(t),e.set(t,n)),n}},gh=class{constructor(t){this.id=Gf++,this.code=t,this.usedTimes=0}};function Vf(r,t,e,n,i,s){let a=new Ur,o=new mh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,v,m,_,M){let b=_.fog,S=M.geometry,E=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?_.environment:null,C=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,D=t.get(f.envMap||E,C),x=D&&D.mapping===Qs?D.image.height:null,T=d[f.type];f.precision!==null&&(p=n.getMaxPrecision(f.precision),p!==f.precision&&Dt("WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let N=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,U=N!==void 0?N.length:0,F,P,z,G,j=0;if(S.morphAttributes.position!==void 0&&(j=1),S.morphAttributes.normal!==void 0&&(j=2),S.morphAttributes.color!==void 0&&(j=3),T){let Se=Jn[T];F=Se.vertexShader,P=Se.fragmentShader}else F=f.vertexShader,P=f.fragmentShader,o.update(f),z=o.getVertexShaderID(f),G=o.getFragmentShaderID(f);let ht=r.getRenderTarget(),ut=r.state.buffers.depth.getReversed(),tt=M.isInstancedMesh===!0,H=M.isBatchedMesh===!0,Y=!!f.map,q=!!f.matcap,et=!!D,st=!!f.aoMap,dt=!!f.lightMap,St=!!f.bumpMap,R=!!f.normalMap,A=!!f.displacementMap,W=!!f.emissiveMap,V=!!f.metalnessMap,y=!!f.roughnessMap,w=f.anisotropy>0,k=f.clearcoat>0,O=f.dispersion>0,$=f.iridescence>0,Q=f.sheen>0,J=f.transmission>0,lt=w&&!!f.anisotropyMap,K=k&&!!f.clearcoatMap,nt=k&&!!f.clearcoatNormalMap,rt=k&&!!f.clearcoatRoughnessMap,pt=$&&!!f.iridescenceMap,At=$&&!!f.iridescenceThicknessMap,Ut=Q&&!!f.sheenColorMap,zt=Q&&!!f.sheenRoughnessMap,jt=!!f.specularMap,bt=!!f.specularColorMap,Ht=!!f.specularIntensityMap,ae=J&&!!f.transmissionMap,Ne=J&&!!f.thicknessMap,xt=!!f.gradientMap,qt=!!f.alphaMap,Zt=f.alphaTest>0,pr=!!f.alphaHash,zi=!!f.extensions,Ke=Nn;f.toneMapped&&(ht!==null&&ht.isXRRenderTarget!==!0||(Ke=r.toneMapping));let ue={shaderID:T,shaderType:f.type,shaderName:f.name,vertexShader:F,fragmentShader:P,defines:f.defines,customVertexShaderID:z,customFragmentShaderID:G,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:H,batchingColor:H&&M._colorsTexture!==null,instancing:tt,instancingColor:tt&&M.instanceColor!==null,instancingMorph:tt&&M.morphTexture!==null,outputColorSpace:ht===null?r.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Zi,alphaToCoverage:!!f.alphaToCoverage,map:Y,matcap:q,envMap:et,envMapMode:et&&D.mapping,envMapCubeUVHeight:x,aoMap:st,lightMap:dt,bumpMap:St,normalMap:R,displacementMap:A,emissiveMap:W,normalMapObjectSpace:R&&f.normalMapType===nd,normalMapTangentSpace:R&&f.normalMapType===ed,metalnessMap:V,roughnessMap:y,anisotropy:w,anisotropyMap:lt,clearcoat:k,clearcoatMap:K,clearcoatNormalMap:nt,clearcoatRoughnessMap:rt,dispersion:O,iridescence:$,iridescenceMap:pt,iridescenceThicknessMap:At,sheen:Q,sheenColorMap:Ut,sheenRoughnessMap:zt,specularMap:jt,specularColorMap:bt,specularIntensityMap:Ht,transmission:J,transmissionMap:ae,thicknessMap:Ne,gradientMap:xt,opaque:f.transparent===!1&&f.blending===Ks&&f.alphaToCoverage===!1,alphaMap:qt,alphaTest:Zt,alphaHash:pr,combine:f.combine,mapUv:Y&&g(f.map.channel),aoMapUv:st&&g(f.aoMap.channel),lightMapUv:dt&&g(f.lightMap.channel),bumpMapUv:St&&g(f.bumpMap.channel),normalMapUv:R&&g(f.normalMap.channel),displacementMapUv:A&&g(f.displacementMap.channel),emissiveMapUv:W&&g(f.emissiveMap.channel),metalnessMapUv:V&&g(f.metalnessMap.channel),roughnessMapUv:y&&g(f.roughnessMap.channel),anisotropyMapUv:lt&&g(f.anisotropyMap.channel),clearcoatMapUv:K&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:nt&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:At&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:zt&&g(f.sheenRoughnessMap.channel),specularMapUv:jt&&g(f.specularMap.channel),specularColorMapUv:bt&&g(f.specularColorMap.channel),specularIntensityMapUv:Ht&&g(f.specularIntensityMap.channel),transmissionMapUv:ae&&g(f.transmissionMap.channel),thicknessMapUv:Ne&&g(f.thicknessMap.channel),alphaMapUv:qt&&g(f.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(R||w),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!S.attributes.uv&&(Y||qt),fog:!!b,useFog:f.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||S.attributes.normal===void 0&&R===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:M.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:j,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&m.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Y&&f.map.isVideoTexture===!0&&ie.getTransfer(f.map.colorSpace)===se,decodeVideoTextureEmissive:W&&f.emissiveMap.isVideoTexture===!0&&ie.getTransfer(f.emissiveMap.colorSpace)===se,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Pe,flipSided:f.side===qe,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:zi&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zi&&f.extensions.multiDraw===!0||H)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue},getProgramCacheKey:function(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let m in f.defines)v.push(m),v.push(f.defines[m]);return f.isRawShaderMaterial===!1&&((function(m,_){m.push(_.precision),m.push(_.outputColorSpace),m.push(_.envMapMode),m.push(_.envMapCubeUVHeight),m.push(_.mapUv),m.push(_.alphaMapUv),m.push(_.lightMapUv),m.push(_.aoMapUv),m.push(_.bumpMapUv),m.push(_.normalMapUv),m.push(_.displacementMapUv),m.push(_.emissiveMapUv),m.push(_.metalnessMapUv),m.push(_.roughnessMapUv),m.push(_.anisotropyMapUv),m.push(_.clearcoatMapUv),m.push(_.clearcoatNormalMapUv),m.push(_.clearcoatRoughnessMapUv),m.push(_.iridescenceMapUv),m.push(_.iridescenceThicknessMapUv),m.push(_.sheenColorMapUv),m.push(_.sheenRoughnessMapUv),m.push(_.specularMapUv),m.push(_.specularColorMapUv),m.push(_.specularIntensityMapUv),m.push(_.transmissionMapUv),m.push(_.thicknessMapUv),m.push(_.combine),m.push(_.fogExp2),m.push(_.sizeAttenuation),m.push(_.morphTargetsCount),m.push(_.morphAttributeCount),m.push(_.numDirLights),m.push(_.numPointLights),m.push(_.numSpotLights),m.push(_.numSpotLightMaps),m.push(_.numHemiLights),m.push(_.numRectAreaLights),m.push(_.numDirLightShadows),m.push(_.numPointLightShadows),m.push(_.numSpotLightShadows),m.push(_.numSpotLightShadowsWithMaps),m.push(_.numLightProbes),m.push(_.shadowMapType),m.push(_.toneMapping),m.push(_.numClippingPlanes),m.push(_.numClipIntersection),m.push(_.depthPacking)})(v,f),(function(m,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),m.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),m.push(a.mask)})(v,f),v.push(r.outputColorSpace)),v.push(f.customProgramCacheKey),v.join()},getUniforms:function(f){let v=d[f.type],m;if(v){let _=Jn[v];m=_d.clone(_.uniforms)}else m=f.uniforms;return m},acquireProgram:function(f,v){let m=h.get(v);return m!==void 0?++m.usedTimes:(m=new kf(r,v,f,i),c.push(m),h.set(v,m)),m},releaseProgram:function(f){if(--f.usedTimes===0){let v=c.indexOf(f);c[v]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}},releaseShaderCache:function(f){o.remove(f)},programs:c,dispose:function(){o.dispose()}}}function Hf(){let r=new WeakMap;return{has:function(t){return r.has(t)},get:function(t){let e=r.get(t);return e===void 0&&(e={},r.set(t,e)),e},remove:function(t){r.delete(t)},update:function(t,e,n){r.get(t)[e]=n},dispose:function(){r=new WeakMap}}}function Wf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Od(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Bd(){let r=[],t=0,e=[],n=[],i=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,p){let d=r[t];return d===void 0?(d={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:p},r[t]=d):(d.id=o.id,d.object=o,d.geometry=l,d.material=c,d.materialVariant=s(o),d.groupOrder=h,d.renderOrder=o.renderOrder,d.z=u,d.group=p),t++,d}return{opaque:e,transmissive:n,transparent:i,init:function(){t=0,e.length=0,n.length=0,i.length=0},push:function(o,l,c,h,u,p){let d=a(o,l,c,h,u,p);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):e.push(d)},unshift:function(o,l,c,h,u,p){let d=a(o,l,c,h,u,p);c.transmission>0?n.unshift(d):c.transparent===!0?i.unshift(d):e.unshift(d)},finish:function(){for(let o=t,l=r.length;o<l;o++){let c=r[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){e.length>1&&e.sort(o||Wf),n.length>1&&n.sort(l||Od),i.length>1&&i.sort(l||Od)}}}function Xf(){let r=new WeakMap;return{get:function(t,e){let n=r.get(t),i;return n===void 0?(i=new Bd,r.set(t,[i])):e>=n.length?(i=new Bd,n.push(i)):i=n[e],i},dispose:function(){r=new WeakMap}}}function jf(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Pt};break;case"SpotLight":e={position:new L,direction:new L,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new L,halfWidth:new L,halfHeight:new L}}return r[t.id]=e,e}}}var qf=0;function Yf(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Zf(r){let t=new jf,e=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new L);let i=new L,s=new Xt,a=new Xt;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,p=0,d=0,g=0,f=0,v=0,m=0,_=0,M=0,b=0,S=0;o.sort(Yf);for(let C=0,D=o.length;C<D;C++){let x=o[C],T=x.color,N=x.intensity,U=x.distance,F=null;if(x.shadow&&x.shadow.map&&(F=x.shadow.map.texture.format===is?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)l+=T.r*N,c+=T.g*N,h+=T.b*N;else if(x.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(x.sh.coefficients[P],N);S++}else if(x.isDirectionalLight){let P=t.get(x);if(P.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let z=x.shadow,G=e.get(x);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,n.directionalShadow[u]=G,n.directionalShadowMap[u]=F,n.directionalShadowMatrix[u]=x.shadow.matrix,v++}n.directional[u]=P,u++}else if(x.isSpotLight){let P=t.get(x);P.position.setFromMatrixPosition(x.matrixWorld),P.color.copy(T).multiplyScalar(N),P.distance=U,P.coneCos=Math.cos(x.angle),P.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),P.decay=x.decay,n.spot[d]=P;let z=x.shadow;if(x.map&&(n.spotLightMap[M]=x.map,M++,z.updateMatrices(x),x.castShadow&&b++),n.spotLightMatrix[d]=z.matrix,x.castShadow){let G=e.get(x);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,n.spotShadow[d]=G,n.spotShadowMap[d]=F,_++}d++}else if(x.isRectAreaLight){let P=t.get(x);P.color.copy(T).multiplyScalar(N),P.halfWidth.set(.5*x.width,0,0),P.halfHeight.set(0,.5*x.height,0),n.rectArea[g]=P,g++}else if(x.isPointLight){let P=t.get(x);if(P.color.copy(x.color).multiplyScalar(x.intensity),P.distance=x.distance,P.decay=x.decay,x.castShadow){let z=x.shadow,G=e.get(x);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,G.shadowCameraNear=z.camera.near,G.shadowCameraFar=z.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=x.shadow.matrix,m++}n.point[p]=P,p++}else if(x.isHemisphereLight){let P=t.get(x);P.skyColor.copy(x.color).multiplyScalar(N),P.groundColor.copy(x.groundColor).multiplyScalar(N),n.hemi[f]=P,f++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let E=n.hash;E.directionalLength===u&&E.pointLength===p&&E.spotLength===d&&E.rectAreaLength===g&&E.hemiLength===f&&E.numDirectionalShadows===v&&E.numPointShadows===m&&E.numSpotShadows===_&&E.numSpotMaps===M&&E.numLightProbes===S||(n.directional.length=u,n.spot.length=d,n.rectArea.length=g,n.point.length=p,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=m,n.pointShadowMap.length=m,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=m,n.spotLightMatrix.length=_+M-b,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=S,E.directionalLength=u,E.pointLength=p,E.spotLength=d,E.rectAreaLength=g,E.hemiLength=f,E.numDirectionalShadows=v,E.numPointShadows=m,E.numSpotShadows=_,E.numSpotMaps=M,E.numLightProbes=S,n.version=qf++)},setupView:function(o,l){let c=0,h=0,u=0,p=0,d=0,g=l.matrixWorldInverse;for(let f=0,v=o.length;f<v;f++){let m=o[f];if(m.isDirectionalLight){let _=n.directional[c];_.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),c++}else if(m.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(m.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(m.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(.5*m.width,0,0),_.halfHeight.set(0,.5*m.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(m.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),h++}else if(m.isHemisphereLight){let _=n.hemi[d];_.direction.setFromMatrixPosition(m.matrixWorld),_.direction.transformDirection(g),d++}}},state:n}}function zd(r){let t=new Zf(r),e=[],n=[],i={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,e.length=0,n.length=0},state:i,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){n.push(s)}}}function Jf(r){let t=new WeakMap;return{get:function(e,n=0){let i=t.get(e),s;return i===void 0?(s=new zd(r),t.set(e,[s])):n>=i.length?(s=new zd(r),i.push(s)):s=i[n],s},dispose:function(){t=new WeakMap}}}var Kf=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],$f=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],kd=new Xt,ra=new L,ch=new L;function Qf(r,t,e){let n=new Pi,i=new ot,s=new ot,a=new pe,o=new ho,l=new uo,c={},h=e.maxTextureSize,u={[$r]:qe,[qe]:$r,[Pe]:Pe},p=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:`void main() {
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
}`}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new ce;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let f=new oe(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let m=this.type;function _(E,C){let D=t.update(f);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new un(i.x,i.y,{format:is,type:Yn})),p.uniforms.shadow_pass.value=E.map.depthTexture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(C,null,D,p,f,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(C,null,D,d,f,null)}function M(E,C,D,x){let T=null,N=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)T=N;else if(T=D.isPointLight===!0?l:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let U=T.uuid,F=C.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let z=P[F];z===void 0&&(z=T.clone(),P[F]=z,C.addEventListener("dispose",S)),T=z}return T.visible=C.visible,T.wireframe=C.wireframe,T.side=x===Kr?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:u[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,D.isPointLight===!0&&T.isMeshDistanceMaterial===!0&&(r.properties.get(T).light=D),T}function b(E,C,D,x,T){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===Kr)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let U=t.update(E),F=E.material;if(Array.isArray(F)){let P=U.groups;for(let z=0,G=P.length;z<G;z++){let j=P[z],ht=F[j.materialIndex];if(ht&&ht.visible){let ut=M(E,ht,x,T);E.onBeforeShadow(r,E,C,D,U,ut,j),r.renderBufferDirect(D,null,U,ut,E,j),E.onAfterShadow(r,E,C,D,U,ut,j)}}}else if(F.visible){let P=M(E,F,x,T);E.onBeforeShadow(r,E,C,D,U,P,null),r.renderBufferDirect(D,null,U,P,E,null),E.onAfterShadow(r,E,C,D,U,P,null)}}let N=E.children;for(let U=0,F=N.length;U<F;U++)b(N[U],C,D,x,T)}function S(E){E.target.removeEventListener("dispose",S);for(let C in c){let D=c[C],x=E.target.uuid;x in D&&(D[x].dispose(),delete D[x])}}this.render=function(E,C,D){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===wo&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Js);let x=r.getRenderTarget(),T=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),U=r.state;U.setBlending(qn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=m!==this.type;F&&C.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=E.length;P<z;P++){let G=E[P],j=G.shadow;if(j===void 0){Dt("WebGLShadowMap:",G,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);let ht=j.getFrameExtents();i.multiply(ht),s.copy(j.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ht.x),i.x=s.x*ht.x,j.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ht.y),i.y=s.y*ht.y,j.mapSize.y=s.y));let ut=r.state.buffers.depth.getReversed();if(j.camera._reversedDepth=ut,j.map===null||F===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Kr){if(G.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new un(i.x,i.y,{format:is,type:Yn,minFilter:je,magFilter:je,generateMipmaps:!1}),j.map.texture.name=G.name+".shadowMap",j.map.depthTexture=new Ii(i.x,i.y,bn),j.map.depthTexture.name=G.name+".shadowMapDepth",j.map.depthTexture.format=Fi,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=xn,j.map.depthTexture.magFilter=xn}else G.isPointLight?(j.map=new Xo(i.x),j.map.depthTexture=new ja(i.x,mi)):(j.map=new un(i.x,i.y),j.map.depthTexture=new Ii(i.x,i.y,mi)),j.map.depthTexture.name=G.name+".shadowMap",j.map.depthTexture.format=Fi,this.type===Js?(j.map.depthTexture.compareFunction=ut?Go:ko,j.map.depthTexture.minFilter=je,j.map.depthTexture.magFilter=je):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=xn,j.map.depthTexture.magFilter=xn);j.camera.updateProjectionMatrix()}let tt=j.map.isWebGLCubeRenderTarget?6:1;for(let H=0;H<tt;H++){if(j.map.isWebGLCubeRenderTarget)r.setRenderTarget(j.map,H),r.clear();else{H===0&&(r.setRenderTarget(j.map),r.clear());let Y=j.getViewport(H);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),U.viewport(a)}if(G.isPointLight){let Y=j.camera,q=j.matrix,et=G.distance||Y.far;et!==Y.far&&(Y.far=et,Y.updateProjectionMatrix()),ra.setFromMatrixPosition(G.matrixWorld),Y.position.copy(ra),ch.copy(Y.position),ch.add(Kf[H]),Y.up.copy($f[H]),Y.lookAt(ch),Y.updateMatrixWorld(),q.makeTranslation(-ra.x,-ra.y,-ra.z),kd.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),j._frustum.setFromProjectionMatrix(kd,Y.coordinateSystem,Y.reversedDepth)}else j.updateMatrices(G);n=j.getFrustum(),b(C,D,j.camera,G,this.type)}j.isPointLightShadow!==!0&&this.type===Kr&&_(j,D),j.needsUpdate=!1}m=this.type,v.needsUpdate=!1,r.setRenderTarget(x,T,N)}}function tm(r,t){let e=new function(){let y=!1,w=new pe,k=null,O=new pe(0,0,0,0);return{setMask:function($){k===$||y||(r.colorMask($,$,$,$),k=$)},setLocked:function($){y=$},setClear:function($,Q,J,lt,K){K===!0&&($*=lt,Q*=lt,J*=lt),w.set($,Q,J,lt),O.equals(w)===!1&&(r.clearColor($,Q,J,lt),O.copy(w))},reset:function(){y=!1,k=null,O.set(-1,0,0,0)}}},n=new function(){let y=!1,w=!1,k=null,O=null,$=null;return{setReversed:function(Q){if(w!==Q){let J=t.get("EXT_clip_control");Q?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),w=Q;let lt=$;$=null,this.setClear(lt)}},getReversed:function(){return w},setTest:function(Q){Q?et(r.DEPTH_TEST):st(r.DEPTH_TEST)},setMask:function(Q){k===Q||y||(r.depthMask(Q),k=Q)},setFunc:function(Q){if(w&&(Q=dd[Q]),O!==Q){switch(Q){case tc:r.depthFunc(r.NEVER);break;case ec:r.depthFunc(r.ALWAYS);break;case nc:r.depthFunc(r.LESS);break;case Ao:r.depthFunc(r.LEQUAL);break;case ic:r.depthFunc(r.EQUAL);break;case rc:r.depthFunc(r.GEQUAL);break;case sc:r.depthFunc(r.GREATER);break;case ac:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}O=Q}},setLocked:function(Q){y=Q},setClear:function(Q){$!==Q&&($=Q,w&&(Q=1-Q),r.clearDepth(Q))},reset:function(){y=!1,k=null,O=null,$=null,w=!1}}},i=new function(){let y=!1,w=null,k=null,O=null,$=null,Q=null,J=null,lt=null,K=null;return{setTest:function(nt){y||(nt?et(r.STENCIL_TEST):st(r.STENCIL_TEST))},setMask:function(nt){w===nt||y||(r.stencilMask(nt),w=nt)},setFunc:function(nt,rt,pt){k===nt&&O===rt&&$===pt||(r.stencilFunc(nt,rt,pt),k=nt,O=rt,$=pt)},setOp:function(nt,rt,pt){Q===nt&&J===rt&&lt===pt||(r.stencilOp(nt,rt,pt),Q=nt,J=rt,lt=pt)},setLocked:function(nt){y=nt},setClear:function(nt){K!==nt&&(r.clearStencil(nt),K=nt)},reset:function(){y=!1,w=null,k=null,O=null,$=null,Q=null,J=null,lt=null,K=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,p=!1,d=null,g=null,f=null,v=null,m=null,_=null,M=null,b=new Pt(0,0,0),S=0,E=!1,C=null,D=null,x=null,T=null,N=null,U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,P=0,z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=P>=1):z.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=P>=2);let G=null,j={},ht=r.getParameter(r.SCISSOR_BOX),ut=r.getParameter(r.VIEWPORT),tt=new pe().fromArray(ht),H=new pe().fromArray(ut);function Y(y,w,k,O){let $=new Uint8Array(4),Q=r.createTexture();r.bindTexture(y,Q),r.texParameteri(y,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(y,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let J=0;J<k;J++)y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?r.texImage3D(w,0,r.RGBA,1,1,O,0,r.RGBA,r.UNSIGNED_BYTE,$):r.texImage2D(w+J,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,$);return Q}let q={};function et(y){o[y]!==!0&&(r.enable(y),o[y]=!0)}function st(y){o[y]!==!1&&(r.disable(y),o[y]=!1)}q[r.TEXTURE_2D]=Y(r.TEXTURE_2D,r.TEXTURE_2D,1),q[r.TEXTURE_CUBE_MAP]=Y(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[r.TEXTURE_2D_ARRAY]=Y(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),q[r.TEXTURE_3D]=Y(r.TEXTURE_3D,r.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),i.setClear(0),et(r.DEPTH_TEST),n.setFunc(Ao),A(!1),W(Jl),et(r.CULL_FACE),R(qn);let dt={[Qr]:r.FUNC_ADD,[Pu]:r.FUNC_SUBTRACT,[Iu]:r.FUNC_REVERSE_SUBTRACT};dt[Du]=r.MIN,dt[Lu]=r.MAX;let St={[Nu]:r.ZERO,[Uu]:r.ONE,[Fu]:r.SRC_COLOR,[Bu]:r.SRC_ALPHA,[Wu]:r.SRC_ALPHA_SATURATE,[Vu]:r.DST_COLOR,[ku]:r.DST_ALPHA,[Ou]:r.ONE_MINUS_SRC_COLOR,[zu]:r.ONE_MINUS_SRC_ALPHA,[Hu]:r.ONE_MINUS_DST_COLOR,[Gu]:r.ONE_MINUS_DST_ALPHA,[Xu]:r.CONSTANT_COLOR,[ju]:r.ONE_MINUS_CONSTANT_COLOR,[qu]:r.CONSTANT_ALPHA,[Yu]:r.ONE_MINUS_CONSTANT_ALPHA};function R(y,w,k,O,$,Q,J,lt,K,nt){if(y!==qn){if(p===!1&&(et(r.BLEND),p=!0),y===Ru)$=$||w,Q=Q||k,J=J||O,w===g&&$===m||(r.blendEquationSeparate(dt[w],dt[$]),g=w,m=$),k===f&&O===v&&Q===_&&J===M||(r.blendFuncSeparate(St[k],St[O],St[Q],St[J]),f=k,v=O,_=Q,M=J),lt.equals(b)!==!1&&K===S||(r.blendColor(lt.r,lt.g,lt.b,K),b.copy(lt),S=K),d=y,E=!1;else if(y!==d||nt!==E){if(g===Qr&&m===Qr||(r.blendEquation(r.FUNC_ADD),g=Qr,m=Qr),nt)switch(y){case Ks:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Kl:r.blendFunc(r.ONE,r.ONE);break;case $l:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ql:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:It("WebGLState: Invalid blending: ",y)}else switch(y){case Ks:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Kl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case $l:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",y)}f=null,v=null,_=null,M=null,b.set(0,0,0),S=0,d=y,E=nt}}else p===!0&&(st(r.BLEND),p=!1)}function A(y){C!==y&&(y?r.frontFace(r.CW):r.frontFace(r.CCW),C=y)}function W(y){y!==Au?(et(r.CULL_FACE),y!==D&&(y===Jl?r.cullFace(r.BACK):y===Cu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):st(r.CULL_FACE),D=y}function V(y,w,k){y?(et(r.POLYGON_OFFSET_FILL),T===w&&N===k||(T=w,N=k,n.getReversed()&&(w=-w),r.polygonOffset(w,k))):st(r.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:i},enable:et,disable:st,bindFramebuffer:function(y,w){return l[y]!==w&&(r.bindFramebuffer(y,w),l[y]=w,y===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=w),y===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=w),!0)},drawBuffers:function(y,w){let k=h,O=!1;if(y){k=c.get(w),k===void 0&&(k=[],c.set(w,k));let $=y.textures;if(k.length!==$.length||k[0]!==r.COLOR_ATTACHMENT0){for(let Q=0,J=$.length;Q<J;Q++)k[Q]=r.COLOR_ATTACHMENT0+Q;k.length=$.length,O=!0}}else k[0]!==r.BACK&&(k[0]=r.BACK,O=!0);O&&r.drawBuffers(k)},useProgram:function(y){return u!==y&&(r.useProgram(y),u=y,!0)},setBlending:R,setMaterial:function(y,w){y.side===Pe?st(r.CULL_FACE):et(r.CULL_FACE);let k=y.side===qe;w&&(k=!k),A(k),y.blending===Ks&&y.transparent===!1?R(qn):R(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),n.setFunc(y.depthFunc),n.setTest(y.depthTest),n.setMask(y.depthWrite),e.setMask(y.colorWrite);let O=y.stencilWrite;i.setTest(O),O&&(i.setMask(y.stencilWriteMask),i.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),i.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),V(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?et(r.SAMPLE_ALPHA_TO_COVERAGE):st(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:A,setCullFace:W,setLineWidth:function(y){y!==x&&(F&&r.lineWidth(y),x=y)},setPolygonOffset:V,setScissorTest:function(y){y?et(r.SCISSOR_TEST):st(r.SCISSOR_TEST)},activeTexture:function(y){y===void 0&&(y=r.TEXTURE0+U-1),G!==y&&(r.activeTexture(y),G=y)},bindTexture:function(y,w,k){k===void 0&&(k=G===null?r.TEXTURE0+U-1:G);let O=j[k];O===void 0&&(O={type:void 0,texture:void 0},j[k]=O),O.type===y&&O.texture===w||(G!==k&&(r.activeTexture(k),G=k),r.bindTexture(y,w||q[y]),O.type=y,O.texture=w)},unbindTexture:function(){let y=j[G];y!==void 0&&y.type!==void 0&&(r.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(y){It("WebGLState:",y)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(y){It("WebGLState:",y)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(y){It("WebGLState:",y)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(y){It("WebGLState:",y)}},updateUBOMapping:function(y,w){let k=a.get(w);k===void 0&&(k=new WeakMap,a.set(w,k));let O=k.get(y);O===void 0&&(O=r.getUniformBlockIndex(w,y.name),k.set(y,O))},uniformBlockBinding:function(y,w){let k=a.get(w).get(y);s.get(w)!==k&&(r.uniformBlockBinding(w,k,y.__bindingPointIndex),s.set(w,k))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(y){It("WebGLState:",y)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(y){It("WebGLState:",y)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(y){It("WebGLState:",y)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(y){It("WebGLState:",y)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(y){It("WebGLState:",y)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(y){It("WebGLState:",y)}},scissor:function(y){tt.equals(y)===!1&&(r.scissor(y.x,y.y,y.z,y.w),tt.copy(y))},viewport:function(y){H.equals(y)===!1&&(r.viewport(y.x,y.y,y.z,y.w),H.copy(y))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},G=null,j={},l={},c=new WeakMap,h=[],u=null,p=!1,d=null,g=null,f=null,v=null,m=null,_=null,M=null,b=new Pt(0,0,0),S=0,E=!1,C=null,D=null,x=null,T=null,N=null,tt.set(0,0,r.canvas.width,r.canvas.height),H.set(0,0,r.canvas.width,r.canvas.height),e.reset(),n.reset(),i.reset()}}}function em(r,t,e,n,i,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,A){return d?new OffscreenCanvas(R,A):Ts("canvas")}function f(R,A,W){let V=1,y=St(R);if((y.width>W||y.height>W)&&(V=W/Math.max(y.width,y.height)),V<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let w=Math.floor(V*y.width),k=Math.floor(V*y.height);u===void 0&&(u=g(w,k));let O=A?g(w,k):u;return O.width=w,O.height=k,O.getContext("2d").drawImage(R,0,0,w,k),Dt("WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+w+"x"+k+")."),O}return"data"in R&&Dt("WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),R}return R}function v(R){return R.generateMipmaps}function m(R){r.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(R,A,W,V,y=!1){if(R!==null){if(r[R]!==void 0)return r[R];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let w=A;if(A===r.RED&&(W===r.FLOAT&&(w=r.R32F),W===r.HALF_FLOAT&&(w=r.R16F),W===r.UNSIGNED_BYTE&&(w=r.R8)),A===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(w=r.R8UI),W===r.UNSIGNED_SHORT&&(w=r.R16UI),W===r.UNSIGNED_INT&&(w=r.R32UI),W===r.BYTE&&(w=r.R8I),W===r.SHORT&&(w=r.R16I),W===r.INT&&(w=r.R32I)),A===r.RG&&(W===r.FLOAT&&(w=r.RG32F),W===r.HALF_FLOAT&&(w=r.RG16F),W===r.UNSIGNED_BYTE&&(w=r.RG8)),A===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(w=r.RG8UI),W===r.UNSIGNED_SHORT&&(w=r.RG16UI),W===r.UNSIGNED_INT&&(w=r.RG32UI),W===r.BYTE&&(w=r.RG8I),W===r.SHORT&&(w=r.RG16I),W===r.INT&&(w=r.RG32I)),A===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(w=r.RGB8UI),W===r.UNSIGNED_SHORT&&(w=r.RGB16UI),W===r.UNSIGNED_INT&&(w=r.RGB32UI),W===r.BYTE&&(w=r.RGB8I),W===r.SHORT&&(w=r.RGB16I),W===r.INT&&(w=r.RGB32I)),A===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(w=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(w=r.RGBA16UI),W===r.UNSIGNED_INT&&(w=r.RGBA32UI),W===r.BYTE&&(w=r.RGBA8I),W===r.SHORT&&(w=r.RGBA16I),W===r.INT&&(w=r.RGBA32I)),A===r.RGB&&(W===r.UNSIGNED_INT_5_9_9_9_REV&&(w=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(w=r.R11F_G11F_B10F)),A===r.RGBA){let k=y?Es:ie.getTransfer(V);W===r.FLOAT&&(w=r.RGBA32F),W===r.HALF_FLOAT&&(w=r.RGBA16F),W===r.UNSIGNED_BYTE&&(w=k===se?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(w=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(w=r.RGB5_A1)}return w!==r.R16F&&w!==r.R32F&&w!==r.RG16F&&w!==r.RG32F&&w!==r.RGBA16F&&w!==r.RGBA32F||t.get("EXT_color_buffer_float"),w}function b(R,A){let W;return R?A===null||A===mi||A===ns?W=r.DEPTH24_STENCIL8:A===bn?W=r.DEPTH32F_STENCIL8:A===es&&(W=r.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===mi||A===ns?W=r.DEPTH_COMPONENT24:A===bn?W=r.DEPTH_COMPONENT32F:A===es&&(W=r.DEPTH_COMPONENT16),W}function S(R,A){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==xn&&R.minFilter!==je?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function E(R){let A=R.target;A.removeEventListener("dispose",E),(function(W){let V=n.get(W);if(V.__webglInit===void 0)return;let y=W.source,w=p.get(y);if(w){let k=w[V.__cacheKey];k.usedTimes--,k.usedTimes===0&&D(W),Object.keys(w).length===0&&p.delete(y)}n.remove(W)})(A),A.isVideoTexture&&h.delete(A)}function C(R){let A=R.target;A.removeEventListener("dispose",C),(function(W){let V=n.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),n.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(V.__webglFramebuffer[w]))for(let k=0;k<V.__webglFramebuffer[w].length;k++)r.deleteFramebuffer(V.__webglFramebuffer[w][k]);else r.deleteFramebuffer(V.__webglFramebuffer[w]);V.__webglDepthbuffer&&r.deleteRenderbuffer(V.__webglDepthbuffer[w])}else{if(Array.isArray(V.__webglFramebuffer))for(let w=0;w<V.__webglFramebuffer.length;w++)r.deleteFramebuffer(V.__webglFramebuffer[w]);else r.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&r.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&r.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let w=0;w<V.__webglColorRenderbuffer.length;w++)V.__webglColorRenderbuffer[w]&&r.deleteRenderbuffer(V.__webglColorRenderbuffer[w]);V.__webglDepthRenderbuffer&&r.deleteRenderbuffer(V.__webglDepthRenderbuffer)}let y=W.textures;for(let w=0,k=y.length;w<k;w++){let O=n.get(y[w]);O.__webglTexture&&(r.deleteTexture(O.__webglTexture),a.memory.textures--),n.remove(y[w])}n.remove(W)})(A)}function D(R){let A=n.get(R);r.deleteTexture(A.__webglTexture);let W=R.source;delete p.get(W)[A.__cacheKey],a.memory.textures--}let x=0;function T(R,A){let W=n.get(R);if(R.isVideoTexture&&(function(V){let y=a.render.frame;h.get(V)!==y&&(h.set(V,y),V.update())})(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let V=R.image;if(V===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else{if(V.complete!==!1)return void j(W,R,A);Dt("WebGLRenderer: Texture marked for update but image is incomplete")}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+A)}let N={[Ci]:r.REPEAT,[Ri]:r.CLAMP_TO_EDGE,[ka]:r.MIRRORED_REPEAT},U={[xn]:r.NEAREST,[$u]:r.NEAREST_MIPMAP_NEAREST,[ta]:r.NEAREST_MIPMAP_LINEAR,[je]:r.LINEAR,[Po]:r.LINEAR_MIPMAP_NEAREST,[ir]:r.LINEAR_MIPMAP_LINEAR},F={[id]:r.NEVER,[ld]:r.ALWAYS,[rd]:r.LESS,[ko]:r.LEQUAL,[sd]:r.EQUAL,[Go]:r.GEQUAL,[ad]:r.GREATER,[od]:r.NOTEQUAL};function P(R,A){if(A.type!==bn||t.has("OES_texture_float_linear")!==!1||A.magFilter!==je&&A.magFilter!==Po&&A.magFilter!==ta&&A.magFilter!==ir&&A.minFilter!==je&&A.minFilter!==Po&&A.minFilter!==ta&&A.minFilter!==ir||Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,N[A.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,N[A.wrapT]),R!==r.TEXTURE_3D&&R!==r.TEXTURE_2D_ARRAY||r.texParameteri(R,r.TEXTURE_WRAP_R,N[A.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,U[A.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,U[A.minFilter]),A.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,F[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===xn||A.minFilter!==ta&&A.minFilter!==ir||A.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function z(R,A){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",E));let V=A.source,y=p.get(V);y===void 0&&(y={},p.set(V,y));let w=(function(k){let O=[];return O.push(k.wrapS),O.push(k.wrapT),O.push(k.wrapR||0),O.push(k.magFilter),O.push(k.minFilter),O.push(k.anisotropy),O.push(k.internalFormat),O.push(k.format),O.push(k.type),O.push(k.generateMipmaps),O.push(k.premultiplyAlpha),O.push(k.flipY),O.push(k.unpackAlignment),O.push(k.colorSpace),O.join()})(A);if(w!==R.__cacheKey){y[w]===void 0&&(y[w]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,W=!0),y[w].usedTimes++;let k=y[R.__cacheKey];k!==void 0&&(y[R.__cacheKey].usedTimes--,k.usedTimes===0&&D(A)),R.__cacheKey=w,R.__webglTexture=y[w].texture}return W}function G(R,A,W){return Math.floor(Math.floor(R/W)/A)}function j(R,A,W){let V=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(V=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(V=r.TEXTURE_3D);let y=z(R,A),w=A.source;e.bindTexture(V,R.__webglTexture,r.TEXTURE0+W);let k=n.get(w);if(w.version!==k.__version||y===!0){e.activeTexture(r.TEXTURE0+W);let O=ie.getPrimaries(ie.workingColorSpace),$=A.colorSpace===Fn?null:ie.getPrimaries(A.colorSpace),Q=A.colorSpace===Fn||O===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let J=f(A.image,!1,i.maxTextureSize);J=dt(A,J);let lt=s.convert(A.format,A.colorSpace),K=s.convert(A.type),nt,rt=M(A.internalFormat,lt,K,A.colorSpace,A.isVideoTexture);P(V,A);let pt=A.mipmaps,At=A.isVideoTexture!==!0,Ut=k.__version===void 0||y===!0,zt=w.dataReady,jt=S(A,J);if(A.isDepthTexture)rt=b(A.format===rr,A.type),Ut&&(At?e.texStorage2D(r.TEXTURE_2D,1,rt,J.width,J.height):e.texImage2D(r.TEXTURE_2D,0,rt,J.width,J.height,0,lt,K,null));else if(A.isDataTexture)if(pt.length>0){At&&Ut&&e.texStorage2D(r.TEXTURE_2D,jt,rt,pt[0].width,pt[0].height);for(let bt=0,Ht=pt.length;bt<Ht;bt++)nt=pt[bt],At?zt&&e.texSubImage2D(r.TEXTURE_2D,bt,0,0,nt.width,nt.height,lt,K,nt.data):e.texImage2D(r.TEXTURE_2D,bt,rt,nt.width,nt.height,0,lt,K,nt.data);A.generateMipmaps=!1}else At?(Ut&&e.texStorage2D(r.TEXTURE_2D,jt,rt,J.width,J.height),zt&&(function(bt,Ht,ae,Ne){let xt=bt.updateRanges;if(xt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,Ht.width,Ht.height,ae,Ne,Ht.data);else{xt.sort((Ke,ue)=>Ke.start-ue.start);let qt=0;for(let Ke=1;Ke<xt.length;Ke++){let ue=xt[qt],Se=xt[Ke],ii=ue.start+ue.count,X=G(Se.start,Ht.width,4),ki=G(ue.start,Ht.width,4);Se.start<=ii+1&&X===ki&&G(Se.start+Se.count-1,Ht.width,4)===X?ue.count=Math.max(ue.count,Se.start+Se.count-ue.start):(++qt,xt[qt]=Se)}xt.length=qt+1;let Zt=r.getParameter(r.UNPACK_ROW_LENGTH),pr=r.getParameter(r.UNPACK_SKIP_PIXELS),zi=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,Ht.width);for(let Ke=0,ue=xt.length;Ke<ue;Ke++){let Se=xt[Ke],ii=Math.floor(Se.start/4),X=Math.ceil(Se.count/4),ki=ii%Ht.width,hs=Math.floor(ii/Ht.width),be=X;r.pixelStorei(r.UNPACK_SKIP_PIXELS,ki),r.pixelStorei(r.UNPACK_SKIP_ROWS,hs),e.texSubImage2D(r.TEXTURE_2D,0,ki,hs,be,1,ae,Ne,Ht.data)}bt.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Zt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,pr),r.pixelStorei(r.UNPACK_SKIP_ROWS,zi)}})(A,J,lt,K)):e.texImage2D(r.TEXTURE_2D,0,rt,J.width,J.height,0,lt,K,J.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){At&&Ut&&e.texStorage3D(r.TEXTURE_2D_ARRAY,jt,rt,pt[0].width,pt[0].height,J.depth);for(let bt=0,Ht=pt.length;bt<Ht;bt++)if(nt=pt[bt],A.format!==Un)if(lt!==null)if(At){if(zt)if(A.layerUpdates.size>0){let ae=ih(nt.width,nt.height,A.format,A.type);for(let Ne of A.layerUpdates){let xt=nt.data.subarray(Ne*ae/nt.data.BYTES_PER_ELEMENT,(Ne+1)*ae/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,bt,0,0,Ne,nt.width,nt.height,1,lt,xt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,bt,0,0,0,nt.width,nt.height,J.depth,lt,nt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,bt,rt,nt.width,nt.height,J.depth,0,nt.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?zt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,bt,0,0,0,nt.width,nt.height,J.depth,lt,K,nt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,bt,rt,nt.width,nt.height,J.depth,0,lt,K,nt.data)}else{At&&Ut&&e.texStorage2D(r.TEXTURE_2D,jt,rt,pt[0].width,pt[0].height);for(let bt=0,Ht=pt.length;bt<Ht;bt++)nt=pt[bt],A.format!==Un?lt!==null?At?zt&&e.compressedTexSubImage2D(r.TEXTURE_2D,bt,0,0,nt.width,nt.height,lt,nt.data):e.compressedTexImage2D(r.TEXTURE_2D,bt,rt,nt.width,nt.height,0,nt.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?zt&&e.texSubImage2D(r.TEXTURE_2D,bt,0,0,nt.width,nt.height,lt,K,nt.data):e.texImage2D(r.TEXTURE_2D,bt,rt,nt.width,nt.height,0,lt,K,nt.data)}else if(A.isDataArrayTexture)if(At){if(Ut&&e.texStorage3D(r.TEXTURE_2D_ARRAY,jt,rt,J.width,J.height,J.depth),zt)if(A.layerUpdates.size>0){let bt=ih(J.width,J.height,A.format,A.type);for(let Ht of A.layerUpdates){let ae=J.data.subarray(Ht*bt/J.data.BYTES_PER_ELEMENT,(Ht+1)*bt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ht,J.width,J.height,1,lt,K,ae)}A.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,K,J.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,rt,J.width,J.height,J.depth,0,lt,K,J.data);else if(A.isData3DTexture)At?(Ut&&e.texStorage3D(r.TEXTURE_3D,jt,rt,J.width,J.height,J.depth),zt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,K,J.data)):e.texImage3D(r.TEXTURE_3D,0,rt,J.width,J.height,J.depth,0,lt,K,J.data);else if(A.isFramebufferTexture){if(Ut)if(At)e.texStorage2D(r.TEXTURE_2D,jt,rt,J.width,J.height);else{let bt=J.width,Ht=J.height;for(let ae=0;ae<jt;ae++)e.texImage2D(r.TEXTURE_2D,ae,rt,bt,Ht,0,lt,K,null),bt>>=1,Ht>>=1}}else if(pt.length>0){if(At&&Ut){let bt=St(pt[0]);e.texStorage2D(r.TEXTURE_2D,jt,rt,bt.width,bt.height)}for(let bt=0,Ht=pt.length;bt<Ht;bt++)nt=pt[bt],At?zt&&e.texSubImage2D(r.TEXTURE_2D,bt,0,0,lt,K,nt):e.texImage2D(r.TEXTURE_2D,bt,rt,lt,K,nt);A.generateMipmaps=!1}else if(At){if(Ut){let bt=St(J);e.texStorage2D(r.TEXTURE_2D,jt,rt,bt.width,bt.height)}zt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,lt,K,J)}else e.texImage2D(r.TEXTURE_2D,0,rt,lt,K,J);v(A)&&m(V),k.__version=w.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function ht(R,A,W,V,y,w){let k=s.convert(W.format,W.colorSpace),O=s.convert(W.type),$=M(W.internalFormat,k,O,W.colorSpace),Q=n.get(A),J=n.get(W);if(J.__renderTarget=A,!Q.__hasExternalTextures){let lt=Math.max(1,A.width>>w),K=Math.max(1,A.height>>w);y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?e.texImage3D(y,w,$,lt,K,A.depth,0,k,O,null):e.texImage2D(y,w,$,lt,K,0,k,O,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),st(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,V,y,J.__webglTexture,0,et(A)):(y===r.TEXTURE_2D||y>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&y<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,V,y,J.__webglTexture,w),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ut(R,A,W){if(r.bindRenderbuffer(r.RENDERBUFFER,R),A.depthBuffer){let V=A.depthTexture,y=V&&V.isDepthTexture?V.type:null,w=b(A.stencilBuffer,y),k=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;st(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,et(A),w,A.width,A.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,et(A),w,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,w,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,k,r.RENDERBUFFER,R)}else{let V=A.textures;for(let y=0;y<V.length;y++){let w=V[y],k=s.convert(w.format,w.colorSpace),O=s.convert(w.type),$=M(w.internalFormat,k,O,w.colorSpace);st(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,et(A),$,A.width,A.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,et(A),$,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,$,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function tt(R,A,W){let V=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,R),!A.depthTexture||!A.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let y=n.get(A.depthTexture);if(y.__renderTarget=A,y.__webglTexture&&A.depthTexture.image.width===A.width&&A.depthTexture.image.height===A.height||(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),V){if(y.__webglInit===void 0&&(y.__webglInit=!0,A.depthTexture.addEventListener("dispose",E)),y.__webglTexture===void 0){y.__webglTexture=r.createTexture(),e.bindTexture(r.TEXTURE_CUBE_MAP,y.__webglTexture),P(r.TEXTURE_CUBE_MAP,A.depthTexture);let Q=s.convert(A.depthTexture.format),J=s.convert(A.depthTexture.type),lt;A.depthTexture.format===Fi?lt=r.DEPTH_COMPONENT24:A.depthTexture.format===rr&&(lt=r.DEPTH24_STENCIL8);for(let K=0;K<6;K++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,lt,A.width,A.height,0,Q,J,null)}}else T(A.depthTexture,0);let w=y.__webglTexture,k=et(A),O=V?r.TEXTURE_CUBE_MAP_POSITIVE_X+W:r.TEXTURE_2D,$=A.depthTexture.format===rr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(A.depthTexture.format===Fi)st(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,O,w,0,k):r.framebufferTexture2D(r.FRAMEBUFFER,$,O,w,0);else{if(A.depthTexture.format!==rr)throw new Error("Unknown depthTexture format");st(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,O,w,0,k):r.framebufferTexture2D(r.FRAMEBUFFER,$,O,w,0)}}function H(R){let A=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let V=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),V){let y=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,V.removeEventListener("dispose",y)};V.addEventListener("dispose",y),A.__depthDisposeCallback=y}A.__boundDepthTexture=V}if(R.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let V=0;V<6;V++)tt(A.__webglFramebuffer[V],R,V);else{let V=R.texture.mipmaps;V&&V.length>0?tt(A.__webglFramebuffer[0],R,0):tt(A.__webglFramebuffer,R,0)}else if(W){A.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[V]),A.__webglDepthbuffer[V]===void 0)A.__webglDepthbuffer[V]=r.createRenderbuffer(),ut(A.__webglDepthbuffer[V],R,!1);else{let y=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,w=A.__webglDepthbuffer[V];r.bindRenderbuffer(r.RENDERBUFFER,w),r.framebufferRenderbuffer(r.FRAMEBUFFER,y,r.RENDERBUFFER,w)}}else{let V=R.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),ut(A.__webglDepthbuffer,R,!1);else{let y=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,w=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,w),r.framebufferRenderbuffer(r.FRAMEBUFFER,y,r.RENDERBUFFER,w)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}let Y=[],q=[];function et(R){return Math.min(i.maxSamples,R.samples)}function st(R){let A=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function dt(R,A){let W=R.colorSpace,V=R.format,y=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Zi&&W!==Fn&&(ie.getTransfer(W)===se?V===Un&&y===fn||Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",W)),A}function St(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=function(){let R=x;return R>=i.maxTextures&&Dt("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),x+=1,R},this.resetTextureUnits=function(){x=0},this.setTexture2D=T,this.setTexture2DArray=function(R,A){let W=n.get(R);R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version?j(W,R,A):(R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null),e.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+A))},this.setTexture3D=function(R,A){let W=n.get(R);R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version?j(W,R,A):e.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+A)},this.setTextureCube=function(R,A){let W=n.get(R);R.isCubeDepthTexture!==!0&&R.version>0&&W.__version!==R.version?(function(V,y,w){if(y.image.length!==6)return;let k=z(V,y),O=y.source;e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+w);let $=n.get(O);if(O.version!==$.__version||k===!0){e.activeTexture(r.TEXTURE0+w);let Q=ie.getPrimaries(ie.workingColorSpace),J=y.colorSpace===Fn?null:ie.getPrimaries(y.colorSpace),lt=y.colorSpace===Fn||Q===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let K=y.isCompressedTexture||y.image[0].isCompressedTexture,nt=y.image[0]&&y.image[0].isDataTexture,rt=[];for(let xt=0;xt<6;xt++)rt[xt]=K||nt?nt?y.image[xt].image:y.image[xt]:f(y.image[xt],!0,i.maxCubemapSize),rt[xt]=dt(y,rt[xt]);let pt=rt[0],At=s.convert(y.format,y.colorSpace),Ut=s.convert(y.type),zt=M(y.internalFormat,At,Ut,y.colorSpace),jt=y.isVideoTexture!==!0,bt=$.__version===void 0||k===!0,Ht=O.dataReady,ae,Ne=S(y,pt);if(P(r.TEXTURE_CUBE_MAP,y),K){jt&&bt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Ne,zt,pt.width,pt.height);for(let xt=0;xt<6;xt++){ae=rt[xt].mipmaps;for(let qt=0;qt<ae.length;qt++){let Zt=ae[qt];y.format!==Un?At!==null?jt?Ht&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,0,0,Zt.width,Zt.height,At,Zt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,zt,Zt.width,Zt.height,0,Zt.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?Ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,0,0,Zt.width,Zt.height,At,Ut,Zt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,zt,Zt.width,Zt.height,0,At,Ut,Zt.data)}}}else{if(ae=y.mipmaps,jt&&bt){ae.length>0&&Ne++;let xt=St(rt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Ne,zt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(nt){jt?Ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,rt[xt].width,rt[xt].height,At,Ut,rt[xt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,zt,rt[xt].width,rt[xt].height,0,At,Ut,rt[xt].data);for(let qt=0;qt<ae.length;qt++){let Zt=ae[qt].image[xt].image;jt?Ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,0,0,Zt.width,Zt.height,At,Ut,Zt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,zt,Zt.width,Zt.height,0,At,Ut,Zt.data)}}else{jt?Ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,At,Ut,rt[xt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,zt,At,Ut,rt[xt]);for(let qt=0;qt<ae.length;qt++){let Zt=ae[qt];jt?Ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,0,0,At,Ut,Zt.image[xt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,zt,At,Ut,Zt.image[xt])}}}v(y)&&m(r.TEXTURE_CUBE_MAP),$.__version=O.version,y.onUpdate&&y.onUpdate(y)}V.__version=y.version})(W,R,A):e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+A)},this.rebindTextures=function(R,A,W){let V=n.get(R);A!==void 0&&ht(V.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&H(R)},this.setupRenderTarget=function(R){let A=R.texture,W=n.get(R),V=n.get(A);R.addEventListener("dispose",C);let y=R.textures,w=R.isWebGLCubeRenderTarget===!0,k=y.length>1;if(k||(V.__webglTexture===void 0&&(V.__webglTexture=r.createTexture()),V.__version=A.version,a.memory.textures++),w){W.__webglFramebuffer=[];for(let O=0;O<6;O++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[O]=[];for(let $=0;$<A.mipmaps.length;$++)W.__webglFramebuffer[O][$]=r.createFramebuffer()}else W.__webglFramebuffer[O]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let O=0;O<A.mipmaps.length;O++)W.__webglFramebuffer[O]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(k)for(let O=0,$=y.length;O<$;O++){let Q=n.get(y[O]);Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&st(R)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let O=0;O<y.length;O++){let $=y[O];W.__webglColorRenderbuffer[O]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[O]);let Q=s.convert($.format,$.colorSpace),J=s.convert($.type),lt=M($.internalFormat,Q,J,$.colorSpace,R.isXRRenderTarget===!0),K=et(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,K,lt,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+O,r.RENDERBUFFER,W.__webglColorRenderbuffer[O])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),ut(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(w){e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture),P(r.TEXTURE_CUBE_MAP,A);for(let O=0;O<6;O++)if(A.mipmaps&&A.mipmaps.length>0)for(let $=0;$<A.mipmaps.length;$++)ht(W.__webglFramebuffer[O][$],R,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+O,$);else ht(W.__webglFramebuffer[O],R,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);v(A)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(k){for(let O=0,$=y.length;O<$;O++){let Q=y[O],J=n.get(Q),lt=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(lt,J.__webglTexture),P(lt,Q),ht(W.__webglFramebuffer,R,Q,r.COLOR_ATTACHMENT0+O,lt,0),v(Q)&&m(lt)}e.unbindTexture()}else{let O=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(O,V.__webglTexture),P(O,A),A.mipmaps&&A.mipmaps.length>0)for(let $=0;$<A.mipmaps.length;$++)ht(W.__webglFramebuffer[$],R,A,r.COLOR_ATTACHMENT0,O,$);else ht(W.__webglFramebuffer,R,A,r.COLOR_ATTACHMENT0,O,0);v(A)&&m(O),e.unbindTexture()}R.depthBuffer&&H(R)},this.updateRenderTargetMipmap=function(R){let A=R.textures;for(let W=0,V=A.length;W<V;W++){let y=A[W];if(v(y)){let w=_(R),k=n.get(y).__webglTexture;e.bindTexture(w,k),m(w),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(st(R)===!1){let A=R.textures,W=R.width,V=R.height,y=r.COLOR_BUFFER_BIT,w=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,k=n.get(R),O=A.length>1;if(O)for(let Q=0;Q<A.length;Q++)e.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer);let $=R.texture.mipmaps;$&&$.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let Q=0;Q<A.length;Q++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(y|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(y|=r.STENCIL_BUFFER_BIT)),O){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);let J=n.get(A[Q]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,J,0)}r.blitFramebuffer(0,0,W,V,0,0,W,V,y,r.NEAREST),l===!0&&(Y.length=0,q.length=0,Y.push(r.COLOR_ATTACHMENT0+Q),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Y.push(w),q.push(w),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,q)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),O)for(let Q=0;Q<A.length;Q++){e.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);let J=n.get(A[Q]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.TEXTURE_2D,J,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let A=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}},this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=st,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function nm(r,t){return{convert:function(e,n=Fn){let i,s=ie.getTransfer(n);if(e===fn)return r.UNSIGNED_BYTE;if(e===Do)return r.UNSIGNED_SHORT_4_4_4_4;if(e===Lo)return r.UNSIGNED_SHORT_5_5_5_1;if(e===gc)return r.UNSIGNED_INT_5_9_9_9_REV;if(e===_c)return r.UNSIGNED_INT_10F_11F_11F_REV;if(e===fc)return r.BYTE;if(e===mc)return r.SHORT;if(e===es)return r.UNSIGNED_SHORT;if(e===Io)return r.INT;if(e===mi)return r.UNSIGNED_INT;if(e===bn)return r.FLOAT;if(e===Yn)return r.HALF_FLOAT;if(e===Qu)return r.ALPHA;if(e===td)return r.RGB;if(e===Un)return r.RGBA;if(e===Fi)return r.DEPTH_COMPONENT;if(e===rr)return r.DEPTH_STENCIL;if(e===No)return r.RED;if(e===Uo)return r.RED_INTEGER;if(e===is)return r.RG;if(e===vc)return r.RG_INTEGER;if(e===yc)return r.RGBA_INTEGER;if(e===Fo||e===Oo||e===Bo||e===zo)if(s===se){if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(e===Fo)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===Oo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Bo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===zo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=t.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(e===Fo)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===Oo)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Bo)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===zo)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===xc||e===Mc||e===Sc||e===bc){if(i=t.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(e===xc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Mc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Sc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===bc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===Ec||e===Tc||e===wc||e===Ac||e===Cc||e===Rc||e===Pc){if(i=t.get("WEBGL_compressed_texture_etc"),i===null)return null;if(e===Ec||e===Tc)return s===se?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(e===wc)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(e===Ac)return i.COMPRESSED_R11_EAC;if(e===Cc)return i.COMPRESSED_SIGNED_R11_EAC;if(e===Rc)return i.COMPRESSED_RG11_EAC;if(e===Pc)return i.COMPRESSED_SIGNED_RG11_EAC}if(e===Ic||e===Dc||e===Lc||e===Nc||e===Uc||e===Fc||e===Oc||e===Bc||e===zc||e===kc||e===Gc||e===Vc||e===Hc||e===Wc){if(i=t.get("WEBGL_compressed_texture_astc"),i===null)return null;if(e===Ic)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Dc)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Lc)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Nc)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Uc)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Fc)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===Oc)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Bc)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===zc)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===kc)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===Gc)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===Vc)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===Hc)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===Wc)return s===se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===Xc||e===jc||e===qc){if(i=t.get("EXT_texture_compression_bptc"),i===null)return null;if(e===Xc)return s===se?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===jc)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===qc)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===Yc||e===Zc||e===Jc||e===Kc){if(i=t.get("EXT_texture_compression_rgtc"),i===null)return null;if(e===Yc)return i.COMPRESSED_RED_RGTC1_EXT;if(e===Zc)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===Jc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===Kc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===ns?r.UNSIGNED_INT_24_8:r[e]!==void 0?r[e]:null}}}var _h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ns(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends Hn{constructor(t,e){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,g=null,f=typeof XRWebGLBinding<"u",v=new _h,m={},_=e.getContextAttributes(),M=null,b=null,S=[],E=[],C=new ot,D=null,x=new Ve;x.viewport=new pe;let T=new Ve;T.viewport=new pe;let N=[x,T],U=new To,F=null,P=null;function z(q){let et=E.indexOf(q.inputSource);if(et===-1)return;let st=S[et];st!==void 0&&(st.update(q.inputSource,q.frame,c||a),st.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",j);for(let q=0;q<S.length;q++){let et=E[q];et!==null&&(E[q]=null,S[q].disconnect(et))}F=null,P=null,v.reset();for(let q in m)delete m[q];t.setRenderTarget(M),d=null,p=null,u=null,i=null,b=null,Y.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}function j(q){for(let et=0;et<q.removed.length;et++){let st=q.removed[et],dt=E.indexOf(st);dt>=0&&(E[dt]=null,S[dt].disconnect(st))}for(let et=0;et<q.added.length;et++){let st=q.added[et],dt=E.indexOf(st);if(dt===-1){for(let R=0;R<S.length;R++){if(R>=E.length){E.push(st),dt=R;break}if(E[R]===null){E[R]=st,dt=R;break}}if(dt===-1)break}let St=S[dt];St&&St.connect(st)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=S[q];return et===void 0&&(et=new Fr,S[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=S[q];return et===void 0&&(et=new Fr,S[q]=et),et.getGripSpace()},this.getHand=function(q){let et=S[q];return et===void 0&&(et=new Fr,S[q]=et),et.getHandSpace()},this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&f&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",G),i.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(C),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,st=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=_.stencil?rr:Fi,st=_.stencil?ns:mi);let St={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(St),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new un(p.textureWidth,p.textureHeight,{format:Un,type:fn,depthTexture:new Ii(p.textureWidth,p.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new un(d.framebufferWidth,d.framebufferHeight,{format:Un,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Y.setContext(i),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let ht=new L,ut=new L;function tt(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let et=q.near,st=q.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(st=v.depthFar)),U.near=T.near=x.near=et,U.far=T.far=x.far=st,F===U.near&&P===U.far||(i.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,P=U.far),U.layers.mask=6|q.layers.mask,x.layers.mask=-5&U.layers.mask,T.layers.mask=-3&U.layers.mask;let dt=q.parent,St=U.cameras;tt(U,dt);for(let R=0;R<St.length;R++)tt(St[R],dt);St.length===2?(function(R,A,W){ht.setFromMatrixPosition(A.matrixWorld),ut.setFromMatrixPosition(W.matrixWorld);let V=ht.distanceTo(ut),y=A.projectionMatrix.elements,w=W.projectionMatrix.elements,k=y[14]/(y[10]-1),O=y[14]/(y[10]+1),$=(y[9]+1)/y[5],Q=(y[9]-1)/y[5],J=(y[8]-1)/y[0],lt=(w[8]+1)/w[0],K=k*J,nt=k*lt,rt=V/(-J+lt),pt=rt*-J;if(A.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(pt),R.translateZ(rt),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),y[10]===-1)R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse);else{let At=k+rt,Ut=O+rt,zt=K-pt,jt=nt+(V-pt),bt=$*O/Ut*At,Ht=Q*O/Ut*At;R.projectionMatrix.makePerspective(zt,jt,bt,Ht,At,Ut),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}})(U,x,T):U.projectionMatrix.copy(x.projectionMatrix),(function(R,A,W){W===null?R.matrix.copy(A.matrixWorld):(R.matrix.copy(W.matrixWorld),R.matrix.invert(),R.matrix.multiply(A.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=2*Lr*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)})(q,U,dt)},this.getCamera=function(){return U},this.getFoveation=function(){if(p!==null||d!==null)return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(U)},this.getCameraTexture=function(q){return m[q]};let H=null,Y=new Gd;Y.setAnimationLoop(function(q,et){if(h=et.getViewerPose(c||a),g=et,h!==null){let st=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let dt=!1;st.length!==U.cameras.length&&(U.cameras.length=0,dt=!0);for(let R=0;R<st.length;R++){let A=st[R],W=null;if(d!==null)W=d.getViewport(A);else{let y=u.getViewSubImage(p,A);W=y.viewport,R===0&&(t.setRenderTargetTextures(b,y.colorTexture,y.depthStencilTexture),t.setRenderTarget(b))}let V=N[R];V===void 0&&(V=new Ve,V.layers.enable(R),V.viewport=new pe,N[R]=V),V.matrix.fromArray(A.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(A.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(W.x,W.y,W.width,W.height),R===0&&(U.matrix.copy(V.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),dt===!0&&U.cameras.push(V)}let St=i.enabledFeatures;if(St&&St.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&f){u=n.getBinding();let R=u.getDepthInformation(st[0]);R&&R.isValid&&R.texture&&v.init(R,i.renderState)}if(St&&St.includes("camera-access")&&f){t.state.unbindTexture(),u=n.getBinding();for(let R=0;R<st.length;R++){let A=st[R].camera;if(A){let W=m[A];W||(W=new Ns,m[A]=W);let V=u.getCameraImage(A);W.sourceTexture=V}}}}for(let st=0;st<S.length;st++){let dt=E[st],St=S[st];dt!==null&&St!==void 0&&St.update(dt,et,c||a)}H&&H(q,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}),this.setAnimationLoop=function(q){H=q},this.dispose=function(){}}},cr=new Mn,im=new Xt;function rm(r,t){function e(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,e(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,e(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,e(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===qe&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,e(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===qe&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,e(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,e(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,cr.copy(l),cr.x*=-1,cr.y*=-1,cr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),i.envMapRotation.value.setFromMatrix4(im.makeRotationFromEuler(cr)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,eh(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial?n(i,s):s.isMeshLambertMaterial?(n(i,s),s.envMap&&(i.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s),s.envMap&&(i.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===qe&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*p,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function sm(r,t,e,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,p,d,g){let f=u.value,v=p+"_"+d;if(g[v]===void 0)return g[v]=typeof f=="number"||typeof f=="boolean"?f:f.clone(),!0;{let m=g[v];if(typeof f=="number"||typeof f=="boolean"){if(m!==f)return g[v]=f,!0}else if(m.equals(f)===!1)return m.copy(f),!0}return!1}function c(u){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=48,p.storage=48):u.isMatrix4?(p.boundary=64,p.storage=64):u.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Dt("WebGLRenderer: Unsupported uniform value type.",u),p}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=a.indexOf(p.__bindingPointIndex);a.splice(d,1),r.deleteBuffer(i[p.id]),delete i[p.id],delete s[p.id]}return{bind:function(u,p){let d=p.program;n.uniformBlockBinding(u,d)},update:function(u,p){let d=i[u.id];d===void 0&&((function(v){let m=v.uniforms,_=0,M=16;for(let S=0,E=m.length;S<E;S++){let C=Array.isArray(m[S])?m[S]:[m[S]];for(let D=0,x=C.length;D<x;D++){let T=C[D],N=Array.isArray(T.value)?T.value:[T.value];for(let U=0,F=N.length;U<F;U++){let P=c(N[U]),z=_%M,G=z%P.boundary,j=z+G;_+=G,j!==0&&M-j<P.storage&&(_+=M-j),T.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=_,_+=P.storage}}}let b=_%M;b>0&&(_+=M-b),v.__size=_,v.__cache={}})(u),d=(function(v){let m=(function(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return It("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=m;let _=r.createBuffer(),M=v.__size,b=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,M,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,m,_),_})(u),i[u.id]=d,u.addEventListener("dispose",h));let g=p.program;n.updateUBOMapping(u,g);let f=t.render.frame;s[u.id]!==f&&((function(v){let m=i[v.id],_=v.uniforms,M=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,m);for(let b=0,S=_.length;b<S;b++){let E=Array.isArray(_[b])?_[b]:[_[b]];for(let C=0,D=E.length;C<D;C++){let x=E[C];if(l(x,b,C,M)===!0){let T=x.__offset,N=Array.isArray(x.value)?x.value:[x.value],U=0;for(let F=0;F<N.length;F++){let P=N[F],z=c(P);typeof P=="number"||typeof P=="boolean"?(x.__data[0]=P,r.bufferSubData(r.UNIFORM_BUFFER,T+U,x.__data)):P.isMatrix3?(x.__data[0]=P.elements[0],x.__data[1]=P.elements[1],x.__data[2]=P.elements[2],x.__data[3]=0,x.__data[4]=P.elements[3],x.__data[5]=P.elements[4],x.__data[6]=P.elements[5],x.__data[7]=0,x.__data[8]=P.elements[6],x.__data[9]=P.elements[7],x.__data[10]=P.elements[8],x.__data[11]=0):(P.toArray(x.__data,U),U+=z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,T,x.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=f)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var am=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null,jo=class{constructor(t={}){let{canvas:e=cd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:d=fn}=t,g;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let f=d,v=new Set([yc,vc,Uo]),m=new Set([fn,mi,es,ns,Do,Lo]),_=new Uint32Array(4),M=new Int32Array(4),b=null,S=null,E=[],C=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=Fe;let N=0,U=0,F=null,P=-1,z=null,G=new pe,j=new pe,ht=null,ut=new Pt(0),tt=0,H=e.width,Y=e.height,q=1,et=null,st=null,dt=new pe(0,0,H,Y),St=new pe(0,0,H,Y),R=!1,A=new Pi,W=!1,V=!1,y=new Xt,w=new L,k=new pe,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function Q(){return F===null?q:1}let J,lt,K,nt,rt,pt,At,Ut,zt,jt,bt,Ht,ae,Ne,xt,qt,Zt,pr,zi,Ke,ue,Se,ii,X=n;function ki(I,Z){return e.getContext(I,Z)}try{let I={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",nl,!1),e.addEventListener("webglcontextrestored",Fh,!1),e.addEventListener("webglcontextcreationerror",Oh,!1),X===null){let Z="webgl2";if(X=ki(Z,I),X===null)throw ki(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw It("WebGLRenderer: "+I.message),I}function hs(){J=new D0(X),J.init(),ue=new nm(X,J),lt=new C0(X,J,t,ue),K=new tm(X,J),lt.reversedDepthBuffer&&p&&K.buffers.depth.setReversed(!0),nt=new U0(X),rt=new Hf,pt=new em(X,J,K,rt,lt,ue,nt),At=new I0(x),Ut=new b0(X),Se=new w0(X,Ut),zt=new L0(X,Ut,nt,Se),jt=new O0(X,zt,Ut,Se,nt),pr=new F0(X,lt,pt),xt=new R0(rt),bt=new Vf(x,At,J,lt,Se,xt),Ht=new rm(x,rt),ae=new Xf,Ne=new Jf(J),Zt=new T0(x,At,K,jt,g,l),qt=new Qf(x,jt,lt),ii=new sm(X,nt,lt,K),zi=new A0(X,J,nt),Ke=new N0(X,J,nt),nt.programs=bt.programs,x.capabilities=lt,x.extensions=J,x.properties=rt,x.renderLists=ae,x.shadowMap=qt,x.state=K,x.info=nt}hs(),f!==fn&&(D=new z0(f,e.width,e.height,i,s));let be=new vh(x,X);function nl(I){I.preventDefault(),Qc("WebGLRenderer: Context Lost."),T=!0}function Fh(){Qc("WebGLRenderer: Context Restored."),T=!1;let I=nt.autoReset,Z=qt.enabled,it=qt.autoUpdate,ct=qt.needsUpdate,at=qt.type;hs(),nt.autoReset=I,qt.enabled=Z,qt.autoUpdate=it,qt.needsUpdate=ct,qt.type=at}function Oh(I){It("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Bh(I){let Z=I.target;Z.removeEventListener("dispose",Bh),(function(it){(function(ct){let at=rt.get(ct).programs;at!==void 0&&(at.forEach(function(ft){bt.releaseProgram(ft)}),ct.isShaderMaterial&&bt.releaseShaderCache(ct))})(it),rt.remove(it)})(Z)}function zh(I,Z,it){I.transparent===!0&&I.side===Pe&&I.forceSinglePass===!1?(I.side=qe,I.needsUpdate=!0,ha(I,Z,it),I.side=$r,I.needsUpdate=!0,ha(I,Z,it),I.side=Pe):ha(I,Z,it)}this.xr=be,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let I=J.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=J.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(I){I!==void 0&&(q=I,this.setSize(H,Y,!1))},this.getSize=function(I){return I.set(H,Y)},this.setSize=function(I,Z,it=!0){be.isPresenting?Dt("WebGLRenderer: Can't change size while VR device is presenting."):(H=I,Y=Z,e.width=Math.floor(I*q),e.height=Math.floor(Z*q),it===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,I,Z))},this.getDrawingBufferSize=function(I){return I.set(H*q,Y*q).floor()},this.setDrawingBufferSize=function(I,Z,it){H=I,Y=Z,q=it,e.width=Math.floor(I*it),e.height=Math.floor(Z*it),this.setViewport(0,0,I,Z)},this.setEffects=function(I){if(f!==fn){if(I){for(let Z=0;Z<I.length;Z++)if(I[Z].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(I||[])}else console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(I){return I.copy(G)},this.getViewport=function(I){return I.copy(dt)},this.setViewport=function(I,Z,it,ct){I.isVector4?dt.set(I.x,I.y,I.z,I.w):dt.set(I,Z,it,ct),K.viewport(G.copy(dt).multiplyScalar(q).round())},this.getScissor=function(I){return I.copy(St)},this.setScissor=function(I,Z,it,ct){I.isVector4?St.set(I.x,I.y,I.z,I.w):St.set(I,Z,it,ct),K.scissor(j.copy(St).multiplyScalar(q).round())},this.getScissorTest=function(){return R},this.setScissorTest=function(I){K.setScissorTest(R=I)},this.setOpaqueSort=function(I){et=I},this.setTransparentSort=function(I){st=I},this.getClearColor=function(I){return I.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,it=!0){let ct=0;if(I){let at=!1;if(F!==null){let ft=F.texture.format;at=v.has(ft)}if(at){let ft=F.texture.type,yt=m.has(ft),Et=Zt.getClearColor(),Tt=Zt.getClearAlpha(),Ft=Et.r,te=Et.g,ne=Et.b;yt?(_[0]=Ft,_[1]=te,_[2]=ne,_[3]=Tt,X.clearBufferuiv(X.COLOR,0,_)):(M[0]=Ft,M[1]=te,M[2]=ne,M[3]=Tt,X.clearBufferiv(X.COLOR,0,M))}else ct|=X.COLOR_BUFFER_BIT}Z&&(ct|=X.DEPTH_BUFFER_BIT),it&&(ct|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&X.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nl,!1),e.removeEventListener("webglcontextrestored",Fh,!1),e.removeEventListener("webglcontextcreationerror",Oh,!1),Zt.dispose(),ae.dispose(),Ne.dispose(),rt.dispose(),At.dispose(),jt.dispose(),Se.dispose(),ii.dispose(),bt.dispose(),be.dispose(),be.removeEventListener("sessionstart",kh),be.removeEventListener("sessionend",Gh),Gi.stop()},this.renderBufferDirect=function(I,Z,it,ct,at,ft){Z===null&&(Z=O);let yt=at.isMesh&&at.matrixWorld.determinant()<0,Et=(function(Qt,ve,Ge,Ot,kt){ve.isScene!==!0&&(ve=O),pt.resetTextureUnits();let An=ve.fog,sl=Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial||Ot.isMeshPhongMaterial?ve.environment:null,ua=F===null?x.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Zi,us=Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial&&!Ot.envMap||Ot.isMeshPhongMaterial&&!Ot.envMap,On=At.get(Ot.envMap||sl,us),fr=Ot.vertexColors===!0&&!!Ge.attributes.color&&Ge.attributes.color.itemSize===4,ri=!!Ge.attributes.tangent&&(!!Ot.normalMap||Ot.anisotropy>0),al=!!Ge.morphAttributes.position,mr=!!Ge.morphAttributes.normal,Op=!!Ge.morphAttributes.color,qh=Nn;Ot.toneMapped&&(F!==null&&F.isXRRenderTarget!==!0||(qh=x.toneMapping));let Yh=Ge.morphAttributes.position||Ge.morphAttributes.normal||Ge.morphAttributes.color,Bp=Yh!==void 0?Yh.length:0,Kt=rt.get(Ot),Vi=S.state.lights;if(W===!0&&(V===!0||Qt!==z)){let _n=Qt===z&&Ot.id===P;xt.setState(Ot,Qt,_n)}let Cn=!1;Ot.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Vi.state.version||Kt.outputColorSpace!==ua||kt.isBatchedMesh&&Kt.batching===!1?Cn=!0:kt.isBatchedMesh||Kt.batching!==!0?kt.isBatchedMesh&&Kt.batchingColor===!0&&kt.colorTexture===null||kt.isBatchedMesh&&Kt.batchingColor===!1&&kt.colorTexture!==null||kt.isInstancedMesh&&Kt.instancing===!1?Cn=!0:kt.isInstancedMesh||Kt.instancing!==!0?kt.isSkinnedMesh&&Kt.skinning===!1?Cn=!0:kt.isSkinnedMesh||Kt.skinning!==!0?kt.isInstancedMesh&&Kt.instancingColor===!0&&kt.instanceColor===null||kt.isInstancedMesh&&Kt.instancingColor===!1&&kt.instanceColor!==null||kt.isInstancedMesh&&Kt.instancingMorph===!0&&kt.morphTexture===null||kt.isInstancedMesh&&Kt.instancingMorph===!1&&kt.morphTexture!==null||Kt.envMap!==On||Ot.fog===!0&&Kt.fog!==An?Cn=!0:Kt.numClippingPlanes===void 0||Kt.numClippingPlanes===xt.numPlanes&&Kt.numIntersection===xt.numIntersection?(Kt.vertexAlphas!==fr||Kt.vertexTangents!==ri||Kt.morphTargets!==al||Kt.morphNormals!==mr||Kt.morphColors!==Op||Kt.toneMapping!==qh||Kt.morphTargetsCount!==Bp)&&(Cn=!0):Cn=!0:Cn=!0:Cn=!0:Cn=!0:(Cn=!0,Kt.__version=Ot.version);let Hi=Kt.currentProgram;Cn===!0&&(Hi=ha(Ot,ve,kt));let Zh=!1,ds=!1,ol=!1,ye=Hi.getUniforms(),yi=Kt.uniforms;if(K.useProgram(Hi.program)&&(Zh=!0,ds=!0,ol=!0),Ot.id!==P&&(P=Ot.id,ds=!0),Zh||z!==Qt){K.buffers.depth.getReversed()&&Qt.reversedDepth!==!0&&(Qt._reversedDepth=!0,Qt.updateProjectionMatrix()),ye.setValue(X,"projectionMatrix",Qt.projectionMatrix),ye.setValue(X,"viewMatrix",Qt.matrixWorldInverse);let _n=ye.map.cameraPosition;_n!==void 0&&_n.setValue(X,w.setFromMatrixPosition(Qt.matrixWorld)),lt.logarithmicDepthBuffer&&ye.setValue(X,"logDepthBufFC",2/(Math.log(Qt.far+1)/Math.LN2)),(Ot.isMeshPhongMaterial||Ot.isMeshToonMaterial||Ot.isMeshLambertMaterial||Ot.isMeshBasicMaterial||Ot.isMeshStandardMaterial||Ot.isShaderMaterial)&&ye.setValue(X,"isOrthographic",Qt.isOrthographicCamera===!0),z!==Qt&&(z=Qt,ds=!0,ol=!0)}if(Kt.needsLights&&(Vi.state.directionalShadowMap.length>0&&ye.setValue(X,"directionalShadowMap",Vi.state.directionalShadowMap,pt),Vi.state.spotShadowMap.length>0&&ye.setValue(X,"spotShadowMap",Vi.state.spotShadowMap,pt),Vi.state.pointShadowMap.length>0&&ye.setValue(X,"pointShadowMap",Vi.state.pointShadowMap,pt)),kt.isSkinnedMesh){ye.setOptional(X,kt,"bindMatrix"),ye.setOptional(X,kt,"bindMatrixInverse");let _n=kt.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),ye.setValue(X,"boneTexture",_n.boneTexture,pt))}kt.isBatchedMesh&&(ye.setOptional(X,kt,"batchingTexture"),ye.setValue(X,"batchingTexture",kt._matricesTexture,pt),ye.setOptional(X,kt,"batchingIdTexture"),ye.setValue(X,"batchingIdTexture",kt._indirectTexture,pt),ye.setOptional(X,kt,"batchingColorTexture"),kt._colorsTexture!==null&&ye.setValue(X,"batchingColorTexture",kt._colorsTexture,pt));let ll=Ge.morphAttributes;ll.position===void 0&&ll.normal===void 0&&ll.color===void 0||pr.update(kt,Ge,Hi),(ds||Kt.receiveShadow!==kt.receiveShadow)&&(Kt.receiveShadow=kt.receiveShadow,ye.setValue(X,"receiveShadow",kt.receiveShadow)),(Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial||Ot.isMeshPhongMaterial)&&Ot.envMap===null&&ve.environment!==null&&(yi.envMapIntensity.value=ve.environmentIntensity),yi.dfgLUT!==void 0&&(yi.dfgLUT.value=(Zn===null&&(Zn=new Ps(am,16,16,is,Yn),Zn.name="DFG_LUT",Zn.minFilter=je,Zn.magFilter=je,Zn.wrapS=Ri,Zn.wrapT=Ri,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn)),ds&&(ye.setValue(X,"toneMappingExposure",x.toneMappingExposure),Kt.needsLights&&(Rn=ol,(Bn=yi).ambientLightColor.needsUpdate=Rn,Bn.lightProbe.needsUpdate=Rn,Bn.directionalLights.needsUpdate=Rn,Bn.directionalLightShadows.needsUpdate=Rn,Bn.pointLights.needsUpdate=Rn,Bn.pointLightShadows.needsUpdate=Rn,Bn.spotLights.needsUpdate=Rn,Bn.spotLightShadows.needsUpdate=Rn,Bn.rectAreaLights.needsUpdate=Rn,Bn.hemisphereLights.needsUpdate=Rn),An&&Ot.fog===!0&&Ht.refreshFogUniforms(yi,An),Ht.refreshMaterialUniforms(yi,Ot,q,Y,S.state.transmissionRenderTarget[Qt.id]),ss.upload(X,Xh(Kt),yi,pt));var Bn,Rn;if(Ot.isShaderMaterial&&Ot.uniformsNeedUpdate===!0&&(ss.upload(X,Xh(Kt),yi,pt),Ot.uniformsNeedUpdate=!1),Ot.isSpriteMaterial&&ye.setValue(X,"center",kt.center),ye.setValue(X,"modelViewMatrix",kt.modelViewMatrix),ye.setValue(X,"normalMatrix",kt.normalMatrix),ye.setValue(X,"modelMatrix",kt.matrixWorld),Ot.isShaderMaterial||Ot.isRawShaderMaterial){let _n=Ot.uniformsGroups;for(let cl=0,zp=_n.length;cl<zp;cl++){let Jh=_n[cl];ii.update(Jh,Hi),ii.bind(Jh,Hi)}}return Hi})(I,Z,it,ct,at);K.setMaterial(ct,yt);let Tt=it.index,Ft=1;if(ct.wireframe===!0){if(Tt=zt.getWireframeAttribute(it),Tt===void 0)return;Ft=2}let te=it.drawRange,ne=it.attributes.position,Lt=te.start*Ft,re=(te.start+te.count)*Ft;ft!==null&&(Lt=Math.max(Lt,ft.start*Ft),re=Math.min(re,(ft.start+ft.count)*Ft)),Tt!==null?(Lt=Math.max(Lt,0),re=Math.min(re,Tt.count)):ne!=null&&(Lt=Math.max(Lt,0),re=Math.min(re,ne.count));let Ce=re-Lt;if(Ce<0||Ce===1/0)return;let we;Se.setup(at,ct,Et,it,Tt);let fe=zi;if(Tt!==null&&(we=Ut.get(Tt),fe=Ke,fe.setIndex(we)),at.isMesh)ct.wireframe===!0?(K.setLineWidth(ct.wireframeLinewidth*Q()),fe.setMode(X.LINES)):fe.setMode(X.TRIANGLES);else if(at.isLine){let Qt=ct.linewidth;Qt===void 0&&(Qt=1),K.setLineWidth(Qt*Q()),at.isLineSegments?fe.setMode(X.LINES):at.isLineLoop?fe.setMode(X.LINE_LOOP):fe.setMode(X.LINE_STRIP)}else at.isPoints?fe.setMode(X.POINTS):at.isSprite&&fe.setMode(X.TRIANGLES);if(at.isBatchedMesh)if(at._multiDrawInstances!==null)ws("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount,at._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))fe.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Qt=at._multiDrawStarts,ve=at._multiDrawCounts,Ge=at._multiDrawCount,Ot=Tt?Ut.get(Tt).bytesPerElement:1,kt=rt.get(ct).currentProgram.getUniforms();for(let An=0;An<Ge;An++)kt.setValue(X,"_gl_DrawID",An),fe.render(Qt[An]/Ot,ve[An])}else if(at.isInstancedMesh)fe.renderInstances(Lt,Ce,at.count);else if(it.isInstancedBufferGeometry){let Qt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,ve=Math.min(it.instanceCount,Qt);fe.renderInstances(Lt,Ce,ve)}else fe.render(Lt,Ce)},this.compile=function(I,Z,it=null){it===null&&(it=I),S=Ne.get(it),S.init(Z),C.push(S),it.traverseVisible(function(at){at.isLight&&at.layers.test(Z.layers)&&(S.pushLight(at),at.castShadow&&S.pushShadow(at))}),I!==it&&I.traverseVisible(function(at){at.isLight&&at.layers.test(Z.layers)&&(S.pushLight(at),at.castShadow&&S.pushShadow(at))}),S.setupLights();let ct=new Set;return I.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let ft=at.material;if(ft)if(Array.isArray(ft))for(let yt=0;yt<ft.length;yt++){let Et=ft[yt];zh(Et,it,at),ct.add(Et)}else zh(ft,it,at),ct.add(ft)}),S=C.pop(),ct},this.compileAsync=function(I,Z,it=null){let ct=this.compile(I,Z,it);return new Promise(at=>{function ft(){ct.forEach(function(yt){rt.get(yt).currentProgram.isReady()&&ct.delete(yt)}),ct.size!==0?setTimeout(ft,10):at(I)}J.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let il=null;function kh(){Gi.stop()}function Gh(){Gi.start()}let Gi=new Gd;function rl(I,Z,it,ct){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)it=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)S.pushLight(I),I.castShadow&&S.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||A.intersectsSprite(I)){ct&&k.setFromMatrixPosition(I.matrixWorld).applyMatrix4(y);let ft=jt.update(I),yt=I.material;yt.visible&&b.push(I,ft,yt,it,k.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||A.intersectsObject(I))){let ft=jt.update(I),yt=I.material;if(ct&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),k.copy(I.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),k.copy(ft.boundingSphere.center)),k.applyMatrix4(I.matrixWorld).applyMatrix4(y)),Array.isArray(yt)){let Et=ft.groups;for(let Tt=0,Ft=Et.length;Tt<Ft;Tt++){let te=Et[Tt],ne=yt[te.materialIndex];ne&&ne.visible&&b.push(I,ft,ne,it,k.z,te)}}else yt.visible&&b.push(I,ft,yt,it,k.z,null)}}let at=I.children;for(let ft=0,yt=at.length;ft<yt;ft++)rl(at[ft],Z,it,ct)}function Vh(I,Z,it,ct){let{opaque:at,transmissive:ft,transparent:yt}=I;S.setupLightsView(it),W===!0&&xt.setGlobalState(x.clippingPlanes,it),ct&&K.viewport(G.copy(ct)),at.length>0&&ca(at,Z,it),ft.length>0&&ca(ft,Z,it),yt.length>0&&ca(yt,Z,it),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Hh(I,Z,it,ct){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ct.id]===void 0){let ne=J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ct.id]=new un(1,1,{generateMipmaps:!0,type:ne?Yn:fn,minFilter:ir,samples:Math.max(4,lt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let at=S.state.transmissionRenderTarget[ct.id],ft=ct.viewport||G;at.setSize(ft.z*x.transmissionResolutionScale,ft.w*x.transmissionResolutionScale);let yt=x.getRenderTarget(),Et=x.getActiveCubeFace(),Tt=x.getActiveMipmapLevel();x.setRenderTarget(at),x.getClearColor(ut),tt=x.getClearAlpha(),tt<1&&x.setClearColor(16777215,.5),x.clear(),$&&Zt.render(it);let Ft=x.toneMapping;x.toneMapping=Nn;let te=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),S.setupLightsView(ct),W===!0&&xt.setGlobalState(x.clippingPlanes,ct),ca(I,it,ct),pt.updateMultisampleRenderTarget(at),pt.updateRenderTargetMipmap(at),J.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Lt=0,re=Z.length;Lt<re;Lt++){let Ce=Z[Lt],{object:we,geometry:fe,material:Qt,group:ve}=Ce;if(Qt.side===Pe&&we.layers.test(ct.layers)){let Ge=Qt.side;Qt.side=qe,Qt.needsUpdate=!0,Wh(we,it,ct,fe,Qt,ve),Qt.side=Ge,Qt.needsUpdate=!0,ne=!0}}ne===!0&&(pt.updateMultisampleRenderTarget(at),pt.updateRenderTargetMipmap(at))}x.setRenderTarget(yt,Et,Tt),x.setClearColor(ut,tt),te!==void 0&&(ct.viewport=te),x.toneMapping=Ft}function ca(I,Z,it){let ct=Z.isScene===!0?Z.overrideMaterial:null;for(let at=0,ft=I.length;at<ft;at++){let yt=I[at],{object:Et,geometry:Tt,group:Ft}=yt,te=yt.material;te.allowOverride===!0&&ct!==null&&(te=ct),Et.layers.test(it.layers)&&Wh(Et,Z,it,Tt,te,Ft)}}function Wh(I,Z,it,ct,at,ft){I.onBeforeRender(x,Z,it,ct,at,ft),I.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),at.onBeforeRender(x,Z,it,ct,I,ft),at.transparent===!0&&at.side===Pe&&at.forceSinglePass===!1?(at.side=qe,at.needsUpdate=!0,x.renderBufferDirect(it,Z,ct,at,I,ft),at.side=$r,at.needsUpdate=!0,x.renderBufferDirect(it,Z,ct,at,I,ft),at.side=Pe):x.renderBufferDirect(it,Z,ct,at,I,ft),I.onAfterRender(x,Z,it,ct,at,ft)}function ha(I,Z,it){Z.isScene!==!0&&(Z=O);let ct=rt.get(I),at=S.state.lights,ft=S.state.shadowsArray,yt=at.state.version,Et=bt.getParameters(I,at.state,ft,Z,it),Tt=bt.getProgramCacheKey(Et),Ft=ct.programs;ct.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Z.environment:null,ct.fog=Z.fog;let te=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ct.envMap=At.get(I.envMap||ct.environment,te),ct.envMapRotation=ct.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,Ft===void 0&&(I.addEventListener("dispose",Bh),Ft=new Map,ct.programs=Ft);let ne=Ft.get(Tt);if(ne!==void 0){if(ct.currentProgram===ne&&ct.lightsStateVersion===yt)return jh(I,Et),ne}else Et.uniforms=bt.getUniforms(I),I.onBeforeCompile(Et,x),ne=bt.acquireProgram(Et,Tt),Ft.set(Tt,ne),ct.uniforms=Et.uniforms;let Lt=ct.uniforms;return(I.isShaderMaterial||I.isRawShaderMaterial)&&I.clipping!==!0||(Lt.clippingPlanes=xt.uniform),jh(I,Et),ct.needsLights=(function(re){return re.isMeshLambertMaterial||re.isMeshToonMaterial||re.isMeshPhongMaterial||re.isMeshStandardMaterial||re.isShadowMaterial||re.isShaderMaterial&&re.lights===!0})(I),ct.lightsStateVersion=yt,ct.needsLights&&(Lt.ambientLightColor.value=at.state.ambient,Lt.lightProbe.value=at.state.probe,Lt.directionalLights.value=at.state.directional,Lt.directionalLightShadows.value=at.state.directionalShadow,Lt.spotLights.value=at.state.spot,Lt.spotLightShadows.value=at.state.spotShadow,Lt.rectAreaLights.value=at.state.rectArea,Lt.ltc_1.value=at.state.rectAreaLTC1,Lt.ltc_2.value=at.state.rectAreaLTC2,Lt.pointLights.value=at.state.point,Lt.pointLightShadows.value=at.state.pointShadow,Lt.hemisphereLights.value=at.state.hemi,Lt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,Lt.spotLightMatrix.value=at.state.spotLightMatrix,Lt.spotLightMap.value=at.state.spotLightMap,Lt.pointShadowMatrix.value=at.state.pointShadowMatrix),ct.currentProgram=ne,ct.uniformsList=null,ne}function Xh(I){if(I.uniformsList===null){let Z=I.currentProgram.getUniforms();I.uniformsList=ss.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function jh(I,Z){let it=rt.get(I);it.outputColorSpace=Z.outputColorSpace,it.batching=Z.batching,it.batchingColor=Z.batchingColor,it.instancing=Z.instancing,it.instancingColor=Z.instancingColor,it.instancingMorph=Z.instancingMorph,it.skinning=Z.skinning,it.morphTargets=Z.morphTargets,it.morphNormals=Z.morphNormals,it.morphColors=Z.morphColors,it.morphTargetsCount=Z.morphTargetsCount,it.numClippingPlanes=Z.numClippingPlanes,it.numIntersection=Z.numClipIntersection,it.vertexAlphas=Z.vertexAlphas,it.vertexTangents=Z.vertexTangents,it.toneMapping=Z.toneMapping}Gi.setAnimationLoop(function(I){il&&il(I)}),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(I){il=I,be.setAnimationLoop(I),I===null?Gi.stop():Gi.start()},be.addEventListener("sessionstart",kh),be.addEventListener("sessionend",Gh),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0)return void It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;let it=be.enabled===!0&&be.isPresenting===!0,ct=D!==null&&(F===null||it)&&D.begin(x,F);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),be.enabled!==!0||be.isPresenting!==!0||D!==null&&D.isCompositing()!==!1||(be.cameraAutoUpdate===!0&&be.updateCamera(Z),Z=be.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,Z,F),S=Ne.get(I,C.length),S.init(Z),C.push(S),y.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),A.setFromProjectionMatrix(y,di,Z.reversedDepth),V=this.localClippingEnabled,W=xt.init(this.clippingPlanes,V),b=ae.get(I,E.length),b.init(),E.push(b),be.enabled===!0&&be.isPresenting===!0){let ft=x.xr.getDepthSensingMesh();ft!==null&&rl(ft,Z,-1/0,x.sortObjects)}rl(I,Z,0,x.sortObjects),b.finish(),x.sortObjects===!0&&b.sort(et,st),$=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,$&&Zt.addToRenderList(b,I),this.info.render.frame++,W===!0&&xt.beginShadows();let at=S.state.shadowsArray;if(qt.render(at,I,Z),W===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ct&&D.hasRenderPass())===!1){let ft=b.opaque,yt=b.transmissive;if(S.setupLights(),Z.isArrayCamera){let Et=Z.cameras;if(yt.length>0)for(let Tt=0,Ft=Et.length;Tt<Ft;Tt++)Hh(ft,yt,I,Et[Tt]);$&&Zt.render(I);for(let Tt=0,Ft=Et.length;Tt<Ft;Tt++){let te=Et[Tt];Vh(b,I,te,te.viewport)}}else yt.length>0&&Hh(ft,yt,I,Z),$&&Zt.render(I),Vh(b,I,Z)}F!==null&&U===0&&(pt.updateMultisampleRenderTarget(F),pt.updateRenderTargetMipmap(F)),ct&&D.end(x),I.isScene===!0&&I.onAfterRender(x,I,Z),Se.resetDefaultState(),P=-1,z=null,C.pop(),C.length>0?(S=C[C.length-1],W===!0&&xt.setGlobalState(x.clippingPlanes,S.state.camera)):S=null,E.pop(),b=E.length>0?E[E.length-1]:null},this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(I,Z,it){let ct=rt.get(I);ct.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),rt.get(I.texture).__webglTexture=Z,rt.get(I.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:it,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){let it=rt.get(I);it.__webglFramebuffer=Z,it.__useDefaultFramebuffer=Z===void 0};let Np=X.createFramebuffer();this.setRenderTarget=function(I,Z=0,it=0){F=I,N=Z,U=it;let ct=null,at=!1,ft=!1;if(I){let yt=rt.get(I);if(yt.__useDefaultFramebuffer!==void 0)return K.bindFramebuffer(X.FRAMEBUFFER,yt.__webglFramebuffer),G.copy(I.viewport),j.copy(I.scissor),ht=I.scissorTest,K.viewport(G),K.scissor(j),K.setScissorTest(ht),void(P=-1);if(yt.__webglFramebuffer===void 0)pt.setupRenderTarget(I);else if(yt.__hasExternalTextures)pt.rebindTextures(I,rt.get(I.texture).__webglTexture,rt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ft=I.depthTexture;if(yt.__boundDepthTexture!==Ft){if(Ft!==null&&rt.has(Ft)&&(I.width!==Ft.image.width||I.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(I)}}let Et=I.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(ft=!0);let Tt=rt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(ct=Array.isArray(Tt[Z])?Tt[Z][it]:Tt[Z],at=!0):ct=I.samples>0&&pt.useMultisampledRTT(I)===!1?rt.get(I).__webglMultisampledFramebuffer:Array.isArray(Tt)?Tt[it]:Tt,G.copy(I.viewport),j.copy(I.scissor),ht=I.scissorTest}else G.copy(dt).multiplyScalar(q).floor(),j.copy(St).multiplyScalar(q).floor(),ht=R;if(it!==0&&(ct=Np),K.bindFramebuffer(X.FRAMEBUFFER,ct)&&K.drawBuffers(I,ct),K.viewport(G),K.scissor(j),K.setScissorTest(ht),at){let yt=rt.get(I.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Z,yt.__webglTexture,it)}else if(ft){let yt=Z;for(let Et=0;Et<I.textures.length;Et++){let Tt=rt.get(I.textures[Et]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Et,Tt.__webglTexture,it,yt)}}else if(I!==null&&it!==0){let yt=rt.get(I.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,yt.__webglTexture,it)}P=-1},this.readRenderTargetPixels=function(I,Z,it,ct,at,ft,yt,Et=0){if(!I||!I.isWebGLRenderTarget)return void It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=rt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){K.bindFramebuffer(X.FRAMEBUFFER,Tt);try{let Ft=I.textures[Et],te=Ft.format,ne=Ft.type;if(I.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Et),!lt.textureFormatReadable(te))return void It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(ne))return void It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Z>=0&&Z<=I.width-ct&&it>=0&&it<=I.height-at&&X.readPixels(Z,it,ct,at,ue.convert(te),ue.convert(ne),ft)}finally{let Ft=F!==null?rt.get(F).__webglFramebuffer:null;K.bindFramebuffer(X.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(I,Z,it,ct,at,ft,yt,Et=0){if(!I||!I.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=rt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){if(Z>=0&&Z<=I.width-ct&&it>=0&&it<=I.height-at){K.bindFramebuffer(X.FRAMEBUFFER,Tt);let Ft=I.textures[Et],te=Ft.format,ne=Ft.type;if(I.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Et),!lt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Lt),X.bufferData(X.PIXEL_PACK_BUFFER,ft.byteLength,X.STREAM_READ),X.readPixels(Z,it,ct,at,ue.convert(te),ue.convert(ne),0);let re=F!==null?rt.get(F).__webglFramebuffer:null;K.bindFramebuffer(X.FRAMEBUFFER,re);let Ce=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await ud(X,Ce,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Lt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,ft),X.deleteBuffer(Lt),X.deleteSync(Ce),ft}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Z=null,it=0){let ct=Math.pow(2,-it),at=Math.floor(I.image.width*ct),ft=Math.floor(I.image.height*ct),yt=Z!==null?Z.x:0,Et=Z!==null?Z.y:0;pt.setTexture2D(I,0),X.copyTexSubImage2D(X.TEXTURE_2D,it,0,0,yt,Et,at,ft),K.unbindTexture()};let Up=X.createFramebuffer(),Fp=X.createFramebuffer();this.copyTextureToTexture=function(I,Z,it=null,ct=null,at=0,ft=0){let yt,Et,Tt,Ft,te,ne,Lt,re,Ce,we=I.isCompressedTexture?I.mipmaps[ft]:I.image;if(it!==null)yt=it.max.x-it.min.x,Et=it.max.y-it.min.y,Tt=it.isBox3?it.max.z-it.min.z:1,Ft=it.min.x,te=it.min.y,ne=it.isBox3?it.min.z:0;else{let On=Math.pow(2,-at);yt=Math.floor(we.width*On),Et=Math.floor(we.height*On),Tt=I.isDataArrayTexture?we.depth:I.isData3DTexture?Math.floor(we.depth*On):1,Ft=0,te=0,ne=0}ct!==null?(Lt=ct.x,re=ct.y,Ce=ct.z):(Lt=0,re=0,Ce=0);let fe=ue.convert(Z.format),Qt=ue.convert(Z.type),ve;Z.isData3DTexture?(pt.setTexture3D(Z,0),ve=X.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(pt.setTexture2DArray(Z,0),ve=X.TEXTURE_2D_ARRAY):(pt.setTexture2D(Z,0),ve=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Z.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,Z.unpackAlignment);let Ge=X.getParameter(X.UNPACK_ROW_LENGTH),Ot=X.getParameter(X.UNPACK_IMAGE_HEIGHT),kt=X.getParameter(X.UNPACK_SKIP_PIXELS),An=X.getParameter(X.UNPACK_SKIP_ROWS),sl=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,we.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,we.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ft),X.pixelStorei(X.UNPACK_SKIP_ROWS,te),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ne);let ua=I.isDataArrayTexture||I.isData3DTexture,us=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){let On=rt.get(I),fr=rt.get(Z),ri=rt.get(On.__renderTarget),al=rt.get(fr.__renderTarget);K.bindFramebuffer(X.READ_FRAMEBUFFER,ri.__webglFramebuffer),K.bindFramebuffer(X.DRAW_FRAMEBUFFER,al.__webglFramebuffer);for(let mr=0;mr<Tt;mr++)ua&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,rt.get(I).__webglTexture,at,ne+mr),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,rt.get(Z).__webglTexture,ft,Ce+mr)),X.blitFramebuffer(Ft,te,yt,Et,Lt,re,yt,Et,X.DEPTH_BUFFER_BIT,X.NEAREST);K.bindFramebuffer(X.READ_FRAMEBUFFER,null),K.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(at!==0||I.isRenderTargetTexture||rt.has(I)){let On=rt.get(I),fr=rt.get(Z);K.bindFramebuffer(X.READ_FRAMEBUFFER,Up),K.bindFramebuffer(X.DRAW_FRAMEBUFFER,Fp);for(let ri=0;ri<Tt;ri++)ua?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,On.__webglTexture,at,ne+ri):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,On.__webglTexture,at),us?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,fr.__webglTexture,ft,Ce+ri):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,fr.__webglTexture,ft),at!==0?X.blitFramebuffer(Ft,te,yt,Et,Lt,re,yt,Et,X.COLOR_BUFFER_BIT,X.NEAREST):us?X.copyTexSubImage3D(ve,ft,Lt,re,Ce+ri,Ft,te,yt,Et):X.copyTexSubImage2D(ve,ft,Lt,re,Ft,te,yt,Et);K.bindFramebuffer(X.READ_FRAMEBUFFER,null),K.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else us?I.isDataTexture||I.isData3DTexture?X.texSubImage3D(ve,ft,Lt,re,Ce,yt,Et,Tt,fe,Qt,we.data):Z.isCompressedArrayTexture?X.compressedTexSubImage3D(ve,ft,Lt,re,Ce,yt,Et,Tt,fe,we.data):X.texSubImage3D(ve,ft,Lt,re,Ce,yt,Et,Tt,fe,Qt,we):I.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,ft,Lt,re,yt,Et,fe,Qt,we.data):I.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,ft,Lt,re,we.width,we.height,fe,we.data):X.texSubImage2D(X.TEXTURE_2D,ft,Lt,re,yt,Et,fe,Qt,we);X.pixelStorei(X.UNPACK_ROW_LENGTH,Ge),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ot),X.pixelStorei(X.UNPACK_SKIP_PIXELS,kt),X.pixelStorei(X.UNPACK_SKIP_ROWS,An),X.pixelStorei(X.UNPACK_SKIP_IMAGES,sl),ft===0&&Z.generateMipmaps&&X.generateMipmap(ve),K.unbindTexture()},this.initRenderTarget=function(I){rt.get(I).__webglFramebuffer===void 0&&pt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?pt.setTextureCube(I,0):I.isData3DTexture?pt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?pt.setTexture2DArray(I,0):pt.setTexture2D(I,0),K.unbindTexture()},this.resetState=function(){N=0,U=0,F=null,K.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var jd={type:"change"},xh={type:"start"},Yd={type:"end"},Yo=new Wn,qd=new yn,om=Math.cos(70*ar.DEG2RAD),Le=new L,an=2*Math.PI,le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yh=1e-6,Zo=class extends Zs{constructor(t,e=null){super(t,e),this.state=le.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ni.ROTATE,MIDDLE:Ni.DOLLY,RIGHT:Ni.PAN},this.touches={ONE:Ui.ROTATE,TWO:Ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new tn,this._lastTargetPosition=new L,this._quat=new tn().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Jr,this._sphericalDelta=new Jr,this._scale=1,this._panOffset=new L,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new L,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cm.bind(this),this._onPointerDown=lm.bind(this),this._onPointerUp=hm.bind(this),this._onContextMenu=_m.bind(this),this._onMouseWheel=pm.bind(this),this._onKeyDown=fm.bind(this),this._onTouchStart=mm.bind(this),this._onTouchMove=gm.bind(this),this._onMouseDown=um.bind(this),this._onMouseMove=dm.bind(this),this._interceptControlDown=vm.bind(this),this._interceptControlUp=ym.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jd),this.update(),this.state=le.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Le.copy(e).sub(this.target),Le.applyQuaternion(this._quat),this._spherical.setFromVector3(Le),this.autoRotate&&this.state===le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=an:n>Math.PI&&(n-=an),i<-Math.PI?i+=an:i>Math.PI&&(i-=an),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Le.setFromSpherical(this._spherical),Le.applyQuaternion(this._quatInverse),e.copy(this.target).add(Le),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Le.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Le.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Yo.origin.copy(this.object.position),Yo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yo.direction))<om?this.object.lookAt(this.target):(qd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yo.intersectPlane(qd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>yh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yh||this._lastTargetPosition.distanceToSquared(this.target)>yh?(this.dispatchEvent(jd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?an/60*this.autoRotateSpeed*t:an/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Le.setFromMatrixColumn(e,0),Le.multiplyScalar(-t),this._panOffset.add(Le)}_panUp(t,e){this.screenSpacePanning===!0?Le.setFromMatrixColumn(e,1):(Le.setFromMatrixColumn(e,0),Le.crossVectors(this.object.up,Le)),Le.multiplyScalar(t),this._panOffset.add(Le)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Le.copy(i).sub(this.target);let s=Le.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function lm(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function cm(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function hm(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yd),this.state=le.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function um(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ni.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=le.DOLLY;break;case Ni.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=le.ROTATE}break;case Ni.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=le.PAN}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(xh)}function dm(r){switch(this.state){case le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function pm(r){this.enabled===!1||this.enableZoom===!1||this.state!==le.NONE||(r.preventDefault(),this.dispatchEvent(xh),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(Yd))}function fm(r){this.enabled!==!1&&this._handleKeyDown(r)}function mm(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Ui.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=le.TOUCH_ROTATE;break;case Ui.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=le.TOUCH_PAN;break;default:this.state=le.NONE}break;case 2:switch(this.touches.TWO){case Ui.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=le.TOUCH_DOLLY_PAN;break;case Ui.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=le.TOUCH_DOLLY_ROTATE;break;default:this.state=le.NONE}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(xh)}function gm(r){switch(this._trackPointer(r),this.state){case le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=le.NONE}}function _m(r){this.enabled!==!1&&r.preventDefault()}function vm(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ym(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Jo=class extends Ji{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ln;t.deleteAttribute("uv");let e=new jn({side:qe}),n=new jn,i=new qs(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new oe(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Ds(t,n,6),o=new Oe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new oe(t,ls(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new oe(t,ls(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new oe(t,ls(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new oe(t,ls(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let p=new oe(t,ls(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let d=new oe(t,ls(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ls(r){return new Ws({color:0,emissive:16777215,emissiveIntensity:r})}function Zd(r,t){let e=new Jo,n=new as(t),i=n.fromScene(e,.04);r.environment=i.texture,r.environmentIntensity=.5,e.dispose(),n.dispose();let s=new js(14216447,10389608,1.38),a=new er(16773332,2.35);a.position.set(-10,16,12),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.008,a.shadow.bias=-18e-5,a.shadow.radius=3,a.shadow.blurSamples=8;let o=new er(16771021,.36);o.position.set(6,3.2,8);let l=new er(16774110,.68);l.position.set(11,8,-12),r.add(s,a,a.target,o,l);function c(h){h?(r.environmentIntensity=.36,s.color.setHex(16758136),s.groundColor.setHex(5061436),s.intensity=1.18,a.color.setHex(16749639),a.intensity=2.48,a.position.set(-14,7.2,11),o.color.setHex(16757102),o.intensity=.32,l.color.setHex(16746043),l.intensity=.92):(r.environmentIntensity=.5,s.color.setHex(14216447),s.groundColor.setHex(10389608),s.intensity=1.38,a.color.setHex(16773332),a.intensity=2.35,a.position.set(-10,16,12),o.color.setHex(16771021),o.intensity=.36,l.color.setHex(16774110),l.intensity=.68)}return{key:a,fill:s,bounce:o,rim:l,setMood:c,dispose(){r.environment=null,i.dispose(),a.dispose(),o.dispose(),l.dispose(),r.remove(s,a,a.target,o,l)}}}var xm={"grandma-house":[24,17],"stone-gate":[16,15],"village-pump":[22,18],"general-store":[24,16],barbershop:[22,16],"rice-mill":[-26,18],"market-stall":[24,18],"market-arch":[18,13],"bus-stop":[22,16]};function Jd(r){let[t,e]=(xm[r]||[22,16]).map(ar.degToRad);return new L(Math.sin(t)*Math.cos(e),Math.sin(e),Math.cos(t)*Math.cos(e))}function Kd(r){r.updateMatrixWorld(!0);let t=new Re,e=new L,n=[];r.traverseVisible(m=>{if(!m.isMesh||m.material.transparent&&m.material.opacity<.4)return;let _=m.geometry.attributes.position,M=new Float32Array(_.count*3);for(let b=0;b<_.count;b++)e.fromBufferAttribute(_,b).applyMatrix4(m.matrixWorld),t.expandByPoint(e),e.toArray(M,b*3);n.push([M,m.geometry.index?.array])});let i=t.getSize(new L),s=t.getCenter(new L),a=Math.max(i.x,i.z,i.y*.48)*1.48,o=192,l=new Float32Array(o*o).fill(1/0);for(let[m,_]of n){let M=_?.length??m.length/3;for(let b=0;b<M;b+=3){let S=[0,1,2].map(G=>{let j=3*(_?_[b+G]:b+G);return[(m[j]-s.x)/a*o+o/2,(m[j+2]-s.z)/a*o+o/2,m[j+1]-t.min.y]}),[[E,C,D],[x,T,N],[U,F,P]]=S,z=(T-F)*(E-U)+(U-x)*(C-F);if(!(Math.abs(z)<1e-6))for(let G=Math.max(0,Math.floor(Math.min(C,T,F)));G<=Math.min(o-1,Math.ceil(Math.max(C,T,F)));G++)for(let j=Math.max(0,Math.floor(Math.min(E,x,U)));j<=Math.min(o-1,Math.ceil(Math.max(E,x,U)));j++){let ht=((T-F)*(j+.5-U)+(U-x)*(G+.5-F))/z,ut=((F-C)*(j+.5-U)+(E-U)*(G+.5-F))/z;if(ht<0||ut<0||ht+ut>1)continue;let tt=G*o+j;l[tt]=Math.min(l[tt],D*ht+N*ut+P*(1-ht-ut))}}}let c=()=>{let m=document.createElement("canvas");return m.width=m.height=o,m},h=c(),u=c(),p=h.getContext("2d"),d=u.getContext("2d");for(let[m,_,M]of[[.035,.33,1.65],[.15,.24,4.2],[.4,.15,7.3],[1,.08,10.5]]){let b=p.createImageData(o,o);for(let S=0;S<l.length;S++){let E=Math.max(0,1-l[S]/(a*m));b.data[S*4+3]=255*_*E}p.putImageData(b,0,0),d.filter="blur("+M+"px)",d.drawImage(h,0,0)}let g=new fi(u),f=new Ki({map:g,transparent:!0,depthWrite:!1,toneMapped:!1}),v=new oe(new Xn(a,a),f);return v.rotation.x=-Math.PI/2,v.position.set(s.x,t.min.y-4e-4,s.z),{mesh:v,dispose(){v.removeFromParent(),v.geometry.dispose(),f.dispose(),g.dispose()}}}var $d=new L;function Mm(r){let t=1/0;return r.traverseVisible(e=>{if(!e.isMesh)return;let n=e.geometry.attributes.position;for(let i=0;i<n.count;i++)t=Math.min(t,$d.fromBufferAttribute(n,i).applyMatrix4(e.matrixWorld).y)}),t}function Qd(r,t,e,n=0){r.updateMatrixWorld(!0);let i=r.children[0];if(!i)return;let s=i.worldToLocal(new Re().setFromObject(r).getCenter(new L));i.traverse(o=>{!o.isGroup||o===i||(o.parent===i?o.position.sub(s).multiplyScalar(t).add(s):o.position.multiplyScalar(e))}),i.updateMatrixWorld(!0);let a=i.getWorldScale($d).y||1;for(let o of i.children){if(!o.isGroup||!o.visible)continue;let l=Mm(o);l<n&&(o.position.y+=(n-l)/a,o.updateMatrixWorld(!0))}}var py=2*Math.PI;function tp(r,t){let e=r.width,n=r.height,i=document.createElement("canvas");i.width=e,i.height=n;let s=i.getContext("2d"),a=r.getContext("2d").getImageData(0,0,e,n).data,o=s.createImageData(e,n),l=o.data,c=(h,u)=>a[4*((u%n+n)%n*e+(h%e+e)%e)]/255;for(let h=0;h<n;h++)for(let u=0;u<e;u++){let p=c(u-1,h-1),d=c(u,h-1),g=c(u+1,h-1),f=c(u-1,h),v=c(u+1,h),m=c(u-1,h+1),_=c(u,h+1),M=c(u+1,h+1),b=g+2*v+M-(p+2*f+m),S=m+2*_+M-(p+2*d+g),E=-b*t,C=S*t,D=1,x=1/Math.hypot(E,C,D),T=4*(h*e+u);l[T]=Math.round((E*x*.5+.5)*255),l[T+1]=Math.round((C*x*.5+.5)*255),l[T+2]=Math.round((D*x*.5+.5)*255),l[T+3]=255}return s.putImageData(o,0,0),i}var ee=Math.PI*2,gi=r=>Math.max(0,Math.min(1,r)),mn=r=>(r=gi(r),r*r*(3-2*r));var Bt=(r,t,e)=>{let n=gi((r-t)/(e-t));if(n<=0||n>=1)return 0;if(n<.34){let a=n/.34,o=1.4;return 1+(o+1)*(a-1)**3+o*(a-1)**2}if(n<.56)return 1;let i=(n-.56)/.44,s=1-i*i*(3-2*i);return Math.max(0,s+.08*Math.sin(ee*i)*(1-i))},Vt=(r,t)=>Math.sin(ee*t*r),Mh=r=>new L(...r),Kn='"Nanum Myeongjo","Noto Serif KR","Noto Serif CJK KR","AppleMyungjo","Batang",serif',Be={beige:"#D8C9A8",olive:"#8A8F5A",wood:"#8B5E3C",galv:"#9AA0A3",stone:"#9C907B",rust:"#9A6342",soil:"#B6A083",cream:"#EFE7D2",darkWood:"#5A3E2A"},gt=(r,t={})=>new jn({color:r,roughness:.84,flatShading:!0,...t});function Ct(r,t,e=0,n=0,i=0){let s=new Xe;return s.name=t,s.position.set(e,n,i),r.add(s),s}function $n(r,t,e,n=0,i=0,s=0){let a=typeof e=="object"?e:gt(e),o=new oe(t,a);return o.position.set(n,i,s),o.castShadow=!0,o.receiveShadow=!0,o.name=r.name+"-surface-"+(r.children.length+1),r.add(o),o}var B=(r,t,e,n,i,s=0,a=0,o=0)=>$n(r,new Ln(t,e,n),i,s,a,o),_t=(r,t,e,n,i,s=0,a=0,o=0,l=10)=>$n(r,new $i(t,e,n,l),i,s,a,o),ge=(r,t,e,n,i=0,s=0,a=0,o=8)=>$n(r,new Br(t,e,o),n,i,s,a);function Rt(r,t,e,n,i,s=0,a=0,o=0,l=10,c=5){let h=$n(r,new Wr(1,l,c),i,s,a,o);return h.scale.set(t/2,e/2,n/2),h}function Mt(r,t,e,n,i,s=6,a=n){let o=Mh(t),l=Mh(e),c=l.clone().sub(o),h=o.clone().lerp(l,.5),u=_t(r,a,n,c.length(),i,h.x,h.y,h.z,s);return c.lengthSq()>1e-8&&u.quaternion.setFromUnitVectors(new L(0,1,0),c.normalize()),u}function gn(r,t,e,n,i=14,s=5){return $n(r,new jr(new kr(t.map(Mh)),i,e,s,!1),n)}var Ze=(r,t,e,n=14,i=0,s=0,a=0)=>$n(r,new Hr(t.map(o=>new ot(...o)),n),e,i,s,a),Oi=(r,t,e,n,i=0,s=0,a=0,o=16,l=5)=>$n(r,new Xr(t,e,l,o),n,i,s,a);function Ko(r,t,e,n,i,s=0,a=0,o=0){let l=new Qi;l.moveTo(-t/2,0),l.lineTo(t/2,0),l.lineTo(0,e),l.closePath();let c=new Vr(l,{depth:n,bevelEnabled:!1,steps:1});return c.translate(0,0,-n/2),$n(r,c,i,s,a,o)}function En(r,t,e,n,i,s,a=0,o=0,l=0){let c=Math.max(4,i*2),h=Math.max(.016,n*.65),u=n*.5,p=[],d=[],g=[],f=b=>b%2===0?h:-h;for(let b=0;b<2;b++){let S=b===0?u:-u;for(let E=0;E<=1;E++){let C=(E===0?-.5:.5)*e;for(let D=0;D<=c;D++){let x=D/c,T=(-.5+x)*t;p.push(T,f(D)+S,C),d.push(x,E)}}}let v=c+1,m=0,_=v*2;for(let b=0;b<c;b++){let S=m+b,E=m+b+1,C=m+v+b,D=m+v+b+1;g.push(S,C,D,S,D,E);let x=_+b,T=_+b+1,N=_+v+b,U=_+v+b+1;g.push(x,U,N,x,T,U),g.push(S,E,T,S,T,x),g.push(C,U,D,C,N,U)}g.push(m,_,_+v,m,_+v,m+v),g.push(m+c,m+v+c,_+v+c,m+c,_+v+c,_+c);let M=new ce;return M.setAttribute("position",new wt(p,3)),M.setAttribute("uv",new wt(d,2)),M.setIndex(g),M.computeVertexNormals(),$n(r,M,s,a,o,l)}function bh(r,t,e,n=.08,i=10,s=8,a,o=0,l=0,c=0){let h=[],u=[],p=[];for(let f=0;f<=s;f++){let v=f/s,m=(v-.5)*e;for(let _=0;_<=i;_++){let M=_/i,b=(M-.5)*t,S=Math.sin(M*Math.PI)*Math.sin(v*Math.PI),E=.01*Math.sin(M*Math.PI*5)*Math.sin(v*Math.PI),C=-n*S+E;h.push(b,C,m),u.push(M,v)}}let d=i+1;for(let f=0;f<s;f++)for(let v=0;v<i;v++){let m=f*d+v,_=m+1,M=m+d,b=M+1;p.push(m,M,b,m,b,_)}let g=new ce;return g.setAttribute("position",new wt(h,3)),g.setAttribute("uv",new wt(u,2)),g.setIndex(p),g.computeVertexNormals(),$n(r,g,a,o,l,c)}function Je(){return null}function me(r,t=256,e={}){let n=document.createElement("canvas");n.width=n.height=t,r(n.getContext("2d"),t);let i=new fi(n);return i.colorSpace=e.linear?Fn:Fe,e.repeat&&(i.wrapS=i.wrapT=Ci,i.repeat.set(e.repeat[0],e.repeat[1])),i.anisotropy=e.anisotropy??4,i.needsUpdate=!0,i}var $t=r=>{let t=Math.max(0,Math.min(255,Math.round(r*255)));return`rgb(${t},${t},${t})`};function Bi(r,t,e,n,i={}){let s=i.repeat?{repeat:i.repeat}:{},a=me(t,r,s),o=me(e,r,{...s,linear:!0}),l=me(n,r,{...s,linear:!0}),c=tp(l.image,i.normalStrength??1.5),h=new fi(c);h.colorSpace=Fn,i.repeat&&(h.wrapS=h.wrapT=Ci,h.repeat.set(i.repeat[0],i.repeat[1])),h.anisotropy=8,h.needsUpdate=!0;let u=i.normalScale??.65;return new jn({color:i.tint??"#ffffff",map:a,roughnessMap:o,bumpMap:l,bumpScale:i.bumpScale??.018,normalMap:h,normalScale:new ot(u,u),roughness:1,metalness:i.metalness??0,flatShading:i.flatShading??!0,...i.props||{}})}function Eh(r){let t=r>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ep(r,t,e){let n=Eh(e),i=2+Math.floor(n()*2);for(let s=0;s<i;s++){let a=t*(.15+.7*n()),o=t*(.1+.6*n()),l=Math.PI*(.25+.5*n());r.beginPath(),r.moveTo(a,o);let c=2+Math.floor(n()*3);for(let h=0;h<c;h++){l+=(n()-.5)*1.4;let u=8+n()*22;a+=Math.cos(l)*u,o+=Math.sin(l)*u,r.lineTo(a,o)}r.stroke()}}var Sm=0;function Qn(r="#DED0B2",t="#B5A37D",e={}){let n=9173+7919*Sm++;return Bi(256,(i,s)=>{i.fillStyle=r,i.fillRect(0,0,s,s);for(let o=0;o<48;o++)i.fillStyle=o%3===0?"#EFE5CC":t,i.globalAlpha=.08+o%5*.03,i.beginPath(),i.arc(o*53%s,o*89%s,12+o%7*8,0,ee),i.fill();i.globalAlpha=.14,i.fillStyle=t;for(let o=0;o<14;o++){let l=(o*23+7)%s;i.fillRect(l,0,2+o%3,24+o%5*14)}i.globalAlpha=.24,i.strokeStyle="#8F7E5F",i.lineWidth=1.2,ep(i,s,n),i.globalAlpha=1;let a=i.createLinearGradient(0,s*.72,0,s);a.addColorStop(0,"rgba(95, 82, 62, 0)"),a.addColorStop(1,"rgba(95, 82, 62, 0.34)"),i.fillStyle=a,i.fillRect(0,s*.72,s,s*.28)},(i,s)=>{i.fillStyle=$t(.9),i.fillRect(0,0,s,s);for(let a=0;a<42;a++)i.fillStyle=$t(.84+a%4*.03),i.beginPath(),i.arc(a*47%s,a*71%s,14+a%5*6,0,ee),i.fill();i.fillStyle=$t(.96),i.fillRect(0,s*.84,s,s*.16)},(i,s)=>{i.fillStyle=$t(.5),i.fillRect(0,0,s,s);for(let a=0;a<180;a++)i.fillStyle=$t(a%2===0?.62:.38),i.fillRect(a*37%s,a*59%s,3+a%4,2+a%3);i.strokeStyle=$t(.18),i.lineWidth=2,ep(i,s,n)},{bumpScale:.018,...e})}function he(r="#8B5E3C",t="#5C3A21",e={}){let n=e.planks??6;return Bi(256,(i,s)=>{let a=s/n;for(let o=0;o<n;o++)i.fillStyle=r,i.fillRect(0,o*a,s,a),i.fillStyle=o%2===0?"rgba(255,240,210,0.06)":"rgba(40,22,10,0.08)",i.fillRect(0,o*a,s,a);i.strokeStyle=t;for(let o=0;o<34;o++){i.globalAlpha=.18+o%4*.06,i.lineWidth=1.5+o%3;let l=o/34*s;i.beginPath(),i.moveTo(0,l),i.bezierCurveTo(s*.33,l+Math.sin(o)*7,s*.66,l-Math.cos(o)*7,s,l),i.stroke()}i.globalAlpha=1;for(let o=0;o<n;o++)i.fillStyle="rgba(38,22,12,0.45)",i.fillRect(0,o*a,s,2.5),i.fillStyle="rgba(235,210,175,0.14)",i.fillRect(0,o*a+2.5,s,2)},(i,s)=>{i.fillStyle=$t(.78),i.fillRect(0,0,s,s);let a=s/n;for(let o=0;o<28;o++){i.strokeStyle=$t(.68+o%3*.07),i.lineWidth=2;let l=o/28*s;i.beginPath(),i.moveTo(0,l),i.lineTo(s,l),i.stroke()}for(let o=0;o<n;o++)i.fillStyle=$t(.94),i.fillRect(0,o*a,s,3)},(i,s)=>{i.fillStyle=$t(.54),i.fillRect(0,0,s,s);let a=s/n;for(let o=0;o<34;o++){i.strokeStyle=$t(o%2?.64:.44),i.lineWidth=1.5;let l=o/34*s;i.beginPath(),i.moveTo(0,l),i.bezierCurveTo(s*.35,l+Math.sin(o)*6,s*.7,l-Math.cos(o)*6,s,l),i.stroke()}for(let o=0;o<n;o++)i.fillStyle=$t(.18),i.fillRect(0,o*a,s,3)},{bumpScale:.02,...e})}function np(r="#2E6896",t="#8C5435",e={}){return Bi(256,(n,i)=>{let s=n.createLinearGradient(0,0,0,i);s.addColorStop(0,r),s.addColorStop(.5,r),s.addColorStop(1,new Pt(r).multiplyScalar(.8).getStyle()),n.fillStyle=s,n.fillRect(0,0,i,i);for(let a=0;a<22;a++)n.fillStyle="rgba(220, 232, 240, 0.08)",n.beginPath(),n.arc(a*61%i,a*43%(i*.7),10+a%5*6,0,ee),n.fill();for(let a=0;a<10;a++){let o=(a*29+11)%i;n.fillStyle=t,n.globalAlpha=.28+a%3*.12,n.fillRect(o,i*.55+a%4*14,5+a%4*3,28+a%3*16)}n.globalAlpha=.22,n.fillStyle="#7C8556";for(let[a,o,l]of[[.18,.74,14],[.62,.81,18],[.86,.69,11]])n.beginPath(),n.ellipse(i*a,i*o,l*1.6,l,0,0,ee),n.fill();n.globalAlpha=.25,n.fillStyle="#5D6641",n.fillRect(0,i*.88,i,i*.12)},(n,i)=>{n.fillStyle=$t(.9),n.fillRect(0,0,i,i);for(let s=0;s<10;s++)n.fillStyle=$t(.95),n.fillRect((s*29+11)%i,i*.55+s%4*14,7,36);n.fillStyle=$t(.55);for(let s=0;s<14;s++)n.fillRect(s*41%i,s*23%i,10,4)},(n,i)=>{n.fillStyle=$t(.5),n.fillRect(0,0,i,i);for(let s=0;s<120;s++)n.fillStyle=$t(s%2?.62:.36),n.fillRect(s*31%i,s*47%i,3,6)},{bumpScale:.016,metalness:.02,...e})}function ip(r="#965840",t="#BFB39B",e={}){return Bi(256,(n,i)=>{n.fillStyle=t,n.fillRect(0,0,i,i);let s=8,a=4,o=i/s,l=i/a;for(let h=0;h<s;h++){let u=h%2*(l*.5);for(let p=-1;p<=a;p++)n.fillStyle=(h+p)%3===0?"#7E4531":(h*3+p)%4===0?"#A56348":r,n.fillRect(p*l+u+3,h*o+3,l-6,o-6)}let c=n.createLinearGradient(0,0,0,i*.32);c.addColorStop(0,"rgba(35,30,26,0.34)"),c.addColorStop(1,"rgba(35,30,26,0)"),n.fillStyle=c,n.fillRect(0,0,i,i*.32)},(n,i)=>{n.fillStyle=$t(.95),n.fillRect(0,0,i,i);let s=8,a=4,o=i/s,l=i/a;for(let c=0;c<s;c++){let h=c%2*(l*.5);for(let u=-1;u<=a;u++)n.fillStyle=$t(.8+(c+u)%3*.04),n.fillRect(u*l+h+3,c*o+3,l-6,o-6)}},(n,i)=>{n.fillStyle=$t(.22),n.fillRect(0,0,i,i);let s=8,a=4,o=i/s,l=i/a;for(let c=0;c<s;c++){let h=c%2*(l*.5);for(let u=-1;u<=a;u++)n.fillStyle=$t(.76),n.fillRect(u*l+h+3,c*o+3,l-6,o-6)}},{bumpScale:.025,...e})}function rp(r="#DFD7C4",t="#9D9584",e=8,n=6,i={}){return Bi(256,(s,a)=>{s.fillStyle=t,s.fillRect(0,0,a,a);let o=a/e,l=a/n;for(let h=0;h<n;h++)for(let u=0;u<e;u++)s.fillStyle=(u+h)%3===0?"#D4CCB7":(u*2+h)%5===0?"#EAE3D2":r,s.fillRect(u*o+2.5,h*l+2.5,o-5,l-5);let c=s.createLinearGradient(0,a*.72,0,a);c.addColorStop(0,"rgba(70,62,48,0)"),c.addColorStop(1,"rgba(70,62,48,0.22)"),s.fillStyle=c,s.fillRect(0,a*.72,a,a*.28)},(s,a)=>{s.fillStyle=$t(.92),s.fillRect(0,0,a,a);let o=a/e,l=a/n;for(let c=0;c<n;c++)for(let h=0;h<e;h++)s.fillStyle=$t(.34+(h+c)%3*.04),s.fillRect(h*o+2.5,c*l+2.5,o-5,l-5)},(s,a)=>{s.fillStyle=$t(.2),s.fillRect(0,0,a,a);let o=a/e,l=a/n;for(let c=0;c<n;c++)for(let h=0;h<e;h++)s.fillStyle=$t(.75),s.fillRect(h*o+2.5,c*l+2.5,o-5,l-5)},{bumpScale:.018,...i})}function sp(r="#B29F81",t="#877D6C",e={}){return Bi(256,(n,i)=>{n.fillStyle=r,n.fillRect(0,0,i,i);let s=Eh(4021),a=["#797062",t,"#9B917E","#8A8171"],o=6;for(;o<i;){let l=26+s()*14,c=-s()*20;for(;c<i;){let h=30+s()*26;n.fillStyle=a[Math.floor(s()*4)],n.beginPath(),n.ellipse(c+h/2,o+l/2,h/2-2.5,l/2-2.5,(s()-.5)*.3,0,ee),n.fill(),n.fillStyle="rgba(255,248,230,0.10)",n.beginPath(),n.ellipse(c+h/2-3,o+l/2-4,h/3,l/5,0,0,ee),n.fill(),c+=h}o+=l}n.fillStyle="rgba(84, 96, 52, 0.26)",n.fillRect(0,i*.82,i,i*.18)},(n,i)=>{n.fillStyle=$t(.93),n.fillRect(0,0,i,i);for(let s=0;s<36;s++)n.fillStyle=$t(.84+s%3*.04),n.beginPath(),n.arc(s*67%i,s*43%i,12,0,ee),n.fill()},(n,i)=>{n.fillStyle=$t(.35),n.fillRect(0,0,i,i);for(let s=0;s<36;s++)n.fillStyle=$t(.72),n.beginPath(),n.ellipse(s*67%i,s*43%i,13+s%5*3,9+s%4*3,0,0,ee),n.fill()},{bumpScale:.024,...e})}function ap(r="#2B857D",t={}){return Bi(256,(e,n)=>{e.fillStyle=r,e.fillRect(0,0,n,n),e.strokeStyle="rgba(255,255,255,0.08)",e.lineWidth=1;for(let s=0;s<n;s+=8)e.beginPath(),e.moveTo(s,0),e.lineTo(s,n),e.stroke(),e.beginPath(),e.moveTo(0,s),e.lineTo(n,s),e.stroke();e.strokeStyle="rgba(18, 52, 48, 0.18)",e.lineWidth=3;for(let s=0;s<5;s++)e.beginPath(),e.moveTo(0,30+s*48),e.lineTo(n,45+s*46),e.stroke();let i=e.createLinearGradient(0,n*.78,0,n);i.addColorStop(0,"rgba(92, 82, 64, 0)"),i.addColorStop(1,"rgba(92, 82, 64, 0.28)"),e.fillStyle=i,e.fillRect(0,n*.78,n,n*.22)},(e,n)=>{e.fillStyle=$t(.68),e.fillRect(0,0,n,n),e.fillStyle=$t(.88),e.fillRect(0,n*.84,n,n*.16)},(e,n)=>{e.fillStyle=$t(.5),e.fillRect(0,0,n,n),e.strokeStyle=$t(.62),e.lineWidth=1;for(let i=0;i<n;i+=8)e.beginPath(),e.moveTo(i,0),e.lineTo(i,n),e.stroke(),e.beginPath(),e.moveTo(0,i),e.lineTo(n,i),e.stroke()},{bumpScale:.012,props:{side:Pe},...t})}function Ee(r="#969C9F",t={}){return Bi(256,(e,n)=>{e.fillStyle=r,e.fillRect(0,0,n,n);for(let i=0;i<70;i++)e.fillStyle=i%2===0?"rgba(235,240,244,0.09)":"rgba(65,70,74,0.08)",e.fillRect(i*37%n,i*53%n,10+i%5*3,10+i%4*3);for(let i=0;i<8;i++)e.fillStyle="rgba(146, 86, 48, 0.32)",e.fillRect((i*34+9)%n,i*41%n,4+i%3,26+i%4*14)},(e,n)=>{e.fillStyle=$t(.48),e.fillRect(0,0,n,n);for(let i=0;i<8;i++)e.fillStyle=$t(.86),e.fillRect((i*34+9)%n,i*41%n,6,30)},(e,n)=>{e.fillStyle=$t(.5),e.fillRect(0,0,n,n);for(let i=0;i<60;i++)e.fillStyle=$t(i%2?.58:.42),e.fillRect(i*37%n,i*53%n,8,8)},{bumpScale:.012,metalness:t.metalness??.34,...t})}function op(r="#D45D2A",t="#EFE7D2",e=8){return me((n,i)=>{let s=i/e;for(let a=0;a<e;a++)n.fillStyle=a%2===0?r:t,n.fillRect(a*s,0,s+1,i);n.fillStyle="rgba(65, 45, 25, 0.16)",n.fillRect(0,i*.78,i,i*.22)})}function lp(){return me((r,t)=>{r.fillStyle="#EFE7D2",r.fillRect(0,0,t,t);let e=[["#CC3333",0],["#2E5E99",.34],["#CC3333",.68],["#2E5E99",1.02]];for(let[n,i]of e){r.fillStyle=n;let s=i*t;r.beginPath(),r.moveTo(s-t*.25,0),r.lineTo(s-t*.08,0),r.lineTo(s+t*.38,t),r.lineTo(s+t*.21,t),r.closePath(),r.fill()}})}function bm(r,t={}){let{bg:e="#EFE7D2",fg:n="#2B241D",border:i="#5A3E2A",vertical:s=!1,sub:a=""}=t;return me((o,l)=>{o.fillStyle=e,o.fillRect(0,0,l,l),o.fillStyle="rgba(130, 100, 65, 0.08)",o.fillRect(0,0,l,l*.16),o.fillRect(0,l*.84,l,l*.16),o.fillStyle="rgba(60, 42, 26, 0.06)";for(let c=44;c<l;c+=52)o.fillRect(0,c,l,2);for(let[c,h]of[[18,18],[l-18,18],[18,l-18],[l-18,l-18]]){let u=o.createRadialGradient(c,h,2,c,h,24);u.addColorStop(0,"rgba(130, 68, 32, 0.35)"),u.addColorStop(1,"rgba(130, 68, 32, 0)"),o.fillStyle=u,o.beginPath(),o.arc(c,h,24,0,ee),o.fill()}if(o.strokeStyle=i,o.lineWidth=11,o.strokeRect(10,10,l-20,l-20),o.lineWidth=3,o.strokeRect(22,22,l-44,l-44),o.textAlign="center",o.textBaseline="middle",s){let c=[...r],h=(l-64)/Math.max(1,c.length),u=Math.min(82,Math.floor(h*.85));o.font=`900 ${u}px ${Kn}`,c.forEach((p,d)=>{o.fillStyle="rgba(0,0,0,0.22)",o.fillText(p,l*.5+2,38+h*(d+.5),l-60),o.fillStyle=n,o.fillText(p,l*.5,36+h*(d+.5),l-60)})}else{o.save(),o.scale(1,a?1.35:1.72);let c=[...r].length,h=c<=3?68:c===4?54:44;o.font=`900 ${h}px ${Kn}`;let u=[...r],p=Eh([...r].reduce((_,M)=>_*31+M.charCodeAt(0),7)),d=u.map(_=>o.measureText(_).width),g=d.reduce((_,M)=>_+M,0),f=Math.min(1,(l-56)/g),v=a?l*.31:l*.295,m=l*.5-g*f/2;u.forEach((_,M)=>{let b=m+d[M]*f/2;m+=d[M]*f;let S=(p()-.5)*.052,E=1+(p()-.5)*.08;o.save(),o.translate(b,v),o.rotate(S),o.scale(f*E,E),o.fillStyle="rgba(0,0,0,0.22)",o.fillText(_,2,2),o.fillStyle=n,o.fillText(_,0,0),o.restore()}),o.restore(),a&&(o.fillStyle=n,o.font=`700 22px ${Kn}`,o.fillText(a,l*.5,l*.78,l-60))}})}function Te(r,t,e,n,i,s={},a=0,o=0,l=0){let c=Ct(r,"sign-"+t,a,o,l),h=s.frame??Be.darkWood;B(c,e,n,i,h,0,0,0);let u=.036,p=i*.5+.008;B(c,e+.02,u,.026,h,0,n/2-u/2,p),B(c,e+.02,u,.026,h,0,-n/2+u/2,p),B(c,u,n,.026,h,-e/2+u/2,0,p),B(c,u,n,.026,h,e/2-u/2,0,p);let d=gt("#ffffff",{map:bm(t,s),roughness:.72});B(c,e-.05,n-.05,.008,d,0,0,i*.5+.003);for(let g of[-1,1])for(let f of[-1,1])Rt(c,.026,.026,.022,Be.rust,g*(e*.44),f*(n*.41),i*.5+.01,6,3);return c}function cp(r,t,e,n,i,s,a,o=0,l=0,c=0){let h=Ct(r,"win",o,l,c),u=gt("#4c6068",{roughness:.24,metalness:.12});a?.(u,"#ffbe62",.92,"#2b3338",.06),B(h,t-.05,e-.05,.02,u,0,0,-.014);let p=.05;B(h,t,p,.075,s,0,e/2-p/2,.012),B(h,t,p,.075,s,0,-e/2+p/2,.012),B(h,p,e,.075,s,-t/2+p/2,0,.012),B(h,p,e,.075,s,t/2-p/2,0,.012);for(let d=1;d<n;d++){let g=-t/2+t*d/n;B(h,.024,e-p,.04,s,g,0,.008)}for(let d=1;d<i;d++){let g=-e/2+e*d/i;B(h,t-p,.024,.04,s,0,g,.008)}return B(h,t+.1,.055,.13,s,0,-e/2-.018,.04),h}function _e(r,t=0,e=0,n=0,i=1){let s=Ct(r,"tuft",t,e,n);return[[-.04,.13,.02,"#7E8552"],[.03,.16,-.02,"#8A8F5A"],[.01,.11,.04,"#6F7748"],[-.02,.1,-.03,"#919560"]].forEach(([o,l,c,h])=>{Mt(s,[0,0,0],[o*i,l*i,c*i],.016*i,h,4,.002)}),s}function vt(r,t=.08){let e=r.geometry,n=e.attributes.position,i=[];for(let s=0;s<n.count;s++){let a=1-t*(.5+.5*Math.sin(n.getX(s)*163+n.getY(s)*91+n.getZ(s)*67));i.push(a,a,a)}return e.setAttribute("color",new wt(i,3)),Array.isArray(r.material)?r.material=r.material.map(s=>{let a=s.clone();return a.vertexColors=!0,a}):(r.material=r.material.clone(),r.material.vertexColors=!0),r}var Sh=new WeakMap;function hp(r,t=60){let e=Sh.get(r);if(!e||!Number.isInteger(t)||t<1)throw new RangeError("Expected a live building API and positive integer steps");return e(t)}function ze(r,t={}){let e=new Xe;e.name=r;let n=Ct(e,"motion"),i={},s=[];function a(c,h=n,u=0,p=0,d=0){return i[c]=Ct(h,c,u,p,d)}function o(c,h="#ffbe66",u=.85,p="#000000",d=0){let g=new Pt(p),f=new Pt(h);return c.emissive.copy(g),c.emissiveIntensity=d,s.push({material:c,dayColor:g,dayIntensity:d,duskColor:f,duskIntensity:u}),c}function l(c,h){let u=[],p=new Set,d=new Set,g=new Set,f=0;n.traverse(N=>{if(N.isGroup&&u.push([N,N.position.clone(),N.quaternion.clone(),N.scale.clone()]),!!N.isMesh){p.add(N.geometry),f+=(N.geometry.index?.count??N.geometry.attributes.position.count)/3;for(let U of[].concat(N.material)){d.add(U);for(let F of Object.values(U))F?.isTexture&&g.add(F)}}});let v=0,m=null,_=null,M=!1,b=0,S=[...d].filter(N=>N.color).map(N=>[N,N.color.clone(),N.emissive?.clone(),N.emissiveIntensity]),E=!1;function C(N,U,F){for(let[P,z,G,j]of u)P.position.copy(z),P.quaternion.copy(G),P.scale.copy(j);if(F||E)for(let[P,z,G,j]of S)P.color.copy(z),G&&(P.emissive.copy(G),P.emissiveIntensity=j);else for(let P of S)P[1].copy(P[0].color),P[2]&&(P[2].copy(P[0].emissive),P[3]=P[0].emissiveIntensity);E=F,h(N,U,F),n.position.y+=b}let D={root:e,parts:i,triangles:Math.round(f),idleEnabled:t.idle!==!1,update(N){M||!Number.isFinite(N)||N<0||(D.idleEnabled&&(v+=N),m!==null&&(m+=N,m>=c&&(m=null,_?.(),_=null)),C(D.idleEnabled?v:0,m===null?0:m/c,m!==null))},playGag(){if(M)return Promise.resolve();_?.(),m=0;let N=new Promise(U=>{_=U});return D.update(0),N},stopGag(){M||(m=null,_?.(),_=null,D.update(0))},dispose(){Sh.delete(D),M=!0,_?.(),_=null,e.removeFromParent();for(let N of[...p,...d,...g])N.dispose()}};e.userData.sculptRuntime={parts:Object.keys(i),front:"+Z",metersPerUnit:1,category:"building"},e.userData.nightLights=s,D.update(0),e.updateMatrixWorld(!0);let x=new L,T=1/0;return e.traverseVisible(N=>{if(!N.isMesh||N.material.depthWrite===!1||N.material.transparent&&N.material.opacity<.4)return;let U=N.geometry.attributes.position;for(let F=0;F<U.count;F++)T=Math.min(T,x.fromBufferAttribute(U,F).applyMatrix4(N.matrixWorld).y)}),b=Number.isFinite(T)&&T<0?-T:0,Sh.set(D,N=>{let U=new Re,F=1/0;try{for(let P=0;P<=N;P++)C(0,P/N,!0),e.updateWorldMatrix(!0,!0),U.makeEmpty(),e.traverseVisible(z=>{if(!z.isMesh||z.material.depthWrite===!1||z.material.transparent&&z.material.opacity<.4)return;let G=z.geometry.attributes.position;for(let j=0;j<G.count;j++)U.expandByPoint(x.fromBufferAttribute(G,j).applyMatrix4(z.matrixWorld))}),U.isEmpty()||(F=Math.min(F,U.min.y))}finally{D.update(0),e.updateWorldMatrix(!0,!0)}return F}),console.info(r,D.triangles,"triangles"),D.update(0),D}return{root:e,stage:n,parts:i,part:a,nightLights:s,addLight:o,finish:l}}function up(r={}){let{stage:t,part:e,addLight:n,finish:i}=ze("grandma-house",r);Je(t,7.2,5.3,0,-.08,.24);let s=np("#4D6F88","#8C5234"),a=Qn("#DED0B2","#B5A37D"),o=he("#855836","#56361F",{planks:6}),l=he("#4D3422","#2E1E13",{planks:4}),c=gt("#968B78",{roughness:.92}),h=Ee("#9AA0A3"),u=ip("#97573E","#BDB29C"),p=e("foundation");vt(B(p,5.92,.24,3.72,c,0,.12,-.2),.14);for(let P=0;P<6;P++){let z=-2.4+P*.96;vt(B(p,.68,.08,.13,"#877C6A",z,.08,1.66),.16)}vt(B(p,1.54,.16,.58,"#9B9281",.65,.08,2.28),.15);for(let P of[-.11,.11]){let z=Ct(p,"gomusin",.65+P,.165,2.28);z.rotation.y=P<0?.12:-.09,Ze(z,[[.01,0],[.044,.012],[.048,.045],[.036,.052]],"#1F2022",8,0,.01,0).scale.set(1,.75,2.35),Rt(z,.058,.025,.14,"#3B3936",0,.024,-.015,7,3)}for(let[P,z]of[[-2.94,1.68],[2.94,1.68],[-2.88,-2.06],[2.88,-2.06],[-.18,2.4]])_e(p,P,0,z,1.1);let d=e("walls",t,0,.24,-.2);vt(B(d,5.6,2.12,3.4,a,0,1.06,0),.06);let g=Ko(d,3.4,.98,5.6,a,0,2.12,0);g.rotation.y=Math.PI/2,vt(g,.06);for(let P of[-2.78,-.75,2.78])B(d,.14,2.14,.14,l,P,1.07,1.68);for(let P of[-2.78,0,2.78])B(d,.14,2.14,.14,l,P,1.07,-1.68);B(d,5.74,.12,.15,l,0,2.08,1.68),B(d,5.74,.12,.15,l,0,.08,1.68),B(d,.36,.22,.02,"#A78763",-2.18,.42,1.71),B(d,.26,.18,.02,"#9C7E5C",2.28,.65,1.71),B(d,.22,.3,.1,h,2.78,1.46,1.78),B(d,.11,.1,.02,"#3D4849",2.78,1.5,1.83);for(let P of[1.86,1.98])_t(d,.032,.032,.04,"#EDE7D4",2.86,P,1.75,8);let f=gt("#4c3d2e",{roughness:.9});n(f,"#ffb85c",1.25,"#3b3024",.05),B(d,1.8,1.48,.14,f,.65,.96,1.63),B(d,1.96,1.58,.1,l,.65,.96,1.67),B(d,1.92,.04,.09,l,.65,1.74,1.72),B(d,1.92,.04,.09,l,.65,.2,1.72);let v=e("maru",t,.65,0,1.82);for(let P of[-1.52,-.52,.52,1.52])B(v,.11,.4,.11,l,P,.2,.22),B(v,.16,.07,.16,c,P,.035,.22);B(v,3.24,.18,.04,l,0,.16,.26),B(v,3.4,.06,.74,o,0,.39,0);for(let P=0;P<4;P++)B(v,3.38,.012,.012,l,0,.422,-.24+P*.16);vt(B(v,1.36,.015,.58,"#CBB881",.72,.428,.02),.08),Rt(v,.42,.06,.4,"#A8423B",.98,.455,.04,8,3),Ze(v,[[.01,0],[.075,.01],[.08,.07],[.045,.12],[.055,.135]],"#D6A438",10,.42,.44,.06);let m=gt("#F4EDE0",{roughness:.88});n(m,"#ffd382",.72,"#000000",0);let _=(P,z,G)=>{let j=e(P,t,z,1.2,G),ht=.9,ut=1.52,tt=.065;B(j,ht,tt,.046,l,0,ut/2-tt/2,0),B(j,ht,tt*1.4,.046,l,0,-ut/2+tt*.7,0),B(j,tt,ut,.046,l,-ht/2+tt/2,0,0),B(j,tt,ut,.046,l,ht/2-tt/2,0,0),B(j,ht-tt*1.8,ut-tt*2.2,.014,m,0,.01,0);for(let H=-1;H<=1;H++)B(j,.016,ut-tt*2.2,.024,l,H*.2,.01,0);for(let H=-2;H<=2;H++)B(j,ht-tt*1.8,.016,.024,l,0,H*.23+.02,0);return Oi(j,.025,.006,"#C49A45",-.32,-.05,.032,8,4),j};_("doorL",.22,1.51);let M=_("doorR",1.08,1.55),b=e("window",t,-1.76,1.38,1.52);cp(b,1.28,.96,4,3,"#4C3422",n,0,0,0);let S=e("roof",t,0,2.36,-.2),E=Math.atan2(.98,1.7),C=Ct(S,"pitchF",0,.56,1.08);C.rotation.x=E,vt(En(C,6.48,2.6,.048,15,s,0,0,0),.09),B(C,.2,.08,.11,u,2.75,.06,.88),B(C,.2,.08,.11,u,2.48,.06,.94);let D=Ct(S,"pitchB",0,.56,-1.08);D.rotation.x=-E,vt(En(D,6.48,2.6,.048,15,s,0,0,0),.09),vt(B(S,6.54,.11,.24,"#3D5A70",0,1.05,0),.08);for(let P of[-3.16,3.16]){let z=B(S,.06,.11,2.52,l,P,.48,1.04);z.rotation.x=E;let G=B(S,.06,.11,2.52,l,P,.48,-1.04);G.rotation.x=-E}for(let P=0;P<9;P++){let z=-2.88+P*.72,G=B(S,.075,.09,.74,l,z,.05,1.92);G.rotation.x=E}B(S,6.48,.075,.095,h,0,-.18,2.24),_t(S,.036,.036,2.2,h,3.06,-1.25,2.16,8);let x=e("eavesProps",t,-1.75,2.18,1.98),T=1.8;Mt(x,[-.52,0,0],[.52,0,0],.012,"#8F7B58",5);for(let P=0;P<5;P++){let z=-.44+P*.14,G=ge(x,.025,.14,"#B93424",z,-.11,0,6);G.rotation.z=Math.PI+(P%2?.12:-.12)}for(let P=0;P<3;P++){let z=.22+P*.14,G=_t(x,.024,.034,.18,"#DFB442",z,-.13,0,7);G.rotation.z=(P-1)*.08}let N=e("chimney",t,3.04,0,-.58);vt(B(N,.56,.76,.62,c,0,.38,0),.14),B(N,.32,.34,.08,"#3B3631",0,.24,.3),B(N,.24,.24,.04,"#59524B",0,.21,.34);for(let P=0;P<3;P++)for(let z=0;z<3-P%2;z++){let G=-.12+z*.13+(P%2?.06:0),j=.07+P*.1,ht=_t(N,.055,.055,.42,z%2?"#7E5434":"#6A4428",G,j,.76,7);ht.rotation.z=Math.PI/2}vt(B(N,.42,2.52,.42,u,0,1.98,0),.08),B(N,.5,.08,.5,"#8C8170",0,3.26,0);let U=Ct(N,"chimneyCap",0,3.4,0);for(let P of[-.15,.15])_t(U,.016,.016,.14,h,P,-.06,0,6);ge(U,.3,.13,h,0,.04,0,8);let F=[];for(let P=0;P<6;P++){let z=Ct(N,"smoke"+P,0,3.38,0),G=gt("#DDD8CE",{transparent:!0,depthWrite:!1,opacity:.4});Rt(z,.4,.32,.4,G,0,0,0,7,4),F.push([z,G])}return i(2.5,(P,z,G)=>{if(x.scale.setScalar(T),x.rotation.z=.035*Vt(P,.45)+.14*Bt(z,.12,.85)*Vt(z,2.6),x.rotation.x=.025*Vt(P+.4,.38),!G)F.forEach(([j,ht],ut)=>{let tt=(P*.28+ut/6)%1;j.visible=ut<3,j.visible&&(j.position.set(tt*.18,3.38+tt*.95,tt*.08),j.scale.setScalar(.45+tt*1.15),ht.opacity=.42*(1-tt)*Math.sin(tt*Math.PI))});else{let j=Bt(z,.08,.88);M.position.x=1.08-.68*mn(Math.min(1,j*1.25));let ht=Bt(z,.62,.9);U.position.y=3.4+ht*.24,U.rotation.z=ht*.36;let ut=Bt(z,.6,.86)*Math.abs(Vt(z,3));S.position.y=2.36+ut*.04,S.scale.set(1+ut*.012,1-ut*.025,1+ut*.012),F.forEach(([tt,H],Y)=>{let q=[.06,.18,.3,.42,.54,.65][Y],et=Y===5?.32:.26,st=(z-q)/et;tt.visible=st>0&&st<1,tt.visible&&(tt.position.set(st*.22,3.38+st*(Y===5?1.55:1.05),st*.12),tt.scale.setScalar(.55+st*(Y===5?2.8:1.5)),H.opacity=.62*(1-st))})}})}function dp(r={}){let{stage:t,part:e,addLight:n,finish:i}=ze("stone-gate",r);Je(t,6.2,1.8,0,0,.22);let s=gt("#3E7C59",{roughness:.64,metalness:.22}),a=gt(Be.rust,{roughness:.86,metalness:.2}),o=Qn("#ACA493","#8B816F"),l=sp("#B39F82","#867C6B"),c=gt("#575B5F",{roughness:.85}),h=he("#8B603C","#5C3C23",{planks:3}),u=(E,C,D)=>{let x=e(E,t,C,0,0);vt(B(x,1.78,1.48,.44,l,0,.74,0),.1);let T=["#8F8676","#9D9382","#7E7668","#A69C8B"];for(let F=0;F<4;F++)for(let P=0;P<5;P++){let z=-.68+P*.34+(F%2?.08:-.05),G=.2+F*.33,j=(F*7+P*3)%5,ht=_t(x,.13,.16,.24,T[(F+P)%4],z,G,P%2?.15:-.15,6);ht.scale.set(.95+j*.1,.7+j*2%5*.08,1.04),ht.rotation.z=((F*3+P)%5-2)*.12,vt(ht,.14)}B(x,1.82,.04,.48,"#D6D0C0",0,1.49,0);let N=B(x,1.88,.065,.36,c,0,1.55,.14);N.rotation.x=.22;let U=B(x,1.88,.065,.36,c,0,1.55,-.14);U.rotation.x=-.22,B(x,1.9,.08,.14,"#4B4E52",0,1.61,0);for(let F=0;F<12;F++){let P=-.83+F*.15;_t(x,.036,.04,.64,F%2?"#5E6266":"#55595D",P,1.585,0,7).rotation.x=Math.PI/2,_t(x,.042,.042,.02,"#4A4D50",P,1.585,.32,7).rotation.x=Math.PI/2}return _e(x,D*.62,0,.28,1.15),_e(x,-D*.45,0,.26,.95),x};u("wallL",-1.9,-1),u("wallR",1.9,1);let p=e("pillarL",t,-.94,0,0);vt(B(p,.32,1.98,.36,o,0,.99,0),.1),B(p,.4,.08,.44,"#8E8677",0,2.02,0),ge(p,.22,.16,"#867E6F",0,2.14,0,4).rotation.y=Math.PI/4,Te(p,"14-2",.24,.14,.02,{bg:"#2A5585",fg:"#F3EEE2",border:"#EAE3D2",frame:"#4B4E52"},0,1.46,.19);let d=e("pillarR",t,.94,0,0);vt(B(d,.32,1.98,.36,o,0,.99,0),.1),B(d,.4,.08,.44,"#8E8677",0,2.02,0),ge(d,.22,.16,"#867E6F",0,2.14,0,4).rotation.y=Math.PI/4,_t(d,.025,.03,.14,"#4C4A46",0,2.24,0,8);let g=gt("#ECE4CC",{roughness:.28});n(g,"#ffca6b",1.45,"#000000",0),Rt(d,.2,.22,.2,g,0,2.38,0,10,5);let f=Ct(d,"mailbox",-.02,1.28,.23);vt(B(f,.2,.26,.11,"#A2573B",0,0,0),.14);let v=Ct(f,"mailLid",0,.13,-.05);B(v,.22,.03,.13,a,0,0,.06),Te(d,"\uC6B0\uC720",.18,.22,.11,{bg:"#EFE7D2",fg:"#2B5B84",border:"#5A3E2A",frame:"#6B482C"},.02,.88,.23),B(d,.2,.03,.13,h,.02,1,.23);let m=(E,C,D)=>{let x=e(E,t,C,0,0),T=D*.38;B(x,.76,.07,.055,s,T,1.68,0),B(x,.76,.07,.055,s,T,.08,0),B(x,.06,1.66,.055,s,D*.03,.86,0),B(x,.06,1.66,.055,s,D*.73,.86,0),vt(B(x,.66,.92,.03,s,T,.56,0),.1),B(x,.44,.64,.044,"#33694A",T,.56,0);let N=B(x,.26,.26,.056,"#488C64",T,.56,0);N.rotation.z=Math.PI/4,B(x,.24,.06,.036,a,T-D*.14,.13,0),B(x,.72,.05,.045,s,T,1.06,0);for(let U=1;U<=5;U++){let F=D*(.04+U*.115);_t(x,.014,.014,.64,s,F,1.4,0,6),ge(x,.024,.07,s,F,1.75,0,6)}B(x,.05,.16,.09,a,D*.7,.96,0),D>0&&Mt(x,[.56,1.02,.04],[.8,1.02,.04],.014,"#736D63",6);for(let U of[.34,1.46])_t(x,.022,.022,.09,a,0,U,0,7);return x},_=m("gateL",-.78,1),M=m("gateR",.78,-1),b=e("persimmonBranch",t,-2.35,1.25,-.32);Mt(b,[0,-.4,0],[.22,.48,.14],.08,Be.darkWood,6,.055),Mt(b,[.22,.48,.14],[.95,.86,.45],.052,Be.darkWood,6,.025),Mt(b,[.42,.62,.24],[.68,1.02,.1],.032,Be.darkWood,5,.015);for(let[E,C,D,x,T]of[[.58,.92,.26,.56,Be.olive],[.92,.88,.44,.52,"#998E55"],[.32,.76,.18,.46,Be.olive]])vt(Rt(b,x,x*.72,x,T,E,C,D,7,4),.12);let S=[];for(let[E,C,D]of[[.64,.7,.34],[.98,.68,.5],[.82,.78,.22],[.42,.62,.28]]){let x=Ct(b,"persimmon",E,C,D);Rt(x,.095,.08,.095,"#E07428",0,0,0,8,4),B(x,.036,.014,.036,"#485932",0,.04,0),S.push(x)}return i(2.2,(E,C,D)=>{if(b.rotation.z=.024*Vt(E,.42)+.08*Bt(C,.2,.85)*Vt(C,3),b.rotation.x=.018*Vt(E+.3,.35),!D)_.rotation.y=.02*Vt(E,.28);else{let x=Bt(C,.06,.86),T=Math.sin(gi((C-.06)/.8)*Math.PI)+.18*Math.sin(gi((C-.15)/.65)*Math.PI*3)*x;_.rotation.y=1.28*gi(T),M.rotation.y=-1.28*gi(T);let N=Bt(C,.18,.78)*Math.abs(Vt(C,4.5));v.rotation.x=-.68*N,S.forEach((U,F)=>{U.position.y+=.035*Bt(C,.15,.85)*Vt(C+F*.12,3.2)})}})}function pp(r={}){let{stage:t,part:e,addLight:n,finish:i}=ze("general-store",r);Je(t,5.8,4.8,0,.2,.24);let s=Qn("#DED0B2","#B7A581"),a=he("#895C3A","#623E25",{planks:6}),o=he("#533723","#352214",{planks:4}),l=Ee("#969C9F"),c=gt("#ffffff",{map:op("#C8743F","#E6DCC4",10),roughness:.84,side:Pe}),h=e("base");vt(B(h,4.86,.18,3.82,"#A59B8A",0,.09,.02),.12),B(h,2.24,.1,.44,"#9A9080",-.58,.05,1.98),_t(h,.034,.034,2.85,l,2.28,1.48,1.58,8);for(let[H,Y]of[[-2.42,1.92],[2.42,1.9],[-2.38,-1.86],[2.4,-1.86]])_e(h,H,0,Y,.95);let u=e("body",t,0,.18,-.1);vt(B(u,4.56,2.74,3.32,s,0,1.37,0),.06),vt(B(u,4.6,.86,3.36,a,0,.43,0),.08),vt(B(u,4.64,.66,.24,"#D3C5A6",0,3.04,1.56),.09),B(u,2.98,.22,.24,"#CBBBA0",0,3.44,1.56),B(u,4.74,.09,.3,"#8D8473",0,3.38,1.56);let p=gt("#4c4134",{roughness:.9});n(p,"#ffbe60",1.05,"#2b241d",.05),B(u,1.24,1,.14,p,1.34,1.48,1.61),B(u,1.32,1.08,.08,o,1.34,1.48,1.66),B(u,1.16,.04,.14,a,1.34,1.32,1.64);for(let[H,Y]of[[1.04,"#D64B3A"],[1.32,"#E2B33C"],[1.6,"#2E6896"]])B(u,.18,.24,.1,Y,H,1.46,1.66);let d=gt("#88a1a8",{roughness:.18,metalness:.12,transparent:!0,opacity:.42});B(u,1.2,.96,.016,d,1.34,1.48,1.69),Te(u,"\uC5BC\uC74C\uACFC\uC790",.46,.72,.025,{bg:"#EFE7D2",fg:"#2B5B84",border:"#C8743F",vertical:!0},-1.98,1.42,1.68);let g=Ct(u,"tinRoof",0,2.82,-.08);g.rotation.x=-.16,vt(En(g,4.88,3.55,.045,14,l,0,0,0),.1);let f=e("signboard",t,0,3.16,1.62);Te(f,"\uB9CC\uBB3C\uC0C1\uD68C",2.72,.68,.08,{bg:"#EFE7D2",fg:"#33261C",border:"#C8743F",sub:"\uACFC\uC790 \xB7 \uBB38\uBC29\uAD6C \xB7 \uC7A1\uD654"},0,0,0);for(let H of[-.92,.92]){Mt(f,[H,.36,.02],[H,.46,.28],.016,"#4C4A46",5),ge(f,.09,.08,"#4E5B52",H,.43,.3,8);let Y=gt("#EFE7CE",{roughness:.3});n(Y,"#ffd070",1.65,"#000000",0),Rt(f,.07,.07,.07,Y,H,.39,.3,7,4)}let v=e("awning",t,0,2.52,1.56),m=B(v,4.44,.045,1.06,c,0,-.16,.48);m.rotation.x=.32;let _=Ct(v,"valance",0,-.32,.98);for(let H=0;H<8;H++){let Y=-1.94+H*.555;B(_,.54,.18,.024,H%2===0?"#C8743F":"#EFE7D2",Y,-.09,0)}for(let H of[-2.12,2.12])Mt(v,[H,-.45,.02],[H,-.3,.92],.015,"#595753",5);Mt(v,[2.16,-.02,.04],[2.16,-.78,.04],.012,"#6A6E72",5);let M=gt("#4c4134",{roughness:.9});n(M,"#ffbd60",1.15,"#332c24",.05),B(u,2.14,1.88,.14,M,-.58,.98,1.61),B(u,2.26,1.96,.1,o,-.58,.98,1.65);let b=gt("#9FB4B8",{roughness:.2,metalness:.1,transparent:!0,opacity:.45});n(b,"#ffd68a",.65,"#000000",0);let S=Ee("#B8B6AE",{metalness:.45}),E=gt("#ffffff",{map:me((H,Y)=>{H.clearRect(0,0,Y,Y),H.fillStyle="rgba(176, 52, 40, 0.92)",H.font=`900 ${Math.round(Y*.2)}px ${Kn}`,H.textAlign="center",H.textBaseline="middle",["\uACFC\uC790","\uB77C\uBA74","\uB2F4\uBC30"].forEach((et,st)=>H.fillText(et,Y*.5,Y*(.22+st*.28)))},256),transparent:!0,depthWrite:!1,roughness:.6}),C=(H,Y,q,et)=>{let st=e(H,t,Y,1.16,q);for(let dt of[-.51,.51])B(st,.06,1.88,.06,S,dt,0,0);return B(st,1.08,.07,.06,S,0,.905,0),B(st,1.08,.07,.06,S,0,.12,0),B(st,.96,.98,.02,b,0,.55,.004),B(st,.96,.74,.03,S,0,-.52,.004),B(st,1.08,.08,.06,S,0,-.9,0),B(st,.04,.18,.04,"#7F7C74",-.4,.1,.036),et&&B(st,.62,.62,.004,E,.05,.55,.018),st};C("doorL",-1.08,1.56,!0);let D=C("doorR",-.06,1.59,!1),x=Ct(u,"tobaccoSign",2.36,2.62,1.7);Mt(x,[-.06,0,0],[.18,0,0],.014,"#4C4A46",5);let T=gt("#ffffff",{map:me((H,Y)=>{H.fillStyle="#B23B2E",H.beginPath(),H.arc(Y/2,Y/2,Y*.48,0,ee),H.fill(),H.strokeStyle="#E6DCC4",H.lineWidth=Y*.04,H.beginPath(),H.arc(Y/2,Y/2,Y*.4,0,ee),H.stroke(),H.fillStyle="#F1E8D2",H.font=`900 ${Math.round(Y*.3)}px ${Kn}`,H.textAlign="center",H.textBaseline="middle",H.fillText("\uB2F4\uBC30",Y/2,Y/2+4)},256),roughness:.7}),N=_t(x,.24,.24,.04,T,.32,0,0,16);N.rotation.z=Math.PI/2,vt(N,.12);let U=Ct(h,"beerCrates",2.62,.18,-.6);for(let[H,Y,q,et]of[[0,0,0,.04],[0,0,.44,-.06],[.02,.3,.2,.1]]){let st=B(U,.36,.28,.42,"#C9A63C",H,Y+.14,q);st.rotation.y=et,vt(st,.12);for(let dt=0;dt<3;dt++)_t(U,.03,.03,.1,"#6E4B2A",H-.1+dt*.1,Y+.31,q,6)}let F=e("stallDisplay",t,1.38,.18,1.84);B(F,1.48,.72,.54,a,0,.36,0);let P=B(F,1.52,.06,.64,"#9B6C47",0,.74,.04);P.rotation.x=.18;let z=[],G=["#D64B3A","#E2B33C","#5CA06B"],j=gt("#E2ECEB",{roughness:.16,metalness:.08,transparent:!0,opacity:.52});for(let H=0;H<3;H++){let Y=Ct(F,"jar"+H,-.44+H*.44,.78,.02);Ze(Y,[[.01,0],[.095,0],[.108,.04],[.108,.19],[.075,.23],[.075,.25]],j,10),Rt(Y,.14,.14,.14,G[H],0,.1,0,7,4),_t(Y,.084,.088,.045,"#C44536",0,.26,0,9),z.push(Y)}let ht=[];for(let H=0;H<2;H++){let Y=Ct(F,"crate"+H,-.36+H*.72,0,.42);if(vt(B(Y,.52,.32,.38,"#A67A4F",0,.16,0),.1),H===0)for(let q=0;q<3;q++)for(let et=0;et<2;et++){let st=(q+et)%2?"#4D8053":"#8C522E";_t(Y,.028,.032,.18,st,-.14+q*.14,.36,-.07+et*.14,7)}else Rt(Y,.16,.14,.16,"#588B53",-.1,.33,0,7,3),Rt(Y,.15,.13,.15,"#E2BA4B",.1,.32,.02,7,3);ht.push(Y)}let ut=Ct(F,"gacha",.96,0,.04);B(ut,.28,.54,.28,"#C83B2B",0,.27,0),B(ut,.1,.1,.03,"#AEB4B7",0,.36,.145),_t(ut,.13,.13,.24,j,0,.66,0,10);for(let H=0;H<5;H++)Rt(ut,.08,.08,.08,["#E68A3E","#3A7CA5","#E2B33C","#D64B3A","#588B53"][H],Math.cos(H*1.3)*.05,.6+H%2*.07,Math.sin(H*1.3)*.05,6,3);_t(ut,.14,.14,.04,"#C83B2B",0,.8,0,10);let tt=e("bench",t,-1.62,.18,2.02);B(tt,1.18,.05,.36,a,0,.38,0);for(let H of[-.46,.46])B(tt,.07,.38,.32,o,H,.19,0);return i(2.4,(H,Y,q)=>{if(_.rotation.x=.05*Vt(H,.55)+.22*Bt(Y,.15,.85)*Vt(Y,3.2),!q)return;let et=Bt(Y,.08,.86);D.position.x=-.06-.72*mn(Math.min(1,et*1.3)),f.rotation.z=.04*Bt(Y,.1,.75)*Vt(Y,4),v.scale.set(1,1+.12*Bt(Y,.12,.72),1+.08*Bt(Y,.12,.72)),z.forEach((st,dt)=>{let St=Bt(Y,.14+dt*.08,.58+dt*.08);st.position.y=.78+St*.4,st.scale.set(1-St*.1,1+St*.18,1-St*.1)}),ht.forEach((st,dt)=>{let St=Bt(Y,.28+dt*.1,.72+dt*.1);st.position.y=St*.14}),ut.rotation.z=.07*Bt(Y,.16,.76)*Vt(Y,5)})}function fp(r={}){let{stage:t,part:e,addLight:n,finish:i}=ze("barbershop",r);Je(t,4.9,4.3,0,.1,.24);let s=rp("#DFD8C6","#9A9180",8,5),a=Qn("#DCD2BC","#B5A88C"),o=he("#7C5234","#543520",{planks:5}),l=he("#4C3422","#2E1E12",{planks:4}),c=Ee("#969C9E"),h=gt("#C8CFD2",{roughness:.22,metalness:.78}),u=e("base");vt(B(u,4.1,.16,3.45,"#A29A8B",0,.08,0),.12),B(u,1.22,.09,.4,"#948B7B",.98,.045,1.78);for(let[H,Y]of[[-2.04,1.7],[2.04,1.7],[-2.02,-1.7],[2.02,-1.7]])_e(u,H,0,Y,.9);let p=Ct(u,"pottedPlant",.4,.16,1.7);Ze(p,[[.01,0],[.11,0],[.15,.24],[.16,.26],[.13,.26]],"#B26444",10),_t(p,.13,.13,.03,"#574231",0,.22,0,8);for(let[H,Y,q]of[[-.04,.36,.02],[.05,.38,-.02],[0,.42,.04],[-.02,.32,-.04]])Mt(p,[0,.22,0],[H,.22+Y,q],.018,"#5D8049",5,.004);let d=Ct(u,"sidewalkSign",-1.58,0,1.96);d.rotation.y=.22;let g=Te(d,"\uC774\uBC1C\xB7\uBA74\uB3C4",.46,.64,.03,{bg:"#EFE7D2",fg:"#2E5E99",border:"#CC3333",frame:"#5A3E2A"},0,.36,.08);g.rotation.x=-.18;let f=B(d,.46,.64,.03,l,0,.36,-.08);f.rotation.x=.18;let v=e("body",t,0,.16,-.08);vt(B(v,3.8,2.94,3.08,a,0,1.47,0),.06),vt(B(v,3.84,1.04,3.12,s,0,.52,0),.04),B(v,2.54,.08,3.16,"#8F8778",-.69,1.05,0),B(v,.4,.08,3.16,"#8F8778",1.76,1.05,0),B(v,.92,.08,3.02,"#8F8778",1.08,1.05,-.07),vt(B(v,3.88,.68,.24,"#D2C8B2",0,3.24,1.44),.08),B(v,2.38,.24,.24,"#C8BDA4",0,3.66,1.44),B(v,3.98,.09,.3,"#8C8373",0,3.58,1.44);let m=Ct(v,"tinRoof",0,2.98,-.06);m.rotation.x=-.15,vt(En(m,4.06,3.26,.042,12,c,0,0,0),.1);let _=e("signMain",t,0,3.4,1.48);Te(_,"\uC774\uBC1C\uAD00",2.34,.6,.075,{bg:"#EFE7D2",fg:"#2B241D",border:"#CC3333",sub:"\uC0BC\uAC70\uB9AC \uC774\uC6A9\uC6D0"},0,0,0);let M=e("signVert",t,2.04,2.26,1.32);Mt(M,[-.14,.42,0],[.06,.42,0],.018,"#54514C",6),Mt(M,[-.14,-.42,0],[.06,-.42,0],.018,"#54514C",6),Te(M,"\uC774\uBC1C\uAD00",.34,1.1,.07,{bg:"#EFE7D2",fg:"#CC3333",border:"#2E5E99",vertical:!0},.1,0,0);let b=e("barberPole",t,1.86,.16,1.64);_t(b,.17,.19,.06,"#5E5A54",0,.03,0,12),_t(b,.05,.06,.32,h,0,.22,0,8),_t(b,.135,.145,.08,h,0,.42,0,12),_t(b,.145,.135,.08,h,0,1.12,0,12);let S=gt("#F4E6C8",{roughness:.3});n(S,"#ffe2a0",.9,"#000000",0),Rt(b,.2,.16,.2,S,0,1.22,0,10,5);let E=gt("#F4E6C8",{roughness:.3});n(E,"#ffe2a0",.6,"#000000",0),_t(b,.12,.12,.03,E,0,.475,0,12);let C=Ct(b,"poleDrum",0,.77,0),D=gt("#ffffff",{map:lp(),roughness:.35});n(D,"#ff9a76",.72,"#000000",0),_t(C,.1,.1,.6,D,0,0,0,16);let x=gt("#E8F1F4",{roughness:.14,metalness:.1,transparent:!0,opacity:.32});_t(b,.125,.125,.62,x,0,.77,0,14);let T=e("windowFront",t,-.56,1.72,1.47),N=gt("#54483c",{roughness:.9});n(N,"#ffcb74",.98,"#383028",.06),B(T,1.74,1.2,.16,N,0,0,-.1),B(T,.62,.64,.02,"#B6C7CC",-.38,.14,-.16),B(T,.34,.38,.2,"#9E382E",.35,-.22,-.11);let U=gt("#7A9298",{roughness:.16,metalness:.14,transparent:!0,opacity:.42});B(T,1.72,1.18,.014,U,0,0,-.01);let F=.055;B(T,1.8,F,.08,l,0,.62-F/2,.01),B(T,1.8,F,.08,l,0,-.62+F/2,.01),B(T,F,1.24,.08,l,-.9+F/2,0,.01),B(T,F,1.24,.08,l,.9-F/2,0,.01);for(let H of[-.3,.3])B(T,.024,1.18,.04,l,H,0,.008);B(T,1.72,.024,.04,l,0,.05,.008),B(T,1.9,.06,.14,l,0,-.635,.04);let P=Ct(T,"curtain",0,-.32,.016);Mt(P,[-.84,.22,0],[.84,.22,0],.009,"#C49A45",6);for(let H=0;H<9;H++)B(P,.17,.42,.016,H%2?"#EFE7D2":"#E5DCC3",-.74+H*.185,0,H%2*.006);let z=gt("#473b2f",{roughness:.9});n(z,"#ffca78",1.15,"#2b241d",.04),B(v,.92,1.92,.12,z,1.08,.96,1.52);let G=e("door",t,.62,.16,1.535);B(G,.92,.09,.055,l,.46,1.895,0),B(G,.92,.16,.055,l,.46,.84,0),B(G,.11,1.94,.055,l,.055,.97,0),B(G,.11,1.94,.055,l,.865,.97,0),B(G,.72,.78,.048,o,.46,.39,0),B(G,.48,.48,.058,"#6A452A",.46,.4,0);let j=gt("#a9c3c9",{roughness:.16,metalness:.1,transparent:!0,opacity:.55});n(j,"#ffd480",.55,"#000000",0),B(G,.7,.94,.022,j,.46,1.38,0);let ht=gt("#ffffff",{map:me((H,Y)=>{H.clearRect(0,0,Y,Y),H.fillStyle="rgba(250, 248, 240, 0.95)",H.font=`900 ${Math.round(Y*.34)}px ${Kn}`,H.textAlign="center",H.textBaseline="middle",H.fillText("\uC774\uBC1C",Y*.5,Y*.5)},256),alphaTest:.5,roughness:.6}),ut=B(G,.52,.52,.002,ht,.46,1.52,.016);ut.castShadow=!1,B(G,.04,.18,.04,h,.82,.94,.036),Te(G,"\uC601\uC5C5\uC911",.34,.16,.02,{bg:"#EFE7D2",fg:"#2E5E99",border:"#5A3E2A"},.46,1.15,.024);let tt=[];for(let H=0;H<6;H++){let Y=Ct(t,"bubble"+H,1.08,1.1,1.72),q=gt("#EAF4F8",{roughness:.08,metalness:.1,transparent:!0,opacity:.25,depthWrite:!1});Rt(Y,.18,.18,.18,q,0,0,0,10,6);let et=gt("#cfe6f0",{roughness:.1,transparent:!0,opacity:.9,depthWrite:!1});n(et,"#cfe6f0",.4,"#cfe6f0",.25),Oi(Y,.088,.006,et,0,0,0,16,4),tt.push([Y,q,et])}return i(2.2,(H,Y,q)=>{if(P.rotation.x=.03*Vt(H,.5),!q)C.rotation.y=H*2.4,tt.forEach(([et])=>{et.visible=!1});else{C.rotation.y=H*2.4+ee*9*Y;let et=(Math.sin(ee*6*Y)>0?1:.25)*Bt(Y,.05,.9);S.emissiveIntensity+=1.4*et,E.emissiveIntensity+=1.2*et;let st=Bt(Y,.08,.85);C.scale.set(1-st*.08,1+st*.16,1-st*.08),G.rotation.y=-.95*Bt(Y,.08,.78),tt.forEach(([dt,St,R],A)=>{let W=(Y-.12-A*.08)/.52;dt.visible=W>0&&W<1,dt.visible&&(dt.position.set(1.08+Math.sin(W*6+A)*.22,1.05+W*1.55,1.8+W*.3),dt.scale.setScalar(.5+W*1.25),dt.rotation.y=W*2+A,St.opacity=.25*(1-W),R.opacity=.9*(1-W))})}})}function mp(r={}){let{stage:t,part:e,addLight:n,finish:i}=ze("rice-mill",r);Je(t,6.2,5,0,-.05,.25);let s=he("#8C6342","#644228",{planks:8}),a=he("#4D3421","#2E1E12",{planks:4}),o=Ee("#9CA1A4",{metalness:.26}),l=Ee("#8F9598",{metalness:.34}),c=Ee("#575550",{metalness:.48}),h=tt=>gt("#ffffff",{map:me((H,Y)=>{H.fillStyle="#C8B287",H.fillRect(0,0,Y,Y),H.strokeStyle="rgba(92, 72, 42, 0.2)";for(let q=0;q<Y;q+=10)H.beginPath(),H.moveTo(q,0),H.lineTo(q,Y),H.stroke(),H.beginPath(),H.moveTo(0,q),H.lineTo(Y,q),H.stroke();H.fillStyle="#8F3C2C",H.fillRect(24,92,Y-48,8),H.fillRect(24,156,Y-48,8),H.fillStyle="#2B241D",H.textAlign="center",H.textBaseline="middle",H.font=`900 44px ${Kn}`,H.fillText(tt,Y*.5,Y*.5)}),roughness:.94}),u=e("base");vt(B(u,4.76,.22,3.82,"#999080",0,.11,-.1),.12),B(u,2.38,.11,.44,"#8E8677",-.45,.055,1.98),B(u,1.24,.09,.88,a,1.56,.045,2.08);for(let[tt,H]of[[-2.38,1.82],[2.36,1.82],[-2.36,-2.02],[2.36,-2.02]])_e(u,tt,0,H,1);let p=Ct(u,"handTruck",2.44,0,1.38);p.rotation.y=-.35,p.rotation.x=-.18;for(let tt of[-.18,.18])Mt(p,[tt,.12,0],[tt,1.18,0],.022,"#6E4C2F",6),_t(p,.11,.11,.04,"#3B3936",tt+(tt<0?-.04:.04),.12,0,10).rotation.z=Math.PI/2;B(p,.44,.04,.26,c,0,.12,.13),B(p,.38,.04,.04,"#6E4C2F",0,.65,0),B(p,.38,.04,.04,"#6E4C2F",0,.96,0);let d=e("body",t,0,.22,-.1);vt(B(d,4.42,1.22,3.48,s,0,.61,0),.07),vt(B(d,4.44,1.44,3.5,o,0,1.94,0),.07),vt(Ko(d,4.44,1.04,3.5,o,0,2.66,0),.07);for(let tt of[-2.2,2.2]){for(let H of[-1.72,1.72])B(d,.13,2.66,.13,a,tt,1.33,H);Mt(d,[tt,2.18,1.72],[tt*.85,2.66,1.72],.042,a,5)}let g=gt("#42372c",{roughness:.9});n(g,"#ffba5a",1.25,"#2b241d",.06),B(d,2.12,2.02,.08,g,-.45,1.01,1.7),B(d,2.26,2.08,.08,a,-.45,1.04,1.72);let f=e("hopper",t,-.45,.22,1.655);f.scale.z=.06,B(f,.56,.72,.34,"#6A472B",0,.36,0),ge(f,.44,.58,"#8C623D",0,.98,0,4).rotation.x=Math.PI,B(f,.64,.08,.46,"#C8B287",0,1.29,0),_t(f,.16,.16,.2,"#4A4642",.3,.52,0,10).rotation.x=Math.PI/2,B(f,.04,1.1,.1,"#2F2C29",.3,1.05,0);let v=Math.atan2(1.04,2.22),m=Ct(d,"roofL",-1.24,3.12,0);m.rotation.z=v;let _=En(m,3.92,2.68,.045,13,l,0,0,0);_.rotation.y=Math.PI/2,vt(_,.09);let M=Ct(d,"roofR",1.24,3.12,0);M.rotation.z=-v;let b=En(M,3.92,2.68,.045,13,l,0,0,0);b.rotation.y=Math.PI/2,vt(b,.09);let S=Ct(d,"cupola",0,3.62,-.15);B(S,.88,.34,.88,a,0,.17,0);for(let tt=0;tt<3;tt++)B(S,.72,.04,.92,"#7E8487",0,.08+tt*.09,0);B(S,.96,.06,.96,"#7E8487",0,.36,0),ge(S,.68,.24,l,0,.5,0,4).rotation.y=Math.PI/4;let E=e("signboard",t,0,2.94,1.72);Te(E,"\uB5A1\uBC29\uC557\uAC04",2.44,.62,.08,{bg:"#D99B26",fg:"#2B241D",border:"#5A3E2A",sub:"\uBC29\uC544 \xB7 \uCC38\uAE30\uB984 \xB7 \uACE0\uCD94\uBE7B\uAE30"},0,0,0);let C=Ct(t,"rail",-.45,2.34,1.78);Mt(C,[-1.5,0,0],[1.5,0,0],.022,c,6);let D=he("#8C6342","#644228",{planks:5});for(let tt of["map","roughnessMap","bumpMap","normalMap"]){let H=D[tt];H&&(H.center.set(.5,.5),H.rotation=Math.PI/2)}let x=(tt,H,Y)=>{let q=e(tt,t,H,1.24,Y);vt(B(q,1.08,2.04,.06,D,0,0,0),.09),B(q,1.08,.08,.075,a,0,.94,0),B(q,1.08,.08,.075,a,0,-.94,0);for(let et of[-.36,-.12,.12,.36])B(q,.014,1.8,.066,"#3B2A1C",et,0,0);for(let et of[-.42,.42])B(q,1.08,.1,.08,a,0,et,0);for(let et of[-.36,.36])B(q,.05,.2,.03,c,et,1.02,.035),_t(q,.04,.04,.04,"#8A6242",et,1.11,.045,8).rotation.x=Math.PI/2;return q};x("barnDoorL",-1.24,1.72);let T=x("barnDoorR",.34,1.76),N=e("pulley",t,-2.32,1.46,.35);N.rotation.y=Math.PI/2,_t(N,.42,.42,.11,c,0,0,0,14).rotation.x=Math.PI/2,_t(N,.12,.12,.18,Be.rust,0,0,0,8).rotation.x=Math.PI/2;for(let tt=0;tt<6;tt++){let H=tt*ee/6;Mt(N,[0,0,.06],[.38*Math.cos(H),.38*Math.sin(H),.06],.022,"#6E685F",5)}let U=Ct(t,"beltDrive",-2.32,0,0),F=Ct(U,"smallPulley",0,.88,1.18);F.rotation.y=Math.PI/2,_t(F,.18,.18,.09,c,0,0,0,10).rotation.x=Math.PI/2,gn(U,[[-.02,1.84,.35],[-.02,1.05,1.18],[-.02,.72,1.18],[-.02,1.08,.35],[-.02,1.84,.35]],.018,"#3B3935",16,4),Mt(U,[-.14,.72,1.38],[-.14,1.86,.12],.016,Be.rust,5),Mt(U,[-.14,.72,1.38],[0,.72,1.38],.016,Be.rust,5);let P=e("steamPipe",t,-2.42,0,-.75);Mt(P,[.22,1.65,0],[0,1.65,0],.085,l,8),_t(P,.08,.095,2.24,l,0,2.74,0,9),_t(P,.11,.09,.12,Be.rust,0,3.84,0,9);for(let tt of[2.15,3.1])_t(P,.11,.11,.04,Be.rust,0,tt,0,8);let z=[];for(let tt=0;tt<4;tt++){let H=Ct(P,"steam"+tt,0,3.92,0),Y=gt("#F4F2EC",{transparent:!0,opacity:.6,roughness:.95});Rt(H,.26,.24,.26,Y,0,0,0,10,6),z.push([H,Y])}let G=e("sacks",t,1.56,.09,2.08),j=[],ht=h("\uC300"),ut=h("\uB5A1\uC300");for(let[tt,[H,Y,q,et,st]]of[[-.29,.09,.12,.06,"pillow"],[.29,.09,.1,-.08,"pillow"],[0,.26,.11,.12,"pillow"],[.06,.15,-.34,.2,"open"]].entries()){let dt=Ct(G,"sack",H,Y,q);dt.rotation.y=et;let St=tt%2===0?ht:ut;if(st==="pillow"){vt(Rt(dt,.55,.18,.35,St,0,0,0,10,4),.1);for(let R of[-.27,.27])Rt(dt,.08,.1,.2,"#B09971",R,0,0,6,3)}else vt(Rt(dt,.4,.3,.4,St,0,0,0,8,4),.1),_t(dt,.13,.1,.06,"#F4EFE4",0,.13,0,8),B(dt,.09,.06,.09,"#A6784C",.05,.17,.02);j.push(dt)}return i(2.5,(tt,H,Y)=>{if(!Y)N.rotation.x=tt*2.2,F.rotation.x=tt*4.4,d.position.y=.22+.004*Math.abs(Vt(tt,5)),z.forEach(([q,et],st)=>{let dt=(tt*.45+st/4)%1;q.visible=st<3,q.visible&&(q.position.set(-dt*.14,3.92+dt*.95,0),q.scale.setScalar(.55+dt*1.15),et.opacity=.42*(1-dt))});else{N.rotation.x=tt*2.2+ee*5*H,F.rotation.x=tt*4.4+ee*10*H;let q=Bt(H,.06,.86)*Math.abs(Vt(H,3.2));d.scale.set(1+q*.035,1-q*.045,1+q*.035),d.position.y=.22+q*.03,T.position.x=.34+.42*Bt(H,.08,.85),E.rotation.z=.03*Bt(H,.08,.82)*Vt(H,4),j.forEach((et,st)=>{let dt=Bt(H,.12+st*.08,.62+st*.08);et.position.y+=dt*.18}),z.forEach(([et,st],dt)=>{let St=(H-.08-dt*.14)/.32;et.visible=St>0&&St<1,et.visible&&(et.position.set(-St*.26,3.92+St*1.5,St*.12),et.scale.setScalar(1+St*1.5),st.opacity=.6*(1-St))})}})}function gp(r={}){let{stage:t,part:e,addLight:n,finish:i}=ze("market-stall",r);Je(t,4.4,3,0,.1,.24);let s=ap("#5d8a82"),a=Ee("#878D90"),o=he("#8C613D","#624024",{planks:5}),l=he("#573B25","#3A2616",{planks:4}),c=gt("#C19F66",{roughness:.88,side:Pe}),h=e("frame");for(let x of[-1.62,1.62]){for(let T of[-.92,.92])vt(_t(h,.13,.15,.16,"#968E7E",x,.08,T,7),.14),_t(h,.026,.026,T>0?2.15:2.38,a,x,(T>0?2.15:2.38)*.5+.08,T,7);Mt(h,[x,2.44,-.92],[x,2.22,.92],.022,a,6),gn(h,[[x*1.08,2.22,.96],[x*1.06,1.25,.95],[x,.16,.92]],.008,"#96866A",8,4)}Mt(h,[-1.72,2.74,0],[1.72,2.74,0],.024,a,6),Mt(h,[-1.68,2.22,.92],[1.68,2.22,.92],.022,a,6),Mt(h,[-1.68,2.44,-.92],[1.68,2.44,-.92],.022,a,6);for(let x of[-1.62,1.62])Mt(h,[x,2.74,0],[x,2.22,.92],.02,a,6),Mt(h,[x,2.74,0],[x,2.44,-.92],.02,a,6);_e(h,-1.78,0,.98,.9),_e(h,1.76,0,-.96,.85);let u=e("canopy",t,0,2.52,0),p=bh(u,3.58,1.2,.075,10,5,s,0,-.04,.52);p.rotation.x=.44;let d=bh(u,3.58,1.2,.065,10,5,s,0,.06,-.52);d.rotation.x=-.28;let g=Ct(u,"frontFlap",0,-.34,1.05);for(let x=0;x<8;x++)B(g,.43,.22,.018,s,-1.52+x*.434,-.1,x%2*.008);B(u,.02,.36,2.02,s,-1.76,-.24,.04),B(u,.02,.36,2.02,s,1.76,-.24,.04);for(let x of[-1.76,1.76])for(let[T,N]of[[.25,.088],[-.2,.152],[-.65,.023]])Mt(u,[x,-.08,T],[x*1.004,N-.01,T],.007,"#C8B48A",4),Rt(u,.035,.03,.035,"#C8B48A",x,-.07,T,5,3);let f=e("lamp",t,-.15,2.71,.04);Mt(f,[0,0,0],[0,-.52,0],.01,"#3D3B37",5),ge(f,.17,.09,"#3A634C",0,-.535,0,10),ge(f,.15,.07,"#EFECE2",0,-.555,0,10);let v=gt("#F4ECCE",{roughness:.22});n(v,"#ffd46b",1.85,"#4c4636",.12),Rt(f,.11,.13,.11,v,0,-.6,0,8,4);let m=e("counter",t,-.15,0,.15);for(let x of[-1.25,0,1.25])B(m,.08,.72,.08,l,x,.36,.36),B(m,.08,.84,.08,l,x,.42,-.36);let _=B(m,2.86,.055,.98,o,0,.78,0);_.rotation.x=.14,vt(B(m,.64,.34,.52,"#A57C4F",-.78,.17,.06),.1),vt(B(m,.64,.34,.52,"#997146",.56,.17,.08),.1),Te(m,"\uC2DC\uACE8\uCC44\uC18C",.72,.3,.025,{bg:"#EFE7D2",fg:"#2B241D",border:"#2B857D"},-.82,.58,.48),Te(m,"\uCC9C\uC6D0",.28,.16,.02,{bg:"#F4E5AE",fg:"#B83424",border:"#5A3E2A"},.72,.92,.44);let M=Ct(m,"chiliBox",1.24,.8,-.08);M.rotation.x=.14,B(M,.36,.12,.32,"#9B6F46",0,.06,0);for(let x=0;x<6;x++){let T=ge(M,.024,.11,"#C43828",-.09+x%3*.09,.14,x<3?-.06:.06,5);T.rotation.z=1.3+x%2*.3}let b=[],S=(x,T,N)=>{let U=e(x,t,T,.8,.18);U.rotation.x=.14,vt(Ze(U,[[.01,0],[.22,0],[.32,.13],[.35,.18],[.32,.18],[.2,.02]],c,12),.08),Oi(U,.335,.018,"#A9854E",0,.18,0,12,4).rotation.x=Math.PI/2,N(U),b.push(U)};S("basket0",-1.04,x=>{for(let[T,N,U]of[[-.08,0,.4],[.09,.05,-.3],[0,-.09,.2]]){let F=_t(x,.05,.065,.2,"#EDE9DB",T,.11,N,8);F.rotation.z=U,Rt(x,.09,.07,.09,"#5E8A47",T-U*.09,.19,N,6,3)}}),S("basket1",-.16,x=>{for(let[T,N]of[[-.1,.04],[.1,-.02],[0,-.1]])Rt(x,.19,.17,.18,"#8DA868",T,.13,N,7,4);for(let T=0;T<3;T++)Mt(x,[-.14,.2,.08+T*.03],[.16,.25,.06+T*.03],.016,"#5D8A46",5)}),S("basket2",.7,x=>{for(let T=0;T<7;T++){let N=T*1.05,U=T===0?0:.13;Rt(x,.11,.095,.11,T%2?"#E06E27":"#D4482A",Math.cos(N)*U,T===0?.18:.12,Math.sin(N)*U,7,4)}});let E=e("darai",t,-.62,0,1.02);Ze(E,[[.01,0],[.24,0],[.29,.19],[.305,.21],[.29,.215],[.235,.03]],"#B8352A",16);for(let[x,T]of[[-.1,.02],[.1,-.04],[0,.1]])Rt(E,.17,.15,.17,"#9CB873",x,.17,T,7,4);let C=gt("#ffffff",{map:me((x,T)=>{x.fillStyle="#EFE7D2",x.fillRect(0,0,T,T),x.strokeStyle="#332C24",x.lineWidth=8,x.beginPath(),x.arc(T/2,T/2,T*.42,0,ee),x.stroke();for(let N=0;N<12;N++){let U=N*ee/12;x.lineWidth=3,x.beginPath(),x.moveTo(T/2+Math.cos(U)*T*.3,T/2+Math.sin(U)*T*.3),x.lineTo(T/2+Math.cos(U)*T*.4,T/2+Math.sin(U)*T*.4),x.stroke()}x.strokeStyle="#C83B2B",x.lineWidth=5,x.beginPath(),x.moveTo(T/2,T/2),x.lineTo(T/2+48,T/2-42),x.stroke()}),roughness:.5}),D=e("scale",t,1.38,2.2,.88);Mt(D,[0,0,0],[0,-.22,0],.008,"#4E4C47",4),_t(D,.115,.115,.045,"#595753",0,-.32,0,10).rotation.x=Math.PI/2,_t(D,.095,.095,.01,C,0,-.32,.025,10).rotation.x=Math.PI/2;for(let x=0;x<3;x++){let T=x*ee/3;Mt(D,[0,-.43,0],[Math.cos(T)*.16,-.6,Math.sin(T)*.16],.005,"#5C5A55",4)}return Ze(D,[[.01,-.68],[.16,-.66],[.2,-.6]],"#9AA0A3",10),i(2.2,(x,T,N)=>{if(f.rotation.z=.06*Vt(x,.48)+.34*Bt(T,.08,.86)*Vt(T,3.1),D.rotation.z=.04*Vt(x+.3,.42)+.22*Bt(T,.1,.84)*Vt(T,2.7),g.rotation.x=-.06+.06*Vt(x,.65),N){let U=Bt(T,.08,.78);u.position.y=2.52+U*.12,u.scale.set(1,1+U*.16,1);let F=Bt(T,.12,.72)*(.5+.5*Math.abs(Vt(T,6)));v.emissive.lerp(new Pt("#ffd46b"),Math.min(1,F*1.5)),v.emissiveIntensity+=F*2,b.forEach((P,z)=>{let G=Bt(T,.12+z*.1,.64+z*.1);P.position.y=.8+G*.28,P.scale.set(1+G*.12,1-G*.14,1+G*.12)})}})}function _p(r={}){let{stage:t,part:e,addLight:n,finish:i}=ze("market-arch",r);Je(t,7.6,2.2,0,.1,.24);let s=Ee("#6F7D84",{metalness:.32}),a=gt("#9E9584",{roughness:.9}),o=gt("#A9463B",{roughness:.72}),l=gt("#C9A85A",{roughness:.48,metalness:.28}),c=gt("#54585C",{roughness:.85}),h=(x,T)=>{let N=e(x,t,T,0,0);vt(B(N,.66,.44,.66,a,0,.22,0),.14),vt(B(N,.68,.28,.68,"#948B7B",0,.56,0),.12),B(N,.74,.1,.74,"#8A8272",0,.75,0);for(let U of[-.18,.18])for(let F of[-.18,.18])_t(N,.032,.036,3.04,s,U,2.32,F,6);for(let U=0;U<5;U++){let F=.92+U*.56,P=F+.56;Mt(N,[-.18,F,.18],[.18,P,.18],.015,s,5),Mt(N,[.18,F,-.18],[-.18,P,-.18],.015,s,5),B(N,.42,.04,.42,s,0,P,0)}return _e(N,T<0?-.42:.42,0,.36,1),N};h("pillarL",-2.86);let u=h("pillarR",2.86);Te(u,"\uC624\uC77C\uC7A5",.28,.68,.04,{bg:"#EFE7D2",fg:"#A9463B",border:"#4F3523",vertical:!0},0,1.85,.24);let p=e("archBeam",t,0,3.74,0),d=[],g=[];for(let x=0;x<=8;x++){let T=x/8,N=-3.05+T*6.1,U=.32*Math.sin(T*Math.PI);d.push([N,.32+U,0]),g.push([N,-.2+U*.72,0])}for(let x of[-.18,.18]){gn(p,d.map(([T,N])=>[T,N,x]),.036,s,16,5),gn(p,g.map(([T,N])=>[T,N,x]),.034,s,16,5);for(let T=0;T<8;T++)Mt(p,[g[T][0],g[T][1],x],[d[T+1][0],d[T+1][1],x],.018,s,5)}for(let x=1;x<8;x++)Mt(p,[d[x][0],d[x][1],-.18],[d[x][0],d[x][1],.18],.018,s,5);let f=e("signMain",t,0,3.92,.28);vt(B(f,4.24,1.06,.18,o,0,0,0),.08),Te(f,"\uC74D\uB0B4\uC2DC\uC7A5",4.02,.9,.14,{bg:"#A9463B",fg:"#EFE7D2",border:"#C9A85A",frame:"#4F3523",sub:"\uC804\uD1B5\uC624\uC77C\uC7A5 \xB7 \uD658\uC601"},0,0,.05);let v=B(f,4.54,.07,.28,c,0,.59,.1);v.rotation.x=.26;let m=B(f,4.54,.07,.28,c,0,.59,-.06);m.rotation.x=-.26,B(f,4.58,.08,.12,"#3D4044",0,.65,.02),ge(f,.14,.28,l,0,.8,.02,6);for(let x of[-2.02,2.02])Rt(f,.14,.18,.14,l,x,.72,.02,6,4);let _=[];for(let x=0;x<10;x++){let T=-1.8+x%5*.9,N=x<5?.48:-.48,U=gt("#F6E8BE",{roughness:.25});n(U,"#ffd260",1.45,"#000000",0),Rt(f,.075,.075,.06,U,T,N,.135,6,4),_.push(U)}let M=[];for(let[x,T]of[["lampL",-2.56],["lampR",2.56]]){let N=e(x,t,T,3.44,.22);Mt(N,[0,0,-.18],[0,.14,.16],.022,"#4C4A46",6),ge(N,.18,.1,"#4F5A52",0,.12,.16,8);let U=gt("#EFE7CE",{roughness:.28});n(U,"#ffd166",1.7,"#000000",0),M.push(U),Rt(N,.24,.26,.24,U,0,-.02,.16,9,5)}let b=e("pennants",t,0,3.24,.22),S=[];for(let x=0;x<=12;x++){let T=x/12,N=-2.55+T*5.1,U=-.34*Math.sin(T*Math.PI);S.push([N,U,0])}gn(b,S,.01,"#8C7A5C",16,4);let E=[],C=["#EFE7D2","#8A8F5A","#C84B31","#D99B26"];for(let x=0;x<11;x++){let T=(x+1)/12,N=-2.55+T*5.1,U=-.34*Math.sin(T*Math.PI),F=Ct(b,"flag"+x,N,U,0),P=ge(F,.11,.27,C[x%4],0,-.135,0,3);P.rotation.x=Math.PI,P.scale.set(1,1,.15),E.push(F)}let D=[];for(let x=0;x<6;x++){let T=Ct(t,"sparkle"+x,-1.5+x*.6,4.65,.3),N=gt("#F4CB58",{emissive:"#ffcf54",emissiveIntensity:.9,transparent:!0,opacity:.9});Rt(T,.15,.2,.15,N,0,0,0,4,2),D.push([T,N])}return i(2.4,(x,T,N)=>{if(E.forEach((U,F)=>{let P=.09*Vt(x+F*.18,.65),z=N?.58*Bt(T,.08,.88)*Vt(T-F*.06,3.6):0;U.rotation.x=P+z}),!N)D.forEach(([U])=>{U.visible=!1});else{let U=Bt(T,.06,.78);f.position.y=3.92+U*.14,f.scale.set(1+U*.04,1-U*.04,1),M.forEach((F,P)=>{let z=Math.max(0,Vt(T+P*.25,3.5))*Bt(T,.06,.88);F.emissive.set("#ffd166"),F.emissiveIntensity=Math.max(F.emissiveIntensity,z*1.9)}),_.forEach((F,P)=>{let z=Math.max(0,Vt(T-P*.08,4))*Bt(T,.04,.9);F.emissive.set("#ffd260"),F.emissiveIntensity=Math.max(F.emissiveIntensity,z*2.1)}),D.forEach(([F,P],z)=>{let G=(T-.1-z*.07)/.45;F.visible=G>0&&G<1,F.visible&&(F.position.set(-1.5+z*.6+Math.sin(G*6)*.12,4.65+G*.82,.3),F.rotation.y=G*6,F.scale.setScalar(Math.sin(G*Math.PI)*2.2),P.opacity=1-G)})}})}function vp(r={}){let{stage:t,part:e,finish:n}=ze("village-pump",r);Je(t,5.2,4.2,.1,-.1,.22);let i=-.97,s=Ee("#3F566E",{metalness:.3}),a=Ee("#63676B",{metalness:.48}),o=gt("#968D7D",{roughness:.92}),l=he("#8C5F3B","#603E23",{planks:5}),c=he("#4E3522","#2E1E12",{planks:4}),h=gt("#6EAEC4",{roughness:.16,metalness:.18}),u=e("apron",t,i+.05,0,.2);vt(_t(u,.96,1.02,.1,o,0,.05,0,8),.14),_t(u,.62,.64,.015,"#6F685B",-.05,.102,.4,10);let p=Ct(u,"trough",-.05,.1,.4);vt(B(p,.74,.06,.58,"#7A7163",0,.03,0),.12),B(p,.74,.2,.07,"#8E8474",0,.12,.255),B(p,.74,.2,.07,"#8E8474",0,.12,-.255),B(p,.07,.2,.44,"#8E8474",-.335,.12,0),B(p,.07,.2,.44,"#8E8474",.335,.12,0);let d=B(p,.6,.02,.44,h,0,.155,0);Ze(p,[[.01,0],[.09,.02],[.11,.08],[.1,.08]],"#E8E2CE",10,.22,.22,.22),Mt(p,[.3,.27,.22],[.42,.29,.28],.014,"#E8E2CE",5);let g=Ct(u,"bucket",-.62,.1,.36);Ze(g,[[.01,0],[.13,0],[.17,.28],[.16,.28],[.12,.01]],a,12),gn(g,[[-.17,.26,0],[-.11,.38,.08],[.11,.38,.08],[.17,.26,0]],.008,"#54575B",10,4),_e(u,-.94,0,.46,1),_e(u,.88,0,-.45,.95);let f=e("pumpBody",t,i,.1,-.18);Ze(f,[[.01,0],[.21,0],[.21,.05],[.13,.09],[.105,.15],[.115,.48],[.095,.56],[.13,.72],[.16,.84],[.15,.88],[.01,.88]],s,12);for(let C=0;C<4;C++){let D=C*1.57+.78;_t(f,.018,.018,.04,"#876342",Math.cos(D)*.16,.06,Math.sin(D)*.16,6)}B(f,.09,.17,.12,"#4A4D52",0,.95,-.02),Mt(f,[0,.64,.09],[0,.54,.43],.046,s,8,.038),B(f,.024,.1,.22,s,0,.54,.22),_t(f,.045,.045,.07,"#34495E",0,.52,.44,8),Mt(f,[0,.58,.36],[0,.65,.4],.008,"#4A4D52",5);let v=e("pumpHandle",t,i,1.07,-.2);_t(v,.028,.028,.15,"#595957",0,0,0,8).rotation.z=Math.PI/2,Mt(v,[0,0,0],[0,.08,-.66],.024,"#34495E",7),Rt(v,.095,.095,.13,"#4B3A2C",0,.09,-.68,8,4),Mt(v,[0,0,.04],[0,-.22,.04],.016,"#8B8F92",6);let m=[];for(let C=0;C<8;C++){let D=Ct(t,"waterDrop"+C,i,.6,.25),x=gt("#BBE7FA",{roughness:.2,transparent:!0,opacity:.88});Rt(D,.075,.095,.075,x,0,0,0,6,4),m.push([D,x])}let _=gt("#BBE0EE",{roughness:.18,transparent:!0,opacity:0,depthWrite:!1}),M=Ct(t,"waterStream",i,0,0);gn(M,[[0,.6,.27],[0,.52,.35],[0,.4,.42],[0,.27,.47]],.024,_,10,6),M.visible=!1;let b=[];for(let C=0;C<2;C++){let D=gt("#E4F3F8",{transparent:!0,opacity:0,depthWrite:!1}),x=Ct(t,"ripple"+C,i,.27,.5);Oi(x,.06,.006,D,0,0,0,16,3).rotation.x=Math.PI/2,x.visible=!1,b.push([x,D])}let S=e("pyeongsang",t,.92,0,.24);for(let C of[-.94,.94]){for(let D of[-.68,.68])B(S,.11,.42,.11,c,C,.21,D);Mt(S,[C,.18,-.68],[C,.39,-.4],.025,c,5),Mt(S,[C,.18,.68],[C,.39,.4],.025,c,5)}B(S,2.04,.06,.06,c,0,.18,.68),B(S,2.04,.06,.06,c,0,.18,-.68),B(S,2.16,.07,1.62,c,0,.42,0);for(let C=0;C<6;C++)vt(B(S,2.12,.025,.22,l,0,.465,-.64+C*.256),.08);B(S,1.38,.016,1.05,"#CBB782",-.18,.485,.04),_t(S,.12,.12,.01,"#DFCC96",-.62,.496,.28,8),Mt(S,[-.62,.496,.38],[-.62,.496,.54],.01,"#755331",5),_t(S,.29,.26,.04,"#593922",.22,.62,.06,10);for(let C=0;C<4;C++){let D=C*1.57+.78;B(S,.035,.12,.035,"#4A2F1C",.22+Math.cos(D)*.18,.54,.06+Math.sin(D)*.18)}Ze(S,[[.01,0],[.09,.01],[.1,.08],[.06,.14],[.07,.16]],"#D6A438",10,.14,.64,0),_t(S,.03,.024,.045,"#EFE7D2",.04,.66,.15,8),_t(S,.03,.024,.045,"#EFE7D2",.38,.66,.14,8),_t(S,.11,.09,.015,"#EFE7D2",.3,.648,.02,10),Rt(S,.15,.1,.15,"#3E6E3B",.3,.665,.02,8,4),_t(S,.065,.065,.012,"#D9433D",.3,.708,.02,8);let E=e("trellisTree",t,1.55,0,-1.06);for(let C=0;C<3;C++){let D=C*2.1+.4;Mt(E,[Math.cos(D)*.24,.04,Math.sin(D)*.24],[0,.26,0],.075,c,5,.05)}vt(Mt(E,[0,.015,0],[-.15,1.55,.15],.16,c,7,.12),.14),Mt(E,[-.15,1.55,.15],[-.85,2.38,.78],.1,c,6,.055),Mt(E,[-.15,1.55,.15],[.55,2.25,.35],.09,c,6,.05);for(let[C,D,x,T,N]of[[-.78,2.48,.85,1.32,Be.olive],[-.12,2.66,.36,1.48,"#7A824D"],[.54,2.34,.4,1.24,"#929158"],[-1.22,2.24,.96,.95,Be.olive]])vt(Rt(E,T,T*.74,T*.95,N,C,D,x,7,4),.12);for(let[C,D,x]of[[-.86,2.08,.96],[-.42,2.2,.62],[.24,2.15,.56],[-1.08,1.98,.82],[.55,2.02,.42]]){let T=C*1.25+.04,N=x*1.25+.12;Rt(E,.13,.11,.13,"#D9792E",T,D-.05,N,7,4),B(E,.04,.016,.04,"#485932",T,D+.007,N)}return _e(E,.22,0,.18,1.1),n(2.3,(C,D,x)=>{if(E.rotation.z=.016*Vt(C,.38)+.04*Bt(D,.1,.85)*Vt(D,3),E.position.y=.3*Math.abs(E.rotation.z),d.position.y=.155+.004*Vt(C,.8),!x)m.forEach(([T])=>{T.visible=!1}),M.visible=!1,b.forEach(([T])=>{T.visible=!1});else{let T=Bt(D,.14,.86);M.visible=T>.02,_.opacity=.75*T,M.scale.set(1,1,1),b.forEach(([F,P],z)=>{let G=((D-.18)*3+z*.5)%1;F.visible=T>.05&&D>.18,F.scale.setScalar(.6+G*2.4),P.opacity=.6*(1-G)*T});let N=Bt(D,.06,.84)*Math.sin(gi((D-.06)/.78)*Math.PI*6);v.rotation.x=-.45*N;let U=Math.max(0,-N);f.scale.set(1+U*.08,1-U*.09,1+U*.08),d.scale.set(1+.05*Bt(D,.2,.85),1,1+.05*Bt(D,.2,.85)),m.forEach(([F,P],z)=>{let G=(D-.14-z*.08)/.34;F.visible=G>0&&G<1,F.visible&&(F.position.set(i+Math.sin(z*1.9)*.05,.6-.42*G*G+.04*Math.sin(G*Math.PI),.25+G*.36),F.scale.setScalar(.85+Math.sin(G*Math.PI)*.45),P.opacity=.9*(1-G*.6))})}})}var Th=r=>Math.max(0,Math.min(1,r)),ke=(r,t,e)=>Th((r-t)/(e-t)),yp=r=>1-(1-Th(r))**3,Em=(r,t=3,e=5)=>Math.exp(-e*r)*Math.cos(ee*t*r),sa=r=>{let t=Th(r);return 4*t*(1-t)};function Tm(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function xp(r={}){let t=Tm(r.seed??61),{stage:e,part:n,addLight:i,finish:s}=ze("bus-stop",r),a=me((y,w)=>{y.fillStyle="#bcb39f",y.fillRect(0,0,w,w);for(let k=0;k<140;k++)y.fillStyle=k%2?"rgba(92,84,70,0.16)":"rgba(222,216,200,0.22)",y.fillRect(k*73%w,k*131%w,2+k%3,2+k%2);y.strokeStyle="rgba(84,76,64,0.24)",y.lineWidth=1.5;for(let k of[[[.2,.24],[.27,.35],[.29,.44]],[[.7,.18],[.73,.31],[.69,.42]]])y.beginPath(),k.forEach(([O,$],Q)=>Q===0?y.moveTo(O*w,$*w):y.lineTo(O*w,$*w)),y.stroke()},256),o=Qn("#b9b09c","#988c74");o.map=a;let l=me((y,w)=>{y.fillStyle="#8b7b66",y.fillRect(0,0,w,w);let k=y.createLinearGradient(0,w*.78,0,w);k.addColorStop(0,"rgba(76,62,46,0)"),k.addColorStop(1,"rgba(66,52,38,0.68)"),y.fillStyle=k,y.fillRect(0,w*.78,w,w*.22);for(let O=0;O<16;O++)y.fillStyle="rgba(62,48,34,0.22)",y.fillRect(O/16*w,0,2,w)},256),c=he("#8b7b66","#5e503f");c.map=l;let h=he("#8c785f","#604f3b",{planks:4}),u=he("#9c8669","#6e5a42",{planks:3}),p=he("#b59f80","#7e6a50",{planks:2}),d=Ee("#8c9295"),g=Ee("#92989b"),f=n("base",e);vt(B(f,2.6,.08,1.5,o,-.18,.04,0),.06);let v=-.18,m=n("posts",e,v,0,0),_=[[-1.14,.08,.56,2.26],[1.14,.08,.56,2.26],[-1.14,.08,-.56,2.12],[1.14,.08,-.56,2.12]];for(let[y,w,k,O]of _)vt(B(m,.09,O,.09,c,y,w+O/2,k),.06);for(let y=0;y<5;y++){let w=.24+y*.27;vt(B(m,2.24,.24,.036,h,0,w,-.56),.05)}for(let y of[-1.14,1.14]){for(let w=0;w<3;w++){let k=.24+w*.27;vt(B(m,.036,.24,1.06,h,y,k,0),.05)}Mt(m,[y,1.65,-.52],[y,2.18,.05],.025,c,6)}B(m,2.36,.08,.08,c,0,2.24,.56),B(m,2.36,.08,.08,c,0,2.1,-.56);let M=2.24,S=n("roof",e,v,M,.08);S.rotation.x=-.1;let E=En(S,2.6,1.58,.045,14,d,0,0,0),C=E.geometry.attributes.position;for(let y=0;y<C.count;y++){let w=C.getX(y),k=C.getY(y),O=C.getZ(y);w>1.02&&O<-.52&&C.setY(y,k-.045*((w-1.02)/.28))}E.geometry.computeVertexNormals(),B(S,2.6,.015,.04,"#8c5332",0,-.01,.78),B(S,.04,.015,1.56,"#8c5332",-1.28,-.01,0);let D=n("bench",m,0,.08,-.26);for(let y of[-.82,0,.82]){for(let w of[-.15,.15])B(D,.06,.36,.06,c,y,.18,w);B(D,.05,.045,.38,c,y,.36,0)}B(D,1.92,.032,.125,h,0,.395,-.14),B(D,1.92,.032,.125,p,0,.395,0);let x=B(D,1.92,.032,.125,h,0,.393,.14);x.rotation.z=-.012;let T=n("posters",m,0,1.02,-.535);for(let[y,w,k,O,$,Q]of[[-.78,.04,.24,.32,.05,"#ddd3bc"],[-.48,-.04,.2,.26,-.06,"#cfc4ab"],[.64,.02,.26,.3,-.04,"#e2dac6"]]){let J=me((nt,rt)=>{nt.fillStyle=Q,nt.fillRect(0,0,rt,rt),nt.fillStyle="rgba(72,62,52,0.52)",nt.fillRect(rt*.15,rt*.2,rt*.65,rt*.08),nt.fillStyle="rgba(84,74,62,0.36)",nt.fillRect(rt*.15,rt*.38,rt*.55,rt*.05),nt.fillRect(rt*.15,rt*.5,rt*.45,rt*.05),nt.fillStyle="#7b6852",nt.beginPath(),nt.moveTo(rt*.7,rt),nt.lineTo(rt,rt*.62),nt.lineTo(rt,rt),nt.closePath(),nt.fill()},128),lt=gt("#ffffff",{map:J,roughness:.9}),K=B(T,k,O,.004,lt,y,w,0);K.rotation.z=$}let N=n("timetable",m,.06,1.04,-.532);B(N,.46,.54,.024,"#6e5238",0,0,0);let U=me((y,w)=>{y.fillStyle="#ece4cf",y.fillRect(0,0,w,w),y.strokeStyle="#5a4634",y.lineWidth=6,y.strokeRect(8,8,w-16,w-16),y.fillStyle="#334d35",y.fillRect(14,14,w-28,w*.2),y.fillStyle="#f2ede0",y.font='bold 34px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',y.textAlign="center",y.textBaseline="middle",y.fillText("\uBC84\uC2A4 \uC2DC\uAC04\uD45C",w/2,14+w*.1),y.fillStyle="#383028",y.font='bold 30px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',["06 : 40","09 : 10","13 : 30","17 : 50"].forEach((O,$)=>{let Q=w*.36+$*w*.15;y.fillText(O,w*.5,Q),y.fillStyle="rgba(90,74,58,0.28)",y.fillRect(w*.14,Q+w*.065,w*.72,2),y.fillStyle="#383028"})},256);B(N,.4,.48,.008,gt("#ffffff",{map:U,roughness:.75}),0,0,.012);let F=n("signPole",e,1.44,0,.2);_t(F,.095,.105,.06,o,0,.03,0,10),_t(F,.032,.035,2.38,g,0,1.19,0,10);let P=n("sign",F,0,2.3,0),z=me((y,w)=>{let k=w/2,O=w/2,$=w*.46;y.fillStyle="#5f8a5a",y.fillRect(0,0,w,w),y.strokeStyle="#efe9d8",y.lineWidth=10,y.beginPath(),y.arc(k,O,$*.86,0,ee),y.stroke(),y.fillStyle="#efe9d8",y.beginPath(),y.roundRect(k-w*.16,O-w*.22,w*.32,w*.21,14),y.fill(),y.fillStyle="#5f8a5a",y.fillRect(k-w*.12,O-w*.18,w*.24,w*.09),y.fillStyle="#efe9d8",y.font='bold 42px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',y.textAlign="center",y.textBaseline="middle",y.fillText("\uBC84\uC2A4 \uC815\uB958\uC7A5",k,O+w*.14),y.fillStyle="#9aa0a3",y.beginPath(),y.ellipse(k-w*.24,O+w*.02,18,12,.3,0,ee),y.fill(),y.beginPath(),y.ellipse(k+w*.22,O-w*.2,15,10,-.4,0,ee),y.fill()},256),G=gt("#ffffff",{map:z,roughness:.48,metalness:.22}),j=gt("#5f8a5a",{roughness:.55,metalness:.25}),ht=Ct(P,"discMount",0,0,.036);ht.rotation.x=Math.PI/2;let ut=_t(ht,.25,.25,.026,[g,G,j],0,0,0,18);ut.rotation.y=Math.PI/2,B(P,.08,.04,.04,g,0,-.26,.018),B(P,.06,.16,.026,g,0,0,.014);let tt=n("lamp",S,0,-.05,.65);Mt(tt,[0,.04,0],[0,-.06,0],.012,g,6),ge(tt,.11,.065,g,0,-.075,0,12);let H=i(gt("#efe5c4",{roughness:.28}),"#ffba52",2.4);Rt(tt,.072,.078,.072,H,0,-.105,0,8,5);let Y=n("grass",e);for(let[y,w,k]of[[-1.42,.68,1],[-1.36,-.64,.95],[1.08,.74,.85],[1.46,.16,1.1],[.88,-.76,.9]])_e(Y,y,0,w,k);let q=n("chicken",e,v,.08,-.15),et=gt("#ece5d6",{roughness:.78}),st=gt("#b8402f",{roughness:.62}),dt=gt("#d49a38",{roughness:.65});Rt(q,.2,.17,.26,et,0,.14,0,8,5),Rt(q,.1,.1,.11,et,0,.24,.11,8,5),ge(q,.022,.055,dt,0,.23,.18,5).rotation.x=Math.PI/2,B(q,.024,.045,.07,st,0,.3,.11);let St=ge(q,.045,.11,et,0,.22,-.13,6);St.rotation.x=-.65;for(let y of[-.04,.04])Mt(q,[y,.08,0],[y,.004,.01],.01,dt,5);q.visible=!1,q.scale.setScalar(1e-4);let R=n("feathers",e),A=gt("#f4f1ea",{transparent:!0,opacity:0,depthWrite:!1,side:Pe}),W=[];for(let y=0;y<6;y++){let w=B(R,.065,.006,.024,A,v,.25,-.15);w.castShadow=!1,w.visible=!1,w.scale.setScalar(1e-4),W.push({mesh:w,vx:(t()-.5)*.65,vy:.35+t()*.35,vz:.25+t()*.55,spin:(t()-.5)*8,delay:y*.04,dieT:1.85+t()*.5})}let V=2.6;return s(V,(y,w,k)=>{let O=w*V;if(!k){tt.rotation.z=.03*Vt(y,.3),q.visible=!1,q.position.set(v,.08,-.15),q.scale.setScalar(1e-4),W.forEach(K=>{K.mesh.visible=!1,K.mesh.position.set(v,.25,-.15),K.mesh.scale.setScalar(1e-4)}),A.opacity=0;return}if(O<.35)P.rotation.y=-.15*mn(ke(O,0,.35));else if(O<1.2){let K=yp(ke(O,.35,1.2));P.rotation.y=-.15+(ee*2.5+.15)*K}else if(O<1.95){let K=ke(O,1.2,1.95);P.rotation.y=.28*Em(K,2.2,4.2)*(1-mn(ke(K,.72,1)))}if(O<.45){let K=mn(ke(O,0,.1))*(1-mn(ke(O,.3,.45)));S.position.y=M+.004*K*Math.sin(O*75)}let $=O>=.35&&O<2.15?.2*Math.sin(ee*2.2*ke(O,.35,2.15))*Math.exp(-2.4*ke(O,.35,2.15)):0;tt.rotation.z=.03*Vt(y,.3)+$,(O>=.42&&O<.56||O>=.78&&O<.94||!1)&&(H.emissive.lerp(new Pt("#ffe49a"),.9),H.emissiveIntensity+=1.65);let J=O>=.5&&O<2.45;if(q.visible=J,J){let K=v,nt=.08,rt=-.15,pt=1,At=1,Ut=1;if(O<.95){let zt=ke(O,.5,.95);rt=-.15+.9*yp(zt),nt=.08+.35*sa(zt)}else if(O<1.38){let zt=ke(O,.95,1.38),jt=.1*sa(ke(O,.95,1.04));pt=1-jt,At=1+jt*.5,rt=.75+.18*zt,nt=.004+.076*(1-mn(ke(O,.95,1.05)))+.35*.55*sa(zt)}else if(O<1.85){let zt=ke(O,1.38,1.85),jt=.08*sa(ke(O,1.38,1.46));pt=1-jt,At=1+jt*.5,rt=.93+.14*zt,nt=.004+.35*.55*.55*sa(zt)}else{let zt=ke(O,1.85,2.45);K=v+.35*zt,rt=1.07+.35*zt,nt=.004+.03*Math.abs(Math.sin(zt*ee*4)),Ut=Math.max(1e-4,1-mn(ke(O,2.12,2.45)))}q.position.set(K,nt,rt),q.rotation.y=O>=1.85?.65*mn(ke(O,1.85,2.15)):0,q.scale.set(At*Ut,pt*Ut,At*Ut)}else q.position.set(v,.08,-.15),q.scale.setScalar(1e-4);let lt=0;W.forEach(K=>{let nt=O-(.5+K.delay);if(nt<=0||O>=K.dieT){K.mesh.visible=!1,K.mesh.position.set(v,.25,-.15),K.mesh.scale.setScalar(1e-4);return}K.mesh.visible=!0;let rt=v+K.vx*nt+Math.sin(nt*6)*.04,pt=Math.max(.025,.25+K.vy*nt-.5*1.4*nt*nt),At=.15+K.vz*nt,Ut=1-mn(ke(O,K.dieT-.35,K.dieT));K.mesh.position.set(rt,pt,At),K.mesh.rotation.set(Math.sin(nt*5)*.6,nt*K.spin,Math.cos(nt*4)*.5),K.mesh.scale.setScalar(Math.max(1e-4,Ut)),lt=Math.max(lt,.85*Ut)}),A.opacity=lt})}var wh=[{id:"grandma-house",name:"\uD560\uBA38\uB2C8 \uC2AC\uB808\uC774\uD2B8\uC9D1",zone:"\uC2DC\uACE8 \uB9C8\uB2F9",accent:"#2E6896",create:up,budget:8e3,size:"\uB108\uBE44 6.4 m \xB7 \uB192\uC774 3.45 m \xB7 \uAE4A\uC774 4.6 m",gag:"\uBBF8\uB2EB\uC774 \uCC3D\uD638\uC9C0 \uBB38\uC774 \uC5F4\uB9AC\uACE0 \uAD74\uB69D\uC5D0\uC11C 5\uC5F0\uD0C0 \uC5F0\uAE30 \uACE0\uB9AC\uC640 \uD070 \uB9E4\uC5F0\uC774 \uD130\uC9C0\uBA70 \uCC98\uB9C8\uC758 \uACE0\uCD94\xB7\uC625\uC218\uC218\uAC00 \uD754\uB4E4\uB9BD\uB2C8\uB2E4.",note:"\uC0C8\uB9C8\uC744 \uD30C\uB791 \uACE8\uC2AC\uB808\uC774\uD2B8 \uC9C0\uBD95, \uD207\uB9C8\uB8E8\uC640 \uB3D7\uC790\uB9AC, \uB313\uB3CC \uC704 \uAC80\uC815 \uACE0\uBB34\uC2E0 \uD55C \uCF24\uB808\uAE4C\uC9C0 \uB2F4\uC558\uC2B5\uB2C8\uB2E4.",position:[-6.8,0,-4.6],rotationY:.14},{id:"stone-gate",name:"\uB3CC\uB2F4\uACFC \uCCA0\uB300\uBB38",zone:"\uC2DC\uACE8 \uB9C8\uB2F9",accent:"#3E7C59",create:dp,budget:5e3,size:"\uB108\uBE44 5.6 m \xB7 \uB192\uC774 2.35 m \xB7 \uAE4A\uC774 0.85 m",gag:"\uC591\uCABD \uCD08\uB85D \uCCA0\uB300\uBB38\uC774 \uACBD\uCCA9\uC744 \uCD95\uC73C\uB85C \uD65C\uC9DD \uC5F4\uB838\uB2E4\uAC00 \uD241\uACA8 \uB2EB\uD788\uBA70 \uC6B0\uCCB4\uD1B5 \uB69C\uAED1\uC774 \uC138 \uBC88 \uB35C\uCEF9\uAC70\uB9BD\uB2C8\uB2E4.",note:"\uAE30\uC640\uB97C \uC5B9\uC740 \uB3CC\uB2F4, \uB0A1\uC740 \uC6B0\uCCB4\uD1B5\uACFC \uB300\uBB38 \uB4F1, \uB2F4\uC7A5 \uB108\uBA38\uB85C \uBED7\uC740 \uAC10\uB098\uBB34 \uAC00\uC9C0\uB97C \uBC30\uCE58\uD588\uC2B5\uB2C8\uB2E4.",position:[-6.4,0,2.6],rotationY:.12},{id:"village-pump",name:"\uB9C8\uC744 \uD3C9\uC0C1\uACFC \uC791\uB450\uD38C\uD504",zone:"\uC2DC\uACE8 \uB9C8\uB2F9",accent:"#3A5998",create:vp,budget:6e3,size:"\uB108\uBE44 4.4 m \xB7 \uB192\uC774 3.25 m \xB7 \uAE4A\uC774 3.4 m",gag:"\uC791\uB450\uD38C\uD504 \uC190\uC7A1\uC774\uAC00 \uC138 \uBC88 \uC529\uC529\uD558\uAC8C \uC6C0\uC9C1\uC774\uACE0 \uBB3C\uC904\uAE30\uAC00 \uB3CC\uAD6C\uC720\uB85C \uD3EC\uBB3C\uC120\uC744 \uADF8\uB9AC\uBA70 \uC3DF\uC544\uC9D1\uB2C8\uB2E4.",note:"\uB0A8\uC0C9 \uBB34\uC1E0 \uC791\uB450\uD38C\uD504, \uBB3C\uAD6C\uC720, \uC18C\uBC18\uACFC \uC591\uC740\uC8FC\uC804\uC790\uAC00 \uB193\uC778 \uB098\uBB34 \uD3C9\uC0C1, \uADF8\uB298 \uAC10\uB098\uBB34\uB97C \uD55C \uC138\uD2B8\uB85C \uBB36\uC5C8\uC2B5\uB2C8\uB2E4.",position:[-.85,0,-4.2],rotationY:-.06},{id:"general-store",name:"\uB9CC\uBB3C\uC0C1\uD68C (\uAD6C\uBA4D\uAC00\uAC8C)",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#D45D2A",create:pp,budget:8e3,size:"\uB108\uBE44 5.2 m \xB7 \uB192\uC774 3.65 m \xB7 \uAE4A\uC774 4.2 m",gag:"\uC720\uB9AC \uBBF8\uB2EB\uC774\uBB38\uC774 \uC5F4\uB9AC\uACE0 \uAC04\uD310\uC774 \uD754\uB4E4\uB9AC\uBA70 \uC55E\uCABD \uC0AC\uD0D5 \uBCD1\uACFC \uACFC\uC77C \uC0C1\uC790\uAC00 \uCC28\uB840\uB85C \uAED1\uCDA9 \uB701\uB2C8\uB2E4.",note:"\uC8FC\uD669 \uC904\uBB34\uB2AC \uCC28\uC591, \uC30D \uAC13\uB4F1, \uB9CC\uBB3C\uC0C1\uD68C \uD604\uD310, \uB098\uBB34 \uD3C9\uBCA4\uCE58\uC640 \uC88C\uD310\uC758 \uC0AC\uD0D5 \uBCD1 \uC138 \uAC1C\uB97C \uD45C\uD604\uD588\uC2B5\uB2C8\uB2E4.",position:[1.35,0,1.25],rotationY:.48},{id:"barbershop",name:"\uC0BC\uAC70\uB9AC \uC774\uBC1C\uAD00",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#CC3333",create:fp,budget:7e3,size:"\uB108\uBE44 4.4 m \xB7 \uB192\uC774 3.85 m \xB7 \uAE4A\uC774 3.8 m",gag:"\uC0BC\uC0C9 \uD68C\uC804\uB4F1\uC774 \uACE0\uC18D \uD68C\uC804\uD558\uBA70 \uC5EC\uB2EB\uC774\uBB38\uC774 \uC5F4\uB9AC\uACE0 \uCD9C\uC785\uBB38\uC5D0\uC11C \uBE44\uB217\uBC29\uC6B8 \uC5EC\uC12F \uAC1C\uAC00 \uB465\uC2E4 \uB5A0\uC624\uB985\uB2C8\uB2E4.",note:"\uD0C0\uC77C \uD5C8\uB9AC\uBCBD\uACFC \uBC14\uB79C \uBBF8\uC7A5\uBCBD, \uAC00\uB85C\xB7\uC138\uB85C \uC774\uBC1C\uAD00 \uAC04\uD310, \uC601\uC5C5\uC911 \uD33B\uB9D0\uACFC \uD68C\uC804\uB4F1\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",position:[8.6,0,-1],rotationY:-.52},{id:"rice-mill",name:"\uB5A1\uBC29\uC557\uAC04",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#D99B26",create:mp,budget:7500,size:"\uB108\uBE44 5.4 m \xB7 \uB192\uC774 4.15 m \xB7 \uAE4A\uC774 4.4 m",gag:"\uAC74\uBB3C\uC774 \uBC29\uC544 \uCC27\uB4EF \uC138 \uBC88 \uB4E4\uC369\uC774\uACE0 \uAD74\uB69D\uC5D0\uC11C \uD558\uC580 \uAE40\uC774 \uC19F\uAD6C\uCE58\uBA70 \uC300\uC790\uB8E8\uB4E4\uC774 \uD30C\uB81B\uD2B8 \uC704\uC5D0\uC11C \uB701\uB2C8\uB2E4.",note:"\uB178\uB780 \uB5A1\uBC29\uC557\uAC04 \uD604\uD310, \uC678\uBCBD \uD68C\uC804 \uD480\uB9AC, \uD5DB\uAC04\uD615 \uBBF8\uB2EB\uC774\uBB38, \uB9C8\uB300\uC790\uB8E8 \uB124 \uD3EC\uB300\uC640 \uC9C0\uBD95 \uD658\uAE30\uAD6C\uB97C \uB2F4\uC558\uC2B5\uB2C8\uB2E4.",position:[5,0,-5.6],rotationY:-.05},{id:"market-stall",name:"\uC624\uC77C\uC7A5 \uC88C\uD310 \uCC9C\uB9C9",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#2B857D",create:gp,budget:5500,size:"\uB108\uBE44 3.6 m \xB7 \uB192\uC774 2.85 m \xB7 \uAE4A\uC774 2.4 m",gag:"\uCCAD\uB85D \uCC9C\uB9C9\uC774 \uBC14\uB78C\uC5D0 \uBD80\uD480\uACE0 \uC54C\uC804\uAD6C \uAC13\uB4F1\uC774 \uD754\uB4E4\uB9AC\uBA70 \uCC44\uC18C\xB7\uAC10 \uBC14\uAD6C\uB2C8 \uC138 \uAC1C\uAC00 \uBC88\uAC08\uC544 \uD280\uC5B4 \uC624\uB985\uB2C8\uB2E4.",note:"\uAE30\uC6B8\uC5B4\uC9C4 \uB098\uBB34 \uC9C4\uC5F4\uB300, \uBB34\xB7\uBC30\uCD94\xB7\uAC10\uC774 \uB2F4\uAE34 \uB300\uBC14\uAD6C\uB2C8, \uB9E4\uB2EC\uB9B0 \uC190\uC800\uC6B8\uACFC \uC2DC\uACE8\uCC44\uC18C \uD33B\uB9D0\uC744 \uBC30\uCE58\uD588\uC2B5\uB2C8\uB2E4.",position:[6.8,0,2.6],rotationY:-.82},{id:"market-arch",name:"\uC74D\uB0B4\uC2DC\uC7A5 \uC785\uAD6C \uC544\uCE58",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#A83248",create:_p,budget:5e3,size:"\uB108\uBE44 6.8 m \xB7 \uB192\uC774 4.65 m \xB7 \uAE4A\uC774 1.15 m",gag:"\uC74D\uB0B4\uC2DC\uC7A5 \uAC04\uD310\uC774 \uB4E4\uC369\uC774\uACE0 \uB9CC\uAD6D\uAE30 \uC5F4\uD55C \uC7A5\uC774 \uD384\uB7ED\uC774\uBA70 \uC591\uCABD \uB465\uADFC \uAC00\uB85C\uB4F1\uC774 \uBC88\uAC08\uC544 \uBC18\uC9DD\uC785\uB2C8\uB2E4.",note:"\uCF58\uD06C\uB9AC\uD2B8 \uC8FC\uCDA7\uB3CC \uC704 \uCCA0\uC81C \uD2B8\uB7EC\uC2A4 \uAE30\uB465, \uC8FC\uD64D\uBE5B \uC74D\uB0B4\uC2DC\uC7A5 \uC544\uCE58 \uAC04\uD310, \uC904\uC5D0 \uB9E4\uB2E8 \uC624\uC77C\uC7A5 \uAE43\uBC1C\uC744 \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.",position:[4.5,0,5.4],rotationY:-.18},{id:"bus-stop",name:"\uC2DC\uACE8 \uBC84\uC2A4 \uC815\uB958\uC7A5",zone:"\uC74D\uB0B4 \uC2DC\uC7A5",accent:"#5F8A5A",create:xp,budget:5e3,size:"\uB108\uBE44 2.85 m \xB7 \uB192\uC774 2.40 m \xB7 \uAE4A\uC774 1.35 m",gag:"\uD45C\uC9C0\uD310\uC774 \uD33D\uC774\uCC98\uB7FC \uBE59\uAE00 \uB3CC\uACE0 \uCC98\uB9C8 \uC54C\uC804\uAD6C\uAC00 \uAE5C\uBE61\uC774\uBA70, \uBCA4\uCE58 \uBC11\uC5D0 \uC228\uC5B4 \uC788\uB358 \uC2DC\uACE8 \uB2ED\uC774 \uD478\uB4DC\uB355 \uD280\uC5B4\uB098\uC640 \uAE43\uD138\uC744 \uB0A0\uB9AC\uBA70 \uB3C4\uB9DD\uCE69\uB2C8\uB2E4.",note:"\uB098\uBB34 \uAE30\uB465\uACFC \uACE8\uD568\uC11D \uCC28\uC591\xB7\uC138\uC6D4 \uD0C4 \uB098\uBB34 \uBCA4\uCE58\xB7\uCD08\uB85D \uC6D0\uD615 \uC815\uB958\uC7A5 \uD45C\uC9C0\uD310\xB7\uBE44\uB2D0 \uB290\uB08C\uC758 \uBC84\uC2A4 \uC2DC\uAC04\uD45C\xB7\uC804\uB2E8\uC9C0\xB7\uB178\uC744 \uCC98\uB9C8 \uC54C\uC804\uAD6C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",position:[-10.2,0,6.4],rotationY:.38}];var Jt=r=>document.getElementById(r),Ch=document.body.dataset.prefix||"./",Mp=wh.find(r=>r.id===document.body.dataset.item),Tp=Jt("stage"),cs=Jt("scene"),Sp=Jt("announcer");function vi(r){Sp&&(Sp.textContent=r)}var rn;try{rn=new jo({canvas:cs,antialias:!0,alpha:!1})}catch(r){throw Jt("label").textContent="WebGL\uC744 \uCD08\uAE30\uD654\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",Jt("detail").innerHTML='<p class="notice">\uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C WebGL \uB80C\uB354\uB9C1\uC744 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544 3D \uC7A5\uBA74\uC744 \uD45C\uC2DC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.</p>',r}rn.setPixelRatio(Math.min(devicePixelRatio,2));rn.shadowMap.enabled=!0;rn.shadowMap.type=wo;rn.toneMapping=$s;rn.toneMappingExposure=1.04;rn.outputColorSpace=Fe;var on=new Ji,Tn=new Ve(34,1,.05,160),_i=new Zo(Tn,cs);_i.enableDamping=!0;_i.maxPolarAngle=Math.PI*.48;var{key:Rh,setMood:wm}=Zd(on,rn);Rh.shadow.intensity=.44;var Am=gt("#d4d4c1",{roughness:.94}),dr=new oe(new Xn(180,180),Am);dr.rotation.x=-Math.PI/2;dr.receiveShadow=!0;dr.position.y=-.015;on.add(dr);var Me=new Xe;Me.name="villageEnv";on.add(Me);var Cm=me((r,t)=>{r.fillStyle="#BDA888",r.fillRect(0,0,t,t);for(let e=0;e<160;e++)r.fillStyle=e%3===0?"#CEBC9D":e%2===0?"#A99474":"#968264",r.globalAlpha=.14+e%4*.05,r.beginPath(),r.arc(e*73%t,e*131%t,4+e%7*5,0,ee),r.fill();r.globalAlpha=.35;for(let e=0;e<240;e++)r.fillStyle=e%2===0?"#7D6E59":"#D5C6AA",r.fillRect(e*47%t,e*89%t,2+e%3,2+e%2)},512,{repeat:[4,3]}),wp=me((r,t)=>{r.fillStyle="#808080",r.fillRect(0,0,t,t);for(let e=0;e<280;e++)r.fillStyle=e%2===0?"#a8a8a8":"#585858",r.fillRect(e*47%t,e*89%t,3+e%4,3+e%3)},512,{repeat:[4,3],linear:!0}),Rm=gt("#ffffff",{map:Cm,bumpMap:wp,bumpScale:.016,roughness:.94});vt(B(Me,27.5,.14,18.8,Rm,.8,-.085,-.4),.05);B(Me,12.2,.025,10.6,"#C4AF90",-5.4,-.004,-1.2);var Ap=gt("#A89479",{bumpMap:wp,bumpScale:.02,roughness:.95}),Pm=B(Me,4.4,.025,13.8,Ap,4.3,-.003,.2);Pm.rotation.y=-.22;for(let r of[-.85,.85]){let t=B(Me,.45,.012,13.2,"#97836A",4.3+r*Math.cos(-.22),.005,.2-r*Math.sin(-.22));t.rotation.y=-.22}var Im=B(Me,15.8,.024,3.1,Ap,.2,-.004,-.8);Im.rotation.y=.08;for(let r=0;r<10;r++){let t=-4.2+r*1.15,e=B(Me,.56,.09,.22,r%2?"#8E8575":"#9B9281",1.65-t*.22,.03,t);e.rotation.y=-.22+(r%3-1)*.05}for(let r=0;r<7;r++)B(Me,.62,.1,.24,"#8A8070",-10.8+r*1.45,.03,-7.85);var oa=new Xe;oa.position.set(-2.5,0,1.9);oa.rotation.y=.25;Me.add(oa);_t(oa,.055,.07,1.55,"#68472C",0,.775,0,7);Te(oa,"\uC74D\uB0B4\uC2DC\uC7A5 \u2192",.88,.26,.04,{bg:"#EFE7D2",fg:"#33261C",border:"#8B5E3C",frame:"#5A3E2A"},.12,1.38,.06);for(let r=0;r<20;r++){let t=-11.4+r*1.24;_t(Me,.045,.06,.68,"#8B5E3C",t,.34,-8.8,6)}Mt(Me,[-11.5,.24,-8.8],[12.3,.24,-8.8],.032,"#9E734E",6);Mt(Me,[-11.5,.5,-8.8],[12.3,.5,-8.8],.032,"#9E734E",6);for(let[r,t,e,n]of[[-11.2,-7.8,1.18,!0],[1.8,-8.4,1,!1],[11,-6.8,1.12,!0]]){let i=new Xe;if(i.position.set(r,0,t),Me.add(i),_t(i,.14*e,.23*e,1.9*e,"#5A3E2A",0,.95*e,0,7),n)vt(Rt(i,2.3*e,1.5*e,2.2*e,"#6E7949",0,2.2*e,0,8,5),.1),vt(Rt(i,1.8*e,1.3*e,1.7*e,"#7F8853",.45*e,2.65*e,.25*e,7,4),.1),vt(Rt(i,1.5*e,1.1*e,1.4*e,"#8A8F5A",-.55*e,2.35*e,-.2*e,7,4),.1);else{vt(Rt(i,2.2*e,1.7*e,2.1*e,"#7F8654",0,2.3*e,0,8,5),.1),vt(Rt(i,1.6*e,1.3*e,1.5*e,"#8A8F5A",.65*e,2*e,.35*e,7,4),.1);for(let[s,a,o]of[[-.5,1.9,.7],[.6,1.8,.5],[.1,2.1,.8]])Rt(i,.11,.095,.11,"#E07428",s*e,a*e,o*e,6,3)}}var Ph=[-10.4,0,4.6],Ih=[11.6,0,-4.6];for(let[r,,t]of[Ph,Ih]){_t(Me,.09,.12,5.4,"#a69e8c",r,2.7,t,8),B(Me,1.06,.08,.09,"#7a593c",r,4.95,t),Mt(Me,[r-.36,4.95,t],[r,4.62,t],.018,"#6B4D33",5),Mt(Me,[r+.36,4.95,t],[r,4.62,t],.018,"#6B4D33",5);for(let e of[-.36,.36])_t(Me,.034,.038,.07,"#EAE4D0",r+e,5.02,t,8)}gn(Me,[[Ph[0]+.36,5.02,Ph[2]],[-3,4.1,1.6],[4.4,4.05,-1.6],[Ih[0]-.36,5.02,Ih[2]]],.015,"#423d35",18,4);for(let[r,t]of[[-10.6,5.2],[-9.4,-7.2],[-3.2,-7.6],[2.4,-7.4],[9.8,-7.8],[11.8,4.8],[-2.8,5.2],[8.8,5.6]])_e(Me,r,0,t,1.25);var Cp=[];for(let r=0;r<16;r++){let t=gt("#ffe6a3",{emissive:"#ffcf66",emissiveIntensity:.9,transparent:!0,opacity:.45}),e=Rt(Me,.06,.06,.06,t,-9+r*1.2,1+r%4*.7,-5+r*3%10,5,3);e.castShadow=!1,Cp.push([e,t,e.position.clone(),r])}var nn=wh.map(r=>{let t=r.create();on.add(t.root);let e=new Xe;return e.add(Kd(t.root).mesh),on.add(e),{...r,api:t,contact:e}}),ur=new Xe;ur.name="companionProps";ur.visible=!1;on.add(ur);var wn=null,ti=!1,tl="",Dm={mompe:{pos:[-9.2,0,-2],rotY:.36},jangdok:{pos:[-3.9,0,-4.2],rotY:-.25},darai:{pos:[-5.6,0,-1.4],rotY:.2},kimchi:{pos:[-5.6,.14,-1.35],rotY:.5},"rice-cooker":{pos:[-5.95,.43,-2.65],rotY:.14},"rice-dispenser":{pos:[-5.45,.43,-2.65],rotY:.14},"crt-tv":{pos:[-7.05,.43,-2.8],rotY:.14},"stand-fan":{pos:[-1.1,.49,-4.55],rotY:-.2},"walker-cart":{pos:[-4.4,0,1.6],rotY:.9},tiller:{pos:[-9.4,0,1],rotY:.85},"village-speaker":{pos:[-2.4,0,-.4],rotY:.25},"yeontan-stove":{pos:[-3.3,0,-2.4],rotY:.3},handcart:{pos:[3.6,0,-2.6],rotY:-.5},popper:{pos:[3.9,0,3.9],rotY:.4},hojokban:{pos:[-5.25,.43,-2.15],rotY:.14},"najeon-box":{pos:[-6.4,.43,-2.25],rotY:.14},"yugi-setting":{pos:[-5.25,.43+.273*.86,-2.15],rotY:.14},gomusin:{pos:[-5.2,0,-1.7],rotY:.14},dosirak:{pos:[3.35,0,2.35],rotY:.14},"phone-booth":{pos:[-1.9,0,2.9],rotY:.3},"cargo-bike":{pos:[-4.6,0,3.25],rotY:0},nureongi:{pos:[-7.5,0,3.8],rotY:.25}};function Lm(r){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");return t.setAttribute("viewBox","0 0 32 32"),t.setAttribute("width","26"),t.setAttribute("height","26"),t.setAttribute("aria-hidden","true"),t.innerHTML=`<polygon points="4,15 16,5 28,15" fill="${r}"/><rect x="7" y="15" width="18" height="12" fill="#e7dec8" stroke="#5a3e2a" stroke-width="1.5"/><rect x="13" y="19" width="6" height="8" fill="#7c5334"/>`,t}var Nm=Jt("list"),Rp=new Map,Nt=null,ei=!0,en=!1,ni=!1,$o=null,Dh=0;for(let r of nn){let t=document.createElement("li"),e=document.createElement("button");e.className="row",e.type="button",e.setAttribute("aria-pressed","false");let n=document.createElement("span");n.className="thumb",n.append(Lm(r.accent));let i=document.createElement("span");i.className="row-text";let s=document.createElement("b");s.textContent=r.name;let a=document.createElement("span");a.className="row-zone",a.textContent=r.zone,i.append(s,a);let o=document.createElement("small");o.textContent=r.api.triangles.toLocaleString()+" \u25B3",e.append(n,i,o),e.onclick=()=>la(r),t.append(e),Nm.append(t),Rp.set(r,e)}function Um(r){let t=new Set;return r.root.traverse(e=>{e.isGroup&&!["motion",r.root.name].includes(e.name)&&t.add(e.name)}),[...t]}function el(){wm(en),en?(on.background=new Pt(Nt?"#e6b894":"#dca277"),on.fog=Nt?null:new Or(14261103,.014),rn.toneMappingExposure=1.02,dr.material.color.set(Nt?"#c9a585":"#b99374")):(on.background=new Pt(Nt?"#eeeee7":"#e5e0d0"),on.fog=Nt?null:new Or(15065296,.011),rn.toneMappingExposure=1.04,dr.material.color.set(Nt?"#e3e3d7":"#d4d4c1"));for(let r of nn){let t=r.api.root.userData.nightLights||[];for(let e of t)e.material.emissive.copy(en?e.duskColor:e.dayColor),e.material.emissiveIntensity=en?e.duskIntensity:e.dayIntensity}if(wn)for(let r of wn){let t=r.api.root.userData.nightLights||[];for(let e of t)e.material.emissive.copy(en?e.duskColor:e.dayColor),e.material.emissiveIntensity=en?e.duskIntensity:e.dayIntensity}}function Nh(){let r=new L,t=new L;if(Nt){let a=new Re().setFromObject(Nt.api.root);a.getSize(t),a.getCenter(r)}else r.set(.6,1.1,-.5),t.set(24.5,5.2,15.5);let e=Nt?Jd(Nt.id):new L(2,4.2,7.6),n=Nt?Math.max(t.y,t.x/Tn.aspect,t.z/Tn.aspect,(t.x+t.z)*.52):Math.max(9.8,24/Tn.aspect),i=(Nt?1.38:1.24)*n/(2*Math.tan(ar.degToRad(Tn.fov/2)));_i.target.copy(r),Tn.position.copy(r).addScaledVector(e.normalize(),i),_i.minDistance=i*.18,_i.maxDistance=i*3.2,_i.update();let s=Nt?Math.max(n*1.35,3):16.5;Object.assign(Rh.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:1,far:60}),Rh.shadow.camera.updateProjectionMatrix()}function Lh(){let r=Jt("detail");if(r.replaceChildren(),Nt){let t=document.createElement("h2");t.textContent=`${Nt.name} (${Nt.zone})`;let e=document.createElement("p");e.className="muted",e.textContent=`${Nt.size} \xB7 \uC0BC\uAC01\uD615 ${Nt.api.triangles.toLocaleString()} / ${Nt.budget.toLocaleString()} \u25B3`;let n=document.createElement("p");n.textContent=Nt.note;let i=document.createElement("p");i.textContent="\uC5F0\uCD9C: "+Nt.gag;let s=document.createElement("div");s.className="detail-links";let a=document.createElement("a");a.href=`${Ch}buildings/${Nt.id}/${Nt.id}.preview.html`,a.textContent="\uAC1C\uBCC4 \uBBF8\uB9AC\uBCF4\uAE30 \uD398\uC774\uC9C0 \uC5F4\uAE30",s.append(a);let o=document.createElement("details"),l=document.createElement("summary");l.textContent="\uC870\uB9BD \uBD80\uD488 \uBAA9\uB85D \uBCF4\uAE30";let c=document.createElement("p");c.textContent=Um(Nt.api).join(" \xB7 "),o.append(l,c),r.append(t,e,n,i,s,o)}else{let t=document.createElement("h2");t.textContent="1980\u201390\uB144\uB300 \uC2DC\uACE8 \uB9C8\uC744\uACFC \uC74D\uB0B4 \uC2DC\uC7A5 \uBC30\uCE58";let e=document.createElement("p");if(e.textContent="\uC67C\uCABD\uC5D0\uB294 \uD560\uBA38\uB2C8 \uC2AC\uB808\uC774\uD2B8\uC9D1\uACFC \uB3CC\uB2F4\xB7\uB300\uBB38\xB7\uB9C8\uC744 \uD3C9\uC0C1 \uB9C8\uB2F9\uC774, \uC624\uB978\uCABD\uC5D0\uB294 \uB9CC\uBB3C\uC0C1\uD68C\xB7\uC0BC\uAC70\uB9AC \uC774\uBC1C\uAD00\xB7\uB5A1\uBC29\uC557\uAC04\xB7\uC624\uC77C\uC7A5 \uCC9C\uB9C9\uACFC \uC74D\uB0B4\uC2DC\uC7A5 \uC544\uCE58\uAC00 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uAC74\uBB3C\uC744 \uD074\uB9AD\uD558\uBA74 \uAC00\uAE4C\uC774\uC11C \uBD80\uD488\uC744 \uC0B4\uD3B4\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.",r.append(t,e),tl){let n=document.createElement("p");n.className="notice",n.textContent=tl,r.append(n)}}}function Uh(){Jt("explode").setAttribute("aria-pressed",String(ni)),Jt("explode").textContent=ni?"\uBD80\uD488 \uBAA8\uC73C\uAE30":"\uBD80\uD488 \uD3BC\uCE58\uAE30"}function la(r){Nt=r,ni=!1,$o=null,Dh++;for(let n of nn)n.api.root.visible=!r||n===r,r?(n.api.root.position.set(0,0,0),n.api.root.rotation.y=0):(n.api.root.position.fromArray(n.position),n.api.root.rotation.y=n.rotationY||0),n.contact.position.copy(n.api.root.position),n.contact.rotation.copy(n.api.root.rotation),n.contact.visible=!!r&&n===r,n.api.idleEnabled=ei,n.api.stopGag?.(),Rp.get(n).setAttribute("aria-pressed",String(n===r));Me.visible=!r,dr.position.y=r?-.0012:-.155,ur.visible=!r&&ti;let t=Jt("main-heading");t&&(t.textContent=r?r.name:"\uC2DC\uACE8\uB3D9\uB124 \xB7 \uC74D\uB0B4\uC2DC\uC7A5 \uC804\uCCB4 \uBC30\uCE58"),Jt("label").textContent=r?r.name:`\uC2DC\uACE8\uB3D9\uB124 \xB7 \uC74D\uB0B4\uC2DC\uC7A5 (${nn.length}\uAC1C \uC7A5\uC18C)`,Jt("gag").textContent=r?"\uC5F0\uCD9C!":"\uB9C8\uC744 \uC804\uCCB4 \uC5F0\uCD9C!",Jt("explode").hidden=!r,Uh(),Jt("props-toggle").hidden=!!r;let e=nn.reduce((n,i)=>n+i.api.triangles,0);Jt("stats").textContent=r?`${r.api.triangles.toLocaleString()} / ${r.budget.toLocaleString()} \u25B3`:`\uCD1D ${e.toLocaleString()} \u25B3 (${nn.length}\uAC1C \uAC74\uBB3C)`,el(),Lh(),Nh(),vi(r?`${r.name} \uC120\uD0DD\uB428`:"\uB9C8\uC744 \uC804\uCCB4 \uBCF4\uAE30\uB85C \uC804\uD658\uB428")}Jt("village").onclick=()=>la(null);function Pp(){ni=!1,Uh();let r=++Dh,t=Nt?[Nt]:nn,e=t.map(n=>(n.contact.visible=!1,n.api.playGag()));if(!Nt&&ti&&wn)for(let n of wn)e.push(n.api.playGag());Promise.all(e).then(()=>{if(r===Dh)for(let n of t)n.contact.visible=!!Nt&&n===Nt&&!ni}),vi(Nt?`${Nt.name} \uC5F0\uCD9C \uC2E4\uD589`:"\uB9C8\uC744 \uC804\uCCB4 \uC5F0\uCD9C \uC2E4\uD589")}Jt("gag").onclick=Pp;Jt("idle").onclick=()=>{ei=!ei,nn.forEach(r=>{r.api.idleEnabled=ei}),wn&&wn.forEach(r=>{r.api.idleEnabled=ei}),Jt("idle").setAttribute("aria-pressed",String(ei)),Jt("idle").textContent="\uB300\uAE30 \uB3D9\uC791 "+(ei?"\uCF1C\uC9D0":"\uAEBC\uC9D0"),vi("\uB300\uAE30 \uB3D9\uC791 "+(ei?"\uCF1C\uC9D0":"\uAEBC\uC9D0"))};Jt("sunset").onclick=()=>{en=!en,Jt("sunset").setAttribute("aria-pressed",String(en)),Jt("sunset").textContent=en?"\uB0AE \uD587\uC0B4":"\uB178\uC744 \uBD84\uC704\uAE30",el(),vi(en?"\uB178\uC744 \uBD84\uC704\uAE30\uB85C \uC804\uD658":"\uB0AE \uD587\uC0B4\uB85C \uC804\uD658")};Jt("explode").onclick=()=>{ni=!ni,Nt&&(Nt.contact.visible=!ni),Uh(),vi(ni?"\uBD80\uD488 \uD3BC\uCE58\uAE30 \uCF1C\uC9D0":"\uBD80\uD488 \uBAA8\uC73C\uAE30")};async function Ip(){if(wn)return ti=!ti,ur.visible=!Nt&&ti,Jt("props-toggle").setAttribute("aria-pressed",String(ti)),Jt("props-toggle").textContent=ti?"\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uC228\uAE30\uAE30":"\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uBD88\uB7EC\uC624\uAE30",vi(ti?"\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uD45C\uC2DC\uB428":"\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uC228\uAE40"),!0;Jt("props-toggle").disabled=!0,Jt("props-toggle").textContent="\uC18C\uD488 \uBD88\uB7EC\uC624\uB294 \uC911\u2026";try{let r=[`${Ch}../country-yard/catalog.js`,`${Ch}../\uC2DC\uACE8\uB9C8\uB2F9/catalog.js`],t=null;for(let e of r)try{t=await import(e);break}catch{}if(!t)throw new Error("Companion set catalog not found");return wn=t.catalog.map(e=>{let n=e.create({idle:ei}),i=Dm[e.id]||{pos:e.position,rotY:0};return n.root.position.fromArray(i.pos),n.root.rotation.y=i.rotY,ur.add(n.root),{id:e.id,api:n}}),ti=!0,ur.visible=!Nt,el(),tl=`\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 ${wn.length}\uC885\uC744 \uD560\uBA38\uB2C8 \uB9C8\uB2F9\uACFC \uD207\uB9C8\uB8E8, \uC2DC\uC7A5 \uAE38\uAC00\uC5D0 \uD568\uAED8 \uBC30\uCE58\uD588\uC2B5\uB2C8\uB2E4.`,Jt("props-toggle").setAttribute("aria-pressed","true"),Jt("props-toggle").textContent="\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uC228\uAE30\uAE30",Lh(),vi(`\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 ${wn.length}\uC885\uC744 \uBD88\uB7EC\uC654\uC2B5\uB2C8\uB2E4`),!0}catch(r){return console.warn("Companion props not loaded:",r),tl="\uC0C1\uC704 \uD3F4\uB354(../country-yard/catalog.js \uB610\uB294 ../\uC2DC\uACE8\uB9C8\uB2F9/catalog.js)\uC5D0\uC11C \uC2E4\uD589\uD558\uBA74 \uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488\uB3C4 \uD568\uAED8 \uBD88\uB7EC\uC62C \uC218 \uC788\uC2B5\uB2C8\uB2E4.",Jt("props-toggle").setAttribute("aria-pressed","false"),Jt("props-toggle").textContent="\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uC5C6\uC74C",Lh(),vi("\uC2DC\uACE8\uB9C8\uB2F9 \uC18C\uD488 \uD3F4\uB354\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"),!1}finally{Jt("props-toggle").disabled=!1}}Jt("props-toggle").onclick=Ip;Jt("reset").onclick=Nh;var bp=new Ys,Ep=new ot,Qo=null;cs.addEventListener("pointerdown",r=>{Qo=[r.clientX,r.clientY]});cs.addEventListener("pointerup",r=>{if(!Qo||Math.hypot(r.clientX-Qo[0],r.clientY-Qo[1])>5)return;let t=cs.getBoundingClientRect();Ep.set(2*(r.clientX-t.left)/t.width-1,1-2*(r.clientY-t.top)/t.height),bp.setFromCamera(Ep,Tn);let e=[];for(let a of Nt?[Nt]:nn)a.api.root.traverseVisible(o=>{o.isMesh&&!o.name.endsWith("-contactShadow")&&e.push(o)});let n=bp.intersectObjects(e,!1)[0];if(!n)return;let i=n.object;if(Nt){let a=i.parent;for(;a&&a.parent&&a.parent.name!=="motion"&&a.parent!==Nt.api.root;)a=a.parent;$o=a?a.name:i.parent.name,Jt("label").textContent=`${Nt.name} \xB7 ${$o}`,vi(`${Nt.name} \uBD80\uD488 ${$o}`);return}for(;i.parent&&i.parent!==on;)i=i.parent;let s=nn.find(a=>a.api.root===i);s&&la(s)});function Dp(){let{width:r,height:t}=Tp.getBoundingClientRect();r<2||t<2||(rn.setSize(r,t,!1),Tn.aspect=r/t,Tn.updateProjectionMatrix(),Nh())}Dp();la(Mp?nn.find(r=>r.id===Mp.id):null);new ResizeObserver(Dp).observe(Tp);var Ah=0,aa=0;function Lp(r){ei&&(aa+=r);for(let t of Nt?[Nt]:nn)t.api.update(r);if(!Nt&&ti&&wn)for(let t of wn)t.api.update(r);if(!Nt)for(let[t,e,n,i]of Cp)t.position.set(n.x+Math.sin(aa*.4+i)*.45,n.y+Math.sin(aa*.7+i*1.3)*.25,n.z+Math.cos(aa*.35+i)*.45),e.opacity=(en?.85:.28)*(.55+.45*Math.sin(aa*2.1+i));Nt&&ni&&Qd(Nt.api.root,1.42,1.22),_i.update(),rn.render(on,Tn)}rn.setAnimationLoop(r=>{let t=Ah?Math.min((r-Ah)/1e3,.12):0;Ah=r,Lp(t)});window.__k3dVillage={selectById(r){la(r&&nn.find(t=>t.id===r)||null)},setSunset(r){en=!!r,Jt("sunset").setAttribute("aria-pressed",String(en)),Jt("sunset").textContent=en?"\uB0AE \uD587\uC0B4":"\uB178\uC744 \uBD84\uC704\uAE30",el()},playGag:Pp,step:Lp,renderFrame(){_i.update(),rn.render(on,Tn)},capturePng(){return _i.update(),rn.render(on,Tn),cs.toDataURL("image/png")},checkAllGround(){return nn.map(r=>({id:r.id,name:r.name,triangles:r.api.triangles,budget:r.budget,minY:Number(hp(r.api,40).toFixed(4))}))},loadProps:Ip,getStats(){return nn.map(r=>({id:r.id,name:r.name,triangles:r.api.triangles,budget:r.budget}))}};})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
