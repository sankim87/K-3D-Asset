(()=>{var tr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},er={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wu=0,uc=1,Au=2;var _a=1,Go=2,ds=3,ps=0,fn=1,se=2,mi=0,va=1,dc=2,pc=3,fc=4,Ru=5;var fs=100,Cu=101,Pu=102,Iu=103,Lu=104,Du=200,Nu=201,Uu=202,Fu=203,Ou=204,Bu=205,zu=206,ku=207,Gu=208,Hu=209,Vu=210,Wu=211,Xu=212,ju=213,qu=214,mc=0,gc=1,_c=2,Ho=3,vc=4,yc=5,xc=6,Mc=7,Yu=0,Zu=1,Ju=2,ti=0,bc=1,Sc=2,Tc=3,ya=4,Ec=5,wc=6,Ac=7;var Rc=300,ms=301,xr=302,Vo=303,Wo=304,xa=306,ln=1e3,ui=1001,ro=1002,pn=1003,Ku=1004;var Ma=1005;var rn=1006,Xo=1007;var Mr=1008;var Nn=1009,Cc=1010,Pc=1011,gs=1012,jo=1013,Ni=1014,Gn=1015,gi=1016,qo=1017,Yo=1018,_s=1020,Ic=35902,Lc=35899,$u=1021,Qu=1022,ei=1023,nr=1026,br=1027,Zo=1028,Jo=1029,vs=1030,Dc=1031;var Nc=1033,Ko=33776,$o=33777,Qo=33778,tl=33779,Uc=35840,Fc=35841,Oc=35842,Bc=35843,zc=36196,kc=37492,Gc=37496,Hc=37488,Vc=37489,Wc=37490,Xc=37491,jc=37808,qc=37809,Yc=37810,Zc=37811,Jc=37812,Kc=37813,$c=37814,Qc=37815,th=37816,eh=37817,nh=37818,ih=37819,rh=37820,sh=37821,ah=36492,oh=36494,lh=36495,ch=36283,hh=36284,uh=36285,dh=36286;var js=2300,so=2301,io=2302,$l=2303,Ql=2400,tc=2401,ec=2402;var td=0,ed=1,ni="",Oe="srgb",mr="srgb-linear",qs="linear",Ee="srgb";var fr=7680;var nd=512,id=513,rd=514,el=515,sd=516,ad=517,nl=518,od=519,nc=35044;var ph="300 es",Pi=2e3,$r=2001;function Ip(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){let i=Ys("canvas");return i.style.display="block",i}var Jh={},Qr=null;function fh(...i){let t="THREE."+i.shift();Qr?Qr("log",t,...i):console.log(t,...i)}function cd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){let t="THREE."+(i=cd(i)).shift();if(Qr)Qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){let t="THREE."+(i=cd(i)).shift();if(Qr)Qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zs(...i){let t=i.join(" ");t in Jh||(Jh[t]=!0,Zt(...i))}function hd(i,t,e){return new Promise(function(n,r){setTimeout(function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}},e)})}var ud={[mc]:1,[_c]:6,[vc]:7,[Ho]:5,[gc]:0,[xc]:2,[Mc]:4,[yc]:3},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n!==void 0&&n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=1234567,Jr=Math.PI/180,ts=180/Math.PI;function Sr(){let i=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(hn[255&i]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[255&t]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[63&e|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[255&n]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function ic(i,t){return(i%t+t)%t}function Vs(i,t,e){return(1-e)*i+e*t}function Zr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var Tr={DEG2RAD:Jr,RAD2DEG:ts,generateUUID:Sr,clamp:ie,euclideanModulo:ic,mapLinear:function(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)},inverseLerp:function(i,t,e){return i!==t?(e-i)/(t-i):0},lerp:Vs,damp:function(i,t,e,n){return Vs(i,t,1-Math.exp(-e*n))},pingpong:function(i,t=1){return t-Math.abs(ic(i,2*t)-t)},smoothstep:function(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*(3-2*i)},smootherstep:function(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*i*(i*(6*i-15)+10)},randInt:function(i,t){return i+Math.floor(Math.random()*(t-i+1))},randFloat:function(i,t){return i+Math.random()*(t-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(Kh=i);let t=Kh+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(i){return i*Jr},radToDeg:function(i){return i*ts},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),p=a((t-n)/2),f=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*u,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:_n,denormalize:Zr},bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],p=s[a+0],f=s[a+1],g=s[a+2],d=s[a+3];if(u!==d||l!==p||c!==f||h!==g){let v=l*p+c*f+h*g+u*d;v<0&&(p=-p,f=-f,g=-g,d=-d,v=-v);let m=1-o;if(v<.9995){let _=Math.acos(v),y=Math.sin(_);m=Math.sin(m*_)/y,l=l*m+p*(o=Math.sin(o*_)/y),c=c*m+f*o,h=h*m+g*o,u=u*m+d*o}else{l=l*m+p*o,c=c*m+f*o,h=h*m+g*o,u=u*m+d*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],p=s[a+1],f=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*f-c*p,t[e+1]=l*g+h*p+c*u-o*f,t[e+2]=c*g+h*f+o*p-l*u,t[e+3]=h*g-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),p=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($h.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return El.copy(this).projectOnVector(t),this.sub(El)}reflect(t){return this.sub(El.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new F,$h=new sn,re=class i{constructor(t,e,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],g=n[8],d=r[0],v=r[3],m=r[6],_=r[1],y=r[4],M=r[7],x=r[2],S=r[5],R=r[8];return s[0]=a*d+o*_+l*x,s[3]=a*v+o*y+l*S,s[6]=a*m+o*M+l*R,s[1]=c*d+h*_+u*x,s[4]=c*v+h*y+u*S,s[7]=c*m+h*M+u*R,s[2]=p*d+f*_+g*x,s[5]=p*v+f*y+g*S,s[8]=p*m+f*M+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*s,f=c*s-a*l,g=e*u+n*p+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/g;return t[0]=u*d,t[1]=(r*c-h*n)*d,t[2]=(o*n-r*a)*d,t[3]=p*d,t[4]=(h*e-r*l)*d,t[5]=(r*s-o*e)*d,t[6]=f*d,t[7]=(n*l-c*e)*d,t[8]=(a*e-n*s)*d,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(wl.makeScale(t,e)),this}rotate(t){return this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wl=new re,Qh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lp(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===Ee&&(r.r=Ci(r.r),r.g=Ci(r.g),r.b=Ci(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(r.r=Kr(r.r),r.g=Kr(r.g),r.b=Kr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?qs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Zs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Zs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:t,whitePoint:n,transfer:qs,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var ye=Lp();function Ci(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Kr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Or,ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Or===void 0&&(Or=Ys("canvas")),Or.width=t.width,Or.height=t.height;let r=Or.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ys("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Ci(s[a]/255);return n.putImageData(r,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*Ci(e[n]/255)):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dp=0,es=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Al(r[a].image)):s.push(Al(r[a]))}else s=Al(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Np=0,Rl=new F,vn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Sr(),this.name="",this.source=new es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n:Zt(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ln:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case ln:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null,vn.DEFAULT_MAPPING=Rc,vn.DEFAULT_ANISOTROPY=1;var Ie=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],d=l[2],v=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-d)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+d)<.1&&Math.abs(g+v)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(f+1)/2,x=(m+1)/2,S=(h+p)/4,R=(u+d)/4,N=(g+v)/4;return y>M&&y>x?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=S/n,s=R/n):M>x?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=S/r,s=N/r):x<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(x),n=R/s,r=N/s),this.set(n,r,s,e),this}let _=Math.sqrt((v-g)*(v-g)+(u-d)*(u-d)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(v-g)/_,this.y=(u-d)/_,this.z=(p-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oo=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:n.depth},s=new vn(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new es(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Js=class extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ae=class i{constructor(t,e,n,r,s,a,o,l,c,h,u,p,f,g,d,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,u,p,f,g,d,v)}set(t,e,n,r,s,a,o,l,c,h,u,p,f,g,d,v){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=f,m[7]=g,m[11]=d,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Br.setFromMatrixColumn(t,0).length(),s=1/Br.setFromMatrixColumn(t,1).length(),a=1/Br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let p=a*h,f=a*u,g=o*h,d=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=p-d*c,e[9]=-o*l,e[2]=d-p*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,g=c*h,d=c*u;e[0]=p+d*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=d+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,g=c*h,d=c*u;e[0]=p-d*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=d-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*u,g=o*h,d=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+d,e[1]=l*u,e[5]=d*c+p,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,g=o*l,d=o*c;e[0]=l*h,e[4]=d-p*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=p-d*u}else if(t.order==="XZY"){let p=a*l,f=a*c,g=o*l,d=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+d,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=d*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Up,t,Fp)}lookAt(t,e,n){let r=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Bi.crossVectors(n,wn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Bi.crossVectors(n,wn)),Bi.normalize(),Pa.crossVectors(wn,Bi),r[0]=Bi.x,r[4]=Pa.x,r[8]=wn.x,r[1]=Bi.y,r[5]=Pa.y,r[9]=wn.y,r[2]=Bi.z,r[6]=Pa.z,r[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],g=n[2],d=n[6],v=n[10],m=n[14],_=n[3],y=n[7],M=n[11],x=n[15],S=r[0],R=r[4],N=r[8],E=r[12],z=r[1],I=r[5],C=r[9],P=r[13],B=r[2],J=r[6],V=r[10],w=r[14],j=r[3],ot=r[7],nt=r[11],H=r[15];return s[0]=a*S+o*z+l*B+c*j,s[4]=a*R+o*I+l*J+c*ot,s[8]=a*N+o*C+l*V+c*nt,s[12]=a*E+o*P+l*w+c*H,s[1]=h*S+u*z+p*B+f*j,s[5]=h*R+u*I+p*J+f*ot,s[9]=h*N+u*C+p*V+f*nt,s[13]=h*E+u*P+p*w+f*H,s[2]=g*S+d*z+v*B+m*j,s[6]=g*R+d*I+v*J+m*ot,s[10]=g*N+d*C+v*V+m*nt,s[14]=g*E+d*P+v*w+m*H,s[3]=_*S+y*z+M*B+x*j,s[7]=_*R+y*I+M*J+x*ot,s[11]=_*N+y*C+M*V+x*nt,s[15]=_*E+y*P+M*w+x*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],d=t[7],v=t[11],m=t[15],_=l*f-c*p,y=o*f-c*u,M=o*p-l*u,x=a*f-c*h,S=a*p-l*h,R=a*u-o*h;return e*(d*_-v*y+m*M)-n*(g*_-v*x+m*S)+r*(g*y-d*x+m*R)-s*(g*M-d*S+v*R)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],d=t[13],v=t[14],m=t[15],_=e*o-n*a,y=e*l-r*a,M=e*c-s*a,x=n*l-r*o,S=n*c-s*o,R=r*c-s*l,N=h*d-u*g,E=h*v-p*g,z=h*m-f*g,I=u*v-p*d,C=u*m-f*d,P=p*m-f*v,B=_*P-y*C+M*I+x*z-S*E+R*N;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/B;return t[0]=(o*P-l*C+c*I)*J,t[1]=(r*C-n*P-s*I)*J,t[2]=(d*R-v*S+m*x)*J,t[3]=(p*S-u*R-f*x)*J,t[4]=(l*z-a*P-c*E)*J,t[5]=(e*P-r*z+s*E)*J,t[6]=(v*M-g*R-m*y)*J,t[7]=(h*R-p*M+f*y)*J,t[8]=(a*C-o*z+c*N)*J,t[9]=(n*z-e*C-s*N)*J,t[10]=(g*S-d*M+m*_)*J,t[11]=(u*M-h*S-f*_)*J,t[12]=(o*E-a*I-l*N)*J,t[13]=(e*I-n*E+r*N)*J,t[14]=(d*y-g*x-v*_)*J,t[15]=(h*x-u*y+p*_)*J,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,p=s*c,f=s*h,g=s*u,d=a*h,v=a*u,m=o*u,_=l*c,y=l*h,M=l*u,x=n.x,S=n.y,R=n.z;return r[0]=(1-(d+m))*x,r[1]=(f+M)*x,r[2]=(g-y)*x,r[3]=0,r[4]=(f-M)*S,r[5]=(1-(p+m))*S,r[6]=(v+_)*S,r[7]=0,r[8]=(g+y)*R,r[9]=(v-_)*R,r[10]=(1-(p+d))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Br.set(r[0],r[1],r[2]).length(),o=Br.set(r[4],r[5],r[6]).length(),l=Br.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Jn.copy(this);let c=1/a,h=1/o,u=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-r),p=(e+t)/(e-t),f=(n+r)/(n-r),g,d;if(l)g=s/(a-s),d=a*s/(a-s);else if(o===Pi)g=-(a+s)/(a-s),d=-2*a*s/(a-s);else{if(o!==$r)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);g=-a/(a-s),d=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-r),p=-(e+t)/(e-t),f=-(n+r)/(n-r),g,d;if(l)g=1/(a-s),d=a/(a-s);else if(o===Pi)g=-2/(a-s),d=-(a+s)/(a-s);else{if(o!==$r)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=-1/(a-s),d=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Br=new F,Jn=new ae,Up=new F(0,0,0),Fp=new F(1,1,1),Bi=new F,Pa=new F,wn=new F,eu=new ae,nu=new sn,Mn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],p=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nu.setFromEuler(this),this.setFromQuaternion(nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var ns=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},Op=0,iu=new F,zr=new sn,Si=new ae,Ia=new F,Fs=new F,Bp=new F,zp=new sn,ru=new F(1,0,0),su=new F(0,1,0),au=new F(0,0,1),ou={type:"added"},kp={type:"removed"},kr={type:"childadded",child:null},Cl={type:"childremoved",child:null},qe=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Mn,n=new sn,r=new F(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ae},normalMatrix:{value:new re}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.multiply(zr),this}rotateOnWorldAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.premultiply(zr),this}rotateX(t){return this.rotateOnAxis(ru,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ru,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Fs,Ia,this.up):Si.lookAt(Ia,Fs,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),zr.setFromRotationMatrix(Si),this.quaternion.premultiply(zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),kr.child=t,this.dispatchEvent(kr),kr.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kp),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};qe.DEFAULT_UP=new F(0,1,0),qe.DEFAULT_MATRIX_AUTO_UPDATE=!0,qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ze=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gp={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let d of t.hand.values()){let v=e.getJointPose(d,n),m=this._getHandJoint(c,d);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},La={h:0,s:0,l:0};function Pl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+6*(t-i)*e:e<.5?t:e<2/3?i+6*(t-i)*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ye.workingColorSpace){if(t=ic(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Pl(a,s,t+1/3),this.g=Pl(a,s,t),this.b=Pl(a,s,t-1/3)}return ye.colorSpaceToWorking(this,r),this}setStyle(t,e=Oe){function n(s){s!==void 0&&parseFloat(s)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=dd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ye.workingToColorSpace(un.copy(this),t),65536*Math.round(ie(255*un.r,0,255))+256*Math.round(ie(255*un.g,0,255))+Math.round(ie(255*un.b,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(un.copy(this),e);let n=un.r,r=un.g,s=un.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Oe){ye.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,r=un.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(La);let n=Vs(zi.h,La.h,e),r=Vs(zi.s,La.s,e),s=Vs(zi.l,La.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Jt;Jt.NAMES=dd;var gr=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new F,Ti=new F,Il=new F,Ei=new F,Gr=new F,Hr=new F,lu=new F,Ll=new F,Dl=new F,Nl=new F,Ul=new Ie,Fl=new Ie,Ol=new Ie,Ri=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Kn.subVectors(t,e),r.cross(Kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Kn.subVectors(r,e),Ti.subVectors(n,e),Il.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(Ti),l=Kn.dot(Il),c=Ti.dot(Ti),h=Ti.dot(Il),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,g=(a*h-o*l)*p;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ul,s.x),a.addScaledVector(Fl,s.y),a.addScaledVector(Ol,s.z),a}static isFrontFacing(t,e,n,r){return Kn.subVectors(n,e),Ti.subVectors(t,e),Kn.cross(Ti).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),.5*Kn.cross(Ti).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Gr.subVectors(r,n),Hr.subVectors(s,n),Ll.subVectors(t,n);let l=Gr.dot(Ll),c=Hr.dot(Ll);if(l<=0&&c<=0)return e.copy(n);Dl.subVectors(t,r);let h=Gr.dot(Dl),u=Hr.dot(Dl);if(h>=0&&u<=h)return e.copy(r);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Gr,a);Nl.subVectors(t,s);let f=Gr.dot(Nl),g=Hr.dot(Nl);if(g>=0&&f<=g)return e.copy(s);let d=f*c-l*g;if(d<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Hr,o);let v=h*g-f*u;if(v<=0&&u-h>=0&&f-g>=0)return lu.subVectors(s,r),o=(u-h)/(u-h+(f-g)),e.copy(r).addScaledVector(lu,o);let m=1/(v+d+p);return a=d*m,o=p*m,e.copy(n).addScaledVector(Gr,a).addScaledVector(Hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ye=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(s,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),Na.subVectors(this.max,Os),Vr.subVectors(t.a,Os),Wr.subVectors(t.b,Os),Xr.subVectors(t.c,Os),ki.subVectors(Wr,Vr),Gi.subVectors(Xr,Wr),hr.subVectors(Vr,Xr);let e=[0,-ki.z,ki.y,0,-Gi.z,Gi.y,0,-hr.z,hr.y,ki.z,0,-ki.x,Gi.z,0,-Gi.x,hr.z,0,-hr.x,-ki.y,ki.x,0,-Gi.y,Gi.x,0,-hr.y,hr.x,0];return!!Bl(e,Vr,Wr,Xr,Na)&&(e=[1,0,0,0,1,0,0,0,1],!!Bl(e,Vr,Wr,Xr,Na)&&(Ua.crossVectors(ki,Gi),e=[Ua.x,Ua.y,Ua.z],Bl(e,Vr,Wr,Xr,Na)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize($n).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new F,new F,new F,new F,new F,new F,new F,new F],$n=new F,Da=new Ye,Vr=new F,Wr=new F,Xr=new F,ki=new F,Gi=new F,hr=new F,Os=new F,Na=new F,Ua=new F,ur=new F;function Bl(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ur.fromArray(i,s);let o=r.x*Math.abs(ur.x)+r.y*Math.abs(ur.y)+r.z*Math.abs(ur.z),l=t.dot(ur),c=e.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var wm=Hp();function Hp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var je=new F,Fa=new bt,Vp=0,dn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_n(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zr(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zr(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zr(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),r=_n(r,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nc&&(t.usage=this.usage),t}};var Ks=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $s=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ut=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wp=new Ye,Bs=new F,zl=new F,zn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wp.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);let e=Bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=.5*(n-this.radius);this.center.addScaledVector(Bs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(zl)),this.expandByPoint(Bs.copy(t.center).sub(zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xp=0,On=new ae,kl=new qe,jr=new F,An=new Ye,zs=new Ye,nn=new F,ee=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new((function(e){for(let n=e.length-1;n>=0;--n)if(e[n]>=65535)return!0;return!1})(t)?$s:Ks)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new re().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ye);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];An.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new F,1/0);if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(An.min,zs.min),An.expandByPoint(nn),nn.addVectors(An.max,zs.max),An.expandByPoint(nn)):(An.expandByPoint(zs.min),An.expandByPoint(zs.max))}An.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)nn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(nn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nn.fromBufferAttribute(o,c),l&&(jr.fromBufferAttribute(t,c),nn.add(jr)),r=Math.max(r,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<n.count;N++)o[N]=new F,l[N]=new F;let c=new F,h=new F,u=new F,p=new bt,f=new bt,g=new bt,d=new F,v=new F;function m(N,E,z){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,z),p.fromBufferAttribute(s,N),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,z),h.sub(c),u.sub(c),f.sub(p),g.sub(p);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(d.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),v.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[N].add(d),o[E].add(d),o[z].add(d),l[N].add(v),l[E].add(v),l[z].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let N=0,E=_.length;N<E;++N){let z=_[N],I=z.start;for(let C=I,P=I+z.count;C<P;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new F,M=new F,x=new F,S=new F;function R(N){x.fromBufferAttribute(r,N),S.copy(x);let E=o[N];y.copy(E),y.sub(x.multiplyScalar(x.dot(E))).normalize(),M.crossVectors(S,E);let z=M.dot(l[N])<0?-1:1;a.setXYZW(N,y.x,y.y,y.z,z)}for(let N=0,E=_.length;N<E;++N){let z=_[N],I=z.start;for(let C=I,P=I+z.count;C<P;C+=3)R(t.getX(C+0)),R(t.getX(C+1)),R(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),d=t.getX(p+1),v=t.getX(p+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,d),a.fromBufferAttribute(e,v),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,d),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let d=0,v=l.length;d<v;d++){f=o.isInterleavedBufferAttribute?l[d]*o.data.stride+o.offset:l[d]*h;for(let m=0;m<h;m++)p[g++]=c[f++]}return new dn(p,h,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=t(r[o],n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let p=t(c[h],n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Am=new F;var jp=0,Ii=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n:Zt(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Rm=new F,Cm=new F,Pm=new F,Im=new bt,Lm=new bt,Dm=new ae,Nm=new F,Um=new F,Fm=new F,Om=new bt,Bm=new bt,zm=new bt;var km=new F,Gm=new F;var Ai=new F,Gl=new F,Oa=new F,Hi=new F,Hl=new F,Ba=new F,Vl=new F,pi=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Gl.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),Hi.copy(this.origin).sub(Gl);let s=.5*t.distanceTo(e),a=-this.direction.dot(Oa),o=Hi.dot(this.direction),l=-Hi.dot(Oa),c=Hi.lengthSq(),h=Math.abs(1-a*a),u,p,f,g;if(h>0)if(u=a*l-o,p=a*o-l,g=s*h,u>=0)if(p>=-g)if(p<=g){let d=1/h;u*=d,p*=d,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=s,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*s+o)),p=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-s,-l),s),f=p*(p+2*l)+c):(u=Math.max(0,-(a*s+o)),p=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+p*(p+2*l)+c);else p=a>0?-s:s,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Gl).addScaledVector(Oa,p),f}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),r=Ai.dot(Ai)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,r=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,r=(t.min.x-p.x)*c),h>=0?(s=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,e)))}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,r,s){Hl.subVectors(e,t),Ba.subVectors(n,t),Vl.crossVectors(Hl,Ba);let a,o=this.direction.dot(Vl);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Hi.subVectors(this.origin,t);let l=a*this.direction.dot(Ba.crossVectors(Hi,Ba));if(l<0)return null;let c=a*this.direction.dot(Hl.cross(Hi));if(c<0||l+c>o)return null;let h=-a*Hi.dot(Vl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Li=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cu=new ae,dr=new pi,za=new zn,hu=new F,ka=new F,Ga=new F,Ha=new F,Wl=new F,Va=new F,uu=new F,Wa=new F,Xt=class extends qe{constructor(t=new ee,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Va.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Wl.fromBufferAttribute(u,t),a?Va.addScaledVector(Wl,h):Va.addScaledVector(Wl.sub(e),h))}e.add(Va)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),dr.copy(t.ray).recast(t.near),za.containsPoint(dr.origin)===!1&&(dr.intersectSphere(za,hu)===null||dr.origin.distanceToSquared(hu)>(t.far-t.near)**2))return;cu.copy(s).invert(),dr.copy(t.ray).applyMatrix4(cu),n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,dr)}}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,d=p.length;g<d;g++){let v=p[g],m=a[v.materialIndex];for(let _=Math.max(v.start,f.start),y=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));_<y;_+=3)r=Xa(this,m,t,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let g=Math.max(0,f.start),d=Math.min(o.count,f.start+f.count);g<d;g+=3)r=Xa(this,a,t,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),e.push(r));else if(l!==void 0)if(Array.isArray(a))for(let g=0,d=p.length;g<d;g++){let v=p[g],m=a[v.materialIndex];for(let _=Math.max(v.start,f.start),y=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));_<y;_+=3)r=Xa(this,m,t,n,c,h,u,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let g=Math.max(0,f.start),d=Math.min(l.count,f.start+f.count);g<d;g+=3)r=Xa(this,a,t,n,c,h,u,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}};function Xa(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,ka),i.getVertexPosition(l,Ga),i.getVertexPosition(c,Ha);let h=(function(u,p,f,g,d,v,m,_){let y;if(y=p.side===1?g.intersectTriangle(m,v,d,!0,_):g.intersectTriangle(d,v,m,p.side===0,_),y===null)return null;Wa.copy(_),Wa.applyMatrix4(u.matrixWorld);let M=f.ray.origin.distanceTo(Wa);return M<f.near||M>f.far?null:{distance:M,point:Wa.clone(),object:u}})(i,t,e,n,ka,Ga,Ha,uu);if(h){let u=new F;Ri.getBarycoord(uu,ka,Ga,Ha,u),r&&(h.uv=Ri.getInterpolatedAttribute(r,o,l,c,u,new bt)),s&&(h.uv1=Ri.getInterpolatedAttribute(s,o,l,c,u,new bt)),a&&(h.normal=Ri.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new F,materialIndex:0};Ri.getNormal(ka,Ga,Ha,p.normal),h.face=p,h.barycoord=u}return h}var Hm=new F,Vm=new Ie,Wm=new Ie,Xm=new F,jm=new ae,qm=new F,Ym=new zn,Zm=new ae,Jm=new pi;var Qs=class extends vn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=1003,h=1003,u,p){super(null,a,o,l,c,h,r,s,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Km=new ae,$m=new ae;var ta=class extends dn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qr=new ae,du=new ae,ja=[],pu=new Ye,qp=new ae,ks=new Xt,Gs=new zn,ji=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(16*n),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,qp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ye),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),pu.copy(t.boundingBox).applyMatrix4(qr),this.boundingBox.union(pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),Gs.copy(t.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=t*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qr),du.multiplyMatrices(n,qr),ks.matrixWorld=du,ks.raycast(t,ja);for(let a=0,o=ja.length;a<o;a++){let l=ja[a];l.instanceId=s,l.object=this,e.push(l)}ja.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(r*this.count),r,this.count,Zo,Gn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xl=new F,Yp=new F,Zp=new re,Bn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Xl.subVectors(n,e).cross(Yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Xl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zp.getNormalMatrix(t),r=this.coplanarPoint(Xl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pr=new zn,Jp=new bt(.5,.5),qa=new F,qi=class{constructor(t=new Bn,e=new Bn,n=new Bn,r=new Bn,s=new Bn,a=new Bn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],p=s[6],f=s[7],g=s[8],d=s[9],v=s[10],m=s[11],_=s[12],y=s[13],M=s[14],x=s[15];if(r[0].setComponents(c-a,f-h,m-g,x-_).normalize(),r[1].setComponents(c+a,f+h,m+g,x+_).normalize(),r[2].setComponents(c+o,f+u,m+d,x+y).normalize(),r[3].setComponents(c-o,f-u,m-d,x-y).normalize(),n)r[4].setComponents(l,p,v,M).normalize(),r[5].setComponents(c-l,f-p,m-v,x-M).normalize();else if(r[4].setComponents(c-l,f-p,m-v,x-M).normalize(),e===Pi)r[5].setComponents(c+l,f+p,m+v,x+M).normalize();else{if(e!==$r)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);r[5].setComponents(l,p,v,M).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let e=Jp.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(qa.x=r.normal.x>0?t.max.x:t.min.x,qa.y=r.normal.y>0?t.max.y:t.min.y,qa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oi=new ae,li=new qi,co=class i{constructor(){this.coordinateSystem=Pi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.containsPoint(t))return!0}return!1}clone(){return new i}};var rc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},Qm=new ae,tg=new Jt(1,1,1),eg=new qi,ng=new co,ig=new Ye,rg=new zn,sg=new F,ag=new F,og=new F,lg=new rc,cg=new Xt;var hg=new F,ug=new F,dg=new ae,pg=new pi,fg=new zn,mg=new F,gg=new F;var _g=new F,vg=new F;var yg=new ae,xg=new pi,Mg=new zn,bg=new F;var ea=class extends vn{constructor(t=[],e=301,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pn=class extends vn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yi=class extends vn{constructor(t,e,n=1014,r,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==nr&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ho=class extends Yi{constructor(t,e=1014,n=301,r,s,a=1003,o=1003,l,c=1026){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},In=class i extends ee{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;function g(d,v,m,_,y,M,x,S,R,N,E){let z=M/R,I=x/N,C=M/2,P=x/2,B=S/2,J=R+1,V=N+1,w=0,j=0,ot=new F;for(let nt=0;nt<V;nt++){let H=nt*I-P;for(let Z=0;Z<J;Z++){let q=Z*z-C;ot[d]=q*_,ot[v]=H*y,ot[m]=B,c.push(ot.x,ot.y,ot.z),ot[d]=0,ot[v]=0,ot[m]=S>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Z/R),u.push(1-nt/N),w+=1}}for(let nt=0;nt<N;nt++)for(let H=0;H<R;H++){let Z=p+H+J*nt,q=p+H+J*(nt+1),X=p+(H+1)+J*(nt+1),D=p+(H+1)+J*nt;l.push(Z,q,D),l.push(q,X,D),j+=6}o.addGroup(f,j,E),f+=j,p+=w}g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},uo=class i extends ee{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,f=2*u+p,g=2*n+s,d=r+1,v=new F,m=new F;for(let _=0;_<=g;_++){let y=0,M=0,x=0,S=0;if(_<=n){let E=_/n,z=E*Math.PI/2;M=-h-t*Math.cos(z),x=t*Math.sin(z),S=-t*Math.cos(z),y=E*u}else if(_<=n+s){let E=(_-n)/s;M=E*e-h,x=t,S=0,y=u+E*p}else{let E=(_-n-s)/n,z=E*Math.PI/2;M=h+t*Math.sin(z),x=t*Math.cos(z),S=t*Math.sin(z),y=u+p+E*u}let R=Math.max(0,Math.min(1,y/f)),N=0;_===0?N=.5/r:_===g&&(N=-.5/r);for(let E=0;E<=r;E++){let z=E/r,I=z*Math.PI*2,C=Math.sin(I),P=Math.cos(I);m.x=-x*P,m.y=M,m.z=x*C,o.push(m.x,m.y,m.z),v.set(-x*P,S,x*C),v.normalize(),l.push(v.x,v.y,v.z),c.push(z+N,R)}if(_>0){let E=(_-1)*d;for(let z=0;z<r;z++){let I=E+z,C=E+z+1,P=_*d+z,B=_*d+z+1;a.push(I,C,P),a.push(C,B,P)}}}this.setIndex(a),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Zi=class i extends ee{constructor(t=1,e=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new F,h=new bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class i extends ee{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],p=[],f=[],g=0,d=[],v=n/2,m=0;function _(y){let M=g,x=new bt,S=new F,R=0,N=y===!0?t:e,E=y===!0?1:-1;for(let I=1;I<=r;I++)u.push(0,v*E,0),p.push(0,E,0),f.push(.5,.5),g++;let z=g;for(let I=0;I<=r;I++){let C=I/r*l+o,P=Math.cos(C),B=Math.sin(C);S.x=N*B,S.y=v*E,S.z=N*P,u.push(S.x,S.y,S.z),p.push(0,E,0),x.x=.5*P+.5,x.y=.5*B*E+.5,f.push(x.x,x.y),g++}for(let I=0;I<r;I++){let C=M+I,P=z+I;y===!0?h.push(P,P+1,C):h.push(P+1,P,C),R+=3}c.addGroup(m,R,y===!0?1:2),m+=R}(function(){let y=new F,M=new F,x=0,S=(e-t)/n;for(let R=0;R<=s;R++){let N=[],E=R/s,z=E*(e-t)+t;for(let I=0;I<=r;I++){let C=I/r,P=C*l+o,B=Math.sin(P),J=Math.cos(P);M.x=z*B,M.y=-E*n+v,M.z=z*J,u.push(M.x,M.y,M.z),y.set(B,S,J).normalize(),p.push(y.x,y.y,y.z),f.push(C,1-E),N.push(g++)}d.push(N)}for(let R=0;R<r;R++)for(let N=0;N<s;N++){let E=d[N][R],z=d[N+1][R],I=d[N+1][R+1],C=d[N][R+1];(t>0||N!==0)&&(h.push(E,z,C),x+=3),(e>0||N!==s-1)&&(h.push(z,I,C),x+=3)}c.addGroup(m,x,0),m+=x})(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(p,3)),this.setAttribute("uv",new Ut(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rs=class i extends bn{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ji=class i extends ee{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];function o(f,g,d,v){let m=v+1,_=[];for(let y=0;y<=m;y++){_[y]=[];let M=f.clone().lerp(d,y/m),x=g.clone().lerp(d,y/m),S=m-y;for(let R=0;R<=S;R++)_[y][R]=R===0&&y===m?M:M.clone().lerp(x,R/S)}for(let y=0;y<m;y++)for(let M=0;M<2*(m-y)-1;M++){let x=Math.floor(M/2);M%2==0?(l(_[y][x+1]),l(_[y+1][x]),l(_[y][x])):(l(_[y][x+1]),l(_[y+1][x+1]),l(_[y+1][x]))}}function l(f){s.push(f.x,f.y,f.z)}function c(f,g){let d=3*f;g.x=t[d+0],g.y=t[d+1],g.z=t[d+2]}function h(f,g,d,v){v<0&&f.x===1&&(a[g]=f.x-1),d.x===0&&d.z===0&&(a[g]=v/2/Math.PI+.5)}function u(f){return Math.atan2(f.z,-f.x)}function p(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}(function(f){let g=new F,d=new F,v=new F;for(let m=0;m<e.length;m+=3)c(e[m+0],g),c(e[m+1],d),c(e[m+2],v),o(g,d,v,f)})(r),(function(f){let g=new F;for(let d=0;d<s.length;d+=3)g.x=s[d+0],g.y=s[d+1],g.z=s[d+2],g.normalize().multiplyScalar(f),s[d+0]=g.x,s[d+1]=g.y,s[d+2]=g.z})(n),(function(){let f=new F;for(let g=0;g<s.length;g+=3){f.x=s[g+0],f.y=s[g+1],f.z=s[g+2];let d=u(f)/2/Math.PI+.5,v=p(f)/Math.PI+.5;a.push(d,1-v)}(function(){let g=new F,d=new F,v=new F,m=new F,_=new bt,y=new bt,M=new bt;for(let x=0,S=0;x<s.length;x+=9,S+=6){g.set(s[x+0],s[x+1],s[x+2]),d.set(s[x+3],s[x+4],s[x+5]),v.set(s[x+6],s[x+7],s[x+8]),_.set(a[S+0],a[S+1]),y.set(a[S+2],a[S+3]),M.set(a[S+4],a[S+5]),m.copy(g).add(d).add(v).divideScalar(3);let R=u(m);h(_,S+0,g,R),h(y,S+2,d,R),h(M,S+4,v,R)}})(),(function(){for(let g=0;g<a.length;g+=6){let d=a[g+0],v=a[g+2],m=a[g+4],_=Math.max(d,v,m),y=Math.min(d,v,m);_>.9&&y<.1&&(d<.2&&(a[g+0]+=1),v<.2&&(a[g+2]+=1),m<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(s.slice(),3)),this.setAttribute("uv",new Ut(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},po=class i extends Ji{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ya=new F,Za=new F,jl=new F,Ja=new Ri,fo=class extends ee{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(Jr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p={},f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:d,b:v,c:m}=Ja;if(d.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Ja.getNormal(jl),u[0]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,u[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let y=(_+1)%3,M=u[_],x=u[y],S=Ja[h[_]],R=Ja[h[y]],N=`${M}_${x}`,E=`${x}_${M}`;E in p&&p[E]?(jl.dot(p[E].normal)<=s&&(f.push(S.x,S.y,S.z),f.push(R.x,R.y,R.z)),p[E]=null):N in p||(p[N]={index0:c[_],index1:c[y],normal:jl.clone()})}}for(let g in p)if(p[g]){let{index0:d,index1:v}=p[g];Ya.fromBufferAttribute(o,d),Za.fromBufferAttribute(o,v),f.push(Ya.x,Ya.y,Ya.z),f.push(Za.x,Za.y,Za.z)}this.setAttribute("position",new Ut(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;a=e||t*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new bt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,r=[],s=[],a=[],o=new F,l=new ae;for(let f=0;f<=t;f++){let g=f/t;r[f]=this.getTangentAt(g,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ie(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(ie(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ss=class extends Ln{constructor(t=0,e=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let n=e,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mo=class extends ss{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,f*=h,r(a,o,p,f)},calc:function(s){let a=s*s;return i+t*s+e*a+n*(a*s)}}}var Ka=new F,ql=new mh,Yl=new mh,Zl=new mh,Ki=class extends Ln{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new F){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Ka.subVectors(r[0],r[1]).add(r[0]),o=Ka);let u=r[c%s],p=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Ka.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ka),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),f),d=Math.pow(u.distanceToSquared(p),f),v=Math.pow(p.distanceToSquared(l),f);d<1e-4&&(d=1),g<1e-4&&(g=d),v<1e-4&&(v=d),ql.initNonuniformCatmullRom(o.x,u.x,p.x,l.x,g,d,v),Yl.initNonuniformCatmullRom(o.y,u.y,p.y,l.y,g,d,v),Zl.initNonuniformCatmullRom(o.z,u.z,p.z,l.z,g,d,v)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(o.x,u.x,p.x,l.x,this.tension),Yl.initCatmullRom(o.y,u.y,p.y,l.y,this.tension),Zl.initCatmullRom(o.z,u.z,p.z,l.z,this.tension));return n.set(ql.calc(h),Yl.calc(h),Zl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new F().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fu(i,t,e,n,r){let s=.5*(n-t),a=.5*(r-e),o=i*i;return(2*e-2*n+s+a)*(i*o)+(-3*e+3*n-2*s-a)*o+s*i+e}function Ws(i,t,e,n){return(function(r,s){let a=1-r;return a*a*s})(i,t)+(function(r,s){return 2*(1-r)*r*s})(i,e)+(function(r,s){return r*r*s})(i,n)}function Xs(i,t,e,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,t)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,e)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var ia=class extends Ln{constructor(t=new bt,e=new bt,n=new bt,r=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new bt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Xs(t,r.x,s.x,a.x,o.x),Xs(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends Ln{constructor(t=new F,e=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new F){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Xs(t,r.x,s.x,a.x,o.x),Xs(t,r.y,s.y,a.y,o.y),Xs(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends Ln{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Di=class extends Ln{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Ln{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Ws(t,r.x,s.x,a.x),Ws(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends Ln{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Ws(t,r.x,s.x,a.x),Ws(t,r.y,s.y,a.y),Ws(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(fu(o,l.x,c.x,h.x,u.x),fu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new bt().fromArray(r))}return this}},_o=Object.freeze({__proto__:null,ArcCurve:mo,CatmullRomCurve3:Ki,CubicBezierCurve:ia,CubicBezierCurve3:go,EllipseCurve:ss,LineCurve:ra,LineCurve3:Di,QuadraticBezierCurve:sa,QuadraticBezierCurve3:_r,SplineCurve:aa}),$i=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _o[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new _o[r.type]().fromJSON(r))}return this}},oa=class extends $i{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ra(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new sa(this.currentPoint.clone(),new bt(t,e),new bt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new ia(this.currentPoint.clone(),new bt(t,e),new bt(n,r),new bt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new ss(t,e,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ze=class extends oa{constructor(t){super(t),this.uuid=Sr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new oa().fromJSON(r))}return this}};function Kp(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=mu(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,u,p,f){let g=[];for(let d=0,v=u.length;d<v;d++){let m=mu(h,u[d]*f,d<v-1?u[d+1]*f:h.length,f,!1);m===m.next&&(m.steiner=!0),g.push(s0(m))}g.sort(n0);for(let d=0;d<g.length;d++)p=i0(g[d],p);return p})(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let p=e;p<r;p+=e){let f=i[p],g=i[p+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return la(s,a,e,o,l,c,0),a}function mu(i,t,e,n,r){let s;if(r===(function(a,o,l,c){let h=0;for(let u=o,p=l-c;u<l;u+=c)h+=(a[p]-a[u])*(a[u+1]+a[p+1]),p=u;return h})(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=gu(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=gu(a/n|0,i[a],i[a+1],s);return s&&as(s,s.next)&&(ha(s),s=s.next),s}function vr(i,t){if(!i)return i;t||(t=i);let e,n=i;do if(e=!1,n.steiner||!as(n,n.next)&&Be(n.prev,n,n.next)!==0)n=n.next;else{if(ha(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function la(i,t,e,n,r,s,a){if(!i)return;!a&&s&&(function(l,c,h,u){let p=l;do p.z===0&&(p.z=sc(p.x,p.y,c,h,u)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==l);p.prevZ.nextZ=null,p.prevZ=null,(function(f){let g,d=1;do{let v,m=f;f=null;let _=null;for(g=0;m;){g++;let y=m,M=0;for(let S=0;S<d&&(M++,y=y.nextZ,y);S++);let x=d;for(;M>0||x>0&&y;)M!==0&&(x===0||!y||m.z<=y.z)?(v=m,m=m.nextZ,M--):(v=y,y=y.nextZ,x--),_?_.nextZ=v:f=v,v.prevZ=_,_=v;m=y}_.nextZ=null,d*=2}while(g>1)})(p)})(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Qp(i,n,r,s):$p(i))t.push(l.i,i.i,c.i),ha(i),i=c.next,o=c.next;else if((i=c)===o){a?a===1?la(i=t0(vr(i),t),t,e,n,r,s,2):a===2&&e0(i,t,e,n,r,s):la(vr(i),t,e,n,r,s,1);break}}}function $p(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),u=Math.min(o,l,c),p=Math.max(r,s,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=f&&Hs(r,o,s,l,a,c,g.x,g.y)&&Be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Qp(i,t,e,n){let r=i.prev,s=i,a=i.next;if(Be(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,p=a.y,f=Math.min(o,l,c),g=Math.min(h,u,p),d=Math.max(o,l,c),v=Math.max(h,u,p),m=sc(f,g,t,e,n),_=sc(d,v,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=_;){if(y.x>=f&&y.x<=d&&y.y>=g&&y.y<=v&&y!==r&&y!==a&&Hs(o,h,l,u,c,p,y.x,y.y)&&Be(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=d&&M.y>=g&&M.y<=v&&M!==r&&M!==a&&Hs(o,h,l,u,c,p,M.x,M.y)&&Be(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=d&&y.y>=g&&y.y<=v&&y!==r&&y!==a&&Hs(o,h,l,u,c,p,y.x,y.y)&&Be(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=d&&M.y>=g&&M.y<=v&&M!==r&&M!==a&&Hs(o,h,l,u,c,p,M.x,M.y)&&Be(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function t0(i,t){let e=i;do{let n=e.prev,r=e.next.next;!as(n,r)&&fd(n,e,e.next,r)&&ca(n,r)&&ca(r,n)&&(t.push(n.i,e.i,r.i),ha(e),ha(e.next),e=i=r),e=e.next}while(e!==i);return vr(e)}function e0(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&a0(a,o)){let l=md(a,o);return a=vr(a,a.next),l=vr(l,l.next),la(a,t,e,n,r,s,0),void la(l,t,e,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function n0(i,t){let e=i.x-t.x;return e===0&&(e=i.y-t.y,e===0)&&(e=(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function i0(i,t){let e=(function(r,s){let a=s,o=r.x,l=r.y,c,h=-1/0;if(as(r,a))return a;do{if(as(r,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let d=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(d<=o&&d>h&&(h=d,c=a.x<a.next.x?a:a.next,d===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,p=c.x,f=c.y,g=1/0;a=c;do{if(o>=a.x&&a.x>=p&&o!==a.x&&pd(l<f?o:h,l,p,f,l<f?h:o,l,a.x,a.y)){let d=Math.abs(l-a.y)/(o-a.x);ca(a,r)&&(d<g||d===g&&(a.x>c.x||a.x===c.x&&r0(c,a)))&&(c=a,g=d)}a=a.next}while(a!==u);return c})(i,t);if(!e)return t;let n=md(e,i);return vr(n,n.next),vr(e,e.next)}function r0(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function sc(i,t,e,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-e)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function s0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pd(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function Hs(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&pd(i,t,e,n,r,s,a,o)}function a0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!(function(e,n){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==n.i&&r.next.i!==n.i&&fd(r,r.next,e,n))return!0;r=r.next}while(r!==e);return!1})(i,t)&&(ca(i,t)&&ca(t,i)&&(function(e,n){let r=e,s=!1,a=(e.x+n.x)/2,o=(e.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==e);return s})(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||as(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function as(i,t){return i.x===t.x&&i.y===t.y}function fd(i,t,e,n){let r=Qa(Be(i,t,e)),s=Qa(Be(i,t,n)),a=Qa(Be(e,n,i)),o=Qa(Be(e,n,t));return r!==s&&a!==o||!(r!==0||!$a(i,e,t))||!(s!==0||!$a(i,n,t))||!(a!==0||!$a(e,i,n))||!(o!==0||!$a(e,t,n))}function $a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qa(i){return i>0?1:i<0?-1:0}function ca(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function md(i,t){let e=ac(i.i,i.x,i.y),n=ac(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function gu(i,t,e,n){let r=ac(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ac(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var oc=class{static triangulate(t,e,n=2){return Kp(t,e,n)}},hi=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return .5*n}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];_u(t),vu(n,t);let a=t.length;e.forEach(_u);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,vu(n,e[l]);let o=oc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function _u(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var $e=class i extends ee{constructor(t=new Ze([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++)a(t[o]);function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled===void 0||e.bevelEnabled,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,d=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:o0,y,M,x,S,R,N=!1;if(m){y=m.getSpacedPoints(h),N=!0,p=!1;let k=!!m.isCatmullRomCurve3&&m.closed;M=m.computeFrenetFrames(h,k),x=new F,S=new F,R=new F}p||(v=0,f=0,g=0,d=0);let E=o.extractPoints(c),z=E.shape,I=E.holes;if(!hi.isClockWise(z)){z=z.reverse();for(let k=0,b=I.length;k<b;k++){let L=I[k];hi.isClockWise(L)&&(I[k]=L.reverse())}}function C(k){let b=10000000000000001e-36,L=k[0];for(let Y=1;Y<=k.length;Y++){let O=Y%k.length,K=k[O],at=K.x-L.x,tt=K.y-L.y,st=at*at+tt*tt,$=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(L.x),Math.abs(L.y));st<=b*$*$?(k.splice(O,1),Y--):L=K}}C(z),I.forEach(C);let P=I.length,B=z;for(let k=0;k<P;k++){let b=I[k];z=z.concat(b)}function J(k,b,L){return b||Yt("ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(b,L)}let V=z.length;function w(k,b,L){let Y,O,K,at=k.x-b.x,tt=k.y-b.y,st=L.x-k.x,$=L.y-k.y,lt=at*at+tt*tt,ht=at*$-tt*st;if(Math.abs(ht)>Number.EPSILON){let gt=Math.sqrt(lt),Tt=Math.sqrt(st*st+$*$),vt=b.x-tt/gt,ut=b.y+at/gt,yt=((L.x-$/Tt-vt)*$-(L.y+st/Tt-ut)*st)/(at*$-tt*st);Y=vt+at*yt-k.x,O=ut+tt*yt-k.y;let mt=Y*Y+O*O;if(mt<=2)return new bt(Y,O);K=Math.sqrt(mt/2)}else{let gt=!1;at>Number.EPSILON?st>Number.EPSILON&&(gt=!0):at<-Number.EPSILON?st<-Number.EPSILON&&(gt=!0):Math.sign(tt)===Math.sign($)&&(gt=!0),gt?(Y=-tt,O=at,K=Math.sqrt(lt)):(Y=at,O=tt,K=Math.sqrt(lt/2))}return new bt(Y/K,O/K)}let j=[];for(let k=0,b=B.length,L=b-1,Y=k+1;k<b;k++,L++,Y++)L===b&&(L=0),Y===b&&(Y=0),j[k]=w(B[k],B[L],B[Y]);let ot=[],nt,H,Z=j.concat();for(let k=0,b=P;k<b;k++){let L=I[k];nt=[];for(let Y=0,O=L.length,K=O-1,at=Y+1;Y<O;Y++,K++,at++)K===O&&(K=0),at===O&&(at=0),nt[Y]=w(L[Y],L[K],L[at]);ot.push(nt),Z=Z.concat(nt)}if(v===0)H=hi.triangulateShape(B,I);else{let k=[],b=[];for(let L=0;L<v;L++){let Y=L/v,O=f*Math.cos(Y*Math.PI/2),K=g*Math.sin(Y*Math.PI/2)+d;for(let at=0,tt=B.length;at<tt;at++){let st=J(B[at],j[at],K);Q(st.x,st.y,-O),Y===0&&k.push(st)}for(let at=0,tt=P;at<tt;at++){let st=I[at];nt=ot[at];let $=[];for(let lt=0,ht=st.length;lt<ht;lt++){let gt=J(st[lt],nt[lt],K);Q(gt.x,gt.y,-O),Y===0&&$.push(gt)}Y===0&&b.push($)}}H=hi.triangulateShape(k,b)}let q=H.length,X=g+d;for(let k=0;k<V;k++){let b=p?J(z[k],Z[k],X):z[k];N?(S.copy(M.normals[0]).multiplyScalar(b.x),x.copy(M.binormals[0]).multiplyScalar(b.y),R.copy(y[0]).add(S).add(x),Q(R.x,R.y,R.z)):Q(b.x,b.y,0)}for(let k=1;k<=h;k++)for(let b=0;b<V;b++){let L=p?J(z[b],Z[b],X):z[b];N?(S.copy(M.normals[k]).multiplyScalar(L.x),x.copy(M.binormals[k]).multiplyScalar(L.y),R.copy(y[k]).add(S).add(x),Q(R.x,R.y,R.z)):Q(L.x,L.y,u/h*k)}for(let k=v-1;k>=0;k--){let b=k/v,L=f*Math.cos(b*Math.PI/2),Y=g*Math.sin(b*Math.PI/2)+d;for(let O=0,K=B.length;O<K;O++){let at=J(B[O],j[O],Y);Q(at.x,at.y,u+L)}for(let O=0,K=I.length;O<K;O++){let at=I[O];nt=ot[O];for(let tt=0,st=at.length;tt<st;tt++){let $=J(at[tt],nt[tt],Y);N?Q($.x,$.y+y[h-1].y,y[h-1].x+L):Q($.x,$.y,u+L)}}}function D(k,b){let L=k.length;for(;--L>=0;){let Y=L,O=L-1;O<0&&(O=k.length-1);for(let K=0,at=h+2*v;K<at;K++){let tt=V*K,st=V*(K+1);T(b+Y+tt,b+O+tt,b+O+st,b+Y+st)}}}function Q(k,b,L){l.push(k),l.push(b),l.push(L)}function it(k,b,L){A(k),A(b),A(L);let Y=r.length/3,O=_.generateTopUV(n,r,Y-3,Y-2,Y-1);W(O[0]),W(O[1]),W(O[2])}function T(k,b,L,Y){A(k),A(b),A(Y),A(b),A(L),A(Y);let O=r.length/3,K=_.generateSideWallUV(n,r,O-6,O-3,O-2,O-1);W(K[0]),W(K[1]),W(K[3]),W(K[1]),W(K[2]),W(K[3])}function A(k){r.push(l[3*k+0]),r.push(l[3*k+1]),r.push(l[3*k+2])}function W(k){s.push(k.x),s.push(k.y)}(function(){let k=r.length/3;if(p){let b=0,L=V*b;for(let Y=0;Y<q;Y++){let O=H[Y];it(O[2]+L,O[1]+L,O[0]+L)}b=h+2*v,L=V*b;for(let Y=0;Y<q;Y++){let O=H[Y];it(O[0]+L,O[1]+L,O[2]+L)}}else{for(let b=0;b<q;b++){let L=H[b];it(L[2],L[1],L[0])}for(let b=0;b<q;b++){let L=H[b];it(L[0]+V*h,L[1]+V*h,L[2]+V*h)}}n.addGroup(k,r.length/3-k,0)})(),(function(){let k=r.length/3,b=0;D(B,b),b+=B.length;for(let L=0,Y=I.length;L<Y;L++){let O=I[L];D(O,b),b+=O.length}n.addGroup(k,r.length/3-k,1)})()}this.setAttribute("position",new Ut(r,3)),this.setAttribute("uv",new Ut(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n,r){if(r.shapes=[],Array.isArray(e))for(let s=0,a=e.length;s<a;s++){let o=e[s];r.shapes.push(o.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new _o[r.type]().fromJSON(r)),new i(n,t.options)}},o0={generateTopUV:function(i,t,e,n,r){let s=t[3*e],a=t[3*e+1],o=t[3*n],l=t[3*n+1],c=t[3*r],h=t[3*r+1];return[new bt(s,a),new bt(o,l),new bt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[3*e],o=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],u=t[3*n+2],p=t[3*r],f=t[3*r+1],g=t[3*r+2],d=t[3*s],v=t[3*s+1],m=t[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new bt(a,1-l),new bt(c,1-u),new bt(p,1-g),new bt(d,1-m)]:[new bt(o,1-l),new bt(h,1-u),new bt(f,1-g),new bt(v,1-m)]}},vo=class i extends Ji{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},os=class i extends ee{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=ie(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new F,p=new bt,f=new F,g=new F,d=new F,v=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=1*m,f.y=-v,f.z=0*m,d.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(d.x,d.y,d.z);break;default:v=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=1*m,f.y=-v,f.z=0*m,g.copy(f),f.x+=d.x,f.y+=d.y,f.z+=d.z,f.normalize(),l.push(f.x,f.y,f.z),d.copy(g)}for(let _=0;_<=e;_++){let y=n+_*h*r,M=Math.sin(y),x=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*x,a.push(u.x,u.y,u.z),p.x=_/e,p.y=S/(t.length-1),o.push(p.x,p.y);let R=l[3*S+0]*M,N=l[3*S+1],E=l[3*S+0]*x;c.push(R,N,E)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,x=M,S=M+t.length,R=M+t.length+1,N=M+1;s.push(x,S,N),s.push(R,N,S)}this.setIndex(s),this.setAttribute("position",new Ut(a,3)),this.setAttribute("uv",new Ut(o,2)),this.setAttribute("normal",new Ut(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},yo=class i extends Ji{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},We=class i extends ee{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=t/o,p=e/l,f=[],g=[],d=[],v=[];for(let m=0;m<h;m++){let _=m*p-a;for(let y=0;y<c;y++){let M=y*u-s;g.push(M,-_,0),d.push(0,0,1),v.push(y/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let y=_+c*m,M=_+c*(m+1),x=_+1+c*(m+1),S=_+1+c*m;f.push(y,M,S),f.push(M,x,S)}this.setIndex(f),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xo=class i extends ee{constructor(t=.5,e=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=t,p=(e-t)/(r=Math.max(1,r)),f=new F,g=new bt;for(let d=0;d<=r;d++){for(let v=0;v<=n;v++){let m=s+v/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=p}for(let d=0;d<r;d++){let v=d*(n+1);for(let m=0;m<n;m++){let _=m+v,y=_,M=_+n+1,x=_+n+2,S=_+1;o.push(y,M,S),o.push(M,x,S)}}this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Mo=class i extends ee{constructor(t=new Ze([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,p=h.extractPoints(e),f=p.shape,g=p.holes;hi.isClockWise(f)===!1&&(f=f.reverse());for(let v=0,m=g.length;v<m;v++){let _=g[v];hi.isClockWise(_)===!0&&(g[v]=_.reverse())}let d=hi.triangulateShape(f,g);for(let v=0,m=g.length;v<m;v++){let _=g[v];f=f.concat(_)}for(let v=0,m=f.length;v<m;v++){let _=f[v];r.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let v=0,m=d.length;v<m;v++){let _=d[v],y=_[0]+u,M=_[1]+u,x=_[2]+u;n.push(y,M,x),l+=3}}this.setIndex(n),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(s,3)),this.setAttribute("uv",new Ut(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n){if(n.shapes=[],Array.isArray(e))for(let r=0,s=e.length;r<s;r++){let a=e[r];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n})(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}},Qn=class i extends ee{constructor(t=1,e=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,p=new F,f=[],g=[],d=[],v=[];for(let m=0;m<=n;m++){let _=[],y=m/n,M=0;m===0&&a===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let x=0;x<=e;x++){let S=x/e;u.x=-t*Math.cos(r+S*s)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(r+S*s)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),d.push(p.x,p.y,p.z),v.push(S+M,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=h[m][_+1],M=h[m][_],x=h[m+1][_],S=h[m+1][_+1];(m!==0||a>0)&&f.push(y,M,S),(m!==n-1||l<Math.PI)&&f.push(M,x,S)}this.setIndex(f),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bo=class i extends Ji{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fi=class i extends ee{constructor(t=1,e=.4,n=12,r=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],p=new F,f=new F,g=new F;for(let d=0;d<=n;d++){let v=a+d/n*o;for(let m=0;m<=r;m++){let _=m/r*s;f.x=(t+e*Math.cos(v))*Math.cos(_),f.y=(t+e*Math.cos(v))*Math.sin(_),f.z=e*Math.sin(v),c.push(f.x,f.y,f.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),g.subVectors(f,p).normalize(),h.push(g.x,g.y,g.z),u.push(m/r),u.push(d/n)}}for(let d=1;d<=n;d++)for(let v=1;v<=r;v++){let m=(r+1)*d+v-1,_=(r+1)*(d-1)+v-1,y=(r+1)*(d-1)+v,M=(r+1)*d+v;l.push(m,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},So=class i extends ee{constructor(t=1,e=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new F,p=new F,f=new F,g=new F,d=new F,v=new F,m=new F;for(let y=0;y<=n;++y){let M=y/n*s*Math.PI*2;_(M,s,a,t,f),_(M+.01,s,a,t,g),v.subVectors(g,f),m.addVectors(g,f),d.crossVectors(v,m),m.crossVectors(d,v),d.normalize(),m.normalize();for(let x=0;x<=r;++x){let S=x/r*Math.PI*2,R=-e*Math.cos(S),N=e*Math.sin(S);u.x=f.x+(R*m.x+N*d.x),u.y=f.y+(R*m.y+N*d.y),u.z=f.z+(R*m.z+N*d.z),l.push(u.x,u.y,u.z),p.subVectors(u,f).normalize(),c.push(p.x,p.y,p.z),h.push(y/n),h.push(x/r)}}for(let y=1;y<=n;y++)for(let M=1;M<=r;M++){let x=(r+1)*(y-1)+(M-1),S=(r+1)*y+(M-1),R=(r+1)*y+M,N=(r+1)*(y-1)+M;o.push(x,S,N),o.push(S,R,N)}function _(y,M,x,S,R){let N=Math.cos(y),E=Math.sin(y),z=x/M*y,I=Math.cos(z);R.x=S*(2+I)*.5*N,R.y=S*(2+I)*E*.5,R.z=S*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},kn=class i extends ee{constructor(t=new _r(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new bt,h=new F,u=[],p=[],f=[],g=[];function d(v){h=t.getPointAt(v/e,h);let m=a.normals[v],_=a.binormals[v];for(let y=0;y<=r;y++){let M=y/r*Math.PI*2,x=Math.sin(M),S=-Math.cos(M);l.x=S*m.x+x*_.x,l.y=S*m.y+x*_.y,l.z=S*m.z+x*_.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)d(v);d(s===!1?e:0),(function(){for(let v=0;v<=e;v++)for(let m=0;m<=r;m++)c.x=v/e,c.y=m/r,f.push(c.x,c.y)})(),(function(){for(let v=1;v<=e;v++)for(let m=1;m<=r;m++){let _=(r+1)*(v-1)+(m-1),y=(r+1)*v+(m-1),M=(r+1)*v+m,x=(r+1)*(v-1)+m;g.push(_,y,x),g.push(y,M,x)}})()})(),this.setIndex(g),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(p,3)),this.setAttribute("uv",new Ut(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new _o[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},To=class extends ee{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,r=new F,s=new F;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],p=u.start;for(let f=p,g=p+u.count;f<g;f+=3)for(let d=0;d<3;d++){let v=o.getX(f+d),m=o.getX(f+(d+1)%3);r.fromBufferAttribute(a,v),s.fromBufferAttribute(a,m),yu(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),yu(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ut(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function yu(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)!==!0&&e.has(r)!==!0&&(e.add(n),e.add(r),!0)}var Sg=Object.freeze({__proto__:null,BoxGeometry:In,CapsuleGeometry:uo,CircleGeometry:Zi,ConeGeometry:rs,CylinderGeometry:bn,DodecahedronGeometry:po,EdgesGeometry:fo,ExtrudeGeometry:$e,IcosahedronGeometry:vo,LatheGeometry:os,OctahedronGeometry:yo,PlaneGeometry:We,PolyhedronGeometry:Ji,RingGeometry:xo,ShapeGeometry:Mo,SphereGeometry:Qn,TetrahedronGeometry:bo,TorusGeometry:fi,TorusKnotGeometry:So,TubeGeometry:kn,WireframeGeometry:To});function Er(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=Er(i[e]);for(let r in n)t[r]=n[r]}return t}function gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var gd={clone:Er,merge:mn},Dn=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=(function(e){let n=[];for(let r=0;r<e.length;r++)n.push(e[r].clone());return n})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?e.uniforms[r]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[r]={type:"m4",value:s.toArray()}:e.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Eo=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cn=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Le=class extends cn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ua=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wo=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ao=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function to(i,t){return i&&i.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i):i}var Qi=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ro=class extends Qi{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tc:s=t,o=2*e-n;break;case ec:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tc:a=t,l=2*n-e;break;case ec:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-e)/(r-e),d=g*g,v=d*g,m=-p*v+2*p*d-p*g,_=(1+p)*v+(-1.5-2*p)*d+(-.5+p)*g+1,y=(-1-f)*v+(1.5+f)*d+.5*g,M=f*v-f*d;for(let x=0;x!==o;++x)s[x]=m*a[h+x]+_*a[c+x]+y*a[l+x]+M*a[u+x];return s}},Co=class extends Qi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),u=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*u+a[l+p]*h;return s}},Po=class extends Qi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Io=class extends Qi{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,p=h.outTangents;if(!u||!p){let d=(n-e)/(r-e),v=1-d;for(let m=0;m!==o;++m)s[m]=a[c+m]*v+a[l+m]*d;return s}let f=2*o,g=t-1;for(let d=0;d!==o;++d){let v=a[c+d],m=a[l+d],_=g*f+2*d,y=p[_],M=p[_+1],x=t*f+2*d,S=u[x],R=u[x+1],N,E,z,I,C,P=(n-e)/(r-e);for(let B=0;B<8;B++){N=P*P,E=N*P,z=1-P,I=z*z,C=I*z;let J=C*e+3*I*P*y+3*z*N*S+E*r-n;if(Math.abs(J)<1e-10)break;let V=3*I*(y-e)+6*z*P*(S-y)+3*N*(r-S);if(Math.abs(V)<1e-10)break;P-=J/V,P=Math.max(0,Math.min(1,P))}s[d]=C*v+3*I*P*M+3*z*N*R+E*m}return s}},Rn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=to(e,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:to(t.times,Array),values:to(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Io(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case js:e=this.InterpolantFactoryMethodDiscrete;break;case so:e=this.InterpolantFactoryMethodLinear;break;case io:e=this.InterpolantFactoryMethodSmooth;break;case $l:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Ip(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===io,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o];if(c!==t[o+1]&&(o!==1||c!==t[0]))if(r)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let f=0;f!==n;++f){let g=e[h+f];if(g!==e[u+f]||g!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[h+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Rn.prototype.ValueTypeName="",Rn.prototype.TimeBufferType=Float32Array,Rn.prototype.ValueBufferType=Float32Array,Rn.prototype.DefaultInterpolation=so;var Wi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="bool",Wi.prototype.ValueBufferType=Array,Wi.prototype.DefaultInterpolation=js,Wi.prototype.InterpolantFactoryMethodLinear=void 0,Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Rn{constructor(t,e,n,r){super(t,e,n,r)}};Lo.prototype.ValueTypeName="color";var Do=class extends Rn{constructor(t,e,n,r){super(t,e,n,r)}};Do.prototype.ValueTypeName="number";var No=class extends Qi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)sn.slerpFlat(s,0,a,c-o,a,c,l);return s}},da=class extends Rn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion",da.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="string",Xi.prototype.ValueBufferType=Array,Xi.prototype.DefaultInterpolation=js,Xi.prototype.InterpolantFactoryMethodLinear=void 0,Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Rn{constructor(t,e,n,r){super(t,e,n,r)}};Uo.prototype.ValueTypeName="vector";var Fo=class{constructor(t,e,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_d=new Fo,Oo=class{constructor(t){this.manager=t!==void 0?t:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},pa=class extends ls{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jl=new ae,xu=new F,Mu=new F,Bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(xu),Mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mu),e.updateMatrixWorld(),Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===$r||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},eo=new F,no=new sn,ci=new F,cs=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(eo,no,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,no,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(eo,no,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,no,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new F,bu=new bt,Su=new bt,on=class extends cs{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*ts*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*Jr*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*ts*Math.atan(Math.tan(.5*Jr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,bu,Su),e.subVectors(Su,bu)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*Jr*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var lc=class extends Bo{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},fa=class extends ls{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new lc}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},hs=class extends cs{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cc=class extends Bo{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends ls{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new cc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Tg=new ae,Eg=new ae,wg=new ae;var Yr=-90,zo=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new on(Yr,1,t,e);r.layers=this.layers,this.add(r);let s=new on(Yr,1,t,e);s.layers=this.layers,this.add(s);let a=new on(Yr,1,t,e);a.layers=this.layers,this.add(a);let o=new on(Yr,1,t,e);o.layers=this.layers,this.add(o);let l=new on(Yr,1,t,e);l.layers=this.layers,this.add(l);let c=new on(Yr,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==$r)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(n,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=d,t.setRenderTarget(n,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ko=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ag=new F,Rg=new sn,Cg=new F,Pg=new F,Ig=new F;var Lg=new F,Dg=new sn,Ng=new F,Ug=new F;var _h="\\[\\]\\.:\\/",l0=new RegExp("["+_h+"]","g"),Kl="[^"+_h+"]",c0="[^"+_h.replace("\\.","")+"]",h0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Kl)+/(WCOD+)?/.source.replace("WCOD",c0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl)+"$"),u0=["material","materials","bones","map"],Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(l0,"")}static parseTrackName(t){let e=h0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);u0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void Zt("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let a=t[r];if(a===void 0)return void Yt("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+r+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry)return void Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=class{constructor(i,t,e){let n=e||Pe.parseTrackName(t);this._targetGroup=i,this._bindings=i.subscribe_(t,n)}getValue(i,t){this.bind();let e=this._targetGroup.nCachedObjects_,n=this._bindings[e];n!==void 0&&n.getValue(i,t)}setValue(i,t){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=e.length;n!==r;++n)e[n].setValue(i,t)}bind(){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=i.length;t!==e;++t)i[t].bind()}unbind(){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=i.length;t!==e;++t)i[t].unbind()}},Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray],Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fg=new Float32Array(1);var Tu=new ae,ma=class{constructor(t,e,n=0,r=1/0){this.ray=new pi(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(t,e=!0,n=[]){return hc(t,this,n,e),n.sort(Eu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)hc(t[r],this,n,e);return n.sort(Eu),n}};function Eu(i,t){return i.distance-t.distance}function hc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)hc(s[a],t,e,!0)}}var us=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Og=new bt;var Bg=new F,zg=new F,kg=new F,Gg=new F,Hg=new F,Vg=new F,Wg=new F;var Xg=new F;var jg=new F,qg=new ae,Yg=new ae;var Zg=new F,Jg=new Jt,Kg=new Jt;var $g=new F,Qg=new F,t1=new F;var e1=new F,n1=new cs;var i1=new Ye;var r1=new F;var ga=class extends di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){t!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=t):Zt("Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function vh(i,t,e,n){let r=(function(s){switch(s){case Nn:case Cc:return{byteLength:1,components:1};case gs:case Pc:case gi:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case Ni:case jo:case Gn:return{byteLength:4,components:1};case Ic:case Lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(e){case 1021:return i*t;case Zo:case Jo:return i*t/r.components*r.byteLength;case 1030:case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case ei:case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}})),typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function kd(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function p0(i){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(i.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let r=t.get(e);if(r===void 0)t.set(e,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(e,n));else if(r.version<e.version){if(r.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<c.length;u++){let p=c[h],f=c[u];f.start<=p.start+p.count+1?p.count=Math.max(p.count,f.start+f.count-p.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,p=c.length;u<p;u++){let f=c[u];i.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,e,n),r.version=e.version}}}}var le={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ot={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},vi={basic:{uniforms:mn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:mn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:mn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:mn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:mn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Jt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:mn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:mn([Ot.points,Ot.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:mn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:mn([Ot.common,Ot.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:mn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:mn([Ot.sprite,Ot.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:mn([Ot.common,Ot.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:mn([Ot.lights,Ot.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};vi.physical={uniforms:mn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var il={r:0,b:0,g:0},wr=new Mn,f0=new ae;function m0(i,t,e,n,r,s){let a=new Jt(0),o,l,c=r===!0?0:1,h=null,u=0,p=null;function f(d){let v=d.isScene===!0?d.background:null;if(v&&v.isTexture){let m=d.backgroundBlurriness>0;v=t.get(v,m)}return v}function g(d,v){d.getRGB(il,gh(i)),e.buffers.color.setClear(il.r,il.g,il.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(d,v=1){a.set(d),c=v,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(d){c=d,g(a,c)},render:function(d){let v=!1,m=f(d);m===null?g(a,c):m&&m.isColor&&(g(m,1),v=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(d,v){let m=f(v);m&&(m.isCubeTexture||m.mapping===xa)?(l===void 0&&(l=new Xt(new In(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Er(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),wr.copy(v.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),l.material.uniforms.envMap.value=m,l.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(f0.makeRotationFromEuler(wr)),l.material.toneMapped=ye.getTransfer(m.colorSpace)!==Ee,h===m&&u===m.version&&p===i.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,p=i.toneMapping),l.layers.enableAll(),d.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new Xt(new We(2,2),new Dn({name:"BackgroundMaterial",uniforms:Er(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=ye.getTransfer(m.colorSpace)!==Ee,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&p===i.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,p=i.toneMapping),o.layers.enableAll(),d.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function g0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(m){return i.bindVertexArray(m)}function l(m){return i.deleteVertexArray(m)}function c(m){let _=[],y=[],M=[];for(let x=0;x<e;x++)_[x]=0,y[x]=0,M[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:y,attributeDivisors:M,object:m,attributes:{},index:null}}function h(){let m=s.newAttributes;for(let _=0,y=m.length;_<y;_++)m[_]=0}function u(m){p(m,0)}function p(m,_){let y=s.newAttributes,M=s.enabledAttributes,x=s.attributeDivisors;y[m]=1,M[m]===0&&(i.enableVertexAttribArray(m),M[m]=1),x[m]!==_&&(i.vertexAttribDivisor(m,_),x[m]=_)}function f(){let m=s.newAttributes,_=s.enabledAttributes;for(let y=0,M=_.length;y<M;y++)_[y]!==m[y]&&(i.disableVertexAttribArray(y),_[y]=0)}function g(m,_,y,M,x,S,R){R===!0?i.vertexAttribIPointer(m,_,y,x,S):i.vertexAttribPointer(m,_,y,M,x,S)}function d(){v(),a=!0,s!==r&&(s=r,o(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,_,y,M,x){let S=!1,R=(function(N,E,z,I){let C=I.wireframe===!0,P=n[E.id];P===void 0&&(P={},n[E.id]=P);let B=N.isInstancedMesh===!0?N.id:0,J=P[B];J===void 0&&(J={},P[B]=J);let V=J[z.id];V===void 0&&(V={},J[z.id]=V);let w=V[C];return w===void 0&&(w=c(i.createVertexArray()),V[C]=w),w})(m,M,y,_);s!==R&&(s=R,o(s.object)),S=(function(N,E,z,I){let C=s.attributes,P=E.attributes,B=0,J=z.getAttributes();for(let V in J)if(J[V].location>=0){let w=C[V],j=P[V];if(j===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),w===void 0||w.attribute!==j||j&&w.data!==j.data)return!0;B++}return s.attributesNum!==B||s.index!==I})(m,M,y,x),S&&(function(N,E,z,I){let C={},P=E.attributes,B=0,J=z.getAttributes();for(let V in J)if(J[V].location>=0){let w=P[V];w===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(w=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(w=N.instanceColor));let j={};j.attribute=w,w&&w.data&&(j.data=w.data),C[V]=j,B++}s.attributes=C,s.attributesNum=B,s.index=I})(m,M,y,x),x!==null&&t.update(x,i.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,(function(N,E,z,I){h();let C=I.attributes,P=z.getAttributes(),B=E.defaultAttributeValues;for(let J in P){let V=P[J];if(V.location>=0){let w=C[J];if(w===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(w=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(w=N.instanceColor)),w!==void 0){let j=w.normalized,ot=w.itemSize,nt=t.get(w);if(nt===void 0)continue;let H=nt.buffer,Z=nt.type,q=nt.bytesPerElement,X=Z===i.INT||Z===i.UNSIGNED_INT||w.gpuType===jo;if(w.isInterleavedBufferAttribute){let D=w.data,Q=D.stride,it=w.offset;if(D.isInstancedInterleavedBuffer){for(let T=0;T<V.locationSize;T++)p(V.location+T,D.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let T=0;T<V.locationSize;T++)u(V.location+T);i.bindBuffer(i.ARRAY_BUFFER,H);for(let T=0;T<V.locationSize;T++)g(V.location+T,ot/V.locationSize,Z,j,Q*q,(it+ot/V.locationSize*T)*q,X)}else{if(w.isInstancedBufferAttribute){for(let D=0;D<V.locationSize;D++)p(V.location+D,w.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=w.meshPerAttribute*w.count)}else for(let D=0;D<V.locationSize;D++)u(V.location+D);i.bindBuffer(i.ARRAY_BUFFER,H);for(let D=0;D<V.locationSize;D++)g(V.location+D,ot/V.locationSize,Z,j,ot*q,ot/V.locationSize*D*q,X)}}else if(B!==void 0){let j=B[J];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(V.location,j);break;case 3:i.vertexAttrib3fv(V.location,j);break;case 4:i.vertexAttrib4fv(V.location,j);break;default:i.vertexAttrib1fv(V.location,j)}}}}f()})(m,_,y,M),x!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(x).buffer))},reset:d,resetDefaultState:v,dispose:function(){d();for(let m in n){let _=n[m];for(let y in _){let M=_[y];for(let x in M){let S=M[x];for(let R in S)l(S[R].object),delete S[R];delete M[x]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let _=n[m.id];for(let y in _){let M=_[y];for(let x in M){let S=M[x];for(let R in S)l(S[R].object),delete S[R];delete M[x]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let _ in n){let y=n[_],M=m.isInstancedMesh===!0?m.id:0,x=y[M];if(x!==void 0){for(let S in x){let R=x[S];for(let N in R)l(R[N].object),delete R[N];delete x[S]}delete y[M],Object.keys(y).length===0&&delete n[_]}}},releaseStatesOfProgram:function(m){for(let _ in n){let y=n[_];for(let M in y){let x=y[M];if(x[m.id]===void 0)continue;let S=x[m.id];for(let R in S)l(S[R].object),delete S[R];delete x[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function _0(i,t,e){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),e.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),e.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];e.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];e.update(h,n,1)}}}function v0(i,t,e,n){let r;function s(l){if(l==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);return o!==a&&(Zt("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let l=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(l){return l===ei||n.convert(l)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(l){let c=l===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(l!==Nn&&n.convert(l)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&l!==Gn&&!c)},precision:a,logarithmicDepthBuffer:e.logarithmicDepthBuffer===!0,reversedDepthBuffer:e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function y0(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Bn,o=new re,l={value:null,needsUpdate:!1};function c(h,u,p,f){let g=h!==null?h.length:0,d=null;if(g!==0){if(d=l.value,f!==!0||d===null){let v=p+4*g,m=u.matrixWorldInverse;o.getNormalMatrix(m),(d===null||d.length<v)&&(d=new Float32Array(v));for(let _=0,y=p;_!==g;++_,y+=4)a.copy(h[_]).applyMatrix4(m,o),a.normal.toArray(d,y),d[y+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||r;return r=u,n=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,p){let f=h.clippingPlanes,g=h.clipIntersection,d=h.clipShadows,v=i.get(h);if(!r||f===null||f.length===0||s&&!d)s?c(null):(function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0})();else{let m=s?0:n,_=4*m,y=v.clippingState||null;l.value=y,y=c(f,u,_,p);for(let M=0;M!==_;++M)y[M]=e[M];v.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=m}}}var vd=[.125,.215,.35,.446,.526,.582],ba=20,Sa=new hs,yd=new Jt,yh=null,xh=0,Mh=0,bh=!1,x0=new F,Ms=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=x0}=s;yh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(yh,xh,Mh),this._renderer.xr.enabled=bh,t.scissorTest=!1,ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:gi,format:ei,colorSpace:mr,depthBuffer:!1},r=xd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+vd.length;for(let p=0;p<u;p++){let f=Math.pow(2,h);o.push(f);let g=1/f;p>a-4?g=vd[p-a+4-1]:p===0&&(g=0),l.push(g);let d=1/(f-2),v=-d,m=1+d,_=[v,v,m,v,m,m,v,v,m,m,v,m],y=6,M=6,x=3,S=2,R=1,N=new Float32Array(x*M*y),E=new Float32Array(S*M*y),z=new Float32Array(R*M*y);for(let C=0;C<y;C++){let P=C%3*2/3-1,B=C>2?0:-1,J=[P,B,0,P+2/3,B,0,P+2/3,B+1,0,P,B,0,P+2/3,B+1,0,P,B+1,0];N.set(J,x*M*C),E.set(_,S*M*C);let V=[C,C,C,C,C,C];z.set(V,R*M*C)}let I=new ee;I.setAttribute("position",new dn(N,x)),I.setAttribute("uv",new dn(E,S)),I.setAttribute("faceIndex",new dn(z,R)),c.push(new Xt(I,null)),h>4&&h--}return{lodMeshes:c,sizeLods:o,sigmas:l}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(ba),h=new F(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:ba,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:sl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})})(s,t,e),this._ggxMaterial=(function(a,o,l){return new Dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:sl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})})(s,t,e)}return r}_compileMaterial(t){let e=new Xt(new ee,t);this._renderer.compile(e,Sa)}_sceneToCubeUV(t,e,n,r,s){let a=new on(90,1,e,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(yd),c.toneMapping=ti,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Xt(new In,new Li({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1})));let p=this._backgroundBox,f=p.material,g=!1,d=t.background;d?d.isColor&&(f.color.copy(d),t.background=null,g=!0):(f.color.copy(yd),g=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[v],s.y,s.z)):m===1?(a.up.set(0,0,o[v]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[v],s.z)):(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[v]));let _=this._cubeSize;ys(r,m*_,v>2?_:0,_,_),c.setRenderTarget(r),g&&c.render(p,a),c.render(t,a)}c.toneMapping=u,c.autoClear=h,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===ms||t.mapping===xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=t;let o=this._cubeSize;ys(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,Sa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h)*(0+1.25*c),{_lodMax:p}=this,f=this._sizeLods[n],g=3*f*(n>p-4?n-p+4:0),d=4*(this._cubeSize-f);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=p-e,ys(s,g,d,3*f,2*f),r.setRenderTarget(s),r.render(o,Sa),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=p-n,ys(t,g,d,3*f,2*f),r.setRenderTarget(t),r.render(o,Sa)}_blur(t,e,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Yt("blur direction must be either latitudinal or longitudinal!");let h=this._lodMeshes[r];h.material=c;let u=c.uniforms,p=this._sizeLods[n]-1,f=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,g=s/f,d=isFinite(s)?1+Math.floor(3*g):ba;d>ba&&Zt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to 20`);let v=[],m=0;for(let M=0;M<ba;++M){let x=M/g,S=Math.exp(-x*x/2);v.push(S),M===0?m+=S:M<d&&(m+=2*S)}for(let M=0;M<v.length;M++)v[M]=v[M]/m;u.envMap.value=t.texture,u.samples.value=d,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let y=this._sizeLods[r];ys(e,3*y*(r>_-4?r-_+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(e),l.render(h,Sa)}};function xd(i,t,e){let n=new Cn(i,t,e);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ys(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Md(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function bd(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function sl(){return`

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
	`}var al=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ea(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new In(5,5,5),s=new Dn({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:mi});s.uniforms.tEquirect.value=e;let a=new Xt(r,s),o=e.minFilter;return e.minFilter===Mr&&(e.minFilter=rn),new zo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}};function M0(i){let t=new WeakMap,e=new WeakMap,n=null;function r(o,l){return l===Vo?o.mapping=ms:l===Wo&&(o.mapping=xr),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture){let h=c.mapping,u=h===Vo||h===Wo,p=h===ms||h===xr;if(u||p){let f=e.get(c),g=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return n===null&&(n=new Ms(i)),f=u?n.fromEquirectangular(c,f):n.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),f.texture;if(f!==void 0)return f.texture;{let d=c.image;return u&&d&&d.height>0||p&&d&&(function(v){let m=0,_=6;for(let y=0;y<_;y++)v[y]!==void 0&&m++;return m===_})(d)?(n===null&&(n=new Ms(i)),f=u?n.fromEquirectangular(c):n.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),c.addEventListener("dispose",a),f.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===Vo||h===Wo){if(t.has(c))return r(t.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let p=new al(u.height);return p.fromEquirectangularTexture(i,c),t.set(c,p),c.addEventListener("dispose",s),r(p.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function b0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Zs("WebGLRenderer: "+n+" extension not supported."),r}}}function S0(i,t,e,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let u in c.attributes)t.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(t.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,p=0;if(u===void 0)return;if(h!==null){let d=h.array;p=h.version;for(let v=0,m=d.length;v<m;v+=3){let _=d[v+0],y=d[v+1],M=d[v+2];c.push(_,y,y,M,M,_)}}else{let d=u.array;p=u.version;for(let v=0,m=d.length/3-1;v<m;v+=3){let _=v+0,y=v+1,M=v+2;c.push(_,y,y,M,M,_)}}let f=new(u.count>=65535?$s:Ks)(c,1);f.version=p;let g=s.get(l);g&&t.remove(g),s.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,e.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)t.update(c[h],i.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function T0(i,t,e){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),e.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),e.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];e.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<o.length;p++)a(o[p]/s,l[p],h[p]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let p=0;for(let f=0;f<c;f++)p+=l[f]*h[f];e.update(p,n,1)}}}function E0(i){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,r){switch(t.calls++,n){case i.TRIANGLES:t.triangles+=r*(e/3);break;case i.LINES:t.lines+=r*(e/2);break;case i.LINE_STRIP:t.lines+=r*(e-1);break;case i.LINE_LOOP:t.lines+=r*e;break;case i.POINTS:t.points+=r*e;break;default:Yt("WebGLInfo: Unknown draw mode:",n)}}}}function w0(i,t,e){let n=new WeakMap,r=new Ie;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let N=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],_=0;p===!0&&(_=1),f===!0&&(_=2),g===!0&&(_=3);let y=a.attributes.position.count*_,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let x=new Float32Array(y*M*4*h),S=new Js(x,y,M,h);S.type=Gn,S.needsUpdate=!0;let R=4*_;for(let E=0;E<h;E++){let z=d[E],I=v[E],C=m[E],P=y*M*4*E;for(let B=0;B<z.count;B++){let J=B*R;p===!0&&(r.fromBufferAttribute(z,B),x[P+J+0]=r.x,x[P+J+1]=r.y,x[P+J+2]=r.z,x[P+J+3]=0),f===!0&&(r.fromBufferAttribute(I,B),x[P+J+4]=r.x,x[P+J+5]=r.y,x[P+J+6]=r.z,x[P+J+7]=0),g===!0&&(r.fromBufferAttribute(C,B),x[P+J+8]=r.x,x[P+J+9]=r.y,x[P+J+10]=r.z,x[P+J+11]=C.itemSize===4?r.w:1)}}u={count:h,texture:S,size:new bt(y,M)},n.set(a,u),a.addEventListener("dispose",N)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let f=a.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",f),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function A0(i,t,e,n,r){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,h=t.get(o,c);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h},dispose:function(){s=new WeakMap}}}var R0={[bc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[Tc]:"CINEON_TONE_MAPPING",[ya]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Ac]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function C0(i,t,e,n,r){let s=new Cn(t,e,{type:i,depthBuffer:n,stencilBuffer:r}),a=new Cn(t,e,{type:gi,depthBuffer:!1,stencilBuffer:!1}),o=new ee;o.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let l=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Xt(o,l),h=new hs(-1,1,1,-1,0,1),u,p=null,f=null,g=!1,d=null,v=[],m=!1;this.setSize=function(_,y){s.setSize(_,y),a.setSize(_,y);for(let M=0;M<v.length;M++){let x=v[M];x.setSize&&x.setSize(_,y)}},this.setEffects=function(_){v=_,m=v.length>0&&v[0].isRenderPass===!0;let y=s.width,M=s.height;for(let x=0;x<v.length;x++){let S=v[x];S.setSize&&S.setSize(y,M)}},this.begin=function(_,y){if(g||_.toneMapping===ti&&v.length===0)return!1;if(d=y,y!==null){let M=y.width,x=y.height;s.width===M&&s.height===x||this.setSize(M,x)}return m===!1&&_.setRenderTarget(s),u=_.toneMapping,_.toneMapping=ti,!0},this.hasRenderPass=function(){return m},this.end=function(_,y){_.toneMapping=u,g=!0;let M=s,x=a;for(let S=0;S<v.length;S++){let R=v[S];if(R.enabled!==!1&&(R.render(_,x,M,y),R.needsSwap!==!1)){let N=M;M=x,x=N}}if(p!==_.outputColorSpace||f!==_.toneMapping){p=_.outputColorSpace,f=_.toneMapping,l.defines={},ye.getTransfer(p)===Ee&&(l.defines.SRGB_TRANSFER="");let S=R0[f];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,_.setRenderTarget(d),_.render(c,h),d=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Gd=new vn,Eh=new Yi(1,1),Hd=new Js,Vd=new lo,Wd=new ea,Sd=[],Td=[],Ed=new Float32Array(16),wd=new Float32Array(9),Ad=new Float32Array(4);function bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Sd[r];if(s===void 0&&(s=new Float32Array(r),Sd[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ll(i,t){let e=Td[t];e===void 0&&(e=new Int32Array(t),Td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function I0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function L0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function N0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Ad.set(n),i.uniformMatrix2fv(this.addr,!1,Ad),tn(e,n)}}function U0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;wd.set(n),i.uniformMatrix3fv(this.addr,!1,wd),tn(e,n)}}function F0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),tn(e,n)}}function O0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function z0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function G0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function H0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function X0(i,t,e){let n=this.cache,r=e.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(Eh.compareFunction=e.isReversedDepthBuffer()?nl:el,s=Eh):s=Gd,e.setTexture2D(t||s,r)}function j0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Vd,r)}function q0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Wd,r)}function Y0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Hd,r)}function Z0(i,t){i.uniform1fv(this.addr,t)}function J0(i,t){let e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function K0(i,t){let e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function $0(i,t){let e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function Q0(i,t){let e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tf(i,t){let e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ef(i,t){let e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nf(i,t){i.uniform1iv(this.addr,t)}function rf(i,t){i.uniform2iv(this.addr,t)}function sf(i,t){i.uniform3iv(this.addr,t)}function af(i,t){i.uniform4iv(this.addr,t)}function of(i,t){i.uniform1uiv(this.addr,t)}function lf(i,t){i.uniform2uiv(this.addr,t)}function cf(i,t){i.uniform3uiv(this.addr,t)}function hf(i,t){i.uniform4uiv(this.addr,t)}function uf(i,t,e){let n=this.cache,r=t.length,s=ll(e,r),a;Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s)),a=this.type===i.SAMPLER_2D_SHADOW?Eh:Gd;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function df(i,t,e){let n=this.cache,r=t.length,s=ll(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Vd,s[a])}function pf(i,t,e){let n=this.cache,r=t.length,s=ll(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Wd,s[a])}function ff(i,t,e){let n=this.cache,r=t.length,s=ll(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Hd,s[a])}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=(function(r){switch(r){case 5126:return P0;case 35664:return I0;case 35665:return L0;case 35666:return D0;case 35674:return N0;case 35675:return U0;case 35676:return F0;case 5124:case 35670:return O0;case 35667:case 35671:return B0;case 35668:case 35672:return z0;case 35669:case 35673:return k0;case 5125:return G0;case 36294:return H0;case 36295:return V0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}})(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(r){switch(r){case 5126:return Z0;case 35664:return J0;case 35665:return K0;case 35666:return $0;case 35674:return Q0;case 35675:return tf;case 35676:return ef;case 5124:case 35670:return nf;case 35667:case 35671:return rf;case 35668:case 35672:return sf;case 35669:case 35673:return af;case 5125:return of;case 36294:return lf;case 36295:return cf;case 36296:return hf;case 35678:case 36198:case 36298:case 36306:case 35682:return uf;case 35679:case 36299:case 36307:return df;case 35680:case 36300:case 36308:case 36293:return pf;case 36289:case 36303:case 36311:case 36292:return ff}})(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function Rd(i,t){i.seq.push(t),i.map[t.id]=t}function mf(i,t,e){let n=i.name,r=n.length;for(Sh.lastIndex=0;;){let s=Sh.exec(n),a=Sh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Rd(e,c===void 0?new wh(o,i,t):new Ah(o,i,t));break}{let h=e.map[o];h===void 0&&(h=new Rh(o),Rd(e,h)),e=h}}}var xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a);mf(o,t.getUniformLocation(e,o.name),this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function Cd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gf=0,Pd=new re;function Id(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),p=Math.min(l+6,c.length);for(let f=u;f<p;f++){let g=f+1;h.push(`${g===l?">":" "} ${g}: ${c[f]}`)}return h.join(`
`)})(i.getShaderSource(t),a)}return r}function _f(i,t){let e=(function(n){ye._getMatrix(Pd,ye.workingColorSpace,n);let r=`mat3( ${Pd.elements.map(s=>s.toFixed(4))} )`;switch(ye.getTransfer(n)){case qs:return[r,"LinearTransferOETF"];case Ee:return[r,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var vf={[bc]:"Linear",[Sc]:"Reinhard",[Tc]:"Cineon",[ya]:"ACESFilmic",[wc]:"AgX",[Ac]:"Neutral",[Ec]:"Custom"};function yf(i,t){let e=vf[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rl=new F;function xf(){return ye.getLuminanceCoefficients(rl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${rl.x.toFixed(4)}, ${rl.y.toFixed(4)}, ${rl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ta(i){return i!==""}function Ld(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(i){return i.replace(Mf,Sf)}var bf=new Map;function Sf(i,t){let e=le[t];if(e===void 0){let n=bf.get(t);if(n===void 0)throw new Error("Can not resolve #include <"+t+">");e=le[n],Zt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n)}return Ch(e)}var Tf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(Tf,Ef)}function Ef(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ud(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var wf={[_a]:"SHADOWMAP_TYPE_PCF",[ds]:"SHADOWMAP_TYPE_VSM"},Af={[ms]:"ENVMAP_TYPE_CUBE",[xr]:"ENVMAP_TYPE_CUBE",[xa]:"ENVMAP_TYPE_CUBE_UV"},Rf={[xr]:"ENVMAP_MODE_REFRACTION"},Cf={[Yu]:"ENVMAP_BLENDING_MULTIPLY",[Zu]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};function Pf(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=(function(I){return wf[I.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(e),c=(function(I){return I.envMap===!1?"ENVMAP_TYPE_CUBE":Af[I.envMapMode]||"ENVMAP_TYPE_CUBE"})(e),h=(function(I){return I.envMap===!1?"ENVMAP_MODE_REFLECTION":Rf[I.envMapMode]||"ENVMAP_MODE_REFLECTION"})(e),u=(function(I){return I.envMap===!1?"ENVMAP_BLENDING_NONE":Cf[I.combine]||"ENVMAP_BLENDING_NONE"})(e),p=(function(I){let C=I.envMapCubeUVHeight;if(C===null)return null;let P=Math.log2(C)-2,B=1/C;return{texelWidth:1/(3*Math.max(Math.pow(2,P),112)),texelHeight:B,maxMip:P}})(e),f=(function(I){return[I.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",I.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)})(e),g=(function(I){let C=[];for(let P in I){let B=I[P];B!==!1&&C.push("#define "+P+" "+B)}return C.join(`
`)})(s),d=r.createProgram(),v,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ta).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ta).join(`
`),m.length>0&&(m+=`
`)):(v=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),m=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?le.tonemapping_pars_fragment:"",e.toneMapping!==ti?yf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,_f("linearToOutputTexel",e.outputColorSpace),xf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),a=Ch(a),a=Ld(a,e),a=Dd(a,e),o=Ch(o),o=Ld(o,e),o=Dd(o,e),a=Nd(a),o=Nd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+v+a,M=_+m+o,x=Cd(r,r.VERTEX_SHADER,y),S=Cd(r,r.FRAGMENT_SHADER,M);function R(I){if(i.debug.checkShaderErrors){let C=r.getProgramInfoLog(d)||"",P=r.getShaderInfoLog(x)||"",B=r.getShaderInfoLog(S)||"",J=C.trim(),V=P.trim(),w=B.trim(),j=!0,ot=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,x,S);else{let nt=Id(r,x,"vertex"),H=Id(r,S,"fragment");Yt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+J+`
`+nt+`
`+H)}else J!==""?Zt("WebGLProgram: Program Info Log:",J):V!==""&&w!==""||(ot=!1);ot&&(I.diagnostics={runnable:j,programLog:J,vertexShader:{log:V,prefix:v},fragmentShader:{log:w,prefix:m}})}r.deleteShader(x),r.deleteShader(S),N=new xs(r,d),E=(function(C,P){let B={},J=C.getProgramParameter(P,C.ACTIVE_ATTRIBUTES);for(let V=0;V<J;V++){let w=C.getActiveAttrib(P,V),j=w.name,ot=1;w.type===C.FLOAT_MAT2&&(ot=2),w.type===C.FLOAT_MAT3&&(ot=3),w.type===C.FLOAT_MAT4&&(ot=4),B[j]={type:w.type,location:C.getAttribLocation(P,j),locationSize:ot}}return B})(r,d)}let N,E;r.attachShader(d,x),r.attachShader(d,S),e.index0AttributeName!==void 0?r.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return N===void 0&&R(this),N},this.getAttributes=function(){return E===void 0&&R(this),E};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(d,37297)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gf++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=S,this}var If=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ih(t),e.set(t,n)),n}},Ih=class{constructor(t){this.id=If++,this.code=t,this.usedTimes=0}};function Lf(i,t,e,n,r,s){let a=new ns,o=new Ph,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,v,m,_,y){let M=_.fog,x=y.geometry,S=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?_.environment:null,R=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,N=t.get(d.envMap||S,R),E=N&&N.mapping===xa?N.image.height:null,z=f[d.type];d.precision!==null&&(p=n.getMaxPrecision(d.precision),p!==d.precision&&Zt("WebGLProgram.getParameters:",d.precision,"not supported, using",p,"instead."));let I=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,C=I!==void 0?I.length:0,P,B,J,V,w=0;if(x.morphAttributes.position!==void 0&&(w=1),x.morphAttributes.normal!==void 0&&(w=2),x.morphAttributes.color!==void 0&&(w=3),z){let Wt=vi[z];P=Wt.vertexShader,B=Wt.fragmentShader}else P=d.vertexShader,B=d.fragmentShader,o.update(d),J=o.getVertexShaderID(d),V=o.getFragmentShaderID(d);let j=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),nt=y.isInstancedMesh===!0,H=y.isBatchedMesh===!0,Z=!!d.map,q=!!d.matcap,X=!!N,D=!!d.aoMap,Q=!!d.lightMap,it=!!d.bumpMap,T=!!d.normalMap,A=!!d.displacementMap,W=!!d.emissiveMap,k=!!d.metalnessMap,b=!!d.roughnessMap,L=d.anisotropy>0,Y=d.clearcoat>0,O=d.dispersion>0,K=d.iridescence>0,at=d.sheen>0,tt=d.transmission>0,st=L&&!!d.anisotropyMap,$=Y&&!!d.clearcoatMap,lt=Y&&!!d.clearcoatNormalMap,ht=Y&&!!d.clearcoatRoughnessMap,gt=K&&!!d.iridescenceMap,Tt=K&&!!d.iridescenceThicknessMap,vt=at&&!!d.sheenColorMap,ut=at&&!!d.sheenRoughnessMap,yt=!!d.specularMap,mt=!!d.specularColorMap,_t=!!d.specularIntensityMap,Ct=tt&&!!d.transmissionMap,Gt=tt&&!!d.thicknessMap,Et=!!d.gradientMap,Ht=!!d.alphaMap,zt=d.alphaTest>0,Re=!!d.alphaHash,ve=!!d.extensions,ue=ti;d.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(ue=i.toneMapping));let Nt={shaderID:z,shaderType:d.type,shaderName:d.name,vertexShader:P,fragmentShader:B,defines:d.defines,customVertexShaderID:J,customFragmentShaderID:V,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:p,batching:H,batchingColor:H&&y._colorsTexture!==null,instancing:nt,instancingColor:nt&&y.instanceColor!==null,instancingMorph:nt&&y.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mr,alphaToCoverage:!!d.alphaToCoverage,map:Z,matcap:q,envMap:X,envMapMode:X&&N.mapping,envMapCubeUVHeight:E,aoMap:D,lightMap:Q,bumpMap:it,normalMap:T,displacementMap:A,emissiveMap:W,normalMapObjectSpace:T&&d.normalMapType===ed,normalMapTangentSpace:T&&d.normalMapType===td,metalnessMap:k,roughnessMap:b,anisotropy:L,anisotropyMap:st,clearcoat:Y,clearcoatMap:$,clearcoatNormalMap:lt,clearcoatRoughnessMap:ht,dispersion:O,iridescence:K,iridescenceMap:gt,iridescenceThicknessMap:Tt,sheen:at,sheenColorMap:vt,sheenRoughnessMap:ut,specularMap:yt,specularColorMap:mt,specularIntensityMap:_t,transmission:tt,transmissionMap:Ct,thicknessMap:Gt,gradientMap:Et,opaque:d.transparent===!1&&d.blending===va&&d.alphaToCoverage===!1,alphaMap:Ht,alphaTest:zt,alphaHash:Re,combine:d.combine,mapUv:Z&&g(d.map.channel),aoMapUv:D&&g(d.aoMap.channel),lightMapUv:Q&&g(d.lightMap.channel),bumpMapUv:it&&g(d.bumpMap.channel),normalMapUv:T&&g(d.normalMap.channel),displacementMapUv:A&&g(d.displacementMap.channel),emissiveMapUv:W&&g(d.emissiveMap.channel),metalnessMapUv:k&&g(d.metalnessMap.channel),roughnessMapUv:b&&g(d.roughnessMap.channel),anisotropyMapUv:st&&g(d.anisotropyMap.channel),clearcoatMapUv:$&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:lt&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&g(d.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:ut&&g(d.sheenRoughnessMap.channel),specularMapUv:yt&&g(d.specularMap.channel),specularColorMapUv:mt&&g(d.specularColorMap.channel),specularIntensityMapUv:_t&&g(d.specularIntensityMap.channel),transmissionMapUv:Ct&&g(d.transmissionMap.channel),thicknessMapUv:Gt&&g(d.thicknessMap.channel),alphaMapUv:Ht&&g(d.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(T||L),vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!x.attributes.uv&&(Z||Ht),fog:!!M,useFog:d.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||x.attributes.normal===void 0&&T===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:y.isSkinnedMesh===!0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:w,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&m.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Z&&d.map.isVideoTexture===!0&&ye.getTransfer(d.map.colorSpace)===Ee,decodeVideoTextureEmissive:W&&d.emissiveMap.isVideoTexture===!0&&ye.getTransfer(d.emissiveMap.colorSpace)===Ee,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===se,flipSided:d.side===fn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ve&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&d.extensions.multiDraw===!0||H)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt},getProgramCacheKey:function(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let m in d.defines)v.push(m),v.push(d.defines[m]);return d.isRawShaderMaterial===!1&&((function(m,_){m.push(_.precision),m.push(_.outputColorSpace),m.push(_.envMapMode),m.push(_.envMapCubeUVHeight),m.push(_.mapUv),m.push(_.alphaMapUv),m.push(_.lightMapUv),m.push(_.aoMapUv),m.push(_.bumpMapUv),m.push(_.normalMapUv),m.push(_.displacementMapUv),m.push(_.emissiveMapUv),m.push(_.metalnessMapUv),m.push(_.roughnessMapUv),m.push(_.anisotropyMapUv),m.push(_.clearcoatMapUv),m.push(_.clearcoatNormalMapUv),m.push(_.clearcoatRoughnessMapUv),m.push(_.iridescenceMapUv),m.push(_.iridescenceThicknessMapUv),m.push(_.sheenColorMapUv),m.push(_.sheenRoughnessMapUv),m.push(_.specularMapUv),m.push(_.specularColorMapUv),m.push(_.specularIntensityMapUv),m.push(_.transmissionMapUv),m.push(_.thicknessMapUv),m.push(_.combine),m.push(_.fogExp2),m.push(_.sizeAttenuation),m.push(_.morphTargetsCount),m.push(_.morphAttributeCount),m.push(_.numDirLights),m.push(_.numPointLights),m.push(_.numSpotLights),m.push(_.numSpotLightMaps),m.push(_.numHemiLights),m.push(_.numRectAreaLights),m.push(_.numDirLightShadows),m.push(_.numPointLightShadows),m.push(_.numSpotLightShadows),m.push(_.numSpotLightShadowsWithMaps),m.push(_.numLightProbes),m.push(_.shadowMapType),m.push(_.toneMapping),m.push(_.numClippingPlanes),m.push(_.numClipIntersection),m.push(_.depthPacking)})(v,d),(function(m,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),m.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),m.push(a.mask)})(v,d),v.push(i.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()},getUniforms:function(d){let v=f[d.type],m;if(v){let _=vi[v];m=gd.clone(_.uniforms)}else m=d.uniforms;return m},acquireProgram:function(d,v){let m=h.get(v);return m!==void 0?++m.usedTimes:(m=new Pf(i,v,d,r),c.push(m),h.set(v,m)),m},releaseProgram:function(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:c,dispose:function(){o.dispose()}}}function Df(){let i=new WeakMap;return{has:function(t){return i.has(t)},get:function(t){let e=i.get(t);return e===void 0&&(e={},i.set(t,e)),e},remove:function(t){i.delete(t)},update:function(t,e,n){i.get(t)[e]=n},dispose:function(){i=new WeakMap}}}function Nf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Fd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Od(){let i=[],t=0,e=[],n=[],r=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,p){let f=i[t];return f===void 0?(f={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:p},i[t]=f):(f.id=o.id,f.object=o,f.geometry=l,f.material=c,f.materialVariant=s(o),f.groupOrder=h,f.renderOrder=o.renderOrder,f.z=u,f.group=p),t++,f}return{opaque:e,transmissive:n,transparent:r,init:function(){t=0,e.length=0,n.length=0,r.length=0},push:function(o,l,c,h,u,p){let f=a(o,l,c,h,u,p);c.transmission>0?n.push(f):c.transparent===!0?r.push(f):e.push(f)},unshift:function(o,l,c,h,u,p){let f=a(o,l,c,h,u,p);c.transmission>0?n.unshift(f):c.transparent===!0?r.unshift(f):e.unshift(f)},finish:function(){for(let o=t,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){e.length>1&&e.sort(o||Nf),n.length>1&&n.sort(l||Fd),r.length>1&&r.sort(l||Fd)}}}function Uf(){let i=new WeakMap;return{get:function(t,e){let n=i.get(t),r;return n===void 0?(r=new Od,i.set(t,[r])):e>=n.length?(r=new Od,n.push(r)):r=n[e],r},dispose:function(){i=new WeakMap}}}function Ff(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Jt};break;case"SpotLight":e={position:new F,direction:new F,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new F,halfWidth:new F,halfHeight:new F}}return i[t.id]=e,e}}}var Of=0;function Bf(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zf(i){let t=new Ff,e=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new F);let r=new F,s=new ae,a=new ae;return{setup:function(o){let l=0,c=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let u=0,p=0,f=0,g=0,d=0,v=0,m=0,_=0,y=0,M=0,x=0;o.sort(Bf);for(let R=0,N=o.length;R<N;R++){let E=o[R],z=E.color,I=E.intensity,C=E.distance,P=null;if(E.shadow&&E.shadow.map&&(P=E.shadow.map.texture.format===vs?E.shadow.map.texture:E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)l+=z.r*I,c+=z.g*I,h+=z.b*I;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],I);x++}else if(E.isDirectionalLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let J=E.shadow,V=e.get(E);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[u]=V,n.directionalShadowMap[u]=P,n.directionalShadowMatrix[u]=E.shadow.matrix,v++}n.directional[u]=B,u++}else if(E.isSpotLight){let B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(z).multiplyScalar(I),B.distance=C,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[f]=B;let J=E.shadow;if(E.map&&(n.spotLightMap[y]=E.map,y++,J.updateMatrices(E),E.castShadow&&M++),n.spotLightMatrix[f]=J.matrix,E.castShadow){let V=e.get(E);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[f]=V,n.spotShadowMap[f]=P,_++}f++}else if(E.isRectAreaLight){let B=t.get(E);B.color.copy(z).multiplyScalar(I),B.halfWidth.set(.5*E.width,0,0),B.halfHeight.set(0,.5*E.height,0),n.rectArea[g]=B,g++}else if(E.isPointLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let J=E.shadow,V=e.get(E);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=P,n.pointShadowMatrix[p]=E.shadow.matrix,m++}n.point[p]=B,p++}else if(E.isHemisphereLight){let B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(I),B.groundColor.copy(E.groundColor).multiplyScalar(I),n.hemi[d]=B,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let S=n.hash;S.directionalLength===u&&S.pointLength===p&&S.spotLength===f&&S.rectAreaLength===g&&S.hemiLength===d&&S.numDirectionalShadows===v&&S.numPointShadows===m&&S.numSpotShadows===_&&S.numSpotMaps===y&&S.numLightProbes===x||(n.directional.length=u,n.spot.length=f,n.rectArea.length=g,n.point.length=p,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=m,n.pointShadowMap.length=m,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=m,n.spotLightMatrix.length=_+y-M,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=x,S.directionalLength=u,S.pointLength=p,S.spotLength=f,S.rectAreaLength=g,S.hemiLength=d,S.numDirectionalShadows=v,S.numPointShadows=m,S.numSpotShadows=_,S.numSpotMaps=y,S.numLightProbes=x,n.version=Of++)},setupView:function(o,l){let c=0,h=0,u=0,p=0,f=0,g=l.matrixWorldInverse;for(let d=0,v=o.length;d<v;d++){let m=o[d];if(m.isDirectionalLight){let _=n.directional[c];_.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),c++}else if(m.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),u++}else if(m.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(m.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(.5*m.width,0,0),_.halfHeight.set(0,.5*m.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(m.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),h++}else if(m.isHemisphereLight){let _=n.hemi[f];_.direction.setFromMatrixPosition(m.matrixWorld),_.direction.transformDirection(g),f++}}},state:n}}function Bd(i){let t=new zf(i),e=[],n=[],r={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,e.length=0,n.length=0},state:r,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){n.push(s)}}}function kf(i){let t=new WeakMap;return{get:function(e,n=0){let r=t.get(e),s;return r===void 0?(s=new Bd(i),t.set(e,[s])):n>=r.length?(s=new Bd(i),r.push(s)):s=r[n],s},dispose:function(){t=new WeakMap}}}var Gf=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Hf=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],zd=new ae,Ea=new F,Th=new F;function Vf(i,t,e){let n=new qi,r=new bt,s=new bt,a=new Ie,o=new wo,l=new Ao,c={},h=e.maxTextureSize,u={[ps]:fn,[fn]:ps,[se]:se},p=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new ee;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new Xt(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let m=this.type;function _(S,R){let N=t.update(d);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Cn(r.x,r.y,{format:vs,type:gi})),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(R,null,N,p,d,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(R,null,N,f,d,null)}function y(S,R,N,E){let z=null,I=N.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)z=I;else if(z=N.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let C=z.uuid,P=R.uuid,B=c[C];B===void 0&&(B={},c[C]=B);let J=B[P];J===void 0&&(J=z.clone(),B[P]=J,R.addEventListener("dispose",x)),z=J}return z.visible=R.visible,z.wireframe=R.wireframe,z.side=E===ds?R.shadowSide!==null?R.shadowSide:R.side:R.shadowSide!==null?R.shadowSide:u[R.side],z.alphaMap=R.alphaMap,z.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,z.map=R.map,z.clipShadows=R.clipShadows,z.clippingPlanes=R.clippingPlanes,z.clipIntersection=R.clipIntersection,z.displacementMap=R.displacementMap,z.displacementScale=R.displacementScale,z.displacementBias=R.displacementBias,z.wireframeLinewidth=R.wireframeLinewidth,z.linewidth=R.linewidth,N.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(i.properties.get(z).light=N),z}function M(S,R,N,E,z){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&z===ds)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,S.matrixWorld);let C=t.update(S),P=S.material;if(Array.isArray(P)){let B=C.groups;for(let J=0,V=B.length;J<V;J++){let w=B[J],j=P[w.materialIndex];if(j&&j.visible){let ot=y(S,j,E,z);S.onBeforeShadow(i,S,R,N,C,ot,w),i.renderBufferDirect(N,null,C,ot,S,w),S.onAfterShadow(i,S,R,N,C,ot,w)}}}else if(P.visible){let B=y(S,P,E,z);S.onBeforeShadow(i,S,R,N,C,B,null),i.renderBufferDirect(N,null,C,B,S,null),S.onAfterShadow(i,S,R,N,C,B,null)}}let I=S.children;for(let C=0,P=I.length;C<P;C++)M(I[C],R,N,E,z)}function x(S){S.target.removeEventListener("dispose",x);for(let R in c){let N=c[R],E=S.target.uuid;E in N&&(N[E].dispose(),delete N[E])}}this.render=function(S,R,N){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===Go&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=_a);let E=i.getRenderTarget(),z=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),C=i.state;C.setBlending(mi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=m!==this.type;P&&R.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(J=>J.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,J=S.length;B<J;B++){let V=S[B],w=V.shadow;if(w===void 0){Zt("WebGLShadowMap:",V,"has no shadow.");continue}if(w.autoUpdate===!1&&w.needsUpdate===!1)continue;r.copy(w.mapSize);let j=w.getFrameExtents();r.multiply(j),s.copy(w.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/j.x),r.x=s.x*j.x,w.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/j.y),r.y=s.y*j.y,w.mapSize.y=s.y));let ot=i.state.buffers.depth.getReversed();if(w.camera._reversedDepth=ot,w.map===null||P===!0){if(w.map!==null&&(w.map.depthTexture!==null&&(w.map.depthTexture.dispose(),w.map.depthTexture=null),w.map.dispose()),this.type===ds){if(V.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}w.map=new Cn(r.x,r.y,{format:vs,type:gi,minFilter:rn,magFilter:rn,generateMipmaps:!1}),w.map.texture.name=V.name+".shadowMap",w.map.depthTexture=new Yi(r.x,r.y,Gn),w.map.depthTexture.name=V.name+".shadowMapDepth",w.map.depthTexture.format=nr,w.map.depthTexture.compareFunction=null,w.map.depthTexture.minFilter=pn,w.map.depthTexture.magFilter=pn}else V.isPointLight?(w.map=new al(r.x),w.map.depthTexture=new ho(r.x,Ni)):(w.map=new Cn(r.x,r.y),w.map.depthTexture=new Yi(r.x,r.y,Ni)),w.map.depthTexture.name=V.name+".shadowMap",w.map.depthTexture.format=nr,this.type===_a?(w.map.depthTexture.compareFunction=ot?nl:el,w.map.depthTexture.minFilter=rn,w.map.depthTexture.magFilter=rn):(w.map.depthTexture.compareFunction=null,w.map.depthTexture.minFilter=pn,w.map.depthTexture.magFilter=pn);w.camera.updateProjectionMatrix()}let nt=w.map.isWebGLCubeRenderTarget?6:1;for(let H=0;H<nt;H++){if(w.map.isWebGLCubeRenderTarget)i.setRenderTarget(w.map,H),i.clear();else{H===0&&(i.setRenderTarget(w.map),i.clear());let Z=w.getViewport(H);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),C.viewport(a)}if(V.isPointLight){let Z=w.camera,q=w.matrix,X=V.distance||Z.far;X!==Z.far&&(Z.far=X,Z.updateProjectionMatrix()),Ea.setFromMatrixPosition(V.matrixWorld),Z.position.copy(Ea),Th.copy(Z.position),Th.add(Gf[H]),Z.up.copy(Hf[H]),Z.lookAt(Th),Z.updateMatrixWorld(),q.makeTranslation(-Ea.x,-Ea.y,-Ea.z),zd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),w._frustum.setFromProjectionMatrix(zd,Z.coordinateSystem,Z.reversedDepth)}else w.updateMatrices(V);n=w.getFrustum(),M(R,N,w.camera,V,this.type)}w.isPointLightShadow!==!0&&this.type===ds&&_(w,N),w.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(E,z,I)}}function Wf(i,t){let e=new function(){let b=!1,L=new Ie,Y=null,O=new Ie(0,0,0,0);return{setMask:function(K){Y===K||b||(i.colorMask(K,K,K,K),Y=K)},setLocked:function(K){b=K},setClear:function(K,at,tt,st,$){$===!0&&(K*=st,at*=st,tt*=st),L.set(K,at,tt,st),O.equals(L)===!1&&(i.clearColor(K,at,tt,st),O.copy(L))},reset:function(){b=!1,Y=null,O.set(-1,0,0,0)}}},n=new function(){let b=!1,L=!1,Y=null,O=null,K=null;return{setReversed:function(at){if(L!==at){let tt=t.get("EXT_clip_control");at?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),L=at;let st=K;K=null,this.setClear(st)}},getReversed:function(){return L},setTest:function(at){at?X(i.DEPTH_TEST):D(i.DEPTH_TEST)},setMask:function(at){Y===at||b||(i.depthMask(at),Y=at)},setFunc:function(at){if(L&&(at=ud[at]),O!==at){switch(at){case mc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case Ho:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case yc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}O=at}},setLocked:function(at){b=at},setClear:function(at){K!==at&&(K=at,L&&(at=1-at),i.clearDepth(at))},reset:function(){b=!1,Y=null,O=null,K=null,L=!1}}},r=new function(){let b=!1,L=null,Y=null,O=null,K=null,at=null,tt=null,st=null,$=null;return{setTest:function(lt){b||(lt?X(i.STENCIL_TEST):D(i.STENCIL_TEST))},setMask:function(lt){L===lt||b||(i.stencilMask(lt),L=lt)},setFunc:function(lt,ht,gt){Y===lt&&O===ht&&K===gt||(i.stencilFunc(lt,ht,gt),Y=lt,O=ht,K=gt)},setOp:function(lt,ht,gt){at===lt&&tt===ht&&st===gt||(i.stencilOp(lt,ht,gt),at=lt,tt=ht,st=gt)},setLocked:function(lt){b=lt},setClear:function(lt){$!==lt&&(i.clearStencil(lt),$=lt)},reset:function(){b=!1,L=null,Y=null,O=null,K=null,at=null,tt=null,st=null,$=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,p=!1,f=null,g=null,d=null,v=null,m=null,_=null,y=null,M=new Jt(0,0,0),x=0,S=!1,R=null,N=null,E=null,z=null,I=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,B=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(J)[1]),P=B>=1):J.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),P=B>=2);let V=null,w={},j=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),nt=new Ie().fromArray(j),H=new Ie().fromArray(ot);function Z(b,L,Y,O){let K=new Uint8Array(4),at=i.createTexture();i.bindTexture(b,at),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<Y;tt++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(L,0,i.RGBA,1,1,O,0,i.RGBA,i.UNSIGNED_BYTE,K):i.texImage2D(L+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,K);return at}let q={};function X(b){o[b]!==!0&&(i.enable(b),o[b]=!0)}function D(b){o[b]!==!1&&(i.disable(b),o[b]=!1)}q[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),r.setClear(0),X(i.DEPTH_TEST),n.setFunc(Ho),A(!1),W(uc),X(i.CULL_FACE),T(mi);let Q={[fs]:i.FUNC_ADD,[Cu]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};Q[Iu]=i.MIN,Q[Lu]=i.MAX;let it={[Du]:i.ZERO,[Nu]:i.ONE,[Uu]:i.SRC_COLOR,[Ou]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[zu]:i.DST_ALPHA,[Fu]:i.ONE_MINUS_SRC_COLOR,[Bu]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[ku]:i.ONE_MINUS_DST_ALPHA,[Wu]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[ju]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function T(b,L,Y,O,K,at,tt,st,$,lt){if(b!==mi){if(p===!1&&(X(i.BLEND),p=!0),b===Ru)K=K||L,at=at||Y,tt=tt||O,L===g&&K===m||(i.blendEquationSeparate(Q[L],Q[K]),g=L,m=K),Y===d&&O===v&&at===_&&tt===y||(i.blendFuncSeparate(it[Y],it[O],it[at],it[tt]),d=Y,v=O,_=at,y=tt),st.equals(M)!==!1&&$===x||(i.blendColor(st.r,st.g,st.b,$),M.copy(st),x=$),f=b,S=!1;else if(b!==f||lt!==S){if(g===fs&&m===fs||(i.blendEquation(i.FUNC_ADD),g=fs,m=fs),lt)switch(b){case va:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFunc(i.ONE,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",b)}else switch(b){case va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pc:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",b)}d=null,v=null,_=null,y=null,M.set(0,0,0),x=0,f=b,S=lt}}else p===!0&&(D(i.BLEND),p=!1)}function A(b){R!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),R=b)}function W(b){b!==wu?(X(i.CULL_FACE),b!==N&&(b===uc?i.cullFace(i.BACK):b===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):D(i.CULL_FACE),N=b}function k(b,L,Y){b?(X(i.POLYGON_OFFSET_FILL),z===L&&I===Y||(z=L,I=Y,n.getReversed()&&(L=-L),i.polygonOffset(L,Y))):D(i.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:r},enable:X,disable:D,bindFramebuffer:function(b,L){return l[b]!==L&&(i.bindFramebuffer(b,L),l[b]=L,b===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=L),b===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(b,L){let Y=h,O=!1;if(b){Y=c.get(L),Y===void 0&&(Y=[],c.set(L,Y));let K=b.textures;if(Y.length!==K.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let at=0,tt=K.length;at<tt;at++)Y[at]=i.COLOR_ATTACHMENT0+at;Y.length=K.length,O=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,O=!0);O&&i.drawBuffers(Y)},useProgram:function(b){return u!==b&&(i.useProgram(b),u=b,!0)},setBlending:T,setMaterial:function(b,L){b.side===se?D(i.CULL_FACE):X(i.CULL_FACE);let Y=b.side===fn;L&&(Y=!Y),A(Y),b.blending===va&&b.transparent===!1?T(mi):T(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),e.setMask(b.colorWrite);let O=b.stencilWrite;r.setTest(O),O&&(r.setMask(b.stencilWriteMask),r.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),r.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),k(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):D(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:A,setCullFace:W,setLineWidth:function(b){b!==E&&(P&&i.lineWidth(b),E=b)},setPolygonOffset:k,setScissorTest:function(b){b?X(i.SCISSOR_TEST):D(i.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=i.TEXTURE0+C-1),V!==b&&(i.activeTexture(b),V=b)},bindTexture:function(b,L,Y){Y===void 0&&(Y=V===null?i.TEXTURE0+C-1:V);let O=w[Y];O===void 0&&(O={type:void 0,texture:void 0},w[Y]=O),O.type===b&&O.texture===L||(V!==Y&&(i.activeTexture(Y),V=Y),i.bindTexture(b,L||q[b]),O.type=b,O.texture=L)},unbindTexture:function(){let b=w[V];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(b){Yt("WebGLState:",b)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(b){Yt("WebGLState:",b)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(b){Yt("WebGLState:",b)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(b){Yt("WebGLState:",b)}},updateUBOMapping:function(b,L){let Y=a.get(L);Y===void 0&&(Y=new WeakMap,a.set(L,Y));let O=Y.get(b);O===void 0&&(O=i.getUniformBlockIndex(L,b.name),Y.set(b,O))},uniformBlockBinding:function(b,L){let Y=a.get(L).get(b);s.get(L)!==Y&&(i.uniformBlockBinding(L,Y,b.__bindingPointIndex),s.set(L,Y))},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(b){Yt("WebGLState:",b)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(b){Yt("WebGLState:",b)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(b){Yt("WebGLState:",b)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(b){Yt("WebGLState:",b)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(b){Yt("WebGLState:",b)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(b){Yt("WebGLState:",b)}},scissor:function(b){nt.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),nt.copy(b))},viewport:function(b){H.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),H.copy(b))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},V=null,w={},l={},c=new WeakMap,h=[],u=null,p=!1,f=null,g=null,d=null,v=null,m=null,_=null,y=null,M=new Jt(0,0,0),x=0,S=!1,R=null,N=null,E=null,z=null,I=null,nt.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),e.reset(),n.reset(),r.reset()}}}function Xf(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,A){return f?new OffscreenCanvas(T,A):Ys("canvas")}function d(T,A,W){let k=1,b=it(T);if((b.width>W||b.height>W)&&(k=W/Math.max(b.width,b.height)),k<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let L=Math.floor(k*b.width),Y=Math.floor(k*b.height);u===void 0&&(u=g(L,Y));let O=A?g(L,Y):u;return O.width=L,O.height=Y,O.getContext("2d").drawImage(T,0,0,L,Y),Zt("WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+L+"x"+Y+")."),O}return"data"in T&&Zt("WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),T}return T}function v(T){return T.generateMipmaps}function m(T){i.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,A,W,k,b=!1){if(T!==null){if(i[T]!==void 0)return i[T];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let L=A;if(A===i.RED&&(W===i.FLOAT&&(L=i.R32F),W===i.HALF_FLOAT&&(L=i.R16F),W===i.UNSIGNED_BYTE&&(L=i.R8)),A===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(L=i.R8UI),W===i.UNSIGNED_SHORT&&(L=i.R16UI),W===i.UNSIGNED_INT&&(L=i.R32UI),W===i.BYTE&&(L=i.R8I),W===i.SHORT&&(L=i.R16I),W===i.INT&&(L=i.R32I)),A===i.RG&&(W===i.FLOAT&&(L=i.RG32F),W===i.HALF_FLOAT&&(L=i.RG16F),W===i.UNSIGNED_BYTE&&(L=i.RG8)),A===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(L=i.RG8UI),W===i.UNSIGNED_SHORT&&(L=i.RG16UI),W===i.UNSIGNED_INT&&(L=i.RG32UI),W===i.BYTE&&(L=i.RG8I),W===i.SHORT&&(L=i.RG16I),W===i.INT&&(L=i.RG32I)),A===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(L=i.RGB8UI),W===i.UNSIGNED_SHORT&&(L=i.RGB16UI),W===i.UNSIGNED_INT&&(L=i.RGB32UI),W===i.BYTE&&(L=i.RGB8I),W===i.SHORT&&(L=i.RGB16I),W===i.INT&&(L=i.RGB32I)),A===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(L=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(L=i.RGBA16UI),W===i.UNSIGNED_INT&&(L=i.RGBA32UI),W===i.BYTE&&(L=i.RGBA8I),W===i.SHORT&&(L=i.RGBA16I),W===i.INT&&(L=i.RGBA32I)),A===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(L=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(L=i.R11F_G11F_B10F)),A===i.RGBA){let Y=b?qs:ye.getTransfer(k);W===i.FLOAT&&(L=i.RGBA32F),W===i.HALF_FLOAT&&(L=i.RGBA16F),W===i.UNSIGNED_BYTE&&(L=Y===Ee?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(L=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(L=i.RGB5_A1)}return L!==i.R16F&&L!==i.R32F&&L!==i.RG16F&&L!==i.RG32F&&L!==i.RGBA16F&&L!==i.RGBA32F||t.get("EXT_color_buffer_float"),L}function M(T,A){let W;return T?A===null||A===Ni||A===_s?W=i.DEPTH24_STENCIL8:A===Gn?W=i.DEPTH32F_STENCIL8:A===gs&&(W=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ni||A===_s?W=i.DEPTH_COMPONENT24:A===Gn?W=i.DEPTH_COMPONENT32F:A===gs&&(W=i.DEPTH_COMPONENT16),W}function x(T,A){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==pn&&T.minFilter!==rn?Math.log2(Math.max(A.width,A.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?A.mipmaps.length:1}function S(T){let A=T.target;A.removeEventListener("dispose",S),(function(W){let k=n.get(W);if(k.__webglInit===void 0)return;let b=W.source,L=p.get(b);if(L){let Y=L[k.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&N(W),Object.keys(L).length===0&&p.delete(b)}n.remove(W)})(A),A.isVideoTexture&&h.delete(A)}function R(T){let A=T.target;A.removeEventListener("dispose",R),(function(W){let k=n.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),n.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(k.__webglFramebuffer[L]))for(let Y=0;Y<k.__webglFramebuffer[L].length;Y++)i.deleteFramebuffer(k.__webglFramebuffer[L][Y]);else i.deleteFramebuffer(k.__webglFramebuffer[L]);k.__webglDepthbuffer&&i.deleteRenderbuffer(k.__webglDepthbuffer[L])}else{if(Array.isArray(k.__webglFramebuffer))for(let L=0;L<k.__webglFramebuffer.length;L++)i.deleteFramebuffer(k.__webglFramebuffer[L]);else i.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&i.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&i.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let L=0;L<k.__webglColorRenderbuffer.length;L++)k.__webglColorRenderbuffer[L]&&i.deleteRenderbuffer(k.__webglColorRenderbuffer[L]);k.__webglDepthRenderbuffer&&i.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let b=W.textures;for(let L=0,Y=b.length;L<Y;L++){let O=n.get(b[L]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),a.memory.textures--),n.remove(b[L])}n.remove(W)})(A)}function N(T){let A=n.get(T);i.deleteTexture(A.__webglTexture);let W=T.source;delete p.get(W)[A.__cacheKey],a.memory.textures--}let E=0;function z(T,A){let W=n.get(T);if(T.isVideoTexture&&(function(k){let b=a.render.frame;h.get(k)!==b&&(h.set(k,b),k.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&W.__version!==T.version){let k=T.image;if(k===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void w(W,T,A);Zt("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+A)}let I={[ln]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},C={[pn]:i.NEAREST,[Ku]:i.NEAREST_MIPMAP_NEAREST,[Ma]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Xo]:i.LINEAR_MIPMAP_NEAREST,[Mr]:i.LINEAR_MIPMAP_LINEAR},P={[nd]:i.NEVER,[od]:i.ALWAYS,[id]:i.LESS,[el]:i.LEQUAL,[rd]:i.EQUAL,[nl]:i.GEQUAL,[sd]:i.GREATER,[ad]:i.NOTEQUAL};function B(T,A){if(A.type!==Gn||t.has("OES_texture_float_linear")!==!1||A.magFilter!==rn&&A.magFilter!==Xo&&A.magFilter!==Ma&&A.magFilter!==Mr&&A.minFilter!==rn&&A.minFilter!==Xo&&A.minFilter!==Ma&&A.minFilter!==Mr||Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,I[A.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,I[A.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,I[A.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,C[A.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,C[A.minFilter]),A.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,P[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===pn||A.minFilter!==Ma&&A.minFilter!==Mr||A.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function J(T,A){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,A.addEventListener("dispose",S));let k=A.source,b=p.get(k);b===void 0&&(b={},p.set(k,b));let L=(function(Y){let O=[];return O.push(Y.wrapS),O.push(Y.wrapT),O.push(Y.wrapR||0),O.push(Y.magFilter),O.push(Y.minFilter),O.push(Y.anisotropy),O.push(Y.internalFormat),O.push(Y.format),O.push(Y.type),O.push(Y.generateMipmaps),O.push(Y.premultiplyAlpha),O.push(Y.flipY),O.push(Y.unpackAlignment),O.push(Y.colorSpace),O.join()})(A);if(L!==T.__cacheKey){b[L]===void 0&&(b[L]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),b[L].usedTimes++;let Y=b[T.__cacheKey];Y!==void 0&&(b[T.__cacheKey].usedTimes--,Y.usedTimes===0&&N(A)),T.__cacheKey=L,T.__webglTexture=b[L].texture}return W}function V(T,A,W){return Math.floor(Math.floor(T/W)/A)}function w(T,A,W){let k=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(k=i.TEXTURE_3D);let b=J(T,A),L=A.source;e.bindTexture(k,T.__webglTexture,i.TEXTURE0+W);let Y=n.get(L);if(L.version!==Y.__version||b===!0){e.activeTexture(i.TEXTURE0+W);let O=ye.getPrimaries(ye.workingColorSpace),K=A.colorSpace===ni?null:ye.getPrimaries(A.colorSpace),at=A.colorSpace===ni||O===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let tt=d(A.image,!1,r.maxTextureSize);tt=Q(A,tt);let st=s.convert(A.format,A.colorSpace),$=s.convert(A.type),lt,ht=y(A.internalFormat,st,$,A.colorSpace,A.isVideoTexture);B(k,A);let gt=A.mipmaps,Tt=A.isVideoTexture!==!0,vt=Y.__version===void 0||b===!0,ut=L.dataReady,yt=x(A,tt);if(A.isDepthTexture)ht=M(A.format===br,A.type),vt&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,ht,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,ht,tt.width,tt.height,0,st,$,null));else if(A.isDataTexture)if(gt.length>0){Tt&&vt&&e.texStorage2D(i.TEXTURE_2D,yt,ht,gt[0].width,gt[0].height);for(let mt=0,_t=gt.length;mt<_t;mt++)lt=gt[mt],Tt?ut&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,lt.width,lt.height,st,$,lt.data):e.texImage2D(i.TEXTURE_2D,mt,ht,lt.width,lt.height,0,st,$,lt.data);A.generateMipmaps=!1}else Tt?(vt&&e.texStorage2D(i.TEXTURE_2D,yt,ht,tt.width,tt.height),ut&&(function(mt,_t,Ct,Gt){let Et=mt.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,Ct,Gt,_t.data);else{Et.sort((ue,Nt)=>ue.start-Nt.start);let Ht=0;for(let ue=1;ue<Et.length;ue++){let Nt=Et[Ht],Wt=Et[ue],be=Nt.start+Nt.count,et=V(Wt.start,_t.width,4),Ve=V(Nt.start,_t.width,4);Wt.start<=be+1&&et===Ve&&V(Wt.start+Wt.count-1,_t.width,4)===et?Nt.count=Math.max(Nt.count,Wt.start+Wt.count-Nt.start):(++Ht,Et[Ht]=Wt)}Et.length=Ht+1;let zt=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_t.width);for(let ue=0,Nt=Et.length;ue<Nt;ue++){let Wt=Et[ue],be=Math.floor(Wt.start/4),et=Math.ceil(Wt.count/4),Ve=be%_t.width,Wn=Math.floor(be/_t.width),Ae=et;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,Wn),e.texSubImage2D(i.TEXTURE_2D,0,Ve,Wn,Ae,1,Ct,Gt,_t.data)}mt.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,zt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}})(A,tt,st,$)):e.texImage2D(i.TEXTURE_2D,0,ht,tt.width,tt.height,0,st,$,tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Tt&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,ht,gt[0].width,gt[0].height,tt.depth);for(let mt=0,_t=gt.length;mt<_t;mt++)if(lt=gt[mt],A.format!==ei)if(st!==null)if(Tt){if(ut)if(A.layerUpdates.size>0){let Ct=vh(lt.width,lt.height,A.format,A.type);for(let Gt of A.layerUpdates){let Et=lt.data.subarray(Gt*Ct/lt.data.BYTES_PER_ELEMENT,(Gt+1)*Ct/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Gt,lt.width,lt.height,1,st,Et)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,lt.width,lt.height,tt.depth,st,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,ht,lt.width,lt.height,tt.depth,0,lt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,lt.width,lt.height,tt.depth,st,$,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,ht,lt.width,lt.height,tt.depth,0,st,$,lt.data)}else{Tt&&vt&&e.texStorage2D(i.TEXTURE_2D,yt,ht,gt[0].width,gt[0].height);for(let mt=0,_t=gt.length;mt<_t;mt++)lt=gt[mt],A.format!==ei?st!==null?Tt?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,lt.width,lt.height,st,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,ht,lt.width,lt.height,0,lt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?ut&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,lt.width,lt.height,st,$,lt.data):e.texImage2D(i.TEXTURE_2D,mt,ht,lt.width,lt.height,0,st,$,lt.data)}else if(A.isDataArrayTexture)if(Tt){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,ht,tt.width,tt.height,tt.depth),ut)if(A.layerUpdates.size>0){let mt=vh(tt.width,tt.height,A.format,A.type);for(let _t of A.layerUpdates){let Ct=tt.data.subarray(_t*mt/tt.data.BYTES_PER_ELEMENT,(_t+1)*mt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,tt.width,tt.height,1,st,$,Ct)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,st,$,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,tt.width,tt.height,tt.depth,0,st,$,tt.data);else if(A.isData3DTexture)Tt?(vt&&e.texStorage3D(i.TEXTURE_3D,yt,ht,tt.width,tt.height,tt.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,st,$,tt.data)):e.texImage3D(i.TEXTURE_3D,0,ht,tt.width,tt.height,tt.depth,0,st,$,tt.data);else if(A.isFramebufferTexture){if(vt)if(Tt)e.texStorage2D(i.TEXTURE_2D,yt,ht,tt.width,tt.height);else{let mt=tt.width,_t=tt.height;for(let Ct=0;Ct<yt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,ht,mt,_t,0,st,$,null),mt>>=1,_t>>=1}}else if(gt.length>0){if(Tt&&vt){let mt=it(gt[0]);e.texStorage2D(i.TEXTURE_2D,yt,ht,mt.width,mt.height)}for(let mt=0,_t=gt.length;mt<_t;mt++)lt=gt[mt],Tt?ut&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,st,$,lt):e.texImage2D(i.TEXTURE_2D,mt,ht,st,$,lt);A.generateMipmaps=!1}else if(Tt){if(vt){let mt=it(tt);e.texStorage2D(i.TEXTURE_2D,yt,ht,mt.width,mt.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,$,tt)}else e.texImage2D(i.TEXTURE_2D,0,ht,st,$,tt);v(A)&&m(k),Y.__version=L.version,A.onUpdate&&A.onUpdate(A)}T.__version=A.version}function j(T,A,W,k,b,L){let Y=s.convert(W.format,W.colorSpace),O=s.convert(W.type),K=y(W.internalFormat,Y,O,W.colorSpace),at=n.get(A),tt=n.get(W);if(tt.__renderTarget=A,!at.__hasExternalTextures){let st=Math.max(1,A.width>>L),$=Math.max(1,A.height>>L);b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?e.texImage3D(b,L,K,st,$,A.depth,0,Y,O,null):e.texImage2D(b,L,K,st,$,0,Y,O,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),D(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,b,tt.__webglTexture,0,X(A)):(b===i.TEXTURE_2D||b>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,b,tt.__webglTexture,L),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(T,A,W){if(i.bindRenderbuffer(i.RENDERBUFFER,T),A.depthBuffer){let k=A.depthTexture,b=k&&k.isDepthTexture?k.type:null,L=M(A.stencilBuffer,b),Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;D(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X(A),L,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,X(A),L,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,L,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,T)}else{let k=A.textures;for(let b=0;b<k.length;b++){let L=k[b],Y=s.convert(L.format,L.colorSpace),O=s.convert(L.type),K=y(L.internalFormat,Y,O,L.colorSpace);D(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X(A),K,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,X(A),K,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,K,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(T,A,W){let k=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!A.depthTexture||!A.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let b=n.get(A.depthTexture);if(b.__renderTarget=A,b.__webglTexture&&A.depthTexture.image.width===A.width&&A.depthTexture.image.height===A.height||(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k){if(b.__webglInit===void 0&&(b.__webglInit=!0,A.depthTexture.addEventListener("dispose",S)),b.__webglTexture===void 0){b.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture),B(i.TEXTURE_CUBE_MAP,A.depthTexture);let at=s.convert(A.depthTexture.format),tt=s.convert(A.depthTexture.type),st;A.depthTexture.format===nr?st=i.DEPTH_COMPONENT24:A.depthTexture.format===br&&(st=i.DEPTH24_STENCIL8);for(let $=0;$<6;$++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,st,A.width,A.height,0,at,tt,null)}}else z(A.depthTexture,0);let L=b.__webglTexture,Y=X(A),O=k?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,K=A.depthTexture.format===br?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===nr)D(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,O,L,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,K,O,L,0);else{if(A.depthTexture.format!==br)throw new Error("Unknown depthTexture format");D(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,O,L,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,K,O,L,0)}}function H(T){let A=n.get(T),W=T.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==T.depthTexture){let k=T.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),k){let b=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,k.removeEventListener("dispose",b)};k.addEventListener("dispose",b),A.__depthDisposeCallback=b}A.__boundDepthTexture=k}if(T.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let k=0;k<6;k++)nt(A.__webglFramebuffer[k],T,k);else{let k=T.texture.mipmaps;k&&k.length>0?nt(A.__webglFramebuffer[0],T,0):nt(A.__webglFramebuffer,T,0)}else if(W){A.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[k]),A.__webglDepthbuffer[k]===void 0)A.__webglDepthbuffer[k]=i.createRenderbuffer(),ot(A.__webglDepthbuffer[k],T,!1);else{let b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=A.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,L)}}else{let k=T.texture.mipmaps;if(k&&k.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ot(A.__webglDepthbuffer,T,!1);else{let b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,L)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}let Z=[],q=[];function X(T){return Math.min(r.maxSamples,T.samples)}function D(T){let A=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Q(T,A){let W=T.colorSpace,k=T.format,b=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==mr&&W!==ni&&(ye.getTransfer(W)===Ee?k===ei&&b===Nn||Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",W)),A}function it(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=E;return T>=r.maxTextures&&Zt("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),E+=1,T},this.resetTextureUnits=function(){E=0},this.setTexture2D=z,this.setTexture2DArray=function(T,A){let W=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version?w(W,T,A):(T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null),e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+A))},this.setTexture3D=function(T,A){let W=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version?w(W,T,A):e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+A)},this.setTextureCube=function(T,A){let W=n.get(T);T.isCubeDepthTexture!==!0&&T.version>0&&W.__version!==T.version?(function(k,b,L){if(b.image.length!==6)return;let Y=J(k,b),O=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+L);let K=n.get(O);if(O.version!==K.__version||Y===!0){e.activeTexture(i.TEXTURE0+L);let at=ye.getPrimaries(ye.workingColorSpace),tt=b.colorSpace===ni?null:ye.getPrimaries(b.colorSpace),st=b.colorSpace===ni||at===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let $=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,ht=[];for(let Et=0;Et<6;Et++)ht[Et]=$||lt?lt?b.image[Et].image:b.image[Et]:d(b.image[Et],!0,r.maxCubemapSize),ht[Et]=Q(b,ht[Et]);let gt=ht[0],Tt=s.convert(b.format,b.colorSpace),vt=s.convert(b.type),ut=y(b.internalFormat,Tt,vt,b.colorSpace),yt=b.isVideoTexture!==!0,mt=K.__version===void 0||Y===!0,_t=O.dataReady,Ct,Gt=x(b,gt);if(B(i.TEXTURE_CUBE_MAP,b),$){yt&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ut,gt.width,gt.height);for(let Et=0;Et<6;Et++){Ct=ht[Et].mipmaps;for(let Ht=0;Ht<Ct.length;Ht++){let zt=Ct[Ht];b.format!==ei?Tt!==null?yt?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ht,0,0,zt.width,zt.height,Tt,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ht,ut,zt.width,zt.height,0,zt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ht,0,0,zt.width,zt.height,Tt,vt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ht,ut,zt.width,zt.height,0,Tt,vt,zt.data)}}}else{if(Ct=b.mipmaps,yt&&mt){Ct.length>0&&Gt++;let Et=it(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ut,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(lt){yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ht[Et].width,ht[Et].height,Tt,vt,ht[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ut,ht[Et].width,ht[Et].height,0,Tt,vt,ht[Et].data);for(let Ht=0;Ht<Ct.length;Ht++){let zt=Ct[Ht].image[Et].image;yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ht+1,0,0,zt.width,zt.height,Tt,vt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ht+1,ut,zt.width,zt.height,0,Tt,vt,zt.data)}}else{yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Tt,vt,ht[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ut,Tt,vt,ht[Et]);for(let Ht=0;Ht<Ct.length;Ht++){let zt=Ct[Ht];yt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ht+1,0,0,Tt,vt,zt.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ht+1,ut,Tt,vt,zt.image[Et])}}}v(b)&&m(i.TEXTURE_CUBE_MAP),K.__version=O.version,b.onUpdate&&b.onUpdate(b)}k.__version=b.version})(W,T,A):e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+A)},this.rebindTextures=function(T,A,W){let k=n.get(T);A!==void 0&&j(k.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&H(T)},this.setupRenderTarget=function(T){let A=T.texture,W=n.get(T),k=n.get(A);T.addEventListener("dispose",R);let b=T.textures,L=T.isWebGLCubeRenderTarget===!0,Y=b.length>1;if(Y||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=A.version,a.memory.textures++),L){W.__webglFramebuffer=[];for(let O=0;O<6;O++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[O]=[];for(let K=0;K<A.mipmaps.length;K++)W.__webglFramebuffer[O][K]=i.createFramebuffer()}else W.__webglFramebuffer[O]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let O=0;O<A.mipmaps.length;O++)W.__webglFramebuffer[O]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Y)for(let O=0,K=b.length;O<K;O++){let at=n.get(b[O]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&D(T)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let O=0;O<b.length;O++){let K=b[O];W.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[O]);let at=s.convert(K.format,K.colorSpace),tt=s.convert(K.type),st=y(K.internalFormat,at,tt,K.colorSpace,T.isXRRenderTarget===!0),$=X(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,st,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,W.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(W.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(L){e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),B(i.TEXTURE_CUBE_MAP,A);for(let O=0;O<6;O++)if(A.mipmaps&&A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)j(W.__webglFramebuffer[O][K],T,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,K);else j(W.__webglFramebuffer[O],T,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);v(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Y){for(let O=0,K=b.length;O<K;O++){let at=b[O],tt=n.get(at),st=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(st=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,tt.__webglTexture),B(st,at),j(W.__webglFramebuffer,T,at,i.COLOR_ATTACHMENT0+O,st,0),v(at)&&m(st)}e.unbindTexture()}else{let O=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(O=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,k.__webglTexture),B(O,A),A.mipmaps&&A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)j(W.__webglFramebuffer[K],T,A,i.COLOR_ATTACHMENT0,O,K);else j(W.__webglFramebuffer,T,A,i.COLOR_ATTACHMENT0,O,0);v(A)&&m(O),e.unbindTexture()}T.depthBuffer&&H(T)},this.updateRenderTargetMipmap=function(T){let A=T.textures;for(let W=0,k=A.length;W<k;W++){let b=A[W];if(v(b)){let L=_(T),Y=n.get(b).__webglTexture;e.bindTexture(L,Y),m(L),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(D(T)===!1){let A=T.textures,W=T.width,k=T.height,b=i.COLOR_BUFFER_BIT,L=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(T),O=A.length>1;if(O)for(let at=0;at<A.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer);let K=T.texture.mipmaps;K&&K.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let at=0;at<A.length;at++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(b|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(b|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[at]);let tt=n.get(A[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,W,k,0,0,W,k,b,i.NEAREST),l===!0&&(Z.length=0,q.length=0,Z.push(i.COLOR_ATTACHMENT0+at),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Z.push(L),q.push(L),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let at=0;at<A.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Y.__webglColorRenderbuffer[at]);let tt=n.get(A[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let A=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}},this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=j,this.useMultisampledRTT=D,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function jf(i,t){return{convert:function(e,n=ni){let r,s=ye.getTransfer(n);if(e===Nn)return i.UNSIGNED_BYTE;if(e===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(e===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(e===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(e===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(e===Cc)return i.BYTE;if(e===Pc)return i.SHORT;if(e===gs)return i.UNSIGNED_SHORT;if(e===jo)return i.INT;if(e===Ni)return i.UNSIGNED_INT;if(e===Gn)return i.FLOAT;if(e===gi)return i.HALF_FLOAT;if(e===$u)return i.ALPHA;if(e===Qu)return i.RGB;if(e===ei)return i.RGBA;if(e===nr)return i.DEPTH_COMPONENT;if(e===br)return i.DEPTH_STENCIL;if(e===Zo)return i.RED;if(e===Jo)return i.RED_INTEGER;if(e===vs)return i.RG;if(e===Dc)return i.RG_INTEGER;if(e===Nc)return i.RGBA_INTEGER;if(e===Ko||e===$o||e===Qo||e===tl)if(s===Ee){if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(e===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=t.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(e===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===Uc||e===Fc||e===Oc||e===Bc){if(r=t.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(e===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===zc||e===kc||e===Gc||e===Hc||e===Vc||e===Wc||e===Xc){if(r=t.get("WEBGL_compressed_texture_etc"),r===null)return null;if(e===zc||e===kc)return s===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(e===Gc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(e===Hc)return r.COMPRESSED_R11_EAC;if(e===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(e===Wc)return r.COMPRESSED_RG11_EAC;if(e===Xc)return r.COMPRESSED_SIGNED_RG11_EAC}if(e===jc||e===qc||e===Yc||e===Zc||e===Jc||e===Kc||e===$c||e===Qc||e===th||e===eh||e===nh||e===ih||e===rh||e===sh){if(r=t.get("WEBGL_compressed_texture_astc"),r===null)return null;if(e===jc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===qc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Yc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Zc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Jc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Kc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===$c)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Qc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===th)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===eh)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===nh)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===ih)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===rh)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===sh)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===ah||e===oh||e===lh){if(r=t.get("EXT_texture_compression_bptc"),r===null)return null;if(e===ah)return s===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===ch||e===hh||e===uh||e===dh){if(r=t.get("EXT_texture_compression_rgtc"),r===null)return null;if(e===ch)return r.COMPRESSED_RED_RGTC1_EXT;if(e===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===_s?i.UNSIGNED_INT_24_8:i[e]!==void 0?i[e]:null}}}var Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new na(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends di{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null,d=typeof XRWebGLBinding<"u",v=new Lh,m={},_=e.getContextAttributes(),y=null,M=null,x=[],S=[],R=new bt,N=null,E=new on;E.viewport=new Ie;let z=new on;z.viewport=new Ie;let I=[E,z],C=new ko,P=null,B=null;function J(q){let X=S.indexOf(q.inputSource);if(X===-1)return;let D=x[X];D!==void 0&&(D.update(q.inputSource,q.frame,c||a),D.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",w);for(let q=0;q<x.length;q++){let X=S[q];X!==null&&(S[q]=null,x[q].disconnect(X))}P=null,B=null,v.reset();for(let q in m)delete m[q];t.setRenderTarget(y),f=null,p=null,u=null,r=null,M=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}function w(q){for(let X=0;X<q.removed.length;X++){let D=q.removed[X],Q=S.indexOf(D);Q>=0&&(S[Q]=null,x[Q].disconnect(D))}for(let X=0;X<q.added.length;X++){let D=q.added[X],Q=S.indexOf(D);if(Q===-1){for(let T=0;T<x.length;T++){if(T>=S.length){S.push(D),Q=T;break}if(S[T]===null){S[T]=D,Q=T;break}}if(Q===-1)break}let it=x[Q];it&&it.connect(D)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let X=x[q];return X===void 0&&(X=new is,x[q]=X),X.getTargetRaySpace()},this.getControllerGrip=function(q){let X=x[q];return X===void 0&&(X=new is,x[q]=X),X.getGripSpace()},this.getHand=function(q){let X=x[q];return X===void 0&&(X=new is,x[q]=X),X.getHandSpace()},this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&d&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",V),r.addEventListener("inputsourceschange",w),_.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(R),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,D=null,Q=null;_.depth&&(Q=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=_.stencil?br:nr,D=_.stencil?_s:Ni);let it={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(it),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Cn(p.textureWidth,p.textureHeight,{format:ei,type:Nn,depthTexture:new Yi(p.textureWidth,p.textureHeight,D,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let X={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,X),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Cn(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Z.setContext(r),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let j=new F,ot=new F;function nt(q,X){X===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(X.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let X=q.near,D=q.far;v.texture!==null&&(v.depthNear>0&&(X=v.depthNear),v.depthFar>0&&(D=v.depthFar)),C.near=z.near=E.near=X,C.far=z.far=E.far=D,P===C.near&&B===C.far||(r.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,B=C.far),C.layers.mask=6|q.layers.mask,E.layers.mask=-5&C.layers.mask,z.layers.mask=-3&C.layers.mask;let Q=q.parent,it=C.cameras;nt(C,Q);for(let T=0;T<it.length;T++)nt(it[T],Q);it.length===2?(function(T,A,W){j.setFromMatrixPosition(A.matrixWorld),ot.setFromMatrixPosition(W.matrixWorld);let k=j.distanceTo(ot),b=A.projectionMatrix.elements,L=W.projectionMatrix.elements,Y=b[14]/(b[10]-1),O=b[14]/(b[10]+1),K=(b[9]+1)/b[5],at=(b[9]-1)/b[5],tt=(b[8]-1)/b[0],st=(L[8]+1)/L[0],$=Y*tt,lt=Y*st,ht=k/(-tt+st),gt=ht*-tt;if(A.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(gt),T.translateZ(ht),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),b[10]===-1)T.projectionMatrix.copy(A.projectionMatrix),T.projectionMatrixInverse.copy(A.projectionMatrixInverse);else{let Tt=Y+ht,vt=O+ht,ut=$-gt,yt=lt+(k-gt),mt=K*O/vt*Tt,_t=at*O/vt*Tt;T.projectionMatrix.makePerspective(ut,yt,mt,_t,Tt,vt),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}})(C,E,z):C.projectionMatrix.copy(E.projectionMatrix),(function(T,A,W){W===null?T.matrix.copy(A.matrixWorld):(T.matrix.copy(W.matrixWorld),T.matrix.invert(),T.matrix.multiply(A.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(A.projectionMatrix),T.projectionMatrixInverse.copy(A.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*ts*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(q,C,Q)},this.getCamera=function(){return C},this.getFoveation=function(){if(p!==null||f!==null)return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(C)},this.getCameraTexture=function(q){return m[q]};let H=null,Z=new kd;Z.setAnimationLoop(function(q,X){if(h=X.getViewerPose(c||a),g=X,h!==null){let D=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Q=!1;D.length!==C.cameras.length&&(C.cameras.length=0,Q=!0);for(let T=0;T<D.length;T++){let A=D[T],W=null;if(f!==null)W=f.getViewport(A);else{let b=u.getViewSubImage(p,A);W=b.viewport,T===0&&(t.setRenderTargetTextures(M,b.colorTexture,b.depthStencilTexture),t.setRenderTarget(M))}let k=I[T];k===void 0&&(k=new on,k.layers.enable(T),k.viewport=new Ie,I[T]=k),k.matrix.fromArray(A.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(A.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(W.x,W.y,W.width,W.height),T===0&&(C.matrix.copy(k.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Q===!0&&C.cameras.push(k)}let it=r.enabledFeatures;if(it&&it.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&d){u=n.getBinding();let T=u.getDepthInformation(D[0]);T&&T.isValid&&T.texture&&v.init(T,r.renderState)}if(it&&it.includes("camera-access")&&d){t.state.unbindTexture(),u=n.getBinding();for(let T=0;T<D.length;T++){let A=D[T].camera;if(A){let W=m[A];W||(W=new na,m[A]=W);let k=u.getCameraImage(A);W.sourceTexture=k}}}}for(let D=0;D<x.length;D++){let Q=S[D],it=x[D];Q!==null&&it!==void 0&&it.update(Q,X,c||a)}H&&H(q,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}),this.setAnimationLoop=function(q){H=q},this.dispose=function(){}}},Ar=new Mn,qf=new ae;function Yf(i,t){function e(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,e(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,e(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,e(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===fn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,e(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===fn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,e(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,e(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,Ar.copy(l),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),r.envMapRotation.value.setFromMatrix4(qf.makeRotationFromEuler(Ar)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,gh(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial?n(r,s):s.isMeshLambertMaterial?(n(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===fn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*p,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Zf(i,t,e,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,p,f,g){let d=u.value,v=p+"_"+f;if(g[v]===void 0)return g[v]=typeof d=="number"||typeof d=="boolean"?d:d.clone(),!0;{let m=g[v];if(typeof d=="number"||typeof d=="boolean"){if(m!==d)return g[v]=d,!0}else if(m.equals(d)===!1)return m.copy(d),!0}return!1}function c(u){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=48,p.storage=48):u.isMatrix4?(p.boundary=64,p.storage=64):u.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Zt("WebGLRenderer: Unsupported uniform value type.",u),p}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=a.indexOf(p.__bindingPointIndex);a.splice(f,1),i.deleteBuffer(r[p.id]),delete r[p.id],delete s[p.id]}return{bind:function(u,p){let f=p.program;n.uniformBlockBinding(u,f)},update:function(u,p){let f=r[u.id];f===void 0&&((function(v){let m=v.uniforms,_=0,y=16;for(let x=0,S=m.length;x<S;x++){let R=Array.isArray(m[x])?m[x]:[m[x]];for(let N=0,E=R.length;N<E;N++){let z=R[N],I=Array.isArray(z.value)?z.value:[z.value];for(let C=0,P=I.length;C<P;C++){let B=c(I[C]),J=_%y,V=J%B.boundary,w=J+V;_+=V,w!==0&&y-w<B.storage&&(_+=y-w),z.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=B.storage}}}let M=_%y;M>0&&(_+=y-M),v.__size=_,v.__cache={}})(u),f=(function(v){let m=(function(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return Yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=m;let _=i.createBuffer(),y=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,m,_),_})(u),r[u.id]=f,u.addEventListener("dispose",h));let g=p.program;n.updateUBOMapping(u,g);let d=t.render.frame;s[u.id]!==d&&((function(v){let m=r[v.id],_=v.uniforms,y=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let M=0,x=_.length;M<x;M++){let S=Array.isArray(_[M])?_[M]:[_[M]];for(let R=0,N=S.length;R<N;R++){let E=S[R];if(l(E,M,R,y)===!0){let z=E.__offset,I=Array.isArray(E.value)?E.value:[E.value],C=0;for(let P=0;P<I.length;P++){let B=I[P],J=c(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,z+C,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,C),C+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=d)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var Jf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null,ol=class{constructor(t={}){let{canvas:e=ld(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=Nn}=t,g;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let d=f,v=new Set([Nc,Dc,Jo]),m=new Set([Nn,Ni,gs,_s,qo,Yo]),_=new Uint32Array(4),y=new Int32Array(4),M=null,x=null,S=[],R=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,z=!1;this._outputColorSpace=Oe;let I=0,C=0,P=null,B=-1,J=null,V=new Ie,w=new Ie,j=null,ot=new Jt(0),nt=0,H=e.width,Z=e.height,q=1,X=null,D=null,Q=new Ie(0,0,H,Z),it=new Ie(0,0,H,Z),T=!1,A=new qi,W=!1,k=!1,b=new ae,L=new F,Y=new Ie,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function at(){return P===null?q:1}let tt,st,$,lt,ht,gt,Tt,vt,ut,yt,mt,_t,Ct,Gt,Et,Ht,zt,Re,ve,ue,Nt,Wt,be,et=n;function Ve(G,dt){return e.getContext(G,dt)}try{let G={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",Xn,!1),e.addEventListener("webglcontextrestored",ar,!1),e.addEventListener("webglcontextcreationerror",Tn,!1),et===null){let dt="webgl2";if(et=Ve(dt,G),et===null)throw Ve(dt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(G){throw Yt("WebGLRenderer: "+G.message),G}function Wn(){tt=new b0(et),tt.init(),Nt=new jf(et,tt),st=new v0(et,tt,t,Nt),$=new Wf(et,tt),st.reversedDepthBuffer&&p&&$.buffers.depth.setReversed(!0),lt=new E0(et),ht=new Df,gt=new Xf(et,tt,$,ht,st,Nt,lt),Tt=new M0(E),vt=new p0(et),Wt=new g0(et,vt),ut=new S0(et,vt,lt,Wt),yt=new A0(et,ut,vt,Wt,lt),Re=new w0(et,st,gt),Et=new y0(ht),mt=new Lf(E,Tt,tt,st,Wt,Et),_t=new Yf(E,ht),Ct=new Uf,Gt=new kf(tt),zt=new m0(E,Tt,$,yt,g,l),Ht=new Vf(E,yt,st),be=new Zf(et,lt,st,$),ve=new _0(et,tt,lt),ue=new T0(et,tt,lt),lt.programs=mt.programs,E.capabilities=st,E.extensions=tt,E.properties=ht,E.renderLists=Ct,E.shadowMap=Ht,E.state=$,E.info=lt}Wn(),d!==Nn&&(N=new C0(d,e.width,e.height,r,s));let Ae=new Dh(E,et);function Xn(G){G.preventDefault(),fh("WebGLRenderer: Context Lost."),z=!0}function ar(){fh("WebGLRenderer: Context Restored."),z=!1;let G=lt.autoReset,dt=Ht.enabled,U=Ht.autoUpdate,rt=Ht.needsUpdate,ct=Ht.type;Wn(),lt.autoReset=G,Ht.enabled=dt,Ht.autoUpdate=U,Ht.needsUpdate=rt,Ht.type=ct}function Tn(G){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",G.statusMessage)}function Mi(G){let dt=G.target;dt.removeEventListener("dispose",Mi),(function(U){(function(rt){let ct=ht.get(rt).programs;ct!==void 0&&(ct.forEach(function(xt){mt.releaseProgram(xt)}),rt.isShaderMaterial&&mt.releaseShaderCache(rt))})(U),ht.remove(U)})(dt)}function or(G,dt,U){G.transparent===!0&&G.side===se&&G.forceSinglePass===!1?(G.side=fn,G.needsUpdate=!0,Dr(G,dt,U),G.side=ps,G.needsUpdate=!0,Dr(G,dt,U),G.side=se):Dr(G,dt,U)}this.xr=Ae,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let G=tt.get("WEBGL_lose_context");G&&G.loseContext()},this.forceContextRestore=function(){let G=tt.get("WEBGL_lose_context");G&&G.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(G){G!==void 0&&(q=G,this.setSize(H,Z,!1))},this.getSize=function(G){return G.set(H,Z)},this.setSize=function(G,dt,U=!0){Ae.isPresenting?Zt("WebGLRenderer: Can't change size while VR device is presenting."):(H=G,Z=dt,e.width=Math.floor(G*q),e.height=Math.floor(dt*q),U===!0&&(e.style.width=G+"px",e.style.height=dt+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,G,dt))},this.getDrawingBufferSize=function(G){return G.set(H*q,Z*q).floor()},this.setDrawingBufferSize=function(G,dt,U){H=G,Z=dt,q=U,e.width=Math.floor(G*U),e.height=Math.floor(dt*U),this.setViewport(0,0,G,dt)},this.setEffects=function(G){if(d!==Nn){if(G){for(let dt=0;dt<G.length;dt++)if(G[dt].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(G||[])}else console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(G){return G.copy(V)},this.getViewport=function(G){return G.copy(Q)},this.setViewport=function(G,dt,U,rt){G.isVector4?Q.set(G.x,G.y,G.z,G.w):Q.set(G,dt,U,rt),$.viewport(V.copy(Q).multiplyScalar(q).round())},this.getScissor=function(G){return G.copy(it)},this.setScissor=function(G,dt,U,rt){G.isVector4?it.set(G.x,G.y,G.z,G.w):it.set(G,dt,U,rt),$.scissor(w.copy(it).multiplyScalar(q).round())},this.getScissorTest=function(){return T},this.setScissorTest=function(G){$.setScissorTest(T=G)},this.setOpaqueSort=function(G){X=G},this.setTransparentSort=function(G){D=G},this.getClearColor=function(G){return G.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(G=!0,dt=!0,U=!0){let rt=0;if(G){let ct=!1;if(P!==null){let xt=P.texture.format;ct=v.has(xt)}if(ct){let xt=P.texture.type,wt=m.has(xt),pt=zt.getClearColor(),At=zt.getClearAlpha(),Bt=pt.r,Vt=pt.g,kt=pt.b;wt?(_[0]=Bt,_[1]=Vt,_[2]=kt,_[3]=At,et.clearBufferuiv(et.COLOR,0,_)):(y[0]=Bt,y[1]=Vt,y[2]=kt,y[3]=At,et.clearBufferiv(et.COLOR,0,y))}else rt|=et.COLOR_BUFFER_BIT}dt&&(rt|=et.DEPTH_BUFFER_BIT),U&&(rt|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&et.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Xn,!1),e.removeEventListener("webglcontextrestored",ar,!1),e.removeEventListener("webglcontextcreationerror",Tn,!1),zt.dispose(),Ct.dispose(),Gt.dispose(),ht.dispose(),Tt.dispose(),yt.dispose(),Wt.dispose(),be.dispose(),mt.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Ir),Ae.removeEventListener("sessionend",jn),Ke.stop()},this.renderBufferDirect=function(G,dt,U,rt,ct,xt){dt===null&&(dt=O);let wt=ct.isMesh&&ct.matrixWorld.determinant()<0,pt=(function(ge,Ue,an,$t,te){Ue.isScene!==!0&&(Ue=O),gt.resetTextureUnits();let qn=Ue.fog,xl=$t.isMeshStandardMaterial||$t.isMeshLambertMaterial||$t.isMeshPhongMaterial?Ue.environment:null,Ca=P===null?E.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:mr,Ns=$t.isMeshStandardMaterial||$t.isMeshLambertMaterial&&!$t.envMap||$t.isMeshPhongMaterial&&!$t.envMap,si=Tt.get($t.envMap||xl,Ns),Ur=$t.vertexColors===!0&&!!an.attributes.color&&an.attributes.color.itemSize===4,bi=!!an.attributes.tangent&&(!!$t.normalMap||$t.anisotropy>0),Ml=!!an.morphAttributes.position,Fr=!!an.morphAttributes.normal,Rp=!!an.morphAttributes.color,jh=ti;$t.toneMapped&&(P!==null&&P.isXRRenderTarget!==!0||(jh=E.toneMapping));let qh=an.morphAttributes.position||an.morphAttributes.normal||an.morphAttributes.color,Cp=qh!==void 0?qh.length:0,fe=ht.get($t),lr=x.state.lights;if(W===!0&&(k===!0||ge!==J)){let Fn=ge===J&&$t.id===B;Et.setState($t,ge,Fn)}let Yn=!1;$t.version===fe.__version?fe.needsLights&&fe.lightsStateVersion!==lr.state.version||fe.outputColorSpace!==Ca||te.isBatchedMesh&&fe.batching===!1?Yn=!0:te.isBatchedMesh||fe.batching!==!0?te.isBatchedMesh&&fe.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&fe.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&fe.instancing===!1?Yn=!0:te.isInstancedMesh||fe.instancing!==!0?te.isSkinnedMesh&&fe.skinning===!1?Yn=!0:te.isSkinnedMesh||fe.skinning!==!0?te.isInstancedMesh&&fe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&fe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&fe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&fe.instancingMorph===!1&&te.morphTexture!==null||fe.envMap!==si||$t.fog===!0&&fe.fog!==qn?Yn=!0:fe.numClippingPlanes===void 0||fe.numClippingPlanes===Et.numPlanes&&fe.numIntersection===Et.numIntersection?(fe.vertexAlphas!==Ur||fe.vertexTangents!==bi||fe.morphTargets!==Ml||fe.morphNormals!==Fr||fe.morphColors!==Rp||fe.toneMapping!==jh||fe.morphTargetsCount!==Cp)&&(Yn=!0):Yn=!0:Yn=!0:Yn=!0:Yn=!0:(Yn=!0,fe.__version=$t.version);let cr=fe.currentProgram;Yn===!0&&(cr=Dr($t,Ue,te));let Yh=!1,Us=!1,bl=!1,Fe=cr.getUniforms(),Oi=fe.uniforms;if($.useProgram(cr.program)&&(Yh=!0,Us=!0,bl=!0),$t.id!==B&&(B=$t.id,Us=!0),Yh||J!==ge){$.buffers.depth.getReversed()&&ge.reversedDepth!==!0&&(ge._reversedDepth=!0,ge.updateProjectionMatrix()),Fe.setValue(et,"projectionMatrix",ge.projectionMatrix),Fe.setValue(et,"viewMatrix",ge.matrixWorldInverse);let Fn=Fe.map.cameraPosition;Fn!==void 0&&Fn.setValue(et,L.setFromMatrixPosition(ge.matrixWorld)),st.logarithmicDepthBuffer&&Fe.setValue(et,"logDepthBufFC",2/(Math.log(ge.far+1)/Math.LN2)),($t.isMeshPhongMaterial||$t.isMeshToonMaterial||$t.isMeshLambertMaterial||$t.isMeshBasicMaterial||$t.isMeshStandardMaterial||$t.isShaderMaterial)&&Fe.setValue(et,"isOrthographic",ge.isOrthographicCamera===!0),J!==ge&&(J=ge,Us=!0,bl=!0)}if(fe.needsLights&&(lr.state.directionalShadowMap.length>0&&Fe.setValue(et,"directionalShadowMap",lr.state.directionalShadowMap,gt),lr.state.spotShadowMap.length>0&&Fe.setValue(et,"spotShadowMap",lr.state.spotShadowMap,gt),lr.state.pointShadowMap.length>0&&Fe.setValue(et,"pointShadowMap",lr.state.pointShadowMap,gt)),te.isSkinnedMesh){Fe.setOptional(et,te,"bindMatrix"),Fe.setOptional(et,te,"bindMatrixInverse");let Fn=te.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),Fe.setValue(et,"boneTexture",Fn.boneTexture,gt))}te.isBatchedMesh&&(Fe.setOptional(et,te,"batchingTexture"),Fe.setValue(et,"batchingTexture",te._matricesTexture,gt),Fe.setOptional(et,te,"batchingIdTexture"),Fe.setValue(et,"batchingIdTexture",te._indirectTexture,gt),Fe.setOptional(et,te,"batchingColorTexture"),te._colorsTexture!==null&&Fe.setValue(et,"batchingColorTexture",te._colorsTexture,gt));let Sl=an.morphAttributes;Sl.position===void 0&&Sl.normal===void 0&&Sl.color===void 0||Re.update(te,an,cr),(Us||fe.receiveShadow!==te.receiveShadow)&&(fe.receiveShadow=te.receiveShadow,Fe.setValue(et,"receiveShadow",te.receiveShadow)),($t.isMeshStandardMaterial||$t.isMeshLambertMaterial||$t.isMeshPhongMaterial)&&$t.envMap===null&&Ue.environment!==null&&(Oi.envMapIntensity.value=Ue.environmentIntensity),Oi.dfgLUT!==void 0&&(Oi.dfgLUT.value=(_i===null&&(_i=new Qs(Jf,16,16,vs,gi),_i.name="DFG_LUT",_i.minFilter=rn,_i.magFilter=rn,_i.wrapS=ui,_i.wrapT=ui,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i)),Us&&(Fe.setValue(et,"toneMappingExposure",E.toneMappingExposure),fe.needsLights&&(Zn=bl,(ai=Oi).ambientLightColor.needsUpdate=Zn,ai.lightProbe.needsUpdate=Zn,ai.directionalLights.needsUpdate=Zn,ai.directionalLightShadows.needsUpdate=Zn,ai.pointLights.needsUpdate=Zn,ai.pointLightShadows.needsUpdate=Zn,ai.spotLights.needsUpdate=Zn,ai.spotLightShadows.needsUpdate=Zn,ai.rectAreaLights.needsUpdate=Zn,ai.hemisphereLights.needsUpdate=Zn),qn&&$t.fog===!0&&_t.refreshFogUniforms(Oi,qn),_t.refreshMaterialUniforms(Oi,$t,q,Z,x.state.transmissionRenderTarget[ge.id]),xs.upload(et,Ds(fe),Oi,gt));var ai,Zn;if($t.isShaderMaterial&&$t.uniformsNeedUpdate===!0&&(xs.upload(et,Ds(fe),Oi,gt),$t.uniformsNeedUpdate=!1),$t.isSpriteMaterial&&Fe.setValue(et,"center",te.center),Fe.setValue(et,"modelViewMatrix",te.modelViewMatrix),Fe.setValue(et,"normalMatrix",te.normalMatrix),Fe.setValue(et,"modelMatrix",te.matrixWorld),$t.isShaderMaterial||$t.isRawShaderMaterial){let Fn=$t.uniformsGroups;for(let Tl=0,Pp=Fn.length;Tl<Pp;Tl++){let Zh=Fn[Tl];be.update(Zh,cr),be.bind(Zh,cr)}}return cr})(G,dt,U,rt,ct);$.setMaterial(rt,wt);let At=U.index,Bt=1;if(rt.wireframe===!0){if(At=ut.getWireframeAttribute(U),At===void 0)return;Bt=2}let Vt=U.drawRange,kt=U.attributes.position,Dt=Vt.start*Bt,Qt=(Vt.start+Vt.count)*Bt;xt!==null&&(Dt=Math.max(Dt,xt.start*Bt),Qt=Math.min(Qt,(xt.start+xt.count)*Bt)),At!==null?(Dt=Math.max(Dt,0),Qt=Math.min(Qt,At.count)):kt!=null&&(Dt=Math.max(Dt,0),Qt=Math.min(Qt,kt.count));let Te=Qt-Dt;if(Te<0||Te===1/0)return;let Xe;Wt.setup(ct,rt,pt,U,At);let Ne=ve;if(At!==null&&(Xe=vt.get(At),Ne=ue,Ne.setIndex(Xe)),ct.isMesh)rt.wireframe===!0?($.setLineWidth(rt.wireframeLinewidth*at()),Ne.setMode(et.LINES)):Ne.setMode(et.TRIANGLES);else if(ct.isLine){let ge=rt.linewidth;ge===void 0&&(ge=1),$.setLineWidth(ge*at()),ct.isLineSegments?Ne.setMode(et.LINES):ct.isLineLoop?Ne.setMode(et.LINE_LOOP):Ne.setMode(et.LINE_STRIP)}else ct.isPoints?Ne.setMode(et.POINTS):ct.isSprite&&Ne.setMode(et.TRIANGLES);if(ct.isBatchedMesh)if(ct._multiDrawInstances!==null)Zs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ne.renderMultiDrawInstances(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount,ct._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let ge=ct._multiDrawStarts,Ue=ct._multiDrawCounts,an=ct._multiDrawCount,$t=At?vt.get(At).bytesPerElement:1,te=ht.get(rt).currentProgram.getUniforms();for(let qn=0;qn<an;qn++)te.setValue(et,"_gl_DrawID",qn),Ne.render(ge[qn]/$t,Ue[qn])}else if(ct.isInstancedMesh)Ne.renderInstances(Dt,Te,ct.count);else if(U.isInstancedBufferGeometry){let ge=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,Ue=Math.min(U.instanceCount,ge);Ne.renderInstances(Dt,Te,Ue)}else Ne.render(Dt,Te)},this.compile=function(G,dt,U=null){U===null&&(U=G),x=Gt.get(U),x.init(dt),R.push(x),U.traverseVisible(function(ct){ct.isLight&&ct.layers.test(dt.layers)&&(x.pushLight(ct),ct.castShadow&&x.pushShadow(ct))}),G!==U&&G.traverseVisible(function(ct){ct.isLight&&ct.layers.test(dt.layers)&&(x.pushLight(ct),ct.castShadow&&x.pushShadow(ct))}),x.setupLights();let rt=new Set;return G.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let xt=ct.material;if(xt)if(Array.isArray(xt))for(let wt=0;wt<xt.length;wt++){let pt=xt[wt];or(pt,U,ct),rt.add(pt)}else or(xt,U,ct),rt.add(xt)}),x=R.pop(),rt},this.compileAsync=function(G,dt,U=null){let rt=this.compile(G,dt,U);return new Promise(ct=>{function xt(){rt.forEach(function(wt){ht.get(wt).currentProgram.isReady()&&rt.delete(wt)}),rt.size!==0?setTimeout(xt,10):ct(G)}tt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let En=null;function Ir(){Ke.stop()}function jn(){Ke.start()}let Ke=new kd;function Un(G,dt,U,rt){if(G.visible===!1)return;if(G.layers.test(dt.layers)){if(G.isGroup)U=G.renderOrder;else if(G.isLOD)G.autoUpdate===!0&&G.update(dt);else if(G.isLight)x.pushLight(G),G.castShadow&&x.pushShadow(G);else if(G.isSprite){if(!G.frustumCulled||A.intersectsSprite(G)){rt&&Y.setFromMatrixPosition(G.matrixWorld).applyMatrix4(b);let xt=yt.update(G),wt=G.material;wt.visible&&M.push(G,xt,wt,U,Y.z,null)}}else if((G.isMesh||G.isLine||G.isPoints)&&(!G.frustumCulled||A.intersectsObject(G))){let xt=yt.update(G),wt=G.material;if(rt&&(G.boundingSphere!==void 0?(G.boundingSphere===null&&G.computeBoundingSphere(),Y.copy(G.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Y.copy(xt.boundingSphere.center)),Y.applyMatrix4(G.matrixWorld).applyMatrix4(b)),Array.isArray(wt)){let pt=xt.groups;for(let At=0,Bt=pt.length;At<Bt;At++){let Vt=pt[At],kt=wt[Vt.materialIndex];kt&&kt.visible&&M.push(G,xt,kt,U,Y.z,Vt)}}else wt.visible&&M.push(G,xt,wt,U,Y.z,null)}}let ct=G.children;for(let xt=0,wt=ct.length;xt<wt;xt++)Un(ct[xt],dt,U,rt)}function Ra(G,dt,U,rt){let{opaque:ct,transmissive:xt,transparent:wt}=G;x.setupLightsView(U),W===!0&&Et.setGlobalState(E.clippingPlanes,U),rt&&$.viewport(V.copy(rt)),ct.length>0&&Lr(ct,dt,U),xt.length>0&&Lr(xt,dt,U),wt.length>0&&Lr(wt,dt,U),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Is(G,dt,U,rt){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[rt.id]===void 0){let kt=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[rt.id]=new Cn(1,1,{generateMipmaps:!0,type:kt?gi:Nn,minFilter:Mr,samples:Math.max(4,st.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let ct=x.state.transmissionRenderTarget[rt.id],xt=rt.viewport||V;ct.setSize(xt.z*E.transmissionResolutionScale,xt.w*E.transmissionResolutionScale);let wt=E.getRenderTarget(),pt=E.getActiveCubeFace(),At=E.getActiveMipmapLevel();E.setRenderTarget(ct),E.getClearColor(ot),nt=E.getClearAlpha(),nt<1&&E.setClearColor(16777215,.5),E.clear(),K&&zt.render(U);let Bt=E.toneMapping;E.toneMapping=ti;let Vt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),x.setupLightsView(rt),W===!0&&Et.setGlobalState(E.clippingPlanes,rt),Lr(G,U,rt),gt.updateMultisampleRenderTarget(ct),gt.updateRenderTargetMipmap(ct),tt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Dt=0,Qt=dt.length;Dt<Qt;Dt++){let Te=dt[Dt],{object:Xe,geometry:Ne,material:ge,group:Ue}=Te;if(ge.side===se&&Xe.layers.test(rt.layers)){let an=ge.side;ge.side=fn,ge.needsUpdate=!0,Ls(Xe,U,rt,Ne,ge,Ue),ge.side=an,ge.needsUpdate=!0,kt=!0}}kt===!0&&(gt.updateMultisampleRenderTarget(ct),gt.updateRenderTargetMipmap(ct))}E.setRenderTarget(wt,pt,At),E.setClearColor(ot,nt),Vt!==void 0&&(rt.viewport=Vt),E.toneMapping=Bt}function Lr(G,dt,U){let rt=dt.isScene===!0?dt.overrideMaterial:null;for(let ct=0,xt=G.length;ct<xt;ct++){let wt=G[ct],{object:pt,geometry:At,group:Bt}=wt,Vt=wt.material;Vt.allowOverride===!0&&rt!==null&&(Vt=rt),pt.layers.test(U.layers)&&Ls(pt,dt,U,At,Vt,Bt)}}function Ls(G,dt,U,rt,ct,xt){G.onBeforeRender(E,dt,U,rt,ct,xt),G.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,G.matrixWorld),G.normalMatrix.getNormalMatrix(G.modelViewMatrix),ct.onBeforeRender(E,dt,U,rt,G,xt),ct.transparent===!0&&ct.side===se&&ct.forceSinglePass===!1?(ct.side=fn,ct.needsUpdate=!0,E.renderBufferDirect(U,dt,rt,ct,G,xt),ct.side=ps,ct.needsUpdate=!0,E.renderBufferDirect(U,dt,rt,ct,G,xt),ct.side=se):E.renderBufferDirect(U,dt,rt,ct,G,xt),G.onAfterRender(E,dt,U,rt,ct,xt)}function Dr(G,dt,U){dt.isScene!==!0&&(dt=O);let rt=ht.get(G),ct=x.state.lights,xt=x.state.shadowsArray,wt=ct.state.version,pt=mt.getParameters(G,ct.state,xt,dt,U),At=mt.getProgramCacheKey(pt),Bt=rt.programs;rt.environment=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?dt.environment:null,rt.fog=dt.fog;let Vt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap;rt.envMap=Tt.get(G.envMap||rt.environment,Vt),rt.envMapRotation=rt.environment!==null&&G.envMap===null?dt.environmentRotation:G.envMapRotation,Bt===void 0&&(G.addEventListener("dispose",Mi),Bt=new Map,rt.programs=Bt);let kt=Bt.get(At);if(kt!==void 0){if(rt.currentProgram===kt&&rt.lightsStateVersion===wt)return Nr(G,pt),kt}else pt.uniforms=mt.getUniforms(G),G.onBeforeCompile(pt,E),kt=mt.acquireProgram(pt,At),Bt.set(At,kt),rt.uniforms=pt.uniforms;let Dt=rt.uniforms;return(G.isShaderMaterial||G.isRawShaderMaterial)&&G.clipping!==!0||(Dt.clippingPlanes=Et.uniform),Nr(G,pt),rt.needsLights=(function(Qt){return Qt.isMeshLambertMaterial||Qt.isMeshToonMaterial||Qt.isMeshPhongMaterial||Qt.isMeshStandardMaterial||Qt.isShadowMaterial||Qt.isShaderMaterial&&Qt.lights===!0})(G),rt.lightsStateVersion=wt,rt.needsLights&&(Dt.ambientLightColor.value=ct.state.ambient,Dt.lightProbe.value=ct.state.probe,Dt.directionalLights.value=ct.state.directional,Dt.directionalLightShadows.value=ct.state.directionalShadow,Dt.spotLights.value=ct.state.spot,Dt.spotLightShadows.value=ct.state.spotShadow,Dt.rectAreaLights.value=ct.state.rectArea,Dt.ltc_1.value=ct.state.rectAreaLTC1,Dt.ltc_2.value=ct.state.rectAreaLTC2,Dt.pointLights.value=ct.state.point,Dt.pointLightShadows.value=ct.state.pointShadow,Dt.hemisphereLights.value=ct.state.hemi,Dt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Dt.spotLightMatrix.value=ct.state.spotLightMatrix,Dt.spotLightMap.value=ct.state.spotLightMap,Dt.pointShadowMatrix.value=ct.state.pointShadowMatrix),rt.currentProgram=kt,rt.uniformsList=null,kt}function Ds(G){if(G.uniformsList===null){let dt=G.currentProgram.getUniforms();G.uniformsList=xs.seqWithValue(dt.seq,G.uniforms)}return G.uniformsList}function Nr(G,dt){let U=ht.get(G);U.outputColorSpace=dt.outputColorSpace,U.batching=dt.batching,U.batchingColor=dt.batchingColor,U.instancing=dt.instancing,U.instancingColor=dt.instancingColor,U.instancingMorph=dt.instancingMorph,U.skinning=dt.skinning,U.morphTargets=dt.morphTargets,U.morphNormals=dt.morphNormals,U.morphColors=dt.morphColors,U.morphTargetsCount=dt.morphTargetsCount,U.numClippingPlanes=dt.numClippingPlanes,U.numIntersection=dt.numClipIntersection,U.vertexAlphas=dt.vertexAlphas,U.vertexTangents=dt.vertexTangents,U.toneMapping=dt.toneMapping}Ke.setAnimationLoop(function(G){En&&En(G)}),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(G){En=G,Ae.setAnimationLoop(G),G===null?Ke.stop():Ke.start()},Ae.addEventListener("sessionstart",Ir),Ae.addEventListener("sessionend",jn),this.render=function(G,dt){if(dt!==void 0&&dt.isCamera!==!0)return void Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(z===!0)return;let U=Ae.enabled===!0&&Ae.isPresenting===!0,rt=N!==null&&(P===null||U)&&N.begin(E,P);if(G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),dt.parent===null&&dt.matrixWorldAutoUpdate===!0&&dt.updateMatrixWorld(),Ae.enabled!==!0||Ae.isPresenting!==!0||N!==null&&N.isCompositing()!==!1||(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(dt),dt=Ae.getCamera()),G.isScene===!0&&G.onBeforeRender(E,G,dt,P),x=Gt.get(G,R.length),x.init(dt),R.push(x),b.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),A.setFromProjectionMatrix(b,Pi,dt.reversedDepth),k=this.localClippingEnabled,W=Et.init(this.clippingPlanes,k),M=Ct.get(G,S.length),M.init(),S.push(M),Ae.enabled===!0&&Ae.isPresenting===!0){let xt=E.xr.getDepthSensingMesh();xt!==null&&Un(xt,dt,-1/0,E.sortObjects)}Un(G,dt,0,E.sortObjects),M.finish(),E.sortObjects===!0&&M.sort(X,D),K=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,K&&zt.addToRenderList(M,G),this.info.render.frame++,W===!0&&Et.beginShadows();let ct=x.state.shadowsArray;if(Ht.render(ct,G,dt),W===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset(),(rt&&N.hasRenderPass())===!1){let xt=M.opaque,wt=M.transmissive;if(x.setupLights(),dt.isArrayCamera){let pt=dt.cameras;if(wt.length>0)for(let At=0,Bt=pt.length;At<Bt;At++)Is(xt,wt,G,pt[At]);K&&zt.render(G);for(let At=0,Bt=pt.length;At<Bt;At++){let Vt=pt[At];Ra(M,G,Vt,Vt.viewport)}}else wt.length>0&&Is(xt,wt,G,dt),K&&zt.render(G),Ra(M,G,dt)}P!==null&&C===0&&(gt.updateMultisampleRenderTarget(P),gt.updateRenderTargetMipmap(P)),rt&&N.end(E),G.isScene===!0&&G.onAfterRender(E,G,dt),Wt.resetDefaultState(),B=-1,J=null,R.pop(),R.length>0?(x=R[R.length-1],W===!0&&Et.setGlobalState(E.clippingPlanes,x.state.camera)):x=null,S.pop(),M=S.length>0?S[S.length-1]:null},this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(G,dt,U){let rt=ht.get(G);rt.__autoAllocateDepthBuffer=G.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ht.get(G.texture).__webglTexture=dt,ht.get(G.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:U,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(G,dt){let U=ht.get(G);U.__webglFramebuffer=dt,U.__useDefaultFramebuffer=dt===void 0};let _l=et.createFramebuffer();this.setRenderTarget=function(G,dt=0,U=0){P=G,I=dt,C=U;let rt=null,ct=!1,xt=!1;if(G){let wt=ht.get(G);if(wt.__useDefaultFramebuffer!==void 0)return $.bindFramebuffer(et.FRAMEBUFFER,wt.__webglFramebuffer),V.copy(G.viewport),w.copy(G.scissor),j=G.scissorTest,$.viewport(V),$.scissor(w),$.setScissorTest(j),void(B=-1);if(wt.__webglFramebuffer===void 0)gt.setupRenderTarget(G);else if(wt.__hasExternalTextures)gt.rebindTextures(G,ht.get(G.texture).__webglTexture,ht.get(G.depthTexture).__webglTexture);else if(G.depthBuffer){let Bt=G.depthTexture;if(wt.__boundDepthTexture!==Bt){if(Bt!==null&&ht.has(Bt)&&(G.width!==Bt.image.width||G.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(G)}}let pt=G.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(xt=!0);let At=ht.get(G).__webglFramebuffer;G.isWebGLCubeRenderTarget?(rt=Array.isArray(At[dt])?At[dt][U]:At[dt],ct=!0):rt=G.samples>0&&gt.useMultisampledRTT(G)===!1?ht.get(G).__webglMultisampledFramebuffer:Array.isArray(At)?At[U]:At,V.copy(G.viewport),w.copy(G.scissor),j=G.scissorTest}else V.copy(Q).multiplyScalar(q).floor(),w.copy(it).multiplyScalar(q).floor(),j=T;if(U!==0&&(rt=_l),$.bindFramebuffer(et.FRAMEBUFFER,rt)&&$.drawBuffers(G,rt),$.viewport(V),$.scissor(w),$.setScissorTest(j),ct){let wt=ht.get(G.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+dt,wt.__webglTexture,U)}else if(xt){let wt=dt;for(let pt=0;pt<G.textures.length;pt++){let At=ht.get(G.textures[pt]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+pt,At.__webglTexture,U,wt)}}else if(G!==null&&U!==0){let wt=ht.get(G.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,wt.__webglTexture,U)}B=-1},this.readRenderTargetPixels=function(G,dt,U,rt,ct,xt,wt,pt=0){if(!G||!G.isWebGLRenderTarget)return void Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=ht.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&wt!==void 0&&(At=At[wt]),At){$.bindFramebuffer(et.FRAMEBUFFER,At);try{let Bt=G.textures[pt],Vt=Bt.format,kt=Bt.type;if(G.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+pt),!st.textureFormatReadable(Vt))return void Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(kt))return void Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");dt>=0&&dt<=G.width-rt&&U>=0&&U<=G.height-ct&&et.readPixels(dt,U,rt,ct,Nt.convert(Vt),Nt.convert(kt),xt)}finally{let Bt=P!==null?ht.get(P).__webglFramebuffer:null;$.bindFramebuffer(et.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(G,dt,U,rt,ct,xt,wt,pt=0){if(!G||!G.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=ht.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&wt!==void 0&&(At=At[wt]),At){if(dt>=0&&dt<=G.width-rt&&U>=0&&U<=G.height-ct){$.bindFramebuffer(et.FRAMEBUFFER,At);let Bt=G.textures[pt],Vt=Bt.format,kt=Bt.type;if(G.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+pt),!st.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,Dt),et.bufferData(et.PIXEL_PACK_BUFFER,xt.byteLength,et.STREAM_READ),et.readPixels(dt,U,rt,ct,Nt.convert(Vt),Nt.convert(kt),0);let Qt=P!==null?ht.get(P).__webglFramebuffer:null;$.bindFramebuffer(et.FRAMEBUFFER,Qt);let Te=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await hd(et,Te,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,Dt),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,xt),et.deleteBuffer(Dt),et.deleteSync(Te),xt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(G,dt=null,U=0){let rt=Math.pow(2,-U),ct=Math.floor(G.image.width*rt),xt=Math.floor(G.image.height*rt),wt=dt!==null?dt.x:0,pt=dt!==null?dt.y:0;gt.setTexture2D(G,0),et.copyTexSubImage2D(et.TEXTURE_2D,U,0,0,wt,pt,ct,xt),$.unbindTexture()};let vl=et.createFramebuffer(),yl=et.createFramebuffer();this.copyTextureToTexture=function(G,dt,U=null,rt=null,ct=0,xt=0){let wt,pt,At,Bt,Vt,kt,Dt,Qt,Te,Xe=G.isCompressedTexture?G.mipmaps[xt]:G.image;if(U!==null)wt=U.max.x-U.min.x,pt=U.max.y-U.min.y,At=U.isBox3?U.max.z-U.min.z:1,Bt=U.min.x,Vt=U.min.y,kt=U.isBox3?U.min.z:0;else{let si=Math.pow(2,-ct);wt=Math.floor(Xe.width*si),pt=Math.floor(Xe.height*si),At=G.isDataArrayTexture?Xe.depth:G.isData3DTexture?Math.floor(Xe.depth*si):1,Bt=0,Vt=0,kt=0}rt!==null?(Dt=rt.x,Qt=rt.y,Te=rt.z):(Dt=0,Qt=0,Te=0);let Ne=Nt.convert(dt.format),ge=Nt.convert(dt.type),Ue;dt.isData3DTexture?(gt.setTexture3D(dt,0),Ue=et.TEXTURE_3D):dt.isDataArrayTexture||dt.isCompressedArrayTexture?(gt.setTexture2DArray(dt,0),Ue=et.TEXTURE_2D_ARRAY):(gt.setTexture2D(dt,0),Ue=et.TEXTURE_2D),et.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,dt.flipY),et.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,dt.premultiplyAlpha),et.pixelStorei(et.UNPACK_ALIGNMENT,dt.unpackAlignment);let an=et.getParameter(et.UNPACK_ROW_LENGTH),$t=et.getParameter(et.UNPACK_IMAGE_HEIGHT),te=et.getParameter(et.UNPACK_SKIP_PIXELS),qn=et.getParameter(et.UNPACK_SKIP_ROWS),xl=et.getParameter(et.UNPACK_SKIP_IMAGES);et.pixelStorei(et.UNPACK_ROW_LENGTH,Xe.width),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Xe.height),et.pixelStorei(et.UNPACK_SKIP_PIXELS,Bt),et.pixelStorei(et.UNPACK_SKIP_ROWS,Vt),et.pixelStorei(et.UNPACK_SKIP_IMAGES,kt);let Ca=G.isDataArrayTexture||G.isData3DTexture,Ns=dt.isDataArrayTexture||dt.isData3DTexture;if(G.isDepthTexture){let si=ht.get(G),Ur=ht.get(dt),bi=ht.get(si.__renderTarget),Ml=ht.get(Ur.__renderTarget);$.bindFramebuffer(et.READ_FRAMEBUFFER,bi.__webglFramebuffer),$.bindFramebuffer(et.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let Fr=0;Fr<At;Fr++)Ca&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ht.get(G).__webglTexture,ct,kt+Fr),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ht.get(dt).__webglTexture,xt,Te+Fr)),et.blitFramebuffer(Bt,Vt,wt,pt,Dt,Qt,wt,pt,et.DEPTH_BUFFER_BIT,et.NEAREST);$.bindFramebuffer(et.READ_FRAMEBUFFER,null),$.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(ct!==0||G.isRenderTargetTexture||ht.has(G)){let si=ht.get(G),Ur=ht.get(dt);$.bindFramebuffer(et.READ_FRAMEBUFFER,vl),$.bindFramebuffer(et.DRAW_FRAMEBUFFER,yl);for(let bi=0;bi<At;bi++)Ca?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,si.__webglTexture,ct,kt+bi):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,si.__webglTexture,ct),Ns?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Ur.__webglTexture,xt,Te+bi):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Ur.__webglTexture,xt),ct!==0?et.blitFramebuffer(Bt,Vt,wt,pt,Dt,Qt,wt,pt,et.COLOR_BUFFER_BIT,et.NEAREST):Ns?et.copyTexSubImage3D(Ue,xt,Dt,Qt,Te+bi,Bt,Vt,wt,pt):et.copyTexSubImage2D(Ue,xt,Dt,Qt,Bt,Vt,wt,pt);$.bindFramebuffer(et.READ_FRAMEBUFFER,null),$.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else Ns?G.isDataTexture||G.isData3DTexture?et.texSubImage3D(Ue,xt,Dt,Qt,Te,wt,pt,At,Ne,ge,Xe.data):dt.isCompressedArrayTexture?et.compressedTexSubImage3D(Ue,xt,Dt,Qt,Te,wt,pt,At,Ne,Xe.data):et.texSubImage3D(Ue,xt,Dt,Qt,Te,wt,pt,At,Ne,ge,Xe):G.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,xt,Dt,Qt,wt,pt,Ne,ge,Xe.data):G.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,xt,Dt,Qt,Xe.width,Xe.height,Ne,Xe.data):et.texSubImage2D(et.TEXTURE_2D,xt,Dt,Qt,wt,pt,Ne,ge,Xe);et.pixelStorei(et.UNPACK_ROW_LENGTH,an),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,$t),et.pixelStorei(et.UNPACK_SKIP_PIXELS,te),et.pixelStorei(et.UNPACK_SKIP_ROWS,qn),et.pixelStorei(et.UNPACK_SKIP_IMAGES,xl),xt===0&&dt.generateMipmaps&&et.generateMipmap(Ue),$.unbindTexture()},this.initRenderTarget=function(G){ht.get(G).__webglFramebuffer===void 0&&gt.setupRenderTarget(G)},this.initTexture=function(G){G.isCubeTexture?gt.setTextureCube(G,0):G.isData3DTexture?gt.setTexture3D(G,0):G.isDataArrayTexture||G.isCompressedArrayTexture?gt.setTexture2DArray(G,0):gt.setTexture2D(G,0),$.unbindTexture()},this.resetState=function(){I=0,C=0,P=null,$.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Xd={type:"change"},Uh={type:"start"},qd={type:"end"},cl=new pi,jd=new Bn,Kf=Math.cos(70*Tr.DEG2RAD),en=new F,Sn=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nh=1e-6,hl=class extends ga{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:tr.ROTATE,MIDDLE:tr.DOLLY,RIGHT:tr.PAN},this.touches={ONE:er.ROTATE,TWO:er.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new sn,this._lastTargetPosition=new F,this._quat=new sn().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new us,this._sphericalDelta=new us,this._scale=1,this._panOffset=new F,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new F,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Qf.bind(this),this._onPointerDown=$f.bind(this),this._onPointerUp=tm.bind(this),this._onContextMenu=om.bind(this),this._onMouseWheel=im.bind(this),this._onKeyDown=rm.bind(this),this._onTouchStart=sm.bind(this),this._onTouchMove=am.bind(this),this._onMouseDown=em.bind(this),this._onMouseMove=nm.bind(this),this._interceptControlDown=lm.bind(this),this._interceptControlUp=cm.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xd),this.update(),this.state=Ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;en.copy(e).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Sn:n>Math.PI&&(n-=Sn),r<-Math.PI?r+=Sn:r>Math.PI&&(r-=Sn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),e.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=en.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(cl.origin.copy(this.object.position),cl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cl.direction))<Kf?this.object.lookAt(this.target):(jd.setFromNormalAndCoplanarPoint(this.object.up,this.target),cl.intersectPlane(jd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Nh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nh||this._lastTargetPosition.distanceToSquared(this.target)>Nh?(this.dispatchEvent(Xd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){en.setFromMatrixColumn(e,0),en.multiplyScalar(-t),this._panOffset.add(en)}_panUp(t,e){this.screenSpacePanning===!0?en.setFromMatrixColumn(e,1):(en.setFromMatrixColumn(e,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(t),this._panOffset.add(en)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;en.copy(r).sub(this.target);let s=en.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function $f(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Qf(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function tm(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qd),this.state=Ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function em(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case tr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ce.DOLLY;break;case tr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ce.ROTATE}break;case tr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Uh)}function nm(i){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function im(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(i.preventDefault(),this.dispatchEvent(Uh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qd))}function rm(i){this.enabled!==!1&&this._handleKeyDown(i)}function sm(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case er.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ce.TOUCH_ROTATE;break;case er.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case er.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ce.TOUCH_DOLLY_PAN;break;case er.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Uh)}function am(i){switch(this._trackPointer(i),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ce.NONE}}function om(i){this.enabled!==!1&&i.preventDefault()}function lm(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cm(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ul=class extends gr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new In;t.deleteAttribute("uv");let e=new cn({side:fn}),n=new cn,r=new fa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Xt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new ji(t,n,6),o=new qe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Xt(t,Ss(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Xt(t,Ss(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Xt(t,Ss(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Xt(t,Ss(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let p=new Xt(t,Ss(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let f=new Xt(t,Ss(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ss(i){return new ua({color:0,emissive:16777215,emissiveIntensity:i})}function Yd(i,t){let e=new ul,n=new Ms(t),r=n.fromScene(e,.04);i.environment=r.texture,i.environmentIntensity=.55,e.dispose(),n.dispose();let s=new pa(16775923,12298643,.48),a=new yr(16774891,1.42);a.position.set(-2.4,8,3.1),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.0014,a.shadow.bias=-18e-5,a.shadow.radius=3.5,a.shadow.blurSamples=8;let o=new yr(16771021,.38);o.position.set(2.8,2.4,2.6);let l=new yr(15003903,.34);return l.position.set(2.2,4.5,-3.6),i.add(s,a,a.target,o,l),{key:a,dispose(){i.environment=null,r.dispose(),a.dispose(),o.dispose(),l.dispose(),i.remove(s,a,a.target,o,l)}}}var hm={mompe:[-3,7],"walker-cart":[24,18],kimchi:[-58,21],tiller:[40,17],"village-speaker":[-10,8],jangdok:[18,18],darai:[17,32],"crt-tv":[15,13],"rice-cooker":[-8,16],"stand-fan":[40,16],"rice-dispenser":[24,16],"yeontan-stove":[22,18],handcart:[34,18],popper:[26,17],hojokban:[26,27],"najeon-box":[-23,32],"yugi-setting":[-10,32],gomusin:[28,35],dosirak:[-24,43]};function Zd(i){let[t,e]=hm[i].map(Tr.degToRad);return new F(Math.sin(t)*Math.cos(e),Math.sin(e),Math.cos(t)*Math.cos(e))}function Jd(i){i.updateMatrixWorld(!0);let t=new Ye,e=new F,n=[];i.traverseVisible(m=>{if(!m.isMesh||m.material.transparent&&m.material.opacity<.4)return;let _=m.geometry.attributes.position,y=new Float32Array(_.count*3);for(let M=0;M<_.count;M++)e.fromBufferAttribute(_,M).applyMatrix4(m.matrixWorld),t.expandByPoint(e),e.toArray(y,M*3);n.push([y,m.geometry.index?.array])});let r=t.getSize(new F),s=t.getCenter(new F),a=Math.max(r.x,r.z,r.y*.48)*1.55,o=192,l=new Float32Array(o*o).fill(1/0);for(let[m,_]of n){let y=_?.length??m.length/3;for(let M=0;M<y;M+=3){let x=[0,1,2].map(V=>{let w=3*(_?_[M+V]:M+V);return[(m[w]-s.x)/a*o+o/2,(m[w+2]-s.z)/a*o+o/2,m[w+1]-t.min.y]}),[[S,R,N],[E,z,I],[C,P,B]]=x,J=(z-P)*(S-C)+(C-E)*(R-P);if(!(Math.abs(J)<1e-6))for(let V=Math.max(0,Math.floor(Math.min(R,z,P)));V<=Math.min(o-1,Math.ceil(Math.max(R,z,P)));V++)for(let w=Math.max(0,Math.floor(Math.min(S,E,C)));w<=Math.min(o-1,Math.ceil(Math.max(S,E,C)));w++){let j=((z-P)*(w+.5-C)+(C-E)*(V+.5-P))/J,ot=((P-R)*(w+.5-C)+(S-C)*(V+.5-P))/J;if(j<0||ot<0||j+ot>1)continue;let nt=V*o+w;l[nt]=Math.min(l[nt],N*j+I*ot+B*(1-j-ot))}}}let c=()=>{let m=document.createElement("canvas");return m.width=m.height=o,m},h=c(),u=c(),p=h.getContext("2d"),f=u.getContext("2d");for(let[m,_,y]of[[.035,.33,1.65],[.15,.24,4.2],[.4,.15,7.3],[1,.08,10.5]]){let M=p.createImageData(o,o);for(let x=0;x<l.length;x++){let S=Math.max(0,1-l[x]/(a*m));M.data[x*4+3]=255*_*S}p.putImageData(M,0,0),f.filter="blur("+y+"px)",f.drawImage(h,0,0)}let g=new Pn(u),d=new Li({map:g,transparent:!0,depthWrite:!1,toneMapped:!1}),v=new Xt(new We(a,a),d);return v.rotation.x=-Math.PI/2,v.position.set(s.x,t.min.y-4e-4,s.z),{mesh:v,dispose(){v.removeFromParent(),v.geometry.dispose(),d.dispose(),g.dispose()}}}var Pt=Math.PI*2,$d=i=>Math.max(0,Math.min(1,i)),Ft=i=>(i=$d(i),i*i*(3-2*i));var ft=(i,t,e)=>$d((i-t)/(e-t)),Ts=i=>i**3,De=i=>1-(1-i)**3,Rr=(i,t=1.70158)=>1+(t+1)*(i-1)**3+t*(i-1)**2,yn=(i,t=3,e=5)=>Math.exp(-e*i)*Math.cos(Pt*t*i),jt=i=>4*i*(1-i),Ge=(i,t)=>Math.sin(Pt*t*i),Fh=i=>new F(...i),St=(i,t={})=>new cn({color:i,roughness:.76,flatShading:!1,...t});function xe(i,t,e=0,n=0,r=0){let s=new ze;return s.name=t,s.position.set(e,n,r),i.add(s),s}function pe(i,t,e,n=0,r=0,s=0){let a=new Xt(t,typeof e=="object"?e:St(e));return a.position.set(n,r,s),a.castShadow=!0,a.receiveShadow=!0,a.name=i.name+"-surface-"+(i.children.length+1),i.add(a),a}var we=(i,t,e,n,r,s=0,a=0,o=0)=>pe(i,new In(t,e,n),r,s,a,o);function Lt(i,t,e,n,r,s,a=0,o=0,l=0,c=3){let h=Math.min(r,t*.35,e*.35,n*.35),u=Math.max(1e-4,t-2*h),p=Math.max(1e-4,e-2*h),f=Math.max(1e-4,n-2*h),g=new Ze,d=u/2,v=p/2;g.moveTo(-d,-v),g.lineTo(d,-v),g.lineTo(d,v),g.lineTo(-d,v),g.closePath();let m=new $e(g,{depth:f,bevelEnabled:!0,bevelThickness:h,bevelSize:h,bevelSegments:c,curveSegments:c});m.translate(0,0,-f/2),m.computeVertexNormals();let _=m.attributes.position,y=m.attributes.normal,M=m.attributes.uv;for(let x=0;x<_.count;x++){let S=_.getX(x),R=_.getY(x),N=_.getZ(x),E=Math.abs(y.getX(x)),z=Math.abs(y.getY(x)),I=Math.abs(y.getZ(x));E>=z&&E>=I?M.setXY(x,N/n+.5,R/e+.5):z>=E&&z>=I?M.setXY(x,S/t+.5,N/n+.5):M.setXY(x,S/t+.5,R/e+.5)}return M.needsUpdate=!0,pe(i,m,s,a,o,l)}var Mt=(i,t,e,n,r,s=0,a=0,o=0,l=24)=>pe(i,new bn(t,e,n,l),r,s,a,o);function qt(i,t,e,n,r,s=0,a=0,o=0,l=24,c=14){let h=pe(i,new Qn(1,l,c),r,s,a,o);return h.scale.set(t/2,e/2,n/2),h}function It(i,t,e,n,r,s=12,a=n){let o=Fh(t),l=Fh(e),c=l.clone().sub(o),h=o.clone().lerp(l,.5),u=Mt(i,a,n,c.length(),r,h.x,h.y,h.z,s);return u.quaternion.setFromUnitVectors(new F(0,1,0),c.normalize()),u}function de(i,t,e,n,r=24,s=10){return pe(i,new kn(new Ki(t.map(Fh)),r,e,s,!1),n)}var ce=(i,t,e,n=36,r=0,s=0,a=0)=>pe(i,new os(t.map(o=>new bt(...o)),n),e,r,s,a),oe=(i,t,e,n,r=0,s=0,a=0,o=36,l=12)=>pe(i,new fi(t,e,l,o),n,r,s,a);function he(i,t=512){let e=document.createElement("canvas");e.width=e.height=t,i(e.getContext("2d"),t);let n=new Pn(e);return n.colorSpace=Oe,n.anisotropy=8,n}function Qd(){return he((i,t)=>{i.fillStyle="#c94a71",i.fillRect(0,0,t,t);for(let n=0;n<160;n++){let r=n*193%499/499*t,s=n*317%503/503*t,a=16+n%5*9;i.fillStyle=n%2?"rgba(235,112,148,.07)":"rgba(145,35,72,.06)",i.beginPath(),i.arc(r,s,a,0,Pt),i.fill()}let e=t/256;for(let[n,r,s,a]of[[42,56,33,.3],[164,144,37,1.2],[214,34,25,.7],[48,205,29,1.5]]){i.save(),i.translate(n*e,r*e),i.rotate(a);let o=s*e;for(let[l,c,h]of[[o*.94,o*.75,-.7],[-o*.9,-o*.73,-.6]])i.fillStyle="#6c8c5e",i.beginPath(),i.ellipse(l,c,o*.32,o*.72,h,0,Pt),i.fill();for(let l=0;l<5;l++)i.rotate(Pt/5),i.fillStyle="#f0e9d6",i.beginPath(),i.ellipse(0,-o*.54,o*.4,o*.58,0,0,Pt),i.fill();i.fillStyle="#deb442",i.beginPath(),i.arc(0,0,o*.26,0,Pt),i.fill(),i.restore()}},512)}function Es(i,t,e,n=24,r=s=>s/(t.length-1)){let s=[],a=[],o=[];t.forEach(([c,h,u,p=0,f=0],g)=>{for(let d=0;d<=n;d++){let v=d/n*Pt;if(s.push(p+h*Math.sin(v),c,f+u*Math.cos(v)),a.push(d/n,r(g)),g&&d){let m=g*(n+1)+d;o.push(m-n-2,m-n-1,m,m-n-2,m,m-1)}}});let l=new ee;return l.setIndex(o),l.setAttribute("position",new Ut(s,3)),l.setAttribute("uv",new Ut(a,2)),l.computeVertexNormals(),pe(i,l,e)}function me(i,t=.07){i.material=i.material.clone();let e=i.geometry,n=e.attributes.position,r=[];for(let s=0;s<n.count;s++){let a=n.getX(s),o=n.getY(s),l=n.getZ(s),c=.5+.35*Math.sin(a*113+o*71+l*53)+.15*Math.cos(a*23-o*47+l*89),h=1-t*c;r.push(h,h,h)}e.setAttribute("color",new Ut(r,3)),i.material.vertexColors=!0}var Kd=new WeakMap;function _e(i,t={}){let e=new ze;e.name=i;let n=xe(e,"motion"),r={};function s(o,l=n,c=0,h=0,u=0){return r[o]=xe(l,o,c,h,u)}function a(o,l){let c=[],h=new Set,u=new Set,p=new Set,f=0;e.traverse(R=>{if(R!==e&&R.isGroup&&c.push([R,R.position.clone(),R.quaternion.clone(),R.scale.clone()]),!!R.isMesh){h.add(R.geometry),f+=(R.geometry.index?.count??R.geometry.attributes.position.count)/3;for(let N of[].concat(R.material)){u.add(N);for(let E of Object.values(N))E?.isTexture&&p.add(E)}}});let g=0,d=null,v=null,m=!1,_=0;function y(R,N,E){for(let[z,I,C,P]of c)z.position.copy(I),z.quaternion.copy(C),z.scale.copy(P);l(R,N,E),n.position.y+=_}let M={root:e,parts:r,triangles:f,idleEnabled:t.idle!==!1,update(R){m||!Number.isFinite(R)||R<0||(M.idleEnabled&&d===null&&(g+=R),d!==null&&(d+=R,d>=o&&(d=null,v?.(),v=null)),y(M.idleEnabled&&d===null?g:0,d===null?0:d/o,d!==null))},playGag(){if(m)return Promise.resolve();v?.(),d=0,g=0;let R=new Promise(N=>{v=N});return M.update(0),R},dispose(){Kd.delete(M),m=!0,v?.(),v=null,e.removeFromParent();for(let R of[...h,...u,...p])R.dispose()}};e.userData.sculptRuntime={parts:Object.keys(r),front:"+Z",metersPerUnit:1},M.update(0),e.updateMatrixWorld(!0);let x=new F,S=1/0;return e.traverseVisible(R=>{if(!R.isMesh)return;let N=R.geometry.attributes.position;for(let E=0;E<N.count;E++)S=Math.min(S,x.fromBufferAttribute(N,E).applyMatrix4(R.matrixWorld).y)}),_=Number.isFinite(S)?-S:0,Kd.set(M,R=>{let N=new Ye,E=1/0;try{for(let z=0;z<=R;z++)y(0,z/R,!0),e.updateWorldMatrix(!0,!0),N.makeEmpty(),e.traverseVisible(I=>{if(!I.isMesh)return;let C=I.geometry.attributes.position;for(let P=0;P<C.count;P++)N.expandByPoint(x.fromBufferAttribute(C,P).applyMatrix4(I.matrixWorld))}),E=Math.min(E,N.min.y),N.min.y<-.002&&console.warn(i,"below ground at",z/R,N.min.y)}finally{M.update(0),e.updateWorldMatrix(!0,!0)}return E}),console.info(i,f,"triangles"),M.update(0),M}return{root:e,stage:n,parts:r,part:s,finish:a}}function tp(i={}){let{stage:t,part:e,finish:n}=_e("hojokban",i),r=e("table",t),s=he((g,d)=>{g.fillStyle="#53281e",g.fillRect(0,0,d,d);for(let v=0;v<440;v++){let m=v*137%d,_=v*103%d,y=18+v*43%210;g.strokeStyle=v%3?"rgba(49,20,15,.24)":"rgba(194,110,71,.32)",g.lineWidth=.6+v%3*.38,g.beginPath(),g.moveTo(_,m),g.bezierCurveTo(_+y*.3,m+3,_+y*.7,m-4,_+y,m+1),g.stroke()}}),a=St("#ffffff",{map:s,roughness:.44,side:se}),o=St("#693a26",{roughness:.49});i.proportions!=="metric"&&(r.scale.y=.94);let l=e("tray",r),c=ce(l,[[0,.257],[.214,.257],[.226,.264],[.228,.274],[.225,.28],[.218,.28],[.214,.273],[0,.273]],a,12),{position:h,uv:u}=c.geometry.attributes;for(let g=0;g<h.count;g++)u.setXY(g,.5+h.getX(g)/.46,.5+h.getZ(g)/.46);ce(l,[[.215,.255],[.222,.259],[.223,.262]],o,12);for(let g of[-1,1]){It(r,[g*.14,.019,-.123],[g*.14,.019,.123],.006,a,8);for(let d of[-1,1]){let v=e("leg"+g+d,r,g*.128,0,d*.118);Es(v,[[0,.018,.014],[.006,.021,.016],[.019,.021,.014],[.034,.011,.002],[.08,.011,-.008],[.117,.014,-.01],[.153,.02,-.001],[.189,.029,.019],[.219,.031,.021],[.239,.026,.014],[.258,.024,.004]].map(([_,y,M])=>[_,y,y*.88,g*M,d*M]),a,12)}}let p=new Ze;p.moveTo(-.132,.256),p.lineTo(.132,.256),p.lineTo(.132,.187),p.bezierCurveTo(.105,.193,.11,.218,.077,.216),p.bezierCurveTo(.043,.215,.037,.229,0,.224),p.bezierCurveTo(-.037,.229,-.043,.215,-.077,.216),p.bezierCurveTo(-.11,.218,-.105,.193,-.132,.187),p.closePath();let f=new $e(p,{depth:.008,bevelEnabled:!1,curveSegments:4});for(let g=0;g<4;g++){let d=g*Math.PI/2,v=pe(r,f,a,.121*Math.sin(d),0,.121*Math.cos(d));v.rotation.y=d}return n(1.6,(g,d)=>{let v=.055*jt(ft(d,.09,.43))-.023*jt(ft(d,.43,.64))+.009*jt(ft(d,.64,.84));r.rotation.z=v,r.position.y=.16*Math.abs(Math.sin(v))})}function um(){return he((i,t)=>{i.fillStyle="#171413",i.fillRect(0,0,t,t),i.scale(t/300,t/180);for(let r=1;r<700;r++){let s=r*83%300,a=r*47%179;Math.min(s,300-s,a,180-a)>5&&r%11||(i.fillStyle=r%3?"rgba(146,105,72,.46)":"rgba(198,158,104,.41)",i.fillRect(s,a,1+r%4,.55+r%2))}i.strokeStyle="#a49871",i.lineWidth=1.6,i.lineCap="round";let e=[[8,171,66,140,106,92],[18,150,80,116,127,55],[59,125,100,110,175,108],[90,92,150,88,224,33],[126,78,170,58,174,31],[156,65,206,74,261,55]];for(let[r,s,a,o,l,c]of e)i.beginPath(),i.moveTo(r,s),i.quadraticCurveTo(a,o,l,c),i.stroke();let n=["#b5ddd3","#c6aad1","#ebc0ca","#a5c1cf","#d9d2b9"];for(let[r,s,a]of[[36,140,8],[58,123,5],[104,84,5],[153,71,6],[85,106,8],[119,68,10],[139,106,8],[168,37,8],[215,38,10],[196,68,6],[252,59,7]]){let o=a*1.52;for(let l=0;l<5;l++){let c=l*Pt/5+r,h=i.createLinearGradient(r-o,s-o,r+o,s+o);h.addColorStop(0,"#e7cabb"),h.addColorStop(.52,n[(l+r)%5]),h.addColorStop(1,"#8a788c"),i.fillStyle=h,i.beginPath(),i.ellipse(r+o*.52*Math.cos(c),s+o*.52*Math.sin(c),o*.54,o*.34,c,0,Pt),i.fill()}i.fillStyle="#dfce91",i.fillRect(r-1,s-1,2,2)}i.lineWidth=.8,i.strokeStyle="#a6bbb0",i.strokeRect(5,5,290,170)})}function ep(i={}){let{stage:t,part:e,finish:n}=_e("najeon-box",i),r=St("#201c19",{roughness:.26}),s=St("#773f46"),a=St("#9e8557",{metalness:.56}),o=e("case",t),l=e("lid",o,0,.089,-.082);i.proportions!=="metric"&&(o.scale.y=1.06);for(let u of[-.104,.104])for(let p of[-.066,.066])Lt(o,.032,.011,.026,.003,r,u,-.004,p);Lt(o,.248,.014,.17,.005,r,0,.009,0);for(let u of[-1,1])Lt(o,.249,.075,.008,.003,r,0,.051,u*.081),Lt(o,.008,.075,.154,.003,r,u*.12,.051,0),we(o,.003,.056,.146,s,u*.115,.046,0),we(o,.23,.056,.003,s,0,.046,u*.076);we(o,.231,.005,.151,s,0,.02,0),Lt(l,.254,.016,.174,.005,r,0,.008,.082);let c=pe(l,new We(.242,.16),St("white",{map:um(),roughness:.29}),0,.0162,.082);c.rotation.x=-Math.PI/2,Lt(l,.23,.003,.15,.001,s,0,-.001,.082);for(let u of[-.075,.075])Lt(o,.032,.022,.004,.001,a,u,.083,-.086);let h=new Ze;h.moveTo(-.025,-.006),h.bezierCurveTo(-.034,.006,-.025,.016,-.014,.012),h.bezierCurveTo(-.007,.021,.007,.021,.014,.012),h.bezierCurveTo(.031,.016,.035,-.002,.024,-.006),h.bezierCurveTo(.017,-.019,.009,-.01,0,-.014),h.bezierCurveTo(-.012,-.01,-.018,-.019,-.025,-.006),pe(o,new $e(h,{depth:.002,curveSegments:4,bevelEnabled:!1}),a,0,.078,.085);for(let u of[-.02,.02])qt(o,.003,.003,.002,a,u,.08,.088,6,4);return qt(l,.012,.014,.006,a,0,-.01,.169,12,6),de(l,[[-.013,.003,.17],[-.01,-.015,.17],[.01,-.015,.17],[.013,.003,.17]],.0017,a,10,5),n(2,(u,p)=>{l.rotation.x=-1.2*Ft(ft(p,.1,.39))*(1-Ft(ft(p,.6,.9)))})}function np(i={}){let{stage:t,part:e,finish:n}=_e("yugi-setting",i),r=e("setting",t);i.proportions!=="metric"&&(r.scale.y=1.05);let s=he((g,d)=>{g.fillStyle="#d4d4d4",g.fillRect(0,0,d,d);for(let v=0;v<2600;v++){let m=v*71%d,_=(v*163+Math.floor(v/d)*77)%d;g.fillStyle=v%4?"#b8b8b8":"#ececec",g.fillRect(m,_,4+v%39,1)}});s.colorSpace=ni;let a=St("#ad874f",{metalness:.78,roughness:.55,roughnessMap:s}),o=St("#ac914f",{metalness:.68,roughness:.46}),l=e("riceBowl",r,-.078,0,0),c=e("soupBowl",r,.077,0,.004);function h(g,d,v){ce(g,[[0,0],[.4,0],[.41,.08],[.61,.12],[.84,.29],[.96,.54],[.985,.84],[1,.97],[.98,1],[.95,.98],[.94,.86],[.85,.57],[.67,.36],[.4,.2],[0,.17]].map(([_,y])=>[d*_,v*y]),a,24),ce(g,[[d*.39,.001],[d*.425,.002],[d*.41,v*.09]],o,24)}h(l,.064,.074),h(c,.071,.058);let u=e("cover",l,0,.073);ce(u,[[0,.002],[.059,.002],[.066,.001],[.067,.004],[.064,.01],[.055,.021],[.038,.028],[.018,.031],[.011,.031],[.011,.036],[.017,.037],[.017,.043],[0,.044]],a,24);let p=e("spoon",r,-.014,0,.105);ce(p,[[0,0],[.55,.14],[.86,.52],[1,.94],[.98,1],[.82,.65],[.48,.34],[0,.24]],o,20,-.084,.001,0).scale.set(.026,.007,.017),It(p,[-.065,.007,0],[.103,.004,0],.0034,a,10,.0044);for(let g of[.134,.142])It(r,[-.115,.003,g],[.094,.003,g],.0018,a,8,.003);return n(1.9,(g,d)=>{let v=Ft(ft(d,.12,.39))*(1-Ft(ft(d,.56,.83)));u.position.y=.073+.057*v+.005*jt(ft(d,.83,.92)),u.rotation.z=.17*v})}function dm(i,t,e){let n=St("#302e2b",{roughness:.57,side:se}),r=St("#49443e",{roughness:.81}),s=[[.001,.039,.116,0],[.006,.045,.125,0],[.013,.046,.127,0],[.027,.046,.125,0],[.039,.043,.113,-.004],[.045,.036,.086,-.025],[.046,.033,.082,-.026],[.039,.032,.081,-.026],[.014,.031,.077,-.025],[.013,0,0,-.036]],a=[],o=[],l=32;function c(_,y){let[M,x,S,R]=s[_],N=Math.cos(y),E=Math.sin(y),z=Math.max(0,N),I=Math.max(0,-N),C=.013*z**3;return[x*E*(1+.12*N-.07*Math.cos(2*y))+t*.006*z**2,M+C+(_>=4&&_<=7?.009*I**2:0),(R+S*N)*(e?1:.96)]}for(let _=0;_<s.length;_++)for(let y=0;y<=l;y++)if(a.push(...c(_,2*Math.PI*y/l)),_&&y){let M=_*(l+1)+y;o.push(M-l-2,M-l-1,M,M-l-2,M,M-1)}let h=new ee;h.setAttribute("position",new Ut(a,3)),h.setIndex(o),h.addGroup(0,2*l*6,0),h.addGroup(2*l*6,o.length-2*l*6,1),h.computeVertexNormals(),pe(i,h,[r,n]);let u=new ee,p=[0,.001,0],f=[];for(let _=0;_<=l;_++)p.push(...c(0,2*Math.PI*_/l)),_&&f.push(0,_+1,_);u.setAttribute("position",new Ut(p,3)),u.setIndex(f),u.computeVertexNormals(),pe(i,u,r);for(let _ of[2,6]){let y=Array.from({length:41},(M,x)=>c(_,2*Math.PI*x/40));de(i,y,.0017,r,48,5)}let g=[],d=[],v=[[0,0],[0,.007],[.003,.008],[.004,.001]];for(let _=0;_<=12;_++){let y=_/12,M=Math.PI+(y-.5)*1.8,x=Math.sin(Math.PI*y),[S,R,N]=c(4,M);for(let[E,z]of v)g.push(S-E*Math.sin(M),R-.005+.018*x+z,N-E*Math.cos(M));if(_!==0)for(let E=0;E<4;E++){let z=4*_+E,I=4*_+(E+1)%4;d.push(z-4,z,I,I,I-4,z-4)}}let m=new ee;m.setAttribute("position",new Ut(g,3)),m.setIndex(d),m.computeVertexNormals(),pe(i,m,n);for(let _ of[.23,.43,.65]){let y=Array.from({length:13},(M,x)=>{let S=(x/12-.5)*2.75;return new F(...c(4,S)).lerp(new F(...c(5,S)),_).add(new F(0,.001,0)).toArray()});de(i,y,.0017,r,16,5)}}function ip(i={}){let{stage:t,part:e,finish:n}=_e("gomusin",i),r=[-1,1].map(s=>{let a=e(s<0?"left":"right",t,s*.06,0,s*.018);return a.rotation.y=s*.075,dm(a,s,i.proportions==="metric"),a});return n(1.7,(s,a)=>{r.forEach((o,l)=>{let c=.08+l*.23,h=jt(ft(a,c,c+.34));o.position.y=.04*h,o.rotation.x=-.2*h})})}function rp(i,t,e){let n=[],r=[],s=[];for(let[c,[h,u,p,f]]of t.entries())for(let g=0;g<4;g++){let d=[1,-1,-1,1][g],v=[1,1,-1,-1][g];for(let m=0;m<=6;m++){let _=(g+m/6)*Math.PI/2,y=d*(h/2-f)+f*Math.cos(_),M=v*(u/2-f)+f*Math.sin(_);if(n.push(y,p,M),s.push(.5+y/.2,.5+M/.14+p*.9),c){let x=g*7+m,S=c*28+x,R=c*28+(x+1)%28;r.push(S-28,S,R,R,R-28,S-28)}}}let l=new ee;l.setAttribute("position",new Ut(n,3)),l.setAttribute("uv",new Ut(s,2)),l.setIndex(r),l.computeVertexNormals(),pe(i,l,e)}function sp(i={}){let{stage:t,part:e,finish:n}=_e("dosirak",i),r=e("tray",t),s=he((v,m)=>{v.fillStyle="#ba944c",v.fillRect(0,0,m,m);for(let _=0;_<6200;_++){let y=(_*193+Math.floor(_/m)*31)%m,M=(_*139+Math.floor(_/m)*71)%m;v.fillStyle=_%5?"rgba(72,53,29,.20)":"rgba(231,208,165,.42)",v.fillRect(y,M,_%13===0?7:1.5,1)}}),a=St("#ffffff",{map:s,metalness:.67,roughness:.48,side:se});i.proportions!=="metric"&&(r.scale.y=1.08),rp(r,[[.002,.002,.002,6e-4],[.177,.109,.002,.014],[.184,.116,.007,.017],[.188,.12,.038,.017],[.19,.122,.04,.018],[.188,.121,.042,.017],[.184,.116,.039,.016],[.179,.111,.008,.015],[.002,.002,.006,6e-4]],a);let o=St("#eee5cc"),l=St("#f6edce");qt(r,.115,.035,.099,o,-.031,.025,0,20,9);for(let v=0;v<90;v++){let m=v*2.39996,_=Math.sqrt((v+.5)/90),y=qt(r,.0065,.003,.0038,o,-.031+.05*_*Math.cos(m),.026+.017*Math.sqrt(1-_*_*.84),.044*_*Math.sin(m),6,4);y.rotation.y=m}let c=St("#ffffff",{side:se,roughness:.52,vertexColors:!0}),h=["#963515","#b3421e","#c05927","#a9431b"],u=new Jt("#dc9454");for(let v=0;v<10;v++){let m=new We(.041,.022,4,2);m.rotateX(-Math.PI/2);let _=m.attributes.position,y=[],M=new Jt(h[v%h.length]);for(let S=0;S<_.count;S++){let R=_.getX(S),N=_.getZ(S),E=M.clone().lerp(u,Math.abs(N)<.001?.64:.08*(S%3));y.push(E.r,E.g,E.b),_.setXYZ(S,R,.004*Math.sin(R*160+v)+.004*Math.cos(N*210+v),N*(1+.14*Math.cos(R*350+v)))}m.setAttribute("color",new Ut(y,3)),m.computeVertexNormals();let x=pe(r,m,c,.048+.012*Math.sin(v*3),.024+.002*(v%4),-.035+.008*v);x.rotation.y=v*.71}let p=e("egg",r,-.03,.043,.022),f=qt(p,.078,.009,.059,l,0,0,0,20,8),g=f.geometry.attributes.position;for(let v=0;v<g.count;v++){let m=g.getX(v),_=g.getZ(v),y=Math.atan2(_,m),M=1+.062*Math.sin(5*y)+.047*Math.cos(3*y);g.setXYZ(v,M*m,g.getY(v),M*_)}f.geometry.computeVertexNormals(),qt(p,.027,.013,.026,"#e8a12d",-.004,.005,.002,16,7);let d=e("lid",r,.028,.047,-.054);return rp(d,[[.194,.126,-.004,.019],[.194,.126,.001,.019],[.188,.12,.005,.017],[.161,.093,.005,.014],[.158,.09,.004,.014],[.155,.087,.004,.013],[.152,.084,.007,.013],[.148,.08,.007,.012],[.002,.002,.007,6e-4]],a),d.rotation.y=-.08,n(2,(v,m)=>{let _=Ft(ft(m,.08,.43))*(1-Ft(ft(m,.62,.9)));d.position.set(.028+.064*_,.047+.053*_,-.054-.035*_),d.rotation.z=-.22*_,d.rotation.y=-.08-.18*_,p.position.y=.043+.01*jt(ft(m,.43,.61))})}var Kt=512,Hn=2*Math.PI,ne=i=>Math.max(0,Math.min(1,i)),dl=i=>i*i*(3-2*i),Oh=new Map;function ir(i,t,e){let n=Math.imul(i+37,1597334677)^Math.imul(t+73,3812015801)^Math.imul(e,1103515245);return n=Math.imul(n^n>>>16,2246822519),((n^n>>>13)>>>0)/4294967296}function ii(i,t,e,n,r){let s=i*e,a=t*n,o=Math.floor(s),l=Math.floor(a),c=dl(s-o),h=dl(a-l),u=(p,f)=>ir(((o+p)%e+e)%e,((l+f)%n+n)%n,r);return(u(0,0)*(1-c)+u(1,0)*c)*(1-h)+(u(0,1)*(1-c)+u(1,1)*c)*h}function rr(){let i=document.createElement("canvas");return i.width=i.height=Kt,i}var ws={timber:[.82,.0026,2,0],veneer:[.38,6e-4,.9,0],textile:[.88,8e-4,1.3,0],canvas:[.9,.0012,1.6,0],zinc:[.4,6e-4,1,.65],enamel:[.34,6e-4,1,.2],concrete:[.9,.0024,2.2,0],stone:[.88,.0028,2.4,0],glaze:[.18,5e-4,.75,.04],rubber:[.72,8e-4,1.15,0],bakelite:[.34,4e-4,.75,0],cabbage:[.32,9e-4,1.8,0],iron:[.62,.0018,2,.58]};function pm(i,t){let e=rr(),n=e.getContext("2d"),r=i.getContext("2d").getImageData(0,0,Kt,Kt).data,s=n.createImageData(Kt,Kt),a=s.data,o=(l,c)=>r[4*((c%Kt+Kt)%Kt*Kt+(l%Kt+Kt)%Kt)]/255;for(let l=0;l<Kt;l++)for(let c=0;c<Kt;c++){let h=o(c-1,l-1),u=o(c,l-1),p=o(c+1,l-1),f=o(c-1,l),g=o(c+1,l),d=o(c-1,l+1),v=o(c,l+1),m=o(c+1,l+1),_=p+2*g+m-(h+2*f+d),y=d+2*v+m-(h+2*u+p),M=-_*t,x=y*t,S=1,R=1/Math.hypot(M,x,S),N=4*(l*Kt+c);a[N]=Math.round((M*R*.5+.5)*255),a[N+1]=Math.round((x*R*.5+.5)*255),a[N+2]=Math.round((S*R*.5+.5)*255),a[N+3]=255}return n.putImageData(s,0,0),e}function fm(i){if(Oh.has(i))return Oh.get(i);let t=rr(),e=rr(),n=rr(),r=rr(),s=rr(),a=[t,e,n,r,s],o=a.map(p=>p.getContext("2d")),l=o.map(p=>p.createImageData(Kt,Kt)),c=Object.keys(ws).indexOf(i)+29;for(let p=0;p<Kt;p++)for(let f=0;f<Kt;f++){let g=f/Kt,d=p/Kt,v=ir(f,p,c),m=ii(g,d,6,8,c),_=ii(g,d,28,32,c+1),y=ii(g,d,96,88,c+2),M=ii(g,d,192,192,c+3),x=(m-.5)*.62+(_-.5)*.3+(y-.5)*.16+(M-.5)*.08,S=1-Math.min(1,Math.min(d,1-d)*15),R=1-Math.min(1,Math.min(g,1-g)*15),N=v-.5,E=1,z=.5,I=ws[i][0],C=0,P=153,B=126,J=94,V=ws[i][3];if(i==="timber"||i==="veneer"){let q=i==="timber"?g:d,X=i==="timber"?d:g,D=.03*Math.sin(Hn*X)+.014*Math.sin(Hn*(2*X+q)),Q=Math.exp(-((q-.4)**2/.012+(X-.43)**2/.009)),it=Math.pow(.5+.5*Math.sin(Hn*(q*(i==="veneer"?14:18)+18*D+.95*Q+.94*m)),3.5),T=ne((ii(q+D,X,128,6,c)-.7)*4.2);i==="timber"?(E=1.04-it*.2-T*.36+x*.52+N*.08,z=.46+.22*it-.32*T+.12*y,C=ne((m-.54)*2.2+S*.22)*.58,[P,B,J]=[122,126,82],I=ne(.76+.18*_-it*.06)):(E=1.03-it*.14-T*.08+x*.24+N*.04,z=.48+.12*it-.06*T+.06*y,C=ne((Math.max(S,R)*.65+_*.55-.92)*2.6)*.55,[P,B,J]=[206,166,112],I=ne(.38+.12*_+C*.22))}else if(i==="textile"||i==="canvas"){let q=i==="canvas"?1:1.25,X=.5+.5*Math.sin(f*Math.PI*.55*q),D=.5+.5*Math.cos(p*Math.PI*.55*q),Q=(X-.5)*(D-.5)*2,it=Math.sin(Hn*(3*g+.18*Math.sin(Hn*d)+m*.28));E=1.01+x*.3+Q*.1+N*.04+it*(i==="canvas"?.07:.04),z=.48+Q*.3+.12*y+it*.06,C=.14*m+.15*S,[P,B,J]=i==="canvas"?[176,158,125]:[195,180,148],I=ne(I+.1*(_-.5))}else if(i==="glaze"){let q=Math.sin(Hn*(d*34+.08*Math.sin(Hn*g)+.14*_)),X=ii(g,d,84,6,c+8);E=1.06+x*.46+q*.018+N*.04,C=ne((d-.66)*4.2)*ne((X*.48+y*.26+v*.26-.52)*6.5)*.55+ne((v+.34*y-1.26)*6)*.24,[P,B,J]=[186,168,142],I=ne(.38+.22*_+.35*C),z=.48+q*.03+X*.06+C*.14}else if(i==="rubber"){let q=Math.pow(.5+.5*Math.sin(Hn*(d*48+m*1.4)),12)*ne((y-.45)*3),X=ne((d-.68)*2.4+_*.6-.28);E=1.01+x*.36+N*.1,C=.3*X+.24*S*_+.12*q,[P,B,J]=[192,158,134],I=ne(.68+.22*_+.12*C),z=.48+.08*y+q*.06-.06*ne((.18-v)*4)}else if(i==="concrete"||i==="stone"){let q=ne((.24-v)*4.5)*(.5+.5*y),X=ii(g,d,24,4,c+5);E=1.07+x*.74+N*.2-.24*q-(i==="concrete"?.1*ne((X-.6)*3):0),C=ne((_+.45*m-.86)*2.1)*.45,[P,B,J]=i==="stone"?[108,112,72]:[132,120,94],z=.46+y*.2+.22*_-.34*q,I=ne(I+.1*(_-.5))}else if(i==="cabbage"){let q=Math.pow(.5+.5*Math.cos(Hn*(g*10+d*1.8+.28*m)),6),X=ne((_*.44+v*.34+m*.22-.57)*5);E=1.1+x*.46-.14*q,C=X*(.38+.58*(1-d)),[P,B,J]=[164,42,16],z=.34+.34*q+.22*y+.22*X,I=ne(.18+.22*_-.08*X)}else{let q=i==="iron"?.58:i==="zinc"?.74:i==="enamel"?.76:.9,X=ne((.48*_+.34*y+.18*v+.36*Math.max(S,R*.5)-q)*6),D=Math.pow(.5+.5*Math.sin(Hn*(g*68+d*4+.34*m)),18)*ne((_-.55)*3);if(E=1.02+x*(i==="bakelite"?.12:i==="enamel"?.18:i==="zinc"?.22:.32)+N*.04-D*.05,[P,B,J]=i==="bakelite"?[176,152,106]:i==="enamel"?[146,102,68]:[136,90,56],C=X*(i==="bakelite"?.22:.72),i==="enamel"){let it=ne((Math.max(S,R*.6)+y*.5-.94)*4.5)*(1-X);V=ne(.14+it*.86-X*.14),I=ne(I+.1*(_-.5)+X*.38-it*.14)}else i==="zinc"||i==="iron"?(V=ne(ws[i][3]*(1-X*.76)+D*.2),I=ne(I+.12*(_-.5)+X*.34-D*.1)):I=ne(I+.1*(_-.5)+C*.24);z=.48+.08*y+C*.18-D*.12}let w=4*(p*Kt+f),j=l[0].data,ot=l[1].data,nt=l[2].data,H=l[3].data,Z=l[4].data;j[w]=j[w+1]=j[w+2]=Math.round(Math.min(255,199*E)),j[w+3]=255,ot[w]=ot[w+1]=ot[w+2]=Math.round(255*ne(z)),ot[w+3]=255,nt[w]=nt[w+1]=nt[w+2]=Math.round(255*ne(I)),nt[w+3]=255,H[w]=P,H[w+1]=B,H[w+2]=J,H[w+3]=Math.round(255*ne(C)),Z[w]=Z[w+1]=Z[w+2]=Math.round(255*ne(V)),Z[w+3]=255}if(o.forEach((p,f)=>p.putImageData(l[f],0,0)),["enamel","rubber","zinc","bakelite","veneer","iron"].includes(i)){let p=o[3],f=o[1],g=o[2],d=o[4],v=i==="rubber"?70:28;for(let m=0;m<v;m++){let _=ir(m,2,c)*Kt,y=ir(m,3,c)*Kt,M=3+Math.pow(ir(m,4,c),2.8)*24,x=(ir(m,5,c)-.5)*M*.55,S=(N,E,z)=>{N.strokeStyle=E,N.lineWidth=z,N.beginPath(),N.moveTo(_,y),N.quadraticCurveTo(_+M*.45,y+x*.7+1.2,_+M,y+x),N.stroke()},R=.5+ir(m,6,c)*.75;S(p,i==="rubber"?"rgba(220,185,160,.28)":i==="enamel"?"rgba(210,196,170,.24)":"rgba(199,181,150,.26)",R),S(f,"rgba(80,80,80,.28)",R),(i==="enamel"||i==="zinc"||i==="iron")&&(S(g,"rgba(95,95,95,.35)",R),S(d,"rgba(220,220,220,.50)",R))}}let h=pm(e,ws[i][2]),u={albedo:t,relief:e,gloss:n,pigment:r,metal:s,normal:h};return Oh.set(i,u),u}function As(i,t,e=!1){let n=new Pn(i);return n.colorSpace=e?Oe:ni,n.anisotropy=8,n.wrapS=t?t.wrapS:ln,n.wrapT=t?t.wrapT:ln,t&&(n.repeat.copy(t.repeat),n.offset.copy(t.offset)),n}function Rt(i,t,{metalness:e,depth:n,flatShading:r,clearcoat:s,clearcoatRoughness:a,normalScale:o,age:l=0,fade:c=0}={}){let h=typeof i=="string"?new cn({color:i,flatShading:r??!1}):i,u=h;r!==void 0?u.flatShading=r:typeof i=="string"&&(u.flatShading=!1),(t==="glaze"||s!==void 0)&&(u=new Le({color:h.color.clone(),map:h.map??null,side:h.side,flatShading:r??!1,transparent:h.transparent,opacity:h.opacity,depthWrite:h.depthWrite,metalness:t==="glaze"?.04:h.metalness??0,clearcoat:s??(t==="glaze"?.88:.45),clearcoatRoughness:a??(t==="glaze"?.13:.22),ior:1.52,envMapIntensity:t==="glaze"?1.35:1.15}));let p=u.map,f=fm(t),g=rr(),d=g.getContext("2d");d.fillStyle="#"+u.color.getHexString(),d.fillRect(0,0,Kt,Kt),p&&d.drawImage(p.image,0,0,Kt,Kt);let v=d.getImageData(0,0,Kt,Kt),m=f.albedo.getContext("2d").getImageData(0,0,Kt,Kt).data;for(let y=0;y<v.data.length;y+=4){let M=m[y]/199;v.data[y]=Math.min(255,v.data[y]*M),v.data[y+1]=Math.min(255,v.data[y+1]*M),v.data[y+2]=Math.min(255,v.data[y+2]*M)}if(d.putImageData(v,0,0),d.drawImage(f.pigment,0,0),l>0||c>0){let y=d.getImageData(0,0,Kt,Kt),M=y.data,x=ne(l),S=ne(c),R=["iron","zinc","enamel"].includes(t),N=t==="veneer"||t==="timber",E=N?[200,167,122]:R&&t!=="enamel"?[122,111,98]:[239,230,207],z=R||N||t==="bakelite";for(let I=0;I<Kt;I++)for(let C=0;C<Kt;C++){let P=(I*Kt+C)*4,B=C/Kt,J=1-I/Kt,V=ii(B,J,18,12,67),w=z?ne((V-1+.25*x)*28):0,j=.35*x*ne(1-J/.2)*(.48+.52*V),ot=R?.3*x*ne((ii(B,J,56,3,92)-.6)*3):0,nt=.299*M[P]+.587*M[P+1]+.114*M[P+2],H=S?1+.06*(2*V-1):1;for(let Z=0;Z<3;Z++){let q=(M[P+Z]*(1-S)+nt*S)*H;q=q*(1-w)+E[Z]*w,q*=1-j*(1-[107,90,67][Z]/255),M[P+Z]=q*(1-ot)+[138,75,42][Z]*ot}}d.putImageData(y,0,0)}u.color.set(16777215),u.map=As(g,p,!0),u.bumpMap=As(f.relief,p),u.normalMap=As(f.normal,p);let _=o??(n?n*320:.65);return u.normalScale=new bt(_,_),u.roughnessMap=As(f.gloss,p),u.roughness=1,u.bumpScale=n??ws[t][1],["enamel","zinc","iron"].includes(t)?(u.metalnessMap=As(f.metal,p),u.metalness=e??(t==="enamel"?.58:t==="zinc"?.75:.68)):e!==void 0&&(u.metalness=e),u.userData.surface=t,u}function pl(i){let t=rr(),e=t.getContext("2d"),n=e.createImageData(Kt,Kt),r=n.data;for(let o=0;o<Kt;o++)for(let l=0;l<Kt;l++){let c=o/(Kt-1),h=l/(Kt-1)*2-1,u=l/Kt,p=o/Kt,f=ii(u,p,6,8,i+22),g=ii(u,p,32,38,i),d=ir(l,o,i),v=Math.abs(h+.035*Math.sin(c*9+i)),m=dl(ne((c-.67)/.07)),_=Math.pow(.5+.5*Math.cos(Hn*(v*3.1-c*6+.34*f)),8),y=ne((v-.35+.24*dl(ne((c-.52)/.16)))*16),M=.5+.5*Math.sin(Hn*(h*3.2+c*1.4+.42*f)),x=y*ne((f*.38+g*.24+M*.2+.26)*2.4-.54);x*=1-m*(.78+.2*g);let S=x*ne((d+.42*g-1.08)*4.5),R=ne((c-.7)/.3),N=[239+(125+44*R-239)*m,230+(154+30*R-230)*m,204+(60+30*R-204)*m],E=[158+30*f,42+18*g,23+10*g],z=1-.15*M**5*(.24+.76*c),I=4*(o*Kt+l);for(let C=0;C<3;C++){let P=N[C]*(.88+.15*g+.11*_);r[I+C]=Math.min(255,(P*(1-x)+E[C]*x)*(1-.28*S)*z)}r[I+3]=255}e.putImageData(n,0,0);let s=As(t,null,!0),a=Rt(new cn({map:s,side:se,flatShading:!1}),"cabbage",{clearcoat:.35,clearcoatRoughness:.38,normalScale:.78});return s.dispose(),a}function ap(i={}){let{stage:t,parts:e,part:n,finish:r}=_e("mompe",i),s=i.proportions!=="metric",a=Qd();a.wrapT=a.wrapS=ln,a.repeat.set(1.45,1.45);let o=Rt(St("#ffffff",{map:a,side:se,flatShading:!1}),"textile",{normalScale:.35,fade:.2}),l=Rt(St("#b83e64",{side:se,flatShading:!1}),"textile",{normalScale:.42}),c=Rt("#9a7751","timber",{normalScale:.65,flatShading:!0,age:.55,fade:.16}),h=Rt("#c49f72","timber",{normalScale:.4}),u=Rt("#b39a6d","canvas",{normalScale:.55}),p=Rt("#9f937d","stone",{flatShading:!0,normalScale:.65}),f=St("#7e894c",{roughness:.82});for(let[w,j]of[["L",-.64],["R",.64]]){let ot=n("post"+w,t,j),nt=Mt(ot,.072,.088,1.6,c,0,.8,0,9),H=nt.geometry.attributes.position;for(let X=0;X<H.count;X++){let D=H.getX(X),Q=H.getZ(X),it=1+.08*Math.sin(4*Math.atan2(Q,D)+H.getY(X)*3);H.setXYZ(X,D*it,H.getY(X),Q*it)}nt.geometry.computeVertexNormals();for(let X=0;X<5;X++){let D=X*2.4;qt(ot,.045,.064,.034,"#6f7a3c",.078*Math.sin(D),.07+X*.073,.078*Math.cos(D),7,4)}nt.rotation.z=j*.045,me(nt,.14);for(let[X,D,Q]of[[.68,1,.018],[1.06,-1,.016]])qt(ot,Q*2.1,Q*1.8,Q*2,"#7b5d40",D*.075,X,.012,10,6);let Z=-j*.045*.72;for(let X=0;X<3;X++){let D=pe(ot,new fi(.082,.014,10,24),u,Z,1.46+X*.024,0);D.rotation.x=Math.PI/2+(X-1)*.04}let q=Math.sign(j);de(ot,[[Z+q*.065,1.48,.042],[Z+q*.09,1.43,.056],[Z+q*.104,1.35,.04]],.0095,u,10,7),de(ot,[[Z+q*.055,1.46,.052],[Z+q*.075,1.4,.066],[Z+q*.084,1.33,.058]],.008,u,10,7);for(let X=0;X<6;X++){let D=X*Pt/6+(j<0?.2:.8),Q=.092+X%2*.024,it=qt(ot,.078+X%3*.02,.048+X%2*.016,.07,p,Q*Math.cos(D),.024,Q*Math.sin(D),7,4);it.rotation.y=D}for(let X=0;X<7;X++){let D=X*.85+(j<0?0:1.2),Q=.074*Math.cos(D),it=.074*Math.sin(D);It(ot,[Q,.01,it],[Q*1.45,.085+X%3*.026,it*1.45],.008,f,5,.001)}}let g=n("line",t,0,1.51),d=w=>-.133*(1-(w/.67)**2);for(let w of[0,Math.PI]){let j=Array.from({length:101},(ot,nt)=>{let H=-.67+1.34*nt/100,Z=H*8*Pt+w;return[H,d(H)+.005*Math.cos(Z),.005*Math.sin(Z)]});de(g,j,.006,u,120,5)}for(let w of[-.42,.4]){let j=d(w);It(g,[w,j,0],[w-.014,j-.028,.006],.0024,u,4,6e-4),It(g,[w,j,0],[w+.016,j-.024,-.005],.0024,u,4,6e-4)}let v=s?.24:.202,m=d(v),_=n("pants",g,v,m),y=xe(_,"waist",-v/(s?1.34:1),-.002);_.scale.set(s?1.34:1,s?1.36:1,1),e.pants.waist=y;let M=Es(y,[[-.052,.25,.086],[-.038,.258,.092],[-.022,.254,.088],[-.006,.26,.091],[.004,.248,.084]],l,40),x=Rt(St("#e3a7b9",{side:se}),"textile",{normalScale:.25}),S=Es(y,[[-.048,.23,.076],[-.002,.236,.078]],x,32),R=M.geometry.attributes.position;for(let w=0;w<R.count;w++){let j=Math.atan2(R.getX(w)/.248,R.getZ(w)/.09),ot=1+.042*Math.cos(j*24)+.012*Math.sin(j*9);R.setXYZ(w,R.getX(w)*ot,R.getY(w)+.004*Math.sin(j*12),R.getZ(w)*ot*(1-Ft((R.getY(w)+.052)/.056)*.94))}M.geometry.computeVertexNormals();let N=S.geometry.attributes.position;for(let w=0;w<N.count;w++)N.setZ(w,N.getZ(w)*(1-.94*Ft((N.getY(w)+.052)/.056)));S.geometry.computeVertexNormals();let E=[],z=[],I=.89,C=6,P=28;for(let[w,j]of[["L",-1],["R",1]]){let Z=function(q,X){let D=Ft((q-.14)/.42),Q=Ft((q-.78)/.22),it=Math.sin(Math.PI*Math.pow(q,.92)),T=.1+.065*it-.032*Q,A=.118+.05*D+.014*Math.sin(q*2.4),W=Math.sin(X),k=Math.cos(X),b=Math.cos(7*X+2*q+j*.6),L=(.018*(1-Ft(q/.3))+.018*Q+.01)*b+.006*Math.cos(4*X-5*q),Y=j*.125+W*.124,O=j*W<0?.72:1+.4*it*D,K=j*A+W*(T+L)*O,at=Y*(1-D)+K*D,tt=k*(.085+.055*it+L*(.5+.5*D))*(1-.36*Q),st=.008*Math.sin(6*X+q*7+j)*Math.sin(Math.PI*q);return[at,-.044-I*q+st,tt]},ot=[],nt=[],H=y;for(let q=0;q<C;q++){let X=j*.138,D=xe(H,"leg"+w+q,q?0:X,q?-I/C:-.044,0),Q=[],it=[],T=[];for(let k=0;k<4;k++){let b=(q+k/3)/C;for(let L=0;L<=P;L++){let Y=Math.PI+L*Pt/P,[O,K,at]=Z(b,Y);if(Q.push(O-X,K+.044+q*I/C,at),it.push(.5+O/.52+.035*Math.sin(2*Y),1+K/.56),k&&L){let tt=k*(P+1)+L;T.push(tt-P-2,tt,tt-P-1,tt-P-2,tt-1,tt)}}}let A=new ee;A.setIndex(T),A.setAttribute("position",new Ut(Q,3)),A.setAttribute("uv",new Ut(it,2)),A.computeVertexNormals();let W=pe(D,A,o);if(nt.push(W),W.frustumCulled=!1,q===C-1){let k=Es(D,[[0,.07,.054],[-.025,.073,.056],[-.05,.07,.054]],l,48);k.position.set(j*(.03+.014*Math.sin(2.4)),-I/C+.018,0);let b=k.geometry.attributes.position;for(let Y=0;Y<b.count;Y++){let O=Math.atan2(b.getX(Y),b.getZ(Y)),K=1+.055*Math.cos(O*22);b.setXYZ(Y,b.getX(Y)*K,b.getY(Y),b.getZ(Y)*K)}k.geometry.computeVertexNormals();let L=Mt(D,.06,.056,.03,x,j*(.03+.014*Math.sin(2.4)),-I/C+.002,0,20);L.scale.z=.78}ot.push(D),H=D}_["leg"+w]=ot,E.push(ot),z.push(nt)}let B=[];for(let[w,j]of[["L",-v],["R",v]]){let ot=n("pin"+w,g,j,m,0);for(let H of[-.009,.009]){let Z=xe(ot,"jaw",0,.026,0);w==="L"&&B.push(Z);let q=Lt(Z,.03,.122,.016,.003,h,0,-.001,H,2);q.rotation.x=H*7.5,we(Z,.026,.016,.004,"#8f6e49",0,-.042,H*.45)}let nt=Mt(ot,.012,.012,.036,"#7a7368",0,.026,.002,14);nt.rotation.z=Math.PI/2;for(let H of[-.017,.017])oe(ot,.012,.0025,"#635d53",H,.026,.002,16,6).rotation.y=Math.PI/2,de(ot,[[H,.034,.008],[H,.016,.014],[H,-.002,.01]],.0022,"#635d53",8,5)}function J(w){return De(ft(w,.12,.32))*(1-Ft(ft(w,.4,.64)))}let V=[.35,.3,.28,.25,.22,.2];return r(2.5,(w,j,ot)=>{let nt=J(j)-.07*jt(ft(j,0,.12)),H=De(ft(j,.24,.34))*(1-Ft(ft(j,.6,.83))),Z=ot?0:Math.min(1,w*3);g.rotation.x=.12*nt+.02*Z*Ge(w,.58),_.rotation.z=.49*H,E.forEach((D,Q)=>D.forEach((it,T)=>{let A=j-.06*T,W=J(A)-.07*jt(ft(A,0,.12));it.rotation.x=V[T]*W+(.05+.04*T)*W*Ge(j*2.5-T*.09,3)+.018*Z*Ge(w-T*.12+Q*.7,.57)}));let q=new F;z.forEach((D,Q)=>{for(let it=0;it<D.length-1;it++){let T=D[it].geometry.attributes.position,A=D[it+1].geometry.attributes.position,W=E[Q][it+1];W.updateMatrix();for(let k=0;k<=P;k++)q.fromBufferAttribute(A,k).applyMatrix4(W.matrix),T.setXYZ(3*(P+1)+k,q.x,q.y,q.z);T.needsUpdate=!0,D[it].geometry.computeVertexNormals(),D[it].geometry.computeBoundingSphere()}}),e.pinL.position.y=m+.06*H,e.pinL.rotation.z=.6*H;let X=.1*jt(ft(j,.83,.862));e.pinL.scale.set(1+X/2,1-X,1+X/2),B.forEach((D,Q)=>D.rotation.x=(Q?1:-1)*.35*H)})}function op(i={}){let{stage:t,parts:e,part:n,finish:r}=_e("walker-cart",i),s=n("body",t,0,.155),a=Rt("#a9a8a0","zinc",{age:.6,fade:.16,metalness:.46,normalScale:.3}),o=Rt("#8f8e86","iron",{age:.6,metalness:.5,normalScale:.35}),l=Rt("#433f3a","rubber",{normalScale:.4}),c=Rt("#855e42","rubber",{normalScale:.35}),h=Rt("#ad905e","zinc",{metalness:.65,normalScale:.25});function u(D,Q,it,T,A,W,k,b){let L=Math.min(.028,it*.42),Y=new Ze,O=Q/2-L,K=T/2-L;Y.moveTo(-O+L,-K),Y.lineTo(O-L,-K),Y.quadraticCurveTo(O,-K,O,-K+L),Y.lineTo(O,K-L),Y.quadraticCurveTo(O,K,O-L,K),Y.lineTo(-O+L,K),Y.quadraticCurveTo(-O,K,-O,K-L),Y.lineTo(-O,-K+L),Y.quadraticCurveTo(-O,-K,-O+L,-K);let at=new $e(Y,{depth:Math.max(.004,it-2*L),bevelEnabled:!0,bevelSize:L,bevelThickness:L,bevelSegments:4,curveSegments:6});at.rotateX(-Math.PI/2),at.translate(0,-it/2+L,0),at.computeVertexNormals();let tt=at.attributes.uv,st=at.attributes.position;for(let lt=0;lt<st.count;lt++)tt.setXY(lt,st.getX(lt)/Q+.5+.08*st.getY(lt)/it,.5+st.getZ(lt)/T);let $=new Xt(at,b);return $.position.set(A,W,k),$.name=D.name+"-upholstery",$.castShadow=$.receiveShadow=!0,D.add($),$}let p=he((D,Q)=>{D.fillStyle="#34426b",D.fillRect(0,0,Q,Q);let it=Q/256;for(let[T,A,W,k]of[[60,82,34,.18],[180,162,36,1.05],[220,44,24,.75],[46,214,28,1.45]]){D.save(),D.translate(T*it,A*it),D.rotate(k);let b=1.2*W*it;D.strokeStyle="#7a8656",D.lineWidth=3.2*it,D.beginPath(),D.moveTo(0,0),D.quadraticCurveTo(b*.65,b*.65,b*1.15,b*1.05),D.stroke(),D.fillStyle="#7c8856",D.beginPath(),D.ellipse(b*.92,b*.74,13*it,31*it,-.75,0,Pt),D.fill(),D.beginPath(),D.ellipse(b*.45,b*1.04,12*it,26*it,.35,0,Pt),D.fill(),D.fillStyle="#b9ab8a";for(let L=0;L<5;L++)D.rotate(Pt/5),D.beginPath(),D.ellipse(0,-b*.5,b*.42,b*.48,0,0,Pt),D.fill();D.fillStyle="#8d8063",D.beginPath(),D.arc(0,0,6.2*it,0,Pt),D.fill(),D.restore()}},512),f=Rt(St("#ffffff",{map:p}),"canvas",{normalScale:.42,fade:.2}),g=Rt("#2b334f","canvas",{normalScale:.35});for(let D of[-.188,.206])Lt(s,.472,.258,.018,.006,f,0,.167,D,2);for(let D of[-.228,.228])Lt(s,.018,.258,.396,.006,f,D,.167,.009,2);we(s,.462,.018,.402,g,0,.042,.009),we(s,.438,.01,.378,"#3a415b",0,.052,.009);let d=n("basketContents",s,0,.058,.009),v=Rt("#8da356","cabbage",{normalScale:.55});qt(d,.18,.13,.15,v,-.09,.075,-.06,14,10);let m=Mt(d,.04,.034,.18,"#ece5ce",.08,.055,-.08,16);m.rotation.z=1.18,m.rotation.y=.3;let _=Mt(d,.04,.028,.045,"#7da350",.015,.082,-.06,14);_.rotation.z=1.18,_.rotation.y=.3,Lt(d,.16,.09,.13,.01,Rt("#b99768","canvas",{normalScale:.6}),.09,.05,.07,2),Lt(d,.15,.055,.12,.014,Rt("#8f4a53","textile",{normalScale:.5}),-.08,.035,.09,2);let y=new Le({color:"#c43928",roughness:.28,clearcoat:.55}),M=new Le({color:"#df6d26",roughness:.32,clearcoat:.45});qt(d,.075,.072,.075,y,-.08,.09,.09,12,8),qt(d,.072,.07,.072,y,-.01,.085,.11,12,8),qt(d,.068,.056,.068,M,.07,.105,.06,12,8);for(let D of[-.24,.24]){let Q=Lt(s,.018,.142,.235,.007,f,D,.146,.015,2);Q.rotation.z=Math.sign(D)*.05,de(s,[[D,.215,-.105],[D+.006*Math.sign(D),.211,0],[D,.215,.135]],.006,f,10,6)}let x=n("lid",s,0,.304,-.194);u(x,.496,.062,.436,0,0,.212,f),Lt(x,.44,.012,.38,.003,g,0,-.027,.212,1),It(x,[-.2,-.028,.025],[.2,-.028,.025],.009,o,10),Lt(x,.046,.078,.016,.004,c,0,-.022,.432,2),Mt(x,.01,.01,.01,h,0,-.038,.441,14).rotation.x=Math.PI/2;for(let D of[-.248,.248])It(s,[D,0,.218],[D,.592,-.198],.0145,a,12),It(s,[D,0,-.22],[D,.246,.174],.0135,a,12),Lt(s,.028,.028,.028,.004,o,D,.244,.172,2),It(s,[D,.018,-.252],[D,.018,.244],.0145,a,12),Lt(s,.034,.034,.034,.005,o,D,.018,.22,2),Lt(s,.032,.032,.032,.005,o,D,.018,-.216,2);for(let D of[-.21,.228])It(s,[-.248,.034,D],[.248,.034,D],.0145,a,12);let S=n("handle",s);de(S,[[-.248,.018,-.216],[-.242,.31,-.135],[-.236,.645,-.238],[-.19,.69,-.245],[0,.69,-.245],[.19,.69,-.245],[.236,.645,-.238],[.242,.31,-.135],[.248,.018,-.216]],.0165,a,44,12);for(let D of[-.108,.108])It(S,[D-.088,.69,-.245],[D+.088,.69,-.245],.025,l,16),oe(S,.025,.003,l,D-.086,.69,-.245,16,8).rotation.y=Math.PI/2,oe(S,.025,.003,l,D+.086,.69,-.245,16,8).rotation.y=Math.PI/2;let R=u(S,.416,.172,.05,0,.498,-.174,f);R.rotation.x=-.16;for(let D of[-.222,.222]){Lt(S,.038,.092,.048,.006,o,D,.492,-.186,2);let Q=Mt(S,.012,.012,.014,o,D*1.08,.492,-.186,8);Q.rotation.z=Math.PI/2}let N=Rt("#79786f","textile");for(let D of[-1,1])de(s,[[D*.232,.043,.202],[D*.236,.102,.208],[D*.236,.268,.208],[D*.228,.292,.203]],.004,N,10,6);let E=Rt("#6a655c","rubber",{age:.32}),z=[];for(let[D,Q,it,T]of[["FL",-.244,.224,!0],["FR",.244,.224,!0],["BL",-.248,-.214,!1],["BR",.248,-.214,!1]]){let A=T?.08:.105,W=n("wheel"+D,t,Q,A,it),k=xe(W,"spin");if(W.spin=k,T){Mt(W,.026,.026,.022,o,0,.095,-.018,16);for(let O of[-1,1])It(W,[O*.028,0,0],[O*.024,.086,-.018],.0095,a,8);Lt(W,.064,.015,.034,.004,a,0,.085,-.018,2)}else for(let O of[-1,1])It(W,[O*.027,0,0],[O*.023,.082,0],.0095,a,8);let b=Mt(k,A,A,T?.044:.05,E,0,0,0,28);b.material=[E,l,l],b.rotation.z=Math.PI/2;let L=Mt(k,A*.56,A*.56,T?.048:.054,"#635f56",0,0,0,20);L.rotation.z=Math.PI/2,Mt(k,.019,.019,T?.056:.062,h,0,0,0,14).rotation.z=Math.PI/2;let Y=T?4:5;for(let O=0;O<Y;O++){let K=O*Pt/Y;for(let at of[-1,1])It(k,[at*.025,0,0],[at*.025,A*.56*Math.cos(K),A*.56*Math.sin(K)],.0058,"#7f796d",6)}z.push({swivel:W,R:A})}let I=n("bundle",x,0,.03,.215),C=he((D,Q)=>{D.fillStyle="#b08f63",D.fillRect(0,0,Q,Q),D.fillStyle="#6f6a3a";for(let it=0;it<Q;it+=Q/7)D.fillRect(it,0,3,Q),D.fillRect(0,it,Q,3),D.fillRect(it+7,0,1,Q),D.fillRect(0,it+7,Q,1);D.fillStyle="rgba(155,134,98,.18)";for(let it=0;it<Q;it+=4)D.fillRect(0,it,Q,1.3)},512);C.center.set(.5,.5),C.rotation=.36;let P=Rt(St("#ffffff",{map:C}),"canvas",{normalScale:.35,flatShading:!0,fade:.16}),B=i.proportions==="metric"?.345:.365,J=qt(I,B,.19,.278,P,0,.084,0,14,9),V=J.geometry.attributes.position;for(let D=0;D<V.count;D++){let Q=V.getX(D),it=V.getY(D),T=V.getZ(D),A=Math.atan2(T,Q),k=1+(.1*Math.cos(7*A+it*2.8)+.045*Math.sin(11*A))*(.42+.58*it)+.075*Math.sin(Q*17+it*11+T*5);V.setXYZ(D,Q*k,it*(1-.08*Math.max(0,it)),T*k)}J.geometry.computeVertexNormals();let w=qt(I,.076,.052,.068,P,0,.165,.004,16,10);w.rotation.y=.22;for(let D of[-1,1]){let Q=qt(I,.09,.024,.07,P,D*.051,.17,-.01,18,10);Q.rotation.z=D*.16,Q.rotation.y=-D*.34,Q.rotation.x=-.08,de(I,[[D*.018,.142,.016],[D*.062,.122,.052],[D*.104,.088,.076]],.008,P,10,6)}let j=e.onions=[],ot=St("#f3efd8",{roughness:.58}),nt=St("#e8e7c5",{roughness:.55}),H=St("#8fb053",{roughness:.5}),Z=St("#486830",{roughness:.48}),q=St("#d8ceb0",{roughness:.75});for(let D=0;D<3;D++){let Q=xe(I,"onion"+D,.009,.159,.012-D*.012),it=[0,0,0],T=qt(Q,.03,.024,.024,ot,it[0],it[1],it[2],12,8);T.rotation.z=.45;for(let k=0;k<7;k++){let b=k*Pt/7,L=.0075;de(Q,[[it[0]-.008,it[1]-.004,it[2]],[it[0]-.026,it[1]-.012+.006*Math.sin(b),it[2]+L*Math.cos(b)],[it[0]-.044,it[1]-.022+.008*Math.cos(b),it[2]+L*1.3*Math.sin(b)]],.0014,q,6,5)}let A=[.065,.034,-.005],W=[.105,.054,-.008];It(Q,it,A,.0105,nt,12,.0115),It(Q,A,W,.01,H,12,.0105);for(let k=0;k<3;k++){let b=(k-1)*.012,L=(k-1)*.013,Y=[.225+D*.012+k*.008,.105+D*.018+b,-.018+L];It(Q,W,Y,.0095,Z,10,.004),qt(Q,.005,.006,.006,"#2d421d",Y[0],Y[1],Y[2],6,4)}j.push(Q)}function X(D){return D<.1?D*D/(2*.1*(1-.1)):D>1-.1?1-(1-D)**2/(2*.1*(1-.1)):(D-.1/2)/(1-.1)}return r(2,(D,Q)=>{let it=-.03*Ft(ft(Q,0,.1))+1.03*Ts(ft(Q,.1,.4))-X(ft(Q,.7,.95)),T=De(ft(Q,.4,.43))*(1-Ft(ft(Q,.45,.57))),A=jt(ft(Q,.22,.31))+.55*jt(ft(Q,.31,.4)),W=.025*A,k=-.248;t.rotation.order="ZXY",t.rotation.z=W,t.rotation.x=.08*T;let b=t.rotation.x,L=.224,Y=L*Math.sin(b);t.position.set(k*(1-Math.cos(W))-Y*Math.sin(W),-k*Math.sin(W)+Y*Math.cos(W)+.008*A,it+L*(1-Math.cos(b)));let O=ft(Q,.43,.69);z.forEach(({swivel:tt,R:st},$)=>{tt.spin.rotation.x=it/st,$<2&&(tt.rotation.y=($?1:-1)*.25*De(ft(Q,.4,.43))*yn(O,3,4)*(1-Ft(O)))});let K=De(ft(Q,.4,.44))*(1-Ft(ft(Q,.44,.51)));x.rotation.x=-.45*K-.12*jt(ft(Q,.51,.57))-.04*jt(ft(Q,.57,.62)),d.rotation.z=.035*A;let at=De(ft(Q,.4,.43))*yn(O,2.5,4)*(1-Ft(O));j.forEach(tt=>{tt.rotation.y=-.9*at})})}function Bh(i,t=1){let n=document.createElement("canvas");n.width=n.height=512;let r=n.getContext("2d"),s=r.createImageData(512,512),a=s.data,o=h=>Math.max(0,Math.min(1,h));for(let h=0;h<512;h++)for(let u=0;u<512;u++){let p=h/511,f=u/511*2-1,g=Math.sin(p*18+f*5+i)*.5+.5,d=o(1-Math.abs(f)/(.66-.36*p)),v=o((p-.16)*1.5)*o(Math.abs(f)*1.35+.24*g-.36)*1.45,m=o((p-.35)*2)*(1-d*.62),_=245-10*m+5*d,y=234-14*m*t+8*d,M=182-72*m*t+30*d,x=156+32*g,S=24+16*g,R=10,N=Math.min(.9,v*(.95-.25*t)),E=1-.15*Math.pow(Math.sin(f*15+p*10+i)*.5+.5,4),z=4*(h*512+u);a[z]=Math.min(255,(_*(1-N)+x*N)*E),a[z+1]=Math.min(255,(y*(1-N)+S*N)*E),a[z+2]=Math.min(255,(M*(1-N)+R*N)*E),a[z+3]=255}r.putImageData(s,0,0);let l=new Pn(n);l.colorSpace=Oe;let c=Rt(new cn({map:l,side:se,flatShading:!1}),"cabbage",{clearcoat:.55,clearcoatRoughness:.22,normalScale:.52});return l.dispose(),c}function lp(i={}){let{root:t,stage:e,parts:n,part:r,finish:s}=_e("kimchi",i),a=r("core",e,0,.029),o=n.leaves=[];i.proportions!=="metric"&&a.scale.set(1,1.03,1.02);let l=St("#efe3bd",{roughness:.4}),c=St("#f5e59c",{roughness:.34,side:se}),h=new Le({color:"#a61b0a",roughness:.45,clearcoat:.35,clearcoatRoughness:.14}),u=new Le({color:"#eab082",roughness:.28,clearcoat:.55}),p=new Le({color:"#43642a",roughness:.34,clearcoat:.42}),f=St("#f2e6c8",{roughness:.45}),g=St("#e6cfa0",{roughness:.5}),d=xe(a,"innerCore",.015,0,0),v=Mt(d,.011,.034,.16,l,.085,0,0,18);v.rotation.z=-Math.PI/2,qt(d,.135,.046,.048,c,.125,0,0,18,10),qt(a,.052,.056,.058,"#dfd0ac",.027,0,0,18,10);let m=qt(a,.012,.049,.051,"#cbb58b",.007,0,0,18,8);m.rotation.x=.18;let _=he((H,Z)=>{let q=Z/256;H.fillStyle="#cba66f",H.fillRect(0,0,Z,Z);for(let X=0;X<10;X++){H.beginPath();for(let D=0;D<=80;D++){let Q=D*Pt/80,it=Z*(.1+X*.038+.014*Math.sin(5*Q+X)+.008*Math.sin(11*Q)),T=Z*.5+it*Math.cos(Q),A=Z*.5+it*Math.sin(Q);D?H.lineTo(T,A):H.moveTo(T,A)}H.strokeStyle=X%3?"rgba(155,104,54,.48)":"rgba(242,218,168,.84)",H.lineWidth=(1.8+X%3)*q,H.stroke()}for(let X=0;X<2400;X++){let D=X*197%2411/2411*Z,Q=(X*603+X*X*19)%2411/2411*Z;H.fillStyle=X%4?"rgba(242,214,158,.45)":"rgba(128,84,38,.42)",H.fillRect(D,Q,1.5*q,2*q)}},512),y=pe(a,new Zi(1,24),St("#ffffff",{map:_}),.0012,0,0);y.rotation.y=-Math.PI/2,y.scale.set(.025,.024,1);let M=Bh(1,1.15),x=[Bh(3,.95),Bh(9,.85)],S=[pl(7),pl(11),pl(15)],R=[],N=[];function E(H,Z,q,X,D,Q,it,T,A=0){for(let W=0;W<Z;W++){let tt=function(ht,gt){let Tt=Math.sin(ht*Math.PI*.8)+.1*Math.pow(ht,2),vt=Y?Ft((ht-.7)/.3):0,yt=.004*Math.max(0,1-Math.abs(gt)/.2)+.3*L*Math.sin(.25)*vt+(1+.15*vt)*(.026+.046*Tt)*X*(1-A*Math.pow(ht,3)),mt=b+gt*(.54+.44*Math.sin(ht*2.1))+.2*Math.sin(ht*3+W)*ht,_t=X<.9?.55:1,Ct=((.0014+.0075*ht*ht)*Math.sin(ht*22+W*1.3+gt*4)*Math.pow(Math.abs(gt),1.3)+.0018*Math.sin(gt*9+ht*14+W))*_t;return[L*ht-.01*Math.pow(Math.abs(gt),2)+.006*Math.cos(gt*6+W)*ht*ht,Math.max(-.027,(yt+Ct)*Math.cos(mt)+.04*Math.sin(Math.PI*ht*.88)+.003*Math.sin(ht*5+W)),(yt+Ct)*Math.sin(mt)]},k=xe(a,H+W,.015,0,0);T.push(k);let b=W*Pt/Z+D,L=q+.014*Math.sin(W*7.3),Y=H==="leaf";R.push({leaf:k,a:b,spread:X*.45});let O=[],K=[],at=[];Y&&Math.cos(b)>-.3&&N.push({leaf:k,point:new F(...tt(.8,.38))});let st=16,$=10;for(let ht=0;ht<=st;ht++)for(let gt=0;gt<=$;gt++){let Tt=ht/st,vt=(gt-$/2)/($/2);if(O.push(...tt(Tt,vt)),at.push(gt/$,1-Tt),ht&&gt){let ut=ht*($+1)+gt;K.push(ut-$-2,ut-$-1,ut,ut-$-2,ut,ut-1)}}let lt=new ee;lt.setAttribute("uv",new Ut(at,2)),lt.setIndex(K),lt.setAttribute("position",new Ut(O,3)),lt.computeVertexNormals(),pe(k,lt,Q[W%Q.length]);for(let ht=0;ht<it;ht++){let gt=.26+ht/Math.max(1,it)*.56,Tt=(ht%2?1:-1)*(.12+ht%3*.17),vt=tt(gt,Tt),ut=tt(Math.min(.95,gt+.13),Tt*.72),yt=qt(k,.048,.011,.024,h,(vt[0]+ut[0])*.5,vt[1]*.89,vt[2]*.89,7,5);if(yt.rotation.x=b,ht%2===0){let mt=ut[0]-vt[0],_t=(ut[1]-vt[1])*.9,Ct=(ut[2]-vt[2])*.9,Gt=Lt(k,Math.hypot(mt,_t,Ct),.005,.006,.001,u,(vt[0]+ut[0])*.5,vt[1]*.9,vt[2]*.9,1);Gt.rotation.z=Math.atan2(_t,mt),Gt.rotation.y=-Math.atan2(Ct,mt)}else It(k,[vt[0],vt[1]*.89,vt[2]*.89],[vt[0]+.022,vt[1]*.89,vt[2]*.89],.0034,p,6),qt(k,.0048,.0036,.0045,f,vt[0]+.009,vt[1]*.88,vt[2]*.88,5,3);qt(k,.0028,.0018,.0026,g,ut[0],ut[1]*.89,ut[2]*.89,4,3)}}}let z=n.budLeaves=[];E("budLeaf",5,.175,.34,.4,[M],1,z,.25);let I=n.heartLeaves=[];E("heartLeaf",7,.238,.56,.24,x,2,I,.12);let C=n.midLeaves=[];E("midLeaf",9,.278,.74,.18,x,4,C,.06),E("leaf",10,.314,1.07,0,S,4,o,0);let P=r("seasoningBits",a);for(let H=0;H<24;H++){let Z=H*2.38,q=.22+.64*(H*13%23)/23,X=.028+.045*Math.sin(q*Math.PI*.86)-.01*q*q,D=Math.max(-.02,.04*Math.sin(Math.PI*q*.88)+X*Math.cos(Z)),Q=X*Math.sin(Z);if(H%4===0)It(P,[q*.31+.016,D,Q],[q*.31+.038,D+.004,Q+.005],.0034,p,6);else if(H%4===2){let it=Lt(P,.034,.0055,.0065,.0012,u,q*.31+.026,D*1.01,Q*1.01,1);it.rotation.y=-Z*.25,it.rotation.z=.15*Math.cos(Z)}else qt(P,.0065,.0045,.0055,h,q*.31+.02,D*1.02,Q*1.02,6,4)}let B=St("#9e1f0c",{roughness:.48,transparent:!0,opacity:.85});for(let[H,Z,q]of[[.025,.04,.036],[.072,-.043,.044],[-.01,-.012,.032]]){let X=Mt(t,q,q,.002,B,H,.001,Z,18),D=X.geometry.attributes.position;for(let Q=0;Q<D.count;Q++){let it=D.getX(Q),T=D.getZ(Q),A=Math.atan2(T,it),W=.93+.12*Math.cos(3*A+q*90)+.05*Math.sin(5*A);D.setXYZ(Q,it*W,D.getY(Q),T*W)}X.geometry.computeVertexNormals(),X.scale.z=.7}let J=1.6,V=9.8;function w(H){if(H<.15)return-.3*Ft(ft(H,0,.15));if(H<.55)return-.3+1.9*De(ft(H,.15,.55));let Z=ft(H,.55,.95);return 1.6*yn(Z,3,5)*(1-Ft(Z))}function j(H){e.rotation.y=w(H);let Z=De(ft(H,.16,.54))*(1-Ft(ft(H,.54,.9)));for(let{leaf:q,a:X,spread:D}of R){let Q=Math.cos(X),it=Math.sin(X),T=Z*D*(Q<0?.2:1);q.rotation.z=T*Math.max(0,Q),q.rotation.y=-T*(Q<0&&Math.abs(it)<.25?.35:it)}}let ot=Array.from({length:14},(H,Z)=>{let q=xe(t,"flake"+Z,0,.003,0),X=h.clone();return X.transparent=!0,X.depthWrite=!1,qt(q,.0085,.0045,.007,X,0,0,0,7,4),q.visible=!1,{g:q,material:X,onset:.21+Z*.009,fadeEnd:.9+Z*.0036}}),nt=s(J,(H,Z)=>{j(Z);for(let q of ot){let{g:X,material:D,onset:Q,fadeEnd:it,origin:T,velocity:A,impact:W,rebound:k}=q;if(X.visible=!!T&&Z>=Q&&Z<it,D.opacity=X.visible?1-Ft(ft(Z,.85,it)):0,!X.visible)continue;let b=(Z-Q)*J,L=Math.max(0,b-W),Y=Math.min(L,2*k/V),K=Math.min(b,W)+.28*Y;X.position.copy(T).addScaledVector(A,K);let tt=L>0&&Y>=2*k/V?1:0;X.scale.set(1+.35*tt,1-.68*tt,1+.35*tt),X.position.y=L>0?.00225*X.scale.y+k*Y-.5*V*Y**2:T.y+A.y*b-.5*V*b**2}});return ot.forEach((H,Z)=>{let{point:q,leaf:X}=N[Z%N.length];function D(T){return j(T),t.updateMatrixWorld(!0),q.clone().applyMatrix4(X.matrixWorld)}let Q=1e-4;H.origin=D(H.onset),H.velocity=D(H.onset+Q).sub(H.origin).divideScalar(Q*J),H.velocity.y+=.56+.08*(Z%4);let it=H.velocity.y;H.impact=(it+Math.sqrt(it*it+2*V*(H.origin.y-.00225)))/V,H.rebound=.28*(V*H.impact-it)}),nt.update(0),nt}function cp(i={}){let{stage:t,part:e,finish:n}=_e("tiller",i),r=Rt("#4d7344","enamel",{age:.7,fade:.18,flatShading:!0,metalness:.36,normalScale:.35}),s=Rt("#7d7768","iron",{metalness:.55,normalScale:.42}),a=Rt("#685942","rubber",{age:.7,normalScale:.36}),o=Rt("#433c32","rubber",{normalScale:.34}),l=Rt("#8f6142","iron",{metalness:.3,normalScale:.45}),c=i.proportions!=="metric",h=e("chassis",t,0,c?.345:.325);me(Lt(h,.35,.13,.7,.014,r,0,.055,.28,2),.14);let u=qt(h,.37,.32,.48,"#5f6b4a",0,.04,.07,16,8);It(h,[-.36,0,0],[.36,0,0],.058,s,16);for(let V of[-.15,.15])It(h,[V,-.005,.58],[V,.01,.72],.017,s,10);de(h,[[-.15,.006,.705],[-.12,-.052,.725],[.12,-.052,.725],[.15,.006,.705]],.016,s,12,8);let p=e("engine",h,0,c?.28:.19,c?.46:.6);c&&p.scale.set(1.22,1.25,1.12),me(Lt(p,.34,.27,.41,.015,o,0,.075,.02,2),.12),Lt(p,.356,.217,.383,.004,"#2b2822",0,.071,.01,1);for(let V=0;V<6;V++)Lt(p,.4,.014,.39,.004,s,0,-.024+V*.036,.01,1);let f=Lt(p,.4,.145,.44,.032,r,0,.272,.012,3);me(f,.12),Mt(p,.056,.064,.026,s,0,.356,.05,8),Lt(p,.22,.085,.17,.014,s,0,.296,-.12,2);let g=e("radiator",p,0,.12,.305);me(Lt(g,.4,.375,.2,.016,r,0,0,0,3),.1),Mt(g,.05,.05,.04,s,0,.201,0,12),Lt(g,.365,.325,.022,.005,s,0,-.006,.098,2),we(g,.325,.285,.016,"#2b2822",0,-.006,.1),Mt(g,.115,.115,.014,"#1c1a16",0,-.006,.104,20).rotation.x=Math.PI/2;for(let V=0;V<8;V++)we(g,.01,.282,.01,s,(V-3.5)*.041,-.006,.112);for(let V=0;V<9;V++)we(g,.32,.009,.008,"#7b7160",0,(V-4)*.032,.114);for(let V of[-.162,.162])for(let w of[-.148,.148])Mt(g,.01,.01,.012,s,V,w,.11,6).rotation.x=Math.PI/2;let d=e("flywheel",p,.295,.068,.045);d.rotation.y=Math.PI/2,oe(d,.25,.028,s,0,0,0,32,10);for(let V=0;V<6;V++){let w=V*Pt/6;It(d,[0,0,0],[.244*Math.cos(w),.244*Math.sin(w),0],.018,s,8,.013)}Mt(d,.06,.06,.074,l,0,0,0,16).rotation.x=Math.PI/2,Mt(d,.028,.028,.092,s,0,0,0,6).rotation.x=Math.PI/2;let v=e("belt",p,d.position.x,d.position.y,d.position.z),m=(.075-p.position.z)/p.scale.z-d.position.z,_=.25*.9,y=.086,M=.12,x=Math.hypot(M,m),S=Math.atan2(M,-m),R=Math.asin((_-y)/x),N=Mt(v,y,y,.07,s,.031,M,m,18);N.rotation.z=Math.PI/2;let E=oe(v,_,.011,s,.036,0,0,36,6);E.rotation.y=Math.PI/2;for(let V of[.033,.055]){let w=[];for(let[nt,H,Z,q,X]of[[0,0,_,S-R,Math.PI+S+R],[M,m,y,Math.PI+S+R,Pt+S-R]])for(let D=0;D<=14;D++){let Q=q+(X-q)*D/14;w.push(new F(V,nt+Z*Math.cos(Q),H+Z*Math.sin(Q)))}let j=new $i;w.forEach((nt,H)=>j.add(new Di(nt,w[(H+1)%w.length])));let ot=new Xt(new kn(j,72,.008,6,!0),o);ot.castShadow=!0,v.add(ot)}let z=e("exhaust",p,.148,.18,-.185);de(z,[[0,.02,.04],[0,.09,0],[0,.16,-.01]],.036,s,10,12),Mt(z,.042,.046,.28,s,0,.2,-.01,18),Mt(z,.046,.048,.1,l,0,.18,-.01,18),oe(z,.039,.005,s,0,.34,-.01,20,8).rotation.x=Math.PI/2,Mt(z,.034,.034,.012,"#191714",0,.338,-.01,18),c&&(z.scale.y=1.24);let I=e("exhaustCap",z,0,.35,-.038);Mt(I,.024,.062,.028,s,0,.018,.028,16),Lt(I,.014,.012,.038,.002,s,0,-.002,.018,1);for(let V of[-1,1])It(I,[V*.022,-.01,.028],[V*.022,.012,.028],.005,s,6);let C=e("handlebars",h,0,.108,-.01);c&&C.scale.set(1.02,1.06,.82);for(let V of[-1,1]){let w=[[V*.12,0,0],[V*.18,.12,-.28],[V*.245,.35,-.72],[V*.281,.63,-1.16],[V*.293,.7,-1.33]];de(C,w,.028,r,24,10),It(C,w.at(-1),[V*.298,.73,-1.43],.036,o,16);for(let ot=0;ot<4;ot++)oe(C,.036,.004,o,V*(.294+ot*.001),.708+ot*.007,-1.35-ot*.022,16,6).rotation.x=1.25;Lt(C,.044,.044,.048,.006,s,V*.282,.63,-1.18,2),It(C,[V*.282,.618,-1.18],[V*.29,.57,-1.38],.012,s,8),de(C,[[V*.282,.612,-1.18],[V*.25,.36,-.93],[V*.18,.16,-.45],[V*.13,.04,-.1]],.006,o,16,6);let j=Lt(C,.058,.078,.6,.008,r,V*.176,.185,-.39,2);j.rotation.x=.46,j.rotation.y=-V*.12}if(It(C,[-.195,.225,-.46],[.195,.225,-.46],.015,r,10),It(C,[0,.077,-.21],[0,.36,-.34],.01,s,10),qt(C,.048,.048,.048,o,0,.36,-.34,14,8),c){let V=qt(h,.42,.33,.64,r,0,.26,-.04,18,10);V.rotation.x=-.27,It(h,[.08,.36,-.12],[.1,.65,-.3],.011,s,10),Lt(h,.042,.054,.032,.008,"#b2553a",.1,.65,-.3,2)}for(let[V,w]of[["L",-1],["R",1]]){let j=e("wheel"+V,t,w*(c?.358:.342),c?.395:.3155);j.rotation.y=Math.PI/2,j.scale.set(c?1.38:1.12,c?1.38:1.12,c?1.14:1);let ot=ce(j,[[.142,-.072],[.176,-.095],[.25,-.092],[.274,-.066],[.278,.066],[.25,.092],[.176,.095],[.142,.072]],o,32);ot.rotation.x=Math.PI/2,Mt(j,.154,.154,.044,r,0,0,0,28).rotation.x=Math.PI/2,oe(j,.164,.022,r,0,0,w*.014,28,8),Mt(j,.074,.084,.114,r,0,0,0,8).rotation.x=Math.PI/2;for(let nt=0;nt<6;nt++){let H=nt*Pt/6;Mt(j,.013,.013,.026,s,.106*Math.cos(H),.106*Math.sin(H),w*.028,6).rotation.x=Math.PI/2}for(let nt=0;nt<16;nt++){let H=nt*Pt/16,Z=nt%2?1:-1,q=Lt(j,.042,.016,.092,.005,a,.27*Math.sin(H),.27*Math.cos(H),Z*.036,2);q.rotation.z=-H,q.rotateY(Z*.48)}}let P=[];for(let V=0;V<6;V++){let w=xe(z,"puff"+V,0,.35),j=St(["#2e2b27","#47433c","#605b53","#787369","#8f8a80","#3a3631"][V],{transparent:!0,depthWrite:!1});if(V<5){let ot=oe(w,.059,.015,j,0,0,0,16,6);ot.rotation.x=Math.PI/2}else for(let[ot,nt,H,Z]of[[0,0,0,.13],[.06,.04,.02,.095],[-.05,.03,-.02,.09],[.01,-.03,.05,.085]])qt(w,Z,Z*.9,Z,j,ot,nt,H,12,8);P.push([w,j])}let B=[.2,.298,.396,.494,.592,.69],J=p.position.y;return n(2.5,(V,w)=>{let j=ft(w,.08,.2),ot=ft(w,.2,.69),nt=ft(w,.69,.85),H=Pt*4*(.06*j**2+.49*ot+.16*(nt-.5*nt**2))/.63;d.rotation.z=(w<.85?H:0)-.6*jt(ft(w,0,.08));let Z=j*(1-nt);p.position.y=J+.004*Z*Ge(w,35),C.rotation.x=.02*Z*Ge(w,35);let q=B.reduce((D,Q)=>D+jt(ft(w,Q,Q+.048)),0);p.rotation.x=.02*q;let X=ft(w,.69,.88);h.rotation.x=.05*Ft(ft(w,.68,.69))*yn(X,2,5)*(1-Ft(X)),I.rotation.x=-.5*q,P.forEach(([D,Q],it)=>{let T=ft(w,B[it],B[it]+(it===5?.26:.18));D.visible=T>0&&T<1,Q.opacity=D.visible?.68*(1-T):0,D.visible&&(D.position.set(.12*T,.35+T*(it===5?.49:.31),0),D.scale.setScalar((.45+T*(it===5?2.8:1.4))*(it===5?1:.8+it*.1)))})})}function hp(i={}){let{stage:t,part:e,finish:n}=_e("village-speaker",i),r=e("pole"),s=Rt("#a09682","concrete",{flatShading:!0,age:.45,fade:.16,normalScale:.55}),a=Rt("#87643e","timber",{normalScale:.62}),o=Rt("#a9a499","zinc",{flatShading:!0,age:.5,fade:.16,metalness:.56,normalScale:.25}),l=Rt("#8c5d3d","iron",{metalness:.35,normalScale:.5}),c=new Le({color:"#efe9d8",roughness:.22,clearcoat:.55,clearcoatRoughness:.15}),h=i.proportions!=="metric",u=h?.208:.132,p=h?.242:.164,f=2.08,g=I=>p+(u-p)*(I/f);me(ce(r,[[.001,0],[p,0],[g(2.02),2.02],[u*.95,2.065],[u*.78,f],[.001,f]],s,18),.12),de(r,[[.045,f-.02,-.01],[.055,f+.11,-.01],[0,f+.14,-.01],[-.055,f+.11,-.01],[-.045,f-.02,-.01]],.012,l,16,8);let d=he((I,C)=>{I.fillStyle="#e4af1f",I.fillRect(0,0,C,C),I.fillStyle="#35322b";let P=C/4;for(let B=-3;B<8;B++)I.beginPath(),I.moveTo(B*P,0),I.lineTo(B*P+P*.46,0),I.lineTo(B*P-C+P*.46,C),I.lineTo(B*P-C,C),I.fill()},512);d.wrapS=ln,d.wrapT=ui,Mt(r,g(.73)+.005,g(.31)+.005,.42,Rt(St("#ffffff",{map:d}),"concrete",{flatShading:!0,age:.45,normalScale:.65}),0,.52,0,18);for(let I of[.92,1.58,1.9]){let C=g(I)+.005;Mt(r,C,C,.036,l,0,I,0,24);for(let P of[-.09,.09])Mt(r,.015,.015,.018,l,P,I,C,6).rotation.x=Math.PI/2}let v=h?1.48:1.72,m=e("crossarm",r,0,v);me(Lt(m,h?1.56:.92,.125,.165,.01,a,0,0,0,2),.15);for(let I of[-1,1]){It(m,[I*.08,-.34,0],[I*(h?.55:.36),-.034,0],.038,a,10),Mt(m,.018,.018,.02,l,I*(h?.66:.38),0,.085,6).rotation.x=Math.PI/2;for(let C=0;C<2;C++)Mt(m,.038-C*.005,.038-C*.005,.034,c,I*.27,.082+C*.034,0,20);Mt(m,.02,.02,.022,c,I*.27,.13,0,16)}let _=g(1.08)+.014,y=e("sign",r,0,1.08,_);Lt(y,.45,.24,.024,.005,l,0,0,0,2);let M=he((I,C)=>{I.fillStyle="#c5ae80",I.fillRect(0,0,C,C),I.strokeStyle="#7b5234",I.lineWidth=16,I.strokeRect(8,8,C-16,C-16),I.fillStyle="#2e2820",I.textAlign="center",I.textBaseline="middle",I.save(),I.scale(1,1.88),I.font='bold 104px "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "NanumGothic", sans-serif',I.fillText("\uB9C8\uC744\uBC29\uC1A1",C/2,C/3.7,C*.86),I.restore(),I.fillStyle="#efe8d6";for(let P=0;P<8;P++)I.fillRect(18+P*67%(C-40),P%2?10:C-17,4+P%5,3+P%3)},512);we(y,.415,.21,.004,Rt(St("#ffffff",{map:M}),"enamel",{normalScale:.45}),0,0,.012);for(let I of[-.185,.185])for(let C of[-.085,.085])Mt(y,.01,.01,.008,l,I,C,.015,6).rotation.x=Math.PI/2;Lt(y,.22,.038,.018,.003,l,0,0,-.016,1);let x=[],S=[],R=[];for(let[I,C]of[["hornA",-1],["hornB",1]]){let P=C*(h?.575:.32),B=h?.132:.085,J=C<0?-.65:1.8,V=e(I,m,P,B,0);V.rotation.y=J,Lt(V,.12,.016,.09,.003,l,0,h?-.07:-.022,0,2);for(let Z of[-.052,.052])It(V,[Z,h?-.065:-.018,0],[Z,.138,0],.011,l,8);It(V,[-.056,.138,0],[.056,.138,0],.01,l,8);let w=xe(V,"bell",0,.138);V.bell=w,x.push(w);let j=ce(w,[[.034,-.105],[.064,-.082],[.06,.025],[.076,.098],[.12,.168],[.16,.216],[.166,.232],[.154,.234],[.108,.165],[.062,.092],[.034,.05]],o,8);j.material.side=se,j.rotation.x=Math.PI/2;let ot=Mt(w,.062,.065,.166,o,0,0,-.105,16);ot.rotation.x=Math.PI/2,oe(w,.16,.006,o,0,0,.232,8,6),Mt(w,.026,.042,.075,o,0,0,.12,14).rotation.x=Math.PI/2,oe(w,.046,.007,St("#2c2924",{roughness:.85}),0,0,.045,20,8),Mt(w,.03,.03,.025,St("#3b3730",{roughness:.7}),0,0,.025,16).rotation.x=Math.PI/2;let nt=h?1.68:1.2,H=-.2*nt;Mt(V,.016,.019,.046*nt,l,0,.138,H+.012*nt,10).rotation.x=Math.PI/2,w.scale.set(h?1.95:1.48,h?1.84:1.48,nt),R.push([C,P+H*Math.sin(J),B+.138,H*Math.cos(J)]);for(let Z=0;Z<4;Z++){let q=xe(w,"soundRing"+Z),X=St("#d9c27f",{transparent:!0,opacity:0,depthWrite:!1});oe(q,.159,.005,X,0,0,0,24,6),S.push([q,X,Z])}}let N=e("cables",m),E=(I,C,P=.01)=>{let B=g(v+I)+P;return[B*Math.sin(C),I,B*Math.cos(C)]};for(let[I,C,P,B]of R){let J=I*.27;I<0?de(N,[[C,P,B],[C*.84,P-.08,B*.9],[J,.112,-.02],[J,.105,.048],[.1,.06,g(v+.06)+.018],E(-.06,.95,.016),E(-.24,1.22,.012),E(-.52,1.24,.012),E(-.78,1.24,.012)],.008,"#3a362f",32,8):de(N,[[C,P,B],[C*.9,P-.08,B-.03],[J,.112,.01],[J,.105,.045],E(-.04,1.18,.015),E(-.24,1.32,.012),E(-.52,1.34,.012),E(-.78,1.34,.012)],.008,"#3a362f",28,8)}for(let I of[-.24,-.5,-.74]){let C=v+I,P=1.28,B=g(C)+.011,J=Lt(r,.056,.022,.024,.003,l,B*Math.sin(P),C,B*Math.cos(P),1);J.rotation.y=P}let z=[.1,.22,.34,.5];return n(2,(I,C)=>{let P=z.reduce((B,J)=>B+De(ft(C,J,J+.018))*(1-Ft(ft(C,J+.018,J+.11))),0);m.rotation.z=.005*P;for(let B of x)B.position.z=-.012*P+.001*Ft(ft(C,.04,.08))*(1-Ft(ft(C,.08,.1))),B.scale.x=(h?1.95:1.48)*(1+.08*P),B.scale.y=(h?1.84:1.48)*(1+.08*P);S.forEach(([B,J,V])=>{let w=ft(C,z[V],z[V]+.39);B.visible=w>0&&w<1,J.opacity=B.visible?.66*(1-w):0,B.visible&&(B.position.z=.236+w*.5,B.scale.setScalar(1+w*1.55))})})}function up(i={}){let{stage:t,part:e,finish:n}=_e("jangdok",i),r=i.proportions!=="metric",s=e("platform");s.scale.set(1.15,r?1.25:1,1.15);let a=["#847560","#92836c","#786b56","#9b8c74"].map(M=>Rt(M,"stone",{flatShading:!0,normalScale:.95})),o=Rt("#737e41","concrete",{normalScale:.85}),l=St("#748640",{roughness:.78});[[[-.42,-.16,.31,.26,.052,.12],[-.11,-.17,.33,.28,.055,-.08],[.22,-.15,.34,.28,.052,.07],[.49,-.14,.25,.26,.048,-.14],[-.4,.16,.29,.27,.05,-.09],[-.09,.18,.34,.28,.055,.06],[.24,.17,.32,.27,.052,-.07],[.49,.16,.24,.24,.046,.11]],[[-.39,-.14,.3,.26,.056,-.06],[-.08,-.15,.32,.27,.058,.08],[.24,-.14,.33,.28,.056,-.05],[.47,-.12,.23,.25,.05,.1],[-.37,.14,.28,.26,.054,.07],[-.06,.16,.33,.28,.058,-.05],[.25,.15,.31,.26,.054,.08],[.47,.14,.21,.22,.048,-.12]]].forEach((M,x)=>{M.forEach(([S,R,N,E,z,I],C)=>{let B=new Ze;for(let nt=0;nt<8;nt++){let H=nt*Pt/8,Z=1+.11*Math.sin(nt*3.1+C*2.7+x*4.1)+.06*Math.cos(nt*5.3+C),q=N*.56*Z*Math.cos(H),X=E*.68*Z*Math.sin(H);nt===0?B.moveTo(q,X):B.lineTo(q,X)}B.closePath();let J=new $e(B,{depth:z,bevelEnabled:!0,bevelThickness:.009,bevelSize:.007,bevelSegments:1,curveSegments:1});J.rotateX(-Math.PI/2);let V=pe(s,J,a[(C+x*2)%4],S*1.1,.014+x*.064,R*1.6);V.rotation.y=I;let w=V.geometry.attributes.position,j=V.geometry.attributes.uv,ot=V.geometry.attributes.normal;for(let nt=0;nt<w.count;nt++){let H=w.getX(nt),Z=w.getY(nt),q=w.getZ(nt);w.setY(nt,Z+.005*Math.sin(H*14+q*11+C))}V.geometry.computeVertexNormals();for(let nt=0;nt<w.count;nt++){let H=Math.abs(ot.getY(nt))>.62,Z=Math.abs(ot.getZ(nt))>.58;j.setXY(nt,.5+(H||Z?w.getX(nt):w.getZ(nt))*2.5,.48+(H?w.getZ(nt):w.getY(nt))*2.5)}me(V,.15)})});for(let[M,x,S,R,N]of[[-.24,.068,.24,.09,.06],[.08,.066,.26,.11,.05],[.35,.068,.22,.08,.06],[-.46,.058,.02,.08,.09]])qt(s,R,.024,N,o,M,x,S,10,5);for(let[M,x]of[[-.52,-.22],[-.5,.2],[.5,.22],[.48,-.2]])for(let S=0;S<6;S++){let R=S*.95;It(s,[M,.03,x],[M+.038*Math.cos(R),.115+S%3*.025,x+.038*Math.sin(R)],.0065,l,5,.001)}let h=[],u=r?[.62,.5,.34]:[.75,.55,.4],p=r?[[-.345,-.13],[.298,-.165],[.028,.275]]:[[-.3,-.125],[.285,-.15],[.02,.23]],f=r?[.31,.25,.18]:[.265,.215,.163],g=["L","M","S"],d=Rt("#9c8056","canvas",{normalScale:.55}),v,m,_;for(let M=0;M<3;M++){let x=u[M],S=f[M],[R,N]=p[M],E=e("jar"+g[M],t,R,r?.168:.116,N),z=Rt(St(["#4c2818","#563120","#4f2a1b"][M],{side:se}),"glaze",{age:.38,fade:.16,flatShading:!0,clearcoat:.55,clearcoatRoughness:.48,normalScale:.18}),I=Rt(St(["#643d29","#6d4631","#663f2b"][M],{side:se}),"glaze",{flatShading:!0,clearcoat:.47,clearcoatRoughness:.38,normalScale:.22}),C=z.map.image.getContext("2d"),P=z.map.image.width;for(let j=0;j<14;j++){let ot=P*(j+.25*Math.sin(3*j))/14,nt=P*.28,H=P*(.08+.1*(.5+.5*Math.cos(j*7))),Z=C.createLinearGradient(0,nt,0,nt+H);Z.addColorStop(0,"rgba(216,207,192,.25)"),Z.addColorStop(1,"rgba(216,207,192,0)"),C.fillStyle=Z,C.fillRect(ot,nt,2+j%4,H)}let B=[[.02,0],[.55,.008],[.71,.06],[.86,.22],[.96,.38],[1,.6],[.98,.64],[.9,.76],[.77,.85],[.71,.88],[.74,.9],[.72,.92],[.61,.92],[.61,.86],[.64,.78]];me(ce(E,B.map(([j,ot])=>[j*S,ot*x]),z,18),.08);for(let j of[.49,.53,.73]){let ot=B.findIndex(([,D])=>D>=j),[nt,H]=B[ot-1],[Z,q]=B[ot],X=(nt+(Z-nt)*(j-H)/(q-H))*S;ce(E,[[X,j*x-.004],[X+.0022,j*x],[X,j*x+.005]],z,18)}let J=e("lid"+g[M],E,0,.902*x);h.push(J);let V=ce(J,[[.001,-.016*x],[.56*S,-.016*x],[.58*S,-.003*x],[.77*S,0],[.85*S,.014*x],[.8*S,.046*x],[.6*S,.082*x],[.22*S,.09*x],[.001,.09*x]],I,18),w=V.geometry.attributes.position;for(let j=0;j<w.count;j++){let ot=w.getX(j),nt=w.getY(j),H=w.getZ(j);[1,8,14].includes(j%19)&&Math.hypot(ot,H)>.76*S&&w.setXYZ(j,ot*.96,nt-.009,H*.96)}if(V.geometry.computeVertexNormals(),Mt(J,.17*S,.13*S,.056*x,I,0,.108*x,0,24),M===0){let j=new Le({color:"#1c0d07",roughness:.08,clearcoat:.55,clearcoatRoughness:.05,ior:1.45});Mt(E,.64*S,.64*S,.022*x,j,0,.76*x,0,32);let ot=Rt("#242220","stone",{flatShading:!0,normalScale:.7}),nt=Mt(E,.028,.032,.11,ot,-.03,.775*x,.02,7);nt.rotation.z=1.42,nt.rotation.y=.45;let H=new Le({color:"#a62014",roughness:.26,clearcoat:.5});de(E,[[.03,.778*x,-.02],[.055,.782*x,.015],[.075,.776*x,.045]],.008,H,8,6),de(E,[[-.04,.777*x,-.05],[-.015,.781*x,-.075],[.015,.776*x,-.082]],.007,H,8,6)}else if(M===1){let j=he((nt,H)=>{nt.fillStyle="#86180d",nt.fillRect(0,0,H,H);for(let Z=0;Z<9;Z++)nt.strokeStyle=Z%2?"rgba(175,38,16,.38)":"rgba(95,12,6,.36)",nt.lineWidth=14,nt.beginPath(),nt.arc(H/2,H/2,16+Z*24,0,Pt),nt.stroke()},256),ot=new Le({map:j,roughness:.18,clearcoat:.55,clearcoatRoughness:.12});Mt(E,.64*S,.64*S,.022*x,ot,0,.76*x,0,32)}else{let j=he((nt,H)=>{nt.fillStyle="#8c592a",nt.fillRect(0,0,H,H);for(let Z=0;Z<420;Z++){let q=Z*137%251/251*H,X=Z*293%251/251*H;nt.fillStyle=Z%3?"rgba(168,116,58,.45)":"rgba(96,54,22,.42)",nt.beginPath(),nt.arc(q,X,2+Z%5,0,Pt),nt.fill()}},256),ot=Rt(St("#ffffff",{map:j}),"concrete",{normalScale:.55});Mt(E,.64*S,.64*S,.022*x,ot,0,.76*x,0,32)}if(M===0){v=e("cloth",E,0,x*.894);let j=[],ot=[],nt=[],H=48,Z=7,q=B.slice(0,12);for(let D=0;D<Z;D++){let Q=D/(Z-1);for(let it=0;it<H;it++){let T=it*Pt/H,A=.023*Math.cos(T*10)+.011*Math.sin(T*16),W=Math.max(0,(Q-.18)/.82),k=Q===0?.008:Q<=1/6?-.01:-.014-.14*Math.pow(W,1.15)-.062*W*(.5+.5*Math.cos(T*4))-.016*W*Math.sin(T*10),b=.894+k/x,L=q.findIndex(([,$])=>$>=b),[Y,O]=q[L-1],[K,at]=q[L],tt=S*(Y+(K-Y)*(b-O)/(at-O)),st=Math.max(tt+.01,S*(.755+.3*W+W**2*(.048*Math.cos(T*4)+A)));if(j.push(st*Math.sin(T),k,st*Math.cos(T)),nt.push(it/H,Q),D){let $=D*H+it,lt=D*H+(it+1)%H;ot.push($-H,$,lt,lt,lt-H,$-H)}}}let X=new ee;X.setAttribute("uv",new Ut(nt,2)),X.setAttribute("position",new Ut(j,3)),m=X.attributes.position,_=m.array.slice(),X.setIndex(ot),X.computeVertexNormals(),pe(v,X,Rt(St("#f2ece0",{side:se,flatShading:!1}),"canvas",{normalScale:.35})),oe(v,S*.748,.0095,d,0,-.016,0,40,10).rotation.x=Math.PI/2,qt(v,.017,.014,.015,d,.078,-.016,.206,8,6);for(let D of[-1,1])de(v,[[.078,-.016,.202],[.078+D*.046,.01,.218],[.076+D*.058,-.024,.222],[.078,-.018,.208],[.082+D*.028,-.096,.234],[.086+D*.038,-.178,.244]],.0085,d,16,8)}}let y=h.map(M=>M.position.y);return n(2,(M,x,S)=>{h.forEach((N,E)=>{let z=[.27,.16,.06][E],I=[.64,.71,.78][E],C=De(ft(x,z,z+.13))*(1-Ts(ft(x,z+.13,I))),P=jt(ft(x,I,I+.078)),B=jt(ft(x,I+.078,I+.132));N.position.y=y[E]+[.18,.13,.09][E]*C+.012*P+.004*B,N.rotation.x=.2*C*Ge(x+E*.21,2.4)+.035*P,N.rotation.z=.13*C*Ge(x+E*.31,3.2)-.02*B-.015*jt(ft(x,z-.045,z));let J=.04*jt(ft(x,I,I+.04));N.scale.set(1+J/2,1-J,1+J/2)});let R=v.children[0].geometry.attributes.uv;for(let N=0;N<m.count;N++){let E=Math.max(0,2*R.getY(N)-1),z=S?0:.006*E*Ge(M,.2)*Math.cos(R.getX(N)*Pt);m.setX(N,_[3*N]+z)}m.needsUpdate=!0})}function dp(i={}){let{stage:t,part:e,finish:n}=_e("darai",i),r=e("basin"),s=e("rim",r),a=e("dustPuffs",t);i.proportions==="metric"&&t.scale.set(.4/.412,1,.4/.412);let o=he((y,M)=>{let x=M,S=M;y.fillStyle="#bd3128",y.fillRect(0,0,x,S);let R=y.createLinearGradient(0,0,0,S);R.addColorStop(0,"rgba(92,48,36,.38)"),R.addColorStop(.24,"rgba(189,49,40,0)"),R.addColorStop(.45,"rgba(220,165,140,.14)"),R.addColorStop(.6,"rgba(189,49,40,0)"),R.addColorStop(1,"rgba(107,90,67,.35)"),y.fillStyle=R,y.fillRect(0,0,x,S);let N=E=>E-Math.floor(E);for(let E=0;E<2200;E++){let z=N(Math.sin(E*17.7)*43873)*x,I=N(Math.sin(E*7.3+.2)*6313),C=Math.sin(z/x*Pt*4)*.003*S+Math.cos(z/x*Pt*9)*.002*S,P=S*.25+C+(I-.5)*S*.018;Math.sin(z*.04)+I<-.35||(y.fillStyle=E%4?"rgba(218,184,168,.36)":"rgba(235,208,194,.52)",y.fillRect(z,P,1.5+E%2,1.5+E%2))}for(let E=0;E<360;E++){let z=N(Math.sin(E*31.1)*19381)*x,I=(.1+.86*N(Math.sin(E*13.7)*8219))*S,C=10+N(Math.sin(E*5.9)*4311)*44,P=N(Math.sin(E*23.3)*9913)*Pt;y.strokeStyle=E%3?"rgba(232,188,168,.28)":"rgba(155,48,38,.22)",y.lineWidth=.8+E%2*.5,y.beginPath(),y.moveTo(z,I),y.lineTo(z+Math.cos(P)*C,I+Math.sin(P)*C*.5),y.stroke()}},1024),l=Rt(St("#ffffff",{map:o,side:se,flatShading:!1}),"rubber",{age:.5,fade:.18,normalScale:.16}),c=Rt(St("#bf332a",{side:se,flatShading:!1}),"rubber",{age:.4,fade:.18,normalScale:.18});function h(y,M=!1){let x=y.geometry.attributes.position;for(let S=0;S<x.count;S++){let R=x.getX(S),N=x.getY(S),E=x.getZ(S),z=Math.atan2(R,E),I=Math.pow(Math.max(0,N)/.3,2),C=I*(.01*Math.cos(3*z+.65)+.007*Math.sin(5*z)),P=R*(1+C),B=N+I*(.0045*Math.sin(z*3)+.0025*Math.cos(z*5)),J=E*(1+C),V=Math.exp(-Math.pow(z-2.4,2)/.09)*I*.018;if(B-=V,M){let w=Math.hypot(R,E);S%11>=2&&S%11<=5&&(P+=.004*Math.cos(16*z)*Math.sin(z),J+=.004*Math.cos(16*z)*Math.cos(z));let j=Math.exp(-((z-.62)**2/.025+(N-.095)**2/.0012))*(w>.28?1:0);P-=Math.sin(z)*j*.014,J-=Math.cos(z)*j*.014}x.setXYZ(S,P,B,J)}y.geometry.computeVertexNormals(),me(y,.08)}h(ce(r,[[.001,0],[.264,0],[.282,.009],[.293,.035],[.373,.265],[.389,.285],[.367,.28],[.352,.251],[.275,.047],[.26,.027],[.001,.026]],l,48),!0),h(ce(s,[[.369,.27],[.391,.265],[.412,.277],[.412,.301],[.394,.31],[.372,.306],[.364,.288],[.368,.276]],c,48),!1);for(let y of[.252,.165]){let M=oe(r,y,.0055,c,0,.003,0,48,8);M.rotation.x=Math.PI/2}for(let y=0;y<8;y++){let M=y*Pt/8;It(r,[.03*Math.sin(M),.002,.03*Math.cos(M)],[.25*Math.sin(M),.002,.25*Math.cos(M)],.004,c,6)}Mt(r,.022,.024,.005,c,0,.002,0,16);let u=[];for(let y=0;y<4;y++){let M=xe(a,"dust"+y,0,.027),x=St("#bdac8e",{transparent:!0,depthWrite:!1});for(let[S,R,N,E]of[[0,0,0,.095],[.04,.02,.02,.065],[-.035,.015,-.02,.06]])qt(M,E,E*.58,E*.8,x,S,R,N,10,6);u.push([M,x])}r.updateMatrixWorld(!0);let p=[];r.traverse(y=>{if(!y.isMesh)return;let M=y.geometry.attributes.position;for(let x=0;x<M.count;x++)p.push(new F().fromBufferAttribute(M,x).applyMatrix4(y.matrixWorld))});let f=Math.min(...p.map(y=>y.y)),g=new F(0,1,0),d=new F(0,0,1),v=new sn,m=new sn,_=new F;return n(2.5,(y,M)=>{let x=ft(M,.19,.8),S=1.2*Ft(ft(M,.07,.23))*(1-x)-.07*jt(ft(M,0,.07)),R=Pt*5*Ts(x);v.setFromAxisAngle(g,R),m.setFromAxisAngle(d,S),r.quaternion.copy(v).multiply(m).multiply(v.invert());let N=.1*jt(ft(M,.8,.832));if(r.scale.set(1+N/2,1-N,1+N/2),S||N){_.copy(g).applyQuaternion(v.copy(r.quaternion).invert()).multiply(r.scale);let E=1/0;for(let z of p)E=Math.min(E,_.dot(z));r.position.y=f-E}u.forEach(([E,z],I)=>{let C=ft(M,.8+I*.008,.925+I*.008);if(E.visible=C>0&&C<1,z.opacity=E.visible?.6*(1-C):0,!E.visible)return;let P=I*Pt/4+.3;E.position.set((.32+.16*C)*Math.sin(P),.027+.06*C,(.32+.16*C)*Math.cos(P)),E.scale.setScalar(.5+C)})})}function pp(i={}){let{stage:t,parts:e,part:n,finish:r}=_e("crt-tv",i),s=Rt("#966443","veneer",{age:.5,fade:.16,flatShading:!0,normalScale:.24});for(let H of[s.map,s.normalMap,s.bumpMap,s.roughnessMap])H.center.set(.5,.5),H.rotation=Math.PI/2,H.repeat.set(3,3);let a=Rt("#aa967b","enamel",{metalness:.36,normalScale:.28}),o=Rt("#3d3a31","bakelite",{normalScale:.25}),l=Rt("#bbb7aa","zinc",{metalness:.7,normalScale:.25}),c=Rt("#7d7a72","zinc",{metalness:.62,normalScale:.28}),h=n("cabinet");i.proportions!=="metric"&&(h.scale.y=1.145),me(Lt(h,.7,.53,.478,.016,s,0,.44,-.012,3),.06),Lt(h,.55,.36,.014,.004,"#6d523c",0,.438,-.255,2);for(let H=0;H<14;H++)we(h,.012,.072,.004,"#3e362c",(H-6.5)*.029,.531,-.263);for(let H of[-.035,.035])Mt(h,.005,.005,.008,l,H,.31,-.264,8).rotation.x=Math.PI/2;Mt(h,.012,.012,.014,o,-.16,.3,-.264,10).rotation.x=Math.PI/2;let u=n("internals",h,0,.44,-.02),p=Mt(u,.045,.165,.22,St("#3b3e42",{roughness:.45}),-.077,0,-.06,24);p.rotation.x=Math.PI/2;let f=Mt(u,.055,.065,.065,St("#9e542a",{metalness:.45,roughness:.38}),-.077,0,-.15,20);f.rotation.x=Math.PI/2,Lt(u,.38,.012,.22,.003,St("#346b46",{roughness:.55}),.02,-.14,-.04,1);for(let[H,Z,q]of[[.12,-.08,.06],[.06,-.02,.045],[.16,.02,.055]])Mt(u,.016,.016,q,l,H,-.14+q/2,Z,12);Mt(u,.045,.022,.03,St("#262420",{roughness:.85}),.246,-.11,.2,18).rotation.x=Math.PI/2;let g=e.legs=[];for(let H of[-1,1])for(let Z of[-1,1]){let q=xe(h,"leg"+g.length,H*.256,.191,Z*.17);It(q,[0,0,0],[H*.038,-.172,Z*.027],.034,s,14,.021),It(q,[H*.033,-.152,Z*.023],[H*.04,-.19,Z*.029],.024,o,14,.021),g.push(q)}let d=n("screen",h,-.077,.445,.247);Lt(h,.516,.442,.024,.008,a,-.077,.445,.232,2),Lt(h,.472,.396,.02,.008,St("#786954",{roughness:.52}),-.077,.445,.236,2);let v=[],m=[],_=[[.257,.222,.002],[.244,.208,.014],[.232,.192,.021],[.226,.186,.024]],y=48;for(let H=0;H<_.length;H++){let[Z,q,X]=_[H];for(let D=0;D<y;D++){let Q=D*Pt/y,it=Math.cos(Q),T=Math.sin(Q);if(v.push(Z*Math.sign(it)*Math.pow(Math.abs(it),.31),q*Math.sign(T)*Math.pow(Math.abs(T),.31),X),H){let A=(H-1)*y+D,W=(H-1)*y+(D+1)%y;m.push(A,W,W+y,A,W+y,A+y)}}}let M=new ee;M.setAttribute("position",new Ut(v,3)),M.setIndex(m),M.computeVertexNormals(),pe(d,M,St("#93836b",{side:se,metalness:.18,roughness:.52}),0,0,-.01);let x=he(()=>{},64);x.magFilter=pn,x.minFilter=rn,x.wrapT=ln;let S=x.image.getContext("2d"),R=S.createImageData(64,64),N="",E=new Le({color:"#cbfff0",map:x,emissive:"#7cdcd0",emissiveMap:x,emissiveIntensity:.52,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.06,ior:1.52,envMapIntensity:1.6}),z=[],I=[],C=[],P=48;for(let H=0;H<6;H++){let Z=[.001,.32,.58,.78,.92,1][H];for(let q=0;q<P;q++){let X=Pt*q/P,D=Math.cos(X),Q=Math.sin(X),it=Math.sign(D)*Math.pow(Math.abs(D),.4)*Z,T=Math.sign(Q)*Math.pow(Math.abs(Q),.4)*Z;if(z.push(it*.231,T*.19,.01+.032*(1-Z*Z)),I.push((it+1)/2,(T+1)/2),H){let A=(H-1)*P+q,W=(H-1)*P+(q+1)%P;C.push(A,A+P,W+P,A,W+P,W)}}}let B=new ee;B.setAttribute("position",new Ut(z,3)),B.setAttribute("uv",new Ut(I,2)),B.setIndex(C),B.computeVertexNormals(),pe(d,B,E),Lt(h,.118,.436,.022,.005,a,.245,.446,.232,2);let J=[];for(let[H,Z]of[["A",.596],["B",.503]]){let q=n("dial"+H,h,.246,Z,.247);Mt(q,.041,.044,.022,o,0,0,0,24).rotation.x=Math.PI/2,Mt(q,.035,.037,.02,"#bdb096",0,0,.015,24).rotation.x=Math.PI/2,Lt(q,.013,.054,.014,.003,"#7a6b5b",0,0,.028,2).rotation.z=-.55,J.push(q)}for(let H of[.596,.503])for(let Z=0;Z<11;Z++){let q=(Z/10*1.55-.775)*Math.PI,X=we(h,.0025,.0075,.002,"#4e4334",.246+.046*Math.sin(q),H+.046*Math.cos(q),.245);X.rotation.z=-q}let V=n("buttons",h,.244,.421,.249);Lt(V,.094,.025,.008,.002,o,0,0,-.004,1);for(let H=0;H<4;H++)Lt(V,.017,.019,.015,.003,"#dfd3b8",(H-1.5)*.022,0,.002,2);Lt(h,.098,.124,.01,.003,o,.246,.332,.249,2);for(let H=0;H<9;H++)we(h,.094,.0042,.014,"#8c7f69",.246,.276+H*.014,.255);for(let H=0;H<4;H++){let Z=H%2?.294:.197,q=H<2?.642:.454;Mt(h,.0045,.0045,.006,l,Z,q,.246,10).rotation.x=Math.PI/2}let w=Mt(h,.048,.068,.034,c,0,.718,-.015,4);w.rotation.y=Math.PI/4,w.scale.set(1.45,1,1),Lt(h,.128,.01,.092,.003,c,0,.704,-.015,2);for(let H of[-.052,.052])for(let Z of[-.034,.034])Mt(h,.004,.004,.008,o,H,.711,Z-.015,8);let j=[];for(let[H,Z]of[["L",-1],["R",1]]){let q=n("antenna"+H,h,Z*.032,.732,-.014),X=xe(q,"middle",Z*.052,.082,-.01),D=xe(X,"tip",Z*.04,.064,-.008);It(q,[0,0,0],[Z*.052,.082,-.01],.01,l,12,.008),It(X,[0,0,0],[Z*.04,.064,-.008],.0065,l,12,.0052),It(D,[0,0,0],[Z*.032,.052,-.006],.004,l,10,.0032),qt(D,.014,.014,.014,l,Z*.032,.052,-.006,10,6),j.push([q,X,D])}let ot=[];h.updateMatrixWorld(!0);for(let H of g){let Z=H.children[1],q=Z.geometry.attributes.position;for(let X=0;X<q.count;X++)ot.push(new F().fromBufferAttribute(q,X).applyMatrix4(Z.matrixWorld))}let nt=Math.min(...ot.map(H=>H.y));return r(2,(H,Z)=>{let X=.1*jt(ft(Z,.12,.49))-.03*jt(ft(Z,.49,.65))+.01*jt(ft(Z,.65,.77))-.008*jt(ft(Z,0,.12)),D=Math.sin(X),Q=Math.cos(X),it=X>=0?-.294:.294;h.rotation.z=X,h.position.x=it*(1-Q)+nt*D,h.position.y=nt-Math.min(...ot.map(b=>b.y*Q+b.x*D)),j.forEach((b,L)=>b.forEach((Y,O)=>{let K=ft(Z,.13+O*.04,.79+O*.04);Y.rotation.z=(L?1:-1)*[.1,.18,.28][O]*Math.sin(5*Math.PI*K)*Math.exp(-3*K)*(1-Ft(K))})),J[0].rotation.z=.487*De(ft(Z,.515,.535))*(1-Ft(ft(Z,.75,.92)));let T=Z>=.52&&Z<.72,A=Z>=.49&&Z<.52;E.color.set(T?"#ffffff":"#cbfff0"),E.emissive.set(T?"#ffffff":"#7cdcd0"),x.offset.y=Z>=.12&&Z<.49?2*ft(Z,.12,.49):0;let W=Math.floor((H+(Z?Z*2:0))*12),k=T?"bars":A?"flash":"n"+W;if(k!==N){if(N=k,A)S.fillStyle="#f8fff3",S.fillRect(0,0,64,64);else if(T)["#bfbfbf","#bfbf00","#00bfbf","#00bf00","#bf00bf","#bf0000","#0000bf"].forEach((b,L)=>{S.fillStyle=b,S.fillRect(L*64/7,0,10,64)});else{let b=(W+1)*97321;for(let L=0;L<4096;L++){b=Math.imul(b,1664525)+1013904223>>>0;let Y=(b>>>24)/255,O=L%64,K=Math.floor(L/64),at=1-.28*((O/32-1)**2+(K/32-1)**2),tt=(.92+.08*Math.sin((K+W*(Z?9:1))*.22))*at;R.data.set([(20+Y*62)*tt,(108+Y*122)*tt,(102+Y*114)*tt,255],L*4)}S.putImageData(R,0,0)}x.needsUpdate=!0}})}function fp(i={}){let{stage:t,part:e,finish:n}=_e("rice-cooker",i),r=e("body"),s="#e2cc98",a=Rt(s,"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),o=Rt("#7d744b","bakelite",{normalScale:.22}),l=Rt("#a49b89","zinc",{metalness:.58,normalScale:.28}),c=Rt("#936444","iron",{metalness:.3,normalScale:.45});i.proportions!=="metric"&&(r.scale.y=1.18);for(let w of[-.09,.09])for(let j of[-.07,.07])Mt(r,.02,.015,.022,o,w,.011,j,14);me(ce(r,[[.001,.018],[.131,.018],[.149,.03],[.155,.052],[.156,.177],[.15,.19],[.142,.194]],a,18),.05);let h=he((w,j)=>{w.fillStyle="#8d887a",w.fillRect(0,0,j,j),w.strokeStyle="rgba(235,230,215,.48)",w.lineWidth=3;for(let ot of[j*.28,j*.46,j*.64])w.beginPath(),w.moveTo(j*.18,ot),w.lineTo(j*.36,ot),w.stroke(),w.beginPath(),w.moveTo(j*.68,ot),w.lineTo(j*.86,ot),w.stroke()},256),u=St("#ffffff",{map:h,metalness:.46,roughness:.44,side:se});ce(r,[[.143,.193],[.138,.19],[.129,.169],[.116,.057],[.089,.043],[.001,.043]],u,40);let p=he((w,j)=>{w.fillStyle="#f6f3e8",w.fillRect(0,0,j,j);for(let ot=0;ot<2200;ot++){let nt=ot*173%509/509*j,H=ot*311%509/509*j,Z=ot%12*Pt/12;w.save(),w.translate(nt,H),w.rotate(Z),w.fillStyle=ot%3?"rgba(255,255,252,.85)":"rgba(222,216,198,.62)",w.beginPath(),w.ellipse(0,0,5.2,2.5,0,0,Pt),w.fill(),w.restore()}},512),f=new Le({map:p,bumpMap:p,bumpScale:.0028,roughness:.28,clearcoat:.55,clearcoatRoughness:.2}),g=e("riceMound",r,0,.124,0),d=qt(g,.252,.11,.252,f,0,0,0,28,14),v=d.geometry.attributes.position;for(let w=0;w<v.count;w++){let j=v.getX(w),ot=v.getY(w),nt=v.getZ(w);ot>0&&v.setY(w,ot+.004*Math.sin(j*55)*Math.cos(nt*55))}d.geometry.computeVertexNormals();let m=e("flowerBand",r),_=he((w,j)=>{let ot=j,nt=j;w.fillStyle=s,w.fillRect(0,0,ot,nt),w.fillStyle="#78794e",w.fillRect(0,nt*.07,ot,nt*.028),w.fillRect(0,nt*.9,ot,nt*.028),w.strokeStyle="#828152",w.lineWidth=7,w.beginPath(),w.moveTo(0,nt*.62),w.bezierCurveTo(ot*.28,nt*.74,ot*.54,nt*.48,ot,nt*.62),w.stroke();let H=.1*r.scale.y*4/(Pt*.1572),Z=(q,X,D,Q)=>{w.save(),w.translate(q,X),w.scale(H,1),w.fillStyle="#7d804c",w.beginPath(),w.ellipse(D*.95*Q,D*.42,D*.24,D*.54,-.75*Q,0,Pt),w.fill(),w.beginPath(),w.ellipse(-D*.88*Q,D*.3,D*.2,D*.46,.65*Q,0,Pt),w.fill(),w.fillStyle="#e0651c";for(let it=0;it<5;it++)w.save(),w.rotate(it*Pt/5),w.beginPath(),w.ellipse(0,-D*.5,D*.34,D*.43,0,0,Pt),w.fill(),w.restore();w.fillStyle="#dfd1a7",w.beginPath(),w.arc(0,0,D*.2,0,Pt),w.fill(),w.restore()};Z(ot*.19,nt*.5,nt*.36,1),Z(ot*.55,nt*.55,nt*.3,-1),Z(ot*.83,nt*.49,nt*.22,1)},1024);_.wrapS=ln,_.repeat.x=4,_.offset.x=.12,ce(m,[[.1566,.066],[.1572,.166]],Rt(St("#ffffff",{map:_}),"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),18);let y=e("lid",r,0,.188,-.144);ce(y,[[.001,-.004],[.153,-.004],[.158,.004],[.154,.016],[.142,.035],[.108,.051],[.046,.058],[.001,.059]],a,18,0,0,.144),ce(y,[[.152,-.008],[.158,-.006],[.159,.003],[.154,.009]],l,18,0,0,.144);let M=St("#bcb7aa",{metalness:.7,roughness:.28});Mt(y,.13,.13,.005,M,0,-.004,.144,36),Mt(y,.014,.014,.008,M,0,-.007,.144,12),pe(y,new fi(.134,.0055,8,36),St("#3a3832",{roughness:.68}),0,-.005,.144).rotation.x=Math.PI/2,Lt(y,.038,.018,.018,.003,l,0,-.002,0,2),Mt(r,.012,.012,.048,l,0,.188,-.152,12).rotation.z=Math.PI/2,Lt(y,.036,.024,.014,.003,o,0,.006,.297,2);let x=e("handle",r,0,.168,0),S=new $i,R=(w,j)=>new F(w,j,0),N=[R(-.188,0),R(-.153,.197),R(.153,.197),R(.188,0)],E=N[0];for(let w=1;w<=2;w++){let j=N[w],ot=j.clone().addScaledVector(N[w-1].clone().sub(j).normalize(),.012),nt=j.clone().addScaledVector(N[w+1].clone().sub(j).normalize(),.012);S.add(new Di(E,ot)),S.add(new _r(ot,j,nt)),E=nt}S.add(new Di(E,N[3])),pe(x,new kn(S,48,.012,10,!1),o);let z=Rt("#885a3e","veneer",{age:.35,normalScale:.18});Mt(x,.017,.017,.148,z,0,.197,0,16).rotation.z=Math.PI/2;for(let w of[-1,1])Lt(r,.05,.06,.012,.003,l,w*.159,.159,0,2).rotation.y=Math.PI/2,Mt(x,.014,.014,.032,o,w*.176,0,0,16).rotation.z=Math.PI/2;let I=e("vent",y,.055,.05,.12);Mt(I,.026,.028,.007,c,0,.002,0,20),Mt(I,.02,.022,.025,l,0,.014,0,20);for(let w=0;w<8;w++){let j=w*Pt/8,ot=we(I,.0038,.014,.003,"#3e3b32",.0205*Math.sin(j),.014,.0205*Math.cos(j));ot.rotation.y=j}let C=e("button",r,0,.056,.153);Lt(C,.08,.085,.016,.006,o,0,0,0,2),Lt(C,.04,.018,.018,.004,"#e6d7ae",0,-.014,.01,2);let P=e("lamp",C,0,.014,.01),B=new Le({color:"#fa8f3b",emissive:"#f47418",emissiveIntensity:.75,roughness:.18,clearcoat:.55});Lt(P,.026,.012,.006,.002,B,0,0,0,2);let J=e("steam",I),V=[];for(let w=0;w<10;w++){let j=xe(J,"wisp"+w),ot=St("#fff5dc",{transparent:!0,depthWrite:!1});qt(j,.031,.042,.03,ot,0,0,0,10,6),V.push([j,ot])}return n(2,(w,j,ot)=>{let nt=Ft(ft(j,.05,.16))*(1-Ft(ft(j,.46,.5)));y.position.y=.188+.004*nt*Math.abs(Ge(j,22));let H=De(ft(j,.53,.6)),Z=ft(j,.6,.82);y.rotation.x=-.52*H*Math.max(0,yn(Z,1.3,4))*(1-Ft(Z));let q=ft(j,.82,.95);x.rotation.x=.12*nt*Ge(j,16)-.5*Ft(ft(j,.5,.55))*yn(q,3,5)*(1-Ft(q)),B.emissiveIntensity=.75+.34*nt*Ge(j*2,2),V.forEach(([X,D],Q)=>{let it=ot&&j>=.46&&j<.9,T=it?ft(j,.46+Q*.009,.8+Q*.009):(w*.45+Q/3)%1,A=1-Ft(ft(j,.36,.46))+Ft(ft(j,.9,.95));if(X.visible=T>0&&T<1&&(it||Q<3&&A>0),D.opacity=X.visible?(it?.45:.23*A)*Math.sin(Math.PI*T)*(1-.5*T):0,!X.visible)return;let W=(1+.3*Math.sin(Q*2.4))*(it?1:.48);X.position.set(.03*T*Math.sin(T*7+Q),.027+T*(it?.23:.082),.03*T*Math.cos(T*5+Q)),X.scale.setScalar(W*(.6+1.6*T))})})}function mp(i={}){let{stage:t,parts:e,part:n,finish:r}=_e("stand-fan",i),s=Rt("#8dbda2","enamel",{age:.48,fade:.18,flatShading:!0,metalness:.3,normalScale:.26}),a=Rt("#e2d6b3","bakelite",{normalScale:.22}),o=Rt("#b6b0a3","zinc",{metalness:.65,normalScale:.28}),l=Rt("#4d4941","rubber",{normalScale:.35}),c=Rt("#8c6b43","iron",{metalness:.48,normalScale:.3}),h=i.proportions!=="metric",u=n("base");me(ce(u,[[.001,.008],[.17,.008],[.19,.018],[.194,.034],[.186,.058],[.15,.08],[.052,.094],[.001,.095]],s,18),.07),ce(u,[[.172,.006],[.188,.014],[.191,.021]],l,18),Mt(u,.155,.155,.006,St("#36332d",{metalness:.55,roughness:.6}),0,.005,0,32),Mt(u,.016,.016,.01,o,0,.003,0,6);for(let P of[.7,2.4,4,5.5])Mt(u,.018,.016,.01,l,.152*Math.cos(P),.005,.152*Math.sin(P),10);let p=e.keys=[],f=Lt(u,.17,.026,.064,.003,"#6d7e70",0,.073,.107,2);f.rotation.x=.26;for(let P=0;P<4;P++){let B=xe(u,"key"+P,(P-1.5)*.04,.088,.107);Lt(B,.034,.016,.05,.003,P===0?"#d5c59c":a,0,0,0,2),B.rotation.x=.26,p.push(B)}if(h)for(let P of u.children)P.isMesh?(P.scale.x*=1.22,P.scale.z*=1.22,P.scale.y*=1.18,P.position.y*=1.18):(P.position.x*=1.18,P.position.z*=1.18,P.position.y*=1.18);let g=n("pole",u,0,h?.104:.088,-.036);Mt(g,.038,.054,.058,s,0,.028,0,28),Mt(g,.031,.035,.235,a,0,.158,0,28),Mt(g,.039,.04,.048,s,0,.268,0,24),oe(g,.039,.0035,s,0,.29,0,24,8).rotation.x=Math.PI/2,oe(g,.04,.0035,s,0,.246,0,24,8).rotation.x=Math.PI/2;let d=h?.472:.8,v=.28,m=d+.018,_=m-v;Mt(g,h?.023:.02,h?.025:.021,_,o,0,v+_/2,0,24);let y=n("head",g,0,d,0);h&&y.scale.setScalar(1.4);let M=n("tilt",y,0,.09,0),x=n("motor",M),S=ce(x,[[.001,-.1],[.064,-.1],[.073,-.092],[.073,-.002],[.066,.025],[.044,.042],[.001,.044]],s,18);S.rotation.x=Math.PI/2,Mt(x,.038,.038,.04,St("#93542d",{metalness:.45,roughness:.45}),0,0,-.058,18).rotation.x=Math.PI/2,Mt(x,.008,.008,.042,o,0,0,.048,12).rotation.x=Math.PI/2,Mt(x,.02,.02,.012,St("#b4995f",{metalness:.6}),0,0,.04,16).rotation.x=Math.PI/2,Mt(x,.011,.011,.012,o,0,.066,-.06,14),Mt(x,.018,.014,.024,a,0,.08,-.06,16);for(let P=0;P<6;P++){let B=P*Pt/6;we(x,.0028,.02,.0028,a,.0155*Math.sin(B),.08,-.06+.0155*Math.cos(B)).rotation.y=B}for(let P=0;P<8;P++){let B=(P-3.5)*.32,J=we(x,.0045,.018,.0025,"#485749",.056*Math.sin(B),.056*Math.cos(B),.016);J.rotation.z=-B,J.rotateX(-.38)}for(let P=0;P<10;P++){let B=P*Pt/10,J=we(x,.0042,.018,.002,"#485749",.052*Math.sin(B),.052*Math.cos(B),-.101);J.rotation.z=-B,J.rotateX(.4)}let R=n("blades",M,0,0,.058),N=new Le({color:"#e3d5a4",transparent:!0,opacity:.72,roughness:.2,clearcoat:.52,clearcoatRoughness:.16,side:se,depthWrite:!1});for(let P=0;P<3;P++){let B=xe(R,"blade"+P);B.rotation.z=P*Pt/3;let J=new Ze;J.moveTo(.011,.016),J.bezierCurveTo(.022,.078,.066,.168,.01,.176),J.bezierCurveTo(-.05,.188,-.108,.138,-.098,.104),J.bezierCurveTo(-.082,.068,-.028,.062,-.012,.014),J.closePath();let V=new $e(J,{depth:.0035,bevelEnabled:!0,bevelThickness:.001,bevelSize:.001,bevelSegments:2,curveSegments:14});pe(B,V,N).rotation.y=.22}let E=St("#e3d5a4",{transparent:!0,opacity:.25,depthWrite:!1,side:se});pe(M,new Zi(.183,32),E,0,0,.086);let z=n("guard",M,0,0,.066);for(let[P,B]of[[.198,0],[.17,.042],[.102,.06],[.184,-.028]])oe(z,P,.0023,o,0,0,B,48,8);for(let P=0;P<14;P++){let B=P*Pt/14,J=(V,w)=>[V*Math.sin(B),V*Math.cos(B),w];for(let[V,w,j,ot]of[[.05,.064,.17,.042],[.17,.042,.198,0],[.198,0,.184,-.028],[.184,-.028,.058,-.046]])It(z,J(V,w),J(j,ot),.0028,o,6)}ce(z,[[.001,.074],[.038,.073],[.044,.067],[.042,.055],[.001,.053]],s,36).rotation.x=Math.PI/2,oe(z,.041,.0021,o,0,0,.071,32,8);for(let P of[0,Math.PI/2,Math.PI,1.5*Math.PI]){let B=Lt(z,.0085,.013,.014,.0018,o,.198*Math.sin(P),.198*Math.cos(P),-.001,1);B.rotation.z=-P,Mt(z,.0032,.0032,.004,a,.201*Math.sin(P),.201*Math.cos(P),.004,8).rotation.x=Math.PI/2}let I=xe(y,"tiltBracket");Mt(I,.028,.03,.04,a,0,.002,0,20),oe(I,.029,.003,o,0,-.016,0,20,8).rotation.x=Math.PI/2;for(let P of[-1,1]){de(I,[[0,.01,0],[P*.044,.014,0],[P*.08,.038,0],[P*.092,.09,0]],.009,a,16,10);let B=Mt(x,.017,.017,.038,a,P*.08,0,0,16);B.rotation.z=Math.PI/2;let J=Mt(x,.011,.011,.012,c,P*.1,0,0,12);J.rotation.z=Math.PI/2}let C=p[2].position.y;return M.rotation.x=-.14,r(2,(P,B,J)=>{let V=De(ft(B,.18,.3))*(1-Ft(ft(B,.76,.95)));p[2].position.y=C-.009*Ft(ft(B,.1,.18))*(1-Ft(ft(B,.74,.85)));let w=jt(ft(B,.3,.48)),j=jt(ft(B,.48,.62)),ot=.08*(jt(ft(B,.48,.52))+jt(ft(B,.62,.66)));u.position.set(0,.05*w+.025*j,-.02*V),u.scale.set(1+ot/2,1-ot,1+ot/2),y.rotation.y=J?0:.611*Ge(P,.117),M.rotation.x=-.14+.19*w+.1*j;let nt=Ft(ft(B,.18,.88));R.rotation.z=J?B>=.88?0:-Pt*7*nt:-Pt*4*P,N.opacity=.72-.37*V,E.opacity=.25+.2*V})}var Ui={cream:14207400,creamLight:14997172,grey:10133667,greyDark:7304567,blue:5219289,blueDark:3834548,wear:14270322,recess:3485478},zh=["#fbf9f2","#f6f2e6","#f1ecdc","#fdfcf8","#e9dfc4"],xn=.4,He=.32,Me={foot:.04,bandB:.055,lowerTop:.2,bandM:.218,upperTop:.56,rimTop:.578},gp=.12;function mm(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Vn={out:i=>1-(1-i)**3,inOut:i=>i<.5?4*i**3:1-(-2*i+2)**3/2,back:i=>1+(2.2+1)*(i-1)**3+2.2*(i-1)**2},gm=i=>Math.min(1,Math.max(0,i)),gn=(i,t,e)=>gm((i-t)/(e-t));function _m(i=.0055,t=.0024,e=.0026){let n=new ee,r=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],s=[],a=[];for(let[o,l,c]of r){s.push(o*i,l*t,c*e);let h=new F(o/i,l/t,c/e).normalize();a.push(h.x,h.y,h.z)}return n.setAttribute("position",new Ut(s,3)),n.setAttribute("normal",new Ut(a,3)),n.setIndex([0,2,4,0,4,3,0,3,5,0,5,2,1,4,2,1,3,4,1,5,3,1,2,5]),n}function _p(i={}){let t=mm(i.seed??7),e=[],n=(U,rt={})=>{let ct=new cn({color:U,flatShading:!0,roughness:.82,...rt});return e.push(ct),ct},r={cream:n(Ui.cream,{vertexColors:!0}),lid:n(Ui.creamLight,{vertexColors:!0}),grey:n(Ui.grey,{metalness:.45,roughness:.5}),greyDark:n(Ui.greyDark,{metalness:.4,roughness:.6}),blue:n(Ui.blue,{roughness:.55}),blueDark:n(Ui.blueDark,{roughness:.7}),wear:n(Ui.wear,{roughness:.7}),recess:n(Ui.recess,{roughness:1}),grain:new cn({color:16777215,roughness:.45,metalness:0,emissive:2761752,emissiveIntensity:.25})};e.push(r.grain);let s=U=>(e.push(U),U),a=(U,rt=.05)=>{let ct=U.attributes.position,xt=ct.count,wt=new Float32Array(xt*3),pt=!U.index,At=new F,Bt=new F,Vt=new F,kt=new F;for(let Dt=0;Dt<xt;Dt++){let Qt=1-t()*rt;wt.set([Qt,Qt,Qt*.985],Dt*3)}if(pt){for(let Dt=0;Dt<xt;Dt+=3)if(At.fromBufferAttribute(ct,Dt),Bt.fromBufferAttribute(ct,Dt+1),Vt.fromBufferAttribute(ct,Dt+2),kt.subVectors(Vt,Bt).cross(At.clone().sub(Bt)).normalize(),Math.abs(kt.x)>.3&&Math.abs(kt.z)>.3)for(let Qt=0;Qt<3;Qt++){let Te=.55+t()*.45;wt.set([1.02*Te+(1-Te),.95*Te+(1-Te)*.98,.66*Te+(1-Te)*.96],(Dt+Qt)*3)}}return U.setAttribute("color",new dn(wt,3)),U},o=(U,rt,ct,xt,wt=0,pt=0,At=0,Bt)=>{let Vt=s(new In(U,rt,ct));xt.vertexColors&&a(Vt);let kt=new Xt(Vt,xt);return kt.position.set(wt,pt,At),(Bt||u).add(kt),kt},l=(U,rt,ct,xt,wt,pt,At,Bt)=>{let Vt=new Ze,kt=U/2,Dt=ct/2;Vt.moveTo(-kt+xt,-Dt),Vt.lineTo(kt-xt,-Dt),Vt.lineTo(kt,-Dt+xt),Vt.lineTo(kt,Dt-xt),Vt.lineTo(kt-xt,Dt),Vt.lineTo(-kt+xt,Dt),Vt.lineTo(-kt,Dt-xt),Vt.lineTo(-kt,-Dt+xt),Vt.closePath();let Qt=s(new $e(Vt,{depth:rt,bevelEnabled:!1}));Qt.rotateX(-Math.PI/2),wt.vertexColors&&a(Qt);let Te=new Xt(Qt,wt);return Te.position.y=pt,Te.name=Bt||"",(At||u).add(Te),Te},c=(U,rt,ct,xt,wt=!0)=>{let pt=document.createElement("canvas");pt.width=U,pt.height=rt,ct(pt.getContext("2d"),U,rt);let At=new Pn(pt);return At.colorSpace=Oe,wt&&(At.magFilter=pn),xt&&(At.wrapS=At.wrapT=ln),e.push(At),At},h=(U,rt,ct,xt,wt,pt)=>{U.fillStyle=pt,U.fillRect(0,0,rt,ct);for(let At=0;At<xt;At++){let Bt=t()*rt,Vt=t()*ct,kt=t()*Math.PI,Dt=wt*(.8+t()*.4);U.save(),U.translate(Bt,Vt),U.rotate(kt),U.fillStyle="rgba(80,70,50,.25)",U.beginPath(),U.ellipse(.6,.8,Dt,Dt*.45,0,0,7),U.fill(),U.fillStyle=zh[Math.floor(t()*zh.length)],U.beginPath(),U.ellipse(0,0,Dt,Dt*.45,0,0,7),U.fill(),U.fillStyle="rgba(255,255,255,.8)",U.beginPath(),U.ellipse(-Dt*.25,-Dt*.12,Dt*.35,Dt*.12,0,0,7),U.fill(),U.restore()}},u=new ze;u.name="riceDispenser";let p=new ze;p.name="body",u.add(p);let f={body:p};for(let[U,rt]of[[-1,-1],[1,-1],[-1,1],[1,1]])l(.062,Me.foot,.062,.012,r.cream,0,p).position.set(U*(xn/2-.05),0,rt*(He/2-.05));l(xn+.012,Me.bandB-Me.foot,He+.012,.02,r.grey,Me.foot,p,"bandBottom"),l(xn,Me.lowerTop-Me.bandB,He,.018,r.cream,Me.bandB,p,"lowerShell"),l(xn+.012,Me.bandM-Me.lowerTop,He+.012,.02,r.grey,Me.lowerTop,p,"bandMiddle"),l(xn,Me.upperTop-Me.bandM,He,.018,r.cream,Me.bandM,p,"upperShell"),l(xn+.016,Me.rimTop-Me.upperTop,He+.016,.022,r.grey,Me.upperTop,p,"rimTop");let g=s(new bn(.0045,.0045,.004,6));g.rotateX(Math.PI/2);for(let[U,rt]of[[(Me.bandB+Me.foot)/2,.03],[(Me.lowerTop+Me.bandM)/2,.03],[(Me.upperTop+Me.rimTop)/2,.034]])for(let ct of[-1,1]){let xt=new Xt(g,r.greyDark);xt.position.set(ct*(xn/2-rt),U,He/2+.008),p.add(xt)}o(.31,.118,.004,r.recess,0,Me.bandB+.0725,He/2+.001,p);let d=new ze;d.name="spout",d.position.set(0,Me.lowerTop-.006,He/2-.004),p.add(d),o(.07,.01,.034,r.grey,0,0,0,d),o(.05,.012,.03,r.greyDark,0,-.01,.002,d),o(.036,.003,.022,r.recess,0,-.0165,.004,d);for(let U of[Me.bandB+.012,Me.lowerTop-.014,Me.bandM+.014,Me.upperTop-.016])for(let rt of[-1,1]){let ct=o(.014+t()*.01,.008+t()*.008,.002,r.wear,rt*(xn/2-.024-t()*.01),U,He/2+.0012,p);ct.rotation.z=(t()-.5)*.8}o(xn-.05,.002,He-.05,r.recess,0,Me.rimTop+.001,0,p);let v=c(128,128,(U,rt,ct)=>h(U,rt,ct,260,4.2,"#e6dfcb"),!0,!1);v.repeat.set(2.4,2);let m=new Xt(s(new We(xn-.07,He-.07)),n(16777215,{map:v,flatShading:!1}));m.rotation.x=-Math.PI/2,m.position.y=Me.rimTop+.0025,p.add(m);let _=0,y=c(512,64,(U,rt,ct)=>{U.clearRect(0,0,rt,ct),U.fillStyle="#4fa3d9",U.fillRect(0,6,rt,4),U.fillRect(0,ct-10,rt,4);let xt=(_+xn/2)/xn*rt;for(let wt=0,pt=26;pt<rt;wt++,pt+=64){if(Math.abs(pt-xt)<40)continue;let At=wt%2?9:13,Bt=ct/2;U.fillStyle="#4fa3d9";for(let Vt=0;Vt<5;Vt++){let kt=Vt/5*Math.PI*2-Math.PI/2;U.beginPath(),U.arc(pt+Math.cos(kt)*At*.8,Bt+Math.sin(kt)*At*.8,At*.55,0,7),U.fill()}U.fillStyle="#d8c9a8",U.beginPath(),U.arc(pt,Bt,At*.32,0,7),U.fill(),U.fillStyle="#6fb6e2",U.beginPath(),U.ellipse(pt+30,Bt+6,8,3.5,-.5,0,7),U.fill()}},!1,!1),M=n(16777215,{map:y,transparent:!0,flatShading:!1,roughness:.8}),x=.3,S=.06,R=new Xt(s(new We(xn-.036,S)),M);R.position.set(0,x,He/2+.0015),p.add(R);for(let U of[-1,1]){let rt=new Xt(s(new We(He-.036,S)),M);rt.position.set(U*(xn/2+.0015),x,0),rt.rotation.y=U*Math.PI/2,p.add(rt)}let N=.15,E=.03,z=.74,I=c(32,128,(U,rt,ct)=>h(U,rt,ct,150,4,"#d9d1bb"),!0,!1),C=new ze;C.name="window",C.position.set(_,.335,He/2),p.add(C);let P=new Xt(s(new We(E,N)),n(4934212,{flatShading:!1,roughness:.3}));P.position.z=.0015,C.add(P);let B=new Xt(s(new We(E,N)),n(16777215,{map:I,flatShading:!1}));B.position.z=.002,C.add(B);let J=new Xt(s(new We(.008,N*.9)),new Li({color:16777215,transparent:!0,opacity:.22}));e.push(J.material),J.position.set(-.007,0,.0028),C.add(J);for(let[U,rt,ct,xt]of[[.044,.008,0,.079],[.044,.008,0,-.079],[.007,.166,.0185,0],[.007,.166,-.0185,0]])o(U,rt,.008,r.grey,ct,xt,.004,C);let V=U=>{B.scale.y=U,B.position.y=-N/2+N*U/2,I.repeat.set(1,U),I.offset.y=0};f.window=C;let w=new ze;w.name="lever",w.position.set(0,.538,He/2),p.add(w),l(.13,.006,.122,.012,r.blueDark,0,w).rotation.x=Math.PI/2,w.children.at(-1).position.set(0,-.049,0);let j=new Ze;j.moveTo(0,0),j.lineTo(.042,-.01),j.lineTo(.048,-.028),j.lineTo(.048,-.07),j.lineTo(.028,-.092),j.lineTo(0,-.095),j.closePath();let ot=s(new $e(j,{depth:.1,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}));ot.rotateY(-Math.PI/2),ot.translate(.05,-.002,.008),w.add(new Xt(ot,r.blue)),f.lever=w;let nt=new ze;nt.name="dial",nt.position.set(xn/2+.002,.43,.02),p.add(nt);let H=new Xt(s(new bn(.036,.038,.006,12)),r.grey);H.rotation.z=Math.PI/2,nt.add(H);let Z=new ze;Z.position.x=.006,nt.add(Z);let q=new Xt(s(new bn(.016,.018,.014,8)),r.blue);q.rotation.z=Math.PI/2,Z.add(q),o(.008,.05,.012,r.blue,.006,0,0,Z);for(let U=0;U<5;U++){let rt=-.9+U*.45;o(.002,.006,.003,r.greyDark,.004,Math.cos(rt)*.03,Math.sin(rt)*.03,nt)}Z.rotation.x=-.45,f.dial=nt;let X=new ze;X.name="lid",X.position.set(0,Me.rimTop,-He/2+.01),p.add(X);let D=l(.37,.024,.29,.02,r.lid,0,X,"lidSlab");D.position.z=He/2-.01;let Q=l(.33,.008,.25,.016,r.lid,.024,X,"lidPanel");Q.position.z=He/2-.01;let it=He/2-.02;o(.012,.03,.022,r.lid,-.045,.045,it,X),o(.012,.03,.022,r.lid,.045,.045,it,X),o(.104,.014,.024,r.lid,0,.062,it,X),o(.07,.01,.016,r.lid,0,.01,He/2-.01+.15,X),f.lid=X;let T=new ze;T.name="drawer",T.position.set(0,Me.bandB+.012,gp),p.add(T);let A=.29,W=.105,k=.27,b=.012,L=He/2-k/2,Y=A-2*b-.004,O=k-2*b-.004;o(A,b,k,r.cream,0,b/2,L,T),o(A+.012,W+.012,b,r.cream,0,W/2,L+k/2,T),o(A,W,b,r.cream,0,W/2,L-k/2,T),o(b,W,k,r.cream,-A/2,W/2,L,T),o(b,W,k,r.cream,A/2,W/2,L,T);let K=L+k/2+b/2,at=new Ki([new F(-.065,0,0),new F(-.06,0,.026),new F(-.035,0,.034),new F(.035,0,.034),new F(.06,0,.026),new F(.065,0,0)]),tt=new Xt(s(new kn(at,10,.009,6,!1)),n(Ui.cream,{flatShading:!1,roughness:.75}));tt.position.set(0,W/2,K),tt.scale.y=1.4,T.add(tt);for(let U of[-1,1]){let rt=o(.018,.012,.002,r.wear,U*(A/2-.012),W-.004,K+.001,T);rt.rotation.z=U*.4}let st={x:0,z:0},$=0,lt=(U,rt,ct=$)=>{let xt=.082+.032*ct,wt=.072+.062*ct,pt=.01+.012*ct,At=(U-st.x)**2+(rt-st.z)**2,Bt=Math.min(1,(Y/2-Math.abs(U))/.02,(O/2-Math.abs(rt))/.02);return pt+wt*Math.exp(-At/(xt*xt))*(.55+.45*Math.max(0,Bt))+.0025*Math.sin(U*140+1.3)*Math.cos(rt*120)},ht=c(128,128,(U,rt,ct)=>h(U,rt,ct,320,4.4,"#e9e2cf"),!0,!1);ht.repeat.set(2.2,2);let gt=s(new We(Y,O,10,10));gt.rotateX(-Math.PI/2);let Tt=new Xt(gt,n(16777215,{map:ht,flatShading:!1,roughness:.7}));Tt.name="riceMound",Tt.position.set(0,b,L),T.add(Tt);let vt=gt.attributes.position.array.slice(),ut=()=>{let U=gt.attributes.position;for(let rt=0;rt<U.count;rt++)U.setY(rt,lt(vt[rt*3],vt[rt*3+2]));U.needsUpdate=!0,gt.computeVertexNormals()};f.drawer=T,f.riceMound=Tt;let yt=s(_m()),mt=zh.map(U=>new Jt(U)),_t=()=>mt[t()<.08?4:Math.floor(t()*4)],Ct=new qe,Gt=60,Et=new ji(yt,r.grain,Gt);Et.name="surfaceGrains",T.add(Et);let Ht=Array.from({length:Gt},()=>{let U=Math.sqrt(t())*.11,rt=t()*Math.PI*2;return{x:Math.max(-Y/2+.01,Math.min(Y/2-.01,Math.cos(rt)*U*1.1)),z:Math.max(-O/2+.01,Math.min(O/2-.01,Math.sin(rt)*U*.9)),yaw:t()*Math.PI*2,tilt:(t()-.5)*.6,s:.8+t()*.45}});Ht.forEach((U,rt)=>Et.setColorAt(rt,_t()));let zt=()=>{for(let U=0;U<Gt;U++){let rt=Ht[U];Ct.position.set(rt.x,b+lt(rt.x,rt.z)+.0012,L+rt.z),Ct.rotation.set(rt.tilt,rt.yaw,rt.tilt*.5),Ct.scale.setScalar(rt.s),Ct.updateMatrix(),Et.setMatrixAt(U,Ct.matrix)}Et.instanceMatrix.needsUpdate=!0},Re=140,ve=new ji(yt,r.grain,Re);ve.name="grains",ve.frustumCulled=!1,u.add(ve);for(let U=0;U<Re;U++)ve.setColorAt(U,_t());let ue=Array.from({length:Re},()=>({state:0,p:new F,v:new F,rot:new Mn,spin:new F,s:1,base:1,lx:0,lz:0,roll:0,die:0})),Nt=()=>{Ct.scale.setScalar(0),Ct.updateMatrix();for(let U=0;U<Re;U++)ve.setMatrixAt(U,Ct.matrix),ue[U].state=0;ve.instanceMatrix.needsUpdate=!0};Nt();let Wt=0,be=()=>{if(Wt>=Re)return;let U=ue[Wt++];U.state=1,U.base=.8+t()*.45,U.s=U.base,U.die=2+t()*.5,U.p.set((t()-.5)*.026,Me.lowerTop-.026-t()*.006,He/2+.002),U.v.set((t()-.5)*.12,-.05-t()*.15,.06+t()*.22),U.rot.set(t()*6,t()*6,t()*6),U.spin.set((t()-.5)*30,(t()-.5)*30,(t()-.5)*30)},et=U=>{U.lx=U.p.x,U.lz=U.p.z-T.position.z-L},Ve=(U,rt)=>Math.abs(U)<Y/2&&Math.abs(rt)<O/2,Wn=new bt,Ae=(U,rt)=>(Wn.set((lt(U+.004,rt)-lt(U-.004,rt))/(2*.004),(lt(U,rt+.004)-lt(U,rt-.004))/(2*.004)),Wn),Xn=(U,rt)=>{let ct=T.position.y+b,xt=T.position.z+L;for(let wt=0;wt<Re;wt++){let pt=ue[wt];if(pt.state){if(pt.state===1){pt.v.y-=9.8*U,pt.p.addScaledVector(pt.v,U),pt.rot.x+=pt.spin.x*U,pt.rot.y+=pt.spin.y*U,pt.rot.z+=pt.spin.z*U;let At=pt.p.x,Bt=pt.p.z-xt;if(Ve(At,Bt)){let Vt=ct+lt(At,Bt)+.0015;if(pt.p.y<Vt){pt.p.y=Vt,et(pt);let kt=Ae(pt.lx,pt.lz);if($>.55&&t()<.38){let Dt=Math.hypot(kt.x,kt.y)||1;pt.v.set(-kt.x/Dt*(.4+t()*.35),.45+t()*.3,Math.abs(kt.y/Dt)*(.3+t()*.3)+.45+t()*.3),pt.spin.multiplyScalar(1.3)}else-pt.v.y>.45?(pt.v.y*=-.28,pt.v.x=pt.v.x*.5-kt.x*.15,pt.v.z=pt.v.z*.5-kt.y*.15,pt.spin.multiplyScalar(.5)):(pt.state=2,pt.roll=.25+t()*.35)}}else pt.p.y<.0021&&(pt.p.y=.0021,-pt.v.y>.35?(pt.v.y*=-.3,pt.v.x*=.55,pt.v.z*=.55,pt.spin.multiplyScalar(.4)):(pt.state=4,pt.rot.set(0,pt.rot.y,(t()-.5)*.3)))}else if(pt.state===2){let At=Ae(pt.lx,pt.lz),Bt=Math.min(1,Math.hypot(At.x,At.y));pt.lx-=At.x*.06*U*4,pt.lz-=At.y*.06*U*4,pt.lx=Math.max(-Y/2+.006,Math.min(Y/2-.006,pt.lx)),pt.lz=Math.max(-O/2+.006,Math.min(O/2-.006,pt.lz)),pt.rot.y+=U*6*Bt,pt.rot.x*=.85,pt.rot.z*=.85,pt.roll-=U,(pt.roll<=0||Bt<.15)&&(pt.state=3)}(pt.state===2||pt.state===3)&&pt.p.set(pt.lx,ct+lt(pt.lx,pt.lz)+.0015,xt+pt.lz),rt>pt.die&&(pt.s=Math.max(0,pt.s-U*3.5)),rt>pt.die&&pt.s<=0&&(pt.state=0),Ct.position.copy(pt.p),Ct.rotation.copy(pt.rot),Ct.scale.setScalar(pt.state?pt.s:0),Ct.updateMatrix(),ve.setMatrixAt(wt,Ct.matrix)}}ve.instanceMatrix.needsUpdate=!0},ar=0,Tn=-1,Mi=null,or=0,En=i.drawerOpen===!1?0:1,Ir=En,jn=En,Ke=1,Un=null,Ra=.5,Is=U=>gp*U,Lr=U=>{if(Ke>=1)return 0;if(Ke=Math.min(1,Ke+U/Ra),En=Ir+(jn-Ir)*Vn.back(Ke),Ke>=1){En=jn;let rt=Un;Un=null,rt&&rt()}return jn===0&&Ke>.55?Math.sin(gn(Ke,.55,1)*Math.PI)*.004:0};function Ls(U){let rt=U?1:0;return Un&&(Un(),Un=null),rt===jn&&Ke>=1?Promise.resolve():(Ir=En,jn=rt,Ke=0,new Promise(ct=>{Un=ct}))}let Dr=2.7,Ds=0;function Nr(){w.rotation.x=Math.sin(ar*2.1)*.012;let U=ar%3.4;X.rotation.x=U<.18?-Math.sin(U/.18*Math.PI)*.05:0,p.position.set(0,Ds,0),p.scale.set(1,1,1),p.rotation.set(0,0,0),T.position.z=Is(En),Z.rotation.x=-.45,V(z+Math.sin(ar*.6)*.004),$!==0&&($=0,ut(),zt())}function _l(U){let rt=U<.22?Vn.out(gn(U,0,.22)):1-Vn.back(gn(U,1.7,2.3));w.rotation.x=.35*rt,Z.rotation.x=-.45+Math.PI*2*Vn.inOut(gn(U,.05,.9));let ct=U<.3?Math.sin(gn(U,0,.3)*Math.PI)*.035:0,wt=(U>.25&&U<1.5?1:0)*.004*Math.sin(U*95)+(U>1.5&&U<1.9?.003*Math.sin(U*60)*(1-gn(U,1.5,1.9)):0);p.position.set(wt,Math.abs(wt)*.5,0),p.scale.set(1+ct*.5,1-ct,1+ct*.5),p.rotation.z=wt*2,V(z-.3*Vn.inOut(gn(U,.25,1.5))*(1-Vn.inOut(gn(U,2,2.65))));let pt=En+(1-En)*Vn.back(gn(U,0,.3))*(1-Vn.inOut(gn(U,1.95,2.55)));T.position.z=Is(pt)+.06*Vn.back(gn(U,.3,.7))*(1-Vn.inOut(gn(U,1.95,2.55))),$=Vn.out(gn(U,.35,1.45))*(1-Vn.inOut(gn(U,1.95,2.6))),ut(),zt();let At=gn(U,1.35,1.95);X.rotation.x=-Math.sin(At*Math.PI)*.75*(1-At*.3)-(At>.85?Math.sin(gn(At,.85,1)*Math.PI)*.06:0)}function vl(U){if(U=Math.min(U,1/20),ar+=U,Tn<0&&(Ds=Lr(U)),Tn>=0){if(Tn+=U,Tn>.25&&Tn<1.5)for(or+=U*115;or>=1;)or-=1,be();_l(Tn);let rt=2;for(let ct=0;ct<rt;ct++)Xn(U/rt,Tn);if(Tn>=Dr){Tn=-1,Nt(),Nr();let ct=Mi;Mi=null,ct&&ct()}}else Nr()}function yl(){if(Mi&&(Mi(),Mi=null),Ke<1){En=jn,Ke=1;let U=Un;Un=null,U&&U()}return Nt(),Wt=0,or=0,Tn=0,new Promise(U=>{Mi=U})}function G(){e.forEach(U=>U.dispose()),u.removeFromParent()}ut(),zt(),Nr();let dt=0;return u.traverse(U=>{if(U.isMesh){let rt=U.geometry,ct=(rt.index?rt.index.count:rt.attributes.position.count)/3;dt+=U.isInstancedMesh?ct*U.count:ct}}),{root:u,parts:f,update:vl,playGag:yl,setDrawer:Ls,toggleDrawer:()=>Ls(jn===0),isDrawerOpen:()=>jn===1,dispose:G,triangleCount:Math.round(dt)}}function vm(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function kh(i,t,e=null){return he((n,r)=>{n.fillStyle=i,n.fillRect(0,0,r,r);let s=r/2,a=r/2,o=[[0,0]];for(let l=0;l<7;l++){let c=l/7*Pt;o.push([Math.cos(c)*r*.145,Math.sin(c)*r*.145])}for(let l=0;l<14;l++){let c=l/14*Pt+.12;o.push([Math.cos(c)*r*.305,Math.sin(c)*r*.305])}for(let l=0;l<420;l++){let c=l*173%509/509*r,h=l*317%503/503*r;n.fillStyle=l%2?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",n.fillRect(c,h,3,3)}for(let l=0;l<o.length;l++){let[c,h]=o[l];e&&l<8&&(n.fillStyle=e,n.beginPath(),n.arc(s+c,a+h,r*.048,0,Pt),n.fill()),n.fillStyle=t,n.beginPath(),n.arc(s+c,a+h,r*.036,0,Pt),n.fill()}},512)}function vp(i={}){let t=vm(i.seed??19),{stage:e,part:n,finish:r}=_e("yeontan-stove",i),s=he((st,$)=>{st.fillStyle="#a8a69d",st.fillRect(0,0,$,$);let lt=st.createLinearGradient(0,$*.55,0,$);lt.addColorStop(0,"rgba(55,48,42,0)"),lt.addColorStop(.55,"rgba(55,48,42,0.34)"),lt.addColorStop(1,"rgba(38,32,28,0.62)"),st.fillStyle=lt,st.fillRect(0,$*.55,$,$*.45),st.fillStyle="rgba(65,58,50,0.48)",st.fillRect($*.14,0,5,$),st.fillStyle="rgba(220,216,205,0.45)",st.fillRect($*.14+5,0,2,$);for(let ht=$*.1;ht<$*.92;ht+=$*.14)st.fillStyle="rgba(72,64,56,0.6)",st.beginPath(),st.arc($*.14+2.5,ht,4.5,0,Pt),st.fill();for(let ht of[.28,.54,.78])st.fillStyle="rgba(68,62,55,0.28)",st.fillRect(0,$*ht,$,4)},512),a=Rt(St("#ffffff",{map:s,flatShading:!0}),"zinc",{age:.65,fade:.16,flatShading:!0,metalness:.56,normalScale:.36}),o=Rt("#57524b","iron",{age:.58,fade:.14,flatShading:!0,metalness:.56,normalScale:.42}),l=Rt("#9b9384","concrete",{age:.45,fade:.14,flatShading:!0,normalScale:.44}),c=he((st,$)=>{st.fillStyle="#c5bfb1",st.fillRect(0,0,$,$);let lt=st.createLinearGradient(0,$*.65,0,$);lt.addColorStop(0,"rgba(42,36,32,0)"),lt.addColorStop(.5,"rgba(42,36,32,0.42)"),lt.addColorStop(1,"rgba(28,24,22,0.72)"),st.fillStyle=lt,st.fillRect(0,$*.65,$,$*.35),st.fillStyle="rgba(165,132,96,0.12)",st.fillRect(0,$*.42,$,$*.25)},512),h=Rt(St("#ffffff",{map:c,flatShading:!0}),"zinc",{age:.35,fade:.14,flatShading:!0,metalness:.64,normalScale:.28}),u=Rt("#3a332d","bakelite",{age:.25,flatShading:!0,normalScale:.22}),p=kh("#2f2c2a","#161413"),f=kh("#3a2a23","#19100c","#e0793a"),g=kh("#cfc6b4","#7e7667"),d=Rt("#2f2c2a","concrete",{age:.25,fade:.12,flatShading:!0,normalScale:.35}),v=Rt(St("#ffffff",{map:p,flatShading:!0}),"concrete",{age:.22,fade:.12,flatShading:!0,normalScale:.32}),m=Rt(St("#ffffff",{map:f,flatShading:!0}),"concrete",{age:.2,fade:.12,flatShading:!0,normalScale:.32}),_=Rt("#cfc6b4","concrete",{age:.5,fade:.16,flatShading:!0,normalScale:.42}),y=Rt(St("#ffffff",{map:g,flatShading:!0}),"concrete",{age:.42,fade:.14,flatShading:!0,normalScale:.38}),M=-.02,x=n("stove",e,0,0,M),S=new Xt(new bn(.172,.174,.3,16,6,!0),a);S.position.set(0,.15,0),S.castShadow=!0,S.receiveShadow=!0,x.add(S);let R=S.geometry.attributes.position;for(let st=0;st<R.count;st++){let $=R.getX(st),lt=R.getY(st),ht=R.getZ(st),gt=Math.atan2($,ht),Tt=Math.exp(-((gt-.55)**2/.14+(lt-.01)**2/.0022))*.014,vt=Math.exp(-((gt+1.15)**2/.12+(lt+.04)**2/.0025))*.012,ut=Math.hypot($,ht)||1;R.setX(st,$-$/ut*(Tt+vt)),R.setZ(st,ht-ht/ut*(Tt+vt))}S.geometry.computeVertexNormals(),me(S,.07),ce(x,[[.116,.298],[.168,.298],[.168,.004],[.001,.004],[.001,.045],[.116,.045],[.116,.298]],l,16);let N=oe(x,.171,.009,a,0,.3,0,16,6);N.rotation.x=Math.PI/2;let E=oe(x,.174,.008,o,0,.008,0,16,6);E.rotation.x=Math.PI/2,Lt(x,.095,.068,.014,.003,o,0,.056,.171,1),Lt(x,.062,.046,.014,.002,a,-.008,.056,.176,1),It(x,[.02,.056,.184],[.036,.056,.184],.004,o,6);let z=n("grate",x,0,.298,0);Mt(z,.078,.078,.04,[d,m,d],0,-.025,0,16);let I=oe(z,.155,.012,o,0,.038,0,16,6);I.rotation.x=Math.PI/2;for(let st=0;st<4;st++){let $=st/4*Pt+Math.PI/4;It(z,[Math.cos($)*.155,.006,Math.sin($)*.155],[Math.cos($)*.145,.038,Math.sin($)*.145],.007,o,6)}for(let st of[-.075,-.025,.025,.075])It(z,[-.148,.04,st],[.148,.04,st],.006,o,6);let C=n("ember",z,0,-.003,0),P=St("#e0793a",{emissive:"#e0793a",emissiveIntensity:.6,flatShading:!0});Mt(C,.052,.052,.005,P,0,0,0,12);let B=.343,J=n("kettle",e,0,B,M);me(ce(J,[[.001,0],[.09,0],[.118,.024],[.128,.068],[.116,.118],[.082,.146],[.068,.148],[.07,.14]],h,18),.06);let V=[-.158,.148,.048];It(J,[-.104,.074,.032],V,.017,h,12,.011),oe(J,.012,.0035,h,V[0],V[1],V[2],12,5).rotation.z=.7,de(J,[[0,.132,-.102],[0,.215,-.088],[0,.254,0],[0,.215,.088],[0,.132,.102]],.0065,h,18,8),Mt(J,.012,.012,.066,u,0,.252,0,12).rotation.x=Math.PI/2;let w=n("kettleLid",J,0,.148,-.068);ce(w,[[.069,0],[.066,.01],[.038,.022],[.001,.025]],h,18,0,0,.068),Mt(w,.014,.01,.018,u,0,.031,.068,12);function j(st,$=.06){st.material=st.material.map(Tt=>{let vt=Tt.clone();return vt.vertexColors=!0,vt});let lt=st.geometry,ht=lt.attributes.position,gt=[];for(let Tt=0;Tt<ht.count;Tt++){let vt=ht.getX(Tt),ut=ht.getY(Tt),yt=ht.getZ(Tt),mt=.5+.35*Math.sin(vt*113+ut*71+yt*53)+.15*Math.cos(vt*23-ut*47+yt*89),_t=1-$*mt;gt.push(_t,_t,_t)}lt.setAttribute("color",new Ut(gt,3))}let ot=n("stack",e,.34,0,-.05),nt=[[0,0,0,.02],[-.155,0,.04,-.1],[.06,0,.155,.08],[-.095,0,.165,-.05],[-.075,.14,.045,.11],[.03,.14,.1,-.09],[-.02,.28,.075,.06]];for(let[st,$,lt,ht]of nt){let gt=Mt(ot,.075,.075,.14,[d,v,v],st,$+.07,lt,16);gt.rotation.y=ht,j(gt,.06)}function H(st,$,lt,ht){let gt=new bn($,$,lt,16,3),Tt=gt.attributes.position;for(let ut=0;ut<Tt.count;ut++){let yt=Tt.getX(ut),mt=Tt.getY(ut),_t=Tt.getZ(ut),Ct=Math.atan2(_t,yt);if(mt>.02){let Gt=Math.exp(-((Ct-ht)**2/.45))*.022;Tt.setY(ut,mt-Gt),Tt.setX(ut,yt*(1-Gt*1.4))}if(mt<-.02){let Gt=Math.exp(-((Ct+ht)**2/.35))*.008;Tt.setX(ut,yt*(1-Gt*1.5))}}gt.computeVertexNormals();let vt=new Xt(gt,[_,y,y]);return vt.castShadow=!0,vt.receiveShadow=!0,j(vt,.07),st.add(vt),vt}let Z=n("ash",e,-.32,0,.06);H(Z,.075,.14,.9).position.set(-.04,.07,-.03);let X=H(Z,.075,.14,-1.2),D=.28;X.rotation.z=D,X.position.set(.085,.07*Math.cos(D)+.075*Math.sin(D)+.002,.06);let Q=-.17,it=.21,T=n("rollAsh",e,Q,.07,it);H(T,.075,.14,.4);let A=n("tongs",e,.165,0,.05);de(A,[[.038,.005,.028],[.024,.18,.016],[.012,.34,0],[.003,.355,-.006]],.0055,o,14,6),de(A,[[.028,.005,-.028],[.018,.18,-.016],[.009,.34,0],[.003,.355,-.006]],.0055,o,14,6),Mt(A,.009,.009,.016,o,.006,.342,0,8).rotation.z=Math.PI/2;let W=n("steam",e),k=new Qn(1,8,6),b=[V[0],B+V[1],M+V[2]],L=[];for(let st=0;st<8;st++){let $=St("#f4f1ea",{transparent:!0,depthWrite:!1,opacity:.45}),lt=new Xt(k,$);lt.castShadow=!1,lt.position.set(b[0],b[1],b[2]),lt.scale.setScalar(1e-4),lt.visible=!1,W.add(lt),L.push([lt,$,.85+t()*.4])}let Y=.9,O=1/120,K=120,at=[];for(let st=0;st<5;st++){let $=St("#c2b9a8",{transparent:!0,depthWrite:!1,opacity:.55}),lt=new Xt(k,$);lt.castShadow=!1,lt.position.set(Q,.05,it),lt.scale.setScalar(1e-4),lt.visible=!1,W.add(lt);let ht=st/5*Pt+t()*.6,gt=.35+t()*.35,Tt=Q+.08+Math.cos(ht)*.02,vt=.06,ut=it+Math.sin(ht)*.02,yt=Math.cos(ht)*gt+.25,mt=.65+t()*.45,_t=Math.sin(ht)*gt,Ct=[];for(let Gt=0;Gt<=K;Gt++)Ct.push([Tt,vt,ut]),mt-=9.8*O,Tt+=yt*O,vt+=mt*O,ut+=_t*O,vt<.036&&(vt=.036,-mt>.25?(mt*=-.28,yt*=.55,_t*=.55):(mt=0,yt*=.7,_t*=.7));at.push({mesh:lt,mat:$,frames:Ct,baseR:.022+t()*.012,dieT:Y+.62+t()*.25})}let tt=2.6;return r(tt,(st,$,lt)=>{let ht=$*tt,gt=lt?.04*jt(ft($,.13,.2)):0;if(x.scale.set(1+gt*.5,1-gt,1+gt*.5),lt){let vt=Ft(ft($,.1,.22))*(1-Ft(ft($,.42,.78)));P.emissiveIntensity=.6+.8*vt}else P.emissiveIntensity=.575+.075*Ge(st,1.35)+.05*Ge(st,2.85);let Tt=lt?.004*Ft(ft($,0,.06))*(1-Ft(ft($,.2,.36))):0;if(J.position.set(Tt*Math.sin(ht*75),B*(1-gt)+Math.abs(Tt)*.5*Math.cos(ht*62),M+Tt*.6*Math.cos(ht*88)),lt){let vt=.03*(jt(ft($,.02,.07))+jt(ft($,.07,.115))),ut=Rr(ft($,.115,.24)),yt=ft($,.365,.692),mt=ut*(1-Ft(ft($,.365,.58))),_t=yt>0&&yt<1?Math.abs(yn(yt,2.6,5.2))*(1-Ft(ft(yt,.75,1)))*.22:0,Ct=Math.min(.68,vt+.6*mt+_t);w.rotation.x=-Ct}if(lt&&$>.211&&$<.95){let vt=Ft(ft($,.212,.346)),yt=.45*De(ft($,.346,.692)),mt=vt*(Math.PI/2)+yt/.075,_t=1,Ct=Q+vt*.055+yt,Gt=mt;if($>=.692){let zt=Ft(ft($,.692,.788)),Re=Rr(ft($,.81,.942));$<.79?_t=Math.max(.001,1-zt):$<.81?(_t=.001,Ct=Q,Gt=0):(_t=Math.max(.001,Math.min(1,Re)),Ct=Q,Gt=0)}let Et=Gt,Ht=.07*Math.abs(Math.cos(Et))+.075*Math.abs(Math.sin(Et));T.scale.setScalar(_t),T.rotation.z=-Et,T.position.set(Ct,_t*(Ht+.0015),it)}L.forEach(([vt,ut,yt],mt)=>{let _t=lt&&$>=.115&&$<=.78,Ct=!lt&&st>0&&mt<4;if(!_t&&!Ct){vt.visible=!1,vt.position.set(b[0],b[1],b[2]),vt.scale.setScalar(1e-4);return}let Gt=_t?ft($,.115+mt*.025,.56+mt*.025):(st*.48+mt/4)%1;if(Gt<=0||Gt>=1){vt.visible=!1,vt.position.set(b[0],b[1],b[2]),vt.scale.setScalar(1e-4);return}vt.visible=!0;let Et=_t?.7:.4,Ht=_t?.06:.028;vt.position.set(b[0]-Gt*Ht+Math.sin(Gt*6+mt)*.025,b[1]+.015+Gt*Et,b[2]+Math.cos(Gt*5+mt*1.3)*.022);let zt=(_t?.028:.016)*yt*(.65+1.45*Gt);vt.scale.setScalar(zt),ut.opacity=(_t?.52:.28)*Math.sin(Math.PI*Gt)*(1-.35*Gt)}),at.forEach(vt=>{if(!lt||ht<Y||ht>=vt.dieT){vt.mesh.visible=!1,vt.mesh.position.set(Q,.05,it),vt.mesh.scale.setScalar(1e-4);return}let ut=ht-Y,yt=Math.min(K,Math.max(0,Math.floor(ut/O))),[mt,_t,Ct]=vt.frames[yt],Gt=ft(ht,vt.dieT-.18,vt.dieT);vt.mesh.visible=!0,vt.mesh.position.set(mt,_t,Ct),vt.mesh.scale.setScalar(vt.baseR*(1-Gt*.85)),vt.mat.opacity=.55*(1-Gt)})})}function ym(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function yp(i={}){let t=ym(i.seed??31),{stage:e,part:n,finish:r}=_e("handcart",i),s=he((O,K)=>{O.fillStyle="#5f7480",O.fillRect(0,0,K,K);for(let at=0;at<42;at++){let tt=at*97%499/499*K,st=at*193%503/503*K;O.fillStyle=at%3===0?"rgba(138,76,44,0.45)":"rgba(168,162,152,0.38)",O.fillRect(tt,st,8+at%4*5,4+at%3*3)}O.fillStyle="rgba(155,152,145,0.34)",O.fillRect(0,K*.72,K,K*.14)},512),a=Rt(St("#ffffff",{map:s,flatShading:!0}),"enamel",{age:.6,fade:.16,flatShading:!0,metalness:.34,normalScale:.34}),o=Rt("#5a554c","iron",{age:.55,fade:.14,flatShading:!0,metalness:.55,normalScale:.4}),l=he((O,K)=>{O.fillStyle="#3a3632",O.fillRect(0,0,K,K);for(let at=0;at<240;at++){let tt=at*131%509/509*K,st=at*73%499/499*K;O.fillStyle=at%2?"rgba(136,114,88,0.28)":"rgba(164,142,110,0.22)",O.beginPath(),O.ellipse(st,tt,10+at%6*4,4+at%3*2,.2,0,Pt),O.fill()}},512),c=Rt(St("#ffffff",{map:l,flatShading:!1}),"rubber",{age:.55,fade:.14,flatShading:!1,normalScale:.28}),u=["#a1825c","#aa8b64","#b1926b","#a5865f","#9e7f5a"].map(O=>Rt(O,"timber",{age:.55,fade:.16,flatShading:!0,normalScale:.36})),p=Rt("#cdb98e","canvas",{age:.38,fade:.14,flatShading:!1,normalScale:.26}),f=he((O,K)=>{O.fillStyle="#cdb98e",O.fillRect(0,0,K,K),O.fillStyle="rgba(162,56,44,0.78)",O.fillRect(0,K*.3,K,K*.036),O.fillRect(0,K*.66,K,K*.036),O.font=`bold ${Math.round(K*.14)}px "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`,O.textAlign="center",O.textBaseline="middle",O.fillStyle="rgba(156,50,40,0.82)",O.fillText("\uBC31 \uBBF8",K*.28,K*.48),O.fillText("\uBC31 \uBBF8",K*.78,K*.48)},512),g=Rt(St("#ffffff",{map:f,flatShading:!1}),"canvas",{age:.36,fade:.14,flatShading:!1,normalScale:.26}),d=.275,v=.475,m=.24,_=.035;function y(O,K){let at=n(O,e,K,d,0),tt=oe(at,m,_,c,0,0,0,24,10);tt.rotation.y=Math.PI/2,me(tt,.07);let st=oe(at,.205,.012,o,0,0,0,18,6);st.rotation.y=Math.PI/2;let $=Mt(at,.034,.034,.072,o,0,0,0,12);$.rotation.z=Math.PI/2;for(let lt=0;lt<12;lt++){let ht=lt/12*Pt,gt=lt%2?.018:-.018;It(at,[gt,Math.sin(ht)*.025,Math.cos(ht)*.025],[0,Math.sin(ht)*.202,Math.cos(ht)*.202],.0055,o,6)}return at}let M=y("wheelL",-v),x=y("wheelR",v),S=n("cart",e,0,d,0),R=n("bed",S),N=n("frame",S),E=n("stand",S),z=n("load",S),I=.055,C=1.2,P=.85,B=(P-.04)/5;for(let O=0;O<5;O++){let K=-P/2+B/2+O*(B+.01),at=Lt(R,B,.026,C,.006,u[O],K,I,0,1);me(at,.06)}me(Lt(R,.024,.18,C,.005,u[1],-P/2+.012,I+.095,0,1),.06),me(Lt(R,.024,.18,C,.005,u[3],P/2-.012,I+.095,0,1),.06),me(Lt(R,P,.18,.024,.005,u[0],0,I+.095,-C/2+.012,1),.06);let J=1.5;Mt(N,.016,.016,v*2+.04,o,0,0,0,12).rotation.z=Math.PI/2;for(let O of[-1,1]){let K=O*(P/2+.012);Lt(N,.028,.028,C+.04,.004,a,K,I-.022,0,1),It(N,[K,I+.195,-C/2-.01],[K,I+.195,C/2-.02],.013,a,8);for(let at of[-C/2,0,C/2-.04])It(N,[K,I-.02,at],[K,I+.195,at],.013,a,8);de(N,[[K,I-.022,C/2-.02],[O*.36,I-.025,.92],[O*.31,.002,J]],.015,a,14,8),It(N,[O*.36,0,0],[K,I-.022,.16],.012,o,6),It(N,[O*.36,0,0],[K,I-.022,-.16],.012,o,6)}Lt(N,P+.04,.026,.026,.004,a,0,I-.022,-C/2,1),Lt(N,P+.04,.026,.026,.004,a,0,I-.022,C/2-.02,1),It(N,[-.36,I-.024,.92],[.36,I-.024,.92],.012,a,8),It(N,[-.31,.002,J],[.31,.002,J],.014,a,8);for(let O of[-1,1])It(E,[O*.34,I-.02,-C/2+.05],[O*.34,I-.105,-C/2+.03],.013,o,8);It(E,[-.34,I-.085,-C/2+.035],[.34,I-.085,-C/2+.035],.01,o,6);function V(O,K,at,tt,st,$=0){let lt=xe(O,"sack_"+O.children.length,at,tt,st);lt.rotation.y=$;let ht=qt(lt,.32,.34,.24,K,0,.16,0,14,10),gt=ht.geometry.attributes.position;for(let Tt=0;Tt<gt.count;Tt++){let vt=gt.getX(Tt),ut=gt.getY(Tt),yt=gt.getZ(Tt),mt=Math.exp(-((ut-.65)**2/.18))*.36,_t=ut<-.55?-.55+(ut+.55)*.25:ut;gt.setXYZ(Tt,vt*(1-mt),_t,yt*(1-mt*.8))}return ht.geometry.computeVertexNormals(),me(ht,.06),Mt(lt,.062,.034,.065,K,0,.345,0,10),oe(lt,.034,.008,o,0,.315,0,12,5).rotation.x=Math.PI/2,lt}let w=I+.013,j=V(z,g,-.17,w,-.18,.25),ot=V(z,p,.16,w,-.22,-.32),nt=Lt(z,.28,.048,.25,.015,p,.14,w+.024,.22,2);nt.rotation.y=.12,me(nt,.06);let H=n("extraSack",z,-.02,w+.19,.02);V(H,g,0,0,0,-.18),H.scale.setScalar(1e-4),H.visible=!1;let Z=n("dust",e),q=[];for(let O=0;O<4;O++){let K=xe(Z,"dust"+O,0,.03,-.62),at=St("#bdac8e",{transparent:!0,depthWrite:!1,opacity:.55});for(let[tt,st,$,lt]of[[0,0,0,.09],[.04,.02,.02,.06],[-.035,.015,-.02,.055]])qt(K,lt,lt*.6,lt*.8,at,tt,st,$,8,5);K.scale.setScalar(1e-4),K.visible=!1,q.push([K,at])}S.updateMatrixWorld(!0);let X=S.matrixWorld.clone().invert(),D=[],Q=new F;for(let O of[R,N,E])O.traverse(K=>{if(!K.isMesh)return;let at=K.geometry.attributes.position;for(let tt=0;tt<at.count;tt++)Q.fromBufferAttribute(at,tt).applyMatrix4(K.matrixWorld).applyMatrix4(X),D.push(Q.clone())});function it(O){let K=Math.cos(O),at=Math.sin(O),tt=1/0;for(let st=0;st<D.length;st++){let $=D[st].y*K-D[st].z*at;$<tt&&(tt=$)}return tt}let T=0,A=.4;for(let O=0;O<28;O++){let K=(T+A)*.5;d+it(K)>.002?T=K:A=K}let W=T,k=-.75,b=0;for(let O=0;O<28;O++){let K=(k+b)*.5;d+it(K)>.002?b=K:k=K}let L=b;return r(2.8,(O,K,at)=>{if(!at){S.rotation.x=W,S.position.y=d,H.visible=!1,H.scale.setScalar(1e-4),q.forEach(([zt])=>{zt.visible=!1,zt.scale.setScalar(1e-4)});return}let tt=ft(K,0,.125),st=ft(K,.75,.91),$=K>.005&&K<.91;if(H.visible=$,$){let zt=(1-tt*tt)*.85,Re=.1*jt(ft(K,.118,.15)),ve=.055*jt(ft(K,.375,.455)),ue=1-Ft(st);H.position.y=w+.185+zt+ve,H.scale.set(ue*(1+Re*.5),ue*(1-Re),ue*(1+Re*.5))}else H.scale.setScalar(1e-4);let lt=.05*jt(ft(K,.375,.455));j.position.y=w+lt,ot.position.y=w+lt*.88;let ht=.03*jt(ft(K,.143,.196)),gt=Rr(ft(K,.196,.429),1.35),Tt=K>.429&&K<.75?Math.sin(Pt*2.2*ft(K,.429,.75))*Math.exp(-3.4*ft(K,.429,.75))*.09:0,vt=Ft(ft(K,.75,.945)),ut=Math.max(0,Math.min(1.06,gt*(1-vt)+Tt)),yt=W+ht+(L-W)*ut,mt=.04*jt(ft(K,.375,.405)),_t=.035*jt(ft(K,.925,.955)),Ct=1-mt-_t,Gt=1+(mt+_t)*.5;S.scale.set(Gt,Ct,Gt),yt<L&&(yt=L),S.rotation.x=yt;let Et=it(yt)*Ct;S.position.y=Math.max(d,.002-Et);let Ht=-.15*ut;M.rotation.x=Ht,x.rotation.x=Ht,q.forEach(([zt,Re],ve)=>{let ue=ft(K,.375+ve*.01,.56+ve*.01);if(zt.visible=ue>0&&ue<1,!zt.visible)return;let Nt=(ve-1.5)*.16;zt.position.set(Nt+(ve%2?.06:-.06)*ue,.035+.09*ue,-.6-.14*ue),zt.scale.setScalar(.55+ue*1.15),Re.opacity=.55*(1-ue)})})}function xm(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function xp(i={}){let t=xm(i.seed??47),{stage:e,part:n,finish:r}=_e("popper",i),s=he((ut,yt)=>{ut.fillStyle="#3a3734",ut.fillRect(0,0,yt,yt);let mt=ut.createLinearGradient(0,yt*.25,0,yt*.85);mt.addColorStop(0,"rgba(20,18,16,0.1)"),mt.addColorStop(.5,"rgba(18,16,14,0.55)"),mt.addColorStop(1,"rgba(42,36,30,0.2)"),ut.fillStyle=mt,ut.fillRect(0,0,yt,yt);for(let _t of[.3,.7])for(let Ct=0;Ct<16;Ct++)ut.fillStyle="rgba(136,72,40,0.42)",ut.fillRect(yt*_t+(Ct%3-1)*4,Ct/16*yt,5,yt*.045)},512),a=Rt(St("#ffffff",{map:s,flatShading:!0}),"iron",{age:.7,fade:.14,flatShading:!0,metalness:.56,normalScale:.44}),o=Rt("#58534b","iron",{age:.6,fade:.14,flatShading:!0,metalness:.55,normalScale:.4}),l=Rt("#c9663b","enamel",{age:.55,fade:.16,flatShading:!0,metalness:.32,normalScale:.34}),c=Rt("#d4a43a","enamel",{age:.35,fade:.15,flatShading:!0,normalScale:.28}),h=Rt("#8c6645","timber",{age:.45,fade:.14,flatShading:!0,normalScale:.32}),u=Rt("#2e2c2a","rubber",{age:.35,flatShading:!1,normalScale:.24}),p=Rt("#c9b58a","canvas",{age:.42,fade:.15,flatShading:!1,normalScale:.26}),f=he((ut,yt)=>{ut.fillStyle="#e8dfc8",ut.fillRect(0,0,yt,yt);let mt=yt/2,_t=yt/2,Ct=yt*.4;ut.strokeStyle="#a8392c",ut.lineWidth=yt*.045,ut.beginPath(),ut.arc(mt,_t,Ct*.76,-.35,.85),ut.stroke(),ut.strokeStyle="#332d26";for(let Gt=0;Gt<=10;Gt++){let Et=-Math.PI*1.2+Gt/10*Math.PI*1.45;ut.lineWidth=Gt%2===0?5:3,ut.beginPath(),ut.moveTo(mt+Math.cos(Et)*Ct*.64,_t+Math.sin(Et)*Ct*.64),ut.lineTo(mt+Math.cos(Et)*Ct*.86,_t+Math.sin(Et)*Ct*.86),ut.stroke()}},256),g=St("#ffffff",{map:f,flatShading:!1}),d=St("#a8392c",{flatShading:!0}),v=he((ut,yt)=>{ut.fillStyle="#f2ede0",ut.fillRect(0,0,yt,yt);for(let mt=0;mt<650;mt++){let _t=mt*193%509/509*yt,Ct=mt*317%503/503*yt;ut.fillStyle=mt%3===0?"#e5dcc3":mt%2===0?"#fbfaf5":"#f4efe2",ut.beginPath(),ut.ellipse(_t,Ct,5.5,3.2,mt%7*.45,0,Pt),ut.fill()}},256),m=Rt(St("#ffffff",{map:v,flatShading:!1}),"rubber",{age:.1,flatShading:!1,normalScale:.25}),_=-.22,y=.56,M=n("stand",e,_,0,0),x=.22,S=.18,R=.47;for(let ut of[-1,1])for(let yt of[-1,1])It(M,[ut*(x+.02),.008,yt*(S+.02)],[ut*x,R,yt*S],.014,o,6),me(we(M,.044,.012,.044,o,ut*(x+.02),.006,yt*(S+.02)),.08);Lt(M,x*2+.04,.026,.028,.003,o,0,R,-S,1),Lt(M,x*2+.04,.026,.028,.003,o,0,R,S,1);for(let ut of[-1,1])Lt(M,.028,.026,S*2+.03,.003,o,ut*x,R,0,1),It(M,[ut*(x+.01),.16,-S],[ut*(x+.01),.16,S],.011,o,6);It(M,[-x,.26,-S],[x,.26,-S],.011,o,6),It(M,[-x,.26,S],[x,.26,S],.011,o,6);for(let ut of[-1,1]){let yt=ut*.255;It(M,[yt,R,-.055],[yt,y,0],.013,o,6),It(M,[yt,R,.055],[yt,y,0],.013,o,6),Mt(M,.022,.022,.032,o,yt,y,0,10).rotation.z=Math.PI/2}It(M,[-.255,y+.01,-.03],[-.255,y+.22,-.03],.011,o,6),It(M,[-.255,y+.22,-.03],[0,y+.22,0],.011,o,6),It(M,[0,y+.22,0],[0,y+.26,0],.01,o,6);let N=n("gauge",M,0,y+.295,0),E=Mt(N,.068,.068,.028,c,0,0,0,16);E.rotation.x=Math.PI/2;let z=Mt(N,.058,.058,.004,g,0,0,.014,16);z.rotation.x=Math.PI/2;let I=n("needle",N,0,0,.019);we(I,.006,.044,.003,d,0,.018,0),Mt(I,.009,.009,.005,o,0,0,0,8).rotation.x=Math.PI/2,I.rotation.z=.72;let C=n("drum",M,0,y,0),P=n("drumBody",C),B=ce(P,[[.001,-.275],[.095,-.275],[.125,-.225],[.132,-.14],[.132,.14],[.122,.235],[.112,.265],[.095,.265],[.095,.245]],a,18);B.rotation.z=-Math.PI/2,me(B,.07),Mt(P,.014,.014,.6,o,-.02,0,0,10).rotation.z=Math.PI/2;for(let ut of[-.11,.11]){let yt=oe(P,.133,.011,o,ut,0,0,18,6);yt.rotation.y=Math.PI/2;for(let mt=0;mt<4;mt++){let _t=mt/4*Pt+.35,Ct=Mt(P,.009,.009,.02,o,ut,Math.cos(_t)*.142,Math.sin(_t)*.142,6);Ct.rotation.x=-_t}}let J=n("drumLid",C,.265,-.112,0),V=ce(J,[[.114,0],[.112,.016],[.088,.044],[.042,.062],[.001,.066]],o,18,0,.112,0);V.rotation.z=-Math.PI/2,Mt(J,.012,.012,.045,o,0,0,0,8).rotation.x=Math.PI/2,Lt(J,.022,.028,.026,.003,o,.015,.215,0,1);let w=n("crank",M,-.3,y,0);It(w,[0,0,0],[-.045,0,0],.011,o,8),It(w,[-.045,0,0],[-.045,-.14,0],.01,o,8),Mt(w,.016,.014,.095,h,-.095,-.14,0,12).rotation.z=Math.PI/2;let j=n("burner",M,0,.29,0);Mt(j,.082,.062,.045,o,0,.022,0,14),oe(j,.072,.012,o,0,.045,0,14,6).rotation.x=Math.PI/2,It(j,[-.14,.015,-.06],[0,.015,0],.01,o,8);let ot=St("#6f8fd8",{emissive:"#6f8fd8",emissiveIntensity:.85,transparent:!0,opacity:.7,flatShading:!0}),nt=[];for(let[ut,yt,mt]of[[-.032,.024,.055],[.036,.012,.05],[-.005,-.035,.052]]){let _t=new Xt(new rs(.022,mt,8),ot);_t.position.set(ut,.072,yt),_t.castShadow=!1,j.add(_t),nt.push([_t,mt])}let H=-.66,Z=-.14,q=.145,X=n("tank",e,H,0,Z);me(ce(X,[[.092,0],[.112,.005],[.112,.042],[.145,.065],[.145,.34],[.132,.41],[.068,.46],[.042,.465]],l,18),.06);for(let ut of[.85,2.3,-2.3,-.85])It(X,[Math.cos(ut)*.088,.455,Math.sin(ut)*.088],[Math.cos(ut)*.086,.545,Math.sin(ut)*.086],.011,l,6);oe(X,.088,.011,l,0,.545,0,16,6).rotation.x=Math.PI/2,Mt(X,.014,.016,.055,o,0,.49,0,8),Mt(X,.028,.028,.01,o,0,.522,0,10),de(X,[[.02,.5,.01],[.18,.44,.05],[.24,.22,.08],[.3,.3,.08]],.01,u,16,6);let D=.1,Q=.9,it=.5,T=.3,A=.2,W=n("cage",e,it,0,0);for(let ut of[-.3,.3])It(W,[ut,.006,-.17],[ut,.135,-.11],.008,o,5),It(W,[ut,.006,.17],[ut,.135,.11],.008,o,5),It(W,[ut,.008,-.17],[ut,.008,.17],.007,o,5);for(let ut=0;ut<6;ut++){let yt=-.4+ut/5*.8,mt=oe(W,A,.006,o,yt,T,0,16,5);mt.rotation.y=Math.PI/2}for(let ut=0;ut<8;ut++){let yt=ut/8*Pt+.15,mt=T+Math.sin(yt)*A,_t=Math.cos(yt)*A;It(W,[-.4,mt,_t],[.4,mt,_t],.0055,o,5)}let k=n("sack",e,.54,0,.31);me(ce(k,[[.001,0],[.13,0],[.155,.08],[.145,.22],[.132,.3],[.148,.32],[.125,.29]],p,14),.06);let b=oe(k,.138,.022,p,0,.31,0,14,6);b.rotation.x=Math.PI/2,qt(k,.24,.11,.24,m,0,.295,0,12,7);let L=n("puffs",e),Y=new Qn(1,6,4),O=[St("#fcfaf4",{roughness:.65}),St("#efe7d2",{roughness:.68}),St("#e2d6b6",{roughness:.72})],K=.55,at=2.75,tt=1/120,st=Math.round((at-K)/tt),$=90,lt=[];for(let ut=0;ut<$;ut++){let yt=O[ut<8?2:ut%2],mt=new Xt(Y,yt);mt.castShadow=!1,mt.position.set(_+.275,y,0),mt.scale.setScalar(1e-4),mt.visible=!1,L.add(mt);let _t=.8+t()*.45,Ct=t()*.07,Gt=1.65+t()*1,Et=_+.275+(t()-.5)*.02,Ht=y+(t()-.5)*.08,zt=(t()-.5)*.08,Re=1.8+t()*2.1,ve=.9+t()*1.9,ue=(t()-.5)*2.1,Nt=t()*Pt,Wt=t()*Pt,be=(t()-.5)*14,et=[];for(let Ve=0;Ve<=st;Ve++){if(Ve*tt<Ct){et.push([Et,Ht,zt]);continue}et.push([Et,Ht,zt]);let Ae=Ht;ve-=9.8*tt,Et+=Re*tt,Ht+=ve*tt,zt+=ue*tt,Et>=D&&Et<=Q&&Math.abs(zt)<=.165&&Ae>=.095&&Ht<.105?(Ht=.105,-ve>.35?(ve*=-.28,Re*=.65,ue*=.65):(ve=0,Re*=.85,ue*=.85)):Ht<.015&&(Ht=.015,-ve>.35?(ve*=-.28,Re*=.58,ue*=.58):(ve=0,Re*=.82,ue*=.82))}lt.push({mesh:mt,sizeMul:_t,delay:Ct,dieT:Gt,yaw:Nt,pitch:Wt,spin:be,frames:et})}let ht=n("smoke",e),gt=new Qn(1,7,5),Tt=[];for(let ut=0;ut<5;ut++){let yt=St("#dcd4c4",{transparent:!0,depthWrite:!1,opacity:.62}),mt=new Xt(gt,yt);mt.castShadow=!1,mt.position.set(_+.275,y,0),mt.scale.setScalar(1e-4),mt.visible=!1,ht.add(mt),Tt.push({mesh:mt,mat:yt,ox:.12+ut*.11,oy:y-.02+(t()-.5)*.1,oz:(t()-.5)*.18,baseR:.08+t()*.05})}let vt=2.9;return r(vt,(ut,yt,mt)=>{if(!mt){let Nt=Pt*.25*ut;C.rotation.x=Nt,w.rotation.x=Nt,I.rotation.z=.72+.03*Ge(ut,4.5),nt.forEach(([Wt,be],et)=>{let Ve=1+.1*Ge(ut+et*.21,5.2);Wt.scale.set(Ve,Ve,Ve),Wt.position.y=.048+be*Ve*.45}),lt.forEach(Wt=>{Wt.mesh.visible=!1,Wt.mesh.position.set(_+.275,y,0),Wt.mesh.scale.setScalar(1e-4)}),Tt.forEach(Wt=>{Wt.mesh.visible=!1,Wt.mesh.position.set(_+.275,y,0),Wt.mesh.scale.setScalar(1e-4)});return}let _t=yt*vt;if(_t<.55)I.rotation.z=.72-1.6*De(ft(_t,0,.45));else if(_t<1.35){let Nt=ft(_t,.55,.68),Wt=ft(_t,.68,1.35),be=Math.abs(Math.sin(Pt*1.4*Wt))*Math.exp(-3.8*Wt)*.25;I.rotation.z=(.72-1.6)*(1-Ft(Nt))+.72*Ft(Nt)-be}else I.rotation.z=.72;let Ct=_t<.45?.005*Ft(ft(_t,.05,.45))*Math.sin(_t*95):0,Gt=_t>=.45&&_t<.55?-.01*Ft(ft(_t,.45,.55)):0,Et=ft(_t,.55,1.55),Ht=_t>=.55&&_t<1.6?-.08*Math.exp(-3.6*Et)*Math.cos(Pt*1.15*Et)*(1-Ft(ft(Et,.75,1))):0,zt=.06*jt(ft(_t,.55,.65));M.scale.set(1+zt*.5,1-zt,1+zt*.5),M.position.set(_+Ct+Gt+Ht,Math.abs(Ct)*.25,Ct*.4);let ve=(_t<.55?0:Ft(ft(_t,1.85,2.75))*(1-Ft(ft(yt,.94,.99))))*Pt*.4;if(C.rotation.x=ve,w.rotation.x=ve,_t>=.55&&_t<2.75){let Nt=Rr(ft(_t,.55,.67)),Wt=ft(_t,.67,1.55),be=Wt>0&&Wt<1?yn(Wt,2.4,4.6)*.35:0,et=Ft(ft(_t,1.65,2.68)),Ve=(1.9*Nt*(1-.48*Ft(ft(_t,.67,1.15)))+be)*(1-et);J.rotation.z=-Math.max(0,Math.min(2.05,Ve))}if(_t>=.55&&_t<1.65){let Nt=ft(_t,.55,1.65),Wt=.08*yn(Nt,2,4)*(1-Ft(ft(Nt,.72,1)));X.rotation.z=Wt,X.position.y=q*Math.abs(Math.sin(Wt))}let ue=1-Ft(ft(yt,.92,.98));nt.forEach(([Nt,Wt],be)=>{let et=1+.09*ue*Math.sin(_t*18+be*2.1);Nt.scale.set(et,et,et),Nt.position.y=.048+Wt*et*.45}),Tt.forEach((Nt,Wt)=>{let be=ft(_t,.55+Wt*.02,2.35+Wt*.04);if(be<=0||be>=1){Nt.mesh.visible=!1,Nt.mesh.position.set(_+.275,y,0),Nt.mesh.scale.setScalar(1e-4);return}Nt.mesh.visible=!0,Nt.mesh.position.set(Nt.ox+be*.55,Nt.oy+be*.42,Nt.oz*(.6+be)),Nt.mesh.scale.setScalar(Nt.baseR*(.65+2.2*be)),Nt.mat.opacity=.62*Math.sin(Math.PI*be)*(1-.5*be)}),lt.forEach(Nt=>{let Wt=_t-K;if(Wt<Nt.delay||_t>=Nt.dieT){Nt.mesh.visible=!1,Nt.mesh.position.set(_+.275,y,0),Nt.mesh.scale.setScalar(1e-4);return}let be=Math.min(st,Math.max(0,Math.floor(Wt/tt))),[et,Ve,Wn]=Nt.frames[be],Ae=ft(_t,Nt.dieT-.25,Nt.dieT),Xn=Nt.sizeMul*(1-Ae);if(Xn<=.02){Nt.mesh.visible=!1,Nt.mesh.position.set(_+.275,y,0),Nt.mesh.scale.setScalar(1e-4);return}Nt.mesh.visible=!0,Nt.mesh.position.set(et,Ve,Wn),Nt.mesh.rotation.set(Nt.pitch+Wt*Nt.spin,Nt.yaw+Wt*Nt.spin*.7,0),Nt.mesh.scale.set(.011*Xn,.006*Xn,.0065*Xn)})})}function Mm(i={}){let t=_p(i),e=[];t.root.traverse(s=>{s.isGroup&&s!==t.root&&e.push([s,s.position.clone()])});let n=!1,r={root:t.root,parts:t.parts,triangles:t.triangleCount,idleEnabled:i.idle!==!1,update(s){for(let[a,o]of e)a.position.copy(o);r.idleEnabled||n?t.update(s):t.update(0)},playGag(){return n=!0,t.playGag().finally(()=>{n=!1})},setDrawer:t.setDrawer,toggleDrawer:t.toggleDrawer,isDrawerOpen:t.isDrawerOpen,dispose(){t.dispose()}};return r}var Gh=[["mompe","\uAF43\uBB34\uB2AC \uBAB8\uBE7C",ap,14e3,"\uAE30\uB465 1.6 m \xB7 \uBC14\uC9C0 \uC57D 1.3 m","\uD070\uBC14\uB78C\uC774 \uBD88\uBA74 \uB450 \uB2E4\uB9AC\uAC00 \uCE58\uC19F\uACE0 \uC67C\uCABD \uC9D1\uAC8C\uAC00 \uD280\uC5B4 \uC624\uB985\uB2C8\uB2E4.","512px \uB0A0\uC5FC\xB7\uC9C1\uC870 \uB178\uBA40\uB9F5, 28\uAC01 \uACE1\uBA74 \uC2E4\uB8E8\uC5E3, \uAE30\uB465 \uBC27\uC904\xB7\uB3CC\xB7\uD480\uC78E\uACFC \uD568\uAED8 \uB4E4\uB9B4 \uB54C \uBCF4\uC774\uB294 \uD5C8\uB9AC\xB7\uBC1C\uBAA9 \uC548\uAC10 \uD14C\uB450\uB9AC\uC640 \uBB3C\uB9BC \uD648\xB7\uC2A4\uD504\uB9C1\uC774 \uC788\uB294 \uC785\uCCB4 \uBE68\uB798\uC9D1\uAC8C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-2.2,0,-1.25]],["walker-cart","\uD560\uBA38\uB2C8 \uC720\uBAA8\uCC28",op,18e3,"\uB108\uBE44 0.55 m \xB7 \uB192\uC774 0.85 m","\uC190\uC218\uB808\uAC00 1 m\uB97C \uB0B4\uB2EC\uB9AC\uBA70 \uB69C\uAED1\uACFC \uB300\uD30C\uAC00 \uB4E4\uC369\uC785\uB2C8\uB2E4.","\uCFE0\uC158 \uB4F1\uBC1B\uC774\xB7\uCE90\uC2A4\uD130 \uD3EC\uD06C\xB75\uC2A4\uD3EC\uD06C \uBC14\uD034\uC640 \uD568\uAED8 \uBCF4\uC790\uAE30 \uC18D \uD770 \uBFCC\uB9AC\xB7\uC794\uBFCC\uB9AC\xB7\uD770 \uB300\uAE4C\uC9C0 \uC774\uC5B4\uC9C4 \uD1B5\uB300\uD30C, \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC14\uAD6C\uB2C8 \uC548\uCABD \uBC30\uCD94\xB7\uBB34\xB7\uC0AC\uACFC\xB7\uBCF4\uB530\uB9AC\uB97C \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[-1.52,0,.35]],["kimchi","\uD3EC\uAE30\uAE40\uCE58",lp,28e3,"\uAE38\uC774 \uC57D 0.35 m","\uBC11\uB3D9\uC744 \uCD95\uC73C\uB85C \uD718\uB450\uB974\uBA74 \uBC30\uCDA7\uC78E\uC774 \uBC8C\uC5B4\uC9C0\uACE0 \uACE0\uCDA7\uAC00\uB8E8\uAC00 \uD291\uB2C8\uB2E4.","\uB0B4\uBD80 \uB808\uD37C\uB7F0\uC2A4(kimchi-inside)\uC5D0 \uB9DE\uCD98 4\uB2E8 \uB3D9\uC2EC\uC6D0 \uAD6C\uC870(\uC18D\uB300\xB7\uBC84\uD130\uC610\uB85C\uC6B0 \uC18D\uC2EC \uBD09\uC624\uB9AC\xB7\uB0B4/\uC911/\uAC89\uC78E)\uC640 \uCD08\uC2B9\uB2EC\uD615 \uC591\uB150 \uD328\uB4DC\xB7\uBB34\uCC44\xB7\uCABD\uD30C\xB7\uB9C8\uB298\xB7\uCC38\uAE68 \uC18C\uB97C \uCC44\uC6B0\uACE0, \uC6D0\uC2EC\uB825\xB7\uAC10\uC1E0 \uD0C4\uC131\xB7\uD3EC\uBB3C\uC120 \uB099\uD558 \uBB3C\uB9AC \uB3D9\uC791\uC744 \uC801\uC6A9\uD588\uC2B5\uB2C8\uB2E4.",[.22,0,1.39]],["tiller","\uACBD\uC6B4\uAE30",cp,24e3,"\uCC38\uC870\uD615 \uAE38\uC774 \uC57D 2.3 m","\uC2DC\uB3D9\uC744 \uAC78\uBA74 \uB2E4\uC12F \uBC88\uC758 \uB9E4\uC5F0 \uB4A4\uC5D0 \uD070 \uC5F0\uAE30\uAC00 \uD55C \uBC88 \uD130\uC9D1\uB2C8\uB2E4.","V\uC790 \uC250\uBE0C\uB860 \uD0C0\uC774\uC5B4, 6\uC2A4\uD3EC\uD06C \uD50C\uB77C\uC774\uD720, \uC774\uC911 \uBCA8\uD2B8\uC640 \uD568\uAED8 \uB808\uC778\uCEA1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC18D\uBE48 \uBC30\uAE30\uAD00 \uADF8\uC744\uC74C \uAD6C\uBA4D\xB7\uD78C\uC9C0 \uC554, \uB77C\uB514\uC5D0\uC774\uD130 \uB0B4\uBD80 \uCF54\uC5B4\xB7\uB2E4\uC5FD \uB9E4\uC5F0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[1.83,0,-.12]],["village-speaker","\uB9C8\uC744 \uBC29\uC1A1 \uD655\uC131\uAE30",hp,16e3,"\uC804\uBD07\uB300 2.2 m \xB7 \uAC00\uB85C\uB300 1.55 m","\uB450 \uB098\uD314\uC774 \uBD80\uD480\uBA70 \uB124 \uBC15\uC790\uC5D0 \uB9DE\uCDB0 \uC74C\uD30C \uACE0\uB9AC\uB97C \uB0B4\uBCF4\uB0C5\uB2C8\uB2E4.","\uB3C4\uC790\uAE30 \uC560\uC790\xB7\uB9C8\uC744\uBC29\uC1A1 \uD45C\uC9C0\uD310\xB7\uC544\uC5F0 \uB098\uD314\uACFC \uD568\uAED8 \uB098\uD314 \uB0B4\uBD80 \uC74C\uD5A5 \uD0C0\uACF5 \uB9C1\xB7\uB3C4\uD30C\uAD00 \uBAA9, \uD6C4\uBA74 \uBC29\uC218 \uCF00\uC774\uBE14 \uAE00\uB79C\uB4DC \uCEE4\uB125\uD130, \uD45C\uC9C0\uD310 \uB4B7\uBA74 \uCCA0\uC81C \uBE0C\uB798\uD0B7\uC744 \uCD94\uAC00\uD588\uC2B5\uB2C8\uB2E4.",[-.32,0,-1.62]],["jangdok","\uC7A5\uB3C5\uB300",up,2e4,"\uCC38\uC870\uD615 \uD070 \uB3C5 \uC57D 0.64 m","\uC791\uC740 \uB3C5\uBD80\uD130 \uB69C\uAED1\uC774 \uC19F\uACE0 \uD070 \uB3C5\uBD80\uD130 \uCC28\uB840\uB85C \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4.","18\uAC01 \uC720\uC57D \uC639\uAE30\xB7\uC790\uC5F0\uC11D \uB3CC\uB2E8\xB7\uAD11\uBAA9\uCC9C \uB9E4\uB4ED\uACFC \uD568\uAED8 \uB69C\uAED1 \uC548\uCABD \uD14C\uB450\uB9AC \uD131, \uD070 \uB3C5(\uAC04\uC7A5\xB7\uCC38\uC22F\xB7\uAC74\uACE0\uCD94)\xB7\uC911\uAC04 \uB3C5(\uACE0\uCD94\uC7A5)\xB7\uC791\uC740 \uB3C5(\uB41C\uC7A5) \uB0B4\uBD80 \uC7A5\uB958 \uD45C\uBA74\uC744 \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[1.04,0,-1.73]],["darai","\uBE68\uAC04 \uACE0\uBB34 \uB2E4\uB77C\uC774",dp,12e3,"\uC9C0\uB984 0.80 m \xB7 \uAE4A\uC774 0.30 m","\uB2E4\uB77C\uC774\uAC00 \uBAA8\uC11C\uB9AC\uB85C \uC77C\uC5B4\uC11C\uC11C \uB3CC\uB2E4\uAC00 \uBA3C\uC9C0\uB97C \uB0B4\uBA70 \uC8FC\uC800\uC549\uC2B5\uB2C8\uB2E4.","48\uAC01 \uACE0\uBB34 \uBAB8\uCCB4\xB71024px \uBB3C\uB54C\uC640 \uAE01\uD798\uC5D0 \uB354\uD574 \uB4A4\uC9D1\uD600 \uD68C\uC804\uD560 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC11\uBC14\uB2E5 2\uB2E8 \uB3D9\uC2EC\uC6D0 \uBC14\uB2E5 \uB9C1, 8\uAC1C \uBC29\uC0AC\uD615 \uBCF4\uAC15 \uB9AC\uBE0C, \uC0AC\uCD9C \uAC8C\uC774\uD2B8 \uD754\uC801\uACFC 3\uACB9 \uBA3C\uC9C0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-.57,0,1.12]],["crt-tv","\uBE0C\uB77C\uC6B4\uAD00 TV",pp,18e3,"\uB108\uBE44 0.70 m \xB7 \uC548\uD14C\uB098 \uD3EC\uD568 \uC57D 1.04 m","\uC606\uAD6C\uB9AC\uAC00 \uB35C\uCEF9\uD558\uACE0 \uD654\uBA74\uC774 \uAD6C\uB974\uB2E4\uAC00 \uC7A0\uAE50 \uCEEC\uB7EC\uBC14\uB85C \uBC14\uB01D\uB2C8\uB2E4.","\uACE0\uAD11\uD0DD \uCCAD\uB85D \uC720\uB9AC\xB7\uBCA0\uBCA8 \uD569\uD310 \uCE90\uBE44\uB2DB\xB73\uB2E8 \uC548\uD14C\uB098\uC640 \uD568\uAED8 \uBD80\uD488 \uD3BC\uCE58\uAE30 \uBC0F \uD1B5\uD48D\uAD6C\uC5D0\uC11C \uBCF4\uC774\uB294 \uB0B4\uBD80 CRT \uAE54\uB54C\uAE30, \uAD6C\uB9AC \uD3B8\uD5A5 \uCF54\uC77C, \uB179\uC0C9 PCB \uAE30\uD310\uACFC \uC2A4\uD53C\uCEE4 \uCF58\uC744 \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.",[-2.33,0,1.22]],["rice-cooker","\uAF43\uBB34\uB2AC \uBCF4\uC628\uBC25\uC1A5",fp,16e3,"\uC9C0\uB984 \uC57D 0.32 m \xB7 \uC190\uC7A1\uC774 \uD3EC\uD568 \uC57D 0.37 m","\uC555\uB825\uC774 \uCC28\uBA74 \uAE40\uC774 \uCE58\uC19F\uACE0 \uB69C\uAED1\uACFC \uC190\uC7A1\uC774\uAC00 \uD280\uC5B4 \uC624\uB985\uB2C8\uB2E4.","\uC815\uBA74 \uC911\uC559 \uAF43\uBB34\uB2AC \uB760\xB7\uC2AC\uB86F \uC99D\uAE30\uAD6C\uC640 \uD568\uAED8 \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC218\uC704 \uB208\uAE08 \uB0B4\uC1A5 \uC18D \uC724\uAE30 \uB098\uB294 \uACE0\uBD09 \uD770\uC300\uBC25, \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uC18D\uB69C\uAED1\xB7\uACE0\uBB34 \uD328\uD0B9\xB7\uACBD\uCCA9\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.13,0,.76]],["stand-fan","\uC2A4\uD0E0\uB4DC \uC120\uD48D\uAE30",mp,2e4,"\uB192\uC774 \uC57D 1.2 m \xB7 \uB9DD \uC9C0\uB984 0.62 m","\uD130\uBCF4 \uBC84\uD2BC\uC774 \uB20C\uB9AC\uBA74 \uACE0\uAC1C\uB97C \uD754\uB4E4\uACE0 \uBC1B\uCE68\uC774 \uB450 \uBC88 \uB701\uB2C8\uB2E4.","\uB808\uD37C\uB7F0\uC2A4 \uBE44\uC728\uC5D0 \uB9DE\uCD98 \uBBFC\uD2B8 \uB3D4\xB7\uBC18\uD22C\uBA85 \uB0A0\uAC1C\xB714\uC0B4 \uCCA0\uB9DD\uACFC \uD568\uAED8 \uC810\uD504 \uC2DC \uBCF4\uC774\uB294 \uBC11\uBA74 \uC8FC\uCCA0 \uBB34\uAC8C\uCD94\xB7\uCCB4\uACB0 \uBCFC\uD2B8, \uBAA8\uD130 \uB0B4\uBD80 \uAD6C\uB9AC \uCF54\uC77C \uD78C\uD2B8\uC640 \uD68C\uC804\uCD95 \uBD80\uC2F1\uC744 \uBCF4\uAC15\uD588\uC2B5\uB2C8\uB2E4.",[.6,0,-.22]],["rice-dispenser","\uACC4\uB7C9 \uC300\uD1B5",Mm,3e3,"\uAC00\uB85C 0.40 m \xB7 \uB192\uC774 0.62 m","\uB808\uBC84\uB97C \uB204\uB974\uBA74 \uC300\uC774 \uC3DF\uC544\uC838 \uC11C\uB78D\uC774 \uB118\uCE58\uACE0 \uB69C\uAED1\uC774 \uD401 \uC5F4\uB9BD\uB2C8\uB2E4.","\uBAA8\uC11C\uB9AC\uB97C \uAE4E\uC740 \uD06C\uB9BC\uC0C9 2\uB2E8 \uBAB8\uD1B5\xB7\uAE08\uC18D \uB760\uC640 \uB9AC\uBCB3, \uD558\uB298\uC0C9 \uB808\uBC84\xB7\uAF43\uBB34\uB2AC \uB760, \uC300 \uCC3D \uC218\uC704, \uC606\uBA74 \uACC4\uB7C9 \uB2E4\uC774\uC5BC, \uC11C\uB78D \uC18D \uC300\uB354\uBBF8\uC640 200\uC54C \uB0B1\uC54C \uBB3C\uB9AC\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.8,0,.7],"rice-dispenser.jpg"],["yeontan-stove","\uC5F0\uD0C4 \uD654\uB355",vp,8e3,"\uD654\uB355 \uB192\uC774 0.38 m \xB7 \uC8FC\uC804\uC790 \uD3EC\uD568 0.62 m","\uC8FC\uC804\uC790\uAC00 \uB053\uC5B4 \uB69C\uAED1\uC774 \uD280\uACE0, \uC5F0\uD0C4\uC7AC\uAC00 \uB370\uAD74\uB370\uAD74 \uAD74\uB7EC\uAC11\uB2C8\uB2E4.","\uD568\uC11D \uC6D0\uD1B5 \uD654\uB355\xB722\uAD6C\uBA4D \uC5F0\uD0C4 \uB354\uBBF8\xB7\uAE68\uC9C4 \uC5F0\uD0C4\uC7AC\xB7\uC5F0\uD0C4\uC9D1\uAC8C\xB7\uC591\uC740 \uC8FC\uC804\uC790\uC640 \uBD88\uC528 \uBC1C\uAD11, \uADF8\uC744\uC74C\uACFC \uCC0C\uADF8\uB7EC\uC9D0\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-1.2,0,-.75]],["handcart","\uB9AC\uC5B4\uCE74",yp,9e3,"\uAE38\uC774 2.1 m \xB7 \uB108\uBE44 1.0 m","\uC9D0\uC744 \uD558\uB098 \uB354 \uC5B9\uC790 \uC190\uC7A1\uC774\uAC00 \uD558\uB298\uB85C \uC19F\uACE0 \uC9D0\uCE78 \uB4A4\uAC00 \uCFF5 \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4.","\uB098\uBB34 \uD310\uC7AC \uC9D0\uCE78\xB7\uD68C\uCCAD\uC0C9 \uCCA0\uC81C \uD504\uB808\uC784\xB712\uC2A4\uD3EC\uD06C \uACE0\uBB34\uBC14\uD034\xB7\uC300\uC790\uB8E8 \uB450 \uD3EC\uB300\uC640 \uBE48 \uB9C8\uB300, \uC190\uC7A1\uC774 \uD398\uC778\uD2B8 \uBC97\uACA8\uC9D0\uACFC \uBC14\uD034 \uD759\uB54C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[2.25,0,1.15]],["popper","\uBEE5\uD280\uAE30 \uAE30\uACC4",xp,1e4,"\uAC00\uB85C 1.6 m \xB7 \uB192\uC774 0.95 m","\uC555\uB825\uACC4\uAC00 \uB05D\uAE4C\uC9C0 \uC624\uB974\uBA74 \uBEE5! \uC18C\uB9AC\uC640 \uD568\uAED8 \uB69C\uAED1\uC774 \uC5F4\uB9AC\uACE0 \uD280\uBC25\uC774 \uC3DF\uC544\uC9D1\uB2C8\uB2E4.","\uADF8\uC744\uB9B0 \uBB34\uC1E0 \uC555\uB825\uD1B5\xB7\uD06C\uB7AD\uD06C\xB7\uB178\uB780 \uD14C \uC555\uB825\uACC4\xB7\uAC00\uC2A4 \uD654\uAD6C\uC640 \uC8FC\uD669 \uAC00\uC2A4\uD1B5\xB7\uCCA0\uB9DD \uD1B5\xB7\uD280\uBC25 \uC790\uB8E8, \uD280\uBC25 90\uC54C \uBB3C\uB9AC\uC640 \uBC18\uB3D9 \uBC00\uB9BC\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[2.38,0,-1.65]],["hojokban","\uC5F4\uB450 \uBAA8 \uD638\uC871\uBC18",tp,4e3,"\uC0C1\uD310 \uB108\uBE44 \uC57D 46 cm","\uD55C\uCABD \uBC1C\uC774 \uB4E4\uC369\uC774\uACE0 \uBC18\uB300\uCABD\uC73C\uB85C \uD55C \uBC88 \uB354 \uD754\uB4E4\uB9B0 \uB4A4 \uC790\uB9AC\uB97C \uC7A1\uC544\uC694.","\uBD89\uC740 \uAC08\uC0C9 \uC5F4\uB450 \uBAA8 \uC0C1\uD310 \uC544\uB798\uC5D0 S\uC790\uB85C \uD71C \uB124 \uB2E4\uB9AC\uC640 \uC871\uB300\uB97C \uC9F0\uC5B4\uC694.",[-1.24,0,1.65]],["najeon-box","\uB9E4\uD654 \uC790\uAC1C\uD568",ep,4e3,"\uB108\uBE44 \uC57D 25 cm","\uC55E \uC7A5\uC11D\uC774 \uB2EC\uB9B0 \uB69C\uAED1\uC774 \uC5F4\uB9AC\uBA74\uC11C \uC790\uC90F\uBE5B \uC548\uAC10\uC774 \uB098\uD0C0\uB098\uC694.","\uAC80\uC740 \uCE60 \uC704\uC758 \uAC00\uC9C0\uC640 \uB2E4\uC12F \uC78E \uAF43\uC744 \uCF54\uB4DC\uB85C \uADF8\uB9AC\uACE0 \uAF43\uC78E\uB9C8\uB2E4 \uC790\uAC1C\uC758 \uBE5B\uAE54\uC744 \uB2EC\uB9AC\uD588\uC5B4\uC694.",[-1.77,0,1.77]],["yugi-setting","\uB18B\uC8FC\uBC1C\uACFC \uC218\uC800",np,5e3,"\uC8FC\uBC1C \uC9C0\uB984 \uC57D 13 cm","\uC190\uC7A1\uC774 \uB2EC\uB9B0 \uB69C\uAED1\uC774 \uB4E4\uB824 \uC8FC\uBC1C \uC548\uCABD\uC744 \uBCF4\uC5EC \uC8FC\uACE0 \uC0B4\uC9DD \uB2EC\uADF8\uB77D\uAC70\uB824\uC694.","\uB69C\uAED1 \uC788\uB294 \uC8FC\uBC1C\uACFC \uC5F4\uB9B0 \uAD6D\uB300\uC811\uC744 \uB098\uB780\uD788 \uB193\uACE0 \uAE34 \uC21F\uAC00\uB77D\uACFC \uC813\uAC00\uB77D\uC744 \uD55C \uBC8C\uB85C \uB9DE\uCDC4\uC5B4\uC694.",[-.95,0,2.05]],["gomusin","\uB313\uB3CC \uAC80\uC815 \uACE0\uBB34\uC2E0",ip,6500,"\uD55C \uC9DD \uAE38\uC774 \uC57D 25 cm","\uBE48 \uACE0\uBB34\uC2E0 \uB450 \uC9DD\uC774 \uD55C \uBC1C\uC529 \uC5C7\uAC08\uB824 \uD3F4\uC9DD \uB6F0\uC5B4\uC694.","\uCF54\uC640 \uB4A4\uCD95\uC744 \uC62C\uB9AC\uACE0, \uBC1C\uB4F1\uC758 \uAC00\uB85C\uC904\uACFC \uAE4A\uAC8C \uD30C\uC778 \uC2E0 \uC548\uCABD\uC744 \uD55C \uC30D\uC73C\uB85C \uBE5A\uC5C8\uC5B4\uC694.",[-2.7,0,.65]],["dosirak","\uB09C\uB86F\uAC00 \uC591\uC740 \uB3C4\uC2DC\uB77D",sp,8e3,"\uBAB8\uD1B5 \uB108\uBE44 \uC57D 19 cm","\uB36E\uAC1C\uAC00 \uC606\uC73C\uB85C \uB4E4\uB9AC\uACE0 \uD770\uBC25 \uC704 \uB2EC\uAC40\uD504\uB77C\uC774\uAC00 \uD55C \uBC88 \uB4E4\uC369\uC5EC\uC694.","\uBAA8\uC11C\uB9AC\uB97C \uB465\uAE00\uB9B0 \uB178\uB780 \uAE08\uC18D \uD1B5, \uB9D0\uC544 \uC811\uC740 \uD14C\uB450\uB9AC, \uB20C\uB7EC \uCC0D\uC740 \uB69C\uAED1\uACFC \uAE40\uCE58 \uCE78\uC744 \uB9CC\uB4E4\uC5C8\uC5B4\uC694.",[-.18,0,1.95]]].map(([i,t,e,n,r,s,a,o,l=i+".png"])=>({id:i,name:t,create:e,budget:n,size:r,gag:s,difference:a,position:o,ref:l}));var Je=i=>document.getElementById(i),Vh=document.body.dataset.prefix,Mp=Gh.find(i=>i.id===document.body.dataset.item),Tp=Je("stage"),wa=Je("scene"),xi=new ol({canvas:wa,antialias:!0,alpha:!1});xi.setPixelRatio(Math.min(devicePixelRatio,2));xi.shadowMap.enabled=!0;xi.shadowMap.type=Go;xi.toneMapping=ya;xi.toneMappingExposure=1.04;xi.outputColorSpace=Oe;var sr=new gr,yi=new on(32,1,.003,80),Cr=new hl(yi,wa);Cr.enableDamping=!0;Cr.maxPolarAngle=Math.PI*.48;var{key:Wh}=Yd(sr,xi);Wh.shadow.intensity=.38;var Ps=new Xt(new We(120,120),St("#e0dfd4"));Ps.rotation.x=-Math.PI/2;Ps.receiveShadow=!0;Ps.position.y=-.012;sr.add(Ps);var Pr=new ze;Pr.name="yard";sr.add(Pr);we(Pr,6.75,.12,4.85,"#b6a083",0,-.072,0);var bm="#927757",Sm="#aa8b67";for(let i=0;i<10;i++){let t=-3.15+i*.7;Mt(Pr,.031,.046,.47,bm,t,.235,-2.24,7)}for(let i of[.18,.36])It(Pr,[-3.16,i,-2.24],[3.16,i,-2.24],.026,Sm,6);for(let i=0;i<33;i++){let t=-3.14+i*71%621*.01,e=-2.12+i*31%19*.008,n=.05+i%4*.018;for(let r of[-1,1])It(Pr,[t,0,e],[t+r*.025,n,e-.014],.009,"#888b63",3,.001)}var ri=Gh.map(i=>{let t=i.create();sr.add(t.root);let e=new ze;return e.add(Jd(t.root).mesh),sr.add(e),{...i,api:t,contact:e}}),Tm=Je("list"),Ep=new Map,Se=null,Rs=!0,Fi=!1,Xh=null,Cs=!1,fl=0;for(let i of ri){let t=document.createElement("button");t.className="row",t.setAttribute("aria-pressed","false");let e=new Image;e.src=Vh+"references/"+i.ref,e.alt="";let n=document.createElement("b");n.textContent=i.name;let r=document.createElement("small");r.textContent=i.api.triangles.toLocaleString()+" \u25B3",t.append(e,n,r),t.onclick=()=>gl(i),Tm.append(t),Ep.set(i,t)}function Em(i){let t=new Set;return i.root.traverse(e=>{e.isGroup&&!["motion",i.root.name].includes(e.name)&&t.add(e.name)}),[...t]}function Aa(){let i=new F,t=new F;Se?(new Ye().setFromObject(Se.api.root).getSize(t),new Ye().setFromObject(Se.api.root).getCenter(i)):(i.set(0,.48,-.18),t.set(6.75,2.2,4.8)),Se&&Cs&&(Se.id==="walker-cart"?(i.z+=.5,t.z+=1.1,t.y=Math.max(t.y,1.24)):Se.id==="kimchi"?(i.x=.065,t.x=.78,t.z=.68):Se.id==="popper"?(i.x+=.22,t.x+=.55,t.y=Math.max(t.y,1.35)):Se.id==="handcart"?(i.y+=.18,t.y=Math.max(t.y,1.35)):(t.multiplyScalar(Se.id==="darai"?1.46:1.24),i.y+=t.y*.055));let e=Se?Zd(Se.id):new F(2.8,3.25,6.45),n=Se?Math.max(t.y,t.x/yi.aspect,t.z*.72/yi.aspect,(t.x+t.z)*.49):Math.max(4.55,7.05/yi.aspect),r=(Se?1.32:1.13)*n/(2*Math.tan(Tr.degToRad(yi.fov/2)))+(Se?.id==="walker-cart"?.44:0);Cr.target.copy(i),yi.position.copy(i).addScaledVector(e.normalize(),r),Cr.minDistance=r*.2,Cr.maxDistance=r*3.2,Cr.update();let s=Se?Math.max(n*1.25,1.2):5;Object.assign(Wh.shadow.camera,{left:-s,right:s,top:s,bottom:-s}),Wh.shadow.camera.updateProjectionMatrix()}function gl(i){Se=i,Fi=!1,Xh=null,Cs=!1,fl++;for(let e of ri)e.api.root.visible=!i||e===i,e.api.root.position.fromArray(i?[0,0,0]:e.position),e.api.root.rotation.y=!i&&e.id==="tiller"?-.68:0,e.contact.position.copy(e.api.root.position),e.contact.rotation.copy(e.api.root.rotation),e.contact.visible=e.api.root.visible,e.api.idleEnabled=Rs,e.api.update(0),Ep.get(e).setAttribute("aria-pressed",String(e===i));Pr.visible=!i,Ps.position.y=i?-6e-4:-.135,sr.background=new Jt(i?"#eeeee7":"#e2e2d4"),Ps.material.color.set(i?"#e3e3d7":"#d4d4c1"),Je("label").textContent=i?i.name:`\uC18C\uD488 ${ri.length}\uC885\uC774 \uB193\uC778 \uB9C8\uB2F9`,Je("gag").textContent=i?"\uAC1C\uADF8!":"\uBAA8\uB450 \uAC1C\uADF8!",Je("explode").hidden=!i,Je("explode").setAttribute("aria-pressed","false"),Je("explode").textContent="\uBD80\uD488 \uD3BC\uCE58\uAE30",Je("stats").textContent=i?i.api.triangles.toLocaleString()+" / "+i.budget.toLocaleString()+" \u25B3":ri.reduce((e,n)=>e+n.api.triangles,0).toLocaleString()+" \u25B3";let t=Je("detail");if(t.replaceChildren(),i){let e=document.createElement("a");e.href=Vh+"references/"+i.ref,e.target="_blank";let n=new Image;n.src=e.href,n.alt=i.name+" \uC0DD\uC131 \uB808\uD37C\uB7F0\uC2A4",e.append(n);let r=document.createElement("div"),s=document.createElement("h2");s.textContent=i.name;let a=document.createElement("p");a.className="muted",a.textContent=i.size;let o=document.createElement("p");o.textContent=i.gag;let l=document.createElement("a");l.href=Vh+"props/"+i.id+"/"+i.id+".preview.html",l.textContent="\uAC1C\uBCC4 \uBBF8\uB9AC\uBCF4\uAE30";let c=document.createElement("a");c.href=e.href,c.target="_blank",c.textContent="\uB808\uD37C\uB7F0\uC2A4 \uC6D0\uBCF8";let h=document.createElement("details"),u=document.createElement("summary");u.textContent="\uBD80\uD488\uACFC \uB808\uD37C\uB7F0\uC2A4 \uCC28\uC774";let p=document.createElement("p");p.textContent=Em(i.api).join(" \xB7 ");let f=document.createElement("p");f.textContent=i.difference,h.append(u,f,p),r.append(s,a,o,c,l,h),t.append(e,r)}else{let e=document.createElement("div"),n=document.createElement("h2"),r=document.createElement("p");n.textContent="\uD55C \uB9C8\uB2F9\uC5D0 \uB193\uACE0 \uBCF4\uB294 \uC2E4\uC81C \uD06C\uAE30",r.textContent="\uC18C\uD488\uC744 \uB204\uB974\uBA74 \uAC00\uAE4C\uC774\uC11C \uB3CC\uB824 \uBCF4\uACE0, \uC0DD\uC131 \uC774\uBBF8\uC9C0\uC640 \uAC8C\uC784 \uBAA8\uB378\uC744 \uBE44\uAD50\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",e.append(n,r),t.append(e)}Aa()}Je("yard").onclick=()=>gl(null);Je("gag").onclick=()=>{Fi=!1,wp();let i=++fl;Se&&!Cs&&(Cs=!0,Aa()),Promise.all((Se?[Se]:ri).map(t=>(t.contact.visible=!1,t.api.playGag()))).then(()=>{if(i===fl)for(let t of Se?[Se]:ri)t.contact.visible=t.api.root.visible&&!Fi;i===fl&&Cs&&(Cs=!1,Aa())})};Je("idle").onclick=()=>{Rs=!Rs,ri.forEach(i=>i.api.idleEnabled=Rs),Je("idle").setAttribute("aria-pressed",String(Rs)),Je("idle").textContent="\uB300\uAE30 \uB3D9\uC791 "+(Rs?"\uCF1C\uC9D0":"\uAEBC\uC9D0")};function wp(){Je("explode").setAttribute("aria-pressed",String(Fi)),Je("explode").textContent=Fi?"\uBD80\uD488 \uBAA8\uC73C\uAE30":"\uBD80\uD488 \uD3BC\uCE58\uAE30"}Je("explode").onclick=()=>{Fi=!Fi,Se.contact.visible=!Fi,wp()};Je("reset").onclick=Aa;var bp=new ma,Sp=new bt,ml=null;wa.addEventListener("pointerdown",i=>ml=[i.clientX,i.clientY]);wa.addEventListener("pointerup",i=>{if(!ml||Math.hypot(i.clientX-ml[0],i.clientY-ml[1])>5)return;let t=wa.getBoundingClientRect();Sp.set(2*(i.clientX-t.left)/t.width-1,1-2*(i.clientY-t.top)/t.height),bp.setFromCamera(Sp,yi);let e=[];for(let a of Se?[Se]:ri)a.api.root.traverseVisible(o=>{o.isMesh&&e.push(o)});let n=bp.intersectObjects(e,!1)[0];if(!n)return;let r=n.object;if(Se){Xh=r.parent.name,Je("label").textContent=Se.name+" \xB7 "+Xh;return}for(;r.parent&&r.parent!==sr;)r=r.parent;let s=ri.find(a=>a.api.root===r);s&&gl(s)});function Ap(){let{width:i,height:t}=Tp.getBoundingClientRect();xi.setSize(i,t,!1),yi.aspect=i/t,yi.updateProjectionMatrix(),Aa()}Ap();gl(Mp?ri.find(i=>i.id===Mp.id):null);new ResizeObserver(Ap).observe(Tp);var Hh=0;xi.setAnimationLoop(i=>{let t=Hh?Math.min((i-Hh)/1e3,.12):0;Hh=i;for(let e of Se?[Se]:ri)e.api.update(t);if(Se&&Fi){let e=new Ye().setFromObject(Se.api.root).getCenter(new F);Se.api.root.updateMatrixWorld(!0);let n=Se.api.root.children[0];n.traverse(r=>{!r.isGroup||r===n||(r.parent===n?r.position.sub(e).multiplyScalar(1.47).add(e):r.position.multiplyScalar(1.29))})}Cr.update(),xi.render(sr,yi)});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
