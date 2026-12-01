(()=>{var tr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},er={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wu=0,uc=1,Au=2;var ga=1,ko=2,ds=3,ps=0,pn=1,pe=2,pi=0,_a=1,dc=2,pc=3,fc=4,Ru=5;var fs=100,Cu=101,Pu=102,Iu=103,Lu=104,Du=200,Nu=201,Uu=202,Fu=203,Ou=204,Bu=205,zu=206,ku=207,Gu=208,Vu=209,Hu=210,Wu=211,Xu=212,ju=213,qu=214,mc=0,gc=1,_c=2,Go=3,vc=4,yc=5,xc=6,Mc=7,Yu=0,Zu=1,Ju=2,ti=0,bc=1,Sc=2,Tc=3,va=4,Ec=5,wc=6,Ac=7;var Rc=300,ms=301,xr=302,Vo=303,Ho=304,ya=306,an=1e3,ci=1001,io=1002,un=1003,Ku=1004;var xa=1005;var Qe=1006,Wo=1007;var Mr=1008;var Nn=1009,Cc=1010,Pc=1011,gs=1012,Xo=1013,Di=1014,Gn=1015,fi=1016,jo=1017,qo=1018,_s=1020,Ic=35902,Lc=35899,$u=1021,Qu=1022,ei=1023,nr=1026,br=1027,Yo=1028,Zo=1029,vs=1030,Dc=1031;var Nc=1033,Jo=33776,Ko=33777,$o=33778,Qo=33779,Uc=35840,Fc=35841,Oc=35842,Bc=35843,zc=36196,kc=37492,Gc=37496,Vc=37488,Hc=37489,Wc=37490,Xc=37491,jc=37808,qc=37809,Yc=37810,Zc=37811,Jc=37812,Kc=37813,$c=37814,Qc=37815,th=37816,eh=37817,nh=37818,ih=37819,rh=37820,sh=37821,ah=36492,oh=36494,lh=36495,ch=36283,hh=36284,uh=36285,dh=36286;var Xs=2300,ro=2301,no=2302,$l=2303,Ql=2400,tc=2401,ec=2402;var td=0,ed=1,Ni="",Oe="srgb",mr="srgb-linear",js="linear",Se="srgb";var fr=7680;var nd=512,id=513,rd=514,tl=515,sd=516,ad=517,el=518,od=519,nc=35044;var ph="300 es",Ci=2e3,$r=2001;function Ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){let i=qs("canvas");return i.style.display="block",i}var Jh={},Qr=null;function fh(...i){let t="THREE."+i.shift();Qr?Qr("log",t,...i):console.log(t,...i)}function cd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){let t="THREE."+(i=cd(i)).shift();if(Qr)Qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){let t="THREE."+(i=cd(i)).shift();if(Qr)Qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ys(...i){let t=i.join(" ");t in Jh||(Jh[t]=!0,qt(...i))}function hd(i,t,e){return new Promise(function(n,r){setTimeout(function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}},e)})}var ud={[mc]:1,[_c]:6,[vc]:7,[Go]:5,[gc]:0,[xc]:2,[Mc]:4,[yc]:3},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n!==void 0&&n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=1234567,Jr=Math.PI/180,ts=180/Math.PI;function Sr(){let i=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(ln[255&i]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[255&t]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[63&e|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[255&n]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function ic(i,t){return(i%t+t)%t}function Vs(i,t,e){return(1-e)*i+e*t}function Zr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var Tr={DEG2RAD:Jr,RAD2DEG:ts,generateUUID:Sr,clamp:ne,euclideanModulo:ic,mapLinear:function(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)},inverseLerp:function(i,t,e){return i!==t?(e-i)/(t-i):0},lerp:Vs,damp:function(i,t,e,n){return Vs(i,t,1-Math.exp(-e*n))},pingpong:function(i,t=1){return t-Math.abs(ic(i,2*t)-t)},smoothstep:function(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*(3-2*i)},smootherstep:function(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*i*(i*(6*i-15)+10)},randInt:function(i,t){return i+Math.floor(Math.random()*(t-i+1))},randFloat:function(i,t){return i+Math.random()*(t-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(Kh=i);let t=Kh+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(i){return i*Jr},radToDeg:function(i){return i*ts},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),d=a((t-n)/2),f=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:gn,denormalize:Zr},bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],f=s[a+1],g=s[a+2],p=s[a+3];if(u!==p||l!==d||c!==f||h!==g){let v=l*d+c*f+h*g+u*p;v<0&&(d=-d,f=-f,g=-g,p=-p,v=-v);let m=1-o;if(v<.9995){let _=Math.acos(v),x=Math.sin(_);m=Math.sin(m*_)/x,l=l*m+d*(o=Math.sin(o*_)/x),c=c*m+f*o,h=h*m+g*o,u=u*m+p*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+p*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($h.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return El.copy(this).projectOnVector(t),this.sub(El)}reflect(t){return this.sub(El.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new F,$h=new tn,ie=class i{constructor(t,e,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],p=r[0],v=r[3],m=r[6],_=r[1],x=r[4],b=r[7],y=r[2],S=r[5],C=r[8];return s[0]=a*p+o*_+l*y,s[3]=a*v+o*x+l*S,s[6]=a*m+o*b+l*C,s[1]=c*p+h*_+u*y,s[4]=c*v+h*x+u*S,s[7]=c*m+h*b+u*C,s[2]=d*p+f*_+g*y,s[5]=d*v+f*x+g*S,s[8]=d*m+f*b+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,g=e*u+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/g;return t[0]=u*p,t[1]=(r*c-h*n)*p,t[2]=(o*n-r*a)*p,t[3]=d*p,t[4]=(h*e-r*l)*p,t[5]=(r*s-o*e)*p,t[6]=f*p,t[7]=(n*l-c*e)*p,t[8]=(a*e-n*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(wl.makeScale(t,e)),this}rotate(t){return this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wl=new ie,Qh=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===Se&&(r.r=Ri(r.r),r.g=Ri(r.g),r.b=Ri(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(r.r=Kr(r.r),r.g=Kr(r.g),r.b=Kr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?js:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ys("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ys("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:t,whitePoint:n,transfer:js,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var fe=wp();function Ri(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Kr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Or,so=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Or===void 0&&(Or=qs("canvas")),Or.width=t.width,Or.height=t.height;let r=Or.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Ri(s[a]/255);return n.putImageData(r,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*Ri(e[n]/255)):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ap=0,es=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Al(r[a].image)):s.push(Al(r[a]))}else s=Al(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?so.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Rp=0,Rl=new F,_n=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Sr(),this.name="",this.source=new es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n:qt(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case an:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case an:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null,_n.DEFAULT_MAPPING=Rc,_n.DEFAULT_ANISOTROPY=1;var Ie=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],p=l[2],v=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-p)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+p)<.1&&Math.abs(g+v)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,b=(f+1)/2,y=(m+1)/2,S=(h+d)/4,C=(u+p)/4,N=(g+v)/4;return x>b&&x>y?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=S/n,s=C/n):b>y?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=S/r,s=N/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=C/s,r=N/s),this.set(n,r,s,e),this}let _=Math.sqrt((v-g)*(v-g)+(u-p)*(u-p)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(v-g)/_,this.y=(u-p)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:n.depth},s=new _n(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new es(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends ao{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zs=class extends _n{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends _n{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var re=class i{constructor(t,e,n,r,s,a,o,l,c,h,u,d,f,g,p,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,u,d,f,g,p,v)}set(t,e,n,r,s,a,o,l,c,h,u,d,f,g,p,v){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=p,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Br.setFromMatrixColumn(t,0).length(),s=1/Br.setFromMatrixColumn(t,1).length(),a=1/Br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,p=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-p*c,e[9]=-o*l,e[2]=p-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,p=c*u;e[0]=d+p*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=p+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,p=c*u;e[0]=d-p*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=p-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,p=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+p,e[1]=l*u,e[5]=p*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,p=o*c;e[0]=l*h,e[4]=p-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-p*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,p=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+p,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=p*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cp,t,Pp)}lookAt(t,e,n){let r=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Bi.crossVectors(n,wn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Bi.crossVectors(n,wn)),Bi.normalize(),Ca.crossVectors(wn,Bi),r[0]=Bi.x,r[4]=Ca.x,r[8]=wn.x,r[1]=Bi.y,r[5]=Ca.y,r[9]=wn.y,r[2]=Bi.z,r[6]=Ca.z,r[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],p=n[6],v=n[10],m=n[14],_=n[3],x=n[7],b=n[11],y=n[15],S=r[0],C=r[4],N=r[8],w=r[12],G=r[1],D=r[5],R=r[9],P=r[13],B=r[2],J=r[6],H=r[10],E=r[14],j=r[3],ot=r[7],nt=r[11],V=r[15];return s[0]=a*S+o*G+l*B+c*j,s[4]=a*C+o*D+l*J+c*ot,s[8]=a*N+o*R+l*H+c*nt,s[12]=a*w+o*P+l*E+c*V,s[1]=h*S+u*G+d*B+f*j,s[5]=h*C+u*D+d*J+f*ot,s[9]=h*N+u*R+d*H+f*nt,s[13]=h*w+u*P+d*E+f*V,s[2]=g*S+p*G+v*B+m*j,s[6]=g*C+p*D+v*J+m*ot,s[10]=g*N+p*R+v*H+m*nt,s[14]=g*w+p*P+v*E+m*V,s[3]=_*S+x*G+b*B+y*j,s[7]=_*C+x*D+b*J+y*ot,s[11]=_*N+x*R+b*H+y*nt,s[15]=_*w+x*P+b*E+y*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],p=t[7],v=t[11],m=t[15],_=l*f-c*d,x=o*f-c*u,b=o*d-l*u,y=a*f-c*h,S=a*d-l*h,C=a*u-o*h;return e*(p*_-v*x+m*b)-n*(g*_-v*y+m*S)+r*(g*x-p*y+m*C)-s*(g*b-p*S+v*C)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],p=t[13],v=t[14],m=t[15],_=e*o-n*a,x=e*l-r*a,b=e*c-s*a,y=n*l-r*o,S=n*c-s*o,C=r*c-s*l,N=h*p-u*g,w=h*v-d*g,G=h*m-f*g,D=u*v-d*p,R=u*m-f*p,P=d*m-f*v,B=_*P-x*R+b*D+y*G-S*w+C*N;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/B;return t[0]=(o*P-l*R+c*D)*J,t[1]=(r*R-n*P-s*D)*J,t[2]=(p*C-v*S+m*y)*J,t[3]=(d*S-u*C-f*y)*J,t[4]=(l*G-a*P-c*w)*J,t[5]=(e*P-r*G+s*w)*J,t[6]=(v*b-g*C-m*x)*J,t[7]=(h*C-d*b+f*x)*J,t[8]=(a*R-o*G+c*N)*J,t[9]=(n*G-e*R-s*N)*J,t[10]=(g*S-p*b+m*_)*J,t[11]=(u*b-h*S-f*_)*J,t[12]=(o*w-a*D-l*N)*J,t[13]=(e*D-n*w+r*N)*J,t[14]=(p*x-g*y-v*_)*J,t[15]=(h*y-u*x+d*_)*J,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,g=s*u,p=a*h,v=a*u,m=o*u,_=l*c,x=l*h,b=l*u,y=n.x,S=n.y,C=n.z;return r[0]=(1-(p+m))*y,r[1]=(f+b)*y,r[2]=(g-x)*y,r[3]=0,r[4]=(f-b)*S,r[5]=(1-(d+m))*S,r[6]=(v+_)*S,r[7]=0,r[8]=(g+x)*C,r[9]=(v-_)*C,r[10]=(1-(d+p))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Br.set(r[0],r[1],r[2]).length(),o=Br.set(r[4],r[5],r[6]).length(),l=Br.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Jn.copy(this);let c=1/a,h=1/o,u=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-r),d=(e+t)/(e-t),f=(n+r)/(n-r),g,p;if(l)g=s/(a-s),p=a*s/(a-s);else if(o===Ci)g=-(a+s)/(a-s),p=-2*a*s/(a-s);else{if(o!==$r)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);g=-a/(a-s),p=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-r),d=-(e+t)/(e-t),f=-(n+r)/(n-r),g,p;if(l)g=1/(a-s),p=a/(a-s);else if(o===Ci)g=-2/(a-s),p=-(a+s)/(a-s);else{if(o!==$r)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=-1/(a-s),p=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Br=new F,Jn=new re,Cp=new F(0,0,0),Pp=new F(1,1,1),Bi=new F,Ca=new F,wn=new F,eu=new re,nu=new tn,Mn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nu.setFromEuler(this),this.setFromQuaternion(nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var ns=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},Ip=0,iu=new F,zr=new tn,bi=new re,Pa=new F,Us=new F,Lp=new F,Dp=new tn,ru=new F(1,0,0),su=new F(0,1,0),au=new F(0,0,1),ou={type:"added"},Np={type:"removed"},kr={type:"childadded",child:null},Cl={type:"childremoved",child:null},Xe=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Mn,n=new tn,r=new F(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new re},normalMatrix:{value:new ie}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.multiply(zr),this}rotateOnWorldAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.premultiply(zr),this}rotateX(t){return this.rotateOnAxis(ru,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ru,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pa.copy(t):Pa.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Us,Pa,this.up):bi.lookAt(Pa,Us,this.up),this.quaternion.setFromRotationMatrix(bi),r&&(bi.extractRotation(r.matrixWorld),zr.setFromRotationMatrix(bi),this.quaternion.premultiply(zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),kr.child=t,this.dispatchEvent(kr),kr.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Np),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Xe.DEFAULT_UP=new F(0,1,0),Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0,Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ze=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let p of t.hand.values()){let v=e.getJointPose(p,n),m=this._getHandJoint(c,p);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Pl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+6*(t-i)*e:e<.5?t:e<2/3?i+6*(t-i)*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=fe.workingColorSpace){if(t=ic(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Pl(a,s,t+1/3),this.g=Pl(a,s,t),this.b=Pl(a,s,t-1/3)}return fe.colorSpaceToWorking(this,r),this}setStyle(t,e=Oe){function n(s){s!==void 0&&parseFloat(s)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=dd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return fe.workingToColorSpace(cn.copy(this),t),65536*Math.round(ne(255*cn.r,0,255))+256*Math.round(ne(255*cn.g,0,255))+Math.round(ne(255*cn.b,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(cn.copy(this),e);let n=cn.r,r=cn.g,s=cn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Oe){fe.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,r=cn.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Ia);let n=Vs(zi.h,Ia.h,e),r=Vs(zi.s,Ia.s,e),s=Vs(zi.l,Ia.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Zt;Zt.NAMES=dd;var gr=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new F,Si=new F,Il=new F,Ti=new F,Gr=new F,Vr=new F,lu=new F,Ll=new F,Dl=new F,Nl=new F,Ul=new Ie,Fl=new Ie,Ol=new Ie,Ai=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Kn.subVectors(t,e),r.cross(Kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Kn.subVectors(r,e),Si.subVectors(n,e),Il.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(Si),l=Kn.dot(Il),c=Si.dot(Si),h=Si.dot(Il),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ul,s.x),a.addScaledVector(Fl,s.y),a.addScaledVector(Ol,s.z),a}static isFrontFacing(t,e,n,r){return Kn.subVectors(n,e),Si.subVectors(t,e),Kn.cross(Si).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),.5*Kn.cross(Si).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Gr.subVectors(r,n),Vr.subVectors(s,n),Ll.subVectors(t,n);let l=Gr.dot(Ll),c=Vr.dot(Ll);if(l<=0&&c<=0)return e.copy(n);Dl.subVectors(t,r);let h=Gr.dot(Dl),u=Vr.dot(Dl);if(h>=0&&u<=h)return e.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Gr,a);Nl.subVectors(t,s);let f=Gr.dot(Nl),g=Vr.dot(Nl);if(g>=0&&f<=g)return e.copy(s);let p=f*c-l*g;if(p<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Vr,o);let v=h*g-f*u;if(v<=0&&u-h>=0&&f-g>=0)return lu.subVectors(s,r),o=(u-h)/(u-h+(f-g)),e.copy(r).addScaledVector(lu,o);let m=1/(v+p+d);return a=p*m,o=d*m,e.copy(n).addScaledVector(Gr,a).addScaledVector(Vr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},je=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(s,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fs),Da.subVectors(this.max,Fs),Hr.subVectors(t.a,Fs),Wr.subVectors(t.b,Fs),Xr.subVectors(t.c,Fs),ki.subVectors(Wr,Hr),Gi.subVectors(Xr,Wr),hr.subVectors(Hr,Xr);let e=[0,-ki.z,ki.y,0,-Gi.z,Gi.y,0,-hr.z,hr.y,ki.z,0,-ki.x,Gi.z,0,-Gi.x,hr.z,0,-hr.x,-ki.y,ki.x,0,-Gi.y,Gi.x,0,-hr.y,hr.x,0];return!!Bl(e,Hr,Wr,Xr,Da)&&(e=[1,0,0,0,1,0,0,0,1],!!Bl(e,Hr,Wr,Xr,Da)&&(Na.crossVectors(ki,Gi),e=[Na.x,Na.y,Na.z],Bl(e,Hr,Wr,Xr,Da)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize($n).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ei=[new F,new F,new F,new F,new F,new F,new F,new F],$n=new F,La=new je,Hr=new F,Wr=new F,Xr=new F,ki=new F,Gi=new F,hr=new F,Fs=new F,Da=new F,Na=new F,ur=new F;function Bl(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ur.fromArray(i,s);let o=r.x*Math.abs(ur.x)+r.y*Math.abs(ur.y)+r.z*Math.abs(ur.z),l=t.dot(ur),c=e.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var vm=Fp();function Fp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var We=new F,Ua=new bt,Op=0,hn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Op++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=gn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zr(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zr(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zr(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),r=gn(r,this.array),s=gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nc&&(t.usage=this.usage),t}};var Js=class extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ks=class extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ft=class extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bp=new je,Os=new F,zl=new F,zn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bp.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=.5*(n-this.radius);this.center.addScaledVector(Os,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(zl)),this.expandByPoint(Os.copy(t.center).sub(zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zp=0,On=new re,kl=new Xe,jr=new F,An=new je,Bs=new je,$e=new F,ce=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new((function(e){for(let n=e.length-1;n>=0;--n)if(e[n]>=65535)return!0;return!1})(t)?Ks:Js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ie().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];An.setFromBufferAttribute(s),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new F,1/0);if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(An.min,Bs.min),An.expandByPoint($e),$e.addVectors(An.max,Bs.max),An.expandByPoint($e)):(An.expandByPoint(Bs.min),An.expandByPoint(Bs.max))}An.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)$e.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared($e));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$e.fromBufferAttribute(o,c),l&&(jr.fromBufferAttribute(t,c),$e.add(jr)),r=Math.max(r,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<n.count;N++)o[N]=new F,l[N]=new F;let c=new F,h=new F,u=new F,d=new bt,f=new bt,g=new bt,p=new F,v=new F;function m(N,w,G){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,G),d.fromBufferAttribute(s,N),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,G),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(p.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),v.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),o[N].add(p),o[w].add(p),o[G].add(p),l[N].add(v),l[w].add(v),l[G].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let N=0,w=_.length;N<w;++N){let G=_[N],D=G.start;for(let R=D,P=D+G.count;R<P;R+=3)m(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let x=new F,b=new F,y=new F,S=new F;function C(N){y.fromBufferAttribute(r,N),S.copy(y);let w=o[N];x.copy(w),x.sub(y.multiplyScalar(y.dot(w))).normalize(),b.crossVectors(S,w);let G=b.dot(l[N])<0?-1:1;a.setXYZW(N,x.x,x.y,x.z,G)}for(let N=0,w=_.length;N<w;++N){let G=_[N],D=G.start;for(let R=D,P=D+G.count;R<P;R+=3)C(t.getX(R+0)),C(t.getX(R+1)),C(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),p=t.getX(d+1),v=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let p=0,v=l.length;p<v;p++){f=o.isInterleavedBufferAttribute?l[p]*o.data.stride+o.offset:l[p]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new hn(d,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=t(r[o],n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=t(c[h],n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ym=new F;var kp=0,Pi=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n:qt(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xm=new F,Mm=new F,bm=new F,Sm=new bt,Tm=new bt,Em=new re,wm=new F,Am=new F,Rm=new F,Cm=new bt,Pm=new bt,Im=new bt;var Lm=new F,Dm=new F;var wi=new F,Gl=new F,Fa=new F,Vi=new F,Vl=new F,Oa=new F,Hl=new F,ui=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Gl.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(Gl);let s=.5*t.distanceTo(e),a=-this.direction.dot(Fa),o=Vi.dot(this.direction),l=-Vi.dot(Fa),c=Vi.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let p=1/h;u*=p,d*=p,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Gl).addScaledVector(Fa,d),f}intersectSphere(t,e){wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),r=wi.dot(wi)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,e)))}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,r,s){Vl.subVectors(e,t),Oa.subVectors(n,t),Hl.crossVectors(Vl,Oa);let a,o=this.direction.dot(Hl);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Vi.subVectors(this.origin,t);let l=a*this.direction.dot(Oa.crossVectors(Vi,Oa));if(l<0)return null;let c=a*this.direction.dot(Vl.cross(Vi));if(c<0||l+c>o)return null;let h=-a*Vi.dot(Hl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ii=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cu=new re,dr=new ui,Ba=new zn,hu=new F,za=new F,ka=new F,Ga=new F,Wl=new F,Va=new F,uu=new F,Ha=new F,Xt=class extends Xe{constructor(t=new ce,e=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Va.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Wl.fromBufferAttribute(u,t),a?Va.addScaledVector(Wl,h):Va.addScaledVector(Wl.sub(e),h))}e.add(Va)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),dr.copy(t.ray).recast(t.near),Ba.containsPoint(dr.origin)===!1&&(dr.intersectSphere(Ba,hu)===null||dr.origin.distanceToSquared(hu)>(t.far-t.near)**2))return;cu.copy(s).invert(),dr.copy(t.ray).applyMatrix4(cu),n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,dr)}}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,p=d.length;g<p;g++){let v=d[g],m=a[v.materialIndex];for(let _=Math.max(v.start,f.start),x=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));_<x;_+=3)r=Wa(this,m,t,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let g=Math.max(0,f.start),p=Math.min(o.count,f.start+f.count);g<p;g+=3)r=Wa(this,a,t,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),e.push(r));else if(l!==void 0)if(Array.isArray(a))for(let g=0,p=d.length;g<p;g++){let v=d[g],m=a[v.materialIndex];for(let _=Math.max(v.start,f.start),x=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));_<x;_+=3)r=Wa(this,m,t,n,c,h,u,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let g=Math.max(0,f.start),p=Math.min(l.count,f.start+f.count);g<p;g+=3)r=Wa(this,a,t,n,c,h,u,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}};function Wa(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,za),i.getVertexPosition(l,ka),i.getVertexPosition(c,Ga);let h=(function(u,d,f,g,p,v,m,_){let x;if(x=d.side===1?g.intersectTriangle(m,v,p,!0,_):g.intersectTriangle(p,v,m,d.side===0,_),x===null)return null;Ha.copy(_),Ha.applyMatrix4(u.matrixWorld);let b=f.ray.origin.distanceTo(Ha);return b<f.near||b>f.far?null:{distance:b,point:Ha.clone(),object:u}})(i,t,e,n,za,ka,Ga,uu);if(h){let u=new F;Ai.getBarycoord(uu,za,ka,Ga,u),r&&(h.uv=Ai.getInterpolatedAttribute(r,o,l,c,u,new bt)),s&&(h.uv1=Ai.getInterpolatedAttribute(s,o,l,c,u,new bt)),a&&(h.normal=Ai.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Ai.getNormal(za,ka,Ga,d.normal),h.face=d,h.barycoord=u}return h}var Nm=new F,Um=new Ie,Fm=new Ie,Om=new F,Bm=new re,zm=new F,km=new zn,Gm=new re,Vm=new ui;var $s=class extends _n{constructor(t=null,e=1,n=1,r,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hm=new re,Wm=new re;var Qs=class extends hn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qr=new re,du=new re,Xa=[],pu=new je,Gp=new re,zs=new Xt,ks=new zn,ji=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(16*n),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Gp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new je),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),pu.copy(t.boundingBox).applyMatrix4(qr),this.boundingBox.union(pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),ks.copy(t.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=t*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),t.ray.intersectsSphere(ks)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qr),du.multiplyMatrices(n,qr),zs.matrixWorld=du,zs.raycast(t,Xa);for(let a=0,o=Xa.length;a<o;a++){let l=Xa[a];l.instanceId=s,l.object=this,e.push(l)}Xa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new $s(new Float32Array(r*this.count),r,this.count,Yo,Gn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xl=new F,Vp=new F,Hp=new ie,Bn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Xl.subVectors(n,e).cross(Vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Xl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hp.getNormalMatrix(t),r=this.coplanarPoint(Xl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pr=new zn,Wp=new bt(.5,.5),ja=new F,qi=class{constructor(t=new Bn,e=new Bn,n=new Bn,r=new Bn,s=new Bn,a=new Bn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],p=s[9],v=s[10],m=s[11],_=s[12],x=s[13],b=s[14],y=s[15];if(r[0].setComponents(c-a,f-h,m-g,y-_).normalize(),r[1].setComponents(c+a,f+h,m+g,y+_).normalize(),r[2].setComponents(c+o,f+u,m+p,y+x).normalize(),r[3].setComponents(c-o,f-u,m-p,y-x).normalize(),n)r[4].setComponents(l,d,v,b).normalize(),r[5].setComponents(c-l,f-d,m-v,y-b).normalize();else if(r[4].setComponents(c-l,f-d,m-v,y-b).normalize(),e===Ci)r[5].setComponents(c+l,f+d,m+v,y+b).normalize();else{if(e!==$r)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);r[5].setComponents(l,d,v,b).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let e=Wp.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(ja.x=r.normal.x>0?t.max.x:t.min.x,ja.y=r.normal.y>0?t.max.y:t.min.y,ja.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},si=new re,ai=new qi,lo=class i{constructor(){this.coordinateSystem=Ci}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(si.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ai.setFromProjectionMatrix(si,r.coordinateSystem,r.reversedDepth),ai.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(si.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ai.setFromProjectionMatrix(si,r.coordinateSystem,r.reversedDepth),ai.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(si.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ai.setFromProjectionMatrix(si,r.coordinateSystem,r.reversedDepth),ai.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(si.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ai.setFromProjectionMatrix(si,r.coordinateSystem,r.reversedDepth),ai.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(si.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ai.setFromProjectionMatrix(si,r.coordinateSystem,r.reversedDepth),ai.containsPoint(t))return!0}return!1}clone(){return new i}};var rc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},Xm=new re,jm=new Zt(1,1,1),qm=new qi,Ym=new lo,Zm=new je,Jm=new zn,Km=new F,$m=new F,Qm=new F,tg=new rc,eg=new Xt;var ng=new F,ig=new F,rg=new re,sg=new ui,ag=new zn,og=new F,lg=new F;var cg=new F,hg=new F;var ug=new re,dg=new ui,pg=new zn,fg=new F;var ta=class extends _n{constructor(t=[],e=301,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pn=class extends _n{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yi=class extends _n{constructor(t,e,n=1014,r,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==nr&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},co=class extends Yi{constructor(t,e=1014,n=301,r,s,a=1003,o=1003,l,c=1026){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},In=class i extends ce{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;function g(p,v,m,_,x,b,y,S,C,N,w){let G=b/C,D=y/N,R=b/2,P=y/2,B=S/2,J=C+1,H=N+1,E=0,j=0,ot=new F;for(let nt=0;nt<H;nt++){let V=nt*D-P;for(let Z=0;Z<J;Z++){let q=Z*G-R;ot[p]=q*_,ot[v]=V*x,ot[m]=B,c.push(ot.x,ot.y,ot.z),ot[p]=0,ot[v]=0,ot[m]=S>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Z/C),u.push(1-nt/N),E+=1}}for(let nt=0;nt<N;nt++)for(let V=0;V<C;V++){let Z=d+V+J*nt,q=d+V+J*(nt+1),X=d+(V+1)+J*(nt+1),L=d+(V+1)+J*nt;l.push(Z,q,L),l.push(q,X,L),j+=6}o.addGroup(f,j,w),f+=j,d+=E}g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ho=class i extends ce{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=2*n+s,p=r+1,v=new F,m=new F;for(let _=0;_<=g;_++){let x=0,b=0,y=0,S=0;if(_<=n){let w=_/n,G=w*Math.PI/2;b=-h-t*Math.cos(G),y=t*Math.sin(G),S=-t*Math.cos(G),x=w*u}else if(_<=n+s){let w=(_-n)/s;b=w*e-h,y=t,S=0,x=u+w*d}else{let w=(_-n-s)/n,G=w*Math.PI/2;b=h+t*Math.sin(G),y=t*Math.cos(G),S=t*Math.sin(G),x=u+d+w*u}let C=Math.max(0,Math.min(1,x/f)),N=0;_===0?N=.5/r:_===g&&(N=-.5/r);for(let w=0;w<=r;w++){let G=w/r,D=G*Math.PI*2,R=Math.sin(D),P=Math.cos(D);m.x=-y*P,m.y=b,m.z=y*R,o.push(m.x,m.y,m.z),v.set(-y*P,S,y*R),v.normalize(),l.push(v.x,v.y,v.z),c.push(G+N,C)}if(_>0){let w=(_-1)*p;for(let G=0;G<r;G++){let D=w+G,R=w+G+1,P=_*p+G,B=_*p+G+1;a.push(D,R,P),a.push(R,B,P)}}}this.setIndex(a),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Zi=class i extends ce{constructor(t=1,e=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new F,h=new bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(o,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class i extends ce{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,p=[],v=n/2,m=0;function _(x){let b=g,y=new bt,S=new F,C=0,N=x===!0?t:e,w=x===!0?1:-1;for(let D=1;D<=r;D++)u.push(0,v*w,0),d.push(0,w,0),f.push(.5,.5),g++;let G=g;for(let D=0;D<=r;D++){let R=D/r*l+o,P=Math.cos(R),B=Math.sin(R);S.x=N*B,S.y=v*w,S.z=N*P,u.push(S.x,S.y,S.z),d.push(0,w,0),y.x=.5*P+.5,y.y=.5*B*w+.5,f.push(y.x,y.y),g++}for(let D=0;D<r;D++){let R=b+D,P=G+D;x===!0?h.push(P,P+1,R):h.push(P+1,P,R),C+=3}c.addGroup(m,C,x===!0?1:2),m+=C}(function(){let x=new F,b=new F,y=0,S=(e-t)/n;for(let C=0;C<=s;C++){let N=[],w=C/s,G=w*(e-t)+t;for(let D=0;D<=r;D++){let R=D/r,P=R*l+o,B=Math.sin(P),J=Math.cos(P);b.x=G*B,b.y=-w*n+v,b.z=G*J,u.push(b.x,b.y,b.z),x.set(B,S,J).normalize(),d.push(x.x,x.y,x.z),f.push(R,1-w),N.push(g++)}p.push(N)}for(let C=0;C<r;C++)for(let N=0;N<s;N++){let w=p[N][C],G=p[N+1][C],D=p[N+1][C+1],R=p[N][C+1];(t>0||N!==0)&&(h.push(w,G,R),y+=3),(e>0||N!==s-1)&&(h.push(G,D,R),y+=3)}c.addGroup(m,y,0),m+=y})(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rs=class i extends bn{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ji=class i extends ce{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];function o(f,g,p,v){let m=v+1,_=[];for(let x=0;x<=m;x++){_[x]=[];let b=f.clone().lerp(p,x/m),y=g.clone().lerp(p,x/m),S=m-x;for(let C=0;C<=S;C++)_[x][C]=C===0&&x===m?b:b.clone().lerp(y,C/S)}for(let x=0;x<m;x++)for(let b=0;b<2*(m-x)-1;b++){let y=Math.floor(b/2);b%2==0?(l(_[x][y+1]),l(_[x+1][y]),l(_[x][y])):(l(_[x][y+1]),l(_[x+1][y+1]),l(_[x+1][y]))}}function l(f){s.push(f.x,f.y,f.z)}function c(f,g){let p=3*f;g.x=t[p+0],g.y=t[p+1],g.z=t[p+2]}function h(f,g,p,v){v<0&&f.x===1&&(a[g]=f.x-1),p.x===0&&p.z===0&&(a[g]=v/2/Math.PI+.5)}function u(f){return Math.atan2(f.z,-f.x)}function d(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}(function(f){let g=new F,p=new F,v=new F;for(let m=0;m<e.length;m+=3)c(e[m+0],g),c(e[m+1],p),c(e[m+2],v),o(g,p,v,f)})(r),(function(f){let g=new F;for(let p=0;p<s.length;p+=3)g.x=s[p+0],g.y=s[p+1],g.z=s[p+2],g.normalize().multiplyScalar(f),s[p+0]=g.x,s[p+1]=g.y,s[p+2]=g.z})(n),(function(){let f=new F;for(let g=0;g<s.length;g+=3){f.x=s[g+0],f.y=s[g+1],f.z=s[g+2];let p=u(f)/2/Math.PI+.5,v=d(f)/Math.PI+.5;a.push(p,1-v)}(function(){let g=new F,p=new F,v=new F,m=new F,_=new bt,x=new bt,b=new bt;for(let y=0,S=0;y<s.length;y+=9,S+=6){g.set(s[y+0],s[y+1],s[y+2]),p.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),_.set(a[S+0],a[S+1]),x.set(a[S+2],a[S+3]),b.set(a[S+4],a[S+5]),m.copy(g).add(p).add(v).divideScalar(3);let C=u(m);h(_,S+0,g,C),h(x,S+2,p,C),h(b,S+4,v,C)}})(),(function(){for(let g=0;g<a.length;g+=6){let p=a[g+0],v=a[g+2],m=a[g+4],_=Math.max(p,v,m),x=Math.min(p,v,m);_>.9&&x<.1&&(p<.2&&(a[g+0]+=1),v<.2&&(a[g+2]+=1),m<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(s.slice(),3)),this.setAttribute("uv",new Ft(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},uo=class i extends Ji{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},qa=new F,Ya=new F,jl=new F,Za=new Ai,po=class extends ce{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(Jr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:p,b:v,c:m}=Za;if(p.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Za.getNormal(jl),u[0]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,u[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let x=(_+1)%3,b=u[_],y=u[x],S=Za[h[_]],C=Za[h[x]],N=`${b}_${y}`,w=`${y}_${b}`;w in d&&d[w]?(jl.dot(d[w].normal)<=s&&(f.push(S.x,S.y,S.z),f.push(C.x,C.y,C.z)),d[w]=null):N in d||(d[N]={index0:c[_],index1:c[x],normal:jl.clone()})}}for(let g in d)if(d[g]){let{index0:p,index1:v}=d[g];qa.fromBufferAttribute(o,p),Ya.fromBufferAttribute(o,v),f.push(qa.x,qa.y,qa.z),f.push(Ya.x,Ya.y,Ya.z)}this.setAttribute("position",new Ft(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;a=e||t*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new bt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,r=[],s=[],a=[],o=new F,l=new re;for(let f=0;f<=t;f++){let g=f/t;r[f]=this.getTangentAt(g,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ne(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(ne(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ss=class extends Ln{constructor(t=0,e=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let n=e,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fo=class extends ss{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,r(a,o,d,f)},calc:function(s){let a=s*s;return i+t*s+e*a+n*(a*s)}}}var Ja=new F,ql=new mh,Yl=new mh,Zl=new mh,Ki=class extends Ln{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new F){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Ja.subVectors(r[0],r[1]).add(r[0]),o=Ja);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Ja.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ja),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(l),f);p<1e-4&&(p=1),g<1e-4&&(g=p),v<1e-4&&(v=p),ql.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,g,p,v),Yl.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,g,p,v),Zl.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,g,p,v)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Yl.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Zl.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(ql.calc(h),Yl.calc(h),Zl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new F().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fu(i,t,e,n,r){let s=.5*(n-t),a=.5*(r-e),o=i*i;return(2*e-2*n+s+a)*(i*o)+(-3*e+3*n-2*s-a)*o+s*i+e}function Hs(i,t,e,n){return(function(r,s){let a=1-r;return a*a*s})(i,t)+(function(r,s){return 2*(1-r)*r*s})(i,e)+(function(r,s){return r*r*s})(i,n)}function Ws(i,t,e,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,t)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,e)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var na=class extends Ln{constructor(t=new bt,e=new bt,n=new bt,r=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new bt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ws(t,r.x,s.x,a.x,o.x),Ws(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends Ln{constructor(t=new F,e=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new F){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ws(t,r.x,s.x,a.x,o.x),Ws(t,r.y,s.y,a.y,o.y),Ws(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends Ln{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Li=class extends Ln{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Ln{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Hs(t,r.x,s.x,a.x),Hs(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends Ln{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Hs(t,r.x,s.x,a.x),Hs(t,r.y,s.y,a.y),Hs(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(fu(o,l.x,c.x,h.x,u.x),fu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new bt().fromArray(r))}return this}},go=Object.freeze({__proto__:null,ArcCurve:fo,CatmullRomCurve3:Ki,CubicBezierCurve:na,CubicBezierCurve3:mo,EllipseCurve:ss,LineCurve:ia,LineCurve3:Li,QuadraticBezierCurve:ra,QuadraticBezierCurve3:_r,SplineCurve:sa}),$i=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new go[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new go[r.type]().fromJSON(r))}return this}},aa=class extends $i{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ia(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new ra(this.currentPoint.clone(),new bt(t,e),new bt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new na(this.currentPoint.clone(),new bt(t,e),new bt(n,r),new bt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new sa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new ss(t,e,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},dn=class extends aa{constructor(t){super(t),this.uuid=Sr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new aa().fromJSON(r))}return this}};function Xp(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=mu(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,u,d,f){let g=[];for(let p=0,v=u.length;p<v;p++){let m=mu(h,u[p]*f,p<v-1?u[p+1]*f:h.length,f,!1);m===m.next&&(m.steiner=!0),g.push(Qp(m))}g.sort(Jp);for(let p=0;p<g.length;p++)d=Kp(g[p],d);return d})(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<r;d+=e){let f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return oa(s,a,e,o,l,c,0),a}function mu(i,t,e,n,r){let s;if(r===(function(a,o,l,c){let h=0;for(let u=o,d=l-c;u<l;u+=c)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=gu(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=gu(a/n|0,i[a],i[a+1],s);return s&&as(s,s.next)&&(ca(s),s=s.next),s}function vr(i,t){if(!i)return i;t||(t=i);let e,n=i;do if(e=!1,n.steiner||!as(n,n.next)&&Be(n.prev,n,n.next)!==0)n=n.next;else{if(ca(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function oa(i,t,e,n,r,s,a){if(!i)return;!a&&s&&(function(l,c,h,u){let d=l;do d.z===0&&(d.z=sc(d.x,d.y,c,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(f){let g,p=1;do{let v,m=f;f=null;let _=null;for(g=0;m;){g++;let x=m,b=0;for(let S=0;S<p&&(b++,x=x.nextZ,x);S++);let y=p;for(;b>0||y>0&&x;)b!==0&&(y===0||!x||m.z<=x.z)?(v=m,m=m.nextZ,b--):(v=x,x=x.nextZ,y--),_?_.nextZ=v:f=v,v.prevZ=_,_=v;m=x}_.nextZ=null,p*=2}while(g>1)})(d)})(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?qp(i,n,r,s):jp(i))t.push(l.i,i.i,c.i),ca(i),i=c.next,o=c.next;else if((i=c)===o){a?a===1?oa(i=Yp(vr(i),t),t,e,n,r,s,2):a===2&&Zp(i,t,e,n,r,s):oa(vr(i),t,e,n,r,s,1);break}}}function jp(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),u=Math.min(o,l,c),d=Math.max(r,s,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Gs(r,o,s,l,a,c,g.x,g.y)&&Be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qp(i,t,e,n){let r=i.prev,s=i,a=i.next;if(Be(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),p=Math.max(o,l,c),v=Math.max(h,u,d),m=sc(f,g,t,e,n),_=sc(p,v,t,e,n),x=i.prevZ,b=i.nextZ;for(;x&&x.z>=m&&b&&b.z<=_;){if(x.x>=f&&x.x<=p&&x.y>=g&&x.y<=v&&x!==r&&x!==a&&Gs(o,h,l,u,c,d,x.x,x.y)&&Be(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=f&&b.x<=p&&b.y>=g&&b.y<=v&&b!==r&&b!==a&&Gs(o,h,l,u,c,d,b.x,b.y)&&Be(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=p&&x.y>=g&&x.y<=v&&x!==r&&x!==a&&Gs(o,h,l,u,c,d,x.x,x.y)&&Be(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=p&&b.y>=g&&b.y<=v&&b!==r&&b!==a&&Gs(o,h,l,u,c,d,b.x,b.y)&&Be(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Yp(i,t){let e=i;do{let n=e.prev,r=e.next.next;!as(n,r)&&fd(n,e,e.next,r)&&la(n,r)&&la(r,n)&&(t.push(n.i,e.i,r.i),ca(e),ca(e.next),e=i=r),e=e.next}while(e!==i);return vr(e)}function Zp(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&t0(a,o)){let l=md(a,o);return a=vr(a,a.next),l=vr(l,l.next),oa(a,t,e,n,r,s,0),void oa(l,t,e,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function Jp(i,t){let e=i.x-t.x;return e===0&&(e=i.y-t.y,e===0)&&(e=(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function Kp(i,t){let e=(function(r,s){let a=s,o=r.x,l=r.y,c,h=-1/0;if(as(r,a))return a;do{if(as(r,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let p=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(p<=o&&p>h&&(h=p,c=a.x<a.next.x?a:a.next,p===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,d=c.x,f=c.y,g=1/0;a=c;do{if(o>=a.x&&a.x>=d&&o!==a.x&&pd(l<f?o:h,l,d,f,l<f?h:o,l,a.x,a.y)){let p=Math.abs(l-a.y)/(o-a.x);la(a,r)&&(p<g||p===g&&(a.x>c.x||a.x===c.x&&$p(c,a)))&&(c=a,g=p)}a=a.next}while(a!==u);return c})(i,t);if(!e)return t;let n=md(e,i);return vr(n,n.next),vr(e,e.next)}function $p(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function sc(i,t,e,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-e)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function Qp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pd(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function Gs(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&pd(i,t,e,n,r,s,a,o)}function t0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!(function(e,n){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==n.i&&r.next.i!==n.i&&fd(r,r.next,e,n))return!0;r=r.next}while(r!==e);return!1})(i,t)&&(la(i,t)&&la(t,i)&&(function(e,n){let r=e,s=!1,a=(e.x+n.x)/2,o=(e.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==e);return s})(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||as(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function as(i,t){return i.x===t.x&&i.y===t.y}function fd(i,t,e,n){let r=$a(Be(i,t,e)),s=$a(Be(i,t,n)),a=$a(Be(e,n,i)),o=$a(Be(e,n,t));return r!==s&&a!==o||!(r!==0||!Ka(i,e,t))||!(s!==0||!Ka(i,n,t))||!(a!==0||!Ka(e,i,n))||!(o!==0||!Ka(e,t,n))}function Ka(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $a(i){return i>0?1:i<0?-1:0}function la(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function md(i,t){let e=ac(i.i,i.x,i.y),n=ac(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function gu(i,t,e,n){let r=ac(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ac(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var oc=class{static triangulate(t,e,n=2){return Xp(t,e,n)}},li=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return .5*n}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];_u(t),vu(n,t);let a=t.length;e.forEach(_u);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,vu(n,e[l]);let o=oc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function _u(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vn=class i extends ce{constructor(t=new dn([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++)a(t[o]);function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled===void 0||e.bevelEnabled,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:e0,x,b,y,S,C,N=!1;if(m){x=m.getSpacedPoints(h),N=!0,d=!1;let z=!!m.isCatmullRomCurve3&&m.closed;b=m.computeFrenetFrames(h,z),y=new F,S=new F,C=new F}d||(v=0,f=0,g=0,p=0);let w=o.extractPoints(c),G=w.shape,D=w.holes;if(!li.isClockWise(G)){G=G.reverse();for(let z=0,M=D.length;z<M;z++){let I=D[z];li.isClockWise(I)&&(D[z]=I.reverse())}}function R(z){let M=10000000000000001e-36,I=z[0];for(let Y=1;Y<=z.length;Y++){let O=Y%z.length,K=z[O],at=K.x-I.x,tt=K.y-I.y,st=at*at+tt*tt,$=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(I.x),Math.abs(I.y));st<=M*$*$?(z.splice(O,1),Y--):I=K}}R(G),D.forEach(R);let P=D.length,B=G;for(let z=0;z<P;z++){let M=D[z];G=G.concat(M)}function J(z,M,I){return M||jt("ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(M,I)}let H=G.length;function E(z,M,I){let Y,O,K,at=z.x-M.x,tt=z.y-M.y,st=I.x-z.x,$=I.y-z.y,lt=at*at+tt*tt,ht=at*$-tt*st;if(Math.abs(ht)>Number.EPSILON){let gt=Math.sqrt(lt),St=Math.sqrt(st*st+$*$),vt=M.x-tt/gt,ut=M.y+at/gt,yt=((I.x-$/St-vt)*$-(I.y+st/St-ut)*st)/(at*$-tt*st);Y=vt+at*yt-z.x,O=ut+tt*yt-z.y;let ft=Y*Y+O*O;if(ft<=2)return new bt(Y,O);K=Math.sqrt(ft/2)}else{let gt=!1;at>Number.EPSILON?st>Number.EPSILON&&(gt=!0):at<-Number.EPSILON?st<-Number.EPSILON&&(gt=!0):Math.sign(tt)===Math.sign($)&&(gt=!0),gt?(Y=-tt,O=at,K=Math.sqrt(lt)):(Y=at,O=tt,K=Math.sqrt(lt/2))}return new bt(Y/K,O/K)}let j=[];for(let z=0,M=B.length,I=M-1,Y=z+1;z<M;z++,I++,Y++)I===M&&(I=0),Y===M&&(Y=0),j[z]=E(B[z],B[I],B[Y]);let ot=[],nt,V,Z=j.concat();for(let z=0,M=P;z<M;z++){let I=D[z];nt=[];for(let Y=0,O=I.length,K=O-1,at=Y+1;Y<O;Y++,K++,at++)K===O&&(K=0),at===O&&(at=0),nt[Y]=E(I[Y],I[K],I[at]);ot.push(nt),Z=Z.concat(nt)}if(v===0)V=li.triangulateShape(B,D);else{let z=[],M=[];for(let I=0;I<v;I++){let Y=I/v,O=f*Math.cos(Y*Math.PI/2),K=g*Math.sin(Y*Math.PI/2)+p;for(let at=0,tt=B.length;at<tt;at++){let st=J(B[at],j[at],K);Q(st.x,st.y,-O),Y===0&&z.push(st)}for(let at=0,tt=P;at<tt;at++){let st=D[at];nt=ot[at];let $=[];for(let lt=0,ht=st.length;lt<ht;lt++){let gt=J(st[lt],nt[lt],K);Q(gt.x,gt.y,-O),Y===0&&$.push(gt)}Y===0&&M.push($)}}V=li.triangulateShape(z,M)}let q=V.length,X=g+p;for(let z=0;z<H;z++){let M=d?J(G[z],Z[z],X):G[z];N?(S.copy(b.normals[0]).multiplyScalar(M.x),y.copy(b.binormals[0]).multiplyScalar(M.y),C.copy(x[0]).add(S).add(y),Q(C.x,C.y,C.z)):Q(M.x,M.y,0)}for(let z=1;z<=h;z++)for(let M=0;M<H;M++){let I=d?J(G[M],Z[M],X):G[M];N?(S.copy(b.normals[z]).multiplyScalar(I.x),y.copy(b.binormals[z]).multiplyScalar(I.y),C.copy(x[z]).add(S).add(y),Q(C.x,C.y,C.z)):Q(I.x,I.y,u/h*z)}for(let z=v-1;z>=0;z--){let M=z/v,I=f*Math.cos(M*Math.PI/2),Y=g*Math.sin(M*Math.PI/2)+p;for(let O=0,K=B.length;O<K;O++){let at=J(B[O],j[O],Y);Q(at.x,at.y,u+I)}for(let O=0,K=D.length;O<K;O++){let at=D[O];nt=ot[O];for(let tt=0,st=at.length;tt<st;tt++){let $=J(at[tt],nt[tt],Y);N?Q($.x,$.y+x[h-1].y,x[h-1].x+I):Q($.x,$.y,u+I)}}}function L(z,M){let I=z.length;for(;--I>=0;){let Y=I,O=I-1;O<0&&(O=z.length-1);for(let K=0,at=h+2*v;K<at;K++){let tt=H*K,st=H*(K+1);T(M+Y+tt,M+O+tt,M+O+st,M+Y+st)}}}function Q(z,M,I){l.push(z),l.push(M),l.push(I)}function it(z,M,I){A(z),A(M),A(I);let Y=r.length/3,O=_.generateTopUV(n,r,Y-3,Y-2,Y-1);W(O[0]),W(O[1]),W(O[2])}function T(z,M,I,Y){A(z),A(M),A(Y),A(M),A(I),A(Y);let O=r.length/3,K=_.generateSideWallUV(n,r,O-6,O-3,O-2,O-1);W(K[0]),W(K[1]),W(K[3]),W(K[1]),W(K[2]),W(K[3])}function A(z){r.push(l[3*z+0]),r.push(l[3*z+1]),r.push(l[3*z+2])}function W(z){s.push(z.x),s.push(z.y)}(function(){let z=r.length/3;if(d){let M=0,I=H*M;for(let Y=0;Y<q;Y++){let O=V[Y];it(O[2]+I,O[1]+I,O[0]+I)}M=h+2*v,I=H*M;for(let Y=0;Y<q;Y++){let O=V[Y];it(O[0]+I,O[1]+I,O[2]+I)}}else{for(let M=0;M<q;M++){let I=V[M];it(I[2],I[1],I[0])}for(let M=0;M<q;M++){let I=V[M];it(I[0]+H*h,I[1]+H*h,I[2]+H*h)}}n.addGroup(z,r.length/3-z,0)})(),(function(){let z=r.length/3,M=0;L(B,M),M+=B.length;for(let I=0,Y=D.length;I<Y;I++){let O=D[I];L(O,M),M+=O.length}n.addGroup(z,r.length/3-z,1)})()}this.setAttribute("position",new Ft(r,3)),this.setAttribute("uv",new Ft(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n,r){if(r.shapes=[],Array.isArray(e))for(let s=0,a=e.length;s<a;s++){let o=e[s];r.shapes.push(o.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new go[r.type]().fromJSON(r)),new i(n,t.options)}},e0={generateTopUV:function(i,t,e,n,r){let s=t[3*e],a=t[3*e+1],o=t[3*n],l=t[3*n+1],c=t[3*r],h=t[3*r+1];return[new bt(s,a),new bt(o,l),new bt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[3*e],o=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],u=t[3*n+2],d=t[3*r],f=t[3*r+1],g=t[3*r+2],p=t[3*s],v=t[3*s+1],m=t[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new bt(a,1-l),new bt(c,1-u),new bt(d,1-g),new bt(p,1-m)]:[new bt(o,1-l),new bt(h,1-u),new bt(f,1-g),new bt(v,1-m)]}},_o=class i extends Ji{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},os=class i extends ce{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=ne(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new F,d=new bt,f=new F,g=new F,p=new F,v=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=1*m,f.y=-v,f.z=0*m,p.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(p.x,p.y,p.z);break;default:v=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=1*m,f.y=-v,f.z=0*m,g.copy(f),f.x+=p.x,f.y+=p.y,f.z+=p.z,f.normalize(),l.push(f.x,f.y,f.z),p.copy(g)}for(let _=0;_<=e;_++){let x=n+_*h*r,b=Math.sin(x),y=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*b,u.y=t[S].y,u.z=t[S].x*y,a.push(u.x,u.y,u.z),d.x=_/e,d.y=S/(t.length-1),o.push(d.x,d.y);let C=l[3*S+0]*b,N=l[3*S+1],w=l[3*S+0]*y;c.push(C,N,w)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let b=x+_*t.length,y=b,S=b+t.length,C=b+t.length+1,N=b+1;s.push(y,S,N),s.push(C,N,S)}this.setIndex(s),this.setAttribute("position",new Ft(a,3)),this.setAttribute("uv",new Ft(o,2)),this.setAttribute("normal",new Ft(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},vo=class i extends Ji{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},en=class i extends ce{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],p=[],v=[];for(let m=0;m<h;m++){let _=m*d-a;for(let x=0;x<c;x++){let b=x*u-s;g.push(b,-_,0),p.push(0,0,1),v.push(x/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let x=_+c*m,b=_+c*(m+1),y=_+1+c*(m+1),S=_+1+c*m;f.push(x,b,S),f.push(b,y,S)}this.setIndex(f),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(p,3)),this.setAttribute("uv",new Ft(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yo=class i extends ce{constructor(t=.5,e=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/(r=Math.max(1,r)),f=new F,g=new bt;for(let p=0;p<=r;p++){for(let v=0;v<=n;v++){let m=s+v/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let p=0;p<r;p++){let v=p*(n+1);for(let m=0;m<n;m++){let _=m+v,x=_,b=_+n+1,y=_+n+2,S=_+1;o.push(x,b,S),o.push(b,y,S)}}this.setIndex(o),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xo=class i extends ce{constructor(t=new dn([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;li.isClockWise(f)===!1&&(f=f.reverse());for(let v=0,m=g.length;v<m;v++){let _=g[v];li.isClockWise(_)===!0&&(g[v]=_.reverse())}let p=li.triangulateShape(f,g);for(let v=0,m=g.length;v<m;v++){let _=g[v];f=f.concat(_)}for(let v=0,m=f.length;v<m;v++){let _=f[v];r.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let v=0,m=p.length;v<m;v++){let _=p[v],x=_[0]+u,b=_[1]+u,y=_[2]+u;n.push(x,b,y),l+=3}}this.setIndex(n),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(s,3)),this.setAttribute("uv",new Ft(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n){if(n.shapes=[],Array.isArray(e))for(let r=0,s=e.length;r<s;r++){let a=e[r];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n})(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}},Qn=class i extends ce{constructor(t=1,e=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],g=[],p=[],v=[];for(let m=0;m<=n;m++){let _=[],x=m/n,b=0;m===0&&a===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let y=0;y<=e;y++){let S=y/e;u.x=-t*Math.cos(r+S*s)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(r+S*s)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),p.push(d.x,d.y,d.z),v.push(S+b,1-x),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let x=h[m][_+1],b=h[m][_],y=h[m+1][_],S=h[m+1][_+1];(m!==0||a>0)&&f.push(x,b,S),(m!==n-1||l<Math.PI)&&f.push(b,y,S)}this.setIndex(f),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(p,3)),this.setAttribute("uv",new Ft(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Mo=class i extends Ji{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},di=class i extends ce{constructor(t=1,e=.4,n=12,r=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=new F,f=new F,g=new F;for(let p=0;p<=n;p++){let v=a+p/n*o;for(let m=0;m<=r;m++){let _=m/r*s;f.x=(t+e*Math.cos(v))*Math.cos(_),f.y=(t+e*Math.cos(v))*Math.sin(_),f.z=e*Math.sin(v),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/r),u.push(p/n)}}for(let p=1;p<=n;p++)for(let v=1;v<=r;v++){let m=(r+1)*p+v-1,_=(r+1)*(p-1)+v-1,x=(r+1)*(p-1)+v,b=(r+1)*p+v;l.push(m,_,b),l.push(_,x,b)}this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},bo=class i extends ce{constructor(t=1,e=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new F,d=new F,f=new F,g=new F,p=new F,v=new F,m=new F;for(let x=0;x<=n;++x){let b=x/n*s*Math.PI*2;_(b,s,a,t,f),_(b+.01,s,a,t,g),v.subVectors(g,f),m.addVectors(g,f),p.crossVectors(v,m),m.crossVectors(p,v),p.normalize(),m.normalize();for(let y=0;y<=r;++y){let S=y/r*Math.PI*2,C=-e*Math.cos(S),N=e*Math.sin(S);u.x=f.x+(C*m.x+N*p.x),u.y=f.y+(C*m.y+N*p.y),u.z=f.z+(C*m.z+N*p.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(x/n),h.push(y/r)}}for(let x=1;x<=n;x++)for(let b=1;b<=r;b++){let y=(r+1)*(x-1)+(b-1),S=(r+1)*x+(b-1),C=(r+1)*x+b,N=(r+1)*(x-1)+b;o.push(y,S,N),o.push(S,C,N)}function _(x,b,y,S,C){let N=Math.cos(x),w=Math.sin(x),G=y/b*x,D=Math.cos(G);C.x=S*(2+D)*.5*N,C.y=S*(2+D)*w*.5,C.z=S*Math.sin(G)*.5}this.setIndex(o),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},kn=class i extends ce{constructor(t=new _r(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new bt,h=new F,u=[],d=[],f=[],g=[];function p(v){h=t.getPointAt(v/e,h);let m=a.normals[v],_=a.binormals[v];for(let x=0;x<=r;x++){let b=x/r*Math.PI*2,y=Math.sin(b),S=-Math.cos(b);l.x=S*m.x+y*_.x,l.y=S*m.y+y*_.y,l.z=S*m.z+y*_.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)p(v);p(s===!1?e:0),(function(){for(let v=0;v<=e;v++)for(let m=0;m<=r;m++)c.x=v/e,c.y=m/r,f.push(c.x,c.y)})(),(function(){for(let v=1;v<=e;v++)for(let m=1;m<=r;m++){let _=(r+1)*(v-1)+(m-1),x=(r+1)*v+(m-1),b=(r+1)*v+m,y=(r+1)*(v-1)+m;g.push(_,x,y),g.push(x,b,y)}})()})(),this.setIndex(g),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new go[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},So=class extends ce{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,r=new F,s=new F;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let f=d,g=d+u.count;f<g;f+=3)for(let p=0;p<3;p++){let v=o.getX(f+p),m=o.getX(f+(p+1)%3);r.fromBufferAttribute(a,v),s.fromBufferAttribute(a,m),yu(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),yu(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ft(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function yu(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)!==!0&&e.has(r)!==!0&&(e.add(n),e.add(r),!0)}var mg=Object.freeze({__proto__:null,BoxGeometry:In,CapsuleGeometry:ho,CircleGeometry:Zi,ConeGeometry:rs,CylinderGeometry:bn,DodecahedronGeometry:uo,EdgesGeometry:po,ExtrudeGeometry:vn,IcosahedronGeometry:_o,LatheGeometry:os,OctahedronGeometry:vo,PlaneGeometry:en,PolyhedronGeometry:Ji,RingGeometry:yo,ShapeGeometry:xo,SphereGeometry:Qn,TetrahedronGeometry:Mo,TorusGeometry:di,TorusKnotGeometry:bo,TubeGeometry:kn,WireframeGeometry:So});function Er(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Er(i[e]);for(let r in n)t[r]=n[r]}return t}function gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var gd={clone:Er,merge:fn},Dn=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=(function(e){let n=[];for(let r=0;r<e.length;r++)n.push(e[r].clone());return n})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?e.uniforms[r]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[r]={type:"m4",value:s.toArray()}:e.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},To=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Le=class extends on{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ha=class extends Pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Eo=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wo=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qa(i,t){return i&&i.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i):i}var Qi=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ao=class extends Qi{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tc:s=t,o=2*e-n;break;case ec:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tc:a=t,l=2*n-e;break;case ec:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(r-e),p=g*g,v=p*g,m=-d*v+2*d*p-d*g,_=(1+d)*v+(-1.5-2*d)*p+(-.5+d)*g+1,x=(-1-f)*v+(1.5+f)*p+.5*g,b=f*v-f*p;for(let y=0;y!==o;++y)s[y]=m*a[h+y]+_*a[c+y]+x*a[l+y]+b*a[u+y];return s}},Ro=class extends Qi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Co=class extends Qi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Po=class extends Qi{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,d=h.outTangents;if(!u||!d){let p=(n-e)/(r-e),v=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*v+a[l+m]*p;return s}let f=2*o,g=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],_=g*f+2*p,x=d[_],b=d[_+1],y=t*f+2*p,S=u[y],C=u[y+1],N,w,G,D,R,P=(n-e)/(r-e);for(let B=0;B<8;B++){N=P*P,w=N*P,G=1-P,D=G*G,R=D*G;let J=R*e+3*D*P*x+3*G*N*S+w*r-n;if(Math.abs(J)<1e-10)break;let H=3*D*(x-e)+6*G*P*(S-x)+3*N*(r-S);if(Math.abs(H)<1e-10)break;P-=J/H,P=Math.max(0,Math.min(1,P))}s[p]=R*v+3*D*P*b+3*G*N*C+w*m}return s}},Rn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qa(e,this.TimeBufferType),this.values=Qa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qa(t.times,Array),values:Qa(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Po(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case Xs:e=this.InterpolantFactoryMethodDiscrete;break;case ro:e=this.InterpolantFactoryMethodLinear;break;case no:e=this.InterpolantFactoryMethodSmooth;break;case $l:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return ro;case this.InterpolantFactoryMethodSmooth:return no;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Ep(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===no,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o];if(c!==t[o+1]&&(o!==1||c!==t[0]))if(r)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){let g=e[h+f];if(g!==e[u+f]||g!==e[d+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Rn.prototype.ValueTypeName="",Rn.prototype.TimeBufferType=Float32Array,Rn.prototype.ValueBufferType=Float32Array,Rn.prototype.DefaultInterpolation=ro;var Wi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="bool",Wi.prototype.ValueBufferType=Array,Wi.prototype.DefaultInterpolation=Xs,Wi.prototype.InterpolantFactoryMethodLinear=void 0,Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Rn{constructor(t,e,n,r){super(t,e,n,r)}};Io.prototype.ValueTypeName="color";var Lo=class extends Rn{constructor(t,e,n,r){super(t,e,n,r)}};Lo.prototype.ValueTypeName="number";var Do=class extends Qi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)tn.slerpFlat(s,0,a,c-o,a,c,l);return s}},ua=class extends Rn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion",ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="string",Xi.prototype.ValueBufferType=Array,Xi.prototype.DefaultInterpolation=Xs,Xi.prototype.InterpolantFactoryMethodLinear=void 0,Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends Rn{constructor(t,e,n,r){super(t,e,n,r)}};No.prototype.ValueTypeName="vector";var Uo=class{constructor(t,e,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_d=new Uo,Fo=class{constructor(t){this.manager=t!==void 0?t:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},da=class extends ls{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jl=new re,xu=new F,Mu=new F,Oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(xu),Mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mu),e.updateMatrixWorld(),Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===$r||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},to=new F,eo=new tn,oi=new F,cs=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(to,eo,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,oi.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(to,eo,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hi=new F,bu=new bt,Su=new bt,sn=class extends cs{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*ts*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*Jr*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*ts*Math.atan(Math.tan(.5*Jr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,bu,Su),e.subVectors(Su,bu)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*Jr*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var lc=class extends Oo{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},pa=class extends ls{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new lc}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},hs=class extends cs{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cc=class extends Oo{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends ls{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new cc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var gg=new re,_g=new re,vg=new re;var Yr=-90,Bo=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sn(Yr,1,t,e);r.layers=this.layers,this.add(r);let s=new sn(Yr,1,t,e);s.layers=this.layers,this.add(s);let a=new sn(Yr,1,t,e);a.layers=this.layers,this.add(a);let o=new sn(Yr,1,t,e);o.layers=this.layers,this.add(o);let l=new sn(Yr,1,t,e);l.layers=this.layers,this.add(l);let c=new sn(Yr,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==$r)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(n,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=p,t.setRenderTarget(n,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zo=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var yg=new F,xg=new tn,Mg=new F,bg=new F,Sg=new F;var Tg=new F,Eg=new tn,wg=new F,Ag=new F;var _h="\\[\\]\\.:\\/",n0=new RegExp("["+_h+"]","g"),Kl="[^"+_h+"]",i0="[^"+_h.replace("\\.","")+"]",r0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Kl)+/(WCOD+)?/.source.replace("WCOD",i0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl)+"$"),s0=["material","materials","bones","map"],Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(n0,"")}static parseTrackName(t){let e=r0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);s0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void qt("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void jt("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void jt("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void jt("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let a=t[r];if(a===void 0)return void jt("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+r+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry)return void jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=class{constructor(i,t,e){let n=e||Pe.parseTrackName(t);this._targetGroup=i,this._bindings=i.subscribe_(t,n)}getValue(i,t){this.bind();let e=this._targetGroup.nCachedObjects_,n=this._bindings[e];n!==void 0&&n.getValue(i,t)}setValue(i,t){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=e.length;n!==r;++n)e[n].setValue(i,t)}bind(){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=i.length;t!==e;++t)i[t].bind()}unbind(){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=i.length;t!==e;++t)i[t].unbind()}},Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray],Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rg=new Float32Array(1);var Tu=new re,fa=class{constructor(t,e,n=0,r=1/0){this.ray=new ui(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(t,e=!0,n=[]){return hc(t,this,n,e),n.sort(Eu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)hc(t[r],this,n,e);return n.sort(Eu),n}};function Eu(i,t){return i.distance-t.distance}function hc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)hc(s[a],t,e,!0)}}var us=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Cg=new bt;var Pg=new F,Ig=new F,Lg=new F,Dg=new F,Ng=new F,Ug=new F,Fg=new F;var Og=new F;var Bg=new F,zg=new re,kg=new re;var Gg=new F,Vg=new Zt,Hg=new Zt;var Wg=new F,Xg=new F,jg=new F;var qg=new F,Yg=new cs;var Zg=new je;var Jg=new F;var ma=class extends hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){t!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=t):qt("Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function vh(i,t,e,n){let r=(function(s){switch(s){case Nn:case Cc:return{byteLength:1,components:1};case gs:case Pc:case fi:return{byteLength:2,components:1};case jo:case qo:return{byteLength:2,components:4};case Di:case Xo:case Gn:return{byteLength:4,components:1};case Ic:case Lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(e){case 1021:return i*t;case Yo:case Zo:return i*t/r.components*r.byteLength;case 1030:case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case ei:case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}})),typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function kd(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function o0(i){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(i.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let r=t.get(e);if(r===void 0)t.set(e,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(e,n));else if(r.version<e.version){if(r.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],f=c[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let f=c[u];i.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,e,n),r.version=e.version}}}}var ae={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ut={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},gi={basic:{uniforms:fn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:fn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:fn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:fn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:fn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:fn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:fn([Ut.points,Ut.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:fn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:fn([Ut.common,Ut.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:fn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:fn([Ut.sprite,Ut.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:fn([Ut.common,Ut.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:fn([Ut.lights,Ut.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};gi.physical={uniforms:fn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var nl={r:0,b:0,g:0},wr=new Mn,l0=new re;function c0(i,t,e,n,r,s){let a=new Zt(0),o,l,c=r===!0?0:1,h=null,u=0,d=null;function f(p){let v=p.isScene===!0?p.background:null;if(v&&v.isTexture){let m=p.backgroundBlurriness>0;v=t.get(v,m)}return v}function g(p,v){p.getRGB(nl,gh(i)),e.buffers.color.setClear(nl.r,nl.g,nl.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(p,v=1){a.set(p),c=v,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,g(a,c)},render:function(p){let v=!1,m=f(p);m===null?g(a,c):m&&m.isColor&&(g(m,1),v=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(p,v){let m=f(v);m&&(m.isCubeTexture||m.mapping===ya)?(l===void 0&&(l=new Xt(new In(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Er(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,x,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),wr.copy(v.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),l.material.uniforms.envMap.value=m,l.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(l0.makeRotationFromEuler(wr)),l.material.toneMapped=fe.getTransfer(m.colorSpace)!==Se,h===m&&u===m.version&&d===i.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new Xt(new en(2,2),new Dn({name:"BackgroundMaterial",uniforms:Er(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=fe.getTransfer(m.colorSpace)!==Se,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&d===i.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),o.layers.enableAll(),p.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function h0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(m){return i.bindVertexArray(m)}function l(m){return i.deleteVertexArray(m)}function c(m){let _=[],x=[],b=[];for(let y=0;y<e;y++)_[y]=0,x[y]=0,b[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:b,object:m,attributes:{},index:null}}function h(){let m=s.newAttributes;for(let _=0,x=m.length;_<x;_++)m[_]=0}function u(m){d(m,0)}function d(m,_){let x=s.newAttributes,b=s.enabledAttributes,y=s.attributeDivisors;x[m]=1,b[m]===0&&(i.enableVertexAttribArray(m),b[m]=1),y[m]!==_&&(i.vertexAttribDivisor(m,_),y[m]=_)}function f(){let m=s.newAttributes,_=s.enabledAttributes;for(let x=0,b=_.length;x<b;x++)_[x]!==m[x]&&(i.disableVertexAttribArray(x),_[x]=0)}function g(m,_,x,b,y,S,C){C===!0?i.vertexAttribIPointer(m,_,x,y,S):i.vertexAttribPointer(m,_,x,b,y,S)}function p(){v(),a=!0,s!==r&&(s=r,o(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,_,x,b,y){let S=!1,C=(function(N,w,G,D){let R=D.wireframe===!0,P=n[w.id];P===void 0&&(P={},n[w.id]=P);let B=N.isInstancedMesh===!0?N.id:0,J=P[B];J===void 0&&(J={},P[B]=J);let H=J[G.id];H===void 0&&(H={},J[G.id]=H);let E=H[R];return E===void 0&&(E=c(i.createVertexArray()),H[R]=E),E})(m,b,x,_);s!==C&&(s=C,o(s.object)),S=(function(N,w,G,D){let R=s.attributes,P=w.attributes,B=0,J=G.getAttributes();for(let H in J)if(J[H].location>=0){let E=R[H],j=P[H];if(j===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),E===void 0||E.attribute!==j||j&&E.data!==j.data)return!0;B++}return s.attributesNum!==B||s.index!==D})(m,b,x,y),S&&(function(N,w,G,D){let R={},P=w.attributes,B=0,J=G.getAttributes();for(let H in J)if(J[H].location>=0){let E=P[H];E===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(E=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(E=N.instanceColor));let j={};j.attribute=E,E&&E.data&&(j.data=E.data),R[H]=j,B++}s.attributes=R,s.attributesNum=B,s.index=D})(m,b,x,y),y!==null&&t.update(y,i.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,(function(N,w,G,D){h();let R=D.attributes,P=G.getAttributes(),B=w.defaultAttributeValues;for(let J in P){let H=P[J];if(H.location>=0){let E=R[J];if(E===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(E=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(E=N.instanceColor)),E!==void 0){let j=E.normalized,ot=E.itemSize,nt=t.get(E);if(nt===void 0)continue;let V=nt.buffer,Z=nt.type,q=nt.bytesPerElement,X=Z===i.INT||Z===i.UNSIGNED_INT||E.gpuType===Xo;if(E.isInterleavedBufferAttribute){let L=E.data,Q=L.stride,it=E.offset;if(L.isInstancedInterleavedBuffer){for(let T=0;T<H.locationSize;T++)d(H.location+T,L.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let T=0;T<H.locationSize;T++)u(H.location+T);i.bindBuffer(i.ARRAY_BUFFER,V);for(let T=0;T<H.locationSize;T++)g(H.location+T,ot/H.locationSize,Z,j,Q*q,(it+ot/H.locationSize*T)*q,X)}else{if(E.isInstancedBufferAttribute){for(let L=0;L<H.locationSize;L++)d(H.location+L,E.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=E.meshPerAttribute*E.count)}else for(let L=0;L<H.locationSize;L++)u(H.location+L);i.bindBuffer(i.ARRAY_BUFFER,V);for(let L=0;L<H.locationSize;L++)g(H.location+L,ot/H.locationSize,Z,j,ot*q,ot/H.locationSize*L*q,X)}}else if(B!==void 0){let j=B[J];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(H.location,j);break;case 3:i.vertexAttrib3fv(H.location,j);break;case 4:i.vertexAttrib4fv(H.location,j);break;default:i.vertexAttrib1fv(H.location,j)}}}}f()})(m,_,x,b),y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(y).buffer))},reset:p,resetDefaultState:v,dispose:function(){p();for(let m in n){let _=n[m];for(let x in _){let b=_[x];for(let y in b){let S=b[y];for(let C in S)l(S[C].object),delete S[C];delete b[y]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let _=n[m.id];for(let x in _){let b=_[x];for(let y in b){let S=b[y];for(let C in S)l(S[C].object),delete S[C];delete b[y]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let _ in n){let x=n[_],b=m.isInstancedMesh===!0?m.id:0,y=x[b];if(y!==void 0){for(let S in y){let C=y[S];for(let N in C)l(C[N].object),delete C[N];delete y[S]}delete x[b],Object.keys(x).length===0&&delete n[_]}}},releaseStatesOfProgram:function(m){for(let _ in n){let x=n[_];for(let b in x){let y=x[b];if(y[m.id]===void 0)continue;let S=y[m.id];for(let C in S)l(S[C].object),delete S[C];delete y[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function u0(i,t,e){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),e.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),e.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];e.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];e.update(h,n,1)}}}function d0(i,t,e,n){let r;function s(l){if(l==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);return o!==a&&(qt("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let l=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(l){return l===ei||n.convert(l)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(l){let c=l===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(l!==Nn&&n.convert(l)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&l!==Gn&&!c)},precision:a,logarithmicDepthBuffer:e.logarithmicDepthBuffer===!0,reversedDepthBuffer:e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function p0(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Bn,o=new ie,l={value:null,needsUpdate:!1};function c(h,u,d,f){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=l.value,f!==!0||p===null){let v=d+4*g,m=u.matrixWorldInverse;o.getNormalMatrix(m),(p===null||p.length<v)&&(p=new Float32Array(v));for(let _=0,x=d;_!==g;++_,x+=4)a.copy(h[_]).applyMatrix4(m,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,v=i.get(h);if(!r||f===null||f.length===0||s&&!p)s?c(null):(function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0})();else{let m=s?0:n,_=4*m,x=v.clippingState||null;l.value=x,x=c(f,u,_,d);for(let b=0;b!==_;++b)x[b]=e[b];v.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=m}}}var vd=[.125,.215,.35,.446,.526,.582],Ma=20,ba=new hs,yd=new Zt,yh=null,xh=0,Mh=0,bh=!1,f0=new F,Ms=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=f0}=s;yh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(yh,xh,Mh),this._renderer.xr.enabled=bh,t.scissorTest=!1,ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:fi,format:ei,colorSpace:mr,depthBuffer:!1},r=xd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+vd.length;for(let d=0;d<u;d++){let f=Math.pow(2,h);o.push(f);let g=1/f;d>a-4?g=vd[d-a+4-1]:d===0&&(g=0),l.push(g);let p=1/(f-2),v=-p,m=1+p,_=[v,v,m,v,m,m,v,v,m,m,v,m],x=6,b=6,y=3,S=2,C=1,N=new Float32Array(y*b*x),w=new Float32Array(S*b*x),G=new Float32Array(C*b*x);for(let R=0;R<x;R++){let P=R%3*2/3-1,B=R>2?0:-1,J=[P,B,0,P+2/3,B,0,P+2/3,B+1,0,P,B,0,P+2/3,B+1,0,P,B+1,0];N.set(J,y*b*R),w.set(_,S*b*R);let H=[R,R,R,R,R,R];G.set(H,C*b*R)}let D=new ce;D.setAttribute("position",new hn(N,y)),D.setAttribute("uv",new hn(w,S)),D.setAttribute("faceIndex",new hn(G,C)),c.push(new Xt(D,null)),h>4&&h--}return{lodMeshes:c,sizeLods:o,sigmas:l}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ma),h=new F(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Ma,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:rl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})})(s,t,e),this._ggxMaterial=(function(a,o,l){return new Dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:rl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})})(s,t,e)}return r}_compileMaterial(t){let e=new Xt(new ce,t);this._renderer.compile(e,ba)}_sceneToCubeUV(t,e,n,r,s){let a=new sn(90,1,e,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(yd),c.toneMapping=ti,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Xt(new In,new Ii({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,g=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,g=!0):(f.color.copy(yd),g=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[v],s.y,s.z)):m===1?(a.up.set(0,0,o[v]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[v],s.z)):(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[v]));let _=this._cubeSize;ys(r,m*_,v>2?_:0,_,_),c.setRenderTarget(r),g&&c.render(d,a),c.render(t,a)}c.toneMapping=u,c.autoClear=h,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===ms||t.mapping===xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=t;let o=this._cubeSize;ys(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,ba)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h)*(0+1.25*c),{_lodMax:d}=this,f=this._sizeLods[n],g=3*f*(n>d-4?n-d+4:0),p=4*(this._cubeSize-f);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=d-e,ys(s,g,p,3*f,2*f),r.setRenderTarget(s),r.render(o,ba),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=d-n,ys(t,g,p,3*f,2*f),r.setRenderTarget(t),r.render(o,ba)}_blur(t,e,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&jt("blur direction must be either latitudinal or longitudinal!");let h=this._lodMeshes[r];h.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,g=s/f,p=isFinite(s)?1+Math.floor(3*g):Ma;p>Ma&&qt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to 20`);let v=[],m=0;for(let b=0;b<Ma;++b){let y=b/g,S=Math.exp(-y*y/2);v.push(S),b===0?m+=S:b<p&&(m+=2*S)}for(let b=0;b<v.length;b++)v[b]=v[b]/m;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let x=this._sizeLods[r];ys(e,3*x*(r>_-4?r-_+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(e),l.render(h,ba)}};function xd(i,t,e){let n=new Cn(i,t,e);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ys(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Md(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function bd(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}var sl=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ta(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new In(5,5,5),s=new Dn({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:pi});s.uniforms.tEquirect.value=e;let a=new Xt(r,s),o=e.minFilter;return e.minFilter===Mr&&(e.minFilter=Qe),new Bo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}};function m0(i){let t=new WeakMap,e=new WeakMap,n=null;function r(o,l){return l===Vo?o.mapping=ms:l===Ho&&(o.mapping=xr),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture){let h=c.mapping,u=h===Vo||h===Ho,d=h===ms||h===xr;if(u||d){let f=e.get(c),g=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return n===null&&(n=new Ms(i)),f=u?n.fromEquirectangular(c,f):n.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),f.texture;if(f!==void 0)return f.texture;{let p=c.image;return u&&p&&p.height>0||d&&p&&(function(v){let m=0,_=6;for(let x=0;x<_;x++)v[x]!==void 0&&m++;return m===_})(p)?(n===null&&(n=new Ms(i)),f=u?n.fromEquirectangular(c):n.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),c.addEventListener("dispose",a),f.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===Vo||h===Ho){if(t.has(c))return r(t.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let d=new sl(u.height);return d.fromEquirectangularTexture(i,c),t.set(c,d),c.addEventListener("dispose",s),r(d.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function g0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Ys("WebGLRenderer: "+n+" extension not supported."),r}}}function _0(i,t,e,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let u in c.attributes)t.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(t.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(u===void 0)return;if(h!==null){let p=h.array;d=h.version;for(let v=0,m=p.length;v<m;v+=3){let _=p[v+0],x=p[v+1],b=p[v+2];c.push(_,x,x,b,b,_)}}else{let p=u.array;d=u.version;for(let v=0,m=p.length/3-1;v<m;v+=3){let _=v+0,x=v+1,b=v+2;c.push(_,x,x,b,b,_)}}let f=new(u.count>=65535?Ks:Js)(c,1);f.version=d;let g=s.get(l);g&&t.remove(g),s.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,e.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)t.update(c[h],i.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function v0(i,t,e){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),e.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),e.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];e.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f]*h[f];e.update(d,n,1)}}}function y0(i){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,r){switch(t.calls++,n){case i.TRIANGLES:t.triangles+=r*(e/3);break;case i.LINES:t.lines+=r*(e/2);break;case i.LINE_STRIP:t.lines+=r*(e-1);break;case i.LINE_LOOP:t.lines+=r*e;break;case i.POINTS:t.points+=r*e;break;default:jt("WebGLInfo: Unknown draw mode:",n)}}}}function x0(i,t,e){let n=new WeakMap,r=new Ie;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let N=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],_=0;d===!0&&(_=1),f===!0&&(_=2),g===!0&&(_=3);let x=a.attributes.position.count*_,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let y=new Float32Array(x*b*4*h),S=new Zs(y,x,b,h);S.type=Gn,S.needsUpdate=!0;let C=4*_;for(let w=0;w<h;w++){let G=p[w],D=v[w],R=m[w],P=x*b*4*w;for(let B=0;B<G.count;B++){let J=B*C;d===!0&&(r.fromBufferAttribute(G,B),y[P+J+0]=r.x,y[P+J+1]=r.y,y[P+J+2]=r.z,y[P+J+3]=0),f===!0&&(r.fromBufferAttribute(D,B),y[P+J+4]=r.x,y[P+J+5]=r.y,y[P+J+6]=r.z,y[P+J+7]=0),g===!0&&(r.fromBufferAttribute(R,B),y[P+J+8]=r.x,y[P+J+9]=r.y,y[P+J+10]=r.z,y[P+J+11]=R.itemSize===4?r.w:1)}}u={count:h,texture:S,size:new bt(x,b)},n.set(a,u),a.addEventListener("dispose",N)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let f=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",f),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function M0(i,t,e,n,r){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,h=t.get(o,c);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h},dispose:function(){s=new WeakMap}}}var b0={[bc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[Tc]:"CINEON_TONE_MAPPING",[va]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Ac]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function S0(i,t,e,n,r){let s=new Cn(t,e,{type:i,depthBuffer:n,stencilBuffer:r}),a=new Cn(t,e,{type:fi,depthBuffer:!1,stencilBuffer:!1}),o=new ce;o.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let l=new To({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Xt(o,l),h=new hs(-1,1,1,-1,0,1),u,d=null,f=null,g=!1,p=null,v=[],m=!1;this.setSize=function(_,x){s.setSize(_,x),a.setSize(_,x);for(let b=0;b<v.length;b++){let y=v[b];y.setSize&&y.setSize(_,x)}},this.setEffects=function(_){v=_,m=v.length>0&&v[0].isRenderPass===!0;let x=s.width,b=s.height;for(let y=0;y<v.length;y++){let S=v[y];S.setSize&&S.setSize(x,b)}},this.begin=function(_,x){if(g||_.toneMapping===ti&&v.length===0)return!1;if(p=x,x!==null){let b=x.width,y=x.height;s.width===b&&s.height===y||this.setSize(b,y)}return m===!1&&_.setRenderTarget(s),u=_.toneMapping,_.toneMapping=ti,!0},this.hasRenderPass=function(){return m},this.end=function(_,x){_.toneMapping=u,g=!0;let b=s,y=a;for(let S=0;S<v.length;S++){let C=v[S];if(C.enabled!==!1&&(C.render(_,y,b,x),C.needsSwap!==!1)){let N=b;b=y,y=N}}if(d!==_.outputColorSpace||f!==_.toneMapping){d=_.outputColorSpace,f=_.toneMapping,l.defines={},fe.getTransfer(d)===Se&&(l.defines.SRGB_TRANSFER="");let S=b0[f];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(p),_.render(c,h),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Gd=new _n,Eh=new Yi(1,1),Vd=new Zs,Hd=new oo,Wd=new ta,Sd=[],Td=[],Ed=new Float32Array(16),wd=new Float32Array(9),Ad=new Float32Array(4);function bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Sd[r];if(s===void 0&&(s=new Float32Array(r),Sd[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ol(i,t){let e=Td[t];e===void 0&&(e=new Int32Array(t),Td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function T0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function w0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function A0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function R0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Ad.set(n),i.uniformMatrix2fv(this.addr,!1,Ad),Je(e,n)}}function C0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;wd.set(n),i.uniformMatrix3fv(this.addr,!1,wd),Je(e,n)}}function P0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),Je(e,n)}}function I0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function L0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function U0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function F0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function B0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function z0(i,t,e){let n=this.cache,r=e.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(Eh.compareFunction=e.isReversedDepthBuffer()?el:tl,s=Eh):s=Gd,e.setTexture2D(t||s,r)}function k0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Hd,r)}function G0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Wd,r)}function V0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Vd,r)}function H0(i,t){i.uniform1fv(this.addr,t)}function W0(i,t){let e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function X0(i,t){let e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function j0(i,t){let e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function q0(i,t){let e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y0(i,t){let e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Z0(i,t){let e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function J0(i,t){i.uniform1iv(this.addr,t)}function K0(i,t){i.uniform2iv(this.addr,t)}function $0(i,t){i.uniform3iv(this.addr,t)}function Q0(i,t){i.uniform4iv(this.addr,t)}function tf(i,t){i.uniform1uiv(this.addr,t)}function ef(i,t){i.uniform2uiv(this.addr,t)}function nf(i,t){i.uniform3uiv(this.addr,t)}function rf(i,t){i.uniform4uiv(this.addr,t)}function sf(i,t,e){let n=this.cache,r=t.length,s=ol(e,r),a;Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s)),a=this.type===i.SAMPLER_2D_SHADOW?Eh:Gd;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function af(i,t,e){let n=this.cache,r=t.length,s=ol(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Hd,s[a])}function of(i,t,e){let n=this.cache,r=t.length,s=ol(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Wd,s[a])}function lf(i,t,e){let n=this.cache,r=t.length,s=ol(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Vd,s[a])}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=(function(r){switch(r){case 5126:return T0;case 35664:return E0;case 35665:return w0;case 35666:return A0;case 35674:return R0;case 35675:return C0;case 35676:return P0;case 5124:case 35670:return I0;case 35667:case 35671:return L0;case 35668:case 35672:return D0;case 35669:case 35673:return N0;case 5125:return U0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return z0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return V0}})(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(r){switch(r){case 5126:return H0;case 35664:return W0;case 35665:return X0;case 35666:return j0;case 35674:return q0;case 35675:return Y0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return $0;case 35669:case 35673:return Q0;case 5125:return tf;case 36294:return ef;case 36295:return nf;case 36296:return rf;case 35678:case 36198:case 36298:case 36306:case 35682:return sf;case 35679:case 36299:case 36307:return af;case 35680:case 36300:case 36308:case 36293:return of;case 36289:case 36303:case 36311:case 36292:return lf}})(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function Rd(i,t){i.seq.push(t),i.map[t.id]=t}function cf(i,t,e){let n=i.name,r=n.length;for(Sh.lastIndex=0;;){let s=Sh.exec(n),a=Sh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Rd(e,c===void 0?new wh(o,i,t):new Ah(o,i,t));break}{let h=e.map[o];h===void 0&&(h=new Rh(o),Rd(e,h)),e=h}}}var xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a);cf(o,t.getUniformLocation(e,o.name),this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function Cd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hf=0,Pd=new ie;function Id(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=u;f<d;f++){let g=f+1;h.push(`${g===l?">":" "} ${g}: ${c[f]}`)}return h.join(`
`)})(i.getShaderSource(t),a)}return r}function uf(i,t){let e=(function(n){fe._getMatrix(Pd,fe.workingColorSpace,n);let r=`mat3( ${Pd.elements.map(s=>s.toFixed(4))} )`;switch(fe.getTransfer(n)){case js:return[r,"LinearTransferOETF"];case Se:return[r,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var df={[bc]:"Linear",[Sc]:"Reinhard",[Tc]:"Cineon",[va]:"ACESFilmic",[wc]:"AgX",[Ac]:"Neutral",[Ec]:"Custom"};function pf(i,t){let e=df[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var il=new F;function ff(){return fe.getLuminanceCoefficients(il),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${il.x.toFixed(4)}, ${il.y.toFixed(4)}, ${il.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sa(i){return i!==""}function Ld(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(i){return i.replace(mf,_f)}var gf=new Map;function _f(i,t){let e=ae[t];if(e===void 0){let n=gf.get(t);if(n===void 0)throw new Error("Can not resolve #include <"+t+">");e=ae[n],qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n)}return Ch(e)}var vf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(vf,yf)}function yf(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ud(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var xf={[ga]:"SHADOWMAP_TYPE_PCF",[ds]:"SHADOWMAP_TYPE_VSM"},Mf={[ms]:"ENVMAP_TYPE_CUBE",[xr]:"ENVMAP_TYPE_CUBE",[ya]:"ENVMAP_TYPE_CUBE_UV"},bf={[xr]:"ENVMAP_MODE_REFRACTION"},Sf={[Yu]:"ENVMAP_BLENDING_MULTIPLY",[Zu]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};function Tf(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=(function(D){return xf[D.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(e),c=(function(D){return D.envMap===!1?"ENVMAP_TYPE_CUBE":Mf[D.envMapMode]||"ENVMAP_TYPE_CUBE"})(e),h=(function(D){return D.envMap===!1?"ENVMAP_MODE_REFLECTION":bf[D.envMapMode]||"ENVMAP_MODE_REFLECTION"})(e),u=(function(D){return D.envMap===!1?"ENVMAP_BLENDING_NONE":Sf[D.combine]||"ENVMAP_BLENDING_NONE"})(e),d=(function(D){let R=D.envMapCubeUVHeight;if(R===null)return null;let P=Math.log2(R)-2,B=1/R;return{texelWidth:1/(3*Math.max(Math.pow(2,P),112)),texelHeight:B,maxMip:P}})(e),f=(function(D){return[D.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",D.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)})(e),g=(function(D){let R=[];for(let P in D){let B=D[P];B!==!1&&R.push("#define "+P+" "+B)}return R.join(`
`)})(s),p=r.createProgram(),v,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Sa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Sa).join(`
`),m.length>0&&(m+=`
`)):(v=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),m=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?ae.tonemapping_pars_fragment:"",e.toneMapping!==ti?pf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,uf("linearToOutputTexel",e.outputColorSpace),ff(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sa).join(`
`)),a=Ch(a),a=Ld(a,e),a=Dd(a,e),o=Ch(o),o=Ld(o,e),o=Dd(o,e),a=Nd(a),o=Nd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=_+v+a,b=_+m+o,y=Cd(r,r.VERTEX_SHADER,x),S=Cd(r,r.FRAGMENT_SHADER,b);function C(D){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(p)||"",P=r.getShaderInfoLog(y)||"",B=r.getShaderInfoLog(S)||"",J=R.trim(),H=P.trim(),E=B.trim(),j=!0,ot=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,y,S);else{let nt=Id(r,y,"vertex"),V=Id(r,S,"fragment");jt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+J+`
`+nt+`
`+V)}else J!==""?qt("WebGLProgram: Program Info Log:",J):H!==""&&E!==""||(ot=!1);ot&&(D.diagnostics={runnable:j,programLog:J,vertexShader:{log:H,prefix:v},fragmentShader:{log:E,prefix:m}})}r.deleteShader(y),r.deleteShader(S),N=new xs(r,p),w=(function(R,P){let B={},J=R.getProgramParameter(P,R.ACTIVE_ATTRIBUTES);for(let H=0;H<J;H++){let E=R.getActiveAttrib(P,H),j=E.name,ot=1;E.type===R.FLOAT_MAT2&&(ot=2),E.type===R.FLOAT_MAT3&&(ot=3),E.type===R.FLOAT_MAT4&&(ot=4),B[j]={type:E.type,location:R.getAttribLocation(P,j),locationSize:ot}}return B})(r,p)}let N,w;r.attachShader(p,y),r.attachShader(p,S),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p),this.getUniforms=function(){return N===void 0&&C(this),N},this.getAttributes=function(){return w===void 0&&C(this),w};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(p,37297)),G},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hf++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var Ef=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ih(t),e.set(t,n)),n}},Ih=class{constructor(t){this.id=Ef++,this.code=t,this.usedTimes=0}};function wf(i,t,e,n,r,s){let a=new ns,o=new Ph,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,v,m,_,x){let b=_.fog,y=x.geometry,S=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?_.environment:null,C=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,N=t.get(p.envMap||S,C),w=N&&N.mapping===ya?N.image.height:null,G=f[p.type];p.precision!==null&&(d=n.getMaxPrecision(p.precision),d!==p.precision&&qt("WebGLProgram.getParameters:",p.precision,"not supported, using",d,"instead."));let D=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,R=D!==void 0?D.length:0,P,B,J,H,E=0;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),G){let Wt=gi[G];P=Wt.vertexShader,B=Wt.fragmentShader}else P=p.vertexShader,B=p.fragmentShader,o.update(p),J=o.getVertexShaderID(p),H=o.getFragmentShaderID(p);let j=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),nt=x.isInstancedMesh===!0,V=x.isBatchedMesh===!0,Z=!!p.map,q=!!p.matcap,X=!!N,L=!!p.aoMap,Q=!!p.lightMap,it=!!p.bumpMap,T=!!p.normalMap,A=!!p.displacementMap,W=!!p.emissiveMap,z=!!p.metalnessMap,M=!!p.roughnessMap,I=p.anisotropy>0,Y=p.clearcoat>0,O=p.dispersion>0,K=p.iridescence>0,at=p.sheen>0,tt=p.transmission>0,st=I&&!!p.anisotropyMap,$=Y&&!!p.clearcoatMap,lt=Y&&!!p.clearcoatNormalMap,ht=Y&&!!p.clearcoatRoughnessMap,gt=K&&!!p.iridescenceMap,St=K&&!!p.iridescenceThicknessMap,vt=at&&!!p.sheenColorMap,ut=at&&!!p.sheenRoughnessMap,yt=!!p.specularMap,ft=!!p.specularColorMap,_t=!!p.specularIntensityMap,Rt=tt&&!!p.transmissionMap,Gt=tt&&!!p.thicknessMap,Tt=!!p.gradientMap,Vt=!!p.alphaMap,zt=p.alphaTest>0,Ee=!!p.alphaHash,de=!!p.extensions,oe=ti;p.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(oe=i.toneMapping));let Dt={shaderID:G,shaderType:p.type,shaderName:p.name,vertexShader:P,fragmentShader:B,defines:p.defines,customVertexShaderID:J,customFragmentShaderID:H,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:d,batching:V,batchingColor:V&&x._colorsTexture!==null,instancing:nt,instancingColor:nt&&x.instanceColor!==null,instancingMorph:nt&&x.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mr,alphaToCoverage:!!p.alphaToCoverage,map:Z,matcap:q,envMap:X,envMapMode:X&&N.mapping,envMapCubeUVHeight:w,aoMap:L,lightMap:Q,bumpMap:it,normalMap:T,displacementMap:A,emissiveMap:W,normalMapObjectSpace:T&&p.normalMapType===ed,normalMapTangentSpace:T&&p.normalMapType===td,metalnessMap:z,roughnessMap:M,anisotropy:I,anisotropyMap:st,clearcoat:Y,clearcoatMap:$,clearcoatNormalMap:lt,clearcoatRoughnessMap:ht,dispersion:O,iridescence:K,iridescenceMap:gt,iridescenceThicknessMap:St,sheen:at,sheenColorMap:vt,sheenRoughnessMap:ut,specularMap:yt,specularColorMap:ft,specularIntensityMap:_t,transmission:tt,transmissionMap:Rt,thicknessMap:Gt,gradientMap:Tt,opaque:p.transparent===!1&&p.blending===_a&&p.alphaToCoverage===!1,alphaMap:Vt,alphaTest:zt,alphaHash:Ee,combine:p.combine,mapUv:Z&&g(p.map.channel),aoMapUv:L&&g(p.aoMap.channel),lightMapUv:Q&&g(p.lightMap.channel),bumpMapUv:it&&g(p.bumpMap.channel),normalMapUv:T&&g(p.normalMap.channel),displacementMapUv:A&&g(p.displacementMap.channel),emissiveMapUv:W&&g(p.emissiveMap.channel),metalnessMapUv:z&&g(p.metalnessMap.channel),roughnessMapUv:M&&g(p.roughnessMap.channel),anisotropyMapUv:st&&g(p.anisotropyMap.channel),clearcoatMapUv:$&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:lt&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&g(p.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:St&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:ut&&g(p.sheenRoughnessMap.channel),specularMapUv:yt&&g(p.specularMap.channel),specularColorMapUv:ft&&g(p.specularColorMap.channel),specularIntensityMapUv:_t&&g(p.specularIntensityMap.channel),transmissionMapUv:Rt&&g(p.transmissionMap.channel),thicknessMapUv:Gt&&g(p.thicknessMap.channel),alphaMapUv:Vt&&g(p.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(T||I),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!y.attributes.uv&&(Z||Vt),fog:!!b,useFog:p.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||y.attributes.normal===void 0&&T===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:x.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:E,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&m.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Z&&p.map.isVideoTexture===!0&&fe.getTransfer(p.map.colorSpace)===Se,decodeVideoTextureEmissive:W&&p.emissiveMap.isVideoTexture===!0&&fe.getTransfer(p.emissiveMap.colorSpace)===Se,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===pe,flipSided:p.side===pn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:de&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&p.extensions.multiDraw===!0||V)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt},getProgramCacheKey:function(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let m in p.defines)v.push(m),v.push(p.defines[m]);return p.isRawShaderMaterial===!1&&((function(m,_){m.push(_.precision),m.push(_.outputColorSpace),m.push(_.envMapMode),m.push(_.envMapCubeUVHeight),m.push(_.mapUv),m.push(_.alphaMapUv),m.push(_.lightMapUv),m.push(_.aoMapUv),m.push(_.bumpMapUv),m.push(_.normalMapUv),m.push(_.displacementMapUv),m.push(_.emissiveMapUv),m.push(_.metalnessMapUv),m.push(_.roughnessMapUv),m.push(_.anisotropyMapUv),m.push(_.clearcoatMapUv),m.push(_.clearcoatNormalMapUv),m.push(_.clearcoatRoughnessMapUv),m.push(_.iridescenceMapUv),m.push(_.iridescenceThicknessMapUv),m.push(_.sheenColorMapUv),m.push(_.sheenRoughnessMapUv),m.push(_.specularMapUv),m.push(_.specularColorMapUv),m.push(_.specularIntensityMapUv),m.push(_.transmissionMapUv),m.push(_.thicknessMapUv),m.push(_.combine),m.push(_.fogExp2),m.push(_.sizeAttenuation),m.push(_.morphTargetsCount),m.push(_.morphAttributeCount),m.push(_.numDirLights),m.push(_.numPointLights),m.push(_.numSpotLights),m.push(_.numSpotLightMaps),m.push(_.numHemiLights),m.push(_.numRectAreaLights),m.push(_.numDirLightShadows),m.push(_.numPointLightShadows),m.push(_.numSpotLightShadows),m.push(_.numSpotLightShadowsWithMaps),m.push(_.numLightProbes),m.push(_.shadowMapType),m.push(_.toneMapping),m.push(_.numClippingPlanes),m.push(_.numClipIntersection),m.push(_.depthPacking)})(v,p),(function(m,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),m.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),m.push(a.mask)})(v,p),v.push(i.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()},getUniforms:function(p){let v=f[p.type],m;if(v){let _=gi[v];m=gd.clone(_.uniforms)}else m=p.uniforms;return m},acquireProgram:function(p,v){let m=h.get(v);return m!==void 0?++m.usedTimes:(m=new Tf(i,v,p,r),c.push(m),h.set(v,m)),m},releaseProgram:function(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:c,dispose:function(){o.dispose()}}}function Af(){let i=new WeakMap;return{has:function(t){return i.has(t)},get:function(t){let e=i.get(t);return e===void 0&&(e={},i.set(t,e)),e},remove:function(t){i.delete(t)},update:function(t,e,n){i.get(t)[e]=n},dispose:function(){i=new WeakMap}}}function Rf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Fd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Od(){let i=[],t=0,e=[],n=[],r=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,d){let f=i[t];return f===void 0?(f={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:d},i[t]=f):(f.id=o.id,f.object=o,f.geometry=l,f.material=c,f.materialVariant=s(o),f.groupOrder=h,f.renderOrder=o.renderOrder,f.z=u,f.group=d),t++,f}return{opaque:e,transmissive:n,transparent:r,init:function(){t=0,e.length=0,n.length=0,r.length=0},push:function(o,l,c,h,u,d){let f=a(o,l,c,h,u,d);c.transmission>0?n.push(f):c.transparent===!0?r.push(f):e.push(f)},unshift:function(o,l,c,h,u,d){let f=a(o,l,c,h,u,d);c.transmission>0?n.unshift(f):c.transparent===!0?r.unshift(f):e.unshift(f)},finish:function(){for(let o=t,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){e.length>1&&e.sort(o||Rf),n.length>1&&n.sort(l||Fd),r.length>1&&r.sort(l||Fd)}}}function Cf(){let i=new WeakMap;return{get:function(t,e){let n=i.get(t),r;return n===void 0?(r=new Od,i.set(t,[r])):e>=n.length?(r=new Od,n.push(r)):r=n[e],r},dispose:function(){i=new WeakMap}}}function Pf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Zt};break;case"SpotLight":e={position:new F,direction:new F,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new F,halfWidth:new F,halfHeight:new F}}return i[t.id]=e,e}}}var If=0;function Lf(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Df(i){let t=new Pf,e=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new F);let r=new F,s=new re,a=new re;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,d=0,f=0,g=0,p=0,v=0,m=0,_=0,x=0,b=0,y=0;o.sort(Lf);for(let C=0,N=o.length;C<N;C++){let w=o[C],G=w.color,D=w.intensity,R=w.distance,P=null;if(w.shadow&&w.shadow.map&&(P=w.shadow.map.texture.format===vs?w.shadow.map.texture:w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)l+=G.r*D,c+=G.g*D,h+=G.b*D;else if(w.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(w.sh.coefficients[B],D);y++}else if(w.isDirectionalLight){let B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let J=w.shadow,H=e.get(w);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.directionalShadow[u]=H,n.directionalShadowMap[u]=P,n.directionalShadowMatrix[u]=w.shadow.matrix,v++}n.directional[u]=B,u++}else if(w.isSpotLight){let B=t.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(G).multiplyScalar(D),B.distance=R,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,n.spot[f]=B;let J=w.shadow;if(w.map&&(n.spotLightMap[x]=w.map,x++,J.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[f]=J.matrix,w.castShadow){let H=e.get(w);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.spotShadow[f]=H,n.spotShadowMap[f]=P,_++}f++}else if(w.isRectAreaLight){let B=t.get(w);B.color.copy(G).multiplyScalar(D),B.halfWidth.set(.5*w.width,0,0),B.halfHeight.set(0,.5*w.height,0),n.rectArea[g]=B,g++}else if(w.isPointLight){let B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){let J=w.shadow,H=e.get(w);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,n.pointShadow[d]=H,n.pointShadowMap[d]=P,n.pointShadowMatrix[d]=w.shadow.matrix,m++}n.point[d]=B,d++}else if(w.isHemisphereLight){let B=t.get(w);B.skyColor.copy(w.color).multiplyScalar(D),B.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[p]=B,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let S=n.hash;S.directionalLength===u&&S.pointLength===d&&S.spotLength===f&&S.rectAreaLength===g&&S.hemiLength===p&&S.numDirectionalShadows===v&&S.numPointShadows===m&&S.numSpotShadows===_&&S.numSpotMaps===x&&S.numLightProbes===y||(n.directional.length=u,n.spot.length=f,n.rectArea.length=g,n.point.length=d,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=m,n.pointShadowMap.length=m,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=m,n.spotLightMatrix.length=_+x-b,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=y,S.directionalLength=u,S.pointLength=d,S.spotLength=f,S.rectAreaLength=g,S.hemiLength=p,S.numDirectionalShadows=v,S.numPointShadows=m,S.numSpotShadows=_,S.numSpotMaps=x,S.numLightProbes=y,n.version=If++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,f=0,g=l.matrixWorldInverse;for(let p=0,v=o.length;p<v;p++){let m=o[p];if(m.isDirectionalLight){let _=n.directional[c];_.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),c++}else if(m.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),u++}else if(m.isRectAreaLight){let _=n.rectArea[d];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(m.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(.5*m.width,0,0),_.halfHeight.set(0,.5*m.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(m.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),h++}else if(m.isHemisphereLight){let _=n.hemi[f];_.direction.setFromMatrixPosition(m.matrixWorld),_.direction.transformDirection(g),f++}}},state:n}}function Bd(i){let t=new Df(i),e=[],n=[],r={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,e.length=0,n.length=0},state:r,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){n.push(s)}}}function Nf(i){let t=new WeakMap;return{get:function(e,n=0){let r=t.get(e),s;return r===void 0?(s=new Bd(i),t.set(e,[s])):n>=r.length?(s=new Bd(i),r.push(s)):s=r[n],s},dispose:function(){t=new WeakMap}}}var Uf=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Ff=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],zd=new re,Ta=new F,Th=new F;function Of(i,t,e){let n=new qi,r=new bt,s=new bt,a=new Ie,o=new Eo,l=new wo,c={},h=e.maxTextureSize,u={[ps]:pn,[pn]:ps,[pe]:pe},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ce;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Xt(g,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let m=this.type;function _(S,C){let N=t.update(p);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Cn(r.x,r.y,{format:vs,type:fi})),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,N,d,p,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,N,f,p,null)}function x(S,C,N,w){let G=null,D=N.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)G=D;else if(G=N.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let R=G.uuid,P=C.uuid,B=c[R];B===void 0&&(B={},c[R]=B);let J=B[P];J===void 0&&(J=G.clone(),B[P]=J,C.addEventListener("dispose",y)),G=J}return G.visible=C.visible,G.wireframe=C.wireframe,G.side=w===ds?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:u[C.side],G.alphaMap=C.alphaMap,G.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,G.map=C.map,G.clipShadows=C.clipShadows,G.clippingPlanes=C.clippingPlanes,G.clipIntersection=C.clipIntersection,G.displacementMap=C.displacementMap,G.displacementScale=C.displacementScale,G.displacementBias=C.displacementBias,G.wireframeLinewidth=C.wireframeLinewidth,G.linewidth=C.linewidth,N.isPointLight===!0&&G.isMeshDistanceMaterial===!0&&(i.properties.get(G).light=N),G}function b(S,C,N,w,G){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&G===ds)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,S.matrixWorld);let R=t.update(S),P=S.material;if(Array.isArray(P)){let B=R.groups;for(let J=0,H=B.length;J<H;J++){let E=B[J],j=P[E.materialIndex];if(j&&j.visible){let ot=x(S,j,w,G);S.onBeforeShadow(i,S,C,N,R,ot,E),i.renderBufferDirect(N,null,R,ot,S,E),S.onAfterShadow(i,S,C,N,R,ot,E)}}}else if(P.visible){let B=x(S,P,w,G);S.onBeforeShadow(i,S,C,N,R,B,null),i.renderBufferDirect(N,null,R,B,S,null),S.onAfterShadow(i,S,C,N,R,B,null)}}let D=S.children;for(let R=0,P=D.length;R<P;R++)b(D[R],C,N,w,G)}function y(S){S.target.removeEventListener("dispose",y);for(let C in c){let N=c[C],w=S.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}this.render=function(S,C,N){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===ko&&(qt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ga);let w=i.getRenderTarget(),G=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),R=i.state;R.setBlending(pi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=m!==this.type;P&&C.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(J=>J.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,J=S.length;B<J;B++){let H=S[B],E=H.shadow;if(E===void 0){qt("WebGLShadowMap:",H,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;r.copy(E.mapSize);let j=E.getFrameExtents();r.multiply(j),s.copy(E.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/j.x),r.x=s.x*j.x,E.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/j.y),r.y=s.y*j.y,E.mapSize.y=s.y));let ot=i.state.buffers.depth.getReversed();if(E.camera._reversedDepth=ot,E.map===null||P===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===ds){if(H.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new Cn(r.x,r.y,{format:vs,type:fi,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),E.map.texture.name=H.name+".shadowMap",E.map.depthTexture=new Yi(r.x,r.y,Gn),E.map.depthTexture.name=H.name+".shadowMapDepth",E.map.depthTexture.format=nr,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=un,E.map.depthTexture.magFilter=un}else H.isPointLight?(E.map=new sl(r.x),E.map.depthTexture=new co(r.x,Di)):(E.map=new Cn(r.x,r.y),E.map.depthTexture=new Yi(r.x,r.y,Di)),E.map.depthTexture.name=H.name+".shadowMap",E.map.depthTexture.format=nr,this.type===ga?(E.map.depthTexture.compareFunction=ot?el:tl,E.map.depthTexture.minFilter=Qe,E.map.depthTexture.magFilter=Qe):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=un,E.map.depthTexture.magFilter=un);E.camera.updateProjectionMatrix()}let nt=E.map.isWebGLCubeRenderTarget?6:1;for(let V=0;V<nt;V++){if(E.map.isWebGLCubeRenderTarget)i.setRenderTarget(E.map,V),i.clear();else{V===0&&(i.setRenderTarget(E.map),i.clear());let Z=E.getViewport(V);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),R.viewport(a)}if(H.isPointLight){let Z=E.camera,q=E.matrix,X=H.distance||Z.far;X!==Z.far&&(Z.far=X,Z.updateProjectionMatrix()),Ta.setFromMatrixPosition(H.matrixWorld),Z.position.copy(Ta),Th.copy(Z.position),Th.add(Uf[V]),Z.up.copy(Ff[V]),Z.lookAt(Th),Z.updateMatrixWorld(),q.makeTranslation(-Ta.x,-Ta.y,-Ta.z),zd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),E._frustum.setFromProjectionMatrix(zd,Z.coordinateSystem,Z.reversedDepth)}else E.updateMatrices(H);n=E.getFrustum(),b(C,N,E.camera,H,this.type)}E.isPointLightShadow!==!0&&this.type===ds&&_(E,N),E.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(w,G,D)}}function Bf(i,t){let e=new function(){let M=!1,I=new Ie,Y=null,O=new Ie(0,0,0,0);return{setMask:function(K){Y===K||M||(i.colorMask(K,K,K,K),Y=K)},setLocked:function(K){M=K},setClear:function(K,at,tt,st,$){$===!0&&(K*=st,at*=st,tt*=st),I.set(K,at,tt,st),O.equals(I)===!1&&(i.clearColor(K,at,tt,st),O.copy(I))},reset:function(){M=!1,Y=null,O.set(-1,0,0,0)}}},n=new function(){let M=!1,I=!1,Y=null,O=null,K=null;return{setReversed:function(at){if(I!==at){let tt=t.get("EXT_clip_control");at?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),I=at;let st=K;K=null,this.setClear(st)}},getReversed:function(){return I},setTest:function(at){at?X(i.DEPTH_TEST):L(i.DEPTH_TEST)},setMask:function(at){Y===at||M||(i.depthMask(at),Y=at)},setFunc:function(at){if(I&&(at=ud[at]),O!==at){switch(at){case mc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case Go:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case yc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}O=at}},setLocked:function(at){M=at},setClear:function(at){K!==at&&(K=at,I&&(at=1-at),i.clearDepth(at))},reset:function(){M=!1,Y=null,O=null,K=null,I=!1}}},r=new function(){let M=!1,I=null,Y=null,O=null,K=null,at=null,tt=null,st=null,$=null;return{setTest:function(lt){M||(lt?X(i.STENCIL_TEST):L(i.STENCIL_TEST))},setMask:function(lt){I===lt||M||(i.stencilMask(lt),I=lt)},setFunc:function(lt,ht,gt){Y===lt&&O===ht&&K===gt||(i.stencilFunc(lt,ht,gt),Y=lt,O=ht,K=gt)},setOp:function(lt,ht,gt){at===lt&&tt===ht&&st===gt||(i.stencilOp(lt,ht,gt),at=lt,tt=ht,st=gt)},setLocked:function(lt){M=lt},setClear:function(lt){$!==lt&&(i.clearStencil(lt),$=lt)},reset:function(){M=!1,I=null,Y=null,O=null,K=null,at=null,tt=null,st=null,$=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,g=null,p=null,v=null,m=null,_=null,x=null,b=new Zt(0,0,0),y=0,S=!1,C=null,N=null,w=null,G=null,D=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,B=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(J)[1]),P=B>=1):J.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),P=B>=2);let H=null,E={},j=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),nt=new Ie().fromArray(j),V=new Ie().fromArray(ot);function Z(M,I,Y,O){let K=new Uint8Array(4),at=i.createTexture();i.bindTexture(M,at),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<Y;tt++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(I,0,i.RGBA,1,1,O,0,i.RGBA,i.UNSIGNED_BYTE,K):i.texImage2D(I+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,K);return at}let q={};function X(M){o[M]!==!0&&(i.enable(M),o[M]=!0)}function L(M){o[M]!==!1&&(i.disable(M),o[M]=!1)}q[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),r.setClear(0),X(i.DEPTH_TEST),n.setFunc(Go),A(!1),W(uc),X(i.CULL_FACE),T(pi);let Q={[fs]:i.FUNC_ADD,[Cu]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};Q[Iu]=i.MIN,Q[Lu]=i.MAX;let it={[Du]:i.ZERO,[Nu]:i.ONE,[Uu]:i.SRC_COLOR,[Ou]:i.SRC_ALPHA,[Hu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[zu]:i.DST_ALPHA,[Fu]:i.ONE_MINUS_SRC_COLOR,[Bu]:i.ONE_MINUS_SRC_ALPHA,[Vu]:i.ONE_MINUS_DST_COLOR,[ku]:i.ONE_MINUS_DST_ALPHA,[Wu]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[ju]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function T(M,I,Y,O,K,at,tt,st,$,lt){if(M!==pi){if(d===!1&&(X(i.BLEND),d=!0),M===Ru)K=K||I,at=at||Y,tt=tt||O,I===g&&K===m||(i.blendEquationSeparate(Q[I],Q[K]),g=I,m=K),Y===p&&O===v&&at===_&&tt===x||(i.blendFuncSeparate(it[Y],it[O],it[at],it[tt]),p=Y,v=O,_=at,x=tt),st.equals(b)!==!1&&$===y||(i.blendColor(st.r,st.g,st.b,$),b.copy(st),y=$),f=M,S=!1;else if(M!==f||lt!==S){if(g===fs&&m===fs||(i.blendEquation(i.FUNC_ADD),g=fs,m=fs),lt)switch(M){case _a:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFunc(i.ONE,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",M)}else switch(M){case _a:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pc:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",M)}p=null,v=null,_=null,x=null,b.set(0,0,0),y=0,f=M,S=lt}}else d===!0&&(L(i.BLEND),d=!1)}function A(M){C!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),C=M)}function W(M){M!==wu?(X(i.CULL_FACE),M!==N&&(M===uc?i.cullFace(i.BACK):M===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):L(i.CULL_FACE),N=M}function z(M,I,Y){M?(X(i.POLYGON_OFFSET_FILL),G===I&&D===Y||(G=I,D=Y,n.getReversed()&&(I=-I),i.polygonOffset(I,Y))):L(i.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:r},enable:X,disable:L,bindFramebuffer:function(M,I){return l[M]!==I&&(i.bindFramebuffer(M,I),l[M]=I,M===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=I),M===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(M,I){let Y=h,O=!1;if(M){Y=c.get(I),Y===void 0&&(Y=[],c.set(I,Y));let K=M.textures;if(Y.length!==K.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let at=0,tt=K.length;at<tt;at++)Y[at]=i.COLOR_ATTACHMENT0+at;Y.length=K.length,O=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,O=!0);O&&i.drawBuffers(Y)},useProgram:function(M){return u!==M&&(i.useProgram(M),u=M,!0)},setBlending:T,setMaterial:function(M,I){M.side===pe?L(i.CULL_FACE):X(i.CULL_FACE);let Y=M.side===pn;I&&(Y=!Y),A(Y),M.blending===_a&&M.transparent===!1?T(pi):T(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),n.setFunc(M.depthFunc),n.setTest(M.depthTest),n.setMask(M.depthWrite),e.setMask(M.colorWrite);let O=M.stencilWrite;r.setTest(O),O&&(r.setMask(M.stencilWriteMask),r.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),r.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),z(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):L(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:A,setCullFace:W,setLineWidth:function(M){M!==w&&(P&&i.lineWidth(M),w=M)},setPolygonOffset:z,setScissorTest:function(M){M?X(i.SCISSOR_TEST):L(i.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=i.TEXTURE0+R-1),H!==M&&(i.activeTexture(M),H=M)},bindTexture:function(M,I,Y){Y===void 0&&(Y=H===null?i.TEXTURE0+R-1:H);let O=E[Y];O===void 0&&(O={type:void 0,texture:void 0},E[Y]=O),O.type===M&&O.texture===I||(H!==Y&&(i.activeTexture(Y),H=Y),i.bindTexture(M,I||q[M]),O.type=M,O.texture=I)},unbindTexture:function(){let M=E[H];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(M){jt("WebGLState:",M)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(M){jt("WebGLState:",M)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(M){jt("WebGLState:",M)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(M){jt("WebGLState:",M)}},updateUBOMapping:function(M,I){let Y=a.get(I);Y===void 0&&(Y=new WeakMap,a.set(I,Y));let O=Y.get(M);O===void 0&&(O=i.getUniformBlockIndex(I,M.name),Y.set(M,O))},uniformBlockBinding:function(M,I){let Y=a.get(I).get(M);s.get(I)!==Y&&(i.uniformBlockBinding(I,Y,M.__bindingPointIndex),s.set(I,Y))},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(M){jt("WebGLState:",M)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(M){jt("WebGLState:",M)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(M){jt("WebGLState:",M)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(M){jt("WebGLState:",M)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(M){jt("WebGLState:",M)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(M){jt("WebGLState:",M)}},scissor:function(M){nt.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),nt.copy(M))},viewport:function(M){V.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),V.copy(M))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},H=null,E={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,g=null,p=null,v=null,m=null,_=null,x=null,b=new Zt(0,0,0),y=0,S=!1,C=null,N=null,w=null,G=null,D=null,nt.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),e.reset(),n.reset(),r.reset()}}}function zf(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,A){return f?new OffscreenCanvas(T,A):qs("canvas")}function p(T,A,W){let z=1,M=it(T);if((M.width>W||M.height>W)&&(z=W/Math.max(M.width,M.height)),z<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let I=Math.floor(z*M.width),Y=Math.floor(z*M.height);u===void 0&&(u=g(I,Y));let O=A?g(I,Y):u;return O.width=I,O.height=Y,O.getContext("2d").drawImage(T,0,0,I,Y),qt("WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+I+"x"+Y+")."),O}return"data"in T&&qt("WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),T}return T}function v(T){return T.generateMipmaps}function m(T){i.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(T,A,W,z,M=!1){if(T!==null){if(i[T]!==void 0)return i[T];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let I=A;if(A===i.RED&&(W===i.FLOAT&&(I=i.R32F),W===i.HALF_FLOAT&&(I=i.R16F),W===i.UNSIGNED_BYTE&&(I=i.R8)),A===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(I=i.R8UI),W===i.UNSIGNED_SHORT&&(I=i.R16UI),W===i.UNSIGNED_INT&&(I=i.R32UI),W===i.BYTE&&(I=i.R8I),W===i.SHORT&&(I=i.R16I),W===i.INT&&(I=i.R32I)),A===i.RG&&(W===i.FLOAT&&(I=i.RG32F),W===i.HALF_FLOAT&&(I=i.RG16F),W===i.UNSIGNED_BYTE&&(I=i.RG8)),A===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(I=i.RG8UI),W===i.UNSIGNED_SHORT&&(I=i.RG16UI),W===i.UNSIGNED_INT&&(I=i.RG32UI),W===i.BYTE&&(I=i.RG8I),W===i.SHORT&&(I=i.RG16I),W===i.INT&&(I=i.RG32I)),A===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(I=i.RGB8UI),W===i.UNSIGNED_SHORT&&(I=i.RGB16UI),W===i.UNSIGNED_INT&&(I=i.RGB32UI),W===i.BYTE&&(I=i.RGB8I),W===i.SHORT&&(I=i.RGB16I),W===i.INT&&(I=i.RGB32I)),A===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),W===i.UNSIGNED_INT&&(I=i.RGBA32UI),W===i.BYTE&&(I=i.RGBA8I),W===i.SHORT&&(I=i.RGBA16I),W===i.INT&&(I=i.RGBA32I)),A===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(I=i.R11F_G11F_B10F)),A===i.RGBA){let Y=M?js:fe.getTransfer(z);W===i.FLOAT&&(I=i.RGBA32F),W===i.HALF_FLOAT&&(I=i.RGBA16F),W===i.UNSIGNED_BYTE&&(I=Y===Se?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return I!==i.R16F&&I!==i.R32F&&I!==i.RG16F&&I!==i.RG32F&&I!==i.RGBA16F&&I!==i.RGBA32F||t.get("EXT_color_buffer_float"),I}function b(T,A){let W;return T?A===null||A===Di||A===_s?W=i.DEPTH24_STENCIL8:A===Gn?W=i.DEPTH32F_STENCIL8:A===gs&&(W=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Di||A===_s?W=i.DEPTH_COMPONENT24:A===Gn?W=i.DEPTH_COMPONENT32F:A===gs&&(W=i.DEPTH_COMPONENT16),W}function y(T,A){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==un&&T.minFilter!==Qe?Math.log2(Math.max(A.width,A.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?A.mipmaps.length:1}function S(T){let A=T.target;A.removeEventListener("dispose",S),(function(W){let z=n.get(W);if(z.__webglInit===void 0)return;let M=W.source,I=d.get(M);if(I){let Y=I[z.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&N(W),Object.keys(I).length===0&&d.delete(M)}n.remove(W)})(A),A.isVideoTexture&&h.delete(A)}function C(T){let A=T.target;A.removeEventListener("dispose",C),(function(W){let z=n.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),n.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(z.__webglFramebuffer[I]))for(let Y=0;Y<z.__webglFramebuffer[I].length;Y++)i.deleteFramebuffer(z.__webglFramebuffer[I][Y]);else i.deleteFramebuffer(z.__webglFramebuffer[I]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[I])}else{if(Array.isArray(z.__webglFramebuffer))for(let I=0;I<z.__webglFramebuffer.length;I++)i.deleteFramebuffer(z.__webglFramebuffer[I]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let I=0;I<z.__webglColorRenderbuffer.length;I++)z.__webglColorRenderbuffer[I]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[I]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let M=W.textures;for(let I=0,Y=M.length;I<Y;I++){let O=n.get(M[I]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),a.memory.textures--),n.remove(M[I])}n.remove(W)})(A)}function N(T){let A=n.get(T);i.deleteTexture(A.__webglTexture);let W=T.source;delete d.get(W)[A.__cacheKey],a.memory.textures--}let w=0;function G(T,A){let W=n.get(T);if(T.isVideoTexture&&(function(z){let M=a.render.frame;h.get(z)!==M&&(h.set(z,M),z.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&W.__version!==T.version){let z=T.image;if(z===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void E(W,T,A);qt("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+A)}let D={[an]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},R={[un]:i.NEAREST,[Ku]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[Wo]:i.LINEAR_MIPMAP_NEAREST,[Mr]:i.LINEAR_MIPMAP_LINEAR},P={[nd]:i.NEVER,[od]:i.ALWAYS,[id]:i.LESS,[tl]:i.LEQUAL,[rd]:i.EQUAL,[el]:i.GEQUAL,[sd]:i.GREATER,[ad]:i.NOTEQUAL};function B(T,A){if(A.type!==Gn||t.has("OES_texture_float_linear")!==!1||A.magFilter!==Qe&&A.magFilter!==Wo&&A.magFilter!==xa&&A.magFilter!==Mr&&A.minFilter!==Qe&&A.minFilter!==Wo&&A.minFilter!==xa&&A.minFilter!==Mr||qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,D[A.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,D[A.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,D[A.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,R[A.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,R[A.minFilter]),A.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,P[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===un||A.minFilter!==xa&&A.minFilter!==Mr||A.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function J(T,A){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,A.addEventListener("dispose",S));let z=A.source,M=d.get(z);M===void 0&&(M={},d.set(z,M));let I=(function(Y){let O=[];return O.push(Y.wrapS),O.push(Y.wrapT),O.push(Y.wrapR||0),O.push(Y.magFilter),O.push(Y.minFilter),O.push(Y.anisotropy),O.push(Y.internalFormat),O.push(Y.format),O.push(Y.type),O.push(Y.generateMipmaps),O.push(Y.premultiplyAlpha),O.push(Y.flipY),O.push(Y.unpackAlignment),O.push(Y.colorSpace),O.join()})(A);if(I!==T.__cacheKey){M[I]===void 0&&(M[I]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),M[I].usedTimes++;let Y=M[T.__cacheKey];Y!==void 0&&(M[T.__cacheKey].usedTimes--,Y.usedTimes===0&&N(A)),T.__cacheKey=I,T.__webglTexture=M[I].texture}return W}function H(T,A,W){return Math.floor(Math.floor(T/W)/A)}function E(T,A,W){let z=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(z=i.TEXTURE_3D);let M=J(T,A),I=A.source;e.bindTexture(z,T.__webglTexture,i.TEXTURE0+W);let Y=n.get(I);if(I.version!==Y.__version||M===!0){e.activeTexture(i.TEXTURE0+W);let O=fe.getPrimaries(fe.workingColorSpace),K=A.colorSpace===Ni?null:fe.getPrimaries(A.colorSpace),at=A.colorSpace===Ni||O===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let tt=p(A.image,!1,r.maxTextureSize);tt=Q(A,tt);let st=s.convert(A.format,A.colorSpace),$=s.convert(A.type),lt,ht=x(A.internalFormat,st,$,A.colorSpace,A.isVideoTexture);B(z,A);let gt=A.mipmaps,St=A.isVideoTexture!==!0,vt=Y.__version===void 0||M===!0,ut=I.dataReady,yt=y(A,tt);if(A.isDepthTexture)ht=b(A.format===br,A.type),vt&&(St?e.texStorage2D(i.TEXTURE_2D,1,ht,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,ht,tt.width,tt.height,0,st,$,null));else if(A.isDataTexture)if(gt.length>0){St&&vt&&e.texStorage2D(i.TEXTURE_2D,yt,ht,gt[0].width,gt[0].height);for(let ft=0,_t=gt.length;ft<_t;ft++)lt=gt[ft],St?ut&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,lt.width,lt.height,st,$,lt.data):e.texImage2D(i.TEXTURE_2D,ft,ht,lt.width,lt.height,0,st,$,lt.data);A.generateMipmaps=!1}else St?(vt&&e.texStorage2D(i.TEXTURE_2D,yt,ht,tt.width,tt.height),ut&&(function(ft,_t,Rt,Gt){let Tt=ft.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,Rt,Gt,_t.data);else{Tt.sort((oe,Dt)=>oe.start-Dt.start);let Vt=0;for(let oe=1;oe<Tt.length;oe++){let Dt=Tt[Vt],Wt=Tt[oe],ve=Dt.start+Dt.count,et=H(Wt.start,_t.width,4),Ve=H(Dt.start,_t.width,4);Wt.start<=ve+1&&et===Ve&&H(Wt.start+Wt.count-1,_t.width,4)===et?Dt.count=Math.max(Dt.count,Wt.start+Wt.count-Dt.start):(++Vt,Tt[Vt]=Wt)}Tt.length=Vt+1;let zt=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),de=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_t.width);for(let oe=0,Dt=Tt.length;oe<Dt;oe++){let Wt=Tt[oe],ve=Math.floor(Wt.start/4),et=Math.ceil(Wt.count/4),Ve=ve%_t.width,Wn=Math.floor(ve/_t.width),Te=et;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,Wn),e.texSubImage2D(i.TEXTURE_2D,0,Ve,Wn,Te,1,Rt,Gt,_t.data)}ft.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,zt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,de)}})(A,tt,st,$)):e.texImage2D(i.TEXTURE_2D,0,ht,tt.width,tt.height,0,st,$,tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){St&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,ht,gt[0].width,gt[0].height,tt.depth);for(let ft=0,_t=gt.length;ft<_t;ft++)if(lt=gt[ft],A.format!==ei)if(st!==null)if(St){if(ut)if(A.layerUpdates.size>0){let Rt=vh(lt.width,lt.height,A.format,A.type);for(let Gt of A.layerUpdates){let Tt=lt.data.subarray(Gt*Rt/lt.data.BYTES_PER_ELEMENT,(Gt+1)*Rt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Gt,lt.width,lt.height,1,st,Tt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,lt.width,lt.height,tt.depth,st,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,ht,lt.width,lt.height,tt.depth,0,lt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,lt.width,lt.height,tt.depth,st,$,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,ht,lt.width,lt.height,tt.depth,0,st,$,lt.data)}else{St&&vt&&e.texStorage2D(i.TEXTURE_2D,yt,ht,gt[0].width,gt[0].height);for(let ft=0,_t=gt.length;ft<_t;ft++)lt=gt[ft],A.format!==ei?st!==null?St?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,lt.width,lt.height,st,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,ht,lt.width,lt.height,0,lt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?ut&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,lt.width,lt.height,st,$,lt.data):e.texImage2D(i.TEXTURE_2D,ft,ht,lt.width,lt.height,0,st,$,lt.data)}else if(A.isDataArrayTexture)if(St){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,ht,tt.width,tt.height,tt.depth),ut)if(A.layerUpdates.size>0){let ft=vh(tt.width,tt.height,A.format,A.type);for(let _t of A.layerUpdates){let Rt=tt.data.subarray(_t*ft/tt.data.BYTES_PER_ELEMENT,(_t+1)*ft/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,tt.width,tt.height,1,st,$,Rt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,st,$,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,tt.width,tt.height,tt.depth,0,st,$,tt.data);else if(A.isData3DTexture)St?(vt&&e.texStorage3D(i.TEXTURE_3D,yt,ht,tt.width,tt.height,tt.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,st,$,tt.data)):e.texImage3D(i.TEXTURE_3D,0,ht,tt.width,tt.height,tt.depth,0,st,$,tt.data);else if(A.isFramebufferTexture){if(vt)if(St)e.texStorage2D(i.TEXTURE_2D,yt,ht,tt.width,tt.height);else{let ft=tt.width,_t=tt.height;for(let Rt=0;Rt<yt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,ht,ft,_t,0,st,$,null),ft>>=1,_t>>=1}}else if(gt.length>0){if(St&&vt){let ft=it(gt[0]);e.texStorage2D(i.TEXTURE_2D,yt,ht,ft.width,ft.height)}for(let ft=0,_t=gt.length;ft<_t;ft++)lt=gt[ft],St?ut&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,st,$,lt):e.texImage2D(i.TEXTURE_2D,ft,ht,st,$,lt);A.generateMipmaps=!1}else if(St){if(vt){let ft=it(tt);e.texStorage2D(i.TEXTURE_2D,yt,ht,ft.width,ft.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,$,tt)}else e.texImage2D(i.TEXTURE_2D,0,ht,st,$,tt);v(A)&&m(z),Y.__version=I.version,A.onUpdate&&A.onUpdate(A)}T.__version=A.version}function j(T,A,W,z,M,I){let Y=s.convert(W.format,W.colorSpace),O=s.convert(W.type),K=x(W.internalFormat,Y,O,W.colorSpace),at=n.get(A),tt=n.get(W);if(tt.__renderTarget=A,!at.__hasExternalTextures){let st=Math.max(1,A.width>>I),$=Math.max(1,A.height>>I);M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?e.texImage3D(M,I,K,st,$,A.depth,0,Y,O,null):e.texImage2D(M,I,K,st,$,0,Y,O,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),L(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,M,tt.__webglTexture,0,X(A)):(M===i.TEXTURE_2D||M>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,M,tt.__webglTexture,I),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(T,A,W){if(i.bindRenderbuffer(i.RENDERBUFFER,T),A.depthBuffer){let z=A.depthTexture,M=z&&z.isDepthTexture?z.type:null,I=b(A.stencilBuffer,M),Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;L(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X(A),I,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,X(A),I,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,I,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,T)}else{let z=A.textures;for(let M=0;M<z.length;M++){let I=z[M],Y=s.convert(I.format,I.colorSpace),O=s.convert(I.type),K=x(I.internalFormat,Y,O,I.colorSpace);L(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X(A),K,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,X(A),K,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,K,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(T,A,W){let z=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!A.depthTexture||!A.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let M=n.get(A.depthTexture);if(M.__renderTarget=A,M.__webglTexture&&A.depthTexture.image.width===A.width&&A.depthTexture.image.height===A.height||(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),z){if(M.__webglInit===void 0&&(M.__webglInit=!0,A.depthTexture.addEventListener("dispose",S)),M.__webglTexture===void 0){M.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture),B(i.TEXTURE_CUBE_MAP,A.depthTexture);let at=s.convert(A.depthTexture.format),tt=s.convert(A.depthTexture.type),st;A.depthTexture.format===nr?st=i.DEPTH_COMPONENT24:A.depthTexture.format===br&&(st=i.DEPTH24_STENCIL8);for(let $=0;$<6;$++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,st,A.width,A.height,0,at,tt,null)}}else G(A.depthTexture,0);let I=M.__webglTexture,Y=X(A),O=z?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,K=A.depthTexture.format===br?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===nr)L(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,O,I,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,K,O,I,0);else{if(A.depthTexture.format!==br)throw new Error("Unknown depthTexture format");L(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,O,I,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,K,O,I,0)}}function V(T){let A=n.get(T),W=T.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==T.depthTexture){let z=T.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),z){let M=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,z.removeEventListener("dispose",M)};z.addEventListener("dispose",M),A.__depthDisposeCallback=M}A.__boundDepthTexture=z}if(T.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let z=0;z<6;z++)nt(A.__webglFramebuffer[z],T,z);else{let z=T.texture.mipmaps;z&&z.length>0?nt(A.__webglFramebuffer[0],T,0):nt(A.__webglFramebuffer,T,0)}else if(W){A.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[z]),A.__webglDepthbuffer[z]===void 0)A.__webglDepthbuffer[z]=i.createRenderbuffer(),ot(A.__webglDepthbuffer[z],T,!1);else{let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=A.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,I)}}else{let z=T.texture.mipmaps;if(z&&z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ot(A.__webglDepthbuffer,T,!1);else{let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,I)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}let Z=[],q=[];function X(T){return Math.min(r.maxSamples,T.samples)}function L(T){let A=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Q(T,A){let W=T.colorSpace,z=T.format,M=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==mr&&W!==Ni&&(fe.getTransfer(W)===Se?z===ei&&M===Nn||qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",W)),A}function it(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=w;return T>=r.maxTextures&&qt("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),w+=1,T},this.resetTextureUnits=function(){w=0},this.setTexture2D=G,this.setTexture2DArray=function(T,A){let W=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version?E(W,T,A):(T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null),e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+A))},this.setTexture3D=function(T,A){let W=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version?E(W,T,A):e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+A)},this.setTextureCube=function(T,A){let W=n.get(T);T.isCubeDepthTexture!==!0&&T.version>0&&W.__version!==T.version?(function(z,M,I){if(M.image.length!==6)return;let Y=J(z,M),O=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+I);let K=n.get(O);if(O.version!==K.__version||Y===!0){e.activeTexture(i.TEXTURE0+I);let at=fe.getPrimaries(fe.workingColorSpace),tt=M.colorSpace===Ni?null:fe.getPrimaries(M.colorSpace),st=M.colorSpace===Ni||at===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let $=M.isCompressedTexture||M.image[0].isCompressedTexture,lt=M.image[0]&&M.image[0].isDataTexture,ht=[];for(let Tt=0;Tt<6;Tt++)ht[Tt]=$||lt?lt?M.image[Tt].image:M.image[Tt]:p(M.image[Tt],!0,r.maxCubemapSize),ht[Tt]=Q(M,ht[Tt]);let gt=ht[0],St=s.convert(M.format,M.colorSpace),vt=s.convert(M.type),ut=x(M.internalFormat,St,vt,M.colorSpace),yt=M.isVideoTexture!==!0,ft=K.__version===void 0||Y===!0,_t=O.dataReady,Rt,Gt=y(M,gt);if(B(i.TEXTURE_CUBE_MAP,M),$){yt&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ut,gt.width,gt.height);for(let Tt=0;Tt<6;Tt++){Rt=ht[Tt].mipmaps;for(let Vt=0;Vt<Rt.length;Vt++){let zt=Rt[Vt];M.format!==ei?St!==null?yt?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Vt,0,0,zt.width,zt.height,St,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Vt,ut,zt.width,zt.height,0,zt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Vt,0,0,zt.width,zt.height,St,vt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Vt,ut,zt.width,zt.height,0,St,vt,zt.data)}}}else{if(Rt=M.mipmaps,yt&&ft){Rt.length>0&&Gt++;let Tt=it(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ut,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(lt){yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ht[Tt].width,ht[Tt].height,St,vt,ht[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ut,ht[Tt].width,ht[Tt].height,0,St,vt,ht[Tt].data);for(let Vt=0;Vt<Rt.length;Vt++){let zt=Rt[Vt].image[Tt].image;yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Vt+1,0,0,zt.width,zt.height,St,vt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Vt+1,ut,zt.width,zt.height,0,St,vt,zt.data)}}else{yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,St,vt,ht[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ut,St,vt,ht[Tt]);for(let Vt=0;Vt<Rt.length;Vt++){let zt=Rt[Vt];yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Vt+1,0,0,St,vt,zt.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Vt+1,ut,St,vt,zt.image[Tt])}}}v(M)&&m(i.TEXTURE_CUBE_MAP),K.__version=O.version,M.onUpdate&&M.onUpdate(M)}z.__version=M.version})(W,T,A):e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+A)},this.rebindTextures=function(T,A,W){let z=n.get(T);A!==void 0&&j(z.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&V(T)},this.setupRenderTarget=function(T){let A=T.texture,W=n.get(T),z=n.get(A);T.addEventListener("dispose",C);let M=T.textures,I=T.isWebGLCubeRenderTarget===!0,Y=M.length>1;if(Y||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=A.version,a.memory.textures++),I){W.__webglFramebuffer=[];for(let O=0;O<6;O++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[O]=[];for(let K=0;K<A.mipmaps.length;K++)W.__webglFramebuffer[O][K]=i.createFramebuffer()}else W.__webglFramebuffer[O]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let O=0;O<A.mipmaps.length;O++)W.__webglFramebuffer[O]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Y)for(let O=0,K=M.length;O<K;O++){let at=n.get(M[O]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&L(T)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let O=0;O<M.length;O++){let K=M[O];W.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[O]);let at=s.convert(K.format,K.colorSpace),tt=s.convert(K.type),st=x(K.internalFormat,at,tt,K.colorSpace,T.isXRRenderTarget===!0),$=X(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,st,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,W.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(W.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(I){e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),B(i.TEXTURE_CUBE_MAP,A);for(let O=0;O<6;O++)if(A.mipmaps&&A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)j(W.__webglFramebuffer[O][K],T,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,K);else j(W.__webglFramebuffer[O],T,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);v(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Y){for(let O=0,K=M.length;O<K;O++){let at=M[O],tt=n.get(at),st=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(st=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,tt.__webglTexture),B(st,at),j(W.__webglFramebuffer,T,at,i.COLOR_ATTACHMENT0+O,st,0),v(at)&&m(st)}e.unbindTexture()}else{let O=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(O=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,z.__webglTexture),B(O,A),A.mipmaps&&A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)j(W.__webglFramebuffer[K],T,A,i.COLOR_ATTACHMENT0,O,K);else j(W.__webglFramebuffer,T,A,i.COLOR_ATTACHMENT0,O,0);v(A)&&m(O),e.unbindTexture()}T.depthBuffer&&V(T)},this.updateRenderTargetMipmap=function(T){let A=T.textures;for(let W=0,z=A.length;W<z;W++){let M=A[W];if(v(M)){let I=_(T),Y=n.get(M).__webglTexture;e.bindTexture(I,Y),m(I),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(L(T)===!1){let A=T.textures,W=T.width,z=T.height,M=i.COLOR_BUFFER_BIT,I=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(T),O=A.length>1;if(O)for(let at=0;at<A.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer);let K=T.texture.mipmaps;K&&K.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let at=0;at<A.length;at++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(M|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(M|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[at]);let tt=n.get(A[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,W,z,0,0,W,z,M,i.NEAREST),l===!0&&(Z.length=0,q.length=0,Z.push(i.COLOR_ATTACHMENT0+at),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Z.push(I),q.push(I),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let at=0;at<A.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Y.__webglColorRenderbuffer[at]);let tt=n.get(A[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let A=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}},this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=j,this.useMultisampledRTT=L,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function kf(i,t){return{convert:function(e,n=Ni){let r,s=fe.getTransfer(n);if(e===Nn)return i.UNSIGNED_BYTE;if(e===jo)return i.UNSIGNED_SHORT_4_4_4_4;if(e===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(e===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(e===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(e===Cc)return i.BYTE;if(e===Pc)return i.SHORT;if(e===gs)return i.UNSIGNED_SHORT;if(e===Xo)return i.INT;if(e===Di)return i.UNSIGNED_INT;if(e===Gn)return i.FLOAT;if(e===fi)return i.HALF_FLOAT;if(e===$u)return i.ALPHA;if(e===Qu)return i.RGB;if(e===ei)return i.RGBA;if(e===nr)return i.DEPTH_COMPONENT;if(e===br)return i.DEPTH_STENCIL;if(e===Yo)return i.RED;if(e===Zo)return i.RED_INTEGER;if(e===vs)return i.RG;if(e===Dc)return i.RG_INTEGER;if(e===Nc)return i.RGBA_INTEGER;if(e===Jo||e===Ko||e===$o||e===Qo)if(s===Se){if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(e===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=t.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(e===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===Uc||e===Fc||e===Oc||e===Bc){if(r=t.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(e===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===zc||e===kc||e===Gc||e===Vc||e===Hc||e===Wc||e===Xc){if(r=t.get("WEBGL_compressed_texture_etc"),r===null)return null;if(e===zc||e===kc)return s===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(e===Gc)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(e===Vc)return r.COMPRESSED_R11_EAC;if(e===Hc)return r.COMPRESSED_SIGNED_R11_EAC;if(e===Wc)return r.COMPRESSED_RG11_EAC;if(e===Xc)return r.COMPRESSED_SIGNED_RG11_EAC}if(e===jc||e===qc||e===Yc||e===Zc||e===Jc||e===Kc||e===$c||e===Qc||e===th||e===eh||e===nh||e===ih||e===rh||e===sh){if(r=t.get("WEBGL_compressed_texture_astc"),r===null)return null;if(e===jc)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===qc)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Yc)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Zc)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Jc)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Kc)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===$c)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Qc)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===th)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===eh)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===nh)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===ih)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===rh)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===sh)return s===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===ah||e===oh||e===lh){if(r=t.get("EXT_texture_compression_bptc"),r===null)return null;if(e===ah)return s===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===ch||e===hh||e===uh||e===dh){if(r=t.get("EXT_texture_compression_rgtc"),r===null)return null;if(e===ch)return r.COMPRESSED_RED_RGTC1_EXT;if(e===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===_s?i.UNSIGNED_INT_24_8:i[e]!==void 0?i[e]:null}}}var Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ea(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends hi{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,p=typeof XRWebGLBinding<"u",v=new Lh,m={},_=e.getContextAttributes(),x=null,b=null,y=[],S=[],C=new bt,N=null,w=new sn;w.viewport=new Ie;let G=new sn;G.viewport=new Ie;let D=[w,G],R=new zo,P=null,B=null;function J(q){let X=S.indexOf(q.inputSource);if(X===-1)return;let L=y[X];L!==void 0&&(L.update(q.inputSource,q.frame,c||a),L.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",E);for(let q=0;q<y.length;q++){let X=S[q];X!==null&&(S[q]=null,y[q].disconnect(X))}P=null,B=null,v.reset();for(let q in m)delete m[q];t.setRenderTarget(x),f=null,d=null,u=null,r=null,b=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}function E(q){for(let X=0;X<q.removed.length;X++){let L=q.removed[X],Q=S.indexOf(L);Q>=0&&(S[Q]=null,y[Q].disconnect(L))}for(let X=0;X<q.added.length;X++){let L=q.added[X],Q=S.indexOf(L);if(Q===-1){for(let T=0;T<y.length;T++){if(T>=S.length){S.push(L),Q=T;break}if(S[T]===null){S[T]=L,Q=T;break}}if(Q===-1)break}let it=y[Q];it&&it.connect(L)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let X=y[q];return X===void 0&&(X=new is,y[q]=X),X.getTargetRaySpace()},this.getControllerGrip=function(q){let X=y[q];return X===void 0&&(X=new is,y[q]=X),X.getGripSpace()},this.getHand=function(q){let X=y[q];return X===void 0&&(X=new is,y[q]=X),X.getHandSpace()},this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(x=t.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",H),r.addEventListener("inputsourceschange",E),_.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(C),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,L=null,Q=null;_.depth&&(Q=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=_.stencil?br:nr,L=_.stencil?_s:Di);let it={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(it),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Cn(d.textureWidth,d.textureHeight,{format:ei,type:Nn,depthTexture:new Yi(d.textureWidth,d.textureHeight,L,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let X={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,X),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Cn(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Z.setContext(r),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let j=new F,ot=new F;function nt(q,X){X===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(X.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let X=q.near,L=q.far;v.texture!==null&&(v.depthNear>0&&(X=v.depthNear),v.depthFar>0&&(L=v.depthFar)),R.near=G.near=w.near=X,R.far=G.far=w.far=L,P===R.near&&B===R.far||(r.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,B=R.far),R.layers.mask=6|q.layers.mask,w.layers.mask=-5&R.layers.mask,G.layers.mask=-3&R.layers.mask;let Q=q.parent,it=R.cameras;nt(R,Q);for(let T=0;T<it.length;T++)nt(it[T],Q);it.length===2?(function(T,A,W){j.setFromMatrixPosition(A.matrixWorld),ot.setFromMatrixPosition(W.matrixWorld);let z=j.distanceTo(ot),M=A.projectionMatrix.elements,I=W.projectionMatrix.elements,Y=M[14]/(M[10]-1),O=M[14]/(M[10]+1),K=(M[9]+1)/M[5],at=(M[9]-1)/M[5],tt=(M[8]-1)/M[0],st=(I[8]+1)/I[0],$=Y*tt,lt=Y*st,ht=z/(-tt+st),gt=ht*-tt;if(A.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(gt),T.translateZ(ht),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),M[10]===-1)T.projectionMatrix.copy(A.projectionMatrix),T.projectionMatrixInverse.copy(A.projectionMatrixInverse);else{let St=Y+ht,vt=O+ht,ut=$-gt,yt=lt+(z-gt),ft=K*O/vt*St,_t=at*O/vt*St;T.projectionMatrix.makePerspective(ut,yt,ft,_t,St,vt),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}})(R,w,G):R.projectionMatrix.copy(w.projectionMatrix),(function(T,A,W){W===null?T.matrix.copy(A.matrixWorld):(T.matrix.copy(W.matrixWorld),T.matrix.invert(),T.matrix.multiply(A.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(A.projectionMatrix),T.projectionMatrixInverse.copy(A.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*ts*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(q,R,Q)},this.getCamera=function(){return R},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)},this.getCameraTexture=function(q){return m[q]};let V=null,Z=new kd;Z.setAnimationLoop(function(q,X){if(h=X.getViewerPose(c||a),g=X,h!==null){let L=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Q=!1;L.length!==R.cameras.length&&(R.cameras.length=0,Q=!0);for(let T=0;T<L.length;T++){let A=L[T],W=null;if(f!==null)W=f.getViewport(A);else{let M=u.getViewSubImage(d,A);W=M.viewport,T===0&&(t.setRenderTargetTextures(b,M.colorTexture,M.depthStencilTexture),t.setRenderTarget(b))}let z=D[T];z===void 0&&(z=new sn,z.layers.enable(T),z.viewport=new Ie,D[T]=z),z.matrix.fromArray(A.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(A.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(W.x,W.y,W.width,W.height),T===0&&(R.matrix.copy(z.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Q===!0&&R.cameras.push(z)}let it=r.enabledFeatures;if(it&&it.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&p){u=n.getBinding();let T=u.getDepthInformation(L[0]);T&&T.isValid&&T.texture&&v.init(T,r.renderState)}if(it&&it.includes("camera-access")&&p){t.state.unbindTexture(),u=n.getBinding();for(let T=0;T<L.length;T++){let A=L[T].camera;if(A){let W=m[A];W||(W=new ea,m[A]=W);let z=u.getCameraImage(A);W.sourceTexture=z}}}}for(let L=0;L<y.length;L++){let Q=S[L],it=y[L];Q!==null&&it!==void 0&&it.update(Q,X,c||a)}V&&V(q,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}),this.setAnimationLoop=function(q){V=q},this.dispose=function(){}}},Ar=new Mn,Gf=new re;function Vf(i,t){function e(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,e(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,e(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,e(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===pn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,e(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===pn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,e(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,e(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,Ar.copy(l),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),r.envMapRotation.value.setFromMatrix4(Gf.makeRotationFromEuler(Ar)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,gh(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial?n(r,s):s.isMeshLambertMaterial?(n(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===pn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Hf(i,t,e,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,f,g){let p=u.value,v=d+"_"+f;if(g[v]===void 0)return g[v]=typeof p=="number"||typeof p=="boolean"?p:p.clone(),!0;{let m=g[v];if(typeof p=="number"||typeof p=="boolean"){if(m!==p)return g[v]=p,!0}else if(m.equals(p)===!1)return m.copy(p),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):qt("WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=a.indexOf(d.__bindingPointIndex);a.splice(f,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let f=d.program;n.uniformBlockBinding(u,f)},update:function(u,d){let f=r[u.id];f===void 0&&((function(v){let m=v.uniforms,_=0,x=16;for(let y=0,S=m.length;y<S;y++){let C=Array.isArray(m[y])?m[y]:[m[y]];for(let N=0,w=C.length;N<w;N++){let G=C[N],D=Array.isArray(G.value)?G.value:[G.value];for(let R=0,P=D.length;R<P;R++){let B=c(D[R]),J=_%x,H=J%B.boundary,E=J+H;_+=H,E!==0&&x-E<B.storage&&(_+=x-E),G.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=B.storage}}}let b=_%x;b>0&&(_+=x-b),v.__size=_,v.__cache={}})(u),f=(function(v){let m=(function(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return jt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=m;let _=i.createBuffer(),x=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,m,_),_})(u),r[u.id]=f,u.addEventListener("dispose",h));let g=d.program;n.updateUBOMapping(u,g);let p=t.render.frame;s[u.id]!==p&&((function(v){let m=r[v.id],_=v.uniforms,x=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let b=0,y=_.length;b<y;b++){let S=Array.isArray(_[b])?_[b]:[_[b]];for(let C=0,N=S.length;C<N;C++){let w=S[C];if(l(w,b,C,x)===!0){let G=w.__offset,D=Array.isArray(w.value)?w.value:[w.value],R=0;for(let P=0;P<D.length;P++){let B=D[P],J=c(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,G+R,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,R),R+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=p)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var Wf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null,al=class{constructor(t={}){let{canvas:e=ld(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Nn}=t,g;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let p=f,v=new Set([Nc,Dc,Zo]),m=new Set([Nn,Di,gs,_s,jo,qo]),_=new Uint32Array(4),x=new Int32Array(4),b=null,y=null,S=[],C=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,G=!1;this._outputColorSpace=Oe;let D=0,R=0,P=null,B=-1,J=null,H=new Ie,E=new Ie,j=null,ot=new Zt(0),nt=0,V=e.width,Z=e.height,q=1,X=null,L=null,Q=new Ie(0,0,V,Z),it=new Ie(0,0,V,Z),T=!1,A=new qi,W=!1,z=!1,M=new re,I=new F,Y=new Ie,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function at(){return P===null?q:1}let tt,st,$,lt,ht,gt,St,vt,ut,yt,ft,_t,Rt,Gt,Tt,Vt,zt,Ee,de,oe,Dt,Wt,ve,et=n;function Ve(k,dt){return e.getContext(k,dt)}try{let k={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",Xn,!1),e.addEventListener("webglcontextrestored",ar,!1),e.addEventListener("webglcontextcreationerror",Tn,!1),et===null){let dt="webgl2";if(et=Ve(dt,k),et===null)throw Ve(dt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw jt("WebGLRenderer: "+k.message),k}function Wn(){tt=new g0(et),tt.init(),Dt=new kf(et,tt),st=new d0(et,tt,t,Dt),$=new Bf(et,tt),st.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),lt=new y0(et),ht=new Af,gt=new zf(et,tt,$,ht,st,Dt,lt),St=new m0(w),vt=new o0(et),Wt=new h0(et,vt),ut=new _0(et,vt,lt,Wt),yt=new M0(et,ut,vt,Wt,lt),Ee=new x0(et,st,gt),Tt=new p0(ht),ft=new wf(w,St,tt,st,Wt,Tt),_t=new Vf(w,ht),Rt=new Cf,Gt=new Nf(tt),zt=new c0(w,St,$,yt,g,l),Vt=new Of(w,yt,st),ve=new Hf(et,lt,st,$),de=new u0(et,tt,lt),oe=new v0(et,tt,lt),lt.programs=ft.programs,w.capabilities=st,w.extensions=tt,w.properties=ht,w.renderLists=Rt,w.shadowMap=Vt,w.state=$,w.info=lt}Wn(),p!==Nn&&(N=new S0(p,e.width,e.height,r,s));let Te=new Dh(w,et);function Xn(k){k.preventDefault(),fh("WebGLRenderer: Context Lost."),G=!0}function ar(){fh("WebGLRenderer: Context Restored."),G=!1;let k=lt.autoReset,dt=Vt.enabled,U=Vt.autoUpdate,rt=Vt.needsUpdate,ct=Vt.type;Wn(),lt.autoReset=k,Vt.enabled=dt,Vt.autoUpdate=U,Vt.needsUpdate=rt,Vt.type=ct}function Tn(k){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function xi(k){let dt=k.target;dt.removeEventListener("dispose",xi),(function(U){(function(rt){let ct=ht.get(rt).programs;ct!==void 0&&(ct.forEach(function(xt){ft.releaseProgram(xt)}),rt.isShaderMaterial&&ft.releaseShaderCache(rt))})(U),ht.remove(U)})(dt)}function or(k,dt,U){k.transparent===!0&&k.side===pe&&k.forceSinglePass===!1?(k.side=pn,k.needsUpdate=!0,Dr(k,dt,U),k.side=ps,k.needsUpdate=!0,Dr(k,dt,U),k.side=pe):Dr(k,dt,U)}this.xr=Te,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let k=tt.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=tt.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(k){k!==void 0&&(q=k,this.setSize(V,Z,!1))},this.getSize=function(k){return k.set(V,Z)},this.setSize=function(k,dt,U=!0){Te.isPresenting?qt("WebGLRenderer: Can't change size while VR device is presenting."):(V=k,Z=dt,e.width=Math.floor(k*q),e.height=Math.floor(dt*q),U===!0&&(e.style.width=k+"px",e.style.height=dt+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,k,dt))},this.getDrawingBufferSize=function(k){return k.set(V*q,Z*q).floor()},this.setDrawingBufferSize=function(k,dt,U){V=k,Z=dt,q=U,e.width=Math.floor(k*U),e.height=Math.floor(dt*U),this.setViewport(0,0,k,dt)},this.setEffects=function(k){if(p!==Nn){if(k){for(let dt=0;dt<k.length;dt++)if(k[dt].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(k||[])}else console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(k){return k.copy(H)},this.getViewport=function(k){return k.copy(Q)},this.setViewport=function(k,dt,U,rt){k.isVector4?Q.set(k.x,k.y,k.z,k.w):Q.set(k,dt,U,rt),$.viewport(H.copy(Q).multiplyScalar(q).round())},this.getScissor=function(k){return k.copy(it)},this.setScissor=function(k,dt,U,rt){k.isVector4?it.set(k.x,k.y,k.z,k.w):it.set(k,dt,U,rt),$.scissor(E.copy(it).multiplyScalar(q).round())},this.getScissorTest=function(){return T},this.setScissorTest=function(k){$.setScissorTest(T=k)},this.setOpaqueSort=function(k){X=k},this.setTransparentSort=function(k){L=k},this.getClearColor=function(k){return k.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(k=!0,dt=!0,U=!0){let rt=0;if(k){let ct=!1;if(P!==null){let xt=P.texture.format;ct=v.has(xt)}if(ct){let xt=P.texture.type,Et=m.has(xt),pt=zt.getClearColor(),wt=zt.getClearAlpha(),Bt=pt.r,Ht=pt.g,kt=pt.b;Et?(_[0]=Bt,_[1]=Ht,_[2]=kt,_[3]=wt,et.clearBufferuiv(et.COLOR,0,_)):(x[0]=Bt,x[1]=Ht,x[2]=kt,x[3]=wt,et.clearBufferiv(et.COLOR,0,x))}else rt|=et.COLOR_BUFFER_BIT}dt&&(rt|=et.DEPTH_BUFFER_BIT),U&&(rt|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&et.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Xn,!1),e.removeEventListener("webglcontextrestored",ar,!1),e.removeEventListener("webglcontextcreationerror",Tn,!1),zt.dispose(),Rt.dispose(),Gt.dispose(),ht.dispose(),St.dispose(),yt.dispose(),Wt.dispose(),ve.dispose(),ft.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Ir),Te.removeEventListener("sessionend",jn),Ye.stop()},this.renderBufferDirect=function(k,dt,U,rt,ct,xt){dt===null&&(dt=O);let Et=ct.isMesh&&ct.matrixWorld.determinant()<0,pt=(function(ue,Ue,rn,Jt,$t){Ue.isScene!==!0&&(Ue=O),gt.resetTextureUnits();let qn=Ue.fog,xl=Jt.isMeshStandardMaterial||Jt.isMeshLambertMaterial||Jt.isMeshPhongMaterial?Ue.environment:null,Ra=P===null?w.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:mr,Ds=Jt.isMeshStandardMaterial||Jt.isMeshLambertMaterial&&!Jt.envMap||Jt.isMeshPhongMaterial&&!Jt.envMap,ii=St.get(Jt.envMap||xl,Ds),Ur=Jt.vertexColors===!0&&!!rn.attributes.color&&rn.attributes.color.itemSize===4,Mi=!!rn.attributes.tangent&&(!!Jt.normalMap||Jt.anisotropy>0),Ml=!!rn.morphAttributes.position,Fr=!!rn.morphAttributes.normal,bp=!!rn.morphAttributes.color,jh=ti;Jt.toneMapped&&(P!==null&&P.isXRRenderTarget!==!0||(jh=w.toneMapping));let qh=rn.morphAttributes.position||rn.morphAttributes.normal||rn.morphAttributes.color,Sp=qh!==void 0?qh.length:0,le=ht.get(Jt),lr=y.state.lights;if(W===!0&&(z===!0||ue!==J)){let Fn=ue===J&&Jt.id===B;Tt.setState(Jt,ue,Fn)}let Yn=!1;Jt.version===le.__version?le.needsLights&&le.lightsStateVersion!==lr.state.version||le.outputColorSpace!==Ra||$t.isBatchedMesh&&le.batching===!1?Yn=!0:$t.isBatchedMesh||le.batching!==!0?$t.isBatchedMesh&&le.batchingColor===!0&&$t.colorTexture===null||$t.isBatchedMesh&&le.batchingColor===!1&&$t.colorTexture!==null||$t.isInstancedMesh&&le.instancing===!1?Yn=!0:$t.isInstancedMesh||le.instancing!==!0?$t.isSkinnedMesh&&le.skinning===!1?Yn=!0:$t.isSkinnedMesh||le.skinning!==!0?$t.isInstancedMesh&&le.instancingColor===!0&&$t.instanceColor===null||$t.isInstancedMesh&&le.instancingColor===!1&&$t.instanceColor!==null||$t.isInstancedMesh&&le.instancingMorph===!0&&$t.morphTexture===null||$t.isInstancedMesh&&le.instancingMorph===!1&&$t.morphTexture!==null||le.envMap!==ii||Jt.fog===!0&&le.fog!==qn?Yn=!0:le.numClippingPlanes===void 0||le.numClippingPlanes===Tt.numPlanes&&le.numIntersection===Tt.numIntersection?(le.vertexAlphas!==Ur||le.vertexTangents!==Mi||le.morphTargets!==Ml||le.morphNormals!==Fr||le.morphColors!==bp||le.toneMapping!==jh||le.morphTargetsCount!==Sp)&&(Yn=!0):Yn=!0:Yn=!0:Yn=!0:Yn=!0:(Yn=!0,le.__version=Jt.version);let cr=le.currentProgram;Yn===!0&&(cr=Dr(Jt,Ue,$t));let Yh=!1,Ns=!1,bl=!1,Fe=cr.getUniforms(),Oi=le.uniforms;if($.useProgram(cr.program)&&(Yh=!0,Ns=!0,bl=!0),Jt.id!==B&&(B=Jt.id,Ns=!0),Yh||J!==ue){$.buffers.depth.getReversed()&&ue.reversedDepth!==!0&&(ue._reversedDepth=!0,ue.updateProjectionMatrix()),Fe.setValue(et,"projectionMatrix",ue.projectionMatrix),Fe.setValue(et,"viewMatrix",ue.matrixWorldInverse);let Fn=Fe.map.cameraPosition;Fn!==void 0&&Fn.setValue(et,I.setFromMatrixPosition(ue.matrixWorld)),st.logarithmicDepthBuffer&&Fe.setValue(et,"logDepthBufFC",2/(Math.log(ue.far+1)/Math.LN2)),(Jt.isMeshPhongMaterial||Jt.isMeshToonMaterial||Jt.isMeshLambertMaterial||Jt.isMeshBasicMaterial||Jt.isMeshStandardMaterial||Jt.isShaderMaterial)&&Fe.setValue(et,"isOrthographic",ue.isOrthographicCamera===!0),J!==ue&&(J=ue,Ns=!0,bl=!0)}if(le.needsLights&&(lr.state.directionalShadowMap.length>0&&Fe.setValue(et,"directionalShadowMap",lr.state.directionalShadowMap,gt),lr.state.spotShadowMap.length>0&&Fe.setValue(et,"spotShadowMap",lr.state.spotShadowMap,gt),lr.state.pointShadowMap.length>0&&Fe.setValue(et,"pointShadowMap",lr.state.pointShadowMap,gt)),$t.isSkinnedMesh){Fe.setOptional(et,$t,"bindMatrix"),Fe.setOptional(et,$t,"bindMatrixInverse");let Fn=$t.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),Fe.setValue(et,"boneTexture",Fn.boneTexture,gt))}$t.isBatchedMesh&&(Fe.setOptional(et,$t,"batchingTexture"),Fe.setValue(et,"batchingTexture",$t._matricesTexture,gt),Fe.setOptional(et,$t,"batchingIdTexture"),Fe.setValue(et,"batchingIdTexture",$t._indirectTexture,gt),Fe.setOptional(et,$t,"batchingColorTexture"),$t._colorsTexture!==null&&Fe.setValue(et,"batchingColorTexture",$t._colorsTexture,gt));let Sl=rn.morphAttributes;Sl.position===void 0&&Sl.normal===void 0&&Sl.color===void 0||Ee.update($t,rn,cr),(Ns||le.receiveShadow!==$t.receiveShadow)&&(le.receiveShadow=$t.receiveShadow,Fe.setValue(et,"receiveShadow",$t.receiveShadow)),(Jt.isMeshStandardMaterial||Jt.isMeshLambertMaterial||Jt.isMeshPhongMaterial)&&Jt.envMap===null&&Ue.environment!==null&&(Oi.envMapIntensity.value=Ue.environmentIntensity),Oi.dfgLUT!==void 0&&(Oi.dfgLUT.value=(mi===null&&(mi=new $s(Wf,16,16,vs,fi),mi.name="DFG_LUT",mi.minFilter=Qe,mi.magFilter=Qe,mi.wrapS=ci,mi.wrapT=ci,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi)),Ns&&(Fe.setValue(et,"toneMappingExposure",w.toneMappingExposure),le.needsLights&&(Zn=bl,(ri=Oi).ambientLightColor.needsUpdate=Zn,ri.lightProbe.needsUpdate=Zn,ri.directionalLights.needsUpdate=Zn,ri.directionalLightShadows.needsUpdate=Zn,ri.pointLights.needsUpdate=Zn,ri.pointLightShadows.needsUpdate=Zn,ri.spotLights.needsUpdate=Zn,ri.spotLightShadows.needsUpdate=Zn,ri.rectAreaLights.needsUpdate=Zn,ri.hemisphereLights.needsUpdate=Zn),qn&&Jt.fog===!0&&_t.refreshFogUniforms(Oi,qn),_t.refreshMaterialUniforms(Oi,Jt,q,Z,y.state.transmissionRenderTarget[ue.id]),xs.upload(et,Ls(le),Oi,gt));var ri,Zn;if(Jt.isShaderMaterial&&Jt.uniformsNeedUpdate===!0&&(xs.upload(et,Ls(le),Oi,gt),Jt.uniformsNeedUpdate=!1),Jt.isSpriteMaterial&&Fe.setValue(et,"center",$t.center),Fe.setValue(et,"modelViewMatrix",$t.modelViewMatrix),Fe.setValue(et,"normalMatrix",$t.normalMatrix),Fe.setValue(et,"modelMatrix",$t.matrixWorld),Jt.isShaderMaterial||Jt.isRawShaderMaterial){let Fn=Jt.uniformsGroups;for(let Tl=0,Tp=Fn.length;Tl<Tp;Tl++){let Zh=Fn[Tl];ve.update(Zh,cr),ve.bind(Zh,cr)}}return cr})(k,dt,U,rt,ct);$.setMaterial(rt,Et);let wt=U.index,Bt=1;if(rt.wireframe===!0){if(wt=ut.getWireframeAttribute(U),wt===void 0)return;Bt=2}let Ht=U.drawRange,kt=U.attributes.position,Lt=Ht.start*Bt,Kt=(Ht.start+Ht.count)*Bt;xt!==null&&(Lt=Math.max(Lt,xt.start*Bt),Kt=Math.min(Kt,(xt.start+xt.count)*Bt)),wt!==null?(Lt=Math.max(Lt,0),Kt=Math.min(Kt,wt.count)):kt!=null&&(Lt=Math.max(Lt,0),Kt=Math.min(Kt,kt.count));let be=Kt-Lt;if(be<0||be===1/0)return;let He;Wt.setup(ct,rt,pt,U,wt);let Ne=de;if(wt!==null&&(He=vt.get(wt),Ne=oe,Ne.setIndex(He)),ct.isMesh)rt.wireframe===!0?($.setLineWidth(rt.wireframeLinewidth*at()),Ne.setMode(et.LINES)):Ne.setMode(et.TRIANGLES);else if(ct.isLine){let ue=rt.linewidth;ue===void 0&&(ue=1),$.setLineWidth(ue*at()),ct.isLineSegments?Ne.setMode(et.LINES):ct.isLineLoop?Ne.setMode(et.LINE_LOOP):Ne.setMode(et.LINE_STRIP)}else ct.isPoints?Ne.setMode(et.POINTS):ct.isSprite&&Ne.setMode(et.TRIANGLES);if(ct.isBatchedMesh)if(ct._multiDrawInstances!==null)Ys("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ne.renderMultiDrawInstances(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount,ct._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let ue=ct._multiDrawStarts,Ue=ct._multiDrawCounts,rn=ct._multiDrawCount,Jt=wt?vt.get(wt).bytesPerElement:1,$t=ht.get(rt).currentProgram.getUniforms();for(let qn=0;qn<rn;qn++)$t.setValue(et,"_gl_DrawID",qn),Ne.render(ue[qn]/Jt,Ue[qn])}else if(ct.isInstancedMesh)Ne.renderInstances(Lt,be,ct.count);else if(U.isInstancedBufferGeometry){let ue=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,Ue=Math.min(U.instanceCount,ue);Ne.renderInstances(Lt,be,Ue)}else Ne.render(Lt,be)},this.compile=function(k,dt,U=null){U===null&&(U=k),y=Gt.get(U),y.init(dt),C.push(y),U.traverseVisible(function(ct){ct.isLight&&ct.layers.test(dt.layers)&&(y.pushLight(ct),ct.castShadow&&y.pushShadow(ct))}),k!==U&&k.traverseVisible(function(ct){ct.isLight&&ct.layers.test(dt.layers)&&(y.pushLight(ct),ct.castShadow&&y.pushShadow(ct))}),y.setupLights();let rt=new Set;return k.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let xt=ct.material;if(xt)if(Array.isArray(xt))for(let Et=0;Et<xt.length;Et++){let pt=xt[Et];or(pt,U,ct),rt.add(pt)}else or(xt,U,ct),rt.add(xt)}),y=C.pop(),rt},this.compileAsync=function(k,dt,U=null){let rt=this.compile(k,dt,U);return new Promise(ct=>{function xt(){rt.forEach(function(Et){ht.get(Et).currentProgram.isReady()&&rt.delete(Et)}),rt.size!==0?setTimeout(xt,10):ct(k)}tt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let En=null;function Ir(){Ye.stop()}function jn(){Ye.start()}let Ye=new kd;function Un(k,dt,U,rt){if(k.visible===!1)return;if(k.layers.test(dt.layers)){if(k.isGroup)U=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(dt);else if(k.isLight)y.pushLight(k),k.castShadow&&y.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||A.intersectsSprite(k)){rt&&Y.setFromMatrixPosition(k.matrixWorld).applyMatrix4(M);let xt=yt.update(k),Et=k.material;Et.visible&&b.push(k,xt,Et,U,Y.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||A.intersectsObject(k))){let xt=yt.update(k),Et=k.material;if(rt&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Y.copy(k.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Y.copy(xt.boundingSphere.center)),Y.applyMatrix4(k.matrixWorld).applyMatrix4(M)),Array.isArray(Et)){let pt=xt.groups;for(let wt=0,Bt=pt.length;wt<Bt;wt++){let Ht=pt[wt],kt=Et[Ht.materialIndex];kt&&kt.visible&&b.push(k,xt,kt,U,Y.z,Ht)}}else Et.visible&&b.push(k,xt,Et,U,Y.z,null)}}let ct=k.children;for(let xt=0,Et=ct.length;xt<Et;xt++)Un(ct[xt],dt,U,rt)}function Aa(k,dt,U,rt){let{opaque:ct,transmissive:xt,transparent:Et}=k;y.setupLightsView(U),W===!0&&Tt.setGlobalState(w.clippingPlanes,U),rt&&$.viewport(H.copy(rt)),ct.length>0&&Lr(ct,dt,U),xt.length>0&&Lr(xt,dt,U),Et.length>0&&Lr(Et,dt,U),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Ps(k,dt,U,rt){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[rt.id]===void 0){let kt=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[rt.id]=new Cn(1,1,{generateMipmaps:!0,type:kt?fi:Nn,minFilter:Mr,samples:Math.max(4,st.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let ct=y.state.transmissionRenderTarget[rt.id],xt=rt.viewport||H;ct.setSize(xt.z*w.transmissionResolutionScale,xt.w*w.transmissionResolutionScale);let Et=w.getRenderTarget(),pt=w.getActiveCubeFace(),wt=w.getActiveMipmapLevel();w.setRenderTarget(ct),w.getClearColor(ot),nt=w.getClearAlpha(),nt<1&&w.setClearColor(16777215,.5),w.clear(),K&&zt.render(U);let Bt=w.toneMapping;w.toneMapping=ti;let Ht=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),y.setupLightsView(rt),W===!0&&Tt.setGlobalState(w.clippingPlanes,rt),Lr(k,U,rt),gt.updateMultisampleRenderTarget(ct),gt.updateRenderTargetMipmap(ct),tt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Lt=0,Kt=dt.length;Lt<Kt;Lt++){let be=dt[Lt],{object:He,geometry:Ne,material:ue,group:Ue}=be;if(ue.side===pe&&He.layers.test(rt.layers)){let rn=ue.side;ue.side=pn,ue.needsUpdate=!0,Is(He,U,rt,Ne,ue,Ue),ue.side=rn,ue.needsUpdate=!0,kt=!0}}kt===!0&&(gt.updateMultisampleRenderTarget(ct),gt.updateRenderTargetMipmap(ct))}w.setRenderTarget(Et,pt,wt),w.setClearColor(ot,nt),Ht!==void 0&&(rt.viewport=Ht),w.toneMapping=Bt}function Lr(k,dt,U){let rt=dt.isScene===!0?dt.overrideMaterial:null;for(let ct=0,xt=k.length;ct<xt;ct++){let Et=k[ct],{object:pt,geometry:wt,group:Bt}=Et,Ht=Et.material;Ht.allowOverride===!0&&rt!==null&&(Ht=rt),pt.layers.test(U.layers)&&Is(pt,dt,U,wt,Ht,Bt)}}function Is(k,dt,U,rt,ct,xt){k.onBeforeRender(w,dt,U,rt,ct,xt),k.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),ct.onBeforeRender(w,dt,U,rt,k,xt),ct.transparent===!0&&ct.side===pe&&ct.forceSinglePass===!1?(ct.side=pn,ct.needsUpdate=!0,w.renderBufferDirect(U,dt,rt,ct,k,xt),ct.side=ps,ct.needsUpdate=!0,w.renderBufferDirect(U,dt,rt,ct,k,xt),ct.side=pe):w.renderBufferDirect(U,dt,rt,ct,k,xt),k.onAfterRender(w,dt,U,rt,ct,xt)}function Dr(k,dt,U){dt.isScene!==!0&&(dt=O);let rt=ht.get(k),ct=y.state.lights,xt=y.state.shadowsArray,Et=ct.state.version,pt=ft.getParameters(k,ct.state,xt,dt,U),wt=ft.getProgramCacheKey(pt),Bt=rt.programs;rt.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?dt.environment:null,rt.fog=dt.fog;let Ht=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;rt.envMap=St.get(k.envMap||rt.environment,Ht),rt.envMapRotation=rt.environment!==null&&k.envMap===null?dt.environmentRotation:k.envMapRotation,Bt===void 0&&(k.addEventListener("dispose",xi),Bt=new Map,rt.programs=Bt);let kt=Bt.get(wt);if(kt!==void 0){if(rt.currentProgram===kt&&rt.lightsStateVersion===Et)return Nr(k,pt),kt}else pt.uniforms=ft.getUniforms(k),k.onBeforeCompile(pt,w),kt=ft.acquireProgram(pt,wt),Bt.set(wt,kt),rt.uniforms=pt.uniforms;let Lt=rt.uniforms;return(k.isShaderMaterial||k.isRawShaderMaterial)&&k.clipping!==!0||(Lt.clippingPlanes=Tt.uniform),Nr(k,pt),rt.needsLights=(function(Kt){return Kt.isMeshLambertMaterial||Kt.isMeshToonMaterial||Kt.isMeshPhongMaterial||Kt.isMeshStandardMaterial||Kt.isShadowMaterial||Kt.isShaderMaterial&&Kt.lights===!0})(k),rt.lightsStateVersion=Et,rt.needsLights&&(Lt.ambientLightColor.value=ct.state.ambient,Lt.lightProbe.value=ct.state.probe,Lt.directionalLights.value=ct.state.directional,Lt.directionalLightShadows.value=ct.state.directionalShadow,Lt.spotLights.value=ct.state.spot,Lt.spotLightShadows.value=ct.state.spotShadow,Lt.rectAreaLights.value=ct.state.rectArea,Lt.ltc_1.value=ct.state.rectAreaLTC1,Lt.ltc_2.value=ct.state.rectAreaLTC2,Lt.pointLights.value=ct.state.point,Lt.pointLightShadows.value=ct.state.pointShadow,Lt.hemisphereLights.value=ct.state.hemi,Lt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Lt.spotLightMatrix.value=ct.state.spotLightMatrix,Lt.spotLightMap.value=ct.state.spotLightMap,Lt.pointShadowMatrix.value=ct.state.pointShadowMatrix),rt.currentProgram=kt,rt.uniformsList=null,kt}function Ls(k){if(k.uniformsList===null){let dt=k.currentProgram.getUniforms();k.uniformsList=xs.seqWithValue(dt.seq,k.uniforms)}return k.uniformsList}function Nr(k,dt){let U=ht.get(k);U.outputColorSpace=dt.outputColorSpace,U.batching=dt.batching,U.batchingColor=dt.batchingColor,U.instancing=dt.instancing,U.instancingColor=dt.instancingColor,U.instancingMorph=dt.instancingMorph,U.skinning=dt.skinning,U.morphTargets=dt.morphTargets,U.morphNormals=dt.morphNormals,U.morphColors=dt.morphColors,U.morphTargetsCount=dt.morphTargetsCount,U.numClippingPlanes=dt.numClippingPlanes,U.numIntersection=dt.numClipIntersection,U.vertexAlphas=dt.vertexAlphas,U.vertexTangents=dt.vertexTangents,U.toneMapping=dt.toneMapping}Ye.setAnimationLoop(function(k){En&&En(k)}),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(k){En=k,Te.setAnimationLoop(k),k===null?Ye.stop():Ye.start()},Te.addEventListener("sessionstart",Ir),Te.addEventListener("sessionend",jn),this.render=function(k,dt){if(dt!==void 0&&dt.isCamera!==!0)return void jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(G===!0)return;let U=Te.enabled===!0&&Te.isPresenting===!0,rt=N!==null&&(P===null||U)&&N.begin(w,P);if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),dt.parent===null&&dt.matrixWorldAutoUpdate===!0&&dt.updateMatrixWorld(),Te.enabled!==!0||Te.isPresenting!==!0||N!==null&&N.isCompositing()!==!1||(Te.cameraAutoUpdate===!0&&Te.updateCamera(dt),dt=Te.getCamera()),k.isScene===!0&&k.onBeforeRender(w,k,dt,P),y=Gt.get(k,C.length),y.init(dt),C.push(y),M.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),A.setFromProjectionMatrix(M,Ci,dt.reversedDepth),z=this.localClippingEnabled,W=Tt.init(this.clippingPlanes,z),b=Rt.get(k,S.length),b.init(),S.push(b),Te.enabled===!0&&Te.isPresenting===!0){let xt=w.xr.getDepthSensingMesh();xt!==null&&Un(xt,dt,-1/0,w.sortObjects)}Un(k,dt,0,w.sortObjects),b.finish(),w.sortObjects===!0&&b.sort(X,L),K=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,K&&zt.addToRenderList(b,k),this.info.render.frame++,W===!0&&Tt.beginShadows();let ct=y.state.shadowsArray;if(Vt.render(ct,k,dt),W===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(rt&&N.hasRenderPass())===!1){let xt=b.opaque,Et=b.transmissive;if(y.setupLights(),dt.isArrayCamera){let pt=dt.cameras;if(Et.length>0)for(let wt=0,Bt=pt.length;wt<Bt;wt++)Ps(xt,Et,k,pt[wt]);K&&zt.render(k);for(let wt=0,Bt=pt.length;wt<Bt;wt++){let Ht=pt[wt];Aa(b,k,Ht,Ht.viewport)}}else Et.length>0&&Ps(xt,Et,k,dt),K&&zt.render(k),Aa(b,k,dt)}P!==null&&R===0&&(gt.updateMultisampleRenderTarget(P),gt.updateRenderTargetMipmap(P)),rt&&N.end(w),k.isScene===!0&&k.onAfterRender(w,k,dt),Wt.resetDefaultState(),B=-1,J=null,C.pop(),C.length>0?(y=C[C.length-1],W===!0&&Tt.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,S.pop(),b=S.length>0?S[S.length-1]:null},this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(k,dt,U){let rt=ht.get(k);rt.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ht.get(k.texture).__webglTexture=dt,ht.get(k.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:U,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,dt){let U=ht.get(k);U.__webglFramebuffer=dt,U.__useDefaultFramebuffer=dt===void 0};let _l=et.createFramebuffer();this.setRenderTarget=function(k,dt=0,U=0){P=k,D=dt,R=U;let rt=null,ct=!1,xt=!1;if(k){let Et=ht.get(k);if(Et.__useDefaultFramebuffer!==void 0)return $.bindFramebuffer(et.FRAMEBUFFER,Et.__webglFramebuffer),H.copy(k.viewport),E.copy(k.scissor),j=k.scissorTest,$.viewport(H),$.scissor(E),$.setScissorTest(j),void(B=-1);if(Et.__webglFramebuffer===void 0)gt.setupRenderTarget(k);else if(Et.__hasExternalTextures)gt.rebindTextures(k,ht.get(k.texture).__webglTexture,ht.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Bt=k.depthTexture;if(Et.__boundDepthTexture!==Bt){if(Bt!==null&&ht.has(Bt)&&(k.width!==Bt.image.width||k.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(k)}}let pt=k.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(xt=!0);let wt=ht.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(rt=Array.isArray(wt[dt])?wt[dt][U]:wt[dt],ct=!0):rt=k.samples>0&&gt.useMultisampledRTT(k)===!1?ht.get(k).__webglMultisampledFramebuffer:Array.isArray(wt)?wt[U]:wt,H.copy(k.viewport),E.copy(k.scissor),j=k.scissorTest}else H.copy(Q).multiplyScalar(q).floor(),E.copy(it).multiplyScalar(q).floor(),j=T;if(U!==0&&(rt=_l),$.bindFramebuffer(et.FRAMEBUFFER,rt)&&$.drawBuffers(k,rt),$.viewport(H),$.scissor(E),$.setScissorTest(j),ct){let Et=ht.get(k.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Et.__webglTexture,U)}else if(xt){let Et=dt;for(let pt=0;pt<k.textures.length;pt++){let wt=ht.get(k.textures[pt]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+pt,wt.__webglTexture,U,Et)}}else if(k!==null&&U!==0){let Et=ht.get(k.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Et.__webglTexture,U)}B=-1},this.readRenderTargetPixels=function(k,dt,U,rt,ct,xt,Et,pt=0){if(!k||!k.isWebGLRenderTarget)return void jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=ht.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Et!==void 0&&(wt=wt[Et]),wt){$.bindFramebuffer(et.FRAMEBUFFER,wt);try{let Bt=k.textures[pt],Ht=Bt.format,kt=Bt.type;if(k.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+pt),!st.textureFormatReadable(Ht))return void jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(kt))return void jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");dt>=0&&dt<=k.width-rt&&U>=0&&U<=k.height-ct&&et.readPixels(dt,U,rt,ct,Dt.convert(Ht),Dt.convert(kt),xt)}finally{let Bt=P!==null?ht.get(P).__webglFramebuffer:null;$.bindFramebuffer(et.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(k,dt,U,rt,ct,xt,Et,pt=0){if(!k||!k.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=ht.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Et!==void 0&&(wt=wt[Et]),wt){if(dt>=0&&dt<=k.width-rt&&U>=0&&U<=k.height-ct){$.bindFramebuffer(et.FRAMEBUFFER,wt);let Bt=k.textures[pt],Ht=Bt.format,kt=Bt.type;if(k.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+pt),!st.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,Lt),et.bufferData(et.PIXEL_PACK_BUFFER,xt.byteLength,et.STREAM_READ),et.readPixels(dt,U,rt,ct,Dt.convert(Ht),Dt.convert(kt),0);let Kt=P!==null?ht.get(P).__webglFramebuffer:null;$.bindFramebuffer(et.FRAMEBUFFER,Kt);let be=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await hd(et,be,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,Lt),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,xt),et.deleteBuffer(Lt),et.deleteSync(be),xt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,dt=null,U=0){let rt=Math.pow(2,-U),ct=Math.floor(k.image.width*rt),xt=Math.floor(k.image.height*rt),Et=dt!==null?dt.x:0,pt=dt!==null?dt.y:0;gt.setTexture2D(k,0),et.copyTexSubImage2D(et.TEXTURE_2D,U,0,0,Et,pt,ct,xt),$.unbindTexture()};let vl=et.createFramebuffer(),yl=et.createFramebuffer();this.copyTextureToTexture=function(k,dt,U=null,rt=null,ct=0,xt=0){let Et,pt,wt,Bt,Ht,kt,Lt,Kt,be,He=k.isCompressedTexture?k.mipmaps[xt]:k.image;if(U!==null)Et=U.max.x-U.min.x,pt=U.max.y-U.min.y,wt=U.isBox3?U.max.z-U.min.z:1,Bt=U.min.x,Ht=U.min.y,kt=U.isBox3?U.min.z:0;else{let ii=Math.pow(2,-ct);Et=Math.floor(He.width*ii),pt=Math.floor(He.height*ii),wt=k.isDataArrayTexture?He.depth:k.isData3DTexture?Math.floor(He.depth*ii):1,Bt=0,Ht=0,kt=0}rt!==null?(Lt=rt.x,Kt=rt.y,be=rt.z):(Lt=0,Kt=0,be=0);let Ne=Dt.convert(dt.format),ue=Dt.convert(dt.type),Ue;dt.isData3DTexture?(gt.setTexture3D(dt,0),Ue=et.TEXTURE_3D):dt.isDataArrayTexture||dt.isCompressedArrayTexture?(gt.setTexture2DArray(dt,0),Ue=et.TEXTURE_2D_ARRAY):(gt.setTexture2D(dt,0),Ue=et.TEXTURE_2D),et.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,dt.flipY),et.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,dt.premultiplyAlpha),et.pixelStorei(et.UNPACK_ALIGNMENT,dt.unpackAlignment);let rn=et.getParameter(et.UNPACK_ROW_LENGTH),Jt=et.getParameter(et.UNPACK_IMAGE_HEIGHT),$t=et.getParameter(et.UNPACK_SKIP_PIXELS),qn=et.getParameter(et.UNPACK_SKIP_ROWS),xl=et.getParameter(et.UNPACK_SKIP_IMAGES);et.pixelStorei(et.UNPACK_ROW_LENGTH,He.width),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,He.height),et.pixelStorei(et.UNPACK_SKIP_PIXELS,Bt),et.pixelStorei(et.UNPACK_SKIP_ROWS,Ht),et.pixelStorei(et.UNPACK_SKIP_IMAGES,kt);let Ra=k.isDataArrayTexture||k.isData3DTexture,Ds=dt.isDataArrayTexture||dt.isData3DTexture;if(k.isDepthTexture){let ii=ht.get(k),Ur=ht.get(dt),Mi=ht.get(ii.__renderTarget),Ml=ht.get(Ur.__renderTarget);$.bindFramebuffer(et.READ_FRAMEBUFFER,Mi.__webglFramebuffer),$.bindFramebuffer(et.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let Fr=0;Fr<wt;Fr++)Ra&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ht.get(k).__webglTexture,ct,kt+Fr),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ht.get(dt).__webglTexture,xt,be+Fr)),et.blitFramebuffer(Bt,Ht,Et,pt,Lt,Kt,Et,pt,et.DEPTH_BUFFER_BIT,et.NEAREST);$.bindFramebuffer(et.READ_FRAMEBUFFER,null),$.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(ct!==0||k.isRenderTargetTexture||ht.has(k)){let ii=ht.get(k),Ur=ht.get(dt);$.bindFramebuffer(et.READ_FRAMEBUFFER,vl),$.bindFramebuffer(et.DRAW_FRAMEBUFFER,yl);for(let Mi=0;Mi<wt;Mi++)Ra?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ii.__webglTexture,ct,kt+Mi):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,ii.__webglTexture,ct),Ds?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Ur.__webglTexture,xt,be+Mi):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Ur.__webglTexture,xt),ct!==0?et.blitFramebuffer(Bt,Ht,Et,pt,Lt,Kt,Et,pt,et.COLOR_BUFFER_BIT,et.NEAREST):Ds?et.copyTexSubImage3D(Ue,xt,Lt,Kt,be+Mi,Bt,Ht,Et,pt):et.copyTexSubImage2D(Ue,xt,Lt,Kt,Bt,Ht,Et,pt);$.bindFramebuffer(et.READ_FRAMEBUFFER,null),$.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else Ds?k.isDataTexture||k.isData3DTexture?et.texSubImage3D(Ue,xt,Lt,Kt,be,Et,pt,wt,Ne,ue,He.data):dt.isCompressedArrayTexture?et.compressedTexSubImage3D(Ue,xt,Lt,Kt,be,Et,pt,wt,Ne,He.data):et.texSubImage3D(Ue,xt,Lt,Kt,be,Et,pt,wt,Ne,ue,He):k.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,xt,Lt,Kt,Et,pt,Ne,ue,He.data):k.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,xt,Lt,Kt,He.width,He.height,Ne,He.data):et.texSubImage2D(et.TEXTURE_2D,xt,Lt,Kt,Et,pt,Ne,ue,He);et.pixelStorei(et.UNPACK_ROW_LENGTH,rn),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Jt),et.pixelStorei(et.UNPACK_SKIP_PIXELS,$t),et.pixelStorei(et.UNPACK_SKIP_ROWS,qn),et.pixelStorei(et.UNPACK_SKIP_IMAGES,xl),xt===0&&dt.generateMipmaps&&et.generateMipmap(Ue),$.unbindTexture()},this.initRenderTarget=function(k){ht.get(k).__webglFramebuffer===void 0&&gt.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?gt.setTextureCube(k,0):k.isData3DTexture?gt.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?gt.setTexture2DArray(k,0):gt.setTexture2D(k,0),$.unbindTexture()},this.resetState=function(){D=0,R=0,P=null,$.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Xd={type:"change"},Uh={type:"start"},qd={type:"end"},ll=new ui,jd=new Bn,Xf=Math.cos(70*Tr.DEG2RAD),Ke=new F,Sn=2*Math.PI,we={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nh=1e-6,cl=class extends ma{constructor(t,e=null){super(t,e),this.state=we.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:tr.ROTATE,MIDDLE:tr.DOLLY,RIGHT:tr.PAN},this.touches={ONE:er.ROTATE,TWO:er.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new tn,this._lastTargetPosition=new F,this._quat=new tn().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new us,this._sphericalDelta=new us,this._scale=1,this._panOffset=new F,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new F,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qf.bind(this),this._onPointerDown=jf.bind(this),this._onPointerUp=Yf.bind(this),this._onContextMenu=em.bind(this),this._onMouseWheel=Kf.bind(this),this._onKeyDown=$f.bind(this),this._onTouchStart=Qf.bind(this),this._onTouchMove=tm.bind(this),this._onMouseDown=Zf.bind(this),this._onMouseMove=Jf.bind(this),this._interceptControlDown=nm.bind(this),this._interceptControlUp=im.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xd),this.update(),this.state=we.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ke.copy(e).sub(this.target),Ke.applyQuaternion(this._quat),this._spherical.setFromVector3(Ke),this.autoRotate&&this.state===we.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Sn:n>Math.PI&&(n-=Sn),r<-Math.PI?r+=Sn:r>Math.PI&&(r-=Sn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Ke.setFromSpherical(this._spherical),Ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ke.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ll.origin.copy(this.object.position),ll.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ll.direction))<Xf?this.object.lookAt(this.target):(jd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ll.intersectPlane(jd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Nh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nh||this._lastTargetPosition.distanceToSquared(this.target)>Nh?(this.dispatchEvent(Xd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ke.setFromMatrixColumn(e,0),Ke.multiplyScalar(-t),this._panOffset.add(Ke)}_panUp(t,e){this.screenSpacePanning===!0?Ke.setFromMatrixColumn(e,1):(Ke.setFromMatrixColumn(e,0),Ke.crossVectors(this.object.up,Ke)),Ke.multiplyScalar(t),this._panOffset.add(Ke)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Ke.copy(r).sub(this.target);let s=Ke.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function jf(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function qf(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Yf(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qd),this.state=we.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Zf(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case tr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=we.DOLLY;break;case tr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}break;case tr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Uh)}function Jf(i){switch(this.state){case we.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case we.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Kf(i){this.enabled===!1||this.enableZoom===!1||this.state!==we.NONE||(i.preventDefault(),this.dispatchEvent(Uh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qd))}function $f(i){this.enabled!==!1&&this._handleKeyDown(i)}function Qf(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case er.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=we.TOUCH_ROTATE;break;case er.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=we.TOUCH_PAN;break;default:this.state=we.NONE}break;case 2:switch(this.touches.TWO){case er.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=we.TOUCH_DOLLY_PAN;break;case er.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=we.TOUCH_DOLLY_ROTATE;break;default:this.state=we.NONE}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Uh)}function tm(i){switch(this._trackPointer(i),this.state){case we.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case we.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case we.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case we.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=we.NONE}}function em(i){this.enabled!==!1&&i.preventDefault()}function nm(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function im(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var hl=class extends gr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new In;t.deleteAttribute("uv");let e=new on({side:pn}),n=new on,r=new pa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Xt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new ji(t,n,6),o=new Xe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Xt(t,Ss(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Xt(t,Ss(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Xt(t,Ss(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Xt(t,Ss(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Xt(t,Ss(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Xt(t,Ss(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ss(i){return new ha({color:0,emissive:16777215,emissiveIntensity:i})}function Yd(i,t){let e=new hl,n=new Ms(t),r=n.fromScene(e,.04);i.environment=r.texture,i.environmentIntensity=.55,e.dispose(),n.dispose();let s=new da(16775923,12298643,.48),a=new yr(16774891,1.42);a.position.set(-2.4,8,3.1),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.0014,a.shadow.bias=-18e-5,a.shadow.radius=3.5,a.shadow.blurSamples=8;let o=new yr(16771021,.38);o.position.set(2.8,2.4,2.6);let l=new yr(15003903,.34);return l.position.set(2.2,4.5,-3.6),i.add(s,a,a.target,o,l),{key:a,dispose(){i.environment=null,r.dispose(),a.dispose(),o.dispose(),l.dispose(),i.remove(s,a,a.target,o,l)}}}var rm={mompe:[-3,7],"walker-cart":[24,18],kimchi:[-58,21],tiller:[40,17],"village-speaker":[-10,8],jangdok:[18,18],darai:[17,32],"crt-tv":[15,13],"rice-cooker":[-8,16],"stand-fan":[40,16],"rice-dispenser":[24,16],"yeontan-stove":[22,18],handcart:[34,18],popper:[26,17]};function Zd(i){let[t,e]=rm[i].map(Tr.degToRad);return new F(Math.sin(t)*Math.cos(e),Math.sin(e),Math.cos(t)*Math.cos(e))}function Jd(i){i.updateMatrixWorld(!0);let t=new je,e=new F,n=[];i.traverseVisible(m=>{if(!m.isMesh||m.material.transparent&&m.material.opacity<.4)return;let _=m.geometry.attributes.position,x=new Float32Array(_.count*3);for(let b=0;b<_.count;b++)e.fromBufferAttribute(_,b).applyMatrix4(m.matrixWorld),t.expandByPoint(e),e.toArray(x,b*3);n.push([x,m.geometry.index?.array])});let r=t.getSize(new F),s=t.getCenter(new F),a=Math.max(r.x,r.z,r.y*.48)*1.55,o=192,l=new Float32Array(o*o).fill(1/0);for(let[m,_]of n){let x=_?.length??m.length/3;for(let b=0;b<x;b+=3){let y=[0,1,2].map(H=>{let E=3*(_?_[b+H]:b+H);return[(m[E]-s.x)/a*o+o/2,(m[E+2]-s.z)/a*o+o/2,m[E+1]-t.min.y]}),[[S,C,N],[w,G,D],[R,P,B]]=y,J=(G-P)*(S-R)+(R-w)*(C-P);if(!(Math.abs(J)<1e-6))for(let H=Math.max(0,Math.floor(Math.min(C,G,P)));H<=Math.min(o-1,Math.ceil(Math.max(C,G,P)));H++)for(let E=Math.max(0,Math.floor(Math.min(S,w,R)));E<=Math.min(o-1,Math.ceil(Math.max(S,w,R)));E++){let j=((G-P)*(E+.5-R)+(R-w)*(H+.5-P))/J,ot=((P-C)*(E+.5-R)+(S-R)*(H+.5-P))/J;if(j<0||ot<0||j+ot>1)continue;let nt=H*o+E;l[nt]=Math.min(l[nt],N*j+D*ot+B*(1-j-ot))}}}let c=()=>{let m=document.createElement("canvas");return m.width=m.height=o,m},h=c(),u=c(),d=h.getContext("2d"),f=u.getContext("2d");for(let[m,_,x]of[[.035,.33,1.65],[.15,.24,4.2],[.4,.15,7.3],[1,.08,10.5]]){let b=d.createImageData(o,o);for(let y=0;y<l.length;y++){let S=Math.max(0,1-l[y]/(a*m));b.data[y*4+3]=255*_*S}d.putImageData(b,0,0),f.filter="blur("+x+"px)",f.drawImage(h,0,0)}let g=new Pn(u),p=new Ii({map:g,transparent:!0,depthWrite:!1,toneMapped:!1}),v=new Xt(new en(a,a),p);return v.rotation.x=-Math.PI/2,v.position.set(s.x,t.min.y-4e-4,s.z),{mesh:v,dispose(){v.removeFromParent(),v.geometry.dispose(),p.dispose(),g.dispose()}}}var Yt=512,Vn=2*Math.PI,Qt=i=>Math.max(0,Math.min(1,i)),ul=i=>i*i*(3-2*i),Fh=new Map;function ir(i,t,e){let n=Math.imul(i+37,1597334677)^Math.imul(t+73,3812015801)^Math.imul(e,1103515245);return n=Math.imul(n^n>>>16,2246822519),((n^n>>>13)>>>0)/4294967296}function ni(i,t,e,n,r){let s=i*e,a=t*n,o=Math.floor(s),l=Math.floor(a),c=ul(s-o),h=ul(a-l),u=(d,f)=>ir(((o+d)%e+e)%e,((l+f)%n+n)%n,r);return(u(0,0)*(1-c)+u(1,0)*c)*(1-h)+(u(0,1)*(1-c)+u(1,1)*c)*h}function rr(){let i=document.createElement("canvas");return i.width=i.height=Yt,i}var Ts={timber:[.82,.0026,2,0],veneer:[.38,6e-4,.9,0],textile:[.88,8e-4,1.3,0],canvas:[.9,.0012,1.6,0],zinc:[.4,6e-4,1,.65],enamel:[.34,6e-4,1,.2],concrete:[.9,.0024,2.2,0],stone:[.88,.0028,2.4,0],glaze:[.18,5e-4,.75,.04],rubber:[.72,8e-4,1.15,0],bakelite:[.34,4e-4,.75,0],cabbage:[.32,9e-4,1.8,0],iron:[.62,.0018,2,.58]};function sm(i,t){let e=rr(),n=e.getContext("2d"),r=i.getContext("2d").getImageData(0,0,Yt,Yt).data,s=n.createImageData(Yt,Yt),a=s.data,o=(l,c)=>r[4*((c%Yt+Yt)%Yt*Yt+(l%Yt+Yt)%Yt)]/255;for(let l=0;l<Yt;l++)for(let c=0;c<Yt;c++){let h=o(c-1,l-1),u=o(c,l-1),d=o(c+1,l-1),f=o(c-1,l),g=o(c+1,l),p=o(c-1,l+1),v=o(c,l+1),m=o(c+1,l+1),_=d+2*g+m-(h+2*f+p),x=p+2*v+m-(h+2*u+d),b=-_*t,y=x*t,S=1,C=1/Math.hypot(b,y,S),N=4*(l*Yt+c);a[N]=Math.round((b*C*.5+.5)*255),a[N+1]=Math.round((y*C*.5+.5)*255),a[N+2]=Math.round((S*C*.5+.5)*255),a[N+3]=255}return n.putImageData(s,0,0),e}function am(i){if(Fh.has(i))return Fh.get(i);let t=rr(),e=rr(),n=rr(),r=rr(),s=rr(),a=[t,e,n,r,s],o=a.map(d=>d.getContext("2d")),l=o.map(d=>d.createImageData(Yt,Yt)),c=Object.keys(Ts).indexOf(i)+29;for(let d=0;d<Yt;d++)for(let f=0;f<Yt;f++){let g=f/Yt,p=d/Yt,v=ir(f,d,c),m=ni(g,p,6,8,c),_=ni(g,p,28,32,c+1),x=ni(g,p,96,88,c+2),b=ni(g,p,192,192,c+3),y=(m-.5)*.62+(_-.5)*.3+(x-.5)*.16+(b-.5)*.08,S=1-Math.min(1,Math.min(p,1-p)*15),C=1-Math.min(1,Math.min(g,1-g)*15),N=v-.5,w=1,G=.5,D=Ts[i][0],R=0,P=153,B=126,J=94,H=Ts[i][3];if(i==="timber"||i==="veneer"){let q=i==="timber"?g:p,X=i==="timber"?p:g,L=.03*Math.sin(Vn*X)+.014*Math.sin(Vn*(2*X+q)),Q=Math.exp(-((q-.4)**2/.012+(X-.43)**2/.009)),it=Math.pow(.5+.5*Math.sin(Vn*(q*(i==="veneer"?14:18)+18*L+.95*Q+.94*m)),3.5),T=Qt((ni(q+L,X,128,6,c)-.7)*4.2);i==="timber"?(w=1.04-it*.2-T*.36+y*.52+N*.08,G=.46+.22*it-.32*T+.12*x,R=Qt((m-.54)*2.2+S*.22)*.58,[P,B,J]=[122,126,82],D=Qt(.76+.18*_-it*.06)):(w=1.03-it*.14-T*.08+y*.24+N*.04,G=.48+.12*it-.06*T+.06*x,R=Qt((Math.max(S,C)*.65+_*.55-.92)*2.6)*.55,[P,B,J]=[206,166,112],D=Qt(.38+.12*_+R*.22))}else if(i==="textile"||i==="canvas"){let q=i==="canvas"?1:1.25,X=.5+.5*Math.sin(f*Math.PI*.55*q),L=.5+.5*Math.cos(d*Math.PI*.55*q),Q=(X-.5)*(L-.5)*2,it=Math.sin(Vn*(3*g+.18*Math.sin(Vn*p)+m*.28));w=1.01+y*.3+Q*.1+N*.04+it*(i==="canvas"?.07:.04),G=.48+Q*.3+.12*x+it*.06,R=.14*m+.15*S,[P,B,J]=i==="canvas"?[176,158,125]:[195,180,148],D=Qt(D+.1*(_-.5))}else if(i==="glaze"){let q=Math.sin(Vn*(p*34+.08*Math.sin(Vn*g)+.14*_)),X=ni(g,p,84,6,c+8);w=1.06+y*.46+q*.018+N*.04,R=Qt((p-.66)*4.2)*Qt((X*.48+x*.26+v*.26-.52)*6.5)*.55+Qt((v+.34*x-1.26)*6)*.24,[P,B,J]=[186,168,142],D=Qt(.38+.22*_+.35*R),G=.48+q*.03+X*.06+R*.14}else if(i==="rubber"){let q=Math.pow(.5+.5*Math.sin(Vn*(p*48+m*1.4)),12)*Qt((x-.45)*3),X=Qt((p-.68)*2.4+_*.6-.28);w=1.01+y*.36+N*.1,R=.3*X+.24*S*_+.12*q,[P,B,J]=[192,158,134],D=Qt(.68+.22*_+.12*R),G=.48+.08*x+q*.06-.06*Qt((.18-v)*4)}else if(i==="concrete"||i==="stone"){let q=Qt((.24-v)*4.5)*(.5+.5*x),X=ni(g,p,24,4,c+5);w=1.07+y*.74+N*.2-.24*q-(i==="concrete"?.1*Qt((X-.6)*3):0),R=Qt((_+.45*m-.86)*2.1)*.45,[P,B,J]=i==="stone"?[108,112,72]:[132,120,94],G=.46+x*.2+.22*_-.34*q,D=Qt(D+.1*(_-.5))}else if(i==="cabbage"){let q=Math.pow(.5+.5*Math.cos(Vn*(g*10+p*1.8+.28*m)),6),X=Qt((_*.44+v*.34+m*.22-.57)*5);w=1.1+y*.46-.14*q,R=X*(.38+.58*(1-p)),[P,B,J]=[164,42,16],G=.34+.34*q+.22*x+.22*X,D=Qt(.18+.22*_-.08*X)}else{let q=i==="iron"?.58:i==="zinc"?.74:i==="enamel"?.76:.9,X=Qt((.48*_+.34*x+.18*v+.36*Math.max(S,C*.5)-q)*6),L=Math.pow(.5+.5*Math.sin(Vn*(g*68+p*4+.34*m)),18)*Qt((_-.55)*3);if(w=1.02+y*(i==="bakelite"?.12:i==="enamel"?.18:i==="zinc"?.22:.32)+N*.04-L*.05,[P,B,J]=i==="bakelite"?[176,152,106]:i==="enamel"?[146,102,68]:[136,90,56],R=X*(i==="bakelite"?.22:.72),i==="enamel"){let it=Qt((Math.max(S,C*.6)+x*.5-.94)*4.5)*(1-X);H=Qt(.14+it*.86-X*.14),D=Qt(D+.1*(_-.5)+X*.38-it*.14)}else i==="zinc"||i==="iron"?(H=Qt(Ts[i][3]*(1-X*.76)+L*.2),D=Qt(D+.12*(_-.5)+X*.34-L*.1)):D=Qt(D+.1*(_-.5)+R*.24);G=.48+.08*x+R*.18-L*.12}let E=4*(d*Yt+f),j=l[0].data,ot=l[1].data,nt=l[2].data,V=l[3].data,Z=l[4].data;j[E]=j[E+1]=j[E+2]=Math.round(Math.min(255,199*w)),j[E+3]=255,ot[E]=ot[E+1]=ot[E+2]=Math.round(255*Qt(G)),ot[E+3]=255,nt[E]=nt[E+1]=nt[E+2]=Math.round(255*Qt(D)),nt[E+3]=255,V[E]=P,V[E+1]=B,V[E+2]=J,V[E+3]=Math.round(255*Qt(R)),Z[E]=Z[E+1]=Z[E+2]=Math.round(255*Qt(H)),Z[E+3]=255}if(o.forEach((d,f)=>d.putImageData(l[f],0,0)),["enamel","rubber","zinc","bakelite","veneer","iron"].includes(i)){let d=o[3],f=o[1],g=o[2],p=o[4],v=i==="rubber"?70:28;for(let m=0;m<v;m++){let _=ir(m,2,c)*Yt,x=ir(m,3,c)*Yt,b=3+Math.pow(ir(m,4,c),2.8)*24,y=(ir(m,5,c)-.5)*b*.55,S=(N,w,G)=>{N.strokeStyle=w,N.lineWidth=G,N.beginPath(),N.moveTo(_,x),N.quadraticCurveTo(_+b*.45,x+y*.7+1.2,_+b,x+y),N.stroke()},C=.5+ir(m,6,c)*.75;S(d,i==="rubber"?"rgba(220,185,160,.28)":i==="enamel"?"rgba(210,196,170,.24)":"rgba(199,181,150,.26)",C),S(f,"rgba(80,80,80,.28)",C),(i==="enamel"||i==="zinc"||i==="iron")&&(S(g,"rgba(95,95,95,.35)",C),S(p,"rgba(220,220,220,.50)",C))}}let h=sm(e,Ts[i][2]),u={albedo:t,relief:e,gloss:n,pigment:r,metal:s,normal:h};return Fh.set(i,u),u}function Es(i,t,e=!1){let n=new Pn(i);return n.colorSpace=e?Oe:Ni,n.anisotropy=8,n.wrapS=t?t.wrapS:an,n.wrapT=t?t.wrapT:an,t&&(n.repeat.copy(t.repeat),n.offset.copy(t.offset)),n}function At(i,t,{metalness:e,depth:n,flatShading:r,clearcoat:s,clearcoatRoughness:a,normalScale:o,age:l=0,fade:c=0}={}){let h=typeof i=="string"?new on({color:i,flatShading:r??!1}):i,u=h;r!==void 0?u.flatShading=r:typeof i=="string"&&(u.flatShading=!1),(t==="glaze"||s!==void 0)&&(u=new Le({color:h.color.clone(),map:h.map??null,side:h.side,flatShading:r??!1,transparent:h.transparent,opacity:h.opacity,depthWrite:h.depthWrite,metalness:t==="glaze"?.04:h.metalness??0,clearcoat:s??(t==="glaze"?.88:.45),clearcoatRoughness:a??(t==="glaze"?.13:.22),ior:1.52,envMapIntensity:t==="glaze"?1.35:1.15}));let d=u.map,f=am(t),g=rr(),p=g.getContext("2d");p.fillStyle="#"+u.color.getHexString(),p.fillRect(0,0,Yt,Yt),d&&p.drawImage(d.image,0,0,Yt,Yt);let v=p.getImageData(0,0,Yt,Yt),m=f.albedo.getContext("2d").getImageData(0,0,Yt,Yt).data;for(let x=0;x<v.data.length;x+=4){let b=m[x]/199;v.data[x]=Math.min(255,v.data[x]*b),v.data[x+1]=Math.min(255,v.data[x+1]*b),v.data[x+2]=Math.min(255,v.data[x+2]*b)}if(p.putImageData(v,0,0),p.drawImage(f.pigment,0,0),l>0||c>0){let x=p.getImageData(0,0,Yt,Yt),b=x.data,y=Qt(l),S=Qt(c),C=["iron","zinc","enamel"].includes(t),N=t==="veneer"||t==="timber",w=N?[200,167,122]:C&&t!=="enamel"?[122,111,98]:[239,230,207],G=C||N||t==="bakelite";for(let D=0;D<Yt;D++)for(let R=0;R<Yt;R++){let P=(D*Yt+R)*4,B=R/Yt,J=1-D/Yt,H=ni(B,J,18,12,67),E=G?Qt((H-1+.25*y)*28):0,j=.35*y*Qt(1-J/.2)*(.48+.52*H),ot=C?.3*y*Qt((ni(B,J,56,3,92)-.6)*3):0,nt=.299*b[P]+.587*b[P+1]+.114*b[P+2],V=S?1+.06*(2*H-1):1;for(let Z=0;Z<3;Z++){let q=(b[P+Z]*(1-S)+nt*S)*V;q=q*(1-E)+w[Z]*E,q*=1-j*(1-[107,90,67][Z]/255),b[P+Z]=q*(1-ot)+[138,75,42][Z]*ot}}p.putImageData(x,0,0)}u.color.set(16777215),u.map=Es(g,d,!0),u.bumpMap=Es(f.relief,d),u.normalMap=Es(f.normal,d);let _=o??(n?n*320:.65);return u.normalScale=new bt(_,_),u.roughnessMap=Es(f.gloss,d),u.roughness=1,u.bumpScale=n??Ts[t][1],["enamel","zinc","iron"].includes(t)?(u.metalnessMap=Es(f.metal,d),u.metalness=e??(t==="enamel"?.58:t==="zinc"?.75:.68)):e!==void 0&&(u.metalness=e),u.userData.surface=t,u}function dl(i){let t=rr(),e=t.getContext("2d"),n=e.createImageData(Yt,Yt),r=n.data;for(let o=0;o<Yt;o++)for(let l=0;l<Yt;l++){let c=o/(Yt-1),h=l/(Yt-1)*2-1,u=l/Yt,d=o/Yt,f=ni(u,d,6,8,i+22),g=ni(u,d,32,38,i),p=ir(l,o,i),v=Math.abs(h+.035*Math.sin(c*9+i)),m=ul(Qt((c-.67)/.07)),_=Math.pow(.5+.5*Math.cos(Vn*(v*3.1-c*6+.34*f)),8),x=Qt((v-.35+.24*ul(Qt((c-.52)/.16)))*16),b=.5+.5*Math.sin(Vn*(h*3.2+c*1.4+.42*f)),y=x*Qt((f*.38+g*.24+b*.2+.26)*2.4-.54);y*=1-m*(.78+.2*g);let S=y*Qt((p+.42*g-1.08)*4.5),C=Qt((c-.7)/.3),N=[239+(125+44*C-239)*m,230+(154+30*C-230)*m,204+(60+30*C-204)*m],w=[158+30*f,42+18*g,23+10*g],G=1-.15*b**5*(.24+.76*c),D=4*(o*Yt+l);for(let R=0;R<3;R++){let P=N[R]*(.88+.15*g+.11*_);r[D+R]=Math.min(255,(P*(1-y)+w[R]*y)*(1-.28*S)*G)}r[D+3]=255}e.putImageData(n,0,0);let s=Es(t,null,!0),a=At(new on({map:s,side:pe,flatShading:!1}),"cabbage",{clearcoat:.35,clearcoatRoughness:.38,normalScale:.78});return s.dispose(),a}var Ct=Math.PI*2,$d=i=>Math.max(0,Math.min(1,i)),Ot=i=>(i=$d(i),i*i*(3-2*i));var mt=(i,t,e)=>$d((i-t)/(e-t)),ws=i=>i**3,De=i=>1-(1-i)**3,Rr=(i,t=1.70158)=>1+(t+1)*(i-1)**3+t*(i-1)**2,yn=(i,t=3,e=5)=>Math.exp(-e*i)*Math.cos(Ct*t*i),te=i=>4*i*(1-i),ke=(i,t)=>Math.sin(Ct*t*i),Oh=i=>new F(...i),Pt=(i,t={})=>new on({color:i,roughness:.76,flatShading:!1,...t});function ge(i,t,e=0,n=0,r=0){let s=new ze;return s.name=t,s.position.set(e,n,r),i.add(s),s}function Ae(i,t,e,n=0,r=0,s=0){let a=new Xt(t,typeof e=="object"?e:Pt(e));return a.position.set(n,r,s),a.castShadow=!0,a.receiveShadow=!0,a.name=i.name+"-surface-"+(i.children.length+1),i.add(a),a}var Re=(i,t,e,n,r,s=0,a=0,o=0)=>Ae(i,new In(t,e,n),r,s,a,o);function Nt(i,t,e,n,r,s,a=0,o=0,l=0,c=3){let h=Math.min(r,t*.35,e*.35,n*.35),u=Math.max(1e-4,t-2*h),d=Math.max(1e-4,e-2*h),f=Math.max(1e-4,n-2*h),g=new dn,p=u/2,v=d/2;g.moveTo(-p,-v),g.lineTo(p,-v),g.lineTo(p,v),g.lineTo(-p,v),g.closePath();let m=new vn(g,{depth:f,bevelEnabled:!0,bevelThickness:h,bevelSize:h,bevelSegments:c,curveSegments:c});m.translate(0,0,-f/2),m.computeVertexNormals();let _=m.attributes.position,x=m.attributes.normal,b=m.attributes.uv;for(let y=0;y<_.count;y++){let S=_.getX(y),C=_.getY(y),N=_.getZ(y),w=Math.abs(x.getX(y)),G=Math.abs(x.getY(y)),D=Math.abs(x.getZ(y));w>=G&&w>=D?b.setXY(y,N/n+.5,C/e+.5):G>=w&&G>=D?b.setXY(y,S/t+.5,N/n+.5):b.setXY(y,S/t+.5,C/e+.5)}return b.needsUpdate=!0,Ae(i,m,s,a,o,l)}var Mt=(i,t,e,n,r,s=0,a=0,o=0,l=24)=>Ae(i,new bn(t,e,n,l),r,s,a,o);function ee(i,t,e,n,r,s=0,a=0,o=0,l=24,c=14){let h=Ae(i,new Qn(1,l,c),r,s,a,o);return h.scale.set(t/2,e/2,n/2),h}function It(i,t,e,n,r,s=12,a=n){let o=Oh(t),l=Oh(e),c=l.clone().sub(o),h=o.clone().lerp(l,.5),u=Mt(i,a,n,c.length(),r,h.x,h.y,h.z,s);return u.quaternion.setFromUnitVectors(new F(0,1,0),c.normalize()),u}function me(i,t,e,n,r=24,s=10){return Ae(i,new kn(new Ki(t.map(Oh)),r,e,s,!1),n)}var ye=(i,t,e,n=36,r=0,s=0,a=0)=>Ae(i,new os(t.map(o=>new bt(...o)),n),e,r,s,a),se=(i,t,e,n,r=0,s=0,a=0,o=36,l=12)=>Ae(i,new di(t,e,l,o),n,r,s,a);function xe(i,t=512){let e=document.createElement("canvas");e.width=e.height=t,i(e.getContext("2d"),t);let n=new Pn(e);return n.colorSpace=Oe,n.anisotropy=8,n}function Qd(){return xe((i,t)=>{i.fillStyle="#c94a71",i.fillRect(0,0,t,t);for(let n=0;n<160;n++){let r=n*193%499/499*t,s=n*317%503/503*t,a=16+n%5*9;i.fillStyle=n%2?"rgba(235,112,148,.07)":"rgba(145,35,72,.06)",i.beginPath(),i.arc(r,s,a,0,Ct),i.fill()}let e=t/256;for(let[n,r,s,a]of[[42,56,33,.3],[164,144,37,1.2],[214,34,25,.7],[48,205,29,1.5]]){i.save(),i.translate(n*e,r*e),i.rotate(a);let o=s*e;for(let[l,c,h]of[[o*.94,o*.75,-.7],[-o*.9,-o*.73,-.6]])i.fillStyle="#6c8c5e",i.beginPath(),i.ellipse(l,c,o*.32,o*.72,h,0,Ct),i.fill();for(let l=0;l<5;l++)i.rotate(Ct/5),i.fillStyle="#f0e9d6",i.beginPath(),i.ellipse(0,-o*.54,o*.4,o*.58,0,0,Ct),i.fill();i.fillStyle="#deb442",i.beginPath(),i.arc(0,0,o*.26,0,Ct),i.fill(),i.restore()}},512)}function pl(i,t,e,n=24,r=s=>s/(t.length-1)){let s=[],a=[],o=[];t.forEach(([c,h,u,d=0,f=0],g)=>{for(let p=0;p<=n;p++){let v=p/n*Ct;if(s.push(d+h*Math.sin(v),c,f+u*Math.cos(v)),a.push(p/n,r(g)),g&&p){let m=g*(n+1)+p;o.push(m-n-2,m-n-1,m,m-n-2,m,m-1)}}});let l=new ce;return l.setIndex(o),l.setAttribute("position",new Ft(s,3)),l.setAttribute("uv",new Ft(a,2)),l.computeVertexNormals(),Ae(i,l,e)}function he(i,t=.07){i.material=i.material.clone();let e=i.geometry,n=e.attributes.position,r=[];for(let s=0;s<n.count;s++){let a=n.getX(s),o=n.getY(s),l=n.getZ(s),c=.5+.35*Math.sin(a*113+o*71+l*53)+.15*Math.cos(a*23-o*47+l*89),h=1-t*c;r.push(h,h,h)}e.setAttribute("color",new Ft(r,3)),i.material.vertexColors=!0}var Kd=new WeakMap;function Ce(i,t={}){let e=new ze;e.name=i;let n=ge(e,"motion"),r={};function s(o,l=n,c=0,h=0,u=0){return r[o]=ge(l,o,c,h,u)}function a(o,l){let c=[],h=new Set,u=new Set,d=new Set,f=0;e.traverse(C=>{if(C!==e&&C.isGroup&&c.push([C,C.position.clone(),C.quaternion.clone(),C.scale.clone()]),!!C.isMesh){h.add(C.geometry),f+=(C.geometry.index?.count??C.geometry.attributes.position.count)/3;for(let N of[].concat(C.material)){u.add(N);for(let w of Object.values(N))w?.isTexture&&d.add(w)}}});let g=0,p=null,v=null,m=!1,_=0;function x(C,N,w){for(let[G,D,R,P]of c)G.position.copy(D),G.quaternion.copy(R),G.scale.copy(P);l(C,N,w),n.position.y+=_}let b={root:e,parts:r,triangles:f,idleEnabled:t.idle!==!1,update(C){m||!Number.isFinite(C)||C<0||(b.idleEnabled&&p===null&&(g+=C),p!==null&&(p+=C,p>=o&&(p=null,v?.(),v=null)),x(b.idleEnabled&&p===null?g:0,p===null?0:p/o,p!==null))},playGag(){if(m)return Promise.resolve();v?.(),p=0,g=0;let C=new Promise(N=>{v=N});return b.update(0),C},dispose(){Kd.delete(b),m=!0,v?.(),v=null,e.removeFromParent();for(let C of[...h,...u,...d])C.dispose()}};e.userData.sculptRuntime={parts:Object.keys(r),front:"+Z",metersPerUnit:1},b.update(0),e.updateMatrixWorld(!0);let y=new F,S=1/0;return e.traverseVisible(C=>{if(!C.isMesh)return;let N=C.geometry.attributes.position;for(let w=0;w<N.count;w++)S=Math.min(S,y.fromBufferAttribute(N,w).applyMatrix4(C.matrixWorld).y)}),_=Number.isFinite(S)?-S:0,Kd.set(b,C=>{let N=new je,w=1/0;try{for(let G=0;G<=C;G++)x(0,G/C,!0),e.updateWorldMatrix(!0,!0),N.makeEmpty(),e.traverseVisible(D=>{if(!D.isMesh)return;let R=D.geometry.attributes.position;for(let P=0;P<R.count;P++)N.expandByPoint(y.fromBufferAttribute(R,P).applyMatrix4(D.matrixWorld))}),w=Math.min(w,N.min.y),N.min.y<-.002&&console.warn(i,"below ground at",G/C,N.min.y)}finally{b.update(0),e.updateWorldMatrix(!0,!0)}return w}),console.info(i,f,"triangles"),b.update(0),b}return{root:e,stage:n,parts:r,part:s,finish:a}}function tp(i={}){let{stage:t,parts:e,part:n,finish:r}=Ce("mompe",i),s=i.proportions!=="metric",a=Qd();a.wrapT=a.wrapS=an,a.repeat.set(1.45,1.45);let o=At(Pt("#ffffff",{map:a,side:pe,flatShading:!1}),"textile",{normalScale:.35,fade:.2}),l=At(Pt("#b83e64",{side:pe,flatShading:!1}),"textile",{normalScale:.42}),c=At("#9a7751","timber",{normalScale:.65,flatShading:!0,age:.55,fade:.16}),h=At("#c49f72","timber",{normalScale:.4}),u=At("#b39a6d","canvas",{normalScale:.55}),d=At("#9f937d","stone",{flatShading:!0,normalScale:.65}),f=Pt("#7e894c",{roughness:.82});for(let[E,j]of[["L",-.64],["R",.64]]){let ot=n("post"+E,t,j),nt=Mt(ot,.072,.088,1.6,c,0,.8,0,9),V=nt.geometry.attributes.position;for(let X=0;X<V.count;X++){let L=V.getX(X),Q=V.getZ(X),it=1+.08*Math.sin(4*Math.atan2(Q,L)+V.getY(X)*3);V.setXYZ(X,L*it,V.getY(X),Q*it)}nt.geometry.computeVertexNormals();for(let X=0;X<5;X++){let L=X*2.4;ee(ot,.045,.064,.034,"#6f7a3c",.078*Math.sin(L),.07+X*.073,.078*Math.cos(L),7,4)}nt.rotation.z=j*.045,he(nt,.14);for(let[X,L,Q]of[[.68,1,.018],[1.06,-1,.016]])ee(ot,Q*2.1,Q*1.8,Q*2,"#7b5d40",L*.075,X,.012,10,6);let Z=-j*.045*.72;for(let X=0;X<3;X++){let L=Ae(ot,new di(.082,.014,10,24),u,Z,1.46+X*.024,0);L.rotation.x=Math.PI/2+(X-1)*.04}let q=Math.sign(j);me(ot,[[Z+q*.065,1.48,.042],[Z+q*.09,1.43,.056],[Z+q*.104,1.35,.04]],.0095,u,10,7),me(ot,[[Z+q*.055,1.46,.052],[Z+q*.075,1.4,.066],[Z+q*.084,1.33,.058]],.008,u,10,7);for(let X=0;X<6;X++){let L=X*Ct/6+(j<0?.2:.8),Q=.092+X%2*.024,it=ee(ot,.078+X%3*.02,.048+X%2*.016,.07,d,Q*Math.cos(L),.024,Q*Math.sin(L),7,4);it.rotation.y=L}for(let X=0;X<7;X++){let L=X*.85+(j<0?0:1.2),Q=.074*Math.cos(L),it=.074*Math.sin(L);It(ot,[Q,.01,it],[Q*1.45,.085+X%3*.026,it*1.45],.008,f,5,.001)}}let g=n("line",t,0,1.51),p=E=>-.133*(1-(E/.67)**2);for(let E of[0,Math.PI]){let j=Array.from({length:101},(ot,nt)=>{let V=-.67+1.34*nt/100,Z=V*8*Ct+E;return[V,p(V)+.005*Math.cos(Z),.005*Math.sin(Z)]});me(g,j,.006,u,120,5)}for(let E of[-.42,.4]){let j=p(E);It(g,[E,j,0],[E-.014,j-.028,.006],.0024,u,4,6e-4),It(g,[E,j,0],[E+.016,j-.024,-.005],.0024,u,4,6e-4)}let v=s?.24:.202,m=p(v),_=n("pants",g,v,m),x=ge(_,"waist",-v/(s?1.34:1),-.002);_.scale.set(s?1.34:1,s?1.36:1,1),e.pants.waist=x;let b=pl(x,[[-.052,.25,.086],[-.038,.258,.092],[-.022,.254,.088],[-.006,.26,.091],[.004,.248,.084]],l,40),y=At(Pt("#e3a7b9",{side:pe}),"textile",{normalScale:.25}),S=pl(x,[[-.048,.23,.076],[-.002,.236,.078]],y,32),C=b.geometry.attributes.position;for(let E=0;E<C.count;E++){let j=Math.atan2(C.getX(E)/.248,C.getZ(E)/.09),ot=1+.042*Math.cos(j*24)+.012*Math.sin(j*9);C.setXYZ(E,C.getX(E)*ot,C.getY(E)+.004*Math.sin(j*12),C.getZ(E)*ot*(1-Ot((C.getY(E)+.052)/.056)*.94))}b.geometry.computeVertexNormals();let N=S.geometry.attributes.position;for(let E=0;E<N.count;E++)N.setZ(E,N.getZ(E)*(1-.94*Ot((N.getY(E)+.052)/.056)));S.geometry.computeVertexNormals();let w=[],G=[],D=.89,R=6,P=28;for(let[E,j]of[["L",-1],["R",1]]){let Z=function(q,X){let L=Ot((q-.14)/.42),Q=Ot((q-.78)/.22),it=Math.sin(Math.PI*Math.pow(q,.92)),T=.1+.065*it-.032*Q,A=.118+.05*L+.014*Math.sin(q*2.4),W=Math.sin(X),z=Math.cos(X),M=Math.cos(7*X+2*q+j*.6),I=(.018*(1-Ot(q/.3))+.018*Q+.01)*M+.006*Math.cos(4*X-5*q),Y=j*.125+W*.124,O=j*W<0?.72:1+.4*it*L,K=j*A+W*(T+I)*O,at=Y*(1-L)+K*L,tt=z*(.085+.055*it+I*(.5+.5*L))*(1-.36*Q),st=.008*Math.sin(6*X+q*7+j)*Math.sin(Math.PI*q);return[at,-.044-D*q+st,tt]},ot=[],nt=[],V=x;for(let q=0;q<R;q++){let X=j*.138,L=ge(V,"leg"+E+q,q?0:X,q?-D/R:-.044,0),Q=[],it=[],T=[];for(let z=0;z<4;z++){let M=(q+z/3)/R;for(let I=0;I<=P;I++){let Y=Math.PI+I*Ct/P,[O,K,at]=Z(M,Y);if(Q.push(O-X,K+.044+q*D/R,at),it.push(.5+O/.52+.035*Math.sin(2*Y),1+K/.56),z&&I){let tt=z*(P+1)+I;T.push(tt-P-2,tt,tt-P-1,tt-P-2,tt-1,tt)}}}let A=new ce;A.setIndex(T),A.setAttribute("position",new Ft(Q,3)),A.setAttribute("uv",new Ft(it,2)),A.computeVertexNormals();let W=Ae(L,A,o);if(nt.push(W),W.frustumCulled=!1,q===R-1){let z=pl(L,[[0,.07,.054],[-.025,.073,.056],[-.05,.07,.054]],l,48);z.position.set(j*(.03+.014*Math.sin(2.4)),-D/R+.018,0);let M=z.geometry.attributes.position;for(let Y=0;Y<M.count;Y++){let O=Math.atan2(M.getX(Y),M.getZ(Y)),K=1+.055*Math.cos(O*22);M.setXYZ(Y,M.getX(Y)*K,M.getY(Y),M.getZ(Y)*K)}z.geometry.computeVertexNormals();let I=Mt(L,.06,.056,.03,y,j*(.03+.014*Math.sin(2.4)),-D/R+.002,0,20);I.scale.z=.78}ot.push(L),V=L}_["leg"+E]=ot,w.push(ot),G.push(nt)}let B=[];for(let[E,j]of[["L",-v],["R",v]]){let ot=n("pin"+E,g,j,m,0);for(let V of[-.009,.009]){let Z=ge(ot,"jaw",0,.026,0);E==="L"&&B.push(Z);let q=Nt(Z,.03,.122,.016,.003,h,0,-.001,V,2);q.rotation.x=V*7.5,Re(Z,.026,.016,.004,"#8f6e49",0,-.042,V*.45)}let nt=Mt(ot,.012,.012,.036,"#7a7368",0,.026,.002,14);nt.rotation.z=Math.PI/2;for(let V of[-.017,.017])se(ot,.012,.0025,"#635d53",V,.026,.002,16,6).rotation.y=Math.PI/2,me(ot,[[V,.034,.008],[V,.016,.014],[V,-.002,.01]],.0022,"#635d53",8,5)}function J(E){return De(mt(E,.12,.32))*(1-Ot(mt(E,.4,.64)))}let H=[.35,.3,.28,.25,.22,.2];return r(2.5,(E,j,ot)=>{let nt=J(j)-.07*te(mt(j,0,.12)),V=De(mt(j,.24,.34))*(1-Ot(mt(j,.6,.83))),Z=ot?0:Math.min(1,E*3);g.rotation.x=.12*nt+.02*Z*ke(E,.58),_.rotation.z=.49*V,w.forEach((L,Q)=>L.forEach((it,T)=>{let A=j-.06*T,W=J(A)-.07*te(mt(A,0,.12));it.rotation.x=H[T]*W+(.05+.04*T)*W*ke(j*2.5-T*.09,3)+.018*Z*ke(E-T*.12+Q*.7,.57)}));let q=new F;G.forEach((L,Q)=>{for(let it=0;it<L.length-1;it++){let T=L[it].geometry.attributes.position,A=L[it+1].geometry.attributes.position,W=w[Q][it+1];W.updateMatrix();for(let z=0;z<=P;z++)q.fromBufferAttribute(A,z).applyMatrix4(W.matrix),T.setXYZ(3*(P+1)+z,q.x,q.y,q.z);T.needsUpdate=!0,L[it].geometry.computeVertexNormals(),L[it].geometry.computeBoundingSphere()}}),e.pinL.position.y=m+.06*V,e.pinL.rotation.z=.6*V;let X=.1*te(mt(j,.83,.862));e.pinL.scale.set(1+X/2,1-X,1+X/2),B.forEach((L,Q)=>L.rotation.x=(Q?1:-1)*.35*V)})}function ep(i={}){let{stage:t,parts:e,part:n,finish:r}=Ce("walker-cart",i),s=n("body",t,0,.155),a=At("#a9a8a0","zinc",{age:.6,fade:.16,metalness:.46,normalScale:.3}),o=At("#8f8e86","iron",{age:.6,metalness:.5,normalScale:.35}),l=At("#433f3a","rubber",{normalScale:.4}),c=At("#855e42","rubber",{normalScale:.35}),h=At("#ad905e","zinc",{metalness:.65,normalScale:.25});function u(L,Q,it,T,A,W,z,M){let I=Math.min(.028,it*.42),Y=new dn,O=Q/2-I,K=T/2-I;Y.moveTo(-O+I,-K),Y.lineTo(O-I,-K),Y.quadraticCurveTo(O,-K,O,-K+I),Y.lineTo(O,K-I),Y.quadraticCurveTo(O,K,O-I,K),Y.lineTo(-O+I,K),Y.quadraticCurveTo(-O,K,-O,K-I),Y.lineTo(-O,-K+I),Y.quadraticCurveTo(-O,-K,-O+I,-K);let at=new vn(Y,{depth:Math.max(.004,it-2*I),bevelEnabled:!0,bevelSize:I,bevelThickness:I,bevelSegments:4,curveSegments:6});at.rotateX(-Math.PI/2),at.translate(0,-it/2+I,0),at.computeVertexNormals();let tt=at.attributes.uv,st=at.attributes.position;for(let lt=0;lt<st.count;lt++)tt.setXY(lt,st.getX(lt)/Q+.5+.08*st.getY(lt)/it,.5+st.getZ(lt)/T);let $=new Xt(at,M);return $.position.set(A,W,z),$.name=L.name+"-upholstery",$.castShadow=$.receiveShadow=!0,L.add($),$}let d=xe((L,Q)=>{L.fillStyle="#34426b",L.fillRect(0,0,Q,Q);let it=Q/256;for(let[T,A,W,z]of[[60,82,34,.18],[180,162,36,1.05],[220,44,24,.75],[46,214,28,1.45]]){L.save(),L.translate(T*it,A*it),L.rotate(z);let M=1.2*W*it;L.strokeStyle="#7a8656",L.lineWidth=3.2*it,L.beginPath(),L.moveTo(0,0),L.quadraticCurveTo(M*.65,M*.65,M*1.15,M*1.05),L.stroke(),L.fillStyle="#7c8856",L.beginPath(),L.ellipse(M*.92,M*.74,13*it,31*it,-.75,0,Ct),L.fill(),L.beginPath(),L.ellipse(M*.45,M*1.04,12*it,26*it,.35,0,Ct),L.fill(),L.fillStyle="#b9ab8a";for(let I=0;I<5;I++)L.rotate(Ct/5),L.beginPath(),L.ellipse(0,-M*.5,M*.42,M*.48,0,0,Ct),L.fill();L.fillStyle="#8d8063",L.beginPath(),L.arc(0,0,6.2*it,0,Ct),L.fill(),L.restore()}},512),f=At(Pt("#ffffff",{map:d}),"canvas",{normalScale:.42,fade:.2}),g=At("#2b334f","canvas",{normalScale:.35});for(let L of[-.188,.206])Nt(s,.472,.258,.018,.006,f,0,.167,L,2);for(let L of[-.228,.228])Nt(s,.018,.258,.396,.006,f,L,.167,.009,2);Re(s,.462,.018,.402,g,0,.042,.009),Re(s,.438,.01,.378,"#3a415b",0,.052,.009);let p=n("basketContents",s,0,.058,.009),v=At("#8da356","cabbage",{normalScale:.55});ee(p,.18,.13,.15,v,-.09,.075,-.06,14,10);let m=Mt(p,.04,.034,.18,"#ece5ce",.08,.055,-.08,16);m.rotation.z=1.18,m.rotation.y=.3;let _=Mt(p,.04,.028,.045,"#7da350",.015,.082,-.06,14);_.rotation.z=1.18,_.rotation.y=.3,Nt(p,.16,.09,.13,.01,At("#b99768","canvas",{normalScale:.6}),.09,.05,.07,2),Nt(p,.15,.055,.12,.014,At("#8f4a53","textile",{normalScale:.5}),-.08,.035,.09,2);let x=new Le({color:"#c43928",roughness:.28,clearcoat:.55}),b=new Le({color:"#df6d26",roughness:.32,clearcoat:.45});ee(p,.075,.072,.075,x,-.08,.09,.09,12,8),ee(p,.072,.07,.072,x,-.01,.085,.11,12,8),ee(p,.068,.056,.068,b,.07,.105,.06,12,8);for(let L of[-.24,.24]){let Q=Nt(s,.018,.142,.235,.007,f,L,.146,.015,2);Q.rotation.z=Math.sign(L)*.05,me(s,[[L,.215,-.105],[L+.006*Math.sign(L),.211,0],[L,.215,.135]],.006,f,10,6)}let y=n("lid",s,0,.304,-.194);u(y,.496,.062,.436,0,0,.212,f),Nt(y,.44,.012,.38,.003,g,0,-.027,.212,1),It(y,[-.2,-.028,.025],[.2,-.028,.025],.009,o,10),Nt(y,.046,.078,.016,.004,c,0,-.022,.432,2),Mt(y,.01,.01,.01,h,0,-.038,.441,14).rotation.x=Math.PI/2;for(let L of[-.248,.248])It(s,[L,0,.218],[L,.592,-.198],.0145,a,12),It(s,[L,0,-.22],[L,.246,.174],.0135,a,12),Nt(s,.028,.028,.028,.004,o,L,.244,.172,2),It(s,[L,.018,-.252],[L,.018,.244],.0145,a,12),Nt(s,.034,.034,.034,.005,o,L,.018,.22,2),Nt(s,.032,.032,.032,.005,o,L,.018,-.216,2);for(let L of[-.21,.228])It(s,[-.248,.034,L],[.248,.034,L],.0145,a,12);let S=n("handle",s);me(S,[[-.248,.018,-.216],[-.242,.31,-.135],[-.236,.645,-.238],[-.19,.69,-.245],[0,.69,-.245],[.19,.69,-.245],[.236,.645,-.238],[.242,.31,-.135],[.248,.018,-.216]],.0165,a,44,12);for(let L of[-.108,.108])It(S,[L-.088,.69,-.245],[L+.088,.69,-.245],.025,l,16),se(S,.025,.003,l,L-.086,.69,-.245,16,8).rotation.y=Math.PI/2,se(S,.025,.003,l,L+.086,.69,-.245,16,8).rotation.y=Math.PI/2;let C=u(S,.416,.172,.05,0,.498,-.174,f);C.rotation.x=-.16;for(let L of[-.222,.222]){Nt(S,.038,.092,.048,.006,o,L,.492,-.186,2);let Q=Mt(S,.012,.012,.014,o,L*1.08,.492,-.186,8);Q.rotation.z=Math.PI/2}let N=At("#79786f","textile");for(let L of[-1,1])me(s,[[L*.232,.043,.202],[L*.236,.102,.208],[L*.236,.268,.208],[L*.228,.292,.203]],.004,N,10,6);let w=At("#6a655c","rubber",{age:.32}),G=[];for(let[L,Q,it,T]of[["FL",-.244,.224,!0],["FR",.244,.224,!0],["BL",-.248,-.214,!1],["BR",.248,-.214,!1]]){let A=T?.08:.105,W=n("wheel"+L,t,Q,A,it),z=ge(W,"spin");if(W.spin=z,T){Mt(W,.026,.026,.022,o,0,.095,-.018,16);for(let O of[-1,1])It(W,[O*.028,0,0],[O*.024,.086,-.018],.0095,a,8);Nt(W,.064,.015,.034,.004,a,0,.085,-.018,2)}else for(let O of[-1,1])It(W,[O*.027,0,0],[O*.023,.082,0],.0095,a,8);let M=Mt(z,A,A,T?.044:.05,w,0,0,0,28);M.material=[w,l,l],M.rotation.z=Math.PI/2;let I=Mt(z,A*.56,A*.56,T?.048:.054,"#635f56",0,0,0,20);I.rotation.z=Math.PI/2,Mt(z,.019,.019,T?.056:.062,h,0,0,0,14).rotation.z=Math.PI/2;let Y=T?4:5;for(let O=0;O<Y;O++){let K=O*Ct/Y;for(let at of[-1,1])It(z,[at*.025,0,0],[at*.025,A*.56*Math.cos(K),A*.56*Math.sin(K)],.0058,"#7f796d",6)}G.push({swivel:W,R:A})}let D=n("bundle",y,0,.03,.215),R=xe((L,Q)=>{L.fillStyle="#b08f63",L.fillRect(0,0,Q,Q),L.fillStyle="#6f6a3a";for(let it=0;it<Q;it+=Q/7)L.fillRect(it,0,3,Q),L.fillRect(0,it,Q,3),L.fillRect(it+7,0,1,Q),L.fillRect(0,it+7,Q,1);L.fillStyle="rgba(155,134,98,.18)";for(let it=0;it<Q;it+=4)L.fillRect(0,it,Q,1.3)},512);R.center.set(.5,.5),R.rotation=.36;let P=At(Pt("#ffffff",{map:R}),"canvas",{normalScale:.35,flatShading:!0,fade:.16}),B=i.proportions==="metric"?.345:.365,J=ee(D,B,.19,.278,P,0,.084,0,14,9),H=J.geometry.attributes.position;for(let L=0;L<H.count;L++){let Q=H.getX(L),it=H.getY(L),T=H.getZ(L),A=Math.atan2(T,Q),z=1+(.1*Math.cos(7*A+it*2.8)+.045*Math.sin(11*A))*(.42+.58*it)+.075*Math.sin(Q*17+it*11+T*5);H.setXYZ(L,Q*z,it*(1-.08*Math.max(0,it)),T*z)}J.geometry.computeVertexNormals();let E=ee(D,.076,.052,.068,P,0,.165,.004,16,10);E.rotation.y=.22;for(let L of[-1,1]){let Q=ee(D,.09,.024,.07,P,L*.051,.17,-.01,18,10);Q.rotation.z=L*.16,Q.rotation.y=-L*.34,Q.rotation.x=-.08,me(D,[[L*.018,.142,.016],[L*.062,.122,.052],[L*.104,.088,.076]],.008,P,10,6)}let j=e.onions=[],ot=Pt("#f3efd8",{roughness:.58}),nt=Pt("#e8e7c5",{roughness:.55}),V=Pt("#8fb053",{roughness:.5}),Z=Pt("#486830",{roughness:.48}),q=Pt("#d8ceb0",{roughness:.75});for(let L=0;L<3;L++){let Q=ge(D,"onion"+L,.009,.159,.012-L*.012),it=[0,0,0],T=ee(Q,.03,.024,.024,ot,it[0],it[1],it[2],12,8);T.rotation.z=.45;for(let z=0;z<7;z++){let M=z*Ct/7,I=.0075;me(Q,[[it[0]-.008,it[1]-.004,it[2]],[it[0]-.026,it[1]-.012+.006*Math.sin(M),it[2]+I*Math.cos(M)],[it[0]-.044,it[1]-.022+.008*Math.cos(M),it[2]+I*1.3*Math.sin(M)]],.0014,q,6,5)}let A=[.065,.034,-.005],W=[.105,.054,-.008];It(Q,it,A,.0105,nt,12,.0115),It(Q,A,W,.01,V,12,.0105);for(let z=0;z<3;z++){let M=(z-1)*.012,I=(z-1)*.013,Y=[.225+L*.012+z*.008,.105+L*.018+M,-.018+I];It(Q,W,Y,.0095,Z,10,.004),ee(Q,.005,.006,.006,"#2d421d",Y[0],Y[1],Y[2],6,4)}j.push(Q)}function X(L){return L<.1?L*L/(2*.1*(1-.1)):L>1-.1?1-(1-L)**2/(2*.1*(1-.1)):(L-.1/2)/(1-.1)}return r(2,(L,Q)=>{let it=-.03*Ot(mt(Q,0,.1))+1.03*ws(mt(Q,.1,.4))-X(mt(Q,.7,.95)),T=De(mt(Q,.4,.43))*(1-Ot(mt(Q,.45,.57))),A=te(mt(Q,.22,.31))+.55*te(mt(Q,.31,.4)),W=.025*A,z=-.248;t.rotation.order="ZXY",t.rotation.z=W,t.rotation.x=.08*T;let M=t.rotation.x,I=.224,Y=I*Math.sin(M);t.position.set(z*(1-Math.cos(W))-Y*Math.sin(W),-z*Math.sin(W)+Y*Math.cos(W)+.008*A,it+I*(1-Math.cos(M)));let O=mt(Q,.43,.69);G.forEach(({swivel:tt,R:st},$)=>{tt.spin.rotation.x=it/st,$<2&&(tt.rotation.y=($?1:-1)*.25*De(mt(Q,.4,.43))*yn(O,3,4)*(1-Ot(O)))});let K=De(mt(Q,.4,.44))*(1-Ot(mt(Q,.44,.51)));y.rotation.x=-.45*K-.12*te(mt(Q,.51,.57))-.04*te(mt(Q,.57,.62)),p.rotation.z=.035*A;let at=De(mt(Q,.4,.43))*yn(O,2.5,4)*(1-Ot(O));j.forEach(tt=>{tt.rotation.y=-.9*at})})}function Bh(i,t=1){let n=document.createElement("canvas");n.width=n.height=512;let r=n.getContext("2d"),s=r.createImageData(512,512),a=s.data,o=h=>Math.max(0,Math.min(1,h));for(let h=0;h<512;h++)for(let u=0;u<512;u++){let d=h/511,f=u/511*2-1,g=Math.sin(d*18+f*5+i)*.5+.5,p=o(1-Math.abs(f)/(.66-.36*d)),v=o((d-.16)*1.5)*o(Math.abs(f)*1.35+.24*g-.36)*1.45,m=o((d-.35)*2)*(1-p*.62),_=245-10*m+5*p,x=234-14*m*t+8*p,b=182-72*m*t+30*p,y=156+32*g,S=24+16*g,C=10,N=Math.min(.9,v*(.95-.25*t)),w=1-.15*Math.pow(Math.sin(f*15+d*10+i)*.5+.5,4),G=4*(h*512+u);a[G]=Math.min(255,(_*(1-N)+y*N)*w),a[G+1]=Math.min(255,(x*(1-N)+S*N)*w),a[G+2]=Math.min(255,(b*(1-N)+C*N)*w),a[G+3]=255}r.putImageData(s,0,0);let l=new Pn(n);l.colorSpace=Oe;let c=At(new on({map:l,side:pe,flatShading:!1}),"cabbage",{clearcoat:.55,clearcoatRoughness:.22,normalScale:.52});return l.dispose(),c}function np(i={}){let{root:t,stage:e,parts:n,part:r,finish:s}=Ce("kimchi",i),a=r("core",e,0,.029),o=n.leaves=[];i.proportions!=="metric"&&a.scale.set(1,1.03,1.02);let l=Pt("#efe3bd",{roughness:.4}),c=Pt("#f5e59c",{roughness:.34,side:pe}),h=new Le({color:"#a61b0a",roughness:.45,clearcoat:.35,clearcoatRoughness:.14}),u=new Le({color:"#eab082",roughness:.28,clearcoat:.55}),d=new Le({color:"#43642a",roughness:.34,clearcoat:.42}),f=Pt("#f2e6c8",{roughness:.45}),g=Pt("#e6cfa0",{roughness:.5}),p=ge(a,"innerCore",.015,0,0),v=Mt(p,.011,.034,.16,l,.085,0,0,18);v.rotation.z=-Math.PI/2,ee(p,.135,.046,.048,c,.125,0,0,18,10),ee(a,.052,.056,.058,"#dfd0ac",.027,0,0,18,10);let m=ee(a,.012,.049,.051,"#cbb58b",.007,0,0,18,8);m.rotation.x=.18;let _=xe((V,Z)=>{let q=Z/256;V.fillStyle="#cba66f",V.fillRect(0,0,Z,Z);for(let X=0;X<10;X++){V.beginPath();for(let L=0;L<=80;L++){let Q=L*Ct/80,it=Z*(.1+X*.038+.014*Math.sin(5*Q+X)+.008*Math.sin(11*Q)),T=Z*.5+it*Math.cos(Q),A=Z*.5+it*Math.sin(Q);L?V.lineTo(T,A):V.moveTo(T,A)}V.strokeStyle=X%3?"rgba(155,104,54,.48)":"rgba(242,218,168,.84)",V.lineWidth=(1.8+X%3)*q,V.stroke()}for(let X=0;X<2400;X++){let L=X*197%2411/2411*Z,Q=(X*603+X*X*19)%2411/2411*Z;V.fillStyle=X%4?"rgba(242,214,158,.45)":"rgba(128,84,38,.42)",V.fillRect(L,Q,1.5*q,2*q)}},512),x=Ae(a,new Zi(1,24),Pt("#ffffff",{map:_}),.0012,0,0);x.rotation.y=-Math.PI/2,x.scale.set(.025,.024,1);let b=Bh(1,1.15),y=[Bh(3,.95),Bh(9,.85)],S=[dl(7),dl(11),dl(15)],C=[],N=[];function w(V,Z,q,X,L,Q,it,T,A=0){for(let W=0;W<Z;W++){let tt=function(ht,gt){let St=Math.sin(ht*Math.PI*.8)+.1*Math.pow(ht,2),vt=Y?Ot((ht-.7)/.3):0,yt=.004*Math.max(0,1-Math.abs(gt)/.2)+.3*I*Math.sin(.25)*vt+(1+.15*vt)*(.026+.046*St)*X*(1-A*Math.pow(ht,3)),ft=M+gt*(.54+.44*Math.sin(ht*2.1))+.2*Math.sin(ht*3+W)*ht,_t=X<.9?.55:1,Rt=((.0014+.0075*ht*ht)*Math.sin(ht*22+W*1.3+gt*4)*Math.pow(Math.abs(gt),1.3)+.0018*Math.sin(gt*9+ht*14+W))*_t;return[I*ht-.01*Math.pow(Math.abs(gt),2)+.006*Math.cos(gt*6+W)*ht*ht,Math.max(-.027,(yt+Rt)*Math.cos(ft)+.04*Math.sin(Math.PI*ht*.88)+.003*Math.sin(ht*5+W)),(yt+Rt)*Math.sin(ft)]},z=ge(a,V+W,.015,0,0);T.push(z);let M=W*Ct/Z+L,I=q+.014*Math.sin(W*7.3),Y=V==="leaf";C.push({leaf:z,a:M,spread:X*.45});let O=[],K=[],at=[];Y&&Math.cos(M)>-.3&&N.push({leaf:z,point:new F(...tt(.8,.38))});let st=16,$=10;for(let ht=0;ht<=st;ht++)for(let gt=0;gt<=$;gt++){let St=ht/st,vt=(gt-$/2)/($/2);if(O.push(...tt(St,vt)),at.push(gt/$,1-St),ht&&gt){let ut=ht*($+1)+gt;K.push(ut-$-2,ut-$-1,ut,ut-$-2,ut,ut-1)}}let lt=new ce;lt.setAttribute("uv",new Ft(at,2)),lt.setIndex(K),lt.setAttribute("position",new Ft(O,3)),lt.computeVertexNormals(),Ae(z,lt,Q[W%Q.length]);for(let ht=0;ht<it;ht++){let gt=.26+ht/Math.max(1,it)*.56,St=(ht%2?1:-1)*(.12+ht%3*.17),vt=tt(gt,St),ut=tt(Math.min(.95,gt+.13),St*.72),yt=ee(z,.048,.011,.024,h,(vt[0]+ut[0])*.5,vt[1]*.89,vt[2]*.89,7,5);if(yt.rotation.x=M,ht%2===0){let ft=ut[0]-vt[0],_t=(ut[1]-vt[1])*.9,Rt=(ut[2]-vt[2])*.9,Gt=Nt(z,Math.hypot(ft,_t,Rt),.005,.006,.001,u,(vt[0]+ut[0])*.5,vt[1]*.9,vt[2]*.9,1);Gt.rotation.z=Math.atan2(_t,ft),Gt.rotation.y=-Math.atan2(Rt,ft)}else It(z,[vt[0],vt[1]*.89,vt[2]*.89],[vt[0]+.022,vt[1]*.89,vt[2]*.89],.0034,d,6),ee(z,.0048,.0036,.0045,f,vt[0]+.009,vt[1]*.88,vt[2]*.88,5,3);ee(z,.0028,.0018,.0026,g,ut[0],ut[1]*.89,ut[2]*.89,4,3)}}}let G=n.budLeaves=[];w("budLeaf",5,.175,.34,.4,[b],1,G,.25);let D=n.heartLeaves=[];w("heartLeaf",7,.238,.56,.24,y,2,D,.12);let R=n.midLeaves=[];w("midLeaf",9,.278,.74,.18,y,4,R,.06),w("leaf",10,.314,1.07,0,S,4,o,0);let P=r("seasoningBits",a);for(let V=0;V<24;V++){let Z=V*2.38,q=.22+.64*(V*13%23)/23,X=.028+.045*Math.sin(q*Math.PI*.86)-.01*q*q,L=Math.max(-.02,.04*Math.sin(Math.PI*q*.88)+X*Math.cos(Z)),Q=X*Math.sin(Z);if(V%4===0)It(P,[q*.31+.016,L,Q],[q*.31+.038,L+.004,Q+.005],.0034,d,6);else if(V%4===2){let it=Nt(P,.034,.0055,.0065,.0012,u,q*.31+.026,L*1.01,Q*1.01,1);it.rotation.y=-Z*.25,it.rotation.z=.15*Math.cos(Z)}else ee(P,.0065,.0045,.0055,h,q*.31+.02,L*1.02,Q*1.02,6,4)}let B=Pt("#9e1f0c",{roughness:.48,transparent:!0,opacity:.85});for(let[V,Z,q]of[[.025,.04,.036],[.072,-.043,.044],[-.01,-.012,.032]]){let X=Mt(t,q,q,.002,B,V,.001,Z,18),L=X.geometry.attributes.position;for(let Q=0;Q<L.count;Q++){let it=L.getX(Q),T=L.getZ(Q),A=Math.atan2(T,it),W=.93+.12*Math.cos(3*A+q*90)+.05*Math.sin(5*A);L.setXYZ(Q,it*W,L.getY(Q),T*W)}X.geometry.computeVertexNormals(),X.scale.z=.7}let J=1.6,H=9.8;function E(V){if(V<.15)return-.3*Ot(mt(V,0,.15));if(V<.55)return-.3+1.9*De(mt(V,.15,.55));let Z=mt(V,.55,.95);return 1.6*yn(Z,3,5)*(1-Ot(Z))}function j(V){e.rotation.y=E(V);let Z=De(mt(V,.16,.54))*(1-Ot(mt(V,.54,.9)));for(let{leaf:q,a:X,spread:L}of C){let Q=Math.cos(X),it=Math.sin(X),T=Z*L*(Q<0?.2:1);q.rotation.z=T*Math.max(0,Q),q.rotation.y=-T*(Q<0&&Math.abs(it)<.25?.35:it)}}let ot=Array.from({length:14},(V,Z)=>{let q=ge(t,"flake"+Z,0,.003,0),X=h.clone();return X.transparent=!0,X.depthWrite=!1,ee(q,.0085,.0045,.007,X,0,0,0,7,4),q.visible=!1,{g:q,material:X,onset:.21+Z*.009,fadeEnd:.9+Z*.0036}}),nt=s(J,(V,Z)=>{j(Z);for(let q of ot){let{g:X,material:L,onset:Q,fadeEnd:it,origin:T,velocity:A,impact:W,rebound:z}=q;if(X.visible=!!T&&Z>=Q&&Z<it,L.opacity=X.visible?1-Ot(mt(Z,.85,it)):0,!X.visible)continue;let M=(Z-Q)*J,I=Math.max(0,M-W),Y=Math.min(I,2*z/H),K=Math.min(M,W)+.28*Y;X.position.copy(T).addScaledVector(A,K);let tt=I>0&&Y>=2*z/H?1:0;X.scale.set(1+.35*tt,1-.68*tt,1+.35*tt),X.position.y=I>0?.00225*X.scale.y+z*Y-.5*H*Y**2:T.y+A.y*M-.5*H*M**2}});return ot.forEach((V,Z)=>{let{point:q,leaf:X}=N[Z%N.length];function L(T){return j(T),t.updateMatrixWorld(!0),q.clone().applyMatrix4(X.matrixWorld)}let Q=1e-4;V.origin=L(V.onset),V.velocity=L(V.onset+Q).sub(V.origin).divideScalar(Q*J),V.velocity.y+=.56+.08*(Z%4);let it=V.velocity.y;V.impact=(it+Math.sqrt(it*it+2*H*(V.origin.y-.00225)))/H,V.rebound=.28*(H*V.impact-it)}),nt.update(0),nt}function ip(i={}){let{stage:t,part:e,finish:n}=Ce("tiller",i),r=At("#4d7344","enamel",{age:.7,fade:.18,flatShading:!0,metalness:.36,normalScale:.35}),s=At("#7d7768","iron",{metalness:.55,normalScale:.42}),a=At("#685942","rubber",{age:.7,normalScale:.36}),o=At("#433c32","rubber",{normalScale:.34}),l=At("#8f6142","iron",{metalness:.3,normalScale:.45}),c=i.proportions!=="metric",h=e("chassis",t,0,c?.345:.325);he(Nt(h,.35,.13,.7,.014,r,0,.055,.28,2),.14);let u=ee(h,.37,.32,.48,"#5f6b4a",0,.04,.07,16,8);It(h,[-.36,0,0],[.36,0,0],.058,s,16);for(let H of[-.15,.15])It(h,[H,-.005,.58],[H,.01,.72],.017,s,10);me(h,[[-.15,.006,.705],[-.12,-.052,.725],[.12,-.052,.725],[.15,.006,.705]],.016,s,12,8);let d=e("engine",h,0,c?.28:.19,c?.46:.6);c&&d.scale.set(1.22,1.25,1.12),he(Nt(d,.34,.27,.41,.015,o,0,.075,.02,2),.12),Nt(d,.356,.217,.383,.004,"#2b2822",0,.071,.01,1);for(let H=0;H<6;H++)Nt(d,.4,.014,.39,.004,s,0,-.024+H*.036,.01,1);let f=Nt(d,.4,.145,.44,.032,r,0,.272,.012,3);he(f,.12),Mt(d,.056,.064,.026,s,0,.356,.05,8),Nt(d,.22,.085,.17,.014,s,0,.296,-.12,2);let g=e("radiator",d,0,.12,.305);he(Nt(g,.4,.375,.2,.016,r,0,0,0,3),.1),Mt(g,.05,.05,.04,s,0,.201,0,12),Nt(g,.365,.325,.022,.005,s,0,-.006,.098,2),Re(g,.325,.285,.016,"#2b2822",0,-.006,.1),Mt(g,.115,.115,.014,"#1c1a16",0,-.006,.104,20).rotation.x=Math.PI/2;for(let H=0;H<8;H++)Re(g,.01,.282,.01,s,(H-3.5)*.041,-.006,.112);for(let H=0;H<9;H++)Re(g,.32,.009,.008,"#7b7160",0,(H-4)*.032,.114);for(let H of[-.162,.162])for(let E of[-.148,.148])Mt(g,.01,.01,.012,s,H,E,.11,6).rotation.x=Math.PI/2;let p=e("flywheel",d,.295,.068,.045);p.rotation.y=Math.PI/2,se(p,.25,.028,s,0,0,0,32,10);for(let H=0;H<6;H++){let E=H*Ct/6;It(p,[0,0,0],[.244*Math.cos(E),.244*Math.sin(E),0],.018,s,8,.013)}Mt(p,.06,.06,.074,l,0,0,0,16).rotation.x=Math.PI/2,Mt(p,.028,.028,.092,s,0,0,0,6).rotation.x=Math.PI/2;let v=e("belt",d,p.position.x,p.position.y,p.position.z),m=(.075-d.position.z)/d.scale.z-p.position.z,_=.25*.9,x=.086,b=.12,y=Math.hypot(b,m),S=Math.atan2(b,-m),C=Math.asin((_-x)/y),N=Mt(v,x,x,.07,s,.031,b,m,18);N.rotation.z=Math.PI/2;let w=se(v,_,.011,s,.036,0,0,36,6);w.rotation.y=Math.PI/2;for(let H of[.033,.055]){let E=[];for(let[nt,V,Z,q,X]of[[0,0,_,S-C,Math.PI+S+C],[b,m,x,Math.PI+S+C,Ct+S-C]])for(let L=0;L<=14;L++){let Q=q+(X-q)*L/14;E.push(new F(H,nt+Z*Math.cos(Q),V+Z*Math.sin(Q)))}let j=new $i;E.forEach((nt,V)=>j.add(new Li(nt,E[(V+1)%E.length])));let ot=new Xt(new kn(j,72,.008,6,!0),o);ot.castShadow=!0,v.add(ot)}let G=e("exhaust",d,.148,.18,-.185);me(G,[[0,.02,.04],[0,.09,0],[0,.16,-.01]],.036,s,10,12),Mt(G,.042,.046,.28,s,0,.2,-.01,18),Mt(G,.046,.048,.1,l,0,.18,-.01,18),se(G,.039,.005,s,0,.34,-.01,20,8).rotation.x=Math.PI/2,Mt(G,.034,.034,.012,"#191714",0,.338,-.01,18),c&&(G.scale.y=1.24);let D=e("exhaustCap",G,0,.35,-.038);Mt(D,.024,.062,.028,s,0,.018,.028,16),Nt(D,.014,.012,.038,.002,s,0,-.002,.018,1);for(let H of[-1,1])It(D,[H*.022,-.01,.028],[H*.022,.012,.028],.005,s,6);let R=e("handlebars",h,0,.108,-.01);c&&R.scale.set(1.02,1.06,.82);for(let H of[-1,1]){let E=[[H*.12,0,0],[H*.18,.12,-.28],[H*.245,.35,-.72],[H*.281,.63,-1.16],[H*.293,.7,-1.33]];me(R,E,.028,r,24,10),It(R,E.at(-1),[H*.298,.73,-1.43],.036,o,16);for(let ot=0;ot<4;ot++)se(R,.036,.004,o,H*(.294+ot*.001),.708+ot*.007,-1.35-ot*.022,16,6).rotation.x=1.25;Nt(R,.044,.044,.048,.006,s,H*.282,.63,-1.18,2),It(R,[H*.282,.618,-1.18],[H*.29,.57,-1.38],.012,s,8),me(R,[[H*.282,.612,-1.18],[H*.25,.36,-.93],[H*.18,.16,-.45],[H*.13,.04,-.1]],.006,o,16,6);let j=Nt(R,.058,.078,.6,.008,r,H*.176,.185,-.39,2);j.rotation.x=.46,j.rotation.y=-H*.12}if(It(R,[-.195,.225,-.46],[.195,.225,-.46],.015,r,10),It(R,[0,.077,-.21],[0,.36,-.34],.01,s,10),ee(R,.048,.048,.048,o,0,.36,-.34,14,8),c){let H=ee(h,.42,.33,.64,r,0,.26,-.04,18,10);H.rotation.x=-.27,It(h,[.08,.36,-.12],[.1,.65,-.3],.011,s,10),Nt(h,.042,.054,.032,.008,"#b2553a",.1,.65,-.3,2)}for(let[H,E]of[["L",-1],["R",1]]){let j=e("wheel"+H,t,E*(c?.358:.342),c?.395:.3155);j.rotation.y=Math.PI/2,j.scale.set(c?1.38:1.12,c?1.38:1.12,c?1.14:1);let ot=ye(j,[[.142,-.072],[.176,-.095],[.25,-.092],[.274,-.066],[.278,.066],[.25,.092],[.176,.095],[.142,.072]],o,32);ot.rotation.x=Math.PI/2,Mt(j,.154,.154,.044,r,0,0,0,28).rotation.x=Math.PI/2,se(j,.164,.022,r,0,0,E*.014,28,8),Mt(j,.074,.084,.114,r,0,0,0,8).rotation.x=Math.PI/2;for(let nt=0;nt<6;nt++){let V=nt*Ct/6;Mt(j,.013,.013,.026,s,.106*Math.cos(V),.106*Math.sin(V),E*.028,6).rotation.x=Math.PI/2}for(let nt=0;nt<16;nt++){let V=nt*Ct/16,Z=nt%2?1:-1,q=Nt(j,.042,.016,.092,.005,a,.27*Math.sin(V),.27*Math.cos(V),Z*.036,2);q.rotation.z=-V,q.rotateY(Z*.48)}}let P=[];for(let H=0;H<6;H++){let E=ge(G,"puff"+H,0,.35),j=Pt(["#2e2b27","#47433c","#605b53","#787369","#8f8a80","#3a3631"][H],{transparent:!0,depthWrite:!1});if(H<5){let ot=se(E,.059,.015,j,0,0,0,16,6);ot.rotation.x=Math.PI/2}else for(let[ot,nt,V,Z]of[[0,0,0,.13],[.06,.04,.02,.095],[-.05,.03,-.02,.09],[.01,-.03,.05,.085]])ee(E,Z,Z*.9,Z,j,ot,nt,V,12,8);P.push([E,j])}let B=[.2,.298,.396,.494,.592,.69],J=d.position.y;return n(2.5,(H,E)=>{let j=mt(E,.08,.2),ot=mt(E,.2,.69),nt=mt(E,.69,.85),V=Ct*4*(.06*j**2+.49*ot+.16*(nt-.5*nt**2))/.63;p.rotation.z=(E<.85?V:0)-.6*te(mt(E,0,.08));let Z=j*(1-nt);d.position.y=J+.004*Z*ke(E,35),R.rotation.x=.02*Z*ke(E,35);let q=B.reduce((L,Q)=>L+te(mt(E,Q,Q+.048)),0);d.rotation.x=.02*q;let X=mt(E,.69,.88);h.rotation.x=.05*Ot(mt(E,.68,.69))*yn(X,2,5)*(1-Ot(X)),D.rotation.x=-.5*q,P.forEach(([L,Q],it)=>{let T=mt(E,B[it],B[it]+(it===5?.26:.18));L.visible=T>0&&T<1,Q.opacity=L.visible?.68*(1-T):0,L.visible&&(L.position.set(.12*T,.35+T*(it===5?.49:.31),0),L.scale.setScalar((.45+T*(it===5?2.8:1.4))*(it===5?1:.8+it*.1)))})})}function rp(i={}){let{stage:t,part:e,finish:n}=Ce("village-speaker",i),r=e("pole"),s=At("#a09682","concrete",{flatShading:!0,age:.45,fade:.16,normalScale:.55}),a=At("#87643e","timber",{normalScale:.62}),o=At("#a9a499","zinc",{flatShading:!0,age:.5,fade:.16,metalness:.56,normalScale:.25}),l=At("#8c5d3d","iron",{metalness:.35,normalScale:.5}),c=new Le({color:"#efe9d8",roughness:.22,clearcoat:.55,clearcoatRoughness:.15}),h=i.proportions!=="metric",u=h?.208:.132,d=h?.242:.164,f=2.08,g=D=>d+(u-d)*(D/f);he(ye(r,[[.001,0],[d,0],[g(2.02),2.02],[u*.95,2.065],[u*.78,f],[.001,f]],s,18),.12),me(r,[[.045,f-.02,-.01],[.055,f+.11,-.01],[0,f+.14,-.01],[-.055,f+.11,-.01],[-.045,f-.02,-.01]],.012,l,16,8);let p=xe((D,R)=>{D.fillStyle="#e4af1f",D.fillRect(0,0,R,R),D.fillStyle="#35322b";let P=R/4;for(let B=-3;B<8;B++)D.beginPath(),D.moveTo(B*P,0),D.lineTo(B*P+P*.46,0),D.lineTo(B*P-R+P*.46,R),D.lineTo(B*P-R,R),D.fill()},512);p.wrapS=an,p.wrapT=ci,Mt(r,g(.73)+.005,g(.31)+.005,.42,At(Pt("#ffffff",{map:p}),"concrete",{flatShading:!0,age:.45,normalScale:.65}),0,.52,0,18);for(let D of[.92,1.58,1.9]){let R=g(D)+.005;Mt(r,R,R,.036,l,0,D,0,24);for(let P of[-.09,.09])Mt(r,.015,.015,.018,l,P,D,R,6).rotation.x=Math.PI/2}let v=h?1.48:1.72,m=e("crossarm",r,0,v);he(Nt(m,h?1.56:.92,.125,.165,.01,a,0,0,0,2),.15);for(let D of[-1,1]){It(m,[D*.08,-.34,0],[D*(h?.55:.36),-.034,0],.038,a,10),Mt(m,.018,.018,.02,l,D*(h?.66:.38),0,.085,6).rotation.x=Math.PI/2;for(let R=0;R<2;R++)Mt(m,.038-R*.005,.038-R*.005,.034,c,D*.27,.082+R*.034,0,20);Mt(m,.02,.02,.022,c,D*.27,.13,0,16)}let _=g(1.08)+.014,x=e("sign",r,0,1.08,_);Nt(x,.45,.24,.024,.005,l,0,0,0,2);let b=xe((D,R)=>{D.fillStyle="#c5ae80",D.fillRect(0,0,R,R),D.strokeStyle="#7b5234",D.lineWidth=16,D.strokeRect(8,8,R-16,R-16),D.fillStyle="#2e2820",D.textAlign="center",D.textBaseline="middle",D.save(),D.scale(1,1.88),D.font='bold 104px "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "NanumGothic", sans-serif',D.fillText("\uB9C8\uC744\uBC29\uC1A1",R/2,R/3.7,R*.86),D.restore(),D.fillStyle="#efe8d6";for(let P=0;P<8;P++)D.fillRect(18+P*67%(R-40),P%2?10:R-17,4+P%5,3+P%3)},512);Re(x,.415,.21,.004,At(Pt("#ffffff",{map:b}),"enamel",{normalScale:.45}),0,0,.012);for(let D of[-.185,.185])for(let R of[-.085,.085])Mt(x,.01,.01,.008,l,D,R,.015,6).rotation.x=Math.PI/2;Nt(x,.22,.038,.018,.003,l,0,0,-.016,1);let y=[],S=[],C=[];for(let[D,R]of[["hornA",-1],["hornB",1]]){let P=R*(h?.575:.32),B=h?.132:.085,J=R<0?-.65:1.8,H=e(D,m,P,B,0);H.rotation.y=J,Nt(H,.12,.016,.09,.003,l,0,h?-.07:-.022,0,2);for(let Z of[-.052,.052])It(H,[Z,h?-.065:-.018,0],[Z,.138,0],.011,l,8);It(H,[-.056,.138,0],[.056,.138,0],.01,l,8);let E=ge(H,"bell",0,.138);H.bell=E,y.push(E);let j=ye(E,[[.034,-.105],[.064,-.082],[.06,.025],[.076,.098],[.12,.168],[.16,.216],[.166,.232],[.154,.234],[.108,.165],[.062,.092],[.034,.05]],o,8);j.material.side=pe,j.rotation.x=Math.PI/2;let ot=Mt(E,.062,.065,.166,o,0,0,-.105,16);ot.rotation.x=Math.PI/2,se(E,.16,.006,o,0,0,.232,8,6),Mt(E,.026,.042,.075,o,0,0,.12,14).rotation.x=Math.PI/2,se(E,.046,.007,Pt("#2c2924",{roughness:.85}),0,0,.045,20,8),Mt(E,.03,.03,.025,Pt("#3b3730",{roughness:.7}),0,0,.025,16).rotation.x=Math.PI/2;let nt=h?1.68:1.2,V=-.2*nt;Mt(H,.016,.019,.046*nt,l,0,.138,V+.012*nt,10).rotation.x=Math.PI/2,E.scale.set(h?1.95:1.48,h?1.84:1.48,nt),C.push([R,P+V*Math.sin(J),B+.138,V*Math.cos(J)]);for(let Z=0;Z<4;Z++){let q=ge(E,"soundRing"+Z),X=Pt("#d9c27f",{transparent:!0,opacity:0,depthWrite:!1});se(q,.159,.005,X,0,0,0,24,6),S.push([q,X,Z])}}let N=e("cables",m),w=(D,R,P=.01)=>{let B=g(v+D)+P;return[B*Math.sin(R),D,B*Math.cos(R)]};for(let[D,R,P,B]of C){let J=D*.27;D<0?me(N,[[R,P,B],[R*.84,P-.08,B*.9],[J,.112,-.02],[J,.105,.048],[.1,.06,g(v+.06)+.018],w(-.06,.95,.016),w(-.24,1.22,.012),w(-.52,1.24,.012),w(-.78,1.24,.012)],.008,"#3a362f",32,8):me(N,[[R,P,B],[R*.9,P-.08,B-.03],[J,.112,.01],[J,.105,.045],w(-.04,1.18,.015),w(-.24,1.32,.012),w(-.52,1.34,.012),w(-.78,1.34,.012)],.008,"#3a362f",28,8)}for(let D of[-.24,-.5,-.74]){let R=v+D,P=1.28,B=g(R)+.011,J=Nt(r,.056,.022,.024,.003,l,B*Math.sin(P),R,B*Math.cos(P),1);J.rotation.y=P}let G=[.1,.22,.34,.5];return n(2,(D,R)=>{let P=G.reduce((B,J)=>B+De(mt(R,J,J+.018))*(1-Ot(mt(R,J+.018,J+.11))),0);m.rotation.z=.005*P;for(let B of y)B.position.z=-.012*P+.001*Ot(mt(R,.04,.08))*(1-Ot(mt(R,.08,.1))),B.scale.x=(h?1.95:1.48)*(1+.08*P),B.scale.y=(h?1.84:1.48)*(1+.08*P);S.forEach(([B,J,H])=>{let E=mt(R,G[H],G[H]+.39);B.visible=E>0&&E<1,J.opacity=B.visible?.66*(1-E):0,B.visible&&(B.position.z=.236+E*.5,B.scale.setScalar(1+E*1.55))})})}function sp(i={}){let{stage:t,part:e,finish:n}=Ce("jangdok",i),r=i.proportions!=="metric",s=e("platform");s.scale.set(1.15,r?1.25:1,1.15);let a=["#847560","#92836c","#786b56","#9b8c74"].map(b=>At(b,"stone",{flatShading:!0,normalScale:.95})),o=At("#737e41","concrete",{normalScale:.85}),l=Pt("#748640",{roughness:.78});[[[-.42,-.16,.31,.26,.052,.12],[-.11,-.17,.33,.28,.055,-.08],[.22,-.15,.34,.28,.052,.07],[.49,-.14,.25,.26,.048,-.14],[-.4,.16,.29,.27,.05,-.09],[-.09,.18,.34,.28,.055,.06],[.24,.17,.32,.27,.052,-.07],[.49,.16,.24,.24,.046,.11]],[[-.39,-.14,.3,.26,.056,-.06],[-.08,-.15,.32,.27,.058,.08],[.24,-.14,.33,.28,.056,-.05],[.47,-.12,.23,.25,.05,.1],[-.37,.14,.28,.26,.054,.07],[-.06,.16,.33,.28,.058,-.05],[.25,.15,.31,.26,.054,.08],[.47,.14,.21,.22,.048,-.12]]].forEach((b,y)=>{b.forEach(([S,C,N,w,G,D],R)=>{let B=new dn;for(let nt=0;nt<8;nt++){let V=nt*Ct/8,Z=1+.11*Math.sin(nt*3.1+R*2.7+y*4.1)+.06*Math.cos(nt*5.3+R),q=N*.56*Z*Math.cos(V),X=w*.68*Z*Math.sin(V);nt===0?B.moveTo(q,X):B.lineTo(q,X)}B.closePath();let J=new vn(B,{depth:G,bevelEnabled:!0,bevelThickness:.009,bevelSize:.007,bevelSegments:1,curveSegments:1});J.rotateX(-Math.PI/2);let H=Ae(s,J,a[(R+y*2)%4],S*1.1,.014+y*.064,C*1.6);H.rotation.y=D;let E=H.geometry.attributes.position,j=H.geometry.attributes.uv,ot=H.geometry.attributes.normal;for(let nt=0;nt<E.count;nt++){let V=E.getX(nt),Z=E.getY(nt),q=E.getZ(nt);E.setY(nt,Z+.005*Math.sin(V*14+q*11+R))}H.geometry.computeVertexNormals();for(let nt=0;nt<E.count;nt++){let V=Math.abs(ot.getY(nt))>.62,Z=Math.abs(ot.getZ(nt))>.58;j.setXY(nt,.5+(V||Z?E.getX(nt):E.getZ(nt))*2.5,.48+(V?E.getZ(nt):E.getY(nt))*2.5)}he(H,.15)})});for(let[b,y,S,C,N]of[[-.24,.068,.24,.09,.06],[.08,.066,.26,.11,.05],[.35,.068,.22,.08,.06],[-.46,.058,.02,.08,.09]])ee(s,C,.024,N,o,b,y,S,10,5);for(let[b,y]of[[-.52,-.22],[-.5,.2],[.5,.22],[.48,-.2]])for(let S=0;S<6;S++){let C=S*.95;It(s,[b,.03,y],[b+.038*Math.cos(C),.115+S%3*.025,y+.038*Math.sin(C)],.0065,l,5,.001)}let h=[],u=r?[.62,.5,.34]:[.75,.55,.4],d=r?[[-.345,-.13],[.298,-.165],[.028,.275]]:[[-.3,-.125],[.285,-.15],[.02,.23]],f=r?[.31,.25,.18]:[.265,.215,.163],g=["L","M","S"],p=At("#9c8056","canvas",{normalScale:.55}),v,m,_;for(let b=0;b<3;b++){let y=u[b],S=f[b],[C,N]=d[b],w=e("jar"+g[b],t,C,r?.168:.116,N),G=At(Pt(["#4c2818","#563120","#4f2a1b"][b],{side:pe}),"glaze",{age:.38,fade:.16,flatShading:!0,clearcoat:.55,clearcoatRoughness:.48,normalScale:.18}),D=At(Pt(["#643d29","#6d4631","#663f2b"][b],{side:pe}),"glaze",{flatShading:!0,clearcoat:.47,clearcoatRoughness:.38,normalScale:.22}),R=G.map.image.getContext("2d"),P=G.map.image.width;for(let j=0;j<14;j++){let ot=P*(j+.25*Math.sin(3*j))/14,nt=P*.28,V=P*(.08+.1*(.5+.5*Math.cos(j*7))),Z=R.createLinearGradient(0,nt,0,nt+V);Z.addColorStop(0,"rgba(216,207,192,.25)"),Z.addColorStop(1,"rgba(216,207,192,0)"),R.fillStyle=Z,R.fillRect(ot,nt,2+j%4,V)}let B=[[.02,0],[.55,.008],[.71,.06],[.86,.22],[.96,.38],[1,.6],[.98,.64],[.9,.76],[.77,.85],[.71,.88],[.74,.9],[.72,.92],[.61,.92],[.61,.86],[.64,.78]];he(ye(w,B.map(([j,ot])=>[j*S,ot*y]),G,18),.08);for(let j of[.49,.53,.73]){let ot=B.findIndex(([,L])=>L>=j),[nt,V]=B[ot-1],[Z,q]=B[ot],X=(nt+(Z-nt)*(j-V)/(q-V))*S;ye(w,[[X,j*y-.004],[X+.0022,j*y],[X,j*y+.005]],G,18)}let J=e("lid"+g[b],w,0,.902*y);h.push(J);let H=ye(J,[[.001,-.016*y],[.56*S,-.016*y],[.58*S,-.003*y],[.77*S,0],[.85*S,.014*y],[.8*S,.046*y],[.6*S,.082*y],[.22*S,.09*y],[.001,.09*y]],D,18),E=H.geometry.attributes.position;for(let j=0;j<E.count;j++){let ot=E.getX(j),nt=E.getY(j),V=E.getZ(j);[1,8,14].includes(j%19)&&Math.hypot(ot,V)>.76*S&&E.setXYZ(j,ot*.96,nt-.009,V*.96)}if(H.geometry.computeVertexNormals(),Mt(J,.17*S,.13*S,.056*y,D,0,.108*y,0,24),b===0){let j=new Le({color:"#1c0d07",roughness:.08,clearcoat:.55,clearcoatRoughness:.05,ior:1.45});Mt(w,.64*S,.64*S,.022*y,j,0,.76*y,0,32);let ot=At("#242220","stone",{flatShading:!0,normalScale:.7}),nt=Mt(w,.028,.032,.11,ot,-.03,.775*y,.02,7);nt.rotation.z=1.42,nt.rotation.y=.45;let V=new Le({color:"#a62014",roughness:.26,clearcoat:.5});me(w,[[.03,.778*y,-.02],[.055,.782*y,.015],[.075,.776*y,.045]],.008,V,8,6),me(w,[[-.04,.777*y,-.05],[-.015,.781*y,-.075],[.015,.776*y,-.082]],.007,V,8,6)}else if(b===1){let j=xe((nt,V)=>{nt.fillStyle="#86180d",nt.fillRect(0,0,V,V);for(let Z=0;Z<9;Z++)nt.strokeStyle=Z%2?"rgba(175,38,16,.38)":"rgba(95,12,6,.36)",nt.lineWidth=14,nt.beginPath(),nt.arc(V/2,V/2,16+Z*24,0,Ct),nt.stroke()},256),ot=new Le({map:j,roughness:.18,clearcoat:.55,clearcoatRoughness:.12});Mt(w,.64*S,.64*S,.022*y,ot,0,.76*y,0,32)}else{let j=xe((nt,V)=>{nt.fillStyle="#8c592a",nt.fillRect(0,0,V,V);for(let Z=0;Z<420;Z++){let q=Z*137%251/251*V,X=Z*293%251/251*V;nt.fillStyle=Z%3?"rgba(168,116,58,.45)":"rgba(96,54,22,.42)",nt.beginPath(),nt.arc(q,X,2+Z%5,0,Ct),nt.fill()}},256),ot=At(Pt("#ffffff",{map:j}),"concrete",{normalScale:.55});Mt(w,.64*S,.64*S,.022*y,ot,0,.76*y,0,32)}if(b===0){v=e("cloth",w,0,y*.894);let j=[],ot=[],nt=[],V=48,Z=7,q=B.slice(0,12);for(let L=0;L<Z;L++){let Q=L/(Z-1);for(let it=0;it<V;it++){let T=it*Ct/V,A=.023*Math.cos(T*10)+.011*Math.sin(T*16),W=Math.max(0,(Q-.18)/.82),z=Q===0?.008:Q<=1/6?-.01:-.014-.14*Math.pow(W,1.15)-.062*W*(.5+.5*Math.cos(T*4))-.016*W*Math.sin(T*10),M=.894+z/y,I=q.findIndex(([,$])=>$>=M),[Y,O]=q[I-1],[K,at]=q[I],tt=S*(Y+(K-Y)*(M-O)/(at-O)),st=Math.max(tt+.01,S*(.755+.3*W+W**2*(.048*Math.cos(T*4)+A)));if(j.push(st*Math.sin(T),z,st*Math.cos(T)),nt.push(it/V,Q),L){let $=L*V+it,lt=L*V+(it+1)%V;ot.push($-V,$,lt,lt,lt-V,$-V)}}}let X=new ce;X.setAttribute("uv",new Ft(nt,2)),X.setAttribute("position",new Ft(j,3)),m=X.attributes.position,_=m.array.slice(),X.setIndex(ot),X.computeVertexNormals(),Ae(v,X,At(Pt("#f2ece0",{side:pe,flatShading:!1}),"canvas",{normalScale:.35})),se(v,S*.748,.0095,p,0,-.016,0,40,10).rotation.x=Math.PI/2,ee(v,.017,.014,.015,p,.078,-.016,.206,8,6);for(let L of[-1,1])me(v,[[.078,-.016,.202],[.078+L*.046,.01,.218],[.076+L*.058,-.024,.222],[.078,-.018,.208],[.082+L*.028,-.096,.234],[.086+L*.038,-.178,.244]],.0085,p,16,8)}}let x=h.map(b=>b.position.y);return n(2,(b,y,S)=>{h.forEach((N,w)=>{let G=[.27,.16,.06][w],D=[.64,.71,.78][w],R=De(mt(y,G,G+.13))*(1-ws(mt(y,G+.13,D))),P=te(mt(y,D,D+.078)),B=te(mt(y,D+.078,D+.132));N.position.y=x[w]+[.18,.13,.09][w]*R+.012*P+.004*B,N.rotation.x=.2*R*ke(y+w*.21,2.4)+.035*P,N.rotation.z=.13*R*ke(y+w*.31,3.2)-.02*B-.015*te(mt(y,G-.045,G));let J=.04*te(mt(y,D,D+.04));N.scale.set(1+J/2,1-J,1+J/2)});let C=v.children[0].geometry.attributes.uv;for(let N=0;N<m.count;N++){let w=Math.max(0,2*C.getY(N)-1),G=S?0:.006*w*ke(b,.2)*Math.cos(C.getX(N)*Ct);m.setX(N,_[3*N]+G)}m.needsUpdate=!0})}function ap(i={}){let{stage:t,part:e,finish:n}=Ce("darai",i),r=e("basin"),s=e("rim",r),a=e("dustPuffs",t);i.proportions==="metric"&&t.scale.set(.4/.412,1,.4/.412);let o=xe((x,b)=>{let y=b,S=b;x.fillStyle="#bd3128",x.fillRect(0,0,y,S);let C=x.createLinearGradient(0,0,0,S);C.addColorStop(0,"rgba(92,48,36,.38)"),C.addColorStop(.24,"rgba(189,49,40,0)"),C.addColorStop(.45,"rgba(220,165,140,.14)"),C.addColorStop(.6,"rgba(189,49,40,0)"),C.addColorStop(1,"rgba(107,90,67,.35)"),x.fillStyle=C,x.fillRect(0,0,y,S);let N=w=>w-Math.floor(w);for(let w=0;w<2200;w++){let G=N(Math.sin(w*17.7)*43873)*y,D=N(Math.sin(w*7.3+.2)*6313),R=Math.sin(G/y*Ct*4)*.003*S+Math.cos(G/y*Ct*9)*.002*S,P=S*.25+R+(D-.5)*S*.018;Math.sin(G*.04)+D<-.35||(x.fillStyle=w%4?"rgba(218,184,168,.36)":"rgba(235,208,194,.52)",x.fillRect(G,P,1.5+w%2,1.5+w%2))}for(let w=0;w<360;w++){let G=N(Math.sin(w*31.1)*19381)*y,D=(.1+.86*N(Math.sin(w*13.7)*8219))*S,R=10+N(Math.sin(w*5.9)*4311)*44,P=N(Math.sin(w*23.3)*9913)*Ct;x.strokeStyle=w%3?"rgba(232,188,168,.28)":"rgba(155,48,38,.22)",x.lineWidth=.8+w%2*.5,x.beginPath(),x.moveTo(G,D),x.lineTo(G+Math.cos(P)*R,D+Math.sin(P)*R*.5),x.stroke()}},1024),l=At(Pt("#ffffff",{map:o,side:pe,flatShading:!1}),"rubber",{age:.5,fade:.18,normalScale:.16}),c=At(Pt("#bf332a",{side:pe,flatShading:!1}),"rubber",{age:.4,fade:.18,normalScale:.18});function h(x,b=!1){let y=x.geometry.attributes.position;for(let S=0;S<y.count;S++){let C=y.getX(S),N=y.getY(S),w=y.getZ(S),G=Math.atan2(C,w),D=Math.pow(Math.max(0,N)/.3,2),R=D*(.01*Math.cos(3*G+.65)+.007*Math.sin(5*G)),P=C*(1+R),B=N+D*(.0045*Math.sin(G*3)+.0025*Math.cos(G*5)),J=w*(1+R),H=Math.exp(-Math.pow(G-2.4,2)/.09)*D*.018;if(B-=H,b){let E=Math.hypot(C,w);S%11>=2&&S%11<=5&&(P+=.004*Math.cos(16*G)*Math.sin(G),J+=.004*Math.cos(16*G)*Math.cos(G));let j=Math.exp(-((G-.62)**2/.025+(N-.095)**2/.0012))*(E>.28?1:0);P-=Math.sin(G)*j*.014,J-=Math.cos(G)*j*.014}y.setXYZ(S,P,B,J)}x.geometry.computeVertexNormals(),he(x,.08)}h(ye(r,[[.001,0],[.264,0],[.282,.009],[.293,.035],[.373,.265],[.389,.285],[.367,.28],[.352,.251],[.275,.047],[.26,.027],[.001,.026]],l,48),!0),h(ye(s,[[.369,.27],[.391,.265],[.412,.277],[.412,.301],[.394,.31],[.372,.306],[.364,.288],[.368,.276]],c,48),!1);for(let x of[.252,.165]){let b=se(r,x,.0055,c,0,.003,0,48,8);b.rotation.x=Math.PI/2}for(let x=0;x<8;x++){let b=x*Ct/8;It(r,[.03*Math.sin(b),.002,.03*Math.cos(b)],[.25*Math.sin(b),.002,.25*Math.cos(b)],.004,c,6)}Mt(r,.022,.024,.005,c,0,.002,0,16);let u=[];for(let x=0;x<4;x++){let b=ge(a,"dust"+x,0,.027),y=Pt("#bdac8e",{transparent:!0,depthWrite:!1});for(let[S,C,N,w]of[[0,0,0,.095],[.04,.02,.02,.065],[-.035,.015,-.02,.06]])ee(b,w,w*.58,w*.8,y,S,C,N,10,6);u.push([b,y])}r.updateMatrixWorld(!0);let d=[];r.traverse(x=>{if(!x.isMesh)return;let b=x.geometry.attributes.position;for(let y=0;y<b.count;y++)d.push(new F().fromBufferAttribute(b,y).applyMatrix4(x.matrixWorld))});let f=Math.min(...d.map(x=>x.y)),g=new F(0,1,0),p=new F(0,0,1),v=new tn,m=new tn,_=new F;return n(2.5,(x,b)=>{let y=mt(b,.19,.8),S=1.2*Ot(mt(b,.07,.23))*(1-y)-.07*te(mt(b,0,.07)),C=Ct*5*ws(y);v.setFromAxisAngle(g,C),m.setFromAxisAngle(p,S),r.quaternion.copy(v).multiply(m).multiply(v.invert());let N=.1*te(mt(b,.8,.832));if(r.scale.set(1+N/2,1-N,1+N/2),S||N){_.copy(g).applyQuaternion(v.copy(r.quaternion).invert()).multiply(r.scale);let w=1/0;for(let G of d)w=Math.min(w,_.dot(G));r.position.y=f-w}u.forEach(([w,G],D)=>{let R=mt(b,.8+D*.008,.925+D*.008);if(w.visible=R>0&&R<1,G.opacity=w.visible?.6*(1-R):0,!w.visible)return;let P=D*Ct/4+.3;w.position.set((.32+.16*R)*Math.sin(P),.027+.06*R,(.32+.16*R)*Math.cos(P)),w.scale.setScalar(.5+R)})})}function op(i={}){let{stage:t,parts:e,part:n,finish:r}=Ce("crt-tv",i),s=At("#966443","veneer",{age:.5,fade:.16,flatShading:!0,normalScale:.24});for(let V of[s.map,s.normalMap,s.bumpMap,s.roughnessMap])V.center.set(.5,.5),V.rotation=Math.PI/2,V.repeat.set(3,3);let a=At("#aa967b","enamel",{metalness:.36,normalScale:.28}),o=At("#3d3a31","bakelite",{normalScale:.25}),l=At("#bbb7aa","zinc",{metalness:.7,normalScale:.25}),c=At("#7d7a72","zinc",{metalness:.62,normalScale:.28}),h=n("cabinet");i.proportions!=="metric"&&(h.scale.y=1.145),he(Nt(h,.7,.53,.478,.016,s,0,.44,-.012,3),.06),Nt(h,.55,.36,.014,.004,"#6d523c",0,.438,-.255,2);for(let V=0;V<14;V++)Re(h,.012,.072,.004,"#3e362c",(V-6.5)*.029,.531,-.263);for(let V of[-.035,.035])Mt(h,.005,.005,.008,l,V,.31,-.264,8).rotation.x=Math.PI/2;Mt(h,.012,.012,.014,o,-.16,.3,-.264,10).rotation.x=Math.PI/2;let u=n("internals",h,0,.44,-.02),d=Mt(u,.045,.165,.22,Pt("#3b3e42",{roughness:.45}),-.077,0,-.06,24);d.rotation.x=Math.PI/2;let f=Mt(u,.055,.065,.065,Pt("#9e542a",{metalness:.45,roughness:.38}),-.077,0,-.15,20);f.rotation.x=Math.PI/2,Nt(u,.38,.012,.22,.003,Pt("#346b46",{roughness:.55}),.02,-.14,-.04,1);for(let[V,Z,q]of[[.12,-.08,.06],[.06,-.02,.045],[.16,.02,.055]])Mt(u,.016,.016,q,l,V,-.14+q/2,Z,12);Mt(u,.045,.022,.03,Pt("#262420",{roughness:.85}),.246,-.11,.2,18).rotation.x=Math.PI/2;let g=e.legs=[];for(let V of[-1,1])for(let Z of[-1,1]){let q=ge(h,"leg"+g.length,V*.256,.191,Z*.17);It(q,[0,0,0],[V*.038,-.172,Z*.027],.034,s,14,.021),It(q,[V*.033,-.152,Z*.023],[V*.04,-.19,Z*.029],.024,o,14,.021),g.push(q)}let p=n("screen",h,-.077,.445,.247);Nt(h,.516,.442,.024,.008,a,-.077,.445,.232,2),Nt(h,.472,.396,.02,.008,Pt("#786954",{roughness:.52}),-.077,.445,.236,2);let v=[],m=[],_=[[.257,.222,.002],[.244,.208,.014],[.232,.192,.021],[.226,.186,.024]],x=48;for(let V=0;V<_.length;V++){let[Z,q,X]=_[V];for(let L=0;L<x;L++){let Q=L*Ct/x,it=Math.cos(Q),T=Math.sin(Q);if(v.push(Z*Math.sign(it)*Math.pow(Math.abs(it),.31),q*Math.sign(T)*Math.pow(Math.abs(T),.31),X),V){let A=(V-1)*x+L,W=(V-1)*x+(L+1)%x;m.push(A,W,W+x,A,W+x,A+x)}}}let b=new ce;b.setAttribute("position",new Ft(v,3)),b.setIndex(m),b.computeVertexNormals(),Ae(p,b,Pt("#93836b",{side:pe,metalness:.18,roughness:.52}),0,0,-.01);let y=xe(()=>{},64);y.magFilter=un,y.minFilter=Qe,y.wrapT=an;let S=y.image.getContext("2d"),C=S.createImageData(64,64),N="",w=new Le({color:"#cbfff0",map:y,emissive:"#7cdcd0",emissiveMap:y,emissiveIntensity:.52,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.06,ior:1.52,envMapIntensity:1.6}),G=[],D=[],R=[],P=48;for(let V=0;V<6;V++){let Z=[.001,.32,.58,.78,.92,1][V];for(let q=0;q<P;q++){let X=Ct*q/P,L=Math.cos(X),Q=Math.sin(X),it=Math.sign(L)*Math.pow(Math.abs(L),.4)*Z,T=Math.sign(Q)*Math.pow(Math.abs(Q),.4)*Z;if(G.push(it*.231,T*.19,.01+.032*(1-Z*Z)),D.push((it+1)/2,(T+1)/2),V){let A=(V-1)*P+q,W=(V-1)*P+(q+1)%P;R.push(A,A+P,W+P,A,W+P,W)}}}let B=new ce;B.setAttribute("position",new Ft(G,3)),B.setAttribute("uv",new Ft(D,2)),B.setIndex(R),B.computeVertexNormals(),Ae(p,B,w),Nt(h,.118,.436,.022,.005,a,.245,.446,.232,2);let J=[];for(let[V,Z]of[["A",.596],["B",.503]]){let q=n("dial"+V,h,.246,Z,.247);Mt(q,.041,.044,.022,o,0,0,0,24).rotation.x=Math.PI/2,Mt(q,.035,.037,.02,"#bdb096",0,0,.015,24).rotation.x=Math.PI/2,Nt(q,.013,.054,.014,.003,"#7a6b5b",0,0,.028,2).rotation.z=-.55,J.push(q)}for(let V of[.596,.503])for(let Z=0;Z<11;Z++){let q=(Z/10*1.55-.775)*Math.PI,X=Re(h,.0025,.0075,.002,"#4e4334",.246+.046*Math.sin(q),V+.046*Math.cos(q),.245);X.rotation.z=-q}let H=n("buttons",h,.244,.421,.249);Nt(H,.094,.025,.008,.002,o,0,0,-.004,1);for(let V=0;V<4;V++)Nt(H,.017,.019,.015,.003,"#dfd3b8",(V-1.5)*.022,0,.002,2);Nt(h,.098,.124,.01,.003,o,.246,.332,.249,2);for(let V=0;V<9;V++)Re(h,.094,.0042,.014,"#8c7f69",.246,.276+V*.014,.255);for(let V=0;V<4;V++){let Z=V%2?.294:.197,q=V<2?.642:.454;Mt(h,.0045,.0045,.006,l,Z,q,.246,10).rotation.x=Math.PI/2}let E=Mt(h,.048,.068,.034,c,0,.718,-.015,4);E.rotation.y=Math.PI/4,E.scale.set(1.45,1,1),Nt(h,.128,.01,.092,.003,c,0,.704,-.015,2);for(let V of[-.052,.052])for(let Z of[-.034,.034])Mt(h,.004,.004,.008,o,V,.711,Z-.015,8);let j=[];for(let[V,Z]of[["L",-1],["R",1]]){let q=n("antenna"+V,h,Z*.032,.732,-.014),X=ge(q,"middle",Z*.052,.082,-.01),L=ge(X,"tip",Z*.04,.064,-.008);It(q,[0,0,0],[Z*.052,.082,-.01],.01,l,12,.008),It(X,[0,0,0],[Z*.04,.064,-.008],.0065,l,12,.0052),It(L,[0,0,0],[Z*.032,.052,-.006],.004,l,10,.0032),ee(L,.014,.014,.014,l,Z*.032,.052,-.006,10,6),j.push([q,X,L])}let ot=[];h.updateMatrixWorld(!0);for(let V of g){let Z=V.children[1],q=Z.geometry.attributes.position;for(let X=0;X<q.count;X++)ot.push(new F().fromBufferAttribute(q,X).applyMatrix4(Z.matrixWorld))}let nt=Math.min(...ot.map(V=>V.y));return r(2,(V,Z)=>{let X=.1*te(mt(Z,.12,.49))-.03*te(mt(Z,.49,.65))+.01*te(mt(Z,.65,.77))-.008*te(mt(Z,0,.12)),L=Math.sin(X),Q=Math.cos(X),it=X>=0?-.294:.294;h.rotation.z=X,h.position.x=it*(1-Q)+nt*L,h.position.y=nt-Math.min(...ot.map(M=>M.y*Q+M.x*L)),j.forEach((M,I)=>M.forEach((Y,O)=>{let K=mt(Z,.13+O*.04,.79+O*.04);Y.rotation.z=(I?1:-1)*[.1,.18,.28][O]*Math.sin(5*Math.PI*K)*Math.exp(-3*K)*(1-Ot(K))})),J[0].rotation.z=.487*De(mt(Z,.515,.535))*(1-Ot(mt(Z,.75,.92)));let T=Z>=.52&&Z<.72,A=Z>=.49&&Z<.52;w.color.set(T?"#ffffff":"#cbfff0"),w.emissive.set(T?"#ffffff":"#7cdcd0"),y.offset.y=Z>=.12&&Z<.49?2*mt(Z,.12,.49):0;let W=Math.floor((V+(Z?Z*2:0))*12),z=T?"bars":A?"flash":"n"+W;if(z!==N){if(N=z,A)S.fillStyle="#f8fff3",S.fillRect(0,0,64,64);else if(T)["#bfbfbf","#bfbf00","#00bfbf","#00bf00","#bf00bf","#bf0000","#0000bf"].forEach((M,I)=>{S.fillStyle=M,S.fillRect(I*64/7,0,10,64)});else{let M=(W+1)*97321;for(let I=0;I<4096;I++){M=Math.imul(M,1664525)+1013904223>>>0;let Y=(M>>>24)/255,O=I%64,K=Math.floor(I/64),at=1-.28*((O/32-1)**2+(K/32-1)**2),tt=(.92+.08*Math.sin((K+W*(Z?9:1))*.22))*at;C.data.set([(20+Y*62)*tt,(108+Y*122)*tt,(102+Y*114)*tt,255],I*4)}S.putImageData(C,0,0)}y.needsUpdate=!0}})}function lp(i={}){let{stage:t,part:e,finish:n}=Ce("rice-cooker",i),r=e("body"),s="#e2cc98",a=At(s,"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),o=At("#7d744b","bakelite",{normalScale:.22}),l=At("#a49b89","zinc",{metalness:.58,normalScale:.28}),c=At("#936444","iron",{metalness:.3,normalScale:.45});i.proportions!=="metric"&&(r.scale.y=1.18);for(let E of[-.09,.09])for(let j of[-.07,.07])Mt(r,.02,.015,.022,o,E,.011,j,14);he(ye(r,[[.001,.018],[.131,.018],[.149,.03],[.155,.052],[.156,.177],[.15,.19],[.142,.194]],a,18),.05);let h=xe((E,j)=>{E.fillStyle="#8d887a",E.fillRect(0,0,j,j),E.strokeStyle="rgba(235,230,215,.48)",E.lineWidth=3;for(let ot of[j*.28,j*.46,j*.64])E.beginPath(),E.moveTo(j*.18,ot),E.lineTo(j*.36,ot),E.stroke(),E.beginPath(),E.moveTo(j*.68,ot),E.lineTo(j*.86,ot),E.stroke()},256),u=Pt("#ffffff",{map:h,metalness:.46,roughness:.44,side:pe});ye(r,[[.143,.193],[.138,.19],[.129,.169],[.116,.057],[.089,.043],[.001,.043]],u,40);let d=xe((E,j)=>{E.fillStyle="#f6f3e8",E.fillRect(0,0,j,j);for(let ot=0;ot<2200;ot++){let nt=ot*173%509/509*j,V=ot*311%509/509*j,Z=ot%12*Ct/12;E.save(),E.translate(nt,V),E.rotate(Z),E.fillStyle=ot%3?"rgba(255,255,252,.85)":"rgba(222,216,198,.62)",E.beginPath(),E.ellipse(0,0,5.2,2.5,0,0,Ct),E.fill(),E.restore()}},512),f=new Le({map:d,bumpMap:d,bumpScale:.0028,roughness:.28,clearcoat:.55,clearcoatRoughness:.2}),g=e("riceMound",r,0,.124,0),p=ee(g,.252,.11,.252,f,0,0,0,28,14),v=p.geometry.attributes.position;for(let E=0;E<v.count;E++){let j=v.getX(E),ot=v.getY(E),nt=v.getZ(E);ot>0&&v.setY(E,ot+.004*Math.sin(j*55)*Math.cos(nt*55))}p.geometry.computeVertexNormals();let m=e("flowerBand",r),_=xe((E,j)=>{let ot=j,nt=j;E.fillStyle=s,E.fillRect(0,0,ot,nt),E.fillStyle="#78794e",E.fillRect(0,nt*.07,ot,nt*.028),E.fillRect(0,nt*.9,ot,nt*.028),E.strokeStyle="#828152",E.lineWidth=7,E.beginPath(),E.moveTo(0,nt*.62),E.bezierCurveTo(ot*.28,nt*.74,ot*.54,nt*.48,ot,nt*.62),E.stroke();let V=.1*r.scale.y*4/(Ct*.1572),Z=(q,X,L,Q)=>{E.save(),E.translate(q,X),E.scale(V,1),E.fillStyle="#7d804c",E.beginPath(),E.ellipse(L*.95*Q,L*.42,L*.24,L*.54,-.75*Q,0,Ct),E.fill(),E.beginPath(),E.ellipse(-L*.88*Q,L*.3,L*.2,L*.46,.65*Q,0,Ct),E.fill(),E.fillStyle="#e0651c";for(let it=0;it<5;it++)E.save(),E.rotate(it*Ct/5),E.beginPath(),E.ellipse(0,-L*.5,L*.34,L*.43,0,0,Ct),E.fill(),E.restore();E.fillStyle="#dfd1a7",E.beginPath(),E.arc(0,0,L*.2,0,Ct),E.fill(),E.restore()};Z(ot*.19,nt*.5,nt*.36,1),Z(ot*.55,nt*.55,nt*.3,-1),Z(ot*.83,nt*.49,nt*.22,1)},1024);_.wrapS=an,_.repeat.x=4,_.offset.x=.12,ye(m,[[.1566,.066],[.1572,.166]],At(Pt("#ffffff",{map:_}),"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),18);let x=e("lid",r,0,.188,-.144);ye(x,[[.001,-.004],[.153,-.004],[.158,.004],[.154,.016],[.142,.035],[.108,.051],[.046,.058],[.001,.059]],a,18,0,0,.144),ye(x,[[.152,-.008],[.158,-.006],[.159,.003],[.154,.009]],l,18,0,0,.144);let b=Pt("#bcb7aa",{metalness:.7,roughness:.28});Mt(x,.13,.13,.005,b,0,-.004,.144,36),Mt(x,.014,.014,.008,b,0,-.007,.144,12),Ae(x,new di(.134,.0055,8,36),Pt("#3a3832",{roughness:.68}),0,-.005,.144).rotation.x=Math.PI/2,Nt(x,.038,.018,.018,.003,l,0,-.002,0,2),Mt(r,.012,.012,.048,l,0,.188,-.152,12).rotation.z=Math.PI/2,Nt(x,.036,.024,.014,.003,o,0,.006,.297,2);let y=e("handle",r,0,.168,0),S=new $i,C=(E,j)=>new F(E,j,0),N=[C(-.188,0),C(-.153,.197),C(.153,.197),C(.188,0)],w=N[0];for(let E=1;E<=2;E++){let j=N[E],ot=j.clone().addScaledVector(N[E-1].clone().sub(j).normalize(),.012),nt=j.clone().addScaledVector(N[E+1].clone().sub(j).normalize(),.012);S.add(new Li(w,ot)),S.add(new _r(ot,j,nt)),w=nt}S.add(new Li(w,N[3])),Ae(y,new kn(S,48,.012,10,!1),o);let G=At("#885a3e","veneer",{age:.35,normalScale:.18});Mt(y,.017,.017,.148,G,0,.197,0,16).rotation.z=Math.PI/2;for(let E of[-1,1])Nt(r,.05,.06,.012,.003,l,E*.159,.159,0,2).rotation.y=Math.PI/2,Mt(y,.014,.014,.032,o,E*.176,0,0,16).rotation.z=Math.PI/2;let D=e("vent",x,.055,.05,.12);Mt(D,.026,.028,.007,c,0,.002,0,20),Mt(D,.02,.022,.025,l,0,.014,0,20);for(let E=0;E<8;E++){let j=E*Ct/8,ot=Re(D,.0038,.014,.003,"#3e3b32",.0205*Math.sin(j),.014,.0205*Math.cos(j));ot.rotation.y=j}let R=e("button",r,0,.056,.153);Nt(R,.08,.085,.016,.006,o,0,0,0,2),Nt(R,.04,.018,.018,.004,"#e6d7ae",0,-.014,.01,2);let P=e("lamp",R,0,.014,.01),B=new Le({color:"#fa8f3b",emissive:"#f47418",emissiveIntensity:.75,roughness:.18,clearcoat:.55});Nt(P,.026,.012,.006,.002,B,0,0,0,2);let J=e("steam",D),H=[];for(let E=0;E<10;E++){let j=ge(J,"wisp"+E),ot=Pt("#fff5dc",{transparent:!0,depthWrite:!1});ee(j,.031,.042,.03,ot,0,0,0,10,6),H.push([j,ot])}return n(2,(E,j,ot)=>{let nt=Ot(mt(j,.05,.16))*(1-Ot(mt(j,.46,.5)));x.position.y=.188+.004*nt*Math.abs(ke(j,22));let V=De(mt(j,.53,.6)),Z=mt(j,.6,.82);x.rotation.x=-.52*V*Math.max(0,yn(Z,1.3,4))*(1-Ot(Z));let q=mt(j,.82,.95);y.rotation.x=.12*nt*ke(j,16)-.5*Ot(mt(j,.5,.55))*yn(q,3,5)*(1-Ot(q)),B.emissiveIntensity=.75+.34*nt*ke(j*2,2),H.forEach(([X,L],Q)=>{let it=ot&&j>=.46&&j<.9,T=it?mt(j,.46+Q*.009,.8+Q*.009):(E*.45+Q/3)%1,A=1-Ot(mt(j,.36,.46))+Ot(mt(j,.9,.95));if(X.visible=T>0&&T<1&&(it||Q<3&&A>0),L.opacity=X.visible?(it?.45:.23*A)*Math.sin(Math.PI*T)*(1-.5*T):0,!X.visible)return;let W=(1+.3*Math.sin(Q*2.4))*(it?1:.48);X.position.set(.03*T*Math.sin(T*7+Q),.027+T*(it?.23:.082),.03*T*Math.cos(T*5+Q)),X.scale.setScalar(W*(.6+1.6*T))})})}function cp(i={}){let{stage:t,parts:e,part:n,finish:r}=Ce("stand-fan",i),s=At("#8dbda2","enamel",{age:.48,fade:.18,flatShading:!0,metalness:.3,normalScale:.26}),a=At("#e2d6b3","bakelite",{normalScale:.22}),o=At("#b6b0a3","zinc",{metalness:.65,normalScale:.28}),l=At("#4d4941","rubber",{normalScale:.35}),c=At("#8c6b43","iron",{metalness:.48,normalScale:.3}),h=i.proportions!=="metric",u=n("base");he(ye(u,[[.001,.008],[.17,.008],[.19,.018],[.194,.034],[.186,.058],[.15,.08],[.052,.094],[.001,.095]],s,18),.07),ye(u,[[.172,.006],[.188,.014],[.191,.021]],l,18),Mt(u,.155,.155,.006,Pt("#36332d",{metalness:.55,roughness:.6}),0,.005,0,32),Mt(u,.016,.016,.01,o,0,.003,0,6);for(let P of[.7,2.4,4,5.5])Mt(u,.018,.016,.01,l,.152*Math.cos(P),.005,.152*Math.sin(P),10);let d=e.keys=[],f=Nt(u,.17,.026,.064,.003,"#6d7e70",0,.073,.107,2);f.rotation.x=.26;for(let P=0;P<4;P++){let B=ge(u,"key"+P,(P-1.5)*.04,.088,.107);Nt(B,.034,.016,.05,.003,P===0?"#d5c59c":a,0,0,0,2),B.rotation.x=.26,d.push(B)}if(h)for(let P of u.children)P.isMesh?(P.scale.x*=1.22,P.scale.z*=1.22,P.scale.y*=1.18,P.position.y*=1.18):(P.position.x*=1.18,P.position.z*=1.18,P.position.y*=1.18);let g=n("pole",u,0,h?.104:.088,-.036);Mt(g,.038,.054,.058,s,0,.028,0,28),Mt(g,.031,.035,.235,a,0,.158,0,28),Mt(g,.039,.04,.048,s,0,.268,0,24),se(g,.039,.0035,s,0,.29,0,24,8).rotation.x=Math.PI/2,se(g,.04,.0035,s,0,.246,0,24,8).rotation.x=Math.PI/2;let p=h?.472:.8,v=.28,m=p+.018,_=m-v;Mt(g,h?.023:.02,h?.025:.021,_,o,0,v+_/2,0,24);let x=n("head",g,0,p,0);h&&x.scale.setScalar(1.4);let b=n("tilt",x,0,.09,0),y=n("motor",b),S=ye(y,[[.001,-.1],[.064,-.1],[.073,-.092],[.073,-.002],[.066,.025],[.044,.042],[.001,.044]],s,18);S.rotation.x=Math.PI/2,Mt(y,.038,.038,.04,Pt("#93542d",{metalness:.45,roughness:.45}),0,0,-.058,18).rotation.x=Math.PI/2,Mt(y,.008,.008,.042,o,0,0,.048,12).rotation.x=Math.PI/2,Mt(y,.02,.02,.012,Pt("#b4995f",{metalness:.6}),0,0,.04,16).rotation.x=Math.PI/2,Mt(y,.011,.011,.012,o,0,.066,-.06,14),Mt(y,.018,.014,.024,a,0,.08,-.06,16);for(let P=0;P<6;P++){let B=P*Ct/6;Re(y,.0028,.02,.0028,a,.0155*Math.sin(B),.08,-.06+.0155*Math.cos(B)).rotation.y=B}for(let P=0;P<8;P++){let B=(P-3.5)*.32,J=Re(y,.0045,.018,.0025,"#485749",.056*Math.sin(B),.056*Math.cos(B),.016);J.rotation.z=-B,J.rotateX(-.38)}for(let P=0;P<10;P++){let B=P*Ct/10,J=Re(y,.0042,.018,.002,"#485749",.052*Math.sin(B),.052*Math.cos(B),-.101);J.rotation.z=-B,J.rotateX(.4)}let C=n("blades",b,0,0,.058),N=new Le({color:"#e3d5a4",transparent:!0,opacity:.72,roughness:.2,clearcoat:.52,clearcoatRoughness:.16,side:pe,depthWrite:!1});for(let P=0;P<3;P++){let B=ge(C,"blade"+P);B.rotation.z=P*Ct/3;let J=new dn;J.moveTo(.011,.016),J.bezierCurveTo(.022,.078,.066,.168,.01,.176),J.bezierCurveTo(-.05,.188,-.108,.138,-.098,.104),J.bezierCurveTo(-.082,.068,-.028,.062,-.012,.014),J.closePath();let H=new vn(J,{depth:.0035,bevelEnabled:!0,bevelThickness:.001,bevelSize:.001,bevelSegments:2,curveSegments:14});Ae(B,H,N).rotation.y=.22}let w=Pt("#e3d5a4",{transparent:!0,opacity:.25,depthWrite:!1,side:pe});Ae(b,new Zi(.183,32),w,0,0,.086);let G=n("guard",b,0,0,.066);for(let[P,B]of[[.198,0],[.17,.042],[.102,.06],[.184,-.028]])se(G,P,.0023,o,0,0,B,48,8);for(let P=0;P<14;P++){let B=P*Ct/14,J=(H,E)=>[H*Math.sin(B),H*Math.cos(B),E];for(let[H,E,j,ot]of[[.05,.064,.17,.042],[.17,.042,.198,0],[.198,0,.184,-.028],[.184,-.028,.058,-.046]])It(G,J(H,E),J(j,ot),.0028,o,6)}ye(G,[[.001,.074],[.038,.073],[.044,.067],[.042,.055],[.001,.053]],s,36).rotation.x=Math.PI/2,se(G,.041,.0021,o,0,0,.071,32,8);for(let P of[0,Math.PI/2,Math.PI,1.5*Math.PI]){let B=Nt(G,.0085,.013,.014,.0018,o,.198*Math.sin(P),.198*Math.cos(P),-.001,1);B.rotation.z=-P,Mt(G,.0032,.0032,.004,a,.201*Math.sin(P),.201*Math.cos(P),.004,8).rotation.x=Math.PI/2}let D=ge(x,"tiltBracket");Mt(D,.028,.03,.04,a,0,.002,0,20),se(D,.029,.003,o,0,-.016,0,20,8).rotation.x=Math.PI/2;for(let P of[-1,1]){me(D,[[0,.01,0],[P*.044,.014,0],[P*.08,.038,0],[P*.092,.09,0]],.009,a,16,10);let B=Mt(y,.017,.017,.038,a,P*.08,0,0,16);B.rotation.z=Math.PI/2;let J=Mt(y,.011,.011,.012,c,P*.1,0,0,12);J.rotation.z=Math.PI/2}let R=d[2].position.y;return b.rotation.x=-.14,r(2,(P,B,J)=>{let H=De(mt(B,.18,.3))*(1-Ot(mt(B,.76,.95)));d[2].position.y=R-.009*Ot(mt(B,.1,.18))*(1-Ot(mt(B,.74,.85)));let E=te(mt(B,.3,.48)),j=te(mt(B,.48,.62)),ot=.08*(te(mt(B,.48,.52))+te(mt(B,.62,.66)));u.position.set(0,.05*E+.025*j,-.02*H),u.scale.set(1+ot/2,1-ot,1+ot/2),x.rotation.y=J?0:.611*ke(P,.117),b.rotation.x=-.14+.19*E+.1*j;let nt=Ot(mt(B,.18,.88));C.rotation.z=J?B>=.88?0:-Ct*7*nt:-Ct*4*P,N.opacity=.72-.37*H,w.opacity=.25+.2*H})}var Ui={cream:14207400,creamLight:14997172,grey:10133667,greyDark:7304567,blue:5219289,blueDark:3834548,wear:14270322,recess:3485478},zh=["#fbf9f2","#f6f2e6","#f1ecdc","#fdfcf8","#e9dfc4"],xn=.4,Ge=.32,_e={foot:.04,bandB:.055,lowerTop:.2,bandM:.218,upperTop:.56,rimTop:.578},hp=.12;function om(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Hn={out:i=>1-(1-i)**3,inOut:i=>i<.5?4*i**3:1-(-2*i+2)**3/2,back:i=>1+(2.2+1)*(i-1)**3+2.2*(i-1)**2},lm=i=>Math.min(1,Math.max(0,i)),mn=(i,t,e)=>lm((i-t)/(e-t));function cm(i=.0055,t=.0024,e=.0026){let n=new ce,r=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],s=[],a=[];for(let[o,l,c]of r){s.push(o*i,l*t,c*e);let h=new F(o/i,l/t,c/e).normalize();a.push(h.x,h.y,h.z)}return n.setAttribute("position",new Ft(s,3)),n.setAttribute("normal",new Ft(a,3)),n.setIndex([0,2,4,0,4,3,0,3,5,0,5,2,1,4,2,1,3,4,1,5,3,1,2,5]),n}function up(i={}){let t=om(i.seed??7),e=[],n=(U,rt={})=>{let ct=new on({color:U,flatShading:!0,roughness:.82,...rt});return e.push(ct),ct},r={cream:n(Ui.cream,{vertexColors:!0}),lid:n(Ui.creamLight,{vertexColors:!0}),grey:n(Ui.grey,{metalness:.45,roughness:.5}),greyDark:n(Ui.greyDark,{metalness:.4,roughness:.6}),blue:n(Ui.blue,{roughness:.55}),blueDark:n(Ui.blueDark,{roughness:.7}),wear:n(Ui.wear,{roughness:.7}),recess:n(Ui.recess,{roughness:1}),grain:new on({color:16777215,roughness:.45,metalness:0,emissive:2761752,emissiveIntensity:.25})};e.push(r.grain);let s=U=>(e.push(U),U),a=(U,rt=.05)=>{let ct=U.attributes.position,xt=ct.count,Et=new Float32Array(xt*3),pt=!U.index,wt=new F,Bt=new F,Ht=new F,kt=new F;for(let Lt=0;Lt<xt;Lt++){let Kt=1-t()*rt;Et.set([Kt,Kt,Kt*.985],Lt*3)}if(pt){for(let Lt=0;Lt<xt;Lt+=3)if(wt.fromBufferAttribute(ct,Lt),Bt.fromBufferAttribute(ct,Lt+1),Ht.fromBufferAttribute(ct,Lt+2),kt.subVectors(Ht,Bt).cross(wt.clone().sub(Bt)).normalize(),Math.abs(kt.x)>.3&&Math.abs(kt.z)>.3)for(let Kt=0;Kt<3;Kt++){let be=.55+t()*.45;Et.set([1.02*be+(1-be),.95*be+(1-be)*.98,.66*be+(1-be)*.96],(Lt+Kt)*3)}}return U.setAttribute("color",new hn(Et,3)),U},o=(U,rt,ct,xt,Et=0,pt=0,wt=0,Bt)=>{let Ht=s(new In(U,rt,ct));xt.vertexColors&&a(Ht);let kt=new Xt(Ht,xt);return kt.position.set(Et,pt,wt),(Bt||u).add(kt),kt},l=(U,rt,ct,xt,Et,pt,wt,Bt)=>{let Ht=new dn,kt=U/2,Lt=ct/2;Ht.moveTo(-kt+xt,-Lt),Ht.lineTo(kt-xt,-Lt),Ht.lineTo(kt,-Lt+xt),Ht.lineTo(kt,Lt-xt),Ht.lineTo(kt-xt,Lt),Ht.lineTo(-kt+xt,Lt),Ht.lineTo(-kt,Lt-xt),Ht.lineTo(-kt,-Lt+xt),Ht.closePath();let Kt=s(new vn(Ht,{depth:rt,bevelEnabled:!1}));Kt.rotateX(-Math.PI/2),Et.vertexColors&&a(Kt);let be=new Xt(Kt,Et);return be.position.y=pt,be.name=Bt||"",(wt||u).add(be),be},c=(U,rt,ct,xt,Et=!0)=>{let pt=document.createElement("canvas");pt.width=U,pt.height=rt,ct(pt.getContext("2d"),U,rt);let wt=new Pn(pt);return wt.colorSpace=Oe,Et&&(wt.magFilter=un),xt&&(wt.wrapS=wt.wrapT=an),e.push(wt),wt},h=(U,rt,ct,xt,Et,pt)=>{U.fillStyle=pt,U.fillRect(0,0,rt,ct);for(let wt=0;wt<xt;wt++){let Bt=t()*rt,Ht=t()*ct,kt=t()*Math.PI,Lt=Et*(.8+t()*.4);U.save(),U.translate(Bt,Ht),U.rotate(kt),U.fillStyle="rgba(80,70,50,.25)",U.beginPath(),U.ellipse(.6,.8,Lt,Lt*.45,0,0,7),U.fill(),U.fillStyle=zh[Math.floor(t()*zh.length)],U.beginPath(),U.ellipse(0,0,Lt,Lt*.45,0,0,7),U.fill(),U.fillStyle="rgba(255,255,255,.8)",U.beginPath(),U.ellipse(-Lt*.25,-Lt*.12,Lt*.35,Lt*.12,0,0,7),U.fill(),U.restore()}},u=new ze;u.name="riceDispenser";let d=new ze;d.name="body",u.add(d);let f={body:d};for(let[U,rt]of[[-1,-1],[1,-1],[-1,1],[1,1]])l(.062,_e.foot,.062,.012,r.cream,0,d).position.set(U*(xn/2-.05),0,rt*(Ge/2-.05));l(xn+.012,_e.bandB-_e.foot,Ge+.012,.02,r.grey,_e.foot,d,"bandBottom"),l(xn,_e.lowerTop-_e.bandB,Ge,.018,r.cream,_e.bandB,d,"lowerShell"),l(xn+.012,_e.bandM-_e.lowerTop,Ge+.012,.02,r.grey,_e.lowerTop,d,"bandMiddle"),l(xn,_e.upperTop-_e.bandM,Ge,.018,r.cream,_e.bandM,d,"upperShell"),l(xn+.016,_e.rimTop-_e.upperTop,Ge+.016,.022,r.grey,_e.upperTop,d,"rimTop");let g=s(new bn(.0045,.0045,.004,6));g.rotateX(Math.PI/2);for(let[U,rt]of[[(_e.bandB+_e.foot)/2,.03],[(_e.lowerTop+_e.bandM)/2,.03],[(_e.upperTop+_e.rimTop)/2,.034]])for(let ct of[-1,1]){let xt=new Xt(g,r.greyDark);xt.position.set(ct*(xn/2-rt),U,Ge/2+.008),d.add(xt)}o(.31,.118,.004,r.recess,0,_e.bandB+.0725,Ge/2+.001,d);let p=new ze;p.name="spout",p.position.set(0,_e.lowerTop-.006,Ge/2-.004),d.add(p),o(.07,.01,.034,r.grey,0,0,0,p),o(.05,.012,.03,r.greyDark,0,-.01,.002,p),o(.036,.003,.022,r.recess,0,-.0165,.004,p);for(let U of[_e.bandB+.012,_e.lowerTop-.014,_e.bandM+.014,_e.upperTop-.016])for(let rt of[-1,1]){let ct=o(.014+t()*.01,.008+t()*.008,.002,r.wear,rt*(xn/2-.024-t()*.01),U,Ge/2+.0012,d);ct.rotation.z=(t()-.5)*.8}o(xn-.05,.002,Ge-.05,r.recess,0,_e.rimTop+.001,0,d);let v=c(128,128,(U,rt,ct)=>h(U,rt,ct,260,4.2,"#e6dfcb"),!0,!1);v.repeat.set(2.4,2);let m=new Xt(s(new en(xn-.07,Ge-.07)),n(16777215,{map:v,flatShading:!1}));m.rotation.x=-Math.PI/2,m.position.y=_e.rimTop+.0025,d.add(m);let _=0,x=c(512,64,(U,rt,ct)=>{U.clearRect(0,0,rt,ct),U.fillStyle="#4fa3d9",U.fillRect(0,6,rt,4),U.fillRect(0,ct-10,rt,4);let xt=(_+xn/2)/xn*rt;for(let Et=0,pt=26;pt<rt;Et++,pt+=64){if(Math.abs(pt-xt)<40)continue;let wt=Et%2?9:13,Bt=ct/2;U.fillStyle="#4fa3d9";for(let Ht=0;Ht<5;Ht++){let kt=Ht/5*Math.PI*2-Math.PI/2;U.beginPath(),U.arc(pt+Math.cos(kt)*wt*.8,Bt+Math.sin(kt)*wt*.8,wt*.55,0,7),U.fill()}U.fillStyle="#d8c9a8",U.beginPath(),U.arc(pt,Bt,wt*.32,0,7),U.fill(),U.fillStyle="#6fb6e2",U.beginPath(),U.ellipse(pt+30,Bt+6,8,3.5,-.5,0,7),U.fill()}},!1,!1),b=n(16777215,{map:x,transparent:!0,flatShading:!1,roughness:.8}),y=.3,S=.06,C=new Xt(s(new en(xn-.036,S)),b);C.position.set(0,y,Ge/2+.0015),d.add(C);for(let U of[-1,1]){let rt=new Xt(s(new en(Ge-.036,S)),b);rt.position.set(U*(xn/2+.0015),y,0),rt.rotation.y=U*Math.PI/2,d.add(rt)}let N=.15,w=.03,G=.74,D=c(32,128,(U,rt,ct)=>h(U,rt,ct,150,4,"#d9d1bb"),!0,!1),R=new ze;R.name="window",R.position.set(_,.335,Ge/2),d.add(R);let P=new Xt(s(new en(w,N)),n(4934212,{flatShading:!1,roughness:.3}));P.position.z=.0015,R.add(P);let B=new Xt(s(new en(w,N)),n(16777215,{map:D,flatShading:!1}));B.position.z=.002,R.add(B);let J=new Xt(s(new en(.008,N*.9)),new Ii({color:16777215,transparent:!0,opacity:.22}));e.push(J.material),J.position.set(-.007,0,.0028),R.add(J);for(let[U,rt,ct,xt]of[[.044,.008,0,.079],[.044,.008,0,-.079],[.007,.166,.0185,0],[.007,.166,-.0185,0]])o(U,rt,.008,r.grey,ct,xt,.004,R);let H=U=>{B.scale.y=U,B.position.y=-N/2+N*U/2,D.repeat.set(1,U),D.offset.y=0};f.window=R;let E=new ze;E.name="lever",E.position.set(0,.538,Ge/2),d.add(E),l(.13,.006,.122,.012,r.blueDark,0,E).rotation.x=Math.PI/2,E.children.at(-1).position.set(0,-.049,0);let j=new dn;j.moveTo(0,0),j.lineTo(.042,-.01),j.lineTo(.048,-.028),j.lineTo(.048,-.07),j.lineTo(.028,-.092),j.lineTo(0,-.095),j.closePath();let ot=s(new vn(j,{depth:.1,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}));ot.rotateY(-Math.PI/2),ot.translate(.05,-.002,.008),E.add(new Xt(ot,r.blue)),f.lever=E;let nt=new ze;nt.name="dial",nt.position.set(xn/2+.002,.43,.02),d.add(nt);let V=new Xt(s(new bn(.036,.038,.006,12)),r.grey);V.rotation.z=Math.PI/2,nt.add(V);let Z=new ze;Z.position.x=.006,nt.add(Z);let q=new Xt(s(new bn(.016,.018,.014,8)),r.blue);q.rotation.z=Math.PI/2,Z.add(q),o(.008,.05,.012,r.blue,.006,0,0,Z);for(let U=0;U<5;U++){let rt=-.9+U*.45;o(.002,.006,.003,r.greyDark,.004,Math.cos(rt)*.03,Math.sin(rt)*.03,nt)}Z.rotation.x=-.45,f.dial=nt;let X=new ze;X.name="lid",X.position.set(0,_e.rimTop,-Ge/2+.01),d.add(X);let L=l(.37,.024,.29,.02,r.lid,0,X,"lidSlab");L.position.z=Ge/2-.01;let Q=l(.33,.008,.25,.016,r.lid,.024,X,"lidPanel");Q.position.z=Ge/2-.01;let it=Ge/2-.02;o(.012,.03,.022,r.lid,-.045,.045,it,X),o(.012,.03,.022,r.lid,.045,.045,it,X),o(.104,.014,.024,r.lid,0,.062,it,X),o(.07,.01,.016,r.lid,0,.01,Ge/2-.01+.15,X),f.lid=X;let T=new ze;T.name="drawer",T.position.set(0,_e.bandB+.012,hp),d.add(T);let A=.29,W=.105,z=.27,M=.012,I=Ge/2-z/2,Y=A-2*M-.004,O=z-2*M-.004;o(A,M,z,r.cream,0,M/2,I,T),o(A+.012,W+.012,M,r.cream,0,W/2,I+z/2,T),o(A,W,M,r.cream,0,W/2,I-z/2,T),o(M,W,z,r.cream,-A/2,W/2,I,T),o(M,W,z,r.cream,A/2,W/2,I,T);let K=I+z/2+M/2,at=new Ki([new F(-.065,0,0),new F(-.06,0,.026),new F(-.035,0,.034),new F(.035,0,.034),new F(.06,0,.026),new F(.065,0,0)]),tt=new Xt(s(new kn(at,10,.009,6,!1)),n(Ui.cream,{flatShading:!1,roughness:.75}));tt.position.set(0,W/2,K),tt.scale.y=1.4,T.add(tt);for(let U of[-1,1]){let rt=o(.018,.012,.002,r.wear,U*(A/2-.012),W-.004,K+.001,T);rt.rotation.z=U*.4}let st={x:0,z:0},$=0,lt=(U,rt,ct=$)=>{let xt=.082+.032*ct,Et=.072+.062*ct,pt=.01+.012*ct,wt=(U-st.x)**2+(rt-st.z)**2,Bt=Math.min(1,(Y/2-Math.abs(U))/.02,(O/2-Math.abs(rt))/.02);return pt+Et*Math.exp(-wt/(xt*xt))*(.55+.45*Math.max(0,Bt))+.0025*Math.sin(U*140+1.3)*Math.cos(rt*120)},ht=c(128,128,(U,rt,ct)=>h(U,rt,ct,320,4.4,"#e9e2cf"),!0,!1);ht.repeat.set(2.2,2);let gt=s(new en(Y,O,10,10));gt.rotateX(-Math.PI/2);let St=new Xt(gt,n(16777215,{map:ht,flatShading:!1,roughness:.7}));St.name="riceMound",St.position.set(0,M,I),T.add(St);let vt=gt.attributes.position.array.slice(),ut=()=>{let U=gt.attributes.position;for(let rt=0;rt<U.count;rt++)U.setY(rt,lt(vt[rt*3],vt[rt*3+2]));U.needsUpdate=!0,gt.computeVertexNormals()};f.drawer=T,f.riceMound=St;let yt=s(cm()),ft=zh.map(U=>new Zt(U)),_t=()=>ft[t()<.08?4:Math.floor(t()*4)],Rt=new Xe,Gt=60,Tt=new ji(yt,r.grain,Gt);Tt.name="surfaceGrains",T.add(Tt);let Vt=Array.from({length:Gt},()=>{let U=Math.sqrt(t())*.11,rt=t()*Math.PI*2;return{x:Math.max(-Y/2+.01,Math.min(Y/2-.01,Math.cos(rt)*U*1.1)),z:Math.max(-O/2+.01,Math.min(O/2-.01,Math.sin(rt)*U*.9)),yaw:t()*Math.PI*2,tilt:(t()-.5)*.6,s:.8+t()*.45}});Vt.forEach((U,rt)=>Tt.setColorAt(rt,_t()));let zt=()=>{for(let U=0;U<Gt;U++){let rt=Vt[U];Rt.position.set(rt.x,M+lt(rt.x,rt.z)+.0012,I+rt.z),Rt.rotation.set(rt.tilt,rt.yaw,rt.tilt*.5),Rt.scale.setScalar(rt.s),Rt.updateMatrix(),Tt.setMatrixAt(U,Rt.matrix)}Tt.instanceMatrix.needsUpdate=!0},Ee=140,de=new ji(yt,r.grain,Ee);de.name="grains",de.frustumCulled=!1,u.add(de);for(let U=0;U<Ee;U++)de.setColorAt(U,_t());let oe=Array.from({length:Ee},()=>({state:0,p:new F,v:new F,rot:new Mn,spin:new F,s:1,base:1,lx:0,lz:0,roll:0,die:0})),Dt=()=>{Rt.scale.setScalar(0),Rt.updateMatrix();for(let U=0;U<Ee;U++)de.setMatrixAt(U,Rt.matrix),oe[U].state=0;de.instanceMatrix.needsUpdate=!0};Dt();let Wt=0,ve=()=>{if(Wt>=Ee)return;let U=oe[Wt++];U.state=1,U.base=.8+t()*.45,U.s=U.base,U.die=2+t()*.5,U.p.set((t()-.5)*.026,_e.lowerTop-.026-t()*.006,Ge/2+.002),U.v.set((t()-.5)*.12,-.05-t()*.15,.06+t()*.22),U.rot.set(t()*6,t()*6,t()*6),U.spin.set((t()-.5)*30,(t()-.5)*30,(t()-.5)*30)},et=U=>{U.lx=U.p.x,U.lz=U.p.z-T.position.z-I},Ve=(U,rt)=>Math.abs(U)<Y/2&&Math.abs(rt)<O/2,Wn=new bt,Te=(U,rt)=>(Wn.set((lt(U+.004,rt)-lt(U-.004,rt))/(2*.004),(lt(U,rt+.004)-lt(U,rt-.004))/(2*.004)),Wn),Xn=(U,rt)=>{let ct=T.position.y+M,xt=T.position.z+I;for(let Et=0;Et<Ee;Et++){let pt=oe[Et];if(pt.state){if(pt.state===1){pt.v.y-=9.8*U,pt.p.addScaledVector(pt.v,U),pt.rot.x+=pt.spin.x*U,pt.rot.y+=pt.spin.y*U,pt.rot.z+=pt.spin.z*U;let wt=pt.p.x,Bt=pt.p.z-xt;if(Ve(wt,Bt)){let Ht=ct+lt(wt,Bt)+.0015;if(pt.p.y<Ht){pt.p.y=Ht,et(pt);let kt=Te(pt.lx,pt.lz);if($>.55&&t()<.38){let Lt=Math.hypot(kt.x,kt.y)||1;pt.v.set(-kt.x/Lt*(.4+t()*.35),.45+t()*.3,Math.abs(kt.y/Lt)*(.3+t()*.3)+.45+t()*.3),pt.spin.multiplyScalar(1.3)}else-pt.v.y>.45?(pt.v.y*=-.28,pt.v.x=pt.v.x*.5-kt.x*.15,pt.v.z=pt.v.z*.5-kt.y*.15,pt.spin.multiplyScalar(.5)):(pt.state=2,pt.roll=.25+t()*.35)}}else pt.p.y<.0021&&(pt.p.y=.0021,-pt.v.y>.35?(pt.v.y*=-.3,pt.v.x*=.55,pt.v.z*=.55,pt.spin.multiplyScalar(.4)):(pt.state=4,pt.rot.set(0,pt.rot.y,(t()-.5)*.3)))}else if(pt.state===2){let wt=Te(pt.lx,pt.lz),Bt=Math.min(1,Math.hypot(wt.x,wt.y));pt.lx-=wt.x*.06*U*4,pt.lz-=wt.y*.06*U*4,pt.lx=Math.max(-Y/2+.006,Math.min(Y/2-.006,pt.lx)),pt.lz=Math.max(-O/2+.006,Math.min(O/2-.006,pt.lz)),pt.rot.y+=U*6*Bt,pt.rot.x*=.85,pt.rot.z*=.85,pt.roll-=U,(pt.roll<=0||Bt<.15)&&(pt.state=3)}(pt.state===2||pt.state===3)&&pt.p.set(pt.lx,ct+lt(pt.lx,pt.lz)+.0015,xt+pt.lz),rt>pt.die&&(pt.s=Math.max(0,pt.s-U*3.5)),rt>pt.die&&pt.s<=0&&(pt.state=0),Rt.position.copy(pt.p),Rt.rotation.copy(pt.rot),Rt.scale.setScalar(pt.state?pt.s:0),Rt.updateMatrix(),de.setMatrixAt(Et,Rt.matrix)}}de.instanceMatrix.needsUpdate=!0},ar=0,Tn=-1,xi=null,or=0,En=i.drawerOpen===!1?0:1,Ir=En,jn=En,Ye=1,Un=null,Aa=.5,Ps=U=>hp*U,Lr=U=>{if(Ye>=1)return 0;if(Ye=Math.min(1,Ye+U/Aa),En=Ir+(jn-Ir)*Hn.back(Ye),Ye>=1){En=jn;let rt=Un;Un=null,rt&&rt()}return jn===0&&Ye>.55?Math.sin(mn(Ye,.55,1)*Math.PI)*.004:0};function Is(U){let rt=U?1:0;return Un&&(Un(),Un=null),rt===jn&&Ye>=1?Promise.resolve():(Ir=En,jn=rt,Ye=0,new Promise(ct=>{Un=ct}))}let Dr=2.7,Ls=0;function Nr(){E.rotation.x=Math.sin(ar*2.1)*.012;let U=ar%3.4;X.rotation.x=U<.18?-Math.sin(U/.18*Math.PI)*.05:0,d.position.set(0,Ls,0),d.scale.set(1,1,1),d.rotation.set(0,0,0),T.position.z=Ps(En),Z.rotation.x=-.45,H(G+Math.sin(ar*.6)*.004),$!==0&&($=0,ut(),zt())}function _l(U){let rt=U<.22?Hn.out(mn(U,0,.22)):1-Hn.back(mn(U,1.7,2.3));E.rotation.x=.35*rt,Z.rotation.x=-.45+Math.PI*2*Hn.inOut(mn(U,.05,.9));let ct=U<.3?Math.sin(mn(U,0,.3)*Math.PI)*.035:0,Et=(U>.25&&U<1.5?1:0)*.004*Math.sin(U*95)+(U>1.5&&U<1.9?.003*Math.sin(U*60)*(1-mn(U,1.5,1.9)):0);d.position.set(Et,Math.abs(Et)*.5,0),d.scale.set(1+ct*.5,1-ct,1+ct*.5),d.rotation.z=Et*2,H(G-.3*Hn.inOut(mn(U,.25,1.5))*(1-Hn.inOut(mn(U,2,2.65))));let pt=En+(1-En)*Hn.back(mn(U,0,.3))*(1-Hn.inOut(mn(U,1.95,2.55)));T.position.z=Ps(pt)+.06*Hn.back(mn(U,.3,.7))*(1-Hn.inOut(mn(U,1.95,2.55))),$=Hn.out(mn(U,.35,1.45))*(1-Hn.inOut(mn(U,1.95,2.6))),ut(),zt();let wt=mn(U,1.35,1.95);X.rotation.x=-Math.sin(wt*Math.PI)*.75*(1-wt*.3)-(wt>.85?Math.sin(mn(wt,.85,1)*Math.PI)*.06:0)}function vl(U){if(U=Math.min(U,1/20),ar+=U,Tn<0&&(Ls=Lr(U)),Tn>=0){if(Tn+=U,Tn>.25&&Tn<1.5)for(or+=U*115;or>=1;)or-=1,ve();_l(Tn);let rt=2;for(let ct=0;ct<rt;ct++)Xn(U/rt,Tn);if(Tn>=Dr){Tn=-1,Dt(),Nr();let ct=xi;xi=null,ct&&ct()}}else Nr()}function yl(){if(xi&&(xi(),xi=null),Ye<1){En=jn,Ye=1;let U=Un;Un=null,U&&U()}return Dt(),Wt=0,or=0,Tn=0,new Promise(U=>{xi=U})}function k(){e.forEach(U=>U.dispose()),u.removeFromParent()}ut(),zt(),Nr();let dt=0;return u.traverse(U=>{if(U.isMesh){let rt=U.geometry,ct=(rt.index?rt.index.count:rt.attributes.position.count)/3;dt+=U.isInstancedMesh?ct*U.count:ct}}),{root:u,parts:f,update:vl,playGag:yl,setDrawer:Is,toggleDrawer:()=>Is(jn===0),isDrawerOpen:()=>jn===1,dispose:k,triangleCount:Math.round(dt)}}function hm(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function kh(i,t,e=null){return xe((n,r)=>{n.fillStyle=i,n.fillRect(0,0,r,r);let s=r/2,a=r/2,o=[[0,0]];for(let l=0;l<7;l++){let c=l/7*Ct;o.push([Math.cos(c)*r*.145,Math.sin(c)*r*.145])}for(let l=0;l<14;l++){let c=l/14*Ct+.12;o.push([Math.cos(c)*r*.305,Math.sin(c)*r*.305])}for(let l=0;l<420;l++){let c=l*173%509/509*r,h=l*317%503/503*r;n.fillStyle=l%2?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",n.fillRect(c,h,3,3)}for(let l=0;l<o.length;l++){let[c,h]=o[l];e&&l<8&&(n.fillStyle=e,n.beginPath(),n.arc(s+c,a+h,r*.048,0,Ct),n.fill()),n.fillStyle=t,n.beginPath(),n.arc(s+c,a+h,r*.036,0,Ct),n.fill()}},512)}function dp(i={}){let t=hm(i.seed??19),{stage:e,part:n,finish:r}=Ce("yeontan-stove",i),s=xe((st,$)=>{st.fillStyle="#a8a69d",st.fillRect(0,0,$,$);let lt=st.createLinearGradient(0,$*.55,0,$);lt.addColorStop(0,"rgba(55,48,42,0)"),lt.addColorStop(.55,"rgba(55,48,42,0.34)"),lt.addColorStop(1,"rgba(38,32,28,0.62)"),st.fillStyle=lt,st.fillRect(0,$*.55,$,$*.45),st.fillStyle="rgba(65,58,50,0.48)",st.fillRect($*.14,0,5,$),st.fillStyle="rgba(220,216,205,0.45)",st.fillRect($*.14+5,0,2,$);for(let ht=$*.1;ht<$*.92;ht+=$*.14)st.fillStyle="rgba(72,64,56,0.6)",st.beginPath(),st.arc($*.14+2.5,ht,4.5,0,Ct),st.fill();for(let ht of[.28,.54,.78])st.fillStyle="rgba(68,62,55,0.28)",st.fillRect(0,$*ht,$,4)},512),a=At(Pt("#ffffff",{map:s,flatShading:!0}),"zinc",{age:.65,fade:.16,flatShading:!0,metalness:.56,normalScale:.36}),o=At("#57524b","iron",{age:.58,fade:.14,flatShading:!0,metalness:.56,normalScale:.42}),l=At("#9b9384","concrete",{age:.45,fade:.14,flatShading:!0,normalScale:.44}),c=xe((st,$)=>{st.fillStyle="#c5bfb1",st.fillRect(0,0,$,$);let lt=st.createLinearGradient(0,$*.65,0,$);lt.addColorStop(0,"rgba(42,36,32,0)"),lt.addColorStop(.5,"rgba(42,36,32,0.42)"),lt.addColorStop(1,"rgba(28,24,22,0.72)"),st.fillStyle=lt,st.fillRect(0,$*.65,$,$*.35),st.fillStyle="rgba(165,132,96,0.12)",st.fillRect(0,$*.42,$,$*.25)},512),h=At(Pt("#ffffff",{map:c,flatShading:!0}),"zinc",{age:.35,fade:.14,flatShading:!0,metalness:.64,normalScale:.28}),u=At("#3a332d","bakelite",{age:.25,flatShading:!0,normalScale:.22}),d=kh("#2f2c2a","#161413"),f=kh("#3a2a23","#19100c","#e0793a"),g=kh("#cfc6b4","#7e7667"),p=At("#2f2c2a","concrete",{age:.25,fade:.12,flatShading:!0,normalScale:.35}),v=At(Pt("#ffffff",{map:d,flatShading:!0}),"concrete",{age:.22,fade:.12,flatShading:!0,normalScale:.32}),m=At(Pt("#ffffff",{map:f,flatShading:!0}),"concrete",{age:.2,fade:.12,flatShading:!0,normalScale:.32}),_=At("#cfc6b4","concrete",{age:.5,fade:.16,flatShading:!0,normalScale:.42}),x=At(Pt("#ffffff",{map:g,flatShading:!0}),"concrete",{age:.42,fade:.14,flatShading:!0,normalScale:.38}),b=-.02,y=n("stove",e,0,0,b),S=new Xt(new bn(.172,.174,.3,16,6,!0),a);S.position.set(0,.15,0),S.castShadow=!0,S.receiveShadow=!0,y.add(S);let C=S.geometry.attributes.position;for(let st=0;st<C.count;st++){let $=C.getX(st),lt=C.getY(st),ht=C.getZ(st),gt=Math.atan2($,ht),St=Math.exp(-((gt-.55)**2/.14+(lt-.01)**2/.0022))*.014,vt=Math.exp(-((gt+1.15)**2/.12+(lt+.04)**2/.0025))*.012,ut=Math.hypot($,ht)||1;C.setX(st,$-$/ut*(St+vt)),C.setZ(st,ht-ht/ut*(St+vt))}S.geometry.computeVertexNormals(),he(S,.07),ye(y,[[.116,.298],[.168,.298],[.168,.004],[.001,.004],[.001,.045],[.116,.045],[.116,.298]],l,16);let N=se(y,.171,.009,a,0,.3,0,16,6);N.rotation.x=Math.PI/2;let w=se(y,.174,.008,o,0,.008,0,16,6);w.rotation.x=Math.PI/2,Nt(y,.095,.068,.014,.003,o,0,.056,.171,1),Nt(y,.062,.046,.014,.002,a,-.008,.056,.176,1),It(y,[.02,.056,.184],[.036,.056,.184],.004,o,6);let G=n("grate",y,0,.298,0);Mt(G,.078,.078,.04,[p,m,p],0,-.025,0,16);let D=se(G,.155,.012,o,0,.038,0,16,6);D.rotation.x=Math.PI/2;for(let st=0;st<4;st++){let $=st/4*Ct+Math.PI/4;It(G,[Math.cos($)*.155,.006,Math.sin($)*.155],[Math.cos($)*.145,.038,Math.sin($)*.145],.007,o,6)}for(let st of[-.075,-.025,.025,.075])It(G,[-.148,.04,st],[.148,.04,st],.006,o,6);let R=n("ember",G,0,-.003,0),P=Pt("#e0793a",{emissive:"#e0793a",emissiveIntensity:.6,flatShading:!0});Mt(R,.052,.052,.005,P,0,0,0,12);let B=.343,J=n("kettle",e,0,B,b);he(ye(J,[[.001,0],[.09,0],[.118,.024],[.128,.068],[.116,.118],[.082,.146],[.068,.148],[.07,.14]],h,18),.06);let H=[-.158,.148,.048];It(J,[-.104,.074,.032],H,.017,h,12,.011),se(J,.012,.0035,h,H[0],H[1],H[2],12,5).rotation.z=.7,me(J,[[0,.132,-.102],[0,.215,-.088],[0,.254,0],[0,.215,.088],[0,.132,.102]],.0065,h,18,8),Mt(J,.012,.012,.066,u,0,.252,0,12).rotation.x=Math.PI/2;let E=n("kettleLid",J,0,.148,-.068);ye(E,[[.069,0],[.066,.01],[.038,.022],[.001,.025]],h,18,0,0,.068),Mt(E,.014,.01,.018,u,0,.031,.068,12);function j(st,$=.06){st.material=st.material.map(St=>{let vt=St.clone();return vt.vertexColors=!0,vt});let lt=st.geometry,ht=lt.attributes.position,gt=[];for(let St=0;St<ht.count;St++){let vt=ht.getX(St),ut=ht.getY(St),yt=ht.getZ(St),ft=.5+.35*Math.sin(vt*113+ut*71+yt*53)+.15*Math.cos(vt*23-ut*47+yt*89),_t=1-$*ft;gt.push(_t,_t,_t)}lt.setAttribute("color",new Ft(gt,3))}let ot=n("stack",e,.34,0,-.05),nt=[[0,0,0,.02],[-.155,0,.04,-.1],[.06,0,.155,.08],[-.095,0,.165,-.05],[-.075,.14,.045,.11],[.03,.14,.1,-.09],[-.02,.28,.075,.06]];for(let[st,$,lt,ht]of nt){let gt=Mt(ot,.075,.075,.14,[p,v,v],st,$+.07,lt,16);gt.rotation.y=ht,j(gt,.06)}function V(st,$,lt,ht){let gt=new bn($,$,lt,16,3),St=gt.attributes.position;for(let ut=0;ut<St.count;ut++){let yt=St.getX(ut),ft=St.getY(ut),_t=St.getZ(ut),Rt=Math.atan2(_t,yt);if(ft>.02){let Gt=Math.exp(-((Rt-ht)**2/.45))*.022;St.setY(ut,ft-Gt),St.setX(ut,yt*(1-Gt*1.4))}if(ft<-.02){let Gt=Math.exp(-((Rt+ht)**2/.35))*.008;St.setX(ut,yt*(1-Gt*1.5))}}gt.computeVertexNormals();let vt=new Xt(gt,[_,x,x]);return vt.castShadow=!0,vt.receiveShadow=!0,j(vt,.07),st.add(vt),vt}let Z=n("ash",e,-.32,0,.06);V(Z,.075,.14,.9).position.set(-.04,.07,-.03);let X=V(Z,.075,.14,-1.2),L=.28;X.rotation.z=L,X.position.set(.085,.07*Math.cos(L)+.075*Math.sin(L)+.002,.06);let Q=-.17,it=.21,T=n("rollAsh",e,Q,.07,it);V(T,.075,.14,.4);let A=n("tongs",e,.165,0,.05);me(A,[[.038,.005,.028],[.024,.18,.016],[.012,.34,0],[.003,.355,-.006]],.0055,o,14,6),me(A,[[.028,.005,-.028],[.018,.18,-.016],[.009,.34,0],[.003,.355,-.006]],.0055,o,14,6),Mt(A,.009,.009,.016,o,.006,.342,0,8).rotation.z=Math.PI/2;let W=n("steam",e),z=new Qn(1,8,6),M=[H[0],B+H[1],b+H[2]],I=[];for(let st=0;st<8;st++){let $=Pt("#f4f1ea",{transparent:!0,depthWrite:!1,opacity:.45}),lt=new Xt(z,$);lt.castShadow=!1,lt.position.set(M[0],M[1],M[2]),lt.scale.setScalar(1e-4),lt.visible=!1,W.add(lt),I.push([lt,$,.85+t()*.4])}let Y=.9,O=1/120,K=120,at=[];for(let st=0;st<5;st++){let $=Pt("#c2b9a8",{transparent:!0,depthWrite:!1,opacity:.55}),lt=new Xt(z,$);lt.castShadow=!1,lt.position.set(Q,.05,it),lt.scale.setScalar(1e-4),lt.visible=!1,W.add(lt);let ht=st/5*Ct+t()*.6,gt=.35+t()*.35,St=Q+.08+Math.cos(ht)*.02,vt=.06,ut=it+Math.sin(ht)*.02,yt=Math.cos(ht)*gt+.25,ft=.65+t()*.45,_t=Math.sin(ht)*gt,Rt=[];for(let Gt=0;Gt<=K;Gt++)Rt.push([St,vt,ut]),ft-=9.8*O,St+=yt*O,vt+=ft*O,ut+=_t*O,vt<.036&&(vt=.036,-ft>.25?(ft*=-.28,yt*=.55,_t*=.55):(ft=0,yt*=.7,_t*=.7));at.push({mesh:lt,mat:$,frames:Rt,baseR:.022+t()*.012,dieT:Y+.62+t()*.25})}let tt=2.6;return r(tt,(st,$,lt)=>{let ht=$*tt,gt=lt?.04*te(mt($,.13,.2)):0;if(y.scale.set(1+gt*.5,1-gt,1+gt*.5),lt){let vt=Ot(mt($,.1,.22))*(1-Ot(mt($,.42,.78)));P.emissiveIntensity=.6+.8*vt}else P.emissiveIntensity=.575+.075*ke(st,1.35)+.05*ke(st,2.85);let St=lt?.004*Ot(mt($,0,.06))*(1-Ot(mt($,.2,.36))):0;if(J.position.set(St*Math.sin(ht*75),B*(1-gt)+Math.abs(St)*.5*Math.cos(ht*62),b+St*.6*Math.cos(ht*88)),lt){let vt=.03*(te(mt($,.02,.07))+te(mt($,.07,.115))),ut=Rr(mt($,.115,.24)),yt=mt($,.365,.692),ft=ut*(1-Ot(mt($,.365,.58))),_t=yt>0&&yt<1?Math.abs(yn(yt,2.6,5.2))*(1-Ot(mt(yt,.75,1)))*.22:0,Rt=Math.min(.68,vt+.6*ft+_t);E.rotation.x=-Rt}if(lt&&$>.211&&$<.95){let vt=Ot(mt($,.212,.346)),yt=.45*De(mt($,.346,.692)),ft=vt*(Math.PI/2)+yt/.075,_t=1,Rt=Q+vt*.055+yt,Gt=ft;if($>=.692){let zt=Ot(mt($,.692,.788)),Ee=Rr(mt($,.81,.942));$<.79?_t=Math.max(.001,1-zt):$<.81?(_t=.001,Rt=Q,Gt=0):(_t=Math.max(.001,Math.min(1,Ee)),Rt=Q,Gt=0)}let Tt=Gt,Vt=.07*Math.abs(Math.cos(Tt))+.075*Math.abs(Math.sin(Tt));T.scale.setScalar(_t),T.rotation.z=-Tt,T.position.set(Rt,_t*(Vt+.0015),it)}I.forEach(([vt,ut,yt],ft)=>{let _t=lt&&$>=.115&&$<=.78,Rt=!lt&&st>0&&ft<4;if(!_t&&!Rt){vt.visible=!1,vt.position.set(M[0],M[1],M[2]),vt.scale.setScalar(1e-4);return}let Gt=_t?mt($,.115+ft*.025,.56+ft*.025):(st*.48+ft/4)%1;if(Gt<=0||Gt>=1){vt.visible=!1,vt.position.set(M[0],M[1],M[2]),vt.scale.setScalar(1e-4);return}vt.visible=!0;let Tt=_t?.7:.4,Vt=_t?.06:.028;vt.position.set(M[0]-Gt*Vt+Math.sin(Gt*6+ft)*.025,M[1]+.015+Gt*Tt,M[2]+Math.cos(Gt*5+ft*1.3)*.022);let zt=(_t?.028:.016)*yt*(.65+1.45*Gt);vt.scale.setScalar(zt),ut.opacity=(_t?.52:.28)*Math.sin(Math.PI*Gt)*(1-.35*Gt)}),at.forEach(vt=>{if(!lt||ht<Y||ht>=vt.dieT){vt.mesh.visible=!1,vt.mesh.position.set(Q,.05,it),vt.mesh.scale.setScalar(1e-4);return}let ut=ht-Y,yt=Math.min(K,Math.max(0,Math.floor(ut/O))),[ft,_t,Rt]=vt.frames[yt],Gt=mt(ht,vt.dieT-.18,vt.dieT);vt.mesh.visible=!0,vt.mesh.position.set(ft,_t,Rt),vt.mesh.scale.setScalar(vt.baseR*(1-Gt*.85)),vt.mat.opacity=.55*(1-Gt)})})}function um(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function pp(i={}){let t=um(i.seed??31),{stage:e,part:n,finish:r}=Ce("handcart",i),s=xe((O,K)=>{O.fillStyle="#5f7480",O.fillRect(0,0,K,K);for(let at=0;at<42;at++){let tt=at*97%499/499*K,st=at*193%503/503*K;O.fillStyle=at%3===0?"rgba(138,76,44,0.45)":"rgba(168,162,152,0.38)",O.fillRect(tt,st,8+at%4*5,4+at%3*3)}O.fillStyle="rgba(155,152,145,0.34)",O.fillRect(0,K*.72,K,K*.14)},512),a=At(Pt("#ffffff",{map:s,flatShading:!0}),"enamel",{age:.6,fade:.16,flatShading:!0,metalness:.34,normalScale:.34}),o=At("#5a554c","iron",{age:.55,fade:.14,flatShading:!0,metalness:.55,normalScale:.4}),l=xe((O,K)=>{O.fillStyle="#3a3632",O.fillRect(0,0,K,K);for(let at=0;at<240;at++){let tt=at*131%509/509*K,st=at*73%499/499*K;O.fillStyle=at%2?"rgba(136,114,88,0.28)":"rgba(164,142,110,0.22)",O.beginPath(),O.ellipse(st,tt,10+at%6*4,4+at%3*2,.2,0,Ct),O.fill()}},512),c=At(Pt("#ffffff",{map:l,flatShading:!1}),"rubber",{age:.55,fade:.14,flatShading:!1,normalScale:.28}),u=["#a1825c","#aa8b64","#b1926b","#a5865f","#9e7f5a"].map(O=>At(O,"timber",{age:.55,fade:.16,flatShading:!0,normalScale:.36})),d=At("#cdb98e","canvas",{age:.38,fade:.14,flatShading:!1,normalScale:.26}),f=xe((O,K)=>{O.fillStyle="#cdb98e",O.fillRect(0,0,K,K),O.fillStyle="rgba(162,56,44,0.78)",O.fillRect(0,K*.3,K,K*.036),O.fillRect(0,K*.66,K,K*.036),O.font=`bold ${Math.round(K*.14)}px "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`,O.textAlign="center",O.textBaseline="middle",O.fillStyle="rgba(156,50,40,0.82)",O.fillText("\uBC31 \uBBF8",K*.28,K*.48),O.fillText("\uBC31 \uBBF8",K*.78,K*.48)},512),g=At(Pt("#ffffff",{map:f,flatShading:!1}),"canvas",{age:.36,fade:.14,flatShading:!1,normalScale:.26}),p=.275,v=.475,m=.24,_=.035;function x(O,K){let at=n(O,e,K,p,0),tt=se(at,m,_,c,0,0,0,24,10);tt.rotation.y=Math.PI/2,he(tt,.07);let st=se(at,.205,.012,o,0,0,0,18,6);st.rotation.y=Math.PI/2;let $=Mt(at,.034,.034,.072,o,0,0,0,12);$.rotation.z=Math.PI/2;for(let lt=0;lt<12;lt++){let ht=lt/12*Ct,gt=lt%2?.018:-.018;It(at,[gt,Math.sin(ht)*.025,Math.cos(ht)*.025],[0,Math.sin(ht)*.202,Math.cos(ht)*.202],.0055,o,6)}return at}let b=x("wheelL",-v),y=x("wheelR",v),S=n("cart",e,0,p,0),C=n("bed",S),N=n("frame",S),w=n("stand",S),G=n("load",S),D=.055,R=1.2,P=.85,B=(P-.04)/5;for(let O=0;O<5;O++){let K=-P/2+B/2+O*(B+.01),at=Nt(C,B,.026,R,.006,u[O],K,D,0,1);he(at,.06)}he(Nt(C,.024,.18,R,.005,u[1],-P/2+.012,D+.095,0,1),.06),he(Nt(C,.024,.18,R,.005,u[3],P/2-.012,D+.095,0,1),.06),he(Nt(C,P,.18,.024,.005,u[0],0,D+.095,-R/2+.012,1),.06);let J=1.5;Mt(N,.016,.016,v*2+.04,o,0,0,0,12).rotation.z=Math.PI/2;for(let O of[-1,1]){let K=O*(P/2+.012);Nt(N,.028,.028,R+.04,.004,a,K,D-.022,0,1),It(N,[K,D+.195,-R/2-.01],[K,D+.195,R/2-.02],.013,a,8);for(let at of[-R/2,0,R/2-.04])It(N,[K,D-.02,at],[K,D+.195,at],.013,a,8);me(N,[[K,D-.022,R/2-.02],[O*.36,D-.025,.92],[O*.31,.002,J]],.015,a,14,8),It(N,[O*.36,0,0],[K,D-.022,.16],.012,o,6),It(N,[O*.36,0,0],[K,D-.022,-.16],.012,o,6)}Nt(N,P+.04,.026,.026,.004,a,0,D-.022,-R/2,1),Nt(N,P+.04,.026,.026,.004,a,0,D-.022,R/2-.02,1),It(N,[-.36,D-.024,.92],[.36,D-.024,.92],.012,a,8),It(N,[-.31,.002,J],[.31,.002,J],.014,a,8);for(let O of[-1,1])It(w,[O*.34,D-.02,-R/2+.05],[O*.34,D-.105,-R/2+.03],.013,o,8);It(w,[-.34,D-.085,-R/2+.035],[.34,D-.085,-R/2+.035],.01,o,6);function H(O,K,at,tt,st,$=0){let lt=ge(O,"sack_"+O.children.length,at,tt,st);lt.rotation.y=$;let ht=ee(lt,.32,.34,.24,K,0,.16,0,14,10),gt=ht.geometry.attributes.position;for(let St=0;St<gt.count;St++){let vt=gt.getX(St),ut=gt.getY(St),yt=gt.getZ(St),ft=Math.exp(-((ut-.65)**2/.18))*.36,_t=ut<-.55?-.55+(ut+.55)*.25:ut;gt.setXYZ(St,vt*(1-ft),_t,yt*(1-ft*.8))}return ht.geometry.computeVertexNormals(),he(ht,.06),Mt(lt,.062,.034,.065,K,0,.345,0,10),se(lt,.034,.008,o,0,.315,0,12,5).rotation.x=Math.PI/2,lt}let E=D+.013,j=H(G,g,-.17,E,-.18,.25),ot=H(G,d,.16,E,-.22,-.32),nt=Nt(G,.28,.048,.25,.015,d,.14,E+.024,.22,2);nt.rotation.y=.12,he(nt,.06);let V=n("extraSack",G,-.02,E+.19,.02);H(V,g,0,0,0,-.18),V.scale.setScalar(1e-4),V.visible=!1;let Z=n("dust",e),q=[];for(let O=0;O<4;O++){let K=ge(Z,"dust"+O,0,.03,-.62),at=Pt("#bdac8e",{transparent:!0,depthWrite:!1,opacity:.55});for(let[tt,st,$,lt]of[[0,0,0,.09],[.04,.02,.02,.06],[-.035,.015,-.02,.055]])ee(K,lt,lt*.6,lt*.8,at,tt,st,$,8,5);K.scale.setScalar(1e-4),K.visible=!1,q.push([K,at])}S.updateMatrixWorld(!0);let X=S.matrixWorld.clone().invert(),L=[],Q=new F;for(let O of[C,N,w])O.traverse(K=>{if(!K.isMesh)return;let at=K.geometry.attributes.position;for(let tt=0;tt<at.count;tt++)Q.fromBufferAttribute(at,tt).applyMatrix4(K.matrixWorld).applyMatrix4(X),L.push(Q.clone())});function it(O){let K=Math.cos(O),at=Math.sin(O),tt=1/0;for(let st=0;st<L.length;st++){let $=L[st].y*K-L[st].z*at;$<tt&&(tt=$)}return tt}let T=0,A=.4;for(let O=0;O<28;O++){let K=(T+A)*.5;p+it(K)>.002?T=K:A=K}let W=T,z=-.75,M=0;for(let O=0;O<28;O++){let K=(z+M)*.5;p+it(K)>.002?M=K:z=K}let I=M;return r(2.8,(O,K,at)=>{if(!at){S.rotation.x=W,S.position.y=p,V.visible=!1,V.scale.setScalar(1e-4),q.forEach(([zt])=>{zt.visible=!1,zt.scale.setScalar(1e-4)});return}let tt=mt(K,0,.125),st=mt(K,.75,.91),$=K>.005&&K<.91;if(V.visible=$,$){let zt=(1-tt*tt)*.85,Ee=.1*te(mt(K,.118,.15)),de=.055*te(mt(K,.375,.455)),oe=1-Ot(st);V.position.y=E+.185+zt+de,V.scale.set(oe*(1+Ee*.5),oe*(1-Ee),oe*(1+Ee*.5))}else V.scale.setScalar(1e-4);let lt=.05*te(mt(K,.375,.455));j.position.y=E+lt,ot.position.y=E+lt*.88;let ht=.03*te(mt(K,.143,.196)),gt=Rr(mt(K,.196,.429),1.35),St=K>.429&&K<.75?Math.sin(Ct*2.2*mt(K,.429,.75))*Math.exp(-3.4*mt(K,.429,.75))*.09:0,vt=Ot(mt(K,.75,.945)),ut=Math.max(0,Math.min(1.06,gt*(1-vt)+St)),yt=W+ht+(I-W)*ut,ft=.04*te(mt(K,.375,.405)),_t=.035*te(mt(K,.925,.955)),Rt=1-ft-_t,Gt=1+(ft+_t)*.5;S.scale.set(Gt,Rt,Gt),yt<I&&(yt=I),S.rotation.x=yt;let Tt=it(yt)*Rt;S.position.y=Math.max(p,.002-Tt);let Vt=-.15*ut;b.rotation.x=Vt,y.rotation.x=Vt,q.forEach(([zt,Ee],de)=>{let oe=mt(K,.375+de*.01,.56+de*.01);if(zt.visible=oe>0&&oe<1,!zt.visible)return;let Dt=(de-1.5)*.16;zt.position.set(Dt+(de%2?.06:-.06)*oe,.035+.09*oe,-.6-.14*oe),zt.scale.setScalar(.55+oe*1.15),Ee.opacity=.55*(1-oe)})})}function dm(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function fp(i={}){let t=dm(i.seed??47),{stage:e,part:n,finish:r}=Ce("popper",i),s=xe((ut,yt)=>{ut.fillStyle="#3a3734",ut.fillRect(0,0,yt,yt);let ft=ut.createLinearGradient(0,yt*.25,0,yt*.85);ft.addColorStop(0,"rgba(20,18,16,0.1)"),ft.addColorStop(.5,"rgba(18,16,14,0.55)"),ft.addColorStop(1,"rgba(42,36,30,0.2)"),ut.fillStyle=ft,ut.fillRect(0,0,yt,yt);for(let _t of[.3,.7])for(let Rt=0;Rt<16;Rt++)ut.fillStyle="rgba(136,72,40,0.42)",ut.fillRect(yt*_t+(Rt%3-1)*4,Rt/16*yt,5,yt*.045)},512),a=At(Pt("#ffffff",{map:s,flatShading:!0}),"iron",{age:.7,fade:.14,flatShading:!0,metalness:.56,normalScale:.44}),o=At("#58534b","iron",{age:.6,fade:.14,flatShading:!0,metalness:.55,normalScale:.4}),l=At("#c9663b","enamel",{age:.55,fade:.16,flatShading:!0,metalness:.32,normalScale:.34}),c=At("#d4a43a","enamel",{age:.35,fade:.15,flatShading:!0,normalScale:.28}),h=At("#8c6645","timber",{age:.45,fade:.14,flatShading:!0,normalScale:.32}),u=At("#2e2c2a","rubber",{age:.35,flatShading:!1,normalScale:.24}),d=At("#c9b58a","canvas",{age:.42,fade:.15,flatShading:!1,normalScale:.26}),f=xe((ut,yt)=>{ut.fillStyle="#e8dfc8",ut.fillRect(0,0,yt,yt);let ft=yt/2,_t=yt/2,Rt=yt*.4;ut.strokeStyle="#a8392c",ut.lineWidth=yt*.045,ut.beginPath(),ut.arc(ft,_t,Rt*.76,-.35,.85),ut.stroke(),ut.strokeStyle="#332d26";for(let Gt=0;Gt<=10;Gt++){let Tt=-Math.PI*1.2+Gt/10*Math.PI*1.45;ut.lineWidth=Gt%2===0?5:3,ut.beginPath(),ut.moveTo(ft+Math.cos(Tt)*Rt*.64,_t+Math.sin(Tt)*Rt*.64),ut.lineTo(ft+Math.cos(Tt)*Rt*.86,_t+Math.sin(Tt)*Rt*.86),ut.stroke()}},256),g=Pt("#ffffff",{map:f,flatShading:!1}),p=Pt("#a8392c",{flatShading:!0}),v=xe((ut,yt)=>{ut.fillStyle="#f2ede0",ut.fillRect(0,0,yt,yt);for(let ft=0;ft<650;ft++){let _t=ft*193%509/509*yt,Rt=ft*317%503/503*yt;ut.fillStyle=ft%3===0?"#e5dcc3":ft%2===0?"#fbfaf5":"#f4efe2",ut.beginPath(),ut.ellipse(_t,Rt,5.5,3.2,ft%7*.45,0,Ct),ut.fill()}},256),m=At(Pt("#ffffff",{map:v,flatShading:!1}),"rubber",{age:.1,flatShading:!1,normalScale:.25}),_=-.22,x=.56,b=n("stand",e,_,0,0),y=.22,S=.18,C=.47;for(let ut of[-1,1])for(let yt of[-1,1])It(b,[ut*(y+.02),.008,yt*(S+.02)],[ut*y,C,yt*S],.014,o,6),he(Re(b,.044,.012,.044,o,ut*(y+.02),.006,yt*(S+.02)),.08);Nt(b,y*2+.04,.026,.028,.003,o,0,C,-S,1),Nt(b,y*2+.04,.026,.028,.003,o,0,C,S,1);for(let ut of[-1,1])Nt(b,.028,.026,S*2+.03,.003,o,ut*y,C,0,1),It(b,[ut*(y+.01),.16,-S],[ut*(y+.01),.16,S],.011,o,6);It(b,[-y,.26,-S],[y,.26,-S],.011,o,6),It(b,[-y,.26,S],[y,.26,S],.011,o,6);for(let ut of[-1,1]){let yt=ut*.255;It(b,[yt,C,-.055],[yt,x,0],.013,o,6),It(b,[yt,C,.055],[yt,x,0],.013,o,6),Mt(b,.022,.022,.032,o,yt,x,0,10).rotation.z=Math.PI/2}It(b,[-.255,x+.01,-.03],[-.255,x+.22,-.03],.011,o,6),It(b,[-.255,x+.22,-.03],[0,x+.22,0],.011,o,6),It(b,[0,x+.22,0],[0,x+.26,0],.01,o,6);let N=n("gauge",b,0,x+.295,0),w=Mt(N,.068,.068,.028,c,0,0,0,16);w.rotation.x=Math.PI/2;let G=Mt(N,.058,.058,.004,g,0,0,.014,16);G.rotation.x=Math.PI/2;let D=n("needle",N,0,0,.019);Re(D,.006,.044,.003,p,0,.018,0),Mt(D,.009,.009,.005,o,0,0,0,8).rotation.x=Math.PI/2,D.rotation.z=.72;let R=n("drum",b,0,x,0),P=n("drumBody",R),B=ye(P,[[.001,-.275],[.095,-.275],[.125,-.225],[.132,-.14],[.132,.14],[.122,.235],[.112,.265],[.095,.265],[.095,.245]],a,18);B.rotation.z=-Math.PI/2,he(B,.07),Mt(P,.014,.014,.6,o,-.02,0,0,10).rotation.z=Math.PI/2;for(let ut of[-.11,.11]){let yt=se(P,.133,.011,o,ut,0,0,18,6);yt.rotation.y=Math.PI/2;for(let ft=0;ft<4;ft++){let _t=ft/4*Ct+.35,Rt=Mt(P,.009,.009,.02,o,ut,Math.cos(_t)*.142,Math.sin(_t)*.142,6);Rt.rotation.x=-_t}}let J=n("drumLid",R,.265,-.112,0),H=ye(J,[[.114,0],[.112,.016],[.088,.044],[.042,.062],[.001,.066]],o,18,0,.112,0);H.rotation.z=-Math.PI/2,Mt(J,.012,.012,.045,o,0,0,0,8).rotation.x=Math.PI/2,Nt(J,.022,.028,.026,.003,o,.015,.215,0,1);let E=n("crank",b,-.3,x,0);It(E,[0,0,0],[-.045,0,0],.011,o,8),It(E,[-.045,0,0],[-.045,-.14,0],.01,o,8),Mt(E,.016,.014,.095,h,-.095,-.14,0,12).rotation.z=Math.PI/2;let j=n("burner",b,0,.29,0);Mt(j,.082,.062,.045,o,0,.022,0,14),se(j,.072,.012,o,0,.045,0,14,6).rotation.x=Math.PI/2,It(j,[-.14,.015,-.06],[0,.015,0],.01,o,8);let ot=Pt("#6f8fd8",{emissive:"#6f8fd8",emissiveIntensity:.85,transparent:!0,opacity:.7,flatShading:!0}),nt=[];for(let[ut,yt,ft]of[[-.032,.024,.055],[.036,.012,.05],[-.005,-.035,.052]]){let _t=new Xt(new rs(.022,ft,8),ot);_t.position.set(ut,.072,yt),_t.castShadow=!1,j.add(_t),nt.push([_t,ft])}let V=-.66,Z=-.14,q=.145,X=n("tank",e,V,0,Z);he(ye(X,[[.092,0],[.112,.005],[.112,.042],[.145,.065],[.145,.34],[.132,.41],[.068,.46],[.042,.465]],l,18),.06);for(let ut of[.85,2.3,-2.3,-.85])It(X,[Math.cos(ut)*.088,.455,Math.sin(ut)*.088],[Math.cos(ut)*.086,.545,Math.sin(ut)*.086],.011,l,6);se(X,.088,.011,l,0,.545,0,16,6).rotation.x=Math.PI/2,Mt(X,.014,.016,.055,o,0,.49,0,8),Mt(X,.028,.028,.01,o,0,.522,0,10),me(X,[[.02,.5,.01],[.18,.44,.05],[.24,.22,.08],[.3,.3,.08]],.01,u,16,6);let L=.1,Q=.9,it=.5,T=.3,A=.2,W=n("cage",e,it,0,0);for(let ut of[-.3,.3])It(W,[ut,.006,-.17],[ut,.135,-.11],.008,o,5),It(W,[ut,.006,.17],[ut,.135,.11],.008,o,5),It(W,[ut,.008,-.17],[ut,.008,.17],.007,o,5);for(let ut=0;ut<6;ut++){let yt=-.4+ut/5*.8,ft=se(W,A,.006,o,yt,T,0,16,5);ft.rotation.y=Math.PI/2}for(let ut=0;ut<8;ut++){let yt=ut/8*Ct+.15,ft=T+Math.sin(yt)*A,_t=Math.cos(yt)*A;It(W,[-.4,ft,_t],[.4,ft,_t],.0055,o,5)}let z=n("sack",e,.54,0,.31);he(ye(z,[[.001,0],[.13,0],[.155,.08],[.145,.22],[.132,.3],[.148,.32],[.125,.29]],d,14),.06);let M=se(z,.138,.022,d,0,.31,0,14,6);M.rotation.x=Math.PI/2,ee(z,.24,.11,.24,m,0,.295,0,12,7);let I=n("puffs",e),Y=new Qn(1,6,4),O=[Pt("#fcfaf4",{roughness:.65}),Pt("#efe7d2",{roughness:.68}),Pt("#e2d6b6",{roughness:.72})],K=.55,at=2.75,tt=1/120,st=Math.round((at-K)/tt),$=90,lt=[];for(let ut=0;ut<$;ut++){let yt=O[ut<8?2:ut%2],ft=new Xt(Y,yt);ft.castShadow=!1,ft.position.set(_+.275,x,0),ft.scale.setScalar(1e-4),ft.visible=!1,I.add(ft);let _t=.8+t()*.45,Rt=t()*.07,Gt=1.65+t()*1,Tt=_+.275+(t()-.5)*.02,Vt=x+(t()-.5)*.08,zt=(t()-.5)*.08,Ee=1.8+t()*2.1,de=.9+t()*1.9,oe=(t()-.5)*2.1,Dt=t()*Ct,Wt=t()*Ct,ve=(t()-.5)*14,et=[];for(let Ve=0;Ve<=st;Ve++){if(Ve*tt<Rt){et.push([Tt,Vt,zt]);continue}et.push([Tt,Vt,zt]);let Te=Vt;de-=9.8*tt,Tt+=Ee*tt,Vt+=de*tt,zt+=oe*tt,Tt>=L&&Tt<=Q&&Math.abs(zt)<=.165&&Te>=.095&&Vt<.105?(Vt=.105,-de>.35?(de*=-.28,Ee*=.65,oe*=.65):(de=0,Ee*=.85,oe*=.85)):Vt<.015&&(Vt=.015,-de>.35?(de*=-.28,Ee*=.58,oe*=.58):(de=0,Ee*=.82,oe*=.82))}lt.push({mesh:ft,sizeMul:_t,delay:Rt,dieT:Gt,yaw:Dt,pitch:Wt,spin:ve,frames:et})}let ht=n("smoke",e),gt=new Qn(1,7,5),St=[];for(let ut=0;ut<5;ut++){let yt=Pt("#dcd4c4",{transparent:!0,depthWrite:!1,opacity:.62}),ft=new Xt(gt,yt);ft.castShadow=!1,ft.position.set(_+.275,x,0),ft.scale.setScalar(1e-4),ft.visible=!1,ht.add(ft),St.push({mesh:ft,mat:yt,ox:.12+ut*.11,oy:x-.02+(t()-.5)*.1,oz:(t()-.5)*.18,baseR:.08+t()*.05})}let vt=2.9;return r(vt,(ut,yt,ft)=>{if(!ft){let Dt=Ct*.25*ut;R.rotation.x=Dt,E.rotation.x=Dt,D.rotation.z=.72+.03*ke(ut,4.5),nt.forEach(([Wt,ve],et)=>{let Ve=1+.1*ke(ut+et*.21,5.2);Wt.scale.set(Ve,Ve,Ve),Wt.position.y=.048+ve*Ve*.45}),lt.forEach(Wt=>{Wt.mesh.visible=!1,Wt.mesh.position.set(_+.275,x,0),Wt.mesh.scale.setScalar(1e-4)}),St.forEach(Wt=>{Wt.mesh.visible=!1,Wt.mesh.position.set(_+.275,x,0),Wt.mesh.scale.setScalar(1e-4)});return}let _t=yt*vt;if(_t<.55)D.rotation.z=.72-1.6*De(mt(_t,0,.45));else if(_t<1.35){let Dt=mt(_t,.55,.68),Wt=mt(_t,.68,1.35),ve=Math.abs(Math.sin(Ct*1.4*Wt))*Math.exp(-3.8*Wt)*.25;D.rotation.z=(.72-1.6)*(1-Ot(Dt))+.72*Ot(Dt)-ve}else D.rotation.z=.72;let Rt=_t<.45?.005*Ot(mt(_t,.05,.45))*Math.sin(_t*95):0,Gt=_t>=.45&&_t<.55?-.01*Ot(mt(_t,.45,.55)):0,Tt=mt(_t,.55,1.55),Vt=_t>=.55&&_t<1.6?-.08*Math.exp(-3.6*Tt)*Math.cos(Ct*1.15*Tt)*(1-Ot(mt(Tt,.75,1))):0,zt=.06*te(mt(_t,.55,.65));b.scale.set(1+zt*.5,1-zt,1+zt*.5),b.position.set(_+Rt+Gt+Vt,Math.abs(Rt)*.25,Rt*.4);let de=(_t<.55?0:Ot(mt(_t,1.85,2.75))*(1-Ot(mt(yt,.94,.99))))*Ct*.4;if(R.rotation.x=de,E.rotation.x=de,_t>=.55&&_t<2.75){let Dt=Rr(mt(_t,.55,.67)),Wt=mt(_t,.67,1.55),ve=Wt>0&&Wt<1?yn(Wt,2.4,4.6)*.35:0,et=Ot(mt(_t,1.65,2.68)),Ve=(1.9*Dt*(1-.48*Ot(mt(_t,.67,1.15)))+ve)*(1-et);J.rotation.z=-Math.max(0,Math.min(2.05,Ve))}if(_t>=.55&&_t<1.65){let Dt=mt(_t,.55,1.65),Wt=.08*yn(Dt,2,4)*(1-Ot(mt(Dt,.72,1)));X.rotation.z=Wt,X.position.y=q*Math.abs(Math.sin(Wt))}let oe=1-Ot(mt(yt,.92,.98));nt.forEach(([Dt,Wt],ve)=>{let et=1+.09*oe*Math.sin(_t*18+ve*2.1);Dt.scale.set(et,et,et),Dt.position.y=.048+Wt*et*.45}),St.forEach((Dt,Wt)=>{let ve=mt(_t,.55+Wt*.02,2.35+Wt*.04);if(ve<=0||ve>=1){Dt.mesh.visible=!1,Dt.mesh.position.set(_+.275,x,0),Dt.mesh.scale.setScalar(1e-4);return}Dt.mesh.visible=!0,Dt.mesh.position.set(Dt.ox+ve*.55,Dt.oy+ve*.42,Dt.oz*(.6+ve)),Dt.mesh.scale.setScalar(Dt.baseR*(.65+2.2*ve)),Dt.mat.opacity=.62*Math.sin(Math.PI*ve)*(1-.5*ve)}),lt.forEach(Dt=>{let Wt=_t-K;if(Wt<Dt.delay||_t>=Dt.dieT){Dt.mesh.visible=!1,Dt.mesh.position.set(_+.275,x,0),Dt.mesh.scale.setScalar(1e-4);return}let ve=Math.min(st,Math.max(0,Math.floor(Wt/tt))),[et,Ve,Wn]=Dt.frames[ve],Te=mt(_t,Dt.dieT-.25,Dt.dieT),Xn=Dt.sizeMul*(1-Te);if(Xn<=.02){Dt.mesh.visible=!1,Dt.mesh.position.set(_+.275,x,0),Dt.mesh.scale.setScalar(1e-4);return}Dt.mesh.visible=!0,Dt.mesh.position.set(et,Ve,Wn),Dt.mesh.rotation.set(Dt.pitch+Wt*Dt.spin,Dt.yaw+Wt*Dt.spin*.7,0),Dt.mesh.scale.set(.011*Xn,.006*Xn,.0065*Xn)})})}function pm(i={}){let t=up(i),e=[];t.root.traverse(s=>{s.isGroup&&s!==t.root&&e.push([s,s.position.clone()])});let n=!1,r={root:t.root,parts:t.parts,triangles:t.triangleCount,idleEnabled:i.idle!==!1,update(s){for(let[a,o]of e)a.position.copy(o);r.idleEnabled||n?t.update(s):t.update(0)},playGag(){return n=!0,t.playGag().finally(()=>{n=!1})},setDrawer:t.setDrawer,toggleDrawer:t.toggleDrawer,isDrawerOpen:t.isDrawerOpen,dispose(){t.dispose()}};return r}var Gh=[["mompe","\uAF43\uBB34\uB2AC \uBAB8\uBE7C",tp,14e3,"\uAE30\uB465 1.6 m \xB7 \uBC14\uC9C0 \uC57D 1.3 m","\uD070\uBC14\uB78C\uC774 \uBD88\uBA74 \uB450 \uB2E4\uB9AC\uAC00 \uCE58\uC19F\uACE0 \uC67C\uCABD \uC9D1\uAC8C\uAC00 \uD280\uC5B4 \uC624\uB985\uB2C8\uB2E4.","512px \uB0A0\uC5FC\xB7\uC9C1\uC870 \uB178\uBA40\uB9F5, 28\uAC01 \uACE1\uBA74 \uC2E4\uB8E8\uC5E3, \uAE30\uB465 \uBC27\uC904\xB7\uB3CC\xB7\uD480\uC78E\uACFC \uD568\uAED8 \uB4E4\uB9B4 \uB54C \uBCF4\uC774\uB294 \uD5C8\uB9AC\xB7\uBC1C\uBAA9 \uC548\uAC10 \uD14C\uB450\uB9AC\uC640 \uBB3C\uB9BC \uD648\xB7\uC2A4\uD504\uB9C1\uC774 \uC788\uB294 \uC785\uCCB4 \uBE68\uB798\uC9D1\uAC8C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-2.2,0,-1.25]],["walker-cart","\uD560\uBA38\uB2C8 \uC720\uBAA8\uCC28",ep,18e3,"\uB108\uBE44 0.55 m \xB7 \uB192\uC774 0.85 m","\uC190\uC218\uB808\uAC00 1 m\uB97C \uB0B4\uB2EC\uB9AC\uBA70 \uB69C\uAED1\uACFC \uB300\uD30C\uAC00 \uB4E4\uC369\uC785\uB2C8\uB2E4.","\uCFE0\uC158 \uB4F1\uBC1B\uC774\xB7\uCE90\uC2A4\uD130 \uD3EC\uD06C\xB75\uC2A4\uD3EC\uD06C \uBC14\uD034\uC640 \uD568\uAED8 \uBCF4\uC790\uAE30 \uC18D \uD770 \uBFCC\uB9AC\xB7\uC794\uBFCC\uB9AC\xB7\uD770 \uB300\uAE4C\uC9C0 \uC774\uC5B4\uC9C4 \uD1B5\uB300\uD30C, \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC14\uAD6C\uB2C8 \uC548\uCABD \uBC30\uCD94\xB7\uBB34\xB7\uC0AC\uACFC\xB7\uBCF4\uB530\uB9AC\uB97C \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[-1.52,0,.35]],["kimchi","\uD3EC\uAE30\uAE40\uCE58",np,28e3,"\uAE38\uC774 \uC57D 0.35 m","\uBC11\uB3D9\uC744 \uCD95\uC73C\uB85C \uD718\uB450\uB974\uBA74 \uBC30\uCDA7\uC78E\uC774 \uBC8C\uC5B4\uC9C0\uACE0 \uACE0\uCDA7\uAC00\uB8E8\uAC00 \uD291\uB2C8\uB2E4.","\uB0B4\uBD80 \uB808\uD37C\uB7F0\uC2A4(kimchi-inside)\uC5D0 \uB9DE\uCD98 4\uB2E8 \uB3D9\uC2EC\uC6D0 \uAD6C\uC870(\uC18D\uB300\xB7\uBC84\uD130\uC610\uB85C\uC6B0 \uC18D\uC2EC \uBD09\uC624\uB9AC\xB7\uB0B4/\uC911/\uAC89\uC78E)\uC640 \uCD08\uC2B9\uB2EC\uD615 \uC591\uB150 \uD328\uB4DC\xB7\uBB34\uCC44\xB7\uCABD\uD30C\xB7\uB9C8\uB298\xB7\uCC38\uAE68 \uC18C\uB97C \uCC44\uC6B0\uACE0, \uC6D0\uC2EC\uB825\xB7\uAC10\uC1E0 \uD0C4\uC131\xB7\uD3EC\uBB3C\uC120 \uB099\uD558 \uBB3C\uB9AC \uB3D9\uC791\uC744 \uC801\uC6A9\uD588\uC2B5\uB2C8\uB2E4.",[.22,0,1.39]],["tiller","\uACBD\uC6B4\uAE30",ip,24e3,"\uCC38\uC870\uD615 \uAE38\uC774 \uC57D 2.3 m","\uC2DC\uB3D9\uC744 \uAC78\uBA74 \uB2E4\uC12F \uBC88\uC758 \uB9E4\uC5F0 \uB4A4\uC5D0 \uD070 \uC5F0\uAE30\uAC00 \uD55C \uBC88 \uD130\uC9D1\uB2C8\uB2E4.","V\uC790 \uC250\uBE0C\uB860 \uD0C0\uC774\uC5B4, 6\uC2A4\uD3EC\uD06C \uD50C\uB77C\uC774\uD720, \uC774\uC911 \uBCA8\uD2B8\uC640 \uD568\uAED8 \uB808\uC778\uCEA1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC18D\uBE48 \uBC30\uAE30\uAD00 \uADF8\uC744\uC74C \uAD6C\uBA4D\xB7\uD78C\uC9C0 \uC554, \uB77C\uB514\uC5D0\uC774\uD130 \uB0B4\uBD80 \uCF54\uC5B4\xB7\uB2E4\uC5FD \uB9E4\uC5F0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[1.83,0,-.12]],["village-speaker","\uB9C8\uC744 \uBC29\uC1A1 \uD655\uC131\uAE30",rp,16e3,"\uC804\uBD07\uB300 2.2 m \xB7 \uAC00\uB85C\uB300 1.55 m","\uB450 \uB098\uD314\uC774 \uBD80\uD480\uBA70 \uB124 \uBC15\uC790\uC5D0 \uB9DE\uCDB0 \uC74C\uD30C \uACE0\uB9AC\uB97C \uB0B4\uBCF4\uB0C5\uB2C8\uB2E4.","\uB3C4\uC790\uAE30 \uC560\uC790\xB7\uB9C8\uC744\uBC29\uC1A1 \uD45C\uC9C0\uD310\xB7\uC544\uC5F0 \uB098\uD314\uACFC \uD568\uAED8 \uB098\uD314 \uB0B4\uBD80 \uC74C\uD5A5 \uD0C0\uACF5 \uB9C1\xB7\uB3C4\uD30C\uAD00 \uBAA9, \uD6C4\uBA74 \uBC29\uC218 \uCF00\uC774\uBE14 \uAE00\uB79C\uB4DC \uCEE4\uB125\uD130, \uD45C\uC9C0\uD310 \uB4B7\uBA74 \uCCA0\uC81C \uBE0C\uB798\uD0B7\uC744 \uCD94\uAC00\uD588\uC2B5\uB2C8\uB2E4.",[-.32,0,-1.62]],["jangdok","\uC7A5\uB3C5\uB300",sp,2e4,"\uCC38\uC870\uD615 \uD070 \uB3C5 \uC57D 0.64 m","\uC791\uC740 \uB3C5\uBD80\uD130 \uB69C\uAED1\uC774 \uC19F\uACE0 \uD070 \uB3C5\uBD80\uD130 \uCC28\uB840\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4.","18\uAC01 \uC720\uC57D \uC639\uAE30\xB7\uC790\uC5F0\uC11D \uB3CC\uB2E8\xB7\uAD11\uBAA9\uCC9C \uB9E4\uB4ED\uACFC \uD568\uAED8 \uB69C\uAED1 \uC548\uCABD \uD14C\uB450\uB9AC \uD131, \uD070 \uB3C5(\uAC04\uC7A5\xB7\uCC38\uC22F\xB7\uAC74\uACE0\uCD94)\xB7\uC911\uAC04 \uB3C5(\uACE0\uCD94\uC7A5)\xB7\uC791\uC740 \uB3C5(\uB41C\uC7A5) \uB0B4\uBD80 \uC7A5\uB958 \uD45C\uBA74\uC744 \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[1.04,0,-1.73]],["darai","\uBE68\uAC04 \uACE0\uBB34 \uB2E4\uB77C\uC774",ap,12e3,"\uC9C0\uB984 0.80 m \xB7 \uAE4A\uC774 0.30 m","\uB2E4\uB77C\uC774\uAC00 \uBAA8\uC11C\uB9AC\uB85C \uC77C\uC5B4\uC11C\uC11C \uB3CC\uB2E4\uAC00 \uBA3C\uC9C0\uB97C \uB0B4\uBA70 \uC8FC\uC800\uC549\uC2B5\uB2C8\uB2E4.","48\uAC01 \uACE0\uBB34 \uBAB8\uCCB4\xB71024px \uBB3C\uB54C\uC640 \uAE01\uD798\uC5D0 \uB354\uD574 \uB4A4\uC9D1\uD600 \uD68C\uC804\uD560 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC11\uBC14\uB2E5 2\uB2E8 \uB3D9\uC2EC\uC6D0 \uBC14\uB2E5 \uB9C1, 8\uAC1C \uBC29\uC0AC\uD615 \uBCF4\uAC15 \uB9AC\uBE0C, \uC0AC\uCD9C \uAC8C\uC774\uD2B8 \uD754\uC801\uACFC 3\uACB9 \uBA3C\uC9C0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-.57,0,1.12]],["crt-tv","\uBE0C\uB77C\uC6B4\uAD00 TV",op,18e3,"\uB108\uBE44 0.70 m \xB7 \uC548\uD14C\uB098 \uD3EC\uD568 \uC57D 1.04 m","\uC606\uAD6C\uB9AC\uAC00 \uB35C\uCEF9\uD558\uACE0 \uD654\uBA74\uC774 \uAD6C\uB974\uB2E4\uAC00 \uC7A0\uAE50 \uCEEC\uB7EC\uBC14\uB85C \uBC14\uB01D\uB2C8\uB2E4.","\uACE0\uAD11\uD0DD \uCCAD\uB85D \uC720\uB9AC\xB7\uBCA0\uBCA8 \uD569\uD310 \uCE90\uBE44\uB2DB\xB73\uB2E8 \uC548\uD14C\uB098\uC640 \uD568\uAED8 \uBD80\uD488 \uD3BC\uCE58\uAE30 \uBC0F \uD1B5\uD48D\uAD6C\uC5D0\uC11C \uBCF4\uC774\uB294 \uB0B4\uBD80 CRT \uAE54\uB54C\uAE30, \uAD6C\uB9AC \uD3B8\uD5A5 \uCF54\uC77C, \uB179\uC0C9 PCB \uAE30\uD310\uACFC \uC2A4\uD53C\uCEE4 \uCF58\uC744 \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.",[-2.33,0,1.22]],["rice-cooker","\uAF43\uBB34\uB2AC \uBCF4\uC628\uBC25\uC1A5",lp,16e3,"\uC9C0\uB984 \uC57D 0.32 m \xB7 \uC190\uC7A1\uC774 \uD3EC\uD568 \uC57D 0.37 m","\uC555\uB825\uC774 \uCC28\uBA74 \uAE40\uC774 \uCE58\uC19F\uACE0 \uB69C\uAED1\uACFC \uC190\uC7A1\uC774\uAC00 \uD280\uC5B4 \uC624\uB985\uB2C8\uB2E4.","\uC815\uBA74 \uC911\uC559 \uAF43\uBB34\uB2AC \uB760\xB7\uC2AC\uB86F \uC99D\uAE30\uAD6C\uC640 \uD568\uAED8 \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC218\uC704 \uB208\uAE08 \uB0B4\uC1A5 \uC18D \uC724\uAE30 \uB098\uB294 \uACE0\uBD09 \uD770\uC300\uBC25, \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uC18D\uB69C\uAED1\xB7\uACE0\uBB34 \uD328\uD0B9\xB7\uACBD\uCCA9\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.13,0,.76]],["stand-fan","\uC2A4\uD0E0\uB4DC \uC120\uD48D\uAE30",cp,2e4,"\uB192\uC774 \uC57D 1.2 m \xB7 \uB9DD \uC9C0\uB984 0.62 m","\uD130\uBCF4 \uBC84\uD2BC\uC774 \uB20C\uB9AC\uBA74 \uACE0\uAC1C\uB97C \uD754\uB4E4\uACE0 \uBC1B\uCE68\uC774 \uB450 \uBC88 \uB701\uB2C8\uB2E4.","\uB808\uD37C\uB7F0\uC2A4 \uBE44\uC728\uC5D0 \uB9DE\uCD98 \uBBFC\uD2B8 \uB3D4\xB7\uBC18\uD22C\uBA85 \uB0A0\uAC1C\xB714\uC0B4 \uCCA0\uB9DD\uACFC \uD568\uAED8 \uC810\uD504 \uC2DC \uBCF4\uC774\uB294 \uBC11\uBA74 \uC8FC\uCCA0 \uBB34\uAC8C\uCD94\xB7\uCCB4\uACB0 \uBCFC\uD2B8, \uBAA8\uD130 \uB0B4\uBD80 \uAD6C\uB9AC \uCF54\uC77C \uD78C\uD2B8\uC640 \uD68C\uC804\uCD95 \uBD80\uC2F1\uC744 \uBCF4\uAC15\uD588\uC2B5\uB2C8\uB2E4.",[.6,0,-.22]],["rice-dispenser","\uACC4\uB7C9 \uC300\uD1B5",pm,3e3,"\uAC00\uB85C 0.40 m \xB7 \uB192\uC774 0.62 m","\uB808\uBC84\uB97C \uB204\uB974\uBA74 \uC300\uC774 \uC3DF\uC544\uC838 \uC11C\uB78D\uC774 \uB118\uCE58\uACE0 \uB69C\uAED1\uC774 \uD401 \uC5F4\uB9BD\uB2C8\uB2E4.","\uBAA8\uC11C\uB9AC\uB97C \uAE4E\uC740 \uD06C\uB9BC\uC0C9 2\uB2E8 \uBAB8\uD1B5\xB7\uAE08\uC18D \uB760\uC640 \uB9AC\uBCB3, \uD558\uB298\uC0C9 \uB808\uBC84\xB7\uAF43\uBB34\uB2AC \uB760, \uC300 \uCC3D \uC218\uC704, \uC606\uBA74 \uACC4\uB7C9 \uB2E4\uC774\uC5BC, \uC11C\uB78D \uC18D \uC300\uB354\uBBF8\uC640 200\uC54C \uB0B1\uC54C \uBB3C\uB9AC\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.8,0,.7],"rice-dispenser.jpg"],["yeontan-stove","\uC5F0\uD0C4 \uD654\uB355",dp,8e3,"\uD654\uB355 \uB192\uC774 0.38 m \xB7 \uC8FC\uC804\uC790 \uD3EC\uD568 0.62 m","\uC8FC\uC804\uC790\uAC00 \uB053\uC5B4 \uB69C\uAED1\uC774 \uD280\uACE0, \uC5F0\uD0C4\uC7AC\uAC00 \uB370\uAD74\uB370\uAD74 \uAD74\uB7EC\uAC11\uB2C8\uB2E4.","\uD568\uC11D \uC6D0\uD1B5 \uD654\uB355\xB722\uAD6C\uBA4D \uC5F0\uD0C4 \uB354\uBBF8\xB7\uAE68\uC9C4 \uC5F0\uD0C4\uC7AC\xB7\uC5F0\uD0C4\uC9D1\uAC8C\xB7\uC591\uC740 \uC8FC\uC804\uC790\uC640 \uBD88\uC528 \uBC1C\uAD11, \uADF8\uC744\uC74C\uACFC \uCC0C\uADF8\uB7EC\uC9D0\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-1.2,0,-.75]],["handcart","\uB9AC\uC5B4\uCE74",pp,9e3,"\uAE38\uC774 2.1 m \xB7 \uB108\uBE44 1.0 m","\uC9D0\uC744 \uD558\uB098 \uB354 \uC5B9\uC790 \uC190\uC7A1\uC774\uAC00 \uD558\uB298\uB85C \uC19F\uACE0 \uC9D0\uCE78 \uB4A4\uAC00 \uCFF5 \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4.","\uB098\uBB34 \uD310\uC7AC \uC9D0\uCE78\xB7\uD68C\uCCAD\uC0C9 \uCCA0\uC81C \uD504\uB808\uC784\xB712\uC2A4\uD3EC\uD06C \uACE0\uBB34\uBC14\uD034\xB7\uC300\uC790\uB8E8 \uB450 \uD3EC\uB300\uC640 \uBE48 \uB9C8\uB300, \uC190\uC7A1\uC774 \uD398\uC778\uD2B8 \uBC97\uACA8\uC9D0\uACFC \uBC14\uD034 \uD759\uB54C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[2.25,0,1.15]],["popper","\uBEE5\uD280\uAE30 \uAE30\uACC4",fp,1e4,"\uAC00\uB85C 1.6 m \xB7 \uB192\uC774 0.95 m","\uC555\uB825\uACC4\uAC00 \uB05D\uAE4C\uC9C0 \uC624\uB974\uBA74 \uBEE5! \uC18C\uB9AC\uC640 \uD568\uAED8 \uB69C\uAED1\uC774 \uC5F4\uB9AC\uACE0 \uD280\uBC25\uC774 \uC3DF\uC544\uC9D1\uB2C8\uB2E4.","\uADF8\uC744\uB9B0 \uBB34\uC1E0 \uC555\uB825\uD1B5\xB7\uD06C\uB7AD\uD06C\xB7\uB178\uB780 \uD14C \uC555\uB825\uACC4\xB7\uAC00\uC2A4 \uD654\uAD6C\uC640 \uC8FC\uD669 \uAC00\uC2A4\uD1B5\xB7\uCCA0\uB9DD \uD1B5\xB7\uD280\uBC25 \uC790\uB8E8, \uD280\uBC25 90\uC54C \uBB3C\uB9AC\uC640 \uBC18\uB3D9 \uBC00\uB9BC\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[2.38,0,-1.65]]].map(([i,t,e,n,r,s,a,o,l=i+".png"])=>({id:i,name:t,create:e,budget:n,size:r,gag:s,difference:a,position:o,ref:l}));var qe=i=>document.getElementById(i),Hh=document.body.dataset.prefix,mp=Gh.find(i=>i.id===document.body.dataset.item),vp=qe("stage"),Ea=qe("scene"),vi=new al({canvas:Ea,antialias:!0,alpha:!1});vi.setPixelRatio(Math.min(devicePixelRatio,2));vi.shadowMap.enabled=!0;vi.shadowMap.type=ko;vi.toneMapping=va;vi.toneMappingExposure=1.04;vi.outputColorSpace=Oe;var sr=new gr,_i=new sn(32,1,.003,80),Cr=new cl(_i,Ea);Cr.enableDamping=!0;Cr.maxPolarAngle=Math.PI*.48;var{key:Wh}=Yd(sr,vi);Wh.shadow.intensity=.38;var Cs=new Xt(new en(120,120),Pt("#e0dfd4"));Cs.rotation.x=-Math.PI/2;Cs.receiveShadow=!0;Cs.position.y=-.012;sr.add(Cs);var Pr=new ze;Pr.name="yard";sr.add(Pr);Re(Pr,6.75,.12,4.85,"#b6a083",0,-.072,0);var fm="#927757",mm="#aa8b67";for(let i=0;i<10;i++){let t=-3.15+i*.7;Mt(Pr,.031,.046,.47,fm,t,.235,-2.24,7)}for(let i of[.18,.36])It(Pr,[-3.16,i,-2.24],[3.16,i,-2.24],.026,mm,6);for(let i=0;i<33;i++){let t=-3.14+i*71%621*.01,e=-2.12+i*31%19*.008,n=.05+i%4*.018;for(let r of[-1,1])It(Pr,[t,0,e],[t+r*.025,n,e-.014],.009,"#888b63",3,.001)}var yi=Gh.map(i=>{let t=i.create();sr.add(t.root);let e=new ze;return e.add(Jd(t.root).mesh),sr.add(e),{...i,api:t,contact:e}}),gm=qe("list"),yp=new Map,Me=null,As=!0,Fi=!1,Xh=null,Rs=!1,fl=0;for(let i of yi){let t=document.createElement("button");t.className="row",t.setAttribute("aria-pressed","false");let e=new Image;e.src=Hh+"references/"+i.ref,e.alt="";let n=document.createElement("b");n.textContent=i.name;let r=document.createElement("small");r.textContent=i.api.triangles.toLocaleString()+" \u25B3",t.append(e,n,r),t.onclick=()=>gl(i),gm.append(t),yp.set(i,t)}function _m(i){let t=new Set;return i.root.traverse(e=>{e.isGroup&&!["motion",i.root.name].includes(e.name)&&t.add(e.name)}),[...t]}function wa(){let i=new F,t=new F;Me?(new je().setFromObject(Me.api.root).getSize(t),new je().setFromObject(Me.api.root).getCenter(i)):(i.set(0,.48,-.18),t.set(6.75,2.2,4.8)),Me&&Rs&&(Me.id==="walker-cart"?(i.z+=.5,t.z+=1.1,t.y=Math.max(t.y,1.24)):Me.id==="kimchi"?(i.x=.065,t.x=.78,t.z=.68):Me.id==="popper"?(i.x+=.22,t.x+=.55,t.y=Math.max(t.y,1.35)):Me.id==="handcart"?(i.y+=.18,t.y=Math.max(t.y,1.35)):(t.multiplyScalar(Me.id==="darai"?1.46:1.24),i.y+=t.y*.055));let e=Me?Zd(Me.id):new F(2.8,3.25,6.45),n=Me?Math.max(t.y,t.x/_i.aspect,t.z*.72/_i.aspect,(t.x+t.z)*.49):Math.max(4.55,7.05/_i.aspect),r=(Me?1.32:1.13)*n/(2*Math.tan(Tr.degToRad(_i.fov/2)))+(Me?.id==="walker-cart"?.44:0);Cr.target.copy(i),_i.position.copy(i).addScaledVector(e.normalize(),r),Cr.minDistance=r*.2,Cr.maxDistance=r*3.2,Cr.update();let s=Me?Math.max(n*1.25,1.2):5;Object.assign(Wh.shadow.camera,{left:-s,right:s,top:s,bottom:-s}),Wh.shadow.camera.updateProjectionMatrix()}function gl(i){Me=i,Fi=!1,Xh=null,Rs=!1,fl++;for(let e of yi)e.api.root.visible=!i||e===i,e.api.root.position.fromArray(i?[0,0,0]:e.position),e.api.root.rotation.y=!i&&e.id==="tiller"?-.68:0,e.contact.position.copy(e.api.root.position),e.contact.rotation.copy(e.api.root.rotation),e.contact.visible=e.api.root.visible,e.api.idleEnabled=As,e.api.update(0),yp.get(e).setAttribute("aria-pressed",String(e===i));Pr.visible=!i,Cs.position.y=i?-6e-4:-.135,sr.background=new Zt(i?"#eeeee7":"#e2e2d4"),Cs.material.color.set(i?"#e3e3d7":"#d4d4c1"),qe("label").textContent=i?i.name:"\uC5F4\uB124 \uAC00\uC9C0 \uC18C\uD488\uC774 \uB193\uC778 \uB9C8\uB2F9",qe("gag").textContent=i?"\uAC1C\uADF8!":"\uBAA8\uB450 \uAC1C\uADF8!",qe("explode").hidden=!i,qe("explode").setAttribute("aria-pressed","false"),qe("explode").textContent="\uBD80\uD488 \uD3BC\uCE58\uAE30",qe("stats").textContent=i?i.api.triangles.toLocaleString()+" / "+i.budget.toLocaleString()+" \u25B3":yi.reduce((e,n)=>e+n.api.triangles,0).toLocaleString()+" \u25B3";let t=qe("detail");if(t.replaceChildren(),i){let e=document.createElement("a");e.href=Hh+"references/"+i.ref,e.target="_blank";let n=new Image;n.src=e.href,n.alt=i.name+" \uC0DD\uC131 \uB808\uD37C\uB7F0\uC2A4",e.append(n);let r=document.createElement("div"),s=document.createElement("h2");s.textContent=i.name;let a=document.createElement("p");a.className="muted",a.textContent=i.size;let o=document.createElement("p");o.textContent=i.gag;let l=document.createElement("a");l.href=Hh+"props/"+i.id+"/"+i.id+".preview.html",l.textContent="\uAC1C\uBCC4 \uBBF8\uB9AC\uBCF4\uAE30";let c=document.createElement("a");c.href=e.href,c.target="_blank",c.textContent="\uB808\uD37C\uB7F0\uC2A4 \uC6D0\uBCF8";let h=document.createElement("details"),u=document.createElement("summary");u.textContent="\uBD80\uD488\uACFC \uB808\uD37C\uB7F0\uC2A4 \uCC28\uC774";let d=document.createElement("p");d.textContent=_m(i.api).join(" \xB7 ");let f=document.createElement("p");f.textContent=i.difference,h.append(u,f,d),r.append(s,a,o,c,l,h),t.append(e,r)}else{let e=document.createElement("div"),n=document.createElement("h2"),r=document.createElement("p");n.textContent="\uD55C \uB9C8\uB2F9\uC5D0 \uB193\uACE0 \uBCF4\uB294 \uC2E4\uC81C \uD06C\uAE30",r.textContent="\uC18C\uD488\uC744 \uB204\uB974\uBA74 \uAC00\uAE4C\uC774\uC11C \uB3CC\uB824 \uBCF4\uACE0, \uC0DD\uC131 \uC774\uBBF8\uC9C0\uC640 \uAC8C\uC784 \uBAA8\uB378\uC744 \uBE44\uAD50\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",e.append(n,r),t.append(e)}wa()}qe("yard").onclick=()=>gl(null);qe("gag").onclick=()=>{Fi=!1,xp();let i=++fl;Me&&!Rs&&(Rs=!0,wa()),Promise.all((Me?[Me]:yi).map(t=>(t.contact.visible=!1,t.api.playGag()))).then(()=>{if(i===fl)for(let t of Me?[Me]:yi)t.contact.visible=t.api.root.visible&&!Fi;i===fl&&Rs&&(Rs=!1,wa())})};qe("idle").onclick=()=>{As=!As,yi.forEach(i=>i.api.idleEnabled=As),qe("idle").setAttribute("aria-pressed",String(As)),qe("idle").textContent="\uB300\uAE30 \uB3D9\uC791 "+(As?"\uCF1C\uC9D0":"\uAEBC\uC9D0")};function xp(){qe("explode").setAttribute("aria-pressed",String(Fi)),qe("explode").textContent=Fi?"\uBD80\uD488 \uBAA8\uC73C\uAE30":"\uBD80\uD488 \uD3BC\uCE58\uAE30"}qe("explode").onclick=()=>{Fi=!Fi,Me.contact.visible=!Fi,xp()};qe("reset").onclick=wa;var gp=new fa,_p=new bt,ml=null;Ea.addEventListener("pointerdown",i=>ml=[i.clientX,i.clientY]);Ea.addEventListener("pointerup",i=>{if(!ml||Math.hypot(i.clientX-ml[0],i.clientY-ml[1])>5)return;let t=Ea.getBoundingClientRect();_p.set(2*(i.clientX-t.left)/t.width-1,1-2*(i.clientY-t.top)/t.height),gp.setFromCamera(_p,_i);let e=[];for(let a of Me?[Me]:yi)a.api.root.traverseVisible(o=>{o.isMesh&&e.push(o)});let n=gp.intersectObjects(e,!1)[0];if(!n)return;let r=n.object;if(Me){Xh=r.parent.name,qe("label").textContent=Me.name+" \xB7 "+Xh;return}for(;r.parent&&r.parent!==sr;)r=r.parent;let s=yi.find(a=>a.api.root===r);s&&gl(s)});function Mp(){let{width:i,height:t}=vp.getBoundingClientRect();vi.setSize(i,t,!1),_i.aspect=i/t,_i.updateProjectionMatrix(),wa()}Mp();gl(mp?yi.find(i=>i.id===mp.id):null);new ResizeObserver(Mp).observe(vp);var Vh=0;vi.setAnimationLoop(i=>{let t=Vh?Math.min((i-Vh)/1e3,.12):0;Vh=i;for(let e of Me?[Me]:yi)e.api.update(t);if(Me&&Fi){let e=new je().setFromObject(Me.api.root).getCenter(new F);Me.api.root.updateMatrixWorld(!0);let n=Me.api.root.children[0];n.traverse(r=>{!r.isGroup||r===n||(r.parent===n?r.position.sub(e).multiplyScalar(1.47).add(e):r.position.multiplyScalar(1.29))})}Cr.update(),vi.render(sr,_i)});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
