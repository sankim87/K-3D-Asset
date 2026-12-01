(()=>{var $i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Eu=0,hc=1,wu=2;var ma=1,zo=2,cs=3,hs=0,cn=1,se=2,li=0,fa=1,uc=2,dc=3,pc=4,Au=5;var us=100,Ru=101,Cu=102,Pu=103,Iu=104,Lu=200,Du=201,Nu=202,Uu=203,Fu=204,Ou=205,Bu=206,zu=207,Gu=208,ku=209,Vu=210,Hu=211,Wu=212,Xu=213,ju=214,mc=0,fc=1,gc=2,Go=3,_c=4,vc=5,yc=6,xc=7,qu=0,Yu=1,Zu=2,Jn=0,Mc=1,bc=2,Sc=3,ga=4,Tc=5,Ec=6,wc=7;var Ac=300,ds=301,vr=302,ko=303,Vo=304,_a=306,tn=1e3,ri=1001,eo=1002,on=1003,Ju=1004;var va=1005;var Ye=1006,Ho=1007;var yr=1008;var Pn=1009,Rc=1010,Cc=1011,ps=1012,Wo=1013,Pi=1014,Bn=1015,ci=1016,Xo=1017,jo=1018,ms=1020,Pc=35902,Ic=35899,Ku=1021,$u=1022,Kn=1023,tr=1026,xr=1027,qo=1028,Yo=1029,fs=1030,Lc=1031;var Dc=1033,Zo=33776,Jo=33777,Ko=33778,$o=33779,Nc=35840,Uc=35841,Fc=35842,Oc=35843,Bc=36196,zc=37492,Gc=37496,kc=37488,Vc=37489,Hc=37490,Wc=37491,Xc=37808,jc=37809,qc=37810,Yc=37811,Zc=37812,Jc=37813,Kc=37814,$c=37815,Qc=37816,th=37817,eh=37818,nh=37819,ih=37820,rh=37821,sh=36492,ah=36494,oh=36495,lh=36283,ch=36284,hh=36285,uh=36286;var Hs=2300,no=2301,to=2302,Kl=2303,$l=2400,Ql=2401,tc=2402;var Qu=0,td=1,Ii="",Ae="srgb",pr="srgb-linear",Ws="linear",ce="srgb";var dr=7680;var ed=512,nd=513,id=514,Qo=515,rd=516,sd=517,tl=518,ad=519,ec=35044;var dh="300 es",wi=2e3,Zr=2001;function xp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){let i=Xs("canvas");return i.style.display="block",i}var Zh={},Jr=null;function ph(...i){let t="THREE."+i.shift();Jr?Jr("log",t,...i):console.log(t,...i)}function ld(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){let t="THREE."+(i=ld(i)).shift();if(Jr)Jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){let t="THREE."+(i=ld(i)).shift();if(Jr)Jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function js(...i){let t=i.join(" ");t in Zh||(Zh[t]=!0,Ft(...i))}function cd(i,t,e){return new Promise(function(n,r){setTimeout(function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}},e)})}var hd={[mc]:1,[gc]:6,[_c]:7,[Go]:5,[fc]:0,[yc]:2,[xc]:4,[vc]:3},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n!==void 0&&n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,qr=Math.PI/180,Kr=180/Math.PI;function Mr(){let i=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(rn[255&i]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[255&t]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[63&e|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[255&n]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function nc(i,t){return(i%t+t)%t}function Gs(i,t,e){return(1-e)*i+e*t}function jr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var br={DEG2RAD:qr,RAD2DEG:Kr,generateUUID:Mr,clamp:Kt,euclideanModulo:nc,mapLinear:function(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)},inverseLerp:function(i,t,e){return i!==t?(e-i)/(t-i):0},lerp:Gs,damp:function(i,t,e,n){return Gs(i,t,1-Math.exp(-e*n))},pingpong:function(i,t=1){return t-Math.abs(nc(i,2*t)-t)},smoothstep:function(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*(3-2*i)},smootherstep:function(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t))*i*i*(i*(6*i-15)+10)},randInt:function(i,t){return i+Math.floor(Math.random()*(t-i+1))},randFloat:function(i,t){return i+Math.random()*(t-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(Jh=i);let t=Jh+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(i){return i*qr},radToDeg:function(i){return i*Kr},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),d=a((t-n)/2),m=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*h,o*c);break;default:Ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:dn,denormalize:jr},mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],m=s[a+1],g=s[a+2],p=s[a+3];if(u!==p||l!==d||c!==m||h!==g){let v=l*d+c*m+h*g+u*p;v<0&&(d=-d,m=-m,g=-g,p=-p,v=-v);let f=1-o;if(v<.9995){let _=Math.acos(v),x=Math.sin(_);f=Math.sin(f*_)/x,l=l*f+d*(o=Math.sin(o*_)/x),c=c*f+m*o,h=h*f+g*o,u=u*f+p*o}else{l=l*f+d*o,c=c*f+m*o,h=h*f+g*o,u=u*f+p*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],m=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*m-c*d,t[e+1]=l*g+h*d+c*u-o*m,t[e+2]=c*g+h*m+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new D,Kh=new Ze,$t=class i{constructor(t,e,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],p=r[0],v=r[3],f=r[6],_=r[1],x=r[4],b=r[7],y=r[2],E=r[5],N=r[8];return s[0]=a*p+o*_+l*y,s[3]=a*v+o*x+l*E,s[6]=a*f+o*b+l*N,s[1]=c*p+h*_+u*y,s[4]=c*v+h*x+u*E,s[7]=c*f+h*b+u*N,s[2]=d*p+m*_+g*y,s[5]=d*v+m*x+g*E,s[8]=d*f+m*b+g*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,m=c*s-a*l,g=e*u+n*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/g;return t[0]=u*p,t[1]=(r*c-h*n)*p,t[2]=(o*n-r*a)*p,t[3]=d*p,t[4]=(h*e-r*l)*p,t[5]=(r*s-o*e)*p,t[6]=m*p,t[7]=(n*l-c*e)*p,t[8]=(a*e-n*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(El.makeScale(t,e)),this}rotate(t){return this.premultiply(El.makeRotation(-t)),this}translate(t,e){return this.premultiply(El.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},El=new $t,$h=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){let i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===ce&&(r.r=Ei(r.r),r.g=Ei(r.g),r.b=Ei(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(r.r=Yr(r.r),r.g=Yr(r.g),r.b=Yr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Ws:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return js("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return js("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:t,whitePoint:n,transfer:Ws,toXYZ:$h,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:$h,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),i}var ae=Mp();function Ei(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Yr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Nr,io=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Nr===void 0&&(Nr=Xs("canvas")),Nr.width=t.width,Nr.height=t.height;let r=Nr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Ei(s[a]/255);return n.putImageData(r,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*Ei(e[n]/255)):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bp=0,$r=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(wl(r[a].image)):s.push(wl(r[a]))}else s=wl(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Sp=0,Al=new D,pn=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Mr(),this.name="",this.source=new $r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n:Ft(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tn:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case tn:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null,pn.DEFAULT_MAPPING=Ac,pn.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],p=l[2],v=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-p)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+p)<.1&&Math.abs(g+v)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,b=(m+1)/2,y=(f+1)/2,E=(h+d)/4,N=(u+p)/4,B=(g+v)/4;return x>b&&x>y?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=E/n,s=N/n):b>y?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=E/r,s=B/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=N/s,r=B/s),this.set(n,r,s,e),this}let _=Math.sqrt((v-g)*(v-g)+(u-p)*(u-p)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(v-g)/_,this.y=(u-p)/_,this.z=(d-h)/_,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:n.depth},s=new pn(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new $r(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends ro{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qs=class extends pn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var so=class extends pn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qt=class i{constructor(t,e,n,r,s,a,o,l,c,h,u,d,m,g,p,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,u,d,m,g,p,v)}set(t,e,n,r,s,a,o,l,c,h,u,d,m,g,p,v){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=p,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Ur.setFromMatrixColumn(t,0).length(),s=1/Ur.setFromMatrixColumn(t,1).length(),a=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*h,m=a*u,g=o*h,p=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=d-p*c,e[9]=-o*l,e[2]=p-d*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*u,g=c*h,p=c*u;e[0]=d+p*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=p+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*u,g=c*h,p=c*u;e[0]=d-p*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=p-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*u,g=o*h,p=o*u;e[0]=l*h,e[4]=g*c-m,e[8]=d*c+p,e[1]=l*u,e[5]=p*c+d,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,g=o*l,p=o*c;e[0]=l*h,e[4]=p-d*u,e[8]=g*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+g,e[10]=d-p*u}else if(t.order==="XZY"){let d=a*l,m=a*c,g=o*l,p=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+p,e[5]=a*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*h,e[10]=p*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tp,t,Ep)}lookAt(t,e,n){let r=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Fi.crossVectors(n,bn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Fi.crossVectors(n,bn)),Fi.normalize(),Aa.crossVectors(bn,Fi),r[0]=Fi.x,r[4]=Aa.x,r[8]=bn.x,r[1]=Fi.y,r[5]=Aa.y,r[9]=bn.y,r[2]=Fi.z,r[6]=Aa.z,r[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],p=n[6],v=n[10],f=n[14],_=n[3],x=n[7],b=n[11],y=n[15],E=r[0],N=r[4],B=r[8],A=r[12],G=r[1],P=r[5],R=r[9],F=r[13],k=r[2],J=r[6],V=r[10],S=r[14],U=r[3],K=r[7],$=r[11],W=r[15];return s[0]=a*E+o*G+l*k+c*U,s[4]=a*N+o*P+l*J+c*K,s[8]=a*B+o*R+l*V+c*$,s[12]=a*A+o*F+l*S+c*W,s[1]=h*E+u*G+d*k+m*U,s[5]=h*N+u*P+d*J+m*K,s[9]=h*B+u*R+d*V+m*$,s[13]=h*A+u*F+d*S+m*W,s[2]=g*E+p*G+v*k+f*U,s[6]=g*N+p*P+v*J+f*K,s[10]=g*B+p*R+v*V+f*$,s[14]=g*A+p*F+v*S+f*W,s[3]=_*E+x*G+b*k+y*U,s[7]=_*N+x*P+b*J+y*K,s[11]=_*B+x*R+b*V+y*$,s[15]=_*A+x*F+b*S+y*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],p=t[7],v=t[11],f=t[15],_=l*m-c*d,x=o*m-c*u,b=o*d-l*u,y=a*m-c*h,E=a*d-l*h,N=a*u-o*h;return e*(p*_-v*x+f*b)-n*(g*_-v*y+f*E)+r*(g*x-p*y+f*N)-s*(g*b-p*E+v*N)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],p=t[13],v=t[14],f=t[15],_=e*o-n*a,x=e*l-r*a,b=e*c-s*a,y=n*l-r*o,E=n*c-s*o,N=r*c-s*l,B=h*p-u*g,A=h*v-d*g,G=h*f-m*g,P=u*v-d*p,R=u*f-m*p,F=d*f-m*v,k=_*F-x*R+b*P+y*G-E*A+N*B;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/k;return t[0]=(o*F-l*R+c*P)*J,t[1]=(r*R-n*F-s*P)*J,t[2]=(p*N-v*E+f*y)*J,t[3]=(d*E-u*N-m*y)*J,t[4]=(l*G-a*F-c*A)*J,t[5]=(e*F-r*G+s*A)*J,t[6]=(v*b-g*N-f*x)*J,t[7]=(h*N-d*b+m*x)*J,t[8]=(a*R-o*G+c*B)*J,t[9]=(n*G-e*R-s*B)*J,t[10]=(g*E-p*b+f*_)*J,t[11]=(u*b-h*E-m*_)*J,t[12]=(o*A-a*P-l*B)*J,t[13]=(e*P-n*A+r*B)*J,t[14]=(p*x-g*y-v*_)*J,t[15]=(h*y-u*x+d*_)*J,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,m=s*h,g=s*u,p=a*h,v=a*u,f=o*u,_=l*c,x=l*h,b=l*u,y=n.x,E=n.y,N=n.z;return r[0]=(1-(p+f))*y,r[1]=(m+b)*y,r[2]=(g-x)*y,r[3]=0,r[4]=(m-b)*E,r[5]=(1-(d+f))*E,r[6]=(v+_)*E,r[7]=0,r[8]=(g+x)*N,r[9]=(v-_)*N,r[10]=(1-(d+p))*N,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Ur.set(r[0],r[1],r[2]).length(),o=Ur.set(r[4],r[5],r[6]).length(),l=Ur.set(r[8],r[9],r[10]).length();s<0&&(a=-a),jn.copy(this);let c=1/a,h=1/o,u=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-r),d=(e+t)/(e-t),m=(n+r)/(n-r),g,p;if(l)g=s/(a-s),p=a*s/(a-s);else if(o===wi)g=-(a+s)/(a-s),p=-2*a*s/(a-s);else{if(o!==Zr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);g=-a/(a-s),p=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-r),d=-(e+t)/(e-t),m=-(n+r)/(n-r),g,p;if(l)g=1/(a-s),p=a/(a-s);else if(o===wi)g=-2/(a-s),p=-(a+s)/(a-s);else{if(o!==Zr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=-1/(a-s),p=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ur=new D,jn=new Qt,Tp=new D(0,0,0),Ep=new D(1,1,1),Fi=new D,Aa=new D,bn=new D,tu=new Qt,eu=new Ze,_n=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},wp=0,nu=new D,Fr=new Ze,yi=new Qt,Ra=new D,Ds=new D,Ap=new D,Rp=new Ze,iu=new D(1,0,0),ru=new D(0,1,0),su=new D(0,0,1),au={type:"added"},Cp={type:"removed"},Or={type:"childadded",child:null},Rl={type:"childremoved",child:null},Oe=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new _n,n=new Ze,r=new D(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Qt},normalMatrix:{value:new $t}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(ru,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(ru,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ra.copy(t):Ra.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Ds,Ra,this.up):yi.lookAt(Ra,Ds,this.up),this.quaternion.setFromRotationMatrix(yi),r&&(yi.extractRotation(r.matrixWorld),Fr.setFromRotationMatrix(yi),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),Or.child=t,this.dispatchEvent(Or),Or.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),Rl.child=t,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),Or.child=t,this.dispatchEvent(Or),Or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,Ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Oe.DEFAULT_UP=new D(0,1,0),Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0,Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ce=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pp={type:"move"},ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let p of t.hand.values()){let v=e.getJointPose(p,n),f=this._getHandJoint(c,p);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function Cl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+6*(t-i)*e:e<.5?t:e<2/3?i+6*(t-i)*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ae.workingColorSpace){if(t=nc(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Cl(a,s,t+1/3),this.g=Cl(a,s,t),this.b=Cl(a,s,t-1/3)}return ae.colorSpaceToWorking(this,r),this}setStyle(t,e=Ae){function n(s){s!==void 0&&parseFloat(s)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return ae.workingToColorSpace(sn.copy(this),t),65536*Math.round(Kt(255*sn.r,0,255))+256*Math.round(Kt(255*sn.g,0,255))+Math.round(Kt(255*sn.b,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(sn.copy(this),e);let n=sn.r,r=sn.g,s=sn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Ae){ae.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,r=sn.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(Ca);let n=Gs(Oi.h,Ca.h,e),r=Gs(Oi.s,Ca.s,e),s=Gs(Oi.l,Ca.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Vt;Vt.NAMES=ud;var mr=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new D,xi=new D,Pl=new D,Mi=new D,Br=new D,zr=new D,ou=new D,Il=new D,Ll=new D,Dl=new D,Nl=new Me,Ul=new Me,Fl=new Me,Ti=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),qn.subVectors(t,e),r.cross(qn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){qn.subVectors(r,e),xi.subVectors(n,e),Pl.subVectors(t,e);let a=qn.dot(qn),o=qn.dot(xi),l=qn.dot(Pl),c=xi.dot(xi),h=xi.dot(Pl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Mi)!==null&&Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Nl.setScalar(0),Ul.setScalar(0),Fl.setScalar(0),Nl.fromBufferAttribute(t,e),Ul.fromBufferAttribute(t,n),Fl.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Nl,s.x),a.addScaledVector(Ul,s.y),a.addScaledVector(Fl,s.z),a}static isFrontFacing(t,e,n,r){return qn.subVectors(n,e),xi.subVectors(t,e),qn.cross(xi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),.5*qn.cross(xi).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Br.subVectors(r,n),zr.subVectors(s,n),Il.subVectors(t,n);let l=Br.dot(Il),c=zr.dot(Il);if(l<=0&&c<=0)return e.copy(n);Ll.subVectors(t,r);let h=Br.dot(Ll),u=zr.dot(Ll);if(h>=0&&u<=h)return e.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Br,a);Dl.subVectors(t,s);let m=Br.dot(Dl),g=zr.dot(Dl);if(g>=0&&m<=g)return e.copy(s);let p=m*c-l*g;if(p<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(zr,o);let v=h*g-m*u;if(v<=0&&u-h>=0&&m-g>=0)return ou.subVectors(s,r),o=(u-h)/(u-h+(m-g)),e.copy(r).addScaledVector(ou,o);let f=1/(v+p+d);return a=p*f,o=d*f,e.copy(n).addScaledVector(Br,a).addScaledVector(zr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Be=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yn):Yn.fromBufferAttribute(s,a),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),Ia.subVectors(this.max,Ns),Gr.subVectors(t.a,Ns),kr.subVectors(t.b,Ns),Vr.subVectors(t.c,Ns),Bi.subVectors(kr,Gr),zi.subVectors(Vr,kr),lr.subVectors(Gr,Vr);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-lr.z,lr.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,lr.z,0,-lr.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-lr.y,lr.x,0];return!!Ol(e,Gr,kr,Vr,Ia)&&(e=[1,0,0,0,1,0,0,0,1],!!Ol(e,Gr,kr,Vr,Ia)&&(La.crossVectors(Bi,zi),e=[La.x,La.y,La.z],Ol(e,Gr,kr,Vr,Ia)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Yn).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bi=[new D,new D,new D,new D,new D,new D,new D,new D],Yn=new D,Pa=new Be,Gr=new D,kr=new D,Vr=new D,Bi=new D,zi=new D,lr=new D,Ns=new D,Ia=new D,La=new D,cr=new D;function Ol(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){cr.fromArray(i,s);let o=r.x*Math.abs(cr.x)+r.y*Math.abs(cr.y)+r.z*Math.abs(cr.z),l=t.dot(cr),c=e.dot(cr),h=n.dot(cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var h0=Ip();function Ip(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var Fe=new D,Da=new mt,Lp=0,an=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ec,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Da.fromBufferAttribute(this,e),Da.applyMatrix3(t),this.setXY(e,Da.x,Da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=jr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jr(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jr(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jr(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),r=dn(r,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ec&&(t.usage=this.usage),t}};var Ys=class extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zs=class extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Tt=class extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dp=new Be,Us=new D,Bl=new D,Fn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dp.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);let e=Us.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=.5*(n-this.radius);this.center.addScaledVector(Us,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(Bl)),this.expandByPoint(Us.copy(t.center).sub(Bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Np=0,Nn=new Qt,zl=new Oe,Hr=new D,Sn=new Be,Fs=new Be,qe=new D,ie=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new((function(e){for(let n=e.length-1;n>=0;--n)if(e[n]>=65535)return!0;return!1})(t)?Zs:Ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $t().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return zl.lookAt(t),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Be);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new D,1/0);if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(Sn.min,Fs.min),Sn.expandByPoint(qe),qe.addVectors(Sn.max,Fs.max),Sn.expandByPoint(qe)):(Sn.expandByPoint(Fs.min),Sn.expandByPoint(Fs.max))}Sn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)qe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(qe));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qe.fromBufferAttribute(o,c),l&&(Hr.fromBufferAttribute(t,c),qe.add(Hr)),r=Math.max(r,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let B=0;B<n.count;B++)o[B]=new D,l[B]=new D;let c=new D,h=new D,u=new D,d=new mt,m=new mt,g=new mt,p=new D,v=new D;function f(B,A,G){c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,G),d.fromBufferAttribute(s,B),m.fromBufferAttribute(s,A),g.fromBufferAttribute(s,G),h.sub(c),u.sub(c),m.sub(d),g.sub(d);let P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(p.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(P),v.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(P),o[B].add(p),o[A].add(p),o[G].add(p),l[B].add(v),l[A].add(v),l[G].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let B=0,A=_.length;B<A;++B){let G=_[B],P=G.start;for(let R=P,F=P+G.count;R<F;R+=3)f(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let x=new D,b=new D,y=new D,E=new D;function N(B){y.fromBufferAttribute(r,B),E.copy(y);let A=o[B];x.copy(A),x.sub(y.multiplyScalar(y.dot(A))).normalize(),b.crossVectors(E,A);let G=b.dot(l[B])<0?-1:1;a.setXYZW(B,x.x,x.y,x.z,G)}for(let B=0,A=_.length;B<A;++B){let G=_[B],P=G.start;for(let R=P,F=P+G.count;R<F;R+=3)N(t.getX(R+0)),N(t.getX(R+1)),N(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let r=new D,s=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),p=t.getX(d+1),v=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let p=0,v=l.length;p<v;p++){m=o.isInterleavedBufferAttribute?l[p]*o.data.stride+o.offset:l[p]*h;for(let f=0;f<h;f++)d[g++]=c[m++]}return new an(d,h,u)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=t(r[o],n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=t(c[h],n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var u0=new D;var Up=0,Ai=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n:Ft(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var d0=new D,p0=new D,m0=new D,f0=new mt,g0=new mt,_0=new Qt,v0=new D,y0=new D,x0=new D,M0=new mt,b0=new mt,S0=new mt;var T0=new D,E0=new D;var Si=new D,Gl=new D,Na=new D,Gi=new D,kl=new D,Ua=new D,Vl=new D,ai=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Gl.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(Gl);let s=.5*t.distanceTo(e),a=-this.direction.dot(Na),o=Gi.dot(this.direction),l=-Gi.dot(Na),c=Gi.lengthSq(),h=Math.abs(1-a*a),u,d,m,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let p=1/h;u*=p,d*=p,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Gl).addScaledVector(Na,d),m}intersectSphere(t,e){Si.subVectors(t.center,this.origin);let n=Si.dot(this.direction),r=Si.dot(Si)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,e)))}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,r,s){kl.subVectors(e,t),Ua.subVectors(n,t),Vl.crossVectors(kl,Ua);let a,o=this.direction.dot(Vl);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Gi.subVectors(this.origin,t);let l=a*this.direction.dot(Ua.crossVectors(Gi,Ua));if(l<0)return null;let c=a*this.direction.dot(kl.cross(Gi));if(c<0||l+c>o)return null;let h=-a*Gi.dot(Vl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ri=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lu=new Qt,hr=new ai,Fa=new Fn,cu=new D,Oa=new D,Ba=new D,za=new D,Hl=new D,Ga=new D,hu=new D,ka=new D,Gt=class extends Oe{constructor(t=new ie,e=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Ga.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Hl.fromBufferAttribute(u,t),a?Ga.addScaledVector(Hl,h):Ga.addScaledVector(Hl.sub(e),h))}e.add(Ga)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),hr.copy(t.ray).recast(t.near),Fa.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Fa,cu)===null||hr.origin.distanceToSquared(cu)>(t.far-t.near)**2))return;lu.copy(s).invert(),hr.copy(t.ray).applyMatrix4(lu),n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,hr)}}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,p=d.length;g<p;g++){let v=d[g],f=a[v.materialIndex];for(let _=Math.max(v.start,m.start),x=Math.min(o.count,Math.min(v.start+v.count,m.start+m.count));_<x;_+=3)r=Va(this,f,t,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let g=Math.max(0,m.start),p=Math.min(o.count,m.start+m.count);g<p;g+=3)r=Va(this,a,t,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),e.push(r));else if(l!==void 0)if(Array.isArray(a))for(let g=0,p=d.length;g<p;g++){let v=d[g],f=a[v.materialIndex];for(let _=Math.max(v.start,m.start),x=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));_<x;_+=3)r=Va(this,f,t,n,c,h,u,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,e.push(r))}else for(let g=Math.max(0,m.start),p=Math.min(l.count,m.start+m.count);g<p;g+=3)r=Va(this,a,t,n,c,h,u,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}};function Va(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Oa),i.getVertexPosition(l,Ba),i.getVertexPosition(c,za);let h=(function(u,d,m,g,p,v,f,_){let x;if(x=d.side===1?g.intersectTriangle(f,v,p,!0,_):g.intersectTriangle(p,v,f,d.side===0,_),x===null)return null;ka.copy(_),ka.applyMatrix4(u.matrixWorld);let b=m.ray.origin.distanceTo(ka);return b<m.near||b>m.far?null:{distance:b,point:ka.clone(),object:u}})(i,t,e,n,Oa,Ba,za,hu);if(h){let u=new D;Ti.getBarycoord(hu,Oa,Ba,za,u),r&&(h.uv=Ti.getInterpolatedAttribute(r,o,l,c,u,new mt)),s&&(h.uv1=Ti.getInterpolatedAttribute(s,o,l,c,u,new mt)),a&&(h.normal=Ti.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Ti.getNormal(Oa,Ba,za,d.normal),h.face=d,h.barycoord=u}return h}var w0=new D,A0=new Me,R0=new Me,C0=new D,P0=new Qt,I0=new D,L0=new Fn,D0=new Qt,N0=new ai;var Js=class extends pn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},U0=new Qt,F0=new Qt;var Ks=class extends an{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wr=new Qt,uu=new Qt,Ha=[],du=new Be,Fp=new Qt,Os=new Gt,Bs=new Fn,Wi=class extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(16*n),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Fp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Be),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),du.copy(t.boundingBox).applyMatrix4(Wr),this.boundingBox.union(du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),Bs.copy(t.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=t*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),t.ray.intersectsSphere(Bs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Wr),uu.multiplyMatrices(n,Wr),Os.matrixWorld=uu,Os.raycast(t,Ha);for(let a=0,o=Ha.length;a<o;a++){let l=Ha[a];l.instanceId=s,l.object=this,e.push(l)}Ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(r*this.count),r,this.count,qo,Bn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wl=new D,Op=new D,Bp=new $t,Un=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Wl.subVectors(n,e).cross(Op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Wl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bp.getNormalMatrix(t),r=this.coplanarPoint(Wl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new Fn,zp=new mt(.5,.5),Wa=new D,Xi=class{constructor(t=new Un,e=new Un,n=new Un,r=new Un,s=new Un,a=new Un){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],m=s[7],g=s[8],p=s[9],v=s[10],f=s[11],_=s[12],x=s[13],b=s[14],y=s[15];if(r[0].setComponents(c-a,m-h,f-g,y-_).normalize(),r[1].setComponents(c+a,m+h,f+g,y+_).normalize(),r[2].setComponents(c+o,m+u,f+p,y+x).normalize(),r[3].setComponents(c-o,m-u,f-p,y-x).normalize(),n)r[4].setComponents(l,d,v,b).normalize(),r[5].setComponents(c-l,m-d,f-v,y-b).normalize();else if(r[4].setComponents(c-l,m-d,f-v,y-b).normalize(),e===wi)r[5].setComponents(c+l,m+d,f+v,y+b).normalize();else{if(e!==Zr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);r[5].setComponents(l,d,v,b).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(t){ur.center.set(0,0,0);let e=zp.distanceTo(t.center);return ur.radius=.7071067811865476+e,ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Wa.x=r.normal.x>0?t.max.x:t.min.x,Wa.y=r.normal.y>0?t.max.y:t.min.y,Wa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ti=new Qt,ei=new Xi,ao=class i{constructor(){this.coordinateSystem=wi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(ti.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ei.setFromProjectionMatrix(ti,r.coordinateSystem,r.reversedDepth),ei.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(ti.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ei.setFromProjectionMatrix(ti,r.coordinateSystem,r.reversedDepth),ei.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(ti.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ei.setFromProjectionMatrix(ti,r.coordinateSystem,r.reversedDepth),ei.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(ti.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ei.setFromProjectionMatrix(ti,r.coordinateSystem,r.reversedDepth),ei.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let r=e.cameras[n];if(ti.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ei.setFromProjectionMatrix(ti,r.coordinateSystem,r.reversedDepth),ei.containsPoint(t))return!0}return!1}clone(){return new i}};var ic=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},O0=new Qt,B0=new Vt(1,1,1),z0=new Xi,G0=new ao,k0=new Be,V0=new Fn,H0=new D,W0=new D,X0=new D,j0=new ic,q0=new Gt;var Y0=new D,Z0=new D,J0=new Qt,K0=new ai,$0=new Fn,Q0=new D,tg=new D;var eg=new D,ng=new D;var ig=new Qt,rg=new ai,sg=new Fn,ag=new D;var $s=class extends pn{constructor(t=[],e=301,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wn=class extends pn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ji=class extends pn{constructor(t,e,n=1014,r,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==tr&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},oo=class extends ji{constructor(t,e=1014,n=301,r,s,a=1003,o=1003,l,c=1026){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qs=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},An=class i extends ie{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;function g(p,v,f,_,x,b,y,E,N,B,A){let G=b/N,P=y/B,R=b/2,F=y/2,k=E/2,J=N+1,V=B+1,S=0,U=0,K=new D;for(let $=0;$<V;$++){let W=$*P-F;for(let j=0;j<J;j++){let q=j*G-R;K[p]=q*_,K[v]=W*x,K[f]=k,c.push(K.x,K.y,K.z),K[p]=0,K[v]=0,K[f]=E>0?1:-1,h.push(K.x,K.y,K.z),u.push(j/N),u.push(1-$/B),S+=1}}for(let $=0;$<B;$++)for(let W=0;W<N;W++){let j=d+W+J*$,q=d+W+J*($+1),X=d+(W+1)+J*($+1),C=d+(W+1)+J*$;l.push(j,q,C),l.push(q,X,C),U+=6}o.addGroup(m,U,A),m+=U,d+=S}g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},lo=class i extends ie{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,m=2*u+d,g=2*n+s,p=r+1,v=new D,f=new D;for(let _=0;_<=g;_++){let x=0,b=0,y=0,E=0;if(_<=n){let A=_/n,G=A*Math.PI/2;b=-h-t*Math.cos(G),y=t*Math.sin(G),E=-t*Math.cos(G),x=A*u}else if(_<=n+s){let A=(_-n)/s;b=A*e-h,y=t,E=0,x=u+A*d}else{let A=(_-n-s)/n,G=A*Math.PI/2;b=h+t*Math.sin(G),y=t*Math.cos(G),E=t*Math.sin(G),x=u+d+A*u}let N=Math.max(0,Math.min(1,x/m)),B=0;_===0?B=.5/r:_===g&&(B=-.5/r);for(let A=0;A<=r;A++){let G=A/r,P=G*Math.PI*2,R=Math.sin(P),F=Math.cos(P);f.x=-y*F,f.y=b,f.z=y*R,o.push(f.x,f.y,f.z),v.set(-y*F,E,y*R),v.normalize(),l.push(v.x,v.y,v.z),c.push(G+B,N)}if(_>0){let A=(_-1)*p;for(let G=0;G<r;G++){let P=A+G,R=A+G+1,F=_*p+G,k=_*p+G+1;a.push(P,R,F),a.push(R,k,F)}}}this.setIndex(a),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},qi=class i extends ie{constructor(t=1,e=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new D,h=new mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let m=n+u/e*r;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(o,3)),this.setAttribute("uv",new Tt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zn=class i extends ie{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],m=[],g=0,p=[],v=n/2,f=0;function _(x){let b=g,y=new mt,E=new D,N=0,B=x===!0?t:e,A=x===!0?1:-1;for(let P=1;P<=r;P++)u.push(0,v*A,0),d.push(0,A,0),m.push(.5,.5),g++;let G=g;for(let P=0;P<=r;P++){let R=P/r*l+o,F=Math.cos(R),k=Math.sin(R);E.x=B*k,E.y=v*A,E.z=B*F,u.push(E.x,E.y,E.z),d.push(0,A,0),y.x=.5*F+.5,y.y=.5*k*A+.5,m.push(y.x,y.y),g++}for(let P=0;P<r;P++){let R=b+P,F=G+P;x===!0?h.push(F,F+1,R):h.push(F+1,F,R),N+=3}c.addGroup(f,N,x===!0?1:2),f+=N}(function(){let x=new D,b=new D,y=0,E=(e-t)/n;for(let N=0;N<=s;N++){let B=[],A=N/s,G=A*(e-t)+t;for(let P=0;P<=r;P++){let R=P/r,F=R*l+o,k=Math.sin(F),J=Math.cos(F);b.x=G*k,b.y=-A*n+v,b.z=G*J,u.push(b.x,b.y,b.z),x.set(k,E,J).normalize(),d.push(x.x,x.y,x.z),m.push(R,1-A),B.push(g++)}p.push(B)}for(let N=0;N<r;N++)for(let B=0;B<s;B++){let A=p[B][N],G=p[B+1][N],P=p[B+1][N+1],R=p[B][N+1];(t>0||B!==0)&&(h.push(A,G,R),y+=3),(e>0||B!==s-1)&&(h.push(G,P,R),y+=3)}c.addGroup(f,y,0),f+=y})(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},co=class i extends Zn{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yi=class i extends ie{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];function o(m,g,p,v){let f=v+1,_=[];for(let x=0;x<=f;x++){_[x]=[];let b=m.clone().lerp(p,x/f),y=g.clone().lerp(p,x/f),E=f-x;for(let N=0;N<=E;N++)_[x][N]=N===0&&x===f?b:b.clone().lerp(y,N/E)}for(let x=0;x<f;x++)for(let b=0;b<2*(f-x)-1;b++){let y=Math.floor(b/2);b%2==0?(l(_[x][y+1]),l(_[x+1][y]),l(_[x][y])):(l(_[x][y+1]),l(_[x+1][y+1]),l(_[x+1][y]))}}function l(m){s.push(m.x,m.y,m.z)}function c(m,g){let p=3*m;g.x=t[p+0],g.y=t[p+1],g.z=t[p+2]}function h(m,g,p,v){v<0&&m.x===1&&(a[g]=m.x-1),p.x===0&&p.z===0&&(a[g]=v/2/Math.PI+.5)}function u(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}(function(m){let g=new D,p=new D,v=new D;for(let f=0;f<e.length;f+=3)c(e[f+0],g),c(e[f+1],p),c(e[f+2],v),o(g,p,v,m)})(r),(function(m){let g=new D;for(let p=0;p<s.length;p+=3)g.x=s[p+0],g.y=s[p+1],g.z=s[p+2],g.normalize().multiplyScalar(m),s[p+0]=g.x,s[p+1]=g.y,s[p+2]=g.z})(n),(function(){let m=new D;for(let g=0;g<s.length;g+=3){m.x=s[g+0],m.y=s[g+1],m.z=s[g+2];let p=u(m)/2/Math.PI+.5,v=d(m)/Math.PI+.5;a.push(p,1-v)}(function(){let g=new D,p=new D,v=new D,f=new D,_=new mt,x=new mt,b=new mt;for(let y=0,E=0;y<s.length;y+=9,E+=6){g.set(s[y+0],s[y+1],s[y+2]),p.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),_.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),f.copy(g).add(p).add(v).divideScalar(3);let N=u(f);h(_,E+0,g,N),h(x,E+2,p,N),h(b,E+4,v,N)}})(),(function(){for(let g=0;g<a.length;g+=6){let p=a[g+0],v=a[g+2],f=a[g+4],_=Math.max(p,v,f),x=Math.min(p,v,f);_>.9&&x<.1&&(p<.2&&(a[g+0]+=1),v<.2&&(a[g+2]+=1),f<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new Tt(s,3)),this.setAttribute("normal",new Tt(s.slice(),3)),this.setAttribute("uv",new Tt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},ho=class i extends Yi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Xa=new D,ja=new D,Xl=new D,qa=new Ti,uo=class extends ie{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(qr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},m=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:p,b:v,c:f}=qa;if(p.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),qa.getNormal(Xl),u[0]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,u[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let x=(_+1)%3,b=u[_],y=u[x],E=qa[h[_]],N=qa[h[x]],B=`${b}_${y}`,A=`${y}_${b}`;A in d&&d[A]?(Xl.dot(d[A].normal)<=s&&(m.push(E.x,E.y,E.z),m.push(N.x,N.y,N.z)),d[A]=null):B in d||(d[B]={index0:c[_],index1:c[x],normal:Xl.clone()})}}for(let g in d)if(d[g]){let{index0:p,index1:v}=d[g];Xa.fromBufferAttribute(o,p),ja.fromBufferAttribute(o,v),m.push(Xa.x,Xa.y,Xa.z),m.push(ja.x,ja.y,ja.z)}this.setAttribute("position",new Tt(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ft("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;a=e||t*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new mt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,r=[],s=[],a=[],o=new D,l=new Qt;for(let m=0;m<=t;m++){let g=m/t;r[m]=this.getTangentAt(g,new D)}s[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Kt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(r[m],s[m])}if(e===!0){let m=Math.acos(Kt(s[0].dot(s[t]),-1,1));m/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(m=-m);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],m*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},es=class extends Rn{constructor(t=0,e=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let n=e,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},po=class extends es{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,m*=h,r(a,o,d,m)},calc:function(s){let a=s*s;return i+t*s+e*a+n*(a*s)}}}var Ya=new D,jl=new mh,ql=new mh,Yl=new mh,Zi=class extends Rn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new D){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Ya.subVectors(r[0],r[1]).add(r[0]),o=Ya);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Ya.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ya),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(l),m);p<1e-4&&(p=1),g<1e-4&&(g=p),v<1e-4&&(v=p),jl.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,g,p,v),ql.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,g,p,v),Yl.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,g,p,v)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),ql.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Yl.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(jl.calc(h),ql.calc(h),Yl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new D().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pu(i,t,e,n,r){let s=.5*(n-t),a=.5*(r-e),o=i*i;return(2*e-2*n+s+a)*(i*o)+(-3*e+3*n-2*s-a)*o+s*i+e}function ks(i,t,e,n){return(function(r,s){let a=1-r;return a*a*s})(i,t)+(function(r,s){return 2*(1-r)*r*s})(i,e)+(function(r,s){return r*r*s})(i,n)}function Vs(i,t,e,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,t)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,e)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var ta=class extends Rn{constructor(t=new mt,e=new mt,n=new mt,r=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new mt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Vs(t,r.x,s.x,a.x,o.x),Vs(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends Rn{constructor(t=new D,e=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new D){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Vs(t,r.x,s.x,a.x,o.x),Vs(t,r.y,s.y,a.y,o.y),Vs(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ea=class extends Rn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ci=class extends Rn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Rn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(ks(t,r.x,s.x,a.x),ks(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fr=class extends Rn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(ks(t,r.x,s.x,a.x),ks(t,r.y,s.y,a.y),ks(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(pu(o,l.x,c.x,h.x,u.x),pu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new mt().fromArray(r))}return this}},fo=Object.freeze({__proto__:null,ArcCurve:po,CatmullRomCurve3:Zi,CubicBezierCurve:ta,CubicBezierCurve3:mo,EllipseCurve:es,LineCurve:ea,LineCurve3:Ci,QuadraticBezierCurve:na,QuadraticBezierCurve3:fr,SplineCurve:ia}),Ji=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new fo[r.type]().fromJSON(r))}return this}},ra=class extends Ji{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ea(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new na(this.currentPoint.clone(),new mt(t,e),new mt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new ta(this.currentPoint.clone(),new mt(t,e),new mt(n,r),new mt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new es(t,e,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ln=class extends ra{constructor(t){super(t),this.uuid=Mr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new ra().fromJSON(r))}return this}};function Gp(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=mu(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,u,d,m){let g=[];for(let p=0,v=u.length;p<v;p++){let f=mu(h,u[p]*m,p<v-1?u[p+1]*m:h.length,m,!1);f===f.next&&(f.steiner=!0),g.push(Yp(f))}g.sort(Xp);for(let p=0;p<g.length;p++)d=jp(g[p],d);return d})(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<r;d+=e){let m=i[d],g=i[d+1];m<o&&(o=m),g<l&&(l=g),m>h&&(h=m),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return sa(s,a,e,o,l,c,0),a}function mu(i,t,e,n,r){let s;if(r===(function(a,o,l,c){let h=0;for(let u=o,d=l-c;u<l;u+=c)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=fu(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=fu(a/n|0,i[a],i[a+1],s);return s&&ns(s,s.next)&&(oa(s),s=s.next),s}function gr(i,t){if(!i)return i;t||(t=i);let e,n=i;do if(e=!1,n.steiner||!ns(n,n.next)&&Re(n.prev,n,n.next)!==0)n=n.next;else{if(oa(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function sa(i,t,e,n,r,s,a){if(!i)return;!a&&s&&(function(l,c,h,u){let d=l;do d.z===0&&(d.z=rc(d.x,d.y,c,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(m){let g,p=1;do{let v,f=m;m=null;let _=null;for(g=0;f;){g++;let x=f,b=0;for(let E=0;E<p&&(b++,x=x.nextZ,x);E++);let y=p;for(;b>0||y>0&&x;)b!==0&&(y===0||!x||f.z<=x.z)?(v=f,f=f.nextZ,b--):(v=x,x=x.nextZ,y--),_?_.nextZ=v:m=v,v.prevZ=_,_=v;f=x}_.nextZ=null,p*=2}while(g>1)})(d)})(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Vp(i,n,r,s):kp(i))t.push(l.i,i.i,c.i),oa(i),i=c.next,o=c.next;else if((i=c)===o){a?a===1?sa(i=Hp(gr(i),t),t,e,n,r,s,2):a===2&&Wp(i,t,e,n,r,s):sa(gr(i),t,e,n,r,s,1);break}}}function kp(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),u=Math.min(o,l,c),d=Math.max(r,s,a),m=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&zs(r,o,s,l,a,c,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vp(i,t,e,n){let r=i.prev,s=i,a=i.next;if(Re(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,m=Math.min(o,l,c),g=Math.min(h,u,d),p=Math.max(o,l,c),v=Math.max(h,u,d),f=rc(m,g,t,e,n),_=rc(p,v,t,e,n),x=i.prevZ,b=i.nextZ;for(;x&&x.z>=f&&b&&b.z<=_;){if(x.x>=m&&x.x<=p&&x.y>=g&&x.y<=v&&x!==r&&x!==a&&zs(o,h,l,u,c,d,x.x,x.y)&&Re(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=m&&b.x<=p&&b.y>=g&&b.y<=v&&b!==r&&b!==a&&zs(o,h,l,u,c,d,b.x,b.y)&&Re(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=f;){if(x.x>=m&&x.x<=p&&x.y>=g&&x.y<=v&&x!==r&&x!==a&&zs(o,h,l,u,c,d,x.x,x.y)&&Re(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=_;){if(b.x>=m&&b.x<=p&&b.y>=g&&b.y<=v&&b!==r&&b!==a&&zs(o,h,l,u,c,d,b.x,b.y)&&Re(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Hp(i,t){let e=i;do{let n=e.prev,r=e.next.next;!ns(n,r)&&pd(n,e,e.next,r)&&aa(n,r)&&aa(r,n)&&(t.push(n.i,e.i,r.i),oa(e),oa(e.next),e=i=r),e=e.next}while(e!==i);return gr(e)}function Wp(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zp(a,o)){let l=md(a,o);return a=gr(a,a.next),l=gr(l,l.next),sa(a,t,e,n,r,s,0),void sa(l,t,e,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function Xp(i,t){let e=i.x-t.x;return e===0&&(e=i.y-t.y,e===0)&&(e=(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function jp(i,t){let e=(function(r,s){let a=s,o=r.x,l=r.y,c,h=-1/0;if(ns(r,a))return a;do{if(ns(r,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let p=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(p<=o&&p>h&&(h=p,c=a.x<a.next.x?a:a.next,p===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,d=c.x,m=c.y,g=1/0;a=c;do{if(o>=a.x&&a.x>=d&&o!==a.x&&dd(l<m?o:h,l,d,m,l<m?h:o,l,a.x,a.y)){let p=Math.abs(l-a.y)/(o-a.x);aa(a,r)&&(p<g||p===g&&(a.x>c.x||a.x===c.x&&qp(c,a)))&&(c=a,g=p)}a=a.next}while(a!==u);return c})(i,t);if(!e)return t;let n=md(e,i);return gr(n,n.next),gr(e,e.next)}function qp(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function rc(i,t,e,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-e)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function Yp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function dd(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function zs(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&dd(i,t,e,n,r,s,a,o)}function Zp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!(function(e,n){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==n.i&&r.next.i!==n.i&&pd(r,r.next,e,n))return!0;r=r.next}while(r!==e);return!1})(i,t)&&(aa(i,t)&&aa(t,i)&&(function(e,n){let r=e,s=!1,a=(e.x+n.x)/2,o=(e.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==e);return s})(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||ns(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ns(i,t){return i.x===t.x&&i.y===t.y}function pd(i,t,e,n){let r=Ja(Re(i,t,e)),s=Ja(Re(i,t,n)),a=Ja(Re(e,n,i)),o=Ja(Re(e,n,t));return r!==s&&a!==o||!(r!==0||!Za(i,e,t))||!(s!==0||!Za(i,n,t))||!(a!==0||!Za(e,i,n))||!(o!==0||!Za(e,t,n))}function Za(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ja(i){return i>0?1:i<0?-1:0}function aa(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function md(i,t){let e=sc(i.i,i.x,i.y),n=sc(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function fu(i,t,e,n){let r=sc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ac=class{static triangulate(t,e,n=2){return Gp(t,e,n)}},ii=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return .5*n}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];gu(t),_u(n,t);let a=t.length;e.forEach(gu);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,_u(n,e[l]);let o=ac.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function gu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var mn=class i extends ie{constructor(t=new ln([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++)a(t[o]);function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled===void 0||e.bevelEnabled,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Jp,x,b,y,E,N,B=!1;if(f){x=f.getSpacedPoints(h),B=!0,d=!1;let z=!!f.isCatmullRomCurve3&&f.closed;b=f.computeFrenetFrames(h,z),y=new D,E=new D,N=new D}d||(v=0,m=0,g=0,p=0);let A=o.extractPoints(c),G=A.shape,P=A.holes;if(!ii.isClockWise(G)){G=G.reverse();for(let z=0,M=P.length;z<M;z++){let I=P[z];ii.isClockWise(I)&&(P[z]=I.reverse())}}function R(z){let M=10000000000000001e-36,I=z[0];for(let Y=1;Y<=z.length;Y++){let Z=Y%z.length,st=z[Z],lt=st.x-I.x,rt=st.y-I.y,ut=lt*lt+rt*rt,ct=Math.max(Math.abs(st.x),Math.abs(st.y),Math.abs(I.x),Math.abs(I.y));ut<=M*ct*ct?(z.splice(Z,1),Y--):I=st}}R(G),P.forEach(R);let F=P.length,k=G;for(let z=0;z<F;z++){let M=P[z];G=G.concat(M)}function J(z,M,I){return M||Ut("ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(M,I)}let V=G.length;function S(z,M,I){let Y,Z,st,lt=z.x-M.x,rt=z.y-M.y,ut=I.x-z.x,ct=I.y-z.y,dt=lt*lt+rt*rt,ht=lt*ct-rt*ut;if(Math.abs(ht)>Number.EPSILON){let ft=Math.sqrt(dt),Lt=Math.sqrt(ut*ut+ct*ct),At=M.x-rt/ft,Nt=M.y+lt/ft,Jt=((I.x-ct/Lt-At)*ct-(I.y+ut/Lt-Nt)*ut)/(lt*ct-rt*ut);Y=At+lt*Jt-z.x,Z=Nt+rt*Jt-z.y;let St=Y*Y+Z*Z;if(St<=2)return new mt(Y,Z);st=Math.sqrt(St/2)}else{let ft=!1;lt>Number.EPSILON?ut>Number.EPSILON&&(ft=!0):lt<-Number.EPSILON?ut<-Number.EPSILON&&(ft=!0):Math.sign(rt)===Math.sign(ct)&&(ft=!0),ft?(Y=-rt,Z=lt,st=Math.sqrt(dt)):(Y=lt,Z=rt,st=Math.sqrt(dt/2))}return new mt(Y/st,Z/st)}let U=[];for(let z=0,M=k.length,I=M-1,Y=z+1;z<M;z++,I++,Y++)I===M&&(I=0),Y===M&&(Y=0),U[z]=S(k[z],k[I],k[Y]);let K=[],$,W,j=U.concat();for(let z=0,M=F;z<M;z++){let I=P[z];$=[];for(let Y=0,Z=I.length,st=Z-1,lt=Y+1;Y<Z;Y++,st++,lt++)st===Z&&(st=0),lt===Z&&(lt=0),$[Y]=S(I[Y],I[st],I[lt]);K.push($),j=j.concat($)}if(v===0)W=ii.triangulateShape(k,P);else{let z=[],M=[];for(let I=0;I<v;I++){let Y=I/v,Z=m*Math.cos(Y*Math.PI/2),st=g*Math.sin(Y*Math.PI/2)+p;for(let lt=0,rt=k.length;lt<rt;lt++){let ut=J(k[lt],U[lt],st);Q(ut.x,ut.y,-Z),Y===0&&z.push(ut)}for(let lt=0,rt=F;lt<rt;lt++){let ut=P[lt];$=K[lt];let ct=[];for(let dt=0,ht=ut.length;dt<ht;dt++){let ft=J(ut[dt],$[dt],st);Q(ft.x,ft.y,-Z),Y===0&&ct.push(ft)}Y===0&&M.push(ct)}}W=ii.triangulateShape(z,M)}let q=W.length,X=g+p;for(let z=0;z<V;z++){let M=d?J(G[z],j[z],X):G[z];B?(E.copy(b.normals[0]).multiplyScalar(M.x),y.copy(b.binormals[0]).multiplyScalar(M.y),N.copy(x[0]).add(E).add(y),Q(N.x,N.y,N.z)):Q(M.x,M.y,0)}for(let z=1;z<=h;z++)for(let M=0;M<V;M++){let I=d?J(G[M],j[M],X):G[M];B?(E.copy(b.normals[z]).multiplyScalar(I.x),y.copy(b.binormals[z]).multiplyScalar(I.y),N.copy(x[z]).add(E).add(y),Q(N.x,N.y,N.z)):Q(I.x,I.y,u/h*z)}for(let z=v-1;z>=0;z--){let M=z/v,I=m*Math.cos(M*Math.PI/2),Y=g*Math.sin(M*Math.PI/2)+p;for(let Z=0,st=k.length;Z<st;Z++){let lt=J(k[Z],U[Z],Y);Q(lt.x,lt.y,u+I)}for(let Z=0,st=P.length;Z<st;Z++){let lt=P[Z];$=K[Z];for(let rt=0,ut=lt.length;rt<ut;rt++){let ct=J(lt[rt],$[rt],Y);B?Q(ct.x,ct.y+x[h-1].y,x[h-1].x+I):Q(ct.x,ct.y,u+I)}}}function C(z,M){let I=z.length;for(;--I>=0;){let Y=I,Z=I-1;Z<0&&(Z=z.length-1);for(let st=0,lt=h+2*v;st<lt;st++){let rt=V*st,ut=V*(st+1);T(M+Y+rt,M+Z+rt,M+Z+ut,M+Y+ut)}}}function Q(z,M,I){l.push(z),l.push(M),l.push(I)}function nt(z,M,I){w(z),w(M),w(I);let Y=r.length/3,Z=_.generateTopUV(n,r,Y-3,Y-2,Y-1);H(Z[0]),H(Z[1]),H(Z[2])}function T(z,M,I,Y){w(z),w(M),w(Y),w(M),w(I),w(Y);let Z=r.length/3,st=_.generateSideWallUV(n,r,Z-6,Z-3,Z-2,Z-1);H(st[0]),H(st[1]),H(st[3]),H(st[1]),H(st[2]),H(st[3])}function w(z){r.push(l[3*z+0]),r.push(l[3*z+1]),r.push(l[3*z+2])}function H(z){s.push(z.x),s.push(z.y)}(function(){let z=r.length/3;if(d){let M=0,I=V*M;for(let Y=0;Y<q;Y++){let Z=W[Y];nt(Z[2]+I,Z[1]+I,Z[0]+I)}M=h+2*v,I=V*M;for(let Y=0;Y<q;Y++){let Z=W[Y];nt(Z[0]+I,Z[1]+I,Z[2]+I)}}else{for(let M=0;M<q;M++){let I=W[M];nt(I[2],I[1],I[0])}for(let M=0;M<q;M++){let I=W[M];nt(I[0]+V*h,I[1]+V*h,I[2]+V*h)}}n.addGroup(z,r.length/3-z,0)})(),(function(){let z=r.length/3,M=0;C(k,M),M+=k.length;for(let I=0,Y=P.length;I<Y;I++){let Z=P[I];C(Z,M),M+=Z.length}n.addGroup(z,r.length/3-z,1)})()}this.setAttribute("position",new Tt(r,3)),this.setAttribute("uv",new Tt(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n,r){if(r.shapes=[],Array.isArray(e))for(let s=0,a=e.length;s<a;s++){let o=e[s];r.shapes.push(o.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new fo[r.type]().fromJSON(r)),new i(n,t.options)}},Jp={generateTopUV:function(i,t,e,n,r){let s=t[3*e],a=t[3*e+1],o=t[3*n],l=t[3*n+1],c=t[3*r],h=t[3*r+1];return[new mt(s,a),new mt(o,l),new mt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[3*e],o=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],u=t[3*n+2],d=t[3*r],m=t[3*r+1],g=t[3*r+2],p=t[3*s],v=t[3*s+1],f=t[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new mt(a,1-l),new mt(c,1-u),new mt(d,1-g),new mt(p,1-f)]:[new mt(o,1-l),new mt(h,1-u),new mt(m,1-g),new mt(v,1-f)]}},go=class i extends Yi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},is=class i extends ie{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Kt(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new D,d=new mt,m=new D,g=new D,p=new D,v=0,f=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,m.x=1*f,m.y=-v,m.z=0*f,p.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(p.x,p.y,p.z);break;default:v=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,m.x=1*f,m.y=-v,m.z=0*f,g.copy(m),m.x+=p.x,m.y+=p.y,m.z+=p.z,m.normalize(),l.push(m.x,m.y,m.z),p.copy(g)}for(let _=0;_<=e;_++){let x=n+_*h*r,b=Math.sin(x),y=Math.cos(x);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*b,u.y=t[E].y,u.z=t[E].x*y,a.push(u.x,u.y,u.z),d.x=_/e,d.y=E/(t.length-1),o.push(d.x,d.y);let N=l[3*E+0]*b,B=l[3*E+1],A=l[3*E+0]*y;c.push(N,B,A)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let b=x+_*t.length,y=b,E=b+t.length,N=b+t.length+1,B=b+1;s.push(y,E,B),s.push(N,B,E)}this.setIndex(s),this.setAttribute("position",new Tt(a,3)),this.setAttribute("uv",new Tt(o,2)),this.setAttribute("normal",new Tt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},_o=class i extends Yi{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Je=class i extends ie{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=t/o,d=e/l,m=[],g=[],p=[],v=[];for(let f=0;f<h;f++){let _=f*d-a;for(let x=0;x<c;x++){let b=x*u-s;g.push(b,-_,0),p.push(0,0,1),v.push(x/o),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){let x=_+c*f,b=_+c*(f+1),y=_+1+c*(f+1),E=_+1+c*f;m.push(x,b,E),m.push(b,y,E)}this.setIndex(m),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(p,3)),this.setAttribute("uv",new Tt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},vo=class i extends ie{constructor(t=.5,e=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/(r=Math.max(1,r)),m=new D,g=new mt;for(let p=0;p<=r;p++){for(let v=0;v<=n;v++){let f=s+v/n*a;m.x=u*Math.cos(f),m.y=u*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let p=0;p<r;p++){let v=p*(n+1);for(let f=0;f<n;f++){let _=f+v,x=_,b=_+n+1,y=_+n+2,E=_+1;o.push(x,b,E),o.push(b,y,E)}}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},yo=class i extends ie{constructor(t=new ln([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(e),m=d.shape,g=d.holes;ii.isClockWise(m)===!1&&(m=m.reverse());for(let v=0,f=g.length;v<f;v++){let _=g[v];ii.isClockWise(_)===!0&&(g[v]=_.reverse())}let p=ii.triangulateShape(m,g);for(let v=0,f=g.length;v<f;v++){let _=g[v];m=m.concat(_)}for(let v=0,f=m.length;v<f;v++){let _=m[v];r.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let v=0,f=p.length;v<f;v++){let _=p[v],x=_[0]+u,b=_[1]+u,y=_[2]+u;n.push(x,b,y),l+=3}}this.setIndex(n),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(s,3)),this.setAttribute("uv",new Tt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,n){if(n.shapes=[],Array.isArray(e))for(let r=0,s=e.length;r<s;r++){let a=e[r];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n})(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}},rs=class i extends ie{constructor(t=1,e=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,m=[],g=[],p=[],v=[];for(let f=0;f<=n;f++){let _=[],x=f/n,b=0;f===0&&a===0?b=.5/e:f===n&&l===Math.PI&&(b=-.5/e);for(let y=0;y<=e;y++){let E=y/e;u.x=-t*Math.cos(r+E*s)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(r+E*s)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),p.push(d.x,d.y,d.z),v.push(E+b,1-x),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){let x=h[f][_+1],b=h[f][_],y=h[f+1][_],E=h[f+1][_+1];(f!==0||a>0)&&m.push(x,b,E),(f!==n-1||l<Math.PI)&&m.push(b,y,E)}this.setIndex(m),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(p,3)),this.setAttribute("uv",new Tt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},xo=class i extends Yi{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},oi=class i extends ie{constructor(t=1,e=.4,n=12,r=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=new D,m=new D,g=new D;for(let p=0;p<=n;p++){let v=a+p/n*o;for(let f=0;f<=r;f++){let _=f/r*s;m.x=(t+e*Math.cos(v))*Math.cos(_),m.y=(t+e*Math.cos(v))*Math.sin(_),m.z=e*Math.sin(v),c.push(m.x,m.y,m.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),g.subVectors(m,d).normalize(),h.push(g.x,g.y,g.z),u.push(f/r),u.push(p/n)}}for(let p=1;p<=n;p++)for(let v=1;v<=r;v++){let f=(r+1)*p+v-1,_=(r+1)*(p-1)+v-1,x=(r+1)*(p-1)+v,b=(r+1)*p+v;l.push(f,_,b),l.push(_,x,b)}this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Mo=class i extends ie{constructor(t=1,e=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new D,d=new D,m=new D,g=new D,p=new D,v=new D,f=new D;for(let x=0;x<=n;++x){let b=x/n*s*Math.PI*2;_(b,s,a,t,m),_(b+.01,s,a,t,g),v.subVectors(g,m),f.addVectors(g,m),p.crossVectors(v,f),f.crossVectors(p,v),p.normalize(),f.normalize();for(let y=0;y<=r;++y){let E=y/r*Math.PI*2,N=-e*Math.cos(E),B=e*Math.sin(E);u.x=m.x+(N*f.x+B*p.x),u.y=m.y+(N*f.y+B*p.y),u.z=m.z+(N*f.z+B*p.z),l.push(u.x,u.y,u.z),d.subVectors(u,m).normalize(),c.push(d.x,d.y,d.z),h.push(x/n),h.push(y/r)}}for(let x=1;x<=n;x++)for(let b=1;b<=r;b++){let y=(r+1)*(x-1)+(b-1),E=(r+1)*x+(b-1),N=(r+1)*x+b,B=(r+1)*(x-1)+b;o.push(y,E,B),o.push(E,N,B)}function _(x,b,y,E,N){let B=Math.cos(x),A=Math.sin(x),G=y/b*x,P=Math.cos(G);N.x=E*(2+P)*.5*B,N.y=E*(2+P)*A*.5,N.z=E*Math.sin(G)*.5}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},On=class i extends ie{constructor(t=new fr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new mt,h=new D,u=[],d=[],m=[],g=[];function p(v){h=t.getPointAt(v/e,h);let f=a.normals[v],_=a.binormals[v];for(let x=0;x<=r;x++){let b=x/r*Math.PI*2,y=Math.sin(b),E=-Math.cos(b);l.x=E*f.x+y*_.x,l.y=E*f.y+y*_.y,l.z=E*f.z+y*_.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)p(v);p(s===!1?e:0),(function(){for(let v=0;v<=e;v++)for(let f=0;f<=r;f++)c.x=v/e,c.y=f/r,m.push(c.x,c.y)})(),(function(){for(let v=1;v<=e;v++)for(let f=1;f<=r;f++){let _=(r+1)*(v-1)+(f-1),x=(r+1)*v+(f-1),b=(r+1)*v+f,y=(r+1)*(v-1)+f;g.push(_,x,y),g.push(x,b,y)}})()})(),this.setIndex(g),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new fo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},bo=class extends ie{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,r=new D,s=new D;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let m=d,g=d+u.count;m<g;m+=3)for(let p=0;p<3;p++){let v=o.getX(m+p),f=o.getX(m+(p+1)%3);r.fromBufferAttribute(a,v),s.fromBufferAttribute(a,f),vu(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),vu(r,s,n)===!0&&(e.push(r.x,r.y,r.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Tt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function vu(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)!==!0&&e.has(r)!==!0&&(e.add(n),e.add(r),!0)}var og=Object.freeze({__proto__:null,BoxGeometry:An,CapsuleGeometry:lo,CircleGeometry:qi,ConeGeometry:co,CylinderGeometry:Zn,DodecahedronGeometry:ho,EdgesGeometry:uo,ExtrudeGeometry:mn,IcosahedronGeometry:go,LatheGeometry:is,OctahedronGeometry:_o,PlaneGeometry:Je,PolyhedronGeometry:Yi,RingGeometry:vo,ShapeGeometry:yo,SphereGeometry:rs,TetrahedronGeometry:xo,TorusGeometry:oi,TorusKnotGeometry:Mo,TubeGeometry:On,WireframeGeometry:bo});function Sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=Sr(i[e]);for(let r in n)t[r]=n[r]}return t}function fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var fd={clone:Sr,merge:hn},Cn=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=(function(e){let n=[];for(let r=0;r<e.length;r++)n.push(e[r].clone());return n})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?e.uniforms[r]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[r]={type:"m4",value:s.toArray()}:e.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},So=class extends Cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},en=class extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},be=class extends en{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var la=class extends Ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},To=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Eo=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ka(i,t){return i&&i.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i):i}var Ki=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wo=class extends Ki{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ql:s=t,o=2*e-n;break;case tc:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:a=t,l=2*n-e;break;case tc:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-e)/(r-e),p=g*g,v=p*g,f=-d*v+2*d*p-d*g,_=(1+d)*v+(-1.5-2*d)*p+(-.5+d)*g+1,x=(-1-m)*v+(1.5+m)*p+.5*g,b=m*v-m*p;for(let y=0;y!==o;++y)s[y]=f*a[h+y]+_*a[c+y]+x*a[l+y]+b*a[u+y];return s}},Ao=class extends Ki{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Ro=class extends Ki{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Co=class extends Ki{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,d=h.outTangents;if(!u||!d){let p=(n-e)/(r-e),v=1-p;for(let f=0;f!==o;++f)s[f]=a[c+f]*v+a[l+f]*p;return s}let m=2*o,g=t-1;for(let p=0;p!==o;++p){let v=a[c+p],f=a[l+p],_=g*m+2*p,x=d[_],b=d[_+1],y=t*m+2*p,E=u[y],N=u[y+1],B,A,G,P,R,F=(n-e)/(r-e);for(let k=0;k<8;k++){B=F*F,A=B*F,G=1-F,P=G*G,R=P*G;let J=R*e+3*P*F*x+3*G*B*E+A*r-n;if(Math.abs(J)<1e-10)break;let V=3*P*(x-e)+6*G*F*(E-x)+3*B*(r-E);if(Math.abs(V)<1e-10)break;F-=J/V,F=Math.max(0,Math.min(1,F))}s[p]=R*v+3*P*F*b+3*G*B*N+A*f}return s}},Tn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ka(e,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ka(t.times,Array),values:Ka(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Co(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case no:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case Kl:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return Kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&xp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===to,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o];if(c!==t[o+1]&&(o!==1||c!==t[0]))if(r)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let g=e[h+m];if(g!==e[u+m]||g!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Tn.prototype.ValueTypeName="",Tn.prototype.TimeBufferType=Float32Array,Tn.prototype.ValueBufferType=Float32Array,Tn.prototype.DefaultInterpolation=no;var Vi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool",Vi.prototype.ValueBufferType=Array,Vi.prototype.DefaultInterpolation=Hs,Vi.prototype.InterpolantFactoryMethodLinear=void 0,Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Tn{constructor(t,e,n,r){super(t,e,n,r)}};Po.prototype.ValueTypeName="color";var Io=class extends Tn{constructor(t,e,n,r){super(t,e,n,r)}};Io.prototype.ValueTypeName="number";var Lo=class extends Ki{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ze.slerpFlat(s,0,a,c-o,a,c,l);return s}},ca=class extends Tn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion",ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string",Hi.prototype.ValueBufferType=Array,Hi.prototype.DefaultInterpolation=Hs,Hi.prototype.InterpolantFactoryMethodLinear=void 0,Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Tn{constructor(t,e,n,r){super(t,e,n,r)}};Do.prototype.ValueTypeName="vector";var No=class{constructor(t,e,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gd=new No,Uo=class{constructor(t){this.manager=t!==void 0?t:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ha=class extends ss{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zl=new Qt,yu=new D,xu=new D,Fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(yu),xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xu),e.updateMatrixWorld(),Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Zr||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$a=new D,Qa=new Ze,ni=new D,as=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($a,Qa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Qa,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose($a,Qa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Qa,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new D,Mu=new mt,bu=new mt,Qe=class extends as{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*Kr*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*qr*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*Kr*Math.atan(Math.tan(.5*qr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Mu,bu),e.subVectors(bu,Mu)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*qr*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oc=class extends Fo{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0}},ua=class extends ss{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new oc}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},os=class extends as{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lc=class extends Fo{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends ss{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new lc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var lg=new Qt,cg=new Qt,hg=new Qt;var Xr=-90,Oo=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Qe(Xr,1,t,e);r.layers=this.layers,this.add(r);let s=new Qe(Xr,1,t,e);s.layers=this.layers,this.add(s);let a=new Qe(Xr,1,t,e);a.layers=this.layers,this.add(a);let o=new Qe(Xr,1,t,e);o.layers=this.layers,this.add(o);let l=new Qe(Xr,1,t,e);l.layers=this.layers,this.add(l);let c=new Qe(Xr,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==Zr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(n,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=p,t.setRenderTarget(n,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bo=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ug=new D,dg=new Ze,pg=new D,mg=new D,fg=new D;var gg=new D,_g=new Ze,vg=new D,yg=new D;var gh="\\[\\]\\.:\\/",Kp=new RegExp("["+gh+"]","g"),Jl="[^"+gh+"]",$p="[^"+gh.replace("\\.","")+"]",Qp=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Jl)+/(WCOD+)?/.source.replace("WCOD",$p)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl)+"$"),tm=["material","materials","bones","map"],xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(t){let e=Qp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);tm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void Ft("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let a=t[r];if(a===void 0)return void Ut("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+r+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry)return void Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=class{constructor(i,t,e){let n=e||xe.parseTrackName(t);this._targetGroup=i,this._bindings=i.subscribe_(t,n)}getValue(i,t){this.bind();let e=this._targetGroup.nCachedObjects_,n=this._bindings[e];n!==void 0&&n.getValue(i,t)}setValue(i,t){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=e.length;n!==r;++n)e[n].setValue(i,t)}bind(){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=i.length;t!==e;++t)i[t].bind()}unbind(){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=i.length;t!==e;++t)i[t].unbind()}},xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray],xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xg=new Float32Array(1);var Su=new Qt,da=class{constructor(t,e,n=0,r=1/0){this.ray=new ai(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ut("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Su.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Su),this}intersectObject(t,e=!0,n=[]){return cc(t,this,n,e),n.sort(Tu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)cc(t[r],this,n,e);return n.sort(Tu),n}};function Tu(i,t){return i.distance-t.distance}function cc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)cc(s[a],t,e,!0)}}var ls=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Kt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Kt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Mg=new mt;var bg=new D,Sg=new D,Tg=new D,Eg=new D,wg=new D,Ag=new D,Rg=new D;var Cg=new D;var Pg=new D,Ig=new Qt,Lg=new Qt;var Dg=new D,Ng=new Vt,Ug=new Vt;var Fg=new D,Og=new D,Bg=new D;var zg=new D,Gg=new as;var kg=new Be;var Vg=new D;var pa=class extends si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){t!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=t):Ft("Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function _h(i,t,e,n){let r=(function(s){switch(s){case Pn:case Rc:return{byteLength:1,components:1};case ps:case Cc:case ci:return{byteLength:2,components:1};case Xo:case jo:return{byteLength:2,components:4};case Pi:case Wo:case Bn:return{byteLength:4,components:1};case Pc:case Ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(e){case 1021:return i*t;case qo:case Yo:return i*t/r.components*r.byteLength;case 1030:case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case Kn:case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}})),typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function zd(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function nm(i){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(i.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let r=t.get(e);if(r===void 0)t.set(e,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(e,n));else if(r.version<e.version){if(r.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],m=c[u];m.start<=d.start+d.count+1?d.count=Math.max(d.count,m.start+m.count-d.start):(++h,c[h]=m)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let m=c[u];i.bufferSubData(o,m.start*l.BYTES_PER_ELEMENT,l,m.start,m.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,e,n),r.version=e.version}}}}var te={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Mt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ui={basic:{uniforms:hn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:hn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:hn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:hn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:hn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:hn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:hn([Mt.points,Mt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:hn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:hn([Mt.common,Mt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:hn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:hn([Mt.sprite,Mt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:hn([Mt.common,Mt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:hn([Mt.lights,Mt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ui.physical={uniforms:hn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var el={r:0,b:0,g:0},Tr=new _n,im=new Qt;function rm(i,t,e,n,r,s){let a=new Vt(0),o,l,c=r===!0?0:1,h=null,u=0,d=null;function m(p){let v=p.isScene===!0?p.background:null;if(v&&v.isTexture){let f=p.backgroundBlurriness>0;v=t.get(v,f)}return v}function g(p,v){p.getRGB(el,fh(i)),e.buffers.color.setClear(el.r,el.g,el.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(p,v=1){a.set(p),c=v,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,g(a,c)},render:function(p){let v=!1,f=m(p);f===null?g(a,c):f&&f.isColor&&(g(f,1),v=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(p,v){let f=m(v);f&&(f.isCubeTexture||f.mapping===_a)?(l===void 0&&(l=new Gt(new An(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Sr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,x,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),Tr.copy(v.backgroundRotation),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,f.isCubeTexture&&f.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),l.material.uniforms.envMap.value=f,l.material.uniforms.flipEnvMap.value=f.isCubeTexture&&f.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(Tr)),l.material.toneMapped=ae.getTransfer(f.colorSpace)!==ce,h===f&&u===f.version&&d===i.toneMapping||(l.material.needsUpdate=!0,h=f,u=f.version,d=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new Gt(new Je(2,2),new Cn({name:"BackgroundMaterial",uniforms:Sr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=ae.getTransfer(f.colorSpace)!==ce,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),h===f&&u===f.version&&d===i.toneMapping||(o.material.needsUpdate=!0,h=f,u=f.version,d=i.toneMapping),o.layers.enableAll(),p.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function sm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(f){return i.bindVertexArray(f)}function l(f){return i.deleteVertexArray(f)}function c(f){let _=[],x=[],b=[];for(let y=0;y<e;y++)_[y]=0,x[y]=0,b[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:b,object:f,attributes:{},index:null}}function h(){let f=s.newAttributes;for(let _=0,x=f.length;_<x;_++)f[_]=0}function u(f){d(f,0)}function d(f,_){let x=s.newAttributes,b=s.enabledAttributes,y=s.attributeDivisors;x[f]=1,b[f]===0&&(i.enableVertexAttribArray(f),b[f]=1),y[f]!==_&&(i.vertexAttribDivisor(f,_),y[f]=_)}function m(){let f=s.newAttributes,_=s.enabledAttributes;for(let x=0,b=_.length;x<b;x++)_[x]!==f[x]&&(i.disableVertexAttribArray(x),_[x]=0)}function g(f,_,x,b,y,E,N){N===!0?i.vertexAttribIPointer(f,_,x,y,E):i.vertexAttribPointer(f,_,x,b,y,E)}function p(){v(),a=!0,s!==r&&(s=r,o(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(f,_,x,b,y){let E=!1,N=(function(B,A,G,P){let R=P.wireframe===!0,F=n[A.id];F===void 0&&(F={},n[A.id]=F);let k=B.isInstancedMesh===!0?B.id:0,J=F[k];J===void 0&&(J={},F[k]=J);let V=J[G.id];V===void 0&&(V={},J[G.id]=V);let S=V[R];return S===void 0&&(S=c(i.createVertexArray()),V[R]=S),S})(f,b,x,_);s!==N&&(s=N,o(s.object)),E=(function(B,A,G,P){let R=s.attributes,F=A.attributes,k=0,J=G.getAttributes();for(let V in J)if(J[V].location>=0){let S=R[V],U=F[V];if(U===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(U=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(U=B.instanceColor)),S===void 0||S.attribute!==U||U&&S.data!==U.data)return!0;k++}return s.attributesNum!==k||s.index!==P})(f,b,x,y),E&&(function(B,A,G,P){let R={},F=A.attributes,k=0,J=G.getAttributes();for(let V in J)if(J[V].location>=0){let S=F[V];S===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(S=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(S=B.instanceColor));let U={};U.attribute=S,S&&S.data&&(U.data=S.data),R[V]=U,k++}s.attributes=R,s.attributesNum=k,s.index=P})(f,b,x,y),y!==null&&t.update(y,i.ELEMENT_ARRAY_BUFFER),(E||a)&&(a=!1,(function(B,A,G,P){h();let R=P.attributes,F=G.getAttributes(),k=A.defaultAttributeValues;for(let J in F){let V=F[J];if(V.location>=0){let S=R[J];if(S===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(S=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(S=B.instanceColor)),S!==void 0){let U=S.normalized,K=S.itemSize,$=t.get(S);if($===void 0)continue;let W=$.buffer,j=$.type,q=$.bytesPerElement,X=j===i.INT||j===i.UNSIGNED_INT||S.gpuType===Wo;if(S.isInterleavedBufferAttribute){let C=S.data,Q=C.stride,nt=S.offset;if(C.isInstancedInterleavedBuffer){for(let T=0;T<V.locationSize;T++)d(V.location+T,C.meshPerAttribute);B.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let T=0;T<V.locationSize;T++)u(V.location+T);i.bindBuffer(i.ARRAY_BUFFER,W);for(let T=0;T<V.locationSize;T++)g(V.location+T,K/V.locationSize,j,U,Q*q,(nt+K/V.locationSize*T)*q,X)}else{if(S.isInstancedBufferAttribute){for(let C=0;C<V.locationSize;C++)d(V.location+C,S.meshPerAttribute);B.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=S.meshPerAttribute*S.count)}else for(let C=0;C<V.locationSize;C++)u(V.location+C);i.bindBuffer(i.ARRAY_BUFFER,W);for(let C=0;C<V.locationSize;C++)g(V.location+C,K/V.locationSize,j,U,K*q,K/V.locationSize*C*q,X)}}else if(k!==void 0){let U=k[J];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(V.location,U);break;case 3:i.vertexAttrib3fv(V.location,U);break;case 4:i.vertexAttrib4fv(V.location,U);break;default:i.vertexAttrib1fv(V.location,U)}}}}m()})(f,_,x,b),y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(y).buffer))},reset:p,resetDefaultState:v,dispose:function(){p();for(let f in n){let _=n[f];for(let x in _){let b=_[x];for(let y in b){let E=b[y];for(let N in E)l(E[N].object),delete E[N];delete b[y]}}delete n[f]}},releaseStatesOfGeometry:function(f){if(n[f.id]===void 0)return;let _=n[f.id];for(let x in _){let b=_[x];for(let y in b){let E=b[y];for(let N in E)l(E[N].object),delete E[N];delete b[y]}}delete n[f.id]},releaseStatesOfObject:function(f){for(let _ in n){let x=n[_],b=f.isInstancedMesh===!0?f.id:0,y=x[b];if(y!==void 0){for(let E in y){let N=y[E];for(let B in N)l(N[B].object),delete N[B];delete y[E]}delete x[b],Object.keys(x).length===0&&delete n[_]}}},releaseStatesOfProgram:function(f){for(let _ in n){let x=n[_];for(let b in x){let y=x[b];if(y[f.id]===void 0)continue;let E=y[f.id];for(let N in E)l(E[N].object),delete E[N];delete y[f.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:m}}function am(i,t,e){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),e.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),e.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];e.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];e.update(h,n,1)}}}function om(i,t,e,n){let r;function s(l){if(l==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);return o!==a&&(Ft("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let l=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(l){return l===Kn||n.convert(l)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(l){let c=l===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(l!==Pn&&n.convert(l)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&l!==Bn&&!c)},precision:a,logarithmicDepthBuffer:e.logarithmicDepthBuffer===!0,reversedDepthBuffer:e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function lm(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Un,o=new $t,l={value:null,needsUpdate:!1};function c(h,u,d,m){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=l.value,m!==!0||p===null){let v=d+4*g,f=u.matrixWorldInverse;o.getNormalMatrix(f),(p===null||p.length<v)&&(p=new Float32Array(v));for(let _=0,x=d;_!==g;++_,x+=4)a.copy(h[_]).applyMatrix4(f,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,v=i.get(h);if(!r||m===null||m.length===0||s&&!p)s?c(null):(function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0})();else{let f=s?0:n,_=4*f,x=v.clippingState||null;l.value=x,x=c(m,u,_,d);for(let b=0;b!==_;++b)x[b]=e[b];v.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=f}}}var _d=[.125,.215,.35,.446,.526,.582],ya=20,xa=new os,vd=new Vt,vh=null,yh=0,xh=0,Mh=!1,cm=new D,vs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=cm}=s;vh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(vh,yh,xh),this._renderer.xr.enabled=Mh,t.scissorTest=!1,gs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:ci,format:Kn,colorSpace:pr,depthBuffer:!1},r=yd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yd(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+_d.length;for(let d=0;d<u;d++){let m=Math.pow(2,h);o.push(m);let g=1/m;d>a-4?g=_d[d-a+4-1]:d===0&&(g=0),l.push(g);let p=1/(m-2),v=-p,f=1+p,_=[v,v,f,v,f,f,v,v,f,f,v,f],x=6,b=6,y=3,E=2,N=1,B=new Float32Array(y*b*x),A=new Float32Array(E*b*x),G=new Float32Array(N*b*x);for(let R=0;R<x;R++){let F=R%3*2/3-1,k=R>2?0:-1,J=[F,k,0,F+2/3,k,0,F+2/3,k+1,0,F,k,0,F+2/3,k+1,0,F,k+1,0];B.set(J,y*b*R),A.set(_,E*b*R);let V=[R,R,R,R,R,R];G.set(V,N*b*R)}let P=new ie;P.setAttribute("position",new an(B,y)),P.setAttribute("uv",new an(A,E)),P.setAttribute("faceIndex",new an(G,N)),c.push(new Gt(P,null)),h>4&&h--}return{lodMeshes:c,sizeLods:o,sigmas:l}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(ya),h=new D(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:ya,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:il(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})})(s,t,e),this._ggxMaterial=(function(a,o,l){return new Cn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:il(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})})(s,t,e)}return r}_compileMaterial(t){let e=new Gt(new ie,t);this._renderer.compile(e,xa)}_sceneToCubeUV(t,e,n,r,s){let a=new Qe(90,1,e,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(vd),c.toneMapping=Jn,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Gt(new An,new Ri({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,m=d.material,g=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(vd),g=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[v],s.y,s.z)):f===1?(a.up.set(0,0,o[v]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[v],s.z)):(a.up.set(0,o[v],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[v]));let _=this._cubeSize;gs(r,f*_,v>2?_:0,_,_),c.setRenderTarget(r),g&&c.render(d,a),c.render(t,a)}c.toneMapping=u,c.autoClear=h,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===ds||t.mapping===vr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=t;let o=this._cubeSize;gs(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,xa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h)*(0+1.25*c),{_lodMax:d}=this,m=this._sizeLods[n],g=3*m*(n>d-4?n-d+4:0),p=4*(this._cubeSize-m);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=d-e,gs(s,g,p,3*m,2*m),r.setRenderTarget(s),r.render(o,xa),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=d-n,gs(t,g,p,3*m,2*m),r.setRenderTarget(t),r.render(o,xa)}_blur(t,e,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ut("blur direction must be either latitudinal or longitudinal!");let h=this._lodMeshes[r];h.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,g=s/m,p=isFinite(s)?1+Math.floor(3*g):ya;p>ya&&Ft(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to 20`);let v=[],f=0;for(let b=0;b<ya;++b){let y=b/g,E=Math.exp(-y*y/2);v.push(E),b===0?f+=E:b<p&&(f+=2*E)}for(let b=0;b<v.length;b++)v[b]=v[b]/f;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-n;let x=this._sizeLods[r];gs(e,3*x*(r>_-4?r-_+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(e),l.render(h,xa)}};function yd(i,t,e){let n=new En(i,t,e);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gs(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function xd(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Md(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}var rl=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new $s(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new An(5,5,5),s=new Cn({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:li});s.uniforms.tEquirect.value=e;let a=new Gt(r,s),o=e.minFilter;return e.minFilter===yr&&(e.minFilter=Ye),new Oo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}};function hm(i){let t=new WeakMap,e=new WeakMap,n=null;function r(o,l){return l===ko?o.mapping=ds:l===Vo&&(o.mapping=vr),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture){let h=c.mapping,u=h===ko||h===Vo,d=h===ds||h===vr;if(u||d){let m=e.get(c),g=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return n===null&&(n=new vs(i)),m=u?n.fromEquirectangular(c,m):n.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),m.texture;if(m!==void 0)return m.texture;{let p=c.image;return u&&p&&p.height>0||d&&p&&(function(v){let f=0,_=6;for(let x=0;x<_;x++)v[x]!==void 0&&f++;return f===_})(p)?(n===null&&(n=new vs(i)),m=u?n.fromEquirectangular(c):n.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),c.addEventListener("dispose",a),m.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===ko||h===Vo){if(t.has(c))return r(t.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let d=new rl(u.height);return d.fromEquirectangularTexture(i,c),t.set(c,d),c.addEventListener("dispose",s),r(d.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function um(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&js("WebGLRenderer: "+n+" extension not supported."),r}}}function dm(i,t,e,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let u in c.attributes)t.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(t.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(u===void 0)return;if(h!==null){let p=h.array;d=h.version;for(let v=0,f=p.length;v<f;v+=3){let _=p[v+0],x=p[v+1],b=p[v+2];c.push(_,x,x,b,b,_)}}else{let p=u.array;d=u.version;for(let v=0,f=p.length/3-1;v<f;v+=3){let _=v+0,x=v+1,b=v+2;c.push(_,x,x,b,b,_)}}let m=new(u.count>=65535?Zs:Ys)(c,1);m.version=d;let g=s.get(l);g&&t.remove(g),s.set(l,m)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,e.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)t.update(c[h],i.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function pm(i,t,e){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),e.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),e.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];e.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let d=0;for(let m=0;m<c;m++)d+=l[m]*h[m];e.update(d,n,1)}}}function mm(i){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,r){switch(t.calls++,n){case i.TRIANGLES:t.triangles+=r*(e/3);break;case i.LINES:t.lines+=r*(e/2);break;case i.LINE_STRIP:t.lines+=r*(e-1);break;case i.LINE_LOOP:t.lines+=r*e;break;case i.POINTS:t.points+=r*e;break;default:Ut("WebGLInfo: Unknown draw mode:",n)}}}}function fm(i,t,e){let n=new WeakMap,r=new Me;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let B=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],f=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let x=a.attributes.position.count*_,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let y=new Float32Array(x*b*4*h),E=new qs(y,x,b,h);E.type=Bn,E.needsUpdate=!0;let N=4*_;for(let A=0;A<h;A++){let G=p[A],P=v[A],R=f[A],F=x*b*4*A;for(let k=0;k<G.count;k++){let J=k*N;d===!0&&(r.fromBufferAttribute(G,k),y[F+J+0]=r.x,y[F+J+1]=r.y,y[F+J+2]=r.z,y[F+J+3]=0),m===!0&&(r.fromBufferAttribute(P,k),y[F+J+4]=r.x,y[F+J+5]=r.y,y[F+J+6]=r.z,y[F+J+7]=0),g===!0&&(r.fromBufferAttribute(R,k),y[F+J+8]=r.x,y[F+J+9]=r.y,y[F+J+10]=r.z,y[F+J+11]=R.itemSize===4?r.w:1)}}u={count:h,texture:E,size:new mt(x,b)},n.set(a,u),a.addEventListener("dispose",B)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let m=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",m),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function gm(i,t,e,n,r){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,h=t.get(o,c);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h},dispose:function(){s=new WeakMap}}}var _m={[Mc]:"LINEAR_TONE_MAPPING",[bc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[ga]:"ACES_FILMIC_TONE_MAPPING",[Ec]:"AGX_TONE_MAPPING",[wc]:"NEUTRAL_TONE_MAPPING",[Tc]:"CUSTOM_TONE_MAPPING"};function vm(i,t,e,n,r){let s=new En(t,e,{type:i,depthBuffer:n,stencilBuffer:r}),a=new En(t,e,{type:ci,depthBuffer:!1,stencilBuffer:!1}),o=new ie;o.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let l=new So({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Gt(o,l),h=new os(-1,1,1,-1,0,1),u,d=null,m=null,g=!1,p=null,v=[],f=!1;this.setSize=function(_,x){s.setSize(_,x),a.setSize(_,x);for(let b=0;b<v.length;b++){let y=v[b];y.setSize&&y.setSize(_,x)}},this.setEffects=function(_){v=_,f=v.length>0&&v[0].isRenderPass===!0;let x=s.width,b=s.height;for(let y=0;y<v.length;y++){let E=v[y];E.setSize&&E.setSize(x,b)}},this.begin=function(_,x){if(g||_.toneMapping===Jn&&v.length===0)return!1;if(p=x,x!==null){let b=x.width,y=x.height;s.width===b&&s.height===y||this.setSize(b,y)}return f===!1&&_.setRenderTarget(s),u=_.toneMapping,_.toneMapping=Jn,!0},this.hasRenderPass=function(){return f},this.end=function(_,x){_.toneMapping=u,g=!0;let b=s,y=a;for(let E=0;E<v.length;E++){let N=v[E];if(N.enabled!==!1&&(N.render(_,y,b,x),N.needsSwap!==!1)){let B=b;b=y,y=B}}if(d!==_.outputColorSpace||m!==_.toneMapping){d=_.outputColorSpace,m=_.toneMapping,l.defines={},ae.getTransfer(d)===ce&&(l.defines.SRGB_TRANSFER="");let E=_m[m];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(p),_.render(c,h),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Gd=new pn,Th=new ji(1,1),kd=new qs,Vd=new so,Hd=new $s,bd=[],Sd=[],Td=new Float32Array(16),Ed=new Float32Array(9),wd=new Float32Array(4);function ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=bd[r];if(s===void 0&&(s=new Float32Array(r),bd[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function al(i,t){let e=Sd[t];e===void 0&&(e=new Int32Array(t),Sd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;wd.set(n),i.uniformMatrix2fv(this.addr,!1,wd),Xe(e,n)}}function Tm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Ed.set(n),i.uniformMatrix3fv(this.addr,!1,Ed),Xe(e,n)}}function Em(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Td.set(n),i.uniformMatrix4fv(this.addr,!1,Td),Xe(e,n)}}function wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Am(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function Pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Im(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function Lm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function Nm(i,t,e){let n=this.cache,r=e.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(Th.compareFunction=e.isReversedDepthBuffer()?tl:Qo,s=Th):s=Gd,e.setTexture2D(t||s,r)}function Um(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Vd,r)}function Fm(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Hd,r)}function Om(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||kd,r)}function Bm(i,t){i.uniform1fv(this.addr,t)}function zm(i,t){let e=ys(t,this.size,2);i.uniform2fv(this.addr,e)}function Gm(i,t){let e=ys(t,this.size,3);i.uniform3fv(this.addr,e)}function km(i,t){let e=ys(t,this.size,4);i.uniform4fv(this.addr,e)}function Vm(i,t){let e=ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hm(i,t){let e=ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wm(i,t){let e=ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xm(i,t){i.uniform1iv(this.addr,t)}function jm(i,t){i.uniform2iv(this.addr,t)}function qm(i,t){i.uniform3iv(this.addr,t)}function Ym(i,t){i.uniform4iv(this.addr,t)}function Zm(i,t){i.uniform1uiv(this.addr,t)}function Jm(i,t){i.uniform2uiv(this.addr,t)}function Km(i,t){i.uniform3uiv(this.addr,t)}function $m(i,t){i.uniform4uiv(this.addr,t)}function Qm(i,t,e){let n=this.cache,r=t.length,s=al(e,r),a;We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s)),a=this.type===i.SAMPLER_2D_SHADOW?Th:Gd;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function tf(i,t,e){let n=this.cache,r=t.length,s=al(e,r);We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Vd,s[a])}function ef(i,t,e){let n=this.cache,r=t.length,s=al(e,r);We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Hd,s[a])}function nf(i,t,e){let n=this.cache,r=t.length,s=al(e,r);We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||kd,s[a])}var Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=(function(r){switch(r){case 5126:return ym;case 35664:return xm;case 35665:return Mm;case 35666:return bm;case 35674:return Sm;case 35675:return Tm;case 35676:return Em;case 5124:case 35670:return wm;case 35667:case 35671:return Am;case 35668:case 35672:return Rm;case 35669:case 35673:return Cm;case 5125:return Pm;case 36294:return Im;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Om}})(e.type)}},wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(r){switch(r){case 5126:return Bm;case 35664:return zm;case 35665:return Gm;case 35666:return km;case 35674:return Vm;case 35675:return Hm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return jm;case 35668:case 35672:return qm;case 35669:case 35673:return Ym;case 5125:return Zm;case 36294:return Jm;case 36295:return Km;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return tf;case 35680:case 36300:case 36308:case 36293:return ef;case 36289:case 36303:case 36311:case 36292:return nf}})(e.type)}},Ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function Ad(i,t){i.seq.push(t),i.map[t.id]=t}function rf(i,t,e){let n=i.name,r=n.length;for(bh.lastIndex=0;;){let s=bh.exec(n),a=bh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Ad(e,c===void 0?new Eh(o,i,t):new wh(o,i,t));break}{let h=e.map[o];h===void 0&&(h=new Ah(o),Ad(e,h)),e=h}}}var _s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a);rf(o,t.getUniformLocation(e,o.name),this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function Rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sf=0,Cd=new $t;function Pd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let m=u;m<d;m++){let g=m+1;h.push(`${g===l?">":" "} ${g}: ${c[m]}`)}return h.join(`
`)})(i.getShaderSource(t),a)}return r}function af(i,t){let e=(function(n){ae._getMatrix(Cd,ae.workingColorSpace,n);let r=`mat3( ${Cd.elements.map(s=>s.toFixed(4))} )`;switch(ae.getTransfer(n)){case Ws:return[r,"LinearTransferOETF"];case ce:return[r,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var of={[Mc]:"Linear",[bc]:"Reinhard",[Sc]:"Cineon",[ga]:"ACESFilmic",[Ec]:"AgX",[wc]:"Neutral",[Tc]:"Custom"};function lf(i,t){let e=of[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nl=new D;function cf(){return ae.getLuminanceCoefficients(nl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${nl.x.toFixed(4)}, ${nl.y.toFixed(4)}, ${nl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ma(i){return i!==""}function Id(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(hf,df)}var uf=new Map;function df(i,t){let e=te[t];if(e===void 0){let n=uf.get(t);if(n===void 0)throw new Error("Can not resolve #include <"+t+">");e=te[n],Ft('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n)}return Rh(e)}var pf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(i){return i.replace(pf,mf)}function mf(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Nd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ff={[ma]:"SHADOWMAP_TYPE_PCF",[cs]:"SHADOWMAP_TYPE_VSM"},gf={[ds]:"ENVMAP_TYPE_CUBE",[vr]:"ENVMAP_TYPE_CUBE",[_a]:"ENVMAP_TYPE_CUBE_UV"},_f={[vr]:"ENVMAP_MODE_REFRACTION"},vf={[qu]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};function yf(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=(function(P){return ff[P.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(e),c=(function(P){return P.envMap===!1?"ENVMAP_TYPE_CUBE":gf[P.envMapMode]||"ENVMAP_TYPE_CUBE"})(e),h=(function(P){return P.envMap===!1?"ENVMAP_MODE_REFLECTION":_f[P.envMapMode]||"ENVMAP_MODE_REFLECTION"})(e),u=(function(P){return P.envMap===!1?"ENVMAP_BLENDING_NONE":vf[P.combine]||"ENVMAP_BLENDING_NONE"})(e),d=(function(P){let R=P.envMapCubeUVHeight;if(R===null)return null;let F=Math.log2(R)-2,k=1/R;return{texelWidth:1/(3*Math.max(Math.pow(2,F),112)),texelHeight:k,maxMip:F}})(e),m=(function(P){return[P.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",P.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)})(e),g=(function(P){let R=[];for(let F in P){let k=P[F];k!==!1&&R.push("#define "+F+" "+k)}return R.join(`
`)})(s),p=r.createProgram(),v,f,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ma).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ma).join(`
`),f.length>0&&(f+=`
`)):(v=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),f=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?te.tonemapping_pars_fragment:"",e.toneMapping!==Jn?lf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,af("linearToOutputTexel",e.outputColorSpace),cf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),a=Rh(a),a=Id(a,e),a=Ld(a,e),o=Rh(o),o=Id(o,e),o=Ld(o,e),a=Dd(a),o=Dd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=_+v+a,b=_+f+o,y=Rd(r,r.VERTEX_SHADER,x),E=Rd(r,r.FRAGMENT_SHADER,b);function N(P){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(p)||"",F=r.getShaderInfoLog(y)||"",k=r.getShaderInfoLog(E)||"",J=R.trim(),V=F.trim(),S=k.trim(),U=!0,K=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,y,E);else{let $=Pd(r,y,"vertex"),W=Pd(r,E,"fragment");Ut("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+J+`
`+$+`
`+W)}else J!==""?Ft("WebGLProgram: Program Info Log:",J):V!==""&&S!==""||(K=!1);K&&(P.diagnostics={runnable:U,programLog:J,vertexShader:{log:V,prefix:v},fragmentShader:{log:S,prefix:f}})}r.deleteShader(y),r.deleteShader(E),B=new _s(r,p),A=(function(R,F){let k={},J=R.getProgramParameter(F,R.ACTIVE_ATTRIBUTES);for(let V=0;V<J;V++){let S=R.getActiveAttrib(F,V),U=S.name,K=1;S.type===R.FLOAT_MAT2&&(K=2),S.type===R.FLOAT_MAT3&&(K=3),S.type===R.FLOAT_MAT4&&(K=4),k[U]={type:S.type,location:R.getAttribLocation(F,U),locationSize:K}}return k})(r,p)}let B,A;r.attachShader(p,y),r.attachShader(p,E),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p),this.getUniforms=function(){return B===void 0&&N(this),B},this.getAttributes=function(){return A===void 0&&N(this),A};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(p,37297)),G},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sf++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var xf=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ph(t),e.set(t,n)),n}},Ph=class{constructor(t){this.id=xf++,this.code=t,this.usedTimes=0}};function Mf(i,t,e,n,r,s){let a=new Qr,o=new Ch,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,v,f,_,x){let b=_.fog,y=x.geometry,E=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?_.environment:null,N=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=t.get(p.envMap||E,N),A=B&&B.mapping===_a?B.image.height:null,G=m[p.type];p.precision!==null&&(d=n.getMaxPrecision(p.precision),d!==p.precision&&Ft("WebGLProgram.getParameters:",p.precision,"not supported, using",d,"instead."));let P=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,R=P!==void 0?P.length:0,F,k,J,V,S=0;if(y.morphAttributes.position!==void 0&&(S=1),y.morphAttributes.normal!==void 0&&(S=2),y.morphAttributes.color!==void 0&&(S=3),G){let fe=ui[G];F=fe.vertexShader,k=fe.fragmentShader}else F=p.vertexShader,k=p.fragmentShader,o.update(p),J=o.getVertexShaderID(p),V=o.getFragmentShaderID(p);let U=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),$=x.isInstancedMesh===!0,W=x.isBatchedMesh===!0,j=!!p.map,q=!!p.matcap,X=!!B,C=!!p.aoMap,Q=!!p.lightMap,nt=!!p.bumpMap,T=!!p.normalMap,w=!!p.displacementMap,H=!!p.emissiveMap,z=!!p.metalnessMap,M=!!p.roughnessMap,I=p.anisotropy>0,Y=p.clearcoat>0,Z=p.dispersion>0,st=p.iridescence>0,lt=p.sheen>0,rt=p.transmission>0,ut=I&&!!p.anisotropyMap,ct=Y&&!!p.clearcoatMap,dt=Y&&!!p.clearcoatNormalMap,ht=Y&&!!p.clearcoatRoughnessMap,ft=st&&!!p.iridescenceMap,Lt=st&&!!p.iridescenceThicknessMap,At=lt&&!!p.sheenColorMap,Nt=lt&&!!p.sheenRoughnessMap,Jt=!!p.specularMap,St=!!p.specularColorMap,Ot=!!p.specularIntensityMap,Bt=rt&&!!p.transmissionMap,ve=rt&&!!p.thicknessMap,bt=!!p.gradientMap,jt=!!p.alphaMap,qt=p.alphaTest>0,yn=!!p.alphaHash,nn=!!p.extensions,Ve=Jn;p.toneMapped&&(U!==null&&U.isXRRenderTarget!==!0||(Ve=i.toneMapping));let pe={shaderID:G,shaderType:p.type,shaderName:p.name,vertexShader:F,fragmentShader:k,defines:p.defines,customVertexShaderID:J,customFragmentShaderID:V,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:d,batching:W,batchingColor:W&&x._colorsTexture!==null,instancing:$,instancingColor:$&&x.instanceColor!==null,instancingMorph:$&&x.morphTexture!==null,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:pr,alphaToCoverage:!!p.alphaToCoverage,map:j,matcap:q,envMap:X,envMapMode:X&&B.mapping,envMapCubeUVHeight:A,aoMap:C,lightMap:Q,bumpMap:nt,normalMap:T,displacementMap:w,emissiveMap:H,normalMapObjectSpace:T&&p.normalMapType===td,normalMapTangentSpace:T&&p.normalMapType===Qu,metalnessMap:z,roughnessMap:M,anisotropy:I,anisotropyMap:ut,clearcoat:Y,clearcoatMap:ct,clearcoatNormalMap:dt,clearcoatRoughnessMap:ht,dispersion:Z,iridescence:st,iridescenceMap:ft,iridescenceThicknessMap:Lt,sheen:lt,sheenColorMap:At,sheenRoughnessMap:Nt,specularMap:Jt,specularColorMap:St,specularIntensityMap:Ot,transmission:rt,transmissionMap:Bt,thicknessMap:ve,gradientMap:bt,opaque:p.transparent===!1&&p.blending===fa&&p.alphaToCoverage===!1,alphaMap:jt,alphaTest:qt,alphaHash:yn,combine:p.combine,mapUv:j&&g(p.map.channel),aoMapUv:C&&g(p.aoMap.channel),lightMapUv:Q&&g(p.lightMap.channel),bumpMapUv:nt&&g(p.bumpMap.channel),normalMapUv:T&&g(p.normalMap.channel),displacementMapUv:w&&g(p.displacementMap.channel),emissiveMapUv:H&&g(p.emissiveMap.channel),metalnessMapUv:z&&g(p.metalnessMap.channel),roughnessMapUv:M&&g(p.roughnessMap.channel),anisotropyMapUv:ut&&g(p.anisotropyMap.channel),clearcoatMapUv:ct&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&g(p.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:At&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&g(p.sheenRoughnessMap.channel),specularMapUv:Jt&&g(p.specularMap.channel),specularColorMapUv:St&&g(p.specularColorMap.channel),specularIntensityMapUv:Ot&&g(p.specularIntensityMap.channel),transmissionMapUv:Bt&&g(p.transmissionMap.channel),thicknessMapUv:ve&&g(p.thicknessMap.channel),alphaMapUv:jt&&g(p.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(T||I),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!y.attributes.uv&&(j||jt),fog:!!b,useFog:p.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||y.attributes.normal===void 0&&T===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:x.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:S,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&f.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:j&&p.map.isVideoTexture===!0&&ae.getTransfer(p.map.colorSpace)===ce,decodeVideoTextureEmissive:H&&p.emissiveMap.isVideoTexture===!0&&ae.getTransfer(p.emissiveMap.colorSpace)===ce,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===se,flipSided:p.side===cn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:nn&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nn&&p.extensions.multiDraw===!0||W)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe},getProgramCacheKey:function(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let f in p.defines)v.push(f),v.push(p.defines[f]);return p.isRawShaderMaterial===!1&&((function(f,_){f.push(_.precision),f.push(_.outputColorSpace),f.push(_.envMapMode),f.push(_.envMapCubeUVHeight),f.push(_.mapUv),f.push(_.alphaMapUv),f.push(_.lightMapUv),f.push(_.aoMapUv),f.push(_.bumpMapUv),f.push(_.normalMapUv),f.push(_.displacementMapUv),f.push(_.emissiveMapUv),f.push(_.metalnessMapUv),f.push(_.roughnessMapUv),f.push(_.anisotropyMapUv),f.push(_.clearcoatMapUv),f.push(_.clearcoatNormalMapUv),f.push(_.clearcoatRoughnessMapUv),f.push(_.iridescenceMapUv),f.push(_.iridescenceThicknessMapUv),f.push(_.sheenColorMapUv),f.push(_.sheenRoughnessMapUv),f.push(_.specularMapUv),f.push(_.specularColorMapUv),f.push(_.specularIntensityMapUv),f.push(_.transmissionMapUv),f.push(_.thicknessMapUv),f.push(_.combine),f.push(_.fogExp2),f.push(_.sizeAttenuation),f.push(_.morphTargetsCount),f.push(_.morphAttributeCount),f.push(_.numDirLights),f.push(_.numPointLights),f.push(_.numSpotLights),f.push(_.numSpotLightMaps),f.push(_.numHemiLights),f.push(_.numRectAreaLights),f.push(_.numDirLightShadows),f.push(_.numPointLightShadows),f.push(_.numSpotLightShadows),f.push(_.numSpotLightShadowsWithMaps),f.push(_.numLightProbes),f.push(_.shadowMapType),f.push(_.toneMapping),f.push(_.numClippingPlanes),f.push(_.numClipIntersection),f.push(_.depthPacking)})(v,p),(function(f,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),f.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),f.push(a.mask)})(v,p),v.push(i.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()},getUniforms:function(p){let v=m[p.type],f;if(v){let _=ui[v];f=fd.clone(_.uniforms)}else f=p.uniforms;return f},acquireProgram:function(p,v){let f=h.get(v);return f!==void 0?++f.usedTimes:(f=new yf(i,v,p,r),c.push(f),h.set(v,f)),f},releaseProgram:function(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:c,dispose:function(){o.dispose()}}}function bf(){let i=new WeakMap;return{has:function(t){return i.has(t)},get:function(t){let e=i.get(t);return e===void 0&&(e={},i.set(t,e)),e},remove:function(t){i.delete(t)},update:function(t,e,n){i.get(t)[e]=n},dispose:function(){i=new WeakMap}}}function Sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ud(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fd(){let i=[],t=0,e=[],n=[],r=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,d){let m=i[t];return m===void 0?(m={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:d},i[t]=m):(m.id=o.id,m.object=o,m.geometry=l,m.material=c,m.materialVariant=s(o),m.groupOrder=h,m.renderOrder=o.renderOrder,m.z=u,m.group=d),t++,m}return{opaque:e,transmissive:n,transparent:r,init:function(){t=0,e.length=0,n.length=0,r.length=0},push:function(o,l,c,h,u,d){let m=a(o,l,c,h,u,d);c.transmission>0?n.push(m):c.transparent===!0?r.push(m):e.push(m)},unshift:function(o,l,c,h,u,d){let m=a(o,l,c,h,u,d);c.transmission>0?n.unshift(m):c.transparent===!0?r.unshift(m):e.unshift(m)},finish:function(){for(let o=t,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){e.length>1&&e.sort(o||Sf),n.length>1&&n.sort(l||Ud),r.length>1&&r.sort(l||Ud)}}}function Tf(){let i=new WeakMap;return{get:function(t,e){let n=i.get(t),r;return n===void 0?(r=new Fd,i.set(t,[r])):e>=n.length?(r=new Fd,n.push(r)):r=n[e],r},dispose:function(){i=new WeakMap}}}function Ef(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Vt};break;case"SpotLight":e={position:new D,direction:new D,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new D,halfWidth:new D,halfHeight:new D}}return i[t.id]=e,e}}}var wf=0;function Af(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rf(i){let t=new Ef,e=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new D);let r=new D,s=new Qt,a=new Qt;return{setup:function(o){let l=0,c=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let u=0,d=0,m=0,g=0,p=0,v=0,f=0,_=0,x=0,b=0,y=0;o.sort(Af);for(let N=0,B=o.length;N<B;N++){let A=o[N],G=A.color,P=A.intensity,R=A.distance,F=null;if(A.shadow&&A.shadow.map&&(F=A.shadow.map.texture.format===fs?A.shadow.map.texture:A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)l+=G.r*P,c+=G.g*P,h+=G.b*P;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],P);y++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let J=A.shadow,V=e.get(A);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[u]=V,n.directionalShadowMap[u]=F,n.directionalShadowMatrix[u]=A.shadow.matrix,v++}n.directional[u]=k,u++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(G).multiplyScalar(P),k.distance=R,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[m]=k;let J=A.shadow;if(A.map&&(n.spotLightMap[x]=A.map,x++,J.updateMatrices(A),A.castShadow&&b++),n.spotLightMatrix[m]=J.matrix,A.castShadow){let V=e.get(A);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[m]=V,n.spotShadowMap[m]=F,_++}m++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(G).multiplyScalar(P),k.halfWidth.set(.5*A.width,0,0),k.halfHeight.set(0,.5*A.height,0),n.rectArea[g]=k,g++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let J=A.shadow,V=e.get(A);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[d]=V,n.pointShadowMap[d]=F,n.pointShadowMatrix[d]=A.shadow.matrix,f++}n.point[d]=k,d++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(P),k.groundColor.copy(A.groundColor).multiplyScalar(P),n.hemi[p]=k,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let E=n.hash;E.directionalLength===u&&E.pointLength===d&&E.spotLength===m&&E.rectAreaLength===g&&E.hemiLength===p&&E.numDirectionalShadows===v&&E.numPointShadows===f&&E.numSpotShadows===_&&E.numSpotMaps===x&&E.numLightProbes===y||(n.directional.length=u,n.spot.length=m,n.rectArea.length=g,n.point.length=d,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=f,n.pointShadowMap.length=f,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=f,n.spotLightMatrix.length=_+x-b,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=y,E.directionalLength=u,E.pointLength=d,E.spotLength=m,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=v,E.numPointShadows=f,E.numSpotShadows=_,E.numSpotMaps=x,E.numLightProbes=y,n.version=wf++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,m=0,g=l.matrixWorldInverse;for(let p=0,v=o.length;p<v;p++){let f=o[p];if(f.isDirectionalLight){let _=n.directional[c];_.direction.setFromMatrixPosition(f.matrixWorld),r.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),c++}else if(f.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(f.matrixWorld),r.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),u++}else if(f.isRectAreaLight){let _=n.rectArea[d];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(f.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(.5*f.width,0,0),_.halfHeight.set(0,.5*f.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(f.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),h++}else if(f.isHemisphereLight){let _=n.hemi[m];_.direction.setFromMatrixPosition(f.matrixWorld),_.direction.transformDirection(g),m++}}},state:n}}function Od(i){let t=new Rf(i),e=[],n=[],r={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,e.length=0,n.length=0},state:r,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){n.push(s)}}}function Cf(i){let t=new WeakMap;return{get:function(e,n=0){let r=t.get(e),s;return r===void 0?(s=new Od(i),t.set(e,[s])):n>=r.length?(s=new Od(i),r.push(s)):s=r[n],s},dispose:function(){t=new WeakMap}}}var Pf=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],If=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Bd=new Qt,ba=new D,Sh=new D;function Lf(i,t,e){let n=new Xi,r=new mt,s=new mt,a=new Me,o=new To,l=new Eo,c={},h=e.maxTextureSize,u={[hs]:cn,[cn]:hs,[se]:se},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:`void main() {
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
}`}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new ie;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Gt(g,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let f=this.type;function _(E,N){let B=t.update(p);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new En(r.x,r.y,{format:fs,type:ci})),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(N,null,B,d,p,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(N,null,B,m,p,null)}function x(E,N,B,A){let G=null,P=B.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)G=P;else if(G=B.isPointLight===!0?l:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let R=G.uuid,F=N.uuid,k=c[R];k===void 0&&(k={},c[R]=k);let J=k[F];J===void 0&&(J=G.clone(),k[F]=J,N.addEventListener("dispose",y)),G=J}return G.visible=N.visible,G.wireframe=N.wireframe,G.side=A===cs?N.shadowSide!==null?N.shadowSide:N.side:N.shadowSide!==null?N.shadowSide:u[N.side],G.alphaMap=N.alphaMap,G.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,G.map=N.map,G.clipShadows=N.clipShadows,G.clippingPlanes=N.clippingPlanes,G.clipIntersection=N.clipIntersection,G.displacementMap=N.displacementMap,G.displacementScale=N.displacementScale,G.displacementBias=N.displacementBias,G.wireframeLinewidth=N.wireframeLinewidth,G.linewidth=N.linewidth,B.isPointLight===!0&&G.isMeshDistanceMaterial===!0&&(i.properties.get(G).light=B),G}function b(E,N,B,A,G){if(E.visible===!1)return;if(E.layers.test(N.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&G===cs)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,E.matrixWorld);let R=t.update(E),F=E.material;if(Array.isArray(F)){let k=R.groups;for(let J=0,V=k.length;J<V;J++){let S=k[J],U=F[S.materialIndex];if(U&&U.visible){let K=x(E,U,A,G);E.onBeforeShadow(i,E,N,B,R,K,S),i.renderBufferDirect(B,null,R,K,E,S),E.onAfterShadow(i,E,N,B,R,K,S)}}}else if(F.visible){let k=x(E,F,A,G);E.onBeforeShadow(i,E,N,B,R,k,null),i.renderBufferDirect(B,null,R,k,E,null),E.onAfterShadow(i,E,N,B,R,k,null)}}let P=E.children;for(let R=0,F=P.length;R<F;R++)b(P[R],N,B,A,G)}function y(E){E.target.removeEventListener("dispose",y);for(let N in c){let B=c[N],A=E.target.uuid;A in B&&(B[A].dispose(),delete B[A])}}this.render=function(E,N,B){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===zo&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ma);let A=i.getRenderTarget(),G=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),R=i.state;R.setBlending(li),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let F=f!==this.type;F&&N.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(J=>J.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,J=E.length;k<J;k++){let V=E[k],S=V.shadow;if(S===void 0){Ft("WebGLShadowMap:",V,"has no shadow.");continue}if(S.autoUpdate===!1&&S.needsUpdate===!1)continue;r.copy(S.mapSize);let U=S.getFrameExtents();r.multiply(U),s.copy(S.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/U.x),r.x=s.x*U.x,S.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/U.y),r.y=s.y*U.y,S.mapSize.y=s.y));let K=i.state.buffers.depth.getReversed();if(S.camera._reversedDepth=K,S.map===null||F===!0){if(S.map!==null&&(S.map.depthTexture!==null&&(S.map.depthTexture.dispose(),S.map.depthTexture=null),S.map.dispose()),this.type===cs){if(V.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}S.map=new En(r.x,r.y,{format:fs,type:ci,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),S.map.texture.name=V.name+".shadowMap",S.map.depthTexture=new ji(r.x,r.y,Bn),S.map.depthTexture.name=V.name+".shadowMapDepth",S.map.depthTexture.format=tr,S.map.depthTexture.compareFunction=null,S.map.depthTexture.minFilter=on,S.map.depthTexture.magFilter=on}else V.isPointLight?(S.map=new rl(r.x),S.map.depthTexture=new oo(r.x,Pi)):(S.map=new En(r.x,r.y),S.map.depthTexture=new ji(r.x,r.y,Pi)),S.map.depthTexture.name=V.name+".shadowMap",S.map.depthTexture.format=tr,this.type===ma?(S.map.depthTexture.compareFunction=K?tl:Qo,S.map.depthTexture.minFilter=Ye,S.map.depthTexture.magFilter=Ye):(S.map.depthTexture.compareFunction=null,S.map.depthTexture.minFilter=on,S.map.depthTexture.magFilter=on);S.camera.updateProjectionMatrix()}let $=S.map.isWebGLCubeRenderTarget?6:1;for(let W=0;W<$;W++){if(S.map.isWebGLCubeRenderTarget)i.setRenderTarget(S.map,W),i.clear();else{W===0&&(i.setRenderTarget(S.map),i.clear());let j=S.getViewport(W);a.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),R.viewport(a)}if(V.isPointLight){let j=S.camera,q=S.matrix,X=V.distance||j.far;X!==j.far&&(j.far=X,j.updateProjectionMatrix()),ba.setFromMatrixPosition(V.matrixWorld),j.position.copy(ba),Sh.copy(j.position),Sh.add(Pf[W]),j.up.copy(If[W]),j.lookAt(Sh),j.updateMatrixWorld(),q.makeTranslation(-ba.x,-ba.y,-ba.z),Bd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),S._frustum.setFromProjectionMatrix(Bd,j.coordinateSystem,j.reversedDepth)}else S.updateMatrices(V);n=S.getFrustum(),b(N,B,S.camera,V,this.type)}S.isPointLightShadow!==!0&&this.type===cs&&_(S,B),S.needsUpdate=!1}f=this.type,v.needsUpdate=!1,i.setRenderTarget(A,G,P)}}function Df(i,t){let e=new function(){let M=!1,I=new Me,Y=null,Z=new Me(0,0,0,0);return{setMask:function(st){Y===st||M||(i.colorMask(st,st,st,st),Y=st)},setLocked:function(st){M=st},setClear:function(st,lt,rt,ut,ct){ct===!0&&(st*=ut,lt*=ut,rt*=ut),I.set(st,lt,rt,ut),Z.equals(I)===!1&&(i.clearColor(st,lt,rt,ut),Z.copy(I))},reset:function(){M=!1,Y=null,Z.set(-1,0,0,0)}}},n=new function(){let M=!1,I=!1,Y=null,Z=null,st=null;return{setReversed:function(lt){if(I!==lt){let rt=t.get("EXT_clip_control");lt?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),I=lt;let ut=st;st=null,this.setClear(ut)}},getReversed:function(){return I},setTest:function(lt){lt?X(i.DEPTH_TEST):C(i.DEPTH_TEST)},setMask:function(lt){Y===lt||M||(i.depthMask(lt),Y=lt)},setFunc:function(lt){if(I&&(lt=hd[lt]),Z!==lt){switch(lt){case mc:i.depthFunc(i.NEVER);break;case fc:i.depthFunc(i.ALWAYS);break;case gc:i.depthFunc(i.LESS);break;case Go:i.depthFunc(i.LEQUAL);break;case _c:i.depthFunc(i.EQUAL);break;case vc:i.depthFunc(i.GEQUAL);break;case yc:i.depthFunc(i.GREATER);break;case xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=lt}},setLocked:function(lt){M=lt},setClear:function(lt){st!==lt&&(st=lt,I&&(lt=1-lt),i.clearDepth(lt))},reset:function(){M=!1,Y=null,Z=null,st=null,I=!1}}},r=new function(){let M=!1,I=null,Y=null,Z=null,st=null,lt=null,rt=null,ut=null,ct=null;return{setTest:function(dt){M||(dt?X(i.STENCIL_TEST):C(i.STENCIL_TEST))},setMask:function(dt){I===dt||M||(i.stencilMask(dt),I=dt)},setFunc:function(dt,ht,ft){Y===dt&&Z===ht&&st===ft||(i.stencilFunc(dt,ht,ft),Y=dt,Z=ht,st=ft)},setOp:function(dt,ht,ft){lt===dt&&rt===ht&&ut===ft||(i.stencilOp(dt,ht,ft),lt=dt,rt=ht,ut=ft)},setLocked:function(dt){M=dt},setClear:function(dt){ct!==dt&&(i.clearStencil(dt),ct=dt)},reset:function(){M=!1,I=null,Y=null,Z=null,st=null,lt=null,rt=null,ut=null,ct=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,m=null,g=null,p=null,v=null,f=null,_=null,x=null,b=new Vt(0,0,0),y=0,E=!1,N=null,B=null,A=null,G=null,P=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(J)[1]),F=k>=1):J.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),F=k>=2);let V=null,S={},U=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),$=new Me().fromArray(U),W=new Me().fromArray(K);function j(M,I,Y,Z){let st=new Uint8Array(4),lt=i.createTexture();i.bindTexture(M,lt),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rt=0;rt<Y;rt++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(I,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(I+rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return lt}let q={};function X(M){o[M]!==!0&&(i.enable(M),o[M]=!0)}function C(M){o[M]!==!1&&(i.disable(M),o[M]=!1)}q[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),r.setClear(0),X(i.DEPTH_TEST),n.setFunc(Go),w(!1),H(hc),X(i.CULL_FACE),T(li);let Q={[us]:i.FUNC_ADD,[Ru]:i.FUNC_SUBTRACT,[Cu]:i.FUNC_REVERSE_SUBTRACT};Q[Pu]=i.MIN,Q[Iu]=i.MAX;let nt={[Lu]:i.ZERO,[Du]:i.ONE,[Nu]:i.SRC_COLOR,[Fu]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[Ou]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[ju]:i.ONE_MINUS_CONSTANT_ALPHA};function T(M,I,Y,Z,st,lt,rt,ut,ct,dt){if(M!==li){if(d===!1&&(X(i.BLEND),d=!0),M===Au)st=st||I,lt=lt||Y,rt=rt||Z,I===g&&st===f||(i.blendEquationSeparate(Q[I],Q[st]),g=I,f=st),Y===p&&Z===v&&lt===_&&rt===x||(i.blendFuncSeparate(nt[Y],nt[Z],nt[lt],nt[rt]),p=Y,v=Z,_=lt,x=rt),ut.equals(b)!==!1&&ct===y||(i.blendColor(ut.r,ut.g,ut.b,ct),b.copy(ut),y=ct),m=M,E=!1;else if(M!==m||dt!==E){if(g===us&&f===us||(i.blendEquation(i.FUNC_ADD),g=us,f=us),dt)switch(M){case fa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uc:i.blendFunc(i.ONE,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",M)}else switch(M){case fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",M)}p=null,v=null,_=null,x=null,b.set(0,0,0),y=0,m=M,E=dt}}else d===!0&&(C(i.BLEND),d=!1)}function w(M){N!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),N=M)}function H(M){M!==Eu?(X(i.CULL_FACE),M!==B&&(M===hc?i.cullFace(i.BACK):M===wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):C(i.CULL_FACE),B=M}function z(M,I,Y){M?(X(i.POLYGON_OFFSET_FILL),G===I&&P===Y||(G=I,P=Y,n.getReversed()&&(I=-I),i.polygonOffset(I,Y))):C(i.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:r},enable:X,disable:C,bindFramebuffer:function(M,I){return l[M]!==I&&(i.bindFramebuffer(M,I),l[M]=I,M===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=I),M===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(M,I){let Y=h,Z=!1;if(M){Y=c.get(I),Y===void 0&&(Y=[],c.set(I,Y));let st=M.textures;if(Y.length!==st.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,rt=st.length;lt<rt;lt++)Y[lt]=i.COLOR_ATTACHMENT0+lt;Y.length=st.length,Z=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Z=!0);Z&&i.drawBuffers(Y)},useProgram:function(M){return u!==M&&(i.useProgram(M),u=M,!0)},setBlending:T,setMaterial:function(M,I){M.side===se?C(i.CULL_FACE):X(i.CULL_FACE);let Y=M.side===cn;I&&(Y=!Y),w(Y),M.blending===fa&&M.transparent===!1?T(li):T(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),n.setFunc(M.depthFunc),n.setTest(M.depthTest),n.setMask(M.depthWrite),e.setMask(M.colorWrite);let Z=M.stencilWrite;r.setTest(Z),Z&&(r.setMask(M.stencilWriteMask),r.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),r.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),z(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):C(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:H,setLineWidth:function(M){M!==A&&(F&&i.lineWidth(M),A=M)},setPolygonOffset:z,setScissorTest:function(M){M?X(i.SCISSOR_TEST):C(i.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=i.TEXTURE0+R-1),V!==M&&(i.activeTexture(M),V=M)},bindTexture:function(M,I,Y){Y===void 0&&(Y=V===null?i.TEXTURE0+R-1:V);let Z=S[Y];Z===void 0&&(Z={type:void 0,texture:void 0},S[Y]=Z),Z.type===M&&Z.texture===I||(V!==Y&&(i.activeTexture(Y),V=Y),i.bindTexture(M,I||q[M]),Z.type=M,Z.texture=I)},unbindTexture:function(){let M=S[V];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(M){Ut("WebGLState:",M)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(M){Ut("WebGLState:",M)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(M){Ut("WebGLState:",M)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(M){Ut("WebGLState:",M)}},updateUBOMapping:function(M,I){let Y=a.get(I);Y===void 0&&(Y=new WeakMap,a.set(I,Y));let Z=Y.get(M);Z===void 0&&(Z=i.getUniformBlockIndex(I,M.name),Y.set(M,Z))},uniformBlockBinding:function(M,I){let Y=a.get(I).get(M);s.get(I)!==Y&&(i.uniformBlockBinding(I,Y,M.__bindingPointIndex),s.set(I,Y))},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(M){Ut("WebGLState:",M)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(M){Ut("WebGLState:",M)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(M){Ut("WebGLState:",M)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(M){Ut("WebGLState:",M)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(M){Ut("WebGLState:",M)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(M){Ut("WebGLState:",M)}},scissor:function(M){$.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),$.copy(M))},viewport:function(M){W.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),W.copy(M))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},V=null,S={},l={},c=new WeakMap,h=[],u=null,d=!1,m=null,g=null,p=null,v=null,f=null,_=null,x=null,b=new Vt(0,0,0),y=0,E=!1,N=null,B=null,A=null,G=null,P=null,$.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),e.reset(),n.reset(),r.reset()}}}function Nf(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,w){return m?new OffscreenCanvas(T,w):Xs("canvas")}function p(T,w,H){let z=1,M=nt(T);if((M.width>H||M.height>H)&&(z=H/Math.max(M.width,M.height)),z<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let I=Math.floor(z*M.width),Y=Math.floor(z*M.height);u===void 0&&(u=g(I,Y));let Z=w?g(I,Y):u;return Z.width=I,Z.height=Y,Z.getContext("2d").drawImage(T,0,0,I,Y),Ft("WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+I+"x"+Y+")."),Z}return"data"in T&&Ft("WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),T}return T}function v(T){return T.generateMipmaps}function f(T){i.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(T,w,H,z,M=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let I=w;if(w===i.RED&&(H===i.FLOAT&&(I=i.R32F),H===i.HALF_FLOAT&&(I=i.R16F),H===i.UNSIGNED_BYTE&&(I=i.R8)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(I=i.R8UI),H===i.UNSIGNED_SHORT&&(I=i.R16UI),H===i.UNSIGNED_INT&&(I=i.R32UI),H===i.BYTE&&(I=i.R8I),H===i.SHORT&&(I=i.R16I),H===i.INT&&(I=i.R32I)),w===i.RG&&(H===i.FLOAT&&(I=i.RG32F),H===i.HALF_FLOAT&&(I=i.RG16F),H===i.UNSIGNED_BYTE&&(I=i.RG8)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(I=i.RG8UI),H===i.UNSIGNED_SHORT&&(I=i.RG16UI),H===i.UNSIGNED_INT&&(I=i.RG32UI),H===i.BYTE&&(I=i.RG8I),H===i.SHORT&&(I=i.RG16I),H===i.INT&&(I=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(I=i.RGB8UI),H===i.UNSIGNED_SHORT&&(I=i.RGB16UI),H===i.UNSIGNED_INT&&(I=i.RGB32UI),H===i.BYTE&&(I=i.RGB8I),H===i.SHORT&&(I=i.RGB16I),H===i.INT&&(I=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),H===i.UNSIGNED_INT&&(I=i.RGBA32UI),H===i.BYTE&&(I=i.RGBA8I),H===i.SHORT&&(I=i.RGBA16I),H===i.INT&&(I=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(I=i.R11F_G11F_B10F)),w===i.RGBA){let Y=M?Ws:ae.getTransfer(z);H===i.FLOAT&&(I=i.RGBA32F),H===i.HALF_FLOAT&&(I=i.RGBA16F),H===i.UNSIGNED_BYTE&&(I=Y===ce?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return I!==i.R16F&&I!==i.R32F&&I!==i.RG16F&&I!==i.RG32F&&I!==i.RGBA16F&&I!==i.RGBA32F||t.get("EXT_color_buffer_float"),I}function b(T,w){let H;return T?w===null||w===Pi||w===ms?H=i.DEPTH24_STENCIL8:w===Bn?H=i.DEPTH32F_STENCIL8:w===ps&&(H=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Pi||w===ms?H=i.DEPTH_COMPONENT24:w===Bn?H=i.DEPTH_COMPONENT32F:w===ps&&(H=i.DEPTH_COMPONENT16),H}function y(T,w){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==on&&T.minFilter!==Ye?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function E(T){let w=T.target;w.removeEventListener("dispose",E),(function(H){let z=n.get(H);if(z.__webglInit===void 0)return;let M=H.source,I=d.get(M);if(I){let Y=I[z.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&B(H),Object.keys(I).length===0&&d.delete(M)}n.remove(H)})(w),w.isVideoTexture&&h.delete(w)}function N(T){let w=T.target;w.removeEventListener("dispose",N),(function(H){let z=n.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),n.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(z.__webglFramebuffer[I]))for(let Y=0;Y<z.__webglFramebuffer[I].length;Y++)i.deleteFramebuffer(z.__webglFramebuffer[I][Y]);else i.deleteFramebuffer(z.__webglFramebuffer[I]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[I])}else{if(Array.isArray(z.__webglFramebuffer))for(let I=0;I<z.__webglFramebuffer.length;I++)i.deleteFramebuffer(z.__webglFramebuffer[I]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let I=0;I<z.__webglColorRenderbuffer.length;I++)z.__webglColorRenderbuffer[I]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[I]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let M=H.textures;for(let I=0,Y=M.length;I<Y;I++){let Z=n.get(M[I]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(M[I])}n.remove(H)})(w)}function B(T){let w=n.get(T);i.deleteTexture(w.__webglTexture);let H=T.source;delete d.get(H)[w.__cacheKey],a.memory.textures--}let A=0;function G(T,w){let H=n.get(T);if(T.isVideoTexture&&(function(z){let M=a.render.frame;h.get(z)!==M&&(h.set(z,M),z.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){let z=T.image;if(z===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void S(H,T,w);Ft("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}let P={[tn]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},R={[on]:i.NEAREST,[Ju]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Ho]:i.LINEAR_MIPMAP_NEAREST,[yr]:i.LINEAR_MIPMAP_LINEAR},F={[ed]:i.NEVER,[ad]:i.ALWAYS,[nd]:i.LESS,[Qo]:i.LEQUAL,[id]:i.EQUAL,[tl]:i.GEQUAL,[rd]:i.GREATER,[sd]:i.NOTEQUAL};function k(T,w){if(w.type!==Bn||t.has("OES_texture_float_linear")!==!1||w.magFilter!==Ye&&w.magFilter!==Ho&&w.magFilter!==va&&w.magFilter!==yr&&w.minFilter!==Ye&&w.minFilter!==Ho&&w.minFilter!==va&&w.minFilter!==yr||Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,P[w.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,P[w.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,P[w.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,R[w.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,R[w.minFilter]),w.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,F[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==va&&w.minFilter!==yr||w.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function J(T,w){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",E));let z=w.source,M=d.get(z);M===void 0&&(M={},d.set(z,M));let I=(function(Y){let Z=[];return Z.push(Y.wrapS),Z.push(Y.wrapT),Z.push(Y.wrapR||0),Z.push(Y.magFilter),Z.push(Y.minFilter),Z.push(Y.anisotropy),Z.push(Y.internalFormat),Z.push(Y.format),Z.push(Y.type),Z.push(Y.generateMipmaps),Z.push(Y.premultiplyAlpha),Z.push(Y.flipY),Z.push(Y.unpackAlignment),Z.push(Y.colorSpace),Z.join()})(w);if(I!==T.__cacheKey){M[I]===void 0&&(M[I]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),M[I].usedTimes++;let Y=M[T.__cacheKey];Y!==void 0&&(M[T.__cacheKey].usedTimes--,Y.usedTimes===0&&B(w)),T.__cacheKey=I,T.__webglTexture=M[I].texture}return H}function V(T,w,H){return Math.floor(Math.floor(T/H)/w)}function S(T,w,H){let z=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(z=i.TEXTURE_3D);let M=J(T,w),I=w.source;e.bindTexture(z,T.__webglTexture,i.TEXTURE0+H);let Y=n.get(I);if(I.version!==Y.__version||M===!0){e.activeTexture(i.TEXTURE0+H);let Z=ae.getPrimaries(ae.workingColorSpace),st=w.colorSpace===Ii?null:ae.getPrimaries(w.colorSpace),lt=w.colorSpace===Ii||Z===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let rt=p(w.image,!1,r.maxTextureSize);rt=Q(w,rt);let ut=s.convert(w.format,w.colorSpace),ct=s.convert(w.type),dt,ht=x(w.internalFormat,ut,ct,w.colorSpace,w.isVideoTexture);k(z,w);let ft=w.mipmaps,Lt=w.isVideoTexture!==!0,At=Y.__version===void 0||M===!0,Nt=I.dataReady,Jt=y(w,rt);if(w.isDepthTexture)ht=b(w.format===xr,w.type),At&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,ht,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,ht,rt.width,rt.height,0,ut,ct,null));else if(w.isDataTexture)if(ft.length>0){Lt&&At&&e.texStorage2D(i.TEXTURE_2D,Jt,ht,ft[0].width,ft[0].height);for(let St=0,Ot=ft.length;St<Ot;St++)dt=ft[St],Lt?Nt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,dt.width,dt.height,ut,ct,dt.data):e.texImage2D(i.TEXTURE_2D,St,ht,dt.width,dt.height,0,ut,ct,dt.data);w.generateMipmaps=!1}else Lt?(At&&e.texStorage2D(i.TEXTURE_2D,Jt,ht,rt.width,rt.height),Nt&&(function(St,Ot,Bt,ve){let bt=St.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot.width,Ot.height,Bt,ve,Ot.data);else{bt.sort((Ve,pe)=>Ve.start-pe.start);let jt=0;for(let Ve=1;Ve<bt.length;Ve++){let pe=bt[jt],fe=bt[Ve],kn=pe.start+pe.count,et=V(fe.start,Ot.width,4),gi=V(pe.start,Ot.width,4);fe.start<=kn+1&&et===gi&&V(fe.start+fe.count-1,Ot.width,4)===et?pe.count=Math.max(pe.count,fe.start+fe.count-pe.start):(++jt,bt[jt]=fe)}bt.length=jt+1;let qt=i.getParameter(i.UNPACK_ROW_LENGTH),yn=i.getParameter(i.UNPACK_SKIP_PIXELS),nn=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,Ot.width);for(let Ve=0,pe=bt.length;Ve<pe;Ve++){let fe=bt[Ve],kn=Math.floor(fe.start/4),et=Math.ceil(fe.count/4),gi=kn%Ot.width,Ni=Math.floor(kn/Ot.width),ye=et;i.pixelStorei(i.UNPACK_SKIP_PIXELS,gi),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ni),e.texSubImage2D(i.TEXTURE_2D,0,gi,Ni,ye,1,Bt,ve,Ot.data)}St.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,qt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,yn),i.pixelStorei(i.UNPACK_SKIP_ROWS,nn)}})(w,rt,ut,ct)):e.texImage2D(i.TEXTURE_2D,0,ht,rt.width,rt.height,0,ut,ct,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Lt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,ht,ft[0].width,ft[0].height,rt.depth);for(let St=0,Ot=ft.length;St<Ot;St++)if(dt=ft[St],w.format!==Kn)if(ut!==null)if(Lt){if(Nt)if(w.layerUpdates.size>0){let Bt=_h(dt.width,dt.height,w.format,w.type);for(let ve of w.layerUpdates){let bt=dt.data.subarray(ve*Bt/dt.data.BYTES_PER_ELEMENT,(ve+1)*Bt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,ve,dt.width,dt.height,1,ut,bt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,dt.width,dt.height,rt.depth,ut,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,ht,dt.width,dt.height,rt.depth,0,dt.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,dt.width,dt.height,rt.depth,ut,ct,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,ht,dt.width,dt.height,rt.depth,0,ut,ct,dt.data)}else{Lt&&At&&e.texStorage2D(i.TEXTURE_2D,Jt,ht,ft[0].width,ft[0].height);for(let St=0,Ot=ft.length;St<Ot;St++)dt=ft[St],w.format!==Kn?ut!==null?Lt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,dt.width,dt.height,ut,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,St,ht,dt.width,dt.height,0,dt.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?Nt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,dt.width,dt.height,ut,ct,dt.data):e.texImage2D(i.TEXTURE_2D,St,ht,dt.width,dt.height,0,ut,ct,dt.data)}else if(w.isDataArrayTexture)if(Lt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,ht,rt.width,rt.height,rt.depth),Nt)if(w.layerUpdates.size>0){let St=_h(rt.width,rt.height,w.format,w.type);for(let Ot of w.layerUpdates){let Bt=rt.data.subarray(Ot*St/rt.data.BYTES_PER_ELEMENT,(Ot+1)*St/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,rt.width,rt.height,1,ut,ct,Bt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,ut,ct,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,rt.width,rt.height,rt.depth,0,ut,ct,rt.data);else if(w.isData3DTexture)Lt?(At&&e.texStorage3D(i.TEXTURE_3D,Jt,ht,rt.width,rt.height,rt.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,ut,ct,rt.data)):e.texImage3D(i.TEXTURE_3D,0,ht,rt.width,rt.height,rt.depth,0,ut,ct,rt.data);else if(w.isFramebufferTexture){if(At)if(Lt)e.texStorage2D(i.TEXTURE_2D,Jt,ht,rt.width,rt.height);else{let St=rt.width,Ot=rt.height;for(let Bt=0;Bt<Jt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,ht,St,Ot,0,ut,ct,null),St>>=1,Ot>>=1}}else if(ft.length>0){if(Lt&&At){let St=nt(ft[0]);e.texStorage2D(i.TEXTURE_2D,Jt,ht,St.width,St.height)}for(let St=0,Ot=ft.length;St<Ot;St++)dt=ft[St],Lt?Nt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,ut,ct,dt):e.texImage2D(i.TEXTURE_2D,St,ht,ut,ct,dt);w.generateMipmaps=!1}else if(Lt){if(At){let St=nt(rt);e.texStorage2D(i.TEXTURE_2D,Jt,ht,St.width,St.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,ct,rt)}else e.texImage2D(i.TEXTURE_2D,0,ht,ut,ct,rt);v(w)&&f(z),Y.__version=I.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function U(T,w,H,z,M,I){let Y=s.convert(H.format,H.colorSpace),Z=s.convert(H.type),st=x(H.internalFormat,Y,Z,H.colorSpace),lt=n.get(w),rt=n.get(H);if(rt.__renderTarget=w,!lt.__hasExternalTextures){let ut=Math.max(1,w.width>>I),ct=Math.max(1,w.height>>I);M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?e.texImage3D(M,I,st,ut,ct,w.depth,0,Y,Z,null):e.texImage2D(M,I,st,ut,ct,0,Y,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),C(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,M,rt.__webglTexture,0,X(w)):(M===i.TEXTURE_2D||M>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,M,rt.__webglTexture,I),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(T,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),w.depthBuffer){let z=w.depthTexture,M=z&&z.isDepthTexture?z.type:null,I=b(w.stencilBuffer,M),Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;C(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X(w),I,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,X(w),I,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,I,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,T)}else{let z=w.textures;for(let M=0;M<z.length;M++){let I=z[M],Y=s.convert(I.format,I.colorSpace),Z=s.convert(I.type),st=x(I.internalFormat,Y,Z,I.colorSpace);C(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X(w),st,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,X(w),st,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,st,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(T,w,H){let z=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let M=n.get(w.depthTexture);if(M.__renderTarget=w,M.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z){if(M.__webglInit===void 0&&(M.__webglInit=!0,w.depthTexture.addEventListener("dispose",E)),M.__webglTexture===void 0){M.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture),k(i.TEXTURE_CUBE_MAP,w.depthTexture);let lt=s.convert(w.depthTexture.format),rt=s.convert(w.depthTexture.type),ut;w.depthTexture.format===tr?ut=i.DEPTH_COMPONENT24:w.depthTexture.format===xr&&(ut=i.DEPTH24_STENCIL8);for(let ct=0;ct<6;ct++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ut,w.width,w.height,0,lt,rt,null)}}else G(w.depthTexture,0);let I=M.__webglTexture,Y=X(w),Z=z?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,st=w.depthTexture.format===xr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===tr)C(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Z,I,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,st,Z,I,0);else{if(w.depthTexture.format!==xr)throw new Error("Unknown depthTexture format");C(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Z,I,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,st,Z,I,0)}}function W(T){let w=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let z=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),z){let M=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,z.removeEventListener("dispose",M)};z.addEventListener("dispose",M),w.__depthDisposeCallback=M}w.__boundDepthTexture=z}if(T.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let z=0;z<6;z++)$(w.__webglFramebuffer[z],T,z);else{let z=T.texture.mipmaps;z&&z.length>0?$(w.__webglFramebuffer[0],T,0):$(w.__webglFramebuffer,T,0)}else if(H){w.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[z]),w.__webglDepthbuffer[z]===void 0)w.__webglDepthbuffer[z]=i.createRenderbuffer(),K(w.__webglDepthbuffer[z],T,!1);else{let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=w.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,I)}}else{let z=T.texture.mipmaps;if(z&&z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),K(w.__webglDepthbuffer,T,!1);else{let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,I)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}let j=[],q=[];function X(T){return Math.min(r.maxSamples,T.samples)}function C(T){let w=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Q(T,w){let H=T.colorSpace,z=T.format,M=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==pr&&H!==Ii&&(ae.getTransfer(H)===ce?z===Kn&&M===Pn||Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",H)),w}function nt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=A;return T>=r.maxTextures&&Ft("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),A+=1,T},this.resetTextureUnits=function(){A=0},this.setTexture2D=G,this.setTexture2DArray=function(T,w){let H=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version?S(H,T,w):(T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null),e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w))},this.setTexture3D=function(T,w){let H=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version?S(H,T,w):e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)},this.setTextureCube=function(T,w){let H=n.get(T);T.isCubeDepthTexture!==!0&&T.version>0&&H.__version!==T.version?(function(z,M,I){if(M.image.length!==6)return;let Y=J(z,M),Z=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+I);let st=n.get(Z);if(Z.version!==st.__version||Y===!0){e.activeTexture(i.TEXTURE0+I);let lt=ae.getPrimaries(ae.workingColorSpace),rt=M.colorSpace===Ii?null:ae.getPrimaries(M.colorSpace),ut=M.colorSpace===Ii||lt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let ct=M.isCompressedTexture||M.image[0].isCompressedTexture,dt=M.image[0]&&M.image[0].isDataTexture,ht=[];for(let bt=0;bt<6;bt++)ht[bt]=ct||dt?dt?M.image[bt].image:M.image[bt]:p(M.image[bt],!0,r.maxCubemapSize),ht[bt]=Q(M,ht[bt]);let ft=ht[0],Lt=s.convert(M.format,M.colorSpace),At=s.convert(M.type),Nt=x(M.internalFormat,Lt,At,M.colorSpace),Jt=M.isVideoTexture!==!0,St=st.__version===void 0||Y===!0,Ot=Z.dataReady,Bt,ve=y(M,ft);if(k(i.TEXTURE_CUBE_MAP,M),ct){Jt&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Nt,ft.width,ft.height);for(let bt=0;bt<6;bt++){Bt=ht[bt].mipmaps;for(let jt=0;jt<Bt.length;jt++){let qt=Bt[jt];M.format!==Kn?Lt!==null?Jt?Ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,qt.width,qt.height,Lt,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,Nt,qt.width,qt.height,0,qt.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,qt.width,qt.height,Lt,At,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,Nt,qt.width,qt.height,0,Lt,At,qt.data)}}}else{if(Bt=M.mipmaps,Jt&&St){Bt.length>0&&ve++;let bt=nt(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Nt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(dt){Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ht[bt].width,ht[bt].height,Lt,At,ht[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Nt,ht[bt].width,ht[bt].height,0,Lt,At,ht[bt].data);for(let jt=0;jt<Bt.length;jt++){let qt=Bt[jt].image[bt].image;Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,qt.width,qt.height,Lt,At,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,Nt,qt.width,qt.height,0,Lt,At,qt.data)}}else{Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Lt,At,ht[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Nt,Lt,At,ht[bt]);for(let jt=0;jt<Bt.length;jt++){let qt=Bt[jt];Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,Lt,At,qt.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,Nt,Lt,At,qt.image[bt])}}}v(M)&&f(i.TEXTURE_CUBE_MAP),st.__version=Z.version,M.onUpdate&&M.onUpdate(M)}z.__version=M.version})(H,T,w):e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)},this.rebindTextures=function(T,w,H){let z=n.get(T);w!==void 0&&U(z.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&W(T)},this.setupRenderTarget=function(T){let w=T.texture,H=n.get(T),z=n.get(w);T.addEventListener("dispose",N);let M=T.textures,I=T.isWebGLCubeRenderTarget===!0,Y=M.length>1;if(Y||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=w.version,a.memory.textures++),I){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let st=0;st<w.mipmaps.length;st++)H.__webglFramebuffer[Z][st]=i.createFramebuffer()}else H.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)H.__webglFramebuffer[Z]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Y)for(let Z=0,st=M.length;Z<st;Z++){let lt=n.get(M[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&C(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<M.length;Z++){let st=M[Z];H.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let lt=s.convert(st.format,st.colorSpace),rt=s.convert(st.type),ut=x(st.internalFormat,lt,rt,st.colorSpace,T.isXRRenderTarget===!0),ct=X(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,ut,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),K(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(I){e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),k(i.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps&&w.mipmaps.length>0)for(let st=0;st<w.mipmaps.length;st++)U(H.__webglFramebuffer[Z][st],T,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st);else U(H.__webglFramebuffer[Z],T,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);v(w)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Y){for(let Z=0,st=M.length;Z<st;Z++){let lt=M[Z],rt=n.get(lt),ut=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ut=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,rt.__webglTexture),k(ut,lt),U(H.__webglFramebuffer,T,lt,i.COLOR_ATTACHMENT0+Z,ut,0),v(lt)&&f(ut)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,z.__webglTexture),k(Z,w),w.mipmaps&&w.mipmaps.length>0)for(let st=0;st<w.mipmaps.length;st++)U(H.__webglFramebuffer[st],T,w,i.COLOR_ATTACHMENT0,Z,st);else U(H.__webglFramebuffer,T,w,i.COLOR_ATTACHMENT0,Z,0);v(w)&&f(Z),e.unbindTexture()}T.depthBuffer&&W(T)},this.updateRenderTargetMipmap=function(T){let w=T.textures;for(let H=0,z=w.length;H<z;H++){let M=w[H];if(v(M)){let I=_(T),Y=n.get(M).__webglTexture;e.bindTexture(I,Y),f(I),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(C(T)===!1){let w=T.textures,H=T.width,z=T.height,M=i.COLOR_BUFFER_BIT,I=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(T),Z=w.length>1;if(Z)for(let lt=0;lt<w.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer);let st=T.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let lt=0;lt<w.length;lt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(M|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(M|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[lt]);let rt=n.get(w[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,H,z,0,0,H,z,M,i.NEAREST),l===!0&&(j.length=0,q.length=0,j.push(i.COLOR_ATTACHMENT0+lt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(j.push(I),q.push(I),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<w.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[lt]);let rt=n.get(w[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let w=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=U,this.useMultisampledRTT=C,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Uf(i,t){return{convert:function(e,n=Ii){let r,s=ae.getTransfer(n);if(e===Pn)return i.UNSIGNED_BYTE;if(e===Xo)return i.UNSIGNED_SHORT_4_4_4_4;if(e===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(e===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(e===Ic)return i.UNSIGNED_INT_10F_11F_11F_REV;if(e===Rc)return i.BYTE;if(e===Cc)return i.SHORT;if(e===ps)return i.UNSIGNED_SHORT;if(e===Wo)return i.INT;if(e===Pi)return i.UNSIGNED_INT;if(e===Bn)return i.FLOAT;if(e===ci)return i.HALF_FLOAT;if(e===Ku)return i.ALPHA;if(e===$u)return i.RGB;if(e===Kn)return i.RGBA;if(e===tr)return i.DEPTH_COMPONENT;if(e===xr)return i.DEPTH_STENCIL;if(e===qo)return i.RED;if(e===Yo)return i.RED_INTEGER;if(e===fs)return i.RG;if(e===Lc)return i.RG_INTEGER;if(e===Dc)return i.RGBA_INTEGER;if(e===Zo||e===Jo||e===Ko||e===$o)if(s===ce){if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(e===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=t.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(e===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===Nc||e===Uc||e===Fc||e===Oc){if(r=t.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(e===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===Bc||e===zc||e===Gc||e===kc||e===Vc||e===Hc||e===Wc){if(r=t.get("WEBGL_compressed_texture_etc"),r===null)return null;if(e===Bc||e===zc)return s===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(e===Gc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(e===kc)return r.COMPRESSED_R11_EAC;if(e===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(e===Hc)return r.COMPRESSED_RG11_EAC;if(e===Wc)return r.COMPRESSED_SIGNED_RG11_EAC}if(e===Xc||e===jc||e===qc||e===Yc||e===Zc||e===Jc||e===Kc||e===$c||e===Qc||e===th||e===eh||e===nh||e===ih||e===rh){if(r=t.get("WEBGL_compressed_texture_astc"),r===null)return null;if(e===Xc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===jc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===qc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Yc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Zc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Jc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===Kc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===$c)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Qc)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===th)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===eh)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===nh)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===ih)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===rh)return s===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===sh||e===ah||e===oh){if(r=t.get("EXT_texture_compression_bptc"),r===null)return null;if(e===sh)return s===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===lh||e===ch||e===hh||e===uh){if(r=t.get("EXT_texture_compression_rgtc"),r===null)return null;if(e===lh)return r.COMPRESSED_RED_RGTC1_EXT;if(e===ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===hh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===ms?i.UNSIGNED_INT_24_8:i[e]!==void 0?i[e]:null}}}var Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qs(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Cn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends si{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,p=typeof XRWebGLBinding<"u",v=new Ih,f={},_=e.getContextAttributes(),x=null,b=null,y=[],E=[],N=new mt,B=null,A=new Qe;A.viewport=new Me;let G=new Qe;G.viewport=new Me;let P=[A,G],R=new Bo,F=null,k=null;function J(q){let X=E.indexOf(q.inputSource);if(X===-1)return;let C=y[X];C!==void 0&&(C.update(q.inputSource,q.frame,c||a),C.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",S);for(let q=0;q<y.length;q++){let X=E[q];X!==null&&(E[q]=null,y[q].disconnect(X))}F=null,k=null,v.reset();for(let q in f)delete f[q];t.setRenderTarget(x),m=null,d=null,u=null,r=null,b=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}function S(q){for(let X=0;X<q.removed.length;X++){let C=q.removed[X],Q=E.indexOf(C);Q>=0&&(E[Q]=null,y[Q].disconnect(C))}for(let X=0;X<q.added.length;X++){let C=q.added[X],Q=E.indexOf(C);if(Q===-1){for(let T=0;T<y.length;T++){if(T>=E.length){E.push(C),Q=T;break}if(E[T]===null){E[T]=C,Q=T;break}}if(Q===-1)break}let nt=y[Q];nt&&nt.connect(C)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let X=y[q];return X===void 0&&(X=new ts,y[q]=X),X.getTargetRaySpace()},this.getControllerGrip=function(q){let X=y[q];return X===void 0&&(X=new ts,y[q]=X),X.getGripSpace()},this.getHand=function(q){let X=y[q];return X===void 0&&(X=new ts,y[q]=X),X.getHandSpace()},this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(x=t.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",V),r.addEventListener("inputsourceschange",S),_.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(N),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,C=null,Q=null;_.depth&&(Q=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=_.stencil?xr:tr,C=_.stencil?ms:Pi);let nt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(nt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new En(d.textureWidth,d.textureHeight,{format:Kn,type:Pn,depthTexture:new ji(d.textureWidth,d.textureHeight,C,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let X={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,X),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new En(m.framebufferWidth,m.framebufferHeight,{format:Kn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),j.setContext(r),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let U=new D,K=new D;function $(q,X){X===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(X.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let X=q.near,C=q.far;v.texture!==null&&(v.depthNear>0&&(X=v.depthNear),v.depthFar>0&&(C=v.depthFar)),R.near=G.near=A.near=X,R.far=G.far=A.far=C,F===R.near&&k===R.far||(r.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,k=R.far),R.layers.mask=6|q.layers.mask,A.layers.mask=-5&R.layers.mask,G.layers.mask=-3&R.layers.mask;let Q=q.parent,nt=R.cameras;$(R,Q);for(let T=0;T<nt.length;T++)$(nt[T],Q);nt.length===2?(function(T,w,H){U.setFromMatrixPosition(w.matrixWorld),K.setFromMatrixPosition(H.matrixWorld);let z=U.distanceTo(K),M=w.projectionMatrix.elements,I=H.projectionMatrix.elements,Y=M[14]/(M[10]-1),Z=M[14]/(M[10]+1),st=(M[9]+1)/M[5],lt=(M[9]-1)/M[5],rt=(M[8]-1)/M[0],ut=(I[8]+1)/I[0],ct=Y*rt,dt=Y*ut,ht=z/(-rt+ut),ft=ht*-rt;if(w.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(ft),T.translateZ(ht),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),M[10]===-1)T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let Lt=Y+ht,At=Z+ht,Nt=ct-ft,Jt=dt+(z-ft),St=st*Z/At*Lt,Ot=lt*Z/At*Lt;T.projectionMatrix.makePerspective(Nt,Jt,St,Ot,Lt,At),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}})(R,A,G):R.projectionMatrix.copy(A.projectionMatrix),(function(T,w,H){H===null?T.matrix.copy(w.matrixWorld):(T.matrix.copy(H.matrixWorld),T.matrix.invert(),T.matrix.multiply(w.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*Kr*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(q,R,Q)},this.getCamera=function(){return R},this.getFoveation=function(){if(d!==null||m!==null)return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)},this.getCameraTexture=function(q){return f[q]};let W=null,j=new zd;j.setAnimationLoop(function(q,X){if(h=X.getViewerPose(c||a),g=X,h!==null){let C=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let Q=!1;C.length!==R.cameras.length&&(R.cameras.length=0,Q=!0);for(let T=0;T<C.length;T++){let w=C[T],H=null;if(m!==null)H=m.getViewport(w);else{let M=u.getViewSubImage(d,w);H=M.viewport,T===0&&(t.setRenderTargetTextures(b,M.colorTexture,M.depthStencilTexture),t.setRenderTarget(b))}let z=P[T];z===void 0&&(z=new Qe,z.layers.enable(T),z.viewport=new Me,P[T]=z),z.matrix.fromArray(w.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(w.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(H.x,H.y,H.width,H.height),T===0&&(R.matrix.copy(z.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Q===!0&&R.cameras.push(z)}let nt=r.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&p){u=n.getBinding();let T=u.getDepthInformation(C[0]);T&&T.isValid&&T.texture&&v.init(T,r.renderState)}if(nt&&nt.includes("camera-access")&&p){t.state.unbindTexture(),u=n.getBinding();for(let T=0;T<C.length;T++){let w=C[T].camera;if(w){let H=f[w];H||(H=new Qs,f[w]=H);let z=u.getCameraImage(w);H.sourceTexture=z}}}}for(let C=0;C<y.length;C++){let Q=E[C],nt=y[C];Q!==null&&nt!==void 0&&nt.update(Q,X,c||a)}W&&W(q,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}),this.setAnimationLoop=function(q){W=q},this.dispose=function(){}}},Er=new _n,Ff=new Qt;function Of(i,t){function e(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,e(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,e(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,e(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===cn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,e(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===cn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,e(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,e(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,Er.copy(l),Er.x*=-1,Er.y*=-1,Er.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),r.envMapRotation.value.setFromMatrix4(Ff.makeRotationFromEuler(Er)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,fh(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial?n(r,s):s.isMeshLambertMaterial?(n(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s),s.envMap&&(r.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===cn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Bf(i,t,e,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,m,g){let p=u.value,v=d+"_"+m;if(g[v]===void 0)return g[v]=typeof p=="number"||typeof p=="boolean"?p:p.clone(),!0;{let f=g[v];if(typeof p=="number"||typeof p=="boolean"){if(f!==p)return g[v]=p,!0}else if(f.equals(p)===!1)return f.copy(p),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ft("WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=a.indexOf(d.__bindingPointIndex);a.splice(m,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let m=d.program;n.uniformBlockBinding(u,m)},update:function(u,d){let m=r[u.id];m===void 0&&((function(v){let f=v.uniforms,_=0,x=16;for(let y=0,E=f.length;y<E;y++){let N=Array.isArray(f[y])?f[y]:[f[y]];for(let B=0,A=N.length;B<A;B++){let G=N[B],P=Array.isArray(G.value)?G.value:[G.value];for(let R=0,F=P.length;R<F;R++){let k=c(P[R]),J=_%x,V=J%k.boundary,S=J+V;_+=V,S!==0&&x-S<k.storage&&(_+=x-S),G.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=k.storage}}}let b=_%x;b>0&&(_+=x-b),v.__size=_,v.__cache={}})(u),m=(function(v){let f=(function(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Ut("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=f;let _=i.createBuffer(),x=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,f,_),_})(u),r[u.id]=m,u.addEventListener("dispose",h));let g=d.program;n.updateUBOMapping(u,g);let p=t.render.frame;s[u.id]!==p&&((function(v){let f=r[v.id],_=v.uniforms,x=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,f);for(let b=0,y=_.length;b<y;b++){let E=Array.isArray(_[b])?_[b]:[_[b]];for(let N=0,B=E.length;N<B;N++){let A=E[N];if(l(A,b,N,x)===!0){let G=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],R=0;for(let F=0;F<P.length;F++){let k=P[F],J=c(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,G+R,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,R),R+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=p)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var zf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null,sl=class{constructor(t={}){let{canvas:e=od(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Pn}=t,g;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let p=m,v=new Set([Dc,Lc,Yo]),f=new Set([Pn,Pi,ps,ms,Xo,jo]),_=new Uint32Array(4),x=new Int32Array(4),b=null,y=null,E=[],N=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,G=!1;this._outputColorSpace=Ae;let P=0,R=0,F=null,k=-1,J=null,V=new Me,S=new Me,U=null,K=new Vt(0),$=0,W=e.width,j=e.height,q=1,X=null,C=null,Q=new Me(0,0,W,j),nt=new Me(0,0,W,j),T=!1,w=new Xi,H=!1,z=!1,M=new Qt,I=new D,Y=new Me,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function lt(){return F===null?q:1}let rt,ut,ct,dt,ht,ft,Lt,At,Nt,Jt,St,Ot,Bt,ve,bt,jt,qt,yn,nn,Ve,pe,fe,kn,et=n;function gi(O,at){return e.getContext(O,at)}try{let O={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",As,!1),e.addEventListener("webglcontextrestored",rr,!1),e.addEventListener("webglcontextcreationerror",xn,!1),et===null){let at="webgl2";if(et=gi(at,O),et===null)throw gi(at)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw Ut("WebGLRenderer: "+O.message),O}function Ni(){rt=new um(et),rt.init(),pe=new Uf(et,rt),ut=new om(et,rt,t,pe),ct=new Df(et,rt),ut.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),dt=new mm(et),ht=new bf,ft=new Nf(et,rt,ct,ht,ut,pe,dt),Lt=new hm(A),At=new nm(et),fe=new sm(et,At),Nt=new dm(et,At,dt,fe),Jt=new gm(et,Nt,At,fe,dt),yn=new fm(et,ut,ft),bt=new lm(ht),St=new Mf(A,Lt,rt,ut,fe,bt),Ot=new Of(A,ht),Bt=new Tf,ve=new Cf(rt),qt=new rm(A,Lt,ct,Jt,g,l),jt=new Lf(A,Jt,ut),kn=new Bf(et,dt,ut,ct),nn=new am(et,rt,dt),Ve=new pm(et,rt,dt),dt.programs=St.programs,A.capabilities=ut,A.extensions=rt,A.properties=ht,A.renderLists=Bt,A.shadowMap=jt,A.state=ct,A.info=dt}Ni(),p!==Pn&&(B=new vm(p,e.width,e.height,r,s));let ye=new Lh(A,et);function As(O){O.preventDefault(),ph("WebGLRenderer: Context Lost."),G=!0}function rr(){ph("WebGLRenderer: Context Restored."),G=!1;let O=dt.autoReset,at=jt.enabled,L=jt.autoUpdate,tt=jt.needsUpdate,it=jt.type;Ni(),dt.autoReset=O,jt.enabled=at,jt.autoUpdate=L,jt.needsUpdate=tt,jt.type=it}function xn(O){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function _i(O){let at=O.target;at.removeEventListener("dispose",_i),(function(L){(function(tt){let it=ht.get(tt).programs;it!==void 0&&(it.forEach(function(pt){St.releaseProgram(pt)}),tt.isShaderMaterial&&St.releaseShaderCache(tt))})(L),ht.remove(L)})(at)}function sr(O,at,L){O.transparent===!0&&O.side===se&&O.forceSinglePass===!1?(O.side=cn,O.needsUpdate=!0,Pr(O,at,L),O.side=hs,O.needsUpdate=!0,Pr(O,at,L),O.side=se):Pr(O,at,L)}this.xr=ye,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let O=rt.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=rt.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(O){O!==void 0&&(q=O,this.setSize(W,j,!1))},this.getSize=function(O){return O.set(W,j)},this.setSize=function(O,at,L=!0){ye.isPresenting?Ft("WebGLRenderer: Can't change size while VR device is presenting."):(W=O,j=at,e.width=Math.floor(O*q),e.height=Math.floor(at*q),L===!0&&(e.style.width=O+"px",e.style.height=at+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,O,at))},this.getDrawingBufferSize=function(O){return O.set(W*q,j*q).floor()},this.setDrawingBufferSize=function(O,at,L){W=O,j=at,q=L,e.width=Math.floor(O*L),e.height=Math.floor(at*L),this.setViewport(0,0,O,at)},this.setEffects=function(O){if(p!==Pn){if(O){for(let at=0;at<O.length;at++)if(O[at].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(O||[])}else console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(O){return O.copy(V)},this.getViewport=function(O){return O.copy(Q)},this.setViewport=function(O,at,L,tt){O.isVector4?Q.set(O.x,O.y,O.z,O.w):Q.set(O,at,L,tt),ct.viewport(V.copy(Q).multiplyScalar(q).round())},this.getScissor=function(O){return O.copy(nt)},this.setScissor=function(O,at,L,tt){O.isVector4?nt.set(O.x,O.y,O.z,O.w):nt.set(O,at,L,tt),ct.scissor(S.copy(nt).multiplyScalar(q).round())},this.getScissorTest=function(){return T},this.setScissorTest=function(O){ct.setScissorTest(T=O)},this.setOpaqueSort=function(O){X=O},this.setTransparentSort=function(O){C=O},this.getClearColor=function(O){return O.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(O=!0,at=!0,L=!0){let tt=0;if(O){let it=!1;if(F!==null){let pt=F.texture.format;it=v.has(pt)}if(it){let pt=F.texture.type,gt=f.has(pt),ot=qt.getClearColor(),_t=qt.getClearAlpha(),wt=ot.r,Pt=ot.g,Ct=ot.b;gt?(_[0]=wt,_[1]=Pt,_[2]=Ct,_[3]=_t,et.clearBufferuiv(et.COLOR,0,_)):(x[0]=wt,x[1]=Pt,x[2]=Ct,x[3]=_t,et.clearBufferiv(et.COLOR,0,x))}else tt|=et.COLOR_BUFFER_BIT}at&&(tt|=et.DEPTH_BUFFER_BIT),L&&(tt|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&et.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",As,!1),e.removeEventListener("webglcontextrestored",rr,!1),e.removeEventListener("webglcontextcreationerror",xn,!1),qt.dispose(),Bt.dispose(),ve.dispose(),ht.dispose(),Lt.dispose(),Jt.dispose(),fe.dispose(),kn.dispose(),St.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Rr),ye.removeEventListener("sessionend",Vn),He.stop()},this.renderBufferDirect=function(O,at,L,tt,it,pt){at===null&&(at=Z);let gt=it.isMesh&&it.matrixWorld.determinant()<0,ot=(function(re,Ee,$e,Ht,Yt){Ee.isScene!==!0&&(Ee=Z),ft.resetTextureUnits();let Hn=Ee.fog,yl=Ht.isMeshStandardMaterial||Ht.isMeshLambertMaterial||Ht.isMeshPhongMaterial?Ee.environment:null,wa=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:pr,Is=Ht.isMeshStandardMaterial||Ht.isMeshLambertMaterial&&!Ht.envMap||Ht.isMeshPhongMaterial&&!Ht.envMap,$n=Lt.get(Ht.envMap||yl,Is),Lr=Ht.vertexColors===!0&&!!$e.attributes.color&&$e.attributes.color.itemSize===4,vi=!!$e.attributes.tangent&&(!!Ht.normalMap||Ht.anisotropy>0),xl=!!$e.morphAttributes.position,Dr=!!$e.morphAttributes.normal,_p=!!$e.morphAttributes.color,Xh=Jn;Ht.toneMapped&&(F!==null&&F.isXRRenderTarget!==!0||(Xh=A.toneMapping));let jh=$e.morphAttributes.position||$e.morphAttributes.normal||$e.morphAttributes.color,vp=jh!==void 0?jh.length:0,ne=ht.get(Ht),ar=y.state.lights;if(H===!0&&(z===!0||re!==J)){let Dn=re===J&&Ht.id===k;bt.setState(Ht,re,Dn)}let Wn=!1;Ht.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==ar.state.version||ne.outputColorSpace!==wa||Yt.isBatchedMesh&&ne.batching===!1?Wn=!0:Yt.isBatchedMesh||ne.batching!==!0?Yt.isBatchedMesh&&ne.batchingColor===!0&&Yt.colorTexture===null||Yt.isBatchedMesh&&ne.batchingColor===!1&&Yt.colorTexture!==null||Yt.isInstancedMesh&&ne.instancing===!1?Wn=!0:Yt.isInstancedMesh||ne.instancing!==!0?Yt.isSkinnedMesh&&ne.skinning===!1?Wn=!0:Yt.isSkinnedMesh||ne.skinning!==!0?Yt.isInstancedMesh&&ne.instancingColor===!0&&Yt.instanceColor===null||Yt.isInstancedMesh&&ne.instancingColor===!1&&Yt.instanceColor!==null||Yt.isInstancedMesh&&ne.instancingMorph===!0&&Yt.morphTexture===null||Yt.isInstancedMesh&&ne.instancingMorph===!1&&Yt.morphTexture!==null||ne.envMap!==$n||Ht.fog===!0&&ne.fog!==Hn?Wn=!0:ne.numClippingPlanes===void 0||ne.numClippingPlanes===bt.numPlanes&&ne.numIntersection===bt.numIntersection?(ne.vertexAlphas!==Lr||ne.vertexTangents!==vi||ne.morphTargets!==xl||ne.morphNormals!==Dr||ne.morphColors!==_p||ne.toneMapping!==Xh||ne.morphTargetsCount!==vp)&&(Wn=!0):Wn=!0:Wn=!0:Wn=!0:Wn=!0:(Wn=!0,ne.__version=Ht.version);let or=ne.currentProgram;Wn===!0&&(or=Pr(Ht,Ee,Yt));let qh=!1,Ls=!1,Ml=!1,we=or.getUniforms(),Ui=ne.uniforms;if(ct.useProgram(or.program)&&(qh=!0,Ls=!0,Ml=!0),Ht.id!==k&&(k=Ht.id,Ls=!0),qh||J!==re){ct.buffers.depth.getReversed()&&re.reversedDepth!==!0&&(re._reversedDepth=!0,re.updateProjectionMatrix()),we.setValue(et,"projectionMatrix",re.projectionMatrix),we.setValue(et,"viewMatrix",re.matrixWorldInverse);let Dn=we.map.cameraPosition;Dn!==void 0&&Dn.setValue(et,I.setFromMatrixPosition(re.matrixWorld)),ut.logarithmicDepthBuffer&&we.setValue(et,"logDepthBufFC",2/(Math.log(re.far+1)/Math.LN2)),(Ht.isMeshPhongMaterial||Ht.isMeshToonMaterial||Ht.isMeshLambertMaterial||Ht.isMeshBasicMaterial||Ht.isMeshStandardMaterial||Ht.isShaderMaterial)&&we.setValue(et,"isOrthographic",re.isOrthographicCamera===!0),J!==re&&(J=re,Ls=!0,Ml=!0)}if(ne.needsLights&&(ar.state.directionalShadowMap.length>0&&we.setValue(et,"directionalShadowMap",ar.state.directionalShadowMap,ft),ar.state.spotShadowMap.length>0&&we.setValue(et,"spotShadowMap",ar.state.spotShadowMap,ft),ar.state.pointShadowMap.length>0&&we.setValue(et,"pointShadowMap",ar.state.pointShadowMap,ft)),Yt.isSkinnedMesh){we.setOptional(et,Yt,"bindMatrix"),we.setOptional(et,Yt,"bindMatrixInverse");let Dn=Yt.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),we.setValue(et,"boneTexture",Dn.boneTexture,ft))}Yt.isBatchedMesh&&(we.setOptional(et,Yt,"batchingTexture"),we.setValue(et,"batchingTexture",Yt._matricesTexture,ft),we.setOptional(et,Yt,"batchingIdTexture"),we.setValue(et,"batchingIdTexture",Yt._indirectTexture,ft),we.setOptional(et,Yt,"batchingColorTexture"),Yt._colorsTexture!==null&&we.setValue(et,"batchingColorTexture",Yt._colorsTexture,ft));let bl=$e.morphAttributes;bl.position===void 0&&bl.normal===void 0&&bl.color===void 0||yn.update(Yt,$e,or),(Ls||ne.receiveShadow!==Yt.receiveShadow)&&(ne.receiveShadow=Yt.receiveShadow,we.setValue(et,"receiveShadow",Yt.receiveShadow)),(Ht.isMeshStandardMaterial||Ht.isMeshLambertMaterial||Ht.isMeshPhongMaterial)&&Ht.envMap===null&&Ee.environment!==null&&(Ui.envMapIntensity.value=Ee.environmentIntensity),Ui.dfgLUT!==void 0&&(Ui.dfgLUT.value=(hi===null&&(hi=new Js(zf,16,16,fs,ci),hi.name="DFG_LUT",hi.minFilter=Ye,hi.magFilter=Ye,hi.wrapS=ri,hi.wrapT=ri,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi)),Ls&&(we.setValue(et,"toneMappingExposure",A.toneMappingExposure),ne.needsLights&&(Xn=Ml,(Qn=Ui).ambientLightColor.needsUpdate=Xn,Qn.lightProbe.needsUpdate=Xn,Qn.directionalLights.needsUpdate=Xn,Qn.directionalLightShadows.needsUpdate=Xn,Qn.pointLights.needsUpdate=Xn,Qn.pointLightShadows.needsUpdate=Xn,Qn.spotLights.needsUpdate=Xn,Qn.spotLightShadows.needsUpdate=Xn,Qn.rectAreaLights.needsUpdate=Xn,Qn.hemisphereLights.needsUpdate=Xn),Hn&&Ht.fog===!0&&Ot.refreshFogUniforms(Ui,Hn),Ot.refreshMaterialUniforms(Ui,Ht,q,j,y.state.transmissionRenderTarget[re.id]),_s.upload(et,Ps(ne),Ui,ft));var Qn,Xn;if(Ht.isShaderMaterial&&Ht.uniformsNeedUpdate===!0&&(_s.upload(et,Ps(ne),Ui,ft),Ht.uniformsNeedUpdate=!1),Ht.isSpriteMaterial&&we.setValue(et,"center",Yt.center),we.setValue(et,"modelViewMatrix",Yt.modelViewMatrix),we.setValue(et,"normalMatrix",Yt.normalMatrix),we.setValue(et,"modelMatrix",Yt.matrixWorld),Ht.isShaderMaterial||Ht.isRawShaderMaterial){let Dn=Ht.uniformsGroups;for(let Sl=0,yp=Dn.length;Sl<yp;Sl++){let Yh=Dn[Sl];kn.update(Yh,or),kn.bind(Yh,or)}}return or})(O,at,L,tt,it);ct.setMaterial(tt,gt);let _t=L.index,wt=1;if(tt.wireframe===!0){if(_t=Nt.getWireframeAttribute(L),_t===void 0)return;wt=2}let Pt=L.drawRange,Ct=L.attributes.position,xt=Pt.start*wt,Wt=(Pt.start+Pt.count)*wt;pt!==null&&(xt=Math.max(xt,pt.start*wt),Wt=Math.min(Wt,(pt.start+pt.count)*wt)),_t!==null?(xt=Math.max(xt,0),Wt=Math.min(Wt,_t.count)):Ct!=null&&(xt=Math.max(xt,0),Wt=Math.min(Wt,Ct.count));let le=Wt-xt;if(le<0||le===1/0)return;let Ue;fe.setup(it,tt,ot,L,_t);let Te=nn;if(_t!==null&&(Ue=At.get(_t),Te=Ve,Te.setIndex(Ue)),it.isMesh)tt.wireframe===!0?(ct.setLineWidth(tt.wireframeLinewidth*lt()),Te.setMode(et.LINES)):Te.setMode(et.TRIANGLES);else if(it.isLine){let re=tt.linewidth;re===void 0&&(re=1),ct.setLineWidth(re*lt()),it.isLineSegments?Te.setMode(et.LINES):it.isLineLoop?Te.setMode(et.LINE_LOOP):Te.setMode(et.LINE_STRIP)}else it.isPoints?Te.setMode(et.POINTS):it.isSprite&&Te.setMode(et.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)js("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Te.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let re=it._multiDrawStarts,Ee=it._multiDrawCounts,$e=it._multiDrawCount,Ht=_t?At.get(_t).bytesPerElement:1,Yt=ht.get(tt).currentProgram.getUniforms();for(let Hn=0;Hn<$e;Hn++)Yt.setValue(et,"_gl_DrawID",Hn),Te.render(re[Hn]/Ht,Ee[Hn])}else if(it.isInstancedMesh)Te.renderInstances(xt,le,it.count);else if(L.isInstancedBufferGeometry){let re=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,Ee=Math.min(L.instanceCount,re);Te.renderInstances(xt,le,Ee)}else Te.render(xt,le)},this.compile=function(O,at,L=null){L===null&&(L=O),y=ve.get(L),y.init(at),N.push(y),L.traverseVisible(function(it){it.isLight&&it.layers.test(at.layers)&&(y.pushLight(it),it.castShadow&&y.pushShadow(it))}),O!==L&&O.traverseVisible(function(it){it.isLight&&it.layers.test(at.layers)&&(y.pushLight(it),it.castShadow&&y.pushShadow(it))}),y.setupLights();let tt=new Set;return O.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let pt=it.material;if(pt)if(Array.isArray(pt))for(let gt=0;gt<pt.length;gt++){let ot=pt[gt];sr(ot,L,it),tt.add(ot)}else sr(pt,L,it),tt.add(pt)}),y=N.pop(),tt},this.compileAsync=function(O,at,L=null){let tt=this.compile(O,at,L);return new Promise(it=>{function pt(){tt.forEach(function(gt){ht.get(gt).currentProgram.isReady()&&tt.delete(gt)}),tt.size!==0?setTimeout(pt,10):it(O)}rt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Mn=null;function Rr(){He.stop()}function Vn(){He.start()}let He=new zd;function Ln(O,at,L,tt){if(O.visible===!1)return;if(O.layers.test(at.layers)){if(O.isGroup)L=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(at);else if(O.isLight)y.pushLight(O),O.castShadow&&y.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||w.intersectsSprite(O)){tt&&Y.setFromMatrixPosition(O.matrixWorld).applyMatrix4(M);let pt=Jt.update(O),gt=O.material;gt.visible&&b.push(O,pt,gt,L,Y.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||w.intersectsObject(O))){let pt=Jt.update(O),gt=O.material;if(tt&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Y.copy(O.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Y.copy(pt.boundingSphere.center)),Y.applyMatrix4(O.matrixWorld).applyMatrix4(M)),Array.isArray(gt)){let ot=pt.groups;for(let _t=0,wt=ot.length;_t<wt;_t++){let Pt=ot[_t],Ct=gt[Pt.materialIndex];Ct&&Ct.visible&&b.push(O,pt,Ct,L,Y.z,Pt)}}else gt.visible&&b.push(O,pt,gt,L,Y.z,null)}}let it=O.children;for(let pt=0,gt=it.length;pt<gt;pt++)Ln(it[pt],at,L,tt)}function Ea(O,at,L,tt){let{opaque:it,transmissive:pt,transparent:gt}=O;y.setupLightsView(L),H===!0&&bt.setGlobalState(A.clippingPlanes,L),tt&&ct.viewport(V.copy(tt)),it.length>0&&Cr(it,at,L),pt.length>0&&Cr(pt,at,L),gt.length>0&&Cr(gt,at,L),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Rs(O,at,L,tt){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[tt.id]===void 0){let Ct=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[tt.id]=new En(1,1,{generateMipmaps:!0,type:Ct?ci:Pn,minFilter:yr,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let it=y.state.transmissionRenderTarget[tt.id],pt=tt.viewport||V;it.setSize(pt.z*A.transmissionResolutionScale,pt.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),ot=A.getActiveCubeFace(),_t=A.getActiveMipmapLevel();A.setRenderTarget(it),A.getClearColor(K),$=A.getClearAlpha(),$<1&&A.setClearColor(16777215,.5),A.clear(),st&&qt.render(L);let wt=A.toneMapping;A.toneMapping=Jn;let Pt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),y.setupLightsView(tt),H===!0&&bt.setGlobalState(A.clippingPlanes,tt),Cr(O,L,tt),ft.updateMultisampleRenderTarget(it),ft.updateRenderTargetMipmap(it),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let xt=0,Wt=at.length;xt<Wt;xt++){let le=at[xt],{object:Ue,geometry:Te,material:re,group:Ee}=le;if(re.side===se&&Ue.layers.test(tt.layers)){let $e=re.side;re.side=cn,re.needsUpdate=!0,Cs(Ue,L,tt,Te,re,Ee),re.side=$e,re.needsUpdate=!0,Ct=!0}}Ct===!0&&(ft.updateMultisampleRenderTarget(it),ft.updateRenderTargetMipmap(it))}A.setRenderTarget(gt,ot,_t),A.setClearColor(K,$),Pt!==void 0&&(tt.viewport=Pt),A.toneMapping=wt}function Cr(O,at,L){let tt=at.isScene===!0?at.overrideMaterial:null;for(let it=0,pt=O.length;it<pt;it++){let gt=O[it],{object:ot,geometry:_t,group:wt}=gt,Pt=gt.material;Pt.allowOverride===!0&&tt!==null&&(Pt=tt),ot.layers.test(L.layers)&&Cs(ot,at,L,_t,Pt,wt)}}function Cs(O,at,L,tt,it,pt){O.onBeforeRender(A,at,L,tt,it,pt),O.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),it.onBeforeRender(A,at,L,tt,O,pt),it.transparent===!0&&it.side===se&&it.forceSinglePass===!1?(it.side=cn,it.needsUpdate=!0,A.renderBufferDirect(L,at,tt,it,O,pt),it.side=hs,it.needsUpdate=!0,A.renderBufferDirect(L,at,tt,it,O,pt),it.side=se):A.renderBufferDirect(L,at,tt,it,O,pt),O.onAfterRender(A,at,L,tt,it,pt)}function Pr(O,at,L){at.isScene!==!0&&(at=Z);let tt=ht.get(O),it=y.state.lights,pt=y.state.shadowsArray,gt=it.state.version,ot=St.getParameters(O,it.state,pt,at,L),_t=St.getProgramCacheKey(ot),wt=tt.programs;tt.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?at.environment:null,tt.fog=at.fog;let Pt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;tt.envMap=Lt.get(O.envMap||tt.environment,Pt),tt.envMapRotation=tt.environment!==null&&O.envMap===null?at.environmentRotation:O.envMapRotation,wt===void 0&&(O.addEventListener("dispose",_i),wt=new Map,tt.programs=wt);let Ct=wt.get(_t);if(Ct!==void 0){if(tt.currentProgram===Ct&&tt.lightsStateVersion===gt)return Ir(O,ot),Ct}else ot.uniforms=St.getUniforms(O),O.onBeforeCompile(ot,A),Ct=St.acquireProgram(ot,_t),wt.set(_t,Ct),tt.uniforms=ot.uniforms;let xt=tt.uniforms;return(O.isShaderMaterial||O.isRawShaderMaterial)&&O.clipping!==!0||(xt.clippingPlanes=bt.uniform),Ir(O,ot),tt.needsLights=(function(Wt){return Wt.isMeshLambertMaterial||Wt.isMeshToonMaterial||Wt.isMeshPhongMaterial||Wt.isMeshStandardMaterial||Wt.isShadowMaterial||Wt.isShaderMaterial&&Wt.lights===!0})(O),tt.lightsStateVersion=gt,tt.needsLights&&(xt.ambientLightColor.value=it.state.ambient,xt.lightProbe.value=it.state.probe,xt.directionalLights.value=it.state.directional,xt.directionalLightShadows.value=it.state.directionalShadow,xt.spotLights.value=it.state.spot,xt.spotLightShadows.value=it.state.spotShadow,xt.rectAreaLights.value=it.state.rectArea,xt.ltc_1.value=it.state.rectAreaLTC1,xt.ltc_2.value=it.state.rectAreaLTC2,xt.pointLights.value=it.state.point,xt.pointLightShadows.value=it.state.pointShadow,xt.hemisphereLights.value=it.state.hemi,xt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,xt.spotLightMatrix.value=it.state.spotLightMatrix,xt.spotLightMap.value=it.state.spotLightMap,xt.pointShadowMatrix.value=it.state.pointShadowMatrix),tt.currentProgram=Ct,tt.uniformsList=null,Ct}function Ps(O){if(O.uniformsList===null){let at=O.currentProgram.getUniforms();O.uniformsList=_s.seqWithValue(at.seq,O.uniforms)}return O.uniformsList}function Ir(O,at){let L=ht.get(O);L.outputColorSpace=at.outputColorSpace,L.batching=at.batching,L.batchingColor=at.batchingColor,L.instancing=at.instancing,L.instancingColor=at.instancingColor,L.instancingMorph=at.instancingMorph,L.skinning=at.skinning,L.morphTargets=at.morphTargets,L.morphNormals=at.morphNormals,L.morphColors=at.morphColors,L.morphTargetsCount=at.morphTargetsCount,L.numClippingPlanes=at.numClippingPlanes,L.numIntersection=at.numClipIntersection,L.vertexAlphas=at.vertexAlphas,L.vertexTangents=at.vertexTangents,L.toneMapping=at.toneMapping}He.setAnimationLoop(function(O){Mn&&Mn(O)}),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(O){Mn=O,ye.setAnimationLoop(O),O===null?He.stop():He.start()},ye.addEventListener("sessionstart",Rr),ye.addEventListener("sessionend",Vn),this.render=function(O,at){if(at!==void 0&&at.isCamera!==!0)return void Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(G===!0)return;let L=ye.enabled===!0&&ye.isPresenting===!0,tt=B!==null&&(F===null||L)&&B.begin(A,F);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.parent===null&&at.matrixWorldAutoUpdate===!0&&at.updateMatrixWorld(),ye.enabled!==!0||ye.isPresenting!==!0||B!==null&&B.isCompositing()!==!1||(ye.cameraAutoUpdate===!0&&ye.updateCamera(at),at=ye.getCamera()),O.isScene===!0&&O.onBeforeRender(A,O,at,F),y=ve.get(O,N.length),y.init(at),N.push(y),M.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),w.setFromProjectionMatrix(M,wi,at.reversedDepth),z=this.localClippingEnabled,H=bt.init(this.clippingPlanes,z),b=Bt.get(O,E.length),b.init(),E.push(b),ye.enabled===!0&&ye.isPresenting===!0){let pt=A.xr.getDepthSensingMesh();pt!==null&&Ln(pt,at,-1/0,A.sortObjects)}Ln(O,at,0,A.sortObjects),b.finish(),A.sortObjects===!0&&b.sort(X,C),st=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,st&&qt.addToRenderList(b,O),this.info.render.frame++,H===!0&&bt.beginShadows();let it=y.state.shadowsArray;if(jt.render(it,O,at),H===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(tt&&B.hasRenderPass())===!1){let pt=b.opaque,gt=b.transmissive;if(y.setupLights(),at.isArrayCamera){let ot=at.cameras;if(gt.length>0)for(let _t=0,wt=ot.length;_t<wt;_t++)Rs(pt,gt,O,ot[_t]);st&&qt.render(O);for(let _t=0,wt=ot.length;_t<wt;_t++){let Pt=ot[_t];Ea(b,O,Pt,Pt.viewport)}}else gt.length>0&&Rs(pt,gt,O,at),st&&qt.render(O),Ea(b,O,at)}F!==null&&R===0&&(ft.updateMultisampleRenderTarget(F),ft.updateRenderTargetMipmap(F)),tt&&B.end(A),O.isScene===!0&&O.onAfterRender(A,O,at),fe.resetDefaultState(),k=-1,J=null,N.pop(),N.length>0?(y=N[N.length-1],H===!0&&bt.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,E.pop(),b=E.length>0?E[E.length-1]:null},this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(O,at,L){let tt=ht.get(O);tt.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ht.get(O.texture).__webglTexture=at,ht.get(O.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:L,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,at){let L=ht.get(O);L.__webglFramebuffer=at,L.__useDefaultFramebuffer=at===void 0};let gl=et.createFramebuffer();this.setRenderTarget=function(O,at=0,L=0){F=O,P=at,R=L;let tt=null,it=!1,pt=!1;if(O){let gt=ht.get(O);if(gt.__useDefaultFramebuffer!==void 0)return ct.bindFramebuffer(et.FRAMEBUFFER,gt.__webglFramebuffer),V.copy(O.viewport),S.copy(O.scissor),U=O.scissorTest,ct.viewport(V),ct.scissor(S),ct.setScissorTest(U),void(k=-1);if(gt.__webglFramebuffer===void 0)ft.setupRenderTarget(O);else if(gt.__hasExternalTextures)ft.rebindTextures(O,ht.get(O.texture).__webglTexture,ht.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let wt=O.depthTexture;if(gt.__boundDepthTexture!==wt){if(wt!==null&&ht.has(wt)&&(O.width!==wt.image.width||O.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(O)}}let ot=O.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(pt=!0);let _t=ht.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(tt=Array.isArray(_t[at])?_t[at][L]:_t[at],it=!0):tt=O.samples>0&&ft.useMultisampledRTT(O)===!1?ht.get(O).__webglMultisampledFramebuffer:Array.isArray(_t)?_t[L]:_t,V.copy(O.viewport),S.copy(O.scissor),U=O.scissorTest}else V.copy(Q).multiplyScalar(q).floor(),S.copy(nt).multiplyScalar(q).floor(),U=T;if(L!==0&&(tt=gl),ct.bindFramebuffer(et.FRAMEBUFFER,tt)&&ct.drawBuffers(O,tt),ct.viewport(V),ct.scissor(S),ct.setScissorTest(U),it){let gt=ht.get(O.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+at,gt.__webglTexture,L)}else if(pt){let gt=at;for(let ot=0;ot<O.textures.length;ot++){let _t=ht.get(O.textures[ot]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+ot,_t.__webglTexture,L,gt)}}else if(O!==null&&L!==0){let gt=ht.get(O.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,gt.__webglTexture,L)}k=-1},this.readRenderTargetPixels=function(O,at,L,tt,it,pt,gt,ot=0){if(!O||!O.isWebGLRenderTarget)return void Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=ht.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&gt!==void 0&&(_t=_t[gt]),_t){ct.bindFramebuffer(et.FRAMEBUFFER,_t);try{let wt=O.textures[ot],Pt=wt.format,Ct=wt.type;if(O.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+ot),!ut.textureFormatReadable(Pt))return void Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(Ct))return void Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");at>=0&&at<=O.width-tt&&L>=0&&L<=O.height-it&&et.readPixels(at,L,tt,it,pe.convert(Pt),pe.convert(Ct),pt)}finally{let wt=F!==null?ht.get(F).__webglFramebuffer:null;ct.bindFramebuffer(et.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(O,at,L,tt,it,pt,gt,ot=0){if(!O||!O.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=ht.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&gt!==void 0&&(_t=_t[gt]),_t){if(at>=0&&at<=O.width-tt&&L>=0&&L<=O.height-it){ct.bindFramebuffer(et.FRAMEBUFFER,_t);let wt=O.textures[ot],Pt=wt.format,Ct=wt.type;if(O.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+ot),!ut.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,xt),et.bufferData(et.PIXEL_PACK_BUFFER,pt.byteLength,et.STREAM_READ),et.readPixels(at,L,tt,it,pe.convert(Pt),pe.convert(Ct),0);let Wt=F!==null?ht.get(F).__webglFramebuffer:null;ct.bindFramebuffer(et.FRAMEBUFFER,Wt);let le=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await cd(et,le,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,xt),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,pt),et.deleteBuffer(xt),et.deleteSync(le),pt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,at=null,L=0){let tt=Math.pow(2,-L),it=Math.floor(O.image.width*tt),pt=Math.floor(O.image.height*tt),gt=at!==null?at.x:0,ot=at!==null?at.y:0;ft.setTexture2D(O,0),et.copyTexSubImage2D(et.TEXTURE_2D,L,0,0,gt,ot,it,pt),ct.unbindTexture()};let _l=et.createFramebuffer(),vl=et.createFramebuffer();this.copyTextureToTexture=function(O,at,L=null,tt=null,it=0,pt=0){let gt,ot,_t,wt,Pt,Ct,xt,Wt,le,Ue=O.isCompressedTexture?O.mipmaps[pt]:O.image;if(L!==null)gt=L.max.x-L.min.x,ot=L.max.y-L.min.y,_t=L.isBox3?L.max.z-L.min.z:1,wt=L.min.x,Pt=L.min.y,Ct=L.isBox3?L.min.z:0;else{let $n=Math.pow(2,-it);gt=Math.floor(Ue.width*$n),ot=Math.floor(Ue.height*$n),_t=O.isDataArrayTexture?Ue.depth:O.isData3DTexture?Math.floor(Ue.depth*$n):1,wt=0,Pt=0,Ct=0}tt!==null?(xt=tt.x,Wt=tt.y,le=tt.z):(xt=0,Wt=0,le=0);let Te=pe.convert(at.format),re=pe.convert(at.type),Ee;at.isData3DTexture?(ft.setTexture3D(at,0),Ee=et.TEXTURE_3D):at.isDataArrayTexture||at.isCompressedArrayTexture?(ft.setTexture2DArray(at,0),Ee=et.TEXTURE_2D_ARRAY):(ft.setTexture2D(at,0),Ee=et.TEXTURE_2D),et.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,at.flipY),et.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),et.pixelStorei(et.UNPACK_ALIGNMENT,at.unpackAlignment);let $e=et.getParameter(et.UNPACK_ROW_LENGTH),Ht=et.getParameter(et.UNPACK_IMAGE_HEIGHT),Yt=et.getParameter(et.UNPACK_SKIP_PIXELS),Hn=et.getParameter(et.UNPACK_SKIP_ROWS),yl=et.getParameter(et.UNPACK_SKIP_IMAGES);et.pixelStorei(et.UNPACK_ROW_LENGTH,Ue.width),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Ue.height),et.pixelStorei(et.UNPACK_SKIP_PIXELS,wt),et.pixelStorei(et.UNPACK_SKIP_ROWS,Pt),et.pixelStorei(et.UNPACK_SKIP_IMAGES,Ct);let wa=O.isDataArrayTexture||O.isData3DTexture,Is=at.isDataArrayTexture||at.isData3DTexture;if(O.isDepthTexture){let $n=ht.get(O),Lr=ht.get(at),vi=ht.get($n.__renderTarget),xl=ht.get(Lr.__renderTarget);ct.bindFramebuffer(et.READ_FRAMEBUFFER,vi.__webglFramebuffer),ct.bindFramebuffer(et.DRAW_FRAMEBUFFER,xl.__webglFramebuffer);for(let Dr=0;Dr<_t;Dr++)wa&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ht.get(O).__webglTexture,it,Ct+Dr),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ht.get(at).__webglTexture,pt,le+Dr)),et.blitFramebuffer(wt,Pt,gt,ot,xt,Wt,gt,ot,et.DEPTH_BUFFER_BIT,et.NEAREST);ct.bindFramebuffer(et.READ_FRAMEBUFFER,null),ct.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(it!==0||O.isRenderTargetTexture||ht.has(O)){let $n=ht.get(O),Lr=ht.get(at);ct.bindFramebuffer(et.READ_FRAMEBUFFER,_l),ct.bindFramebuffer(et.DRAW_FRAMEBUFFER,vl);for(let vi=0;vi<_t;vi++)wa?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,$n.__webglTexture,it,Ct+vi):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,$n.__webglTexture,it),Is?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Lr.__webglTexture,pt,le+vi):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Lr.__webglTexture,pt),it!==0?et.blitFramebuffer(wt,Pt,gt,ot,xt,Wt,gt,ot,et.COLOR_BUFFER_BIT,et.NEAREST):Is?et.copyTexSubImage3D(Ee,pt,xt,Wt,le+vi,wt,Pt,gt,ot):et.copyTexSubImage2D(Ee,pt,xt,Wt,wt,Pt,gt,ot);ct.bindFramebuffer(et.READ_FRAMEBUFFER,null),ct.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else Is?O.isDataTexture||O.isData3DTexture?et.texSubImage3D(Ee,pt,xt,Wt,le,gt,ot,_t,Te,re,Ue.data):at.isCompressedArrayTexture?et.compressedTexSubImage3D(Ee,pt,xt,Wt,le,gt,ot,_t,Te,Ue.data):et.texSubImage3D(Ee,pt,xt,Wt,le,gt,ot,_t,Te,re,Ue):O.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,pt,xt,Wt,gt,ot,Te,re,Ue.data):O.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,pt,xt,Wt,Ue.width,Ue.height,Te,Ue.data):et.texSubImage2D(et.TEXTURE_2D,pt,xt,Wt,gt,ot,Te,re,Ue);et.pixelStorei(et.UNPACK_ROW_LENGTH,$e),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Ht),et.pixelStorei(et.UNPACK_SKIP_PIXELS,Yt),et.pixelStorei(et.UNPACK_SKIP_ROWS,Hn),et.pixelStorei(et.UNPACK_SKIP_IMAGES,yl),pt===0&&at.generateMipmaps&&et.generateMipmap(Ee),ct.unbindTexture()},this.initRenderTarget=function(O){ht.get(O).__webglFramebuffer===void 0&&ft.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?ft.setTextureCube(O,0):O.isData3DTexture?ft.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?ft.setTexture2DArray(O,0):ft.setTexture2D(O,0),ct.unbindTexture()},this.resetState=function(){P=0,R=0,F=null,ct.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Wd={type:"change"},Nh={type:"start"},jd={type:"end"},ol=new ai,Xd=new Un,Gf=Math.cos(70*br.DEG2RAD),je=new D,vn=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dh=1e-6,ll=class extends pa{constructor(t,e=null){super(t,e),this.state=me.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:Qi.ROTATE,TWO:Qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Ze,this._lastTargetPosition=new D,this._quat=new Ze().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ls,this._sphericalDelta=new ls,this._scale=1,this._panOffset=new D,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new D,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vf.bind(this),this._onPointerDown=kf.bind(this),this._onPointerUp=Hf.bind(this),this._onContextMenu=Jf.bind(this),this._onMouseWheel=jf.bind(this),this._onKeyDown=qf.bind(this),this._onTouchStart=Yf.bind(this),this._onTouchMove=Zf.bind(this),this._onMouseDown=Wf.bind(this),this._onMouseMove=Xf.bind(this),this._interceptControlDown=Kf.bind(this),this._interceptControlUp=$f.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wd),this.update(),this.state=me.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=vn:n>Math.PI&&(n-=vn),r<-Math.PI?r+=vn:r>Math.PI&&(r-=vn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=je.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ol.origin.copy(this.object.position),ol.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ol.direction))<Gf?this.object.lookAt(this.target):(Xd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ol.intersectPlane(Xd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Dh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dh||this._lastTargetPosition.distanceToSquared(this.target)>Dh?(this.dispatchEvent(Wd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?vn/60*this.autoRotateSpeed*t:vn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;je.copy(r).sub(this.target);let s=je.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function kf(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Vf(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Hf(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jd),this.state=me.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Wf(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=me.DOLLY;break;case $i.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}break;case $i.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Nh)}function Xf(i){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function jf(i){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(i.preventDefault(),this.dispatchEvent(Nh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(jd))}function qf(i){this.enabled!==!1&&this._handleKeyDown(i)}function Yf(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Qi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=me.TOUCH_ROTATE;break;case Qi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case Qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=me.TOUCH_DOLLY_PAN;break;case Qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Nh)}function Zf(i){switch(this._trackPointer(i),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=me.NONE}}function Jf(i){this.enabled!==!1&&i.preventDefault()}function Kf(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $f(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var cl=class extends mr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new An;t.deleteAttribute("uv");let e=new en({side:cn}),n=new en,r=new ua(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Gt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Wi(t,n,6),o=new Oe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Gt(t,xs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Gt(t,xs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Gt(t,xs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Gt(t,xs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Gt(t,xs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let m=new Gt(t,xs(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function xs(i){return new la({color:0,emissive:16777215,emissiveIntensity:i})}function qd(i,t){let e=new cl,n=new vs(t),r=n.fromScene(e,.04);i.environment=r.texture,i.environmentIntensity=.55,e.dispose(),n.dispose();let s=new ha(16775923,12298643,.48),a=new _r(16774891,1.42);a.position.set(-2.4,8,3.1),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.0014,a.shadow.bias=-18e-5,a.shadow.radius=3.5,a.shadow.blurSamples=8;let o=new _r(16771021,.38);o.position.set(2.8,2.4,2.6);let l=new _r(15003903,.34);return l.position.set(2.2,4.5,-3.6),i.add(s,a,a.target,o,l),{key:a,dispose(){i.environment=null,r.dispose(),a.dispose(),o.dispose(),l.dispose(),i.remove(s,a,a.target,o,l)}}}var Qf={mompe:[-3,7],"walker-cart":[24,18],kimchi:[-58,21],tiller:[40,17],"village-speaker":[-10,8],jangdok:[18,18],darai:[17,32],"crt-tv":[15,13],"rice-cooker":[-8,16],"stand-fan":[40,16],"rice-dispenser":[24,16]};function Yd(i){let[t,e]=Qf[i].map(br.degToRad);return new D(Math.sin(t)*Math.cos(e),Math.sin(e),Math.cos(t)*Math.cos(e))}function Zd(i){i.updateMatrixWorld(!0);let t=new Be,e=new D,n=[];i.traverseVisible(f=>{if(!f.isMesh||f.material.transparent&&f.material.opacity<.4)return;let _=f.geometry.attributes.position,x=new Float32Array(_.count*3);for(let b=0;b<_.count;b++)e.fromBufferAttribute(_,b).applyMatrix4(f.matrixWorld),t.expandByPoint(e),e.toArray(x,b*3);n.push([x,f.geometry.index?.array])});let r=t.getSize(new D),s=t.getCenter(new D),a=Math.max(r.x,r.z,r.y*.48)*1.55,o=192,l=new Float32Array(o*o).fill(1/0);for(let[f,_]of n){let x=_?.length??f.length/3;for(let b=0;b<x;b+=3){let y=[0,1,2].map(V=>{let S=3*(_?_[b+V]:b+V);return[(f[S]-s.x)/a*o+o/2,(f[S+2]-s.z)/a*o+o/2,f[S+1]-t.min.y]}),[[E,N,B],[A,G,P],[R,F,k]]=y,J=(G-F)*(E-R)+(R-A)*(N-F);if(!(Math.abs(J)<1e-6))for(let V=Math.max(0,Math.floor(Math.min(N,G,F)));V<=Math.min(o-1,Math.ceil(Math.max(N,G,F)));V++)for(let S=Math.max(0,Math.floor(Math.min(E,A,R)));S<=Math.min(o-1,Math.ceil(Math.max(E,A,R)));S++){let U=((G-F)*(S+.5-R)+(R-A)*(V+.5-F))/J,K=((F-N)*(S+.5-R)+(E-R)*(V+.5-F))/J;if(U<0||K<0||U+K>1)continue;let $=V*o+S;l[$]=Math.min(l[$],B*U+P*K+k*(1-U-K))}}}let c=()=>{let f=document.createElement("canvas");return f.width=f.height=o,f},h=c(),u=c(),d=h.getContext("2d"),m=u.getContext("2d");for(let[f,_,x]of[[.035,.33,1.65],[.15,.24,4.2],[.4,.15,7.3],[1,.08,10.5]]){let b=d.createImageData(o,o);for(let y=0;y<l.length;y++){let E=Math.max(0,1-l[y]/(a*f));b.data[y*4+3]=255*_*E}d.putImageData(b,0,0),m.filter="blur("+x+"px)",m.drawImage(h,0,0)}let g=new wn(u),p=new Ri({map:g,transparent:!0,depthWrite:!1,toneMapped:!1}),v=new Gt(new Je(a,a),p);return v.rotation.x=-Math.PI/2,v.position.set(s.x,t.min.y-4e-4,s.z),{mesh:v,dispose(){v.removeFromParent(),v.geometry.dispose(),p.dispose(),g.dispose()}}}var kt=512,zn=2*Math.PI,Xt=i=>Math.max(0,Math.min(1,i)),hl=i=>i*i*(3-2*i),Uh=new Map;function er(i,t,e){let n=Math.imul(i+37,1597334677)^Math.imul(t+73,3812015801)^Math.imul(e,1103515245);return n=Math.imul(n^n>>>16,2246822519),((n^n>>>13)>>>0)/4294967296}function In(i,t,e,n,r){let s=i*e,a=t*n,o=Math.floor(s),l=Math.floor(a),c=hl(s-o),h=hl(a-l),u=(d,m)=>er(((o+d)%e+e)%e,((l+m)%n+n)%n,r);return(u(0,0)*(1-c)+u(1,0)*c)*(1-h)+(u(0,1)*(1-c)+u(1,1)*c)*h}function nr(){let i=document.createElement("canvas");return i.width=i.height=kt,i}var Ms={timber:[.82,.0026,2,0],veneer:[.38,6e-4,.9,0],textile:[.88,8e-4,1.3,0],canvas:[.9,.0012,1.6,0],zinc:[.4,6e-4,1,.65],enamel:[.34,6e-4,1,.2],concrete:[.9,.0024,2.2,0],stone:[.88,.0028,2.4,0],glaze:[.18,5e-4,.75,.04],rubber:[.72,8e-4,1.15,0],bakelite:[.34,4e-4,.75,0],cabbage:[.32,9e-4,1.8,0],iron:[.62,.0018,2,.58]};function t0(i,t){let e=nr(),n=e.getContext("2d"),r=i.getContext("2d").getImageData(0,0,kt,kt).data,s=n.createImageData(kt,kt),a=s.data,o=(l,c)=>r[4*((c%kt+kt)%kt*kt+(l%kt+kt)%kt)]/255;for(let l=0;l<kt;l++)for(let c=0;c<kt;c++){let h=o(c-1,l-1),u=o(c,l-1),d=o(c+1,l-1),m=o(c-1,l),g=o(c+1,l),p=o(c-1,l+1),v=o(c,l+1),f=o(c+1,l+1),_=d+2*g+f-(h+2*m+p),x=p+2*v+f-(h+2*u+d),b=-_*t,y=x*t,E=1,N=1/Math.hypot(b,y,E),B=4*(l*kt+c);a[B]=Math.round((b*N*.5+.5)*255),a[B+1]=Math.round((y*N*.5+.5)*255),a[B+2]=Math.round((E*N*.5+.5)*255),a[B+3]=255}return n.putImageData(s,0,0),e}function e0(i){if(Uh.has(i))return Uh.get(i);let t=nr(),e=nr(),n=nr(),r=nr(),s=nr(),a=[t,e,n,r,s],o=a.map(d=>d.getContext("2d")),l=o.map(d=>d.createImageData(kt,kt)),c=Object.keys(Ms).indexOf(i)+29;for(let d=0;d<kt;d++)for(let m=0;m<kt;m++){let g=m/kt,p=d/kt,v=er(m,d,c),f=In(g,p,6,8,c),_=In(g,p,28,32,c+1),x=In(g,p,96,88,c+2),b=In(g,p,192,192,c+3),y=(f-.5)*.62+(_-.5)*.3+(x-.5)*.16+(b-.5)*.08,E=1-Math.min(1,Math.min(p,1-p)*15),N=1-Math.min(1,Math.min(g,1-g)*15),B=v-.5,A=1,G=.5,P=Ms[i][0],R=0,F=153,k=126,J=94,V=Ms[i][3];if(i==="timber"||i==="veneer"){let q=i==="timber"?g:p,X=i==="timber"?p:g,C=.03*Math.sin(zn*X)+.014*Math.sin(zn*(2*X+q)),Q=Math.exp(-((q-.4)**2/.012+(X-.43)**2/.009)),nt=Math.pow(.5+.5*Math.sin(zn*(q*(i==="veneer"?14:18)+18*C+.95*Q+.94*f)),3.5),T=Xt((In(q+C,X,128,6,c)-.7)*4.2);i==="timber"?(A=1.04-nt*.2-T*.36+y*.52+B*.08,G=.46+.22*nt-.32*T+.12*x,R=Xt((f-.54)*2.2+E*.22)*.58,[F,k,J]=[122,126,82],P=Xt(.76+.18*_-nt*.06)):(A=1.03-nt*.14-T*.08+y*.24+B*.04,G=.48+.12*nt-.06*T+.06*x,R=Xt((Math.max(E,N)*.65+_*.55-.92)*2.6)*.55,[F,k,J]=[206,166,112],P=Xt(.38+.12*_+R*.22))}else if(i==="textile"||i==="canvas"){let q=i==="canvas"?1:1.25,X=.5+.5*Math.sin(m*Math.PI*.55*q),C=.5+.5*Math.cos(d*Math.PI*.55*q),Q=(X-.5)*(C-.5)*2,nt=Math.sin(zn*(3*g+.18*Math.sin(zn*p)+f*.28));A=1.01+y*.3+Q*.1+B*.04+nt*(i==="canvas"?.07:.04),G=.48+Q*.3+.12*x+nt*.06,R=.14*f+.15*E,[F,k,J]=i==="canvas"?[176,158,125]:[195,180,148],P=Xt(P+.1*(_-.5))}else if(i==="glaze"){let q=Math.sin(zn*(p*34+.08*Math.sin(zn*g)+.14*_)),X=In(g,p,84,6,c+8);A=1.06+y*.46+q*.018+B*.04,R=Xt((p-.66)*4.2)*Xt((X*.48+x*.26+v*.26-.52)*6.5)*.55+Xt((v+.34*x-1.26)*6)*.24,[F,k,J]=[186,168,142],P=Xt(.38+.22*_+.35*R),G=.48+q*.03+X*.06+R*.14}else if(i==="rubber"){let q=Math.pow(.5+.5*Math.sin(zn*(p*48+f*1.4)),12)*Xt((x-.45)*3),X=Xt((p-.68)*2.4+_*.6-.28);A=1.01+y*.36+B*.1,R=.3*X+.24*E*_+.12*q,[F,k,J]=[192,158,134],P=Xt(.68+.22*_+.12*R),G=.48+.08*x+q*.06-.06*Xt((.18-v)*4)}else if(i==="concrete"||i==="stone"){let q=Xt((.24-v)*4.5)*(.5+.5*x),X=In(g,p,24,4,c+5);A=1.07+y*.74+B*.2-.24*q-(i==="concrete"?.1*Xt((X-.6)*3):0),R=Xt((_+.45*f-.86)*2.1)*.45,[F,k,J]=i==="stone"?[108,112,72]:[132,120,94],G=.46+x*.2+.22*_-.34*q,P=Xt(P+.1*(_-.5))}else if(i==="cabbage"){let q=Math.pow(.5+.5*Math.cos(zn*(g*10+p*1.8+.28*f)),6),X=Xt((_*.44+v*.34+f*.22-.57)*5);A=1.1+y*.46-.14*q,R=X*(.38+.58*(1-p)),[F,k,J]=[164,42,16],G=.34+.34*q+.22*x+.22*X,P=Xt(.18+.22*_-.08*X)}else{let q=i==="iron"?.58:i==="zinc"?.74:i==="enamel"?.76:.9,X=Xt((.48*_+.34*x+.18*v+.36*Math.max(E,N*.5)-q)*6),C=Math.pow(.5+.5*Math.sin(zn*(g*68+p*4+.34*f)),18)*Xt((_-.55)*3);if(A=1.02+y*(i==="bakelite"?.12:i==="enamel"?.18:i==="zinc"?.22:.32)+B*.04-C*.05,[F,k,J]=i==="bakelite"?[176,152,106]:i==="enamel"?[146,102,68]:[136,90,56],R=X*(i==="bakelite"?.22:.72),i==="enamel"){let nt=Xt((Math.max(E,N*.6)+x*.5-.94)*4.5)*(1-X);V=Xt(.14+nt*.86-X*.14),P=Xt(P+.1*(_-.5)+X*.38-nt*.14)}else i==="zinc"||i==="iron"?(V=Xt(Ms[i][3]*(1-X*.76)+C*.2),P=Xt(P+.12*(_-.5)+X*.34-C*.1)):P=Xt(P+.1*(_-.5)+R*.24);G=.48+.08*x+R*.18-C*.12}let S=4*(d*kt+m),U=l[0].data,K=l[1].data,$=l[2].data,W=l[3].data,j=l[4].data;U[S]=U[S+1]=U[S+2]=Math.round(Math.min(255,199*A)),U[S+3]=255,K[S]=K[S+1]=K[S+2]=Math.round(255*Xt(G)),K[S+3]=255,$[S]=$[S+1]=$[S+2]=Math.round(255*Xt(P)),$[S+3]=255,W[S]=F,W[S+1]=k,W[S+2]=J,W[S+3]=Math.round(255*Xt(R)),j[S]=j[S+1]=j[S+2]=Math.round(255*Xt(V)),j[S+3]=255}if(o.forEach((d,m)=>d.putImageData(l[m],0,0)),["enamel","rubber","zinc","bakelite","veneer","iron"].includes(i)){let d=o[3],m=o[1],g=o[2],p=o[4],v=i==="rubber"?70:28;for(let f=0;f<v;f++){let _=er(f,2,c)*kt,x=er(f,3,c)*kt,b=3+Math.pow(er(f,4,c),2.8)*24,y=(er(f,5,c)-.5)*b*.55,E=(B,A,G)=>{B.strokeStyle=A,B.lineWidth=G,B.beginPath(),B.moveTo(_,x),B.quadraticCurveTo(_+b*.45,x+y*.7+1.2,_+b,x+y),B.stroke()},N=.5+er(f,6,c)*.75;E(d,i==="rubber"?"rgba(220,185,160,.28)":i==="enamel"?"rgba(210,196,170,.24)":"rgba(199,181,150,.26)",N),E(m,"rgba(80,80,80,.28)",N),(i==="enamel"||i==="zinc"||i==="iron")&&(E(g,"rgba(95,95,95,.35)",N),E(p,"rgba(220,220,220,.50)",N))}}let h=t0(e,Ms[i][2]),u={albedo:t,relief:e,gloss:n,pigment:r,metal:s,normal:h};return Uh.set(i,u),u}function bs(i,t,e=!1){let n=new wn(i);return n.colorSpace=e?Ae:Ii,n.anisotropy=8,n.wrapS=t?t.wrapS:tn,n.wrapT=t?t.wrapT:tn,t&&(n.repeat.copy(t.repeat),n.offset.copy(t.offset)),n}function Et(i,t,{metalness:e,depth:n,flatShading:r,clearcoat:s,clearcoatRoughness:a,normalScale:o,age:l=0,fade:c=0}={}){let h=typeof i=="string"?new en({color:i,flatShading:r??!1}):i,u=h;r!==void 0?u.flatShading=r:typeof i=="string"&&(u.flatShading=!1),(t==="glaze"||s!==void 0)&&(u=new be({color:h.color.clone(),map:h.map??null,side:h.side,flatShading:r??!1,transparent:h.transparent,opacity:h.opacity,depthWrite:h.depthWrite,metalness:t==="glaze"?.04:h.metalness??0,clearcoat:s??(t==="glaze"?.88:.45),clearcoatRoughness:a??(t==="glaze"?.13:.22),ior:1.52,envMapIntensity:t==="glaze"?1.35:1.15}));let d=u.map,m=e0(t),g=nr(),p=g.getContext("2d");p.fillStyle="#"+u.color.getHexString(),p.fillRect(0,0,kt,kt),d&&p.drawImage(d.image,0,0,kt,kt);let v=p.getImageData(0,0,kt,kt),f=m.albedo.getContext("2d").getImageData(0,0,kt,kt).data;for(let x=0;x<v.data.length;x+=4){let b=f[x]/199;v.data[x]=Math.min(255,v.data[x]*b),v.data[x+1]=Math.min(255,v.data[x+1]*b),v.data[x+2]=Math.min(255,v.data[x+2]*b)}if(p.putImageData(v,0,0),p.drawImage(m.pigment,0,0),l>0||c>0){let x=p.getImageData(0,0,kt,kt),b=x.data,y=Xt(l),E=Xt(c),N=["iron","zinc","enamel"].includes(t),B=t==="veneer"||t==="timber",A=t==="veneer"||N?[104,94,82]:B?[200,167,122]:[239,230,207],G=N||B||t==="bakelite";for(let P=0;P<kt;P++)for(let R=0;R<kt;R++){let F=(P*kt+R)*4,k=R/kt,J=1-P/kt,V=In(k,J,18,12,67),S=1-Xt(Math.min(k,1-k,J,1-J)*14),U=G?In(k,J,36,24,67):0,K=In(k,J,8,8,71),$=G&&K>.6?Xt((U-1+y*(.06+.19*S))*28):0,W=.35*y*Xt(1-J/.2)*(.48+.52*V),j=N?.3*y*Xt((In(k,J,56,3,92)-.6)*3):0,q=.299*b[F]+.587*b[F+1]+.114*b[F+2],X=E?1+.06*(2*V-1):1;for(let C=0;C<3;C++){let Q=(b[F+C]*(1-E)+q*E)*X;Q=Q*(1-$)+A[C]*$,Q*=1-W*(1-[107,90,67][C]/255),b[F+C]=Q*(1-j)+[138,75,42][C]*j}}p.putImageData(x,0,0)}u.color.set(16777215),u.map=bs(g,d,!0),u.bumpMap=bs(m.relief,d),u.normalMap=bs(m.normal,d);let _=o??(n?n*320:.65);return u.normalScale=new mt(_,_),u.roughnessMap=bs(m.gloss,d),u.roughness=1,u.bumpScale=n??Ms[t][1],["enamel","zinc","iron"].includes(t)?(u.metalnessMap=bs(m.metal,d),u.metalness=e??(t==="enamel"?.58:t==="zinc"?.75:.68)):e!==void 0&&(u.metalness=e),u.userData.surface=t,u}function ul(i){let t=nr(),e=t.getContext("2d"),n=e.createImageData(kt,kt),r=n.data;for(let o=0;o<kt;o++)for(let l=0;l<kt;l++){let c=o/(kt-1),h=l/(kt-1)*2-1,u=l/kt,d=o/kt,m=In(u,d,6,8,i+22),g=In(u,d,32,38,i),p=er(l,o,i),v=Math.abs(h+.035*Math.sin(c*9+i)),f=hl(Xt((c-.67)/.07)),_=Math.pow(.5+.5*Math.cos(zn*(v*3.1-c*6+.34*m)),8),x=Xt((v-.35+.24*hl(Xt((c-.52)/.16)))*16),b=.5+.5*Math.sin(zn*(h*3.2+c*1.4+.42*m)),y=x*Xt((m*.38+g*.24+b*.2+.26)*2.4-.54);y*=1-f*(.78+.2*g);let E=y*Xt((p+.42*g-1.08)*4.5),N=Xt((c-.7)/.3),B=[239+(125+44*N-239)*f,230+(154+30*N-230)*f,204+(60+30*N-204)*f],A=[158+30*m,42+18*g,23+10*g],G=1-.15*b**5*(.24+.76*c),P=4*(o*kt+l);for(let R=0;R<3;R++){let F=B[R]*(.88+.15*g+.11*_);r[P+R]=Math.min(255,(F*(1-y)+A[R]*y)*(1-.28*E)*G)}r[P+3]=255}e.putImageData(n,0,0);let s=bs(t,null,!0),a=Et(new en({map:s,side:se,flatShading:!1}),"cabbage",{clearcoat:.35,clearcoatRoughness:.38,normalScale:.78});return s.dispose(),a}var Rt=Math.PI*2,Oh=i=>Math.max(0,Math.min(1,i)),Zt=i=>(i=Oh(i),i*i*(3-2*i));var yt=(i,t,e)=>Oh((i-t)/(e-t)),Ss=i=>i**3,De=i=>1-(1-i)**3;var di=(i,t=3,e=5)=>Math.exp(-e*i)*Math.cos(Rt*t*i),ue=i=>4*i*(1-i),Ke=(i,t)=>Math.sin(Rt*t*i),Fh=i=>new D(...i),Dt=(i,t={})=>new en({color:i,roughness:.76,flatShading:!1,...t});function he(i,t,e=0,n=0,r=0){let s=new Ce;return s.name=t,s.position.set(e,n,r),i.add(s),s}function ge(i,t,e,n=0,r=0,s=0){let a=new Gt(t,typeof e=="object"?e:Dt(e));return a.position.set(n,r,s),a.castShadow=!0,a.receiveShadow=!0,a.name=i.name+"-surface-"+(i.children.length+1),i.add(a),a}var Pe=(i,t,e,n,r,s=0,a=0,o=0)=>ge(i,new An(t,e,n),r,s,a,o);function It(i,t,e,n,r,s,a=0,o=0,l=0,c=3){let h=Math.min(r,t*.35,e*.35,n*.35),u=Math.max(1e-4,t-2*h),d=Math.max(1e-4,e-2*h),m=Math.max(1e-4,n-2*h),g=new ln,p=u/2,v=d/2;g.moveTo(-p,-v),g.lineTo(p,-v),g.lineTo(p,v),g.lineTo(-p,v),g.closePath();let f=new mn(g,{depth:m,bevelEnabled:!0,bevelThickness:h,bevelSize:h,bevelSegments:c,curveSegments:c});f.translate(0,0,-m/2),f.computeVertexNormals();let _=f.attributes.position,x=f.attributes.normal,b=f.attributes.uv;for(let y=0;y<_.count;y++){let E=_.getX(y),N=_.getY(y),B=_.getZ(y),A=Math.abs(x.getX(y)),G=Math.abs(x.getY(y)),P=Math.abs(x.getZ(y));A>=G&&A>=P?b.setXY(y,B/n+.5,N/e+.5):G>=A&&G>=P?b.setXY(y,E/t+.5,B/n+.5):b.setXY(y,E/t+.5,N/e+.5)}return b.needsUpdate=!0,ge(i,f,s,a,o,l)}var vt=(i,t,e,n,r,s=0,a=0,o=0,l=24)=>ge(i,new Zn(t,e,n,l),r,s,a,o);function ee(i,t,e,n,r,s=0,a=0,o=0,l=24,c=14){let h=ge(i,new rs(1,l,c),r,s,a,o);return h.scale.set(t/2,e/2,n/2),h}function zt(i,t,e,n,r,s=12,a=n){let o=Fh(t),l=Fh(e),c=l.clone().sub(o),h=o.clone().lerp(l,.5),u=vt(i,a,n,c.length(),r,h.x,h.y,h.z,s);return u.quaternion.setFromUnitVectors(new D(0,1,0),c.normalize()),u}function _e(i,t,e,n,r=24,s=10){return ge(i,new On(new Zi(t.map(Fh)),r,e,s,!1),n)}var Ie=(i,t,e,n=36,r=0,s=0,a=0)=>ge(i,new is(t.map(o=>new mt(...o)),n),e,r,s,a),Se=(i,t,e,n,r=0,s=0,a=0,o=36,l=12)=>ge(i,new oi(t,e,l,o),n,r,s,a);function ze(i,t=512){let e=document.createElement("canvas");e.width=e.height=t,i(e.getContext("2d"),t);let n=new wn(e);return n.colorSpace=Ae,n.anisotropy=8,n}function Kd(){return ze((i,t)=>{i.fillStyle="#c94a71",i.fillRect(0,0,t,t);for(let n=0;n<160;n++){let r=n*193%499/499*t,s=n*317%503/503*t,a=16+n%5*9;i.fillStyle=n%2?"rgba(235,112,148,.07)":"rgba(145,35,72,.06)",i.beginPath(),i.arc(r,s,a,0,Rt),i.fill()}let e=t/256;for(let[n,r,s,a]of[[42,56,33,.3],[164,144,37,1.2],[214,34,25,.7],[48,205,29,1.5]]){i.save(),i.translate(n*e,r*e),i.rotate(a);let o=s*e;for(let[l,c,h]of[[o*.94,o*.75,-.7],[-o*.9,-o*.73,-.6]])i.fillStyle="#6c8c5e",i.beginPath(),i.ellipse(l,c,o*.32,o*.72,h,0,Rt),i.fill();for(let l=0;l<5;l++)i.rotate(Rt/5),i.fillStyle="#f0e9d6",i.beginPath(),i.ellipse(0,-o*.54,o*.4,o*.58,0,0,Rt),i.fill();i.fillStyle="#deb442",i.beginPath(),i.arc(0,0,o*.26,0,Rt),i.fill(),i.restore()}},512)}function dl(i,t,e,n=24,r=s=>s/(t.length-1)){let s=[],a=[],o=[];t.forEach(([c,h,u,d=0,m=0],g)=>{for(let p=0;p<=n;p++){let v=p/n*Rt;if(s.push(d+h*Math.sin(v),c,m+u*Math.cos(v)),a.push(p/n,r(g)),g&&p){let f=g*(n+1)+p;o.push(f-n-2,f-n-1,f,f-n-2,f,f-1)}}});let l=new ie;return l.setIndex(o),l.setAttribute("position",new Tt(s,3)),l.setAttribute("uv",new Tt(a,2)),l.computeVertexNormals(),ge(i,l,e)}function Ne(i,t=.07){i.material=i.material.clone();let e=i.geometry,n=e.attributes.position,r=[];for(let s=0;s<n.count;s++){let a=n.getX(s),o=n.getY(s),l=n.getZ(s),c=.5+.35*Math.sin(a*113+o*71+l*53)+.15*Math.cos(a*23-o*47+l*89),h=1-t*c;r.push(h,h,h)}e.setAttribute("color",new Tt(r,3)),i.material.vertexColors=!0}var Jd=new WeakMap;function Ge(i,t={}){let e=new Ce;e.name=i;let n=he(e,"motion"),r={};function s(o,l=n,c=0,h=0,u=0){return r[o]=he(l,o,c,h,u)}function a(o,l,c){let h=[],u=new Set,d=new Set,m=new Set,g=0;e.traverse(P=>{if(P!==e&&P.isGroup&&h.push([P,P.position.clone(),P.quaternion.clone(),P.scale.clone()]),!!P.isMesh){u.add(P.geometry),g+=(P.geometry.index?.count??P.geometry.attributes.position.count)/3;for(let R of[].concat(P.material)){d.add(R);for(let F of Object.values(R))F?.isTexture&&m.add(F)}}});let p=0,v=null,f=null,_=!1,x=0,b=.15,y=P=>1-Oh(Math.min(P,o-P)/b);function E(P){let R=Math.min(P,b),F=Math.max(0,P-o+b);return R-R*R/(2*b)+F*F/(2*b)}function N(P,R,F){for(let[k,J,V,S]of h)k.position.copy(J),k.quaternion.copy(V),k.scale.copy(S);l(P,R,F,F?y(R*o):1),n.position.y+=x}let B={root:e,parts:r,triangles:g,idleEnabled:t.idle!==!1,update(P){_||!Number.isFinite(P)||P<0||(B.idleEnabled&&(p+=v===null?P:E(Math.min(o,v+P))-E(v)+Math.max(0,v+P-o)),v!==null&&(v+=P,v>=o&&(v=null,f?.(),f=null)),N(B.idleEnabled?p:0,v===null?0:v/o,v!==null))},playGag(){if(_)return Promise.resolve();c?.(B.idleEnabled?p:0),f?.(),v=0;let P=new Promise(R=>{f=R});return B.update(0),P},dispose(){Jd.delete(B),_=!0,f?.(),f=null,e.removeFromParent();for(let P of[...u,...d,...m])P.dispose()}};e.userData.sculptRuntime={parts:Object.keys(r),front:"+Z",metersPerUnit:1},B.update(0),e.updateMatrixWorld(!0);let A=new D,G=1/0;return e.traverseVisible(P=>{if(!P.isMesh)return;let R=P.geometry.attributes.position;for(let F=0;F<R.count;F++)G=Math.min(G,A.fromBufferAttribute(R,F).applyMatrix4(P.matrixWorld).y)}),x=Number.isFinite(G)?-G:0,Jd.set(B,P=>{let R=new Be,F=1/0;try{for(let k=0;k<=P;k++)N(0,k/P,!0),e.updateWorldMatrix(!0,!0),R.makeEmpty(),e.traverseVisible(J=>{if(!J.isMesh)return;let V=J.geometry.attributes.position;for(let S=0;S<V.count;S++)R.expandByPoint(A.fromBufferAttribute(V,S).applyMatrix4(J.matrixWorld))}),F=Math.min(F,R.min.y),R.min.y<-.002&&console.warn(i,"below ground at",k/P,R.min.y)}finally{B.update(0),e.updateWorldMatrix(!0,!0)}return F}),console.info(i,g,"triangles"),B.update(0),B}return{root:e,stage:n,parts:r,part:s,finish:a}}function $d(i={}){let{stage:t,parts:e,part:n,finish:r}=Ge("mompe",i),s=i.proportions!=="metric",a=Kd();a.wrapT=a.wrapS=tn,a.repeat.set(1.45,1.45);let o=Et(Dt("#ffffff",{map:a,side:se,flatShading:!1}),"textile",{normalScale:.35,fade:.2}),l=Et(Dt("#b83e64",{side:se,flatShading:!1}),"textile",{normalScale:.42}),c=Et("#9a7751","timber",{normalScale:.65,flatShading:!0,age:.55,fade:.16}),h=Et("#c49f72","timber",{normalScale:.4}),u=Et("#b39a6d","canvas",{normalScale:.55}),d=Et("#9f937d","stone",{flatShading:!0,normalScale:.65}),m=Dt("#7e894c",{roughness:.82});for(let[U,K]of[["L",-.64],["R",.64]]){let $=n("post"+U,t,K),W=vt($,.072,.088,1.6,c,0,.8,0,9),j=W.geometry.attributes.position;for(let C=0;C<j.count;C++){let Q=j.getX(C),nt=j.getZ(C),T=1+.08*Math.sin(4*Math.atan2(nt,Q)+j.getY(C)*3);j.setXYZ(C,Q*T,j.getY(C),nt*T)}W.geometry.computeVertexNormals();for(let C=0;C<5;C++){let Q=C*2.4;ee($,.045,.064,.034,"#6f7a3c",.078*Math.sin(Q),.07+C*.073,.078*Math.cos(Q),7,4)}W.rotation.z=K*.045,Ne(W,.14);for(let[C,Q,nt]of[[.68,1,.018],[1.06,-1,.016]])ee($,nt*2.1,nt*1.8,nt*2,"#7b5d40",Q*.075,C,.012,10,6);let q=-K*.045*.72;for(let C=0;C<3;C++){let Q=ge($,new oi(.082,.014,10,24),u,q,1.46+C*.024,0);Q.rotation.x=Math.PI/2+(C-1)*.04}let X=Math.sign(K);_e($,[[q+X*.065,1.48,.042],[q+X*.09,1.43,.056],[q+X*.104,1.35,.04]],.0095,u,10,7),_e($,[[q+X*.055,1.46,.052],[q+X*.075,1.4,.066],[q+X*.084,1.33,.058]],.008,u,10,7);for(let C=0;C<6;C++){let Q=C*Rt/6+(K<0?.2:.8),nt=.092+C%2*.024,T=ee($,.078+C%3*.02,.048+C%2*.016,.07,d,nt*Math.cos(Q),.024,nt*Math.sin(Q),7,4);T.rotation.y=Q}for(let C=0;C<7;C++){let Q=C*.85+(K<0?0:1.2),nt=.074*Math.cos(Q),T=.074*Math.sin(Q);zt($,[nt,.01,T],[nt*1.45,.085+C%3*.026,T*1.45],.008,m,5,.001)}}let g=n("line",t,0,1.51),p=U=>-.133*(1-(U/.67)**2);for(let U of[0,Math.PI]){let K=Array.from({length:101},($,W)=>{let j=-.67+1.34*W/100,q=j*8*Rt+U;return[j,p(j)+.005*Math.cos(q),.005*Math.sin(q)]});_e(g,K,.006,u,120,5)}for(let U of[-.42,.4]){let K=p(U);zt(g,[U,K,0],[U-.014,K-.028,.006],.0024,u,4,6e-4),zt(g,[U,K,0],[U+.016,K-.024,-.005],.0024,u,4,6e-4)}let v=s?.24:.202,f=p(v),_=n("pants",g,v,f),x=he(_,"waist",-v/(s?1.34:1),-.002);_.scale.set(s?1.34:1,s?1.36:1,1),e.pants.waist=x;let b=dl(x,[[-.052,.25,.086],[-.038,.258,.092],[-.022,.254,.088],[-.006,.26,.091],[.004,.248,.084]],l,40),y=Et(Dt("#e3a7b9",{side:se}),"textile",{normalScale:.25}),E=dl(x,[[-.048,.23,.076],[-.002,.236,.078]],y,32),N=b.geometry.attributes.position;for(let U=0;U<N.count;U++){let K=Math.atan2(N.getX(U)/.248,N.getZ(U)/.09),$=1+.042*Math.cos(K*24)+.012*Math.sin(K*9);N.setXYZ(U,N.getX(U)*$,N.getY(U)+.004*Math.sin(K*12),N.getZ(U)*$*(1-Zt((N.getY(U)+.052)/.056)*.94))}b.geometry.computeVertexNormals();let B=E.geometry.attributes.position;for(let U=0;U<B.count;U++)B.setZ(U,B.getZ(U)*(1-.94*Zt((B.getY(U)+.052)/.056)));E.geometry.computeVertexNormals();let A=[],G=[],P=.89,R=6,F=28;for(let[U,K]of[["L",-1],["R",1]]){let q=function(X,C){let Q=Zt((X-.14)/.42),nt=Zt((X-.78)/.22),T=Math.sin(Math.PI*Math.pow(X,.92)),w=.1+.065*T-.032*nt,H=.118+.05*Q+.014*Math.sin(X*2.4),z=Math.sin(C),M=Math.cos(C),I=Math.cos(7*C+2*X+K*.6),Y=(.018*(1-Zt(X/.3))+.018*nt+.01)*I+.006*Math.cos(4*C-5*X),Z=K*.125+z*.124,st=K*z<0?.72:1+.4*T*Q,lt=K*H+z*(w+Y)*st,rt=Z*(1-Q)+lt*Q,ut=M*(.085+.055*T+Y*(.5+.5*Q))*(1-.36*nt),ct=.008*Math.sin(6*C+X*7+K)*Math.sin(Math.PI*X);return[rt,-.044-P*X+ct,ut]},$=[],W=[],j=x;for(let X=0;X<R;X++){let C=K*.138,Q=he(j,"leg"+U+X,X?0:C,X?-P/R:-.044,0),nt=[],T=[],w=[];for(let M=0;M<4;M++){let I=(X+M/3)/R;for(let Y=0;Y<=F;Y++){let Z=Math.PI+Y*Rt/F,[st,lt,rt]=q(I,Z);if(nt.push(st-C,lt+.044+X*P/R,rt),T.push(.5+st/.52+.035*Math.sin(2*Z),1+lt/.56),M&&Y){let ut=M*(F+1)+Y;w.push(ut-F-2,ut,ut-F-1,ut-F-2,ut-1,ut)}}}let H=new ie;H.setIndex(w),H.setAttribute("position",new Tt(nt,3)),H.setAttribute("uv",new Tt(T,2)),H.computeVertexNormals();let z=ge(Q,H,o);if(W.push(z),z.frustumCulled=!1,X===R-1){let M=dl(Q,[[0,.07,.054],[-.025,.073,.056],[-.05,.07,.054]],l,48);M.position.set(K*(.03+.014*Math.sin(2.4)),-P/R+.018,0);let I=M.geometry.attributes.position;for(let Z=0;Z<I.count;Z++){let st=Math.atan2(I.getX(Z),I.getZ(Z)),lt=1+.055*Math.cos(st*22);I.setXYZ(Z,I.getX(Z)*lt,I.getY(Z),I.getZ(Z)*lt)}M.geometry.computeVertexNormals();let Y=vt(Q,.06,.056,.03,y,K*(.03+.014*Math.sin(2.4)),-P/R+.002,0,20);Y.scale.z=.78}$.push(Q),j=Q}_["leg"+U]=$,A.push($),G.push(W)}let k=[];for(let[U,K]of[["L",-v],["R",v]]){let $=n("pin"+U,g,K,f,0);for(let j of[-.009,.009]){let q=he($,"jaw",0,.026,0);U==="L"&&k.push(q);let X=It(q,.03,.122,.016,.003,h,0,-.001,j,2);X.rotation.x=j*7.5,Pe(q,.026,.016,.004,"#8f6e49",0,-.042,j*.45)}let W=vt($,.012,.012,.036,"#7a7368",0,.026,.002,14);W.rotation.z=Math.PI/2;for(let j of[-.017,.017])Se($,.012,.0025,"#635d53",j,.026,.002,16,6).rotation.y=Math.PI/2,_e($,[[j,.034,.008],[j,.016,.014],[j,-.002,.01]],.0022,"#635d53",8,5)}function J(U){return De(yt(U,.12,.32))*(1-Zt(yt(U,.4,.64)))}let V=[.16,.22,.28,.32,.35,.38],S=G.map(U=>U[0].geometry.attributes.position.array.slice(0,3*(F+1)));return r(2.5,(U,K,$,W)=>{let j=J(K)-.07*ue(yt(K,0,.12)),q=De(yt(K,.24,.34))*(1-Zt(yt(K,.6,.83))),X=W*Math.min(1,U*3);g.rotation.x=.12*j+.02*X*Ke(U,.58),_.rotation.z=.49*q,A.forEach((nt,T)=>nt.forEach((w,H)=>{let z=K-.06*H,M=J(z)-.07*ue(yt(z,0,.12));w.rotation.x=V[H]*M+(.05+.04*H)*M*Ke(K*2.5-H*.09,3)+.018*X*Ke(U-H*.12+T*.7,.57)}));let C=new D;G.forEach((nt,T)=>{let w=nt[0].geometry.attributes.position,H=A[T][0].quaternion.clone().invert();for(let z=0;z<=F;z++)C.fromArray(S[T],3*z).applyQuaternion(H),w.setXYZ(z,C.x,C.y,C.z);for(let z=0;z<nt.length-1;z++){let M=nt[z].geometry.attributes.position,I=nt[z+1].geometry.attributes.position,Y=A[T][z+1];Y.updateMatrix();for(let Z=0;Z<=F;Z++)C.fromBufferAttribute(I,Z).applyMatrix4(Y.matrix),M.setXYZ(3*(F+1)+Z,C.x,C.y,C.z);M.needsUpdate=!0,nt[z].geometry.computeVertexNormals(),nt[z].geometry.computeBoundingSphere()}}),e.pinL.position.y=f+.06*q,e.pinL.rotation.z=.6*q;let Q=.1*ue(yt(K,.83,.862));e.pinL.scale.set(1+Q/2,1-Q,1+Q/2),k.forEach((nt,T)=>nt.rotation.x=(T?1:-1)*.35*q)})}function Qd(i={}){let{stage:t,parts:e,part:n,finish:r}=Ge("walker-cart",i),s=n("body",t,0,.155),a=Et("#a9a8a0","zinc",{age:.6,fade:.16,metalness:.46,normalScale:.3}),o=Et("#8f8e86","iron",{age:.6,metalness:.5,normalScale:.35}),l=Et("#433f3a","rubber",{normalScale:.4}),c=Et("#855e42","rubber",{normalScale:.35}),h=Et("#ad905e","zinc",{metalness:.65,normalScale:.25});function u(C,Q,nt,T,w,H,z,M){let I=Math.min(.028,nt*.42),Y=new ln,Z=Q/2-I,st=T/2-I;Y.moveTo(-Z+I,-st),Y.lineTo(Z-I,-st),Y.quadraticCurveTo(Z,-st,Z,-st+I),Y.lineTo(Z,st-I),Y.quadraticCurveTo(Z,st,Z-I,st),Y.lineTo(-Z+I,st),Y.quadraticCurveTo(-Z,st,-Z,st-I),Y.lineTo(-Z,-st+I),Y.quadraticCurveTo(-Z,-st,-Z+I,-st);let lt=new mn(Y,{depth:Math.max(.004,nt-2*I),bevelEnabled:!0,bevelSize:I,bevelThickness:I,bevelSegments:4,curveSegments:6});lt.rotateX(-Math.PI/2),lt.translate(0,-nt/2+I,0),lt.computeVertexNormals();let rt=lt.attributes.uv,ut=lt.attributes.position;for(let dt=0;dt<ut.count;dt++)rt.setXY(dt,ut.getX(dt)/Q+.5+.08*ut.getY(dt)/nt,.5+ut.getZ(dt)/T);let ct=new Gt(lt,M);return ct.position.set(w,H,z),ct.name=C.name+"-upholstery",ct.castShadow=ct.receiveShadow=!0,C.add(ct),ct}let d=ze((C,Q)=>{C.fillStyle="#34426b",C.fillRect(0,0,Q,Q);let nt=Q/256;for(let[T,w,H,z]of[[60,82,34,.18],[180,162,36,1.05],[220,44,24,.75],[46,214,28,1.45]]){C.save(),C.translate(T*nt,w*nt),C.rotate(z);let M=1.2*H*nt;C.strokeStyle="#7a8656",C.lineWidth=3.2*nt,C.beginPath(),C.moveTo(0,0),C.quadraticCurveTo(M*.65,M*.65,M*1.15,M*1.05),C.stroke(),C.fillStyle="#7c8856",C.beginPath(),C.ellipse(M*.92,M*.74,13*nt,31*nt,-.75,0,Rt),C.fill(),C.beginPath(),C.ellipse(M*.45,M*1.04,12*nt,26*nt,.35,0,Rt),C.fill(),C.fillStyle="#b9ab8a";for(let I=0;I<5;I++)C.rotate(Rt/5),C.beginPath(),C.ellipse(0,-M*.5,M*.42,M*.48,0,0,Rt),C.fill();C.fillStyle="#8d8063",C.beginPath(),C.arc(0,0,6.2*nt,0,Rt),C.fill(),C.restore()}},512),m=Et(Dt("#ffffff",{map:d}),"canvas",{normalScale:.42,fade:.2}),g=Et("#2b334f","canvas",{normalScale:.35});for(let C of[-.188,.206])It(s,.472,.258,.018,.006,m,0,.167,C,2);for(let C of[-.228,.228])It(s,.018,.258,.396,.006,m,C,.167,.009,2);Pe(s,.462,.018,.402,g,0,.042,.009),Pe(s,.438,.01,.378,"#3a415b",0,.052,.009);let p=n("basketContents",s,0,.058,.009),v=Et("#8da356","cabbage",{normalScale:.55});ee(p,.18,.13,.15,v,-.09,.075,-.06,14,10);let f=vt(p,.04,.034,.18,"#ece5ce",.08,.055,-.08,16);f.rotation.z=1.18,f.rotation.y=.3;let _=vt(p,.04,.028,.045,"#7da350",.015,.082,-.06,14);_.rotation.z=1.18,_.rotation.y=.3,It(p,.16,.09,.13,.01,Et("#b99768","canvas",{normalScale:.6}),.09,.05,.07,2),It(p,.15,.055,.12,.014,Et("#8f4a53","textile",{normalScale:.5}),-.08,.035,.09,2);let x=new be({color:"#c43928",roughness:.28,clearcoat:.55}),b=new be({color:"#df6d26",roughness:.32,clearcoat:.45});ee(p,.075,.072,.075,x,-.08,.09,.09,12,8),ee(p,.072,.07,.072,x,-.01,.085,.11,12,8),ee(p,.068,.056,.068,b,.07,.105,.06,12,8);for(let C of[-.24,.24]){let Q=It(s,.018,.142,.235,.007,m,C,.146,.015,2);Q.rotation.z=Math.sign(C)*.05,_e(s,[[C,.215,-.105],[C+.006*Math.sign(C),.211,0],[C,.215,.135]],.006,m,10,6)}let y=n("lid",s,0,.304,-.194);u(y,.496,.062,.436,0,0,.212,m),It(y,.44,.012,.38,.003,g,0,-.027,.212,1),zt(y,[-.2,-.028,.025],[.2,-.028,.025],.009,o,10),It(y,.046,.078,.016,.004,c,0,-.022,.432,2),vt(y,.01,.01,.01,h,0,-.038,.441,14).rotation.x=Math.PI/2;for(let C of[-.248,.248])zt(s,[C,0,.218],[C,.592,-.198],.0145,a,12),zt(s,[C,0,-.22],[C,.246,.174],.0135,a,12),It(s,.028,.028,.028,.004,o,C,.244,.172,2),zt(s,[C,.018,-.252],[C,.018,.244],.0145,a,12),It(s,.034,.034,.034,.005,o,C,.018,.22,2),It(s,.032,.032,.032,.005,o,C,.018,-.216,2);for(let C of[-.21,.228])zt(s,[-.248,.034,C],[.248,.034,C],.0145,a,12);let E=n("handle",s);_e(E,[[-.248,.018,-.216],[-.242,.31,-.135],[-.236,.645,-.238],[-.19,.69,-.245],[0,.69,-.245],[.19,.69,-.245],[.236,.645,-.238],[.242,.31,-.135],[.248,.018,-.216]],.0165,a,44,12);for(let C of[-.108,.108])zt(E,[C-.088,.69,-.245],[C+.088,.69,-.245],.025,l,16),Se(E,.025,.003,l,C-.086,.69,-.245,16,8).rotation.y=Math.PI/2,Se(E,.025,.003,l,C+.086,.69,-.245,16,8).rotation.y=Math.PI/2;let N=u(E,.416,.172,.05,0,.498,-.174,m);N.rotation.x=-.16;for(let C of[-.222,.222]){It(E,.038,.092,.048,.006,o,C,.492,-.186,2);let Q=vt(E,.012,.012,.014,o,C*1.08,.492,-.186,8);Q.rotation.z=Math.PI/2}let B=Et("#79786f","textile");for(let C of[-1,1])_e(s,[[C*.232,.043,.202],[C*.236,.102,.208],[C*.236,.268,.208],[C*.228,.292,.203]],.004,B,10,6);let A=Et("#6a655c","rubber",{age:.32}),G=[];for(let[C,Q,nt,T]of[["FL",-.244,.224,!0],["FR",.244,.224,!0],["BL",-.248,-.214,!1],["BR",.248,-.214,!1]]){let w=T?.08:.105,H=n("wheel"+C,t,Q,w,nt),z=he(H,"spin");if(H.spin=z,T){vt(H,.026,.026,.022,o,0,.095,-.018,16);for(let Z of[-1,1])zt(H,[Z*.028,0,0],[Z*.024,.086,-.018],.0095,a,8);It(H,.064,.015,.034,.004,a,0,.085,-.018,2)}else for(let Z of[-1,1])zt(H,[Z*.027,0,0],[Z*.023,.082,0],.0095,a,8);let M=vt(z,w,w,T?.044:.05,A,0,0,0,28);M.material=[A,l,l],M.rotation.z=Math.PI/2;let I=vt(z,w*.56,w*.56,T?.048:.054,"#635f56",0,0,0,20);I.rotation.z=Math.PI/2,vt(z,.019,.019,T?.056:.062,h,0,0,0,14).rotation.z=Math.PI/2;let Y=T?4:5;for(let Z=0;Z<Y;Z++){let st=Z*Rt/Y;for(let lt of[-1,1])zt(z,[lt*.025,0,0],[lt*.025,w*.56*Math.cos(st),w*.56*Math.sin(st)],.0058,"#7f796d",6)}G.push({swivel:H,R:w})}let P=n("bundle",y,0,.03,.215),R=ze((C,Q)=>{C.fillStyle="#b08f63",C.fillRect(0,0,Q,Q),C.fillStyle="#6f6a3a";for(let nt=0;nt<Q;nt+=Q/7)C.fillRect(nt,0,3,Q),C.fillRect(0,nt,Q,3),C.fillRect(nt+7,0,1,Q),C.fillRect(0,nt+7,Q,1);C.fillStyle="rgba(155,134,98,.18)";for(let nt=0;nt<Q;nt+=4)C.fillRect(0,nt,Q,1.3)},512);R.center.set(.5,.5),R.rotation=.36;let F=Et(Dt("#ffffff",{map:R}),"canvas",{normalScale:.35,flatShading:!0,fade:.16}),k=i.proportions==="metric"?.345:.365,J=ee(P,k,.19,.278,F,0,.084,0,14,9),V=J.geometry.attributes.position;for(let C=0;C<V.count;C++){let Q=V.getX(C),nt=V.getY(C),T=V.getZ(C),w=Math.atan2(T,Q),z=1+(.1*Math.cos(7*w+nt*2.8)+.045*Math.sin(11*w))*(.42+.58*nt)+.075*Math.sin(Q*17+nt*11+T*5);V.setXYZ(C,Q*z,nt*(1-.08*Math.max(0,nt)),T*z)}J.geometry.computeVertexNormals();let S=ee(P,.076,.052,.068,F,0,.165,.004,16,10);S.rotation.y=.22;for(let C of[-1,1]){let Q=ee(P,.09,.024,.07,F,C*.051,.17,-.01,18,10);Q.rotation.z=C*.16,Q.rotation.y=-C*.34,Q.rotation.x=-.08,_e(P,[[C*.018,.142,.016],[C*.062,.122,.052],[C*.104,.088,.076]],.008,F,10,6)}let U=e.onions=[],K=Dt("#f3efd8",{roughness:.58}),$=Dt("#e8e7c5",{roughness:.55}),W=Dt("#8fb053",{roughness:.5}),j=Dt("#486830",{roughness:.48}),q=Dt("#d8ceb0",{roughness:.75});for(let C=0;C<3;C++){let Q=he(P,"onion"+C,.009,.159,.012-C*.012),nt=[0,0,0],T=ee(Q,.03,.024,.024,K,nt[0],nt[1],nt[2],12,8);T.rotation.z=.45;for(let z=0;z<7;z++){let M=z*Rt/7,I=.0075;_e(Q,[[nt[0]-.008,nt[1]-.004,nt[2]],[nt[0]-.026,nt[1]-.012+.006*Math.sin(M),nt[2]+I*Math.cos(M)],[nt[0]-.044,nt[1]-.022+.008*Math.cos(M),nt[2]+I*1.3*Math.sin(M)]],.0014,q,6,5)}let w=[.065,.034,-.005],H=[.105,.054,-.008];zt(Q,nt,w,.0105,$,12,.0115),zt(Q,w,H,.01,W,12,.0105);for(let z=0;z<3;z++){let M=(z-1)*.012,I=(z-1)*.013,Y=[.225+C*.012+z*.008,.105+C*.018+M,-.018+I];zt(Q,H,Y,.0095,j,10,.004),ee(Q,.005,.006,.006,"#2d421d",Y[0],Y[1],Y[2],6,4)}U.push(Q)}function X(C){return C<.1?C*C/(2*.1*(1-.1)):C>1-.1?1-(1-C)**2/(2*.1*(1-.1)):(C-.1/2)/(1-.1)}return r(2,(C,Q)=>{let nt=-.03*Zt(yt(Q,0,.1))+1.03*Ss(yt(Q,.1,.4))-X(yt(Q,.7,.95)),T=De(yt(Q,.4,.43))*(1-Zt(yt(Q,.45,.57))),w=ue(yt(Q,.22,.31))+.55*ue(yt(Q,.31,.4)),H=.025*w,z=-.248;t.rotation.order="ZXY",t.rotation.z=H,t.rotation.x=.08*T;let M=t.rotation.x,I=.224,Y=I*Math.sin(M);t.position.set(z*(1-Math.cos(H))-Y*Math.sin(H),-z*Math.sin(H)+Y*Math.cos(H)+.008*w,nt+I*(1-Math.cos(M)));let Z=yt(Q,.43,.69);G.forEach(({swivel:rt,R:ut},ct)=>{rt.spin.rotation.x=nt/ut,ct<2&&(rt.rotation.y=(ct?1:-1)*.25*De(yt(Q,.4,.43))*di(Z,3,4)*(1-Zt(Z)))});let st=De(yt(Q,.4,.44))*(1-Zt(yt(Q,.44,.51)));y.rotation.x=-.45*st-.12*ue(yt(Q,.51,.57))-.04*ue(yt(Q,.57,.62)),p.rotation.z=.035*w;let lt=De(yt(Q,.4,.43))*di(Z,2.5,4)*(1-Zt(Z));U.forEach(rt=>{rt.rotation.y=-.9*lt})})}function Bh(i,t=1){let n=document.createElement("canvas");n.width=n.height=512;let r=n.getContext("2d"),s=r.createImageData(512,512),a=s.data,o=h=>Math.max(0,Math.min(1,h));for(let h=0;h<512;h++)for(let u=0;u<512;u++){let d=h/511,m=u/511*2-1,g=Math.sin(d*18+m*5+i)*.5+.5,p=o(1-Math.abs(m)/(.66-.36*d)),v=o((d-.16)*1.5)*o(Math.abs(m)*1.35+.24*g-.36)*1.45,f=o((d-.35)*2)*(1-p*.62),_=245-10*f+5*p,x=234-14*f*t+8*p,b=182-72*f*t+30*p,y=156+32*g,E=24+16*g,N=10,B=Math.min(.9,v*(.95-.25*t)),A=1-.15*Math.pow(Math.sin(m*15+d*10+i)*.5+.5,4),G=4*(h*512+u);a[G]=Math.min(255,(_*(1-B)+y*B)*A),a[G+1]=Math.min(255,(x*(1-B)+E*B)*A),a[G+2]=Math.min(255,(b*(1-B)+N*B)*A),a[G+3]=255}r.putImageData(s,0,0);let l=new wn(n);l.colorSpace=Ae;let c=Et(new en({map:l,side:se,flatShading:!1}),"cabbage",{clearcoat:.55,clearcoatRoughness:.22,normalScale:.52});return l.dispose(),c}function tp(i={}){let{root:t,stage:e,parts:n,part:r,finish:s}=Ge("kimchi",i),a=r("core",e,0,.029),o=n.leaves=[];i.proportions!=="metric"&&a.scale.set(1,1.03,1.02);let l=Dt("#efe3bd",{roughness:.4}),c=Dt("#f5e59c",{roughness:.34,side:se}),h=new be({color:"#a61b0a",roughness:.45,clearcoat:.35,clearcoatRoughness:.14}),u=new be({color:"#eab082",roughness:.28,clearcoat:.55}),d=new be({color:"#43642a",roughness:.34,clearcoat:.42}),m=Dt("#f2e6c8",{roughness:.45}),g=Dt("#e6cfa0",{roughness:.5}),p=he(a,"innerCore",.015,0,0),v=vt(p,.011,.034,.16,l,.085,0,0,18);v.rotation.z=-Math.PI/2,ee(p,.135,.046,.048,c,.125,0,0,18,10),ee(a,.052,.056,.058,"#dfd0ac",.027,0,0,18,10);let f=ee(a,.012,.049,.051,"#cbb58b",.007,0,0,18,8);f.rotation.x=.18;let _=ze((W,j)=>{let q=j/256;W.fillStyle="#cba66f",W.fillRect(0,0,j,j);for(let X=0;X<10;X++){W.beginPath();for(let C=0;C<=80;C++){let Q=C*Rt/80,nt=j*(.1+X*.038+.014*Math.sin(5*Q+X)+.008*Math.sin(11*Q)),T=j*.5+nt*Math.cos(Q),w=j*.5+nt*Math.sin(Q);C?W.lineTo(T,w):W.moveTo(T,w)}W.strokeStyle=X%3?"rgba(155,104,54,.48)":"rgba(242,218,168,.84)",W.lineWidth=(1.8+X%3)*q,W.stroke()}for(let X=0;X<2400;X++){let C=X*197%2411/2411*j,Q=(X*603+X*X*19)%2411/2411*j;W.fillStyle=X%4?"rgba(242,214,158,.45)":"rgba(128,84,38,.42)",W.fillRect(C,Q,1.5*q,2*q)}},512),x=ge(a,new qi(1,24),Dt("#ffffff",{map:_}),.0012,0,0);x.rotation.y=-Math.PI/2,x.scale.set(.025,.024,1);let b=Bh(1,1.15),y=[Bh(3,.95),Bh(9,.85)],E=[ul(7),ul(11),ul(15)],N=[],B=[];function A(W,j,q,X,C,Q,nt,T,w=0){for(let H=0;H<j;H++){let rt=function(ht,ft){let Lt=Math.sin(ht*Math.PI*.8)+.1*Math.pow(ht,2),At=Y?Zt((ht-.7)/.3):0,Jt=.004*Math.max(0,1-Math.abs(ft)/.2)+.3*I*Math.sin(.25)*At+(1+.15*At)*(.026+.046*Lt)*X*(1-w*Math.pow(ht,3)),St=M+ft*(.54+.44*Math.sin(ht*2.1))+.2*Math.sin(ht*3+H)*ht,Ot=X<.9?.55:1,Bt=((.0014+.0075*ht*ht)*Math.sin(ht*22+H*1.3+ft*4)*Math.pow(Math.abs(ft),1.3)+.0018*Math.sin(ft*9+ht*14+H))*Ot;return[I*ht-.01*Math.pow(Math.abs(ft),2)+.006*Math.cos(ft*6+H)*ht*ht,Math.max(-.027,(Jt+Bt)*Math.cos(St)+.04*Math.sin(Math.PI*ht*.88)+.003*Math.sin(ht*5+H)),(Jt+Bt)*Math.sin(St)]},z=he(a,W+H,.015,0,0);T.push(z);let M=H*Rt/j+C,I=q+.014*Math.sin(H*7.3),Y=W==="leaf";N.push({leaf:z,a:M,spread:X*.45});let Z=[],st=[],lt=[];Y&&Math.cos(M)>-.3&&B.push({leaf:z,point:new D(...rt(.8,.38))});let ut=16,ct=10;for(let ht=0;ht<=ut;ht++)for(let ft=0;ft<=ct;ft++){let Lt=ht/ut,At=(ft-ct/2)/(ct/2);if(Z.push(...rt(Lt,At)),lt.push(ft/ct,1-Lt),ht&&ft){let Nt=ht*(ct+1)+ft;st.push(Nt-ct-2,Nt-ct-1,Nt,Nt-ct-2,Nt,Nt-1)}}let dt=new ie;dt.setAttribute("uv",new Tt(lt,2)),dt.setIndex(st),dt.setAttribute("position",new Tt(Z,3)),dt.computeVertexNormals(),ge(z,dt,Q[H%Q.length]);for(let ht=0;ht<nt;ht++){let ft=.26+ht/Math.max(1,nt)*.56,Lt=(ht%2?1:-1)*(.12+ht%3*.17),At=rt(ft,Lt),Nt=rt(Math.min(.95,ft+.13),Lt*.72),Jt=ee(z,.048,.011,.024,h,(At[0]+Nt[0])*.5,At[1]*.89,At[2]*.89,7,5);if(Jt.rotation.x=M,ht%2===0){let St=Nt[0]-At[0],Ot=(Nt[1]-At[1])*.9,Bt=(Nt[2]-At[2])*.9,ve=It(z,Math.hypot(St,Ot,Bt),.005,.006,.001,u,(At[0]+Nt[0])*.5,At[1]*.9,At[2]*.9,1);ve.rotation.z=Math.atan2(Ot,St),ve.rotation.y=-Math.atan2(Bt,St)}else zt(z,[At[0],At[1]*.89,At[2]*.89],[At[0]+.022,At[1]*.89,At[2]*.89],.0034,d,6),ee(z,.0048,.0036,.0045,m,At[0]+.009,At[1]*.88,At[2]*.88,5,3);ee(z,.0028,.0018,.0026,g,Nt[0],Nt[1]*.89,Nt[2]*.89,4,3)}}}let G=n.budLeaves=[];A("budLeaf",5,.175,.34,.4,[b],1,G,.25);let P=n.heartLeaves=[];A("heartLeaf",7,.238,.56,.24,y,2,P,.12);let R=n.midLeaves=[];A("midLeaf",9,.278,.74,.18,y,4,R,.06),A("leaf",10,.314,1.07,0,E,4,o,0);let F=r("seasoningBits",a);for(let W=0;W<24;W++){let j=W*2.38,q=.22+.64*(W*13%23)/23,X=.028+.045*Math.sin(q*Math.PI*.86)-.01*q*q,C=Math.max(-.02,.04*Math.sin(Math.PI*q*.88)+X*Math.cos(j)),Q=X*Math.sin(j);if(W%4===0)zt(F,[q*.31+.016,C,Q],[q*.31+.038,C+.004,Q+.005],.0034,d,6);else if(W%4===2){let nt=It(F,.034,.0055,.0065,.0012,u,q*.31+.026,C*1.01,Q*1.01,1);nt.rotation.y=-j*.25,nt.rotation.z=.15*Math.cos(j)}else ee(F,.0065,.0045,.0055,h,q*.31+.02,C*1.02,Q*1.02,6,4)}let k=Dt("#8a3b1f",{roughness:.72,transparent:!0,opacity:.45,depthWrite:!1});for(let[W,j,q]of[[.025,.04,.036],[.072,-.043,.044],[-.01,-.012,.032]]){let X=vt(e,q,q,.002,k,W,.001,j,18),C=X.geometry.attributes.position;for(let Q=0;Q<C.count;Q++){let nt=C.getX(Q),T=C.getZ(Q),w=Math.atan2(T,nt),H=.93+.12*Math.cos(3*w+q*90)+.05*Math.sin(5*w);C.setXYZ(Q,nt*H,C.getY(Q),T*H)}X.geometry.computeVertexNormals(),X.scale.z=.7}let J=1.6,V=9.8;function S(W){if(W<.15)return-.3*Zt(yt(W,0,.15));if(W<.55)return-.3+1.9*De(yt(W,.15,.55));let j=yt(W,.55,.95);return 1.6*di(j,3,5)*(1-Zt(j))}function U(W){a.rotation.y=S(W);let j=De(yt(W,.16,.54))*(1-Zt(yt(W,.54,.9)));for(let{leaf:q,a:X,spread:C}of N){let Q=Math.cos(X),nt=Math.sin(X),T=j*C*(Q<0?.2:1);q.rotation.z=T*Math.max(0,Q),q.rotation.y=-T*(Q<0&&Math.abs(nt)<.25?.35:nt)}}let K=Array.from({length:14},(W,j)=>{let q=he(e,"flake"+j,0,.003,0),X=h.clone();return X.transparent=!0,X.depthWrite=!1,ee(q,.0085,.0045,.007,X,0,0,0,7,4),q.visible=!1,{g:q,material:X,onset:.21+j*.009,fadeEnd:.9+j*.0036}}),$=s(J,(W,j)=>{U(j);for(let q of K){let{g:X,material:C,onset:Q,fadeEnd:nt,origin:T,velocity:w,impact:H,rebound:z}=q;if(X.visible=!!T&&j>=Q&&j<nt,C.opacity=X.visible?1-Zt(yt(j,.85,nt)):0,!X.visible)continue;let M=(j-Q)*J,I=Math.max(0,M-H),Y=Math.min(I,2*z/V),st=Math.min(M,H)+.28*Y;X.position.copy(T).addScaledVector(w,st);let rt=I>0&&Y>=2*z/V?1:0;X.scale.set(1+.35*rt,1-.68*rt,1+.35*rt),X.position.y=I>0?.00225*X.scale.y+z*Y-.5*V*Y**2:T.y+w.y*M-.5*V*M**2}});return K.forEach((W,j)=>{let{point:q,leaf:X}=B[j%B.length];function C(T){return U(T),t.updateMatrixWorld(!0),e.worldToLocal(q.clone().applyMatrix4(X.matrixWorld))}let Q=1e-4;W.origin=C(W.onset),W.velocity=C(W.onset+Q).sub(W.origin).divideScalar(Q*J),W.velocity.y+=.56+.08*(j%4);let nt=W.velocity.y;W.impact=(nt+Math.sqrt(nt*nt+2*V*(W.origin.y-.00225)))/V,W.rebound=.28*(V*W.impact-nt)}),$.update(0),$}function ep(i={}){let{stage:t,part:e,finish:n}=Ge("tiller",i),r=Et("#4d7344","enamel",{age:.7,fade:.18,flatShading:!0,metalness:.36,normalScale:.35}),s=Et("#7d7768","iron",{metalness:.55,normalScale:.42}),a=Et("#685942","rubber",{age:.7,normalScale:.36}),o=Et("#433c32","rubber",{normalScale:.34}),l=Et("#8f6142","iron",{metalness:.3,normalScale:.45}),c=i.proportions!=="metric",h=e("chassis",t,0,c?.345:.325);Ne(It(h,.35,.13,.7,.014,r,0,.055,.28,2),.14);let u=ee(h,.37,.32,.48,"#5f6b4a",0,.04,.07,16,8);zt(h,[-.36,0,0],[.36,0,0],.058,s,16);for(let V of[-.15,.15])zt(h,[V,-.005,.58],[V,.01,.72],.017,s,10);_e(h,[[-.15,.006,.705],[-.12,-.052,.725],[.12,-.052,.725],[.15,.006,.705]],.016,s,12,8);let d=e("engine",h,0,c?.28:.19,c?.46:.6);c&&d.scale.set(1.22,1.25,1.12),Ne(It(d,.34,.27,.41,.015,o,0,.075,.02,2),.12),It(d,.356,.217,.383,.004,"#2b2822",0,.071,.01,1);for(let V=0;V<6;V++)It(d,.4,.014,.39,.004,s,0,-.024+V*.036,.01,1);let m=It(d,.4,.145,.44,.032,r,0,.272,.012,3);Ne(m,.12),vt(d,.056,.064,.026,s,0,.356,.05,8),It(d,.22,.085,.17,.014,s,0,.296,-.12,2);let g=e("radiator",d,0,.12,.305);Ne(It(g,.4,.375,.2,.016,r,0,0,0,3),.1),vt(g,.05,.05,.04,s,0,.201,0,12),It(g,.365,.325,.022,.005,s,0,-.006,.098,2),Pe(g,.325,.285,.016,"#2b2822",0,-.006,.1),vt(g,.115,.115,.014,"#1c1a16",0,-.006,.104,20).rotation.x=Math.PI/2;for(let V=0;V<8;V++)Pe(g,.01,.282,.01,s,(V-3.5)*.041,-.006,.112);for(let V=0;V<9;V++)Pe(g,.32,.009,.008,"#7b7160",0,(V-4)*.032,.114);for(let V of[-.162,.162])for(let S of[-.148,.148])vt(g,.01,.01,.012,s,V,S,.11,6).rotation.x=Math.PI/2;let p=e("flywheel",d,.295,.068,.045);p.rotation.y=Math.PI/2,Se(p,.25,.028,s,0,0,0,32,10);for(let V=0;V<6;V++){let S=V*Rt/6;zt(p,[0,0,0],[.244*Math.cos(S),.244*Math.sin(S),0],.018,s,8,.013)}vt(p,.06,.06,.074,l,0,0,0,16).rotation.x=Math.PI/2,vt(p,.028,.028,.092,s,0,0,0,6).rotation.x=Math.PI/2;let v=e("belt",d,p.position.x,p.position.y,p.position.z),f=(.075-d.position.z)/d.scale.z-p.position.z,_=.25*.9,x=.086,b=.12,y=Math.hypot(b,f),E=Math.atan2(b,-f),N=Math.asin((_-x)/y),B=vt(v,x,x,.07,s,.031,b,f,18);B.rotation.z=Math.PI/2;let A=Se(v,_,.011,s,.036,0,0,36,6);A.rotation.y=Math.PI/2;for(let V of[.033,.055]){let S=[];for(let[$,W,j,q,X]of[[0,0,_,E-N,Math.PI+E+N],[b,f,x,Math.PI+E+N,Rt+E-N]])for(let C=0;C<=14;C++){let Q=q+(X-q)*C/14;S.push(new D(V,$+j*Math.cos(Q),W+j*Math.sin(Q)))}let U=new Ji;S.forEach(($,W)=>U.add(new Ci($,S[(W+1)%S.length])));let K=new Gt(new On(U,72,.008,6,!0),o);K.castShadow=!0,v.add(K)}let G=e("exhaust",d,.148,.18,-.185);_e(G,[[0,.02,.04],[0,.09,0],[0,.16,-.01]],.036,s,10,12),vt(G,.042,.046,.28,s,0,.2,-.01,18),vt(G,.046,.048,.1,l,0,.18,-.01,18),Se(G,.039,.005,s,0,.34,-.01,20,8).rotation.x=Math.PI/2,vt(G,.034,.034,.012,"#191714",0,.338,-.01,18),c&&(G.scale.y=1.24);let P=e("exhaustCap",G,0,.35,-.038);vt(P,.024,.062,.028,s,0,.018,.028,16),It(P,.014,.012,.038,.002,s,0,-.002,.018,1);for(let V of[-1,1])zt(P,[V*.022,-.01,.028],[V*.022,.012,.028],.005,s,6);let R=e("handlebars",h,0,.108,-.01);c&&R.scale.set(1.02,1.06,.82);for(let V of[-1,1]){let S=[[V*.12,0,0],[V*.18,.12,-.28],[V*.245,.35,-.72],[V*.281,.63,-1.16],[V*.293,.7,-1.33]];_e(R,S,.028,r,24,10),zt(R,S.at(-1),[V*.298,.73,-1.43],.036,o,16);for(let K=0;K<4;K++)Se(R,.036,.004,o,V*(.294+K*.001),.708+K*.007,-1.35-K*.022,16,6).rotation.x=1.25;It(R,.044,.044,.048,.006,s,V*.282,.63,-1.18,2),zt(R,[V*.282,.618,-1.18],[V*.29,.57,-1.38],.012,s,8),_e(R,[[V*.282,.612,-1.18],[V*.25,.36,-.93],[V*.18,.16,-.45],[V*.13,.04,-.1]],.006,o,16,6);let U=It(R,.058,.078,.6,.008,r,V*.176,.185,-.39,2);U.rotation.x=.46,U.rotation.y=-V*.12}if(zt(R,[-.195,.225,-.46],[.195,.225,-.46],.015,r,10),zt(R,[0,.077,-.21],[0,.36,-.34],.01,s,10),ee(R,.048,.048,.048,o,0,.36,-.34,14,8),c){let V=ee(h,.42,.33,.64,r,0,.26,-.04,18,10);V.rotation.x=-.27,zt(h,[.08,.36,-.12],[.1,.65,-.3],.011,s,10),It(h,.042,.054,.032,.008,"#b2553a",.1,.65,-.3,2)}for(let[V,S]of[["L",-1],["R",1]]){let U=e("wheel"+V,t,S*(c?.358:.342),c?.395:.3155);U.rotation.y=Math.PI/2,U.scale.set(c?1.38:1.12,c?1.38:1.12,c?1.14:1);let K=Ie(U,[[.142,-.072],[.176,-.095],[.25,-.092],[.274,-.066],[.278,.066],[.25,.092],[.176,.095],[.142,.072]],o,32);K.rotation.x=Math.PI/2,vt(U,.154,.154,.044,r,0,0,0,28).rotation.x=Math.PI/2,Se(U,.164,.022,r,0,0,S*.014,28,8),vt(U,.074,.084,.114,r,0,0,0,8).rotation.x=Math.PI/2;for(let $=0;$<6;$++){let W=$*Rt/6;vt(U,.013,.013,.026,s,.106*Math.cos(W),.106*Math.sin(W),S*.028,6).rotation.x=Math.PI/2}for(let $=0;$<16;$++){let W=$*Rt/16,j=$%2?1:-1,q=It(U,.042,.016,.092,.005,a,.27*Math.sin(W),.27*Math.cos(W),j*.036,2);q.rotation.z=-W,q.rotateY(j*.48)}}let F=[];for(let V=0;V<6;V++){let S=he(G,"puff"+V,0,.35),U=Dt(["#2e2b27","#47433c","#605b53","#787369","#8f8a80","#3a3631"][V],{transparent:!0,depthWrite:!1}),K=V===5?.085:.04+V*.002;for(let[$,W,j,q]of[[0,0,0,1],[.32,.21,.09,.82],[-.25,.18,-.18,.74],[.04,.34,.23,.68]])ee(S,K*q,K*q,K*q,U,$*K,W*K,j*K,10,7);F.push([S,U])}let k=[.2,.298,.396,.494,.592,.69],J=d.position.y;return n(2.5,(V,S)=>{let U=yt(S,.08,.2),K=yt(S,.2,.69),$=yt(S,.69,.85),W=Rt*4*(.06*U**2+.49*K+.16*($-.5*$**2))/.63;p.rotation.z=(S<.85?W:0)-.6*ue(yt(S,0,.08));let j=U*(1-$);d.position.y=J+.004*j*Ke(S,35),R.rotation.x=.02*j*Ke(S,35);let q=k.reduce((C,Q)=>C+ue(yt(S,Q,Q+.048)),0);d.rotation.x=.02*q;let X=yt(S,.69,.88);h.rotation.x=.05*Zt(yt(S,.68,.69))*di(X,2,5)*(1-Zt(X)),P.rotation.x=-.5*q,F.forEach(([C,Q],nt)=>{let T=yt(S,k[nt],k[nt]+.24);C.visible=T>0&&T<1,Q.opacity=C.visible?.7*(1-T):0,C.visible&&(C.position.set(.12*T,.344+T*(nt===5?.49:.31),-.01),C.scale.setScalar(1+1.5*T))})})}function np(i={}){let{stage:t,part:e,finish:n}=Ge("village-speaker",i),r=e("pole"),s=Et("#a09682","concrete",{flatShading:!0,age:.45,fade:.16,normalScale:.55}),a=Et("#87643e","timber",{normalScale:.62}),o=Et("#a9a499","zinc",{flatShading:!0,age:.5,fade:.16,metalness:.56,normalScale:.25}),l=Et("#8c5d3d","iron",{metalness:.35,normalScale:.5}),c=new be({color:"#efe9d8",roughness:.22,clearcoat:.55,clearcoatRoughness:.15}),h=i.proportions!=="metric",u=h?.208:.132,d=h?.242:.164,m=2.08,g=P=>d+(u-d)*(P/m);Ne(Ie(r,[[.001,0],[d,0],[g(2.02),2.02],[u*.95,2.065],[u*.78,m],[.001,m]],s,18),.12),_e(r,[[.045,m-.02,-.01],[.055,m+.11,-.01],[0,m+.14,-.01],[-.055,m+.11,-.01],[-.045,m-.02,-.01]],.012,l,16,8);let p=ze((P,R)=>{P.fillStyle="#e4af1f",P.fillRect(0,0,R,R),P.fillStyle="#35322b";let F=R/4;for(let k=-3;k<8;k++)P.beginPath(),P.moveTo(k*F,0),P.lineTo(k*F+F*.46,0),P.lineTo(k*F-R+F*.46,R),P.lineTo(k*F-R,R),P.fill()},512);p.wrapS=tn,p.wrapT=ri,vt(r,g(.73)+.005,g(.31)+.005,.42,Et(Dt("#ffffff",{map:p}),"concrete",{flatShading:!0,age:.45,normalScale:.65}),0,.52,0,18);for(let P of[.92,1.58,1.9]){let R=g(P)+.005;vt(r,R,R,.036,l,0,P,0,24);for(let F of[-.09,.09])vt(r,.015,.015,.018,l,F,P,R,6).rotation.x=Math.PI/2}let v=h?1.48:1.72,f=e("crossarm",r,0,v);Ne(It(f,h?1.56:.92,.125,.165,.01,a,0,0,0,2),.15);for(let P of[-1,1]){zt(f,[P*.08,-.34,0],[P*(h?.55:.36),-.034,0],.038,a,10),vt(f,.018,.018,.02,l,P*(h?.66:.38),0,.085,6).rotation.x=Math.PI/2;for(let R=0;R<2;R++)vt(f,.038-R*.005,.038-R*.005,.034,c,P*.27,.082+R*.034,0,20);vt(f,.02,.02,.022,c,P*.27,.13,0,16)}let _=g(1.08)+.014,x=e("sign",r,0,1.08,_);It(x,.45,.24,.024,.005,l,0,0,0,2);let b=ze((P,R)=>{P.fillStyle="#c5ae80",P.fillRect(0,0,R,R),P.strokeStyle="#7b5234",P.lineWidth=16,P.strokeRect(8,8,R-16,R-16),P.fillStyle="#2e2820",P.textAlign="center",P.textBaseline="middle",P.save(),P.scale(1,1.88),P.font='bold 104px "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "NanumGothic", sans-serif',P.fillText("\uB9C8\uC744\uBC29\uC1A1",R/2,R/3.7,R*.86),P.restore(),P.fillStyle="#efe8d6";for(let F=0;F<8;F++)P.fillRect(18+F*67%(R-40),F%2?10:R-17,4+F%5,3+F%3)},512);Pe(x,.415,.21,.004,Et(Dt("#ffffff",{map:b}),"enamel",{normalScale:.45}),0,0,.012);for(let P of[-.185,.185])for(let R of[-.085,.085])vt(x,.01,.01,.008,l,P,R,.015,6).rotation.x=Math.PI/2;It(x,.22,.038,.018,.003,l,0,0,-.016,1);let y=[],E=[],N=[];for(let[P,R]of[["hornA",-1],["hornB",1]]){let F=R*(h?.575:.32),k=h?.132:.085,J=R<0?-.65:1.8,V=e(P,f,F,k,0);V.rotation.y=J,It(V,.12,.016,.09,.003,l,0,h?-.07:-.022,0,2);for(let j of[-.052,.052])zt(V,[j,h?-.065:-.018,0],[j,.138,0],.011,l,8);zt(V,[-.056,.138,0],[.056,.138,0],.01,l,8);let S=he(V,"bell",0,.138);V.bell=S,y.push(S);let U=Ie(S,[[.034,-.105],[.064,-.082],[.06,.025],[.076,.098],[.12,.168],[.16,.216],[.166,.232],[.154,.234],[.108,.165],[.062,.092],[.034,.05]],o,8);U.material.side=se,U.rotation.x=Math.PI/2;let K=vt(S,.062,.065,.166,o,0,0,-.105,16);K.rotation.x=Math.PI/2,Se(S,.16,.006,o,0,0,.232,8,6),vt(S,.026,.042,.075,o,0,0,.12,14).rotation.x=Math.PI/2,Se(S,.046,.007,Dt("#2c2924",{roughness:.85}),0,0,.045,20,8),vt(S,.03,.03,.025,Dt("#3b3730",{roughness:.7}),0,0,.025,16).rotation.x=Math.PI/2;let $=h?1.68:1.2,W=-.2*$;vt(V,.016,.019,.046*$,l,0,.138,W+.012*$,10).rotation.x=Math.PI/2,S.scale.set(h?1.95:1.48,h?1.84:1.48,$),N.push([R,F+W*Math.sin(J),k+.138,W*Math.cos(J)]);for(let j=0;j<4;j++){let q=he(S,"soundRing"+j),X=Dt("#d9c27f",{transparent:!0,opacity:0,depthWrite:!1});Se(q,.159,.005,X,0,0,0,24,6),E.push([q,X,j])}}let B=e("cables",f),A=(P,R,F=.01)=>{let k=g(v+P)+F;return[k*Math.sin(R),P,k*Math.cos(R)]};for(let[P,R,F,k]of N){let J=P*.27;P<0?_e(B,[[R,F,k],[R*.84,F-.08,k*.9],[J,.112,-.02],[J,.105,.048],[.1,.06,g(v+.06)+.018],A(-.06,.95,.016),A(-.24,1.22,.012),A(-.52,1.24,.012),A(-.78,1.24,.012)],.008,"#3a362f",32,8):_e(B,[[R,F,k],[R*.9,F-.08,k-.03],[J,.112,.01],[J,.105,.045],A(-.04,1.18,.015),A(-.24,1.32,.012),A(-.52,1.34,.012),A(-.78,1.34,.012)],.008,"#3a362f",28,8)}for(let P of[-.24,-.5,-.74]){let R=v+P,F=1.28,k=g(R)+.011,J=It(r,.056,.022,.024,.003,l,k*Math.sin(F),R,k*Math.cos(F),1);J.rotation.y=F}let G=[.1,.22,.34,.5];return n(2,(P,R)=>{let F=G.reduce((k,J)=>k+De(yt(R,J,J+.018))*(1-Zt(yt(R,J+.018,J+.11))),0);f.rotation.z=.005*F;for(let k of y)k.position.z=-.012*F+.001*Zt(yt(R,.04,.08))*(1-Zt(yt(R,.08,.1))),k.scale.x=(h?1.95:1.48)*(1+.08*F),k.scale.y=(h?1.84:1.48)*(1+.08*F);E.forEach(([k,J,V])=>{let S=yt(R,G[V],G[V]+.39);k.visible=S>0&&S<1,J.opacity=k.visible?.66*(1-S):0,k.visible&&(k.position.z=.236+S*.5,k.scale.setScalar(1+S*1.55))})})}function ip(i={}){let{stage:t,part:e,finish:n}=Ge("jangdok",i),r=i.proportions!=="metric",s=e("platform");s.scale.set(1.15,r?1.25:1,1.15);let a=["#847560","#92836c","#786b56","#9b8c74"].map(b=>Et(b,"stone",{flatShading:!0,normalScale:.95})),o=Et("#737e41","concrete",{normalScale:.85}),l=Dt("#748640",{roughness:.78});[[[-.42,-.16,.31,.26,.052,.12],[-.11,-.17,.33,.28,.055,-.08],[.22,-.15,.34,.28,.052,.07],[.49,-.14,.25,.26,.048,-.14],[-.4,.16,.29,.27,.05,-.09],[-.09,.18,.34,.28,.055,.06],[.24,.17,.32,.27,.052,-.07],[.49,.16,.24,.24,.046,.11]],[[-.39,-.14,.3,.26,.056,-.06],[-.08,-.15,.32,.27,.058,.08],[.24,-.14,.33,.28,.056,-.05],[.47,-.12,.23,.25,.05,.1],[-.37,.14,.28,.26,.054,.07],[-.06,.16,.33,.28,.058,-.05],[.25,.15,.31,.26,.054,.08],[.47,.14,.21,.22,.048,-.12]]].forEach((b,y)=>{b.forEach(([E,N,B,A,G,P],R)=>{let k=new ln;for(let $=0;$<8;$++){let W=$*Rt/8,j=1+.11*Math.sin($*3.1+R*2.7+y*4.1)+.06*Math.cos($*5.3+R),q=B*.56*j*Math.cos(W),X=A*.68*j*Math.sin(W);$===0?k.moveTo(q,X):k.lineTo(q,X)}k.closePath();let J=new mn(k,{depth:G,bevelEnabled:!0,bevelThickness:.009,bevelSize:.007,bevelSegments:1,curveSegments:1});J.rotateX(-Math.PI/2);let V=ge(s,J,a[(R+y*2)%4],E*1.1,.014+y*.064,N*1.6);V.rotation.y=P;let S=V.geometry.attributes.position,U=V.geometry.attributes.uv,K=V.geometry.attributes.normal;for(let $=0;$<S.count;$++){let W=S.getX($),j=S.getY($),q=S.getZ($);S.setY($,j+.005*Math.sin(W*14+q*11+R))}V.geometry.computeVertexNormals();for(let $=0;$<S.count;$++){let W=Math.abs(K.getY($))>.62,j=Math.abs(K.getZ($))>.58;U.setXY($,.5+(W||j?S.getX($):S.getZ($))*2.5,.48+(W?S.getZ($):S.getY($))*2.5)}Ne(V,.15)})});for(let[b,y,E,N,B]of[[-.24,.068,.24,.09,.06],[.08,.066,.26,.11,.05],[.35,.068,.22,.08,.06],[-.46,.058,.02,.08,.09]])ee(s,N,.024,B,o,b,y,E,10,5);for(let[b,y]of[[-.52,-.22],[-.5,.2],[.5,.22],[.48,-.2]])for(let E=0;E<6;E++){let N=E*.95;zt(s,[b,.03,y],[b+.038*Math.cos(N),.115+E%3*.025,y+.038*Math.sin(N)],.0065,l,5,.001)}let h=[],u=r?[.62,.5,.34]:[.75,.55,.4],d=r?[[-.345,-.13],[.298,-.165],[.028,.275]]:[[-.3,-.125],[.285,-.15],[.02,.23]],m=r?[.31,.25,.18]:[.265,.215,.163],g=["L","M","S"],p=Et("#9c8056","canvas",{normalScale:.55}),v,f,_;for(let b=0;b<3;b++){let y=u[b],E=m[b],[N,B]=d[b],A=e("jar"+g[b],t,N,r?.168:.116,B),G=Et(Dt(["#4c2818","#563120","#4f2a1b"][b],{side:se}),"glaze",{age:.38,fade:.16,flatShading:!0,clearcoat:.55,clearcoatRoughness:.48,normalScale:.18}),P=Et(Dt(["#643d29","#6d4631","#663f2b"][b],{side:se}),"glaze",{flatShading:!0,clearcoat:.47,clearcoatRoughness:.38,normalScale:.22}),R=G.map.image.getContext("2d"),F=G.map.image.width;for(let U=0;U<14;U++){let K=F*(U+.25*Math.sin(3*U))/14,$=F*.28,W=F*(.08+.1*(.5+.5*Math.cos(U*7))),j=R.createLinearGradient(0,$,0,$+W);j.addColorStop(0,"rgba(216,207,192,.25)"),j.addColorStop(1,"rgba(216,207,192,0)"),R.fillStyle=j,R.fillRect(K,$,2+U%4,W)}let k=[[.02,0],[.55,.008],[.71,.06],[.86,.22],[.96,.38],[1,.6],[.98,.64],[.9,.76],[.77,.85],[.71,.88],[.74,.9],[.72,.92],[.61,.92],[.61,.86],[.64,.78]];Ne(Ie(A,k.map(([U,K])=>[U*E,K*y]),G,18),.08);for(let U of[.49,.53,.73]){let K=k.findIndex(([,C])=>C>=U),[$,W]=k[K-1],[j,q]=k[K],X=($+(j-$)*(U-W)/(q-W))*E;Ie(A,[[X,U*y-.004],[X+.0022,U*y],[X,U*y+.005]],G,18)}let J=e("lid"+g[b],A,0,.902*y);h.push(J);let V=Ie(J,[[.001,-.016*y],[.56*E,-.016*y],[.58*E,-.003*y],[.77*E,0],[.85*E,.014*y],[.8*E,.046*y],[.6*E,.082*y],[.22*E,.09*y],[.001,.09*y]],P,18),S=V.geometry.attributes.position;for(let U=0;U<S.count;U++){let K=S.getX(U),$=S.getY(U),W=S.getZ(U);[1,8,14].includes(U%19)&&Math.hypot(K,W)>.76*E&&S.setXYZ(U,K*.96,$-.009,W*.96)}if(V.geometry.computeVertexNormals(),vt(J,.17*E,.13*E,.056*y,P,0,.108*y,0,24),b===0){let U=new be({color:"#1c0d07",roughness:.08,clearcoat:.55,clearcoatRoughness:.05,ior:1.45});vt(A,.64*E,.64*E,.022*y,U,0,.76*y,0,32);let K=Et("#242220","stone",{flatShading:!0,normalScale:.7}),$=vt(A,.028,.032,.11,K,-.03,.775*y,.02,7);$.rotation.z=1.42,$.rotation.y=.45;let W=new be({color:"#a62014",roughness:.26,clearcoat:.5});_e(A,[[.03,.778*y,-.02],[.055,.782*y,.015],[.075,.776*y,.045]],.008,W,8,6),_e(A,[[-.04,.777*y,-.05],[-.015,.781*y,-.075],[.015,.776*y,-.082]],.007,W,8,6)}else if(b===1){let U=ze(($,W)=>{$.fillStyle="#86180d",$.fillRect(0,0,W,W);for(let j=0;j<9;j++)$.strokeStyle=j%2?"rgba(175,38,16,.38)":"rgba(95,12,6,.36)",$.lineWidth=14,$.beginPath(),$.arc(W/2,W/2,16+j*24,0,Rt),$.stroke()},256),K=new be({map:U,roughness:.18,clearcoat:.55,clearcoatRoughness:.12});vt(A,.64*E,.64*E,.022*y,K,0,.76*y,0,32)}else{let U=ze(($,W)=>{$.fillStyle="#8c592a",$.fillRect(0,0,W,W);for(let j=0;j<420;j++){let q=j*137%251/251*W,X=j*293%251/251*W;$.fillStyle=j%3?"rgba(168,116,58,.45)":"rgba(96,54,22,.42)",$.beginPath(),$.arc(q,X,2+j%5,0,Rt),$.fill()}},256),K=Et(Dt("#ffffff",{map:U}),"concrete",{normalScale:.55});vt(A,.64*E,.64*E,.022*y,K,0,.76*y,0,32)}if(b===0){v=e("cloth",J);let U=[],K=[],$=[],W=48,j=7;for(let X=0;X<j;X++){let C=X/(j-1);for(let Q=0;Q<W;Q++){let nt=Q*Rt/W,T=.023*Math.cos(nt*10)+.011*Math.sin(nt*16),w=[.001,.18,.23,.6,.8,.86,.86][X],H=[.14,.14,.095,.086,.051,.019,0][X],z=X===j-1?.018*y-.05+.003*Math.sin(6*nt):H*y+.002,M=E*(w+(X===j-1?.35*T:0));if(U.push(M*Math.sin(nt),z,M*Math.cos(nt)),$.push(Q/W,C),X){let I=X*W+Q,Y=X*W+(Q+1)%W;K.push(I-W,I,Y,Y,Y-W,I-W)}}}let q=new ie;q.setAttribute("uv",new Tt($,2)),q.setAttribute("position",new Tt(U,3)),f=q.attributes.position,_=f.array.slice(),q.setIndex(K),q.computeVertexNormals(),ge(v,q,Et(Dt("#d9cfb4",{side:se,flatShading:!1}),"canvas",{normalScale:.35})),Se(v,E*.858,.0095,p,0,-.016,0,40,10).rotation.x=Math.PI/2,ee(v,.017,.014,.015,p,.078,-.016,.206,8,6);for(let X of[-1,1])_e(v,[[.078,-.016,.202],[.078+X*.046,.01,.218],[.076+X*.058,-.024,.222],[.078,-.018,.208],[.082+X*.028,-.096,.234],[.086+X*.038,-.178,.244]],.0085,p,16,8)}}let x=h.map(b=>b.position.y);return n(2,(b,y,E,N)=>{h.forEach((A,G)=>{let P=[.27,.16,.06][G],R=[.64,.71,.78][G],F=De(yt(y,P,P+.13))*(1-Ss(yt(y,P+.13,R))),k=ue(yt(y,R,R+.078)),J=ue(yt(y,R+.078,R+.132));A.position.y=x[G]+[.18,.13,.09][G]*F+.012*k+.004*J,A.rotation.x=.2*F*Ke(y+G*.21,2.4)+.035*k,A.rotation.z=.13*F*Ke(y+G*.31,3.2)-.02*J-.015*ue(yt(y,P-.045,P));let V=.04*ue(yt(y,R,R+.04));A.scale.set(1+V/2,1-V,1+V/2)});let B=v.children[0].geometry.attributes.uv;for(let A=0;A<f.count;A++){let G=Math.max(0,2*B.getY(A)-1),P=N*.006*G*Ke(b,.2)*Math.cos(B.getX(A)*Rt);f.setX(A,_[3*A]+P)}f.needsUpdate=!0})}function rp(i={}){let{stage:t,part:e,finish:n}=Ge("darai",i),r=e("basin"),s=e("rim",r),a=e("dustPuffs",t);i.proportions==="metric"&&t.scale.set(.4/.412,1,.4/.412);let o=ze((x,b)=>{let y=b,E=b;x.fillStyle="#bd3128",x.fillRect(0,0,y,E);let N=x.createLinearGradient(0,0,0,E);N.addColorStop(0,"rgba(92,48,36,.38)"),N.addColorStop(.24,"rgba(189,49,40,0)"),N.addColorStop(.45,"rgba(220,165,140,.14)"),N.addColorStop(.6,"rgba(189,49,40,0)"),N.addColorStop(1,"rgba(107,90,67,.35)"),x.fillStyle=N,x.fillRect(0,0,y,E);let B=A=>A-Math.floor(A);for(let A=0;A<2200;A++){let G=B(Math.sin(A*17.7)*43873)*y,P=B(Math.sin(A*7.3+.2)*6313),R=Math.sin(G/y*Rt*4)*.003*E+Math.cos(G/y*Rt*9)*.002*E,F=E*.25+R+(P-.5)*E*.018;Math.sin(G*.04)+P<-.35||(x.fillStyle=A%4?"rgba(218,184,168,.36)":"rgba(235,208,194,.52)",x.fillRect(G,F,1.5+A%2,1.5+A%2))}for(let A=0;A<360;A++){let G=B(Math.sin(A*31.1)*19381)*y,P=(.1+.86*B(Math.sin(A*13.7)*8219))*E,R=10+B(Math.sin(A*5.9)*4311)*44,F=B(Math.sin(A*23.3)*9913)*Rt;x.strokeStyle=A%3?"rgba(232,188,168,.28)":"rgba(155,48,38,.22)",x.lineWidth=.8+A%2*.5,x.beginPath(),x.moveTo(G,P),x.lineTo(G+Math.cos(F)*R,P+Math.sin(F)*R*.5),x.stroke()}},1024),l=Et(Dt("#ffffff",{map:o,side:se,flatShading:!1}),"rubber",{age:.5,fade:.18,normalScale:.16}),c=Et(Dt("#bf332a",{side:se,flatShading:!1}),"rubber",{age:.4,fade:.18,normalScale:.18});function h(x,b=!1){let y=x.geometry.attributes.position;for(let E=0;E<y.count;E++){let N=y.getX(E),B=y.getY(E),A=y.getZ(E),G=Math.atan2(N,A),P=Math.pow(Math.max(0,B)/.3,2),R=P*(.01*Math.cos(3*G+.65)+.007*Math.sin(5*G)),F=N*(1+R),k=B+P*(.0045*Math.sin(G*3)+.0025*Math.cos(G*5)),J=A*(1+R),V=Math.exp(-Math.pow(G-2.4,2)/.09)*P*.018;if(k-=V,b){let S=Math.hypot(N,A);E%11>=2&&E%11<=5&&(F+=.004*Math.cos(16*G)*Math.sin(G),J+=.004*Math.cos(16*G)*Math.cos(G));let U=Math.exp(-((G-.62)**2/.025+(B-.095)**2/.0012))*(S>.28?1:0);F-=Math.sin(G)*U*.014,J-=Math.cos(G)*U*.014}y.setXYZ(E,F,k,J)}x.geometry.computeVertexNormals(),Ne(x,.08)}h(Ie(r,[[.001,0],[.264,0],[.282,.009],[.293,.035],[.373,.265],[.389,.285],[.367,.28],[.352,.251],[.275,.047],[.26,.027],[.001,.026]],l,48),!0),h(Ie(s,[[.369,.27],[.391,.265],[.412,.277],[.412,.301],[.394,.31],[.372,.306],[.364,.288],[.368,.276]],c,48),!1);for(let x of[.252,.165]){let b=Se(r,x,.0055,c,0,.003,0,48,8);b.rotation.x=Math.PI/2}for(let x=0;x<8;x++){let b=x*Rt/8;zt(r,[.03*Math.sin(b),.002,.03*Math.cos(b)],[.25*Math.sin(b),.002,.25*Math.cos(b)],.004,c,6)}vt(r,.022,.024,.005,c,0,.002,0,16);let u=[];for(let x=0;x<4;x++){let b=he(a,"dust"+x,0,.027),y=Dt("#bdac8e",{transparent:!0,depthWrite:!1});for(let[E,N,B,A]of[[0,0,0,.095],[.04,.02,.02,.065],[-.035,.015,-.02,.06]])ee(b,A,A*.58,A*.8,y,E,N,B,10,6);u.push([b,y])}r.updateMatrixWorld(!0);let d=[];r.traverse(x=>{if(!x.isMesh)return;let b=x.geometry.attributes.position;for(let y=0;y<b.count;y++)d.push(new D().fromBufferAttribute(b,y).applyMatrix4(x.matrixWorld))});let m=Math.min(...d.map(x=>x.y)),g=new D(0,1,0),p=new D(0,0,1),v=new Ze,f=new Ze,_=new D;return n(2.5,(x,b)=>{let y=yt(b,.19,.8),E=1.2*Zt(yt(b,.07,.23))*(1-y)-.07*ue(yt(b,0,.07)),N=Rt*5*Ss(y);v.setFromAxisAngle(g,N),f.setFromAxisAngle(p,E),r.quaternion.copy(v).multiply(f).multiply(v.invert());let B=.1*ue(yt(b,.8,.832));if(r.scale.set(1+B/2,1-B,1+B/2),E||B){_.copy(g).applyQuaternion(v.copy(r.quaternion).invert()).multiply(r.scale);let A=1/0;for(let G of d)A=Math.min(A,_.dot(G));r.position.y=m-A}u.forEach(([A,G],P)=>{let R=yt(b,.8+P*.008,.925+P*.008);if(A.visible=R>0&&R<1,G.opacity=A.visible?.6*(1-R):0,!A.visible)return;let F=P*Rt/4+.3;A.position.set((.32+.16*R)*Math.sin(F),.027+.06*R,(.32+.16*R)*Math.cos(F)),A.scale.setScalar(.5+R)})})}function sp(i={}){let{stage:t,parts:e,part:n,finish:r}=Ge("crt-tv",i),s=Et("#966443","veneer",{age:.5,fade:.16,flatShading:!0,normalScale:.24});for(let W of[s.map,s.normalMap,s.bumpMap,s.roughnessMap])W.center.set(.5,.5),W.rotation=Math.PI/2,W.repeat.set(3,3);let a=Et("#aa967b","enamel",{metalness:.36,normalScale:.28}),o=Et("#3d3a31","bakelite",{normalScale:.25}),l=Et("#bbb7aa","zinc",{metalness:.7,normalScale:.25}),c=Et("#7d7a72","zinc",{metalness:.62,normalScale:.28}),h=n("cabinet");i.proportions!=="metric"&&(h.scale.y=1.145),Ne(It(h,.7,.53,.478,.016,s,0,.44,-.012,3),.06),It(h,.55,.36,.014,.004,"#6d523c",0,.438,-.255,2);for(let W=0;W<14;W++)Pe(h,.012,.072,.004,"#3e362c",(W-6.5)*.029,.531,-.263);for(let W of[-.035,.035])vt(h,.005,.005,.008,l,W,.31,-.264,8).rotation.x=Math.PI/2;vt(h,.012,.012,.014,o,-.16,.3,-.264,10).rotation.x=Math.PI/2;let u=n("internals",h,0,.44,-.02),d=vt(u,.045,.165,.22,Dt("#3b3e42",{roughness:.45}),-.077,0,-.06,24);d.rotation.x=Math.PI/2;let m=vt(u,.055,.065,.065,Dt("#9e542a",{metalness:.45,roughness:.38}),-.077,0,-.15,20);m.rotation.x=Math.PI/2,It(u,.38,.012,.22,.003,Dt("#346b46",{roughness:.55}),.02,-.14,-.04,1);for(let[W,j,q]of[[.12,-.08,.06],[.06,-.02,.045],[.16,.02,.055]])vt(u,.016,.016,q,l,W,-.14+q/2,j,12);vt(u,.045,.022,.03,Dt("#262420",{roughness:.85}),.246,-.11,.2,18).rotation.x=Math.PI/2;let g=e.legs=[];for(let W of[-1,1])for(let j of[-1,1]){let q=he(h,"leg"+g.length,W*.256,.191,j*.17);zt(q,[0,0,0],[W*.038,-.172,j*.027],.034,s,14,.021),zt(q,[W*.033,-.152,j*.023],[W*.04,-.19,j*.029],.024,o,14,.021),g.push(q)}let p=n("screen",h,-.077,.445,.247);It(h,.516,.442,.024,.008,a,-.077,.445,.232,2),It(h,.472,.396,.02,.008,Dt("#786954",{roughness:.52}),-.077,.445,.236,2);let v=[],f=[],_=[[.257,.222,.002],[.244,.208,.014],[.232,.192,.021],[.226,.186,.024]],x=48;for(let W=0;W<_.length;W++){let[j,q,X]=_[W];for(let C=0;C<x;C++){let Q=C*Rt/x,nt=Math.cos(Q),T=Math.sin(Q);if(v.push(j*Math.sign(nt)*Math.pow(Math.abs(nt),.31),q*Math.sign(T)*Math.pow(Math.abs(T),.31),X),W){let w=(W-1)*x+C,H=(W-1)*x+(C+1)%x;f.push(w,H,H+x,w,H+x,w+x)}}}let b=new ie;b.setAttribute("position",new Tt(v,3)),b.setIndex(f),b.computeVertexNormals(),ge(p,b,Dt("#93836b",{side:se,metalness:.18,roughness:.52}),0,0,-.01);let y=ze(()=>{},64);y.magFilter=on,y.minFilter=Ye,y.wrapT=tn;let E=y.image.getContext("2d"),N=E.createImageData(64,64),B="",A=new be({color:"#cbfff0",map:y,emissive:"#7cdcd0",emissiveMap:y,emissiveIntensity:.52,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.06,ior:1.52,envMapIntensity:1.6}),G=[],P=[],R=[],F=48;for(let W=0;W<6;W++){let j=[.001,.32,.58,.78,.92,1][W];for(let q=0;q<F;q++){let X=Rt*q/F,C=Math.cos(X),Q=Math.sin(X),nt=Math.sign(C)*Math.pow(Math.abs(C),.4)*j,T=Math.sign(Q)*Math.pow(Math.abs(Q),.4)*j;if(G.push(nt*.231,T*.19,.01+.032*(1-j*j)),P.push((nt+1)/2,(T+1)/2),W){let w=(W-1)*F+q,H=(W-1)*F+(q+1)%F;R.push(w,w+F,H+F,w,H+F,H)}}}let k=new ie;k.setAttribute("position",new Tt(G,3)),k.setAttribute("uv",new Tt(P,2)),k.setIndex(R),k.computeVertexNormals(),ge(p,k,A),It(h,.118,.436,.022,.005,a,.245,.446,.232,2);let J=[];for(let[W,j]of[["A",.596],["B",.503]]){let q=n("dial"+W,h,.246,j,.247);vt(q,.041,.044,.022,o,0,0,0,24).rotation.x=Math.PI/2,vt(q,.035,.037,.02,"#bdb096",0,0,.015,24).rotation.x=Math.PI/2,It(q,.013,.054,.014,.003,"#7a6b5b",0,0,.028,2).rotation.z=-.55,J.push(q)}for(let W of[.596,.503])for(let j=0;j<11;j++){let q=(j/10*1.55-.775)*Math.PI,X=Pe(h,.0025,.0075,.002,"#4e4334",.246+.046*Math.sin(q),W+.046*Math.cos(q),.245);X.rotation.z=-q}let V=n("buttons",h,.244,.421,.249);It(V,.094,.025,.008,.002,o,0,0,-.004,1);for(let W=0;W<4;W++)It(V,.017,.019,.015,.003,"#dfd3b8",(W-1.5)*.022,0,.002,2);It(h,.098,.124,.01,.003,o,.246,.332,.249,2);for(let W=0;W<9;W++)Pe(h,.094,.0042,.014,"#8c7f69",.246,.276+W*.014,.255);for(let W=0;W<4;W++){let j=W%2?.294:.197,q=W<2?.642:.454;vt(h,.0045,.0045,.006,l,j,q,.246,10).rotation.x=Math.PI/2}let S=vt(h,.048,.068,.034,c,0,.718,-.015,4);S.rotation.y=Math.PI/4,S.scale.set(1.45,1,1),It(h,.128,.01,.092,.003,c,0,.704,-.015,2);for(let W of[-.052,.052])for(let j of[-.034,.034])vt(h,.004,.004,.008,o,W,.711,j-.015,8);let U=[];for(let[W,j]of[["L",-1],["R",1]]){let q=n("antenna"+W,h,j*.032,.732,-.014),X=he(q,"middle",j*.052,.082,-.01),C=he(X,"tip",j*.04,.064,-.008);zt(q,[0,0,0],[j*.052,.082,-.01],.01,l,12,.008),zt(X,[0,0,0],[j*.04,.064,-.008],.0065,l,12,.0052),zt(C,[0,0,0],[j*.032,.052,-.006],.004,l,10,.0032),ee(C,.014,.014,.014,l,j*.032,.052,-.006,10,6),U.push([q,X,C])}let K=[];h.updateMatrixWorld(!0);for(let W of g){let j=W.children[1],q=j.geometry.attributes.position;for(let X=0;X<q.count;X++)K.push(new D().fromBufferAttribute(q,X).applyMatrix4(j.matrixWorld))}let $=Math.min(...K.map(W=>W.y));return r(2,(W,j)=>{let X=.1*ue(yt(j,.12,.49))-.03*ue(yt(j,.49,.65))+.01*ue(yt(j,.65,.77))-.008*ue(yt(j,0,.12)),C=Math.sin(X),Q=Math.cos(X),nt=X>=0?-.294:.294;h.rotation.z=X,h.position.x=nt*(1-Q)+$*C,h.position.y=$-Math.min(...K.map(M=>M.y*Q+M.x*C)),U.forEach((M,I)=>M.forEach((Y,Z)=>{let st=yt(j,.13+Z*.04,.79+Z*.04);Y.rotation.z=(I?1:-1)*[.1,.18,.28][Z]*Math.sin(5*Math.PI*st)*Math.exp(-3*st)*(1-Zt(st))})),J[0].rotation.z=.487*De(yt(j,.515,.535))*(1-Zt(yt(j,.75,.92)));let T=j>=.52&&j<.72,w=j>=.49&&j<.52;A.color.set(T?"#ffffff":"#cbfff0"),A.emissive.set(T?"#ffffff":"#7cdcd0"),y.offset.y=j>=.12&&j<.49?2*yt(j,.12,.49):0;let H=Math.floor((W+(j?j*2:0))*12),z=T?"bars":w?"flash":"n"+H;if(z!==B){if(B=z,w)E.fillStyle="#f8fff3",E.fillRect(0,0,64,64);else if(T)["#bfbfbf","#bfbf00","#00bfbf","#00bf00","#bf00bf","#bf0000","#0000bf"].forEach((M,I)=>{E.fillStyle=M,E.fillRect(I*64/7,0,10,64)});else{let M=(H+1)*97321;for(let I=0;I<4096;I++){M=Math.imul(M,1664525)+1013904223>>>0;let Y=(M>>>24)/255,Z=I%64,st=Math.floor(I/64),lt=1-.28*((Z/32-1)**2+(st/32-1)**2),rt=(.92+.08*Math.sin((st+H*(j?9:1))*.22))*lt;N.data.set([(20+Y*62)*rt,(108+Y*122)*rt,(102+Y*114)*rt,255],I*4)}E.putImageData(N,0,0)}y.needsUpdate=!0}})}function ap(i={}){let{stage:t,part:e,finish:n}=Ge("rice-cooker",i),r=e("body"),s="#e2cc98",a=Et(s,"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),o=Et("#7d744b","bakelite",{normalScale:.22}),l=Et("#a49b89","zinc",{metalness:.58,normalScale:.28}),c=Et("#936444","iron",{metalness:.3,normalScale:.45});i.proportions!=="metric"&&(r.scale.y=1.18);for(let S of[-.09,.09])for(let U of[-.07,.07])vt(r,.02,.015,.022,o,S,.011,U,14);Ne(Ie(r,[[.001,.018],[.131,.018],[.149,.03],[.155,.052],[.156,.177],[.15,.19],[.142,.194]],a,18),.05);let h=ze((S,U)=>{S.fillStyle="#8d887a",S.fillRect(0,0,U,U),S.strokeStyle="rgba(235,230,215,.48)",S.lineWidth=3;for(let K of[U*.28,U*.46,U*.64])S.beginPath(),S.moveTo(U*.18,K),S.lineTo(U*.36,K),S.stroke(),S.beginPath(),S.moveTo(U*.68,K),S.lineTo(U*.86,K),S.stroke()},256),u=Dt("#ffffff",{map:h,metalness:.46,roughness:.44,side:se});Ie(r,[[.143,.193],[.138,.19],[.129,.169],[.116,.057],[.089,.043],[.001,.043]],u,40);let d=ze((S,U)=>{S.fillStyle="#f6f3e8",S.fillRect(0,0,U,U);for(let K=0;K<2200;K++){let $=K*173%509/509*U,W=K*311%509/509*U,j=K%12*Rt/12;S.save(),S.translate($,W),S.rotate(j),S.fillStyle=K%3?"rgba(255,255,252,.85)":"rgba(222,216,198,.62)",S.beginPath(),S.ellipse(0,0,5.2,2.5,0,0,Rt),S.fill(),S.restore()}},512),m=new be({map:d,bumpMap:d,bumpScale:.0028,roughness:.28,clearcoat:.55,clearcoatRoughness:.2}),g=e("riceMound",r,0,.124,0),p=ee(g,.252,.11,.252,m,0,0,0,28,14),v=p.geometry.attributes.position;for(let S=0;S<v.count;S++){let U=v.getX(S),K=v.getY(S),$=v.getZ(S);K>0&&v.setY(S,K+.004*Math.sin(U*55)*Math.cos($*55))}p.geometry.computeVertexNormals();let f=e("flowerBand",r),_=ze((S,U)=>{let K=U,$=U;S.fillStyle=s,S.fillRect(0,0,K,$),S.fillStyle="#78794e",S.fillRect(0,$*.07,K,$*.028),S.fillRect(0,$*.9,K,$*.028),S.strokeStyle="#828152",S.lineWidth=7,S.beginPath(),S.moveTo(0,$*.62),S.bezierCurveTo(K*.28,$*.74,K*.54,$*.48,K,$*.62),S.stroke();let W=.1*r.scale.y*4/(Rt*.1572),j=(q,X,C,Q)=>{S.save(),S.translate(q,X),S.scale(W,1),S.fillStyle="#7d804c",S.beginPath(),S.ellipse(C*.95*Q,C*.42,C*.24,C*.54,-.75*Q,0,Rt),S.fill(),S.beginPath(),S.ellipse(-C*.88*Q,C*.3,C*.2,C*.46,.65*Q,0,Rt),S.fill(),S.fillStyle="#e0651c";for(let nt=0;nt<5;nt++)S.save(),S.rotate(nt*Rt/5),S.beginPath(),S.ellipse(0,-C*.5,C*.34,C*.43,0,0,Rt),S.fill(),S.restore();S.fillStyle="#dfd1a7",S.beginPath(),S.arc(0,0,C*.2,0,Rt),S.fill(),S.restore()};j(K*.19,$*.5,$*.36,1),j(K*.55,$*.55,$*.3,-1),j(K*.83,$*.49,$*.22,1)},1024);_.wrapS=tn,_.repeat.x=4,_.offset.x=.12,Ie(f,[[.1566,.066],[.1572,.166]],Et(Dt("#ffffff",{map:_}),"bakelite",{age:.4,fade:.18,flatShading:!0,normalScale:.2}),18);let x=e("lid",r,0,.188,-.144);Ie(x,[[.001,-.004],[.153,-.004],[.158,.004],[.154,.016],[.142,.035],[.108,.051],[.046,.058],[.001,.059]],a,18,0,0,.144),Ie(x,[[.152,-.008],[.158,-.006],[.159,.003],[.154,.009]],l,18,0,0,.144);let b=Dt("#bcb7aa",{metalness:.7,roughness:.28});vt(x,.13,.13,.005,b,0,-.004,.144,36),vt(x,.014,.014,.008,b,0,-.007,.144,12),ge(x,new oi(.134,.0055,8,36),Dt("#3a3832",{roughness:.68}),0,-.005,.144).rotation.x=Math.PI/2,It(x,.038,.018,.018,.003,l,0,-.002,0,2),vt(r,.012,.012,.048,l,0,.188,-.152,12).rotation.z=Math.PI/2,It(x,.036,.024,.014,.003,o,0,.006,.297,2);let y=e("handle",r,0,.168,0),E=new Ji,N=(S,U)=>new D(S,U,0),B=[N(-.188,0),N(-.153,.197),N(.153,.197),N(.188,0)],A=B[0];for(let S=1;S<=2;S++){let U=B[S],K=U.clone().addScaledVector(B[S-1].clone().sub(U).normalize(),.012),$=U.clone().addScaledVector(B[S+1].clone().sub(U).normalize(),.012);E.add(new Ci(A,K)),E.add(new fr(K,U,$)),A=$}E.add(new Ci(A,B[3])),ge(y,new On(E,48,.012,10,!1),o);let G=Et("#885a3e","veneer",{age:.35,normalScale:.18});vt(y,.017,.017,.148,G,0,.197,0,16).rotation.z=Math.PI/2;for(let S of[-1,1])It(r,.05,.06,.012,.003,l,S*.159,.159,0,2).rotation.y=Math.PI/2,vt(y,.014,.014,.032,o,S*.176,0,0,16).rotation.z=Math.PI/2;let P=e("vent",x,.055,.05,.12);vt(P,.026,.028,.007,c,0,.002,0,20),vt(P,.02,.022,.025,l,0,.014,0,20);for(let S=0;S<8;S++){let U=S*Rt/8,K=Pe(P,.0038,.014,.003,"#3e3b32",.0205*Math.sin(U),.014,.0205*Math.cos(U));K.rotation.y=U}let R=e("button",r,0,.056,.153);It(R,.08,.085,.016,.006,o,0,0,0,2),It(R,.04,.018,.018,.004,"#e6d7ae",0,-.014,.01,2);let F=e("lamp",R,0,.014,.01),k=new be({color:"#fa8f3b",emissive:"#f47418",emissiveIntensity:.75,roughness:.18,clearcoat:.55});It(F,.026,.012,.006,.002,k,0,0,0,2);let J=e("steam",P),V=[];for(let S=0;S<10;S++){let U=he(J,"wisp"+S),K=Dt("#fff5dc",{transparent:!0,depthWrite:!1});ee(U,.031,.042,.03,K,0,0,0,10,6),V.push([U,K])}return n(2,(S,U,K,$)=>{let W=Zt(yt(U,.05,.16))*(1-Zt(yt(U,.46,.5)));x.position.y=.188+.004*W*Math.abs(Ke(U,22));let j=De(yt(U,.53,.6)),q=yt(U,.6,.82);x.rotation.x=-.52*j*Math.max(0,di(q,1.3,4))*(1-Zt(q));let X=yt(U,.82,.95);y.rotation.x=.12*W*Ke(U,16)-.5*Zt(yt(U,.5,.55))*di(X,3,5)*(1-Zt(X)),k.emissiveIntensity=.75+.34*W*Ke(U*2,2),V.forEach(([C,Q],nt)=>{let T=K&&U>=.46&&U<.9,w=T?yt(U,.46+nt*.009,.8+nt*.009):(S*.45+nt/3)%1,H=$;if(C.visible=w>0&&w<1&&(T||nt<3&&H>0),Q.opacity=C.visible?(T?.45:.23*H)*Math.sin(Math.PI*w)*(1-.5*w):0,!C.visible)return;let z=(1+.3*Math.sin(nt*2.4))*(T?1:.48);C.position.set(.03*w*Math.sin(w*7+nt),.027+w*(T?.23:.082),.03*w*Math.cos(w*5+nt)),C.scale.setScalar(z*(.6+1.6*w))})})}function op(i={}){let{stage:t,parts:e,part:n,finish:r}=Ge("stand-fan",i),s=Et("#8dbda2","enamel",{age:.48,fade:.18,flatShading:!0,metalness:.3,normalScale:.26}),a=Et("#e2d6b3","bakelite",{normalScale:.22}),o=Et("#b6b0a3","zinc",{metalness:.65,normalScale:.28}),l=Et("#4d4941","rubber",{normalScale:.35}),c=Et("#8c6b43","iron",{metalness:.48,normalScale:.3}),h=i.proportions!=="metric",u=n("base");Ne(Ie(u,[[.001,.008],[.17,.008],[.19,.018],[.194,.034],[.186,.058],[.15,.08],[.052,.094],[.001,.095]],s,18),.07),Ie(u,[[.172,.006],[.188,.014],[.191,.021]],l,18),vt(u,.155,.155,.006,Dt("#36332d",{metalness:.55,roughness:.6}),0,.005,0,32),vt(u,.016,.016,.01,o,0,.003,0,6);for(let S of[.7,2.4,4,5.5])vt(u,.018,.016,.01,l,.152*Math.cos(S),.005,.152*Math.sin(S),10);let d=e.keys=[],m=It(u,.17,.026,.064,.003,"#6d7e70",0,.073,.107,2);m.rotation.x=.26;for(let S=0;S<4;S++){let U=he(u,"key"+S,(S-1.5)*.04,.088,.107);It(U,.034,.016,.05,.003,S===0?"#d5c59c":a,0,0,0,2),U.rotation.x=.26,d.push(U)}if(h)for(let S of u.children)S.isMesh?(S.scale.x*=1.22,S.scale.z*=1.22,S.scale.y*=1.18,S.position.y*=1.18):(S.position.x*=1.18,S.position.z*=1.18,S.position.y*=1.18);let g=n("pole",u,0,h?.104:.088,-.036);vt(g,.038,.054,.058,s,0,.028,0,28),vt(g,.031,.035,.235,a,0,.158,0,28),vt(g,.039,.04,.048,s,0,.268,0,24),Se(g,.039,.0035,s,0,.29,0,24,8).rotation.x=Math.PI/2,Se(g,.04,.0035,s,0,.246,0,24,8).rotation.x=Math.PI/2;let p=h?.472:.8,v=.28,f=p+.018,_=f-v;vt(g,h?.023:.02,h?.025:.021,_,o,0,v+_/2,0,24);let x=n("head",g,0,p,0);h&&x.scale.setScalar(1.4);let b=n("tilt",x,0,.09,0),y=n("motor",b),E=Ie(y,[[.001,-.1],[.064,-.1],[.073,-.092],[.073,-.002],[.066,.025],[.044,.042],[.001,.044]],s,18);E.rotation.x=Math.PI/2,vt(y,.038,.038,.04,Dt("#93542d",{metalness:.45,roughness:.45}),0,0,-.058,18).rotation.x=Math.PI/2,vt(y,.008,.008,.042,o,0,0,.048,12).rotation.x=Math.PI/2,vt(y,.02,.02,.012,Dt("#b4995f",{metalness:.6}),0,0,.04,16).rotation.x=Math.PI/2,vt(y,.011,.011,.012,o,0,.066,-.06,14),vt(y,.018,.014,.024,a,0,.08,-.06,16);for(let S=0;S<6;S++){let U=S*Rt/6;Pe(y,.0028,.02,.0028,a,.0155*Math.sin(U),.08,-.06+.0155*Math.cos(U)).rotation.y=U}for(let S=0;S<8;S++){let U=(S-3.5)*.32,K=Pe(y,.0045,.018,.0025,"#485749",.056*Math.sin(U),.056*Math.cos(U),.016);K.rotation.z=-U,K.rotateX(-.38)}for(let S=0;S<10;S++){let U=S*Rt/10,K=Pe(y,.0042,.018,.002,"#485749",.052*Math.sin(U),.052*Math.cos(U),-.101);K.rotation.z=-U,K.rotateX(.4)}let N=n("blades",b,0,0,.058),B=new be({color:"#e3d5a4",transparent:!0,opacity:.72,roughness:.2,clearcoat:.52,clearcoatRoughness:.16,side:se,depthWrite:!1});for(let S=0;S<3;S++){let U=he(N,"blade"+S);U.rotation.z=S*Rt/3;let K=new ln;K.moveTo(.011,.016),K.bezierCurveTo(.022,.078,.066,.168,.01,.176),K.bezierCurveTo(-.05,.188,-.108,.138,-.098,.104),K.bezierCurveTo(-.082,.068,-.028,.062,-.012,.014),K.closePath();let $=new mn(K,{depth:.0035,bevelEnabled:!0,bevelThickness:.001,bevelSize:.001,bevelSegments:2,curveSegments:14});ge(U,$,B).rotation.y=.22}let A=Dt("#e3d5a4",{transparent:!0,opacity:.25,depthWrite:!1,side:se});ge(b,new qi(.183,32),A,0,0,.086);let G=n("guard",b,0,0,.066);for(let[S,U]of[[.198,0],[.17,.042],[.102,.06],[.184,-.028]])Se(G,S,.0023,o,0,0,U,48,8);for(let S=0;S<14;S++){let U=S*Rt/14,K=($,W)=>[$*Math.sin(U),$*Math.cos(U),W];for(let[$,W,j,q]of[[.05,.064,.17,.042],[.17,.042,.198,0],[.198,0,.184,-.028],[.184,-.028,.058,-.046]])zt(G,K($,W),K(j,q),.0028,o,6)}Ie(G,[[.001,.074],[.038,.073],[.044,.067],[.042,.055],[.001,.053]],s,36).rotation.x=Math.PI/2,Se(G,.041,.0021,o,0,0,.071,32,8);for(let S of[0,Math.PI/2,Math.PI,1.5*Math.PI]){let U=It(G,.0085,.013,.014,.0018,o,.198*Math.sin(S),.198*Math.cos(S),-.001,1);U.rotation.z=-S,vt(G,.0032,.0032,.004,a,.201*Math.sin(S),.201*Math.cos(S),.004,8).rotation.x=Math.PI/2}let P=he(x,"tiltBracket");vt(P,.028,.03,.04,a,0,.002,0,20),Se(P,.029,.003,o,0,-.016,0,20,8).rotation.x=Math.PI/2;for(let S of[-1,1]){_e(P,[[0,.01,0],[S*.044,.014,0],[S*.08,.038,0],[S*.092,.09,0]],.009,a,16,10);let U=vt(y,.017,.017,.038,a,S*.08,0,0,16);U.rotation.z=Math.PI/2;let K=vt(y,.011,.011,.012,c,S*.1,0,0,12);K.rotation.z=Math.PI/2}let R=d[2].position.y;b.rotation.x=-.14;let F=0,k=0,J=0,V=0;return r(2,(S,U,K)=>{let $=De(yt(U,.18,.3))*(1-Zt(yt(U,.76,.95)));d[2].position.y=R-.009*Zt(yt(U,.1,.18))*(1-Zt(yt(U,.74,.85)));let W=ue(yt(U,.3,.48)),j=ue(yt(U,.48,.62)),q=.08*(ue(yt(U,.48,.52))+ue(yt(U,.62,.66)));u.position.set(0,.05*W+.025*j,-.02*$),u.scale.set(1+q/2,1-q,1+q/2),x.rotation.y=.611*Ke(S,.117)+(K?F-.611*Ke(J,.117):0),b.rotation.x=-.14+.19*W+.1*j;let X=Zt(yt(U,.18,.88));N.rotation.z=K?k-Rt*(4*(S-J)+7*X):V-Rt*4*S,B.opacity=.72-.37*$,A.opacity=.25+.2*$},S=>{F=x.rotation.y,k=N.rotation.z,J=S,V=k+Rt*4*S-Rt*7})}var Li={cream:14207400,creamLight:14997172,grey:10133667,greyDark:7304567,blue:5219289,blueDark:3834548,wear:14270322,recess:3485478},zh=["#fbf9f2","#f6f2e6","#f1ecdc","#fdfcf8","#e9dfc4"],gn=.4,Le=.32,oe={foot:.04,bandB:.055,lowerTop:.2,bandM:.218,upperTop:.56,rimTop:.578},lp=.12;function n0(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Gn={out:i=>1-(1-i)**3,inOut:i=>i<.5?4*i**3:1-(-2*i+2)**3/2,back:i=>1+(2.2+1)*(i-1)**3+2.2*(i-1)**2},i0=i=>Math.min(1,Math.max(0,i)),un=(i,t,e)=>i0((i-t)/(e-t));function r0(i=.0055,t=.0024,e=.0026){let n=new ie,r=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],s=[],a=[];for(let[o,l,c]of r){s.push(o*i,l*t,c*e);let h=new D(o/i,l/t,c/e).normalize();a.push(h.x,h.y,h.z)}return n.setAttribute("position",new Tt(s,3)),n.setAttribute("normal",new Tt(a,3)),n.setIndex([0,2,4,0,4,3,0,3,5,0,5,2,1,4,2,1,3,4,1,5,3,1,2,5]),n}function cp(i={}){let t=n0(i.seed??7),e=[],n=(L,tt={})=>{let it=new en({color:L,flatShading:!0,roughness:.82,...tt});return e.push(it),it},r={cream:n(Li.cream,{vertexColors:!0}),lid:n(Li.creamLight,{vertexColors:!0}),grey:n(Li.grey,{metalness:.45,roughness:.5}),greyDark:n(Li.greyDark,{metalness:.4,roughness:.6}),blue:n(Li.blue,{roughness:.55}),blueDark:n(Li.blueDark,{roughness:.7}),wear:n(Li.wear,{roughness:.7}),recess:n(Li.recess,{roughness:1}),grain:new en({color:16777215,roughness:.45,metalness:0,emissive:2761752,emissiveIntensity:.25})};e.push(r.grain);let s=L=>(e.push(L),L),a=(L,tt=.05)=>{let it=L.attributes.position,pt=it.count,gt=new Float32Array(pt*3),ot=!L.index,_t=new D,wt=new D,Pt=new D,Ct=new D;for(let xt=0;xt<pt;xt++){let Wt=1-t()*tt;gt.set([Wt,Wt,Wt*.985],xt*3)}if(ot){for(let xt=0;xt<pt;xt+=3)if(_t.fromBufferAttribute(it,xt),wt.fromBufferAttribute(it,xt+1),Pt.fromBufferAttribute(it,xt+2),Ct.subVectors(Pt,wt).cross(_t.clone().sub(wt)).normalize(),Math.abs(Ct.x)>.3&&Math.abs(Ct.z)>.3)for(let Wt=0;Wt<3;Wt++){let le=.55+t()*.45;gt.set([1.02*le+(1-le),.95*le+(1-le)*.98,.66*le+(1-le)*.96],(xt+Wt)*3)}}return L.setAttribute("color",new an(gt,3)),L},o=(L,tt,it,pt,gt=0,ot=0,_t=0,wt)=>{let Pt=s(new An(L,tt,it));pt.vertexColors&&a(Pt);let Ct=new Gt(Pt,pt);return Ct.position.set(gt,ot,_t),(wt||u).add(Ct),Ct},l=(L,tt,it,pt,gt,ot,_t,wt)=>{let Pt=new ln,Ct=L/2,xt=it/2;Pt.moveTo(-Ct+pt,-xt),Pt.lineTo(Ct-pt,-xt),Pt.lineTo(Ct,-xt+pt),Pt.lineTo(Ct,xt-pt),Pt.lineTo(Ct-pt,xt),Pt.lineTo(-Ct+pt,xt),Pt.lineTo(-Ct,xt-pt),Pt.lineTo(-Ct,-xt+pt),Pt.closePath();let Wt=s(new mn(Pt,{depth:tt,bevelEnabled:!1}));Wt.rotateX(-Math.PI/2),gt.vertexColors&&a(Wt);let le=new Gt(Wt,gt);return le.position.y=ot,le.name=wt||"",(_t||u).add(le),le},c=(L,tt,it,pt,gt=!0)=>{let ot=document.createElement("canvas");ot.width=L,ot.height=tt,it(ot.getContext("2d"),L,tt);let _t=new wn(ot);return _t.colorSpace=Ae,gt&&(_t.magFilter=on),pt&&(_t.wrapS=_t.wrapT=tn),e.push(_t),_t},h=(L,tt,it,pt,gt,ot)=>{L.fillStyle=ot,L.fillRect(0,0,tt,it);for(let _t=0;_t<pt;_t++){let wt=t()*tt,Pt=t()*it,Ct=t()*Math.PI,xt=gt*(.8+t()*.4);L.save(),L.translate(wt,Pt),L.rotate(Ct),L.fillStyle="rgba(80,70,50,.25)",L.beginPath(),L.ellipse(.6,.8,xt,xt*.45,0,0,7),L.fill(),L.fillStyle=zh[Math.floor(t()*zh.length)],L.beginPath(),L.ellipse(0,0,xt,xt*.45,0,0,7),L.fill(),L.fillStyle="rgba(255,255,255,.8)",L.beginPath(),L.ellipse(-xt*.25,-xt*.12,xt*.35,xt*.12,0,0,7),L.fill(),L.restore()}},u=new Ce;u.name="riceDispenser";let d=new Ce;d.name="body",u.add(d);let m={body:d};for(let[L,tt]of[[-1,-1],[1,-1],[-1,1],[1,1]])l(.062,oe.foot,.062,.012,r.cream,0,d).position.set(L*(gn/2-.05),0,tt*(Le/2-.05));l(gn+.012,oe.bandB-oe.foot,Le+.012,.02,r.grey,oe.foot,d,"bandBottom"),l(gn,oe.lowerTop-oe.bandB,Le,.018,r.cream,oe.bandB,d,"lowerShell"),l(gn+.012,oe.bandM-oe.lowerTop,Le+.012,.02,r.grey,oe.lowerTop,d,"bandMiddle"),l(gn,oe.upperTop-oe.bandM,Le,.018,r.cream,oe.bandM,d,"upperShell"),l(gn+.016,oe.rimTop-oe.upperTop,Le+.016,.022,r.grey,oe.upperTop,d,"rimTop");let g=s(new Zn(.0045,.0045,.004,6));g.rotateX(Math.PI/2);for(let[L,tt]of[[(oe.bandB+oe.foot)/2,.03],[(oe.lowerTop+oe.bandM)/2,.03],[(oe.upperTop+oe.rimTop)/2,.034]])for(let it of[-1,1]){let pt=new Gt(g,r.greyDark);pt.position.set(it*(gn/2-tt),L,Le/2+.008),d.add(pt)}o(.31,.118,.004,r.recess,0,oe.bandB+.0725,Le/2+.001,d);let p=new Ce;p.name="spout",p.position.set(0,oe.lowerTop-.006,Le/2-.004),d.add(p),o(.07,.01,.034,r.grey,0,0,0,p),o(.05,.012,.03,r.greyDark,0,-.01,.002,p),o(.036,.003,.022,r.recess,0,-.0165,.004,p);for(let L of[oe.bandB+.012,oe.lowerTop-.014,oe.bandM+.014,oe.upperTop-.016])for(let tt of[-1,1]){let it=o(.014+t()*.01,.008+t()*.008,.002,r.wear,tt*(gn/2-.024-t()*.01),L,Le/2+.0012,d);it.rotation.z=(t()-.5)*.8}o(gn-.05,.002,Le-.05,r.recess,0,oe.rimTop+.001,0,d);let v=c(128,128,(L,tt,it)=>h(L,tt,it,260,4.2,"#e6dfcb"),!0,!1);v.repeat.set(2.4,2);let f=new Gt(s(new Je(gn-.07,Le-.07)),n(16777215,{map:v,flatShading:!1}));f.rotation.x=-Math.PI/2,f.position.y=oe.rimTop+.0025,d.add(f);let _=0,x=c(512,64,(L,tt,it)=>{L.clearRect(0,0,tt,it),L.fillStyle="#4fa3d9",L.fillRect(0,6,tt,4),L.fillRect(0,it-10,tt,4);let pt=(_+gn/2)/gn*tt;for(let gt=0,ot=26;ot<tt;gt++,ot+=64){if(Math.abs(ot-pt)<40)continue;let _t=gt%2?9:13,wt=it/2;L.fillStyle="#4fa3d9";for(let Pt=0;Pt<5;Pt++){let Ct=Pt/5*Math.PI*2-Math.PI/2;L.beginPath(),L.arc(ot+Math.cos(Ct)*_t*.8,wt+Math.sin(Ct)*_t*.8,_t*.55,0,7),L.fill()}L.fillStyle="#d8c9a8",L.beginPath(),L.arc(ot,wt,_t*.32,0,7),L.fill(),L.fillStyle="#6fb6e2",L.beginPath(),L.ellipse(ot+30,wt+6,8,3.5,-.5,0,7),L.fill()}},!1,!1),b=n(16777215,{map:x,transparent:!0,flatShading:!1,roughness:.8}),y=.3,E=.06,N=new Gt(s(new Je(gn-.036,E)),b);N.position.set(0,y,Le/2+.0015),d.add(N);for(let L of[-1,1]){let tt=new Gt(s(new Je(Le-.036,E)),b);tt.position.set(L*(gn/2+.0015),y,0),tt.rotation.y=L*Math.PI/2,d.add(tt)}let B=.15,A=.03,G=.74,P=c(32,128,(L,tt,it)=>h(L,tt,it,150,4,"#d9d1bb"),!0,!1),R=new Ce;R.name="window",R.position.set(_,.335,Le/2),d.add(R);let F=new Gt(s(new Je(A,B)),n(4934212,{flatShading:!1,roughness:.3}));F.position.z=.0015,R.add(F);let k=new Gt(s(new Je(A,B)),n(16777215,{map:P,flatShading:!1}));k.position.z=.002,R.add(k);let J=new Gt(s(new Je(.008,B*.9)),new Ri({color:16777215,transparent:!0,opacity:.22}));e.push(J.material),J.position.set(-.007,0,.0028),R.add(J);for(let[L,tt,it,pt]of[[.044,.008,0,.079],[.044,.008,0,-.079],[.007,.166,.0185,0],[.007,.166,-.0185,0]])o(L,tt,.008,r.grey,it,pt,.004,R);let V=L=>{k.scale.y=L,k.position.y=-B/2+B*L/2,P.repeat.set(1,L),P.offset.y=0};m.window=R;let S=new Ce;S.name="lever",S.position.set(0,.538,Le/2),d.add(S),l(.13,.006,.122,.012,r.blueDark,0,S).rotation.x=Math.PI/2,S.children.at(-1).position.set(0,-.049,0);let U=new ln;U.moveTo(0,0),U.lineTo(.042,-.01),U.lineTo(.048,-.028),U.lineTo(.048,-.07),U.lineTo(.028,-.092),U.lineTo(0,-.095),U.closePath();let K=s(new mn(U,{depth:.1,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}));K.rotateY(-Math.PI/2),K.translate(.05,-.002,.008),S.add(new Gt(K,r.blue)),m.lever=S;let $=new Ce;$.name="dial",$.position.set(gn/2+.002,.43,.02),d.add($);let W=new Gt(s(new Zn(.036,.038,.006,12)),r.grey);W.rotation.z=Math.PI/2,$.add(W);let j=new Ce;j.position.x=.006,$.add(j);let q=new Gt(s(new Zn(.016,.018,.014,8)),r.blue);q.rotation.z=Math.PI/2,j.add(q),o(.008,.05,.012,r.blue,.006,0,0,j);for(let L=0;L<5;L++){let tt=-.9+L*.45;o(.002,.006,.003,r.greyDark,.004,Math.cos(tt)*.03,Math.sin(tt)*.03,$)}j.rotation.x=-.45,m.dial=$;let X=new Ce;X.name="lid",X.position.set(0,oe.rimTop,-Le/2+.01),d.add(X);let C=l(.37,.024,.29,.02,r.lid,0,X,"lidSlab");C.position.z=Le/2-.01;let Q=l(.33,.008,.25,.016,r.lid,.024,X,"lidPanel");Q.position.z=Le/2-.01;let nt=Le/2-.02;o(.012,.03,.022,r.lid,-.045,.045,nt,X),o(.012,.03,.022,r.lid,.045,.045,nt,X),o(.104,.014,.024,r.lid,0,.062,nt,X),o(.07,.01,.016,r.lid,0,.01,Le/2-.01+.15,X),m.lid=X;let T=new Ce;T.name="drawer",T.position.set(0,oe.bandB+.012,lp),d.add(T);let w=.29,H=.105,z=.27,M=.012,I=Le/2-z/2,Y=w-2*M-.004,Z=z-2*M-.004;o(w,M,z,r.cream,0,M/2,I,T),o(w+.012,H+.012,M,r.cream,0,H/2,I+z/2,T),o(w,H,M,r.cream,0,H/2,I-z/2,T),o(M,H,z,r.cream,-w/2,H/2,I,T),o(M,H,z,r.cream,w/2,H/2,I,T);let st=I+z/2+M/2,lt=new Zi([new D(-.065,0,0),new D(-.06,0,.026),new D(-.035,0,.034),new D(.035,0,.034),new D(.06,0,.026),new D(.065,0,0)]),rt=new Gt(s(new On(lt,10,.009,6,!1)),n(Li.cream,{flatShading:!1,roughness:.75}));rt.position.set(0,H/2,st),rt.scale.y=1.4,T.add(rt);for(let L of[-1,1]){let tt=o(.018,.012,.002,r.wear,L*(w/2-.012),H-.004,st+.001,T);tt.rotation.z=L*.4}let ut={x:0,z:0},ct=0,dt=(L,tt,it=ct)=>{let pt=.082+.032*it,gt=.072+.062*it,ot=.01+.012*it,_t=(L-ut.x)**2+(tt-ut.z)**2,wt=Math.min(1,(Y/2-Math.abs(L))/.02,(Z/2-Math.abs(tt))/.02);return ot+gt*Math.exp(-_t/(pt*pt))*(.55+.45*Math.max(0,wt))+.0025*Math.sin(L*140+1.3)*Math.cos(tt*120)},ht=c(128,128,(L,tt,it)=>h(L,tt,it,320,4.4,"#e9e2cf"),!0,!1);ht.repeat.set(2.2,2);let ft=s(new Je(Y,Z,10,10));ft.rotateX(-Math.PI/2);let Lt=new Gt(ft,n(16777215,{map:ht,flatShading:!1,roughness:.7}));Lt.name="riceMound",Lt.position.set(0,M,I),T.add(Lt);let At=ft.attributes.position.array.slice(),Nt=()=>{let L=ft.attributes.position;for(let tt=0;tt<L.count;tt++)L.setY(tt,dt(At[tt*3],At[tt*3+2]));L.needsUpdate=!0,ft.computeVertexNormals()};m.drawer=T,m.riceMound=Lt;let Jt=s(r0()),St=zh.map(L=>new Vt(L)),Ot=()=>St[t()<.08?4:Math.floor(t()*4)],Bt=new Oe,ve=60,bt=new Wi(Jt,r.grain,ve);bt.name="surfaceGrains",T.add(bt);let jt=Array.from({length:ve},()=>{let L=Math.sqrt(t())*.11,tt=t()*Math.PI*2;return{x:Math.max(-Y/2+.01,Math.min(Y/2-.01,Math.cos(tt)*L*1.1)),z:Math.max(-Z/2+.01,Math.min(Z/2-.01,Math.sin(tt)*L*.9)),yaw:t()*Math.PI*2,tilt:(t()-.5)*.6,s:.8+t()*.45}});jt.forEach((L,tt)=>bt.setColorAt(tt,Ot()));let qt=()=>{for(let L=0;L<ve;L++){let tt=jt[L];Bt.position.set(tt.x,M+dt(tt.x,tt.z)+.0012,I+tt.z),Bt.rotation.set(tt.tilt,tt.yaw,tt.tilt*.5),Bt.scale.setScalar(tt.s),Bt.updateMatrix(),bt.setMatrixAt(L,Bt.matrix)}bt.instanceMatrix.needsUpdate=!0},yn=140,nn=new Wi(Jt,r.grain,yn);nn.name="grains",nn.frustumCulled=!1,u.add(nn);for(let L=0;L<yn;L++)nn.setColorAt(L,Ot());let Ve=Array.from({length:yn},()=>({state:0,p:new D,v:new D,rot:new _n,spin:new D,s:1,base:1,lx:0,lz:0,roll:0,die:0})),pe=()=>{Bt.scale.setScalar(0),Bt.updateMatrix();for(let L=0;L<yn;L++)nn.setMatrixAt(L,Bt.matrix),Ve[L].state=0;nn.instanceMatrix.needsUpdate=!0};pe();let fe=0,kn=()=>{if(fe>=yn)return;let L=Ve[fe++];L.state=1,L.base=.8+t()*.45,L.s=L.base,L.die=2+t()*.5,L.p.set((t()-.5)*.026,oe.lowerTop-.026-t()*.006,Le/2+.002),L.v.set((t()-.5)*.12,-.05-t()*.15,.06+t()*.22),L.rot.set(t()*6,t()*6,t()*6),L.spin.set((t()-.5)*30,(t()-.5)*30,(t()-.5)*30)},et=L=>{L.lx=L.p.x,L.lz=L.p.z-T.position.z-I},gi=(L,tt)=>Math.abs(L)<Y/2&&Math.abs(tt)<Z/2,Ni=new mt,ye=(L,tt)=>(Ni.set((dt(L+.004,tt)-dt(L-.004,tt))/(2*.004),(dt(L,tt+.004)-dt(L,tt-.004))/(2*.004)),Ni),As=(L,tt)=>{let it=T.position.y+M,pt=T.position.z+I;for(let gt=0;gt<yn;gt++){let ot=Ve[gt];if(ot.state){if(ot.state===1){ot.v.y-=9.8*L,ot.p.addScaledVector(ot.v,L),ot.rot.x+=ot.spin.x*L,ot.rot.y+=ot.spin.y*L,ot.rot.z+=ot.spin.z*L;let _t=ot.p.x,wt=ot.p.z-pt;if(gi(_t,wt)){let Pt=it+dt(_t,wt)+.0015;if(ot.p.y<Pt){ot.p.y=Pt,et(ot);let Ct=ye(ot.lx,ot.lz);if(ct>.55&&t()<.38){let xt=Math.hypot(Ct.x,Ct.y)||1;ot.v.set(-Ct.x/xt*(.4+t()*.35),.45+t()*.3,Math.abs(Ct.y/xt)*(.3+t()*.3)+.45+t()*.3),ot.spin.multiplyScalar(1.3)}else-ot.v.y>.45?(ot.v.y*=-.28,ot.v.x=ot.v.x*.5-Ct.x*.15,ot.v.z=ot.v.z*.5-Ct.y*.15,ot.spin.multiplyScalar(.5)):(ot.state=2,ot.roll=.25+t()*.35)}}else ot.p.y<.0021&&(ot.p.y=.0021,-ot.v.y>.35?(ot.v.y*=-.3,ot.v.x*=.55,ot.v.z*=.55,ot.spin.multiplyScalar(.4)):(ot.state=4,ot.rot.set(0,ot.rot.y,(t()-.5)*.3)))}else if(ot.state===2){let _t=ye(ot.lx,ot.lz),wt=Math.min(1,Math.hypot(_t.x,_t.y));ot.lx-=_t.x*.06*L*4,ot.lz-=_t.y*.06*L*4,ot.lx=Math.max(-Y/2+.006,Math.min(Y/2-.006,ot.lx)),ot.lz=Math.max(-Z/2+.006,Math.min(Z/2-.006,ot.lz)),ot.rot.y+=L*6*wt,ot.rot.x*=.85,ot.rot.z*=.85,ot.roll-=L,(ot.roll<=0||wt<.15)&&(ot.state=3)}(ot.state===2||ot.state===3)&&ot.p.set(ot.lx,it+dt(ot.lx,ot.lz)+.0015,pt+ot.lz),tt>ot.die&&(ot.s=Math.max(0,ot.s-L*3.5)),tt>ot.die&&ot.s<=0&&(ot.state=0),Bt.position.copy(ot.p),Bt.rotation.copy(ot.rot),Bt.scale.setScalar(ot.state?ot.s:0),Bt.updateMatrix(),nn.setMatrixAt(gt,Bt.matrix)}}nn.instanceMatrix.needsUpdate=!0},rr=0,xn=-1,_i=null,sr=0,Mn=i.drawerOpen===!1?0:1,Rr=Mn,Vn=Mn,He=1,Ln=null,Ea=.5,Rs=L=>lp*L,Cr=L=>{if(He>=1)return 0;if(He=Math.min(1,He+L/Ea),Mn=Rr+(Vn-Rr)*Gn.back(He),He>=1){Mn=Vn;let tt=Ln;Ln=null,tt&&tt()}return Vn===0&&He>.55?Math.sin(un(He,.55,1)*Math.PI)*.004:0};function Cs(L){let tt=L?1:0;return Ln&&(Ln(),Ln=null),tt===Vn&&He>=1?Promise.resolve():(Rr=Mn,Vn=tt,He=0,new Promise(it=>{Ln=it}))}let Pr=2.7,Ps=0;function Ir(){S.rotation.x=Math.sin(rr*2.1)*.012;let L=rr%3.4;X.rotation.x=L<.18?-Math.sin(L/.18*Math.PI)*.05:0,d.position.set(0,Ps,0),d.scale.set(1,1,1),d.rotation.set(0,0,0),T.position.z=Rs(Mn),j.rotation.x=-.45,V(G+Math.sin(rr*.6)*.004),ct!==0&&(ct=0,Nt(),qt())}function gl(L){let tt=L<.22?Gn.out(un(L,0,.22)):1-Gn.back(un(L,1.7,2.3));S.rotation.x=.35*tt,j.rotation.x=-.45+Math.PI*2*Gn.inOut(un(L,.05,.9));let it=L<.3?Math.sin(un(L,0,.3)*Math.PI)*.035:0,gt=(L>.25&&L<1.5?1:0)*.004*Math.sin(L*95)+(L>1.5&&L<1.9?.003*Math.sin(L*60)*(1-un(L,1.5,1.9)):0);d.position.set(gt,Math.abs(gt)*.5,0),d.scale.set(1+it*.5,1-it,1+it*.5),d.rotation.z=gt*2,V(G-.3*Gn.inOut(un(L,.25,1.5))*(1-Gn.inOut(un(L,2,2.65))));let ot=Mn+(1-Mn)*Gn.back(un(L,0,.3))*(1-Gn.inOut(un(L,1.95,2.55)));T.position.z=Rs(ot)+.06*Gn.back(un(L,.3,.7))*(1-Gn.inOut(un(L,1.95,2.55))),ct=Gn.out(un(L,.35,1.45))*(1-Gn.inOut(un(L,1.95,2.6))),Nt(),qt();let _t=un(L,1.35,1.95);X.rotation.x=-Math.sin(_t*Math.PI)*.75*(1-_t*.3)-(_t>.85?Math.sin(un(_t,.85,1)*Math.PI)*.06:0)}function _l(L){if(L=Math.min(L,1/20),rr+=L,xn<0&&(Ps=Cr(L)),xn>=0){if(xn+=L,xn>.25&&xn<1.5)for(sr+=L*115;sr>=1;)sr-=1,kn();gl(xn);let tt=2;for(let it=0;it<tt;it++)As(L/tt,xn);if(xn>=Pr){xn=-1,pe(),Ir();let it=_i;_i=null,it&&it()}}else Ir()}function vl(){if(_i&&(_i(),_i=null),He<1){Mn=Vn,He=1;let L=Ln;Ln=null,L&&L()}return pe(),fe=0,sr=0,xn=0,new Promise(L=>{_i=L})}function O(){e.forEach(L=>L.dispose()),u.removeFromParent()}Nt(),qt(),Ir();let at=0;return u.traverse(L=>{if(L.isMesh){let tt=L.geometry,it=(tt.index?tt.index.count:tt.attributes.position.count)/3;at+=L.isInstancedMesh?it*L.count:it}}),{root:u,parts:m,update:_l,playGag:vl,setDrawer:Cs,toggleDrawer:()=>Cs(Vn===0),isDrawerOpen:()=>Vn===1,dispose:O,triangleCount:Math.round(at)}}function s0(i={}){let t=cp(i),e=[];t.root.traverse(s=>{s.isGroup&&s!==t.root&&e.push([s,s.position.clone()])});let n=!1,r={root:t.root,parts:t.parts,triangles:t.triangleCount,idleEnabled:i.idle!==!1,update(s){for(let[a,o]of e)a.position.copy(o);r.idleEnabled||n?t.update(s):t.update(0)},playGag(){return n=!0,t.playGag().finally(()=>{n=!1})},setDrawer:t.setDrawer,toggleDrawer:t.toggleDrawer,isDrawerOpen:t.isDrawerOpen,dispose(){t.dispose()}};return r}var Gh=[["mompe","\uAF43\uBB34\uB2AC \uBAB8\uBE7C",$d,14e3,"\uAE30\uB465 1.6 m \xB7 \uBC14\uC9C0 \uC57D 1.3 m","\uBC14\uB78C\uC774 \uBD88\uBA74 \uD5C8\uB9AC\uC5D0 \uACE0\uC815\uB41C \uBC14\uC9D3\uB2E8\uC774 \uD718\uACE0 \uC67C\uCABD \uC9D1\uAC8C\uAC00 \uBC8C\uC5B4\uC838\uC694.","\uB2E4\uB9AC \uC5EC\uC12F \uAD00\uC808\uC774 \uCC28\uB840\uB85C \uAD7D\uACE0, \uBC14\uC9C0\uB294 \uC624\uB978\uCABD \uC9D1\uAC8C\uB97C \uCD95\uC73C\uB85C \uD754\uB4E4\uB824\uC694.",[-2.2,0,-1.25]],["walker-cart","\uD560\uBA38\uB2C8 \uC720\uBAA8\uCC28",Qd,18e3,"\uB108\uBE44 0.55 m \xB7 \uB192\uC774 0.85 m","1m\uB97C \uB0B4\uB2EC\uB9B0 \uC720\uBAA8\uCC28\uAC00 \uAE09\uC815\uAC70\uD55C \uB4A4 \uCC9C\uCC9C\uD788 \uB3CC\uC544\uC640\uC694.","\uAE09\uC815\uAC70\uD560 \uB54C \uB69C\uAED1\uACFC \uB9E4\uB4ED\uC5D0 \uACE0\uC815\uB41C \uB300\uD30C\uAC00 \uD754\uB4E4\uB824\uC694.",[-1.52,0,.35]],["kimchi","\uD3EC\uAE30\uAE40\uCE58",tp,28e3,"\uAE38\uC774 \uC57D 0.35 m","\uBC11\uB3D9\uC744 \uCD95\uC73C\uB85C \uAE40\uCE58\uB97C \uD718\uB450\uB974\uBA74 \uC78E \uC0AC\uC774\uC5D0\uC11C \uC591\uB150 \uBC29\uC6B8\uC774 \uD280\uC5B4\uC694.","\uBC29\uC6B8\uC740 \uC78E\uC5D0\uC11C \uB5A8\uC5B4\uC838 \uD3EC\uBB3C\uC120\uC744 \uADF8\uB9AC\uACE0, \uBC14\uB2E5\uC5D0 \uB0A9\uC791\uD55C \uC790\uAD6D\uC744 \uB0A8\uACBC\uB2E4\uAC00 \uC0AC\uB77C\uC838\uC694.",[.22,0,1.39]],["tiller","\uACBD\uC6B4\uAE30",ep,24e3,"\uCC38\uC870\uD615 \uAE38\uC774 \uC57D 2.3 m","\uC2DC\uB3D9\uC774 \uAC78\uB9AC\uBA74 \uBC30\uAE30\uAD6C\uC5D0\uC11C \uC791\uC740 \uB9E4\uC5F0 \uB2E4\uC12F \uBC88\uACFC \uD070 \uB9E4\uC5F0 \uD55C \uBC88\uC774 \uB098\uC640\uC694.","\uD50C\uB77C\uC774\uD720\uC774 \uAC00\uC18D\uD558\uB294 \uB3D9\uC548 \uC5D4\uC9C4\uACFC \uC190\uC7A1\uC774\uAC00 \uB5A8\uB9AC\uACE0 \uB465\uADFC \uC5F0\uAE30\uAC00 \uCEE4\uC9C0\uBA70 \uC605\uC5B4\uC838\uC694.",[1.83,0,-.12]],["village-speaker","\uB9C8\uC744 \uBC29\uC1A1 \uD655\uC131\uAE30",np,16e3,"\uC804\uBD07\uB300 2.2 m \xB7 \uAC00\uB85C\uB300 1.55 m","\uB450 \uB098\uD314\uC5D0\uC11C \uBC29\uC1A1 \uCC28\uC784\uC5D0 \uB9DE\uCDB0 \uB124 \uCC28\uB840 \uC74C\uD30C\uAC00 \uD37C\uC838\uC694.","\uC804\uBD07\uB300\uAC00 \uACE0\uC815\uB41C \uC0C1\uD0DC\uC5D0\uC11C \uD314\uAC01 \uB098\uD314\uC774 \uC9E7\uAC8C \uB4A4\uB85C \uBC00\uB824\uC694.",[-.32,0,-1.62]],["jangdok","\uC7A5\uB3C5\uB300",ip,2e4,"\uCC38\uC870\uD615 \uD070 \uB3C5 \uC57D 0.64 m","\uC791\uC740 \uB3C5\uBD80\uD130 \uB69C\uAED1\uC774 \uC19F\uACE0 \uD070 \uB3C5\uBD80\uD130 \uB0B4\uB824\uC549\uC544 \uB450 \uBC88 \uB2EC\uADF8\uB77D\uAC70\uB824\uC694.","\uD070 \uB3C5 \uB69C\uAED1\uC744 \uB36E\uC740 \uB204\uB7F0 \uBB34\uBA85\uCC9C\uC758 \uC544\uB7AB\uB2E8\uC774 \uBC14\uB78C\uC5D0 \uC0B4\uC9DD \uC6C0\uC9C1\uC5EC\uC694.",[1.04,0,-1.73]],["darai","\uBE68\uAC04 \uACE0\uBB34 \uB2E4\uB77C\uC774",rp,12e3,"\uC9C0\uB984 0.80 m \xB7 \uAE4A\uC774 0.30 m","\uB2E4\uB77C\uC774\uAC00 \uBAA8\uC11C\uB9AC\uB85C \uC77C\uC5B4\uC120 \uB4A4 \uAE30\uC6B8\uAE30 \uBC29\uD5A5\uC774 \uB2E4\uC12F \uBC14\uD034 \uB3CC\uBA70 \uB0B4\uB824\uC549\uC544\uC694.","\uD14C\uB450\uB9AC\uAC00 \uBC14\uB2E5\uC5D0 \uB2FF\uB294 \uC704\uCE58\uB97C \uB530\uB77C \uAE30\uC6B8\uB2E4\uAC00 \uB9C8\uC9C0\uB9C9\uC5D0 \uBA3C\uC9C0\uAC00 \uD37C\uC838\uC694.",[-.57,0,1.12]],["crt-tv","\uBE0C\uB77C\uC6B4\uAD00 TV",sp,18e3,"\uB108\uBE44 0.70 m \xB7 \uC548\uD14C\uB098 \uD3EC\uD568 \uC57D 1.04 m","TV\uAC00 \uBC1C\uB05D\uC5D0\uC11C \uB35C\uCEF9\uD558\uACE0 \uD654\uBA74\uC774 \uB450 \uBC88 \uAD6C\uB978 \uB4A4 \uCEEC\uB7EC\uBC14\uAC00 \uB098\uD0C0\uB098\uC694.","\uC138 \uB2E8 \uC548\uD14C\uB098\uAC00 \uB05D\uC73C\uB85C \uAC08\uC218\uB85D \uB2A6\uAC8C \uD754\uB4E4\uB9AC\uACE0 \uB2E4\uC774\uC5BC\uC774 \uD55C \uB208\uAE08 \uC6C0\uC9C1\uC5EC\uC694.",[-2.33,0,1.22]],["rice-cooker","\uAF43\uBB34\uB2AC \uBCF4\uC628\uBC25\uC1A5",ap,16e3,"\uC9C0\uB984 \uC57D 0.32 m \xB7 \uC190\uC7A1\uC774 \uD3EC\uD568 \uC57D 0.37 m","\uC190\uC7A1\uC774\uAC00 \uB4A4\uB85C \uC816\uD600\uC9C0\uACE0 \uB69C\uAED1\uC774 \uB4E4\uB9AC\uBA74\uC11C \uAE40\uC774 \uD37C\uC838\uC694.","\uBCF4\uC628 \uC911\uC5D0\uB294 \uAE40 \uC138 \uC904\uAE30\uAC00 \uC624\uB974\uACE0 \uC555\uB825\uC774 \uCC30 \uB54C\uB9CC \uD45C\uC2DC\uB4F1\uC774 \uAE5C\uBE61\uC5EC\uC694.",[.13,0,.76]],["stand-fan","\uC2A4\uD0E0\uB4DC \uC120\uD48D\uAE30",op,2e4,"\uB192\uC774 \uC57D 1.2 m \xB7 \uB9DD \uC9C0\uB984 0.62 m","\uD68C\uC804\uD558\uB358 \uB0A0\uAC1C\uAC00 \uD130\uBCF4\uB85C \uAC00\uC18D\uD558\uACE0 \uBC1B\uCE68\uC774 \uB450 \uBC88 \uB6F0\uC5B4\uC694.","\uCCAB \uC810\uD504\uBCF4\uB2E4 \uB450 \uBC88\uC9F8 \uC810\uD504\uAC00 \uB0AE\uACE0 \uCC29\uC9C0\uD560 \uB54C\uB9C8\uB2E4 \uBC1B\uCE68\uC774 \uB20C\uB824\uC694.",[.6,0,-.22]],["rice-dispenser","\uACC4\uB7C9 \uC300\uD1B5",s0,3e3,"\uAC00\uB85C 0.40 m \xB7 \uB192\uC774 0.62 m","\uB808\uBC84\uB97C \uB204\uB974\uBA74 \uC300\uC774 \uC3DF\uC544\uC838 \uC11C\uB78D\uC774 \uB118\uCE58\uACE0 \uB69C\uAED1\uC774 \uD401 \uC5F4\uB9BD\uB2C8\uB2E4.","\uBAA8\uC11C\uB9AC\uB97C \uAE4E\uC740 \uD06C\uB9BC\uC0C9 2\uB2E8 \uBAB8\uD1B5\xB7\uAE08\uC18D \uB760\uC640 \uB9AC\uBCB3, \uD558\uB298\uC0C9 \uB808\uBC84\xB7\uAF43\uBB34\uB2AC \uB760, \uC300 \uCC3D \uC218\uC704, \uC606\uBA74 \uACC4\uB7C9 \uB2E4\uC774\uC5BC, \uC11C\uB78D \uC18D \uC300\uB354\uBBF8\uC640 200\uC54C \uB0B1\uC54C \uBB3C\uB9AC\uB97C \uAD6C\uD604\uD588\uC2B5\uB2C8\uB2E4.",[.8,0,.7],"rice-dispenser.jpg"]].map(([i,t,e,n,r,s,a,o,l=i+".png"])=>({id:i,name:t,create:e,budget:n,size:r,gag:s,difference:a,position:o,ref:l}));var ke=i=>document.getElementById(i),Vh=document.body.dataset.prefix,hp=Gh.find(i=>i.id===document.body.dataset.item),pp=ke("stage"),Sa=ke("scene"),mi=new sl({canvas:Sa,antialias:!0,alpha:!1});mi.setPixelRatio(Math.min(devicePixelRatio,2));mi.shadowMap.enabled=!0;mi.shadowMap.type=zo;mi.toneMapping=ga;mi.toneMappingExposure=1.04;mi.outputColorSpace=Ae;var ir=new mr,pi=new Qe(32,1,.003,80),wr=new ll(pi,Sa);wr.enableDamping=!0;wr.maxPolarAngle=Math.PI*.48;var{key:Hh}=qd(ir,mi);Hh.shadow.intensity=.38;var ws=new Gt(new Je(120,120),Dt("#e0dfd4"));ws.rotation.x=-Math.PI/2;ws.receiveShadow=!0;ws.position.y=-.012;ir.add(ws);var Ar=new Ce;Ar.name="yard";ir.add(Ar);Pe(Ar,6.75,.12,4.85,"#b6a083",0,-.072,0);var a0="#927757",o0="#aa8b67";for(let i=0;i<10;i++){let t=-3.15+i*.7;vt(Ar,.031,.046,.47,a0,t,.235,-2.24,7)}for(let i of[.18,.36])zt(Ar,[-3.16,i,-2.24],[3.16,i,-2.24],.026,o0,6);for(let i=0;i<33;i++){let t=-3.14+i*71%621*.01,e=-2.12+i*31%19*.008,n=.05+i%4*.018;for(let r of[-1,1])zt(Ar,[t,0,e],[t+r*.025,n,e-.014],.009,"#888b63",3,.001)}var fi=Gh.map(i=>{let t=i.create();ir.add(t.root);let e=new Ce;return e.add(Zd(t.root).mesh),ir.add(e),{...i,api:t,contact:e}}),l0=ke("list"),mp=new Map,de=null,Ts=!0,Di=!1,Wh=null,Es=!1,pl=0;for(let i of fi){let t=document.createElement("button");t.className="row",t.setAttribute("aria-pressed","false");let e=new Image;e.src=Vh+"references/"+i.ref,e.alt="";let n=document.createElement("b");n.textContent=i.name;let r=document.createElement("small");r.textContent=i.api.triangles.toLocaleString()+" \u25B3",t.append(e,n,r),t.onclick=()=>fl(i),l0.append(t),mp.set(i,t)}function c0(i){let t=new Set;return i.root.traverse(e=>{e.isGroup&&!["motion",i.root.name].includes(e.name)&&t.add(e.name)}),[...t]}function Ta(){let i=new D,t=new D;de?(new Be().setFromObject(de.api.root).getSize(t),new Be().setFromObject(de.api.root).getCenter(i)):(i.set(0,.48,-.18),t.set(6.75,2.2,4.8)),de&&Es&&(de.id==="walker-cart"?(i.z+=.5,t.z+=1.1,t.y=Math.max(t.y,1.24)):de.id==="kimchi"?(i.x=.065,t.x=.78,t.z=.68):(t.multiplyScalar(de.id==="darai"?1.46:1.24),i.y+=t.y*.055));let e=de?Yd(de.id):new D(2.8,3.25,6.45),n=de?Math.max(t.y,t.x/pi.aspect,t.z*.72/pi.aspect,(t.x+t.z)*.49):Math.max(4.55,7.05/pi.aspect),r=(de?1.32:1.13)*n/(2*Math.tan(br.degToRad(pi.fov/2)))+(de?.id==="walker-cart"?.44:0);wr.target.copy(i),pi.position.copy(i).addScaledVector(e.normalize(),r),wr.minDistance=r*.2,wr.maxDistance=r*3.2,wr.update();let s=de?Math.max(n*1.25,1.2):5;Object.assign(Hh.shadow.camera,{left:-s,right:s,top:s,bottom:-s}),Hh.shadow.camera.updateProjectionMatrix()}function fl(i){de=i,Di=!1,Wh=null,Es=!1,pl++;for(let e of fi)e.api.root.visible=!i||e===i,e.api.root.position.fromArray(i?[0,0,0]:e.position),e.api.root.rotation.y=!i&&e.id==="tiller"?-.68:0,e.contact.position.copy(e.api.root.position),e.contact.rotation.copy(e.api.root.rotation),e.contact.visible=e.api.root.visible,e.api.idleEnabled=Ts,e.api.update(0),mp.get(e).setAttribute("aria-pressed",String(e===i));Ar.visible=!i,ws.position.y=i?-6e-4:-.135,ir.background=new Vt(i?"#eeeee7":"#e2e2d4"),ws.material.color.set(i?"#e3e3d7":"#d4d4c1"),ke("label").textContent=i?i.name:"\uC5F4\uD55C \uAC00\uC9C0 \uC18C\uD488\uC774 \uB193\uC778 \uB9C8\uB2F9",ke("gag").textContent=i?"\uAC1C\uADF8!":"\uBAA8\uB450 \uAC1C\uADF8!",ke("explode").hidden=!i,ke("explode").setAttribute("aria-pressed","false"),ke("explode").textContent="\uBD80\uD488 \uD3BC\uCE58\uAE30",ke("stats").textContent=i?i.api.triangles.toLocaleString()+" / "+i.budget.toLocaleString()+" \u25B3":fi.reduce((e,n)=>e+n.api.triangles,0).toLocaleString()+" \u25B3";let t=ke("detail");if(t.replaceChildren(),i){let e=document.createElement("a");e.href=Vh+"references/"+i.ref,e.target="_blank";let n=new Image;n.src=e.href,n.alt=i.name+" \uC0DD\uC131 \uB808\uD37C\uB7F0\uC2A4",e.append(n);let r=document.createElement("div"),s=document.createElement("h2");s.textContent=i.name;let a=document.createElement("p");a.className="muted",a.textContent=i.size;let o=document.createElement("p");o.textContent=i.gag;let l=document.createElement("a");l.href=Vh+"props/"+i.id+"/"+i.id+".preview.html",l.textContent="\uAC1C\uBCC4 \uBBF8\uB9AC\uBCF4\uAE30";let c=document.createElement("a");c.href=e.href,c.target="_blank",c.textContent="\uB808\uD37C\uB7F0\uC2A4 \uC6D0\uBCF8";let h=document.createElement("details"),u=document.createElement("summary");u.textContent="\uBD80\uD488\uACFC \uB808\uD37C\uB7F0\uC2A4 \uCC28\uC774";let d=document.createElement("p");d.textContent=c0(i.api).join(" \xB7 ");let m=document.createElement("p");m.textContent=i.difference,h.append(u,m,d),r.append(s,a,o,c,l,h),t.append(e,r)}else{let e=document.createElement("div"),n=document.createElement("h2"),r=document.createElement("p");n.textContent="\uD55C \uB9C8\uB2F9\uC5D0 \uB193\uACE0 \uBCF4\uB294 \uC2E4\uC81C \uD06C\uAE30",r.textContent="\uC18C\uD488\uC744 \uB204\uB974\uBA74 \uAC00\uAE4C\uC774\uC11C \uB3CC\uB824 \uBCF4\uACE0, \uC0DD\uC131 \uC774\uBBF8\uC9C0\uC640 \uAC8C\uC784 \uBAA8\uB378\uC744 \uBE44\uAD50\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",e.append(n,r),t.append(e)}Ta()}ke("yard").onclick=()=>fl(null);ke("gag").onclick=()=>{Di=!1,fp();let i=++pl;de&&!Es&&(Es=!0,Ta()),Promise.all((de?[de]:fi).map(t=>(t.contact.visible=!1,t.api.playGag()))).then(()=>{if(i===pl)for(let t of de?[de]:fi)t.contact.visible=t.api.root.visible&&!Di;i===pl&&Es&&(Es=!1,Ta())})};ke("idle").onclick=()=>{Ts=!Ts,fi.forEach(i=>i.api.idleEnabled=Ts),ke("idle").setAttribute("aria-pressed",String(Ts)),ke("idle").textContent="\uB300\uAE30 \uB3D9\uC791 "+(Ts?"\uCF1C\uC9D0":"\uAEBC\uC9D0")};function fp(){ke("explode").setAttribute("aria-pressed",String(Di)),ke("explode").textContent=Di?"\uBD80\uD488 \uBAA8\uC73C\uAE30":"\uBD80\uD488 \uD3BC\uCE58\uAE30"}ke("explode").onclick=()=>{Di=!Di,de.contact.visible=!Di,fp()};ke("reset").onclick=Ta;var up=new da,dp=new mt,ml=null;Sa.addEventListener("pointerdown",i=>ml=[i.clientX,i.clientY]);Sa.addEventListener("pointerup",i=>{if(!ml||Math.hypot(i.clientX-ml[0],i.clientY-ml[1])>5)return;let t=Sa.getBoundingClientRect();dp.set(2*(i.clientX-t.left)/t.width-1,1-2*(i.clientY-t.top)/t.height),up.setFromCamera(dp,pi);let e=[];for(let a of de?[de]:fi)a.api.root.traverseVisible(o=>{o.isMesh&&e.push(o)});let n=up.intersectObjects(e,!1)[0];if(!n)return;let r=n.object;if(de){Wh=r.parent.name,ke("label").textContent=de.name+" \xB7 "+Wh;return}for(;r.parent&&r.parent!==ir;)r=r.parent;let s=fi.find(a=>a.api.root===r);s&&fl(s)});function gp(){let{width:i,height:t}=pp.getBoundingClientRect();mi.setSize(i,t,!1),pi.aspect=i/t,pi.updateProjectionMatrix(),Ta()}gp();fl(hp?fi.find(i=>i.id===hp.id):null);new ResizeObserver(gp).observe(pp);var kh=0;mi.setAnimationLoop(i=>{let t=kh?Math.min((i-kh)/1e3,.12):0;kh=i;for(let e of de?[de]:fi)e.api.update(t);if(de&&Di){let e=new Be().setFromObject(de.api.root).getCenter(new D);de.api.root.updateMatrixWorld(!0);let n=de.api.root.children[0];n.traverse(r=>{!r.isGroup||r===n||(r.parent===n?r.position.sub(e).multiplyScalar(1.47).add(e):r.position.multiplyScalar(1.29))})}wr.update(),mi.render(ir,pi)});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
