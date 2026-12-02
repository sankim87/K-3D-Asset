(()=>{var er={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},nr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Au=0,uc=1,Ru=2;var _a=1,Go=2,ps=3,fs=0,fn=1,se=2,mi=0,va=1,dc=2,pc=3,fc=4,Cu=5;var ms=100,Pu=101,Iu=102,Lu=103,Du=104,Nu=200,Uu=201,Fu=202,Ou=203,Bu=204,zu=205,ku=206,Gu=207,Hu=208,Vu=209,Wu=210,Xu=211,ju=212,qu=213,Yu=214,mc=0,gc=1,_c=2,Ho=3,vc=4,yc=5,xc=6,Mc=7,Zu=0,Ju=1,Ku=2,ei=0,bc=1,Sc=2,Tc=3,ya=4,Ec=5,wc=6,Ac=7;var Rc=300,gs=301,xr=302,Vo=303,Wo=304,xa=306,ln=1e3,ui=1001,ro=1002,pn=1003,$u=1004;var Ma=1005;var rn=1006,Xo=1007;var Mr=1008;var Un=1009,Cc=1010,Pc=1011,_s=1012,jo=1013,Ni=1014,Wn=1015,gi=1016,qo=1017,Yo=1018,vs=1020,Ic=35902,Lc=35899,Qu=1021,td=1022,ni=1023,ir=1026,br=1027,Zo=1028,Jo=1029,ys=1030,Dc=1031;var Nc=1033,Ko=33776,$o=33777,Qo=33778,tl=33779,Uc=35840,Fc=35841,Oc=35842,Bc=35843,zc=36196,kc=37492,Gc=37496,Hc=37488,Vc=37489,Wc=37490,Xc=37491,jc=37808,qc=37809,Yc=37810,Zc=37811,Jc=37812,Kc=37813,$c=37814,Qc=37815,th=37816,eh=37817,nh=37818,ih=37819,rh=37820,sh=37821,ah=36492,oh=36494,lh=36495,ch=36283,hh=36284,uh=36285,dh=36286;var js=2300,so=2301,io=2302,$l=2303,Ql=2400,tc=2401,ec=2402;var ed=0,nd=1,ii="",ze="srgb",mr="srgb-linear",qs="linear",Ee="srgb";var fr=7680;var id=512,rd=513,sd=514,el=515,ad=516,od=517,nl=518,ld=519,nc=35044;var ph="300 es",Pi=2e3,Qr=2001;function Dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){let i=Ys("canvas");return i.style.display="block",i}var Kh={},ts=null;function fh(...i){let t="THREE."+i.shift();ts?ts("log",t,...i):console.log(t,...i)}function hd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){let t="THREE."+(i=hd(i)).shift();if(ts)ts("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){let t="THREE."+(i=hd(i)).shift();if(ts)ts("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zs(...i){let t=i.join(" ");t in Kh||(Kh[t]=!0,Yt(...i))}function ud(i,t,e){return new Promise(function(n,r){setTimeout(function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}},e)})}var dd={[mc]:1,[_c]:6,[vc]:7,[Ho]:5,[gc]:0,[xc]:2,[Mc]:4,[yc]:3},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n!==void 0&&n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,Kr=Math.PI/180,es=180/Math.PI;function Sr(){let i=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(hn[255&i]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[255&t]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[63&e|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[255&n]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function ic(i,t){return(i%t+t)%t}function Vs(i,t,e){return(1-e)*i+e*t}function Jr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var Tr={DEG2RAD:Kr,RAD2DEG:es,generateUUID:Sr,clamp:ae,euclideanModulo:ic,mapLinear:function(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)},inverseLerp:function(i,t,e){return i!==t?(e-i)/(t-i):0},lerp:Vs,damp:function(i,t,e,n){return Vs(i,t,1-Math.exp(-e*n))},pingpong:function(i,t=1){return t-Math.abs(ic(i,2*t)-t)},smoothstep:function(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*(3-2*i)},smootherstep:function(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*i*(i*(6*i-15)+10)},randInt:function(i,t){return i+Math.floor(Math.random()*(t-i+1))},randFloat:function(i,t){return i+Math.random()*(t-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&($h=i);let t=$h+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(i){return i*Kr},radToDeg:function(i){return i*es},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),p=a((t-n)/2),f=s((n-t)/2),_=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*u,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*f,o*h,o*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:_n,denormalize:Jr},Mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],p=s[a+0],f=s[a+1],_=s[a+2],d=s[a+3];if(u!==d||l!==p||c!==f||h!==_){let v=l*p+c*f+h*_+u*d;v<0&&(p=-p,f=-f,_=-_,d=-d,v=-v);let m=1-o;if(v<.9995){let g=Math.acos(v),y=Math.sin(g);m=Math.sin(m*g)/y,l=l*m+p*(o=Math.sin(o*g)/y),c=c*m+f*o,h=h*m+_*o,u=u*m+d*o}else{l=l*m+p*o,c=c*m+f*o,h=h*m+_*o,u=u*m+d*o;let g=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=g,c*=g,h*=g,u*=g}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],p=s[a+1],f=s[a+2],_=s[a+3];return t[e]=o*_+h*u+l*f-c*p,t[e+1]=l*_+h*p+c*u-o*f,t[e+2]=c*_+h*f+o*p-l*u,t[e+3]=h*_-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),p=l(n/2),f=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=p*h*u+c*f*_,this._y=c*f*u-p*h*_,this._z=c*h*_+p*f*u,this._w=c*h*u-p*f*_;break;case"YXZ":this._x=p*h*u+c*f*_,this._y=c*f*u-p*h*_,this._z=c*h*_-p*f*u,this._w=c*h*u+p*f*_;break;case"ZXY":this._x=p*h*u-c*f*_,this._y=c*f*u+p*h*_,this._z=c*h*_+p*f*u,this._w=c*h*u-p*f*_;break;case"ZYX":this._x=p*h*u-c*f*_,this._y=c*f*u+p*h*_,this._z=c*h*_-p*f*u,this._w=c*h*u+p*f*_;break;case"YZX":this._x=p*h*u+c*f*_,this._y=c*f*u+p*h*_,this._z=c*h*_-p*f*u,this._w=c*h*u-p*f*_;break;case"XZY":this._x=p*h*u-c*f*_,this._y=c*f*u-p*h*_,this._z=c*h*_+p*f*u,this._w=c*h*u+p*f*_;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return El.copy(this).projectOnVector(t),this.sub(El)}reflect(t){return this.sub(El.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new N,Qh=new sn,oe=class i{constructor(t,e,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],_=n[8],d=r[0],v=r[3],m=r[6],g=r[1],y=r[4],M=r[7],x=r[2],S=r[5],I=r[8];return s[0]=a*d+o*g+l*x,s[3]=a*v+o*y+l*S,s[6]=a*m+o*M+l*I,s[1]=c*d+h*g+u*x,s[4]=c*v+h*y+u*S,s[7]=c*m+h*M+u*I,s[2]=p*d+f*g+_*x,s[5]=p*v+f*y+_*S,s[8]=p*m+f*M+_*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*s,f=c*s-a*l,_=e*u+n*p+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/_;return t[0]=u*d,t[1]=(r*c-h*n)*d,t[2]=(o*n-r*a)*d,t[3]=p*d,t[4]=(h*e-r*l)*d,t[5]=(r*s-o*e)*d,t[6]=f*d,t[7]=(n*l-c*e)*d,t[8]=(a*e-n*s)*d,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(wl.makeScale(t,e)),this}rotate(t){return this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wl=new oe,tu=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===Ee&&(r.r=Ci(r.r),r.g=Ci(r.g),r.b=Ci(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(r.r=$r(r.r),r.g=$r(r.g),r.b=$r(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?qs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Zs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Zs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:t,whitePoint:n,transfer:qs,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var Me=Np();function Ci(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function $r(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Br,ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Br===void 0&&(Br=Ys("canvas")),Br.width=t.width,Br.height=t.height;let r=Br.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ys("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Ci(s[a]/255);return n.putImageData(r,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*Ci(e[n]/255)):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Up=0,ns=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Al(r[a].image)):s.push(Al(r[a]))}else s=Al(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Fp=0,Rl=new N,vn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Sr(),this.name="",this.source=new ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n:Yt(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ln:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case ln:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null,vn.DEFAULT_MAPPING=Rc,vn.DEFAULT_ANISOTROPY=1;var De=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],_=l[9],d=l[2],v=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-d)<.01&&Math.abs(_-v)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+d)<.1&&Math.abs(_+v)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(f+1)/2,x=(m+1)/2,S=(h+p)/4,I=(u+d)/4,L=(_+v)/4;return y>M&&y>x?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=S/n,s=I/n):M>x?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=S/r,s=L/r):x<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(x),n=I/s,r=L/s),this.set(n,r,s,e),this}let g=Math.sqrt((v-_)*(v-_)+(u-d)*(u-d)+(p-h)*(p-h));return Math.abs(g)<.001&&(g=1),this.x=(v-_)/g,this.y=(u-d)/g,this.z=(p-h)/g,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oo=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:n.depth},s=new vn(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new ns(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Js=class extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ie=class i{constructor(t,e,n,r,s,a,o,l,c,h,u,p,f,_,d,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,u,p,f,_,d,v)}set(t,e,n,r,s,a,o,l,c,h,u,p,f,_,d,v){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=f,m[7]=_,m[11]=d,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,r=1/zr.setFromMatrixColumn(t,0).length(),s=1/zr.setFromMatrixColumn(t,1).length(),a=1/zr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let p=a*h,f=a*u,_=o*h,d=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+_*c,e[5]=p-d*c,e[9]=-o*l,e[2]=d-p*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,_=c*h,d=c*u;e[0]=p+d*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=d+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,_=c*h,d=c*u;e[0]=p-d*o,e[4]=-a*u,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=d-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*u,_=o*h,d=o*u;e[0]=l*h,e[4]=_*c-f,e[8]=p*c+d,e[1]=l*u,e[5]=d*c+p,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,_=o*l,d=o*c;e[0]=l*h,e[4]=d-p*u,e[8]=_*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+_,e[10]=p-d*u}else if(t.order==="XZY"){let p=a*l,f=a*c,_=o*l,d=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+d,e[5]=a*h,e[9]=f*u-_,e[2]=_*u-f,e[6]=o*h,e[10]=d*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,Bp)}lookAt(t,e,n){let r=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),zi.crossVectors(n,An),zi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),zi.crossVectors(n,An)),zi.normalize(),Pa.crossVectors(An,zi),r[0]=zi.x,r[4]=Pa.x,r[8]=An.x,r[1]=zi.y,r[5]=Pa.y,r[9]=An.y,r[2]=zi.z,r[6]=Pa.z,r[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],_=n[2],d=n[6],v=n[10],m=n[14],g=n[3],y=n[7],M=n[11],x=n[15],S=r[0],I=r[4],L=r[8],A=r[12],F=r[1],P=r[5],C=r[9],O=r[13],H=r[2],Y=r[6],G=r[10],T=r[14],X=r[3],lt=r[7],at=r[11],q=r[15];return s[0]=a*S+o*F+l*H+c*X,s[4]=a*I+o*P+l*Y+c*lt,s[8]=a*L+o*C+l*G+c*at,s[12]=a*A+o*O+l*T+c*q,s[1]=h*S+u*F+p*H+f*X,s[5]=h*I+u*P+p*Y+f*lt,s[9]=h*L+u*C+p*G+f*at,s[13]=h*A+u*O+p*T+f*q,s[2]=_*S+d*F+v*H+m*X,s[6]=_*I+d*P+v*Y+m*lt,s[10]=_*L+d*C+v*G+m*at,s[14]=_*A+d*O+v*T+m*q,s[3]=g*S+y*F+M*H+x*X,s[7]=g*I+y*P+M*Y+x*lt,s[11]=g*L+y*C+M*G+x*at,s[15]=g*A+y*O+M*T+x*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],_=t[3],d=t[7],v=t[11],m=t[15],g=l*f-c*p,y=o*f-c*u,M=o*p-l*u,x=a*f-c*h,S=a*p-l*h,I=a*u-o*h;return e*(d*g-v*y+m*M)-n*(_*g-v*x+m*S)+r*(_*y-d*x+m*I)-s*(_*M-d*S+v*I)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],_=t[12],d=t[13],v=t[14],m=t[15],g=e*o-n*a,y=e*l-r*a,M=e*c-s*a,x=n*l-r*o,S=n*c-s*o,I=r*c-s*l,L=h*d-u*_,A=h*v-p*_,F=h*m-f*_,P=u*v-p*d,C=u*m-f*d,O=p*m-f*v,H=g*O-y*C+M*P+x*F-S*A+I*L;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/H;return t[0]=(o*O-l*C+c*P)*Y,t[1]=(r*C-n*O-s*P)*Y,t[2]=(d*I-v*S+m*x)*Y,t[3]=(p*S-u*I-f*x)*Y,t[4]=(l*F-a*O-c*A)*Y,t[5]=(e*O-r*F+s*A)*Y,t[6]=(v*M-_*I-m*y)*Y,t[7]=(h*I-p*M+f*y)*Y,t[8]=(a*C-o*F+c*L)*Y,t[9]=(n*F-e*C-s*L)*Y,t[10]=(_*S-d*M+m*g)*Y,t[11]=(u*M-h*S-f*g)*Y,t[12]=(o*A-a*P-l*L)*Y,t[13]=(e*P-n*A+r*L)*Y,t[14]=(d*y-_*x-v*g)*Y,t[15]=(h*x-u*y+p*g)*Y,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,p=s*c,f=s*h,_=s*u,d=a*h,v=a*u,m=o*u,g=l*c,y=l*h,M=l*u,x=n.x,S=n.y,I=n.z;return r[0]=(1-(d+m))*x,r[1]=(f+M)*x,r[2]=(_-y)*x,r[3]=0,r[4]=(f-M)*S,r[5]=(1-(p+m))*S,r[6]=(v+g)*S,r[7]=0,r[8]=(_+y)*I,r[9]=(v-g)*I,r[10]=(1-(p+d))*I,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let a=zr.set(r[0],r[1],r[2]).length(),o=zr.set(r[4],r[5],r[6]).length(),l=zr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Kn.copy(this);let c=1/a,h=1/o,u=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,e.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-r),p=(e+t)/(e-t),f=(n+r)/(n-r),_,d;if(l)_=s/(a-s),d=a*s/(a-s);else if(o===Pi)_=-(a+s)/(a-s),d=-2*a*s/(a-s);else{if(o!==Qr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);_=-a/(a-s),d=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-r),p=-(e+t)/(e-t),f=-(n+r)/(n-r),_,d;if(l)_=1/(a-s),d=a/(a-s);else if(o===Pi)_=-2/(a-s),d=-(a+s)/(a-s);else{if(o!==Qr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);_=-1/(a-s),d=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zr=new N,Kn=new ie,Op=new N(0,0,0),Bp=new N(1,1,1),zi=new N,Pa=new N,An=new N,nu=new ie,iu=new sn,Mn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],p=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ae(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},zp=0,ru=new N,kr=new sn,Si=new ie,Ia=new N,Fs=new N,kp=new N,Gp=new sn,su=new N(1,0,0),au=new N(0,1,0),ou=new N(0,0,1),lu={type:"added"},Hp={type:"removed"},Gr={type:"childadded",child:null},Cl={type:"childremoved",child:null},qe=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Mn,n=new sn,r=new N(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ie},normalMatrix:{value:new oe}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(su,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(su,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Fs,Ia,this.up):Si.lookAt(Ia,Fs,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),kr.setFromRotationMatrix(Si),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hp),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};qe.DEFAULT_UP=new N(0,1,0),qe.DEFAULT_MATRIX_AUTO_UPDATE=!0,qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ge=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vp={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let d of t.hand.values()){let v=e.getJointPose(d,n),m=this._getHandJoint(c,d);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&p>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},La={h:0,s:0,l:0};function Pl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+6*(t-i)*e:e<.5?t:e<2/3?i+6*(t-i)*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Me.workingColorSpace){if(t=ic(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Pl(a,s,t+1/3),this.g=Pl(a,s,t),this.b=Pl(a,s,t-1/3)}return Me.colorSpaceToWorking(this,r),this}setStyle(t,e=ze){function n(s){s!==void 0&&parseFloat(s)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Me.workingToColorSpace(un.copy(this),t),65536*Math.round(ae(255*un.r,0,255))+256*Math.round(ae(255*un.g,0,255))+Math.round(ae(255*un.b,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(un.copy(this),e);let n=un.r,r=un.g,s=un.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=ze){Me.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,r=un.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(La);let n=Vs(ki.h,La.h,e),r=Vs(ki.s,La.s,e),s=Vs(ki.l,La.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Zt;Zt.NAMES=pd;var gr=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new N,Ti=new N,Il=new N,Ei=new N,Hr=new N,Vr=new N,cu=new N,Ll=new N,Dl=new N,Nl=new N,Ul=new De,Fl=new De,Ol=new De,Ri=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),$n.subVectors(t,e),r.cross($n);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){$n.subVectors(r,e),Ti.subVectors(n,e),Il.subVectors(t,e);let a=$n.dot($n),o=$n.dot(Ti),l=$n.dot(Il),c=Ti.dot(Ti),h=Ti.dot(Il),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,_=(a*h-o*l)*p;return s.set(1-f-_,_,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ul,s.x),a.addScaledVector(Fl,s.y),a.addScaledVector(Ol,s.z),a}static isFrontFacing(t,e,n,r){return $n.subVectors(n,e),Ti.subVectors(t,e),$n.cross(Ti).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),.5*$n.cross(Ti).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Hr.subVectors(r,n),Vr.subVectors(s,n),Ll.subVectors(t,n);let l=Hr.dot(Ll),c=Vr.dot(Ll);if(l<=0&&c<=0)return e.copy(n);Dl.subVectors(t,r);let h=Hr.dot(Dl),u=Vr.dot(Dl);if(h>=0&&u<=h)return e.copy(r);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Hr,a);Nl.subVectors(t,s);let f=Hr.dot(Nl),_=Vr.dot(Nl);if(_>=0&&f<=_)return e.copy(s);let d=f*c-l*_;if(d<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Vr,o);let v=h*_-f*u;if(v<=0&&u-h>=0&&f-_>=0)return cu.subVectors(s,r),o=(u-h)/(u-h+(f-_)),e.copy(r).addScaledVector(cu,o);let m=1/(v+d+p);return a=d*m,o=p*m,e.copy(n).addScaledVector(Hr,a).addScaledVector(Vr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ye=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(s,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),Na.subVectors(this.max,Os),Wr.subVectors(t.a,Os),Xr.subVectors(t.b,Os),jr.subVectors(t.c,Os),Gi.subVectors(Xr,Wr),Hi.subVectors(jr,Xr),hr.subVectors(Wr,jr);let e=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-hr.z,hr.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,hr.z,0,-hr.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-hr.y,hr.x,0];return!!Bl(e,Wr,Xr,jr,Na)&&(e=[1,0,0,0,1,0,0,0,1],!!Bl(e,Wr,Xr,jr,Na)&&(Ua.crossVectors(Gi,Hi),e=[Ua.x,Ua.y,Ua.z],Bl(e,Wr,Xr,jr,Na)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Qn).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new N,new N,new N,new N,new N,new N,new N,new N],Qn=new N,Da=new Ye,Wr=new N,Xr=new N,jr=new N,Gi=new N,Hi=new N,hr=new N,Os=new N,Na=new N,Ua=new N,ur=new N;function Bl(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ur.fromArray(i,s);let o=r.x*Math.abs(ur.x)+r.y*Math.abs(ur.y)+r.z*Math.abs(ur.z),l=t.dot(ur),c=e.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Cm=Wp();function Wp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var je=new N,Fa=new Mt,Xp=0,dn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_n(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jr(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jr(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jr(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),r=_n(r,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nc&&(t.usage=this.usage),t}};var Ks=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $s=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ut=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},jp=new Ye,Bs=new N,zl=new N,Hn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jp.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);let e=Bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=.5*(n-this.radius);this.center.addScaledVector(Bs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(zl)),this.expandByPoint(Bs.copy(t.center).sub(zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qp=0,kn=new ie,kl=new qe,qr=new N,Rn=new Ye,zs=new Ye,nn=new N,re=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new((function(e){for(let n=e.length-1;n>=0;--n)if(e[n]>=65535)return!0;return!1})(t)?$s:Ks)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new oe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ye);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new N,1/0);if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Rn.min,zs.min),Rn.expandByPoint(nn),nn.addVectors(Rn.max,zs.max),Rn.expandByPoint(nn)):(Rn.expandByPoint(zs.min),Rn.expandByPoint(zs.max))}Rn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)nn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(nn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nn.fromBufferAttribute(o,c),l&&(qr.fromBufferAttribute(t,c),nn.add(qr)),r=Math.max(r,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new N,l[L]=new N;let c=new N,h=new N,u=new N,p=new Mt,f=new Mt,_=new Mt,d=new N,v=new N;function m(L,A,F){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,F),p.fromBufferAttribute(s,L),f.fromBufferAttribute(s,A),_.fromBufferAttribute(s,F),h.sub(c),u.sub(c),f.sub(p),_.sub(p);let P=1/(f.x*_.y-_.x*f.y);isFinite(P)&&(d.copy(h).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(P),v.copy(u).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(P),o[L].add(d),o[A].add(d),o[F].add(d),l[L].add(v),l[A].add(v),l[F].add(v))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let L=0,A=g.length;L<A;++L){let F=g[L],P=F.start;for(let C=P,O=P+F.count;C<O;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new N,M=new N,x=new N,S=new N;function I(L){x.fromBufferAttribute(r,L),S.copy(x);let A=o[L];y.copy(A),y.sub(x.multiplyScalar(x.dot(A))).normalize(),M.crossVectors(S,A);let F=M.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,F)}for(let L=0,A=g.length;L<A;++L){let F=g[L],P=F.start;for(let C=P,O=P+F.count;C<O;C+=3)I(t.getX(C+0)),I(t.getX(C+1)),I(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new N,s=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let p=0,f=t.count;p<f;p+=3){let _=t.getX(p+0),d=t.getX(p+1),v=t.getX(p+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,d),a.fromBufferAttribute(e,v),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,d),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,_=0;for(let d=0,v=l.length;d<v;d++){f=o.isInterleavedBufferAttribute?l[d]*o.data.stride+o.offset:l[d]*h;for(let m=0;m<h;m++)p[_++]=c[f++]}return new dn(p,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=t(r[o],n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let p=t(c[h],n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pm=new N;var Yp=0,Ii=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n:Yt(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Im=new N,Lm=new N,Dm=new N,Nm=new Mt,Um=new Mt,Fm=new ie,Om=new N,Bm=new N,zm=new N,km=new Mt,Gm=new Mt,Hm=new Mt;var Vm=new N,Wm=new N;var Ai=new N,Gl=new N,Oa=new N,Vi=new N,Hl=new N,Ba=new N,Vl=new N,pi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Gl.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(Gl);let s=.5*t.distanceTo(e),a=-this.direction.dot(Oa),o=Vi.dot(this.direction),l=-Vi.dot(Oa),c=Vi.lengthSq(),h=Math.abs(1-a*a),u,p,f,_;if(h>0)if(u=a*l-o,p=a*o-l,_=s*h,u>=0)if(p>=-_)if(p<=_){let d=1/h;u*=d,p*=d,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=s,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-_?(u=Math.max(0,-(-a*s+o)),p=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+p*(p+2*l)+c):p<=_?(u=0,p=Math.min(Math.max(-s,-l),s),f=p*(p+2*l)+c):(u=Math.max(0,-(a*s+o)),p=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+p*(p+2*l)+c);else p=a>0?-s:s,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Gl).addScaledVector(Oa,p),f}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),r=Ai.dot(Ai)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,r=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,r=(t.min.x-p.x)*c),h>=0?(s=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,e)))}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,r,s){Hl.subVectors(e,t),Ba.subVectors(n,t),Vl.crossVectors(Hl,Ba);let a,o=this.direction.dot(Vl);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Vi.subVectors(this.origin,t);let l=a*this.direction.dot(Ba.crossVectors(Vi,Ba));if(l<0)return null;let c=a*this.direction.dot(Hl.cross(Vi));if(c<0||l+c>o)return null;let h=-a*Vi.dot(Vl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Li=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hu=new ie,dr=new pi,za=new Hn,uu=new N,ka=new N,Ga=new N,Ha=new N,Wl=new N,Va=new N,du=new N,Wa=new N,Wt=class extends qe{constructor(t=new re,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Va.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Wl.fromBufferAttribute(u,t),a?Va.addScaledVector(Wl,h):Va.addScaledVector(Wl.sub(e),h))}e.add(Va)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),dr.copy(t.ray).recast(t.near),za.containsPoint(dr.origin)===!1&&(dr.intersectSphere(za,uu)===null||dr.origin.distanceToSquared(uu)>(t.far-t.near)**2))return;hu.copy(s).invert(),dr.copy(t.ray).applyMatrix4(hu),n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,dr)}}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,d=p.length;_<d;_++){let v=p[_],m=a[v.materialIndex];for(let g=Math.max(v.start,f.start),y=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));g<y;g+=3)r=Xa(this,m,t,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let _=Math.max(0,f.start),d=Math.min(o.count,f.start+f.count);_<d;_+=3)r=Xa(this,a,t,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),e.push(r));else if(l!==void 0)if(Array.isArray(a))for(let _=0,d=p.length;_<d;_++){let v=p[_],m=a[v.materialIndex];for(let g=Math.max(v.start,f.start),y=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));g<y;g+=3)r=Xa(this,m,t,n,c,h,u,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let _=Math.max(0,f.start),d=Math.min(l.count,f.start+f.count);_<d;_+=3)r=Xa(this,a,t,n,c,h,u,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}};function Xa(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,ka),i.getVertexPosition(l,Ga),i.getVertexPosition(c,Ha);let h=(function(u,p,f,_,d,v,m,g){let y;if(y=p.side===1?_.intersectTriangle(m,v,d,!0,g):_.intersectTriangle(d,v,m,p.side===0,g),y===null)return null;Wa.copy(g),Wa.applyMatrix4(u.matrixWorld);let M=f.ray.origin.distanceTo(Wa);return M<f.near||M>f.far?null:{distance:M,point:Wa.clone(),object:u}})(i,t,e,n,ka,Ga,Ha,du);if(h){let u=new N;Ri.getBarycoord(du,ka,Ga,Ha,u),r&&(h.uv=Ri.getInterpolatedAttribute(r,o,l,c,u,new Mt)),s&&(h.uv1=Ri.getInterpolatedAttribute(s,o,l,c,u,new Mt)),a&&(h.normal=Ri.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new N,materialIndex:0};Ri.getNormal(ka,Ga,Ha,p.normal),h.face=p,h.barycoord=u}return h}var Xm=new N,jm=new De,qm=new De,Ym=new N,Zm=new ie,Jm=new N,Km=new Hn,$m=new ie,Qm=new pi;var Qs=class extends vn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=1003,h=1003,u,p){super(null,a,o,l,c,h,r,s,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tg=new ie,eg=new ie;var ta=class extends dn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yr=new ie,pu=new ie,ja=[],fu=new Ye,Zp=new ie,ks=new Wt,Gs=new Hn,qi=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(16*n),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ye),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yr),fu.copy(t.boundingBox).applyMatrix4(Yr),this.boundingBox.union(fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yr),Gs.copy(t.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=t*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Yr),pu.multiplyMatrices(n,Yr),ks.matrixWorld=pu,ks.raycast(t,ja);for(let a=0,o=ja.length;a<o;a++){let l=ja[a];l.instanceId=s,l.object=this,e.push(l)}ja.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(r*this.count),r,this.count,Zo,Wn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xl=new N,Jp=new N,Kp=new oe,Gn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Xl.subVectors(n,e).cross(Jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Xl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kp.getNormalMatrix(t),r=this.coplanarPoint(Xl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pr=new Hn,$p=new Mt(.5,.5),qa=new N,Yi=class{constructor(t=new Gn,e=new Gn,n=new Gn,r=new Gn,s=new Gn,a=new Gn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],p=s[6],f=s[7],_=s[8],d=s[9],v=s[10],m=s[11],g=s[12],y=s[13],M=s[14],x=s[15];if(r[0].setComponents(c-a,f-h,m-_,x-g).normalize(),r[1].setComponents(c+a,f+h,m+_,x+g).normalize(),r[2].setComponents(c+o,f+u,m+d,x+y).normalize(),r[3].setComponents(c-o,f-u,m-d,x-y).normalize(),n)r[4].setComponents(l,p,v,M).normalize(),r[5].setComponents(c-l,f-p,m-v,x-M).normalize();else if(r[4].setComponents(c-l,f-p,m-v,x-M).normalize(),e===Pi)r[5].setComponents(c+l,f+p,m+v,x+M).normalize();else{if(e!==Qr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);r[5].setComponents(l,p,v,M).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let e=$p.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(qa.x=r.normal.x>0?t.max.x:t.min.x,qa.y=r.normal.y>0?t.max.y:t.min.y,qa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oi=new ie,li=new Yi,co=class i{constructor(){this.coordinateSystem=Pi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),li.setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth),li.containsPoint(t))return!0}return!1}clone(){return new i}};var rc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},ng=new ie,ig=new Zt(1,1,1),rg=new Yi,sg=new co,ag=new Ye,og=new Hn,lg=new N,cg=new N,hg=new N,ug=new rc,dg=new Wt;var pg=new N,fg=new N,mg=new ie,gg=new pi,_g=new Hn,vg=new N,yg=new N;var xg=new N,Mg=new N;var bg=new ie,Sg=new pi,Tg=new Hn,Eg=new N;var ea=class extends vn{constructor(t=[],e=301,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},In=class extends vn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zi=class extends vn{constructor(t,e,n=1014,r,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==ir&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ho=class extends Zi{constructor(t,e=1014,n=301,r,s,a=1003,o=1003,l,c=1026){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ln=class i extends re{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;function _(d,v,m,g,y,M,x,S,I,L,A){let F=M/I,P=x/L,C=M/2,O=x/2,H=S/2,Y=I+1,G=L+1,T=0,X=0,lt=new N;for(let at=0;at<G;at++){let q=at*P-O;for(let Z=0;Z<Y;Z++){let K=Z*F-C;lt[d]=K*g,lt[v]=q*y,lt[m]=H,c.push(lt.x,lt.y,lt.z),lt[d]=0,lt[v]=0,lt[m]=S>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Z/I),u.push(1-at/L),T+=1}}for(let at=0;at<L;at++)for(let q=0;q<I;q++){let Z=p+q+Y*at,K=p+q+Y*(at+1),J=p+(q+1)+Y*(at+1),B=p+(q+1)+Y*at;l.push(Z,K,B),l.push(K,J,B),X+=6}o.addGroup(f,X,A),f+=X,p+=T}_("z","y","x",-1,-1,n,e,t,a,s,0),_("z","y","x",1,-1,n,e,-t,a,s,1),_("x","z","y",1,1,t,n,e,r,a,2),_("x","z","y",1,-1,t,n,-e,r,a,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},uo=class i extends re{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,f=2*u+p,_=2*n+s,d=r+1,v=new N,m=new N;for(let g=0;g<=_;g++){let y=0,M=0,x=0,S=0;if(g<=n){let A=g/n,F=A*Math.PI/2;M=-h-t*Math.cos(F),x=t*Math.sin(F),S=-t*Math.cos(F),y=A*u}else if(g<=n+s){let A=(g-n)/s;M=A*e-h,x=t,S=0,y=u+A*p}else{let A=(g-n-s)/n,F=A*Math.PI/2;M=h+t*Math.sin(F),x=t*Math.cos(F),S=t*Math.sin(F),y=u+p+A*u}let I=Math.max(0,Math.min(1,y/f)),L=0;g===0?L=.5/r:g===_&&(L=-.5/r);for(let A=0;A<=r;A++){let F=A/r,P=F*Math.PI*2,C=Math.sin(P),O=Math.cos(P);m.x=-x*O,m.y=M,m.z=x*C,o.push(m.x,m.y,m.z),v.set(-x*O,S,x*C),v.normalize(),l.push(v.x,v.y,v.z),c.push(F+L,I)}if(g>0){let A=(g-1)*d;for(let F=0;F<r;F++){let P=A+F,C=A+F+1,O=g*d+F,H=g*d+F+1;a.push(P,C,O),a.push(C,H,O)}}}this.setIndex(a),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ji=class i extends re{constructor(t=1,e=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new N,h=new Mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class i extends re{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],p=[],f=[],_=0,d=[],v=n/2,m=0;function g(y){let M=_,x=new Mt,S=new N,I=0,L=y===!0?t:e,A=y===!0?1:-1;for(let P=1;P<=r;P++)u.push(0,v*A,0),p.push(0,A,0),f.push(.5,.5),_++;let F=_;for(let P=0;P<=r;P++){let C=P/r*l+o,O=Math.cos(C),H=Math.sin(C);S.x=L*H,S.y=v*A,S.z=L*O,u.push(S.x,S.y,S.z),p.push(0,A,0),x.x=.5*O+.5,x.y=.5*H*A+.5,f.push(x.x,x.y),_++}for(let P=0;P<r;P++){let C=M+P,O=F+P;y===!0?h.push(O,O+1,C):h.push(O+1,O,C),I+=3}c.addGroup(m,I,y===!0?1:2),m+=I}(function(){let y=new N,M=new N,x=0,S=(e-t)/n;for(let I=0;I<=s;I++){let L=[],A=I/s,F=A*(e-t)+t;for(let P=0;P<=r;P++){let C=P/r,O=C*l+o,H=Math.sin(O),Y=Math.cos(O);M.x=F*H,M.y=-A*n+v,M.z=F*Y,u.push(M.x,M.y,M.z),y.set(H,S,Y).normalize(),p.push(y.x,y.y,y.z),f.push(C,1-A),L.push(_++)}d.push(L)}for(let I=0;I<r;I++)for(let L=0;L<s;L++){let A=d[L][I],F=d[L+1][I],P=d[L+1][I+1],C=d[L][I+1];(t>0||L!==0)&&(h.push(A,F,C),x+=3),(e>0||L!==s-1)&&(h.push(F,P,C),x+=3)}c.addGroup(m,x,0),m+=x})(),a===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(p,3)),this.setAttribute("uv",new Ut(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ss=class i extends bn{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ki=class i extends re{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];function o(f,_,d,v){let m=v+1,g=[];for(let y=0;y<=m;y++){g[y]=[];let M=f.clone().lerp(d,y/m),x=_.clone().lerp(d,y/m),S=m-y;for(let I=0;I<=S;I++)g[y][I]=I===0&&y===m?M:M.clone().lerp(x,I/S)}for(let y=0;y<m;y++)for(let M=0;M<2*(m-y)-1;M++){let x=Math.floor(M/2);M%2==0?(l(g[y][x+1]),l(g[y+1][x]),l(g[y][x])):(l(g[y][x+1]),l(g[y+1][x+1]),l(g[y+1][x]))}}function l(f){s.push(f.x,f.y,f.z)}function c(f,_){let d=3*f;_.x=t[d+0],_.y=t[d+1],_.z=t[d+2]}function h(f,_,d,v){v<0&&f.x===1&&(a[_]=f.x-1),d.x===0&&d.z===0&&(a[_]=v/2/Math.PI+.5)}function u(f){return Math.atan2(f.z,-f.x)}function p(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}(function(f){let _=new N,d=new N,v=new N;for(let m=0;m<e.length;m+=3)c(e[m+0],_),c(e[m+1],d),c(e[m+2],v),o(_,d,v,f)})(r),(function(f){let _=new N;for(let d=0;d<s.length;d+=3)_.x=s[d+0],_.y=s[d+1],_.z=s[d+2],_.normalize().multiplyScalar(f),s[d+0]=_.x,s[d+1]=_.y,s[d+2]=_.z})(n),(function(){let f=new N;for(let _=0;_<s.length;_+=3){f.x=s[_+0],f.y=s[_+1],f.z=s[_+2];let d=u(f)/2/Math.PI+.5,v=p(f)/Math.PI+.5;a.push(d,1-v)}(function(){let _=new N,d=new N,v=new N,m=new N,g=new Mt,y=new Mt,M=new Mt;for(let x=0,S=0;x<s.length;x+=9,S+=6){_.set(s[x+0],s[x+1],s[x+2]),d.set(s[x+3],s[x+4],s[x+5]),v.set(s[x+6],s[x+7],s[x+8]),g.set(a[S+0],a[S+1]),y.set(a[S+2],a[S+3]),M.set(a[S+4],a[S+5]),m.copy(_).add(d).add(v).divideScalar(3);let I=u(m);h(g,S+0,_,I),h(y,S+2,d,I),h(M,S+4,v,I)}})(),(function(){for(let _=0;_<a.length;_+=6){let d=a[_+0],v=a[_+2],m=a[_+4],g=Math.max(d,v,m),y=Math.min(d,v,m);g>.9&&y<.1&&(d<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),m<.2&&(a[_+4]+=1))}})()})(),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(s.slice(),3)),this.setAttribute("uv",new Ut(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},po=class i extends Ki{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ya=new N,Za=new N,jl=new N,Ja=new Ri,fo=class extends re{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(Kr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p={},f=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:d,b:v,c:m}=Ja;if(d.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Ja.getNormal(jl),u[0]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,u[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let y=(g+1)%3,M=u[g],x=u[y],S=Ja[h[g]],I=Ja[h[y]],L=`${M}_${x}`,A=`${x}_${M}`;A in p&&p[A]?(jl.dot(p[A].normal)<=s&&(f.push(S.x,S.y,S.z),f.push(I.x,I.y,I.z)),p[A]=null):L in p||(p[L]={index0:c[g],index1:c[y],normal:jl.clone()})}}for(let _ in p)if(p[_]){let{index0:d,index1:v}=p[_];Ya.fromBufferAttribute(o,d),Za.fromBufferAttribute(o,v),f.push(Ya.x,Ya.y,Ya.z),f.push(Za.x,Za.y,Za.z)}this.setAttribute("position",new Ut(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;a=e||t*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Mt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,r=[],s=[],a=[],o=new N,l=new ie;for(let f=0;f<=t;f++){let _=f/t;r[f]=this.getTangentAt(_,new N)}s[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(ae(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(ae(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let _=1;_<=t;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],f*_)),a[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},as=class extends Dn{constructor(t=0,e=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Mt){let n=e,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mo=class extends as{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,f*=h,r(a,o,p,f)},calc:function(s){let a=s*s;return i+t*s+e*a+n*(a*s)}}}var Ka=new N,ql=new mh,Yl=new mh,Zl=new mh,$i=class extends Dn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new N){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Ka.subVectors(r[0],r[1]).add(r[0]),o=Ka);let u=r[c%s],p=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Ka.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ka),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(o.distanceToSquared(u),f),d=Math.pow(u.distanceToSquared(p),f),v=Math.pow(p.distanceToSquared(l),f);d<1e-4&&(d=1),_<1e-4&&(_=d),v<1e-4&&(v=d),ql.initNonuniformCatmullRom(o.x,u.x,p.x,l.x,_,d,v),Yl.initNonuniformCatmullRom(o.y,u.y,p.y,l.y,_,d,v),Zl.initNonuniformCatmullRom(o.z,u.z,p.z,l.z,_,d,v)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(o.x,u.x,p.x,l.x,this.tension),Yl.initCatmullRom(o.y,u.y,p.y,l.y,this.tension),Zl.initCatmullRom(o.z,u.z,p.z,l.z,this.tension));return n.set(ql.calc(h),Yl.calc(h),Zl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new N().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mu(i,t,e,n,r){let s=.5*(n-t),a=.5*(r-e),o=i*i;return(2*e-2*n+s+a)*(i*o)+(-3*e+3*n-2*s-a)*o+s*i+e}function Ws(i,t,e,n){return(function(r,s){let a=1-r;return a*a*s})(i,t)+(function(r,s){return 2*(1-r)*r*s})(i,e)+(function(r,s){return r*r*s})(i,n)}function Xs(i,t,e,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,t)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,e)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var ia=class extends Dn{constructor(t=new Mt,e=new Mt,n=new Mt,r=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Mt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Xs(t,r.x,s.x,a.x,o.x),Xs(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends Dn{constructor(t=new N,e=new N,n=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new N){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Xs(t,r.x,s.x,a.x,o.x),Xs(t,r.y,s.y,a.y,o.y),Xs(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends Dn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Di=class extends Dn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Dn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Ws(t,r.x,s.x,a.x),Ws(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends Dn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Ws(t,r.x,s.x,a.x),Ws(t,r.y,s.y,a.y),Ws(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(mu(o,l.x,c.x,h.x,u.x),mu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Mt().fromArray(r))}return this}},_o=Object.freeze({__proto__:null,ArcCurve:mo,CatmullRomCurve3:$i,CubicBezierCurve:ia,CubicBezierCurve3:go,EllipseCurve:as,LineCurve:ra,LineCurve3:Di,QuadraticBezierCurve:sa,QuadraticBezierCurve3:_r,SplineCurve:aa}),Qi=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _o[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new _o[r.type]().fromJSON(r))}return this}},oa=class extends Qi{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ra(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new sa(this.currentPoint.clone(),new Mt(t,e),new Mt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new ia(this.currentPoint.clone(),new Mt(t,e),new Mt(n,r),new Mt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new as(t,e,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ze=class extends oa{constructor(t){super(t),this.uuid=Sr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new oa().fromJSON(r))}return this}};function Qp(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=gu(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,u,p,f){let _=[];for(let d=0,v=u.length;d<v;d++){let m=gu(h,u[d]*f,d<v-1?u[d+1]*f:h.length,f,!1);m===m.next&&(m.steiner=!0),_.push(o0(m))}_.sort(r0);for(let d=0;d<_.length;d++)p=s0(_[d],p);return p})(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let p=e;p<r;p+=e){let f=i[p],_=i[p+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return la(s,a,e,o,l,c,0),a}function gu(i,t,e,n,r){let s;if(r===(function(a,o,l,c){let h=0;for(let u=o,p=l-c;u<l;u+=c)h+=(a[p]-a[u])*(a[u+1]+a[p+1]),p=u;return h})(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=_u(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=_u(a/n|0,i[a],i[a+1],s);return s&&os(s,s.next)&&(ha(s),s=s.next),s}function vr(i,t){if(!i)return i;t||(t=i);let e,n=i;do if(e=!1,n.steiner||!os(n,n.next)&&ke(n.prev,n,n.next)!==0)n=n.next;else{if(ha(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function la(i,t,e,n,r,s,a){if(!i)return;!a&&s&&(function(l,c,h,u){let p=l;do p.z===0&&(p.z=sc(p.x,p.y,c,h,u)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==l);p.prevZ.nextZ=null,p.prevZ=null,(function(f){let _,d=1;do{let v,m=f;f=null;let g=null;for(_=0;m;){_++;let y=m,M=0;for(let S=0;S<d&&(M++,y=y.nextZ,y);S++);let x=d;for(;M>0||x>0&&y;)M!==0&&(x===0||!y||m.z<=y.z)?(v=m,m=m.nextZ,M--):(v=y,y=y.nextZ,x--),g?g.nextZ=v:f=v,v.prevZ=g,g=v;m=y}g.nextZ=null,d*=2}while(_>1)})(p)})(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?e0(i,n,r,s):t0(i))t.push(l.i,i.i,c.i),ha(i),i=c.next,o=c.next;else if((i=c)===o){a?a===1?la(i=n0(vr(i),t),t,e,n,r,s,2):a===2&&i0(i,t,e,n,r,s):la(vr(i),t,e,n,r,s,1);break}}}function t0(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),u=Math.min(o,l,c),p=Math.max(r,s,a),f=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=p&&_.y>=u&&_.y<=f&&Hs(r,o,s,l,a,c,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function e0(i,t,e,n){let r=i.prev,s=i,a=i.next;if(ke(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,p=a.y,f=Math.min(o,l,c),_=Math.min(h,u,p),d=Math.max(o,l,c),v=Math.max(h,u,p),m=sc(f,_,t,e,n),g=sc(d,v,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=g;){if(y.x>=f&&y.x<=d&&y.y>=_&&y.y<=v&&y!==r&&y!==a&&Hs(o,h,l,u,c,p,y.x,y.y)&&ke(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=d&&M.y>=_&&M.y<=v&&M!==r&&M!==a&&Hs(o,h,l,u,c,p,M.x,M.y)&&ke(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=d&&y.y>=_&&y.y<=v&&y!==r&&y!==a&&Hs(o,h,l,u,c,p,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=g;){if(M.x>=f&&M.x<=d&&M.y>=_&&M.y<=v&&M!==r&&M!==a&&Hs(o,h,l,u,c,p,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function n0(i,t){let e=i;do{let n=e.prev,r=e.next.next;!os(n,r)&&md(n,e,e.next,r)&&ca(n,r)&&ca(r,n)&&(t.push(n.i,e.i,r.i),ha(e),ha(e.next),e=i=r),e=e.next}while(e!==i);return vr(e)}function i0(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&l0(a,o)){let l=gd(a,o);return a=vr(a,a.next),l=vr(l,l.next),la(a,t,e,n,r,s,0),void la(l,t,e,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function r0(i,t){let e=i.x-t.x;return e===0&&(e=i.y-t.y,e===0)&&(e=(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function s0(i,t){let e=(function(r,s){let a=s,o=r.x,l=r.y,c,h=-1/0;if(os(r,a))return a;do{if(os(r,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let d=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(d<=o&&d>h&&(h=d,c=a.x<a.next.x?a:a.next,d===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,p=c.x,f=c.y,_=1/0;a=c;do{if(o>=a.x&&a.x>=p&&o!==a.x&&fd(l<f?o:h,l,p,f,l<f?h:o,l,a.x,a.y)){let d=Math.abs(l-a.y)/(o-a.x);ca(a,r)&&(d<_||d===_&&(a.x>c.x||a.x===c.x&&a0(c,a)))&&(c=a,_=d)}a=a.next}while(a!==u);return c})(i,t);if(!e)return t;let n=gd(e,i);return vr(n,n.next),vr(e,e.next)}function a0(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function sc(i,t,e,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-e)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function o0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fd(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function Hs(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&fd(i,t,e,n,r,s,a,o)}function l0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!(function(e,n){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==n.i&&r.next.i!==n.i&&md(r,r.next,e,n))return!0;r=r.next}while(r!==e);return!1})(i,t)&&(ca(i,t)&&ca(t,i)&&(function(e,n){let r=e,s=!1,a=(e.x+n.x)/2,o=(e.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==e);return s})(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||os(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function os(i,t){return i.x===t.x&&i.y===t.y}function md(i,t,e,n){let r=Qa(ke(i,t,e)),s=Qa(ke(i,t,n)),a=Qa(ke(e,n,i)),o=Qa(ke(e,n,t));return r!==s&&a!==o||!(r!==0||!$a(i,e,t))||!(s!==0||!$a(i,n,t))||!(a!==0||!$a(e,i,n))||!(o!==0||!$a(e,t,n))}function $a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qa(i){return i>0?1:i<0?-1:0}function ca(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function gd(i,t){let e=ac(i.i,i.x,i.y),n=ac(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function _u(i,t,e,n){let r=ac(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ac(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var oc=class{static triangulate(t,e,n=2){return Qp(t,e,n)}},hi=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return .5*n}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];vu(t),yu(n,t);let a=t.length;e.forEach(vu);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,yu(n,e[l]);let o=oc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function vu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var $e=class i extends re{constructor(t=new Ze([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++)a(t[o]);function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled===void 0||e.bevelEnabled,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,d=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:c0,y,M,x,S,I,L=!1;if(m){y=m.getSpacedPoints(h),L=!0,p=!1;let U=!!m.isCatmullRomCurve3&&m.closed;M=m.computeFrenetFrames(h,U),x=new N,S=new N,I=new N}p||(v=0,f=0,_=0,d=0);let A=o.extractPoints(c),F=A.shape,P=A.holes;if(!hi.isClockWise(F)){F=F.reverse();for(let U=0,b=P.length;U<b;U++){let R=P[U];hi.isClockWise(R)&&(P[U]=R.reverse())}}function C(U){let b=10000000000000001e-36,R=U[0];for(let V=1;V<=U.length;V++){let W=V%U.length,j=U[W],tt=j.x-R.x,Q=j.y-R.y,ht=tt*tt+Q*Q,et=Math.max(Math.abs(j.x),Math.abs(j.y),Math.abs(R.x),Math.abs(R.y));ht<=b*et*et?(U.splice(W,1),V--):R=j}}C(F),P.forEach(C);let O=P.length,H=F;for(let U=0;U<O;U++){let b=P[U];F=F.concat(b)}function Y(U,b,R){return b||qt("ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(b,R)}let G=F.length;function T(U,b,R){let V,W,j,tt=U.x-b.x,Q=U.y-b.y,ht=R.x-U.x,et=R.y-U.y,nt=tt*tt+Q*Q,st=tt*et-Q*ht;if(Math.abs(st)>Number.EPSILON){let pt=Math.sqrt(nt),wt=Math.sqrt(ht*ht+et*et),yt=b.x-Q/pt,dt=b.y+tt/pt,vt=((R.x-et/wt-yt)*et-(R.y+ht/wt-dt)*ht)/(tt*et-Q*ht);V=yt+tt*vt-U.x,W=dt+Q*vt-U.y;let ut=V*V+W*W;if(ut<=2)return new Mt(V,W);j=Math.sqrt(ut/2)}else{let pt=!1;tt>Number.EPSILON?ht>Number.EPSILON&&(pt=!0):tt<-Number.EPSILON?ht<-Number.EPSILON&&(pt=!0):Math.sign(Q)===Math.sign(et)&&(pt=!0),pt?(V=-Q,W=tt,j=Math.sqrt(nt)):(V=tt,W=Q,j=Math.sqrt(nt/2))}return new Mt(V/j,W/j)}let X=[];for(let U=0,b=H.length,R=b-1,V=U+1;U<b;U++,R++,V++)R===b&&(R=0),V===b&&(V=0),X[U]=T(H[U],H[R],H[V]);let lt=[],at,q,Z=X.concat();for(let U=0,b=O;U<b;U++){let R=P[U];at=[];for(let V=0,W=R.length,j=W-1,tt=V+1;V<W;V++,j++,tt++)j===W&&(j=0),tt===W&&(tt=0),at[V]=T(R[V],R[j],R[tt]);lt.push(at),Z=Z.concat(at)}if(v===0)q=hi.triangulateShape(H,P);else{let U=[],b=[];for(let R=0;R<v;R++){let V=R/v,W=f*Math.cos(V*Math.PI/2),j=_*Math.sin(V*Math.PI/2)+d;for(let tt=0,Q=H.length;tt<Q;tt++){let ht=Y(H[tt],X[tt],j);$(ht.x,ht.y,-W),V===0&&U.push(ht)}for(let tt=0,Q=O;tt<Q;tt++){let ht=P[tt];at=lt[tt];let et=[];for(let nt=0,st=ht.length;nt<st;nt++){let pt=Y(ht[nt],at[nt],j);$(pt.x,pt.y,-W),V===0&&et.push(pt)}V===0&&b.push(et)}}q=hi.triangulateShape(U,b)}let K=q.length,J=_+d;for(let U=0;U<G;U++){let b=p?Y(F[U],Z[U],J):F[U];L?(S.copy(M.normals[0]).multiplyScalar(b.x),x.copy(M.binormals[0]).multiplyScalar(b.y),I.copy(y[0]).add(S).add(x),$(I.x,I.y,I.z)):$(b.x,b.y,0)}for(let U=1;U<=h;U++)for(let b=0;b<G;b++){let R=p?Y(F[b],Z[b],J):F[b];L?(S.copy(M.normals[U]).multiplyScalar(R.x),x.copy(M.binormals[U]).multiplyScalar(R.y),I.copy(y[U]).add(S).add(x),$(I.x,I.y,I.z)):$(R.x,R.y,u/h*U)}for(let U=v-1;U>=0;U--){let b=U/v,R=f*Math.cos(b*Math.PI/2),V=_*Math.sin(b*Math.PI/2)+d;for(let W=0,j=H.length;W<j;W++){let tt=Y(H[W],X[W],V);$(tt.x,tt.y,u+R)}for(let W=0,j=P.length;W<j;W++){let tt=P[W];at=lt[W];for(let Q=0,ht=tt.length;Q<ht;Q++){let et=Y(tt[Q],at[Q],V);L?$(et.x,et.y+y[h-1].y,y[h-1].x+R):$(et.x,et.y,u+R)}}}function B(U,b){let R=U.length;for(;--R>=0;){let V=R,W=R-1;W<0&&(W=U.length-1);for(let j=0,tt=h+2*v;j<tt;j++){let Q=G*j,ht=G*(j+1);E(b+V+Q,b+W+Q,b+W+ht,b+V+ht)}}}function $(U,b,R){l.push(U),l.push(b),l.push(R)}function rt(U,b,R){w(U),w(b),w(R);let V=r.length/3,W=g.generateTopUV(n,r,V-3,V-2,V-1);z(W[0]),z(W[1]),z(W[2])}function E(U,b,R,V){w(U),w(b),w(V),w(b),w(R),w(V);let W=r.length/3,j=g.generateSideWallUV(n,r,W-6,W-3,W-2,W-1);z(j[0]),z(j[1]),z(j[3]),z(j[1]),z(j[2]),z(j[3])}function w(U){r.push(l[3*U+0]),r.push(l[3*U+1]),r.push(l[3*U+2])}function z(U){s.push(U.x),s.push(U.y)}(function(){let U=r.length/3;if(p){let b=0,R=G*b;for(let V=0;V<K;V++){let W=q[V];rt(W[2]+R,W[1]+R,W[0]+R)}b=h+2*v,R=G*b;for(let V=0;V<K;V++){let W=q[V];rt(W[0]+R,W[1]+R,W[2]+R)}}else{for(let b=0;b<K;b++){let R=q[b];rt(R[2],R[1],R[0])}for(let b=0;b<K;b++){let R=q[b];rt(R[0]+G*h,R[1]+G*h,R[2]+G*h)}}n.addGroup(U,r.length/3-U,0)})(),(function(){let U=r.length/3,b=0;B(H,b),b+=H.length;for(let R=0,V=P.length;R<V;R++){let W=P[R];B(W,b),b+=W.length}n.addGroup(U,r.length/3-U,1)})()}this.setAttribute("position",new Ut(r,3)),this.setAttribute("uv",new Ut(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n,r){if(r.shapes=[],Array.isArray(e))for(let s=0,a=e.length;s<a;s++){let o=e[s];r.shapes.push(o.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new _o[r.type]().fromJSON(r)),new i(n,t.options)}},c0={generateTopUV:function(i,t,e,n,r){let s=t[3*e],a=t[3*e+1],o=t[3*n],l=t[3*n+1],c=t[3*r],h=t[3*r+1];return[new Mt(s,a),new Mt(o,l),new Mt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[3*e],o=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],u=t[3*n+2],p=t[3*r],f=t[3*r+1],_=t[3*r+2],d=t[3*s],v=t[3*s+1],m=t[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new Mt(a,1-l),new Mt(c,1-u),new Mt(p,1-_),new Mt(d,1-m)]:[new Mt(o,1-l),new Mt(h,1-u),new Mt(f,1-_),new Mt(v,1-m)]}},vo=class i extends Ki{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ls=class i extends re{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=ae(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,p=new Mt,f=new N,_=new N,d=new N,v=0,m=0;for(let g=0;g<=t.length-1;g++)switch(g){case 0:v=t[g+1].x-t[g].x,m=t[g+1].y-t[g].y,f.x=1*m,f.y=-v,f.z=0*m,d.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(d.x,d.y,d.z);break;default:v=t[g+1].x-t[g].x,m=t[g+1].y-t[g].y,f.x=1*m,f.y=-v,f.z=0*m,_.copy(f),f.x+=d.x,f.y+=d.y,f.z+=d.z,f.normalize(),l.push(f.x,f.y,f.z),d.copy(_)}for(let g=0;g<=e;g++){let y=n+g*h*r,M=Math.sin(y),x=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*x,a.push(u.x,u.y,u.z),p.x=g/e,p.y=S/(t.length-1),o.push(p.x,p.y);let I=l[3*S+0]*M,L=l[3*S+1],A=l[3*S+0]*x;c.push(I,L,A)}}for(let g=0;g<e;g++)for(let y=0;y<t.length-1;y++){let M=y+g*t.length,x=M,S=M+t.length,I=M+t.length+1,L=M+1;s.push(x,S,L),s.push(I,L,S)}this.setIndex(s),this.setAttribute("position",new Ut(a,3)),this.setAttribute("uv",new Ut(o,2)),this.setAttribute("normal",new Ut(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},yo=class i extends Ki{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},We=class i extends re{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=t/o,p=e/l,f=[],_=[],d=[],v=[];for(let m=0;m<h;m++){let g=m*p-a;for(let y=0;y<c;y++){let M=y*u-s;_.push(M,-g,0),d.push(0,0,1),v.push(y/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let g=0;g<o;g++){let y=g+c*m,M=g+c*(m+1),x=g+1+c*(m+1),S=g+1+c*m;f.push(y,M,S),f.push(M,x,S)}this.setIndex(f),this.setAttribute("position",new Ut(_,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xo=class i extends re{constructor(t=.5,e=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=t,p=(e-t)/(r=Math.max(1,r)),f=new N,_=new Mt;for(let d=0;d<=r;d++){for(let v=0;v<=n;v++){let m=s+v/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,h.push(_.x,_.y)}u+=p}for(let d=0;d<r;d++){let v=d*(n+1);for(let m=0;m<n;m++){let g=m+v,y=g,M=g+n+1,x=g+n+2,S=g+1;o.push(y,M,S),o.push(M,x,S)}}this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Mo=class i extends re{constructor(t=new Ze([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,p=h.extractPoints(e),f=p.shape,_=p.holes;hi.isClockWise(f)===!1&&(f=f.reverse());for(let v=0,m=_.length;v<m;v++){let g=_[v];hi.isClockWise(g)===!0&&(_[v]=g.reverse())}let d=hi.triangulateShape(f,_);for(let v=0,m=_.length;v<m;v++){let g=_[v];f=f.concat(g)}for(let v=0,m=f.length;v<m;v++){let g=f[v];r.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let v=0,m=d.length;v<m;v++){let g=d[v],y=g[0]+u,M=g[1]+u,x=g[2]+u;n.push(y,M,x),l+=3}}this.setIndex(n),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(s,3)),this.setAttribute("uv",new Ut(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n){if(n.shapes=[],Array.isArray(e))for(let r=0,s=e.length;r<s;r++){let a=e[r];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n})(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}},ti=class i extends re{constructor(t=1,e=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,p=new N,f=[],_=[],d=[],v=[];for(let m=0;m<=n;m++){let g=[],y=m/n,M=0;m===0&&a===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let x=0;x<=e;x++){let S=x/e;u.x=-t*Math.cos(r+S*s)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(r+S*s)*Math.sin(a+y*o),_.push(u.x,u.y,u.z),p.copy(u).normalize(),d.push(p.x,p.y,p.z),v.push(S+M,1-y),g.push(c++)}h.push(g)}for(let m=0;m<n;m++)for(let g=0;g<e;g++){let y=h[m][g+1],M=h[m][g],x=h[m+1][g],S=h[m+1][g+1];(m!==0||a>0)&&f.push(y,M,S),(m!==n-1||l<Math.PI)&&f.push(M,x,S)}this.setIndex(f),this.setAttribute("position",new Ut(_,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bo=class i extends Ki{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fi=class i extends re{constructor(t=1,e=.4,n=12,r=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],p=new N,f=new N,_=new N;for(let d=0;d<=n;d++){let v=a+d/n*o;for(let m=0;m<=r;m++){let g=m/r*s;f.x=(t+e*Math.cos(v))*Math.cos(g),f.y=(t+e*Math.cos(v))*Math.sin(g),f.z=e*Math.sin(v),c.push(f.x,f.y,f.z),p.x=t*Math.cos(g),p.y=t*Math.sin(g),_.subVectors(f,p).normalize(),h.push(_.x,_.y,_.z),u.push(m/r),u.push(d/n)}}for(let d=1;d<=n;d++)for(let v=1;v<=r;v++){let m=(r+1)*d+v-1,g=(r+1)*(d-1)+v-1,y=(r+1)*(d-1)+v,M=(r+1)*d+v;l.push(m,g,M),l.push(g,y,M)}this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},So=class i extends re{constructor(t=1,e=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new N,p=new N,f=new N,_=new N,d=new N,v=new N,m=new N;for(let y=0;y<=n;++y){let M=y/n*s*Math.PI*2;g(M,s,a,t,f),g(M+.01,s,a,t,_),v.subVectors(_,f),m.addVectors(_,f),d.crossVectors(v,m),m.crossVectors(d,v),d.normalize(),m.normalize();for(let x=0;x<=r;++x){let S=x/r*Math.PI*2,I=-e*Math.cos(S),L=e*Math.sin(S);u.x=f.x+(I*m.x+L*d.x),u.y=f.y+(I*m.y+L*d.y),u.z=f.z+(I*m.z+L*d.z),l.push(u.x,u.y,u.z),p.subVectors(u,f).normalize(),c.push(p.x,p.y,p.z),h.push(y/n),h.push(x/r)}}for(let y=1;y<=n;y++)for(let M=1;M<=r;M++){let x=(r+1)*(y-1)+(M-1),S=(r+1)*y+(M-1),I=(r+1)*y+M,L=(r+1)*(y-1)+M;o.push(x,S,L),o.push(S,I,L)}function g(y,M,x,S,I){let L=Math.cos(y),A=Math.sin(y),F=x/M*y,P=Math.cos(F);I.x=S*(2+P)*.5*L,I.y=S*(2+P)*A*.5,I.z=S*Math.sin(F)*.5}this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Vn=class i extends re{constructor(t=new _r(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Mt,h=new N,u=[],p=[],f=[],_=[];function d(v){h=t.getPointAt(v/e,h);let m=a.normals[v],g=a.binormals[v];for(let y=0;y<=r;y++){let M=y/r*Math.PI*2,x=Math.sin(M),S=-Math.cos(M);l.x=S*m.x+x*g.x,l.y=S*m.y+x*g.y,l.z=S*m.z+x*g.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)d(v);d(s===!1?e:0),(function(){for(let v=0;v<=e;v++)for(let m=0;m<=r;m++)c.x=v/e,c.y=m/r,f.push(c.x,c.y)})(),(function(){for(let v=1;v<=e;v++)for(let m=1;m<=r;m++){let g=(r+1)*(v-1)+(m-1),y=(r+1)*v+(m-1),M=(r+1)*v+m,x=(r+1)*(v-1)+m;_.push(g,y,x),_.push(y,M,x)}})()})(),this.setIndex(_),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(p,3)),this.setAttribute("uv",new Ut(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new _o[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},To=class extends re{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,r=new N,s=new N;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],p=u.start;for(let f=p,_=p+u.count;f<_;f+=3)for(let d=0;d<3;d++){let v=o.getX(f+d),m=o.getX(f+(d+1)%3);r.fromBufferAttribute(a,v),s.fromBufferAttribute(a,m),xu(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),xu(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ut(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function xu(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)!==!0&&e.has(r)!==!0&&(e.add(n),e.add(r),!0)}var wg=Object.freeze({__proto__:null,BoxGeometry:Ln,CapsuleGeometry:uo,CircleGeometry:Ji,ConeGeometry:ss,CylinderGeometry:bn,DodecahedronGeometry:po,EdgesGeometry:fo,ExtrudeGeometry:$e,IcosahedronGeometry:vo,LatheGeometry:ls,OctahedronGeometry:yo,PlaneGeometry:We,PolyhedronGeometry:Ki,RingGeometry:xo,ShapeGeometry:Mo,SphereGeometry:ti,TetrahedronGeometry:bo,TorusGeometry:fi,TorusKnotGeometry:So,TubeGeometry:Vn,WireframeGeometry:To});function Er(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=Er(i[e]);for(let r in n)t[r]=n[r]}return t}function gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var _d={clone:Er,merge:mn},Nn=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=(function(e){let n=[];for(let r=0;r<e.length;r++)n.push(e[r].clone());return n})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?e.uniforms[r]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[r]={type:"m4",value:s.toArray()}:e.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Eo=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cn=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ne=class extends cn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ua=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wo=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ao=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function to(i,t){return i&&i.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i):i}var tr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ro=class extends tr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tc:s=t,o=2*e-n;break;case ec:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tc:a=t,l=2*n-e;break;case ec:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,_=(n-e)/(r-e),d=_*_,v=d*_,m=-p*v+2*p*d-p*_,g=(1+p)*v+(-1.5-2*p)*d+(-.5+p)*_+1,y=(-1-f)*v+(1.5+f)*d+.5*_,M=f*v-f*d;for(let x=0;x!==o;++x)s[x]=m*a[h+x]+g*a[c+x]+y*a[l+x]+M*a[u+x];return s}},Co=class extends tr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),u=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*u+a[l+p]*h;return s}},Po=class extends tr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Io=class extends tr{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,p=h.outTangents;if(!u||!p){let d=(n-e)/(r-e),v=1-d;for(let m=0;m!==o;++m)s[m]=a[c+m]*v+a[l+m]*d;return s}let f=2*o,_=t-1;for(let d=0;d!==o;++d){let v=a[c+d],m=a[l+d],g=_*f+2*d,y=p[g],M=p[g+1],x=t*f+2*d,S=u[x],I=u[x+1],L,A,F,P,C,O=(n-e)/(r-e);for(let H=0;H<8;H++){L=O*O,A=L*O,F=1-O,P=F*F,C=P*F;let Y=C*e+3*P*O*y+3*F*L*S+A*r-n;if(Math.abs(Y)<1e-10)break;let G=3*P*(y-e)+6*F*O*(S-y)+3*L*(r-S);if(Math.abs(G)<1e-10)break;O-=Y/G,O=Math.max(0,Math.min(1,O))}s[d]=C*v+3*P*O*M+3*F*L*I+A*m}return s}},Cn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=to(e,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:to(t.times,Array),values:to(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Io(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case js:e=this.InterpolantFactoryMethodDiscrete;break;case so:e=this.InterpolantFactoryMethodLinear;break;case io:e=this.InterpolantFactoryMethodSmooth;break;case $l:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Dp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===io,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o];if(c!==t[o+1]&&(o!==1||c!==t[0]))if(r)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let f=0;f!==n;++f){let _=e[h+f];if(_!==e[u+f]||_!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[h+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Cn.prototype.ValueTypeName="",Cn.prototype.TimeBufferType=Float32Array,Cn.prototype.ValueBufferType=Float32Array,Cn.prototype.DefaultInterpolation=so;var Xi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool",Xi.prototype.ValueBufferType=Array,Xi.prototype.DefaultInterpolation=js,Xi.prototype.InterpolantFactoryMethodLinear=void 0,Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Cn{constructor(t,e,n,r){super(t,e,n,r)}};Lo.prototype.ValueTypeName="color";var Do=class extends Cn{constructor(t,e,n,r){super(t,e,n,r)}};Do.prototype.ValueTypeName="number";var No=class extends tr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)sn.slerpFlat(s,0,a,c-o,a,c,l);return s}},da=class extends Cn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion",da.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Cn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string",ji.prototype.ValueBufferType=Array,ji.prototype.DefaultInterpolation=js,ji.prototype.InterpolantFactoryMethodLinear=void 0,ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Cn{constructor(t,e,n,r){super(t,e,n,r)}};Uo.prototype.ValueTypeName="vector";var Fo=class{constructor(t,e,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vd=new Fo,Oo=class{constructor(t){this.manager=t!==void 0?t:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},pa=class extends cs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jl=new ie,Mu=new N,bu=new N,Bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mu),bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bu),e.updateMatrixWorld(),Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Qr||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},eo=new N,no=new sn,ci=new N,hs=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(eo,no,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,no,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(eo,no,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,no,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new N,Su=new Mt,Tu=new Mt,on=class extends hs{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*es*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*Kr*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*es*Math.atan(Math.tan(.5*Kr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Su,Tu),e.subVectors(Tu,Su)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*Kr*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var lc=class extends Bo{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},fa=class extends cs{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new lc}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},us=class extends hs{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cc=class extends Bo{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends cs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new cc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ag=new ie,Rg=new ie,Cg=new ie;var Zr=-90,zo=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new on(Zr,1,t,e);r.layers=this.layers,this.add(r);let s=new on(Zr,1,t,e);s.layers=this.layers,this.add(s);let a=new on(Zr,1,t,e);a.layers=this.layers,this.add(a);let o=new on(Zr,1,t,e);o.layers=this.layers,this.add(o);let l=new on(Zr,1,t,e);l.layers=this.layers,this.add(l);let c=new on(Zr,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==Qr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(n,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=d,t.setRenderTarget(n,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ko=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Pg=new N,Ig=new sn,Lg=new N,Dg=new N,Ng=new N;var Ug=new N,Fg=new sn,Og=new N,Bg=new N;var _h="\\[\\]\\.:\\/",h0=new RegExp("["+_h+"]","g"),Kl="[^"+_h+"]",u0="[^"+_h.replace("\\.","")+"]",d0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Kl)+/(WCOD+)?/.source.replace("WCOD",u0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl)+"$"),p0=["material","materials","bones","map"],Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(t){let e=d0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);p0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void Yt("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void qt("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void qt("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void qt("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let a=t[r];if(a===void 0)return void qt("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+r+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry)return void qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=class{constructor(i,t,e){let n=e||Le.parseTrackName(t);this._targetGroup=i,this._bindings=i.subscribe_(t,n)}getValue(i,t){this.bind();let e=this._targetGroup.nCachedObjects_,n=this._bindings[e];n!==void 0&&n.getValue(i,t)}setValue(i,t){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=e.length;n!==r;++n)e[n].setValue(i,t)}bind(){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=i.length;t!==e;++t)i[t].bind()}unbind(){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=i.length;t!==e;++t)i[t].unbind()}},Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray],Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zg=new Float32Array(1);var Eu=new ie,ma=class{constructor(t,e,n=0,r=1/0){this.ray=new pi(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Eu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(t,e=!0,n=[]){return hc(t,this,n,e),n.sort(wu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)hc(t[r],this,n,e);return n.sort(wu),n}};function wu(i,t){return i.distance-t.distance}function hc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)hc(s[a],t,e,!0)}}var ds=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var kg=new Mt;var Gg=new N,Hg=new N,Vg=new N,Wg=new N,Xg=new N,jg=new N,qg=new N;var Yg=new N;var Zg=new N,Jg=new ie,Kg=new ie;var $g=new N,Qg=new Zt,t1=new Zt;var e1=new N,n1=new N,i1=new N;var r1=new N,s1=new hs;var a1=new Ye;var o1=new N;var ga=class extends di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){t!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=t):Yt("Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function vh(i,t,e,n){let r=(function(s){switch(s){case Un:case Cc:return{byteLength:1,components:1};case _s:case Pc:case gi:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case Ni:case jo:case Wn:return{byteLength:4,components:1};case Ic:case Lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(e){case 1021:return i*t;case Zo:case Jo:return i*t/r.components*r.byteLength;case 1030:case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case ni:case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}})),typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Gd(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function m0(i){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(i.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let r=t.get(e);if(r===void 0)t.set(e,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(e,n));else if(r.version<e.version){if(r.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<c.length;u++){let p=c[h],f=c[u];f.start<=p.start+p.count+1?p.count=Math.max(p.count,f.start+f.count-p.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,p=c.length;u<p;u++){let f=c[u];i.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,e,n),r.version=e.version}}}}var ce={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Bt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},vi={basic:{uniforms:mn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:mn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:mn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:mn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:mn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:mn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:mn([Bt.points,Bt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:mn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:mn([Bt.common,Bt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:mn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:mn([Bt.sprite,Bt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:mn([Bt.common,Bt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:mn([Bt.lights,Bt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};vi.physical={uniforms:mn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var il={r:0,b:0,g:0},wr=new Mn,g0=new ie;function _0(i,t,e,n,r,s){let a=new Zt(0),o,l,c=r===!0?0:1,h=null,u=0,p=null;function f(d){let v=d.isScene===!0?d.background:null;if(v&&v.isTexture){let m=d.backgroundBlurriness>0;v=t.get(v,m)}return v}function _(d,v){d.getRGB(il,gh(i)),e.buffers.color.setClear(il.r,il.g,il.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(d,v=1){a.set(d),c=v,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(d){c=d,_(a,c)},render:function(d){let v=!1,m=f(d);m===null?_(a,c):m&&m.isColor&&(_(m,1),v=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?e.buffers.color.setClear(0,0,0,1,s):g==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(d,v){let m=f(v);m&&(m.isCubeTexture||m.mapping===xa)?(l===void 0&&(l=new Wt(new Ln(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Er(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(g,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),wr.copy(v.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),l.material.uniforms.envMap.value=m,l.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(g0.makeRotationFromEuler(wr)),l.material.toneMapped=Me.getTransfer(m.colorSpace)!==Ee,h===m&&u===m.version&&p===i.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,p=i.toneMapping),l.layers.enableAll(),d.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new Wt(new We(2,2),new Nn({name:"BackgroundMaterial",uniforms:Er(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=Me.getTransfer(m.colorSpace)!==Ee,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&p===i.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,p=i.toneMapping),o.layers.enableAll(),d.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function v0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(m){return i.bindVertexArray(m)}function l(m){return i.deleteVertexArray(m)}function c(m){let g=[],y=[],M=[];for(let x=0;x<e;x++)g[x]=0,y[x]=0,M[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:y,attributeDivisors:M,object:m,attributes:{},index:null}}function h(){let m=s.newAttributes;for(let g=0,y=m.length;g<y;g++)m[g]=0}function u(m){p(m,0)}function p(m,g){let y=s.newAttributes,M=s.enabledAttributes,x=s.attributeDivisors;y[m]=1,M[m]===0&&(i.enableVertexAttribArray(m),M[m]=1),x[m]!==g&&(i.vertexAttribDivisor(m,g),x[m]=g)}function f(){let m=s.newAttributes,g=s.enabledAttributes;for(let y=0,M=g.length;y<M;y++)g[y]!==m[y]&&(i.disableVertexAttribArray(y),g[y]=0)}function _(m,g,y,M,x,S,I){I===!0?i.vertexAttribIPointer(m,g,y,x,S):i.vertexAttribPointer(m,g,y,M,x,S)}function d(){v(),a=!0,s!==r&&(s=r,o(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,g,y,M,x){let S=!1,I=(function(L,A,F,P){let C=P.wireframe===!0,O=n[A.id];O===void 0&&(O={},n[A.id]=O);let H=L.isInstancedMesh===!0?L.id:0,Y=O[H];Y===void 0&&(Y={},O[H]=Y);let G=Y[F.id];G===void 0&&(G={},Y[F.id]=G);let T=G[C];return T===void 0&&(T=c(i.createVertexArray()),G[C]=T),T})(m,M,y,g);s!==I&&(s=I,o(s.object)),S=(function(L,A,F,P){let C=s.attributes,O=A.attributes,H=0,Y=F.getAttributes();for(let G in Y)if(Y[G].location>=0){let T=C[G],X=O[G];if(X===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),T===void 0||T.attribute!==X||X&&T.data!==X.data)return!0;H++}return s.attributesNum!==H||s.index!==P})(m,M,y,x),S&&(function(L,A,F,P){let C={},O=A.attributes,H=0,Y=F.getAttributes();for(let G in Y)if(Y[G].location>=0){let T=O[G];T===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(T=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(T=L.instanceColor));let X={};X.attribute=T,T&&T.data&&(X.data=T.data),C[G]=X,H++}s.attributes=C,s.attributesNum=H,s.index=P})(m,M,y,x),x!==null&&t.update(x,i.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,(function(L,A,F,P){h();let C=P.attributes,O=F.getAttributes(),H=A.defaultAttributeValues;for(let Y in O){let G=O[Y];if(G.location>=0){let T=C[Y];if(T===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(T=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(T=L.instanceColor)),T!==void 0){let X=T.normalized,lt=T.itemSize,at=t.get(T);if(at===void 0)continue;let q=at.buffer,Z=at.type,K=at.bytesPerElement,J=Z===i.INT||Z===i.UNSIGNED_INT||T.gpuType===jo;if(T.isInterleavedBufferAttribute){let B=T.data,$=B.stride,rt=T.offset;if(B.isInstancedInterleavedBuffer){for(let E=0;E<G.locationSize;E++)p(G.location+E,B.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let E=0;E<G.locationSize;E++)u(G.location+E);i.bindBuffer(i.ARRAY_BUFFER,q);for(let E=0;E<G.locationSize;E++)_(G.location+E,lt/G.locationSize,Z,X,$*K,(rt+lt/G.locationSize*E)*K,J)}else{if(T.isInstancedBufferAttribute){for(let B=0;B<G.locationSize;B++)p(G.location+B,T.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let B=0;B<G.locationSize;B++)u(G.location+B);i.bindBuffer(i.ARRAY_BUFFER,q);for(let B=0;B<G.locationSize;B++)_(G.location+B,lt/G.locationSize,Z,X,lt*K,lt/G.locationSize*B*K,J)}}else if(H!==void 0){let X=H[Y];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(G.location,X);break;case 3:i.vertexAttrib3fv(G.location,X);break;case 4:i.vertexAttrib4fv(G.location,X);break;default:i.vertexAttrib1fv(G.location,X)}}}}f()})(m,g,y,M),x!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(x).buffer))},reset:d,resetDefaultState:v,dispose:function(){d();for(let m in n){let g=n[m];for(let y in g){let M=g[y];for(let x in M){let S=M[x];for(let I in S)l(S[I].object),delete S[I];delete M[x]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let g=n[m.id];for(let y in g){let M=g[y];for(let x in M){let S=M[x];for(let I in S)l(S[I].object),delete S[I];delete M[x]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let g in n){let y=n[g],M=m.isInstancedMesh===!0?m.id:0,x=y[M];if(x!==void 0){for(let S in x){let I=x[S];for(let L in I)l(I[L].object),delete I[L];delete x[S]}delete y[M],Object.keys(y).length===0&&delete n[g]}}},releaseStatesOfProgram:function(m){for(let g in n){let y=n[g];for(let M in y){let x=y[M];if(x[m.id]===void 0)continue;let S=x[m.id];for(let I in S)l(S[I].object),delete S[I];delete x[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function y0(i,t,e){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),e.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),e.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];e.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];e.update(h,n,1)}}}function x0(i,t,e,n){let r;function s(l){if(l==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);return o!==a&&(Yt("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let l=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(l){return l===ni||n.convert(l)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(l){let c=l===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(l!==Un&&n.convert(l)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&l!==Wn&&!c)},precision:a,logarithmicDepthBuffer:e.logarithmicDepthBuffer===!0,reversedDepthBuffer:e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function M0(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Gn,o=new oe,l={value:null,needsUpdate:!1};function c(h,u,p,f){let _=h!==null?h.length:0,d=null;if(_!==0){if(d=l.value,f!==!0||d===null){let v=p+4*_,m=u.matrixWorldInverse;o.getNormalMatrix(m),(d===null||d.length<v)&&(d=new Float32Array(v));for(let g=0,y=p;g!==_;++g,y+=4)a.copy(h[g]).applyMatrix4(m,o),a.normal.toArray(d,y),d[y+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||r;return r=u,n=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,p){let f=h.clippingPlanes,_=h.clipIntersection,d=h.clipShadows,v=i.get(h);if(!r||f===null||f.length===0||s&&!d)s?c(null):(function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0})();else{let m=s?0:n,g=4*m,y=v.clippingState||null;l.value=y,y=c(f,u,g,p);for(let M=0;M!==g;++M)y[M]=e[M];v.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=m}}}var yd=[.125,.215,.35,.446,.526,.582],ba=20,Sa=new us,xd=new Zt,yh=null,xh=0,Mh=0,bh=!1,b0=new N,bs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=b0}=s;yh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(yh,xh,Mh),this._renderer.xr.enabled=bh,t.scissorTest=!1,xs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:gi,format:ni,colorSpace:mr,depthBuffer:!1},r=Md(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Md(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+yd.length;for(let p=0;p<u;p++){let f=Math.pow(2,h);o.push(f);let _=1/f;p>a-4?_=yd[p-a+4-1]:p===0&&(_=0),l.push(_);let d=1/(f-2),v=-d,m=1+d,g=[v,v,m,v,m,m,v,v,m,m,v,m],y=6,M=6,x=3,S=2,I=1,L=new Float32Array(x*M*y),A=new Float32Array(S*M*y),F=new Float32Array(I*M*y);for(let C=0;C<y;C++){let O=C%3*2/3-1,H=C>2?0:-1,Y=[O,H,0,O+2/3,H,0,O+2/3,H+1,0,O,H,0,O+2/3,H+1,0,O,H+1,0];L.set(Y,x*M*C),A.set(g,S*M*C);let G=[C,C,C,C,C,C];F.set(G,I*M*C)}let P=new re;P.setAttribute("position",new dn(L,x)),P.setAttribute("uv",new dn(A,S)),P.setAttribute("faceIndex",new dn(F,I)),c.push(new Wt(P,null)),h>4&&h--}return{lodMeshes:c,sizeLods:o,sigmas:l}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(ba),h=new N(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:ba,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:sl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})})(s,t,e)}return r}_compileMaterial(t){let e=new Wt(new re,t);this._renderer.compile(e,Sa)}_sceneToCubeUV(t,e,n,r,s){let a=new on(90,1,e,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(xd),c.toneMapping=ei,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Wt(new Ln,new Li({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1})));let p=this._backgroundBox,f=p.material,_=!1,d=t.background;d?d.isColor&&(f.color.copy(d),t.background=null,_=!0):(f.color.copy(xd),_=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[v],s.y,s.z)):m===1?(a.up.set(0,0,o[v]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[v],s.z)):(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[v]));let g=this._cubeSize;xs(r,m*g,v>2?g:0,g,g),c.setRenderTarget(r),_&&c.render(p,a),c.render(t,a)}c.toneMapping=u,c.autoClear=h,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===gs||t.mapping===xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=t;let o=this._cubeSize;xs(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,Sa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h)*(0+1.25*c),{_lodMax:p}=this,f=this._sizeLods[n],_=3*f*(n>p-4?n-p+4:0),d=4*(this._cubeSize-f);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=p-e,xs(s,_,d,3*f,2*f),r.setRenderTarget(s),r.render(o,Sa),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=p-n,xs(t,_,d,3*f,2*f),r.setRenderTarget(t),r.render(o,Sa)}_blur(t,e,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&qt("blur direction must be either latitudinal or longitudinal!");let h=this._lodMeshes[r];h.material=c;let u=c.uniforms,p=this._sizeLods[n]-1,f=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,_=s/f,d=isFinite(s)?1+Math.floor(3*_):ba;d>ba&&Yt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to 20`);let v=[],m=0;for(let M=0;M<ba;++M){let x=M/_,S=Math.exp(-x*x/2);v.push(S),M===0?m+=S:M<d&&(m+=2*S)}for(let M=0;M<v.length;M++)v[M]=v[M]/m;u.envMap.value=t.texture,u.samples.value=d,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:g}=this;u.dTheta.value=f,u.mipInt.value=g-n;let y=this._sizeLods[r];xs(e,3*y*(r>g-4?r-g+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(e),l.render(h,Sa)}};function Md(i,t,e){let n=new Pn(i,t,e);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xs(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function bd(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
			`},r=new Ln(5,5,5),s=new Nn({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:mi});s.uniforms.tEquirect.value=e;let a=new Wt(r,s),o=e.minFilter;return e.minFilter===Mr&&(e.minFilter=rn),new zo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}};function S0(i){let t=new WeakMap,e=new WeakMap,n=null;function r(o,l){return l===Vo?o.mapping=gs:l===Wo&&(o.mapping=xr),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture){let h=c.mapping,u=h===Vo||h===Wo,p=h===gs||h===xr;if(u||p){let f=e.get(c),_=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==_)return n===null&&(n=new bs(i)),f=u?n.fromEquirectangular(c,f):n.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),f.texture;if(f!==void 0)return f.texture;{let d=c.image;return u&&d&&d.height>0||p&&d&&(function(v){let m=0,g=6;for(let y=0;y<g;y++)v[y]!==void 0&&m++;return m===g})(d)?(n===null&&(n=new bs(i)),f=u?n.fromEquirectangular(c):n.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),c.addEventListener("dispose",a),f.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===Vo||h===Wo){if(t.has(c))return r(t.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let p=new al(u.height);return p.fromEquirectangularTexture(i,c),t.set(c,p),c.addEventListener("dispose",s),r(p.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function T0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Zs("WebGLRenderer: "+n+" extension not supported."),r}}}function E0(i,t,e,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let u in c.attributes)t.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(t.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,p=0;if(u===void 0)return;if(h!==null){let d=h.array;p=h.version;for(let v=0,m=d.length;v<m;v+=3){let g=d[v+0],y=d[v+1],M=d[v+2];c.push(g,y,y,M,M,g)}}else{let d=u.array;p=u.version;for(let v=0,m=d.length/3-1;v<m;v+=3){let g=v+0,y=v+1,M=v+2;c.push(g,y,y,M,M,g)}}let f=new(u.count>=65535?$s:Ks)(c,1);f.version=p;let _=s.get(l);_&&t.remove(_),s.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,e.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)t.update(c[h],i.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function w0(i,t,e){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),e.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),e.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];e.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<o.length;p++)a(o[p]/s,l[p],h[p]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let p=0;for(let f=0;f<c;f++)p+=l[f]*h[f];e.update(p,n,1)}}}function A0(i){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,r){switch(t.calls++,n){case i.TRIANGLES:t.triangles+=r*(e/3);break;case i.LINES:t.lines+=r*(e/2);break;case i.LINE_STRIP:t.lines+=r*(e-1);break;case i.LINE_LOOP:t.lines+=r*e;break;case i.POINTS:t.points+=r*e;break;default:qt("WebGLInfo: Unknown draw mode:",n)}}}}function R0(i,t,e){let n=new WeakMap,r=new De;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let L=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],g=0;p===!0&&(g=1),f===!0&&(g=2),_===!0&&(g=3);let y=a.attributes.position.count*g,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let x=new Float32Array(y*M*4*h),S=new Js(x,y,M,h);S.type=Wn,S.needsUpdate=!0;let I=4*g;for(let A=0;A<h;A++){let F=d[A],P=v[A],C=m[A],O=y*M*4*A;for(let H=0;H<F.count;H++){let Y=H*I;p===!0&&(r.fromBufferAttribute(F,H),x[O+Y+0]=r.x,x[O+Y+1]=r.y,x[O+Y+2]=r.z,x[O+Y+3]=0),f===!0&&(r.fromBufferAttribute(P,H),x[O+Y+4]=r.x,x[O+Y+5]=r.y,x[O+Y+6]=r.z,x[O+Y+7]=0),_===!0&&(r.fromBufferAttribute(C,H),x[O+Y+8]=r.x,x[O+Y+9]=r.y,x[O+Y+10]=r.z,x[O+Y+11]=C.itemSize===4?r.w:1)}}u={count:h,texture:S,size:new Mt(y,M)},n.set(a,u),a.addEventListener("dispose",L)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let f=a.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",f),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function C0(i,t,e,n,r){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,h=t.get(o,c);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h},dispose:function(){s=new WeakMap}}}var P0={[bc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[Tc]:"CINEON_TONE_MAPPING",[ya]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Ac]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function I0(i,t,e,n,r){let s=new Pn(t,e,{type:i,depthBuffer:n,stencilBuffer:r}),a=new Pn(t,e,{type:gi,depthBuffer:!1,stencilBuffer:!1}),o=new re;o.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let l=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Wt(o,l),h=new us(-1,1,1,-1,0,1),u,p=null,f=null,_=!1,d=null,v=[],m=!1;this.setSize=function(g,y){s.setSize(g,y),a.setSize(g,y);for(let M=0;M<v.length;M++){let x=v[M];x.setSize&&x.setSize(g,y)}},this.setEffects=function(g){v=g,m=v.length>0&&v[0].isRenderPass===!0;let y=s.width,M=s.height;for(let x=0;x<v.length;x++){let S=v[x];S.setSize&&S.setSize(y,M)}},this.begin=function(g,y){if(_||g.toneMapping===ei&&v.length===0)return!1;if(d=y,y!==null){let M=y.width,x=y.height;s.width===M&&s.height===x||this.setSize(M,x)}return m===!1&&g.setRenderTarget(s),u=g.toneMapping,g.toneMapping=ei,!0},this.hasRenderPass=function(){return m},this.end=function(g,y){g.toneMapping=u,_=!0;let M=s,x=a;for(let S=0;S<v.length;S++){let I=v[S];if(I.enabled!==!1&&(I.render(g,x,M,y),I.needsSwap!==!1)){let L=M;M=x,x=L}}if(p!==g.outputColorSpace||f!==g.toneMapping){p=g.outputColorSpace,f=g.toneMapping,l.defines={},Me.getTransfer(p)===Ee&&(l.defines.SRGB_TRANSFER="");let S=P0[f];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,g.setRenderTarget(d),g.render(c,h),d=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Hd=new vn,Eh=new Zi(1,1),Vd=new Js,Wd=new lo,Xd=new ea,Td=[],Ed=[],wd=new Float32Array(16),Ad=new Float32Array(9),Rd=new Float32Array(4);function Ss(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Td[r];if(s===void 0&&(s=new Float32Array(r),Td[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ll(i,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function D0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function F0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Rd.set(n),i.uniformMatrix2fv(this.addr,!1,Rd),tn(e,n)}}function O0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Ad.set(n),i.uniformMatrix3fv(this.addr,!1,Ad),tn(e,n)}}function B0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;wd.set(n),i.uniformMatrix4fv(this.addr,!1,wd),tn(e,n)}}function z0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function H0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function V0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function W0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function q0(i,t,e){let n=this.cache,r=e.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(Eh.compareFunction=e.isReversedDepthBuffer()?nl:el,s=Eh):s=Hd,e.setTexture2D(t||s,r)}function Y0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Wd,r)}function Z0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Xd,r)}function J0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Vd,r)}function K0(i,t){i.uniform1fv(this.addr,t)}function $0(i,t){let e=Ss(t,this.size,2);i.uniform2fv(this.addr,e)}function Q0(i,t){let e=Ss(t,this.size,3);i.uniform3fv(this.addr,e)}function tf(i,t){let e=Ss(t,this.size,4);i.uniform4fv(this.addr,e)}function ef(i,t){let e=Ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nf(i,t){let e=Ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rf(i,t){let e=Ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sf(i,t){i.uniform1iv(this.addr,t)}function af(i,t){i.uniform2iv(this.addr,t)}function of(i,t){i.uniform3iv(this.addr,t)}function lf(i,t){i.uniform4iv(this.addr,t)}function cf(i,t){i.uniform1uiv(this.addr,t)}function hf(i,t){i.uniform2uiv(this.addr,t)}function uf(i,t){i.uniform3uiv(this.addr,t)}function df(i,t){i.uniform4uiv(this.addr,t)}function pf(i,t,e){let n=this.cache,r=t.length,s=ll(e,r),a;Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s)),a=this.type===i.SAMPLER_2D_SHADOW?Eh:Hd;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function ff(i,t,e){let n=this.cache,r=t.length,s=ll(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Wd,s[a])}function mf(i,t,e){let n=this.cache,r=t.length,s=ll(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Xd,s[a])}function gf(i,t,e){let n=this.cache,r=t.length,s=ll(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Vd,s[a])}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=(function(r){switch(r){case 5126:return L0;case 35664:return D0;case 35665:return N0;case 35666:return U0;case 35674:return F0;case 35675:return O0;case 35676:return B0;case 5124:case 35670:return z0;case 35667:case 35671:return k0;case 35668:case 35672:return G0;case 35669:case 35673:return H0;case 5125:return V0;case 36294:return W0;case 36295:return X0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return J0}})(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(r){switch(r){case 5126:return K0;case 35664:return $0;case 35665:return Q0;case 35666:return tf;case 35674:return ef;case 35675:return nf;case 35676:return rf;case 5124:case 35670:return sf;case 35667:case 35671:return af;case 35668:case 35672:return of;case 35669:case 35673:return lf;case 5125:return cf;case 36294:return hf;case 36295:return uf;case 36296:return df;case 35678:case 36198:case 36298:case 36306:case 35682:return pf;case 35679:case 36299:case 36307:return ff;case 35680:case 36300:case 36308:case 36293:return mf;case 36289:case 36303:case 36311:case 36292:return gf}})(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function Cd(i,t){i.seq.push(t),i.map[t.id]=t}function _f(i,t,e){let n=i.name,r=n.length;for(Sh.lastIndex=0;;){let s=Sh.exec(n),a=Sh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Cd(e,c===void 0?new wh(o,i,t):new Ah(o,i,t));break}{let h=e.map[o];h===void 0&&(h=new Rh(o),Cd(e,h)),e=h}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a);_f(o,t.getUniformLocation(e,o.name),this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function Pd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vf=0,Id=new oe;function Ld(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),p=Math.min(l+6,c.length);for(let f=u;f<p;f++){let _=f+1;h.push(`${_===l?">":" "} ${_}: ${c[f]}`)}return h.join(`
`)})(i.getShaderSource(t),a)}return r}function yf(i,t){let e=(function(n){Me._getMatrix(Id,Me.workingColorSpace,n);let r=`mat3( ${Id.elements.map(s=>s.toFixed(4))} )`;switch(Me.getTransfer(n)){case qs:return[r,"LinearTransferOETF"];case Ee:return[r,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var xf={[bc]:"Linear",[Sc]:"Reinhard",[Tc]:"Cineon",[ya]:"ACESFilmic",[wc]:"AgX",[Ac]:"Neutral",[Ec]:"Custom"};function Mf(i,t){let e=xf[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rl=new N;function bf(){return Me.getLuminanceCoefficients(rl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${rl.x.toFixed(4)}, ${rl.y.toFixed(4)}, ${rl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),t}var Rf={[_a]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"},Cf={[gs]:"ENVMAP_TYPE_CUBE",[xr]:"ENVMAP_TYPE_CUBE",[xa]:"ENVMAP_TYPE_CUBE_UV"},Pf={[xr]:"ENVMAP_MODE_REFRACTION"},If={[Zu]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function Lf(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=(function(P){return Rf[P.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(e),c=(function(P){return P.envMap===!1?"ENVMAP_TYPE_CUBE":Cf[P.envMapMode]||"ENVMAP_TYPE_CUBE"})(e),h=(function(P){return P.envMap===!1?"ENVMAP_MODE_REFLECTION":Pf[P.envMapMode]||"ENVMAP_MODE_REFLECTION"})(e),u=(function(P){return P.envMap===!1?"ENVMAP_BLENDING_NONE":If[P.combine]||"ENVMAP_BLENDING_NONE"})(e),p=(function(P){let C=P.envMapCubeUVHeight;if(C===null)return null;let O=Math.log2(C)-2,H=1/C;return{texelWidth:1/(3*Math.max(Math.pow(2,O),112)),texelHeight:H,maxMip:O}})(e),f=(function(P){return[P.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",P.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)})(e),_=(function(P){let C=[];for(let O in P){let H=P[O];H!==!1&&C.push("#define "+O+" "+H)}return C.join(`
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
`+m);let y=g+v+a,M=g+m+o,x=Pd(r,r.VERTEX_SHADER,y),S=Pd(r,r.FRAGMENT_SHADER,M);function I(P){if(i.debug.checkShaderErrors){let C=r.getProgramInfoLog(d)||"",O=r.getShaderInfoLog(x)||"",H=r.getShaderInfoLog(S)||"",Y=C.trim(),G=O.trim(),T=H.trim(),X=!0,lt=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,x,S);else{let at=Ld(r,x,"vertex"),q=Ld(r,S,"fragment");qt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+at+`
`+q)}else Y!==""?Yt("WebGLProgram: Program Info Log:",Y):G!==""&&T!==""||(lt=!1);lt&&(P.diagnostics={runnable:X,programLog:Y,vertexShader:{log:G,prefix:v},fragmentShader:{log:T,prefix:m}})}r.deleteShader(x),r.deleteShader(S),L=new Ms(r,d),A=(function(C,O){let H={},Y=C.getProgramParameter(O,C.ACTIVE_ATTRIBUTES);for(let G=0;G<Y;G++){let T=C.getActiveAttrib(O,G),X=T.name,lt=1;T.type===C.FLOAT_MAT2&&(lt=2),T.type===C.FLOAT_MAT3&&(lt=3),T.type===C.FLOAT_MAT4&&(lt=4),H[X]={type:T.type,location:C.getAttribLocation(O,X),locationSize:lt}}return H})(r,d)}let L,A;r.attachShader(d,x),r.attachShader(d,S),e.index0AttributeName!==void 0?r.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return L===void 0&&I(this),L},this.getAttributes=function(){return A===void 0&&I(this),A};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(d,37297)),F},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vf++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=S,this}var Df=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ih(t),e.set(t,n)),n}},Ih=class{constructor(t){this.id=Df++,this.code=t,this.usedTimes=0}};function Nf(i,t,e,n,r,s){let a=new is,o=new Ph,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,v,m,g,y){let M=g.fog,x=y.geometry,S=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?g.environment:null,I=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,L=t.get(d.envMap||S,I),A=L&&L.mapping===xa?L.image.height:null,F=f[d.type];d.precision!==null&&(p=n.getMaxPrecision(d.precision),p!==d.precision&&Yt("WebGLProgram.getParameters:",d.precision,"not supported, using",p,"instead."));let P=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,C=P!==void 0?P.length:0,O,H,Y,G,T=0;if(x.morphAttributes.position!==void 0&&(T=1),x.morphAttributes.normal!==void 0&&(T=2),x.morphAttributes.color!==void 0&&(T=3),F){let Lt=vi[F];O=Lt.vertexShader,H=Lt.fragmentShader}else O=d.vertexShader,H=d.fragmentShader,o.update(d),Y=o.getVertexShaderID(d),G=o.getFragmentShaderID(d);let X=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),at=y.isInstancedMesh===!0,q=y.isBatchedMesh===!0,Z=!!d.map,K=!!d.matcap,J=!!L,B=!!d.aoMap,$=!!d.lightMap,rt=!!d.bumpMap,E=!!d.normalMap,w=!!d.displacementMap,z=!!d.emissiveMap,U=!!d.metalnessMap,b=!!d.roughnessMap,R=d.anisotropy>0,V=d.clearcoat>0,W=d.dispersion>0,j=d.iridescence>0,tt=d.sheen>0,Q=d.transmission>0,ht=R&&!!d.anisotropyMap,et=V&&!!d.clearcoatMap,nt=V&&!!d.clearcoatNormalMap,st=V&&!!d.clearcoatRoughnessMap,pt=j&&!!d.iridescenceMap,wt=j&&!!d.iridescenceThicknessMap,yt=tt&&!!d.sheenColorMap,dt=tt&&!!d.sheenRoughnessMap,vt=!!d.specularMap,ut=!!d.specularColorMap,Tt=!!d.specularIntensityMap,Et=Q&&!!d.transmissionMap,Gt=Q&&!!d.thicknessMap,gt=!!d.gradientMap,zt=!!d.alphaMap,Ot=d.alphaTest>0,Qt=!!d.alphaHash,me=!!d.extensions,le=ei;d.toneMapped&&(X!==null&&X.isXRRenderTarget!==!0||(le=i.toneMapping));let Kt={shaderID:F,shaderType:d.type,shaderName:d.name,vertexShader:O,fragmentShader:H,defines:d.defines,customVertexShaderID:Y,customFragmentShaderID:G,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:p,batching:q,batchingColor:q&&y._colorsTexture!==null,instancing:at,instancingColor:at&&y.instanceColor!==null,instancingMorph:at&&y.morphTexture!==null,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:mr,alphaToCoverage:!!d.alphaToCoverage,map:Z,matcap:K,envMap:J,envMapMode:J&&L.mapping,envMapCubeUVHeight:A,aoMap:B,lightMap:$,bumpMap:rt,normalMap:E,displacementMap:w,emissiveMap:z,normalMapObjectSpace:E&&d.normalMapType===nd,normalMapTangentSpace:E&&d.normalMapType===ed,metalnessMap:U,roughnessMap:b,anisotropy:R,anisotropyMap:ht,clearcoat:V,clearcoatMap:et,clearcoatNormalMap:nt,clearcoatRoughnessMap:st,dispersion:W,iridescence:j,iridescenceMap:pt,iridescenceThicknessMap:wt,sheen:tt,sheenColorMap:yt,sheenRoughnessMap:dt,specularMap:vt,specularColorMap:ut,specularIntensityMap:Tt,transmission:Q,transmissionMap:Et,thicknessMap:Gt,gradientMap:gt,opaque:d.transparent===!1&&d.blending===va&&d.alphaToCoverage===!1,alphaMap:zt,alphaTest:Ot,alphaHash:Qt,combine:d.combine,mapUv:Z&&_(d.map.channel),aoMapUv:B&&_(d.aoMap.channel),lightMapUv:$&&_(d.lightMap.channel),bumpMapUv:rt&&_(d.bumpMap.channel),normalMapUv:E&&_(d.normalMap.channel),displacementMapUv:w&&_(d.displacementMap.channel),emissiveMapUv:z&&_(d.emissiveMap.channel),metalnessMapUv:U&&_(d.metalnessMap.channel),roughnessMapUv:b&&_(d.roughnessMap.channel),anisotropyMapUv:ht&&_(d.anisotropyMap.channel),clearcoatMapUv:et&&_(d.clearcoatMap.channel),clearcoatNormalMapUv:nt&&_(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&_(d.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&_(d.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&_(d.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&_(d.sheenColorMap.channel),sheenRoughnessMapUv:dt&&_(d.sheenRoughnessMap.channel),specularMapUv:vt&&_(d.specularMap.channel),specularColorMapUv:ut&&_(d.specularColorMap.channel),specularIntensityMapUv:Tt&&_(d.specularIntensityMap.channel),transmissionMapUv:Et&&_(d.transmissionMap.channel),thicknessMapUv:Gt&&_(d.thicknessMap.channel),alphaMapUv:zt&&_(d.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(E||R),vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!x.attributes.uv&&(Z||zt),fog:!!M,useFog:d.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||x.attributes.normal===void 0&&E===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:y.isSkinnedMesh===!0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:T,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&m.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Z&&d.map.isVideoTexture===!0&&Me.getTransfer(d.map.colorSpace)===Ee,decodeVideoTextureEmissive:z&&d.emissiveMap.isVideoTexture===!0&&Me.getTransfer(d.emissiveMap.colorSpace)===Ee,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===se,flipSided:d.side===fn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:me&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&d.extensions.multiDraw===!0||q)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt},getProgramCacheKey:function(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let m in d.defines)v.push(m),v.push(d.defines[m]);return d.isRawShaderMaterial===!1&&((function(m,g){m.push(g.precision),m.push(g.outputColorSpace),m.push(g.envMapMode),m.push(g.envMapCubeUVHeight),m.push(g.mapUv),m.push(g.alphaMapUv),m.push(g.lightMapUv),m.push(g.aoMapUv),m.push(g.bumpMapUv),m.push(g.normalMapUv),m.push(g.displacementMapUv),m.push(g.emissiveMapUv),m.push(g.metalnessMapUv),m.push(g.roughnessMapUv),m.push(g.anisotropyMapUv),m.push(g.clearcoatMapUv),m.push(g.clearcoatNormalMapUv),m.push(g.clearcoatRoughnessMapUv),m.push(g.iridescenceMapUv),m.push(g.iridescenceThicknessMapUv),m.push(g.sheenColorMapUv),m.push(g.sheenRoughnessMapUv),m.push(g.specularMapUv),m.push(g.specularColorMapUv),m.push(g.specularIntensityMapUv),m.push(g.transmissionMapUv),m.push(g.thicknessMapUv),m.push(g.combine),m.push(g.fogExp2),m.push(g.sizeAttenuation),m.push(g.morphTargetsCount),m.push(g.morphAttributeCount),m.push(g.numDirLights),m.push(g.numPointLights),m.push(g.numSpotLights),m.push(g.numSpotLightMaps),m.push(g.numHemiLights),m.push(g.numRectAreaLights),m.push(g.numDirLightShadows),m.push(g.numPointLightShadows),m.push(g.numSpotLightShadows),m.push(g.numSpotLightShadowsWithMaps),m.push(g.numLightProbes),m.push(g.shadowMapType),m.push(g.toneMapping),m.push(g.numClippingPlanes),m.push(g.numClipIntersection),m.push(g.depthPacking)})(v,d),(function(m,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),m.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),m.push(a.mask)})(v,d),v.push(i.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()},getUniforms:function(d){let v=f[d.type],m;if(v){let g=vi[v];m=_d.clone(g.uniforms)}else m=d.uniforms;return m},acquireProgram:function(d,v){let m=h.get(v);return m!==void 0?++m.usedTimes:(m=new Lf(i,v,d,r),c.push(m),h.set(v,m)),m},releaseProgram:function(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:c,dispose:function(){o.dispose()}}}function Uf(){let i=new WeakMap;return{has:function(t){return i.has(t)},get:function(t){let e=i.get(t);return e===void 0&&(e={},i.set(t,e)),e},remove:function(t){i.delete(t)},update:function(t,e,n){i.get(t)[e]=n},dispose:function(){i=new WeakMap}}}function Ff(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Od(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bd(){let i=[],t=0,e=[],n=[],r=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,p){let f=i[t];return f===void 0?(f={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:p},i[t]=f):(f.id=o.id,f.object=o,f.geometry=l,f.material=c,f.materialVariant=s(o),f.groupOrder=h,f.renderOrder=o.renderOrder,f.z=u,f.group=p),t++,f}return{opaque:e,transmissive:n,transparent:r,init:function(){t=0,e.length=0,n.length=0,r.length=0},push:function(o,l,c,h,u,p){let f=a(o,l,c,h,u,p);c.transmission>0?n.push(f):c.transparent===!0?r.push(f):e.push(f)},unshift:function(o,l,c,h,u,p){let f=a(o,l,c,h,u,p);c.transmission>0?n.unshift(f):c.transparent===!0?r.unshift(f):e.unshift(f)},finish:function(){for(let o=t,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){e.length>1&&e.sort(o||Ff),n.length>1&&n.sort(l||Od),r.length>1&&r.sort(l||Od)}}}function Of(){let i=new WeakMap;return{get:function(t,e){let n=i.get(t),r;return n===void 0?(r=new Bd,i.set(t,[r])):e>=n.length?(r=new Bd,n.push(r)):r=n[e],r},dispose:function(){i=new WeakMap}}}function Bf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Zt};break;case"SpotLight":e={position:new N,direction:new N,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new N,halfWidth:new N,halfHeight:new N}}return i[t.id]=e,e}}}var zf=0;function kf(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gf(i){let t=new Bf,e=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new N);let r=new N,s=new ie,a=new ie;return{setup:function(o){let l=0,c=0,h=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let u=0,p=0,f=0,_=0,d=0,v=0,m=0,g=0,y=0,M=0,x=0;o.sort(kf);for(let I=0,L=o.length;I<L;I++){let A=o[I],F=A.color,P=A.intensity,C=A.distance,O=null;if(A.shadow&&A.shadow.map&&(O=A.shadow.map.texture.format===ys?A.shadow.map.texture:A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)l+=F.r*P,c+=F.g*P,h+=F.b*P;else if(A.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(A.sh.coefficients[H],P);x++}else if(A.isDirectionalLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Y=A.shadow,G=e.get(A);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.directionalShadow[u]=G,n.directionalShadowMap[u]=O,n.directionalShadowMatrix[u]=A.shadow.matrix,v++}n.directional[u]=H,u++}else if(A.isSpotLight){let H=t.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(F).multiplyScalar(P),H.distance=C,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,n.spot[f]=H;let Y=A.shadow;if(A.map&&(n.spotLightMap[y]=A.map,y++,Y.updateMatrices(A),A.castShadow&&M++),n.spotLightMatrix[f]=Y.matrix,A.castShadow){let G=e.get(A);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.spotShadow[f]=G,n.spotShadowMap[f]=O,g++}f++}else if(A.isRectAreaLight){let H=t.get(A);H.color.copy(F).multiplyScalar(P),H.halfWidth.set(.5*A.width,0,0),H.halfHeight.set(0,.5*A.height,0),n.rectArea[_]=H,_++}else if(A.isPointLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){let Y=A.shadow,G=e.get(A);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=A.shadow.matrix,m++}n.point[p]=H,p++}else if(A.isHemisphereLight){let H=t.get(A);H.skyColor.copy(A.color).multiplyScalar(P),H.groundColor.copy(A.groundColor).multiplyScalar(P),n.hemi[d]=H,d++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let S=n.hash;S.directionalLength===u&&S.pointLength===p&&S.spotLength===f&&S.rectAreaLength===_&&S.hemiLength===d&&S.numDirectionalShadows===v&&S.numPointShadows===m&&S.numSpotShadows===g&&S.numSpotMaps===y&&S.numLightProbes===x||(n.directional.length=u,n.spot.length=f,n.rectArea.length=_,n.point.length=p,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=m,n.pointShadowMap.length=m,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=m,n.spotLightMatrix.length=g+y-M,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=x,S.directionalLength=u,S.pointLength=p,S.spotLength=f,S.rectAreaLength=_,S.hemiLength=d,S.numDirectionalShadows=v,S.numPointShadows=m,S.numSpotShadows=g,S.numSpotMaps=y,S.numLightProbes=x,n.version=zf++)},setupView:function(o,l){let c=0,h=0,u=0,p=0,f=0,_=l.matrixWorldInverse;for(let d=0,v=o.length;d<v;d++){let m=o[d];if(m.isDirectionalLight){let g=n.directional[c];g.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(_),c++}else if(m.isSpotLight){let g=n.spot[u];g.position.setFromMatrixPosition(m.matrixWorld),g.position.applyMatrix4(_),g.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(_),u++}else if(m.isRectAreaLight){let g=n.rectArea[p];g.position.setFromMatrixPosition(m.matrixWorld),g.position.applyMatrix4(_),a.identity(),s.copy(m.matrixWorld),s.premultiply(_),a.extractRotation(s),g.halfWidth.set(.5*m.width,0,0),g.halfHeight.set(0,.5*m.height,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),p++}else if(m.isPointLight){let g=n.point[h];g.position.setFromMatrixPosition(m.matrixWorld),g.position.applyMatrix4(_),h++}else if(m.isHemisphereLight){let g=n.hemi[f];g.direction.setFromMatrixPosition(m.matrixWorld),g.direction.transformDirection(_),f++}}},state:n}}function zd(i){let t=new Gf(i),e=[],n=[],r={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,e.length=0,n.length=0},state:r,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){n.push(s)}}}function Hf(i){let t=new WeakMap;return{get:function(e,n=0){let r=t.get(e),s;return r===void 0?(s=new zd(i),t.set(e,[s])):n>=r.length?(s=new zd(i),r.push(s)):s=r[n],s},dispose:function(){t=new WeakMap}}}var Vf=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Wf=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],kd=new ie,Ea=new N,Th=new N;function Xf(i,t,e){let n=new Yi,r=new Mt,s=new Mt,a=new De,o=new wo,l=new Ao,c={},h=e.maxTextureSize,u={[fs]:fn,[fn]:fs,[se]:se},p=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let _=new re;_.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new Wt(_,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let m=this.type;function g(S,I){let L=t.update(d);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Pn(r.x,r.y,{format:ys,type:gi})),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(I,null,L,p,d,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(I,null,L,f,d,null)}function y(S,I,L,A){let F=null,P=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)F=P;else if(F=L.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let C=F.uuid,O=I.uuid,H=c[C];H===void 0&&(H={},c[C]=H);let Y=H[O];Y===void 0&&(Y=F.clone(),H[O]=Y,I.addEventListener("dispose",x)),F=Y}return F.visible=I.visible,F.wireframe=I.wireframe,F.side=A===ps?I.shadowSide!==null?I.shadowSide:I.side:I.shadowSide!==null?I.shadowSide:u[I.side],F.alphaMap=I.alphaMap,F.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,F.map=I.map,F.clipShadows=I.clipShadows,F.clippingPlanes=I.clippingPlanes,F.clipIntersection=I.clipIntersection,F.displacementMap=I.displacementMap,F.displacementScale=I.displacementScale,F.displacementBias=I.displacementBias,F.wireframeLinewidth=I.wireframeLinewidth,F.linewidth=I.linewidth,L.isPointLight===!0&&F.isMeshDistanceMaterial===!0&&(i.properties.get(F).light=L),F}function M(S,I,L,A,F){if(S.visible===!1)return;if(S.layers.test(I.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===ps)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let C=t.update(S),O=S.material;if(Array.isArray(O)){let H=C.groups;for(let Y=0,G=H.length;Y<G;Y++){let T=H[Y],X=O[T.materialIndex];if(X&&X.visible){let lt=y(S,X,A,F);S.onBeforeShadow(i,S,I,L,C,lt,T),i.renderBufferDirect(L,null,C,lt,S,T),S.onAfterShadow(i,S,I,L,C,lt,T)}}}else if(O.visible){let H=y(S,O,A,F);S.onBeforeShadow(i,S,I,L,C,H,null),i.renderBufferDirect(L,null,C,H,S,null),S.onAfterShadow(i,S,I,L,C,H,null)}}let P=S.children;for(let C=0,O=P.length;C<O;C++)M(P[C],I,L,A,F)}function x(S){S.target.removeEventListener("dispose",x);for(let I in c){let L=c[I],A=S.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}this.render=function(S,I,L){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===Go&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=_a);let A=i.getRenderTarget(),F=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),C=i.state;C.setBlending(mi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let O=m!==this.type;O&&I.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(Y=>Y.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,Y=S.length;H<Y;H++){let G=S[H],T=G.shadow;if(T===void 0){Yt("WebGLShadowMap:",G,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;r.copy(T.mapSize);let X=T.getFrameExtents();r.multiply(X),s.copy(T.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/X.x),r.x=s.x*X.x,T.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/X.y),r.y=s.y*X.y,T.mapSize.y=s.y));let lt=i.state.buffers.depth.getReversed();if(T.camera._reversedDepth=lt,T.map===null||O===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===ps){if(G.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new Pn(r.x,r.y,{format:ys,type:gi,minFilter:rn,magFilter:rn,generateMipmaps:!1}),T.map.texture.name=G.name+".shadowMap",T.map.depthTexture=new Zi(r.x,r.y,Wn),T.map.depthTexture.name=G.name+".shadowMapDepth",T.map.depthTexture.format=ir,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=pn,T.map.depthTexture.magFilter=pn}else G.isPointLight?(T.map=new al(r.x),T.map.depthTexture=new ho(r.x,Ni)):(T.map=new Pn(r.x,r.y),T.map.depthTexture=new Zi(r.x,r.y,Ni)),T.map.depthTexture.name=G.name+".shadowMap",T.map.depthTexture.format=ir,this.type===_a?(T.map.depthTexture.compareFunction=lt?nl:el,T.map.depthTexture.minFilter=rn,T.map.depthTexture.magFilter=rn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=pn,T.map.depthTexture.magFilter=pn);T.camera.updateProjectionMatrix()}let at=T.map.isWebGLCubeRenderTarget?6:1;for(let q=0;q<at;q++){if(T.map.isWebGLCubeRenderTarget)i.setRenderTarget(T.map,q),i.clear();else{q===0&&(i.setRenderTarget(T.map),i.clear());let Z=T.getViewport(q);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),C.viewport(a)}if(G.isPointLight){let Z=T.camera,K=T.matrix,J=G.distance||Z.far;J!==Z.far&&(Z.far=J,Z.updateProjectionMatrix()),Ea.setFromMatrixPosition(G.matrixWorld),Z.position.copy(Ea),Th.copy(Z.position),Th.add(Vf[q]),Z.up.copy(Wf[q]),Z.lookAt(Th),Z.updateMatrixWorld(),K.makeTranslation(-Ea.x,-Ea.y,-Ea.z),kd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),T._frustum.setFromProjectionMatrix(kd,Z.coordinateSystem,Z.reversedDepth)}else T.updateMatrices(G);n=T.getFrustum(),M(I,L,T.camera,G,this.type)}T.isPointLightShadow!==!0&&this.type===ps&&g(T,L),T.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(A,F,P)}}function jf(i,t){let e=new function(){let b=!1,R=new De,V=null,W=new De(0,0,0,0);return{setMask:function(j){V===j||b||(i.colorMask(j,j,j,j),V=j)},setLocked:function(j){b=j},setClear:function(j,tt,Q,ht,et){et===!0&&(j*=ht,tt*=ht,Q*=ht),R.set(j,tt,Q,ht),W.equals(R)===!1&&(i.clearColor(j,tt,Q,ht),W.copy(R))},reset:function(){b=!1,V=null,W.set(-1,0,0,0)}}},n=new function(){let b=!1,R=!1,V=null,W=null,j=null;return{setReversed:function(tt){if(R!==tt){let Q=t.get("EXT_clip_control");tt?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),R=tt;let ht=j;j=null,this.setClear(ht)}},getReversed:function(){return R},setTest:function(tt){tt?J(i.DEPTH_TEST):B(i.DEPTH_TEST)},setMask:function(tt){V===tt||b||(i.depthMask(tt),V=tt)},setFunc:function(tt){if(R&&(tt=dd[tt]),W!==tt){switch(tt){case mc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case Ho:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case yc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}W=tt}},setLocked:function(tt){b=tt},setClear:function(tt){j!==tt&&(j=tt,R&&(tt=1-tt),i.clearDepth(tt))},reset:function(){b=!1,V=null,W=null,j=null,R=!1}}},r=new function(){let b=!1,R=null,V=null,W=null,j=null,tt=null,Q=null,ht=null,et=null;return{setTest:function(nt){b||(nt?J(i.STENCIL_TEST):B(i.STENCIL_TEST))},setMask:function(nt){R===nt||b||(i.stencilMask(nt),R=nt)},setFunc:function(nt,st,pt){V===nt&&W===st&&j===pt||(i.stencilFunc(nt,st,pt),V=nt,W=st,j=pt)},setOp:function(nt,st,pt){tt===nt&&Q===st&&ht===pt||(i.stencilOp(nt,st,pt),tt=nt,Q=st,ht=pt)},setLocked:function(nt){b=nt},setClear:function(nt){et!==nt&&(i.clearStencil(nt),et=nt)},reset:function(){b=!1,R=null,V=null,W=null,j=null,tt=null,Q=null,ht=null,et=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,p=!1,f=null,_=null,d=null,v=null,m=null,g=null,y=null,M=new Zt(0,0,0),x=0,S=!1,I=null,L=null,A=null,F=null,P=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,H=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(Y)[1]),O=H>=1):Y.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),O=H>=2);let G=null,T={},X=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),at=new De().fromArray(X),q=new De().fromArray(lt);function Z(b,R,V,W){let j=new Uint8Array(4),tt=i.createTexture();i.bindTexture(b,tt),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Q=0;Q<V;Q++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(R,0,i.RGBA,1,1,W,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(R+Q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return tt}let K={};function J(b){o[b]!==!0&&(i.enable(b),o[b]=!0)}function B(b){o[b]!==!1&&(i.disable(b),o[b]=!1)}K[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),r.setClear(0),J(i.DEPTH_TEST),n.setFunc(Ho),w(!1),z(uc),J(i.CULL_FACE),E(mi);let $={[ms]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Iu]:i.FUNC_REVERSE_SUBTRACT};$[Lu]=i.MIN,$[Du]=i.MAX;let rt={[Nu]:i.ZERO,[Uu]:i.ONE,[Fu]:i.SRC_COLOR,[Bu]:i.SRC_ALPHA,[Wu]:i.SRC_ALPHA_SATURATE,[Hu]:i.DST_COLOR,[ku]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[zu]:i.ONE_MINUS_SRC_ALPHA,[Vu]:i.ONE_MINUS_DST_COLOR,[Gu]:i.ONE_MINUS_DST_ALPHA,[Xu]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[qu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function E(b,R,V,W,j,tt,Q,ht,et,nt){if(b!==mi){if(p===!1&&(J(i.BLEND),p=!0),b===Cu)j=j||R,tt=tt||V,Q=Q||W,R===_&&j===m||(i.blendEquationSeparate($[R],$[j]),_=R,m=j),V===d&&W===v&&tt===g&&Q===y||(i.blendFuncSeparate(rt[V],rt[W],rt[tt],rt[Q]),d=V,v=W,g=tt,y=Q),ht.equals(M)!==!1&&et===x||(i.blendColor(ht.r,ht.g,ht.b,et),M.copy(ht),x=et),f=b,S=!1;else if(b!==f||nt!==S){if(_===ms&&m===ms||(i.blendEquation(i.FUNC_ADD),_=ms,m=ms),nt)switch(b){case va:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFunc(i.ONE,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",b)}else switch(b){case va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pc:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",b)}d=null,v=null,g=null,y=null,M.set(0,0,0),x=0,f=b,S=nt}}else p===!0&&(B(i.BLEND),p=!1)}function w(b){I!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),I=b)}function z(b){b!==Au?(J(i.CULL_FACE),b!==L&&(b===uc?i.cullFace(i.BACK):b===Ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):B(i.CULL_FACE),L=b}function U(b,R,V){b?(J(i.POLYGON_OFFSET_FILL),F===R&&P===V||(F=R,P=V,n.getReversed()&&(R=-R),i.polygonOffset(R,V))):B(i.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:r},enable:J,disable:B,bindFramebuffer:function(b,R){return l[b]!==R&&(i.bindFramebuffer(b,R),l[b]=R,b===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=R),b===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=R),!0)},drawBuffers:function(b,R){let V=h,W=!1;if(b){V=c.get(R),V===void 0&&(V=[],c.set(R,V));let j=b.textures;if(V.length!==j.length||V[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,Q=j.length;tt<Q;tt++)V[tt]=i.COLOR_ATTACHMENT0+tt;V.length=j.length,W=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,W=!0);W&&i.drawBuffers(V)},useProgram:function(b){return u!==b&&(i.useProgram(b),u=b,!0)},setBlending:E,setMaterial:function(b,R){b.side===se?B(i.CULL_FACE):J(i.CULL_FACE);let V=b.side===fn;R&&(V=!V),w(V),b.blending===va&&b.transparent===!1?E(mi):E(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),e.setMask(b.colorWrite);let W=b.stencilWrite;r.setTest(W),W&&(r.setMask(b.stencilWriteMask),r.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),r.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),U(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):B(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:z,setLineWidth:function(b){b!==A&&(O&&i.lineWidth(b),A=b)},setPolygonOffset:U,setScissorTest:function(b){b?J(i.SCISSOR_TEST):B(i.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=i.TEXTURE0+C-1),G!==b&&(i.activeTexture(b),G=b)},bindTexture:function(b,R,V){V===void 0&&(V=G===null?i.TEXTURE0+C-1:G);let W=T[V];W===void 0&&(W={type:void 0,texture:void 0},T[V]=W),W.type===b&&W.texture===R||(G!==V&&(i.activeTexture(V),G=V),i.bindTexture(b,R||K[b]),W.type=b,W.texture=R)},unbindTexture:function(){let b=T[G];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(b){qt("WebGLState:",b)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(b){qt("WebGLState:",b)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(b){qt("WebGLState:",b)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(b){qt("WebGLState:",b)}},updateUBOMapping:function(b,R){let V=a.get(R);V===void 0&&(V=new WeakMap,a.set(R,V));let W=V.get(b);W===void 0&&(W=i.getUniformBlockIndex(R,b.name),V.set(b,W))},uniformBlockBinding:function(b,R){let V=a.get(R).get(b);s.get(R)!==V&&(i.uniformBlockBinding(R,V,b.__bindingPointIndex),s.set(R,V))},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(b){qt("WebGLState:",b)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(b){qt("WebGLState:",b)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(b){qt("WebGLState:",b)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(b){qt("WebGLState:",b)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(b){qt("WebGLState:",b)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(b){qt("WebGLState:",b)}},scissor:function(b){at.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),at.copy(b))},viewport:function(b){q.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),q.copy(b))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},G=null,T={},l={},c=new WeakMap,h=[],u=null,p=!1,f=null,_=null,d=null,v=null,m=null,g=null,y=null,M=new Zt(0,0,0),x=0,S=!1,I=null,L=null,A=null,F=null,P=null,at.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),e.reset(),n.reset(),r.reset()}}}function qf(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,w){return f?new OffscreenCanvas(E,w):Ys("canvas")}function d(E,w,z){let U=1,b=rt(E);if((b.width>z||b.height>z)&&(U=z/Math.max(b.width,b.height)),U<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let R=Math.floor(U*b.width),V=Math.floor(U*b.height);u===void 0&&(u=_(R,V));let W=w?_(R,V):u;return W.width=R,W.height=V,W.getContext("2d").drawImage(E,0,0,R,V),Yt("WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+R+"x"+V+")."),W}return"data"in E&&Yt("WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),E}return E}function v(E){return E.generateMipmaps}function m(E){i.generateMipmap(E)}function g(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,w,z,U,b=!1){if(E!==null){if(i[E]!==void 0)return i[E];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let R=w;if(w===i.RED&&(z===i.FLOAT&&(R=i.R32F),z===i.HALF_FLOAT&&(R=i.R16F),z===i.UNSIGNED_BYTE&&(R=i.R8)),w===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(R=i.R8UI),z===i.UNSIGNED_SHORT&&(R=i.R16UI),z===i.UNSIGNED_INT&&(R=i.R32UI),z===i.BYTE&&(R=i.R8I),z===i.SHORT&&(R=i.R16I),z===i.INT&&(R=i.R32I)),w===i.RG&&(z===i.FLOAT&&(R=i.RG32F),z===i.HALF_FLOAT&&(R=i.RG16F),z===i.UNSIGNED_BYTE&&(R=i.RG8)),w===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(R=i.RG8UI),z===i.UNSIGNED_SHORT&&(R=i.RG16UI),z===i.UNSIGNED_INT&&(R=i.RG32UI),z===i.BYTE&&(R=i.RG8I),z===i.SHORT&&(R=i.RG16I),z===i.INT&&(R=i.RG32I)),w===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(R=i.RGB8UI),z===i.UNSIGNED_SHORT&&(R=i.RGB16UI),z===i.UNSIGNED_INT&&(R=i.RGB32UI),z===i.BYTE&&(R=i.RGB8I),z===i.SHORT&&(R=i.RGB16I),z===i.INT&&(R=i.RGB32I)),w===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(R=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(R=i.RGBA16UI),z===i.UNSIGNED_INT&&(R=i.RGBA32UI),z===i.BYTE&&(R=i.RGBA8I),z===i.SHORT&&(R=i.RGBA16I),z===i.INT&&(R=i.RGBA32I)),w===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(R=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(R=i.R11F_G11F_B10F)),w===i.RGBA){let V=b?qs:Me.getTransfer(U);z===i.FLOAT&&(R=i.RGBA32F),z===i.HALF_FLOAT&&(R=i.RGBA16F),z===i.UNSIGNED_BYTE&&(R=V===Ee?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(R=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(R=i.RGB5_A1)}return R!==i.R16F&&R!==i.R32F&&R!==i.RG16F&&R!==i.RG32F&&R!==i.RGBA16F&&R!==i.RGBA32F||t.get("EXT_color_buffer_float"),R}function M(E,w){let z;return E?w===null||w===Ni||w===vs?z=i.DEPTH24_STENCIL8:w===Wn?z=i.DEPTH32F_STENCIL8:w===_s&&(z=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ni||w===vs?z=i.DEPTH_COMPONENT24:w===Wn?z=i.DEPTH_COMPONENT32F:w===_s&&(z=i.DEPTH_COMPONENT16),z}function x(E,w){return v(E)===!0||E.isFramebufferTexture&&E.minFilter!==pn&&E.minFilter!==rn?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function S(E){let w=E.target;w.removeEventListener("dispose",S),(function(z){let U=n.get(z);if(U.__webglInit===void 0)return;let b=z.source,R=p.get(b);if(R){let V=R[U.__cacheKey];V.usedTimes--,V.usedTimes===0&&L(z),Object.keys(R).length===0&&p.delete(b)}n.remove(z)})(w),w.isVideoTexture&&h.delete(w)}function I(E){let w=E.target;w.removeEventListener("dispose",I),(function(z){let U=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(U.__webglFramebuffer[R]))for(let V=0;V<U.__webglFramebuffer[R].length;V++)i.deleteFramebuffer(U.__webglFramebuffer[R][V]);else i.deleteFramebuffer(U.__webglFramebuffer[R]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[R])}else{if(Array.isArray(U.__webglFramebuffer))for(let R=0;R<U.__webglFramebuffer.length;R++)i.deleteFramebuffer(U.__webglFramebuffer[R]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let R=0;R<U.__webglColorRenderbuffer.length;R++)U.__webglColorRenderbuffer[R]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[R]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let b=z.textures;for(let R=0,V=b.length;R<V;R++){let W=n.get(b[R]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(b[R])}n.remove(z)})(w)}function L(E){let w=n.get(E);i.deleteTexture(w.__webglTexture);let z=E.source;delete p.get(z)[w.__cacheKey],a.memory.textures--}let A=0;function F(E,w){let z=n.get(E);if(E.isVideoTexture&&(function(U){let b=a.render.frame;h.get(U)!==b&&(h.set(U,b),U.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let U=E.image;if(U===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else{if(U.complete!==!1)return void T(z,E,w);Yt("WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+w)}let P={[ln]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},C={[pn]:i.NEAREST,[$u]:i.NEAREST_MIPMAP_NEAREST,[Ma]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Xo]:i.LINEAR_MIPMAP_NEAREST,[Mr]:i.LINEAR_MIPMAP_LINEAR},O={[id]:i.NEVER,[ld]:i.ALWAYS,[rd]:i.LESS,[el]:i.LEQUAL,[sd]:i.EQUAL,[nl]:i.GEQUAL,[ad]:i.GREATER,[od]:i.NOTEQUAL};function H(E,w){if(w.type!==Wn||t.has("OES_texture_float_linear")!==!1||w.magFilter!==rn&&w.magFilter!==Xo&&w.magFilter!==Ma&&w.magFilter!==Mr&&w.minFilter!==rn&&w.minFilter!==Xo&&w.minFilter!==Ma&&w.minFilter!==Mr||Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,P[w.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,P[w.wrapT]),E!==i.TEXTURE_3D&&E!==i.TEXTURE_2D_ARRAY||i.texParameteri(E,i.TEXTURE_WRAP_R,P[w.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,C[w.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,C[w.minFilter]),w.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,O[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==Ma&&w.minFilter!==Mr||w.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Y(E,w){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",S));let U=w.source,b=p.get(U);b===void 0&&(b={},p.set(U,b));let R=(function(V){let W=[];return W.push(V.wrapS),W.push(V.wrapT),W.push(V.wrapR||0),W.push(V.magFilter),W.push(V.minFilter),W.push(V.anisotropy),W.push(V.internalFormat),W.push(V.format),W.push(V.type),W.push(V.generateMipmaps),W.push(V.premultiplyAlpha),W.push(V.flipY),W.push(V.unpackAlignment),W.push(V.colorSpace),W.join()})(w);if(R!==E.__cacheKey){b[R]===void 0&&(b[R]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),b[R].usedTimes++;let V=b[E.__cacheKey];V!==void 0&&(b[E.__cacheKey].usedTimes--,V.usedTimes===0&&L(w)),E.__cacheKey=R,E.__webglTexture=b[R].texture}return z}function G(E,w,z){return Math.floor(Math.floor(E/z)/w)}function T(E,w,z){let U=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(U=i.TEXTURE_3D);let b=Y(E,w),R=w.source;e.bindTexture(U,E.__webglTexture,i.TEXTURE0+z);let V=n.get(R);if(R.version!==V.__version||b===!0){e.activeTexture(i.TEXTURE0+z);let W=Me.getPrimaries(Me.workingColorSpace),j=w.colorSpace===ii?null:Me.getPrimaries(w.colorSpace),tt=w.colorSpace===ii||W===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Q=d(w.image,!1,r.maxTextureSize);Q=$(w,Q);let ht=s.convert(w.format,w.colorSpace),et=s.convert(w.type),nt,st=y(w.internalFormat,ht,et,w.colorSpace,w.isVideoTexture);H(U,w);let pt=w.mipmaps,wt=w.isVideoTexture!==!0,yt=V.__version===void 0||b===!0,dt=R.dataReady,vt=x(w,Q);if(w.isDepthTexture)st=M(w.format===br,w.type),yt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,st,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,st,Q.width,Q.height,0,ht,et,null));else if(w.isDataTexture)if(pt.length>0){wt&&yt&&e.texStorage2D(i.TEXTURE_2D,vt,st,pt[0].width,pt[0].height);for(let ut=0,Tt=pt.length;ut<Tt;ut++)nt=pt[ut],wt?dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,ht,et,nt.data):e.texImage2D(i.TEXTURE_2D,ut,st,nt.width,nt.height,0,ht,et,nt.data);w.generateMipmaps=!1}else wt?(yt&&e.texStorage2D(i.TEXTURE_2D,vt,st,Q.width,Q.height),dt&&(function(ut,Tt,Et,Gt){let gt=ut.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt.width,Tt.height,Et,Gt,Tt.data);else{gt.sort((le,Kt)=>le.start-Kt.start);let zt=0;for(let le=1;le<gt.length;le++){let Kt=gt[zt],Lt=gt[le],xe=Kt.start+Kt.count,it=G(Lt.start,Tt.width,4),Pe=G(Kt.start,Tt.width,4);Lt.start<=xe+1&&it===Pe&&G(Lt.start+Lt.count-1,Tt.width,4)===it?Kt.count=Math.max(Kt.count,Lt.start+Lt.count-Kt.start):(++zt,gt[zt]=Lt)}gt.length=zt+1;let Ot=i.getParameter(i.UNPACK_ROW_LENGTH),Qt=i.getParameter(i.UNPACK_SKIP_PIXELS),me=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,Tt.width);for(let le=0,Kt=gt.length;le<Kt;le++){let Lt=gt[le],xe=Math.floor(Lt.start/4),it=Math.ceil(Lt.count/4),Pe=xe%Tt.width,Tn=Math.floor(xe/Tt.width),Re=it;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Tn),e.texSubImage2D(i.TEXTURE_2D,0,Pe,Tn,Re,1,Et,Gt,Tt.data)}ut.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,me)}})(w,Q,ht,et)):e.texImage2D(i.TEXTURE_2D,0,st,Q.width,Q.height,0,ht,et,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){wt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,st,pt[0].width,pt[0].height,Q.depth);for(let ut=0,Tt=pt.length;ut<Tt;ut++)if(nt=pt[ut],w.format!==ni)if(ht!==null)if(wt){if(dt)if(w.layerUpdates.size>0){let Et=vh(nt.width,nt.height,w.format,w.type);for(let Gt of w.layerUpdates){let gt=nt.data.subarray(Gt*Et/nt.data.BYTES_PER_ELEMENT,(Gt+1)*Et/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Gt,nt.width,nt.height,1,ht,gt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,nt.width,nt.height,Q.depth,ht,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,st,nt.width,nt.height,Q.depth,0,nt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,nt.width,nt.height,Q.depth,ht,et,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,st,nt.width,nt.height,Q.depth,0,ht,et,nt.data)}else{wt&&yt&&e.texStorage2D(i.TEXTURE_2D,vt,st,pt[0].width,pt[0].height);for(let ut=0,Tt=pt.length;ut<Tt;ut++)nt=pt[ut],w.format!==ni?ht!==null?wt?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,ht,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,st,nt.width,nt.height,0,nt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,ht,et,nt.data):e.texImage2D(i.TEXTURE_2D,ut,st,nt.width,nt.height,0,ht,et,nt.data)}else if(w.isDataArrayTexture)if(wt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,st,Q.width,Q.height,Q.depth),dt)if(w.layerUpdates.size>0){let ut=vh(Q.width,Q.height,w.format,w.type);for(let Tt of w.layerUpdates){let Et=Q.data.subarray(Tt*ut/Q.data.BYTES_PER_ELEMENT,(Tt+1)*ut/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Tt,Q.width,Q.height,1,ht,et,Et)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ht,et,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,Q.width,Q.height,Q.depth,0,ht,et,Q.data);else if(w.isData3DTexture)wt?(yt&&e.texStorage3D(i.TEXTURE_3D,vt,st,Q.width,Q.height,Q.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ht,et,Q.data)):e.texImage3D(i.TEXTURE_3D,0,st,Q.width,Q.height,Q.depth,0,ht,et,Q.data);else if(w.isFramebufferTexture){if(yt)if(wt)e.texStorage2D(i.TEXTURE_2D,vt,st,Q.width,Q.height);else{let ut=Q.width,Tt=Q.height;for(let Et=0;Et<vt;Et++)e.texImage2D(i.TEXTURE_2D,Et,st,ut,Tt,0,ht,et,null),ut>>=1,Tt>>=1}}else if(pt.length>0){if(wt&&yt){let ut=rt(pt[0]);e.texStorage2D(i.TEXTURE_2D,vt,st,ut.width,ut.height)}for(let ut=0,Tt=pt.length;ut<Tt;ut++)nt=pt[ut],wt?dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,ht,et,nt):e.texImage2D(i.TEXTURE_2D,ut,st,ht,et,nt);w.generateMipmaps=!1}else if(wt){if(yt){let ut=rt(Q);e.texStorage2D(i.TEXTURE_2D,vt,st,ut.width,ut.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,et,Q)}else e.texImage2D(i.TEXTURE_2D,0,st,ht,et,Q);v(w)&&m(U),V.__version=R.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function X(E,w,z,U,b,R){let V=s.convert(z.format,z.colorSpace),W=s.convert(z.type),j=y(z.internalFormat,V,W,z.colorSpace),tt=n.get(w),Q=n.get(z);if(Q.__renderTarget=w,!tt.__hasExternalTextures){let ht=Math.max(1,w.width>>R),et=Math.max(1,w.height>>R);b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?e.texImage3D(b,R,j,ht,et,w.depth,0,V,W,null):e.texImage2D(b,R,j,ht,et,0,V,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),B(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,b,Q.__webglTexture,0,J(w)):(b===i.TEXTURE_2D||b>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,b,Q.__webglTexture,R),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(E,w,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),w.depthBuffer){let U=w.depthTexture,b=U&&U.isDepthTexture?U.type:null,R=M(w.stencilBuffer,b),V=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;B(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J(w),R,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,J(w),R,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,R,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,E)}else{let U=w.textures;for(let b=0;b<U.length;b++){let R=U[b],V=s.convert(R.format,R.colorSpace),W=s.convert(R.type),j=y(R.internalFormat,V,W,R.colorSpace);B(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J(w),j,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,J(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(E,w,z){let U=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let b=n.get(w.depthTexture);if(b.__renderTarget=w,b.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U){if(b.__webglInit===void 0&&(b.__webglInit=!0,w.depthTexture.addEventListener("dispose",S)),b.__webglTexture===void 0){b.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture),H(i.TEXTURE_CUBE_MAP,w.depthTexture);let tt=s.convert(w.depthTexture.format),Q=s.convert(w.depthTexture.type),ht;w.depthTexture.format===ir?ht=i.DEPTH_COMPONENT24:w.depthTexture.format===br&&(ht=i.DEPTH24_STENCIL8);for(let et=0;et<6;et++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ht,w.width,w.height,0,tt,Q,null)}}else F(w.depthTexture,0);let R=b.__webglTexture,V=J(w),W=U?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,j=w.depthTexture.format===br?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ir)B(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,W,R,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,j,W,R,0);else{if(w.depthTexture.format!==br)throw new Error("Unknown depthTexture format");B(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,W,R,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,j,W,R,0)}}function q(E){let w=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){let U=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),U){let b=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,U.removeEventListener("dispose",b)};U.addEventListener("dispose",b),w.__depthDisposeCallback=b}w.__boundDepthTexture=U}if(E.depthTexture&&!w.__autoAllocateDepthBuffer)if(z)for(let U=0;U<6;U++)at(w.__webglFramebuffer[U],E,U);else{let U=E.texture.mipmaps;U&&U.length>0?at(w.__webglFramebuffer[0],E,0):at(w.__webglFramebuffer,E,0)}else if(z){w.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[U]),w.__webglDepthbuffer[U]===void 0)w.__webglDepthbuffer[U]=i.createRenderbuffer(),lt(w.__webglDepthbuffer[U],E,!1);else{let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=w.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,R)}}else{let U=E.texture.mipmaps;if(U&&U.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),lt(w.__webglDepthbuffer,E,!1);else{let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,R)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}let Z=[],K=[];function J(E){return Math.min(r.maxSamples,E.samples)}function B(E){let w=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $(E,w){let z=E.colorSpace,U=E.format,b=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==mr&&z!==ii&&(Me.getTransfer(z)===Ee?U===ni&&b===Un||Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",z)),w}function rt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=A;return E>=r.maxTextures&&Yt("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),A+=1,E},this.resetTextureUnits=function(){A=0},this.setTexture2D=F,this.setTexture2DArray=function(E,w){let z=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version?T(z,E,w):(E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null),e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+w))},this.setTexture3D=function(E,w){let z=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version?T(z,E,w):e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+w)},this.setTextureCube=function(E,w){let z=n.get(E);E.isCubeDepthTexture!==!0&&E.version>0&&z.__version!==E.version?(function(U,b,R){if(b.image.length!==6)return;let V=Y(U,b),W=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+R);let j=n.get(W);if(W.version!==j.__version||V===!0){e.activeTexture(i.TEXTURE0+R);let tt=Me.getPrimaries(Me.workingColorSpace),Q=b.colorSpace===ii?null:Me.getPrimaries(b.colorSpace),ht=b.colorSpace===ii||tt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let et=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,st=[];for(let gt=0;gt<6;gt++)st[gt]=et||nt?nt?b.image[gt].image:b.image[gt]:d(b.image[gt],!0,r.maxCubemapSize),st[gt]=$(b,st[gt]);let pt=st[0],wt=s.convert(b.format,b.colorSpace),yt=s.convert(b.type),dt=y(b.internalFormat,wt,yt,b.colorSpace),vt=b.isVideoTexture!==!0,ut=j.__version===void 0||V===!0,Tt=W.dataReady,Et,Gt=x(b,pt);if(H(i.TEXTURE_CUBE_MAP,b),et){vt&&ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,dt,pt.width,pt.height);for(let gt=0;gt<6;gt++){Et=st[gt].mipmaps;for(let zt=0;zt<Et.length;zt++){let Ot=Et[zt];b.format!==ni?wt!==null?vt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt,0,0,Ot.width,Ot.height,wt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt,dt,Ot.width,Ot.height,0,Ot.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt,0,0,Ot.width,Ot.height,wt,yt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt,dt,Ot.width,Ot.height,0,wt,yt,Ot.data)}}}else{if(Et=b.mipmaps,vt&&ut){Et.length>0&&Gt++;let gt=rt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,dt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(nt){vt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,st[gt].width,st[gt].height,wt,yt,st[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,st[gt].width,st[gt].height,0,wt,yt,st[gt].data);for(let zt=0;zt<Et.length;zt++){let Ot=Et[zt].image[gt].image;vt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt+1,0,0,Ot.width,Ot.height,wt,yt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt+1,dt,Ot.width,Ot.height,0,wt,yt,Ot.data)}}else{vt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,wt,yt,st[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,wt,yt,st[gt]);for(let zt=0;zt<Et.length;zt++){let Ot=Et[zt];vt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt+1,0,0,wt,yt,Ot.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt+1,dt,wt,yt,Ot.image[gt])}}}v(b)&&m(i.TEXTURE_CUBE_MAP),j.__version=W.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version})(z,E,w):e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+w)},this.rebindTextures=function(E,w,z){let U=n.get(E);w!==void 0&&X(U.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&q(E)},this.setupRenderTarget=function(E){let w=E.texture,z=n.get(E),U=n.get(w);E.addEventListener("dispose",I);let b=E.textures,R=E.isWebGLCubeRenderTarget===!0,V=b.length>1;if(V||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=w.version,a.memory.textures++),R){z.__webglFramebuffer=[];for(let W=0;W<6;W++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[W]=[];for(let j=0;j<w.mipmaps.length;j++)z.__webglFramebuffer[W][j]=i.createFramebuffer()}else z.__webglFramebuffer[W]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let W=0;W<w.mipmaps.length;W++)z.__webglFramebuffer[W]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(V)for(let W=0,j=b.length;W<j;W++){let tt=n.get(b[W]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&B(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let W=0;W<b.length;W++){let j=b[W];z.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[W]);let tt=s.convert(j.format,j.colorSpace),Q=s.convert(j.type),ht=y(j.internalFormat,tt,Q,j.colorSpace,E.isXRRenderTarget===!0),et=J(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,ht,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,z.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(R){e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),H(i.TEXTURE_CUBE_MAP,w);for(let W=0;W<6;W++)if(w.mipmaps&&w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)X(z.__webglFramebuffer[W][j],E,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,j);else X(z.__webglFramebuffer[W],E,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);v(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(V){for(let W=0,j=b.length;W<j;W++){let tt=b[W],Q=n.get(tt),ht=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ht=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,Q.__webglTexture),H(ht,tt),X(z.__webglFramebuffer,E,tt,i.COLOR_ATTACHMENT0+W,ht,0),v(tt)&&m(ht)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(W=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,U.__webglTexture),H(W,w),w.mipmaps&&w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)X(z.__webglFramebuffer[j],E,w,i.COLOR_ATTACHMENT0,W,j);else X(z.__webglFramebuffer,E,w,i.COLOR_ATTACHMENT0,W,0);v(w)&&m(W),e.unbindTexture()}E.depthBuffer&&q(E)},this.updateRenderTargetMipmap=function(E){let w=E.textures;for(let z=0,U=w.length;z<U;z++){let b=w[z];if(v(b)){let R=g(E),V=n.get(b).__webglTexture;e.bindTexture(R,V),m(R),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(B(E)===!1){let w=E.textures,z=E.width,U=E.height,b=i.COLOR_BUFFER_BIT,R=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=n.get(E),W=w.length>1;if(W)for(let tt=0;tt<w.length;tt++)e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer);let j=E.texture.mipmaps;j&&j.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let tt=0;tt<w.length;tt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(b|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(b|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,V.__webglColorRenderbuffer[tt]);let Q=n.get(w[tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,z,U,0,0,z,U,b,i.NEAREST),l===!0&&(Z.length=0,K.length=0,Z.push(i.COLOR_ATTACHMENT0+tt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Z.push(R),K.push(R),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let tt=0;tt<w.length;tt++){e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,V.__webglColorRenderbuffer[tt]);let Q=n.get(w[tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let w=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=X,this.useMultisampledRTT=B,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Yf(i,t){return{convert:function(e,n=ii){let r,s=Me.getTransfer(n);if(e===Un)return i.UNSIGNED_BYTE;if(e===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(e===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(e===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(e===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(e===Cc)return i.BYTE;if(e===Pc)return i.SHORT;if(e===_s)return i.UNSIGNED_SHORT;if(e===jo)return i.INT;if(e===Ni)return i.UNSIGNED_INT;if(e===Wn)return i.FLOAT;if(e===gi)return i.HALF_FLOAT;if(e===Qu)return i.ALPHA;if(e===td)return i.RGB;if(e===ni)return i.RGBA;if(e===ir)return i.DEPTH_COMPONENT;if(e===br)return i.DEPTH_STENCIL;if(e===Zo)return i.RED;if(e===Jo)return i.RED_INTEGER;if(e===ys)return i.RG;if(e===Dc)return i.RG_INTEGER;if(e===Nc)return i.RGBA_INTEGER;if(e===Ko||e===$o||e===Qo||e===tl)if(s===Ee){if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(e===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=t.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(e===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===Uc||e===Fc||e===Oc||e===Bc){if(r=t.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(e===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===zc||e===kc||e===Gc||e===Hc||e===Vc||e===Wc||e===Xc){if(r=t.get("WEBGL_compressed_texture_etc"),r===null)return null;if(e===zc||e===kc)return s===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(e===Gc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(e===Hc)return r.COMPRESSED_R11_EAC;if(e===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(e===Wc)return r.COMPRESSED_RG11_EAC;if(e===Xc)return r.COMPRESSED_SIGNED_RG11_EAC}if(e===jc||e===qc||e===Yc||e===Zc||e===Jc||e===Kc||e===$c||e===Qc||e===th||e===eh||e===nh||e===ih||e===rh||e===sh){if(r=t.get("WEBGL_compressed_texture_astc"),r===null)return null;if(e===jc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===qc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Yc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Zc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Jc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Kc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===$c)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Qc)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===th)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===eh)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===nh)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===ih)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===rh)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===sh)return s===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===ah||e===oh||e===lh){if(r=t.get("EXT_texture_compression_bptc"),r===null)return null;if(e===ah)return s===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===ch||e===hh||e===uh||e===dh){if(r=t.get("EXT_texture_compression_rgtc"),r===null)return null;if(e===ch)return r.COMPRESSED_RED_RGTC1_EXT;if(e===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===vs?i.UNSIGNED_INT_24_8:i[e]!==void 0?i[e]:null}}}var Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new na(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends di{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,_=null,d=typeof XRWebGLBinding<"u",v=new Lh,m={},g=e.getContextAttributes(),y=null,M=null,x=[],S=[],I=new Mt,L=null,A=new on;A.viewport=new De;let F=new on;F.viewport=new De;let P=[A,F],C=new ko,O=null,H=null;function Y(K){let J=S.indexOf(K.inputSource);if(J===-1)return;let B=x[J];B!==void 0&&(B.update(K.inputSource,K.frame,c||a),B.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",T);for(let K=0;K<x.length;K++){let J=S[K];J!==null&&(S[K]=null,x[K].disconnect(J))}O=null,H=null,v.reset();for(let K in m)delete m[K];t.setRenderTarget(y),f=null,p=null,u=null,r=null,M=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}function T(K){for(let J=0;J<K.removed.length;J++){let B=K.removed[J],$=S.indexOf(B);$>=0&&(S[$]=null,x[$].disconnect(B))}for(let J=0;J<K.added.length;J++){let B=K.added[J],$=S.indexOf(B);if($===-1){for(let E=0;E<x.length;E++){if(E>=S.length){S.push(B),$=E;break}if(S[E]===null){S[E]=B,$=E;break}}if($===-1)break}let rt=x[$];rt&&rt.connect(B)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=x[K];return J===void 0&&(J=new rs,x[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=x[K];return J===void 0&&(J=new rs,x[K]=J),J.getGripSpace()},this.getHand=function(K){let J=x[K];return J===void 0&&(J=new rs,x[K]=J),J.getHandSpace()},this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&d&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",G),r.addEventListener("inputsourceschange",T),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(I),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,B=null,$=null;g.depth&&($=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=g.stencil?br:ir,B=g.stencil?vs:Ni);let rt={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(rt),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Pn(p.textureWidth,p.textureHeight,{format:ni,type:Un,depthTexture:new Zi(p.textureWidth,p.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let J={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,J),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Pn(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Z.setContext(r),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let X=new N,lt=new N;function at(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let J=K.near,B=K.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(B=v.depthFar)),C.near=F.near=A.near=J,C.far=F.far=A.far=B,O===C.near&&H===C.far||(r.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,H=C.far),C.layers.mask=6|K.layers.mask,A.layers.mask=-5&C.layers.mask,F.layers.mask=-3&C.layers.mask;let $=K.parent,rt=C.cameras;at(C,$);for(let E=0;E<rt.length;E++)at(rt[E],$);rt.length===2?(function(E,w,z){X.setFromMatrixPosition(w.matrixWorld),lt.setFromMatrixPosition(z.matrixWorld);let U=X.distanceTo(lt),b=w.projectionMatrix.elements,R=z.projectionMatrix.elements,V=b[14]/(b[10]-1),W=b[14]/(b[10]+1),j=(b[9]+1)/b[5],tt=(b[9]-1)/b[5],Q=(b[8]-1)/b[0],ht=(R[8]+1)/R[0],et=V*Q,nt=V*ht,st=U/(-Q+ht),pt=st*-Q;if(w.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(pt),E.translateZ(st),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),b[10]===-1)E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let wt=V+st,yt=W+st,dt=et-pt,vt=nt+(U-pt),ut=j*W/yt*wt,Tt=tt*W/yt*wt;E.projectionMatrix.makePerspective(dt,vt,ut,Tt,wt,yt),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(C,A,F):C.projectionMatrix.copy(A.projectionMatrix),(function(E,w,z){z===null?E.matrix.copy(w.matrixWorld):(E.matrix.copy(z.matrixWorld),E.matrix.invert(),E.matrix.multiply(w.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*es*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(K,C,$)},this.getCamera=function(){return C},this.getFoveation=function(){if(p!==null||f!==null)return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(C)},this.getCameraTexture=function(K){return m[K]};let q=null,Z=new Gd;Z.setAnimationLoop(function(K,J){if(h=J.getViewerPose(c||a),_=J,h!==null){let B=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let $=!1;B.length!==C.cameras.length&&(C.cameras.length=0,$=!0);for(let E=0;E<B.length;E++){let w=B[E],z=null;if(f!==null)z=f.getViewport(w);else{let b=u.getViewSubImage(p,w);z=b.viewport,E===0&&(t.setRenderTargetTextures(M,b.colorTexture,b.depthStencilTexture),t.setRenderTarget(M))}let U=P[E];U===void 0&&(U=new on,U.layers.enable(E),U.viewport=new De,P[E]=U),U.matrix.fromArray(w.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(w.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(z.x,z.y,z.width,z.height),E===0&&(C.matrix.copy(U.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),$===!0&&C.cameras.push(U)}let rt=r.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&d){u=n.getBinding();let E=u.getDepthInformation(B[0]);E&&E.isValid&&E.texture&&v.init(E,r.renderState)}if(rt&&rt.includes("camera-access")&&d){t.state.unbindTexture(),u=n.getBinding();for(let E=0;E<B.length;E++){let w=B[E].camera;if(w){let z=m[w];z||(z=new na,m[w]=z);let U=u.getCameraImage(w);z.sourceTexture=U}}}}for(let B=0;B<x.length;B++){let $=S[B],rt=x[B];$!==null&&rt!==void 0&&rt.update($,J,c||a)}q&&q(K,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),_=null}),this.setAnimationLoop=function(K){q=K},this.dispose=function(){}}},Ar=new Mn,Zf=new ie;function Jf(i,t){function e(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,e(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,e(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,e(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===fn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,e(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===fn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,e(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,e(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,Ar.copy(l),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),r.envMapRotation.value.setFromMatrix4(Zf.makeRotationFromEuler(Ar)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,gh(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial?n(r,s):s.isMeshLambertMaterial?(n(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===fn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*p,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Kf(i,t,e,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,p,f,_){let d=u.value,v=p+"_"+f;if(_[v]===void 0)return _[v]=typeof d=="number"||typeof d=="boolean"?d:d.clone(),!0;{let m=_[v];if(typeof d=="number"||typeof d=="boolean"){if(m!==d)return _[v]=d,!0}else if(m.equals(d)===!1)return m.copy(d),!0}return!1}function c(u){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=48,p.storage=48):u.isMatrix4?(p.boundary=64,p.storage=64):u.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Yt("WebGLRenderer: Unsupported uniform value type.",u),p}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=a.indexOf(p.__bindingPointIndex);a.splice(f,1),i.deleteBuffer(r[p.id]),delete r[p.id],delete s[p.id]}return{bind:function(u,p){let f=p.program;n.uniformBlockBinding(u,f)},update:function(u,p){let f=r[u.id];f===void 0&&((function(v){let m=v.uniforms,g=0,y=16;for(let x=0,S=m.length;x<S;x++){let I=Array.isArray(m[x])?m[x]:[m[x]];for(let L=0,A=I.length;L<A;L++){let F=I[L],P=Array.isArray(F.value)?F.value:[F.value];for(let C=0,O=P.length;C<O;C++){let H=c(P[C]),Y=g%y,G=Y%H.boundary,T=Y+G;g+=G,T!==0&&y-T<H.storage&&(g+=y-T),F.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=g,g+=H.storage}}}let M=g%y;M>0&&(g+=y-M),v.__size=g,v.__cache={}})(u),f=(function(v){let m=(function(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=m;let g=i.createBuffer(),y=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,m,g),g})(u),r[u.id]=f,u.addEventListener("dispose",h));let _=p.program;n.updateUBOMapping(u,_);let d=t.render.frame;s[u.id]!==d&&((function(v){let m=r[v.id],g=v.uniforms,y=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let M=0,x=g.length;M<x;M++){let S=Array.isArray(g[M])?g[M]:[g[M]];for(let I=0,L=S.length;I<L;I++){let A=S[I];if(l(A,M,I,y)===!0){let F=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],C=0;for(let O=0;O<P.length;O++){let H=P[O],Y=c(H);typeof H=="number"||typeof H=="boolean"?(A.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,F+C,A.__data)):H.isMatrix3?(A.__data[0]=H.elements[0],A.__data[1]=H.elements[1],A.__data[2]=H.elements[2],A.__data[3]=0,A.__data[4]=H.elements[3],A.__data[5]=H.elements[4],A.__data[6]=H.elements[5],A.__data[7]=0,A.__data[8]=H.elements[6],A.__data[9]=H.elements[7],A.__data[10]=H.elements[8],A.__data[11]=0):(H.toArray(A.__data,C),C+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=d)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var $f=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null,ol=class{constructor(t={}){let{canvas:e=cd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=Un}=t,_;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let d=f,v=new Set([Nc,Dc,Jo]),m=new Set([Un,Ni,_s,vs,qo,Yo]),g=new Uint32Array(4),y=new Int32Array(4),M=null,x=null,S=[],I=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,F=!1;this._outputColorSpace=ze;let P=0,C=0,O=null,H=-1,Y=null,G=new De,T=new De,X=null,lt=new Zt(0),at=0,q=e.width,Z=e.height,K=1,J=null,B=null,$=new De(0,0,q,Z),rt=new De(0,0,q,Z),E=!1,w=new Yi,z=!1,U=!1,b=new ie,R=new N,V=new De,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function tt(){return O===null?K:1}let Q,ht,et,nt,st,pt,wt,yt,dt,vt,ut,Tt,Et,Gt,gt,zt,Ot,Qt,me,le,Kt,Lt,xe,it=n;function Pe(k,ft){return e.getContext(k,ft)}try{let k={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",Oi,!1),e.addEventListener("webglcontextrestored",On,!1),e.addEventListener("webglcontextcreationerror",En,!1),it===null){let ft="webgl2";if(it=Pe(ft,k),it===null)throw Pe(ft)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw qt("WebGLRenderer: "+k.message),k}function Tn(){Q=new T0(it),Q.init(),Kt=new Yf(it,Q),ht=new x0(it,Q,t,Kt),et=new jf(it,Q),ht.reversedDepthBuffer&&p&&et.buffers.depth.setReversed(!0),nt=new A0(it),st=new Uf,pt=new qf(it,Q,et,st,ht,Kt,nt),wt=new S0(A),yt=new m0(it),Lt=new v0(it,yt),dt=new E0(it,yt,nt,Lt),vt=new C0(it,dt,yt,Lt,nt),Qt=new R0(it,ht,pt),gt=new M0(st),ut=new Nf(A,wt,Q,ht,Lt,gt),Tt=new Jf(A,st),Et=new Of,Gt=new Hf(Q),Ot=new _0(A,wt,et,vt,_,l),zt=new Xf(A,vt,ht),xe=new Kf(it,nt,ht,et),me=new y0(it,Q,nt),le=new w0(it,Q,nt),nt.programs=ut.programs,A.capabilities=ht,A.extensions=Q,A.properties=st,A.renderLists=Et,A.shadowMap=zt,A.state=et,A.info=nt}Tn(),d!==Un&&(L=new I0(d,e.width,e.height,r,s));let Re=new Dh(A,it);function Oi(k){k.preventDefault(),fh("WebGLRenderer: Context Lost."),F=!0}function On(){fh("WebGLRenderer: Context Restored."),F=!1;let k=nt.autoReset,ft=zt.enabled,D=zt.autoUpdate,ot=zt.needsUpdate,ct=zt.type;Tn(),nt.autoReset=k,zt.enabled=ft,zt.autoUpdate=D,zt.needsUpdate=ot,zt.type=ct}function En(k){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function Mi(k){let ft=k.target;ft.removeEventListener("dispose",Mi),(function(D){(function(ot){let ct=st.get(ot).programs;ct!==void 0&&(ct.forEach(function(xt){ut.releaseProgram(xt)}),ot.isShaderMaterial&&ut.releaseShaderCache(ot))})(D),st.remove(D)})(ft)}function or(k,ft,D){k.transparent===!0&&k.side===se&&k.forceSinglePass===!1?(k.side=fn,k.needsUpdate=!0,Nr(k,ft,D),k.side=fs,k.needsUpdate=!0,Nr(k,ft,D),k.side=se):Nr(k,ft,D)}this.xr=Re,this.getContext=function(){return it},this.getContextAttributes=function(){return it.getContextAttributes()},this.forceContextLoss=function(){let k=Q.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=Q.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(k){k!==void 0&&(K=k,this.setSize(q,Z,!1))},this.getSize=function(k){return k.set(q,Z)},this.setSize=function(k,ft,D=!0){Re.isPresenting?Yt("WebGLRenderer: Can't change size while VR device is presenting."):(q=k,Z=ft,e.width=Math.floor(k*K),e.height=Math.floor(ft*K),D===!0&&(e.style.width=k+"px",e.style.height=ft+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,k,ft))},this.getDrawingBufferSize=function(k){return k.set(q*K,Z*K).floor()},this.setDrawingBufferSize=function(k,ft,D){q=k,Z=ft,K=D,e.width=Math.floor(k*D),e.height=Math.floor(ft*D),this.setViewport(0,0,k,ft)},this.setEffects=function(k){if(d!==Un){if(k){for(let ft=0;ft<k.length;ft++)if(k[ft].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(k||[])}else console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(k){return k.copy(G)},this.getViewport=function(k){return k.copy($)},this.setViewport=function(k,ft,D,ot){k.isVector4?$.set(k.x,k.y,k.z,k.w):$.set(k,ft,D,ot),et.viewport(G.copy($).multiplyScalar(K).round())},this.getScissor=function(k){return k.copy(rt)},this.setScissor=function(k,ft,D,ot){k.isVector4?rt.set(k.x,k.y,k.z,k.w):rt.set(k,ft,D,ot),et.scissor(T.copy(rt).multiplyScalar(K).round())},this.getScissorTest=function(){return E},this.setScissorTest=function(k){et.setScissorTest(E=k)},this.setOpaqueSort=function(k){J=k},this.setTransparentSort=function(k){B=k},this.getClearColor=function(k){return k.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(k=!0,ft=!0,D=!0){let ot=0;if(k){let ct=!1;if(O!==null){let xt=O.texture.format;ct=v.has(xt)}if(ct){let xt=O.texture.type,At=m.has(xt),mt=Ot.getClearColor(),Ct=Ot.getClearAlpha(),kt=mt.r,Vt=mt.g,Ht=mt.b;At?(g[0]=kt,g[1]=Vt,g[2]=Ht,g[3]=Ct,it.clearBufferuiv(it.COLOR,0,g)):(y[0]=kt,y[1]=Vt,y[2]=Ht,y[3]=Ct,it.clearBufferiv(it.COLOR,0,y))}else ot|=it.COLOR_BUFFER_BIT}ft&&(ot|=it.DEPTH_BUFFER_BIT),D&&(ot|=it.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&it.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Oi,!1),e.removeEventListener("webglcontextrestored",On,!1),e.removeEventListener("webglcontextcreationerror",En,!1),Ot.dispose(),Et.dispose(),Gt.dispose(),st.dispose(),wt.dispose(),vt.dispose(),Lt.dispose(),xe.dispose(),ut.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Lr),Re.removeEventListener("sessionend",qn),Ke.stop()},this.renderBufferDirect=function(k,ft,D,ot,ct,xt){ft===null&&(ft=W);let At=ct.isMesh&&ct.matrixWorld.determinant()<0,mt=(function(_e,Oe,an,$t,ne){Oe.isScene!==!0&&(Oe=W),pt.resetTextureUnits();let Yn=Oe.fog,xl=$t.isMeshStandardMaterial||$t.isMeshLambertMaterial||$t.isMeshPhongMaterial?Oe.environment:null,Ca=O===null?A.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:mr,Ns=$t.isMeshStandardMaterial||$t.isMeshLambertMaterial&&!$t.envMap||$t.isMeshPhongMaterial&&!$t.envMap,si=wt.get($t.envMap||xl,Ns),Fr=$t.vertexColors===!0&&!!an.attributes.color&&an.attributes.color.itemSize===4,bi=!!an.attributes.tangent&&(!!$t.normalMap||$t.anisotropy>0),Ml=!!an.morphAttributes.position,Or=!!an.morphAttributes.normal,Pp=!!an.morphAttributes.color,qh=ei;$t.toneMapped&&(O!==null&&O.isXRRenderTarget!==!0||(qh=A.toneMapping));let Yh=an.morphAttributes.position||an.morphAttributes.normal||an.morphAttributes.color,Ip=Yh!==void 0?Yh.length:0,ge=st.get($t),lr=x.state.lights;if(z===!0&&(U===!0||_e!==Y)){let zn=_e===Y&&$t.id===H;gt.setState($t,_e,zn)}let Zn=!1;$t.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==lr.state.version||ge.outputColorSpace!==Ca||ne.isBatchedMesh&&ge.batching===!1?Zn=!0:ne.isBatchedMesh||ge.batching!==!0?ne.isBatchedMesh&&ge.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&ge.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&ge.instancing===!1?Zn=!0:ne.isInstancedMesh||ge.instancing!==!0?ne.isSkinnedMesh&&ge.skinning===!1?Zn=!0:ne.isSkinnedMesh||ge.skinning!==!0?ne.isInstancedMesh&&ge.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&ge.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&ge.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&ge.instancingMorph===!1&&ne.morphTexture!==null||ge.envMap!==si||$t.fog===!0&&ge.fog!==Yn?Zn=!0:ge.numClippingPlanes===void 0||ge.numClippingPlanes===gt.numPlanes&&ge.numIntersection===gt.numIntersection?(ge.vertexAlphas!==Fr||ge.vertexTangents!==bi||ge.morphTargets!==Ml||ge.morphNormals!==Or||ge.morphColors!==Pp||ge.toneMapping!==qh||ge.morphTargetsCount!==Ip)&&(Zn=!0):Zn=!0:Zn=!0:Zn=!0:Zn=!0:(Zn=!0,ge.__version=$t.version);let cr=ge.currentProgram;Zn===!0&&(cr=Nr($t,Oe,ne));let Zh=!1,Us=!1,bl=!1,Be=cr.getUniforms(),Bi=ge.uniforms;if(et.useProgram(cr.program)&&(Zh=!0,Us=!0,bl=!0),$t.id!==H&&(H=$t.id,Us=!0),Zh||Y!==_e){et.buffers.depth.getReversed()&&_e.reversedDepth!==!0&&(_e._reversedDepth=!0,_e.updateProjectionMatrix()),Be.setValue(it,"projectionMatrix",_e.projectionMatrix),Be.setValue(it,"viewMatrix",_e.matrixWorldInverse);let zn=Be.map.cameraPosition;zn!==void 0&&zn.setValue(it,R.setFromMatrixPosition(_e.matrixWorld)),ht.logarithmicDepthBuffer&&Be.setValue(it,"logDepthBufFC",2/(Math.log(_e.far+1)/Math.LN2)),($t.isMeshPhongMaterial||$t.isMeshToonMaterial||$t.isMeshLambertMaterial||$t.isMeshBasicMaterial||$t.isMeshStandardMaterial||$t.isShaderMaterial)&&Be.setValue(it,"isOrthographic",_e.isOrthographicCamera===!0),Y!==_e&&(Y=_e,Us=!0,bl=!0)}if(ge.needsLights&&(lr.state.directionalShadowMap.length>0&&Be.setValue(it,"directionalShadowMap",lr.state.directionalShadowMap,pt),lr.state.spotShadowMap.length>0&&Be.setValue(it,"spotShadowMap",lr.state.spotShadowMap,pt),lr.state.pointShadowMap.length>0&&Be.setValue(it,"pointShadowMap",lr.state.pointShadowMap,pt)),ne.isSkinnedMesh){Be.setOptional(it,ne,"bindMatrix"),Be.setOptional(it,ne,"bindMatrixInverse");let zn=ne.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Be.setValue(it,"boneTexture",zn.boneTexture,pt))}ne.isBatchedMesh&&(Be.setOptional(it,ne,"batchingTexture"),Be.setValue(it,"batchingTexture",ne._matricesTexture,pt),Be.setOptional(it,ne,"batchingIdTexture"),Be.setValue(it,"batchingIdTexture",ne._indirectTexture,pt),Be.setOptional(it,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Be.setValue(it,"batchingColorTexture",ne._colorsTexture,pt));let Sl=an.morphAttributes;Sl.position===void 0&&Sl.normal===void 0&&Sl.color===void 0||Qt.update(ne,an,cr),(Us||ge.receiveShadow!==ne.receiveShadow)&&(ge.receiveShadow=ne.receiveShadow,Be.setValue(it,"receiveShadow",ne.receiveShadow)),($t.isMeshStandardMaterial||$t.isMeshLambertMaterial||$t.isMeshPhongMaterial)&&$t.envMap===null&&Oe.environment!==null&&(Bi.envMapIntensity.value=Oe.environmentIntensity),Bi.dfgLUT!==void 0&&(Bi.dfgLUT.value=(_i===null&&(_i=new Qs($f,16,16,ys,gi),_i.name="DFG_LUT",_i.minFilter=rn,_i.magFilter=rn,_i.wrapS=ui,_i.wrapT=ui,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i)),Us&&(Be.setValue(it,"toneMappingExposure",A.toneMappingExposure),ge.needsLights&&(Jn=bl,(ai=Bi).ambientLightColor.needsUpdate=Jn,ai.lightProbe.needsUpdate=Jn,ai.directionalLights.needsUpdate=Jn,ai.directionalLightShadows.needsUpdate=Jn,ai.pointLights.needsUpdate=Jn,ai.pointLightShadows.needsUpdate=Jn,ai.spotLights.needsUpdate=Jn,ai.spotLightShadows.needsUpdate=Jn,ai.rectAreaLights.needsUpdate=Jn,ai.hemisphereLights.needsUpdate=Jn),Yn&&$t.fog===!0&&Tt.refreshFogUniforms(Bi,Yn),Tt.refreshMaterialUniforms(Bi,$t,K,Z,x.state.transmissionRenderTarget[_e.id]),Ms.upload(it,Ds(ge),Bi,pt));var ai,Jn;if($t.isShaderMaterial&&$t.uniformsNeedUpdate===!0&&(Ms.upload(it,Ds(ge),Bi,pt),$t.uniformsNeedUpdate=!1),$t.isSpriteMaterial&&Be.setValue(it,"center",ne.center),Be.setValue(it,"modelViewMatrix",ne.modelViewMatrix),Be.setValue(it,"normalMatrix",ne.normalMatrix),Be.setValue(it,"modelMatrix",ne.matrixWorld),$t.isShaderMaterial||$t.isRawShaderMaterial){let zn=$t.uniformsGroups;for(let Tl=0,Lp=zn.length;Tl<Lp;Tl++){let Jh=zn[Tl];xe.update(Jh,cr),xe.bind(Jh,cr)}}return cr})(k,ft,D,ot,ct);et.setMaterial(ot,At);let Ct=D.index,kt=1;if(ot.wireframe===!0){if(Ct=dt.getWireframeAttribute(D),Ct===void 0)return;kt=2}let Vt=D.drawRange,Ht=D.attributes.position,Nt=Vt.start*kt,te=(Vt.start+Vt.count)*kt;xt!==null&&(Nt=Math.max(Nt,xt.start*kt),te=Math.min(te,(xt.start+xt.count)*kt)),Ct!==null?(Nt=Math.max(Nt,0),te=Math.min(te,Ct.count)):Ht!=null&&(Nt=Math.max(Nt,0),te=Math.min(te,Ht.count));let Te=te-Nt;if(Te<0||Te===1/0)return;let Xe;Lt.setup(ct,ot,mt,D,Ct);let Fe=me;if(Ct!==null&&(Xe=yt.get(Ct),Fe=le,Fe.setIndex(Xe)),ct.isMesh)ot.wireframe===!0?(et.setLineWidth(ot.wireframeLinewidth*tt()),Fe.setMode(it.LINES)):Fe.setMode(it.TRIANGLES);else if(ct.isLine){let _e=ot.linewidth;_e===void 0&&(_e=1),et.setLineWidth(_e*tt()),ct.isLineSegments?Fe.setMode(it.LINES):ct.isLineLoop?Fe.setMode(it.LINE_LOOP):Fe.setMode(it.LINE_STRIP)}else ct.isPoints?Fe.setMode(it.POINTS):ct.isSprite&&Fe.setMode(it.TRIANGLES);if(ct.isBatchedMesh)if(ct._multiDrawInstances!==null)Zs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Fe.renderMultiDrawInstances(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount,ct._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Fe.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let _e=ct._multiDrawStarts,Oe=ct._multiDrawCounts,an=ct._multiDrawCount,$t=Ct?yt.get(Ct).bytesPerElement:1,ne=st.get(ot).currentProgram.getUniforms();for(let Yn=0;Yn<an;Yn++)ne.setValue(it,"_gl_DrawID",Yn),Fe.render(_e[Yn]/$t,Oe[Yn])}else if(ct.isInstancedMesh)Fe.renderInstances(Nt,Te,ct.count);else if(D.isInstancedBufferGeometry){let _e=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,Oe=Math.min(D.instanceCount,_e);Fe.renderInstances(Nt,Te,Oe)}else Fe.render(Nt,Te)},this.compile=function(k,ft,D=null){D===null&&(D=k),x=Gt.get(D),x.init(ft),I.push(x),D.traverseVisible(function(ct){ct.isLight&&ct.layers.test(ft.layers)&&(x.pushLight(ct),ct.castShadow&&x.pushShadow(ct))}),k!==D&&k.traverseVisible(function(ct){ct.isLight&&ct.layers.test(ft.layers)&&(x.pushLight(ct),ct.castShadow&&x.pushShadow(ct))}),x.setupLights();let ot=new Set;return k.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let xt=ct.material;if(xt)if(Array.isArray(xt))for(let At=0;At<xt.length;At++){let mt=xt[At];or(mt,D,ct),ot.add(mt)}else or(xt,D,ct),ot.add(xt)}),x=I.pop(),ot},this.compileAsync=function(k,ft,D=null){let ot=this.compile(k,ft,D);return new Promise(ct=>{function xt(){ot.forEach(function(At){st.get(At).currentProgram.isReady()&&ot.delete(At)}),ot.size!==0?setTimeout(xt,10):ct(k)}Q.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let wn=null;function Lr(){Ke.stop()}function qn(){Ke.start()}let Ke=new Gd;function Bn(k,ft,D,ot){if(k.visible===!1)return;if(k.layers.test(ft.layers)){if(k.isGroup)D=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(ft);else if(k.isLight)x.pushLight(k),k.castShadow&&x.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||w.intersectsSprite(k)){ot&&V.setFromMatrixPosition(k.matrixWorld).applyMatrix4(b);let xt=vt.update(k),At=k.material;At.visible&&M.push(k,xt,At,D,V.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||w.intersectsObject(k))){let xt=vt.update(k),At=k.material;if(ot&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),V.copy(k.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),V.copy(xt.boundingSphere.center)),V.applyMatrix4(k.matrixWorld).applyMatrix4(b)),Array.isArray(At)){let mt=xt.groups;for(let Ct=0,kt=mt.length;Ct<kt;Ct++){let Vt=mt[Ct],Ht=At[Vt.materialIndex];Ht&&Ht.visible&&M.push(k,xt,Ht,D,V.z,Vt)}}else At.visible&&M.push(k,xt,At,D,V.z,null)}}let ct=k.children;for(let xt=0,At=ct.length;xt<At;xt++)Bn(ct[xt],ft,D,ot)}function Ra(k,ft,D,ot){let{opaque:ct,transmissive:xt,transparent:At}=k;x.setupLightsView(D),z===!0&&gt.setGlobalState(A.clippingPlanes,D),ot&&et.viewport(G.copy(ot)),ct.length>0&&Dr(ct,ft,D),xt.length>0&&Dr(xt,ft,D),At.length>0&&Dr(At,ft,D),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Is(k,ft,D,ot){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[ot.id]===void 0){let Ht=Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[ot.id]=new Pn(1,1,{generateMipmaps:!0,type:Ht?gi:Un,minFilter:Mr,samples:Math.max(4,ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let ct=x.state.transmissionRenderTarget[ot.id],xt=ot.viewport||G;ct.setSize(xt.z*A.transmissionResolutionScale,xt.w*A.transmissionResolutionScale);let At=A.getRenderTarget(),mt=A.getActiveCubeFace(),Ct=A.getActiveMipmapLevel();A.setRenderTarget(ct),A.getClearColor(lt),at=A.getClearAlpha(),at<1&&A.setClearColor(16777215,.5),A.clear(),j&&Ot.render(D);let kt=A.toneMapping;A.toneMapping=ei;let Vt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),x.setupLightsView(ot),z===!0&&gt.setGlobalState(A.clippingPlanes,ot),Dr(k,D,ot),pt.updateMultisampleRenderTarget(ct),pt.updateRenderTargetMipmap(ct),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Nt=0,te=ft.length;Nt<te;Nt++){let Te=ft[Nt],{object:Xe,geometry:Fe,material:_e,group:Oe}=Te;if(_e.side===se&&Xe.layers.test(ot.layers)){let an=_e.side;_e.side=fn,_e.needsUpdate=!0,Ls(Xe,D,ot,Fe,_e,Oe),_e.side=an,_e.needsUpdate=!0,Ht=!0}}Ht===!0&&(pt.updateMultisampleRenderTarget(ct),pt.updateRenderTargetMipmap(ct))}A.setRenderTarget(At,mt,Ct),A.setClearColor(lt,at),Vt!==void 0&&(ot.viewport=Vt),A.toneMapping=kt}function Dr(k,ft,D){let ot=ft.isScene===!0?ft.overrideMaterial:null;for(let ct=0,xt=k.length;ct<xt;ct++){let At=k[ct],{object:mt,geometry:Ct,group:kt}=At,Vt=At.material;Vt.allowOverride===!0&&ot!==null&&(Vt=ot),mt.layers.test(D.layers)&&Ls(mt,ft,D,Ct,Vt,kt)}}function Ls(k,ft,D,ot,ct,xt){k.onBeforeRender(A,ft,D,ot,ct,xt),k.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),ct.onBeforeRender(A,ft,D,ot,k,xt),ct.transparent===!0&&ct.side===se&&ct.forceSinglePass===!1?(ct.side=fn,ct.needsUpdate=!0,A.renderBufferDirect(D,ft,ot,ct,k,xt),ct.side=fs,ct.needsUpdate=!0,A.renderBufferDirect(D,ft,ot,ct,k,xt),ct.side=se):A.renderBufferDirect(D,ft,ot,ct,k,xt),k.onAfterRender(A,ft,D,ot,ct,xt)}function Nr(k,ft,D){ft.isScene!==!0&&(ft=W);let ot=st.get(k),ct=x.state.lights,xt=x.state.shadowsArray,At=ct.state.version,mt=ut.getParameters(k,ct.state,xt,ft,D),Ct=ut.getProgramCacheKey(mt),kt=ot.programs;ot.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?ft.environment:null,ot.fog=ft.fog;let Vt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;ot.envMap=wt.get(k.envMap||ot.environment,Vt),ot.envMapRotation=ot.environment!==null&&k.envMap===null?ft.environmentRotation:k.envMapRotation,kt===void 0&&(k.addEventListener("dispose",Mi),kt=new Map,ot.programs=kt);let Ht=kt.get(Ct);if(Ht!==void 0){if(ot.currentProgram===Ht&&ot.lightsStateVersion===At)return Ur(k,mt),Ht}else mt.uniforms=ut.getUniforms(k),k.onBeforeCompile(mt,A),Ht=ut.acquireProgram(mt,Ct),kt.set(Ct,Ht),ot.uniforms=mt.uniforms;let Nt=ot.uniforms;return(k.isShaderMaterial||k.isRawShaderMaterial)&&k.clipping!==!0||(Nt.clippingPlanes=gt.uniform),Ur(k,mt),ot.needsLights=(function(te){return te.isMeshLambertMaterial||te.isMeshToonMaterial||te.isMeshPhongMaterial||te.isMeshStandardMaterial||te.isShadowMaterial||te.isShaderMaterial&&te.lights===!0})(k),ot.lightsStateVersion=At,ot.needsLights&&(Nt.ambientLightColor.value=ct.state.ambient,Nt.lightProbe.value=ct.state.probe,Nt.directionalLights.value=ct.state.directional,Nt.directionalLightShadows.value=ct.state.directionalShadow,Nt.spotLights.value=ct.state.spot,Nt.spotLightShadows.value=ct.state.spotShadow,Nt.rectAreaLights.value=ct.state.rectArea,Nt.ltc_1.value=ct.state.rectAreaLTC1,Nt.ltc_2.value=ct.state.rectAreaLTC2,Nt.pointLights.value=ct.state.point,Nt.pointLightShadows.value=ct.state.pointShadow,Nt.hemisphereLights.value=ct.state.hemi,Nt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Nt.spotLightMatrix.value=ct.state.spotLightMatrix,Nt.spotLightMap.value=ct.state.spotLightMap,Nt.pointShadowMatrix.value=ct.state.pointShadowMatrix),ot.currentProgram=Ht,ot.uniformsList=null,Ht}function Ds(k){if(k.uniformsList===null){let ft=k.currentProgram.getUniforms();k.uniformsList=Ms.seqWithValue(ft.seq,k.uniforms)}return k.uniformsList}function Ur(k,ft){let D=st.get(k);D.outputColorSpace=ft.outputColorSpace,D.batching=ft.batching,D.batchingColor=ft.batchingColor,D.instancing=ft.instancing,D.instancingColor=ft.instancingColor,D.instancingMorph=ft.instancingMorph,D.skinning=ft.skinning,D.morphTargets=ft.morphTargets,D.morphNormals=ft.morphNormals,D.morphColors=ft.morphColors,D.morphTargetsCount=ft.morphTargetsCount,D.numClippingPlanes=ft.numClippingPlanes,D.numIntersection=ft.numClipIntersection,D.vertexAlphas=ft.vertexAlphas,D.vertexTangents=ft.vertexTangents,D.toneMapping=ft.toneMapping}Ke.setAnimationLoop(function(k){wn&&wn(k)}),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(k){wn=k,Re.setAnimationLoop(k),k===null?Ke.stop():Ke.start()},Re.addEventListener("sessionstart",Lr),Re.addEventListener("sessionend",qn),this.render=function(k,ft){if(ft!==void 0&&ft.isCamera!==!0)return void qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(F===!0)return;let D=Re.enabled===!0&&Re.isPresenting===!0,ot=L!==null&&(O===null||D)&&L.begin(A,O);if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ft.parent===null&&ft.matrixWorldAutoUpdate===!0&&ft.updateMatrixWorld(),Re.enabled!==!0||Re.isPresenting!==!0||L!==null&&L.isCompositing()!==!1||(Re.cameraAutoUpdate===!0&&Re.updateCamera(ft),ft=Re.getCamera()),k.isScene===!0&&k.onBeforeRender(A,k,ft,O),x=Gt.get(k,I.length),x.init(ft),I.push(x),b.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),w.setFromProjectionMatrix(b,Pi,ft.reversedDepth),U=this.localClippingEnabled,z=gt.init(this.clippingPlanes,U),M=Et.get(k,S.length),M.init(),S.push(M),Re.enabled===!0&&Re.isPresenting===!0){let xt=A.xr.getDepthSensingMesh();xt!==null&&Bn(xt,ft,-1/0,A.sortObjects)}Bn(k,ft,0,A.sortObjects),M.finish(),A.sortObjects===!0&&M.sort(J,B),j=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,j&&Ot.addToRenderList(M,k),this.info.render.frame++,z===!0&&gt.beginShadows();let ct=x.state.shadowsArray;if(zt.render(ct,k,ft),z===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ot&&L.hasRenderPass())===!1){let xt=M.opaque,At=M.transmissive;if(x.setupLights(),ft.isArrayCamera){let mt=ft.cameras;if(At.length>0)for(let Ct=0,kt=mt.length;Ct<kt;Ct++)Is(xt,At,k,mt[Ct]);j&&Ot.render(k);for(let Ct=0,kt=mt.length;Ct<kt;Ct++){let Vt=mt[Ct];Ra(M,k,Vt,Vt.viewport)}}else At.length>0&&Is(xt,At,k,ft),j&&Ot.render(k),Ra(M,k,ft)}O!==null&&C===0&&(pt.updateMultisampleRenderTarget(O),pt.updateRenderTargetMipmap(O)),ot&&L.end(A),k.isScene===!0&&k.onAfterRender(A,k,ft),Lt.resetDefaultState(),H=-1,Y=null,I.pop(),I.length>0?(x=I[I.length-1],z===!0&&gt.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,S.pop(),M=S.length>0?S[S.length-1]:null},this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(k,ft,D){let ot=st.get(k);ot.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),st.get(k.texture).__webglTexture=ft,st.get(k.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:D,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,ft){let D=st.get(k);D.__webglFramebuffer=ft,D.__useDefaultFramebuffer=ft===void 0};let _l=it.createFramebuffer();this.setRenderTarget=function(k,ft=0,D=0){O=k,P=ft,C=D;let ot=null,ct=!1,xt=!1;if(k){let At=st.get(k);if(At.__useDefaultFramebuffer!==void 0)return et.bindFramebuffer(it.FRAMEBUFFER,At.__webglFramebuffer),G.copy(k.viewport),T.copy(k.scissor),X=k.scissorTest,et.viewport(G),et.scissor(T),et.setScissorTest(X),void(H=-1);if(At.__webglFramebuffer===void 0)pt.setupRenderTarget(k);else if(At.__hasExternalTextures)pt.rebindTextures(k,st.get(k.texture).__webglTexture,st.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let kt=k.depthTexture;if(At.__boundDepthTexture!==kt){if(kt!==null&&st.has(kt)&&(k.width!==kt.image.width||k.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(k)}}let mt=k.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(xt=!0);let Ct=st.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(ot=Array.isArray(Ct[ft])?Ct[ft][D]:Ct[ft],ct=!0):ot=k.samples>0&&pt.useMultisampledRTT(k)===!1?st.get(k).__webglMultisampledFramebuffer:Array.isArray(Ct)?Ct[D]:Ct,G.copy(k.viewport),T.copy(k.scissor),X=k.scissorTest}else G.copy($).multiplyScalar(K).floor(),T.copy(rt).multiplyScalar(K).floor(),X=E;if(D!==0&&(ot=_l),et.bindFramebuffer(it.FRAMEBUFFER,ot)&&et.drawBuffers(k,ot),et.viewport(G),et.scissor(T),et.setScissorTest(X),ct){let At=st.get(k.texture);it.framebufferTexture2D(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At.__webglTexture,D)}else if(xt){let At=ft;for(let mt=0;mt<k.textures.length;mt++){let Ct=st.get(k.textures[mt]);it.framebufferTextureLayer(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0+mt,Ct.__webglTexture,D,At)}}else if(k!==null&&D!==0){let At=st.get(k.texture);it.framebufferTexture2D(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,At.__webglTexture,D)}H=-1},this.readRenderTargetPixels=function(k,ft,D,ot,ct,xt,At,mt=0){if(!k||!k.isWebGLRenderTarget)return void qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=st.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&At!==void 0&&(Ct=Ct[At]),Ct){et.bindFramebuffer(it.FRAMEBUFFER,Ct);try{let kt=k.textures[mt],Vt=kt.format,Ht=kt.type;if(k.textures.length>1&&it.readBuffer(it.COLOR_ATTACHMENT0+mt),!ht.textureFormatReadable(Vt))return void qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Ht))return void qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ft>=0&&ft<=k.width-ot&&D>=0&&D<=k.height-ct&&it.readPixels(ft,D,ot,ct,Kt.convert(Vt),Kt.convert(Ht),xt)}finally{let kt=O!==null?st.get(O).__webglFramebuffer:null;et.bindFramebuffer(it.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(k,ft,D,ot,ct,xt,At,mt=0){if(!k||!k.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=st.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&At!==void 0&&(Ct=Ct[At]),Ct){if(ft>=0&&ft<=k.width-ot&&D>=0&&D<=k.height-ct){et.bindFramebuffer(it.FRAMEBUFFER,Ct);let kt=k.textures[mt],Vt=kt.format,Ht=kt.type;if(k.textures.length>1&&it.readBuffer(it.COLOR_ATTACHMENT0+mt),!ht.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=it.createBuffer();it.bindBuffer(it.PIXEL_PACK_BUFFER,Nt),it.bufferData(it.PIXEL_PACK_BUFFER,xt.byteLength,it.STREAM_READ),it.readPixels(ft,D,ot,ct,Kt.convert(Vt),Kt.convert(Ht),0);let te=O!==null?st.get(O).__webglFramebuffer:null;et.bindFramebuffer(it.FRAMEBUFFER,te);let Te=it.fenceSync(it.SYNC_GPU_COMMANDS_COMPLETE,0);return it.flush(),await ud(it,Te,4),it.bindBuffer(it.PIXEL_PACK_BUFFER,Nt),it.getBufferSubData(it.PIXEL_PACK_BUFFER,0,xt),it.deleteBuffer(Nt),it.deleteSync(Te),xt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,ft=null,D=0){let ot=Math.pow(2,-D),ct=Math.floor(k.image.width*ot),xt=Math.floor(k.image.height*ot),At=ft!==null?ft.x:0,mt=ft!==null?ft.y:0;pt.setTexture2D(k,0),it.copyTexSubImage2D(it.TEXTURE_2D,D,0,0,At,mt,ct,xt),et.unbindTexture()};let vl=it.createFramebuffer(),yl=it.createFramebuffer();this.copyTextureToTexture=function(k,ft,D=null,ot=null,ct=0,xt=0){let At,mt,Ct,kt,Vt,Ht,Nt,te,Te,Xe=k.isCompressedTexture?k.mipmaps[xt]:k.image;if(D!==null)At=D.max.x-D.min.x,mt=D.max.y-D.min.y,Ct=D.isBox3?D.max.z-D.min.z:1,kt=D.min.x,Vt=D.min.y,Ht=D.isBox3?D.min.z:0;else{let si=Math.pow(2,-ct);At=Math.floor(Xe.width*si),mt=Math.floor(Xe.height*si),Ct=k.isDataArrayTexture?Xe.depth:k.isData3DTexture?Math.floor(Xe.depth*si):1,kt=0,Vt=0,Ht=0}ot!==null?(Nt=ot.x,te=ot.y,Te=ot.z):(Nt=0,te=0,Te=0);let Fe=Kt.convert(ft.format),_e=Kt.convert(ft.type),Oe;ft.isData3DTexture?(pt.setTexture3D(ft,0),Oe=it.TEXTURE_3D):ft.isDataArrayTexture||ft.isCompressedArrayTexture?(pt.setTexture2DArray(ft,0),Oe=it.TEXTURE_2D_ARRAY):(pt.setTexture2D(ft,0),Oe=it.TEXTURE_2D),it.pixelStorei(it.UNPACK_FLIP_Y_WEBGL,ft.flipY),it.pixelStorei(it.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),it.pixelStorei(it.UNPACK_ALIGNMENT,ft.unpackAlignment);let an=it.getParameter(it.UNPACK_ROW_LENGTH),$t=it.getParameter(it.UNPACK_IMAGE_HEIGHT),ne=it.getParameter(it.UNPACK_SKIP_PIXELS),Yn=it.getParameter(it.UNPACK_SKIP_ROWS),xl=it.getParameter(it.UNPACK_SKIP_IMAGES);it.pixelStorei(it.UNPACK_ROW_LENGTH,Xe.width),it.pixelStorei(it.UNPACK_IMAGE_HEIGHT,Xe.height),it.pixelStorei(it.UNPACK_SKIP_PIXELS,kt),it.pixelStorei(it.UNPACK_SKIP_ROWS,Vt),it.pixelStorei(it.UNPACK_SKIP_IMAGES,Ht);let Ca=k.isDataArrayTexture||k.isData3DTexture,Ns=ft.isDataArrayTexture||ft.isData3DTexture;if(k.isDepthTexture){let si=st.get(k),Fr=st.get(ft),bi=st.get(si.__renderTarget),Ml=st.get(Fr.__renderTarget);et.bindFramebuffer(it.READ_FRAMEBUFFER,bi.__webglFramebuffer),et.bindFramebuffer(it.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let Or=0;Or<Ct;Or++)Ca&&(it.framebufferTextureLayer(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,st.get(k).__webglTexture,ct,Ht+Or),it.framebufferTextureLayer(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,st.get(ft).__webglTexture,xt,Te+Or)),it.blitFramebuffer(kt,Vt,At,mt,Nt,te,At,mt,it.DEPTH_BUFFER_BIT,it.NEAREST);et.bindFramebuffer(it.READ_FRAMEBUFFER,null),et.bindFramebuffer(it.DRAW_FRAMEBUFFER,null)}else if(ct!==0||k.isRenderTargetTexture||st.has(k)){let si=st.get(k),Fr=st.get(ft);et.bindFramebuffer(it.READ_FRAMEBUFFER,vl),et.bindFramebuffer(it.DRAW_FRAMEBUFFER,yl);for(let bi=0;bi<Ct;bi++)Ca?it.framebufferTextureLayer(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,si.__webglTexture,ct,Ht+bi):it.framebufferTexture2D(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,si.__webglTexture,ct),Ns?it.framebufferTextureLayer(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,Fr.__webglTexture,xt,Te+bi):it.framebufferTexture2D(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,Fr.__webglTexture,xt),ct!==0?it.blitFramebuffer(kt,Vt,At,mt,Nt,te,At,mt,it.COLOR_BUFFER_BIT,it.NEAREST):Ns?it.copyTexSubImage3D(Oe,xt,Nt,te,Te+bi,kt,Vt,At,mt):it.copyTexSubImage2D(Oe,xt,Nt,te,kt,Vt,At,mt);et.bindFramebuffer(it.READ_FRAMEBUFFER,null),et.bindFramebuffer(it.DRAW_FRAMEBUFFER,null)}else Ns?k.isDataTexture||k.isData3DTexture?it.texSubImage3D(Oe,xt,Nt,te,Te,At,mt,Ct,Fe,_e,Xe.data):ft.isCompressedArrayTexture?it.compressedTexSubImage3D(Oe,xt,Nt,te,Te,At,mt,Ct,Fe,Xe.data):it.texSubImage3D(Oe,xt,Nt,te,Te,At,mt,Ct,Fe,_e,Xe):k.isDataTexture?it.texSubImage2D(it.TEXTURE_2D,xt,Nt,te,At,mt,Fe,_e,Xe.data):k.isCompressedTexture?it.compressedTexSubImage2D(it.TEXTURE_2D,xt,Nt,te,Xe.width,Xe.height,Fe,Xe.data):it.texSubImage2D(it.TEXTURE_2D,xt,Nt,te,At,mt,Fe,_e,Xe);it.pixelStorei(it.UNPACK_ROW_LENGTH,an),it.pixelStorei(it.UNPACK_IMAGE_HEIGHT,$t),it.pixelStorei(it.UNPACK_SKIP_PIXELS,ne),it.pixelStorei(it.UNPACK_SKIP_ROWS,Yn),it.pixelStorei(it.UNPACK_SKIP_IMAGES,xl),xt===0&&ft.generateMipmaps&&it.generateMipmap(Oe),et.unbindTexture()},this.initRenderTarget=function(k){st.get(k).__webglFramebuffer===void 0&&pt.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?pt.setTextureCube(k,0):k.isData3DTexture?pt.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?pt.setTexture2DArray(k,0):pt.setTexture2D(k,0),et.unbindTexture()},this.resetState=function(){P=0,C=0,O=null,et.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var jd={type:"change"},Uh={type:"start"},Yd={type:"end"},cl=new pi,qd=new Gn,Qf=Math.cos(70*Tr.DEG2RAD),en=new N,Sn=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nh=1e-6,hl=class extends ga{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:er.ROTATE,MIDDLE:er.DOLLY,RIGHT:er.PAN},this.touches={ONE:nr.ROTATE,TWO:nr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new sn,this._lastTargetPosition=new N,this._quat=new sn().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ds,this._sphericalDelta=new ds,this._scale=1,this._panOffset=new N,this._rotateStart=new Mt,this._rotateEnd=new Mt,this._rotateDelta=new Mt,this._panStart=new Mt,this._panEnd=new Mt,this._panDelta=new Mt,this._dollyStart=new Mt,this._dollyEnd=new Mt,this._dollyDelta=new Mt,this._dollyDirection=new N,this._mouse=new Mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=em.bind(this),this._onPointerDown=tm.bind(this),this._onPointerUp=nm.bind(this),this._onContextMenu=cm.bind(this),this._onMouseWheel=sm.bind(this),this._onKeyDown=am.bind(this),this._onTouchStart=om.bind(this),this._onTouchMove=lm.bind(this),this._onMouseDown=im.bind(this),this._onMouseMove=rm.bind(this),this._interceptControlDown=hm.bind(this),this._interceptControlUp=um.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jd),this.update(),this.state=Ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;en.copy(e).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Sn:n>Math.PI&&(n-=Sn),r<-Math.PI?r+=Sn:r>Math.PI&&(r-=Sn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),e.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=en.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(cl.origin.copy(this.object.position),cl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cl.direction))<Qf?this.object.lookAt(this.target):(qd.setFromNormalAndCoplanarPoint(this.object.up,this.target),cl.intersectPlane(qd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Nh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nh||this._lastTargetPosition.distanceToSquared(this.target)>Nh?(this.dispatchEvent(jd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){en.setFromMatrixColumn(e,0),en.multiplyScalar(-t),this._panOffset.add(en)}_panUp(t,e){this.screenSpacePanning===!0?en.setFromMatrixColumn(e,1):(en.setFromMatrixColumn(e,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(t),this._panOffset.add(en)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;en.copy(r).sub(this.target);let s=en.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function tm(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function em(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function nm(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yd),this.state=Ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function im(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case er.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ce.DOLLY;break;case er.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ce.ROTATE}break;case er.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Uh)}function rm(i){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function sm(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(i.preventDefault(),this.dispatchEvent(Uh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Yd))}function am(i){this.enabled!==!1&&this._handleKeyDown(i)}function om(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case nr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ce.TOUCH_ROTATE;break;case nr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case nr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ce.TOUCH_DOLLY_PAN;break;case nr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Uh)}function lm(i){switch(this._trackPointer(i),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ce.NONE}}function cm(i){this.enabled!==!1&&i.preventDefault()}function hm(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function um(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ul=class extends gr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ln;t.deleteAttribute("uv");let e=new cn({side:fn}),n=new cn,r=new fa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Wt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new qi(t,n,6),o=new qe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Wt(t,Ts(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Wt(t,Ts(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Wt(t,Ts(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Wt(t,Ts(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let p=new Wt(t,Ts(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let f=new Wt(t,Ts(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ts(i){return new ua({color:0,emissive:16777215,emissiveIntensity:i})}function Zd(i,t){let e=new ul,n=new bs(t),r=n.fromScene(e,.04);i.environment=r.texture,i.environmentIntensity=.55,e.dispose(),n.dispose();let s=new pa(16775923,12298643,.48),a=new yr(16774891,1.42);a.position.set(-2.4,8,3.1),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.0014,a.shadow.bias=-18e-5,a.shadow.radius=3.5,a.shadow.blurSamples=8;let o=new yr(16771021,.38);o.position.set(2.8,2.4,2.6);let l=new yr(15003903,.34);return l.position.set(2.2,4.5,-3.6),i.add(s,a,a.target,o,l),{key:a,dispose(){i.environment=null,r.dispose(),a.dispose(),o.dispose(),l.dispose(),i.remove(s,a,a.target,o,l)}}}var dm={mompe:[-3,7],"walker-cart":[24,18],kimchi:[-58,21],tiller:[40,17],"village-speaker":[-10,8],jangdok:[18,18],darai:[17,32],"crt-tv":[15,13],"rice-cooker":[-8,16],"stand-fan":[40,16],"rice-dispenser":[24,16],"yeontan-stove":[22,18],handcart:[34,18],popper:[26,17],hojokban:[-30,37],"najeon-box":[-21,44],"yugi-setting":[-10,32],gomusin:[41,39],dosirak:[-18,47]};function Jd(i){let[t,e]=dm[i].map(Tr.degToRad);return new N(Math.sin(t)*Math.cos(e),Math.sin(e),Math.cos(t)*Math.cos(e))}function Kd(i){i.updateMatrixWorld(!0);let t=new Ye,e=new N,n=[];i.traverseVisible(m=>{if(!m.isMesh||m.material.transparent&&m.material.opacity<.4)return;let g=m.geometry.attributes.position,y=new Float32Array(g.count*3);for(let M=0;M<g.count;M++)e.fromBufferAttribute(g,M).applyMatrix4(m.matrixWorld),t.expandByPoint(e),e.toArray(y,M*3);n.push([y,m.geometry.index?.array])});let r=t.getSize(new N),s=t.getCenter(new N),a=Math.max(r.x,r.z,r.y*.48)*1.55,o=192,l=new Float32Array(o*o).fill(1/0);for(let[m,g]of n){let y=g?.length??m.length/3;for(let M=0;M<y;M+=3){let x=[0,1,2].map(G=>{let T=3*(g?g[M+G]:M+G);return[(m[T]-s.x)/a*o+o/2,(m[T+2]-s.z)/a*o+o/2,m[T+1]-t.min.y]}),[[S,I,L],[A,F,P],[C,O,H]]=x,Y=(F-O)*(S-C)+(C-A)*(I-O);if(!(Math.abs(Y)<1e-6))for(let G=Math.max(0,Math.floor(Math.min(I,F,O)));G<=Math.min(o-1,Math.ceil(Math.max(I,F,O)));G++)for(let T=Math.max(0,Math.floor(Math.min(S,A,C)));T<=Math.min(o-1,Math.ceil(Math.max(S,A,C)));T++){let X=((F-O)*(T+.5-C)+(C-A)*(G+.5-O))/Y,lt=((O-I)*(T+.5-C)+(S-C)*(G+.5-O))/Y;if(X<0||lt<0||X+lt>1)continue;let at=G*o+T;l[at]=Math.min(l[at],L*X+P*lt+H*(1-X-lt))}}}let c=()=>{let m=document.createElement("canvas");return m.width=m.height=o,m},h=c(),u=c(),p=h.getContext("2d"),f=u.getContext("2d");for(let[m,g,y]of[[.035,.33,1.65],[.15,.24,4.2],[.4,.15,7.3],[1,.08,10.5]]){let M=p.createImageData(o,o);for(let x=0;x<l.length;x++){let S=Math.max(0,1-l[x]/(a*m));M.data[x*4+3]=255*g*S}p.putImageData(M,0,0),f.filter="blur("+y+"px)",f.drawImage(h,0,0)}let _=new In(u),d=new Li({map:_,transparent:!0,depthWrite:!1,toneMapped:!1}),v=new Wt(new We(a,a),d);return v.rotation.x=-Math.PI/2,v.position.set(s.x,t.min.y-4e-4,s.z),{mesh:v,dispose(){v.removeFromParent(),v.geometry.dispose(),d.dispose(),_.dispose()}}}var $d=new N;function pm(i){let t=1/0;return i.traverseVisible(e=>{if(!e.isMesh)return;let n=e.geometry.attributes.position;for(let r=0;r<n.count;r++)t=Math.min(t,$d.fromBufferAttribute(n,r).applyMatrix4(e.matrixWorld).y)}),t}function Qd(i,t,e,n=0){i.updateMatrixWorld(!0);let r=i.children[0];if(!r)return;let s=r.worldToLocal(new Ye().setFromObject(i).getCenter(new N));r.traverse(o=>{!o.isGroup||o===r||(o.parent===r?o.position.sub(s).multiplyScalar(t).add(s):o.position.multiplyScalar(e))}),r.updateMatrixWorld(!0);let a=r.getWorldScale($d).y||1;for(let o of r.children){if(!o.isGroup||!o.visible)continue;let l=pm(o);l<n&&(o.position.y+=(n-l)/a,o.updateMatrixWorld(!0))}}var Pt=Math.PI*2,Oh=i=>Math.max(0,Math.min(1,i)),Ft=i=>(i=Oh(i),i*i*(3-2*i));var _t=(i,t,e)=>Oh((i-t)/(e-t)),Es=i=>i**3,Ue=i=>1-(1-i)**3,Rr=(i,t=1.70158)=>1+(t+1)*(i-1)**3+t*(i-1)**2,yn=(i,t=3,e=5)=>Math.exp(-e*i)*Math.cos(Pt*t*i),jt=i=>4*i*(1-i),Ie=(i,t)=>Math.sin(Pt*t*i),Fh=i=>new N(...i),St=(i,t={})=>new cn({color:i,roughness:.76,flatShading:!1,...t});function be(i,t,e=0,n=0,r=0){let s=new Ge;return s.name=t,s.position.set(e,n,r),i.add(s),s}function fe(i,t,e,n=0,r=0,s=0){let a=new Wt(t,typeof e=="object"?e:St(e));return a.position.set(n,r,s),a.castShadow=!0,a.receiveShadow=!0,a.name=i.name+"-surface-"+(i.children.length+1),i.add(a),a}var we=(i,t,e,n,r,s=0,a=0,o=0)=>fe(i,new Ln(t,e,n),r,s,a,o);function Dt(i,t,e,n,r,s,a=0,o=0,l=0,c=3){let h=Math.min(r,t*.35,e*.35,n*.35),u=Math.max(1e-4,t-2*h),p=Math.max(1e-4,e-2*h),f=Math.max(1e-4,n-2*h),_=new Ze,d=u/2,v=p/2;_.moveTo(-d,-v),_.lineTo(d,-v),_.lineTo(d,v),_.lineTo(-d,v),_.closePath();let m=new $e(_,{depth:f,bevelEnabled:!0,bevelThickness:h,bevelSize:h,bevelSegments:c,curveSegments:c});m.translate(0,0,-f/2),m.computeVertexNormals();let g=m.attributes.position,y=m.attributes.normal,M=m.attributes.uv;for(let x=0;x<g.count;x++){let S=g.getX(x),I=g.getY(x),L=g.getZ(x),A=Math.abs(y.getX(x)),F=Math.abs(y.getY(x)),P=Math.abs(y.getZ(x));A>=F&&A>=P?M.setXY(x,L/n+.5,I/e+.5):F>=A&&F>=P?M.setXY(x,S/t+.5,L/n+.5):M.setXY(x,S/t+.5,I/e+.5)}return M.needsUpdate=!0,fe(i,m,s,a,o,l)}var bt=(i,t,e,n,r,s=0,a=0,o=0,l=24)=>fe(i,new bn(t,e,n,l),r,s,a,o);function Xt(i,t,e,n,r,s=0,a=0,o=0,l=24,c=14){let h=fe(i,new ti(1,l,c),r,s,a,o);return h.scale.set(t/2,e/2,n/2),h}function It(i,t,e,n,r,s=12,a=n){let o=Fh(t),l=Fh(e),c=l.clone().sub(o),h=o.clone().lerp(l,.5),u=bt(i,a,n,c.length(),r,h.x,h.y,h.z,s);return u.quaternion.setFromUnitVectors(new N(0,1,0),c.normalize()),u}function de(i,t,e,n,r=24,s=10){return fe(i,new Vn(new $i(t.map(Fh)),r,e,s,!1),n)}var he=(i,t,e,n=36,r=0,s=0,a=0)=>fe(i,new ls(t.map(o=>new Mt(...o)),n),e,r,s,a),pe=(i,t,e,n,r=0,s=0,a=0,o=36,l=12)=>fe(i,new fi(t,e,l,o),n,r,s,a);function ue(i,t=512){let e=document.createElement("canvas");e.width=e.height=t,i(e.getContext("2d"),t);let n=new In(e);return n.colorSpace=ze,n.anisotropy=8,n}function ep(){return ue((i,t)=>{i.fillStyle="#d8285e",i.fillRect(0,0,t,t);for(let n=0;n<160;n++){let r=n*193%499/499*t,s=n*317%503/503*t,a=16+n%5*9;i.fillStyle=n%2?"rgba(244,70,120,.08)":"rgba(140,16,56,.07)",i.beginPath(),i.arc(r,s,a,0,Pt),i.fill()}let e=t/256;for(let[n,r,s,a]of[[46,58,38,.3],[170,146,41,1.2],[218,30,28,.7],[50,206,33,1.5]]){i.save(),i.translate(n*e,r*e),i.rotate(a);let o=s*e;for(let[l,c,h]of[[o*.94,o*.75,-.7],[-o*.9,-o*.73,-.6]])i.fillStyle="#3f9a48",i.beginPath(),i.ellipse(l,c,o*.32,o*.72,h,0,Pt),i.fill();for(let l=0;l<5;l++)i.rotate(Pt/5),i.fillStyle="#fffaf0",i.beginPath(),i.ellipse(0,-o*.54,o*.4,o*.58,0,0,Pt),i.fill();i.fillStyle="#ffbf1a",i.beginPath(),i.arc(0,0,o*.26,0,Pt),i.fill(),i.restore()}},512)}function Cr(i,t,e,n=24,r=s=>s/(t.length-1)){let s=[],a=[],o=[];t.forEach(([c,h,u,p=0,f=0],_)=>{for(let d=0;d<=n;d++){let v=d/n*Pt;if(s.push(p+h*Math.sin(v),c,f+u*Math.cos(v)),a.push(d/n,r(_)),_&&d){let m=_*(n+1)+d;o.push(m-n-2,m-n-1,m,m-n-2,m,m-1)}}});let l=new re;return l.setIndex(o),l.setAttribute("position",new Ut(s,3)),l.setAttribute("uv",new Ut(a,2)),l.computeVertexNormals(),fe(i,l,e)}function ve(i,t=.07){i.material=i.material.clone();let e=i.geometry,n=e.attributes.position,r=[];for(let s=0;s<n.count;s++){let a=n.getX(s),o=n.getY(s),l=n.getZ(s),c=.5+.35*Math.sin(a*113+o*71+l*53)+.15*Math.cos(a*23-o*47+l*89),h=1-t*c;r.push(h,h,h)}e.setAttribute("color",new Ut(r,3)),i.material.vertexColors=!0}var tp=new WeakMap;function ye(i,t={}){let e=new Ge;e.name=i;let n=be(e,"motion"),r={};function s(o,l=n,c=0,h=0,u=0){return r[o]=be(l,o,c,h,u)}function a(o,l,c){let h=[],u=new Set,p=new Set,f=new Set,_=0;e.traverse(P=>{if(P!==e&&P.isGroup&&h.push([P,P.position.clone(),P.quaternion.clone(),P.scale.clone()]),!!P.isMesh){u.add(P.geometry),_+=(P.geometry.index?.count??P.geometry.attributes.position.count)/3;for(let C of[].concat(P.material)){p.add(C);for(let O of Object.values(C))O?.isTexture&&f.add(O)}}});let d=0,v=null,m=null,g=!1,y=0,M=.15,x=P=>1-Oh(Math.min(P,o-P)/M);function S(P){let C=Math.min(P,M),O=Math.max(0,P-o+M);return C-C*C/(2*M)+O*O/(2*M)}function I(P,C,O){for(let[H,Y,G,T]of h)H.position.copy(Y),H.quaternion.copy(G),H.scale.copy(T);l(P,C,O,O?x(C*o):1),n.position.y+=y}let L={root:e,parts:r,triangles:_,idleEnabled:t.idle!==!1,update(P){g||!Number.isFinite(P)||P<0||(L.idleEnabled&&(d+=v===null?P:S(Math.min(o,v+P))-S(v)+Math.max(0,v+P-o)),v!==null&&(v+=P,v>=o&&(v=null,m?.(),m=null)),I(L.idleEnabled?d:0,v===null?0:v/o,v!==null))},playGag(){if(g)return Promise.resolve();c?.(L.idleEnabled?d:0),m?.(),v=0;let P=new Promise(C=>{m=C});return L.update(0),P},dispose(){tp.delete(L),g=!0,m?.(),m=null,e.removeFromParent();for(let P of[...u,...p,...f])P.dispose()}};e.userData.sculptRuntime={parts:Object.keys(r),front:"+Z",metersPerUnit:1},L.update(0),e.updateMatrixWorld(!0);let A=new N,F=1/0;return e.traverseVisible(P=>{if(!P.isMesh)return;let C=P.geometry.attributes.position;for(let O=0;O<C.count;O++)F=Math.min(F,A.fromBufferAttribute(C,O).applyMatrix4(P.matrixWorld).y)}),y=Number.isFinite(F)?-F:0,tp.set(L,P=>{let C=new Ye,O=1/0;try{for(let H=0;H<=P;H++)I(0,H/P,!0),e.updateWorldMatrix(!0,!0),C.makeEmpty(),e.traverseVisible(Y=>{if(!Y.isMesh)return;let G=Y.geometry.attributes.position;for(let T=0;T<G.count;T++)C.expandByPoint(A.fromBufferAttribute(G,T).applyMatrix4(Y.matrixWorld))}),O=Math.min(O,C.min.y),C.min.y<-.002&&console.warn(i,"below ground at",H/P,C.min.y)}finally{L.update(0),e.updateWorldMatrix(!0,!0)}return O}),console.info(i,_,"triangles"),L.update(0),L}return{root:e,stage:n,parts:r,part:s,finish:a}}function np(i={}){let{stage:t,part:e,finish:n}=ye("hojokban",i),r=e("table",t),s=ue((_,d)=>{_.fillStyle="#53281e",_.fillRect(0,0,d,d);for(let v=0;v<440;v++){let m=v*137%d,g=v*103%d,y=18+v*43%210;_.strokeStyle=v%3?"rgba(49,20,15,.24)":"rgba(194,110,71,.32)",_.lineWidth=.6+v%3*.38,_.beginPath(),_.moveTo(g,m),_.bezierCurveTo(g+y*.3,m+3,g+y*.7,m-4,g+y,m+1),_.stroke()}}),a=St("#ffffff",{map:s,roughness:.44,side:se}),o=St("#693a26",{roughness:.49});i.proportions!=="metric"&&(r.scale.y=.86);let l=e("tray",r),c=he(l,[[0,.257],[.214,.249],[.226,.254],[.228,.274],[.225,.28],[.218,.28],[.214,.273],[0,.273]],a,12),{position:h,uv:u}=c.geometry.attributes;for(let _=0;_<h.count;_++)u.setXY(_,.5+h.getX(_)/.46,.5+h.getZ(_)/.46);he(l,[[.215,.248],[.222,.251],[.223,.254]],o,12);for(let _ of[-1,1]){It(r,[_*.149,.02,-.137],[_*.149,.02,.137],.0075,a,8);for(let d of[-1,1]){let v=e("leg"+_+d,r,_*.135,0,d*.126);Cr(v,[[0,.018,.014],[.006,.023,.016],[.019,.023,.014],[.034,.016,.003],[.08,.014,-.006],[.117,.016,-.009],[.153,.022,-.001],[.189,.027,.014],[.219,.028,.017],[.239,.026,.014],[.258,.024,.004]].map(([g,y,M])=>[g,y,y*.88,_*M,d*M]),a,12)}}for(let _ of[-1,1])It(r,[-.149,.02,_*.137],[.149,.02,_*.137],.0075,a,8);let p=new Ze;p.moveTo(-.132,.256),p.lineTo(.132,.256),p.lineTo(.132,.165),p.bezierCurveTo(.109,.173,.102,.194,.077,.19),p.bezierCurveTo(.042,.177,.035,.201,0,.178),p.bezierCurveTo(-.035,.201,-.042,.177,-.077,.19),p.bezierCurveTo(-.102,.194,-.109,.173,-.132,.165),p.closePath();let f=new $e(p,{depth:.008,bevelEnabled:!1,curveSegments:4});for(let _=0;_<4;_++){let d=_*Math.PI/2,v=fe(r,f,a,.136*Math.sin(d),0,.136*Math.cos(d));v.rotation.y=d}return n(1.6,(_,d)=>{let v=.055*jt(_t(d,.09,.43))-.023*jt(_t(d,.43,.64))+.009*jt(_t(d,.64,.84));r.rotation.z=v,r.position.y=.167*Math.abs(Math.sin(v))})}function fm(){return ue((i,t)=>{i.fillStyle="#171413",i.fillRect(0,0,t,t),i.scale(t/300,t/180);for(let r=1;r<700;r++){let s=r*83%300,a=r*47%179;Math.min(s,300-s,a,180-a)>5&&r%11||(i.fillStyle=r%3?"rgba(146,105,72,.46)":"rgba(198,158,104,.41)",i.fillRect(s,a,1+r%4,.55+r%2))}i.strokeStyle="#a49871",i.lineWidth=1.6,i.lineCap="round";let e=[[8,171,66,140,106,92],[18,150,80,116,127,55],[59,125,100,110,175,108],[90,92,150,88,224,33],[126,78,170,58,174,31],[156,65,206,74,261,55]];for(let[r,s,a,o,l,c]of e)i.beginPath(),i.moveTo(r,s),i.quadraticCurveTo(a,o,l,c),i.stroke();let n=["#b5ddd3","#c6aad1","#ebc0ca","#a5c1cf","#d9d2b9"];for(let[r,s,a]of[[36,140,8],[58,123,5],[104,84,5],[153,71,6],[85,106,8],[119,68,10],[139,106,8],[168,37,8],[215,38,10],[196,68,6],[252,59,7]]){let o=a*1.52;for(let l=0;l<5;l++){let c=l*Pt/5+r,h=i.createLinearGradient(r-o,s-o,r+o,s+o);h.addColorStop(0,"#e7cabb"),h.addColorStop(.52,n[(l+r)%5]),h.addColorStop(1,"#8a788c"),i.fillStyle=h,i.beginPath(),i.ellipse(r+o*.52*Math.cos(c),s+o*.52*Math.sin(c),o*.54,o*.34,c,0,Pt),i.fill()}i.fillStyle="#dfce91",i.fillRect(r-1,s-1,2,2)}i.lineWidth=.8,i.strokeStyle="#a6bbb0",i.strokeRect(5,5,290,170)})}function ip(i={}){let{stage:t,part:e,finish:n}=ye("najeon-box",i),r=St("#201c19",{roughness:.26}),s=St("#773f46"),a=St("#9e8557",{metalness:.56}),o=e("case",t),l=e("lid",o,0,.089,-.091);i.proportions!=="metric"&&(o.scale.y=1.1);for(let p of[-.1,.1])for(let f of[-.072,.072])Dt(o,.044,.008,.038,.002,r,p,-.001,f);Dt(o,.248,.014,.188,.005,r,0,.009,0);for(let p of[-1,1])Dt(o,.249,.075,.008,.003,r,0,.051,p*.09),Dt(o,.008,.075,.172,.003,r,p*.12,.051,0),we(o,.003,.056,.164,s,p*.115,.046,0),we(o,.23,.056,.003,s,0,.046,p*.085);we(o,.231,.005,.169,s,0,.02,0),Dt(l,.254,.016,.192,.005,r,0,.008,.091);let c=fe(l,new We(.242,.18),St("white",{map:fm(),roughness:.29}),0,.0162,.091);c.rotation.x=-Math.PI/2,Dt(l,.23,.003,.168,.001,s,0,-.001,.091);for(let p of[-.075,.075])Dt(o,.032,.022,.004,.001,a,p,.083,-.095);let h=new Ze;h.moveTo(-.025,-.006),h.bezierCurveTo(-.034,.006,-.025,.016,-.014,.012),h.bezierCurveTo(-.007,.021,.007,.021,.014,.012),h.bezierCurveTo(.031,.016,.035,-.002,.024,-.006),h.bezierCurveTo(.017,-.019,.009,-.01,0,-.014),h.bezierCurveTo(-.012,-.01,-.018,-.019,-.025,-.006),fe(o,new $e(h,{depth:.002,curveSegments:4,bevelEnabled:!1}),a,0,.078,.094).scale.set(1.1,1.1,1);for(let p of[-.022,.022])Xt(o,.003,.003,.002,a,p,.08,.097,6,4);return Xt(l,.014,.018,.008,a,0,-.011,.189,12,6),de(l,[[-.013,.003,.19],[-.01,-.021,.194],[.006,-.025,.194],[.013,-.003,.19]],.0023,a,10,5),n(2,(p,f)=>{l.rotation.x=-1.2*Ft(_t(f,.1,.39))*(1-Ft(_t(f,.6,.9)))})}function rp(i={}){let{stage:t,part:e,finish:n}=ye("yugi-setting",i),r=e("setting",t);i.proportions!=="metric"&&(r.scale.y=1.11);let s=ue((d,v)=>{d.fillStyle="#d4d4d4",d.fillRect(0,0,v,v);for(let m=0;m<2600;m++){let g=m*71%v,y=(m*163+Math.floor(m/v)*77)%v;d.fillStyle=m%4?"#b8b8b8":"#ececec",d.fillRect(g,y,4+m%39,1)}});s.colorSpace=ii;let a=St("#ad874f",{metalness:.78,roughness:.55,roughnessMap:s}),o=St("#ac914f",{metalness:.68,roughness:.46}),l=e("riceBowl",r,-.065,0,0),c=e("soupBowl",r,.068,0,.013);function h(d,v,m){he(d,[[0,0],[.4,0],[.41,.08],[.63,.12],[.92,.29],[1.025,.54],[1.02,.84],[1,.97],[.98,1],[.95,.98],[.94,.86],[.85,.57],[.67,.36],[.4,.2],[0,.17]].map(([y,M])=>[v*y,m*M]),a,24),he(d,[[v*.39,.001],[v*.425,.002],[v*.41,m*.09]],o,24)}h(l,.065,.074),h(c,.061,.061);let u=e("cover",l,0,.073);he(u,[[0,.002],[.062,.002],[.068,.002],[.068,.006],[.064,.011],[.055,.023],[.038,.033],[.017,.039],[.01,.039],[.01,.045],[.019,.047],[.019,.052],[0,.053]],a,24);let p=e("spoon",r,0,0,.083),f=he(p,[[0,0],[.55,.14],[.86,.52],[1,.94],[.98,1],[.82,.65],[.48,.34],[0,.24]],o,20,-.093,.001,0),_=f.geometry.attributes.position;for(let d=0;d<_.count;d++){let v=_.getX(d);_.setZ(d,_.getZ(d)*(1-.23*v)-.16*v)}f.geometry.computeVertexNormals(),f.scale.set(.031,.009,.021),It(p,[-.068,.008,-.003],[.105,.004,.005],.0035,a,10,.0044);for(let d of[.11,.124])It(r,[-.118,.003,d],[.103,.003,d],.0022,a,8,.003);return n(1.9,(d,v)=>{let m=Ft(_t(v,.12,.39))*(1-Ft(_t(v,.56,.83)));u.position.y=.073+.057*m+.005*jt(_t(v,.83,.92)),u.rotation.z=.17*m})}function mm(i,t,e){let n=St("#302e2b",{roughness:.57,side:se}),r=St("#49443e",{roughness:.81}),s=[[.001,.039,.116,0],[.006,.045,.125,0],[.013,.046,.127,0],[.027,.046,.125,0],[.036,.043,.115,-.004],[.04,.035,.08,-.028],[.041,.033,.077,-.029],[.034,.032,.076,-.029],[.012,.03,.072,-.028],[.013,0,0,-.036]],a=[],o=[],l=32;function c(g,y){let[M,x,S,I]=s[g],L=Math.cos(y),A=Math.sin(y),F=Math.max(0,L),P=Math.max(0,-L),C=.004*F**3;return[x*Math.sign(A)*Math.abs(A)**.8*(1+.13*L-.035*Math.cos(2*y))+t*.006*F**2,M+C+(g>=4&&g<=7?.009*P**2:0),(I+S*(L+.3*F*(1-F)))*(e?1:1.01)]}for(let g=0;g<s.length;g++)for(let y=0;y<=l;y++)if(a.push(...c(g,2*Math.PI*y/l)),g&&y){let M=g*(l+1)+y;o.push(M-l-2,M-l-1,M,M-l-2,M,M-1)}let h=new re;h.setAttribute("position",new Ut(a,3)),h.setIndex(o),h.addGroup(0,2*l*6,0),h.addGroup(2*l*6,o.length-2*l*6,1),h.computeVertexNormals(),fe(i,h,[r,n]);let u=new re,p=[0,.001,0],f=[];for(let g=0;g<=l;g++)p.push(...c(0,2*Math.PI*g/l)),g&&f.push(0,g+1,g);u.setAttribute("position",new Ut(p,3)),u.setIndex(f),u.computeVertexNormals(),fe(i,u,r);for(let g of[2,6]){let y=Array.from({length:41},(M,x)=>c(g,2*Math.PI*x/40));de(i,y,.0017,r,48,5)}let _=[],d=[],v=[[0,0],[0,.007],[.003,.008],[.004,.001]];for(let g=0;g<=12;g++){let y=g/12,M=Math.PI+(y-.5)*1.8,x=Math.sin(Math.PI*y),[S,I,L]=c(4,M);for(let[A,F]of v)_.push(S-A*Math.sin(M),I-.004+.021*x+F,L-A*Math.cos(M));if(g!==0)for(let A=0;A<4;A++){let F=4*g+A,P=4*g+(A+1)%4;d.push(F-4,F,P,P,P-4,F-4)}}let m=new re;m.setAttribute("position",new Ut(_,3)),m.setIndex(d),m.computeVertexNormals(),fe(i,m,n);for(let g of[.64,.74,.84]){let y=Array.from({length:13},(M,x)=>{let S=(x-6)/6,I=S*Math.acos(g),L=c(3,0)[2]*(g-.085*S*S),A=c(4,I),[F,P]=L>A[2]?[c(3,I),A]:[A,c(5,I)],C=(F[2]-L)/(F[2]-P[2]);return[F[0]+(P[0]-F[0])*C,F[1]+(P[1]-F[1])*C+.001,L]});de(i,y,.0017,r,16,5)}}function sp(i={}){let{stage:t,part:e,finish:n}=ye("gomusin",i),r=[-1,1].map(s=>{let a=e(s<0?"left":"right",t,s*.049,0,s*.008);return a.rotation.y=s*.012,mm(a,s,i.proportions==="metric"),a});return n(1.7,(s,a)=>{r.forEach((o,l)=>{let c=.08+l*.23,h=jt(_t(a,c,c+.34));o.position.y=.04*h,o.rotation.x=-.2*h})})}function ap(i,t,e){let n=[],r=[],s=[];for(let[c,[h,u,p,f]]of t.entries())for(let _=0;_<4;_++){let d=[1,-1,-1,1][_],v=[1,1,-1,-1][_];for(let m=0;m<=6;m++){let g=(_+m/6)*Math.PI/2,y=d*(h/2-f)+f*Math.cos(g),M=v*(u/2-f)+f*Math.sin(g);if(n.push(y,p,M),s.push(.5+y/.2,.5+M/.14+p*.9),c){let x=_*7+m,S=c*28+x,I=c*28+(x+1)%28;r.push(S-28,S,I,I,I-28,S-28)}}}let l=new re;l.setAttribute("position",new Ut(n,3)),l.setAttribute("uv",new Ut(s,2)),l.setIndex(r),l.computeVertexNormals(),fe(i,l,e)}function op(i={}){let{stage:t,part:e,finish:n}=ye("dosirak",i),r=e("tray",t),s=ue((v,m)=>{v.fillStyle="#ba944c",v.fillRect(0,0,m,m);for(let g=0;g<6200;g++){let y=(g*193+Math.floor(g/m)*31)%m,M=(g*139+Math.floor(g/m)*71)%m;v.fillStyle=g%5?"rgba(72,53,29,.20)":"rgba(231,208,165,.42)",v.fillRect(y,M,g%13===0?7:1.5,1)}}),a=St("#ffffff",{map:s,metalness:.67,roughness:.48,side:se});i.proportions!=="metric"&&r.scale.set(1,1.34,1.12),ap(r,[[.002,.002,.002,6e-4],[.177,.109,.002,.02],[.184,.116,.007,.022],[.188,.12,.038,.023],[.19,.122,.04,.024],[.188,.121,.042,.023],[.184,.116,.039,.022],[.179,.111,.008,.02],[.002,.002,.006,6e-4]],a);let o=St("#eee5cc"),l=St("#f6edce");Xt(r,.115,.035,.099,o,-.031,.025,0,20,9);for(let v=0;v<90;v++){let m=v*2.39996,g=Math.sqrt((v+.5)/90),y=Xt(r,.0065,.003,.0038,o,-.031+.05*g*Math.cos(m),.026+.017*Math.sqrt(1-g*g*.84),.044*g*Math.sin(m),6,4);y.rotation.y=m}let c=St("#ffffff",{side:se,roughness:.52,vertexColors:!0}),h=["#963515","#b3421e","#c05927","#a9431b"],u=new Zt("#dc9454");for(let v=0;v<10;v++){let m=new We(.041,.022,4,2);m.rotateX(-Math.PI/2);let g=m.attributes.position,y=[],M=new Zt(h[v%h.length]);for(let S=0;S<g.count;S++){let I=g.getX(S),L=g.getZ(S),A=M.clone().lerp(u,Math.abs(L)<.001?.64:.08*(S%3));y.push(A.r,A.g,A.b),g.setXYZ(S,I,.004*Math.sin(I*160+v)+.004*Math.cos(L*210+v),L*(1+.14*Math.cos(I*350+v)))}m.setAttribute("color",new Ut(y,3)),m.computeVertexNormals();let x=fe(r,m,c,.048+.012*Math.sin(v*3),.024+.002*(v%4),-.035+.008*v);x.rotation.y=v*.71}let p=e("egg",r,-.012,.043,.02),f=Xt(p,.09,.009,.065,l,0,0,0,20,8),_=f.geometry.attributes.position;for(let v=0;v<_.count;v++){let m=_.getX(v),g=_.getZ(v),y=Math.atan2(g,m),M=1+.062*Math.sin(5*y)+.047*Math.cos(3*y);_.setXYZ(v,M*m,_.getY(v),M*g)}f.geometry.computeVertexNormals(),Xt(p,.036,.013,.034,"#e8a12d",-.004,.005,.002,16,7);let d=e("lid",r,.017,.046,-.064);return ap(d,[[.194,.126,-.004,.026],[.194,.126,.001,.026],[.188,.12,.005,.024],[.161,.093,.005,.014],[.158,.09,.004,.014],[.155,.087,.004,.013],[.152,.084,.007,.013],[.148,.08,.007,.012],[.002,.002,.007,6e-4]],a),d.rotation.y=.015,n(2,(v,m)=>{let g=Ft(_t(m,.08,.43))*(1-Ft(_t(m,.62,.9)));d.position.set(.017+.064*g,.046+.053*g,-.064-.035*g),d.rotation.z=-.22*g,d.rotation.y=.015-.18*g,p.position.y=.043+.01*jt(_t(m,.43,.61))})}var Jt=512,Xn=2*Math.PI,ee=i=>Math.max(0,Math.min(1,i)),dl=i=>i*i*(3-2*i),Bh=new Map;function rr(i,t,e){let n=Math.imul(i+37,1597334677)^Math.imul(t+73,3812015801)^Math.imul(e,1103515245);return n=Math.imul(n^n>>>16,2246822519),((n^n>>>13)>>>0)/4294967296}function Fn(i,t,e,n,r){let s=i*e,a=t*n,o=Math.floor(s),l=Math.floor(a),c=dl(s-o),h=dl(a-l),u=(p,f)=>rr(((o+p)%e+e)%e,((l+f)%n+n)%n,r);return(u(0,0)*(1-c)+u(1,0)*c)*(1-h)+(u(0,1)*(1-c)+u(1,1)*c)*h}function sr(){let i=document.createElement("canvas");return i.width=i.height=Jt,i}var ws={timber:[.82,.0026,2,0],veneer:[.38,6e-4,.9,0],textile:[.88,8e-4,1.3,0],canvas:[.9,.0012,1.6,0],zinc:[.4,6e-4,1,.65],enamel:[.34,6e-4,1,.2],concrete:[.9,.0024,2.2,0],stone:[.88,.0028,2.4,0],glaze:[.18,5e-4,.75,.04],rubber:[.72,8e-4,1.15,0],bakelite:[.34,4e-4,.75,0],cabbage:[.32,9e-4,1.8,0],iron:[.62,.0018,2,.58]};function gm(i,t){let e=sr(),n=e.getContext("2d"),r=i.getContext("2d").getImageData(0,0,Jt,Jt).data,s=n.createImageData(Jt,Jt),a=s.data,o=(l,c)=>r[4*((c%Jt+Jt)%Jt*Jt+(l%Jt+Jt)%Jt)]/255;for(let l=0;l<Jt;l++)for(let c=0;c<Jt;c++){let h=o(c-1,l-1),u=o(c,l-1),p=o(c+1,l-1),f=o(c-1,l),_=o(c+1,l),d=o(c-1,l+1),v=o(c,l+1),m=o(c+1,l+1),g=p+2*_+m-(h+2*f+d),y=d+2*v+m-(h+2*u+p),M=-g*t,x=y*t,S=1,I=1/Math.hypot(M,x,S),L=4*(l*Jt+c);a[L]=Math.round((M*I*.5+.5)*255),a[L+1]=Math.round((x*I*.5+.5)*255),a[L+2]=Math.round((S*I*.5+.5)*255),a[L+3]=255}return n.putImageData(s,0,0),e}function _m(i){if(Bh.has(i))return Bh.get(i);let t=sr(),e=sr(),n=sr(),r=sr(),s=sr(),a=[t,e,n,r,s],o=a.map(p=>p.getContext("2d")),l=o.map(p=>p.createImageData(Jt,Jt)),c=Object.keys(ws).indexOf(i)+29;for(let p=0;p<Jt;p++)for(let f=0;f<Jt;f++){let _=f/Jt,d=p/Jt,v=rr(f,p,c),m=Fn(_,d,6,8,c),g=Fn(_,d,28,32,c+1),y=Fn(_,d,96,88,c+2),M=Fn(_,d,192,192,c+3),x=(m-.5)*.62+(g-.5)*.3+(y-.5)*.16+(M-.5)*.08,S=1-Math.min(1,Math.min(d,1-d)*15),I=1-Math.min(1,Math.min(_,1-_)*15),L=v-.5,A=1,F=.5,P=ws[i][0],C=0,O=153,H=126,Y=94,G=ws[i][3];if(i==="timber"||i==="veneer"){let K=i==="timber"?_:d,J=i==="timber"?d:_,B=.03*Math.sin(Xn*J)+.014*Math.sin(Xn*(2*J+K)),$=Math.exp(-((K-.4)**2/.012+(J-.43)**2/.009)),rt=Math.pow(.5+.5*Math.sin(Xn*(K*(i==="veneer"?14:18)+18*B+.95*$+.94*m)),3.5),E=ee((Fn(K+B,J,128,6,c)-.7)*4.2);i==="timber"?(A=1.04-rt*.2-E*.36+x*.52+L*.08,F=.46+.22*rt-.32*E+.12*y,C=ee((m-.54)*2.2+S*.22)*.58,[O,H,Y]=[122,126,82],P=ee(.76+.18*g-rt*.06)):(A=1.03-rt*.14-E*.08+x*.24+L*.04,F=.48+.12*rt-.06*E+.06*y,C=ee((Math.max(S,I)*.65+g*.55-.92)*2.6)*.55,[O,H,Y]=[206,166,112],P=ee(.38+.12*g+C*.22))}else if(i==="textile"||i==="canvas"){let K=i==="canvas"?1:1.25,J=.5+.5*Math.sin(f*Math.PI*.55*K),B=.5+.5*Math.cos(p*Math.PI*.55*K),$=(J-.5)*(B-.5)*2,rt=Math.sin(Xn*(3*_+.18*Math.sin(Xn*d)+m*.28));A=1.01+x*.3+$*.1+L*.04+rt*(i==="canvas"?.07:.04),F=.48+$*.3+.12*y+rt*.06,C=.14*m+.15*S,[O,H,Y]=i==="canvas"?[176,158,125]:[195,180,148],P=ee(P+.1*(g-.5))}else if(i==="glaze"){let K=Math.sin(Xn*(d*34+.08*Math.sin(Xn*_)+.14*g)),J=Fn(_,d,84,6,c+8);A=1.06+x*.46+K*.018+L*.04,C=ee((d-.66)*4.2)*ee((J*.48+y*.26+v*.26-.52)*6.5)*.55+ee((v+.34*y-1.26)*6)*.24,[O,H,Y]=[186,168,142],P=ee(.38+.22*g+.35*C),F=.48+K*.03+J*.06+C*.14}else if(i==="rubber"){let K=Math.pow(.5+.5*Math.sin(Xn*(d*48+m*1.4)),12)*ee((y-.45)*3),J=ee((d-.68)*2.4+g*.6-.28);A=1.01+x*.36+L*.1,C=.3*J+.24*S*g+.12*K,[O,H,Y]=[192,158,134],P=ee(.68+.22*g+.12*C),F=.48+.08*y+K*.06-.06*ee((.18-v)*4)}else if(i==="concrete"||i==="stone"){let K=ee((.24-v)*4.5)*(.5+.5*y),J=Fn(_,d,24,4,c+5);A=1.07+x*.74+L*.2-.24*K-(i==="concrete"?.1*ee((J-.6)*3):0),C=ee((g+.45*m-.86)*2.1)*.45,[O,H,Y]=i==="stone"?[108,112,72]:[132,120,94],F=.46+y*.2+.22*g-.34*K,P=ee(P+.1*(g-.5))}else if(i==="cabbage"){let K=Math.pow(.5+.5*Math.cos(Xn*(_*10+d*1.8+.28*m)),6),J=ee((g*.44+v*.34+m*.22-.57)*5);A=1.1+x*.46-.14*K,C=J*(.38+.58*(1-d)),[O,H,Y]=[164,42,16],F=.34+.34*K+.22*y+.22*J,P=ee(.18+.22*g-.08*J)}else{let K=i==="iron"?.58:i==="zinc"?.74:i==="enamel"?.76:.9,J=ee((.48*g+.34*y+.18*v+.36*Math.max(S,I*.5)-K)*6),B=Math.pow(.5+.5*Math.sin(Xn*(_*68+d*4+.34*m)),18)*ee((g-.55)*3);if(A=1.02+x*(i==="bakelite"?.12:i==="enamel"?.18:i==="zinc"?.22:.32)+L*.04-B*.05,[O,H,Y]=i==="bakelite"?[176,152,106]:i==="enamel"?[146,102,68]:[136,90,56],C=J*(i==="bakelite"?.22:.72),i==="enamel"){let rt=ee((Math.max(S,I*.6)+y*.5-.94)*4.5)*(1-J);G=ee(.14+rt*.86-J*.14),P=ee(P+.1*(g-.5)+J*.38-rt*.14)}else i==="zinc"||i==="iron"?(G=ee(ws[i][3]*(1-J*.76)+B*.2),P=ee(P+.12*(g-.5)+J*.34-B*.1)):P=ee(P+.1*(g-.5)+C*.24);F=.48+.08*y+C*.18-B*.12}let T=4*(p*Jt+f),X=l[0].data,lt=l[1].data,at=l[2].data,q=l[3].data,Z=l[4].data;X[T]=X[T+1]=X[T+2]=Math.round(Math.min(255,199*A)),X[T+3]=255,lt[T]=lt[T+1]=lt[T+2]=Math.round(255*ee(F)),lt[T+3]=255,at[T]=at[T+1]=at[T+2]=Math.round(255*ee(P)),at[T+3]=255,q[T]=O,q[T+1]=H,q[T+2]=Y,q[T+3]=Math.round(255*ee(C)),Z[T]=Z[T+1]=Z[T+2]=Math.round(255*ee(G)),Z[T+3]=255}if(o.forEach((p,f)=>p.putImageData(l[f],0,0)),["enamel","rubber","zinc","bakelite","veneer","iron"].includes(i)){let p=o[3],f=o[1],_=o[2],d=o[4],v=i==="rubber"?70:28;for(let m=0;m<v;m++){let g=rr(m,2,c)*Jt,y=rr(m,3,c)*Jt,M=3+Math.pow(rr(m,4,c),2.8)*24,x=(rr(m,5,c)-.5)*M*.55,S=(L,A,F)=>{L.strokeStyle=A,L.lineWidth=F,L.beginPath(),L.moveTo(g,y),L.quadraticCurveTo(g+M*.45,y+x*.7+1.2,g+M,y+x),L.stroke()},I=.5+rr(m,6,c)*.75;S(p,i==="rubber"?"rgba(220,185,160,.28)":i==="enamel"?"rgba(210,196,170,.24)":"rgba(199,181,150,.26)",I),S(f,"rgba(80,80,80,.28)",I),(i==="enamel"||i==="zinc"||i==="iron")&&(S(_,"rgba(95,95,95,.35)",I),S(d,"rgba(220,220,220,.50)",I))}}let h=gm(e,ws[i][2]),u={albedo:t,relief:e,gloss:n,pigment:r,metal:s,normal:h};return Bh.set(i,u),u}function As(i,t,e=!1){let n=new In(i);return n.colorSpace=e?ze:ii,n.anisotropy=8,n.wrapS=t?t.wrapS:ln,n.wrapT=t?t.wrapT:ln,t&&(n.repeat.copy(t.repeat),n.offset.copy(t.offset)),n}function Rt(i,t,{metalness:e,depth:n,flatShading:r,clearcoat:s,clearcoatRoughness:a,normalScale:o,age:l=0,fade:c=0}={}){let h=typeof i=="string"?new cn({color:i,flatShading:r??!1}):i,u=h;r!==void 0?u.flatShading=r:typeof i=="string"&&(u.flatShading=!1),(t==="glaze"||s!==void 0)&&(u=new Ne({color:h.color.clone(),map:h.map??null,side:h.side,flatShading:r??!1,transparent:h.transparent,opacity:h.opacity,depthWrite:h.depthWrite,metalness:t==="glaze"?.04:h.metalness??0,clearcoat:s??(t==="glaze"?.88:.45),clearcoatRoughness:a??(t==="glaze"?.13:.22),ior:1.52,envMapIntensity:t==="glaze"?1.35:1.15}));let p=u.map,f=_m(t),_=sr(),d=_.getContext("2d");d.fillStyle="#"+u.color.getHexString(),d.fillRect(0,0,Jt,Jt),p&&d.drawImage(p.image,0,0,Jt,Jt);let v=d.getImageData(0,0,Jt,Jt),m=f.albedo.getContext("2d").getImageData(0,0,Jt,Jt).data;for(let y=0;y<v.data.length;y+=4){let M=m[y]/199;v.data[y]=Math.min(255,v.data[y]*M),v.data[y+1]=Math.min(255,v.data[y+1]*M),v.data[y+2]=Math.min(255,v.data[y+2]*M)}if(d.putImageData(v,0,0),d.drawImage(f.pigment,0,0),l>0||c>0){let y=d.getImageData(0,0,Jt,Jt),M=y.data,x=ee(l),S=ee(c),I=["iron","zinc","enamel"].includes(t),L=t==="veneer"||t==="timber",A=t==="veneer"||I?[104,94,82]:L?[200,167,122]:[239,230,207],F=I||L||t==="bakelite";for(let P=0;P<Jt;P++)for(let C=0;C<Jt;C++){let O=(P*Jt+C)*4,H=C/Jt,Y=1-P/Jt,G=Fn(H,Y,18,12,67),T=1-ee(Math.min(H,1-H,Y,1-Y)*14),X=F?Fn(H,Y,36,24,67):0,lt=Fn(H,Y,8,8,71),at=F&&lt>.6?ee((X-1+x*(.06+.19*T))*28):0,q=.35*x*ee(1-Y/.2)*(.48+.52*G),Z=I?.3*x*ee((Fn(H,Y,56,3,92)-.6)*3):0,K=.299*M[O]+.587*M[O+1]+.114*M[O+2],J=S?1+.06*(2*G-1):1;for(let B=0;B<3;B++){let $=(M[O+B]*(1-S)+K*S)*J;$=$*(1-at)+A[B]*at,$*=1-q*(1-[107,90,67][B]/255),M[O+B]=$*(1-Z)+[138,75,42][B]*Z}}d.putImageData(y,0,0)}u.color.set(16777215),u.map=As(_,p,!0),u.bumpMap=As(f.relief,p),u.normalMap=As(f.normal,p);let g=o??(n?n*320:.65);return u.normalScale=new Mt(g,g),u.roughnessMap=As(f.gloss,p),u.roughness=1,u.bumpScale=n??ws[t][1],["enamel","zinc","iron"].includes(t)?(u.metalnessMap=As(f.metal,p),u.metalness=e??(t==="enamel"?.58:t==="zinc"?.75:.68)):e!==void 0&&(u.metalness=e),u.userData.surface=t,u}function pl(i){let t=sr(),e=t.getContext("2d"),n=e.createImageData(Jt,Jt),r=n.data;for(let o=0;o<Jt;o++)for(let l=0;l<Jt;l++){let c=o/(Jt-1),h=l/(Jt-1)*2-1,u=l/Jt,p=o/Jt,f=Fn(u,p,6,8,i+22),_=Fn(u,p,32,38,i),d=rr(l,o,i),v=Math.abs(h+.035*Math.sin(c*9+i)),m=dl(ee((c-.67)/.07)),g=Math.pow(.5+.5*Math.cos(Xn*(v*3.1-c*6+.34*f)),8),y=ee((v-.35+.24*dl(ee((c-.52)/.16)))*16),M=.5+.5*Math.sin(Xn*(h*3.2+c*1.4+.42*f)),x=y*ee((f*.38+_*.24+M*.2+.26)*2.4-.54);x*=1-m*(.78+.2*_);let S=x*ee((d+.42*_-1.08)*4.5),I=ee((c-.7)/.3),L=[239+(125+44*I-239)*m,230+(154+30*I-230)*m,204+(60+30*I-204)*m],A=[158+30*f,42+18*_,23+10*_],F=1-.15*M**5*(.24+.76*c),P=4*(o*Jt+l);for(let C=0;C<3;C++){let O=L[C]*(.88+.15*_+.11*g);r[P+C]=Math.min(255,(O*(1-x)+A[C]*x)*(1-.28*S)*F)}r[P+3]=255}e.putImageData(n,0,0);let s=As(t,null,!0),a=Rt(new cn({map:s,side:se,flatShading:!1}),"cabbage",{clearcoat:.35,clearcoatRoughness:.38,normalScale:.78});return s.dispose(),a}function lp(i={}){let{stage:t,parts:e,part:n,finish:r}=ye("mompe",i),s=i.proportions!=="metric",a=ep();a.wrapT=a.wrapS=ln,a.repeat.set(1.32,1.32);let o=Rt(St("#ffffff",{map:a,side:se,flatShading:!1}),"textile",{normalScale:.35,fade:.05});for(let $ of[o])$.onBeforeCompile=rt=>{rt.fragmentShader=rt.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  if(!gl_FrontFacing) diffuseColor.rgb*=.42;`)},$.customProgramCacheKey=()=>"mompe-inner-shade";let l=Rt(St("#cc2257",{side:se,flatShading:!1}),"textile",{normalScale:.42}),c=Rt("#9a7751","timber",{normalScale:.65,flatShading:!0,age:.55,fade:.16}),h=Rt("#c49f72","timber",{normalScale:.4}),u=Rt("#b39a6d","canvas",{normalScale:.55}),p=Rt("#9f937d","stone",{flatShading:!0,normalScale:.65}),f=St("#7e894c",{roughness:.82});for(let[$,rt]of[["L",-.64],["R",.64]]){let E=n("post"+$,t,rt),w=bt(E,.072,.088,1.6,c,0,.8,0,9),z=w.geometry.attributes.position;for(let R=0;R<z.count;R++){let V=z.getX(R),W=z.getZ(R),j=1+.08*Math.sin(4*Math.atan2(W,V)+z.getY(R)*3);z.setXYZ(R,V*j,z.getY(R),W*j)}w.geometry.computeVertexNormals();for(let R=0;R<5;R++){let V=R*2.4;Xt(E,.045,.064,.034,"#6f7a3c",.078*Math.sin(V),.07+R*.073,.078*Math.cos(V),7,4)}w.rotation.z=rt*.045,ve(w,.14);for(let[R,V,W]of[[.68,1,.018],[1.06,-1,.016]])Xt(E,W*2.1,W*1.8,W*2,"#7b5d40",V*.075,R,.012,10,6);let U=-rt*.045*.72;for(let R=0;R<3;R++){let V=fe(E,new fi(.082,.014,10,24),u,U,1.46+R*.024,0);V.rotation.x=Math.PI/2+(R-1)*.04}let b=Math.sign(rt);de(E,[[U+b*.065,1.48,.042],[U+b*.09,1.43,.056],[U+b*.104,1.35,.04]],.0095,u,10,7),de(E,[[U+b*.055,1.46,.052],[U+b*.075,1.4,.066],[U+b*.084,1.33,.058]],.008,u,10,7);for(let R=0;R<6;R++){let V=R*Pt/6+(rt<0?.2:.8),W=.092+R%2*.024,j=Xt(E,.078+R%3*.02,.048+R%2*.016,.07,p,W*Math.cos(V),.024,W*Math.sin(V),7,4);j.rotation.y=V}for(let R=0;R<7;R++){let V=R*.85+(rt<0?0:1.2),W=.074*Math.cos(V),j=.074*Math.sin(V);It(E,[W,.01,j],[W*1.45,.085+R%3*.026,j*1.45],.008,f,5,.001)}}let _=n("line",t,0,1.51),d=$=>-.133*(1-($/.67)**2);for(let $ of[0,Math.PI]){let rt=Array.from({length:101},(E,w)=>{let z=-.67+1.34*w/100,U=z*8*Pt+$;return[z,d(z)+.005*Math.cos(U),.005*Math.sin(U)]});de(_,rt,.006,u,120,5)}for(let $ of[-.42,.4]){let rt=d($);It(_,[$,rt,0],[$-.014,rt-.028,.006],.0024,u,4,6e-4),It(_,[$,rt,0],[$+.016,rt-.024,-.005],.0024,u,4,6e-4)}let v=s?.24:.202,m=d(v),g=n("pants",_,v,m),y=be(g,"waist",-v/(s?1.34:1),-.002);g.scale.set(s?1.34:1,s?1.36:1,1),e.pants.waist=y;let M=Rt(St("#f07d9f",{side:se}),"textile",{normalScale:.25}),x=Rt(St("#d65a82",{side:se,flatShading:!1}),"textile",{normalScale:.3,fade:.1}),S=St("#8e1640",{roughness:.9}),I=v/(s?1.34:1);function L($,rt=1){let E=$.geometry.attributes.position;for(let w=0;w<E.count;w++){let z=E.getX(w),U=E.getY(w),b=E.getZ(w),R=Math.atan2(z/.214,b/.09),V=1+.04*Math.cos(R*24)+.01*Math.sin(R*9),W=Math.exp(-(((Math.abs(z)-I)/.034)**2))*Ft((U+.034)/.036),j=1+.1*Math.cos(Math.PI*z/.43)**2;E.setXYZ(w,z*V,U+.003*Math.sin(R*12)*Ft((U+.02)/.024),b*V*rt*j*(1-.8*W))}return $.geometry.computeVertexNormals(),$}let A=L(Cr(y,[[-.054,.214,.092],[-.04,.22,.096],[-.022,.218,.094],[-.006,.219,.093],[.001,.214,.089],[.005,.208,.085]],l,48)),F=L(Cr(y,[[.005,.208,.085],[.001,.203,.081],[-.024,.2,.079],[-.05,.198,.078]],x,48)),P=L(Cr(y,[[-.043,.2235,.0975],[-.039,.2235,.0975]],S,48)),C=[],O=[],H=.89,Y=6,G=28,T=.4,X=($,rt,E)=>($+rt+Math.sqrt(($-rt)*($-rt)+E*E))/2;function lt($){let rt=Ft(($-.84)/.16),E=.204+.128*Ft($/.8)-.058*rt,w=-.004+.072*Ft(($-T)/.48)+.064*rt,z=(.09+.04*Math.sin(Math.PI*Math.min(1,$/.86)**.9))*(1-.46*rt);return{outer:E,inner:w,depth:z,gather:rt,square:1-Ft(($-T+.06)/.3)}}let at=lt(1),q=(at.outer+at.inner)/2;for(let[$,rt]of[["L",-1],["R",1]]){let U=function(b,R){let{outer:V,inner:W,depth:j,gather:tt,square:Q}=lt(b),ht=rt*Math.sin(R),et=Math.cos(R),nt=ht>0,st=Math.cos(7*R+2*b+rt*.6),pt=(.1*(1-Ft(b/.26))+.12*tt+.035)*st*(nt?1:.5),wt=(V+W)/2,yt=(V-W)/2,dt=nt?1:.28+.72*(1-Q),vt=Math.sign(ht)*Math.abs(ht)**dt,ut=Math.sign(et)*Math.abs(et)**(nt?1:dt),Tt=wt+yt*vt*(1+pt*.35);nt||(Tt=-X(-Tt,-W,.01*(1-Q)+.002));let Et=j*ut*(1+pt*.5),Gt=.008*Math.sin(6*R+b*7+rt)*Math.sin(Math.PI*b),gt=-.044-H*b+Gt,zt=nt?0:Math.max(0,1-Math.abs(et)/.5);if(zt>0&&b<T){let Ot=Math.min(1,(T-b)/.08);gt+=(-.044-H*T-gt)*Math.min(1,zt/.45)*Ot;let Qt=Math.sign(et)*.9*j*(1-Math.max(0,(zt-.45)/.55));Et+=(Qt-Et)*Ot}return[rt*Tt,gt,Et]},E=[],w=[],z=y;for(let b=0;b<Y;b++){let R=rt*.15,V=be(z,"leg"+$+b,b?0:R,b?-H/Y:-.044,0),W=[],j=[],tt=[];for(let et=0;et<4;et++){let nt=(b+et/3)/Y;for(let st=0;st<=G;st++){let pt=Math.PI+st*Pt/G,[wt,yt,dt]=U(nt,pt);if(W.push(wt-R,yt+.044+b*H/Y,dt),j.push(.5+wt/.52+.035*Math.sin(2*pt),1+yt/.56),et&&st){let vt=et*(G+1)+st;tt.push(vt-G-2,vt,vt-G-1,vt-G-2,vt-1,vt)}}}let Q=new re;Q.setIndex(tt),Q.setAttribute("position",new Ut(W,3)),Q.setAttribute("uv",new Ut(j,2)),Q.computeVertexNormals();let ht=fe(V,Q,o);if(w.push(ht),ht.frustumCulled=!1,b===Y-1){let et=Cr(V,[[0,.078,.054],[-.025,.082,.057],[-.05,.078,.054]],l,48);et.position.set(rt*q-R,-H/Y+.018,0);let nt=et.geometry.attributes.position;for(let pt=0;pt<nt.count;pt++){let wt=Math.atan2(nt.getX(pt),nt.getZ(pt)),yt=1+.055*Math.cos(wt*22);nt.setXYZ(pt,nt.getX(pt)*yt,nt.getY(pt),nt.getZ(pt)*yt)}et.geometry.computeVertexNormals();let st=bt(V,.071,.067,.03,M,rt*q-R,-H/Y+.002,0,20);st.scale.z=.7}E.push(V),z=V}g["leg"+$]=E,C.push(E),O.push(w)}let Z=[];for(let[$,rt]of[["L",-v],["R",v]]){let E=n("pin"+$,_,rt,m,0);for(let z of[-.009,.009]){let U=be(E,"jaw",0,.026,0);$==="L"&&Z.push(U);let b=Dt(U,.03,.122,.016,.003,h,0,-.001,z,2);b.rotation.x=z*7.5,we(U,.026,.016,.004,"#8f6e49",0,-.042,z*.45)}let w=bt(E,.012,.012,.036,"#7a7368",0,.026,.002,14);w.rotation.z=Math.PI/2;for(let z of[-.017,.017])pe(E,.012,.0025,"#635d53",z,.026,.002,16,6).rotation.y=Math.PI/2,de(E,[[z,.034,.008],[z,.016,.014],[z,-.002,.01]],.0022,"#635d53",8,5)}function K($){return Ue(_t($,.12,.32))*(1-Ft(_t($,.4,.64)))}let J=[.16,.22,.28,.32,.35,.38],B=O.map($=>$[0].geometry.attributes.position.array.slice(0,3*(G+1)));return r(2.5,($,rt,E,w)=>{let z=K(rt)-.07*jt(_t(rt,0,.12)),U=Ue(_t(rt,.24,.34))*(1-Ft(_t(rt,.6,.83))),b=w*Math.min(1,$*3);_.rotation.x=.12*z+.02*b*Ie($,.58),g.rotation.z=.49*U,C.forEach((W,j)=>W.forEach((tt,Q)=>{let ht=rt-.06*Q,et=K(ht)-.07*jt(_t(ht,0,.12));tt.rotation.x=J[Q]*et+(.05+.04*Q)*et*Ie(rt*2.5-Q*.09,3)+.018*b*Ie($-Q*.12+j*.7,.57)}));let R=new N;O.forEach((W,j)=>{let tt=W[0].geometry.attributes.position,Q=C[j][0].quaternion.clone().invert();for(let ht=0;ht<=G;ht++)R.fromArray(B[j],3*ht).applyQuaternion(Q),tt.setXYZ(ht,R.x,R.y,R.z);for(let ht=0;ht<W.length-1;ht++){let et=W[ht].geometry.attributes.position,nt=W[ht+1].geometry.attributes.position,st=C[j][ht+1];st.updateMatrix();for(let pt=0;pt<=G;pt++)R.fromBufferAttribute(nt,pt).applyMatrix4(st.matrix),et.setXYZ(3*(G+1)+pt,R.x,R.y,R.z);et.needsUpdate=!0,W[ht].geometry.computeVertexNormals(),W[ht].geometry.computeBoundingSphere()}}),e.pinL.position.y=m+.06*U,e.pinL.rotation.z=.6*U;let V=.1*jt(_t(rt,.83,.862));e.pinL.scale.set(1+V/2,1-V,1+V/2),Z.forEach((W,j)=>W.rotation.x=(j?1:-1)*.35*U)})}function cp(i={}){let{stage:t,parts:e,part:n,finish:r}=ye("walker-cart",i),s=n("body",t,0,.155),a=Rt("#a9a8a0","zinc",{age:.6,fade:.16,metalness:.46,normalScale:.3}),o=Rt("#8f8e86","iron",{age:.6,metalness:.5,normalScale:.35}),l=Rt("#433f3a","rubber",{normalScale:.4}),c=Rt("#855e42","rubber",{normalScale:.35}),h=Rt("#ad905e","zinc",{metalness:.65,normalScale:.25});function u(B,$,rt,E,w,z,U,b){let R=Math.min(.028,rt*.42),V=new Ze,W=$/2-R,j=E/2-R;V.moveTo(-W+R,-j),V.lineTo(W-R,-j),V.quadraticCurveTo(W,-j,W,-j+R),V.lineTo(W,j-R),V.quadraticCurveTo(W,j,W-R,j),V.lineTo(-W+R,j),V.quadraticCurveTo(-W,j,-W,j-R),V.lineTo(-W,-j+R),V.quadraticCurveTo(-W,-j,-W+R,-j);let tt=new $e(V,{depth:Math.max(.004,rt-2*R),bevelEnabled:!0,bevelSize:R,bevelThickness:R,bevelSegments:4,curveSegments:6});tt.rotateX(-Math.PI/2),tt.translate(0,-rt/2+R,0),tt.computeVertexNormals();let Q=tt.attributes.uv,ht=tt.attributes.position;for(let nt=0;nt<ht.count;nt++)Q.setXY(nt,ht.getX(nt)/$+.5+.08*ht.getY(nt)/rt,.5+ht.getZ(nt)/E);let et=new Wt(tt,b);return et.position.set(w,z,U),et.name=B.name+"-upholstery",et.castShadow=et.receiveShadow=!0,B.add(et),et}let p=ue((B,$)=>{B.fillStyle="#34426b",B.fillRect(0,0,$,$);let rt=$/256;for(let[E,w,z,U]of[[60,82,34,.18],[180,162,36,1.05],[220,44,24,.75],[46,214,28,1.45]]){B.save(),B.translate(E*rt,w*rt),B.rotate(U);let b=1.2*z*rt;B.strokeStyle="#7a8656",B.lineWidth=3.2*rt,B.beginPath(),B.moveTo(0,0),B.quadraticCurveTo(b*.65,b*.65,b*1.15,b*1.05),B.stroke(),B.fillStyle="#7c8856",B.beginPath(),B.ellipse(b*.92,b*.74,13*rt,31*rt,-.75,0,Pt),B.fill(),B.beginPath(),B.ellipse(b*.45,b*1.04,12*rt,26*rt,.35,0,Pt),B.fill(),B.fillStyle="#b9ab8a";for(let R=0;R<5;R++)B.rotate(Pt/5),B.beginPath(),B.ellipse(0,-b*.5,b*.42,b*.48,0,0,Pt),B.fill();B.fillStyle="#8d8063",B.beginPath(),B.arc(0,0,6.2*rt,0,Pt),B.fill(),B.restore()}},512),f=Rt(St("#ffffff",{map:p}),"canvas",{normalScale:.42,fade:.2}),_=Rt("#2b334f","canvas",{normalScale:.35});for(let B of[-.188,.206])Dt(s,.472,.258,.018,.006,f,0,.167,B,2);for(let B of[-.228,.228])Dt(s,.018,.258,.396,.006,f,B,.167,.009,2);we(s,.462,.018,.402,_,0,.042,.009),we(s,.438,.01,.378,"#3a415b",0,.052,.009);let d=n("basketContents",s,0,.058,.009),v=Rt("#8da356","cabbage",{normalScale:.55});Xt(d,.18,.13,.15,v,-.09,.075,-.06,14,10);let m=bt(d,.04,.034,.18,"#ece5ce",.08,.055,-.08,16);m.rotation.z=1.18,m.rotation.y=.3;let g=bt(d,.04,.028,.045,"#7da350",.015,.082,-.06,14);g.rotation.z=1.18,g.rotation.y=.3,Dt(d,.16,.09,.13,.01,Rt("#b99768","canvas",{normalScale:.6}),.09,.05,.07,2),Dt(d,.15,.055,.12,.014,Rt("#8f4a53","textile",{normalScale:.5}),-.08,.035,.09,2);let y=new Ne({color:"#c43928",roughness:.28,clearcoat:.55}),M=new Ne({color:"#df6d26",roughness:.32,clearcoat:.45});Xt(d,.075,.072,.075,y,-.08,.09,.09,12,8),Xt(d,.072,.07,.072,y,-.01,.085,.11,12,8),Xt(d,.068,.056,.068,M,.07,.105,.06,12,8);for(let B of[-.24,.24]){let $=Dt(s,.018,.142,.235,.007,f,B,.146,.015,2);$.rotation.z=Math.sign(B)*.05,de(s,[[B,.215,-.105],[B+.006*Math.sign(B),.211,0],[B,.215,.135]],.006,f,10,6)}let x=n("lid",s,0,.304,-.194);u(x,.496,.062,.436,0,0,.212,f),Dt(x,.44,.012,.38,.003,_,0,-.027,.212,1),It(x,[-.2,-.028,.025],[.2,-.028,.025],.009,o,10),Dt(x,.046,.078,.016,.004,c,0,-.022,.432,2),bt(x,.01,.01,.01,h,0,-.038,.441,14).rotation.x=Math.PI/2;for(let B of[-.248,.248])It(s,[B,0,.218],[B,.592,-.198],.0145,a,12),It(s,[B,0,-.22],[B,.246,.174],.0135,a,12),Dt(s,.028,.028,.028,.004,o,B,.244,.172,2),It(s,[B,.018,-.252],[B,.018,.244],.0145,a,12),Dt(s,.034,.034,.034,.005,o,B,.018,.22,2),Dt(s,.032,.032,.032,.005,o,B,.018,-.216,2);for(let B of[-.21,.228])It(s,[-.248,.034,B],[.248,.034,B],.0145,a,12);let S=n("handle",s);de(S,[[-.248,.018,-.216],[-.242,.31,-.135],[-.236,.645,-.238],[-.19,.69,-.245],[0,.69,-.245],[.19,.69,-.245],[.236,.645,-.238],[.242,.31,-.135],[.248,.018,-.216]],.0165,a,44,12);for(let B of[-.108,.108])It(S,[B-.088,.69,-.245],[B+.088,.69,-.245],.025,l,16),pe(S,.025,.003,l,B-.086,.69,-.245,16,8).rotation.y=Math.PI/2,pe(S,.025,.003,l,B+.086,.69,-.245,16,8).rotation.y=Math.PI/2;let I=u(S,.416,.172,.05,0,.498,-.174,f);I.rotation.x=-.16;for(let B of[-.222,.222]){Dt(S,.038,.092,.048,.006,o,B,.492,-.186,2);let $=bt(S,.012,.012,.014,o,B*1.08,.492,-.186,8);$.rotation.z=Math.PI/2}let L=Rt("#79786f","textile");for(let B of[-1,1])de(s,[[B*.232,.043,.202],[B*.236,.102,.208],[B*.236,.268,.208],[B*.228,.292,.203]],.004,L,10,6);let A=Rt("#6a655c","rubber",{age:.32}),F=[];for(let[B,$,rt,E]of[["FL",-.244,.224,!0],["FR",.244,.224,!0],["BL",-.248,-.214,!1],["BR",.248,-.214,!1]]){let w=E?.08:.105,z=n("wheel"+B,t,$,w,rt),U=be(z,"spin");if(z.spin=U,E){bt(z,.026,.026,.022,o,0,.095,-.018,16);for(let W of[-1,1])It(z,[W*.028,0,0],[W*.024,.086,-.018],.0095,a,8);Dt(z,.064,.015,.034,.004,a,0,.085,-.018,2)}else for(let W of[-1,1])It(z,[W*.027,0,0],[W*.023,.082,0],.0095,a,8);let b=bt(U,w,w,E?.044:.05,A,0,0,0,28);b.material=[A,l,l],b.rotation.z=Math.PI/2;let R=bt(U,w*.56,w*.56,E?.048:.054,"#635f56",0,0,0,20);R.rotation.z=Math.PI/2,bt(U,.019,.019,E?.056:.062,h,0,0,0,14).rotation.z=Math.PI/2;let V=E?4:5;for(let W=0;W<V;W++){let j=W*Pt/V;for(let tt of[-1,1])It(U,[tt*.025,0,0],[tt*.025,w*.56*Math.cos(j),w*.56*Math.sin(j)],.0058,"#7f796d",6)}F.push({swivel:z,R:w})}let P=n("bundle",x,0,.03,.215),C=ue((B,$)=>{B.fillStyle="#b08f63",B.fillRect(0,0,$,$),B.fillStyle="#6f6a3a";for(let rt=0;rt<$;rt+=$/7)B.fillRect(rt,0,3,$),B.fillRect(0,rt,$,3),B.fillRect(rt+7,0,1,$),B.fillRect(0,rt+7,$,1);B.fillStyle="rgba(155,134,98,.18)";for(let rt=0;rt<$;rt+=4)B.fillRect(0,rt,$,1.3)},512);C.center.set(.5,.5),C.rotation=.36;let O=Rt(St("#ffffff",{map:C}),"canvas",{normalScale:.35,flatShading:!0,fade:.16}),H=i.proportions==="metric"?.345:.365,Y=Xt(P,H,.19,.278,O,0,.084,0,14,9),G=Y.geometry.attributes.position;for(let B=0;B<G.count;B++){let $=G.getX(B),rt=G.getY(B),E=G.getZ(B),w=Math.atan2(E,$),U=1+(.1*Math.cos(7*w+rt*2.8)+.045*Math.sin(11*w))*(.42+.58*rt)+.075*Math.sin($*17+rt*11+E*5);G.setXYZ(B,$*U,rt*(1-.08*Math.max(0,rt)),E*U)}Y.geometry.computeVertexNormals();let T=Xt(P,.076,.052,.068,O,0,.165,.004,16,10);T.rotation.y=.22;for(let B of[-1,1]){let $=Xt(P,.09,.024,.07,O,B*.051,.17,-.01,18,10);$.rotation.z=B*.16,$.rotation.y=-B*.34,$.rotation.x=-.08,de(P,[[B*.018,.142,.016],[B*.062,.122,.052],[B*.104,.088,.076]],.008,O,10,6)}let X=e.onions=[],lt=St("#f3efd8",{roughness:.58}),at=St("#e8e7c5",{roughness:.55}),q=St("#8fb053",{roughness:.5}),Z=St("#486830",{roughness:.48}),K=St("#d8ceb0",{roughness:.75});for(let B=0;B<3;B++){let $=be(P,"onion"+B,.009,.159,.012-B*.012),rt=[0,0,0],E=Xt($,.03,.024,.024,lt,rt[0],rt[1],rt[2],12,8);E.rotation.z=.45;for(let U=0;U<7;U++){let b=U*Pt/7,R=.0075;de($,[[rt[0]-.008,rt[1]-.004,rt[2]],[rt[0]-.026,rt[1]-.012+.006*Math.sin(b),rt[2]+R*Math.cos(b)],[rt[0]-.044,rt[1]-.022+.008*Math.cos(b),rt[2]+R*1.3*Math.sin(b)]],.0014,K,6,5)}let w=[.065,.034,-.005],z=[.105,.054,-.008];It($,rt,w,.0105,at,12,.0115),It($,w,z,.01,q,12,.0105);for(let U=0;U<3;U++){let b=(U-1)*.012,R=(U-1)*.013,V=[.225+B*.012+U*.008,.105+B*.018+b,-.018+R];It($,z,V,.0095,Z,10,.004),Xt($,.005,.006,.006,"#2d421d",V[0],V[1],V[2],6,4)}X.push($)}function J(B){return B<.1?B*B/(2*.1*(1-.1)):B>1-.1?1-(1-B)**2/(2*.1*(1-.1)):(B-.1/2)/(1-.1)}return r(2,(B,$)=>{let rt=-.03*Ft(_t($,0,.1))+1.03*Es(_t($,.1,.4))-J(_t($,.7,.95)),E=Ue(_t($,.4,.43))*(1-Ft(_t($,.45,.57))),w=jt(_t($,.22,.31))+.55*jt(_t($,.31,.4)),z=.025*w,U=-.248;t.rotation.order="ZXY",t.rotation.z=z,t.rotation.x=.08*E;let b=t.rotation.x,R=.224,V=R*Math.sin(b);t.position.set(U*(1-Math.cos(z))-V*Math.sin(z),-U*Math.sin(z)+V*Math.cos(z)+.008*w,rt+R*(1-Math.cos(b)));let W=_t($,.43,.69);F.forEach(({swivel:Q,R:ht},et)=>{Q.spin.rotation.x=rt/ht,et<2&&(Q.rotation.y=(et?1:-1)*.25*Ue(_t($,.4,.43))*yn(W,3,4)*(1-Ft(W)))});let j=Ue(_t($,.4,.44))*(1-Ft(_t($,.44,.51)));x.rotation.x=-.45*j-.12*jt(_t($,.51,.57))-.04*jt(_t($,.57,.62)),d.rotation.z=.035*w;let tt=Ue(_t($,.4,.43))*yn(W,2.5,4)*(1-Ft(W));X.forEach(Q=>{Q.rotation.y=-.9*tt})})}function zh(i,t=1){let n=document.createElement("canvas");n.width=n.height=512;let r=n.getContext("2d"),s=r.createImageData(512,512),a=s.data,o=h=>Math.max(0,Math.min(1,h));for(let h=0;h<512;h++)for(let u=0;u<512;u++){let p=h/511,f=u/511*2-1,_=Math.sin(p*18+f*5+i)*.5+.5,d=o(1-Math.abs(f)/(.66-.36*p)),v=o((p-.16)*1.5)*o(Math.abs(f)*1.35+.24*_-.36)*1.45,m=o((p-.35)*2)*(1-d*.62),g=245-10*m+5*d,y=234-14*m*t+8*d,M=182-72*m*t+30*d,x=156+32*_,S=24+16*_,I=10,L=Math.min(.9,v*(.95-.25*t)),A=1-.15*Math.pow(Math.sin(f*15+p*10+i)*.5+.5,4),F=4*(h*512+u);a[F]=Math.min(255,(g*(1-L)+x*L)*A),a[F+1]=Math.min(255,(y*(1-L)+S*L)*A),a[F+2]=Math.min(255,(M*(1-L)+I*L)*A),a[F+3]=255}r.putImageData(s,0,0);let l=new In(n);l.colorSpace=ze;let c=Rt(new cn({map:l,side:se,flatShading:!1}),"cabbage",{clearcoat:.55,clearcoatRoughness:.22,normalScale:.52});return l.dispose(),c}function hp(i={}){let{root:t,stage:e,parts:n,part:r,finish:s}=ye("kimchi",i),a=r("core",e,0,.029),o=n.leaves=[];i.proportions!=="metric"&&a.scale.set(1,1.03,1.02);let l=St("#efe3bd",{roughness:.4}),c=St("#f5e59c",{roughness:.34,side:se}),h=new Ne({color:"#a61b0a",roughness:.45,clearcoat:.35,clearcoatRoughness:.14}),u=new Ne({color:"#eab082",roughness:.28,clearcoat:.55}),p=new Ne({color:"#43642a",roughness:.34,clearcoat:.42}),f=St("#f2e6c8",{roughness:.45}),_=St("#e6cfa0",{roughness:.5}),d=be(a,"innerCore",.015,0,0),v=bt(d,.011,.034,.16,l,.085,0,0,18);v.rotation.z=-Math.PI/2,Xt(d,.135,.046,.048,c,.125,0,0,18,10),Xt(a,.052,.056,.058,"#dfd0ac",.027,0,0,18,10);let m=Xt(a,.012,.049,.051,"#cbb58b",.007,0,0,18,8);m.rotation.x=.18;let g=ue((q,Z)=>{let K=Z/256;q.fillStyle="#cba66f",q.fillRect(0,0,Z,Z);for(let J=0;J<10;J++){q.beginPath();for(let B=0;B<=80;B++){let $=B*Pt/80,rt=Z*(.1+J*.038+.014*Math.sin(5*$+J)+.008*Math.sin(11*$)),E=Z*.5+rt*Math.cos($),w=Z*.5+rt*Math.sin($);B?q.lineTo(E,w):q.moveTo(E,w)}q.strokeStyle=J%3?"rgba(155,104,54,.48)":"rgba(242,218,168,.84)",q.lineWidth=(1.8+J%3)*K,q.stroke()}for(let J=0;J<2400;J++){let B=J*197%2411/2411*Z,$=(J*603+J*J*19)%2411/2411*Z;q.fillStyle=J%4?"rgba(242,214,158,.45)":"rgba(128,84,38,.42)",q.fillRect(B,$,1.5*K,2*K)}},512),y=fe(a,new Ji(1,24),St("#ffffff",{map:g}),.0012,0,0);y.rotation.y=-Math.PI/2,y.scale.set(.025,.024,1);let M=zh(1,1.15),x=[zh(3,.95),zh(9,.85)],S=[pl(7),pl(11),pl(15)],I=[],L=[];function A(q,Z,K,J,B,$,rt,E,w=0){for(let z=0;z<Z;z++){let Q=function(st,pt){let wt=Math.sin(st*Math.PI*.8)+.1*Math.pow(st,2),yt=V?Ft((st-.7)/.3):0,vt=.004*Math.max(0,1-Math.abs(pt)/.2)+.3*R*Math.sin(.25)*yt+(1+.15*yt)*(.026+.046*wt)*J*(1-w*Math.pow(st,3)),ut=b+pt*(.54+.44*Math.sin(st*2.1))+.2*Math.sin(st*3+z)*st,Tt=J<.9?.55:1,Et=((.0014+.0075*st*st)*Math.sin(st*22+z*1.3+pt*4)*Math.pow(Math.abs(pt),1.3)+.0018*Math.sin(pt*9+st*14+z))*Tt;return[R*st-.01*Math.pow(Math.abs(pt),2)+.006*Math.cos(pt*6+z)*st*st,Math.max(-.027,(vt+Et)*Math.cos(ut)+.04*Math.sin(Math.PI*st*.88)+.003*Math.sin(st*5+z)),(vt+Et)*Math.sin(ut)]},U=be(a,q+z,.015,0,0);E.push(U);let b=z*Pt/Z+B,R=K+.014*Math.sin(z*7.3),V=q==="leaf";I.push({leaf:U,a:b,spread:J*.45});let W=[],j=[],tt=[];V&&Math.cos(b)>-.3&&L.push({leaf:U,point:new N(...Q(.8,.38))});let ht=16,et=10;for(let st=0;st<=ht;st++)for(let pt=0;pt<=et;pt++){let wt=st/ht,yt=(pt-et/2)/(et/2);if(W.push(...Q(wt,yt)),tt.push(pt/et,1-wt),st&&pt){let dt=st*(et+1)+pt;j.push(dt-et-2,dt-et-1,dt,dt-et-2,dt,dt-1)}}let nt=new re;nt.setAttribute("uv",new Ut(tt,2)),nt.setIndex(j),nt.setAttribute("position",new Ut(W,3)),nt.computeVertexNormals(),fe(U,nt,$[z%$.length]);for(let st=0;st<rt;st++){let pt=.26+st/Math.max(1,rt)*.56,wt=(st%2?1:-1)*(.12+st%3*.17),yt=Q(pt,wt),dt=Q(Math.min(.95,pt+.13),wt*.72),vt=Xt(U,.048,.011,.024,h,(yt[0]+dt[0])*.5,yt[1]*.89,yt[2]*.89,7,5);if(vt.rotation.x=b,st%2===0){let ut=dt[0]-yt[0],Tt=(dt[1]-yt[1])*.9,Et=(dt[2]-yt[2])*.9,Gt=Dt(U,Math.hypot(ut,Tt,Et),.005,.006,.001,u,(yt[0]+dt[0])*.5,yt[1]*.9,yt[2]*.9,1);Gt.rotation.z=Math.atan2(Tt,ut),Gt.rotation.y=-Math.atan2(Et,ut)}else It(U,[yt[0],yt[1]*.89,yt[2]*.89],[yt[0]+.022,yt[1]*.89,yt[2]*.89],.0034,p,6),Xt(U,.0048,.0036,.0045,f,yt[0]+.009,yt[1]*.88,yt[2]*.88,5,3);Xt(U,.0028,.0018,.0026,_,dt[0],dt[1]*.89,dt[2]*.89,4,3)}}}let F=n.budLeaves=[];A("budLeaf",5,.175,.34,.4,[M],1,F,.25);let P=n.heartLeaves=[];A("heartLeaf",7,.238,.56,.24,x,2,P,.12);let C=n.midLeaves=[];A("midLeaf",9,.278,.74,.18,x,4,C,.06),A("leaf",10,.314,1.07,0,S,4,o,0);let O=r("seasoningBits",a);for(let q=0;q<24;q++){let Z=q*2.38,K=.22+.64*(q*13%23)/23,J=.028+.045*Math.sin(K*Math.PI*.86)-.01*K*K,B=Math.max(-.02,.04*Math.sin(Math.PI*K*.88)+J*Math.cos(Z)),$=J*Math.sin(Z);if(q%4===0)It(O,[K*.31+.016,B,$],[K*.31+.038,B+.004,$+.005],.0034,p,6);else if(q%4===2){let rt=Dt(O,.034,.0055,.0065,.0012,u,K*.31+.026,B*1.01,$*1.01,1);rt.rotation.y=-Z*.25,rt.rotation.z=.15*Math.cos(Z)}else Xt(O,.0065,.0045,.0055,h,K*.31+.02,B*1.02,$*1.02,6,4)}let H=St("#6e2a14",{roughness:.72,transparent:!0,opacity:.6,depthWrite:!1});for(let[q,Z,K]of[[.025,.04,.036],[.072,-.043,.044],[-.01,-.012,.032]]){let J=bt(e,K,K,.002,H,q,.001,Z,18),B=J.geometry.attributes.position;for(let $=0;$<B.count;$++){let rt=B.getX($),E=B.getZ($),w=Math.atan2(E,rt),z=.93+.12*Math.cos(3*w+K*90)+.05*Math.sin(5*w);B.setXYZ($,rt*z,B.getY($),E*z)}J.geometry.computeVertexNormals(),J.scale.z=.7}let Y=1.6,G=9.8;function T(q){if(q<.15)return-.3*Ft(_t(q,0,.15));if(q<.55)return-.3+1.9*Ue(_t(q,.15,.55));let Z=_t(q,.55,.95);return 1.6*yn(Z,3,5)*(1-Ft(Z))}function X(q){a.rotation.y=T(q);let Z=Ue(_t(q,.16,.54))*(1-Ft(_t(q,.54,.9)));for(let{leaf:K,a:J,spread:B}of I){let $=Math.cos(J),rt=Math.sin(J),E=Z*B*($<0?.2:1);K.rotation.z=E*Math.max(0,$),K.rotation.y=-E*($<0&&Math.abs(rt)<.25?.35:rt)}}let lt=Array.from({length:14},(q,Z)=>{let K=be(e,"flake"+Z,0,.003,0),J=h.clone();return J.transparent=!0,J.depthWrite=!1,Xt(K,.0085,.0045,.007,J,0,0,0,7,4),K.visible=!1,{g:K,material:J,onset:.21+Z*.009,fadeEnd:.9+Z*.0036}}),at=s(Y,(q,Z)=>{X(Z);for(let K of lt){let{g:J,material:B,onset:$,fadeEnd:rt,origin:E,velocity:w,impact:z,rebound:U}=K;if(J.visible=!!E&&Z>=$&&Z<rt,B.opacity=J.visible?1-Ft(_t(Z,.85,rt)):0,!J.visible)continue;let b=(Z-$)*Y,R=Math.max(0,b-z),V=Math.min(R,2*U/G),j=Math.min(b,z)+.28*V;J.position.copy(E).addScaledVector(w,j);let Q=R>0&&V>=2*U/G?1:0;J.scale.set(1+.35*Q,1-.68*Q,1+.35*Q),J.position.y=R>0?.00225*J.scale.y+U*V-.5*G*V**2:E.y+w.y*b-.5*G*b**2}});return lt.forEach((q,Z)=>{let{point:K,leaf:J}=L[Z%L.length];function B(E){return X(E),t.updateMatrixWorld(!0),e.worldToLocal(K.clone().applyMatrix4(J.matrixWorld))}let $=1e-4;q.origin=B(q.onset),q.velocity=B(q.onset+$).sub(q.origin).divideScalar($*Y),q.velocity.y+=.56+.08*(Z%4);let rt=q.velocity.y;q.impact=(rt+Math.sqrt(rt*rt+2*G*(q.origin.y-.00225)))/G,q.rebound=.28*(G*q.impact-rt)}),at.update(0),at}function up(i={}){let{stage:t,part:e,finish:n}=ye("tiller",i),r=Rt("#4d7344","enamel",{age:.7,fade:.18,flatShading:!0,metalness:.36,normalScale:.35}),s=Rt("#7d7768","iron",{metalness:.55,normalScale:.42}),a=Rt("#685942","rubber",{age:.7,normalScale:.36}),o=Rt("#433c32","rubber",{normalScale:.34}),l=Rt("#8f6142","iron",{metalness:.3,normalScale:.45}),c=i.proportions!=="metric",h=e("chassis",t,0,c?.345:.325);ve(Dt(h,.35,.13,.7,.014,r,0,.055,.28,2),.14);let u=Xt(h,.37,.32,.48,"#5f6b4a",0,.04,.07,16,8);It(h,[-.36,0,0],[.36,0,0],.058,s,16);for(let G of[-.15,.15])It(h,[G,-.005,.58],[G,.01,.72],.017,s,10);de(h,[[-.15,.006,.705],[-.12,-.052,.725],[.12,-.052,.725],[.15,.006,.705]],.016,s,12,8);let p=e("engine",h,0,c?.28:.19,c?.46:.6);c&&p.scale.set(1.22,1.25,1.12),ve(Dt(p,.34,.27,.41,.015,o,0,.075,.02,2),.12),Dt(p,.356,.217,.383,.004,"#2b2822",0,.071,.01,1);for(let G=0;G<6;G++)Dt(p,.4,.014,.39,.004,s,0,-.024+G*.036,.01,1);let f=Dt(p,.4,.145,.44,.032,r,0,.272,.012,3);ve(f,.12),bt(p,.056,.064,.026,s,0,.356,.05,8),Dt(p,.22,.085,.17,.014,s,0,.296,-.12,2);let _=e("radiator",p,0,.12,.305);ve(Dt(_,.4,.375,.2,.016,r,0,0,0,3),.1),bt(_,.05,.05,.04,s,0,.201,0,12),Dt(_,.365,.325,.022,.005,s,0,-.006,.098,2),we(_,.325,.285,.016,"#2b2822",0,-.006,.1),bt(_,.115,.115,.014,"#1c1a16",0,-.006,.104,20).rotation.x=Math.PI/2;for(let G=0;G<8;G++)we(_,.01,.282,.01,s,(G-3.5)*.041,-.006,.112);for(let G=0;G<9;G++)we(_,.32,.009,.008,"#7b7160",0,(G-4)*.032,.114);for(let G of[-.162,.162])for(let T of[-.148,.148])bt(_,.01,.01,.012,s,G,T,.11,6).rotation.x=Math.PI/2;let d=e("flywheel",p,.295,.068,.045);d.rotation.y=Math.PI/2,pe(d,.25,.028,s,0,0,0,32,10);for(let G=0;G<6;G++){let T=G*Pt/6;It(d,[0,0,0],[.244*Math.cos(T),.244*Math.sin(T),0],.018,s,8,.013)}bt(d,.06,.06,.074,l,0,0,0,16).rotation.x=Math.PI/2,bt(d,.028,.028,.092,s,0,0,0,6).rotation.x=Math.PI/2;let v=e("belt",p,d.position.x,d.position.y,d.position.z),m=(.075-p.position.z)/p.scale.z-d.position.z,g=.25*.9,y=.086,M=.12,x=Math.hypot(M,m),S=Math.atan2(M,-m),I=Math.asin((g-y)/x),L=bt(v,y,y,.07,s,.031,M,m,18);L.rotation.z=Math.PI/2;let A=pe(v,g,.011,s,.036,0,0,36,6);A.rotation.y=Math.PI/2;for(let G of[.033,.055]){let T=[];for(let[at,q,Z,K,J]of[[0,0,g,S-I,Math.PI+S+I],[M,m,y,Math.PI+S+I,Pt+S-I]])for(let B=0;B<=14;B++){let $=K+(J-K)*B/14;T.push(new N(G,at+Z*Math.cos($),q+Z*Math.sin($)))}let X=new Qi;T.forEach((at,q)=>X.add(new Di(at,T[(q+1)%T.length])));let lt=new Wt(new Vn(X,72,.008,6,!0),o);lt.castShadow=!0,v.add(lt)}let F=e("exhaust",p,.148,.18,-.185);de(F,[[0,.02,.04],[0,.09,0],[0,.16,-.01]],.036,s,10,12),bt(F,.042,.046,.28,s,0,.2,-.01,18),bt(F,.046,.048,.1,l,0,.18,-.01,18),pe(F,.039,.005,s,0,.34,-.01,20,8).rotation.x=Math.PI/2,bt(F,.034,.034,.012,"#191714",0,.338,-.01,18),c&&(F.scale.y=1.24);let P=e("exhaustCap",F,0,.35,-.038);bt(P,.024,.062,.028,s,0,.018,.028,16),Dt(P,.014,.012,.038,.002,s,0,-.002,.018,1);for(let G of[-1,1])It(P,[G*.022,-.01,.028],[G*.022,.012,.028],.005,s,6);let C=e("handlebars",h,0,.108,-.01);c&&C.scale.set(1.02,1.06,.82);for(let G of[-1,1]){let T=[[G*.12,0,0],[G*.18,.12,-.28],[G*.245,.35,-.72],[G*.281,.63,-1.16],[G*.293,.7,-1.33]];de(C,T,.028,r,24,10),It(C,T.at(-1),[G*.298,.73,-1.43],.036,o,16);for(let lt=0;lt<4;lt++)pe(C,.036,.004,o,G*(.294+lt*.001),.708+lt*.007,-1.35-lt*.022,16,6).rotation.x=1.25;Dt(C,.044,.044,.048,.006,s,G*.282,.63,-1.18,2),It(C,[G*.282,.618,-1.18],[G*.29,.57,-1.38],.012,s,8),de(C,[[G*.282,.612,-1.18],[G*.25,.36,-.93],[G*.18,.16,-.45],[G*.13,.04,-.1]],.006,o,16,6);let X=Dt(C,.058,.078,.6,.008,r,G*.176,.185,-.39,2);X.rotation.x=.46,X.rotation.y=-G*.12}if(It(C,[-.195,.225,-.46],[.195,.225,-.46],.015,r,10),It(C,[0,.077,-.21],[0,.36,-.34],.01,s,10),Xt(C,.048,.048,.048,o,0,.36,-.34,14,8),c){let G=Xt(h,.42,.33,.64,r,0,.26,-.04,18,10);G.rotation.x=-.27,It(h,[.08,.36,-.12],[.1,.65,-.3],.011,s,10),Dt(h,.042,.054,.032,.008,"#b2553a",.1,.65,-.3,2)}for(let[G,T]of[["L",-1],["R",1]]){let X=e("wheel"+G,t,T*(c?.358:.342),c?.395:.3155);X.rotation.y=Math.PI/2,X.scale.set(c?1.38:1.12,c?1.38:1.12,c?1.14:1);let lt=he(X,[[.142,-.072],[.176,-.095],[.25,-.092],[.274,-.066],[.278,.066],[.25,.092],[.176,.095],[.142,.072]],o,32);lt.rotation.x=Math.PI/2,bt(X,.154,.154,.044,r,0,0,0,28).rotation.x=Math.PI/2,pe(X,.164,.022,r,0,0,T*.014,28,8),bt(X,.074,.084,.114,r,0,0,0,8).rotation.x=Math.PI/2;for(let at=0;at<6;at++){let q=at*Pt/6;bt(X,.013,.013,.026,s,.106*Math.cos(q),.106*Math.sin(q),T*.028,6).rotation.x=Math.PI/2}for(let at=0;at<16;at++){let q=at*Pt/16,Z=at%2?1:-1,K=Dt(X,.042,.016,.092,.005,a,.27*Math.sin(q),.27*Math.cos(q),Z*.036,2);K.rotation.z=-q,K.rotateY(Z*.48)}}let O=[];for(let G=0;G<6;G++){let T=be(F,"puff"+G,0,.35),X=St(["#2e2b27","#47433c","#605b53","#787369","#8f8a80","#3a3631"][G],{transparent:!0,depthWrite:!1}),lt=G===5?.105:.04+G*.002;for(let[at,q,Z,K]of[[0,0,0,1],[.32,.21,.09,.82],[-.25,.18,-.18,.74],[.04,.34,.23,.68]])Xt(T,lt*K,lt*K,lt*K,X,at*lt,q*lt,Z*lt,10,7);O.push([T,X])}let H=[.2,.298,.396,.494,.592,.69],Y=p.position.y;return n(2.5,(G,T)=>{let X=_t(T,.08,.2),lt=_t(T,.2,.69),at=_t(T,.69,.85),q=Pt*4*(.06*X**2+.49*lt+.16*(at-.5*at**2))/.63;d.rotation.z=(T<.85?q:0)-.6*jt(_t(T,0,.08));let Z=X*(1-at);p.position.y=Y+.004*Z*Ie(T,35),C.rotation.x=.02*Z*Ie(T,35);let K=H.reduce((B,$)=>B+jt(_t(T,$,$+.048)),0);p.rotation.x=.02*K;let J=_t(T,.69,.88);h.rotation.x=.05*Ft(_t(T,.68,.69))*yn(J,2,5)*(1-Ft(J)),P.rotation.x=-.5*K,O.forEach(([B,$],rt)=>{let E=_t(T,H[rt],H[rt]+.24);B.visible=E>0&&E<1,$.opacity=B.visible?.7*(1-E):0,B.visible&&(B.position.set(.12*E,.344+E*(rt===5?.49:.31),-.01),B.scale.setScalar((.6+.4*Math.min(1,E/.2))*(1+1.5*E)))})})}function dp(i={}){let{stage:t,part:e,finish:n}=ye("village-speaker",i),r=e("pole"),s=Rt("#a09682","concrete",{flatShading:!0,age:.45,fade:.16,normalScale:.55}),a=Rt("#87643e","timber",{normalScale:.62}),o=Rt("#a9a499","zinc",{flatShading:!0,age:.5,fade:.16,metalness:.56,normalScale:.25}),l=Rt("#8c5d3d","iron",{metalness:.35,normalScale:.5}),c=new Ne({color:"#efe9d8",roughness:.22,clearcoat:.55,clearcoatRoughness:.15}),h=i.proportions!=="metric",u=h?.208:.132,p=h?.242:.164,f=2.08,_=P=>p+(u-p)*(P/f);ve(he(r,[[.001,0],[p,0],[_(2.02),2.02],[u*.95,2.065],[u*.78,f],[.001,f]],s,18),.12),de(r,[[.045,f-.02,-.01],[.055,f+.11,-.01],[0,f+.14,-.01],[-.055,f+.11,-.01],[-.045,f-.02,-.01]],.012,l,16,8);let d=ue((P,C)=>{P.fillStyle="#e4af1f",P.fillRect(0,0,C,C),P.fillStyle="#35322b";let O=C/4;for(let H=-3;H<8;H++)P.beginPath(),P.moveTo(H*O,0),P.lineTo(H*O+O*.46,0),P.lineTo(H*O-C+O*.46,C),P.lineTo(H*O-C,C),P.fill()},512);d.wrapS=ln,d.wrapT=ui,bt(r,_(.73)+.005,_(.31)+.005,.42,Rt(St("#ffffff",{map:d}),"concrete",{flatShading:!0,age:.45,normalScale:.65}),0,.52,0,18);for(let P of[.92,1.58,1.9]){let C=_(P)+.005;bt(r,C,C,.036,l,0,P,0,24);for(let O of[-.09,.09])bt(r,.015,.015,.018,l,O,P,C,6).rotation.x=Math.PI/2}let v=h?1.48:1.72,m=e("crossarm",r,0,v);ve(Dt(m,h?1.56:.92,.125,.165,.01,a,0,0,0,2),.15);for(let P of[-1,1]){It(m,[P*.08,-.34,0],[P*(h?.55:.36),-.034,0],.038,a,10),bt(m,.018,.018,.02,l,P*(h?.66:.38),0,.085,6).rotation.x=Math.PI/2;for(let C=0;C<2;C++)bt(m,.038-C*.005,.038-C*.005,.034,c,P*.27,.082+C*.034,0,20);bt(m,.02,.02,.022,c,P*.27,.13,0,16)}let g=_(1.08)+.014,y=e("sign",r,0,1.08,g);Dt(y,.45,.24,.024,.005,l,0,0,0,2);let M=ue((P,C)=>{P.fillStyle="#c5ae80",P.fillRect(0,0,C,C),P.strokeStyle="#7b5234",P.lineWidth=16,P.strokeRect(8,8,C-16,C-16),P.fillStyle="#2e2820",P.textAlign="center",P.textBaseline="middle",P.save(),P.scale(1,1.88),P.font='bold 104px "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "NanumGothic", sans-serif',P.fillText("\uB9C8\uC744\uBC29\uC1A1",C/2,C/3.7,C*.86),P.restore(),P.fillStyle="#efe8d6";for(let O=0;O<8;O++)P.fillRect(18+O*67%(C-40),O%2?10:C-17,4+O%5,3+O%3)},512);we(y,.415,.21,.004,Rt(St("#ffffff",{map:M}),"enamel",{normalScale:.45}),0,0,.012);for(let P of[-.185,.185])for(let C of[-.085,.085])bt(y,.01,.01,.008,l,P,C,.015,6).rotation.x=Math.PI/2;Dt(y,.22,.038,.018,.003,l,0,0,-.016,1);let x=[],S=[],I=[];for(let[P,C]of[["hornA",-1],["hornB",1]]){let O=C*(h?.575:.32),H=h?.132:.085,Y=C<0?-.65:1.8,G=e(P,m,O,H,0);G.rotation.y=Y,Dt(G,.12,.016,.09,.003,l,0,h?-.07:-.022,0,2);for(let Z of[-.052,.052])It(G,[Z,h?-.065:-.018,0],[Z,.138,0],.011,l,8);It(G,[-.056,.138,0],[.056,.138,0],.01,l,8);let T=be(G,"bell",0,.138);G.bell=T,x.push(T);let X=he(T,[[.034,-.105],[.064,-.082],[.06,.025],[.076,.098],[.12,.168],[.16,.216],[.166,.232],[.154,.234],[.108,.165],[.062,.092],[.034,.05]],o,8);X.material.side=se,X.rotation.x=Math.PI/2;let lt=bt(T,.062,.065,.166,o,0,0,-.105,16);lt.rotation.x=Math.PI/2,pe(T,.16,.006,o,0,0,.232,8,6),bt(T,.026,.042,.075,o,0,0,.12,14).rotation.x=Math.PI/2,pe(T,.046,.007,St("#2c2924",{roughness:.85}),0,0,.045,20,8),bt(T,.03,.03,.025,St("#3b3730",{roughness:.7}),0,0,.025,16).rotation.x=Math.PI/2;let at=h?1.68:1.2,q=-.2*at;bt(G,.016,.019,.046*at,l,0,.138,q+.012*at,10).rotation.x=Math.PI/2,T.scale.set(h?1.95:1.48,h?1.84:1.48,at),I.push([C,O+q*Math.sin(Y),H+.138,q*Math.cos(Y)]);for(let Z=0;Z<4;Z++){let K=be(T,"soundRing"+Z),J=St("#d9c27f",{transparent:!0,opacity:0,depthWrite:!1});pe(K,.159,.005,J,0,0,0,24,6),S.push([K,J,Z])}}let L=e("cables",m),A=(P,C,O=.01)=>{let H=_(v+P)+O;return[H*Math.sin(C),P,H*Math.cos(C)]};for(let[P,C,O,H]of I){let Y=P*.27;P<0?de(L,[[C,O,H],[C*.84,O-.08,H*.9],[Y,.112,-.02],[Y,.105,.048],[.1,.06,_(v+.06)+.018],A(-.06,.95,.016),A(-.24,1.22,.012),A(-.52,1.24,.012),A(-.78,1.24,.012)],.008,"#3a362f",32,8):de(L,[[C,O,H],[C*.9,O-.08,H-.03],[Y,.112,.01],[Y,.105,.045],A(-.04,1.18,.015),A(-.24,1.32,.012),A(-.52,1.34,.012),A(-.78,1.34,.012)],.008,"#3a362f",28,8)}for(let P of[-.24,-.5,-.74]){let C=v+P,O=1.28,H=_(C)+.011,Y=Dt(r,.056,.022,.024,.003,l,H*Math.sin(O),C,H*Math.cos(O),1);Y.rotation.y=O}let F=[.1,.22,.34,.5];return n(2,(P,C)=>{let O=F.reduce((H,Y)=>H+Ue(_t(C,Y,Y+.018))*(1-Ft(_t(C,Y+.018,Y+.11))),0);m.rotation.z=.005*O;for(let H of x)H.position.z=-.012*O+.001*Ft(_t(C,.04,.08))*(1-Ft(_t(C,.08,.1))),H.scale.x=(h?1.95:1.48)*(1+.08*O),H.scale.y=(h?1.84:1.48)*(1+.08*O);S.forEach(([H,Y,G])=>{let T=_t(C,F[G],F[G]+.39);H.visible=T>0&&T<1,Y.opacity=H.visible?.66*(1-T):0,H.visible&&(H.position.z=.236+T*.5,H.scale.setScalar(1+T*1.55))})})}function pp(i={}){let{stage:t,part:e,finish:n}=ye("jangdok",i),r=i.proportions!=="metric",s=e("platform");s.scale.set(1.15,r?1.25:1,1.15);let a=["#847560","#92836c","#786b56","#9b8c74"].map(M=>Rt(M,"stone",{flatShading:!0,normalScale:.95})),o=Rt("#737e41","concrete",{normalScale:.85}),l=St("#748640",{roughness:.78});[[[-.42,-.16,.31,.26,.052,.12],[-.11,-.17,.33,.28,.055,-.08],[.22,-.15,.34,.28,.052,.07],[.49,-.14,.25,.26,.048,-.14],[-.4,.16,.29,.27,.05,-.09],[-.09,.18,.34,.28,.055,.06],[.24,.17,.32,.27,.052,-.07],[.49,.16,.24,.24,.046,.11]],[[-.39,-.14,.3,.26,.056,-.06],[-.08,-.15,.32,.27,.058,.08],[.24,-.14,.33,.28,.056,-.05],[.47,-.12,.23,.25,.05,.1],[-.37,.14,.28,.26,.054,.07],[-.06,.16,.33,.28,.058,-.05],[.25,.15,.31,.26,.054,.08],[.47,.14,.21,.22,.048,-.12]]].forEach((M,x)=>{M.forEach(([S,I,L,A,F,P],C)=>{let H=new Ze;for(let at=0;at<8;at++){let q=at*Pt/8,Z=1+.11*Math.sin(at*3.1+C*2.7+x*4.1)+.06*Math.cos(at*5.3+C),K=L*.56*Z*Math.cos(q),J=A*.68*Z*Math.sin(q);at===0?H.moveTo(K,J):H.lineTo(K,J)}H.closePath();let Y=new $e(H,{depth:F,bevelEnabled:!0,bevelThickness:.009,bevelSize:.007,bevelSegments:1,curveSegments:1});Y.rotateX(-Math.PI/2);let G=fe(s,Y,a[(C+x*2)%4],S*1.1,.014+x*.064,I*1.6);G.rotation.y=P;let T=G.geometry.attributes.position,X=G.geometry.attributes.uv,lt=G.geometry.attributes.normal;for(let at=0;at<T.count;at++){let q=T.getX(at),Z=T.getY(at),K=T.getZ(at);T.setY(at,Z+.005*Math.sin(q*14+K*11+C))}G.geometry.computeVertexNormals();for(let at=0;at<T.count;at++){let q=Math.abs(lt.getY(at))>.62,Z=Math.abs(lt.getZ(at))>.58;X.setXY(at,.5+(q||Z?T.getX(at):T.getZ(at))*2.5,.48+(q?T.getZ(at):T.getY(at))*2.5)}ve(G,.15)})});for(let[M,x,S,I,L]of[[-.24,.068,.24,.09,.06],[.08,.066,.26,.11,.05],[.35,.068,.22,.08,.06],[-.46,.058,.02,.08,.09]])Xt(s,I,.024,L,o,M,x,S,10,5);for(let[M,x]of[[-.52,-.22],[-.5,.2],[.5,.22],[.48,-.2]])for(let S=0;S<6;S++){let I=S*.95;It(s,[M,.03,x],[M+.038*Math.cos(I),.115+S%3*.025,x+.038*Math.sin(I)],.0065,l,5,.001)}let h=[],u=r?[.62,.5,.34]:[.75,.55,.4],p=r?[[-.345,-.13],[.298,-.165],[.028,.275]]:[[-.3,-.125],[.285,-.15],[.02,.23]],f=r?[.31,.25,.18]:[.265,.215,.163],_=["L","M","S"],d=Rt("#9c8056","canvas",{normalScale:.55}),v,m,g;for(let M=0;M<3;M++){let x=u[M],S=f[M],[I,L]=p[M],A=e("jar"+_[M],t,I,r?.168:.116,L),F=Rt(St(["#4c2818","#563120","#4f2a1b"][M],{side:se}),"glaze",{age:.38,fade:.16,flatShading:!0,clearcoat:.55,clearcoatRoughness:.48,normalScale:.18}),P=Rt(St(["#643d29","#6d4631","#663f2b"][M],{side:se}),"glaze",{flatShading:!0,clearcoat:.47,clearcoatRoughness:.38,normalScale:.22}),C=F.map.image.getContext("2d"),O=F.map.image.width;for(let X=0;X<14;X++){let lt=O*(X+.25*Math.sin(3*X))/14,at=O*.28,q=O*(.08+.1*(.5+.5*Math.cos(X*7))),Z=C.createLinearGradient(0,at,0,at+q);Z.addColorStop(0,"rgba(216,207,192,.25)"),Z.addColorStop(1,"rgba(216,207,192,0)"),C.fillStyle=Z,C.fillRect(lt,at,2+X%4,q)}let H=[[.02,0],[.55,.008],[.71,.06],[.86,.22],[.96,.38],[1,.6],[.98,.64],[.9,.76],[.77,.85],[.71,.88],[.74,.9],[.72,.92],[.61,.92],[.61,.86],[.64,.78]];ve(he(A,H.map(([X,lt])=>[X*S,lt*x]),F,18),.08);for(let X of[.49,.53,.73]){let lt=H.findIndex(([,B])=>B>=X),[at,q]=H[lt-1],[Z,K]=H[lt],J=(at+(Z-at)*(X-q)/(K-q))*S;he(A,[[J,X*x-.004],[J+.0022,X*x],[J,X*x+.005]],F,18)}let Y=e("lid"+_[M],A,0,.902*x);h.push(Y);let G=he(Y,[[.001,-.016*x],[.56*S,-.016*x],[.58*S,-.003*x],[.77*S,0],[.85*S,.014*x],[.8*S,.046*x],[.6*S,.082*x],[.22*S,.09*x],[.001,.09*x]],P,18),T=G.geometry.attributes.position;for(let X=0;X<T.count;X++){let lt=T.getX(X),at=T.getY(X),q=T.getZ(X);[1,8,14].includes(X%19)&&Math.hypot(lt,q)>.76*S&&T.setXYZ(X,lt*.96,at-.009,q*.96)}if(G.geometry.computeVertexNormals(),bt(Y,.17*S,.13*S,.056*x,P,0,.108*x,0,24),M===0){let X=new Ne({color:"#1c0d07",roughness:.08,clearcoat:.55,clearcoatRoughness:.05,ior:1.45});bt(A,.64*S,.64*S,.022*x,X,0,.76*x,0,32);let lt=Rt("#242220","stone",{flatShading:!0,normalScale:.7}),at=bt(A,.028,.032,.11,lt,-.03,.775*x,.02,7);at.rotation.z=1.42,at.rotation.y=.45;let q=new Ne({color:"#a62014",roughness:.26,clearcoat:.5});de(A,[[.03,.778*x,-.02],[.055,.782*x,.015],[.075,.776*x,.045]],.008,q,8,6),de(A,[[-.04,.777*x,-.05],[-.015,.781*x,-.075],[.015,.776*x,-.082]],.007,q,8,6)}else if(M===1){let X=ue((at,q)=>{at.fillStyle="#86180d",at.fillRect(0,0,q,q);for(let Z=0;Z<9;Z++)at.strokeStyle=Z%2?"rgba(175,38,16,.38)":"rgba(95,12,6,.36)",at.lineWidth=14,at.beginPath(),at.arc(q/2,q/2,16+Z*24,0,Pt),at.stroke()},256),lt=new Ne({map:X,roughness:.18,clearcoat:.55,clearcoatRoughness:.12});bt(A,.64*S,.64*S,.022*x,lt,0,.76*x,0,32)}else{let X=ue((at,q)=>{at.fillStyle="#8c592a",at.fillRect(0,0,q,q);for(let Z=0;Z<420;Z++){let K=Z*137%251/251*q,J=Z*293%251/251*q;at.fillStyle=Z%3?"rgba(168,116,58,.45)":"rgba(96,54,22,.42)",at.beginPath(),at.arc(K,J,2+Z%5,0,Pt),at.fill()}},256),lt=Rt(St("#ffffff",{map:X}),"concrete",{normalScale:.55});bt(A,.64*S,.64*S,.022*x,lt,0,.76*x,0,32)}if(M===0){v=e("cloth",Y);let X=[],lt=[],at=[],q=48,Z=7;for(let J=0;J<Z;J++){let B=J/(Z-1);for(let $=0;$<q;$++){let rt=$*Pt/q,E=.023*Math.cos(rt*10)+.011*Math.sin(rt*16),w=[.001,.18,.23,.6,.8,.87,.895][J],z=[.075,.075,.06,.052,.032,.012,0][J],U=J===Z-1?.018*x-.05+.003*Math.sin(6*rt):z*x+.002,b=S*(w+(J===Z-1?.35*E:0));if(X.push(b*Math.sin(rt),U,b*Math.cos(rt)),at.push($/q,B),J){let R=J*q+$,V=J*q+($+1)%q;lt.push(R-q,R,V,V,V-q,R-q)}}}let K=new re;K.setAttribute("uv",new Ut(at,2)),K.setAttribute("position",new Ut(X,3)),m=K.attributes.position,g=m.array.slice(),K.setIndex(lt),K.computeVertexNormals(),fe(v,K,Rt(St("#d9cfb4",{side:se,flatShading:!1}),"canvas",{normalScale:.35})),pe(v,S*.858,.0095,d,0,-.016,0,40,10).rotation.x=Math.PI/2,Xt(v,.017,.014,.015,d,.078,-.016,.206,8,6);for(let J of[-1,1])de(v,[[.078,-.016,.202],[.078+J*.046,.01,.218],[.076+J*.058,-.024,.222],[.078,-.018,.208],[.082+J*.028,-.096,.234],[.086+J*.038,-.178,.244]],.0085,d,16,8)}}let y=h.map(M=>M.position.y);return n(2,(M,x,S,I)=>{h.forEach((A,F)=>{let P=[.27,.16,.06][F],C=[.64,.71,.78][F],O=Ue(_t(x,P,P+.13))*(1-Es(_t(x,P+.13,C))),H=jt(_t(x,C,C+.078)),Y=jt(_t(x,C+.078,C+.132));A.position.y=y[F]+[.18,.13,.09][F]*O+.012*H+.004*Y,A.rotation.x=.2*O*Ie(x+F*.21,2.4)+.035*H,A.rotation.z=.13*O*Ie(x+F*.31,3.2)-.02*Y-.015*jt(_t(x,P-.045,P));let G=.04*jt(_t(x,C,C+.04));A.scale.set(1+G/2,1-G,1+G/2)});let L=v.children[0].geometry.attributes.uv;for(let A=0;A<m.count;A++){let F=Math.max(0,2*L.getY(A)-1),P=I*.006*F*Ie(M,.2)*Math.cos(L.getX(A)*Pt);m.setX(A,g[3*A]+P)}m.needsUpdate=!0})}function fp(i={}){let{stage:t,part:e,finish:n}=ye("darai",i),r=e("basin"),s=e("rim",r),a=e("dustPuffs",t);i.proportions==="metric"&&t.scale.set(.4/.412,1,.4/.412);let o=ue((y,M)=>{let x=M,S=M;y.fillStyle="#bd3128",y.fillRect(0,0,x,S);let I=y.createLinearGradient(0,0,0,S);I.addColorStop(0,"rgba(92,48,36,.38)"),I.addColorStop(.24,"rgba(189,49,40,0)"),I.addColorStop(.45,"rgba(220,165,140,.14)"),I.addColorStop(.6,"rgba(189,49,40,0)"),I.addColorStop(1,"rgba(107,90,67,.35)"),y.fillStyle=I,y.fillRect(0,0,x,S);let L=A=>A-Math.floor(A);for(let A=0;A<2200;A++){let F=L(Math.sin(A*17.7)*43873)*x,P=L(Math.sin(A*7.3+.2)*6313),C=Math.sin(F/x*Pt*4)*.003*S+Math.cos(F/x*Pt*9)*.002*S,O=S*.25+C+(P-.5)*S*.018;Math.sin(F*.04)+P<-.35||(y.fillStyle=A%4?"rgba(218,184,168,.36)":"rgba(235,208,194,.52)",y.fillRect(F,O,1.5+A%2,1.5+A%2))}for(let A=0;A<360;A++){let F=L(Math.sin(A*31.1)*19381)*x,P=(.1+.86*L(Math.sin(A*13.7)*8219))*S,C=10+L(Math.sin(A*5.9)*4311)*44,O=L(Math.sin(A*23.3)*9913)*Pt;y.strokeStyle=A%3?"rgba(232,188,168,.28)":"rgba(155,48,38,.22)",y.lineWidth=.8+A%2*.5,y.beginPath(),y.moveTo(F,P),y.lineTo(F+Math.cos(O)*C,P+Math.sin(O)*C*.5),y.stroke()}},1024),l=Rt(St("#ffffff",{map:o,side:se,flatShading:!1}),"rubber",{age:.5,fade:.18,normalScale:.16}),c=Rt(St("#bf332a",{side:se,flatShading:!1}),"rubber",{age:.4,fade:.18,normalScale:.18});function h(y,M=!1){let x=y.geometry.attributes.position;for(let S=0;S<x.count;S++){let I=x.getX(S),L=x.getY(S),A=x.getZ(S),F=Math.atan2(I,A),P=Math.pow(Math.max(0,L)/.3,2),C=P*(.01*Math.cos(3*F+.65)+.007*Math.sin(5*F)),O=I*(1+C),H=L+P*(.0045*Math.sin(F*3)+.0025*Math.cos(F*5)),Y=A*(1+C),G=Math.exp(-Math.pow(F-2.4,2)/.09)*P*.018;if(H-=G,M){let T=Math.hypot(I,A);S%11>=2&&S%11<=5&&(O+=.004*Math.cos(16*F)*Math.sin(F),Y+=.004*Math.cos(16*F)*Math.cos(F));let X=Math.exp(-((F-.62)**2/.025+(L-.095)**2/.0012))*(T>.28?1:0);O-=Math.sin(F)*X*.014,Y-=Math.cos(F)*X*.014}x.setXYZ(S,O,H,Y)}y.geometry.computeVertexNormals(),ve(y,.08)}h(he(r,[[.001,0],[.264,0],[.282,.009],[.293,.035],[.373,.265],[.389,.285],[.367,.28],[.352,.251],[.275,.047],[.26,.027],[.001,.026]],l,48),!0),h(he(s,[[.369,.27],[.391,.265],[.412,.277],[.412,.301],[.394,.31],[.372,.306],[.364,.288],[.368,.276]],c,48),!1);for(let y of[.252,.165]){let M=pe(r,y,.0055,c,0,.003,0,48,8);M.rotation.x=Math.PI/2}for(let y=0;y<8;y++){let M=y*Pt/8;It(r,[.03*Math.sin(M),.002,.03*Math.cos(M)],[.25*Math.sin(M),.002,.25*Math.cos(M)],.004,c,6)}bt(r,.022,.024,.005,c,0,.002,0,16);let u=[];for(let y=0;y<4;y++){let M=be(a,"dust"+y,0,.027),x=St("#bdac8e",{transparent:!0,depthWrite:!1});for(let[S,I,L,A]of[[0,0,0,.095],[.04,.02,.02,.065],[-.035,.015,-.02,.06]])Xt(M,A,A*.58,A*.8,x,S,I,L,10,6);u.push([M,x])}r.updateMatrixWorld(!0);let p=[];r.traverse(y=>{if(!y.isMesh)return;let M=y.geometry.attributes.position;for(let x=0;x<M.count;x++)p.push(new N().fromBufferAttribute(M,x).applyMatrix4(y.matrixWorld))});let f=Math.min(...p.map(y=>y.y)),_=new N(0,1,0),d=new N(0,0,1),v=new sn,m=new sn,g=new N;return n(2.5,(y,M)=>{let x=_t(M,.19,.8),S=1.2*Ft(_t(M,.07,.23))*(1-x)-.07*jt(_t(M,0,.07)),I=Pt*5*Es(x);v.setFromAxisAngle(_,I),m.setFromAxisAngle(d,S),r.quaternion.copy(v).multiply(m).multiply(v.invert());let L=.1*jt(_t(M,.8,.832));if(r.scale.set(1+L/2,1-L,1+L/2),S||L){g.copy(_).applyQuaternion(v.copy(r.quaternion).invert()).multiply(r.scale);let A=1/0;for(let F of p)A=Math.min(A,g.dot(F));r.position.y=f-A}u.forEach(([A,F],P)=>{let C=_t(M,.8+P*.008,.925+P*.008);if(A.visible=C>0&&C<1,F.opacity=A.visible?.6*(1-C):0,!A.visible)return;let O=P*Pt/4+.3;A.position.set((.32+.16*C)*Math.sin(O),.027+.06*C,(.32+.16*C)*Math.cos(O)),A.scale.setScalar(.5+C)})})}function mp(i={}){let{stage:t,parts:e,part:n,finish:r}=ye("crt-tv",i),s=Rt("#966443","veneer",{age:.62,fade:.16,flatShading:!0,normalScale:.24});for(let q of[s.map,s.normalMap,s.bumpMap,s.roughnessMap])q.center.set(.5,.5),q.rotation=Math.PI/2,q.repeat.set(3,3);let a=Rt("#aa967b","enamel",{metalness:.36,normalScale:.28}),o=Rt("#3d3a31","bakelite",{normalScale:.25}),l=Rt("#bbb7aa","zinc",{metalness:.7,normalScale:.25}),c=Rt("#7d7a72","zinc",{metalness:.62,normalScale:.28}),h=n("cabinet");i.proportions!=="metric"&&(h.scale.y=1.145),ve(Dt(h,.7,.53,.478,.016,s,0,.44,-.012,3),.06),Dt(h,.55,.36,.014,.004,"#6d523c",0,.438,-.255,2);for(let q=0;q<14;q++)we(h,.012,.072,.004,"#3e362c",(q-6.5)*.029,.531,-.263);for(let q of[-.035,.035])bt(h,.005,.005,.008,l,q,.31,-.264,8).rotation.x=Math.PI/2;bt(h,.012,.012,.014,o,-.16,.3,-.264,10).rotation.x=Math.PI/2;let u=n("internals",h,0,.44,-.02),p=bt(u,.045,.165,.22,St("#3b3e42",{roughness:.45}),-.077,0,-.06,24);p.rotation.x=Math.PI/2;let f=bt(u,.055,.065,.065,St("#9e542a",{metalness:.45,roughness:.38}),-.077,0,-.15,20);f.rotation.x=Math.PI/2,Dt(u,.38,.012,.22,.003,St("#346b46",{roughness:.55}),.02,-.14,-.04,1);for(let[q,Z,K]of[[.12,-.08,.06],[.06,-.02,.045],[.16,.02,.055]])bt(u,.016,.016,K,l,q,-.14+K/2,Z,12);bt(u,.045,.022,.03,St("#262420",{roughness:.85}),.246,-.11,.2,18).rotation.x=Math.PI/2;let _=e.legs=[];for(let q of[-1,1])for(let Z of[-1,1]){let K=be(h,"leg"+_.length,q*.256,.191,Z*.17);It(K,[0,0,0],[q*.038,-.172,Z*.027],.034,s,14,.021),It(K,[q*.033,-.152,Z*.023],[q*.04,-.19,Z*.029],.024,o,14,.021),_.push(K)}let d=n("screen",h,-.077,.445,.247);Dt(h,.516,.442,.024,.008,a,-.077,.445,.232,2),Dt(h,.472,.396,.02,.008,St("#786954",{roughness:.52}),-.077,.445,.236,2);let v=[],m=[],g=[[.257,.222,.002],[.244,.208,.014],[.232,.192,.021],[.226,.186,.024]],y=48;for(let q=0;q<g.length;q++){let[Z,K,J]=g[q];for(let B=0;B<y;B++){let $=B*Pt/y,rt=Math.cos($),E=Math.sin($);if(v.push(Z*Math.sign(rt)*Math.pow(Math.abs(rt),.31),K*Math.sign(E)*Math.pow(Math.abs(E),.31),J),q){let w=(q-1)*y+B,z=(q-1)*y+(B+1)%y;m.push(w,z,z+y,w,z+y,w+y)}}}let M=new re;M.setAttribute("position",new Ut(v,3)),M.setIndex(m),M.computeVertexNormals(),fe(d,M,St("#93836b",{side:se,metalness:.18,roughness:.52}),0,0,-.01);let x=ue(()=>{},64);x.magFilter=pn,x.minFilter=rn,x.wrapT=ln;let S=x.image.getContext("2d"),I=S.createImageData(64,64),L="",A=new Ne({color:"#cbfff0",map:x,emissive:"#7cdcd0",emissiveMap:x,emissiveIntensity:.52,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.06,ior:1.52,envMapIntensity:1.6}),F=[],P=[],C=[],O=48;for(let q=0;q<6;q++){let Z=[.001,.32,.58,.78,.92,1][q];for(let K=0;K<O;K++){let J=Pt*K/O,B=Math.cos(J),$=Math.sin(J),rt=Math.sign(B)*Math.pow(Math.abs(B),.4)*Z,E=Math.sign($)*Math.pow(Math.abs($),.4)*Z;if(F.push(rt*.231,E*.19,.01+.032*(1-Z*Z)),P.push((rt+1)/2,(E+1)/2),q){let w=(q-1)*O+K,z=(q-1)*O+(K+1)%O;C.push(w,w+O,z+O,w,z+O,z)}}}let H=new re;H.setAttribute("position",new Ut(F,3)),H.setAttribute("uv",new Ut(P,2)),H.setIndex(C),H.computeVertexNormals(),fe(d,H,A),Dt(h,.118,.436,.022,.005,a,.245,.446,.232,2);let Y=[];for(let[q,Z]of[["A",.596],["B",.503]]){let K=n("dial"+q,h,.246,Z,.247);bt(K,.041,.044,.022,o,0,0,0,24).rotation.x=Math.PI/2,bt(K,.035,.037,.02,"#bdb096",0,0,.015,24).rotation.x=Math.PI/2,Dt(K,.013,.054,.014,.003,"#7a6b5b",0,0,.028,2).rotation.z=-.55,Y.push(K)}for(let q of[.596,.503])for(let Z=0;Z<11;Z++){let K=(Z/10*1.55-.775)*Math.PI,J=we(h,.0025,.0075,.002,"#4e4334",.246+.046*Math.sin(K),q+.046*Math.cos(K),.245);J.rotation.z=-K}let G=n("buttons",h,.244,.421,.249);Dt(G,.094,.025,.008,.002,o,0,0,-.004,1);for(let q=0;q<4;q++)Dt(G,.017,.019,.015,.003,"#dfd3b8",(q-1.5)*.022,0,.002,2);Dt(h,.098,.124,.01,.003,o,.246,.332,.249,2);for(let q=0;q<9;q++)we(h,.094,.0042,.014,"#8c7f69",.246,.276+q*.014,.255);for(let q=0;q<4;q++){let Z=q%2?.294:.197,K=q<2?.642:.454;bt(h,.0045,.0045,.006,l,Z,K,.246,10).rotation.x=Math.PI/2}let T=bt(h,.048,.068,.034,c,0,.718,-.015,4);T.rotation.y=Math.PI/4,T.scale.set(1.45,1,1),Dt(h,.128,.01,.092,.003,c,0,.704,-.015,2);for(let q of[-.052,.052])for(let Z of[-.034,.034])bt(h,.004,.004,.008,o,q,.711,Z-.015,8);let X=[];for(let[q,Z]of[["L",-1],["R",1]]){let K=n("antenna"+q,h,Z*.032,.732,-.014),J=be(K,"middle",Z*.052,.082,-.01),B=be(J,"tip",Z*.04,.064,-.008);It(K,[0,0,0],[Z*.052,.082,-.01],.01,l,12,.008),It(J,[0,0,0],[Z*.04,.064,-.008],.0065,l,12,.0052),It(B,[0,0,0],[Z*.032,.052,-.006],.004,l,10,.0032),Xt(B,.014,.014,.014,l,Z*.032,.052,-.006,10,6),X.push([K,J,B])}let lt=[];h.updateMatrixWorld(!0);for(let q of _){let Z=q.children[1],K=Z.geometry.attributes.position;for(let J=0;J<K.count;J++)lt.push(new N().fromBufferAttribute(K,J).applyMatrix4(Z.matrixWorld))}let at=Math.min(...lt.map(q=>q.y));return r(2,(q,Z)=>{let J=.1*jt(_t(Z,.12,.49))-.03*jt(_t(Z,.49,.65))+.01*jt(_t(Z,.65,.77))-.008*jt(_t(Z,0,.12)),B=Math.sin(J),$=Math.cos(J),rt=J>=0?-.294:.294;h.rotation.z=J,h.position.x=rt*(1-$)+at*B,h.position.y=at-Math.min(...lt.map(b=>b.y*$+b.x*B)),X.forEach((b,R)=>b.forEach((V,W)=>{let j=_t(Z,.13+W*.04,.79+W*.04);V.rotation.z=(R?1:-1)*[.1,.18,.28][W]*Math.sin(5*Math.PI*j)*Math.exp(-3*j)*(1-Ft(j))})),Y[0].rotation.z=.487*Ue(_t(Z,.515,.535))*(1-Ft(_t(Z,.75,.92)));let E=Z>=.52&&Z<.72,w=Z>=.49&&Z<.52;A.color.set(E?"#ffffff":"#cbfff0"),A.emissive.set(E?"#ffffff":"#7cdcd0"),x.offset.y=Z>=.12&&Z<.49?2*_t(Z,.12,.49):0;let z=Math.floor((q+(Z?Z*2:0))*12),U=E?"bars":w?"flash":"n"+z;if(U!==L){if(L=U,w)S.fillStyle="#f8fff3",S.fillRect(0,0,64,64);else if(E)["#bfbfbf","#bfbf00","#00bfbf","#00bf00","#bf00bf","#bf0000","#0000bf"].forEach((b,R)=>{S.fillStyle=b,S.fillRect(R*64/7,0,10,64)});else{let b=(z+1)*97321;for(let R=0;R<4096;R++){b=Math.imul(b,1664525)+1013904223>>>0;let V=(b>>>24)/255,W=R%64,j=Math.floor(R/64),tt=1-.28*((W/32-1)**2+(j/32-1)**2),Q=(.92+.08*Math.sin((j+z*(Z?9:1))*.22))*tt;I.data.set([(20+V*62)*Q,(108+V*122)*Q,(102+V*114)*Q,255],R*4)}S.putImageData(I,0,0)}x.needsUpdate=!0}})}function gp(i={}){let{stage:t,part:e,finish:n}=ye("rice-cooker",i),r=e("body"),s="#e2cc98",a=Rt(s,"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),o=Rt("#7d744b","bakelite",{normalScale:.22}),l=Rt("#a49b89","zinc",{metalness:.58,normalScale:.28}),c=Rt("#936444","iron",{metalness:.3,normalScale:.45});i.proportions!=="metric"&&(r.scale.y=1.18);for(let T of[-.09,.09])for(let X of[-.07,.07])bt(r,.02,.015,.022,o,T,.011,X,14);ve(he(r,[[.001,.018],[.131,.018],[.149,.03],[.155,.052],[.156,.177],[.15,.19],[.142,.194]],a,18),.05);let h=ue((T,X)=>{T.fillStyle="#8d887a",T.fillRect(0,0,X,X),T.strokeStyle="rgba(235,230,215,.48)",T.lineWidth=3;for(let lt of[X*.28,X*.46,X*.64])T.beginPath(),T.moveTo(X*.18,lt),T.lineTo(X*.36,lt),T.stroke(),T.beginPath(),T.moveTo(X*.68,lt),T.lineTo(X*.86,lt),T.stroke()},256),u=St("#ffffff",{map:h,metalness:.46,roughness:.44,side:se});he(r,[[.143,.193],[.138,.19],[.129,.169],[.116,.057],[.089,.043],[.001,.043]],u,40);let p=ue((T,X)=>{T.fillStyle="#f6f3e8",T.fillRect(0,0,X,X);for(let lt=0;lt<2200;lt++){let at=lt*173%509/509*X,q=lt*311%509/509*X,Z=lt%12*Pt/12;T.save(),T.translate(at,q),T.rotate(Z),T.fillStyle=lt%3?"rgba(255,255,252,.85)":"rgba(222,216,198,.62)",T.beginPath(),T.ellipse(0,0,5.2,2.5,0,0,Pt),T.fill(),T.restore()}},512),f=new Ne({map:p,bumpMap:p,bumpScale:.0028,roughness:.28,clearcoat:.55,clearcoatRoughness:.2}),_=e("riceMound",r,0,.124,0),d=Xt(_,.252,.11,.252,f,0,0,0,28,14),v=d.geometry.attributes.position;for(let T=0;T<v.count;T++){let X=v.getX(T),lt=v.getY(T),at=v.getZ(T);lt>0&&v.setY(T,lt+.004*Math.sin(X*55)*Math.cos(at*55))}d.geometry.computeVertexNormals();let m=e("flowerBand",r),g=ue((T,X)=>{let lt=X,at=X;T.fillStyle=s,T.fillRect(0,0,lt,at),T.fillStyle="#78794e",T.fillRect(0,at*.07,lt,at*.028),T.fillRect(0,at*.9,lt,at*.028),T.strokeStyle="#828152",T.lineWidth=7,T.beginPath(),T.moveTo(0,at*.62),T.bezierCurveTo(lt*.28,at*.74,lt*.54,at*.48,lt,at*.62),T.stroke();let q=.1*r.scale.y*4/(Pt*.1572),Z=(K,J,B,$)=>{T.save(),T.translate(K,J),T.scale(q,1),T.fillStyle="#7d804c",T.beginPath(),T.ellipse(B*.95*$,B*.42,B*.24,B*.54,-.75*$,0,Pt),T.fill(),T.beginPath(),T.ellipse(-B*.88*$,B*.3,B*.2,B*.46,.65*$,0,Pt),T.fill(),T.fillStyle="#e0651c";for(let rt=0;rt<5;rt++)T.save(),T.rotate(rt*Pt/5),T.beginPath(),T.ellipse(0,-B*.5,B*.34,B*.43,0,0,Pt),T.fill(),T.restore();T.fillStyle="#dfd1a7",T.beginPath(),T.arc(0,0,B*.2,0,Pt),T.fill(),T.restore()};Z(lt*.19,at*.5,at*.36,1),Z(lt*.55,at*.55,at*.3,-1),Z(lt*.83,at*.49,at*.22,1)},1024);g.wrapS=ln,g.repeat.x=4,g.offset.x=.12,he(m,[[.1566,.066],[.1572,.166]],Rt(St("#ffffff",{map:g}),"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),18);let y=e("lid",r,0,.188,-.144);he(y,[[.001,-.004],[.153,-.004],[.158,.004],[.154,.016],[.142,.035],[.108,.051],[.046,.058],[.001,.059]],a,18,0,0,.144),he(y,[[.152,-.008],[.158,-.006],[.159,.003],[.154,.009]],l,18,0,0,.144);let M=St("#bcb7aa",{metalness:.7,roughness:.28});bt(y,.13,.13,.005,M,0,-.004,.144,36),bt(y,.014,.014,.008,M,0,-.007,.144,12),fe(y,new fi(.134,.0055,8,36),St("#3a3832",{roughness:.68}),0,-.005,.144).rotation.x=Math.PI/2,Dt(y,.038,.018,.018,.003,l,0,-.002,0,2),bt(r,.012,.012,.048,l,0,.188,-.152,12).rotation.z=Math.PI/2,Dt(y,.036,.024,.014,.003,o,0,.006,.297,2);let x=e("handle",r,0,.168,0),S=new Qi,I=(T,X)=>new N(T,X,0),L=[I(-.188,0),I(-.153,.197),I(.153,.197),I(.188,0)],A=L[0];for(let T=1;T<=2;T++){let X=L[T],lt=X.clone().addScaledVector(L[T-1].clone().sub(X).normalize(),.012),at=X.clone().addScaledVector(L[T+1].clone().sub(X).normalize(),.012);S.add(new Di(A,lt)),S.add(new _r(lt,X,at)),A=at}S.add(new Di(A,L[3])),fe(x,new Vn(S,48,.012,10,!1),o);let F=Rt("#885a3e","veneer",{age:.35,normalScale:.18});bt(x,.017,.017,.148,F,0,.197,0,16).rotation.z=Math.PI/2;for(let T of[-1,1])Dt(r,.05,.06,.012,.003,l,T*.159,.159,0,2).rotation.y=Math.PI/2,bt(x,.014,.014,.032,o,T*.176,0,0,16).rotation.z=Math.PI/2;let P=e("vent",y,.055,.05,.12);bt(P,.026,.028,.007,c,0,.002,0,20),bt(P,.02,.022,.025,l,0,.014,0,20);for(let T=0;T<8;T++){let X=T*Pt/8,lt=we(P,.0038,.014,.003,"#3e3b32",.0205*Math.sin(X),.014,.0205*Math.cos(X));lt.rotation.y=X}let C=e("button",r,0,.056,.153);Dt(C,.08,.085,.016,.006,o,0,0,0,2),Dt(C,.04,.018,.018,.004,"#e6d7ae",0,-.014,.01,2);let O=e("lamp",C,0,.014,.01),H=new Ne({color:"#fa8f3b",emissive:"#f47418",emissiveIntensity:.75,roughness:.18,clearcoat:.55});Dt(O,.026,.012,.006,.002,H,0,0,0,2);let Y=e("steam",P),G=[];for(let T=0;T<10;T++){let X=be(Y,"wisp"+T),lt=St("#fff5dc",{transparent:!0,depthWrite:!1});Xt(X,.031,.042,.03,lt,0,0,0,10,6),G.push([X,lt])}return n(2,(T,X,lt,at)=>{let q=Ft(_t(X,.05,.16))*(1-Ft(_t(X,.46,.5)));y.position.y=.188+.004*q*Math.abs(Ie(X,22));let Z=Ue(_t(X,.53,.6)),K=_t(X,.6,.82);y.rotation.x=-.52*Z*Math.max(0,yn(K,1.3,4))*(1-Ft(K));let J=_t(X,.82,.95);x.rotation.x=.12*q*Ie(X,16)-.5*Ft(_t(X,.5,.55))*yn(J,3,5)*(1-Ft(J)),H.emissiveIntensity=.75+.34*q*Ie(X*2,2),G.forEach(([B,$],rt)=>{let E=lt&&X>=.46&&X<.9,w=E?_t(X,.46+rt*.009,.8+rt*.009):(T*.45+rt/3)%1,z=at;if(B.visible=w>0&&w<1&&(E||rt<3&&z>0),$.opacity=B.visible?(E?.45:.23*z)*Math.sin(Math.PI*w)*(1-.5*w):0,!B.visible)return;let U=(1+.3*Math.sin(rt*2.4))*(E?1:.48);B.position.set(.03*w*Math.sin(w*7+rt),.027+w*(E?.23:.082),.03*w*Math.cos(w*5+rt)),B.scale.setScalar(U*(.6+1.6*w))})})}function _p(i={}){let{stage:t,parts:e,part:n,finish:r}=ye("stand-fan",i),s=Rt("#8dbda2","enamel",{age:.48,fade:.18,flatShading:!0,metalness:.3,normalScale:.26}),a=Rt("#e2d6b3","bakelite",{normalScale:.22}),o=Rt("#b6b0a3","zinc",{metalness:.65,normalScale:.28}),l=Rt("#4d4941","rubber",{normalScale:.35}),c=Rt("#8c6b43","iron",{metalness:.48,normalScale:.3}),h=i.proportions!=="metric",u=n("base");ve(he(u,[[.001,.008],[.17,.008],[.19,.018],[.194,.034],[.186,.058],[.15,.08],[.052,.094],[.001,.095]],s,18),.07),he(u,[[.172,.006],[.188,.014],[.191,.021]],l,18),bt(u,.155,.155,.006,St("#36332d",{metalness:.55,roughness:.6}),0,.005,0,32),bt(u,.016,.016,.01,o,0,.003,0,6);for(let T of[.7,2.4,4,5.5])bt(u,.018,.016,.01,l,.152*Math.cos(T),.005,.152*Math.sin(T),10);let p=e.keys=[],f=Dt(u,.17,.026,.064,.003,"#6d7e70",0,.073,.107,2);f.rotation.x=.26;for(let T=0;T<4;T++){let X=be(u,"key"+T,(T-1.5)*.04,.088,.107);Dt(X,.034,.016,.05,.003,T===0?"#d5c59c":a,0,0,0,2),X.rotation.x=.26,p.push(X)}if(h)for(let T of u.children)T.isMesh?(T.scale.x*=1.22,T.scale.z*=1.22,T.scale.y*=1.18,T.position.y*=1.18):(T.position.x*=1.18,T.position.z*=1.18,T.position.y*=1.18);let _=n("pole",u,0,h?.104:.088,-.036);bt(_,.038,.054,.058,s,0,.028,0,28),bt(_,.031,.035,.235,a,0,.158,0,28),bt(_,.039,.04,.048,s,0,.268,0,24),pe(_,.039,.0035,s,0,.29,0,24,8).rotation.x=Math.PI/2,pe(_,.04,.0035,s,0,.246,0,24,8).rotation.x=Math.PI/2;let d=h?.472:.8,v=.28,m=d+.018,g=m-v;bt(_,h?.023:.02,h?.025:.021,g,o,0,v+g/2,0,24);let y=n("head",_,0,d,0);h&&y.scale.setScalar(1.4);let M=n("tilt",y,0,.09,0),x=n("motor",M),S=he(x,[[.001,-.1],[.064,-.1],[.073,-.092],[.073,-.002],[.066,.025],[.044,.042],[.001,.044]],s,18);S.rotation.x=Math.PI/2,bt(x,.038,.038,.04,St("#93542d",{metalness:.45,roughness:.45}),0,0,-.058,18).rotation.x=Math.PI/2,bt(x,.008,.008,.042,o,0,0,.048,12).rotation.x=Math.PI/2,bt(x,.02,.02,.012,St("#b4995f",{metalness:.6}),0,0,.04,16).rotation.x=Math.PI/2,bt(x,.011,.011,.012,o,0,.066,-.06,14),bt(x,.018,.014,.024,a,0,.08,-.06,16);for(let T=0;T<6;T++){let X=T*Pt/6;we(x,.0028,.02,.0028,a,.0155*Math.sin(X),.08,-.06+.0155*Math.cos(X)).rotation.y=X}for(let T=0;T<8;T++){let X=(T-3.5)*.32,lt=we(x,.0045,.018,.0025,"#485749",.056*Math.sin(X),.056*Math.cos(X),.016);lt.rotation.z=-X,lt.rotateX(-.38)}for(let T=0;T<10;T++){let X=T*Pt/10,lt=we(x,.0042,.018,.002,"#485749",.052*Math.sin(X),.052*Math.cos(X),-.101);lt.rotation.z=-X,lt.rotateX(.4)}let I=n("blades",M,0,0,.058),L=new Ne({color:"#e3d5a4",transparent:!0,opacity:.72,roughness:.2,clearcoat:.52,clearcoatRoughness:.16,side:se,depthWrite:!1});for(let T=0;T<3;T++){let X=be(I,"blade"+T);X.rotation.z=T*Pt/3;let lt=new Ze;lt.moveTo(.011,.016),lt.bezierCurveTo(.022,.078,.066,.168,.01,.176),lt.bezierCurveTo(-.05,.188,-.108,.138,-.098,.104),lt.bezierCurveTo(-.082,.068,-.028,.062,-.012,.014),lt.closePath();let at=new $e(lt,{depth:.0035,bevelEnabled:!0,bevelThickness:.001,bevelSize:.001,bevelSegments:2,curveSegments:14});fe(X,at,L).rotation.y=.22}let A=St("#e3d5a4",{transparent:!0,opacity:.25,depthWrite:!1,side:se});fe(M,new Ji(.183,32),A,0,0,.086);let F=n("guard",M,0,0,.066);for(let[T,X]of[[.198,0],[.17,.042],[.102,.06],[.184,-.028]])pe(F,T,.0023,o,0,0,X,48,8);for(let T=0;T<14;T++){let X=T*Pt/14,lt=(at,q)=>[at*Math.sin(X),at*Math.cos(X),q];for(let[at,q,Z,K]of[[.05,.064,.17,.042],[.17,.042,.198,0],[.198,0,.184,-.028],[.184,-.028,.058,-.046]])It(F,lt(at,q),lt(Z,K),.0028,o,6)}he(F,[[.001,.074],[.038,.073],[.044,.067],[.042,.055],[.001,.053]],s,36).rotation.x=Math.PI/2,pe(F,.041,.0021,o,0,0,.071,32,8);for(let T of[0,Math.PI/2,Math.PI,1.5*Math.PI]){let X=Dt(F,.0085,.013,.014,.0018,o,.198*Math.sin(T),.198*Math.cos(T),-.001,1);X.rotation.z=-T,bt(F,.0032,.0032,.004,a,.201*Math.sin(T),.201*Math.cos(T),.004,8).rotation.x=Math.PI/2}let P=be(y,"tiltBracket");bt(P,.028,.03,.04,a,0,.002,0,20),pe(P,.029,.003,o,0,-.016,0,20,8).rotation.x=Math.PI/2;for(let T of[-1,1]){de(P,[[0,.01,0],[T*.044,.014,0],[T*.08,.038,0],[T*.092,.09,0]],.009,a,16,10);let X=bt(x,.017,.017,.038,a,T*.08,0,0,16);X.rotation.z=Math.PI/2;let lt=bt(x,.011,.011,.012,c,T*.1,0,0,12);lt.rotation.z=Math.PI/2}let C=p[2].position.y;M.rotation.x=-.14;let O=0,H=0,Y=0,G=0;return r(2,(T,X,lt)=>{let at=Ue(_t(X,.18,.3))*(1-Ft(_t(X,.76,.95)));p[2].position.y=C-.009*Ft(_t(X,.1,.18))*(1-Ft(_t(X,.74,.85)));let q=jt(_t(X,.3,.48)),Z=jt(_t(X,.48,.62)),K=.08*(jt(_t(X,.48,.52))+jt(_t(X,.62,.66)));u.position.set(0,.05*q+.025*Z,-.02*at),u.scale.set(1+K/2,1-K,1+K/2),y.rotation.y=.611*Ie(T,.117)+(lt?O-.611*Ie(Y,.117):0),M.rotation.x=-.14+.19*q+.1*Z;let J=Ft(_t(X,.18,.88));I.rotation.z=lt?H-Pt*(4*(T-Y)+7*J):G-Pt*4*T,L.opacity=.72-.37*at,A.opacity=.25+.2*at},T=>{O=y.rotation.y,H=I.rotation.z,Y=T,G=H+Pt*4*T-Pt*7})}var Ui={cream:14207400,creamLight:14997172,grey:10133667,greyDark:7304567,blue:5219289,blueDark:3834548,wear:14270322,recess:3485478},kh=["#fbf9f2","#f6f2e6","#f1ecdc","#fdfcf8","#e9dfc4"],xn=.4,Ve=.32,Se={foot:.04,bandB:.055,lowerTop:.2,bandM:.218,upperTop:.56,rimTop:.578},vp=.12;function vm(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var jn={out:i=>1-(1-i)**3,inOut:i=>i<.5?4*i**3:1-(-2*i+2)**3/2,back:i=>1+(2.2+1)*(i-1)**3+2.2*(i-1)**2},ym=i=>Math.min(1,Math.max(0,i)),gn=(i,t,e)=>ym((i-t)/(e-t));function xm(i=.0055,t=.0024,e=.0026){let n=new re,r=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],s=[],a=[];for(let[o,l,c]of r){s.push(o*i,l*t,c*e);let h=new N(o/i,l/t,c/e).normalize();a.push(h.x,h.y,h.z)}return n.setAttribute("position",new Ut(s,3)),n.setAttribute("normal",new Ut(a,3)),n.setIndex([0,2,4,0,4,3,0,3,5,0,5,2,1,4,2,1,3,4,1,5,3,1,2,5]),n}function yp(i={}){let t=vm(i.seed??7),e=[],n=(D,ot={})=>{let ct=new cn({color:D,flatShading:!0,roughness:.82,...ot});return e.push(ct),ct},r={cream:n(Ui.cream,{vertexColors:!0}),lid:n(Ui.creamLight,{vertexColors:!0}),grey:n(Ui.grey,{metalness:.45,roughness:.5}),greyDark:n(Ui.greyDark,{metalness:.4,roughness:.6}),blue:n(Ui.blue,{roughness:.55}),blueDark:n(Ui.blueDark,{roughness:.7}),wear:n(Ui.wear,{roughness:.7}),recess:n(Ui.recess,{roughness:1}),grain:new cn({color:16777215,roughness:.45,metalness:0,emissive:2761752,emissiveIntensity:.25})};e.push(r.grain);let s=D=>(e.push(D),D),a=(D,ot=.05)=>{let ct=D.attributes.position,xt=ct.count,At=new Float32Array(xt*3),mt=!D.index,Ct=new N,kt=new N,Vt=new N,Ht=new N;for(let Nt=0;Nt<xt;Nt++){let te=1-t()*ot;At.set([te,te,te*.985],Nt*3)}if(mt){for(let Nt=0;Nt<xt;Nt+=3)if(Ct.fromBufferAttribute(ct,Nt),kt.fromBufferAttribute(ct,Nt+1),Vt.fromBufferAttribute(ct,Nt+2),Ht.subVectors(Vt,kt).cross(Ct.clone().sub(kt)).normalize(),Math.abs(Ht.x)>.3&&Math.abs(Ht.z)>.3)for(let te=0;te<3;te++){let Te=.55+t()*.45;At.set([1.02*Te+(1-Te),.95*Te+(1-Te)*.98,.66*Te+(1-Te)*.96],(Nt+te)*3)}}return D.setAttribute("color",new dn(At,3)),D},o=(D,ot,ct,xt,At=0,mt=0,Ct=0,kt)=>{let Vt=s(new Ln(D,ot,ct));xt.vertexColors&&a(Vt);let Ht=new Wt(Vt,xt);return Ht.position.set(At,mt,Ct),(kt||u).add(Ht),Ht},l=(D,ot,ct,xt,At,mt,Ct,kt)=>{let Vt=new Ze,Ht=D/2,Nt=ct/2;Vt.moveTo(-Ht+xt,-Nt),Vt.lineTo(Ht-xt,-Nt),Vt.lineTo(Ht,-Nt+xt),Vt.lineTo(Ht,Nt-xt),Vt.lineTo(Ht-xt,Nt),Vt.lineTo(-Ht+xt,Nt),Vt.lineTo(-Ht,Nt-xt),Vt.lineTo(-Ht,-Nt+xt),Vt.closePath();let te=s(new $e(Vt,{depth:ot,bevelEnabled:!1}));te.rotateX(-Math.PI/2),At.vertexColors&&a(te);let Te=new Wt(te,At);return Te.position.y=mt,Te.name=kt||"",(Ct||u).add(Te),Te},c=(D,ot,ct,xt,At=!0)=>{let mt=document.createElement("canvas");mt.width=D,mt.height=ot,ct(mt.getContext("2d"),D,ot);let Ct=new In(mt);return Ct.colorSpace=ze,At&&(Ct.magFilter=pn),xt&&(Ct.wrapS=Ct.wrapT=ln),e.push(Ct),Ct},h=(D,ot,ct,xt,At,mt)=>{D.fillStyle=mt,D.fillRect(0,0,ot,ct);for(let Ct=0;Ct<xt;Ct++){let kt=t()*ot,Vt=t()*ct,Ht=t()*Math.PI,Nt=At*(.8+t()*.4);D.save(),D.translate(kt,Vt),D.rotate(Ht),D.fillStyle="rgba(80,70,50,.25)",D.beginPath(),D.ellipse(.6,.8,Nt,Nt*.45,0,0,7),D.fill(),D.fillStyle=kh[Math.floor(t()*kh.length)],D.beginPath(),D.ellipse(0,0,Nt,Nt*.45,0,0,7),D.fill(),D.fillStyle="rgba(255,255,255,.8)",D.beginPath(),D.ellipse(-Nt*.25,-Nt*.12,Nt*.35,Nt*.12,0,0,7),D.fill(),D.restore()}},u=new Ge;u.name="riceDispenser";let p=new Ge;p.name="body",u.add(p);let f={body:p};for(let[D,ot]of[[-1,-1],[1,-1],[-1,1],[1,1]])l(.062,Se.foot,.062,.012,r.cream,0,p).position.set(D*(xn/2-.05),0,ot*(Ve/2-.05));l(xn+.012,Se.bandB-Se.foot,Ve+.012,.02,r.grey,Se.foot,p,"bandBottom"),l(xn,Se.lowerTop-Se.bandB,Ve,.018,r.cream,Se.bandB,p,"lowerShell"),l(xn+.012,Se.bandM-Se.lowerTop,Ve+.012,.02,r.grey,Se.lowerTop,p,"bandMiddle"),l(xn,Se.upperTop-Se.bandM,Ve,.018,r.cream,Se.bandM,p,"upperShell"),l(xn+.016,Se.rimTop-Se.upperTop,Ve+.016,.022,r.grey,Se.upperTop,p,"rimTop");let _=s(new bn(.0045,.0045,.004,6));_.rotateX(Math.PI/2);for(let[D,ot]of[[(Se.bandB+Se.foot)/2,.03],[(Se.lowerTop+Se.bandM)/2,.03],[(Se.upperTop+Se.rimTop)/2,.034]])for(let ct of[-1,1]){let xt=new Wt(_,r.greyDark);xt.position.set(ct*(xn/2-ot),D,Ve/2+.008),p.add(xt)}o(.31,.118,.004,r.recess,0,Se.bandB+.0725,Ve/2+.001,p);let d=new Ge;d.name="spout",d.position.set(0,Se.lowerTop-.006,Ve/2-.004),p.add(d),o(.07,.01,.034,r.grey,0,0,0,d),o(.05,.012,.03,r.greyDark,0,-.01,.002,d),o(.036,.003,.022,r.recess,0,-.0165,.004,d);for(let D of[Se.bandB+.012,Se.lowerTop-.014,Se.bandM+.014,Se.upperTop-.016])for(let ot of[-1,1]){let ct=o(.014+t()*.01,.008+t()*.008,.002,r.wear,ot*(xn/2-.024-t()*.01),D,Ve/2+.0012,p);ct.rotation.z=(t()-.5)*.8}o(xn-.05,.002,Ve-.05,r.recess,0,Se.rimTop+.001,0,p);let v=c(128,128,(D,ot,ct)=>h(D,ot,ct,260,4.2,"#e6dfcb"),!0,!1);v.repeat.set(2.4,2);let m=new Wt(s(new We(xn-.07,Ve-.07)),n(16777215,{map:v,flatShading:!1}));m.rotation.x=-Math.PI/2,m.position.y=Se.rimTop+.0025,p.add(m);let g=0,y=c(512,64,(D,ot,ct)=>{D.clearRect(0,0,ot,ct),D.fillStyle="#4fa3d9",D.fillRect(0,6,ot,4),D.fillRect(0,ct-10,ot,4);let xt=(g+xn/2)/xn*ot;for(let At=0,mt=26;mt<ot;At++,mt+=64){if(Math.abs(mt-xt)<40)continue;let Ct=At%2?9:13,kt=ct/2;D.fillStyle="#4fa3d9";for(let Vt=0;Vt<5;Vt++){let Ht=Vt/5*Math.PI*2-Math.PI/2;D.beginPath(),D.arc(mt+Math.cos(Ht)*Ct*.8,kt+Math.sin(Ht)*Ct*.8,Ct*.55,0,7),D.fill()}D.fillStyle="#d8c9a8",D.beginPath(),D.arc(mt,kt,Ct*.32,0,7),D.fill(),D.fillStyle="#6fb6e2",D.beginPath(),D.ellipse(mt+30,kt+6,8,3.5,-.5,0,7),D.fill()}},!1,!1),M=n(16777215,{map:y,transparent:!0,flatShading:!1,roughness:.8}),x=.3,S=.06,I=new Wt(s(new We(xn-.036,S)),M);I.position.set(0,x,Ve/2+.0015),p.add(I);for(let D of[-1,1]){let ot=new Wt(s(new We(Ve-.036,S)),M);ot.position.set(D*(xn/2+.0015),x,0),ot.rotation.y=D*Math.PI/2,p.add(ot)}let L=.15,A=.03,F=.74,P=c(32,128,(D,ot,ct)=>h(D,ot,ct,150,4,"#d9d1bb"),!0,!1),C=new Ge;C.name="window",C.position.set(g,.335,Ve/2),p.add(C);let O=new Wt(s(new We(A,L)),n(4934212,{flatShading:!1,roughness:.3}));O.position.z=.0015,C.add(O);let H=new Wt(s(new We(A,L)),n(16777215,{map:P,flatShading:!1}));H.position.z=.002,C.add(H);let Y=new Wt(s(new We(.008,L*.9)),new Li({color:16777215,transparent:!0,opacity:.22}));e.push(Y.material),Y.position.set(-.007,0,.0028),C.add(Y);for(let[D,ot,ct,xt]of[[.044,.008,0,.079],[.044,.008,0,-.079],[.007,.166,.0185,0],[.007,.166,-.0185,0]])o(D,ot,.008,r.grey,ct,xt,.004,C);let G=D=>{H.scale.y=D,H.position.y=-L/2+L*D/2,P.repeat.set(1,D),P.offset.y=0};f.window=C;let T=new Ge;T.name="lever",T.position.set(0,.538,Ve/2),p.add(T),l(.13,.006,.122,.012,r.blueDark,0,T).rotation.x=Math.PI/2,T.children.at(-1).position.set(0,-.049,0);let X=new Ze;X.moveTo(0,0),X.lineTo(.042,-.01),X.lineTo(.048,-.028),X.lineTo(.048,-.07),X.lineTo(.028,-.092),X.lineTo(0,-.095),X.closePath();let lt=s(new $e(X,{depth:.1,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}));lt.rotateY(-Math.PI/2),lt.translate(.05,-.002,.008),T.add(new Wt(lt,r.blue)),f.lever=T;let at=new Ge;at.name="dial",at.position.set(xn/2+.002,.43,.02),p.add(at);let q=new Wt(s(new bn(.036,.038,.006,12)),r.grey);q.rotation.z=Math.PI/2,at.add(q);let Z=new Ge;Z.position.x=.006,at.add(Z);let K=new Wt(s(new bn(.016,.018,.014,8)),r.blue);K.rotation.z=Math.PI/2,Z.add(K),o(.008,.05,.012,r.blue,.006,0,0,Z);for(let D=0;D<5;D++){let ot=-.9+D*.45;o(.002,.006,.003,r.greyDark,.004,Math.cos(ot)*.03,Math.sin(ot)*.03,at)}Z.rotation.x=-.45,f.dial=at;let J=new Ge;J.name="lid",J.position.set(0,Se.rimTop,-Ve/2+.01),p.add(J);let B=l(.37,.024,.29,.02,r.lid,0,J,"lidSlab");B.position.z=Ve/2-.01;let $=l(.33,.008,.25,.016,r.lid,.024,J,"lidPanel");$.position.z=Ve/2-.01;let rt=Ve/2-.02;o(.012,.03,.022,r.lid,-.045,.045,rt,J),o(.012,.03,.022,r.lid,.045,.045,rt,J),o(.104,.014,.024,r.lid,0,.062,rt,J),o(.07,.01,.016,r.lid,0,.01,Ve/2-.01+.15,J),f.lid=J;let E=new Ge;E.name="drawer",E.position.set(0,Se.bandB+.012,vp),p.add(E);let w=.29,z=.105,U=.27,b=.012,R=Ve/2-U/2,V=w-2*b-.004,W=U-2*b-.004;o(w,b,U,r.cream,0,b/2,R,E),o(w+.012,z+.012,b,r.cream,0,z/2,R+U/2,E),o(w,z,b,r.cream,0,z/2,R-U/2,E),o(b,z,U,r.cream,-w/2,z/2,R,E),o(b,z,U,r.cream,w/2,z/2,R,E);let j=R+U/2+b/2,tt=new $i([new N(-.065,0,0),new N(-.06,0,.026),new N(-.035,0,.034),new N(.035,0,.034),new N(.06,0,.026),new N(.065,0,0)]),Q=new Wt(s(new Vn(tt,10,.009,6,!1)),n(Ui.cream,{flatShading:!1,roughness:.75}));Q.position.set(0,z/2,j),Q.scale.y=1.4,E.add(Q);for(let D of[-1,1]){let ot=o(.018,.012,.002,r.wear,D*(w/2-.012),z-.004,j+.001,E);ot.rotation.z=D*.4}let ht={x:0,z:0},et=0,nt=(D,ot,ct=et)=>{let xt=.082+.032*ct,At=.072+.062*ct,mt=.01+.012*ct,Ct=(D-ht.x)**2+(ot-ht.z)**2,kt=Math.min(1,(V/2-Math.abs(D))/.02,(W/2-Math.abs(ot))/.02);return mt+At*Math.exp(-Ct/(xt*xt))*(.55+.45*Math.max(0,kt))+.0025*Math.sin(D*140+1.3)*Math.cos(ot*120)},st=c(128,128,(D,ot,ct)=>h(D,ot,ct,320,4.4,"#e9e2cf"),!0,!1);st.repeat.set(2.2,2);let pt=s(new We(V,W,10,10));pt.rotateX(-Math.PI/2);let wt=new Wt(pt,n(16777215,{map:st,flatShading:!1,roughness:.7}));wt.name="riceMound",wt.position.set(0,b,R),E.add(wt);let yt=pt.attributes.position.array.slice(),dt=()=>{let D=pt.attributes.position;for(let ot=0;ot<D.count;ot++)D.setY(ot,nt(yt[ot*3],yt[ot*3+2]));D.needsUpdate=!0,pt.computeVertexNormals()};f.drawer=E,f.riceMound=wt;let vt=s(xm()),ut=kh.map(D=>new Zt(D)),Tt=()=>ut[t()<.08?4:Math.floor(t()*4)],Et=new qe,Gt=60,gt=new qi(vt,r.grain,Gt);gt.name="surfaceGrains",E.add(gt);let zt=Array.from({length:Gt},()=>{let D=Math.sqrt(t())*.11,ot=t()*Math.PI*2;return{x:Math.max(-V/2+.01,Math.min(V/2-.01,Math.cos(ot)*D*1.1)),z:Math.max(-W/2+.01,Math.min(W/2-.01,Math.sin(ot)*D*.9)),yaw:t()*Math.PI*2,tilt:(t()-.5)*.6,s:.8+t()*.45}});zt.forEach((D,ot)=>gt.setColorAt(ot,Tt()));let Ot=()=>{for(let D=0;D<Gt;D++){let ot=zt[D];Et.position.set(ot.x,b+nt(ot.x,ot.z)+.0012,R+ot.z),Et.rotation.set(ot.tilt,ot.yaw,ot.tilt*.5),Et.scale.setScalar(ot.s),Et.updateMatrix(),gt.setMatrixAt(D,Et.matrix)}gt.instanceMatrix.needsUpdate=!0},Qt=140,me=new qi(vt,r.grain,Qt);me.name="grains",me.frustumCulled=!1,u.add(me);for(let D=0;D<Qt;D++)me.setColorAt(D,Tt());let le=Array.from({length:Qt},()=>({state:0,p:new N,v:new N,rot:new Mn,spin:new N,s:1,base:1,lx:0,lz:0,roll:0,die:0})),Kt=()=>{Et.scale.setScalar(0),Et.updateMatrix();for(let D=0;D<Qt;D++)me.setMatrixAt(D,Et.matrix),le[D].state=0;me.instanceMatrix.needsUpdate=!0};Kt();let Lt=0,xe=()=>{if(Lt>=Qt)return;let D=le[Lt++];D.state=1,D.base=.8+t()*.45,D.s=D.base,D.die=2+t()*.5,D.p.set((t()-.5)*.026,Se.lowerTop-.026-t()*.006,Ve/2+.002),D.v.set((t()-.5)*.12,-.05-t()*.15,.06+t()*.22),D.rot.set(t()*6,t()*6,t()*6),D.spin.set((t()-.5)*30,(t()-.5)*30,(t()-.5)*30)},it=D=>{D.lx=D.p.x,D.lz=D.p.z-E.position.z-R},Pe=(D,ot)=>Math.abs(D)<V/2&&Math.abs(ot)<W/2,Tn=new Mt,Re=(D,ot)=>(Tn.set((nt(D+.004,ot)-nt(D-.004,ot))/(2*.004),(nt(D,ot+.004)-nt(D,ot-.004))/(2*.004)),Tn),Oi=(D,ot)=>{let ct=E.position.y+b,xt=E.position.z+R;for(let At=0;At<Qt;At++){let mt=le[At];if(mt.state){if(mt.state===1){mt.v.y-=9.8*D,mt.p.addScaledVector(mt.v,D),mt.rot.x+=mt.spin.x*D,mt.rot.y+=mt.spin.y*D,mt.rot.z+=mt.spin.z*D;let Ct=mt.p.x,kt=mt.p.z-xt;if(Pe(Ct,kt)){let Vt=ct+nt(Ct,kt)+.0015;if(mt.p.y<Vt){mt.p.y=Vt,it(mt);let Ht=Re(mt.lx,mt.lz);if(et>.55&&t()<.38){let Nt=Math.hypot(Ht.x,Ht.y)||1;mt.v.set(-Ht.x/Nt*(.4+t()*.35),.45+t()*.3,Math.abs(Ht.y/Nt)*(.3+t()*.3)+.45+t()*.3),mt.spin.multiplyScalar(1.3)}else-mt.v.y>.45?(mt.v.y*=-.28,mt.v.x=mt.v.x*.5-Ht.x*.15,mt.v.z=mt.v.z*.5-Ht.y*.15,mt.spin.multiplyScalar(.5)):(mt.state=2,mt.roll=.25+t()*.35)}}else mt.p.y<.0021&&(mt.p.y=.0021,-mt.v.y>.35?(mt.v.y*=-.3,mt.v.x*=.55,mt.v.z*=.55,mt.spin.multiplyScalar(.4)):(mt.state=4,mt.rot.set(0,mt.rot.y,(t()-.5)*.3)))}else if(mt.state===2){let Ct=Re(mt.lx,mt.lz),kt=Math.min(1,Math.hypot(Ct.x,Ct.y));mt.lx-=Ct.x*.06*D*4,mt.lz-=Ct.y*.06*D*4,mt.lx=Math.max(-V/2+.006,Math.min(V/2-.006,mt.lx)),mt.lz=Math.max(-W/2+.006,Math.min(W/2-.006,mt.lz)),mt.rot.y+=D*6*kt,mt.rot.x*=.85,mt.rot.z*=.85,mt.roll-=D,(mt.roll<=0||kt<.15)&&(mt.state=3)}(mt.state===2||mt.state===3)&&mt.p.set(mt.lx,ct+nt(mt.lx,mt.lz)+.0015,xt+mt.lz),ot>mt.die&&(mt.s=Math.max(0,mt.s-D*3.5)),ot>mt.die&&mt.s<=0&&(mt.state=0),Et.position.copy(mt.p),Et.rotation.copy(mt.rot),Et.scale.setScalar(mt.state?mt.s:0),Et.updateMatrix(),me.setMatrixAt(At,Et.matrix)}}me.instanceMatrix.needsUpdate=!0},On=0,En=-1,Mi=null,or=0,wn=i.drawerOpen===!1?0:1,Lr=wn,qn=wn,Ke=1,Bn=null,Ra=.5,Is=D=>vp*D,Dr=D=>{if(Ke>=1)return 0;if(Ke=Math.min(1,Ke+D/Ra),wn=Lr+(qn-Lr)*jn.back(Ke),Ke>=1){wn=qn;let ot=Bn;Bn=null,ot&&ot()}return qn===0&&Ke>.55?Math.sin(gn(Ke,.55,1)*Math.PI)*.004:0};function Ls(D){let ot=D?1:0;return Bn&&(Bn(),Bn=null),ot===qn&&Ke>=1?Promise.resolve():(Lr=wn,qn=ot,Ke=0,new Promise(ct=>{Bn=ct}))}let Nr=2.7,Ds=0;function Ur(){T.rotation.x=Math.sin(On*2.1)*.012;let D=On%3.4;J.rotation.x=D<.18?-Math.sin(D/.18*Math.PI)*.05:0,p.position.set(0,Ds,0),p.scale.set(1,1,1),p.rotation.set(0,0,0),E.position.z=Is(wn),Z.rotation.x=-.45,G(F+Math.sin(On*.6)*.004),et!==0&&(et=0,dt(),Ot())}function _l(D){let ot=D<.22?jn.out(gn(D,0,.22)):1-jn.back(gn(D,1.7,2.3));T.rotation.x=.35*ot,Z.rotation.x=-.45+Math.PI*2*jn.inOut(gn(D,.05,.9));let ct=D<.3?Math.sin(gn(D,0,.3)*Math.PI)*.035:0,At=(D>.25&&D<1.5?1:0)*.004*Math.sin(D*95)+(D>1.5&&D<1.9?.003*Math.sin(D*60)*(1-gn(D,1.5,1.9)):0);p.position.set(At,Math.abs(At)*.5,0),p.scale.set(1+ct*.5,1-ct,1+ct*.5),p.rotation.z=At*2,G(F-.3*jn.inOut(gn(D,.25,1.5))*(1-jn.inOut(gn(D,2,2.65))));let mt=wn+(1-wn)*jn.back(gn(D,0,.3))*(1-jn.inOut(gn(D,1.95,2.55)));E.position.z=Is(mt)+.06*jn.back(gn(D,.3,.7))*(1-jn.inOut(gn(D,1.95,2.55))),et=jn.out(gn(D,.35,1.45))*(1-jn.inOut(gn(D,1.95,2.6))),dt(),Ot();let Ct=gn(D,1.35,1.95);J.rotation.x=-Math.sin(Ct*Math.PI)*.75*(1-Ct*.3)-(Ct>.85?Math.sin(gn(Ct,.85,1)*Math.PI)*.06:0)}function vl(D){if(D=Math.min(D,1/20),On+=D,En<0&&(Ds=Dr(D)),En>=0){if(En+=D,En>.25&&En<1.5)for(or+=D*115;or>=1;)or-=1,xe();_l(En);let ot=2;for(let ct=0;ct<ot;ct++)Oi(D/ot,En);if(En>=Nr){En=-1,Kt(),Ur();let ct=Mi;Mi=null,ct&&ct()}}else Ur()}function yl(){if(Mi&&(Mi(),Mi=null),Ke<1){wn=qn,Ke=1;let D=Bn;Bn=null,D&&D()}return Kt(),Lt=0,or=0,En=0,new Promise(D=>{Mi=D})}function k(){e.forEach(D=>D.dispose()),u.removeFromParent()}dt(),Ot(),Ur();let ft=0;return u.traverse(D=>{if(D.isMesh){let ot=D.geometry,ct=(ot.index?ot.index.count:ot.attributes.position.count)/3;ft+=D.isInstancedMesh?ct*D.count:ct}}),{root:u,parts:f,update:vl,playGag:yl,setDrawer:Ls,toggleDrawer:()=>Ls(qn===0),isDrawerOpen:()=>qn===1,dispose:k,triangleCount:Math.round(ft)}}function Mm(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Gh(i,t,e=null){return ue((n,r)=>{n.fillStyle=i,n.fillRect(0,0,r,r);let s=r/2,a=r/2,o=[[0,0]];for(let l=0;l<7;l++){let c=l/7*Pt;o.push([Math.cos(c)*r*.145,Math.sin(c)*r*.145])}for(let l=0;l<14;l++){let c=l/14*Pt+.12;o.push([Math.cos(c)*r*.305,Math.sin(c)*r*.305])}for(let l=0;l<420;l++){let c=l*173%509/509*r,h=l*317%503/503*r;n.fillStyle=l%2?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",n.fillRect(c,h,3,3)}for(let l=0;l<o.length;l++){let[c,h]=o[l];e&&l<8&&(n.fillStyle=e,n.beginPath(),n.arc(s+c,a+h,r*.048,0,Pt),n.fill()),n.fillStyle=t,n.beginPath(),n.arc(s+c,a+h,r*.036,0,Pt),n.fill()}},512)}function xp(i={}){let t=Mm(i.seed??19),{stage:e,part:n,finish:r}=ye("yeontan-stove",i),s=ue((et,nt)=>{et.fillStyle="#a8a69d",et.fillRect(0,0,nt,nt);let st=et.createLinearGradient(0,nt*.55,0,nt);st.addColorStop(0,"rgba(55,48,42,0)"),st.addColorStop(.55,"rgba(55,48,42,0.34)"),st.addColorStop(1,"rgba(38,32,28,0.62)"),et.fillStyle=st,et.fillRect(0,nt*.55,nt,nt*.45),et.fillStyle="rgba(65,58,50,0.48)",et.fillRect(nt*.14,0,5,nt),et.fillStyle="rgba(220,216,205,0.45)",et.fillRect(nt*.14+5,0,2,nt);for(let pt=nt*.1;pt<nt*.92;pt+=nt*.14)et.fillStyle="rgba(72,64,56,0.6)",et.beginPath(),et.arc(nt*.14+2.5,pt,4.5,0,Pt),et.fill();for(let pt of[.28,.54,.78])et.fillStyle="rgba(68,62,55,0.28)",et.fillRect(0,nt*pt,nt,4)},512),a=Rt(St("#ffffff",{map:s,flatShading:!0}),"zinc",{age:.65,fade:.16,flatShading:!0,metalness:.56,normalScale:.36}),o=Rt("#57524b","iron",{age:.58,fade:.14,flatShading:!0,metalness:.56,normalScale:.42}),l=Rt("#9b9384","concrete",{age:.45,fade:.14,flatShading:!0,normalScale:.44}),c=ue((et,nt)=>{et.fillStyle="#c5bfb1",et.fillRect(0,0,nt,nt);let st=et.createLinearGradient(0,nt*.65,0,nt);st.addColorStop(0,"rgba(42,36,32,0)"),st.addColorStop(.5,"rgba(42,36,32,0.42)"),st.addColorStop(1,"rgba(28,24,22,0.72)"),et.fillStyle=st,et.fillRect(0,nt*.65,nt,nt*.35),et.fillStyle="rgba(165,132,96,0.12)",et.fillRect(0,nt*.42,nt,nt*.25)},512),h=Rt(St("#cfc9bb",{map:c,flatShading:!0}),"zinc",{age:.35,fade:.14,flatShading:!0,metalness:.64,normalScale:.28}),u=Rt("#3a332d","bakelite",{age:.25,flatShading:!0,normalScale:.22}),p=Gh("#2f2c2a","#161413"),f=Gh("#3a2a23","#19100c","#e0793a"),_=Gh("#cfc6b4","#7e7667"),d=Rt("#2f2c2a","concrete",{age:.25,fade:.12,flatShading:!0,normalScale:.35}),v=Rt(St("#ffffff",{map:p,flatShading:!0}),"concrete",{age:.22,fade:.12,flatShading:!0,normalScale:.32}),m=Rt(St("#ffffff",{map:f,flatShading:!0}),"concrete",{age:.2,fade:.12,flatShading:!0,normalScale:.32}),g=Rt("#cfc6b4","concrete",{age:.5,fade:.16,flatShading:!0,normalScale:.42}),y=Rt(St("#ffffff",{map:_,flatShading:!0}),"concrete",{age:.42,fade:.14,flatShading:!0,normalScale:.38}),M=-.02,x=n("stove",e,0,0,M),S=new Wt(new bn(.172,.174,.3,16,6,!0),a);S.position.set(0,.15,0),S.castShadow=!0,S.receiveShadow=!0,x.add(S);let I=S.geometry.attributes.position;for(let et=0;et<I.count;et++){let nt=I.getX(et),st=I.getY(et),pt=I.getZ(et),wt=Math.atan2(nt,pt),yt=Math.exp(-((wt-.55)**2/.14+(st-.01)**2/.0022))*.014,dt=Math.exp(-((wt+1.15)**2/.12+(st+.04)**2/.0025))*.012,vt=Math.hypot(nt,pt)||1;I.setX(et,nt-nt/vt*(yt+dt)),I.setZ(et,pt-pt/vt*(yt+dt))}S.geometry.computeVertexNormals(),ve(S,.07),he(x,[[.116,.298],[.168,.298],[.168,.004],[.001,.004],[.001,.045],[.116,.045],[.116,.298]],l,16);let L=pe(x,.171,.009,a,0,.3,0,16,6);L.rotation.x=Math.PI/2;let A=pe(x,.174,.008,o,0,.008,0,16,6);A.rotation.x=Math.PI/2,Dt(x,.095,.068,.014,.003,o,0,.056,.171,1),Dt(x,.062,.046,.014,.002,a,-.008,.056,.176,1),It(x,[.02,.056,.184],[.036,.056,.184],.004,o,6);let F=n("grate",x,0,.298,0);bt(F,.078,.078,.04,[d,m,d],0,-.025,0,16);let P=pe(F,.155,.012,o,0,.038,0,16,6);P.rotation.x=Math.PI/2;for(let et=0;et<4;et++){let nt=et/4*Pt+Math.PI/4;It(F,[Math.cos(nt)*.155,.006,Math.sin(nt)*.155],[Math.cos(nt)*.145,.038,Math.sin(nt)*.145],.007,o,6)}for(let et of[-.075,-.025,.025,.075])It(F,[-.148,.04,et],[.148,.04,et],.006,o,6);let C=n("ember",F,0,-.003,0),O=St("#e0793a",{emissive:"#e0793a",emissiveIntensity:.6,flatShading:!0});bt(C,.052,.052,.005,O,0,0,0,12);let H=.343,Y=n("kettle",e,0,H,M);ve(he(Y,[[.001,0],[.09,0],[.118,.024],[.128,.068],[.116,.118],[.082,.146],[.068,.148],[.07,.14]],h,18),.06);let G=[-.158,.148,.048];It(Y,[-.104,.074,.032],G,.017,h,12,.011),pe(Y,.012,.0035,h,G[0],G[1],G[2],12,5).rotation.z=.7,de(Y,[[0,.132,-.102],[0,.215,-.088],[0,.254,0],[0,.215,.088],[0,.132,.102]],.0065,h,18,8),bt(Y,.012,.012,.066,u,0,.252,0,12).rotation.x=Math.PI/2;let T=n("kettleLid",Y,0,.148,-.068);he(T,[[.069,0],[.066,.01],[.038,.022],[.001,.025]],h,18,0,0,.068),bt(T,.014,.01,.018,u,0,.031,.068,12);function X(et,nt=.06){et.material=et.material.map(yt=>{let dt=yt.clone();return dt.vertexColors=!0,dt});let st=et.geometry,pt=st.attributes.position,wt=[];for(let yt=0;yt<pt.count;yt++){let dt=pt.getX(yt),vt=pt.getY(yt),ut=pt.getZ(yt),Tt=.5+.35*Math.sin(dt*113+vt*71+ut*53)+.15*Math.cos(dt*23-vt*47+ut*89),Et=1-nt*Tt;wt.push(Et,Et,Et)}st.setAttribute("color",new Ut(wt,3))}let lt=n("stack",e,.34,0,-.05),at=[[0,0,0,.02],[-.155,0,.04,-.1],[.06,0,.155,.08],[-.095,0,.165,-.05],[-.075,.14,.045,.11],[.03,.14,.1,-.09],[-.02,.28,.075,.06]];for(let[et,nt,st,pt]of at){let wt=bt(lt,.075,.075,.14,[d,v,v],et,nt+.07,st,16);wt.rotation.y=pt,X(wt,.06)}function q(et,nt,st,pt){let wt=new bn(nt,nt,st,16,3),yt=wt.attributes.position;for(let vt=0;vt<yt.count;vt++){let ut=yt.getX(vt),Tt=yt.getY(vt),Et=yt.getZ(vt),Gt=Math.atan2(Et,ut);if(Tt>.02){let gt=Math.exp(-((Gt-pt)**2/.45))*.022;yt.setY(vt,Tt-gt),yt.setX(vt,ut*(1-gt*1.4))}if(Tt<-.02){let gt=Math.exp(-((Gt+pt)**2/.35))*.008;yt.setX(vt,ut*(1-gt*1.5))}}wt.computeVertexNormals();let dt=new Wt(wt,[g,y,y]);return dt.castShadow=!0,dt.receiveShadow=!0,X(dt,.07),et.add(dt),dt}let Z=n("ash",e,-.32,0,.06);q(Z,.075,.14,.9).position.set(-.04,.07,-.03);let J=q(Z,.075,.14,-1.2),B=.28;J.rotation.z=B,J.position.set(.085,.07*Math.cos(B)+.075*Math.sin(B)+.002,.06);let $=-.17,rt=.37,E=n("rollAsh",e,$,.07,rt);q(E,.075,.14,.4);let w=n("tongs",e,.165,0,.05);de(w,[[.038,.005,.028],[.024,.18,.016],[.012,.34,0],[.003,.355,-.006]],.0055,o,14,6),de(w,[[.028,.005,-.028],[.018,.18,-.016],[.009,.34,0],[.003,.355,-.006]],.0055,o,14,6),bt(w,.009,.009,.016,o,.006,.342,0,8).rotation.z=Math.PI/2;let z=n("steam",e),U=new ti(1,8,6),b=[G[0],H+G[1],M+G[2]],R=[];for(let et=0;et<8;et++){let nt=St("#f4f1ea",{transparent:!0,depthWrite:!1,opacity:.45}),st=new Wt(U,nt);st.castShadow=!1,st.position.set(b[0],b[1],b[2]),st.scale.setScalar(1e-4),st.visible=!1,z.add(st),R.push([st,nt,.85+t()*.4])}let V=.9,W=1/120,j=120,tt=[];for(let et=0;et<5;et++){let nt=St("#c2b9a8",{transparent:!0,depthWrite:!1,opacity:.55}),st=new Wt(U,nt);st.castShadow=!1,st.position.set($,.05,rt),st.scale.setScalar(1e-4),st.visible=!1,z.add(st);let pt=et/5*Pt+t()*.6,wt=.35+t()*.35,yt=$+.08+Math.cos(pt)*.02,dt=.06,vt=rt+Math.sin(pt)*.02,ut=Math.cos(pt)*wt+.25,Tt=.65+t()*.45,Et=Math.sin(pt)*wt,Gt=[];for(let gt=0;gt<=j;gt++)Gt.push([yt,dt,vt]),Tt-=9.8*W,yt+=ut*W,dt+=Tt*W,vt+=Et*W,dt<.036&&(dt=.036,-Tt>.25?(Tt*=-.28,ut*=.55,Et*=.55):(Tt=0,ut*=.7,Et*=.7));tt.push({mesh:st,mat:nt,frames:Gt,baseR:.022+t()*.012,dieT:V+.62+t()*.25})}let Q=Array.from({length:8},()=>[(t()-.5)*.08,(t()-.5)*.06]),ht=2.6;return r(ht,(et,nt,st,pt=1)=>{let wt=st?pt:1,yt=nt*ht,dt=st?.04*jt(_t(nt,.13,.2)):0;if(x.scale.set(1+dt*.5,1-dt,1+dt*.5),st){let ut=Ft(_t(nt,.1,.22))*(1-Ft(_t(nt,.42,.78)));O.emissiveIntensity=.6+.8*ut}else O.emissiveIntensity=.575+.075*Ie(et,1.35)+.05*Ie(et,2.85);let vt=st?.004*Ft(_t(nt,0,.06))*(1-Ft(_t(nt,.2,.36))):0;if(Y.position.set(vt*Math.sin(yt*75),H*(1-dt)+Math.abs(vt)*.5*Math.cos(yt*62),M+vt*.6*Math.cos(yt*88)),st){let ut=.03*(jt(_t(nt,.02,.07))+jt(_t(nt,.07,.115))),Tt=Rr(_t(nt,.115,.24)),Et=_t(nt,.365,.692),Gt=Tt*(1-Ft(_t(nt,.365,.58))),gt=Et>0&&Et<1?Math.abs(yn(Et,2.6,5.2))*(1-Ft(_t(Et,.75,1)))*.22:0,zt=Math.min(.68,ut+.6*Gt+gt);T.rotation.x=-zt}if(st&&nt>.211&&nt<.95){let ut=Ft(_t(nt,.212,.346)),Et=.45*Ue(_t(nt,.346,.692)),Gt=ut*(Math.PI/2)+Et/.075,gt=1,zt=$+ut*.055+Et,Ot=Gt;if(nt>=.692){let le=Ft(_t(nt,.692,.788)),Kt=Rr(_t(nt,.81,.942));nt<.79?gt=Math.max(.001,1-le):nt<.81?(gt=.001,zt=$,Ot=0):(gt=Math.max(.001,Math.min(1,Kt)),zt=$,Ot=0)}let Qt=Ot,me=.07*Math.abs(Math.cos(Qt))+.075*Math.abs(Math.sin(Qt));E.scale.setScalar(gt),E.rotation.z=-Qt,E.position.set(zt,gt*(me+.0015),rt)}R.forEach(([ut,Tt,Et],Gt)=>{let gt=st&&nt>=.115&&nt<=.78,zt=!gt&&wt>0&&et>0&&Gt<4;if(!gt&&!zt){ut.visible=!1,ut.position.set(b[0],b[1],b[2]),ut.scale.setScalar(1e-4);return}let Ot=gt?_t(nt,.115+Gt*.025,.56+Gt*.025):(et*.48+Gt/4)%1;if(Ot<=0||Ot>=1){ut.visible=!1,ut.position.set(b[0],b[1],b[2]),ut.scale.setScalar(1e-4);return}ut.visible=!0;let Qt=gt?.7:.4,me=gt?.06:.028;ut.position.set(b[0]-Ot*me+Math.sin(Ot*6+Gt*2.3)*.03+Q[Gt][0]*Ot,b[1]+.015+Ot*Qt,b[2]+Math.cos(Ot*5+Gt*1.3)*.026+Q[Gt][1]*Ot);let le=(gt?.036:.018)*Et*(.65+1.6*Ot);ut.scale.setScalar(le),Tt.opacity=(gt?.52:.28*wt)*Math.sin(Math.PI*Ot)*(1-.35*Ot)}),tt.forEach(ut=>{if(!st||yt<V||yt>=ut.dieT){ut.mesh.visible=!1,ut.mesh.position.set($,.05,rt),ut.mesh.scale.setScalar(1e-4);return}let Tt=yt-V,Et=Math.min(j,Math.max(0,Math.floor(Tt/W))),[Gt,gt,zt]=ut.frames[Et],Ot=_t(yt,ut.dieT-.18,ut.dieT);ut.mesh.visible=!0,ut.mesh.position.set(Gt,gt,zt),ut.mesh.scale.setScalar(ut.baseR*(1-Ot*.85)),ut.mat.opacity=.55*(1-Ot)})})}function bm(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Mp(i={}){let t=bm(i.seed??31),{stage:e,part:n,finish:r}=ye("handcart",i),s=ue((j,tt)=>{j.fillStyle="#5f7480",j.fillRect(0,0,tt,tt);for(let Q=0;Q<42;Q++){let ht=Q*97%499/499*tt,et=Q*193%503/503*tt;j.fillStyle=Q%3===0?"rgba(138,76,44,0.45)":"rgba(168,162,152,0.38)",j.fillRect(ht,et,8+Q%4*5,4+Q%3*3)}j.fillStyle="rgba(155,152,145,0.34)",j.fillRect(0,tt*.72,tt,tt*.14)},512),a=Rt(St("#ffffff",{map:s,flatShading:!0}),"enamel",{age:.6,fade:.16,flatShading:!0,metalness:.34,normalScale:.34}),o=Rt("#5a554c","iron",{age:.55,fade:.14,flatShading:!0,metalness:.55,normalScale:.4}),l=ue((j,tt)=>{j.fillStyle="#3a3632",j.fillRect(0,0,tt,tt);for(let Q=0;Q<110;Q++){let ht=Q*131%509/509*tt,et=Q*73%499/499*tt;j.fillStyle=Q%2?"rgba(136,114,88,0.16)":"rgba(164,142,110,0.12)",j.beginPath(),j.ellipse(et,ht,10+Q%6*4,4+Q%3*2,.2,0,Pt),j.fill()}},512),c=Rt(St("#ffffff",{map:l,flatShading:!1}),"rubber",{age:.55,fade:.14,flatShading:!1,normalScale:.28}),u=["#a1825c","#aa8b64","#b1926b","#a5865f","#9e7f5a"].map(j=>Rt(j,"timber",{age:.55,fade:.16,flatShading:!0,normalScale:.36})),p=Rt("#cdb98e","canvas",{age:.38,fade:.14,flatShading:!1,normalScale:.26}),f=ue((j,tt)=>{j.fillStyle="#cdb98e",j.fillRect(0,0,tt,tt),j.fillStyle="rgba(162,56,44,0.78)",j.fillRect(0,tt*.3,tt,tt*.036),j.fillRect(0,tt*.66,tt,tt*.036),j.font=`bold ${Math.round(tt*.14)}px "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`,j.textAlign="center",j.textBaseline="middle",j.fillStyle="rgba(156,50,40,0.82)";for(let Q of[.28,.78])j.save(),j.translate(tt*Q,tt*.48),j.rotate(Math.PI/2),j.fillText("\uBC31 \uBBF8",0,0),j.restore()},512),_=Rt(St("#ffffff",{map:f,flatShading:!1}),"canvas",{age:.36,fade:.14,flatShading:!1,normalScale:.26}),d=.275,v=.475,m=.24,g=.042;function y(j,tt){let Q=n(j,e,tt,d,0),ht=pe(Q,m,g,c,0,0,0,24,10);ht.rotation.y=Math.PI/2,ve(ht,.07);let et=pe(Q,.205,.012,o,0,0,0,18,6);et.rotation.y=Math.PI/2;let nt=bt(Q,.034,.034,.072,o,0,0,0,12);nt.rotation.z=Math.PI/2;for(let st=0;st<12;st++){let pt=st/12*Pt,wt=st%2?.018:-.018;It(Q,[wt,Math.sin(pt)*.025,Math.cos(pt)*.025],[0,Math.sin(pt)*.202,Math.cos(pt)*.202],.0055,o,6)}return Q}let M=y("wheelL",-v),x=y("wheelR",v),S=n("cart",e,0,d,0),I=n("bed",S),L=n("frame",S),A=n("stand",S),F=n("load",S),P=.055,C=1.2,O=.85,H=(O-.04)/5;for(let j=0;j<5;j++){let tt=-O/2+H/2+j*(H+.01),Q=Dt(I,H,.026,C,.006,u[j],tt,P,0,1);ve(Q,.06)}for(let[j,tt]of[[-1,u[1]],[1,u[3]]])for(let[Q,ht]of[[P+.05,.088],[P+.141,.088]]){let et=Dt(I,ht,.024,C,.005,tt,j*(O/2-.012),Q,0,1);et.rotation.z=Math.PI/2,ve(et,.06)}for(let j of[P+.05,P+.141]){let tt=Dt(I,.088,.024,O,.005,u[0],0,j,-C/2+.012,1);tt.quaternion.setFromRotationMatrix(new ie().makeBasis(new N(0,1,0),new N(0,0,1),new N(1,0,0))),ve(tt,.06)}let Y=1.5;bt(L,.016,.016,v*2+.04,o,0,0,0,12).rotation.z=Math.PI/2;for(let j of[-1,1]){let tt=j*(O/2+.012);Dt(L,.028,.028,C+.04,.004,a,tt,P-.022,0,1),It(L,[tt,P+.195,-C/2-.01],[tt,P+.195,C/2-.02],.013,a,8);for(let Q of[-C/2,0,C/2-.04])It(L,[tt,P-.02,Q],[tt,P+.195,Q],.013,a,8);de(L,[[tt,P-.022,C/2-.02],[j*.36,P-.025,.92],[j*.31,.002,Y]],.015,a,14,8),It(L,[j*.36,0,0],[tt,P-.022,.16],.012,o,6),It(L,[j*.36,0,0],[tt,P-.022,-.16],.012,o,6)}Dt(L,O+.04,.026,.026,.004,a,0,P-.022,-C/2,1),Dt(L,O+.04,.026,.026,.004,a,0,P-.022,C/2-.02,1),It(L,[-.36,P-.024,.92],[.36,P-.024,.92],.012,a,8),It(L,[-.31,.002,Y],[.31,.002,Y],.014,a,8);for(let j of[-1,1])It(A,[j*.34,P-.02,-C/2+.05],[j*.34,P-.105,-C/2+.03],.013,o,8);It(A,[-.34,P-.085,-C/2+.035],[.34,P-.085,-C/2+.035],.01,o,6);function G(j,tt,Q,ht,et,nt=0){let st=be(j,"sack_"+j.children.length,Q,ht,et);st.rotation.y=nt;let pt=Xt(st,.52,.17,.34,tt,0,.085,0,16,10);pt.geometry.rotateZ(Math.PI/2);let wt=pt.geometry.attributes.position;for(let yt=0;yt<wt.count;yt++){let dt=wt.getX(yt),vt=wt.getY(yt),ut=wt.getZ(yt),Tt=Math.max(0,(Math.abs(dt)-.62)/.38),Et=1-.5*Tt*Tt,Gt=vt<-.45?-.45+(vt+.45)*.3:vt,gt=1+.12*(1-Math.abs(dt));wt.setXYZ(yt,dt,Gt*Et,ut*Et*gt)}pt.geometry.computeVertexNormals(),ve(pt,.06);for(let yt of[-1,1])Xt(st,.05,.035,.07,tt,yt*.262,.07,0,8,5);return st}let T=P+.013,X=G(F,_,-.04,T,-.36,.06),lt=G(F,p,.03,T,-.01,-.08),at=Xt(F,.34,.03,.28,p,.12,T+.012,.36,12,6);at.rotation.y=.12,ve(at,.06);let q=Xt(F,.3,.024,.2,p,.1,T+.032,.33,12,6);q.rotation.y=-.1;let Z=n("extraSack",F,-.01,T+.165,-.19);G(Z,_,0,0,0,-.18),Z.scale.setScalar(1e-4),Z.visible=!1;let K=n("dust",e),J=[];for(let j=0;j<4;j++){let tt=be(K,"dust"+j,0,.03,-.62),Q=St("#bdac8e",{transparent:!0,depthWrite:!1,opacity:.55});for(let[ht,et,nt,st]of[[0,0,0,.09],[.04,.02,.02,.06],[-.035,.015,-.02,.055]])Xt(tt,st,st*.6,st*.8,Q,ht,et,nt,8,5);tt.scale.setScalar(1e-4),tt.visible=!1,J.push([tt,Q])}S.updateMatrixWorld(!0);let B=S.matrixWorld.clone().invert(),$=[],rt=new N;for(let j of[I,L,A])j.traverse(tt=>{if(!tt.isMesh)return;let Q=tt.geometry.attributes.position;for(let ht=0;ht<Q.count;ht++)rt.fromBufferAttribute(Q,ht).applyMatrix4(tt.matrixWorld).applyMatrix4(B),$.push(rt.clone())});function E(j){let tt=Math.cos(j),Q=Math.sin(j),ht=1/0;for(let et=0;et<$.length;et++){let nt=$[et].y*tt-$[et].z*Q;nt<ht&&(ht=nt)}return ht}let w=0,z=.4;for(let j=0;j<28;j++){let tt=(w+z)*.5;d+E(tt)>.002?w=tt:z=tt}let U=w,b=-.75,R=0;for(let j=0;j<28;j++){let tt=(b+R)*.5;d+E(tt)>.002?R=tt:b=tt}let V=R;return r(2.8,(j,tt,Q)=>{if(!Q){S.rotation.x=U,S.position.y=d,Z.visible=!1,Z.scale.setScalar(1e-4),J.forEach(([Qt])=>{Qt.visible=!1,Qt.scale.setScalar(1e-4)});return}let ht=_t(tt,0,.125),et=_t(tt,.75,.91),nt=tt>.005&&tt<.91;if(Z.visible=nt,nt){let Qt=(1-ht*ht)*.85,me=.1*jt(_t(tt,.118,.15)),le=.055*jt(_t(tt,.375,.455)),Kt=1-Ft(et);Z.position.y=T+.165+Qt+le,Z.scale.set(Kt*(1+me*.5),Kt*(1-me),Kt*(1+me*.5))}else Z.scale.setScalar(1e-4);let st=.05*jt(_t(tt,.375,.455));X.position.y=T+st,lt.position.y=T+st*.88;let pt=.03*jt(_t(tt,.143,.196)),wt=Rr(_t(tt,.196,.429),1.35),yt=tt>.429&&tt<.75?Math.sin(Pt*2.2*_t(tt,.429,.75))*Math.exp(-3.4*_t(tt,.429,.75))*.09:0,dt=Ft(_t(tt,.75,.945)),vt=Math.max(0,Math.min(1.06,wt*(1-dt)+yt)),ut=U+pt+(V-U)*vt,Tt=.04*jt(_t(tt,.375,.405)),Et=.035*jt(_t(tt,.925,.955)),Gt=1-Tt-Et,gt=1+(Tt+Et)*.5;S.scale.set(gt,Gt,gt),ut<V&&(ut=V),S.rotation.x=ut;let zt=E(ut)*Gt;S.position.y=Math.max(d,.002-zt);let Ot=-.15*vt;M.rotation.x=Ot,x.rotation.x=Ot,J.forEach(([Qt,me],le)=>{let Kt=_t(tt,.375+le*.01,.56+le*.01);if(Qt.visible=Kt>0&&Kt<1,!Qt.visible)return;let Lt=(le-1.5)*.16;Qt.position.set(Lt+(le%2?.06:-.06)*Kt,.035+.09*Kt,-.6-.14*Kt),Qt.scale.setScalar(.55+Kt*1.15),me.opacity=.55*(1-Kt)})})}function Sm(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function bp(i={}){let t=Sm(i.seed??47),{stage:e,part:n,finish:r}=ye("popper",i),s=ue((dt,vt)=>{dt.fillStyle="#3a3734",dt.fillRect(0,0,vt,vt);let ut=dt.createLinearGradient(0,vt*.25,0,vt*.85);ut.addColorStop(0,"rgba(20,18,16,0.1)"),ut.addColorStop(.5,"rgba(18,16,14,0.55)"),ut.addColorStop(1,"rgba(42,36,30,0.2)"),dt.fillStyle=ut,dt.fillRect(0,0,vt,vt);for(let Tt of[.3,.7])for(let Et=0;Et<16;Et++)dt.fillStyle="rgba(120,70,44,0.28)",dt.fillRect(vt*Tt+(Et%3-1)*3,Et/16*vt,3,vt*.03)},512),a=Rt(St("#ffffff",{map:s,flatShading:!0}),"iron",{age:.36,fade:.14,flatShading:!0,metalness:.56,normalScale:.44}),o=Rt("#58534b","iron",{age:.6,fade:.14,flatShading:!0,metalness:.55,normalScale:.4}),l=Rt("#b9673f","enamel",{age:.55,fade:.2,flatShading:!0,metalness:.32,normalScale:.34}),c=Rt("#d4a43a","enamel",{age:.35,fade:.15,flatShading:!0,normalScale:.28}),h=Rt("#8c6645","timber",{age:.45,fade:.14,flatShading:!0,normalScale:.32}),u=Rt("#2e2c2a","rubber",{age:.35,flatShading:!1,normalScale:.24}),p=Rt("#c9b58a","canvas",{age:.42,fade:.15,flatShading:!1,normalScale:.26}),f=ue((dt,vt)=>{dt.fillStyle="#e8dfc8",dt.fillRect(0,0,vt,vt);let ut=vt/2,Tt=vt/2,Et=vt*.4;dt.strokeStyle="#a8392c",dt.lineWidth=vt*.045,dt.beginPath(),dt.arc(ut,Tt,Et*.76,-.35,.85),dt.stroke(),dt.strokeStyle="#332d26";for(let Gt=0;Gt<=10;Gt++){let gt=-Math.PI*1.2+Gt/10*Math.PI*1.45;dt.lineWidth=Gt%2===0?5:3,dt.beginPath(),dt.moveTo(ut+Math.cos(gt)*Et*.64,Tt+Math.sin(gt)*Et*.64),dt.lineTo(ut+Math.cos(gt)*Et*.86,Tt+Math.sin(gt)*Et*.86),dt.stroke()}},256),_=St("#ffffff",{map:f,flatShading:!1}),d=St("#a8392c",{flatShading:!0}),v=ue((dt,vt)=>{dt.fillStyle="#f2ede0",dt.fillRect(0,0,vt,vt);for(let ut=0;ut<650;ut++){let Tt=ut*193%509/509*vt,Et=ut*317%503/503*vt;dt.fillStyle=ut%3===0?"#e5dcc3":ut%2===0?"#fbfaf5":"#f4efe2",dt.beginPath(),dt.ellipse(Tt,Et,5.5,3.2,ut%7*.45,0,Pt),dt.fill()}},256),m=Rt(St("#ffffff",{map:v,flatShading:!1}),"rubber",{age:.1,flatShading:!1,normalScale:.25}),g=-.22,y=.56,M=n("stand",e,g,0,0),x=.22,S=.18,I=.47;for(let dt of[-1,1])for(let vt of[-1,1])It(M,[dt*(x+.02),.008,vt*(S+.02)],[dt*x,I,vt*S],.014,o,6),ve(we(M,.044,.012,.044,o,dt*(x+.02),.006,vt*(S+.02)),.08);Dt(M,x*2+.04,.026,.028,.003,o,0,I,-S,1),Dt(M,x*2+.04,.026,.028,.003,o,0,I,S,1);for(let dt of[-1,1])Dt(M,.028,.026,S*2+.03,.003,o,dt*x,I,0,1),It(M,[dt*(x+.01),.16,-S],[dt*(x+.01),.16,S],.011,o,6);It(M,[-x,.26,-S],[x,.26,-S],.011,o,6),It(M,[-x,.26,S],[x,.26,S],.011,o,6);for(let dt of[-1,1]){let vt=dt*.255;It(M,[vt,I,-.055],[vt,y,0],.013,o,6),It(M,[vt,I,.055],[vt,y,0],.013,o,6),bt(M,.022,.022,.032,o,vt,y,0,10).rotation.z=Math.PI/2}It(M,[-.255,y+.01,-.03],[-.255,y+.22,-.03],.011,o,6),It(M,[-.255,y+.22,-.03],[0,y+.22,0],.011,o,6),It(M,[0,y+.22,0],[0,y+.26,0],.01,o,6);let L=n("gauge",M,0,y+.295,0),A=bt(L,.068,.068,.028,c,0,0,0,16);A.rotation.x=Math.PI/2;let F=bt(L,.058,.058,.004,_,0,0,.014,16);F.rotation.x=Math.PI/2;let P=n("needle",L,0,0,.019);we(P,.006,.044,.003,d,0,.018,0),bt(P,.009,.009,.005,o,0,0,0,8).rotation.x=Math.PI/2,P.rotation.z=.72;let C=n("drum",M,0,y,0),O=n("drumBody",C),H=he(O,[[.001,-.275],[.095,-.275],[.125,-.225],[.132,-.14],[.132,.14],[.122,.235],[.112,.265],[.095,.265],[.095,.245]],a,18);H.rotation.z=-Math.PI/2,ve(H,.07),bt(O,.014,.014,.6,o,-.02,0,0,10).rotation.z=Math.PI/2;for(let dt of[-.11,.11]){let vt=pe(O,.133,.011,o,dt,0,0,18,6);vt.rotation.y=Math.PI/2;for(let ut=0;ut<4;ut++){let Tt=ut/4*Pt+.35,Et=bt(O,.009,.009,.02,o,dt,Math.cos(Tt)*.142,Math.sin(Tt)*.142,6);Et.rotation.x=-Tt}}let Y=n("drumLid",C,.265,-.112,0),G=he(Y,[[.114,0],[.112,.016],[.088,.044],[.042,.062],[.001,.066]],o,18,0,.112,0);G.rotation.z=-Math.PI/2,bt(Y,.012,.012,.045,o,0,0,0,8).rotation.x=Math.PI/2,Dt(Y,.022,.028,.026,.003,o,.015,.215,0,1);let T=n("crank",M,-.3,y,0);It(T,[0,0,0],[-.045,0,0],.011,o,8),It(T,[-.045,0,0],[-.045,-.14,0],.01,o,8),bt(T,.016,.014,.095,h,-.095,-.14,0,12).rotation.z=Math.PI/2;let X=n("burner",M,0,.29,0);bt(X,.082,.062,.045,o,0,.022,0,14),pe(X,.072,.012,o,0,.045,0,14,6).rotation.x=Math.PI/2,It(X,[-.14,.015,-.06],[0,.015,0],.01,o,8);let lt=St("#6f8fd8",{emissive:"#6f8fd8",emissiveIntensity:.85,transparent:!0,opacity:.7,flatShading:!0}),at=[];for(let[dt,vt,ut]of[[-.032,.024,.055],[.036,.012,.05],[-.005,-.035,.052]]){let Tt=new Wt(new ss(.022,ut,8),lt);Tt.position.set(dt,.072,vt),Tt.castShadow=!1,X.add(Tt),at.push([Tt,ut])}let q=-.66,Z=-.14,K=.145,J=n("tank",e,q,0,Z);ve(he(J,[[.092,0],[.112,.005],[.112,.042],[.145,.065],[.145,.34],[.132,.41],[.068,.46],[.042,.465]],l,18),.06);for(let dt of[.85,2.3,-2.3,-.85])It(J,[Math.cos(dt)*.088,.455,Math.sin(dt)*.088],[Math.cos(dt)*.086,.545,Math.sin(dt)*.086],.011,l,6);pe(J,.088,.011,l,0,.545,0,16,6).rotation.x=Math.PI/2,bt(J,.014,.016,.055,o,0,.49,0,8),bt(J,.028,.028,.01,o,0,.522,0,10),de(J,[[.02,.5,.01],[.18,.44,.05],[.24,.22,.08],[.3,.3,.08]],.01,u,16,6);let B=.1,$=.9,rt=.5,E=.3,w=.2,z=n("cage",e,rt,0,0);for(let dt of[-.3,.3])It(z,[dt,.006,-.17],[dt,.135,-.11],.008,o,5),It(z,[dt,.006,.17],[dt,.135,.11],.008,o,5),It(z,[dt,.008,-.17],[dt,.008,.17],.007,o,5);for(let dt=0;dt<6;dt++){let vt=-.4+dt/5*.8,ut=pe(z,w,.006,o,vt,E,0,16,5);ut.rotation.y=Math.PI/2}for(let dt=0;dt<8;dt++){let vt=dt/8*Pt+.15,ut=E+Math.sin(vt)*w,Tt=Math.cos(vt)*w;It(z,[-.4,ut,Tt],[.4,ut,Tt],.0055,o,5)}let U=n("sack",e,.54,0,.31);ve(he(U,[[.001,0],[.13,0],[.155,.08],[.145,.22],[.132,.3],[.148,.32],[.125,.29]],p,14),.06);let b=pe(U,.138,.022,p,0,.31,0,14,6);b.rotation.x=Math.PI/2,Xt(U,.24,.11,.24,m,0,.295,0,12,7);let R=n("puffs",e),V=new ti(1,6,4),W=[St("#fcfaf4",{roughness:.65}),St("#efe7d2",{roughness:.68}),St("#e2d6b6",{roughness:.72})],j=.55,tt=2.75,Q=1/120,ht=Math.round((tt-j)/Q),et=90,nt=[];for(let dt=0;dt<et;dt++){let vt=W[dt<8?2:dt%2],ut=new Wt(V,vt);ut.castShadow=!1,ut.position.set(g+.275,y,0),ut.scale.setScalar(1e-4),ut.visible=!1,R.add(ut);let Tt=.8+t()*.45,Et=t()*.07,Gt=1.65+t()*1,gt=g+.275+(t()-.5)*.02,zt=y+(t()-.5)*.08,Ot=(t()-.5)*.08,Qt=1.2+t()*1,me=.5+t()*1.1,le=(t()-.5)*.5,Kt=t()*Pt,Lt=t()*Pt,xe=(t()-.5)*14,it=[];for(let Pe=0;Pe<=ht;Pe++){if(Pe*Q<Et){it.push([gt,zt,Ot]);continue}it.push([gt,zt,Ot]);let Re=zt;me-=9.8*Q,gt+=Qt*Q,zt+=me*Q,Ot+=le*Q,gt>$-.03&&gt-Qt*Q<=$-.03&&zt<E+w&&(gt=$-.03,Qt=-Math.abs(Qt)*.3),gt>=B&&gt<=$&&Math.abs(Ot)<=.165&&Re>=.095&&zt<.105?(zt=.105,-me>.35?(me*=-.28,Qt*=.65,le*=.65):(me=0,Qt*=.6,le*=.6)):zt<.024&&(zt=.024,-me>.35?(me*=-.28,Qt*=.58,le*=.58):(me=0,Qt*=.82,le*=.82))}nt.push({mesh:ut,sizeMul:Tt,delay:Et,dieT:Gt,yaw:Kt,pitch:Lt,spin:xe,frames:it})}let st=n("smoke",e),pt=new ti(1,7,5),wt=[];for(let dt=0;dt<5;dt++){let vt=St("#dcd4c4",{transparent:!0,depthWrite:!1,opacity:.62}),ut=new Wt(pt,vt);ut.castShadow=!1,ut.position.set(g+.275,y,0),ut.scale.setScalar(1e-4),ut.visible=!1,st.add(ut),wt.push({mesh:ut,mat:vt,ox:.12+dt*.11,oy:y-.02+(t()-.5)*.1,oz:(t()-.5)*.18,baseR:.08+t()*.05})}let yt=2.9;return r(yt,(dt,vt,ut,Tt=1)=>{let Et=Pt*.25*dt;C.rotation.x=Et,T.rotation.x=Et;let Gt=ut?Tt:1;if(!ut){P.rotation.z=.72+.03*Ie(dt,4.5),at.forEach(([Lt,xe],it)=>{let Pe=1+.1*Ie(dt+it*.21,5.2);Lt.scale.set(Pe,Pe,Pe),Lt.position.y=.048+xe*Pe*.45}),nt.forEach(Lt=>{Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4)}),wt.forEach(Lt=>{Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4)});return}let gt=vt*yt;if(gt<.55)P.rotation.z=.72+.03*Ie(dt,4.5)*Gt-1.6*Ue(_t(gt,0,.45));else if(gt<1.35){let Lt=_t(gt,.55,.68),xe=_t(gt,.68,1.35),it=Math.abs(Math.sin(Pt*1.4*xe))*Math.exp(-3.8*xe)*.25;P.rotation.z=(.72-1.6)*(1-Ft(Lt))+.72*Ft(Lt)-it}else P.rotation.z=.72+.03*Ie(dt,4.5)*Gt;let zt=gt<.45?.005*Ft(_t(gt,.05,.45))*Math.sin(gt*95):0,Ot=gt>=.45&&gt<.55?-.01*Ft(_t(gt,.45,.55)):0,Qt=_t(gt,.55,1.55),me=gt>=.55&&gt<1.6?-.08*Math.exp(-3.6*Qt)*Math.cos(Pt*1.15*Qt)*(1-Ft(_t(Qt,.75,1))):0,le=.06*jt(_t(gt,.55,.65));if(M.scale.set(1+le*.5,1-le,1+le*.5),M.position.set(g+zt+Ot+me,Math.abs(zt)*.25,zt*.4),gt>=.55&&gt<2.75){let Lt=Rr(_t(gt,.55,.67)),xe=_t(gt,.67,1.55),it=xe>0&&xe<1?yn(xe,2.4,4.6)*.35:0,Pe=Ft(_t(gt,1.65,2.68)),Tn=(1.9*Lt*(1-.48*Ft(_t(gt,.67,1.15)))+it)*(1-Pe);Y.rotation.z=-Math.max(0,Math.min(2.05,Tn))}if(gt>=.55&&gt<1.65){let Lt=_t(gt,.55,1.65),xe=.08*yn(Lt,2,4)*(1-Ft(_t(Lt,.72,1)));J.rotation.z=xe,J.position.y=K*Math.abs(Math.sin(xe))}let Kt=1-Ft(_t(vt,.92,.98));at.forEach(([Lt,xe],it)=>{let Pe=1+.09*Kt*Math.sin(gt*18+it*2.1);Lt.scale.set(Pe,Pe,Pe),Lt.position.y=.048+xe*Pe*.45}),wt.forEach((Lt,xe)=>{let it=_t(gt,.55+xe*.02,2.35+xe*.04);if(it<=0||it>=1){Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4);return}Lt.mesh.visible=!0,Lt.mesh.position.set(Lt.ox+it*.55,Lt.oy+it*.42,Lt.oz*(.6+it)),Lt.mesh.scale.setScalar(Lt.baseR*(.65+2.2*it)),Lt.mat.opacity=.62*Math.sin(Math.PI*it)*(1-.5*it)}),nt.forEach(Lt=>{let xe=gt-j;if(xe<Lt.delay||gt>=Lt.dieT){Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4);return}let it=Math.min(ht,Math.max(0,Math.floor(xe/Q))),[Pe,Tn,Re]=Lt.frames[it],Oi=_t(gt,Lt.dieT-.25,Lt.dieT),On=Lt.sizeMul*(1-Oi);if(On<=.02){Lt.mesh.visible=!1,Lt.mesh.position.set(g+.275,y,0),Lt.mesh.scale.setScalar(1e-4);return}Lt.mesh.visible=!0,Lt.mesh.position.set(Pe,Tn,Re),Lt.mesh.rotation.set(Lt.pitch+xe*Lt.spin,Lt.yaw+xe*Lt.spin*.7,0),Lt.mesh.scale.set(.0176*On,.0096*On,.0104*On)})})}function Tm(i={}){let t=yp(i),e=[];t.root.traverse(s=>{s.isGroup&&s!==t.root&&e.push([s,s.position.clone()])});let n=!1,r={root:t.root,parts:t.parts,triangles:t.triangleCount,idleEnabled:i.idle!==!1,update(s){for(let[a,o]of e)a.position.copy(o);r.idleEnabled||n?t.update(s):t.update(0)},playGag(){return n=!0,t.playGag().finally(()=>{n=!1})},setDrawer:t.setDrawer,toggleDrawer:t.toggleDrawer,isDrawerOpen:t.isDrawerOpen,dispose(){t.dispose()}};return r}var Hh=[["mompe","\uAF43\uBB34\uB2AC \uBAB8\uBE7C",lp,14e3,"\uAE30\uB465 1.6 m \xB7 \uBC14\uC9C0 \uC57D 1.3 m","\uBC14\uB78C\uC774 \uBD88\uBA74 \uD5C8\uB9AC\uC5D0 \uACE0\uC815\uB41C \uBC14\uC9D3\uB2E8\uC774 \uC544\uB798\uB85C \uAC08\uC218\uB85D \uD06C\uAC8C \uD718\uACE0 \uC67C\uCABD \uC9D1\uAC8C\uAC00 \uBC8C\uC5B4\uC9D1\uB2C8\uB2E4.","\uCC44\uB3C4\uB97C \uB192\uC778 \uC9C4\uBD84\uD64D 512px \uB0A0\uC5FC\xB7\uC9C1\uC870 \uB178\uBA40\uB9F5, \uD5C8\uB9AC\uC5D0\uC11C \uBC11\uC704\uAE4C\uC9C0 \uD55C \uBAB8\uD310\uC73C\uB85C \uC774\uC5B4\uC9C0\uB2E4 \uAC00\uB791\uC774\uC5D0\uC11C \uB450 \uB2E4\uB9AC\uB85C \uAC08\uB77C\uC9C0\uB294 28\uAC01 \uACE1\uBA74 \uC2E4\uB8E8\uC5E3, \uBC1C\uBAA9 \uACE0\uBB34\uC904\uB85C \uC624\uBBC0\uB9B0 \uD48D\uC120\uD615 \uB2E4\uB9AC\uD1B5, \uAC89\uAC10\uC744 \uC548\uC73C\uB85C \uC811\uC5B4 \uBC15\uC740 \uD5C8\uB9AC \uACE0\uBB34\uC904 \uC811\uB2E8\uACFC \uC5F4\uB9B0 \uD5C8\uB9AC \uC785\uAD6C, \uAE30\uB465 \uBC27\uC904\xB7\uB3CC\xB7\uD480\uC78E\uACFC \uD568\uAED8 \uB4E4\uB9B4 \uB54C \uBCF4\uC774\uB294 \uD5C8\uB9AC\xB7\uBC1C\uBAA9 \uC548\uAC10 \uD14C\uB450\uB9AC\uC640 \uBB3C\uB9BC \uD648\xB7\uC2A4\uD504\uB9C1\uC774 \uC788\uB294 \uC785\uCCB4 \uBE68\uB798\uC9D1\uAC8C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-2.2,0,-1.25]],["walker-cart","\uD560\uBA38\uB2C8 \uC720\uBAA8\uCC28",cp,18e3,"\uB108\uBE44 0.55 m \xB7 \uB192\uC774 0.85 m","\uC720\uBAA8\uCC28\uAC00 1 m\uB97C \uB0B4\uB2EC\uB824 \uAE09\uC815\uAC70\uD55C \uB4A4 \uCC9C\uCC9C\uD788 \uC81C\uC790\uB9AC\uB85C \uB3CC\uC544\uC635\uB2C8\uB2E4.","\uCFE0\uC158 \uB4F1\uBC1B\uC774\xB7\uCE90\uC2A4\uD130 \uD3EC\uD06C\xB75\uC2A4\uD3EC\uD06C \uBC14\uD034\uC640 \uD568\uAED8 \uBCF4\uC790\uAE30 \uC18D \uD770 \uBFCC\uB9AC\xB7\uC794\uBFCC\uB9AC\xB7\uD770 \uB300\uAE4C\uC9C0 \uC774\uC5B4\uC9C4 \uD1B5\uB300\uD30C, \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC14\uAD6C\uB2C8 \uC548\uCABD \uBC30\uCD94\xB7\uBB34\xB7\uC0AC\uACFC\xB7\uBCF4\uB530\uB9AC\uB97C \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[-1.52,0,.35]],["kimchi","\uD3EC\uAE30\uAE40\uCE58",hp,28e3,"\uAE38\uC774 \uC57D 0.35 m","\uBC11\uB3D9\uC744 \uCD95\uC73C\uB85C \uAE40\uCE58\uB97C \uD718\uB450\uB974\uBA74 \uBC30\uCDA7\uC78E\uC774 \uBC8C\uC5B4\uC9C0\uACE0 \uC591\uB150 \uBC29\uC6B8\uC774 \uBC14\uB2E5\uC5D0 \uD291\uB2C8\uB2E4.","\uB0B4\uBD80 \uB808\uD37C\uB7F0\uC2A4(kimchi-inside)\uC5D0 \uB9DE\uCD98 4\uB2E8 \uB3D9\uC2EC\uC6D0 \uAD6C\uC870(\uC18D\uB300\xB7\uBC84\uD130\uC610\uB85C\uC6B0 \uC18D\uC2EC \uBD09\uC624\uB9AC\xB7\uB0B4/\uC911/\uAC89\uC78E)\uC640 \uCD08\uC2B9\uB2EC\uD615 \uC591\uB150 \uD328\uB4DC\xB7\uBB34\uCC44\xB7\uCABD\uD30C\xB7\uB9C8\uB298\xB7\uCC38\uAE68 \uC18C\uB97C \uCC44\uC6B0\uACE0, \uC6D0\uC2EC\uB825\xB7\uAC10\uC1E0 \uD0C4\uC131\xB7\uD3EC\uBB3C\uC120 \uB099\uD558 \uBB3C\uB9AC \uB3D9\uC791\uC744 \uC801\uC6A9\uD588\uC2B5\uB2C8\uB2E4.",[.22,0,1.39]],["tiller","\uACBD\uC6B4\uAE30",up,24e3,"\uCC38\uC870\uD615 \uAE38\uC774 \uC57D 2.3 m","\uC2DC\uB3D9\uC774 \uAC78\uB9AC\uBA74 \uBC30\uAE30\uAD6C\uC5D0\uC11C \uC791\uC740 \uB9E4\uC5F0 \uB2E4\uC12F \uBC88\uACFC \uD070 \uB9E4\uC5F0 \uD55C \uBC88\uC774 \uD53C\uC5B4\uC624\uB985\uB2C8\uB2E4.","V\uC790 \uC250\uBE0C\uB860 \uD0C0\uC774\uC5B4, 6\uC2A4\uD3EC\uD06C \uD50C\uB77C\uC774\uD720, \uC774\uC911 \uBCA8\uD2B8\uC640 \uD568\uAED8 \uB808\uC778\uCEA1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC18D\uBE48 \uBC30\uAE30\uAD00 \uADF8\uC744\uC74C \uAD6C\uBA4D\xB7\uD78C\uC9C0 \uC554, \uB77C\uB514\uC5D0\uC774\uD130 \uB0B4\uBD80 \uCF54\uC5B4\xB7\uB465\uADFC \uB9E4\uC5F0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[1.83,0,-.12]],["village-speaker","\uB9C8\uC744 \uBC29\uC1A1 \uD655\uC131\uAE30",dp,16e3,"\uC804\uBD07\uB300 2.2 m \xB7 \uAC00\uB85C\uB300 1.55 m","\uB450 \uB098\uD314\uC5D0\uC11C \uBC29\uC1A1 \uCC28\uC784\uC5D0 \uB9DE\uCDB0 \uB124 \uCC28\uB840 \uC74C\uD30C \uACE0\uB9AC\uAC00 \uD37C\uC9D1\uB2C8\uB2E4.","\uB3C4\uC790\uAE30 \uC560\uC790\xB7\uB9C8\uC744\uBC29\uC1A1 \uD45C\uC9C0\uD310\xB7\uC544\uC5F0 \uB098\uD314\uACFC \uD568\uAED8 \uB098\uD314 \uB0B4\uBD80 \uC74C\uD5A5 \uD0C0\uACF5 \uB9C1\xB7\uB3C4\uD30C\uAD00 \uBAA9, \uD6C4\uBA74 \uBC29\uC218 \uCF00\uC774\uBE14 \uAE00\uB79C\uB4DC \uCEE4\uB125\uD130, \uD45C\uC9C0\uD310 \uB4B7\uBA74 \uCCA0\uC81C \uBE0C\uB798\uD0B7\uC744 \uCD94\uAC00\uD588\uC2B5\uB2C8\uB2E4.",[-.32,0,-1.62]],["jangdok","\uC7A5\uB3C5\uB300",pp,2e4,"\uCC38\uC870\uD615 \uD070 \uB3C5 \uC57D 0.64 m","\uC791\uC740 \uB3C5\uBD80\uD130 \uB69C\uAED1\uC774 \uC19F\uACE0 \uD070 \uB3C5\uBD80\uD130 \uB0B4\uB824\uC549\uC544 \uB450 \uBC88 \uB2EC\uADF8\uB77D\uAC70\uB9BD\uB2C8\uB2E4.","18\uAC01 \uC720\uC57D \uC639\uAE30\xB7\uC790\uC5F0\uC11D \uB3CC\uB2E8\xB7\uB204\uB7F0 \uBB34\uBA85\uCC9C \uB36E\uAC1C\uC640 \uB9E4\uB4ED\uACFC \uD568\uAED8 \uB69C\uAED1 \uC548\uCABD \uD14C\uB450\uB9AC \uD131, \uD070 \uB3C5(\uAC04\uC7A5\xB7\uCC38\uC22F\xB7\uAC74\uACE0\uCD94)\xB7\uC911\uAC04 \uB3C5(\uACE0\uCD94\uC7A5)\xB7\uC791\uC740 \uB3C5(\uB41C\uC7A5) \uB0B4\uBD80 \uC7A5\uB958 \uD45C\uBA74\uC744 \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.",[1.04,0,-1.73]],["darai","\uBE68\uAC04 \uACE0\uBB34 \uB2E4\uB77C\uC774",fp,12e3,"\uC9C0\uB984 0.80 m \xB7 \uAE4A\uC774 0.30 m","\uB2E4\uB77C\uC774\uAC00 \uBAA8\uC11C\uB9AC\uB85C \uC77C\uC5B4\uC120 \uB4A4 \uAE30\uC6B8\uAE30 \uBC29\uD5A5\uC774 \uB3CC\uBA70 \uBA3C\uC9C0\uB97C \uB0B4\uACE0 \uC8FC\uC800\uC549\uC2B5\uB2C8\uB2E4.","48\uAC01 \uACE0\uBB34 \uBAB8\uCCB4\xB71024px \uBB3C\uB54C\uC640 \uAE01\uD798\uC5D0 \uB354\uD574 \uB4A4\uC9D1\uD600 \uD68C\uC804\uD560 \uB54C \uB4DC\uB7EC\uB098\uB294 \uBC11\uBC14\uB2E5 2\uB2E8 \uB3D9\uC2EC\uC6D0 \uBC14\uB2E5 \uB9C1, 8\uAC1C \uBC29\uC0AC\uD615 \uBCF4\uAC15 \uB9AC\uBE0C, \uC0AC\uCD9C \uAC8C\uC774\uD2B8 \uD754\uC801\uACFC 3\uACB9 \uBA3C\uC9C0 \uAD6C\uB984\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-.57,0,1.12]],["crt-tv","\uBE0C\uB77C\uC6B4\uAD00 TV",mp,18e3,"\uB108\uBE44 0.70 m \xB7 \uC548\uD14C\uB098 \uD3EC\uD568 \uC57D 1.04 m","TV\uAC00 \uBC1C\uB05D\uC5D0\uC11C \uB35C\uCEF9\uD558\uACE0 \uD654\uBA74\uC774 \uB450 \uBC88 \uAD6C\uB978 \uB4A4 \uCEEC\uB7EC\uBC14\uAC00 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.","\uACE0\uAD11\uD0DD \uCCAD\uB85D \uC720\uB9AC\xB7\uBCA0\uBCA8 \uD569\uD310 \uCE90\uBE44\uB2DB\xB73\uB2E8 \uC548\uD14C\uB098\uC640 \uD568\uAED8 \uBD80\uD488 \uD3BC\uCE58\uAE30 \uBC0F \uD1B5\uD48D\uAD6C\uC5D0\uC11C \uBCF4\uC774\uB294 \uB0B4\uBD80 CRT \uAE54\uB54C\uAE30, \uAD6C\uB9AC \uD3B8\uD5A5 \uCF54\uC77C, \uB179\uC0C9 PCB \uAE30\uD310\uACFC \uC2A4\uD53C\uCEE4 \uCF58\uC744 \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.",[-2.33,0,1.22]],["rice-cooker","\uAF43\uBB34\uB2AC \uBCF4\uC628\uBC25\uC1A5",gp,16e3,"\uC9C0\uB984 \uC57D 0.32 m \xB7 \uC190\uC7A1\uC774 \uD3EC\uD568 \uC57D 0.37 m","\uC555\uB825\uC774 \uCC28\uBA74 \uC190\uC7A1\uC774\uAC00 \uB4A4\uB85C \uC816\uD600\uC9C0\uACE0 \uB69C\uAED1\uC774 \uB4E4\uB9AC\uBA70 \uAE40\uC774 \uCE58\uC19F\uC2B5\uB2C8\uB2E4.","\uC815\uBA74 \uC911\uC559 \uAF43\uBB34\uB2AC \uB760\xB7\uC2AC\uB86F \uC99D\uAE30\uAD6C\uC640 \uD568\uAED8 \uB69C\uAED1\uC774 \uC5F4\uB9B4 \uB54C \uB4DC\uB7EC\uB098\uB294 \uC218\uC704 \uB208\uAE08 \uB0B4\uC1A5 \uC18D \uC724\uAE30 \uB098\uB294 \uACE0\uBD09 \uD770\uC300\uBC25, \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uC18D\uB69C\uAED1\xB7\uACE0\uBB34 \uD328\uD0B9\xB7\uACBD\uCCA9\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.13,0,.76]],["stand-fan","\uC2A4\uD0E0\uB4DC \uC120\uD48D\uAE30",_p,2e4,"\uB192\uC774 \uC57D 1.2 m \xB7 \uB9DD \uC9C0\uB984 0.62 m","\uB0A0\uAC1C\uAC00 \uD130\uBCF4\uB85C \uAC00\uC18D\uD558\uACE0 \uBC1B\uCE68\uC774 \uB450 \uBC88 \uB6F0\uBA70, \uB450 \uBC88\uC9F8 \uC810\uD504\uAC00 \uB354 \uB0AE\uC2B5\uB2C8\uB2E4.","\uB808\uD37C\uB7F0\uC2A4 \uBE44\uC728\uC5D0 \uB9DE\uCD98 \uBBFC\uD2B8 \uB3D4\xB7\uBC18\uD22C\uBA85 \uB0A0\uAC1C\xB714\uC0B4 \uCCA0\uB9DD\uACFC \uD568\uAED8 \uC810\uD504 \uC2DC \uBCF4\uC774\uB294 \uBC11\uBA74 \uC8FC\uCCA0 \uBB34\uAC8C\uCD94\xB7\uCCB4\uACB0 \uBCFC\uD2B8, \uBAA8\uD130 \uB0B4\uBD80 \uAD6C\uB9AC \uCF54\uC77C \uD78C\uD2B8\uC640 \uD68C\uC804\uCD95 \uBD80\uC2F1\uC744 \uBCF4\uAC15\uD588\uC2B5\uB2C8\uB2E4.",[.6,0,-.22]],["rice-dispenser","\uACC4\uB7C9 \uC300\uD1B5",Tm,3e3,"\uAC00\uB85C 0.40 m \xB7 \uB192\uC774 0.62 m","\uB808\uBC84\uB97C \uB204\uB974\uBA74 \uC300\uC774 \uC3DF\uC544\uC838 \uC11C\uB78D\uC774 \uB118\uCE58\uACE0 \uB69C\uAED1\uC774 \uD401 \uC5F4\uB9BD\uB2C8\uB2E4.","\uBAA8\uC11C\uB9AC\uB97C \uAE4E\uC740 \uD06C\uB9BC\uC0C9 2\uB2E8 \uBAB8\uD1B5\xB7\uAE08\uC18D \uB760\uC640 \uB9AC\uBCB3, \uD558\uB298\uC0C9 \uB808\uBC84\xB7\uAF43\uBB34\uB2AC \uB760, \uC300 \uCC3D \uC218\uC704, \uC606\uBA74 \uACC4\uB7C9 \uB2E4\uC774\uC5BC, \uC11C\uB78D \uC18D \uC300\uB354\uBBF8\uC640 200\uC54C \uB0B1\uC54C \uBB3C\uB9AC\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.8,0,.7],"rice-dispenser.jpg"],["yeontan-stove","\uC5F0\uD0C4 \uD654\uB355",xp,8e3,"\uD654\uB355 \uB192\uC774 0.38 m \xB7 \uC8FC\uC804\uC790 \uD3EC\uD568 0.62 m","\uC8FC\uC804\uC790\uAC00 \uB053\uC5B4 \uB69C\uAED1\uC774 \uD280\uACE0, \uC5F0\uD0C4\uC7AC\uAC00 \uB370\uAD74\uB370\uAD74 \uAD74\uB7EC\uAC11\uB2C8\uB2E4.","\uD568\uC11D \uC6D0\uD1B5 \uD654\uB355\xB722\uAD6C\uBA4D \uC5F0\uD0C4 \uB354\uBBF8\xB7\uAE68\uC9C4 \uC5F0\uD0C4\uC7AC\xB7\uC5F0\uD0C4\uC9D1\uAC8C\xB7\uC591\uC740 \uC8FC\uC804\uC790\uC640 \uBD88\uC528 \uBC1C\uAD11, \uADF8\uC744\uC74C\uACFC \uCC0C\uADF8\uB7EC\uC9D0\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[-1.2,0,-.75]],["handcart","\uB9AC\uC5B4\uCE74",Mp,9e3,"\uAE38\uC774 2.1 m \xB7 \uB108\uBE44 1.0 m","\uC9D0\uC744 \uD558\uB098 \uB354 \uC5B9\uC790 \uC190\uC7A1\uC774\uAC00 \uD558\uB298\uB85C \uC19F\uACE0 \uC9D0\uCE78 \uB4A4\uAC00 \uCFF5 \uB0B4\uB824\uC549\uC2B5\uB2C8\uB2E4.","\uB098\uBB34 \uD310\uC7AC \uC9D0\uCE78\xB7\uD68C\uCCAD\uC0C9 \uCCA0\uC81C \uD504\uB808\uC784\xB712\uC2A4\uD3EC\uD06C \uACE0\uBB34\uBC14\uD034\xB7\uC300\uC790\uB8E8 \uB450 \uD3EC\uB300\uC640 \uBE48 \uB9C8\uB300, \uC190\uC7A1\uC774 \uD398\uC778\uD2B8 \uBC97\uACA8\uC9D0\uACFC \uBC14\uD034 \uD759\uB54C\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[2.25,0,1.15]],["popper","\uBEE5\uD280\uAE30 \uAE30\uACC4",bp,1e4,"\uAC00\uB85C 1.6 m \xB7 \uB192\uC774 0.95 m","\uC555\uB825\uACC4\uAC00 \uB05D\uAE4C\uC9C0 \uC624\uB974\uBA74 \uBEE5! \uC18C\uB9AC\uC640 \uD568\uAED8 \uB69C\uAED1\uC774 \uC5F4\uB9AC\uACE0 \uD280\uBC25\uC774 \uC3DF\uC544\uC9D1\uB2C8\uB2E4.","\uADF8\uC744\uB9B0 \uBB34\uC1E0 \uC555\uB825\uD1B5\xB7\uD06C\uB7AD\uD06C\xB7\uB178\uB780 \uD14C \uC555\uB825\uACC4\xB7\uAC00\uC2A4 \uD654\uAD6C\uC640 \uC8FC\uD669 \uAC00\uC2A4\uD1B5\xB7\uCCA0\uB9DD \uD1B5\xB7\uD280\uBC25 \uC790\uB8E8, \uD280\uBC25 90\uC54C \uBB3C\uB9AC\uC640 \uBC18\uB3D9 \uBC00\uB9BC\uC744 \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[2.38,0,-1.65]],["hojokban","\uC5F4\uB450 \uBAA8 \uD638\uC871\uBC18",np,4e3,"\uC0C1\uD310 \uB108\uBE44 \uC57D 0.46 m","\uD55C\uCABD \uBC1C\uC774 \uB4E4\uC369\uC774\uACE0 \uBC18\uB300\uCABD\uC73C\uB85C \uD55C \uBC88 \uB354 \uD754\uB4E4\uB9B0 \uB4A4 \uC790\uB9AC\uB97C \uC7A1\uC2B5\uB2C8\uB2E4.","\uBD89\uC740 \uAC08\uC0C9 \uC5F4\uB450 \uBAA8 \uC0C1\uD310 \uC544\uB798\uC5D0 S\uC790\uB85C \uD71C \uB124 \uB2E4\uB9AC\uC640 \uC871\uB300\uB97C \uC9F0\uC2B5\uB2C8\uB2E4.",[-1.24,0,1.65]],["najeon-box","\uB9E4\uD654 \uC790\uAC1C\uD568",ip,4e3,"\uB108\uBE44 \uC57D 0.25 m","\uC55E \uC7A5\uC11D\uC774 \uB2EC\uB9B0 \uB69C\uAED1\uC774 \uC5F4\uB9AC\uBA74\uC11C \uC790\uC90F\uBE5B \uC548\uAC10\uC774 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.","\uAC80\uC740 \uCE60 \uC704\uC758 \uAC00\uC9C0\uC640 \uB2E4\uC12F \uC78E \uAF43\uC744 \uCF54\uB4DC\uB85C \uADF8\uB9AC\uACE0 \uAF43\uC78E\uB9C8\uB2E4 \uC790\uAC1C\uC758 \uBE5B\uAE54\uC744 \uB2EC\uB9AC\uD588\uC2B5\uB2C8\uB2E4.",[-1.77,0,1.77]],["yugi-setting","\uB18B\uC8FC\uBC1C\uACFC \uC218\uC800",rp,5e3,"\uC8FC\uBC1C \uC9C0\uB984 \uC57D 0.13 m","\uC190\uC7A1\uC774 \uB2EC\uB9B0 \uB69C\uAED1\uC774 \uB4E4\uB824 \uC8FC\uBC1C \uC548\uCABD\uC744 \uBCF4\uC5EC \uC8FC\uACE0 \uC0B4\uC9DD \uB2EC\uADF8\uB77D\uAC70\uB9BD\uB2C8\uB2E4.","\uB69C\uAED1 \uC788\uB294 \uC8FC\uBC1C\uACFC \uC5F4\uB9B0 \uAD6D\uB300\uC811\uC744 \uB098\uB780\uD788 \uB193\uACE0 \uAE34 \uC21F\uAC00\uB77D\uACFC \uC813\uAC00\uB77D\uC744 \uD55C \uBC8C\uB85C \uB9DE\uCDC4\uC2B5\uB2C8\uB2E4.",[-.95,0,2.05]],["gomusin","\uB313\uB3CC \uAC80\uC815 \uACE0\uBB34\uC2E0",sp,6500,"\uD55C \uC9DD \uAE38\uC774 \uC57D 0.25 m","\uBE48 \uACE0\uBB34\uC2E0 \uB450 \uC9DD\uC774 \uD55C \uBC1C\uC529 \uC5C7\uAC08\uB824 \uD3F4\uC9DD \uB701\uB2C8\uB2E4.","\uCF54\uC640 \uB4A4\uCD95\uC744 \uC62C\uB9AC\uACE0, \uBC1C\uB4F1\uC758 \uAC00\uB85C\uC904\uACFC \uAE4A\uAC8C \uD30C\uC778 \uC2E0 \uC548\uCABD\uC744 \uD55C \uC30D\uC73C\uB85C \uBE5A\uC5C8\uC2B5\uB2C8\uB2E4.",[-2.7,0,.65]],["dosirak","\uB09C\uB86F\uAC00 \uC591\uC740 \uB3C4\uC2DC\uB77D",op,8e3,"\uBAB8\uD1B5 \uB108\uBE44 \uC57D 0.19 m","\uB36E\uAC1C\uAC00 \uC606\uC73C\uB85C \uB4E4\uB9AC\uACE0 \uD770\uBC25 \uC704 \uB2EC\uAC40\uD504\uB77C\uC774\uAC00 \uD55C \uBC88 \uB4E4\uC369\uC785\uB2C8\uB2E4.","\uBAA8\uC11C\uB9AC\uB97C \uB465\uAE00\uB9B0 \uB178\uB780 \uAE08\uC18D \uD1B5, \uB9D0\uC544 \uC811\uC740 \uD14C\uB450\uB9AC, \uB20C\uB7EC \uCC0D\uC740 \uB69C\uAED1\uACFC \uAE40\uCE58 \uCE78\uC744 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4.",[-.18,0,1.95]]].map(([i,t,e,n,r,s,a,o,l=i+".png"])=>({id:i,name:t,create:e,budget:n,size:r,gag:s,difference:a,position:o,ref:l}));var Je=i=>document.getElementById(i),Wh=document.body.dataset.prefix,Sp=Hh.find(i=>i.id===document.body.dataset.item),wp=Je("stage"),wa=Je("scene"),xi=new ol({canvas:wa,antialias:!0,alpha:!1});xi.setPixelRatio(Math.min(devicePixelRatio,2));xi.shadowMap.enabled=!0;xi.shadowMap.type=Go;xi.toneMapping=ya;xi.toneMappingExposure=1.04;xi.outputColorSpace=ze;var ar=new gr,yi=new on(32,1,.003,80),Pr=new hl(yi,wa);Pr.enableDamping=!0;Pr.maxPolarAngle=Math.PI*.48;var{key:Xh}=Zd(ar,xi);Xh.shadow.intensity=.38;var Ps=new Wt(new We(120,120),St("#e0dfd4"));Ps.rotation.x=-Math.PI/2;Ps.receiveShadow=!0;Ps.position.y=-.012;ar.add(Ps);var Ir=new Ge;Ir.name="yard";ar.add(Ir);we(Ir,6.75,.12,4.85,"#b6a083",0,-.072,0);var Em="#927757",wm="#aa8b67";for(let i=0;i<10;i++){let t=-3.15+i*.7;bt(Ir,.031,.046,.47,Em,t,.235,-2.24,7)}for(let i of[.18,.36])It(Ir,[-3.16,i,-2.24],[3.16,i,-2.24],.026,wm,6);for(let i=0;i<33;i++){let t=-3.14+i*71%621*.01,e=-2.12+i*31%19*.008,n=.05+i%4*.018;for(let r of[-1,1])It(Ir,[t,0,e],[t+r*.025,n,e-.014],.009,"#888b63",3,.001)}var ri=Hh.map(i=>{let t=i.create();ar.add(t.root);let e=new Ge;return e.add(Kd(t.root).mesh),ar.add(e),{...i,api:t,contact:e}}),Am=Je("list"),Ap=new Map,Ae=null,Rs=!0,Fi=!1,jh=null,Cs=!1,fl=0;for(let i of ri){let t=document.createElement("button");t.className="row",t.setAttribute("aria-pressed","false");let e=new Image;e.src=Wh+"references/"+i.ref,e.alt="";let n=document.createElement("b");n.textContent=i.name;let r=document.createElement("small");r.textContent=i.api.triangles.toLocaleString()+" \u25B3",t.append(e,n,r),t.onclick=()=>gl(i),Am.append(t),Ap.set(i,t)}function Rm(i){let t=new Set;return i.root.traverse(e=>{e.isGroup&&!["motion",i.root.name].includes(e.name)&&t.add(e.name)}),[...t]}function Aa(){let i=new N,t=new N;Ae?(new Ye().setFromObject(Ae.api.root).getSize(t),new Ye().setFromObject(Ae.api.root).getCenter(i)):(i.set(0,.48,-.18),t.set(6.75,2.2,4.8)),Ae&&Cs&&(Ae.id==="walker-cart"?(i.z+=.5,t.z+=1.1,t.y=Math.max(t.y,1.24)):Ae.id==="kimchi"?(i.x=.065,t.x=.78,t.z=.68):Ae.id==="popper"?(i.x+=.22,t.x+=.55,t.y=Math.max(t.y,1.35)):Ae.id==="handcart"?(i.y+=.18,t.y=Math.max(t.y,1.35)):(t.multiplyScalar(Ae.id==="darai"?1.46:1.24),i.y+=t.y*.055));let e=Ae?Jd(Ae.id):new N(2.8,3.25,6.45),n=Ae?Math.max(t.y,t.x/yi.aspect,t.z*.72/yi.aspect,(t.x+t.z)*.49):Math.max(4.55,7.05/yi.aspect),r=(Ae?1.32:1.13)*n/(2*Math.tan(Tr.degToRad(yi.fov/2)))+(Ae?.id==="walker-cart"?.44:0);Pr.target.copy(i),yi.position.copy(i).addScaledVector(e.normalize(),r),Pr.minDistance=r*.2,Pr.maxDistance=r*3.2,Pr.update();let s=Ae?Math.max(n*1.25,1.2):5;Object.assign(Xh.shadow.camera,{left:-s,right:s,top:s,bottom:-s}),Xh.shadow.camera.updateProjectionMatrix()}function gl(i){Ae=i,Fi=!1,jh=null,Cs=!1,fl++;for(let e of ri)e.api.root.visible=!i||e===i,e.api.root.position.fromArray(i?[0,0,0]:e.position),e.api.root.rotation.y=!i&&e.id==="tiller"?-.68:0,e.contact.position.copy(e.api.root.position),e.contact.rotation.copy(e.api.root.rotation),e.contact.visible=e.api.root.visible,e.api.idleEnabled=Rs,e.api.update(0),Ap.get(e).setAttribute("aria-pressed",String(e===i));Ir.visible=!i,Ps.position.y=i?-6e-4:-.135,ar.background=new Zt(i?"#eeeee7":"#e2e2d4"),Ps.material.color.set(i?"#e3e3d7":"#d4d4c1"),Je("label").textContent=i?i.name:`\uC18C\uD488 ${ri.length}\uC885\uC774 \uB193\uC778 \uB9C8\uB2F9`,Je("gag").textContent=i?"\uAC1C\uADF8!":"\uBAA8\uB450 \uAC1C\uADF8!",Je("explode").hidden=!i,Je("explode").setAttribute("aria-pressed","false"),Je("explode").textContent="\uBD80\uD488 \uD3BC\uCE58\uAE30",Je("stats").textContent=i?i.api.triangles.toLocaleString()+" / "+i.budget.toLocaleString()+" \u25B3":ri.reduce((e,n)=>e+n.api.triangles,0).toLocaleString()+" \u25B3";let t=Je("detail");if(t.replaceChildren(),i){let e=document.createElement("a");e.href=Wh+"references/"+i.ref,e.target="_blank";let n=new Image;n.src=e.href,n.alt=i.name+" \uC0DD\uC131 \uB808\uD37C\uB7F0\uC2A4",e.append(n);let r=document.createElement("div"),s=document.createElement("h2");s.textContent=i.name;let a=document.createElement("p");a.className="muted",a.textContent=i.size;let o=document.createElement("p");o.textContent=i.gag;let l=document.createElement("a");l.href=Wh+"props/"+i.id+"/"+i.id+".preview.html",l.textContent="\uAC1C\uBCC4 \uBBF8\uB9AC\uBCF4\uAE30";let c=document.createElement("a");c.href=e.href,c.target="_blank",c.textContent="\uB808\uD37C\uB7F0\uC2A4 \uC6D0\uBCF8";let h=document.createElement("details"),u=document.createElement("summary");u.textContent="\uBD80\uD488\uACFC \uB808\uD37C\uB7F0\uC2A4 \uCC28\uC774";let p=document.createElement("p");p.textContent=Rm(i.api).join(" \xB7 ");let f=document.createElement("p");f.textContent=i.difference,h.append(u,f,p),r.append(s,a,o,c,l,h),t.append(e,r)}else{let e=document.createElement("div"),n=document.createElement("h2"),r=document.createElement("p");n.textContent="\uD55C \uB9C8\uB2F9\uC5D0 \uB193\uACE0 \uBCF4\uB294 \uC2E4\uC81C \uD06C\uAE30",r.textContent="\uC18C\uD488\uC744 \uB204\uB974\uBA74 \uAC00\uAE4C\uC774\uC11C \uB3CC\uB824 \uBCF4\uACE0, \uC0DD\uC131 \uC774\uBBF8\uC9C0\uC640 \uAC8C\uC784 \uBAA8\uB378\uC744 \uBE44\uAD50\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",e.append(n,r),t.append(e)}Aa()}Je("yard").onclick=()=>gl(null);Je("gag").onclick=()=>{Fi=!1,Rp();let i=++fl;Ae&&!Cs&&(Cs=!0,Aa()),Promise.all((Ae?[Ae]:ri).map(t=>(t.contact.visible=!1,t.api.playGag()))).then(()=>{if(i===fl)for(let t of Ae?[Ae]:ri)t.contact.visible=t.api.root.visible&&!Fi;i===fl&&Cs&&(Cs=!1,Aa())})};Je("idle").onclick=()=>{Rs=!Rs,ri.forEach(i=>i.api.idleEnabled=Rs),Je("idle").setAttribute("aria-pressed",String(Rs)),Je("idle").textContent="\uB300\uAE30 \uB3D9\uC791 "+(Rs?"\uCF1C\uC9D0":"\uAEBC\uC9D0")};function Rp(){Je("explode").setAttribute("aria-pressed",String(Fi)),Je("explode").textContent=Fi?"\uBD80\uD488 \uBAA8\uC73C\uAE30":"\uBD80\uD488 \uD3BC\uCE58\uAE30"}Je("explode").onclick=()=>{Fi=!Fi,Ae.contact.visible=!Fi,Rp()};Je("reset").onclick=Aa;var Tp=new ma,Ep=new Mt,ml=null;wa.addEventListener("pointerdown",i=>ml=[i.clientX,i.clientY]);wa.addEventListener("pointerup",i=>{if(!ml||Math.hypot(i.clientX-ml[0],i.clientY-ml[1])>5)return;let t=wa.getBoundingClientRect();Ep.set(2*(i.clientX-t.left)/t.width-1,1-2*(i.clientY-t.top)/t.height),Tp.setFromCamera(Ep,yi);let e=[];for(let a of Ae?[Ae]:ri)a.api.root.traverseVisible(o=>{o.isMesh&&e.push(o)});let n=Tp.intersectObjects(e,!1)[0];if(!n)return;let r=n.object;if(Ae){jh=r.parent.name,Je("label").textContent=Ae.name+" \xB7 "+jh;return}for(;r.parent&&r.parent!==ar;)r=r.parent;let s=ri.find(a=>a.api.root===r);s&&gl(s)});function Cp(){let{width:i,height:t}=wp.getBoundingClientRect();xi.setSize(i,t,!1),yi.aspect=i/t,yi.updateProjectionMatrix(),Aa()}Cp();gl(Sp?ri.find(i=>i.id===Sp.id):null);new ResizeObserver(Cp).observe(wp);var Vh=0;xi.setAnimationLoop(i=>{let t=Vh?Math.min((i-Vh)/1e3,.12):0;Vh=i;for(let e of Ae?[Ae]:ri)e.api.update(t);Ae&&Fi&&Qd(Ae.api.root,1.47,1.29),Pr.update(),xi.render(ar,yi)});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
