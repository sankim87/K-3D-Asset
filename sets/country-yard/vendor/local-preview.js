(()=>{var er={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},nr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Au=0,uc=1,Ru=2;var _a=1,Go=2,ds=3,ps=0,fn=1,oe=2,mi=0,va=1,dc=2,pc=3,fc=4,Cu=5;var fs=100,Pu=101,Iu=102,Lu=103,Du=104,Nu=200,Uu=201,Fu=202,Ou=203,Bu=204,zu=205,ku=206,Gu=207,Hu=208,Vu=209,Wu=210,Xu=211,ju=212,qu=213,Yu=214,mc=0,gc=1,_c=2,Ho=3,vc=4,yc=5,xc=6,Mc=7,Zu=0,Ju=1,Ku=2,ei=0,bc=1,Sc=2,Tc=3,ya=4,Ec=5,wc=6,Ac=7;var Rc=300,ms=301,xr=302,Vo=303,Wo=304,xa=306,ln=1e3,ui=1001,ro=1002,pn=1003,$u=1004;var Ma=1005;var rn=1006,Xo=1007;var Mr=1008;var Un=1009,Cc=1010,Pc=1011,gs=1012,jo=1013,Ni=1014,Wn=1015,gi=1016,qo=1017,Yo=1018,_s=1020,Ic=35902,Lc=35899,Qu=1021,td=1022,ni=1023,ir=1026,br=1027,Zo=1028,Jo=1029,vs=1030,Dc=1031;var Nc=1033,Ko=33776,$o=33777,Qo=33778,tl=33779,Uc=35840,Fc=35841,Oc=35842,Bc=35843,zc=36196,kc=37492,Gc=37496,Hc=37488,Vc=37489,Wc=37490,Xc=37491,jc=37808,qc=37809,Yc=37810,Zc=37811,Jc=37812,Kc=37813,$c=37814,Qc=37815,th=37816,eh=37817,nh=37818,ih=37819,rh=37820,sh=37821,ah=36492,oh=36494,lh=36495,ch=36283,hh=36284,uh=36285,dh=36286;var js=2300,so=2301,io=2302,$l=2303,Ql=2400,tc=2401,ec=2402;var ed=0,nd=1,ii="",ze="srgb",mr="srgb-linear",qs="linear",Ee="srgb";var fr=7680;var id=512,rd=513,sd=514,el=515,ad=516,od=517,nl=518,ld=519,nc=35044;var ph="300 es",Pi=2e3,$r=2001;function Dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){let i=Ys("canvas");return i.style.display="block",i}var Kh={},Qr=null;function fh(...i){let t="THREE."+i.shift();Qr?Qr("log",t,...i):console.log(t,...i)}function hd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){let t="THREE."+(i=hd(i)).shift();if(Qr)Qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){let t="THREE."+(i=hd(i)).shift();if(Qr)Qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zs(...i){let t=i.join(" ");t in Kh||(Kh[t]=!0,Yt(...i))}function ud(i,t,e){return new Promise(function(n,r){setTimeout(function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}},e)})}var dd={[mc]:1,[_c]:6,[vc]:7,[Ho]:5,[gc]:0,[xc]:2,[Mc]:4,[yc]:3},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n!==void 0&&n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,Jr=Math.PI/180,ts=180/Math.PI;function Sr(){let i=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(hn[255&i]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[255&t]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[63&e|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[255&n]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function ic(i,t){return(i%t+t)%t}function Vs(i,t,e){return(1-e)*i+e*t}function Zr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var Tr={DEG2RAD:Jr,RAD2DEG:ts,generateUUID:Sr,clamp:se,euclideanModulo:ic,mapLinear:function(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)},inverseLerp:function(i,t,e){return i!==t?(e-i)/(t-i):0},lerp:Vs,damp:function(i,t,e,n){return Vs(i,t,1-Math.exp(-e*n))},pingpong:function(i,t=1){return t-Math.abs(ic(i,2*t)-t)},smoothstep:function(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*(3-2*i)},smootherstep:function(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*i*(i*(6*i-15)+10)},randInt:function(i,t){return i+Math.floor(Math.random()*(t-i+1))},randFloat:function(i,t){return i+Math.random()*(t-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&($h=i);let t=$h+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(i){return i*Jr},radToDeg:function(i){return i*ts},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),p=a((t-n)/2),f=s((n-t)/2),_=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*u,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*f,o*h,o*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:_n,denormalize:Zr},xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],p=s[a+0],f=s[a+1],_=s[a+2],d=s[a+3];if(u!==d||l!==p||c!==f||h!==_){let v=l*p+c*f+h*_+u*d;v<0&&(p=-p,f=-f,_=-_,d=-d,v=-v);let m=1-o;if(v<.9995){let g=Math.acos(v),y=Math.sin(g);m=Math.sin(m*g)/y,l=l*m+p*(o=Math.sin(o*g)/y),c=c*m+f*o,h=h*m+_*o,u=u*m+d*o}else{l=l*m+p*o,c=c*m+f*o,h=h*m+_*o,u=u*m+d*o;let g=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=g,c*=g,h*=g,u*=g}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],p=s[a+1],f=s[a+2],_=s[a+3];return t[e]=o*_+h*u+l*f-c*p,t[e+1]=l*_+h*p+c*u-o*f,t[e+2]=c*_+h*f+o*p-l*u,t[e+3]=h*_-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),p=l(n/2),f=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=p*h*u+c*f*_,this._y=c*f*u-p*h*_,this._z=c*h*_+p*f*u,this._w=c*h*u-p*f*_;break;case"YXZ":this._x=p*h*u+c*f*_,this._y=c*f*u-p*h*_,this._z=c*h*_-p*f*u,this._w=c*h*u+p*f*_;break;case"ZXY":this._x=p*h*u-c*f*_,this._y=c*f*u+p*h*_,this._z=c*h*_+p*f*u,this._w=c*h*u-p*f*_;break;case"ZYX":this._x=p*h*u-c*f*_,this._y=c*f*u+p*h*_,this._z=c*h*_-p*f*u,this._w=c*h*u+p*f*_;break;case"YZX":this._x=p*h*u+c*f*_,this._y=c*f*u+p*h*_,this._z=c*h*_-p*f*u,this._w=c*h*u-p*f*_;break;case"XZY":this._x=p*h*u-c*f*_,this._y=c*f*u-p*h*_,this._z=c*h*_+p*f*u,this._w=c*h*u+p*f*_;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return El.copy(this).projectOnVector(t),this.sub(El)}reflect(t){return this.sub(El.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new U,Qh=new sn,ae=class i{constructor(t,e,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],_=n[8],d=r[0],v=r[3],m=r[6],g=r[1],y=r[4],M=r[7],x=r[2],S=r[5],I=r[8];return s[0]=a*d+o*g+l*x,s[3]=a*v+o*y+l*S,s[6]=a*m+o*M+l*I,s[1]=c*d+h*g+u*x,s[4]=c*v+h*y+u*S,s[7]=c*m+h*M+u*I,s[2]=p*d+f*g+_*x,s[5]=p*v+f*y+_*S,s[8]=p*m+f*M+_*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*s,f=c*s-a*l,_=e*u+n*p+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/_;return t[0]=u*d,t[1]=(r*c-h*n)*d,t[2]=(o*n-r*a)*d,t[3]=p*d,t[4]=(h*e-r*l)*d,t[5]=(r*s-o*e)*d,t[6]=f*d,t[7]=(n*l-c*e)*d,t[8]=(a*e-n*s)*d,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(wl.makeScale(t,e)),this}rotate(t){return this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wl=new ae,tu=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===Ee&&(r.r=Ci(r.r),r.g=Ci(r.g),r.b=Ci(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(r.r=Kr(r.r),r.g=Kr(r.g),r.b=Kr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?qs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Zs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Zs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:t,whitePoint:n,transfer:qs,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var Me=Np();function Ci(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Kr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Or,ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Or===void 0&&(Or=Ys("canvas")),Or.width=t.width,Or.height=t.height;let r=Or.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ys("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Ci(s[a]/255);return n.putImageData(r,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*Ci(e[n]/255)):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Up=0,es=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Al(r[a].image)):s.push(Al(r[a]))}else s=Al(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Fp=0,Rl=new U,vn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Sr(),this.name="",this.source=new es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n:Yt(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ln:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case ln:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null,vn.DEFAULT_MAPPING=Rc,vn.DEFAULT_ANISOTROPY=1;var De=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],_=l[9],d=l[2],v=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-d)<.01&&Math.abs(_-v)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+d)<.1&&Math.abs(_+v)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(f+1)/2,x=(m+1)/2,S=(h+p)/4,I=(u+d)/4,L=(_+v)/4;return y>M&&y>x?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=S/n,s=I/n):M>x?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=S/r,s=L/r):x<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(x),n=I/s,r=L/s),this.set(n,r,s,e),this}let g=Math.sqrt((v-_)*(v-_)+(u-d)*(u-d)+(p-h)*(p-h));return Math.abs(g)<.001&&(g=1),this.x=(v-_)/g,this.y=(u-d)/g,this.z=(p-h)/g,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oo=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:n.depth},s=new vn(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new es(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Js=class extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ne=class i{constructor(t,e,n,r,s,a,o,l,c,h,u,p,f,_,d,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,u,p,f,_,d,v)}set(t,e,n,r,s,a,o,l,c,h,u,p,f,_,d,v){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=f,m[7]=_,m[11]=d,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Br.setFromMatrixColumn(t,0).length(),s=1/Br.setFromMatrixColumn(t,1).length(),a=1/Br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let p=a*h,f=a*u,_=o*h,d=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+_*c,e[5]=p-d*c,e[9]=-o*l,e[2]=d-p*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,_=c*h,d=c*u;e[0]=p+d*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=d+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,_=c*h,d=c*u;e[0]=p-d*o,e[4]=-a*u,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=d-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*u,_=o*h,d=o*u;e[0]=l*h,e[4]=_*c-f,e[8]=p*c+d,e[1]=l*u,e[5]=d*c+p,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,_=o*l,d=o*c;e[0]=l*h,e[4]=d-p*u,e[8]=_*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+_,e[10]=p-d*u}else if(t.order==="XZY"){let p=a*l,f=a*c,_=o*l,d=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+d,e[5]=a*h,e[9]=f*u-_,e[2]=_*u-f,e[6]=o*h,e[10]=d*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,Bp)}lookAt(t,e,n){let r=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),zi.crossVectors(n,An),zi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),zi.crossVectors(n,An)),zi.normalize(),Pa.crossVectors(An,zi),r[0]=zi.x,r[4]=Pa.x,r[8]=An.x,r[1]=zi.y,r[5]=Pa.y,r[9]=An.y,r[2]=zi.z,r[6]=Pa.z,r[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],_=n[2],d=n[6],v=n[10],m=n[14],g=n[3],y=n[7],M=n[11],x=n[15],S=r[0],I=r[4],L=r[8],A=r[12],z=r[1],C=r[5],R=r[9],O=r[13],V=r[2],K=r[6],W=r[10],T=r[14],X=r[3],lt=r[7],rt=r[11],Z=r[15];return s[0]=a*S+o*z+l*V+c*X,s[4]=a*I+o*C+l*K+c*lt,s[8]=a*L+o*R+l*W+c*rt,s[12]=a*A+o*O+l*T+c*Z,s[1]=h*S+u*z+p*V+f*X,s[5]=h*I+u*C+p*K+f*lt,s[9]=h*L+u*R+p*W+f*rt,s[13]=h*A+u*O+p*T+f*Z,s[2]=_*S+d*z+v*V+m*X,s[6]=_*I+d*C+v*K+m*lt,s[10]=_*L+d*R+v*W+m*rt,s[14]=_*A+d*O+v*T+m*Z,s[3]=g*S+y*z+M*V+x*X,s[7]=g*I+y*C+M*K+x*lt,s[11]=g*L+y*R+M*W+x*rt,s[15]=g*A+y*O+M*T+x*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],_=t[3],d=t[7],v=t[11],m=t[15],g=l*f-c*p,y=o*f-c*u,M=o*p-l*u,x=a*f-c*h,S=a*p-l*h,I=a*u-o*h;return e*(d*g-v*y+m*M)-n*(_*g-v*x+m*S)+r*(_*y-d*x+m*I)-s*(_*M-d*S+v*I)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],_=t[12],d=t[13],v=t[14],m=t[15],g=e*o-n*a,y=e*l-r*a,M=e*c-s*a,x=n*l-r*o,S=n*c-s*o,I=r*c-s*l,L=h*d-u*_,A=h*v-p*_,z=h*m-f*_,C=u*v-p*d,R=u*m-f*d,O=p*m-f*v,V=g*O-y*R+M*C+x*z-S*A+I*L;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/V;return t[0]=(o*O-l*R+c*C)*K,t[1]=(r*R-n*O-s*C)*K,t[2]=(d*I-v*S+m*x)*K,t[3]=(p*S-u*I-f*x)*K,t[4]=(l*z-a*O-c*A)*K,t[5]=(e*O-r*z+s*A)*K,t[6]=(v*M-_*I-m*y)*K,t[7]=(h*I-p*M+f*y)*K,t[8]=(a*R-o*z+c*L)*K,t[9]=(n*z-e*R-s*L)*K,t[10]=(_*S-d*M+m*g)*K,t[11]=(u*M-h*S-f*g)*K,t[12]=(o*A-a*C-l*L)*K,t[13]=(e*C-n*A+r*L)*K,t[14]=(d*y-_*x-v*g)*K,t[15]=(h*x-u*y+p*g)*K,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,p=s*c,f=s*h,_=s*u,d=a*h,v=a*u,m=o*u,g=l*c,y=l*h,M=l*u,x=n.x,S=n.y,I=n.z;return r[0]=(1-(d+m))*x,r[1]=(f+M)*x,r[2]=(_-y)*x,r[3]=0,r[4]=(f-M)*S,r[5]=(1-(p+m))*S,r[6]=(v+g)*S,r[7]=0,r[8]=(_+y)*I,r[9]=(v-g)*I,r[10]=(1-(p+d))*I,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Br.set(r[0],r[1],r[2]).length(),o=Br.set(r[4],r[5],r[6]).length(),l=Br.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Kn.copy(this);let c=1/a,h=1/o,u=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,e.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-r),p=(e+t)/(e-t),f=(n+r)/(n-r),_,d;if(l)_=s/(a-s),d=a*s/(a-s);else if(o===Pi)_=-(a+s)/(a-s),d=-2*a*s/(a-s);else{if(o!==$r)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);_=-a/(a-s),d=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-r),p=-(e+t)/(e-t),f=-(n+r)/(n-r),_,d;if(l)_=1/(a-s),d=a/(a-s);else if(o===Pi)_=-2/(a-s),d=-(a+s)/(a-s);else{if(o!==$r)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);_=-1/(a-s),d=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Br=new U,Kn=new ne,Op=new U(0,0,0),Bp=new U(1,1,1),zi=new U,Pa=new U,An=new U,nu=new ne,iu=new sn,Mn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],p=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var ns=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},zp=0,ru=new U,zr=new sn,Si=new ne,Ia=new U,Fs=new U,kp=new U,Gp=new sn,su=new U(1,0,0),au=new U(0,1,0),ou=new U(0,0,1),lu={type:"added"},Hp={type:"removed"},kr={type:"childadded",child:null},Cl={type:"childremoved",child:null},qe=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Mn,n=new sn,r=new U(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ne},normalMatrix:{value:new ae}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.multiply(zr),this}rotateOnWorldAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.premultiply(zr),this}rotateX(t){return this.rotateOnAxis(su,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(su,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Fs,Ia,this.up):Si.lookAt(Ia,Fs,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),zr.setFromRotationMatrix(Si),this.quaternion.premultiply(zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),kr.child=t,this.dispatchEvent(kr),kr.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hp),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};qe.DEFAULT_UP=new U(0,1,0),qe.DEFAULT_MATRIX_AUTO_UPDATE=!0,qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ge=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vp={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let d of t.hand.values()){let v=e.getJointPose(d,n),m=this._getHandJoint(c,d);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&p>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},La={h:0,s:0,l:0};function Pl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+6*(t-i)*e:e<.5?t:e<2/3?i+6*(t-i)*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Me.workingColorSpace){if(t=ic(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Pl(a,s,t+1/3),this.g=Pl(a,s,t),this.b=Pl(a,s,t-1/3)}return Me.colorSpaceToWorking(this,r),this}setStyle(t,e=ze){function n(s){s!==void 0&&parseFloat(s)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Me.workingToColorSpace(un.copy(this),t),65536*Math.round(se(255*un.r,0,255))+256*Math.round(se(255*un.g,0,255))+Math.round(se(255*un.b,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(un.copy(this),e);let n=un.r,r=un.g,s=un.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=ze){Me.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,r=un.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(La);let n=Vs(ki.h,La.h,e),r=Vs(ki.s,La.s,e),s=Vs(ki.l,La.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Zt;Zt.NAMES=pd;var gr=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new U,Ti=new U,Il=new U,Ei=new U,Gr=new U,Hr=new U,cu=new U,Ll=new U,Dl=new U,Nl=new U,Ul=new De,Fl=new De,Ol=new De,Ri=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),$n.subVectors(t,e),r.cross($n);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){$n.subVectors(r,e),Ti.subVectors(n,e),Il.subVectors(t,e);let a=$n.dot($n),o=$n.dot(Ti),l=$n.dot(Il),c=Ti.dot(Ti),h=Ti.dot(Il),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,_=(a*h-o*l)*p;return s.set(1-f-_,_,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ul,s.x),a.addScaledVector(Fl,s.y),a.addScaledVector(Ol,s.z),a}static isFrontFacing(t,e,n,r){return $n.subVectors(n,e),Ti.subVectors(t,e),$n.cross(Ti).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),.5*$n.cross(Ti).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Gr.subVectors(r,n),Hr.subVectors(s,n),Ll.subVectors(t,n);let l=Gr.dot(Ll),c=Hr.dot(Ll);if(l<=0&&c<=0)return e.copy(n);Dl.subVectors(t,r);let h=Gr.dot(Dl),u=Hr.dot(Dl);if(h>=0&&u<=h)return e.copy(r);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Gr,a);Nl.subVectors(t,s);let f=Gr.dot(Nl),_=Hr.dot(Nl);if(_>=0&&f<=_)return e.copy(s);let d=f*c-l*_;if(d<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Hr,o);let v=h*_-f*u;if(v<=0&&u-h>=0&&f-_>=0)return cu.subVectors(s,r),o=(u-h)/(u-h+(f-_)),e.copy(r).addScaledVector(cu,o);let m=1/(v+d+p);return a=d*m,o=p*m,e.copy(n).addScaledVector(Gr,a).addScaledVector(Hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ye=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(s,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),Na.subVectors(this.max,Os),Vr.subVectors(t.a,Os),Wr.subVectors(t.b,Os),Xr.subVectors(t.c,Os),Gi.subVectors(Wr,Vr),Hi.subVectors(Xr,Wr),hr.subVectors(Vr,Xr);let e=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-hr.z,hr.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,hr.z,0,-hr.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-hr.y,hr.x,0];return!!Bl(e,Vr,Wr,Xr,Na)&&(e=[1,0,0,0,1,0,0,0,1],!!Bl(e,Vr,Wr,Xr,Na)&&(Ua.crossVectors(Gi,Hi),e=[Ua.x,Ua.y,Ua.z],Bl(e,Vr,Wr,Xr,Na)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Qn).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,Da=new Ye,Vr=new U,Wr=new U,Xr=new U,Gi=new U,Hi=new U,hr=new U,Os=new U,Na=new U,Ua=new U,ur=new U;function Bl(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ur.fromArray(i,s);let o=r.x*Math.abs(ur.x)+r.y*Math.abs(ur.y)+r.z*Math.abs(ur.z),l=t.dot(ur),c=e.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Cm=Wp();function Wp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var je=new U,Fa=new xt,Xp=0,dn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_n(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zr(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zr(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zr(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),r=_n(r,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nc&&(t.usage=this.usage),t}};var Ks=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $s=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ut=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},jp=new Ye,Bs=new U,zl=new U,Hn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jp.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);let e=Bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=.5*(n-this.radius);this.center.addScaledVector(Bs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(zl)),this.expandByPoint(Bs.copy(t.center).sub(zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qp=0,kn=new ne,kl=new qe,jr=new U,Rn=new Ye,zs=new Ye,nn=new U,ie=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new((function(e){for(let n=e.length-1;n>=0;--n)if(e[n]>=65535)return!0;return!1})(t)?$s:Ks)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ae().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ye);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new U,1/0);if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Rn.min,zs.min),Rn.expandByPoint(nn),nn.addVectors(Rn.max,zs.max),Rn.expandByPoint(nn)):(Rn.expandByPoint(zs.min),Rn.expandByPoint(zs.max))}Rn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)nn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(nn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nn.fromBufferAttribute(o,c),l&&(jr.fromBufferAttribute(t,c),nn.add(jr)),r=Math.max(r,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new U,l[L]=new U;let c=new U,h=new U,u=new U,p=new xt,f=new xt,_=new xt,d=new U,v=new U;function m(L,A,z){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,z),p.fromBufferAttribute(s,L),f.fromBufferAttribute(s,A),_.fromBufferAttribute(s,z),h.sub(c),u.sub(c),f.sub(p),_.sub(p);let C=1/(f.x*_.y-_.x*f.y);isFinite(C)&&(d.copy(h).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(C),v.copy(u).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(C),o[L].add(d),o[A].add(d),o[z].add(d),l[L].add(v),l[A].add(v),l[z].add(v))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let L=0,A=g.length;L<A;++L){let z=g[L],C=z.start;for(let R=C,O=C+z.count;R<O;R+=3)m(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new U,M=new U,x=new U,S=new U;function I(L){x.fromBufferAttribute(r,L),S.copy(x);let A=o[L];y.copy(A),y.sub(x.multiplyScalar(x.dot(A))).normalize(),M.crossVectors(S,A);let z=M.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,z)}for(let L=0,A=g.length;L<A;++L){let z=g[L],C=z.start;for(let R=C,O=C+z.count;R<O;R+=3)I(t.getX(R+0)),I(t.getX(R+1)),I(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let p=0,f=t.count;p<f;p+=3){let _=t.getX(p+0),d=t.getX(p+1),v=t.getX(p+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,d),a.fromBufferAttribute(e,v),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,d),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,_=0;for(let d=0,v=l.length;d<v;d++){f=o.isInterleavedBufferAttribute?l[d]*o.data.stride+o.offset:l[d]*h;for(let m=0;m<h;m++)p[_++]=c[f++]}return new dn(p,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=t(r[o],n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let p=t(c[h],n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pm=new U;var Yp=0,Ii=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n:Yt(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Im=new U,Lm=new U,Dm=new U,Nm=new xt,Um=new xt,Fm=new ne,Om=new U,Bm=new U,zm=new U,km=new xt,Gm=new xt,Hm=new xt;var Vm=new U,Wm=new U;var Ai=new U,Gl=new U,Oa=new U,Vi=new U,Hl=new U,Ba=new U,Vl=new U,pi=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Gl.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(Gl);let s=.5*t.distanceTo(e),a=-this.direction.dot(Oa),o=Vi.dot(this.direction),l=-Vi.dot(Oa),c=Vi.lengthSq(),h=Math.abs(1-a*a),u,p,f,_;if(h>0)if(u=a*l-o,p=a*o-l,_=s*h,u>=0)if(p>=-_)if(p<=_){let d=1/h;u*=d,p*=d,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=s,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-_?(u=Math.max(0,-(-a*s+o)),p=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+p*(p+2*l)+c):p<=_?(u=0,p=Math.min(Math.max(-s,-l),s),f=p*(p+2*l)+c):(u=Math.max(0,-(a*s+o)),p=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+p*(p+2*l)+c);else p=a>0?-s:s,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Gl).addScaledVector(Oa,p),f}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),r=Ai.dot(Ai)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,r=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,r=(t.min.x-p.x)*c),h>=0?(s=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,e)))}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,r,s){Hl.subVectors(e,t),Ba.subVectors(n,t),Vl.crossVectors(Hl,Ba);let a,o=this.direction.dot(Vl);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Vi.subVectors(this.origin,t);let l=a*this.direction.dot(Ba.crossVectors(Vi,Ba));if(l<0)return null;let c=a*this.direction.dot(Hl.cross(Vi));if(c<0||l+c>o)return null;let h=-a*Vi.dot(Vl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Li=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hu=new ne,dr=new pi,za=new Hn,uu=new U,ka=new U,Ga=new U,Ha=new U,Wl=new U,Va=new U,du=new U,Wa=new U,Wt=class extends qe{constructor(t=new ie,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Va.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Wl.fromBufferAttribute(u,t),a?Va.addScaledVector(Wl,h):Va.addScaledVector(Wl.sub(e),h))}e.add(Va)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),dr.copy(t.ray).recast(t.near),za.containsPoint(dr.origin)===!1&&(dr.intersectSphere(za,uu)===null||dr.origin.distanceToSquared(uu)>(t.far-t.near)**2))return;hu.copy(s).invert(),dr.copy(t.ray).applyMatrix4(hu),n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,dr)}}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,d=p.length;_<d;_++){let v=p[_],m=a[v.materialIndex];for(let g=Math.max(v.start,f.start),y=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));g<y;g+=3)r=Xa(this,m,t,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let _=Math.max(0,f.start),d=Math.min(o.count,f.start+f.count);_<d;_+=3)r=Xa(this,a,t,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),e.push(r));else if(l!==void 0)if(Array.isArray(a))for(let _=0,d=p.length;_<d;_++){let v=p[_],m=a[v.materialIndex];for(let g=Math.max(v.start,f.start),y=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));g<y;g+=3)r=Xa(this,m,t,n,c,h,u,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let _=Math.max(0,f.start),d=Math.min(l.count,f.start+f.count);_<d;_+=3)r=Xa(this,a,t,n,c,h,u,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}};function Xa(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,ka),i.getVertexPosition(l,Ga),i.getVertexPosition(c,Ha);let h=(function(u,p,f,_,d,v,m,g){let y;if(y=p.side===1?_.intersectTriangle(m,v,d,!0,g):_.intersectTriangle(d,v,m,p.side===0,g),y===null)return null;Wa.copy(g),Wa.applyMatrix4(u.matrixWorld);let M=f.ray.origin.distanceTo(Wa);return M<f.near||M>f.far?null:{distance:M,point:Wa.clone(),object:u}})(i,t,e,n,ka,Ga,Ha,du);if(h){let u=new U;Ri.getBarycoord(du,ka,Ga,Ha,u),r&&(h.uv=Ri.getInterpolatedAttribute(r,o,l,c,u,new xt)),s&&(h.uv1=Ri.getInterpolatedAttribute(s,o,l,c,u,new xt)),a&&(h.normal=Ri.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new U,materialIndex:0};Ri.getNormal(ka,Ga,Ha,p.normal),h.face=p,h.barycoord=u}return h}var Xm=new U,jm=new De,qm=new De,Ym=new U,Zm=new ne,Jm=new U,Km=new Hn,$m=new ne,Qm=new pi;var Qs=class extends vn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=1003,h=1003,u,p){super(null,a,o,l,c,h,r,s,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tg=new ne,eg=new ne;var ta=class extends dn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qr=new ne,pu=new ne,ja=[],fu=new Ye,Zp=new ne,ks=new Wt,Gs=new Hn,qi=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(16*n),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ye),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),fu.copy(t.boundingBox).applyMatrix4(qr),this.boundingBox.union(fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),Gs.copy(t.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=t*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qr),pu.multiplyMatrices(n,qr),ks.matrixWorld=pu,ks.raycast(t,ja);for(let a=0,o=ja.length;a<o;a++){let l=ja[a];l.instanceId=s,l.object=this,e.push(l)}ja.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(r*this.count),r,this.count,Zo,Wn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xl=new U,Jp=new U,Kp=new ae,Gn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Xl.subVectors(n,e).cross(Jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Xl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kp.getNormalMatrix(t),r=this.coplanarPoint(Xl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pr=new Hn,$p=new xt(.5,.5),qa=new U,Yi=class{constructor(t=new Gn,e=new Gn,n=new Gn,r=new Gn,s=new Gn,a=new Gn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],p=s[6],f=s[7],_=s[8],d=s[9],v=s[10],m=s[11],g=s[12],y=s[13],M=s[14],x=s[15];if(r[0].setComponents(c-a,f-h,m-_,x-g).normalize(),r[1].setComponents(c+a,f+h,m+_,x+g).normalize(),r[2].setComponents(c+o,f+u,m+d,x+y).normalize(),r[3].setComponents(c-o,f-u,m-d,x-y).normalize(),n)r[4].setComponents(l,p,v,M).normalize(),r[5].setComponents(c-l,f-p,m-v,x-M).normalize();else if(r[4].setComponents(c-l,f-p,m-v,x-M).normalize(),e===Pi)r[5].setComponents(c+l,f+p,m+v,x+M).normalize();else{if(e!==$r)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);r[5].setComponents(l,p,v,M).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let e=$p.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(qa.x=r.normal.x>0?t.max.x:t.min.x,qa.y=r.normal.y>0?t.max.y:t.min.y,qa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oi=new ne,li=new Yi,co=class i{constructor(){this.coordinateSystem=Pi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.containsPoint(t))return!0}return!1}clone(){return new i}};var rc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},ng=new ne,ig=new Zt(1,1,1),rg=new Yi,sg=new co,ag=new Ye,og=new Hn,lg=new U,cg=new U,hg=new U,ug=new rc,dg=new Wt;var pg=new U,fg=new U,mg=new ne,gg=new pi,_g=new Hn,vg=new U,yg=new U;var xg=new U,Mg=new U;var bg=new ne,Sg=new pi,Tg=new Hn,Eg=new U;var ea=class extends vn{constructor(t=[],e=301,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},In=class extends vn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zi=class extends vn{constructor(t,e,n=1014,r,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==ir&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ho=class extends Zi{constructor(t,e=1014,n=301,r,s,a=1003,o=1003,l,c=1026){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ln=class i extends ie{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;function _(d,v,m,g,y,M,x,S,I,L,A){let z=M/I,C=x/L,R=M/2,O=x/2,V=S/2,K=I+1,W=L+1,T=0,X=0,lt=new U;for(let rt=0;rt<W;rt++){let Z=rt*C-O;for(let $=0;$<K;$++){let k=$*z-R;lt[d]=k*g,lt[v]=Z*y,lt[m]=V,c.push(lt.x,lt.y,lt.z),lt[d]=0,lt[v]=0,lt[m]=S>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push($/I),u.push(1-rt/L),T+=1}}for(let rt=0;rt<L;rt++)for(let Z=0;Z<I;Z++){let $=p+Z+K*rt,k=p+Z+K*(rt+1),H=p+(Z+1)+K*(rt+1),D=p+(Z+1)+K*rt;l.push($,k,D),l.push(k,H,D),X+=6}o.addGroup(f,X,A),f+=X,p+=T}_("z","y","x",-1,-1,n,e,t,a,s,0),_("z","y","x",1,-1,n,e,-t,a,s,1),_("x","z","y",1,1,t,n,e,r,a,2),_("x","z","y",1,-1,t,n,-e,r,a,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},uo=class i extends ie{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,f=2*u+p,_=2*n+s,d=r+1,v=new U,m=new U;for(let g=0;g<=_;g++){let y=0,M=0,x=0,S=0;if(g<=n){let A=g/n,z=A*Math.PI/2;M=-h-t*Math.cos(z),x=t*Math.sin(z),S=-t*Math.cos(z),y=A*u}else if(g<=n+s){let A=(g-n)/s;M=A*e-h,x=t,S=0,y=u+A*p}else{let A=(g-n-s)/n,z=A*Math.PI/2;M=h+t*Math.sin(z),x=t*Math.cos(z),S=t*Math.sin(z),y=u+p+A*u}let I=Math.max(0,Math.min(1,y/f)),L=0;g===0?L=.5/r:g===_&&(L=-.5/r);for(let A=0;A<=r;A++){let z=A/r,C=z*Math.PI*2,R=Math.sin(C),O=Math.cos(C);m.x=-x*O,m.y=M,m.z=x*R,o.push(m.x,m.y,m.z),v.set(-x*O,S,x*R),v.normalize(),l.push(v.x,v.y,v.z),c.push(z+L,I)}if(g>0){let A=(g-1)*d;for(let z=0;z<r;z++){let C=A+z,R=A+z+1,O=g*d+z,V=g*d+z+1;a.push(C,R,O),a.push(R,V,O)}}}this.setIndex(a),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ji=class i extends ie{constructor(t=1,e=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new U,h=new xt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class i extends ie{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],p=[],f=[],_=0,d=[],v=n/2,m=0;function g(y){let M=_,x=new xt,S=new U,I=0,L=y===!0?t:e,A=y===!0?1:-1;for(let C=1;C<=r;C++)u.push(0,v*A,0),p.push(0,A,0),f.push(.5,.5),_++;let z=_;for(let C=0;C<=r;C++){let R=C/r*l+o,O=Math.cos(R),V=Math.sin(R);S.x=L*V,S.y=v*A,S.z=L*O,u.push(S.x,S.y,S.z),p.push(0,A,0),x.x=.5*O+.5,x.y=.5*V*A+.5,f.push(x.x,x.y),_++}for(let C=0;C<r;C++){let R=M+C,O=z+C;y===!0?h.push(O,O+1,R):h.push(O+1,O,R),I+=3}c.addGroup(m,I,y===!0?1:2),m+=I}(function(){let y=new U,M=new U,x=0,S=(e-t)/n;for(let I=0;I<=s;I++){let L=[],A=I/s,z=A*(e-t)+t;for(let C=0;C<=r;C++){let R=C/r,O=R*l+o,V=Math.sin(O),K=Math.cos(O);M.x=z*V,M.y=-A*n+v,M.z=z*K,u.push(M.x,M.y,M.z),y.set(V,S,K).normalize(),p.push(y.x,y.y,y.z),f.push(R,1-A),L.push(_++)}d.push(L)}for(let I=0;I<r;I++)for(let L=0;L<s;L++){let A=d[L][I],z=d[L+1][I],C=d[L+1][I+1],R=d[L][I+1];(t>0||L!==0)&&(h.push(A,z,R),x+=3),(e>0||L!==s-1)&&(h.push(z,C,R),x+=3)}c.addGroup(m,x,0),m+=x})(),a===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(p,3)),this.setAttribute("uv",new Ut(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rs=class i extends bn{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ki=class i extends ie{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];function o(f,_,d,v){let m=v+1,g=[];for(let y=0;y<=m;y++){g[y]=[];let M=f.clone().lerp(d,y/m),x=_.clone().lerp(d,y/m),S=m-y;for(let I=0;I<=S;I++)g[y][I]=I===0&&y===m?M:M.clone().lerp(x,I/S)}for(let y=0;y<m;y++)for(let M=0;M<2*(m-y)-1;M++){let x=Math.floor(M/2);M%2==0?(l(g[y][x+1]),l(g[y+1][x]),l(g[y][x])):(l(g[y][x+1]),l(g[y+1][x+1]),l(g[y+1][x]))}}function l(f){s.push(f.x,f.y,f.z)}function c(f,_){let d=3*f;_.x=t[d+0],_.y=t[d+1],_.z=t[d+2]}function h(f,_,d,v){v<0&&f.x===1&&(a[_]=f.x-1),d.x===0&&d.z===0&&(a[_]=v/2/Math.PI+.5)}function u(f){return Math.atan2(f.z,-f.x)}function p(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}(function(f){let _=new U,d=new U,v=new U;for(let m=0;m<e.length;m+=3)c(e[m+0],_),c(e[m+1],d),c(e[m+2],v),o(_,d,v,f)})(r),(function(f){let _=new U;for(let d=0;d<s.length;d+=3)_.x=s[d+0],_.y=s[d+1],_.z=s[d+2],_.normalize().multiplyScalar(f),s[d+0]=_.x,s[d+1]=_.y,s[d+2]=_.z})(n),(function(){let f=new U;for(let _=0;_<s.length;_+=3){f.x=s[_+0],f.y=s[_+1],f.z=s[_+2];let d=u(f)/2/Math.PI+.5,v=p(f)/Math.PI+.5;a.push(d,1-v)}(function(){let _=new U,d=new U,v=new U,m=new U,g=new xt,y=new xt,M=new xt;for(let x=0,S=0;x<s.length;x+=9,S+=6){_.set(s[x+0],s[x+1],s[x+2]),d.set(s[x+3],s[x+4],s[x+5]),v.set(s[x+6],s[x+7],s[x+8]),g.set(a[S+0],a[S+1]),y.set(a[S+2],a[S+3]),M.set(a[S+4],a[S+5]),m.copy(_).add(d).add(v).divideScalar(3);let I=u(m);h(g,S+0,_,I),h(y,S+2,d,I),h(M,S+4,v,I)}})(),(function(){for(let _=0;_<a.length;_+=6){let d=a[_+0],v=a[_+2],m=a[_+4],g=Math.max(d,v,m),y=Math.min(d,v,m);g>.9&&y<.1&&(d<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),m<.2&&(a[_+4]+=1))}})()})(),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(s.slice(),3)),this.setAttribute("uv",new Ut(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},po=class i extends Ki{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ya=new U,Za=new U,jl=new U,Ja=new Ri,fo=class extends ie{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(Jr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p={},f=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:d,b:v,c:m}=Ja;if(d.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Ja.getNormal(jl),u[0]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,u[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let y=(g+1)%3,M=u[g],x=u[y],S=Ja[h[g]],I=Ja[h[y]],L=`${M}_${x}`,A=`${x}_${M}`;A in p&&p[A]?(jl.dot(p[A].normal)<=s&&(f.push(S.x,S.y,S.z),f.push(I.x,I.y,I.z)),p[A]=null):L in p||(p[L]={index0:c[g],index1:c[y],normal:jl.clone()})}}for(let _ in p)if(p[_]){let{index0:d,index1:v}=p[_];Ya.fromBufferAttribute(o,d),Za.fromBufferAttribute(o,v),f.push(Ya.x,Ya.y,Ya.z),f.push(Za.x,Za.y,Za.z)}this.setAttribute("position",new Ut(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;a=e||t*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new xt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,r=[],s=[],a=[],o=new U,l=new ne;for(let f=0;f<=t;f++){let _=f/t;r[f]=this.getTangentAt(_,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(se(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(se(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let _=1;_<=t;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],f*_)),a[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ss=class extends Dn{constructor(t=0,e=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new xt){let n=e,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mo=class extends ss{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,f*=h,r(a,o,p,f)},calc:function(s){let a=s*s;return i+t*s+e*a+n*(a*s)}}}var Ka=new U,ql=new mh,Yl=new mh,Zl=new mh,$i=class extends Dn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new U){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Ka.subVectors(r[0],r[1]).add(r[0]),o=Ka);let u=r[c%s],p=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Ka.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ka),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(o.distanceToSquared(u),f),d=Math.pow(u.distanceToSquared(p),f),v=Math.pow(p.distanceToSquared(l),f);d<1e-4&&(d=1),_<1e-4&&(_=d),v<1e-4&&(v=d),ql.initNonuniformCatmullRom(o.x,u.x,p.x,l.x,_,d,v),Yl.initNonuniformCatmullRom(o.y,u.y,p.y,l.y,_,d,v),Zl.initNonuniformCatmullRom(o.z,u.z,p.z,l.z,_,d,v)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(o.x,u.x,p.x,l.x,this.tension),Yl.initCatmullRom(o.y,u.y,p.y,l.y,this.tension),Zl.initCatmullRom(o.z,u.z,p.z,l.z,this.tension));return n.set(ql.calc(h),Yl.calc(h),Zl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new U().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mu(i,t,e,n,r){let s=.5*(n-t),a=.5*(r-e),o=i*i;return(2*e-2*n+s+a)*(i*o)+(-3*e+3*n-2*s-a)*o+s*i+e}function Ws(i,t,e,n){return(function(r,s){let a=1-r;return a*a*s})(i,t)+(function(r,s){return 2*(1-r)*r*s})(i,e)+(function(r,s){return r*r*s})(i,n)}function Xs(i,t,e,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,t)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,e)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var ia=class extends Dn{constructor(t=new xt,e=new xt,n=new xt,r=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new xt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Xs(t,r.x,s.x,a.x,o.x),Xs(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends Dn{constructor(t=new U,e=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new U){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Xs(t,r.x,s.x,a.x,o.x),Xs(t,r.y,s.y,a.y,o.y),Xs(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends Dn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Di=class extends Dn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Dn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Ws(t,r.x,s.x,a.x),Ws(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends Dn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Ws(t,r.x,s.x,a.x),Ws(t,r.y,s.y,a.y),Ws(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(mu(o,l.x,c.x,h.x,u.x),mu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new xt().fromArray(r))}return this}},_o=Object.freeze({__proto__:null,ArcCurve:mo,CatmullRomCurve3:$i,CubicBezierCurve:ia,CubicBezierCurve3:go,EllipseCurve:ss,LineCurve:ra,LineCurve3:Di,QuadraticBezierCurve:sa,QuadraticBezierCurve3:_r,SplineCurve:aa}),Qi=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _o[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new _o[r.type]().fromJSON(r))}return this}},oa=class extends Qi{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ra(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new sa(this.currentPoint.clone(),new xt(t,e),new xt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new ia(this.currentPoint.clone(),new xt(t,e),new xt(n,r),new xt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new ss(t,e,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ze=class extends oa{constructor(t){super(t),this.uuid=Sr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new oa().fromJSON(r))}return this}};function Qp(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=gu(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,u,p,f){let _=[];for(let d=0,v=u.length;d<v;d++){let m=gu(h,u[d]*f,d<v-1?u[d+1]*f:h.length,f,!1);m===m.next&&(m.steiner=!0),_.push(o0(m))}_.sort(r0);for(let d=0;d<_.length;d++)p=s0(_[d],p);return p})(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let p=e;p<r;p+=e){let f=i[p],_=i[p+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return la(s,a,e,o,l,c,0),a}function gu(i,t,e,n,r){let s;if(r===(function(a,o,l,c){let h=0;for(let u=o,p=l-c;u<l;u+=c)h+=(a[p]-a[u])*(a[u+1]+a[p+1]),p=u;return h})(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=_u(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=_u(a/n|0,i[a],i[a+1],s);return s&&as(s,s.next)&&(ha(s),s=s.next),s}function vr(i,t){if(!i)return i;t||(t=i);let e,n=i;do if(e=!1,n.steiner||!as(n,n.next)&&ke(n.prev,n,n.next)!==0)n=n.next;else{if(ha(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function la(i,t,e,n,r,s,a){if(!i)return;!a&&s&&(function(l,c,h,u){let p=l;do p.z===0&&(p.z=sc(p.x,p.y,c,h,u)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==l);p.prevZ.nextZ=null,p.prevZ=null,(function(f){let _,d=1;do{let v,m=f;f=null;let g=null;for(_=0;m;){_++;let y=m,M=0;for(let S=0;S<d&&(M++,y=y.nextZ,y);S++);let x=d;for(;M>0||x>0&&y;)M!==0&&(x===0||!y||m.z<=y.z)?(v=m,m=m.nextZ,M--):(v=y,y=y.nextZ,x--),g?g.nextZ=v:f=v,v.prevZ=g,g=v;m=y}g.nextZ=null,d*=2}while(_>1)})(p)})(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?e0(i,n,r,s):t0(i))t.push(l.i,i.i,c.i),ha(i),i=c.next,o=c.next;else if((i=c)===o){a?a===1?la(i=n0(vr(i),t),t,e,n,r,s,2):a===2&&i0(i,t,e,n,r,s):la(vr(i),t,e,n,r,s,1);break}}}function t0(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),u=Math.min(o,l,c),p=Math.max(r,s,a),f=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=p&&_.y>=u&&_.y<=f&&Hs(r,o,s,l,a,c,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function e0(i,t,e,n){let r=i.prev,s=i,a=i.next;if(ke(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,p=a.y,f=Math.min(o,l,c),_=Math.min(h,u,p),d=Math.max(o,l,c),v=Math.max(h,u,p),m=sc(f,_,t,e,n),g=sc(d,v,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=g;){if(y.x>=f&&y.x<=d&&y.y>=_&&y.y<=v&&y!==r&&y!==a&&Hs(o,h,l,u,c,p,y.x,y.y)&&ke(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=d&&M.y>=_&&M.y<=v&&M!==r&&M!==a&&Hs(o,h,l,u,c,p,M.x,M.y)&&ke(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=d&&y.y>=_&&y.y<=v&&y!==r&&y!==a&&Hs(o,h,l,u,c,p,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=g;){if(M.x>=f&&M.x<=d&&M.y>=_&&M.y<=v&&M!==r&&M!==a&&Hs(o,h,l,u,c,p,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function n0(i,t){let e=i;do{let n=e.prev,r=e.next.next;!as(n,r)&&md(n,e,e.next,r)&&ca(n,r)&&ca(r,n)&&(t.push(n.i,e.i,r.i),ha(e),ha(e.next),e=i=r),e=e.next}while(e!==i);return vr(e)}function i0(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&l0(a,o)){let l=gd(a,o);return a=vr(a,a.next),l=vr(l,l.next),la(a,t,e,n,r,s,0),void la(l,t,e,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function r0(i,t){let e=i.x-t.x;return e===0&&(e=i.y-t.y,e===0)&&(e=(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function s0(i,t){let e=(function(r,s){let a=s,o=r.x,l=r.y,c,h=-1/0;if(as(r,a))return a;do{if(as(r,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let d=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(d<=o&&d>h&&(h=d,c=a.x<a.next.x?a:a.next,d===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,p=c.x,f=c.y,_=1/0;a=c;do{if(o>=a.x&&a.x>=p&&o!==a.x&&fd(l<f?o:h,l,p,f,l<f?h:o,l,a.x,a.y)){let d=Math.abs(l-a.y)/(o-a.x);ca(a,r)&&(d<_||d===_&&(a.x>c.x||a.x===c.x&&a0(c,a)))&&(c=a,_=d)}a=a.next}while(a!==u);return c})(i,t);if(!e)return t;let n=gd(e,i);return vr(n,n.next),vr(e,e.next)}function a0(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function sc(i,t,e,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-e)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function o0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fd(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function Hs(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&fd(i,t,e,n,r,s,a,o)}function l0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!(function(e,n){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==n.i&&r.next.i!==n.i&&md(r,r.next,e,n))return!0;r=r.next}while(r!==e);return!1})(i,t)&&(ca(i,t)&&ca(t,i)&&(function(e,n){let r=e,s=!1,a=(e.x+n.x)/2,o=(e.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==e);return s})(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||as(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function as(i,t){return i.x===t.x&&i.y===t.y}function md(i,t,e,n){let r=Qa(ke(i,t,e)),s=Qa(ke(i,t,n)),a=Qa(ke(e,n,i)),o=Qa(ke(e,n,t));return r!==s&&a!==o||!(r!==0||!$a(i,e,t))||!(s!==0||!$a(i,n,t))||!(a!==0||!$a(e,i,n))||!(o!==0||!$a(e,t,n))}function $a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qa(i){return i>0?1:i<0?-1:0}function ca(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function gd(i,t){let e=ac(i.i,i.x,i.y),n=ac(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function _u(i,t,e,n){let r=ac(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ac(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var oc=class{static triangulate(t,e,n=2){return Qp(t,e,n)}},hi=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return .5*n}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];vu(t),yu(n,t);let a=t.length;e.forEach(vu);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,yu(n,e[l]);let o=oc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function vu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var $e=class i extends ie{constructor(t=new Ze([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++)a(t[o]);function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled===void 0||e.bevelEnabled,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,d=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:c0,y,M,x,S,I,L=!1;if(m){y=m.getSpacedPoints(h),L=!0,p=!1;let B=!!m.isCatmullRomCurve3&&m.closed;M=m.computeFrenetFrames(h,B),x=new U,S=new U,I=new U}p||(v=0,f=0,_=0,d=0);let A=o.extractPoints(c),z=A.shape,C=A.holes;if(!hi.isClockWise(z)){z=z.reverse();for(let B=0,b=C.length;B<b;B++){let P=C[B];hi.isClockWise(P)&&(C[B]=P.reverse())}}function R(B){let b=10000000000000001e-36,P=B[0];for(let j=1;j<=B.length;j++){let q=j%B.length,Y=B[q],J=Y.x-P.x,Q=Y.y-P.y,dt=J*J+Q*Q,tt=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(P.x),Math.abs(P.y));dt<=b*tt*tt?(B.splice(q,1),j--):P=Y}}R(z),C.forEach(R);let O=C.length,V=z;for(let B=0;B<O;B++){let b=C[B];z=z.concat(b)}function K(B,b,P){return b||qt("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(b,P)}let W=z.length;function T(B,b,P){let j,q,Y,J=B.x-b.x,Q=B.y-b.y,dt=P.x-B.x,tt=P.y-B.y,nt=J*J+Q*Q,st=J*tt-Q*dt;if(Math.abs(st)>Number.EPSILON){let gt=Math.sqrt(nt),St=Math.sqrt(dt*dt+tt*tt),bt=b.x-Q/gt,ut=b.y+J/gt,vt=((P.x-tt/St-bt)*tt-(P.y+dt/St-ut)*dt)/(J*tt-Q*dt);j=bt+J*vt-B.x,q=ut+Q*vt-B.y;let ht=j*j+q*q;if(ht<=2)return new xt(j,q);Y=Math.sqrt(ht/2)}else{let gt=!1;J>Number.EPSILON?dt>Number.EPSILON&&(gt=!0):J<-Number.EPSILON?dt<-Number.EPSILON&&(gt=!0):Math.sign(Q)===Math.sign(tt)&&(gt=!0),gt?(j=-Q,q=J,Y=Math.sqrt(nt)):(j=J,q=Q,Y=Math.sqrt(nt/2))}return new xt(j/Y,q/Y)}let X=[];for(let B=0,b=V.length,P=b-1,j=B+1;B<b;B++,P++,j++)P===b&&(P=0),j===b&&(j=0),X[B]=T(V[B],V[P],V[j]);let lt=[],rt,Z,$=X.concat();for(let B=0,b=O;B<b;B++){let P=C[B];rt=[];for(let j=0,q=P.length,Y=q-1,J=j+1;j<q;j++,Y++,J++)Y===q&&(Y=0),J===q&&(J=0),rt[j]=T(P[j],P[Y],P[J]);lt.push(rt),$=$.concat(rt)}if(v===0)Z=hi.triangulateShape(V,C);else{let B=[],b=[];for(let P=0;P<v;P++){let j=P/v,q=f*Math.cos(j*Math.PI/2),Y=_*Math.sin(j*Math.PI/2)+d;for(let J=0,Q=V.length;J<Q;J++){let dt=K(V[J],X[J],Y);it(dt.x,dt.y,-q),j===0&&B.push(dt)}for(let J=0,Q=O;J<Q;J++){let dt=C[J];rt=lt[J];let tt=[];for(let nt=0,st=dt.length;nt<st;nt++){let gt=K(dt[nt],rt[nt],Y);it(gt.x,gt.y,-q),j===0&&tt.push(gt)}j===0&&b.push(tt)}}Z=hi.triangulateShape(B,b)}let k=Z.length,H=_+d;for(let B=0;B<W;B++){let b=p?K(z[B],$[B],H):z[B];L?(S.copy(M.normals[0]).multiplyScalar(b.x),x.copy(M.binormals[0]).multiplyScalar(b.y),I.copy(y[0]).add(S).add(x),it(I.x,I.y,I.z)):it(b.x,b.y,0)}for(let B=1;B<=h;B++)for(let b=0;b<W;b++){let P=p?K(z[b],$[b],H):z[b];L?(S.copy(M.normals[B]).multiplyScalar(P.x),x.copy(M.binormals[B]).multiplyScalar(P.y),I.copy(y[B]).add(S).add(x),it(I.x,I.y,I.z)):it(P.x,P.y,u/h*B)}for(let B=v-1;B>=0;B--){let b=B/v,P=f*Math.cos(b*Math.PI/2),j=_*Math.sin(b*Math.PI/2)+d;for(let q=0,Y=V.length;q<Y;q++){let J=K(V[q],X[q],j);it(J.x,J.y,u+P)}for(let q=0,Y=C.length;q<Y;q++){let J=C[q];rt=lt[q];for(let Q=0,dt=J.length;Q<dt;Q++){let tt=K(J[Q],rt[Q],j);L?it(tt.x,tt.y+y[h-1].y,y[h-1].x+P):it(tt.x,tt.y,u+P)}}}function D(B,b){let P=B.length;for(;--P>=0;){let j=P,q=P-1;q<0&&(q=B.length-1);for(let Y=0,J=h+2*v;Y<J;Y++){let Q=W*Y,dt=W*(Y+1);E(b+j+Q,b+q+Q,b+q+dt,b+j+dt)}}}function it(B,b,P){l.push(B),l.push(b),l.push(P)}function ot(B,b,P){w(B),w(b),w(P);let j=r.length/3,q=g.generateTopUV(n,r,j-3,j-2,j-1);F(q[0]),F(q[1]),F(q[2])}function E(B,b,P,j){w(B),w(b),w(j),w(b),w(P),w(j);let q=r.length/3,Y=g.generateSideWallUV(n,r,q-6,q-3,q-2,q-1);F(Y[0]),F(Y[1]),F(Y[3]),F(Y[1]),F(Y[2]),F(Y[3])}function w(B){r.push(l[3*B+0]),r.push(l[3*B+1]),r.push(l[3*B+2])}function F(B){s.push(B.x),s.push(B.y)}(function(){let B=r.length/3;if(p){let b=0,P=W*b;for(let j=0;j<k;j++){let q=Z[j];ot(q[2]+P,q[1]+P,q[0]+P)}b=h+2*v,P=W*b;for(let j=0;j<k;j++){let q=Z[j];ot(q[0]+P,q[1]+P,q[2]+P)}}else{for(let b=0;b<k;b++){let P=Z[b];ot(P[2],P[1],P[0])}for(let b=0;b<k;b++){let P=Z[b];ot(P[0]+W*h,P[1]+W*h,P[2]+W*h)}}n.addGroup(B,r.length/3-B,0)})(),(function(){let B=r.length/3,b=0;D(V,b),b+=V.length;for(let P=0,j=C.length;P<j;P++){let q=C[P];D(q,b),b+=q.length}n.addGroup(B,r.length/3-B,1)})()}this.setAttribute("position",new Ut(r,3)),this.setAttribute("uv",new Ut(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n,r){if(r.shapes=[],Array.isArray(e))for(let s=0,a=e.length;s<a;s++){let o=e[s];r.shapes.push(o.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new _o[r.type]().fromJSON(r)),new i(n,t.options)}},c0={generateTopUV:function(i,t,e,n,r){let s=t[3*e],a=t[3*e+1],o=t[3*n],l=t[3*n+1],c=t[3*r],h=t[3*r+1];return[new xt(s,a),new xt(o,l),new xt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[3*e],o=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],u=t[3*n+2],p=t[3*r],f=t[3*r+1],_=t[3*r+2],d=t[3*s],v=t[3*s+1],m=t[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new xt(a,1-l),new xt(c,1-u),new xt(p,1-_),new xt(d,1-m)]:[new xt(o,1-l),new xt(h,1-u),new xt(f,1-_),new xt(v,1-m)]}},vo=class i extends Ki{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},os=class i extends ie{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=se(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new U,p=new xt,f=new U,_=new U,d=new U,v=0,m=0;for(let g=0;g<=t.length-1;g++)switch(g){case 0:v=t[g+1].x-t[g].x,m=t[g+1].y-t[g].y,f.x=1*m,f.y=-v,f.z=0*m,d.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(d.x,d.y,d.z);break;default:v=t[g+1].x-t[g].x,m=t[g+1].y-t[g].y,f.x=1*m,f.y=-v,f.z=0*m,_.copy(f),f.x+=d.x,f.y+=d.y,f.z+=d.z,f.normalize(),l.push(f.x,f.y,f.z),d.copy(_)}for(let g=0;g<=e;g++){let y=n+g*h*r,M=Math.sin(y),x=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*x,a.push(u.x,u.y,u.z),p.x=g/e,p.y=S/(t.length-1),o.push(p.x,p.y);let I=l[3*S+0]*M,L=l[3*S+1],A=l[3*S+0]*x;c.push(I,L,A)}}for(let g=0;g<e;g++)for(let y=0;y<t.length-1;y++){let M=y+g*t.length,x=M,S=M+t.length,I=M+t.length+1,L=M+1;s.push(x,S,L),s.push(I,L,S)}this.setIndex(s),this.setAttribute("position",new Ut(a,3)),this.setAttribute("uv",new Ut(o,2)),this.setAttribute("normal",new Ut(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},yo=class i extends Ki{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},We=class i extends ie{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=t/o,p=e/l,f=[],_=[],d=[],v=[];for(let m=0;m<h;m++){let g=m*p-a;for(let y=0;y<c;y++){let M=y*u-s;_.push(M,-g,0),d.push(0,0,1),v.push(y/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let g=0;g<o;g++){let y=g+c*m,M=g+c*(m+1),x=g+1+c*(m+1),S=g+1+c*m;f.push(y,M,S),f.push(M,x,S)}this.setIndex(f),this.setAttribute("position",new Ut(_,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xo=class i extends ie{constructor(t=.5,e=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=t,p=(e-t)/(r=Math.max(1,r)),f=new U,_=new xt;for(let d=0;d<=r;d++){for(let v=0;v<=n;v++){let m=s+v/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,h.push(_.x,_.y)}u+=p}for(let d=0;d<r;d++){let v=d*(n+1);for(let m=0;m<n;m++){let g=m+v,y=g,M=g+n+1,x=g+n+2,S=g+1;o.push(y,M,S),o.push(M,x,S)}}this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Mo=class i extends ie{constructor(t=new Ze([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,p=h.extractPoints(e),f=p.shape,_=p.holes;hi.isClockWise(f)===!1&&(f=f.reverse());for(let v=0,m=_.length;v<m;v++){let g=_[v];hi.isClockWise(g)===!0&&(_[v]=g.reverse())}let d=hi.triangulateShape(f,_);for(let v=0,m=_.length;v<m;v++){let g=_[v];f=f.concat(g)}for(let v=0,m=f.length;v<m;v++){let g=f[v];r.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let v=0,m=d.length;v<m;v++){let g=d[v],y=g[0]+u,M=g[1]+u,x=g[2]+u;n.push(y,M,x),l+=3}}this.setIndex(n),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(s,3)),this.setAttribute("uv",new Ut(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n){if(n.shapes=[],Array.isArray(e))for(let r=0,s=e.length;r<s;r++){let a=e[r];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n})(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}},ti=class i extends ie{constructor(t=1,e=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,p=new U,f=[],_=[],d=[],v=[];for(let m=0;m<=n;m++){let g=[],y=m/n,M=0;m===0&&a===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let x=0;x<=e;x++){let S=x/e;u.x=-t*Math.cos(r+S*s)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(r+S*s)*Math.sin(a+y*o),_.push(u.x,u.y,u.z),p.copy(u).normalize(),d.push(p.x,p.y,p.z),v.push(S+M,1-y),g.push(c++)}h.push(g)}for(let m=0;m<n;m++)for(let g=0;g<e;g++){let y=h[m][g+1],M=h[m][g],x=h[m+1][g],S=h[m+1][g+1];(m!==0||a>0)&&f.push(y,M,S),(m!==n-1||l<Math.PI)&&f.push(M,x,S)}this.setIndex(f),this.setAttribute("position",new Ut(_,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bo=class i extends Ki{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fi=class i extends ie{constructor(t=1,e=.4,n=12,r=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],p=new U,f=new U,_=new U;for(let d=0;d<=n;d++){let v=a+d/n*o;for(let m=0;m<=r;m++){let g=m/r*s;f.x=(t+e*Math.cos(v))*Math.cos(g),f.y=(t+e*Math.cos(v))*Math.sin(g),f.z=e*Math.sin(v),c.push(f.x,f.y,f.z),p.x=t*Math.cos(g),p.y=t*Math.sin(g),_.subVectors(f,p).normalize(),h.push(_.x,_.y,_.z),u.push(m/r),u.push(d/n)}}for(let d=1;d<=n;d++)for(let v=1;v<=r;v++){let m=(r+1)*d+v-1,g=(r+1)*(d-1)+v-1,y=(r+1)*(d-1)+v,M=(r+1)*d+v;l.push(m,g,M),l.push(g,y,M)}this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},So=class i extends ie{constructor(t=1,e=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new U,p=new U,f=new U,_=new U,d=new U,v=new U,m=new U;for(let y=0;y<=n;++y){let M=y/n*s*Math.PI*2;g(M,s,a,t,f),g(M+.01,s,a,t,_),v.subVectors(_,f),m.addVectors(_,f),d.crossVectors(v,m),m.crossVectors(d,v),d.normalize(),m.normalize();for(let x=0;x<=r;++x){let S=x/r*Math.PI*2,I=-e*Math.cos(S),L=e*Math.sin(S);u.x=f.x+(I*m.x+L*d.x),u.y=f.y+(I*m.y+L*d.y),u.z=f.z+(I*m.z+L*d.z),l.push(u.x,u.y,u.z),p.subVectors(u,f).normalize(),c.push(p.x,p.y,p.z),h.push(y/n),h.push(x/r)}}for(let y=1;y<=n;y++)for(let M=1;M<=r;M++){let x=(r+1)*(y-1)+(M-1),S=(r+1)*y+(M-1),I=(r+1)*y+M,L=(r+1)*(y-1)+M;o.push(x,S,L),o.push(S,I,L)}function g(y,M,x,S,I){let L=Math.cos(y),A=Math.sin(y),z=x/M*y,C=Math.cos(z);I.x=S*(2+C)*.5*L,I.y=S*(2+C)*A*.5,I.z=S*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Vn=class i extends ie{constructor(t=new _r(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new xt,h=new U,u=[],p=[],f=[],_=[];function d(v){h=t.getPointAt(v/e,h);let m=a.normals[v],g=a.binormals[v];for(let y=0;y<=r;y++){let M=y/r*Math.PI*2,x=Math.sin(M),S=-Math.cos(M);l.x=S*m.x+x*g.x,l.y=S*m.y+x*g.y,l.z=S*m.z+x*g.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)d(v);d(s===!1?e:0),(function(){for(let v=0;v<=e;v++)for(let m=0;m<=r;m++)c.x=v/e,c.y=m/r,f.push(c.x,c.y)})(),(function(){for(let v=1;v<=e;v++)for(let m=1;m<=r;m++){let g=(r+1)*(v-1)+(m-1),y=(r+1)*v+(m-1),M=(r+1)*v+m,x=(r+1)*(v-1)+m;_.push(g,y,x),_.push(y,M,x)}})()})(),this.setIndex(_),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(p,3)),this.setAttribute("uv",new Ut(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new _o[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},To=class extends ie{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,r=new U,s=new U;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],p=u.start;for(let f=p,_=p+u.count;f<_;f+=3)for(let d=0;d<3;d++){let v=o.getX(f+d),m=o.getX(f+(d+1)%3);r.fromBufferAttribute(a,v),s.fromBufferAttribute(a,m),xu(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),xu(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ut(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function xu(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)!==!0&&e.has(r)!==!0&&(e.add(n),e.add(r),!0)}var wg=Object.freeze({__proto__:null,BoxGeometry:Ln,CapsuleGeometry:uo,CircleGeometry:Ji,ConeGeometry:rs,CylinderGeometry:bn,DodecahedronGeometry:po,EdgesGeometry:fo,ExtrudeGeometry:$e,IcosahedronGeometry:vo,LatheGeometry:os,OctahedronGeometry:yo,PlaneGeometry:We,PolyhedronGeometry:Ki,RingGeometry:xo,ShapeGeometry:Mo,SphereGeometry:ti,TetrahedronGeometry:bo,TorusGeometry:fi,TorusKnotGeometry:So,TubeGeometry:Vn,WireframeGeometry:To});function Er(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=Er(i[e]);for(let r in n)t[r]=n[r]}return t}function gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var _d={clone:Er,merge:mn},Nn=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=(function(e){let n=[];for(let r=0;r<e.length;r++)n.push(e[r].clone());return n})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?e.uniforms[r]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[r]={type:"m4",value:s.toArray()}:e.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Eo=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cn=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ne=class extends cn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ua=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wo=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ao=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function to(i,t){return i&&i.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i):i}var tr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ro=class extends tr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tc:s=t,o=2*e-n;break;case ec:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tc:a=t,l=2*n-e;break;case ec:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,_=(n-e)/(r-e),d=_*_,v=d*_,m=-p*v+2*p*d-p*_,g=(1+p)*v+(-1.5-2*p)*d+(-.5+p)*_+1,y=(-1-f)*v+(1.5+f)*d+.5*_,M=f*v-f*d;for(let x=0;x!==o;++x)s[x]=m*a[h+x]+g*a[c+x]+y*a[l+x]+M*a[u+x];return s}},Co=class extends tr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),u=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*u+a[l+p]*h;return s}},Po=class extends tr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Io=class extends tr{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,p=h.outTangents;if(!u||!p){let d=(n-e)/(r-e),v=1-d;for(let m=0;m!==o;++m)s[m]=a[c+m]*v+a[l+m]*d;return s}let f=2*o,_=t-1;for(let d=0;d!==o;++d){let v=a[c+d],m=a[l+d],g=_*f+2*d,y=p[g],M=p[g+1],x=t*f+2*d,S=u[x],I=u[x+1],L,A,z,C,R,O=(n-e)/(r-e);for(let V=0;V<8;V++){L=O*O,A=L*O,z=1-O,C=z*z,R=C*z;let K=R*e+3*C*O*y+3*z*L*S+A*r-n;if(Math.abs(K)<1e-10)break;let W=3*C*(y-e)+6*z*O*(S-y)+3*L*(r-S);if(Math.abs(W)<1e-10)break;O-=K/W,O=Math.max(0,Math.min(1,O))}s[d]=R*v+3*C*O*M+3*z*L*I+A*m}return s}},Cn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=to(e,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:to(t.times,Array),values:to(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Io(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case js:e=this.InterpolantFactoryMethodDiscrete;break;case so:e=this.InterpolantFactoryMethodLinear;break;case io:e=this.InterpolantFactoryMethodSmooth;break;case $l:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Dp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===io,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o];if(c!==t[o+1]&&(o!==1||c!==t[0]))if(r)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let f=0;f!==n;++f){let _=e[h+f];if(_!==e[u+f]||_!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[h+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Cn.prototype.ValueTypeName="",Cn.prototype.TimeBufferType=Float32Array,Cn.prototype.ValueBufferType=Float32Array,Cn.prototype.DefaultInterpolation=so;var Xi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool",Xi.prototype.ValueBufferType=Array,Xi.prototype.DefaultInterpolation=js,Xi.prototype.InterpolantFactoryMethodLinear=void 0,Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Cn{constructor(t,e,n,r){super(t,e,n,r)}};Lo.prototype.ValueTypeName="color";var Do=class extends Cn{constructor(t,e,n,r){super(t,e,n,r)}};Do.prototype.ValueTypeName="number";var No=class extends tr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)sn.slerpFlat(s,0,a,c-o,a,c,l);return s}},da=class extends Cn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion",da.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Cn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string",ji.prototype.ValueBufferType=Array,ji.prototype.DefaultInterpolation=js,ji.prototype.InterpolantFactoryMethodLinear=void 0,ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Cn{constructor(t,e,n,r){super(t,e,n,r)}};Uo.prototype.ValueTypeName="vector";var Fo=class{constructor(t,e,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vd=new Fo,Oo=class{constructor(t){this.manager=t!==void 0?t:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},pa=class extends ls{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jl=new ne,Mu=new U,bu=new U,Bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mu),bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bu),e.updateMatrixWorld(),Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===$r||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},eo=new U,no=new sn,ci=new U,cs=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(eo,no,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,no,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(eo,no,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,no,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new U,Su=new xt,Tu=new xt,on=class extends cs{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*ts*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*Jr*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*ts*Math.atan(Math.tan(.5*Jr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Su,Tu),e.subVectors(Tu,Su)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*Jr*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var lc=class extends Bo{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},fa=class extends ls{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new lc}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},hs=class extends cs{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cc=class extends Bo{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends ls{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new cc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ag=new ne,Rg=new ne,Cg=new ne;var Yr=-90,zo=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new on(Yr,1,t,e);r.layers=this.layers,this.add(r);let s=new on(Yr,1,t,e);s.layers=this.layers,this.add(s);let a=new on(Yr,1,t,e);a.layers=this.layers,this.add(a);let o=new on(Yr,1,t,e);o.layers=this.layers,this.add(o);let l=new on(Yr,1,t,e);l.layers=this.layers,this.add(l);let c=new on(Yr,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==$r)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(n,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=d,t.setRenderTarget(n,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ko=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Pg=new U,Ig=new sn,Lg=new U,Dg=new U,Ng=new U;var Ug=new U,Fg=new sn,Og=new U,Bg=new U;var _h="\\[\\]\\.:\\/",h0=new RegExp("["+_h+"]","g"),Kl="[^"+_h+"]",u0="[^"+_h.replace("\\.","")+"]",d0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Kl)+/(WCOD+)?/.source.replace("WCOD",u0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl)+"$"),p0=["material","materials","bones","map"],Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(t){let e=d0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);p0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void Yt("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void qt("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void qt("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void qt("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let a=t[r];if(a===void 0)return void qt("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+r+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry)return void qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=class{constructor(i,t,e){let n=e||Le.parseTrackName(t);this._targetGroup=i,this._bindings=i.subscribe_(t,n)}getValue(i,t){this.bind();let e=this._targetGroup.nCachedObjects_,n=this._bindings[e];n!==void 0&&n.getValue(i,t)}setValue(i,t){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=e.length;n!==r;++n)e[n].setValue(i,t)}bind(){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=i.length;t!==e;++t)i[t].bind()}unbind(){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=i.length;t!==e;++t)i[t].unbind()}},Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray],Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zg=new Float32Array(1);var Eu=new ne,ma=class{constructor(t,e,n=0,r=1/0){this.ray=new pi(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Eu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(t,e=!0,n=[]){return hc(t,this,n,e),n.sort(wu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)hc(t[r],this,n,e);return n.sort(wu),n}};function wu(i,t){return i.distance-t.distance}function hc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)hc(s[a],t,e,!0)}}var us=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var kg=new xt;var Gg=new U,Hg=new U,Vg=new U,Wg=new U,Xg=new U,jg=new U,qg=new U;var Yg=new U;var Zg=new U,Jg=new ne,Kg=new ne;var $g=new U,Qg=new Zt,t1=new Zt;var e1=new U,n1=new U,i1=new U;var r1=new U,s1=new cs;var a1=new Ye;var o1=new U;var ga=class extends di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){t!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=t):Yt("Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function vh(i,t,e,n){let r=(function(s){switch(s){case Un:case Cc:return{byteLength:1,components:1};case gs:case Pc:case gi:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case Ni:case jo:case Wn:return{byteLength:4,components:1};case Ic:case Lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(e){case 1021:return i*t;case Zo:case Jo:return i*t/r.components*r.byteLength;case 1030:case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case ni:case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}})),typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Gd(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function m0(i){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(i.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let r=t.get(e);if(r===void 0)t.set(e,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(e,n));else if(r.version<e.version){if(r.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<c.length;u++){let p=c[h],f=c[u];f.start<=p.start+p.count+1?p.count=Math.max(p.count,f.start+f.count-p.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,p=c.length;u<p;u++){let f=c[u];i.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,e,n),r.version=e.version}}}}var ce={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ot={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},vi={basic:{uniforms:mn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:mn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:mn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:mn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:mn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:mn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:mn([Ot.points,Ot.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:mn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:mn([Ot.common,Ot.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:mn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:mn([Ot.sprite,Ot.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:mn([Ot.common,Ot.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:mn([Ot.lights,Ot.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};vi.physical={uniforms:mn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var il={r:0,b:0,g:0},wr=new Mn,g0=new ne;function _0(i,t,e,n,r,s){let a=new Zt(0),o,l,c=r===!0?0:1,h=null,u=0,p=null;function f(d){let v=d.isScene===!0?d.background:null;if(v&&v.isTexture){let m=d.backgroundBlurriness>0;v=t.get(v,m)}return v}function _(d,v){d.getRGB(il,gh(i)),e.buffers.color.setClear(il.r,il.g,il.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(d,v=1){a.set(d),c=v,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(d){c=d,_(a,c)},render:function(d){let v=!1,m=f(d);m===null?_(a,c):m&&m.isColor&&(_(m,1),v=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?e.buffers.color.setClear(0,0,0,1,s):g==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(d,v){let m=f(v);m&&(m.isCubeTexture||m.mapping===xa)?(l===void 0&&(l=new Wt(new Ln(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Er(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(g,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),wr.copy(v.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),l.material.uniforms.envMap.value=m,l.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(g0.makeRotationFromEuler(wr)),l.material.toneMapped=Me.getTransfer(m.colorSpace)!==Ee,h===m&&u===m.version&&p===i.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,p=i.toneMapping),l.layers.enableAll(),d.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new Wt(new We(2,2),new Nn({name:"BackgroundMaterial",uniforms:Er(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=Me.getTransfer(m.colorSpace)!==Ee,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&p===i.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,p=i.toneMapping),o.layers.enableAll(),d.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function v0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(m){return i.bindVertexArray(m)}function l(m){return i.deleteVertexArray(m)}function c(m){let g=[],y=[],M=[];for(let x=0;x<e;x++)g[x]=0,y[x]=0,M[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:y,attributeDivisors:M,object:m,attributes:{},index:null}}function h(){let m=s.newAttributes;for(let g=0,y=m.length;g<y;g++)m[g]=0}function u(m){p(m,0)}function p(m,g){let y=s.newAttributes,M=s.enabledAttributes,x=s.attributeDivisors;y[m]=1,M[m]===0&&(i.enableVertexAttribArray(m),M[m]=1),x[m]!==g&&(i.vertexAttribDivisor(m,g),x[m]=g)}function f(){let m=s.newAttributes,g=s.enabledAttributes;for(let y=0,M=g.length;y<M;y++)g[y]!==m[y]&&(i.disableVertexAttribArray(y),g[y]=0)}function _(m,g,y,M,x,S,I){I===!0?i.vertexAttribIPointer(m,g,y,x,S):i.vertexAttribPointer(m,g,y,M,x,S)}function d(){v(),a=!0,s!==r&&(s=r,o(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,g,y,M,x){let S=!1,I=(function(L,A,z,C){let R=C.wireframe===!0,O=n[A.id];O===void 0&&(O={},n[A.id]=O);let V=L.isInstancedMesh===!0?L.id:0,K=O[V];K===void 0&&(K={},O[V]=K);let W=K[z.id];W===void 0&&(W={},K[z.id]=W);let T=W[R];return T===void 0&&(T=c(i.createVertexArray()),W[R]=T),T})(m,M,y,g);s!==I&&(s=I,o(s.object)),S=(function(L,A,z,C){let R=s.attributes,O=A.attributes,V=0,K=z.getAttributes();for(let W in K)if(K[W].location>=0){let T=R[W],X=O[W];if(X===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),T===void 0||T.attribute!==X||X&&T.data!==X.data)return!0;V++}return s.attributesNum!==V||s.index!==C})(m,M,y,x),S&&(function(L,A,z,C){let R={},O=A.attributes,V=0,K=z.getAttributes();for(let W in K)if(K[W].location>=0){let T=O[W];T===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(T=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(T=L.instanceColor));let X={};X.attribute=T,T&&T.data&&(X.data=T.data),R[W]=X,V++}s.attributes=R,s.attributesNum=V,s.index=C})(m,M,y,x),x!==null&&t.update(x,i.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,(function(L,A,z,C){h();let R=C.attributes,O=z.getAttributes(),V=A.defaultAttributeValues;for(let K in O){let W=O[K];if(W.location>=0){let T=R[K];if(T===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(T=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(T=L.instanceColor)),T!==void 0){let X=T.normalized,lt=T.itemSize,rt=t.get(T);if(rt===void 0)continue;let Z=rt.buffer,$=rt.type,k=rt.bytesPerElement,H=$===i.INT||$===i.UNSIGNED_INT||T.gpuType===jo;if(T.isInterleavedBufferAttribute){let D=T.data,it=D.stride,ot=T.offset;if(D.isInstancedInterleavedBuffer){for(let E=0;E<W.locationSize;E++)p(W.location+E,D.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let E=0;E<W.locationSize;E++)u(W.location+E);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let E=0;E<W.locationSize;E++)_(W.location+E,lt/W.locationSize,$,X,it*k,(ot+lt/W.locationSize*E)*k,H)}else{if(T.isInstancedBufferAttribute){for(let D=0;D<W.locationSize;D++)p(W.location+D,T.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let D=0;D<W.locationSize;D++)u(W.location+D);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let D=0;D<W.locationSize;D++)_(W.location+D,lt/W.locationSize,$,X,lt*k,lt/W.locationSize*D*k,H)}}else if(V!==void 0){let X=V[K];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(W.location,X);break;case 3:i.vertexAttrib3fv(W.location,X);break;case 4:i.vertexAttrib4fv(W.location,X);break;default:i.vertexAttrib1fv(W.location,X)}}}}f()})(m,g,y,M),x!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(x).buffer))},reset:d,resetDefaultState:v,dispose:function(){d();for(let m in n){let g=n[m];for(let y in g){let M=g[y];for(let x in M){let S=M[x];for(let I in S)l(S[I].object),delete S[I];delete M[x]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let g=n[m.id];for(let y in g){let M=g[y];for(let x in M){let S=M[x];for(let I in S)l(S[I].object),delete S[I];delete M[x]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let g in n){let y=n[g],M=m.isInstancedMesh===!0?m.id:0,x=y[M];if(x!==void 0){for(let S in x){let I=x[S];for(let L in I)l(I[L].object),delete I[L];delete x[S]}delete y[M],Object.keys(y).length===0&&delete n[g]}}},releaseStatesOfProgram:function(m){for(let g in n){let y=n[g];for(let M in y){let x=y[M];if(x[m.id]===void 0)continue;let S=x[m.id];for(let I in S)l(S[I].object),delete S[I];delete x[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function y0(i,t,e){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),e.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),e.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];e.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];e.update(h,n,1)}}}function x0(i,t,e,n){let r;function s(l){if(l==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);return o!==a&&(Yt("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let l=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(l){return l===ni||n.convert(l)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(l){let c=l===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(l!==Un&&n.convert(l)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&l!==Wn&&!c)},precision:a,logarithmicDepthBuffer:e.logarithmicDepthBuffer===!0,reversedDepthBuffer:e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function M0(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Gn,o=new ae,l={value:null,needsUpdate:!1};function c(h,u,p,f){let _=h!==null?h.length:0,d=null;if(_!==0){if(d=l.value,f!==!0||d===null){let v=p+4*_,m=u.matrixWorldInverse;o.getNormalMatrix(m),(d===null||d.length<v)&&(d=new Float32Array(v));for(let g=0,y=p;g!==_;++g,y+=4)a.copy(h[g]).applyMatrix4(m,o),a.normal.toArray(d,y),d[y+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||r;return r=u,n=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,p){let f=h.clippingPlanes,_=h.clipIntersection,d=h.clipShadows,v=i.get(h);if(!r||f===null||f.length===0||s&&!d)s?c(null):(function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0})();else{let m=s?0:n,g=4*m,y=v.clippingState||null;l.value=y,y=c(f,u,g,p);for(let M=0;M!==g;++M)y[M]=e[M];v.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=m}}}var yd=[.125,.215,.35,.446,.526,.582],ba=20,Sa=new hs,xd=new Zt,yh=null,xh=0,Mh=0,bh=!1,b0=new U,Ms=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=b0}=s;yh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(yh,xh,Mh),this._renderer.xr.enabled=bh,t.scissorTest=!1,ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:gi,format:ni,colorSpace:mr,depthBuffer:!1},r=Md(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Md(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+yd.length;for(let p=0;p<u;p++){let f=Math.pow(2,h);o.push(f);let _=1/f;p>a-4?_=yd[p-a+4-1]:p===0&&(_=0),l.push(_);let d=1/(f-2),v=-d,m=1+d,g=[v,v,m,v,m,m,v,v,m,m,v,m],y=6,M=6,x=3,S=2,I=1,L=new Float32Array(x*M*y),A=new Float32Array(S*M*y),z=new Float32Array(I*M*y);for(let R=0;R<y;R++){let O=R%3*2/3-1,V=R>2?0:-1,K=[O,V,0,O+2/3,V,0,O+2/3,V+1,0,O,V,0,O+2/3,V+1,0,O,V+1,0];L.set(K,x*M*R),A.set(g,S*M*R);let W=[R,R,R,R,R,R];z.set(W,I*M*R)}let C=new ie;C.setAttribute("position",new dn(L,x)),C.setAttribute("uv",new dn(A,S)),C.setAttribute("faceIndex",new dn(z,I)),c.push(new Wt(C,null)),h>4&&h--}return{lodMeshes:c,sizeLods:o,sigmas:l}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(ba),h=new U(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:ba,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:sl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})})(s,t,e),this._ggxMaterial=(function(a,o,l){return new Nn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:sl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})})(s,t,e)}return r}_compileMaterial(t){let e=new Wt(new ie,t);this._renderer.compile(e,Sa)}_sceneToCubeUV(t,e,n,r,s){let a=new on(90,1,e,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(xd),c.toneMapping=ei,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Wt(new Ln,new Li({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1})));let p=this._backgroundBox,f=p.material,_=!1,d=t.background;d?d.isColor&&(f.color.copy(d),t.background=null,_=!0):(f.color.copy(xd),_=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[v],s.y,s.z)):m===1?(a.up.set(0,0,o[v]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[v],s.z)):(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[v]));let g=this._cubeSize;ys(r,m*g,v>2?g:0,g,g),c.setRenderTarget(r),_&&c.render(p,a),c.render(t,a)}c.toneMapping=u,c.autoClear=h,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===ms||t.mapping===xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=t;let o=this._cubeSize;ys(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,Sa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h)*(0+1.25*c),{_lodMax:p}=this,f=this._sizeLods[n],_=3*f*(n>p-4?n-p+4:0),d=4*(this._cubeSize-f);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=p-e,ys(s,_,d,3*f,2*f),r.setRenderTarget(s),r.render(o,Sa),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=p-n,ys(t,_,d,3*f,2*f),r.setRenderTarget(t),r.render(o,Sa)}_blur(t,e,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&qt("blur direction must be either latitudinal or longitudinal!");let h=this._lodMeshes[r];h.material=c;let u=c.uniforms,p=this._sizeLods[n]-1,f=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,_=s/f,d=isFinite(s)?1+Math.floor(3*_):ba;d>ba&&Yt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to 20`);let v=[],m=0;for(let M=0;M<ba;++M){let x=M/_,S=Math.exp(-x*x/2);v.push(S),M===0?m+=S:M<d&&(m+=2*S)}for(let M=0;M<v.length;M++)v[M]=v[M]/m;u.envMap.value=t.texture,u.samples.value=d,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:g}=this;u.dTheta.value=f,u.mipInt.value=g-n;let y=this._sizeLods[r];ys(e,3*y*(r>g-4?r-g+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(e),l.render(h,Sa)}};function Md(i,t,e){let n=new Pn(i,t,e);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ys(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function bd(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Sd(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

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
	`}var al=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ea(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ln(5,5,5),s=new Nn({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:mi});s.uniforms.tEquirect.value=e;let a=new Wt(r,s),o=e.minFilter;return e.minFilter===Mr&&(e.minFilter=rn),new zo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}};function S0(i){let t=new WeakMap,e=new WeakMap,n=null;function r(o,l){return l===Vo?o.mapping=ms:l===Wo&&(o.mapping=xr),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture){let h=c.mapping,u=h===Vo||h===Wo,p=h===ms||h===xr;if(u||p){let f=e.get(c),_=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==_)return n===null&&(n=new Ms(i)),f=u?n.fromEquirectangular(c,f):n.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),f.texture;if(f!==void 0)return f.texture;{let d=c.image;return u&&d&&d.height>0||p&&d&&(function(v){let m=0,g=6;for(let y=0;y<g;y++)v[y]!==void 0&&m++;return m===g})(d)?(n===null&&(n=new Ms(i)),f=u?n.fromEquirectangular(c):n.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),c.addEventListener("dispose",a),f.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===Vo||h===Wo){if(t.has(c))return r(t.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let p=new al(u.height);return p.fromEquirectangularTexture(i,c),t.set(c,p),c.addEventListener("dispose",s),r(p.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function T0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Zs("WebGLRenderer: "+n+" extension not supported."),r}}}function E0(i,t,e,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let u in c.attributes)t.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(t.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,p=0;if(u===void 0)return;if(h!==null){let d=h.array;p=h.version;for(let v=0,m=d.length;v<m;v+=3){let g=d[v+0],y=d[v+1],M=d[v+2];c.push(g,y,y,M,M,g)}}else{let d=u.array;p=u.version;for(let v=0,m=d.length/3-1;v<m;v+=3){let g=v+0,y=v+1,M=v+2;c.push(g,y,y,M,M,g)}}let f=new(u.count>=65535?$s:Ks)(c,1);f.version=p;let _=s.get(l);_&&t.remove(_),s.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,e.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)t.update(c[h],i.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function w0(i,t,e){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),e.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),e.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];e.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<o.length;p++)a(o[p]/s,l[p],h[p]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let p=0;for(let f=0;f<c;f++)p+=l[f]*h[f];e.update(p,n,1)}}}function A0(i){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,r){switch(t.calls++,n){case i.TRIANGLES:t.triangles+=r*(e/3);break;case i.LINES:t.lines+=r*(e/2);break;case i.LINE_STRIP:t.lines+=r*(e-1);break;case i.LINE_LOOP:t.lines+=r*e;break;case i.POINTS:t.points+=r*e;break;default:qt("WebGLInfo: Unknown draw mode:",n)}}}}function R0(i,t,e){let n=new WeakMap,r=new De;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let L=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],g=0;p===!0&&(g=1),f===!0&&(g=2),_===!0&&(g=3);let y=a.attributes.position.count*g,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let x=new Float32Array(y*M*4*h),S=new Js(x,y,M,h);S.type=Wn,S.needsUpdate=!0;let I=4*g;for(let A=0;A<h;A++){let z=d[A],C=v[A],R=m[A],O=y*M*4*A;for(let V=0;V<z.count;V++){let K=V*I;p===!0&&(r.fromBufferAttribute(z,V),x[O+K+0]=r.x,x[O+K+1]=r.y,x[O+K+2]=r.z,x[O+K+3]=0),f===!0&&(r.fromBufferAttribute(C,V),x[O+K+4]=r.x,x[O+K+5]=r.y,x[O+K+6]=r.z,x[O+K+7]=0),_===!0&&(r.fromBufferAttribute(R,V),x[O+K+8]=r.x,x[O+K+9]=r.y,x[O+K+10]=r.z,x[O+K+11]=R.itemSize===4?r.w:1)}}u={count:h,texture:S,size:new xt(y,M)},n.set(a,u),a.addEventListener("dispose",L)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let f=a.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",f),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function C0(i,t,e,n,r){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,h=t.get(o,c);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h},dispose:function(){s=new WeakMap}}}var P0={[bc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[Tc]:"CINEON_TONE_MAPPING",[ya]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Ac]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function I0(i,t,e,n,r){let s=new Pn(t,e,{type:i,depthBuffer:n,stencilBuffer:r}),a=new Pn(t,e,{type:gi,depthBuffer:!1,stencilBuffer:!1}),o=new ie;o.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let l=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Wt(o,l),h=new hs(-1,1,1,-1,0,1),u,p=null,f=null,_=!1,d=null,v=[],m=!1;this.setSize=function(g,y){s.setSize(g,y),a.setSize(g,y);for(let M=0;M<v.length;M++){let x=v[M];x.setSize&&x.setSize(g,y)}},this.setEffects=function(g){v=g,m=v.length>0&&v[0].isRenderPass===!0;let y=s.width,M=s.height;for(let x=0;x<v.length;x++){let S=v[x];S.setSize&&S.setSize(y,M)}},this.begin=function(g,y){if(_||g.toneMapping===ei&&v.length===0)return!1;if(d=y,y!==null){let M=y.width,x=y.height;s.width===M&&s.height===x||this.setSize(M,x)}return m===!1&&g.setRenderTarget(s),u=g.toneMapping,g.toneMapping=ei,!0},this.hasRenderPass=function(){return m},this.end=function(g,y){g.toneMapping=u,_=!0;let M=s,x=a;for(let S=0;S<v.length;S++){let I=v[S];if(I.enabled!==!1&&(I.render(g,x,M,y),I.needsSwap!==!1)){let L=M;M=x,x=L}}if(p!==g.outputColorSpace||f!==g.toneMapping){p=g.outputColorSpace,f=g.toneMapping,l.defines={},Me.getTransfer(p)===Ee&&(l.defines.SRGB_TRANSFER="");let S=P0[f];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,g.setRenderTarget(d),g.render(c,h),d=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Hd=new vn,Eh=new Zi(1,1),Vd=new Js,Wd=new lo,Xd=new ea,Td=[],Ed=[],wd=new Float32Array(16),Ad=new Float32Array(9),Rd=new Float32Array(4);function bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Td[r];if(s===void 0&&(s=new Float32Array(r),Td[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ll(i,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function D0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function F0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Rd.set(n),i.uniformMatrix2fv(this.addr,!1,Rd),tn(e,n)}}function O0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Ad.set(n),i.uniformMatrix3fv(this.addr,!1,Ad),tn(e,n)}}function B0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;wd.set(n),i.uniformMatrix4fv(this.addr,!1,wd),tn(e,n)}}function z0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function H0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function V0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function W0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function q0(i,t,e){let n=this.cache,r=e.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(Eh.compareFunction=e.isReversedDepthBuffer()?nl:el,s=Eh):s=Hd,e.setTexture2D(t||s,r)}function Y0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Wd,r)}function Z0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Xd,r)}function J0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Vd,r)}function K0(i,t){i.uniform1fv(this.addr,t)}function $0(i,t){let e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function Q0(i,t){let e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function tf(i,t){let e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function ef(i,t){let e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nf(i,t){let e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rf(i,t){let e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sf(i,t){i.uniform1iv(this.addr,t)}function af(i,t){i.uniform2iv(this.addr,t)}function of(i,t){i.uniform3iv(this.addr,t)}function lf(i,t){i.uniform4iv(this.addr,t)}function cf(i,t){i.uniform1uiv(this.addr,t)}function hf(i,t){i.uniform2uiv(this.addr,t)}function uf(i,t){i.uniform3uiv(this.addr,t)}function df(i,t){i.uniform4uiv(this.addr,t)}function pf(i,t,e){let n=this.cache,r=t.length,s=ll(e,r),a;Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s)),a=this.type===i.SAMPLER_2D_SHADOW?Eh:Hd;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function ff(i,t,e){let n=this.cache,r=t.length,s=ll(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Wd,s[a])}function mf(i,t,e){let n=this.cache,r=t.length,s=ll(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Xd,s[a])}function gf(i,t,e){let n=this.cache,r=t.length,s=ll(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Vd,s[a])}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=(function(r){switch(r){case 5126:return L0;case 35664:return D0;case 35665:return N0;case 35666:return U0;case 35674:return F0;case 35675:return O0;case 35676:return B0;case 5124:case 35670:return z0;case 35667:case 35671:return k0;case 35668:case 35672:return G0;case 35669:case 35673:return H0;case 5125:return V0;case 36294:return W0;case 36295:return X0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return J0}})(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(r){switch(r){case 5126:return K0;case 35664:return $0;case 35665:return Q0;case 35666:return tf;case 35674:return ef;case 35675:return nf;case 35676:return rf;case 5124:case 35670:return sf;case 35667:case 35671:return af;case 35668:case 35672:return of;case 35669:case 35673:return lf;case 5125:return cf;case 36294:return hf;case 36295:return uf;case 36296:return df;case 35678:case 36198:case 36298:case 36306:case 35682:return pf;case 35679:case 36299:case 36307:return ff;case 35680:case 36300:case 36308:case 36293:return mf;case 36289:case 36303:case 36311:case 36292:return gf}})(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function Cd(i,t){i.seq.push(t),i.map[t.id]=t}function _f(i,t,e){let n=i.name,r=n.length;for(Sh.lastIndex=0;;){let s=Sh.exec(n),a=Sh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Cd(e,c===void 0?new wh(o,i,t):new Ah(o,i,t));break}{let h=e.map[o];h===void 0&&(h=new Rh(o),Cd(e,h)),e=h}}}var xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a);_f(o,t.getUniformLocation(e,o.name),this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function Pd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vf=0,Id=new ae;function Ld(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),p=Math.min(l+6,c.length);for(let f=u;f<p;f++){let _=f+1;h.push(`${_===l?">":" "} ${_}: ${c[f]}`)}return h.join(`
`)})(i.getShaderSource(t),a)}return r}function yf(i,t){let e=(function(n){Me._getMatrix(Id,Me.workingColorSpace,n);let r=`mat3( ${Id.elements.map(s=>s.toFixed(4))} )`;switch(Me.getTransfer(n)){case qs:return[r,"LinearTransferOETF"];case Ee:return[r,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var xf={[bc]:"Linear",[Sc]:"Reinhard",[Tc]:"Cineon",[ya]:"ACESFilmic",[wc]:"AgX",[Ac]:"Neutral",[Ec]:"Custom"};function Mf(i,t){let e=xf[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rl=new U;function bf(){return Me.getLuminanceCoefficients(rl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${rl.x.toFixed(4)}, ${rl.y.toFixed(4)}, ${rl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ta(i){return i!==""}function Dd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(i){return i.replace(Sf,Ef)}var Tf=new Map;function Ef(i,t){let e=ce[t];if(e===void 0){let n=Tf.get(t);if(n===void 0)throw new Error("Can not resolve #include <"+t+">");e=ce[n],Yt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n)}return Ch(e)}var wf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(i){return i.replace(wf,Af)}function Af(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Fd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Rf={[_a]:"SHADOWMAP_TYPE_PCF",[ds]:"SHADOWMAP_TYPE_VSM"},Cf={[ms]:"ENVMAP_TYPE_CUBE",[xr]:"ENVMAP_TYPE_CUBE",[xa]:"ENVMAP_TYPE_CUBE_UV"},Pf={[xr]:"ENVMAP_MODE_REFRACTION"},If={[Zu]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function Lf(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=(function(C){return Rf[C.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(e),c=(function(C){return C.envMap===!1?"ENVMAP_TYPE_CUBE":Cf[C.envMapMode]||"ENVMAP_TYPE_CUBE"})(e),h=(function(C){return C.envMap===!1?"ENVMAP_MODE_REFLECTION":Pf[C.envMapMode]||"ENVMAP_MODE_REFLECTION"})(e),u=(function(C){return C.envMap===!1?"ENVMAP_BLENDING_NONE":If[C.combine]||"ENVMAP_BLENDING_NONE"})(e),p=(function(C){let R=C.envMapCubeUVHeight;if(R===null)return null;let O=Math.log2(R)-2,V=1/R;return{texelWidth:1/(3*Math.max(Math.pow(2,O),112)),texelHeight:V,maxMip:O}})(e),f=(function(C){return[C.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",C.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)})(e),_=(function(C){let R=[];for(let O in C){let V=C[O];V!==!1&&R.push("#define "+O+" "+V)}return R.join(`
`)})(s),d=r.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ta).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ta).join(`
`),m.length>0&&(m+=`
`)):(v=[Fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),m=[Fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?ce.tonemapping_pars_fragment:"",e.toneMapping!==ei?Mf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,yf("linearToOutputTexel",e.outputColorSpace),bf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),a=Ch(a),a=Dd(a,e),a=Nd(a,e),o=Ch(o),o=Dd(o,e),o=Nd(o,e),a=Ud(a),o=Ud(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+a,M=g+m+o,x=Pd(r,r.VERTEX_SHADER,y),S=Pd(r,r.FRAGMENT_SHADER,M);function I(C){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(d)||"",O=r.getShaderInfoLog(x)||"",V=r.getShaderInfoLog(S)||"",K=R.trim(),W=O.trim(),T=V.trim(),X=!0,lt=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,x,S);else{let rt=Ld(r,x,"vertex"),Z=Ld(r,S,"fragment");qt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+K+`
`+rt+`
`+Z)}else K!==""?Yt("WebGLProgram: Program Info Log:",K):W!==""&&T!==""||(lt=!1);lt&&(C.diagnostics={runnable:X,programLog:K,vertexShader:{log:W,prefix:v},fragmentShader:{log:T,prefix:m}})}r.deleteShader(x),r.deleteShader(S),L=new xs(r,d),A=(function(R,O){let V={},K=R.getProgramParameter(O,R.ACTIVE_ATTRIBUTES);for(let W=0;W<K;W++){let T=R.getActiveAttrib(O,W),X=T.name,lt=1;T.type===R.FLOAT_MAT2&&(lt=2),T.type===R.FLOAT_MAT3&&(lt=3),T.type===R.FLOAT_MAT4&&(lt=4),V[X]={type:T.type,location:R.getAttribLocation(O,X),locationSize:lt}}return V})(r,d)}let L,A;r.attachShader(d,x),r.attachShader(d,S),e.index0AttributeName!==void 0?r.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return L===void 0&&I(this),L},this.getAttributes=function(){return A===void 0&&I(this),A};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(d,37297)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vf++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=S,this}var Df=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ih(t),e.set(t,n)),n}},Ih=class{constructor(t){this.id=Df++,this.code=t,this.usedTimes=0}};function Nf(i,t,e,n,r,s){let a=new ns,o=new Ph,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,v,m,g,y){let M=g.fog,x=y.geometry,S=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?g.environment:null,I=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,L=t.get(d.envMap||S,I),A=L&&L.mapping===xa?L.image.height:null,z=f[d.type];d.precision!==null&&(p=n.getMaxPrecision(d.precision),p!==d.precision&&Yt("WebGLProgram.getParameters:",d.precision,"not supported, using",p,"instead."));let C=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,R=C!==void 0?C.length:0,O,V,K,W,T=0;if(x.morphAttributes.position!==void 0&&(T=1),x.morphAttributes.normal!==void 0&&(T=2),x.morphAttributes.color!==void 0&&(T=3),z){let Lt=vi[z];O=Lt.vertexShader,V=Lt.fragmentShader}else O=d.vertexShader,V=d.fragmentShader,o.update(d),K=o.getVertexShaderID(d),W=o.getFragmentShaderID(d);let X=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),rt=y.isInstancedMesh===!0,Z=y.isBatchedMesh===!0,$=!!d.map,k=!!d.matcap,H=!!L,D=!!d.aoMap,it=!!d.lightMap,ot=!!d.bumpMap,E=!!d.normalMap,w=!!d.displacementMap,F=!!d.emissiveMap,B=!!d.metalnessMap,b=!!d.roughnessMap,P=d.anisotropy>0,j=d.clearcoat>0,q=d.dispersion>0,Y=d.iridescence>0,J=d.sheen>0,Q=d.transmission>0,dt=P&&!!d.anisotropyMap,tt=j&&!!d.clearcoatMap,nt=j&&!!d.clearcoatNormalMap,st=j&&!!d.clearcoatRoughnessMap,gt=Y&&!!d.iridescenceMap,St=Y&&!!d.iridescenceThicknessMap,bt=J&&!!d.sheenColorMap,ut=J&&!!d.sheenRoughnessMap,vt=!!d.specularMap,ht=!!d.specularColorMap,Et=!!d.specularIntensityMap,wt=Q&&!!d.transmissionMap,Ht=Q&&!!d.thicknessMap,_t=!!d.gradientMap,zt=!!d.alphaMap,Bt=d.alphaTest>0,re=!!d.alphaHash,me=!!d.extensions,le=ei;d.toneMapped&&(X!==null&&X.isXRRenderTarget!==!0||(le=i.toneMapping));let Kt={shaderID:z,shaderType:d.type,shaderName:d.name,vertexShader:O,fragmentShader:V,defines:d.defines,customVertexShaderID:K,customFragmentShaderID:W,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:p,batching:Z,batchingColor:Z&&y._colorsTexture!==null,instancing:rt,instancingColor:rt&&y.instanceColor!==null,instancingMorph:rt&&y.morphTexture!==null,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:mr,alphaToCoverage:!!d.alphaToCoverage,map:$,matcap:k,envMap:H,envMapMode:H&&L.mapping,envMapCubeUVHeight:A,aoMap:D,lightMap:it,bumpMap:ot,normalMap:E,displacementMap:w,emissiveMap:F,normalMapObjectSpace:E&&d.normalMapType===nd,normalMapTangentSpace:E&&d.normalMapType===ed,metalnessMap:B,roughnessMap:b,anisotropy:P,anisotropyMap:dt,clearcoat:j,clearcoatMap:tt,clearcoatNormalMap:nt,clearcoatRoughnessMap:st,dispersion:q,iridescence:Y,iridescenceMap:gt,iridescenceThicknessMap:St,sheen:J,sheenColorMap:bt,sheenRoughnessMap:ut,specularMap:vt,specularColorMap:ht,specularIntensityMap:Et,transmission:Q,transmissionMap:wt,thicknessMap:Ht,gradientMap:_t,opaque:d.transparent===!1&&d.blending===va&&d.alphaToCoverage===!1,alphaMap:zt,alphaTest:Bt,alphaHash:re,combine:d.combine,mapUv:$&&_(d.map.channel),aoMapUv:D&&_(d.aoMap.channel),lightMapUv:it&&_(d.lightMap.channel),bumpMapUv:ot&&_(d.bumpMap.channel),normalMapUv:E&&_(d.normalMap.channel),displacementMapUv:w&&_(d.displacementMap.channel),emissiveMapUv:F&&_(d.emissiveMap.channel),metalnessMapUv:B&&_(d.metalnessMap.channel),roughnessMapUv:b&&_(d.roughnessMap.channel),anisotropyMapUv:dt&&_(d.anisotropyMap.channel),clearcoatMapUv:tt&&_(d.clearcoatMap.channel),clearcoatNormalMapUv:nt&&_(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&_(d.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&_(d.iridescenceMap.channel),iridescenceThicknessMapUv:St&&_(d.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&_(d.sheenColorMap.channel),sheenRoughnessMapUv:ut&&_(d.sheenRoughnessMap.channel),specularMapUv:vt&&_(d.specularMap.channel),specularColorMapUv:ht&&_(d.specularColorMap.channel),specularIntensityMapUv:Et&&_(d.specularIntensityMap.channel),transmissionMapUv:wt&&_(d.transmissionMap.channel),thicknessMapUv:Ht&&_(d.thicknessMap.channel),alphaMapUv:zt&&_(d.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(E||P),vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!x.attributes.uv&&($||zt),fog:!!M,useFog:d.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||x.attributes.normal===void 0&&E===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:y.isSkinnedMesh===!0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:T,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&m.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:$&&d.map.isVideoTexture===!0&&Me.getTransfer(d.map.colorSpace)===Ee,decodeVideoTextureEmissive:F&&d.emissiveMap.isVideoTexture===!0&&Me.getTransfer(d.emissiveMap.colorSpace)===Ee,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===oe,flipSided:d.side===fn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:me&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&d.extensions.multiDraw===!0||Z)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt},getProgramCacheKey:function(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let m in d.defines)v.push(m),v.push(d.defines[m]);return d.isRawShaderMaterial===!1&&((function(m,g){m.push(g.precision),m.push(g.outputColorSpace),m.push(g.envMapMode),m.push(g.envMapCubeUVHeight),m.push(g.mapUv),m.push(g.alphaMapUv),m.push(g.lightMapUv),m.push(g.aoMapUv),m.push(g.bumpMapUv),m.push(g.normalMapUv),m.push(g.displacementMapUv),m.push(g.emissiveMapUv),m.push(g.metalnessMapUv),m.push(g.roughnessMapUv),m.push(g.anisotropyMapUv),m.push(g.clearcoatMapUv),m.push(g.clearcoatNormalMapUv),m.push(g.clearcoatRoughnessMapUv),m.push(g.iridescenceMapUv),m.push(g.iridescenceThicknessMapUv),m.push(g.sheenColorMapUv),m.push(g.sheenRoughnessMapUv),m.push(g.specularMapUv),m.push(g.specularColorMapUv),m.push(g.specularIntensityMapUv),m.push(g.transmissionMapUv),m.push(g.thicknessMapUv),m.push(g.combine),m.push(g.fogExp2),m.push(g.sizeAttenuation),m.push(g.morphTargetsCount),m.push(g.morphAttributeCount),m.push(g.numDirLights),m.push(g.numPointLights),m.push(g.numSpotLights),m.push(g.numSpotLightMaps),m.push(g.numHemiLights),m.push(g.numRectAreaLights),m.push(g.numDirLightShadows),m.push(g.numPointLightShadows),m.push(g.numSpotLightShadows),m.push(g.numSpotLightShadowsWithMaps),m.push(g.numLightProbes),m.push(g.shadowMapType),m.push(g.toneMapping),m.push(g.numClippingPlanes),m.push(g.numClipIntersection),m.push(g.depthPacking)})(v,d),(function(m,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),m.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),m.push(a.mask)})(v,d),v.push(i.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()},getUniforms:function(d){let v=f[d.type],m;if(v){let g=vi[v];m=_d.clone(g.uniforms)}else m=d.uniforms;return m},acquireProgram:function(d,v){let m=h.get(v);return m!==void 0?++m.usedTimes:(m=new Lf(i,v,d,r),c.push(m),h.set(v,m)),m},releaseProgram:function(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:c,dispose:function(){o.dispose()}}}function Uf(){let i=new WeakMap;return{has:function(t){return i.has(t)},get:function(t){let e=i.get(t);return e===void 0&&(e={},i.set(t,e)),e},remove:function(t){i.delete(t)},update:function(t,e,n){i.get(t)[e]=n},dispose:function(){i=new WeakMap}}}function Ff(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Od(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bd(){let i=[],t=0,e=[],n=[],r=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,p){let f=i[t];return f===void 0?(f={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:p},i[t]=f):(f.id=o.id,f.object=o,f.geometry=l,f.material=c,f.materialVariant=s(o),f.groupOrder=h,f.renderOrder=o.renderOrder,f.z=u,f.group=p),t++,f}return{opaque:e,transmissive:n,transparent:r,init:function(){t=0,e.length=0,n.length=0,r.length=0},push:function(o,l,c,h,u,p){let f=a(o,l,c,h,u,p);c.transmission>0?n.push(f):c.transparent===!0?r.push(f):e.push(f)},unshift:function(o,l,c,h,u,p){let f=a(o,l,c,h,u,p);c.transmission>0?n.unshift(f):c.transparent===!0?r.unshift(f):e.unshift(f)},finish:function(){for(let o=t,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){e.length>1&&e.sort(o||Ff),n.length>1&&n.sort(l||Od),r.length>1&&r.sort(l||Od)}}}function Of(){let i=new WeakMap;return{get:function(t,e){let n=i.get(t),r;return n===void 0?(r=new Bd,i.set(t,[r])):e>=n.length?(r=new Bd,n.push(r)):r=n[e],r},dispose:function(){i=new WeakMap}}}function Bf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Zt};break;case"SpotLight":e={position:new U,direction:new U,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new U,halfWidth:new U,halfHeight:new U}}return i[t.id]=e,e}}}var zf=0;function kf(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gf(i){let t=new Bf,e=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new U);let r=new U,s=new ne,a=new ne;return{setup:function(o){let l=0,c=0,h=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let u=0,p=0,f=0,_=0,d=0,v=0,m=0,g=0,y=0,M=0,x=0;o.sort(kf);for(let I=0,L=o.length;I<L;I++){let A=o[I],z=A.color,C=A.intensity,R=A.distance,O=null;if(A.shadow&&A.shadow.map&&(O=A.shadow.map.texture.format===vs?A.shadow.map.texture:A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)l+=z.r*C,c+=z.g*C,h+=z.b*C;else if(A.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(A.sh.coefficients[V],C);x++}else if(A.isDirectionalLight){let V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let K=A.shadow,W=e.get(A);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.directionalShadow[u]=W,n.directionalShadowMap[u]=O,n.directionalShadowMatrix[u]=A.shadow.matrix,v++}n.directional[u]=V,u++}else if(A.isSpotLight){let V=t.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(z).multiplyScalar(C),V.distance=R,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,n.spot[f]=V;let K=A.shadow;if(A.map&&(n.spotLightMap[y]=A.map,y++,K.updateMatrices(A),A.castShadow&&M++),n.spotLightMatrix[f]=K.matrix,A.castShadow){let W=e.get(A);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.spotShadow[f]=W,n.spotShadowMap[f]=O,g++}f++}else if(A.isRectAreaLight){let V=t.get(A);V.color.copy(z).multiplyScalar(C),V.halfWidth.set(.5*A.width,0,0),V.halfHeight.set(0,.5*A.height,0),n.rectArea[_]=V,_++}else if(A.isPointLight){let V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){let K=A.shadow,W=e.get(A);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=A.shadow.matrix,m++}n.point[p]=V,p++}else if(A.isHemisphereLight){let V=t.get(A);V.skyColor.copy(A.color).multiplyScalar(C),V.groundColor.copy(A.groundColor).multiplyScalar(C),n.hemi[d]=V,d++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let S=n.hash;S.directionalLength===u&&S.pointLength===p&&S.spotLength===f&&S.rectAreaLength===_&&S.hemiLength===d&&S.numDirectionalShadows===v&&S.numPointShadows===m&&S.numSpotShadows===g&&S.numSpotMaps===y&&S.numLightProbes===x||(n.directional.length=u,n.spot.length=f,n.rectArea.length=_,n.point.length=p,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=m,n.pointShadowMap.length=m,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=m,n.spotLightMatrix.length=g+y-M,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=x,S.directionalLength=u,S.pointLength=p,S.spotLength=f,S.rectAreaLength=_,S.hemiLength=d,S.numDirectionalShadows=v,S.numPointShadows=m,S.numSpotShadows=g,S.numSpotMaps=y,S.numLightProbes=x,n.version=zf++)},setupView:function(o,l){let c=0,h=0,u=0,p=0,f=0,_=l.matrixWorldInverse;for(let d=0,v=o.length;d<v;d++){let m=o[d];if(m.isDirectionalLight){let g=n.directional[c];g.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(_),c++}else if(m.isSpotLight){let g=n.spot[u];g.position.setFromMatrixPosition(m.matrixWorld),g.position.applyMatrix4(_),g.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(_),u++}else if(m.isRectAreaLight){let g=n.rectArea[p];g.position.setFromMatrixPosition(m.matrixWorld),g.position.applyMatrix4(_),a.identity(),s.copy(m.matrixWorld),s.premultiply(_),a.extractRotation(s),g.halfWidth.set(.5*m.width,0,0),g.halfHeight.set(0,.5*m.height,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),p++}else if(m.isPointLight){let g=n.point[h];g.position.setFromMatrixPosition(m.matrixWorld),g.position.applyMatrix4(_),h++}else if(m.isHemisphereLight){let g=n.hemi[f];g.direction.setFromMatrixPosition(m.matrixWorld),g.direction.transformDirection(_),f++}}},state:n}}function zd(i){let t=new Gf(i),e=[],n=[],r={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,e.length=0,n.length=0},state:r,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){n.push(s)}}}function Hf(i){let t=new WeakMap;return{get:function(e,n=0){let r=t.get(e),s;return r===void 0?(s=new zd(i),t.set(e,[s])):n>=r.length?(s=new zd(i),r.push(s)):s=r[n],s},dispose:function(){t=new WeakMap}}}var Vf=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Wf=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],kd=new ne,Ea=new U,Th=new U;function Xf(i,t,e){let n=new Yi,r=new xt,s=new xt,a=new De,o=new wo,l=new Ao,c={},h=e.maxTextureSize,u={[ps]:fn,[fn]:ps,[oe]:oe},p=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let _=new ie;_.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new Wt(_,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let m=this.type;function g(S,I){let L=t.update(d);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Pn(r.x,r.y,{format:vs,type:gi})),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(I,null,L,p,d,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(I,null,L,f,d,null)}function y(S,I,L,A){let z=null,C=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)z=C;else if(z=L.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let R=z.uuid,O=I.uuid,V=c[R];V===void 0&&(V={},c[R]=V);let K=V[O];K===void 0&&(K=z.clone(),V[O]=K,I.addEventListener("dispose",x)),z=K}return z.visible=I.visible,z.wireframe=I.wireframe,z.side=A===ds?I.shadowSide!==null?I.shadowSide:I.side:I.shadowSide!==null?I.shadowSide:u[I.side],z.alphaMap=I.alphaMap,z.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,z.map=I.map,z.clipShadows=I.clipShadows,z.clippingPlanes=I.clippingPlanes,z.clipIntersection=I.clipIntersection,z.displacementMap=I.displacementMap,z.displacementScale=I.displacementScale,z.displacementBias=I.displacementBias,z.wireframeLinewidth=I.wireframeLinewidth,z.linewidth=I.linewidth,L.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(i.properties.get(z).light=L),z}function M(S,I,L,A,z){if(S.visible===!1)return;if(S.layers.test(I.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&z===ds)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let R=t.update(S),O=S.material;if(Array.isArray(O)){let V=R.groups;for(let K=0,W=V.length;K<W;K++){let T=V[K],X=O[T.materialIndex];if(X&&X.visible){let lt=y(S,X,A,z);S.onBeforeShadow(i,S,I,L,R,lt,T),i.renderBufferDirect(L,null,R,lt,S,T),S.onAfterShadow(i,S,I,L,R,lt,T)}}}else if(O.visible){let V=y(S,O,A,z);S.onBeforeShadow(i,S,I,L,R,V,null),i.renderBufferDirect(L,null,R,V,S,null),S.onAfterShadow(i,S,I,L,R,V,null)}}let C=S.children;for(let R=0,O=C.length;R<O;R++)M(C[R],I,L,A,z)}function x(S){S.target.removeEventListener("dispose",x);for(let I in c){let L=c[I],A=S.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}this.render=function(S,I,L){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===Go&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=_a);let A=i.getRenderTarget(),z=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),R=i.state;R.setBlending(mi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let O=m!==this.type;O&&I.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(K=>K.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,K=S.length;V<K;V++){let W=S[V],T=W.shadow;if(T===void 0){Yt("WebGLShadowMap:",W,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;r.copy(T.mapSize);let X=T.getFrameExtents();r.multiply(X),s.copy(T.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/X.x),r.x=s.x*X.x,T.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/X.y),r.y=s.y*X.y,T.mapSize.y=s.y));let lt=i.state.buffers.depth.getReversed();if(T.camera._reversedDepth=lt,T.map===null||O===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===ds){if(W.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new Pn(r.x,r.y,{format:vs,type:gi,minFilter:rn,magFilter:rn,generateMipmaps:!1}),T.map.texture.name=W.name+".shadowMap",T.map.depthTexture=new Zi(r.x,r.y,Wn),T.map.depthTexture.name=W.name+".shadowMapDepth",T.map.depthTexture.format=ir,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=pn,T.map.depthTexture.magFilter=pn}else W.isPointLight?(T.map=new al(r.x),T.map.depthTexture=new ho(r.x,Ni)):(T.map=new Pn(r.x,r.y),T.map.depthTexture=new Zi(r.x,r.y,Ni)),T.map.depthTexture.name=W.name+".shadowMap",T.map.depthTexture.format=ir,this.type===_a?(T.map.depthTexture.compareFunction=lt?nl:el,T.map.depthTexture.minFilter=rn,T.map.depthTexture.magFilter=rn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=pn,T.map.depthTexture.magFilter=pn);T.camera.updateProjectionMatrix()}let rt=T.map.isWebGLCubeRenderTarget?6:1;for(let Z=0;Z<rt;Z++){if(T.map.isWebGLCubeRenderTarget)i.setRenderTarget(T.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(T.map),i.clear());let $=T.getViewport(Z);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),R.viewport(a)}if(W.isPointLight){let $=T.camera,k=T.matrix,H=W.distance||$.far;H!==$.far&&($.far=H,$.updateProjectionMatrix()),Ea.setFromMatrixPosition(W.matrixWorld),$.position.copy(Ea),Th.copy($.position),Th.add(Vf[Z]),$.up.copy(Wf[Z]),$.lookAt(Th),$.updateMatrixWorld(),k.makeTranslation(-Ea.x,-Ea.y,-Ea.z),kd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),T._frustum.setFromProjectionMatrix(kd,$.coordinateSystem,$.reversedDepth)}else T.updateMatrices(W);n=T.getFrustum(),M(I,L,T.camera,W,this.type)}T.isPointLightShadow!==!0&&this.type===ds&&g(T,L),T.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(A,z,C)}}function jf(i,t){let e=new function(){let b=!1,P=new De,j=null,q=new De(0,0,0,0);return{setMask:function(Y){j===Y||b||(i.colorMask(Y,Y,Y,Y),j=Y)},setLocked:function(Y){b=Y},setClear:function(Y,J,Q,dt,tt){tt===!0&&(Y*=dt,J*=dt,Q*=dt),P.set(Y,J,Q,dt),q.equals(P)===!1&&(i.clearColor(Y,J,Q,dt),q.copy(P))},reset:function(){b=!1,j=null,q.set(-1,0,0,0)}}},n=new function(){let b=!1,P=!1,j=null,q=null,Y=null;return{setReversed:function(J){if(P!==J){let Q=t.get("EXT_clip_control");J?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),P=J;let dt=Y;Y=null,this.setClear(dt)}},getReversed:function(){return P},setTest:function(J){J?H(i.DEPTH_TEST):D(i.DEPTH_TEST)},setMask:function(J){j===J||b||(i.depthMask(J),j=J)},setFunc:function(J){if(P&&(J=dd[J]),q!==J){switch(J){case mc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case Ho:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case yc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=J}},setLocked:function(J){b=J},setClear:function(J){Y!==J&&(Y=J,P&&(J=1-J),i.clearDepth(J))},reset:function(){b=!1,j=null,q=null,Y=null,P=!1}}},r=new function(){let b=!1,P=null,j=null,q=null,Y=null,J=null,Q=null,dt=null,tt=null;return{setTest:function(nt){b||(nt?H(i.STENCIL_TEST):D(i.STENCIL_TEST))},setMask:function(nt){P===nt||b||(i.stencilMask(nt),P=nt)},setFunc:function(nt,st,gt){j===nt&&q===st&&Y===gt||(i.stencilFunc(nt,st,gt),j=nt,q=st,Y=gt)},setOp:function(nt,st,gt){J===nt&&Q===st&&dt===gt||(i.stencilOp(nt,st,gt),J=nt,Q=st,dt=gt)},setLocked:function(nt){b=nt},setClear:function(nt){tt!==nt&&(i.clearStencil(nt),tt=nt)},reset:function(){b=!1,P=null,j=null,q=null,Y=null,J=null,Q=null,dt=null,tt=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,p=!1,f=null,_=null,d=null,v=null,m=null,g=null,y=null,M=new Zt(0,0,0),x=0,S=!1,I=null,L=null,A=null,z=null,C=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(K)[1]),O=V>=1):K.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),O=V>=2);let W=null,T={},X=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),rt=new De().fromArray(X),Z=new De().fromArray(lt);function $(b,P,j,q){let Y=new Uint8Array(4),J=i.createTexture();i.bindTexture(b,J),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Q=0;Q<j;Q++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(P,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(P+Q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return J}let k={};function H(b){o[b]!==!0&&(i.enable(b),o[b]=!0)}function D(b){o[b]!==!1&&(i.disable(b),o[b]=!1)}k[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),r.setClear(0),H(i.DEPTH_TEST),n.setFunc(Ho),w(!1),F(uc),H(i.CULL_FACE),E(mi);let it={[fs]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Iu]:i.FUNC_REVERSE_SUBTRACT};it[Lu]=i.MIN,it[Du]=i.MAX;let ot={[Nu]:i.ZERO,[Uu]:i.ONE,[Fu]:i.SRC_COLOR,[Bu]:i.SRC_ALPHA,[Wu]:i.SRC_ALPHA_SATURATE,[Hu]:i.DST_COLOR,[ku]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[zu]:i.ONE_MINUS_SRC_ALPHA,[Vu]:i.ONE_MINUS_DST_COLOR,[Gu]:i.ONE_MINUS_DST_ALPHA,[Xu]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[qu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function E(b,P,j,q,Y,J,Q,dt,tt,nt){if(b!==mi){if(p===!1&&(H(i.BLEND),p=!0),b===Cu)Y=Y||P,J=J||j,Q=Q||q,P===_&&Y===m||(i.blendEquationSeparate(it[P],it[Y]),_=P,m=Y),j===d&&q===v&&J===g&&Q===y||(i.blendFuncSeparate(ot[j],ot[q],ot[J],ot[Q]),d=j,v=q,g=J,y=Q),dt.equals(M)!==!1&&tt===x||(i.blendColor(dt.r,dt.g,dt.b,tt),M.copy(dt),x=tt),f=b,S=!1;else if(b!==f||nt!==S){if(_===fs&&m===fs||(i.blendEquation(i.FUNC_ADD),_=fs,m=fs),nt)switch(b){case va:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFunc(i.ONE,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",b)}else switch(b){case va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pc:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",b)}d=null,v=null,g=null,y=null,M.set(0,0,0),x=0,f=b,S=nt}}else p===!0&&(D(i.BLEND),p=!1)}function w(b){I!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),I=b)}function F(b){b!==Au?(H(i.CULL_FACE),b!==L&&(b===uc?i.cullFace(i.BACK):b===Ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):D(i.CULL_FACE),L=b}function B(b,P,j){b?(H(i.POLYGON_OFFSET_FILL),z===P&&C===j||(z=P,C=j,n.getReversed()&&(P=-P),i.polygonOffset(P,j))):D(i.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:r},enable:H,disable:D,bindFramebuffer:function(b,P){return l[b]!==P&&(i.bindFramebuffer(b,P),l[b]=P,b===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=P),b===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=P),!0)},drawBuffers:function(b,P){let j=h,q=!1;if(b){j=c.get(P),j===void 0&&(j=[],c.set(P,j));let Y=b.textures;if(j.length!==Y.length||j[0]!==i.COLOR_ATTACHMENT0){for(let J=0,Q=Y.length;J<Q;J++)j[J]=i.COLOR_ATTACHMENT0+J;j.length=Y.length,q=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,q=!0);q&&i.drawBuffers(j)},useProgram:function(b){return u!==b&&(i.useProgram(b),u=b,!0)},setBlending:E,setMaterial:function(b,P){b.side===oe?D(i.CULL_FACE):H(i.CULL_FACE);let j=b.side===fn;P&&(j=!j),w(j),b.blending===va&&b.transparent===!1?E(mi):E(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),e.setMask(b.colorWrite);let q=b.stencilWrite;r.setTest(q),q&&(r.setMask(b.stencilWriteMask),r.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),r.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),B(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):D(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:F,setLineWidth:function(b){b!==A&&(O&&i.lineWidth(b),A=b)},setPolygonOffset:B,setScissorTest:function(b){b?H(i.SCISSOR_TEST):D(i.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=i.TEXTURE0+R-1),W!==b&&(i.activeTexture(b),W=b)},bindTexture:function(b,P,j){j===void 0&&(j=W===null?i.TEXTURE0+R-1:W);let q=T[j];q===void 0&&(q={type:void 0,texture:void 0},T[j]=q),q.type===b&&q.texture===P||(W!==j&&(i.activeTexture(j),W=j),i.bindTexture(b,P||k[b]),q.type=b,q.texture=P)},unbindTexture:function(){let b=T[W];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(b){qt("WebGLState:",b)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(b){qt("WebGLState:",b)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(b){qt("WebGLState:",b)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(b){qt("WebGLState:",b)}},updateUBOMapping:function(b,P){let j=a.get(P);j===void 0&&(j=new WeakMap,a.set(P,j));let q=j.get(b);q===void 0&&(q=i.getUniformBlockIndex(P,b.name),j.set(b,q))},uniformBlockBinding:function(b,P){let j=a.get(P).get(b);s.get(P)!==j&&(i.uniformBlockBinding(P,j,b.__bindingPointIndex),s.set(P,j))},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(b){qt("WebGLState:",b)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(b){qt("WebGLState:",b)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(b){qt("WebGLState:",b)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(b){qt("WebGLState:",b)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(b){qt("WebGLState:",b)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(b){qt("WebGLState:",b)}},scissor:function(b){rt.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),rt.copy(b))},viewport:function(b){Z.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),Z.copy(b))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},W=null,T={},l={},c=new WeakMap,h=[],u=null,p=!1,f=null,_=null,d=null,v=null,m=null,g=null,y=null,M=new Zt(0,0,0),x=0,S=!1,I=null,L=null,A=null,z=null,C=null,rt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),e.reset(),n.reset(),r.reset()}}}function qf(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,w){return f?new OffscreenCanvas(E,w):Ys("canvas")}function d(E,w,F){let B=1,b=ot(E);if((b.width>F||b.height>F)&&(B=F/Math.max(b.width,b.height)),B<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let P=Math.floor(B*b.width),j=Math.floor(B*b.height);u===void 0&&(u=_(P,j));let q=w?_(P,j):u;return q.width=P,q.height=j,q.getContext("2d").drawImage(E,0,0,P,j),Yt("WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+P+"x"+j+")."),q}return"data"in E&&Yt("WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),E}return E}function v(E){return E.generateMipmaps}function m(E){i.generateMipmap(E)}function g(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,w,F,B,b=!1){if(E!==null){if(i[E]!==void 0)return i[E];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let P=w;if(w===i.RED&&(F===i.FLOAT&&(P=i.R32F),F===i.HALF_FLOAT&&(P=i.R16F),F===i.UNSIGNED_BYTE&&(P=i.R8)),w===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(P=i.R8UI),F===i.UNSIGNED_SHORT&&(P=i.R16UI),F===i.UNSIGNED_INT&&(P=i.R32UI),F===i.BYTE&&(P=i.R8I),F===i.SHORT&&(P=i.R16I),F===i.INT&&(P=i.R32I)),w===i.RG&&(F===i.FLOAT&&(P=i.RG32F),F===i.HALF_FLOAT&&(P=i.RG16F),F===i.UNSIGNED_BYTE&&(P=i.RG8)),w===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(P=i.RG8UI),F===i.UNSIGNED_SHORT&&(P=i.RG16UI),F===i.UNSIGNED_INT&&(P=i.RG32UI),F===i.BYTE&&(P=i.RG8I),F===i.SHORT&&(P=i.RG16I),F===i.INT&&(P=i.RG32I)),w===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(P=i.RGB8UI),F===i.UNSIGNED_SHORT&&(P=i.RGB16UI),F===i.UNSIGNED_INT&&(P=i.RGB32UI),F===i.BYTE&&(P=i.RGB8I),F===i.SHORT&&(P=i.RGB16I),F===i.INT&&(P=i.RGB32I)),w===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(P=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(P=i.RGBA16UI),F===i.UNSIGNED_INT&&(P=i.RGBA32UI),F===i.BYTE&&(P=i.RGBA8I),F===i.SHORT&&(P=i.RGBA16I),F===i.INT&&(P=i.RGBA32I)),w===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(P=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(P=i.R11F_G11F_B10F)),w===i.RGBA){let j=b?qs:Me.getTransfer(B);F===i.FLOAT&&(P=i.RGBA32F),F===i.HALF_FLOAT&&(P=i.RGBA16F),F===i.UNSIGNED_BYTE&&(P=j===Ee?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(P=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(P=i.RGB5_A1)}return P!==i.R16F&&P!==i.R32F&&P!==i.RG16F&&P!==i.RG32F&&P!==i.RGBA16F&&P!==i.RGBA32F||t.get("EXT_color_buffer_float"),P}function M(E,w){let F;return E?w===null||w===Ni||w===_s?F=i.DEPTH24_STENCIL8:w===Wn?F=i.DEPTH32F_STENCIL8:w===gs&&(F=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ni||w===_s?F=i.DEPTH_COMPONENT24:w===Wn?F=i.DEPTH_COMPONENT32F:w===gs&&(F=i.DEPTH_COMPONENT16),F}function x(E,w){return v(E)===!0||E.isFramebufferTexture&&E.minFilter!==pn&&E.minFilter!==rn?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function S(E){let w=E.target;w.removeEventListener("dispose",S),(function(F){let B=n.get(F);if(B.__webglInit===void 0)return;let b=F.source,P=p.get(b);if(P){let j=P[B.__cacheKey];j.usedTimes--,j.usedTimes===0&&L(F),Object.keys(P).length===0&&p.delete(b)}n.remove(F)})(w),w.isVideoTexture&&h.delete(w)}function I(E){let w=E.target;w.removeEventListener("dispose",I),(function(F){let B=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(B.__webglFramebuffer[P]))for(let j=0;j<B.__webglFramebuffer[P].length;j++)i.deleteFramebuffer(B.__webglFramebuffer[P][j]);else i.deleteFramebuffer(B.__webglFramebuffer[P]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[P])}else{if(Array.isArray(B.__webglFramebuffer))for(let P=0;P<B.__webglFramebuffer.length;P++)i.deleteFramebuffer(B.__webglFramebuffer[P]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let P=0;P<B.__webglColorRenderbuffer.length;P++)B.__webglColorRenderbuffer[P]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[P]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let b=F.textures;for(let P=0,j=b.length;P<j;P++){let q=n.get(b[P]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(b[P])}n.remove(F)})(w)}function L(E){let w=n.get(E);i.deleteTexture(w.__webglTexture);let F=E.source;delete p.get(F)[w.__cacheKey],a.memory.textures--}let A=0;function z(E,w){let F=n.get(E);if(E.isVideoTexture&&(function(B){let b=a.render.frame;h.get(B)!==b&&(h.set(B,b),B.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let B=E.image;if(B===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else{if(B.complete!==!1)return void T(F,E,w);Yt("WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+w)}let C={[ln]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},R={[pn]:i.NEAREST,[$u]:i.NEAREST_MIPMAP_NEAREST,[Ma]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Xo]:i.LINEAR_MIPMAP_NEAREST,[Mr]:i.LINEAR_MIPMAP_LINEAR},O={[id]:i.NEVER,[ld]:i.ALWAYS,[rd]:i.LESS,[el]:i.LEQUAL,[sd]:i.EQUAL,[nl]:i.GEQUAL,[ad]:i.GREATER,[od]:i.NOTEQUAL};function V(E,w){if(w.type!==Wn||t.has("OES_texture_float_linear")!==!1||w.magFilter!==rn&&w.magFilter!==Xo&&w.magFilter!==Ma&&w.magFilter!==Mr&&w.minFilter!==rn&&w.minFilter!==Xo&&w.minFilter!==Ma&&w.minFilter!==Mr||Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,C[w.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,C[w.wrapT]),E!==i.TEXTURE_3D&&E!==i.TEXTURE_2D_ARRAY||i.texParameteri(E,i.TEXTURE_WRAP_R,C[w.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,R[w.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,R[w.minFilter]),w.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,O[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==Ma&&w.minFilter!==Mr||w.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function K(E,w){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",S));let B=w.source,b=p.get(B);b===void 0&&(b={},p.set(B,b));let P=(function(j){let q=[];return q.push(j.wrapS),q.push(j.wrapT),q.push(j.wrapR||0),q.push(j.magFilter),q.push(j.minFilter),q.push(j.anisotropy),q.push(j.internalFormat),q.push(j.format),q.push(j.type),q.push(j.generateMipmaps),q.push(j.premultiplyAlpha),q.push(j.flipY),q.push(j.unpackAlignment),q.push(j.colorSpace),q.join()})(w);if(P!==E.__cacheKey){b[P]===void 0&&(b[P]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),b[P].usedTimes++;let j=b[E.__cacheKey];j!==void 0&&(b[E.__cacheKey].usedTimes--,j.usedTimes===0&&L(w)),E.__cacheKey=P,E.__webglTexture=b[P].texture}return F}function W(E,w,F){return Math.floor(Math.floor(E/F)/w)}function T(E,w,F){let B=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(B=i.TEXTURE_3D);let b=K(E,w),P=w.source;e.bindTexture(B,E.__webglTexture,i.TEXTURE0+F);let j=n.get(P);if(P.version!==j.__version||b===!0){e.activeTexture(i.TEXTURE0+F);let q=Me.getPrimaries(Me.workingColorSpace),Y=w.colorSpace===ii?null:Me.getPrimaries(w.colorSpace),J=w.colorSpace===ii||q===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let Q=d(w.image,!1,r.maxTextureSize);Q=it(w,Q);let dt=s.convert(w.format,w.colorSpace),tt=s.convert(w.type),nt,st=y(w.internalFormat,dt,tt,w.colorSpace,w.isVideoTexture);V(B,w);let gt=w.mipmaps,St=w.isVideoTexture!==!0,bt=j.__version===void 0||b===!0,ut=P.dataReady,vt=x(w,Q);if(w.isDepthTexture)st=M(w.format===br,w.type),bt&&(St?e.texStorage2D(i.TEXTURE_2D,1,st,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,st,Q.width,Q.height,0,dt,tt,null));else if(w.isDataTexture)if(gt.length>0){St&&bt&&e.texStorage2D(i.TEXTURE_2D,vt,st,gt[0].width,gt[0].height);for(let ht=0,Et=gt.length;ht<Et;ht++)nt=gt[ht],St?ut&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,nt.width,nt.height,dt,tt,nt.data):e.texImage2D(i.TEXTURE_2D,ht,st,nt.width,nt.height,0,dt,tt,nt.data);w.generateMipmaps=!1}else St?(bt&&e.texStorage2D(i.TEXTURE_2D,vt,st,Q.width,Q.height),ut&&(function(ht,Et,wt,Ht){let _t=ht.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et.width,Et.height,wt,Ht,Et.data);else{_t.sort((le,Kt)=>le.start-Kt.start);let zt=0;for(let le=1;le<_t.length;le++){let Kt=_t[zt],Lt=_t[le],xe=Kt.start+Kt.count,et=W(Lt.start,Et.width,4),Pe=W(Kt.start,Et.width,4);Lt.start<=xe+1&&et===Pe&&W(Lt.start+Lt.count-1,Et.width,4)===et?Kt.count=Math.max(Kt.count,Lt.start+Lt.count-Kt.start):(++zt,_t[zt]=Lt)}_t.length=zt+1;let Bt=i.getParameter(i.UNPACK_ROW_LENGTH),re=i.getParameter(i.UNPACK_SKIP_PIXELS),me=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,Et.width);for(let le=0,Kt=_t.length;le<Kt;le++){let Lt=_t[le],xe=Math.floor(Lt.start/4),et=Math.ceil(Lt.count/4),Pe=xe%Et.width,Tn=Math.floor(xe/Et.width),Re=et;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Tn),e.texSubImage2D(i.TEXTURE_2D,0,Pe,Tn,Re,1,wt,Ht,Et.data)}ht.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Bt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,re),i.pixelStorei(i.UNPACK_SKIP_ROWS,me)}})(w,Q,dt,tt)):e.texImage2D(i.TEXTURE_2D,0,st,Q.width,Q.height,0,dt,tt,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){St&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,st,gt[0].width,gt[0].height,Q.depth);for(let ht=0,Et=gt.length;ht<Et;ht++)if(nt=gt[ht],w.format!==ni)if(dt!==null)if(St){if(ut)if(w.layerUpdates.size>0){let wt=vh(nt.width,nt.height,w.format,w.type);for(let Ht of w.layerUpdates){let _t=nt.data.subarray(Ht*wt/nt.data.BYTES_PER_ELEMENT,(Ht+1)*wt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Ht,nt.width,nt.height,1,dt,_t)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,nt.width,nt.height,Q.depth,dt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,st,nt.width,nt.height,Q.depth,0,nt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,nt.width,nt.height,Q.depth,dt,tt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,st,nt.width,nt.height,Q.depth,0,dt,tt,nt.data)}else{St&&bt&&e.texStorage2D(i.TEXTURE_2D,vt,st,gt[0].width,gt[0].height);for(let ht=0,Et=gt.length;ht<Et;ht++)nt=gt[ht],w.format!==ni?dt!==null?St?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,nt.width,nt.height,dt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,st,nt.width,nt.height,0,nt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?ut&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,nt.width,nt.height,dt,tt,nt.data):e.texImage2D(i.TEXTURE_2D,ht,st,nt.width,nt.height,0,dt,tt,nt.data)}else if(w.isDataArrayTexture)if(St){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,st,Q.width,Q.height,Q.depth),ut)if(w.layerUpdates.size>0){let ht=vh(Q.width,Q.height,w.format,w.type);for(let Et of w.layerUpdates){let wt=Q.data.subarray(Et*ht/Q.data.BYTES_PER_ELEMENT,(Et+1)*ht/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Et,Q.width,Q.height,1,dt,tt,wt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,tt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,Q.width,Q.height,Q.depth,0,dt,tt,Q.data);else if(w.isData3DTexture)St?(bt&&e.texStorage3D(i.TEXTURE_3D,vt,st,Q.width,Q.height,Q.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,tt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,st,Q.width,Q.height,Q.depth,0,dt,tt,Q.data);else if(w.isFramebufferTexture){if(bt)if(St)e.texStorage2D(i.TEXTURE_2D,vt,st,Q.width,Q.height);else{let ht=Q.width,Et=Q.height;for(let wt=0;wt<vt;wt++)e.texImage2D(i.TEXTURE_2D,wt,st,ht,Et,0,dt,tt,null),ht>>=1,Et>>=1}}else if(gt.length>0){if(St&&bt){let ht=ot(gt[0]);e.texStorage2D(i.TEXTURE_2D,vt,st,ht.width,ht.height)}for(let ht=0,Et=gt.length;ht<Et;ht++)nt=gt[ht],St?ut&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,dt,tt,nt):e.texImage2D(i.TEXTURE_2D,ht,st,dt,tt,nt);w.generateMipmaps=!1}else if(St){if(bt){let ht=ot(Q);e.texStorage2D(i.TEXTURE_2D,vt,st,ht.width,ht.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,tt,Q)}else e.texImage2D(i.TEXTURE_2D,0,st,dt,tt,Q);v(w)&&m(B),j.__version=P.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function X(E,w,F,B,b,P){let j=s.convert(F.format,F.colorSpace),q=s.convert(F.type),Y=y(F.internalFormat,j,q,F.colorSpace),J=n.get(w),Q=n.get(F);if(Q.__renderTarget=w,!J.__hasExternalTextures){let dt=Math.max(1,w.width>>P),tt=Math.max(1,w.height>>P);b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?e.texImage3D(b,P,Y,dt,tt,w.depth,0,j,q,null):e.texImage2D(b,P,Y,dt,tt,0,j,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),D(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,b,Q.__webglTexture,0,H(w)):(b===i.TEXTURE_2D||b>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,b,Q.__webglTexture,P),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(E,w,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),w.depthBuffer){let B=w.depthTexture,b=B&&B.isDepthTexture?B.type:null,P=M(w.stencilBuffer,b),j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;D(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H(w),P,w.width,w.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,H(w),P,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,P,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,E)}else{let B=w.textures;for(let b=0;b<B.length;b++){let P=B[b],j=s.convert(P.format,P.colorSpace),q=s.convert(P.type),Y=y(P.internalFormat,j,q,P.colorSpace);D(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H(w),Y,w.width,w.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,H(w),Y,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Y,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(E,w,F){let B=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let b=n.get(w.depthTexture);if(b.__renderTarget=w,b.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B){if(b.__webglInit===void 0&&(b.__webglInit=!0,w.depthTexture.addEventListener("dispose",S)),b.__webglTexture===void 0){b.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture),V(i.TEXTURE_CUBE_MAP,w.depthTexture);let J=s.convert(w.depthTexture.format),Q=s.convert(w.depthTexture.type),dt;w.depthTexture.format===ir?dt=i.DEPTH_COMPONENT24:w.depthTexture.format===br&&(dt=i.DEPTH24_STENCIL8);for(let tt=0;tt<6;tt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,dt,w.width,w.height,0,J,Q,null)}}else z(w.depthTexture,0);let P=b.__webglTexture,j=H(w),q=B?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,Y=w.depthTexture.format===br?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ir)D(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,q,P,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Y,q,P,0);else{if(w.depthTexture.format!==br)throw new Error("Unknown depthTexture format");D(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,q,P,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Y,q,P,0)}}function Z(E){let w=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){let B=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),B){let b=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,B.removeEventListener("dispose",b)};B.addEventListener("dispose",b),w.__depthDisposeCallback=b}w.__boundDepthTexture=B}if(E.depthTexture&&!w.__autoAllocateDepthBuffer)if(F)for(let B=0;B<6;B++)rt(w.__webglFramebuffer[B],E,B);else{let B=E.texture.mipmaps;B&&B.length>0?rt(w.__webglFramebuffer[0],E,0):rt(w.__webglFramebuffer,E,0)}else if(F){w.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[B]),w.__webglDepthbuffer[B]===void 0)w.__webglDepthbuffer[B]=i.createRenderbuffer(),lt(w.__webglDepthbuffer[B],E,!1);else{let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=w.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,P)}}else{let B=E.texture.mipmaps;if(B&&B.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),lt(w.__webglDepthbuffer,E,!1);else{let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,P)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}let $=[],k=[];function H(E){return Math.min(r.maxSamples,E.samples)}function D(E){let w=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function it(E,w){let F=E.colorSpace,B=E.format,b=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==mr&&F!==ii&&(Me.getTransfer(F)===Ee?B===ni&&b===Un||Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",F)),w}function ot(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=A;return E>=r.maxTextures&&Yt("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),A+=1,E},this.resetTextureUnits=function(){A=0},this.setTexture2D=z,this.setTexture2DArray=function(E,w){let F=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version?T(F,E,w):(E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null),e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+w))},this.setTexture3D=function(E,w){let F=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version?T(F,E,w):e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+w)},this.setTextureCube=function(E,w){let F=n.get(E);E.isCubeDepthTexture!==!0&&E.version>0&&F.__version!==E.version?(function(B,b,P){if(b.image.length!==6)return;let j=K(B,b),q=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+P);let Y=n.get(q);if(q.version!==Y.__version||j===!0){e.activeTexture(i.TEXTURE0+P);let J=Me.getPrimaries(Me.workingColorSpace),Q=b.colorSpace===ii?null:Me.getPrimaries(b.colorSpace),dt=b.colorSpace===ii||J===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let tt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,st=[];for(let _t=0;_t<6;_t++)st[_t]=tt||nt?nt?b.image[_t].image:b.image[_t]:d(b.image[_t],!0,r.maxCubemapSize),st[_t]=it(b,st[_t]);let gt=st[0],St=s.convert(b.format,b.colorSpace),bt=s.convert(b.type),ut=y(b.internalFormat,St,bt,b.colorSpace),vt=b.isVideoTexture!==!0,ht=Y.__version===void 0||j===!0,Et=q.dataReady,wt,Ht=x(b,gt);if(V(i.TEXTURE_CUBE_MAP,b),tt){vt&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ut,gt.width,gt.height);for(let _t=0;_t<6;_t++){wt=st[_t].mipmaps;for(let zt=0;zt<wt.length;zt++){let Bt=wt[zt];b.format!==ni?St!==null?vt?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,Bt.width,Bt.height,St,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,ut,Bt.width,Bt.height,0,Bt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,Bt.width,Bt.height,St,bt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,ut,Bt.width,Bt.height,0,St,bt,Bt.data)}}}else{if(wt=b.mipmaps,vt&&ht){wt.length>0&&Ht++;let _t=ot(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ut,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(nt){vt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,st[_t].width,st[_t].height,St,bt,st[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ut,st[_t].width,st[_t].height,0,St,bt,st[_t].data);for(let zt=0;zt<wt.length;zt++){let Bt=wt[zt].image[_t].image;vt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,Bt.width,Bt.height,St,bt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,ut,Bt.width,Bt.height,0,St,bt,Bt.data)}}else{vt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,St,bt,st[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ut,St,bt,st[_t]);for(let zt=0;zt<wt.length;zt++){let Bt=wt[zt];vt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,St,bt,Bt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,ut,St,bt,Bt.image[_t])}}}v(b)&&m(i.TEXTURE_CUBE_MAP),Y.__version=q.version,b.onUpdate&&b.onUpdate(b)}B.__version=b.version})(F,E,w):e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+w)},this.rebindTextures=function(E,w,F){let B=n.get(E);w!==void 0&&X(B.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Z(E)},this.setupRenderTarget=function(E){let w=E.texture,F=n.get(E),B=n.get(w);E.addEventListener("dispose",I);let b=E.textures,P=E.isWebGLCubeRenderTarget===!0,j=b.length>1;if(j||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=w.version,a.memory.textures++),P){F.__webglFramebuffer=[];for(let q=0;q<6;q++)if(w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer[q]=[];for(let Y=0;Y<w.mipmaps.length;Y++)F.__webglFramebuffer[q][Y]=i.createFramebuffer()}else F.__webglFramebuffer[q]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer=[];for(let q=0;q<w.mipmaps.length;q++)F.__webglFramebuffer[q]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(j)for(let q=0,Y=b.length;q<Y;q++){let J=n.get(b[q]);J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&D(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let q=0;q<b.length;q++){let Y=b[q];F.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[q]);let J=s.convert(Y.format,Y.colorSpace),Q=s.convert(Y.type),dt=y(Y.internalFormat,J,Q,Y.colorSpace,E.isXRRenderTarget===!0),tt=H(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,dt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,F.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(P){e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),V(i.TEXTURE_CUBE_MAP,w);for(let q=0;q<6;q++)if(w.mipmaps&&w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)X(F.__webglFramebuffer[q][Y],E,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else X(F.__webglFramebuffer[q],E,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);v(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(j){for(let q=0,Y=b.length;q<Y;q++){let J=b[q],Q=n.get(J),dt=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(dt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,Q.__webglTexture),V(dt,J),X(F.__webglFramebuffer,E,J,i.COLOR_ATTACHMENT0+q,dt,0),v(J)&&m(dt)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(q=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,B.__webglTexture),V(q,w),w.mipmaps&&w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)X(F.__webglFramebuffer[Y],E,w,i.COLOR_ATTACHMENT0,q,Y);else X(F.__webglFramebuffer,E,w,i.COLOR_ATTACHMENT0,q,0);v(w)&&m(q),e.unbindTexture()}E.depthBuffer&&Z(E)},this.updateRenderTargetMipmap=function(E){let w=E.textures;for(let F=0,B=w.length;F<B;F++){let b=w[F];if(v(b)){let P=g(E),j=n.get(b).__webglTexture;e.bindTexture(P,j),m(P),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(D(E)===!1){let w=E.textures,F=E.width,B=E.height,b=i.COLOR_BUFFER_BIT,P=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=n.get(E),q=w.length>1;if(q)for(let J=0;J<w.length;J++)e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer);let Y=E.texture.mipmaps;Y&&Y.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let J=0;J<w.length;J++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(b|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(b|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,j.__webglColorRenderbuffer[J]);let Q=n.get(w[J]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,F,B,0,0,F,B,b,i.NEAREST),l===!0&&($.length=0,k.length=0,$.push(i.COLOR_ATTACHMENT0+J),E.depthBuffer&&E.resolveDepthBuffer===!1&&($.push(P),k.push(P),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let J=0;J<w.length;J++){e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,j.__webglColorRenderbuffer[J]);let Q=n.get(w[J]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let w=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=X,this.useMultisampledRTT=D,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Yf(i,t){return{convert:function(e,n=ii){let r,s=Me.getTransfer(n);if(e===Un)return i.UNSIGNED_BYTE;if(e===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(e===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(e===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(e===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(e===Cc)return i.BYTE;if(e===Pc)return i.SHORT;if(e===gs)return i.UNSIGNED_SHORT;if(e===jo)return i.INT;if(e===Ni)return i.UNSIGNED_INT;if(e===Wn)return i.FLOAT;if(e===gi)return i.HALF_FLOAT;if(e===Qu)return i.ALPHA;if(e===td)return i.RGB;if(e===ni)return i.RGBA;if(e===ir)return i.DEPTH_COMPONENT;if(e===br)return i.DEPTH_STENCIL;if(e===Zo)return i.RED;if(e===Jo)return i.RED_INTEGER;if(e===vs)return i.RG;if(e===Dc)return i.RG_INTEGER;if(e===Nc)return i.RGBA_INTEGER;if(e===Ko||e===$o||e===Qo||e===tl)if(s===Ee){if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(e===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=t.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(e===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===Uc||e===Fc||e===Oc||e===Bc){if(r=t.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(e===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===zc||e===kc||e===Gc||e===Hc||e===Vc||e===Wc||e===Xc){if(r=t.get("WEBGL_compressed_texture_etc"),r===null)return null;if(e===zc||e===kc)return s===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(e===Gc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(e===Hc)return r.COMPRESSED_R11_EAC;if(e===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(e===Wc)return r.COMPRESSED_RG11_EAC;if(e===Xc)return r.COMPRESSED_SIGNED_RG11_EAC}if(e===jc||e===qc||e===Yc||e===Zc||e===Jc||e===Kc||e===$c||e===Qc||e===th||e===eh||e===nh||e===ih||e===rh||e===sh){if(r=t.get("WEBGL_compressed_texture_astc"),r===null)return null;if(e===jc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===qc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Yc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Zc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Jc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Kc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===$c)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Qc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===th)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===eh)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===nh)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===ih)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===rh)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===sh)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===ah||e===oh||e===lh){if(r=t.get("EXT_texture_compression_bptc"),r===null)return null;if(e===ah)return s===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===ch||e===hh||e===uh||e===dh){if(r=t.get("EXT_texture_compression_rgtc"),r===null)return null;if(e===ch)return r.COMPRESSED_RED_RGTC1_EXT;if(e===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===_s?i.UNSIGNED_INT_24_8:i[e]!==void 0?i[e]:null}}}var Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new na(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends di{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,_=null,d=typeof XRWebGLBinding<"u",v=new Lh,m={},g=e.getContextAttributes(),y=null,M=null,x=[],S=[],I=new xt,L=null,A=new on;A.viewport=new De;let z=new on;z.viewport=new De;let C=[A,z],R=new ko,O=null,V=null;function K(k){let H=S.indexOf(k.inputSource);if(H===-1)return;let D=x[H];D!==void 0&&(D.update(k.inputSource,k.frame,c||a),D.dispatchEvent({type:k.type,data:k.inputSource}))}function W(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",T);for(let k=0;k<x.length;k++){let H=S[k];H!==null&&(S[k]=null,x[k].disconnect(H))}O=null,V=null,v.reset();for(let k in m)delete m[k];t.setRenderTarget(y),f=null,p=null,u=null,r=null,M=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}function T(k){for(let H=0;H<k.removed.length;H++){let D=k.removed[H],it=S.indexOf(D);it>=0&&(S[it]=null,x[it].disconnect(D))}for(let H=0;H<k.added.length;H++){let D=k.added[H],it=S.indexOf(D);if(it===-1){for(let E=0;E<x.length;E++){if(E>=S.length){S.push(D),it=E;break}if(S[E]===null){S[E]=D,it=E;break}}if(it===-1)break}let ot=x[it];ot&&ot.connect(D)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let H=x[k];return H===void 0&&(H=new is,x[k]=H),H.getTargetRaySpace()},this.getControllerGrip=function(k){let H=x[k];return H===void 0&&(H=new is,x[k]=H),H.getGripSpace()},this.getHand=function(k){let H=x[k];return H===void 0&&(H=new is,x[k]=H),H.getHandSpace()},this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&d&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",W),r.addEventListener("inputsourceschange",T),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(I),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,D=null,it=null;g.depth&&(it=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=g.stencil?br:ir,D=g.stencil?_s:Ni);let ot={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(ot),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Pn(p.textureWidth,p.textureHeight,{format:ni,type:Un,depthTexture:new Zi(p.textureWidth,p.textureHeight,D,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let H={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,H),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Pn(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),$.setContext(r),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let X=new U,lt=new U;function rt(k,H){H===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(H.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let H=k.near,D=k.far;v.texture!==null&&(v.depthNear>0&&(H=v.depthNear),v.depthFar>0&&(D=v.depthFar)),R.near=z.near=A.near=H,R.far=z.far=A.far=D,O===R.near&&V===R.far||(r.updateRenderState({depthNear:R.near,depthFar:R.far}),O=R.near,V=R.far),R.layers.mask=6|k.layers.mask,A.layers.mask=-5&R.layers.mask,z.layers.mask=-3&R.layers.mask;let it=k.parent,ot=R.cameras;rt(R,it);for(let E=0;E<ot.length;E++)rt(ot[E],it);ot.length===2?(function(E,w,F){X.setFromMatrixPosition(w.matrixWorld),lt.setFromMatrixPosition(F.matrixWorld);let B=X.distanceTo(lt),b=w.projectionMatrix.elements,P=F.projectionMatrix.elements,j=b[14]/(b[10]-1),q=b[14]/(b[10]+1),Y=(b[9]+1)/b[5],J=(b[9]-1)/b[5],Q=(b[8]-1)/b[0],dt=(P[8]+1)/P[0],tt=j*Q,nt=j*dt,st=B/(-Q+dt),gt=st*-Q;if(w.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(gt),E.translateZ(st),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),b[10]===-1)E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let St=j+st,bt=q+st,ut=tt-gt,vt=nt+(B-gt),ht=Y*q/bt*St,Et=J*q/bt*St;E.projectionMatrix.makePerspective(ut,vt,ht,Et,St,bt),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(R,A,z):R.projectionMatrix.copy(A.projectionMatrix),(function(E,w,F){F===null?E.matrix.copy(w.matrixWorld):(E.matrix.copy(F.matrixWorld),E.matrix.invert(),E.matrix.multiply(w.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*ts*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(k,R,it)},this.getCamera=function(){return R},this.getFoveation=function(){if(p!==null||f!==null)return l},this.setFoveation=function(k){l=k,p!==null&&(p.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)},this.getCameraTexture=function(k){return m[k]};let Z=null,$=new Gd;$.setAnimationLoop(function(k,H){if(h=H.getViewerPose(c||a),_=H,h!==null){let D=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let it=!1;D.length!==R.cameras.length&&(R.cameras.length=0,it=!0);for(let E=0;E<D.length;E++){let w=D[E],F=null;if(f!==null)F=f.getViewport(w);else{let b=u.getViewSubImage(p,w);F=b.viewport,E===0&&(t.setRenderTargetTextures(M,b.colorTexture,b.depthStencilTexture),t.setRenderTarget(M))}let B=C[E];B===void 0&&(B=new on,B.layers.enable(E),B.viewport=new De,C[E]=B),B.matrix.fromArray(w.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(w.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(F.x,F.y,F.width,F.height),E===0&&(R.matrix.copy(B.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),it===!0&&R.cameras.push(B)}let ot=r.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&d){u=n.getBinding();let E=u.getDepthInformation(D[0]);E&&E.isValid&&E.texture&&v.init(E,r.renderState)}if(ot&&ot.includes("camera-access")&&d){t.state.unbindTexture(),u=n.getBinding();for(let E=0;E<D.length;E++){let w=D[E].camera;if(w){let F=m[w];F||(F=new na,m[w]=F);let B=u.getCameraImage(w);F.sourceTexture=B}}}}for(let D=0;D<x.length;D++){let it=S[D],ot=x[D];it!==null&&ot!==void 0&&ot.update(it,H,c||a)}Z&&Z(k,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),_=null}),this.setAnimationLoop=function(k){Z=k},this.dispose=function(){}}},Ar=new Mn,Zf=new ne;function Jf(i,t){function e(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,e(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,e(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,e(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===fn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,e(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===fn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,e(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,e(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,Ar.copy(l),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),r.envMapRotation.value.setFromMatrix4(Zf.makeRotationFromEuler(Ar)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,gh(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial?n(r,s):s.isMeshLambertMaterial?(n(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===fn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*p,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Kf(i,t,e,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,p,f,_){let d=u.value,v=p+"_"+f;if(_[v]===void 0)return _[v]=typeof d=="number"||typeof d=="boolean"?d:d.clone(),!0;{let m=_[v];if(typeof d=="number"||typeof d=="boolean"){if(m!==d)return _[v]=d,!0}else if(m.equals(d)===!1)return m.copy(d),!0}return!1}function c(u){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=48,p.storage=48):u.isMatrix4?(p.boundary=64,p.storage=64):u.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Yt("WebGLRenderer: Unsupported uniform value type.",u),p}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=a.indexOf(p.__bindingPointIndex);a.splice(f,1),i.deleteBuffer(r[p.id]),delete r[p.id],delete s[p.id]}return{bind:function(u,p){let f=p.program;n.uniformBlockBinding(u,f)},update:function(u,p){let f=r[u.id];f===void 0&&((function(v){let m=v.uniforms,g=0,y=16;for(let x=0,S=m.length;x<S;x++){let I=Array.isArray(m[x])?m[x]:[m[x]];for(let L=0,A=I.length;L<A;L++){let z=I[L],C=Array.isArray(z.value)?z.value:[z.value];for(let R=0,O=C.length;R<O;R++){let V=c(C[R]),K=g%y,W=K%V.boundary,T=K+W;g+=W,T!==0&&y-T<V.storage&&(g+=y-T),z.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=g,g+=V.storage}}}let M=g%y;M>0&&(g+=y-M),v.__size=g,v.__cache={}})(u),f=(function(v){let m=(function(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=m;let g=i.createBuffer(),y=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,m,g),g})(u),r[u.id]=f,u.addEventListener("dispose",h));let _=p.program;n.updateUBOMapping(u,_);let d=t.render.frame;s[u.id]!==d&&((function(v){let m=r[v.id],g=v.uniforms,y=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let M=0,x=g.length;M<x;M++){let S=Array.isArray(g[M])?g[M]:[g[M]];for(let I=0,L=S.length;I<L;I++){let A=S[I];if(l(A,M,I,y)===!0){let z=A.__offset,C=Array.isArray(A.value)?A.value:[A.value],R=0;for(let O=0;O<C.length;O++){let V=C[O],K=c(V);typeof V=="number"||typeof V=="boolean"?(A.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,z+R,A.__data)):V.isMatrix3?(A.__data[0]=V.elements[0],A.__data[1]=V.elements[1],A.__data[2]=V.elements[2],A.__data[3]=0,A.__data[4]=V.elements[3],A.__data[5]=V.elements[4],A.__data[6]=V.elements[5],A.__data[7]=0,A.__data[8]=V.elements[6],A.__data[9]=V.elements[7],A.__data[10]=V.elements[8],A.__data[11]=0):(V.toArray(A.__data,R),R+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=d)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var $f=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null,ol=class{constructor(t={}){let{canvas:e=cd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=Un}=t,_;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let d=f,v=new Set([Nc,Dc,Jo]),m=new Set([Un,Ni,gs,_s,qo,Yo]),g=new Uint32Array(4),y=new Int32Array(4),M=null,x=null,S=[],I=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,z=!1;this._outputColorSpace=ze;let C=0,R=0,O=null,V=-1,K=null,W=new De,T=new De,X=null,lt=new Zt(0),rt=0,Z=e.width,$=e.height,k=1,H=null,D=null,it=new De(0,0,Z,$),ot=new De(0,0,Z,$),E=!1,w=new Yi,F=!1,B=!1,b=new ne,P=new U,j=new De,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y=!1;function J(){return O===null?k:1}let Q,dt,tt,nt,st,gt,St,bt,ut,vt,ht,Et,wt,Ht,_t,zt,Bt,re,me,le,Kt,Lt,xe,et=n;function Pe(G,pt){return e.getContext(G,pt)}try{let G={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",Oi,!1),e.addEventListener("webglcontextrestored",On,!1),e.addEventListener("webglcontextcreationerror",En,!1),et===null){let pt="webgl2";if(et=Pe(pt,G),et===null)throw Pe(pt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(G){throw qt("WebGLRenderer: "+G.message),G}function Tn(){Q=new T0(et),Q.init(),Kt=new Yf(et,Q),dt=new x0(et,Q,t,Kt),tt=new jf(et,Q),dt.reversedDepthBuffer&&p&&tt.buffers.depth.setReversed(!0),nt=new A0(et),st=new Uf,gt=new qf(et,Q,tt,st,dt,Kt,nt),St=new S0(A),bt=new m0(et),Lt=new v0(et,bt),ut=new E0(et,bt,nt,Lt),vt=new C0(et,ut,bt,Lt,nt),re=new R0(et,dt,gt),_t=new M0(st),ht=new Nf(A,St,Q,dt,Lt,_t),Et=new Jf(A,st),wt=new Of,Ht=new Hf(Q),Bt=new _0(A,St,tt,vt,_,l),zt=new Xf(A,vt,dt),xe=new Kf(et,nt,dt,tt),me=new y0(et,Q,nt),le=new w0(et,Q,nt),nt.programs=ht.programs,A.capabilities=dt,A.extensions=Q,A.properties=st,A.renderLists=wt,A.shadowMap=zt,A.state=tt,A.info=nt}Tn(),d!==Un&&(L=new I0(d,e.width,e.height,r,s));let Re=new Dh(A,et);function Oi(G){G.preventDefault(),fh("WebGLRenderer: Context Lost."),z=!0}function On(){fh("WebGLRenderer: Context Restored."),z=!1;let G=nt.autoReset,pt=zt.enabled,N=zt.autoUpdate,at=zt.needsUpdate,ct=zt.type;Tn(),nt.autoReset=G,zt.enabled=pt,zt.autoUpdate=N,zt.needsUpdate=at,zt.type=ct}function En(G){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",G.statusMessage)}function Mi(G){let pt=G.target;pt.removeEventListener("dispose",Mi),(function(N){(function(at){let ct=st.get(at).programs;ct!==void 0&&(ct.forEach(function(yt){ht.releaseProgram(yt)}),at.isShaderMaterial&&ht.releaseShaderCache(at))})(N),st.remove(N)})(pt)}function or(G,pt,N){G.transparent===!0&&G.side===oe&&G.forceSinglePass===!1?(G.side=fn,G.needsUpdate=!0,Dr(G,pt,N),G.side=ps,G.needsUpdate=!0,Dr(G,pt,N),G.side=oe):Dr(G,pt,N)}this.xr=Re,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let G=Q.get("WEBGL_lose_context");G&&G.loseContext()},this.forceContextRestore=function(){let G=Q.get("WEBGL_lose_context");G&&G.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(G){G!==void 0&&(k=G,this.setSize(Z,$,!1))},this.getSize=function(G){return G.set(Z,$)},this.setSize=function(G,pt,N=!0){Re.isPresenting?Yt("WebGLRenderer: Can't change size while VR device is presenting."):(Z=G,$=pt,e.width=Math.floor(G*k),e.height=Math.floor(pt*k),N===!0&&(e.style.width=G+"px",e.style.height=pt+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,G,pt))},this.getDrawingBufferSize=function(G){return G.set(Z*k,$*k).floor()},this.setDrawingBufferSize=function(G,pt,N){Z=G,$=pt,k=N,e.width=Math.floor(G*N),e.height=Math.floor(pt*N),this.setViewport(0,0,G,pt)},this.setEffects=function(G){if(d!==Un){if(G){for(let pt=0;pt<G.length;pt++)if(G[pt].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(G||[])}else console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(G){return G.copy(W)},this.getViewport=function(G){return G.copy(it)},this.setViewport=function(G,pt,N,at){G.isVector4?it.set(G.x,G.y,G.z,G.w):it.set(G,pt,N,at),tt.viewport(W.copy(it).multiplyScalar(k).round())},this.getScissor=function(G){return G.copy(ot)},this.setScissor=function(G,pt,N,at){G.isVector4?ot.set(G.x,G.y,G.z,G.w):ot.set(G,pt,N,at),tt.scissor(T.copy(ot).multiplyScalar(k).round())},this.getScissorTest=function(){return E},this.setScissorTest=function(G){tt.setScissorTest(E=G)},this.setOpaqueSort=function(G){H=G},this.setTransparentSort=function(G){D=G},this.getClearColor=function(G){return G.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(G=!0,pt=!0,N=!0){let at=0;if(G){let ct=!1;if(O!==null){let yt=O.texture.format;ct=v.has(yt)}if(ct){let yt=O.texture.type,At=m.has(yt),ft=Bt.getClearColor(),Rt=Bt.getClearAlpha(),kt=ft.r,Vt=ft.g,Gt=ft.b;At?(g[0]=kt,g[1]=Vt,g[2]=Gt,g[3]=Rt,et.clearBufferuiv(et.COLOR,0,g)):(y[0]=kt,y[1]=Vt,y[2]=Gt,y[3]=Rt,et.clearBufferiv(et.COLOR,0,y))}else at|=et.COLOR_BUFFER_BIT}pt&&(at|=et.DEPTH_BUFFER_BIT),N&&(at|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&et.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Oi,!1),e.removeEventListener("webglcontextrestored",On,!1),e.removeEventListener("webglcontextcreationerror",En,!1),Bt.dispose(),wt.dispose(),Ht.dispose(),st.dispose(),St.dispose(),vt.dispose(),Lt.dispose(),xe.dispose(),ht.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Ir),Re.removeEventListener("sessionend",qn),Ke.stop()},this.renderBufferDirect=function(G,pt,N,at,ct,yt){pt===null&&(pt=q);let At=ct.isMesh&&ct.matrixWorld.determinant()<0,ft=(function(_e,Oe,an,$t,ee){Oe.isScene!==!0&&(Oe=q),gt.resetTextureUnits();let Yn=Oe.fog,xl=$t.isMeshStandardMaterial||$t.isMeshLambertMaterial||$t.isMeshPhongMaterial?Oe.environment:null,Ca=O===null?A.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:mr,Ns=$t.isMeshStandardMaterial||$t.isMeshLambertMaterial&&!$t.envMap||$t.isMeshPhongMaterial&&!$t.envMap,si=St.get($t.envMap||xl,Ns),Ur=$t.vertexColors===!0&&!!an.attributes.color&&an.attributes.color.itemSize===4,bi=!!an.attributes.tangent&&(!!$t.normalMap||$t.anisotropy>0),Ml=!!an.morphAttributes.position,Fr=!!an.morphAttributes.normal,Pp=!!an.morphAttributes.color,qh=ei;$t.toneMapped&&(O!==null&&O.isXRRenderTarget!==!0||(qh=A.toneMapping));let Yh=an.morphAttributes.position||an.morphAttributes.normal||an.morphAttributes.color,Ip=Yh!==void 0?Yh.length:0,ge=st.get($t),lr=x.state.lights;if(F===!0&&(B===!0||_e!==K)){let zn=_e===K&&$t.id===V;_t.setState($t,_e,zn)}let Zn=!1;$t.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==lr.state.version||ge.outputColorSpace!==Ca||ee.isBatchedMesh&&ge.batching===!1?Zn=!0:ee.isBatchedMesh||ge.batching!==!0?ee.isBatchedMesh&&ge.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&ge.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&ge.instancing===!1?Zn=!0:ee.isInstancedMesh||ge.instancing!==!0?ee.isSkinnedMesh&&ge.skinning===!1?Zn=!0:ee.isSkinnedMesh||ge.skinning!==!0?ee.isInstancedMesh&&ge.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&ge.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&ge.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&ge.instancingMorph===!1&&ee.morphTexture!==null||ge.envMap!==si||$t.fog===!0&&ge.fog!==Yn?Zn=!0:ge.numClippingPlanes===void 0||ge.numClippingPlanes===_t.numPlanes&&ge.numIntersection===_t.numIntersection?(ge.vertexAlphas!==Ur||ge.vertexTangents!==bi||ge.morphTargets!==Ml||ge.morphNormals!==Fr||ge.morphColors!==Pp||ge.toneMapping!==qh||ge.morphTargetsCount!==Ip)&&(Zn=!0):Zn=!0:Zn=!0:Zn=!0:Zn=!0:(Zn=!0,ge.__version=$t.version);let cr=ge.currentProgram;Zn===!0&&(cr=Dr($t,Oe,ee));let Zh=!1,Us=!1,bl=!1,Be=cr.getUniforms(),Bi=ge.uniforms;if(tt.useProgram(cr.program)&&(Zh=!0,Us=!0,bl=!0),$t.id!==V&&(V=$t.id,Us=!0),Zh||K!==_e){tt.buffers.depth.getReversed()&&_e.reversedDepth!==!0&&(_e._reversedDepth=!0,_e.updateProjectionMatrix()),Be.setValue(et,"projectionMatrix",_e.projectionMatrix),Be.setValue(et,"viewMatrix",_e.matrixWorldInverse);let zn=Be.map.cameraPosition;zn!==void 0&&zn.setValue(et,P.setFromMatrixPosition(_e.matrixWorld)),dt.logarithmicDepthBuffer&&Be.setValue(et,"logDepthBufFC",2/(Math.log(_e.far+1)/Math.LN2)),($t.isMeshPhongMaterial||$t.isMeshToonMaterial||$t.isMeshLambertMaterial||$t.isMeshBasicMaterial||$t.isMeshStandardMaterial||$t.isShaderMaterial)&&Be.setValue(et,"isOrthographic",_e.isOrthographicCamera===!0),K!==_e&&(K=_e,Us=!0,bl=!0)}if(ge.needsLights&&(lr.state.directionalShadowMap.length>0&&Be.setValue(et,"directionalShadowMap",lr.state.directionalShadowMap,gt),lr.state.spotShadowMap.length>0&&Be.setValue(et,"spotShadowMap",lr.state.spotShadowMap,gt),lr.state.pointShadowMap.length>0&&Be.setValue(et,"pointShadowMap",lr.state.pointShadowMap,gt)),ee.isSkinnedMesh){Be.setOptional(et,ee,"bindMatrix"),Be.setOptional(et,ee,"bindMatrixInverse");let zn=ee.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Be.setValue(et,"boneTexture",zn.boneTexture,gt))}ee.isBatchedMesh&&(Be.setOptional(et,ee,"batchingTexture"),Be.setValue(et,"batchingTexture",ee._matricesTexture,gt),Be.setOptional(et,ee,"batchingIdTexture"),Be.setValue(et,"batchingIdTexture",ee._indirectTexture,gt),Be.setOptional(et,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Be.setValue(et,"batchingColorTexture",ee._colorsTexture,gt));let Sl=an.morphAttributes;Sl.position===void 0&&Sl.normal===void 0&&Sl.color===void 0||re.update(ee,an,cr),(Us||ge.receiveShadow!==ee.receiveShadow)&&(ge.receiveShadow=ee.receiveShadow,Be.setValue(et,"receiveShadow",ee.receiveShadow)),($t.isMeshStandardMaterial||$t.isMeshLambertMaterial||$t.isMeshPhongMaterial)&&$t.envMap===null&&Oe.environment!==null&&(Bi.envMapIntensity.value=Oe.environmentIntensity),Bi.dfgLUT!==void 0&&(Bi.dfgLUT.value=(_i===null&&(_i=new Qs($f,16,16,vs,gi),_i.name="DFG_LUT",_i.minFilter=rn,_i.magFilter=rn,_i.wrapS=ui,_i.wrapT=ui,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i)),Us&&(Be.setValue(et,"toneMappingExposure",A.toneMappingExposure),ge.needsLights&&(Jn=bl,(ai=Bi).ambientLightColor.needsUpdate=Jn,ai.lightProbe.needsUpdate=Jn,ai.directionalLights.needsUpdate=Jn,ai.directionalLightShadows.needsUpdate=Jn,ai.pointLights.needsUpdate=Jn,ai.pointLightShadows.needsUpdate=Jn,ai.spotLights.needsUpdate=Jn,ai.spotLightShadows.needsUpdate=Jn,ai.rectAreaLights.needsUpdate=Jn,ai.hemisphereLights.needsUpdate=Jn),Yn&&$t.fog===!0&&Et.refreshFogUniforms(Bi,Yn),Et.refreshMaterialUniforms(Bi,$t,k,$,x.state.transmissionRenderTarget[_e.id]),xs.upload(et,Ds(ge),Bi,gt));var ai,Jn;if($t.isShaderMaterial&&$t.uniformsNeedUpdate===!0&&(xs.upload(et,Ds(ge),Bi,gt),$t.uniformsNeedUpdate=!1),$t.isSpriteMaterial&&Be.setValue(et,"center",ee.center),Be.setValue(et,"modelViewMatrix",ee.modelViewMatrix),Be.setValue(et,"normalMatrix",ee.normalMatrix),Be.setValue(et,"modelMatrix",ee.matrixWorld),$t.isShaderMaterial||$t.isRawShaderMaterial){let zn=$t.uniformsGroups;for(let Tl=0,Lp=zn.length;Tl<Lp;Tl++){let Jh=zn[Tl];xe.update(Jh,cr),xe.bind(Jh,cr)}}return cr})(G,pt,N,at,ct);tt.setMaterial(at,At);let Rt=N.index,kt=1;if(at.wireframe===!0){if(Rt=ut.getWireframeAttribute(N),Rt===void 0)return;kt=2}let Vt=N.drawRange,Gt=N.attributes.position,Nt=Vt.start*kt,Qt=(Vt.start+Vt.count)*kt;yt!==null&&(Nt=Math.max(Nt,yt.start*kt),Qt=Math.min(Qt,(yt.start+yt.count)*kt)),Rt!==null?(Nt=Math.max(Nt,0),Qt=Math.min(Qt,Rt.count)):Gt!=null&&(Nt=Math.max(Nt,0),Qt=Math.min(Qt,Gt.count));let Te=Qt-Nt;if(Te<0||Te===1/0)return;let Xe;Lt.setup(ct,at,ft,N,Rt);let Fe=me;if(Rt!==null&&(Xe=bt.get(Rt),Fe=le,Fe.setIndex(Xe)),ct.isMesh)at.wireframe===!0?(tt.setLineWidth(at.wireframeLinewidth*J()),Fe.setMode(et.LINES)):Fe.setMode(et.TRIANGLES);else if(ct.isLine){let _e=at.linewidth;_e===void 0&&(_e=1),tt.setLineWidth(_e*J()),ct.isLineSegments?Fe.setMode(et.LINES):ct.isLineLoop?Fe.setMode(et.LINE_LOOP):Fe.setMode(et.LINE_STRIP)}else ct.isPoints?Fe.setMode(et.POINTS):ct.isSprite&&Fe.setMode(et.TRIANGLES);if(ct.isBatchedMesh)if(ct._multiDrawInstances!==null)Zs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Fe.renderMultiDrawInstances(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount,ct._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Fe.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let _e=ct._multiDrawStarts,Oe=ct._multiDrawCounts,an=ct._multiDrawCount,$t=Rt?bt.get(Rt).bytesPerElement:1,ee=st.get(at).currentProgram.getUniforms();for(let Yn=0;Yn<an;Yn++)ee.setValue(et,"_gl_DrawID",Yn),Fe.render(_e[Yn]/$t,Oe[Yn])}else if(ct.isInstancedMesh)Fe.renderInstances(Nt,Te,ct.count);else if(N.isInstancedBufferGeometry){let _e=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Oe=Math.min(N.instanceCount,_e);Fe.renderInstances(Nt,Te,Oe)}else Fe.render(Nt,Te)},this.compile=function(G,pt,N=null){N===null&&(N=G),x=Ht.get(N),x.init(pt),I.push(x),N.traverseVisible(function(ct){ct.isLight&&ct.layers.test(pt.layers)&&(x.pushLight(ct),ct.castShadow&&x.pushShadow(ct))}),G!==N&&G.traverseVisible(function(ct){ct.isLight&&ct.layers.test(pt.layers)&&(x.pushLight(ct),ct.castShadow&&x.pushShadow(ct))}),x.setupLights();let at=new Set;return G.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let yt=ct.material;if(yt)if(Array.isArray(yt))for(let At=0;At<yt.length;At++){let ft=yt[At];or(ft,N,ct),at.add(ft)}else or(yt,N,ct),at.add(yt)}),x=I.pop(),at},this.compileAsync=function(G,pt,N=null){let at=this.compile(G,pt,N);return new Promise(ct=>{function yt(){at.forEach(function(At){st.get(At).currentProgram.isReady()&&at.delete(At)}),at.size!==0?setTimeout(yt,10):ct(G)}Q.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let wn=null;function Ir(){Ke.stop()}function qn(){Ke.start()}let Ke=new Gd;function Bn(G,pt,N,at){if(G.visible===!1)return;if(G.layers.test(pt.layers)){if(G.isGroup)N=G.renderOrder;else if(G.isLOD)G.autoUpdate===!0&&G.update(pt);else if(G.isLight)x.pushLight(G),G.castShadow&&x.pushShadow(G);else if(G.isSprite){if(!G.frustumCulled||w.intersectsSprite(G)){at&&j.setFromMatrixPosition(G.matrixWorld).applyMatrix4(b);let yt=vt.update(G),At=G.material;At.visible&&M.push(G,yt,At,N,j.z,null)}}else if((G.isMesh||G.isLine||G.isPoints)&&(!G.frustumCulled||w.intersectsObject(G))){let yt=vt.update(G),At=G.material;if(at&&(G.boundingSphere!==void 0?(G.boundingSphere===null&&G.computeBoundingSphere(),j.copy(G.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),j.copy(yt.boundingSphere.center)),j.applyMatrix4(G.matrixWorld).applyMatrix4(b)),Array.isArray(At)){let ft=yt.groups;for(let Rt=0,kt=ft.length;Rt<kt;Rt++){let Vt=ft[Rt],Gt=At[Vt.materialIndex];Gt&&Gt.visible&&M.push(G,yt,Gt,N,j.z,Vt)}}else At.visible&&M.push(G,yt,At,N,j.z,null)}}let ct=G.children;for(let yt=0,At=ct.length;yt<At;yt++)Bn(ct[yt],pt,N,at)}function Ra(G,pt,N,at){let{opaque:ct,transmissive:yt,transparent:At}=G;x.setupLightsView(N),F===!0&&_t.setGlobalState(A.clippingPlanes,N),at&&tt.viewport(W.copy(at)),ct.length>0&&Lr(ct,pt,N),yt.length>0&&Lr(yt,pt,N),At.length>0&&Lr(At,pt,N),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Is(G,pt,N,at){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[at.id]===void 0){let Gt=Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[at.id]=new Pn(1,1,{generateMipmaps:!0,type:Gt?gi:Un,minFilter:Mr,samples:Math.max(4,dt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let ct=x.state.transmissionRenderTarget[at.id],yt=at.viewport||W;ct.setSize(yt.z*A.transmissionResolutionScale,yt.w*A.transmissionResolutionScale);let At=A.getRenderTarget(),ft=A.getActiveCubeFace(),Rt=A.getActiveMipmapLevel();A.setRenderTarget(ct),A.getClearColor(lt),rt=A.getClearAlpha(),rt<1&&A.setClearColor(16777215,.5),A.clear(),Y&&Bt.render(N);let kt=A.toneMapping;A.toneMapping=ei;let Vt=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),x.setupLightsView(at),F===!0&&_t.setGlobalState(A.clippingPlanes,at),Lr(G,N,at),gt.updateMultisampleRenderTarget(ct),gt.updateRenderTargetMipmap(ct),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Nt=0,Qt=pt.length;Nt<Qt;Nt++){let Te=pt[Nt],{object:Xe,geometry:Fe,material:_e,group:Oe}=Te;if(_e.side===oe&&Xe.layers.test(at.layers)){let an=_e.side;_e.side=fn,_e.needsUpdate=!0,Ls(Xe,N,at,Fe,_e,Oe),_e.side=an,_e.needsUpdate=!0,Gt=!0}}Gt===!0&&(gt.updateMultisampleRenderTarget(ct),gt.updateRenderTargetMipmap(ct))}A.setRenderTarget(At,ft,Rt),A.setClearColor(lt,rt),Vt!==void 0&&(at.viewport=Vt),A.toneMapping=kt}function Lr(G,pt,N){let at=pt.isScene===!0?pt.overrideMaterial:null;for(let ct=0,yt=G.length;ct<yt;ct++){let At=G[ct],{object:ft,geometry:Rt,group:kt}=At,Vt=At.material;Vt.allowOverride===!0&&at!==null&&(Vt=at),ft.layers.test(N.layers)&&Ls(ft,pt,N,Rt,Vt,kt)}}function Ls(G,pt,N,at,ct,yt){G.onBeforeRender(A,pt,N,at,ct,yt),G.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,G.matrixWorld),G.normalMatrix.getNormalMatrix(G.modelViewMatrix),ct.onBeforeRender(A,pt,N,at,G,yt),ct.transparent===!0&&ct.side===oe&&ct.forceSinglePass===!1?(ct.side=fn,ct.needsUpdate=!0,A.renderBufferDirect(N,pt,at,ct,G,yt),ct.side=ps,ct.needsUpdate=!0,A.renderBufferDirect(N,pt,at,ct,G,yt),ct.side=oe):A.renderBufferDirect(N,pt,at,ct,G,yt),G.onAfterRender(A,pt,N,at,ct,yt)}function Dr(G,pt,N){pt.isScene!==!0&&(pt=q);let at=st.get(G),ct=x.state.lights,yt=x.state.shadowsArray,At=ct.state.version,ft=ht.getParameters(G,ct.state,yt,pt,N),Rt=ht.getProgramCacheKey(ft),kt=at.programs;at.environment=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?pt.environment:null,at.fog=pt.fog;let Vt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap;at.envMap=St.get(G.envMap||at.environment,Vt),at.envMapRotation=at.environment!==null&&G.envMap===null?pt.environmentRotation:G.envMapRotation,kt===void 0&&(G.addEventListener("dispose",Mi),kt=new Map,at.programs=kt);let Gt=kt.get(Rt);if(Gt!==void 0){if(at.currentProgram===Gt&&at.lightsStateVersion===At)return Nr(G,ft),Gt}else ft.uniforms=ht.getUniforms(G),G.onBeforeCompile(ft,A),Gt=ht.acquireProgram(ft,Rt),kt.set(Rt,Gt),at.uniforms=ft.uniforms;let Nt=at.uniforms;return(G.isShaderMaterial||G.isRawShaderMaterial)&&G.clipping!==!0||(Nt.clippingPlanes=_t.uniform),Nr(G,ft),at.needsLights=(function(Qt){return Qt.isMeshLambertMaterial||Qt.isMeshToonMaterial||Qt.isMeshPhongMaterial||Qt.isMeshStandardMaterial||Qt.isShadowMaterial||Qt.isShaderMaterial&&Qt.lights===!0})(G),at.lightsStateVersion=At,at.needsLights&&(Nt.ambientLightColor.value=ct.state.ambient,Nt.lightProbe.value=ct.state.probe,Nt.directionalLights.value=ct.state.directional,Nt.directionalLightShadows.value=ct.state.directionalShadow,Nt.spotLights.value=ct.state.spot,Nt.spotLightShadows.value=ct.state.spotShadow,Nt.rectAreaLights.value=ct.state.rectArea,Nt.ltc_1.value=ct.state.rectAreaLTC1,Nt.ltc_2.value=ct.state.rectAreaLTC2,Nt.pointLights.value=ct.state.point,Nt.pointLightShadows.value=ct.state.pointShadow,Nt.hemisphereLights.value=ct.state.hemi,Nt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Nt.spotLightMatrix.value=ct.state.spotLightMatrix,Nt.spotLightMap.value=ct.state.spotLightMap,Nt.pointShadowMatrix.value=ct.state.pointShadowMatrix),at.currentProgram=Gt,at.uniformsList=null,Gt}function Ds(G){if(G.uniformsList===null){let pt=G.currentProgram.getUniforms();G.uniformsList=xs.seqWithValue(pt.seq,G.uniforms)}return G.uniformsList}function Nr(G,pt){let N=st.get(G);N.outputColorSpace=pt.outputColorSpace,N.batching=pt.batching,N.batchingColor=pt.batchingColor,N.instancing=pt.instancing,N.instancingColor=pt.instancingColor,N.instancingMorph=pt.instancingMorph,N.skinning=pt.skinning,N.morphTargets=pt.morphTargets,N.morphNormals=pt.morphNormals,N.morphColors=pt.morphColors,N.morphTargetsCount=pt.morphTargetsCount,N.numClippingPlanes=pt.numClippingPlanes,N.numIntersection=pt.numClipIntersection,N.vertexAlphas=pt.vertexAlphas,N.vertexTangents=pt.vertexTangents,N.toneMapping=pt.toneMapping}Ke.setAnimationLoop(function(G){wn&&wn(G)}),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(G){wn=G,Re.setAnimationLoop(G),G===null?Ke.stop():Ke.start()},Re.addEventListener("sessionstart",Ir),Re.addEventListener("sessionend",qn),this.render=function(G,pt){if(pt!==void 0&&pt.isCamera!==!0)return void qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(z===!0)return;let N=Re.enabled===!0&&Re.isPresenting===!0,at=L!==null&&(O===null||N)&&L.begin(A,O);if(G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),pt.parent===null&&pt.matrixWorldAutoUpdate===!0&&pt.updateMatrixWorld(),Re.enabled!==!0||Re.isPresenting!==!0||L!==null&&L.isCompositing()!==!1||(Re.cameraAutoUpdate===!0&&Re.updateCamera(pt),pt=Re.getCamera()),G.isScene===!0&&G.onBeforeRender(A,G,pt,O),x=Ht.get(G,I.length),x.init(pt),I.push(x),b.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),w.setFromProjectionMatrix(b,Pi,pt.reversedDepth),B=this.localClippingEnabled,F=_t.init(this.clippingPlanes,B),M=wt.get(G,S.length),M.init(),S.push(M),Re.enabled===!0&&Re.isPresenting===!0){let yt=A.xr.getDepthSensingMesh();yt!==null&&Bn(yt,pt,-1/0,A.sortObjects)}Bn(G,pt,0,A.sortObjects),M.finish(),A.sortObjects===!0&&M.sort(H,D),Y=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,Y&&Bt.addToRenderList(M,G),this.info.render.frame++,F===!0&&_t.beginShadows();let ct=x.state.shadowsArray;if(zt.render(ct,G,pt),F===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset(),(at&&L.hasRenderPass())===!1){let yt=M.opaque,At=M.transmissive;if(x.setupLights(),pt.isArrayCamera){let ft=pt.cameras;if(At.length>0)for(let Rt=0,kt=ft.length;Rt<kt;Rt++)Is(yt,At,G,ft[Rt]);Y&&Bt.render(G);for(let Rt=0,kt=ft.length;Rt<kt;Rt++){let Vt=ft[Rt];Ra(M,G,Vt,Vt.viewport)}}else At.length>0&&Is(yt,At,G,pt),Y&&Bt.render(G),Ra(M,G,pt)}O!==null&&R===0&&(gt.updateMultisampleRenderTarget(O),gt.updateRenderTargetMipmap(O)),at&&L.end(A),G.isScene===!0&&G.onAfterRender(A,G,pt),Lt.resetDefaultState(),V=-1,K=null,I.pop(),I.length>0?(x=I[I.length-1],F===!0&&_t.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,S.pop(),M=S.length>0?S[S.length-1]:null},this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(G,pt,N){let at=st.get(G);at.__autoAllocateDepthBuffer=G.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),st.get(G.texture).__webglTexture=pt,st.get(G.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:N,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(G,pt){let N=st.get(G);N.__webglFramebuffer=pt,N.__useDefaultFramebuffer=pt===void 0};let _l=et.createFramebuffer();this.setRenderTarget=function(G,pt=0,N=0){O=G,C=pt,R=N;let at=null,ct=!1,yt=!1;if(G){let At=st.get(G);if(At.__useDefaultFramebuffer!==void 0)return tt.bindFramebuffer(et.FRAMEBUFFER,At.__webglFramebuffer),W.copy(G.viewport),T.copy(G.scissor),X=G.scissorTest,tt.viewport(W),tt.scissor(T),tt.setScissorTest(X),void(V=-1);if(At.__webglFramebuffer===void 0)gt.setupRenderTarget(G);else if(At.__hasExternalTextures)gt.rebindTextures(G,st.get(G.texture).__webglTexture,st.get(G.depthTexture).__webglTexture);else if(G.depthBuffer){let kt=G.depthTexture;if(At.__boundDepthTexture!==kt){if(kt!==null&&st.has(kt)&&(G.width!==kt.image.width||G.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(G)}}let ft=G.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(yt=!0);let Rt=st.get(G).__webglFramebuffer;G.isWebGLCubeRenderTarget?(at=Array.isArray(Rt[pt])?Rt[pt][N]:Rt[pt],ct=!0):at=G.samples>0&&gt.useMultisampledRTT(G)===!1?st.get(G).__webglMultisampledFramebuffer:Array.isArray(Rt)?Rt[N]:Rt,W.copy(G.viewport),T.copy(G.scissor),X=G.scissorTest}else W.copy(it).multiplyScalar(k).floor(),T.copy(ot).multiplyScalar(k).floor(),X=E;if(N!==0&&(at=_l),tt.bindFramebuffer(et.FRAMEBUFFER,at)&&tt.drawBuffers(G,at),tt.viewport(W),tt.scissor(T),tt.setScissorTest(X),ct){let At=st.get(G.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+pt,At.__webglTexture,N)}else if(yt){let At=pt;for(let ft=0;ft<G.textures.length;ft++){let Rt=st.get(G.textures[ft]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+ft,Rt.__webglTexture,N,At)}}else if(G!==null&&N!==0){let At=st.get(G.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,At.__webglTexture,N)}V=-1},this.readRenderTargetPixels=function(G,pt,N,at,ct,yt,At,ft=0){if(!G||!G.isWebGLRenderTarget)return void qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=st.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&At!==void 0&&(Rt=Rt[At]),Rt){tt.bindFramebuffer(et.FRAMEBUFFER,Rt);try{let kt=G.textures[ft],Vt=kt.format,Gt=kt.type;if(G.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+ft),!dt.textureFormatReadable(Vt))return void qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(Gt))return void qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");pt>=0&&pt<=G.width-at&&N>=0&&N<=G.height-ct&&et.readPixels(pt,N,at,ct,Kt.convert(Vt),Kt.convert(Gt),yt)}finally{let kt=O!==null?st.get(O).__webglFramebuffer:null;tt.bindFramebuffer(et.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(G,pt,N,at,ct,yt,At,ft=0){if(!G||!G.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=st.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&At!==void 0&&(Rt=Rt[At]),Rt){if(pt>=0&&pt<=G.width-at&&N>=0&&N<=G.height-ct){tt.bindFramebuffer(et.FRAMEBUFFER,Rt);let kt=G.textures[ft],Vt=kt.format,Gt=kt.type;if(G.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+ft),!dt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,Nt),et.bufferData(et.PIXEL_PACK_BUFFER,yt.byteLength,et.STREAM_READ),et.readPixels(pt,N,at,ct,Kt.convert(Vt),Kt.convert(Gt),0);let Qt=O!==null?st.get(O).__webglFramebuffer:null;tt.bindFramebuffer(et.FRAMEBUFFER,Qt);let Te=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await ud(et,Te,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,Nt),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,yt),et.deleteBuffer(Nt),et.deleteSync(Te),yt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(G,pt=null,N=0){let at=Math.pow(2,-N),ct=Math.floor(G.image.width*at),yt=Math.floor(G.image.height*at),At=pt!==null?pt.x:0,ft=pt!==null?pt.y:0;gt.setTexture2D(G,0),et.copyTexSubImage2D(et.TEXTURE_2D,N,0,0,At,ft,ct,yt),tt.unbindTexture()};let vl=et.createFramebuffer(),yl=et.createFramebuffer();this.copyTextureToTexture=function(G,pt,N=null,at=null,ct=0,yt=0){let At,ft,Rt,kt,Vt,Gt,Nt,Qt,Te,Xe=G.isCompressedTexture?G.mipmaps[yt]:G.image;if(N!==null)At=N.max.x-N.min.x,ft=N.max.y-N.min.y,Rt=N.isBox3?N.max.z-N.min.z:1,kt=N.min.x,Vt=N.min.y,Gt=N.isBox3?N.min.z:0;else{let si=Math.pow(2,-ct);At=Math.floor(Xe.width*si),ft=Math.floor(Xe.height*si),Rt=G.isDataArrayTexture?Xe.depth:G.isData3DTexture?Math.floor(Xe.depth*si):1,kt=0,Vt=0,Gt=0}at!==null?(Nt=at.x,Qt=at.y,Te=at.z):(Nt=0,Qt=0,Te=0);let Fe=Kt.convert(pt.format),_e=Kt.convert(pt.type),Oe;pt.isData3DTexture?(gt.setTexture3D(pt,0),Oe=et.TEXTURE_3D):pt.isDataArrayTexture||pt.isCompressedArrayTexture?(gt.setTexture2DArray(pt,0),Oe=et.TEXTURE_2D_ARRAY):(gt.setTexture2D(pt,0),Oe=et.TEXTURE_2D),et.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,pt.flipY),et.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pt.premultiplyAlpha),et.pixelStorei(et.UNPACK_ALIGNMENT,pt.unpackAlignment);let an=et.getParameter(et.UNPACK_ROW_LENGTH),$t=et.getParameter(et.UNPACK_IMAGE_HEIGHT),ee=et.getParameter(et.UNPACK_SKIP_PIXELS),Yn=et.getParameter(et.UNPACK_SKIP_ROWS),xl=et.getParameter(et.UNPACK_SKIP_IMAGES);et.pixelStorei(et.UNPACK_ROW_LENGTH,Xe.width),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Xe.height),et.pixelStorei(et.UNPACK_SKIP_PIXELS,kt),et.pixelStorei(et.UNPACK_SKIP_ROWS,Vt),et.pixelStorei(et.UNPACK_SKIP_IMAGES,Gt);let Ca=G.isDataArrayTexture||G.isData3DTexture,Ns=pt.isDataArrayTexture||pt.isData3DTexture;if(G.isDepthTexture){let si=st.get(G),Ur=st.get(pt),bi=st.get(si.__renderTarget),Ml=st.get(Ur.__renderTarget);tt.bindFramebuffer(et.READ_FRAMEBUFFER,bi.__webglFramebuffer),tt.bindFramebuffer(et.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let Fr=0;Fr<Rt;Fr++)Ca&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,st.get(G).__webglTexture,ct,Gt+Fr),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,st.get(pt).__webglTexture,yt,Te+Fr)),et.blitFramebuffer(kt,Vt,At,ft,Nt,Qt,At,ft,et.DEPTH_BUFFER_BIT,et.NEAREST);tt.bindFramebuffer(et.READ_FRAMEBUFFER,null),tt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(ct!==0||G.isRenderTargetTexture||st.has(G)){let si=st.get(G),Ur=st.get(pt);tt.bindFramebuffer(et.READ_FRAMEBUFFER,vl),tt.bindFramebuffer(et.DRAW_FRAMEBUFFER,yl);for(let bi=0;bi<Rt;bi++)Ca?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,si.__webglTexture,ct,Gt+bi):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,si.__webglTexture,ct),Ns?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Ur.__webglTexture,yt,Te+bi):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Ur.__webglTexture,yt),ct!==0?et.blitFramebuffer(kt,Vt,At,ft,Nt,Qt,At,ft,et.COLOR_BUFFER_BIT,et.NEAREST):Ns?et.copyTexSubImage3D(Oe,yt,Nt,Qt,Te+bi,kt,Vt,At,ft):et.copyTexSubImage2D(Oe,yt,Nt,Qt,kt,Vt,At,ft);tt.bindFramebuffer(et.READ_FRAMEBUFFER,null),tt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else Ns?G.isDataTexture||G.isData3DTexture?et.texSubImage3D(Oe,yt,Nt,Qt,Te,At,ft,Rt,Fe,_e,Xe.data):pt.isCompressedArrayTexture?et.compressedTexSubImage3D(Oe,yt,Nt,Qt,Te,At,ft,Rt,Fe,Xe.data):et.texSubImage3D(Oe,yt,Nt,Qt,Te,At,ft,Rt,Fe,_e,Xe):G.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,yt,Nt,Qt,At,ft,Fe,_e,Xe.data):G.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,yt,Nt,Qt,Xe.width,Xe.height,Fe,Xe.data):et.texSubImage2D(et.TEXTURE_2D,yt,Nt,Qt,At,ft,Fe,_e,Xe);et.pixelStorei(et.UNPACK_ROW_LENGTH,an),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,$t),et.pixelStorei(et.UNPACK_SKIP_PIXELS,ee),et.pixelStorei(et.UNPACK_SKIP_ROWS,Yn),et.pixelStorei(et.UNPACK_SKIP_IMAGES,xl),yt===0&&pt.generateMipmaps&&et.generateMipmap(Oe),tt.unbindTexture()},this.initRenderTarget=function(G){st.get(G).__webglFramebuffer===void 0&&gt.setupRenderTarget(G)},this.initTexture=function(G){G.isCubeTexture?gt.setTextureCube(G,0):G.isData3DTexture?gt.setTexture3D(G,0):G.isDataArrayTexture||G.isCompressedArrayTexture?gt.setTexture2DArray(G,0):gt.setTexture2D(G,0),tt.unbindTexture()},this.resetState=function(){C=0,R=0,O=null,tt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var jd={type:"change"},Uh={type:"start"},Yd={type:"end"},cl=new pi,qd=new Gn,Qf=Math.cos(70*Tr.DEG2RAD),en=new U,Sn=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nh=1e-6,hl=class extends ga{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:er.ROTATE,MIDDLE:er.DOLLY,RIGHT:er.PAN},this.touches={ONE:nr.ROTATE,TWO:nr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new sn,this._lastTargetPosition=new U,this._quat=new sn().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new us,this._sphericalDelta=new us,this._scale=1,this._panOffset=new U,this._rotateStart=new xt,this._rotateEnd=new xt,this._rotateDelta=new xt,this._panStart=new xt,this._panEnd=new xt,this._panDelta=new xt,this._dollyStart=new xt,this._dollyEnd=new xt,this._dollyDelta=new xt,this._dollyDirection=new U,this._mouse=new xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=em.bind(this),this._onPointerDown=tm.bind(this),this._onPointerUp=nm.bind(this),this._onContextMenu=cm.bind(this),this._onMouseWheel=sm.bind(this),this._onKeyDown=am.bind(this),this._onTouchStart=om.bind(this),this._onTouchMove=lm.bind(this),this._onMouseDown=im.bind(this),this._onMouseMove=rm.bind(this),this._interceptControlDown=hm.bind(this),this._interceptControlUp=um.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jd),this.update(),this.state=Ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;en.copy(e).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Sn:n>Math.PI&&(n-=Sn),r<-Math.PI?r+=Sn:r>Math.PI&&(r-=Sn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),e.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=en.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(cl.origin.copy(this.object.position),cl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cl.direction))<Qf?this.object.lookAt(this.target):(qd.setFromNormalAndCoplanarPoint(this.object.up,this.target),cl.intersectPlane(qd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Nh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nh||this._lastTargetPosition.distanceToSquared(this.target)>Nh?(this.dispatchEvent(jd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){en.setFromMatrixColumn(e,0),en.multiplyScalar(-t),this._panOffset.add(en)}_panUp(t,e){this.screenSpacePanning===!0?en.setFromMatrixColumn(e,1):(en.setFromMatrixColumn(e,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(t),this._panOffset.add(en)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;en.copy(r).sub(this.target);let s=en.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new xt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function tm(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function em(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function nm(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yd),this.state=Ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function im(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case er.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ce.DOLLY;break;case er.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ce.ROTATE}break;case er.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Uh)}function rm(i){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function sm(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(i.preventDefault(),this.dispatchEvent(Uh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Yd))}function am(i){this.enabled!==!1&&this._handleKeyDown(i)}function om(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case nr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ce.TOUCH_ROTATE;break;case nr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case nr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ce.TOUCH_DOLLY_PAN;break;case nr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Uh)}function lm(i){switch(this._trackPointer(i),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ce.NONE}}function cm(i){this.enabled!==!1&&i.preventDefault()}function hm(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function um(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ul=class extends gr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ln;t.deleteAttribute("uv");let e=new cn({side:fn}),n=new cn,r=new fa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Wt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new qi(t,n,6),o=new qe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Wt(t,Ss(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Wt(t,Ss(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Wt(t,Ss(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Wt(t,Ss(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let p=new Wt(t,Ss(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let f=new Wt(t,Ss(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ss(i){return new ua({color:0,emissive:16777215,emissiveIntensity:i})}function Zd(i,t){let e=new ul,n=new Ms(t),r=n.fromScene(e,.04);i.environment=r.texture,i.environmentIntensity=.55,e.dispose(),n.dispose();let s=new pa(16775923,12298643,.48),a=new yr(16774891,1.42);a.position.set(-2.4,8,3.1),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.0014,a.shadow.bias=-18e-5,a.shadow.radius=3.5,a.shadow.blurSamples=8;let o=new yr(16771021,.38);o.position.set(2.8,2.4,2.6);let l=new yr(15003903,.34);return l.position.set(2.2,4.5,-3.6),i.add(s,a,a.target,o,l),{key:a,dispose(){i.environment=null,r.dispose(),a.dispose(),o.dispose(),l.dispose(),i.remove(s,a,a.target,o,l)}}}var dm={mompe:[-3,7],"walker-cart":[24,18],kimchi:[-58,21],tiller:[40,17],"village-speaker":[-10,8],jangdok:[18,18],darai:[17,32],"crt-tv":[15,13],"rice-cooker":[-8,16],"stand-fan":[40,16],"rice-dispenser":[24,16],"yeontan-stove":[22,18],handcart:[34,18],popper:[26,17],hojokban:[-30,37],"najeon-box":[-21,44],"yugi-setting":[-10,32],gomusin:[41,39],dosirak:[-18,47]};function Jd(i){let[t,e]=dm[i].map(Tr.degToRad);return new U(Math.sin(t)*Math.cos(e),Math.sin(e),Math.cos(t)*Math.cos(e))}function Kd(i){i.updateMatrixWorld(!0);let t=new Ye,e=new U,n=[];i.traverseVisible(m=>{if(!m.isMesh||m.material.transparent&&m.material.opacity<.4)return;let g=m.geometry.attributes.position,y=new Float32Array(g.count*3);for(let M=0;M<g.count;M++)e.fromBufferAttribute(g,M).applyMatrix4(m.matrixWorld),t.expandByPoint(e),e.toArray(y,M*3);n.push([y,m.geometry.index?.array])});let r=t.getSize(new U),s=t.getCenter(new U),a=Math.max(r.x,r.z,r.y*.48)*1.55,o=192,l=new Float32Array(o*o).fill(1/0);for(let[m,g]of n){let y=g?.length??m.length/3;for(let M=0;M<y;M+=3){let x=[0,1,2].map(W=>{let T=3*(g?g[M+W]:M+W);return[(m[T]-s.x)/a*o+o/2,(m[T+2]-s.z)/a*o+o/2,m[T+1]-t.min.y]}),[[S,I,L],[A,z,C],[R,O,V]]=x,K=(z-O)*(S-R)+(R-A)*(I-O);if(!(Math.abs(K)<1e-6))for(let W=Math.max(0,Math.floor(Math.min(I,z,O)));W<=Math.min(o-1,Math.ceil(Math.max(I,z,O)));W++)for(let T=Math.max(0,Math.floor(Math.min(S,A,R)));T<=Math.min(o-1,Math.ceil(Math.max(S,A,R)));T++){let X=((z-O)*(T+.5-R)+(R-A)*(W+.5-O))/K,lt=((O-I)*(T+.5-R)+(S-R)*(W+.5-O))/K;if(X<0||lt<0||X+lt>1)continue;let rt=W*o+T;l[rt]=Math.min(l[rt],L*X+C*lt+V*(1-X-lt))}}}let c=()=>{let m=document.createElement("canvas");return m.width=m.height=o,m},h=c(),u=c(),p=h.getContext("2d"),f=u.getContext("2d");for(let[m,g,y]of[[.035,.33,1.65],[.15,.24,4.2],[.4,.15,7.3],[1,.08,10.5]]){let M=p.createImageData(o,o);for(let x=0;x<l.length;x++){let S=Math.max(0,1-l[x]/(a*m));M.data[x*4+3]=255*g*S}p.putImageData(M,0,0),f.filter="blur("+y+"px)",f.drawImage(h,0,0)}let _=new In(u),d=new Li({map:_,transparent:!0,depthWrite:!1,toneMapped:!1}),v=new Wt(new We(a,a),d);return v.rotation.x=-Math.PI/2,v.position.set(s.x,t.min.y-4e-4,s.z),{mesh:v,dispose(){v.removeFromParent(),v.geometry.dispose(),d.dispose(),_.dispose()}}}var $d=new U;function pm(i){let t=1/0;return i.traverseVisible(e=>{if(!e.isMesh)return;let n=e.geometry.attributes.position;for(let r=0;r<n.count;r++)t=Math.min(t,$d.fromBufferAttribute(n,r).applyMatrix4(e.matrixWorld).y)}),t}function Qd(i,t,e,n=0){i.updateMatrixWorld(!0);let r=i.children[0];if(!r)return;let s=r.worldToLocal(new Ye().setFromObject(i).getCenter(new U));r.traverse(o=>{!o.isGroup||o===r||(o.parent===r?o.position.sub(s).multiplyScalar(t).add(s):o.position.multiplyScalar(e))}),r.updateMatrixWorld(!0);let a=r.getWorldScale($d).y||1;for(let o of r.children){if(!o.isGroup||!o.visible)continue;let l=pm(o);l<n&&(o.position.y+=(n-l)/a,o.updateMatrixWorld(!0))}}var Pt=Math.PI*2,Oh=i=>Math.max(0,Math.min(1,i)),Ft=i=>(i=Oh(i),i*i*(3-2*i));var mt=(i,t,e)=>Oh((i-t)/(e-t)),Ts=i=>i**3,Ue=i=>1-(1-i)**3,Rr=(i,t=1.70158)=>1+(t+1)*(i-1)**3+t*(i-1)**2,yn=(i,t=3,e=5)=>Math.exp(-e*i)*Math.cos(Pt*t*i),jt=i=>4*i*(1-i),Ie=(i,t)=>Math.sin(Pt*t*i),Fh=i=>new U(...i),Tt=(i,t={})=>new cn({color:i,roughness:.76,flatShading:!1,...t});function be(i,t,e=0,n=0,r=0){let s=new Ge;return s.name=t,s.position.set(e,n,r),i.add(s),s}function fe(i,t,e,n=0,r=0,s=0){let a=new Wt(t,typeof e=="object"?e:Tt(e));return a.position.set(n,r,s),a.castShadow=!0,a.receiveShadow=!0,a.name=i.name+"-surface-"+(i.children.length+1),i.add(a),a}var we=(i,t,e,n,r,s=0,a=0,o=0)=>fe(i,new Ln(t,e,n),r,s,a,o);function Dt(i,t,e,n,r,s,a=0,o=0,l=0,c=3){let h=Math.min(r,t*.35,e*.35,n*.35),u=Math.max(1e-4,t-2*h),p=Math.max(1e-4,e-2*h),f=Math.max(1e-4,n-2*h),_=new Ze,d=u/2,v=p/2;_.moveTo(-d,-v),_.lineTo(d,-v),_.lineTo(d,v),_.lineTo(-d,v),_.closePath();let m=new $e(_,{depth:f,bevelEnabled:!0,bevelThickness:h,bevelSize:h,bevelSegments:c,curveSegments:c});m.translate(0,0,-f/2),m.computeVertexNormals();let g=m.attributes.position,y=m.attributes.normal,M=m.attributes.uv;for(let x=0;x<g.count;x++){let S=g.getX(x),I=g.getY(x),L=g.getZ(x),A=Math.abs(y.getX(x)),z=Math.abs(y.getY(x)),C=Math.abs(y.getZ(x));A>=z&&A>=C?M.setXY(x,L/n+.5,I/e+.5):z>=A&&z>=C?M.setXY(x,S/t+.5,L/n+.5):M.setXY(x,S/t+.5,I/e+.5)}return M.needsUpdate=!0,fe(i,m,s,a,o,l)}var Mt=(i,t,e,n,r,s=0,a=0,o=0,l=24)=>fe(i,new bn(t,e,n,l),r,s,a,o);function Xt(i,t,e,n,r,s=0,a=0,o=0,l=24,c=14){let h=fe(i,new ti(1,l,c),r,s,a,o);return h.scale.set(t/2,e/2,n/2),h}function It(i,t,e,n,r,s=12,a=n){let o=Fh(t),l=Fh(e),c=l.clone().sub(o),h=o.clone().lerp(l,.5),u=Mt(i,a,n,c.length(),r,h.x,h.y,h.z,s);return u.quaternion.setFromUnitVectors(new U(0,1,0),c.normalize()),u}function de(i,t,e,n,r=24,s=10){return fe(i,new Vn(new $i(t.map(Fh)),r,e,s,!1),n)}var he=(i,t,e,n=36,r=0,s=0,a=0)=>fe(i,new os(t.map(o=>new xt(...o)),n),e,r,s,a),pe=(i,t,e,n,r=0,s=0,a=0,o=36,l=12)=>fe(i,new fi(t,e,l,o),n,r,s,a);function ue(i,t=512){let e=document.createElement("canvas");e.width=e.height=t,i(e.getContext("2d"),t);let n=new In(e);return n.colorSpace=ze,n.anisotropy=8,n}function ep(){return ue((i,t)=>{i.fillStyle="#d8285e",i.fillRect(0,0,t,t);for(let n=0;n<160;n++){let r=n*193%499/499*t,s=n*317%503/503*t,a=16+n%5*9;i.fillStyle=n%2?"rgba(244,70,120,.08)":"rgba(140,16,56,.07)",i.beginPath(),i.arc(r,s,a,0,Pt),i.fill()}let e=t/256;for(let[n,r,s,a]of[[46,58,38,.3],[170,146,41,1.2],[218,30,28,.7],[50,206,33,1.5]]){i.save(),i.translate(n*e,r*e),i.rotate(a);let o=s*e;for(let[l,c,h]of[[o*.94,o*.75,-.7],[-o*.9,-o*.73,-.6]])i.fillStyle="#3f9a48",i.beginPath(),i.ellipse(l,c,o*.32,o*.72,h,0,Pt),i.fill();for(let l=0;l<5;l++)i.rotate(Pt/5),i.fillStyle="#fffaf0",i.beginPath(),i.ellipse(0,-o*.54,o*.4,o*.58,0,0,Pt),i.fill();i.fillStyle="#ffbf1a",i.beginPath(),i.arc(0,0,o*.26,0,Pt),i.fill(),i.restore()}},512)}function Es(i,t,e,n=24,r=s=>s/(t.length-1)){let s=[],a=[],o=[];t.forEach(([c,h,u,p=0,f=0],_)=>{for(let d=0;d<=n;d++){let v=d/n*Pt;if(s.push(p+h*Math.sin(v),c,f+u*Math.cos(v)),a.push(d/n,r(_)),_&&d){let m=_*(n+1)+d;o.push(m-n-2,m-n-1,m,m-n-2,m,m-1)}}});let l=new ie;return l.setIndex(o),l.setAttribute("position",new Ut(s,3)),l.setAttribute("uv",new Ut(a,2)),l.computeVertexNormals(),fe(i,l,e)}function ve(i,t=.07){i.material=i.material.clone();let e=i.geometry,n=e.attributes.position,r=[];for(let s=0;s<n.count;s++){let a=n.getX(s),o=n.getY(s),l=n.getZ(s),c=.5+.35*Math.sin(a*113+o*71+l*53)+.15*Math.cos(a*23-o*47+l*89),h=1-t*c;r.push(h,h,h)}e.setAttribute("color",new Ut(r,3)),i.material.vertexColors=!0}var tp=new WeakMap;function ye(i,t={}){let e=new Ge;e.name=i;let n=be(e,"motion"),r={};function s(o,l=n,c=0,h=0,u=0){return r[o]=be(l,o,c,h,u)}function a(o,l,c){let h=[],u=new Set,p=new Set,f=new Set,_=0;e.traverse(C=>{if(C!==e&&C.isGroup&&h.push([C,C.position.clone(),C.quaternion.clone(),C.scale.clone()]),!!C.isMesh){u.add(C.geometry),_+=(C.geometry.index?.count??C.geometry.attributes.position.count)/3;for(let R of[].concat(C.material)){p.add(R);for(let O of Object.values(R))O?.isTexture&&f.add(O)}}});let d=0,v=null,m=null,g=!1,y=0,M=.15,x=C=>1-Oh(Math.min(C,o-C)/M);function S(C){let R=Math.min(C,M),O=Math.max(0,C-o+M);return R-R*R/(2*M)+O*O/(2*M)}function I(C,R,O){for(let[V,K,W,T]of h)V.position.copy(K),V.quaternion.copy(W),V.scale.copy(T);l(C,R,O,O?x(R*o):1),n.position.y+=y}let L={root:e,parts:r,triangles:_,idleEnabled:t.idle!==!1,update(C){g||!Number.isFinite(C)||C<0||(L.idleEnabled&&(d+=v===null?C:S(Math.min(o,v+C))-S(v)+Math.max(0,v+C-o)),v!==null&&(v+=C,v>=o&&(v=null,m?.(),m=null)),I(L.idleEnabled?d:0,v===null?0:v/o,v!==null))},playGag(){if(g)return Promise.resolve();c?.(L.idleEnabled?d:0),m?.(),v=0;let C=new Promise(R=>{m=R});return L.update(0),C},dispose(){tp.delete(L),g=!0,m?.(),m=null,e.removeFromParent();for(let C of[...u,...p,...f])C.dispose()}};e.userData.sculptRuntime={parts:Object.keys(r),front:"+Z",metersPerUnit:1},L.update(0),e.updateMatrixWorld(!0);let A=new U,z=1/0;return e.traverseVisible(C=>{if(!C.isMesh)return;let R=C.geometry.attributes.position;for(let O=0;O<R.count;O++)z=Math.min(z,A.fromBufferAttribute(R,O).applyMatrix4(C.matrixWorld).y)}),y=Number.isFinite(z)?-z:0,tp.set(L,C=>{let R=new Ye,O=1/0;try{for(let V=0;V<=C;V++)I(0,V/C,!0),e.updateWorldMatrix(!0,!0),R.makeEmpty(),e.traverseVisible(K=>{if(!K.isMesh)return;let W=K.geometry.attributes.position;for(let T=0;T<W.count;T++)R.expandByPoint(A.fromBufferAttribute(W,T).applyMatrix4(K.matrixWorld))}),O=Math.min(O,R.min.y),R.min.y<-.002&&console.warn(i,"below ground at",V/C,R.min.y)}finally{L.update(0),e.updateWorldMatrix(!0,!0)}return O}),console.info(i,_,"triangles"),L.update(0),L}return{root:e,stage:n,parts:r,part:s,finish:a}}function np(i={}){let{stage:t,part:e,finish:n}=ye("hojokban",i),r=e("table",t),s=ue((_,d)=>{_.fillStyle="#53281e",_.fillRect(0,0,d,d);for(let v=0;v<440;v++){let m=v*137%d,g=v*103%d,y=18+v*43%210;_.strokeStyle=v%3?"rgba(49,20,15,.24)":"rgba(194,110,71,.32)",_.lineWidth=.6+v%3*.38,_.beginPath(),_.moveTo(g,m),_.bezierCurveTo(g+y*.3,m+3,g+y*.7,m-4,g+y,m+1),_.stroke()}}),a=Tt("#ffffff",{map:s,roughness:.44,side:oe}),o=Tt("#693a26",{roughness:.49});i.proportions!=="metric"&&(r.scale.y=.86);let l=e("tray",r),c=he(l,[[0,.257],[.214,.249],[.226,.254],[.228,.274],[.225,.28],[.218,.28],[.214,.273],[0,.273]],a,12),{position:h,uv:u}=c.geometry.attributes;for(let _=0;_<h.count;_++)u.setXY(_,.5+h.getX(_)/.46,.5+h.getZ(_)/.46);he(l,[[.215,.248],[.222,.251],[.223,.254]],o,12);for(let _ of[-1,1]){It(r,[_*.149,.02,-.137],[_*.149,.02,.137],.0075,a,8);for(let d of[-1,1]){let v=e("leg"+_+d,r,_*.135,0,d*.126);Es(v,[[0,.018,.014],[.006,.023,.016],[.019,.023,.014],[.034,.016,.003],[.08,.014,-.006],[.117,.016,-.009],[.153,.022,-.001],[.189,.027,.014],[.219,.028,.017],[.239,.026,.014],[.258,.024,.004]].map(([g,y,M])=>[g,y,y*.88,_*M,d*M]),a,12)}}for(let _ of[-1,1])It(r,[-.149,.02,_*.137],[.149,.02,_*.137],.0075,a,8);let p=new Ze;p.moveTo(-.132,.256),p.lineTo(.132,.256),p.lineTo(.132,.165),p.bezierCurveTo(.109,.173,.102,.194,.077,.19),p.bezierCurveTo(.042,.177,.035,.201,0,.178),p.bezierCurveTo(-.035,.201,-.042,.177,-.077,.19),p.bezierCurveTo(-.102,.194,-.109,.173,-.132,.165),p.closePath();let f=new $e(p,{depth:.008,bevelEnabled:!1,curveSegments:4});for(let _=0;_<4;_++){let d=_*Math.PI/2,v=fe(r,f,a,.136*Math.sin(d),0,.136*Math.cos(d));v.rotation.y=d}return n(1.6,(_,d)=>{let v=.055*jt(mt(d,.09,.43))-.023*jt(mt(d,.43,.64))+.009*jt(mt(d,.64,.84));r.rotation.z=v,r.position.y=.167*Math.abs(Math.sin(v))})}function fm(){return ue((i,t)=>{i.fillStyle="#171413",i.fillRect(0,0,t,t),i.scale(t/300,t/180);for(let r=1;r<700;r++){let s=r*83%300,a=r*47%179;Math.min(s,300-s,a,180-a)>5&&r%11||(i.fillStyle=r%3?"rgba(146,105,72,.46)":"rgba(198,158,104,.41)",i.fillRect(s,a,1+r%4,.55+r%2))}i.strokeStyle="#a49871",i.lineWidth=1.6,i.lineCap="round";let e=[[8,171,66,140,106,92],[18,150,80,116,127,55],[59,125,100,110,175,108],[90,92,150,88,224,33],[126,78,170,58,174,31],[156,65,206,74,261,55]];for(let[r,s,a,o,l,c]of e)i.beginPath(),i.moveTo(r,s),i.quadraticCurveTo(a,o,l,c),i.stroke();let n=["#b5ddd3","#c6aad1","#ebc0ca","#a5c1cf","#d9d2b9"];for(let[r,s,a]of[[36,140,8],[58,123,5],[104,84,5],[153,71,6],[85,106,8],[119,68,10],[139,106,8],[168,37,8],[215,38,10],[196,68,6],[252,59,7]]){let o=a*1.52;for(let l=0;l<5;l++){let c=l*Pt/5+r,h=i.createLinearGradient(r-o,s-o,r+o,s+o);h.addColorStop(0,"#e7cabb"),h.addColorStop(.52,n[(l+r)%5]),h.addColorStop(1,"#8a788c"),i.fillStyle=h,i.beginPath(),i.ellipse(r+o*.52*Math.cos(c),s+o*.52*Math.sin(c),o*.54,o*.34,c,0,Pt),i.fill()}i.fillStyle="#dfce91",i.fillRect(r-1,s-1,2,2)}i.lineWidth=.8,i.strokeStyle="#a6bbb0",i.strokeRect(5,5,290,170)})}function ip(i={}){let{stage:t,part:e,finish:n}=ye("najeon-box",i),r=Tt("#201c19",{roughness:.26}),s=Tt("#773f46"),a=Tt("#9e8557",{metalness:.56}),o=e("case",t),l=e("lid",o,0,.089,-.091);i.proportions!=="metric"&&(o.scale.y=1.1);for(let p of[-.1,.1])for(let f of[-.072,.072])Dt(o,.044,.008,.038,.002,r,p,-.001,f);Dt(o,.248,.014,.188,.005,r,0,.009,0);for(let p of[-1,1])Dt(o,.249,.075,.008,.003,r,0,.051,p*.09),Dt(o,.008,.075,.172,.003,r,p*.12,.051,0),we(o,.003,.056,.164,s,p*.115,.046,0),we(o,.23,.056,.003,s,0,.046,p*.085);we(o,.231,.005,.169,s,0,.02,0),Dt(l,.254,.016,.192,.005,r,0,.008,.091);let c=fe(l,new We(.242,.18),Tt("white",{map:fm(),roughness:.29}),0,.0162,.091);c.rotation.x=-Math.PI/2,Dt(l,.23,.003,.168,.001,s,0,-.001,.091);for(let p of[-.075,.075])Dt(o,.032,.022,.004,.001,a,p,.083,-.095);let h=new Ze;h.moveTo(-.025,-.006),h.bezierCurveTo(-.034,.006,-.025,.016,-.014,.012),h.bezierCurveTo(-.007,.021,.007,.021,.014,.012),h.bezierCurveTo(.031,.016,.035,-.002,.024,-.006),h.bezierCurveTo(.017,-.019,.009,-.01,0,-.014),h.bezierCurveTo(-.012,-.01,-.018,-.019,-.025,-.006),fe(o,new $e(h,{depth:.002,curveSegments:4,bevelEnabled:!1}),a,0,.078,.094).scale.set(1.1,1.1,1);for(let p of[-.022,.022])Xt(o,.003,.003,.002,a,p,.08,.097,6,4);return Xt(l,.014,.018,.008,a,0,-.011,.189,12,6),de(l,[[-.013,.003,.19],[-.01,-.021,.194],[.006,-.025,.194],[.013,-.003,.19]],.0023,a,10,5),n(2,(p,f)=>{l.rotation.x=-1.2*Ft(mt(f,.1,.39))*(1-Ft(mt(f,.6,.9)))})}function rp(i={}){let{stage:t,part:e,finish:n}=ye("yugi-setting",i),r=e("setting",t);i.proportions!=="metric"&&(r.scale.y=1.11);let s=ue((d,v)=>{d.fillStyle="#d4d4d4",d.fillRect(0,0,v,v);for(let m=0;m<2600;m++){let g=m*71%v,y=(m*163+Math.floor(m/v)*77)%v;d.fillStyle=m%4?"#b8b8b8":"#ececec",d.fillRect(g,y,4+m%39,1)}});s.colorSpace=ii;let a=Tt("#ad874f",{metalness:.78,roughness:.55,roughnessMap:s}),o=Tt("#ac914f",{metalness:.68,roughness:.46}),l=e("riceBowl",r,-.065,0,0),c=e("soupBowl",r,.068,0,.013);function h(d,v,m){he(d,[[0,0],[.4,0],[.41,.08],[.63,.12],[.92,.29],[1.025,.54],[1.02,.84],[1,.97],[.98,1],[.95,.98],[.94,.86],[.85,.57],[.67,.36],[.4,.2],[0,.17]].map(([y,M])=>[v*y,m*M]),a,24),he(d,[[v*.39,.001],[v*.425,.002],[v*.41,m*.09]],o,24)}h(l,.065,.074),h(c,.061,.061);let u=e("cover",l,0,.073);he(u,[[0,.002],[.062,.002],[.068,.002],[.068,.006],[.064,.011],[.055,.023],[.038,.033],[.017,.039],[.01,.039],[.01,.045],[.019,.047],[.019,.052],[0,.053]],a,24);let p=e("spoon",r,0,0,.083),f=he(p,[[0,0],[.55,.14],[.86,.52],[1,.94],[.98,1],[.82,.65],[.48,.34],[0,.24]],o,20,-.093,.001,0),_=f.geometry.attributes.position;for(let d=0;d<_.count;d++){let v=_.getX(d);_.setZ(d,_.getZ(d)*(1-.23*v)-.16*v)}f.geometry.computeVertexNormals(),f.scale.set(.031,.009,.021),It(p,[-.068,.008,-.003],[.105,.004,.005],.0035,a,10,.0044);for(let d of[.11,.124])It(r,[-.118,.003,d],[.103,.003,d],.0022,a,8,.003);return n(1.9,(d,v)=>{let m=Ft(mt(v,.12,.39))*(1-Ft(mt(v,.56,.83)));u.position.y=.073+.057*m+.005*jt(mt(v,.83,.92)),u.rotation.z=.17*m})}function mm(i,t,e){let n=Tt("#302e2b",{roughness:.57,side:oe}),r=Tt("#49443e",{roughness:.81}),s=[[.001,.039,.116,0],[.006,.045,.125,0],[.013,.046,.127,0],[.027,.046,.125,0],[.036,.043,.115,-.004],[.04,.035,.08,-.028],[.041,.033,.077,-.029],[.034,.032,.076,-.029],[.012,.03,.072,-.028],[.013,0,0,-.036]],a=[],o=[],l=32;function c(g,y){let[M,x,S,I]=s[g],L=Math.cos(y),A=Math.sin(y),z=Math.max(0,L),C=Math.max(0,-L),R=.004*z**3;return[x*Math.sign(A)*Math.abs(A)**.8*(1+.13*L-.035*Math.cos(2*y))+t*.006*z**2,M+R+(g>=4&&g<=7?.009*C**2:0),(I+S*(L+.3*z*(1-z)))*(e?1:1.01)]}for(let g=0;g<s.length;g++)for(let y=0;y<=l;y++)if(a.push(...c(g,2*Math.PI*y/l)),g&&y){let M=g*(l+1)+y;o.push(M-l-2,M-l-1,M,M-l-2,M,M-1)}let h=new ie;h.setAttribute("position",new Ut(a,3)),h.setIndex(o),h.addGroup(0,2*l*6,0),h.addGroup(2*l*6,o.length-2*l*6,1),h.computeVertexNormals(),fe(i,h,[r,n]);let u=new ie,p=[0,.001,0],f=[];for(let g=0;g<=l;g++)p.push(...c(0,2*Math.PI*g/l)),g&&f.push(0,g+1,g);u.setAttribute("position",new Ut(p,3)),u.setIndex(f),u.computeVertexNormals(),fe(i,u,r);for(let g of[2,6]){let y=Array.from({length:41},(M,x)=>c(g,2*Math.PI*x/40));de(i,y,.0017,r,48,5)}let _=[],d=[],v=[[0,0],[0,.007],[.003,.008],[.004,.001]];for(let g=0;g<=12;g++){let y=g/12,M=Math.PI+(y-.5)*1.8,x=Math.sin(Math.PI*y),[S,I,L]=c(4,M);for(let[A,z]of v)_.push(S-A*Math.sin(M),I-.004+.021*x+z,L-A*Math.cos(M));if(g!==0)for(let A=0;A<4;A++){let z=4*g+A,C=4*g+(A+1)%4;d.push(z-4,z,C,C,C-4,z-4)}}let m=new ie;m.setAttribute("position",new Ut(_,3)),m.setIndex(d),m.computeVertexNormals(),fe(i,m,n);for(let g of[.64,.74,.84]){let y=Array.from({length:13},(M,x)=>{let S=(x-6)/6,I=S*Math.acos(g),L=c(3,0)[2]*(g-.085*S*S),A=c(4,I),[z,C]=L>A[2]?[c(3,I),A]:[A,c(5,I)],R=(z[2]-L)/(z[2]-C[2]);return[z[0]+(C[0]-z[0])*R,z[1]+(C[1]-z[1])*R+.001,L]});de(i,y,.0017,r,16,5)}}function sp(i={}){let{stage:t,part:e,finish:n}=ye("gomusin",i),r=[-1,1].map(s=>{let a=e(s<0?"left":"right",t,s*.049,0,s*.008);return a.rotation.y=s*.012,mm(a,s,i.proportions==="metric"),a});return n(1.7,(s,a)=>{r.forEach((o,l)=>{let c=.08+l*.23,h=jt(mt(a,c,c+.34));o.position.y=.04*h,o.rotation.x=-.2*h})})}function ap(i,t,e){let n=[],r=[],s=[];for(let[c,[h,u,p,f]]of t.entries())for(let _=0;_<4;_++){let d=[1,-1,-1,1][_],v=[1,1,-1,-1][_];for(let m=0;m<=6;m++){let g=(_+m/6)*Math.PI/2,y=d*(h/2-f)+f*Math.cos(g),M=v*(u/2-f)+f*Math.sin(g);if(n.push(y,p,M),s.push(.5+y/.2,.5+M/.14+p*.9),c){let x=_*7+m,S=c*28+x,I=c*28+(x+1)%28;r.push(S-28,S,I,I,I-28,S-28)}}}let l=new ie;l.setAttribute("position",new Ut(n,3)),l.setAttribute("uv",new Ut(s,2)),l.setIndex(r),l.computeVertexNormals(),fe(i,l,e)}function op(i={}){let{stage:t,part:e,finish:n}=ye("dosirak",i),r=e("tray",t),s=ue((v,m)=>{v.fillStyle="#ba944c",v.fillRect(0,0,m,m);for(let g=0;g<6200;g++){let y=(g*193+Math.floor(g/m)*31)%m,M=(g*139+Math.floor(g/m)*71)%m;v.fillStyle=g%5?"rgba(72,53,29,.20)":"rgba(231,208,165,.42)",v.fillRect(y,M,g%13===0?7:1.5,1)}}),a=Tt("#ffffff",{map:s,metalness:.67,roughness:.48,side:oe});i.proportions!=="metric"&&r.scale.set(1,1.34,1.12),ap(r,[[.002,.002,.002,6e-4],[.177,.109,.002,.02],[.184,.116,.007,.022],[.188,.12,.038,.023],[.19,.122,.04,.024],[.188,.121,.042,.023],[.184,.116,.039,.022],[.179,.111,.008,.02],[.002,.002,.006,6e-4]],a);let o=Tt("#eee5cc"),l=Tt("#f6edce");Xt(r,.115,.035,.099,o,-.031,.025,0,20,9);for(let v=0;v<90;v++){let m=v*2.39996,g=Math.sqrt((v+.5)/90),y=Xt(r,.0065,.003,.0038,o,-.031+.05*g*Math.cos(m),.026+.017*Math.sqrt(1-g*g*.84),.044*g*Math.sin(m),6,4);y.rotation.y=m}let c=Tt("#ffffff",{side:oe,roughness:.52,vertexColors:!0}),h=["#963515","#b3421e","#c05927","#a9431b"],u=new Zt("#dc9454");for(let v=0;v<10;v++){let m=new We(.041,.022,4,2);m.rotateX(-Math.PI/2);let g=m.attributes.position,y=[],M=new Zt(h[v%h.length]);for(let S=0;S<g.count;S++){let I=g.getX(S),L=g.getZ(S),A=M.clone().lerp(u,Math.abs(L)<.001?.64:.08*(S%3));y.push(A.r,A.g,A.b),g.setXYZ(S,I,.004*Math.sin(I*160+v)+.004*Math.cos(L*210+v),L*(1+.14*Math.cos(I*350+v)))}m.setAttribute("color",new Ut(y,3)),m.computeVertexNormals();let x=fe(r,m,c,.048+.012*Math.sin(v*3),.024+.002*(v%4),-.035+.008*v);x.rotation.y=v*.71}let p=e("egg",r,-.012,.043,.02),f=Xt(p,.09,.009,.065,l,0,0,0,20,8),_=f.geometry.attributes.position;for(let v=0;v<_.count;v++){let m=_.getX(v),g=_.getZ(v),y=Math.atan2(g,m),M=1+.062*Math.sin(5*y)+.047*Math.cos(3*y);_.setXYZ(v,M*m,_.getY(v),M*g)}f.geometry.computeVertexNormals(),Xt(p,.036,.013,.034,"#e8a12d",-.004,.005,.002,16,7);let d=e("lid",r,.017,.046,-.064);return ap(d,[[.194,.126,-.004,.026],[.194,.126,.001,.026],[.188,.12,.005,.024],[.161,.093,.005,.014],[.158,.09,.004,.014],[.155,.087,.004,.013],[.152,.084,.007,.013],[.148,.08,.007,.012],[.002,.002,.007,6e-4]],a),d.rotation.y=.015,n(2,(v,m)=>{let g=Ft(mt(m,.08,.43))*(1-Ft(mt(m,.62,.9)));d.position.set(.017+.064*g,.046+.053*g,-.064-.035*g),d.rotation.z=-.22*g,d.rotation.y=.015-.18*g,p.position.y=.043+.01*jt(mt(m,.43,.61))})}var Jt=512,Xn=2*Math.PI,te=i=>Math.max(0,Math.min(1,i)),dl=i=>i*i*(3-2*i),Bh=new Map;function rr(i,t,e){let n=Math.imul(i+37,1597334677)^Math.imul(t+73,3812015801)^Math.imul(e,1103515245);return n=Math.imul(n^n>>>16,2246822519),((n^n>>>13)>>>0)/4294967296}function Fn(i,t,e,n,r){let s=i*e,a=t*n,o=Math.floor(s),l=Math.floor(a),c=dl(s-o),h=dl(a-l),u=(p,f)=>rr(((o+p)%e+e)%e,((l+f)%n+n)%n,r);return(u(0,0)*(1-c)+u(1,0)*c)*(1-h)+(u(0,1)*(1-c)+u(1,1)*c)*h}function sr(){let i=document.createElement("canvas");return i.width=i.height=Jt,i}var ws={timber:[.82,.0026,2,0],veneer:[.38,6e-4,.9,0],textile:[.88,8e-4,1.3,0],canvas:[.9,.0012,1.6,0],zinc:[.4,6e-4,1,.65],enamel:[.34,6e-4,1,.2],concrete:[.9,.0024,2.2,0],stone:[.88,.0028,2.4,0],glaze:[.18,5e-4,.75,.04],rubber:[.72,8e-4,1.15,0],bakelite:[.34,4e-4,.75,0],cabbage:[.32,9e-4,1.8,0],iron:[.62,.0018,2,.58]};function gm(i,t){let e=sr(),n=e.getContext("2d"),r=i.getContext("2d").getImageData(0,0,Jt,Jt).data,s=n.createImageData(Jt,Jt),a=s.data,o=(l,c)=>r[4*((c%Jt+Jt)%Jt*Jt+(l%Jt+Jt)%Jt)]/255;for(let l=0;l<Jt;l++)for(let c=0;c<Jt;c++){let h=o(c-1,l-1),u=o(c,l-1),p=o(c+1,l-1),f=o(c-1,l),_=o(c+1,l),d=o(c-1,l+1),v=o(c,l+1),m=o(c+1,l+1),g=p+2*_+m-(h+2*f+d),y=d+2*v+m-(h+2*u+p),M=-g*t,x=y*t,S=1,I=1/Math.hypot(M,x,S),L=4*(l*Jt+c);a[L]=Math.round((M*I*.5+.5)*255),a[L+1]=Math.round((x*I*.5+.5)*255),a[L+2]=Math.round((S*I*.5+.5)*255),a[L+3]=255}return n.putImageData(s,0,0),e}function _m(i){if(Bh.has(i))return Bh.get(i);let t=sr(),e=sr(),n=sr(),r=sr(),s=sr(),a=[t,e,n,r,s],o=a.map(p=>p.getContext("2d")),l=o.map(p=>p.createImageData(Jt,Jt)),c=Object.keys(ws).indexOf(i)+29;for(let p=0;p<Jt;p++)for(let f=0;f<Jt;f++){let _=f/Jt,d=p/Jt,v=rr(f,p,c),m=Fn(_,d,6,8,c),g=Fn(_,d,28,32,c+1),y=Fn(_,d,96,88,c+2),M=Fn(_,d,192,192,c+3),x=(m-.5)*.62+(g-.5)*.3+(y-.5)*.16+(M-.5)*.08,S=1-Math.min(1,Math.min(d,1-d)*15),I=1-Math.min(1,Math.min(_,1-_)*15),L=v-.5,A=1,z=.5,C=ws[i][0],R=0,O=153,V=126,K=94,W=ws[i][3];if(i==="timber"||i==="veneer"){let k=i==="timber"?_:d,H=i==="timber"?d:_,D=.03*Math.sin(Xn*H)+.014*Math.sin(Xn*(2*H+k)),it=Math.exp(-((k-.4)**2/.012+(H-.43)**2/.009)),ot=Math.pow(.5+.5*Math.sin(Xn*(k*(i==="veneer"?14:18)+18*D+.95*it+.94*m)),3.5),E=te((Fn(k+D,H,128,6,c)-.7)*4.2);i==="timber"?(A=1.04-ot*.2-E*.36+x*.52+L*.08,z=.46+.22*ot-.32*E+.12*y,R=te((m-.54)*2.2+S*.22)*.58,[O,V,K]=[122,126,82],C=te(.76+.18*g-ot*.06)):(A=1.03-ot*.14-E*.08+x*.24+L*.04,z=.48+.12*ot-.06*E+.06*y,R=te((Math.max(S,I)*.65+g*.55-.92)*2.6)*.55,[O,V,K]=[206,166,112],C=te(.38+.12*g+R*.22))}else if(i==="textile"||i==="canvas"){let k=i==="canvas"?1:1.25,H=.5+.5*Math.sin(f*Math.PI*.55*k),D=.5+.5*Math.cos(p*Math.PI*.55*k),it=(H-.5)*(D-.5)*2,ot=Math.sin(Xn*(3*_+.18*Math.sin(Xn*d)+m*.28));A=1.01+x*.3+it*.1+L*.04+ot*(i==="canvas"?.07:.04),z=.48+it*.3+.12*y+ot*.06,R=.14*m+.15*S,[O,V,K]=i==="canvas"?[176,158,125]:[195,180,148],C=te(C+.1*(g-.5))}else if(i==="glaze"){let k=Math.sin(Xn*(d*34+.08*Math.sin(Xn*_)+.14*g)),H=Fn(_,d,84,6,c+8);A=1.06+x*.46+k*.018+L*.04,R=te((d-.66)*4.2)*te((H*.48+y*.26+v*.26-.52)*6.5)*.55+te((v+.34*y-1.26)*6)*.24,[O,V,K]=[186,168,142],C=te(.38+.22*g+.35*R),z=.48+k*.03+H*.06+R*.14}else if(i==="rubber"){let k=Math.pow(.5+.5*Math.sin(Xn*(d*48+m*1.4)),12)*te((y-.45)*3),H=te((d-.68)*2.4+g*.6-.28);A=1.01+x*.36+L*.1,R=.3*H+.24*S*g+.12*k,[O,V,K]=[192,158,134],C=te(.68+.22*g+.12*R),z=.48+.08*y+k*.06-.06*te((.18-v)*4)}else if(i==="concrete"||i==="stone"){let k=te((.24-v)*4.5)*(.5+.5*y),H=Fn(_,d,24,4,c+5);A=1.07+x*.74+L*.2-.24*k-(i==="concrete"?.1*te((H-.6)*3):0),R=te((g+.45*m-.86)*2.1)*.45,[O,V,K]=i==="stone"?[108,112,72]:[132,120,94],z=.46+y*.2+.22*g-.34*k,C=te(C+.1*(g-.5))}else if(i==="cabbage"){let k=Math.pow(.5+.5*Math.cos(Xn*(_*10+d*1.8+.28*m)),6),H=te((g*.44+v*.34+m*.22-.57)*5);A=1.1+x*.46-.14*k,R=H*(.38+.58*(1-d)),[O,V,K]=[164,42,16],z=.34+.34*k+.22*y+.22*H,C=te(.18+.22*g-.08*H)}else{let k=i==="iron"?.58:i==="zinc"?.74:i==="enamel"?.76:.9,H=te((.48*g+.34*y+.18*v+.36*Math.max(S,I*.5)-k)*6),D=Math.pow(.5+.5*Math.sin(Xn*(_*68+d*4+.34*m)),18)*te((g-.55)*3);if(A=1.02+x*(i==="bakelite"?.12:i==="enamel"?.18:i==="zinc"?.22:.32)+L*.04-D*.05,[O,V,K]=i==="bakelite"?[176,152,106]:i==="enamel"?[146,102,68]:[136,90,56],R=H*(i==="bakelite"?.22:.72),i==="enamel"){let ot=te((Math.max(S,I*.6)+y*.5-.94)*4.5)*(1-H);W=te(.14+ot*.86-H*.14),C=te(C+.1*(g-.5)+H*.38-ot*.14)}else i==="zinc"||i==="iron"?(W=te(ws[i][3]*(1-H*.76)+D*.2),C=te(C+.12*(g-.5)+H*.34-D*.1)):C=te(C+.1*(g-.5)+R*.24);z=.48+.08*y+R*.18-D*.12}let T=4*(p*Jt+f),X=l[0].data,lt=l[1].data,rt=l[2].data,Z=l[3].data,$=l[4].data;X[T]=X[T+1]=X[T+2]=Math.round(Math.min(255,199*A)),X[T+3]=255,lt[T]=lt[T+1]=lt[T+2]=Math.round(255*te(z)),lt[T+3]=255,rt[T]=rt[T+1]=rt[T+2]=Math.round(255*te(C)),rt[T+3]=255,Z[T]=O,Z[T+1]=V,Z[T+2]=K,Z[T+3]=Math.round(255*te(R)),$[T]=$[T+1]=$[T+2]=Math.round(255*te(W)),$[T+3]=255}if(o.forEach((p,f)=>p.putImageData(l[f],0,0)),["enamel","rubber","zinc","bakelite","veneer","iron"].includes(i)){let p=o[3],f=o[1],_=o[2],d=o[4],v=i==="rubber"?70:28;for(let m=0;m<v;m++){let g=rr(m,2,c)*Jt,y=rr(m,3,c)*Jt,M=3+Math.pow(rr(m,4,c),2.8)*24,x=(rr(m,5,c)-.5)*M*.55,S=(L,A,z)=>{L.strokeStyle=A,L.lineWidth=z,L.beginPath(),L.moveTo(g,y),L.quadraticCurveTo(g+M*.45,y+x*.7+1.2,g+M,y+x),L.stroke()},I=.5+rr(m,6,c)*.75;S(p,i==="rubber"?"rgba(220,185,160,.28)":i==="enamel"?"rgba(210,196,170,.24)":"rgba(199,181,150,.26)",I),S(f,"rgba(80,80,80,.28)",I),(i==="enamel"||i==="zinc"||i==="iron")&&(S(_,"rgba(95,95,95,.35)",I),S(d,"rgba(220,220,220,.50)",I))}}let h=gm(e,ws[i][2]),u={albedo:t,relief:e,gloss:n,pigment:r,metal:s,normal:h};return Bh.set(i,u),u}function As(i,t,e=!1){let n=new In(i);return n.colorSpace=e?ze:ii,n.anisotropy=8,n.wrapS=t?t.wrapS:ln,n.wrapT=t?t.wrapT:ln,t&&(n.repeat.copy(t.repeat),n.offset.copy(t.offset)),n}function Ct(i,t,{metalness:e,depth:n,flatShading:r,clearcoat:s,clearcoatRoughness:a,normalScale:o,age:l=0,fade:c=0}={}){let h=typeof i=="string"?new cn({color:i,flatShading:r??!1}):i,u=h;r!==void 0?u.flatShading=r:typeof i=="string"&&(u.flatShading=!1),(t==="glaze"||s!==void 0)&&(u=new Ne({color:h.color.clone(),map:h.map??null,side:h.side,flatShading:r??!1,transparent:h.transparent,opacity:h.opacity,depthWrite:h.depthWrite,metalness:t==="glaze"?.04:h.metalness??0,clearcoat:s??(t==="glaze"?.88:.45),clearcoatRoughness:a??(t==="glaze"?.13:.22),ior:1.52,envMapIntensity:t==="glaze"?1.35:1.15}));let p=u.map,f=_m(t),_=sr(),d=_.getContext("2d");d.fillStyle="#"+u.color.getHexString(),d.fillRect(0,0,Jt,Jt),p&&d.drawImage(p.image,0,0,Jt,Jt);let v=d.getImageData(0,0,Jt,Jt),m=f.albedo.getContext("2d").getImageData(0,0,Jt,Jt).data;for(let y=0;y<v.data.length;y+=4){let M=m[y]/199;v.data[y]=Math.min(255,v.data[y]*M),v.data[y+1]=Math.min(255,v.data[y+1]*M),v.data[y+2]=Math.min(255,v.data[y+2]*M)}if(d.putImageData(v,0,0),d.drawImage(f.pigment,0,0),l>0||c>0){let y=d.getImageData(0,0,Jt,Jt),M=y.data,x=te(l),S=te(c),I=["iron","zinc","enamel"].includes(t),L=t==="veneer"||t==="timber",A=t==="veneer"||I?[104,94,82]:L?[200,167,122]:[239,230,207],z=I||L||t==="bakelite";for(let C=0;C<Jt;C++)for(let R=0;R<Jt;R++){let O=(C*Jt+R)*4,V=R/Jt,K=1-C/Jt,W=Fn(V,K,18,12,67),T=1-te(Math.min(V,1-V,K,1-K)*14),X=z?Fn(V,K,36,24,67):0,lt=Fn(V,K,8,8,71),rt=z&&lt>.6?te((X-1+x*(.06+.19*T))*28):0,Z=.35*x*te(1-K/.2)*(.48+.52*W),$=I?.3*x*te((Fn(V,K,56,3,92)-.6)*3):0,k=.299*M[O]+.587*M[O+1]+.114*M[O+2],H=S?1+.06*(2*W-1):1;for(let D=0;D<3;D++){let it=(M[O+D]*(1-S)+k*S)*H;it=it*(1-rt)+A[D]*rt,it*=1-Z*(1-[107,90,67][D]/255),M[O+D]=it*(1-$)+[138,75,42][D]*$}}d.putImageData(y,0,0)}u.color.set(16777215),u.map=As(_,p,!0),u.bumpMap=As(f.relief,p),u.normalMap=As(f.normal,p);let g=o??(n?n*320:.65);return u.normalScale=new xt(g,g),u.roughnessMap=As(f.gloss,p),u.roughness=1,u.bumpScale=n??ws[t][1],["enamel","zinc","iron"].includes(t)?(u.metalnessMap=As(f.metal,p),u.metalness=e??(t==="enamel"?.58:t==="zinc"?.75:.68)):e!==void 0&&(u.metalness=e),u.userData.surface=t,u}function pl(i){let t=sr(),e=t.getContext("2d"),n=e.createImageData(Jt,Jt),r=n.data;for(let o=0;o<Jt;o++)for(let l=0;l<Jt;l++){let c=o/(Jt-1),h=l/(Jt-1)*2-1,u=l/Jt,p=o/Jt,f=Fn(u,p,6,8,i+22),_=Fn(u,p,32,38,i),d=rr(l,o,i),v=Math.abs(h+.035*Math.sin(c*9+i)),m=dl(te((c-.67)/.07)),g=Math.pow(.5+.5*Math.cos(Xn*(v*3.1-c*6+.34*f)),8),y=te((v-.35+.24*dl(te((c-.52)/.16)))*16),M=.5+.5*Math.sin(Xn*(h*3.2+c*1.4+.42*f)),x=y*te((f*.38+_*.24+M*.2+.26)*2.4-.54);x*=1-m*(.78+.2*_);let S=x*te((d+.42*_-1.08)*4.5),I=te((c-.7)/.3),L=[239+(125+44*I-239)*m,230+(154+30*I-230)*m,204+(60+30*I-204)*m],A=[158+30*f,42+18*_,23+10*_],z=1-.15*M**5*(.24+.76*c),C=4*(o*Jt+l);for(let R=0;R<3;R++){let O=L[R]*(.88+.15*_+.11*g);r[C+R]=Math.min(255,(O*(1-x)+A[R]*x)*(1-.28*S)*z)}r[C+3]=255}e.putImageData(n,0,0);let s=As(t,null,!0),a=Ct(new cn({map:s,side:oe,flatShading:!1}),"cabbage",{clearcoat:.35,clearcoatRoughness:.38,normalScale:.78});return s.dispose(),a}function lp(i={}){let{stage:t,parts:e,part:n,finish:r}=ye("mompe",i),s=i.proportions!=="metric",a=ep();a.wrapT=a.wrapS=ln,a.repeat.set(1.32,1.32);let o=Ct(Tt("#ffffff",{map:a,side:oe,flatShading:!1}),"textile",{normalScale:.35,fade:.05}),l=Ct(Tt("#cc2257",{side:oe,flatShading:!1}),"textile",{normalScale:.42}),c=Ct("#9a7751","timber",{normalScale:.65,flatShading:!0,age:.55,fade:.16}),h=Ct("#c49f72","timber",{normalScale:.4}),u=Ct("#b39a6d","canvas",{normalScale:.55}),p=Ct("#9f937d","stone",{flatShading:!0,normalScale:.65}),f=Tt("#7e894c",{roughness:.82});for(let[k,H]of[["L",-.64],["R",.64]]){let D=n("post"+k,t,H),it=Mt(D,.072,.088,1.6,c,0,.8,0,9),ot=it.geometry.attributes.position;for(let F=0;F<ot.count;F++){let B=ot.getX(F),b=ot.getZ(F),P=1+.08*Math.sin(4*Math.atan2(b,B)+ot.getY(F)*3);ot.setXYZ(F,B*P,ot.getY(F),b*P)}it.geometry.computeVertexNormals();for(let F=0;F<5;F++){let B=F*2.4;Xt(D,.045,.064,.034,"#6f7a3c",.078*Math.sin(B),.07+F*.073,.078*Math.cos(B),7,4)}it.rotation.z=H*.045,ve(it,.14);for(let[F,B,b]of[[.68,1,.018],[1.06,-1,.016]])Xt(D,b*2.1,b*1.8,b*2,"#7b5d40",B*.075,F,.012,10,6);let E=-H*.045*.72;for(let F=0;F<3;F++){let B=fe(D,new fi(.082,.014,10,24),u,E,1.46+F*.024,0);B.rotation.x=Math.PI/2+(F-1)*.04}let w=Math.sign(H);de(D,[[E+w*.065,1.48,.042],[E+w*.09,1.43,.056],[E+w*.104,1.35,.04]],.0095,u,10,7),de(D,[[E+w*.055,1.46,.052],[E+w*.075,1.4,.066],[E+w*.084,1.33,.058]],.008,u,10,7);for(let F=0;F<6;F++){let B=F*Pt/6+(H<0?.2:.8),b=.092+F%2*.024,P=Xt(D,.078+F%3*.02,.048+F%2*.016,.07,p,b*Math.cos(B),.024,b*Math.sin(B),7,4);P.rotation.y=B}for(let F=0;F<7;F++){let B=F*.85+(H<0?0:1.2),b=.074*Math.cos(B),P=.074*Math.sin(B);It(D,[b,.01,P],[b*1.45,.085+F%3*.026,P*1.45],.008,f,5,.001)}}let _=n("line",t,0,1.51),d=k=>-.133*(1-(k/.67)**2);for(let k of[0,Math.PI]){let H=Array.from({length:101},(D,it)=>{let ot=-.67+1.34*it/100,E=ot*8*Pt+k;return[ot,d(ot)+.005*Math.cos(E),.005*Math.sin(E)]});de(_,H,.006,u,120,5)}for(let k of[-.42,.4]){let H=d(k);It(_,[k,H,0],[k-.014,H-.028,.006],.0024,u,4,6e-4),It(_,[k,H,0],[k+.016,H-.024,-.005],.0024,u,4,6e-4)}let v=s?.24:.202,m=d(v),g=n("pants",_,v,m),y=be(g,"waist",-v/(s?1.34:1),-.002);g.scale.set(s?1.34:1,s?1.36:1,1),e.pants.waist=y;let M=Es(y,[[-.052,.216,.09],[-.038,.223,.095],[-.022,.219,.091],[-.006,.224,.094],[.004,.214,.086]],l,40),x=Ct(Tt("#f07d9f",{side:oe}),"textile",{normalScale:.25}),S=Es(y,[[-.048,.199,.08],[-.002,.204,.082]],x,32),I=M.geometry.attributes.position;for(let k=0;k<I.count;k++){let H=Math.atan2(I.getX(k)/.214,I.getZ(k)/.09),D=1+.042*Math.cos(H*24)+.012*Math.sin(H*9);I.setXYZ(k,I.getX(k)*D,I.getY(k)+.004*Math.sin(H*12),I.getZ(k)*D*(1-Ft((I.getY(k)+.052)/.056)*.94))}M.geometry.computeVertexNormals();let L=S.geometry.attributes.position;for(let k=0;k<L.count;k++)L.setZ(k,L.getZ(k)*(1-.94*Ft((L.getY(k)+.052)/.056)));S.geometry.computeVertexNormals();let A=[],z=[],C=.89,R=6,O=28,V=.4,K=(k,H,D)=>(k+H+Math.sqrt((k-H)*(k-H)+D*D))/2;function W(k){let H=Ft((k-.84)/.16),D=.204+.128*Ft(k/.8)-.058*H,it=-.004+.072*Ft((k-V)/.48)+.064*H,ot=(.09+.04*Math.sin(Math.PI*Math.min(1,k/.86)**.9))*(1-.46*H);return{outer:D,inner:it,depth:ot,gather:H,square:1-Ft((k-V+.06)/.3)}}let T=W(1),X=(T.outer+T.inner)/2;for(let[k,H]of[["L",-1],["R",1]]){let E=function(w,F){let{outer:B,inner:b,depth:P,gather:j,square:q}=W(w),Y=H*Math.sin(F),J=Math.cos(F),Q=Y>0,dt=Math.cos(7*F+2*w+H*.6),tt=(.1*(1-Ft(w/.26))+.12*j+.035)*dt*(Q?1:.5),nt=(B+b)/2,st=(B-b)/2,gt=Q?1:.28+.72*(1-q),St=Math.sign(Y)*Math.abs(Y)**gt,bt=Math.sign(J)*Math.abs(J)**(Q?1:gt),ut=nt+st*St*(1+tt*.35);Q||(ut=-K(-ut,-b,.01*(1-q)+.002));let vt=P*bt*(1+tt*.5),ht=.008*Math.sin(6*F+w*7+H)*Math.sin(Math.PI*w);return[H*ut,-.044-C*w+ht,vt]},D=[],it=[],ot=y;for(let w=0;w<R;w++){let F=H*.15,B=be(ot,"leg"+k+w,w?0:F,w?-C/R:-.044,0),b=[],P=[],j=[];for(let J=0;J<4;J++){let Q=(w+J/3)/R;for(let dt=0;dt<=O;dt++){let tt=Math.PI+dt*Pt/O,[nt,st,gt]=E(Q,tt);if(b.push(nt-F,st+.044+w*C/R,gt),P.push(.5+nt/.52+.035*Math.sin(2*tt),1+st/.56),J&&dt){let St=J*(O+1)+dt;j.push(St-O-2,St,St-O-1,St-O-2,St-1,St)}}}let q=new ie;q.setIndex(j),q.setAttribute("position",new Ut(b,3)),q.setAttribute("uv",new Ut(P,2)),q.computeVertexNormals();let Y=fe(B,q,o);if(it.push(Y),Y.frustumCulled=!1,w===R-1){let J=Es(B,[[0,.078,.054],[-.025,.082,.057],[-.05,.078,.054]],l,48);J.position.set(H*X-F,-C/R+.018,0);let Q=J.geometry.attributes.position;for(let tt=0;tt<Q.count;tt++){let nt=Math.atan2(Q.getX(tt),Q.getZ(tt)),st=1+.055*Math.cos(nt*22);Q.setXYZ(tt,Q.getX(tt)*st,Q.getY(tt),Q.getZ(tt)*st)}J.geometry.computeVertexNormals();let dt=Mt(B,.071,.067,.03,x,H*X-F,-C/R+.002,0,20);dt.scale.z=.7}D.push(B),ot=B}g["leg"+k]=D,A.push(D),z.push(it)}let lt=[];for(let[k,H]of[["L",-v],["R",v]]){let D=n("pin"+k,_,H,m,0);for(let ot of[-.009,.009]){let E=be(D,"jaw",0,.026,0);k==="L"&&lt.push(E);let w=Dt(E,.03,.122,.016,.003,h,0,-.001,ot,2);w.rotation.x=ot*7.5,we(E,.026,.016,.004,"#8f6e49",0,-.042,ot*.45)}let it=Mt(D,.012,.012,.036,"#7a7368",0,.026,.002,14);it.rotation.z=Math.PI/2;for(let ot of[-.017,.017])pe(D,.012,.0025,"#635d53",ot,.026,.002,16,6).rotation.y=Math.PI/2,de(D,[[ot,.034,.008],[ot,.016,.014],[ot,-.002,.01]],.0022,"#635d53",8,5)}function rt(k){return Ue(mt(k,.12,.32))*(1-Ft(mt(k,.4,.64)))}let Z=[.16,.22,.28,.32,.35,.38],$=z.map(k=>k[0].geometry.attributes.position.array.slice(0,3*(O+1)));return r(2.5,(k,H,D,it)=>{let ot=rt(H)-.07*jt(mt(H,0,.12)),E=Ue(mt(H,.24,.34))*(1-Ft(mt(H,.6,.83))),w=it*Math.min(1,k*3);_.rotation.x=.12*ot+.02*w*Ie(k,.58),g.rotation.z=.49*E,A.forEach((b,P)=>b.forEach((j,q)=>{let Y=H-.06*q,J=rt(Y)-.07*jt(mt(Y,0,.12));j.rotation.x=Z[q]*J+(.05+.04*q)*J*Ie(H*2.5-q*.09,3)+.018*w*Ie(k-q*.12+P*.7,.57)}));let F=new U;z.forEach((b,P)=>{let j=b[0].geometry.attributes.position,q=A[P][0].quaternion.clone().invert();for(let Y=0;Y<=O;Y++)F.fromArray($[P],3*Y).applyQuaternion(q),j.setXYZ(Y,F.x,F.y,F.z);for(let Y=0;Y<b.length-1;Y++){let J=b[Y].geometry.attributes.position,Q=b[Y+1].geometry.attributes.position,dt=A[P][Y+1];dt.updateMatrix();for(let tt=0;tt<=O;tt++)F.fromBufferAttribute(Q,tt).applyMatrix4(dt.matrix),J.setXYZ(3*(O+1)+tt,F.x,F.y,F.z);J.needsUpdate=!0,b[Y].geometry.computeVertexNormals(),b[Y].geometry.computeBoundingSphere()}}),e.pinL.position.y=m+.06*E,e.pinL.rotation.z=.6*E;let B=.1*jt(mt(H,.83,.862));e.pinL.scale.set(1+B/2,1-B,1+B/2),lt.forEach((b,P)=>b.rotation.x=(P?1:-1)*.35*E)})}function cp(i={}){let{stage:t,parts:e,part:n,finish:r}=ye("walker-cart",i),s=n("body",t,0,.155),a=Ct("#a9a8a0","zinc",{age:.6,fade:.16,metalness:.46,normalScale:.3}),o=Ct("#8f8e86","iron",{age:.6,metalness:.5,normalScale:.35}),l=Ct("#433f3a","rubber",{normalScale:.4}),c=Ct("#855e42","rubber",{normalScale:.35}),h=Ct("#ad905e","zinc",{metalness:.65,normalScale:.25});function u(D,it,ot,E,w,F,B,b){let P=Math.min(.028,ot*.42),j=new Ze,q=it/2-P,Y=E/2-P;j.moveTo(-q+P,-Y),j.lineTo(q-P,-Y),j.quadraticCurveTo(q,-Y,q,-Y+P),j.lineTo(q,Y-P),j.quadraticCurveTo(q,Y,q-P,Y),j.lineTo(-q+P,Y),j.quadraticCurveTo(-q,Y,-q,Y-P),j.lineTo(-q,-Y+P),j.quadraticCurveTo(-q,-Y,-q+P,-Y);let J=new $e(j,{depth:Math.max(.004,ot-2*P),bevelEnabled:!0,bevelSize:P,bevelThickness:P,bevelSegments:4,curveSegments:6});J.rotateX(-Math.PI/2),J.translate(0,-ot/2+P,0),J.computeVertexNormals();let Q=J.attributes.uv,dt=J.attributes.position;for(let nt=0;nt<dt.count;nt++)Q.setXY(nt,dt.getX(nt)/it+.5+.08*dt.getY(nt)/ot,.5+dt.getZ(nt)/E);let tt=new Wt(J,b);return tt.position.set(w,F,B),tt.name=D.name+"-upholstery",tt.castShadow=tt.receiveShadow=!0,D.add(tt),tt}let p=ue((D,it)=>{D.fillStyle="#34426b",D.fillRect(0,0,it,it);let ot=it/256;for(let[E,w,F,B]of[[60,82,34,.18],[180,162,36,1.05],[220,44,24,.75],[46,214,28,1.45]]){D.save(),D.translate(E*ot,w*ot),D.rotate(B);let b=1.2*F*ot;D.strokeStyle="#7a8656",D.lineWidth=3.2*ot,D.beginPath(),D.moveTo(0,0),D.quadraticCurveTo(b*.65,b*.65,b*1.15,b*1.05),D.stroke(),D.fillStyle="#7c8856",D.beginPath(),D.ellipse(b*.92,b*.74,13*ot,31*ot,-.75,0,Pt),D.fill(),D.beginPath(),D.ellipse(b*.45,b*1.04,12*ot,26*ot,.35,0,Pt),D.fill(),D.fillStyle="#b9ab8a";for(let P=0;P<5;P++)D.rotate(Pt/5),D.beginPath(),D.ellipse(0,-b*.5,b*.42,b*.48,0,0,Pt),D.fill();D.fillStyle="#8d8063",D.beginPath(),D.arc(0,0,6.2*ot,0,Pt),D.fill(),D.restore()}},512),f=Ct(Tt("#ffffff",{map:p}),"canvas",{normalScale:.42,fade:.2}),_=Ct("#2b334f","canvas",{normalScale:.35});for(let D of[-.188,.206])Dt(s,.472,.258,.018,.006,f,0,.167,D,2);for(let D of[-.228,.228])Dt(s,.018,.258,.396,.006,f,D,.167,.009,2);we(s,.462,.018,.402,_,0,.042,.009),we(s,.438,.01,.378,"#3a415b",0,.052,.009);let d=n("basketContents",s,0,.058,.009),v=Ct("#8da356","cabbage",{normalScale:.55});Xt(d,.18,.13,.15,v,-.09,.075,-.06,14,10);let m=Mt(d,.04,.034,.18,"#ece5ce",.08,.055,-.08,16);m.rotation.z=1.18,m.rotation.y=.3;let g=Mt(d,.04,.028,.045,"#7da350",.015,.082,-.06,14);g.rotation.z=1.18,g.rotation.y=.3,Dt(d,.16,.09,.13,.01,Ct("#b99768","canvas",{normalScale:.6}),.09,.05,.07,2),Dt(d,.15,.055,.12,.014,Ct("#8f4a53","textile",{normalScale:.5}),-.08,.035,.09,2);let y=new Ne({color:"#c43928",roughness:.28,clearcoat:.55}),M=new Ne({color:"#df6d26",roughness:.32,clearcoat:.45});Xt(d,.075,.072,.075,y,-.08,.09,.09,12,8),Xt(d,.072,.07,.072,y,-.01,.085,.11,12,8),Xt(d,.068,.056,.068,M,.07,.105,.06,12,8);for(let D of[-.24,.24]){let it=Dt(s,.018,.142,.235,.007,f,D,.146,.015,2);it.rotation.z=Math.sign(D)*.05,de(s,[[D,.215,-.105],[D+.006*Math.sign(D),.211,0],[D,.215,.135]],.006,f,10,6)}let x=n("lid",s,0,.304,-.194);u(x,.496,.062,.436,0,0,.212,f),Dt(x,.44,.012,.38,.003,_,0,-.027,.212,1),It(x,[-.2,-.028,.025],[.2,-.028,.025],.009,o,10),Dt(x,.046,.078,.016,.004,c,0,-.022,.432,2),Mt(x,.01,.01,.01,h,0,-.038,.441,14).rotation.x=Math.PI/2;for(let D of[-.248,.248])It(s,[D,0,.218],[D,.592,-.198],.0145,a,12),It(s,[D,0,-.22],[D,.246,.174],.0135,a,12),Dt(s,.028,.028,.028,.004,o,D,.244,.172,2),It(s,[D,.018,-.252],[D,.018,.244],.0145,a,12),Dt(s,.034,.034,.034,.005,o,D,.018,.22,2),Dt(s,.032,.032,.032,.005,o,D,.018,-.216,2);for(let D of[-.21,.228])It(s,[-.248,.034,D],[.248,.034,D],.0145,a,12);let S=n("handle",s);de(S,[[-.248,.018,-.216],[-.242,.31,-.135],[-.236,.645,-.238],[-.19,.69,-.245],[0,.69,-.245],[.19,.69,-.245],[.236,.645,-.238],[.242,.31,-.135],[.248,.018,-.216]],.0165,a,44,12);for(let D of[-.108,.108])It(S,[D-.088,.69,-.245],[D+.088,.69,-.245],.025,l,16),pe(S,.025,.003,l,D-.086,.69,-.245,16,8).rotation.y=Math.PI/2,pe(S,.025,.003,l,D+.086,.69,-.245,16,8).rotation.y=Math.PI/2;let I=u(S,.416,.172,.05,0,.498,-.174,f);I.rotation.x=-.16;for(let D of[-.222,.222]){Dt(S,.038,.092,.048,.006,o,D,.492,-.186,2);let it=Mt(S,.012,.012,.014,o,D*1.08,.492,-.186,8);it.rotation.z=Math.PI/2}let L=Ct("#79786f","textile");for(let D of[-1,1])de(s,[[D*.232,.043,.202],[D*.236,.102,.208],[D*.236,.268,.208],[D*.228,.292,.203]],.004,L,10,6);let A=Ct("#6a655c","rubber",{age:.32}),z=[];for(let[D,it,ot,E]of[["FL",-.244,.224,!0],["FR",.244,.224,!0],["BL",-.248,-.214,!1],["BR",.248,-.214,!1]]){let w=E?.08:.105,F=n("wheel"+D,t,it,w,ot),B=be(F,"spin");if(F.spin=B,E){Mt(F,.026,.026,.022,o,0,.095,-.018,16);for(let q of[-1,1])It(F,[q*.028,0,0],[q*.024,.086,-.018],.0095,a,8);Dt(F,.064,.015,.034,.004,a,0,.085,-.018,2)}else for(let q of[-1,1])It(F,[q*.027,0,0],[q*.023,.082,0],.0095,a,8);let b=Mt(B,w,w,E?.044:.05,A,0,0,0,28);b.material=[A,l,l],b.rotation.z=Math.PI/2;let P=Mt(B,w*.56,w*.56,E?.048:.054,"#635f56",0,0,0,20);P.rotation.z=Math.PI/2,Mt(B,.019,.019,E?.056:.062,h,0,0,0,14).rotation.z=Math.PI/2;let j=E?4:5;for(let q=0;q<j;q++){let Y=q*Pt/j;for(let J of[-1,1])It(B,[J*.025,0,0],[J*.025,w*.56*Math.cos(Y),w*.56*Math.sin(Y)],.0058,"#7f796d",6)}z.push({swivel:F,R:w})}let C=n("bundle",x,0,.03,.215),R=ue((D,it)=>{D.fillStyle="#b08f63",D.fillRect(0,0,it,it),D.fillStyle="#6f6a3a";for(let ot=0;ot<it;ot+=it/7)D.fillRect(ot,0,3,it),D.fillRect(0,ot,it,3),D.fillRect(ot+7,0,1,it),D.fillRect(0,ot+7,it,1);D.fillStyle="rgba(155,134,98,.18)";for(let ot=0;ot<it;ot+=4)D.fillRect(0,ot,it,1.3)},512);R.center.set(.5,.5),R.rotation=.36;let O=Ct(Tt("#ffffff",{map:R}),"canvas",{normalScale:.35,flatShading:!0,fade:.16}),V=i.proportions==="metric"?.345:.365,K=Xt(C,V,.19,.278,O,0,.084,0,14,9),W=K.geometry.attributes.position;for(let D=0;D<W.count;D++){let it=W.getX(D),ot=W.getY(D),E=W.getZ(D),w=Math.atan2(E,it),B=1+(.1*Math.cos(7*w+ot*2.8)+.045*Math.sin(11*w))*(.42+.58*ot)+.075*Math.sin(it*17+ot*11+E*5);W.setXYZ(D,it*B,ot*(1-.08*Math.max(0,ot)),E*B)}K.geometry.computeVertexNormals();let T=Xt(C,.076,.052,.068,O,0,.165,.004,16,10);T.rotation.y=.22;for(let D of[-1,1]){let it=Xt(C,.09,.024,.07,O,D*.051,.17,-.01,18,10);it.rotation.z=D*.16,it.rotation.y=-D*.34,it.rotation.x=-.08,de(C,[[D*.018,.142,.016],[D*.062,.122,.052],[D*.104,.088,.076]],.008,O,10,6)}let X=e.onions=[],lt=Tt("#f3efd8",{roughness:.58}),rt=Tt("#e8e7c5",{roughness:.55}),Z=Tt("#8fb053",{roughness:.5}),$=Tt("#486830",{roughness:.48}),k=Tt("#d8ceb0",{roughness:.75});for(let D=0;D<3;D++){let it=be(C,"onion"+D,.009,.159,.012-D*.012),ot=[0,0,0],E=Xt(it,.03,.024,.024,lt,ot[0],ot[1],ot[2],12,8);E.rotation.z=.45;for(let B=0;B<7;B++){let b=B*Pt/7,P=.0075;de(it,[[ot[0]-.008,ot[1]-.004,ot[2]],[ot[0]-.026,ot[1]-.012+.006*Math.sin(b),ot[2]+P*Math.cos(b)],[ot[0]-.044,ot[1]-.022+.008*Math.cos(b),ot[2]+P*1.3*Math.sin(b)]],.0014,k,6,5)}let w=[.065,.034,-.005],F=[.105,.054,-.008];It(it,ot,w,.0105,rt,12,.0115),It(it,w,F,.01,Z,12,.0105);for(let B=0;B<3;B++){let b=(B-1)*.012,P=(B-1)*.013,j=[.225+D*.012+B*.008,.105+D*.018+b,-.018+P];It(it,F,j,.0095,$,10,.004),Xt(it,.005,.006,.006,"#2d421d",j[0],j[1],j[2],6,4)}X.push(it)}function H(D){return D<.1?D*D/(2*.1*(1-.1)):D>1-.1?1-(1-D)**2/(2*.1*(1-.1)):(D-.1/2)/(1-.1)}return r(2,(D,it)=>{let ot=-.03*Ft(mt(it,0,.1))+1.03*Ts(mt(it,.1,.4))-H(mt(it,.7,.95)),E=Ue(mt(it,.4,.43))*(1-Ft(mt(it,.45,.57))),w=jt(mt(it,.22,.31))+.55*jt(mt(it,.31,.4)),F=.025*w,B=-.248;t.rotation.order="ZXY",t.rotation.z=F,t.rotation.x=.08*E;let b=t.rotation.x,P=.224,j=P*Math.sin(b);t.position.set(B*(1-Math.cos(F))-j*Math.sin(F),-B*Math.sin(F)+j*Math.cos(F)+.008*w,ot+P*(1-Math.cos(b)));let q=mt(it,.43,.69);z.forEach(({swivel:Q,R:dt},tt)=>{Q.spin.rotation.x=ot/dt,tt<2&&(Q.rotation.y=(tt?1:-1)*.25*Ue(mt(it,.4,.43))*yn(q,3,4)*(1-Ft(q)))});let Y=Ue(mt(it,.4,.44))*(1-Ft(mt(it,.44,.51)));x.rotation.x=-.45*Y-.12*jt(mt(it,.51,.57))-.04*jt(mt(it,.57,.62)),d.rotation.z=.035*w;let J=Ue(mt(it,.4,.43))*yn(q,2.5,4)*(1-Ft(q));X.forEach(Q=>{Q.rotation.y=-.9*J})})}function zh(i,t=1){let n=document.createElement("canvas");n.width=n.height=512;let r=n.getContext("2d"),s=r.createImageData(512,512),a=s.data,o=h=>Math.max(0,Math.min(1,h));for(let h=0;h<512;h++)for(let u=0;u<512;u++){let p=h/511,f=u/511*2-1,_=Math.sin(p*18+f*5+i)*.5+.5,d=o(1-Math.abs(f)/(.66-.36*p)),v=o((p-.16)*1.5)*o(Math.abs(f)*1.35+.24*_-.36)*1.45,m=o((p-.35)*2)*(1-d*.62),g=245-10*m+5*d,y=234-14*m*t+8*d,M=182-72*m*t+30*d,x=156+32*_,S=24+16*_,I=10,L=Math.min(.9,v*(.95-.25*t)),A=1-.15*Math.pow(Math.sin(f*15+p*10+i)*.5+.5,4),z=4*(h*512+u);a[z]=Math.min(255,(g*(1-L)+x*L)*A),a[z+1]=Math.min(255,(y*(1-L)+S*L)*A),a[z+2]=Math.min(255,(M*(1-L)+I*L)*A),a[z+3]=255}r.putImageData(s,0,0);let l=new In(n);l.colorSpace=ze;let c=Ct(new cn({map:l,side:oe,flatShading:!1}),"cabbage",{clearcoat:.55,clearcoatRoughness:.22,normalScale:.52});return l.dispose(),c}function hp(i={}){let{root:t,stage:e,parts:n,part:r,finish:s}=ye("kimchi",i),a=r("core",e,0,.029),o=n.leaves=[];i.proportions!=="metric"&&a.scale.set(1,1.03,1.02);let l=Tt("#efe3bd",{roughness:.4}),c=Tt("#f5e59c",{roughness:.34,side:oe}),h=new Ne({color:"#a61b0a",roughness:.45,clearcoat:.35,clearcoatRoughness:.14}),u=new Ne({color:"#eab082",roughness:.28,clearcoat:.55}),p=new Ne({color:"#43642a",roughness:.34,clearcoat:.42}),f=Tt("#f2e6c8",{roughness:.45}),_=Tt("#e6cfa0",{roughness:.5}),d=be(a,"innerCore",.015,0,0),v=Mt(d,.011,.034,.16,l,.085,0,0,18);v.rotation.z=-Math.PI/2,Xt(d,.135,.046,.048,c,.125,0,0,18,10),Xt(a,.052,.056,.058,"#dfd0ac",.027,0,0,18,10);let m=Xt(a,.012,.049,.051,"#cbb58b",.007,0,0,18,8);m.rotation.x=.18;let g=ue((Z,$)=>{let k=$/256;Z.fillStyle="#cba66f",Z.fillRect(0,0,$,$);for(let H=0;H<10;H++){Z.beginPath();for(let D=0;D<=80;D++){let it=D*Pt/80,ot=$*(.1+H*.038+.014*Math.sin(5*it+H)+.008*Math.sin(11*it)),E=$*.5+ot*Math.cos(it),w=$*.5+ot*Math.sin(it);D?Z.lineTo(E,w):Z.moveTo(E,w)}Z.strokeStyle=H%3?"rgba(155,104,54,.48)":"rgba(242,218,168,.84)",Z.lineWidth=(1.8+H%3)*k,Z.stroke()}for(let H=0;H<2400;H++){let D=H*197%2411/2411*$,it=(H*603+H*H*19)%2411/2411*$;Z.fillStyle=H%4?"rgba(242,214,158,.45)":"rgba(128,84,38,.42)",Z.fillRect(D,it,1.5*k,2*k)}},512),y=fe(a,new Ji(1,24),Tt("#ffffff",{map:g}),.0012,0,0);y.rotation.y=-Math.PI/2,y.scale.set(.025,.024,1);let M=zh(1,1.15),x=[zh(3,.95),zh(9,.85)],S=[pl(7),pl(11),pl(15)],I=[],L=[];function A(Z,$,k,H,D,it,ot,E,w=0){for(let F=0;F<$;F++){let Q=function(st,gt){let St=Math.sin(st*Math.PI*.8)+.1*Math.pow(st,2),bt=j?Ft((st-.7)/.3):0,vt=.004*Math.max(0,1-Math.abs(gt)/.2)+.3*P*Math.sin(.25)*bt+(1+.15*bt)*(.026+.046*St)*H*(1-w*Math.pow(st,3)),ht=b+gt*(.54+.44*Math.sin(st*2.1))+.2*Math.sin(st*3+F)*st,Et=H<.9?.55:1,wt=((.0014+.0075*st*st)*Math.sin(st*22+F*1.3+gt*4)*Math.pow(Math.abs(gt),1.3)+.0018*Math.sin(gt*9+st*14+F))*Et;return[P*st-.01*Math.pow(Math.abs(gt),2)+.006*Math.cos(gt*6+F)*st*st,Math.max(-.027,(vt+wt)*Math.cos(ht)+.04*Math.sin(Math.PI*st*.88)+.003*Math.sin(st*5+F)),(vt+wt)*Math.sin(ht)]},B=be(a,Z+F,.015,0,0);E.push(B);let b=F*Pt/$+D,P=k+.014*Math.sin(F*7.3),j=Z==="leaf";I.push({leaf:B,a:b,spread:H*.45});let q=[],Y=[],J=[];j&&Math.cos(b)>-.3&&L.push({leaf:B,point:new U(...Q(.8,.38))});let dt=16,tt=10;for(let st=0;st<=dt;st++)for(let gt=0;gt<=tt;gt++){let St=st/dt,bt=(gt-tt/2)/(tt/2);if(q.push(...Q(St,bt)),J.push(gt/tt,1-St),st&&gt){let ut=st*(tt+1)+gt;Y.push(ut-tt-2,ut-tt-1,ut,ut-tt-2,ut,ut-1)}}let nt=new ie;nt.setAttribute("uv",new Ut(J,2)),nt.setIndex(Y),nt.setAttribute("position",new Ut(q,3)),nt.computeVertexNormals(),fe(B,nt,it[F%it.length]);for(let st=0;st<ot;st++){let gt=.26+st/Math.max(1,ot)*.56,St=(st%2?1:-1)*(.12+st%3*.17),bt=Q(gt,St),ut=Q(Math.min(.95,gt+.13),St*.72),vt=Xt(B,.048,.011,.024,h,(bt[0]+ut[0])*.5,bt[1]*.89,bt[2]*.89,7,5);if(vt.rotation.x=b,st%2===0){let ht=ut[0]-bt[0],Et=(ut[1]-bt[1])*.9,wt=(ut[2]-bt[2])*.9,Ht=Dt(B,Math.hypot(ht,Et,wt),.005,.006,.001,u,(bt[0]+ut[0])*.5,bt[1]*.9,bt[2]*.9,1);Ht.rotation.z=Math.atan2(Et,ht),Ht.rotation.y=-Math.atan2(wt,ht)}else It(B,[bt[0],bt[1]*.89,bt[2]*.89],[bt[0]+.022,bt[1]*.89,bt[2]*.89],.0034,p,6),Xt(B,.0048,.0036,.0045,f,bt[0]+.009,bt[1]*.88,bt[2]*.88,5,3);Xt(B,.0028,.0018,.0026,_,ut[0],ut[1]*.89,ut[2]*.89,4,3)}}}let z=n.budLeaves=[];A("budLeaf",5,.175,.34,.4,[M],1,z,.25);let C=n.heartLeaves=[];A("heartLeaf",7,.238,.56,.24,x,2,C,.12);let R=n.midLeaves=[];A("midLeaf",9,.278,.74,.18,x,4,R,.06),A("leaf",10,.314,1.07,0,S,4,o,0);let O=r("seasoningBits",a);for(let Z=0;Z<24;Z++){let $=Z*2.38,k=.22+.64*(Z*13%23)/23,H=.028+.045*Math.sin(k*Math.PI*.86)-.01*k*k,D=Math.max(-.02,.04*Math.sin(Math.PI*k*.88)+H*Math.cos($)),it=H*Math.sin($);if(Z%4===0)It(O,[k*.31+.016,D,it],[k*.31+.038,D+.004,it+.005],.0034,p,6);else if(Z%4===2){let ot=Dt(O,.034,.0055,.0065,.0012,u,k*.31+.026,D*1.01,it*1.01,1);ot.rotation.y=-$*.25,ot.rotation.z=.15*Math.cos($)}else Xt(O,.0065,.0045,.0055,h,k*.31+.02,D*1.02,it*1.02,6,4)}let V=Tt("#6e2a14",{roughness:.72,transparent:!0,opacity:.6,depthWrite:!1});for(let[Z,$,k]of[[.025,.04,.036],[.072,-.043,.044],[-.01,-.012,.032]]){let H=Mt(e,k,k,.002,V,Z,.001,$,18),D=H.geometry.attributes.position;for(let it=0;it<D.count;it++){let ot=D.getX(it),E=D.getZ(it),w=Math.atan2(E,ot),F=.93+.12*Math.cos(3*w+k*90)+.05*Math.sin(5*w);D.setXYZ(it,ot*F,D.getY(it),E*F)}H.geometry.computeVertexNormals(),H.scale.z=.7}let K=1.6,W=9.8;function T(Z){if(Z<.15)return-.3*Ft(mt(Z,0,.15));if(Z<.55)return-.3+1.9*Ue(mt(Z,.15,.55));let $=mt(Z,.55,.95);return 1.6*yn($,3,5)*(1-Ft($))}function X(Z){a.rotation.y=T(Z);let $=Ue(mt(Z,.16,.54))*(1-Ft(mt(Z,.54,.9)));for(let{leaf:k,a:H,spread:D}of I){let it=Math.cos(H),ot=Math.sin(H),E=$*D*(it<0?.2:1);k.rotation.z=E*Math.max(0,it),k.rotation.y=-E*(it<0&&Math.abs(ot)<.25?.35:ot)}}let lt=Array.from({length:14},(Z,$)=>{let k=be(e,"flake"+$,0,.003,0),H=h.clone();return H.transparent=!0,H.depthWrite=!1,Xt(k,.0085,.0045,.007,H,0,0,0,7,4),k.visible=!1,{g:k,material:H,onset:.21+$*.009,fadeEnd:.9+$*.0036}}),rt=s(K,(Z,$)=>{X($);for(let k of lt){let{g:H,material:D,onset:it,fadeEnd:ot,origin:E,velocity:w,impact:F,rebound:B}=k;if(H.visible=!!E&&$>=it&&$<ot,D.opacity=H.visible?1-Ft(mt($,.85,ot)):0,!H.visible)continue;let b=($-it)*K,P=Math.max(0,b-F),j=Math.min(P,2*B/W),Y=Math.min(b,F)+.28*j;H.position.copy(E).addScaledVector(w,Y);let Q=P>0&&j>=2*B/W?1:0;H.scale.set(1+.35*Q,1-.68*Q,1+.35*Q),H.position.y=P>0?.00225*H.scale.y+B*j-.5*W*j**2:E.y+w.y*b-.5*W*b**2}});return lt.forEach((Z,$)=>{let{point:k,leaf:H}=L[$%L.length];function D(E){return X(E),t.updateMatrixWorld(!0),e.worldToLocal(k.clone().applyMatrix4(H.matrixWorld))}let it=1e-4;Z.origin=D(Z.onset),Z.velocity=D(Z.onset+it).sub(Z.origin).divideScalar(it*K),Z.velocity.y+=.56+.08*($%4);let ot=Z.velocity.y;Z.impact=(ot+Math.sqrt(ot*ot+2*W*(Z.origin.y-.00225)))/W,Z.rebound=.28*(W*Z.impact-ot)}),rt.update(0),rt}function up(i={}){let{stage:t,part:e,finish:n}=ye("tiller",i),r=Ct("#4d7344","enamel",{age:.7,fade:.18,flatShading:!0,metalness:.36,normalScale:.35}),s=Ct("#7d7768","iron",{metalness:.55,normalScale:.42}),a=Ct("#685942","rubber",{age:.7,normalScale:.36}),o=Ct("#433c32","rubber",{normalScale:.34}),l=Ct("#8f6142","iron",{metalness:.3,normalScale:.45}),c=i.proportions!=="metric",h=e("chassis",t,0,c?.345:.325);ve(Dt(h,.35,.13,.7,.014,r,0,.055,.28,2),.14);let u=Xt(h,.37,.32,.48,"#5f6b4a",0,.04,.07,16,8);It(h,[-.36,0,0],[.36,0,0],.058,s,16);for(let W of[-.15,.15])It(h,[W,-.005,.58],[W,.01,.72],.017,s,10);de(h,[[-.15,.006,.705],[-.12,-.052,.725],[.12,-.052,.725],[.15,.006,.705]],.016,s,12,8);let p=e("engine",h,0,c?.28:.19,c?.46:.6);c&&p.scale.set(1.22,1.25,1.12),ve(Dt(p,.34,.27,.41,.015,o,0,.075,.02,2),.12),Dt(p,.356,.217,.383,.004,"#2b2822",0,.071,.01,1);for(let W=0;W<6;W++)Dt(p,.4,.014,.39,.004,s,0,-.024+W*.036,.01,1);let f=Dt(p,.4,.145,.44,.032,r,0,.272,.012,3);ve(f,.12),Mt(p,.056,.064,.026,s,0,.356,.05,8),Dt(p,.22,.085,.17,.014,s,0,.296,-.12,2);let _=e("radiator",p,0,.12,.305);ve(Dt(_,.4,.375,.2,.016,r,0,0,0,3),.1),Mt(_,.05,.05,.04,s,0,.201,0,12),Dt(_,.365,.325,.022,.005,s,0,-.006,.098,2),we(_,.325,.285,.016,"#2b2822",0,-.006,.1),Mt(_,.115,.115,.014,"#1c1a16",0,-.006,.104,20).rotation.x=Math.PI/2;for(let W=0;W<8;W++)we(_,.01,.282,.01,s,(W-3.5)*.041,-.006,.112);for(let W=0;W<9;W++)we(_,.32,.009,.008,"#7b7160",0,(W-4)*.032,.114);for(let W of[-.162,.162])for(let T of[-.148,.148])Mt(_,.01,.01,.012,s,W,T,.11,6).rotation.x=Math.PI/2;let d=e("flywheel",p,.295,.068,.045);d.rotation.y=Math.PI/2,pe(d,.25,.028,s,0,0,0,32,10);for(let W=0;W<6;W++){let T=W*Pt/6;It(d,[0,0,0],[.244*Math.cos(T),.244*Math.sin(T),0],.018,s,8,.013)}Mt(d,.06,.06,.074,l,0,0,0,16).rotation.x=Math.PI/2,Mt(d,.028,.028,.092,s,0,0,0,6).rotation.x=Math.PI/2;let v=e("belt",p,d.position.x,d.position.y,d.position.z),m=(.075-p.position.z)/p.scale.z-d.position.z,g=.25*.9,y=.086,M=.12,x=Math.hypot(M,m),S=Math.atan2(M,-m),I=Math.asin((g-y)/x),L=Mt(v,y,y,.07,s,.031,M,m,18);L.rotation.z=Math.PI/2;let A=pe(v,g,.011,s,.036,0,0,36,6);A.rotation.y=Math.PI/2;for(let W of[.033,.055]){let T=[];for(let[rt,Z,$,k,H]of[[0,0,g,S-I,Math.PI+S+I],[M,m,y,Math.PI+S+I,Pt+S-I]])for(let D=0;D<=14;D++){let it=k+(H-k)*D/14;T.push(new U(W,rt+$*Math.cos(it),Z+$*Math.sin(it)))}let X=new Qi;T.forEach((rt,Z)=>X.add(new Di(rt,T[(Z+1)%T.length])));let lt=new Wt(new Vn(X,72,.008,6,!0),o);lt.castShadow=!0,v.add(lt)}let z=e("exhaust",p,.148,.18,-.185);de(z,[[0,.02,.04],[0,.09,0],[0,.16,-.01]],.036,s,10,12),Mt(z,.042,.046,.28,s,0,.2,-.01,18),Mt(z,.046,.048,.1,l,0,.18,-.01,18),pe(z,.039,.005,s,0,.34,-.01,20,8).rotation.x=Math.PI/2,Mt(z,.034,.034,.012,"#191714",0,.338,-.01,18),c&&(z.scale.y=1.24);let C=e("exhaustCap",z,0,.35,-.038);Mt(C,.024,.062,.028,s,0,.018,.028,16),Dt(C,.014,.012,.038,.002,s,0,-.002,.018,1);for(let W of[-1,1])It(C,[W*.022,-.01,.028],[W*.022,.012,.028],.005,s,6);let R=e("handlebars",h,0,.108,-.01);c&&R.scale.set(1.02,1.06,.82);for(let W of[-1,1]){let T=[[W*.12,0,0],[W*.18,.12,-.28],[W*.245,.35,-.72],[W*.281,.63,-1.16],[W*.293,.7,-1.33]];de(R,T,.028,r,24,10),It(R,T.at(-1),[W*.298,.73,-1.43],.036,o,16);for(let lt=0;lt<4;lt++)pe(R,.036,.004,o,W*(.294+lt*.001),.708+lt*.007,-1.35-lt*.022,16,6).rotation.x=1.25;Dt(R,.044,.044,.048,.006,s,W*.282,.63,-1.18,2),It(R,[W*.282,.618,-1.18],[W*.29,.57,-1.38],.012,s,8),de(R,[[W*.282,.612,-1.18],[W*.25,.36,-.93],[W*.18,.16,-.45],[W*.13,.04,-.1]],.006,o,16,6);let X=Dt(R,.058,.078,.6,.008,r,W*.176,.185,-.39,2);X.rotation.x=.46,X.rotation.y=-W*.12}if(It(R,[-.195,.225,-.46],[.195,.225,-.46],.015,r,10),It(R,[0,.077,-.21],[0,.36,-.34],.01,s,10),Xt(R,.048,.048,.048,o,0,.36,-.34,14,8),c){let W=Xt(h,.42,.33,.64,r,0,.26,-.04,18,10);W.rotation.x=-.27,It(h,[.08,.36,-.12],[.1,.65,-.3],.011,s,10),Dt(h,.042,.054,.032,.008,"#b2553a",.1,.65,-.3,2)}for(let[W,T]of[["L",-1],["R",1]]){let X=e("wheel"+W,t,T*(c?.358:.342),c?.395:.3155);X.rotation.y=Math.PI/2,X.scale.set(c?1.38:1.12,c?1.38:1.12,c?1.14:1);let lt=he(X,[[.142,-.072],[.176,-.095],[.25,-.092],[.274,-.066],[.278,.066],[.25,.092],[.176,.095],[.142,.072]],o,32);lt.rotation.x=Math.PI/2,Mt(X,.154,.154,.044,r,0,0,0,28).rotation.x=Math.PI/2,pe(X,.164,.022,r,0,0,T*.014,28,8),Mt(X,.074,.084,.114,r,0,0,0,8).rotation.x=Math.PI/2;for(let rt=0;rt<6;rt++){let Z=rt*Pt/6;Mt(X,.013,.013,.026,s,.106*Math.cos(Z),.106*Math.sin(Z),T*.028,6).rotation.x=Math.PI/2}for(let rt=0;rt<16;rt++){let Z=rt*Pt/16,$=rt%2?1:-1,k=Dt(X,.042,.016,.092,.005,a,.27*Math.sin(Z),.27*Math.cos(Z),$*.036,2);k.rotation.z=-Z,k.rotateY($*.48)}}let O=[];for(let W=0;W<6;W++){let T=be(z,"puff"+W,0,.35),X=Tt(["#2e2b27","#47433c","#605b53","#787369","#8f8a80","#3a3631"][W],{transparent:!0,depthWrite:!1}),lt=W===5?.105:.04+W*.002;for(let[rt,Z,$,k]of[[0,0,0,1],[.32,.21,.09,.82],[-.25,.18,-.18,.74],[.04,.34,.23,.68]])Xt(T,lt*k,lt*k,lt*k,X,rt*lt,Z*lt,$*lt,10,7);O.push([T,X])}let V=[.2,.298,.396,.494,.592,.69],K=p.position.y;return n(2.5,(W,T)=>{let X=mt(T,.08,.2),lt=mt(T,.2,.69),rt=mt(T,.69,.85),Z=Pt*4*(.06*X**2+.49*lt+.16*(rt-.5*rt**2))/.63;d.rotation.z=(T<.85?Z:0)-.6*jt(mt(T,0,.08));let $=X*(1-rt);p.position.y=K+.004*$*Ie(T,35),R.rotation.x=.02*$*Ie(T,35);let k=V.reduce((D,it)=>D+jt(mt(T,it,it+.048)),0);p.rotation.x=.02*k;let H=mt(T,.69,.88);h.rotation.x=.05*Ft(mt(T,.68,.69))*yn(H,2,5)*(1-Ft(H)),C.rotation.x=-.5*k,O.forEach(([D,it],ot)=>{let E=mt(T,V[ot],V[ot]+.24);D.visible=E>0&&E<1,it.opacity=D.visible?.7*(1-E):0,D.visible&&(D.position.set(.12*E,.344+E*(ot===5?.49:.31),-.01),D.scale.setScalar((.6+.4*Math.min(1,E/.2))*(1+1.5*E)))})})}function dp(i={}){let{stage:t,part:e,finish:n}=ye("village-speaker",i),r=e("pole"),s=Ct("#a09682","concrete",{flatShading:!0,age:.45,fade:.16,normalScale:.55}),a=Ct("#87643e","timber",{normalScale:.62}),o=Ct("#a9a499","zinc",{flatShading:!0,age:.5,fade:.16,metalness:.56,normalScale:.25}),l=Ct("#8c5d3d","iron",{metalness:.35,normalScale:.5}),c=new Ne({color:"#efe9d8",roughness:.22,clearcoat:.55,clearcoatRoughness:.15}),h=i.proportions!=="metric",u=h?.208:.132,p=h?.242:.164,f=2.08,_=C=>p+(u-p)*(C/f);ve(he(r,[[.001,0],[p,0],[_(2.02),2.02],[u*.95,2.065],[u*.78,f],[.001,f]],s,18),.12),de(r,[[.045,f-.02,-.01],[.055,f+.11,-.01],[0,f+.14,-.01],[-.055,f+.11,-.01],[-.045,f-.02,-.01]],.012,l,16,8);let d=ue((C,R)=>{C.fillStyle="#e4af1f",C.fillRect(0,0,R,R),C.fillStyle="#35322b";let O=R/4;for(let V=-3;V<8;V++)C.beginPath(),C.moveTo(V*O,0),C.lineTo(V*O+O*.46,0),C.lineTo(V*O-R+O*.46,R),C.lineTo(V*O-R,R),C.fill()},512);d.wrapS=ln,d.wrapT=ui,Mt(r,_(.73)+.005,_(.31)+.005,.42,Ct(Tt("#ffffff",{map:d}),"concrete",{flatShading:!0,age:.45,normalScale:.65}),0,.52,0,18);for(let C of[.92,1.58,1.9]){let R=_(C)+.005;Mt(r,R,R,.036,l,0,C,0,24);for(let O of[-.09,.09])Mt(r,.015,.015,.018,l,O,C,R,6).rotation.x=Math.PI/2}let v=h?1.48:1.72,m=e("crossarm",r,0,v);ve(Dt(m,h?1.56:.92,.125,.165,.01,a,0,0,0,2),.15);for(let C of[-1,1]){It(m,[C*.08,-.34,0],[C*(h?.55:.36),-.034,0],.038,a,10),Mt(m,.018,.018,.02,l,C*(h?.66:.38),0,.085,6).rotation.x=Math.PI/2;for(let R=0;R<2;R++)Mt(m,.038-R*.005,.038-R*.005,.034,c,C*.27,.082+R*.034,0,20);Mt(m,.02,.02,.022,c,C*.27,.13,0,16)}let g=_(1.08)+.014,y=e("sign",r,0,1.08,g);Dt(y,.45,.24,.024,.005,l,0,0,0,2);let M=ue((C,R)=>{C.fillStyle="#c5ae80",C.fillRect(0,0,R,R),C.strokeStyle="#7b5234",C.lineWidth=16,C.strokeRect(8,8,R-16,R-16),C.fillStyle="#2e2820",C.textAlign="center",C.textBaseline="middle",C.save(),C.scale(1,1.88),C.font='bold 104px "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "NanumGothic", sans-serif',C.fillText("\uB9C8\uC744\uBC29\uC1A1",R/2,R/3.7,R*.86),C.restore(),C.fillStyle="#efe8d6";for(let O=0;O<8;O++)C.fillRect(18+O*67%(R-40),O%2?10:R-17,4+O%5,3+O%3)},512);we(y,.415,.21,.004,Ct(Tt("#ffffff",{map:M}),"enamel",{normalScale:.45}),0,0,.012);for(let C of[-.185,.185])for(let R of[-.085,.085])Mt(y,.01,.01,.008,l,C,R,.015,6).rotation.x=Math.PI/2;Dt(y,.22,.038,.018,.003,l,0,0,-.016,1);let x=[],S=[],I=[];for(let[C,R]of[["hornA",-1],["hornB",1]]){let O=R*(h?.575:.32),V=h?.132:.085,K=R<0?-.65:1.8,W=e(C,m,O,V,0);W.rotation.y=K,Dt(W,.12,.016,.09,.003,l,0,h?-.07:-.022,0,2);for(let $ of[-.052,.052])It(W,[$,h?-.065:-.018,0],[$,.138,0],.011,l,8);It(W,[-.056,.138,0],[.056,.138,0],.01,l,8);let T=be(W,"bell",0,.138);W.bell=T,x.push(T);let X=he(T,[[.034,-.105],[.064,-.082],[.06,.025],[.076,.098],[.12,.168],[.16,.216],[.166,.232],[.154,.234],[.108,.165],[.062,.092],[.034,.05]],o,8);X.material.side=oe,X.rotation.x=Math.PI/2;let lt=Mt(T,.062,.065,.166,o,0,0,-.105,16);lt.rotation.x=Math.PI/2,pe(T,.16,.006,o,0,0,.232,8,6),Mt(T,.026,.042,.075,o,0,0,.12,14).rotation.x=Math.PI/2,pe(T,.046,.007,Tt("#2c2924",{roughness:.85}),0,0,.045,20,8),Mt(T,.03,.03,.025,Tt("#3b3730",{roughness:.7}),0,0,.025,16).rotation.x=Math.PI/2;let rt=h?1.68:1.2,Z=-.2*rt;Mt(W,.016,.019,.046*rt,l,0,.138,Z+.012*rt,10).rotation.x=Math.PI/2,T.scale.set(h?1.95:1.48,h?1.84:1.48,rt),I.push([R,O+Z*Math.sin(K),V+.138,Z*Math.cos(K)]);for(let $=0;$<4;$++){let k=be(T,"soundRing"+$),H=Tt("#d9c27f",{transparent:!0,opacity:0,depthWrite:!1});pe(k,.159,.005,H,0,0,0,24,6),S.push([k,H,$])}}let L=e("cables",m),A=(C,R,O=.01)=>{let V=_(v+C)+O;return[V*Math.sin(R),C,V*Math.cos(R)]};for(let[C,R,O,V]of I){let K=C*.27;C<0?de(L,[[R,O,V],[R*.84,O-.08,V*.9],[K,.112,-.02],[K,.105,.048],[.1,.06,_(v+.06)+.018],A(-.06,.95,.016),A(-.24,1.22,.012),A(-.52,1.24,.012),A(-.78,1.24,.012)],.008,"#3a362f",32,8):de(L,[[R,O,V],[R*.9,O-.08,V-.03],[K,.112,.01],[K,.105,.045],A(-.04,1.18,.015),A(-.24,1.32,.012),A(-.52,1.34,.012),A(-.78,1.34,.012)],.008,"#3a362f",28,8)}for(let C of[-.24,-.5,-.74]){let R=v+C,O=1.28,V=_(R)+.011,K=Dt(r,.056,.022,.024,.003,l,V*Math.sin(O),R,V*Math.cos(O),1);K.rotation.y=O}let z=[.1,.22,.34,.5];return n(2,(C,R)=>{let O=z.reduce((V,K)=>V+Ue(mt(R,K,K+.018))*(1-Ft(mt(R,K+.018,K+.11))),0);m.rotation.z=.005*O;for(let V of x)V.position.z=-.012*O+.001*Ft(mt(R,.04,.08))*(1-Ft(mt(R,.08,.1))),V.scale.x=(h?1.95:1.48)*(1+.08*O),V.scale.y=(h?1.84:1.48)*(1+.08*O);S.forEach(([V,K,W])=>{let T=mt(R,z[W],z[W]+.39);V.visible=T>0&&T<1,K.opacity=V.visible?.66*(1-T):0,V.visible&&(V.position.z=.236+T*.5,V.scale.setScalar(1+T*1.55))})})}function pp(i={}){let{stage:t,part:e,finish:n}=ye("jangdok",i),r=i.proportions!=="metric",s=e("platform");s.scale.set(1.15,r?1.25:1,1.15);let a=["#847560","#92836c","#786b56","#9b8c74"].map(M=>Ct(M,"stone",{flatShading:!0,normalScale:.95})),o=Ct("#737e41","concrete",{normalScale:.85}),l=Tt("#748640",{roughness:.78});[[[-.42,-.16,.31,.26,.052,.12],[-.11,-.17,.33,.28,.055,-.08],[.22,-.15,.34,.28,.052,.07],[.49,-.14,.25,.26,.048,-.14],[-.4,.16,.29,.27,.05,-.09],[-.09,.18,.34,.28,.055,.06],[.24,.17,.32,.27,.052,-.07],[.49,.16,.24,.24,.046,.11]],[[-.39,-.14,.3,.26,.056,-.06],[-.08,-.15,.32,.27,.058,.08],[.24,-.14,.33,.28,.056,-.05],[.47,-.12,.23,.25,.05,.1],[-.37,.14,.28,.26,.054,.07],[-.06,.16,.33,.28,.058,-.05],[.25,.15,.31,.26,.054,.08],[.47,.14,.21,.22,.048,-.12]]].forEach((M,x)=>{M.forEach(([S,I,L,A,z,C],R)=>{let V=new Ze;for(let rt=0;rt<8;rt++){let Z=rt*Pt/8,$=1+.11*Math.sin(rt*3.1+R*2.7+x*4.1)+.06*Math.cos(rt*5.3+R),k=L*.56*$*Math.cos(Z),H=A*.68*$*Math.sin(Z);rt===0?V.moveTo(k,H):V.lineTo(k,H)}V.closePath();let K=new $e(V,{depth:z,bevelEnabled:!0,bevelThickness:.009,bevelSize:.007,bevelSegments:1,curveSegments:1});K.rotateX(-Math.PI/2);let W=fe(s,K,a[(R+x*2)%4],S*1.1,.014+x*.064,I*1.6);W.rotation.y=C;let T=W.geometry.attributes.position,X=W.geometry.attributes.uv,lt=W.geometry.attributes.normal;for(let rt=0;rt<T.count;rt++){let Z=T.getX(rt),$=T.getY(rt),k=T.getZ(rt);T.setY(rt,$+.005*Math.sin(Z*14+k*11+R))}W.geometry.computeVertexNormals();for(let rt=0;rt<T.count;rt++){let Z=Math.abs(lt.getY(rt))>.62,$=Math.abs(lt.getZ(rt))>.58;X.setXY(rt,.5+(Z||$?T.getX(rt):T.getZ(rt))*2.5,.48+(Z?T.getZ(rt):T.getY(rt))*2.5)}ve(W,.15)})});for(let[M,x,S,I,L]of[[-.24,.068,.24,.09,.06],[.08,.066,.26,.11,.05],[.35,.068,.22,.08,.06],[-.46,.058,.02,.08,.09]])Xt(s,I,.024,L,o,M,x,S,10,5);for(let[M,x]of[[-.52,-.22],[-.5,.2],[.5,.22],[.48,-.2]])for(let S=0;S<6;S++){let I=S*.95;It(s,[M,.03,x],[M+.038*Math.cos(I),.115+S%3*.025,x+.038*Math.sin(I)],.0065,l,5,.001)}let h=[],u=r?[.62,.5,.34]:[.75,.55,.4],p=r?[[-.345,-.13],[.298,-.165],[.028,.275]]:[[-.3,-.125],[.285,-.15],[.02,.23]],f=r?[.31,.25,.18]:[.265,.215,.163],_=["L","M","S"],d=Ct("#9c8056","canvas",{normalScale:.55}),v,m,g;for(let M=0;M<3;M++){let x=u[M],S=f[M],[I,L]=p[M],A=e("jar"+_[M],t,I,r?.168:.116,L),z=Ct(Tt(["#4c2818","#563120","#4f2a1b"][M],{side:oe}),"glaze",{age:.38,fade:.16,flatShading:!0,clearcoat:.55,clearcoatRoughness:.48,normalScale:.18}),C=Ct(Tt(["#643d29","#6d4631","#663f2b"][M],{side:oe}),"glaze",{flatShading:!0,clearcoat:.47,clearcoatRoughness:.38,normalScale:.22}),R=z.map.image.getContext("2d"),O=z.map.image.width;for(let X=0;X<14;X++){let lt=O*(X+.25*Math.sin(3*X))/14,rt=O*.28,Z=O*(.08+.1*(.5+.5*Math.cos(X*7))),$=R.createLinearGradient(0,rt,0,rt+Z);$.addColorStop(0,"rgba(216,207,192,.25)"),$.addColorStop(1,"rgba(216,207,192,0)"),R.fillStyle=$,R.fillRect(lt,rt,2+X%4,Z)}let V=[[.02,0],[.55,.008],[.71,.06],[.86,.22],[.96,.38],[1,.6],[.98,.64],[.9,.76],[.77,.85],[.71,.88],[.74,.9],[.72,.92],[.61,.92],[.61,.86],[.64,.78]];ve(he(A,V.map(([X,lt])=>[X*S,lt*x]),z,18),.08);for(let X of[.49,.53,.73]){let lt=V.findIndex(([,D])=>D>=X),[rt,Z]=V[lt-1],[$,k]=V[lt],H=(rt+($-rt)*(X-Z)/(k-Z))*S;he(A,[[H,X*x-.004],[H+.0022,X*x],[H,X*x+.005]],z,18)}let K=e("lid"+_[M],A,0,.902*x);h.push(K);let W=he(K,[[.001,-.016*x],[.56*S,-.016*x],[.58*S,-.003*x],[.77*S,0],[.85*S,.014*x],[.8*S,.046*x],[.6*S,.082*x],[.22*S,.09*x],[.001,.09*x]],C,18),T=W.geometry.attributes.position;for(let X=0;X<T.count;X++){let lt=T.getX(X),rt=T.getY(X),Z=T.getZ(X);[1,8,14].includes(X%19)&&Math.hypot(lt,Z)>.76*S&&T.setXYZ(X,lt*.96,rt-.009,Z*.96)}if(W.geometry.computeVertexNormals(),Mt(K,.17*S,.13*S,.056*x,C,0,.108*x,0,24),M===0){let X=new Ne({color:"#1c0d07",roughness:.08,clearcoat:.55,clearcoatRoughness:.05,ior:1.45});Mt(A,.64*S,.64*S,.022*x,X,0,.76*x,0,32);let lt=Ct("#242220","stone",{flatShading:!0,normalScale:.7}),rt=Mt(A,.028,.032,.11,lt,-.03,.775*x,.02,7);rt.rotation.z=1.42,rt.rotation.y=.45;let Z=new Ne({color:"#a62014",roughness:.26,clearcoat:.5});de(A,[[.03,.778*x,-.02],[.055,.782*x,.015],[.075,.776*x,.045]],.008,Z,8,6),de(A,[[-.04,.777*x,-.05],[-.015,.781*x,-.075],[.015,.776*x,-.082]],.007,Z,8,6)}else if(M===1){let X=ue((rt,Z)=>{rt.fillStyle="#86180d",rt.fillRect(0,0,Z,Z);for(let $=0;$<9;$++)rt.strokeStyle=$%2?"rgba(175,38,16,.38)":"rgba(95,12,6,.36)",rt.lineWidth=14,rt.beginPath(),rt.arc(Z/2,Z/2,16+$*24,0,Pt),rt.stroke()},256),lt=new Ne({map:X,roughness:.18,clearcoat:.55,clearcoatRoughness:.12});Mt(A,.64*S,.64*S,.022*x,lt,0,.76*x,0,32)}else{let X=ue((rt,Z)=>{rt.fillStyle="#8c592a",rt.fillRect(0,0,Z,Z);for(let $=0;$<420;$++){let k=$*137%251/251*Z,H=$*293%251/251*Z;rt.fillStyle=$%3?"rgba(168,116,58,.45)":"rgba(96,54,22,.42)",rt.beginPath(),rt.arc(k,H,2+$%5,0,Pt),rt.fill()}},256),lt=Ct(Tt("#ffffff",{map:X}),"concrete",{normalScale:.55});Mt(A,.64*S,.64*S,.022*x,lt,0,.76*x,0,32)}if(M===0){v=e("cloth",K);let X=[],lt=[],rt=[],Z=48,$=7;for(let H=0;H<$;H++){let D=H/($-1);for(let it=0;it<Z;it++){let ot=it*Pt/Z,E=.023*Math.cos(ot*10)+.011*Math.sin(ot*16),w=[.001,.18,.23,.6,.8,.87,.895][H],F=[.075,.075,.06,.052,.032,.012,0][H],B=H===$-1?.018*x-.05+.003*Math.sin(6*ot):F*x+.002,b=S*(w+(H===$-1?.35*E:0));if(X.push(b*Math.sin(ot),B,b*Math.cos(ot)),rt.push(it/Z,D),H){let P=H*Z+it,j=H*Z+(it+1)%Z;lt.push(P-Z,P,j,j,j-Z,P-Z)}}}let k=new ie;k.setAttribute("uv",new Ut(rt,2)),k.setAttribute("position",new Ut(X,3)),m=k.attributes.position,g=m.array.slice(),k.setIndex(lt),k.computeVertexNormals(),fe(v,k,Ct(Tt("#d9cfb4",{side:oe,flatShading:!1}),"canvas",{normalScale:.35})),pe(v,S*.858,.0095,d,0,-.016,0,40,10).rotation.x=Math.PI/2,Xt(v,.017,.014,.015,d,.078,-.016,.206,8,6);for(let H of[-1,1])de(v,[[.078,-.016,.202],[.078+H*.046,.01,.218],[.076+H*.058,-.024,.222],[.078,-.018,.208],[.082+H*.028,-.096,.234],[.086+H*.038,-.178,.244]],.0085,d,16,8)}}let y=h.map(M=>M.position.y);return n(2,(M,x,S,I)=>{h.forEach((A,z)=>{let C=[.27,.16,.06][z],R=[.64,.71,.78][z],O=Ue(mt(x,C,C+.13))*(1-Ts(mt(x,C+.13,R))),V=jt(mt(x,R,R+.078)),K=jt(mt(x,R+.078,R+.132));A.position.y=y[z]+[.18,.13,.09][z]*O+.012*V+.004*K,A.rotation.x=.2*O*Ie(x+z*.21,2.4)+.035*V,A.rotation.z=.13*O*Ie(x+z*.31,3.2)-.02*K-.015*jt(mt(x,C-.045,C));let W=.04*jt(mt(x,R,R+.04));A.scale.set(1+W/2,1-W,1+W/2)});let L=v.children[0].geometry.attributes.uv;for(let A=0;A<m.count;A++){let z=Math.max(0,2*L.getY(A)-1),C=I*.006*z*Ie(M,.2)*Math.cos(L.getX(A)*Pt);m.setX(A,g[3*A]+C)}m.needsUpdate=!0})}function fp(i={}){let{stage:t,part:e,finish:n}=ye("darai",i),r=e("basin"),s=e("rim",r),a=e("dustPuffs",t);i.proportions==="metric"&&t.scale.set(.4/.412,1,.4/.412);let o=ue((y,M)=>{let x=M,S=M;y.fillStyle="#bd3128",y.fillRect(0,0,x,S);let I=y.createLinearGradient(0,0,0,S);I.addColorStop(0,"rgba(92,48,36,.38)"),I.addColorStop(.24,"rgba(189,49,40,0)"),I.addColorStop(.45,"rgba(220,165,140,.14)"),I.addColorStop(.6,"rgba(189,49,40,0)"),I.addColorStop(1,"rgba(107,90,67,.35)"),y.fillStyle=I,y.fillRect(0,0,x,S);let L=A=>A-Math.floor(A);for(let A=0;A<2200;A++){let z=L(Math.sin(A*17.7)*43873)*x,C=L(Math.sin(A*7.3+.2)*6313),R=Math.sin(z/x*Pt*4)*.003*S+Math.cos(z/x*Pt*9)*.002*S,O=S*.25+R+(C-.5)*S*.018;Math.sin(z*.04)+C<-.35||(y.fillStyle=A%4?"rgba(218,184,168,.36)":"rgba(235,208,194,.52)",y.fillRect(z,O,1.5+A%2,1.5+A%2))}for(let A=0;A<360;A++){let z=L(Math.sin(A*31.1)*19381)*x,C=(.1+.86*L(Math.sin(A*13.7)*8219))*S,R=10+L(Math.sin(A*5.9)*4311)*44,O=L(Math.sin(A*23.3)*9913)*Pt;y.strokeStyle=A%3?"rgba(232,188,168,.28)":"rgba(155,48,38,.22)",y.lineWidth=.8+A%2*.5,y.beginPath(),y.moveTo(z,C),y.lineTo(z+Math.cos(O)*R,C+Math.sin(O)*R*.5),y.stroke()}},1024),l=Ct(Tt("#ffffff",{map:o,side:oe,flatShading:!1}),"rubber",{age:.5,fade:.18,normalScale:.16}),c=Ct(Tt("#bf332a",{side:oe,flatShading:!1}),"rubber",{age:.4,fade:.18,normalScale:.18});function h(y,M=!1){let x=y.geometry.attributes.position;for(let S=0;S<x.count;S++){let I=x.getX(S),L=x.getY(S),A=x.getZ(S),z=Math.atan2(I,A),C=Math.pow(Math.max(0,L)/.3,2),R=C*(.01*Math.cos(3*z+.65)+.007*Math.sin(5*z)),O=I*(1+R),V=L+C*(.0045*Math.sin(z*3)+.0025*Math.cos(z*5)),K=A*(1+R),W=Math.exp(-Math.pow(z-2.4,2)/.09)*C*.018;if(V-=W,M){let T=Math.hypot(I,A);S%11>=2&&S%11<=5&&(O+=.004*Math.cos(16*z)*Math.sin(z),K+=.004*Math.cos(16*z)*Math.cos(z));let X=Math.exp(-((z-.62)**2/.025+(L-.095)**2/.0012))*(T>.28?1:0);O-=Math.sin(z)*X*.014,K-=Math.cos(z)*X*.014}x.setXYZ(S,O,V,K)}y.geometry.computeVertexNormals(),ve(y,.08)}h(he(r,[[.001,0],[.264,0],[.282,.009],[.293,.035],[.373,.265],[.389,.285],[.367,.28],[.352,.251],[.275,.047],[.26,.027],[.001,.026]],l,48),!0),h(he(s,[[.369,.27],[.391,.265],[.412,.277],[.412,.301],[.394,.31],[.372,.306],[.364,.288],[.368,.276]],c,48),!1);for(let y of[.252,.165]){let M=pe(r,y,.0055,c,0,.003,0,48,8);M.rotation.x=Math.PI/2}for(let y=0;y<8;y++){let M=y*Pt/8;It(r,[.03*Math.sin(M),.002,.03*Math.cos(M)],[.25*Math.sin(M),.002,.25*Math.cos(M)],.004,c,6)}Mt(r,.022,.024,.005,c,0,.002,0,16);let u=[];for(let y=0;y<4;y++){let M=be(a,"dust"+y,0,.027),x=Tt("#bdac8e",{transparent:!0,depthWrite:!1});for(let[S,I,L,A]of[[0,0,0,.095],[.04,.02,.02,.065],[-.035,.015,-.02,.06]])Xt(M,A,A*.58,A*.8,x,S,I,L,10,6);u.push([M,x])}r.updateMatrixWorld(!0);let p=[];r.traverse(y=>{if(!y.isMesh)return;let M=y.geometry.attributes.position;for(let x=0;x<M.count;x++)p.push(new U().fromBufferAttribute(M,x).applyMatrix4(y.matrixWorld))});let f=Math.min(...p.map(y=>y.y)),_=new U(0,1,0),d=new U(0,0,1),v=new sn,m=new sn,g=new U;return n(2.5,(y,M)=>{let x=mt(M,.19,.8),S=1.2*Ft(mt(M,.07,.23))*(1-x)-.07*jt(mt(M,0,.07)),I=Pt*5*Ts(x);v.setFromAxisAngle(_,I),m.setFromAxisAngle(d,S),r.quaternion.copy(v).multiply(m).multiply(v.invert());let L=.1*jt(mt(M,.8,.832));if(r.scale.set(1+L/2,1-L,1+L/2),S||L){g.copy(_).applyQuaternion(v.copy(r.quaternion).invert()).multiply(r.scale);let A=1/0;for(let z of p)A=Math.min(A,g.dot(z));r.position.y=f-A}u.forEach(([A,z],C)=>{let R=mt(M,.8+C*.008,.925+C*.008);if(A.visible=R>0&&R<1,z.opacity=A.visible?.6*(1-R):0,!A.visible)return;let O=C*Pt/4+.3;A.position.set((.32+.16*R)*Math.sin(O),.027+.06*R,(.32+.16*R)*Math.cos(O)),A.scale.setScalar(.5+R)})})}function mp(i={}){let{stage:t,parts:e,part:n,finish:r}=ye("crt-tv",i),s=Ct("#966443","veneer",{age:.62,fade:.16,flatShading:!0,normalScale:.24});for(let Z of[s.map,s.normalMap,s.bumpMap,s.roughnessMap])Z.center.set(.5,.5),Z.rotation=Math.PI/2,Z.repeat.set(3,3);let a=Ct("#aa967b","enamel",{metalness:.36,normalScale:.28}),o=Ct("#3d3a31","bakelite",{normalScale:.25}),l=Ct("#bbb7aa","zinc",{metalness:.7,normalScale:.25}),c=Ct("#7d7a72","zinc",{metalness:.62,normalScale:.28}),h=n("cabinet");i.proportions!=="metric"&&(h.scale.y=1.145),ve(Dt(h,.7,.53,.478,.016,s,0,.44,-.012,3),.06),Dt(h,.55,.36,.014,.004,"#6d523c",0,.438,-.255,2);for(let Z=0;Z<14;Z++)we(h,.012,.072,.004,"#3e362c",(Z-6.5)*.029,.531,-.263);for(let Z of[-.035,.035])Mt(h,.005,.005,.008,l,Z,.31,-.264,8).rotation.x=Math.PI/2;Mt(h,.012,.012,.014,o,-.16,.3,-.264,10).rotation.x=Math.PI/2;let u=n("internals",h,0,.44,-.02),p=Mt(u,.045,.165,.22,Tt("#3b3e42",{roughness:.45}),-.077,0,-.06,24);p.rotation.x=Math.PI/2;let f=Mt(u,.055,.065,.065,Tt("#9e542a",{metalness:.45,roughness:.38}),-.077,0,-.15,20);f.rotation.x=Math.PI/2,Dt(u,.38,.012,.22,.003,Tt("#346b46",{roughness:.55}),.02,-.14,-.04,1);for(let[Z,$,k]of[[.12,-.08,.06],[.06,-.02,.045],[.16,.02,.055]])Mt(u,.016,.016,k,l,Z,-.14+k/2,$,12);Mt(u,.045,.022,.03,Tt("#262420",{roughness:.85}),.246,-.11,.2,18).rotation.x=Math.PI/2;let _=e.legs=[];for(let Z of[-1,1])for(let $ of[-1,1]){let k=be(h,"leg"+_.length,Z*.256,.191,$*.17);It(k,[0,0,0],[Z*.038,-.172,$*.027],.034,s,14,.021),It(k,[Z*.033,-.152,$*.023],[Z*.04,-.19,$*.029],.024,o,14,.021),_.push(k)}let d=n("screen",h,-.077,.445,.247);Dt(h,.516,.442,.024,.008,a,-.077,.445,.232,2),Dt(h,.472,.396,.02,.008,Tt("#786954",{roughness:.52}),-.077,.445,.236,2);let v=[],m=[],g=[[.257,.222,.002],[.244,.208,.014],[.232,.192,.021],[.226,.186,.024]],y=48;for(let Z=0;Z<g.length;Z++){let[$,k,H]=g[Z];for(let D=0;D<y;D++){let it=D*Pt/y,ot=Math.cos(it),E=Math.sin(it);if(v.push($*Math.sign(ot)*Math.pow(Math.abs(ot),.31),k*Math.sign(E)*Math.pow(Math.abs(E),.31),H),Z){let w=(Z-1)*y+D,F=(Z-1)*y+(D+1)%y;m.push(w,F,F+y,w,F+y,w+y)}}}let M=new ie;M.setAttribute("position",new Ut(v,3)),M.setIndex(m),M.computeVertexNormals(),fe(d,M,Tt("#93836b",{side:oe,metalness:.18,roughness:.52}),0,0,-.01);let x=ue(()=>{},64);x.magFilter=pn,x.minFilter=rn,x.wrapT=ln;let S=x.image.getContext("2d"),I=S.createImageData(64,64),L="",A=new Ne({color:"#cbfff0",map:x,emissive:"#7cdcd0",emissiveMap:x,emissiveIntensity:.52,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.06,ior:1.52,envMapIntensity:1.6}),z=[],C=[],R=[],O=48;for(let Z=0;Z<6;Z++){let $=[.001,.32,.58,.78,.92,1][Z];for(let k=0;k<O;k++){let H=Pt*k/O,D=Math.cos(H),it=Math.sin(H),ot=Math.sign(D)*Math.pow(Math.abs(D),.4)*$,E=Math.sign(it)*Math.pow(Math.abs(it),.4)*$;if(z.push(ot*.231,E*.19,.01+.032*(1-$*$)),C.push((ot+1)/2,(E+1)/2),Z){let w=(Z-1)*O+k,F=(Z-1)*O+(k+1)%O;R.push(w,w+O,F+O,w,F+O,F)}}}let V=new ie;V.setAttribute("position",new Ut(z,3)),V.setAttribute("uv",new Ut(C,2)),V.setIndex(R),V.computeVertexNormals(),fe(d,V,A),Dt(h,.118,.436,.022,.005,a,.245,.446,.232,2);let K=[];for(let[Z,$]of[["A",.596],["B",.503]]){let k=n("dial"+Z,h,.246,$,.247);Mt(k,.041,.044,.022,o,0,0,0,24).rotation.x=Math.PI/2,Mt(k,.035,.037,.02,"#bdb096",0,0,.015,24).rotation.x=Math.PI/2,Dt(k,.013,.054,.014,.003,"#7a6b5b",0,0,.028,2).rotation.z=-.55,K.push(k)}for(let Z of[.596,.503])for(let $=0;$<11;$++){let k=($/10*1.55-.775)*Math.PI,H=we(h,.0025,.0075,.002,"#4e4334",.246+.046*Math.sin(k),Z+.046*Math.cos(k),.245);H.rotation.z=-k}let W=n("buttons",h,.244,.421,.249);Dt(W,.094,.025,.008,.002,o,0,0,-.004,1);for(let Z=0;Z<4;Z++)Dt(W,.017,.019,.015,.003,"#dfd3b8",(Z-1.5)*.022,0,.002,2);Dt(h,.098,.124,.01,.003,o,.246,.332,.249,2);for(let Z=0;Z<9;Z++)we(h,.094,.0042,.014,"#8c7f69",.246,.276+Z*.014,.255);for(let Z=0;Z<4;Z++){let $=Z%2?.294:.197,k=Z<2?.642:.454;Mt(h,.0045,.0045,.006,l,$,k,.246,10).rotation.x=Math.PI/2}let T=Mt(h,.048,.068,.034,c,0,.718,-.015,4);T.rotation.y=Math.PI/4,T.scale.set(1.45,1,1),Dt(h,.128,.01,.092,.003,c,0,.704,-.015,2);for(let Z of[-.052,.052])for(let $ of[-.034,.034])Mt(h,.004,.004,.008,o,Z,.711,$-.015,8);let X=[];for(let[Z,$]of[["L",-1],["R",1]]){let k=n("antenna"+Z,h,$*.032,.732,-.014),H=be(k,"middle",$*.052,.082,-.01),D=be(H,"tip",$*.04,.064,-.008);It(k,[0,0,0],[$*.052,.082,-.01],.01,l,12,.008),It(H,[0,0,0],[$*.04,.064,-.008],.0065,l,12,.0052),It(D,[0,0,0],[$*.032,.052,-.006],.004,l,10,.0032),Xt(D,.014,.014,.014,l,$*.032,.052,-.006,10,6),X.push([k,H,D])}let lt=[];h.updateMatrixWorld(!0);for(let Z of _){let $=Z.children[1],k=$.geometry.attributes.position;for(let H=0;H<k.count;H++)lt.push(new U().fromBufferAttribute(k,H).applyMatrix4($.matrixWorld))}let rt=Math.min(...lt.map(Z=>Z.y));return r(2,(Z,$)=>{let H=.1*jt(mt($,.12,.49))-.03*jt(mt($,.49,.65))+.01*jt(mt($,.65,.77))-.008*jt(mt($,0,.12)),D=Math.sin(H),it=Math.cos(H),ot=H>=0?-.294:.294;h.rotation.z=H,h.position.x=ot*(1-it)+rt*D,h.position.y=rt-Math.min(...lt.map(b=>b.y*it+b.x*D)),X.forEach((b,P)=>b.forEach((j,q)=>{let Y=mt($,.13+q*.04,.79+q*.04);j.rotation.z=(P?1:-1)*[.1,.18,.28][q]*Math.sin(5*Math.PI*Y)*Math.exp(-3*Y)*(1-Ft(Y))})),K[0].rotation.z=.487*Ue(mt($,.515,.535))*(1-Ft(mt($,.75,.92)));let E=$>=.52&&$<.72,w=$>=.49&&$<.52;A.color.set(E?"#ffffff":"#cbfff0"),A.emissive.set(E?"#ffffff":"#7cdcd0"),x.offset.y=$>=.12&&$<.49?2*mt($,.12,.49):0;let F=Math.floor((Z+($?$*2:0))*12),B=E?"bars":w?"flash":"n"+F;if(B!==L){if(L=B,w)S.fillStyle="#f8fff3",S.fillRect(0,0,64,64);else if(E)["#bfbfbf","#bfbf00","#00bfbf","#00bf00","#bf00bf","#bf0000","#0000bf"].forEach((b,P)=>{S.fillStyle=b,S.fillRect(P*64/7,0,10,64)});else{let b=(F+1)*97321;for(let P=0;P<4096;P++){b=Math.imul(b,1664525)+1013904223>>>0;let j=(b>>>24)/255,q=P%64,Y=Math.floor(P/64),J=1-.28*((q/32-1)**2+(Y/32-1)**2),Q=(.92+.08*Math.sin((Y+F*($?9:1))*.22))*J;I.data.set([(20+j*62)*Q,(108+j*122)*Q,(102+j*114)*Q,255],P*4)}S.putImageData(I,0,0)}x.needsUpdate=!0}})}function gp(i={}){let{stage:t,part:e,finish:n}=ye("rice-cooker",i),r=e("body"),s="#e2cc98",a=Ct(s,"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),o=Ct("#7d744b","bakelite",{normalScale:.22}),l=Ct("#a49b89","zinc",{metalness:.58,normalScale:.28}),c=Ct("#936444","iron",{metalness:.3,normalScale:.45});i.proportions!=="metric"&&(r.scale.y=1.18);for(let T of[-.09,.09])for(let X of[-.07,.07])Mt(r,.02,.015,.022,o,T,.011,X,14);ve(he(r,[[.001,.018],[.131,.018],[.149,.03],[.155,.052],[.156,.177],[.15,.19],[.142,.194]],a,18),.05);let h=ue((T,X)=>{T.fillStyle="#8d887a",T.fillRect(0,0,X,X),T.strokeStyle="rgba(235,230,215,.48)",T.lineWidth=3;for(let lt of[X*.28,X*.46,X*.64])T.beginPath(),T.moveTo(X*.18,lt),T.lineTo(X*.36,lt),T.stroke(),T.beginPath(),T.moveTo(X*.68,lt),T.lineTo(X*.86,lt),T.stroke()},256),u=Tt("#ffffff",{map:h,metalness:.46,roughness:.44,side:oe});he(r,[[.143,.193],[.138,.19],[.129,.169],[.116,.057],[.089,.043],[.001,.043]],u,40);let p=ue((T,X)=>{T.fillStyle="#f6f3e8",T.fillRect(0,0,X,X);for(let lt=0;lt<2200;lt++){let rt=lt*173%509/509*X,Z=lt*311%509/509*X,$=lt%12*Pt/12;T.save(),T.translate(rt,Z),T.rotate($),T.fillStyle=lt%3?"rgba(255,255,252,.85)":"rgba(222,216,198,.62)",T.beginPath(),T.ellipse(0,0,5.2,2.5,0,0,Pt),T.fill(),T.restore()}},512),f=new Ne({map:p,bumpMap:p,bumpScale:.0028,roughness:.28,clearcoat:.55,clearcoatRoughness:.2}),_=e("riceMound",r,0,.124,0),d=Xt(_,.252,.11,.252,f,0,0,0,28,14),v=d.geometry.attributes.position;for(let T=0;T<v.count;T++){let X=v.getX(T),lt=v.getY(T),rt=v.getZ(T);lt>0&&v.setY(T,lt+.004*Math.sin(X*55)*Math.cos(rt*55))}d.geometry.computeVertexNormals();let m=e("flowerBand",r),g=ue((T,X)=>{let lt=X,rt=X;T.fillStyle=s,T.fillRect(0,0,lt,rt),T.fillStyle="#78794e",T.fillRect(0,rt*.07,lt,rt*.028),T.fillRect(0,rt*.9,lt,rt*.028),T.strokeStyle="#828152",T.lineWidth=7,T.beginPath(),T.moveTo(0,rt*.62),T.bezierCurveTo(lt*.28,rt*.74,lt*.54,rt*.48,lt,rt*.62),T.stroke();let Z=.1*r.scale.y*4/(Pt*.1572),$=(k,H,D,it)=>{T.save(),T.translate(k,H),T.scale(Z,1),T.fillStyle="#7d804c",T.beginPath(),T.ellipse(D*.95*it,D*.42,D*.24,D*.54,-.75*it,0,Pt),T.fill(),T.beginPath(),T.ellipse(-D*.88*it,D*.3,D*.2,D*.46,.65*it,0,Pt),T.fill(),T.fillStyle="#e0651c";for(let ot=0;ot<5;ot++)T.save(),T.rotate(ot*Pt/5),T.beginPath(),T.ellipse(0,-D*.5,D*.34,D*.43,0,0,Pt),T.fill(),T.restore();T.fillStyle="#dfd1a7",T.beginPath(),T.arc(0,0,D*.2,0,Pt),T.fill(),T.restore()};$(lt*.19,rt*.5,rt*.36,1),$(lt*.55,rt*.55,rt*.3,-1),$(lt*.83,rt*.49,rt*.22,1)},1024);g.wrapS=ln,g.repeat.x=4,g.offset.x=.12,he(m,[[.1566,.066],[.1572,.166]],Ct(Tt("#ffffff",{map:g}),"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),18);let y=e("lid",r,0,.188,-.144);he(y,[[.001,-.004],[.153,-.004],[.158,.004],[.154,.016],[.142,.035],[.108,.051],[.046,.058],[.001,.059]],a,18,0,0,.144),he(y,[[.152,-.008],[.158,-.006],[.159,.003],[.154,.009]],l,18,0,0,.144);let M=Tt("#bcb7aa",{metalness:.7,roughness:.28});Mt(y,.13,.13,.005,M,0,-.004,.144,36),Mt(y,.014,.014,.008,M,0,-.007,.144,12),fe(y,new fi(.134,.0055,8,36),Tt("#3a3832",{roughness:.68}),0,-.005,.144).rotation.x=Math.PI/2,Dt(y,.038,.018,.018,.003,l,0,-.002,0,2),Mt(r,.012,.012,.048,l,0,.188,-.152,12).rotation.z=Math.PI/2,Dt(y,.036,.024,.014,.003,o,0,.006,.297,2);let x=e("handle",r,0,.168,0),S=new Qi,I=(T,X)=>new U(T,X,0),L=[I(-.188,0),I(-.153,.197),I(.153,.197),I(.188,0)],A=L[0];for(let T=1;T<=2;T++){let X=L[T],lt=X.clone().addScaledVector(L[T-1].clone().sub(X).normalize(),.012),rt=X.clone().addScaledVector(L[T+1].clone().sub(X).normalize(),.012);S.add(new Di(A,lt)),S.add(new _r(lt,X,rt)),A=rt}S.add(new Di(A,L[3])),fe(x,new Vn(S,48,.012,10,!1),o);let z=Ct("#885a3e","veneer",{age:.35,normalScale:.18});Mt(x,.017,.017,.148,z,0,.197,0,16).rotation.z=Math.PI/2;for(let T of[-1,1])Dt(r,.05,.06,.012,.003,l,T*.159,.159,0,2).rotation.y=Math.PI/2,Mt(x,.014,.014,.032,o,T*.176,0,0,16).rotation.z=Math.PI/2;let C=e("vent",y,.055,.05,.12);Mt(C,.026,.028,.007,c,0,.002,0,20),Mt(C,.02,.022,.025,l,0,.014,0,20);for(let T=0;T<8;T++){let X=T*Pt/8,lt=we(C,.0038,.014,.003,"#3e3b32",.0205*Math.sin(X),.014,.0205*Math.cos(X));lt.rotation.y=X}let R=e("button",r,0,.056,.153);Dt(R,.08,.085,.016,.006,o,0,0,0,2),Dt(R,.04,.018,.018,.004,"#e6d7ae",0,-.014,.01,2);let O=e("lamp",R,0,.014,.01),V=new Ne({color:"#fa8f3b",emissive:"#f47418",emissiveIntensity:.75,roughness:.18,clearcoat:.55});Dt(O,.026,.012,.006,.002,V,0,0,0,2);let K=e("steam",C),W=[];for(let T=0;T<10;T++){let X=be(K,"wisp"+T),lt=Tt("#fff5dc",{transparent:!0,depthWrite:!1});Xt(X,.031,.042,.03,lt,0,0,0,10,6),W.push([X,lt])}return n(2,(T,X,lt,rt)=>{let Z=Ft(mt(X,.05,.16))*(1-Ft(mt(X,.46,.5)));y.position.y=.188+.004*Z*Math.abs(Ie(X,22));let $=Ue(mt(X,.53,.6)),k=mt(X,.6,.82);y.rotation.x=-.52*$*Math.max(0,yn(k,1.3,4))*(1-Ft(k));let H=mt(X,.82,.95);x.rotation.x=.12*Z*Ie(X,16)-.5*Ft(mt(X,.5,.55))*yn(H,3,5)*(1-Ft(H)),V.emissiveIntensity=.75+.34*Z*Ie(X*2,2),W.forEach(([D,it],ot)=>{let E=lt&&X>=.46&&X<.9,w=E?mt(X,.46+ot*.009,.8+ot*.009):(T*.45+ot/3)%1,F=rt;if(D.visible=w>0&&w<1&&(E||ot<3&&F>0),it.opacity=D.visible?(E?.45:.23*F)*Math.sin(Math.PI*w)*(1-.5*w):0,!D.visible)return;let B=(1+.3*Math.sin(ot*2.4))*(E?1:.48);D.position.set(.03*w*Math.sin(w*7+ot),.027+w*(E?.23:.082),.03*w*Math.cos(w*5+ot)),D.scale.setScalar(B*(.6+1.6*w))})})}function _p(i={}){let{stage:t,parts:e,part:n,finish:r}=ye("stand-fan",i),s=Ct("#8dbda2","enamel",{age:.48,fade:.18,flatShading:!0,metalness:.3,normalScale:.26}),a=Ct("#e2d6b3","bakelite",{normalScale:.22}),o=Ct("#b6b0a3","zinc",{metalness:.65,normalScale:.28}),l=Ct("#4d4941","rubber",{normalScale:.35}),c=Ct("#8c6b43","iron",{metalness:.48,normalScale:.3}),h=i.proportions!=="metric",u=n("base");ve(he(u,[[.001,.008],[.17,.008],[.19,.018],[.194,.034],[.186,.058],[.15,.08],[.052,.094],[.001,.095]],s,18),.07),he(u,[[.172,.006],[.188,.014],[.191,.021]],l,18),Mt(u,.155,.155,.006,Tt("#36332d",{metalness:.55,roughness:.6}),0,.005,0,32),Mt(u,.016,.016,.01,o,0,.003,0,6);for(let T of[.7,2.4,4,5.5])Mt(u,.018,.016,.01,l,.152*Math.cos(T),.005,.152*Math.sin(T),10);let p=e.keys=[],f=Dt(u,.17,.026,.064,.003,"#6d7e70",0,.073,.107,2);f.rotation.x=.26;for(let T=0;T<4;T++){let X=be(u,"key"+T,(T-1.5)*.04,.088,.107);Dt(X,.034,.016,.05,.003,T===0?"#d5c59c":a,0,0,0,2),X.rotation.x=.26,p.push(X)}if(h)for(let T of u.children)T.isMesh?(T.scale.x*=1.22,T.scale.z*=1.22,T.scale.y*=1.18,T.position.y*=1.18):(T.position.x*=1.18,T.position.z*=1.18,T.position.y*=1.18);let _=n("pole",u,0,h?.104:.088,-.036);Mt(_,.038,.054,.058,s,0,.028,0,28),Mt(_,.031,.035,.235,a,0,.158,0,28),Mt(_,.039,.04,.048,s,0,.268,0,24),pe(_,.039,.0035,s,0,.29,0,24,8).rotation.x=Math.PI/2,pe(_,.04,.0035,s,0,.246,0,24,8).rotation.x=Math.PI/2;let d=h?.472:.8,v=.28,m=d+.018,g=m-v;Mt(_,h?.023:.02,h?.025:.021,g,o,0,v+g/2,0,24);let y=n("head",_,0,d,0);h&&y.scale.setScalar(1.4);let M=n("tilt",y,0,.09,0),x=n("motor",M),S=he(x,[[.001,-.1],[.064,-.1],[.073,-.092],[.073,-.002],[.066,.025],[.044,.042],[.001,.044]],s,18);S.rotation.x=Math.PI/2,Mt(x,.038,.038,.04,Tt("#93542d",{metalness:.45,roughness:.45}),0,0,-.058,18).rotation.x=Math.PI/2,Mt(x,.008,.008,.042,o,0,0,.048,12).rotation.x=Math.PI/2,Mt(x,.02,.02,.012,Tt("#b4995f",{metalness:.6}),0,0,.04,16).rotation.x=Math.PI/2,Mt(x,.011,.011,.012,o,0,.066,-.06,14),Mt(x,.018,.014,.024,a,0,.08,-.06,16);for(let T=0;T<6;T++){let X=T*Pt/6;we(x,.0028,.02,.0028,a,.0155*Math.sin(X),.08,-.06+.0155*Math.cos(X)).rotation.y=X}for(let T=0;T<8;T++){let X=(T-3.5)*.32,lt=we(x,.0045,.018,.0025,"#485749",.056*Math.sin(X),.056*Math.cos(X),.016);lt.rotation.z=-X,lt.rotateX(-.38)}for(let T=0;T<10;T++){let X=T*Pt/10,lt=we(x,.0042,.018,.002,"#485749",.052*Math.sin(X),.052*Math.cos(X),-.101);lt.rotation.z=-X,lt.rotateX(.4)}let I=n("blades",M,0,0,.058),L=new Ne({color:"#e3d5a4",transparent:!0,opacity:.72,roughness:.2,clearcoat:.52,clearcoatRoughness:.16,side:oe,depthWrite:!1});for(let T=0;T<3;T++){let X=be(I,"blade"+T);X.rotation.z=T*Pt/3;let lt=new Ze;lt.moveTo(.011,.016),lt.bezierCurveTo(.022,.078,.066,.168,.01,.176),lt.bezierCurveTo(-.05,.188,-.108,.138,-.098,.104),lt.bezierCurveTo(-.082,.068,-.028,.062,-.012,.014),lt.closePath();let rt=new $e(lt,{depth:.0035,bevelEnabled:!0,bevelThickness:.001,bevelSize:.001,bevelSegments:2,curveSegments:14});fe(X,rt,L).rotation.y=.22}let A=Tt("#e3d5a4",{transparent:!0,opacity:.25,depthWrite:!1,side:oe});fe(M,new Ji(.183,32),A,0,0,.086);let z=n("guard",M,0,0,.066);for(let[T,X]of[[.198,0],[.17,.042],[.102,.06],[.184,-.028]])pe(z,T,.0023,o,0,0,X,48,8);for(let T=0;T<14;T++){let X=T*Pt/14,lt=(rt,Z)=>[rt*Math.sin(X),rt*Math.cos(X),Z];for(let[rt,Z,$,k]of[[.05,.064,.17,.042],[.17,.042,.198,0],[.198,0,.184,-.028],[.184,-.028,.058,-.046]])It(z,lt(rt,Z),lt($,k),.0028,o,6)}he(z,[[.001,.074],[.038,.073],[.044,.067],[.042,.055],[.001,.053]],s,36).rotation.x=Math.PI/2,pe(z,.041,.0021,o,0,0,.071,32,8);for(let T of[0,Math.PI/2,Math.PI,1.5*Math.PI]){let X=Dt(z,.0085,.013,.014,.0018,o,.198*Math.sin(T),.198*Math.cos(T),-.001,1);X.rotation.z=-T,Mt(z,.0032,.0032,.004,a,.201*Math.sin(T),.201*Math.cos(T),.004,8).rotation.x=Math.PI/2}let C=be(y,"tiltBracket");Mt(C,.028,.03,.04,a,0,.002,0,20),pe(C,.029,.003,o,0,-.016,0,20,8).rotation.x=Math.PI/2;for(let T of[-1,1]){de(C,[[0,.01,0],[T*.044,.014,0],[T*.08,.038,0],[T*.092,.09,0]],.009,a,16,10);let X=Mt(x,.017,.017,.038,a,T*.08,0,0,16);X.rotation.z=Math.PI/2;let lt=Mt(x,.011,.011,.012,c,T*.1,0,0,12);lt.rotation.z=Math.PI/2}let R=p[2].position.y;M.rotation.x=-.14;let O=0,V=0,K=0,W=0;return r(2,(T,X,lt)=>{let rt=Ue(mt(X,.18,.3))*(1-Ft(mt(X,.76,.95)));p[2].position.y=R-.009*Ft(mt(X,.1,.18))*(1-Ft(mt(X,.74,.85)));let Z=jt(mt(X,.3,.48)),$=jt(mt(X,.48,.62)),k=.08*(jt(mt(X,.48,.52))+jt(mt(X,.62,.66)));u.position.set(0,.05*Z+.025*$,-.02*rt),u.scale.set(1+k/2,1-k,1+k/2),y.rotation.y=.611*Ie(T,.117)+(lt?O-.611*Ie(K,.117):0),M.rotation.x=-.14+.19*Z+.1*$;let H=Ft(mt(X,.18,.88));I.rotation.z=lt?V-Pt*(4*(T-K)+7*H):W-Pt*4*T,L.opacity=.72-.37*rt,A.opacity=.25+.2*rt},T=>{O=y.rotation.y,V=I.rotation.z,K=T,W=V+Pt*4*T-Pt*7})}var Ui={cream:14207400,creamLight:14997172,grey:10133667,greyDark:7304567,blue:5219289,blueDark:3834548,wear:14270322,recess:3485478},kh=["#fbf9f2","#f6f2e6","#f1ecdc","#fdfcf8","#e9dfc4"],xn=.4,Ve=.32,Se={foot:.04,bandB:.055,lowerTop:.2,bandM:.218,upperTop:.56,rimTop:.578},vp=.12;function vm(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var jn={out:i=>1-(1-i)**3,inOut:i=>i<.5?4*i**3:1-(-2*i+2)**3/2,back:i=>1+(2.2+1)*(i-1)**3+2.2*(i-1)**2},ym=i=>Math.min(1,Math.max(0,i)),gn=(i,t,e)=>ym((i-t)/(e-t));function xm(i=.0055,t=.0024,e=.0026){let n=new ie,r=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],s=[],a=[];for(let[o,l,c]of r){s.push(o*i,l*t,c*e);let h=new U(o/i,l/t,c/e).normalize();a.push(h.x,h.y,h.z)}return n.setAttribute("position",new Ut(s,3)),n.setAttribute("normal",new Ut(a,3)),n.setIndex([0,2,4,0,4,3,0,3,5,0,5,2,1,4,2,1,3,4,1,5,3,1,2,5]),n}function yp(i={}){let t=vm(i.seed??7),e=[],n=(N,at={})=>{let ct=new cn({color:N,flatShading:!0,roughness:.82,...at});return e.push(ct),ct},r={cream:n(Ui.cream,{vertexColors:!0}),lid:n(Ui.creamLight,{vertexColors:!0}),grey:n(Ui.grey,{metalness:.45,roughness:.5}),greyDark:n(Ui.greyDark,{metalness:.4,roughness:.6}),blue:n(Ui.blue,{roughness:.55}),blueDark:n(Ui.blueDark,{roughness:.7}),wear:n(Ui.wear,{roughness:.7}),recess:n(Ui.recess,{roughness:1}),grain:new cn({color:16777215,roughness:.45,metalness:0,emissive:2761752,emissiveIntensity:.25})};e.push(r.grain);let s=N=>(e.push(N),N),a=(N,at=.05)=>{let ct=N.attributes.position,yt=ct.count,At=new Float32Array(yt*3),ft=!N.index,Rt=new U,kt=new U,Vt=new U,Gt=new U;for(let Nt=0;Nt<yt;Nt++){let Qt=1-t()*at;At.set([Qt,Qt,Qt*.985],Nt*3)}if(ft){for(let Nt=0;Nt<yt;Nt+=3)if(Rt.fromBufferAttribute(ct,Nt),kt.fromBufferAttribute(ct,Nt+1),Vt.fromBufferAttribute(ct,Nt+2),Gt.subVectors(Vt,kt).cross(Rt.clone().sub(kt)).normalize(),Math.abs(Gt.x)>.3&&Math.abs(Gt.z)>.3)for(let Qt=0;Qt<3;Qt++){let Te=.55+t()*.45;At.set([1.02*Te+(1-Te),.95*Te+(1-Te)*.98,.66*Te+(1-Te)*.96],(Nt+Qt)*3)}}return N.setAttribute("color",new dn(At,3)),N},o=(N,at,ct,yt,At=0,ft=0,Rt=0,kt)=>{let Vt=s(new Ln(N,at,ct));yt.vertexColors&&a(Vt);let Gt=new Wt(Vt,yt);return Gt.position.set(At,ft,Rt),(kt||u).add(Gt),Gt},l=(N,at,ct,yt,At,ft,Rt,kt)=>{let Vt=new Ze,Gt=N/2,Nt=ct/2;Vt.moveTo(-Gt+yt,-Nt),Vt.lineTo(Gt-yt,-Nt),Vt.lineTo(Gt,-Nt+yt),Vt.lineTo(Gt,Nt-yt),Vt.lineTo(Gt-yt,Nt),Vt.lineTo(-Gt+yt,Nt),Vt.lineTo(-Gt,Nt-yt),Vt.lineTo(-Gt,-Nt+yt),Vt.closePath();let Qt=s(new $e(Vt,{depth:at,bevelEnabled:!1}));Qt.rotateX(-Math.PI/2),At.vertexColors&&a(Qt);let Te=new Wt(Qt,At);return Te.position.y=ft,Te.name=kt||"",(Rt||u).add(Te),Te},c=(N,at,ct,yt,At=!0)=>{let ft=document.createElement("canvas");ft.width=N,ft.height=at,ct(ft.getContext("2d"),N,at);let Rt=new In(ft);return Rt.colorSpace=ze,At&&(Rt.magFilter=pn),yt&&(Rt.wrapS=Rt.wrapT=ln),e.push(Rt),Rt},h=(N,at,ct,yt,At,ft)=>{N.fillStyle=ft,N.fillRect(0,0,at,ct);for(let Rt=0;Rt<yt;Rt++){let kt=t()*at,Vt=t()*ct,Gt=t()*Math.PI,Nt=At*(.8+t()*.4);N.save(),N.translate(kt,Vt),N.rotate(Gt),N.fillStyle="rgba(80,70,50,.25)",N.beginPath(),N.ellipse(.6,.8,Nt,Nt*.45,0,0,7),N.fill(),N.fillStyle=kh[Math.floor(t()*kh.length)],N.beginPath(),N.ellipse(0,0,Nt,Nt*.45,0,0,7),N.fill(),N.fillStyle="rgba(255,255,255,.8)",N.beginPath(),N.ellipse(-Nt*.25,-Nt*.12,Nt*.35,Nt*.12,0,0,7),N.fill(),N.restore()}},u=new Ge;u.name="riceDispenser";let p=new Ge;p.name="body",u.add(p);let f={body:p};for(let[N,at]of[[-1,-1],[1,-1],[-1,1],[1,1]])l(.062,Se.foot,.062,.012,r.cream,0,p).position.set(N*(xn/2-.05),0,at*(Ve/2-.05));l(xn+.012,Se.bandB-Se.foot,Ve+.012,.02,r.grey,Se.foot,p,"bandBottom"),l(xn,Se.lowerTop-Se.bandB,Ve,.018,r.cream,Se.bandB,p,"lowerShell"),l(xn+.012,Se.bandM-Se.lowerTop,Ve+.012,.02,r.grey,Se.lowerTop,p,"bandMiddle"),l(xn,Se.upperTop-Se.bandM,Ve,.018,r.cream,Se.bandM,p,"upperShell"),l(xn+.016,Se.rimTop-Se.upperTop,Ve+.016,.022,r.grey,Se.upperTop,p,"rimTop");let _=s(new bn(.0045,.0045,.004,6));_.rotateX(Math.PI/2);for(let[N,at]of[[(Se.bandB+Se.foot)/2,.03],[(Se.lowerTop+Se.bandM)/2,.03],[(Se.upperTop+Se.rimTop)/2,.034]])for(let ct of[-1,1]){let yt=new Wt(_,r.greyDark);yt.position.set(ct*(xn/2-at),N,Ve/2+.008),p.add(yt)}o(.31,.118,.004,r.recess,0,Se.bandB+.0725,Ve/2+.001,p);let d=new Ge;d.name="spout",d.position.set(0,Se.lowerTop-.006,Ve/2-.004),p.add(d),o(.07,.01,.034,r.grey,0,0,0,d),o(.05,.012,.03,r.greyDark,0,-.01,.002,d),o(.036,.003,.022,r.recess,0,-.0165,.004,d);for(let N of[Se.bandB+.012,Se.lowerTop-.014,Se.bandM+.014,Se.upperTop-.016])for(let at of[-1,1]){let ct=o(.014+t()*.01,.008+t()*.008,.002,r.wear,at*(xn/2-.024-t()*.01),N,Ve/2+.0012,p);ct.rotation.z=(t()-.5)*.8}o(xn-.05,.002,Ve-.05,r.recess,0,Se.rimTop+.001,0,p);let v=c(128,128,(N,at,ct)=>h(N,at,ct,260,4.2,"#e6dfcb"),!0,!1);v.repeat.set(2.4,2);let m=new Wt(s(new We(xn-.07,Ve-.07)),n(16777215,{map:v,flatShading:!1}));m.rotation.x=-Math.PI/2,m.position.y=Se.rimTop+.0025,p.add(m);let g=0,y=c(512,64,(N,at,ct)=>{N.clearRect(0,0,at,ct),N.fillStyle="#4fa3d9",N.fillRect(0,6,at,4),N.fillRect(0,ct-10,at,4);let yt=(g+xn/2)/xn*at;for(let At=0,ft=26;ft<at;At++,ft+=64){if(Math.abs(ft-yt)<40)continue;let Rt=At%2?9:13,kt=ct/2;N.fillStyle="#4fa3d9";for(let Vt=0;Vt<5;Vt++){let Gt=Vt/5*Math.PI*2-Math.PI/2;N.beginPath(),N.arc(ft+Math.cos(Gt)*Rt*.8,kt+Math.sin(Gt)*Rt*.8,Rt*.55,0,7),N.fill()}N.fillStyle="#d8c9a8",N.beginPath(),N.arc(ft,kt,Rt*.32,0,7),N.fill(),N.fillStyle="#6fb6e2",N.beginPath(),N.ellipse(ft+30,kt+6,8,3.5,-.5,0,7),N.fill()}},!1,!1),M=n(16777215,{map:y,transparent:!0,flatShading:!1,roughness:.8}),x=.3,S=.06,I=new Wt(s(new We(xn-.036,S)),M);I.position.set(0,x,Ve/2+.0015),p.add(I);for(let N of[-1,1]){let at=new Wt(s(new We(Ve-.036,S)),M);at.position.set(N*(xn/2+.0015),x,0),at.rotation.y=N*Math.PI/2,p.add(at)}let L=.15,A=.03,z=.74,C=c(32,128,(N,at,ct)=>h(N,at,ct,150,4,"#d9d1bb"),!0,!1),R=new Ge;R.name="window",R.position.set(g,.335,Ve/2),p.add(R);let O=new Wt(s(new We(A,L)),n(4934212,{flatShading:!1,roughness:.3}));O.position.z=.0015,R.add(O);let V=new Wt(s(new We(A,L)),n(16777215,{map:C,flatShading:!1}));V.position.z=.002,R.add(V);let K=new Wt(s(new We(.008,L*.9)),new Li({color:16777215,transparent:!0,opacity:.22}));e.push(K.material),K.position.set(-.007,0,.0028),R.add(K);for(let[N,at,ct,yt]of[[.044,.008,0,.079],[.044,.008,0,-.079],[.007,.166,.0185,0],[.007,.166,-.0185,0]])o(N,at,.008,r.grey,ct,yt,.004,R);let W=N=>{V.scale.y=N,V.position.y=-L/2+L*N/2,C.repeat.set(1,N),C.offset.y=0};f.window=R;let T=new Ge;T.name="lever",T.position.set(0,.538,Ve/2),p.add(T),l(.13,.006,.122,.012,r.blueDark,0,T).rotation.x=Math.PI/2,T.children.at(-1).position.set(0,-.049,0);let X=new Ze;X.moveTo(0,0),X.lineTo(.042,-.01),X.lineTo(.048,-.028),X.lineTo(.048,-.07),X.lineTo(.028,-.092),X.lineTo(0,-.095),X.closePath();let lt=s(new $e(X,{depth:.1,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}));lt.rotateY(-Math.PI/2),lt.translate(.05,-.002,.008),T.add(new Wt(lt,r.blue)),f.lever=T;let rt=new Ge;rt.name="dial",rt.position.set(xn/2+.002,.43,.02),p.add(rt);let Z=new Wt(s(new bn(.036,.038,.006,12)),r.grey);Z.rotation.z=Math.PI/2,rt.add(Z);let $=new Ge;$.position.x=.006,rt.add($);let k=new Wt(s(new bn(.016,.018,.014,8)),r.blue);k.rotation.z=Math.PI/2,$.add(k),o(.008,.05,.012,r.blue,.006,0,0,$);for(let N=0;N<5;N++){let at=-.9+N*.45;o(.002,.006,.003,r.greyDark,.004,Math.cos(at)*.03,Math.sin(at)*.03,rt)}$.rotation.x=-.45,f.dial=rt;let H=new Ge;H.name="lid",H.position.set(0,Se.rimTop,-Ve/2+.01),p.add(H);let D=l(.37,.024,.29,.02,r.lid,0,H,"lidSlab");D.position.z=Ve/2-.01;let it=l(.33,.008,.25,.016,r.lid,.024,H,"lidPanel");it.position.z=Ve/2-.01;let ot=Ve/2-.02;o(.012,.03,.022,r.lid,-.045,.045,ot,H),o(.012,.03,.022,r.lid,.045,.045,ot,H),o(.104,.014,.024,r.lid,0,.062,ot,H),o(.07,.01,.016,r.lid,0,.01,Ve/2-.01+.15,H),f.lid=H;let E=new Ge;E.name="drawer",E.position.set(0,Se.bandB+.012,vp),p.add(E);let w=.29,F=.105,B=.27,b=.012,P=Ve/2-B/2,j=w-2*b-.004,q=B-2*b-.004;o(w,b,B,r.cream,0,b/2,P,E),o(w+.012,F+.012,b,r.cream,0,F/2,P+B/2,E),o(w,F,b,r.cream,0,F/2,P-B/2,E),o(b,F,B,r.cream,-w/2,F/2,P,E),o(b,F,B,r.cream,w/2,F/2,P,E);let Y=P+B/2+b/2,J=new $i([new U(-.065,0,0),new U(-.06,0,.026),new U(-.035,0,.034),new U(.035,0,.034),new U(.06,0,.026),new U(.065,0,0)]),Q=new Wt(s(new Vn(J,10,.009,6,!1)),n(Ui.cream,{flatShading:!1,roughness:.75}));Q.position.set(0,F/2,Y),Q.scale.y=1.4,E.add(Q);for(let N of[-1,1]){let at=o(.018,.012,.002,r.wear,N*(w/2-.012),F-.004,Y+.001,E);at.rotation.z=N*.4}let dt={x:0,z:0},tt=0,nt=(N,at,ct=tt)=>{let yt=.082+.032*ct,At=.072+.062*ct,ft=.01+.012*ct,Rt=(N-dt.x)**2+(at-dt.z)**2,kt=Math.min(1,(j/2-Math.abs(N))/.02,(q/2-Math.abs(at))/.02);return ft+At*Math.exp(-Rt/(yt*yt))*(.55+.45*Math.max(0,kt))+.0025*Math.sin(N*140+1.3)*Math.cos(at*120)},st=c(128,128,(N,at,ct)=>h(N,at,ct,320,4.4,"#e9e2cf"),!0,!1);st.repeat.set(2.2,2);let gt=s(new We(j,q,10,10));gt.rotateX(-Math.PI/2);let St=new Wt(gt,n(16777215,{map:st,flatShading:!1,roughness:.7}));St.name="riceMound",St.position.set(0,b,P),E.add(St);let bt=gt.attributes.position.array.slice(),ut=()=>{let N=gt.attributes.position;for(let at=0;at<N.count;at++)N.setY(at,nt(bt[at*3],bt[at*3+2]));N.needsUpdate=!0,gt.computeVertexNormals()};f.drawer=E,f.riceMound=St;let vt=s(xm()),ht=kh.map(N=>new Zt(N)),Et=()=>ht[t()<.08?4:Math.floor(t()*4)],wt=new qe,Ht=60,_t=new qi(vt,r.grain,Ht);_t.name="surfaceGrains",E.add(_t);let zt=Array.from({length:Ht},()=>{let N=Math.sqrt(t())*.11,at=t()*Math.PI*2;return{x:Math.max(-j/2+.01,Math.min(j/2-.01,Math.cos(at)*N*1.1)),z:Math.max(-q/2+.01,Math.min(q/2-.01,Math.sin(at)*N*.9)),yaw:t()*Math.PI*2,tilt:(t()-.5)*.6,s:.8+t()*.45}});zt.forEach((N,at)=>_t.setColorAt(at,Et()));let Bt=()=>{for(let N=0;N<Ht;N++){let at=zt[N];wt.position.set(at.x,b+nt(at.x,at.z)+.0012,P+at.z),wt.rotation.set(at.tilt,at.yaw,at.tilt*.5),wt.scale.setScalar(at.s),wt.updateMatrix(),_t.setMatrixAt(N,wt.matrix)}_t.instanceMatrix.needsUpdate=!0},re=140,me=new qi(vt,r.grain,re);me.name="grains",me.frustumCulled=!1,u.add(me);for(let N=0;N<re;N++)me.setColorAt(N,Et());let le=Array.from({length:re},()=>({state:0,p:new U,v:new U,rot:new Mn,spin:new U,s:1,base:1,lx:0,lz:0,roll:0,die:0})),Kt=()=>{wt.scale.setScalar(0),wt.updateMatrix();for(let N=0;N<re;N++)me.setMatrixAt(N,wt.matrix),le[N].state=0;me.instanceMatrix.needsUpdate=!0};Kt();let Lt=0,xe=()=>{if(Lt>=re)return;let N=le[Lt++];N.state=1,N.base=.8+t()*.45,N.s=N.base,N.die=2+t()*.5,N.p.set((t()-.5)*.026,Se.lowerTop-.026-t()*.006,Ve/2+.002),N.v.set((t()-.5)*.12,-.05-t()*.15,.06+t()*.22),N.rot.set(t()*6,t()*6,t()*6),N.spin.set((t()-.5)*30,(t()-.5)*30,(t()-.5)*30)},et=N=>{N.lx=N.p.x,N.lz=N.p.z-E.position.z-P},Pe=(N,at)=>Math.abs(N)<j/2&&Math.abs(at)<q/2,Tn=new xt,Re=(N,at)=>(Tn.set((nt(N+.004,at)-nt(N-.004,at))/(2*.004),(nt(N,at+.004)-nt(N,at-.004))/(2*.004)),Tn),Oi=(N,at)=>{let ct=E.position.y+b,yt=E.position.z+P;for(let At=0;At<re;At++){let ft=le[At];if(ft.state){if(ft.state===1){ft.v.y-=9.8*N,ft.p.addScaledVector(ft.v,N),ft.rot.x+=ft.spin.x*N,ft.rot.y+=ft.spin.y*N,ft.rot.z+=ft.spin.z*N;let Rt=ft.p.x,kt=ft.p.z-yt;if(Pe(Rt,kt)){let Vt=ct+nt(Rt,kt)+.0015;if(ft.p.y<Vt){ft.p.y=Vt,et(ft);let Gt=Re(ft.lx,ft.lz);if(tt>.55&&t()<.38){let Nt=Math.hypot(Gt.x,Gt.y)||1;ft.v.set(-Gt.x/Nt*(.4+t()*.35),.45+t()*.3,Math.abs(Gt.y/Nt)*(.3+t()*.3)+.45+t()*.3),ft.spin.multiplyScalar(1.3)}else-ft.v.y>.45?(ft.v.y*=-.28,ft.v.x=ft.v.x*.5-Gt.x*.15,ft.v.z=ft.v.z*.5-Gt.y*.15,ft.spin.multiplyScalar(.5)):(ft.state=2,ft.roll=.25+t()*.35)}}else ft.p.y<.0021&&(ft.p.y=.0021,-ft.v.y>.35?(ft.v.y*=-.3,ft.v.x*=.55,ft.v.z*=.55,ft.spin.multiplyScalar(.4)):(ft.state=4,ft.rot.set(0,ft.rot.y,(t()-.5)*.3)))}else if(ft.state===2){let Rt=Re(ft.lx,ft.lz),kt=Math.min(1,Math.hypot(Rt.x,Rt.y));ft.lx-=Rt.x*.06*N*4,ft.lz-=Rt.y*.06*N*4,ft.lx=Math.max(-j/2+.006,Math.min(j/2-.006,ft.lx)),ft.lz=Math.max(-q/2+.006,Math.min(q/2-.006,ft.lz)),ft.rot.y+=N*6*kt,ft.rot.x*=.85,ft.rot.z*=.85,ft.roll-=N,(ft.roll<=0||kt<.15)&&(ft.state=3)}(ft.state===2||ft.state===3)&&ft.p.set(ft.lx,ct+nt(ft.lx,ft.lz)+.0015,yt+ft.lz),at>ft.die&&(ft.s=Math.max(0,ft.s-N*3.5)),at>ft.die&&ft.s<=0&&(ft.state=0),wt.position.copy(ft.p),wt.rotation.copy(ft.rot),wt.scale.setScalar(ft.state?ft.s:0),wt.updateMatrix(),me.setMatrixAt(At,wt.matrix)}}me.instanceMatrix.needsUpdate=!0},On=0,En=-1,Mi=null,or=0,wn=i.drawerOpen===!1?0:1,Ir=wn,qn=wn,Ke=1,Bn=null,Ra=.5,Is=N=>vp*N,Lr=N=>{if(Ke>=1)return 0;if(Ke=Math.min(1,Ke+N/Ra),wn=Ir+(qn-Ir)*jn.back(Ke),Ke>=1){wn=qn;let at=Bn;Bn=null,at&&at()}return qn===0&&Ke>.55?Math.sin(gn(Ke,.55,1)*Math.PI)*.004:0};function Ls(N){let at=N?1:0;return Bn&&(Bn(),Bn=null),at===qn&&Ke>=1?Promise.resolve():(Ir=wn,qn=at,Ke=0,new Promise(ct=>{Bn=ct}))}let Dr=2.7,Ds=0;function Nr(){T.rotation.x=Math.sin(On*2.1)*.012;let N=On%3.4;H.rotation.x=N<.18?-Math.sin(N/.18*Math.PI)*.05:0,p.position.set(0,Ds,0),p.scale.set(1,1,1),p.rotation.set(0,0,0),E.position.z=Is(wn),$.rotation.x=-.45,W(z+Math.sin(On*.6)*.004),tt!==0&&(tt=0,ut(),Bt())}function _l(N){let at=N<.22?jn.out(gn(N,0,.22)):1-jn.back(gn(N,1.7,2.3));T.rotation.x=.35*at,$.rotation.x=-.45+Math.PI*2*jn.inOut(gn(N,.05,.9));let ct=N<.3?Math.sin(gn(N,0,.3)*Math.PI)*.035:0,At=(N>.25&&N<1.5?1:0)*.004*Math.sin(N*95)+(N>1.5&&N<1.9?.003*Math.sin(N*60)*(1-gn(N,1.5,1.9)):0);p.position.set(At,Math.abs(At)*.5,0),p.scale.set(1+ct*.5,1-ct,1+ct*.5),p.rotation.z=At*2,W(z-.3*jn.inOut(gn(N,.25,1.5))*(1-jn.inOut(gn(N,2,2.65))));let ft=wn+(1-wn)*jn.back(gn(N,0,.3))*(1-jn.inOut(gn(N,1.95,2.55)));E.position.z=Is(ft)+.06*jn.back(gn(N,.3,.7))*(1-jn.inOut(gn(N,1.95,2.55))),tt=jn.out(gn(N,.35,1.45))*(1-jn.inOut(gn(N,1.95,2.6))),ut(),Bt();let Rt=gn(N,1.35,1.95);H.rotation.x=-Math.sin(Rt*Math.PI)*.75*(1-Rt*.3)-(Rt>.85?Math.sin(gn(Rt,.85,1)*Math.PI)*.06:0)}function vl(N){if(N=Math.min(N,1/20),On+=N,En<0&&(Ds=Lr(N)),En>=0){if(En+=N,En>.25&&En<1.5)for(or+=N*115;or>=1;)or-=1,xe();_l(En);let at=2;for(let ct=0;ct<at;ct++)Oi(N/at,En);if(En>=Dr){En=-1,Kt(),Nr();let ct=Mi;Mi=null,ct&&ct()}}else Nr()}function yl(){if(Mi&&(Mi(),Mi=null),Ke<1){wn=qn,Ke=1;let N=Bn;Bn=null,N&&N()}return Kt(),Lt=0,or=0,En=0,new Promise(N=>{Mi=N})}function G(){e.forEach(N=>N.dispose()),u.removeFromParent()}ut(),Bt(),Nr();let pt=0;return u.traverse(N=>{if(N.isMesh){let at=N.geometry,ct=(at.index?at.index.count:at.attributes.position.count)/3;pt+=N.isInstancedMesh?ct*N.count:ct}}),{root:u,parts:f,update:vl,playGag:yl,setDrawer:Ls,toggleDrawer:()=>Ls(qn===0),isDrawerOpen:()=>qn===1,dispose:G,triangleCount:Math.round(pt)}}function Mm(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Gh(i,t,e=null){return ue((n,r)=>{n.fillStyle=i,n.fillRect(0,0,r,r);let s=r/2,a=r/2,o=[[0,0]];for(let l=0;l<7;l++){let c=l/7*Pt;o.push([Math.cos(c)*r*.145,Math.sin(c)*r*.145])}for(let l=0;l<14;l++){let c=l/14*Pt+.12;o.push([Math.cos(c)*r*.305,Math.sin(c)*r*.305])}for(let l=0;l<420;l++){let c=l*173%509/509*r,h=l*317%503/503*r;n.fillStyle=l%2?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",n.fillRect(c,h,3,3)}for(let l=0;l<o.length;l++){let[c,h]=o[l];e&&l<8&&(n.fillStyle=e,n.beginPath(),n.arc(s+c,a+h,r*.048,0,Pt),n.fill()),n.fillStyle=t,n.beginPath(),n.arc(s+c,a+h,r*.036,0,Pt),n.fill()}},512)}function xp(i={}){let t=Mm(i.seed??19),{stage:e,part:n,finish:r}=ye("yeontan-stove",i),s=ue((tt,nt)=>{tt.fillStyle="#a8a69d",tt.fillRect(0,0,nt,nt);let st=tt.createLinearGradient(0,nt*.55,0,nt);st.addColorStop(0,"rgba(55,48,42,0)"),st.addColorStop(.55,"rgba(55,48,42,0.34)"),st.addColorStop(1,"rgba(38,32,28,0.62)"),tt.fillStyle=st,tt.fillRect(0,nt*.55,nt,nt*.45),tt.fillStyle="rgba(65,58,50,0.48)",tt.fillRect(nt*.14,0,5,nt),tt.fillStyle="rgba(220,216,205,0.45)",tt.fillRect(nt*.14+5,0,2,nt);for(let gt=nt*.1;gt<nt*.92;gt+=nt*.14)tt.fillStyle="rgba(72,64,56,0.6)",tt.beginPath(),tt.arc(nt*.14+2.5,gt,4.5,0,Pt),tt.fill();for(let gt of[.28,.54,.78])tt.fillStyle="rgba(68,62,55,0.28)",tt.fillRect(0,nt*gt,nt,4)},512),a=Ct(Tt("#ffffff",{map:s,flatShading:!0}),"zinc",{age:.65,fade:.16,flatShading:!0,metalness:.56,normalScale:.36}),o=Ct("#57524b","iron",{age:.58,fade:.14,flatShading:!0,metalness:.56,normalScale:.42}),l=Ct("#9b9384","concrete",{age:.45,fade:.14,flatShading:!0,normalScale:.44}),c=ue((tt,nt)=>{tt.fillStyle="#c5bfb1",tt.fillRect(0,0,nt,nt);let st=tt.createLinearGradient(0,nt*.65,0,nt);st.addColorStop(0,"rgba(42,36,32,0)"),st.addColorStop(.5,"rgba(42,36,32,0.42)"),st.addColorStop(1,"rgba(28,24,22,0.72)"),tt.fillStyle=st,tt.fillRect(0,nt*.65,nt,nt*.35),tt.fillStyle="rgba(165,132,96,0.12)",tt.fillRect(0,nt*.42,nt,nt*.25)},512),h=Ct(Tt("#cfc9bb",{map:c,flatShading:!0}),"zinc",{age:.35,fade:.14,flatShading:!0,metalness:.64,normalScale:.28}),u=Ct("#3a332d","bakelite",{age:.25,flatShading:!0,normalScale:.22}),p=Gh("#2f2c2a","#161413"),f=Gh("#3a2a23","#19100c","#e0793a"),_=Gh("#cfc6b4","#7e7667"),d=Ct("#2f2c2a","concrete",{age:.25,fade:.12,flatShading:!0,normalScale:.35}),v=Ct(Tt("#ffffff",{map:p,flatShading:!0}),"concrete",{age:.22,fade:.12,flatShading:!0,normalScale:.32}),m=Ct(Tt("#ffffff",{map:f,flatShading:!0}),"concrete",{age:.2,fade:.12,flatShading:!0,normalScale:.32}),g=Ct("#cfc6b4","concrete",{age:.5,fade:.16,flatShading:!0,normalScale:.42}),y=Ct(Tt("#ffffff",{map:_,flatShading:!0}),"concrete",{age:.42,fade:.14,flatShading:!0,normalScale:.38}),M=-.02,x=n("stove",e,0,0,M),S=new Wt(new bn(.172,.174,.3,16,6,!0),a);S.position.set(0,.15,0),S.castShadow=!0,S.receiveShadow=!0,x.add(S);let I=S.geometry.attributes.position;for(let tt=0;tt<I.count;tt++){let nt=I.getX(tt),st=I.getY(tt),gt=I.getZ(tt),St=Math.atan2(nt,gt),bt=Math.exp(-((St-.55)**2/.14+(st-.01)**2/.0022))*.014,ut=Math.exp(-((St+1.15)**2/.12+(st+.04)**2/.0025))*.012,vt=Math.hypot(nt,gt)||1;I.setX(tt,nt-nt/vt*(bt+ut)),I.setZ(tt,gt-gt/vt*(bt+ut))}S.geometry.computeVertexNormals(),ve(S,.07),he(x,[[.116,.298],[.168,.298],[.168,.004],[.001,.004],[.001,.045],[.116,.045],[.116,.298]],l,16);let L=pe(x,.171,.009,a,0,.3,0,16,6);L.rotation.x=Math.PI/2;let A=pe(x,.174,.008,o,0,.008,0,16,6);A.rotation.x=Math.PI/2,Dt(x,.095,.068,.014,.003,o,0,.056,.171,1),Dt(x,.062,.046,.014,.002,a,-.008,.056,.176,1),It(x,[.02,.056,.184],[.036,.056,.184],.004,o,6);let z=n("grate",x,0,.298,0);Mt(z,.078,.078,.04,[d,m,d],0,-.025,0,16);let C=pe(z,.155,.012,o,0,.038,0,16,6);C.rotation.x=Math.PI/2;for(let tt=0;tt<4;tt++){let nt=tt/4*Pt+Math.PI/4;It(z,[Math.cos(nt)*.155,.006,Math.sin(nt)*.155],[Math.cos(nt)*.145,.038,Math.sin(nt)*.145],.007,o,6)}for(let tt of[-.075,-.025,.025,.075])It(z,[-.148,.04,tt],[.148,.04,tt],.006,o,6);let R=n("ember",z,0,-.003,0),O=Tt("#e0793a",{emissive:"#e0793a",emissiveIntensity:.6,flatShading:!0});Mt(R,.052,.052,.005,O,0,0,0,12);let V=.343,K=n("kettle",e,0,V,M);ve(he(K,[[.001,0],[.09,0],[.118,.024],[.128,.068],[.116,.118],[.082,.146],[.068,.148],[.07,.14]],h,18),.06);let W=[-.158,.148,.048];It(K,[-.104,.074,.032],W,.017,h,12,.011),pe(K,.012,.0035,h,W[0],W[1],W[2],12,5).rotation.z=.7,de(K,[[0,.132,-.102],[0,.215,-.088],[0,.254,0],[0,.215,.088],[0,.132,.102]],.0065,h,18,8),Mt(K,.012,.012,.066,u,0,.252,0,12).rotation.x=Math.PI/2;let T=n("kettleLid",K,0,.148,-.068);he(T,[[.069,0],[.066,.01],[.038,.022],[.001,.025]],h,18,0,0,.068),Mt(T,.014,.01,.018,u,0,.031,.068,12);function X(tt,nt=.06){tt.material=tt.material.map(bt=>{let ut=bt.clone();return ut.vertexColors=!0,ut});let st=tt.geometry,gt=st.attributes.position,St=[];for(let bt=0;bt<gt.count;bt++){let ut=gt.getX(bt),vt=gt.getY(bt),ht=gt.getZ(bt),Et=.5+.35*Math.sin(ut*113+vt*71+ht*53)+.15*Math.cos(ut*23-vt*47+ht*89),wt=1-nt*Et;St.push(wt,wt,wt)}st.setAttribute("color",new Ut(St,3))}let lt=n("stack",e,.34,0,-.05),rt=[[0,0,0,.02],[-.155,0,.04,-.1],[.06,0,.155,.08],[-.095,0,.165,-.05],[-.075,.14,.045,.11],[.03,.14,.1,-.09],[-.02,.28,.075,.06]];for(let[tt,nt,st,gt]of rt){let St=Mt(lt,.075,.075,.14,[d,v,v],tt,nt+.07,st,16);St.rotation.y=gt,X(St,.06)}function Z(tt,nt,st,gt){let St=new bn(nt,nt,st,16,3),bt=St.attributes.position;for(let vt=0;vt<bt.count;vt++){let ht=bt.getX(vt),Et=bt.getY(vt),wt=bt.getZ(vt),Ht=Math.atan2(wt,ht);if(Et>.02){let _t=Math.exp(-((Ht-gt)**2/.45))*.022;bt.setY(vt,Et-_t),bt.setX(vt,ht*(1-_t*1.4))}if(Et<-.02){let _t=Math.exp(-((Ht+gt)**2/.35))*.008;bt.setX(vt,ht*(1-_t*1.5))}}St.computeVertexNormals();let ut=new Wt(St,[g,y,y]);return ut.castShadow=!0,ut.receiveShadow=!0,X(ut,.07),tt.add(ut),ut}let $=n("ash",e,-.32,0,.06);Z($,.075,.14,.9).position.set(-.04,.07,-.03);let H=Z($,.075,.14,-1.2),D=.28;H.rotation.z=D,H.position.set(.085,.07*Math.cos(D)+.075*Math.sin(D)+.002,.06);let it=-.17,ot=.37,E=n("rollAsh",e,it,.07,ot);Z(E,.075,.14,.4);let w=n("tongs",e,.165,0,.05);de(w,[[.038,.005,.028],[.024,.18,.016],[.012,.34,0],[.003,.355,-.006]],.0055,o,14,6),de(w,[[.028,.005,-.028],[.018,.18,-.016],[.009,.34,0],[.003,.355,-.006]],.0055,o,14,6),Mt(w,.009,.009,.016,o,.006,.342,0,8).rotation.z=Math.PI/2;let F=n("steam",e),B=new ti(1,8,6),b=[W[0],V+W[1],M+W[2]],P=[];for(let tt=0;tt<8;tt++){let nt=Tt("#f4f1ea",{transparent:!0,depthWrite:!1,opacity:.45}),st=new Wt(B,nt);st.castShadow=!1,st.position.set(b[0],b[1],b[2]),st.scale.setScalar(1e-4),st.visible=!1,F.add(st),P.push([st,nt,.85+t()*.4])}let j=.9,q=1/120,Y=120,J=[];for(let tt=0;tt<5;tt++){let nt=Tt("#c2b9a8",{transparent:!0,depthWrite:!1,opacity:.55}),st=new Wt(B,nt);st.castShadow=!1,st.position.set(it,.05,ot),st.scale.setScalar(1e-4),st.visible=!1,F.add(st);let gt=tt/5*Pt+t()*.6,St=.35+t()*.35,bt=it+.08+Math.cos(gt)*.02,ut=.06,vt=ot+Math.sin(gt)*.02,ht=Math.cos(gt)*St+.25,Et=.65+t()*.45,wt=Math.sin(gt)*St,Ht=[];for(let _t=0;_t<=Y;_t++)Ht.push([bt,ut,vt]),Et-=9.8*q,bt+=ht*q,ut+=Et*q,vt+=wt*q,ut<.036&&(ut=.036,-Et>.25?(Et*=-.28,ht*=.55,wt*=.55):(Et=0,ht*=.7,wt*=.7));J.push({mesh:st,mat:nt,frames:Ht,baseR:.022+t()*.012,dieT:j+.62+t()*.25})}let Q=Array.from({length:8},()=>[(t()-.5)*.08,(t()-.5)*.06]),dt=2.6;return r(dt,(tt,nt,st,gt=1)=>{let St=st?gt:1,bt=nt*dt,ut=st?.04*jt(mt(nt,.13,.2)):0;if(x.scale.set(1+ut*.5,1-ut,1+ut*.5),st){let ht=Ft(mt(nt,.1,.22))*(1-Ft(mt(nt,.42,.78)));O.emissiveIntensity=.6+.8*ht}else O.emissiveIntensity=.575+.075*Ie(tt,1.35)+.05*Ie(tt,2.85);let vt=st?.004*Ft(mt(nt,0,.06))*(1-Ft(mt(nt,.2,.36))):0;if(K.position.set(vt*Math.sin(bt*75),V*(1-ut)+Math.abs(vt)*.5*Math.cos(bt*62),M+vt*.6*Math.cos(bt*88)),st){let ht=.03*(jt(mt(nt,.02,.07))+jt(mt(nt,.07,.115))),Et=Rr(mt(nt,.115,.24)),wt=mt(nt,.365,.692),Ht=Et*(1-Ft(mt(nt,.365,.58))),_t=wt>0&&wt<1?Math.abs(yn(wt,2.6,5.2))*(1-Ft(mt(wt,.75,1)))*.22:0,zt=Math.min(.68,ht+.6*Ht+_t);T.rotation.x=-zt}if(st&&nt>.211&&nt<.95){let ht=Ft(mt(nt,.212,.346)),wt=.45*Ue(mt(nt,.346,.692)),Ht=ht*(Math.PI/2)+wt/.075,_t=1,zt=it+ht*.055+wt,Bt=Ht;if(nt>=.692){let le=Ft(mt(nt,.692,.788)),Kt=Rr(mt(nt,.81,.942));nt<.79?_t=Math.max(.001,1-le):nt<.81?(_t=.001,zt=it,Bt=0):(_t=Math.max(.001,Math.min(1,Kt)),zt=it,Bt=0)}let re=Bt,me=.07*Math.abs(Math.cos(re))+.075*Math.abs(Math.sin(re));E.scale.setScalar(_t),E.rotation.z=-re,E.position.set(zt,_t*(me+.0015),ot)}P.forEach(([ht,Et,wt],Ht)=>{let _t=st&&nt>=.115&&nt<=.78,zt=!_t&&St>0&&tt>0&&Ht<4;if(!_t&&!zt){ht.visible=!1,ht.position.set(b[0],b[1],b[2]),ht.scale.setScalar(1e-4);return}let Bt=_t?mt(nt,.115+Ht*.025,.56+Ht*.025):(tt*.48+Ht/4)%1;if(Bt<=0||Bt>=1){ht.visible=!1,ht.position.set(b[0],b[1],b[2]),ht.scale.setScalar(1e-4);return}ht.visible=!0;let re=_t?.7:.4,me=_t?.06:.028;ht.position.set(b[0]-Bt*me+Math.sin(Bt*6+Ht*2.3)*.03+Q[Ht][0]*Bt,b[1]+.015+Bt*re,b[2]+Math.cos(Bt*5+Ht*1.3)*.026+Q[Ht][1]*Bt);let le=(_t?.036:.018)*wt*(.65+1.6*Bt);ht.scale.setScalar(le),Et.opacity=(_t?.52:.28*St)*Math.sin(Math.PI*Bt)*(1-.35*Bt)}),J.forEach(ht=>{if(!st||bt<j||bt>=ht.dieT){ht.mesh.visible=!1,ht.mesh.position.set(it,.05,ot),ht.mesh.scale.setScalar(1e-4);return}let Et=bt-j,wt=Math.min(Y,Math.max(0,Math.floor(Et/q))),[Ht,_t,zt]=ht.frames[wt],Bt=mt(bt,ht.dieT-.18,ht.dieT);ht.mesh.visible=!0,ht.mesh.position.set(Ht,_t,zt),ht.mesh.scale.setScalar(ht.baseR*(1-Bt*.85)),ht.mat.opacity=.55*(1-Bt)})})}function bm(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Mp(i={}){let t=bm(i.seed??31),{stage:e,part:n,finish:r}=ye("handcart",i),s=ue((Y,J)=>{Y.fillStyle="#5f7480",Y.fillRect(0,0,J,J);for(let Q=0;Q<42;Q++){let dt=Q*97%499/499*J,tt=Q*193%503/503*J;Y.fillStyle=Q%3===0?"rgba(138,76,44,0.45)":"rgba(168,162,152,0.38)",Y.fillRect(dt,tt,8+Q%4*5,4+Q%3*3)}Y.fillStyle="rgba(155,152,145,0.34)",Y.fillRect(0,J*.72,J,J*.14)},512),a=Ct(Tt("#ffffff",{map:s,flatShading:!0}),"enamel",{age:.6,fade:.16,flatShading:!0,metalness:.34,normalScale:.34}),o=Ct("#5a554c","iron",{age:.55,fade:.14,flatShading:!0,metalness:.55,normalScale:.4}),l=ue((Y,J)=>{Y.fillStyle="#3a3632",Y.fillRect(0,0,J,J);for(let Q=0;Q<110;Q++){let dt=Q*131%509/509*J,tt=Q*73%499/499*J;Y.fillStyle=Q%2?"rgba(136,114,88,0.16)":"rgba(164,142,110,0.12)",Y.beginPath(),Y.ellipse(tt,dt,10+Q%6*4,4+Q%3*2,.2,0,Pt),Y.fill()}},512),c=Ct(Tt("#ffffff",{map:l,flatShading:!1}),"rubber",{age:.55,fade:.14,flatShading:!1,normalScale:.28}),u=["#a1825c","#aa8b64","#b1926b","#a5865f","#9e7f5a"].map(Y=>Ct(Y,"timber",{age:.55,fade:.16,flatShading:!0,normalScale:.36})),p=Ct("#cdb98e","canvas",{age:.38,fade:.14,flatShading:!1,normalScale:.26}),f=ue((Y,J)=>{Y.fillStyle="#cdb98e",Y.fillRect(0,0,J,J),Y.fillStyle="rgba(162,56,44,0.78)",Y.fillRect(0,J*.3,J,J*.036),Y.fillRect(0,J*.66,J,J*.036),Y.font=`bold ${Math.round(J*.14)}px "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`,Y.textAlign="center",Y.textBaseline="middle",Y.fillStyle="rgba(156,50,40,0.82)";for(let Q of[.28,.78])Y.save(),Y.translate(J*Q,J*.48),Y.rotate(Math.PI/2),Y.fillText("\uBC31 \uBBF8",0,0),Y.restore()},512),_=Ct(Tt("#ffffff",{map:f,flatShading:!1}),"canvas",{age:.36,fade:.14,flatShading:!1,normalScale:.26}),d=.275,v=.475,m=.24,g=.042;function y(Y,J){let Q=n(Y,e,J,d,0),dt=pe(Q,m,g,c,0,0,0,24,10);dt.rotation.y=Math.PI/2,ve(dt,.07);let tt=pe(Q,.205,.012,o,0,0,0,18,6);tt.rotation.y=Math.PI/2;let nt=Mt(Q,.034,.034,.072,o,0,0,0,12);nt.rotation.z=Math.PI/2;for(let st=0;st<12;st++){let gt=st/12*Pt,St=st%2?.018:-.018;It(Q,[St,Math.sin(gt)*.025,Math.cos(gt)*.025],[0,Math.sin(gt)*.202,Math.cos(gt)*.202],.0055,o,6)}return Q}let M=y("wheelL",-v),x=y("wheelR",v),S=n("cart",e,0,d,0),I=n("bed",S),L=n("frame",S),A=n("stand",S),z=n("load",S),C=.055,R=1.2,O=.85,V=(O-.04)/5;for(let Y=0;Y<5;Y++){let J=-O/2+V/2+Y*(V+.01),Q=Dt(I,V,.026,R,.006,u[Y],J,C,0,1);ve(Q,.06)}for(let[Y,J]of[[-1,u[1]],[1,u[3]]])for(let[Q,dt]of[[C+.05,.088],[C+.141,.088]]){let tt=Dt(I,dt,.024,R,.005,J,Y*(O/2-.012),Q,0,1);tt.rotation.z=Math.PI/2,ve(tt,.06)}for(let Y of[C+.05,C+.141]){let J=Dt(I,.088,.024,O,.005,u[0],0,Y,-R/2+.012,1);J.quaternion.setFromRotationMatrix(new ne().makeBasis(new U(0,1,0),new U(0,0,1),new U(1,0,0))),ve(J,.06)}let K=1.5;Mt(L,.016,.016,v*2+.04,o,0,0,0,12).rotation.z=Math.PI/2;for(let Y of[-1,1]){let J=Y*(O/2+.012);Dt(L,.028,.028,R+.04,.004,a,J,C-.022,0,1),It(L,[J,C+.195,-R/2-.01],[J,C+.195,R/2-.02],.013,a,8);for(let Q of[-R/2,0,R/2-.04])It(L,[J,C-.02,Q],[J,C+.195,Q],.013,a,8);de(L,[[J,C-.022,R/2-.02],[Y*.36,C-.025,.92],[Y*.31,.002,K]],.015,a,14,8),It(L,[Y*.36,0,0],[J,C-.022,.16],.012,o,6),It(L,[Y*.36,0,0],[J,C-.022,-.16],.012,o,6)}Dt(L,O+.04,.026,.026,.004,a,0,C-.022,-R/2,1),Dt(L,O+.04,.026,.026,.004,a,0,C-.022,R/2-.02,1),It(L,[-.36,C-.024,.92],[.36,C-.024,.92],.012,a,8),It(L,[-.31,.002,K],[.31,.002,K],.014,a,8);for(let Y of[-1,1])It(A,[Y*.34,C-.02,-R/2+.05],[Y*.34,C-.105,-R/2+.03],.013,o,8);It(A,[-.34,C-.085,-R/2+.035],[.34,C-.085,-R/2+.035],.01,o,6);function W(Y,J,Q,dt,tt,nt=0){let st=be(Y,"sack_"+Y.children.length,Q,dt,tt);st.rotation.y=nt;let gt=Xt(st,.52,.17,.34,J,0,.085,0,16,10);gt.geometry.rotateZ(Math.PI/2);let St=gt.geometry.attributes.position;for(let bt=0;bt<St.count;bt++){let ut=St.getX(bt),vt=St.getY(bt),ht=St.getZ(bt),Et=Math.max(0,(Math.abs(ut)-.62)/.38),wt=1-.5*Et*Et,Ht=vt<-.45?-.45+(vt+.45)*.3:vt,_t=1+.12*(1-Math.abs(ut));St.setXYZ(bt,ut,Ht*wt,ht*wt*_t)}gt.geometry.computeVertexNormals(),ve(gt,.06);for(let bt of[-1,1])Xt(st,.05,.035,.07,J,bt*.262,.07,0,8,5);return st}let T=C+.013,X=W(z,_,-.04,T,-.36,.06),lt=W(z,p,.03,T,-.01,-.08),rt=Xt(z,.34,.03,.28,p,.12,T+.012,.36,12,6);rt.rotation.y=.12,ve(rt,.06);let Z=Xt(z,.3,.024,.2,p,.1,T+.032,.33,12,6);Z.rotation.y=-.1;let $=n("extraSack",z,-.01,T+.165,-.19);W($,_,0,0,0,-.18),$.scale.setScalar(1e-4),$.visible=!1;let k=n("dust",e),H=[];for(let Y=0;Y<4;Y++){let J=be(k,"dust"+Y,0,.03,-.62),Q=Tt("#bdac8e",{transparent:!0,depthWrite:!1,opacity:.55});for(let[dt,tt,nt,st]of[[0,0,0,.09],[.04,.02,.02,.06],[-.035,.015,-.02,.055]])Xt(J,st,st*.6,st*.8,Q,dt,tt,nt,8,5);J.scale.setScalar(1e-4),J.visible=!1,H.push([J,Q])}S.updateMatrixWorld(!0);let D=S.matrixWorld.clone().invert(),it=[],ot=new U;for(let Y of[I,L,A])Y.traverse(J=>{if(!J.isMesh)return;let Q=J.geometry.attributes.position;for(let dt=0;dt<Q.count;dt++)ot.fromBufferAttribute(Q,dt).applyMatrix4(J.matrixWorld).applyMatrix4(D),it.push(ot.clone())});function E(Y){let J=Math.cos(Y),Q=Math.sin(Y),dt=1/0;for(let tt=0;tt<it.length;tt++){let nt=it[tt].y*J-it[tt].z*Q;nt<dt&&(dt=nt)}return dt}let w=0,F=.4;for(let Y=0;Y<28;Y++){let J=(w+F)*.5;d+E(J)>.002?w=J:F=J}let B=w,b=-.75,P=0;for(let Y=0;Y<28;Y++){let J=(b+P)*.5;d+E(J)>.002?P=J:b=J}let j=P;return r(2.8,(Y,J,Q)=>{if(!Q){S.rotation.x=B,S.position.y=d,$.visible=!1,$.scale.setScalar(1e-4),H.forEach(([re])=>{re.visible=!1,re.scale.setScalar(1e-4)});return}let dt=mt(J,0,.125),tt=mt(J,.75,.91),nt=J>.005&&J<.91;if($.visible=nt,nt){let re=(1-dt*dt)*.85,me=.1*jt(mt(J,.118,.15)),le=.055*jt(mt(J,.375,.455)),Kt=1-Ft(tt);$.position.y=T+.165+re+le,$.scale.set(Kt*(1+me*.5),Kt*(1-me),Kt*(1+me*.5))}else $.scale.setScalar(1e-4);let st=.05*jt(mt(J,.375,.455));X.position.y=T+st,lt.position.y=T+st*.88;let gt=.03*jt(mt(J,.143,.196)),St=Rr(mt(J,.196,.429),1.35),bt=J>.429&&J<.75?Math.sin(Pt*2.2*mt(J,.429,.75))*Math.exp(-3.4*mt(J,.429,.75))*.09:0,ut=Ft(mt(J,.75,.945)),vt=Math.max(0,Math.min(1.06,St*(1-ut)+bt)),ht=B+gt+(j-B)*vt,Et=.04*jt(mt(J,.375,.405)),wt=.035*jt(mt(J,.925,.955)),Ht=1-Et-wt,_t=1+(Et+wt)*.5;S.scale.set(_t,Ht,_t),ht<j&&(ht=j),S.rotation.x=ht;let zt=E(ht)*Ht;S.position.y=Math.max(d,.002-zt);let Bt=-.15*vt;M.rotation.x=Bt,x.rotation.x=Bt,H.forEach(([re,me],le)=>{let Kt=mt(J,.375+le*.01,.56+le*.01);if(re.visible=Kt>0&&Kt<1,!re.visible)return;let Lt=(le-1.5)*.16;re.position.set(Lt+(le%2?.06:-.06)*Kt,.035+.09*Kt,-.6-.14*Kt),re.scale.setScalar(.55+Kt*1.15),me.opacity=.55*(1-Kt)})})}function Sm(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function bp(i={}){let t=Sm(i.seed??47),{stage:e,part:n,finish:r}=ye("popper",i),s=ue((ut,vt)=>{ut.fillStyle="#3a3734",ut.fillRect(0,0,vt,vt);let ht=ut.createLinearGradient(0,vt*.25,0,vt*.85);ht.addColorStop(0,"rgba(20,18,16,0.1)"),ht.addColorStop(.5,"rgba(18,16,14,0.55)"),ht.addColorStop(1,"rgba(42,36,30,0.2)"),ut.fillStyle=ht,ut.fillRect(0,0,vt,vt);for(let Et of[.3,.7])for(let wt=0;wt<16;wt++)ut.fillStyle="rgba(120,70,44,0.28)",ut.fillRect(vt*Et+(wt%3-1)*3,wt/16*vt,3,vt*.03)},512),a=Ct(Tt("#ffffff",{map:s,flatShading:!0}),"iron",{age:.36,fade:.14,flatShading:!0,metalness:.56,normalScale:.44}),o=Ct("#58534b","iron",{age:.6,fade:.14,flatShading:!0,metalness:.55,normalScale:.4}),l=Ct("#b9673f","enamel",{age:.55,fade:.2,flatShading:!0,metalness:.32,normalScale:.34}),c=Ct("#d4a43a","enamel",{age:.35,fade:.15,flatShading:!0,normalScale:.28}),h=Ct("#8c6645","timber",{age:.45,fade:.14,flatShading:!0,normalScale:.32}),u=Ct("#2e2c2a","rubber",{age:.35,flatShading:!1,normalScale:.24}),p=Ct("#c9b58a","canvas",{age:.42,fade:.15,flatShading:!1,normalScale:.26}),f=ue((ut,vt)=>{ut.fillStyle="#e8dfc8",ut.fillRect(0,0,vt,vt);let ht=vt/2,Et=vt/2,wt=vt*.4;ut.strokeStyle="#a8392c",ut.lineWidth=vt*.045,ut.beginPath(),ut.arc(ht,Et,wt*.76,-.35,.85),ut.stroke(),ut.strokeStyle="#332d26";for(let Ht=0;Ht<=10;Ht++){let _t=-Math.PI*1.2+Ht/10*Math.PI*1.45;ut.lineWidth=Ht%2===0?5:3,ut.beginPath(),ut.moveTo(ht+Math.cos(_t)*wt*.64,Et+Math.sin(_t)*wt*.64),ut.lineTo(ht+Math.cos(_t)*wt*.86,Et+Math.sin(_t)*wt*.86),ut.stroke()}},256),_=Tt("#ffffff",{map:f,flatShading:!1}),d=Tt("#a8392c",{flatShading:!0}),v=ue((ut,vt)=>{ut.fillStyle="#f2ede0",ut.fillRect(0,0,vt,vt);for(let ht=0;ht<650;ht++){let Et=ht*193%509/509*vt,wt=ht*317%503/503*vt;ut.fillStyle=ht%3===0?"#e5dcc3":ht%2===0?"#fbfaf5":"#f4efe2",ut.beginPath(),ut.ellipse(Et,wt,5.5,3.2,ht%7*.45,0,Pt),ut.fill()}},256),m=Ct(Tt("#ffffff",{map:v,flatShading:!1}),"rubber",{age:.1,flatShading:!1,normalScale:.25}),g=-.22,y=.56,M=n("stand",e,g,0,0),x=.22,S=.18,I=.47;for(let ut of[-1,1])for(let vt of[-1,1])It(M,[ut*(x+.02),.008,vt*(S+.02)],[ut*x,I,vt*S],.014,o,6),ve(we(M,.044,.012,.044,o,ut*(x+.02),.006,vt*(S+.02)),.08);Dt(M,x*2+.04,.026,.028,.003,o,0,I,-S,1),Dt(M,x*2+.04,.026,.028,.003,o,0,I,S,1);for(let ut of[-1,1])Dt(M,.028,.026,S*2+.03,.003,o,ut*x,I,0,1),It(M,[ut*(x+.01),.16,-S],[ut*(x+.01),.16,S],.011,o,6);It(M,[-x,.26,-S],[x,.26,-S],.011,o,6),It(M,[-x,.26,S],[x,.26,S],.011,o,6);for(let ut of[-1,1]){let vt=ut*.255;It(M,[vt,I,-.055],[vt,y,0],.013,o,6),It(M,[vt,I,.055],[vt,y,0],.013,o,6),Mt(M,.022,.022,.032,o,vt,y,0,10).rotation.z=Math.PI/2}It(M,[-.255,y+.01,-.03],[-.255,y+.22,-.03],.011,o,6),It(M,[-.255,y+.22,-.03],[0,y+.22,0],.011,o,6),It(M,[0,y+.22,0],[0,y+.26,0],.01,o,6);let L=n("gauge",M,0,y+.295,0),A=Mt(L,.068,.068,.028,c,0,0,0,16);A.rotation.x=Math.PI/2;let z=Mt(L,.058,.058,.004,_,0,0,.014,16);z.rotation.x=Math.PI/2;let C=n("needle",L,0,0,.019);we(C,.006,.044,.003,d,0,.018,0),Mt(C,.009,.009,.005,o,0,0,0,8).rotation.x=Math.PI/2,C.rotation.z=.72;let R=n("drum",M,0,y,0),O=n("drumBody",R),V=he(O,[[.001,-.275],[.095,-.275],[.125,-.225],[.132,-.14],[.132,.14],[.122,.235],[.112,.265],[.095,.265],[.095,.245]],a,18);V.rotation.z=-Math.PI/2,ve(V,.07),Mt(O,.014,.014,.6,o,-.02,0,0,10).rotation.z=Math.PI/2;for(let ut of[-.11,.11]){let vt=pe(O,.133,.011,o,ut,0,0,18,6);vt.rotation.y=Math.PI/2;for(let ht=0;ht<4;ht++){let Et=ht/4*Pt+.35,wt=Mt(O,.009,.009,.02,o,ut,Math.cos(Et)*.142,Math.sin(Et)*.142,6);wt.rotation.x=-Et}}let K=n("drumLid",R,.265,-.112,0),W=he(K,[[.114,0],[.112,.016],[.088,.044],[.042,.062],[.001,.066]],o,18,0,.112,0);W.rotation.z=-Math.PI/2,Mt(K,.012,.012,.045,o,0,0,0,8).rotation.x=Math.PI/2,Dt(K,.022,.028,.026,.003,o,.015,.215,0,1);let T=n("crank",M,-.3,y,0);It(T,[0,0,0],[-.045,0,0],.011,o,8),It(T,[-.045,0,0],[-.045,-.14,0],.01,o,8),Mt(T,.016,.014,.095,h,-.095,-.14,0,12).rotation.z=Math.PI/2;let X=n("burner",M,0,.29,0);Mt(X,.082,.062,.045,o,0,.022,0,14),pe(X,.072,.012,o,0,.045,0,14,6).rotation.x=Math.PI/2,It(X,[-.14,.015,-.06],[0,.015,0],.01,o,8);let lt=Tt("#6f8fd8",{emissive:"#6f8fd8",emissiveIntensity:.85,transparent:!0,opacity:.7,flatShading:!0}),rt=[];for(let[ut,vt,ht]of[[-.032,.024,.055],[.036,.012,.05],[-.005,-.035,.052]]){let Et=new Wt(new rs(.022,ht,8),lt);Et.position.set(ut,.072,vt),Et.castShadow=!1,X.add(Et),rt.push([Et,ht])}let Z=-.66,$=-.14,k=.145,H=n("tank",e,Z,0,$);ve(he(H,[[.092,0],[.112,.005],[.112,.042],[.145,.065],[.145,.34],[.132,.41],[.068,.46],[.042,.465]],l,18),.06);for(let ut of[.85,2.3,-2.3,-.85])It(H,[Math.cos(ut)*.088,.455,Math.sin(ut)*.088],[Math.cos(ut)*.086,.545,Math.sin(ut)*.086],.011,l,6);pe(H,.088,.011,l,0,.545,0,16,6).rotation.x=Math.PI/2,Mt(H,.014,.016,.055,o,0,.49,0,8),Mt(H,.028,.028,.01,o,0,.522,0,10),de(H,[[.02,.5,.01],[.18,.44,.05],[.24,.22,.08],[.3,.3,.08]],.01,u,16,6);let D=.1,it=.9,ot=.5,E=.3,w=.2,F=n("cage",e,ot,0,0);for(let ut of[-.3,.3])It(F,[ut,.006,-.17],[ut,.135,-.11],.008,o,5),It(F,[ut,.006,.17],[ut,.135,.11],.008,o,5),It(F,[ut,.008,-.17],[ut,.008,.17],.007,o,5);for(let ut=0;ut<6;ut++){let vt=-.4+ut/5*.8,ht=pe(F,w,.006,o,vt,E,0,16,5);ht.rotation.y=Math.PI/2}for(let ut=0;ut<8;ut++){let vt=ut/8*Pt+.15,ht=E+Math.sin(vt)*w,Et=Math.cos(vt)*w;It(F,[-.4,ht,Et],[.4,ht,Et],.0055,o,5)}let B=n("sack",e,.54,0,.31);ve(he(B,[[.001,0],[.13,0],[.155,.08],[.145,.22],[.132,.3],[.148,.32],[.125,.29]],p,14),.06);let b=pe(B,.138,.022,p,0,.31,0,14,6);b.rotation.x=Math.PI/2,Xt(B,.24,.11,.24,m,0,.295,0,12,7);let P=n("puffs",e),j=new ti(1,6,4),q=[Tt("#fcfaf4",{roughness:.65}),Tt("#efe7d2",{roughness:.68}),Tt("#e2d6b6",{roughness:.72})],Y=.55,J=2.75,Q=1/120,dt=Math.round((J-Y)/Q),tt=90,nt=[];for(let ut=0;ut<tt;ut++){let vt=q[ut<8?2:ut%2],ht=new Wt(j,vt);ht.castShadow=!1,ht.position.set(g+.275,y,0),ht.scale.setScalar(1e-4),ht.visible=!1,P.add(ht);let Et=.8+t()*.45,wt=t()*.07,Ht=1.65+t()*1,_t=g+.275+(t()-.5)*.02,zt=y+(t()-.5)*.08,Bt=(t()-.5)*.08,re=1.2+t()*1,me=.5+t()*1.1,le=(t()-.5)*.5,Kt=t()*Pt,Lt=t()*Pt,xe=(t()-.5)*14,et=[];for(let Pe=0;Pe<=dt;Pe++){if(Pe*Q<wt){et.push([_t,zt,Bt]);continue}et.push([_t,zt,Bt]);let Re=zt;me-=9.8*Q,_t+=re*Q,zt+=me*Q,Bt+=le*Q,_t>it-.03&&_t-re*Q<=it-.03&&zt<E+w&&(_t=it-.03,re=-Math.abs(re)*.3),_t>=D&&_t<=it&&Math.abs(Bt)<=.165&&Re>=.095&&zt<.105?(zt=.105,-me>.35?(me*=-.28,re*=.65,le*=.65):(me=0,re*=.6,le*=.6)):zt<.024&&(zt=.024,-me>.35?(me*=-.28,re*=.58,le*=.58):(me=0,re*=.82,le*=.82))}nt.push({mesh:ht,sizeMul:Et,delay:wt,dieT:Ht,yaw:Kt,pitch:Lt,spin:xe,frames:et})}let st=n("smoke",e),gt=new ti(1,7,5),St=[];for(let ut=0;ut<5;ut++){let vt=Tt("#dcd4c4",{transparent:!0,depthWrite:!1,opacity:.62}),ht=new Wt(gt,vt);ht.castShadow=!1,ht.position.set(g+.275,y,0),ht.scale.setScalar(1e-4),ht.visible=!1,st.add(ht),St.push({mesh:ht,mat:vt,ox:.12+ut*.11,oy:y-.02+(t()-.5)*.1,oz:(t()-.5)*.18,baseR:.08+t()*.05})}let bt=2.9;return r(bt,(ut,vt,ht,Et=1)=>{let wt=Pt*.25*ut;R.rotation.x=wt,T.rotation.x=wt;let Ht=ht?Et:1;if(!ht){C.rotation.z=.72+.03*Ie(ut,4.5),rt.forEach(([Lt,xe],et)=>{let Pe=1+.1*Ie(ut+et*.21,5.2);Lt.scale.set(Pe,Pe,Pe),Lt.position.y=.048+xe*Pe*.45}),nt.forEach(Lt=>{Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4)}),St.forEach(Lt=>{Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4)});return}let _t=vt*bt;if(_t<.55)C.rotation.z=.72+.03*Ie(ut,4.5)*Ht-1.6*Ue(mt(_t,0,.45));else if(_t<1.35){let Lt=mt(_t,.55,.68),xe=mt(_t,.68,1.35),et=Math.abs(Math.sin(Pt*1.4*xe))*Math.exp(-3.8*xe)*.25;C.rotation.z=(.72-1.6)*(1-Ft(Lt))+.72*Ft(Lt)-et}else C.rotation.z=.72+.03*Ie(ut,4.5)*Ht;let zt=_t<.45?.005*Ft(mt(_t,.05,.45))*Math.sin(_t*95):0,Bt=_t>=.45&&_t<.55?-.01*Ft(mt(_t,.45,.55)):0,re=mt(_t,.55,1.55),me=_t>=.55&&_t<1.6?-.08*Math.exp(-3.6*re)*Math.cos(Pt*1.15*re)*(1-Ft(mt(re,.75,1))):0,le=.06*jt(mt(_t,.55,.65));if(M.scale.set(1+le*.5,1-le,1+le*.5),M.position.set(g+zt+Bt+me,Math.abs(zt)*.25,zt*.4),_t>=.55&&_t<2.75){let Lt=Rr(mt(_t,.55,.67)),xe=mt(_t,.67,1.55),et=xe>0&&xe<1?yn(xe,2.4,4.6)*.35:0,Pe=Ft(mt(_t,1.65,2.68)),Tn=(1.9*Lt*(1-.48*Ft(mt(_t,.67,1.15)))+et)*(1-Pe);K.rotation.z=-Math.max(0,Math.min(2.05,Tn))}if(_t>=.55&&_t<1.65){let Lt=mt(_t,.55,1.65),xe=.08*yn(Lt,2,4)*(1-Ft(mt(Lt,.72,1)));H.rotation.z=xe,H.position.y=k*Math.abs(Math.sin(xe))}let Kt=1-Ft(mt(vt,.92,.98));rt.forEach(([Lt,xe],et)=>{let Pe=1+.09*Kt*Math.sin(_t*18+et*2.1);Lt.scale.set(Pe,Pe,Pe),Lt.position.y=.048+xe*Pe*.45}),St.forEach((Lt,xe)=>{let et=mt(_t,.55+xe*.02,2.35+xe*.04);if(et<=0||et>=1){Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4);return}Lt.mesh.visible=!0,Lt.mesh.position.set(Lt.ox+et*.55,Lt.oy+et*.42,Lt.oz*(.6+et)),Lt.mesh.scale.setScalar(Lt.baseR*(.65+2.2*et)),Lt.mat.opacity=.62*Math.sin(Math.PI*et)*(1-.5*et)}),nt.forEach(Lt=>{let xe=_t-Y;if(xe<Lt.delay||_t>=Lt.dieT){Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4);return}let et=Math.min(dt,Math.max(0,Math.floor(xe/Q))),[Pe,Tn,Re]=Lt.frames[et],Oi=mt(_t,Lt.dieT-.25,Lt.dieT),On=Lt.sizeMul*(1-Oi);if(On<=.02){Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4);return}Lt.mesh.visible=!0,Lt.mesh.position.set(Pe,Tn,Re),Lt.mesh.rotation.set(Lt.pitch+xe*Lt.spin,Lt.yaw+xe*Lt.spin*.7,0),Lt.mesh.scale.set(.0176*On,.0096*On,.0104*On)})})}function Tm(i={}){let t=yp(i),e=[];t.root.traverse(s=>{s.isGroup&&s!==t.root&&e.push([s,s.position.clone()])});let n=!1,r={root:t.root,parts:t.parts,triangles:t.triangleCount,idleEnabled:i.idle!==!1,update(s){for(let[a,o]of e)a.position.copy(o);r.idleEnabled||n?t.update(s):t.update(0)},playGag(){return n=!0,t.playGag().finally(()=>{n=!1})},setDrawer:t.setDrawer,toggleDrawer:t.toggleDrawer,isDrawerOpen:t.isDrawerOpen,dispose(){t.dispose()}};return r}var Hh=[["mompe","\uAF43\uBB34\uB2AC \uBAB8\uBE7C",lp,14e3,"\uAE30\uB465 1.6 m \xB7 \uBC14\uC9C0 \uC57D 1.3 m","\uBC14\uB78C\uC774 \uBD88\uBA74 \uD5C8\uB9AC\uC5D0 \uACE0\uC815\uB41C \uBC14\uC9D3\uB2E8\uC774 \uC544\uB798\uB85C \uAC08\uC218\uB85D \uD06C\uAC8C \uD718\uACE0 \uC67C\uCABD \uC9D1\uAC8C\uAC00 \uBC8C\uC5B4\uC9D1\uB2C8\uB2E4.","\uCC44\uB3C4\uB97C \uB192\uC778 \uC9C4\uBD84\uD64D 512px \uB0A0\uC5FC\xB7\uC9C1\uC870 \uB178\uBA40\uB9F5, \uD5C8\uB9AC\uC5D0\uC11C \uBC11\uC704\uAE4C\uC9C0 \uD55C \uBAB8\uD310\uC73C\uB85C \uC774\uC5B4\uC9C0\uB2E4 \uAC00\uB791\uC774\uC5D0\uC11C \uB450 \uB2E4\uB9AC\uB85C \uAC08\uB77C\uC9C0\uB294 28\uAC01 \uACE1\uBA74 \uC2E4\uB8E8\uC5E3, \uBC1C\uBAA9 \uACE0\uBB34\uC904\uB85C \uC624\uBBC0\uB9B0 \uD48D\uC120\uD615 \uB2E4\uB9AC\uD1B5, \uAE30\uB465 \uBC27\uC904\xB7\uB3CC\xB7\uD480\uC78E\uACFC \uD568\uAED8 \uB4E4\uB9B4 \uB54C \uBCF4\uC774\uB294 \uD5C8\uB9AC\xB7\uBC1C\uBAA9 \uC548\uAC10 \uD14C\uB450\uB9AC\uC640 \uBB3C\uB9BC \uD648\xB7\uC2A4\uD504\uB9C1\uC774 \uC788\uB294 \uC785\uCCB4 \uBE68\uB798\uC9D1\uAC8C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-2.2,0,-1.25]],["walker-cart","\uD560\uBA38\uB2C8 \uC720\uBAA8\uCC28",cp,18e3,"\uB108\uBE44 0.55 m \xB7 \uB192\uC774 0.85 m","\uC720\uBAA8\uCC28\uAC00 1 m\uB97C \uB0B4\uB2EC\uB824 \uAE09\uC815\uAC70\uD55C \uB4A4 \uCC9C\uCC9C\uD788 \uC81C\uC790\uB9AC\uB85C \uB3CC\uC544\uC635\uB2C8\uB2E4.","\uCFE0\uC158 \uB4F1\uBC1B\uC774\xB7\uCE90\uC2A4\uD130 \uD3EC\uD06C\xB75\uC2A4\uD3EC\uD06C \uBC14\uD034\uC640 \uD568\uAED8 \uBCF4\uC790\uAE30 \uC18D \uD770 \uBFCC\uB9AC\xB7\uC794\uBFCC\uB9AC\xB7\uD770 \uB300\uAE4C\uC9C0 \uC774\uC5B4\uC9C4 \uD1B5\uB300\uD30C, \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC14\uAD6C\uB2C8 \uC548\uCABD \uBC30\uCD94\xB7\uBB34\xB7\uC0AC\uACFC\xB7\uBCF4\uB530\uB9AC\uB97C \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[-1.52,0,.35]],["kimchi","\uD3EC\uAE30\uAE40\uCE58",hp,28e3,"\uAE38\uC774 \uC57D 0.35 m","\uBC11\uB3D9\uC744 \uCD95\uC73C\uB85C \uAE40\uCE58\uB97C \uD718\uB450\uB974\uBA74 \uBC30\uCDA7\uC78E\uC774 \uBC8C\uC5B4\uC9C0\uACE0 \uC591\uB150 \uBC29\uC6B8\uC774 \uBC14\uB2E5\uC5D0 \uD291\uB2C8\uB2E4.","\uB0B4\uBD80 \uB808\uD37C\uB7F0\uC2A4(kimchi-inside)\uC5D0 \uB9DE\uCD98 4\uB2E8 \uB3D9\uC2EC\uC6D0 \uAD6C\uC870(\uC18D\uB300\xB7\uBC84\uD130\uC610\uB85C\uC6B0 \uC18D\uC2EC \uBD09\uC624\uB9AC\xB7\uB0B4/\uC911/\uAC89\uC78E)\uC640 \uCD08\uC2B9\uB2EC\uD615 \uC591\uB150 \uD328\uB4DC\xB7\uBB34\uCC44\xB7\uCABD\uD30C\xB7\uB9C8\uB298\xB7\uCC38\uAE68 \uC18C\uB97C \uCC44\uC6B0\uACE0, \uC6D0\uC2EC\uB825\xB7\uAC10\uC1E0 \uD0C4\uC131\xB7\uD3EC\uBB3C\uC120 \uB099\uD558 \uBB3C\uB9AC \uB3D9\uC791\uC744 \uC801\uC6A9\uD588\uC2B5\uB2C8\uB2E4.",[.22,0,1.39]],["tiller","\uACBD\uC6B4\uAE30",up,24e3,"\uCC38\uC870\uD615 \uAE38\uC774 \uC57D 2.3 m","\uC2DC\uB3D9\uC774 \uAC78\uB9AC\uBA74 \uBC30\uAE30\uAD6C\uC5D0\uC11C \uC791\uC740 \uB9E4\uC5F0 \uB2E4\uC12F \uBC88\uACFC \uD070 \uB9E4\uC5F0 \uD55C \uBC88\uC774 \uD53C\uC5B4\uC624\uB985\uB2C8\uB2E4.","V\uC790 \uC250\uBE0C\uB860 \uD0C0\uC774\uC5B4, 6\uC2A4\uD3EC\uD06C \uD50C\uB77C\uC774\uD720, \uC774\uC911 \uBCA8\uD2B8\uC640 \uD568\uAED8 \uB808\uC778\uCEA1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC18D\uBE48 \uBC30\uAE30\uAD00 \uADF8\uC744\uC74C \uAD6C\uBA4D\xB7\uD78C\uC9C0 \uC554, \uB77C\uB514\uC5D0\uC774\uD130 \uB0B4\uBD80 \uCF54\uC5B4\xB7\uB465\uADFC \uB9E4\uC5F0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[1.83,0,-.12]],["village-speaker","\uB9C8\uC744 \uBC29\uC1A1 \uD655\uC131\uAE30",dp,16e3,"\uC804\uBD07\uB300 2.2 m \xB7 \uAC00\uB85C\uB300 1.55 m","\uB450 \uB098\uD314\uC5D0\uC11C \uBC29\uC1A1 \uCC28\uC784\uC5D0 \uB9DE\uCDB0 \uB124 \uCC28\uB840 \uC74C\uD30C \uACE0\uB9AC\uAC00 \uD37C\uC9D1\uB2C8\uB2E4.","\uB3C4\uC790\uAE30 \uC560\uC790\xB7\uB9C8\uC744\uBC29\uC1A1 \uD45C\uC9C0\uD310\xB7\uC544\uC5F0 \uB098\uD314\uACFC \uD568\uAED8 \uB098\uD314 \uB0B4\uBD80 \uC74C\uD5A5 \uD0C0\uACF5 \uB9C1\xB7\uB3C4\uD30C\uAD00 \uBAA9, \uD6C4\uBA74 \uBC29\uC218 \uCF00\uC774\uBE14 \uAE00\uB79C\uB4DC \uCEE4\uB125\uD130, \uD45C\uC9C0\uD310 \uB4B7\uBA74 \uCCA0\uC81C \uBE0C\uB798\uD0B7\uC744 \uCD94\uAC00\uD588\uC2B5\uB2C8\uB2E4.",[-.32,0,-1.62]],["jangdok","\uC7A5\uB3C5\uB300",pp,2e4,"\uCC38\uC870\uD615 \uD070 \uB3C5 \uC57D 0.64 m","\uC791\uC740 \uB3C5\uBD80\uD130 \uB69C\uAED1\uC774 \uC19F\uACE0 \uD070 \uB3C5\uBD80\uD130 \uB0B4\uB824\uC549\uC544 \uB450 \uBC88 \uB2EC\uADF8\uB77D\uAC70\uB9BD\uB2C8\uB2E4.","18\uAC01 \uC720\uC57D \uC639\uAE30\xB7\uC790\uC5F0\uC11D \uB3CC\uB2E8\xB7\uB204\uB7F0 \uBB34\uBA85\uCC9C \uB36E\uAC1C\uC640 \uB9E4\uB4ED\uACFC \uD568\uAED8 \uB69C\uAED1 \uC548\uCABD \uD14C\uB450\uB9AC \uD131, \uD070 \uB3C5(\uAC04\uC7A5\xB7\uCC38\uC22F\xB7\uAC74\uACE0\uCD94)\xB7\uC911\uAC04 \uB3C5(\uACE0\uCD94\uC7A5)\xB7\uC791\uC740 \uB3C5(\uB41C\uC7A5) \uB0B4\uBD80 \uC7A5\uB958 \uD45C\uBA74\uC744 \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[1.04,0,-1.73]],["darai","\uBE68\uAC04 \uACE0\uBB34 \uB2E4\uB77C\uC774",fp,12e3,"\uC9C0\uB984 0.80 m \xB7 \uAE4A\uC774 0.30 m","\uB2E4\uB77C\uC774\uAC00 \uBAA8\uC11C\uB9AC\uB85C \uC77C\uC5B4\uC120 \uB4A4 \uAE30\uC6B8\uAE30 \uBC29\uD5A5\uC774 \uB3CC\uBA70 \uBA3C\uC9C0\uB97C \uB0B4\uACE0 \uC8FC\uC800\uC549\uC2B5\uB2C8\uB2E4.","48\uAC01 \uACE0\uBB34 \uBAB8\uCCB4\xB71024px \uBB3C\uB54C\uC640 \uAE01\uD798\uC5D0 \uB354\uD574 \uB4A4\uC9D1\uD600 \uD68C\uC804\uD560 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC11\uBC14\uB2E5 2\uB2E8 \uB3D9\uC2EC\uC6D0 \uBC14\uB2E5 \uB9C1, 8\uAC1C \uBC29\uC0AC\uD615 \uBCF4\uAC15 \uB9AC\uBE0C, \uC0AC\uCD9C \uAC8C\uC774\uD2B8 \uD754\uC801\uACFC 3\uACB9 \uBA3C\uC9C0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-.57,0,1.12]],["crt-tv","\uBE0C\uB77C\uC6B4\uAD00 TV",mp,18e3,"\uB108\uBE44 0.70 m \xB7 \uC548\uD14C\uB098 \uD3EC\uD568 \uC57D 1.04 m","TV\uAC00 \uBC1C\uB05D\uC5D0\uC11C \uB35C\uCEF9\uD558\uACE0 \uD654\uBA74\uC774 \uB450 \uBC88 \uAD6C\uB978 \uB4A4 \uCEEC\uB7EC\uBC14\uAC00 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.","\uACE0\uAD11\uD0DD \uCCAD\uB85D \uC720\uB9AC\xB7\uBCA0\uBCA8 \uD569\uD310 \uCE90\uBE44\uB2DB\xB73\uB2E8 \uC548\uD14C\uB098\uC640 \uD568\uAED8 \uBD80\uD488 \uD3BC\uCE58\uAE30 \uBC0F \uD1B5\uD48D\uAD6C\uC5D0\uC11C \uBCF4\uC774\uB294 \uB0B4\uBD80 CRT \uAE54\uB54C\uAE30, \uAD6C\uB9AC \uD3B8\uD5A5 \uCF54\uC77C, \uB179\uC0C9 PCB \uAE30\uD310\uACFC \uC2A4\uD53C\uCEE4 \uCF58\uC744 \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.",[-2.33,0,1.22]],["rice-cooker","\uAF43\uBB34\uB2AC \uBCF4\uC628\uBC25\uC1A5",gp,16e3,"\uC9C0\uB984 \uC57D 0.32 m \xB7 \uC190\uC7A1\uC774 \uD3EC\uD568 \uC57D 0.37 m","\uC555\uB825\uC774 \uCC28\uBA74 \uC190\uC7A1\uC774\uAC00 \uB4A4\uB85C \uC816\uD600\uC9C0\uACE0 \uB69C\uAED1\uC774 \uB4E4\uB9AC\uBA70 \uAE40\uC774 \uCE58\uC19F\uC2B5\uB2C8\uB2E4.","\uC815\uBA74 \uC911\uC559 \uAF43\uBB34\uB2AC \uB760\xB7\uC2AC\uB86F \uC99D\uAE30\uAD6C\uC640 \uD568\uAED8 \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC218\uC704 \uB208\uAE08 \uB0B4\uC1A5 \uC18D \uC724\uAE30 \uB098\uB294 \uACE0\uBD09 \uD770\uC300\uBC25, \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uC18D\uB69C\uAED1\xB7\uACE0\uBB34 \uD328\uD0B9\xB7\uACBD\uCCA9\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.13,0,.76]],["stand-fan","\uC2A4\uD0E0\uB4DC \uC120\uD48D\uAE30",_p,2e4,"\uB192\uC774 \uC57D 1.2 m \xB7 \uB9DD \uC9C0\uB984 0.62 m","\uB0A0\uAC1C\uAC00 \uD130\uBCF4\uB85C \uAC00\uC18D\uD558\uACE0 \uBC1B\uCE68\uC774 \uB450 \uBC88 \uB6F0\uBA70, \uB450 \uBC88\uC9F8 \uC810\uD504\uAC00 \uB354 \uB0AE\uC2B5\uB2C8\uB2E4.","\uB808\uD37C\uB7F0\uC2A4 \uBE44\uC728\uC5D0 \uB9DE\uCD98 \uBBFC\uD2B8 \uB3D4\xB7\uBC18\uD22C\uBA85 \uB0A0\uAC1C\xB714\uC0B4 \uCCA0\uB9DD\uACFC \uD568\uAED8 \uC810\uD504 \uC2DC \uBCF4\uC774\uB294 \uBC11\uBA74 \uC8FC\uCCA0 \uBB34\uAC8C\uCD94\xB7\uCCB4\uACB0 \uBCFC\uD2B8, \uBAA8\uD130 \uB0B4\uBD80 \uAD6C\uB9AC \uCF54\uC77C \uD78C\uD2B8\uC640 \uD68C\uC804\uCD95 \uBD80\uC2F1\uC744 \uBCF4\uAC15\uD588\uC2B5\uB2C8\uB2E4.",[.6,0,-.22]],["rice-dispenser","\uACC4\uB7C9 \uC300\uD1B5",Tm,3e3,"\uAC00\uB85C 0.40 m \xB7 \uB192\uC774 0.62 m","\uB808\uBC84\uB97C \uB204\uB974\uBA74 \uC300\uC774 \uC3DF\uC544\uC838 \uC11C\uB78D\uC774 \uB118\uCE58\uACE0 \uB69C\uAED1\uC774 \uD401 \uC5F4\uB9BD\uB2C8\uB2E4.","\uBAA8\uC11C\uB9AC\uB97C \uAE4E\uC740 \uD06C\uB9BC\uC0C9 2\uB2E8 \uBAB8\uD1B5\xB7\uAE08\uC18D \uB760\uC640 \uB9AC\uBCB3, \uD558\uB298\uC0C9 \uB808\uBC84\xB7\uAF43\uBB34\uB2AC \uB760, \uC300 \uCC3D \uC218\uC704, \uC606\uBA74 \uACC4\uB7C9 \uB2E4\uC774\uC5BC, \uC11C\uB78D \uC18D \uC300\uB354\uBBF8\uC640 200\uC54C \uB0B1\uC54C \uBB3C\uB9AC\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.8,0,.7],"rice-dispenser.jpg"],["yeontan-stove","\uC5F0\uD0C4 \uD654\uB355",xp,8e3,"\uD654\uB355 \uB192\uC774 0.38 m \xB7 \uC8FC\uC804\uC790 \uD3EC\uD568 0.62 m","\uC8FC\uC804\uC790\uAC00 \uB053\uC5B4 \uB69C\uAED1\uC774 \uD280\uACE0, \uC5F0\uD0C4\uC7AC\uAC00 \uB370\uAD74\uB370\uAD74 \uAD74\uB7EC\uAC11\uB2C8\uB2E4.","\uD568\uC11D \uC6D0\uD1B5 \uD654\uB355\xB722\uAD6C\uBA4D \uC5F0\uD0C4 \uB354\uBBF8\xB7\uAE68\uC9C4 \uC5F0\uD0C4\uC7AC\xB7\uC5F0\uD0C4\uC9D1\uAC8C\xB7\uC591\uC740 \uC8FC\uC804\uC790\uC640 \uBD88\uC528 \uBC1C\uAD11, \uADF8\uC744\uC74C\uACFC \uCC0C\uADF8\uB7EC\uC9D0\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-1.2,0,-.75]],["handcart","\uB9AC\uC5B4\uCE74",Mp,9e3,"\uAE38\uC774 2.1 m \xB7 \uB108\uBE44 1.0 m","\uC9D0\uC744 \uD558\uB098 \uB354 \uC5B9\uC790 \uC190\uC7A1\uC774\uAC00 \uD558\uB298\uB85C \uC19F\uACE0 \uC9D0\uCE78 \uB4A4\uAC00 \uCFF5 \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4.","\uB098\uBB34 \uD310\uC7AC \uC9D0\uCE78\xB7\uD68C\uCCAD\uC0C9 \uCCA0\uC81C \uD504\uB808\uC784\xB712\uC2A4\uD3EC\uD06C \uACE0\uBB34\uBC14\uD034\xB7\uC300\uC790\uB8E8 \uB450 \uD3EC\uB300\uC640 \uBE48 \uB9C8\uB300, \uC190\uC7A1\uC774 \uD398\uC778\uD2B8 \uBC97\uACA8\uC9D0\uACFC \uBC14\uD034 \uD759\uB54C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[2.25,0,1.15]],["popper","\uBEE5\uD280\uAE30 \uAE30\uACC4",bp,1e4,"\uAC00\uB85C 1.6 m \xB7 \uB192\uC774 0.95 m","\uC555\uB825\uACC4\uAC00 \uB05D\uAE4C\uC9C0 \uC624\uB974\uBA74 \uBEE5! \uC18C\uB9AC\uC640 \uD568\uAED8 \uB69C\uAED1\uC774 \uC5F4\uB9AC\uACE0 \uD280\uBC25\uC774 \uC3DF\uC544\uC9D1\uB2C8\uB2E4.","\uADF8\uC744\uB9B0 \uBB34\uC1E0 \uC555\uB825\uD1B5\xB7\uD06C\uB7AD\uD06C\xB7\uB178\uB780 \uD14C \uC555\uB825\uACC4\xB7\uAC00\uC2A4 \uD654\uAD6C\uC640 \uC8FC\uD669 \uAC00\uC2A4\uD1B5\xB7\uCCA0\uB9DD \uD1B5\xB7\uD280\uBC25 \uC790\uB8E8, \uD280\uBC25 90\uC54C \uBB3C\uB9AC\uC640 \uBC18\uB3D9 \uBC00\uB9BC\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[2.38,0,-1.65]],["hojokban","\uC5F4\uB450 \uBAA8 \uD638\uC871\uBC18",np,4e3,"\uC0C1\uD310 \uB108\uBE44 \uC57D 0.46 m","\uD55C\uCABD \uBC1C\uC774 \uB4E4\uC369\uC774\uACE0 \uBC18\uB300\uCABD\uC73C\uB85C \uD55C \uBC88 \uB354 \uD754\uB4E4\uB9B0 \uB4A4 \uC790\uB9AC\uB97C \uC7A1\uC2B5\uB2C8\uB2E4.","\uBD89\uC740 \uAC08\uC0C9 \uC5F4\uB450 \uBAA8 \uC0C1\uD310 \uC544\uB798\uC5D0 S\uC790\uB85C \uD71C \uB124 \uB2E4\uB9AC\uC640 \uC871\uB300\uB97C \uC9F0\uC2B5\uB2C8\uB2E4.",[-1.24,0,1.65]],["najeon-box","\uB9E4\uD654 \uC790\uAC1C\uD568",ip,4e3,"\uB108\uBE44 \uC57D 0.25 m","\uC55E \uC7A5\uC11D\uC774 \uB2EC\uB9B0 \uB69C\uAED1\uC774 \uC5F4\uB9AC\uBA74\uC11C \uC790\uC90F\uBE5B \uC548\uAC10\uC774 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.","\uAC80\uC740 \uCE60 \uC704\uC758 \uAC00\uC9C0\uC640 \uB2E4\uC12F \uC78E \uAF43\uC744 \uCF54\uB4DC\uB85C \uADF8\uB9AC\uACE0 \uAF43\uC78E\uB9C8\uB2E4 \uC790\uAC1C\uC758 \uBE5B\uAE54\uC744 \uB2EC\uB9AC\uD588\uC2B5\uB2C8\uB2E4.",[-1.77,0,1.77]],["yugi-setting","\uB18B\uC8FC\uBC1C\uACFC \uC218\uC800",rp,5e3,"\uC8FC\uBC1C \uC9C0\uB984 \uC57D 0.13 m","\uC190\uC7A1\uC774 \uB2EC\uB9B0 \uB69C\uAED1\uC774 \uB4E4\uB824 \uC8FC\uBC1C \uC548\uCABD\uC744 \uBCF4\uC5EC \uC8FC\uACE0 \uC0B4\uC9DD \uB2EC\uADF8\uB77D\uAC70\uB9BD\uB2C8\uB2E4.","\uB69C\uAED1 \uC788\uB294 \uC8FC\uBC1C\uACFC \uC5F4\uB9B0 \uAD6D\uB300\uC811\uC744 \uB098\uB780\uD788 \uB193\uACE0 \uAE34 \uC21F\uAC00\uB77D\uACFC \uC813\uAC00\uB77D\uC744 \uD55C \uBC8C\uB85C \uB9DE\uCDC4\uC2B5\uB2C8\uB2E4.",[-.95,0,2.05]],["gomusin","\uB313\uB3CC \uAC80\uC815 \uACE0\uBB34\uC2E0",sp,6500,"\uD55C \uC9DD \uAE38\uC774 \uC57D 0.25 m","\uBE48 \uACE0\uBB34\uC2E0 \uB450 \uC9DD\uC774 \uD55C \uBC1C\uC529 \uC5C7\uAC08\uB824 \uD3F4\uC9DD \uB701\uB2C8\uB2E4.","\uCF54\uC640 \uB4A4\uCD95\uC744 \uC62C\uB9AC\uACE0, \uBC1C\uB4F1\uC758 \uAC00\uB85C\uC904\uACFC \uAE4A\uAC8C \uD30C\uC778 \uC2E0 \uC548\uCABD\uC744 \uD55C \uC30D\uC73C\uB85C \uBE5A\uC5C8\uC2B5\uB2C8\uB2E4.",[-2.7,0,.65]],["dosirak","\uB09C\uB86F\uAC00 \uC591\uC740 \uB3C4\uC2DC\uB77D",op,8e3,"\uBAB8\uD1B5 \uB108\uBE44 \uC57D 0.19 m","\uB36E\uAC1C\uAC00 \uC606\uC73C\uB85C \uB4E4\uB9AC\uACE0 \uD770\uBC25 \uC704 \uB2EC\uAC40\uD504\uB77C\uC774\uAC00 \uD55C \uBC88 \uB4E4\uC369\uC785\uB2C8\uB2E4.","\uBAA8\uC11C\uB9AC\uB97C \uB465\uAE00\uB9B0 \uB178\uB780 \uAE08\uC18D \uD1B5, \uB9D0\uC544 \uC811\uC740 \uD14C\uB450\uB9AC, \uB20C\uB7EC \uCC0D\uC740 \uB69C\uAED1\uACFC \uAE40\uCE58 \uCE78\uC744 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4.",[-.18,0,1.95]]].map(([i,t,e,n,r,s,a,o,l=i+".png"])=>({id:i,name:t,create:e,budget:n,size:r,gag:s,difference:a,position:o,ref:l}));var Je=i=>document.getElementById(i),Wh=document.body.dataset.prefix,Sp=Hh.find(i=>i.id===document.body.dataset.item),wp=Je("stage"),wa=Je("scene"),xi=new ol({canvas:wa,antialias:!0,alpha:!1});xi.setPixelRatio(Math.min(devicePixelRatio,2));xi.shadowMap.enabled=!0;xi.shadowMap.type=Go;xi.toneMapping=ya;xi.toneMappingExposure=1.04;xi.outputColorSpace=ze;var ar=new gr,yi=new on(32,1,.003,80),Cr=new hl(yi,wa);Cr.enableDamping=!0;Cr.maxPolarAngle=Math.PI*.48;var{key:Xh}=Zd(ar,xi);Xh.shadow.intensity=.38;var Ps=new Wt(new We(120,120),Tt("#e0dfd4"));Ps.rotation.x=-Math.PI/2;Ps.receiveShadow=!0;Ps.position.y=-.012;ar.add(Ps);var Pr=new Ge;Pr.name="yard";ar.add(Pr);we(Pr,6.75,.12,4.85,"#b6a083",0,-.072,0);var Em="#927757",wm="#aa8b67";for(let i=0;i<10;i++){let t=-3.15+i*.7;Mt(Pr,.031,.046,.47,Em,t,.235,-2.24,7)}for(let i of[.18,.36])It(Pr,[-3.16,i,-2.24],[3.16,i,-2.24],.026,wm,6);for(let i=0;i<33;i++){let t=-3.14+i*71%621*.01,e=-2.12+i*31%19*.008,n=.05+i%4*.018;for(let r of[-1,1])It(Pr,[t,0,e],[t+r*.025,n,e-.014],.009,"#888b63",3,.001)}var ri=Hh.map(i=>{let t=i.create();ar.add(t.root);let e=new Ge;return e.add(Kd(t.root).mesh),ar.add(e),{...i,api:t,contact:e}}),Am=Je("list"),Ap=new Map,Ae=null,Rs=!0,Fi=!1,jh=null,Cs=!1,fl=0;for(let i of ri){let t=document.createElement("button");t.className="row",t.setAttribute("aria-pressed","false");let e=new Image;e.src=Wh+"references/"+i.ref,e.alt="";let n=document.createElement("b");n.textContent=i.name;let r=document.createElement("small");r.textContent=i.api.triangles.toLocaleString()+" \u25B3",t.append(e,n,r),t.onclick=()=>gl(i),Am.append(t),Ap.set(i,t)}function Rm(i){let t=new Set;return i.root.traverse(e=>{e.isGroup&&!["motion",i.root.name].includes(e.name)&&t.add(e.name)}),[...t]}function Aa(){let i=new U,t=new U;Ae?(new Ye().setFromObject(Ae.api.root).getSize(t),new Ye().setFromObject(Ae.api.root).getCenter(i)):(i.set(0,.48,-.18),t.set(6.75,2.2,4.8)),Ae&&Cs&&(Ae.id==="walker-cart"?(i.z+=.5,t.z+=1.1,t.y=Math.max(t.y,1.24)):Ae.id==="kimchi"?(i.x=.065,t.x=.78,t.z=.68):Ae.id==="popper"?(i.x+=.22,t.x+=.55,t.y=Math.max(t.y,1.35)):Ae.id==="handcart"?(i.y+=.18,t.y=Math.max(t.y,1.35)):(t.multiplyScalar(Ae.id==="darai"?1.46:1.24),i.y+=t.y*.055));let e=Ae?Jd(Ae.id):new U(2.8,3.25,6.45),n=Ae?Math.max(t.y,t.x/yi.aspect,t.z*.72/yi.aspect,(t.x+t.z)*.49):Math.max(4.55,7.05/yi.aspect),r=(Ae?1.32:1.13)*n/(2*Math.tan(Tr.degToRad(yi.fov/2)))+(Ae?.id==="walker-cart"?.44:0);Cr.target.copy(i),yi.position.copy(i).addScaledVector(e.normalize(),r),Cr.minDistance=r*.2,Cr.maxDistance=r*3.2,Cr.update();let s=Ae?Math.max(n*1.25,1.2):5;Object.assign(Xh.shadow.camera,{left:-s,right:s,top:s,bottom:-s}),Xh.shadow.camera.updateProjectionMatrix()}function gl(i){Ae=i,Fi=!1,jh=null,Cs=!1,fl++;for(let e of ri)e.api.root.visible=!i||e===i,e.api.root.position.fromArray(i?[0,0,0]:e.position),e.api.root.rotation.y=!i&&e.id==="tiller"?-.68:0,e.contact.position.copy(e.api.root.position),e.contact.rotation.copy(e.api.root.rotation),e.contact.visible=e.api.root.visible,e.api.idleEnabled=Rs,e.api.update(0),Ap.get(e).setAttribute("aria-pressed",String(e===i));Pr.visible=!i,Ps.position.y=i?-6e-4:-.135,ar.background=new Zt(i?"#eeeee7":"#e2e2d4"),Ps.material.color.set(i?"#e3e3d7":"#d4d4c1"),Je("label").textContent=i?i.name:`\uC18C\uD488 ${ri.length}\uC885\uC774 \uB193\uC778 \uB9C8\uB2F9`,Je("gag").textContent=i?"\uAC1C\uADF8!":"\uBAA8\uB450 \uAC1C\uADF8!",Je("explode").hidden=!i,Je("explode").setAttribute("aria-pressed","false"),Je("explode").textContent="\uBD80\uD488 \uD3BC\uCE58\uAE30",Je("stats").textContent=i?i.api.triangles.toLocaleString()+" / "+i.budget.toLocaleString()+" \u25B3":ri.reduce((e,n)=>e+n.api.triangles,0).toLocaleString()+" \u25B3";let t=Je("detail");if(t.replaceChildren(),i){let e=document.createElement("a");e.href=Wh+"references/"+i.ref,e.target="_blank";let n=new Image;n.src=e.href,n.alt=i.name+" \uC0DD\uC131 \uB808\uD37C\uB7F0\uC2A4",e.append(n);let r=document.createElement("div"),s=document.createElement("h2");s.textContent=i.name;let a=document.createElement("p");a.className="muted",a.textContent=i.size;let o=document.createElement("p");o.textContent=i.gag;let l=document.createElement("a");l.href=Wh+"props/"+i.id+"/"+i.id+".preview.html",l.textContent="\uAC1C\uBCC4 \uBBF8\uB9AC\uBCF4\uAE30";let c=document.createElement("a");c.href=e.href,c.target="_blank",c.textContent="\uB808\uD37C\uB7F0\uC2A4 \uC6D0\uBCF8";let h=document.createElement("details"),u=document.createElement("summary");u.textContent="\uBD80\uD488\uACFC \uB808\uD37C\uB7F0\uC2A4 \uCC28\uC774";let p=document.createElement("p");p.textContent=Rm(i.api).join(" \xB7 ");let f=document.createElement("p");f.textContent=i.difference,h.append(u,f,p),r.append(s,a,o,c,l,h),t.append(e,r)}else{let e=document.createElement("div"),n=document.createElement("h2"),r=document.createElement("p");n.textContent="\uD55C \uB9C8\uB2F9\uC5D0 \uB193\uACE0 \uBCF4\uB294 \uC2E4\uC81C \uD06C\uAE30",r.textContent="\uC18C\uD488\uC744 \uB204\uB974\uBA74 \uAC00\uAE4C\uC774\uC11C \uB3CC\uB824 \uBCF4\uACE0, \uC0DD\uC131 \uC774\uBBF8\uC9C0\uC640 \uAC8C\uC784 \uBAA8\uB378\uC744 \uBE44\uAD50\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",e.append(n,r),t.append(e)}Aa()}Je("yard").onclick=()=>gl(null);Je("gag").onclick=()=>{Fi=!1,Rp();let i=++fl;Ae&&!Cs&&(Cs=!0,Aa()),Promise.all((Ae?[Ae]:ri).map(t=>(t.contact.visible=!1,t.api.playGag()))).then(()=>{if(i===fl)for(let t of Ae?[Ae]:ri)t.contact.visible=t.api.root.visible&&!Fi;i===fl&&Cs&&(Cs=!1,Aa())})};Je("idle").onclick=()=>{Rs=!Rs,ri.forEach(i=>i.api.idleEnabled=Rs),Je("idle").setAttribute("aria-pressed",String(Rs)),Je("idle").textContent="\uB300\uAE30 \uB3D9\uC791 "+(Rs?"\uCF1C\uC9D0":"\uAEBC\uC9D0")};function Rp(){Je("explode").setAttribute("aria-pressed",String(Fi)),Je("explode").textContent=Fi?"\uBD80\uD488 \uBAA8\uC73C\uAE30":"\uBD80\uD488 \uD3BC\uCE58\uAE30"}Je("explode").onclick=()=>{Fi=!Fi,Ae.contact.visible=!Fi,Rp()};Je("reset").onclick=Aa;var Tp=new ma,Ep=new xt,ml=null;wa.addEventListener("pointerdown",i=>ml=[i.clientX,i.clientY]);wa.addEventListener("pointerup",i=>{if(!ml||Math.hypot(i.clientX-ml[0],i.clientY-ml[1])>5)return;let t=wa.getBoundingClientRect();Ep.set(2*(i.clientX-t.left)/t.width-1,1-2*(i.clientY-t.top)/t.height),Tp.setFromCamera(Ep,yi);let e=[];for(let a of Ae?[Ae]:ri)a.api.root.traverseVisible(o=>{o.isMesh&&e.push(o)});let n=Tp.intersectObjects(e,!1)[0];if(!n)return;let r=n.object;if(Ae){jh=r.parent.name,Je("label").textContent=Ae.name+" \xB7 "+jh;return}for(;r.parent&&r.parent!==ar;)r=r.parent;let s=ri.find(a=>a.api.root===r);s&&gl(s)});function Cp(){let{width:i,height:t}=wp.getBoundingClientRect();xi.setSize(i,t,!1),yi.aspect=i/t,yi.updateProjectionMatrix(),Aa()}Cp();gl(Sp?ri.find(i=>i.id===Sp.id):null);new ResizeObserver(Cp).observe(wp);var Vh=0;xi.setAnimationLoop(i=>{let t=Vh?Math.min((i-Vh)/1e3,.12):0;Vh=i;for(let e of Ae?[Ae]:ri)e.api.update(t);Ae&&Fi&&Qd(Ae.api.root,1.47,1.29),Cr.update(),xi.render(ar,yi)});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
